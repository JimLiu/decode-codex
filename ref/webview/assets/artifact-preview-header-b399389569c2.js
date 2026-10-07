import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $b as t,
  $k as n,
  A4 as r,
  Ax as i,
  Bct as a,
  Bzt as o,
  D$ as s,
  EJt as c,
  EVt as l,
  Ein as u,
  Ev as d,
  GJt as f,
  HMt as p,
  Hct as m,
  I1t as h,
  KJt as g,
  KNt as _,
  ME as ee,
  MKt as v,
  Nin as y,
  Oin as b,
  P$ as x,
  PE as S,
  QT as te,
  Rin as ne,
  UPt as C,
  Uct as w,
  Vct as T,
  WMt as re,
  XT as E,
  YPt as ie,
  _7t as ae,
  _E as D,
  cC as O,
  cfn as oe,
  eA as k,
  eln as se,
  ex as ce,
  f7t as le,
  hE as ue,
  hx as de,
  j4 as fe,
  jx as pe,
  k$ as me,
  m7t as he,
  mx as ge,
  o6 as _e,
  oC as ve,
  pC as ye,
  qNt as be,
  rx as xe,
  sfn as Se,
  vYt as Ce,
  vtt as A,
  wJt as we,
  y7t as Te,
  yJt as Ee,
} from "./app-shared-122c56612a72.js";
import {
  $ct as De,
  Bzt as Oe,
  CB as ke,
  Qct as Ae,
  Ust as je,
  Xst as j,
  Zct as Me,
  alt as Ne,
  dS as Pe,
  ecn as Fe,
  elt as Ie,
  eyn as M,
  fS as N,
  nyn as P,
  olt as Le,
  tcn as F,
  wB as Re,
  za as ze,
  zzt as I,
} from "./app-initial-69cd8dbddec5.js";
import { Mg as L, Ng as Be } from "./app-primary-1a9a7a89414a.js";
import {
  a as Ve,
  i as He,
  o as Ue,
  r as We,
  t as Ge,
} from "./open-in-google-drive-menu-item-992b985f9b0d.js";
import {
  n as R,
  r as Ke,
  t as qe,
} from "./save-cloud-file-copy-14619f801fbd.js";
import { n as z, r as Je, t as Ye } from "./use-target-apps-5013b9db96d7.js";
import { n as B, r as Xe } from "./artifact-originating-turn-5e432d9a35ec.js";
function Ze(e) {
  let o = (0, nt.c)(143),
    {
      analyticsContext: c,
      artifactKind: d,
      children: p,
      cwd: g,
      disabled: _,
      downloadAnalyticsMetadata: v,
      environmentId: b,
      getAnalyticsContext: x,
      hostId: S,
      libraryBreadcrumb: te,
      tooltipBreadcrumb: C,
      onDownload: w,
      onDownloadAttempt: T,
      onBeforeFileAction: E,
      onBeforeOpen: ae,
      getCurrentFile: D,
      readUploadFile: oe,
      path: k,
      tabId: se,
      persistPreferredTarget: ce,
      showDownloadAction: le,
      showLabel: pe,
      title: ye,
      variant: Se,
      renderTitleMenu: Ce,
      renderMenuItems: A,
      open: ke,
      onOpenChange: je,
    } = e,
    j = g === void 0 ? null : g,
    Ne = ce !== void 0 && ce,
    Fe = le === void 0 || le,
    Ie = pe !== void 0 && pe,
    M = Se === void 0 ? `default` : Se,
    N = he(f),
    P = he(s),
    Le = Te(Pe),
    F = ne(),
    ze = be(S),
    I = S === h,
    [L, Be] = (0, H.useState)(!1),
    [He, Ue] = (0, H.useState)(!1),
    R = ke ?? He,
    z;
  o[0] !== ke || o[1] !== je
    ? ((z = (e) => {
        (ke ?? Ue(e), je?.(e));
      }),
      (o[0] = ke),
      (o[1] = je),
      (o[2] = z))
    : (z = o[2]);
  let B = z,
    [Xe, Ze] = (0, H.useState)(!1),
    V;
  o[3] === S ? (V = o[4]) : ((V = { hostId: S }), (o[3] = S), (o[4] = V));
  let {
      clearConnectingApp: it,
      connectingApp: at,
      handleAppConnectOAuthStarted: ot,
      handleConnectApp: st,
    } = Re(V),
    ct;
  o[5] === D
    ? (ct = o[6])
    : ((ct = D == null ? void 0 : async () => (await D()).path),
      (o[5] = D),
      (o[6] = ct));
  let W = ct,
    lt;
  o[7] !== j || o[8] !== W || o[9] !== S || o[10] !== k
    ? ((lt = { cwd: j, getOpenPath: W, hostId: S, openPath: k }),
      (o[7] = j),
      (o[8] = W),
      (o[9] = S),
      (o[10] = k),
      (o[11] = lt))
    : (lt = o[11]);
  let {
      canLoadTargets: ut,
      preferredTarget: dt,
      targets: ft,
      availableTargets: pt,
      mode: mt,
      hasLoadedTargets: ht,
      isLoadingTargets: gt,
      open: _t,
    } = Je(lt),
    vt = we(k),
    yt;
  o[12] !== j || o[13] !== k
    ? ((yt = j ?? Ee(k)), (o[12] = j), (o[13] = k), (o[14] = yt))
    : (yt = o[14]);
  let bt = yt,
    xt = Ae({
      targets: ft,
      availableTargets: pt,
      includeHiddenTargets: !0,
      mode: mt,
    }),
    G = I
      ? null
      : De({
          preferredTarget: dt,
          targets: ft,
          availableTargets: pt,
          mode: mt,
        }),
    St = xt.filter($e),
    Ct = re(`2546594521`),
    wt;
  o[15] === k ? (wt = o[16]) : ((wt = Ve(k)), (o[15] = k), (o[16] = wt));
  let Tt = wt,
    Et = !Ct && Tt != null,
    Dt;
  o[17] === F
    ? (Dt = o[18])
    : ((Dt = F.formatMessage({
        id: `artifactTab.preview.open`,
        defaultMessage: `Open`,
        description: `Button label that opens an artifact`,
      })),
      (o[17] = F),
      (o[18] = Dt));
  let Ot = Dt,
    kt;
  o[19] === E
    ? (kt = o[20])
    : ((kt = (e) => {
        let t = E?.();
        if (t == null) {
          e();
          return;
        }
        Promise.resolve(t).then((t) => {
          t !== !1 && e();
        }, Qe);
      }),
      (o[19] = E),
      (o[20] = kt));
  let K = kt,
    At;
  o[21] !== D ||
  o[22] !== S ||
  o[23] !== F ||
  o[24] !== ae ||
  o[25] !== k ||
  o[26] !== K ||
  o[27] !== N
    ? ((At = (e) => {
        K(() => {
          let t = () => {
              if (D == null) {
                e({ hostId: S, path: k });
                return;
              }
              D()
                .then(e)
                .catch(() => {
                  N.get(ie).danger(
                    F.formatMessage({
                      id: `artifactTab.preview.exportFailure`,
                      defaultMessage: `Could not export artifact`,
                      description: `Error shown when preparing the current artifact for another app fails`,
                    }),
                    {
                      errorAnalytics: {
                        toastId: `artifactTab.preview.exportFailure`,
                      },
                    },
                  );
                });
            },
            n = ae?.();
          if (n == null) {
            t();
            return;
          }
          Promise.resolve(n).then(t, t);
        });
      }),
      (o[21] = D),
      (o[22] = S),
      (o[23] = F),
      (o[24] = ae),
      (o[25] = k),
      (o[26] = K),
      (o[27] = N),
      (o[28] = At))
    : (At = o[28]);
  let q = At,
    jt;
  o[29] !== j || o[30] !== b || o[31] !== q || o[32] !== P || o[33] !== N
    ? ((jt = () => {
        q((e) => {
          N.get(Oe).mutate({
            cwd: j,
            conversationId: me(P.value) ?? void 0,
            environmentId: b,
            hostId: e.hostId,
            path: e.path,
            target: `fileManager`,
          });
        });
      }),
      (o[29] = j),
      (o[30] = b),
      (o[31] = q),
      (o[32] = P),
      (o[33] = N),
      (o[34] = jt))
    : (jt = o[34]);
  let Mt = jt,
    Nt;
  o[35] !== b || o[36] !== _t || o[37] !== q
    ? ((Nt = (e, t) => {
        q((n) => {
          _t(e.target, {
            appPath: e.appPath,
            environmentId: b,
            path: n.path,
            persistPreferred: t && Me(e),
          });
        });
      }),
      (o[35] = b),
      (o[36] = _t),
      (o[37] = q),
      (o[38] = Nt))
    : (Nt = o[38]);
  let Pt = Nt,
    Ft;
  o[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ft = () => {
        Be(!0);
      }),
      (o[39] = Ft))
    : (Ft = o[39]);
  let J = Ft,
    It;
  o[40] !== ut ||
  o[41] !== j ||
  o[42] !== D ||
  o[43] !== W ||
  o[44] !== ht ||
  o[45] !== S ||
  o[46] !== I ||
  o[47] !== gt ||
  o[48] !== k ||
  o[49] !== L
    ? ((It =
        !I && ut && (L || (D == null && (!ht || gt)))
          ? (0, U.jsx)(Ye, {
              cwd: j,
              getOpenPath: W,
              delayMs: L ? 0 : rt,
              hostId: S,
              openPath: k,
            })
          : null),
      (o[40] = ut),
      (o[41] = j),
      (o[42] = D),
      (o[43] = W),
      (o[44] = ht),
      (o[45] = S),
      (o[46] = I),
      (o[47] = gt),
      (o[48] = k),
      (o[49] = L),
      (o[50] = It))
    : (It = o[50]);
  let Lt = It,
    Rt = ut && L && gt,
    zt = Rt || St.length > 0 || Et,
    Bt =
      G == null
        ? Ot
        : F.formatMessage(
            {
              id: `artifactTab.preview.openPrimaryTarget.tooltip`,
              defaultMessage: `Open in {target}`,
              description: `Tooltip for opening an artifact in the primary app`,
            },
            { target: G.label },
          ),
    Vt;
  o[51] === F
    ? (Vt = o[52])
    : ((Vt = F.formatMessage({
        id: `artifactTab.preview.openOptions`,
        defaultMessage: `Open options`,
        description: `Tooltip and accessible label for opening the artifact open options menu`,
      })),
      (o[51] = F),
      (o[52] = Vt));
  let Ht = Vt,
    Ut;
  o[53] !== j ||
  o[54] !== v ||
  o[55] !== b ||
  o[56] !== ze ||
  o[57] !== S ||
  o[58] !== F ||
  o[59] !== I ||
  o[60] !== w ||
  o[61] !== k ||
  o[62] !== P ||
  o[63] !== N
    ? ((Ut =
        w ??
        (I
          ? async () => {
              await Ke(
                N,
                qe(N, {
                  conversationId: me(P.value) ?? void 0,
                  cwd: j,
                  environmentId: b,
                  path: k,
                }),
              );
            }
          : void 0) ??
        (n?.workspaceFiles?.saveCopy == null
          ? void 0
          : () => {
              if (v != null) {
                tt({
                  scope: P,
                  analyticsMetadata: v,
                  downloadFailureLabel: F.formatMessage({
                    id: `artifactTab.preview.downloadFailure`,
                    defaultMessage: `Could not download artifact`,
                    description: `Error shown when an artifact download fails`,
                  }),
                  hostId: S,
                  hostKind: ze.kind,
                  path: k,
                });
                return;
              }
              n.workspaceFiles?.saveCopy?.({ hostId: S, path: k }).catch(() => {
                N.get(ie).danger(
                  F.formatMessage({
                    id: `artifactTab.preview.downloadFailure`,
                    defaultMessage: `Could not download artifact`,
                    description: `Error shown when an artifact download fails`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `artifactTab.preview.downloadFailure`,
                    },
                  },
                );
              });
            })),
      (o[53] = j),
      (o[54] = v),
      (o[55] = b),
      (o[56] = ze),
      (o[57] = S),
      (o[58] = F),
      (o[59] = I),
      (o[60] = w),
      (o[61] = k),
      (o[62] = P),
      (o[63] = N),
      (o[64] = Ut))
    : (Ut = o[64]);
  let Wt = Ut,
    Gt;
  o[65] !== Wt ||
  o[66] !== S ||
  o[67] !== F ||
  o[68] !== T ||
  o[69] !== k ||
  o[70] !== K ||
  o[71] !== N
    ? ((Gt =
        Wt == null
          ? void 0
          : () => {
              (T?.(),
                K(() => {
                  Promise.resolve(Wt({ hostId: S, path: k })).catch(() => {
                    N.get(ie).danger(
                      F.formatMessage({
                        id: `artifactTab.preview.downloadFailure`,
                        defaultMessage: `Could not download artifact`,
                        description: `Error shown when an artifact download fails`,
                      }),
                      {
                        errorAnalytics: {
                          toastId: `artifactTab.preview.downloadFailure`,
                        },
                      },
                    );
                  });
                }));
            }),
      (o[65] = Wt),
      (o[66] = S),
      (o[67] = F),
      (o[68] = T),
      (o[69] = k),
      (o[70] = K),
      (o[71] = N),
      (o[72] = Gt))
    : (Gt = o[72]);
  let Y = Gt,
    X = I
      ? (0, U.jsx)(O.Item, { onSelect: Mt, children: Ot })
      : (0, U.jsxs)(U.Fragment, {
          children: [
            D == null &&
              Le?.({ hostId: S, path: k, tabId: se, withPreparedFile: q }),
            St.map((e) =>
              (0, U.jsx)(
                O.Item,
                {
                  leftIcon: (0, U.jsx)(ge, {
                    size: M === `title` ? `base` : `sm`,
                    children: (0, U.jsx)(`img`, {
                      alt: ``,
                      src: e.icon,
                      className: `size-full`,
                    }),
                  }),
                  onSelect: () => {
                    (Pt(e, Ne), B(!1));
                  },
                  children: e.label,
                },
                e.id,
              ),
            ),
            Rt
              ? (0, U.jsx)(O.Message, {
                  compact: !0,
                  children: (0, U.jsx)(y, {
                    id: `artifactTab.preview.loadingAvailableApps`,
                    defaultMessage: `Loading available apps…`,
                    description: `Dropdown item shown while loading apps that can open an artifact`,
                  }),
                })
              : null,
            Tt == null
              ? null
              : (0, U.jsx)(We, {
                  analyticsClickSource:
                    l.CODEX_GOOGLE_WORKSPACE_RESOURCE_CLICK_SOURCE_ARTIFACT_PREVIEW_EXPORT_MENU,
                  analyticsContext: c,
                  getAnalyticsContext: x,
                  handleConnectApp: st,
                  hostId: S,
                  iconSize: M === `title` ? `base` : `sm`,
                  isOpening: Xe,
                  keepOpenWhileOpening: !0,
                  onCloseDropdown: () => {
                    B(!1);
                  },
                  onOpeningChange: Ze,
                  onBeforeFileRead: E,
                  ...(oe == null
                    ? { path: k }
                    : { readUploadFile: oe, sourceId: k, targetType: Tt }),
                  title: vt,
                }),
            oe == null || ut
              ? (0, U.jsxs)(U.Fragment, {
                  children: [
                    zt ? (0, U.jsx)(O.Separator, {}) : null,
                    (0, U.jsx)(O.Item, {
                      onSelect: () => {
                        (Mt(), B(!1));
                      },
                      children: (0, U.jsx)(y, {
                        id: `artifactTab.preview.openInFolder`,
                        defaultMessage: `Open in folder`,
                        description: `Dropdown item for revealing an artifact in the system file manager`,
                      }),
                    }),
                  ],
                })
              : null,
            D == null && L && bt != null
              ? (0, U.jsx)(et, {
                  onSelect: () => B(!1),
                  cwd: bt,
                  hostId: S,
                  path: k,
                })
              : null,
          ],
        }),
    Kt;
  o[73] !== _ || o[74] !== Y || o[75] !== M
    ? ((Kt =
        Y == null
          ? null
          : (0, U.jsx)(O.Item, {
              disabled: _,
              leftIcon:
                M === `title`
                  ? (0, U.jsx)(ue, { icon: { 16: r, 20: fe } })
                  : void 0,
              onSelect: Y,
              children:
                M === `title`
                  ? (0, U.jsx)(y, {
                      id: `artifactTab.preview.downloadTitleMenu`,
                      defaultMessage: `Download`,
                      description: `Title menu action for saving an artifact to a user-selected location`,
                    })
                  : (0, U.jsx)(y, {
                      id: `artifactTab.preview.downloadCopy`,
                      defaultMessage: `Save as…`,
                      description: `Dropdown item for saving an artifact to a user-selected location`,
                    }),
            })),
      (o[73] = _),
      (o[74] = Y),
      (o[75] = M),
      (o[76] = Kt))
    : (Kt = o[76]);
  let qt = Kt,
    Jt = Fe ? qt : null,
    Yt;
  o[77] !== p || o[78] !== X || o[79] !== Jt
    ? ((Yt = (0, U.jsxs)(U.Fragment, { children: [X, Jt, p] })),
      (o[77] = p),
      (o[78] = X),
      (o[79] = Jt),
      (o[80] = Yt))
    : (Yt = o[80]);
  let Xt = Yt,
    Zt;
  o[81] !== A || o[82] !== Xt
    ? ((Zt = A == null ? Xt : A(Xt)), (o[81] = A), (o[82] = Xt), (o[83] = Zt))
    : (Zt = o[83]);
  let Z = Zt,
    Q;
  if (M === `title`) {
    let e;
    o[84] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, U.jsx)(ue, { icon: { assets: { 16: m, 20: a } } })),
        (o[84] = e))
      : (e = o[84]);
    let n;
    o[85] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, U.jsx)(y, {
          id: `artifactTab.preview.openIn`,
          defaultMessage: `Open in`,
          description: `Button that opens the menu of apps and export actions for an artifact`,
        })),
        (o[85] = n))
      : (n = o[85]);
    let i;
    o[86] !== _ || o[87] !== X
      ? ((i = (0, U.jsx)(de, {
          leftIcon: e,
          disabled: _,
          label: n,
          children: X,
        })),
        (o[86] = _),
        (o[87] = X),
        (o[88] = i))
      : (i = o[88]);
    let s = Fe ? qt : null,
      c;
    o[89] !== p || o[90] !== i || o[91] !== s
      ? ((c = (0, U.jsxs)(U.Fragment, { children: [i, s, p] })),
        (o[89] = p),
        (o[90] = i),
        (o[91] = s),
        (o[92] = c))
      : (c = o[92]);
    let l = c,
      f;
    o[93] === B
      ? (f = o[94])
      : ((f = (e) => {
          (B(e), e && J());
        }),
        (o[93] = B),
        (o[94] = f));
    let h = {
      artifactKind: d,
      fileName: vt,
      libraryBreadcrumb: te,
      tooltipBreadcrumb: C,
      title: ye ?? vt,
      open: R,
      onOpenChange: f,
      children: A == null ? l : A(l),
    };
    Q =
      Ce == null
        ? (0, U.jsx)(t, { ...h })
        : Ce({
            ...h,
            openIn: {
              label: (0, U.jsx)(y, {
                id: `artifactTab.preview.openIn`,
                defaultMessage: `Open in`,
                description: `Button that opens the menu of apps and export actions for an artifact`,
              }),
              icon: (0, U.jsx)(ue, { icon: { assets: { 16: m, 20: a } } }),
              disabled: _,
              children: X,
            },
            downloadAction:
              Fe && Y != null
                ? {
                    id: `artifact-download`,
                    enabled: !_,
                    message: u({
                      id: `artifactTab.preview.downloadTitleMenu`,
                      defaultMessage: `Download`,
                      description: `Title menu action for saving an artifact to a user-selected location`,
                    }),
                    icon: (0, U.jsx)(ue, { icon: { 16: r, 20: fe } }),
                    onSelect: Y,
                  }
                : null,
          });
  } else if (M === `menu`) {
    let e;
    o[95] === B
      ? (e = o[96])
      : ((e = (e) => {
          (B(e), e && J());
        }),
        (o[95] = B),
        (o[96] = e));
    let t, n;
    o[97] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, U.jsx)(y, {
          id: `artifactTab.preview.openIn`,
          defaultMessage: `Open in`,
          description: `Button that opens the menu of apps and export actions for an artifact`,
        })),
        (n = (0, U.jsx)(_e, {})),
        (o[97] = t),
        (o[98] = n))
      : ((t = o[97]), (n = o[98]));
    let r;
    o[99] === _
      ? (r = o[100])
      : ((r = (0, U.jsxs)(ee, {
          className: `pointer-events-auto shrink-0`,
          color: `outline`,
          size: `toolbar`,
          disabled: _,
          onFocus: J,
          onMouseEnter: J,
          children: [t, n],
        })),
        (o[99] = _),
        (o[100] = r));
    let i;
    (o[101] !== R || o[102] !== Z || o[103] !== e || o[104] !== r
      ? ((i = (0, U.jsx)(ve, {
          align: `end`,
          surface: `opaque`,
          open: R,
          onOpenChange: e,
          triggerButton: r,
          children: Z,
        })),
        (o[101] = R),
        (o[102] = Z),
        (o[103] = e),
        (o[104] = r),
        (o[105] = i))
      : (i = o[105]),
      (Q = i));
  } else {
    let e = `toolbar`;
    M === `imageTools`
      ? (e = `imageToolbar`)
      : M === `compact` && (e = `composerSm`);
    let t = M === `viewer` ? xe : i,
      n = M === "default" ? `outline` : `ghostActive`,
      r = G == null ? Ot : Bt,
      a;
    o[106] === B
      ? (a = o[107])
      : ((a = (e) => {
          (B(e), e && J());
        }),
        (o[106] = B),
        (o[107] = a));
    let s;
    o[108] !== Mt || o[109] !== Pt || o[110] !== G
      ? ((s = () => {
          if (G == null) {
            Mt();
            return;
          }
          Pt(G, !1);
        }),
        (o[108] = Mt),
        (o[109] = Pt),
        (o[110] = G),
        (o[111] = s))
      : (s = o[111]);
    let c;
    o[112] === G
      ? (c = o[113])
      : ((c =
          G == null
            ? null
            : (0, U.jsx)(`img`, {
                alt: ``,
                src: G.icon,
                className: `icon-sm`,
              })),
        (o[112] = G),
        (o[113] = c));
    let l;
    o[114] !== G || o[115] !== Ie
      ? ((l =
          G == null || Ie
            ? (0, U.jsx)(`span`, {
                className: `whitespace-nowrap`,
                children: (0, U.jsx)(y, {
                  id: `artifactTab.preview.open`,
                  defaultMessage: `Open`,
                  description: `Button label that opens an artifact`,
                }),
              })
            : null),
        (o[114] = G),
        (o[115] = Ie),
        (o[116] = l))
      : (l = o[116]);
    let u;
    o[117] !== c || o[118] !== l
      ? ((u = (0, U.jsxs)(`span`, {
          className: `flex items-center gap-1.5`,
          children: [c, l],
        })),
        (o[117] = c),
        (o[118] = l),
        (o[119] = u))
      : (u = o[119]);
    let d;
    (o[120] !== t ||
    o[121] !== e ||
    o[122] !== _ ||
    o[123] !== R ||
    o[124] !== Z ||
    o[125] !== Ht ||
    o[126] !== Bt ||
    o[127] !== n ||
    o[128] !== r ||
    o[129] !== a ||
    o[130] !== s ||
    o[131] !== u
      ? ((d = (0, U.jsx)(t, {
          color: n,
          size: e,
          className: `shrink-0`,
          disabled: _,
          dropdownOpen: R,
          dropdownAlign: `end`,
          dropdownContentClassName: `pt-2`,
          primaryAriaLabel: r,
          secondaryAriaLabel: Ht,
          secondaryTooltipContent: Ht,
          tooltipContent: Bt,
          dropdownContent: Z,
          onFocus: J,
          onMouseEnter: J,
          onDropdownOpenChange: a,
          onClick: s,
          children: u,
        })),
        (o[120] = t),
        (o[121] = e),
        (o[122] = _),
        (o[123] = R),
        (o[124] = Z),
        (o[125] = Ht),
        (o[126] = Bt),
        (o[127] = n),
        (o[128] = r),
        (o[129] = a),
        (o[130] = s),
        (o[131] = u),
        (o[132] = d))
      : (d = o[132]),
      (Q = d));
  }
  let $;
  o[133] !== Et ||
  o[134] !== it ||
  o[135] !== at ||
  o[136] !== ot ||
  o[137] !== S
    ? (($ =
        Et && at != null
          ? (0, U.jsx)(Ge, {
              app: at,
              hostId: S,
              onClose: it,
              onOAuthStarted: ot,
            })
          : null),
      (o[133] = Et),
      (o[134] = it),
      (o[135] = at),
      (o[136] = ot),
      (o[137] = S),
      (o[138] = $))
    : ($ = o[138]);
  let Qt;
  return (
    o[139] !== Q || o[140] !== $ || o[141] !== Lt
      ? ((Qt = (0, U.jsxs)(U.Fragment, { children: [Lt, Q, $] })),
        (o[139] = Q),
        (o[140] = $),
        (o[141] = Lt),
        (o[142] = Qt))
      : (Qt = o[142]),
    Qt
  );
}
function Qe() {}
function $e(e) {
  return e.target !== `fileManager`;
}
function et(e) {
  let t = (0, nt.c)(17),
    { onSelect: n, cwd: r, hostId: i, path: a } = e,
    o = be(i),
    { data: s } = Be(r, o, `artifact_preview`),
    c;
  t[0] === r ? (c = t[1]) : ((c = [r]), (t[0] = r), (t[1] = c));
  let l;
  t[2] !== i || t[3] !== c
    ? ((l = { params: { dirs: c, hostId: i }, source: `artifact_preview` }),
      (t[2] = i),
      (t[3] = c),
      (t[4] = l))
    : (l = t[4]);
  let { data: u } = ae(Fe, l),
    d = u?.origins[0],
    f;
  t[5] !== s || t[6] !== r || t[7] !== d || t[8] !== a
    ? ((f =
        d == null
          ? null
          : Ne({
              branch: s,
              cwd: r,
              path: a,
              remoteUrl: d.originUrl,
              root: d.root,
            })),
      (t[5] = s),
      (t[6] = r),
      (t[7] = d),
      (t[8] = a),
      (t[9] = f))
    : (f = t[9]);
  let p = f;
  if (p == null) return null;
  let m;
  t[10] !== p || t[11] !== i || t[12] !== n
    ? ((m = () => {
        (P({ href: p, initiator: `side_panel_menu`, originHostId: i }), n());
      }),
      (t[10] = p),
      (t[11] = i),
      (t[12] = n),
      (t[13] = m))
    : (m = t[13]);
  let h;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, U.jsx)(y, {
        id: `artifactTab.preview.openInGitHub`,
        defaultMessage: `Open in GitHub`,
        description: `Dropdown item for opening an artifact in its GitHub repository`,
      })),
      (t[14] = h))
    : (h = t[14]);
  let g;
  return (
    t[15] === m
      ? (g = t[16])
      : ((g = (0, U.jsx)(O.Item, { onSelect: m, children: h })),
        (t[15] = m),
        (t[16] = g)),
    g
  );
}
function V(e) {
  let t = (0, nt.c)(26),
    {
      analyticsMetadata: i,
      hostId: a,
      onBeforeDownload: o,
      onDownload: c,
      onDownloadAttempt: l,
      path: u,
    } = e,
    d = he(s),
    f = ne(),
    p = be(a),
    [m, h] = (0, H.useState)(!1),
    g;
  t[0] === f
    ? (g = t[1])
    : ((g = f.formatMessage({
        id: `artifactTab.preview.download`,
        defaultMessage: `Download`,
        description: `Button label that saves an artifact to a user-selected location on the local computer`,
      })),
      (t[0] = f),
      (t[1] = g));
  let _ = g,
    ee;
  t[2] === f
    ? (ee = t[3])
    : ((ee = f.formatMessage({
        id: `artifactTab.preview.downloading`,
        defaultMessage: `Downloading…`,
        description: `Tooltip shown while an artifact download is running`,
      })),
      (t[2] = f),
      (t[3] = ee));
  let v = ee,
    y;
  t[4] === f
    ? (y = t[5])
    : ((y = f.formatMessage({
        id: `artifactTab.preview.downloadFailure`,
        defaultMessage: `Could not download artifact`,
        description: `Error shown when an artifact download fails`,
      })),
      (t[4] = f),
      (t[5] = y));
  let b = y;
  if (c == null && n?.workspaceFiles?.saveCopy == null) return null;
  let x;
  t[6] !== i ||
  t[7] !== b ||
  t[8] !== p ||
  t[9] !== a ||
  t[10] !== o ||
  t[11] !== c ||
  t[12] !== l ||
  t[13] !== u ||
  t[14] !== d
    ? ((x = () => {
        (l?.(),
          h(!0),
          (async () => {
            c == null
              ? i != null &&
                (await tt({
                  scope: d,
                  analyticsMetadata: i,
                  downloadFailureLabel: b,
                  hostId: a,
                  hostKind: p.kind,
                  onBeforeDownload: o,
                  path: u,
                }))
              : (o == null || (await o()) !== !1) &&
                (await c({ hostId: a, path: u }));
          })()
            .catch(() => {
              d.get(ie).danger(b, {
                errorAnalytics: {
                  toastId: `artifactTab.preview.downloadFailure`,
                },
              });
            })
            .finally(() => {
              h(!1);
            }));
      }),
      (t[6] = i),
      (t[7] = b),
      (t[8] = p),
      (t[9] = a),
      (t[10] = o),
      (t[11] = c),
      (t[12] = l),
      (t[13] = u),
      (t[14] = d),
      (t[15] = x))
    : (x = t[15]);
  let S = x,
    te = m ? v : _,
    C;
  t[16] === m
    ? (C = t[17])
    : ((C = m ? null : (0, U.jsx)(ue, { icon: { 16: r, 20: fe } })),
      (t[16] = m),
      (t[17] = C));
  let w;
  t[18] !== S || t[19] !== m || t[20] !== _ || t[21] !== C
    ? ((w = (0, U.jsx)(ce, {
        uniform: !0,
        "aria-label": _,
        "aria-busy": m,
        loading: m,
        onClick: S,
        children: C,
      })),
      (t[18] = S),
      (t[19] = m),
      (t[20] = _),
      (t[21] = C),
      (t[22] = w))
    : (w = t[22]);
  let T;
  return (
    t[23] !== te || t[24] !== w
      ? ((T = (0, U.jsx)(E, { tooltipContent: te, children: w })),
        (t[23] = te),
        (t[24] = w),
        (t[25] = T))
      : (T = t[25]),
    T
  );
}
async function tt({
  analyticsMetadata: e,
  downloadFailureLabel: t,
  hostId: r,
  hostKind: i,
  onBeforeDownload: a,
  path: s,
  scope: c,
}) {
  let l = c.value,
    u =
      l.routeKind === `local-thread`
        ? Xe(c, {
            conversationId: l.conversationId,
            fallback: e.originatingTurn,
            hostId: r,
            path: s,
          })
        : void 0,
    d = { ...e, originatingTurn: u },
    f = globalThis.crypto.randomUUID();
  j(c, d, {
    hostKind: i,
    operationId: f,
    outcome: o.CODEX_ARTIFACT_DOWNLOAD_OUTCOME_ATTEMPT,
  });
  try {
    if (a != null && (await a()) === !1) {
      j(c, d, {
        hostKind: i,
        operationId: f,
        outcome: o.CODEX_ARTIFACT_DOWNLOAD_OUTCOME_BLOCKED,
      });
      return;
    }
    let e = (await n.workspaceFiles?.saveCopy?.({ hostId: r, path: s }))?.path;
    j(c, d, {
      hostKind: i,
      operationId: f,
      outcome:
        e == null
          ? o.CODEX_ARTIFACT_DOWNLOAD_OUTCOME_CANCEL
          : o.CODEX_ARTIFACT_DOWNLOAD_OUTCOME_SUCCESS,
    });
  } catch {
    (j(c, d, {
      hostKind: i,
      operationId: f,
      outcome: o.CODEX_ARTIFACT_DOWNLOAD_OUTCOME_ERROR,
    }),
      c.get(ie).danger(t, {
        errorAnalytics: {
          toastId: `artifactPreviewHeader.saveArtifactCopyWithAnalytics`,
        },
      }));
  }
}
var nt, H, U, rt;
function it() {
  return (it = e(() => {
    ((nt = Se()),
      v(),
      w(),
      T(),
      le(),
      Ce(),
      (H = oe()),
      b(),
      ke(),
      Ue(),
      He(),
      S(),
      pe(),
      ye(),
      M(),
      A(),
      D(),
      C(),
      te(),
      N(),
      R(),
      I(),
      F(),
      Le(),
      L(),
      Ie(),
      z(),
      k(),
      g(),
      x(),
      _(),
      p(),
      c(),
      d(),
      je(),
      B(),
      (U = se()),
      ze(),
      (rt = 150));
  }))();
}
export { Ze as n, it as r, V as t };
//# sourceMappingURL=artifact-preview-header-b399389569c2.js.map
