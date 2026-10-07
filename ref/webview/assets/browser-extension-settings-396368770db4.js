import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Ejt as n,
  Ey as r,
  FG as i,
  Fy as a,
  Gjt as o,
  Nin as s,
  Ny as c,
  Oin as l,
  Owt as u,
  PG as d,
  Q3 as f,
  QJt as p,
  T9 as m,
  Twt as h,
  Ty as g,
  Wjt as _,
  ZJt as v,
  _Yt as y,
  ajt as b,
  cC as x,
  cjt as S,
  ckt as C,
  dYt as w,
  eln as T,
  f7t as E,
  gC as D,
  gYt as O,
  ikt as ee,
  k5 as te,
  kjt as ne,
  mC as re,
  mkt as k,
  o9t as ie,
  oC as ae,
  pC as oe,
  rkt as se,
  sfn as A,
  u9t as ce,
  uYt as j,
  vtt as le,
  y7t as ue,
} from "./app-shared-122c56612a72.js";
import {
  GD as de,
  HD as fe,
  WD as pe,
  XFt as me,
  YFt as he,
  aO as ge,
  eyn as _e,
  iO as ve,
  nZt as ye,
  rO as be,
  sO as xe,
  tZt as Se,
  tyn as M,
} from "./app-initial-69cd8dbddec5.js";
import {
  D as Ce,
  E as we,
  T as Te,
  m as N,
} from "./browser-use-origin-state-queries-fc6e12c3e80b.js";
import { n as Ee, t as P } from "./bundle-24a90aa06873.js";
import {
  a as F,
  i as De,
  r as I,
  t as L,
} from "./browser-use-policy-site-permissions-7517b4043753.js";
function Oe(e) {
  let t = (0, B.c)(40),
    { settings: n, enterprisePolicy: r, disabled: i, onUpdate: a } = e,
    { preferences: o, rules: s } = n,
    c;
  t[0] === s
    ? (c = t[1])
    : ((c = (e, t) =>
        Object.entries(s[e] ?? {})
          .filter((e) => {
            let [, n] = e;
            return n === t;
          })
          .map(R)),
      (t[0] = s),
      (t[1] = c));
  let l = c,
    u = o.full_cdp_access_enabled ?? !1,
    d = o.webmcp_enabled ?? !0,
    f = U[o.approval_mode ?? `always_ask`],
    p = U[o.history_approval_mode ?? `always_ask`],
    m = U[o.iab_history_approval_mode ?? `always_ask`],
    h = U[o.download_approval_mode ?? `always_ask`],
    g = U[o.upload_approval_mode ?? `always_ask`],
    _,
    v,
    y,
    b,
    x,
    S,
    C,
    w;
  t[2] === l
    ? ((_ = t[3]),
      (v = t[4]),
      (y = t[5]),
      (b = t[6]),
      (x = t[7]),
      (S = t[8]),
      (C = t[9]),
      (w = t[10]))
    : ((w = l(`origin`, `allow`)),
      (_ = l(`origin`, `deny`)),
      (v = l(`download`, `allow`)),
      (y = l(`download`, `deny`)),
      (b = l(`upload`, `allow`)),
      (x = l(`upload`, `deny`)),
      (S = l(`full_cdp`, `allow`)),
      (C = l(`full_cdp`, `deny`)),
      (t[2] = l),
      (t[3] = _),
      (t[4] = v),
      (t[5] = y),
      (t[6] = b),
      (t[7] = x),
      (t[8] = S),
      (t[9] = C),
      (t[10] = w));
  let T;
  t[11] !== _ ||
  t[12] !== v ||
  t[13] !== y ||
  t[14] !== b ||
  t[15] !== x ||
  t[16] !== S ||
  t[17] !== C ||
  t[18] !== u ||
  t[19] !== d ||
  t[20] !== f ||
  t[21] !== p ||
  t[22] !== m ||
  t[23] !== h ||
  t[24] !== g ||
  t[25] !== w
    ? ((T = {
        fullCdpAccessEnabled: u,
        webMcpEnabled: d,
        approvalMode: f,
        chromeHistoryApprovalMode: p,
        iabHistoryApprovalMode: m,
        downloadApprovalMode: h,
        uploadApprovalMode: g,
        allowedOrigins: w,
        deniedOrigins: _,
        allowedDownloadOrigins: v,
        deniedDownloadOrigins: y,
        allowedUploadOrigins: b,
        deniedUploadOrigins: x,
        allowedFullCdpOrigins: S,
        deniedFullCdpOrigins: C,
      }),
      (t[11] = _),
      (t[12] = v),
      (t[13] = y),
      (t[14] = b),
      (t[15] = x),
      (t[16] = S),
      (t[17] = C),
      (t[18] = u),
      (t[19] = d),
      (t[20] = f),
      (t[21] = p),
      (t[22] = m),
      (t[23] = h),
      (t[24] = g),
      (t[25] = w),
      (t[26] = T))
    : (T = t[26]);
  let E;
  t[27] !== a || t[28] !== n.revision
    ? ((E = async (e, t) => {
        await a({
          expected_revision: n.revision,
          preferences: {
            [H[e]]: t === `neverAsk` ? `never_ask` : `always_ask`,
          },
        });
      }),
      (t[27] = a),
      (t[28] = n.revision),
      (t[29] = E))
    : (E = t[29]);
  let D;
  t[30] !== a || t[31] !== s || t[32] !== n.revision
    ? ((D = async (e) => {
        let { operation: t, origin: r, nextValues: i, resources: o } = e,
          c = o.flatMap((e) => {
            if (e === `fullCdp`) return [];
            let n = t === `remove` ? `default` : i[e];
            if (n === `ask`)
              throw Error(`Explicit per-site approval is not supported`);
            return n === "default" && s[e]?.[r] == null
              ? []
              : [{ resource: e, pattern: r, decision: W[n] }];
          });
        c.length > 0 &&
          (await a({ expected_revision: n.revision, rule_updates: c }));
      }),
      (t[30] = a),
      (t[31] = s),
      (t[32] = n.revision),
      (t[33] = D))
    : (D = t[33]);
  let O;
  return (
    t[34] !== i || t[35] !== r || t[36] !== T || t[37] !== E || t[38] !== D
      ? ((O = (0, V.jsx)(L, {
          backend: `chrome`,
          enterprisePolicy: r,
          disabled: i,
          isError: !1,
          isFullCdpAccessEnabled: !1,
          isLoading: !1,
          supportsRequiresApproval: !1,
          supportsClearingDefaultsOnAdd: !0,
          parseOrigin: z,
          originsConfig: T,
          onApprovalModeChange: E,
          onSitePermissionsChange: D,
        })),
        (t[34] = i),
        (t[35] = r),
        (t[36] = T),
        (t[37] = E),
        (t[38] = D),
        (t[39] = O))
      : (O = t[39]),
    O
  );
}
function R(e) {
  let [t] = e;
  return t;
}
function z(e) {
  return e.length > 0 &&
    Array.from(e).length <= 4096 &&
    !/[\p{White_Space}\p{C}]/u.test(e)
    ? e
    : null;
}
var B, V, H, U, W;
function G() {
  return (G = e(() => {
    ((B = A()),
      I(),
      (V = T()),
      (H = {
        origin: `approval_mode`,
        download: `download_approval_mode`,
        upload: `upload_approval_mode`,
      }),
      (U = {
        always_ask: `alwaysAsk`,
        never_ask: `neverAsk`,
        disabled: `disabled`,
      }),
      (W = { default: null, allowed: `allow`, denied: `deny` }));
  }))();
}
var ke, Ae;
function K() {
  return (K = e(() => {
    ((ke = [`browser-settings`]), (Ae = [`browser-cloud-requirements`]));
  }))();
}
function je(e) {
  let t = (0, q.c)(33),
    n,
    r,
    i,
    a,
    o,
    c;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]), (c = t[6]))
    : (({
        value: c,
        options: o,
        disabled: r,
        managed: i,
        onChange: a,
        ...n
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = c));
  let l = r || i,
    u = r || i,
    d;
  t[7] === i
    ? (d = t[8])
    : ((d = i ? (0, J.jsx)(te, { className: `text-secondary` }) : null),
      (t[7] = i),
      (t[8] = d));
  let p;
  t[9] !== o || t[10] !== c
    ? ((p = o.find((e) => e.value === c)?.label),
      (t[9] = o),
      (t[10] = c),
      (t[11] = p))
    : (p = t[11]);
  let m;
  t[12] === p
    ? (m = t[13])
    : ((m = (0, J.jsx)(s, { ...p })), (t[12] = p), (t[13] = m));
  let h;
  t[14] !== n || t[15] !== u || t[16] !== d || t[17] !== m
    ? ((h = (0, J.jsxs)(fe, {
        ...n,
        color: `ghost`,
        disabled: u,
        children: [d, m],
      })),
      (t[14] = n),
      (t[15] = u),
      (t[16] = d),
      (t[17] = m),
      (t[18] = h))
    : (h = t[18]);
  let g;
  if (t[19] !== a || t[20] !== o || t[21] !== c) {
    let e;
    (t[23] !== a || t[24] !== c
      ? ((e = (e) =>
          (0, J.jsx)(
            x.Item,
            {
              disabled: e.disabled,
              rightIcon: c === e.value ? (0, J.jsx)(f, {}) : void 0,
              onClick: () => a(e.value),
              children: (0, J.jsx)(s, { ...e.label }),
            },
            e.value,
          )),
        (t[23] = a),
        (t[24] = c),
        (t[25] = e))
      : (e = t[25]),
      (g = o.map(e)),
      (t[19] = a),
      (t[20] = o),
      (t[21] = c),
      (t[22] = g));
  } else g = t[22];
  let _;
  t[26] !== l || t[27] !== h || t[28] !== g
    ? ((_ = (0, J.jsx)(ae, { disabled: l, triggerButton: h, children: g })),
      (t[26] = l),
      (t[27] = h),
      (t[28] = g),
      (t[29] = _))
    : (_ = t[29]);
  let v;
  return (
    t[30] !== i || t[31] !== _
      ? ((v = (0, J.jsx)(De, { managed: i, children: _ })),
        (t[30] = i),
        (t[31] = _),
        (t[32] = v))
      : (v = t[32]),
    v
  );
}
var q, J;
function Y() {
  return (Y = e(() => {
    ((q = A()), l(), oe(), le(), de(), F(), (J = T()));
  }))();
}
var X, Me;
function Z() {
  return (Z = e(() => {
    (l(),
      (X = t({
        autoApprove: {
          id: `settings.chromeExtension.autoApprove`,
          defaultMessage: `Auto-approve`,
          description: `Permission option that lets ChatGPT browse websites, download or upload files, or access browsing history without asking first`,
        },
        alwaysAsk: {
          id: `settings.chromeExtension.alwaysAsk`,
          defaultMessage: `Always ask`,
          description: `Permission option that asks the user before browsing websites, downloading or uploading files, or accessing browsing history`,
        },
      })),
      (Me = [
        { value: `never_ask`, label: X.autoApprove },
        { value: `always_ask`, label: X.alwaysAsk },
      ]));
  }))();
}
function Q() {
  let e = (0, Fe.c)(72),
    { accountId: t, userId: n, authMethod: r, isLoading: a } = i(),
    o = y(),
    l = ue(se),
    u = ue(ee),
    d = ue(C),
    f;
  e[0] !== t ||
  e[1] !== r ||
  e[2] !== u ||
  e[3] !== d ||
  e[4] !== a ||
  e[5] !== n
    ? ((f =
        !a && r === `chatgpt` && t != null && n != null && t === u && n === d
          ? { accountId: t, userId: n }
          : null),
      (e[0] = t),
      (e[1] = r),
      (e[2] = u),
      (e[3] = d),
      (e[4] = a),
      (e[5] = n),
      (e[6] = f))
    : (f = e[6]);
  let v = f,
    x;
  e[7] !== t || e[8] !== n
    ? ((x = [...ke, n, t]), (e[7] = t), (e[8] = n), (e[9] = x))
    : (x = e[9]);
  let S = x,
    T;
  e[10] !== t || e[11] !== n
    ? ((T = [...Ae, n, t]), (e[10] = t), (e[11] = n), (e[12] = T))
    : (T = e[12]);
  let E = T,
    D;
  e[13] === v
    ? (D = e[14])
    : ((D =
        v == null
          ? ce
          : (e) => {
              let { signal: t } = e;
              return b.safeGet(`/wham/browser/settings`, {
                signal: t,
                expectedIdentity: v,
                retry: !1,
              });
            }),
      (e[13] = v),
      (e[14] = D));
  let O;
  e[15] !== S || e[16] !== D
    ? ((O = { queryKey: S, queryFn: D, staleTime: _.ONE_MINUTE, retry: !1 }),
      (e[15] = S),
      (e[16] = D),
      (e[17] = O))
    : (O = e[17]);
  let { data: k, isPending: ie, isError: ae, isFetching: oe } = w(O),
    A;
  e[18] !== l || e[19] !== v
    ? ((A =
        v == null || l.status !== `loaded`
          ? ce
          : async (e) => {
              let { signal: t } = e;
              return l.structure === `personal`
                ? { requirements: null }
                : Ee(
                    await b.safeGet(`/wham/config/bundle`, {
                      signal: t,
                      expectedIdentity: v,
                      retry: !1,
                    }),
                  );
            }),
      (e[18] = l),
      (e[19] = v),
      (e[20] = A))
    : (A = e[20]);
  let j;
  e[21] !== E || e[22] !== A
    ? ((j = {
        queryKey: E,
        queryFn: A,
        staleTime: _.FIVE_MINUTES,
        refetchInterval: _.FIVE_MINUTES,
        refetchIntervalInBackground: !0,
        refetchOnWindowFocus: `always`,
        retry: !1,
      }),
      (e[21] = E),
      (e[22] = A),
      (e[23] = j))
    : (j = e[23]);
  let { data: le, isPending: de, isError: fe, isFetching: me } = w(j),
    _e;
  e[24] === o
    ? (_e = e[25])
    : ((_e = {
        mutationFn: async (e) => {
          let { requestBody: t, identity: n } = e,
            r = [...ke, n.userId, n.accountId];
          try {
            await o.cancelQueries({ queryKey: r });
            let e = await b.safePatch(`/wham/browser/settings`, {
              requestBody: t,
              expectedIdentity: n,
              retry: !1,
              expectedErrorStatuses: [400, 409, 422],
            });
            return (
              await o.cancelQueries({ queryKey: r }),
              o.setQueryData(r, e),
              window.dispatchEvent(new Event(h)),
              e
            );
          } catch (e) {
            let t = e;
            throw (await o.invalidateQueries({ queryKey: r }), t);
          }
        },
        retry: !1,
      }),
      (e[24] = o),
      (e[25] = _e));
  let { mutate: ve, mutateAsync: ye, isPending: xe, error: M } = p(_e),
    N;
  e[26] !== v || e[27] !== ve
    ? ((N = function (e) {
        v != null && ve({ requestBody: e, identity: v });
      }),
      (e[26] = v),
      (e[27] = ve),
      (e[28] = N))
    : (N = e[28]);
  let P = N,
    F = oe || me || xe,
    I = ae || fe || l.status === `unavailable`,
    L = v == null || ie || de || l.status === `loading`,
    R = le?.requirements ?? null,
    z;
  e[29] === R
    ? (z = e[30])
    : ((z = Te(R, `extension`)), (e[29] = R), (e[30] = z));
  let B = z,
    V;
  e[31] !== B || e[32] !== R
    ? ((V = B && we(R, `history`)), (e[31] = B), (e[32] = R), (e[33] = V))
    : (V = e[33]);
  let H = V,
    U;
  e[34] !== B || e[35] !== R
    ? ((U = B && Ce(R)), (e[34] = B), (e[35] = R), (e[36] = U))
    : (U = e[36]);
  let W = U,
    G;
  e[37] !== H || e[38] !== W || e[39] !== k?.preferences.history_approval_mode
    ? ((G = k?.preferences.history_approval_mode ?? `always_ask`),
      H ? G === `never_ask` && !W && (G = `always_ask`) : (G = `disabled`),
      (e[37] = H),
      (e[38] = W),
      (e[39] = k?.preferences.history_approval_mode),
      (e[40] = G))
    : (G = e[40]);
  let K = B && R?.featureRequirements?.browser_use_full_cdp_access !== !1,
    q,
    J;
  e[41] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, $.jsx)(pe, { slug: `extension` })),
      (J = (0, $.jsx)(s, {
        id: `settings.chromeExtension.description`,
        defaultMessage: `Manage per-site permissions, site tools, history, and CDP access for your browser`,
        description: `Description of the browser extension settings page where users manage ChatGPT browser access. CDP means Chrome DevTools Protocol.`,
      })),
      (e[41] = q),
      (e[42] = J))
    : ((q = e[41]), (J = e[42]));
  let Y;
  e[43] !== l ||
  e[44] !== oe ||
  e[45] !== me ||
  e[46] !== I ||
  e[47] !== o ||
  e[48] !== S ||
  e[49] !== E
    ? ((Y = I
        ? (0, $.jsx)(Se, {
            type: `error`,
            role: `alert`,
            content: (0, $.jsx)(s, {
              id: `settings.chromeExtension.loadError`,
              defaultMessage: `Could not load browser extension settings`,
              description: `Error shown when persisted browser extension preferences could not be loaded`,
            }),
            primaryCtaText: (0, $.jsx)(s, { ...Ie.retry }),
            isPrimaryCtaDisabled: oe || me,
            onPrimaryCtaClick: () => {
              (l.status === `unavailable` &&
                o.invalidateQueries({ queryKey: [`accounts`] }),
                o.invalidateQueries({ queryKey: S }),
                o.invalidateQueries({ queryKey: E }));
            },
          })
        : null),
      (e[43] = l),
      (e[44] = oe),
      (e[45] = me),
      (e[46] = I),
      (e[47] = o),
      (e[48] = S),
      (e[49] = E),
      (e[50] = Y))
    : (Y = e[50]);
  let X;
  e[51] !== I || e[52] !== L
    ? ((X = !I && L ? (0, $.jsx)(be, {}) : null),
      (e[51] = I),
      (e[52] = L),
      (e[53] = X))
    : (X = e[53]);
  let Z;
  e[54] !== F ||
  e[55] !== R ||
  e[56] !== K ||
  e[57] !== H ||
  e[58] !== G ||
  e[59] !== v ||
  e[60] !== I ||
  e[61] !== L ||
  e[62] !== ye ||
  e[63] !== W ||
  e[64] !== M ||
  e[65] !== k ||
  e[66] !== P
    ? ((Z =
        !I && !L
          ? (0, $.jsxs)($.Fragment, {
              children: [
                M == null
                  ? null
                  : (0, $.jsx)(Se, {
                      type: `error`,
                      role: `alert`,
                      content:
                        M instanceof ne && M.status === 409
                          ? (0, $.jsx)(s, {
                              id: `settings.chromeExtension.conflict`,
                              defaultMessage: `Your browser settings changed elsewhere. Review the latest settings and try your change again.`,
                              description: `Error shown after a browser settings save conflicts with another device or workspace change; the rejected edit is not retried automatically`,
                            })
                          : (0, $.jsx)(s, {
                              id: `settings.chromeExtension.saveError`,
                              defaultMessage: `Could not save your change. Check your settings and try again.`,
                              description: `Error shown when a browser extension preference or website permission could not be saved`,
                            }),
                    }),
                (0, $.jsx)(Oe, {
                  settings: k,
                  enterprisePolicy: R,
                  disabled: F,
                  onUpdate: async (e) => {
                    await ye({ requestBody: e, identity: v });
                  },
                }),
                (0, $.jsxs)(g, {
                  children: [
                    (0, $.jsx)(c, {
                      label: (0, $.jsx)(s, {
                        id: `settings.chromeExtension.history`,
                        defaultMessage: `History`,
                        description: `Label for permission to access browsing history`,
                      }),
                      description: (0, $.jsx)(s, {
                        id: `settings.chromeExtension.history.description`,
                        defaultMessage: `Allow ChatGPT to access your browsing history to answer questions or complete tasks`,
                        description: `Description of the browser extension's browsing history access setting`,
                      }),
                      control: (e) =>
                        (0, $.jsx)(je, {
                          ...e,
                          disabled: F,
                          managed: !H,
                          value: G,
                          options: [
                            ...Me.map((e) => ({
                              ...e,
                              disabled: e.value === `never_ask` && !W,
                            })),
                            { value: `disabled`, label: Ie.neverAllow },
                          ],
                          onChange: (e) =>
                            P({
                              expected_revision: k.revision,
                              preferences: { history_approval_mode: e },
                            }),
                        }),
                    }),
                    (0, $.jsx)(c, {
                      label: (0, $.jsx)(s, {
                        id: `settings.chromeExtension.siteTools`,
                        defaultMessage: `Enable site tools`,
                        description: `Label for enabling tools provided by websites in browser extension sessions`,
                      }),
                      description: (0, $.jsx)(s, {
                        id: `settings.chromeExtension.siteTools.description`,
                        defaultMessage: `Allow ChatGPT to use tools provided by websites, including WebMCP. <learnMore>Learn more</learnMore>`,
                        description: `Description of the site tools setting with a link to more information; WebMCP is the protocol name and should not be translated`,
                        values: { learnMore: Ne },
                      }),
                      control: (e) =>
                        (0, $.jsx)(re, {
                          ...e,
                          checked: k.preferences.webmcp_enabled ?? !0,
                          disabled: F,
                          onChange: (e) =>
                            P({
                              expected_revision: k.revision,
                              preferences: { webmcp_enabled: e },
                            }),
                        }),
                    }),
                    (0, $.jsx)(c, {
                      label: (0, $.jsxs)(`span`, {
                        className: `flex flex-wrap items-center gap-2`,
                        children: [
                          (0, $.jsx)(s, {
                            id: `settings.chromeExtension.fullCdp`,
                            defaultMessage: `Enable full CDP access`,
                            description: `Label for enabling full Chrome DevTools Protocol access in browser extension sessions`,
                          }),
                          (0, $.jsxs)(he, {
                            variant: `warning`,
                            children: [
                              (0, $.jsx)(m, {}),
                              (0, $.jsx)(s, {
                                id: `settings.chromeExtension.elevatedRisk`,
                                defaultMessage: `Elevated risk`,
                                description: `Warning badge next to full CDP access, which can expose sensitive browser internals`,
                              }),
                            ],
                          }),
                        ],
                      }),
                      description: (0, $.jsx)(s, {
                        id: `settings.chromeExtension.fullCdp.description`,
                        defaultMessage: `Allow ChatGPT to use full Chrome DevTools Protocol (CDP) access in browser extension sessions. Full CDP access lets ChatGPT inspect and control sensitive browser internals that may put your data at risk.`,
                        description: `Description and risk warning for enabling full Chrome DevTools Protocol access`,
                      }),
                      control: (e) =>
                        (0, $.jsx)(De, {
                          managed: !K,
                          children: (0, $.jsxs)(`span`, {
                            className: `inline-flex items-center gap-2`,
                            children: [
                              K
                                ? null
                                : (0, $.jsx)(te, {
                                    className: `text-secondary`,
                                  }),
                              (0, $.jsx)(re, {
                                ...e,
                                checked:
                                  K &&
                                  (k.preferences.full_cdp_access_enabled ?? !1),
                                disabled: F || !K,
                                onChange: (e) =>
                                  P({
                                    expected_revision: k.revision,
                                    preferences: { full_cdp_access_enabled: e },
                                  }),
                              }),
                            ],
                          }),
                        }),
                    }),
                  ],
                }),
              ],
            })
          : null),
      (e[54] = F),
      (e[55] = R),
      (e[56] = K),
      (e[57] = H),
      (e[58] = G),
      (e[59] = v),
      (e[60] = I),
      (e[61] = L),
      (e[62] = ye),
      (e[63] = W),
      (e[64] = M),
      (e[65] = k),
      (e[66] = P),
      (e[67] = Z))
    : (Z = e[67]);
  let Q;
  return (
    e[68] !== Y || e[69] !== X || e[70] !== Z
      ? ((Q = (0, $.jsxs)(ge, { title: q, subtitle: J, children: [Y, X, Z] })),
        (e[68] = Y),
        (e[69] = X),
        (e[70] = Z),
        (e[71] = Q))
      : (Q = e[71]),
    Q
  );
}
function Ne(e) {
  return (0, $.jsx)(`a`, {
    className: `text-link`,
    href: `https://help.openai.com/articles/20001423`,
    onClick: Pe,
    children: e,
  });
}
function Pe(e) {
  return M({
    event: e,
    href: `https://help.openai.com/articles/20001423`,
    initiator: `open_in_browser_bridge`,
    openTarget: `external-browser`,
  });
}
var Fe, $, Ie;
function Le() {
  return (Le = e(() => {
    ((Fe = A()),
      ie(),
      v(),
      j(),
      O(),
      u(),
      E(),
      N(),
      l(),
      k(),
      d(),
      P(),
      me(),
      ye(),
      _e(),
      le(),
      D(),
      xe(),
      ve(),
      a(),
      de(),
      r(),
      o(),
      S(),
      n(),
      F(),
      G(),
      K(),
      Y(),
      Z(),
      ($ = T()),
      (Ie = t({
        neverAllow: {
          id: `settings.chromeExtension.neverAllow`,
          defaultMessage: `Never allow`,
          description: `Permission option that disables browsing history access`,
        },
        retry: {
          id: `settings.chromeExtension.retry`,
          defaultMessage: `Retry`,
          description: `Button to retry loading browser extension settings after an error`,
        },
      })));
  }))();
}
Le();
export { Q as BrowserExtensionSettings };
//# sourceMappingURL=browser-extension-settings-396368770db4.js.map
