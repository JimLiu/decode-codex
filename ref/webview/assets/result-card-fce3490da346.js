import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  Ga as n,
  Hcn as r,
  Jct as i,
  Ka as a,
  LE as o,
  ME as s,
  Nin as c,
  Oin as l,
  P$ as u,
  PE as d,
  R7t as f,
  RE as p,
  Rin as m,
  Ucn as h,
  Yct as g,
  _7t as _,
  cfn as v,
  eln as y,
  f7t as b,
  m7t as x,
  sfn as S,
  y7t as C,
} from "./app-shared-122c56612a72.js";
import {
  Bln as w,
  LG as T,
  Mln as ee,
  Nln as E,
  QG as D,
  UG as O,
  WG as te,
  zG as k,
} from "./app-initial-69cd8dbddec5.js";
import { Du as ne, Ou as A } from "./app-primary-1a9a7a89414a.js";
import {
  a as j,
  i as re,
  n as ie,
  r as ae,
  t as oe,
} from "./result-values-9b5b29c0f518.js";
function M(e) {
  let t = (0, I.c)(85),
    {
      actions: n,
      expanded: r,
      onToggle: l,
      configuration: u,
      details: d,
      onOpen: f,
    } = e,
    p = r !== void 0 && r,
    h = m(),
    g = C(te),
    _;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, R.jsx)(ne, { className: `icon-sm shrink-0` })), (t[0] = _))
    : (_ = t[0]);
  let v;
  t[1] === d.name
    ? (v = t[2])
    : ((v = (0, R.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-2 text-size-chat font-medium text-default`,
        children: [
          _,
          (0, R.jsx)(`span`, { className: `truncate`, children: d.name }),
        ],
      })),
      (t[1] = d.name),
      (t[2] = v));
  let y;
  t[3] !== p || t[4] !== h || t[5] !== f || t[6] !== l
    ? ((y =
        f == null
          ? null
          : (0, R.jsx)(s, {
              "aria-expanded": p,
              "aria-label": p
                ? h.formatMessage({
                    id: `environmentSetup.result.collapse`,
                    defaultMessage: `Minimize environment settings`,
                    description: `Hide the environment settings panel while keeping its draft edits`,
                  })
                : h.formatMessage({
                    id: `restricted.environmentSetup.result.open`,
                    defaultMessage: `Open environment settings`,
                    description: `Accessible label for opening the environment settings panel from its inline setup summary`,
                  }),
              color: `ghost`,
              size: `compact`,
              onClick: l ?? (() => f()),
              children: (0, R.jsx)(o, { asset: p ? a : i }),
            })),
      (t[3] = p),
      (t[4] = h),
      (t[5] = f),
      (t[6] = l),
      (t[7] = y))
    : (y = t[7]);
  let b;
  t[8] !== v || t[9] !== y
    ? ((b = (0, R.jsxs)(`div`, {
        className: `mb-3 flex items-center justify-between gap-2`,
        children: [v, y],
      })),
      (t[8] = v),
      (t[9] = y),
      (t[10] = b))
    : (b = t[10]);
  let x;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, R.jsx)(c, {
        id: `restricted.environmentSetup.result.repositories`,
        defaultMessage: `Repository`,
        description: `Label for repositories in an environment setup result`,
      })),
      (t[11] = x))
    : (x = t[11]);
  let S;
  t[12] !== d.repositories[0] || t[13] !== d.repositories.length
    ? ((S =
        d.repositories.length === 1
          ? d.repositories[0]
          : (0, R.jsx)(c, {
              id: `restricted.environmentSetup.result.repositoryCount`,
              defaultMessage: `{count, plural, =0 {None} one {# repository} other {# repositories}}`,
              description: `Summary for an environment with zero or multiple repositories`,
              values: { count: d.repositories.length },
            })),
      (t[12] = d.repositories[0]),
      (t[13] = d.repositories.length),
      (t[14] = S))
    : (S = t[14]);
  let w;
  t[15] === f
    ? (w = t[16])
    : ((w = f == null ? void 0 : () => f(`repositories`)),
      (t[15] = f),
      (t[16] = w));
  let T;
  t[17] !== S || t[18] !== w
    ? ((T = (0, R.jsx)(F, { label: x, value: S, onOpen: w })),
      (t[17] = S),
      (t[18] = w),
      (t[19] = T))
    : (T = t[19]);
  let E;
  t[20] !== d.runtime || t[21] !== f
    ? ((E =
        d.runtime == null
          ? null
          : (0, R.jsx)(F, {
              label: (0, R.jsx)(c, {
                id: `restricted.environmentSetup.result.runtime`,
                defaultMessage: `Runtime`,
                description: `Label for the runtime in an environment setup result`,
              }),
              value: d.runtime,
              onOpen: f,
            })),
      (t[20] = d.runtime),
      (t[21] = f),
      (t[22] = E))
    : (E = t[22]);
  let D;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, R.jsx)(c, {
        id: `restricted.environmentSetup.result.secrets`,
        defaultMessage: `Secrets`,
        description: `Label for network secrets in an environment setup result`,
      })),
      (t[23] = D))
    : (D = t[23]);
  let O;
  t[24] !== d.secretNames[0] || t[25] !== d.secretNames.length
    ? ((O =
        d.secretNames.length === 1
          ? d.secretNames[0]
          : (0, R.jsx)(c, {
              id: `restricted.environmentSetup.result.secretCount`,
              defaultMessage: `{count, plural, =0 {None} one {# secret} other {# secrets}}`,
              description: `Summary for an environment with zero or multiple secrets; values are never displayed`,
              values: { count: d.secretNames.length },
            })),
      (t[24] = d.secretNames[0]),
      (t[25] = d.secretNames.length),
      (t[26] = O))
    : (O = t[26]);
  let k;
  t[27] === f
    ? (k = t[28])
    : ((k = f == null ? void 0 : () => f(`secrets`)), (t[27] = f), (t[28] = k));
  let A;
  t[29] !== O || t[30] !== k
    ? ((A = (0, R.jsx)(F, { label: D, value: O, onOpen: k })),
      (t[29] = O),
      (t[30] = k),
      (t[31] = A))
    : (A = t[31]);
  let j;
  t[32] !== u ||
  t[33] !== d.outboundIdentityRequirements ||
  t[34] !== f ||
  t[35] !== g
    ? ((j =
        g && d.outboundIdentityRequirements != null
          ? (0, R.jsx)(F, {
              label: (0, R.jsx)(c, {
                id: `restricted.environmentSetup.result.outboundIdentity`,
                defaultMessage: `Outbound identity`,
                description: `Connection aliases and IDs in the saved environment configuration`,
              }),
              value:
                d.outboundIdentityRequirements.length === 1
                  ? (0, R.jsx)(ae, {
                      configuration: u,
                      requirement: d.outboundIdentityRequirements[0],
                    })
                  : (0, R.jsx)(c, {
                      id: `restricted.environmentSetup.result.connectionCount`,
                      defaultMessage: `{count, plural, =0 {None} one {# connection} other {# connections}}`,
                      description: `Summary for an environment with zero or multiple outbound identity connections`,
                      values: { count: d.outboundIdentityRequirements.length },
                    }),
              onOpen: f == null ? void 0 : () => f(`connections`),
            })
          : null),
      (t[32] = u),
      (t[33] = d.outboundIdentityRequirements),
      (t[34] = f),
      (t[35] = g),
      (t[36] = j))
    : (j = t[36]);
  let M;
  t[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, R.jsx)(c, {
        id: `restricted.environmentSetup.result.network`,
        defaultMessage: `Network`,
        description: `Label for network access in an environment setup result`,
      })),
      (t[37] = M))
    : (M = t[37]);
  let N;
  t[38] === d.networkPolicy
    ? (N = t[39])
    : ((N = (0, R.jsx)(oe, { policy: d.networkPolicy })),
      (t[38] = d.networkPolicy),
      (t[39] = N));
  let P;
  t[40] === f
    ? (P = t[41])
    : ((P = f == null ? void 0 : () => f(`network`)), (t[40] = f), (t[41] = P));
  let L;
  t[42] !== N || t[43] !== P
    ? ((L = (0, R.jsx)(F, { label: M, value: N, onOpen: P })),
      (t[42] = N),
      (t[43] = P),
      (t[44] = L))
    : (L = t[44]);
  let z;
  t[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, R.jsx)(c, {
        id: `restricted.environmentSetup.result.installScript`,
        defaultMessage: `Install script`,
        description: `Label for installation commands in an environment setup summary`,
      })),
      (t[45] = z))
    : (z = t[45]);
  let B;
  t[46] === d.setupScript
    ? (B = t[47])
    : ((B = (0, R.jsx)(re, { script: d.setupScript })),
      (t[46] = d.setupScript),
      (t[47] = B));
  let V;
  t[48] === f
    ? (V = t[49])
    : ((V = f == null ? void 0 : () => f(`scripts`)), (t[48] = f), (t[49] = V));
  let H;
  t[50] !== B || t[51] !== V
    ? ((H = (0, R.jsx)(F, { label: z, value: B, onOpen: V })),
      (t[50] = B),
      (t[51] = V),
      (t[52] = H))
    : (H = t[52]);
  let U;
  t[53] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, R.jsx)(c, {
        id: `restricted.environmentSetup.result.startSkill`,
        defaultMessage: `Start skill`,
        description: `Label for startup instructions in an environment setup summary`,
      })),
      (t[53] = U))
    : (U = t[53]);
  let W;
  t[54] === d.startSkill
    ? (W = t[55])
    : ((W = (0, R.jsx)(re, { script: d.startSkill })),
      (t[54] = d.startSkill),
      (t[55] = W));
  let G;
  t[56] === f
    ? (G = t[57])
    : ((G = f == null ? void 0 : () => f(`scripts`)), (t[56] = f), (t[57] = G));
  let K;
  t[58] !== W || t[59] !== G
    ? ((K = (0, R.jsx)(F, { label: U, value: W, onOpen: G })),
      (t[58] = W),
      (t[59] = G),
      (t[60] = K))
    : (K = t[60]);
  let q;
  t[61] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, R.jsx)(c, {
        id: `restricted.environmentSetup.result.access`,
        defaultMessage: `Access`,
        description: `Label for access in an environment setup result`,
      })),
      (t[61] = q))
    : (q = t[61]);
  let J;
  t[62] === d.access
    ? (J = t[63])
    : ((J =
        d.access === `private`
          ? (0, R.jsx)(c, {
              id: `restricted.environmentSetup.result.access.private`,
              defaultMessage: `Private`,
              description: `Private access value in an environment setup result`,
            })
          : (0, R.jsx)(ie, {})),
      (t[62] = d.access),
      (t[63] = J));
  let Y;
  t[64] === f
    ? (Y = t[65])
    : ((Y = f == null ? void 0 : () => f(`privacy`)), (t[64] = f), (t[65] = Y));
  let X;
  t[66] !== J || t[67] !== Y
    ? ((X = (0, R.jsx)(F, { label: q, value: J, onOpen: Y })),
      (t[66] = J),
      (t[67] = Y),
      (t[68] = X))
    : (X = t[68]);
  let Z;
  t[69] !== E ||
  t[70] !== A ||
  t[71] !== j ||
  t[72] !== L ||
  t[73] !== H ||
  t[74] !== K ||
  t[75] !== X ||
  t[76] !== T
    ? ((Z = (0, R.jsxs)(`dl`, {
        className: `grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-size-chat-sm`,
        children: [T, E, A, j, L, H, K, X],
      })),
      (t[69] = E),
      (t[70] = A),
      (t[71] = j),
      (t[72] = L),
      (t[73] = H),
      (t[74] = K),
      (t[75] = X),
      (t[76] = T),
      (t[77] = Z))
    : (Z = t[77]);
  let Q;
  t[78] !== n || t[79] !== u
    ? ((Q =
        n != null || u == null
          ? (0, R.jsx)(`div`, {
              className: `mt-3 border-t border-default pt-2 text-size-chat-sm text-codex-description empty:hidden`,
              children:
                n ??
                (0, R.jsx)(c, {
                  id: `restricted.environmentSetup.result.prototype`,
                  defaultMessage: `Prototype draft — execution and validation are not connected yet`,
                  description: `Notice that a prototype environment result is not yet runnable`,
                }),
            })
          : null),
      (t[78] = n),
      (t[79] = u),
      (t[80] = Q))
    : (Q = t[80]);
  let $;
  return (
    t[81] !== Z || t[82] !== Q || t[83] !== b
      ? (($ = (0, R.jsx)(ee, {
          className: `my-2`,
          children: (0, R.jsxs)(`div`, {
            className: `px-4 py-3`,
            children: [b, Z, Q],
          }),
        })),
        (t[81] = Z),
        (t[82] = Q),
        (t[83] = b),
        (t[84] = $))
      : ($ = t[84]),
    $
  );
}
function N(e) {
  let n = (0, I.c)(5),
    { details: r } = e,
    i = x(t).value,
    a = C(z),
    o = _(T, i.routeKind === `local-thread` ? i.conversationId : null),
    s;
  return (
    n[0] !== o ||
    n[1] !== r ||
    n[2] !== a?.setupScript ||
    n[3] !== a?.startSkill
      ? ((s =
          o == null
            ? (0, R.jsx)(M, {
                details: {
                  ...r,
                  setupScript: a?.setupScript,
                  startSkill: a?.startSkill,
                  networkPolicy: r.networkDomains?.length
                    ? {
                        type: `restricted`,
                        egress_rules: r.networkDomains.map(P),
                      }
                    : { type: r.networkEnabled ? `unrestricted` : `disabled` },
                },
              })
            : null),
        (n[0] = o),
        (n[1] = r),
        (n[2] = a?.setupScript),
        (n[3] = a?.startSkill),
        (n[4] = s))
      : (s = n[4]),
    s
  );
}
function P(e) {
  return { host: e };
}
function F(e) {
  let t = (0, I.c)(19),
    { label: n, value: i, onOpen: a } = e,
    o = (0, L.useId)(),
    s = (0, L.useId)(),
    c = a != null && `select-none`,
    l;
  t[0] === c
    ? (l = t[1])
    : ((l = r(`relative col-span-2 grid grid-cols-subgrid items-center`, c)),
      (t[0] = c),
      (t[1] = l));
  let u;
  t[2] !== n || t[3] !== o
    ? ((u = (0, R.jsx)(`dt`, {
        id: o,
        className: `text-secondary`,
        children: n,
      })),
      (t[2] = n),
      (t[3] = o),
      (t[4] = u))
    : (u = t[4]);
  let d;
  t[5] !== i || t[6] !== s
    ? ((d = (0, R.jsx)(`span`, {
        id: s,
        className: `min-w-0 flex-1 truncate`,
        children: i,
      })),
      (t[5] = i),
      (t[6] = s),
      (t[7] = d))
    : (d = t[7]);
  let f;
  t[8] !== o || t[9] !== a || t[10] !== s
    ? ((f =
        a == null
          ? null
          : (0, R.jsx)(E, { "aria-labelledby": `${o} ${s}`, onClick: a })),
      (t[8] = o),
      (t[9] = a),
      (t[10] = s),
      (t[11] = f))
    : (f = t[11]);
  let p;
  t[12] !== d || t[13] !== f
    ? ((p = (0, R.jsxs)(`dd`, {
        className: `flex min-w-0 items-center text-default`,
        children: [d, f],
      })),
      (t[12] = d),
      (t[13] = f),
      (t[14] = p))
    : (p = t[14]);
  let m;
  return (
    t[15] !== l || t[16] !== u || t[17] !== p
      ? ((m = (0, R.jsxs)(`div`, { className: l, children: [u, p] })),
        (t[15] = l),
        (t[16] = u),
        (t[17] = p),
        (t[18] = m))
      : (m = t[18]),
    m
  );
}
var I, L, R, z;
function B() {
  return (B = e(() => {
    ((I = S()),
      g(),
      n(),
      h(),
      b(),
      (L = v()),
      l(),
      d(),
      p(),
      w(),
      A(),
      u(),
      k(),
      O(),
      j(),
      (R = y()),
      (z = f(t, ({ get: e, scope: t }) => {
        let n = t.value;
        return n.routeKind === `local-thread` ? e(D, n.conversationId) : null;
      })));
  }))();
}
export { M as n, B as r, N as t };
//# sourceMappingURL=result-card-fce3490da346.js.map
