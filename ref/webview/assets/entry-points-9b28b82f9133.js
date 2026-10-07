const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./run-external-agent-import-command-bee1bcff52aa.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $un as n,
  BH as r,
  BMt as i,
  BPt as a,
  DCt as o,
  Dqt as s,
  EU as c,
  FG as l,
  GJt as u,
  HH as d,
  HMt as f,
  KJt as p,
  KMt as m,
  KNt as h,
  LE as g,
  MKt as _,
  N6t as v,
  Nin as y,
  OCt as b,
  Oin as x,
  PG as S,
  Qun as C,
  R7t as w,
  RE as ee,
  Rin as T,
  UPt as E,
  W7t as D,
  WMt as te,
  Y5t as O,
  YPt as k,
  ZRt as A,
  _7t as ne,
  _Mt as j,
  _tt as M,
  aqt as N,
  cdn as P,
  cfn as F,
  cy as I,
  dVt as L,
  eln as R,
  f5t as z,
  f7t as B,
  gMt as V,
  hA as H,
  i5t as re,
  ldn as ie,
  m7t as ae,
  mA as oe,
  mU as se,
  n7t as ce,
  nC as U,
  nzt as le,
  rC as W,
  rqt as ue,
  sfn as G,
  sy as de,
  uVt as fe,
  vYt as pe,
  vtt as K,
  xVt as me,
  y7t as q,
  zPt as J,
} from "./app-shared-122c56612a72.js";
import {
  B0t as Y,
  Bmt as X,
  Cht as he,
  Dht as ge,
  Dmt as _e,
  Fon as ve,
  JRt as ye,
  KRt as be,
  Mmt as xe,
  Mon as Se,
  Omt as Ce,
  Ryn as we,
  Sht as Te,
  Tht as Ee,
  Uon as De,
  Upt as Oe,
  Wpt as ke,
  YAn as Ae,
  Z0t as je,
  ZAn as Me,
  _Zt as Ne,
  _ht as Pe,
  bht as Fe,
  bmt as Ie,
  cmt as Le,
  imt as Re,
  jmt as ze,
  lmt as Be,
  mht as Ve,
  nmt as He,
  omt as Ue,
  oyn as We,
  pht as Ge,
  qRt as Ke,
  rmt as qe,
  smt as Je,
  syn as Ye,
  vZt as Xe,
  vht as Ze,
  vmt as Qe,
  xht as $e,
  yht as et,
  zmt as tt,
  zyn as nt,
} from "./app-initial-69cd8dbddec5.js";
import {
  My as rt,
  Ny as it,
  cg as at,
  lg as ot,
} from "./app-primary-1a9a7a89414a.js";
import {
  n as st,
  t as ct,
} from "./computer-history-plugin-icon-316126a86c18.js";
import {
  r as lt,
  t as ut,
} from "./computer-history-suggestion-prompt-7e7eee07d699.js";
import { a as dt, i as ft } from "./computer-history-query-75d4796db2a4.js";
import {
  a as pt,
  i as mt,
} from "./computer-history-suggestions-8f16417229b3.js";
import {
  a as ht,
  i as gt,
  n as _t,
  t as vt,
} from "./entry-point-availability-4561ccbdd7c0.js";
function yt(e) {
  let t = (0, bt.c)(15),
    { onDismiss: n, onViewRecap: r } = e,
    i = T(),
    a,
    o,
    s,
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, Z.jsx)(y, {
        id: `computerHistory.weeklyInsightsAnnouncement.title`,
        defaultMessage: `Your week in Computer History`,
        description: `Title of an announcement offering a recap of the user's recent Computer History`,
      })),
      (o = (0, Z.jsx)(y, {
        id: `computerHistory.weeklyInsightsAnnouncement.description`,
        defaultMessage: `See insights based on your past week of computer activity`,
        description: `Description of an announcement offering a recap of insights from the user's recent computer activity`,
      })),
      (s = (0, Z.jsx)(`img`, {
        alt: ``,
        src: ct,
        className: `h-8 w-8 shrink-0`,
      })),
      (c = (0, Z.jsx)(y, {
        id: `computerHistory.weeklyInsightsAnnouncement.viewRecap`,
        defaultMessage: `View recap`,
        description: `Button that requests a personalized recap of insights from the user's Computer History`,
      })),
      (t[0] = a),
      (t[1] = o),
      (t[2] = s),
      (t[3] = c))
    : ((a = t[0]), (o = t[1]), (s = t[2]), (c = t[3]));
  let l;
  t[4] !== i || t[5] !== r
    ? ((l = {
        label: c,
        onClick: () => {
          r(
            i.formatMessage(
              {
                id: `computerHistory.weeklyInsightsAnnouncement.weeklyRecapPrompt`,
                defaultMessage: `Give me a fun recap of my {computerHistoryPlugin}, including work patterns, distractions, favorite shortcuts, my writing style, and a light roast`,
                description: `Submitted conversation prompt asking Codex for an entertaining recap of the user's Computer History, including a mention of the Computer History plugin`,
              },
              {
                computerHistoryPlugin: Ee({
                  defaultPrompt: null,
                  pluginDisplayName: i.formatMessage(ut),
                  pluginId: `${re}@${z}`,
                }).trim(),
              },
            ),
          );
        },
      }),
      (t[4] = i),
      (t[5] = r),
      (t[6] = l))
    : (l = t[6]);
  let u;
  t[7] === i
    ? (u = t[8])
    : ((u = i.formatMessage({
        id: `computerHistory.weeklyInsightsAnnouncement.dismissLabel`,
        defaultMessage: `Dismiss Computer History weekly insights`,
        description: `Accessible label for dismissing the announcement offering a recap of weekly Computer History insights`,
      })),
      (t[7] = i),
      (t[8] = u));
  let d;
  t[9] !== n || t[10] !== u
    ? ((d = { ariaLabel: u, icon: U, onClick: n }),
      (t[9] = n),
      (t[10] = u),
      (t[11] = d))
    : (d = t[11]);
  let f;
  return (
    t[12] !== l || t[13] !== d
      ? ((f = (0, Z.jsx)(rt, {
          title: a,
          description: o,
          leadingVisual: s,
          primaryAction: l,
          dismissAction: d,
        })),
        (t[12] = l),
        (t[13] = d),
        (t[14] = f))
      : (f = t[14]),
    f
  );
}
var bt, Z;
function xt() {
  return (xt = e(() => {
    ((bt = G()), pe(), x(), st(), lt(), it(), W(), ge(), (Z = R()));
  }))();
}
function St(e, t = Date.now()) {
  let n = t - Tt;
  return e.some(({ startMs: e }) => e <= n)
    ? Ct(e, n, t) >= Dt && Ct(e, t - Et, t) >= Ot
    : !1;
}
function Ct(e, t, n) {
  let r = e
      .map((e) => ({
        endMs: Math.min(e.endMs, n),
        startMs: Math.max(e.startMs, t),
      }))
      .filter(({ endMs: e, startMs: t }) => e > t)
      .sort((e, t) => e.startMs - t.startMs),
    i = 0,
    a = t;
  for (let { endMs: e, startMs: t } of r)
    e <= a || ((i += e - Math.max(t, a)), (a = e));
  return i;
}
var wt, Tt, Et, Dt, Ot, kt, At;
function jt() {
  return (jt = e(() => {
    (B(),
      dt(),
      pt(),
      p(),
      o(),
      (wt = 36e5),
      (Tt = 168 * wt),
      (Et = 48 * wt),
      (Dt = 48 * wt),
      (Ot = 6 * wt),
      (kt = b(
        `computer-history-weekly-insights-announcement-dismissed-v1`,
        !1,
      )),
      (At = w(u, ({ get: e }) => {
        if (e(kt) || !e(mt)) return `ineligible`;
        let t = e(ft);
        return t.isPending
          ? `loading`
          : !t.isSuccess || t.data == null
            ? `ineligible`
            : St(t.data)
              ? `eligible`
              : `ineligible`;
      })));
  }))();
}
function Mt(e) {
  let t = (0, Nt.c)(18),
    { onDismiss: n, onReplay: r, onShown: i } = e,
    a = T(),
    o = (0, Pt.useRef)(!1),
    s;
  t[0] === i
    ? (s = t[1])
    : ((s = () => {
        o.current || ((o.current = !0), i());
      }),
      (t[0] = i),
      (t[1] = s));
  let c = (0, Pt.useEffectEvent)(s),
    l;
  t[2] === c
    ? (l = t[3])
    : ((l = () => {
        c();
      }),
      (t[2] = c),
      (t[3] = l));
  let u;
  (t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = []), (t[4] = u))
    : (u = t[4]),
    (0, Pt.useEffect)(l, u));
  let d, f, p;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, Q.jsx)(y, {
        id: `codexReplay.homeAnnouncement.title`,
        defaultMessage: `See how codex handles imported tasks`,
        description: `Title of a Codex desktop Home announcement inviting a new user to compare Codex with a previously imported coding task`,
      })),
      (f = (0, Q.jsx)(y, {
        id: `codexReplay.homeAnnouncement.description`,
        defaultMessage: `Replay a task you imported from another agent and compare the results.`,
        description: `Description of a Codex desktop Home announcement; replay means running Codex on an imported coding task and comparing the results`,
      })),
      (p = (0, Q.jsx)(y, {
        id: `codexReplay.homeAnnouncement.action`,
        defaultMessage: `Replay a task`,
        description: `Button label for installing Codex Replay and opening its existing imported-task selection flow`,
      })),
      (t[5] = d),
      (t[6] = f),
      (t[7] = p))
    : ((d = t[5]), (f = t[6]), (p = t[7]));
  let m;
  t[8] === r
    ? (m = t[9])
    : ((m = { label: p, onClick: r }), (t[8] = r), (t[9] = m));
  let h;
  t[10] === a
    ? (h = t[11])
    : ((h = a.formatMessage({
        id: `codexReplay.homeAnnouncement.dismiss`,
        defaultMessage: `Dismiss imported task replay announcement`,
        description: `Accessible label for dismissing the Codex desktop Home announcement about replaying an imported coding task`,
      })),
      (t[10] = a),
      (t[11] = h));
  let g;
  t[12] !== n || t[13] !== h
    ? ((g = { ariaLabel: h, icon: U, onClick: n }),
      (t[12] = n),
      (t[13] = h),
      (t[14] = g))
    : (g = t[14]);
  let _;
  return (
    t[15] !== m || t[16] !== g
      ? ((_ = (0, Q.jsx)(`div`, {
          className: `select-none`,
          children: (0, Q.jsx)(rt, {
            title: d,
            description: f,
            primaryAction: m,
            dismissAction: g,
          }),
        })),
        (t[15] = m),
        (t[16] = g),
        (t[17] = _))
      : (_ = t[17]),
    _
  );
}
var Nt, Pt, Q;
function Ft() {
  return (Ft = e(() => {
    ((Nt = G()), (Pt = F()), x(), it(), W(), (Q = R()));
  }))();
}
function It({
  desktopOnboardingCompletedAt: e,
  hasBeenShownForAccount: t,
  histories: n,
  isDismissed: r,
  nowMs: i,
}) {
  return !t && !r && Bt(e, i) && _e(n);
}
function Lt(e) {
  let t = (0, Vt.c)(25),
    { enabled: n } = e,
    r = q(tt) === !0,
    a = n && !r,
    o = ae(u),
    { accountId: c, isLoading: d } = l(),
    { data: f, isLoading: p } = je(),
    h = f?.desktop_onboarding_completed_at,
    g = q(Gt),
    _;
  t[0] !== c || t[1] !== g
    ? ((_ = () => ({
        accountId: c,
        isDismissed: !1,
        shownAccountIdsAtMount: g,
      })),
      (t[0] = c),
      (t[1] = g),
      (t[2] = _))
    : (_ = t[2]);
  let [v, y] = (0, Ht.useState)(_);
  (v.accountId !== c ||
    (v.shownAccountIdsAtMount === void 0 && g !== void 0)) &&
    y({ accountId: c, isDismissed: !1, shownAccountIdsAtMount: g });
  let b = v.accountId === c ? v.shownAccountIdsAtMount : g,
    x = v.accountId === c && v.isDismissed,
    { client: S, isLoading: C } = m(),
    [w, ee] = (0, Ht.useState)(null),
    T = c != null && b?.[c] === !0,
    E = Date.now(),
    D;
  D =
    !a || x || T
      ? `ineligible`
      : d || p || b === void 0
        ? `loading`
        : c == null || !Bt(h, E)
          ? `ineligible`
          : `eligible`;
  let te = D === `eligible`,
    O;
  t[3] === te ? (O = t[4]) : ((O = { enabled: te }), (t[3] = te), (t[4] = O));
  let { data: k, isLoading: A } = ne(Qe, s, O),
    j = D;
  D === `eligible` &&
    (A
      ? (j = `loading`)
      : It({
          desktopOnboardingCompletedAt: h,
          hasBeenShownForAccount: T,
          histories: k,
          isDismissed: x,
          nowMs: E,
        }) || (j = `ineligible`));
  let M = w?.accountId === c && w.enabled;
  if (!C && j === `eligible` && c != null && w?.accountId !== c) {
    let e;
    (t[5] === S
      ? (e = t[6])
      : ((e = i(S, Ut).get(`enabled`, !1)), (t[5] = S), (t[6] = e)),
      (M = e === !0),
      ee({ accountId: c, enabled: M }));
  }
  let N;
  t[7] === o
    ? (N = t[8])
    : ((N = (e) => {
        o.get(le).logProductEvent(Pe, {
          action: {
            click: Ze.CODEX_REPLAY_ONBOARDING_ANNOUNCEMENT_ACTION_TYPE_CLICK,
            dismiss:
              Ze.CODEX_REPLAY_ONBOARDING_ANNOUNCEMENT_ACTION_TYPE_DISMISS,
            view: Ze.CODEX_REPLAY_ONBOARDING_ANNOUNCEMENT_ACTION_TYPE_VIEW,
          }[e],
        });
      }),
      (t[7] = o),
      (t[8] = N));
  let P = N,
    F;
  t[9] !== c || t[10] !== o
    ? ((F = () => {
        c != null && o.set(Gt, { ...o.get(Gt), [c]: !0 });
      }),
      (t[9] = c),
      (t[10] = o),
      (t[11] = F))
    : (F = t[11]);
  let I = F,
    L;
  t[12] !== P || t[13] !== I
    ? ((L = () => {
        (P(`dismiss`), I(), y(zt));
      }),
      (t[12] = P),
      (t[13] = I),
      (t[14] = L))
    : (L = t[14]);
  let R = j === `eligible` && M,
    z = j === `loading` || (j === `eligible` && C),
    B,
    V;
  t[15] !== P || t[16] !== I
    ? ((B = () => {
        (P(`view`), I());
      }),
      (V = () => {
        (P(`click`), I(), y(Rt));
      }),
      (t[15] = P),
      (t[16] = I),
      (t[17] = B),
      (t[18] = V))
    : ((B = t[17]), (V = t[18]));
  let H;
  return (
    t[19] !== L || t[20] !== R || t[21] !== z || t[22] !== B || t[23] !== V
      ? ((H = {
          dismiss: L,
          isEligible: R,
          isLoading: z,
          markShown: B,
          replay: V,
        }),
        (t[19] = L),
        (t[20] = R),
        (t[21] = z),
        (t[22] = B),
        (t[23] = V),
        (t[24] = H))
      : (H = t[24]),
    H
  );
}
function Rt(e) {
  return { ...e, isDismissed: !0 };
}
function zt(e) {
  return { ...e, isDismissed: !0 };
}
function Bt(e, t) {
  if (e == null) return !1;
  let n = t - Date.parse(e);
  return n >= 0 && n < Wt;
}
var Vt, Ht, Ut, Wt, Gt, Kt;
function qt() {
  return (qt = e(() => {
    ((Vt = G()),
      he(),
      B(),
      (Ht = F()),
      S(),
      Y(),
      X(),
      A(),
      p(),
      h(),
      f(),
      o(),
      ze(),
      (Ut = `3781811128`),
      (Wt = 6048e5),
      (Gt = b(`codex-replay-home-announcement-shown-account-ids`, {})),
      (Kt = `[@Codex Replay](plugin://codex-replay@openai-curated-remote) Open the Replay controller.`));
  }))();
}
async function Jt({
  scope: e,
  navigateToLocalConversation: t,
  onReplay: n,
  showPluginInstallDetails: r,
}) {
  try {
    let i = await e.queryClient.fetchQuery({
      ...e.query.getOptions(d, {
        hostId: s,
        marketplacePath: null,
        pluginName: `codex-replay`,
        remoteMarketplaceName: v,
      }),
      retry: !1,
    });
    r(se(i), {
      hostId: `local`,
      marketplaceAnalytics: Ye.globalAnnouncement,
      onSuccess: async () => {
        let n = `catalog_reload_failed`,
          r = null;
        try {
          if (
            (await nt({
              scope: e,
              hostId: `local`,
              queryClient: e.queryClient,
            }),
            (n = `mcp_timeout`),
            await Yt(e),
            (n = `mode_unavailable`),
            !Me(`switchToMode3`, `codex_replay_home_announcement`))
          )
            throw Error(`Codex mode is unavailable`);
          ((n = `conversation_start_failed`),
            (r = await Zt(e, t)),
            (n = `conversation_started`));
        } catch (t) {
          en(e, t);
        } finally {
          e.get(le).logProductEvent($e, {
            outcome: {
              conversation_started:
                Te.CODEX_REPLAY_ONBOARDING_LAUNCH_OUTCOME_CONVERSATION_STARTED,
              catalog_reload_failed:
                Te.CODEX_REPLAY_ONBOARDING_LAUNCH_OUTCOME_CATALOG_RELOAD_FAILED,
              mcp_timeout:
                Te.CODEX_REPLAY_ONBOARDING_LAUNCH_OUTCOME_MCP_TIMEOUT,
              mode_unavailable:
                Te.CODEX_REPLAY_ONBOARDING_LAUNCH_OUTCOME_MODE_UNAVAILABLE,
              conversation_start_failed:
                Te.CODEX_REPLAY_ONBOARDING_LAUNCH_OUTCOME_CONVERSATION_START_FAILED,
            }[n],
            threadId: r ?? void 0,
          });
        }
      },
    }) && n();
  } catch (t) {
    en(e, t);
  }
}
async function Yt(e) {
  let t = Error(
      e.get(a).formatMessage({
        id: `codexReplay.homeAnnouncement.mcpTimeout`,
        defaultMessage: `Codex Replay did not become ready in time`,
        description: `Error shown after installing Codex Replay when its MCP server does not become ready before the launch timeout`,
      }),
    ),
    n = Date.now() + nn;
  for (; Date.now() < n; ) {
    let r = n - Date.now();
    try {
      if (
        (
          await Xt(
            j(e, `local`, `toolsAndAuthOnly`, { priority: `interactive` }),
            r,
            t,
          )
        ).data.some(
          (e) =>
            e.name === `codex-replay` &&
            e.tools.open_controller?.name === `open_controller`,
        )
      )
        return;
    } catch (e) {
      if (e === t) throw t;
    }
    let i = Math.min(tn, n - Date.now());
    i > 0 &&
      (await new Promise((e) => {
        setTimeout(e, i);
      }));
  }
  throw t;
}
function Xt(e, t, n) {
  return new Promise((r, i) => {
    let a = setTimeout(() => {
      i(n);
    }, t);
    e.then(
      (e) => {
        (clearTimeout(a), r(e));
      },
      (e) => {
        (clearTimeout(a), i(e instanceof Error ? e : Error(String(e))));
      },
    );
  });
}
async function Zt(e, t) {
  let n = Kt,
    r = await Ne([`~`], { prompt: n });
  if (r.cwd == null) throw Error(`Missing projectless thread cwd`);
  let i = await Ve(e, s, null),
    a = Qt(),
    o = await ye(
      e,
      s,
      {
        collaborationMode: null,
        cwd: r.cwd,
        initialTitle: `Codex Replay`,
        input: [{ type: `text`, text: n, text_elements: [] }],
        projectlessOutputDirectory: r.projectlessOutputDirectory,
        serviceTier: i,
        skipAutoTitleGeneration: !0,
        threadSource: `codex_replay`,
        turnTrigger: `codex_replay`,
        useAppServerPermissionDefault: !0,
        workspaceKind: `projectless`,
        workspaceRoots: r.workspaceRoots,
      },
      {
        afterConversationCreated: (t) => {
          a = $t(e, t);
        },
      },
    );
  if (o.status === `outcome-unknown`) throw (a.stop(), be(e, o));
  t(o.conversationId);
  let c = be(e, o);
  if (c != null) throw (a.stop(), c);
  return (
    o.firstTurn.status === `accepted`
      ? a.setFirstTurnId(o.firstTurn.turnId)
      : a.stop(),
    o.conversationId
  );
}
function Qt() {
  return { setFirstTurnId: () => {}, stop: () => {} };
}
function $t(e, t) {
  let n = new oe(e).getForHostIdOrThrow(s),
    r = null,
    i = new Set(),
    a = null,
    o = !1,
    c = [],
    l = () => {
      if (!o) {
        o = !0;
        for (let e of c) e();
      }
    },
    u = n.addNotificationCallback(`item/completed`, ({ params: e }) => {
      e.threadId === t &&
        e.item.type === `mcpToolCall` &&
        e.item.server === `codex-replay` &&
        e.item.tool === `open_controller` &&
        i.add(e.turnId);
    }),
    d = n.addNotificationCallback(`turn/completed`, ({ params: e }) => {
      if (!(e.threadId !== t || (r != null && e.turn.id !== r))) {
        if (r == null) {
          a = { status: e.turn.status, turnId: e.turn.id };
          return;
        }
        f(e.turn.id, e.turn.status);
      }
    });
  c.push(u, d);
  function f(n, r) {
    let a;
    ((a =
      r === `failed`
        ? `failed`
        : r === `interrupted`
          ? `interrupted`
          : i.has(n)
            ? `completed_with_open_controller`
            : `completed_without_open_controller`),
      e.get(le).logProductEvent(et, {
        outcome: {
          completed_with_open_controller:
            Fe.CODEX_REPLAY_ONBOARDING_FIRST_TURN_OUTCOME_COMPLETED_WITH_OPEN_CONTROLLER,
          completed_without_open_controller:
            Fe.CODEX_REPLAY_ONBOARDING_FIRST_TURN_OUTCOME_COMPLETED_WITHOUT_OPEN_CONTROLLER,
          failed: Fe.CODEX_REPLAY_ONBOARDING_FIRST_TURN_OUTCOME_FAILED,
          interrupted:
            Fe.CODEX_REPLAY_ONBOARDING_FIRST_TURN_OUTCOME_INTERRUPTED,
        }[a],
        threadId: t,
        turnId: n,
      }),
      l());
  }
  return {
    setFirstTurnId: (e) => {
      ((r = e), a?.turnId === e && f(a.turnId, a.status));
    },
    stop: l,
  };
}
function en(e, t) {
  (ie.error(`Failed to install or start Codex Replay`, {
    safe: {},
    sensitive: { error: t },
  }),
    e.get(k).danger(at(t, e.get(a)), {
      errorAnalytics: {
        toastId: `codexReplayHomeAnnouncementActions.reportCodexReplayStartError`,
      },
    }));
}
var tn, nn;
function rn() {
  return (rn = e(() => {
    (he(),
      pe(),
      H(),
      V(),
      Ke(),
      Ge(),
      Ae(),
      ot(),
      E(),
      J(),
      Xe(),
      We(),
      we(),
      r(),
      c(),
      A(),
      h(),
      P(),
      qt(),
      (tn = 500),
      (nn = 12e4));
  }))();
}
function an(e) {
  let t = (0, sn.c)(9),
    { onDismiss: n, onImport: r, providerId: i, onShown: a } = e,
    o = (0, cn.useRef)(!1),
    s;
  t[0] === a
    ? (s = t[1])
    : ((s = () => {
        o.current || ((o.current = !0), a());
      }),
      (t[0] = a),
      (t[1] = s));
  let c = (0, cn.useEffectEvent)(s),
    l;
  t[2] === c
    ? (l = t[3])
    : ((l = () => {
        c();
      }),
      (t[2] = c),
      (t[3] = l));
  let u;
  (t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = []), (t[4] = u))
    : (u = t[4]),
    (0, cn.useEffect)(l, u));
  let d;
  return (
    t[5] !== n || t[6] !== r || t[7] !== i
      ? ((d = (0, $.jsx)(on, { onDismiss: n, onImport: r, providerId: i })),
        (t[5] = n),
        (t[6] = r),
        (t[7] = i),
        (t[8] = d))
      : (d = t[8]),
    d
  );
}
function on(e) {
  let t = (0, sn.c)(19),
    { onDismiss: n, onImport: r, providerId: i } = e,
    a = T(),
    o = i === `claude-code` ? `claudeCode` : i,
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, $.jsx)(Le, { compact: !0, sourceIconVariant: `neutral` })),
      (t[0] = s))
    : (s = t[0]);
  let c, l, u;
  t[1] !== o || t[2] !== i
    ? ((c =
        i == null
          ? (0, $.jsx)(y, {
              id: `externalAgentImport.homeBeacon.title`,
              defaultMessage: `Bring your work into ChatGPT`,
              description: `Title shown in the Home banner prompting users to import work from another AI tool`,
            })
          : (0, $.jsx)(y, {
              id: `externalAgentImport.homeBeacon.personalizedTitle`,
              defaultMessage: `Bring your {provider, select, cursor {Cursor} claudeCode {Claude Code} other {Claude Cowork}} work into ChatGPT`,
              description: `Import banner title; provider selects the detected AI product's brand name`,
              values: { provider: o },
            })),
      (l =
        i == null
          ? (0, $.jsx)(y, {
              id: `externalAgentImport.homeBeacon.description`,
              defaultMessage: `Import your setup, projects, and chats from other AI tools so you can continue here—and keep future changes in sync`,
              description: `Description shown in the Home banner prompting users to import work from another AI tool`,
            })
          : (0, $.jsx)(y, {
              id: `externalAgentImport.homeBeacon.personalizedDescription`,
              defaultMessage: `Import your setup, projects, and chats from {provider, select, cursor {Cursor} claudeCode {Claude Code} other {Claude Cowork}} so you can continue here—and keep future changes in sync`,
              description: `Import banner description; provider selects the detected AI product's brand name`,
              values: { provider: o },
            })),
      (u =
        i == null
          ? (0, $.jsx)(y, {
              id: `externalAgentImport.homeBeacon.action`,
              defaultMessage: `Import your context`,
              description: `Button label in the Home banner that opens external agent import`,
            })
          : (0, $.jsx)(y, {
              id: `externalAgentImport.homeBeacon.personalizedAction`,
              defaultMessage: `Import from {provider, select, cursor {Cursor} claudeCode {Claude Code} other {Claude Cowork}}`,
              description: `Button opening import review; provider selects the detected AI product's brand name`,
              values: { provider: o },
            })),
      (t[1] = o),
      (t[2] = i),
      (t[3] = c),
      (t[4] = l),
      (t[5] = u))
    : ((c = t[3]), (l = t[4]), (u = t[5]));
  let d;
  t[6] !== r || t[7] !== u
    ? ((d = { label: u, onClick: r }), (t[6] = r), (t[7] = u), (t[8] = d))
    : (d = t[8]);
  let f;
  t[9] === a
    ? (f = t[10])
    : ((f = a.formatMessage({
        id: `externalAgentImport.homeBeacon.dismiss`,
        defaultMessage: `Dismiss import banner`,
        description: `Accessible label for dismissing the external agent import Home banner`,
      })),
      (t[9] = a),
      (t[10] = f));
  let p;
  t[11] !== n || t[12] !== f
    ? ((p = { ariaLabel: f, icon: U, onClick: n }),
      (t[11] = n),
      (t[12] = f),
      (t[13] = p))
    : (p = t[13]);
  let m;
  return (
    t[14] !== c || t[15] !== l || t[16] !== d || t[17] !== p
      ? ((m = (0, $.jsx)(`div`, {
          className: `select-none`,
          children: (0, $.jsx)(rt, {
            leadingVisual: s,
            title: c,
            description: l,
            primaryAction: d,
            dismissAction: p,
          }),
        })),
        (t[14] = c),
        (t[15] = l),
        (t[16] = d),
        (t[17] = p),
        (t[18] = m))
      : (m = t[18]),
    m
  );
}
var sn, cn, $;
function ln() {
  return (ln = e(() => {
    ((sn = G()), (cn = F()), x(), it(), Be(), W(), ($ = R()));
  }))();
}
function un({ histories: e, importStatus: t }) {
  let n = t.latestImportedAtMs;
  for (let t of e) {
    if (t.successes.length === 0) continue;
    let e = Number(t.completedAtMs);
    n = n == null ? e : Math.max(n, e);
  }
  return n;
}
function dn({
  hasImportableItems: e,
  isExperimentEnabled: t,
  lastShownAtMs: n,
  latestImportedAtMs: r,
  nowMs: i,
}) {
  return e && t && hn(n, i) && !gn(r, i);
}
function fn(e) {
  let n = (0, _n.c)(27),
    { enabled: r } = e === void 0 ? {} : e,
    i = r === void 0 || r,
    a = q(tt) === !0,
    o = i && !a,
    c = ae(u),
    l = ce(),
    d = q(Se) ?? !1,
    f;
  n[0] !== d || n[1] !== l.pathname
    ? ((f = De({
        hideFirstNewThreadOnboardingPromos: d,
        pathname: l.pathname,
      })),
      (n[0] = d),
      (n[1] = l.pathname),
      (n[2] = f))
    : (f = n[2]);
  let p = f,
    h = q(wn),
    g = q(xe),
    [_] = (0, vn.useState)(pn),
    v;
  n[3] === h ? (v = n[4]) : ((v = () => h), (n[3] = h), (n[4] = v));
  let [y, b] = (0, vn.useState)(v);
  y === void 0 && h !== void 0 && b(h);
  let [x, S] = (0, vn.useState)(!1),
    [C, w] = (0, vn.useState)(!1),
    ee = C ? y : h,
    { getExperiment: T, isLoading: E } = m(),
    D = o && !p && !E ? T(bn, { disableExposureLog: !0 }) : null,
    O =
      D?.__evaluation?.is_user_in_experiment === !0 &&
      D.__evaluation.is_experiment_active === !0,
    k = O ? bn : yn,
    A =
      o &&
      !p &&
      !E &&
      T(k, { disableExposureLog: !0 }).get(`enabled`, !1) === !0,
    j = te(Re),
    M = Ue(j),
    N = ee !== void 0 && hn(ee, _),
    P = g?.hostId === s,
    F = o && !p && N && !x && !P,
    {
      data: I,
      isError: R,
      isFetching: z,
      isLoading: B,
    } = ne(Qe, s, { enabled: F }),
    {
      data: V,
      isError: H,
      isFetching: re,
      isLoading: ie,
    } = ne(Ie, { hostId: s, providers: M }, { enabled: F }),
    oe = I == null || V == null ? null : un({ histories: I, importStatus: V }),
    se = gn(oe, _),
    U =
      F &&
      I != null &&
      V != null &&
      !R &&
      !z &&
      !B &&
      !H &&
      !re &&
      !ie &&
      !se &&
      (!O || !Ce({ histories: I, importStatus: V })),
    le = qe(),
    W = ke({
      cacheDiscovery: !0,
      enabled: U,
      hostId: s,
      providers: M,
      refetchOnWindowFocus: !0,
      retry: !1,
      sessionLimits: le,
    }),
    ue = O
      ? xn.find(
          (e) =>
            M.includes(e) && W.detectedItems.some((t) => t.providerId === e),
        )
      : void 0,
    G =
      o &&
      !x &&
      !P &&
      !R &&
      !H &&
      ee !== void 0 &&
      (!O ||
        (U &&
          ue != null &&
          !W.isDetectionFetching &&
          !W.isDetectionError &&
          !W.hasDetectionRefreshError)) &&
      dn({
        hasImportableItems: W.hasImportableItems,
        isExperimentEnabled: !0,
        lastShownAtMs: ee,
        latestImportedAtMs: oe,
        nowMs: _,
      }),
    de;
  if (
    n[5] !== k ||
    n[6] !== T ||
    n[7] !== G ||
    n[8] !== O ||
    n[9] !== E ||
    n[10] !== p
  ) {
    let e = G && !p && !E ? T(k) : null;
    ((de =
      e?.get(`enabled`, !1) === !0 &&
      (!O ||
        (e.__evaluation?.is_user_in_experiment === !0 &&
          e.__evaluation.is_experiment_active === !0))),
      (n[5] = k),
      (n[6] = T),
      (n[7] = G),
      (n[8] = O),
      (n[9] = E),
      (n[10] = p),
      (n[11] = de));
  } else de = n[11];
  let pe = de,
    K;
  n[12] !== c || n[13] !== S
    ? ((K = () => {
        (t(c, L, {
          action: fe.CODEX_EXTERNAL_AGENT_IMPORT_HOME_BEACON_ACTION_DISMISSED,
        }),
          S(!0));
      }),
      (n[12] = c),
      (n[13] = S),
      (n[14] = K))
    : (K = n[14]);
  let me =
      o &&
      !p &&
      !x &&
      (y === void 0 ||
        (N &&
          (E || (A && (z || B || re || ie || (U && W.isDetectionFetching)))))),
    J;
  n[15] !== c || n[16] !== w
    ? ((J = () => {
        (w(!0),
          t(c, L, {
            action: fe.CODEX_EXTERNAL_AGENT_IMPORT_HOME_BEACON_ACTION_SHOWN,
          }),
          c.set(wn, Date.now()));
      }),
      (n[15] = c),
      (n[16] = w),
      (n[17] = J))
    : (J = n[17]);
  let Y;
  n[18] === c
    ? (Y = n[19])
    : ((Y = () => {
        (t(c, L, {
          action:
            fe.CODEX_EXTERNAL_AGENT_IMPORT_HOME_BEACON_ACTION_IMPORT_CLICKED,
        }),
          mn(c));
      }),
      (n[18] = c),
      (n[19] = Y));
  let X;
  return (
    n[20] !== pe ||
    n[21] !== ue ||
    n[22] !== K ||
    n[23] !== me ||
    n[24] !== J ||
    n[25] !== Y
      ? ((X = {
          dismiss: K,
          isEligible: pe,
          providerId: ue,
          isLoading: me,
          markShown: J,
          openImport: Y,
        }),
        (n[20] = pe),
        (n[21] = ue),
        (n[22] = K),
        (n[23] = me),
        (n[24] = J),
        (n[25] = Y),
        (n[26] = X))
      : (X = n[26]),
    X
  );
}
function pn() {
  return Date.now();
}
function mn(e) {
  C(
    async () => {
      let { runExternalAgentImportCommand: e } = await import(
        `./run-external-agent-import-command-bee1bcff52aa.js`
      );
      return { runExternalAgentImportCommand: e };
    },
    __vite__mapDeps([0, 1, 2, 3, 4, 5]),
    import.meta.url,
  )
    .then(({ runExternalAgentImportCommand: t }) => t(e, `home_beacon`))
    .catch(() => void 0);
}
function hn(e, t) {
  return e == null || t - e >= Sn;
}
function gn(e, t) {
  return e != null && t - e < Cn;
}
var _n, vn, yn, bn, xn, Sn, Cn, wn;
function Tn() {
  return (Tn = e(() => {
    ((_n = G()),
      _(),
      B(),
      (vn = F()),
      O(),
      X(),
      ve(),
      A(),
      p(),
      h(),
      f(),
      o(),
      ze(),
      Je(),
      He(),
      Oe(),
      n(),
      (yn = `463876344`),
      (bn = `1602805785`),
      (xn = [`cursor`, `claude-code`, `claude-cowork`]),
      (Sn = 2592e6),
      (Cn = 5184e6),
      (wn = b(`external-agent-import-home-beacon-last-shown-at`, null)));
  }))();
}
function En(e) {
  let t = (0, On.c)(13),
    n;
  t[0] === e
    ? (n = t[1])
    : ((n = e === void 0 ? {} : e), (t[0] = e), (t[1] = n));
  let { enabled: r } = n,
    i = r === void 0 || r,
    a = ae(u),
    { key: o } = ce(),
    s = q(Mn) ?? ue(jn, !1),
    c = q(Nn),
    l = q(Pn),
    [d, f] = (0, kn.useState)(!1),
    [p] = (0, kn.useState)(Dn),
    [m, h] = (0, kn.useState)(`loading`);
  if (c != null && m === `loading`) {
    let e = An[c.shownCount - 1] ?? 30;
    (l?.routeEntryKey === o && l.lastShownAtMs === c.lastShownAtMs) ||
    c.lastShownAtMs == null ||
    p - c.lastShownAtMs >= e * 864e5
      ? h(`eligible`)
      : h(`cooldown`);
  }
  let g = i && !d && !s && m === `eligible`,
    _;
  t[2] === g ? (_ = t[3]) : ((_ = { enabled: g }), (t[2] = g), (t[3] = _));
  let v = _t(_),
    y;
  t[4] === a
    ? (y = t[5])
    : ((y = () => {
        (f(!0), a.set(Mn, !0));
      }),
      (t[4] = a),
      (t[5] = y));
  let b = g && v === !0,
    x =
      i && !d && !s && (m === `loading` || (m === `eligible` && v === void 0)),
    S;
  t[6] === a
    ? (S = t[7])
    : ((S = () => {
        (f(!0), a.set(Mn, !0), ht(void 0, `codex_desktop_gift_beacon`));
      }),
      (t[6] = a),
      (t[7] = S));
  let C;
  return (
    t[8] !== y || t[9] !== b || t[10] !== x || t[11] !== S
      ? ((C = { dismiss: y, isEligible: b, isLoading: x, openGiftCredits: S }),
        (t[8] = y),
        (t[9] = b),
        (t[10] = x),
        (t[11] = S),
        (t[12] = C))
      : (C = t[12]),
    C
  );
}
function Dn() {
  return Date.now();
}
var On, kn, An, jn, Mn, Nn, Pn;
function Fn() {
  return (Fn = e(() => {
    ((On = G()),
      B(),
      (kn = F()),
      O(),
      p(),
      N(),
      o(),
      gt(),
      vt(),
      (An = [7, 14, 30]),
      (jn = `has-seen-gift-credits-home-banner`),
      (Mn = b(jn, !1)),
      (Nn = b(`gift-credits-home-beacon-state`, { shownCount: 0 })),
      (Pn = D(u, null)));
  }))();
}
function In(e) {
  let n = (0, Ln.c)(21),
    { onDismiss: r, onOpenGiftCredits: i } = e,
    a = ae(u),
    o = T(),
    { key: s } = ce(),
    c = (0, Rn.useRef)(!1),
    l;
  n[0] !== s || n[1] !== a
    ? ((l = () => {
        if (c.current) return;
        c.current = !0;
        let e = a.get(Nn),
          n = a.get(Pn);
        if (n?.routeEntryKey === s && n.lastShownAtMs === e?.lastShownAtMs)
          return;
        let r = Date.now();
        (a.set(Pn, { lastShownAtMs: r, routeEntryKey: s }),
          a.set(Nn, (e) => ({
            lastShownAtMs: r,
            shownCount: (e?.shownCount ?? 0) + 1,
          })),
          t(a, me, {
            entryPoint: `codex_desktop_gift_beacon`,
            outcome: `shown`,
            step: `entry_exposure`,
          }));
      }),
      (n[0] = s),
      (n[1] = a),
      (n[2] = l))
    : (l = n[2]);
  let d = (0, Rn.useEffectEvent)(l),
    f;
  n[3] === d
    ? (f = n[4])
    : ((f = () => {
        d();
      }),
      (n[3] = d),
      (n[4] = f));
  let p;
  (n[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = []), (n[5] = p))
    : (p = n[5]),
    (0, Rn.useEffect)(f, p));
  let m, h, _, v;
  n[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, zn.jsx)(y, {
        id: `codex.giftCredits.homeBanner.chatgptCredits.title`,
        defaultMessage: `Gift ChatGPT credits`,
        description: `Title shown in the Codex home banner promoting gift credits`,
      })),
      (h = (0, zn.jsx)(y, {
        id: `codex.giftCredits.homeBanner.chatgptCredits.description`,
        defaultMessage: `Send a friend credits they can use for Work or Codex tasks`,
        description: `Description shown in the Codex home banner promoting gift credits`,
      })),
      (_ = (0, zn.jsx)(g, { "aria-hidden": !0, asset: de })),
      (v = (0, zn.jsx)(y, {
        id: `codex.giftCredits.homeBanner.action`,
        defaultMessage: `Gift credits`,
        description: `Button label that opens the ChatGPT gift credits purchase flow`,
      })),
      (n[6] = m),
      (n[7] = h),
      (n[8] = _),
      (n[9] = v))
    : ((m = n[6]), (h = n[7]), (_ = n[8]), (v = n[9]));
  let b;
  n[10] !== i || n[11] !== a
    ? ((b = {
        label: v,
        onClick: () => {
          (t(a, me, {
            entryPoint: `codex_desktop_gift_beacon`,
            outcome: `opened`,
            step: `entry_exposure`,
          }),
            i());
        },
      }),
      (n[10] = i),
      (n[11] = a),
      (n[12] = b))
    : (b = n[12]);
  let x;
  n[13] === o
    ? (x = n[14])
    : ((x = o.formatMessage({
        id: `codex.giftCredits.homeBanner.dismiss`,
        defaultMessage: `Dismiss gift credits banner`,
        description: `Accessible label for dismissing the Codex gift credits home banner`,
      })),
      (n[13] = o),
      (n[14] = x));
  let S;
  n[15] !== r || n[16] !== x
    ? ((S = { ariaLabel: x, icon: M, onClick: r }),
      (n[15] = r),
      (n[16] = x),
      (n[17] = S))
    : (S = n[17]);
  let C;
  return (
    n[18] !== S || n[19] !== b
      ? ((C = (0, zn.jsx)(rt, {
          variant: `beacon`,
          actionsPlacement: `bodyOnNarrow`,
          title: m,
          description: h,
          leadingVisual: _,
          primaryAction: b,
          dismissAction: S,
        })),
        (n[18] = S),
        (n[19] = b),
        (n[20] = C))
      : (C = n[20]),
    C
  );
}
var Ln, Rn, zn;
function Bn() {
  return (Bn = e(() => {
    ((Ln = G()),
      _(),
      I(),
      B(),
      (Rn = F()),
      x(),
      O(),
      ee(),
      K(),
      it(),
      A(),
      p(),
      Fn(),
      (zn = R()));
  }))();
}
export {
  jt as _,
  Tn as a,
  ln as c,
  qt as d,
  Lt as f,
  At as g,
  kt as h,
  En as i,
  rn as l,
  Ft as m,
  Bn as n,
  fn as o,
  Mt as p,
  Fn as r,
  an as s,
  In as t,
  Jt as u,
  yt as v,
  xt as y,
};
//# sourceMappingURL=entry-points-9b28b82f9133.js.map
