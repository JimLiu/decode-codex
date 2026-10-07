import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n } from "./app-shared-122c56612a72.js";
var r, i, a, o;
function s() {
  return (s = e(() => {
    ((r = t()),
      (i = n()),
      (a = ({ oneX: e, twoX: t, threeX: n }) => {
        let r = [`${e} 1x`];
        return (
          t && r.push(`${t} 2x`),
          n && r.push(`${n} 3x`),
          r.length > 1 ? r.join(`,`) : void 0
        );
      }),
      (o = ({
        sources: e,
        prefetchSources: t,
        alt: n,
        presentationMode: o = `standard`,
        width: s = 320,
        height: c = 320,
        objectFit: l = `contain`,
      }) => {
        "use forget";
        let u = o === `thumbnail`,
          d = a(e),
          f = d ?? e.oneX,
          p = (0, r.useRef)(new Map());
        return (
          (0, r.useEffect)(() => {
            if (u || !t) return;
            let e = new Set();
            for (let n of t) {
              let t = a(n),
                r = t ?? n.oneX;
              if (r === f || e.has(r)) continue;
              if (e.size === 2) break;
              if ((e.add(r), p.current.has(r))) continue;
              let i = new window.Image();
              ((i.decoding = `async`),
                (i.fetchPriority = `low`),
                i.addEventListener(`load`, () => p.current.set(r, !0), {
                  once: !0,
                }),
                i.addEventListener(`error`, () => p.current.delete(r), {
                  once: !0,
                }),
                t && (i.srcset = t),
                p.current.set(r, i),
                (i.src = n.oneX));
            }
          }, [f, u, t]),
          (0, i.jsx)(`div`, {
            className: `flex h-full w-full items-center justify-center`,
            "data-learning-block-responsive-image": !0,
            children: (0, i.jsx)(`img`, {
              src: e.oneX,
              srcSet: d,
              fetchPriority: u ? void 0 : `high`,
              alt: n,
              width: s,
              height: c,
              className: u
                ? `m-0 block h-full w-full`
                : `m-0 block max-h-full max-w-full`,
              style: {
                objectFit: l,
                width: u ? `100%` : s,
                height: u ? `100%` : c,
                maxWidth: `100%`,
                maxHeight: `100%`,
              },
            }),
          })
        );
      }));
  }))();
}
export { s as n, o as t };
//# sourceMappingURL=responsive-image-visualization-5223abab8325.js.map
