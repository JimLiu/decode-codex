const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./pdf-ae062f834f6b.js",
      "./pdf-7c8c1d6ef3dd.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Qun as n,
  cfn as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
function a(e) {
  let t = (0, c.c)(12),
    { fileDataUrl: n, requestKey: r } = e,
    [i, a] = (0, l.useState)(null),
    [d, f] = (0, l.useState)(`loading`),
    [p, m] = (0, l.useState)(n),
    [h, g] = (0, l.useState)(0),
    [_, v] = (0, l.useState)(null),
    [y, b] = (0, l.useState)(null),
    x;
  t[0] === n
    ? (x = t[1])
    : ((x = () => {
        let e = !1,
          t = !1,
          r = null,
          i = null,
          c = null,
          l = null;
        (a(null), m(n), f(`loading`), g(0), v(null), b(null));
        let d = async function () {
            try {
              let t = await o();
              if (e) return;
              let d = s(n);
              if (d == null) {
                f(`error`);
                return;
              }
              let p = u;
              ((window.location.origin === `null` ||
                new URL(u).origin !== window.location.origin) &&
                ((l = URL.createObjectURL(
                  new Blob([`await import(${JSON.stringify(u)});`], {
                    type: `text/javascript`,
                  }),
                )),
                (p = l)),
                (i = new Worker(p, { type: `module` })),
                i.addEventListener(`error`, h),
                (c = t.PDFWorker.create({ port: i })),
                (r = t.getDocument({ data: d, worker: c })));
              let m = await r.promise;
              if ((i.removeEventListener(`error`, h), e)) {
                m.destroy();
                return;
              }
              if (!Number.isSafeInteger(m.numPages) || m.numPages <= 0) {
                h();
                return;
              }
              let _ = (await m.getPage(1)).getViewport({ scale: 1 });
              if (e) {
                m.destroy();
                return;
              }
              (b(m),
                a(n),
                g(m.numPages),
                v({ height: _.height, width: _.width }),
                f(`ready`));
            } catch {
              h();
            }
          },
          p = async function () {
            if (!t) {
              ((t = !0), i?.removeEventListener(`error`, h));
              try {
                r != null && !r.destroyed && (await r.destroy());
              } catch {}
              (c?.destroy(),
                i?.terminate(),
                l != null && URL.revokeObjectURL(l));
            }
          };
        function h(t) {
          (t?.preventDefault(),
            !e && ((e = !0), p(), b(null), a(null), g(0), v(null), f(`error`)));
        }
        return (
          d(),
          () => {
            ((e = !0), p());
          }
        );
      }),
      (t[0] = n),
      (t[1] = x));
  let S;
  (t[2] !== n || t[3] !== r
    ? ((S = [n, r]), (t[2] = n), (t[3] = r), (t[4] = S))
    : (S = t[4]),
    (0, l.useEffect)(x, S));
  let C;
  return (
    t[5] !== d ||
    t[6] !== p ||
    t[7] !== i ||
    t[8] !== h ||
    t[9] !== _ ||
    t[10] !== y
      ? ((C = {
          loadedFileDataUrl: i,
          loadState: d,
          loadStateFileDataUrl: p,
          numPages: h,
          pageViewportSize: _,
          pdfDocument: y,
        }),
        (t[5] = d),
        (t[6] = p),
        (t[7] = i),
        (t[8] = h),
        (t[9] = _),
        (t[10] = y),
        (t[11] = C))
      : (C = t[11]),
    C
  );
}
async function o() {
  if (typeof window > `u`)
    throw Error(`pdf.js can only be loaded in the browser`);
  d ??= n(
    () => import(`./pdf-ae062f834f6b.js`),
    __vite__mapDeps([0, 1, 2, 3, 4]),
    import.meta.url,
  ).catch((e) => {
    throw ((d = null), e);
  });
  let e = await d;
  return (
    (!f || e.GlobalWorkerOptions.workerSrc !== u) &&
      ((e.GlobalWorkerOptions.workerSrc = u), (f = !0)),
    e
  );
}
function s(e) {
  let t = e.indexOf(`base64,`);
  if (!e.startsWith(`data:`) || t < 0) return null;
  let n;
  try {
    n = window.atob(e.slice(t + 7));
  } catch {
    return null;
  }
  let r = new Uint8Array(n.length);
  for (let e = 0; e < n.length; e += 1) r[e] = n.charCodeAt(e);
  return r;
}
var c, l, u, d, f;
function p() {
  return (p = e(() => {
    ((c = i()),
      (l = r()),
      t(),
      (u = new URL(
        `` + new URL(`pdf.worker.min-46513d3652c6.mjs`, import.meta.url).href,
        `` + import.meta.url,
      ).toString()),
      (d = null),
      (f = !1));
  }))();
}
export { p as n, a as r, o as t };
//# sourceMappingURL=document-962c832feba6.js.map
