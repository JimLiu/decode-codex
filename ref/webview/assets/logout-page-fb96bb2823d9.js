import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  FG as n,
  GJt as r,
  KJt as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  PG as l,
  Pkt as u,
  Rin as ee,
  UPt as d,
  Y5t as f,
  YPt as p,
  ZRt as m,
  _7t as h,
  cdn as g,
  cfn as _,
  dYt as v,
  eln as y,
  f7t as b,
  i7t as te,
  kkt as ne,
  ldn as re,
  m7t as ie,
  n7t as ae,
  nzt as oe,
  sfn as x,
  uYt as se,
} from "./app-shared-122c56612a72.js";
import {
  $g as S,
  CD as ce,
  DD as le,
  DE as ue,
  ED as de,
  EE as fe,
  FD as C,
  ID as pe,
  ND as me,
  SD as he,
  TD as w,
  bX as ge,
  e_ as _e,
  f3 as T,
  jD as ve,
  jX as E,
  kX as D,
  n_ as O,
  p3 as k,
  t_ as ye,
  xD as be,
  yX as xe,
} from "./app-initial-69cd8dbddec5.js";
import { n as Se, r as Ce, t as A } from "./logout-engine-7248d00ed7c0.js";
import { n as we, t as Te } from "./page-layout-6151cc34cfc5.js";
import { i as Ee, r as De } from "./login-analytics-26eda34b7181.js";
import { l as j, n as Oe, t as ke } from "./chatgpt_account-601c16ad3a65.js";
function Ae() {
  let e = (0, M.c)(18),
    {
      accountId: t,
      userId: r,
      email: i,
      nameAtLogin: a,
      profilePictureUrlAtLogin: o,
    } = n(),
    s;
  e[0] !== t || e[1] !== r
    ? ((s = { accountId: t, userId: r }), (e[0] = t), (e[1] = r), (e[2] = s))
    : (s = e[2]);
  let { data: c } = h(D, s),
    l = c?.email ?? c?.phone_number ?? i,
    u = c?.name ?? a,
    ee = k(c?.picture ?? o);
  if (!l) return null;
  let d = r ?? c?.id ?? void 0,
    f = u ?? l,
    p;
  e[3] !== ee || e[4] !== d || e[5] !== f
    ? ((p = (0, N.jsx)(xe, {
        alt: ``,
        colorKey: d,
        name: f,
        size: `md`,
        src: ee,
        referrerPolicy: `no-referrer`,
      })),
      (e[3] = ee),
      (e[4] = d),
      (e[5] = f),
      (e[6] = p))
    : (p = e[6]);
  let m;
  e[7] === u
    ? (m = e[8])
    : ((m = u
        ? (0, N.jsx)(`p`, {
            className: `truncate text-base font-medium`,
            title: u,
            children: u,
          })
        : null),
      (e[7] = u),
      (e[8] = m));
  let g = u
      ? `truncate text-sm text-secondary`
      : `truncate text-base font-medium`,
    _;
  e[9] !== l || e[10] !== g
    ? ((_ = (0, N.jsx)(`p`, { className: g, title: l, children: l })),
      (e[9] = l),
      (e[10] = g),
      (e[11] = _))
    : (_ = e[11]);
  let v;
  e[12] !== m || e[13] !== _
    ? ((v = (0, N.jsxs)(`div`, {
        className: `min-w-0 flex-1 select-text`,
        children: [m, _],
      })),
      (e[12] = m),
      (e[13] = _),
      (e[14] = v))
    : (v = e[14]);
  let y;
  return (
    e[15] !== p || e[16] !== v
      ? ((y = (0, N.jsxs)(`div`, {
          className: `flex w-full min-w-0 items-center gap-3 rounded-2xl border border-default p-3 text-start`,
          children: [p, v],
        })),
        (e[15] = p),
        (e[16] = v),
        (e[17] = y))
      : (y = e[17]),
    y
  );
}
var M, N;
function P() {
  return (P = e(() => {
    ((M = x()), b(), l(), T(), E(), ge(), (N = y()));
  }))();
}
function je() {
  let e = (0, Le.c)(81),
    n = ie(r),
    i = ee(),
    s = te(),
    { search: c, state: l } = ae(),
    u = l === `complete-browser-logout`,
    d;
  e[0] === c
    ? (d = e[1])
    : ((d = new URLSearchParams(c).get(`account_switch_action`)),
      (e[0] = c),
      (e[1] = d));
  let f = d,
    m = f === `logout`,
    h = f === Re,
    g = l !== `confirm-browser-logout` || m || h,
    _ = !g && !u,
    y;
  e[2] === _
    ? (y = e[3])
    : ((y = { ..._e, enabled: _, staleTime: _e.staleTime }),
      (e[2] = _),
      (e[3] = y));
  let { data: b, isPending: ne } = v(y),
    x = !g && ne,
    se;
  e[4] !== g || e[5] !== i || e[6] !== b
    ? ((se =
        !g && b?.affected_apps != null
          ? ye(i, b.affected_apps, `chatgpt`)
          : null),
      (e[4] = g),
      (e[5] = i),
      (e[6] = b),
      (e[7] = se))
    : (se = e[7]);
  let S = se,
    ue = (0, I.useRef)(!1),
    [C, pe] = (0, I.useState)(!1),
    [w, ge] = (0, I.useState)(!1),
    T = (0, I.useRef)(!1),
    E = (0, I.useRef)(!0),
    D = (0, I.useRef)(0),
    O = (0, I.useRef)(null),
    k = (0, I.useRef)(!1),
    xe = (0, I.useRef)(null),
    A = (0, I.useRef)(!1),
    we = (0, I.useRef)(0),
    De = (0, I.useRef)(null),
    j = m || h,
    M;
  e[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (e) => {
        let t = xe.current;
        t != null && ((xe.current = null), t(e));
      }),
      (e[8] = M))
    : (M = e[8]);
  let N = M,
    P;
  e[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = () =>
        new Promise((e) => {
          xe.current = e;
        })),
      (e[9] = P))
    : (P = e[9]);
  let je = P,
    F;
  e[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (e) => {
        let t = e !== void 0 && e;
        if (k.current && !t) return;
        (N(!1),
          (k.current = !1),
          (D.current += 1),
          O.current?.abort(),
          (O.current = null),
          (T.current = !1));
        let n = De.current;
        n == null ? de() : he(n);
      }),
      (e[10] = F))
    : (F = e[10]);
  let R = F,
    Be,
    Ve;
  (e[11] !== j || e[12] !== u || e[13] !== s
    ? ((Be = () => {
        let e = we.current + 1;
        ((we.current = e), (E.current = !0));
        let t = () => {
            ((A.current = !0), N(!0), R());
          },
          n = (e) => {
            if (!e.persisted && !A.current) return;
            let t = !k.current;
            if (((A.current = !1), R(!0), !u)) {
              if (j) {
                window.location.replace(
                  new URL(`/`, window.location.origin).toString(),
                );
                return;
              }
              if (!t) {
                s(`/`, { replace: !0 });
                return;
              }
              (pe(!1), ge(!0));
            }
          };
        return (
          window.addEventListener(`pagehide`, t),
          window.addEventListener(`pageshow`, n),
          () => {
            (window.removeEventListener(`pagehide`, t),
              window.removeEventListener(`pageshow`, n),
              (E.current = !1),
              queueMicrotask(() => {
                we.current !== e || E.current || A.current || R(!0);
              }));
          }
        );
      }),
      (Ve = [j, R, u, s, N]),
      (e[11] = j),
      (e[12] = u),
      (e[13] = s),
      (e[14] = Be),
      (e[15] = Ve))
    : ((Be = e[14]), (Ve = e[15])),
    (0, I.useEffect)(Be, Ve));
  let He;
  e[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((He = () => {
        if (!E.current || T.current) return null;
        let e = new AbortController(),
          t = D.current + 1;
        return (
          (D.current = t),
          (O.current = e),
          (T.current = !0),
          pe(!0),
          ge(!1),
          { id: t, signal: e.signal }
        );
      }),
      (e[16] = He))
    : (He = e[16]);
  let Ue = He,
    We;
  e[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((We = (e) => E.current && D.current === e && !O.current?.signal.aborted),
      (e[17] = We))
    : (We = e[17]);
  let z = We,
    Ge;
  e[18] === u
    ? (Ge = e[19])
    : ((Ge = (e, t) => {
        let n = t !== void 0 && t;
        if (z(e)) {
          if (((O.current = null), (T.current = !1), n || de(), pe(!1), u)) {
            re.warning(`Browser sign-out failed after logout-all`);
            return;
          }
          ge(!0);
        }
      }),
      (e[18] = u),
      (e[19] = Ge));
  let B = Ge,
    Ke;
  e[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ke = (e) => {
        k.current = !0;
        let t = je();
        try {
          return (window.location.replace(e), t);
        } catch {
          return (N(!1), (k.current = !1), !1);
        }
      }),
      (e[20] = Ke))
    : (Ke = e[20]);
  let qe = Ke,
    Je;
  e[21] !== m ||
  e[22] !== S ||
  e[23] !== g ||
  e[24] !== B ||
  e[25] !== b?.complete ||
  e[26] !== n
    ? ((Je = async () => {
        let e = Ue();
        if (e == null) return;
        let r = null;
        if (m) {
          let t = ve();
          if (t == null) {
            B(e.id);
            return;
          }
          ((r = t), (De.current = t));
        }
        try {
          if (
            !g &&
            (await Ie(e.signal, async () => {
              (t(n, Oe, {
                action: ke.CHATGPT_ACCOUNT_ACTION_LOGOUT_CONFIRMED,
                crossProductWarningShown: S != null,
                logoutImpactComplete: b?.complete === !0,
                modalDesign: `revised`,
                temporaryChatUpsellShown: !1,
              }),
                await n.get(oe).flush(ze));
            }),
            !z(e.id))
          )
            return;
          let i = await Ce(
            Ne,
            m ? Pe() : void 0,
            e.signal,
            m ? (t) => (!z(e.id) || r == null || !le(r) ? !1 : qe(t)) : void 0,
            r ?? void 0,
          );
          if (!z(e.id) || k.current) return;
          if (i.ok) {
            k.current = !0;
            try {
              window.location.replace(i.url);
              return;
            } catch {
              k.current = !1;
            }
          }
        } catch {}
        B(e.id);
      }),
      (e[21] = m),
      (e[22] = S),
      (e[23] = g),
      (e[24] = B),
      (e[25] = b?.complete),
      (e[26] = n),
      (e[27] = Je))
    : (Je = e[27]);
  let V = Je,
    Ye;
  e[28] !== B || e[29] !== n
    ? ((Ye = async () => {
        let e = Ue();
        if (e == null) return;
        let t = ce();
        if (t == null) {
          B(e.id);
          return;
        }
        De.current = t;
        let r = !1,
          i = !1;
        try {
          if ((await fe(Me), !z(e.id))) return;
          if (((r = !0), !le(t))) {
            B(e.id);
            return;
          }
          if (
            (await Se(e.signal, t, async () => {
              if (
                !z(e.id) ||
                !le(t) ||
                (await Ie(e.signal, () => Ee(n)), !z(e.id) || !le(t))
              )
                return !1;
              let r = Fe(t.callbackUrl);
              return (be(t), qe(r));
            }),
            !z(e.id) || k.current)
          )
            return;
        } catch {
          z(e.id) && (r ? he(t) : ((i = me(t)), i || he(t)));
        }
        B(e.id, i);
      }),
      (e[28] = B),
      (e[29] = n),
      (e[30] = Ye))
    : (Ye = e[30]);
  let H = Ye;
  if (u || (g && !w)) {
    let t;
    return (
      e[31] !== h || e[32] !== u || e[33] !== H || e[34] !== n || e[35] !== V
        ? ((t = (0, L.jsx)(`div`, {
            ref: (e) => {
              if (!(e == null || ue.current)) {
                if (((ue.current = !0), h)) {
                  H();
                  return;
                }
                if (!u) {
                  V();
                  return;
                }
                queueMicrotask(() => {
                  (n.get(p).success(
                    (0, L.jsx)(o, {
                      id: `settings.chatGpt.security.sessions.logoutAllSuccess`,
                      defaultMessage: `Successfully logged out of all devices`,
                      description: `Success toast after ChatGPT Security settings ends all device sessions, before the browser finishes its own sign-out`,
                    }),
                  ),
                    V());
                });
              }
            },
          })),
          (e[31] = h),
          (e[32] = u),
          (e[33] = H),
          (e[34] = n),
          (e[35] = V),
          (e[36] = t))
        : (t = e[36]),
      t
    );
  }
  let Xe, Ze;
  e[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Xe = (0, L.jsx)(o, {
        id: `browser.auth.logout.title`,
        defaultMessage: `Log out of ChatGPT?`,
        description: `Heading on the ChatGPT browser logout confirmation page`,
      })),
      (Ze = (0, L.jsx)(Ae, {})),
      (e[37] = Xe),
      (e[38] = Ze))
    : ((Xe = e[37]), (Ze = e[38]));
  let Qe = x ? `status` : void 0,
    U;
  e[39] === x
    ? (U = e[40])
    : ((U = x
        ? (0, L.jsx)(o, {
            id: `browser.auth.logout.impact.loading`,
            defaultMessage: `Checking where else you’re signed in…`,
            description: `Loading message on the ChatGPT browser logout confirmation while checking which other app sessions will also be logged out`,
          })
        : null),
      (e[39] = x),
      (e[40] = U));
  let W;
  e[41] !== S || e[42] !== x
    ? ((W =
        !x && S != null
          ? (0, L.jsx)(o, {
              id: `browser.auth.logout.impact.namedAppsDescription`,
              defaultMessage: `This will also log you out of <apps></apps>.`,
              description: `Complete warning before confirming logout from ChatGPT. The apps tag inserts the localized list of affected apps and sessions, for example Retool, Codex, and other ChatGPT sessions. Preserve the tag and ending punctuation.`,
              values: { apps: () => S },
            })
          : null),
      (e[41] = S),
      (e[42] = x),
      (e[43] = W))
    : (W = e[43]);
  let G;
  e[44] !== S || e[45] !== x
    ? ((G =
        !x && S == null
          ? (0, L.jsx)(o, {
              id: `browser.auth.logout.description`,
              defaultMessage: `You’ll need to log in again to access your chats`,
              description: `Explanation on the ChatGPT browser logout confirmation page before the user ends their session`,
            })
          : null),
      (e[44] = S),
      (e[45] = x),
      (e[46] = G))
    : (G = e[46]);
  let K;
  e[47] !== Qe || e[48] !== U || e[49] !== W || e[50] !== G
    ? ((K = (0, L.jsxs)(`div`, {
        className: `text-center text-sm text-secondary`,
        role: Qe,
        children: [U, W, G],
      })),
      (e[47] = Qe),
      (e[48] = U),
      (e[49] = W),
      (e[50] = G),
      (e[51] = K))
    : (K = e[51]);
  let q;
  e[52] === w
    ? (q = e[53])
    : ((q = w
        ? (0, L.jsx)(`p`, {
            role: `alert`,
            className: `text-sm text-danger`,
            children: (0, L.jsx)(o, {
              id: `browser.auth.logout.failed`,
              defaultMessage: `We couldn’t log you out. Please try again`,
              description: `Inline error after the ChatGPT browser logout request fails; the current session has not been cleared and the user may retry`,
            }),
          })
        : null),
      (e[52] = w),
      (e[53] = q));
  let J;
  e[54] !== h || e[55] !== x || e[56] !== H || e[57] !== V
    ? ((J = (e) => {
        if ((e.preventDefault(), !x)) {
          if (h) {
            H();
            return;
          }
          V();
        }
      }),
      (e[54] = h),
      (e[55] = x),
      (e[56] = H),
      (e[57] = V),
      (e[58] = J))
    : (J = e[58]);
  let $e = C || x,
    Y;
  e[59] === C
    ? (Y = e[60])
    : ((Y = C
        ? (0, L.jsx)(o, {
            id: `browser.auth.logout.pending`,
            defaultMessage: `Logging out…`,
            description: `Pending label while the ChatGPT browser logout request ends the session`,
          })
        : (0, L.jsx)(o, {
            id: `browser.auth.logout.confirm`,
            defaultMessage: `Log out`,
            description: `Button confirming logout on the ChatGPT browser logout page`,
          })),
      (e[59] = C),
      (e[60] = Y));
  let X;
  e[61] !== $e || e[62] !== Y
    ? ((X = (0, L.jsx)(a, {
        type: `submit`,
        color: `primary`,
        size: `auth`,
        disabled: $e,
        children: Y,
      })),
      (e[61] = $e),
      (e[62] = Y),
      (e[63] = X))
    : (X = e[63]);
  let Z;
  e[64] !== j || e[65] !== s || e[66] !== l
    ? ((Z = () => {
        if ((R(!0), j)) {
          window.location.replace(
            new URL(`/`, window.location.origin).toString(),
          );
          return;
        }
        l === `confirm-browser-logout` ? s(-1) : s(`/`, { replace: !0 });
      }),
      (e[64] = j),
      (e[65] = s),
      (e[66] = l),
      (e[67] = Z))
    : (Z = e[67]);
  let et;
  e[68] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((et = (0, L.jsx)(o, {
        id: `browser.auth.logout.cancel`,
        defaultMessage: `Cancel`,
        description: `Button returning to ChatGPT without ending the session from the browser logout page`,
      })),
      (e[68] = et))
    : (et = e[68]);
  let Q;
  e[69] !== C || e[70] !== Z
    ? ((Q = (0, L.jsx)(a, {
        type: `button`,
        color: `outlineSurface`,
        size: `auth`,
        disabled: C,
        onClick: Z,
        children: et,
      })),
      (e[69] = C),
      (e[70] = Z),
      (e[71] = Q))
    : (Q = e[71]);
  let $;
  e[72] !== C || e[73] !== J || e[74] !== X || e[75] !== Q
    ? (($ = (0, L.jsxs)(`form`, {
        className: `flex w-full flex-col gap-3`,
        "aria-busy": C,
        onSubmit: J,
        children: [X, Q],
      })),
      (e[72] = C),
      (e[73] = J),
      (e[74] = X),
      (e[75] = Q),
      (e[76] = $))
    : ($ = e[76]);
  let tt;
  return (
    e[77] !== K || e[78] !== q || e[79] !== $
      ? ((tt = (0, L.jsxs)(Te, { title: Xe, children: [Ze, K, q, $] })),
        (e[77] = K),
        (e[78] = q),
        (e[79] = $),
        (e[80] = tt))
      : (tt = e[80]),
    tt
  );
}
function Me() {}
function Ne() {
  return fe(F);
}
function F() {}
function Pe() {
  let e = new URL(`/auth/logout`, window.location.origin);
  return (e.searchParams.set(`account_switch_action`, Re), e.toString());
}
function Fe(e) {
  let t = new URL(C(null, e), window.location.origin);
  (t.searchParams.set(`account_switch`, `true`),
    t.searchParams.set(`account_switch_login`, `add_account`));
  let n = ne(`login`);
  return (
    n.searchParams.set(`next`, t.pathname + t.search + t.hash),
    n.toString()
  );
}
function Ie(e, t) {
  return new Promise((n) => {
    let r = null,
      i = !1,
      a = () => {
        i ||
          ((i = !0),
          r != null && window.clearTimeout(r),
          e.removeEventListener(`abort`, a),
          n());
      };
    if (
      ((r = window.setTimeout(a, ze)),
      e.addEventListener(`abort`, a, { once: !0 }),
      e.aborted)
    ) {
      a();
      return;
    }
    t().then(a, a);
  });
}
var Le, I, L, Re, ze;
function R() {
  return (R = e(() => {
    ((Le = x()),
      j(),
      se(),
      b(),
      (I = _()),
      s(),
      f(),
      u(),
      ue(),
      c(),
      d(),
      m(),
      i(),
      g(),
      O(),
      S(),
      w(),
      pe(),
      De(),
      P(),
      A(),
      we(),
      (L = y()),
      (Re = `resume`),
      (ze = 1e3));
  }))();
}
R();
export { je as BrowserLogoutPage };
//# sourceMappingURL=logout-page-fb96bb2823d9.js.map
