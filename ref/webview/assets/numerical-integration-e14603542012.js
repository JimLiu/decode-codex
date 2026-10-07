import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r;
function i() {
  return (i = e(() => {
    ((t = (e) => {
      let t = e;
      for (let e = 0; e < 4; e += 1) {
        let e = t.replace(
          /\\frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/g,
          `(($1)/($2))`,
        );
        if (e === t) break;
        t = e;
      }
      return t;
    }),
      (n = (e) =>
        e
          .replace(/(^|[0-9x)e])pi/g, (e, t) => `${t}${t ? `*` : ``}pi`)
          .replace(/pi(?=pi|[0-9xe(])/g, `pi*`)),
      (r = (e) => {
        let r = t(e ?? ``)
            .replace(/\\pi/g, `pi`)
            .replace(/π/g, `pi`)
            .replace(/\\cdot/g, `*`)
            .replace(/\\times/g, `*`)
            .replace(/\\div/g, `/`)
            .replace(/\\(?:left|right)(?![a-zA-Z])/g, ``)
            .replace(/\\(?:,|;|:|!| )/g, ``)
            .replace(/[−–—]/g, `-`)
            .replace(/[×·⋅]/g, `*`)
            .replace(/÷/g, `/`)
            .replace(/[{}]/g, (e) => (e === `{` ? `(` : `)`))
            .toLowerCase(),
          i = !1,
          a = ``;
        for (let e = 0; e < r.length; e += 1) {
          if (r.startsWith(`pi`, e)) {
            ((a += `pi`), (e += 1));
            continue;
          }
          let t = r[e];
          if (/^[0-9xe+\-*/^().\s]$/.test(t)) {
            a += t;
            continue;
          }
          /^[a-z]$/.test(t) && (i = !0);
        }
        return { integrand: n(a.replace(/\s+/g, ``)), hasUnsupportedLetter: i };
      }));
  }))();
}
export { r as n, i as t };
//# sourceMappingURL=numerical-integration-e14603542012.js.map
