import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  HMt as n,
  Hcn as r,
  KJt as i,
  Oin as a,
  Rin as o,
  Ucn as s,
  WMt as c,
  YMt as l,
  ZS as u,
  dYt as d,
  eln as f,
  f7t as p,
  m7t as m,
  qMt as h,
  sfn as g,
  tC as _,
  uYt as v,
  y7t as y,
} from "./app-shared-122c56612a72.js";
import { JLn as b, YLn as x } from "./app-initial-69cd8dbddec5.js";
import { M as S, j as C, lb as w } from "./app-primary-1a9a7a89414a.js";
import { n as T, t as E } from "./introduction-content-bf0b367c1c7a.js";
import { r as D } from "./state-56fce5fd92b1.js";
import {
  n as O,
  o as k,
  r as A,
  s as j,
  t as M,
} from "./queries-64056a1ae58a.js";
var N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    ((N = `_dialog_3jvgp_2`),
      (P = `_enterpriseDialog_3jvgp_2`),
      (F = `_enterpriseOverlay_3jvgp_2`),
      (I = `_enterprisePrimaryAction_3jvgp_2`),
      (L = `_enterpriseSecondaryAction_3jvgp_2`),
      (R = {
        dialog: N,
        enterpriseDialog: P,
        enterpriseOverlay: F,
        enterprisePrimaryAction: I,
        enterpriseSecondaryAction: L,
      }));
  }))();
}
function B(e) {
  let t = (0, V.c)(24),
    {
      contentRef: n,
      action: i,
      allowRemoteImages: a,
      enterprisePresentation: o,
      showWorkDefaultAnnouncement: s,
      onClose: c,
      onOpen: l,
    } = e,
    d = a === void 0 || a,
    f = o !== void 0 && o,
    p = s !== void 0 && s,
    m = !f,
    h = !f,
    g;
  t[0] === f
    ? (g = t[1])
    : ((g = f && [R.enterpriseDialog, S.surface]), (t[0] = f), (t[1] = g));
  let _;
  t[2] === g ? (_ = t[3]) : ((_ = r(R.dialog, g)), (t[2] = g), (t[3] = _));
  let v = f ? R.enterpriseOverlay : void 0,
    y;
  t[4] !== f || t[5] !== l
    ? ((y = {
        onOpenAutoFocus: (e) => {
          (f &&
            (e.preventDefault(),
            e.target instanceof HTMLElement &&
              e.target.focus({ preventScroll: !0 })),
            l?.());
        },
      }),
      (t[4] = f),
      (t[5] = l),
      (t[6] = y))
    : (y = t[6]);
  let b;
  t[7] === c
    ? (b = t[8])
    : ((b = (e) => {
        e || c();
      }),
      (t[7] = c),
      (t[8] = b));
  let x = f ? c : void 0,
    C;
  t[9] !== i ||
  t[10] !== d ||
  t[11] !== n ||
  t[12] !== f ||
  t[13] !== p ||
  t[14] !== x
    ? ((C = (0, H.jsx)(E, {
        ref: n,
        action: i,
        allowRemoteImages: d,
        enterprisePresentation: f,
        onClose: x,
        showWorkDefaultAnnouncement: p,
        learnMoreHref: `https://chatgpt.com/work/`,
      })),
      (t[9] = i),
      (t[10] = d),
      (t[11] = n),
      (t[12] = f),
      (t[13] = p),
      (t[14] = x),
      (t[15] = C))
    : (C = t[15]);
  let w;
  return (
    t[16] !== b ||
    t[17] !== C ||
    t[18] !== m ||
    t[19] !== h ||
    t[20] !== _ ||
    t[21] !== v ||
    t[22] !== y
      ? ((w = (0, H.jsx)(u, {
          open: !0,
          autoFocusCloseButton: m,
          showDialogClose: h,
          unstyledContent: !0,
          variant: `beaconModal`,
          contentClassName: _,
          overlayClassName: v,
          contentPosition: `anchored`,
          contentProps: y,
          onOpenChange: b,
          children: C,
        })),
        (t[16] = b),
        (t[17] = C),
        (t[18] = m),
        (t[19] = h),
        (t[20] = _),
        (t[21] = v),
        (t[22] = y),
        (t[23] = w))
      : (w = t[23]),
    w
  );
}
var V, H;
function U() {
  return (U = e(() => {
    ((V = g()), s(), T(), _(), z(), C(), (H = f()));
  }))();
}
function W(e) {
  let t = (0, K.c)(8),
    { beacon: n, showWorkDefaultAnnouncement: r } = e,
    i = n !== void 0 && n,
    a = r !== void 0 && r,
    o = y(w),
    s = c(`3033586454`),
    u = c(`3857987738`),
    d;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = { disableExposureLog: !0 }), (t[0] = d))
    : (d = t[0]);
  let f = l(`2619337129`, d),
    p;
  return (
    t[1] !== i ||
    t[2] !== s ||
    t[3] !== o ||
    t[4] !== f ||
    t[5] !== u ||
    t[6] !== a
      ? ((p =
          o != null && (s || u) && (u || f.get(`version`, 3) !== 0)
            ? (0, q.jsx)(G, {
                identity: o,
                beacon: i,
                showWorkDefaultAnnouncement: a,
              })
            : null),
        (t[1] = i),
        (t[2] = s),
        (t[3] = o),
        (t[4] = f),
        (t[5] = u),
        (t[6] = a),
        (t[7] = p))
      : (p = t[7]),
    p
  );
}
function G(e) {
  let n = (0, K.c)(27),
    { identity: r, beacon: i, showWorkDefaultAnnouncement: a } = e,
    s = m(t),
    { locale: l } = o(),
    u = h(),
    f = y(b),
    p = c(i && `3696110188`),
    g = i && !a && p && f === `work`,
    _;
  n[0] !== u || n[1] !== g
    ? ((_ = g && u.checkGate(`3086018649`)), (n[0] = u), (n[1] = g), (n[2] = _))
    : (_ = n[2]);
  let v = _,
    x =
      g &&
      u.getLayer(`328151391`).get(`recommendation_source`, `legacy`) ===
        `temporal`
        ? `temporal`
        : `legacy`,
    S;
  n[3] !== r || n[4] !== l
    ? ((S = [`merged-web-enterprise-nux-plugins-prefetch`, r, l]),
      (n[3] = r),
      (n[4] = l),
      (n[5] = S))
    : (S = n[5]);
  let C;
  n[6] !== r || n[7] !== s
    ? ((C = async () => (await j(s, r), null)),
      (n[6] = r),
      (n[7] = s),
      (n[8] = C))
    : (C = n[8]);
  let w;
  (n[9] !== S || n[10] !== C
    ? ((w = {
        queryKey: S,
        staleTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
        queryFn: C,
      }),
      (n[9] = S),
      (n[10] = C),
      (n[11] = w))
    : (w = n[11]),
    d(w));
  let T;
  n[12] !== r || n[13] !== l || n[14] !== v || n[15] !== x
    ? ((T = [`merged-web-enterprise-nux-recommendations-prefetch`, r, l, v, x]),
      (n[12] = r),
      (n[13] = l),
      (n[14] = v),
      (n[15] = x),
      (n[16] = T))
    : (T = n[16]);
  let E;
  n[17] !== r || n[18] !== l || n[19] !== v || n[20] !== s || n[21] !== x
    ? ((E = async () => (
        v
          ? await s.queryClient.prefetchQuery(M(r, x))
          : await s.queryClient.prefetchQuery(
              s.query.getOptions(A, { identity: r, role: null, locale: l }),
            ),
        null
      )),
      (n[17] = r),
      (n[18] = l),
      (n[19] = v),
      (n[20] = s),
      (n[21] = x),
      (n[22] = E))
    : (E = n[22]);
  let D;
  return (
    n[23] !== g || n[24] !== T || n[25] !== E
      ? ((D = { queryKey: T, enabled: g, staleTime: 0, retry: !1, queryFn: E }),
        (n[23] = g),
        (n[24] = T),
        (n[25] = E),
        (n[26] = D))
      : (D = n[26]),
    d(D),
    null
  );
}
var K, q;
function J() {
  return (J = e(() => {
    ((K = g()), v(), p(), a(), x(), i(), n(), D(), k(), O(), (q = f()));
  }))();
}
export { z as a, U as i, J as n, R as o, B as r, W as t };
//# sourceMappingURL=nux-prefetch-ac706d55bc76.js.map
