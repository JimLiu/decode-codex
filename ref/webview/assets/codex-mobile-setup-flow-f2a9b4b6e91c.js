import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $Rt as n,
  Dqt as r,
  EOt as i,
  GJt as a,
  KJt as o,
  KNt as s,
  MKt as c,
  Nin as l,
  Oin as u,
  QJt as d,
  QMt as f,
  SOt as p,
  XNt as m,
  XWt as h,
  Y5t as g,
  YWt as ee,
  ZJt as _,
  ZNt as v,
  ZRt as y,
  _7t as b,
  cfn as x,
  cq as S,
  dq as C,
  eln as w,
  f7t as T,
  i7t as te,
  j7t as ne,
  k7t as E,
  lq as re,
  m7t as ie,
  mPt as ae,
  oq as D,
  pPt as O,
  sfn as k,
  sq as oe,
  y7t as se,
} from "./app-shared-122c56612a72.js";
import {
  F_ as A,
  I_ as j,
  L_ as M,
  M_ as N,
  N_ as ce,
  P_ as le,
  R_ as P,
  S_n as F,
  __n as ue,
  bHt as I,
  b_n as L,
  eyn as R,
  f_n as de,
  g_n as fe,
  h_n as pe,
  m_n as z,
  tyn as B,
  w_n as V,
  xHt as H,
  y_n as U,
} from "./app-initial-69cd8dbddec5.js";
import { It as W, Rt as G } from "./app-primary-1a9a7a89414a.js";
import {
  a as K,
  c as me,
  i as q,
  l as J,
  n as Y,
  t as he,
} from "./codex-mobile-setup-dialog-bdb46f38556e.js";
function ge(e, t) {
  if (e != null) return t == null ? e : e.filter((e) => e.clientId !== t);
}
function _e(e, t) {
  return e?.some((e) => !t.has(e.clientId)) === !0;
}
function X(e, t) {
  return e == null || !_e(e, t)
    ? null
    : t.size === 0 && e.length === 1
      ? `connected`
      : `dismiss`;
}
function Z() {
  return (Z = e(() => {}))();
}
function ve({
  existingClientIds: e,
  hostId: t,
  localRemoteControlClientId: n,
  waiting: r,
}) {
  return JSON.stringify({
    existingClientIds: e == null ? null : Array.from(e).sort(),
    hostId: t,
    localRemoteControlClientId: n,
    waiting: r,
  });
}
var ye, be, xe, Se, Ce;
function we() {
  return (we = e(() => {
    (T(),
      D(),
      o(),
      ae(),
      f(),
      U(),
      (ye = 3e4),
      (be = ne(a, ({ get: e, scope: n }) => {
        let r = O(e, `local_remote_control_environment_id`) ?? null,
          i = !e(t, `2055603567`);
        return {
          queryKey: [`remote-control-clients`, r, i],
          queryFn: () => L(n, r, { includeBrowserClients: i }),
          staleTime: ye,
        };
      })),
      (xe = E(a, (e, { get: t, scope: n }) => {
        let r = t(S, e),
          i = r?.environmentId;
        return {
          enabled: i != null,
          queryKey: [
            `remote-control-clients`,
            `app-server`,
            e,
            r?.installationId,
          ],
          queryFn: () =>
            i == null ? Promise.resolve([]) : L(n, i, { appServerHostId: e }),
          staleTime: ye,
        };
      })),
      (Se = E(a, (e, { get: n, scope: r }) => {
        let i = O(n, `local_remote_control_environment_id`) ?? null,
          a = !n(t, `2055603567`);
        return {
          enabled: e,
          queryKey: [`remote-control-clients`, i, a],
          queryFn: () => L(r, i, { includeBrowserClients: a }),
          refetchInterval: e ? 1e3 : !1,
          staleTime: 0,
        };
      })),
      (Ce = E(
        a,
        (
          {
            existingClientIds: e,
            hostId: n,
            localRemoteControlClientId: r,
            waiting: i,
          },
          { get: a, queryClient: o, scope: s },
        ) => {
          let c = null,
            l = null,
            u = !a(t, `2055603567`);
          if (i && n == null)
            c = O(a, `local_remote_control_environment_id`) ?? null;
          else if (i) {
            let e = a(S, n);
            ((c = e?.environmentId), (l = e?.installationId));
          }
          let d = [
            `remote-control-clients`,
            `waiting-for-added`,
            n,
            u,
            n == null ? c : l,
            e == null ? null : Array.from(e).sort(),
            r,
          ];
          return {
            enabled: i && e != null && (n == null || c != null),
            gcTime: 0,
            queryKey: d,
            queryFn: async () => {
              let t = o.getQueryData(d);
              if (t != null || e == null) return t ?? null;
              let i = await L(s, c ?? null, {
                appServerHostId: n ?? void 0,
                includeBrowserClients: u,
              });
              return (
                n != null &&
                  o.setQueryData(
                    [`remote-control-clients`, `app-server`, n, l],
                    i,
                  ),
                X(ge(i, r), e)
              );
            },
            refetchInterval: (e) => (i && e.state.data == null ? 1e3 : !1),
            staleTime: 0,
          };
        },
        { key: ve },
      )));
  }))();
}
async function Te(e, t, n) {
  if (!n) return Ee(e, t, !1);
  re(e, t, !1);
  let r = C(e, t, { ignoreCurrentError: !0 });
  try {
    let n = Ee(e, t, !0);
    return await Promise.race([r, n.then(() => r)]);
  } catch (n) {
    throw (re(e, t, !0), n);
  }
}
async function Ee(e, t, n) {
  return t === `local`
    ? (await p(`set-local-remote-control-enabled`, { params: { enabled: n } }),
      j(e, n, { force: !0 }))
    : P(e, t, n);
}
function De() {
  return (De = e(() => {
    (M(), D(), s(), i(), A());
  }))();
}
function Oe({
  isMfaSetupRequiredError: e,
  mfaSetupRequired: t,
  remoteControlStatus: n,
}) {
  return Me(n) || e ? `initial` : t ? `mfa-required` : void 0;
}
function ke({
  initialRemoteControlStatus: e,
  isMfaSetupRequiredError: t,
  mfaSetupRequired: n,
  remoteControlStatus: r,
  setupStepDebugOverride: i,
}) {
  return t || !!n || Me(r) || Me(e) || i !== `auto`;
}
function Ae({
  remoteControlHostEnabled: e,
  hasEnrolledRemoteControlClient: t,
}) {
  return e ? (t ? `connected` : `waiting`) : `initial`;
}
function je(e) {
  return e.some((e) => e instanceof F);
}
function Me(e) {
  switch (e) {
    case `disabled`:
    case `errored`:
      return !0;
    case `connecting`:
    case `connected`:
      return !1;
  }
}
function Ne() {
  return (Ne = e(() => {
    V();
  }))();
}
function Pe(e) {
  let t = (0, Le.c)(76),
    { initialStep: i, onClose: o, variant: s } = e,
    c = ie(a),
    l = te(),
    u = (0, Q.useRef)(null),
    f = b(oe, r),
    p = se(me) ?? `auto`,
    m = se(de),
    [g, _] = (0, Q.useState)(i ?? null),
    [y, x] = (0, Q.useState)(null),
    [S] = v(`local_remote_control_client_id`),
    C;
  t[0] !== f || t[1] !== g || t[2] !== m.data
    ? ((C =
        g ??
        Ae({
          remoteControlHostEnabled: f,
          hasEnrolledRemoteControlClient: m.data,
        })),
      (t[0] = f),
      (t[1] = g),
      (t[2] = m.data),
      (t[3] = C))
    : (C = t[3]);
  let w = C,
    T = b(Se, w === `waiting`),
    ne = ge(T.data, S),
    E = se(ue),
    re =
      w === `waiting` && (y == null ? ne?.length : _e(ne, y)) ? `connected` : w,
    ae = se(fe),
    D =
      p === `auto` ? (w === `mfa-required` && ae.data ? `allow-host` : re) : p,
    O;
  t[4] !== D || t[5] !== c || t[6] !== s
    ? ((O = (e) => {
        n(c, ee, { action: e, step: D, surface: s });
      }),
      (t[4] = D),
      (t[5] = c),
      (t[6] = s),
      (t[7] = O))
    : (O = t[7]);
  let k = O,
    A,
    j;
  (t[8] !== D || t[9] !== c || t[10] !== s
    ? ((A = () => {
        let e = `${s}:${D}`;
        u.current !== e && ((u.current = e), n(c, h, { step: D, surface: s }));
      }),
      (j = [D, c, s]),
      (t[8] = D),
      (t[9] = c),
      (t[10] = s),
      (t[11] = A),
      (t[12] = j))
    : ((A = t[11]), (j = t[12])),
    (0, Q.useEffect)(A, j));
  let M;
  t[13] === c ? (M = t[14]) : ((M = () => pe(c)), (t[13] = c), (t[14] = M));
  let N;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (e) => {
        _(e ? `mfa-required` : `allow-host`);
      }),
      (t[15] = N))
    : (N = t[15]);
  let P;
  t[16] === M
    ? (P = t[17])
    : ((P = { mutationFn: M, onSuccess: N }), (t[16] = M), (t[17] = P));
  let F = d(P),
    I;
  t[18] === c
    ? (I = t[19])
    : ((I = async () => {
        await Te(c, r, !0);
        let e = c.query.snapshot(be);
        return (
          await e.invalidate({ exact: !0, refetchType: `none` }),
          e.fetch()
        );
      }),
      (t[18] = c),
      (t[19] = I));
  let L;
  t[20] === S
    ? (L = t[21])
    : ((L = (e) => {
        (x(new Set(ge(e, S)?.map(Fe))), _(`waiting`));
      }),
      (t[20] = S),
      (t[21] = L));
  let R;
  t[22] === c
    ? (R = t[23])
    : ((R = (e) => {
        le(c, e);
      }),
      (t[22] = c),
      (t[23] = R));
  let z;
  t[24] !== R || t[25] !== I || t[26] !== L
    ? ((z = { mutationFn: I, onSuccess: L, onError: R }),
      (t[24] = R),
      (t[25] = I),
      (t[26] = L),
      (t[27] = z))
    : (z = t[27]);
  let B = d(z),
    V;
  t[28] !== B || t[29] !== k
    ? ((V = () => {
        (k(`allow_host`), B.mutate());
      }),
      (t[28] = B),
      (t[29] = k),
      (t[30] = V))
    : (V = t[30]);
  let H = V,
    U;
  t[31] !== B.error ||
  t[32] !== F.error ||
  t[33] !== E.error ||
  t[34] !== T.error ||
  t[35] !== m.error
    ? ((U = je([m.error, T.error, E.error, F.error, B.error])),
      (t[31] = B.error),
      (t[32] = F.error),
      (t[33] = E.error),
      (t[34] = T.error),
      (t[35] = m.error),
      (t[36] = U))
    : (U = t[36]);
  let W = U,
    G,
    K;
  (t[37] !== l || t[38] !== W
    ? ((G = () => {
        W && l(`/login`, { replace: !0 });
      }),
      (K = [l, W]),
      (t[37] = l),
      (t[38] = W),
      (t[39] = G),
      (t[40] = K))
    : ((G = t[39]), (K = t[40])),
    (0, Q.useEffect)(G, K));
  let q = F.isPending || B.isPending || (E.data === `required` && ae.isLoading),
    J;
  t[41] !== B.error || t[42] !== B.isError
    ? ((J = B.isError && !ce(B.error)),
      (t[41] = B.error),
      (t[42] = B.isError),
      (t[43] = J))
    : (J = t[43]);
  let Y = J;
  if ((p === `auto` && g == null && f && m.isLoading) || W) return null;
  if (s === `dialog`) {
    let e;
    t[44] === o
      ? (e = t[45])
      : ((e = (e) => {
          e || o();
        }),
        (t[44] = o),
        (t[45] = e));
    let n;
    t[46] !== o || t[47] !== k
      ? ((n = () => {
          (k(`skip`), o());
        }),
        (t[46] = o),
        (t[47] = k),
        (t[48] = n))
      : (n = t[48]);
    let r;
    t[49] !== F || t[50] !== k
      ? ((r = () => {
          (k(`start_setup`), F.mutate());
        }),
        (t[49] = F),
        (t[50] = k),
        (t[51] = r))
      : (r = t[51]);
    let i;
    return (
      t[52] !== H ||
      t[53] !== F.isError ||
      t[54] !== D ||
      t[55] !== q ||
      t[56] !== Y ||
      t[57] !== e ||
      t[58] !== n ||
      t[59] !== r
        ? ((i = (0, $.jsx)(he, {
            open: !0,
            showAllowHostError: Y,
            showStartSetupError: F.isError,
            setupInProgress: q,
            step: D,
            onAllowHost: H,
            onOpenChange: e,
            onSkip: n,
            onStartSetup: r,
          })),
          (t[52] = H),
          (t[53] = F.isError),
          (t[54] = D),
          (t[55] = q),
          (t[56] = Y),
          (t[57] = e),
          (t[58] = n),
          (t[59] = r),
          (t[60] = i))
        : (i = t[60]),
      i
    );
  }
  let X;
  t[61] !== o || t[62] !== k
    ? ((X = () => {
        (k(`skip`), o());
      }),
      (t[61] = o),
      (t[62] = k),
      (t[63] = X))
    : (X = t[63]);
  let Z;
  t[64] !== F || t[65] !== k
    ? ((Z = () => {
        (k(`start_setup`), F.mutate());
      }),
      (t[64] = F),
      (t[65] = k),
      (t[66] = Z))
    : (Z = t[66]);
  let ve;
  return (
    t[67] !== H ||
    t[68] !== F.isError ||
    t[69] !== o ||
    t[70] !== D ||
    t[71] !== q ||
    t[72] !== Y ||
    t[73] !== X ||
    t[74] !== Z
      ? ((ve = (0, $.jsx)(Ie, {
          showAllowHostError: Y,
          showStartSetupError: F.isError,
          setupInProgress: q,
          step: D,
          onAllowHost: H,
          onFinishSetup: o,
          onSkip: X,
          onStartSetup: Z,
        })),
        (t[67] = H),
        (t[68] = F.isError),
        (t[69] = o),
        (t[70] = D),
        (t[71] = q),
        (t[72] = Y),
        (t[73] = X),
        (t[74] = Z),
        (t[75] = ve))
      : (ve = t[75]),
    ve
  );
}
function Fe(e) {
  return e.clientId;
}
function Ie(e) {
  let t = (0, Le.c)(27),
    {
      onAllowHost: r,
      onFinishSetup: i,
      onSkip: o,
      onStartSetup: s,
      setupInProgress: c,
      showAllowHostError: u,
      showStartSetupError: d,
      step: f,
    } = e,
    p = ie(a),
    m = te(),
    h;
  t[0] !== p || t[1] !== f
    ? ((h = (e) => {
        n(p, ee, { action: e, step: f, surface: `page` });
      }),
      (t[0] = p),
      (t[1] = f),
      (t[2] = h))
    : (h = t[2]);
  let g = h,
    _;
  t[3] === f
    ? (_ = t[4])
    : ((_ =
        f === `allow-host` || f === `mfa-required` || f === `waiting`
          ? (0, $.jsx)(I.Header, {
              children: (0, $.jsx)(W, {
                start: (0, $.jsx)(l, {
                  id: `codexMobile.setupPage.remoteTitle`,
                  defaultMessage: `Set up Remote`,
                  description: `Toolbar title shown during Remote setup`,
                }),
              }),
            })
          : null),
      (t[3] = f),
      (t[4] = _));
  let v;
  t[5] === g
    ? (v = t[6])
    : ((v = (e) => {
        (g(`continue_on_chatgpt`),
          B({
            event: e,
            href: `https://chatgpt.com/#settings/Security?mfa_source=codex_remote`,
            initiator: `open_in_browser_bridge`,
          }));
      }),
      (t[5] = g),
      (t[6] = v));
  let y;
  t[7] !== i || t[8] !== g
    ? ((y = () => {
        (g(`finish_setup`), i());
      }),
      (t[7] = i),
      (t[8] = g),
      (t[9] = y))
    : (y = t[9]);
  let b;
  t[10] !== m || t[11] !== g
    ? ((b = () => {
        (g(`manage_connections`), m(`/settings/connections`));
      }),
      (t[10] = m),
      (t[11] = g),
      (t[12] = b))
    : (b = t[12]);
  let x;
  t[13] !== r ||
  t[14] !== o ||
  t[15] !== s ||
  t[16] !== c ||
  t[17] !== u ||
  t[18] !== d ||
  t[19] !== f ||
  t[20] !== v ||
  t[21] !== y ||
  t[22] !== b
    ? ((x = (0, $.jsx)(q, {
        onAllowHost: r,
        onContinueOnChatGPT: v,
        onFinishSetup: y,
        onManageConnections: b,
        onSkip: o,
        onStartSetup: s,
        setupInProgress: c,
        showAllowHostError: u,
        showStartSetupError: d,
        step: f,
        variant: `page`,
      })),
      (t[13] = r),
      (t[14] = o),
      (t[15] = s),
      (t[16] = c),
      (t[17] = u),
      (t[18] = d),
      (t[19] = f),
      (t[20] = v),
      (t[21] = y),
      (t[22] = b),
      (t[23] = x))
    : (x = t[23]);
  let S;
  return (
    t[24] !== _ || t[25] !== x
      ? ((S = (0, $.jsxs)($.Fragment, { children: [_, x] })),
        (t[24] = _),
        (t[25] = x),
        (t[26] = S))
      : (S = t[26]),
    S
  );
}
var Le, Q, $;
function Re() {
  return (Re = e(() => {
    ((Le = k()),
      c(),
      _(),
      T(),
      (Q = x()),
      u(),
      g(),
      D(),
      H(),
      R(),
      y(),
      we(),
      N(),
      De(),
      o(),
      s(),
      m(),
      G(),
      J(),
      Y(),
      z(),
      Ne(),
      K(),
      ($ = w()));
  }))();
}
export {
  ke as a,
  xe as c,
  Ce as d,
  ge as f,
  Ne as i,
  we as l,
  Re as n,
  De as o,
  Z as p,
  Oe as r,
  Te as s,
  Pe as t,
  be as u,
};
//# sourceMappingURL=codex-mobile-setup-flow-f2a9b4b6e91c.js.map
