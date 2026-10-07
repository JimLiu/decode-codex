import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CB as t,
  Dqt as n,
  FG as r,
  Jlt as i,
  PG as a,
  SB as o,
  Uut as s,
  Ylt as c,
  ZA as l,
  _7t as u,
  bB as d,
  cB as f,
  cfn as p,
  eln as m,
  f7t as h,
  kqt as g,
  lB as _,
  m7t as v,
  sfn as y,
  vA as b,
  xB as x,
  y7t as S,
  zut as C,
} from "./app-shared-122c56612a72.js";
import {
  $In as w,
  B0t as T,
  FBt as E,
  HIn as D,
  JBt as O,
  LVt as k,
  NBt as A,
  Nxt as j,
  Pxt as M,
  RVt as N,
  XBt as P,
  XIn as F,
  ZBt as I,
  dVt as L,
  q0t as R,
  qBt as z,
  uVt as B,
} from "./app-initial-69cd8dbddec5.js";
import {
  $_ as V,
  Q_ as H,
  X_ as U,
  Z_ as ee,
} from "./app-primary-1a9a7a89414a.js";
function te(e) {
  let t = (0, W.c)(7),
    { accountId: n, userId: i } = r(),
    { data: a, isError: o, isLoading: s } = R(),
    c;
  return (
    t[0] !== a ||
    t[1] !== n ||
    t[2] !== i ||
    t[3] !== o ||
    t[4] !== s ||
    t[5] !== e
      ? ((c =
          e != null &&
          N({
            authAccountId: n,
            authUserId: i,
            currentAccountId: a?.id === n ? a.id : null,
            isCurrentAccountError: o,
            isCurrentAccountLoading: s,
            rateLimitStatus: e,
          })),
        (t[0] = a),
        (t[1] = n),
        (t[2] = i),
        (t[3] = o),
        (t[4] = s),
        (t[5] = e),
        (t[6] = c))
      : (c = t[6]),
    c
  );
}
var W;
function G() {
  return (G = e(() => {
    ((W = y()), a(), T(), k());
  }))();
}
function ne(e) {
  let t = (0, K.c)(36),
    {
      banner: n,
      bannerKey: r,
      blockedModel: i,
      children: a,
      fallbackContent: o,
      hostId: s,
      rateLimitStatus: c,
      selectedModel: l,
    } = e,
    d = v(D),
    f;
  t[0] === d ? (f = t[1]) : ((f = F(d)), (t[0] = d), (t[1] = f));
  let p = f,
    m = u(I, p),
    h = u(b, s),
    g;
  t[2] !== p || t[3] !== s
    ? ((g = [p, s]), (t[2] = p), (t[3] = s), (t[4] = g))
    : (g = t[4]);
  let _ = u(z, g),
    y;
  t[5] === s
    ? (y = t[6])
    : ((y = { enabled: !1, hostId: s }), (t[5] = s), (t[6] = y));
  let { data: x } = E(y),
    S;
  t[7] !== _ || t[8] !== x?.models || t[9] !== l
    ? ((S =
        l != null &&
        _ === l &&
        x?.models.some((e) => e.model === l && e.hidden !== !0) === !0),
      (t[7] = _),
      (t[8] = x?.models),
      (t[9] = l),
      (t[10] = S))
    : (S = t[10]);
  let w = S,
    T,
    k;
  if (
    (t[11] !== r ||
    t[12] !== i ||
    t[13] !== w ||
    t[14] !== p ||
    t[15] !== m ||
    t[16] !== h ||
    t[17] !== d
      ? ((T = () => {
          if (
            w &&
            p != null &&
            m?.notice != null &&
            m.notice.key === r &&
            !m.notice.dismissed
          )
            return h?.addNotificationCallback(`turn/started`, (e) => {
              let { params: t } = e;
              if (t.threadId !== p) return;
              let n = h.getConversation(p),
                r = n == null ? null : C(n),
                a =
                  r?.params.collaborationMode?.settings.model ??
                  r?.params.model;
              r?.turnId === t.turn.id &&
                (r.params.turnTrigger === `composer` ||
                  r.params.turnTrigger === `page_composer`) &&
                a != null &&
                a !== i &&
                O(d, p, m);
            });
        }),
        (k = [r, i, w, p, h, m, d]),
        (t[11] = r),
        (t[12] = i),
        (t[13] = w),
        (t[14] = p),
        (t[15] = m),
        (t[16] = h),
        (t[17] = d),
        (t[18] = T),
        (t[19] = k))
      : ((T = t[18]), (k = t[19])),
    (0, q.useEffect)(T, k),
    !w || m == null)
  )
    return o;
  if (r == null) return a;
  if (m.notice?.key === r && m.notice.dismissed) return o;
  let A;
  t[20] !== p || t[21] !== m || t[22] !== d
    ? ((A = () => {
        O(d, p, m);
      }),
      (t[20] = p),
      (t[21] = m),
      (t[22] = d),
      (t[23] = A))
    : (A = t[23]);
  let M;
  t[24] !== r || t[25] !== p || t[26] !== m || t[27] !== d
    ? ((M = () => {
        m.notice?.key !== r &&
          d.set(I, p, { ...m, notice: { key: r, dismissed: !1 } });
      }),
      (t[24] = r),
      (t[25] = p),
      (t[26] = m),
      (t[27] = d),
      (t[28] = M))
    : (M = t[28]);
  let N = `${p}:${m.usageKey}:${m.dataUpdatedAt}:${r}`,
    P;
  return (
    t[29] !== n ||
    t[30] !== o ||
    t[31] !== c ||
    t[32] !== A ||
    t[33] !== M ||
    t[34] !== N
      ? ((P = (0, J.jsx)(j, {
          banner: n,
          fallbackContent: o,
          onDismiss: A,
          onShown: M,
          presentationKey: N,
          rateLimitStatus: c,
        })),
        (t[29] = n),
        (t[30] = o),
        (t[31] = c),
        (t[32] = A),
        (t[33] = M),
        (t[34] = N),
        (t[35] = P))
      : (P = t[35]),
    P
  );
}
var K, q, J;
function Y() {
  return (Y = e(() => {
    ((K = y()), h(), (q = p()), l(), s(), P(), M(), A(), w(), (J = m()));
  }))();
}
function re(e) {
  let t = (0, X.c)(29),
    {
      canShowUsageBanners: a,
      hostId: o,
      imageGenerationLimit: s,
      onDismissImageGenerationLimit: c,
      rateLimit: l,
      rateLimitWarningThreshold: d,
      selectedModel: p,
      sendBlocked: m,
      showLunaReserveNotice: h,
    } = e,
    g = o === void 0 ? n : o,
    _ = d === void 0 ? null : d,
    v = h === void 0 || h,
    { accountId: y, userId: b } = r(),
    x = u(i, y),
    S = (0, Z.useRef)(null),
    C;
  t[0] !== y || t[1] !== s || t[2] !== x || t[3] !== b
    ? ((C =
        s != null && x != null
          ? JSON.stringify([y, b, x.threadId, x.turnId, x.completedAtMs])
          : void 0),
      (t[0] = y),
      (t[1] = s),
      (t[2] = x),
      (t[3] = b),
      (t[4] = C))
    : (C = t[4]);
  let w = C,
    T;
  t[5] !== y || t[6] !== p || t[7] !== b
    ? ((T = { accountId: y, userId: b, selectedModel: p }),
      (t[5] = y),
      (t[6] = p),
      (t[7] = b),
      (t[8] = T))
    : (T = t[8]);
  let E = a && s != null,
    D;
  t[9] === E ? (D = t[10]) : ((D = { enabled: E }), (t[9] = E), (t[10] = D));
  let { data: O } = u(f, T, D),
    k = s != null && !m ? (O ?? l) : l,
    A = k?.rate_limit_upsell?.banner_type === `image_generation_limit_reached`,
    M = u(L, g),
    N = k?.rate_limit_upsell,
    P = N?.banner_type !== `luna_reserve` && m,
    F;
  t[11] !== k || t[12] !== N || t[13] !== g || t[14] !== p || t[15] !== P
    ? ((F = {
        sendBlocked: P,
        banner: N,
        hostId: g,
        rateLimitStatus: k,
        selectedModel: p,
      }),
      (t[11] = k),
      (t[12] = N),
      (t[13] = g),
      (t[14] = p),
      (t[15] = P),
      (t[16] = F))
    : (F = t[16]);
  let I = ie(F);
  if (!a) return null;
  if (
    k != null &&
    N != null &&
    I != null &&
    (!A || (s != null && !m)) &&
    (N.banner_type !== `luna_reserve` || (v && M))
  ) {
    let e;
    t[17] !== I ||
    t[18] !== k ||
    t[19] !== N ||
    t[20] !== w ||
    t[21] !== A ||
    t[22] !== c
      ? ((e = A
          ? (0, Q.jsx)(
              j,
              {
                banner: N,
                lastImpressionKeyRef: S,
                onDismiss: c ?? void 0,
                presentationKey: w,
                rateLimitStatus: k,
              },
              w,
            )
          : I),
        (t[17] = I),
        (t[18] = k),
        (t[19] = N),
        (t[20] = w),
        (t[21] = A),
        (t[22] = c),
        (t[23] = e))
      : (e = t[23]);
    let n;
    return (
      t[24] === e
        ? (n = t[25])
        : ((n = (0, Q.jsx)(`div`, {
            className: `empty:hidden [[data-composer-placement=home]>&]:pb-2`,
            children: e,
          })),
          (t[24] = e),
          (t[25] = n)),
      n
    );
  }
  if (l != null && _ != null) {
    let e;
    return (
      t[26] !== l || t[27] !== _
        ? ((e = (0, Q.jsx)(`div`, {
            className: `empty:hidden [[data-composer-placement=home]>&]:pb-2`,
            children: (0, Q.jsx)(H, { rateLimit: l, warningThreshold: _ }),
          })),
          (t[26] = l),
          (t[27] = _),
          (t[28] = e))
        : (e = t[28]),
      e
    );
  }
  return null;
}
function ie(e) {
  let n = (0, X.c)(35),
    {
      sendBlocked: r,
      banner: i,
      hostId: a,
      rateLimitStatus: o,
      selectedModel: s,
    } = e,
    c = v(D),
    l = S(U),
    f;
  n[0] !== a || n[1] !== o || n[2] !== c || n[3] !== l
    ? ((f =
        o == null ? null : x(c, o, l == null ? null : JSON.stringify([a, l]))),
      (n[0] = a),
      (n[1] = o),
      (n[2] = c),
      (n[3] = l),
      (n[4] = f))
    : (f = n[4]);
  let p = f,
    m = u(d, p),
    h;
  n[5] === c ? (h = n[6]) : ((h = F(c)), (n[5] = c), (n[6] = h));
  let g = h,
    _ = u(I, g),
    y;
  n[7] !== g || n[8] !== a
    ? ((y = [g, a]), (n[7] = g), (n[8] = a), (n[9] = y))
    : (y = n[9]);
  let b = u(z, y),
    C;
  n[10] === a
    ? (C = n[11])
    : ((C = { enabled: !1, hostId: a }), (n[10] = a), (n[11] = C));
  let { data: w } = E(C),
    T = te(o);
  if (
    i == null ||
    o == null ||
    !T ||
    (i.presentation === `dismissible` &&
      i.dismissal_policy?.scope === `thread` &&
      p == null)
  )
    return null;
  let O;
  n[12] !== i ||
  n[13] !== p ||
  n[14] !== m ||
  n[15] !== o ||
  n[16] !== c ||
  n[17] !== r
    ? ((O = m
        ? null
        : (0, Q.jsx)(j, {
            sendBlocked: r,
            banner: i,
            onDismiss:
              p == null
                ? void 0
                : () => {
                    c.set(d, p, !0);
                  },
            onShown: () => {
              t(c, p);
            },
            presentationKey: p,
            rateLimitStatus: o,
          })),
      (n[12] = i),
      (n[13] = p),
      (n[14] = m),
      (n[15] = o),
      (n[16] = c),
      (n[17] = r),
      (n[18] = O))
    : (O = n[18]);
  let k = O,
    A = i.model_slug == null || i.model_slug === s ? k : null;
  if (i.blocked_model_slug == null) return A;
  let M;
  n[19] !== i.blocked_model_slug ||
  n[20] !== i.fallback_model_slugs ||
  n[21] !== b ||
  n[22] !== p ||
  n[23] !== _ ||
  n[24] !== w?.models ||
  n[25] !== s
    ? ((M =
        s != null &&
        s !== i.blocked_model_slug &&
        i.fallback_model_slugs?.includes(s) &&
        b === s &&
        w?.models.some((e) => e.model === s && e.hidden !== !0) === !0 &&
        _ != null &&
        !(p != null && _.notice?.key === p && _.notice.dismissed)),
      (n[19] = i.blocked_model_slug),
      (n[20] = i.fallback_model_slugs),
      (n[21] = b),
      (n[22] = p),
      (n[23] = _),
      (n[24] = w?.models),
      (n[25] = s),
      (n[26] = M))
    : (M = n[26]);
  let N = M,
    P;
  return (
    n[27] !== i ||
    n[28] !== N ||
    n[29] !== k ||
    n[30] !== p ||
    n[31] !== a ||
    n[32] !== o ||
    n[33] !== s
      ? ((P = N
          ? (0, Q.jsx)(ne, {
              banner: i,
              bannerKey: p,
              blockedModel: i.blocked_model_slug,
              fallbackContent: null,
              hostId: a,
              rateLimitStatus: o,
              selectedModel: s,
              children: k,
            })
          : null),
        (n[27] = i),
        (n[28] = N),
        (n[29] = k),
        (n[30] = p),
        (n[31] = a),
        (n[32] = o),
        (n[33] = s),
        (n[34] = P))
      : (P = n[34]),
    P
  );
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = y()),
      h(),
      (Z = p()),
      G(),
      Y(),
      a(),
      V(),
      c(),
      B(),
      P(),
      _(),
      M(),
      o(),
      ee(),
      A(),
      w(),
      g(),
      (Q = m()));
  }))();
}
export { re as n, $ as t };
//# sourceMappingURL=usage-c45acdb60b9f.js.map
