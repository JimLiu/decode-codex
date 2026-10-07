const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./setup-dialog-6c62d7e58f0e.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./formatIncompletePhoneNumber-64e801fcc109.js",
      "./parsePhoneNumber-d60824298d64.js",
      "./text-message-instructions-8432c08d3ac5.js",
      "./parsePhoneNumber-1c038b3a80d8.js",
      "./withMetadataArgument-66f337837d55.js",
      "./text-unavailable-5def44563931.js",
      "./setup-dialog-f33f84359d22.js",
      "./contact-ready-1b6ba91cfc3b.js",
      "./contact-ready-dfd7fa950fe1.css",
      "./rate-limit-a3a9207e7c7e.js",
      "./setup-dialog-63e184716e35.css",
      "./setup-dialog-fdd6edc7c40d.js",
      "./api-91cb751e42de.js",
      "./oauth-resume-c66231ea8e68.js",
      "./plugin-connected-account-links-adb50c29349b.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Jt as n,
  $S as r,
  $un as i,
  B3 as a,
  BS as o,
  CW as s,
  Dl as c,
  FW as l,
  GJt as u,
  GS as d,
  HMt as f,
  IW as p,
  Igt as m,
  KJt as h,
  KS as g,
  LE as _,
  LW as v,
  ME as y,
  Mnt as b,
  Nin as x,
  Nnt as ee,
  O5t as S,
  Oin as C,
  Ol as w,
  P7t as T,
  PE as E,
  QJt as D,
  Qun as O,
  RE as k,
  Rin as te,
  Rtt as A,
  TE as j,
  US as M,
  VS as N,
  Vj as ne,
  WMt as P,
  WS as re,
  Y5t as F,
  YS as ie,
  ZA as I,
  ZJt as L,
  ZS as ae,
  _7t as oe,
  _Yt as se,
  _l as R,
  a_t as z,
  cC as B,
  c_t as V,
  cfn as H,
  dC as ce,
  dYt as le,
  eC as U,
  eYt as ue,
  eln as W,
  f7t as G,
  fC as de,
  fvt as fe,
  gYt as pe,
  g_t as me,
  gl as he,
  hl as ge,
  i7t as _e,
  i_t as ve,
  ikt as ye,
  lkt as be,
  lvt as xe,
  m7t as Se,
  mkt as K,
  ml as Ce,
  n7t as we,
  oC as Te,
  oun as Ee,
  pC as De,
  pl as Oe,
  sfn as q,
  tC as J,
  uYt as Y,
  vYt as ke,
  v_t as Ae,
  vl as je,
  vtt as Me,
  w7 as Ne,
  wE as Pe,
  y7t as X,
  zgt as Fe,
  ztt as Ie,
} from "./app-shared-122c56612a72.js";
import {
  CB as Le,
  Dhn as Re,
  Ehn as ze,
  Fhn as Be,
  Frt as Ve,
  Ihn as He,
  Irt as Ue,
  JY as We,
  Lrt as Ge,
  Mhn as Ke,
  Prt as qe,
  Rrt as Je,
  Thn as Ye,
  YY as Xe,
  _hn as Ze,
  eyn as Qe,
  ghn as $e,
  hhn as et,
  khn as tt,
  mhn as nt,
  nyn as rt,
  tyn as it,
  vhn as at,
  wB as ot,
  whn as st,
} from "./app-initial-69cd8dbddec5.js";
import { a as ct, i as lt } from "./activity-state-label-88289f2702a1.js";
import { n as ut, t as dt } from "./contact-ready-1b6ba91cfc3b.js";
import {
  a as ft,
  i as pt,
  s as mt,
} from "./text-message-instructions-8432c08d3ac5.js";
import { n as ht, t as gt } from "./parsePhoneNumber-1c038b3a80d8.js";
import { n as _t, t as vt } from "./text-unavailable-5def44563931.js";
import {
  a as yt,
  i as bt,
  n as xt,
  o as St,
  s as Ct,
  t as wt,
} from "./oauth-resume-e21b0a1ed5b2.js";
import {
  a as Tt,
  i as Et,
  n as Dt,
  o as Ot,
  s as kt,
  t as At,
} from "./rate-limit-a3a9207e7c7e.js";
import { n as jt, r as Mt, t as Nt } from "./api-91cb751e42de.js";
import { n as Pt, r as Ft } from "./oauth-resume-c66231ea8e68.js";
function It(e) {
  let t = (0, Bt.c)(13),
    {
      children: n,
      conversationId: r,
      isVisible: i,
      mode: a,
      onSetup: o,
      onClose: s,
    } = e,
    c = a === void 0 ? `section` : a,
    l = X(Ye) !== `disabled`,
    u = X(at),
    d = X(ye),
    f = X(be);
  if (!u) return null;
  if (!l && (c === `shortcut` || c === `setup`)) {
    let e;
    return (
      t[0] === n
        ? (e = t[1])
        : ((e = (0, Z.jsx)(Z.Fragment, { children: n })),
          (t[0] = n),
          (t[1] = e)),
      e
    );
  }
  let p = `${d}:${f}:${r}:${l}`,
    m;
  return (
    t[2] !== d ||
    t[3] !== n ||
    t[4] !== r ||
    t[5] !== i ||
    t[6] !== l ||
    t[7] !== c ||
    t[8] !== s ||
    t[9] !== o ||
    t[10] !== p ||
    t[11] !== f
      ? ((m = (0, Z.jsx)(
          Lt,
          {
            accountId: d,
            conversationId: r,
            isVisible: i,
            messagingEnabled: l,
            mode: c,
            userId: f,
            onSetup: o,
            onClose: s,
            children: n,
          },
          p,
        )),
        (t[2] = d),
        (t[3] = n),
        (t[4] = r),
        (t[5] = i),
        (t[6] = l),
        (t[7] = c),
        (t[8] = s),
        (t[9] = o),
        (t[10] = p),
        (t[11] = f),
        (t[12] = m))
      : (m = t[12]),
    m
  );
}
function Lt(e) {
  let t = (0, Bt.c)(92),
    {
      accountId: n,
      children: r,
      conversationId: i,
      isVisible: o,
      messagingEnabled: s,
      mode: c,
      userId: l,
      onSetup: d,
      onClose: f,
    } = e,
    p = Se(u),
    m = te(),
    h = se(),
    g = oe(Re, i),
    _ = oe(tt, i) ?? g,
    v = (0, Vt.useRef)(null),
    [b, ee] = (0, Vt.useState)(null),
    S;
  t[0] !== n || t[1] !== l
    ? ((S = [`aeon-messaging-phone`, n, l]), (t[0] = n), (t[1] = l), (t[2] = S))
    : (S = t[2]);
  let C = S,
    w;
  t[3] === o ? (w = t[4]) : ((w = { enabled: o }), (t[3] = o), (t[4] = w));
  let T = oe(et, i, w),
    E = oe(o ? Ze : `unavailable`, i),
    D =
      E === `complete` ||
      E === `incomplete` ||
      E === `capacity` ||
      (T.data?.binding?.state === `active` &&
        (!s ||
          (T.data.texting_eligible === !1 &&
            (c === `section` || c === `content`)))),
    O = E === `capacity`,
    k;
  t[5] !== T || t[6] !== p
    ? ((k = () => {
        Promise.all([T.refetch(), p.get(V).refetch()]);
      }),
      (t[5] = T),
      (t[6] = p),
      (t[7] = k))
    : (k = t[7]);
  let A = k,
    j;
  t[8] !== n || t[9] !== i || t[10] !== p || t[11] !== l
    ? ((j = () => p.get($e, i) && p.get(ye) === n && p.get(be) === l),
      (t[8] = n),
      (t[9] = i),
      (t[10] = p),
      (t[11] = l),
      (t[12] = j))
    : (j = t[12]);
  let M = j,
    N;
  t[13] !== n || t[14] !== M || t[15] !== i || t[16] !== p || t[17] !== l
    ? ((N = async () => {
        if (n == null || l == null || !M())
          throw Error(`Your dot’s phone setup account changed`);
        let e = p.get(V);
        if (!e.isSuccess) throw Error(`Your primary dot is unavailable`);
        let t = e.data.selection;
        if (t != null && (t.thread_id !== i || !t.available))
          throw Error(`Your primary dot changed during phone setup`);
        let r = await p
          .get(ve)
          .mutateAsync({ accountId: n, userId: l, threadId: i });
        if (
          r.selection?.thread_id !== i ||
          !r.selection.available ||
          r.selection.aeon_id == null
        )
          throw Error(`Your primary dot changed during phone setup`);
        return r.selection.aeon_id;
      }),
      (t[13] = n),
      (t[14] = M),
      (t[15] = i),
      (t[16] = p),
      (t[17] = l),
      (t[18] = N))
    : (N = t[18]);
  let ne = N,
    P;
  t[19] !== n || t[20] !== h || t[21] !== C || t[22] !== p || t[23] !== l
    ? ((P = () => {
        h.invalidateQueries({
          exact: !0,
          queryKey: C,
          refetchType: p.get(ye) === n && p.get(be) === l ? `active` : `none`,
        });
      }),
      (t[19] = n),
      (t[20] = h),
      (t[21] = C),
      (t[22] = p),
      (t[23] = l),
      (t[24] = P))
    : (P = t[24]);
  let re = P,
    F;
  t[25] === f
    ? (F = t[26])
    : ((F = () => {
        (ee(null), f?.());
      }),
      (t[25] = f),
      (t[26] = F));
  let ie = F,
    I;
  t[27] === d
    ? (I = t[28])
    : ((I = () => {
        d == null ? ee(`settings`) : d(v.current);
      }),
      (t[27] = d),
      (t[28] = I));
  let L = I,
    ae = c !== `section` && (E === `loading` || E === `error`);
  if (c === `setup` && ae) {
    if (E === `loading`) {
      let e;
      return (
        t[29] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(ft, {})), (t[29] = e))
          : (e = t[29]),
        e
      );
    }
    let e;
    t[30] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(pt, {
          role: `alert`,
          title: (0, Z.jsx)(x, {
            id: `restricted.aeon.messaging.summary.loadError`,
            defaultMessage: `Couldn’t load text settings`,
            description: `Error in the Text setup card when phone or primary dot settings could not be loaded`,
          }),
          description: (0, Z.jsx)(x, {
            id: `restricted.aeon.messaging.summary.loadErrorDescription`,
            defaultMessage: `Try again to load your phone number and texting settings`,
            description: `Recovery guidance below the Text settings load error heading`,
          }),
        })),
        (t[30] = e))
      : (e = t[30]);
    let n;
    t[31] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, Z.jsx)(x, {
          id: `restricted.aeon.messaging.summary.tryAgain`,
          defaultMessage: `Try again`,
          description: `Button to retry loading phone and primary dot settings in the Text setup card`,
        })),
        (t[31] = n))
      : (n = t[31]);
    let r;
    return (
      t[32] === A
        ? (r = t[33])
        : ((r = (0, Z.jsxs)(`div`, {
            className: `flex flex-col gap-6`,
            children: [
              e,
              (0, Z.jsx)(y, {
                color: `primary`,
                size: `detailAction`,
                onClick: A,
                children: n,
              }),
            ],
          })),
          (t[32] = A),
          (t[33] = r)),
      r
    );
  }
  let R;
  t[34] !== O ||
  t[35] !== i ||
  t[36] !== D ||
  t[37] !== c ||
  t[38] !== d ||
  t[39] !== b ||
  t[40] !== L ||
  t[41] !== T.data ||
  t[42] !== E
    ? ((R =
        c !== `setup` && D
          ? (0, Z.jsx)(Rt, {
              conversationId: i,
              binding: O ? null : (T.data?.binding ?? null),
              destinationPhoneNumber:
                E === `complete` && T.data?.texting?.thread_id === i
                  ? T.data.texting.destination_phone_number
                  : null,
              mode: c,
              open: d != null && (O || E === `incomplete`) ? void 0 : b != null,
              triggerRef: v,
              onOpen: () => {
                (O || E === `incomplete`) &&
                (c === `shortcut` || T.data?.binding?.state !== `active`)
                  ? L()
                  : ee(`settings`);
              },
            })
          : null),
      (t[34] = O),
      (t[35] = i),
      (t[36] = D),
      (t[37] = c),
      (t[38] = d),
      (t[39] = b),
      (t[40] = L),
      (t[41] = T.data),
      (t[42] = E),
      (t[43] = R))
    : (R = t[43]);
  let z;
  t[44] !== m || t[45] !== c || t[46] !== E || t[47] !== A || t[48] !== ae
    ? ((z = ae
        ? (0, Z.jsx)(lt, {
            ref: v,
            mode: c === `setup` ? `content` : c,
            icon: c === `shortcut` ? (0, Z.jsx)(a, {}) : (0, Z.jsx)(Ne, {}),
            disabled: E === `loading`,
            loading: E === `loading`,
            "aria-busy": E === `loading`,
            title:
              E === `error`
                ? m.formatMessage({
                    id: `restricted.aeon.messaging.summary.retry`,
                    defaultMessage: `Couldn’t load text settings. Try again`,
                    description: `Tooltip for the dot Text action when its phone or primary dot settings failed to load`,
                  })
                : m.formatMessage({
                    id: `orbit.messaging.summary.loadingAction`,
                    defaultMessage: `Loading text settings…`,
                    description: `Tooltip for the dot Text action while phone settings are loading`,
                  }),
            onClick: A,
            children: (0, Z.jsx)(x, {
              id: `restricted.aeonMessaging.textShortcut`,
              defaultMessage: `Text`,
              description: `Button opening the dot's text messaging phone settings`,
            }),
          })
        : null),
      (t[44] = m),
      (t[45] = c),
      (t[46] = E),
      (t[47] = A),
      (t[48] = ae),
      (t[49] = z))
    : (z = t[49]);
  let B;
  t[50] !== r || t[51] !== z || t[52] !== R
    ? ((B = (0, Z.jsxs)(Z.Fragment, { children: [R, z, r] })),
      (t[50] = r),
      (t[51] = z),
      (t[52] = R),
      (t[53] = B))
    : (B = t[53]);
  let H = B,
    ce = null;
  if (D || r != null || ae) {
    let e;
    (t[54] !== H || t[55] !== c
      ? ((e =
          c === `section`
            ? (0, Z.jsx)(We.Section, {
                sectionKey: `aeon-messaging-channels`,
                mode: `headerless`,
                children: H,
              })
            : H),
        (t[54] = H),
        (t[55] = c),
        (t[56] = e))
      : (e = t[56]),
      (ce = e));
  }
  let le;
  t[57] !== n ||
  t[58] !== O ||
  t[59] !== M ||
  t[60] !== ie ||
  t[61] !== i ||
  t[62] !== ne ||
  t[63] !== D ||
  t[64] !== s ||
  t[65] !== c ||
  t[66] !== b ||
  t[67] !== _ ||
  t[68] !== T.data?.binding ||
  t[69] !== E ||
  t[70] !== h ||
  t[71] !== C ||
  t[72] !== re ||
  t[73] !== l
    ? ((le =
        ((c === `setup` && E !== `complete`) || b != null) &&
        D &&
        n != null &&
        l != null
          ? (0, Z.jsx)(
              Ht,
              {
                accountId: n,
                atCapacity: O,
                canStartSetup: M,
                initialBinding: T.data?.binding ?? null,
                initialStep:
                  s && (c === `setup` || b === `activation`) ? `phone` : void 0,
                presentation: c === `setup` ? `embedded` : `dialog`,
                orbitName: _,
                ensureCurrentOrbitIsPrimary: ne,
                onBindingChange: (e) => {
                  h.setQueryData(C, (t) => ({
                    texting_eligible: t?.texting_eligible,
                    texting_can_setup: t?.texting_can_setup,
                    ...e,
                  }));
                },
                onActivated: (e) => {
                  (h.setQueryData(C, (t) =>
                    t?.binding?.state === `active` &&
                    t.binding.generation === e.binding?.generation &&
                    e.texting?.destination_phone_number != null
                      ? e
                      : t,
                  ),
                    re());
                },
                onCloseAutoFocus: () => v.current?.focus(),
                onClose: ie,
                onRefresh: re,
              },
              `${n}:${l}:${i}`,
            )
          : null),
      (t[57] = n),
      (t[58] = O),
      (t[59] = M),
      (t[60] = ie),
      (t[61] = i),
      (t[62] = ne),
      (t[63] = D),
      (t[64] = s),
      (t[65] = c),
      (t[66] = b),
      (t[67] = _),
      (t[68] = T.data?.binding),
      (t[69] = E),
      (t[70] = h),
      (t[71] = C),
      (t[72] = re),
      (t[73] = l),
      (t[74] = le))
    : (le = t[74]);
  let U = le,
    ue;
  t[75] !== i || t[76] !== c || t[77] !== T.data || t[78] !== E
    ? ((ue =
        c === `setup` && E === `complete` && T.data?.texting != null
          ? (0, Z.jsx)(dt, {
              conversationId: i,
              method: `text`,
              destination: T.data.texting.destination_phone_number,
            })
          : null),
      (t[75] = i),
      (t[76] = c),
      (t[77] = T.data),
      (t[78] = E),
      (t[79] = ue))
    : (ue = t[79]);
  let W;
  t[80] !== D || t[81] !== c || t[82] !== E
    ? ((W =
        c === `setup` && E === `unavailable` && !D ? (0, Z.jsx)(vt, {}) : null),
      (t[80] = D),
      (t[81] = c),
      (t[82] = E),
      (t[83] = W))
    : (W = t[83]);
  let G;
  t[84] !== c || t[85] !== U
    ? ((G =
        c === `setup`
          ? U
          : (0, Z.jsx)(Vt.Suspense, { fallback: null, children: U })),
      (t[84] = c),
      (t[85] = U),
      (t[86] = G))
    : (G = t[86]);
  let de;
  return (
    t[87] !== ce || t[88] !== ue || t[89] !== W || t[90] !== G
      ? ((de = (0, Z.jsxs)(Z.Fragment, { children: [ce, ue, W, G] })),
        (t[87] = ce),
        (t[88] = ue),
        (t[89] = W),
        (t[90] = G),
        (t[91] = de))
      : (de = t[91]),
    de
  );
}
function Rt(e) {
  let t = (0, Bt.c)(32),
    {
      binding: n,
      conversationId: r,
      destinationPhoneNumber: i,
      mode: s,
      onOpen: l,
      open: u,
      triggerRef: d,
    } = e,
    f = te(),
    p = oe(Re, r),
    m = oe(tt, r) ?? p,
    h = s === `shortcut` ? i : n?.phone_number,
    g,
    _,
    v,
    y;
  if (t[0] !== n?.state || t[1] !== h || t[2] !== f || t[3] !== s) {
    if (
      ((v =
        n?.state === `active` && h != null
          ? (ht(h)?.formatInternational() ?? h)
          : null),
      (_ = v != null),
      (y = s === `shortcut` && _),
      s === `shortcut`)
    ) {
      let e;
      (t[8] === f
        ? (e = t[9])
        : ((e = f.formatMessage({
            id: `restricted.aeonMessaging.textShortcutLabel`,
            defaultMessage: `Text messaging settings`,
            description: `Accessible label for the Text button in the dot profile`,
          })),
          (t[8] = f),
          (t[9] = e)),
        (g = e));
    } else
      _ &&
        (g = f.formatMessage(
          {
            id: `restricted.aeon.messaging.summary.remove`,
            defaultMessage: `Remove phone number {phoneNumber}`,
            description: `Accessible label for a verified phone number that opens its removal confirmation`,
          },
          { phoneNumber: v },
        ));
    ((t[0] = n?.state),
      (t[1] = h),
      (t[2] = f),
      (t[3] = s),
      (t[4] = g),
      (t[5] = _),
      (t[6] = v),
      (t[7] = y));
  } else ((g = t[4]), (_ = t[5]), (v = t[6]), (y = t[7]));
  let b;
  if (s === `shortcut`) {
    let e;
    (t[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(x, {
          id: `restricted.aeonMessaging.textShortcut`,
          defaultMessage: `Text`,
          description: `Button opening the dot's text messaging phone settings`,
        })),
        (t[10] = e))
      : (e = t[10]),
      (b = e));
  } else if (_) b = v;
  else {
    let e;
    (t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(x, {
          id: `restricted.aeon.messaging.summary.setup`,
          defaultMessage: `Set up phone number`,
          description: `Action on a dot summary card that begins phone setup for text messaging`,
        })),
        (t[11] = e))
      : (e = t[11]),
      (b = e));
  }
  let S;
  t[12] === s
    ? (S = t[13])
    : ((S = s === `shortcut` ? (0, Z.jsx)(a, {}) : (0, Z.jsx)(Ne, {})),
      (t[12] = s),
      (t[13] = S));
  let C = y ? void 0 : u,
    w = y ? void 0 : `dialog`,
    T = y ? void 0 : l,
    E;
  t[14] !== g ||
  t[15] !== _ ||
  t[16] !== b ||
  t[17] !== s ||
  t[18] !== S ||
  t[19] !== C ||
  t[20] !== w ||
  t[21] !== T ||
  t[22] !== d
    ? ((E = (0, Z.jsx)(lt, {
        ref: d,
        mode: s,
        icon: S,
        selectable: _,
        "aria-label": g,
        "aria-expanded": C,
        "aria-haspopup": w,
        onClick: T,
        children: b,
      })),
      (t[14] = g),
      (t[15] = _),
      (t[16] = b),
      (t[17] = s),
      (t[18] = S),
      (t[19] = C),
      (t[20] = w),
      (t[21] = T),
      (t[22] = d),
      (t[23] = E))
    : (E = t[23]);
  let D = E,
    O;
  return (
    t[24] !== i ||
    t[25] !== l ||
    t[26] !== u ||
    t[27] !== m ||
    t[28] !== v ||
    t[29] !== y ||
    t[30] !== D
      ? ((O = y
          ? (0, Z.jsxs)(Te, {
              side: `bottom`,
              align: `center`,
              contentWidth: `menu`,
              triggerButton: D,
              onCloseAutoFocus: (e) => {
                u && e.preventDefault();
              },
              children: [
                (0, Z.jsx)(B.SectionLabel, {
                  children: (0, Z.jsxs)(`div`, {
                    className: `flex min-w-0 flex-col gap-1 whitespace-normal`,
                    children: [
                      (0, Z.jsx)(`span`, {
                        children: (0, Z.jsx)(x, {
                          id: `restricted.aeon.messaging.summary.textTitle.namedDot`,
                          defaultMessage: `Text {hasOrbitName, select, true {<b>{orbitName}</b>} other {your <b>dot</b>}}`,
                          description: `Heading above the assistant's destination phone number in its action menu. Use its private nickname when present; dot is the untranslated term for the user's agent. The b tag makes the name bold.`,
                          values: { orbitName: m, hasOrbitName: !He(m), b: zt },
                        }),
                      }),
                      (0, Z.jsx)(`span`, {
                        className: `text-base font-semibold break-all text-default select-text`,
                        children: v,
                      }),
                    ],
                  }),
                }),
                (0, Z.jsx)(B.Item, {
                  leftIconAsset: ee,
                  onClick: (e) => void o(i ?? v, e),
                  children: (0, Z.jsx)(x, {
                    id: `restricted.aeon.messaging.summary.copyOrbitPhone`,
                    defaultMessage: `Copy number`,
                    description: `Copies the dot's destination phone number from the Text menu`,
                  }),
                }),
                (0, Z.jsx)(B.Item, {
                  leftIconAsset: c,
                  href: `sms:${i}`,
                  onClick: (e) =>
                    it({
                      event: e,
                      href: `sms:${i}`,
                      initiator: `side_panel_menu`,
                    }),
                  children: (0, Z.jsx)(x, {
                    id: `orbit.messaging.openMessages`,
                    defaultMessage: `Open Messages`,
                    description: `Opens the device messaging app addressed to the provider-owned dot phone number returned by activation`,
                  }),
                }),
                (0, Z.jsx)(B.Separator, {}),
                (0, Z.jsx)(B.Item, {
                  leftIconAsset: Ie,
                  onSelect: l,
                  children: (0, Z.jsx)(x, {
                    id: `restricted.aeon.messaging.summary.removePhone`,
                    defaultMessage: `Remove texting`,
                    description: `Opens confirmation to remove the user's verified phone number from dot messaging`,
                  }),
                }),
              ],
            })
          : D),
        (t[24] = i),
        (t[25] = l),
        (t[26] = u),
        (t[27] = m),
        (t[28] = v),
        (t[29] = y),
        (t[30] = D),
        (t[31] = O))
      : (O = t[31]),
    O
  );
}
function zt(e) {
  return (0, Z.jsx)(`strong`, { children: e });
}
var Bt, Vt, Z, Ht;
function Ut() {
  return (Ut = e(() => {
    ((Bt = q()),
      w(),
      b(),
      A(),
      pe(),
      gt(),
      G(),
      (Vt = H()),
      C(),
      K(),
      E(),
      De(),
      Qe(),
      Me(),
      ze(),
      h(),
      Xe(),
      N(),
      Be(),
      Ke(),
      z(),
      st(),
      ct(),
      nt(),
      ut(),
      mt(),
      _t(),
      (Z = W()),
      i(),
      (Ht = (0, Vt.lazy)(async () => ({
        default: (
          await O(
            async () => {
              let { AeonMessagingPhoneSetupDialog: e } = await import(
                `./setup-dialog-6c62d7e58f0e.js`
              );
              return { AeonMessagingPhoneSetupDialog: e };
            },
            __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
            import.meta.url,
          )
        ).AeonMessagingPhoneSetupDialog,
      }))));
  }))();
}
var Wt;
function Gt() {
  return (Gt = e(() => {
    (G(),
      ke(),
      I(),
      h(),
      fe(),
      Fe(),
      me(),
      (Wt = T(u, (e, { get: t }) => {
        let n = S(e);
        return (
          t(xe) &&
          t(Ae, { hostId: t(ne, n), threadId: n }) &&
          t(m, n).data?.aeon_kind === `orbit`
        );
      })));
  }))();
}
function Kt(e) {
  let t = (0, Qt.c)(10),
    { api: n, mode: r, onSetup: i, threadId: a } = e,
    o = r === void 0 ? `section` : r;
  if (!oe(Wt, a)) {
    let e;
    return (
      t[0] === o
        ? (e = t[1])
        : ((e =
            o === `setup`
              ? (0, Q.jsxs)(`div`, {
                  className: `flex flex-col gap-6`,
                  children: [
                    (0, Q.jsx)(pt, {
                      description: (0, Q.jsx)(x, {
                        id: `restricted.aeon.slack.setup.unavailable.dot`,
                        defaultMessage: `Slack is unavailable for this dot`,
                        description: `Explains that this dot cannot currently be connected to Slack. A dot is an always-on agent; use dot as a common noun and preserve user-chosen names. Keep the singular term dot untranslated.`,
                      }),
                      title: (0, Q.jsx)(x, {
                        id: `restricted.aeon.slack.setup.unavailableTitle`,
                        defaultMessage: `Slack unavailable`,
                        description: `Heading when this dot cannot use Slack contact setup`,
                      }),
                    }),
                    (0, Q.jsx)(y, {
                      color: `primary`,
                      size: `detailAction`,
                      disabled: !0,
                      children: (0, Q.jsx)(x, {
                        id: `restricted.aeon.slack.addAction`,
                        defaultMessage: `Add to Slack`,
                        description: `Action in dot details that opens setup for direct messaging the dot in Slack`,
                      }),
                    }),
                  ],
                })
              : null),
          (t[0] = o),
          (t[1] = e)),
      e
    );
  }
  let s;
  t[2] !== n || t[3] !== o || t[4] !== i || t[5] !== a
    ? ((s = (0, Q.jsx)(qt, { threadId: a, api: n, mode: o, onSetup: i })),
      (t[2] = n),
      (t[3] = o),
      (t[4] = i),
      (t[5] = a),
      (t[6] = s))
    : (s = t[6]);
  let c = s,
    l;
  return (
    t[7] !== c || t[8] !== o
      ? ((l =
          o === `section`
            ? (0, Q.jsx)(We.Section, {
                sectionKey: `aeon-slack`,
                mode: `headerless`,
                children: c,
              })
            : c),
        (t[7] = c),
        (t[8] = o),
        (t[9] = l))
      : (l = t[9]),
    l
  );
}
function qt(e) {
  let t = (0, Qt.c)(8),
    { api: n, mode: r, onSetup: i, threadId: a } = e,
    o = n === void 0 ? Ge : n,
    s = r === void 0 ? `section` : r,
    c = X(ye),
    l = X(be),
    u = `${c}:${l}:${a}`,
    d;
  return (
    t[0] !== c ||
    t[1] !== o ||
    t[2] !== s ||
    t[3] !== i ||
    t[4] !== u ||
    t[5] !== a ||
    t[6] !== l
      ? ((d = (0, Q.jsx)(
          Jt,
          { accountId: c, api: o, mode: s, onSetup: i, threadId: a, userId: l },
          u,
        )),
        (t[0] = c),
        (t[1] = o),
        (t[2] = s),
        (t[3] = i),
        (t[4] = u),
        (t[5] = a),
        (t[6] = l),
        (t[7] = d))
      : (d = t[7]),
    d
  );
}
function Jt(e) {
  let t = (0, Qt.c)(172),
    { accountId: n, api: r, mode: i, onSetup: a, threadId: s, userId: l } = e,
    d = Se(u),
    f = (0, $t.useRef)(null),
    m = (0, $t.useRef)(null),
    h = (0, $t.useRef)(null),
    g,
    y;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = () => () => {
        (m.current?.abort(), h.current?.abort());
      }),
      (y = []),
      (t[0] = g),
      (t[1] = y))
    : ((g = t[0]), (y = t[1])),
    (0, $t.useEffect)(g, y));
  let b = we(),
    C;
  t[2] === b.state
    ? (C = t[3])
    : ((C = wt(b.state)), (t[2] = b.state), (t[3] = C));
  let w = C,
    T =
      w?.orbitSlackSetup.accountId === n &&
      w.orbitSlackSetup.userId === l &&
      w.orbitSlackSetup.threadId === s
        ? w
        : null,
    E =
      typeof T?.slackSetupFailure == `object`
        ? (T.slackSetupFailure.retryAtMs ?? T.slackSetupRetryAtMs)
        : T?.slackSetupRetryAtMs,
    [O, k] = (0, $t.useState)(a == null && T?.slackSetupFailure != null),
    [te, A] = (0, $t.useState)(!1),
    [j, M] = (0, $t.useState)(T?.slackSetupFailure),
    [N, ne] = (0, $t.useState)(!1),
    P = se(),
    { handleAppConnectOAuthStarted: re } = ot(),
    F,
    ie,
    I;
  t[4] !== n || t[5] !== r || t[6] !== s || t[7] !== l
    ? ((ie = Ve(n, l, s, r)),
      ({ queryKey: F } = ie),
      (I = [...F, `connect`]),
      (t[4] = n),
      (t[5] = r),
      (t[6] = s),
      (t[7] = l),
      (t[8] = F),
      (t[9] = ie),
      (t[10] = I))
    : ((F = t[8]), (ie = t[9]), (I = t[10]));
  let L = I,
    ae;
  t[11] === L
    ? (ae = t[12])
    : ((ae = { mutationKey: L, exact: !0 }), (t[11] = L), (t[12] = ae));
  let R = ue(ae) > 0,
    z = oe(Ct, F),
    { data: V, isLoading: H, isError: U, refetch: W } = le(ie),
    G;
  t[13] === r
    ? (G = t[14])
    : ((G = (e) => {
        let { threadId: t, workspace: n, installTarget: i } = e;
        return r.connect(t, n.parent_link_id, i);
      }),
      (t[13] = r),
      (t[14] = G));
  let fe;
  t[15] === d
    ? (fe = t[16])
    : ((fe = (e, t) => {
        Dt(d, t.queryKey, Je(e));
      }),
      (t[15] = d),
      (t[16] = fe));
  let pe;
  t[17] !== P || t[18] !== d
    ? ((pe = (e, t) => {
        (P.setQueryData(t.queryKey, e),
          e.status === `connected` && e.available && St(d, t.queryKey));
      }),
      (t[17] = P),
      (t[18] = d),
      (t[19] = pe))
    : (pe = t[19]);
  let me;
  t[20] !== L || t[21] !== G || t[22] !== fe || t[23] !== pe
    ? ((me = { mutationKey: L, mutationFn: G, onError: fe, onSuccess: pe }),
      (t[20] = L),
      (t[21] = G),
      (t[22] = fe),
      (t[23] = pe),
      (t[24] = me))
    : (me = t[24]);
  let { mutate: ge, error: _e, reset: ve } = D(me),
    xe;
  t[25] !== n ||
  t[26] !== re ||
  t[27] !== i ||
  t[28] !== P ||
  t[29] !== F ||
  t[30] !== E ||
  t[31] !== d ||
  t[32] !== s ||
  t[33] !== l
    ? ((xe = {
        mutationFn: async (e) => {
          let {
            connectorId: t,
            workspaceId: r,
            enterpriseId: a,
            parentLinkId: o,
            reconnectParent: c,
            authorizationTeamId: u,
          } = e;
          if (n == null || l == null)
            throw Error(`Sign in to connect your dot`);
          let f = new AbortController();
          (h.current?.abort(), (h.current = f));
          let m = () => !f.signal.aborted && d.get(ye) === n && d.get(be) === l;
          if (!m()) return;
          let g = {
              orbitContactSetup: i === `setup` || void 0,
              slackSetupRetryAtMs: d.get(Et, F) ?? E,
              orbitSlackSetup: {
                accountId: n,
                userId: l,
                threadId: s,
                parentLinkId: o,
                workspaceId: r,
                enterpriseId: a,
                reconnectParent: c,
              },
            },
            _ = o == null ? (u ?? (c ? null : r)) : (a ?? r),
            y = {
              scope: d,
              app: { id: t, name: `Slack`, installUrl: null },
              queryClient: P,
              allowBrowserFallback: !1,
              onOAuthStarted: (e) => {
                m() &&
                  re({
                    app: { id: t, name: `Slack` },
                    redirectUrl: e,
                    resumeTarget: {
                      kind: `return-to-location-state`,
                      successState: g,
                      failureState: {
                        ...g,
                        slackSetupFailure: `authorization`,
                      },
                    },
                  });
              },
              openInBrowser: (e) => {
                if (!m()) return;
                let t = e,
                  n = new URL(e);
                return (
                  n.origin === `https://slack.com` &&
                    n.pathname === `/oauth/v2/authorize` &&
                    (_
                      ? n.searchParams.set(`team`, _)
                      : n.searchParams.delete(`team`),
                    (t = n.toString())),
                  rt({
                    disposition: void 0,
                    href: t,
                    initiator: `side_panel_menu`,
                    openTarget: `external-browser`,
                  })
                );
              },
            },
            b =
              o == null
                ? await p({
                    ...y,
                    linkParams: {
                      orbit_setup: !0,
                      authorization_url_params: { team: _ ?? `` },
                    },
                  })
                : await v({ ...y, linkId: o, fallbackUrl: `` });
          if (m() && b.kind === `failed`)
            throw Error(`Slack authorization could not be started`);
        },
      }),
      (t[25] = n),
      (t[26] = re),
      (t[27] = i),
      (t[28] = P),
      (t[29] = F),
      (t[30] = E),
      (t[31] = d),
      (t[32] = s),
      (t[33] = l),
      (t[34] = xe))
    : (xe = t[34]);
  let { mutate: K, isPending: Ee, isError: De, reset: Oe } = D(xe),
    q = V?.status === `connected` && V.available,
    J = H || N || R || z || Ee,
    Y = V?.status === `connected` ? V.parentReconnect : null;
  (O && q && k(!1), te && (!q || Y != null) && A(!1));
  let ke;
  t[35] !== K || t[36] !== Y || t[37] !== Oe
    ? ((ke = () => {
        Y != null &&
          (Oe(),
          M(void 0),
          K({
            connectorId: Y.connectorId,
            parentLinkId: Y.parentLinkId,
            workspaceId: Y.installationId.startsWith(`T`)
              ? Y.installationId
              : null,
            enterpriseId: Y.installationId.startsWith(`E`)
              ? Y.installationId
              : null,
            reconnectParent: !0,
          }));
      }),
      (t[35] = K),
      (t[36] = Y),
      (t[37] = Oe),
      (t[38] = ke))
    : (ke = t[38]);
  let Ae = ke,
    Me = i === `setup` ? `setup` : `dialog`,
    Ne;
  t[39] === s ? (Ne = t[40]) : ((Ne = S(s)), (t[39] = s), (t[40] = Ne));
  let Pe = Y == null ? null : Ae,
    X;
  t[41] === V
    ? (X = t[42])
    : ((X = V ?? { status: `unavailable` }), (t[41] = V), (t[42] = X));
  let Fe = T?.orbitSlackSetup.parentLinkId ?? void 0,
    Le;
  t[43] !== De || t[44] !== _e || t[45] !== U || t[46] !== j
    ? ((Le = _e == null ? (j ?? (U || De ? `failed` : void 0)) : Je(_e)),
      (t[43] = De),
      (t[44] = _e),
      (t[45] = U),
      (t[46] = j),
      (t[47] = Le))
    : (Le = t[47]);
  let Re, ze;
  t[48] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Re = () => {
        (m.current?.abort(),
          h.current?.abort(),
          (m.current = null),
          ne(!1),
          k(!1));
      }),
      (ze = (e) => {
        f.current != null && (e.preventDefault(), f.current.focus());
      }),
      (t[48] = Re),
      (t[49] = ze))
    : ((Re = t[48]), (ze = t[49]));
  let Be;
  t[50] !== U || t[51] !== W
    ? ((Be = U
        ? () => {
            (ne(!0), W().finally(() => ne(!1)));
          }
        : null),
      (t[50] = U),
      (t[51] = W),
      (t[52] = Be))
    : (Be = t[52]);
  let He;
  t[53] !== r || t[54] !== d || t[55] !== s
    ? ((He = () => bt(d, s, r)),
      (t[53] = r),
      (t[54] = d),
      (t[55] = s),
      (t[56] = He))
    : (He = t[56]);
  let Ue;
  t[57] !== n ||
  t[58] !== K ||
  t[59] !== ge ||
  t[60] !== V ||
  t[61] !== L ||
  t[62] !== P ||
  t[63] !== F ||
  t[64] !== W ||
  t[65] !== Oe ||
  t[66] !== ve ||
  t[67] !== E ||
  t[68] !== d ||
  t[69] !== s ||
  t[70] !== l
    ? ((Ue = async (e) => {
        if (
          (V?.status === `setup` &&
            V.workspaces.includes(e) &&
            Ot(e) != null &&
            (d.get(Et, F) ?? E ?? 0) > Date.now()) ||
          m.current != null ||
          P.isMutating({ mutationKey: L, exact: !0 }) > 0
        )
          return;
        let t = new AbortController();
        m.current = t;
        let r = e.parent_link_id;
        if (
          (ve(),
          Oe(),
          M(void 0),
          ne(!0),
          t.signal.aborted || d.get(ye) !== n || d.get(be) !== l)
        )
          return;
        let i = await W();
        if (
          t.signal.aborted ||
          ((m.current = null),
          ne(!1),
          d.get(ye) !== n || d.get(be) !== l || i.isError) ||
          (i.data?.status === `connected` && i.data.available && St(d, F),
          i.data?.status !== `setup`)
        )
          return;
        let a = [...i.data.workspaces, ...i.data.reconnectWorkspaces].find(
          (e) => e.parent_link_id === r,
        );
        if (
          a == null ||
          a.workspace_id !== e.workspace_id ||
          a.enterprise_id !== e.enterprise_id
        ) {
          M(`workspace`);
          return;
        }
        let o = Ot(a);
        if (i.data.workspaces.includes(a) && o != null) {
          let e = d.get(Et, F) ?? E;
          if (e != null && Date.now() < e) {
            M({ kind: `rate-limited`, retryAtMs: e });
            return;
          }
          ge({ threadId: s, queryKey: F, workspace: a, installTarget: o });
        } else
          K({
            connectorId: i.data.authorizationConnectorId,
            parentLinkId: r,
            enterpriseId: o?.kind === `organization` ? o.enterpriseId : null,
            workspaceId: o?.kind === `workspace` ? o.workspaceId : null,
          });
      }),
      (t[57] = n),
      (t[58] = K),
      (t[59] = ge),
      (t[60] = V),
      (t[61] = L),
      (t[62] = P),
      (t[63] = F),
      (t[64] = W),
      (t[65] = Oe),
      (t[66] = ve),
      (t[67] = E),
      (t[68] = d),
      (t[69] = s),
      (t[70] = l),
      (t[71] = Ue))
    : (Ue = t[71]);
  let We;
  t[72] !== K || t[73] !== V
    ? ((We = () => {
        if ((M(void 0), V?.status === `setup`)) {
          let e = [...V.workspaces, ...V.reconnectWorkspaces],
            t = e.flatMap(Zt).find(Xt),
            n = Tt(e.filter(Yt));
          K({
            connectorId: V.authorizationConnectorId,
            authorizationTeamId: t ?? n?.workspace_id,
            workspaceId: null,
            enterpriseId: null,
            parentLinkId: null,
          });
        }
      }),
      (t[72] = K),
      (t[73] = V),
      (t[74] = We))
    : (We = t[74]);
  let Ge;
  t[75] !== J ||
  t[76] !== F ||
  t[77] !== E ||
  t[78] !== Me ||
  t[79] !== Ne ||
  t[80] !== Pe ||
  t[81] !== X ||
  t[82] !== Fe ||
  t[83] !== Le ||
  t[84] !== Be ||
  t[85] !== He ||
  t[86] !== Ue ||
  t[87] !== We ||
  t[88] !== s
    ? ((Ge = (0, Q.jsx)(
        en,
        {
          mode: Me,
          conversationId: Ne,
          onReconnect: Pe,
          connection: X,
          initialParentLinkId: Fe,
          pending: J,
          queryKey: F,
          resumedRetryAtMs: E,
          failure: Le,
          onClose: Re,
          onCloseAutoFocus: ze,
          onRetry: Be,
          onDisconnect: He,
          onConnect: Ue,
          onAuthorize: We,
        },
        s,
      )),
      (t[75] = J),
      (t[76] = F),
      (t[77] = E),
      (t[78] = Me),
      (t[79] = Ne),
      (t[80] = Pe),
      (t[81] = X),
      (t[82] = Fe),
      (t[83] = Le),
      (t[84] = Be),
      (t[85] = He),
      (t[86] = Ue),
      (t[87] = We),
      (t[88] = s),
      (t[89] = Ge))
    : (Ge = t[89]);
  let Ke = Ge;
  if (i === `setup`) {
    if (V == null && (H || N)) {
      let e;
      return (
        t[90] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(ft, {})), (t[90] = e))
          : (e = t[90]),
        e
      );
    }
    return Ke;
  }
  if (
    i === `shortcut` &&
    (n == null || l == null || V?.status === `unavailable`)
  )
    return null;
  let qe;
  if (i === `shortcut`) {
    let e;
    (t[91] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(x, {
          id: `restricted.aeonMessaging.slackShortcut`,
          defaultMessage: `Slack`,
          description: `Button opening the dot in Slack or setting up its Slack connection`,
        })),
        (t[91] = e))
      : (e = t[91]),
      (qe = e));
  } else {
    let e;
    t[92] !== De || t[93] !== Y || t[94] !== j
      ? ((e =
          Y == null
            ? null
            : (0, Q.jsx)(x, {
                id: `restricted.aeon.slack.reconnectAction`,
                defaultMessage: `{failed, select, true {Slack reconnect failed. Try again} other {Reconnect Slack}}`,
                description: `Action in dot details to reconnect its Slack authorization or retry a failed reconnect`,
                values: { failed: String(De || j != null) },
              })),
        (t[92] = De),
        (t[93] = Y),
        (t[94] = j),
        (t[95] = e))
      : (e = t[95]);
    let n;
    t[96] !== q || t[97] !== V
      ? ((n =
          q && V.workspaceName
            ? (0, Q.jsx)(x, {
                id: `restricted.aeon.slack.openWorkspaceAction`,
                defaultMessage: `Open in Slack ({workspaceName})`,
                description: `Opens the dot's Slack direct message in the named Slack workspace`,
                values: { workspaceName: V.workspaceName },
              })
            : null),
        (t[96] = q),
        (t[97] = V),
        (t[98] = n))
      : (n = t[98]);
    let r;
    t[99] !== q || t[100] !== V
      ? ((r =
          q && !V.workspaceName
            ? (0, Q.jsx)(x, {
                id: `restricted.aeon.slack.openAction`,
                defaultMessage: `Open in Slack`,
                description: `Action in dot details that opens its Slack direct message`,
              })
            : null),
        (t[99] = q),
        (t[100] = V),
        (t[101] = r))
      : (r = t[101]);
    let i;
    t[102] !== q || t[103] !== Y
      ? ((i =
          !q && Y == null
            ? (0, Q.jsx)(x, {
                id: `restricted.aeon.slack.addAction`,
                defaultMessage: `Add to Slack`,
                description: `Action in dot details that opens setup for direct messaging the dot in Slack`,
              })
            : null),
        (t[102] = q),
        (t[103] = Y),
        (t[104] = i))
      : (i = t[104]);
    let a;
    (t[105] !== e || t[106] !== n || t[107] !== r || t[108] !== i
      ? ((a = (0, Q.jsxs)(Q.Fragment, { children: [e, n, r, i] })),
        (t[105] = e),
        (t[106] = n),
        (t[107] = r),
        (t[108] = i),
        (t[109] = a))
      : (a = t[109]),
      (qe = a));
  }
  if (i === `shortcut` && q && Y == null) {
    let e;
    t[110] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(_, { asset: je })), (t[110] = e))
      : (e = t[110]);
    let n;
    t[111] !== V.slackDisplayName || t[112] !== qe
      ? ((n =
          V.slackDisplayName == null
            ? qe
            : (0, Q.jsxs)(`span`, {
                className: `truncate`,
                children: [`@`, V.slackDisplayName],
              })),
        (t[111] = V.slackDisplayName),
        (t[112] = qe),
        (t[113] = n))
      : (n = t[113]);
    let i;
    t[114] !== J || t[115] !== n
      ? ((i = (0, Q.jsx)(lt, {
          ref: f,
          mode: `shortcut`,
          icon: e,
          disabled: J,
          "aria-busy": J,
          children: n,
        })),
        (t[114] = J),
        (t[115] = n),
        (t[116] = i))
      : (i = t[116]);
    let a;
    t[117] !== V.slackDisplayName || t[118] !== V.workspaceName || t[119] !== qe
      ? ((a =
          V.slackDisplayName == null
            ? (V.workspaceName ?? qe)
            : (0, Q.jsxs)(`span`, {
                className: `break-all select-text`,
                children: [`@`, V.slackDisplayName],
              })),
        (t[117] = V.slackDisplayName),
        (t[118] = V.workspaceName),
        (t[119] = qe),
        (t[120] = a))
      : (a = t[120]);
    let l;
    t[121] === a
      ? (l = t[122])
      : ((l = (0, Q.jsx)(B.SectionLabel, { children: a })),
        (t[121] = a),
        (t[122] = l));
    let u;
    t[123] === V.slackDisplayName
      ? (u = t[124])
      : ((u =
          V.slackDisplayName == null
            ? null
            : (0, Q.jsx)(ce, {
                leftIconAsset: ee,
                onClick: (e) => {
                  o(`@${V.slackDisplayName}`, e);
                },
                children: (0, Q.jsx)(x, {
                  id: `restricted.aeon.slack.copyHandle`,
                  defaultMessage: `Copy handle`,
                  description: `Copies the connected assistant's public Slack display name, including the at sign`,
                }),
              })),
        (t[123] = V.slackDisplayName),
        (t[124] = u));
    let p;
    t[125] === V.slackUrl
      ? (p = t[126])
      : ((p = (e) => {
          (A(!1),
            it({ event: e, href: V.slackUrl, initiator: `side_panel_menu` }));
        }),
        (t[125] = V.slackUrl),
        (t[126] = p));
    let m;
    t[127] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((m = (0, Q.jsx)(x, {
          id: `restricted.aeon.slack.actions.open`,
          defaultMessage: `Open in Slack`,
          description: `Action in dot details that opens its Slack direct message`,
        })),
        (t[127] = m))
      : (m = t[127]);
    let h;
    t[128] !== V.slackUrl || t[129] !== p
      ? ((h = (0, Q.jsx)(ce, {
          leftIconAsset: c,
          href: V.slackUrl,
          onClick: p,
          children: m,
        })),
        (t[128] = V.slackUrl),
        (t[129] = p),
        (t[130] = h))
      : (h = t[130]);
    let g;
    t[131] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((g = (0, Q.jsx)(de, {})), (t[131] = g))
      : (g = t[131]);
    let v;
    t[132] !== r || t[133] !== d || t[134] !== s
      ? ((v = () => {
          bt(d, s, r);
        }),
        (t[132] = r),
        (t[133] = d),
        (t[134] = s),
        (t[135] = v))
      : (v = t[135]);
    let y;
    t[136] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((y = (0, Q.jsx)(x, {
          id: `restricted.aeon.slack.actions.remove`,
          defaultMessage: `Remove`,
          description: `Dot menu action to disconnect its Slack direct messages without deleting conversation history`,
        })),
        (t[136] = y))
      : (y = t[136]);
    let b;
    t[137] === v
      ? (b = t[138])
      : ((b = (0, Q.jsx)(ce, {
          leftIconAsset: Ie,
          tone: `destructive`,
          onSelect: v,
          children: y,
        })),
        (t[137] = v),
        (t[138] = b));
    let S;
    return (
      t[139] !== te ||
      t[140] !== J ||
      t[141] !== i ||
      t[142] !== l ||
      t[143] !== u ||
      t[144] !== h ||
      t[145] !== b
        ? ((S = (0, Q.jsxs)(Te, {
            disabled: J,
            open: te,
            onOpenChange: A,
            side: `bottom`,
            align: `center`,
            contentWidth: `menu`,
            triggerButton: i,
            children: [l, u, h, g, b],
          })),
          (t[139] = te),
          (t[140] = J),
          (t[141] = i),
          (t[142] = l),
          (t[143] = u),
          (t[144] = h),
          (t[145] = b),
          (t[146] = S))
        : (S = t[146]),
      S
    );
  }
  let Ye;
  t[147] === i
    ? (Ye = t[148])
    : ((Ye =
        i === `shortcut`
          ? (0, Q.jsx)(_, { asset: je })
          : (0, Q.jsxs)(Q.Fragment, {
              children: [
                null,
                (0, Q.jsx)(Q.Fragment, {
                  children: (0, Q.jsx)(_, {
                    asset: i === `content` ? Ce : he,
                    "aria-hidden": !1,
                  }),
                }),
              ],
            })),
      (t[147] = i),
      (t[148] = Ye));
  let Xe = q || Y != null ? void 0 : `dialog`,
    Ze = q || Y != null ? void 0 : O,
    Qe;
  t[149] !== q ||
  t[150] !== V ||
  t[151] !== a ||
  t[152] !== Y ||
  t[153] !== Ae ||
  t[154] !== W
    ? ((Qe = (e) => {
        a != null && !q
          ? a(e.currentTarget)
          : Y == null
            ? V?.status === `connected` && V.available
              ? it({ event: e, href: V.slackUrl, initiator: `side_panel_menu` })
              : (k(!0), W())
            : Ae();
      }),
      (t[149] = q),
      (t[150] = V),
      (t[151] = a),
      (t[152] = Y),
      (t[153] = Ae),
      (t[154] = W),
      (t[155] = Qe))
    : (Qe = t[155]);
  let $e;
  t[156] !== qe ||
  t[157] !== i ||
  t[158] !== J ||
  t[159] !== Ye ||
  t[160] !== Xe ||
  t[161] !== Ze ||
  t[162] !== Qe
    ? (($e = (0, Q.jsx)(lt, {
        ref: f,
        mode: i,
        icon: Ye,
        disabled: J,
        "aria-busy": J,
        "aria-haspopup": Xe,
        "aria-expanded": Ze,
        onClick: Qe,
        children: qe,
      })),
      (t[156] = qe),
      (t[157] = i),
      (t[158] = J),
      (t[159] = Ye),
      (t[160] = Xe),
      (t[161] = Ze),
      (t[162] = Qe),
      (t[163] = $e))
    : ($e = t[163]);
  let et;
  t[164] !== q || t[165] !== O || t[166] !== Y || t[167] !== Ke
    ? ((et =
        O && !q && Y == null
          ? (0, Q.jsx)($t.Suspense, { fallback: null, children: Ke })
          : null),
      (t[164] = q),
      (t[165] = O),
      (t[166] = Y),
      (t[167] = Ke),
      (t[168] = et))
    : (et = t[168]);
  let tt;
  return (
    t[169] !== $e || t[170] !== et
      ? ((tt = (0, Q.jsxs)(Q.Fragment, { children: [$e, et] })),
        (t[169] = $e),
        (t[170] = et),
        (t[171] = tt))
      : (tt = t[171]),
    tt
  );
}
function Yt(e) {
  return Ot(e) != null;
}
function Xt(e) {
  return e?.startsWith(`E`);
}
function Zt(e) {
  return [e.enterprise_id_hint, e.enterprise_id];
}
var Qt, $t, Q, en;
function tn() {
  return (tn = e(() => {
    ((Qt = q()),
      w(),
      R(),
      ge(),
      Oe(),
      b(),
      A(),
      n(),
      L(),
      Y(),
      pe(),
      G(),
      ke(),
      ($t = H()),
      C(),
      F(),
      l(),
      Le(),
      K(),
      E(),
      De(),
      Qe(),
      k(),
      h(),
      Xe(),
      N(),
      Gt(),
      ct(),
      mt(),
      yt(),
      Ue(),
      kt(),
      xt(),
      qe(),
      At(),
      (Q = W()),
      i(),
      (en = (0, $t.lazy)(async () => ({
        default: (
          await O(
            async () => {
              let { SlackSetupDialog: e } = await import(
                `./setup-dialog-f33f84359d22.js`
              );
              return { SlackSetupDialog: e };
            },
            __vite__mapDeps([12, 1, 2, 3, 4, 5, 13, 8, 9, 7, 10, 14, 15, 16]),
            import.meta.url,
          )
        ).SlackSetupDialog,
      }))));
  }))();
}
var nn, rn;
function an() {
  return (an = e(() => {
    (H(),
      (nn = W()),
      (rn = (e) =>
        (0, nn.jsxs)(`svg`, {
          xmlns: `http://www.w3.org/2000/svg`,
          width: 16,
          height: 16,
          viewBox: `0 0 16 16`,
          fill: `currentColor`,
          ...e,
          children: [
            (0, nn.jsx)(`defs`, {
              children: (0, nn.jsxs)(`mask`, {
                id: `teams-tile-cutout-16`,
                x: 0,
                y: 0,
                width: 16,
                height: 16,
                maskUnits: `userSpaceOnUse`,
                children: [
                  (0, nn.jsx)(`rect`, { width: 16, height: 16, fill: `white` }),
                  (0, nn.jsx)(`rect`, {
                    x: 1,
                    y: 4,
                    width: 7.5,
                    height: 7.5,
                    rx: 1.25,
                    fill: `black`,
                  }),
                ],
              }),
            }),
            (0, nn.jsxs)(`g`, {
              mask: `url(#teams-tile-cutout-16)`,
              children: [
                (0, nn.jsx)(`path`, {
                  d: `M12.5 6H14a.5.5 0 0 1 .5.5v4a1.25 1.25 0 0 1-2.5 0v-4a.5.5 0 0 1 .5-.5Z`,
                }),
                (0, nn.jsx)(`circle`, { cx: 12.75, cy: 4, r: 1.5 }),
                (0, nn.jsx)(`circle`, { cx: 8.5, cy: 3.5, r: 2 }),
                (0, nn.jsx)(`path`, {
                  d: `M6 6h5a.5.5 0 0 1 .5.5v4a3 3 0 0 1-6 0v-4A.5.5 0 0 1 6 6Z`,
                }),
              ],
            }),
            (0, nn.jsx)(`path`, {
              fillRule: `evenodd`,
              d: `M2.25 4.5h5a.75.75 0 0 1 .75.75v5a.75.75 0 0 1-.75.75h-5a.75.75 0 0 1-.75-.75v-5a.75.75 0 0 1 .75-.75ZM3 6h3.5v1H5.25v2.5h-1V7H3Z`,
            }),
          ],
        })));
  }))();
}
var on, sn;
function cn() {
  return (cn = e(() => {
    (H(),
      (on = W()),
      (sn = (e) =>
        (0, on.jsxs)(`svg`, {
          xmlns: `http://www.w3.org/2000/svg`,
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          ...e,
          children: [
            (0, on.jsx)(`path`, {
              d: `M11.1856 6.79704C11.6348 6.7138 12.0513 6.5051 12.3869 6.19508C12.7224 5.88507 12.9634 5.4864 13.0819 5.04518C13.2003 4.60396 13.1915 4.13822 13.0564 3.7018C12.9213 3.26539 12.6654 2.87614 12.3183 2.57907C11.9712 2.282 11.5472 2.08923 11.0951 2.02307C10.6431 1.95691 10.1816 2.02005 9.76391 2.2052C9.34625 2.39035 8.98954 2.68994 8.73502 3.06932C8.4805 3.4487 8.33856 3.89238 8.32563 4.34904H9.50363C10.4326 4.34904 11.1856 5.10204 11.1856 6.03104V6.79704ZM6.89062 14.535H9.50363C10.4326 14.535 11.1856 13.782 11.1856 12.853V7.58004H13.9686C14.1539 7.58476 14.3298 7.66279 14.4577 7.79702C14.5855 7.93125 14.6549 8.11072 14.6506 8.29604V12.59C14.6764 13.7019 14.2598 14.7785 13.4924 15.5834C12.725 16.3884 11.6694 16.8558 10.5576 16.883C8.93962 16.843 7.55762 15.893 6.89062 14.533V14.535ZM17.6276 5.16304C17.6276 5.38294 17.5843 5.60069 17.5002 5.80385C17.416 6.00701 17.2927 6.1916 17.1372 6.34709C16.9817 6.50259 16.7971 6.62593 16.5939 6.71008C16.3908 6.79423 16.173 6.83754 15.9531 6.83754C15.7332 6.83754 15.5155 6.79423 15.3123 6.71008C15.1092 6.62593 14.9246 6.50259 14.7691 6.34709C14.6136 6.1916 14.4902 6.00701 14.4061 5.80385C14.3219 5.60069 14.2786 5.38294 14.2786 5.16304C14.2786 4.71894 14.455 4.29302 14.7691 3.97899C15.0831 3.66496 15.509 3.48854 15.9531 3.48854C16.3972 3.48854 16.8231 3.66496 17.1372 3.97899C17.4512 4.29302 17.6276 4.71894 17.6276 5.16304ZM15.3896 14.651L15.2696 14.649C15.5364 13.9922 15.6661 13.2878 15.6506 12.579V8.30604C15.6545 8.05629 15.6033 7.80876 15.5006 7.58104H17.2926C17.6826 7.58104 17.9996 7.89804 17.9996 8.28804V12.053C17.9991 12.7419 17.7252 13.4024 17.2381 13.8895C16.751 14.3766 16.0905 14.6505 15.4016 14.651H15.3896Z`,
            }),
            (0, on.jsx)(`path`, {
              d: `M2.682 5.3489H9.504C9.881 5.3489 10.186 5.6539 10.186 6.0309V12.8529C10.1863 12.9425 10.1688 13.0313 10.1346 13.1142C10.1004 13.1971 10.0502 13.2724 9.98684 13.3357C9.92346 13.3991 9.84817 13.4493 9.76531 13.4835C9.68244 13.5177 9.59364 13.5352 9.504 13.5349H2.682C2.59237 13.5352 2.50356 13.5177 2.4207 13.4835C2.33784 13.4493 2.26255 13.3991 2.19917 13.3357C2.13579 13.2724 2.08556 13.1971 2.05138 13.1142C2.0172 13.0313 1.99974 12.9425 2 12.8529V6.0299C2 5.6529 2.305 5.3489 2.682 5.3489ZM7.888 7.9449V7.2249H4.298V7.9449H5.655V11.6599H6.525V7.9449H7.888Z`,
            }),
          ],
        })));
  }))();
}
function ln(e) {
  let t = (0, hn.c)(7),
    { threadId: n, mode: r, onClose: i, onSetup: a } = e,
    o = r === void 0 ? `section` : r,
    s = oe(Wt, n),
    c = P(`1329052020`);
  if (!s || !c) {
    let e;
    return (
      t[0] === o
        ? (e = t[1])
        : ((e =
            o === `setup`
              ? (0, $.jsxs)(`div`, {
                  className: `flex flex-col gap-6`,
                  children: [
                    (0, $.jsx)(pt, {
                      description: (0, $.jsx)(x, {
                        id: `restricted.aeon.teams.setup.unavailable.dot`,
                        defaultMessage: `Teams is unavailable for this dot`,
                        description: `Explains that this dot cannot currently be connected to Microsoft Teams. A dot is an always-on agent; use dot as a common noun and preserve user-chosen names. Keep the singular term dot untranslated.`,
                      }),
                      title: (0, $.jsx)(x, {
                        id: `restricted.aeon.teams.setup.unavailableTitle`,
                        defaultMessage: `Teams unavailable`,
                        description: `Heading when this dot cannot use Teams contact setup`,
                      }),
                    }),
                    (0, $.jsx)(y, {
                      color: `primary`,
                      size: `detailAction`,
                      disabled: !0,
                      children: (0, $.jsx)(x, {
                        id: `restricted.aeon.teams.add`,
                        defaultMessage: `Add to Teams`,
                        description: `Opens Microsoft Teams installation for this dot`,
                      }),
                    }),
                  ],
                })
              : null),
          (t[0] = o),
          (t[1] = e)),
      e
    );
  }
  let l;
  return (
    t[2] !== o || t[3] !== i || t[4] !== a || t[5] !== n
      ? ((l = (0, $.jsx)(
          un,
          { threadId: n, mode: o, onClose: i, onSetup: a },
          n,
        )),
        (t[2] = o),
        (t[3] = i),
        (t[4] = a),
        (t[5] = n),
        (t[6] = l))
      : (l = t[6]),
    l
  );
}
function un(e) {
  let t = (0, hn.c)(79),
    { threadId: n, mode: r, onClose: i, onSetup: a } = e,
    [o, c] = (0, _n.useState)(!1),
    l = X(ye),
    u = X(be),
    d;
  t[0] !== l || t[1] !== n || t[2] !== u
    ? ((d = Ve(l, u, n)), (t[0] = l), (t[1] = n), (t[2] = u), (t[3] = d))
    : (d = t[3]);
  let f = r === `shortcut` && l != null && u != null,
    p;
  t[4] !== d || t[5] !== f
    ? ((p = { ...d, enabled: f, staleTime: 3e5 }),
      (t[4] = d),
      (t[5] = f),
      (t[6] = p))
    : (p = t[6]);
  let { data: m, isPending: h, isFetched: g } = le(p),
    _ = we(),
    v = _e(),
    y;
  t[7] === _.state
    ? (y = t[8])
    : ((y = Pt(_.state)), (t[7] = _.state), (t[8] = y));
  let b = y,
    ee = b?.orbitTeamsSetup,
    S = ee?.accountId === l && ee?.userId === u && ee?.threadId === n,
    C = o || (S && b?.orbitContactSetup !== !0),
    w;
  t[9] !== l || t[10] !== n || t[11] !== u
    ? ((w = [`teams-orbit`, l, u, n]),
      (t[9] = l),
      (t[10] = n),
      (t[11] = u),
      (t[12] = w))
    : (w = t[12]);
  let T = w,
    E;
  t[13] === n
    ? (E = t[14])
    : ((E = (e) => {
        let { signal: t } = e;
        return Mt.status(n, t);
      }),
      (t[13] = n),
      (t[14] = E));
  let D = r !== `setup` && l != null && u != null,
    O;
  t[15] !== T || t[16] !== E || t[17] !== D
    ? ((O = { queryKey: T, queryFn: E, enabled: D, staleTime: 1e4, retry: !1 }),
      (t[15] = T),
      (t[16] = E),
      (t[17] = D),
      (t[18] = O))
    : (O = t[18]);
  let { data: k, isPending: te, isError: A, refetch: j } = le(O),
    M = k?.authorization_connector_id,
    N,
    ne,
    P;
  if (t[19] !== l || t[20] !== M || t[21] !== u) {
    let e = s(M ?? ``, { includeActions: !0, productSku: `AEON` });
    ((ne = le),
      (P = e),
      (N = [...e.queryKey, l, u]),
      (t[19] = l),
      (t[20] = M),
      (t[21] = u),
      (t[22] = N),
      (t[23] = ne),
      (t[24] = P));
  } else ((N = t[22]), (ne = t[23]), (P = t[24]));
  let re = r !== `setup` && l != null && u != null && M != null,
    F;
  t[25] !== N || t[26] !== re || t[27] !== P
    ? ((F = {
        ...P,
        queryKey: N,
        enabled: re,
        staleTime: 1e4,
        retry: !1,
        select: fn,
      }),
      (t[25] = N),
      (t[26] = re),
      (t[27] = P),
      (t[28] = F))
    : (F = t[28]);
  let { data: ie, status: I, isFetching: L, refetch: ae } = ne(F),
    oe;
  t[29] !== _ || t[30] !== r || t[31] !== v || t[32] !== i || t[33] !== S
    ? ((oe = () => {
        if ((c(!1), r === `setup` && i != null)) {
          i();
          return;
        }
        S &&
          v(_, {
            replace: !0,
            state: (0, gn.default)(_.state, `orbitTeamsSetup`),
          });
      }),
      (t[29] = _),
      (t[30] = r),
      (t[31] = v),
      (t[32] = i),
      (t[33] = S),
      (t[34] = oe))
    : (oe = t[34]);
  let se = oe,
    R =
      r !== `setup` &&
      !k?.connections?.length &&
      k?.installation == null &&
      k?.personal_installation !== `accepted` &&
      !C;
  if (R && !A && (M == null || (I === `success` && !ie))) return null;
  let z;
  t[35] !== I || t[36] !== A || t[37] !== R || t[38] !== j || t[39] !== ae
    ? ((z = null),
      A ? (z = j) : R && I === `error` && (z = ae),
      (t[35] = I),
      (t[36] = A),
      (t[37] = R),
      (t[38] = j),
      (t[39] = ae),
      (t[40] = z))
    : (z = t[40]);
  let B = te || (R && !A && (I === `pending` || L)),
    V = null;
  if (z != null) {
    let e;
    (t[41] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(x, {
          id: `restricted.aeon.teams.setup.refresh`,
          defaultMessage: `Try again`,
          description: `Retries loading the Teams setup`,
        })),
        (t[41] = e))
      : (e = t[41]),
      (V = e));
  } else if (R && B) {
    let e;
    (t[42] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(x, {
          id: `restricted.aeon.teams.setup.checkingPermissions`,
          defaultMessage: `Checking Teams permissions…`,
          description: `Disabled button label in the dot's Teams setup while checking whether the ChatGPT workspace permits installation. Replaced by Add to Teams when installation is allowed. No placeholders.`,
        })),
        (t[42] = e))
      : (e = t[42]),
      (V = e));
  }
  let H;
  t[43] !== a || t[44] !== z
    ? ((H = (e) => {
        z == null ? (a == null ? c(!0) : a(e)) : z();
      }),
      (t[43] = a),
      (t[44] = z),
      (t[45] = H))
    : (H = t[45]);
  let ce = H,
    U = `${l}:${u}:${n}:${S ? ee.linkId : ``}`,
    ue = r === `setup` ? `setup` : `dialog`,
    W = S ? ee.linkId : void 0,
    G = S ? ee.displayName : void 0,
    de = S ? ee.originalDisplayName : void 0,
    fe;
  t[46] !== l ||
  t[47] !== se ||
  t[48] !== U ||
  t[49] !== ue ||
  t[50] !== W ||
  t[51] !== G ||
  t[52] !== de ||
  t[53] !== n ||
  t[54] !== u
    ? ((fe = (0, $.jsx)(
        vn,
        {
          mode: ue,
          threadId: n,
          accountId: l,
          userId: u,
          initialLinkId: W,
          initialDisplayName: G,
          initialOriginalDisplayName: de,
          onClose: se,
        },
        U,
      )),
      (t[46] = l),
      (t[47] = se),
      (t[48] = U),
      (t[49] = ue),
      (t[50] = W),
      (t[51] = G),
      (t[52] = de),
      (t[53] = n),
      (t[54] = u),
      (t[55] = fe))
    : (fe = t[55]);
  let pe = fe;
  if (r === `setup`) return pe;
  let me = k?.connections?.find(dn);
  if (
    r === `shortcut` &&
    ((h && !g) ||
      (m?.status === `connected` && m.available && m.parentReconnect == null) ||
      !me?.available ||
      !k?.messaging_connection_available)
  )
    return C ? pe : null;
  let he;
  if (V != null) he = V;
  else if (r === `shortcut`) {
    let e;
    (t[56] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(x, {
          id: `restricted.aeonMessaging.teamsShortcut`,
          defaultMessage: `Teams`,
          description: `Button opening the settings for the dot's Microsoft Teams installation`,
        })),
        (t[56] = e))
      : (e = t[56]),
      (he = e));
  } else if (k?.connections?.length) {
    let e;
    (t[57] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(x, {
          id: `restricted.aeon.teams.manage`,
          defaultMessage: `Teams connection`,
          description: `Opens the settings for this dot's Microsoft Teams installation`,
        })),
        (t[57] = e))
      : (e = t[57]),
      (he = e));
  } else {
    let e;
    (t[58] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(x, {
          id: `restricted.aeon.teams.add`,
          defaultMessage: `Add to Teams`,
          description: `Opens Microsoft Teams installation for this dot`,
        })),
        (t[58] = e))
      : (e = t[58]),
      (he = e));
  }
  let ge = r === `section` ? rn : sn,
    ve;
  t[59] === ge
    ? (ve = t[60])
    : ((ve = (0, $.jsx)(ge, { "aria-hidden": `true`, focusable: `false` })),
      (t[59] = ge),
      (t[60] = ve));
  let xe = B || l == null || u == null,
    Se = z == null ? `dialog` : void 0,
    K = z == null ? C : void 0,
    Ce;
  t[61] === ce
    ? (Ce = t[62])
    : ((Ce = (e) => ce(e.currentTarget)), (t[61] = ce), (t[62] = Ce));
  let Te;
  t[63] !== he ||
  t[64] !== B ||
  t[65] !== r ||
  t[66] !== ve ||
  t[67] !== xe ||
  t[68] !== Se ||
  t[69] !== K ||
  t[70] !== Ce
    ? ((Te = (0, $.jsx)(lt, {
        mode: r,
        icon: ve,
        iconVariant: `custom`,
        loading: B,
        disabled: xe,
        "aria-haspopup": Se,
        "aria-expanded": K,
        onClick: Ce,
        children: he,
      })),
      (t[63] = he),
      (t[64] = B),
      (t[65] = r),
      (t[66] = ve),
      (t[67] = xe),
      (t[68] = Se),
      (t[69] = K),
      (t[70] = Ce),
      (t[71] = Te))
    : (Te = t[71]);
  let Ee;
  t[72] !== se || t[73] !== C || t[74] !== pe
    ? ((Ee = C
        ? (0, $.jsx)(_n.Suspense, {
            fallback: (0, $.jsx)(pn, { onClose: se }),
            children: pe,
          })
        : null),
      (t[72] = se),
      (t[73] = C),
      (t[74] = pe),
      (t[75] = Ee))
    : (Ee = t[75]);
  let De;
  return (
    t[76] !== Te || t[77] !== Ee
      ? ((De = (0, $.jsxs)($.Fragment, { children: [Te, Ee] })),
        (t[76] = Te),
        (t[77] = Ee),
        (t[78] = De))
      : (De = t[78]),
    De
  );
}
function dn(e) {
  return e.team_id == null && e.personal_chat_connected;
}
function fn(e) {
  return (
    e.status !== `DISABLED_BY_ADMIN` &&
    Nt.every((t) => e.actions.some((e) => e.name === t && e.is_enabled !== !1))
  );
}
function pn(e) {
  let t = (0, hn.c)(24),
    { failed: n, mode: i, onClose: a } = e,
    o = n !== void 0 && n;
  if ((i === void 0 ? `dialog` : i) === `setup`) {
    let e;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(pt, {
          role: `alert`,
          title: (0, $.jsx)(x, {
            id: `restricted.aeon.teams.setup.codeLoadFailedTitle`,
            defaultMessage: `Couldn’t open Teams setup`,
            description: `Heading when the Teams setup code could not be downloaded`,
          }),
          description: (0, $.jsx)(x, {
            id: `restricted.aeon.teams.setup.codeLoadFailedDescription`,
            defaultMessage: `Reload the page to try again`,
            description: `Recovery guidance for a failed download of the Teams setup code`,
          }),
        })),
        (t[0] = e))
      : (e = t[0]);
    let n;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, $.jsxs)(`div`, {
            className: `flex flex-col gap-6`,
            children: [
              e,
              (0, $.jsx)(y, {
                color: `primary`,
                size: `detailAction`,
                onClick: mn,
                children: (0, $.jsx)(x, {
                  id: `restricted.aeon.teams.setup.reloadPage`,
                  defaultMessage: `Reload page`,
                  description: `Reloads the page to retry downloading the Teams setup dialog`,
                }),
              }),
            ],
          })),
          (t[1] = n))
        : (n = t[1]),
      n
    );
  }
  let s;
  t[2] === a
    ? (s = t[3])
    : ((s = (e) => {
        e || a();
      }),
      (t[2] = a),
      (t[3] = s));
  let c;
  t[4] === o
    ? (c = t[5])
    : ((c = (e) => {
        (e.preventDefault(), o && window.location.reload());
      }),
      (t[4] = o),
      (t[5] = c));
  let l;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, $.jsx)(U, {
        children: (0, $.jsx)(x, {
          id: `restricted.aeon.teams.setup.title`,
          defaultMessage: `Add to Teams`,
          description: `Title of the Microsoft Teams installation dialog for a dot`,
        }),
      })),
      (t[6] = l))
    : (l = t[6]);
  let u;
  t[7] === o
    ? (u = t[8])
    : ((u = (0, $.jsx)(g, {
        children: (0, $.jsx)(d, {
          title: l,
          subtitle: (0, $.jsx)(r, {
            className: `select-none`,
            children: o
              ? (0, $.jsx)(`span`, {
                  role: `alert`,
                  children: (0, $.jsx)(x, {
                    id: `restricted.aeon.teams.setup.codeLoadFailed`,
                    defaultMessage: `Could not open Teams setup. Reload the page and try again`,
                    description: `The Teams setup dialog could not be downloaded. Reloading the page retries loading its code`,
                  }),
                })
              : (0, $.jsx)(`span`, {
                  role: `status`,
                  className: `loading-shimmer-pure-text`,
                  children: (0, $.jsx)(x, {
                    id: `restricted.aeon.teams.setup.loading`,
                    defaultMessage: `Loading Teams setup…`,
                    description: `Shown while loading the dot's Teams installation and account information`,
                  }),
                }),
          }),
        }),
      })),
      (t[7] = o),
      (t[8] = u));
  let f;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, $.jsx)(x, {
        id: `restricted.aeon.teams.setup.cancel`,
        defaultMessage: `Cancel`,
        description: `Closes Teams setup without starting another installation`,
      })),
      (t[9] = f))
    : (f = t[9]);
  let p;
  t[10] === a
    ? (p = t[11])
    : ((p = (0, $.jsx)(y, {
        type: `button`,
        color: `secondary`,
        size: `dialogAction`,
        onClick: a,
        children: f,
      })),
      (t[10] = a),
      (t[11] = p));
  let m;
  t[12] === o
    ? (m = t[13])
    : ((m = o
        ? (0, $.jsx)(y, {
            type: `submit`,
            color: `primary`,
            size: `dialogAction`,
            children: (0, $.jsx)(x, {
              id: `restricted.aeon.teams.setup.reloadPage`,
              defaultMessage: `Reload page`,
              description: `Reloads the page to retry downloading the Teams setup dialog`,
            }),
          })
        : null),
      (t[12] = o),
      (t[13] = m));
  let h;
  t[14] !== p || t[15] !== m
    ? ((h = (0, $.jsx)(g, {
        children: (0, $.jsxs)(re, { expandSingleButton: !1, children: [p, m] }),
      })),
      (t[14] = p),
      (t[15] = m),
      (t[16] = h))
    : (h = t[16]);
  let _;
  t[17] !== h || t[18] !== c || t[19] !== u
    ? ((_ = (0, $.jsxs)(M, { as: `form`, onSubmit: c, children: [u, h] })),
      (t[17] = h),
      (t[18] = c),
      (t[19] = u),
      (t[20] = _))
    : (_ = t[20]);
  let v;
  return (
    t[21] !== _ || t[22] !== s
      ? ((v = (0, $.jsx)(ae, {
          open: !0,
          size: `compact`,
          onOpenChange: s,
          children: _,
        })),
        (t[21] = _),
        (t[22] = s),
        (t[23] = v))
      : (v = t[23]),
    v
  );
}
function mn() {
  return window.location.reload();
}
var hn, gn, _n, $, vn;
function yn() {
  return (yn = e(() => {
    ((hn = q()),
      Y(),
      (gn = t(Ee(), 1)),
      G(),
      (_n = H()),
      C(),
      F(),
      l(),
      K(),
      E(),
      J(),
      ie(),
      Pe(),
      an(),
      cn(),
      f(),
      Gt(),
      ct(),
      mt(),
      qe(),
      jt(),
      Ft(),
      ($ = W()),
      i(),
      (vn = j(
        async () =>
          (
            await O(
              async () => {
                let { TeamsSetupDialog: e } = await import(
                  `./setup-dialog-fdd6edc7c40d.js`
                );
                return { TeamsSetupDialog: e };
              },
              __vite__mapDeps([
                17, 1, 2, 3, 4, 5, 13, 8, 9, 7, 10, 14, 18, 19, 20,
              ]),
              import.meta.url,
            )
          ).TeamsSetupDialog,
        {
          suspendToParent: !0,
          errorFallback: ({ mode: e, onClose: t }) =>
            (0, $.jsx)(pn, { failed: !0, mode: e, onClose: t }),
        },
      )));
  }))();
}
export {
  Kt as a,
  Gt as c,
  cn as i,
  It as l,
  yn as n,
  tn as o,
  sn as r,
  Wt as s,
  ln as t,
  Ut as u,
};
//# sourceMappingURL=section-b53c9d49ca08.js.map
