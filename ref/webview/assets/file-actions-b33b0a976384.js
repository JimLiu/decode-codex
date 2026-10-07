import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $b as t,
  $k as n,
  A4 as r,
  Bct as i,
  D4 as a,
  DG as o,
  Ev as s,
  GJt as ee,
  Gjt as c,
  HMt as l,
  Hct as te,
  KJt as u,
  ME as ne,
  Nin as d,
  OG as re,
  Oin as f,
  PE as p,
  QT as m,
  Rin as ie,
  T8 as ae,
  UPt as h,
  Uct as g,
  Vct as oe,
  WMt as _,
  Wjt as se,
  XT as ce,
  YPt as le,
  _E as ue,
  cC as v,
  cfn as de,
  dYt as fe,
  eA as y,
  eln as b,
  ex as pe,
  f7t as me,
  hE as he,
  hx as ge,
  i6 as _e,
  j4 as ve,
  jJt as ye,
  m7t as be,
  mx as xe,
  o9t as Se,
  oC as Ce,
  pC as x,
  sfn as we,
  u9t as Te,
  uYt as S,
  vtt as Ee,
  w8 as De,
  y7t as Oe,
} from "./app-shared-122c56612a72.js";
import {
  CB as ke,
  ES as Ae,
  NS as C,
  PS as w,
  TS as T,
  wB as je,
} from "./app-initial-69cd8dbddec5.js";
import {
  i as Me,
  r as Ne,
  t as Pe,
} from "./open-in-google-drive-menu-item-992b985f9b0d.js";
import { n as E, t as Fe } from "./artifact-feedback-button-55b5b700c8d2.js";
function Ie(e) {
  let t = (0, Le.c)(6),
    { hostId: n, kind: r, title: i } = e,
    a = _(`2587877334`),
    o = Oe(Ae),
    s;
  return (
    t[0] !== a || t[1] !== o || t[2] !== n || t[3] !== r || t[4] !== i
      ? ((s =
          a && o
            ? (0, D.jsx)(Fe, {
                artifacts: [
                  {
                    allowArtifactAttachment: !1,
                    artifactType:
                      r === `presentation` ? `slides` : `spreadsheet`,
                    fileFormat: r === `presentation` ? `pptx` : `xlsx`,
                    label: i,
                    path: null,
                  },
                ],
                fileSizeBytes: null,
                hostId: n,
                variant: `menu`,
              })
            : null),
        (t[0] = a),
        (t[1] = o),
        (t[2] = n),
        (t[3] = r),
        (t[4] = i),
        (t[5] = s))
      : (s = t[5]),
    s
  );
}
var Le, D;
function O() {
  return (O = e(() => {
    ((Le = we()), me(), T(), l(), E(), (D = b()));
  }))();
}
function k(e) {
  let t = (0, Ve.c)(8),
    {
      analyticsClickSource: n,
      artifactRef: r,
      hostId: i,
      kind: a,
      threadId: o,
      title: s,
      variant: ee,
    } = e,
    c = ee === void 0 ? `menu` : ee;
  if (!w(i)) return null;
  let l;
  return (
    t[0] !== n ||
    t[1] !== r ||
    t[2] !== i ||
    t[3] !== a ||
    t[4] !== o ||
    t[5] !== s ||
    t[6] !== c
      ? ((l = (0, M.jsx)(M.Fragment, {
          children: (0, M.jsx)(A, {
            analyticsClickSource: n,
            artifactRef: r,
            hostId: i,
            kind: a,
            threadId: o,
            title: s,
            variant: c,
          }),
        })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i),
        (t[3] = a),
        (t[4] = o),
        (t[5] = s),
        (t[6] = c),
        (t[7] = l))
      : (l = t[7]),
    l
  );
}
function A(e) {
  let o = (0, Ve.c)(145),
    {
      analyticsClickSource: s,
      artifactRef: c,
      hostId: l,
      kind: u,
      threadId: f,
      title: p,
      variant: m,
    } = e,
    h = be(ee),
    g = ie(),
    { platform: oe } = re(),
    _ = n?.artifactSessions,
    ue;
  o[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = {
        queryKey: [`artifact-session-supports-native-open`],
        queryFn:
          _ == null
            ? Te
            : (e) => {
                let { signal: t } = e;
                return ye(_.supportsNativeOpen(), t);
              },
        retry: !1,
        staleTime: se.INFINITE,
      }),
      (o[0] = ue))
    : (ue = o[0]);
  let { data: de } = fe(ue),
    [y, b] = (0, j.useState)(!1),
    [me, Se] = (0, j.useState)(0),
    [x, we] = (0, j.useState)(!1),
    [S, Ee] = (0, j.useState)(!1),
    Oe;
  o[1] !== c || o[2] !== me || o[3] !== f
    ? ((Oe = [`artifact-session-native-open-targets`, f, c, me]),
      (o[1] = c),
      (o[2] = me),
      (o[3] = f),
      (o[4] = Oe))
    : (Oe = o[4]);
  let ke = Oe,
    Ae = m !== `download` && de === !0 && _ != null,
    C;
  o[5] !== c || o[6] !== f
    ? ((C =
        _ == null
          ? Te
          : (e) => {
              let { signal: t } = e;
              return ye(
                _.getNativeOpenTargets({ artifactRef: c, threadId: f }),
                t,
              );
            }),
      (o[5] = c),
      (o[6] = f),
      (o[7] = C))
    : (C = o[7]);
  let w;
  o[8] !== Ae || o[9] !== C || o[10] !== ke
    ? ((w = {
        enabled: Ae,
        gcTime: 0,
        queryKey: ke,
        queryFn: C,
        refetchOnReconnect: !1,
        refetchOnWindowFocus: !1,
        retry: !1,
        staleTime: se.ONE_MINUTE,
      }),
      (o[8] = Ae),
      (o[9] = C),
      (o[10] = ke),
      (o[11] = w))
    : (w = o[11]);
  let { data: T, isError: Me, isFetching: E, refetch: Fe } = fe(w),
    Le = n?.workspaceFiles?.getDownloadsFolderIcon,
    D;
  o[12] !== y || o[13] !== m
    ? ((D = m !== `menu` || Le == null || !y ? Te : () => Le()),
      (o[12] = y),
      (o[13] = m),
      (o[14] = D))
    : (D = o[14]);
  let O;
  o[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = [`workspace-file-downloads`, `folder-icon`]), (o[15] = O))
    : (O = o[15]);
  let k;
  o[16] === D
    ? (k = o[17])
    : ((k = { queryFn: D, queryKey: O, staleTime: se.INFINITE }),
      (o[16] = D),
      (o[17] = k));
  let { data: A } = fe(k),
    N;
  o[18] === l ? (N = o[19]) : ((N = { hostId: l }), (o[18] = l), (o[19] = N));
  let {
      clearConnectingApp: He,
      connectingApp: Ue,
      handleAppConnectOAuthStarted: We,
      handleConnectApp: Ge,
    } = je(N),
    Ke;
  o[20] !== l || o[21] !== u || o[22] !== p
    ? ((Ke = (0, M.jsx)(Ie, { hostId: l, kind: u, title: p })),
      (o[20] = l),
      (o[21] = u),
      (o[22] = p),
      (o[23] = Ke))
    : (Ke = o[23]);
  let P = Ke;
  if (_ == null || de !== !0) {
    let e;
    return (
      o[24] !== P || o[25] !== y || o[26] !== u || o[27] !== p || o[28] !== m
        ? ((e =
            m === `title`
              ? (0, M.jsx)(t, {
                  artifactKind: u,
                  title: p,
                  open: y,
                  onOpenChange: b,
                  children: P,
                })
              : null),
          (o[24] = P),
          (o[25] = y),
          (o[26] = u),
          (o[27] = p),
          (o[28] = m),
          (o[29] = e))
        : (e = o[29]),
      e
    );
  }
  let F = T?.status === `ready` ? T.targets : null,
    qe = T?.status === `ready` ? T.fileManagerIcon : null,
    Je = Me || T?.status === `failed`,
    Ye = !E && (Je || F?.length === 0),
    Xe;
  o[30] !== g || o[31] !== oe
    ? ((Xe = Be(g, oe)), (o[30] = g), (o[31] = oe), (o[32] = Xe))
    : (Xe = o[32]);
  let Ze = Xe,
    Qe;
  o[33] !== c ||
  o[34] !== g ||
  o[35] !== S ||
  o[36] !== x ||
  o[37] !== h ||
  o[38] !== f
    ? ((Qe = async (e) => {
        if (x || S) return;
        we(!0);
        let t = await ye(
          _.performNativeFileAction({ artifactRef: c, threadId: f, action: e }),
        ).catch(ze);
        if ((we(!1), t?.status === `completed`)) {
          e.type === `download-copy` &&
            h.get(le).success(
              g.formatMessage({
                id: `localConversation.endResource.downloadCopy.success`,
                defaultMessage: `Saved a copy to Downloads`,
                description: `Success message after copying an artifact to the Downloads folder`,
              }),
            );
          return;
        }
        switch ((t?.reason === `target-unavailable` && Se(Re), e.type)) {
          case `download-copy`:
            h.get(le).danger(
              g.formatMessage({
                id: `localConversation.endResource.downloadCopy.failure`,
                defaultMessage: `Could not download a copy`,
                description: `Error message after an artifact could not be copied to the Downloads folder`,
              }),
              {
                errorAnalytics: {
                  toastId: `localConversation.endResource.downloadCopy.failure`,
                },
              },
            );
            return;
          case `show-in-folder`:
            h.get(le).danger(
              g.formatMessage({
                id: `artifactSession.openIn.showInFolder.failure`,
                defaultMessage: `Could not show this artifact in the file manager`,
                description: `Error message after a live Artifact Session could not be revealed in the system file manager`,
              }),
              {
                errorAnalytics: {
                  toastId: `artifactSession.openIn.showInFolder.failure`,
                },
              },
            );
            return;
          case `open`:
            h.get(le).danger(
              g.formatMessage({
                id: `artifactSession.openIn.failed`,
                defaultMessage: `Couldn’t open in the selected app`,
                description: `Error toast shown when a live Artifact Session cannot be opened in a native desktop app`,
              }),
              { errorAnalytics: { toastId: `artifactSession.openIn.failed` } },
            );
        }
      }),
      (o[33] = c),
      (o[34] = g),
      (o[35] = S),
      (o[36] = x),
      (o[37] = h),
      (o[38] = f),
      (o[39] = Qe))
    : (Qe = o[39]);
  let I = Qe;
  if (m === `download`) {
    let e;
    o[40] === g
      ? (e = o[41])
      : ((e = g.formatMessage({
          id: `artifactViewer.download`,
          defaultMessage: `Download`,
          description: `Button for downloading an artifact from its viewer`,
        })),
        (o[40] = g),
        (o[41] = e));
    let t = e,
      n;
    o[42] === I
      ? (n = o[43])
      : ((n = () => void I({ type: `download-copy` })),
        (o[42] = I),
        (o[43] = n));
    let i;
    o[44] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, M.jsx)(he, { icon: { 16: r, 20: ve } })), (o[44] = i))
      : (i = o[44]);
    let a;
    o[45] !== x || o[46] !== t || o[47] !== n
      ? ((a = (0, M.jsx)(pe, {
          uniform: !0,
          "aria-label": t,
          "aria-busy": x,
          loading: x,
          onClick: n,
          children: i,
        })),
        (o[45] = x),
        (o[46] = t),
        (o[47] = n),
        (o[48] = a))
      : (a = o[48]);
    let s;
    return (
      o[49] !== t || o[50] !== a
        ? ((s = (0, M.jsx)(ce, { tooltipContent: t, children: a })),
          (o[49] = t),
          (o[50] = a),
          (o[51] = s))
        : (s = o[51]),
      s
    );
  }
  let $e;
  o[52] !== c || o[53] !== f
    ? (($e = async () => {
        let e = await ye(_.readNativeSnapshot({ artifactRef: c, threadId: f }));
        if (e.status === `failed`)
          throw Error(`Artifact Session snapshot materialization failed`);
        return {
          bytes: e.bytes,
          contentType: e.contentType,
          fileName: e.fileName,
        };
      }),
      (o[52] = c),
      (o[53] = f),
      (o[54] = $e))
    : ($e = o[54]);
  let et = $e,
    tt;
  o[55] === m
    ? (tt = o[56])
    : ((tt =
        m === `title`
          ? (0, M.jsx)(he, { icon: { 16: De, 20: ae } })
          : (0, M.jsx)(De, {})),
      (o[55] = m),
      (o[56] = tt));
  let nt = tt,
    L;
  o[57] !== x || o[58] !== I || o[59] !== F || o[60] !== m
    ? ((L = F?.map((e) =>
        (0, M.jsx)(
          v.Item,
          {
            disabled: x,
            leftIcon: (0, M.jsx)(xe, {
              size: m === `title` ? `base` : `sm`,
              children: (0, M.jsx)(`img`, {
                alt: ``,
                className: `size-full`,
                src: e.icon,
              }),
            }),
            onSelect: () => {
              I({ type: `open`, targetId: e.id });
            },
            children: (0, M.jsx)(d, {
              id: `localConversation.endResource.nativeAppWithDefault.label`,
              defaultMessage: `{target}{isDefault, select, true { (Default)} other {}}`,
              description: `Native app name in a resource card's Open menu, with a suffix when it is the system default`,
              values: { isDefault: e.default === !0, target: e.label },
            }),
          },
          e.id,
        ),
      )),
      (o[57] = x),
      (o[58] = I),
      (o[59] = F),
      (o[60] = m),
      (o[61] = L))
    : (L = o[61]);
  let R;
  o[62] !== y || o[63] !== E
    ? ((R =
        y && E
          ? (0, M.jsx)(v.Message, {
              compact: !0,
              children: (0, M.jsx)(d, {
                id: `localConversation.endResource.loadingAvailableApps`,
                defaultMessage: `Loading available apps…`,
                description: `Dropdown item shown while loading apps that can open a conversation resource`,
              }),
            })
          : null),
      (o[62] = y),
      (o[63] = E),
      (o[64] = R))
    : (R = o[64]);
  let z;
  o[65] !== E || o[66] !== F?.length
    ? ((z =
        F?.length === 0 && !E
          ? (0, M.jsx)(v.Message, {
              compact: !0,
              children: (0, M.jsx)(d, {
                id: `artifactSession.openIn.noAvailableApps`,
                defaultMessage: `No available apps`,
                description: `Empty state shown when no native apps can open a live Artifact Session`,
              }),
            })
          : null),
      (o[65] = E),
      (o[66] = F?.length),
      (o[67] = z))
    : (z = o[67]);
  let B;
  o[68] !== Je || o[69] !== E
    ? ((B =
        Je && !E
          ? (0, M.jsx)(v.Message, {
              compact: !0,
              role: `alert`,
              tone: `error`,
              children: (0, M.jsx)(d, {
                id: `artifactSession.openIn.loadTargetsFailed`,
                defaultMessage: `Couldn’t load available apps`,
                description: `Error shown when native apps for opening a live Artifact Session cannot be discovered`,
              }),
            })
          : null),
      (o[68] = Je),
      (o[69] = E),
      (o[70] = B))
    : (B = o[70]);
  let V;
  o[71] !== Ye || o[72] !== Fe
    ? ((V = Ye
        ? (0, M.jsx)(v.Item, {
            onSelect: (e) => {
              (e.preventDefault(), Fe());
            },
            children: (0, M.jsx)(d, {
              id: `artifactSession.openIn.retry`,
              defaultMessage: `Try again`,
              description: `Button that retries native app discovery for a live Artifact Session`,
            }),
          })
        : null),
      (o[71] = Ye),
      (o[72] = Fe),
      (o[73] = V))
    : (V = o[73]);
  let H;
  o[74] === f
    ? (H = o[75])
    : ((H = {
        threadId: f,
        turnId: null,
        inputMessageId: null,
        messageId: null,
      }),
      (o[74] = f),
      (o[75] = H));
  let rt = m === `title` ? `base` : `sm`,
    it;
  o[76] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((it = () => {
        b(!1);
      }),
      (o[76] = it))
    : (it = o[76]);
  let at = `artifact-session:${c}`,
    U;
  o[77] !== s ||
  o[78] !== Ge ||
  o[79] !== l ||
  o[80] !== S ||
  o[81] !== u ||
  o[82] !== et ||
  o[83] !== H ||
  o[84] !== rt ||
  o[85] !== at ||
  o[86] !== p
    ? ((U = (0, M.jsx)(Ne, {
        analyticsClickSource: s,
        analyticsContext: H,
        handleConnectApp: Ge,
        hostId: l,
        iconSize: rt,
        isOpening: S,
        keepOpenWhileOpening: !0,
        onCloseDropdown: it,
        onOpeningChange: Ee,
        readUploadFile: et,
        sourceId: at,
        targetType: u,
        title: p,
      })),
      (o[77] = s),
      (o[78] = Ge),
      (o[79] = l),
      (o[80] = S),
      (o[81] = u),
      (o[82] = et),
      (o[83] = H),
      (o[84] = rt),
      (o[85] = at),
      (o[86] = p),
      (o[87] = U))
    : (U = o[87]);
  let ot;
  o[88] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ot = (0, M.jsx)(v.Separator, {})), (o[88] = ot))
    : (ot = o[88]);
  let st = m === `title` ? `base` : `sm`,
    W;
  o[89] !== qe || o[90] !== nt
    ? ((W =
        qe == null
          ? nt
          : (0, M.jsx)(`img`, { alt: ``, className: `size-full`, src: qe })),
      (o[89] = qe),
      (o[90] = nt),
      (o[91] = W))
    : (W = o[91]);
  let G;
  o[92] !== st || o[93] !== W
    ? ((G = (0, M.jsx)(xe, { size: st, children: W })),
      (o[92] = st),
      (o[93] = W),
      (o[94] = G))
    : (G = o[94]);
  let K;
  o[95] === I
    ? (K = o[96])
    : ((K = () => {
        I({ type: `show-in-folder` });
      }),
      (o[95] = I),
      (o[96] = K));
  let q;
  o[97] !== x || o[98] !== Ze || o[99] !== G || o[100] !== K
    ? ((q = (0, M.jsx)(v.Item, {
        disabled: x,
        leftIcon: G,
        onSelect: K,
        children: Ze,
      })),
      (o[97] = x),
      (o[98] = Ze),
      (o[99] = G),
      (o[100] = K),
      (o[101] = q))
    : (q = o[101]);
  let ct;
  o[102] !== L ||
  o[103] !== R ||
  o[104] !== z ||
  o[105] !== B ||
  o[106] !== V ||
  o[107] !== U ||
  o[108] !== q
    ? ((ct = (0, M.jsxs)(M.Fragment, { children: [L, R, z, B, V, U, ot, q] })),
      (o[102] = L),
      (o[103] = R),
      (o[104] = z),
      (o[105] = B),
      (o[106] = V),
      (o[107] = U),
      (o[108] = q),
      (o[109] = ct))
    : (ct = o[109]);
  let lt = ct,
    ut = m === `title` ? `base` : `sm`,
    J;
  o[110] === m
    ? (J = o[111])
    : ((J = m === `title` && (0, M.jsx)(he, { icon: { 16: r, 20: ve } })),
      (o[110] = m),
      (o[111] = J));
  let Y;
  o[112] !== A || o[113] !== m
    ? ((Y =
        m !== `title` &&
        (A == null
          ? (0, M.jsx)(a, {})
          : (0, M.jsx)(`img`, { alt: ``, className: `icon-sm`, src: A }))),
      (o[112] = A),
      (o[113] = m),
      (o[114] = Y))
    : (Y = o[114]);
  let X;
  o[115] !== ut || o[116] !== J || o[117] !== Y
    ? ((X = (0, M.jsxs)(xe, { size: ut, children: [J, Y] })),
      (o[115] = ut),
      (o[116] = J),
      (o[117] = Y),
      (o[118] = X))
    : (X = o[118]);
  let Z;
  o[119] === I
    ? (Z = o[120])
    : ((Z = () => {
        I({ type: `download-copy` });
      }),
      (o[119] = I),
      (o[120] = Z));
  let Q;
  o[121] === m
    ? (Q = o[122])
    : ((Q =
        m === `title`
          ? (0, M.jsx)(d, {
              id: `artifactSession.downloadTitleMenu`,
              defaultMessage: `Download`,
              description: `Title menu action for downloading the current live artifact`,
            })
          : (0, M.jsx)(d, {
              id: `localConversation.endResource.downloadCopy`,
              defaultMessage: `Download a copy`,
              description: `Dropdown item for saving a separate copy of an artifact to Downloads`,
            })),
      (o[121] = m),
      (o[122] = Q));
  let dt;
  o[123] !== x || o[124] !== X || o[125] !== Z || o[126] !== Q
    ? ((dt = (0, M.jsx)(v.Item, {
        disabled: x,
        leftIcon: X,
        onSelect: Z,
        children: Q,
      })),
      (o[123] = x),
      (o[124] = X),
      (o[125] = Z),
      (o[126] = Q),
      (o[127] = dt))
    : (dt = o[127]);
  let ft = dt,
    pt;
  o[128] !== ft ||
  o[129] !== P ||
  o[130] !== y ||
  o[131] !== x ||
  o[132] !== u ||
  o[133] !== lt ||
  o[134] !== p ||
  o[135] !== m
    ? ((pt =
        m === `title`
          ? (0, M.jsxs)(t, {
              artifactKind: u,
              title: p,
              open: y,
              onOpenChange: b,
              children: [
                (0, M.jsx)(ge, {
                  leftIcon: (0, M.jsx)(he, {
                    icon: { assets: { 16: te, 20: i } },
                  }),
                  label: (0, M.jsx)(d, {
                    id: `artifactSession.openIn.menu`,
                    defaultMessage: `Open in`,
                    description: `Button that opens the menu of apps and export actions for a live artifact`,
                  }),
                  children: lt,
                }),
                ft,
                P,
              ],
            })
          : (0, M.jsxs)(Ce, {
              align: `end`,
              surface: `opaque`,
              open: y,
              onOpenChange: b,
              triggerButton: (0, M.jsxs)(ne, {
                className: `pointer-events-auto shrink-0`,
                color: `outline`,
                size: `toolbar`,
                loading: x,
                children: [
                  (0, M.jsx)(d, {
                    id: `artifactSession.openIn.menu`,
                    defaultMessage: `Open in`,
                    description: `Button that opens the menu of apps and export actions for a live artifact`,
                  }),
                  (0, M.jsx)(_e, {}),
                ],
              }),
              children: [lt, ft],
            })),
      (o[128] = ft),
      (o[129] = P),
      (o[130] = y),
      (o[131] = x),
      (o[132] = u),
      (o[133] = lt),
      (o[134] = p),
      (o[135] = m),
      (o[136] = pt))
    : (pt = o[136]);
  let mt = pt,
    $;
  o[137] !== He || o[138] !== Ue || o[139] !== We || o[140] !== l
    ? (($ =
        Ue == null
          ? null
          : (0, M.jsx)(Pe, {
              app: Ue,
              hostId: l,
              onClose: He,
              onOAuthStarted: We,
            })),
      (o[137] = He),
      (o[138] = Ue),
      (o[139] = We),
      (o[140] = l),
      (o[141] = $))
    : ($ = o[141]);
  let ht;
  return (
    o[142] !== mt || o[143] !== $
      ? ((ht = (0, M.jsxs)(M.Fragment, { children: [mt, $] })),
        (o[142] = mt),
        (o[143] = $),
        (o[144] = ht))
      : (ht = o[144]),
    ht
  );
}
function Re(e) {
  return e + 1;
}
function ze() {
  return null;
}
function Be(e, t) {
  switch (t) {
    case `macOS`:
      return e.formatMessage({
        id: `localConversation.endResource.showInFinder`,
        defaultMessage: `Show in Finder`,
        description: `Dropdown item for revealing a conversation resource in Finder`,
      });
    case `windows`:
      return e.formatMessage({
        id: `localConversation.endResource.showInFileExplorer`,
        defaultMessage: `Show in File Explorer`,
        description: `Dropdown item for revealing a conversation resource in File Explorer`,
      });
    case `linux`:
      return e.formatMessage({
        id: `localConversation.endResource.showInFileManager`,
        defaultMessage: `Show in File Manager`,
        description: `Dropdown item for revealing a conversation resource in the system file manager`,
      });
  }
}
var Ve, j, M;
function N() {
  return (N = e(() => {
    ((Ve = we()),
      g(),
      oe(),
      Se(),
      S(),
      me(),
      (j = de()),
      f(),
      ke(),
      Me(),
      p(),
      x(),
      Ee(),
      ue(),
      h(),
      m(),
      o(),
      y(),
      u(),
      c(),
      s(),
      C(),
      O(),
      (M = b()));
  }))();
}
export { N as n, k as t };
//# sourceMappingURL=file-actions-b33b0a976384.js.map
