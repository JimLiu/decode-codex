import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./learning-block-katex-c3eca68090f3.js";
var s, c;
function l() {
  return (l = e(() => {
    ((s = `_captionLine_1kwsg_1`), (c = { captionLine: s }));
  }))();
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = `_openAISerif_1vs81_9`), (d = { openAISerif: u }));
  }))();
}
var p, m, h, g, _, v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    (n(),
      (p = r()),
      l(),
      a(),
      f(),
      (m = i()),
      (h = 26),
      (g = { 1: `min-h-[26px]`, 2: `min-h-[52px]`, 3: `min-h-[78px]` }),
      (_ = typeof document > `u` ? p.useEffect : p.useLayoutEffect),
      (v = ({ children: e, screenReaderContent: t }) => {
        "use forget";
        return (0, m.jsxs)(`div`, {
          className: `control-panel flex max-w-full min-w-0 flex-col gap-3 max-sm:pb-3 sm:pe-3`,
          children: [
            e,
            t ? (0, m.jsx)(`div`, { className: `sr-only`, children: t }) : null,
          ],
        });
      }),
      (y = (e, t) => (t === `katex` ? (0, m.jsx)(o, { latex: String(e) }) : e)),
      (b = ({ content: e, format: n, variant: r, noWrap: i }) => {
        "use forget";
        let a = y(e, n);
        return (0, m.jsx)(`span`, {
          className: `relative block max-w-full min-w-0`,
          children: (0, m.jsx)(`span`, {
            "data-learning-block-caption-line": ``,
            className: t(
              c.captionLine,
              `block min-w-0 max-w-full break-words text-center font-serif font-normal tracking-normal [&.katex]:text-[1em] [&_.katex]:text-[1em]`,
              i ? `whitespace-nowrap` : `whitespace-normal`,
              n === `text` && d.openAISerif,
              r === `title`
                ? `text-token-text-primary`
                : `text-token-text-secondary`,
            ),
            children: a,
          }),
        });
      }),
      (x = ({ children: e, reserveLines: n, screenReaderContent: r }) => {
        "use forget";
        let i = (0, p.useRef)(null),
          a = (0, p.useRef)({ height: 0, width: 0 });
        return (
          _(() => {
            let e = i.current;
            if (e == null) return;
            let t = a.current,
              r = (n ?? 0) * h,
              o = (n) => {
                let i = Math.max(Math.ceil(n), r);
                i > t.height &&
                  ((t.height = i), (e.style.minHeight = `${i}px`));
              };
            if ((o(r), typeof ResizeObserver > `u`)) {
              o(e.offsetHeight);
              return;
            }
            let s = new ResizeObserver(([n]) => {
              let r = n.borderBoxSize?.[0],
                i = r?.inlineSize ?? n.contentRect.width,
                a = r?.blockSize ?? n.contentRect.height;
              (t.width !== 0 &&
                t.width !== i &&
                ((e.style.minHeight = ``),
                (t.height = 0),
                (a = e.offsetHeight)),
                o(a),
                (t.width = i));
            });
            return (s.observe(e, { box: `border-box` }), () => s.disconnect());
          }, [n]),
          (0, m.jsxs)(`div`, {
            ref: i,
            className: t(
              `caption-panel flex max-w-full min-w-0 flex-col justify-start gap-2 sm:pe-3`,
              n != null && g[n],
            ),
            children: [
              e,
              r
                ? (0, m.jsx)(`div`, { className: `sr-only`, children: r })
                : null,
            ],
          })
        );
      }),
      (S = ({
        format: e = `text`,
        variant: n = `body`,
        content: r,
        children: i,
        className: a,
        noWrap: o,
      }) => {
        "use forget";
        let s = i != null && i !== !1 ? i : r;
        return s == null || s === !1
          ? null
          : (0, m.jsx)(`div`, {
              className: t(
                `caption-text text-body-regular max-w-full min-w-0 overflow-visible`,
                a,
              ),
              children: (0, m.jsx)(b, {
                content: s,
                format: e,
                variant: n,
                noWrap: o,
              }),
            });
      }),
      (C = () => {
        "use forget";
        return (0, m.jsx)(`div`, {
          className: `min-w-0 border-t border-black/8 dark:border-white/10`,
        });
      }));
  }))();
}
export { w as a, C as i, S as n, f as o, v as r, d as s, x as t };
//# sourceMappingURL=control-panel-8a714d48e044.js.map
