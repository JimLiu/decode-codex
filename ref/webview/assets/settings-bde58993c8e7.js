import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ay as n,
  B5t as r,
  Bvt as i,
  Din as a,
  Ey as o,
  Fy as s,
  GJt as c,
  GS as l,
  Gjt as u,
  Gvt as d,
  HMt as f,
  KJt as p,
  KS as m,
  ME as h,
  N4 as g,
  Nin as _,
  Nwt as v,
  Ny as y,
  Oin as b,
  PE as x,
  Q3 as S,
  QJt as ee,
  QT as C,
  Rin as w,
  Ty as te,
  UPt as T,
  US as ne,
  W8 as E,
  WMt as D,
  WS as O,
  Wjt as k,
  XT as A,
  Y5t as j,
  YPt as M,
  YS as N,
  ZJt as P,
  ZS as re,
  _Yt as F,
  a_t as I,
  cC as L,
  cfn as R,
  ckt as ie,
  d6 as ae,
  dYt as oe,
  dwt as z,
  eC as B,
  eln as V,
  f7t as H,
  gYt as U,
  i6 as se,
  i7t as ce,
  ikt as le,
  jjt as ue,
  kjt as W,
  m7t as de,
  mkt as fe,
  n7t as pe,
  ntt as me,
  oC as he,
  okt as ge,
  pC as _e,
  qS as ve,
  qdn as ye,
  sfn as G,
  tC as be,
  uYt as xe,
  u_t as Se,
  udn as Ce,
  vtt as we,
  y7t as Te,
} from "./app-shared-122c56612a72.js";
import {
  $d as Ee,
  GD as De,
  HD as Oe,
  Js as ke,
  QD as Ae,
  XS as K,
  Yln as je,
  Ys as Me,
  ZD as Ne,
  ZS as Pe,
  aO as Fe,
  ef as Ie,
  eyn as Le,
  iO as Re,
  nZt as ze,
  nyn as Be,
  qln as Ve,
  rO as He,
  sO as Ue,
  tZt as We,
  twn as Ge,
} from "./app-initial-69cd8dbddec5.js";
import { n as Ke, t as qe } from "./settings-row-disclosure-e498c3db5b64.js";
import { n as Je, t as Ye } from "./delete-dialog-6cc33d65e5e7.js";
var Xe;
function Ze() {
  return (Ze = e(() => {
    (b(),
      (Xe = a({
        title: {
          id: `restricted.cloudComputer.orbitCookies.dot`,
          defaultMessage: `Your dot's cookies`,
          description: `Name of the cookie manager for the user's dot, separate from ChatGPT Work`,
        },
        description: {
          id: `restricted.cloudComputer.orbitCookies.description.dot`,
          defaultMessage: `Manage cookies saved by your dot`,
          description: `Description of the settings row and page for the dot's saved website cookies`,
        },
      })));
  }))();
}
function Qe(e) {
  let t = (0, $e.c)(14),
    {
      sitePermissions: r,
      cookies: i,
      onOpenOrbitCookies: a,
      defaultPermissions: o,
      passkeys: s,
      passwordManagers: c,
    } = e,
    l,
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, et.jsx)(_, { ...Ne.title })),
      (u = (0, et.jsx)(_, {
        id: `restricted.cloudComputer.description`,
        defaultMessage: `Manage cloud browsing settings and saved website cookies`,
        description: `Subtitle of cloud computer settings, which includes cookie managers for ChatGPT Work and the user's dot`,
      })),
      (t[0] = l),
      (t[1] = u))
    : ((l = t[0]), (u = t[1]));
  let d;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, et.jsx)(K.Header, {
        title: (0, et.jsx)(_, {
          id: `restricted.cloudComputer.general.title`,
          defaultMessage: `General`,
          description: `Heading for cloud computer cookie and website approval settings`,
        }),
      })),
      (t[2] = d))
    : (d = t[2]);
  let f;
  t[3] === a
    ? (f = t[4])
    : ((f =
        a != null &&
        (0, et.jsx)(n, {
          edgeRounding: `surface`,
          label: (0, et.jsx)(_, { ...Xe.title }),
          description: (0, et.jsx)(_, { ...Xe.description }),
          onClick: a,
          trailing: (0, et.jsx)(ae, { className: `text-tertiary` }),
        })),
      (t[3] = a),
      (t[4] = f));
  let p;
  t[5] !== i || t[6] !== o || t[7] !== f
    ? ((p = (0, et.jsxs)(K, {
        children: [
          d,
          (0, et.jsx)(K.Content, {
            children: (0, et.jsxs)(te, { children: [i, f, o] }),
          }),
        ],
      })),
      (t[5] = i),
      (t[6] = o),
      (t[7] = f),
      (t[8] = p))
    : (p = t[8]);
  let m;
  return (
    t[9] !== s || t[10] !== c || t[11] !== r || t[12] !== p
      ? ((m = (0, et.jsxs)(Fe, {
          title: l,
          subtitle: u,
          children: [p, r, c, s],
        })),
        (t[9] = s),
        (t[10] = c),
        (t[11] = r),
        (t[12] = p),
        (t[13] = m))
      : (m = t[13]),
    m
  );
}
var $e, et;
function tt() {
  return (tt = e(() => {
    (($e = G()), b(), we(), Ue(), Pe(), s(), o(), Ae(), Ze(), (et = V()));
  }))();
}
var q;
function nt() {
  return (nt = e(() => {
    (b(),
      (q = a({
        updateError: {
          id: `settings.chatGpt.cloudBrowser.updateError`,
          defaultMessage: `Cloud browser settings couldn't be updated`,
          description: `Error toast when ChatGPT cloud browser settings cannot be updated`,
        },
        permissionUnavailable: {
          id: `settings.chatGpt.cloudBrowser.permissionUnavailable`,
          defaultMessage: `Unavailable`,
          description: `A cloud website approval setting could not be loaded`,
        },
        permissionLoading: {
          id: `settings.chatGpt.cloudBrowser.permissionLoading`,
          defaultMessage: `Loading…`,
          description: `A cloud website approval setting is loading`,
        },
        settingsLoadError: {
          id: `settings.chatGpt.cloudComputer.loadError`,
          defaultMessage: `Cloud browser settings couldn't be loaded`,
          description: `Error displayed in Cloud computer settings when website permissions could not be loaded. A Retry button lets the user try again.`,
        },
        settingsRetry: {
          id: `settings.chatGpt.cloudComputer.retry`,
          defaultMessage: `Retry`,
          description: `Button in the Cloud computer settings error state that tries to load website permissions again.`,
        },
        cookiesDeleteError: {
          id: `settings.chatGpt.cloudBrowser.cookiesDeleteError`,
          defaultMessage: `Could not delete browser data`,
          description: `Error when cloud browser cookies cannot be deleted; the dialog remains open for retry`,
        },
        cookiesLoadError: {
          id: `settings.chatGpt.cloudBrowser.cookies.loadError`,
          defaultMessage: `Saved cookies couldn't be loaded`,
          description: `Cloud browser cookies failed to load`,
        },
        retry: {
          id: `settings.chatGpt.cloudBrowser.retry`,
          defaultMessage: `Retry`,
          description: `Retry loading cloud browser data`,
        },
        cookiesBack: {
          id: `settings.chatGpt.cloudBrowser.cookies.back`,
          defaultMessage: `Back`,
          description: `Return from cookie management to the parent cloud settings page`,
        },
        cookiesClearTitle: {
          id: `settings.chatGpt.cloudBrowser.cookies.clearTitle`,
          defaultMessage: `Clear all cookies?`,
          description: `Confirm deleting all cloud browser cookies`,
        },
        cookiesDeleteTitle: {
          id: `settings.chatGpt.cloudBrowser.cookies.deleteTitle`,
          defaultMessage: `Delete cookies for {hostname}?`,
          description: `Confirm deleting cookies for the selected website`,
        },
        cookiesDeleteDescription: {
          id: `settings.chatGpt.cloudBrowser.cookies.deleteDescription`,
          defaultMessage: `Cookies saved by the cloud browser will be permanently deleted. Cookies in the browser on your device won't be affected.`,
          description: `Warning before permanently deleting cloud browser cookies`,
        },
        cookiesDeleteSiteDescription: {
          id: `settings.chatGpt.cloudBrowser.cookies.deleteSiteDescription`,
          defaultMessage: `Site data will be permanently deleted. You will be immediately logged out of all sessions, including those used by active conversations.`,
          description: `Warning before deleting cookies for one website or hostname in cloud browser settings. Deletion immediately ends that website’s signed-in cloud browser sessions, including sessions used by active conversations.`,
        },
        passkeysDeleteError: {
          id: `settings.chatGpt.cloudBrowser.passkeys.deleteError`,
          defaultMessage: `Failed to delete passkey`,
          description: `Cloud browser passkey deletion failed; the dialog remains open to retry`,
        },
        passkeysLoadError: {
          id: `settings.chatGpt.cloudBrowser.passkeys.loadError`,
          defaultMessage: `Passkeys couldn't be loaded`,
          description: `Cloud browser passkeys failed to load`,
        },
        passkeysDeleteTitle: {
          id: `settings.chatGpt.cloudBrowser.passkeys.deleteTitle`,
          defaultMessage: `Delete passkey?`,
          description: `Confirmation title before permanently deleting a cloud browser passkey`,
        },
        passkeysDeleteDescription: {
          id: `settings.chatGpt.cloudBrowser.passkeys.deleteDescription`,
          defaultMessage: `Delete the passkey for {account} on {website}? You may lose access to this account.`,
          description: `Warns that permanently deleting the named account's passkey on this website can prevent future sign-ins`,
        },
      })));
  }))();
}
function rt(e) {
  let t = (0, lt.c)(27),
    { onBack: n } = e,
    r = de(c),
    i = w(),
    a = F(),
    o = Te(ge),
    s;
  t[0] === o
    ? (s = t[1])
    : ((s = [`chatgpt-cloud-browser-cookies`, o]), (t[0] = o), (t[1] = s));
  let l = s,
    u = o != null,
    d;
  t[2] !== l || t[3] !== u
    ? ((d = { queryKey: l, enabled: u, queryFn: at, staleTime: k.ONE_MINUTE }),
      (t[2] = l),
      (t[3] = u),
      (t[4] = d))
    : (d = t[4]);
  let { data: f, isPending: p, isError: m, refetch: h } = oe(d),
    g;
  t[5] !== a || t[6] !== l
    ? ((g = (e, t) => {
        (a.setQueryData(l, (e) =>
          e == null
            ? e
            : {
                hosts:
                  t === `all`
                    ? []
                    : e.hosts.filter(
                        (e) =>
                          e.hostname !== t.hostname &&
                          (!t.includeSubdomains ||
                            !e.hostname.endsWith(`.${t.hostname}`)),
                      ),
              },
        ),
          a.invalidateQueries({ queryKey: l }));
      }),
      (t[5] = a),
      (t[6] = l),
      (t[7] = g))
    : (g = t[7]);
  let v;
  t[8] !== i || t[9] !== r
    ? ((v = () =>
        r.get(M).danger(i.formatMessage(q.cookiesDeleteError), {
          errorAnalytics: {
            toastId: `settings.chatGpt.cloudBrowser.cookiesDeleteError`,
          },
        })),
      (t[8] = i),
      (t[9] = r),
      (t[10] = v))
    : (v = t[10]);
  let y;
  t[11] !== g || t[12] !== v
    ? ((y = { mutationFn: it, onSuccess: g, onError: v }),
      (t[11] = g),
      (t[12] = v),
      (t[13] = y))
    : (y = t[13]);
  let b = y,
    x = f?.hosts,
    S;
  t[14] === m
    ? (S = t[15])
    : ((S = m ? (0, J.jsx)(_, { ...q.cookiesLoadError }) : null),
      (t[14] = m),
      (t[15] = S));
  let ee = o != null,
    C;
  t[16] === h ? (C = t[17]) : ((C = () => void h()), (t[16] = h), (t[17] = C));
  let te;
  return (
    t[18] !== o ||
    t[19] !== b ||
    t[20] !== p ||
    t[21] !== n ||
    t[22] !== C ||
    t[23] !== x ||
    t[24] !== S ||
    t[25] !== ee
      ? ((te = (0, J.jsx)(
          ot,
          {
            hosts: x,
            isPending: p,
            loadError: S,
            canDelete: ee,
            onBack: n,
            onRetry: C,
            deleteMutationOptions: b,
          },
          o,
        )),
        (t[18] = o),
        (t[19] = b),
        (t[20] = p),
        (t[21] = n),
        (t[22] = C),
        (t[23] = x),
        (t[24] = S),
        (t[25] = ee),
        (t[26] = te))
      : (te = t[26]),
    te
  );
}
async function it(e) {
  e === `all`
    ? await i.safeDelete(`/agent/browser_context`)
    : await i.safeDelete(`/flora/browser/cookies/{hostname}`, {
        parameters: {
          path: { hostname: e.hostname },
          query: { include_subdomains: e.includeSubdomains },
        },
      });
}
function at() {
  return i.safeGet(`/flora/browser/cookies`);
}
function ot(e) {
  let t = (0, lt.c)(56),
    {
      hosts: n,
      isPending: r,
      loadError: i,
      canDelete: a,
      title: o,
      subtitle: s,
      description: c,
      onBack: l,
      onRetry: u,
      deleteMutationOptions: d,
      renderConfirmationTitle: f,
      confirmationDescription: p,
      deletionError: m,
    } = e,
    [v, b] = (0, dt.useState)(null),
    x = ee(d),
    S;
  t[0] === x
    ? (S = t[1])
    : ((S = function (e) {
        (x.reset(), b(e));
      }),
      (t[0] = x),
      (t[1] = S));
  let C = S,
    w;
  if (r) {
    let e;
    (t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, J.jsx)(He, {})), (t[2] = e))
      : (e = t[2]),
      (w = e));
  } else if (i != null) {
    let e;
    t[3] === i
      ? (e = t[4])
      : ((e = (0, J.jsx)(`span`, { role: `alert`, children: i })),
        (t[3] = i),
        (t[4] = e));
    let n;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, J.jsx)(_, { ...q.retry })), (t[5] = n))
      : (n = t[5]);
    let r;
    t[6] === u
      ? (r = t[7])
      : ((r = (0, J.jsx)(h, {
          color: `secondary`,
          size: `toolbar`,
          onClick: u,
          children: n,
        })),
        (t[6] = u),
        (t[7] = r));
    let a;
    (t[8] !== e || t[9] !== r
      ? ((a = (0, J.jsx)(y, { label: e, control: r })),
        (t[8] = e),
        (t[9] = r),
        (t[10] = a))
      : (a = t[10]),
      (w = a));
  } else if (n?.length === 0) {
    let e;
    (t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, J.jsx)(Ee, {
          align: `start`,
          layout: `settings-row`,
          children: (0, J.jsx)(_, {
            id: `settings.chatGpt.cloudBrowser.cookies.empty`,
            defaultMessage: `No cookies saved`,
            description: `No cloud browser cookies are saved`,
          }),
        })),
        (t[11] = e))
      : (e = t[11]),
      (w = e));
  } else {
    let e;
    t[12] === n
      ? (e = t[13])
      : ((e = Object.entries((0, ut.default)(n, `registrable_domain`))),
        (t[12] = n),
        (t[13] = e));
    let r;
    (t[14] !== a || t[15] !== x.isPending || t[16] !== C || t[17] !== e
      ? ((r = (0, J.jsx)(te, {
          children: e.map((e) => {
            let [t, n] = e;
            return (0, J.jsx)(
              st,
              { domain: t, hosts: n, pending: !a || x.isPending, onDelete: C },
              t,
            );
          }),
        })),
        (t[14] = a),
        (t[15] = x.isPending),
        (t[16] = C),
        (t[17] = e),
        (t[18] = r))
      : (r = t[18]),
      (w = r));
  }
  let T, ne;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, J.jsx)(g, {})),
      (ne = (0, J.jsx)(_, { ...q.cookiesBack })),
      (t[19] = T),
      (t[20] = ne))
    : ((T = t[19]), (ne = t[20]));
  let E;
  t[21] === l
    ? (E = t[22])
    : ((E = (0, J.jsxs)(h, {
        color: `ghost`,
        size: `toolbar`,
        onClick: l,
        children: [T, ne],
      })),
      (t[21] = l),
      (t[22] = E));
  let D;
  t[23] === o
    ? (D = t[24])
    : ((D =
        o ??
        (0, J.jsx)(_, {
          id: `settings.chatGpt.cloudBrowser.cookies`,
          defaultMessage: `Cookies`,
          description: `Title of cloud browser cookie management`,
        })),
      (t[23] = o),
      (t[24] = D));
  let O;
  t[25] === o
    ? (O = t[26])
    : ((O =
        o ??
        (0, J.jsx)(_, {
          id: `settings.chatGpt.cloudBrowser.cookies`,
          defaultMessage: `Cookies`,
          description: `Cloud browser cookies`,
        })),
      (t[25] = o),
      (t[26] = O));
  let k;
  t[27] === c
    ? (k = t[28])
    : ((k =
        c ??
        (0, J.jsx)(_, {
          id: `settings.chatGpt.cloudBrowser.cookies.clearDescription`,
          defaultMessage: `Remove cookies saved by the cloud browser`,
          description: `Description of deleting all cookies in the cloud browser`,
        })),
      (t[27] = c),
      (t[28] = k));
  let A = !a || x.isPending,
    j;
  t[29] === C ? (j = t[30]) : ((j = () => C(`all`)), (t[29] = C), (t[30] = j));
  let M;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, J.jsx)(_, {
        id: `settings.chatGpt.cloudBrowser.cookies.clearAll`,
        defaultMessage: `Clear all`,
        description: `Open confirmation to delete all cloud browser cookies`,
      })),
      (t[31] = M))
    : (M = t[31]);
  let N;
  t[32] !== A || t[33] !== j
    ? ((N = (0, J.jsx)(h, {
        color: `danger`,
        size: `toolbar`,
        disabled: A,
        onClick: j,
        children: M,
      })),
      (t[32] = A),
      (t[33] = j),
      (t[34] = N))
    : (N = t[34]);
  let P;
  t[35] !== N || t[36] !== O || t[37] !== k
    ? ((P = (0, J.jsx)(K, {
        children: (0, J.jsx)(K.Content, {
          children: (0, J.jsx)(te, {
            children: (0, J.jsx)(y, { label: O, description: k, control: N }),
          }),
        }),
      })),
      (t[35] = N),
      (t[36] = O),
      (t[37] = k),
      (t[38] = P))
    : (P = t[38]);
  let re;
  t[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((re = (0, J.jsx)(K.Header, {
        title: (0, J.jsx)(_, {
          id: `settings.chatGpt.cloudBrowser.sites`,
          defaultMessage: `Sites`,
          description: `Websites with saved cloud browser cookies`,
        }),
      })),
      (t[39] = re))
    : (re = t[39]);
  let F;
  t[40] === w
    ? (F = t[41])
    : ((F = (0, J.jsxs)(K, {
        children: [re, (0, J.jsx)(K.Content, { children: w })],
      })),
      (t[40] = w),
      (t[41] = F));
  let I;
  t[42] !== a ||
  t[43] !== p ||
  t[44] !== x ||
  t[45] !== v ||
  t[46] !== m ||
  t[47] !== f
    ? ((I =
        v != null &&
        (0, J.jsx)(Ye, {
          pending: x.isPending,
          disabled: !a,
          onClose: () => b(null),
          onConfirm: () => x.mutate(v, { onSuccess: () => b(null) }),
          error: x.isError ? m : null,
          title:
            f?.(v) ??
            (v === `all`
              ? (0, J.jsx)(_, { ...q.cookiesClearTitle })
              : (0, J.jsx)(_, {
                  ...q.cookiesDeleteTitle,
                  values: { hostname: v.hostname },
                })),
          description:
            p ??
            (v === `all`
              ? (0, J.jsx)(_, { ...q.cookiesDeleteDescription })
              : (0, J.jsx)(_, { ...q.cookiesDeleteSiteDescription })),
        })),
      (t[42] = a),
      (t[43] = p),
      (t[44] = x),
      (t[45] = v),
      (t[46] = m),
      (t[47] = f),
      (t[48] = I))
    : (I = t[48]);
  let L;
  return (
    t[49] !== s ||
    t[50] !== P ||
    t[51] !== F ||
    t[52] !== I ||
    t[53] !== E ||
    t[54] !== D
      ? ((L = (0, J.jsxs)(Fe, {
          backSlot: E,
          title: D,
          subtitle: s,
          children: [P, F, I],
        })),
        (t[49] = s),
        (t[50] = P),
        (t[51] = F),
        (t[52] = I),
        (t[53] = E),
        (t[54] = D),
        (t[55] = L))
      : (L = t[55]),
    L
  );
}
function st(e) {
  let t = (0, lt.c)(22),
    { domain: n, hosts: r, pending: i, onDelete: a } = e,
    o = w(),
    [s, c] = (0, dt.useState)(!1),
    l = (0, dt.useId)(),
    u = r.length > 1 || r[0]?.hostname !== n,
    d;
  t[0] !== u ||
  t[1] !== l ||
  t[2] !== n ||
  t[3] !== s ||
  t[4] !== o ||
  t[5] !== a ||
  t[6] !== i
    ? ((d = function (e, t, r) {
        let d = r
          ? o.formatMessage(
              {
                id: `settings.chatGpt.cloudBrowser.cookies.deleteSite`,
                defaultMessage: `Delete cookies for {site}`,
                description: `Delete cookies for the named website and its subdomains`,
              },
              { site: e },
            )
          : o.formatMessage(
              {
                id: `settings.chatGpt.cloudBrowser.cookies.deleteHost`,
                defaultMessage: `Delete cookies for {hostname} only`,
                description: `Delete cookies for one hostname, preserving sibling and child subdomains`,
              },
              { hostname: e },
            );
        return (0, J.jsx)(
          y,
          {
            variant: r ? `default` : `nested`,
            icon: (0, J.jsx)(ke, { className: `size-4`, href: `https://${e}` }),
            label: e,
            description: (0, J.jsx)(_, {
              id: `settings.chatGpt.cloudBrowser.cookiesCount`,
              defaultMessage: `{count, plural, one {# cookie} other {# cookies}}`,
              description: `Number of cookies saved for a website`,
              values: { count: t },
            }),
            control: (0, J.jsxs)(J.Fragment, {
              children: [
                r &&
                  u &&
                  (0, J.jsx)(h, {
                    color: `ghost`,
                    size: `toolbar`,
                    "aria-label": o.formatMessage(
                      {
                        id: `settings.chatGpt.cloudBrowser.cookies.toggleHosts`,
                        defaultMessage: `Hosts for {site}`,
                        description: `Expand or collapse the individual cookie hosts for a website`,
                      },
                      { site: n },
                    ),
                    "aria-controls": l,
                    "aria-expanded": s,
                    onClick: () => c(!s),
                    children: s ? (0, J.jsx)(se, {}) : (0, J.jsx)(ae, {}),
                  }),
                (0, J.jsx)(A, {
                  cloneCustomTrigger: !0,
                  tooltipContent: d,
                  children: (0, J.jsx)(h, {
                    color: `ghost`,
                    size: `toolbar`,
                    disabled: i,
                    onClick: () => a({ hostname: e, includeSubdomains: r }),
                    "aria-label": d,
                    children: (0, J.jsx)(me, {}),
                  }),
                }),
              ],
            }),
          },
          e,
        );
      }),
      (t[0] = u),
      (t[1] = l),
      (t[2] = n),
      (t[3] = s),
      (t[4] = o),
      (t[5] = a),
      (t[6] = i),
      (t[7] = d))
    : (d = t[7]);
  let f = d,
    p = u && s,
    m;
  if (t[8] !== r || t[9] !== f) {
    let e;
    (t[11] === f
      ? (e = t[12])
      : ((e = (e) => f(e.hostname, e.cookie_count, !1)),
        (t[11] = f),
        (t[12] = e)),
      (m = r.map(e)),
      (t[8] = r),
      (t[9] = f),
      (t[10] = m));
  } else m = t[10];
  let g;
  t[13] !== n || t[14] !== r || t[15] !== f
    ? ((g = f(n, r.reduce(ct, 0), !0)),
      (t[13] = n),
      (t[14] = r),
      (t[15] = f),
      (t[16] = g))
    : (g = t[16]);
  let v;
  return (
    t[17] !== l || t[18] !== p || t[19] !== m || t[20] !== g
      ? ((v = (0, J.jsx)(qe, {
          contentId: l,
          expanded: p,
          content: m,
          children: g,
        })),
        (t[17] = l),
        (t[18] = p),
        (t[19] = m),
        (t[20] = g),
        (t[21] = v))
      : (v = t[21]),
    v
  );
}
function ct(e, t) {
  return e + t.cookie_count;
}
var lt, ut, dt, J;
function ft() {
  return (ft = e(() => {
    ((lt = G()),
      P(),
      xe(),
      U(),
      (ut = t(Ge(), 1)),
      H(),
      (dt = R()),
      b(),
      fe(),
      d(),
      x(),
      we(),
      Ie(),
      Me(),
      T(),
      C(),
      p(),
      Ue(),
      Pe(),
      Re(),
      s(),
      Ke(),
      o(),
      u(),
      Je(),
      nt(),
      (J = V()));
  }))();
}
function pt(e, t, n) {
  function r() {
    if (e.get(le) !== t || e.get(ie) !== n)
      throw new DOMException(`Account changed`, `AbortError`);
  }
  return {
    queryKey: [`orbit-cloud-browser-cookies`, t, n],
    enabled: t != null && n != null,
    queryFn: async ({ signal: e }) => {
      if (t == null || n == null)
        throw new DOMException(`Account unavailable`, `AbortError`);
      let a = await i.safeGet(`/flora/browser/cookies`, {
        parameters: { query: { surface: `Orbit` } },
        additionalHeaders: { "ChatGPT-Account-Id": t },
        expectedIdentity: { accountId: t, userId: n },
        expectedErrorStatuses: [403, 404, 409],
        assertRequestCurrent: r,
        signal: e,
        retry: !1,
      });
      if ((e.throwIfAborted(), r(), a.target == null))
        throw Error(`Cookie target missing`);
      return a;
    },
    staleTime: 0,
    gcTime: 0,
    retry: !1,
  };
}
function mt() {
  return (mt = e(() => {
    (fe(), d());
  }))();
}
function ht(e) {
  let t = (0, _t.c)(63),
    { onBack: n } = e,
    r = de(c),
    a = F(),
    o = Te(le),
    s = Te(ie),
    l = o != null && s != null,
    u;
  t[0] !== o || t[1] !== s
    ? ((u = [`orbit-cloud-browser-cookies`, o, s]),
      (t[0] = o),
      (t[1] = s),
      (t[2] = u))
    : (u = t[2]);
  let d = u,
    f;
  t[3] !== o || t[4] !== r || t[5] !== s
    ? ((f = function () {
        if (r.get(le) !== o || r.get(ie) !== s)
          throw new DOMException(`Account changed`, `AbortError`);
      }),
      (t[3] = o),
      (t[4] = r),
      (t[5] = s),
      (t[6] = f))
    : (f = t[6]);
  let p = f,
    m;
  t[7] !== o || t[8] !== r || t[9] !== s
    ? ((m = pt(r, o, s)), (t[7] = o), (t[8] = r), (t[9] = s), (t[10] = m))
    : (m = t[10]);
  let {
      data: v,
      error: b,
      isPending: x,
      isError: S,
      isFetching: ee,
      refetch: C,
    } = oe(m),
    w = l && !S ? v?.target : void 0;
  if (
    l &&
    b instanceof W &&
    b.status === 404 &&
    b.errorCode === `orbit_cookie_target_unavailable`
  ) {
    let e, r;
    t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(g, {})),
        (r = (0, Y.jsx)(_, { ...q.cookiesBack })),
        (t[11] = e),
        (t[12] = r))
      : ((e = t[11]), (r = t[12]));
    let i;
    t[13] === n
      ? (i = t[14])
      : ((i = (0, Y.jsxs)(h, {
          color: `ghost`,
          size: `toolbar`,
          onClick: n,
          children: [e, r],
        })),
        (t[13] = n),
        (t[14] = i));
    let a;
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, Y.jsx)(_, { ...Xe.title })), (t[15] = a))
      : (a = t[15]);
    let o, s;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((o = (0, Y.jsx)(_, {
          id: `settings.cloudComputer.orbitCookies.unavailable`,
          defaultMessage: `No dot found`,
          description: `Empty state in dot cookie settings when there is no available primary dot`,
        })),
        (s = (0, Y.jsx)(_, {
          id: `settings.cloudComputer.orbitCookies.unavailableDescription`,
          defaultMessage: `Your dot's cookies will appear here when a dot is available`,
          description: `Explanation in dot cookie settings when no primary dot is available; a dot is the user's personal agent`,
        })),
        (t[16] = o),
        (t[17] = s))
      : ((o = t[16]), (s = t[17]));
    let c;
    t[18] === C
      ? (c = t[19])
      : ((c = () => void C()), (t[18] = C), (t[19] = c));
    let l;
    t[20] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((l = (0, Y.jsx)(_, {
          id: `settings.cloudComputer.orbitCookies.refresh`,
          defaultMessage: `Refresh`,
          description: `Button to check again for an available dot and its saved website cookies`,
        })),
        (t[20] = l))
      : (l = t[20]);
    let u;
    t[21] !== ee || t[22] !== c
      ? ((u = (0, Y.jsx)(K, {
          children: (0, Y.jsx)(K.Content, {
            children: (0, Y.jsx)(te, {
              children: (0, Y.jsx)(y, {
                label: o,
                description: s,
                control: (0, Y.jsx)(h, {
                  color: `secondary`,
                  size: `toolbar`,
                  disabled: ee,
                  onClick: c,
                  children: l,
                }),
              }),
            }),
          }),
        })),
        (t[21] = ee),
        (t[22] = c),
        (t[23] = u))
      : (u = t[23]);
    let d;
    return (
      t[24] !== u || t[25] !== i
        ? ((d = (0, Y.jsx)(Fe, { backSlot: i, title: a, children: u })),
          (t[24] = u),
          (t[25] = i),
          (t[26] = d))
        : (d = t[26]),
      d
    );
  }
  let T;
  t[27] !== o ||
  t[28] !== w?.primary_generation ||
  t[29] !== w?.workspace_id ||
  t[30] !== s
    ? ((T = JSON.stringify([o, s, w?.workspace_id, w?.primary_generation])),
      (t[27] = o),
      (t[28] = w?.primary_generation),
      (t[29] = w?.workspace_id),
      (t[30] = s),
      (t[31] = T))
    : (T = t[31]);
  let ne = w == null ? void 0 : v?.hosts,
    E;
  t[32] === S
    ? (E = t[33])
    : ((E = S
        ? (0, Y.jsx)(_, {
            id: `restricted.cloudComputer.orbitCookies.loadError.dot`,
            defaultMessage: `Your dot's cookies couldn't be loaded`,
            description: `Error loading saved website cookies for the user's dot; the user can retry`,
          })
        : null),
      (t[32] = S),
      (t[33] = E));
  let D = w != null,
    O,
    k,
    A;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, Y.jsx)(_, { ...Xe.title })),
      (A = (0, Y.jsx)(_, { ...Xe.description })),
      (O = (0, Y.jsx)(_, {
        id: `restricted.cloudComputer.orbitCookies.clearDescription.dot`,
        defaultMessage: `Remove cookies saved by your dot`,
        description: `Description of Clear all in the cookie manager for the user's dot`,
      })),
      (t[34] = O),
      (t[35] = k),
      (t[36] = A))
    : ((O = t[34]), (k = t[35]), (A = t[36]));
  let j;
  t[37] === C ? (j = t[38]) : ((j = () => void C()), (t[37] = C), (t[38] = j));
  let M;
  t[39] !== o ||
  t[40] !== p ||
  t[41] !== a ||
  t[42] !== d ||
  t[43] !== w ||
  t[44] !== s
    ? ((M = async (e) => {
        if (
          (await a.cancelQueries({ queryKey: d }),
          p(),
          w == null || o == null || s == null)
        )
          throw new DOMException(`Cookie target unavailable`, `AbortError`);
        let t = {
          additionalHeaders: { "ChatGPT-Account-Id": o },
          expectedIdentity: { accountId: o, userId: s },
          expectedErrorStatuses: [403, 404, 409],
          assertRequestCurrent: p,
        };
        e === `all`
          ? await i.safeDelete(`/agent/browser_context`, {
              ...t,
              parameters: { query: { surface: `Orbit`, ...w } },
              retry: !1,
            })
          : await i.safeDelete(`/flora/browser/cookies/{hostname}`, {
              ...t,
              parameters: {
                path: { hostname: e.hostname },
                query: {
                  surface: `Orbit`,
                  ...w,
                  include_subdomains: e.includeSubdomains,
                },
              },
              retry: !1,
            });
      }),
      (t[39] = o),
      (t[40] = p),
      (t[41] = a),
      (t[42] = d),
      (t[43] = w),
      (t[44] = s),
      (t[45] = M))
    : (M = t[45]);
  let N;
  t[46] !== a || t[47] !== d
    ? ((N = () => a.invalidateQueries({ queryKey: d })),
      (t[46] = a),
      (t[47] = d),
      (t[48] = N))
    : (N = t[48]);
  let P;
  t[49] !== M || t[50] !== N
    ? ((P = { mutationFn: M, onSettled: N, retry: !1 }),
      (t[49] = M),
      (t[50] = N),
      (t[51] = P))
    : (P = t[51]);
  let re, I;
  t[52] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((re = (0, Y.jsx)(_, {
        id: `restricted.cloudComputer.orbitCookies.deleteWarning.dot`,
        defaultMessage: `Cookies saved by your dot will be permanently deleted. Your dot may need to sign in to affected websites again.`,
        description: `Warning in the dot's cookie deletion dialog for one host, a site, or all saved cookies; affected websites may require signing in again`,
      })),
      (I = (0, Y.jsx)(_, {
        id: `restricted.cloudComputer.orbitCookies.deleteError.dot`,
        defaultMessage: `Your dot's cookies couldn't be deleted. Try again.`,
        description: `Retryable error in the cookie manager for the user's dot`,
      })),
      (t[52] = re),
      (t[53] = I))
    : ((re = t[52]), (I = t[53]));
  let L;
  return (
    t[54] !== x ||
    t[55] !== n ||
    t[56] !== j ||
    t[57] !== P ||
    t[58] !== T ||
    t[59] !== ne ||
    t[60] !== E ||
    t[61] !== D
      ? ((L = (0, Y.jsx)(
          ot,
          {
            hosts: ne,
            isPending: x,
            loadError: E,
            canDelete: D,
            title: k,
            subtitle: A,
            description: O,
            onBack: n,
            onRetry: j,
            deleteMutationOptions: P,
            renderConfirmationTitle: gt,
            confirmationDescription: re,
            deletionError: I,
          },
          T,
        )),
        (t[54] = x),
        (t[55] = n),
        (t[56] = j),
        (t[57] = P),
        (t[58] = T),
        (t[59] = ne),
        (t[60] = E),
        (t[61] = D),
        (t[62] = L))
      : (L = t[62]),
    L
  );
}
function gt(e) {
  return e === `all`
    ? (0, Y.jsx)(_, {
        id: `restricted.cloudComputer.orbitCookies.clearTitle.dot`,
        defaultMessage: `Clear all of your dot's cookies?`,
        description: `Confirmation title for permanently deleting all saved website cookies for the user's dot`,
      })
    : (0, Y.jsx)(_, {
        id: `restricted.cloudComputer.orbitCookies.deleteTitle.dot`,
        defaultMessage: `Delete your dot's cookies for {hostname}?`,
        description: `Confirmation title for deleting the dot's cookies for a website; hostname is the selected website or individual host`,
        values: { hostname: e.hostname },
      });
}
var _t, Y;
function vt() {
  return (vt = e(() => {
    ((_t = G()),
      xe(),
      U(),
      H(),
      b(),
      fe(),
      d(),
      x(),
      we(),
      p(),
      Ue(),
      ft(),
      nt(),
      Pe(),
      s(),
      o(),
      ue(),
      Ze(),
      mt(),
      (Y = V()));
  }))();
}
function yt(e) {
  let t = (0, bt.c)(28),
    n,
    r,
    i,
    a;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]))
    : (({ decision: r, disabled: i, onSelect: a, ...n } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a));
  let o;
  t[5] === r
    ? (o = t[6])
    : ((o =
        r === `allow`
          ? (0, xt.jsx)(_, {
              id: `settings.chatGpt.cloudComputer.site.allow`,
              defaultMessage: `Always allow`,
              description: `Website-specific permission in Cloud computer settings that allows browsing on this site without asking. Short option label.`,
            })
          : (0, xt.jsx)(_, {
              id: `settings.chatGpt.cloudComputer.site.block`,
              defaultMessage: `Always block`,
              description: `Website-specific permission in Cloud computer settings that prevents browsing on this site. Short option label.`,
            })),
      (t[5] = r),
      (t[6] = o));
  let s;
  t[7] !== n || t[8] !== i || t[9] !== o
    ? ((s = (0, xt.jsx)(Oe, { ...n, disabled: i, children: o })),
      (t[7] = n),
      (t[8] = i),
      (t[9] = o),
      (t[10] = s))
    : (s = t[10]);
  let c = r === `deny` ? S : void 0,
    l;
  t[11] === a ? (l = t[12]) : ((l = () => a(`deny`)), (t[11] = a), (t[12] = l));
  let u;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, xt.jsx)(_, {
        id: `settings.chatGpt.cloudComputer.site.block`,
        defaultMessage: `Always block`,
        description: `Website-specific permission in Cloud computer settings that prevents browsing on this site. Short option label.`,
      })),
      (t[13] = u))
    : (u = t[13]);
  let d;
  t[14] !== c || t[15] !== l
    ? ((d = (0, xt.jsx)(L.Item, { RightIcon: c, onSelect: l, children: u })),
      (t[14] = c),
      (t[15] = l),
      (t[16] = d))
    : (d = t[16]);
  let f;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, xt.jsx)(_, {
        id: `settings.chatGpt.cloudBrowser.site.allowWarning`,
        defaultMessage: `Elevated risk for your data`,
        description: `Warns that allowing this website without approval increases risk to the user's data`,
      })),
      (t[17] = f))
    : (f = t[17]);
  let p = r === `allow` ? S : void 0,
    m;
  t[18] === a
    ? (m = t[19])
    : ((m = () => a(`allow`)), (t[18] = a), (t[19] = m));
  let h;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, xt.jsx)(_, {
        id: `settings.chatGpt.cloudComputer.site.allow`,
        defaultMessage: `Always allow`,
        description: `Website-specific permission in Cloud computer settings that allows browsing on this site without asking. Short option label.`,
      })),
      (t[20] = h))
    : (h = t[20]);
  let g;
  t[21] !== p || t[22] !== m
    ? ((g = (0, xt.jsx)(L.Item, {
        subTextAllowWrap: !0,
        tone: `warning`,
        SubText: f,
        RightIcon: p,
        onSelect: m,
        children: h,
      })),
      (t[21] = p),
      (t[22] = m),
      (t[23] = g))
    : (g = t[23]);
  let v;
  return (
    t[24] !== g || t[25] !== s || t[26] !== d
      ? ((v = (0, xt.jsxs)(he, {
          align: `end`,
          triggerButton: s,
          children: [d, g],
        })),
        (t[24] = g),
        (t[25] = s),
        (t[26] = d),
        (t[27] = v))
      : (v = t[27]),
    v
  );
}
var bt, xt;
function St() {
  return (St = e(() => {
    ((bt = G()), b(), _e(), we(), De(), (xt = V()));
  }))();
}
function Ct(e) {
  let t = (0, Tt.c)(72),
    {
      open: n,
      trigger: r,
      pending: i,
      failed: a,
      onSubmit: o,
      onOpenChange: s,
    } = e,
    c = w(),
    [u, d] = (0, Et.useState)(``),
    [f, p] = (0, Et.useState)(`allow`),
    g = (0, Et.useId)(),
    v = (0, Et.useId)(),
    y = (0, Et.useId)(),
    b;
  t[0] === u ? (b = t[1]) : ((b = wt(u)), (t[0] = u), (t[1] = b));
  let x = b,
    S;
  t[2] !== x || t[3] !== u
    ? ((S = u.trim().length > 0 && x == null),
      (t[2] = x),
      (t[3] = u),
      (t[4] = S))
    : (S = t[4]);
  let ee = S,
    C;
  t[5] !== s || t[6] !== i
    ? ((C = (e) => {
        i || (d(``), p(`allow`), s(e));
      }),
      (t[5] = s),
      (t[6] = i),
      (t[7] = C))
    : (C = t[7]);
  let te = C,
    T = !i,
    E;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = { "aria-describedby": void 0 }), (t[8] = E))
    : (E = t[8]);
  let D;
  t[9] !== f || t[10] !== o || t[11] !== x || t[12] !== i
    ? ((D = (e) => {
        (e.preventDefault(),
          x != null && !i && o({ pattern: x.canonicalPattern, decision: f }));
      }),
      (t[9] = f),
      (t[10] = o),
      (t[11] = x),
      (t[12] = i),
      (t[13] = D))
    : (D = t[13]);
  let k;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, X.jsx)(m, {
        children: (0, X.jsx)(l, {
          title: (0, X.jsx)(B, {
            children: (0, X.jsx)(_, {
              id: `settings.chatGpt.cloudBrowser.addDialog.title`,
              defaultMessage: `Add website`,
              description: `Title of the dialog for adding a cloud browser website permission`,
            }),
          }),
        }),
      })),
      (t[14] = k))
    : (k = t[14]);
  let A;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, X.jsx)(_, {
        id: `settings.chatGpt.cloudBrowser.addDialog.site`,
        defaultMessage: `Site or pattern`,
        description: `Label for the website origin or wildcard pattern input`,
      })),
      (t[15] = A))
    : (A = t[15]);
  let j;
  t[16] === g
    ? (j = t[17])
    : ((j = (0, X.jsx)(`label`, {
        className: `text-sm font-medium text-default select-none`,
        htmlFor: g,
        children: A,
      })),
      (t[16] = g),
      (t[17] = j));
  let M;
  t[18] === c
    ? (M = t[19])
    : ((M = c.formatMessage({
        id: `settings.chatGpt.cloudBrowser.addDialog.placeholder`,
        defaultMessage: `https://example.com`,
        description: `Example website address in the cloud browser site-permission input. Do not translate the address.`,
      })),
      (t[18] = c),
      (t[19] = M));
  let N = ee ? v : void 0,
    P;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (e) => d(e.currentTarget.value)), (t[20] = P))
    : (P = t[20]);
  let F;
  t[21] !== g ||
  t[22] !== ee ||
  t[23] !== i ||
  t[24] !== u ||
  t[25] !== M ||
  t[26] !== N
    ? ((F = (0, X.jsx)(Ve, {
        id: g,
        autoFocus: !0,
        autoCapitalize: `off`,
        autoComplete: `off`,
        spellCheck: !1,
        inputMode: `url`,
        maxLength: 4096,
        required: !0,
        disabled: i,
        value: u,
        placeholder: M,
        "aria-invalid": ee,
        "aria-describedby": N,
        onChange: P,
      })),
      (t[21] = g),
      (t[22] = ee),
      (t[23] = i),
      (t[24] = u),
      (t[25] = M),
      (t[26] = N),
      (t[27] = F))
    : (F = t[27]);
  let I;
  t[28] !== v || t[29] !== ee
    ? ((I =
        ee &&
        (0, X.jsx)(`span`, {
          id: v,
          className: `text-xs text-danger`,
          role: `alert`,
          children: (0, X.jsx)(_, {
            id: `settings.chatGpt.cloudBrowser.addDialog.invalid`,
            defaultMessage: `Enter a valid website address`,
            description: `Validation error below the cloud browser site-permission input when the address is invalid`,
          }),
        })),
      (t[28] = v),
      (t[29] = ee),
      (t[30] = I))
    : (I = t[30]);
  let L;
  t[31] !== F || t[32] !== I || t[33] !== j
    ? ((L = (0, X.jsx)(m, {
        spacing: `large`,
        children: (0, X.jsxs)(ve, { children: [j, F, I] }),
      })),
      (t[31] = F),
      (t[32] = I),
      (t[33] = j),
      (t[34] = L))
    : (L = t[34]);
  let R;
  t[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, X.jsx)(_, {
        id: `settings.chatGpt.cloudBrowser.addDialog.permission`,
        defaultMessage: `Browsing`,
        description: `Label for the allow-or-block permission selector`,
      })),
      (t[35] = R))
    : (R = t[35]);
  let ie;
  t[36] === y
    ? (ie = t[37])
    : ((ie = (0, X.jsx)(`span`, {
        id: y,
        className: `text-sm font-medium text-default select-none`,
        children: R,
      })),
      (t[36] = y),
      (t[37] = ie));
  let ae;
  t[38] !== f || t[39] !== i || t[40] !== y
    ? ((ae = (0, X.jsx)(yt, {
        "aria-labelledby": y,
        decision: f,
        disabled: i,
        onSelect: p,
      })),
      (t[38] = f),
      (t[39] = i),
      (t[40] = y),
      (t[41] = ae))
    : (ae = t[41]);
  let oe;
  t[42] !== ie || t[43] !== ae
    ? ((oe = (0, X.jsx)(m, {
        spacing: `large`,
        children: (0, X.jsxs)(ve, { children: [ie, ae] }),
      })),
      (t[42] = ie),
      (t[43] = ae),
      (t[44] = oe))
    : (oe = t[44]);
  let z;
  t[45] === a
    ? (z = t[46])
    : ((z =
        a &&
        (0, X.jsx)(m, {
          children: (0, X.jsx)(We, {
            type: `error`,
            variant: `callout`,
            role: `alert`,
            content: (0, X.jsx)(_, {
              id: `settings.chatGpt.cloudBrowser.addDialog.failed`,
              defaultMessage: `Cloud browser settings couldn't be updated`,
              description: `Retryable error after saving a cloud website permission fails`,
            }),
          }),
        })),
      (t[45] = a),
      (t[46] = z));
  let V;
  t[47] === te ? (V = t[48]) : ((V = () => te(!1)), (t[47] = te), (t[48] = V));
  let H;
  t[49] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, X.jsx)(_, {
        id: `settings.chatGpt.cloudBrowser.cancelAddSite`,
        defaultMessage: `Cancel`,
        description: `Close the add website dialog without saving`,
      })),
      (t[49] = H))
    : (H = t[49]);
  let U;
  t[50] !== i || t[51] !== V
    ? ((U = (0, X.jsx)(h, {
        type: `button`,
        color: `secondary`,
        disabled: i,
        onClick: V,
        children: H,
      })),
      (t[50] = i),
      (t[51] = V),
      (t[52] = U))
    : (U = t[52]);
  let se = x == null || i,
    ce;
  t[53] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ce = (0, X.jsx)(_, {
        id: `settings.chatGpt.cloudBrowser.addDialog.save`,
        defaultMessage: `Add website`,
        description: `Save the website and its browsing permission`,
      })),
      (t[53] = ce))
    : (ce = t[53]);
  let le;
  t[54] !== i || t[55] !== se
    ? ((le = (0, X.jsx)(h, {
        type: `submit`,
        color: `primary`,
        disabled: se,
        loading: i,
        children: ce,
      })),
      (t[54] = i),
      (t[55] = se),
      (t[56] = le))
    : (le = t[56]);
  let ue;
  t[57] !== U || t[58] !== le
    ? ((ue = (0, X.jsx)(m, {
        spacing: `large`,
        children: (0, X.jsxs)(O, { children: [U, le] }),
      })),
      (t[57] = U),
      (t[58] = le),
      (t[59] = ue))
    : (ue = t[59]);
  let W;
  t[60] !== L || t[61] !== oe || t[62] !== z || t[63] !== ue || t[64] !== D
    ? ((W = (0, X.jsxs)(ne, {
        as: `form`,
        onSubmit: D,
        children: [k, L, oe, z, ue],
      })),
      (t[60] = L),
      (t[61] = oe),
      (t[62] = z),
      (t[63] = ue),
      (t[64] = D),
      (t[65] = W))
    : (W = t[65]);
  let de;
  return (
    t[66] !== te || t[67] !== n || t[68] !== W || t[69] !== T || t[70] !== r
      ? ((de = (0, X.jsx)(re, {
          open: n,
          triggerContent: r,
          size: `compact`,
          showDialogClose: T,
          onOpenChange: te,
          contentProps: E,
          children: W,
        })),
        (t[66] = te),
        (t[67] = n),
        (t[68] = W),
        (t[69] = T),
        (t[70] = r),
        (t[71] = de))
      : (de = t[71]),
    de
  );
}
function wt(e) {
  let t = e.trim().replace(/\/$/, ``),
    n = t.includes(`://`) ? t : `https://${t}`;
  return n.length <= 4096 ? v(n) : null;
}
var Tt, Et, X;
function Dt() {
  return (Dt = e(() => {
    ((Tt = G()),
      z(),
      (Et = R()),
      b(),
      ze(),
      x(),
      be(),
      N(),
      je(),
      St(),
      (X = V()));
  }))();
}
function Ot() {
  let e = (0, jt.c)(37),
    t = de(c),
    n = w(),
    r = F(),
    i = Te(ge),
    a;
  e[0] === i
    ? (a = e[1])
    : ((a = [`chatgpt-cloud-browser-passkeys`, i]), (e[0] = i), (e[1] = a));
  let o = a,
    [s, l] = (0, Mt.useState)(null),
    u = i != null,
    d;
  e[2] !== o || e[3] !== u
    ? ((d = { queryKey: o, enabled: u, queryFn: At, staleTime: k.ONE_MINUTE }),
      (e[2] = o),
      (e[3] = u),
      (e[4] = d))
    : (d = e[4]);
  let { data: f, isPending: p, isError: m, refetch: g } = oe(d),
    v;
  e[5] !== r || e[6] !== o
    ? ((v = (e, t) => {
        (r.setQueryData(o, (e) =>
          e == null
            ? e
            : { passkeys: e.passkeys.filter((e) => e.credential_id !== t) },
        ),
          l(null),
          r.invalidateQueries({ queryKey: o }));
      }),
      (e[5] = r),
      (e[6] = o),
      (e[7] = v))
    : (v = e[7]);
  let b;
  e[8] !== n || e[9] !== t
    ? ((b = () =>
        t.get(M).danger(n.formatMessage(q.passkeysDeleteError), {
          errorAnalytics: {
            toastId: `settings.chatGpt.cloudBrowser.passkeys.deleteError`,
          },
        })),
      (e[8] = n),
      (e[9] = t),
      (e[10] = b))
    : (b = e[10]);
  let x;
  e[11] !== v || e[12] !== b
    ? ((x = { mutationFn: kt, onSuccess: v, onError: b }),
      (e[11] = v),
      (e[12] = b),
      (e[13] = x))
    : (x = e[13]);
  let S = ee(x),
    C;
  if (p) {
    let t;
    (e[14] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Z.jsx)(He, {})), (e[14] = t))
      : (t = e[14]),
      (C = t));
  } else if (m) {
    let t;
    e[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Z.jsx)(`span`, {
          role: `alert`,
          children: (0, Z.jsx)(_, { ...q.passkeysLoadError }),
        })),
        (e[15] = t))
      : (t = e[15]);
    let n;
    e[16] === g
      ? (n = e[17])
      : ((n = () => void g()), (e[16] = g), (e[17] = n));
    let r;
    e[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, Z.jsx)(_, { ...q.retry })), (e[18] = r))
      : (r = e[18]);
    let i;
    (e[19] === n
      ? (i = e[20])
      : ((i = (0, Z.jsx)(y, {
          label: t,
          control: (0, Z.jsx)(h, {
            color: `secondary`,
            size: `toolbar`,
            onClick: n,
            children: r,
          }),
        })),
        (e[19] = n),
        (e[20] = i)),
      (C = i));
  } else if (f?.passkeys.length === 0) {
    let t;
    (e[21] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Z.jsx)(Ee, {
          align: `start`,
          layout: `settings-row`,
          children: (0, Z.jsx)(_, {
            id: `settings.chatGpt.cloudBrowser.passkeys.empty`,
            defaultMessage: `No passkeys saved`,
            description: `There are no saved cloud browser passkeys`,
          }),
        })),
        (e[21] = t))
      : (t = e[21]),
      (C = t));
  } else {
    let t;
    e[22] !== f?.passkeys || e[23] !== S || e[24] !== n
      ? ((t = f?.passkeys.map((e) =>
          (0, Z.jsx)(
            y,
            {
              label: e.relying_party_id,
              description: e.user_display_name || e.user_name,
              control: (0, Z.jsx)(h, {
                color: `danger`,
                size: `toolbar`,
                disabled: S.isPending,
                onClick: () => l(e),
                "aria-label": n.formatMessage(
                  {
                    id: `settings.chatGpt.cloudBrowser.passkeys.deleteLabel`,
                    defaultMessage: `Delete passkey for {account} on {website}`,
                    description: `Delete the named account's cloud browser passkey on the named website`,
                  },
                  {
                    account: e.user_display_name || e.user_name,
                    website: e.relying_party_id,
                  },
                ),
                children: (0, Z.jsx)(_, {
                  id: `settings.chatGpt.cloudBrowser.passkeys.delete`,
                  defaultMessage: `Delete passkey`,
                  description: `Open confirmation before deleting a saved cloud browser passkey`,
                }),
              }),
            },
            e.credential_id,
          ),
        )),
        (e[22] = f?.passkeys),
        (e[23] = S),
        (e[24] = n),
        (e[25] = t))
      : (t = e[25]);
    let r;
    (e[26] === t
      ? (r = e[27])
      : ((r = (0, Z.jsx)(te, { children: t })), (e[26] = t), (e[27] = r)),
      (C = r));
  }
  let T;
  e[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, Z.jsx)(K.Header, {
        title: (0, Z.jsx)(_, {
          id: `settings.chatGpt.cloudBrowser.passkeys.title`,
          defaultMessage: `Passkeys`,
          description: `Section for website passkeys saved by the cloud browser`,
        }),
      })),
      (e[28] = T))
    : (T = e[28]);
  let ne;
  e[29] === C
    ? (ne = e[30])
    : ((ne = (0, Z.jsx)(K.Content, { children: C })),
      (e[29] = C),
      (e[30] = ne));
  let E;
  e[31] !== S || e[32] !== s
    ? ((E =
        s != null &&
        (0, Z.jsx)(Ye, {
          pending: S.isPending,
          onClose: () => l(null),
          onConfirm: () => S.mutate(s.credential_id),
          title: (0, Z.jsx)(_, { ...q.passkeysDeleteTitle }),
          description: (0, Z.jsx)(_, {
            ...q.passkeysDeleteDescription,
            values: {
              account: s.user_display_name || s.user_name,
              website: s.relying_party_id,
            },
          }),
        })),
      (e[31] = S),
      (e[32] = s),
      (e[33] = E))
    : (E = e[33]);
  let D;
  return (
    e[34] !== ne || e[35] !== E
      ? ((D = (0, Z.jsxs)(K, { children: [T, ne, E] })),
        (e[34] = ne),
        (e[35] = E),
        (e[36] = D))
      : (D = e[36]),
    D
  );
}
function kt(e) {
  return i.safeDelete(`/flora/browser/passkeys/{credential_id}`, {
    parameters: { path: { credential_id: e } },
  });
}
function At() {
  return i.safeGet(`/flora/browser/passkeys`);
}
var jt, Mt, Z;
function Nt() {
  return (Nt = e(() => {
    ((jt = G()),
      P(),
      xe(),
      U(),
      H(),
      (Mt = R()),
      b(),
      fe(),
      d(),
      x(),
      Ie(),
      T(),
      p(),
      Pe(),
      Re(),
      s(),
      o(),
      u(),
      Je(),
      nt(),
      (Z = V()));
  }))();
}
function Pt() {
  let e = (0, It.c)(88),
    t = Te(le),
    n = Te(ge),
    a = Te(ie),
    o = D(`2244853012`),
    s = pe(),
    c = ce(),
    u = new URLSearchParams(s.search),
    d = ye().safeParse(u.get(`onepassword_account_id`)).data,
    f = d != null && d !== t,
    p = u.get(`onepassword_result`) === `unconfirmed`,
    [g, v] = (0, Lt.useState)(!1),
    b;
  e[0] !== t || e[1] !== a
    ? ((b = [`password-manager-connection`, a, t]),
      (e[0] = t),
      (e[1] = a),
      (e[2] = b))
    : (b = e[2]);
  let x = t != null && a != null && !f,
    S;
  e[3] !== t || e[4] !== a
    ? ((S = (e) => {
        let { signal: n } = e;
        if (t == null || a == null)
          throw Error(`Missing authenticated identity`);
        return i.safeGet(`/password-managers/1password`, {
          expectedIdentity: { accountId: t, userId: a },
          additionalHeaders: { "ChatGPT-Account-ID": t },
          retry: !1,
          expectedErrorStatuses: [403, 404, 503],
          signal: n,
        });
      }),
      (e[3] = t),
      (e[4] = a),
      (e[5] = S))
    : (S = e[5]);
  let C;
  e[6] === p
    ? (C = e[7])
    : ((C = (e) => !p && e.state.data?.state === `connecting` && 1500),
      (e[6] = p),
      (e[7] = C));
  let w;
  e[8] !== b || e[9] !== x || e[10] !== S || e[11] !== C
    ? ((w = {
        queryKey: b,
        enabled: x,
        queryFn: S,
        staleTime: 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: `always`,
        refetchInterval: C,
      }),
      (e[8] = b),
      (e[9] = x),
      (e[10] = S),
      (e[11] = C),
      (e[12] = w))
    : (w = e[12]);
  let { data: T, isFetching: E, isError: O, refetch: k } = oe(w),
    A;
  e[13] !== t || e[14] !== a
    ? ((A = () => {
        if (t == null || a == null)
          throw Error(`Missing authenticated identity`);
        return i.safeDelete(`/password-managers/1password`, {
          expectedIdentity: { accountId: t, userId: a },
          additionalHeaders: { "ChatGPT-Account-ID": t },
          retry: `never`,
        });
      }),
      (e[13] = t),
      (e[14] = a),
      (e[15] = A))
    : (A = e[15]);
  let j;
  e[16] === k ? (j = e[17]) : ((j = () => k()), (e[16] = k), (e[17] = j));
  let M;
  e[18] !== A || e[19] !== j
    ? ((M = { mutationFn: A, onSettled: j }),
      (e[18] = A),
      (e[19] = j),
      (e[20] = M))
    : (M = e[20]);
  let N = ee(M),
    P;
  e[21] !== t || e[22] !== n || e[23] !== a
    ? ((P = (e) => {
        if (t == null || n == null || a == null || e === null)
          throw (e?.close(), Error(`Unable to start 1Password enrollment`));
        return Ft(t, n, a, e);
      }),
      (e[21] = t),
      (e[22] = n),
      (e[23] = a),
      (e[24] = P))
    : (P = e[24]);
  let F;
  e[25] === v ? (F = e[26]) : ((F = () => v(!1)), (e[25] = v), (e[26] = F));
  let I;
  e[27] === k ? (I = e[28]) : ((I = () => k()), (e[27] = k), (e[28] = I));
  let L;
  e[29] !== I || e[30] !== P || e[31] !== F
    ? ((L = { mutationFn: P, onSuccess: F, onSettled: I }),
      (e[29] = I),
      (e[30] = P),
      (e[31] = F),
      (e[32] = L))
    : (L = e[32]);
  let R = ee(L),
    ae = o && !f && T?.available && T.enrollment_url != null && n != null;
  if (
    !f &&
    (d != null || p) &&
    ((T?.state === `connected` && !E && !O) || N.isSuccess)
  )
    return (
      u.delete(`onepassword_account_id`),
      u.delete(`onepassword_result`),
      (0, Q.jsx)(r, {
        to: { pathname: s.pathname, search: u.toString(), hash: s.hash },
        replace: !0,
      })
    );
  if (!o && !f && (T == null || T.state === `disconnected`)) return null;
  let z;
  if (f) {
    let t;
    (e[33] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Q.jsx)(_, {
          id: `settings.chatGpt.cloudBrowser.credentials.workspaceMismatch`,
          defaultMessage: `Switch back to the workspace where you started connecting 1Password`,
          description: `Message in Cloud Browser Credential Manager after returning from 1Password consent when the active ChatGPT workspace differs from the workspace that started the connection. Connection status and actions are hidden until the user manually switches back. Multiline body text with no placeholders.`,
        })),
        (e[33] = t))
      : (t = e[33]),
      (z = t));
  } else if (O || N.isError || R.isError) {
    let t;
    (e[34] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Q.jsx)(_, {
          id: `settings.chatGpt.cloudBrowser.credentials.error`,
          defaultMessage: `We couldn’t confirm your connection. Refresh to try again`,
          description: `Credential Manager error when connection status or disconnect could not be confirmed; it does not claim the operation failed`,
        })),
        (e[34] = t))
      : (t = e[34]),
      (z = t));
  } else if (T == null) {
    let t;
    (e[35] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Q.jsx)(_, {
          id: `settings.chatGpt.cloudBrowser.credentials.loading`,
          defaultMessage: `Checking connection…`,
          description: `Credential Manager loading state before the backend has returned connection status`,
        })),
        (e[35] = t))
      : (t = e[35]),
      (z = t));
  } else if (T.state === `connected`) {
    let t;
    (e[36] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Q.jsx)(_, {
          id: `settings.chatGpt.cloudBrowser.credentials.connected`,
          defaultMessage: `Connected`,
          description: `Credential Manager state after the backend confirms a persisted 1Password connection`,
        })),
        (e[36] = t))
      : (t = e[36]),
      (z = t));
  } else if (p) {
    let t;
    (e[37] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Q.jsx)(_, {
          id: `settings.chatGpt.cloudBrowser.credentials.callbackUnconfirmed`,
          defaultMessage: `We couldn’t confirm your connection. Connect again to retry`,
          description: `Message in Cloud Browser Credential Manager after the 1Password callback could not be validated or completed and the backend has not confirmed a connection. It asks the user to start a new connection attempt. Multiline body text with no placeholders.`,
        })),
        (e[37] = t))
      : (t = e[37]),
      (z = t));
  } else if (T.state === `connecting`) {
    let t;
    (e[38] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Q.jsx)(_, {
          id: `settings.chatGpt.cloudBrowser.credentials.connecting`,
          defaultMessage: `Connecting… Complete authorization in your browser`,
          description: `Credential Manager status while 1Password enrollment is still pending; closing the browser does not complete enrollment`,
        })),
        (e[38] = t))
      : (t = e[38]),
      (z = t));
  } else if (T.state === `failed` || T.state === `reconnect_required`) {
    let t;
    (e[39] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Q.jsx)(_, {
          id: `settings.chatGpt.cloudBrowser.credentials.reconnect`,
          defaultMessage: `Connection needs attention. Connect again to retry`,
          description: `Credential Manager status after enrollment fails or authorization must be renewed`,
        })),
        (e[39] = t))
      : (t = e[39]),
      (z = t));
  } else {
    let t;
    (e[40] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Q.jsx)(_, {
          id: `settings.chatGpt.cloudBrowser.credentials.disconnected`,
          defaultMessage: `Not connected`,
          description: `Credential Manager state when no persisted 1Password connection exists`,
        })),
        (e[40] = t))
      : (t = e[40]),
      (z = t));
  }
  let V;
  e[41] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, Q.jsx)(K.Header, {
        title: (0, Q.jsx)(_, {
          id: `settings.chatGpt.cloudBrowser.credentials.title`,
          defaultMessage: `Credential Manager`,
          description: `Heading in Cloud Browser settings for connecting and managing password managers for the current account`,
        }),
      })),
      (e[41] = V))
    : (V = e[41]);
  let H;
  e[42] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, Q.jsx)(_, {
        id: `settings.chatGpt.cloudBrowser.credentials.provider`,
        defaultMessage: `1Password`,
        description: `Product name of the supported password manager in Cloud Browser Credential Manager and its chooser. Keep the brand name 1Password unchanged.`,
      })),
      (e[42] = H))
    : (H = e[42]);
  let U;
  e[43] !== R || e[44] !== N || e[45] !== E || e[46] !== k || e[47] !== f
    ? ((U = f
        ? void 0
        : (0, Q.jsx)(h, {
            color: `secondary`,
            size: `toolbar`,
            disabled: E || N.isPending || R.isPending,
            onClick: () => {
              (N.reset(), R.reset(), k());
            },
            children: (0, Q.jsx)(_, {
              id: `settings.chatGpt.cloudBrowser.credentials.refresh`,
              defaultMessage: `Refresh`,
              description: `Credential Manager button that fetches authoritative password-manager connection status`,
            }),
          })),
      (e[43] = R),
      (e[44] = N),
      (e[45] = E),
      (e[46] = k),
      (e[47] = f),
      (e[48] = U))
    : (U = e[48]);
  let se;
  e[49] !== z || e[50] !== U
    ? ((se = (0, Q.jsx)(y, { label: H, description: z, control: U })),
      (e[49] = z),
      (e[50] = U),
      (e[51] = se))
    : (se = e[51]);
  let ue;
  e[52] !== ae ||
  e[53] !== R ||
  e[54] !== T?.state ||
  e[55] !== N ||
  e[56] !== E ||
  e[57] !== v
    ? ((ue =
        ae && T?.state !== `connected`
          ? (0, Q.jsx)(y, {
              label: (0, Q.jsx)(_, {
                id: `settings.chatGpt.cloudBrowser.credentials.connectDescription`,
                defaultMessage: `Connect your password manager to Cloud Vault`,
                description: `Credential Manager explanation for the account enrollment action`,
              }),
              control: (0, Q.jsx)(h, {
                color: `secondary`,
                size: `toolbar`,
                disabled: E || N.isPending || R.isPending,
                onClick: () => {
                  (R.reset(), v(!0));
                },
                children: (0, Q.jsx)(_, {
                  id: `settings.chatGpt.cloudBrowser.credentials.connect`,
                  defaultMessage: `Connect Password Manager`,
                  description: `Credential Manager button opening a chooser of supported password managers`,
                }),
              }),
            })
          : null),
      (e[52] = ae),
      (e[53] = R),
      (e[54] = T?.state),
      (e[55] = N),
      (e[56] = E),
      (e[57] = v),
      (e[58] = ue))
    : (ue = e[58]);
  let W;
  e[59] !== R.isPending || e[60] !== T || e[61] !== N || e[62] !== f
    ? ((W =
        !f && T != null && T.state !== `disconnected`
          ? (0, Q.jsx)(y, {
              label: (0, Q.jsx)(_, {
                id: `settings.chatGpt.cloudBrowser.credentials.disconnectDescription`,
                defaultMessage: `Remove this connection from Cloud Vault`,
                description: `Credential Manager action that deletes the locally stored password-manager authorization; it does not sign out of websites`,
              }),
              control: (0, Q.jsx)(h, {
                color: `secondary`,
                size: `toolbar`,
                disabled: N.isPending || R.isPending,
                onClick: () => N.mutate(),
                children: (0, Q.jsx)(_, {
                  id: `settings.chatGpt.cloudBrowser.credentials.disconnect`,
                  defaultMessage: `Disconnect`,
                  description: `Credential Manager button removing the 1Password connection, also available while enrollment is disabled`,
                }),
              }),
            })
          : null),
      (e[59] = R.isPending),
      (e[60] = T),
      (e[61] = N),
      (e[62] = f),
      (e[63] = W))
    : (W = e[63]);
  let de;
  e[64] !== se || e[65] !== ue || e[66] !== W
    ? ((de = (0, Q.jsx)(K.Content, {
        children: (0, Q.jsxs)(te, { children: [se, ue, W] }),
      })),
      (e[64] = se),
      (e[65] = ue),
      (e[66] = W),
      (e[67] = de))
    : (de = e[67]);
  let fe;
  e[68] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((fe = { "aria-describedby": void 0 }), (e[68] = fe))
    : (fe = e[68]);
  let me;
  e[69] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((me = (0, Q.jsx)(l, {
        title: (0, Q.jsx)(B, {
          children: (0, Q.jsx)(_, {
            id: `settings.chatGpt.cloudBrowser.credentials.choose`,
            defaultMessage: `Choose a password manager`,
            description: `Title of the Credential Manager connection chooser, currently offering 1Password`,
          }),
        }),
      })),
      (e[69] = me))
    : (me = e[69]);
  let he = !ae || E || R.isPending,
    _e = () => {
      ae &&
        (p &&
          (u.delete(`onepassword_result`),
          c(
            { pathname: s.pathname, search: u.toString(), hash: s.hash },
            { replace: !0 },
          )),
        R.mutate(void 0));
    },
    ve;
  e[70] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ve = (0, Q.jsx)(_, {
        id: `settings.chatGpt.cloudBrowser.credentials.provider`,
        defaultMessage: `1Password`,
        description: `Product name of the supported password manager in Cloud Browser Credential Manager and its chooser. Keep the brand name 1Password unchanged.`,
      })),
      (e[70] = ve))
    : (ve = e[70]);
  let G;
  e[71] !== R.isPending || e[72] !== he || e[73] !== _e
    ? ((G = (0, Q.jsx)(h, {
        color: `secondary`,
        disabled: he,
        loading: R.isPending,
        onClick: _e,
        children: ve,
      })),
      (e[71] = R.isPending),
      (e[72] = he),
      (e[73] = _e),
      (e[74] = G))
    : (G = e[74]);
  let be;
  e[75] !== R.isError || e[76] !== R.variables
    ? ((be = R.isError
        ? (0, Q.jsx)(`p`, {
            role: `alert`,
            children:
              R.variables === null
                ? (0, Q.jsx)(_, {
                    id: `settings.chatGpt.cloudBrowser.credentials.popupBlocked`,
                    defaultMessage: `Allow popups to connect 1Password, then try again`,
                    description: `Error in the password-manager chooser when the browser blocks opening the 1Password consent tab`,
                  })
                : (0, Q.jsx)(_, {
                    id: `settings.chatGpt.cloudBrowser.credentials.connectError`,
                    defaultMessage: `We couldn’t start the connection. Try again`,
                    description: `Error in the password-manager chooser when enrollment could not start or its consent tab was closed`,
                  }),
          })
        : null),
      (e[75] = R.isError),
      (e[76] = R.variables),
      (e[77] = be))
    : (be = e[77]);
  let xe;
  e[78] !== G || e[79] !== be
    ? ((xe = (0, Q.jsx)(ne, {
        children: (0, Q.jsxs)(m, { children: [me, G, be] }),
      })),
      (e[78] = G),
      (e[79] = be),
      (e[80] = xe))
    : (xe = e[80]);
  let Se;
  e[81] !== g || e[82] !== v || e[83] !== xe
    ? ((Se = (0, Q.jsx)(re, {
        open: g,
        onOpenChange: v,
        size: `compact`,
        contentProps: fe,
        children: xe,
      })),
      (e[81] = g),
      (e[82] = v),
      (e[83] = xe),
      (e[84] = Se))
    : (Se = e[84]);
  let Ce;
  return (
    e[85] !== de || e[86] !== Se
      ? ((Ce = (0, Q.jsxs)(K, { children: [V, de, Se] })),
        (e[85] = de),
        (e[86] = Se),
        (e[87] = Ce))
      : (Ce = e[87]),
    Ce
  );
}
async function Ft(e, t, n, r) {
  try {
    let a = await i.safePost(`/password-managers/1password/enrollment`, {
        expectedIdentity: { accountId: e, userId: n },
        additionalHeaders: { "ChatGPT-Account-ID": e },
        requestBody: { expected_account_user_id: t },
        retry: `never`,
      }),
      o = new URL(a.authorization_url);
    if (
      ![`https://my.b5dev.eu`, `https://my.1password.com`].includes(o.origin) ||
      o.pathname !== `/oauth/authorize`
    )
      throw Error(`Invalid 1Password authorization destination`);
    if (r != null) {
      if (r.closed) throw Error(`1Password enrollment tab was closed`);
      r.sessionStorage.clear();
      let e = r.document.createElement(`meta`);
      ((e.name = `referrer`),
        (e.content = `no-referrer`),
        r.document.head.append(e),
        r.location.replace(o.href));
    } else
      Be({
        href: o.href,
        initiator: `open_in_browser_bridge`,
        openTarget: `external-browser`,
      });
  } catch (e) {
    throw (r?.close(), e);
  }
}
var It, Lt, Q;
function Rt() {
  return (Rt = e(() => {
    ((It = G()),
      P(),
      xe(),
      H(),
      (Lt = R()),
      b(),
      j(),
      Ce(),
      fe(),
      d(),
      x(),
      be(),
      N(),
      Le(),
      Pe(),
      s(),
      o(),
      f(),
      (Q = V()));
  }))();
}
function zt() {
  let e = (0, Ut.c)(2),
    t = Te(ge),
    n;
  return (
    e[0] === t
      ? (n = e[1])
      : ((n = (0, $.jsx)(Bt, { accountUserId: t }, t)), (e[0] = t), (e[1] = n)),
    n
  );
}
function Bt(e) {
  let t = (0, Ut.c)(87),
    { accountUserId: r } = e,
    i = de(c),
    a = [`chatgpt-cloud-browser-config`, r],
    o = Te(Se),
    s = Te(le),
    l = Te(ie),
    u;
  t[0] !== s || t[1] !== i || t[2] !== l
    ? ((u = pt(i, s, l)), (t[0] = s), (t[1] = i), (t[2] = l), (t[3] = u))
    : (u = t[3]);
  let d = u,
    f = d.enabled && !o,
    p;
  t[4] !== d || t[5] !== f
    ? ((p = { ...d, enabled: f, staleTime: d.staleTime }),
      (t[4] = d),
      (t[5] = f),
      (t[6] = p))
    : (p = t[6]);
  let { data: m, isError: g } = oe(p),
    v = o || (!g && (m?.hosts.length ?? 0) > 0),
    b = w(),
    x = F(),
    [C, T] = (0, Wt.useState)(!1),
    [ne, D] = (0, Wt.useState)(null),
    {
      data: O,
      isPending: A,
      isError: j,
      refetch: N,
    } = oe({
      queryKey: a,
      enabled: r != null,
      queryFn: Ht,
      staleTime: k.ONE_MINUTE,
    }),
    P = JSON.stringify(a),
    re;
  t[7] === P ? (re = t[8]) : ((re = { id: P }), (t[7] = P), (t[8] = re));
  let I = (e) => {
      x.setQueryData(a, e);
    },
    R;
  t[9] !== b || t[10] !== C || t[11] !== i
    ? ((R = () => {
        C ||
          i.get(M).danger(b.formatMessage(q.updateError), {
            errorAnalytics: {
              toastId: `cloud-browser-settings-update-failed`,
            },
          });
      }),
      (t[9] = b),
      (t[10] = C),
      (t[11] = i),
      (t[12] = R))
    : (R = t[12]);
  let z;
  t[13] !== re || t[14] !== I || t[15] !== R
    ? ((z = { scope: re, mutationFn: Vt, onSuccess: I, onError: R }),
      (t[13] = re),
      (t[14] = I),
      (t[15] = R),
      (t[16] = z))
    : (z = t[16]);
  let B = ee(z),
    V = O == null || A || B.isPending,
    H;
  t[17] !== O?.approval_mode || t[18] !== O?.disable_auto_review
    ? ((H = `auto_approve`),
      O?.approval_mode === `never_ask`
        ? (H = `always_allow`)
        : O?.disable_auto_review === !0 && (H = `always_ask`),
      (t[17] = O?.approval_mode),
      (t[18] = O?.disable_auto_review),
      (t[19] = H))
    : (H = t[19]);
  let U = Gt[H],
    se;
  if (
    (t[20] !== O || t[21] !== j || t[22] !== U.label
      ? ((se = U.label),
        O ??
          (se = j
            ? (0, $.jsx)(_, { ...q.permissionUnavailable })
            : (0, $.jsx)(_, { ...q.permissionLoading })),
        (t[20] = O),
        (t[21] = j),
        (t[22] = U.label),
        (t[23] = se))
      : (se = t[23]),
    ne === `work`)
  ) {
    let e;
    return (
      t[24] === D
        ? (e = t[25])
        : ((e = (0, $.jsx)(rt, { onBack: () => D(null) })),
          (t[24] = D),
          (t[25] = e)),
      e
    );
  }
  if (ne === `primary`) {
    let e;
    return (
      t[26] === D
        ? (e = t[27])
        : ((e = (0, $.jsx)(ht, { onBack: () => D(null) })),
          (t[26] = D),
          (t[27] = e)),
      e
    );
  }
  let ce, ue;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ce = (0, $.jsx)(_, {
        id: `settings.chatGpt.cloudBrowser.sitePermissions`,
        defaultMessage: `Website permissions`,
        description: `Heading for ChatGPT cloud browser site permissions`,
      })),
      (ue = (0, $.jsx)(_, {
        id: `settings.chatGpt.cloudBrowser.sitePermissions.description`,
        defaultMessage: `Add sites to override the default permission`,
        description: `Supporting text explaining that website-specific rules override the default browsing permission`,
      })),
      (t[28] = ce),
      (t[29] = ue))
    : ((ce = t[28]), (ue = t[29]));
  let W, fe;
  t[30] !== T || t[31] !== B
    ? ((W = (e) => {
        (e && B.reset(), T(e));
      }),
      (fe = (e) =>
        B.mutate({ origin_mutation: e }, { onSuccess: () => T(!1) })),
      (t[30] = T),
      (t[31] = B),
      (t[32] = W),
      (t[33] = fe))
    : ((W = t[32]), (fe = t[33]));
  let pe;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((pe = (0, $.jsx)(_, {
        id: `settings.chatGpt.cloudBrowser.addSite`,
        defaultMessage: `Add website`,
        description: `Button in Cloud computer settings that opens a form to add a website-specific browsing permission.`,
      })),
      (t[34] = pe))
    : (pe = t[34]);
  let ge;
  t[35] === V
    ? (ge = t[36])
    : ((ge = (0, $.jsx)(h, {
        color: `secondary`,
        size: `toolbar`,
        disabled: V,
        children: pe,
      })),
      (t[35] = V),
      (t[36] = ge));
  let _e;
  t[37] !== C ||
  t[38] !== W ||
  t[39] !== fe ||
  t[40] !== ge ||
  t[41] !== B.isError ||
  t[42] !== B.isPending
    ? ((_e = (0, $.jsx)(K.Header, {
        title: ce,
        subtitle: ue,
        actions: (0, $.jsx)(Ct, {
          open: C,
          pending: B.isPending,
          failed: B.isError,
          onOpenChange: W,
          onSubmit: fe,
          trigger: ge,
        }),
      })),
      (t[37] = C),
      (t[38] = W),
      (t[39] = fe),
      (t[40] = ge),
      (t[41] = B.isError),
      (t[42] = B.isPending),
      (t[43] = _e))
    : (_e = t[43]);
  let ve;
  t[44] === A
    ? (ve = t[45])
    : ((ve = A && (0, $.jsx)(He, {})), (t[44] = A), (t[45] = ve));
  let ye;
  t[46] !== V || t[47] !== O || t[48] !== b || t[49] !== B
    ? ((ye =
        O != null &&
        O.origins.length > 0 &&
        (0, $.jsx)(te, {
          children: O.origins.map((e) =>
            (0, $.jsx)(
              y,
              {
                label: (0, $.jsx)(`span`, {
                  className: `break-all`,
                  title: e.pattern,
                  children: e.pattern,
                }),
                icon: (0, $.jsx)(E, {}),
                control: (t) =>
                  (0, $.jsxs)($.Fragment, {
                    children: [
                      (0, $.jsx)(yt, {
                        ...t,
                        decision: e.decision,
                        disabled: V,
                        onSelect: (t) =>
                          B.mutate({
                            origin_mutation: {
                              pattern: e.pattern,
                              decision: t,
                            },
                          }),
                      }),
                      (0, $.jsx)(h, {
                        "aria-label": b.formatMessage(
                          {
                            id: `settings.chatGpt.cloudComputer.site.remove.label`,
                            defaultMessage: `Remove permission for {site}`,
                            description: `Accessible label for the delete button beside a website rule in Cloud computer settings. The site placeholder is the website URL or pattern whose permission will be removed.`,
                          },
                          { site: e.pattern },
                        ),
                        color: `ghost`,
                        disabled: V,
                        size: `toolbar`,
                        onClick: () =>
                          B.mutate({
                            origin_mutation: {
                              pattern: e.pattern,
                              decision: `unset`,
                            },
                          }),
                        children: (0, $.jsx)(me, {}),
                      }),
                    ],
                  }),
              },
              e.pattern,
            ),
          ),
        })),
      (t[46] = V),
      (t[47] = O),
      (t[48] = b),
      (t[49] = B),
      (t[50] = ye))
    : (ye = t[50]);
  let G;
  t[51] !== j || t[52] !== N
    ? ((G =
        j &&
        (0, $.jsx)(y, {
          label: (0, $.jsx)(_, { ...q.settingsLoadError }),
          control: (0, $.jsx)(h, {
            color: `secondary`,
            size: `toolbar`,
            onClick: () => void N(),
            children: (0, $.jsx)(_, { ...q.settingsRetry }),
          }),
        })),
      (t[51] = j),
      (t[52] = N),
      (t[53] = G))
    : (G = t[53]);
  let be;
  t[54] !== ve || t[55] !== ye || t[56] !== G
    ? ((be = (0, $.jsxs)(K.Content, { children: [ve, ye, G] })),
      (t[54] = ve),
      (t[55] = ye),
      (t[56] = G),
      (t[57] = be))
    : (be = t[57]);
  let xe;
  t[58] !== _e || t[59] !== be
    ? ((xe = (0, $.jsxs)(K, { children: [_e, be] })),
      (t[58] = _e),
      (t[59] = be),
      (t[60] = xe))
    : (xe = t[60]);
  let Ce = xe,
    we,
    Ee;
  t[61] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((we = (0, $.jsx)(_, { ...Ne.cookies })),
      (Ee = (0, $.jsx)(_, { ...Ne.cookiesDescription })),
      (t[61] = we),
      (t[62] = Ee))
    : ((we = t[61]), (Ee = t[62]));
  let De;
  t[63] === D
    ? (De = t[64])
    : ((De = () => D(`work`)), (t[63] = D), (t[64] = De));
  let ke;
  t[65] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ke = (0, $.jsx)(ae, { className: `text-tertiary` })), (t[65] = ke))
    : (ke = t[65]);
  let Ae;
  t[66] === De
    ? (Ae = t[67])
    : ((Ae = (0, $.jsx)(n, {
        edgeRounding: `surface`,
        label: we,
        description: Ee,
        onClick: De,
        trailing: ke,
      })),
      (t[66] = De),
      (t[67] = Ae));
  let je = Ae,
    Me,
    Pe;
  t[68] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Me = (0, $.jsx)(_, { ...Ne.approvals })),
      (Pe = (0, $.jsx)(_, { ...Ne.approvalsDescription })),
      (t[68] = Me),
      (t[69] = Pe))
    : ((Me = t[68]), (Pe = t[69]));
  let Fe;
  t[70] !== V || t[71] !== H || t[72] !== se || t[73] !== B
    ? ((Fe = (0, $.jsx)(y, {
        label: Me,
        description: Pe,
        control: (e) =>
          (0, $.jsx)(he, {
            align: `end`,
            triggerButton: (0, $.jsx)(Oe, { ...e, disabled: V, children: se }),
            children: Object.entries(Gt).map((e) => {
              let [t, n] = e;
              return (0, $.jsx)(
                L.Item,
                {
                  subTextAllowWrap: !0,
                  SubText: n.description,
                  tone: t === `always_allow` ? `warning` : `default`,
                  RightIcon: H === t ? S : void 0,
                  onSelect: () => B.mutate(n.patch),
                  children: n.label,
                },
                t,
              );
            }),
          }),
      })),
      (t[70] = V),
      (t[71] = H),
      (t[72] = se),
      (t[73] = B),
      (t[74] = Fe))
    : (Fe = t[74]);
  let Ie = Fe,
    Le;
  t[75] !== D || t[76] !== v
    ? ((Le = v ? () => D(`primary`) : void 0),
      (t[75] = D),
      (t[76] = v),
      (t[77] = Le))
    : (Le = t[77]);
  let Re;
  t[78] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Re = (0, $.jsx)(Pt, {})), (t[78] = Re))
    : (Re = t[78]);
  let ze;
  t[79] === O?.webauthn_enabled
    ? (ze = t[80])
    : ((ze = O?.webauthn_enabled === !0 && (0, $.jsx)(Ot, {})),
      (t[79] = O?.webauthn_enabled),
      (t[80] = ze));
  let Be;
  return (
    t[81] !== je || t[82] !== Ie || t[83] !== Ce || t[84] !== Le || t[85] !== ze
      ? ((Be = (0, $.jsx)(Qe, {
          sitePermissions: Ce,
          cookies: je,
          onOpenOrbitCookies: Le,
          defaultPermissions: Ie,
          passwordManagers: Re,
          passkeys: ze,
        })),
        (t[81] = je),
        (t[82] = Ie),
        (t[83] = Ce),
        (t[84] = Le),
        (t[85] = ze),
        (t[86] = Be))
      : (Be = t[86]),
    Be
  );
}
function Vt(e) {
  return i.safePatch(`/flora/browser/config`, { requestBody: e });
}
function Ht() {
  return i.safeGet(`/flora/browser/config`);
}
var Ut, Wt, $, Gt;
function Kt() {
  return (Kt = e(() => {
    ((Ut = G()),
      P(),
      xe(),
      U(),
      H(),
      (Wt = R()),
      b(),
      fe(),
      d(),
      x(),
      _e(),
      we(),
      T(),
      I(),
      p(),
      Ae(),
      tt(),
      vt(),
      mt(),
      Pe(),
      Re(),
      s(),
      De(),
      o(),
      u(),
      Dt(),
      ft(),
      Nt(),
      Rt(),
      St(),
      nt(),
      ($ = V()),
      (Gt = {
        always_ask: {
          label: (0, $.jsx)(_, {
            id: `settings.chatGpt.cloudBrowser.alwaysAsk`,
            defaultMessage: `Always ask`,
            description: `Cloud browser permission that asks before actions`,
          }),
          description: (0, $.jsx)(_, {
            id: `settings.chatGpt.cloudBrowser.always_ask.description`,
            defaultMessage: `Ask before ChatGPT opens a website`,
            description: `Explains that Always ask requires approval before browsing`,
          }),
          patch: { approval_mode: `always_ask`, disable_auto_review: !0 },
        },
        auto_approve: {
          label: (0, $.jsx)(_, {
            id: `settings.chatGpt.cloudBrowser.autoApprove`,
            defaultMessage: `Auto approve`,
            description: `Short option label in ChatGPT Cloud browser settings for automatically approving or denying browsing actions based on risk.`,
          }),
          description: (0, $.jsx)(_, {
            id: `settings.chatGpt.cloudBrowser.auto_approve.description`,
            defaultMessage: `Automatically approve or deny actions based on their risk`,
            description: `Explains risk-based automatic approval`,
          }),
          patch: { approval_mode: `always_ask`, disable_auto_review: !1 },
        },
        always_allow: {
          label: (0, $.jsx)(_, {
            id: `settings.chatGpt.cloudBrowser.alwaysAllow`,
            defaultMessage: `Always allow`,
            description: `Short option label in ChatGPT Cloud browser settings for letting the browser open websites without asking the end user first.`,
          }),
          description: (0, $.jsx)(_, {
            id: `settings.chatGpt.cloudBrowser.always_allow.description`,
            defaultMessage: `Let ChatGPT open websites without asking`,
            description: `Explains that Always allow skips approval before browsing`,
          }),
          patch: { approval_mode: `never_ask`, disable_auto_review: !0 },
        },
      }));
  }))();
}
Kt();
export { zt as ChatGptCloudBrowserSettings };
//# sourceMappingURL=settings-bde58993c8e7.js.map
