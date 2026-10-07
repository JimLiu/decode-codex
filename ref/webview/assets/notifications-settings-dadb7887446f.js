import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  AT as n,
  BT as r,
  Bvt as i,
  CEt as a,
  Din as o,
  Dtn as s,
  EEt as c,
  Ey as l,
  Fy as u,
  GJt as d,
  Gjt as f,
  Gvt as p,
  IT as m,
  JRt as h,
  KJt as g,
  KRt as _,
  KXt as v,
  ME as ee,
  MEt as y,
  Mst as te,
  Nin as b,
  Nst as x,
  Ny as S,
  Oin as C,
  Otn as w,
  PE as T,
  QJt as ne,
  R5t as E,
  Rin as re,
  Stn as D,
  Ty as O,
  UPt as k,
  Wjt as A,
  Y5t as j,
  YPt as ie,
  ZJt as M,
  _2 as N,
  _7t as P,
  _Yt as F,
  cC as ae,
  cfn as I,
  dYt as L,
  eA as oe,
  eln as R,
  f7t as z,
  gC as B,
  gYt as se,
  ikt as V,
  jEt as ce,
  lkt as le,
  m7t as ue,
  mC as de,
  mkt as H,
  oC as fe,
  pC as U,
  pkt as W,
  qRt as pe,
  sfn as me,
  uYt as he,
  v2 as ge,
  vYt as G,
  xtn as _e,
  y7t as K,
  zT as ve,
} from "./app-shared-122c56612a72.js";
import {
  GD as ye,
  HD as be,
  IPn as xe,
  LPn as Se,
  WD as Ce,
  XS as q,
  ZS as we,
  aO as Te,
  iO as Ee,
  jX as De,
  kX as J,
  lp as Oe,
  rO as ke,
  sO as Ae,
  up as je,
} from "./app-initial-69cd8dbddec5.js";
import { n as Me, t as Ne } from "./settings-loading-row-6008cab4f8c4.js";
import {
  i as Pe,
  n as Fe,
  r as Ie,
  t as Le,
} from "./system-notification-permission-f4eb16b0a863.js";
var Y;
function Re() {
  return (Re = e(() => {
    (C(),
      (Y = o({
        permissions: {
          id: `settings.agent.permissionsMode.groupTitle`,
          defaultMessage: `Permissions`,
          description: `Heading for settings that control which permission modes appear in the permissions menu beside the prompt input field`,
        },
        defaultPermissions: {
          id: `settings.agent.permissionsMode.default.title`,
          defaultMessage: `Default permissions`,
          description: `Title for the row controlling whether Default permissions appears in the permissions menu beside the prompt input field`,
        },
        fullAccess: {
          id: `settings.agent.permissionsMode.fullAccess.title`,
          defaultMessage: `Full access`,
          description: `Title for the row controlling whether Full access appears in the permissions menu beside the prompt input field`,
        },
        defaultFileOpenDestination: {
          id: `settings.ide.defaultOpenTarget.label`,
          defaultMessage: `Default file open destination`,
          description: `Label for default file open-in target setting`,
        },
        integratedTerminalShell: {
          id: `settings.openIn.integratedTerminalShell.label`,
          defaultMessage: `Integrated terminal shell`,
          description: `Label for integrated terminal shell setting`,
        },
        agentEnvironment: {
          id: `settings.agentEnvironment.label`,
          defaultMessage: `Agent environment`,
          description: `Label for the agent environment setting`,
        },
        windowsNative: {
          id: `settings.agentEnvironment.windowsNative`,
          defaultMessage: `Windows native`,
          description: `Option label for running the agent natively on Windows`,
        },
        windowsSubsystemForLinux: {
          id: `settings.agentEnvironment.wsl`,
          defaultMessage: `Windows Subsystem for Linux`,
          description: `Option label for running the agent inside WSL`,
        },
        language: {
          id: `settings.ide.language.label`,
          defaultMessage: `Language`,
          description: `Label for language setting`,
        },
        autoDetectLanguage: {
          id: `settings.ide.language.autoOption`,
          defaultMessage: `Auto detect`,
          description: `Auto detect language option`,
        },
        showInMenuBar: {
          id: `settings.general.macMenuBar.label`,
          defaultMessage: `Show in menu bar`,
          description: `Label for the macOS menu bar setting`,
        },
        preventSleepWhileRunning: {
          id: `settings.general.power.preventSleepWhileRunning.label`,
          defaultMessage: `Prevent sleep while running`,
          description: `Label for preventing computer sleep while a task runs`,
        },
        suggestedPrompts: {
          id: `settings.agent.ambientSuggestions.groupTitle`,
          defaultMessage: `Suggested prompts`,
          description: `Label for a setting that enables contextual suggestions for the user's next prompt, derived from project files and connected apps`,
        },
        followUpBehavior: {
          id: `settings.general.followUpQueueMode.label`,
          defaultMessage: `Follow-up behavior`,
          description: `Label for a setting that chooses how a follow-up message sent during an active Codex run is handled`,
        },
        showContextWindowUsage: {
          id: `settings.general.contextUsageIndicator.label`,
          defaultMessage: `Show context window usage`,
          description: `Label for the composer context usage indicator setting`,
        },
        composerGroupTitle: {
          id: `settings.general.composer.groupTitle`,
          defaultMessage: `Composer`,
          description: `Heading for settings related to the prompt and message input area where the user writes to ChatGPT or Codex`,
        },
        plainTextComposer: {
          id: `settings.general.composer.plainTextMode.label`,
          defaultMessage: `Plain text composer`,
          description: `Label for a setting that disables automatic code blocks, lists, and rich links in the message composer`,
        },
        enterBehavior: {
          id: `settings.general.enterBehavior.rowLabel`,
          defaultMessage: `Send shortcut`,
          description: `Label for the enter key behavior setting`,
        },
        queue: {
          id: `settings.general.followUpQueueMode.queue`,
          defaultMessage: `Queue`,
          description: `Option label for holding a follow-up message until the active Codex run finishes`,
        },
        steer: {
          id: `settings.general.followUpQueueMode.interrupt`,
          defaultMessage: `Steer`,
          description: `Option label for applying a follow-up message to the active Codex run instead of queuing it`,
        },
        openSourceLicenses: {
          id: `settings.openSourceLicenses.rowLabel`,
          defaultMessage: `Open source licenses`,
          description: `Label for the open source licenses row`,
        },
        popoutWindow: {
          id: `settings.general.popoutWindow`,
          defaultMessage: `Popout Window`,
          description: `Heading for Codex Popout Window settings, including its global keyboard shortcut`,
        },
        popoutWindowHotkey: {
          id: `settings.general.experimentalFeatures.hotkeyWindowHotkey.label`,
          defaultMessage: `Popout Window hotkey`,
          description: `Label for the global keyboard shortcut that opens or toggles the Codex Popout Window`,
        },
        projectlessChat: {
          id: `settings.general.popoutWindow.projectlessDefault.label`,
          defaultMessage: `Default to standalone chat`,
          description: `Label for a toggle that makes the Popout Window start new chats without a project association`,
        },
        notifications: {
          id: `settings.general.notifications`,
          defaultMessage: `Notifications`,
          description: `Heading for notifications settings group`,
        },
        turnCompletionNotifications: {
          id: `notifications.turnMode.label`,
          defaultMessage: `Turn completion notifications`,
          description: `Label for choosing when the app sends a notification after ChatGPT finishes an agent response or run`,
        },
        permissionNotifications: {
          id: `notifications.permissions.label`,
          defaultMessage: `Enable permission notifications`,
          description: `Toggle label for permission notifications`,
        },
        questionNotifications: {
          id: `notifications.questions.label`,
          defaultMessage: `Enable question notifications`,
          description: `Toggle label for question notifications`,
        },
        never: {
          id: `notifications.turnMode.off`,
          defaultMessage: `Never`,
          description: `Notification timing option that disables alerts when ChatGPT finishes an agent response or run`,
        },
        onlyWhenUnfocused: {
          id: `notifications.turnMode.unfocused`,
          defaultMessage: `Only when unfocused`,
          description: `Notification timing option that alerts after ChatGPT finishes an agent response or run, but only when Codex is not the active app`,
        },
        always: {
          id: `notifications.turnMode.always`,
          defaultMessage: `Always`,
          description: `Notification timing option that alerts whenever ChatGPT finishes an agent response or run`,
        },
        bottomPanel: {
          id: `settings.general.bottomPanel.label`,
          defaultMessage: `Bottom panel`,
          description: `Label for a setting that controls whether the app header shows the bottom-panel launcher`,
        },
        defaultTerminalLocation: {
          id: `settings.general.defaultTerminalLocation.label`,
          defaultMessage: `Default terminal location`,
          description: `Label for default terminal location setting`,
        },
        terminalLocationBottom: {
          id: `settings.general.defaultTerminalLocation.bottom`,
          defaultMessage: `Bottom`,
          description: `Bottom panel option label for default terminal location`,
        },
        terminalLocationRight: {
          id: `settings.general.defaultTerminalLocation.right`,
          defaultMessage: `Right`,
          description: `Right panel option label for default terminal location`,
        },
      })));
  }))();
}
var ze;
function Be() {
  return (Be = e(() => {
    (C(),
      (ze = o({
        importError: {
          id: `notifications.sound.importError`,
          defaultMessage: `Couldn't import this sound. Choose an MP3, WAV, FLAC, or Ogg file under 30 seconds and 10 MB`,
          description: `Error shown when importing a desktop notification sound fails`,
        },
        saveError: {
          id: `notifications.sound.saveError`,
          defaultMessage: `Couldn't change the notification sound. Try again`,
          description: `Error shown when selecting or saving a desktop notification sound fails`,
        },
        previewError: {
          id: `notifications.sound.previewError`,
          defaultMessage: `Couldn't play the sound preview`,
          description: `Error shown when audio playback fails while previewing a notification sound`,
        },
      })));
  }))();
}
function Ve(e) {
  let n = (0, Ue.c)(23),
    { disabled: r } = e,
    i = r !== void 0 && r,
    a = ue(d),
    o = re(),
    s = ce(v.sound),
    { data: l } = K(ge),
    [u, f] = (0, We.useState)(!1),
    p = (0, We.useRef)(null),
    m,
    g;
  (n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = () => () => p.current?.abort()), (g = []), (n[0] = m), (n[1] = g))
    : ((m = n[0]), (g = n[1])),
    (0, We.useEffect)(m, g));
  let ee = y(),
    x = i || u || ee,
    C;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = { value: `default`, label: (0, X.jsx)(b, { ...Ge.default }) }),
      (n[2] = C))
    : (C = n[2]);
  let w;
  n[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = {
        value: `classic`,
        label: (0, X.jsx)(b, {
          id: `notifications.sound.classic`,
          defaultMessage: `Classic`,
          description: `Notification sound option using the original Codex notification sound`,
        }),
      }),
      (n[3] = w))
    : (w = n[3]);
  let T;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = { value: `none`, label: (0, X.jsx)(b, { ...Ge.none }) }),
      (n[4] = T))
    : (T = n[4]);
  let ne;
  n[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ne = {
        value: `Basso`,
        label: (0, X.jsx)(b, {
          id: `notifications.sound.basso`,
          defaultMessage: `Basso`,
          description: `Name of the macOS Basso system alert sound`,
        }),
      }),
      (n[5] = ne))
    : (ne = n[5]);
  let E;
  n[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = {
        value: `Glass`,
        label: (0, X.jsx)(b, {
          id: `notifications.sound.glass`,
          defaultMessage: `Glass`,
          description: `Name of the macOS Glass system alert sound`,
        }),
      }),
      (n[6] = E))
    : (E = n[6]);
  let D;
  n[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = {
        value: `Ping`,
        label: (0, X.jsx)(b, {
          id: `notifications.sound.ping`,
          defaultMessage: `Ping`,
          description: `Name of the macOS Ping system alert sound`,
        }),
      }),
      (n[7] = D))
    : (D = n[7]);
  let O;
  n[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = {
        value: `Pop`,
        label: (0, X.jsx)(b, {
          id: `notifications.sound.pop`,
          defaultMessage: `Pop`,
          description: `Name of the macOS Pop system alert sound`,
        }),
      }),
      (n[8] = O))
    : (O = n[8]);
  let k;
  n[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = {
        value: `Purr`,
        label: (0, X.jsx)(b, {
          id: `notifications.sound.purr`,
          defaultMessage: `Purr`,
          description: `Name of the macOS Purr system alert sound`,
        }),
      }),
      (n[9] = k))
    : (k = n[9]);
  let A;
  n[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = [
        C,
        w,
        T,
        ne,
        E,
        D,
        O,
        k,
        {
          value: `Tink`,
          label: (0, X.jsx)(b, {
            id: `notifications.sound.tink`,
            defaultMessage: `Tink`,
            description: `Name of the macOS Tink system alert sound`,
          }),
        },
      ]),
      (n[10] = A))
    : (A = n[10]);
  let j = A,
    M;
  if (n[11] !== x || n[12] !== o || n[13] !== a) {
    M = function (t) {
      if (x) return;
      p.current?.abort();
      let n = new AbortController();
      ((p.current = n),
        r(t === `custom` ? `none` : t, n.signal),
        f(!0),
        e(t, n)
          .catch(() => {
            (n.abort(),
              a.get(ie).danger(o.formatMessage(ze.saveError), {
                errorAnalytics: { toastId: `notifications.sound.saveError` },
              }));
          })
          .finally(() => f(!1)));
    };
    async function e(e, n) {
      let { signal: s } = n;
      if (e !== `custom`) {
        await c(a, v.sound, e);
        return;
      }
      let l = t.notifications;
      if (l == null) return;
      let u = !1,
        d = await l.importSound({
          decodeAudio: async (e) => {
            let t = await _(e);
            return (t != null && ((u = !0), i(h(e, s), s)), t);
          },
          title: o.formatMessage({
            id: `notifications.sound.chooseTitle`,
            defaultMessage: `Choose notification sound`,
            description: `Title of the native file picker for a custom desktop notification sound`,
          }),
        });
      d.status === `selected`
        ? (u || r(d.sound, s), await c(a, v.sound, d.sound))
        : d.status === `error` &&
          (n.abort(),
          a.get(ie).danger(o.formatMessage(ze.importError), {
            errorAnalytics: { toastId: `notifications.sound.importError` },
          }));
    }
    function r(e, n) {
      let r = t.notifications;
      r == null ||
        n.aborted ||
        i(
          r.previewSound(e, (e) => h(e, n)),
          n,
        );
    }
    function i(e, t) {
      Promise.resolve(e)
        .catch(He)
        .then((e) => {
          !e &&
            !t.aborted &&
            a.get(ie).danger(o.formatMessage(ze.previewError), {
              errorAnalytics: { toastId: `notifications.sound.previewError` },
            });
        });
    }
    ((n[11] = x), (n[12] = o), (n[13] = a), (n[14] = M));
  } else M = n[14];
  let N, P;
  n[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, X.jsx)(b, {
        id: `notifications.sound.label`,
        defaultMessage: `Notification sound`,
        description: `Label for the sound shared by all desktop task notifications`,
      })),
      (P = (0, X.jsx)(b, {
        id: `notifications.sound.description`,
        defaultMessage: `Sound for task completion, permission requests, and questions`,
        description: `Explains that one sound applies to all three kinds of desktop task alerts`,
      })),
      (n[15] = N),
      (n[16] = P))
    : ((N = n[15]), (P = n[16]));
  let F;
  return (
    n[17] !== M ||
    n[18] !== x ||
    n[19] !== u ||
    n[20] !== l?.platform ||
    n[21] !== s
      ? ((F = (0, X.jsx)(S, {
          label: N,
          description: P,
          control: (e) =>
            (0, X.jsxs)(fe, {
              contentWidth: `menuWide`,
              disabled: x,
              align: `end`,
              triggerButton: (0, X.jsx)(be, {
                disabled: x,
                loading: u,
                ...e,
                children: (0, X.jsx)(`span`, {
                  className: `truncate`,
                  children:
                    typeof s == `object`
                      ? s.name
                      : j.find((e) => e.value === s)?.label,
                }),
              }),
              children: [
                j
                  .filter(
                    (e) =>
                      l?.platform === `darwin` ||
                      e.value === "default" ||
                      e.value === `classic` ||
                      e.value === `none`,
                  )
                  .map((e) =>
                    (0, X.jsx)(
                      ae.Item,
                      {
                        disabled: x,
                        rightIconAsset: s === e.value ? te : void 0,
                        onSelect: () => M(e.value),
                        children: e.label,
                      },
                      e.value,
                    ),
                  ),
                typeof s == `object`
                  ? (0, X.jsx)(ae.Item, {
                      disabled: x,
                      rightIconAsset: te,
                      onSelect: () => M(s),
                      children: (0, X.jsx)(`span`, {
                        className: `truncate`,
                        children: s.name,
                      }),
                    })
                  : null,
                t.notifications == null
                  ? null
                  : (0, X.jsx)(ae.Item, {
                      disabled: x,
                      onSelect: () => M(`custom`),
                      children: (0, X.jsx)(b, {
                        id: `notifications.sound.choose`,
                        defaultMessage: `Choose custom sound…`,
                        description: `Menu item opening a native file picker for a custom desktop notification sound`,
                      }),
                    }),
              ],
            }),
        })),
        (n[17] = M),
        (n[18] = x),
        (n[19] = u),
        (n[20] = l?.platform),
        (n[21] = s),
        (n[22] = F))
      : (F = n[22]),
    F
  );
}
function He() {
  return !1;
}
var Ue, We, X, Ge;
function Ke() {
  return (Ke = e(() => {
    ((Ue = me()),
      x(),
      z(),
      G(),
      (We = I()),
      C(),
      U(),
      k(),
      N(),
      oe(),
      g(),
      pe(),
      a(),
      u(),
      ye(),
      Be(),
      (X = R()),
      (Ge = o({
        default: {
          id: `notifications.sound.default`,
          defaultMessage: `Default`,
          description: `Notification sound option using the app's default sound`,
        },
        none: {
          id: `notifications.sound.none`,
          defaultMessage: `None`,
          description: `Notification sound option that silences task alerts`,
        },
      })));
  }))();
}
function qe() {
  let e = (0, Z.c)(7),
    t = K(V),
    n = K(le);
  if (t == null || n == null) {
    let t;
    return (
      e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Q.jsx)(rt, {})), (e[0] = t))
        : (t = e[0]),
      t
    );
  }
  let r = `${n}:${t}`,
    i;
  e[1] !== t || e[2] !== r || e[3] !== n
    ? ((i = (0, Q.jsx)(Ye, { accountId: t, userId: n }, r)),
      (e[1] = t),
      (e[2] = r),
      (e[3] = n),
      (e[4] = i))
    : (i = e[4]);
  let a = i,
    o;
  return (
    e[5] === a
      ? (o = e[6])
      : ((o = (0, Q.jsxs)(Q.Fragment, {
          children: [
            null,
            (0, Q.jsx)(Q.Fragment, {
              children: (0, Q.jsx)(Je, { children: a }),
            }),
          ],
        })),
        (e[5] = a),
        (e[6] = o)),
    o
  );
}
function Je(e) {
  let t = (0, Z.c)(6),
    { children: n } = e,
    r = ue(d);
  switch (K(Oe).status) {
    case `allowed`: {
      let e;
      return (
        t[0] === n
          ? (e = t[1])
          : ((e = (0, Q.jsx)(Q.Fragment, { children: n })),
            (t[0] = n),
            (t[1] = e)),
        e
      );
    }
    case `loading`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(rt, {})), (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `denied`:
      return null;
    case `error`: {
      let e;
      t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(`span`, {
            role: `alert`,
            children: (0, Q.jsx)(b, {
              id: `settings.notifications.chatGpt.accountError`,
              defaultMessage: `Your account information couldn’t be loaded`,
              description: `Error in Notifications settings when the desktop app cannot confirm the signed-in user's personal account; the adjacent Retry action reloads account information`,
            }),
          })),
          (t[3] = e))
        : (e = t[3]);
      let n;
      return (
        t[4] === r.queryClient
          ? (n = t[5])
          : ((n = (0, Q.jsx)(S, {
              label: e,
              control: (0, Q.jsx)(it, {
                isFetching: !1,
                onRetry: () =>
                  void r.queryClient.invalidateQueries({
                    queryKey: [`accounts`, `check`],
                  }),
              }),
            })),
            (t[4] = r.queryClient),
            (t[5] = n)),
        n
      );
    }
  }
}
function Ye(e) {
  let t = (0, Z.c)(42),
    { accountId: n, userId: r } = e,
    a = ue(d),
    o = re(),
    s = F(),
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = new Map()), (t[0] = c))
    : (c = t[0]);
  let l = (0, at.useRef)(c),
    u = (0, at.useRef)(0),
    f;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = new Set()), (t[1] = f))
    : (f = t[1]);
  let p = (0, at.useRef)(f),
    m,
    h;
  (t[2] !== n || t[3] !== s || t[4] !== r
    ? ((m = () => {
        let e = p.current;
        return () => {
          e.size > 0 &&
            s.invalidateQueries({ queryKey: [ot, r, n], refetchType: `none` });
          for (let t of e) t.abort();
        };
      }),
      (h = [n, s, r]),
      (t[2] = n),
      (t[3] = s),
      (t[4] = r),
      (t[5] = m),
      (t[6] = h))
    : ((m = t[5]), (h = t[6])),
    (0, at.useEffect)(m, h));
  let g;
  t[7] !== n || t[8] !== r
    ? ((g = [ot, r, n]), (t[7] = n), (t[8] = r), (t[9] = g))
    : (g = t[9]);
  let _ = g,
    v;
  t[10] === n
    ? (v = t[11])
    : ((v = (e) => {
        let { signal: t } = e;
        return i.safeGet(`/notifications/settings`, {
          additionalHeaders: { "ChatGPT-Account-ID": n },
          signal: t,
        });
      }),
      (t[10] = n),
      (t[11] = v));
  let ee;
  t[12] !== _ || t[13] !== v
    ? ((ee = { queryKey: _, queryFn: v, staleTime: A.ONE_MINUTE }),
      (t[12] = _),
      (t[13] = v),
      (t[14] = ee))
    : (ee = t[14]);
  let { data: y, isPending: te, isError: x, isFetching: C, refetch: w } = L(ee),
    T,
    E;
  t[15] === s
    ? ((T = t[16]), (E = t[17]))
    : ((T = async (e) => {
        let t = `${e.accountId}\0${e.category}\0${e.channel}`;
        u.current += 1;
        let n = u.current;
        l.current.set(t, n);
        let r = [ot, e.userId, e.accountId];
        (await s.cancelQueries({ queryKey: r }),
          e.controller.signal.throwIfAborted());
        let i = s
          .getQueryData(r)
          ?.settings.find((t) => {
            let { category: n } = t;
            return n === e.category;
          })
          ?.options.find((t) => {
            let { channel: n } = t;
            return n === e.channel;
          })?.enabled;
        return (
          s.setQueryData(r, (t) => Ze(t, e, e.enabled)),
          { mutationId: n, mutationKey: t, previousEnabled: i, queryKey: r }
        );
      }),
      (E = (e, t, n) => {
        if (
          t.controller.signal.aborted ||
          n == null ||
          n.mutationId !== l.current.get(n.mutationKey)
        )
          return;
        let r = e.settings
          .find((e) => {
            let { category: n } = e;
            return n === t.category;
          })
          ?.options.find((e) => {
            let { channel: n } = e;
            return n === t.channel;
          })?.enabled;
        (s.setQueryData(n.queryKey, (e) => Ze(e, t, r ?? t.enabled)),
          l.current.delete(n.mutationKey));
      }),
      (t[15] = s),
      (t[16] = T),
      (t[17] = E));
  let D;
  t[18] !== o || t[19] !== s || t[20] !== a
    ? ((D = (e, t, n) => {
        if (!t.controller.signal.aborted) {
          if (n != null && n.mutationId === l.current.get(n.mutationKey)) {
            if (n.previousEnabled != null) {
              let { previousEnabled: e } = n;
              s.setQueryData(n.queryKey, (n) => Ze(n, t, e));
            }
            l.current.delete(n.mutationKey);
          }
          a.get(ie).danger(
            o.formatMessage({
              id: `settings.notifications.chatGpt.updateError`,
              defaultMessage: `Failed to update ChatGPT notification settings`,
              description: `Error shown when a ChatGPT notification setting could not be updated`,
            }),
            {
              errorAnalytics: {
                toastId: `settings.notifications.chatGpt.updateError`,
              },
            },
          );
        }
      }),
      (t[18] = o),
      (t[19] = s),
      (t[20] = a),
      (t[21] = D))
    : (D = t[21]);
  let O;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (e, t, n) => {
        p.current.delete(n.controller);
      }),
      (t[22] = O))
    : (O = t[22]);
  let k;
  t[23] !== D || t[24] !== T || t[25] !== E
    ? ((k = {
        mutationFn: Xe,
        onMutate: T,
        onSuccess: E,
        onError: D,
        onSettled: O,
      }),
      (t[23] = D),
      (t[24] = T),
      (t[25] = E),
      (t[26] = k))
    : (k = t[26]);
  let { mutate: j } = ne(k);
  if (te) {
    let e;
    return (
      t[27] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(rt, {})), (t[27] = e))
        : (e = t[27]),
      e
    );
  }
  if (y == null || x) {
    let e;
    t[28] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(`span`, {
          role: `alert`,
          children: (0, Q.jsx)(b, {
            id: `settings.notifications.chatGpt.error`,
            defaultMessage: `ChatGPT notification settings could not be loaded`,
            description: `Error state for ChatGPT notification settings`,
          }),
        })),
        (t[28] = e))
      : (e = t[28]);
    let n;
    t[29] === w
      ? (n = t[30])
      : ((n = () => void w()), (t[29] = w), (t[30] = n));
    let r;
    return (
      t[31] !== C || t[32] !== n
        ? ((r = (0, Q.jsx)(S, {
            label: e,
            control: (0, Q.jsx)(it, { isFetching: C, onRetry: n }),
          })),
          (t[31] = C),
          (t[32] = n),
          (t[33] = r))
        : (r = t[33]),
      r
    );
  }
  let M;
  t[34] !== n ||
  t[35] !== a ||
  t[36] !== y.settings ||
  t[37] !== j ||
  t[38] !== r
    ? ((M = y.settings.map((e) => {
        let t = e.category === `teen_safety` ? tt : Qe;
        return (0, Q.jsx)(
          t,
          {
            setting: e,
            updateSetting: (t, i) => {
              if (a.get(V) !== n || a.get(le) !== r) return;
              let o = new AbortController();
              (p.current.add(o),
                j({
                  accountId: n,
                  userId: r,
                  category: e.category,
                  channel: t,
                  controller: o,
                  enabled: i,
                }));
            },
          },
          e.category,
        );
      })),
      (t[34] = n),
      (t[35] = a),
      (t[36] = y.settings),
      (t[37] = j),
      (t[38] = r),
      (t[39] = M))
    : (M = t[39]);
  let N;
  return (
    t[40] === M
      ? (N = t[41])
      : ((N = (0, Q.jsx)(Q.Fragment, { children: M })),
        (t[40] = M),
        (t[41] = N)),
    N
  );
}
function Xe(e) {
  return (
    e.controller.signal.throwIfAborted(),
    i.safePatch(`/notifications/settings`, {
      additionalHeaders: { "ChatGPT-Account-ID": e.accountId },
      requestBody: { updates: { [e.category]: { [e.channel]: e.enabled } } },
      signal: e.controller.signal,
    })
  );
}
function Ze(e, t, n) {
  return e == null
    ? e
    : {
        ...e,
        settings: e.settings.map((e) =>
          e.category === t.category
            ? {
                ...e,
                options: e.options.map((e) =>
                  e.channel === t.channel ? { ...e, enabled: n } : e,
                ),
              }
            : e,
        ),
      };
}
function Qe(e) {
  let t = (0, Z.c)(15),
    { setting: n, updateSetting: r } = e,
    i = re(),
    a = (0, at.useId)(),
    o;
  if (t[0] !== i || t[1] !== n.options) {
    let e = n.options.filter(et);
    ((o =
      e.length === 0
        ? i.formatMessage({
            id: `settings.notifications.chatGpt.off`,
            defaultMessage: `Off`,
            description: `Summary shown when every channel for a ChatGPT notification category is disabled`,
          })
        : e.map($e).join(`, `)),
      (t[0] = i),
      (t[1] = n.options),
      (t[2] = o));
  } else o = t[2];
  let s = o,
    c;
  t[3] !== n.category || t[4] !== n.description
    ? ((c =
        n.category === `tasks`
          ? (0, Q.jsxs)(Q.Fragment, {
              children: [
                n.description,
                (0, Q.jsx)(`br`, {}),
                (0, Q.jsx)(E, {
                  className: `underline`,
                  to: xe(),
                  children: (0, Q.jsx)(b, {
                    id: `notificationSettings.manageTasks`,
                    defaultMessage: `Manage tasks`,
                    description: `Link beneath the Tasks notification preferences in Settings that opens the page for managing scheduled tasks`,
                  }),
                }),
              ],
            })
          : n.description),
      (t[3] = n.category),
      (t[4] = n.description),
      (t[5] = c))
    : (c = t[5]);
  let l;
  t[6] !== s || t[7] !== n.options || t[8] !== r || t[9] !== a
    ? ((l = (e) =>
        (0, Q.jsx)(fe, {
          align: `end`,
          contentWidth: `menuWide`,
          triggerButton: (0, Q.jsx)(be, {
            ...e,
            "aria-labelledby": `${e[`aria-labelledby`]} ${a}`,
            children: (0, Q.jsx)(`span`, {
              id: a,
              className: `truncate`,
              children: s,
            }),
          }),
          children: n.options.map((e) =>
            (0, Q.jsx)(
              ae.CheckboxItem,
              {
                checked: e.enabled,
                onCheckedChange: (t) => {
                  r(e.channel, t);
                },
                children: e.name,
              },
              e.channel,
            ),
          ),
        })),
      (t[6] = s),
      (t[7] = n.options),
      (t[8] = r),
      (t[9] = a),
      (t[10] = l))
    : (l = t[10]);
  let u;
  return (
    t[11] !== n.name || t[12] !== c || t[13] !== l
      ? ((u = (0, Q.jsx)(S, { label: n.name, description: c, control: l })),
        (t[11] = n.name),
        (t[12] = c),
        (t[13] = l),
        (t[14] = u))
      : (u = t[14]),
    u
  );
}
function $e(e) {
  return e.name;
}
function et(e) {
  return e.enabled;
}
function tt(e) {
  let t = (0, Z.c)(31),
    { setting: n, updateSetting: r } = e,
    i = ue(d),
    a = K(V),
    o = K(le),
    s;
  t[0] !== a || t[1] !== o
    ? ((s = { accountId: a, userId: o }), (t[0] = a), (t[1] = o), (t[2] = s))
    : (s = t[2]);
  let {
    data: c,
    isPending: l,
    isError: u,
    isFetching: f,
    refetch: p,
  } = P(J, s);
  if (l) {
    let e;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(ke, {})), (t[3] = e))
      : (e = t[3]);
    let r;
    return (
      t[4] === n.name
        ? (r = t[5])
        : ((r = (0, Q.jsx)(S, { label: n.name, control: e })),
          (t[4] = n.name),
          (t[5] = r)),
      r
    );
  }
  if (u || c == null) {
    let e;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(`span`, {
          role: `alert`,
          children: (0, Q.jsx)(b, {
            id: `settings.notifications.chatGpt.contactError`,
            defaultMessage: `Your contact methods couldn’t be loaded`,
            description: `Error beneath the Family notification category when ChatGPT cannot determine which email and SMS channels the signed-in user can use`,
          }),
        })),
        (t[6] = e))
      : (e = t[6]);
    let r;
    t[7] === p ? (r = t[8]) : ((r = () => void p()), (t[7] = p), (t[8] = r));
    let i;
    t[9] !== f || t[10] !== r
      ? ((i = (0, Q.jsx)(it, { isFetching: f, onRetry: r })),
        (t[9] = f),
        (t[10] = r),
        (t[11] = i))
      : (i = t[11]);
    let a;
    return (
      t[12] !== n.name || t[13] !== i
        ? ((a = (0, Q.jsx)(S, { label: n.name, description: e, control: i })),
          (t[12] = n.name),
          (t[13] = i),
          (t[14] = a))
        : (a = t[14]),
      a
    );
  }
  let m;
  if (t[15] !== n.options || t[16] !== c) {
    let e;
    (t[18] === c
      ? (e = t[19])
      : ((e = (e) => {
          let { channel: t } = e;
          return nt(t, !!c.email, !!c.phone_number);
        }),
        (t[18] = c),
        (t[19] = e)),
      (m = n.options.filter(e)),
      (t[15] = n.options),
      (t[16] = c),
      (t[17] = m));
  } else m = t[17];
  let h;
  t[20] !== n || t[21] !== m
    ? ((h = { ...n, options: m }), (t[20] = n), (t[21] = m), (t[22] = h))
    : (h = t[22]);
  let g;
  t[23] !== a || t[24] !== i || t[25] !== r || t[26] !== o
    ? ((g = (e, t) => {
        let n = i.get(J, { accountId: a, userId: o });
        !n.isError &&
          n.data != null &&
          nt(e, !!n.data.email, !!n.data.phone_number) &&
          r(e, t);
      }),
      (t[23] = a),
      (t[24] = i),
      (t[25] = r),
      (t[26] = o),
      (t[27] = g))
    : (g = t[27]);
  let _;
  return (
    t[28] !== h || t[29] !== g
      ? ((_ = (0, Q.jsx)(Qe, { setting: h, updateSetting: g })),
        (t[28] = h),
        (t[29] = g),
        (t[30] = _))
      : (_ = t[30]),
    _
  );
}
function nt(e, t, n) {
  return (e !== `email` || t) && (e !== `sms` || n);
}
function rt() {
  let e = (0, Z.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Q.jsx)(Ne, {
          children: (0, Q.jsx)(b, {
            id: `settings.notifications.chatGpt.loading`,
            defaultMessage: `Loading ChatGPT notification settings`,
            description: `Loading state for ChatGPT notification settings`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function it(e) {
  let t = (0, Z.c)(4),
    { isFetching: n, onRetry: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, Q.jsx)(b, {
        id: `common.retry`,
        defaultMessage: `Retry`,
        description: `Button to retry an operation after an error`,
      })),
      (t[0] = i))
    : (i = t[0]);
  let a;
  return (
    t[1] !== n || t[2] !== r
      ? ((a = (0, Q.jsx)(ee, {
          color: `secondary`,
          size: `toolbar`,
          type: `button`,
          loading: n,
          onClick: r,
          children: i,
        })),
        (t[1] = n),
        (t[2] = r),
        (t[3] = a))
      : (a = t[3]),
    a
  );
}
var Z, at, Q, ot;
function st() {
  return (st = e(() => {
    ((Z = me()),
      M(),
      he(),
      se(),
      z(),
      (at = I()),
      C(),
      j(),
      H(),
      Se(),
      De(),
      p(),
      T(),
      U(),
      k(),
      g(),
      Me(),
      Ee(),
      u(),
      ye(),
      f(),
      je(),
      (Q = R()),
      (ot = `chatgpt-notification-settings`));
  }))();
}
function ct() {
  let e = (0, dt.c)(5),
    t = K(W),
    n;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = (0, $.jsx)(Ce, { slug: `notifications` })), (e[0] = n))
    : (n = e[0]);
  let r;
  e[1] === t
    ? (r = e[2])
    : ((r = t
        ? (0, $.jsxs)(q, {
            children: [
              (0, $.jsx)(q.Header, {
                title: (0, $.jsx)(b, {
                  id: `settings.notifications.chatGptGroupTitle`,
                  defaultMessage: `ChatGPT`,
                  description: `Heading for ChatGPT notification settings`,
                }),
              }),
              (0, $.jsx)(q.Content, {
                children: (0, $.jsx)(O, { children: (0, $.jsx)(qe, {}) }),
              }),
            ],
          })
        : null),
      (e[1] = t),
      (e[2] = r));
  let i;
  return (
    e[3] === r
      ? (i = e[4])
      : ((i = (0, $.jsx)(Te, { title: n, children: r })),
        (e[3] = r),
        (e[4] = i)),
    i
  );
}
function lt() {
  let e = (0, dt.c)(90),
    i = ue(d),
    a = re(),
    o = r(),
    l = K(Ie),
    { isLoading: u } = K(Fe),
    f = K(Pe),
    p = f || (l && u),
    m = (0, ft.useRef)(null),
    h = (0, ft.useRef)(null),
    g,
    _;
  (e[0] === p
    ? ((g = e[1]), (_ = e[2]))
    : ((g = () => {
        !p && document.activeElement === m.current && h.current?.focus();
      }),
      (_ = [p]),
      (e[0] = p),
      (e[1] = g),
      (e[2] = _)),
    (0, ft.useLayoutEffect)(g, _));
  let y;
  e[3] !== a || e[4] !== i
    ? ((y = {
        mutationFn: ut,
        onError: () => {
          i.get(ie).danger(
            a.formatMessage({
              id: `notifications.systemSettings.openError`,
              defaultMessage: `Couldn't open System Settings`,
              description: `Error when opening macOS notification settings fails`,
            }),
            {
              errorAnalytics: {
                toastId: `notifications.systemSettings.openError`,
              },
            },
          );
        },
      }),
      (e[3] = a),
      (e[4] = i),
      (e[5] = y))
    : (y = e[5]);
  let x = ne(y),
    C = ce(v.turnMode),
    w = ce(v.permissionsEnabled),
    T = ce(v.questionsEnabled),
    E = ce(v.dotEnabled),
    O = C ?? `unfocused`,
    k;
  e[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, $.jsx)(b, { ...Y.never })), (e[6] = k))
    : (k = e[6]);
  let A;
  e[7] === a
    ? (A = e[8])
    : ((A = a.formatMessage(Y.never)), (e[7] = a), (e[8] = A));
  let j;
  e[9] === A
    ? (j = e[10])
    : ((j = { id: `off`, label: k, ariaLabel: A }), (e[9] = A), (e[10] = j));
  let M;
  e[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, $.jsx)(b, { ...Y.onlyWhenUnfocused })), (e[11] = M))
    : (M = e[11]);
  let N;
  e[12] === a
    ? (N = e[13])
    : ((N = a.formatMessage(Y.onlyWhenUnfocused)), (e[12] = a), (e[13] = N));
  let P;
  e[14] === N
    ? (P = e[15])
    : ((P = { id: `unfocused`, label: M, ariaLabel: N }),
      (e[14] = N),
      (e[15] = P));
  let F;
  e[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, $.jsx)(b, { ...Y.always })), (e[16] = F))
    : (F = e[16]);
  let I;
  e[17] === a
    ? (I = e[18])
    : ((I = a.formatMessage(Y.always)), (e[17] = a), (e[18] = I));
  let L;
  e[19] === I
    ? (L = e[20])
    : ((L = { id: `always`, label: F, ariaLabel: I }),
      (e[19] = I),
      (e[20] = L));
  let oe;
  e[21] !== L || e[22] !== j || e[23] !== P
    ? ((oe = [j, P, L]), (e[21] = L), (e[22] = j), (e[23] = P), (e[24] = oe))
    : (oe = e[24]);
  let R = oe,
    z;
  e[25] !== f || e[26] !== x || e[27] !== o
    ? ((z = f
        ? (0, $.jsx)(
            D.div,
            {
              className: `overflow-hidden`,
              initial: !1,
              animate: { height: `auto`, opacity: 1 },
              exit: { height: 0, opacity: 0 },
              transition: { duration: o ? 0 : 150 / 1e3, ease: n },
              children: (0, $.jsx)(S, {
                label: (0, $.jsx)(b, {
                  id: `notifications.systemSettings.disabled`,
                  defaultMessage: `Notifications are off`,
                  description: `Shown when macOS has not allowed this app to send system notifications`,
                }),
                description: (0, $.jsx)(b, {
                  id: `notifications.systemSettings.enableDescription`,
                  defaultMessage: `Turn on notifications in System Settings to use the options below`,
                  description: `Explains why the app's notification controls are disabled and how to enable them`,
                }),
                control: (0, $.jsx)(ee, {
                  ref: m,
                  color: `outline`,
                  size: `toolbar`,
                  loading: x.isPending,
                  disabled: x.isPending,
                  onClick: () => x.mutate(),
                  children: (0, $.jsx)(b, {
                    id: `notifications.systemSettings.open`,
                    defaultMessage: `Open System Settings`,
                    description: `Button opening macOS System Settings at this app's notification permissions`,
                  }),
                }),
              }),
            },
            `system-notifications-disabled`,
          )
        : null),
      (e[25] = f),
      (e[26] = x),
      (e[27] = o),
      (e[28] = z))
    : (z = e[28]);
  let B;
  e[29] === z
    ? (B = e[30])
    : ((B = (0, $.jsx)(s, { initial: !1, children: z })),
      (e[29] = z),
      (e[30] = B));
  let se, V;
  e[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((se = (0, $.jsx)(b, { ...Y.turnCompletionNotifications })),
      (V = (0, $.jsx)(b, {
        id: `notifications.turnMode.description`,
        defaultMessage: `Set when ChatGPT alerts you that it's finished`,
        description: `Explains that this setting controls when the app sends an alert after ChatGPT finishes an agent response or run`,
      })),
      (e[31] = se),
      (e[32] = V))
    : ((se = e[31]), (V = e[32]));
  let le = R.find((e) => e.id === O)?.label,
    H;
  e[33] === le
    ? (H = e[34])
    : ((H = (0, $.jsx)(`span`, { className: `truncate`, children: le })),
      (e[33] = le),
      (e[34] = H));
  let U;
  e[35] !== p || e[36] !== H
    ? ((U = (0, $.jsx)(be, { ref: h, disabled: p, children: H })),
      (e[35] = p),
      (e[36] = H),
      (e[37] = U))
    : (U = e[37]);
  let W;
  e[38] !== p || e[39] !== i || e[40] !== O || e[41] !== R
    ? ((W = (0, $.jsx)(`div`, {
        className: `max-h-80 overflow-y-auto`,
        children: R.map((e) => {
          let t = e.id === O;
          return (0, $.jsx)(
            ae.Item,
            {
              disabled: p,
              rightIconAsset: t ? te : void 0,
              onSelect: () => {
                c(i, v.turnMode, e.id);
              },
              "aria-label": e.ariaLabel,
              children: (0, $.jsx)(`span`, {
                className: `truncate`,
                children: e.label,
              }),
            },
            e.id,
          );
        }),
      })),
      (e[38] = p),
      (e[39] = i),
      (e[40] = O),
      (e[41] = R),
      (e[42] = W))
    : (W = e[42]);
  let pe;
  e[43] !== p || e[44] !== U || e[45] !== W
    ? ((pe = (0, $.jsx)(S, {
        label: se,
        description: V,
        control: (0, $.jsx)(fe, {
          contentWidth: `menuWide`,
          disabled: p,
          align: `end`,
          triggerButton: U,
          children: W,
        }),
      })),
      (e[43] = p),
      (e[44] = U),
      (e[45] = W),
      (e[46] = pe))
    : (pe = e[46]);
  let me, he;
  e[47] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((me = (0, $.jsx)(b, { ...Y.permissionNotifications })),
      (he = (0, $.jsx)(b, {
        id: `notifications.permissions.description`,
        defaultMessage: `Show alerts when notification permissions are required`,
        description: `Description for permission notification toggle`,
      })),
      (e[47] = me),
      (e[48] = he))
    : ((me = e[47]), (he = e[48]));
  let ge = w ?? !0,
    G;
  e[49] === i
    ? (G = e[50])
    : ((G = (e) => {
        c(i, v.permissionsEnabled, e);
      }),
      (e[49] = i),
      (e[50] = G));
  let _e;
  e[51] === a
    ? (_e = e[52])
    : ((_e = a.formatMessage(Y.permissionNotifications)),
      (e[51] = a),
      (e[52] = _e));
  let ve;
  e[53] !== p || e[54] !== ge || e[55] !== G || e[56] !== _e
    ? ((ve = (0, $.jsx)(S, {
        label: me,
        description: he,
        control: (0, $.jsx)(de, {
          checked: ge,
          disabled: p,
          onChange: G,
          ariaLabel: _e,
        }),
      })),
      (e[53] = p),
      (e[54] = ge),
      (e[55] = G),
      (e[56] = _e),
      (e[57] = ve))
    : (ve = e[57]);
  let ye, xe;
  e[58] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ye = (0, $.jsx)(b, { ...Y.questionNotifications })),
      (xe = (0, $.jsx)(b, {
        id: `notifications.questions.description`,
        defaultMessage: `Show alerts when input is needed to continue`,
        description: `Description for question notification toggle`,
      })),
      (e[58] = ye),
      (e[59] = xe))
    : ((ye = e[58]), (xe = e[59]));
  let Se = T ?? !0,
    Ce;
  e[60] === i
    ? (Ce = e[61])
    : ((Ce = (e) => {
        c(i, v.questionsEnabled, e);
      }),
      (e[60] = i),
      (e[61] = Ce));
  let q;
  e[62] === a
    ? (q = e[63])
    : ((q = a.formatMessage(Y.questionNotifications)),
      (e[62] = a),
      (e[63] = q));
  let we;
  e[64] !== p || e[65] !== Se || e[66] !== Ce || e[67] !== q
    ? ((we = (0, $.jsx)(S, {
        label: ye,
        description: xe,
        control: (0, $.jsx)(de, {
          checked: Se,
          disabled: p,
          onChange: Ce,
          ariaLabel: q,
        }),
      })),
      (e[64] = p),
      (e[65] = Se),
      (e[66] = Ce),
      (e[67] = q),
      (e[68] = we))
    : (we = e[68]);
  let Te, Ee;
  e[69] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Te = (0, $.jsx)(b, { ...pt.dotNotifications })),
      (Ee = (0, $.jsx)(b, {
        id: `notifications.dot.description`,
        defaultMessage: `Show alerts when your dot sends you a message`,
        description: `Explains that this setting enables desktop alerts from the user's personal AI agent, called their dot. dot is the product name; keep it lowercase and untranslated.`,
      })),
      (e[69] = Te),
      (e[70] = Ee))
    : ((Te = e[69]), (Ee = e[70]));
  let De = E ?? !0,
    J;
  e[71] === i
    ? (J = e[72])
    : ((J = (e) => {
        c(i, v.dotEnabled, e);
      }),
      (e[71] = i),
      (e[72] = J));
  let Oe;
  e[73] === a
    ? (Oe = e[74])
    : ((Oe = a.formatMessage(pt.dotNotifications)), (e[73] = a), (e[74] = Oe));
  let ke;
  e[75] !== p || e[76] !== De || e[77] !== J || e[78] !== Oe
    ? ((ke = (0, $.jsx)(S, {
        label: Te,
        description: Ee,
        control: (0, $.jsx)(de, {
          checked: De,
          disabled: p,
          onChange: J,
          ariaLabel: Oe,
        }),
      })),
      (e[75] = p),
      (e[76] = De),
      (e[77] = J),
      (e[78] = Oe),
      (e[79] = ke))
    : (ke = e[79]);
  let Ae;
  e[80] === p
    ? (Ae = e[81])
    : ((Ae = t.notifications == null ? null : (0, $.jsx)(Ve, { disabled: p })),
      (e[80] = p),
      (e[81] = Ae));
  let je;
  e[82] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((je = null), (e[82] = je))
    : (je = e[82]);
  let Me;
  return (
    e[83] !== B ||
    e[84] !== pe ||
    e[85] !== ve ||
    e[86] !== we ||
    e[87] !== ke ||
    e[88] !== Ae
      ? ((Me = (0, $.jsxs)($.Fragment, {
          children: [B, pe, ve, we, ke, Ae, je],
        })),
        (e[83] = B),
        (e[84] = pe),
        (e[85] = ve),
        (e[86] = we),
        (e[87] = ke),
        (e[88] = Ae),
        (e[89] = Me))
      : (Me = e[89]),
    Me
  );
}
async function ut() {
  return t.systemPermissions?.openNotificationSettings();
}
var dt, ft, $, pt;
function mt() {
  return (mt = e(() => {
    ((dt = me()),
      x(),
      M(),
      w(),
      _e(),
      z(),
      G(),
      (ft = I()),
      C(),
      H(),
      T(),
      U(),
      k(),
      B(),
      ve(),
      Le(),
      oe(),
      g(),
      a(),
      Ae(),
      Re(),
      we(),
      u(),
      ye(),
      l(),
      m(),
      Ke(),
      st(),
      ($ = R()),
      (pt = o({
        dotNotifications: {
          id: `notifications.dot.label`,
          defaultMessage: `Enable dot notifications`,
          description: `Label for enabling desktop alerts from the user's personal AI agent, called their dot. dot is the product name; keep it lowercase and untranslated.`,
        },
      })));
  }))();
}
export { Re as a, Y as i, ct as n, mt as r, lt as t };
//# sourceMappingURL=notifications-settings-dadb7887446f.js.map
