import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ix as n,
  LE as r,
  Lx as i,
  ME as a,
  NE as o,
  Oin as s,
  PE as c,
  RE as l,
  Rin as u,
  Ucn as d,
  cfn as f,
  eln as p,
  sfn as m,
} from "./app-shared-122c56612a72.js";
function h(e) {
  let i = (0, g.c)(17),
    { ancestors: s, current: c, textSm: l } = e,
    d = u(),
    f;
  i[0] === d
    ? (f = i[1])
    : ((f = d.formatMessage({
        id: `toolbarBreadcrumb.label`,
        defaultMessage: `Breadcrumb`,
        description: `Accessible label for toolbar breadcrumb navigation`,
      })),
      (i[0] = d),
      (i[1] = f));
  let p = l ? `text-sm` : `text-base`,
    m;
  i[2] === p
    ? (m = i[3])
    : ((m = t(`flex min-w-0 items-center gap-1 text-codex-description`, p)),
      (i[2] = p),
      (i[3] = m));
  let h;
  if (i[4] !== s || i[5] !== l) {
    let e;
    (i[7] === l
      ? (e = i[8])
      : ((e = (e, i) => {
          let { id: s, ...c } = e,
            u =
              `content` in c
                ? c.content
                : (0, v.jsx)(`span`, {
                    className: `min-w-0 truncate`,
                    children: c.label,
                  }),
            d = u;
          if (!(`content` in c)) {
            let { label: e, ...n } = c,
              r = {
                className: t(`min-w-0`, l && `text-sm`),
                color: `ghost`,
                size: `toolbar`,
              };
            d =
              n.to == null
                ? (0, v.jsx)(a, { ...r, onClick: n.onClick, children: u })
                : (0, v.jsx)(o, { ...n, ...r, children: u });
          }
          return (0, v.jsxs)(
            _.Fragment,
            {
              children: [
                i > 0
                  ? (0, v.jsx)(r, { className: `shrink-0`, asset: n })
                  : null,
                d,
              ],
            },
            s,
          );
        }),
        (i[7] = l),
        (i[8] = e)),
      (h = s.map(e)),
      (i[4] = s),
      (i[5] = l),
      (i[6] = h));
  } else h = i[6];
  let y;
  i[9] !== s.length || i[10] !== c
    ? ((y =
        c == null
          ? null
          : (0, v.jsxs)(v.Fragment, {
              children: [
                s.length > 0
                  ? (0, v.jsx)(r, { className: `shrink-0`, asset: n })
                  : null,
                (0, v.jsx)(`span`, {
                  "aria-current": `page`,
                  className: `flex h-token-button-composer min-w-0 flex-auto items-center truncate px-2 text-default`,
                  children: c,
                }),
              ],
            })),
      (i[9] = s.length),
      (i[10] = c),
      (i[11] = y))
    : (y = i[11]);
  let b;
  return (
    i[12] !== f || i[13] !== m || i[14] !== h || i[15] !== y
      ? ((b = (0, v.jsxs)(`nav`, {
          "aria-label": f,
          className: m,
          children: [h, y],
        })),
        (i[12] = f),
        (i[13] = m),
        (i[14] = h),
        (i[15] = y),
        (i[16] = b))
      : (b = i[16]),
    b
  );
}
var g, _, v;
function y() {
  return (y = e(() => {
    ((g = m()), i(), d(), (_ = f()), s(), l(), c(), (v = p()));
  }))();
}
export { y as n, h as t };
//# sourceMappingURL=toolbar-breadcrumb-fa1d5e0274d8.js.map
