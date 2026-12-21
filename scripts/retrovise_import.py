"""Retrovise world importer for Blender 5.3+.

One file, two uses:
- Blender add-on: File > Import > Retrovise world (.zip), from an owner export bundle.
- Shared scene builder for the offline lab converter (apps/lab/blender-scene.py).

The bundle holds Gaussian splat PLY layers (the original world plus optional memory
layers), the photo camera and a provenance record. Nothing here contacts a network.
"""
import hashlib
import json
import math
import re
import shutil
import tempfile
import zipfile
from pathlib import Path

import bpy
from mathutils import Matrix, Quaternion, Vector

bl_info = {
    "name": "Retrovise world importer",
    "author": "Retrovise",
    "version": (1, 1, 0),
    "blender": (5, 3, 0),
    "location": "File > Import > Retrovise world (.zip)",
    "description": "Import a Retrovise world export: splat layers, photo camera and provenance",
    "category": "Import-Export",
}

SCHEMA_VERSION = 1
LAYER_FILE = re.compile(r"^layers/[0-9]{1,2}-(original|memory)\.ply$")
SHA256 = re.compile(r"^[0-9a-f]{64}$")
# Reconstruction frames are Y-up; Blender is Z-up. One shared transform keeps
# splats and camera consistent and preserves relative units.
BASIS = Matrix.Rotation(math.pi / 2, 4, 'X')
MAX_LAYERS = 16
MAX_LAYER_BYTES = 256 * 1024 * 1024


def _finite(value, name, positive=False):
    if not isinstance(value, (int, float)) or isinstance(value, bool) or not math.isfinite(value):
        raise ValueError(f"Invalid {name}")
    if positive and value <= 0:
        raise ValueError(f"Invalid {name}")
    return float(value)


def validate_spec(spec):
    """Strict structural check of a scene spec or bundle manifest."""
    if not isinstance(spec, dict) or spec.get("schemaVersion") != SCHEMA_VERSION:
        raise ValueError("Unsupported Retrovise export version")
    layers = spec.get("layers")
    if not isinstance(layers, list) or not 1 <= len(layers) <= MAX_LAYERS:
        raise ValueError("Invalid layer list")
    for index, layer in enumerate(layers):
        if not isinstance(layer, dict) or not LAYER_FILE.match(str(layer.get("file", ""))):
            raise ValueError("Invalid layer file")
        if (index == 0) != (layer.get("role") == "original") or layer.get("role") not in ("original", "memory"):
            raise ValueError("The first layer, and only the first, must be the original world")
        if not SHA256.match(str(layer.get("sha256", ""))):
            raise ValueError("Invalid layer hash")
        if not isinstance(layer.get("name"), str) or not 0 < len(layer["name"]) <= 64:
            raise ValueError("Invalid layer name")
    camera = spec.get("camera")
    if not isinstance(camera, dict):
        raise ValueError("Missing camera")
    if camera.get("coordinateSystem") not in ("rub", "rdf"):
        raise ValueError("Unsupported camera coordinate system")
    for key in ("width", "height", "fx", "fy"):
        _finite(camera.get(key), key, positive=True)
    for key in ("cx", "cy"):
        _finite(camera.get(key), key)
    if len(camera.get("position", [])) != 3 or len(camera.get("quaternion", [])) != 4:
        raise ValueError("Invalid camera pose")
    for v in camera["position"] + camera["quaternion"]:
        _finite(v, "camera pose")
    if not isinstance(camera.get("label"), str) or not isinstance(camera.get("verified"), bool):
        raise ValueError("Invalid camera label")
    if not isinstance(spec.get("provenance"), dict):
        raise ValueError("Missing provenance")
    return spec


def _collection(scene, name):
    # Collection names are global. Reusing an earlier import would link its
    # geometry into this world and expose new edits in the earlier scene.
    collection = bpy.data.collections.new(name)
    scene.collection.children.link(collection)
    return collection


def _move(obj, target):
    for owner in list(obj.users_collection):
        owner.objects.unlink(obj)
    target.objects.link(obj)


