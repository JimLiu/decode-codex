import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  Din as n,
  Dqt as r,
  FG as i,
  GJt as a,
  HE as o,
  KJt as s,
  KNt as c,
  KTt as l,
  ME as ee,
  Nin as u,
  Oin as d,
  PE as f,
  PG as p,
  R7t as m,
  Rin as te,
  UTt as h,
  VE as g,
  Vj as _,
  Y5t as v,
  YH as y,
  ZA as b,
  _7t as x,
  aR as ne,
  bR as re,
  cD as S,
  cfn as C,
  dwt as w,
  eA as T,
  eU as ie,
  eln as E,
  f7t as ae,
  gtt as D,
  i7t as oe,
  iD as se,
  j7t as ce,
  jH as le,
  kH as O,
  m7t as ue,
  n2t as k,
  o2t as de,
  sfn as fe,
  vtt as pe,
  y7t as A,
} from "./app-shared-122c56612a72.js";
import {
  $In as j,
  AMt as me,
  Akn as he,
  EMt as ge,
  HIn as _e,
  MMt as ve,
  NMt as ye,
  OFt as M,
  PMt as be,
  Qjn as xe,
  Qjt as Se,
  TMt as Ce,
  Wxn as we,
  XFt as Te,
  YFt as N,
  YLn as P,
  aFt as F,
  eMn as Ee,
  eMt as I,
  iFt as L,
  iMt as De,
  kFt as Oe,
  lIn as ke,
  lgn as Ae,
  nRn as je,
  qPt as Me,
  rMn as Ne,
  uIn as Pe,
  uMt as Fe,
  ugn as Ie,
  vbn as R,
  ybn as Le,
  zkn as Re,
} from "./app-initial-69cd8dbddec5.js";
import { r as z, t as ze } from "./ambient-suggestion-apps-df8f06c7e966.js";
import { n as Be, t as B } from "./home-beacon-543b4cc1c426.js";
import { n as Ve, t as He } from "./catalog-457688616ead.js";
function Ue(e) {
  let t = (0, V.c)(28),
    {
      impressionId: n,
      onDismiss: r,
      onPrimaryAction: i,
      onShown: a,
      tip: o,
    } = e,
    s = te(),
    c;
  t[0] === a
    ? (c = t[1])
    : ((c = () => {
        a?.();
      }),
      (t[0] = a),
      (t[1] = c));
  let l = (0, H.useEffectEvent)(c),
    d;
  t[2] === l
    ? (d = t[3])
    : ((d = () => {
        l();
      }),
      (t[2] = l),
      (t[3] = d));
  let f;
  (t[4] === n ? (f = t[5]) : ((f = [n]), (t[4] = n), (t[5] = f)),
    (0, H.useEffect)(d, f));
  let p;
  t[6] === o.badgeLabel
    ? (p = t[7])
    : ((p = (0, U.jsx)(N, {
        className: `shrink-0`,
        variant: `tip`,
        children: (0, U.jsx)(u, { ...o.badgeLabel }),
      })),
      (t[6] = o.badgeLabel),
      (t[7] = p));
  let m;
  t[8] === o.content
    ? (m = t[9])
    : ((m = (0, U.jsx)(`span`, {
        className: `min-w-0 text-center`,
        children: (0, U.jsx)(u, { ...o.content }),
      })),
      (t[8] = o.content),
      (t[9] = m));
  let h;
  t[10] === o.actionLabel
    ? (h = t[11])
    : ((h = (0, U.jsx)(u, { ...o.actionLabel })),
      (t[10] = o.actionLabel),
      (t[11] = h));
  let g;
  t[12] !== i || t[13] !== h
    ? ((g = (0, U.jsx)(ee, {
        className: `underline decoration-dotted underline-offset-4`,
        color: `ghostMuted`,
        onClick: i,
        size: `inline`,
        children: h,
      })),
      (t[12] = i),
      (t[13] = h),
      (t[14] = g))
    : (g = t[14]);
  let _;
  t[15] !== m || t[16] !== g
    ? ((_ = (0, U.jsxs)(`span`, {
        className: `flex min-w-0 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-secondary`,
        children: [m, g],
      })),
      (t[15] = m),
      (t[16] = g),
      (t[17] = _))
    : (_ = t[17]);
  let v;
  t[18] === s
    ? (v = t[19])
    : ((v = s.formatMessage(We.dismiss)), (t[18] = s), (t[19] = v));
  let y;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, U.jsx)(D, {})), (t[20] = y))
    : (y = t[20]);
  let b;
  t[21] !== r || t[22] !== v
    ? ((b = (0, U.jsx)(ee, {
        "aria-label": v,
        className: `pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 opacity-0 group-hover:pointer-events-auto group-hover:opacity-100 focus-visible:pointer-events-auto focus-visible:opacity-100`,
        color: `secondary`,
        onClick: r,
        radius: `large`,
        size: `iconCircleSm`,
        children: y,
      })),
      (t[21] = r),
      (t[22] = v),
      (t[23] = b))
    : (b = t[23]);
  let x;
  return (
    t[24] !== b || t[25] !== p || t[26] !== _
      ? ((x = (0, U.jsx)(`aside`, {
          "aria-live": `polite`,
          className: `flex w-full justify-center`,
          role: `status`,
          children: (0, U.jsxs)(`div`, {
            className: `group relative flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 px-7 py-1 select-none`,
            children: [p, _, b],
          }),
        })),
        (t[24] = b),
        (t[25] = p),
        (t[26] = _),
        (t[27] = x))
      : (x = t[27]),
    x
  );
}
var V, H, U, We;
function W() {
  return (W = e(() => {
    ((V = fe()),
      (H = C()),
      d(),
      Te(),
      f(),
      pe(),
      (U = E()),
      (We = n({
        dismiss: {
          id: `composerTips.dismiss`,
          defaultMessage: `Dismiss tip`,
          description: `Accessible label for permanently dismissing an educational tip shown above the composer`,
        },
      })));
  }))();
}
function Ge(e) {
  let n = (0, et.c)(59),
    { conversationId: r, enabled: o, isWorkMode: s, onStartVoice: c } = e,
    ee = o === void 0 || o,
    u = ue(a),
    d = (0, tt.useContext)(ke),
    f = te(),
    p = oe(),
    m = x(he, r),
    h = x(me, m ?? r),
    _;
  n[0] === h
    ? (_ = n[1])
    : ((_ = h != null && Me(h.beacon) ? h.beacon : null),
      (n[0] = h),
      (n[1] = _));
  let v = _,
    y;
  n[2] === h
    ? (y = n[3])
    : ((y =
        h == null
          ? null
          : {
              placement: `in_conversation`,
              productExperience: h.productExperience,
              treatment: `banner`,
            }),
      (n[2] = h),
      (n[3] = y));
  let b = y,
    re = x(Re, r),
    S = A(at),
    C;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = { name: `automations.local` }), (n[4] = C))
    : (C = n[4]);
  let w = x(g, C),
    T;
  n[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = { name: `automations.cloud` }), (n[5] = T))
    : (T = n[5]);
  let E = x(g, T),
    ae = w.isCapable || E.isCapable,
    { accountId: D, isLoading: ce } = i(),
    O = A(Fe),
    k = D == null ? void 0 : Se(O, D),
    de =
      !ce &&
      O !== void 0 &&
      (k == null ||
        k.dismissed === !0 ||
        k.expired === !0 ||
        !k.items.some($e) ||
        De(k, `enable_notifications`)),
    { data: fe, isLoading: pe } = A(it),
    j;
  n[6] === w.isCapable
    ? (j = n[7])
    : ((j = { enabled: w.isCapable }), (n[6] = w.isCapable), (n[7] = j));
  let { data: ge, error: _e, isLoading: ye } = A(Ie, j),
    M;
  n[8] === E.isCapable
    ? (M = n[9])
    : ((M = { enabled: E.isCapable }), (n[8] = E.isCapable), (n[9] = M));
  let { data: Ce, error: we, isLoading: Te } = A(se, M),
    N;
  n[10] === S ? (N = n[11]) : ((N = { hostId: S }), (n[10] = S), (n[11] = N));
  let { data: P, isLoading: Ee } = x(l, N),
    I = P?.roots,
    L;
  n[12] !== S || n[13] !== I
    ? ((L = { hostId: S, roots: I }), (n[12] = S), (n[13] = I), (n[14] = L))
    : (L = n[14]);
  let { data: Ae, isLoading: Pe } = ie(L),
    R = P != null,
    z;
  n[15] === R ? (z = n[16]) : ((z = { enabled: R }), (n[15] = R), (n[16] = z));
  let { skills: B, isLoading: Ve } = Le(P?.roots, S, z),
    V;
  n[17] === S ? (V = n[18]) : ((V = { hostId: S }), (n[17] = S), (n[18] = V));
  let { data: H, isLoading: U } = Ne(V),
    We = H == null ? null : new Set(ze(xe(H)).keys()),
    W = Ae == null ? null : Ae.filter(Qe),
    Ge = W == null ? null : new Set(W.map(Ze)),
    ot = W == null ? null : new Set(W.map(Xe)),
    st = le(rt),
    ct = Array.from(st.values()).some(Ye),
    lt = Array.from(st.values()).some(Je),
    ut =
      !ce &&
      O !== void 0 &&
      !pe &&
      !ye &&
      !Te &&
      !Ee &&
      !Pe &&
      !Ve &&
      !U &&
      !lt,
    dt = {
      automationsAvailable: ae,
      availableSkillNames: new Set(B.filter(qe).map(Ke)),
      browserExtensionInstalled: lt ? null : ct,
      connectedAppNames: We,
      connectedPluginNames: Ge,
      enabledPluginIds: ot,
      hasAutomations:
        ye || Te || _e != null || we != null
          ? null
          : (ge?.items.length ?? 0) > 0 || (Ce?.items.length ?? 0) > 0,
      isWorkMode: s,
      notificationOnboardingResolved: de,
      notificationPermissionStatus: fe ?? null,
      voiceAvailable: c != null,
    },
    ft = v == null ? null : He(v.beacon_id),
    G =
      ee &&
      ut &&
      v != null &&
      ft?.isEligible(dt) === !0 &&
      (v.ui_info.dismiss_variant === `persistent` ||
        h?.eventMetadata.messageId == null ||
        h.eventMetadata.messageId === re)
        ? ft
        : null,
    K = G?.id ?? null,
    q =
      K == null || h == null
        ? null
        : `${K}:${h.eventMetadata.conversationId}:${h.eventMetadata.messageId}`,
    pt = (0, tt.useRef)(null),
    J;
  n[19] !== D ||
  n[20] !== u ||
  n[21] !== v ||
  n[22] !== b ||
  n[23] !== h ||
  n[24] !== r
    ? ((J = () => {
        h != null &&
          v != null &&
          b != null &&
          (Be(u, D ?? r, v, h.eventMetadata) &&
            F(u, { action: `impression`, beacon: v, ...b }),
          F(u, { action: `composer_tip_presented`, beacon: v, ...b }));
      }),
      (n[19] = D),
      (n[20] = u),
      (n[21] = v),
      (n[22] = b),
      (n[23] = h),
      (n[24] = r),
      (n[25] = J))
    : (J = n[25]);
  let mt = J,
    Y;
  n[26] !== q || n[27] !== mt || n[28] !== K
    ? ((Y = () => {
        if (q == null || K == null) {
          pt.current = null;
          return;
        }
        pt.current !== q && ((pt.current = q), mt());
      }),
      (n[26] = q),
      (n[27] = mt),
      (n[28] = K),
      (n[29] = Y))
    : (Y = n[29]);
  let ht = Y,
    X;
  n[30] !== u ||
  n[31] !== d ||
  n[32] !== W ||
  n[33] !== f ||
  n[34] !== p ||
  n[35] !== c ||
  n[36] !== B
    ? ((X = function (e) {
        switch (e.type) {
          case `prefill`:
            (d?.appendText(f.formatMessage(e.prompt)), d?.focus());
            return;
          case `prefill-with-skill`: {
            let t = B.find((t) => {
              let { enabled: n, name: r } = t;
              return n && r.toLowerCase() === e.skillName;
            });
            if (d == null || t == null) return;
            (d.appendText(f.formatMessage(e.prompt)),
              d.insertTextAtSelection(` `),
              d.insertSkillMentionAtSelection(t),
              d.focus());
            return;
          }
          case `prefill-with-plugin`: {
            let t = W?.find((t) => {
              let { plugin: n } = t,
                { id: r } = n;
              return r === e.pluginId;
            });
            if (d == null || t == null) return;
            (d.appendText(f.formatMessage(e.prompt)),
              d.insertTextAtSelection(` `),
              d.insertMentionAtSelection(ne(t)),
              d.focus());
            return;
          }
          case `navigate`:
            p(e.path, { state: e.state });
            return;
          case `new-chat`:
            p(`/`);
            return;
          case `open-notification-settings`:
            t.systemPermissions?.openNotificationSettings();
            return;
          case `start-voice`:
            c?.();
            return;
          case `switch-to-work`:
            (je(u, `work`), p(`/`));
            return;
        }
      }),
      (n[30] = u),
      (n[31] = d),
      (n[32] = W),
      (n[33] = f),
      (n[34] = p),
      (n[35] = c),
      (n[36] = B),
      (n[37] = X))
    : (X = n[37]);
  let gt = X;
  if (G == null || h == null || v == null || b == null) return null;
  let Z;
  n[38] !== u || n[39] !== v || n[40] !== b || n[41] !== h || n[42] !== r
    ? ((Z = () => {
        (F(u, { action: `dismiss`, beacon: v, ...b }), ve(u, r, h));
      }),
      (n[38] = u),
      (n[39] = v),
      (n[40] = b),
      (n[41] = h),
      (n[42] = r),
      (n[43] = Z))
    : (Z = n[43]);
  let Q;
  n[44] !== u ||
  n[45] !== v ||
  n[46] !== b ||
  n[47] !== h ||
  n[48] !== r ||
  n[49] !== gt ||
  n[50] !== G.action ||
  n[51] !== G.id
    ? ((Q = () => {
        let e =
          v.action_items.find((e) => {
            let { id: t } = e;
            return t === G.id;
          }) ?? v.action_items[0];
        (F(u, {
          action: `click`,
          actionId: G.id,
          actionType: e?.type ?? `primary`,
          beacon: v,
          destinationAction: e?.action_v2.action_enum,
          ...b,
        }),
          Oe({
            beacon: v,
            eventType: `click`,
            eventCtaId: G.id,
            metadata: h.eventMetadata,
          }),
          be(u, r, h),
          gt(G.action));
      }),
      (n[44] = u),
      (n[45] = v),
      (n[46] = b),
      (n[47] = h),
      (n[48] = r),
      (n[49] = gt),
      (n[50] = G.action),
      (n[51] = G.id),
      (n[52] = Q))
    : (Q = n[52]);
  let $;
  return (
    n[53] !== q || n[54] !== ht || n[55] !== Z || n[56] !== Q || n[57] !== G
      ? (($ = (0, nt.jsx)(Ue, {
          impressionId: q,
          onShown: ht,
          tip: G,
          onDismiss: Z,
          onPrimaryAction: Q,
        })),
        (n[53] = q),
        (n[54] = ht),
        (n[55] = Z),
        (n[56] = Q),
        (n[57] = G),
        (n[58] = $))
      : ($ = n[58]),
    $
  );
}
function Ke(e) {
  let { name: t } = e;
  return t.toLowerCase();
}
function qe(e) {
  let { enabled: t } = e;
  return t;
}
function Je(e) {
  let { isLoading: t } = e;
  return t;
}
function Ye(e) {
  let { isInstalled: t } = e;
  return t;
}
function Xe(e) {
  let { plugin: t } = e;
  return t.id;
}
function Ze(e) {
  let { plugin: t } = e;
  return t.name;
}
function Qe(e) {
  let { plugin: t } = e;
  return t.installed && t.enabled;
}
function $e(e) {
  return e.id === `enable_notifications` && ge(e);
}
var et, tt, nt, rt, it, at;
function ot() {
  return (ot = e(() => {
    ((et = fe()),
      w(),
      ae(),
      (tt = C()),
      d(),
      v(),
      z(),
      W(),
      B(),
      o(),
      b(),
      Ee(),
      p(),
      Ae(),
      S(),
      M(),
      L(),
      ye(),
      we(),
      Ve(),
      P(),
      re(),
      Pe(),
      Ce(),
      I(),
      O(),
      y(),
      T(),
      s(),
      j(),
      h(),
      c(),
      R(),
      (nt = E()),
      (rt = Object.keys(k)
        .filter(de)
        .map((e) => ({ browserFamily: e }))),
      (it = ce(a, () => ({
        enabled: t.systemPermissions != null,
        queryKey: [`composer-tips`, `notification-permission-status`],
        queryFn: async () =>
          (await t.systemPermissions?.getNotificationPermissionStatus()) ??
          null,
        refetchOnWindowFocus: `always`,
        staleTime: 0,
      }))),
      (at = m(_e, ({ get: e, scope: t }) =>
        t.value.kind === `local` ? e(_, t.value.conversationId) : r,
      )));
  }))();
}
ot();
export { Ge as useComposerTip };
//# sourceMappingURL=composer-tip-d2cddffb1fb5.js.map
