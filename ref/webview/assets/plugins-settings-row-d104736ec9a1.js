import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bk as t,
  Fy as n,
  Ijt as r,
  Ljt as i,
  Nin as a,
  Ny as o,
  Oin as s,
  Rin as c,
  Rk as l,
  _7t as u,
  cfn as d,
  eln as f,
  f7t as p,
  gC as m,
  mC as h,
  sfn as g,
  zk as _,
} from "./app-shared-122c56612a72.js";
function v(e) {
  let n = (0, x.c)(19),
    { hostId: i } = e,
    s = c(),
    { data: d } = u(l, i),
    f;
  n[0] === i ? (f = n[1]) : ((f = { hostId: i }), (n[0] = i), (n[1] = f));
  let p = t(f),
    [m, g] = (0, S.useState)(!1);
  if (!d?.some(b)) return null;
  let _;
  n[2] === d ? (_ = n[3]) : ((_ = d.find(y)), (n[2] = d), (n[3] = _));
  let v = _,
    w;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, C.jsx)(a, {
        id: `settings.general.plugins.label`,
        defaultMessage: `Plugins`,
        description: `Label for the plugins setting`,
      })),
      (n[4] = w))
    : (w = n[4]);
  let T;
  n[5] === m
    ? (T = n[6])
    : ((T = m
        ? (0, C.jsx)(a, {
            id: `settings.general.plugins.restartNotice`,
            defaultMessage: `Restart {appName} to apply this change`,
            description: `Notice shown after changing the plugins setting`,
            values: { appName: r },
          })
        : (0, C.jsx)(a, {
            id: `settings.general.plugins.description`,
            defaultMessage: `Allow ChatGPT to use installed plugins`,
            description: `Description for the plugins setting`,
          })),
      (n[5] = m),
      (n[6] = T));
  let E = v?.enabled ?? !0,
    D = p.isPending,
    O;
  n[7] === p
    ? (O = n[8])
    : ((O = (e) => {
        p.mutate(
          { featureName: `plugins`, enabled: e },
          {
            onSuccess: () => {
              g(!0);
            },
          },
        );
      }),
      (n[7] = p),
      (n[8] = O));
  let k;
  n[9] === s
    ? (k = n[10])
    : ((k = s.formatMessage({
        id: `settings.general.plugins.toggle`,
        defaultMessage: `Toggle plugins`,
        description: `Aria label for the plugins setting toggle`,
      })),
      (n[9] = s),
      (n[10] = k));
  let A;
  n[11] !== p.isPending || n[12] !== E || n[13] !== O || n[14] !== k
    ? ((A = (0, C.jsx)(h, {
        checked: E,
        disabled: D,
        onChange: O,
        ariaLabel: k,
      })),
      (n[11] = p.isPending),
      (n[12] = E),
      (n[13] = O),
      (n[14] = k),
      (n[15] = A))
    : (A = n[15]);
  let j;
  return (
    n[16] !== T || n[17] !== A
      ? ((j = (0, C.jsx)(o, { label: w, description: T, control: A })),
        (n[16] = T),
        (n[17] = A),
        (n[18] = j))
      : (j = n[18]),
    j
  );
}
function y(e) {
  return e.name === `plugins`;
}
function b(e) {
  return e.name === `apps` && e.enabled;
}
var x, S, C;
function w() {
  return (w = e(() => {
    ((x = g()), p(), (S = d()), s(), i(), m(), _(), n(), (C = f()));
  }))();
}
export { w as n, v as t };
//# sourceMappingURL=plugins-settings-row-d104736ec9a1.js.map
