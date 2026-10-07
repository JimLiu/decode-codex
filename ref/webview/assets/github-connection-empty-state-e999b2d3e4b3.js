import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $2 as t,
  GJt as n,
  KJt as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  Q2 as c,
  Rin as l,
  UPt as u,
  YPt as d,
  cfn as f,
  eln as p,
  f7t as m,
  m7t as h,
  sfn as g,
} from "./app-shared-122c56612a72.js";
import {
  Mqt as _,
  Trn as v,
  grn as y,
  jqt as b,
  mrn as x,
  yrn as S,
} from "./app-initial-69cd8dbddec5.js";
function C(e) {
  let t = (0, T.c)(11),
    { connectorId: r, disabled: o, reconnect: s } = e,
    c = h(n),
    u = l(),
    { status: f } = v(),
    [p, m] = (0, E.useState)(!1),
    g = p || f != null,
    _ = o || g,
    y;
  t[0] !== r || t[1] !== u || t[2] !== c
    ? ((y = () => {
        (m(!0),
          x(c, r)
            .catch(w)
            .then((e) => {
              if (e.status === `unavailable`) {
                c.get(d).danger(
                  u.formatMessage({
                    id: `environmentSetup.repositoryPicker.connectGithub.unavailable`,
                    defaultMessage: `GitHub could not be loaded. Try again`,
                    description: `Error when the GitHub plugin cannot be found to connect it from the environment repository picker`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `environmentSetup.repositoryPicker.connectGithub.unavailable`,
                    },
                  },
                );
                return;
              }
            })
            .finally(() => {
              m(!1);
            }));
      }),
      (t[0] = r),
      (t[1] = u),
      (t[2] = c),
      (t[3] = y))
    : (y = t[3]);
  let b;
  t[4] === s
    ? (b = t[5])
    : ((b = s
        ? (0, D.jsx)(a, {
            id: `restricted.environmentSetup.repositoryPicker.reconnectAction`,
            defaultMessage: `Reconnect GitHub`,
            description: `Starts GitHub plugin setup to reconnect the user's account`,
          })
        : (0, D.jsx)(a, {
            id: `restricted.environmentSetup.repositoryPicker.connectAction`,
            defaultMessage: `Connect GitHub`,
            description: `Starts GitHub plugin setup to connect the user's account`,
          })),
      (t[4] = s),
      (t[5] = b));
  let S;
  return (
    t[6] !== g || t[7] !== _ || t[8] !== y || t[9] !== b
      ? ((S = (0, D.jsx)(i, {
          "aria-busy": g,
          color: `accent`,
          disabled: _,
          loading: g,
          size: `dialog`,
          onClick: y,
          children: b,
        })),
        (t[6] = g),
        (t[7] = _),
        (t[8] = y),
        (t[9] = b),
        (t[10] = S))
      : (S = t[10]),
    S
  );
}
function w() {
  return { status: `unavailable` };
}
var T, E, D;
function O() {
  return (O = e(() => {
    ((T = g()), m(), (E = f()), o(), s(), u(), S(), r(), y(), (D = p()));
  }))();
}
function k(e) {
  let t = (0, j.c)(17),
    {
      connectorId: n,
      connectionMessage: r,
      connectionAction: o,
      disabled: s,
      reconnect: l,
      status: u,
      onRetry: d,
    } = e,
    f,
    p;
  if (u === `error`) {
    let e;
    (t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, M.jsx)(a, {
          id: `restricted.environmentSetup.repositoryPicker.connectionError`,
          defaultMessage: `GitHub connections couldn’t load`,
          description: `Error when GitHub connections cannot be loaded`,
        })),
        (t[0] = e))
      : (e = t[0]),
      (f = e));
    let n;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, M.jsx)(a, {
          id: `restricted.environmentSetup.repositoryPicker.retryConnection`,
          defaultMessage: `Try again`,
          description: `Retries loading GitHub connections`,
        })),
        (t[1] = n))
      : (n = t[1]);
    let r;
    (t[2] !== s || t[3] !== d
      ? ((r = (0, M.jsx)(i, {
          color: `accent`,
          disabled: s,
          onClick: d,
          size: `dialog`,
          children: n,
        })),
        (t[2] = s),
        (t[3] = d),
        (t[4] = r))
      : (r = t[4]),
      (p = r));
  } else if (u === `disabled`) {
    let e;
    (t[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, M.jsx)(a, {
          id: `restricted.environmentSetup.repositoryPicker.blockedGuidance`,
          defaultMessage: `GitHub isn’t enabled in this workspace<br></br>Ask a workspace admin to enable the GitHub plugin`,
          description: `Explains that the workspace administrator has disabled GitHub and how the user can request access. The br tag starts a new line.`,
          values: { br: A },
        })),
        (t[5] = e))
      : (e = t[5]),
      (f = e));
  } else {
    f = r;
    let e;
    (t[6] !== o || t[7] !== n || t[8] !== s || t[9] !== l
      ? ((e =
          o ?? (0, M.jsx)(C, { connectorId: n, disabled: s, reconnect: l })),
        (t[6] = o),
        (t[7] = n),
        (t[8] = s),
        (t[9] = l),
        (t[10] = e))
      : (e = t[10]),
      (p = e));
  }
  let m;
  t[11] === u
    ? (m = t[12])
    : ((m = u === `connect` ? (0, M.jsx)(c, {}) : void 0),
      (t[11] = u),
      (t[12] = m));
  let h;
  return (
    t[13] !== p || t[14] !== f || t[15] !== m
      ? ((h = (0, M.jsx)(b, {
          className: `flex-1 select-none`,
          title: null,
          description: f,
          actions: p,
          illustration: m,
          illustrationSize: `icon`,
        })),
        (t[13] = p),
        (t[14] = f),
        (t[15] = m),
        (t[16] = h))
      : (h = t[16]),
    h
  );
}
function A() {
  return (0, M.jsx)(`br`, {});
}
var j, M;
function N() {
  return (N = e(() => {
    ((j = g()), o(), s(), _(), t(), O(), (M = p()));
  }))();
}
export { N as n, k as t };
//# sourceMappingURL=github-connection-empty-state-e999b2d3e4b3.js.map
