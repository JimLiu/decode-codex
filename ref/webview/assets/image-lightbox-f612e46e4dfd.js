import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  cfn as t,
  eln as n,
  fYt as r,
  pYt as i,
  sfn as a,
} from "./app-shared-122c56612a72.js";
import {
  Is as o,
  Ls as s,
  ga as c,
  ha as l,
  ma as u,
  mo as d,
  po as f,
} from "./app-initial-69cd8dbddec5.js";
import { n as p, t as m } from "./chatgpt-image-lightbox-5fff9c634c96.js";
function h(e) {
  let t = (0, _.c)(12),
    { request: n, onClose: r } = e,
    a = d(),
    s = (0, v.useContext)(o) !== `restricted`,
    u = [...new Set(n.images.flatMap(g))],
    f = i({ queries: u.map((e) => c(e, s, a?.safeUrls)) }),
    p = Set,
    h = u.filter((e, t) => s && (l(e, a?.safeUrls) || f[t]?.data === !0)),
    b;
  t[0] !== p || t[1] !== h
    ? ((b = new p(h)), (t[0] = p), (t[1] = h), (t[2] = b))
    : (b = t[2]);
  let x = b;
  if (f.some((e, t) => e.isLoading && !x.has(u[t]))) return null;
  let S, C;
  if (t[3] !== x || t[4] !== n.images || t[5] !== n.selectedIndex) {
    ((S = []), (C = 0));
    for (let [e, t] of n.images.entries()) {
      let r = t.fallbackSrc && x.has(t.fallbackSrc) ? t.fallbackSrc : null,
        i = x.has(t.src) ? t.src : r;
      i != null &&
        (e === n.selectedIndex && (C = S.length),
        S.push({ ...t, src: i, fallbackSrc: r }));
    }
    ((t[3] = x),
      (t[4] = n.images),
      (t[5] = n.selectedIndex),
      (t[6] = S),
      (t[7] = C));
  } else ((S = t[6]), (C = t[7]));
  let w;
  return (
    t[8] !== S || t[9] !== r || t[10] !== C
      ? ((w =
          S.length > 0
            ? (0, y.jsx)(m, {
                request: { images: S, selectedIndex: C },
                onClose: r,
              })
            : null),
        (t[8] = S),
        (t[9] = r),
        (t[10] = C),
        (t[11] = w))
      : (w = t[11]),
    w
  );
}
function g(e) {
  return e.fallbackSrc ? [e.src, e.fallbackSrc] : [e.src];
}
var _, v, y;
function b() {
  return (b = e(() => {
    ((_ = a()), r(), (v = t()), u(), s(), p(), f(), (y = n()));
  }))();
}
b();
export { h as DilResponseImageLightbox };
//# sourceMappingURL=image-lightbox-f612e46e4dfd.js.map
