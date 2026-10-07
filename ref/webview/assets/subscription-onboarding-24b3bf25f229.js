import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  ADt as n,
  AE as r,
  APt as i,
  BKt as a,
  Bg as o,
  Ctn as s,
  Dqt as c,
  FG as l,
  GJt as u,
  HE as d,
  HMt as f,
  Hcn as p,
  Hpt as m,
  IKt as h,
  KJt as g,
  KMt as _,
  KNt as v,
  KT as y,
  LMt as b,
  NPt as x,
  Oin as S,
  PG as C,
  Qpt as w,
  R7t as T,
  Rin as E,
  SG as D,
  Stn as O,
  Ucn as k,
  Upt as A,
  VE as j,
  VMt as M,
  WMt as N,
  Y5t as P,
  ZRt as F,
  ZS as I,
  _7t as L,
  _tn as R,
  _tt as z,
  bE as B,
  cfn as V,
  dE as H,
  dYt as U,
  eln as W,
  f7t as G,
  fB as ee,
  i7t as K,
  itn as q,
  ltn as J,
  m7t as Y,
  n7t as te,
  nMt as ne,
  pE as re,
  qT as ie,
  rtn as ae,
  sfn as oe,
  tC as se,
  uYt as ce,
  utn as le,
  vtn as ue,
  vtt as de,
  wDt as fe,
  wtn as pe,
  xE as me,
  xG as he,
  xtn as ge,
  y7t as _e,
  zg as ve,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as ye,
  $In as be,
  AJt as xe,
  HIn as Se,
  YAn as Ce,
  YLn as we,
  _on as Te,
  d6t as Ee,
  f6t as De,
  jJt as Oe,
  m6t as ke,
  nRn as Ae,
  njn as je,
  p6t as X,
  p8t as Me,
  rIt as Ne,
  rRn as Pe,
  u6t as Z,
  von as Fe,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as Ie,
  t as Le,
} from "./announcement-modal-source-bridge-295b1ff050c3.js";
import { i as Re, n as ze } from "./queries-b1b92c41449e.js";
import {
  a as Be,
  d as Ve,
  g as He,
  h as Ue,
  l as We,
  n as Ge,
  p as Ke,
  r as qe,
  s as Je,
  t as Ye,
  v as Xe,
} from "./subscription-onboarding-84678c4c34c0.js";
var Ze, Qe;
function $e() {
  return ($e = e(() => {
    ((Ze = `_overlay_1i6gj_2`), (Qe = { overlay: Ze }));
  }))();
}
function et(e) {
  let t = (0, tt.c)(75),
    {
      open: n,
      onOpenChange: r,
      onCloseComplete: i,
      onPresented: a,
      titleId: o,
      descriptionId: c,
      closeButtonClassName: l,
      children: u,
    } = e,
    d = E(),
    f = re(),
    m = me(),
    h = ie(`(min-width: 640px)`),
    g = ie(`(prefers-reduced-motion: reduce)`),
    _ = q(),
    v = ue(0),
    y = (0, nt.useRef)(null),
    b = (0, nt.useRef)(null),
    x = (0, nt.useRef)(!1),
    S;
  t[0] === g
    ? (S = t[1])
    : ((S = g ? { duration: 0 } : it), (t[0] = g), (t[1] = S));
  let C = S,
    w,
    T;
  (t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = () => () => {
        b.current?.stop();
      }),
      (T = []),
      (t[2] = w),
      (t[3] = T))
    : ((w = t[2]), (T = t[3])),
    (0, nt.useEffect)(w, T));
  let D;
  t[4] !== h || t[5] !== v || t[6] !== r || t[7] !== C
    ? ((D = async () => {
        x.current ||
          ((x.current = !0),
          !h &&
            y.current != null &&
            ((b.current = J(v, y.current.offsetHeight, C)), await b.current),
          r(!1));
      }),
      (t[4] = h),
      (t[5] = v),
      (t[6] = r),
      (t[7] = C),
      (t[8] = D))
    : (D = t[8]);
  let k = D,
    A;
  t[9] === f
    ? (A = t[10])
    : ((A = (e) => {
        let { x: t, y: n } = e;
        return { x: t / f, y: n / f };
      }),
      (t[9] = f),
      (t[10] = A));
  let j;
  t[11] === k
    ? (j = t[12])
    : ((j = (e) => {
        e || k();
      }),
      (t[11] = k),
      (t[12] = j));
  let M = h
      ? `left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-2xl`
      : `bottom-2 left-1/2 -translate-x-1/2 rounded-[36px_36px_55px_55px]`,
    N;
  t[13] === M
    ? (N = t[14])
    : ((N = p(
        `max-h-[calc(100dvh-16px)] w-[calc(100vw-16px)] max-w-[480px] overflow-hidden shadow-elevation-03`,
        M,
      )),
      (t[13] = M),
      (t[14] = N));
  let P;
  t[15] !== a || t[16] !== o
    ? ((P = (e) => {
        ((x.current = !1),
          e.preventDefault(),
          document.getElementById(o)?.focus({ preventScroll: !0 }),
          a());
      }),
      (t[15] = a),
      (t[16] = o),
      (t[17] = P))
    : (P = t[17]);
  let F;
  t[18] === i ? (F = t[19]) : ((F = () => i()), (t[18] = i), (t[19] = F));
  let L;
  t[20] !== c || t[21] !== F || t[22] !== P || t[23] !== o
    ? ((L = {
        asChild: !0,
        "aria-labelledby": o,
        "aria-describedby": c,
        onOpenAutoFocus: P,
        onCloseAutoFocus: F,
      }),
      (t[20] = c),
      (t[21] = F),
      (t[22] = P),
      (t[23] = o),
      (t[24] = L))
    : (L = t[24]);
  let R;
  t[25] !== h || t[26] !== g
    ? ((R = !g && (h ? { opacity: 0 } : { y: `100%` })),
      (t[25] = h),
      (t[26] = g),
      (t[27] = R))
    : (R = t[27]);
  let B;
  t[28] === h
    ? (B = t[29])
    : ((B = h ? { opacity: 1 } : { y: 0 }), (t[28] = h), (t[29] = B));
  let V;
  t[30] !== h || t[31] !== v
    ? ((V = h ? void 0 : { y: v }), (t[30] = h), (t[31] = v), (t[32] = V))
    : (V = t[32]);
  let H = !h && `y`,
    U;
  t[33] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = { top: 0 }), (t[33] = U))
    : (U = t[33]);
  let W;
  t[34] !== h || t[35] !== _
    ? ((W = (e) => {
        !h &&
          e.isPrimary &&
          !(
            e.target instanceof Element &&
            e.target.closest(`button,a,input,select,textarea`)
          ) &&
          _.start(e);
      }),
      (t[34] = h),
      (t[35] = _),
      (t[36] = W))
    : (W = t[36]);
  let G;
  t[37] !== k || t[38] !== v || t[39] !== C
    ? ((G = (e, t) => {
        v.get() > (y.current?.offsetHeight ?? 0) / 2 || t.velocity.y > 500
          ? k()
          : (b.current = J(v, 0, C));
      }),
      (t[37] = k),
      (t[38] = v),
      (t[39] = C),
      (t[40] = G))
    : (G = t[40]);
  let ee = !!m,
    K;
  t[41] === k
    ? (K = t[42])
    : ((K = () => {
        k();
      }),
      (t[41] = k),
      (t[42] = K));
  let Y;
  t[43] === d
    ? (Y = t[44])
    : ((Y = d.formatMessage({
        id: `codex.dialog.closeButton`,
        defaultMessage: `Close dialog`,
        description: `Accessible label for the button that closes a dialog`,
      })),
      (t[43] = d),
      (t[44] = Y));
  let te = l ?? `max-sm:bg-token-bg-tertiary`,
    ne;
  t[45] === te
    ? (ne = t[46])
    : ((ne = p(
        `absolute end-1.5 top-1.5 z-10 flex size-8 items-center justify-center rounded-full max-sm:end-5 max-sm:top-5 max-sm:size-7`,
        te,
      )),
      (t[45] = te),
      (t[46] = ne));
  let ae;
  t[47] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = (0, rt.jsx)(z, {})), (t[47] = ae))
    : (ae = t[47]);
  let oe;
  t[48] !== K || t[49] !== Y || t[50] !== ne
    ? ((oe = (0, rt.jsx)(`button`, {
        type: `button`,
        onClick: K,
        "aria-label": Y,
        className: ne,
        children: ae,
      })),
      (t[48] = K),
      (t[49] = Y),
      (t[50] = ne),
      (t[51] = oe))
    : (oe = t[51]);
  let se;
  t[52] !== u || t[53] !== ee || t[54] !== oe
    ? ((se = (0, rt.jsxs)(Ve, {
        isDarkMode: ee,
        className: `max-h-[calc(100dvh-16px)] overflow-y-auto`,
        children: [oe, u],
      })),
      (t[52] = u),
      (t[53] = ee),
      (t[54] = oe),
      (t[55] = se))
    : (se = t[55]);
  let ce;
  t[56] !== _ ||
  t[57] !== R ||
  t[58] !== B ||
  t[59] !== V ||
  t[60] !== H ||
  t[61] !== W ||
  t[62] !== G ||
  t[63] !== se ||
  t[64] !== C
    ? ((ce = (0, rt.jsx)(O.div, {
        ref: y,
        initial: R,
        animate: B,
        transition: C,
        style: V,
        drag: H,
        dragControls: _,
        dragConstraints: U,
        dragElastic: 0,
        dragListener: !1,
        dragMomentum: !1,
        onPointerDown: W,
        onDragEnd: G,
        children: se,
      })),
      (t[56] = _),
      (t[57] = R),
      (t[58] = B),
      (t[59] = V),
      (t[60] = H),
      (t[61] = W),
      (t[62] = G),
      (t[63] = se),
      (t[64] = C),
      (t[65] = ce))
    : (ce = t[65]);
  let le;
  t[66] !== n || t[67] !== L || t[68] !== ce || t[69] !== j || t[70] !== N
    ? ((le = (0, rt.jsx)(I, {
        open: n,
        onOpenChange: j,
        unstyledContent: !0,
        showDialogClose: !1,
        contentPosition: `anchored`,
        overlayClassName: Qe.overlay,
        contentClassName: N,
        contentProps: L,
        children: ce,
      })),
      (t[66] = n),
      (t[67] = L),
      (t[68] = ce),
      (t[69] = j),
      (t[70] = N),
      (t[71] = le))
    : (le = t[71]);
  let de;
  return (
    t[72] !== le || t[73] !== A
      ? ((de = (0, rt.jsx)(s, { transformPagePoint: A, children: le })),
        (t[72] = le),
        (t[73] = A),
        (t[74] = de))
      : (de = t[74]),
    de
  );
}
var tt, nt, rt, it;
function at() {
  return (at = e(() => {
    ((tt = oe()),
      Ye(),
      k(),
      le(),
      ge(),
      pe(),
      ae(),
      R(),
      (nt = V()),
      S(),
      H(),
      se(),
      de(),
      y(),
      B(),
      $e(),
      (rt = W()),
      (it = { type: `spring`, stiffness: 350, damping: 28, mass: 0.65 }));
  }))();
}
function ot(e) {
  let t = (0, ut.c)(12),
    { canStart: n, onStart: r } = e,
    i = Y(u),
    a = te(),
    o = K(),
    s = (0, Q.useRef)(!1),
    c;
  t[0] !== n || t[1] !== a || t[2] !== o || t[3] !== r
    ? ((c = () => {
        n &&
          !s.current &&
          ((s.current = !0),
          r(() => {
            o(
              { pathname: a.pathname, search: ``, hash: `` },
              { replace: !0, state: a.state },
            );
          }).catch(st));
      }),
      (t[0] = n),
      (t[1] = a),
      (t[2] = o),
      (t[3] = r),
      (t[4] = c))
    : (c = t[4]);
  let l = (0, Q.useEffectEvent)(c),
    d,
    f;
  (t[5] === i
    ? ((d = t[6]), (f = t[7]))
    : ((d = () => {
        Ae(i, `chat`);
      }),
      (f = [i]),
      (t[5] = i),
      (t[6] = d),
      (t[7] = f)),
    (0, Q.useEffect)(d, f));
  let p;
  t[8] === l
    ? (p = t[9])
    : ((p = () => {
        l();
      }),
      (t[8] = l),
      (t[9] = p));
  let m;
  return (
    t[10] === n ? (m = t[11]) : ((m = [n]), (t[10] = n), (t[11] = m)),
    (0, Q.useEffect)(p, m),
    null
  );
}
function st() {}
function ct(e) {
  let n = (0, ut.c)(49),
    {
      account: i,
      automatic: a,
      alreadyPresented: o,
      onCreateImage: s,
      canCreateImage: l,
      onStartVoice: d,
      onOpenFileDialog: f,
      onStartSite: p,
      onPrefill: m,
      onPresented: h,
      onClosed: g,
    } = e,
    _ = Y(u),
    v = E(),
    y = K(),
    b = N(`2272277762`),
    x = ie(`(min-width: 640px)`),
    S;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S =
        !/Android|iPhone|iPad|iPod/i.test(navigator.userAgent) &&
        !(
          /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1
        )),
      (n[0] = S))
    : (S = n[0]);
  let C = S,
    w = _e(Pe),
    T;
  n[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = { hostId: c }), (n[1] = T))
    : (T = n[1]);
  let O = D(T),
    k = (0, Q.useRef)(!1),
    A;
  n[2] !== i.accountUserId || n[3] !== i.id
    ? ((A = [`student-onboarding-handoff`, i.id, i.accountUserId]),
      (n[2] = i.accountUserId),
      (n[3] = i.id),
      (n[4] = A))
    : (A = n[4]);
  let j;
  n[5] !== i || n[6] !== a
    ? ((j = () => a || k.current || qe(i)), (n[5] = i), (n[6] = a), (n[7] = j))
    : (j = n[7]);
  let M;
  n[8] !== A || n[9] !== j
    ? ((M = {
        queryKey: A,
        queryFn: j,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (n[8] = A),
      (n[9] = j),
      (n[10] = M))
    : (M = n[10]);
  let { data: P } = U(M),
    [F, I] = (0, Q.useState)(!0),
    L = (0, Q.useRef)(null),
    R;
  n[11] === g
    ? (R = n[12])
    : ((R = () => {
        g();
      }),
      (n[11] = g),
      (n[12] = R));
  let z = (0, Q.useEffectEvent)(R),
    B;
  n[13] !== z || n[14] !== P
    ? ((B = () => {
        P === !1 && z();
      }),
      (n[13] = z),
      (n[14] = P),
      (n[15] = B))
    : (B = n[15]);
  let V;
  (n[16] === P ? (V = n[17]) : ((V = [P]), (n[16] = P), (n[17] = V)),
    (0, Q.useEffect)(B, V));
  let H;
  n[18] !== O ||
  n[19] !== v ||
  n[20] !== y ||
  n[21] !== g ||
  n[22] !== s ||
  n[23] !== m ||
  n[24] !== p ||
  n[25] !== d ||
  n[26] !== _
    ? ((H = async () => {
        let e = L.current;
        L.current = null;
        let t = g(e === `work` || e === `voice`);
        switch (e) {
          case `plugins`:
            O && y(`/plugins`);
            return;
          case `work`:
            if (!(await t)) return;
            _.get(Pe)
              ? Ae(_, `work`)
              : C &&
                m(
                  v.formatMessage({
                    id: `chatgpt.students.back_to_school_2026.onboarding.work.fallback_prompt`,
                    defaultMessage: `Help me plan a presentation about ...`,
                    description: `Prefilled normal-chat prompt after a college student selects Try ChatGPT Work from the 2026 student Plus onboarding carousel when ChatGPT Work is temporarily unavailable. It gives the student an actionable school-project starting point without implying access to the Work product.`,
                  }),
                  `chat`,
                );
            return;
          case `sites`:
            p?.() !== !0 &&
              C &&
              m(
                v.formatMessage({
                  id: `chatgpt.students.back_to_school_2026.onboarding.sites.fallback_prompt`,
                  defaultMessage: `Help me plan a website about ...`,
                  description: `Prefilled normal-chat prompt after a college student selects Build a site from the 2026 student Plus onboarding carousel when the ChatGPT Sites website-building tool is unavailable. It asks ChatGPT to help plan a website without selecting or implying access to the Sites tool.`,
                }),
                `chat`,
              );
            return;
          case `images`:
            s();
            return;
          case `voice`:
            (await t) && d?.();
            return;
          case `files`:
          case null:
            return;
        }
      }),
      (n[18] = O),
      (n[19] = v),
      (n[20] = y),
      (n[21] = g),
      (n[22] = s),
      (n[23] = m),
      (n[24] = p),
      (n[25] = d),
      (n[26] = _),
      (n[27] = H))
    : (H = n[27]);
  let W = H,
    G;
  n[28] !== i || n[29] !== h || n[30] !== _
    ? ((G = (e) => {
        (!k.current &&
          e.action === `step_viewed` &&
          ((k.current = !0), Be(i), h()),
          t(_, De, {
            action: ft[e.action],
            step: pt[e.pageId],
            entryPoint:
              Ee.CHATGPT_SUBSCRIPTION_ONBOARDING_ENTRY_POINT_STUDENTS_2026,
            stepPosition: ne(e.pageIndex + 1),
            presentedSteps: e.presentedPageIds.map(lt),
          }));
      }),
      (n[28] = i),
      (n[29] = h),
      (n[30] = _),
      (n[31] = G))
    : (G = n[31]);
  let ee = G,
    q;
  n[32] === v.locale
    ? (q = n[33])
    : ((q = r(v.locale)), (n[32] = v.locale), (n[33] = q));
  let J;
  n[34] !== W || n[35] !== ee || n[36] !== x || n[37] !== F || n[38] !== q
    ? ((J = {
        Frame: et,
        isScreenAtLeastSm: x,
        direction: q,
        open: F,
        onOpenChange: I,
        onCloseComplete: W,
        onInteraction: ee,
      }),
      (n[34] = W),
      (n[35] = ee),
      (n[36] = x),
      (n[37] = F),
      (n[38] = q),
      (n[39] = J))
    : (J = n[39]);
  let te = J;
  if (P !== !0 && !o) return null;
  let re;
  return (
    n[40] !== l ||
    n[41] !== O ||
    n[42] !== w ||
    n[43] !== te ||
    n[44] !== f ||
    n[45] !== p ||
    n[46] !== d ||
    n[47] !== b
      ? ((re = b
          ? (0, dt.jsx)(We, {
              ...te,
              showPluginsAction: O,
              showWorkAction: C || w,
              showSitesAction: C || p != null,
              showVoiceAction: d != null,
              onAction: (e) => {
                L.current = e;
              },
            })
          : (0, dt.jsx)(Je, {
              ...te,
              showWorkAction: w,
              showFilesAction: f != null,
              showImagesAction: l,
              showVoiceAction: d != null,
              onAction: (e) => {
                e === `files` ? f?.() : (L.current = e);
              },
            })),
        (n[40] = l),
        (n[41] = O),
        (n[42] = w),
        (n[43] = te),
        (n[44] = f),
        (n[45] = p),
        (n[46] = d),
        (n[47] = b),
        (n[48] = re))
      : (re = n[48]),
    re
  );
}
function lt(e) {
  return pt[e];
}
var ut, Q, dt, ft, pt;
function mt() {
  return (mt = e(() => {
    ((ut = oe()),
      Ye(),
      w(),
      Me(),
      ce(),
      G(),
      (Q = V()),
      S(),
      P(),
      we(),
      at(),
      he(),
      y(),
      F(),
      g(),
      v(),
      f(),
      (dt = W()),
      (ft = {
        step_viewed: Z.CHATGPT_SUBSCRIPTION_ONBOARDING_ACTION_STEP_VIEWED,
        continue_tapped:
          Z.CHATGPT_SUBSCRIPTION_ONBOARDING_ACTION_CONTINUE_TAPPED,
        try_feature_tapped:
          Z.CHATGPT_SUBSCRIPTION_ONBOARDING_ACTION_TRY_FEATURE_TAPPED,
        close_tapped: Z.CHATGPT_SUBSCRIPTION_ONBOARDING_ACTION_CLOSE_TAPPED,
        completed: Z.CHATGPT_SUBSCRIPTION_ONBOARDING_ACTION_COMPLETED,
      }),
      (pt = {
        welcome: X.CHATGPT_SUBSCRIPTION_ONBOARDING_STEP_WELCOME,
        files: X.CHATGPT_SUBSCRIPTION_ONBOARDING_STEP_FILES,
        images: X.CHATGPT_SUBSCRIPTION_ONBOARDING_STEP_IMAGE_GENERATION,
        plugins: X.CHATGPT_SUBSCRIPTION_ONBOARDING_STEP_PLUGINS,
        work: X.CHATGPT_SUBSCRIPTION_ONBOARDING_STEP_WORK,
        sites: X.CHATGPT_SUBSCRIPTION_ONBOARDING_STEP_SITES,
        voice: X.CHATGPT_SUBSCRIPTION_ONBOARDING_STEP_VOICE,
      }));
  }))();
}
function ht(e) {
  let t = (0, yt.c)(63),
    n = Y(u),
    r = Y(Se),
    o = _e(xt),
    s;
  t[0] !== o || t[1] !== e.onStartVoice
    ? ((s = e.onStartVoice), (t[0] = o), (t[1] = e.onStartVoice), (t[2] = s))
    : (s = t[2]);
  let c = l(),
    d = c.accountId ?? ``,
    f;
  t[3] === d ? (f = t[4]) : ((f = ze(d)), (t[3] = d), (t[4] = f));
  let p = c.accountId != null,
    m;
  t[5] !== f || t[6] !== p
    ? ((m = { ...f, staleTime: 0, enabled: p }),
      (t[5] = f),
      (t[6] = p),
      (t[7] = m))
    : (m = t[7]);
  let { data: h, isPending: g, isError: _ } = U(m),
    v = te(),
    y = K(),
    [b, x] = (0, bt.useState)(null),
    S;
  t[8] !== r.value.conversationId ||
  t[9] !== r.value.kind ||
  t[10] !== v.key ||
  t[11] !== v.pathname ||
  t[12] !== v.state ||
  t[13] !== y ||
  t[14] !== n
    ? ((S = async (e) => {
        let t = e !== void 0 && e;
        x(null);
        let a = r.value.kind === `chatgpt` ? r.value.conversationId : null,
          o = y(
            { pathname: v.pathname, search: ``, hash: `` },
            {
              replace: !0,
              state: {
                ...v.state,
                focusComposerNonce: Date.now(),
                initialChatGptConversationId:
                  a != null && A(a) ? a : v.state?.initialChatGptConversationId,
              },
            },
          );
        if (!t) return !0;
        (await o,
          await n.when((e) => {
            let t = e.get(i);
            return t != null && t.key !== v.key;
          }));
        let s = n.get(i);
        return s?.pathname === v.pathname && s.search === `` && s.hash === ``;
      }),
      (t[8] = r.value.conversationId),
      (t[9] = r.value.kind),
      (t[10] = v.key),
      (t[11] = v.pathname),
      (t[12] = v.state),
      (t[13] = y),
      (t[14] = n),
      (t[15] = S))
    : (S = t[15]);
  let C = S,
    w = `${c.userId}:${c.accountId}:student`,
    T = a(),
    E = h?.account,
    D =
      v.hash === `#plus_onboarding` &&
      v.search === `?plus_onboarding_origin=homepage`,
    O = v.search === `` || v.search === `?refresh_account=true`,
    k =
      v.search === `?refresh_account=true&campaign=students_2026` ||
      v.search === `?campaign=students_2026`,
    j =
      (v.hash === `#plus_onboarding`
        ? O || D || k
        : v.hash === `#pro_onboarding` && O) &&
      (c.isLoading || (c.accountId != null && c.userId != null && g)),
    M = E?.account_id ?? ``,
    P = c.userId ?? ``,
    F =
      E?.structure === `personal` &&
      E.plan_type === `plus` &&
      h?.entitlement.has_active_subscription === !0,
    I = h?.entitlement.discount,
    L,
    R;
  t[16] !== v.hash ||
  t[17] !== v.search ||
  t[18] !== O ||
  t[19] !== M ||
  t[20] !== P ||
  t[21] !== F ||
  t[22] !== I
    ? ((L = { id: M, accountUserId: P, isPaidPlus: F, discount: I }),
      (R =
        O &&
        (v.hash === `` ||
          (v.hash === `#plus_onboarding` &&
            v.search === `?refresh_account=true`)) &&
        Ge(L)),
      (t[16] = v.hash),
      (t[17] = v.search),
      (t[18] = O),
      (t[19] = M),
      (t[20] = P),
      (t[21] = F),
      (t[22] = I),
      (t[23] = L),
      (t[24] = R))
    : ((L = t[23]), (R = t[24]));
  let z = N(R ? `1139852989` : !1),
    B = L.isPaidPlus && (b === w || z || (k && v.hash === `#plus_onboarding`)),
    V = v.hash === `#plus_onboarding` ? `plus` : `pro`,
    H = B ? w : `${c.userId}:${c.accountId}:${V}`;
  if (
    !(
      !c.isLoading &&
      !g &&
      !_ &&
      h?.can_access_with_session !== !1 &&
      c.userId != null &&
      E?.account_id === c.accountId &&
      E?.structure === `personal` &&
      (b === H || (e.canPresent && !T)) &&
      (B ||
        ((O || D) &&
          (v.hash === `#plus_onboarding` || v.hash === `#pro_onboarding`) &&
          (V === `plus` ? E.plan_type === `plus` : ee(E.plan_type))))
    )
  ) {
    if (j) {
      let n;
      t[25] === e
        ? (n = t[26])
        : ((n = (t) =>
            e.renderCandidates([
              ...t,
              {
                id: `subscription-onboarding`,
                isEligible: !1,
                isLoading: !0,
                content: null,
              },
            ])),
          (t[25] = e),
          (t[26] = n));
      let r = n,
        i;
      t[27] === H
        ? (i = t[28])
        : ((i = (0, $.jsx)(vt, { id: H, status: `loading` })),
          (t[27] = H),
          (t[28] = i));
      let a;
      t[29] !== e.homeCandidates || t[30] !== r
        ? ((a = e.homeCandidates == null ? r([]) : e.homeCandidates(r)),
          (t[29] = e.homeCandidates),
          (t[30] = r),
          (t[31] = a))
        : (a = t[31]);
      let o;
      return (
        t[32] !== i || t[33] !== a
          ? ((o = (0, $.jsxs)($.Fragment, { children: [i, a] })),
            (t[32] = i),
            (t[33] = a),
            (t[34] = o))
          : (o = t[34]),
        o
      );
    }
    let n;
    return (
      t[35] !== e.homeCandidates || t[36] !== e.renderCandidates
        ? ((n =
            e.homeCandidates == null
              ? e.renderCandidates([])
              : e.homeCandidates(e.renderCandidates)),
          (t[35] = e.homeCandidates),
          (t[36] = e.renderCandidates),
          (t[37] = n))
        : (n = t[37]),
      n
    );
  }
  if (B) {
    let n;
    t[38] !== E.account_id ||
    t[39] !== c.userId ||
    t[40] !== z ||
    t[41] !== C ||
    t[42] !== s ||
    t[43] !== H ||
    t[44] !== b ||
    t[45] !== e ||
    t[46] !== L
      ? ((n = (t) =>
          e.renderCandidates([
            ...t,
            {
              id: `subscription-onboarding`,
              isEligible: !0,
              isLoading: !1,
              trackVisibility: !0,
              content: (0, $.jsx)(vt, {
                id: H,
                children: (0, $.jsx)(
                  ct,
                  {
                    ...e,
                    onStartVoice: s,
                    account: L,
                    automatic: z,
                    alreadyPresented: b === H,
                    onPresented: () => x(H),
                    onClosed: C,
                  },
                  `${c.userId}:${E.account_id}`,
                ),
              }),
            },
          ])),
        (t[38] = E.account_id),
        (t[39] = c.userId),
        (t[40] = z),
        (t[41] = C),
        (t[42] = s),
        (t[43] = H),
        (t[44] = b),
        (t[45] = e),
        (t[46] = L),
        (t[47] = n))
      : (n = t[47]);
    let r = n,
      i;
    return (
      t[48] !== e.homeCandidates || t[49] !== r
        ? ((i = e.homeCandidates == null ? r([]) : e.homeCandidates(r)),
          (t[48] = e.homeCandidates),
          (t[49] = r),
          (t[50] = i))
        : (i = t[50]),
      i
    );
  }
  let W = `${c.userId}:${E.account_id}:${V}`,
    G;
  t[51] === H ? (G = t[52]) : ((G = () => x(H)), (t[51] = H), (t[52] = G));
  let q = h?.entitlement.has_active_subscription === !0,
    J;
  return (
    t[53] !== D ||
    t[54] !== C ||
    t[55] !== s ||
    t[56] !== V ||
    t[57] !== H ||
    t[58] !== e ||
    t[59] !== W ||
    t[60] !== G ||
    t[61] !== q
      ? ((J = (0, $.jsx)(
          gt,
          {
            ...e,
            onStartVoice: s,
            plan: V,
            presentationOwner: H,
            onPresented: G,
            onClosed: C,
            isHomepageEntry: D,
            hasPaidSubscription: q,
          },
          W,
        )),
        (t[53] = D),
        (t[54] = C),
        (t[55] = s),
        (t[56] = V),
        (t[57] = H),
        (t[58] = e),
        (t[59] = W),
        (t[60] = G),
        (t[61] = q),
        (t[62] = J))
      : (J = t[62]),
    J
  );
}
function gt(e) {
  let n = (0, yt.c)(66),
    {
      renderCandidates: i,
      homeCandidates: a,
      onSelectIntelligence: s,
      onCreateImage: c,
      onStartVoice: l,
      onStartConversation: d,
      canStartConversation: f,
      hasPaidSubscription: p,
      plan: m,
      presentationOwner: h,
      onPresented: g,
      onClosed: v,
      isHomepageEntry: y,
    } = e,
    x = Y(u),
    { client: S, isLoading: C } = _(),
    w = E(),
    T = K(),
    D = Ne(),
    O = _e(Pe),
    k;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = { name: `codex.browser` }), (n[0] = k))
    : (k = n[0]);
  let A = L(j, k),
    N = ie(`(min-width: 640px)`),
    [P, F] = (0, bt.useState)(!0),
    I = o(),
    R = m === `pro` && N && A.isCapable,
    z = (0, bt.useRef)(null),
    B,
    V;
  if (
    n[1] !== f ||
    n[2] !== O ||
    n[3] !== p ||
    n[4] !== a ||
    n[5] !== w ||
    n[6] !== y ||
    n[7] !== I ||
    n[8] !== N ||
    n[9] !== T ||
    n[10] !== v ||
    n[11] !== c ||
    n[12] !== g ||
    n[13] !== s ||
    n[14] !== d ||
    n[15] !== l ||
    n[16] !== P ||
    n[17] !== m ||
    n[18] !== h ||
    n[19] !== i ||
    n[20] !== x ||
    n[21] !== R ||
    n[22] !== D ||
    n[23] !== S ||
    n[24] !== C
  ) {
    let e,
      o = !1,
      u = m === `plus` && !y && C;
    if (m === `pro`) {
      let t;
      (n[27] === S
        ? (t = n[28])
        : ((t = M(S, `1895559448`).get(`onboarding_variant`, `off`)),
          (n[27] = S),
          (n[28] = t)),
        (e = t === `carousel_v1`));
    } else if (y) e = !0;
    else if (C) e = !1;
    else if (p && b(S, `489096038`)) ((e = !0), (o = !0));
    else if (M(S, `823322201`).get(`enabled`, !1)) {
      let t;
      (n[29] === S
        ? (t = n[30])
        : ((t = M(S, `3081805378`).get(`carousel_onboarding_variant`, `off`)),
          (n[29] = S),
          (n[30] = t)),
        (e = t === `carousel_v1`));
    } else e = !1;
    let _;
    n[31] !== y || n[32] !== g || n[33] !== m || n[34] !== x
      ? ((_ = (e) => {
          (e.action === `step_viewed` && g(),
            t(x, De, {
              action: St[e.action],
              step: Ct[e.pageId],
              entryPoint: y
                ? Ee.CHATGPT_SUBSCRIPTION_ONBOARDING_ENTRY_POINT_ANNOUNCEMENT_UNIVERSAL_LINK
                : Ee.CHATGPT_SUBSCRIPTION_ONBOARDING_ENTRY_POINT_ACCOUNT_PLAN_TRANSITION,
              stepPosition: ne(e.pageIndex + 1),
              presentedSteps: e.presentedPageIds.map(_t),
              ...(m === `pro`
                ? { variant: ke.CHATGPT_SUBSCRIPTION_ONBOARDING_VARIANT_PRO }
                : {}),
            }));
        }),
        (n[31] = y),
        (n[32] = g),
        (n[33] = m),
        (n[34] = x),
        (n[35] = _))
      : (_ = n[35]);
    let E = _,
      k;
    n[36] === I
      ? (k = n[37])
      : ((k = (e) => {
          let { action: t, pageId: n } = e;
          t === `try_feature` && I() && (z.current = n);
        }),
        (n[36] = I),
        (n[37] = k));
    let A = k,
      j;
    n[38] !== I ||
    n[39] !== T ||
    n[40] !== v ||
    n[41] !== c ||
    n[42] !== s ||
    n[43] !== l ||
    n[44] !== m ||
    n[45] !== x ||
    n[46] !== R ||
    n[47] !== D
      ? ((j = async () => {
          if (!I()) return;
          let e = z.current;
          z.current = null;
          let t = v(e === `work` || e === `codex` || e === `voice`);
          switch (e) {
            case `intelligence`:
              s(m === `pro` ? `pro` : `standard`);
              return;
            case `images`:
              c();
              return;
            case `personalization`:
              T(`/plugins`);
              return;
            case `work`:
              (await t) && x.get(Pe) && Ae(x, `work`);
              return;
            case `voice`:
              (await t) && l?.();
              return;
            case `codex`:
              (await t) &&
                R &&
                Oe(x, {
                  codexLocalAccessStatus: x.get(fe).status,
                  currentMode: x.get(Fe),
                  navigate: T,
                  nextMode: `codex`,
                  openHome: !0,
                  startNewConversation: D,
                });
              return;
            case null:
              return;
          }
        }),
        (n[38] = I),
        (n[39] = T),
        (n[40] = v),
        (n[41] = c),
        (n[42] = s),
        (n[43] = l),
        (n[44] = m),
        (n[45] = x),
        (n[46] = R),
        (n[47] = D),
        (n[48] = j))
      : (j = n[48]);
    let L = j,
      H;
    n[49] === w.locale
      ? (H = n[50])
      : ((H = r(w.locale)), (n[49] = w.locale), (n[50] = H));
    let U;
    n[51] !== N ||
    n[52] !== A ||
    n[53] !== L ||
    n[54] !== E ||
    n[55] !== P ||
    n[56] !== H
      ? ((U = {
          Frame: et,
          isScreenAtLeastSm: N,
          direction: H,
          open: P,
          onOpenChange: F,
          onCloseComplete: L,
          onAction: A,
          onInteraction: E,
        }),
        (n[51] = N),
        (n[52] = A),
        (n[53] = L),
        (n[54] = E),
        (n[55] = P),
        (n[56] = H),
        (n[57] = U))
      : (U = n[57]);
    let W = U,
      G;
    if (o) G = (0, $.jsx)(ot, { canStart: f, onStart: d });
    else if (m === `plus`) G = (0, $.jsx)(Xe, { ...W });
    else {
      let e;
      (n[58] === w
        ? (e = n[59])
        : ((e = w.formatMessage({
            id: `chatgpt.pro_onboarding.carousel.page.codex.open_button.label`,
            defaultMessage: `Try Codex`,
            description: `Button in the Pro onboarding tour that closes the tour and opens Codex in the current app.`,
          })),
          (n[58] = w),
          (n[59] = e)),
        (G = (0, $.jsx)(Ke, {
          ...W,
          codexActionLabel: e,
          featurePageIds: R ? Ue : He,
          canStartVoice: l != null,
          canStartWork: O,
        })));
    }
    o || (G = (0, $.jsx)(vt, { id: h, children: G }));
    let ee = (t) =>
      i([
        ...t,
        {
          id: `subscription-onboarding`,
          isEligible: e,
          isLoading: u,
          content: e ? G : null,
          trackVisibility: !0,
        },
      ]);
    (n[60] !== h || n[61] !== u
      ? ((B = u && (0, $.jsx)(vt, { id: h, status: `loading` })),
        (n[60] = h),
        (n[61] = u),
        (n[62] = B))
      : (B = n[62]),
      (V = a == null ? ee([]) : a(ee)),
      (n[1] = f),
      (n[2] = O),
      (n[3] = p),
      (n[4] = a),
      (n[5] = w),
      (n[6] = y),
      (n[7] = I),
      (n[8] = N),
      (n[9] = T),
      (n[10] = v),
      (n[11] = c),
      (n[12] = g),
      (n[13] = s),
      (n[14] = d),
      (n[15] = l),
      (n[16] = P),
      (n[17] = m),
      (n[18] = h),
      (n[19] = i),
      (n[20] = x),
      (n[21] = R),
      (n[22] = D),
      (n[23] = S),
      (n[24] = C),
      (n[25] = B),
      (n[26] = V));
  } else ((B = n[25]), (V = n[26]));
  let H;
  return (
    n[63] !== B || n[64] !== V
      ? ((H = (0, $.jsxs)($.Fragment, { children: [B, V] })),
        (n[63] = B),
        (n[64] = V),
        (n[65] = H))
      : (H = n[65]),
    H
  );
}
function _t(e) {
  return Ct[e];
}
function vt(e) {
  let t = (0, yt.c)(6),
    { id: n, status: r, children: i } = e,
    a = r === void 0 ? `eligible` : r,
    o = `subscription-onboarding:${n}`,
    s;
  t[0] === i ? (s = t[1]) : ((s = () => i), (t[0] = i), (t[1] = s));
  let c;
  return (
    t[2] !== a || t[3] !== o || t[4] !== s
      ? ((c = (0, $.jsx)(Le, {
          source: `subscription-onboarding`,
          candidate: { id: o, status: a, render: s },
        })),
        (t[2] = a),
        (t[3] = o),
        (t[4] = s),
        (t[5] = c))
      : (c = t[5]),
    c
  );
}
var yt, bt, $, xt, St, Ct;
function wt() {
  return (wt = e(() => {
    ((yt = oe()),
      Ye(),
      w(),
      Me(),
      ce(),
      G(),
      (bt = V()),
      S(),
      P(),
      Ie(),
      d(),
      n(),
      C(),
      m(),
      je(),
      Ce(),
      we(),
      h(),
      Re(),
      at(),
      y(),
      ye(),
      x(),
      F(),
      g(),
      be(),
      xe(),
      Te(),
      f(),
      ve(),
      mt(),
      ($ = W()),
      (xt = T(u, ({ get: e }) => !1)),
      (St = {
        step_viewed: Z.CHATGPT_SUBSCRIPTION_ONBOARDING_ACTION_STEP_VIEWED,
        continue_tapped:
          Z.CHATGPT_SUBSCRIPTION_ONBOARDING_ACTION_CONTINUE_TAPPED,
        try_feature_tapped:
          Z.CHATGPT_SUBSCRIPTION_ONBOARDING_ACTION_TRY_FEATURE_TAPPED,
        close_tapped: Z.CHATGPT_SUBSCRIPTION_ONBOARDING_ACTION_CLOSE_TAPPED,
        completed: Z.CHATGPT_SUBSCRIPTION_ONBOARDING_ACTION_COMPLETED,
      }),
      (Ct = {
        welcome: X.CHATGPT_SUBSCRIPTION_ONBOARDING_STEP_WELCOME,
        intelligence: X.CHATGPT_SUBSCRIPTION_ONBOARDING_STEP_INTELLIGENCE,
        images: X.CHATGPT_SUBSCRIPTION_ONBOARDING_STEP_IMAGE_GENERATION,
        personalization: X.CHATGPT_SUBSCRIPTION_ONBOARDING_STEP_PERSONALIZATION,
        work: X.CHATGPT_SUBSCRIPTION_ONBOARDING_STEP_WORK,
        codex: X.CHATGPT_SUBSCRIPTION_ONBOARDING_STEP_UNSPECIFIED,
        voice: X.CHATGPT_SUBSCRIPTION_ONBOARDING_STEP_VOICE,
        trial_extension: X.CHATGPT_SUBSCRIPTION_ONBOARDING_STEP_TRIAL_EXPIRY,
      }));
  }))();
}
wt();
export { ht as SubscriptionOnboarding };
//# sourceMappingURL=subscription-onboarding-24b3bf25f229.js.map
