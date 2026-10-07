import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GS as t,
  Nin as n,
  Oin as r,
  Rin as i,
  US as a,
  YS as o,
  ZS as s,
  eC as c,
  eln as l,
  sfn as u,
  tC as d,
} from "./app-shared-122c56612a72.js";
import { r as f, t as p } from "./appgen-settings-page-7d3d62639914.js";
function m(e) {
  let r = (0, h.c)(14),
    { onClose: o, projectId: l } = e,
    u = i(),
    d;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, g.jsx)(n, {
        id: `appgenSettings.dialog.title`,
        defaultMessage: `Site settings`,
        description: `Title for the Site settings dialog`,
      })),
      (r[0] = d))
    : (d = r[0]);
  let f = d,
    m;
  r[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = { "aria-describedby": void 0 }), (r[1] = m))
    : (m = r[1]);
  let _;
  r[2] === u
    ? (_ = r[3])
    : ((_ = u.formatMessage({
        id: `appgenSettings.dialog.close`,
        defaultMessage: `Close Site settings`,
        description: `Accessible label for closing the Site settings dialog`,
      })),
      (r[2] = u),
      (r[3] = _));
  let v;
  r[4] === o
    ? (v = r[5])
    : ((v = (e) => {
        e || o();
      }),
      (r[4] = o),
      (r[5] = v));
  let y;
  r[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, g.jsxs)(`div`, {
        className: `flex w-full flex-col px-4 pt-3`,
        children: [
          (0, g.jsx)(c, { className: `sr-only`, children: f }),
          (0, g.jsx)(t, { title: f, titleClassName: `truncate pe-8` }),
        ],
      })),
      (r[6] = y))
    : (y = r[6]);
  let b;
  r[7] !== o || r[8] !== l
    ? ((b = (0, g.jsxs)(a, {
        className: `!px-1 !py-1`,
        size: `full`,
        children: [
          y,
          (0, g.jsx)(p, { projectId: l, onDeleted: o, onTransferred: o }),
        ],
      })),
      (r[7] = o),
      (r[8] = l),
      (r[9] = b))
    : (b = r[9]);
  let x;
  return (
    r[10] !== _ || r[11] !== v || r[12] !== b
      ? ((x = (0, g.jsx)(s, {
          open: !0,
          contentClassName: `h-[720px] max-h-[92vh]`,
          contentProps: m,
          dialogCloseLabel: _,
          size: `xwide`,
          onOpenChange: v,
          children: b,
        })),
        (r[10] = _),
        (r[11] = v),
        (r[12] = b),
        (r[13] = x))
      : (x = r[13]),
    x
  );
}
var h, g;
function _() {
  return (_ = e(() => {
    ((h = u()), r(), d(), o(), f(), (g = l()));
  }))();
}
_();
export { m as AppgenSettingsDialog };
//# sourceMappingURL=appgen-settings-dialog-bc885c15867c.js.map
