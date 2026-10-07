import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $G as t,
  $S as n,
  COt as r,
  Dqt as i,
  EOt as a,
  Ey as o,
  Fy as s,
  GJt as ee,
  GS as c,
  HMt as l,
  Ijt as u,
  KJt as d,
  KNt as f,
  KS as p,
  Ljt as m,
  ME as h,
  Nin as g,
  Ny as _,
  Oin as v,
  PE as y,
  QG as b,
  QJt as te,
  Rin as ne,
  Ry as re,
  Ty as x,
  UPt as S,
  US as ie,
  WMt as C,
  WS as w,
  YPt as T,
  YS as E,
  ZJt as D,
  ZS as O,
  _Yt as ae,
  cfn as k,
  dYt as A,
  eC as oe,
  eln as j,
  f7t as M,
  gYt as N,
  m7t as P,
  sfn as F,
  tC as I,
  uYt as L,
  y7t as R,
  zy as z,
} from "./app-shared-122c56612a72.js";
import {
  $pt as se,
  Bmt as B,
  Gpt as V,
  Imt as H,
  Kpt as U,
  Lmt as W,
  Mmt as G,
  Nmt as K,
  Rmt as ce,
  US as q,
  VS as le,
  Xpt as ue,
  dY as J,
  emt as Y,
  fY as X,
  imt as de,
  jmt as Z,
  nmt as fe,
  omt as pe,
  rmt as me,
  smt as he,
  zmt as ge,
} from "./app-initial-69cd8dbddec5.js";
function _e(e) {
  let t = (0, be.c)(53),
    {
      open: r,
      onOpenChange: i,
      items: a,
      title: o,
      subtitle: s,
      confirmLabel: ee,
      cancelLabel: l,
      isPending: u,
      onConfirm: d,
      onCancel: f,
    } = e,
    m = u !== void 0 && u,
    g = ne(),
    v;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = {}), (t[0] = v))
    : (v = t[0]);
  let [y, b] = (0, xe.useState)(v),
    te = ce(a),
    S,
    C;
  (t[1] !== a || t[2] !== r
    ? ((S = () => {
        r && b(Object.fromEntries(ce(a).map(ve)));
      }),
      (C = [r, a]),
      (t[1] = a),
      (t[2] = r),
      (t[3] = S),
      (t[4] = C))
    : ((S = t[3]), (C = t[4])),
    (0, xe.useEffect)(S, C));
  let T;
  t[5] === y
    ? (T = t[6])
    : ((T = (e, t) => y[ye(e, t)] ?? !1), (t[5] = y), (t[6] = T));
  let E = te.filter(T);
  if (te.length === 0) return null;
  let D = O,
    ae = ie,
    k;
  t[7] === o
    ? (k = t[8])
    : ((k = (0, Q.jsx)(oe, { children: o })), (t[7] = o), (t[8] = k));
  let A;
  t[9] === s
    ? (A = t[10])
    : ((A = (0, Q.jsx)(n, { children: s })), (t[9] = s), (t[10] = A));
  let j;
  t[11] !== k || t[12] !== A
    ? ((j = (0, Q.jsx)(p, {
        className: `shrink-0`,
        children: (0, Q.jsx)(c, { title: k, subtitle: A }),
      })),
      (t[11] = k),
      (t[12] = A),
      (t[13] = j))
    : (j = t[13]);
  let M = p,
    N = x,
    P;
  t[14] !== g || t[15] !== m || t[16] !== y
    ? ((P = (e, t) => {
        let n = ye(e, t),
          r = y[n] ?? !1;
        return (0, Q.jsx)(
          _,
          {
            label: K(g, e),
            description: e.description,
            control: (e) =>
              (0, Q.jsx)(`div`, {
                className: `relative`,
                children: (0, Q.jsx)(re, {
                  ...e,
                  checked: r,
                  disabled: m,
                  onCheckedChange: (e) => {
                    b((t) => ({ ...t, [n]: e }));
                  },
                }),
              }),
          },
          n,
        );
      }),
      (t[14] = g),
      (t[15] = m),
      (t[16] = y),
      (t[17] = P))
    : (P = t[17]);
  let F = te.map(P),
    I;
  t[18] !== N || t[19] !== F
    ? ((I = (0, Q.jsx)(`div`, {
        className: `vertical-scroll-fade-mask min-h-0 overflow-y-auto pe-1`,
        children: (0, Q.jsx)(N, { children: F }),
      })),
      (t[18] = N),
      (t[19] = F),
      (t[20] = I))
    : (I = t[20]);
  let L;
  t[21] !== M || t[22] !== I
    ? ((L = (0, Q.jsx)(M, { className: `min-h-0 flex-1`, children: I })),
      (t[21] = M),
      (t[22] = I),
      (t[23] = L))
    : (L = t[23]);
  let R;
  t[24] !== f || t[25] !== i
    ? ((R = () => {
        (f?.(), i(!1));
      }),
      (t[24] = f),
      (t[25] = i),
      (t[26] = R))
    : (R = t[26]);
  let z;
  t[27] !== l || t[28] !== m || t[29] !== R
    ? ((z = (0, Q.jsx)(h, {
        color: `ghost`,
        disabled: m,
        onClick: R,
        children: l,
      })),
      (t[27] = l),
      (t[28] = m),
      (t[29] = R),
      (t[30] = z))
    : (z = t[30]);
  let se = E.length === 0,
    B;
  t[31] !== d || t[32] !== E
    ? ((B = () => {
        d(E);
      }),
      (t[31] = d),
      (t[32] = E),
      (t[33] = B))
    : (B = t[33]);
  let V;
  t[34] !== ee || t[35] !== m || t[36] !== se || t[37] !== B
    ? ((V = (0, Q.jsx)(h, {
        color: `primary`,
        loading: m,
        disabled: se,
        onClick: B,
        children: ee,
      })),
      (t[34] = ee),
      (t[35] = m),
      (t[36] = se),
      (t[37] = B),
      (t[38] = V))
    : (V = t[38]);
  let H;
  t[39] !== z || t[40] !== V
    ? ((H = (0, Q.jsx)(p, {
        className: `shrink-0`,
        children: (0, Q.jsxs)(w, { children: [z, V] }),
      })),
      (t[39] = z),
      (t[40] = V),
      (t[41] = H))
    : (H = t[41]);
  let U;
  t[42] !== ae || t[43] !== j || t[44] !== L || t[45] !== H
    ? ((U = (0, Q.jsxs)(ae, {
        className: `max-h-[min(720px,calc(100vh-64px))] overflow-hidden`,
        children: [j, L, H],
      })),
      (t[42] = ae),
      (t[43] = j),
      (t[44] = L),
      (t[45] = H),
      (t[46] = U))
    : (U = t[46]);
  let W;
  return (
    t[47] !== D || t[48] !== m || t[49] !== i || t[50] !== r || t[51] !== U
      ? ((W = (0, Q.jsx)(D, {
          open: r,
          onOpenChange: i,
          size: `default`,
          shouldIgnoreClickOutside: m,
          children: U,
        })),
        (t[47] = D),
        (t[48] = m),
        (t[49] = i),
        (t[50] = r),
        (t[51] = U),
        (t[52] = W))
      : (W = t[52]),
    W
  );
}
function ve(e, t) {
  return [ye(e, t), !0];
}
function ye(e, t) {
  return `${e.itemType}:${e.cwd ?? `home`}:${t}`;
}
var be, xe, Q;
function Se() {
  return (Se = e(() => {
    ((be = F()), (xe = k()), v(), y(), z(), I(), E(), s(), o(), W(), (Q = j()));
  }))();
}
function Ce() {
  return R(ge) === !1 ? (0, $.jsx)(we, {}) : null;
}
function we() {
  let e = (0, ke.c)(59),
    n = P(ee),
    a = t(),
    o = ne(),
    s = ae(),
    c = R(X),
    l = c?.root ?? null,
    d = C(de),
    f;
  e[0] === d ? (f = e[1]) : ((f = pe(d)), (e[0] = d), (e[1] = f));
  let p = f,
    m = me(),
    [h, _] = (0, Ae.useState)(null),
    v;
  e[2] !== l || e[3] !== p || e[4] !== m
    ? ((v = async () =>
        l == null
          ? []
          : (
              await ue({
                hostId: i,
                includeHome: !1,
                providers: p,
                sessionLimits: m,
                workspaceRoots: [l],
              })
            ).items.filter(Oe)),
      (e[2] = l),
      (e[3] = p),
      (e[4] = m),
      (e[5] = v))
    : (v = e[5]);
  let y = v,
    b = m?.maxSessionAgeMs,
    re = m?.maxSessionsPerSpace,
    x;
  e[6] !== l || e[7] !== p || e[8] !== b || e[9] !== re
    ? ((x = [`external-agent-config`, `detect`, `project`, l, p, b, re]),
      (e[6] = l),
      (e[7] = p),
      (e[8] = b),
      (e[9] = re),
      (e[10] = x))
    : (x = e[10]);
  let S = x,
    ie = l != null,
    w;
  e[11] !== y || e[12] !== S || e[13] !== ie
    ? ((w = { queryKey: S, staleTime: 0, enabled: ie, queryFn: y }),
      (e[11] = y),
      (e[12] = S),
      (e[13] = ie),
      (e[14] = w))
    : (w = e[14]);
  let { data: E, isError: D, isLoading: O, isSuccess: k } = A(w),
    oe;
  bb0: {
    if (E == null) {
      oe = void 0;
      break bb0;
    }
    let t;
    (e[15] === E ? (t = e[16]) : ((t = ce(H(E))), (e[15] = E), (e[16] = t)),
      (oe = t));
  }
  let j = oe,
    M;
  e[17] !== y || e[18] !== c?.projectId || e[19] !== n || e[20] !== m
    ? ((M = async (e) => {
        if (n.get(G) != null)
          throw Error(`External agent import already in progress`);
        let t = { hostId: i, items: e, startedAtMs: Date.now() };
        return (
          n.set(G, t),
          se(n, {
            hostId: i,
            items: e,
            projectId: c?.projectId,
            sessionLimits: m,
          })
            .then(() => y())
            .finally(() => {
              n.get(G) === t && n.set(G, null);
            })
        );
      }),
      (e[17] = y),
      (e[18] = c?.projectId),
      (e[19] = n),
      (e[20] = m),
      (e[21] = M))
    : (M = e[21]);
  let N;
  e[22] !== S || e[23] !== s
    ? ((N = async (e) => {
        (s.setQueryData(S, e),
          await Promise.all([
            U(s),
            s.refetchQueries({ queryKey: r(`codex-agents-md`) }),
          ]),
          _(De));
      }),
      (e[22] = S),
      (e[23] = s),
      (e[24] = N))
    : (N = e[24]);
  let F;
  e[25] !== o || e[26] !== n
    ? ((F = () => {
        (_(Ee),
          n.get(T).danger(
            o.formatMessage({
              id: `externalAgentConfig.projectImport.error`,
              defaultMessage: `Unable to import project settings`,
              description: `Toast shown when importing repo-scoped external agent config items fails`,
            }),
            {
              errorAnalytics: {
                toastId: `externalAgentConfig.projectImport.error`,
              },
            },
          ));
      }),
      (e[25] = o),
      (e[26] = n),
      (e[27] = F))
    : (F = e[27]);
  let I;
  e[28] !== N || e[29] !== F || e[30] !== M
    ? ((I = { mutationFn: M, onSuccess: N, onError: F }),
      (e[28] = N),
      (e[29] = F),
      (e[30] = M),
      (e[31] = I))
    : (I = e[31]);
  let L = te(I),
    z = l != null && h == null && (j?.length ?? 0) > 0,
    B;
  e[32] === n
    ? (B = e[33])
    : ((B = () => {
        (_(null), n.set(X, null));
      }),
      (e[32] = n),
      (e[33] = B));
  let V = B,
    W;
  e[34] !== D ||
  e[35] !== k ||
  e[36] !== l ||
  e[37] !== j?.length ||
  e[38] !== n
    ? ((W = () => {
        if (l != null) {
          if (D) {
            (_(null), n.set(X, null));
            return;
          }
          k && j?.length === 0 && (_(null), n.set(X, null));
        }
      }),
      (e[34] = D),
      (e[35] = k),
      (e[36] = l),
      (e[37] = j?.length),
      (e[38] = n),
      (e[39] = W))
    : (W = e[39]);
  let K = j?.length,
    q;
  if (
    (e[40] !== D || e[41] !== k || e[42] !== l || e[43] !== n || e[44] !== K
      ? ((q = [D, k, K, l, n]),
        (e[40] = D),
        (e[41] = k),
        (e[42] = l),
        (e[43] = n),
        (e[44] = K),
        (e[45] = q))
      : (q = e[45]),
    (0, Ae.useEffect)(W, q),
    l == null)
  )
    return null;
  let J;
  e[46] !== V || e[47] !== a || e[48] !== h
    ? ((J = (0, $.jsx)(le, {
        appName: u,
        codexHome: a,
        progress: h,
        onClose: V,
      })),
      (e[46] = V),
      (e[47] = a),
      (e[48] = h),
      (e[49] = J))
    : (J = e[49]);
  let Y;
  e[50] !== V || e[51] !== L || e[52] !== O || e[53] !== z || e[54] !== j
    ? ((Y =
        j == null
          ? null
          : (0, $.jsx)(_e, {
              open: z,
              onOpenChange: (e) => {
                e || V();
              },
              items: j,
              isPending: O || L.isPending,
              title: (0, $.jsx)(g, {
                id: `externalAgentConfig.projectImport.title`,
                defaultMessage: `Select settings to import`,
                description: `Dialog title for repo-scoped external agent config import`,
              }),
              subtitle: (0, $.jsx)(g, {
                id: `externalAgentConfig.projectImport.subtitle.appName`,
                defaultMessage: `{appName} found useful settings from another agent app`,
                description: `Dialog subtitle for repo-scoped external agent config import in the current app`,
                values: { appName: u },
              }),
              confirmLabel: (0, $.jsx)(g, {
                id: `externalAgentConfig.projectImport.confirm`,
                defaultMessage: `Continue`,
                description: `Confirm button label for repo-scoped external agent config import dialog`,
              }),
              cancelLabel: (0, $.jsx)(g, {
                id: `externalAgentConfig.projectImport.cancel`,
                defaultMessage: `Not now`,
                description: `Cancel button label for repo-scoped external agent config import dialog`,
              }),
              onConfirm: async (e) => {
                (_({ status: `running`, items: e }),
                  await L.mutateAsync(e).catch(Te));
              },
            })),
      (e[50] = V),
      (e[51] = L),
      (e[52] = O),
      (e[53] = z),
      (e[54] = j),
      (e[55] = Y))
    : (Y = e[55]);
  let Z;
  return (
    e[56] !== J || e[57] !== Y
      ? ((Z = (0, $.jsxs)($.Fragment, { children: [J, Y] })),
        (e[56] = J),
        (e[57] = Y),
        (e[58] = Z))
      : (Z = e[58]),
    Z
  );
}
function Te() {}
function Ee(e) {
  return e == null ? null : { ...e, status: `error` };
}
function De(e) {
  return e == null ? null : { ...e, status: `success` };
}
function Oe(e) {
  return e.cwd != null;
}
var ke, Ae, $;
function je() {
  return (je = e(() => {
    ((ke = F()),
      D(),
      L(),
      N(),
      M(),
      (Ae = k()),
      v(),
      m(),
      S(),
      b(),
      d(),
      f(),
      l(),
      a(),
      Se(),
      q(),
      Z(),
      Y(),
      V(),
      W(),
      he(),
      fe(),
      B(),
      J(),
      ($ = j()));
  }))();
}
je();
export { Ce as ProjectImportPromptHost };
//# sourceMappingURL=project-import-prompt-host-a0c4211527d2.js.map
