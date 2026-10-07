import { i as e, n as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as n,
  BPt as r,
  Qun as i,
  UPt as a,
  YPt as o,
  cdn as s,
  ldn as c,
  zPt as l,
} from "./app-shared-122c56612a72.js";
var u,
  d,
  f,
  p,
  m,
  h,
  g,
  _,
  v,
  y,
  b,
  x,
  ee,
  te,
  S,
  ne,
  C,
  re,
  ie,
  w,
  ae,
  T,
  oe,
  se,
  ce,
  le,
  ue,
  de,
  fe,
  pe,
  me,
  he,
  ge,
  E,
  D,
  _e,
  ve,
  ye,
  be,
  xe,
  Se,
  O,
  k,
  A,
  Ce,
  we,
  Te,
  j,
  M,
  Ee,
  De,
  Oe,
  ke,
  Ae,
  je,
  Me,
  Ne,
  Pe,
  Fe,
  N,
  Ie,
  Le,
  Re,
  ze,
  Be,
  Ve,
  He,
  Ue,
  We,
  P,
  Ge,
  F,
  Ke,
  qe,
  Je,
  Ye,
  Xe,
  Ze,
  Qe,
  $e,
  I,
  et,
  tt,
  L,
  nt,
  rt,
  it,
  at,
  ot,
  R,
  z,
  B,
  st,
  V,
  ct,
  lt,
  ut,
  dt,
  ft,
  pt,
  H,
  mt,
  ht,
  gt,
  U,
  _t,
  W,
  vt,
  yt,
  bt,
  xt,
  St,
  Ct,
  wt,
  Tt,
  Et,
  Dt,
  Ot,
  G,
  kt,
  At,
  jt,
  Mt,
  Nt,
  Pt,
  Ft,
  It,
  Lt,
  Rt,
  K,
  q,
  J,
  Y,
  X,
  zt,
  Bt,
  Vt,
  Z,
  Q,
  Ht,
  Ut,
  Wt,
  Gt,
  Kt,
  qt,
  Jt,
  Yt,
  Xt,
  Zt,
  Qt,
  $t,
  en,
  tn,
  nn,
  rn,
  an,
  on,
  sn;
