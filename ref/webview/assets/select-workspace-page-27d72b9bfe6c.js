import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  APt as r,
  DOt as i,
  Dqt as a,
  EJt as o,
  EOt as s,
  FE as c,
  GJt as l,
  Hcn as u,
  IE as d,
  JHt as f,
  KI as p,
  KJt as m,
  KNt as h,
  ME as g,
  MKt as _,
  NPt as v,
  Nin as y,
  OJt as b,
  Oin as x,
  PE as S,
  QG as C,
  Rin as w,
  Rrt as T,
  UPt as E,
  UTt as D,
  Ucn as O,
  VI as k,
  X_t as A,
  Y5t as j,
  YHt as M,
  YPt as N,
  ZRt as P,
  Z_t as F,
  _7t as ee,
  bot as te,
  cC as I,
  cfn as ne,
  dQt as L,
  eK as re,
  eln as R,
  f4t as ie,
  f7t as ae,
  hEt as oe,
  i7t as se,
  kAt as ce,
  m7t as le,
  mEt as z,
  nYt as B,
  ndn as ue,
  oC as de,
  pC as V,
  qHt as fe,
  qTt as pe,
  rYt as me,
  rdn as he,
  sfn as H,
  tdn as ge,
  vYt as _e,
  wJt as ve,
  x4t as ye,
  xOt as be,
  xot as xe,
  y7t as Se,
  zrt as Ce,
} from "./app-shared-122c56612a72.js";
import {
  C7 as we,
  D7 as Te,
  E7 as Ee,
  Fon as De,
  Hon as Oe,
  Jsn as ke,
  Lon as Ae,
  M7 as je,
  S7 as Me,
  T7 as U,
  Vsn as Ne,
  cRt as Pe,
  ecn as Fe,
  fRt as Ie,
  ixt as Le,
  j7 as Re,
  kyt as ze,
  mZt as W,
  pZt as Be,
  qsn as Ve,
  rxt as He,
  tcn as Ue,
  w7 as G,
  zsn as K,
} from "./app-initial-69cd8dbddec5.js";
function We(e) {
  let t = (0, q.c)(13),
    {
      children: n,
      onOpenChange: r,
      onStartFromScratch: i,
      onUseExistingFolder: a,
      open: o,
      triggerButton: s,
    } = e,
    c = (0, J.useRef)(!1),
    l;
  t[0] === i
    ? (l = t[1])
    : ((l = (e) => {
        c.current && ((c.current = !1), e.preventDefault(), i());
      }),
      (t[0] = i),
      (t[1] = l));
  let u;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, Y.jsx)(I.Item, {
        leftIconAsset: Ce,
        onSelect: () => {
          c.current = !0;
        },
        children: (0, Y.jsx)(y, {
          id: `projectSetup.addProjectMenu.startFromScratch`,
          defaultMessage: `Start from scratch`,
          description: `Menu item that creates a new local project folder`,
        }),
      })),
      (t[2] = u))
    : (u = t[2]);
  let d;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, Y.jsx)(y, {
        id: `projectSetup.addProjectMenu.useExistingFolder`,
        defaultMessage: `Use an existing folder`,
        description: `Menu item that opens the existing folder picker`,
      })),
      (t[3] = d))
    : (d = t[3]);
  let f;
  t[4] === a
    ? (f = t[5])
    : ((f = (0, Y.jsx)(I.Item, {
        leftIconAsset: te,
        onSelect: a,
        children: d,
      })),
      (t[4] = a),
      (t[5] = f));
  let p;
  return (
    t[6] !== n ||
    t[7] !== r ||
    t[8] !== o ||
    t[9] !== l ||
    t[10] !== f ||
    t[11] !== s
      ? ((p = (0, Y.jsxs)(de, {
          triggerButton: s,
          contentWidth: `menu`,
          onOpenChange: r,
          onCloseAutoFocus: l,
          open: o,
          children: [u, f, n],
        })),
        (t[6] = n),
        (t[7] = r),
        (t[8] = o),
        (t[9] = l),
        (t[10] = f),
        (t[11] = s),
        (t[12] = p))
      : (p = t[12]),
    p
  );
}
var q, J, Y;
function Ge() {
  return (Ge = e(() => {
    ((q = H()), xe(), T(), (J = ne()), x(), V(), (Y = R()));
  }))();
}
function Ke() {
  let e = (0, X.c)(87),
    t = le(l),
    i = se(),
    a = w(),
    o = Se(Ae) ?? `auto`,
    { data: s, isFetching: c } = Ie(),
    u = s === void 0 ? [] : s,
    d = ze(),
    p;
  e[0] === d ? (p = e[1]) : ((p = (e) => d || !A(e)), (e[0] = d), (e[1] = p));
  let m = u.filter(p).map(tt),
    { data: h, isFetching: g } = Se(pe),
    _ = lt(m),
    v = (0, Z.default)(_, et).sort($e),
    { data: y, isFetching: b } = ee(Fe, {
      params: { dirs: v },
      source: `onboarding_workspace_select`,
    }),
    { data: x, isFetching: S } = re(),
    C = Le(),
    T;
  e[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = []), (e[2] = T))
    : (T = e[2]);
  let [E, D] = (0, Q.useState)(T),
    O;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = {}), (e[3] = O))
    : (O = e[3]);
  let [k, j] = (0, Q.useState)(O),
    [P, F] = (0, Q.useState)(null),
    [te, I] = (0, Q.useState)(null),
    ne = (0, Q.useRef)(0),
    L = h?.roots,
    R = L != null && L.length > 0,
    ie = ut({ tasks: m, gitOrigins: y?.origins, codexHome: x?.codexHome }),
    ae = (0, Z.default)([...(L ?? []), ...ie, ...E], Qe).sort(Ze),
    ce;
  e[4] === h?.labels
    ? (ce = e[5])
    : ((ce = (e) => {
        let t = h?.labels?.[e]?.trim();
        return t ? { root: e, label: t } : { root: e, label: dt(e) };
      }),
      (e[4] = h?.labels),
      (e[5] = ce));
  let z = ae.map(ce),
    B = z.map(Xe),
    de;
  e[6] === k ? (de = e[7]) : ((de = (e) => k[e]), (e[6] = k), (e[7] = de));
  let V = B.filter(de),
    H =
      (B.length > 0 && V.length === B.length) ||
      (V.length > 0 && V.length < B.length && `indeterminate`),
    ge;
  (e[8] !== B || e[9] !== t || e[10] !== k || e[11] !== D || e[12] !== j
    ? ((ge = (e) => {
        D((t) => (0, Z.default)([...t, e.root], Ye));
        let r = { ...k, [e.root]: !0 };
        j(r);
        let i = B.includes(e.root),
          a = ct(r, B) + +!i,
          o = i ? B.length : B.length + 1;
        n(t, M, {
          action: `toggle_root`,
          selectedWorkspacesCount: a,
          totalWorkspacesCount: o,
          checked: !0,
        });
      }),
      (e[8] = B),
      (e[9] = t),
      (e[10] = k),
      (e[11] = D),
      (e[12] = j),
      (e[13] = ge))
    : (ge = e[13]),
    he(`workspace-root-option-picked`, ge));
  let _e;
  (e[14] !== B.length || e[15] !== t || e[16] !== F || e[17] !== I
    ? ((_e = (e) => {
        if ((F(null), e.success)) {
          (n(t, f, {
            selectedWorkspacesCount: 1,
            totalWorkspacesCount: B.length,
            autoNavigated: !1,
          }),
            I(null),
            Oe(t, Math.floor(Date.now() / 1e3)),
            t.set(Ae, `auto`));
          return;
        }
        I(e.error ?? null);
      }),
      (e[14] = B.length),
      (e[15] = t),
      (e[16] = F),
      (e[17] = I),
      (e[18] = _e))
    : (_e = e[18]),
    he(`electron-onboarding-skip-workspace-result`, _e));
  let ve;
  e[19] !== R || e[20] !== t || e[21] !== I
    ? ((ve = () => {
        (I(null),
          n(t, fe, { hasExistingWorkspaces: R, source: `onboarding_modal` }),
          ue.dispatchMessage(`electron-pick-workspace-root-option`, {
            allowMultiple: !1,
          }));
      }),
      (e[19] = R),
      (e[20] = t),
      (e[21] = I),
      (e[22] = ve))
    : (ve = e[22]);
  let ye = ve,
    xe;
  e[23] !== P || e[24] !== t || e[25] !== F || e[26] !== I
    ? ((xe = () => {
        P ??
          (I(null),
          F(`skip`),
          ue.dispatchMessage(`electron-onboarding-skip-workspace`, {
            initializeGitRepository: !t.get(oe),
          }));
      }),
      (e[23] = P),
      (e[24] = t),
      (e[25] = F),
      (e[26] = I),
      (e[27] = xe))
    : (xe = e[27]);
  let Ce = xe,
    we;
  e[28] !== B ||
  e[29] !== t ||
  e[30] !== k ||
  e[31] !== D ||
  e[32] !== j ||
  e[33] !== I
    ? ((we = (e, r) => {
        (I(null), D((t) => (0, Z.default)([...t, e], Je)));
        let i = { ...k, [e]: r };
        (j(i),
          n(t, M, {
            action: `toggle_root`,
            checked: r,
            selectedWorkspacesCount: ct(i, B),
            totalWorkspacesCount: B.length,
          }));
      }),
      (e[28] = B),
      (e[29] = t),
      (e[30] = k),
      (e[31] = D),
      (e[32] = j),
      (e[33] = I),
      (e[34] = we))
    : (we = e[34]);
  let Te = we,
    De;
  e[35] !== B || e[36] !== t || e[37] !== k || e[38] !== j || e[39] !== I
    ? ((De = (e) => {
        I(null);
        let r = { ...k };
        for (let t of B) r[t] = e;
        j(r);
        let i = ct(r, B);
        n(t, M, {
          action: `select_all`,
          checked: e,
          selectedWorkspacesCount: i,
          totalWorkspacesCount: B.length,
        });
      }),
      (e[35] = B),
      (e[36] = t),
      (e[37] = k),
      (e[38] = j),
      (e[39] = I),
      (e[40] = De))
    : (De = e[40]);
  let ke = De,
    je;
  e[41] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((je = { queryKey: [be, `paths-exist`] }), (e[41] = je))
    : (je = e[41]);
  let Me = me(je),
    U = c || g || b || S || Me > 0,
    Ne = z.length > 0,
    Pe = V.length > 0,
    W = R || ie.length > 0,
    Be = !W && !U && !Ne,
    He = (0, Q.useRef)(!1),
    Ue = (0, Q.useRef)(!1),
    G;
  e[42] !== i || e[43] !== o || e[44] !== B.length || e[45] !== L || e[46] !== t
    ? ((G = async (e, a) => {
        if (Ue.current) return;
        let s = t.get(r),
          c = s == null ? `/` : Re(`/`, s.pathname, s.search);
        Ue.current = !0;
        let l = e;
        if (
          (o === `workspace` &&
            L != null &&
            (l = (0, Z.default)([...L, ...e], qe)),
          (
            await Ve()
              .createOrSelectLocalProjects(l)
              .finally(() => {
                Ue.current = !1;
              })
          ).length === 0)
        )
          return;
        (Oe(t, Math.floor(Date.now() / 1e3)),
          n(t, f, {
            selectedWorkspacesCount: e.length,
            totalWorkspacesCount: B.length,
            autoNavigated: a,
          }),
          t.set(Ae, `auto`),
          (ne.current += 1));
        let u = t.get(r);
        (u?.key === s?.key ||
          (c === `/` &&
            u?.pathname === `/` &&
            u.search === `` &&
            u.hash === ``)) &&
          i(c, { replace: !0, state: { focusComposerNonce: ne.current } });
      }),
      (e[42] = i),
      (e[43] = o),
      (e[44] = B.length),
      (e[45] = L),
      (e[46] = t),
      (e[47] = G))
    : (G = e[47]);
  let K = G,
    We;
  e[48] === a
    ? (We = e[49])
    : ((We = a.formatMessage({
        id: `onboarding.workspace.consentError`,
        defaultMessage: `Could not add the selected folders`,
        description: `Error shown when checking or adding onboarding project folders fails`,
      })),
      (e[48] = a),
      (e[49] = We));
  let q = We,
    J;
  e[50] !== q || e[51] !== K || e[52] !== t
    ? ((J = (e) => {
        K(e, !0).catch(() =>
          t.get(N).danger(q, {
            errorAnalytics: {
              toastId: `selectWorkspacePage.autoContinueEvent`,
            },
          }),
        );
      }),
      (e[50] = q),
      (e[51] = K),
      (e[52] = t),
      (e[53] = J))
    : (J = e[53]);
  let Y = (0, Q.useEffectEvent)(J),
    Ge;
  e[54] !== Y || e[55] !== W || e[56] !== U || e[57] !== V
    ? ((Ge = () => {
        W || He.current || U || (V.length !== 0 && ((He.current = !0), Y(V)));
      }),
      (e[54] = Y),
      (e[55] = W),
      (e[56] = U),
      (e[57] = V),
      (e[58] = Ge))
    : (Ge = e[58]);
  let Ke;
  (e[59] !== W || e[60] !== U || e[61] !== V
    ? ((Ke = [W, U, V]), (e[59] = W), (e[60] = U), (e[61] = V), (e[62] = Ke))
    : (Ke = e[62]),
    (0, Q.useEffect)(Ge, Ke));
  let nt;
  e[63] !== q ||
  e[64] !== K ||
  e[65] !== P ||
  e[66] !== V ||
  e[67] !== F ||
  e[68] !== I
    ? ((nt = () => {
        (I(null),
          P ??
            (F(`continue`),
            K(V, !1)
              .catch(() => I(q))
              .finally(() => F(null))));
      }),
      (e[63] = q),
      (e[64] = K),
      (e[65] = P),
      (e[66] = V),
      (e[67] = F),
      (e[68] = I),
      (e[69] = nt))
    : (nt = e[69]);
  let it = nt,
    ot;
  return (
    e[70] !== z ||
    e[71] !== it ||
    e[72] !== ye ||
    e[73] !== Ce ||
    e[74] !== ke ||
    e[75] !== Te ||
    e[76] !== Ne ||
    e[77] !== Pe ||
    e[78] !== a ||
    e[79] !== U ||
    e[80] !== C ||
    e[81] !== P ||
    e[82] !== H ||
    e[83] !== V ||
    e[84] !== Be ||
    e[85] !== te
      ? ((ot = (0, $.jsx)(Ee, {
          children: Be
            ? (0, $.jsx)(rt, {
                isRemoteHost: C,
                handleOpenFolder: ye,
                handleSkip: Ce,
                pendingAction: P,
                skipErrorMessage: te,
              })
            : (0, $.jsx)(at, {
                isLoadingRoots: U,
                hasAvailableRoots: Ne,
                availableOptions: z,
                selectedRoots: V,
                selectAllState: H !== `indeterminate` && H,
                handleToggleSelectAll: ke,
                handleToggleWorkspace: Te,
                intl: a,
                handleOpenFolder: ye,
                hasSelectedRoots: Pe,
                isRemoteHost: C,
                handleSkip: Ce,
                pendingAction: P,
                skipErrorMessage: te,
                handleContinue: it,
              }),
        })),
        (e[70] = z),
        (e[71] = it),
        (e[72] = ye),
        (e[73] = Ce),
        (e[74] = ke),
        (e[75] = Te),
        (e[76] = Ne),
        (e[77] = Pe),
        (e[78] = a),
        (e[79] = U),
        (e[80] = C),
        (e[81] = P),
        (e[82] = H),
        (e[83] = V),
        (e[84] = Be),
        (e[85] = te),
        (e[86] = ot))
      : (ot = e[86]),
    ot
  );
}
function qe(e) {
  return b(e);
}
function Je(e) {
  return b(e);
}
function Ye(e) {
  return b(e);
}
function Xe(e) {
  return e.root;
}
function Ze(e, t) {
  return e.localeCompare(t);
}
function Qe(e) {
  return b(e);
}
function $e(e, t) {
  return e.localeCompare(t);
}
function et(e) {
  return b(e);
}
function tt(e) {
  return {
    kind: `local`,
    key: k(e.conversationId),
    at: e.createdAt,
    summary: e,
  };
}
function nt(e) {
  let t = (0, X.c)(7),
    { children: n, showIcon: r } = e,
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = r
        ? (0, $.jsx)(Be, { className: `h-10 w-10`, "aria-hidden": `true` })
        : null),
      (t[0] = r),
      (t[1] = i));
  let a, o;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, $.jsx)(y, {
        id: `electron.onboarding.workspace.title`,
        defaultMessage: `Select a project`,
        description: `Title on the desktop onboarding workspace selection page`,
      })),
      (o = (0, $.jsx)(y, {
        id: `electron.onboarding.workspace.subtitle`,
        defaultMessage: `ChatGPT will be able to edit files and run commands in selected folders`,
        description: `Subtitle on the desktop onboarding workspace selection page`,
      })),
      (t[2] = a),
      (t[3] = o))
    : ((a = t[2]), (o = t[3]));
  let s;
  return (
    t[4] !== n || t[5] !== i
      ? ((s = (0, $.jsx)(U, {
          className: `max-w-[330px]`,
          icon: i,
          textClassName: `gap-6`,
          title: a,
          subtitle: o,
          children: n,
        })),
        (t[4] = n),
        (t[5] = i),
        (t[6] = s))
      : (s = t[6]),
    s
  );
}
function rt(e) {
  let t = (0, X.c)(12),
    {
      isRemoteHost: n,
      handleOpenFolder: r,
      handleSkip: i,
      pendingAction: a,
      skipErrorMessage: o,
    } = e,
    s;
  t[0] !== r || t[1] !== i || t[2] !== n
    ? ((s = (0, $.jsx)(it, {
        className: `w-full justify-center py-2.5`,
        color: `primary`,
        isRemoteHost: n,
        onStartFromScratch: i,
        onUseExistingFolder: r,
      })),
      (t[0] = r),
      (t[1] = i),
      (t[2] = n),
      (t[3] = s))
    : (s = t[3]);
  let c;
  t[4] !== i || t[5] !== n || t[6] !== a || t[7] !== o
    ? ((c = n
        ? null
        : (0, $.jsx)(ot, {
            handleSkip: i,
            pendingAction: a,
            skipErrorMessage: o,
          })),
      (t[4] = i),
      (t[5] = n),
      (t[6] = a),
      (t[7] = o),
      (t[8] = c))
    : (c = t[8]);
  let l;
  return (
    t[9] !== s || t[10] !== c
      ? ((l = (0, $.jsx)(nt, {
          showIcon: !0,
          children: (0, $.jsxs)(`div`, {
            className: `flex w-full flex-col gap-3`,
            children: [s, c],
          }),
        })),
        (t[9] = s),
        (t[10] = c),
        (t[11] = l))
      : (l = t[11]),
    l
  );
}
function it(e) {
  let t = (0, X.c)(10),
    {
      className: n,
      color: r,
      isRemoteHost: i,
      onStartFromScratch: a,
      onUseExistingFolder: o,
      size: s,
    } = e,
    c = i ? o : void 0,
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, $.jsx)(y, {
        id: `electron.onboarding.workspace.openFolder`,
        defaultMessage: `Add project`,
        description: `Button label to add a workspace during desktop onboarding`,
      })),
      (t[0] = l))
    : (l = t[0]);
  let u;
  t[1] !== n || t[2] !== r || t[3] !== s || t[4] !== c
    ? ((u = (0, $.jsx)(g, {
        className: n,
        color: r,
        size: s,
        onClick: c,
        children: l,
      })),
      (t[1] = n),
      (t[2] = r),
      (t[3] = s),
      (t[4] = c),
      (t[5] = u))
    : (u = t[5]);
  let d = u;
  if (i) return d;
  let f;
  return (
    t[6] !== a || t[7] !== o || t[8] !== d
      ? ((f = (0, $.jsx)(We, {
          triggerButton: d,
          onStartFromScratch: a,
          onUseExistingFolder: o,
        })),
        (t[6] = a),
        (t[7] = o),
        (t[8] = d),
        (t[9] = f))
      : (f = t[9]),
    f
  );
}
function at(e) {
  let t = (0, X.c)(40),
    {
      isLoadingRoots: n,
      hasAvailableRoots: r,
      availableOptions: i,
      selectedRoots: a,
      selectAllState: o,
      handleToggleSelectAll: s,
      handleToggleWorkspace: l,
      intl: d,
      handleOpenFolder: f,
      handleContinue: p,
      hasSelectedRoots: m,
      isRemoteHost: h,
      handleSkip: _,
      pendingAction: v,
      skipErrorMessage: b,
    } = e,
    x;
  t[0] === a ? (x = t[1]) : ((x = new Set(a)), (t[0] = a), (t[1] = x));
  let S = x,
    C;
  t[2] === n
    ? (C = t[3])
    : ((C = n
        ? (0, $.jsxs)(`div`, {
            className: `flex w-full items-center justify-center gap-2 rounded-2xl border border-default px-5 py-6`,
            children: [
              (0, $.jsx)(c, { className: `h-4 w-4 text-default` }),
              (0, $.jsx)(`span`, {
                className: `text-sm text-codex-description`,
                children: (0, $.jsx)(y, {
                  id: `electron.onboarding.workspace.loading`,
                  defaultMessage: `Loading projects…`,
                  description: `Loading state while onboarding workspace options are fetched`,
                }),
              }),
            ],
          })
        : null),
      (t[2] = n),
      (t[3] = C));
  let w;
  t[4] !== i ||
  t[5] !== s ||
  t[6] !== l ||
  t[7] !== r ||
  t[8] !== d ||
  t[9] !== n ||
  t[10] !== h ||
  t[11] !== o ||
  t[12] !== S
    ? ((w = r
        ? (0, $.jsxs)(we, {
            className: u(n && `pointer-events-none opacity-50`),
            ariaLabel: d.formatMessage({
              id: `electron.onboarding.workspace.listLabel`,
              defaultMessage: `Available projects`,
              description: `Aria label for the available workspaces list during onboarding`,
            }),
            children: [
              (0, $.jsx)(G, {
                checkboxId: `workspace-root-select-all`,
                checkboxClassName: Me,
                checked: o,
                disabled: n,
                onCheckedChange: (e) => {
                  s(e);
                },
                label: (0, $.jsx)(y, {
                  id: `electron.onboarding.workspace.selectAll`,
                  defaultMessage: `Select all`,
                  description: `Checkbox label for selecting all workspaces during onboarding`,
                }),
              }),
              i.map((e, t) =>
                (0, $.jsx)(
                  st,
                  {
                    index: t,
                    isDisabled: n,
                    isSelected: S.has(e.root),
                    skipExistenceCheck: h,
                    option: e,
                    onToggle: l,
                  },
                  e.root,
                ),
              ),
            ],
          })
        : (0, $.jsx)(`div`, {
            className: `text-center text-sm text-codex-description`,
            children: (0, $.jsx)(y, {
              id: `electron.onboarding.workspace.empty`,
              defaultMessage: `Add a project to continue.`,
              description: `Empty state shown when no workspaces are selected during onboarding`,
            }),
          })),
      (t[4] = i),
      (t[5] = s),
      (t[6] = l),
      (t[7] = r),
      (t[8] = d),
      (t[9] = n),
      (t[10] = h),
      (t[11] = o),
      (t[12] = S),
      (t[13] = w))
    : (w = t[13]);
  let T;
  t[14] !== C || t[15] !== w
    ? ((T = (0, $.jsxs)(`div`, {
        className: `flex w-full flex-col gap-2`,
        children: [C, w],
      })),
      (t[14] = C),
      (t[15] = w),
      (t[16] = T))
    : (T = t[16]);
  let E;
  t[17] !== f || t[18] !== _ || t[19] !== h
    ? ((E = (0, $.jsx)(it, {
        className: `flex-1 justify-center border-default bg-transparent text-base leading-6 font-medium whitespace-nowrap enabled:hover:bg-text/5`,
        color: `outline`,
        size: `large`,
        isRemoteHost: h,
        onStartFromScratch: _,
        onUseExistingFolder: f,
      })),
      (t[17] = f),
      (t[18] = _),
      (t[19] = h),
      (t[20] = E))
    : (E = t[20]);
  let D = !m || n || v != null,
    O = v === `continue`,
    k;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, $.jsx)(y, {
        id: `electron.onboarding.workspace.continue`,
        defaultMessage: `Continue`,
        description: `Button label to continue after selecting workspaces during onboarding`,
      })),
      (t[21] = k))
    : (k = t[21]);
  let A;
  t[22] !== p || t[23] !== D || t[24] !== O
    ? ((A = (0, $.jsx)(g, {
        className: `flex-1 justify-center text-base leading-6 font-medium`,
        color: `primary`,
        size: `large`,
        disabled: D,
        loading: O,
        onClick: p,
        children: k,
      })),
      (t[22] = p),
      (t[23] = D),
      (t[24] = O),
      (t[25] = A))
    : (A = t[25]);
  let j;
  t[26] !== E || t[27] !== A
    ? ((j = (0, $.jsxs)(`div`, {
        className: `flex w-full items-center gap-4`,
        children: [E, A],
      })),
      (t[26] = E),
      (t[27] = A),
      (t[28] = j))
    : (j = t[28]);
  let M;
  t[29] !== _ || t[30] !== h || t[31] !== v || t[32] !== b
    ? ((M = h
        ? null
        : (0, $.jsx)(ot, {
            handleSkip: _,
            pendingAction: v,
            skipErrorMessage: b,
          })),
      (t[29] = _),
      (t[30] = h),
      (t[31] = v),
      (t[32] = b),
      (t[33] = M))
    : (M = t[33]);
  let N;
  t[34] !== j || t[35] !== M
    ? ((N = (0, $.jsxs)(`div`, {
        className: `flex w-full flex-col gap-3`,
        children: [j, M],
      })),
      (t[34] = j),
      (t[35] = M),
      (t[36] = N))
    : (N = t[36]);
  let P;
  return (
    t[37] !== N || t[38] !== T
      ? ((P = (0, $.jsx)(nt, {
          showIcon: !1,
          children: (0, $.jsxs)(`div`, {
            className: `flex w-full flex-col gap-4`,
            children: [T, N],
          }),
        })),
        (t[37] = N),
        (t[38] = T),
        (t[39] = P))
      : (P = t[39]),
    P
  );
}
function ot(e) {
  let t = (0, X.c)(11),
    { handleSkip: n, pendingAction: r, skipErrorMessage: i } = e,
    a;
  t[0] === i
    ? (a = t[1])
    : ((a =
        i == null
          ? null
          : (0, $.jsx)(`div`, {
              className: `text-center text-sm text-danger`,
              children: (0, $.jsx)(y, {
                id: `electron.onboarding.workspace.skip.error`,
                defaultMessage: `Couldn't create a new project: {message}`,
                description: `Error shown when creating a new project fails during onboarding`,
                values: { message: i },
              }),
            })),
      (t[0] = i),
      (t[1] = a));
  let o = r != null,
    s;
  t[2] === r
    ? (s = t[3])
    : ((s =
        r === `skip`
          ? (0, $.jsx)(y, {
              id: `electron.onboarding.workspace.skipping`,
              defaultMessage: `Creating a new project…`,
              description: `Button label shown while creating a new project during onboarding`,
            })
          : (0, $.jsx)(y, {
              id: `electron.onboarding.workspace.skip`,
              defaultMessage: `Skip`,
              description: `Button label to skip workspace selection during onboarding`,
            })),
      (t[2] = r),
      (t[3] = s));
  let c;
  t[4] !== n || t[5] !== o || t[6] !== s
    ? ((c = (0, $.jsx)(g, {
        className: `w-full justify-center text-base leading-6 font-medium`,
        color: `ghost`,
        size: `large`,
        disabled: o,
        onClick: n,
        children: s,
      })),
      (t[4] = n),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c))
    : (c = t[7]);
  let l;
  return (
    t[8] !== a || t[9] !== c
      ? ((l = (0, $.jsxs)(`div`, {
          className: `flex w-full flex-col items-center gap-2`,
          children: [a, c],
        })),
        (t[8] = a),
        (t[9] = c),
        (t[10] = l))
      : (l = t[10]),
    l
  );
}
function st(e) {
  let t = (0, X.c)(21),
    {
      index: n,
      isDisabled: r,
      isSelected: o,
      skipExistenceCheck: s,
      option: c,
      onToggle: l,
    } = e,
    u = c.root,
    d;
  t[0] === u ? (d = t[1]) : ((d = ye(u)), (t[0] = u), (t[1] = d));
  let f = d,
    p = b(u).replace(/\/+$/, ``),
    m,
    h;
  t[2] === u
    ? ((m = t[3]), (h = t[4]))
    : ((m = { hostId: a, paths: [u] }),
      (h = { existingPaths: [u] }),
      (t[2] = u),
      (t[3] = m),
      (t[4] = h));
  let g = !s,
    _;
  t[5] === g ? (_ = t[6]) : ((_ = { enabled: g }), (t[5] = g), (t[6] = _));
  let v;
  t[7] !== m || t[8] !== h || t[9] !== _
    ? ((v = { params: m, placeholderData: h, queryConfig: _ }),
      (t[7] = m),
      (t[8] = h),
      (t[9] = _),
      (t[10] = v))
    : (v = t[10]);
  let { data: y } = i(`paths-exist`, v);
  if (
    !(s || (y?.existingPaths ?? []).some((e) => b(e).replace(/\/+$/, ``) === p))
  )
    return null;
  let x = `workspace-root-${n}`,
    S;
  t[11] !== l || t[12] !== u
    ? ((S = (e) => {
        l(u, e);
      }),
      (t[11] = l),
      (t[12] = u),
      (t[13] = S))
    : (S = t[13]);
  let C;
  return (
    t[14] !== x ||
    t[15] !== f ||
    t[16] !== r ||
    t[17] !== o ||
    t[18] !== c.label ||
    t[19] !== S
      ? ((C = (0, $.jsx)(G, {
          checkboxId: x,
          checkboxClassName: Me,
          checked: o,
          disabled: r,
          onCheckedChange: S,
          label: c.label,
          description: f,
        })),
        (t[14] = x),
        (t[15] = f),
        (t[16] = r),
        (t[17] = o),
        (t[18] = c.label),
        (t[19] = S),
        (t[20] = C))
      : (C = t[20]),
    C
  );
}
function ct(e, t) {
  let n = 0;
  for (let r of t) e[r] && (n += 1);
  return n;
}
function lt(e) {
  let t = [];
  return (
    (e ?? []).forEach((e) => {
      switch (e.kind) {
        case `local`: {
          let n =
            e.summary?.cwd ??
            e.pendingWorktree?.startConversationParamsInput?.cwd ??
            e.pendingWorktree?.sourceWorkspaceRoot;
          n && t.push(n);
          return;
        }
        case `remote`:
          return;
      }
    }),
    t
  );
}
function ut({ tasks: e, gitOrigins: t, codexHome: n }) {
  let r = lt(e);
  if (r.length === 0) return [];
  let i = t ?? [],
    a = r
      .map((e) => {
        let t = K(e, i);
        return !t?.root || !L(t.root, n)
          ? e
          : (i.reduce(
              (e, r) =>
                !t.originUrl || r.originUrl !== t.originUrl || L(r.root, n)
                  ? e
                  : e
                    ? r.root.length > e.length
                      ? r.root
                      : e
                    : r.root,
              null,
            ) ?? t.root);
      })
      .filter((e) => !!e);
  return (0, Z.default)(a, (e) => b(e).replace(/\/+$/, ``));
}
function dt(e) {
  return ve(e);
}
var X, Z, Q, $;
function ft() {
  return (ft = e(() => {
    ((X = H()),
      _(),
      B(),
      O(),
      (Z = t(ce(), 1)),
      ae(),
      _e(),
      ie(),
      (Q = ne()),
      x(),
      j(),
      Pe(),
      F(),
      S(),
      d(),
      E(),
      Ue(),
      C(),
      He(),
      W(),
      ge(),
      v(),
      De(),
      je(),
      P(),
      Ge(),
      ke(),
      Ne(),
      m(),
      D(),
      z(),
      h(),
      p(),
      o(),
      s(),
      Te(),
      ($ = R()));
  }))();
}
ft();
export { Ke as SelectWorkspacePage };
//# sourceMappingURL=select-workspace-page-27d72b9bfe6c.js.map
