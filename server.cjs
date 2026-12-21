var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var import_mcp = require("./lib/mcp.cjs");
var import_ajv = require("./lib/ajv.cjs");
var import_fast_uri = require("./lib/fast-uri.cjs");
var import_jpeg_js = require("./lib/jpeg-js.cjs");
var import_pngjs = require("./lib/pngjs.cjs");
var import_zod_v3 = require("./lib/zod-v3.cjs");
var import_zod_classic = require("./lib/zod-classic.cjs");
var import_zod_core = require("./lib/zod-core.cjs");
var import_zod_compiler = require("./lib/zod-compiler.cjs");
var import_zod_schemas = require("./lib/zod-schemas.cjs");
var import_runtime = require("./lib/runtime.cjs");
var import_node_process = __toESM(require("node:process"));
var import_node_path = require("node:path");
var import_node_child_process = require("node:child_process");
var import_node_util = require("node:util");
var import_node_os = require("node:os");
var import_node_crypto = require("node:crypto");
var import_node_fs = require("node:fs");
var fs = __toESM(require("node:fs/promises"));
var import_node_path2 = require("node:path");
var import_node_http = require("node:http");
var import_node_crypto2 = require("node:crypto");
var import_promises = require("node:fs/promises");
var import_node_path3 = require("node:path");
var import_promises2 = require("node:fs/promises");
var import_node_path4 = require("node:path");
var import_jsqr = __toESM(require("./lib/jsqr.cjs"));
var import_node_crypto3 = require("node:crypto");
var import_node_crypto4 = require("node:crypto");
var import_node_util2 = require("node:util");
var require_gifenc = (0, import_runtime.__commonJS)({
  "node_modules/gifenc/dist/gifenc.js"(exports) {
    var __defProp2 = Object.defineProperty;
    var __markAsModule = (target) => __defProp2(target, "__esModule", { value: true });
    var __export = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    __markAsModule(exports);
    __export(exports, {
      GIFEncoder: () => GIFEncoder2,
      applyPalette: () => applyPalette2,
      default: () => src_default,
      nearestColor: () => nearestColor,
      nearestColorIndex: () => nearestColorIndex,
      nearestColorIndexWithDistance: () => nearestColorIndexWithDistance,
      prequantize: () => prequantize,
      quantize: () => quantize2,
      snapColorsToPalette: () => snapColorsToPalette
    });
    var constants_default = {
      signature: "GIF",
      version: "89a",
      trailer: 59,
      extensionIntroducer: 33,
      applicationExtensionLabel: 255,
      graphicControlExtensionLabel: 249,
      imageSeparator: 44,
      signatureSize: 3,
      versionSize: 3,
      globalColorTableFlagMask: 128,
      colorResolutionMask: 112,
      sortFlagMask: 8,
      globalColorTableSizeMask: 7,
      applicationIdentifierSize: 8,
      applicationAuthCodeSize: 3,
      disposalMethodMask: 28,
      userInputFlagMask: 2,
      transparentColorFlagMask: 1,
      localColorTableFlagMask: 128,
      interlaceFlagMask: 64,
      idSortFlagMask: 32,
      localColorTableSizeMask: 7
    };
    function createStream(initialCapacity = 256) {
      let cursor = 0;
      let contents = new Uint8Array(initialCapacity);
      return {
        get buffer() {
          return contents.buffer;
        },
        reset() {
          cursor = 0;
        },
        bytesView() {
          return contents.subarray(0, cursor);
        },
        bytes() {
          return contents.slice(0, cursor);
        },
        writeByte(byte) {
          expand(cursor + 1);
          contents[cursor] = byte;
          cursor++;
        },
        writeBytes(data, offset = 0, byteLength = data.length) {
          expand(cursor + byteLength);
          for (let i = 0; i < byteLength; i++) {
            contents[cursor++] = data[i + offset];
          }
        },
        writeBytesView(data, offset = 0, byteLength = data.byteLength) {
          expand(cursor + byteLength);
          contents.set(data.subarray(offset, offset + byteLength), cursor);
          cursor += byteLength;
        }
      };
      function expand(newCapacity) {
        var prevCapacity = contents.length;
        if (prevCapacity >= newCapacity)
          return;
        var CAPACITY_DOUBLING_MAX = 1024 * 1024;
        newCapacity = Math.max(newCapacity, prevCapacity * (prevCapacity < CAPACITY_DOUBLING_MAX ? 2 : 1.125) >>> 0);
        if (prevCapacity != 0)
          newCapacity = Math.max(newCapacity, 256);
        const oldContents = contents;
        contents = new Uint8Array(newCapacity);
        if (cursor > 0)
          contents.set(oldContents.subarray(0, cursor), 0);
      }
    }
    var BITS = 12;
    var DEFAULT_HSIZE = 5003;
    var MASKS = [
      0,
      1,
      3,
      7,
      15,
      31,
      63,
      127,
      255,
      511,
      1023,
      2047,
      4095,
      8191,
      16383,
      32767,
      65535
    ];
    function lzwEncode(width, height, pixels, colorDepth, outStream = createStream(512), accum = new Uint8Array(256), htab = new Int32Array(DEFAULT_HSIZE), codetab = new Int32Array(DEFAULT_HSIZE)) {
      const hsize = htab.length;
      const initCodeSize = Math.max(2, colorDepth);
      accum.fill(0);
      codetab.fill(0);
      htab.fill(-1);
      let cur_accum = 0;
      let cur_bits = 0;
      const init_bits = initCodeSize + 1;
      const g_init_bits = init_bits;
      let clear_flg = false;
      let n_bits = g_init_bits;
      let maxcode = (1 << n_bits) - 1;
      const ClearCode = 1 << init_bits - 1;
      const EOFCode = ClearCode + 1;
      let free_ent = ClearCode + 2;
      let a_count = 0;
      let ent = pixels[0];
      let hshift = 0;
      for (let fcode = hsize; fcode < 65536; fcode *= 2) {
        ++hshift;
      }
      hshift = 8 - hshift;
      outStream.writeByte(initCodeSize);
      output(ClearCode);
      const length = pixels.length;
      for (let idx = 1; idx < length; idx++) {
        next_block: {
          const c = pixels[idx];
          const fcode = (c << BITS) + ent;
          let i = c << hshift ^ ent;
          if (htab[i] === fcode) {
            ent = codetab[i];
            break next_block;
          }
          const disp = i === 0 ? 1 : hsize - i;
          while (htab[i] >= 0) {
            i -= disp;
            if (i < 0)
              i += hsize;
            if (htab[i] === fcode) {
              ent = codetab[i];
              break next_block;
            }
          }
          output(ent);
          ent = c;
          if (free_ent < 1 << BITS) {
            codetab[i] = free_ent++;
            htab[i] = fcode;
          } else {
            htab.fill(-1);
            free_ent = ClearCode + 2;
            clear_flg = true;
            output(ClearCode);
          }
        }
      }
      output(ent);
      output(EOFCode);
      outStream.writeByte(0);
      return outStream.bytesView();
      function output(code) {
        cur_accum &= MASKS[cur_bits];
        if (cur_bits > 0)
          cur_accum |= code << cur_bits;
        else
          cur_accum = code;
        cur_bits += n_bits;
        while (cur_bits >= 8) {
          accum[a_count++] = cur_accum & 255;
          if (a_count >= 254) {
            outStream.writeByte(a_count);
            outStream.writeBytesView(accum, 0, a_count);
            a_count = 0;
          }
          cur_accum >>= 8;
          cur_bits -= 8;
        }
        if (free_ent > maxcode || clear_flg) {
          if (clear_flg) {
            n_bits = g_init_bits;
            maxcode = (1 << n_bits) - 1;
            clear_flg = false;
          } else {
            ++n_bits;
            maxcode = n_bits === BITS ? 1 << n_bits : (1 << n_bits) - 1;
          }
        }
        if (code == EOFCode) {
          while (cur_bits > 0) {
            accum[a_count++] = cur_accum & 255;
            if (a_count >= 254) {
              outStream.writeByte(a_count);
              outStream.writeBytesView(accum, 0, a_count);
              a_count = 0;
            }
            cur_accum >>= 8;
            cur_bits -= 8;
          }
          if (a_count > 0) {
            outStream.writeByte(a_count);
            outStream.writeBytesView(accum, 0, a_count);
            a_count = 0;
          }
        }
      }
    }
    var lzwEncode_default = lzwEncode;
    function rgb888_to_rgb565(r, g, b) {
      return r << 8 & 63488 | g << 2 & 992 | b >> 3;
    }
    function rgba8888_to_rgba4444(r, g, b, a) {
      return r >> 4 | g & 240 | (b & 240) << 4 | (a & 240) << 8;
    }
    function rgb888_to_rgb444(r, g, b) {
      return r >> 4 << 8 | g & 240 | b >> 4;
    }
    function clamp(value, min, max) {
      return value < min ? min : value > max ? max : value;
    }
    function sqr(value) {
      return value * value;
    }
    function find_nn(bins, idx, hasAlpha) {
      var nn = 0;
      var err2 = 1e100;
      const bin1 = bins[idx];
      const n1 = bin1.cnt;
      const wa = bin1.ac;
      const wr = bin1.rc;
      const wg = bin1.gc;
      const wb = bin1.bc;
      for (var i = bin1.fw; i != 0; i = bins[i].fw) {
        const bin = bins[i];
        const n2 = bin.cnt;
        const nerr2 = n1 * n2 / (n1 + n2);
        if (nerr2 >= err2)
          continue;
        var nerr = 0;
        if (hasAlpha) {
          nerr += nerr2 * sqr(bin.ac - wa);
          if (nerr >= err2)
            continue;
        }
        nerr += nerr2 * sqr(bin.rc - wr);
        if (nerr >= err2)
          continue;
        nerr += nerr2 * sqr(bin.gc - wg);
        if (nerr >= err2)
          continue;
        nerr += nerr2 * sqr(bin.bc - wb);
        if (nerr >= err2)
          continue;
        err2 = nerr;
        nn = i;
      }
      bin1.err = err2;
      bin1.nn = nn;
    }
    function create_bin() {
      return {
        ac: 0,
        rc: 0,
        gc: 0,
        bc: 0,
        cnt: 0,
        nn: 0,
        fw: 0,
        bk: 0,
        tm: 0,
        mtm: 0,
        err: 0
      };
    }
    function create_bin_list(data, format) {
      const bincount = format === "rgb444" ? 4096 : 65536;
      const bins = new Array(bincount);
      const size = data.length;
      if (format === "rgba4444") {
        for (let i = 0; i < size; ++i) {
          const color = data[i];
          const a = color >> 24 & 255;
          const b = color >> 16 & 255;
          const g = color >> 8 & 255;
          const r = color & 255;
          const index = rgba8888_to_rgba4444(r, g, b, a);
          let bin = index in bins ? bins[index] : bins[index] = create_bin();
          bin.rc += r;
          bin.gc += g;
          bin.bc += b;
          bin.ac += a;
          bin.cnt++;
        }
      } else if (format === "rgb444") {
        for (let i = 0; i < size; ++i) {
          const color = data[i];
          const b = color >> 16 & 255;
          const g = color >> 8 & 255;
          const r = color & 255;
          const index = rgb888_to_rgb444(r, g, b);
          let bin = index in bins ? bins[index] : bins[index] = create_bin();
          bin.rc += r;
          bin.gc += g;
          bin.bc += b;
          bin.cnt++;
        }
      } else {
        for (let i = 0; i < size; ++i) {
          const color = data[i];
          const b = color >> 16 & 255;
          const g = color >> 8 & 255;
          const r = color & 255;
          const index = rgb888_to_rgb565(r, g, b);
          let bin = index in bins ? bins[index] : bins[index] = create_bin();
          bin.rc += r;
          bin.gc += g;
          bin.bc += b;
          bin.cnt++;
        }
      }
      return bins;
    }
    function quantize2(rgba, maxColors, opts = {}) {
      const {
        format = "rgb565",
        clearAlpha = true,
        clearAlphaColor = 0,
        clearAlphaThreshold = 0,
        oneBitAlpha = false
      } = opts;
      if (!rgba || !rgba.buffer) {
        throw new Error("quantize() expected RGBA Uint8Array data");
      }
      if (!(rgba instanceof Uint8Array) && !(rgba instanceof Uint8ClampedArray)) {
        throw new Error("quantize() expected RGBA Uint8Array data");
      }
      const data = new Uint32Array(rgba.buffer);
      let useSqrt = opts.useSqrt !== false;
      const hasAlpha = format === "rgba4444";
      const bins = create_bin_list(data, format);
      const bincount = bins.length;
      const bincountMinusOne = bincount - 1;
      const heap = new Uint32Array(bincount + 1);
      var maxbins = 0;
      for (var i = 0; i < bincount; ++i) {
        const bin = bins[i];
        if (bin != null) {
          var d = 1 / bin.cnt;
          if (hasAlpha)
            bin.ac *= d;
          bin.rc *= d;
          bin.gc *= d;
          bin.bc *= d;
          bins[maxbins++] = bin;
        }
      }
      if (sqr(maxColors) / maxbins < 0.022) {
        useSqrt = false;
      }
      var i = 0;
      for (; i < maxbins - 1; ++i) {
        bins[i].fw = i + 1;
        bins[i + 1].bk = i;
        if (useSqrt)
          bins[i].cnt = Math.sqrt(bins[i].cnt);
      }
      if (useSqrt)
        bins[i].cnt = Math.sqrt(bins[i].cnt);
      var h, l, l2;
      for (i = 0; i < maxbins; ++i) {
        find_nn(bins, i, false);
        var err2 = bins[i].err;
        for (l = ++heap[0]; l > 1; l = l2) {
          l2 = l >> 1;
          if (bins[h = heap[l2]].err <= err2)
            break;
          heap[l] = h;
        }
        heap[l] = i;
      }
      var extbins = maxbins - maxColors;
      for (i = 0; i < extbins; ) {
        var tb;
        for (; ; ) {
          var b1 = heap[1];
          tb = bins[b1];
          if (tb.tm >= tb.mtm && bins[tb.nn].mtm <= tb.tm)
            break;
          if (tb.mtm == bincountMinusOne)
            b1 = heap[1] = heap[heap[0]--];
          else {
            find_nn(bins, b1, false);
            tb.tm = i;
          }
          var err2 = bins[b1].err;
          for (l = 1; (l2 = l + l) <= heap[0]; l = l2) {
            if (l2 < heap[0] && bins[heap[l2]].err > bins[heap[l2 + 1]].err)
              l2++;
            if (err2 <= bins[h = heap[l2]].err)
              break;
            heap[l] = h;
          }
          heap[l] = b1;
        }
        var nb = bins[tb.nn];
        var n1 = tb.cnt;
        var n2 = nb.cnt;
        var d = 1 / (n1 + n2);
        if (hasAlpha)
          tb.ac = d * (n1 * tb.ac + n2 * nb.ac);
        tb.rc = d * (n1 * tb.rc + n2 * nb.rc);
        tb.gc = d * (n1 * tb.gc + n2 * nb.gc);
        tb.bc = d * (n1 * tb.bc + n2 * nb.bc);
        tb.cnt += nb.cnt;
        tb.mtm = ++i;
        bins[nb.bk].fw = nb.fw;
        bins[nb.fw].bk = nb.bk;
        nb.mtm = bincountMinusOne;
      }
      let palette = [];
      var k = 0;
      for (i = 0; ; ++k) {
        let r = clamp(Math.round(bins[i].rc), 0, 255);
        let g = clamp(Math.round(bins[i].gc), 0, 255);
        let b = clamp(Math.round(bins[i].bc), 0, 255);
        let a = 255;
        if (hasAlpha) {
          a = clamp(Math.round(bins[i].ac), 0, 255);
          if (oneBitAlpha) {
            const threshold = typeof oneBitAlpha === "number" ? oneBitAlpha : 127;
            a = a <= threshold ? 0 : 255;
          }
          if (clearAlpha && a <= clearAlphaThreshold) {
            r = g = b = clearAlphaColor;
            a = 0;
          }
        }
        const color = hasAlpha ? [r, g, b, a] : [r, g, b];
        const exists = existsInPalette(palette, color);
        if (!exists)
          palette.push(color);
        if ((i = bins[i].fw) == 0)
          break;
      }
      return palette;
    }
    function existsInPalette(palette, color) {
      for (let i = 0; i < palette.length; i++) {
        const p = palette[i];
        let matchesRGB = p[0] === color[0] && p[1] === color[1] && p[2] === color[2];
        let matchesAlpha = p.length >= 4 && color.length >= 4 ? p[3] === color[3] : true;
        if (matchesRGB && matchesAlpha)
          return true;
      }
      return false;
    }
    function euclideanDistanceSquared(a, b) {
      var sum = 0;
      var n;
      for (n = 0; n < a.length; n++) {
        const dx = a[n] - b[n];
        sum += dx * dx;
      }
      return sum;
    }
    function roundStep(byte, step) {
      return step > 1 ? Math.round(byte / step) * step : byte;
    }
    function prequantize(rgba, { roundRGB = 5, roundAlpha = 10, oneBitAlpha = null } = {}) {
      const data = new Uint32Array(rgba.buffer);
      for (let i = 0; i < data.length; i++) {
        const color = data[i];
        let a = color >> 24 & 255;
        let b = color >> 16 & 255;
        let g = color >> 8 & 255;
        let r = color & 255;
        a = roundStep(a, roundAlpha);
        if (oneBitAlpha) {
          const threshold = typeof oneBitAlpha === "number" ? oneBitAlpha : 127;
          a = a <= threshold ? 0 : 255;
        }
        r = roundStep(r, roundRGB);
        g = roundStep(g, roundRGB);
        b = roundStep(b, roundRGB);
        data[i] = a << 24 | b << 16 | g << 8 | r << 0;
      }
    }
    function applyPalette2(rgba, palette, format = "rgb565") {
      if (!rgba || !rgba.buffer) {
        throw new Error("quantize() expected RGBA Uint8Array data");
      }
      if (!(rgba instanceof Uint8Array) && !(rgba instanceof Uint8ClampedArray)) {
        throw new Error("quantize() expected RGBA Uint8Array data");
      }
      if (palette.length > 256) {
        throw new Error("applyPalette() only works with 256 colors or less");
      }
      const data = new Uint32Array(rgba.buffer);
      const length = data.length;
      const bincount = format === "rgb444" ? 4096 : 65536;
      const index = new Uint8Array(length);
      const cache = new Array(bincount);
      const hasAlpha = format === "rgba4444";
      if (format === "rgba4444") {
        for (let i = 0; i < length; i++) {
          const color = data[i];
          const a = color >> 24 & 255;
          const b = color >> 16 & 255;
          const g = color >> 8 & 255;
          const r = color & 255;
          const key = rgba8888_to_rgba4444(r, g, b, a);
          const idx = key in cache ? cache[key] : cache[key] = nearestColorIndexRGBA(r, g, b, a, palette);
          index[i] = idx;
        }
      } else {
        const rgb888_to_key = format === "rgb444" ? rgb888_to_rgb444 : rgb888_to_rgb565;
        for (let i = 0; i < length; i++) {
          const color = data[i];
          const b = color >> 16 & 255;
          const g = color >> 8 & 255;
          const r = color & 255;
          const key = rgb888_to_key(r, g, b);
          const idx = key in cache ? cache[key] : cache[key] = nearestColorIndexRGB(r, g, b, palette);
          index[i] = idx;
        }
      }
      return index;
    }
    function nearestColorIndexRGBA(r, g, b, a, palette) {
      let k = 0;
      let mindist = 1e100;
      for (let i = 0; i < palette.length; i++) {
        const px2 = palette[i];
        const a2 = px2[3];
        let curdist = sqr2(a2 - a);
        if (curdist > mindist)
          continue;
        const r2 = px2[0];
        curdist += sqr2(r2 - r);
        if (curdist > mindist)
          continue;
        const g2 = px2[1];
        curdist += sqr2(g2 - g);
        if (curdist > mindist)
          continue;
        const b2 = px2[2];
        curdist += sqr2(b2 - b);
        if (curdist > mindist)
          continue;
        mindist = curdist;
        k = i;
      }
      return k;
    }
    function nearestColorIndexRGB(r, g, b, palette) {
      let k = 0;
      let mindist = 1e100;
      for (let i = 0; i < palette.length; i++) {
        const px2 = palette[i];
        const r2 = px2[0];
        let curdist = sqr2(r2 - r);
        if (curdist > mindist)
          continue;
        const g2 = px2[1];
        curdist += sqr2(g2 - g);
        if (curdist > mindist)
          continue;
        const b2 = px2[2];
        curdist += sqr2(b2 - b);
        if (curdist > mindist)
          continue;
        mindist = curdist;
        k = i;
      }
      return k;
    }
    function snapColorsToPalette(palette, knownColors, threshold = 5) {
      if (!palette.length || !knownColors.length)
        return;
      const paletteRGB = palette.map((p) => p.slice(0, 3));
      const thresholdSq = threshold * threshold;
      const dim = palette[0].length;
      for (let i = 0; i < knownColors.length; i++) {
        let color = knownColors[i];
        if (color.length < dim) {
          color = [color[0], color[1], color[2], 255];
        } else if (color.length > dim) {
          color = color.slice(0, 3);
        } else {
          color = color.slice();
        }
        const r = nearestColorIndexWithDistance(paletteRGB, color.slice(0, 3), euclideanDistanceSquared);
        const idx = r[0];
        const distanceSq = r[1];
        if (distanceSq > 0 && distanceSq <= thresholdSq) {
          palette[idx] = color;
        }
      }
    }
    function sqr2(a) {
      return a * a;
    }
    function nearestColorIndex(colors, pixel, distanceFn = euclideanDistanceSquared) {
      let minDist = Infinity;
      let minDistIndex = -1;
      for (let j = 0; j < colors.length; j++) {
        const paletteColor = colors[j];
        const dist = distanceFn(pixel, paletteColor);
        if (dist < minDist) {
          minDist = dist;
          minDistIndex = j;
        }
      }
      return minDistIndex;
    }
    function nearestColorIndexWithDistance(colors, pixel, distanceFn = euclideanDistanceSquared) {
      let minDist = Infinity;
      let minDistIndex = -1;
      for (let j = 0; j < colors.length; j++) {
        const paletteColor = colors[j];
        const dist = distanceFn(pixel, paletteColor);
        if (dist < minDist) {
          minDist = dist;
          minDistIndex = j;
        }
      }
      return [minDistIndex, minDist];
    }
    function nearestColor(colors, pixel, distanceFn = euclideanDistanceSquared) {
      return colors[nearestColorIndex(colors, pixel, distanceFn)];
    }
    function GIFEncoder2(opt = {}) {
      const { initialCapacity = 4096, auto = true } = opt;
      const stream = createStream(initialCapacity);
      const HSIZE = 5003;
      const accum = new Uint8Array(256);
      const htab = new Int32Array(HSIZE);
      const codetab = new Int32Array(HSIZE);
      let hasInit = false;
      return {
        reset() {
          stream.reset();
          hasInit = false;
        },
        finish() {
          stream.writeByte(constants_default.trailer);
        },
        bytes() {
          return stream.bytes();
        },
        bytesView() {
          return stream.bytesView();
        },
        get buffer() {
          return stream.buffer;
        },
        get stream() {
          return stream;
        },
        writeHeader,
        writeFrame(index, width, height, opts = {}) {
          const {
            transparent = false,
            transparentIndex = 0,
            delay = 0,
            palette = null,
            repeat = 0,
            colorDepth = 8,
            dispose = -1
          } = opts;
          let first = false;
          if (auto) {
            if (!hasInit) {
              first = true;
              writeHeader();
              hasInit = true;
            }
          } else {
            first = Boolean(opts.first);
          }
          width = Math.max(0, Math.floor(width));
          height = Math.max(0, Math.floor(height));
          if (first) {
            if (!palette) {
              throw new Error("First frame must include a { palette } option");
            }
            encodeLogicalScreenDescriptor(stream, width, height, palette, colorDepth);
            encodeColorTable(stream, palette);
            if (repeat >= 0) {
              encodeNetscapeExt(stream, repeat);
            }
          }
          const delayTime = Math.round(delay / 10);
          encodeGraphicControlExt(stream, dispose, delayTime, transparent, transparentIndex);
          const useLocalColorTable = Boolean(palette) && !first;
          encodeImageDescriptor(stream, width, height, useLocalColorTable ? palette : null);
          if (useLocalColorTable)
            encodeColorTable(stream, palette);
          encodePixels(stream, index, width, height, colorDepth, accum, htab, codetab);
        }
      };
      function writeHeader() {
        writeUTFBytes(stream, "GIF89a");
      }
    }
    function encodeGraphicControlExt(stream, dispose, delay, transparent, transparentIndex) {
      stream.writeByte(33);
      stream.writeByte(249);
      stream.writeByte(4);
      if (transparentIndex < 0) {
        transparentIndex = 0;
        transparent = false;
      }
      var transp, disp;
      if (!transparent) {
        transp = 0;
        disp = 0;
      } else {
        transp = 1;
        disp = 2;
      }
      if (dispose >= 0) {
        disp = dispose & 7;
      }
      disp <<= 2;
      const userInput = 0;
      stream.writeByte(0 | disp | userInput | transp);
      writeUInt16(stream, delay);
      stream.writeByte(transparentIndex || 0);
      stream.writeByte(0);
    }
    function encodeLogicalScreenDescriptor(stream, width, height, palette, colorDepth = 8) {
      const globalColorTableFlag = 1;
      const sortFlag = 0;
      const globalColorTableSize = colorTableSize(palette.length) - 1;
      const fields = globalColorTableFlag << 7 | colorDepth - 1 << 4 | sortFlag << 3 | globalColorTableSize;
      const backgroundColorIndex = 0;
      const pixelAspectRatio = 0;
      writeUInt16(stream, width);
      writeUInt16(stream, height);
      stream.writeBytes([fields, backgroundColorIndex, pixelAspectRatio]);
    }
    function encodeNetscapeExt(stream, repeat) {
      stream.writeByte(33);
      stream.writeByte(255);
      stream.writeByte(11);
      writeUTFBytes(stream, "NETSCAPE2.0");
      stream.writeByte(3);
      stream.writeByte(1);
      writeUInt16(stream, repeat);
      stream.writeByte(0);
    }
    function encodeColorTable(stream, palette) {
      const colorTableLength = 1 << colorTableSize(palette.length);
      for (let i = 0; i < colorTableLength; i++) {
        let color = [0, 0, 0];
        if (i < palette.length) {
          color = palette[i];
        }
        stream.writeByte(color[0]);
        stream.writeByte(color[1]);
        stream.writeByte(color[2]);
      }
    }
    function encodeImageDescriptor(stream, width, height, localPalette) {
      stream.writeByte(44);
      writeUInt16(stream, 0);
      writeUInt16(stream, 0);
      writeUInt16(stream, width);
      writeUInt16(stream, height);
      if (localPalette) {
        const interlace = 0;
        const sorted = 0;
        const palSize = colorTableSize(localPalette.length) - 1;
        stream.writeByte(128 | interlace | sorted | 0 | palSize);
      } else {
        stream.writeByte(0);
      }
    }
    function encodePixels(stream, index, width, height, colorDepth = 8, accum, htab, codetab) {
      lzwEncode_default(width, height, index, colorDepth, stream, accum, htab, codetab);
    }
    function writeUInt16(stream, short) {
      stream.writeByte(short & 255);
      stream.writeByte(short >> 8 & 255);
    }
    function writeUTFBytes(stream, text) {
      for (var i = 0; i < text.length; i++) {
        stream.writeByte(text.charCodeAt(i));
      }
    }
    function colorTableSize(length) {
      return Math.max(Math.ceil(Math.log2(length)), 1);
    }
    var src_default = GIFEncoder2;
  }
});
var STDIO_DEFAULT_MAX_BUFFER_SIZE = 10 * 1024 * 1024;
var ReadBuffer = class {
  constructor(options) {
    this._maxBufferSize = options?.maxBufferSize ?? STDIO_DEFAULT_MAX_BUFFER_SIZE;
  }
  append(chunk) {
    const newSize = (this._buffer?.length ?? 0) + chunk.length;
    if (newSize > this._maxBufferSize) {
      this.clear();
      throw new Error(`ReadBuffer exceeded maximum size of ${this._maxBufferSize} bytes`);
    }
    this._buffer = this._buffer ? Buffer.concat([this._buffer, chunk]) : chunk;
  }
  readMessage() {
    if (!this._buffer) {
      return null;
    }
    const index = this._buffer.indexOf("\n");
    if (index === -1) {
      return null;
    }
    const line = this._buffer.toString("utf8", 0, index).replace(/\r$/, "");
    this._buffer = this._buffer.subarray(index + 1);
    return deserializeMessage(line);
  }
  clear() {
    this._buffer = void 0;
  }
};
function deserializeMessage(line) {
  return import_mcp.JSONRPCMessageSchema.parse(JSON.parse(line));
}
function serializeMessage(message) {
  return JSON.stringify(message) + "\n";
}
var StdioServerTransport = class {
  constructor(_stdin = import_node_process.default.stdin, _stdout = import_node_process.default.stdout, options) {
    this._stdin = _stdin;
    this._stdout = _stdout;
    this._started = false;
    this._ondata = (chunk) => {
      try {
        this._readBuffer.append(chunk);
        this.processReadBuffer();
      } catch (error2) {
        this.onerror?.(error2);
        this.close().catch(() => {
        });
      }
    };
    this._onerror = (error2) => {
      this.onerror?.(error2);
    };
    this._readBuffer = new ReadBuffer({ maxBufferSize: options?.maxBufferSize });
  }
  /**
   * Starts listening for messages on stdin.
   */
  async start() {
    if (this._started) {
      throw new Error("StdioServerTransport already started! If using Server class, note that connect() calls start() automatically.");
    }
    this._started = true;
    this._stdin.on("data", this._ondata);
    this._stdin.on("error", this._onerror);
  }
  processReadBuffer() {
    while (true) {
      try {
        const message = this._readBuffer.readMessage();
        if (message === null) {
          break;
        }
        this.onmessage?.(message);
      } catch (error2) {
        this.onerror?.(error2);
      }
    }
  }
  async close() {
    this._stdin.off("data", this._ondata);
    this._stdin.off("error", this._onerror);
    const remainingDataListeners = this._stdin.listenerCount("data");
    if (remainingDataListeners === 0) {
      this._stdin.pause();
    }
    this._readBuffer.clear();
    this.onclose?.();
  }
  send(message) {
    return new Promise((resolve2) => {
      const json = serializeMessage(message);
      if (this._stdout.write(json)) {
        resolve2();
      } else {
        this._stdout.once("drain", resolve2);
      }
    });
  }
};
var workspace = (0, import_node_path2.resolve)(process.env.RETROVISE_WORKSPACE || (0, import_node_path2.join)((0, import_node_os.homedir)(), "Retrovise"));
var maxZip = 128 * 1024 ** 2;
var Problem = class extends Error {
};
function check(ok, message = "The verified response did not match this request. No automatic retry.") {
  if (!ok) throw new Problem(message);
}
function fileKind(name) {
  check(typeof name === "string" && /^[\p{L}\p{N}_][\p{L}\p{N} _.-]{0,150}\.(?:png|jpe?g|zip)$/iu.test(name), "Use a JPEG, PNG or ZIP filename inside the Retrovise folder.");
  return /\.zip$/i.test(name) ? "zip" : /\.png$/i.test(name) ? "png" : "jpeg";
}
async function readInput(name) {
  const kind = fileKind(name), p = (0, import_node_path2.join)(workspace, name);
  const meta = await fs.lstat(p).catch(() => null);
  check(meta?.isFile() && meta.size > 0 && meta.size <= (kind === "zip" ? maxZip : 40 * 1024 ** 2), "Missing, linked or oversized input in " + workspace);
  check(await fs.realpath(p) === (0, import_node_path2.join)(await fs.realpath(workspace), name), "Choose a direct file in the workspace.");
  const data = await fs.readFile(p);
  check(data.length === meta.size, "File changed during read.");
  if (kind !== "zip") check(kind === "png" ? data.subarray(0, 8).toString("hex") === "89504e470d0a1a0a" : data.readUInt16BE(0) === 65496, "Expected a JPEG or PNG.");
  return data;
}
function executable() {
  const b = process.env.RETROVISE_BLENDER;
  if (b) {
    check((0, import_node_path2.isAbsolute)(b), "RETROVISE_BLENDER must be absolute.");
    return b;
  }
  if (process.platform === "win32") {
    const installed = (0, import_node_path2.join)(process.env.ProgramFiles || "C:/Program Files", "Blender Foundation", "Blender 5.3", "blender.exe");
    return installed;
  }
  return process.platform === "darwin" ? "/Applications/Blender.app/Contents/MacOS/Blender" : "/usr/bin/blender";
}
function runtime(folder) {
  const env = { TEMP: folder, TMP: folder, TMPDIR: folder, BLENDER_USER_RESOURCES: (0, import_node_path2.join)(folder, "profile"), PYTHONNOUSERSITE: "1" };
  if (process.platform === "win32") {
    env.SystemRoot = process.env.SystemRoot || "C:/Windows";
    env.WINDIR = env.SystemRoot;
    env.USERPROFILE = folder;
    env.LOCALAPPDATA = folder;
    env.APPDATA = folder;
  }
  env.HOME = folder;
  return { env, cwd: folder, windowsHide: true, timeout: 18e4, maxBuffer: 2 ** 20 };
}
async function preflight() {
  await fs.mkdir(workspace, { recursive: true, mode: 448 });
  await fs.access(workspace, import_node_fs.constants.W_OK);
  const exe = executable();
  const v = await (0, import_node_util.promisify)(import_node_child_process.execFile)(exe, ["--version"], runtime((0, import_node_os.tmpdir)())).catch(() => null);
  const m = /Blender (\d+)\.(\d+)\.(\d+)/.exec(v?.stdout || "");
  check(m && (Number(m[1]) > 5 || Number(m[1]) === 5 && Number(m[2]) >= 3), "Install Blender 5.3+ or set RETROVISE_BLENDER to its absolute executable path.");
  return m[0];
}
async function convert(data, scripts2) {
  check(data.length <= maxZip && data.length >= 22 && data.readUInt32LE(0) === 67324752, "Choose a Retrovise export ZIP.");
  const folder = await fs.mkdtemp((0, import_node_path2.join)((0, import_node_os.tmpdir)(), "rv-world-"));
  try {
    await fs.writeFile((0, import_node_path2.join)(folder, "in.zip"), data, { mode: 384 });
    await (0, import_node_util.promisify)(import_node_child_process.execFile)(executable(), ["--background", "--factory-startup", "--disable-autoexec", "--python-exit-code", "1", "--python", (0, import_node_path2.join)(scripts2, "convert.py"), "--", folder], runtime(folder)).catch(() => {
      throw new Problem("Blender rejected the export or failed verification. Keep the original ZIP. No new generation is required.");
    });
    const result = JSON.parse(await fs.readFile((0, import_node_path2.join)(folder, "verified.json"), "utf8"));
    const out = (0, import_node_path2.join)(workspace, "world-" + (0, import_node_crypto.randomUUID)() + ".blend");
    await fs.copyFile((0, import_node_path2.join)(folder, "scene.blend"), out, import_node_fs.constants.COPYFILE_EXCL);
    return { state: "complete", output: out, ...result };
  } finally {
    await fs.rm(folder, { recursive: true, force: true });
  }
}
var import_jpeg_js2 = (0, import_runtime.__toESM)((0, import_jpeg_js.require_jpeg_js)(), 1);
var import_pngjs2 = (0, import_runtime.__toESM)((0, import_pngjs.require_png)(), 1);
/*!
 * Copyright (c) 2023 Paul Miller (paulmillr.com)
 * SPDX-License-Identifier: MIT OR Apache-2.0
 */