function cn() {
  return (cn = t(() => {
    (n(),
      (u = Object.defineProperty),
      (d = Object.getOwnPropertyDescriptor),
      (f = Object.getOwnPropertyNames),
      (p = Object.prototype.hasOwnProperty),
      (m = ((t) =>
        typeof e < `u`
          ? e
          : typeof Proxy < `u`
            ? new Proxy(t, { get: (t, n) => (typeof e < `u` ? e : t)[n] })
            : t)(function (t) {
        if (typeof e < `u`) return e.apply(this, arguments);
        throw Error(`Dynamic require of "` + t + `" is not supported`);
      })),
      (h = (e, t) => () => (e && (t = e((e = 0))), t)),
      (g = (e, t) => {
        for (var n in t) u(e, n, { get: t[n], enumerable: !0 });
      }),
      (_ = (e, t, n, r) => {
        if ((t && typeof t == `object`) || typeof t == `function`)
          for (let i of f(t))
            !p.call(e, i) &&
              i !== n &&
              u(e, i, {
                get: () => t[i],
                enumerable: !(r = d(t, i)) || r.enumerable,
              });
        return e;
      }),
      (v = (e) => _(u({}, `__esModule`, { value: !0 }), e)),
      (S = h(() => {
        ((y = new Map()),
          (b = []),
          (x = (e, t, n) => {
            if (
              t &&
              typeof t.init == `function` &&
              typeof t.createInferenceSessionHandler == `function`
            ) {
              let r = y.get(e);
              if (r === void 0) y.set(e, { backend: t, priority: n });
              else {
                if (r.priority > n) return;
                if (r.priority === n && r.backend !== t)
                  throw Error(
                    `cannot register backend "${e}" using priority ${n}`,
                  );
              }
              if (n >= 0) {
                let t = b.indexOf(e);
                t !== -1 && b.splice(t, 1);
                for (let t = 0; t < b.length; t++)
                  if (y.get(b[t]).priority <= n) {
                    b.splice(t, 0, e);
                    return;
                  }
                b.push(e);
              }
              return;
            }
            throw TypeError(`not a valid backend`);
          }),
          (ee = async (e) => {
            let t = y.get(e);
            if (!t) return `backend not found.`;
            if (t.initialized) return t.backend;
            if (t.aborted) return t.error;
            {
              let n = !!t.initPromise;
              try {
                return (
                  n || (t.initPromise = t.backend.init(e)),
                  await t.initPromise,
                  (t.initialized = !0),
                  t.backend
                );
              } catch (e) {
                return (n || ((t.error = `${e}`), (t.aborted = !0)), t.error);
              } finally {
                delete t.initPromise;
              }
            }
          }),
          (te = async (e) => {
            let t = e.executionProviders || [],
              n = t.map((e) => (typeof e == `string` ? e : e.name)),
              r = n.length === 0 ? b : n,
              i,
              a = [],
              o = new Set();
            for (let e of r) {
              let t = await ee(e);
              typeof t == `string`
                ? a.push({ name: e, err: t })
                : ((i ||= t), i === t && o.add(e));
            }
            if (!i)
              throw Error(
                `no available backend found. ERR: ${a.map((e) => `[${e.name}] ${e.err}`).join(`, `)}`,
              );
            for (let { name: e, err: t } of a)
              n.includes(e) &&
                console.warn(
                  `removing requested execution provider "${e}" from session options because it is not available: ${t}`,
                );
            let s = t.filter((e) => o.has(typeof e == `string` ? e : e.name));
            return [
              i,
              new Proxy(e, {
                get: (e, t) =>
                  t === `executionProviders` ? s : Reflect.get(e, t),
              }),
            ];
          }));
      })),
      (ne = h(() => {
        S();
      })),
      (re = h(() => {
        C = `1.22.0`;
      })),
      (ae = h(() => {
        (re(),
          (ie = `warning`),
          (w = {
            wasm: {},
            webgl: {},
            webgpu: {},
            versions: { common: C },
            set logLevel(e) {
              if (e !== void 0) {
                if (
                  typeof e != `string` ||
                  [`verbose`, `info`, `warning`, `error`, `fatal`].indexOf(
                    e,
                  ) === -1
                )
                  throw Error(`Unsupported logging level: ${e}`);
                ie = e;
              }
            },
            get logLevel() {
              return ie;
            },
          }),
          Object.defineProperty(w, "logLevel", { enumerable: !0 }));
      })),
      (oe = h(() => {
        (ae(), (T = w));
      })),
      (le = h(() => {
        ((se = (e, t) => {
          let n =
            typeof document < `u`
              ? document.createElement(`canvas`)
              : new OffscreenCanvas(1, 1);
          ((n.width = e.dims[3]), (n.height = e.dims[2]));
          let r = n.getContext(`2d`);
          if (r != null) {
            let i, a;
            t?.tensorLayout !== void 0 && t.tensorLayout === `NHWC`
              ? ((i = e.dims[2]), (a = e.dims[3]))
              : ((i = e.dims[3]), (a = e.dims[2]));
            let o = t?.format === void 0 ? `RGB` : t.format,
              s = t?.norm,
              c,
              l;
            (s === void 0 || s.mean === void 0
              ? (c = [255, 255, 255, 255])
              : typeof s.mean == `number`
                ? (c = [s.mean, s.mean, s.mean, s.mean])
                : ((c = [s.mean[0], s.mean[1], s.mean[2], 0]),
                  s.mean[3] !== void 0 && (c[3] = s.mean[3])),
              s === void 0 || s.bias === void 0
                ? (l = [0, 0, 0, 0])
                : typeof s.bias == `number`
                  ? (l = [s.bias, s.bias, s.bias, s.bias])
                  : ((l = [s.bias[0], s.bias[1], s.bias[2], 0]),
                    s.bias[3] !== void 0 && (l[3] = s.bias[3])));
            let u = a * i,
              d = 0,
              f = u,
              p = u * 2,
              m = -1;
            o === `RGBA`
              ? ((d = 0), (f = u), (p = u * 2), (m = u * 3))
              : o === `RGB`
                ? ((d = 0), (f = u), (p = u * 2))
                : o === `RBG` && ((d = 0), (p = u), (f = u * 2));
            for (let t = 0; t < a; t++)
              for (let n = 0; n < i; n++) {
                let i = (e.data[d++] - l[0]) * c[0],
                  a = (e.data[f++] - l[1]) * c[1],
                  o = (e.data[p++] - l[2]) * c[2],
                  s = m === -1 ? 255 : (e.data[m++] - l[3]) * c[3];
                ((r.fillStyle =
                  `rgba(` + i + `,` + a + `,` + o + `,` + s + `)`),
                  r.fillRect(n, t, 1, 1));
              }
            if (`toDataURL` in n) return n.toDataURL();
            throw Error(`toDataURL is not supported`);
          }
          throw Error(`Can not access image data`);
        }),
          (ce = (e, t) => {
            let n =
                typeof document < `u`
                  ? document.createElement(`canvas`).getContext(`2d`)
                  : new OffscreenCanvas(1, 1).getContext(`2d`),
              r;
            if (n != null) {
              let i, a, o;
              t?.tensorLayout !== void 0 && t.tensorLayout === `NHWC`
                ? ((i = e.dims[2]), (a = e.dims[1]), (o = e.dims[3]))
                : ((i = e.dims[3]), (a = e.dims[2]), (o = e.dims[1]));
              let s = t !== void 0 && t.format !== void 0 ? t.format : `RGB`,
                c = t?.norm,
                l,
                u;
              (c === void 0 || c.mean === void 0
                ? (l = [255, 255, 255, 255])
                : typeof c.mean == `number`
                  ? (l = [c.mean, c.mean, c.mean, c.mean])
                  : ((l = [c.mean[0], c.mean[1], c.mean[2], 255]),
                    c.mean[3] !== void 0 && (l[3] = c.mean[3])),
                c === void 0 || c.bias === void 0
                  ? (u = [0, 0, 0, 0])
                  : typeof c.bias == `number`
                    ? (u = [c.bias, c.bias, c.bias, c.bias])
                    : ((u = [c.bias[0], c.bias[1], c.bias[2], 0]),
                      c.bias[3] !== void 0 && (u[3] = c.bias[3])));
              let d = a * i;
              if (
                t !== void 0 &&
                ((t.format !== void 0 && o === 4 && t.format !== `RGBA`) ||
                  (o === 3 && t.format !== `RGB` && t.format !== `BGR`))
              )
                throw Error(`Tensor format doesn't match input tensor dims`);
              let f = 0,
                p = 1,
                m = 2,
                h = 3,
                g = 0,
                _ = d,
                v = d * 2,
                y = -1;
              (s === `RGBA`
                ? ((g = 0), (_ = d), (v = d * 2), (y = d * 3))
                : s === `RGB`
                  ? ((g = 0), (_ = d), (v = d * 2))
                  : s === `RBG` && ((g = 0), (v = d), (_ = d * 2)),
                (r = n.createImageData(i, a)));
              for (let t = 0; t < a * i; f += 4, p += 4, m += 4, h += 4, t++)
                ((r.data[f] = (e.data[g++] - u[0]) * l[0]),
                  (r.data[p] = (e.data[_++] - u[1]) * l[1]),
                  (r.data[m] = (e.data[v++] - u[2]) * l[2]),
                  (r.data[h] = y === -1 ? 255 : (e.data[y++] - u[3]) * l[3]));
            } else throw Error(`Can not access image data`);
            return r;
          }));
      })),
      (ge = h(() => {
        (k(),
          (ue = (e, t) => {
            if (e === void 0) throw Error(`Image buffer must be defined`);
            if (t.height === void 0 || t.width === void 0)
              throw Error(`Image height and width must be defined`);
            if (t.tensorLayout === `NHWC`)
              throw Error(`NHWC Tensor layout is not supported yet`);
            let { height: n, width: r } = t,
              i = t.norm ?? { mean: 255, bias: 0 },
              a,
              o;
            ((a =
              typeof i.mean == `number`
                ? [i.mean, i.mean, i.mean, i.mean]
                : [i.mean[0], i.mean[1], i.mean[2], i.mean[3] ?? 255]),
              (o =
                typeof i.bias == `number`
                  ? [i.bias, i.bias, i.bias, i.bias]
                  : [i.bias[0], i.bias[1], i.bias[2], i.bias[3] ?? 0]));
            let s = t.format === void 0 ? `RGBA` : t.format,
              c =
                t.tensorFormat !== void 0 && t.tensorFormat !== void 0
                  ? t.tensorFormat
                  : `RGB`,
              l = n * r,
              u =
                c === `RGBA`
                  ? new Float32Array(l * 4)
                  : new Float32Array(l * 3),
              d = 4,
              f = 0,
              p = 1,
              m = 2,
              h = 3,
              g = 0,
              _ = l,
              v = l * 2,
              y = -1;
            (s === `RGB` && ((d = 3), (f = 0), (p = 1), (m = 2), (h = -1)),
              c === `RGBA`
                ? (y = l * 3)
                : c === `RBG`
                  ? ((g = 0), (v = l), (_ = l * 2))
                  : c === `BGR` && ((v = 0), (_ = l), (g = l * 2)));
            for (let t = 0; t < l; t++, f += d, m += d, p += d, h += d)
              ((u[g++] = (e[f] + o[0]) / a[0]),
                (u[_++] = (e[p] + o[1]) / a[1]),
                (u[v++] = (e[m] + o[2]) / a[2]),
                y !== -1 && h !== -1 && (u[y++] = (e[h] + o[3]) / a[3]));
            return c === `RGBA`
              ? new O(`float32`, u, [1, 4, n, r])
              : new O(`float32`, u, [1, 3, n, r]);
          }),
          (de = async (e, t) => {
            let n =
                typeof HTMLImageElement < `u` && e instanceof HTMLImageElement,
              r = typeof ImageData < `u` && e instanceof ImageData,
              i = typeof ImageBitmap < `u` && e instanceof ImageBitmap,
              a = typeof e == `string`,
              o,
              s = t ?? {},
              c = () => {
                if (typeof document < `u`)
                  return document.createElement(`canvas`);
                if (typeof OffscreenCanvas < `u`)
                  return new OffscreenCanvas(1, 1);
                throw Error(`Canvas is not supported`);
              },
              l = (e) =>
                (typeof HTMLCanvasElement < `u` &&
                  e instanceof HTMLCanvasElement) ||
                e instanceof OffscreenCanvas
                  ? e.getContext(`2d`)
                  : null;
            if (n) {
              let n = c();
              ((n.width = e.width), (n.height = e.height));
              let r = l(n);
              if (r != null) {
                let n = e.height,
                  i = e.width;
                if (
                  (t !== void 0 &&
                    t.resizedHeight !== void 0 &&
                    t.resizedWidth !== void 0 &&
                    ((n = t.resizedHeight), (i = t.resizedWidth)),
                  t !== void 0)
                ) {
                  if (((s = t), t.tensorFormat !== void 0))
                    throw Error(
                      `Image input config format must be RGBA for HTMLImageElement`,
                    );
                  ((s.tensorFormat = `RGBA`), (s.height = n), (s.width = i));
                } else
                  ((s.tensorFormat = `RGBA`), (s.height = n), (s.width = i));
                (r.drawImage(e, 0, 0), (o = r.getImageData(0, 0, i, n).data));
              } else throw Error(`Can not access image data`);
            } else if (r) {
              let n, r;
              if (
                (t !== void 0 &&
                t.resizedWidth !== void 0 &&
                t.resizedHeight !== void 0
                  ? ((n = t.resizedHeight), (r = t.resizedWidth))
                  : ((n = e.height), (r = e.width)),
                t !== void 0 && (s = t),
                (s.format = `RGBA`),
                (s.height = n),
                (s.width = r),
                t !== void 0)
              ) {
                let t = c();
                ((t.width = r), (t.height = n));
                let i = l(t);
                if (i != null)
                  (i.putImageData(e, 0, 0),
                    (o = i.getImageData(0, 0, r, n).data));
                else throw Error(`Can not access image data`);
              } else o = e.data;
            } else if (i) {
              if (t === void 0)
                throw Error(
                  `Please provide image config with format for Imagebitmap`,
                );
              let n = c();
              ((n.width = e.width), (n.height = e.height));
              let r = l(n);
              if (r != null) {
                let t = e.height,
                  n = e.width;
                return (
                  r.drawImage(e, 0, 0, n, t),
                  (o = r.getImageData(0, 0, n, t).data),
                  (s.height = t),
                  (s.width = n),
                  ue(o, s)
                );
              }
              throw Error(`Can not access image data`);
            } else {
              if (a)
                return new Promise((t, n) => {
                  let r = c(),
                    i = l(r);
                  if (!e || !i) return n();
                  let a = new Image();
                  ((a.crossOrigin = `Anonymous`),
                    (a.src = e),
                    (a.onload = () => {
                      ((r.width = a.width),
                        (r.height = a.height),
                        i.drawImage(a, 0, 0, r.width, r.height));
                      let e = i.getImageData(0, 0, r.width, r.height);
                      ((s.height = r.height),
                        (s.width = r.width),
                        t(ue(e.data, s)));
                    }));
                });
              throw Error(
                `Input data provided is not supported - aborted tensor creation`,
              );
            }
            if (o !== void 0) return ue(o, s);
            throw Error(
              `Input data provided is not supported - aborted tensor creation`,
            );
          }),
          (fe = (e, t) => {
            let { width: n, height: r, download: i, dispose: a } = t;
            return new O({
              location: `texture`,
              type: `float32`,
              texture: e,
              dims: [1, r, n, 4],
              download: i,
              dispose: a,
            });
          }),
          (pe = (e, t) => {
            let { dataType: n, dims: r, download: i, dispose: a } = t;
            return new O({
              location: `gpu-buffer`,
              type: n ?? `float32`,
              gpuBuffer: e,
              dims: r,
              download: i,
              dispose: a,
            });
          }),
          (me = (e, t) => {
            let { dataType: n, dims: r, download: i, dispose: a } = t;
            return new O({
              location: `ml-tensor`,
              type: n ?? `float32`,
              mlTensor: e,
              dims: r,
              download: i,
              dispose: a,
            });
          }),
          (he = (e, t, n) =>
            new O({
              location: `cpu-pinned`,
              type: e,
              data: t,
              dims: n ?? [t.length],
            })));
      })),
      (ye = h(() => {
        ((E = new Map([
          [`float32`, Float32Array],
          [`uint8`, Uint8Array],
          [`int8`, Int8Array],
          [`uint16`, Uint16Array],
          [`int16`, Int16Array],
          [`int32`, Int32Array],
          [`bool`, Uint8Array],
          [`float64`, Float64Array],
          [`uint32`, Uint32Array],
          [`int4`, Uint8Array],
          [`uint4`, Uint8Array],
        ])),
          (D = new Map([
            [Float32Array, `float32`],
            [Uint8Array, `uint8`],
            [Int8Array, `int8`],
            [Uint16Array, `uint16`],
            [Int16Array, `int16`],
            [Int32Array, `int32`],
            [Float64Array, `float64`],
            [Uint32Array, `uint32`],
          ])),
          (_e = !1),
          (ve = () => {
            if (!_e) {
              _e = !0;
              let e = typeof BigInt64Array < `u` && BigInt64Array.from,
                t = typeof BigUint64Array < `u` && BigUint64Array.from,
                n = globalThis.Float16Array,
                r = typeof n < `u` && n.from;
              (e &&
                (E.set(`int64`, BigInt64Array), D.set(BigInt64Array, `int64`)),
                t &&
                  (E.set(`uint64`, BigUint64Array),
                  D.set(BigUint64Array, `uint64`)),
                r
                  ? (E.set(`float16`, n), D.set(n, `float16`))
                  : E.set(`float16`, Uint16Array));
            }
          }));
      })),
      (Se = h(() => {
        (k(),
          (be = (e) => {
            let t = 1;
            for (let n = 0; n < e.length; n++) {
              let r = e[n];
              if (typeof r != `number` || !Number.isSafeInteger(r))
                throw TypeError(`dims[${n}] must be an integer, got: ${r}`);
              if (r < 0)
                throw RangeError(
                  `dims[${n}] must be a non-negative integer, got: ${r}`,
                );
              t *= r;
            }
            return t;
          }),
          (xe = (e, t) => {
            switch (e.location) {
              case `cpu`:
                return new O(e.type, e.data, t);
              case `cpu-pinned`:
                return new O({
                  location: `cpu-pinned`,
                  data: e.data,
                  type: e.type,
                  dims: t,
                });
              case `texture`:
                return new O({
                  location: `texture`,
                  texture: e.texture,
                  type: e.type,
                  dims: t,
                });
              case `gpu-buffer`:
                return new O({
                  location: `gpu-buffer`,
                  gpuBuffer: e.gpuBuffer,
                  type: e.type,
                  dims: t,
                });
              case `ml-tensor`:
                return new O({
                  location: `ml-tensor`,
                  mlTensor: e.mlTensor,
                  type: e.type,
                  dims: t,
                });
              default:
                throw Error(
                  `tensorReshape: tensor location ${e.location} is not supported`,
                );
            }
          }));
      })),
      (k = h(() => {
        (le(),
          ge(),
          ye(),
          Se(),
          (O = class {
            constructor(e, t, n) {
              ve();
              let r, i;
              if (typeof e == `object` && `location` in e)
                switch (
                  ((this.dataLocation = e.location),
                  (r = e.type),
                  (i = e.dims),
                  e.location)
                ) {
                  case `cpu-pinned`: {
                    let t = E.get(r);
                    if (!t)
                      throw TypeError(
                        `unsupported type "${r}" to create tensor from pinned buffer`,
                      );
                    if (!(e.data instanceof t))
                      throw TypeError(`buffer should be of type ${t.name}`);
                    this.cpuData = e.data;
                    break;
                  }
                  case `texture`:
                    if (r !== `float32`)
                      throw TypeError(
                        `unsupported type "${r}" to create tensor from texture`,
                      );
                    ((this.gpuTextureData = e.texture),
                      (this.downloader = e.download),
                      (this.disposer = e.dispose));
                    break;
                  case `gpu-buffer`:
                    if (
                      r !== `float32` &&
                      r !== `float16` &&
                      r !== `int32` &&
                      r !== `int64` &&
                      r !== `uint32` &&
                      r !== `uint8` &&
                      r !== `bool` &&
                      r !== `uint4` &&
                      r !== `int4`
                    )
                      throw TypeError(
                        `unsupported type "${r}" to create tensor from gpu buffer`,
                      );
                    ((this.gpuBufferData = e.gpuBuffer),
                      (this.downloader = e.download),
                      (this.disposer = e.dispose));
                    break;
                  case `ml-tensor`:
                    if (
                      r !== `float32` &&
                      r !== `float16` &&
                      r !== `int32` &&
                      r !== `int64` &&
                      r !== `uint32` &&
                      r !== `uint64` &&
                      r !== `int8` &&
                      r !== `uint8` &&
                      r !== `bool` &&
                      r !== `uint4` &&
                      r !== `int4`
                    )
                      throw TypeError(
                        `unsupported type "${r}" to create tensor from MLTensor`,
                      );
                    ((this.mlTensorData = e.mlTensor),
                      (this.downloader = e.download),
                      (this.disposer = e.dispose));
                    break;
                  default:
                    throw Error(
                      `Tensor constructor: unsupported location '${this.dataLocation}'`,
                    );
                }
              else {
                let a, o;
                if (typeof e == `string`) {
                  if (((r = e), (o = n), e === `string`)) {
                    if (!Array.isArray(t))
                      throw TypeError(
                        `A string tensor's data must be a string array.`,
                      );
                    a = t;
                  } else {
                    let n = E.get(e);
                    if (n === void 0)
                      throw TypeError(`Unsupported tensor type: ${e}.`);
                    if (Array.isArray(t)) {
                      if (
                        (e === `float16` && n === Uint16Array) ||
                        e === `uint4` ||
                        e === `int4`
                      )
                        throw TypeError(
                          `Creating a ${e} tensor from number array is not supported. Please use ${n.name} as data.`,
                        );
                      a =
                        e === `uint64` || e === `int64`
                          ? n.from(t, BigInt)
                          : n.from(t);
                    } else if (t instanceof n) a = t;
                    else if (t instanceof Uint8ClampedArray) {
                      if (e === `uint8`) a = Uint8Array.from(t);
                      else
                        throw TypeError(
                          `A Uint8ClampedArray tensor's data must be type of uint8`,
                        );
                    } else if (
                      e === `float16` &&
                      t instanceof Uint16Array &&
                      n !== Uint16Array
                    )
                      a = new globalThis.Float16Array(
                        t.buffer,
                        t.byteOffset,
                        t.length,
                      );
                    else
                      throw TypeError(
                        `A ${r} tensor's data must be type of ${n}`,
                      );
                  }
                } else if (((o = t), Array.isArray(e))) {
                  if (e.length === 0)
                    throw TypeError(
                      `Tensor type cannot be inferred from an empty array.`,
                    );
                  let t = typeof e[0];
                  if (t === `string`) ((r = `string`), (a = e));
                  else if (t === `boolean`)
                    ((r = `bool`), (a = Uint8Array.from(e)));
                  else
                    throw TypeError(
                      `Invalid element type of data array: ${t}.`,
                    );
                } else if (e instanceof Uint8ClampedArray)
                  ((r = `uint8`), (a = Uint8Array.from(e)));
                else {
                  let t = D.get(e.constructor);
                  if (t === void 0)
                    throw TypeError(
                      `Unsupported type for tensor data: ${e.constructor}.`,
                    );
                  ((r = t), (a = e));
                }
                if (o === void 0) o = [a.length];
                else if (!Array.isArray(o))
                  throw TypeError(`A tensor's dims must be a number array`);
                ((i = o), (this.cpuData = a), (this.dataLocation = `cpu`));
              }
              let a = be(i);
              if (
                this.cpuData &&
                a !== this.cpuData.length &&
                ((r !== `uint4` && r !== `int4`) ||
                  Math.ceil(a / 2) !== this.cpuData.length)
              )
                throw Error(
                  `Tensor's size(${a}) does not match data length(${this.cpuData.length}).`,
                );
              ((this.type = r), (this.dims = i), (this.size = a));
            }
            static async fromImage(e, t) {
              return de(e, t);
            }
            static fromTexture(e, t) {
              return fe(e, t);
            }
            static fromGpuBuffer(e, t) {
              return pe(e, t);
            }
            static fromMLTensor(e, t) {
              return me(e, t);
            }
            static fromPinnedBuffer(e, t, n) {
              return he(e, t, n);
            }
            toDataURL(e) {
              return se(this, e);
            }
            toImageData(e) {
              return ce(this, e);
            }
            get data() {
              if ((this.ensureValid(), !this.cpuData))
                throw Error(
                  "The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.",
                );
              return this.cpuData;
            }
            get location() {
              return this.dataLocation;
            }
            get texture() {
              if ((this.ensureValid(), !this.gpuTextureData))
                throw Error(`The data is not stored as a WebGL texture.`);
              return this.gpuTextureData;
            }
            get gpuBuffer() {
              if ((this.ensureValid(), !this.gpuBufferData))
                throw Error(`The data is not stored as a WebGPU buffer.`);
              return this.gpuBufferData;
            }
            get mlTensor() {
              if ((this.ensureValid(), !this.mlTensorData))
                throw Error(`The data is not stored as a WebNN MLTensor.`);
              return this.mlTensorData;
            }
            async getData(e) {
              switch ((this.ensureValid(), this.dataLocation)) {
                case `cpu`:
                case `cpu-pinned`:
                  return this.data;
                case `texture`:
                case `gpu-buffer`:
                case `ml-tensor`:
                  if (!this.downloader)
                    throw Error(
                      `The current tensor is not created with a specified data downloader.`,
                    );
                  if (this.isDownloading)
                    throw Error(`The current tensor is being downloaded.`);
                  try {
                    this.isDownloading = !0;
                    let t = await this.downloader();
                    return (
                      (this.downloader = void 0),
                      (this.dataLocation = `cpu`),
                      (this.cpuData = t),
                      e &&
                        this.disposer &&
                        (this.disposer(), (this.disposer = void 0)),
                      t
                    );
                  } finally {
                    this.isDownloading = !1;
                  }
                default:
                  throw Error(
                    `cannot get data from location: ${this.dataLocation}`,
                  );
              }
            }
            dispose() {
              if (this.isDownloading)
                throw Error(`The current tensor is being downloaded.`);
              ((this.disposer &&= (this.disposer(), void 0)),
                (this.cpuData = void 0),
                (this.gpuTextureData = void 0),
                (this.gpuBufferData = void 0),
                (this.mlTensorData = void 0),
                (this.downloader = void 0),
                (this.isDownloading = void 0),
                (this.dataLocation = `none`));
            }
            ensureValid() {
              if (this.dataLocation === `none`)
                throw Error(`The tensor is disposed.`);
            }
            reshape(e) {
              if ((this.ensureValid(), this.downloader || this.disposer))
                throw Error(`Cannot reshape a tensor that owns GPU resource.`);
              return xe(this, e);
            }
          }));
      })),
      (Ce = h(() => {
        (k(), (A = O));
      })),
      (Ee = h(() => {
        (ae(),
          (we = (e, t) => {
            (typeof w.trace > `u` ? !w.wasm.trace : !w.trace) ||
              console.timeStamp(`${e}::ORT::${t}`);
          }),
          (Te = (e, t) => {
            let n = Error().stack?.split(/\r\n|\r|\n/g) || [],
              r = !1;
            for (let i = 0; i < n.length; i++) {
              if (r && !n[i].includes(`TRACE_FUNC`)) {
                let r = `FUNC_${e}::${n[i].trim().split(` `)[1]}`;
                (t && (r += `::${t}`), we(`CPU`, r));
                return;
              }
              n[i].includes(`TRACE_FUNC`) && (r = !0);
            }
          }),
          (j = (e) => {
            (typeof w.trace > `u` ? !w.wasm.trace : !w.trace) || Te(`BEGIN`, e);
          }),
          (M = (e) => {
            (typeof w.trace > `u` ? !w.wasm.trace : !w.trace) || Te(`END`, e);
          }));
      })),
      (Oe = h(() => {
        (S(),
          Ce(),
          Ee(),
          (De = class e {
            constructor(e) {
              this.handler = e;
            }
            async run(e, t, n) {
              j();
              let r = {},
                i = {};
              if (
                typeof e != `object` ||
                !e ||
                e instanceof A ||
                Array.isArray(e)
              )
                throw TypeError(
                  `'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.`,
                );
              let a = !0;
              if (typeof t == `object`) {
                if (t === null)
                  throw TypeError(`Unexpected argument[1]: cannot be null.`);
                if (t instanceof A)
                  throw TypeError(`'fetches' cannot be a Tensor`);
                if (Array.isArray(t)) {
                  if (t.length === 0)
                    throw TypeError(`'fetches' cannot be an empty array.`);
                  a = !1;
                  for (let e of t) {
                    if (typeof e != `string`)
                      throw TypeError(
                        `'fetches' must be a string array or an object.`,
                      );
                    if (this.outputNames.indexOf(e) === -1)
                      throw RangeError(
                        `'fetches' contains invalid output name: ${e}.`,
                      );
                    r[e] = null;
                  }
                  if (typeof n == `object` && n) i = n;
                  else if (typeof n < `u`)
                    throw TypeError(`'options' must be an object.`);
                } else {
                  let e = !1,
                    o = Object.getOwnPropertyNames(t);
                  for (let n of this.outputNames)
                    if (o.indexOf(n) !== -1) {
                      let i = t[n];
                      (i === null || i instanceof A) &&
                        ((e = !0), (a = !1), (r[n] = i));
                    }
                  if (e) {
                    if (typeof n == `object` && n) i = n;
                    else if (typeof n < `u`)
                      throw TypeError(`'options' must be an object.`);
                  } else i = t;
                }
              } else if (typeof t < `u`)
                throw TypeError(
                  `Unexpected argument[1]: must be 'fetches' or 'options'.`,
                );
              for (let t of this.inputNames)
                if (typeof e[t] > `u`)
                  throw Error(`input '${t}' is missing in 'feeds'.`);
              if (a) for (let e of this.outputNames) r[e] = null;
              let o = await this.handler.run(e, r, i),
                s = {};
              for (let e in o)
                if (Object.hasOwnProperty.call(o, e)) {
                  let t = o[e];
                  s[e] = t instanceof A ? t : new A(t.type, t.data, t.dims);
                }
              return (M(), s);
            }
            async release() {
              return this.handler.dispose();
            }
            static async create(t, n, r, i) {
              j();
              let a,
                o = {};
              if (typeof t == `string`) {
                if (((a = t), typeof n == `object` && n)) o = n;
                else if (typeof n < `u`)
                  throw TypeError(`'options' must be an object.`);
              } else if (t instanceof Uint8Array) {
                if (((a = t), typeof n == `object` && n)) o = n;
                else if (typeof n < `u`)
                  throw TypeError(`'options' must be an object.`);
              } else if (
                t instanceof ArrayBuffer ||
                (typeof SharedArrayBuffer < `u` &&
                  t instanceof SharedArrayBuffer)
              ) {
                let e = t,
                  s = 0,
                  c = t.byteLength;
                if (typeof n == `object` && n) o = n;
                else if (typeof n == `number`) {
                  if (((s = n), !Number.isSafeInteger(s)))
                    throw RangeError(`'byteOffset' must be an integer.`);
                  if (s < 0 || s >= e.byteLength)
                    throw RangeError(
                      `'byteOffset' is out of range [0, ${e.byteLength}).`,
                    );
                  if (((c = t.byteLength - s), typeof r == `number`)) {
                    if (((c = r), !Number.isSafeInteger(c)))
                      throw RangeError(`'byteLength' must be an integer.`);
                    if (c <= 0 || s + c > e.byteLength)
                      throw RangeError(
                        `'byteLength' is out of range (0, ${e.byteLength - s}].`,
                      );
                    if (typeof i == `object` && i) o = i;
                    else if (typeof i < `u`)
                      throw TypeError(`'options' must be an object.`);
                  } else if (typeof r < `u`)
                    throw TypeError(`'byteLength' must be a number.`);
                } else if (typeof n < `u`)
                  throw TypeError(`'options' must be an object.`);
                a = new Uint8Array(e, s, c);
              } else
                throw TypeError(
                  `Unexpected argument[0]: must be 'path' or 'buffer'.`,
                );
              let [s, c] = await te(o),
                l = await s.createInferenceSessionHandler(a, c);
              return (M(), new e(l));
            }
            startProfiling() {
              this.handler.startProfiling();
            }
            endProfiling() {
              this.handler.endProfiling();
            }
            get inputNames() {
              return this.handler.inputNames;
            }
            get outputNames() {
              return this.handler.outputNames;
            }
            get inputMetadata() {
              return this.handler.inputMetadata;
            }
            get outputMetadata() {
              return this.handler.outputMetadata;
            }
          }));
      })),
      (Ae = h(() => {
        (Oe(), (ke = De));
      })),
      (je = h(() => {})),
      (Me = h(() => {})),
      (Ne = h(() => {})),
      (Pe = h(() => {})),
      (Fe = {}),
      g(Fe, {
        InferenceSession: () => ke,
        TRACE: () => we,
        TRACE_FUNC_BEGIN: () => j,
        TRACE_FUNC_END: () => M,
        Tensor: () => A,
        env: () => T,
        registerBackend: () => x,
      }),
      (N = h(() => {
        (ne(), oe(), Ae(), Ce(), je(), Me(), Ee(), Ne(), Pe());
      })),
      (Ie = h(() => {})),
      (Le = {}),
      g(Le, { default: () => Be }),
      (Ve = h(() => {
        (Rt(),
          z(),
          I(),
          (Re = `ort-wasm-proxy-worker`),
          (ze = globalThis.self?.name === Re),
          ze &&
            (self.onmessage = (e) => {
              let { type: t, in: n } = e.data;
              try {
                switch (t) {
                  case `init-wasm`:
                    ot(n.wasm).then(
                      () => {
                        Dt(n).then(
                          () => {
                            postMessage({ type: t });
                          },
                          (e) => {
                            postMessage({ type: t, err: e });
                          },
                        );
                      },
                      (e) => {
                        postMessage({ type: t, err: e });
                      },
                    );
                    break;
                  case `init-ep`: {
                    let { epName: e, env: r } = n;
                    Ot(r, e).then(
                      () => {
                        postMessage({ type: t });
                      },
                      (e) => {
                        postMessage({ type: t, err: e });
                      },
                    );
                    break;
                  }
                  case `copy-from`: {
                    let { buffer: e } = n,
                      r = jt(e);
                    postMessage({ type: t, out: r });
                    break;
                  }
                  case `create`: {
                    let { model: e, options: r } = n;
                    Mt(e, r).then(
                      (e) => {
                        postMessage({ type: t, out: e });
                      },
                      (e) => {
                        postMessage({ type: t, err: e });
                      },
                    );
                    break;
                  }
                  case `release`:
                    (Nt(n), postMessage({ type: t }));
                    break;
                  case `run`: {
                    let {
                      sessionId: e,
                      inputIndices: r,
                      inputs: i,
                      outputIndices: a,
                      options: o,
                    } = n;
                    Ft(e, r, i, a, Array(a.length).fill(null), o).then(
                      (e) => {
                        e.some((e) => e[3] !== `cpu`)
                          ? postMessage({
                              type: t,
                              err: `Proxy does not support non-cpu tensor location.`,
                            })
                          : postMessage({ type: t, out: e }, Lt([...i, ...e]));
                      },
                      (e) => {
                        postMessage({ type: t, err: e });
                      },
                    );
                    break;
                  }
                  case `end-profiling`:
                    (It(n), postMessage({ type: t }));
                }
              } catch (e) {
                postMessage({ type: t, err: e });
              }
            }),
          (Be = ze
            ? null
            : (e) => new Worker(e ?? P, { type: `module`, name: Re })));
      })),
      (I = h(() => {
        (Ie(),
          (He = typeof location > `u` ? void 0 : location.origin),
          (Ue = import.meta.url > `file:` && import.meta.url < `file;`),
          (We = () =>
            Ue
              ? new URL(
                  new URL(`ort.wasm.bundle.min.mjs`, import.meta.url).href,
                  He,
                ).href
              : import.meta.url),
          (P = We()),
          (Ge = () => {
            if (P && !P.startsWith(`blob:`))
              return P.substring(0, P.lastIndexOf(`/`) + 1);
          }),
          (F = (e, t) => {
            try {
              let n = t ?? P;
              return (n ? new URL(e, n) : new URL(e)).origin === He;
            } catch {
              return !1;
            }
          }),
          (Ke = (e, t) => {
            let n = t ?? P;
            try {
              return (n ? new URL(e, n) : new URL(e)).href;
            } catch {
              return;
            }
          }),
          (qe = (e, t) => `${t ?? `./`}${e}`),
          (Je = async (e) => {
            let t = await (
              await fetch(e, { credentials: `same-origin` })
            ).blob();
            return URL.createObjectURL(t);
          }),
          (Ye = async (e) =>
            (
              await i(
                async () => {
                  let { default: t } = await import(e);
                  return { default: t };
                },
                [],
                import.meta.url,
              )
            ).default),
          (Xe = (Ve(), v(Le)).default),
          (Ze = async () => {
            if (!P)
              throw Error(
                `Failed to load proxy worker: cannot determine the script source URL.`,
              );
            if (F(P)) return [void 0, Xe()];
            let e = await Je(P);
            return [e, Xe(e)];
          }),
          (Qe = void 0),
          ($e = async (e, t, n) => {
            if (!e && !t && Qe && P && F(P)) return [void 0, Qe];
            {
              let r = `ort-wasm-simd-threaded.mjs`,
                i = e ?? Ke(r, t),
                a = n && i && !F(i, t),
                o = a ? await Je(i) : (i ?? qe(r, t));
              return [a ? o : void 0, await Ye(o)];
            }
          }));
      })),
      (z = h(() => {
        (I(),
          (tt = !1),
          (L = !1),
          (nt = !1),
          (rt = () => {
            if (typeof SharedArrayBuffer > `u`) return !1;
            try {
              return (
                typeof MessageChannel < `u` &&
                  new MessageChannel().port1.postMessage(
                    new SharedArrayBuffer(1),
                  ),
                WebAssembly.validate(
                  new Uint8Array([
                    0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0,
                    5, 4, 1, 3, 1, 1, 10, 11, 1, 9, 0, 65, 0, 254, 16, 2, 0, 26,
                    11,
                  ]),
                )
              );
            } catch {
              return !1;
            }
          }),
          (it = () => {
            try {
              return WebAssembly.validate(
                new Uint8Array([
                  0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0,
                  10, 30, 1, 28, 0, 65, 0, 253, 15, 253, 12, 0, 0, 0, 0, 0, 0,
                  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 253, 186, 1, 26, 11,
                ]),
              );
            } catch {
              return !1;
            }
          }),
          (at = () => {
            try {
              return WebAssembly.validate(
                new Uint8Array([
                  0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1,
                  0, 10, 19, 1, 17, 0, 65, 1, 253, 15, 65, 2, 253, 15, 65, 3,
                  253, 15, 253, 147, 2, 11,
                ]),
              );
            } catch {
              return !1;
            }
          }),
          (ot = async (e) => {
            if (tt) return Promise.resolve();
            if (L)
              throw Error(
                `multiple calls to 'initializeWebAssembly()' detected.`,
              );
            if (nt)
              throw Error(`previous call to 'initializeWebAssembly()' failed.`);
            L = !0;
            let t = e.initTimeout,
              n = e.numThreads;
            if (e.simd !== !1) {
              if (e.simd === `relaxed`) {
                if (!at())
                  throw Error(
                    `Relaxed WebAssembly SIMD is not supported in the current environment.`,
                  );
              } else if (!it())
                throw Error(
                  `WebAssembly SIMD is not supported in the current environment.`,
                );
            }
            let r = rt();
            n > 1 &&
              !r &&
              (typeof self < `u` &&
                !self.crossOriginIsolated &&
                console.warn(
                  `env.wasm.numThreads is set to ` +
                    n +
                    `, but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info.`,
                ),
              console.warn(
                `WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading.`,
              ),
              (e.numThreads = n = 1));
            let i = e.wasmPaths,
              a = typeof i == `string` ? i : void 0,
              o = i?.mjs,
              s = o?.href ?? o,
              c = i?.wasm,
              l = c?.href ?? c,
              u = e.wasmBinary,
              [d, f] = await $e(s, a, n > 1),
              p = !1,
              m = [];
            if (
              (t > 0 &&
                m.push(
                  new Promise((e) => {
                    setTimeout(() => {
                      ((p = !0), e());
                    }, t);
                  }),
                ),
              m.push(
                new Promise((e, t) => {
                  let r = { numThreads: n };
                  if (u) r.wasmBinary = u;
                  else if (l || a) r.locateFile = (e) => l ?? a + e;
                  else if (s && s.indexOf(`blob:`) !== 0)
                    r.locateFile = (e) => new URL(e, s).href;
                  else if (d) {
                    let e = Ge();
                    e && (r.locateFile = (t) => e + t);
                  }
                  f(r).then(
                    (t) => {
                      ((L = !1),
                        (tt = !0),
                        (et = t),
                        e(),
                        d && URL.revokeObjectURL(d));
                    },
                    (e) => {
                      ((L = !1), (nt = !0), t(e));
                    },
                  );
                }),
              ),
              await Promise.race(m),
              p)
            )
              throw Error(
                `WebAssembly backend initializing failed due to timeout: ${t}ms`,
              );
          }),
          (R = () => {
            if (tt && et) return et;
            throw Error(`WebAssembly is not initialized yet.`);
          }));
      })),
      (ct = h(() => {
        (z(),
          (B = (e, t) => {
            let n = R(),
              r = n.lengthBytesUTF8(e) + 1,
              i = n._malloc(r);
            return (n.stringToUTF8(e, i, r), t.push(i), i);
          }),
          (st = (e, t, n, r) => {
            if (typeof e == `object` && e) {
              if (n.has(e)) throw Error(`Circular reference in options`);
              n.add(e);
            }
            Object.entries(e).forEach(([e, i]) => {
              let a = t ? t + e : e;
              if (typeof i == `object`) st(i, a + `.`, n, r);
              else if (typeof i == `string` || typeof i == `number`)
                r(a, i.toString());
              else if (typeof i == `boolean`) r(a, i ? `1` : `0`);
              else throw Error(`Can't handle extra config type: ${typeof i}`);
            });
          }),
          (V = (e) => {
            let t = R(),
              n = t.stackSave();
            try {
              let n = t.PTR_SIZE,
                r = t.stackAlloc(2 * n);
              t._OrtGetLastError(r, r + n);
              let i = Number(t.getValue(r, n === 4 ? `i32` : `i64`)),
                a = t.getValue(r + n, `*`),
                o = a ? t.UTF8ToString(a) : ``;
              throw Error(`${e} ERROR_CODE: ${i}, ERROR_MESSAGE: ${o}`);
            } finally {
              t.stackRestore(n);
            }
          }));
      })),
      (ut = h(() => {
        (z(),
          ct(),
          (lt = (e) => {
            let t = R(),
              n = 0,
              r = [],
              i = e || {};
            try {
              if (e?.logSeverityLevel === void 0) i.logSeverityLevel = 2;
              else if (
                typeof e.logSeverityLevel != `number` ||
                !Number.isInteger(e.logSeverityLevel) ||
                e.logSeverityLevel < 0 ||
                e.logSeverityLevel > 4
              )
                throw Error(
                  `log serverity level is not valid: ${e.logSeverityLevel}`,
                );
              if (e?.logVerbosityLevel === void 0) i.logVerbosityLevel = 0;
              else if (
                typeof e.logVerbosityLevel != `number` ||
                !Number.isInteger(e.logVerbosityLevel)
              )
                throw Error(
                  `log verbosity level is not valid: ${e.logVerbosityLevel}`,
                );
              e?.terminate === void 0 && (i.terminate = !1);
              let a = 0;
              return (
                e?.tag !== void 0 && (a = B(e.tag, r)),
                (n = t._OrtCreateRunOptions(
                  i.logSeverityLevel,
                  i.logVerbosityLevel,
                  !!i.terminate,
                  a,
                )),
                n === 0 && V(`Can't create run options.`),
                e?.extra !== void 0 &&
                  st(e.extra, ``, new WeakSet(), (e, i) => {
                    let a = B(e, r),
                      o = B(i, r);
                    t._OrtAddRunConfigEntry(n, a, o) !== 0 &&
                      V(`Can't set a run config entry: ${e} - ${i}.`);
                  }),
                [n, r]
              );
            } catch (e) {
              throw (
                n !== 0 && t._OrtReleaseRunOptions(n),
                r.forEach((e) => t._free(e)),
                e
              );
            }
          }));
      })),
      (gt = h(() => {
        (z(),
          ct(),
          (dt = (e) => {
            switch (e) {
              case `disabled`:
                return 0;
              case `basic`:
                return 1;
              case `extended`:
                return 2;
              case `all`:
                return 99;
              default:
                throw Error(`unsupported graph optimization level: ${e}`);
            }
          }),
          (ft = (e) => {
            switch (e) {
              case `sequential`:
                return 0;
              case `parallel`:
                return 1;
              default:
                throw Error(`unsupported execution mode: ${e}`);
            }
          }),
          (pt = (e) => {
            ((e.extra ||= {}), e.extra.session || (e.extra.session = {}));
            let t = e.extra.session;
            ((t.use_ort_model_bytes_directly ||= `1`),
              e.executionProviders &&
                e.executionProviders.some(
                  (e) => (typeof e == `string` ? e : e.name) === `webgpu`,
                ) &&
                (e.enableMemPattern = !1));
          }),
          (H = (e, t, n, r) => {
            let i = B(t, r),
              a = B(n, r);
            R()._OrtAddSessionConfigEntry(e, i, a) !== 0 &&
              V(`Can't set a session config entry: ${t} - ${n}.`);
          }),
          (mt = async (e, t, n) => {
            for (let r of t) {
              let t = typeof r == `string` ? r : r.name,
                i = [];
              switch (t) {
                case `webnn`:
                  if (((t = `WEBNN`), typeof r != `string`)) {
                    let t = r?.deviceType;
                    t && H(e, `deviceType`, t, n);
                  }
                  break;
                case `webgpu`:
                  if (((t = `JS`), typeof r != `string`)) {
                    let t = r;
                    if (t?.preferredLayout) {
                      if (
                        t.preferredLayout !== `NCHW` &&
                        t.preferredLayout !== `NHWC`
                      )
                        throw Error(
                          `preferredLayout must be either 'NCHW' or 'NHWC': ${t.preferredLayout}`,
                        );
                      H(e, `preferredLayout`, t.preferredLayout, n);
                    }
                  }
                  break;
                case `wasm`:
                case `cpu`:
                  continue;
                default:
                  throw Error(`not supported execution provider: ${t}`);
              }
              let a = B(t, n),
                o = i.length,
                s = 0,
                c = 0;
              if (o > 0) {
                ((s = R()._malloc(o * R().PTR_SIZE)),
                  n.push(s),
                  (c = R()._malloc(o * R().PTR_SIZE)),
                  n.push(c));
                for (let e = 0; e < o; e++)
                  (R().setValue(s + e * R().PTR_SIZE, i[e][0], `*`),
                    R().setValue(c + e * R().PTR_SIZE, i[e][1], `*`));
              }
              (await R()._OrtAppendExecutionProvider(e, a, s, c, o)) !== 0 &&
                V(`Can't append execution provider: ${t}.`);
            }
          }),
          (ht = async (e) => {
            let t = R(),
              n = 0,
              r = [],
              i = e || {};
            pt(i);
            try {
              let e = dt(i.graphOptimizationLevel ?? `all`),
                a = ft(i.executionMode ?? `sequential`),
                o = typeof i.logId == `string` ? B(i.logId, r) : 0,
                s = i.logSeverityLevel ?? 2;
              if (!Number.isInteger(s) || s < 0 || s > 4)
                throw Error(`log serverity level is not valid: ${s}`);
              let c = i.logVerbosityLevel ?? 0;
              if (!Number.isInteger(c) || c < 0 || c > 4)
                throw Error(`log verbosity level is not valid: ${c}`);
              let l =
                typeof i.optimizedModelFilePath == `string`
                  ? B(i.optimizedModelFilePath, r)
                  : 0;
              if (
                ((n = t._OrtCreateSessionOptions(
                  e,
                  !!i.enableCpuMemArena,
                  !!i.enableMemPattern,
                  a,
                  !!i.enableProfiling,
                  0,
                  o,
                  s,
                  c,
                  l,
                )),
                n === 0 && V(`Can't create session options.`),
                i.executionProviders && (await mt(n, i.executionProviders, r)),
                i.enableGraphCapture !== void 0)
              ) {
                if (typeof i.enableGraphCapture != `boolean`)
                  throw Error(
                    `enableGraphCapture must be a boolean value: ${i.enableGraphCapture}`,
                  );
                H(n, `enableGraphCapture`, i.enableGraphCapture.toString(), r);
              }
              if (i.freeDimensionOverrides)
                for (let [e, a] of Object.entries(i.freeDimensionOverrides)) {
                  if (typeof e != `string`)
                    throw Error(
                      `free dimension override name must be a string: ${e}`,
                    );
                  if (typeof a != `number` || !Number.isInteger(a) || a < 0)
                    throw Error(
                      `free dimension override value must be a non-negative integer: ${a}`,
                    );
                  let i = B(e, r);
                  t._OrtAddFreeDimensionOverride(n, i, a) !== 0 &&
                    V(`Can't set a free dimension override: ${e} - ${a}.`);
                }
              return (
                i.extra !== void 0 &&
                  st(i.extra, ``, new WeakSet(), (e, t) => {
                    H(n, e, t, r);
                  }),
                [n, r]
              );
            } catch (e) {
              throw (
                n !== 0 &&
                  t._OrtReleaseSessionOptions(n) !== 0 &&
                  V(`Can't release session options.`),
                r.forEach((e) => t._free(e)),
                e
              );
            }
          }));
      })),
      (Ct = h(() => {
        ((U = (e) => {
          switch (e) {
            case `int8`:
              return 3;
            case `uint8`:
              return 2;
            case `bool`:
              return 9;
            case `int16`:
              return 5;
            case `uint16`:
              return 4;
            case `int32`:
              return 6;
            case `uint32`:
              return 12;
            case `float16`:
              return 10;
            case `float32`:
              return 1;
            case `float64`:
              return 11;
            case `string`:
              return 8;
            case `int64`:
              return 7;
            case `uint64`:
              return 13;
            case `int4`:
              return 22;
            case `uint4`:
              return 21;
            default:
              throw Error(`unsupported data type: ${e}`);
          }
        }),
          (_t = (e) => {
            switch (e) {
              case 3:
                return `int8`;
              case 2:
                return `uint8`;
              case 9:
                return `bool`;
              case 5:
                return `int16`;
              case 4:
                return `uint16`;
              case 6:
                return `int32`;
              case 12:
                return `uint32`;
              case 10:
                return `float16`;
              case 1:
                return `float32`;
              case 11:
                return `float64`;
              case 8:
                return `string`;
              case 7:
                return `int64`;
              case 13:
                return `uint64`;
              case 22:
                return `int4`;
              case 21:
                return `uint4`;
              default:
                throw Error(`unsupported data type: ${e}`);
            }
          }),
          (W = (e, t) => {
            let n = [
                -1, 4, 1, 1, 2, 2, 4, 8, -1, 1, 2, 8, 4, 8, -1, -1, -1, -1, -1,
                -1, -1, 0.5, 0.5,
              ][e],
              r = typeof t == `number` ? t : t.reduce((e, t) => e * t, 1);
            return n > 0 ? Math.ceil(r * n) : void 0;
          }),
          (vt = (e) => {
            switch (e) {
              case `float16`:
                return typeof Float16Array < `u` && Float16Array.from
                  ? Float16Array
                  : Uint16Array;
              case `float32`:
                return Float32Array;
              case `uint8`:
                return Uint8Array;
              case `int8`:
                return Int8Array;
              case `uint16`:
                return Uint16Array;
              case `int16`:
                return Int16Array;
              case `int32`:
                return Int32Array;
              case `bool`:
                return Uint8Array;
              case `float64`:
                return Float64Array;
              case `uint32`:
                return Uint32Array;
              case `int64`:
                return BigInt64Array;
              case `uint64`:
                return BigUint64Array;
              default:
                throw Error(`unsupported type: ${e}`);
            }
          }),
          (yt = (e) => {
            switch (e) {
              case `verbose`:
                return 0;
              case `info`:
                return 1;
              case `warning`:
                return 2;
              case `error`:
                return 3;
              case `fatal`:
                return 4;
              default:
                throw Error(`unsupported logging level: ${e}`);
            }
          }),
          (bt = (e) =>
            e === `float32` ||
            e === `float16` ||
            e === `int32` ||
            e === `int64` ||
            e === `uint32` ||
            e === `uint8` ||
            e === `bool` ||
            e === `uint4` ||
            e === `int4`),
          (xt = (e) =>
            e === `float32` ||
            e === `float16` ||
            e === `int32` ||
            e === `int64` ||
            e === `uint32` ||
            e === `uint64` ||
            e === `int8` ||
            e === `uint8` ||
            e === `bool` ||
            e === `uint4` ||
            e === `int4`),
          (St = (e) => {
            switch (e) {
              case `none`:
                return 0;
              case `cpu`:
                return 1;
              case `cpu-pinned`:
                return 2;
              case `texture`:
                return 3;
              case `gpu-buffer`:
                return 4;
              case `ml-tensor`:
                return 5;
              default:
                throw Error(`unsupported data location: ${e}`);
            }
          }));
      })),
      (Tt = h(() => {
        (Ie(),
          (wt = async (e) => {
            if (typeof e == `string`) {
              let t = await fetch(e);
              if (!t.ok) throw Error(`failed to load external data file: ${e}`);
              let n = t.headers.get(`Content-Length`),
                r = n ? parseInt(n, 10) : 0;
              if (r < 1073741824) return new Uint8Array(await t.arrayBuffer());
              {
                if (!t.body)
                  throw Error(
                    `failed to load external data file: ${e}, no response body.`,
                  );
                let n = t.body.getReader(),
                  i;
                try {
                  i = new ArrayBuffer(r);
                } catch (e) {
                  if (e instanceof RangeError) {
                    let e = Math.ceil(r / 65536);
                    i = new WebAssembly.Memory({ initial: e, maximum: e })
                      .buffer;
                  } else throw e;
                }
                let a = 0;
                for (;;) {
                  let { done: e, value: t } = await n.read();
                  if (e) break;
                  let r = t.byteLength;
                  (new Uint8Array(i, a, r).set(t), (a += r));
                }
                return new Uint8Array(i, 0, r);
              }
            }
            return e instanceof Blob
              ? new Uint8Array(await e.arrayBuffer())
              : e instanceof Uint8Array
                ? e
                : new Uint8Array(e);
          }));
      })),
      (Rt = h(() => {
        (ut(),
          gt(),
          Ct(),
          z(),
          ct(),
          Tt(),
          (Et = (e, t) => {
            R()._OrtInit(e, t) !== 0 && V(`Can't initialize onnxruntime.`);
          }),
          (Dt = async (e) => {
            Et(e.wasm.numThreads, yt(e.logLevel));
          }),
          (Ot = async (e, t) => {
            R().asyncInit?.();
          }),
          (G = new Map()),
          (kt = (e) => {
            let t = R(),
              n = t.stackSave();
            try {
              let n = t.PTR_SIZE,
                r = t.stackAlloc(2 * n);
              t._OrtGetInputOutputCount(e, r, r + n) !== 0 &&
                V(`Can't get session input/output count.`);
              let i = n === 4 ? `i32` : `i64`;
              return [Number(t.getValue(r, i)), Number(t.getValue(r + n, i))];
            } finally {
              t.stackRestore(n);
            }
          }),
          (At = (e, t) => {
            let n = R(),
              r = n.stackSave(),
              i = 0;
            try {
              let r = n.PTR_SIZE,
                a = n.stackAlloc(2 * r);
              n._OrtGetInputOutputMetadata(e, t, a, a + r) !== 0 &&
                V(`Can't get session input/output metadata.`);
              let o = Number(n.getValue(a, `*`));
              i = Number(n.getValue(a + r, `*`));
              let s = n.HEAP32[i / 4];
              if (s === 0) return [o, 0];
              let c = n.HEAPU32[i / 4 + 1],
                l = [];
              for (let e = 0; e < c; e++) {
                let t = Number(n.getValue(i + 8 + e * r, `*`));
                l.push(
                  t === 0
                    ? Number(n.getValue(i + 8 + (e + c) * r, `*`))
                    : n.UTF8ToString(t),
                );
              }
              return [o, s, l];
            } finally {
              (n.stackRestore(r), i !== 0 && n._OrtFree(i));
            }
          }),
          (jt = (e) => {
            let t = R(),
              n = t._malloc(e.byteLength);
            if (n === 0)
              throw Error(
                `Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`,
              );
            return (t.HEAPU8.set(e, n), [n, e.byteLength]);
          }),
          (Mt = async (e, t) => {
            let n,
              r,
              i = R();
            Array.isArray(e)
              ? ([n, r] = e)
              : e.buffer === i.HEAPU8.buffer
                ? ([n, r] = [e.byteOffset, e.byteLength])
                : ([n, r] = jt(e));
            let a = 0,
              o = 0,
              s = [],
              c = [],
              l = [];
            try {
              if (
                (([o, s] = await ht(t)), t?.externalData && i.mountExternalData)
              ) {
                let e = [];
                for (let n of t.externalData) {
                  let t = typeof n == `string` ? n : n.path;
                  e.push(
                    wt(typeof n == `string` ? n : n.data).then((e) => {
                      i.mountExternalData(t, e);
                    }),
                  );
                }
                await Promise.all(e);
              }
              for (let e of t?.executionProviders ?? [])
                if ((typeof e == `string` ? e : e.name) === `webnn`) {
                  if (
                    ((i.shouldTransferToMLTensor = !1), typeof e != `string`)
                  ) {
                    let t = e,
                      n = t?.context,
                      r = t?.gpuDevice,
                      a = t?.deviceType,
                      o = t?.powerPreference;
                    i.currentContext =
                      n ||
                      (r
                        ? await i.webnnCreateMLContext(r)
                        : await i.webnnCreateMLContext({
                            deviceType: a,
                            powerPreference: o,
                          }));
                  } else i.currentContext = await i.webnnCreateMLContext();
                  break;
                }
              ((a = await i._OrtCreateSession(n, r, o)),
                i.webgpuOnCreateSession?.(a),
                a === 0 && V(`Can't create a session.`),
                i.jsepOnCreateSession?.(),
                i.currentContext &&
                  (i.webnnRegisterMLContext(a, i.currentContext),
                  (i.currentContext = void 0),
                  (i.shouldTransferToMLTensor = !0)));
              let [e, u] = kt(a),
                d = !!t?.enableGraphCapture,
                f = [],
                p = [],
                m = [],
                h = [];
              for (let t = 0; t < e; t++) {
                let [e, n, r] = At(a, t);
                (e === 0 && V(`Can't get an input name.`), c.push(e));
                let o = i.UTF8ToString(e);
                (f.push(o),
                  m.push(
                    n === 0
                      ? { name: o, isTensor: !1 }
                      : { name: o, isTensor: !0, type: _t(n), shape: r },
                  ));
              }
              for (let t = 0; t < u; t++) {
                let [n, r, o] = At(a, t + e);
                (n === 0 && V(`Can't get an output name.`), l.push(n));
                let s = i.UTF8ToString(n);
                (p.push(s),
                  h.push(
                    r === 0
                      ? { name: s, isTensor: !1 }
                      : { name: s, isTensor: !0, type: _t(r), shape: o },
                  ));
              }
              return (G.set(a, [a, c, l, null, d, !1]), [a, f, p, m, h]);
            } catch (e) {
              throw (
                c.forEach((e) => i._OrtFree(e)),
                l.forEach((e) => i._OrtFree(e)),
                a !== 0 &&
                  i._OrtReleaseSession(a) !== 0 &&
                  V(`Can't release session.`),
                e
              );
            } finally {
              (i._free(n),
                o !== 0 &&
                  i._OrtReleaseSessionOptions(o) !== 0 &&
                  V(`Can't release session options.`),
                s.forEach((e) => i._free(e)),
                i.unmountExternalData?.());
            }
          }),
          (Nt = (e) => {
            let t = R(),
              n = G.get(e);
            if (!n)
              throw Error(`cannot release session. invalid session id: ${e}`);
            let [r, i, a, o, s] = n;
            (o &&
              (s &&
                t._OrtClearBoundOutputs(o.handle) !== 0 &&
                V(`Can't clear bound outputs.`),
              t._OrtReleaseBinding(o.handle) !== 0 &&
                V(`Can't release IO binding.`)),
              t.jsepOnReleaseSession?.(e),
              t.webnnOnReleaseSession?.(e),
              t.webgpuOnReleaseSession?.(e),
              i.forEach((e) => t._OrtFree(e)),
              a.forEach((e) => t._OrtFree(e)),
              t._OrtReleaseSession(r) !== 0 && V(`Can't release session.`),
              G.delete(e));
          }),
          (Pt = async (e, t, n, r, i, a, o = !1) => {
            if (!e) {
              t.push(0);
              return;
            }
            let s = R(),
              c = s.PTR_SIZE,
              l = e[0],
              u = e[1],
              d = e[3],
              f = d,
              p,
              m;
            if (l === `string` && (d === `gpu-buffer` || d === `ml-tensor`))
              throw Error(`String tensor is not supported on GPU.`);
            if (o && d !== `gpu-buffer`)
              throw Error(
                `External buffer must be provided for input/output index ${a} when enableGraphCapture is true.`,
              );
            if (d === `gpu-buffer`) {
              let t = e[2].gpuBuffer;
              m = W(U(l), u);
              {
                let e = s.jsepRegisterBuffer;
                if (!e)
                  throw Error(
                    `Tensor location "gpu-buffer" is not supported without using WebGPU.`,
                  );
                p = e(r, a, t, m);
              }
            } else if (d === `ml-tensor`) {
              let t = e[2].mlTensor;
              m = W(U(l), u);
              let n = s.webnnRegisterMLTensor;
              if (!n)
                throw Error(
                  `Tensor location "ml-tensor" is not supported without using WebNN.`,
                );
              p = n(r, t, U(l), u);
            } else {
              let t = e[2];
              if (Array.isArray(t)) {
                ((m = c * t.length), (p = s._malloc(m)), n.push(p));
                for (let e = 0; e < t.length; e++) {
                  if (typeof t[e] != `string`)
                    throw TypeError(
                      `tensor data at index ${e} is not a string`,
                    );
                  s.setValue(p + e * c, B(t[e], n), `*`);
                }
              } else {
                let e = s.webnnIsGraphInput,
                  a = s.webnnIsGraphOutput;
                if (l !== `string` && e && a) {
                  let o = s.UTF8ToString(i);
                  if (e(r, o) || a(r, o)) {
                    let e = U(l);
                    ((m = W(e, u)), (f = `ml-tensor`));
                    let n = s.webnnCreateTemporaryTensor,
                      i = s.webnnUploadTensor;
                    if (!n || !i)
                      throw Error(
                        `Tensor location "ml-tensor" is not supported without using WebNN.`,
                      );
                    let a = await n(r, e, u);
                    (i(a, new Uint8Array(t.buffer, t.byteOffset, t.byteLength)),
                      (p = a));
                  } else
                    ((m = t.byteLength),
                      (p = s._malloc(m)),
                      n.push(p),
                      s.HEAPU8.set(
                        new Uint8Array(t.buffer, t.byteOffset, m),
                        p,
                      ));
                } else
                  ((m = t.byteLength),
                    (p = s._malloc(m)),
                    n.push(p),
                    s.HEAPU8.set(new Uint8Array(t.buffer, t.byteOffset, m), p));
              }
            }
            let h = s.stackSave(),
              g = s.stackAlloc(4 * u.length);
            try {
              u.forEach((e, t) =>
                s.setValue(g + t * c, e, c === 4 ? `i32` : `i64`),
              );
              let e = s._OrtCreateTensor(U(l), p, m, g, u.length, St(f));
              (e === 0 &&
                V(
                  `Can't create tensor for input/output. session=${r}, index=${a}.`,
                ),
                t.push(e));
            } finally {
              s.stackRestore(h);
            }
          }),
          (Ft = async (e, t, n, r, i, a) => {
            let o = R(),
              s = o.PTR_SIZE,
              c = G.get(e);
            if (!c)
              throw Error(`cannot run inference. invalid session id: ${e}`);
            let l = c[0],
              u = c[1],
              d = c[2],
              f = c[3],
              p = c[4];
            c[5];
            let m = t.length,
              h = r.length,
              g = 0,
              _ = [],
              v = [],
              y = [],
              b = [],
              x = o.stackSave(),
              ee = o.stackAlloc(m * s),
              te = o.stackAlloc(m * s),
              S = o.stackAlloc(h * s),
              ne = o.stackAlloc(h * s);
            try {
              [g, _] = lt(a);
              for (let r = 0; r < m; r++)
                await Pt(n[r], v, b, e, u[t[r]], t[r], p);
              for (let t = 0; t < h; t++)
                await Pt(i[t], y, b, e, d[r[t]], m + r[t], p);
              for (let e = 0; e < m; e++)
                (o.setValue(ee + e * s, v[e], `*`),
                  o.setValue(te + e * s, u[t[e]], `*`));
              for (let e = 0; e < h; e++)
                (o.setValue(S + e * s, y[e], `*`),
                  o.setValue(ne + e * s, d[r[e]], `*`));
              (o.jsepOnRunStart?.(l), o.webnnOnRunStart?.(l));
              let c;
              ((c = await o._OrtRun(l, te, ee, m, ne, h, S, g)),
                c !== 0 && V(`failed to call OrtRun().`));
              let x = [],
                C = [];
              for (let t = 0; t < h; t++) {
                let n = Number(o.getValue(S + t * s, `*`));
                if (n === y[t]) {
                  x.push(i[t]);
                  continue;
                }
                let a = o.stackSave(),
                  c = o.stackAlloc(4 * s),
                  l = !1,
                  u,
                  d = 0;
                try {
                  o._OrtGetTensorData(n, c, c + s, c + 2 * s, c + 3 * s) !==
                    0 && V(`Can't access output tensor data on index ${t}.`);
                  let i = s === 4 ? `i32` : `i64`,
                    a = Number(o.getValue(c, i));
                  d = o.getValue(c + s, `*`);
                  let p = o.getValue(c + s * 2, `*`),
                    m = Number(o.getValue(c + s * 3, i)),
                    h = [];
                  for (let e = 0; e < m; e++)
                    h.push(Number(o.getValue(p + e * s, i)));
                  o._OrtFree(p) !== 0 &&
                    V(`Can't free memory for tensor dims.`);
                  let g = h.reduce((e, t) => e * t, 1);
                  u = _t(a);
                  let _ = f?.outputPreferredLocations[r[t]];
                  if (u === `string`) {
                    if (_ === `gpu-buffer` || _ === `ml-tensor`)
                      throw Error(`String tensor is not supported on GPU.`);
                    let e = [];
                    for (let t = 0; t < g; t++) {
                      let n = o.getValue(d + t * s, `*`),
                        r = o.getValue(d + (t + 1) * s, `*`),
                        i = t === g - 1 ? void 0 : r - n;
                      e.push(o.UTF8ToString(n, i));
                    }
                    x.push([u, h, e, `cpu`]);
                  } else if (_ === `gpu-buffer` && g > 0) {
                    let e = o.jsepGetBuffer;
                    if (!e)
                      throw Error(
                        `preferredLocation "gpu-buffer" is not supported without using WebGPU.`,
                      );
                    let t = e(d),
                      r = W(a, g);
                    if (r === void 0 || !bt(u))
                      throw Error(`Unsupported data type: ${u}`);
                    ((l = !0),
                      x.push([
                        u,
                        h,
                        {
                          gpuBuffer: t,
                          download: o.jsepCreateDownloader(t, r, u),
                          dispose: () => {
                            o._OrtReleaseTensor(n) !== 0 &&
                              V(`Can't release tensor.`);
                          },
                        },
                        `gpu-buffer`,
                      ]));
                  } else if (_ === `ml-tensor` && g > 0) {
                    let t = o.webnnEnsureTensor,
                      r = o.webnnIsGraphInputOutputTypeSupported;
                    if (!t || !r)
                      throw Error(
                        `preferredLocation "ml-tensor" is not supported without using WebNN.`,
                      );
                    if (W(a, g) === void 0 || !xt(u))
                      throw Error(`Unsupported data type: ${u}`);
                    if (!r(e, u, !1))
                      throw Error(
                        `preferredLocation "ml-tensor" for ${u} output is not supported by current WebNN Context.`,
                      );
                    let i = await t(e, d, a, h, !1);
                    ((l = !0),
                      x.push([
                        u,
                        h,
                        {
                          mlTensor: i,
                          download: o.webnnCreateMLTensorDownloader(d, u),
                          dispose: () => {
                            (o.webnnReleaseTensorId(d), o._OrtReleaseTensor(n));
                          },
                        },
                        `ml-tensor`,
                      ]));
                  } else if (_ === `ml-tensor-cpu-output` && g > 0) {
                    let e = o.webnnCreateMLTensorDownloader(d, u)(),
                      t = x.length;
                    ((l = !0),
                      C.push(
                        (async () => {
                          let r = [t, await e];
                          return (
                            o.webnnReleaseTensorId(d),
                            o._OrtReleaseTensor(n),
                            r
                          );
                        })(),
                      ),
                      x.push([u, h, [], `cpu`]));
                  } else {
                    let e = new (vt(u))(g);
                    (new Uint8Array(e.buffer, e.byteOffset, e.byteLength).set(
                      o.HEAPU8.subarray(d, d + e.byteLength),
                    ),
                      x.push([u, h, e, `cpu`]));
                  }
                } finally {
                  (o.stackRestore(a),
                    u === `string` && d && o._free(d),
                    l || o._OrtReleaseTensor(n));
                }
              }
              f &&
                !p &&
                (o._OrtClearBoundOutputs(f.handle) !== 0 &&
                  V(`Can't clear bound outputs.`),
                G.set(e, [l, u, d, f, p, !1]));
              for (let [e, t] of await Promise.all(C)) x[e][2] = t;
              return x;
            } finally {
              (o.webnnOnRunEnd?.(l),
                o.stackRestore(x),
                v.forEach((e) => o._OrtReleaseTensor(e)),
                y.forEach((e) => o._OrtReleaseTensor(e)),
                b.forEach((e) => o._free(e)),
                g !== 0 && o._OrtReleaseRunOptions(g),
                _.forEach((e) => o._free(e)));
            }
          }),
          (It = (e) => {
            let t = R(),
              n = G.get(e);
            if (!n) throw Error(`invalid session id`);
            let r = n[0],
              i = t._OrtEndProfiling(r);
            (i === 0 && V(`Can't get an profile file name.`), t._OrtFree(i));
          }),
          (Lt = (e) => {
            let t = [];
            for (let n of e) {
              let e = n[2];
              !Array.isArray(e) && `buffer` in e && t.push(e.buffer);
            }
            return t;
          }));
      })),
      (Xt = h(() => {
        (N(),
          Rt(),
          z(),
          I(),
          (K = () => !!T.wasm.proxy && typeof document < `u`),
          (J = !1),
          (Y = !1),
          (X = !1),
          (Vt = new Map()),
          (Z = (e, t) => {
            let n = Vt.get(e);
            n ? n.push(t) : Vt.set(e, [t]);
          }),
          (Q = () => {
            if (J || !Y || X || !q) throw Error(`worker not ready`);
          }),
          (Ht = (e) => {
            switch (e.data.type) {
              case `init-wasm`:
                ((J = !1),
                  e.data.err
                    ? ((X = !0), Bt[1](e.data.err))
                    : ((Y = !0), Bt[0]()),
                  (zt &&= (URL.revokeObjectURL(zt), void 0)));
                break;
              case `init-ep`:
              case `copy-from`:
              case `create`:
              case `release`:
              case `run`:
              case `end-profiling`: {
                let t = Vt.get(e.data.type);
                e.data.err
                  ? t.shift()[1](e.data.err)
                  : t.shift()[0](e.data.out);
                break;
              }
            }
          }),
          (Ut = async () => {
            if (!Y) {
              if (J) throw Error(`multiple calls to 'initWasm()' detected.`);
              if (X) throw Error(`previous call to 'initWasm()' failed.`);
              if (((J = !0), K()))
                return new Promise((e, t) => {
                  (q?.terminate(),
                    Ze().then(([n, r]) => {
                      try {
                        ((q = r),
                          (q.onerror = (e) => t(e)),
                          (q.onmessage = Ht),
                          (Bt = [e, t]));
                        let i = { type: `init-wasm`, in: T };
                        if (!i.in.wasm.wasmPaths && n) {
                          let e = Ge();
                          e && (i.in.wasm.wasmPaths = e);
                        }
                        (q.postMessage(i), (zt = n));
                      } catch (e) {
                        t(e);
                      }
                    }, t));
                });
              try {
                (await ot(T.wasm), await Dt(T), (Y = !0));
              } catch (e) {
                throw ((X = !0), e);
              } finally {
                J = !1;
              }
            }
          }),
          (Wt = async (e) => {
            if (K())
              return (
                Q(),
                new Promise((t, n) => {
                  Z(`init-ep`, [t, n]);
                  let r = { type: `init-ep`, in: { epName: e, env: T } };
                  q.postMessage(r);
                })
              );
            await Ot(T, e);
          }),
          (Gt = async (e) =>
            K()
              ? (Q(),
                new Promise((t, n) => {
                  Z(`copy-from`, [t, n]);
                  let r = { type: `copy-from`, in: { buffer: e } };
                  q.postMessage(r, [e.buffer]);
                }))
              : jt(e)),
          (Kt = async (e, t) => {
            if (K()) {
              if (t?.preferredOutputLocation)
                throw Error(
                  `session option "preferredOutputLocation" is not supported for proxy.`,
                );
              return (
                Q(),
                new Promise((n, r) => {
                  Z(`create`, [n, r]);
                  let i = {
                      type: `create`,
                      in: { model: e, options: { ...t } },
                    },
                    a = [];
                  (e instanceof Uint8Array && a.push(e.buffer),
                    q.postMessage(i, a));
                })
              );
            }
            return Mt(e, t);
          }),
          (qt = async (e) => {
            if (K())
              return (
                Q(),
                new Promise((t, n) => {
                  Z(`release`, [t, n]);
                  let r = { type: `release`, in: e };
                  q.postMessage(r);
                })
              );
            Nt(e);
          }),
          (Jt = async (e, t, n, r, i, a) => {
            if (K()) {
              if (n.some((e) => e[3] !== `cpu`))
                throw Error(`input tensor on GPU is not supported for proxy.`);
              if (i.some((e) => e))
                throw Error(
                  `pre-allocated output tensor is not supported for proxy.`,
                );
              return (
                Q(),
                new Promise((i, o) => {
                  Z(`run`, [i, o]);
                  let s = n,
                    c = {
                      type: `run`,
                      in: {
                        sessionId: e,
                        inputIndices: t,
                        inputs: s,
                        outputIndices: r,
                        options: a,
                      },
                    };
                  q.postMessage(c, Lt(s));
                })
              );
            }
            return Ft(e, t, n, r, i, a);
          }),
          (Yt = async (e) => {
            if (K())
              return (
                Q(),
                new Promise((t, n) => {
                  Z(`end-profiling`, [t, n]);
                  let r = { type: `end-profiling`, in: e };
                  q.postMessage(r);
                })
              );
            It(e);
          }));
      })),
      (en = h(() => {
        (N(),
          Xt(),
          Ct(),
          Ie(),
          Tt(),
          (Zt = (e, t) => {
            switch (e.location) {
              case `cpu`:
                return [e.type, e.dims, e.data, `cpu`];
              case `gpu-buffer`:
                return [
                  e.type,
                  e.dims,
                  { gpuBuffer: e.gpuBuffer },
                  `gpu-buffer`,
                ];
              case `ml-tensor`:
                return [e.type, e.dims, { mlTensor: e.mlTensor }, `ml-tensor`];
              default:
                throw Error(`invalid data location: ${e.location} for ${t()}`);
            }
          }),
          (Qt = (e) => {
            switch (e[3]) {
              case `cpu`:
                return new A(e[0], e[2], e[1]);
              case `gpu-buffer`: {
                let t = e[0];
                if (!bt(t))
                  throw Error(
                    `not supported data type: ${t} for deserializing GPU tensor`,
                  );
                let { gpuBuffer: n, download: r, dispose: i } = e[2];
                return A.fromGpuBuffer(n, {
                  dataType: t,
                  dims: e[1],
                  download: r,
                  dispose: i,
                });
              }
              case `ml-tensor`: {
                let t = e[0];
                if (!xt(t))
                  throw Error(
                    `not supported data type: ${t} for deserializing MLTensor tensor`,
                  );
                let { mlTensor: n, download: r, dispose: i } = e[2];
                return A.fromMLTensor(n, {
                  dataType: t,
                  dims: e[1],
                  download: r,
                  dispose: i,
                });
              }
              default:
                throw Error(`invalid data location: ${e[3]}`);
            }
          }),
          ($t = class {
            async fetchModelAndCopyToWasmMemory(e) {
              return Gt(await wt(e));
            }
            async loadModel(e, t) {
              j();
              let n;
              ((n =
                typeof e == `string`
                  ? await this.fetchModelAndCopyToWasmMemory(e)
                  : e),
                ([
                  this.sessionId,
                  this.inputNames,
                  this.outputNames,
                  this.inputMetadata,
                  this.outputMetadata,
                ] = await Kt(n, t)),
                M());
            }
            async dispose() {
              return qt(this.sessionId);
            }
            async run(e, t, n) {
              j();
              let r = [],
                i = [];
              Object.entries(e).forEach((e) => {
                let t = e[0],
                  n = e[1],
                  a = this.inputNames.indexOf(t);
                if (a === -1) throw Error(`invalid input '${t}'`);
                (r.push(n), i.push(a));
              });
              let a = [],
                o = [];
              Object.entries(t).forEach((e) => {
                let t = e[0],
                  n = e[1],
                  r = this.outputNames.indexOf(t);
                if (r === -1) throw Error(`invalid output '${t}'`);
                (a.push(n), o.push(r));
              });
              let s = r.map((e, t) =>
                  Zt(e, () => `input "${this.inputNames[i[t]]}"`),
                ),
                c = a.map((e, t) =>
                  e ? Zt(e, () => `output "${this.outputNames[o[t]]}"`) : null,
                ),
                l = await Jt(this.sessionId, i, s, o, c, n),
                u = {};
              for (let e = 0; e < l.length; e++)
                u[this.outputNames[o[e]]] = a[e] ?? Qt(l[e]);
              return (M(), u);
            }
            startProfiling() {}
            endProfiling() {
              Yt(this.sessionId);
            }
          }));
      })),
      (tn = {}),
      g(tn, {
        OnnxruntimeWebAssemblyBackend: () => rn,
        initializeFlags: () => nn,
        wasmBackend: () => an,
      }),
      (on = h(() => {
        (N(),
          Xt(),
          en(),
          (nn = () => {
            (typeof T.wasm.initTimeout != `number` || T.wasm.initTimeout < 0) &&
              (T.wasm.initTimeout = 0);
            let e = T.wasm.simd;
            if (
              (typeof e != `boolean` &&
                e !== void 0 &&
                e !== `fixed` &&
                e !== `relaxed` &&
                (console.warn(
                  `Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`,
                ),
                (T.wasm.simd = !1)),
              typeof T.wasm.proxy != `boolean` && (T.wasm.proxy = !1),
              typeof T.wasm.trace != `boolean` && (T.wasm.trace = !1),
              typeof T.wasm.numThreads != `number` ||
                !Number.isInteger(T.wasm.numThreads) ||
                T.wasm.numThreads <= 0)
            ) {
              if (typeof self < `u` && !self.crossOriginIsolated)
                T.wasm.numThreads = 1;
              else {
                let e =
                  typeof navigator > `u`
                    ? m(`node:os`).cpus().length
                    : navigator.hardwareConcurrency;
                T.wasm.numThreads = Math.min(4, Math.ceil((e || 1) / 2));
              }
            }
          }),
          (rn = class {
            async init(e) {
              (nn(), await Ut(), await Wt(e));
            }
            async createInferenceSessionHandler(e, t) {
              let n = new $t();
              return (await n.loadModel(e, t), n);
            }
          }),
          (an = new rn()));
      })),
      N(),
      N(),
      N(),
      (sn = `1.22.0`));
    {
      let e = (on(), v(tn)).wasmBackend;
      (x(`cpu`, e, 10), x(`wasm`, e, 10));
    }
    Object.defineProperty(T.versions, "web", { value: sn, enumerable: !0 });
  }))();
}
function ln(e) {
  return un(e).then(() => {});
}
function un(e) {
  return (
    (On ??= dn().catch((t) => {
      throw ((On = null), mn(e, t), t);
    })),
    On
  );
}
async function dn() {
  ((T.wasm.numThreads = 1), (T.wasm.wasmPaths = { mjs: yn, wasm: bn }));
  let e = await ke.create(await fn(), { executionProviders: [`wasm`] }),
    t = $(e.inputNames, `input`) ?? ``,
    n = $(e.outputNames, `output`) ?? ``,
    r = $(e.inputNames, `state`),
    i = $(e.outputNames, `state`),
    a = $(e.inputNames, `sr`);
  if (!t || !n)
    throw Error(`Silero VAD model has an unexpected input/output shape`);
  return {
    inputName: t,
    outputName: n,
    sampleRateInputName: a,
    session: e,
    stateInputName: r,
    stateOutputName: i,
  };
}
function fn() {
  return (
    (kn ??= pn().catch((e) => {
      throw ((kn = null), e);
    })),
    kn
  );
}
async function pn() {
  let e = await fetch(_n, { credentials: `omit` });
  if (!e.ok) throw Error(`Failed to fetch Silero VAD model: ${e.status}`);
  let t = new Uint8Array(await e.arrayBuffer());
  if ((await hn(t)) !== vn) throw Error(`Silero VAD model hash mismatch`);
  return t;
}
function mn(e, t) {
  if (An) return;
  ((An = !0),
    c.warning(`Silero VAD failed to load`, {
      safe: {},
      sensitive: { error: t },
    }));
  let n;
  (t instanceof Error ? (n = t.message) : typeof t == `string` && (n = t),
    e.get(o).danger(
      e.get(r).formatMessage({
        id: `browserVoice.sileroVadUnavailable`,
        defaultMessage: `Silero VAD failed to load`,
        description: `Error toast shown to a person in a browser voice conversation when the Silero speech-detection model cannot load. Keep the technical model name Silero VAD. The toast can be closed and disappears after ten seconds.`,
      }),
      {
        errorAnalytics: { toastId: `voice_silero_vad_unavailable` },
        description: n,
        duration: Dn,
        hasCloseButton: !0,
        id: En,
      },
    ));
}
async function hn(e) {
  let t = new ArrayBuffer(e.byteLength);
  new Uint8Array(t).set(e);
  let n = await crypto.subtle.digest(`SHA-256`, t);
  return Array.from(new Uint8Array(n), (e) =>
    e.toString(16).padStart(2, `0`),
  ).join(``);
}
function $(e, t) {
  return e.find((e) => e === t) ?? e.find((e) => e.toLowerCase().includes(t));
}
function gn(e, t, n) {
  if (e.length === 0 || t === n || t <= 0 || n <= 0) return e;
  let r = Math.max(1, Math.round((e.length * n) / t)),
    i = new Float32Array(r),
    a = t / n;
  for (let t = 0; t < r; t++) {
    let n = t * a,
      r = Math.floor(n),
      o = Math.min(r + 1, e.length - 1),
      s = n - r;
    i[t] = e[r] * (1 - s) + e[o] * s;
  }
  return i;
}
var _n, vn, yn, bn, xn, Sn, Cn, wn, Tn, En, Dn, On, kn, An, jn, Mn;
function Nn() {
  return (Nn = t(() => {
    (cn(),
      a(),
      l(),
      s(),
      (_n = `https://persistent.oaistatic.com/voice/silero-vad-v6/silero_vad_16k_op15.7ed98ddbad84ccac4cd0aeb3099049280713df825c610a8ed34543318f1b2c49.onnx`),
      (vn = `7ed98ddbad84ccac4cd0aeb3099049280713df825c610a8ed34543318f1b2c49`),
      (yn = `https://persistent.oaistatic.com/voice/silero-vad-v6/ort-wasm-simd-threaded.30dd851d9c00622940500f71ddd2ff8820c5cb65270816080175b958705385a8.module.js`),
      (bn = `https://persistent.oaistatic.com/voice/silero-vad-v6/ort-wasm-simd-threaded.71aef04959c5c1b6de461b6538e2058e306610034a85aad2742d0c7fd4533fe4.binary.wasm`),
      (xn = 16e3),
      (Sn = 512),
      (Cn = 64),
      (wn = 256),
      (Tn = 0.5),
      (En = `voice-silero-vad-unavailable`),
      (Dn = 10),
      (On = null),
      (kn = null),
      (An = !1),
      (jn = class {
        context = new Float32Array(Cn);
        destroyed = !1;
        initFailed = !1;
        pendingSamples = new Mn();
        processingPromise = Promise.resolve(null);
        resetToken = 0;
        sileroSession = null;
        state = new Float32Array(wn);
        constructor(e) {
          un(e).then(
            (e) => {
              this.destroyed || (this.sileroSession = e);
            },
            () => {
              this.initFailed = !0;
            },
          );
        }
        isSpeech(e, t) {
          if (this.initFailed) throw Error(`Silero VAD is unavailable`);
          let n = this.sileroSession;
          if (!n) return null;
          this.pendingSamples.push(gn(e, t, xn));
          let r = this.resetToken;
          return (
            (this.processingPromise = this.processingPromise.then(
              () => this.processPendingSamples(r, n),
              () => this.processPendingSamples(r, n),
            )),
            this.processingPromise
          );
        }
        destroy() {
          ((this.destroyed = !0), this.reset());
        }
        reset() {
          ((this.resetToken += 1),
            (this.context = new Float32Array(Cn)),
            this.pendingSamples.clear(),
            (this.state = new Float32Array(wn)));
        }
        async processPendingSamples(e, t) {
          let n = !1,
            r = !1;
          for (
            ;
            !this.destroyed &&
            e === this.resetToken &&
            this.pendingSamples.length >= Sn;

          ) {
            let i = this.pendingSamples.read(Sn),
              a = await this.runChunk(t, i);
            if (this.destroyed || e !== this.resetToken) return null;
            ((n = !0), (r ||= a >= Tn), (this.context = i.slice(448)));
          }
          return n ? r : null;
        }
        async runChunk(e, t) {
          let n = new Float32Array(576);
          (n.set(this.context), n.set(t, Cn));
          let r = { [e.inputName]: new A(`float32`, n, [1, n.length]) };
          (e.stateInputName &&
            (r[e.stateInputName] = new A(`float32`, this.state, [2, 1, 128])),
            e.sampleRateInputName &&
              (r[e.sampleRateInputName] = new A(
                `int64`,
                BigInt64Array.from([BigInt(xn)]),
                [1],
              )));
          let i = await e.session.run(r),
            a = i[e.outputName],
            o = Number(a?.data[0] ?? 0);
          if (e.stateOutputName) {
            let t = i[e.stateOutputName];
            t?.data instanceof Float32Array &&
              (this.state = new Float32Array(t.data));
          }
          return o;
        }
      }),
      (Mn = class {
        chunks = [];
        headOffset = 0;
        sampleCount = 0;
        get length() {
          return this.sampleCount;
        }
        clear() {
          ((this.chunks = []), (this.headOffset = 0), (this.sampleCount = 0));
        }
        push(e) {
          e.length !== 0 &&
            (this.chunks.push(e), (this.sampleCount += e.length));
        }
        read(e) {
          let t = new Float32Array(e),
            n = 0;
          for (; n < e; ) {
            let r = this.chunks[0];
            if (!r) break;
            let i = r.length - this.headOffset,
              a = Math.min(e - n, i);
            (t.set(r.subarray(this.headOffset, this.headOffset + a), n),
              (n += a),
              (this.headOffset += a),
              (this.sampleCount -= a),
              this.headOffset >= r.length &&
                (this.chunks.shift(), (this.headOffset = 0)));
          }
          return t;
        }
      }));
  }))();
}
Nn();
export {
  jn as SileroVoiceActivityDetector,
  ln as preloadSileroVoiceActivityDetector,
};
//# sourceMappingURL=silero-vad-a0a5be0ef8bf.js.map
