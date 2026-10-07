import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  $k as r,
  APt as i,
  BG as a,
  BS as o,
  COt as s,
  Dqt as c,
  EOt as l,
  Ejt as u,
  FE as ee,
  GJt as d,
  H2 as f,
  HG as p,
  HMt as m,
  Hcn as h,
  Hg as g,
  IE as _,
  KJt as v,
  KNt as y,
  LG as te,
  ME as b,
  MKt as x,
  NPt as S,
  Nin as C,
  Oin as w,
  PE as T,
  PG as E,
  Rin as ne,
  U2 as D,
  UJt as O,
  UPt as k,
  Ucn as A,
  VC as j,
  VMt as re,
  VS as ie,
  W$t as ae,
  WJt as oe,
  WMt as se,
  Y5t as M,
  YMt as ce,
  YPt as le,
  ZRt as N,
  _7t as ue,
  _Yt as de,
  b6 as fe,
  cfn as P,
  d7t as F,
  eA as I,
  eln as L,
  f7t as R,
  fHt as pe,
  gYt as me,
  hHt as z,
  i7t as he,
  iG as ge,
  kjt as B,
  m7t as _e,
  pHt as ve,
  qMt as ye,
  rG as V,
  sfn as H,
  vOt as U,
  vYt as W,
  vtt as G,
  y7t as be,
} from "./app-shared-122c56612a72.js";
import {
  Bon as xe,
  D7 as K,
  E7 as q,
  F7 as J,
  Fon as Y,
  I7 as Se,
  L7 as Ce,
  M7 as we,
  N7 as Te,
  O7 as Ee,
  P7 as De,
  R7 as Oe,
  Ron as ke,
  Uln as Ae,
  Vln as je,
  Yln as Me,
  Zln as Ne,
  b7 as Pe,
  bX as Fe,
  dmt as Ie,
  eyn as Le,
  f3 as Re,
  j7 as ze,
  jon as Be,
  nyn as Ve,
  p3 as He,
  umt as Ue,
  x7 as We,
  yX as Ge,
  z7 as Ke,
  zon as qe,
} from "./app-initial-69cd8dbddec5.js";
import { Ip as Je, Lp as Ye } from "./app-primary-1a9a7a89414a.js";
import {
  a as Xe,
  n as Ze,
  t as Qe,
} from "./onboarding-analytics-efc98dd76c40.js";
import {
  n as $e,
  r as et,
  t as tt,
} from "./browser-session-queries-d9fb0f8dda5d.js";
import {
  n as nt,
  r as rt,
  t as it,
} from "./chatgpt-desktop-auth-url-e57ba8ab3ea6.js";
import { n as at } from "./login-page-c671339faac6.js";
import { n as ot, t as st } from "./google-logo-3abe106e650a.js";
import {
  i as ct,
  n as lt,
  r as ut,
  t as dt,
} from "./use-ascii-engine-965e0220d036.js";
import { n as ft, t as pt } from "./onboarding-entrypoint-d738f9260241.js";
import {
  a as mt,
  i as ht,
  n as gt,
  o as _t,
  r as vt,
  t as yt,
} from "./onboarding-login-content-9524fbe72dfb.js";
var bt, xt, St;
function Ct() {
  return (Ct = e(() => {
    ((bt = H()),
      R(),
      W(),
      (xt = t(P(), 1)),
      oe(),
      Te(),
      Ee(),
      Ke(),
      E(),
      p(),
      T(),
      Le(),
      Ne(),
      Me(),
      k(),
      U(),
      a(),
      j(),
      g(),
      v(),
      y(),
      rt(),
      ie(),
      l(),
      ct(),
      dt(),
      (St = L()),
      xt.memo(function () {
        let e = (0, bt.c)(5),
          t;
        e[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((t = {
              initialColumns: 130,
              initialRows: 100,
              initialMode: `composite`,
              preferredVideoKeyword: `blossom`,
            }),
            (e[0] = t))
          : (t = e[0]);
        let { columns: n, rows: r, lines: i } = lt(t),
          a;
        return (
          e[1] !== n || e[2] !== i || e[3] !== r
            ? ((a = (0, St.jsx)(ut, {
                lines: i,
                columns: n,
                rows: r,
                autoCover: !0,
              })),
              (e[1] = n),
              (e[2] = i),
              (e[3] = r),
              (e[4] = a))
            : (a = e[4]),
          a
        );
      }));
  }))();
}
function wt(e) {
  let t = e.get(`enabled`, !1);
  return {
    useDesktopAuth: e.get(`use_desktop_auth`, t),
    useStreamlinedLoginUx: e.get(`use_streamlined_login_ux`, t),
  };
}
function Tt(e) {
  return e;
}
var Et, Dt;
function Ot() {
  return (Ot = e(() => {
    ((Et = `3446609779`), (Dt = `1561420571`));
  }))();
}
function kt(e) {
  let t = (0, At.c)(21),
    { onExit: n, audioContextRef: r } = e,
    i = (0, X.useRef)(null),
    a = (0, X.useRef)(null),
    o = (0, X.useRef)(null),
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = []), (t[0] = s))
    : (s = t[0]);
  let c = (0, X.useRef)(s),
    l;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = { x: 0, y: 0 }), (t[1] = l))
    : (l = t[1]);
  let u = (0, X.useRef)(l),
    ee = (0, X.useRef)(`right`),
    d = (0, X.useRef)(`right`),
    f;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = { columns: Mt, rows: Mt, cellSize: Nt, width: 216, height: 216 }),
      (t[2] = f))
    : (f = t[2]);
  let p = (0, X.useRef)(f),
    m = (0, X.useRef)(null),
    h = (0, X.useEffectEvent)(n),
    g;
  t[3] === r
    ? (g = t[4])
    : ((g = (e, t, n) => {
        if (r.current == null) return;
        let i = r.current;
        i.state === `suspended` && i.resume();
        let a = t / 1e3,
          o = i.createOscillator(),
          s = i.createGain();
        ((o.type = n),
          (o.frequency.value = e),
          s.gain.setValueAtTime(1e-4, i.currentTime),
          s.gain.exponentialRampToValueAtTime(0.18, i.currentTime + 0.01),
          s.gain.exponentialRampToValueAtTime(1e-4, i.currentTime + a),
          o.connect(s),
          s.connect(i.destination),
          o.start(),
          o.stop(i.currentTime + a),
          (o.onended = () => {
            (o.disconnect(), s.disconnect());
          }));
      }),
      (t[3] = r),
      (t[4] = g));
  let _ = (0, X.useEffectEvent)(g),
    v;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = () => {
        o.current != null &&
          (window.clearInterval(o.current), (o.current = null));
      }),
      (t[5] = v))
    : (v = t[5]);
  let y = v,
    te;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = () => {
        if (m.current) return m.current;
        let e = i.current;
        if (e == null) return { snake: `#ffffff`, food: `#f97316` };
        let t = getComputedStyle(e).color || `#ffffff`,
          n = getComputedStyle(document.documentElement),
          r = {
            snake: t,
            food:
              n.getPropertyValue(`--color-chart-red`).trim() ||
              n.getPropertyValue(`--color-chart-orange`).trim() ||
              `#f97316`,
          };
        return ((m.current = r), r);
      }),
      (t[6] = te))
    : (te = t[6]);
  let b = te,
    x;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = () => {
        if (i.current == null) return null;
        let e = Math.max(1, Math.floor(window.devicePixelRatio || 1));
        ((i.current.width = Math.max(1, Math.floor(p.current.width * e))),
          (i.current.height = Math.max(1, Math.floor(p.current.height * e))),
          (i.current.style.width = `${p.current.width}px`),
          (i.current.style.height = `${p.current.height}px`));
        let t = i.current.getContext(`2d`);
        return t == null
          ? null
          : (t.setTransform(e, 0, 0, e, 0, 0),
            (t.imageSmoothingEnabled = !1),
            t);
      }),
      (t[7] = x))
    : (x = t[7]);
  let S = x,
    C;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (e) => {
        let t = {
          x: Math.floor(Math.random() * p.current.columns),
          y: Math.floor(Math.random() * p.current.rows),
        };
        for (; e.some((e) => e.x === t.x && e.y === t.y); )
          t = {
            x: Math.floor(Math.random() * p.current.columns),
            y: Math.floor(Math.random() * p.current.rows),
          };
        return t;
      }),
      (t[8] = C))
    : (C = t[8]);
  let w = C,
    T;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = () => {
        let e = S();
        if (e == null) return;
        let t = b();
        (e.clearRect(0, 0, p.current.width, p.current.height),
          (e.fillStyle = t.snake));
        for (let t of c.current)
          e.fillRect(
            t.x * p.current.cellSize,
            t.y * p.current.cellSize,
            p.current.cellSize,
            p.current.cellSize,
          );
        ((e.fillStyle = t.food),
          e.fillRect(
            u.current.x * p.current.cellSize,
            u.current.y * p.current.cellSize,
            p.current.cellSize,
            p.current.cellSize,
          ));
      }),
      (t[9] = T))
    : (T = t[9]);
  let E = (0, X.useEffectEvent)(T),
    ne;
  t[10] === E
    ? (ne = t[11])
    : ((ne = () => {
        let e = Math.floor(p.current.columns / 2),
          t = Math.floor(p.current.rows / 2);
        ((c.current = [
          { x: e, y: t },
          { x: e - 1, y: t },
          { x: e - 2, y: t },
        ]),
          (ee.current = `right`),
          (d.current = `right`),
          (u.current = w(c.current)),
          E());
      }),
      (t[10] = E),
      (t[11] = ne));
  let D = (0, X.useEffectEvent)(ne),
    O;
  t[12] === D
    ? (O = t[13])
    : ((O = () => {
        if (a.current == null) return;
        let e = a.current.getBoundingClientRect(),
          t = Math.max(1, Math.floor(e.width)),
          n = Math.max(1, Math.floor(e.height)),
          r = Math.max(Mt, Math.floor(t / Nt)),
          i = t / r,
          o = Math.max(Mt, Math.floor(n / i));
        ((p.current = {
          columns: r,
          rows: o,
          cellSize: i,
          width: t,
          height: n,
        }),
          D());
      }),
      (t[12] = D),
      (t[13] = O));
  let k = (0, X.useEffectEvent)(O),
    A;
  t[14] !== E || t[15] !== h || t[16] !== _ || t[17] !== k
    ? ((A = () => {
        k();
        let e = (e) => {
          let t = null;
          (e.key === `ArrowUp` || e.key === `w` || e.key === `W`
            ? (t = `up`)
            : e.key === `ArrowDown` || e.key === `s` || e.key === `S`
              ? (t = `down`)
              : e.key === `ArrowLeft` || e.key === `a` || e.key === `A`
                ? (t = `left`)
                : (e.key === `ArrowRight` || e.key === `d` || e.key === `D`) &&
                  (t = `right`),
            t != null &&
              (e.preventDefault(), It[ee.current] !== t && (d.current = t)));
        };
        return (
          window.addEventListener(`keydown`, e),
          (o.current = window.setInterval(() => {
            let e = c.current,
              t = e[0],
              n = d.current,
              r = Ft[n],
              i = { x: t.x + r.x, y: t.y + r.y };
            if (
              i.x < 0 ||
              i.y < 0 ||
              i.x >= p.current.columns ||
              i.y >= p.current.rows
            ) {
              (y(), _(140, 220, `sawtooth`), h());
              return;
            }
            let a = i.x === u.current.x && i.y === u.current.y;
            if (
              (a ? e : e.slice(0, -1)).some((e) => e.x === i.x && e.y === i.y)
            ) {
              (y(), _(160, 220, `sawtooth`), h());
              return;
            }
            let o = a ? [i, ...e] : [i, ...e.slice(0, -1)];
            ((c.current = o),
              (ee.current = n),
              a && ((u.current = w(o)), _(660, 120, `square`)),
              E());
          }, Pt)),
          () => {
            (y(), window.removeEventListener(`keydown`, e));
          }
        );
      }),
      (t[14] = E),
      (t[15] = h),
      (t[16] = _),
      (t[17] = k),
      (t[18] = A))
    : (A = t[18]);
  let j;
  (t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = []), (t[19] = j))
    : (j = t[19]),
    (0, X.useEffect)(A, j));
  let re;
  return (
    t[20] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((re = (0, jt.jsx)(`div`, {
          className: `h-full w-full`,
          ref: a,
          children: (0, jt.jsx)(`canvas`, {
            className: `h-full w-full text-default`,
            ref: i,
          }),
        })),
        (t[20] = re))
      : (re = t[20]),
    re
  );
}
var At, X, jt, Mt, Nt, Pt, Ft, It;
function Lt() {
  return (Lt = e(() => {
    ((At = H()),
      (X = P()),
      (jt = L()),
      (Mt = 12),
      (Nt = 18),
      (Pt = 120),
      (Ft = {
        up: { x: 0, y: -1 },
        down: { x: 0, y: 1 },
        left: { x: -1, y: 0 },
        right: { x: 1, y: 0 },
      }),
      (It = { up: `down`, down: `up`, left: `right`, right: `left` }));
  }))();
}
function Rt(e, t) {
  if (t === `signin`) return e;
  try {
    let n = new URL(e);
    switch (t) {
      case `signup`:
        n.searchParams.set(`screen_hint`, `signup`);
        break;
      case `google`:
        (n.searchParams.set(`screen_hint`, `login_or_signup`),
          n.searchParams.set(`connection`, `google-oauth2`));
        break;
      case `microsoft`:
        (n.searchParams.set(`screen_hint`, `login_or_signup`),
          n.searchParams.set(`connection`, `windowslive`));
        break;
      case `other-account`:
        n.searchParams.set(`prompt`, `select_account`);
    }
    return n.toString();
  } catch {
    return e;
  }
}
function zt(e) {
  if (e instanceof Error && e.name === `AbortError`) return `abort`;
  if (e instanceof Error && e.name === `TimeoutError`) return `network`;
  if (e instanceof B) {
    if (e.status === 401 || e.status === 403) return `auth`;
    if (
      e.status === 0 ||
      e.status === 408 ||
      e.status === 504 ||
      (e.errorCode != null && Bt.has(e.errorCode))
    )
      return `network`;
    let t = V(e);
    return (t?.type != null && Vt.has(t.type)) ||
      (e.errorCode != null && Vt.has(e.errorCode))
      ? `auth`
      : `unknown`;
  }
  if (
    e instanceof Error &&
    `code` in e &&
    typeof e.code == `string` &&
    Bt.has(e.code)
  )
    return `network`;
  let t = (typeof e == `string` ? e : e instanceof Error ? e.message : ``)
    .trim()
    .toLowerCase();
  return Ht.has(t)
    ? `network`
    : Vt.has(t) || t === `auth failed` || t === `invalid api key`
      ? `auth`
      : `unknown`;
}
var Bt, Vt, Ht;
function Ut() {
  return (Ut = e(() => {
    (ge(),
      u(),
      (Bt = new Set([
        `EAI_AGAIN`,
        `ECONNREFUSED`,
        `ECONNRESET`,
        `ENOTFOUND`,
        `ETIMEDOUT`,
        `ERR_CONNECTION_RESET`,
        `ERR_NETWORK_CHANGED`,
        `ERR_TIMED_OUT`,
      ])),
      (Vt = new Set([
        `authentication_error`,
        `forbidden`,
        `invalid_api_key`,
        `token_invalidated`,
        `unauthorized`,
      ])),
      (Ht = new Set([
        `failed to fetch`,
        `fetch failed`,
        `load failed`,
        `network request failed`,
        `networkerror when attempting to fetch resource.`,
        `request timed out`,
      ])));
  }))();
}
function Wt() {
  let e = (0, Kt.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, qt.jsx)(`p`, {
          className: `pb-3 text-start text-sm text-secondary select-none`,
          children: (0, qt.jsx)(C, {
            id: `electron.onboarding.login.apikey.createKey`,
            defaultMessage: `Don’t have an API key? <createKey>Create one here.</createKey>`,
            description: `Help below the desktop API key field; createKey links to the OpenAI API key management page in the user's browser`,
            values: { createKey: Gt },
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function Gt(e) {
  return (0, qt.jsx)(je, {
    href: `https://platform.openai.com/api-keys`,
    initiator: `open_in_browser_bridge`,
    isBrowserEnabled: !1,
    openTarget: `external-browser`,
    underline: `always`,
    children: e,
  });
}
var Kt, qt;
function Jt() {
  return (Jt = e(() => {
    ((Kt = H()), w(), Ae(), (qt = L()));
  }))();
}
function Yt(e) {
  let t = (0, Xt.c)(6),
    { children: n, description: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, Zt.jsx)(Ue, { className: `size-10 shrink-0` })), (t[0] = i))
    : (i = t[0]);
  let a;
  t[1] === r
    ? (a = t[2])
    : ((a = (0, Zt.jsx)(`p`, {
        className: `text-center text-base leading-5 font-normal text-codex-description select-none`,
        children: r,
      })),
      (t[1] = r),
      (t[2] = a));
  let o;
  return (
    t[3] !== n || t[4] !== a
      ? ((o = (0, Zt.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center overflow-hidden bg-surface pb-12 text-default`,
          children: (0, Zt.jsxs)(`div`, {
            className: `flex w-[340px] flex-col items-center gap-8`,
            children: [i, a, n],
          }),
        })),
        (t[3] = n),
        (t[4] = a),
        (t[5] = o))
      : (o = t[5]),
    o
  );
}
var Xt, Zt;
function Qt() {
  return (Qt = e(() => {
    ((Xt = H()), Ie(), (Zt = L()));
  }))();
}
function $t(e) {
  let t = (0, en.c)(47),
    {
      allowApiKey: n,
      allowChatGpt: i,
      apiKeyHelpVariant: a,
      apiKeyValue: o,
      browserSessionProfile: s,
      canCopySignInLink: c,
      isApiKeyEntryVisible: l,
      isApiKeySignInPending: u,
      isChatGptSignInPending: d,
      showChatGptProviderSignIn: p,
      onApiKeySubmit: m,
      onApiKeyValueChange: g,
      onChatGptSignIn: _,
      onChatGptSignUp: v,
      onCopySignInLink: y,
      onPlaySnake: te,
      onResetApiKeyEntry: x,
      onShowApiKeyEntry: S,
    } = e,
    w = a === void 0 ? `control` : a,
    T = ne(),
    E = n && l,
    D = E && (w === `explanation` || w === `explanation-with-chatgpt`),
    O = se(d && !E ? `2502927686` : !1),
    k = r.chatGptBrowserSession,
    A = i && s === void 0 && k != null,
    j;
  t[0] === A ? (j = t[1]) : ((j = { enabled: A }), (t[0] = A), (t[1] = j));
  let { data: re, isPending: ie } = be(tt, j),
    ae = re?.eligible ?? !1,
    oe = A && ie,
    M = ce(nn),
    le = M.get(`update_cta_for_sign_in_with_api_key`, !1),
    N = A && ae,
    ue =
      N && M.get(`update_cta_for_sign_in_with_api_key_with_browser_lookup`, !1),
    de = le || ue,
    P;
  t[2] !== M || t[3] !== N
    ? ((P = N && M.get(`enabled`, !1)), (t[2] = M), (t[3] = N), (t[4] = P))
    : (P = t[4]);
  let F = P,
    I;
  t[5] === F ? (I = t[6]) : ((I = { enabled: F }), (t[5] = F), (t[6] = I));
  let { data: L, isPending: R } = be($e, I),
    pe = L === void 0 ? null : L,
    me = F && R,
    z = i ? (s ?? null) : null;
  i && s === void 0 && !me && (z = pe);
  let he = He(z?.avatarUrl),
    [ge, B] = (0, tn.useState)(null),
    _e = z?.name?.trim() || null,
    ve = _e ?? z?.email ?? ``,
    ye = z != null && !E,
    V;
  if (!i || D) {
    let e;
    (t[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(C, {
          id: `electron.onboarding.login.welcomeV2.title.apiKey`,
          defaultMessage: `Sign in with an API key`,
          description: `Title on desktop onboarding when explaining API key sign-in or when only API key sign-in is allowed`,
        })),
        (t[7] = e))
      : (e = t[7]),
      (V = e));
  } else {
    let e;
    (t[8] === ye
      ? (e = t[9])
      : ((e = ye
          ? (0, Z.jsx)(C, {
              id: `electron.onboarding.login.browserSession.welcomeBack`,
              defaultMessage: `Welcome back`,
              description: `Title on desktop onboarding when a signed-in ChatGPT browser session was found`,
            })
          : (0, Z.jsx)(C, {
              id: `electron.onboarding.login.welcomeV2.title.chatgptSignIn`,
              defaultMessage: `Sign in to ChatGPT`,
              description: `Title on the v2 desktop onboarding login page for streamlined ChatGPT sign-in`,
            })),
        (t[8] = ye),
        (t[9] = e)),
      (V = e));
  }
  if (i && d && !E) {
    let e;
    t[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(C, {
          id: `electron.onboarding.login.browserPending.welcomeV2`,
          defaultMessage: `Continue signing in with your browser`,
          description: `Message shown while ChatGPT sign-in continues in the browser`,
        })),
        (t[10] = e))
      : (e = t[10]);
    let n;
    t[11] === _
      ? (n = t[12])
      : ((n = () => void _()), (t[11] = _), (t[12] = n));
    let r;
    t[13] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, Z.jsx)(C, {
          id: `electron.onboarding.login.chatgpt.cancel.welcomeV2`,
          defaultMessage: `Cancel sign-in`,
          description: `Cancel button label while ChatGPT sign-in is in progress on desktop onboarding`,
        })),
        (t[13] = r))
      : (r = t[13]);
    let i;
    t[14] === n
      ? (i = t[15])
      : ((i = (0, Z.jsx)(`button`, {
          className: `flex h-[42px] w-full cursor-interaction items-center justify-center rounded-full border border-default bg-surface text-[14px] leading-5 font-medium text-codex-description hover:bg-primary-ghost-hover`,
          type: `button`,
          onClick: n,
          children: r,
        })),
        (t[14] = n),
        (t[15] = i));
    let a;
    t[16] !== c || t[17] !== y || t[18] !== O
      ? ((a = O
          ? (0, Z.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-center gap-2`,
              children: [
                (0, Z.jsx)(`span`, {
                  className: `py-2 text-sm leading-5 font-normal text-codex-description select-none`,
                  children: (0, Z.jsx)(C, {
                    id: `electron.onboarding.login.browserDidNotOpen`,
                    defaultMessage: `Browser didn't open?`,
                    description: `Helper text before the Copy sign-in link action while desktop browser sign-in is pending`,
                  }),
                }),
                (0, Z.jsxs)(b, {
                  color: `ghost`,
                  disabled: !c,
                  size: `dialog`,
                  onClick: () => void y(),
                  children: [
                    (0, Z.jsx)(fe, {}),
                    (0, Z.jsx)(C, {
                      id: `electron.onboarding.login.copyLink`,
                      defaultMessage: `Copy sign-in link`,
                      description: `Button that copies the active sign-in URL so the user can continue signing in in another browser without restarting`,
                    }),
                  ],
                }),
              ],
            })
          : null),
        (t[16] = c),
        (t[17] = y),
        (t[18] = O),
        (t[19] = a))
      : (a = t[19]);
    let o;
    return (
      t[20] !== a || t[21] !== i
        ? ((o = (0, Z.jsx)(Yt, {
            description: e,
            children: (0, Z.jsxs)(`div`, {
              className: `flex w-full flex-col items-center gap-6`,
              children: [i, a],
            }),
          })),
          (t[20] = a),
          (t[21] = i),
          (t[22] = o))
        : (o = t[22]),
      o
    );
  }
  if (!E && (oe || me)) {
    let e;
    return (
      t[23] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsxs)(`div`, {
            className: `flex h-full w-full flex-col items-center justify-center gap-3 bg-surface text-codex-description`,
            children: [
              (0, Z.jsx)(ee, { className: `h-4 w-4 text-default` }),
              (0, Z.jsx)(C, {
                id: `electron.onboarding.login.loading`,
                defaultMessage: `Loading…`,
                description: `Loading state while the desktop login page prepares the sign-in experience`,
              }),
            ],
          })),
          (t[23] = e))
        : (e = t[23]),
      e
    );
  }
  let H = D ? `gap-5` : `gap-4`,
    U;
  t[24] === H
    ? (U = t[25])
    : ((U = h(`flex w-full flex-col items-center`, H)),
      (t[24] = H),
      (t[25] = U));
  let W;
  t[26] === T
    ? (W = t[27])
    : ((W = T.formatMessage({
        id: `electron.onboarding.login.snake.start`,
        defaultMessage: `Play Snake`,
        description: `Aria label for the ChatGPT logo button to start Snake`,
      })),
      (t[26] = T),
      (t[27] = W));
  let G;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, Z.jsx)(Ue, { className: `shrink-0` })), (t[28] = G))
    : (G = t[28]);
  let xe;
  t[29] !== te || t[30] !== W
    ? ((xe = (0, Z.jsx)(b, {
        className: `group justify-center`,
        color: `ghostMuted`,
        radius: `full`,
        size: `inline`,
        type: `button`,
        "aria-label": W,
        onClick: te,
        children: G,
      })),
      (t[29] = te),
      (t[30] = W),
      (t[31] = xe))
    : (xe = t[31]);
  let K;
  t[32] === V
    ? (K = t[33])
    : ((K = (0, Z.jsx)(`h1`, {
        className: `w-[316px] text-center text-[28px] leading-9 font-normal text-default`,
        children: V,
      })),
      (t[32] = V),
      (t[33] = K));
  let q;
  t[34] === D
    ? (q = t[35])
    : ((q = D
        ? (0, Z.jsx)(`p`, {
            className: `text-center text-base leading-6 text-secondary select-none`,
            children: (0, Z.jsx)(C, {
              id: `electron.onboarding.login.apikey.explanation`,
              defaultMessage: `Use OpenAI’s developer platform with separate, usage-based billing`,
              description: `Description below the API key sign-in heading explaining that OpenAI API usage has its own usage-based billing, separate from ChatGPT`,
            }),
          })
        : null),
      (t[34] = D),
      (t[35] = q));
  let J;
  t[36] === ye
    ? (J = t[37])
    : ((J = ye
        ? (0, Z.jsx)(`p`, {
            className: `text-center text-[14px] leading-5 text-codex-description`,
            children: (0, Z.jsx)(C, {
              id: `electron.onboarding.login.browserSession.chooseAccount`,
              defaultMessage: `Choose an account to continue to ChatGPT`,
              description: `Instruction on desktop onboarding when a signed-in ChatGPT browser session was found`,
            }),
          })
        : null),
      (t[36] = ye),
      (t[37] = J));
  let Y;
  t[38] !== xe || t[39] !== K || t[40] !== q || t[41] !== J || t[42] !== U
    ? ((Y = (0, Z.jsxs)(`div`, { className: U, children: [xe, K, q, J] })),
      (t[38] = xe),
      (t[39] = K),
      (t[40] = q),
      (t[41] = J),
      (t[42] = U),
      (t[43] = Y))
    : (Y = t[43]);
  let Se = E
      ? (0, Z.jsxs)(`div`, {
          className: `flex w-full flex-col gap-8`,
          children: [
            (0, Z.jsx)(yt, {
              allowApiKey: n,
              allowChatGpt: i,
              apiKeyHelp: w === `control` ? null : (0, Z.jsx)(Wt, {}),
              apiKeyValue: o,
              isApiKeyEntryVisible: l,
              isApiKeySignInPending: u,
              isChatGptSignInPending: d,
              onApiKeySecondaryAction: x,
              onApiKeySubmit: m,
              onApiKeyValueChange: g,
              onChatGptSignIn: _,
              onShowApiKeyEntry: S,
              apiKeySecondaryActionLabel: (0, Z.jsx)(C, {
                id: `electron.onboarding.login.apikey.cancel`,
                defaultMessage: `Cancel`,
                description: `Cancel button label for API key entry on desktop onboarding`,
              }),
            }),
            w === `explanation-with-chatgpt` && i
              ? (0, Z.jsxs)(`div`, {
                  className: `flex flex-col items-center gap-2 text-center text-sm text-secondary select-none`,
                  children: [
                    (0, Z.jsx)(`p`, {
                      children: (0, Z.jsx)(C, {
                        id: `electron.onboarding.login.apikey.chatGptAlternative`,
                        defaultMessage: `Want to use your ChatGPT account?`,
                        description: `Prompt below the API key form offering ChatGPT account sign-in as an alternative`,
                      }),
                    }),
                    (0, Z.jsx)(b, {
                      className: `underline`,
                      color: `ghostMuted`,
                      size: `inline`,
                      type: `button`,
                      disabled: u || d,
                      onClick: () => {
                        (x(), _());
                      },
                      children: (0, Z.jsx)(C, {
                        id: `electron.onboarding.login.apikey.signInWithChatGpt`,
                        defaultMessage: `Sign in with ChatGPT`,
                        description: `Button below the API key form that switches to ChatGPT account sign-in and opens the browser`,
                      }),
                    }),
                  ],
                })
              : null,
          ],
        })
      : (0, Z.jsxs)(`div`, {
          className: `flex w-full flex-col items-center gap-3`,
          children: [
            i &&
              (z == null
                ? (0, Z.jsxs)(`button`, {
                    className: `flex h-[48px] w-full cursor-interaction items-center justify-center gap-2 rounded-full border border-transparent bg-primary-solid text-[14px] leading-5 font-medium text-primary-solid hover:bg-text/80`,
                    type: `button`,
                    onClick: () => _(),
                    children: [
                      (0, Z.jsx)(f, {
                        className: `size-6 shrink-0 text-primary-solid`,
                      }),
                      (0, Z.jsx)(C, {
                        id: `electron.onboarding.login.chatgpt.continueToSignIn`,
                        defaultMessage: `Continue to sign in`,
                        description: `Button label for streamlined ChatGPT sign-in on desktop onboarding`,
                      }),
                    ],
                  })
                : (0, Z.jsxs)(Z.Fragment, {
                    children: [
                      (0, Z.jsxs)(b, {
                        className: `w-full justify-start text-start`,
                        color: `outlineSurface`,
                        radius: `large`,
                        size: `auth`,
                        type: `button`,
                        "aria-label": T.formatMessage(
                          {
                            id: `electron.onboarding.login.browserSession.continueAs`,
                            defaultMessage: `Continue as {accountName}`,
                            description: `Accessible label for the recognized ChatGPT browser account button on desktop onboarding`,
                          },
                          { accountName: ve },
                        ),
                        onClick: () => _(`signin`, z.email),
                        children: [
                          he != null && he !== ge
                            ? (0, Z.jsx)(`img`, {
                                src: he,
                                alt: ``,
                                className: `size-10 shrink-0 rounded-full`,
                                onError: () => {
                                  B(he);
                                },
                              })
                            : (0, Z.jsx)(Ge, {
                                alt: ``,
                                colorKey: z.email,
                                name: ve,
                                size: `row`,
                                src: null,
                              }),
                          (0, Z.jsxs)(`span`, {
                            className: `min-w-0 flex-1`,
                            children: [
                              (0, Z.jsx)(`span`, {
                                className: `block truncate text-[14px] leading-5 font-medium text-default`,
                                children: ve,
                              }),
                              _e == null
                                ? null
                                : (0, Z.jsx)(`span`, {
                                    className: `block truncate text-[13px] leading-5 text-codex-description`,
                                    children: z.email,
                                  }),
                            ],
                          }),
                        ],
                      }),
                      (0, Z.jsxs)(`div`, {
                        className: `flex w-full items-center gap-4 py-2`,
                        "aria-hidden": `true`,
                        children: [
                          (0, Z.jsx)(`span`, {
                            className: `h-px flex-1 bg-border`,
                          }),
                          (0, Z.jsx)(`span`, {
                            className: `text-[12px] font-medium text-codex-description`,
                            children: (0, Z.jsx)(C, {
                              id: `electron.onboarding.login.browserSession.or`,
                              defaultMessage: `OR`,
                              description: `Divider label between the recognized ChatGPT browser account and other sign-in options`,
                            }),
                          }),
                          (0, Z.jsx)(`span`, {
                            className: `h-px flex-1 bg-border`,
                          }),
                        ],
                      }),
                      (0, Z.jsx)(`button`, {
                        className: `flex h-[46px] w-full cursor-interaction items-center justify-center rounded-full border border-default bg-surface text-[14px] leading-5 font-medium text-default hover:bg-primary-ghost-hover`,
                        type: `button`,
                        onClick: () => _(`other-account`),
                        children: (0, Z.jsx)(C, {
                          id: `electron.onboarding.login.browserSession.otherAccount`,
                          defaultMessage: `Use another account`,
                          description: `Button label to sign in with a different ChatGPT account after a browser account was recognized`,
                        }),
                      }),
                    ],
                  })),
            i && p
              ? (0, Z.jsxs)(Z.Fragment, {
                  children: [
                    (0, Z.jsxs)(`button`, {
                      className: `flex h-[46px] w-full cursor-interaction items-center justify-center gap-2 rounded-full border border-default bg-surface text-[14px] leading-5 font-medium text-default hover:bg-primary-ghost-hover`,
                      type: `button`,
                      onClick: () => _(`google`),
                      children: [
                        (0, Z.jsx)(st, {
                          className: `size-5 shrink-0`,
                          "aria-hidden": `true`,
                        }),
                        (0, Z.jsx)(C, {
                          id: `electron.onboarding.login.google.signIn`,
                          defaultMessage: `Continue with Google`,
                          description: `Button label for Google sign-in on desktop onboarding`,
                        }),
                      ],
                    }),
                    (0, Z.jsxs)(`button`, {
                      className: `flex h-[46px] w-full cursor-interaction items-center justify-center gap-2 rounded-full border border-default bg-surface text-[14px] leading-5 font-medium text-default hover:bg-primary-ghost-hover`,
                      type: `button`,
                      onClick: () => _(`microsoft`),
                      children: [
                        (0, Z.jsx)(Je, {
                          className: `size-5 shrink-0`,
                          "aria-hidden": `true`,
                        }),
                        (0, Z.jsx)(C, {
                          id: `electron.onboarding.login.microsoft.signIn`,
                          defaultMessage: `Continue with Microsoft`,
                          description: `Button label for Microsoft sign-in on desktop onboarding`,
                        }),
                      ],
                    }),
                  ],
                })
              : null,
            n
              ? (0, Z.jsx)(`button`, {
                  className: `flex h-[46px] w-full cursor-interaction items-center justify-center rounded-full border border-default bg-surface text-[14px] leading-5 font-medium text-default hover:bg-primary-ghost-hover`,
                  type: `button`,
                  onClick: S,
                  children:
                    !i || de
                      ? (0, Z.jsx)(C, {
                          id: `electron.onboarding.login.apikey.open.explicit.welcomeV2`,
                          defaultMessage: `Sign in with an API key`,
                          description: `Button label to open API key sign-in on v2 desktop onboarding`,
                        })
                      : (0, Z.jsx)(C, {
                          id: `electron.onboarding.login.apikey.open.welcomeV2`,
                          defaultMessage: `Sign in another way`,
                          description: `Button label to open another sign-in method on v2 desktop onboarding`,
                        }),
                })
              : null,
            i
              ? (0, Z.jsx)(`button`, {
                  className: `flex h-9 cursor-interaction items-center justify-center px-2 text-[14px] leading-5 font-medium text-codex-description underline hover:text-default`,
                  type: `button`,
                  onClick: v,
                  children: (0, Z.jsx)(C, {
                    id: `electron.onboarding.login.signup.welcomeV2`,
                    defaultMessage: `Sign up`,
                    description: `Sign-up link on v2 desktop onboarding`,
                  }),
                })
              : null,
          ],
        }),
    Ce;
  return (
    t[44] !== Y || t[45] !== Se
      ? ((Ce = (0, Z.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center overflow-hidden bg-surface pb-6 text-default`,
          children: (0, Z.jsxs)(`div`, {
            className: `flex w-[340px] flex-col items-center gap-8`,
            children: [Y, Se],
          }),
        })),
        (t[44] = Y),
        (t[45] = Se),
        (t[46] = Ce))
      : (Ce = t[46]),
    Ce
  );
}
var en, tn, Z, nn;
function rn() {
  return (rn = e(() => {
    ((en = H()),
      A(),
      R(),
      (tn = P()),
      w(),
      Re(),
      Fe(),
      T(),
      G(),
      _(),
      ot(),
      Ye(),
      D(),
      Ie(),
      I(),
      m(),
      et(),
      Jt(),
      gt(),
      Qt(),
      (Z = L()),
      (nn = `1504988142`));
  }))();
}
function an(e) {
  let t = (0, on.c)(83),
    { workspaceRecovery: a } = e,
    l = a !== void 0 && a,
    u = _e(d),
    f = te(),
    p = he(),
    m = ne(),
    h;
  t[0] === u
    ? (h = t[1])
    : ((h = (e) => {
        let t = u.get(i);
        return t == null ? e : ze(e, t.pathname, t.search);
      }),
      (t[0] = u),
      (t[1] = h));
  let g = h,
    _ = de(),
    v = ue(_t, c),
    y = v.status === `ready` && v.chatgpt,
    b = v.status === `ready` && v.api,
    x = be(Be),
    S;
  t[2] === x
    ? (S = t[3])
    : ((S = x == null ? null : { hasPreviouslyCompletedOnboarding: x }),
      (t[2] = x),
      (t[3] = S));
  let w = S,
    T = ye(),
    E = ce(Dt),
    D;
  t[4] === E
    ? (D = t[5])
    : ((D = Tt(E.get(`enabled`, !1))), (t[4] = E), (t[5] = D));
  let k = D,
    A;
  t[6] !== m || t[7] !== u
    ? ((A = (e) => {
        u.get(le).warning(
          m.formatMessage(
            {
              id: `electron.onboarding.login.error`,
              defaultMessage: `Sign-in failed: {rawMessage}`,
              description: `Toast shown when sign-in fails on the desktop onboarding page`,
            },
            { rawMessage: e },
          ),
        );
      }),
      (t[6] = m),
      (t[7] = u),
      (t[8] = A))
    : (A = t[8]);
  let j = A,
    [ie, oe] = (0, Q.useState)(null),
    se = ue(Se, c),
    M = be(Oe),
    N = M == null ? se?.authUrl : M.authUrl,
    fe = ie != null || M != null,
    P = (0, Q.useRef)(null),
    F;
  t[9] === u.node
    ? (F = t[10])
    : ((F = () => () => {
        Ce.has(u.node) || P.current?.abort();
      }),
      (t[9] = u.node),
      (t[10] = F));
  let I;
  (t[11] === u ? (I = t[12]) : ((I = [u]), (t[11] = u), (t[12] = I)),
    (0, Q.useEffect)(F, I));
  let L, R;
  (t[13] === y
    ? ((L = t[14]), (R = t[15]))
    : ((R = () => {
        y || P.current?.abort();
      }),
      (L = [y]),
      (t[13] = y),
      (t[14] = L),
      (t[15] = R)),
    (0, Q.useEffect)(R, L));
  let [me, ge] = (0, Q.useState)(!1),
    [B, V] = (0, Q.useState)(!1),
    [H, U] = (0, Q.useState)(``),
    [W, G] = (0, Q.useState)(null),
    K = W != null,
    J,
    Y;
  (t[16] === W
    ? ((J = t[17]), (Y = t[18]))
    : ((J = () => () => W?.abort()),
      (Y = [W]),
      (t[16] = W),
      (t[17] = J),
      (t[18] = Y)),
    (0, Q.useEffect)(J, Y));
  let we, Te;
  (t[19] !== b || t[20] !== W
    ? ((we = () => {
        b || W?.abort();
      }),
      (Te = [b, W]),
      (t[19] = b),
      (t[20] = W),
      (t[21] = we),
      (t[22] = Te))
    : ((we = t[21]), (Te = t[22])),
    (0, Q.useEffect)(we, Te));
  let Ee = (0, Q.useRef)(null),
    Ae;
  t[23] === u
    ? (Ae = t[24])
    : ((Ae = () => {
        (u.set(qe, !1), u.set(xe, !0));
      }),
      (t[23] = u),
      (t[24] = Ae));
  let je = Ae,
    Me;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Me = () => {
        (ge(!1), G(null), U(``));
      }),
      (t[25] = Me))
    : (Me = t[25]);
  let Ne = Me,
    Fe;
  t[26] !== v.api || t[27] !== v.status || t[28] !== w || t[29] !== u
    ? ((Fe = () => {
        w != null &&
          v.status === `ready` &&
          v.api &&
          (n(u, ve, { method: `apikey`, ...w }), ge(!0));
      }),
      (t[26] = v.api),
      (t[27] = v.status),
      (t[28] = w),
      (t[29] = u),
      (t[30] = Fe))
    : (Fe = t[30]);
  let Ie = Fe,
    Le;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Le = () => {
        V(!1);
      }),
      (t[31] = Le))
    : (Le = t[31]);
  let Re = Le,
    He;
  if (t[32] === Symbol.for(`react.memo_cache_sentinel`)) {
    let e = () => {
      Ee.current ??
        (typeof window > `u` ||
          (`AudioContext` in window &&
            ((Ee.current = new window.AudioContext()),
            Ee.current.state === `suspended` && Ee.current.resume())));
    };
    ((He = () => {
      (e(), V(!0));
    }),
      (t[32] = He));
  } else He = t[32];
  let Ue = He,
    We;
  t[33] !== N || t[34] !== m || t[35] !== u
    ? ((We = async () => {
        let e = N;
        e != null &&
          (await o(e)) &&
          u.get(le).success(
            m.formatMessage({
              id: `electron.onboarding.login.linkCopied`,
              defaultMessage: `Sign-in link copied`,
              description: `Toast confirming that the active browser sign-in link was copied so the user can paste it into another browser`,
            }),
          );
      }),
      (t[33] = N),
      (t[34] = m),
      (t[35] = u),
      (t[36] = We))
    : (We = t[36]);
  let Ge = We,
    Ke;
  t[37] !== g ||
  t[38] !== v.chatgpt ||
  t[39] !== v.status ||
  t[40] !== w ||
  t[41] !== p ||
  t[42] !== _ ||
  t[43] !== u ||
  t[44] !== j ||
  t[45] !== je ||
  t[46] !== T ||
  t[47] !== f ||
  t[48] !== l
    ? ((Ke = async (e, t) => {
        let i = e === void 0 ? `signin` : e;
        if (Ce.has(u.node)) {
          Ce.get(u.node)?.cancel();
          return;
        }
        if (P.current != null) {
          (P.current.abort(), (P.current = null), oe(null));
          return;
        }
        if (w == null || v.status !== `ready` || !v.chatgpt) return;
        let a = i === `google` || i === `microsoft` ? i : `chatgpt`;
        n(u, ve, { method: a, ...w });
        let o = new AbortController();
        ((P.current = o),
          oe(o),
          await (async () => {
            try {
              let { useDesktopAuth: e, useStreamlinedLoginUx: c } = wt(
                  re(T, Et),
                ),
                {
                  authUrl: ee,
                  completion: d,
                  setBrowserUrl: m,
                } = await De({
                  scope: u,
                  signal: o.signal,
                  useHostedLoginSuccessPage: !0,
                  useStreamlinedLogin: c,
                });
              if (ee && !o.signal.aborted) {
                let n =
                  e && !l
                    ? (await r.appInfo.get()).chatGptDesktopAuthOrigin
                    : void 0;
                if (o.signal.aborted) return;
                let a = Rt(ee, i),
                  s = it({
                    authUrl: a,
                    codexAppVersion: nt(u),
                    desktopAuthOrigin: n,
                    includeCodexOriginStableId: !0,
                    loginHint: t,
                    useDesktopAuth: e && !l,
                    useStreamlinedLoginUx: c,
                  });
                m(s) &&
                  Ve({
                    href: s,
                    initiator: `open_in_browser_bridge`,
                    openTarget: `external-browser`,
                  });
              }
              let h = await d;
              if (o.signal.aborted) return;
              if (h.success) {
                if (
                  (n(u, z, { method: a, ...w, ...Qe(h.onboardingEntrypoint) }),
                  _.removeQueries({ queryKey: s(`account-info`), exact: !0 }),
                  l)
                ) {
                  (f(), await p(g(`/`), { replace: !0 }));
                  return;
                }
                (je(),
                  u.set(ke, !0),
                  h.onboardingEntrypoint != null &&
                    Xe(u, h.onboardingEntrypoint),
                  u.set(ft, h.onboardingEntrypoint),
                  f(),
                  p(g(`/welcome`), { replace: !0 }));
              } else
                (n(u, pe, { method: a, errorKind: zt(h.error), ...w }),
                  j(ae(h.error ?? `Unknown error`)));
            } catch (e) {
              let t = e;
              if (t instanceof Error && t.name === `AbortError`) {
                n(u, pe, { method: a, errorKind: `abort`, ...w });
                return;
              }
              (n(u, pe, { method: a, errorKind: zt(t), ...w }), j(ae(t)));
            }
          })().finally(() => {
            (P.current === o && (P.current = null),
              oe((e) => (e === o ? null : e)));
          }));
      }),
      (t[37] = g),
      (t[38] = v.chatgpt),
      (t[39] = v.status),
      (t[40] = w),
      (t[41] = p),
      (t[42] = _),
      (t[43] = u),
      (t[44] = j),
      (t[45] = je),
      (t[46] = T),
      (t[47] = f),
      (t[48] = l),
      (t[49] = Ke))
    : (Ke = t[49]);
  let Je = Ke,
    Ye;
  t[50] !== H ||
  t[51] !== g ||
  t[52] !== K ||
  t[53] !== v.api ||
  t[54] !== v.status ||
  t[55] !== w ||
  t[56] !== p ||
  t[57] !== u ||
  t[58] !== j ||
  t[59] !== je ||
  t[60] !== f ||
  t[61] !== l
    ? ((Ye = async () => {
        let e = H.trim();
        if (!e || K || w == null || v.status !== `ready` || !v.api) return;
        let t = new AbortController();
        (G(t),
          await (async () => {
            try {
              if ((await O(u, c).loginWithApiKey(e), t.signal.aborted)) return;
              if ((n(u, z, { method: `apikey`, ...w }), l)) {
                (f(), await p(g(`/`), { replace: !0 }));
                return;
              }
              (je(),
                u.set(ke, !0),
                u.set(ft, void 0),
                f(),
                p(g(`/welcome`), { replace: !0 }));
            } catch (e) {
              let r = e;
              if (t.signal.aborted) return;
              (n(u, pe, { method: `apikey`, errorKind: zt(r), ...w }),
                j(ae(r)));
            }
          })().finally(() => {
            G((e) => (e === t ? null : e));
          }));
      }),
      (t[50] = H),
      (t[51] = g),
      (t[52] = K),
      (t[53] = v.api),
      (t[54] = v.status),
      (t[55] = w),
      (t[56] = p),
      (t[57] = u),
      (t[58] = j),
      (t[59] = je),
      (t[60] = f),
      (t[61] = l),
      (t[62] = Ye))
    : (Ye = t[62]);
  let Ze = Ye;
  if (M != null && M.stage !== `chatgpt`) {
    let e;
    return (
      t[63] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(Pe, {})), (t[63] = e))
        : (e = t[63]),
      e
    );
  }
  if (v.status !== `ready` || (!v.api && !v.chatgpt)) {
    let e;
    return (
      t[64] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(q, { children: (0, $.jsx)(vt, { hostId: c }) })),
          (t[64] = e))
        : (e = t[64]),
      e
    );
  }
  if (w == null) {
    let e;
    return (
      t[65] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(q, {
            children: (0, $.jsxs)(`div`, {
              className: `flex h-full w-full flex-col items-center justify-center gap-3 text-codex-description`,
              children: [
                (0, $.jsx)(ee, { className: `h-4 w-4 text-default` }),
                (0, $.jsx)(C, {
                  id: `electron.onboarding.login.loading`,
                  defaultMessage: `Loading…`,
                  description: `Loading state while the desktop login page prepares the sign-in experience`,
                }),
              ],
            }),
          })),
          (t[65] = e))
        : (e = t[65]),
      e
    );
  }
  let $e;
  t[66] !== H ||
  t[67] !== N ||
  t[68] !== Ze ||
  t[69] !== Je ||
  t[70] !== Ge ||
  t[71] !== me ||
  t[72] !== K ||
  t[73] !== fe ||
  t[74] !== B ||
  t[75] !== v.api ||
  t[76] !== v.chatgpt ||
  t[77] !== Ie ||
  t[78] !== k
    ? (($e = B
        ? (0, $.jsx)(`div`, {
            className: `flex h-full w-full`,
            children: (0, $.jsx)(kt, { onExit: Re, audioContextRef: Ee }),
          })
        : (0, $.jsx)($t, {
            allowApiKey: v.api,
            allowChatGpt: v.chatgpt,
            apiKeyHelpVariant: `control`,
            apiKeyValue: H,
            canCopySignInLink: N != null,
            isApiKeyEntryVisible: me,
            isApiKeySignInPending: K,
            isChatGptSignInPending: fe,
            showChatGptProviderSignIn: k,
            onApiKeySubmit: Ze,
            onApiKeyValueChange: U,
            onChatGptSignIn: Je,
            onChatGptSignUp: () => Je(`signup`),
            onCopySignInLink: Ge,
            onPlaySnake: Ue,
            onResetApiKeyEntry: Ne,
            onShowApiKeyEntry: Ie,
          })),
      (t[66] = H),
      (t[67] = N),
      (t[68] = Ze),
      (t[69] = Je),
      (t[70] = Ge),
      (t[71] = me),
      (t[72] = K),
      (t[73] = fe),
      (t[74] = B),
      (t[75] = v.api),
      (t[76] = v.chatgpt),
      (t[77] = Ie),
      (t[78] = k),
      (t[79] = $e))
    : ($e = t[79]);
  let et;
  return (
    t[80] !== B || t[81] !== $e
      ? ((et = (0, $.jsx)(q, { fullBleed: !0, hideHeader: B, children: $e })),
        (t[80] = B),
        (t[81] = $e),
        (t[82] = et))
      : (et = t[82]),
    et
  );
}
var on, Q, $;
function sn() {
  return (sn = e(() => {
    ((on = H()),
      x(),
      me(),
      R(),
      W(),
      (Q = P()),
      w(),
      M(),
      oe(),
      Te(),
      Ke(),
      J(),
      E(),
      Le(),
      _(),
      k(),
      S(),
      pt(),
      Y(),
      we(),
      N(),
      I(),
      v(),
      y(),
      rt(),
      m(),
      Ot(),
      ie(),
      l(),
      Ze(),
      K(),
      Lt(),
      We(),
      mt(),
      ht(),
      Ut(),
      rn(),
      ($ = L()));
  }))();
}
function cn() {
  let e = (0, ln.c)(6),
    [t] = F();
  {
    let n;
    e[1] === t
      ? (n = e[2])
      : ((n = t.get(`workspaceRecovery`)), (e[1] = t), (e[2] = n));
    let r = n === `true`,
      i;
    return (
      e[3] === r
        ? (i = e[4])
        : ((i = (0, un.jsx)(an, { workspaceRecovery: r })),
          (e[3] = r),
          (e[4] = i)),
      i
    );
  }
}
var ln, un;
function dn() {
  return (dn = e(() => {
    ((ln = H()), M(), at(), Ct(), sn(), (un = L()));
  }))();
}
dn();
export { cn as LoginRoute };
//# sourceMappingURL=login-route-c76a3fb934e4.js.map
