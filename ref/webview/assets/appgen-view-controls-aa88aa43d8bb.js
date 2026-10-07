import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  E5 as t,
  Nin as n,
  Oin as r,
  QT as i,
  Rin as a,
  T5 as o,
  XT as s,
  eet as c,
  eln as l,
  sfn as u,
  tet as d,
  vtt as f,
} from "./app-shared-122c56612a72.js";
import { n as p, t as m } from "./page-header-button-8eeebfda4589.js";
function h(e) {
  let r = (0, g.c)(24),
    { onViewModeChange: i, viewMode: l } = e,
    u = a(),
    f;
  r[0] === u
    ? (f = r[1])
    : ((f = u.formatMessage({
        id: `appgenPage.view.label`,
        defaultMessage: `Site layout`,
        description: `Accessible label for switching the Sites page layout`,
      })),
      (r[0] = u),
      (r[1] = f));
  let p;
  r[2] === u
    ? (p = r[3])
    : ((p = u.formatMessage({
        id: `appgenPage.view.grid`,
        defaultMessage: `Grid view`,
        description: `Switch the Sites page to a grid layout`,
      })),
      (r[2] = u),
      (r[3] = p));
  let h, v;
  r[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = { 16: c, 20: d }),
      (v = (0, _.jsx)(n, {
        id: `appgenPage.view.gridTooltip`,
        defaultMessage: `Grid`,
        description: `Tooltip for the Sites grid layout button`,
      })),
      (r[4] = h),
      (r[5] = v))
    : ((h = r[4]), (v = r[5]));
  let y;
  r[6] === p
    ? (y = r[7])
    : ((y = { id: `grid`, ariaLabel: p, icon: h, tooltipContent: v }),
      (r[6] = p),
      (r[7] = y));
  let b;
  r[8] === u
    ? (b = r[9])
    : ((b = u.formatMessage({
        id: `appgenPage.view.list`,
        defaultMessage: `List view`,
        description: `Switch the Sites page to a list layout`,
      })),
      (r[8] = u),
      (r[9] = b));
  let x, S;
  r[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = { 16: o, 20: t }),
      (S = (0, _.jsx)(n, {
        id: `appgenPage.view.listTooltip`,
        defaultMessage: `List`,
        description: `Tooltip for the Sites list layout button`,
      })),
      (r[10] = x),
      (r[11] = S))
    : ((x = r[10]), (S = r[11]));
  let C;
  r[12] === b
    ? (C = r[13])
    : ((C = { id: `list`, ariaLabel: b, icon: x, tooltipContent: S }),
      (r[12] = b),
      (r[13] = C));
  let w;
  r[14] !== y || r[15] !== C
    ? ((w = [y, C]), (r[14] = y), (r[15] = C), (r[16] = w))
    : (w = r[16]);
  let T;
  r[17] !== i || r[18] !== w || r[19] !== l
    ? ((T = w.map((e) =>
        (0, _.jsx)(
          s,
          {
            cloneCustomTrigger: !0,
            tooltipContent: e.tooltipContent,
            children: (0, _.jsx)(m, {
              "aria-label": e.ariaLabel,
              "aria-pressed": l === e.id,
              color: `secondary`,
              icon: e.icon,
              onClick: () => i(e.id),
              selected: l === e.id,
              uniform: !0,
              variant: `ghost`,
            }),
          },
          e.id,
        ),
      )),
      (r[17] = i),
      (r[18] = w),
      (r[19] = l),
      (r[20] = T))
    : (T = r[20]);
  let E;
  return (
    r[21] !== f || r[22] !== T
      ? ((E = (0, _.jsx)(`div`, {
          className: `flex shrink-0 items-center gap-1`,
          role: `group`,
          "aria-label": f,
          children: T,
        })),
        (r[21] = f),
        (r[22] = T),
        (r[23] = E))
      : (E = r[23]),
    E
  );
}
var g, _;
function v() {
  return (v = e(() => {
    ((g = u()), r(), f(), p(), i(), (_ = l()));
  }))();
}
export { v as n, h as t };
//# sourceMappingURL=appgen-view-controls-aa88aa43d8bb.js.map