def camera_matrix(camera):
    """Camera-to-world matrix in Blender's frame (RUB camera axes)."""
    x, y, z, w = camera["quaternion"]
    pose = Matrix.Translation(Vector(camera["position"])) @ Quaternion((w, x, y, z)).normalized().to_matrix().to_4x4()
    if camera["coordinateSystem"] == "rdf":
        pose = pose @ Matrix.Rotation(math.pi, 4, 'X')
    return BASIS @ pose


def build_scene(folder, spec, scene=None):
    """Import layers from folder into scene and add the photo camera. Returns the objects."""
    validate_spec(spec)
    folder = Path(folder)
    scene = scene or bpy.context.scene
    world_collection = _collection(scene, "Retrovise world")
    memory_collection = _collection(scene, "Retrovise memories")
    clouds = []
    for index, layer in enumerate(spec["layers"]):
        path = folder / layer["file"]
        before = set(bpy.data.objects)
        # Identity axis mapping: positions stay in the reconstruction frame.
        bpy.ops.wm.ply_import(filepath=str(path), forward_axis='Y', up_axis='Z')
        added = [o for o in bpy.data.objects if o not in before]
        if len(added) != 1 or added[0].type != 'POINTCLOUD':
            raise ValueError("Expected native Gaussian splats (Blender 5.3 or newer)")
        obj = added[0]
        obj.name = layer["name"]
        obj.data.name = layer["name"]
        obj.matrix_world = BASIS
        obj["source_ply_sha256"] = layer["sha256"]
        obj["retrovise_role"] = layer["role"]
        _move(obj, world_collection if index == 0 else memory_collection)
        clouds.append(obj)

    cam = spec["camera"]
    data = bpy.data.cameras.new(cam["label"])
    photo = bpy.data.objects.new(cam["label"], data)
    world_collection.objects.link(photo)
    scene.camera = photo
    photo.matrix_world = camera_matrix(cam)
    photo["retrovise_camera_verified"] = cam["verified"]
    width, height = int(cam["width"]), int(cam["height"])
    render = scene.render
    render.resolution_x, render.resolution_y = width, height
    render.resolution_percentage = 100
    ratio = cam["fx"] / cam["fy"]
    render.pixel_aspect_x, render.pixel_aspect_y = max(1, 1 / ratio), max(1, ratio)
    render.filepath = "//render/"
    data.sensor_fit = 'HORIZONTAL'
    data.lens = data.sensor_width * cam["fx"] / width
    data.shift_x = (width / 2 - cam["cx"]) / width
    data.shift_y = (cam["cy"] - height / 2) * ratio / width
    # Clip range from the world's extent keeps viewport depth precision usable.
    eye = photo.matrix_world.translation
    far = max(((o.matrix_world @ Vector(c)) - eye).length for o in clouds for c in o.bound_box)
    data.clip_end = max(1.0, far * 2.0)
    data.clip_start = data.clip_end / 10000.0

    render.engine = 'CYCLES'
    scene.cycles.samples = 128
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.use_denoising = True
    scene.view_settings.view_transform = 'Standard'
    # Match the native viewer more closely on the room and café checks.
    # Only display settings change. All imported splat attributes stay intact.
    scene.view_settings.gamma = 0.75
    if scene.world is None:
        scene.world = bpy.data.worlds.new("Black background")
    scene.world.color = (0, 0, 0)
    scene.unit_settings.system = 'METRIC' if spec["provenance"].get("scale") == "metric" else 'NONE'

    provenance = dict(spec["provenance"])
    scene["retrovise_provenance"] = json.dumps(provenance, sort_keys=True)
    scene["Retrovise"] = provenance.get("notice", "AI-generated world.")
    return {"clouds": clouds, "camera": photo}


