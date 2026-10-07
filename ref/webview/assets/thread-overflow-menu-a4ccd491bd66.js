import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  CMt as n,
  D$ as r,
  EOt as i,
  Ein as a,
  GJt as o,
  HMt as s,
  IKt as c,
  KI as l,
  KJt as u,
  LE as d,
  ME as f,
  MKt as p,
  NM as ee,
  Nj as te,
  O5t as ne,
  Oin as re,
  P$ as m,
  PE as h,
  RE as g,
  RKt as ie,
  Rin as ae,
  SOt as oe,
  UPt as se,
  Uyt as _,
  VI as ce,
  Vj as le,
  WMt as ue,
  Y5t as de,
  YPt as fe,
  Z9 as pe,
  ZA as me,
  ZRt as he,
  Zyt as ge,
  _7t as v,
  aC as _e,
  a_t as ve,
  bM as ye,
  bvt as be,
  cKt as xe,
  c_t as Se,
  cdn as Ce,
  cfn as we,
  e8 as Te,
  eln as Ee,
  f7t as De,
  g_t as Oe,
  hj as ke,
  i7t as Ae,
  iC as je,
  jP as Me,
  kP as y,
  l0t as Ne,
  lKt as Pe,
  ldn as Fe,
  m7t as Ie,
  nl as b,
  ntt as x,
  oj as Le,
  rdn as S,
  rtt as Re,
  sKt as ze,
  sV as Be,
  sfn as Ve,
  tdn as He,
  tl as Ue,
  vYt as C,
  v_t as We,
  vtt as w,
  xMt as T,
  y7t as Ge,
  yvt as Ke,
} from "./app-shared-122c56612a72.js";
import {
  $N as qe,
  Ahn as Je,
  Art as E,
  Bhn as Ye,
  Drt as Xe,
  Ert as Ze,
  Fhn as D,
  HU as Qe,
  Hk as $e,
  IFn as et,
  Ihn as tt,
  Inn as nt,
  Jhn as rt,
  Jmn as it,
  Jmt as at,
  KAn as O,
  Kmt as ot,
  LKt as st,
  Lnn as ct,
  MFn as k,
  Mhn as A,
  Mq as lt,
  NFn as ut,
  Nhn as dt,
  PKt as j,
  Phn as ft,
  RU as pt,
  Ret as mt,
  Sa as ht,
  Srt as gt,
  Ssn as _t,
  TFn as vt,
  Trt as yt,
  UU as bt,
  Uk as xt,
  Vhn as St,
  WU as Ct,
  Wmn as wt,
  XU as Tt,
  Xhn as Et,
  ZU as Dt,
  _W as Ot,
  bq as M,
  brt as kt,
  cXt as N,
  fsn as P,
  gsn as At,
  hit as jt,
  jq as Mt,
  jrt as Nt,
  lgn as Pt,
  oXt as Ft,
  pit as F,
  qAn as It,
  qmn as Lt,
  tP as Rt,
  ugn as zt,
  vW as Bt,
  vsn as I,
  wFn as L,
  wrt as Vt,
  xa as Ht,
  xrt as Ut,
  yq as Wt,
  zU as Gt,
  zet as Kt,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as qt,
  r as Jt,
  t as Yt,
} from "./open-automation-side-panel-tab-a06c533d3304.js";
import { n as Xt, t as Zt } from "./use-target-apps-5013b9db96d7.js";
import { r as R, t as Qt } from "./tab-context-menu-d642bf841e0c.js";
import {
  n as $t,
  r as en,
  t as tn,
} from "./thread-panel-plugins-menu-item-636b9ff10e9b.js";
import { n as z, t as nn } from "./thread-pin-shortcut-bridge-3e24abad2a0a.js";
function rn(e) {
  let t = (0, B.c)(20),
    { conversationId: n, hostId: r, onDelete: i } = e,
    a = ae(),
    o;
  t[0] !== n || t[1] !== r
    ? ((o = { hostId: r, threadId: n }), (t[0] = n), (t[1] = r), (t[2] = o))
    : (o = t[2]);
  let s = v(Je, o),
    c;
  t[3] !== n || t[4] !== r
    ? ((c = { hostId: r, threadId: n }), (t[3] = n), (t[4] = r), (t[5] = c))
    : (c = t[5]);
  let l = v(We, c),
    u;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = { 16: x, 20: Re }), (t[6] = u))
    : (u = t[6]);
  let d;
  if (t[7] !== s || t[8] !== a) {
    let e;
    (t[10] === s ? (e = t[11]) : ((e = tt(s)), (t[10] = s), (t[11] = e)),
      (d = a.formatMessage(Ke.deleteOrbit, { aeonName: s, hasName: !e })),
      (t[7] = s),
      (t[8] = a),
      (t[9] = d));
  } else d = t[9];
  let f;
  t[12] === a
    ? (f = t[13])
    : ((f = a.formatMessage(
        {
          id: `restricted.aeon.resetOrbit.commandDescription.dot.productName`,
          defaultMessage: `Delete your {dot}, archive its conversations, and remove its memories and scheduled tasks`,
          description: `Command description for deleting the current cloud dot. The dot placeholder is the untranslated term for the user's agent.`,
        },
        { dot: `dot` },
      )),
      (t[12] = a),
      (t[13] = f));
  let p;
  t[14] !== d || t[15] !== f
    ? ((p = { slashCommandId: `delete`, icon: u, title: d, description: f }),
      (t[14] = d),
      (t[15] = f),
      (t[16] = p))
    : (p = t[16]);
  let ee;
  return (
    t[17] !== l || t[18] !== p
      ? ((ee = { enabled: l, menuItem: p }),
        (t[17] = l),
        (t[18] = p),
        (t[19] = ee))
      : (ee = t[19]),
    It(`archiveThread`, i, ee),
    null
  );
}
var B;
function an() {
  return (an = e(() => {
    ((B = Ve()), De(), re(), O(), w(), be(), D(), A(), Oe());
  }))();
}
function on(e) {
  let i = (0, un.c)(231),
    {
      conversationId: s,
      getConversationMarkdown: c,
      markdownParentConversationId: l,
      pendingClientThreadId: u,
      pendingWorktreeId: p,
      onRenamePendingWorktree: re,
      onRename: m,
      sideChatTab: h,
      cwd: g,
      hostId: se,
      title: _,
      canPin: de,
      isWorktreeThread: me,
      archiveNavigation: he,
      archiveSource: _e,
      dropdownAlign: ve,
      triggerButtonClassName: be,
      triggerButtonColor: Ce,
      triggerButtonSize: we,
      triggerIconClassName: Ee,
      leadingItems: De,
      includePlugins: Oe,
    } = e,
    y = de === void 0 || de,
    b = me !== void 0 && me,
    x = he === void 0 ? `home` : he,
    Re = _e === void 0 ? `thread_overflow_menu` : _e,
    Ve = ve === void 0 ? `start` : ve,
    He = Ce === void 0 ? `ghost` : Ce,
    C = we === void 0 ? `icon` : we,
    We = Oe !== void 0 && Oe,
    w = Ie(r),
    T = Ie(o),
    qe = Ge(Rt),
    Je = Ge(vt),
    E = ae();
  ue(`1234120766`);
  let Ye = We && !1,
    D = Xe(),
    { cancelPendingWorktree: $e } = it(),
    {
      archiveThread: tt,
      markThreadAsUnread: at,
      renameThread: O,
      copyAppLink: st,
      copyConversationMarkdown: ct,
      copyWorkingDirectory: k,
    } = D,
    A = Ae(),
    [lt, dt] = (0, dn.useState)(!1),
    [mt, ht] = (0, dn.useState)(null),
    [gt, Ct] = (0, dn.useState)(null),
    wt = v(le, s),
    Tt = v(Le, s),
    Et = v(Kt, s),
    M = Tt || Et,
    N = se ?? wt,
    P;
  i[0] !== s || i[1] !== N
    ? ((P = s == null ? null : { hostId: N, threadId: s }),
      (i[0] = s),
      (i[1] = N),
      (i[2] = P))
    : (P = i[2]);
  let Pt = v(ft, P),
    F;
  i[3] !== s || i[4] !== N
    ? ((F = { conversationId: s, hostId: N }),
      (i[3] = s),
      (i[4] = N),
      (i[5] = F))
    : (F = i[5]);
  let Bt = v(
      w.value.routeKind === `local-thread` &&
        w.value.conversationId === s &&
        Qe,
      F,
    ),
    I = v(ye, s)?.type === `active`,
    L;
  i[6] === s
    ? (L = i[7])
    : ((L = s ?? ne(`missing-conversation`)), (i[6] = s), (i[7] = L));
  let Vt;
  i[8] === L ? (Vt = i[9]) : ((Vt = ce(L)), (i[8] = L), (i[9] = Vt));
  let Gt = v(At, Vt),
    Yt = Ge(_t),
    Xt = v(ee, s),
    R = v(St, s),
    $t;
  i[10] !== T ||
  i[11] !== s ||
  i[12] !== N ||
  i[13] !== R ||
  i[14] !== m ||
  i[15] !== re ||
  i[16] !== u ||
  i[17] !== p ||
  i[18] !== O ||
  i[19] !== _
    ? (($t =
        m ??
        (() => {
          let e = T.get(ut, u ?? null);
          ie(T, Wt, {
            draftKey: p,
            metadataThreadId: p == null ? s : null,
            initialValue: _ ?? ``,
            maxLength: R ? 24 : void 0,
            pattern: R ? ot : void 0,
            messages: R ? pt : void 0,
            requireNonEmpty: p != null || R,
            trimOnSave: p != null,
            saveInBackground: !R,
            onSave: (t) => {
              let n = s ?? (u == null ? null : T.get(ge, u));
              if (n == null) {
                re?.(t);
                return;
              }
              return O({
                conversationId: n,
                hostId:
                  e?.launchMode === `start-conversation`
                    ? (e.threadStartHostId ?? e.hostId)
                    : (e?.hostId ?? N),
                previousTitle: _ ?? ``,
                title: t,
                showErrorToast: !1,
              });
            },
          });
        })),
      (i[10] = T),
      (i[11] = s),
      (i[12] = N),
      (i[13] = R),
      (i[14] = m),
      (i[15] = re),
      (i[16] = u),
      (i[17] = p),
      (i[18] = O),
      (i[19] = _),
      (i[20] = $t))
    : ($t = i[20]);
  let z = $t,
    B;
  i[21] === y ? (B = i[22]) : ((B = { canPin: y }), (i[21] = y), (i[22] = B));
  let { isPinned: an, togglePin: on } = Ze(s, B),
    H = v(et, u ?? null) ?? an,
    fn;
  i[23] !== N || i[24] !== H || i[25] !== Pt || i[26] !== y
    ? ((fn = y && ((!Pt && Nt(N)) || H)),
      (i[23] = N),
      (i[24] = H),
      (i[25] = Pt),
      (i[26] = y),
      (i[27] = fn))
    : (fn = i[27]);
  let U = fn,
    pn;
  i[28] !== U ||
  i[29] !== M ||
  i[30] !== H ||
  i[31] !== p ||
  i[32] !== w ||
  i[33] !== on
    ? ((pn = () => {
        if (U && !M) {
          if (p != null) {
            Lt(w, p, !H);
            return;
          }
          on();
        }
      }),
      (i[28] = U),
      (i[29] = M),
      (i[30] = H),
      (i[31] = p),
      (i[32] = w),
      (i[33] = on),
      (i[34] = pn))
    : (pn = i[34]);
  let mn = pn,
    hn = v(j, `toggleThreadPin`),
    gn = U ? hn : null,
    _n = v(j, `renameThread`),
    vn = v(j, `archiveThread`),
    yn = v(j, `copyWorkingDirectory`),
    bn = v(j, `copyDeeplink`),
    xn = v(j, `copyConversationMarkdown`),
    Sn = v(j, `openSideChat`);
  v(te, s);
  let Cn;
  i[35] !== Je || i[36] !== s || i[37] !== R || i[38] !== M || i[39] !== h
    ? ((Cn = Je && s != null && !M && !R && h != null && !n()),
      (i[35] = Je),
      (i[36] = s),
      (i[37] = R),
      (i[38] = M),
      (i[39] = h),
      (i[40] = Cn))
    : (Cn = i[40]);
  let wn = Cn,
    Tn = v(ke, s),
    En = Ge(jt) ?? {},
    Dn;
  i[41] !== x ||
  i[42] !== tt ||
  i[43] !== s ||
  i[44] !== N ||
  i[45] !== A ||
  i[46] !== Yt ||
  i[47] !== Gt ||
  i[48] !== Xt
    ? ((Dn = (e) => {
        if (s == null) return;
        let t =
            Gt ??
            (Xt === `projectless` || Yt?.includes(s) === !0 ? null : void 0),
          n =
            x === `home`
              ? () => {
                  A(`/`, {
                    replace: !0,
                    state: {
                      focusComposerNonce: Date.now(),
                      ...(t === void 0 ? {} : { project: nt(t) }),
                    },
                  });
                }
              : void 0;
        tt({
          conversationId: s,
          hostId: N,
          source: e,
          onArchiveStart: n,
          appHistory: {
            onRedoStart: (e) => {
              e && n?.();
            },
          },
        });
      }),
      (i[41] = x),
      (i[42] = tt),
      (i[43] = s),
      (i[44] = N),
      (i[45] = A),
      (i[46] = Yt),
      (i[47] = Gt),
      (i[48] = Xt),
      (i[49] = Dn))
    : (Dn = i[49]);
  let W = Dn,
    On;
  i[50] !== T ||
  i[51] !== s ||
  i[52] !== W ||
  i[53] !== N ||
  i[54] !== M ||
  i[55] !== I
    ? ((On = (e) => {
        if (!(s == null || M)) {
          if (T.get(ft, { hostId: N, threadId: s })) {
            Dt(T, s);
            return;
          }
          (async () => {
            let t = null;
            try {
              let e = await oe(`list-automations`);
              t = Ft({
                automations: e.items,
                conversationId: s,
                includePausedAutomations: !0,
              });
            } catch (e) {
              let t = e;
              Fe.error(`Error checking heartbeat automation before archive`, {
                safe: {},
                sensitive: { error: t },
              });
            }
            if (t == null && !I) {
              W(e);
              return;
            }
            (ht(e), Ct(t?.name ?? null), dt(!0));
          })();
        }
      }),
      (i[50] = T),
      (i[51] = s),
      (i[52] = W),
      (i[53] = N),
      (i[54] = M),
      (i[55] = I),
      (i[56] = On))
    : (On = i[56]);
  let G = On,
    kn;
  i[57] !== s || i[58] !== E || i[59] !== w || i[60] !== _
    ? ((kn = (e) => {
        if (e != null) {
          qt({ scope: w, automationId: e.id, title: e.name });
          return;
        }
        Jt({
          scope: w,
          seed: {
            directiveKey: `thread-overflow-${s}`,
            mode: null,
            id: null,
            kind: `heartbeat`,
            name: _ ?? ``,
            prompt: ``,
            rrule: ``,
            cwds: [],
            executionEnvironment: null,
            localEnvironmentConfigPath: null,
            model: null,
            reasoningEffort: null,
            targetThreadId: s,
            status: `ACTIVE`,
          },
          title:
            _ ??
            E.formatMessage({
              id: `localConversation.automation.newTabTitle`,
              defaultMessage: `New scheduled task`,
              description: `Right panel tab title for a scheduled task created from a task`,
            }),
        });
      }),
      (i[57] = s),
      (i[58] = E),
      (i[59] = w),
      (i[60] = _),
      (i[61] = kn))
    : (kn = i[61]);
  let An = kn,
    jn;
  i[62] !== Tn ||
  i[63] !== s ||
  i[64] !== g ||
  i[65] !== N ||
  i[66] !== E ||
  i[67] !== w ||
  i[68] !== h
    ? ((jn = () => {
        s != null &&
          h != null &&
          xt(w, h, {
            sourceConversationId: s,
            cwd: g,
            hostId: N,
            collaborationMode: Tn,
            intl: E,
          }).catch((e) => {
            (Fe.error(`Error opening side chat`, {
              safe: {},
              sensitive: { error: e },
            }),
              w.get(fe).danger(
                E.formatMessage({
                  id: `threadHeader.openSideChatError`,
                  defaultMessage: `Failed to open side chat`,
                  description: `Error message shown when opening a side chat fails`,
                }),
                {
                  errorAnalytics: {
                    toastId: `threadHeader.openSideChatError`,
                  },
                },
              ));
          });
      }),
      (i[62] = Tn),
      (i[63] = s),
      (i[64] = g),
      (i[65] = N),
      (i[66] = E),
      (i[67] = w),
      (i[68] = h),
      (i[69] = jn))
    : (jn = i[69]);
  let Mn = jn,
    Nn;
  i[70] !== s || i[71] !== ct || i[72] !== c || i[73] !== l
    ? ((Nn = () => {
        s != null &&
          c != null &&
          ct({
            conversationId: s,
            parentConversationId: l ?? null,
            getMarkdown: c,
          });
      }),
      (i[70] = s),
      (i[71] = ct),
      (i[72] = c),
      (i[73] = l),
      (i[74] = Nn))
    : (Nn = i[74]);
  let Pn = s != null && c != null,
    Fn;
  (i[75] === Pn
    ? (Fn = i[76])
    : ((Fn = { enabled: Pn }), (i[75] = Pn), (i[76] = Fn)),
    It(`copyConversationMarkdown`, Nn, Fn));
  let In = s != null && wn,
    Ln;
  (i[77] === In
    ? (Ln = i[78])
    : ((Ln = { enabled: In }), (i[77] = In), (i[78] = Ln)),
    It(`openSideChat`, Mn, Ln));
  let Rn;
  i[79] === s
    ? (Rn = i[80])
    : ((Rn = { conversationId: s }), (i[79] = s), (i[80] = Rn));
  let zn = v(rt, Rn),
    Bn;
  i[81] !== s || i[82] !== N || i[83] !== at
    ? ((Bn = () => {
        s != null && at({ conversationId: s, hostId: N });
      }),
      (i[81] = s),
      (i[82] = N),
      (i[83] = at),
      (i[84] = Bn))
    : (Bn = i[84]);
  let Vn =
      w.value.routeKind === `local-thread` &&
      w.value.conversationId === s &&
      zn.canMarkUnread,
    Hn;
  (i[85] === Vn
    ? (Hn = i[86])
    : ((Hn = { enabled: Vn }), (i[85] = Vn), (i[86] = Hn)),
    It(`markThreadUnread`, Bn, Hn));
  let Un;
  i[87] !== s || i[88] !== z || i[89] !== M || i[90] !== p
    ? ((Un = () => {
        M || (p ?? s) == null || z();
      }),
      (i[87] = s),
      (i[88] = z),
      (i[89] = M),
      (i[90] = p),
      (i[91] = Un))
    : (Un = i[91]);
  let Wn;
  (i[92] !== s || i[93] !== M || i[94] !== m || i[95] !== p || i[96] !== _
    ? ((Wn = [s, M, p, _, m]),
      (i[92] = s),
      (i[93] = M),
      (i[94] = m),
      (i[95] = p),
      (i[96] = _),
      (i[97] = Wn))
    : (Wn = i[97]),
    S(`rename-thread`, Un, Wn));
  let Gn, Kn;
  (i[98] === G
    ? ((Gn = i[99]), (Kn = i[100]))
    : ((Gn = (e) => {
        let { source: t } = e;
        G(t);
      }),
      (Kn = [G]),
      (i[98] = G),
      (i[99] = Gn),
      (i[100] = Kn)),
    S(`archive-thread`, Gn, Kn));
  let qn;
  i[101] !== k || i[102] !== g
    ? ((qn = () => {
        k(g);
      }),
      (i[101] = k),
      (i[102] = g),
      (i[103] = qn))
    : (qn = i[103]);
  let Jn;
  (i[104] === g ? (Jn = i[105]) : ((Jn = [g]), (i[104] = g), (i[105] = Jn)),
    S(`copy-conversation-path`, qn, Jn));
  let Yn;
  i[106] !== k || i[107] !== g
    ? ((Yn = () => {
        k(g);
      }),
      (i[106] = k),
      (i[107] = g),
      (i[108] = Yn))
    : (Yn = i[108]);
  let Xn;
  (i[109] === g ? (Xn = i[110]) : ((Xn = [g]), (i[109] = g), (i[110] = Xn)),
    S(`copy-working-directory`, Yn, Xn));
  let Zn;
  i[111] !== s || i[112] !== st || i[113] !== N
    ? ((Zn = () => {
        s && st(s, N);
      }),
      (i[111] = s),
      (i[112] = st),
      (i[113] = N),
      (i[114] = Zn))
    : (Zn = i[114]);
  let Qn;
  (i[115] !== s || i[116] !== N
    ? ((Qn = [s, N]), (i[115] = s), (i[116] = N), (i[117] = Qn))
    : (Qn = i[117]),
    S(`copy-deeplink`, Zn, Qn));
  let $n;
  i[118] !== s || i[119] !== g || i[120] !== b || i[121] !== A || i[122] !== w
    ? (($n = async () => {
        if (s == null) return;
        t(w, xe, {
          destination: b
            ? ze.CODEX_THREAD_FORK_DESTINATION_SAME_WORKTREE
            : ze.CODEX_THREAD_FORK_DESTINATION_LOCAL,
          source: Pe.CODEX_THREAD_FORK_SOURCE_THREAD_OVERFLOW_MENU,
        });
        let e = await kt(w, {
          sourceConversationId: s,
          sourceWorkspaceRoot: g,
        });
        e != null && A(`/local/${e}`);
      }),
      (i[118] = s),
      (i[119] = g),
      (i[120] = b),
      (i[121] = A),
      (i[122] = w),
      (i[123] = $n))
    : ($n = i[123]);
  let er = $n,
    tr;
  i[124] !== s || i[125] !== g || i[126] !== En || i[127] !== A || i[128] !== w
    ? ((tr = async () => {
        if (s == null) return;
        t(w, xe, {
          destination: ze.CODEX_THREAD_FORK_DESTINATION_NEW_WORKTREE,
          source: Pe.CODEX_THREAD_FORK_SOURCE_THREAD_OVERFLOW_MENU,
        });
        let e = await Ut(w, {
          localEnvironmentSelectionsByWorkspace: En,
          sourceConversationId: s,
          sourceWorkspaceRoot: g,
        });
        e != null && g != null && A(`/local/${e.clientThreadId}`);
      }),
      (i[124] = s),
      (i[125] = g),
      (i[126] = En),
      (i[127] = A),
      (i[128] = w),
      (i[129] = tr))
    : (tr = i[129]);
  let nr = tr,
    rr;
  i[130] !== W || i[131] !== mt
    ? ((rr = () => {
        mt != null && (dt(!1), W(mt));
      }),
      (i[130] = W),
      (i[131] = mt),
      (i[132] = rr))
    : (rr = i[132]);
  let ir = rr,
    ar;
  i[133] !== E || i[134] !== R
    ? ((ar = R
        ? E.formatMessage(Ke.moreActions, { productName: `dot` })
        : E.formatMessage(yt.moreActions)),
      (i[133] = E),
      (i[134] = R),
      (i[135] = ar))
    : (ar = i[135]);
  let or = ar,
    sr = Ee ?? `icon-sm`,
    cr;
  i[136] === sr
    ? (cr = i[137])
    : ((cr = (0, V.jsx)(Ht, { className: sr })), (i[136] = sr), (i[137] = cr));
  let lr = cr;
  if (C === `toolbar`) {
    let e;
    (i[138] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, V.jsx)(Te, {})), (i[138] = e))
      : (e = i[138]),
      (lr = e));
  } else if (C === `iconMd`) {
    let e;
    (i[139] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, V.jsx)(`span`, {
          className: `flex shrink-0`,
          children: (0, V.jsx)(d, { "aria-hidden": !1, asset: Ue }),
        })),
        (i[139] = e))
      : (e = i[139]),
      (lr = e));
  }
  let ur;
  i[140] !== T ||
  i[141] !== x ||
  i[142] !== U ||
  i[143] !== $e ||
  i[144] !== k ||
  i[145] !== z ||
  i[146] !== A ||
  i[147] !== u ||
  i[148] !== w
    ? ((ur = () => {
        let e = T.get(ut, u ?? null);
        if (e == null) return [];
        let t = e.clientThreadId == null ? null : Be(ce(e.clientThreadId));
        return Mt({
          scope: T,
          surface: `header`,
          paneItems: Qt(w),
          pendingWorktree: e,
          canPin: U,
          onPinnedChange: (n) => {
            (Lt(T, e.id, n), n && t != null && Me(T, t));
          },
          onRename: z,
          onArchive: () => {
            ($e(e.id), t != null && Me(T, t), x === `home` && A(`/`));
          },
          onCopyWorkingDirectory: k,
        });
      }),
      (i[140] = T),
      (i[141] = x),
      (i[142] = U),
      (i[143] = $e),
      (i[144] = k),
      (i[145] = z),
      (i[146] = A),
      (i[147] = u),
      (i[148] = w),
      (i[149] = ur))
    : (ur = i[149]);
  let dr = ur,
    fr;
  i[150] !== T ||
  i[151] !== s ||
  i[152] !== er ||
  i[153] !== nr ||
  i[154] !== An ||
  i[155] !== Mn ||
  i[156] !== M
    ? ((fr = (e) => {
        if (!(M && e !== `scheduled-task`))
          bb440: switch (e) {
            case `open-side-chat`:
              Mn();
              break bb440;
            case `fork-into-local`:
              er();
              break bb440;
            case `fork-into-worktree`:
              nr();
              break bb440;
            case `scheduled-task`:
              An(
                Ft({
                  automations: T.get(zt).data?.items ?? [],
                  conversationId: s,
                  includePausedAutomations: !0,
                }),
              );
          }
      }),
      (i[150] = T),
      (i[151] = s),
      (i[152] = er),
      (i[153] = nr),
      (i[154] = An),
      (i[155] = Mn),
      (i[156] = M),
      (i[157] = fr))
    : (fr = i[157]);
  let pr = fr,
    mr;
  i[158] !== T ||
  i[159] !== Re ||
  i[160] !== wn ||
  i[161] !== U ||
  i[162] !== s ||
  i[163] !== g ||
  i[164] !== pr ||
  i[165] !== c ||
  i[166] !== dr ||
  i[167] !== G ||
  i[168] !== z ||
  i[169] !== N ||
  i[170] !== b ||
  i[171] !== De ||
  i[172] !== w ||
  i[173] !== Ye ||
  i[174] !== D
    ? ((mr = () => {
        let e = [
          ...(w.get(Rt) == null
            ? []
            : [
                {
                  id: `workspace-new-chat`,
                  message: a({
                    id: `floatingComposer.newChat`,
                    defaultMessage: `New chat`,
                    description: `Menu action to start a new primary chat while keeping the workspace content open`,
                  }),
                  icon: pe,
                  selectAfterClose: !0,
                  onSelect: () => w.get(Rt)?.startNewChat(),
                },
              ]),
          ...(De ?? []),
          ...(s == null
            ? dr()
            : bt({
                scope: T,
                surface: `header`,
                paneItems: Qt(w),
                isWorktreeThread: b,
                canOpenSideChat: wn,
                target: { conversationId: s, hostId: N, cwd: g },
                actions: D,
                canPin: U,
                executeAction: pr,
                getConversationMarkdown: c,
                onRename: z,
                onArchive: () => G(Re),
              })),
        ];
        return Ye ? tn(e) : e;
      }),
      (i[158] = T),
      (i[159] = Re),
      (i[160] = wn),
      (i[161] = U),
      (i[162] = s),
      (i[163] = g),
      (i[164] = pr),
      (i[165] = c),
      (i[166] = dr),
      (i[167] = G),
      (i[168] = z),
      (i[169] = N),
      (i[170] = b),
      (i[171] = De),
      (i[172] = w),
      (i[173] = Ye),
      (i[174] = D),
      (i[175] = mr))
    : (mr = i[175]);
  let hr = mr;
  if (s == null && p == null && qe == null && !Ye) return null;
  let gr;
  i[176] !== T.query || i[177] !== s
    ? ((gr = async () => {
        s != null && (await T.query.getOrFetch(zt).catch(ln));
      }),
      (i[176] = T.query),
      (i[177] = s),
      (i[178] = gr))
    : (gr = i[178]);
  let _r = gr,
    K;
  i[179] !== s ||
  i[180] !== G ||
  i[181] !== N ||
  i[182] !== M ||
  i[183] !== w.value.conversationId ||
  i[184] !== w.value.routeKind
    ? ((K =
        s != null &&
        !M &&
        w.value.routeKind === `local-thread` &&
        w.value.conversationId === s
          ? (0, V.jsx)(V.Fragment, {
              children: (0, V.jsx)(rn, {
                conversationId: s,
                hostId: N,
                onDelete: G,
              }),
            })
          : null),
      (i[179] = s),
      (i[180] = G),
      (i[181] = N),
      (i[182] = M),
      (i[183] = w.value.conversationId),
      (i[184] = w.value.routeKind),
      (i[185] = K))
    : (K = i[185]);
  let q;
  i[186] !== Bt || i[187] !== g || i[188] !== N
    ? ((q = Bt && g != null ? (0, V.jsx)(Zt, { cwd: Ne(g), hostId: N }) : null),
      (i[186] = Bt),
      (i[187] = g),
      (i[188] = N),
      (i[189] = q))
    : (q = i[189]);
  let J;
  i[190] !== U || i[191] !== s || i[192] !== M || i[193] !== mn
    ? ((J =
        s == null ? null : (0, V.jsx)(nn, { enabled: U && !M, onToggle: mn })),
      (i[190] = U),
      (i[191] = s),
      (i[192] = M),
      (i[193] = mn),
      (i[194] = J))
    : (J = i[194]);
  let Y;
  i[195] !== T || i[196] !== R || i[197] !== _r
    ? ((Y = () => {
        if ((_r(), R)) return T.get(Se).refetch().then(cn, sn);
      }),
      (i[195] = T),
      (i[196] = R),
      (i[197] = _r),
      (i[198] = Y))
    : (Y = i[198]);
  let X;
  i[199] !== vn ||
  i[200] !== xn ||
  i[201] !== bn ||
  i[202] !== yn ||
  i[203] !== Sn ||
  i[204] !== _n ||
  i[205] !== gn
    ? ((X = {
        "archive-thread": vn,
        "copy-conversation-markdown": xn,
        "copy-deeplink": bn,
        "copy-working-directory": yn,
        "open-side-chat": Sn,
        "pin-thread": gn,
        "rename-thread": _n,
        "unpin-thread": gn,
      }),
      (i[199] = vn),
      (i[200] = xn),
      (i[201] = bn),
      (i[202] = yn),
      (i[203] = Sn),
      (i[204] = _n),
      (i[205] = gn),
      (i[206] = X))
    : (X = i[206]);
  let vr = C === `toolbar`,
    Z;
  i[207] !== or ||
  i[208] !== vr ||
  i[209] !== be ||
  i[210] !== He ||
  i[211] !== C ||
  i[212] !== lr
    ? ((Z = (0, V.jsx)(f, {
        className: be,
        size: C,
        uniform: vr,
        color: He,
        "aria-label": or,
        children: lr,
      })),
      (i[207] = or),
      (i[208] = vr),
      (i[209] = be),
      (i[210] = He),
      (i[211] = C),
      (i[212] = lr),
      (i[213] = Z))
    : (Z = i[213]);
  let Q;
  i[214] !== Ve || i[215] !== hr || i[216] !== Y || i[217] !== X || i[218] !== Z
    ? ((Q = (0, V.jsx)(je, {
        awaitBeforeOpen: !1,
        getItems: hr,
        renderItem: en,
        onBeforeOpen: Y,
        shortcuts: X,
        trigger: `click`,
        align: Ve,
        contentWidth: `menu`,
        children: Z,
      })),
      (i[214] = Ve),
      (i[215] = hr),
      (i[216] = Y),
      (i[217] = X),
      (i[218] = Z),
      (i[219] = Q))
    : (Q = i[219]);
  let $;
  i[220] !== gt || i[221] !== ir || i[222] !== lt || i[223] !== I
    ? (($ =
        lt &&
        (0, V.jsx)(Ot, {
          heartbeatAutomationName: gt,
          isRunning: I,
          open: !0,
          onOpenChange: dt,
          onConfirm: ir,
        })),
      (i[220] = gt),
      (i[221] = ir),
      (i[222] = lt),
      (i[223] = I),
      (i[224] = $))
    : ($ = i[224]);
  let yr;
  return (
    i[225] !== K || i[226] !== q || i[227] !== J || i[228] !== Q || i[229] !== $
      ? ((yr = (0, V.jsxs)(V.Fragment, { children: [K, q, J, Q, $] })),
        (i[225] = K),
        (i[226] = q),
        (i[227] = J),
        (i[228] = Q),
        (i[229] = $),
        (i[230] = yr))
      : (yr = i[230]),
    yr
  );
}
function sn() {}
function cn() {}
function ln() {}
var un, dn, V;
function H() {
  return (H = e(() => {
    ((un = Ve()),
      p(),
      b(),
      De(),
      C(),
      (dn = we()),
      re(),
      de(),
      me(),
      Pt(),
      N(),
      Yt(),
      st(),
      O(),
      T(),
      h(),
      _e(),
      g(),
      w(),
      c(),
      se(),
      ht(),
      Et(),
      Vt(),
      He(),
      be(),
      at(),
      Gt(),
      Ye(),
      D(),
      an(),
      Tt(),
      dt(),
      ve(),
      he(),
      ct(),
      u(),
      m(),
      _(),
      mt(),
      y(),
      I(),
      M(),
      l(),
      P(),
      E(),
      s(),
      $t(),
      qe(),
      L(),
      R(),
      Ce(),
      i(),
      k(),
      wt(),
      Bt(),
      gt(),
      $e(),
      F(),
      lt(),
      Ct(),
      z(),
      Xt(),
      (V = Ee()));
  }))();
}
export { H as n, on as t };
//# sourceMappingURL=thread-overflow-menu-a4ccd491bd66.js.map
