import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n } from "./app-shared-122c56612a72.js";
var r, i, a, o;
function s() {
  return (s = e(() => {
    ((r = t()),
      (i = n()),
      (a = {
        companion: `var(--learning-block-color-companion)`,
        ink: `var(--text-primary)`,
        primary: `var(--learning-block-color-primary)`,
      }),
      (o = ({
        alt: e,
        asset: t,
        className: n,
        fills: o,
        height: s,
        size: c = 24,
        width: l,
        x: u = 0,
        y: d = 0,
      }) => {
        "use forget";
        let f = (0, r.useId)(),
          p = l ?? c,
          m = s ?? c,
          h = `learning-block-image-icon-${f.replaceAll(/[^a-zA-Z0-9_-]/g, ``)}`;
        if (t.colorMode === `semantic`)
          return (0, i.jsx)(`g`, {
            "aria-hidden": !e || void 0,
            "aria-label": e,
            className: n,
            role: e ? `img` : void 0,
            children: (0, i.jsx)(`image`, {
              height: m,
              href: t.source,
              preserveAspectRatio: `xMidYMid meet`,
              width: p,
              x: u,
              y: d,
            }),
          });
        let g = [`ink`, `primary`, `companion`];
        return (0, i.jsxs)(`g`, {
          "aria-hidden": !e || void 0,
          "aria-label": e,
          className: n,
          role: e ? `img` : void 0,
          children: [
            (0, i.jsx)(`defs`, {
              children: g.map((e) =>
                (0, i.jsx)(
                  `mask`,
                  {
                    height: m,
                    id: `${h}-${e}`,
                    maskUnits: `userSpaceOnUse`,
                    style: { maskType: `alpha` },
                    width: p,
                    x: u,
                    y: d,
                    children: (0, i.jsx)(`image`, {
                      height: m,
                      href: t[e],
                      preserveAspectRatio: `xMidYMid meet`,
                      width: p,
                      x: u,
                      y: d,
                    }),
                  },
                  e,
                ),
              ),
            }),
            g.map((e) =>
              (0, i.jsx)(
                `rect`,
                {
                  fill: o?.[e] ?? a[e],
                  height: m,
                  mask: `url(#${h}-${e})`,
                  width: p,
                  x: u,
                  y: d,
                },
                e,
              ),
            ),
          ],
        });
      }));
  }))();
}
export { s as n, o as t };
//# sourceMappingURL=learning-block-image-icon-22e99e57012f.js.map