def import_new_scene(context, path):
    """Keep the user's project camera, objects, lighting and output settings intact."""
    window = context.window
    previous = window.scene
    scene = bpy.data.scenes.new("Retrovise")
    try:
        window.scene = scene
        result = import_bundle(path, scene)
    except Exception:
        window.scene = previous
        # Only clean this import's isolated scene. Never run a global orphan purge.
        objects = list(scene.objects)
        collections = list(scene.collection.children)
        data = [obj.data for obj in objects if obj.data is not None]
        if scene.world is not None:
            data.append(scene.world)
        bpy.data.scenes.remove(scene)
        for collection in collections:
            if collection.users == 0:
                bpy.data.collections.remove(collection)
        for obj in objects:
            if obj.users == 0:
                bpy.data.objects.remove(obj)
        bpy.data.batch_remove(ids=[item for item in set(data) if item.users == 0])
        raise
    # Leave other windows and workspaces alone. The same viewport can be
    # shared across scenes, so users can always return via the scene selector.
    for area in window.screen.areas:
        if area.type == 'VIEW_3D':
            area.spaces.active.region_3d.view_perspective = 'CAMERA'
    return result


def _sha256(path):
    digest = hashlib.sha256()
    with open(path, "rb") as handle:
        for chunk in iter(lambda: handle.read(1 << 20), b""):
            digest.update(chunk)
    return digest.hexdigest()


def extract_bundle(zip_path, destination):
    """Extract only the files the manifest names, after checking sizes and hashes."""
    destination = Path(destination)
    with zipfile.ZipFile(zip_path) as bundle:
        manifest = json.loads(bundle.read("manifest.json").decode("utf8"))
        validate_spec(manifest)
        for layer in manifest["layers"]:
            info = bundle.getinfo(layer["file"])
            if info.file_size > MAX_LAYER_BYTES:
                raise ValueError("Layer too large")
            target = destination / layer["file"]
            target.parent.mkdir(parents=True, exist_ok=True)
            with bundle.open(info) as source, open(target, "wb") as sink:
                shutil.copyfileobj(source, sink)
            if _sha256(target) != layer["sha256"]:
                raise ValueError("Layer hash mismatch: the export is damaged")
    return manifest


def import_bundle(zip_path, scene=None):
    work = Path(tempfile.mkdtemp(prefix="retrovise-import-"))
    try:
        manifest = extract_bundle(zip_path, work)
        return build_scene(work, manifest, scene)
    finally:
        shutil.rmtree(work, ignore_errors=True)


try:
    from bpy.props import StringProperty
    from bpy_extras.io_utils import ImportHelper

    class IMPORT_SCENE_OT_retrovise(bpy.types.Operator, ImportHelper):
        """Import a Retrovise world export (.zip)"""
        bl_idname = "import_scene.retrovise_world"
        bl_label = "Import Retrovise world"
        bl_options = {'REGISTER', 'UNDO'}
        filename_ext = ".zip"
        filter_glob: StringProperty(default="*.zip", options={'HIDDEN'})

        def execute(self, context):
            if bpy.app.version < (5, 3, 0):
                self.report({'ERROR'}, "Retrovise worlds need Blender 5.3 or newer")
                return {'CANCELLED'}
            try:
                result = import_new_scene(context, self.filepath)
            except (ValueError, KeyError, OSError, RuntimeError, zipfile.BadZipFile) as error:
                self.report({'ERROR'}, f"Could not import this Retrovise export: {error}")
                return {'CANCELLED'}
            self.report({'INFO'}, f"Imported {len(result['clouds'])} layer(s) in a new scene. Press F12 to render.")
            return {'FINISHED'}

    def _menu(self, _context):
        self.layout.operator(IMPORT_SCENE_OT_retrovise.bl_idname, text="Retrovise world (.zip)")

    def register():
        bpy.utils.register_class(IMPORT_SCENE_OT_retrovise)
        bpy.types.TOPBAR_MT_file_import.append(_menu)

    def unregister():
        bpy.types.TOPBAR_MT_file_import.remove(_menu)
        bpy.utils.unregister_class(IMPORT_SCENE_OT_retrovise)
except ImportError:  # Imported outside Blender's UI modules.
    pass
