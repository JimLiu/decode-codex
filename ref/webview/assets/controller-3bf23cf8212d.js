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
  ME as u,
  Nin as d,
  Oin as f,
  PE as p,
  PG as m,
  R7t as h,
  Rin as ee,
  UTt as g,
  VE as te,
  Vj as _,
  Y5t as v,
  YH as ne,
  ZA as y,
  _7t as b,
  aR as re,
  bR as x,
  cD as S,
  cfn as C,
  dwt as w,
  eA as ie,
  eU as ae,
  eln as T,
  f7t as oe,
  gtt as E,
  i7t as se,
  iD as ce,
  j7t as D,
  jH as le,
  kH as ue,
  m7t as de,
  n2t as fe,
  o2t as pe,
  sfn as O,
  vtt as me,
  y7t as k,
} from "./app-shared-122c56612a72.js";
import {
  $In as he,
  AMt as ge,
  Akn as _e,
  EMt as ve,
  HIn as A,
  MMt as ye,
  NMt as be,
  OFt as xe,
  PMt as Se,
  Qjn as Ce,
  Qjt as we,
  TMt as Te,
  Wxn as j,
  XFt as M,
  YFt as Ee,
  YLn as N,
  aFt as P,
  eMn as F,
  eMt as De,
  iFt as Oe,
  iMt as ke,
  kFt as Ae,
  lIn as je,
  lgn as I,
  nRn as Me,
  qPt as Ne,
  rMn as Pe,
  uIn as L,
  uMt as Fe,
  ugn as Ie,
  vbn as R,
  ybn as Le,
  zkn as Re,
} from "./app-initial-69cd8dbddec5.js";
import { Uy as ze, Wy as Be } from "./app-primary-1a9a7a89414a.js";
import { r as z, t as Ve } from "./ambient-suggestion-apps-df8f06c7e966.js";
import { n as He, t as Ue } from "./catalog-457688616ead.js";
function We(e) {
  let t = (0, Ge.c)(22),
    { onDismiss: n, onPrimaryAction: r, tip: i } = e,
    a = ee(),
    o;
  t[0] === i.badgeLabel
    ? (o = t[1])
    : ((o = (0, B.jsx)(Ee, {
        className: `shrink-0`,
        variant: `tip`,
        children: (0, B.jsx)(d, { ...i.badgeLabel }),
      })),
      (t[0] = i.badgeLabel),
      (t[1] = o));
  let s;
  t[2] === i.content
    ? (s = t[3])
    : ((s = (0, B.jsx)(`span`, {
        className: `min-w-0 text-center`,
        children: (0, B.jsx)(d, { ...i.content }),
      })),
      (t[2] = i.content),
      (t[3] = s));
  let c;
  t[4] === i.actionLabel
    ? (c = t[5])
    : ((c = (0, B.jsx)(d, { ...i.actionLabel })),
      (t[4] = i.actionLabel),
      (t[5] = c));
  let l;
  t[6] !== r || t[7] !== c
    ? ((l = (0, B.jsx)(u, {
        className: `underline decoration-dotted underline-offset-4`,
        color: `ghostMuted`,
        onClick: r,
        size: `inline`,
        children: c,
      })),
      (t[6] = r),
      (t[7] = c),
      (t[8] = l))
    : (l = t[8]);
  let f;
  t[9] !== s || t[10] !== l
    ? ((f = (0, B.jsxs)(`span`, {
        className: `flex min-w-0 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-secondary`,
        children: [s, l],
      })),
      (t[9] = s),
      (t[10] = l),
      (t[11] = f))
    : (f = t[11]);
  let p;
  t[12] === a
    ? (p = t[13])
    : ((p = a.formatMessage(V.dismiss)), (t[12] = a), (t[13] = p));
  let m;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, B.jsx)(E, {})), (t[14] = m))
    : (m = t[14]);
  let h;
  t[15] !== n || t[16] !== p
    ? ((h = (0, B.jsx)(u, {
        "aria-label": p,
        className: `pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 opacity-0 group-hover:pointer-events-auto group-hover:opacity-100 focus-visible:pointer-events-auto focus-visible:opacity-100`,
        color: `secondary`,
        onClick: n,
        radius: `large`,
        size: `iconCircleSm`,
        children: m,
      })),
      (t[15] = n),
      (t[16] = p),
      (t[17] = h))
    : (h = t[17]);
  let g;
  return (
    t[18] !== o || t[19] !== f || t[20] !== h
      ? ((g = (0, B.jsx)(`aside`, {
          "aria-live": `polite`,
          className: `flex w-full justify-center`,
          role: `status`,
          children: (0, B.jsxs)(`div`, {
            className: `group relative flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 px-7 py-1 select-none`,
            children: [o, f, h],
          }),
        })),
        (t[18] = o),
        (t[19] = f),
        (t[20] = h),
        (t[21] = g))
      : (g = t[21]),
    g
  );
}
var Ge, B, V;
function Ke() {
  return (Ke = e(() => {
    ((Ge = O()),
      f(),
      M(),
      p(),
      me(),
      (B = T()),
      (V = n({
        dismiss: {
          id: `composerTips.dismiss`,
          defaultMessage: `Dismiss tip`,
          description: `Accessible label for permanently dismissing an educational tip shown above the composer`,
        },
      })));
  }))();
}
function qe(e) {
  let n = (0, nt.c)(60),
    { conversationId: r, isWorkMode: o, onStartVoice: s } = e,
    c = de(a),
    u = (0, H.useContext)(je),
    d = ee(),
    f = se(),
    p = b(_e, r),
    m = b(ge, p ?? r),
    h;
  n[0] === m
    ? (h = n[1])
    : ((h = m != null && Ne(m.beacon) ? m.beacon : null),
      (n[0] = m),
      (n[1] = h));
  let g = h,
    _;
  n[2] === m
    ? (_ = n[3])
    : ((_ =
        m == null
          ? null
          : {
              placement: `in_conversation`,
              productExperience: m.productExperience,
              treatment: `banner`,
            }),
      (n[2] = m),
      (n[3] = _));
  let v = _,
    ne = b(Re, r),
    y = k(ot),
    x;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = { name: `automations.local` }), (n[4] = x))
    : (x = n[4]);
  let S = b(te, x),
    C;
  n[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = { name: `automations.cloud` }), (n[5] = C))
    : (C = n[5]);
  let w = b(te, C),
    ie = S.isCapable || w.isCapable,
    { accountId: T, isLoading: oe } = i(),
    E = k(Fe),
    D = T == null ? void 0 : we(E, T),
    ue =
      !oe &&
      E !== void 0 &&
      (D == null ||
        D.dismissed === !0 ||
        D.expired === !0 ||
        !D.items.some(tt) ||
        ke(D, `enable_notifications`)),
    { data: fe, isLoading: pe } = k(at),
    O;
  n[6] === S.isCapable
    ? (O = n[7])
    : ((O = { enabled: S.isCapable }), (n[6] = S.isCapable), (n[7] = O));
  let { data: me, error: he, isLoading: ve } = k(Ie, O),
    A;
  n[8] === w.isCapable
    ? (A = n[9])
    : ((A = { enabled: w.isCapable }), (n[8] = w.isCapable), (n[9] = A));
  let { data: be, error: xe, isLoading: Te } = k(ce, A),
    j;
  n[10] === y ? (j = n[11]) : ((j = { hostId: y }), (n[10] = y), (n[11] = j));
  let { data: M, isLoading: Ee } = b(l, j),
    N = M?.roots,
    F;
  n[12] !== y || n[13] !== N
    ? ((F = { hostId: y, roots: N }), (n[12] = y), (n[13] = N), (n[14] = F))
    : (F = n[14]);
  let { data: De, isLoading: Oe } = ae(F),
    I = M != null,
    L;
  n[15] === I ? (L = n[16]) : ((L = { enabled: I }), (n[15] = I), (n[16] = L));
  let { skills: R, isLoading: ze } = Le(M?.roots, y, L),
    z;
  n[17] === y ? (z = n[18]) : ((z = { hostId: y }), (n[17] = y), (n[18] = z));
  let { data: He, isLoading: Ge } = Pe(z),
    B = He == null ? null : new Set(Ve(Ce(He)).keys()),
    V = De == null ? null : De.filter(et),
    Ke = V == null ? null : new Set(V.map($e)),
    qe = V == null ? null : new Set(V.map(Qe)),
    U = le(it),
    st = Array.from(U.values()).some(Ze),
    ct = Array.from(U.values()).some(Xe),
    lt =
      !oe &&
      E !== void 0 &&
      !pe &&
      !ve &&
      !Te &&
      !Ee &&
      !Oe &&
      !ze &&
      !Ge &&
      !ct,
    ut = {
      automationsAvailable: ie,
      availableSkillNames: new Set(R.filter(Ye).map(Je)),
      browserExtensionInstalled: ct ? null : st,
      connectedAppNames: B,
      connectedPluginNames: Ke,
      enabledPluginIds: qe,
      hasAutomations:
        ve || Te || he != null || xe != null
          ? null
          : (me?.items.length ?? 0) > 0 || (be?.items.length ?? 0) > 0,
      isWorkMode: o,
      notificationOnboardingResolved: ue,
      notificationPermissionStatus: fe ?? null,
      voiceAvailable: s != null,
    },
    dt = g == null ? null : Ue(g.beacon_id),
    W =
      lt &&
      g != null &&
      dt?.isEligible(ut) === !0 &&
      (g.ui_info.dismiss_variant === `persistent` ||
        m?.eventMetadata.messageId == null ||
        m.eventMetadata.messageId === ne)
        ? dt
        : null,
    G = W?.id ?? null,
    K =
      G == null || m == null
        ? null
        : `${G}:${m.eventMetadata.conversationId}:${m.eventMetadata.messageId}`,
    ft = (0, H.useRef)(null),
    q;
  n[19] !== T ||
  n[20] !== c ||
  n[21] !== g ||
  n[22] !== v ||
  n[23] !== m ||
  n[24] !== r
    ? ((q = () => {
        m != null &&
          g != null &&
          v != null &&
          (Be(c, T ?? r, g, m.eventMetadata) &&
            P(c, { action: `impression`, beacon: g, ...v }),
          P(c, { action: `composer_tip_presented`, beacon: g, ...v }));
      }),
      (n[19] = T),
      (n[20] = c),
      (n[21] = g),
      (n[22] = v),
      (n[23] = m),
      (n[24] = r),
      (n[25] = q))
    : (q = n[25]);
  let pt = (0, H.useEffectEvent)(q),
    J;
  n[26] !== K || n[27] !== pt || n[28] !== G
    ? ((J = () => {
        if (K == null || G == null) {
          ft.current = null;
          return;
        }
        ft.current !== K && ((ft.current = K), pt());
      }),
      (n[26] = K),
      (n[27] = pt),
      (n[28] = G),
      (n[29] = J))
    : (J = n[29]);
  let Y;
  (n[30] !== K || n[31] !== G
    ? ((Y = [K, G]), (n[30] = K), (n[31] = G), (n[32] = Y))
    : (Y = n[32]),
    (0, H.useEffect)(J, Y));
  let X;
  n[33] !== c ||
  n[34] !== u ||
  n[35] !== V ||
  n[36] !== d ||
  n[37] !== f ||
  n[38] !== s ||
  n[39] !== R
    ? ((X = function (e) {
        switch (e.type) {
          case `prefill`:
            (u?.appendText(d.formatMessage(e.prompt)), u?.focus());
            return;
          case `prefill-with-skill`: {
            let t = R.find((t) => {
              let { enabled: n, name: r } = t;
              return n && r.toLowerCase() === e.skillName;
            });
            if (u == null || t == null) return;
            (u.appendText(d.formatMessage(e.prompt)),
              u.insertTextAtSelection(` `),
              u.insertSkillMentionAtSelection(t),
              u.focus());
            return;
          }
          case `prefill-with-plugin`: {
            let t = V?.find((t) => {
              let { plugin: n } = t,
                { id: r } = n;
              return r === e.pluginId;
            });
            if (u == null || t == null) return;
            (u.appendText(d.formatMessage(e.prompt)),
              u.insertTextAtSelection(` `),
              u.insertMentionAtSelection(re(t)),
              u.focus());
            return;
          }
          case `navigate`:
            f(e.path, { state: e.state });
            return;
          case `new-chat`:
            f(`/`);
            return;
          case `open-notification-settings`:
            t.systemPermissions?.openNotificationSettings();
            return;
          case `start-voice`:
            s?.();
            return;
          case `switch-to-work`:
            (Me(c, `work`), f(`/`));
            return;
        }
      }),
      (n[33] = c),
      (n[34] = u),
      (n[35] = V),
      (n[36] = d),
      (n[37] = f),
      (n[38] = s),
      (n[39] = R),
      (n[40] = X))
    : (X = n[40]);
  let mt = X;
  if (W == null || m == null || g == null || v == null) return null;
  let Z;
  n[41] !== c || n[42] !== g || n[43] !== v || n[44] !== m || n[45] !== r
    ? ((Z = () => {
        (P(c, { action: `dismiss`, beacon: g, ...v }), ye(c, r, m));
      }),
      (n[41] = c),
      (n[42] = g),
      (n[43] = v),
      (n[44] = m),
      (n[45] = r),
      (n[46] = Z))
    : (Z = n[46]);
  let Q;
  n[47] !== c ||
  n[48] !== g ||
  n[49] !== v ||
  n[50] !== m ||
  n[51] !== r ||
  n[52] !== mt ||
  n[53] !== W.action ||
  n[54] !== W.id
    ? ((Q = () => {
        let e =
          g.action_items.find((e) => {
            let { id: t } = e;
            return t === W.id;
          }) ?? g.action_items[0];
        (P(c, {
          action: `click`,
          actionId: W.id,
          actionType: e?.type ?? `primary`,
          beacon: g,
          destinationAction: e?.action_v2.action_enum,
          ...v,
        }),
          Ae({
            beacon: g,
            eventType: `click`,
            eventCtaId: W.id,
            metadata: m.eventMetadata,
          }),
          Se(c, r, m),
          mt(W.action));
      }),
      (n[47] = c),
      (n[48] = g),
      (n[49] = v),
      (n[50] = m),
      (n[51] = r),
      (n[52] = mt),
      (n[53] = W.action),
      (n[54] = W.id),
      (n[55] = Q))
    : (Q = n[55]);
  let $;
  return (
    n[56] !== Z || n[57] !== Q || n[58] !== W
      ? (($ = (0, rt.jsx)(We, { tip: W, onDismiss: Z, onPrimaryAction: Q })),
        (n[56] = Z),
        (n[57] = Q),
        (n[58] = W),
        (n[59] = $))
      : ($ = n[59]),
    $
  );
}
function Je(e) {
  let { name: t } = e;
  return t.toLowerCase();
}
function Ye(e) {
  let { enabled: t } = e;
  return t;
}
function Xe(e) {
  let { isLoading: t } = e;
  return t;
}
function Ze(e) {
  let { isInstalled: t } = e;
  return t;
}
function Qe(e) {
  let { plugin: t } = e;
  return t.id;
}
function $e(e) {
  let { plugin: t } = e;
  return t.name;
}
function et(e) {
  let { plugin: t } = e;
  return t.installed && t.enabled;
}
function tt(e) {
  return e.id === `enable_notifications` && ve(e);
}
var nt, H, rt, it, at, ot;
function U() {
  return (U = e(() => {
    ((nt = O()),
      w(),
      oe(),
      (H = C()),
      f(),
      v(),
      z(),
      o(),
      y(),
      F(),
      m(),
      I(),
      S(),
      xe(),
      Oe(),
      be(),
      j(),
      ze(),
      N(),
      x(),
      L(),
      Te(),
      De(),
      ue(),
      ne(),
      ie(),
      s(),
      he(),
      g(),
      c(),
      R(),
      He(),
      Ke(),
      (rt = T()),
      (it = Object.keys(fe)
        .filter(pe)
        .map((e) => ({ browserFamily: e }))),
      (at = D(a, () => ({
        enabled: t.systemPermissions != null,
        queryKey: [`composer-tips`, `notification-permission-status`],
        queryFn: async () =>
          (await t.systemPermissions?.getNotificationPermissionStatus()) ??
          null,
        refetchOnWindowFocus: `always`,
        staleTime: 0,
      }))),
      (ot = h(A, ({ get: e, scope: t }) =>
        t.value.kind === `local` ? e(_, t.value.conversationId) : r,
      )));
  }))();
}
U();
export { qe as ComposerTipController };
//# sourceMappingURL=controller-3bf23cf8212d.js.map
