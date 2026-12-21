"""Run only in a new background Blender. Never import any code from a world ZIP."""
import hashlib
import json
import math
from pathlib import Path
import re
import sys
import zipfile
import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
import retrovise_import as rv

def require(condition):
    if not condition:
        raise ValueError("Unsupported or damaged Retrovise world")

def validate_ply(data, layer):
    end = data.find(b"end_header\n", 0, 16384)
    require(end > 0)
    header = data[:end].decode("ascii").splitlines()
    require(header[:2] == ["ply", "format binary_little_endian 1.0"])
    lines = [s for s in header[2:] if not s.startswith("comment ")]
    count, degree = layer["count"], layer["degree"]
    require(type(count) is int and 0 < count <= 250000 and type(degree) is int and degree in range(4))
    require(lines[0] == f"element vertex {count}")
    names = {"x","y","z","opacity"} | {f"f_rest_{i}" for i in range(3*((degree+1)**2-1))}
    for prefix, n in (("scale",3),("rot",4),("f_dc",3)):
        names.update(f"{prefix}_{i}" for i in range(n))
    require(all(re.fullmatch(r"property float [a-z0-9_]+", s) for s in lines[1:]))
    actual = [s.split()[-1] for s in lines[1:]]
    require(names <= set(actual) <= names | {"source_view","view_support"} and len(set(actual)) == len(actual))
    require(len(data) == end + 11 + count * 4 * len(actual))
    import numpy as np
    values = np.frombuffer(data, dtype="<f4", offset=end+11).reshape(count, len(actual))
    require(np.isfinite(values).all() and np.max(np.abs(values)) <= 1e6)
    require(np.max(np.abs(values[:, [actual.index(f"scale_{i}") for i in range(3)]])) <= 20)
    require(np.min(np.linalg.norm(values[:, [actual.index(f"rot_{i}") for i in range(4)]], axis=1)) >= 1e-6)

def prepare(archive, folder):
    with zipfile.ZipFile(archive) as z:
        members = z.infolist()
        require(len(members) <= 24 and len({i.filename for i in members}) == len(members))
        require(z.getinfo("manifest.json").file_size <= 65536 and z.getinfo("NOTICE.txt").file_size <= 65536)
        spec = rv.validate_spec(json.loads(z.read("manifest.json")))
        require(spec["provenance"].get("generator") == "Retrovise" and spec["provenance"].get("aiGenerated") is True)
        cam = spec["camera"]
        require(all(type(cam[k]) is int and 4 <= cam[k] <= 65536 for k in ["width","height"]))
        require(.99 < math.hypot(*cam["quaternion"]) < 1.01 and all(1 <= cam[k] <= 1e7 for k in ["fx","fy"]))
        require(cam["label"] == ("Original viewpoint" if cam["verified"] else "Approximate start view"))
        (folder/"layers").mkdir()
        total = 0
        for i, layer in enumerate(spec["layers"]):
            name = f"layers/{i}-{'memory' if i else 'original'}.ply"
            require(layer["file"] == name and layer["name"] == (f"Memory {i}" if i else "Original world"))
            info = z.getinfo(name)
            total += info.file_size
            require(info.file_size <= 64*1024**2 and total <= 128*1024**2)
            data = z.read(info)
            require(hashlib.sha256(data).hexdigest() == layer["sha256"])
            validate_ply(data, layer)
            (folder/name).write_bytes(data)
        return spec, z.read("NOTICE.txt").decode("utf8")

def run():
    folder = Path(sys.argv[sys.argv.index("--")+1])
    require(bpy.app.background and bpy.app.version >= (5,3,0))
    spec, notice = prepare(folder/"in.zip", folder)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    rv.build_scene(folder, spec)
    scene = bpy.context.scene
    scene["Retrovise notice"] = notice
    out = str(folder/"scene.blend")
    # Save a complete project, including a usable workspace on double-click.
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type == "VIEW_3D":
                space = area.spaces.active
                space.region_3d.view_perspective = "CAMERA"
                space.overlay.show_overlays = False
    require("FINISHED" in bpy.ops.wm.save_as_mainfile(filepath=out, compress=True, relative_remap=False))
    bpy.ops.wm.open_mainfile(filepath=out, load_ui=True, use_scripts=False)
    require(bpy.data.workspaces and bpy.data.screens)
    scene = bpy.context.scene
    clouds = {o.name:o for o in scene.objects if o.type=="POINTCLOUD"}
    require(len(clouds)==len(spec["layers"]) and scene.get("Retrovise notice")==notice)
    for layer in spec["layers"]:
        obj = clouds[layer["name"]]
        require(obj["source_ply_sha256"]==layer["sha256"] and len(obj.data.points)==layer["count"])
        expected = {f"radiance:sh_{i}" for i in range((layer["degree"]+1)**2-1)}
        require(expected | {"radiance:base", "scale","rotation"} <= set(obj.data.attributes.keys()))
    c = spec["camera"]
    require(scene.camera and scene.camera.name == c["label"])
    require((scene.render.resolution_x,scene.render.resolution_y)==(c["width"],c["height"]))
    pose = rv.camera_matrix(c)
    worst = 0
    for x,y in [(.25,.25),(.75,.75),(.5,.5)]:
        p = pose @ Vector(((x*c["width"]-c["cx"])/c["fx"],(c["cy"]-y*c["height"])/c["fy"],-1))
        u,v,z = world_to_camera_view(scene, scene.camera, p)
        worst = max(worst,abs(u-x)*c["width"],abs(1-v-y)*c["height"])
        require(z>0 and math.isfinite(u+v) and worst < .1)
    report = dict(splats=sum(l["count"] for l in spec["layers"]),memories=len(clouds)-1,
                  camera=c["label"],projectionErrorPx=round(worst,5),blender=bpy.app.version_string)
    (folder/"verified.json").write_text(json.dumps(report),encoding="utf8")

run()
