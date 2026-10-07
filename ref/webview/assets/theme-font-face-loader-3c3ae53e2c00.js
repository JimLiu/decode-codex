import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { l as t, n, o as r, t as i } from "./theme-font-family-483011cfdef9.js";
async function a(e) {
  if (typeof FontFace > `u` || document.fonts == null) return !1;
  let t = document.fonts,
    i = r(e),
    a = s(t);
  if (a.loadedAliases.has(i)) return !0;
  let o = a.loadingByAlias.get(i);
  if (o != null) return o;
  let c;
  try {
    c = new FontFace(
      i,
      `local("${n(e.postscriptName)}"), local("${n(e.fullName)}")`,
    )
      .load()
      .then((e) => (t.add(e), a.loadedAliases.add(i), !0))
      .catch(() => !1)
      .finally(() => {
        a.loadingByAlias.delete(i);
      });
  } catch {
    return !1;
  }
  return (a.loadingByAlias.set(i, c), c);
}
async function o(e) {
  let t = new Map();
  for (let n of e)
    (n?.codeFace != null &&
      i(n.code, n.codeFace) &&
      t.set(r(n.codeFace), n.codeFace),
      n?.contentFace != null &&
        i(n.content ?? null, n.contentFace) &&
        t.set(r(n.contentFace), n.contentFace),
      n?.uiFace != null && i(n.ui, n.uiFace) && t.set(r(n.uiFace), n.uiFace));
  await Promise.all(Array.from(t.values()).map((e) => a(e)));
}
function s(e) {
  let t = c.get(e);
  return (
    t ??
      ((t = { loadedAliases: new Set(), loadingByAlias: new Map() }),
      c.set(e, t)),
    t
  );
}
var c;
function l() {
  return (l = e(() => {
    (t(), (c = new WeakMap()));
  }))();
}
export { a as n, o as r, l as t };
//# sourceMappingURL=theme-font-face-loader-3c3ae53e2c00.js.map
