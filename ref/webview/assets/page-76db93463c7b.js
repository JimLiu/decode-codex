import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  GG as n,
  Gkt as r,
  HMt as i,
  KG as a,
  Nin as o,
  Oin as s,
  Pkt as c,
  Y5t as l,
  cfn as u,
  eln as d,
  qMt as f,
  sfn as p,
} from "./app-shared-122c56612a72.js";
import { B0t as m, V0t as h } from "./app-initial-69cd8dbddec5.js";
import { n as g, t as _ } from "./page-layout-6151cc34cfc5.js";
import { f as v, s as y } from "./workspace-f4d3d9a660a8.js";
import { r as b, t as x } from "./contracts-d83307d0e4fe.js";
function S() {
  let e = (0, A.c)(10),
    r = (0, j.useContext)(n),
    i = (0, j.useSyncExternalStore)(k, O, w),
    a;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a =
        typeof window > `u` ? null : window.__oaiEpicNativeLaunch?.workspace()),
      (e[0] = a))
    : (a = e[0]);
  let s = a,
    c;
  if (r?.isLoading) {
    let t;
    (e[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, M.jsx)(E, {})), (e[1] = t))
      : (t = e[1]),
      (c = t));
  } else if (i == null) {
    let t;
    (e[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, M.jsx)(D, {})), (e[2] = t))
      : (t = e[2]),
      (c = t));
  } else if (r?.authMethod !== `chatgpt`) {
    let t;
    return (
      e[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, M.jsx)(`div`, { ref: C })), (e[3] = t))
        : (t = e[3]),
      t
    );
  } else if (r.userId == null || r.accountId == null) {
    let t;
    (e[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, M.jsx)(E, {})), (e[4] = t))
      : (t = e[4]),
      (c = t));
  } else if (s != null && s !== r.accountId) {
    let t;
    (e[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, M.jsx)(T, { workspaceId: s }, s)), (e[5] = t))
      : (t = e[5]),
      (c = t));
  } else {
    let n;
    return (
      e[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, M.jsx)(t, {
            to: window.__oaiEpicNativeLaunch?.destination() ?? `/epic/launch`,
            replace: !0,
          })),
          (e[6] = n))
        : (n = e[6]),
      n
    );
  }
  let l;
  e[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, M.jsx)(o, {
        id: `epic.launch.title`,
        defaultMessage: `Open Epic chart`,
        description: `Heading while a clinician opens an Epic chart in ChatGPT`,
      })),
      (e[7] = l))
    : (l = e[7]);
  let u;
  return (
    e[8] === c
      ? (u = e[9])
      : ((u = (0, M.jsx)(_, { showFooter: !1, title: l, children: c })),
        (e[8] = c),
        (e[9] = u)),
    u
  );
}
function C(e) {
  e != null && r();
}
function w() {
  return null;
}
function T(e) {
  let t = (0, A.c)(10),
    { workspaceId: n } = e,
    { data: r, error: i } = h(`always`),
    a = f(),
    o = (0, j.useRef)(!1),
    [s, c] = (0, j.useState)(!1),
    l;
  t[0] !== r || t[1] !== a || t[2] !== n
    ? ((l = () => {
        r != null &&
          !o.current &&
          ((o.current = !0), v(r, n, a).catch(() => c(!0)));
      }),
      (t[0] = r),
      (t[1] = a),
      (t[2] = n),
      (t[3] = l))
    : (l = t[3]);
  let u;
  t[4] !== i || t[5] !== s
    ? ((u = s || i != null ? (0, M.jsx)(D, {}) : (0, M.jsx)(E, {})),
      (t[4] = i),
      (t[5] = s),
      (t[6] = u))
    : (u = t[6]);
  let d;
  return (
    t[7] !== l || t[8] !== u
      ? ((d = (0, M.jsx)(`div`, { ref: l, children: u })),
        (t[7] = l),
        (t[8] = u),
        (t[9] = d))
      : (d = t[9]),
    d
  );
}
function E() {
  let e = (0, A.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, M.jsx)(`p`, {
          role: `status`,
          children: (0, M.jsx)(o, {
            id: `epic.launch.opening`,
            defaultMessage: `Opening chart…`,
            description: `Status while the clinician's chart is being opened`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function D() {
  let e = (0, A.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, M.jsx)(`p`, {
          role: `alert`,
          children: (0, M.jsx)(o, {
            id: `epic.launch.unavailable`,
            defaultMessage: `This chart could not be opened. Check that you’re signed in to the correct workspace, or reopen ChatGPT from the patient’s chart in Epic`,
            description: `Recovery guidance after a clinician's Epic chart handoff fails`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function O() {
  return window.__oaiEpicNativeLaunch?.get() ?? null;
}
function k(e) {
  return (
    window.addEventListener(x, e),
    () => window.removeEventListener(x, e)
  );
}
var A, j, M;
function N() {
  return (N = e(() => {
    ((A = p()),
      (j = u()),
      s(),
      l(),
      a(),
      c(),
      m(),
      g(),
      y(),
      i(),
      b(),
      (M = d()));
  }))();
}
N();
export { S as EpicLaunchPage };
//# sourceMappingURL=page-76db93463c7b.js.map
