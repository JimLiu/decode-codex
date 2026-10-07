import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  CW as n,
  FW as r,
  G6 as i,
  GJt as a,
  GS as o,
  Hz as s,
  I1t as ee,
  IW as c,
  KJt as l,
  KS as u,
  LE as te,
  LW as d,
  ME as ne,
  Nin as f,
  O5t as re,
  Oin as p,
  PE as m,
  QJt as h,
  RE as g,
  Rin as _,
  US as v,
  Uz as y,
  WS as b,
  YS as x,
  ZJt as S,
  ZS as C,
  _7t as ie,
  _Yt as ae,
  bl as w,
  cC as T,
  cfn as E,
  ckt as oe,
  dYt as se,
  eC as ce,
  eln as D,
  f7t as le,
  gYt as ue,
  i6 as de,
  iG as fe,
  ikt as pe,
  jjt as me,
  kjt as he,
  lkt as ge,
  m7t as _e,
  mkt as ve,
  o9t as ye,
  oC as O,
  okt as be,
  pC as xe,
  qG as Se,
  rG as Ce,
  rkt as we,
  s9t as Te,
  sfn as Ee,
  tC as k,
  uYt as De,
  vYt as Oe,
  vtt as ke,
  y7t as Ae,
  yl as je,
} from "./app-shared-122c56612a72.js";
import {
  ALt as Me,
  CB as Ne,
  LMn as Pe,
  MB as Fe,
  OB as Ie,
  RMn as Le,
  SMn as Re,
  W7 as ze,
  Yln as A,
  bxt as Be,
  eyn as Ve,
  hPn as He,
  hyn as Ue,
  jLt as We,
  myn as Ge,
  nyn as Ke,
  pPn as qe,
  qln as Je,
  wB as Ye,
  wMn as Xe,
  yxt as Ze,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as Qe,
  n as $e,
  o as et,
  t as tt,
} from "./contact-ready-1b6ba91cfc3b.js";
import {
  a as nt,
  i as rt,
  o as it,
  s as at,
} from "./text-message-instructions-8432c08d3ac5.js";
import { n as j, r as ot, t as st } from "./api-91cb751e42de.js";
import { r as M, t as ct } from "./oauth-resume-c66231ea8e68.js";
import {
  n as lt,
  r as ut,
  t as dt,
} from "./plugin-connected-account-links-adb50c29349b.js";
function ft(e) {
  let t = (0, pt.c)(27),
    {
      conversationId: n,
      destination: r,
      recipientName: o,
      sharePointConnected: s,
      onConnected: ee,
    } = e,
    c = _e(a),
    l = Ae(pe),
    u = Ae(ge),
    te = (0, mt.useRef)(null),
    d;
  t[0] !== l || t[1] !== s || t[2] !== u
    ? ((d = Ze({ accountId: l, userId: u, appIds: [Ie], enabled: s !== !0 })),
      (t[0] = l),
      (t[1] = s),
      (t[2] = u),
      (t[3] = d))
    : (d = t[3]);
  let { data: re } = se(d),
    p;
  t[4] === re ? (p = t[5]) : ((p = Pe(re).has(Ie)), (t[4] = re), (t[5] = p));
  let m = p,
    g;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = () => () => {
        te.current?.abort();
      }),
      (t[6] = g))
    : (g = t[6]);
  let _;
  (t[7] !== l || t[8] !== u
    ? ((_ = [l, u]), (t[7] = l), (t[8] = u), (t[9] = _))
    : (_ = t[9]),
    (0, mt.useEffect)(g, _));
  let v;
  t[10] !== l || t[11] !== m || t[12] !== ee || t[13] !== c || t[14] !== u
    ? ((v = {
        mutationFn: async () => {
          if (te.current != null || !m) return;
          let e = new AbortController();
          te.current = e;
          let t = () => !e.signal.aborted && c.get(pe) === l && c.get(ge) === u;
          (
            await He(c, {
              connectorId: `connector_1e4f6a44acf14e3ca1d96672f8c945bc`,
              hostId: `durable`,
              payload: { requireAuth: !0 },
              oauthPresentation: `popup`,
              signal: e.signal,
              beforeConnect: async () => t(),
            }).finally(() => {
              te.current = null;
            })
          ).didConnect &&
            t() &&
            (await ee());
        },
      }),
      (t[10] = l),
      (t[11] = m),
      (t[12] = ee),
      (t[13] = c),
      (t[14] = u),
      (t[15] = v))
    : (v = t[15]);
  let { mutate: y, isPending: b, isError: x } = h(v),
    S;
  t[16] !== m || t[17] !== y || t[18] !== x || t[19] !== b || t[20] !== s
    ? ((S =
        s === !1 && m
          ? (0, N.jsx)(it, {
              description: (0, N.jsxs)(`div`, {
                className: `flex flex-col gap-3 select-none`,
                children: [
                  (0, N.jsx)(`p`, {
                    className: `text-sm text-secondary`,
                    children: (0, N.jsx)(f, {
                      id: `restricted.aeon.teams.sharepoint.description.dot`,
                      defaultMessage: `Connect SharePoint to let your dot send and receive files in Teams`,
                      description: `Explains why connecting SharePoint is useful after installing dot in Microsoft Teams. A dot is an always-on agent; use dot as a common noun and preserve user-chosen names. Keep the singular term dot untranslated.`,
                    }),
                  }),
                  x
                    ? (0, N.jsx)(`p`, {
                        role: `alert`,
                        className: `text-sm text-danger`,
                        children: (0, N.jsx)(f, {
                          id: `restricted.aeon.teams.sharepoint.error`,
                          defaultMessage: `Could not connect SharePoint. Try again, or open Teams to start chatting`,
                          description: `A failed optional SharePoint connection can be retried without preventing the user from opening Teams`,
                        }),
                      })
                    : null,
                ],
              }),
              children: (0, N.jsxs)(`div`, {
                className: `flex w-full min-w-0 items-center gap-3 rounded-xl border border-default bg-surface p-4 shadow-sm select-none`,
                children: [
                  (0, N.jsx)(Me, {
                    className: `size-6 shrink-0`,
                    src: `/images/ecosystem/apps/microsoft_sharepoint/icon.png`,
                    alt: ``,
                    fallback: (0, N.jsx)(i, {}),
                  }),
                  (0, N.jsx)(`span`, {
                    className: `min-w-0 flex-1 text-start font-medium`,
                    children: (0, N.jsx)(f, {
                      id: `restricted.aeon.teams.sharepoint.name`,
                      defaultMessage: `SharePoint`,
                      description: `Name of the Microsoft SharePoint connector offered after installing the dot in Teams`,
                    }),
                  }),
                  (0, N.jsx)(ne, {
                    color: `accent`,
                    loading: b,
                    disabled: b,
                    onClick: () => y(),
                    children: (0, N.jsx)(f, {
                      id: `restricted.aeon.teams.sharepoint.connect`,
                      defaultMessage: `Connect`,
                      description: `Connects SharePoint to let the dot send and receive files in Microsoft Teams; this step is optional`,
                    }),
                  }),
                ],
              }),
            })
          : void 0),
      (t[16] = m),
      (t[17] = y),
      (t[18] = x),
      (t[19] = b),
      (t[20] = s),
      (t[21] = S))
    : (S = t[21]);
  let C;
  return (
    t[22] !== n || t[23] !== r || t[24] !== o || t[25] !== S
      ? ((C = (0, N.jsx)(tt, {
          conversationId: n,
          method: `teams`,
          destination: r,
          recipientName: o,
          preview: S,
        })),
        (t[22] = n),
        (t[23] = r),
        (t[24] = o),
        (t[25] = S),
        (t[26] = C))
      : (C = t[26]),
    C
  );
}
var pt, mt, N;
function P() {
  return (P = e(() => {
    ((pt = Ee()),
      S(),
      De(),
      le(),
      Oe(),
      (mt = E()),
      p(),
      Le(),
      qe(),
      Fe(),
      Be(),
      ve(),
      m(),
      ke(),
      We(),
      l(),
      $e(),
      at(),
      (N = D()));
  }))();
}
function F(e) {
  let r = (0, Dt.c)(140),
    {
      api: i,
      threadId: l,
      accountId: p,
      userId: m,
      initialLinkId: g,
      initialDisplayName: y,
      initialOriginalDisplayName: x,
      mode: S,
      onClose: w,
    } = e,
    T = i === void 0 ? ot : i,
    E = S === void 0 ? `dialog` : S,
    D = _e(a),
    le = _(),
    ue = Ae(we),
    de = Ae(be),
    fe = Ae(oe),
    me;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((me = { enabled: !1 }), (r[0] = me))
    : (me = r[0]);
  let { isFetching: ve, refetch: ye } = ie(s, p, me),
    O = ae(),
    [xe, Ee] = (0, I.useState)(g ?? ``),
    [k, De] = (0, I.useState)(x ?? y),
    Oe = (0, I.useRef)(!0),
    ke = (0, I.useRef)(null),
    Me,
    Ne;
  (r[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Me = () => (
        (Oe.current = !0),
        () => {
          ((Oe.current = !1), ke.current?.());
        }
      )),
      (Ne = []),
      (r[1] = Me),
      (r[2] = Ne))
    : ((Me = r[1]), (Ne = r[2])),
    (0, I.useEffect)(Me, Ne));
  let [Pe, Fe] = (0, I.useState)(``),
    [Le, ze] = (0, I.useState)(!1),
    [A, Be] = (0, I.useState)(null),
    Ve,
    He;
  (r[3] === A
    ? ((Ve = r[4]), (He = r[5]))
    : ((Ve = () => {
        if (A == null) return;
        let e = setTimeout(() => Be(null), 3e4);
        return () => clearTimeout(e);
      }),
      (He = [A]),
      (r[3] = A),
      (r[4] = Ve),
      (r[5] = He)),
    (0, I.useEffect)(Ve, He));
  let [We, Ge] = (0, I.useState)(null),
    qe;
  r[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((qe = { hostId: ee }), (r[6] = qe))
    : (qe = r[6]);
  let { handleAppConnectOAuthStarted: Xe, isAppConnectPending: Ze } = Ye(qe),
    { openPendingAppConnectPopup: Qe, clearPendingAppConnect: $e } = Ue(),
    tt;
  r[7] !== We || r[8] !== Ze
    ? ((tt =
        We != null &&
        Ze(We.connectorId, {
          kind: `return-to-location-state`,
          successState: {},
          failureState: {},
        })),
      (r[7] = We),
      (r[8] = Ze),
      (r[9] = tt))
    : (tt = r[9]);
  let at = tt,
    j = p != null && m != null,
    M = Re({ accountId: p, userId: m }),
    {
      data: ut,
      isFetching: pt,
      error: mt,
    } = se({ ...M, enabled: j && !at, staleTime: M.staleTime }),
    N = null;
  ue.status === `loaded` && (N = ue.structure === `personal` ? fe : de);
  let P =
      ut == null || N == null
        ? void 0
        : dt(ut, ct).filter(
            (e) =>
              e.auth_type === `OAUTH` &&
              e.owners.some((e) => e.type === `USER` && e.id === N),
          ),
    F = [`teams-orbit`, p, m, l],
    Et = Le && Pe,
    Ot = [...F, `setup`, Et || null, We?.attemptId ?? null],
    kt;
  r[10] !== A || r[11] !== Le
    ? ((kt = (e) => {
        let t = e.state.data;
        return !Le ||
          A == null ||
          e.state.status === `error` ||
          t?.personal_installation === `failed` ||
          t?.personal_installation === `reconnect` ||
          t?.connections?.some(Ct)
          ? !1
          : 2e3;
      }),
      (r[10] = A),
      (r[11] = Le),
      (r[12] = kt))
    : (kt = r[12]);
  let {
      data: R,
      isFetching: At,
      error: jt,
    } = se({
      queryKey: Ot,
      queryFn: async (e) => {
        let { signal: t } = e,
          n = await T.status(l, t, Et || void 0);
        return (n.connections?.some(wt) && O.setQueryData(F, n), n);
      },
      enabled: j && !at,
      placeholderData: Te,
      staleTime: 0,
      retry: !1,
      refetchOnWindowFocus: !1,
      refetchInterval: kt,
    }),
    z = R?.personal_installation === `failed`,
    Mt = R?.authorization_connector_id,
    Nt =
      E === `setup` &&
      R != null &&
      !R.connections?.length &&
      R.installation == null &&
      R.personal_installation !== `accepted`,
    Pt,
    Ft,
    It;
  if (r[13] !== p || r[14] !== Mt || r[15] !== m) {
    let e = n(Mt ?? ``, { includeActions: !0, productSku: `AEON` });
    ((It = se),
      (Pt = e),
      (Ft = [...e.queryKey, p, m]),
      (r[13] = p),
      (r[14] = Mt),
      (r[15] = m),
      (r[16] = Pt),
      (r[17] = Ft),
      (r[18] = It));
  } else ((Pt = r[16]), (Ft = r[17]), (It = r[18]));
  let Lt = j && Nt && Mt != null && !at,
    Rt;
  r[19] !== Pt || r[20] !== Ft || r[21] !== Lt
    ? ((Rt = {
        ...Pt,
        queryKey: Ft,
        enabled: Lt,
        staleTime: 1e4,
        retry: !1,
        select: St,
      }),
      (r[19] = Pt),
      (r[20] = Ft),
      (r[21] = Lt),
      (r[22] = Rt))
    : (Rt = r[22]);
  let { data: zt, status: Bt, error: Vt, isFetching: Ht, refetch: Ut } = It(Rt),
    B = Nt && (Mt == null || (Bt === `success` && !zt)),
    Wt = Nt ? Vt : null,
    Gt = Nt && !B && (Bt === `pending` || Ht),
    V = R?.installation?.team_id == null ? R?.installation : null,
    Kt = P?.find((e) => e.id === xe)?.id ?? ``;
  !xe && P?.length === 1 && (Kt = P[0].id);
  let H = R?.connections?.find(xt),
    U = H != null,
    qt = H,
    W = V?.user_link_id ?? qt?.user_link_id ?? Kt,
    Jt = P?.find((e) => e.id === W),
    G =
      U &&
      !R?.messaging_connection_available &&
      (Jt?.auth_status === `REAUTH_REQUIRED` ||
        R?.personal_installation === `reconnect`),
    Yt = R?.user_connections?.find((e) => e.link_id === W);
  k == null &&
    Yt?.suggested_display_name != null &&
    De(Yt.suggested_display_name);
  let Xt = Yt?.suggested_display_name ?? k ?? void 0,
    Zt =
      Xt ??
      (W
        ? void 0
        : R?.user_connections?.find((e) => e.link_id === P?.[0]?.id)
            ?.suggested_display_name),
    K =
      !U &&
      !z &&
      P != null &&
      V != null &&
      Yt == null &&
      Jt?.auth_status !== `REAUTH_REQUIRED` &&
      R?.personal_installation !== `reconnect`,
    Qt = Yt?.personal_installation_ready,
    $t =
      P != null &&
      P.length > 0 &&
      (P.length > 1 || (!!xe && !Kt)) &&
      qt == null &&
      V == null,
    en = R != null && P != null && !($t && !W) && !K && !z && !Qt,
    {
      mutate: tn,
      isPending: nn,
      error: rn,
      variables: an,
    } = h({
      mutationFn: async (e) => {
        let t = e === `messaging`,
          n = Xt?.trim() || k;
        if (!Oe.current || D.get(pe) !== p || D.get(ge) !== m)
          throw new DOMException(`Account changed`, `AbortError`);
        let r = t
          ? R?.messaging_authorization_connector_id
          : R?.authorization_connector_id;
        if (!r) return;
        if (
          (await Promise.all([
            O.cancelQueries({ queryKey: F }),
            O.cancelQueries({ queryKey: M.queryKey }),
          ]),
          !Oe.current || D.get(pe) !== p || D.get(ge) !== m)
        )
          throw new DOMException(`Account changed`, `AbortError`);
        let i = t
            ? void 0
            : {
                connectorId: r,
                productSku: `AEON`,
                oauthPresentation: e === `new-account` ? `popup` : void 0,
              },
          a,
          o = {
            scope: D,
            app: { id: r, name: `Microsoft Teams`, installUrl: null },
            appConnectOptions: i,
            queryClient: O,
            allowBrowserFallback: !1,
            onOAuthStarted: (t, o) => {
              if (!Oe.current || D.get(pe) !== p || D.get(ge) !== m) {
                (o?.preventNavigation(), o?.preopenedPopup?.close());
                return;
              }
              (O.invalidateQueries({
                queryKey: M.queryKey,
                refetchType: `none`,
              }),
                Ge({ connectorId: r, attemptId: crypto.randomUUID() }));
              let s = Xe({
                app: { id: r, name: `Microsoft Teams` },
                appConnectOptions: i,
                redirectUrl: t,
                resumeTarget: {
                  kind: `return-to-location-state`,
                  successState: {
                    orbitTeamsSetup: {
                      accountId: p,
                      userId: m,
                      threadId: l,
                      ...(n == null ? {} : { displayName: n }),
                      ...(k == null ? {} : { originalDisplayName: k }),
                      ...(e !== `new-account` && W ? { linkId: W } : {}),
                    },
                    ...(E === `setup` ? { orbitContactSetup: !0 } : {}),
                  },
                  failureState: {
                    orbitTeamsSetup: {
                      accountId: p,
                      userId: m,
                      threadId: l,
                      ...(n == null ? {} : { displayName: n }),
                      ...(k == null ? {} : { originalDisplayName: k }),
                      ...(e !== `new-account` && W ? { linkId: W } : {}),
                    },
                    ...(E === `setup` ? { orbitContactSetup: !0 } : {}),
                  },
                },
              });
              e === `new-account` &&
                s != null &&
                (a = new Promise((e, n) => {
                  let i = Qe(
                    t,
                    (t) => {
                      if (
                        ((ke.current = null),
                        $e({ oauthState: s }),
                        !Oe.current || D.get(pe) !== p || D.get(ge) !== m)
                      ) {
                        e();
                        return;
                      }
                      (Ge(null),
                        t.kind === `success` && Se(t.appId) === Se(r)
                          ? (Ee(t.linkId ?? ``),
                            Promise.all([
                              O.invalidateQueries({ queryKey: M.queryKey }),
                              O.invalidateQueries({ queryKey: F }),
                            ]).then(() => e(), n))
                          : t.kind === `cancelled`
                            ? e()
                            : n(Error(`Teams authorization failed`)));
                    },
                    o?.preopenedPopup,
                  );
                  if (i == null) {
                    e();
                    return;
                  }
                  (o?.preventNavigation(),
                    (ke.current = () => {
                      (i(), $e({ oauthState: s }), e());
                    }));
                }));
            },
            openInBrowser: bt,
          },
          s;
        if (
          ((s =
            e !== `new-account` && W && (!t || Jt != null)
              ? await d({
                  ...o,
                  linkId: W,
                  requestedScopes: t
                    ? [`User.Read`]
                    : [`User.Read`, `TeamsAppInstallation.ReadWriteForUser`],
                  fallbackUrl: ``,
                })
              : t
                ? await c(o)
                : await c({ ...o, actionNames: st })),
          s.kind === `failed`)
        )
          throw s.error ?? Error(`Teams authorization could not be started`);
        (s.kind === `connected-directly` &&
          (await Promise.all([
            O.invalidateQueries({ queryKey: M.queryKey }),
            O.invalidateQueries({ queryKey: F }),
          ])),
          await a);
      },
    }),
    on;
  r[23] !== p || r[24] !== T || r[25] !== D || r[26] !== l || r[27] !== m
    ? ((on = async (e) => {
        let t = await T.status(l);
        if (D.get(pe) !== p || D.get(ge) !== m)
          throw new DOMException(`Account changed`, `AbortError`);
        let n = t.connections?.find((t) => t.binding_id === e);
        n && (await T.disconnect(l, n.binding_id, n.binding_version));
      }),
      (r[23] = p),
      (r[24] = T),
      (r[25] = D),
      (r[26] = l),
      (r[27] = m),
      (r[28] = on))
    : (on = r[28]);
  let {
      mutate: sn,
      isPending: cn,
      error: ln,
    } = h({
      mutationFn: on,
      onSuccess: () => {
        (Fe(``),
          ze(!1),
          Be(null),
          mn(),
          O.invalidateQueries({ queryKey: F, exact: !0 }),
          O.invalidateQueries({ queryKey: [...F, `setup`] }));
      },
    }),
    {
      mutate: un,
      isPending: dn,
      error: fn,
      reset: pn,
    } = h({
      mutationFn: async () => {
        if (D.get(pe) !== p || D.get(ge) !== m)
          throw new DOMException(`Account changed`, `AbortError`);
        let e = V?.install_attempt_id || Pe || crypto.randomUUID();
        return (
          Fe(e),
          T.install(l, {
            target: `personal`,
            user_link_id: W,
            install_attempt_id: e,
            display_name: Xt?.trim() || k,
          })
        );
      },
      onSuccess: (e) => {
        (ze(!0), Be(yt), O.setQueryData(Ot, e), O.setQueryData(F, e));
      },
    }),
    mn = pn,
    q = nn || at || cn || dn,
    hn = q || !j || B || Gt || Wt != null,
    gn = !U && (mt != null || ue.status === `unavailable`),
    J = jt != null || gn || Wt != null,
    Y = !U && !z && V?.status === `accepted`,
    _n =
      J || K || z || (!U && V != null && V.status !== `pending` && !Y && !en),
    vn = gn || (jt ?? Wt ?? fn ?? rn ?? ln),
    yn = Y && !en && (A != null || At),
    bn = _n && (At || pt || ve || Ht),
    xn = q || !j || bn || B || Gt || (yn && !J);
  (!J && G && (xn ||= !R?.messaging_authorization_connector_id),
    !J &&
      !Y &&
      !U &&
      !z &&
      ((xn = xn || R == null || P == null || (!en && (At || pt))),
      (xn ||= en ? !R?.authorization_connector_id : !W && !K)));
  let Sn;
  r[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Sn = (0, L.jsx)(f, {
        id: `restricted.aeon.teams.setup.error`,
        defaultMessage: `Could not complete the request. Try again`,
        description: `An installation or connection request failed and can be retried`,
      })),
      (r[29] = Sn))
    : (Sn = r[29]);
  let Cn = Sn;
  if (jt || gn || Wt) {
    let e;
    (r[30] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, L.jsx)(f, {
          id: `restricted.aeon.teams.setup.loadFailed`,
          defaultMessage: `Could not load Teams setup. Try again`,
          description: `The request to load this dot's Teams setup failed`,
        })),
        (r[30] = e))
      : (e = r[30]),
      (Cn = e));
  } else if (fn) {
    let e;
    (r[31] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, L.jsx)(f, {
          id: `restricted.aeon.teams.setup.userUploadFailed`,
          defaultMessage: `Could not confirm the installation for your account. Check Teams before trying again`,
          description: `The user-targeted app upload failed or returned no confirmed result`,
        })),
        (r[31] = e))
      : (e = r[31]),
      (Cn = e));
  } else if (
    B ||
    (an !== `messaging` &&
      rn instanceof he &&
      rn.status === 403 &&
      Ce(rn)?.message ===
        `Selected OAuth action is disabled for this workspace`)
  ) {
    let e;
    (r[32] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, L.jsx)(f, {
          id: `restricted.aeon.teams.setup.installationDisabledByAdmin.dot`,
          defaultMessage: `Your ChatGPT workspace admin hasn't enabled dot installation in Teams. Contact them to enable it.`,
          description: `Error in the Add to Teams dialog after Continue with Microsoft is rejected because the ChatGPT workspace administrator disabled a required installation action. Asks the user to contact their ChatGPT admin, not their Microsoft administrator. No placeholders. A dot is an always-on agent; use dot as a common noun and preserve user-chosen names. Keep the singular term dot untranslated.`,
        })),
        (r[32] = e))
      : (e = r[32]),
      (Cn = e));
  } else if (z) {
    let e;
    (r[33] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, L.jsx)(f, {
          id: `restricted.aeon.teams.setup.installationFailed`,
          defaultMessage: `Teams setup is incomplete. Check its status again in a moment`,
          description: `The saved personal Teams installation is missing required information. Checking its status refreshes setup without uploading again or reconnecting Microsoft.`,
        })),
        (r[33] = e))
      : (e = r[33]),
      (Cn = e));
  }
  let wn;
  r[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((wn = (0, L.jsx)(f, {
        id: `restricted.aeon.teams.setup.installForUser`,
        defaultMessage: `Install for me`,
        description: `Uploads this dot to the signed-in user's personal Microsoft Teams apps`,
      })),
      (r[34] = wn))
    : (wn = r[34]);
  let X = wn;
  if (
    (en &&
      (X = W
        ? (0, L.jsx)(f, {
            id: `restricted.aeon.teams.setup.reauthorizeInstallation`,
            defaultMessage: `Reconnect with Microsoft`,
            description: `Reauthorizes the selected Microsoft Teams account with permission to install the dot for the user`,
          })
        : (0, L.jsx)(f, {
            id: `restricted.aeon.teams.setup.authorizeInstallation`,
            defaultMessage: `Continue with Microsoft`,
            description: `Opens Microsoft authorization to install the dot in the user's personal Teams apps`,
          })),
    E === `setup`)
  ) {
    let e;
    (r[35] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, L.jsx)(f, {
          id: `restricted.aeon.teams.add`,
          defaultMessage: `Add to Teams`,
          description: `Opens Microsoft Teams installation for this dot`,
        })),
        (r[35] = e))
      : (e = r[35]),
      (X = e));
  }
  if (G) {
    if (E === `dialog`) {
      let e;
      (r[36] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, L.jsx)(f, {
            id: `restricted.aeon.teams.setup.reconnect`,
            defaultMessage: `Reconnect Microsoft Teams`,
            description: `Reconnects the normal Microsoft Teams account so the installed dot can identify its owner's messages`,
          })),
          (r[36] = e))
        : (e = r[36]),
        (X = e));
    }
  } else if (U) {
    let e;
    (r[37] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, L.jsx)(f, {
          id: `restricted.aeon.teams.setup.open`,
          defaultMessage: `Open in Teams`,
          description: `Opens the installed dot in Microsoft Teams`,
        })),
        (r[37] = e))
      : (e = r[37]),
      (X = e));
  } else if (Y && !en) {
    let e;
    (r[38] === yn
      ? (e = r[39])
      : ((e = yn
          ? (0, L.jsx)(f, {
              id: `restricted.aeon.teams.setup.confirmingInstallation`,
              defaultMessage: `Finishing setup…`,
              description: `Shown while waiting for Teams to confirm the personal app installation`,
            })
          : (0, L.jsx)(f, {
              id: `restricted.aeon.teams.setup.checkPersonalInstallation`,
              defaultMessage: `Check status`,
              description: `Checks whether Teams has confirmed the personal app installation without uploading the app again`,
            })),
        (r[38] = yn),
        (r[39] = e)),
      (X = e));
  }
  if (_n) {
    let e;
    (r[40] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, L.jsx)(f, {
          id: `restricted.aeon.teams.setup.checkSetupStatus`,
          defaultMessage: `Check status`,
          description: `Refreshes Teams setup and connected accounts without uploading the app again`,
        })),
        (r[40] = e))
      : (e = r[40]),
      (X = e));
  }
  if (gn) {
    let e;
    (r[41] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, L.jsx)(f, {
          id: `restricted.aeon.teams.setup.refresh`,
          defaultMessage: `Try again`,
          description: `Retries loading the Teams setup`,
        })),
        (r[41] = e))
      : (e = r[41]),
      (X = e));
  }
  if (E === `setup` && (nn || at)) {
    let e;
    (r[42] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, L.jsx)(f, {
          id: `restricted.aeon.teams.setup.connecting`,
          defaultMessage: `Connecting…`,
          description: `Button status while connecting the Microsoft account for the dot's Teams setup`,
        })),
        (r[42] = e))
      : (e = r[42]),
      (X = e));
  } else if (E === `setup` && dn) {
    let e;
    (r[43] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, L.jsx)(f, {
          id: `restricted.aeon.teams.setup.installing`,
          defaultMessage: `Adding to Teams…`,
          description: `Button status while submitting the dot's personal Teams installation`,
        })),
        (r[43] = e))
      : (e = r[43]),
      (X = e));
  }
  let Tn;
  r[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Tn = (0, L.jsx)(f, {
        id: `restricted.aeon.teams.setup.cancel`,
        defaultMessage: `Cancel`,
        description: `Closes Teams setup without starting another installation`,
      })),
      (r[44] = Tn))
    : (Tn = r[44]);
  let En = Tn;
  if (G) {
    let e;
    (r[45] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, L.jsx)(f, {
          id: `restricted.aeon.teams.setup.notNow`,
          defaultMessage: `Not now`,
          description: `Closes the Microsoft Teams reconnect dialog without reconnecting the account`,
        })),
        (r[45] = e))
      : (e = r[45]),
      (En = e));
  } else if (Y) {
    let e;
    (r[46] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, L.jsx)(f, {
          id: `restricted.aeon.teams.setup.close`,
          defaultMessage: `Close`,
          description: `Closes the dialog while Teams finishes an installation already submitted`,
        })),
        (r[46] = e))
      : (e = r[46]),
      (En = e));
  }
  let Dn = (e) => {
      (e.preventDefault(),
        !xn &&
          (_n || (Y && !en)
            ? (gn && ue.status === `unavailable` && ye(),
              Wt && Ut(),
              O.invalidateQueries({ queryKey: M.queryKey }),
              O.invalidateQueries({ queryKey: F }))
            : G
              ? tn(`messaging`)
              : U && H
                ? Ke({
                    href: H.teams_url,
                    initiator: `side_panel_menu`,
                    openTarget: `external-browser`,
                  })
                : en
                  ? tn(`personal`)
                  : un()));
    },
    On;
  r[47] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((On = (0, L.jsx)(f, {
        id: `restricted.aeon.teams.setup.personalSubtitle.dot`,
        defaultMessage: `Add your dot to your personal Teams apps`,
        description: `Explains that the dialog installs a dot for the owner in Microsoft Teams. A dot is an always-on agent; use dot as a common noun and preserve user-chosen names. Keep the singular term dot untranslated.`,
      })),
      (r[47] = On))
    : (On = r[47]);
  let Z = On;
  if (G) {
    let e;
    (r[48] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, L.jsx)(f, {
          id: `restricted.aeon.teams.setup.reconnectDescription.dot`,
          defaultMessage: `Your dot is still installed. Reconnect your Teams account to keep chatting with it.`,
          description: `Explains that reconnecting the owner's Microsoft Teams account restores messaging without reinstalling the dot. A dot is an always-on agent; use dot as a common noun and preserve user-chosen names. Keep the singular term dot untranslated.`,
        })),
        (r[48] = e))
      : (e = r[48]),
      (Z = e));
  } else if (E === `setup` && P?.length === 0) {
    let e;
    (r[49] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, L.jsx)(f, {
          id: `restricted.aeon.teams.setup.personalAuthorization.dot`,
          defaultMessage: `Sign in to Microsoft to install your dot`,
          description: `Explains that the user needs to sign in to Microsoft before installing their dot in their personal Teams apps. A dot is an always-on agent; use dot as a common noun and preserve user-chosen names. Keep the singular term dot untranslated.`,
        })),
        (r[49] = e))
      : (e = r[49]),
      (Z = e));
  } else if (E === `setup`) {
    let e;
    (r[50] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, L.jsx)(f, {
          id: `restricted.aeon.teams.setup.handleAccountDescription.dot`,
          defaultMessage: `Choose the account to add your dot to Teams`,
          description: `Prompts the user to select the Microsoft account where their dot will be installed. A dot is an always-on agent. Keep the singular term dot untranslated.`,
        })),
        (r[50] = e))
      : (e = r[50]),
      (Z = e));
  }
  let kn =
      j && (R == null || (!U && P == null) || (Gt && Bt === `pending`)) && !J,
    An;
  r[51] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((An = (0, L.jsx)(f, {
        id: `restricted.aeon.teams.setup.selectAccount`,
        defaultMessage: `Select account`,
        description: `Prompts the user to choose the Microsoft Teams account where the dot will be installed`,
      })),
      (r[51] = An))
    : (An = r[51]);
  let jn;
  r[52] === tn
    ? (jn = r[53])
    : ((jn = () => tn(`new-account`)), (r[52] = tn), (r[53] = jn));
  let Mn = (0, L.jsx)(
      Tt,
      {
        mode: `setup`,
        label: An,
        value: W,
        items: (P ?? []).map(vt),
        disabled: hn || kn || V != null,
        addAccountDisabled: !R?.authorization_connector_id,
        onChange: (e) => {
          (mn(), Fe(``), ze(!1), Be(null), Ee(e), De(void 0));
        },
        onAddAccount: jn,
      },
      `account`,
    ),
    Nn =
      E === `setup` &&
      (!j ||
        B ||
        z ||
        Y ||
        U ||
        G ||
        P?.length === 0 ||
        (vn != null && (R == null || P == null))),
    Q = `connect`;
  vn || B || z
    ? (Q = `failed`)
    : K || G
      ? (Q = `reconnect`)
      : Y
        ? (Q = `pending`)
        : U && (Q = `installed`);
  let Pn =
      !G || vn || K
        ? (0, L.jsxs)(L.Fragment, {
            children: [
              j
                ? null
                : (0, L.jsx)(`p`, {
                    role: `alert`,
                    className: `text-sm text-secondary select-none`,
                    children: (0, L.jsx)(f, {
                      id: `restricted.aeon.teams.setup.accountRequired.dot`,
                      defaultMessage: `Sign in and select a ChatGPT workspace before adding your dot to Teams`,
                      description: `Teams setup needs a signed-in ChatGPT user and workspace. A dot is an always-on agent; use dot as a common noun and preserve user-chosen names. Keep the singular term dot untranslated.`,
                    }),
                  }),
              kn && E !== `setup`
                ? (0, L.jsx)(`p`, {
                    role: `status`,
                    className: `text-sm text-secondary select-none`,
                    children: (0, L.jsx)(f, {
                      id: `restricted.aeon.teams.setup.loading`,
                      defaultMessage: `Loading Teams setup…`,
                      description: `Shown while loading the dot's Teams installation and account information`,
                    }),
                  })
                : null,
              Q === `failed`
                ? (0, L.jsx)(`p`, {
                    role: `alert`,
                    className: Nn
                      ? `text-sm text-secondary select-none`
                      : `text-sm text-danger select-none`,
                    children: Cn,
                  })
                : null,
              K
                ? (0, L.jsx)(`p`, {
                    role: `alert`,
                    className: Nn
                      ? `text-sm text-secondary select-none`
                      : `text-sm text-danger select-none`,
                    children: (0, L.jsx)(f, {
                      id: `restricted.aeon.teams.setup.installationAccountConnectionMissing`,
                      defaultMessage: `No connected Microsoft account matches this Teams installation`,
                      description: `The installation has a saved Microsoft user and tenant, but no currently connected account matches both. This does not mean authentication failed.`,
                    }),
                  })
                : null,
              Y
                ? (0, L.jsx)(`p`, {
                    role: `status`,
                    className: `text-sm text-secondary select-none`,
                    children: yn
                      ? (0, L.jsx)(f, {
                          id: `restricted.aeon.teams.setup.waitingForPersonalInstallation`,
                          defaultMessage: `Microsoft accepted the upload. Waiting for Teams to confirm the installation`,
                          description: `The personal app upload was accepted and the dialog is checking for the Teams installation callback`,
                        })
                      : (0, L.jsx)(f, {
                          id: `restricted.aeon.teams.setup.personalInstallationPending`,
                          defaultMessage: `Microsoft accepted the upload but has not confirmed the installation yet. Check its status in a moment`,
                          description: `Automatic checks have stopped while the personal app installation is still awaiting confirmation; the user can check again`,
                        }),
                  })
                : null,
              E === `setup` && !Nn && (kn || (R != null && P != null))
                ? (0, L.jsx)(`div`, {
                    className: `flex w-full min-w-0 flex-wrap items-center justify-center gap-2`,
                    children:
                      Zt == null
                        ? Mn
                        : (0, L.jsx)(f, {
                            id: `restricted.aeon.teams.setup.identityInAccountGroup`,
                            defaultMessage: `{identity} <destination><preposition>in</preposition> {account}</destination>`,
                            description: `Explains where the dot is added in Microsoft Teams. identity is the fixed public Teams handle; account is a selectable Microsoft account. destination keeps the connecting word with the account, and preposition styles that word. Translators can reorder the identity and destination.`,
                            values: {
                              identity: (0, L.jsx)(
                                Je,
                                {
                                  variant: `inline`,
                                  autoSize: !0,
                                  readOnly: !0,
                                  value: Zt,
                                  "aria-label": le.formatMessage({
                                    id: `restricted.aeon.teams.setup.handle.label`,
                                    defaultMessage: `Teams handle`,
                                    description: `Accessible label for the read-only public Teams handle supplied by the selected Microsoft account`,
                                  }),
                                },
                                `identity`,
                              ),
                              destination: _t,
                              preposition: gt,
                              account: Mn,
                            },
                          }),
                  })
                : null,
              E === `dialog` && P != null && !Y && !z && !U
                ? (0, L.jsxs)(L.Fragment, {
                    children: [
                      $t
                        ? (0, L.jsx)(Tt, {
                            label: (0, L.jsx)(f, {
                              id: `restricted.aeon.teams.setup.account`,
                              defaultMessage: `Teams account`,
                              description: `Selects which saved Microsoft account will install the dot`,
                            }),
                            value: Kt,
                            items: P.map(ht) ?? [],
                            disabled: hn,
                            addAccountDisabled: !R?.authorization_connector_id,
                            onChange: (e) => {
                              (mn(),
                                Fe(``),
                                ze(!1),
                                Be(null),
                                Ee(e),
                                De(void 0));
                            },
                            onAddAccount: () => tn(`new-account`),
                          })
                        : null,
                      !$t && (Jt != null || Yt != null)
                        ? (0, L.jsxs)(`div`, {
                            className: `flex min-w-0 items-center justify-between gap-3`,
                            children: [
                              (0, L.jsx)(`p`, {
                                className: `min-w-0 truncate text-sm text-secondary select-text`,
                                children: Jt?.name ?? Yt?.name,
                              }),
                              V == null
                                ? (0, L.jsx)(ne, {
                                    type: `button`,
                                    color: `ghostSecondary`,
                                    disabled:
                                      q || !j || !R?.authorization_connector_id,
                                    onClick: () => tn(`new-account`),
                                    children: (0, L.jsx)(f, {
                                      id: `restricted.aeon.teams.setup.useAnotherAccount`,
                                      defaultMessage: `Use another account`,
                                      description: `Opens Microsoft sign-in to connect a different Teams account for the dot installation instead of reconnecting the saved account`,
                                    }),
                                  })
                                : null,
                            ],
                          })
                        : null,
                    ],
                  })
                : null,
              U && !G
                ? (0, L.jsx)(`p`, {
                    role: `status`,
                    className: `text-sm text-secondary select-none`,
                    children: (0, L.jsx)(f, {
                      id: `restricted.aeon.teams.setup.channelInstalled.dot`,
                      defaultMessage: `Your dot is installed in Teams`,
                      description: `Confirms this dot has an installed Microsoft Teams connection. A dot is an always-on agent; use dot as a common noun and preserve user-chosen names. Keep the singular term dot untranslated.`,
                    }),
                  })
                : null,
            ],
          })
        : null,
    $ = null;
  if (qt) {
    let e = E === `setup` ? `detailAction` : `dialogAction`,
      t;
    r[54] !== qt || r[55] !== sn
      ? ((t = () => sn(qt.binding_id)), (r[54] = qt), (r[55] = sn), (r[56] = t))
      : (t = r[56]);
    let n;
    r[57] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, L.jsx)(f, {
          id: `restricted.aeon.teams.setup.disconnect`,
          defaultMessage: `Disconnect`,
          description: `Removes this dot's Teams connection without uninstalling its Teams app`,
        })),
        (r[57] = n))
      : (n = r[57]);
    let i;
    (r[58] !== q || r[59] !== e || r[60] !== t
      ? ((i = (0, L.jsx)(ne, {
          type: `button`,
          color: `ghostSecondary`,
          size: e,
          disabled: q,
          onClick: t,
          children: n,
        })),
        (r[58] = q),
        (r[59] = e),
        (r[60] = t),
        (r[61] = i))
      : (i = r[61]),
      ($ = i));
  } else if (E === `dialog`) {
    let e;
    (r[62] !== q || r[63] !== En || r[64] !== w
      ? ((e = (0, L.jsx)(ne, {
          type: `button`,
          color: `secondary`,
          size: `dialogAction`,
          disabled: q,
          onClick: w,
          children: En,
        })),
        (r[62] = q),
        (r[63] = En),
        (r[64] = w),
        (r[65] = e))
      : (e = r[65]),
      ($ = e));
  }
  let Fn;
  r[66] !== q ||
  r[67] !== xn ||
  r[68] !== yn ||
  r[69] !== B ||
  r[70] !== E ||
  r[71] !== J ||
  r[72] !== bn ||
  r[73] !== X
    ? ((Fn =
        B && E !== `setup`
          ? null
          : (0, L.jsx)(ne, {
              type: `submit`,
              color: `primary`,
              size: E === `setup` ? `detailAction` : `dialogAction`,
              loading: q || bn || (yn && !J),
              disabled: xn,
              children: X,
            })),
      (r[66] = q),
      (r[67] = xn),
      (r[68] = yn),
      (r[69] = B),
      (r[70] = E),
      (r[71] = J),
      (r[72] = bn),
      (r[73] = X),
      (r[74] = Fn))
    : (Fn = r[74]);
  let In = Fn;
  if (E === `setup`) {
    if (kn && !q && V == null) {
      let e;
      return (
        r[75] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, L.jsx)(nt, {})), (r[75] = e))
          : (e = r[75]),
        e
      );
    }
    if (U && !G && !J && H?.available) {
      let e;
      r[76] === l ? (e = r[77]) : ((e = re(l)), (r[76] = l), (r[77] = e));
      let t = ut == null || N == null ? void 0 : lt(ut, Ie, N),
        n;
      r[78] !== M || r[79] !== O
        ? ((n = () => O.invalidateQueries({ queryKey: M.queryKey })),
          (r[78] = M),
          (r[79] = O),
          (r[80] = n))
        : (n = r[80]);
      let i;
      r[81] !== Xt || r[82] !== k || r[83] !== H || r[84] !== Le
        ? ((i = H.orbit_display_name ?? (Le ? Xt?.trim() || k : null)),
          (r[81] = Xt),
          (r[82] = k),
          (r[83] = H),
          (r[84] = Le),
          (r[85] = i))
        : (i = r[85]);
      let a;
      r[86] !== H || r[87] !== e || r[88] !== t || r[89] !== n || r[90] !== i
        ? ((a = (0, L.jsx)(ft, {
            conversationId: e,
            destination: H.teams_url,
            sharePointConnected: t,
            onConnected: n,
            recipientName: i,
          })),
          (r[86] = H),
          (r[87] = e),
          (r[88] = t),
          (r[89] = n),
          (r[90] = i),
          (r[91] = a))
        : (a = r[91]);
      let o;
      r[92] !== vn || r[93] !== Cn
        ? ((o = vn
            ? (0, L.jsx)(`p`, {
                role: `alert`,
                className: `text-sm text-danger select-none`,
                children: Cn,
              })
            : null),
          (r[92] = vn),
          (r[93] = Cn),
          (r[94] = o))
        : (o = r[94]);
      let s;
      return (
        r[95] !== a || r[96] !== o
          ? ((s = (0, L.jsxs)(`div`, {
              className: `flex flex-col gap-6`,
              children: [a, o],
            })),
            (r[95] = a),
            (r[96] = o),
            (r[97] = s))
          : (s = r[97]),
        s
      );
    }
    let e;
    if (Q === `pending`) {
      let t;
      (r[98] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, L.jsx)(te, { asset: je, className: `text-info` })),
          (r[98] = t))
        : (t = r[98]),
        (e = t));
    } else if (Q === `connect` || Q === `reconnect`) {
      let t;
      (r[99] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, L.jsx)(`img`, { src: et, alt: ``, width: 32, height: 32 })),
          (r[99] = t))
        : (t = r[99]),
        (e = t));
    }
    let t;
    r[100] !== Z || r[101] !== K || r[102] !== z
      ? ((t =
          z || K
            ? null
            : (0, L.jsx)(`p`, {
                className: `text-sm text-secondary select-none`,
                children: Z,
              })),
        (r[100] = Z),
        (r[101] = K),
        (r[102] = z),
        (r[103] = t))
      : (t = r[103]);
    let n = t,
      i;
    r[104] !== Z ||
    r[105] !== Q ||
    r[106] !== e ||
    r[107] !== n ||
    r[108] !== j ||
    r[109] !== $ ||
    r[110] !== Nn ||
    r[111] !== Pn
      ? ((i = Nn
          ? (0, L.jsxs)(L.Fragment, {
              children: [
                (0, L.jsx)(rt, {
                  icon: e,
                  title: (0, L.jsx)(f, {
                    id: `restricted.aeon.teams.setup.emptyStateTitle`,
                    defaultMessage: `{state, select, failed {Couldn’t set up Teams} reconnect {Reconnect Teams} pending {Waiting for Teams} installed {Teams is installed} other {Connect Teams}}`,
                    description: `Heading above the explanation in an empty Teams contact setup card`,
                    values: { state: Q },
                  }),
                  description: (0, L.jsxs)(`div`, {
                    className: `flex flex-col gap-3`,
                    children: [Pn, j && Q === `connect` ? Z : null],
                  }),
                }),
                $,
              ],
            })
          : (0, L.jsxs)(it, { description: n, children: [Pn, $] })),
        (r[104] = Z),
        (r[105] = Q),
        (r[106] = e),
        (r[107] = n),
        (r[108] = j),
        (r[109] = $),
        (r[110] = Nn),
        (r[111] = Pn),
        (r[112] = i))
      : (i = r[112]);
    let a;
    return (
      r[113] !== Dn || r[114] !== kn || r[115] !== In || r[116] !== i
        ? ((a = (0, L.jsxs)(`form`, {
            className: `flex flex-col gap-6`,
            "aria-busy": kn,
            onSubmit: Dn,
            children: [i, In],
          })),
          (r[113] = Dn),
          (r[114] = kn),
          (r[115] = In),
          (r[116] = i),
          (r[117] = a))
        : (a = r[117]),
      a
    );
  }
  let Ln;
  r[118] === w
    ? (Ln = r[119])
    : ((Ln = (e) => {
        e || w();
      }),
      (r[118] = w),
      (r[119] = Ln));
  let Rn;
  r[120] === G
    ? (Rn = r[121])
    : ((Rn = (0, L.jsx)(ce, {
        children: G
          ? (0, L.jsx)(f, {
              id: `restricted.aeon.teams.setup.reconnectTitle`,
              defaultMessage: `Reconnect Microsoft Teams`,
              description: `Title shown when an installed dot needs its owner's Microsoft Teams account to be reconnected`,
            })
          : (0, L.jsx)(f, {
              id: `restricted.aeon.teams.setup.title`,
              defaultMessage: `Add to Teams`,
              description: `Title of the Microsoft Teams installation dialog for a dot`,
            }),
      })),
      (r[120] = G),
      (r[121] = Rn));
  let zn;
  r[122] === Z
    ? (zn = r[123])
    : ((zn = (0, L.jsx)(t, { className: `select-none`, children: Z })),
      (r[122] = Z),
      (r[123] = zn));
  let Bn;
  r[124] !== Rn || r[125] !== zn
    ? ((Bn = (0, L.jsx)(u, {
        children: (0, L.jsx)(o, { title: Rn, subtitle: zn }),
      })),
      (r[124] = Rn),
      (r[125] = zn),
      (r[126] = Bn))
    : (Bn = r[126]);
  let Vn;
  r[127] === Pn
    ? (Vn = r[128])
    : ((Vn =
        Pn == null
          ? null
          : (0, L.jsx)(u, { className: `gap-3`, children: Pn })),
      (r[127] = Pn),
      (r[128] = Vn));
  let Hn;
  r[129] !== In || r[130] !== $
    ? ((Hn = (0, L.jsx)(u, {
        children: (0, L.jsxs)(b, { expandSingleButton: !1, children: [$, In] }),
      })),
      (r[129] = In),
      (r[130] = $),
      (r[131] = Hn))
    : (Hn = r[131]);
  let Un;
  r[132] !== Dn || r[133] !== Bn || r[134] !== Vn || r[135] !== Hn
    ? ((Un = (0, L.jsxs)(v, {
        as: `form`,
        onSubmit: Dn,
        children: [Bn, Vn, Hn],
      })),
      (r[132] = Dn),
      (r[133] = Bn),
      (r[134] = Vn),
      (r[135] = Hn),
      (r[136] = Un))
    : (Un = r[136]);
  let Wn;
  return (
    r[137] !== Ln || r[138] !== Un
      ? ((Wn = (0, L.jsx)(C, {
          open: !0,
          size: `compact`,
          onOpenChange: Ln,
          children: Un,
        })),
        (r[137] = Ln),
        (r[138] = Un),
        (r[139] = Wn))
      : (Wn = r[139]),
    Wn
  );
}
function ht(e) {
  return { id: e.id, display_name: e.name };
}
function gt(e) {
  return (0, L.jsx)(
    `span`,
    { className: `text-heading-lg text-tertiary select-none`, children: e },
    `preposition`,
  );
}
function _t(e) {
  return (0, L.jsx)(
    `span`,
    {
      className: `inline-flex max-w-full min-w-0 items-center gap-2`,
      children: e,
    },
    `destination`,
  );
}
function vt(e) {
  return { id: e.id, display_name: e.name };
}
function yt(e) {
  return (e ?? 0) + 1;
}
function bt(e) {
  Ke({
    disposition: ze({ browser: !0 }) ? `current-tab` : void 0,
    href: e,
    initiator: `side_panel_menu`,
    openTarget: `external-browser`,
  });
}
function xt(e) {
  return e.team_id == null && e.personal_chat_connected;
}
function St(e) {
  return (
    e.status !== `DISABLED_BY_ADMIN` &&
    st.every((t) => e.actions.some((e) => e.name === t && e.is_enabled !== !1))
  );
}
function Ct(e) {
  return e.personal_chat_connected;
}
function wt(e) {
  return e.personal_chat_connected;
}
function Tt(e) {
  let t = (0, Dt.c)(41),
    {
      label: n,
      value: r,
      items: i,
      disabled: a,
      addAccountDisabled: o,
      mode: s,
      onChange: ee,
      onAddAccount: c,
    } = e,
    l = s === void 0 ? `dialog` : s,
    u = (0, I.useId)(),
    te = l === `setup` ? `max-w-full min-w-0` : `min-w-0 flex-1`,
    d;
  t[0] !== n || t[1] !== u
    ? ((d = (0, L.jsx)(`span`, { id: u, className: `sr-only`, children: n })),
      (t[0] = n),
      (t[1] = u),
      (t[2] = d))
    : (d = t[2]);
  let re = l === `setup` ? `max-w-full` : `w-full justify-between`,
    p = l === `setup` ? `settingsSelect` : `dialogAction`,
    m;
  t[3] === l
    ? (m = t[4])
    : ((m =
        l === `setup`
          ? (0, L.jsx)(`img`, { src: et, alt: ``, width: 16, height: 16 })
          : null),
      (t[3] = l),
      (t[4] = m));
  let h;
  t[5] !== i || t[6] !== n || t[7] !== l || t[8] !== r
    ? ((h =
        i.find((e) => e.id === r)?.display_name ||
        (l === `setup` ? n : r || n)),
      (t[5] = i),
      (t[6] = n),
      (t[7] = l),
      (t[8] = r),
      (t[9] = h))
    : (h = t[9]);
  let g;
  t[10] === h
    ? (g = t[11])
    : ((g = (0, L.jsx)(`span`, { className: `truncate`, children: h })),
      (t[10] = h),
      (t[11] = g));
  let _;
  t[12] !== m || t[13] !== g
    ? ((_ = (0, L.jsxs)(`span`, {
        className: `flex min-w-0 flex-1 items-center gap-2`,
        children: [m, g],
      })),
      (t[12] = m),
      (t[13] = g),
      (t[14] = _))
    : (_ = t[14]);
  let v;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, L.jsx)(de, {})), (t[15] = v))
    : (v = t[15]);
  let y;
  t[16] !== a || t[17] !== u || t[18] !== re || t[19] !== p || t[20] !== _
    ? ((y = (0, L.jsxs)(ne, {
        className: re,
        "aria-labelledby": u,
        allowShrink: !0,
        color: `outlineSurface`,
        type: `button`,
        size: p,
        disabled: a,
        children: [_, v],
      })),
      (t[16] = a),
      (t[17] = u),
      (t[18] = re),
      (t[19] = p),
      (t[20] = _),
      (t[21] = y))
    : (y = t[21]);
  let b;
  t[22] === i ? (b = t[23]) : ((b = i.map(Et)), (t[22] = i), (t[23] = b));
  let x;
  t[24] !== ee || t[25] !== b || t[26] !== r
    ? ((x = (0, L.jsx)(T.RadioGroup, {
        value: r,
        onValueChange: ee,
        children: b,
      })),
      (t[24] = ee),
      (t[25] = b),
      (t[26] = r),
      (t[27] = x))
    : (x = t[27]);
  let S;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, L.jsx)(T.Separator, {})), (t[28] = S))
    : (S = t[28]);
  let C;
  t[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, L.jsx)(f, {
        id: `restricted.aeon.teams.setup.addAnotherAccount`,
        defaultMessage: `Add another account`,
        description: `Opens Microsoft sign-in to add a Teams account that is not in the list of saved accounts`,
      })),
      (t[29] = C))
    : (C = t[29]);
  let ie;
  t[30] !== o || t[31] !== c
    ? ((ie = (0, L.jsx)(T.Item, { disabled: o, onSelect: c, children: C })),
      (t[30] = o),
      (t[31] = c),
      (t[32] = ie))
    : (ie = t[32]);
  let ae;
  t[33] !== y || t[34] !== x || t[35] !== ie
    ? ((ae = (0, L.jsxs)(O, {
        align: `start`,
        contentWidth: `menu`,
        triggerButton: y,
        children: [x, S, ie],
      })),
      (t[33] = y),
      (t[34] = x),
      (t[35] = ie),
      (t[36] = ae))
    : (ae = t[36]);
  let w;
  return (
    t[37] !== ae || t[38] !== te || t[39] !== d
      ? ((w = (0, L.jsxs)(`div`, { className: te, children: [d, ae] })),
        (t[37] = ae),
        (t[38] = te),
        (t[39] = d),
        (t[40] = w))
      : (w = t[40]),
    w
  );
}
function Et(e) {
  return (0, L.jsx)(
    T.RadioItem,
    { value: e.id, children: e.display_name },
    e.id,
  );
}
var Dt, I, L;
function Ot() {
  return (Ot = e(() => {
    ((Dt = Ee()),
      w(),
      ye(),
      S(),
      De(),
      ue(),
      le(),
      Oe(),
      (I = E()),
      p(),
      r(),
      Ge(),
      Fe(),
      Xe(),
      Ne(),
      ve(),
      y(),
      m(),
      k(),
      x(),
      xe(),
      Ve(),
      g(),
      ke(),
      A(),
      Qe(),
      ut(),
      l(),
      fe(),
      me(),
      at(),
      j(),
      M(),
      P(),
      (L = D()));
  }))();
}
Ot();
export { F as TeamsSetupDialog };
//# sourceMappingURL=setup-dialog-fdd6edc7c40d.js.map