var MAX_OUTPUT_SIZE = 1024;
var MAX_COMPACT_OUTPUT_SIZE = MAX_OUTPUT_SIZE * 4;
var BYTES = /* @__PURE__ */ (() => {
  const res = [];
  for (let ver = 1; ver <= 40; ver++) {
    let bits = (16 * ver + 128) * ver + 64;
    if (ver >= 2) {
      const align = Math.floor(ver / 7) + 2;
      bits -= (25 * align - 10) * align - 55;
      if (ver >= 7)
        bits -= 36;
    }
    res.push(bits >>> 3);
  }
  return res;
})();
var ECC_LEVELS = ["low", "medium", "quartile", "high"];
var WORDS_PER_BLOCK = {
  low: [
    7,
    10,
    15,
    20,
    26,
    18,
    20,
    24,
    30,
    18,
    20,
    24,
    26,
    30,
    22,
    24,
    28,
    30,
    28,
    28,
    28,
    28,
    30,
    30,
    26,
    28,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30
  ],
  medium: [
    10,
    16,
    26,
    18,
    24,
    16,
    18,
    22,
    22,
    26,
    30,
    22,
    22,
    24,
    24,
    28,
    28,
    26,
    26,
    26,
    26,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28
  ],
  quartile: [
    13,
    22,
    18,
    26,
    18,
    24,
    18,
    22,
    20,
    24,
    28,
    26,
    24,
    20,
    30,
    24,
    28,
    28,
    26,
    30,
    28,
    30,
    30,
    30,
    30,
    28,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30
  ],
  high: [
    17,
    28,
    22,
    16,
    22,
    28,
    26,
    26,
    24,
    28,
    24,
    28,
    22,
    24,
    24,
    30,
    28,
    28,
    26,
    28,
    30,
    24,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30
  ]
};
var ECC_BLOCKS = {
  low: [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
  medium: [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
  quartile: [1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
  high: [1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
};
var EC_CODE = { low: 1, medium: 0, quartile: 3, high: 2 };
var ALPHANUMERIC = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";
function alignmentPatterns(ver) {
  ver = asVersion(ver);
  if (ver === 1)
    return [];
  const last2 = 21 + 4 * (ver - 1) - 7;
  const count = Math.ceil((last2 - 6) / 28);
  let interval = Math.floor((last2 - 6) / count);
  if (interval % 2)
    interval += 1;
  else if ((last2 - 6) % count * 2 >= count)
    interval += 2;
  const res = [6];
  for (let m = 1; m < count; m++)
    res.push(last2 - (count - m) * interval);
  res.push(last2);
  return res;
}
function formatBits(ecc, mask) {
  const data = EC_CODE[ecc] << 3 | mask;
  let d = data;
  for (let i = 0; i < 10; i++)
    d = d << 1 ^ (d >> 9) * 1335;
  return (data << 10 | d) ^ 21522;
}
function versionBits(ver) {
  let d = ver;
  for (let i = 0; i < 12; i++)
    d = d << 1 ^ (d >> 11) * 7973;
  return ver << 12 | d;
}
var MODE_BITS = { numeric: 1, alphanumeric: 2, byte: 4 };
var LENGTH_BITS = {
  numeric: [10, 12, 14],
  alphanumeric: [9, 11, 13],
  byte: [8, 16, 16]
};
var GF256 = /* @__PURE__ */ (() => {
  const exp = new Uint8Array(510);
  const log = new Uint8Array(256);
  for (let i = 0, x = 1; i < 255; i++) {
    exp[i] = exp[i + 255] = x;
    log[x] = i;
    x <<= 1;
    if (x & 256)
      x ^= 285;
  }
  return { exp, log };
})();
function rsGenerator(eccWords) {
  const { exp: EXP, log: LOG } = GF256;
  const gen = new Uint8Array(eccWords);
  gen[eccWords - 1] = 1;
  for (let i = 0, root = 1; i < eccWords; i++) {
    for (let j = 0; j < eccWords; j++) {
      const c = gen[j];
      gen[j] = (c ? EXP[LOG[c] + LOG[root]] : 0) ^ (j + 1 < eccWords ? gen[j + 1] : 0);
    }
    root = EXP[LOG[root] + 1];
  }
  return gen;
}
var RS_CACHE = [];
function rsCached(eccWords) {
  let cached = RS_CACHE[eccWords];
  if (cached !== void 0)
    return cached;
  const gen = rsGenerator(eccWords);
  const { exp: EXP, log: LOG } = GF256;
  const stride2 = eccWords + 3 >>> 2;
  const mul32 = new Int32Array(256 * stride2);
  for (let f = 1; f < 256; f++) {
    const lf = LOG[f];
    for (let j = 0; j < eccWords; j++) {
      const c = gen[j];
      if (c)
        mul32[f * stride2 + (j >>> 2)] |= EXP[LOG[c] + lf] << 8 * (j & 3);
    }
  }
  return RS_CACHE[eccWords] = { gen, mul32 };
}
var RS_TMP = /* @__PURE__ */ new Int32Array(8);
function rsEcc(data, gen, mul32) {
  const eccWords = gen.length;
  const stride2 = mul32.length >>> 8;
  const last2 = stride2 - 1;
  const w = RS_TMP.fill(0, 0, stride2);
  for (let i = 0; i < data.length; i++) {
    let cur = w[0];
    const off = (data[i] ^ cur & 255) * stride2;
    for (let k = 0; k < last2; k++) {
      const next = w[k + 1];
      w[k] = (cur >>> 8 | next << 24) ^ mul32[off + k];
      cur = next;
    }
    w[last2] = cur >>> 8 ^ mul32[off + last2];
  }
  const res = new Uint8Array(eccWords);
  for (let j = 0; j < eccWords; j++)
    res[j] = w[j >>> 2] >>> 8 * (j & 3);
  return res;
}
function capacity(ver, ecc) {
  const bytes2 = BYTES[ver - 1];
  const words = WORDS_PER_BLOCK[ecc][ver - 1];
  const numBlocks = ECC_BLOCKS[ecc][ver - 1];
  const blockLen = Math.floor(bytes2 / numBlocks) - words;
  const shortBlocks = numBlocks - bytes2 % numBlocks;
  return { words, numBlocks, shortBlocks, blockLen, capacity: (bytes2 - words * numBlocks) * 8 };
}
var err = (msg) => {
  throw new Error(msg);
};
function asVersion(ver) {
  if (typeof ver !== "number")
    throw new TypeError(`"ver" expected number, got type=${typeof ver}`);
  if (!Number.isSafeInteger(ver))
    throw new RangeError(`"ver" expected safe integer, got ${ver}`);
  if (ver < 1 || ver > 40)
    throw new RangeError(`Invalid version=${ver}. Expected number [1..40]`);
  return ver;
}
function detectType(str) {
  let type = "numeric";
  for (let i = 0; i < str.length; i++) {
    const v = ALNUM_VAL[str.charCodeAt(i)];
    if (!(v >= 0))
      return "byte";
    if (v > 9)
      type = "alphanumeric";
  }
  return type;
}
var ALNUM_VAL = /* @__PURE__ */ (() => {
  const t = new Int8Array(128).fill(-1);
  for (let i = 0; i < ALPHANUMERIC.length; i++)
    t[ALPHANUMERIC.charCodeAt(i)] = i;
  return t;
})();
function encodeData(ver, ecc, text, type, utf8) {
  const cap = capacity(ver, ecc);
  const lengthBits = LENGTH_BITS[type][Math.floor((ver + 7) / 17)];
  const dataLen = type === "byte" ? utf8.length : text.length;
  if (dataLen >= 1 << lengthBits)
    err("Capacity overflow");
  const bytes2 = new Uint8Array(cap.capacity >>> 3);
  let acc = 0;
  let accBits = 0;
  let bytePos = 0;
  const push = (value, len) => {
    acc = acc << len | value;
    for (accBits += len; accBits >= 8; )
      bytes2[bytePos++] = acc >>> (accBits -= 8) & 255;
  };
  push(MODE_BITS[type], 4);
  push(dataLen, lengthBits);
  if (type === "numeric") {
    for (let i = 0; i < dataLen; i += 3) {
      const n = Math.min(3, dataLen - i);
      push(Number(text.slice(i, i + n)), [0, 4, 7, 10][n]);
    }
  } else if (type === "alphanumeric") {
    for (let i = 0; i + 1 < dataLen; i += 2)
      push(ALNUM_VAL[text.charCodeAt(i)] * 45 + ALNUM_VAL[text.charCodeAt(i + 1)], 11);
    if (dataLen & 1)
      push(ALNUM_VAL[text.charCodeAt(dataLen - 1)], 6);
  } else {
    for (let i = 0; i < utf8.length; i++)
      push(utf8[i], 8);
  }
  let bitPos = bytePos * 8 + accBits;
  if (bitPos > cap.capacity)
    err("Capacity overflow");
  if (accBits)
    bytes2[bytePos] = acc << 8 - accBits & 255;
  bitPos += Math.min(4, cap.capacity - bitPos);
  if (bitPos & 7)
    bitPos += 8 - (bitPos & 7);
  for (let i = bitPos >>> 3, pad = 0; i < bytes2.length; i++, pad ^= 1)
    bytes2[i] = pad ? 17 : 236;
  const { words, numBlocks, shortBlocks, blockLen } = cap;
  const rs = rsCached(words);
  const blocks = [];
  const eccs = [];
  for (let i = 0, pos = 0; i < numBlocks; i++) {
    const len = blockLen + (i < shortBlocks ? 0 : 1);
    blocks.push(bytes2.subarray(pos, pos + len));
    eccs.push(rsEcc(blocks[i], rs.gen, rs.mul32));
    pos += len;
  }
  const res = new Uint8Array(bytes2.length + words * numBlocks);
  let p = 0;
  for (let i = 0; i <= blockLen; i++) {
    for (const b of blocks)
      if (i < b.length)
        res[p++] = b[i];
  }
  for (let i = 0; i < words; i++)
    for (const e of eccs)
      res[p++] = e[i];
  return res;
}
function maskCalc(x, y) {
  const x2 = x % 2;
  const y2 = y % 2;
  const x3 = x % 3;
  const xy3 = x3 * (y % 3) % 3;
  const xy2 = x2 & y2;
  let bits = 0;
  if (x2 === y2)
    bits |= 1;
  if (y2 === 0)
    bits |= 2;
  if (x3 === 0)
    bits |= 4;
  if ((x + y) % 3 === 0)
    bits |= 8;
  if ((Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0)
    bits |= 16;
  if (xy2 + xy3 === 0)
    bits |= 32;
  if ((xy2 + xy3) % 2 === 0)
    bits |= 64;
  if (((x2 ^ y2) + xy3) % 2 === 0)
    bits |= 128;
  return bits;
}
var MASK_TABLE = /* @__PURE__ */ (() => {
  const t = new Uint8Array(72);
  for (let y = 0; y < 12; y++)
    for (let x = 0; x < 6; x++)
      t[y * 6 + x] = maskCalc(x, y);
  return t;
})();
function maskBits(x, y) {
  return MASK_TABLE[y % 12 * 6 + x % 6];
}
var POP16 = /* @__PURE__ */ (() => {
  const t = new Uint8Array(1 << 16);
  for (let i = 1; i < t.length; i++)
    t[i] = t[i >>> 1] + (i & 1);
  return t;
})();
var popcnt = (n) => POP16[n & 65535] + POP16[n >>> 16];
var TRANSPOSE_TMP = /* @__PURE__ */ new Int32Array(32);
function transpose32(a) {
  const masks = [1431655765, 858993459, 252645135, 16711935, 65535];
  for (let stage = 0; stage < 5; stage++) {
    const m = masks[stage];
    const s = 1 << stage;
    for (let i = 0; i < 32; i += s << 1) {
      for (let k = 0; k < s; k++) {
        const x = a[i + k];
        const y = a[i + k + s];
        const t = (x >>> s ^ y) & m;
        a[i + k] = x ^ t << s;
        a[i + k + s] = y ^ t;
      }
    }
  }
}
var mat = (size) => {
  const words = size + 31 >>> 5;
  return { size, words, v: new Int32Array(words * size) };
};
var matGet = (m, x, y) => m.v[y * m.words + (x >>> 5)] >>> (x & 31) & 1;
var matSet = (m, x, y, bit) => {
  const i = y * m.words + (x >>> 5);
  const b = 1 << (x & 31);
  m.v[i] = bit ? m.v[i] | b : m.v[i] & ~b;
};
function transposeMat(src, dst) {
  const { size, words, v } = src;
  const tmp = TRANSPOSE_TMP;
  for (let by = 0; by < size; by += 32) {
    for (let bx = 0; bx < words; bx++) {
      const rows = Math.min(32, size - by);
      for (let r = 0; r < rows; r++)
        tmp[r] = v[(by + r) * words + bx];
      tmp.fill(0, rows);
      transpose32(tmp);
      for (let i = 0, dstY = bx * 32; i < 32 && dstY < size; i++, dstY++) {
        dst.v[dstY * dst.words + (by >>> 5)] = tmp[i];
      }
    }
  }
}
function runsPenaltyVertical(m) {
  const { size, words, v } = m;
  const tail = size & 31 ? ~(-1 << (size & 31)) : -1;
  let score = 0;
  for (let wi = 0; wi < words; wi++) {
    const valid2 = wi === words - 1 ? tail : -1;
    let r3 = v[3 * words + wi];
    let dPrev = -1;
    let d0 = v[wi] ^ v[words + wi];
    let d1 = v[words + wi] ^ v[2 * words + wi];
    let d2 = v[2 * words + wi] ^ r3;
    for (let y = 0, idx = 4 * words + wi; y <= size - 5; y++, idx += words) {
      const r4 = v[idx];
      const d3 = r3 ^ r4;
      const w = ~(d0 | d1 | d2 | d3) & valid2;
      if (w)
        score += popcnt(w) + 2 * popcnt(w & dPrev);
      dPrev = d0;
      d0 = d1;
      d1 = d2;
      d2 = d3;
      r3 = r4;
    }
  }
  return score;
}
function finderPenaltyVertical(m) {
  const { size, words, v } = m;
  const tail = size & 31 ? ~(-1 << (size & 31)) : -1;
  let count = 0;
  for (let wi = 0; wi < words; wi++) {
    const valid2 = wi === words - 1 ? tail : -1;
    let i = wi;
    let r0 = v[i];
    let r1 = v[i += words];
    let r2 = v[i += words];
    let r3 = v[i += words];
    let r4 = v[i += words];
    let r5 = v[i += words];
    let r6 = v[i += words];
    let r7 = v[i += words];
    let r8 = v[i += words];
    let r9 = v[i += words];
    for (let y = 0; y <= size - 11; y++) {
      const r10 = v[i += words];
      const m0 = valid2 & r0 & ~r1 & r2 & r3 & r4 & ~r5 & r6 & ~(r7 | r8 | r9 | r10);
      const m1 = valid2 & ~(r0 | r1 | r2 | r3) & r4 & ~r5 & r6 & r7 & r8 & ~r9 & r10;
      count += popcnt(m0) + popcnt(m1);
      r0 = r1;
      r1 = r2;
      r2 = r3;
      r3 = r4;
      r4 = r5;
      r5 = r6;
      r6 = r7;
      r7 = r8;
      r8 = r9;
      r9 = r10;
    }
  }
  return count;
}
function penaltyScore(m, t, limit = Infinity) {
  const { size, words, v } = m;
  const adjacent = runsPenaltyVertical(m) + runsPenaltyVertical(t);
  if (adjacent >= limit)
    return adjacent;
  const tail2 = ~(-1 << size - 32 * (words - 1) - 1);
  let boxes = 0;
  let dark2 = 0;
  for (let y = 0; y < size; y++) {
    for (let wi = 0; wi < words; wi++) {
      const a0 = v[y * words + wi];
      dark2 += popcnt(a0);
      if (y === size - 1)
        continue;
      const a1 = v[(y + 1) * words + wi];
      const n0 = wi + 1 < words ? v[y * words + wi + 1] : 0;
      const n1 = wi + 1 < words ? v[(y + 1) * words + wi + 1] : 0;
      const eqV = ~(a0 ^ a1);
      const eqH0 = ~(a0 ^ (a0 >>> 1 | n0 << 31));
      const eqH1 = ~(a1 ^ (a1 >>> 1 | n1 << 31));
      let w = eqV & eqH0 & eqH1;
      if (wi === words - 1)
        w &= tail2;
      boxes += popcnt(w);
    }
  }
  const total = size * size;
  const darkSteps = Math.ceil(Math.max(0, Math.abs(dark2 * 100 - total * 50) - total * 5) / (total * 5));
  const partial = adjacent + 3 * boxes + 10 * darkSteps;
  if (partial >= limit)
    return partial;
  return partial + 40 * (finderPenaltyVertical(m) + finderPenaltyVertical(t));
}
function drawInfo(m, ver, ecc, mask) {
  const size = m.size;
  const bits = formatBits(ecc, mask);
  for (let i = 0; i < 15; i++) {
    const bit = bits >> i & 1;
    if (i < 6)
      matSet(m, 8, i, bit);
    else if (i < 8)
      matSet(m, 8, i + 1, bit);
    else if (i === 8)
      matSet(m, 7, 8, bit);
    else
      matSet(m, 14 - i, 8, bit);
    if (i < 8)
      matSet(m, size - 1 - i, 8, bit);
    else
      matSet(m, 8, size - 15 + i, bit);
  }
  matSet(m, 8, size - 8, 1);
  if (ver >= 7) {
    const vbits = versionBits(ver);
    for (let i = 0; i < 18; i++) {
      const bit = vbits >> i & 1;
      const x = size - 11 + i % 3;
      const y = i / 3 | 0;
      matSet(m, x, y, bit);
      matSet(m, y, x, bit);
    }
  }
}
var symCache;
function buildSymCache(ver) {
  const size = 21 + 4 * (ver - 1);
  const m = mat(size);
  const fun = new Uint8Array(size * size);
  const setF = (x, y, bit) => {
    matSet(m, x, y, bit);
    fun[y * size + x] = 1;
  };
  for (const [fx, fy] of [
    [0, 0],
    [size - 7, 0],
    [0, size - 7]
  ]) {
    for (let dy = -1; dy < 8; dy++) {
      for (let dx = -1; dx < 8; dx++) {
        const x = fx + dx;
        const y = fy + dy;
        if (x < 0 || y < 0 || x >= size || y >= size)
          continue;
        const on = dx >= 0 && dx < 7 && dy >= 0 && dy < 7 && (dx === 0 || dx === 6 || dy === 0 || dy === 6 || dx > 1 && dx < 5 && dy > 1 && dy < 5);
        setF(x, y, on ? 1 : 0);
      }
    }
  }
  const align = alignmentPatterns(ver);
  for (const ay of align) {
    for (const ax of align) {
      if (fun[ay * size + ax])
        continue;
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const on = Math.max(Math.abs(dx), Math.abs(dy)) !== 1;
          setF(ax + dx, ay + dy, on ? 1 : 0);
        }
      }
    }
  }
  for (let i = 0; i < size; i++) {
    if (!fun[6 * size + i])
      setF(i, 6, i % 2 === 0 ? 1 : 0);
    if (!fun[i * size + 6])
      setF(6, i, i % 2 === 0 ? 1 : 0);
  }
  for (let i = 0; i < 9; i++) {
    if (i !== 6) {
      setF(8, i, 0);
      setF(i, 8, 0);
    }
    if (i < 8) {
      setF(size - 1 - i, 8, 0);
      setF(8, size - 1 - i, 0);
    }
  }
  if (ver >= 7) {
    for (let i = 0; i < 18; i++) {
      const x = size - 11 + i % 3;
      const y = i / 3 | 0;
      setF(x, y, 0);
      setF(y, x, 0);
    }
  }
  const planes = [];
  for (let i = 0; i < 8; i++)
    planes.push(mat(size));
  const posBuf = new Uint16Array(size * size);
  let n = 0;
  for (let xOffset = size - 1, dir = -1, y = size - 1; xOffset > 0; xOffset -= 2, dir = -dir) {
    if (xOffset === 6)
      xOffset = 5;
    for (; ; y += dir) {
      for (let j = 0; j < 2; j++) {
        const x = xOffset - j;
        if (fun[y * size + x])
          continue;
        const wi = y * m.words + (x >>> 5);
        posBuf[n++] = wi << 5 | x & 31;
        for (let p = 0, mb = maskBits(x, y); mb; p++, mb >>= 1) {
          if (mb & 1)
            planes[p].v[wi] |= 1 << (x & 31);
        }
      }
      if (y + dir < 0 || y + dir >= size)
        break;
    }
  }
  const pair = new Int32Array(n >>> 1);
  for (let i = 0; i + 1 < n; i += 2) {
    const a = posBuf[i];
    const b = posBuf[i + 1];
    if (a >>> 5 === b >>> 5 && (a & 31) === (b & 31) + 1) {
      pair[i >>> 1] = a >>> 5 << 6 | (b & 31) << 1 | 1;
    }
  }
  const planesT = planes.map((p) => {
    const t = mat(size);
    transposeMat(p, t);
    return t.v;
  });
  return {
    ver,
    tpl: m.v,
    pos: posBuf.slice(0, n),
    pair,
    planes: planes.map((p) => p.v),
    planesT,
    work: [mat(size), mat(size), mat(size), mat(size)]
  };
}
function drawSymbol(ver, ecc, data, maskIdx, test = false) {
  if (symCache === void 0 || symCache.ver !== ver)
    symCache = buildSymCache(ver);
  const { tpl, pos, pair, planes, planesT, work } = symCache;
  const [m, t, cand, candT] = work;
  m.v.set(tpl);
  const need = Math.min(8 * data.length, pos.length);
  for (let i = 0; i < need; i += 2) {
    const two = data[i >>> 3] >>> 6 - (i & 7) & 3;
    if (two === 0)
      continue;
    const pr = pair[i >>> 1];
    if (pr & 1)
      m.v[pr >>> 6] |= two << (pr >>> 1 & 31);
    else {
      if (two & 2) {
        const p = pos[i];
        m.v[p >>> 5] |= 1 << (p & 31);
      }
      if (two & 1) {
        const p = pos[i + 1];
        m.v[p >>> 5] |= 1 << (p & 31);
      }
    }
  }
  let mask = maskIdx;
  if (mask === void 0) {
    transposeMat(m, t);
    let bestScore = Infinity;
    for (let p = 0; p < 8; p++) {
      const pv2 = planes[p];
      const ptv = planesT[p];
      for (let i = 0; i < cand.v.length; i++) {
        cand.v[i] = m.v[i] ^ pv2[i];
        candT.v[i] = t.v[i] ^ ptv[i];
      }
      const score = penaltyScore(cand, candT, bestScore);
      if (score < bestScore) {
        bestScore = score;
        mask = p;
      }
    }
  }
  const pv = planes[mask];
  for (let i = 0; i < m.v.length; i++)
    m.v[i] ^= pv[i];
  if (!test)
    drawInfo(m, ver, ecc, mask);
  return m;
}
var asNum = (n, title) => {
  if (typeof n !== "number")
    throw new TypeError(`"${title}" expected number, got type=${typeof n}`);
  if (!Number.isSafeInteger(n))
    throw new RangeError(`"${title}" expected safe integer, got ${n}`);
  return n;
};
var asString = (s, title) => {
  if (typeof s !== "string")
    throw new TypeError(`"${title}" expected string, got type=${typeof s}`);
  return s;
};
function utf8Length(str) {
  let length = 0;
  for (let i = 0; i < str.length; i++) {
    const c = str.charCodeAt(i);
    if (c < 128)
      length++;
    else if (c < 2048)
      length += 2;
    else if (c < 55296 || c > 57343)
      length += 3;
    else if (c <= 56319 && i + 1 < str.length) {
      const next = str.charCodeAt(i + 1);
      if (next >= 56320 && next <= 57343) {
        length += 4;
        i++;
      } else
        length += 3;
    } else
      length += 3;
  }
  return length;
}
function byteCapacity(ver, ecc) {
  const lengthBits = LENGTH_BITS.byte[Math.floor((ver + 7) / 17)];
  return Math.min((1 << lengthBits) - 1, Math.floor((capacity(ver, ecc).capacity - 4 - lengthBits) / 8));
}
function _isBytes(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in a && a.BYTES_PER_ELEMENT === 1;
}
var dark = (r, x, y) => r.map[x] >= 0 && r.map[y] >= 0 && matGet(r.m, r.map[x], r.map[y]) === 1;
var CTRL = [10, 27];
var NL = /* @__PURE__ */ String.fromCharCode(CTRL[0]);
function renderRaw(r) {
  const { m, W, map } = r;
  const res = new Array(W);
  const { words, v } = m;
  for (let y = 0; y < W; y++) {
    const my = map[y];
    const row = new Array(W);
    if (my < 0) {
      for (let x = 0; x < W; x++)
        row[x] = false;
    } else {
      const base2 = my * words;
      for (let x = 0; x < W; x++) {
        const mx = map[x];
        row[x] = mx >= 0 && (v[base2 + (mx >>> 5)] >>> (mx & 31) & 1) === 1;
      }
    }
    res[y] = row;
  }
  return res;
}
var GLYPH = ["█", "▀", "▄", " "];
var QUAD = /* @__PURE__ */ (() => {
  const t = [];
  for (let i = 0; i < 256; i++)
    t.push(GLYPH[i >> 6] + GLYPH[i >> 4 & 3] + GLYPH[i >> 2 & 3] + GLYPH[i & 3]);
  return t;
})();
function renderAscii(r) {
  const { m, W, map } = r;
  const { words, v } = m;
  let out = "";
  for (let y = 0; y < W; y += 2) {
    const my0 = map[y];
    const my1 = y + 1 < W ? map[y + 1] : -2;
    const b0 = my0 * words;
    const b1 = my1 * words;
    let acc = 0;
    let n = 0;
    for (let x = 0; x < W; x++) {
      const mx = map[x];
      let g = my1 === -2 ? 1 : 0;
      if (mx >= 0) {
        if (my0 >= 0 && v[b0 + (mx >>> 5)] >>> (mx & 31) & 1)
          g |= 2;
        if (my1 >= 0 && v[b1 + (mx >>> 5)] >>> (mx & 31) & 1)
          g |= 1;
      }
      acc = acc << 2 | g;
      if (++n === 4) {
        out += QUAD[acc];
        acc = 0;
        n = 0;
      }
    }
    for (let i = 0; i < n; i++)
      out += GLYPH[acc >> 2 * (n - 1 - i) & 3];
    out += NL;
  }
  return out;
}
function renderTerm(r) {
  const W = r.W;
  const esc = String.fromCharCode(CTRL[1]);
  const reset = esc + "[0m";
  let out = "";
  for (let y = 0; y < W; y++) {
    for (let x = 0; x < W; x++) {
      out += dark(r, x, y) ? `${esc}[40m  ${reset}` : `${esc}[1;47m  ${reset}`;
    }
    out += NL;
  }
  return out;
}
var digits = (n) => n < 10 ? 1 : n < 100 ? 2 : n < 1e3 ? 3 : n < 1e4 ? 4 : String(n).length;
var chars = (d) => d < 0 ? 1 + digits(-d) : digits(d);
var svgCache;
function renderSvg(r, optimize) {
  const { m, W, map } = r;
  const { words, v } = m;
  if (svgCache === void 0 || svgCache.W !== W)
    svgCache = { W, cmds: new Array(4 * W) };
  const cmds = svgCache.cmds;
  let out = `<svg viewBox="0 0 ${W} ${W}" xmlns="http://www.w3.org/2000/svg">`;
  let pathData = "";
  let prevX = 0;
  let prevY = 0;
  let hasPrev = false;
  for (let y = 0; y < W; y++) {
    const my = map[y];
    if (my < 0)
      continue;
    const base2 = my * words;
    for (let x = 0; x < W; x++) {
      const mx = map[x];
      if (mx < 0 || !(v[base2 + (mx >>> 5)] >>> (mx & 31) & 1))
        continue;
      if (!optimize) {
        out += `<rect x="${x}" y="${y}" width="1" height="1" />`;
        continue;
      }
      const dx = x - prevX;
      const dy = y - prevY;
      let cmd;
      if (hasPrev && x >= 10 && dy <= 1 && chars(dx) + 1 <= digits(x) + digits(y)) {
        const k = (2 * dy + 1) * W + dx;
        cmd = cmds[k];
        if (cmd === void 0)
          cmd = cmds[k] = `m${dx} ${dy}h1v1h-1Z`;
      } else {
        let mv;
        if (hasPrev) {
          mv = chars(dx) + chars(dy) <= digits(x) + digits(y) ? `m${dx} ${dy}` : `M${x} ${y}`;
        } else
          mv = `M${x} ${y}`;
        cmd = `${mv}h1v1${x < 10 ? `H${x}` : "h-1"}Z`;
      }
      pathData += cmd;
      prevX = x;
      prevY = y;
      hasPrev = true;
    }
  }
  if (optimize)
    out += `<path d="${pathData}"/>`;
  return out + "</svg>";
}
function renderGif(r) {
  const W = r.W;
  const pixels = W * W;
  const N = 126;
  const fullChunks = Math.floor(pixels / N);
  const tail = pixels % N;
  const out = new Uint8Array(408 + fullChunks * (N + 2) + 2 + tail + 4);
  let p = 0;
  const u16 = (v2) => {
    out[p++] = v2 & 255;
    out[p++] = v2 >>> 8;
  };
  for (const b of [71, 73, 70, 56, 55, 97])
    out[p++] = b;
  u16(W);
  u16(W);
  out[p++] = 246;
  p += 2;
  out[p++] = 255;
  out[p++] = 255;
  out[p++] = 255;
  p += 3 * 127;
  out[p++] = 44;
  p += 4;
  u16(W);
  u16(W);
  out[p++] = 0;
  out[p++] = 7;
  const { m, map } = r;
  const { words, v } = m;
  const row = new Uint8Array(W);
  const src = out.length - 4 - pixels;
  let prevMy = -2;
  for (let y = 0, q = src; y < W; y++, q += W) {
    const my = map[y];
    if (my !== prevMy) {
      prevMy = my;
      row.fill(0);
      if (my >= 0) {
        const base2 = my * words;
        for (let x = 0; x < W; x++) {
          const mx = map[x];
          if (mx >= 0)
            row[x] = v[base2 + (mx >>> 5)] >>> (mx & 31) & 1;
        }
      }
    }
    out.set(row, q);
  }
  for (let i = 0, s = src; i < pixels; i += N, s += N) {
    const n = pixels - i < N ? pixels - i : N;
    out[p++] = n + 1;
    out[p++] = 128;
    out.copyWithin(p, s, s + n);
    p += n;
  }
  if (tail === 0) {
    out[p++] = 1;
    out[p++] = 128;
  }
  out[p++] = 1;
  out[p++] = 129;
  out[p++] = 0;
  out[p++] = 59;
  return out;
}
function gifDataUrl(gif) {
  const g = gif;
  let b64;
  if (typeof g.toBase64 === "function")
    b64 = g.toBase64();
  else {
    let bin = "";
    for (let i = 0; i < g.length; i += 8192)
      bin += String.fromCharCode(...g.subarray(i, i + 8192));
    b64 = btoa(bin);
  }
  return "data:image/gif;base64," + b64;
}
function encodeQR(text, output = "raw", opts = {}) {
  asString(text, "text");
  asString(output, "output");
  if (typeof opts !== "object" || opts === null || Array.isArray(opts))
    throw new TypeError(`"opts" expected object, got type=${typeof opts}`);
  let ver = opts.version;
  if (ver !== void 0)
    ver = asVersion(ver);
  const ecc = opts.ecc !== void 0 ? opts.ecc : "medium";
  if (!ECC_LEVELS.includes(ecc))
    err(`invalid ecc=${ecc}`);
  const encoding = opts.encoding !== void 0 ? opts.encoding : detectType(text);
  if (!LENGTH_BITS[encoding])
    err(`invalid encoding=${encoding}`);
  if (encoding !== "byte") {
    const limit = encoding === "numeric" ? 10 : ALPHANUMERIC.length;
    for (let i = 0; i < text.length; i++) {
      const v = ALNUM_VAL[text.charCodeAt(i)];
      if (!(v >= 0 && v < limit)) {
        const ch = String.fromCodePoint(text.codePointAt(i));
        err(`Unknown letter: "${ch}". Allowed: ${ALPHANUMERIC.slice(0, limit)}`);
      }
    }
  }
  if (opts.mask !== void 0 && (asNum(opts.mask, "opts.mask") < 0 || opts.mask > 7))
    err(`invalid mask=${opts.mask}`);
  const textEncoder = opts.textEncoder;
  if (encoding === "byte" && textEncoder === void 0) {
    const maxBytes = byteCapacity(ver === void 0 ? 40 : ver, ecc);
    if (text.length > maxBytes || utf8Length(text) > maxBytes)
      err("Capacity overflow");
  }
  const utf8 = encoding === "byte" ? (textEncoder !== void 0 ? textEncoder : (s) => new TextEncoder().encode(s))(text) : void 0;
  if (utf8 !== void 0 && !_isBytes(utf8))
    throw new TypeError(`"opts.textEncoder" expected Uint8Array, got type=${typeof utf8}`);
  const dataLen = encoding === "byte" ? utf8.length : text.length;
  const encodedBits = encoding === "numeric" ? Math.floor(dataLen / 3) * 10 + [0, 4, 7][dataLen % 3] : encoding === "alphanumeric" ? Math.floor(dataLen / 2) * 11 + dataLen % 2 * 6 : dataLen * 8;
  if (ver === void 0) {
    for (ver = 1; ver <= 40; ver++) {
      const lengthBits = LENGTH_BITS[encoding][Math.floor((ver + 7) / 17)];
      if (dataLen < 1 << lengthBits && 4 + lengthBits + encodedBits <= capacity(ver, ecc).capacity)
        break;
    }
    if (ver > 40)
      err("Capacity overflow");
  } else {
    const lengthBits = LENGTH_BITS[encoding][Math.floor((ver + 7) / 17)];
    if (dataLen >= 1 << lengthBits || 4 + lengthBits + encodedBits > capacity(ver, ecc).capacity)
      err("Capacity overflow");
  }
  const data = encodeData(ver, ecc, text, encoding, utf8);
  const m = drawSymbol(ver, ecc, data, opts.mask);
  const border = opts.border === void 0 ? 2 : asNum(opts.border, "opts.border");
  if (border <= 0)
    throw new RangeError(`invalid border=${border}`);
  const scale = opts.scale === void 0 ? 1 : asNum(opts.scale, "opts.scale");
  if (scale <= 0 || scale > 1024)
    throw new RangeError(`invalid scale factor: ${scale}`);
  const W = (m.size + 2 * border) * scale;
  const maxOutputSize = output === "ascii" || output === "gif" || output === "data-url" ? MAX_COMPACT_OUTPUT_SIZE : MAX_OUTPUT_SIZE;
  if (W > maxOutputSize)
    throw new RangeError(`invalid opts: output is ${W}x${W} (max ${maxOutputSize}), reduce border/scale`);
  const map = new Int32Array(W);
  for (let i = 0; i < W; i++) {
    const f = Math.floor(i / scale) - border;
    map[i] = f >= 0 && f < m.size ? f : -1;
  }
  const r = { m, W, map };
  if (output === "raw")
    return renderRaw(r);
  if (output === "ascii")
    return renderAscii(r);
  if (output === "term")
    return renderTerm(r);
  if (output === "svg")
    return renderSvg(r, opts.optimize === void 0 ? true : opts.optimize);
  if (output === "gif")
    return renderGif(r);
  if (output === "data-url")
    return gifDataUrl(renderGif(r));
  return err(`Unknown output: ${output}`);
}
var qr_default = encodeQR;
var paper = Buffer.from([245, 248, 239, 255]);
var linkPattern = /^https:\/\/photos\.system2arena\.fyi\/p\/[A-Za-z0-9_-]{32}$/;
var asset = (0, import_node_path4.join)(typeof __dirname === "string" ? __dirname : "plugins/retrovise", ".claude-plugin", "icon.png");
function sourceImage(bytes2) {
  check(
    Buffer.isBuffer(bytes2) && bytes2.length >= 4 && bytes2.length <= 40 * 1024 ** 2 && bytes2.readUInt16BE(0) === 65496 && bytes2.readUInt16BE(bytes2.length - 2) === 65497,
    "Choose a prepared JPEG up to 40 MiB."
  );
  let image;
  try {
    image = import_jpeg_js2.default.decode(bytes2, { maxResolutionInMP: 16.78, maxMemoryUsageInMB: 512, tolerantDecoding: false });
  } catch {
    throw new Problem("Cannot read this JPEG. Choose a photo up to 4096 pixels per side.");
  }
  check(
    image.width > 0 && image.height > 0 && image.width <= 4096 && image.height <= 4096,
    "Choose a photo up to 4096 pixels per side."
  );
  return image;
}
function stamp(image, matrix, icon, left, top, scale) {
  const side = matrix.length * scale, logo = 9 * scale, offset = (side - logo) / 2;
  for (let y = 0; y < side; y++) for (let x = 0; x < side; x++) {
    const index = ((top + y) * image.width + left + x) * 4;
    const row = Math.floor(y / scale), col = Math.floor(x / scale);
    if (x >= offset && x < offset + logo && y >= offset && y < offset + logo) {
      const u = Math.floor((0.125 + 0.75 * (x - offset + 0.5) / logo) * icon.width);
      const v = Math.floor((0.125 + 0.75 * (y - offset + 0.5) / logo) * icon.height);
      const i = (v * icon.width + u) * 4;
      icon.data.copy(image.data, index, i, i + 4);
    } else if (matrix[row][col]) {
      const t = (row + col - 8) / (2 * (matrix.length - 9));
      image.data[index] = Math.round(22 + 18 * t);
      image.data[index + 1] = Math.round(63 + 39 * t);
      image.data[index + 2] = Math.round(56 + 27 * t);
    } else paper.copy(image.data, index);
  }
}
function corner({ width, height, data }, side) {
  const margin = Math.max(12, Math.floor(Math.min(width, height) / 40));
  const corners = [];
  for (const y of [height - margin - side, margin]) for (const x of [width - margin - side, margin]) {
    let cost = 0;
    for (let dy = 0; dy < side; dy += 8) for (let dx = 0; dx < side; dx += 8) {
      const index = ((y + dy) * width + x + dx) * 4;
      for (let c = 0; c < 3; c++) cost += Math.abs(data[index + c] - paper[c]);
    }
    corners.push({ x, y, cost });
  }
  return corners.sort((a, b) => a.cost - b.cost)[0];
}
function compose(source, matrix, icon, footer) {
  const size = Math.min(source.width, source.height);
  const scale = Math.min(10, Math.max(2, Math.floor(size * 0.24 / matrix.length)));
  const side = matrix.length * scale;
  if (!footer && side <= size * 0.28) {
    const { x, y } = corner(source, side);
    const image2 = { ...source, data: Buffer.from(source.data) };
    stamp(image2, matrix, icon, x, y, scale);
    return image2;
  }
  const pad = 16, footerScale = 5, footerSide = matrix.length * footerScale;
  const width = Math.max(source.width, footerSide) + 2 * pad, height = source.height + footerSide + 3 * pad;
  const image = { width, height, data: Buffer.alloc(width * height * 4, paper) };
  const left = Math.floor((width - source.width) / 2);
  for (let y = 0; y < source.height; y++) {
    source.data.copy(image.data, ((y + pad) * width + left) * 4, y * source.width * 4, (y + 1) * source.width * 4);
  }
  stamp(image, matrix, icon, Math.floor((width - footerSide) / 2), source.height + 2 * pad, footerScale);
  return image;
}
async function playStore() {
  const url = "https://play.google.com/store/apps/details?id=app.threshold.photos";
  try {
    const icon = import_pngjs2.PNG.sync.read(await (0, import_promises2.readFile)(asset));
    const matrix = qr_default(url, "raw", { version: 14, ecc: "high", border: 4 });
    const size = matrix.length * 4;
    const image = { width: size, height: size, data: Buffer.alloc(size * size * 4, 255) };
    stamp(image, matrix, icon, 0, 0, 4);
    if ((0, import_jsqr.default)(image.data, size, size, { inversionAttempts: "dontInvert" })?.data === url)
      return { url, qr: import_pngjs2.PNG.sync.write(image, { colorType: 2 }).toString("base64") };
  } catch {
  }
  return { url };
}
async function renderQrPhoto(jpegBuffer, link) {
  check(typeof link === "string" && linkPattern.test(link), "Invalid Retrovise photo link.");
  const source = sourceImage(jpegBuffer);
  const icon = import_pngjs2.PNG.sync.read(await (0, import_promises2.readFile)(asset));
  const matrix = qr_default(link, "raw", { version: 14, ecc: "high", border: 4 });
  for (const footer of [false, true]) {
    const image = compose(source, matrix, icon, footer);
    const png = import_pngjs2.PNG.sync.write(image, { colorType: 2, deflateLevel: 3 });
    const { data, width, height } = import_pngjs2.PNG.sync.read(png);
    const scan = (0, import_jsqr.default)(data, width, height, { inversionAttempts: "dontInvert" });
    if (scan?.data === link) return png;
    if (scan || height !== source.height) break;
  }
  throw new Problem("Could not verify the QR photo. Try a photo without other QR codes.");
}
async function chatPreview(bytes2, link) {
  const source = sourceImage(bytes2);
  const ratio = Math.min(1, 896 / Math.max(source.width, source.height));
  const width = Math.max(1, Math.round(source.width * ratio)), height = Math.max(1, Math.round(source.height * ratio));
  const data = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const sx = Math.floor((x + 0.5) * source.width / width), sy = Math.floor((y + 0.5) * source.height / height);
    const i = 4 * (sy * source.width + sx);
    source.data.copy(data, 4 * (y * width + x), i, i + 4);
  }
  const preview = await renderQrPhoto(import_jpeg_js2.default.encode({ width, height, data }, 90).data, link);
  check(preview.length <= 3 * 1024 ** 2, "Use the saved QR photo on this computer.");
  return preview;
}
var plan = Object.freeze({
  productId: "retrovise_worlds_5_memories_2",
  worldsPerPack: 5,
  memoriesPerWorld: 2,
  trialWorlds: 1,
  trialMemories: 0,
  localConversionCredits: 0
});
var pricing = "Local conversion and exporting eligible saved worlds are free. Eligible accounts get one trial world with no memory additions. A prepaid pack includes five worlds with two memory additions per paid world. To buy, sign in to Retrovise for Android with the same Google account, open Account and check the local price in Google Play. No purchases are made here.";
var NoCredit = class extends Problem {
  constructor(available) {
    super("No available world credit. A build in progress may have reserved your last credit.");
    this.canBuy = available === true;
  }
};
function nextCredit(balance) {
  const n = balance?.worlds?.remaining, trial = balance?.trialWorlds?.remaining;
  check(balance?.enabled === true, "Creation credits are unavailable for this account. You can still open saved worlds.");
  check(
    balance?.plan === "prepaid" && balance.productId === plan.productId && balance.memoriesPerWorld === plan.memoriesPerWorld,
    "Your Retrovise plan has changed. Check the offer in the app before continuing."
  );
  check(Number.isSafeInteger(n) && n >= 0, "Could not verify the world credit balance.");
  check(Number.isSafeInteger(trial) && trial >= 0 && trial <= plan.trialWorlds && trial <= n, "Could not verify the trial balance.");
  if (n === 0) throw new NoCredit(balance.available);
  return { remaining: n, kind: n > trial ? "paid" : "trial", memories: n > trial ? plan.memoriesPerWorld : 0 };
}
var import_gifenc = (0, import_runtime.__toESM)(require_gifenc(), 1);
var { GIFEncoder, quantize, applyPalette } = import_gifenc.default;
var base = ["x", "y", "z", "f_dc_0", "f_dc_1", "f_dc_2", "opacity", "scale_0", "scale_1", "scale_2", "rot_0", "rot_1", "rot_2", "rot_3"];
var stride = 13;
var steps = 6;
var weights = Float32Array.from({ length: 9 * 1024 + 1 }, (_, i) => Math.exp(-0.5 * i / 1024));
function valid(ok) {
  if (!ok) throw new Problem("This world cannot be previewed locally. Review it in Retrovise.");
}
function layout(bytes2, meta) {
  valid(Buffer.isBuffer(bytes2) && bytes2.length <= 32 * 1024 ** 2 && meta?.format === "gaussian-ply" && bytes2.length === meta.byteLength && (0, import_node_crypto3.createHash)("sha256").update(bytes2).digest("hex") === meta.sha256);
  const end = bytes2.subarray(0, 16384).indexOf("end_header\n");
  valid(end > 0);
  const header = bytes2.toString("latin1", 0, end);
  valid(/^[\x09\x0a\x20-\x7e]+$/.test(header) && !header.includes("comment requires ") && header.endsWith("\n"));
  const lines = header.trimEnd().split("\n"), fields = [];
  valid(lines[0] === "ply" && lines[1] === "format binary_little_endian 1.0");
  let count = 0;
  for (const line of lines.slice(2)) {
    if (line.startsWith("comment ")) continue;
    const element = /^element vertex ([1-9][0-9]{0,5})$/.exec(line);
    if (element) {
      valid(!count);
      count = Number(element[1]);
      continue;
    }
    const field = /^property float ([a-z0-9_]+)$/.exec(line)?.[1];
    valid(count && field && !fields.includes(field) && fields.length < 61);
    fields.push(field);
  }
  const start = end + 11, rest = fields.filter((k) => k.startsWith("f_rest_")).length;
  const allowed = [...base, ...Array.from({ length: rest }, (_, i) => "f_rest_" + i)];
  valid([0, 9, 24, 45].includes(rest) && count === meta.splatCount && count > 0 && count <= 25e4 && bytes2.length === start + count * fields.length * 4 && allowed.every((k) => fields.includes(k)) && fields.every((k) => allowed.includes(k) || k === "source_view" || k === "view_support"));
  const data = new DataView(bytes2.buffer, bytes2.byteOffset + start);
  const limits = fields.map((k) => k.startsWith("scale_") ? 20 : k === "opacity" ? 80 : k.startsWith("f_") ? 1e4 : 1e6);
  const offsets = allowed.map((k) => fields.indexOf(k));
  const row = new Float64Array(fields.length), out = new Float64Array(offsets.length);
  return { count, rest: rest / 3, read(index) {
    for (let i = 0; i < fields.length; i++) {
      row[i] = data.getFloat32((index * fields.length + i) * 4, true);
      valid(Math.abs(row[i]) <= limits[i]);
    }
    for (let i = 0; i < offsets.length; i++) out[i] = row[offsets[i]];
    return out;
  } };
}
function rotation(x, y, z, w) {
  const norm = Math.hypot(x, y, z, w);
  valid(norm >= 1e-6);
  x /= norm;
  y /= norm;
  z /= norm;
  w /= norm;
  return [
    1 - 2 * (y * y + z * z),
    2 * (x * y - z * w),
    2 * (x * z + y * w),
    2 * (x * y + z * w),
    1 - 2 * (x * x + z * z),
    2 * (y * z - x * w),
    2 * (x * z - y * w),
    2 * (y * z + x * w),
    1 - 2 * (x * x + y * y)
  ];
}
function camera(meta) {
  const { intrinsics: k, extrinsics: e } = meta.sourceCamera ?? {};
  const vector = (a2, n) => Array.isArray(a2) && a2.length === n && a2.every((v) => Number.isFinite(v) && Math.abs(v) <= 1e7);
  valid(k && e && [k.width, k.height].every((n) => Number.isInteger(n) && n > 0 && n <= 4096) && vector([k.fx, k.fy, k.cx, k.cy], 4) && k.fx > 0 && k.fy > 0 && vector(e.position, 3) && vector(e.quaternion, 4) && Math.abs(Math.hypot(...e.quaternion) - 1) <= 1e-3 && ["rub", "rdf"].includes(e.coordinateSystem));
  const a = meta.alignment;
  if (a) valid(vector(a.origin, 3) && a.origin.every((v) => v === 0) && vector(a.rotationXYZW, 4) && a.rotationXYZW.every((v, i) => v === (i === 3 ? 1 : 0)));
  const scale = 384 / Math.max(k.width, k.height), width = Math.round(k.width * scale), height = Math.round(k.height * scale);
  valid(Math.min(width, height) >= 24);
  const r = rotation(...e.quaternion), s = e.coordinateSystem === "rub" ? -1 : 1;
  return {
    width,
    height,
    fx: k.fx * scale,
    fy: k.fy * scale,
    cx: k.cx * scale,
    cy: k.cy * scale,
    position: e.position,
    axes: [r[0], r[3], r[6], s * r[1], s * r[4], s * r[7], s * r[2], s * r[5], s * r[8]]
  };
}
function harmonics(x, y, z, rest) {
  if (!rest) return [];
  const d = Math.hypot(x, y, z) || 1;
  x /= d;
  y /= d;
  z /= d;
  const b = [-0.488603 * y, 0.488603 * z, -0.488603 * x];
  if (rest >= 8) b.push(1.092548 * x * y, -1.092548 * y * z, 0.315392 * (3 * z * z - 1), -1.092548 * x * z, 0.546274 * (x * x - y * y));
  if (rest === 15) b.push(
    -0.590044 * y * (3 * x * x - y * y),
    2.890611 * x * y * z,
    -0.457046 * y * (5 * z * z - 1),
    0.373176 * z * (5 * z * z - 3),
    -0.457046 * x * (5 * z * z - 1),
    1.445306 * z * (x * x - y * y),
    -0.590044 * x * (x * x - 3 * y * y)
  );
  return b;
}
function prepare(ply, view) {
  const { axes: a, position: p, width, height, fx, fy, cx, cy } = view;
  const points = new Float32Array(ply.count * stride), seen = [], center = [];
  const m = new Float64Array(9);
  for (let i = 0; i < ply.count; i++) {
    const v = ply.read(i), j = i * stride, x = v[0] - p[0], y = v[1] - p[1], z = v[2] - p[2];
    const rot = rotation(v[11], v[12], v[13], v[10]);
    for (let k = 0; k < 3; k++) {
      points[j + k] = a[3 * k] * x + a[3 * k + 1] * y + a[3 * k + 2] * z;
      const scale = Math.exp(v[7 + k]);
      for (let r = 0; r < 9; r += 3) m[r + k] = scale * (a[r] * rot[k] + a[r + 1] * rot[k + 3] + a[r + 2] * rot[k + 6]);
    }
    let slot = j + 3;
    for (let r = 0; r < 9; r += 3) for (let c = r; c < 9; c += 3)
      points[slot++] = m[r] * m[c] + m[r + 1] * m[c + 1] + m[r + 2] * m[c + 2];
    points[j + 9] = 1 / (1 + Math.exp(-v[6]));
    const sh = harmonics(x, y, z, ply.rest);
    for (let c = 0; c < 3; c++) {
      let channel = 0.5 + 0.28209479 * v[3 + c];
      for (let b = 0; b < ply.rest; b++) channel += sh[b] * v[14 + ply.rest * c + b];
      points[j + 10 + c] = 255 * Math.max(0, Math.min(channel, 1));
    }
    const d = points[j + 2];
    if (d <= 1e-6 || points[j + 9] < 0.01) continue;
    const u = (cx + fx * points[j] / d) / width, vv = (cy + fy * points[j + 1] / d) / height;
    if (u >= 0 && u < 1 && vv >= 0 && vv < 1) {
      seen.push(d);
      if (Math.abs(u - 0.5) < 0.16 && Math.abs(vv - 0.5) < 0.16) center.push(d);
    }
  }
  valid(seen.length > 0);
  const depths = center.length ? center : seen;
  depths.sort((a2, b) => a2 - b);
  return { points, focus: depths[depths.length >> 1] };
}
function farToNear(depth, opacityThreshold, p) {
  const bits = new Uint32Array(depth.buffer), offsets = new Uint32Array(65536);
  let order = new Uint32Array(depth.length), scratch = new Uint32Array(depth.length), count = 0;
  for (let i = 0; i < depth.length; i++) if (depth[i] > 0 && p[i * stride + 9] > opacityThreshold) order[count++] = i;
  for (const shift of [0, 16]) {
    offsets.fill(0);
    for (let i = 0; i < count; i++) offsets[bits[order[i]] >>> shift & 65535]++;
    for (let i = 65535, start = 0; i >= 0; i--) {
      const size = offsets[i];
      offsets[i] = start;
      start += size;
    }
    for (let i = 0; i < count; i++) {
      const index = order[i];
      scratch[offsets[bits[index] >>> shift & 65535]++] = index;
    }
    const old = order;
    order = scratch;
    scratch = old;
  }
  return order.subarray(0, count);
}
function render(view, { points: p, focus }, angle) {
  const { width: w, height: h, cx, cy, fx, fy } = view, s = Math.sin(angle), c = Math.cos(angle);
  const depth = new Float32Array(p.length / stride);
  for (let i = 0; i < depth.length; i++) {
    const j = i * stride;
    const d = focus - s * p[j] + c * (p[j + 2] - focus);
    if (d > focus * 5e-3) depth[i] = d;
  }
  const order = farToNear(depth, 1 / 255, p);
  const rgb = new Float32Array(w * h * 3);
  let budget = 32e6, visible = false;
  for (const i of order) {
    const j = i * stride, d = depth[i], u = (c * p[j] + s * (p[j + 2] - focus)) / d, v = p[j + 1] / d;
    const px = cx + fx * u - 0.5, py = cy + fy * v - 0.5;
    const a = fx * (c + s * u) / d, b = fx * (s - c * u) / d, l = fy * s * v / d, m = fy / d, n = -fy * c * v / d;
    const xx = p[j + 3], xy = p[j + 4], xz = p[j + 5], yy = p[j + 6], yz = p[j + 7], zz = p[j + 8];
    const A = a * a * xx + 2 * a * b * xz + b * b * zz + 0.3;
    const B = a * (l * xx + m * xy + n * xz) + b * (l * xz + m * yz + n * zz);
    const C = l * l * xx + m * m * yy + n * n * zz + 2 * (l * m * xy + l * n * xz + m * n * yz) + 0.3;
    const det = A * C - B * B;
    if (det <= 0) continue;
    const dx = 3 * Math.sqrt(A), dy = 3 * Math.sqrt(C);
    const x0 = Math.max(0, Math.ceil(px - dx)), x1 = Math.min(w - 1, Math.floor(px + dx));
    const y0 = Math.max(0, Math.ceil(py - dy)), y1 = Math.min(h - 1, Math.floor(py + dy));
    if (x1 < x0 || y1 < y0) continue;
    budget -= (x1 - x0 + 1) * (y1 - y0 + 1);
    valid(budget >= 0);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const X = x - px, Y = y - py, r2 = (C * X * X - 2 * B * X * Y + A * Y * Y) / det;
      if (r2 > 9) continue;
      const alpha = p[j + 9] * weights[Math.round(1024 * r2)], at = (y * w + x) * 3;
      if (alpha < 1 / 255) continue;
      visible = true;
      for (let channel = 0; channel < 3; channel++) rgb[at + channel] += alpha * (p[j + 10 + channel] - rgb[at + channel]);
    }
  }
  valid(visible);
  const rgba = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    rgba[4 * i] = rgb[3 * i];
    rgba[4 * i + 1] = rgb[3 * i + 1];
    rgba[4 * i + 2] = rgb[3 * i + 2];
    rgba[4 * i + 3] = 255;
  }
  return rgba;
}
function scenePreview(bytes2, metadata) {
  const ply = layout(bytes2, metadata), view = camera(metadata), scene = prepare(ply, view);
  const gif = GIFEncoder(), frames = /* @__PURE__ */ new Map();
  let palette;
  for (let i = 0; i < steps * 4; i++) {
    const step = i <= steps ? i : i <= 3 * steps ? 2 * steps - i : i - 4 * steps;
    if (!frames.has(step)) {
      const frame = render(view, scene, 0.06 * Math.sin(step * Math.PI / (2 * steps)));
      palette ??= quantize(frame, 256, { format: "rgb444" });
      frames.set(step, applyPalette(frame, palette, "rgb444"));
    }
    gif.writeFrame(frames.get(step), view.width, view.height, { palette: i ? void 0 : palette, delay: 90, repeat: 0 });
  }
  gif.finish();
  return Buffer.from(gif.bytesView());
}
var origin = "https://photos.system2arena.fyi";
var uuid = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/;
var desktopPrefix = "52564431";
function requestId() {
  const id = (0, import_node_crypto4.randomUUID)();
  return desktopPrefix + id.slice(8, 14) + "8" + id.slice(15);
}
function activeDesktop(row) {
  return typeof row?.requestId === "string" && uuid.test(row.requestId) && row.requestId.startsWith(desktopPrefix) && row.requestId[14] === "8" && typeof row.sourceSha256 === "string" && hash.test(row.sourceSha256) && row.state === "awaiting-approval" && row.sourceStored === true && row.consent === "threshold-staging-only-v1" && Number.isSafeInteger(row.createdAt) && row.createdAt > 0 && Number.isSafeInteger(row.expiresAt) && row.expiresAt > row.createdAt && row.expiresAt > Date.now();
}
var hash = /^[a-f0-9]{64}$/;
var secret = /^[a-zA-Z0-9_-]{43}$/;
var linkId = /^[a-zA-Z0-9_-]{32}$/;
var maxCandidate = 32 * 1024 ** 2;
var cancellable = /* @__PURE__ */ new Set(["analysis-consent", "analysis-start", "analysing", "focus", "build-consent", "building", "save"]);
var sha = (data) => (0, import_node_crypto4.createHash)("sha256").update(data).digest("hex");
var prompt = "Show the photographed scene from surrounding viewpoints. Preserve each visible person once, in their original place, and preserve the objects. Complete unseen surfaces naturally. Keep areas outside the photo unoccupied.";
var errors = { 401: "Sign-in expired.", 402: "No world credit available.", 403: "Access or export unavailable for this account, region or world.", 404: "Feature or world unavailable.", 409: "This request changed or is still processing.", 413: "Photo too large.", 422: "Photo or focus could not be processed.", 429: "Rate limit reached. Wait before refreshing." };
var RequestError = class extends Problem {
  constructor(status) {
    super(errors[status] || "Service unavailable. Check the existing request before retrying.");
    this.status = status;
  }
};
async function bytes(r, limit) {
  check(Number(r.headers.get("content-length") || 0) <= limit);
  const pieces = [];
  let total = 0;
  for await (const chunk of r.body) {
    total += chunk.length;
    check(total <= limit);
    pieces.push(chunk);
  }
  return Buffer.concat(pieces);
}
function client(transport = fetch) {
  let token;
  async function request(path, body, extra = {}, download, method) {
    const upload = Buffer.isBuffer(body);
    const r = await transport(origin + path, {
      method: method ?? (upload ? "PUT" : body ? "POST" : "GET"),
      redirect: "error",
      signal: AbortSignal.timeout(download ? 12e4 : 4e4),
      headers: {
        "x-retrovise-scene": "full-250k-v1",
        ...token ? { authorization: "Bearer " + token } : {},
        ...body ? { "content-type": upload ? "image/jpeg" : "application/json" } : {},
        ...extra
      },
      body: upload ? body : body ? JSON.stringify(body) : void 0
    });
    if (!r.ok) {
      if (r.status === 401) token = void 0;
      await r.body?.cancel();
      throw new RequestError(r.status);
    }
    if (download) {
      if (r.headers.get("content-type")?.split(";")[0] !== (download.type ?? "application/zip") || Number(r.headers.get("content-length")) !== download.byteLength || r.headers.get("x-content-sha256") !== download.sha256) {
        await r.body?.cancel();
        throw new Problem("Download headers did not match the requested file.");
      }
      const data = await bytes(r, download.byteLength);
      check(data.length === download.byteLength && sha(data) === download.sha256, "Download verification failed.");
      return data;
    }
    return JSON.parse((await bytes(r, 256 * 1024)).toString());
  }
  const api = (path, ...params) => request("/v1/" + path, ...params);
  return { api, desktopReady: async () => {
    const message = "Desktop sign-in is not available right now. Your photo is still local. You can convert an existing export ZIP or try again later.";
    let response;
    try {
      response = await transport(origin + "/desktop-sign-in", { method: "HEAD", redirect: "error", signal: AbortSignal.timeout(1e4) });
    } catch {
      throw new Problem(message);
    }
    check(response.status === 200 && response.headers.get("content-type")?.startsWith("text/html") && response.headers.get("cache-control")?.includes("no-store"), message);
  }, metadata: async (id) => {
    check(typeof id === "string" && linkId.test(id));
    return request("/p/" + id + "/world-preview");
  }, login: async (challenge, credential) => {
    token = void 0;
    check(challenge?.expiresAt > Date.now() && typeof credential === "string" && credential.length > 0 && credential.length <= 6144, "Start a fresh sign-in.");
    const s = await api("google-phone-sign-in/complete", { challengeId: challenge.challengeId, idToken: credential, consentVersion: "retrovise-google-phone-connect-v1" });
    check(s.photoOrigin === origin && secret.test(s.token) && s.expiresAt > Date.now());
    token = s.token;
  }, logout: async () => {
    try {
      if (token) await api("session/logout", {});
    } finally {
      token = void 0;
    }
  } };
}
var World = class _World {
  #owned;
  #savedSource;
  #intake;
  #saving = false;
  constructor(connection) {
    this.session = connection;
    this.api = connection.api;
    this.id = requestId();
    this.root = "generation-requests/" + this.id;
    this.state = "sign-in";
  }
  bind(r) {
    check(r.requestId === this.id && r.sourceSha256 === this.source);
    return r;
  }
  validate(q, started = false) {
    check(uuid.test(q?.id) && q.mode === "live" && Number.isSafeInteger(q.expiresAt) && q.expiresAt > (started ? 0 : Date.now()) && Number.isSafeInteger(q.maximumCostUsdMicros) && q.maximumCostUsdMicros > 0 && q.maximumCostUsdMicros <= 9e6 && typeof q.disclosure === "string" && q.disclosure.trim().length > 0, "No valid live quote. No new build was started.");
  }
  async begin() {
    const ch = await this.api("google-phone-sign-in/challenge", {});
    check(uuid.test(ch.challengeId) && secret.test(ch.nonce) && /^[\w-]+\.apps\.googleusercontent\.com$/.test(ch.webClientId));
    this.challenge = ch;
    return { client_id: ch.webClientId, nonce: ch.nonce };
  }
  async signIn(idToken, mode = "create") {
    check(this.state === "sign-in" && (mode === "create" || mode === "library"), "Start a fresh sign-in.");
    try {
      await this.session.login(this.challenge, idToken);
    } finally {
      this.challenge = void 0;
    }
    this.state = "library";
    if (mode === "library") return;
    await this.checkBalance();
  }
  async checkBalance() {
    check(this.state === "library" && !this.source, "Start a fresh creation to check the balance.");
    const { provider } = await this.api("generation-provider");
    check(provider === "atlas", "ATLAS unavailable for this account or region.");
    const balance = await this.api("billing");
    this.credit = nextCredit(balance);
    this.remaining = this.credit.remaining;
    this.state = "upload";
  }
  async inspectStarted(row) {
    check(activeDesktop(row), "This desktop request is no longer available.");
    const job = new _World(this.session);
    job.id = row.requestId;
    job.root = "generation-requests/" + job.id;
    job.source = row.sourceSha256;
    const orbit = job.bind(await job.api(job.root + "/orbit"));
    check(["running", "retry-wait", "candidate"].includes(orbit.state) && Number.isSafeInteger(orbit.executionExpiresAt) && orbit.executionExpiresAt > 0 && (orbit.state === "candidate" || orbit.executionExpiresAt > Date.now()), "This build is not in progress.");
    job.orbit = orbit.quote;
    job.validate(job.orbit, true);
    const { focus } = job.orbit;
    check(job.orbit.prompt === prompt && job.orbit.consentVersion === "retrovise-orbit-start-v1" && [focus?.x, focus?.y].every((v) => Number.isFinite(v) && v >= 0 && v <= 1), "Unexpected build settings.");
    const plan2 = job.bind(await job.api(job.root + "/plan"));
    job.analysis = plan2.quote;
    job.validate(job.analysis, true);
    check(plan2.consentVersion === "threshold-provider-v1" && job.analysis.provider === "World Labs Atlas" && job.analysis.task === "images2PosedRGBD");
    job.checkApproval(plan2);
    const execution = job.bind(await job.api(job.root + "/execution"));
    job.checkExecution(execution);
    check(["candidate", "processing-results"].includes(execution.state));
    job.state = orbit.state === "candidate" ? "save" : "building";
    if (job.state === "save") {
      const saved = await job.ownedPage(null, job.source);
      if (saved.nextCursor || saved.worlds.length) {
        const c = await job.candidateMetadata();
        check(!(await job.matchSaved(saved, c)).length, "This world was saved. Open it from your library.");
      }
    }
    return { id: job.id, source: job.source, root: job.root, orbit: job.orbit, analysis: job.analysis, executionId: execution.executionId, state: job.state };
  }
  async listRequests() {
    check(this.state === "library", "Open the saved world library first.");
    this.requests = void 0;
    const page = await this.api("generation-requests");
    check(Array.isArray(page.requests) && page.requests.length <= 20, "Could not verify the recent request history.");
    const verified = /* @__PURE__ */ new Map(), result = [];
    for (const row of page.requests.filter(activeDesktop)) {
      try {
        const job = await this.inspectStarted(row);
        check(!verified.has(job.id));
        verified.set(job.id, { row, job });
        result.push({ requestId: job.id, createdAt: row.createdAt, expiresAt: row.expiresAt, state: job.state });
      } catch (e) {
        if (!(e instanceof Problem) || e.status && ![404, 409].includes(e.status)) throw e;
      }
    }
    this.requests = verified;
    return result;
  }
  async resume(id) {
    const selected = this.requests?.get(id);
    check(this.state === "library" && selected, "Choose one of your recent desktop builds.");
    const row = await this.api(selected.job.root);
    check(row.requestId === id && row.sourceSha256 === selected.job.source && row.createdAt === selected.row.createdAt && row.expiresAt === selected.row.expiresAt, "This request changed. Refresh your recent builds.");
    const job = await this.inspectStarted(row);
    check(
      job.executionId === selected.job.executionId && (0, import_node_util2.isDeepStrictEqual)(job.orbit, selected.job.orbit) && (0, import_node_util2.isDeepStrictEqual)(job.analysis, selected.job.analysis) && (selected.job.state === "building" || job.state === "save"),
      "The build changed. Refresh your recent builds."
    );
    this.#owned = void 0;
    Object.assign(this, job, { resumed: true, requests: void 0, candidate: void 0 });
    this.#intake = row;
  }
  async ownedPage(cursor, source, mustBeEmpty = false) {
    check(cursor == null || typeof cursor === "string" && uuid.test(cursor), "Invalid library page.");
    const prefix = source ? "saved-worlds/source/" + source : "saved-worlds";
    const p = await this.api(prefix + (cursor ? "/page/" + cursor : ""));
    check(
      p.schemaVersion === 1 && p.photoOrigin === origin && Array.isArray(p.worlds) && p.worlds.length <= 20 && (!source || p.sourceSha256 === source) && (p.nextCursor === null || typeof p.nextCursor === "string" && uuid.test(p.nextCursor) && p.nextCursor !== cursor),
      "Could not verify this library page."
    );
    if (mustBeEmpty) check(
      !p.nextCursor && !p.worlds.length,
      "A saved world may use this photo. Cancellation is unavailable. Check your library."
    );
    const worlds = p.worlds.filter((row) => row?.canManageAccess === true && row.example === false);
    for (const row of worlds) {
      check(typeof row.photoId === "string" && uuid.test(row.photoId) && typeof row.title === "string" && row.title.trim() && row.title.length <= 120 && (!source || row.sourceSha256 === source), "Could not verify a saved world.");
    }
    return { worlds, nextCursor: p.nextCursor };
  }
  async listOwned(cursor = null) {
    check(this.state === "library", "Open the saved world library first.");
    this.#owned = void 0;
    const { worlds, nextCursor } = await this.ownedPage(cursor);
    const owned = new Map(worlds.map((row) => [row.photoId, row.sourceSha256]));
    check(owned.size === worlds.length, "Duplicate saved world. Refresh your library.");
    this.#owned = owned;
    return { worlds: worlds.map(({ photoId, title }) => ({ photoId, title })), nextCursor };
  }
  openOwned(photoId) {
    check(this.state === "library" && this.#owned?.has(photoId), "Choose your own saved world from this page.");
    this.#setSaved(photoId, this.#owned.get(photoId));
  }
  #setSaved(photoId, source) {
    check(typeof photoId === "string" && uuid.test(photoId));
    this.#owned = void 0;
    this.#intake = void 0;
    this.#savedSource = typeof source === "string" && hash.test(source) ? { photoId, source } : void 0;
    this.photoId = photoId;
    this.path = "photos/" + photoId + "/exports";
    this.state = "saved";
  }
  get canAttachOriginal() {
    return this.state === "saved" && !!this.#savedSource && this.#savedSource.photoId === this.photoId;
  }
  verifyOriginal(bytes2) {
    check(this.canAttachOriginal, "This saved world has no verified original available. You can still share its link.");
    check(
      bytes2 instanceof Uint8Array && bytes2.length > 4 && bytes2.length <= 40 * 1024 ** 2 && bytes2[0] === 255 && bytes2[1] === 216 && bytes2.at(-2) === 255 && bytes2.at(-1) === 217,
      "Choose the original photo so Retrovise can prepare a JPEG up to 40 MiB."
    );
    check(
      sha(bytes2) === this.#savedSource.source,
      "This photo does not match the saved world. Choose the unedited original in the browser you used to create it, or share the link instead."
    );
    return true;
  }
  async share() {
    check(this.state === "saved" && uuid.test(this.photoId), "Choose or save your own world before sharing.");
    if (this.shareUrl) return { url: this.shareUrl };
    check(!this.shareRequested, "An earlier share request could not be confirmed. No additional link was created.");
    this.shareRequested = true;
    const result = await this.api("photos/" + this.photoId + "/links", {}, { "x-retrovise-qr-sharing": "view" });
    check(
      typeof result.id === "string" && linkId.test(result.id) && result.url === origin + "/p/" + result.id && result.access === "authorization-required",
      "The shared link could not be verified."
    );
    this.shareUrl = result.url;
    this.createdLink = result.id;
    return { url: this.shareUrl };
  }
  async revokeShare() {
    check(this.createdLink && this.shareUrl === origin + "/p/" + this.createdLink, "No new link to revoke in this session.");
    const r = await this.api("links/" + this.createdLink, void 0, {}, void 0, "DELETE");
    check(r.revoked === true, "Revocation could not be confirmed.");
    this.createdLink = void 0;
    this.shareUrl = void 0;
    this.shareRequested = false;
    return { revoked: true };
  }
  async stage(photo) {
    check(this.state === "upload");
    check(photo.length > 4 && photo.length <= 40 * 1024 ** 2 && photo.readUInt16BE(0) === 65496, "Choose a JPEG or PNG.");
    this.source = sha(photo);
    this.state = "confirm-upload";
    const r = this.bind(await this.api(this.root, photo, { "x-threshold-photo-consent": "threshold-staging-only-v1", "x-threshold-source-sha256": this.source, "x-retrovise-provider": "atlas" }));
    this.checkStage(r);
    this.acceptQuote(this.bind(await this.api(this.root + "/quote", {})));
  }
  checkStage(r) {
    check(r.sourceStored === true && r.state === "awaiting-approval", "The uploaded photo is unavailable or expired.");
    this.#intake = activeDesktop(r) ? r : void 0;
  }
  get canCancel() {
    return cancellable.has(this.state) && !this.#saving && !this.savedTitle && !this.photoId && !this.shareRequested && activeDesktop(this.#intake) && this.#intake.requestId === this.id && this.#intake.sourceSha256 === this.source && this.root === "generation-requests/" + this.id;
  }
  #cancelled(r) {
    check(this.state === "confirm-cancel" && this.#intake && r?.requestId === this.#intake.requestId && r.sourceSha256 === this.#intake.sourceSha256 && r.state === "cancelled" && r.sourceStored === false, "Cancellation is not confirmed. Check this request again without retrying.");
    this.#intake = void 0;
    this.candidate = void 0;
    this.state = "cancelled";
  }
  async cancel(confirmed) {
    check(confirmed === true, "Confirm cancellation of this unfinished world first.");
    check(this.canCancel, "Only an active, unsaved desktop request can be cancelled.");
    const previous = this.state, intake = this.#intake, path = this.root;
    this.state = "confirm-cancel";
    try {
      const row = this.bind(await this.api(path));
      if (row.state === "cancelled") return this.#cancelled(row);
      check(
        activeDesktop(row) && row.createdAt === intake.createdAt && row.expiresAt === intake.expiresAt,
        "The original request is no longer active. Nothing was cancelled."
      );
      await this.ownedPage(null, intake.sourceSha256, true);
      check(
        this.state === "confirm-cancel" && this.#intake === intake && activeDesktop(intake) && !this.#saving && !this.savedTitle && !this.photoId,
        "The request changed. Nothing was cancelled."
      );
    } catch (e) {
      if (this.state === "confirm-cancel") this.state = previous;
      throw e;
    }
    this.#cancelled(await this.api(path, void 0, {}, void 0, "DELETE"));
  }
  acceptQuote(p) {
    check(p.state === "awaiting-consent" && p.consentVersion === "threshold-provider-v1" && p.quote?.provider === "World Labs Atlas" && p.quote.task === "images2PosedRGBD");
    this.validate(p.quote);
    this.analysis = p.quote;
    this.state = "analysis-consent";
  }
  async analyse() {
    check(this.state === "analysis-consent");
    const q = this.analysis;
    check((0, import_node_util2.isDeepStrictEqual)(nextCredit(await this.api("billing")), this.credit), "Balance changed. Check your Retrovise account before continuing.");
    check(this.state === "analysis-consent");
    this.validate(q);
    this.state = "confirm-analysis";
    const p = this.bind(await this.api(this.root + "/approval", { quoteId: q.id, consentVersion: "threshold-provider-v1" }));
    this.checkApproval(p);
    this.state = "analysis-start";
    await this.startAnalysis();
  }
  checkApproval(p) {
    const q = this.analysis;
    check(p.state === "approved" && (0, import_node_util2.isDeepStrictEqual)(p.quote, q) && p.approval?.quoteId === q.id && p.approval.maximumCostUsdMicros === q.maximumCostUsdMicros);
  }
  async startAnalysis() {
    check(this.state === "analysis-start");
    const q = this.analysis;
    this.validate(q);
    this.state = "analysing";
    this.checkExecution(await this.api(this.root + "/start", { quoteId: q.id, consentVersion: "threshold-live-generation-start-v1" }));
  }
  checkExecution(raw) {
    const e = this.bind(raw);
    check(uuid.test(e.executionId) && e.mode === "live" && e.quoteId === this.analysis.id && e.sourceState === "active", "Open the original analysis in Retrovise to check its status.");
    this.analysisPhase = e.state;
  }
  // Expose only fixed local descriptions. Never send raw provider data, prompts,
  // identifiers, progress objects or estimated completion times into chat.
  get progress() {
    if (this.state === "analysing") {
      switch (this.analysisPhase) {
        case "queued":
          return "Analysis is queued.";
        case "uploading":
          return "Sending the approved photo for processing.";
        case "posing":
          return "Estimating the original camera position.";
        case "processing-results":
        case "candidate":
          return "Preparing the camera view.";
        default:
          return "Checking the analysis.";
      }
    }
    if (this.state === "building") {
      switch (this.worldPhase) {
        case "retry-wait":
          return "The server is waiting to continue the existing build.";
        case "context":
          return "Preparing the camera path.";
        case "generation":
          return "Generating views around the photo.";
        case "archive":
          return "Preparing the generated views for 3D fitting.";
        case "fit":
          return "Fitting the views into a 3D scene.";
        default:
          return "Waiting for the next stage of this build.";
      }
    }
  }
  async refresh() {
    if (this.state === "confirm-cancel") {
      check(this.#intake, "Unable to verify the original request.");
      this.#cancelled(await this.api("generation-requests/" + this.#intake.requestId));
    } else if (this.state === "confirm-upload") {
      try {
        this.checkStage(this.bind(await this.api(this.root)));
      } catch (e) {
        if (e.status !== 404) throw e;
        this.state = "upload";
        return;
      }
      const plan2 = this.bind(await this.api(this.root + "/plan"));
      if (plan2.state === "unavailable" && plan2.quote === null) {
        this.state = "upload";
        return;
      }
      this.acceptQuote(plan2);
    } else if (this.state === "confirm-analysis" || this.state === "analysing") {
      let plan2;
      if (this.state === "confirm-analysis") {
        plan2 = this.bind(await this.api(this.root + "/plan"));
        if (plan2.state === "awaiting-consent" && plan2.approval === null && (0, import_node_util2.isDeepStrictEqual)(plan2.quote, this.analysis)) {
          this.acceptQuote(plan2);
          return;
        }
        this.checkApproval(plan2);
      }
      const e = this.bind(await this.api(this.root + "/execution"));
      if (e.state === "not-started") {
        this.checkApproval(plan2 ?? this.bind(await this.api(this.root + "/plan")));
        check(
          e.startAllowed === true && e.sourceState === "active" && e.mode === "live" && e.executionId === null && e.quoteId === null,
          "The approved analysis cannot start. Check the existing request."
        );
        this.validate(this.analysis);
        this.state = "analysis-start";
        return;
      }
      this.checkExecution(e);
      this.state = "analysing";
      if (["failed", "submission-uncertain"].includes(e.state)) {
        this.state = "check-request";
        throw new Problem("Analysis needs attention. Check the existing request in Retrovise before trying again.");
      }
      if (!["candidate", "processing-results"].includes(e.state)) return;
      const orbit = this.bind(await this.api(this.root + "/orbit"));
      check(orbit.state === "not-quoted", "Check the existing world request in Retrovise.");
      this.state = "focus";
    } else if (this.state === "confirm-quote") {
      const o = this.bind(await this.api(this.root + "/orbit"));
      if (o.state === "not-quoted" && o.quote === null) {
        this.state = "focus";
        return;
      }
      this.acceptOrbit(o);
    } else if (this.state === "building") {
      const o = this.bind(await this.api(this.root + "/orbit"));
      check((0, import_node_util2.isDeepStrictEqual)(o.quote, this.orbit));
      if (!this.resumed && o.state === "awaiting-consent" && o.executionExpiresAt === null) this.acceptOrbit(o);
      else if (o.state === "candidate") this.state = "save";
      else {
        check(["running", "retry-wait"].includes(o.state), "Check this existing request in Retrovise. No automatic retry.");
        this.worldPhase = o.state === "retry-wait" ? "retry-wait" : o.progress?.phase;
      }
    } else if (this.state === "confirm-save") await this.recoverSave();
  }
  async quote(focus) {
    check(this.state === "focus");
    check([focus?.x, focus?.y].every((v) => Number.isFinite(v) && v >= 0 && v <= 1), "Select a valid focus.");
    this.focus = { x: focus.x, y: focus.y };
    this.state = "confirm-quote";
    this.acceptOrbit(this.bind(await this.api(this.root + "/orbit/quote", { focus: this.focus, prompt })));
  }
  acceptOrbit(o) {
    this.validate(o.quote);
    check(o.state === "awaiting-consent" && o.quote.consentVersion === "retrovise-orbit-start-v1" && (0, import_node_util2.isDeepStrictEqual)(o.quote.focus, this.focus) && o.quote.prompt === prompt);
    this.orbit = o.quote;
    this.state = "build-consent";
  }
  async build() {
    check(this.state === "build-consent");
    this.validate(this.orbit);
    this.state = "building";
    const o = this.bind(await this.api(this.root + "/orbit/start", { quoteId: this.orbit.id, consentVersion: this.orbit.consentVersion }));
    check((0, import_node_util2.isDeepStrictEqual)(o.quote, this.orbit) && o.executionExpiresAt > 0);
  }
  async candidateMetadata() {
    check(this.state === "save");
    const c = this.bind(await this.api(this.root + "/orbit-candidate"));
    check(c.orbitId === this.orbit.id && c.state === "private-candidate" && hash.test(c.sha256) && Number.isSafeInteger(c.byteLength) && c.byteLength > 0 && c.byteLength <= maxCandidate, "Unverified or oversized world candidate.");
    return c;
  }
  async candidatePreview() {
    const metadata = await this.candidateMetadata();
    const { sha256, byteLength } = metadata;
    const type = "application/octet-stream";
    const bytes2 = await this.api(
      this.root + "/orbit-candidate/content",
      void 0,
      { "if-match": '"' + sha256 + '"', accept: type, "accept-encoding": "identity" },
      { type, sha256, byteLength }
    );
    this.candidate = { sha256, byteLength };
    return { bytes: bytes2, metadata };
  }
  async save(title = "Blender world") {
    check(
      typeof title === "string" && title.trim() && title.length <= 120 && !/[\x00-\x1f]/.test(title),
      "Choose a world name with 1 to 120 characters."
    );
    check(!this.#saving && this.state === "save");
    this.#saving = true;
    let c;
    try {
      c = await this.candidateMetadata();
    } finally {
      this.#saving = false;
    }
    check(
      !this.candidate || this.candidate.sha256 === c.sha256 && this.candidate.byteLength === c.byteLength,
      "This world changed. Review the preview again before saving."
    );
    this.candidate = { sha256: c.sha256, byteLength: c.byteLength };
    this.savedTitle = title.trim();
    this.state = "confirm-save";
    const w = this.bind(await this.api(this.root + "/orbit/save", { title: this.savedTitle, consentVersion: "retrovise-save-experimental-world-v1" }));
    check(w.sha256 === c.sha256 && w.byteLength === c.byteLength && uuid.test(w.photoId) && w.requiresAuthorization === true);
    this.#setSaved(w.photoId, w.sourceSha256);
  }
  async recoverSave() {
    const matches = await this.matchSaved(await this.ownedPage(null, this.source), this.candidate);
    if (matches.length === 1) {
      this.#setSaved(matches[0], this.source);
      return;
    }
    throw new Problem("Save not confirmed. Check again before starting another world.");
  }
  async matchSaved({ worlds, nextCursor }, candidate) {
    const matches = [];
    if (!nextCursor) for (const row of worlds) {
      if (row.kind !== "phone-preview" || this.savedTitle && row.title !== this.savedTitle) continue;
      const m = await this.session.metadata(row.linkId);
      check(m.photoId === row.photoId && m.linkId === row.linkId && m.sourceSha256 === this.source);
      if (m.sha256 === candidate.sha256 && m.byteLength === candidate.byteLength) matches.push(m.photoId);
    }
    if (nextCursor || matches.length > 1) {
      this.state = "library";
      throw new Problem("Several worlds may match. Select the saved world from your library.");
    }
    return matches;
  }
  async preview() {
    check(this.state === "saved" && this.path);
    const p = await this.api(this.path);
    check(hash.test(p.revisionSha256) && /^[\w.-]{1,64}$/.test(p.termsVersion) && typeof p.notice === "string" && p.notice.trim());
    this.approvedVersion = p;
    this.state = "export-consent";
  }
  async download() {
    check(this.state === "export-consent");
    const p = this.approvedVersion;
    this.state = "saved";
    check((0, import_node_util2.isDeepStrictEqual)(await this.api(this.path), p), "World or notice changed. Review the new version.");
    const a = await this.api("exports/terms", { termsVersion: p.termsVersion });
    check(a.accepted === true && a.termsVersion === p.termsVersion);
    const j = await this.api(this.path, { revisionSha256: p.revisionSha256 });
    check(j.state === "ready" && uuid.test(j.id) && hash.test(j.sha256) && Number.isSafeInteger(j.byteLength) && j.byteLength >= 22 && j.byteLength <= maxZip && j.expiresAt > Date.now());
    const path = "exports/" + j.id;
    const grant = await this.api(path + "/grants", {});
    check(secret.test(grant.token));
    return this.api(path + "/content", void 0, { "x-retrovise-export-grant": grant.token, "accept-encoding": "identity" }, j);
  }
};
var review_default = `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Retrovise · Step into the moment</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f8f6ef;color:#193931;font:16px/1.48 system-ui}main{max-width:680px;margin:4vh auto;padding:24px}header{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #d4d8ce;padding-bottom:18px}strong{font: bold 24px Georgia}small{color:#547267;font-size:13px}h1{font:normal clamp(34px,6vw,52px)/1.1 Georgia;margin:30px 0 12px;letter-spacing:-.035em}h2{font:normal 25px Georgia;margin:20px 0 8px}button,label.pick{display:inline-block;background:#184437;color:white;border:0;padding:13px 21px;font:600 15px system-ui;border-radius:22px;margin:16px 5px 8px 0;cursor:pointer}button:disabled{opacity:.55}label.pick{background:#e1e9dc;color:#193931}a{color:#984632}section{margin-top:24px;background:#fff;border:1px solid #e3e2db;padding:22px;border-radius:18px}p{margin:8px 0;white-space:pre-line;overflow-wrap:anywhere}#issue{color:#982c24}canvas{max-width:100%;max-height:38vh;border-radius:10px;display:block;margin:auto}canvas[hidden],[hidden]{display:none!important}#confirm{display:block;margin-top:18px;font-weight:600}input{accent-color:#184437}li{margin-bottom:6px}footer{margin-top:20px;font-size:13px;color:#567069}
button.ghost{background:#e1e9dc;color:#193931}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #bc603e;outline-offset:4px}#issue{color:#a4311f}#extra button{margin:6px 6px 6px 0}#shareBox{padding:16px;background:#f5f8f1;border-radius:12px}#clip{max-width:100%;border-radius:12px}#shareBox a{overflow-wrap:anywhere}#disconnect{padding:8px 12px;margin:0;font-size:13px}#progress{font-variant-numeric:tabular-nums}header{gap:8px;flex-wrap:wrap}.pick:focus-within{outline:3px solid #bc603e}input[type=file]{position:absolute;opacity:0;width:1px;height:1px}#extra{margin:10px 0}
#qrImage{display:block;max-height:55vh;max-width:100%;margin:12px auto;border-radius:8px}
#attachment{border-top:1px solid #e3e2db;margin-top:12px;padding:12px 0}
#packs{display:flex;flex-wrap:wrap;align-items:center;gap:14px;margin:18px 0;padding:16px;border-radius:14px;background:#f5f8f1}
#packs div{flex:1 1 220px}#packs h2{margin:0 0 8px}#packs p{font-size:15px}
#playCode{width:243px;max-width:100%;height:auto;image-rendering:pixelated;margin:auto}
#refreshBalance{margin:8px 0}#balanceNote{font-size:14px;color:#46675c}
#nameBox{margin:16px 0;display:block}#title{display:block;box-sizing:border-box;width:100%;padding:12px 14px;border:1px solid #aab7ad;border-radius:10px;font:inherit;color:#193931;margin-top:4px}
</style>
<main><header><strong>Retrovise</strong><small>Desktop &nbsp; / &nbsp; Preview</small><button id="disconnect" class="ghost" hidden>End session</button></header>
<h1 id="heading">Step into the moment</h1><p id="lead">Start with a photo or a world you exported from Retrovise.</p>
<section><canvas id="picture" hidden></canvas>
<div id="choose"><label class="pick">Choose photo or ZIP<input id="file" type="file" accept="image/jpeg,image/png,.zip"></label>
<p id="help"></p><a id="transfer" download="Retrovise-photo.jpg" hidden>Save prepared photo for Android</a></div><div id="identity" hidden>
<p>Sign in with Google to open or create a Retrovise account. Your name, email and account ID are processed for sign-in. Your photo stays on this computer until you approve the upload.</p>
<p>Review the <a target="_blank" rel="noreferrer" href="https://photos.system2arena.fyi/terms">terms</a> and <a target="_blank" rel="noreferrer" href="https://photos.system2arena.fyi/privacy">privacy policy</a>.</p></div>
<img id="clip" alt="Camera moving through your generated scene" hidden>
<label id="nameBox" hidden>World name<input id="title" maxlength="120" autocomplete="off" type="text" required><small>Visible to people you share this world with.</small></label>
<div id="shareBox" hidden><strong>Share this world</strong><p><a id="shareUrl" rel="noreferrer" target="_blank"></a></p><p id="qrNote"></p>
<a id="download" download="Retrovise-QR.png" hidden><img id="qrImage" alt="Your photo with the Retrovise QR code">Save a copy of this QR photo</a></div>
<div id="attachment" hidden><p>Make a QR photo from the original image. Retrovise checks the match on this computer. This uses no credits.</p>
<label class="pick">Choose original photo<input type="file" id="original" accept="image/jpeg,image/png"></label></div>
<div id="terms" hidden><h2>Before you upload</h2><ul>
<li>I’m at least 18 and legally an adult. I have the right to upload this image and permission from everyone pictured and the owner of any home shown for processing, training and any sharing.</li>
<li>No children, sensitive data, IDs, health records, biometric identifiers or financial details. I won't use this to identify, track or profile anyone.</li>
<li>No illegal, sexual, violent, hateful or harassing material. I'm responsible for my uploads, additions and sharing. Violations can lead to removal and suspension.</li>
</ul>
<p>Retrovise keeps a resized copy without location data for up to 24 hours. After analysis approval, World Labs processes the photo in the US and may use it and its outputs to train and improve models. Temporary processing can take place outside Japan. Saved worlds are stored in Japan.</p>
<p>Read the <a href="https://photos.system2arena.fyi/terms" target="_blank" rel="noreferrer">terms</a> and <a href="https://photos.system2arena.fyi/privacy" target="_blank" rel="noreferrer">privacy policy</a>. Export depends on permissions for the saved world. Spending a credit does not guarantee export.</p></div>
<div id="packs" hidden>
<img id="playCode" hidden alt="Scan on Android to open Retrovise on Google Play">
<div><h2>Get 5 more worlds</h2>
<p><span id="scanHint">Scan on Android or </span>open <a id="playLink" target="_blank" rel="noopener noreferrer">Retrovise on Google Play</a>.</p>
<p>Sign in to Retrovise with the same Google account. Go to <b>Account → Buy 5 worlds · 2 memories each</b>. Google Play shows the price before you pay.</p>
<p>Once your credits appear on Android, refresh here. If payment is pending, wait and reopen Account before buying again.</p></div>
</div>
<button id="refreshBalance" hidden>Refresh credit balance</button>
<p id="balanceNote" role="status"></p>
<div id="extra"></div><p id="info"></p>

<p id="issue" role="alert"></p><small id="request"></small>
<label id="confirm" hidden><input type="checkbox" id="agree"> <span id="consent"></span></label>
<button id="next" hidden></button><p id="pending" role="status"></p></section>
<footer>Local session · Keep this tab and your AI client running. No automatic purchase or retry. Blender 5.3+ is optional for generation and required for local .blend conversion.</footer></main>
<script nonce="NONCE">
const $=id=>document.getElementById(id), key=location.hash.slice(1)
history.replaceState(null,'','/')
let popup,challenge,previewURL,qrURL,playURL,photo,zip,focus={x:.5,y:.5},busy=false,cmd,bitmap,stage,timer
const canvas=$('picture'),ctx=canvas.getContext('2d')
async function post(name,data={}){
  const res=await fetch('/'+name,{method:'POST',headers:{'x-retrovise-review':key},body:data instanceof Blob?data:JSON.stringify(data)})
  if(!res.ok)throw Error(await res.text())
  return ['source','clip-content','qr-content'].includes(name)?res.blob():res.json()
}
function draw(){
  ctx.drawImage(bitmap,0,0,canvas.width,canvas.height)
  if(stage==='focus'){
    ctx.beginPath();ctx.arc(canvas.width*focus.x,canvas.height*focus.y,Math.max(5,canvas.width/32),0,2*Math.PI)
    ctx.strokeStyle='#183730';ctx.lineWidth=Math.max(2,canvas.width/80);ctx.stroke()
    ctx.lineWidth/=2;ctx.strokeStyle='white';ctx.stroke()
  }
}
canvas.onclick=e=>{
  if(stage!=='focus'||busy)return
  const r=canvas.getBoundingClientRect()
  focus={x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height}
  draw()
}
function action(name,label,confirm){
  cmd=name;$('next').hidden=!name;$('next').textContent=label||'';$('confirm').hidden=!confirm
  $('consent').textContent=confirm||'';$('agree').checked=false;$('next').disabled=!!confirm
}
$('agree').onchange=()=>{$('next').disabled=!$('agree').checked}
const remote='https://photos.system2arena.fyi'
function extra(label,run){
  const b=document.createElement('button')
  b.className='ghost';b.textContent=label;b.onclick=()=>{if(!busy)run()}
  $('extra').appendChild(b)
}
function google(){
  popup?.close()
  popup=window.open(remote+'/desktop-sign-in','_blank','popup,width=510,height=690')
  if(!popup)$('issue').textContent='Allow the sign-in popup and try again.'
  else {
    $('pending').textContent='Continue in the Retrovise sign-in window.'
    const opened=popup
    setTimeout(()=>{
      if(stage==='sign-in'&&popup===opened&&!sent){
        $('pending').textContent=''
        $('issue').textContent='The sign-in page did not connect. Restart sign-in or try again later. No photo was uploaded.'
      }
    },12000)
  }
}
let sent=false
window.addEventListener('message',e=>{
  if(!popup||e.origin!==remote||e.source!==popup||stage!=='sign-in'||!challenge||!$('agree').checked)return
  if(e.data?.type==='retrovise-ready'&&!sent){
    sent=true;popup.postMessage({type:'retrovise-start',...challenge},remote)
  }else if(sent&&e.data?.type==='retrovise-google-login'&&typeof e.data.credential==='string'){
    popup=null;challenge=null
    step('login',{credential:e.data.credential,consented:true})
  }
})
const uploadConsent='I confirm these rules for this photo and agree to the terms and processing described above.'

function renderBalance(s){
  const pending=s.state==='library'&&s.mode==='create'
  const store=pending&&s.emptyBalance?.store
  const beforeUpload=s.state==='upload'&&s.mode==='create'&&!s.reviewed&&!s.requestId
  $('refreshBalance').hidden=!(pending||beforeUpload)
  $('balanceNote').textContent=''
  $('packs').hidden=!store
  $('playLink').removeAttribute('href')
  if(store)$('playLink').href=store.url
  if(playURL){URL.revokeObjectURL(playURL);playURL=null}
  $('playCode').removeAttribute('src')
  $('playCode').hidden=$('scanHint').hidden=!store?.qr
  if(store?.qr){
    const bytes=Uint8Array.from(atob(store.qr),c=>c.charCodeAt(0))
    playURL=URL.createObjectURL(new Blob([bytes],{type:'image/png'}))
    $('playCode').src=playURL
  }
}
$('refreshBalance').onclick=()=>step('balance')
async function show(s){

  renderBalance(s)
  stage=s.state;action();$('terms').hidden=stage!=='upload';$('choose').hidden=stage!=='select'
  $('info').textContent=s.disclosure||'';$('pending').textContent=''
  $('request').textContent=s.requestId?'Request '+s.requestId:''
  if(s.photo&&!photo&&['sign-in','upload','analysis-consent','analysing','focus','build-consent'].includes(stage)){
    photo=await post('source')
    bitmap=await createImageBitmap(photo)
    canvas.width=bitmap.width;canvas.height=bitmap.height;canvas.hidden=false
  }
  if(bitmap)draw()
  canvas.style.cursor=stage==='focus'?'crosshair':'default'
  function title(a,b){$('heading').textContent=a;$('lead').textContent=b}
  $('extra').replaceChildren()
  $('identity').hidden=stage!=='sign-in'
  $('nameBox').hidden=stage!=='save'
  $('disconnect').hidden=!enabled||stage==='expired'
  $('shareBox').hidden=!s.shareUrl
  $('attachment').hidden=!(stage==='saved'&&s.canAttach)
  if(!s.qrFile&&qrURL){
    URL.revokeObjectURL(qrURL);qrURL=null
    $('qrImage').removeAttribute('src');$('download').removeAttribute('href')
  }
  if(s.qrFile&&!qrURL){
    try{
      qrURL=URL.createObjectURL(await post('qr-content'))
      $('qrImage').src=qrURL;$('download').href=qrURL
    }catch{$('issue').textContent='The preview could not load. Your QR photo is saved on this computer.'}
  }
  $('download').hidden=!qrURL
  if(s.shareUrl){
    $('shareUrl').href=s.shareUrl;$('shareUrl').textContent=s.shareUrl
    $('qrNote').textContent=s.qrFile?'Your QR photo is saved at '+s.qrFile:'Anyone with this link can sign in to view this world.'
  }
  if(s.clipFile&&!previewURL)previewURL=URL.createObjectURL(await post('clip-content'))
  $('clip').hidden=!previewURL
  if(previewURL){$('clip').src=previewURL;canvas.hidden=true}
  if(qrURL||stage==='saved'&&s.mode==='library')canvas.hidden=true
  if(['library','expired'].includes(stage))canvas.hidden=true
  if(stage==='upload'&&bitmap)canvas.hidden=false
  if(stage==='expired'||stage==='cancelled'){
    $('shareBox').hidden=true;$('clip').hidden=true
    if(previewURL)URL.revokeObjectURL(previewURL)
    canvas.hidden=true;canvas.width=1;canvas.height=1
    bitmap?.close();bitmap=null;photo=null;zip=null
    $('file').value='';$('original').value='';$('title').value=''
    $('identity').hidden=true
  }
  if(s.shareUrl&&stage==='saved')extra('Revoke this link',()=>{if(window.confirm('Disable this link and QR for future scans? Previously downloaded copies cannot be recalled.'))step('revoke',{confirm:true})})
  switch(stage){
    case 'select':
      if(s.cloud){
        title('Step into the moment','Choose a photo to make a 3D world. No phone is needed. You can also open an existing world or convert a local ZIP.')
        extra('My saved worlds',()=>step('library'))
      }
      $('help').textContent=s.cloud?'JPEG or PNG up to 40 MiB. Eligible new accounts get one trial world with no memory additions. More credits are sold in Retrovise on Android. An owner export ZIP converts offline for free.':'Local mode. Open an owner export ZIP. For a new world, use the Retrovise app and choose Export to Blender.'
      if(s.photo&&!photo&&!zip)await select(await post('source'),s.cloud)
      else if(zip)action('zip','Convert to Blender')
      else if(photo&&s.cloud)action('connect','Connect Google account')
      break
    case 'sign-in':
      title('Connect to Retrovise','Use an existing account or sign up here. No phone required.')
      challenge=s.login
      if(challenge)action('google','Continue to Google','I’m at least 18, legally an adult and agree to the Retrovise terms and privacy policy.')
      extra('Restart sign-in',()=>{popup?.close();popup=null;step('restart')})
      break
    case 'library':
      title('My saved worlds','Open a world you own to share it or check Blender export eligibility. This uses no credits.')
      if(s.emptyBalance){
        title('No world credits available','Your photo is still on this computer. A build in progress may have reserved your last credit. You can still open saved worlds.'+
          (s.emptyBalance.store?'':' New packs are currently unavailable.'))
      }else if(s.mode==='create'){
        title('Check your balance','Your photo is still on this computer. Try refreshing your balance or open a saved world.')
      }
      extra('Find unfinished desktop builds',()=>step('requests'))
      if(s.requests){
        for(const r of s.requests)extra('Resume '+new Date(r.createdAt).toLocaleString()+' · '+r.requestId.slice(-6),()=>step('resume',{requestId:r.requestId}))
        if(!s.requests.length)$('info').textContent='No active desktop builds found. For an unfinished analysis, check the original request in Retrovise.'
      }
      if(!s.library)action('list','Load saved worlds')
      else{
        for(const w of s.library.worlds)extra(w.title,()=>step('open',{photoId:w.photoId}))
        if(!s.library.worlds.length)$('info').textContent='There are no owned worlds on this page.'
        if(s.library.nextCursor)extra('Next page',()=>step('more'))
        extra('Refresh library',()=>step('list'))
      }
      break
    case 'confirm-analysis':case 'confirm-save':case 'confirm-quote':case 'confirm-upload':
      title('Check your request','The server has not confirmed the previous step. Check the current request without starting another one.')
      action('refresh','Check progress');break
    case 'confirm-cancel':
      title('Check cancellation','Retrovise has not confirmed the cancellation. Check this request before trying anything else.')
      action('refresh','Check cancellation status');break
    case 'cancelled':
      title('Build cancelled','Retrovise released any reserved world credit for this build. Local files you already saved remain on your computer. Start a new session in Claude when ready.')
      break
    case 'analysis-start':
      title('Ready to analyse','Your earlier approval was recorded. Continue that same request.')
      action('start','Continue analysis','I approve starting the analysis for this photo.');break
    case 'upload':
      title(s.reviewed?'Confirm this photo':'Review your photo',s.remaining+' world credit(s) available. '+(s.reviewed?'Confirm the rules a second time to upload a copy to Retrovise.':'Your photo is still on this computer.'))
      if(s.reviewed)action('upload','Upload photo',uploadConsent)
      else action('review','Review upload','I have checked this photo and it meets all of these rules, including permissions for training.')
      break
    case 'analysis-consent':title('Analyse the photo','Retrovise will reserve one '+s.credit.kind+' world credit with '+s.credit.memories+' memory additions. Saving spends the credit. A confirmed failure or cancellation releases it. Closing this window can leave the credit reserved for up to 24 hours. No pack will be purchased.');action('analyse','Approve analysis','I agree to send this photo to World Labs for this analysis.');break
    case 'analysing':case 'building':
      title(stage==='building'?'Building your world':'Analysing your photo',s.progress||'This can take several minutes.')
      if(!$('issue').textContent){
        $('info').textContent='Checking progress every 15 seconds while this tab is open. You’ll review the next step yourself.'
        scheduleCheck()
      }
      action('refresh','Check progress');break
    case 'focus':title('Choose the focal point','Click the subject to position the camera path. The centre is selected by default.');action('quote','Review generation');break
    case 'build-consent':title('Create your world','This uses the same reserved world credit.');action('build','Build world','I approve generation for this photo and focus point.');break
    case 'save':
      title('Your world is ready','Saving uses the reserved credit and keeps the world private. Share it only when you choose.')
      if(!$('title').value)$('title').value='Retrovise · '+new Date().toLocaleDateString()+' · '+s.requestId.slice(-6)
      if(!s.clipFile)extra('Preview camera motion',()=>step('clip'))
      else $('info').textContent='Your preview is saved at '+s.clipFile
      action('save','Save world');break
    case 'saved':
      title('World saved',s.shareUrl?'Your world is ready to share.':'Only share when you’re ready. Anyone with a new link or QR can sign in and view the world. They may share that link again.')
      if(!s.shareUrl)action('share',s.photo?'Create QR photo':'Create sharing link','I want to allow signed-in viewers with the link to open this world.')
      else if(s.photo&&!s.qrFile)extra('Save QR photo for this link',()=>step('qr'))
      if(s.qrFile)extra('Show in Claude',()=>{
        if(window.confirm('Allow one preview in this Claude conversation for two minutes? Your photo and scannable link will be sent to Claude when you ask for the preview. Anyone with a copy of the QR can sign in to view your world.'))step('chat',{confirm:true})
      })
      if(s.chatReady)$('qrNote').textContent+='\\nAsk Claude to show your QR photo now. Access expires in two minutes or after one preview.'
      if(s.exportAvailable!==false)extra('Review export',()=>step('preview'))
      $('info').textContent=s.exportAvailable===false?'Cloud export is unavailable. You can still convert an existing Retrovise ZIP to Blender locally.':'Blender export is available for eligible worlds only. Reviewing export uses no credits.'
      break
    case 'expired':title('Session ended','Your account is disconnected. Reopen the tool in Claude to begin again.');break
    case 'export-consent':extra('Back to world',()=>step('back'));title('Export to Blender','A private copy will be saved locally.');action('export','Create .blend file','I agree to this export notice.');break
    case 'complete':title('Ready for Blender',s.output.output);$('info').textContent=s.output.splats.toLocaleString()+' splats · '+s.output.memories+' memory layers · '+s.output.camera+'. Open the file in Blender and press F12.';break
    default:title('Check the existing request','Open Retrovise before attempting another generation.');break
  }
  if(s.canCancel)extra('Cancel this build',()=>{
    if(window.confirm('Discard this unfinished build and release its reserved world credit? You cannot resume it. Any processing already sent to the provider may still finish.'))step('cancel',{confirm:true})
  })
}
let enabled=false
function scheduleCheck(){
  clearTimeout(timer)
  timer=setTimeout(()=>{
    if(!['analysing','building'].includes(stage))return
    if(document.hidden||busy){scheduleCheck();return}
    step('refresh')
  },15000)
}
async function prepare(f){
  if(f.size>41943040)throw Error('Choose a JPEG or PNG up to 40 MiB.')
  const image=await createImageBitmap(f)
  try{
    const scale=Math.min(1,4096/Math.max(image.width,image.height))
    const temp=document.createElement('canvas')
    temp.width=Math.max(1,Math.round(image.width*scale));temp.height=Math.max(1,Math.round(image.height*scale))
    temp.getContext('2d').drawImage(image,0,0,temp.width,temp.height)
    const data=await new Promise(r=>temp.toBlob(r,'image/jpeg',.96))
    if(!data||data.size>41943040)throw Error('Choose a smaller photo.')
    return data
  }finally{image.close()}
}
async function select(f,cloud){
  if($('transfer').href)URL.revokeObjectURL($('transfer').href)
  $('transfer').hidden=true
  zip=null;photo=null;action();canvas.hidden=true;bitmap?.close();bitmap=null
  if(f.name?.toLowerCase().endsWith('.zip')){zip=f;$('info').textContent=f.name;action('zip','Convert to Blender');return}
  photo=await prepare(f)
  bitmap=await createImageBitmap(photo)
  canvas.width=bitmap.width;canvas.height=bitmap.height;draw();canvas.hidden=false
  $('info').textContent=cloud?'Review the photo before sign-in. Your photo stays local until you choose Upload.':'Move this JPEG to your Android phone. In Retrovise, import it and create a world. Open Saved worlds, choose Export to Blender, then select the exported ZIP here. This page keeps your photo on this computer.'
  if(!cloud){$('transfer').href=URL.createObjectURL(photo);$('transfer').hidden=false}
  if(cloud)action('connect','Connect Google account')
}
$('file').onchange=async e=>{if(!busy&&e.target.files[0]){busy=true;$('issue').textContent='';try{await select(e.target.files[0],enabled)}catch(e){$('issue').textContent=e.message}finally{busy=false}}}
$('original').onchange=async e=>{
  if(busy||stage!=='saved'||!e.target.files[0])return
  busy=true
  try{
    const data=await prepare(e.target.files[0])
    busy=false
    await step('attach',data)
  }catch{$('issue').textContent='Choose the original JPEG or PNG up to 40 MiB.'}
  finally{e.target.value='';busy=false}
}
async function step(name,payload={}){
  if(busy)return
  if(name==='google'){sent=false;google();return}
  clearTimeout(timer)
  busy=true;$('next').disabled=true;$('issue').textContent='';$('pending').textContent='Working…'
  try{
    const s=await post(name,payload)
    if(name==='status')enabled=s.cloud
    await show(s)
    if(name==='balance'&&s.emptyBalance)$('balanceNote').textContent='Balance checked. No credits available yet.'
    if(name==='balance'&&s.state==='upload')$('balanceNote').textContent='Balance updated.'
  }
  catch(e){$('issue').textContent=e.message;$('pending').textContent='';try{await show(await post('status'))}catch{}}
  finally{busy=false}
}
$('next').onclick=()=>{
  if(!cmd||!$('confirm').hidden&&!$('agree').checked)return
  if(cmd==='save'&&!$('title').reportValidity())return
  const values={zip,connect:photo,upload:photo,review:{confirmed:true},quote:{focus},
    save:{title:$('title').value},share:{allowSignedInViewers:true}}
  step(cmd,values[cmd]??{})
}
$('disconnect').onclick=()=>{if(!busy&&window.confirm('End this private session? This does not cancel a generation already in progress.')){popup?.close();step('disconnect')}}
if(key)step('status')
else{$('choose').hidden=true;$('issue').textContent='Reopen the full private link from your assistant in this browser to resume.'}
<\/script></html>
`;
async function portal({ photo, cloud: cloud2 = false, port = 43827, scripts: scripts2, connection = client(), importer = convert }) {
  if (!cloud2) await preflight();
  else await (0, import_promises.mkdir)(workspace, { recursive: true, mode: 448 });
  const file = async (data, extension) => {
    const path = (0, import_node_path3.join)(workspace, "retrovise-" + (0, import_node_crypto2.randomUUID)() + extension);
    await (0, import_promises.writeFile)(path, data, { mode: 384, flag: "wx" });
    return path;
  };
  const key = (0, import_node_crypto2.randomBytes)(32).toString("hex");
  const session = (0, import_node_crypto2.randomBytes)(32).toString("hex");
  const cookie = "rv_" + key.slice(0, 12) + "=" + session;
  const job = cloud2 ? new World(connection) : {};
  job.state = "select";
  let locked = false, output, expires, closed = false, linked = false;
  let mode = "create", library, requests, qrFile, clipFile, clip, shareUrl, exportAvailable, reviewed = false, emptyBalance;
  let chatUntil = 0, qrPreview, qrPng;
  const chatReady = () => !!(!closed && job.state === "saved" && qrPreview && shareUrl && Date.now() < chatUntil);
  function takeQr() {
    check(!locked && chatReady(), "In your saved world, choose Show in Claude and approve one preview first.");
    chatUntil = 0;
    return qrPreview.toString("base64");
  }
  const view = () => ({
    state: job.state,
    mode,
    library,
    requests,
    qrFile,
    clipFile,
    shareUrl,
    exportAvailable,
    reviewed,
    emptyBalance: job.state === "library" && mode === "create" ? emptyBalance : void 0,
    canAttach: !!(!photo && job.canAttachOriginal),
    canCancel: job.canCancel === true,
    progress: job.progress,
    login: job.state === "sign-in" && job.challenge ? { client_id: job.challenge.webClientId, nonce: job.challenge.nonce, expiresAt: job.challenge.expiresAt } : void 0,
    remaining: job.remaining,
    credit: job.credit,
    requestId: job.source ? job.id : void 0,
    disclosure: job.state === "analysis-consent" ? job.analysis.disclosure : job.state === "build-consent" ? job.orbit.disclosure : job.state === "export-consent" ? job.approvedVersion.notice : void 0,
    output
  });
  const finish = async (data) => {
    const previous = job.state;
    job.state = "converting";
    try {
      await preflight();
      output = await importer(data, scripts2);
      job.state = "complete";
      void connection.logout().catch(() => {
      });
    } catch (e) {
      job.state = previous;
      throw e;
    }
  };
  async function begin(kind) {
    mode = kind;
    await connection.desktopReady();
    await job.begin();
    linked = true;
    job.state = "sign-in";
  }
  async function list(cursor) {
    library = void 0;
    library = await job.listOwned(cursor);
  }
  async function saveQr() {
    check(shareUrl && photo && !qrFile, "Create a sharing link and select the matching original first.");
    const png = await renderQrPhoto(photo, shareUrl);
    qrFile = await file(png, ".png");
    qrPng = png;
  }
  async function checkExport() {
    try {
      const terms = await connection.api("exports/terms");
      exportAvailable = typeof terms?.termsVersion === "string" && !!terms.termsVersion;
    } catch (e) {
      if (e.status === 404 || e.status === 405) exportAvailable = false;
    }
  }
  const poll = { refresh: () => job.refresh() };
  const actions = {
    select: { zip: finish, ...cloud2 ? { connect: () => begin("create"), library: () => begin("library") } : {} },
    "sign-in": {
      restart: () => begin(mode),
      login: async (value) => {
        check(value.consented === true, "Confirm the sign-in terms first.");
        await job.signIn(value.credential, mode);
        if (job.state === "library") await list(null);
      }
    },
    library: {
      list: () => list(null),
      more: () => {
        check(library?.nextCursor);
        return list(library.nextCursor);
      },
      requests: async () => {
        requests = await job.listRequests();
      },
      resume: async (value) => {
        check(requests?.some((r) => r.requestId === value.requestId), "Select an existing build first.");
        await job.resume(value.requestId);
        requests = library = void 0;
        mode = "library";
        photo = null;
      },
      balance: async () => {
        check(mode === "create" && photo);
        await job.checkBalance();
        library = void 0;
      },
      open: async (value) => {
        job.openOwned(value.photoId);
        library = void 0;
        photo = null;
        mode = "library";
        await checkExport();
      }
    },
    upload: {
      balance: async () => {
        check(mode === "create" && photo && !reviewed && !job.source, "Return to the photo review to refresh credits.");
        job.state = "library";
        job.credit = job.remaining = void 0;
        await job.checkBalance();
      },
      review: (value) => {
        check(value.confirmed === true);
        reviewed = true;
      },
      upload: (data) => {
        check(reviewed, "Review and confirm the upload rules first.");
        reviewed = false;
        return job.stage(data);
      }
    },
    "analysis-consent": { analyse: () => job.analyse() },
    "analysis-start": { start: () => job.startAnalysis() },
    "confirm-upload": poll,
    "confirm-analysis": poll,
    analysing: poll,
    "confirm-cancel": poll,
    focus: { quote: (value) => job.quote(value.focus) },
    "confirm-quote": poll,
    "build-consent": { build: () => job.build() },
    building: poll,
    "confirm-save": { refresh: async () => {
      await job.refresh();
      if (job.state === "saved") await checkExport();
    } },
    save: { save: async (value) => {
      await job.save(value.title);
      await checkExport();
    }, clip: async () => {
      if (clipFile) return;
      const { bytes: bytes2, metadata } = await job.candidatePreview();
      try {
        clip = await scenePreview(bytes2, metadata);
        clipFile = await file(clip, ".gif");
      } finally {
        bytes2.fill(0);
      }
    } },
    saved: {
      attach: (data) => {
        check(!photo && job.verifyOriginal(data), "This world already has a photo.");
        photo = data;
      },
      qr: saveQr,
      preview: async () => {
        check(exportAvailable !== false, "Cloud export is unavailable.");
        await preflight();
        await job.preview();
      },
      share: async (value) => {
        check(value.allowSignedInViewers === true, "Confirm who can view this world before sharing.");
        const result = await job.share();
        shareUrl = result.url;
        if (photo && !qrFile) await saveQr();
      },
      chat: async (value) => {
        check(shareUrl && qrFile && photo && value.confirm === true, "Approve a chat preview first.");
        qrPreview ??= await chatPreview(photo, shareUrl);
        chatUntil = Date.now() + 12e4;
      },
      revoke: async (value) => {
        check(value.confirm === true && shareUrl);
        chatUntil = 0;
        await job.revokeShare();
        shareUrl = void 0;
        qrFile = void 0;
        qrPreview = void 0;
        qrPng = void 0;
      }
    },
    "export-consent": { export: async () => finish(await job.download()), back: () => {
      job.state = "saved";
    } }
  };
  const server2 = (0, import_node_http.createServer)({ maxHeaderSize: 8192 }, async (req, res) => {
    const fail = (code, msg) => {
      res.writeHead(code, { "content-type": "text/plain" });
      res.end(msg);
    };
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
    res.setHeader("Referrer-Policy", "strict-origin");
    res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
    const host = "localhost:" + server2.address()?.port;
    if (req.headers.host !== host || closed) return fail(403, "Closed");
    if (req.method === "GET" && req.url === "/") {
      const nonce = (0, import_node_crypto2.randomBytes)(16).toString("hex");
      res.setHeader("Content-Security-Policy", "default-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'; img-src blob:; script-src 'nonce-" + nonce + "'; style-src 'unsafe-inline'; connect-src 'self'");
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      return res.end(review_default.replace("NONCE", nonce));
    }
    if (req.method !== "POST" || req.headers.origin !== "http://" + host || req.headers["x-retrovise-review"] !== key) return fail(403, "Forbidden");
    const name = req.url.slice(1);
    const json = (o) => {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify(o));
    };
    const owner = req.headers.cookie?.split(/; */).includes(cookie);
    if (linked && !owner) return fail(403, "Use the browser where you started the review.");
    if (name === "status") {
      if (!linked) res.setHeader("Set-Cookie", cookie + "; Path=/; Max-Age=3600; HttpOnly; SameSite=Strict");
      return json({ ...view(), cloud: cloud2, photo: !!photo, chatReady: chatReady() });
    }
    if (clip && owner && name === "clip-content") {
      res.writeHead(200, { "content-type": "image/gif" });
      return res.end(clip);
    }
    if (shareUrl && qrPng && owner && name === "qr-content") {
      res.writeHead(200, { "content-type": "image/png" });
      return res.end(qrPng);
    }
    if (locked) return fail(409, "Another action is in progress.");
    if (name === "source" && owner && photo && ["select", "sign-in", "upload", "analysis-consent", "analysing", "focus", "build-consent"].includes(job.state)) {
      res.writeHead(200, { "content-type": "application/octet-stream" });
      return res.end(photo);
    }
    if (name === "disconnect" && owner) {
      locked = true;
      await connection.logout().catch(() => {
      });
      json({ state: "expired" });
      return setImmediate(close);
    }
    const step = name === "cancel" && job.canCancel ? { cancel: (v) => job.cancel(v.confirm === true) } : Object.hasOwn(actions, job.state) && actions[job.state];
    if (!step || !Object.hasOwn(step, name)) return fail(409, "This step is no longer active. Check the original request.");
    if (!owner) return fail(403, "Open the private review link in your browser first.");
    locked = true;
    try {
      const binary = name === "zip" || name === "upload" || name === "connect" || name === "attach";
      const max = name === "zip" ? maxZip : binary ? 40 * 1024 ** 2 : 1e4;
      const length = Number(req.headers["content-length"]);
      check(Number.isInteger(length) && length > 0 && length <= max, "File too large or empty.");
      const pieces = [];
      for await (const part of req) pieces.push(part);
      const data = Buffer.concat(pieces);
      check(data.length === length && !closed);
      if (name === "connect" || name === "zip") linked = true;
      if (name === "connect") {
        check(length > 4 && data.readUInt16BE(0) === 65496, "Select your photo again.");
        photo = data;
      }
      if (name === "upload") check(photo?.equals(data), "Photo changed. Return to the original review page.");
      if (name === "balance") emptyBalance = void 0;
      const result = await step[name](binary ? data : JSON.parse(data.toString()));
      if (job.state === "cancelled") {
        photo = null;
        clip = null;
        clipFile = void 0;
        void connection.logout().catch(() => {
        });
      }
      json({ ...view(), cloud: cloud2, photo: !!photo, chatReady: chatReady(), testLink: name === "testOrder" ? result : void 0 });
    } catch (e) {
      if (e instanceof NoCredit && job.state === "library" && mode === "create" && photo && ["login", "balance"].includes(name)) {
        emptyBalance = { store: e.canBuy ? await playStore() : void 0 };
        return json({ ...view(), cloud: cloud2, photo: true });
      }
      fail(400, e instanceof Problem ? e.message : "Cannot confirm this step. Check the existing request in Retrovise before retrying.");
    } finally {
      locked = false;
    }
  });
  await new Promise((resolve2, reject) => server2.once("error", reject).listen(port, "127.0.0.1", resolve2));
  const close = () => {
    if (closed) return;
    closed = true;
    clearTimeout(expires);
    server2.close();
    server2.closeAllConnections();
    void connection.logout().catch(() => {
    });
    photo = null;
    clip = null;
    qrPreview = null;
    qrPng = null;
    chatUntil = 0;
  };
  expires = setTimeout(close, 60 * 60 * 1e3).unref();
  return {
    url: "http://localhost:" + server2.address().port + "/#" + key,
    close,
    takeQr,
    status: () => closed && !output ? { state: "expired" } : { ...output || { state: job.state }, qrFile, clipFile, shared: !!shareUrl, ...job.progress ? { progress: job.progress } : {}, ...chatReady() ? { chatReady: true } : {} }
  };
}
var scripts = (0, import_node_path.join)(__dirname, "scripts");
var cloud = process.env.RETROVISE_ENABLE_CLOUD === "1";
var server = new import_mcp.McpServer({ name: "retrovise", version: true ? "0.4.1" : "0.1.0" });
server.registerResource("retrovise-guide", "retrovise://guide", { mimeType: "text/plain" }, async (uri) => ({ contents: [{ uri: uri.href, text: "Run retrovise_check. " + (cloud ? "Use retrovise_create_world for a private photo review, preview GIF and optional QR photo. Only the user can approve generation or sharing. " : "") + "Open a local owner export ZIP with retrovise_photo_to_blender, or omit the filename for the private picker. " + pricing }] }));
var current;
var last;
var busy = false;
function error(e) {
  return e instanceof Problem ? e.message : e.code === "EADDRINUSE" ? "Another Retrovise review is open on port 43827. Finish it first." : "Operation failed. Keep the original file and check the existing request before trying again.";
}
async function run(input) {
  check(!busy, "An operation is starting.");
  busy = true;
  try {
    if (!cloud || input && fileKind(input) === "zip") await preflight();
    if (current && !["expired", "complete", "cancelled"].includes(current.status().state)) return { state: "already-open", review: current.url };
    current?.close();
    current = void 0;
    last = void 0;
    if (input && fileKind(input) === "zip") {
      last = await convert(await readInput(input), scripts);
      return last;
    }
    current = await portal({ photo: input ? await readInput(input) : null, cloud, scripts });
    return { state: "review", review: current.url, cloud, action: cloud ? "Give this private local link to the user. Only the user may sign in and approve steps in the browser." : "Give the local link privately to the user. Use Android for generation and select the exported ZIP in the local picker." };
  } finally {
    busy = false;
  }
}
var titles = {
  retrovise_check: "Check Retrovise setup",
  retrovise_photo_to_blender: "Review a photo or import an owner ZIP into Blender",
  retrovise_create_world: "Open a private Retrovise world review",
  retrovise_status: "Check Retrovise progress",
  retrovise_show_qr_photo: "Show one approved QR photo in this chat"
};
function details(name, readOnlyHint) {
  const title = titles[name];
  check(title, "Missing tool title.");
  return { title, annotations: { title, readOnlyHint, destructiveHint: false, openWorldHint: !readOnlyHint } };
}
function tool(name, description, inputSchema, readOnlyHint, func) {
  server.registerTool(name, { description, inputSchema: import_zod_classic.external_exports.object(inputSchema).strict(), ...details(name, readOnlyHint) }, async (args) => {
    try {
      return { content: [{ type: "text", text: JSON.stringify(await func(args)) }] };
    } catch (e) {
      return { isError: true, content: [{ type: "text", text: error(e) }] };
    }
  });
}
tool("retrovise_check", "Check local Blender compatibility, input folder, pricing model and cloud mode. No network or account lookup.", {}, true, async () => ({ blender: cloud ? await preflight().catch(() => null) : await preflight(), workspace, cloud, pricing, plan }));
tool("retrovise_photo_to_blender", "Prepare a photo for owner review or convert an eligible local Retrovise ZIP offline. Without a filename, use a private local file picker. No automatic upload or spend.", { file: import_zod_classic.external_exports.string().max(155).optional().describe("Optional filename directly inside the configured Retrovise folder.") }, false, ({ file }) => run(file));
if (cloud) tool("retrovise_create_world", "Open a private review to create a 3D world from a photo or reopen an owned world. No Android or Blender needed to create. Only the user signs in, uploads, spends a credit or shares a QR photo. Use retrovise_status for local output paths.", { file: import_zod_classic.external_exports.string().max(155).optional() }, false, ({ file }) => {
  if (file) check(fileKind(file) !== "zip", "Use retrovise_photo_to_blender for ZIP files.");
  return run(file);
});
tool("retrovise_status", "Read the current review or local conversion status. This does not advance or retry generation.", {}, true, () => current?.status() || last || { state: busy ? "starting" : "idle" });
if (cloud) server.registerTool("retrovise_show_qr_photo", {
  description: "Return one user-approved QR photo preview as an image in this conversation. Only after the user explicitly requests it and enables Show in Claude in their private review. This shares the image and access link with the AI client.",
  inputSchema: import_zod_classic.external_exports.object({}).strict(),
  ...details("retrovise_show_qr_photo", false)
}, async () => {
  try {
    check(current, "Open a Retrovise world first.");
    return { content: [{ type: "image", mimeType: "image/png", data: current.takeQr() }] };
  } catch (e) {
    return { isError: true, content: [{ type: "text", text: error(e) }] };
  }
});
async function main() {
  const [cmd, input] = process.argv.slice(2);
  if (cmd === "--check") {
    console.log(await preflight().catch((e) => {
      if (!cloud) throw e;
      return "Blender unavailable (optional)";
    }), workspace, { cloud });
    return;
  }
  if (cmd === "--review") {
    console.log(JSON.stringify(await run(input), null, 2));
    return;
  }
  check(!cmd, "Use --check or --review [filename].");
  const transport = new StdioServerTransport();
  await server.connect(transport);
  server.server.onclose = () => current?.close();
  process.stdin.once("end", () => current?.close());
}
main().catch((e) => {
  console.error(error(e));
  process.exitCode = 1;
});
