import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as t,
  B5t as n,
  BPt as r,
  Bvt as i,
  FG as a,
  GJt as o,
  GL as s,
  Gvt as c,
  I1t as l,
  Ibt as u,
  KJt as d,
  Lbt as f,
  ME as p,
  Nin as m,
  O5t as h,
  Oin as g,
  PE as _,
  PG as v,
  Q5t as y,
  SDt as ee,
  Sdt as te,
  U6t as b,
  UJt as x,
  Uyt as S,
  WJt as C,
  WL as w,
  Y5t as T,
  _7t as ne,
  _Yt as re,
  bR as E,
  cfn as ie,
  d7t as ae,
  dDt as oe,
  dYt as se,
  eln as D,
  f7t as ce,
  gR as O,
  gYt as k,
  hEt as le,
  i7t as ue,
  iFt as A,
  m7t as de,
  mEt as j,
  n7t as fe,
  nTt as M,
  o9t as N,
  pDt as P,
  rFt as pe,
  rTt as me,
  s7t as he,
  sfn as F,
  tFt as I,
  tdn as ge,
  u9t as _e,
  uYt as L,
  vEt as ve,
  vYt as R,
  wdt as z,
  y7t as ye,
  zPt as B,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as be,
  $_t as xe,
  $qt as V,
  Jrt as H,
  Mqt as U,
  Qon as W,
  Qqt as Se,
  YLn as G,
  ZLn as Ce,
  eyn as we,
  hzt as Te,
  jqt as Ee,
  nIt as De,
  nyn as K,
  pzt as q,
  qrt as Oe,
} from "./app-initial-69cd8dbddec5.js";
import { Tc as ke } from "./app-primary-1a9a7a89414a.js";
function Ae() {
  return (Ae = e(() => {
    xe();
  }))();
}
async function je(
  e,
  {
    projectId: t,
    latestEditContext: n,
    projectTitle: a,
    prompt: o,
    siteEditSource: s,
    mode: c,
    workRunLocation: u,
    preferredHostId: d,
    signal: f,
  },
) {
  f.throwIfAborted();
  let p = O({ projectId: t, title: a ?? t }),
    m = `${p} `;
  o != null && (m = w(o).some((e) => e.projectId === t) ? o : `${p} ${o}`);
  let g = {
      focusComposerNonce: Date.now(),
      prefillPrompt: m,
      siteEditSource: o ? s : void 0,
    },
    _ = c === `chat` || (c === `work` && u === `cloud`);
  try {
    if (_ && n?.chatgpt_conversation_id) {
      let e = n.chatgpt_conversation_id,
        r = await i.safeGet(`/conversation/{conversation_id}`, {
          parameters: { path: { conversation_id: e } },
          signal: f,
        });
      if ((f.throwIfAborted(), !r.is_archived && !r.is_read_only))
        return {
          path: `${oe(e, { gizmoId: r.gizmo_id })}?${new URLSearchParams({ prompt: m, promptSource: `codex-app` })}`,
          state: g,
          preview: { conversationId: e, projectId: t, title: a ?? t },
        };
    } else if (
      (c === `codex` || (c === `work` && u === `local`)) &&
      n?.codex_thread_id
    ) {
      let r = h(n.codex_thread_id),
        {
          hostId: i,
          manager: o,
          thread: s,
        } = await H({
          scope: e,
          threadId: r,
          preferredHostId: d,
          requestOptions: { timeoutMs: 1e4 },
        });
      f.throwIfAborted();
      let c = s ?? (await o.readThread(r, { includeTurns: !1 })).thread;
      f.throwIfAborted();
      let u = x(e, i),
        p = await u.loadRecentConversationIds([r]);
      if ((f.throwIfAborted(), p.includes(r))) {
        let n = await u.resumeConversation(
          {
            conversationId: r,
            model: null,
            serviceTier: null,
            reasoningEffort: null,
            workspaceRoots: [c.cwd],
            useAppServerPermissionDefault: !1,
            preserveServerConfiguration: i === l,
          },
          { readResumeInputs: M(e, i) },
        );
        if ((f.throwIfAborted(), n.status !== `not-ready`))
          return {
            path: `${b(r)}?${new URLSearchParams({ hostId: i })}`,
            state: g,
            preview: {
              conversationId: r,
              hostId: i,
              projectId: t,
              title: a ?? t,
            },
          };
      }
    }
  } catch {
    f.throwIfAborted();
  }
  let v =
    o == null
      ? `${e.get(r).formatMessage({ id: `appgenConversation.editPrompt.requestChanges`, defaultMessage: `Make these changes to {siteMention}:`, description: `Prefilled prompt for editing an existing site from the Sites page. {siteMention} is the serialized Site mention and must remain intact. The user types their requested changes after the colon.` }, { siteMention: p })} `
      : m;
  return {
    path: `/`,
    state: { ...g, prefillPrompt: v, project: null, codexAppMode: c },
  };
}
async function Me(e, t, n, r) {
  let i = e.get(I);
  if (t.path === `/`) {
    let n = !1;
    if (
      (De(e, {
        ...r,
        activeProject: null,
        prefillPrompt: t.state.prefillPrompt,
        siteEditSource: t.state.siteEditSource,
        codexAppMode: t.state.codexAppMode,
        startInSidebar: !0,
        replace: !0,
        onNavigate: () => {
          n = !0;
        },
      }),
      !n)
    )
      return `blocked`;
    w(t.state.prefillPrompt ?? ``)[0];
  } else if (!A(e, t.path, { replace: !0, state: { ...r, ...t.state } }))
    return `blocked`;
  if ((t.preview != null && t.preview, n == null)) return `navigated`;
  await e.when(({ get: e }) => {
    let t = e(I);
    return t.pathname !== i.pathname || t.search !== i.search;
  });
  let a = e.get(I),
    { pathname: o, search: s = `` } = y(t.path);
  return (
    a.pathname === o &&
      (a.search ?? ``) === s &&
      K({ href: n, initiator: `sites_library`, openTarget: `in-app-browser` }),
    `navigated`
  );
}
function J() {
  return (J = e(() => {
    (R(),
      T(),
      Oe(),
      pe(),
      C(),
      me(),
      c(),
      P(),
      E(),
      we(),
      be(),
      W(),
      B(),
      S(),
      s(),
      ke());
  }))();
}
function Ne() {
  let e = (0, Pe.c)(91),
    t = de(o),
    r = ue(),
    i = re(),
    { projectId: s } = he(),
    [c] = ae(),
    l;
  e[0] === c
    ? (l = e[1])
    : ((l = c.get(`account_id`)?.trim() || null), (e[0] = c), (e[1] = l));
  let d = l,
    f;
  e[2] === c
    ? (f = e[3])
    : ((f = c.get(`conversation_id`)), (e[2] = c), (e[3] = f));
  let h = f,
    g;
  e[4] === c
    ? (g = e[5])
    : ((g = c.get(`codex_thread_id`)), (e[4] = c), (e[5] = g));
  let _ = g,
    v;
  e[6] === c ? (v = e[7]) : ((v = c.get(`hostId`)), (e[6] = c), (e[7] = v));
  let y = v,
    b;
  e[8] === c
    ? (b = e[9])
    : ((b = c.get(`browser_url`)), (e[8] = c), (e[9] = b));
  let x = b,
    S;
  e[10] === c ? (S = e[11]) : ((S = c.get(`prompt`)), (e[10] = c), (e[11] = S));
  let C = S,
    w = c.get(`site_edit_source`) === `widget` ? `widget` : void 0,
    T;
  e[12] === c ? (T = e[13]) : ((T = u(c)), (e[12] = c), (e[13] = T));
  let E = T,
    [ie, oe] = (0, Fe.useState)(null),
    { key: D, state: ce } = fe(),
    O = ie === D,
    k;
  e[14] === ce ? (k = e[15]) : ((k = ce ?? {}), (e[14] = ce), (e[15] = k));
  let A, j, M;
  e[16] === k
    ? ((A = e[17]), (j = e[18]), (M = e[19]))
    : (({ siteEditLiveUrl: A, siteEditContext: M, ...j } = k),
      (e[16] = k),
      (e[17] = A),
      (e[18] = j),
      (e[19] = M));
  let { accountId: N, userId: P, isLoading: pe } = a(),
    { accountInfoLoading: me } = ye(ee),
    F =
      N != null &&
      P != null &&
      M?.accountId === N &&
      M.userId === P &&
      M.projectId === s
        ? M
        : void 0,
    I = ye(le),
    ge = ye(ve),
    L = I ? `work` : `codex`,
    R;
  e[20] === I
    ? (R = e[21])
    : ((R = Ce({ windowType: `electron`, workModeEnabled: I })),
      (e[20] = I),
      (e[21] = R));
  let z;
  e[22] === R
    ? (z = e[23])
    : ((z = {
        enforceAccess: R,
        homeComposerMode: `work`,
        routeProjectId: null,
        selectedChatGptProjectId: null,
        selectedWorkProject: null,
      }),
      (e[22] = R),
      (e[23] = z));
  let { effectiveLocation: B, unavailableReasons: be } = ne(Te, z),
    xe = L === `work` && (be.cloud === `loading` || be.local === `loading`),
    V;
  e[24] !== N ||
  e[25] !== x ||
  e[26] !== _ ||
  e[27] !== O ||
  e[28] !== h ||
  e[29] !== F ||
  e[30] !== B ||
  e[31] !== y ||
  e[32] !== D ||
  e[33] !== A ||
  e[34] !== L ||
  e[35] !== j ||
  e[36] !== s ||
  e[37] !== C ||
  e[38] !== d ||
  e[39] !== w ||
  e[40] !== P
    ? ((V = [`site-edit`, D, N, d, P, s, L, B, A, F, j, h, _, y, x, C, w, O]),
      (e[24] = N),
      (e[25] = x),
      (e[26] = _),
      (e[27] = O),
      (e[28] = h),
      (e[29] = F),
      (e[30] = B),
      (e[31] = y),
      (e[32] = D),
      (e[33] = A),
      (e[34] = L),
      (e[35] = j),
      (e[36] = s),
      (e[37] = C),
      (e[38] = d),
      (e[39] = w),
      (e[40] = P),
      (e[41] = V))
    : (V = e[41]);
  let H = V,
    U;
  e[42] === r
    ? (U = e[43])
    : ((U = () => {
        r(`/sites`, { replace: !0 });
      }),
      (e[42] = r),
      (e[43] = U));
  let W = U,
    G;
  e[44] !== i || e[45] !== W || e[46] !== H
    ? ((G = () => {
        (i.cancelQueries({ queryKey: H, exact: !0 }), W());
      }),
      (e[44] = i),
      (e[45] = W),
      (e[46] = H),
      (e[47] = G))
    : (G = e[47]);
  let we = G,
    De = s != null && !pe && !ge && !xe && (d == null || N === d),
    K;
  e[48] !== N ||
  e[49] !== x ||
  e[50] !== _ ||
  e[51] !== O ||
  e[52] !== h ||
  e[53] !== F ||
  e[54] !== B ||
  e[55] !== E ||
  e[56] !== y ||
  e[57] !== A ||
  e[58] !== L ||
  e[59] !== j ||
  e[60] !== s ||
  e[61] !== C ||
  e[62] !== W ||
  e[63] !== t ||
  e[64] !== w
    ? ((K =
        s == null
          ? _e
          : async (e) => {
              let { signal: n } = e,
                r = E ? await te(s) : null;
              if ((n.throwIfAborted(), r != null && r.status !== `active`))
                return `unavailable`;
              let i = await je(t, {
                  projectId: s,
                  latestEditContext: E
                    ? { chatgpt_conversation_id: h, codex_thread_id: _ }
                    : F?.latestEditContext,
                  projectTitle: r?.title ?? F?.projectTitle,
                  prompt: C,
                  siteEditSource: w,
                  mode: L,
                  workRunLocation: _ != null && h == null ? `local` : B,
                  preferredHostId: y ?? void 0,
                  signal: n,
                }),
                a = F == null ? void 0 : A;
              F ?? (a = x ?? r?.current_live_url);
              let o = await Me(t, i, a, F == null ? void 0 : j);
              return (o === `delegated` && W(), o);
            }),
      (e[48] = N),
      (e[49] = x),
      (e[50] = _),
      (e[51] = O),
      (e[52] = h),
      (e[53] = F),
      (e[54] = B),
      (e[55] = E),
      (e[56] = y),
      (e[57] = A),
      (e[58] = L),
      (e[59] = j),
      (e[60] = s),
      (e[61] = C),
      (e[62] = W),
      (e[63] = t),
      (e[64] = w),
      (e[65] = K))
    : (K = e[65]);
  let q;
  e[66] !== H || e[67] !== De || e[68] !== K
    ? ((q = {
        queryKey: H,
        enabled: De,
        queryFn: K,
        retry: !1,
        staleTime: 0,
        gcTime: 0,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (e[66] = H),
      (e[67] = De),
      (e[68] = K),
      (e[69] = q))
    : (q = e[69]);
  let { data: Oe, isError: ke, isFetching: Ae, refetch: J } = se(q),
    Ne = !Ae && (ke || Oe === `blocked`);
  if (d != null && !pe && (N != null || !me) && N !== d) {
    let t;
    return (
      e[70] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Y.jsx)(Ee, {
            className: `select-none`,
            layout: `page`,
            title: (0, Y.jsx)(m, {
              id: `siteEditRoute.accountMismatch`,
              defaultMessage: `Switch accounts to edit this site`,
              description: `Heading in Codex desktop when a Site edit link belongs to another ChatGPT workspace`,
            }),
            description: (0, Y.jsx)(m, {
              id: `siteEditRoute.accountMismatchDescription`,
              defaultMessage: `Sign in to the Site’s workspace in Codex and reopen this link, or continue editing in the browser tab that opened Codex`,
              description: `Recovery guidance when Codex desktop cannot automatically switch to the workspace in a Site edit link`,
            }),
          })),
          (e[70] = t))
        : (t = e[70]),
      t
    );
  }
  if (Oe === `unavailable`) {
    let t;
    return (
      e[71] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Y.jsx)(n, { to: `/sites`, replace: !0 })), (e[71] = t))
        : (t = e[71]),
      t
    );
  }
  if (Oe === `desktop`) {
    let t;
    e[72] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Y.jsx)(m, {
          id: `siteEditRoute.desktopHandoff`,
          defaultMessage: `Continue editing in the app`,
          description: `Heading on the Site edit page after attempting to open the existing Site task in the desktop app`,
        })),
        (e[72] = t))
      : (t = e[72]);
    let n;
    e[73] === D ? (n = e[74]) : ((n = () => oe(D)), (e[73] = D), (e[74] = n));
    let r;
    e[75] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, Y.jsx)(m, {
          id: `siteEditRoute.continueInBrowser`,
          defaultMessage: `Continue editing in browser`,
          description: `Button that skips desktop handoff and continues the Site edit in a browser draft with the full edit request`,
        })),
        (e[75] = r))
      : (r = e[75]);
    let i;
    return (
      e[76] === n
        ? (i = e[77])
        : ((i = (0, Y.jsx)(Ee, {
            className: `select-none`,
            layout: `page`,
            title: t,
            actions: (0, Y.jsx)(p, {
              color: `primary`,
              onClick: n,
              children: r,
            }),
          })),
          (e[76] = n),
          (e[77] = i)),
      i
    );
  }
  if (!Ne) {
    let t;
    return (
      e[78] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Y.jsx)(Se, { fillParent: !0 })), (e[78] = t))
        : (t = e[78]),
      t
    );
  }
  let X;
  e[79] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((X = (0, Y.jsx)(`span`, {
        role: `status`,
        children: (0, Y.jsx)(m, {
          id: `siteEditRoute.error`,
          defaultMessage: `Couldn’t open the site’s conversation`,
          description: `Error heading when navigating to a conversation to edit a Site fails`,
        }),
      })),
      (e[79] = X))
    : (X = e[79]);
  let Z;
  e[80] === J ? (Z = e[81]) : ((Z = () => void J()), (e[80] = J), (e[81] = Z));
  let Ie;
  e[82] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ie = (0, Y.jsx)(m, {
        id: `siteEditRoute.retry`,
        defaultMessage: `Retry`,
        description: `Retry opening a Site's conversation after a navigation failure`,
      })),
      (e[82] = Ie))
    : (Ie = e[82]);
  let Q;
  e[83] === Z
    ? (Q = e[84])
    : ((Q = (0, Y.jsx)(p, {
        color: `secondary`,
        size: `medium`,
        onClick: Z,
        children: Ie,
      })),
      (e[83] = Z),
      (e[84] = Q));
  let Le;
  e[85] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Le = (0, Y.jsx)(m, {
        id: `siteEditRoute.back`,
        defaultMessage: `Back to Sites`,
        description: `Return to the Sites list while opening a Site's conversation or after an error`,
      })),
      (e[85] = Le))
    : (Le = e[85]);
  let $;
  e[86] === we
    ? ($ = e[87])
    : (($ = (0, Y.jsx)(p, {
        color: `ghost`,
        size: `medium`,
        onClick: we,
        children: Le,
      })),
      (e[86] = we),
      (e[87] = $));
  let Re;
  return (
    e[88] !== Q || e[89] !== $
      ? ((Re = (0, Y.jsx)(Ee, {
          className: `select-none`,
          layout: `page`,
          title: X,
          actions: (0, Y.jsxs)(Y.Fragment, { children: [Q, $] }),
        })),
        (e[88] = Q),
        (e[89] = $),
        (e[90] = Re))
      : (Re = e[90]),
    Re
  );
}
var Pe, Fe, Y;
function X() {
  return (X = e(() => {
    ((Pe = F()),
      N(),
      L(),
      k(),
      ce(),
      (Fe = ie()),
      g(),
      T(),
      t(),
      v(),
      q(),
      G(),
      _(),
      U(),
      W(),
      V(),
      ge(),
      d(),
      j(),
      z(),
      f(),
      Ae(),
      J(),
      (Y = D()));
  }))();
}
X();
export { Ne as SiteEditRoute };
//# sourceMappingURL=site-edit-route-ce4d23651ea2.js.map
