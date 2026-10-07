import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bdn as t,
  GJt as n,
  Gdn as r,
  HE as i,
  Hdn as a,
  KJt as o,
  KT as s,
  Oin as c,
  Rdn as l,
  Rin as u,
  VE as d,
  _7t as f,
  _dn as p,
  cE as m,
  cfn as h,
  dYt as g,
  eln as _,
  f7t as v,
  lE as ee,
  m7t as y,
  o9t as b,
  qT as x,
  sfn as S,
  u9t as C,
  uYt as w,
  udn as T,
  y7t as te,
} from "./app-shared-122c56612a72.js";
import {
  Gi as E,
  Ki as D,
  iwn as ne,
  mo as re,
  nwn as O,
  po as k,
} from "./app-initial-69cd8dbddec5.js";
import { C as ie, i as A } from "./i18n-8bcaa0f4a22a.js";
import { t as j } from "./runtime-d6103eb57f8b.js";
import { u as ae } from "./frame-9a254b18dbb8.js";
import {
  C as M,
  S as N,
  b as P,
  c as F,
  g as oe,
  h as I,
  i as L,
  l as R,
  n as z,
  o as B,
  p as se,
  s as V,
  t as ce,
  u as H,
  v as U,
  x as W,
  y as G,
} from "./speech-f3ae65cfb9da.js";
import { i as K, n as q, r as le, t as ue } from "./tooltip-887a44972d4b.js";
import { r as J, t as Y } from "./es-1b1562505c67.js";
function de(e) {
  let t = (0, X.c)(31),
    n,
    r,
    i,
    a,
    o;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]))
    : (({
        widget: o,
        onLoad: n,
        dilComponents: i,
        dilComponentOptions: a,
        ...r
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o));
  let s = i === void 0 ? W : i,
    c = a === void 0 ? P : a,
    l = (0, Z.useRef)(null),
    u;
  t[6] === n ? (u = t[7]) : ((u = (e, t) => n?.(e, t)), (t[6] = n), (t[7] = u));
  let d = ee(u),
    f = s === W && Object.hasOwn(G, o.component) ? G[o.component] : void 0,
    p;
  t[8] === o.component
    ? (p = t[9])
    : ((p = [`dil-response-component`, o.component]),
      (t[8] = o.component),
      (t[9] = p));
  let m = f ?? C,
    h;
  t[10] !== p || t[11] !== m
    ? ((h = {
        queryKey: p,
        queryFn: m,
        staleTime: 1 / 0,
        gcTime: 1 / 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (t[10] = p),
      (t[11] = m),
      (t[12] = h))
    : (h = t[12]);
  let { data: _, isPending: v, isError: y } = g(h);
  if (f && v) return null;
  if (f && y) {
    let e;
    return (
      t[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(E, {})), (t[13] = e))
        : (e = t[13]),
      e
    );
  }
  let b = r.initialState ?? o.state,
    x;
  t[14] === d
    ? (x = t[15])
    : ((x = (e) => {
        e != null &&
          d(e, (e) => l.current?.querySelector(`#${CSS.escape(e)}`) ?? null);
      }),
      (t[14] = d),
      (t[15] = x));
  let S;
  t[16] !== f || t[17] !== _ || t[18] !== s || t[19] !== o.component
    ? ((S = f && _ !== void 0 ? { ...s, [o.component]: _ } : s),
      (t[16] = f),
      (t[17] = _),
      (t[18] = s),
      (t[19] = o.component),
      (t[20] = S))
    : (S = t[20]);
  let w;
  t[21] !== c || t[22] !== r.onInitialRenderCommit || t[23] !== S || t[24] !== o
    ? ((w = (0, Q.jsx)(fe, {
        widget: o,
        dilComponents: S,
        dilComponentOptions: c,
        onInitialRenderCommit: r.onInitialRenderCommit,
      })),
      (t[21] = c),
      (t[22] = r.onInitialRenderCommit),
      (t[23] = S),
      (t[24] = o),
      (t[25] = w))
    : (w = t[25]);
  let T;
  return (
    t[26] !== r || t[27] !== w || t[28] !== b || t[29] !== x
      ? ((T = (0, Q.jsx)(`div`, {
          ref: l,
          children: (0, Q.jsx)(J, {
            ...r,
            initialState: b,
            ref: x,
            children: w,
          }),
        })),
        (t[26] = r),
        (t[27] = w),
        (t[28] = b),
        (t[29] = x),
        (t[30] = T))
      : (T = t[30]),
    T
  );
}
function fe(e) {
  let t = (0, X.c)(49),
    {
      widget: r,
      dilComponents: i,
      dilComponentOptions: a,
      onInitialRenderCommit: o,
    } = e,
    s = y(n),
    {
      useWidgetStateStore: c,
      onAction: l,
      onError: p,
      theme: m,
      disableExternalMedia: h,
      supportedClientActions: g,
      createSpeechSynthesizer: _,
    } = ie(),
    v = (0, Z.useSyncExternalStore)(c.subscribe, c.getState, c.getInitialState),
    b = u(),
    S = x(`(pointer: coarse)`),
    C;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = { name: `dictation.composer` }), (t[0] = C))
    : (C = t[0]);
  let w = f(d, C),
    T;
  t[1] !== _ || t[2] !== s
    ? ((T = () => ce(s, _ == null)), (t[1] = _), (t[2] = s), (t[3] = T))
    : (T = t[3]);
  let [D] = (0, Z.useState)(T),
    O = re(),
    k = te(se),
    A;
  t[4] !== w.isCapable ||
  t[5] !== k ||
  t[6] !== b ||
  t[7] !== s ||
  t[8] !== O?.conversationId
    ? ((A = () => ({
        identity: k,
        capable: w.isCapable,
        conversationId: O?.conversationId,
        binding: oe(s, b),
      })),
      (t[4] = w.isCapable),
      (t[5] = k),
      (t[6] = b),
      (t[7] = s),
      (t[8] = O?.conversationId),
      (t[9] = A))
    : (A = t[9]);
  let [j, M] = (0, Z.useState)(A);
  (j.identity !== k ||
    j.capable !== w.isCapable ||
    j.conversationId !== O?.conversationId) &&
    M({
      identity: k,
      capable: w.isCapable,
      conversationId: O?.conversationId,
      binding: oe(s, b),
    });
  let N, P;
  (t[10] !== _ || t[11] !== D
    ? ((N = () => {
        D?.setReadOnly(_ == null);
      }),
      (P = [D, _]),
      (t[10] = _),
      (t[11] = D),
      (t[12] = N),
      (t[13] = P))
    : ((N = t[12]), (P = t[13])),
    (0, Z.useLayoutEffect)(N, P));
  let F = ee(l),
    I;
  t[14] === F
    ? (I = t[15])
    : ((I = () => {
        let e = (e) => {
          let t = me.safeParse(e);
          if (!t.success) return;
          let { type: n, handler: r, payload: i } = t.data;
          if (n === `log_event` && r === `client`) {
            if (i?.action != null && i.action !== n) return;
          } else if (!ae()) return;
          return F(t.data);
        };
        return {
          GenUI: {
            dispatchAction: e,
            logEvent: (t) => e({ type: `log_event`, payload: t }),
            issueNewTurn: (t, n) =>
              e({ type: `issue_new_turn`, payload: { ...n, query: t } }),
            openEntityDetail: (t, n, r) =>
              e({
                type: `open_entity_detail`,
                payload: { category: t, query: n, extraParams: r },
              }),
            openImageLightbox: (t, n) =>
              e({
                type: `open_image_lightbox`,
                payload: { images: t, selected_index: n },
              }),
            openUrl: (t) => e({ type: `open_url`, payload: { url: t } }),
          },
        };
      }),
      (t[14] = F),
      (t[15] = I));
  let [L] = (0, Z.useState)(I),
    R = (0, Z.useRef)(!1),
    z;
  t[16] === o
    ? (z = t[17])
    : ((z = () => {
        R.current || ((R.current = !0), o?.());
      }),
      (t[16] = o),
      (t[17] = z));
  let B = z,
    V;
  t[18] !== a || t[19] !== i || t[20] !== v || t[21] !== r
    ? ((V = ne({ ...r, state: v }, i, a)),
      (t[18] = a),
      (t[19] = i),
      (t[20] = v),
      (t[21] = r),
      (t[22] = V))
    : (V = t[22]);
  let H = V;
  if (H == null) {
    let e;
    return (
      t[23] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(E, {})), (t[23] = e))
        : (e = t[23]),
      e
    );
  }
  let U;
  t[24] === g ? (U = t[25]) : ((U = g ?? []), (t[24] = g), (t[25] = U));
  let W;
  t[26] === U
    ? (W = t[27])
    : ((W = { supportedClientActions: U, supportsFlashcardMotion: !0 }),
      (t[26] = U),
      (t[27] = W));
  let G;
  t[28] !== H.appData || t[29] !== W
    ? ((G = { ...H.appData, opGenui: W }),
      (t[28] = H.appData),
      (t[29] = W),
      (t[30] = G))
    : (G = t[30]);
  let K;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = (0, Q.jsx)(E, {})), (t[31] = K))
    : (K = t[31]);
  let q, J;
  t[32] !== p || t[33] !== B
    ? ((q = (e) => {
        e.kind === `first_snapshot_success`
          ? B()
          : e.kind === `failure` &&
            p(Error(`DIL widget renderer failed: ${e.stage}`));
      }),
      (J = (e) => {
        e.error ? p(e.error) : e.tree != null && B();
      }),
      (t[32] = p),
      (t[33] = B),
      (t[34] = q),
      (t[35] = J))
    : ((q = t[34]), (J = t[35]));
  let Y;
  return (
    t[36] !== j.binding ||
    t[37] !== i ||
    t[38] !== h ||
    t[39] !== L ||
    t[40] !== S ||
    t[41] !== H.code ||
    t[42] !== H.constants ||
    t[43] !== D ||
    t[44] !== G ||
    t[45] !== q ||
    t[46] !== J ||
    t[47] !== m
      ? ((Y = (0, Q.jsx)(le, {
          appData: G,
          components: pe,
          constants: H.constants,
          disableExternalMedia: h,
          dil: H.code,
          dilComponents: i,
          globals: L,
          isMobile: S,
          speechSynthesis: D,
          dictation: j.binding,
          theme: m,
          tooltipComponent: ue,
          errorFallback: K,
          onLifecycleEvent: q,
          onSnapshot: J,
        })),
        (t[36] = j.binding),
        (t[37] = i),
        (t[38] = h),
        (t[39] = L),
        (t[40] = S),
        (t[41] = H.code),
        (t[42] = H.constants),
        (t[43] = D),
        (t[44] = G),
        (t[45] = q),
        (t[46] = J),
        (t[47] = m),
        (t[48] = Y))
      : (Y = t[48]),
    Y
  );
}
var X, Z, Q, pe, me;
function $() {
  return ($ = e(() => {
    ((X = S()),
      K(),
      j(),
      M(),
      U(),
      Y(),
      A(),
      b(),
      w(),
      v(),
      (Z = h()),
      c(),
      T(),
      i(),
      s(),
      o(),
      m(),
      k(),
      D(),
      I(),
      H(),
      F(),
      O(),
      z(),
      q(),
      (Q = _()),
      (pe = { ...N, image: L, link: R, "search-image": V, lottie: B }),
      (me = l({
        type: a(),
        payload: t(a(), r()).optional(),
        handler: p([`server`, `client`]).default(`client`),
      })));
  }))();
}
$();
export { de as PrebuiltDilRenderer };
//# sourceMappingURL=widget-renderer-bf6e2673a381.js.map
