import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  $k as n,
  B5t as r,
  KS as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  QMt as l,
  US as u,
  WS as d,
  Y5t as f,
  YS as p,
  ZS as m,
  cfn as h,
  eA as g,
  eC as _,
  eln as v,
  f7t as y,
  i7t as b,
  ikt as x,
  lkt as S,
  mkt as C,
  n7t as w,
  rNt as T,
  sfn as E,
  skt as D,
  tC as O,
  y7t as k,
} from "./app-shared-122c56612a72.js";
import {
  $qt as A,
  K_n as j,
  Qqt as M,
  X_n as N,
  gv as P,
  hv as F,
} from "./app-initial-69cd8dbddec5.js";
import { n as I, t as L } from "./create-dialog-cc02caf73714.js";
function R() {
  let e = (0, z.c)(21),
    s = w(),
    c = (0, B.useRef)(!1),
    l = b(),
    f = k(j),
    p = k(D),
    h = k(T),
    g = k(x),
    v = k(S),
    y;
  e[0] !== g || e[1] !== s.state || e[2] !== l || e[3] !== v
    ? ((y = () => {
        let e = F.safeParse(s.state).data?.cloudEnvironmentCreateOrigin;
        !c.current && e?.accountId === g && e?.userId === v
          ? l(-1)
          : l(`/`, { replace: !0 });
      }),
      (e[0] = g),
      (e[1] = s.state),
      (e[2] = l),
      (e[3] = v),
      (e[4] = y))
    : (y = e[4]);
  let C = y;
  if (s.search !== `` || s.hash !== ``) {
    let t;
    return (
      e[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, V.jsx)(r, { to: `/`, replace: !0 })), (e[5] = t))
        : (t = e[5]),
      t
    );
  }
  if (!p || h) {
    let t;
    return (
      e[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, V.jsx)(M, {})), (e[6] = t))
        : (t = e[6]),
      t
    );
  }
  if (!f || g == null || v == null || n?.environmentConfigs == null) {
    let n;
    e[7] === C
      ? (n = e[8])
      : ((n = (e) => {
          e || C();
        }),
        (e[7] = C),
        (e[8] = n));
    let r;
    e[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, V.jsx)(_, {
          children: (0, V.jsx)(o, {
            id: `cloudEnvironments.createLink.unavailableTitle`,
            defaultMessage: `Cloud environments unavailable`,
            description: `Title shown when a cloud environment setup link is opened in an unsupported account or client`,
          }),
        })),
        (e[9] = r))
      : (r = e[9]);
    let s;
    e[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (0, V.jsxs)(i, {
          children: [
            r,
            (0, V.jsx)(t, {
              children: (0, V.jsx)(o, {
                id: `cloudEnvironments.createLink.unavailableDescription`,
                defaultMessage: `Cloud environment setup isn't available in this workspace`,
                description: `Explains that the current workspace cannot open the cloud environment repository picker`,
              }),
            }),
          ],
        })),
        (e[10] = s))
      : (s = e[10]);
    let c;
    e[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((c = (0, V.jsx)(o, {
          id: `cloudEnvironments.createLink.close`,
          defaultMessage: `Close`,
          description: `Closes the unavailable cloud environment setup dialog`,
        })),
        (e[11] = c))
      : (c = e[11]);
    let l;
    e[12] === C
      ? (l = e[13])
      : ((l = (0, V.jsxs)(u, {
          children: [
            s,
            (0, V.jsx)(i, {
              children: (0, V.jsx)(d, {
                children: (0, V.jsx)(a, {
                  color: `primary`,
                  onClick: C,
                  type: `button`,
                  children: c,
                }),
              }),
            }),
          ],
        })),
        (e[12] = C),
        (e[13] = l));
    let f;
    return (
      e[14] !== n || e[15] !== l
        ? ((f = (0, V.jsx)(m, { open: !0, onOpenChange: n, children: l })),
          (e[14] = n),
          (e[15] = l),
          (e[16] = f))
        : (f = e[16]),
      f
    );
  }
  let E = `${g}:${v}`,
    O;
  e[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = () => {
        c.current = !0;
      }),
      (e[17] = O))
    : (O = e[17]);
  let A;
  return (
    e[18] !== C || e[19] !== E
      ? ((A = (0, V.jsx)(L, { onClose: C, onStartSetup: O }, E)),
        (e[18] = C),
        (e[19] = E),
        (e[20] = A))
      : (A = e[20]),
    A
  );
}
var z, B, V;
function H() {
  return (H = e(() => {
    ((z = E()),
      y(),
      (B = h()),
      s(),
      f(),
      C(),
      N(),
      c(),
      O(),
      p(),
      A(),
      g(),
      l(),
      I(),
      P(),
      (V = v()));
  }))();
}
H();
export { R as CloudEnvironmentCreateRoute };
//# sourceMappingURL=create-route-e7982104f6aa.js.map
