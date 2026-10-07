import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  J4 as n,
  ME as r,
  Oin as i,
  P$ as a,
  PE as o,
  QT as s,
  Rin as c,
  XT as l,
  _7t as u,
  eln as d,
  f7t as f,
  m7t as p,
  sfn as m,
  vtt as h,
} from "./app-shared-122c56612a72.js";
import { Pnt as g, _nt as _, jnt as v } from "./app-initial-69cd8dbddec5.js";
function y(e) {
  let i = (0, b.c)(13),
    { disabled: a, mcpAppId: o } = e,
    s = p(t),
    d = c();
  if (!u(v, o).availableDisplayModes?.includes(`fullscreen`)) return null;
  let f;
  i[0] === d
    ? (f = i[1])
    : ((f = d.formatMessage({
        id: `codex.mcpTool.openAppInTab`,
        defaultMessage: `Open app in tab`,
        description: `Opens an MCP app in a tab from its tool call row`,
      })),
      (i[0] = d),
      (i[1] = f));
  let m = f,
    h;
  i[2] !== o || i[3] !== s
    ? ((h = () => g(s, o, `fullscreen`)), (i[2] = o), (i[3] = s), (i[4] = h))
    : (h = i[4]);
  let _;
  i[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, x.jsx)(n, {})), (i[5] = _))
    : (_ = i[5]);
  let y;
  i[6] !== a || i[7] !== m || i[8] !== h
    ? ((y = (0, x.jsx)(r, {
        className: `relative`,
        "aria-label": m,
        color: `ghost`,
        disabled: a,
        size: `icon`,
        onClick: h,
        children: _,
      })),
      (i[6] = a),
      (i[7] = m),
      (i[8] = h),
      (i[9] = y))
    : (y = i[9]);
  let S;
  return (
    i[10] !== m || i[11] !== y
      ? ((S = (0, x.jsx)(l, { tooltipContent: m, children: y })),
        (i[10] = m),
        (i[11] = y),
        (i[12] = S))
      : (S = i[12]),
    S
  );
}
var b, x;
function S() {
  return (S = e(() => {
    ((b = m()), f(), i(), o(), h(), s(), _(), a(), (x = d()));
  }))();
}
export { S as n, y as t };
//# sourceMappingURL=open-button-5f6968470a3a.js.map
