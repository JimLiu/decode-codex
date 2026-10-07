import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as n,
  Din as r,
  GJt as i,
  KJt as a,
  M8 as o,
  Nin as s,
  Oin as c,
  UPt as l,
  Y5t as u,
  YPt as d,
  a1 as f,
  c1 as p,
  cC as m,
  eln as h,
  f7t as g,
  i7t as _,
  kAt as v,
  m7t as y,
  pC as b,
  q7 as x,
  sfn as S,
  vtt as C,
  w8 as w,
  y7t as T,
  zPt as E,
} from "./app-shared-122c56612a72.js";
import {
  $$t as D,
  $Sn as O,
  BSn as k,
  DY as A,
  EY as j,
  Hpn as M,
  LSn as N,
  Q$t as P,
  T4t as F,
  USn as I,
  X$t as ee,
  XM as te,
  Y$t as L,
  YM as R,
  _Xt as z,
  gXt as B,
  ign as V,
  rgn as H,
  u4t as U,
  v4t as W,
  zSn as G,
  zpn as K,
} from "./app-initial-69cd8dbddec5.js";
function q(e) {
  let t = (0, Y.c)(12),
    {
      conversation: n,
      onCreateProjectDialogCloseAutoFocus: r,
      project: a,
      showMoveToProject: o,
    } = e,
    c = o === void 0 || o,
    l = y(i),
    u = _(),
    d = T(K),
    f = T(U),
    p = z(),
    h;
  if (
    t[0] !== n ||
    t[1] !== u ||
    t[2] !== r ||
    t[3] !== f ||
    t[4] !== a ||
    t[5] !== p ||
    t[6] !== d ||
    t[7] !== l ||
    t[8] !== c
  ) {
    let e = J({
        scope: l,
        conversation: n,
        project: a,
        projectListQuery: d,
        pinnedProjectsQuery: f,
        showMoveToProject: c,
        projectCrudStatus: p,
        navigate: u,
        onCreateProjectDialogCloseAutoFocus: r,
      }),
      i = (e) => {
        if (e.type === `separator`) return (0, Z.jsx)(m.Separator, {}, e.id);
        let t = e.message
            ? (0, Z.jsx)(s, { ...e.message, values: e.messageValues })
            : e.id,
          n = e.tooltipMessage
            ? (0, Z.jsx)(s, {
                ...e.tooltipMessage,
                values: e.tooltipMessageValues,
              })
            : void 0;
        return e.submenu == null
          ? (0, Z.jsx)(
              m.Item,
              {
                LeftIcon: typeof e.icon == `function` ? e.icon : void 0,
                leftIcon: typeof e.icon == `object` ? e.icon : void 0,
                disabled: e.enabled === !1,
                tooltipSide: `bottom`,
                tooltipSideOffset: 8,
                tooltipText: n,
                onSelect: (t) => {
                  (e.closeOnSelect === !1 && t.preventDefault(),
                    e.onSelect?.());
                },
                children: t,
              },
              e.id,
            )
          : (0, Z.jsx)(
              m.FlyoutSubmenuItem,
              {
                LeftIcon: typeof e.icon == `function` ? e.icon : void 0,
                disabled: e.enabled === !1,
                tooltipSide: `bottom`,
                tooltipSideOffset: 8,
                label: t,
                tooltipText: n,
                children: e.submenu.map(i),
              },
              e.id,
            );
      };
    ((h = e.map(i)),
      (t[0] = n),
      (t[1] = u),
      (t[2] = r),
      (t[3] = f),
      (t[4] = a),
      (t[5] = p),
      (t[6] = d),
      (t[7] = l),
      (t[8] = c),
      (t[9] = h));
  } else h = t[9];
  let g;
  return (
    t[10] === h
      ? (g = t[11])
      : ((g = (0, Z.jsx)(Z.Fragment, { children: h })),
        (t[10] = h),
        (t[11] = g)),
    g
  );
}
function J({
  scope: e,
  conversation: t,
  project: r,
  projectListQuery: i,
  pinnedProjectsQuery: a,
  showMoveToProject: s = !0,
  showDestinationFetchState: c = !0,
  projectCrudStatus: l,
  navigate: u,
  onCreateProjectDialogCloseAutoFocus: p,
}) {
  let m = t.conversation_origin === `tpp` || t.conversation_origin === `flora`,
    h =
      m &&
      (t.memory_scope == null
        ? N(r) === `project-only`
        : t.memory_scope === `project_v2`),
    g = h ? H.projectOnlyMoveUnavailable : void 0,
    { data: _, isPending: v, isError: y } = i,
    { data: b, isPending: S, isError: C } = a,
    T = (0, X.default)(
      [
        ...(b ?? []).map((e) => e.item),
        ...(_?.pages.flatMap((e) => e.items.map((e) => e.gizmo)) ?? []),
      ].filter(I),
      (e) => e.gizmo.id,
    ).filter(
      (e) => e.gizmo.id !== r?.gizmo.id && e.gizmo.gizmo_snorlax_type == null,
    ),
    E = l === `allowed`,
    D = (r, i) => {
      F({ scope: e, conversationId: t.id, projectId: r.gizmo.id })
        .then(i)
        .catch(() => {
          e.get(d).danger(e.get(n).formatMessage(Q.moveFailed), {
            errorAnalytics: { toastId: `move_conversation_to_snorlax_error` },
          });
        });
    },
    k = [];
  E &&
    (k.push({
      id: `new-chatgpt-project`,
      icon: x,
      message: Q.newProject,
      selectAfterClose: !0,
      onSelect: () => {
        A(
          e,
          (e) => {
            D(e, () => {
              u(f(e.gizmo.id));
            });
          },
          {
            allowLocalProjectCreation: !1,
            forceGlobalMemory: m,
            onCloseAutoFocus: p,
          },
        );
      },
    }),
    T.length > 0 && k.push({ id: `new-project-separator`, type: `separator` }));
  for (let e of T) {
    let t = m && (N(e) !== `open-default` || !O(e)) ? R(G(e)) : void 0;
    k.push({
      id: `move-to-project:${e.gizmo.id}`,
      icon: (0, Z.jsx)(L, {
        className: `icon-xs`,
        size: 16,
        color: e.gizmo.display.theme,
        fallbackIcon: (0, Z.jsx)(w, {}),
        icon: e.gizmo.display.emoji,
      }),
      nativeIcon: P(e.gizmo.display.emoji),
      message: Q.projectName,
      messageValues: { projectName: e.gizmo.display.name },
      enabled: t == null,
      tooltipMessage: t,
      onSelect: () => {
        (D(e), u(f(e.gizmo.id)));
      },
    });
  }
  return (
    c && (y || C)
      ? k.push({
          id: `retry-project-destinations`,
          message: Q.destinationsFailed,
          closeOnSelect: !1,
          onSelect: () => {
            Promise.all([e.query.invalidate(K), e.query.invalidate(U)]);
          },
        })
      : c && (v || S)
        ? k.push({
            id: `loading-project-destinations`,
            message: Q.loading,
            tooltipMessage: Q.reopen,
            enabled: !1,
          })
        : !y &&
          !C &&
          !v &&
          !S &&
          T.length === 0 &&
          !E &&
          k.push({
            id: `no-project-destinations`,
            message: Q.noDestinations,
            enabled: !1,
          }),
    [
      ...(s && k.length > 0
        ? [
            {
              id: `move-to-project`,
              icon: w,
              message: Q.moveToProject,
              enabled: !h,
              tooltipMessage: g,
              submenu: k,
            },
          ]
        : []),
      ...(r == null
        ? []
        : [
            {
              id: `remove-from-project`,
              icon: o,
              message: Q.removeFromProject,
              enabled: !h,
              tooltipMessage: g,
              onSelect: () => {
                F({ scope: e, conversationId: t.id, projectId: null }).catch(
                  () => {
                    e.get(d).danger(e.get(n).formatMessage(Q.removeFailed), {
                      errorAnalytics: {
                        toastId: `move_conversation_to_snorlax_error`,
                      },
                    });
                  },
                );
              },
            },
          ]),
    ]
  );
}
var Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((Y = S()),
      (X = t(v(), 1)),
      g(),
      c(),
      u(),
      b(),
      C(),
      l(),
      E(),
      D(),
      ee(),
      a(),
      V(),
      M(),
      k(),
      j(),
      W(),
      B(),
      te(),
      p(),
      (Z = h()),
      (Q = r({
        moveToProject: {
          id: `chatgptConversations.projectActions.moveToProject`,
          defaultMessage: `Move to project`,
          description: `Context or overflow submenu that moves a ChatGPT conversation or Work task into a different ChatGPT project`,
        },
        projectName: {
          id: `chatgptConversations.projectActions.projectName`,
          defaultMessage: `{projectName}`,
          description: `Name of a ChatGPT project offered as a destination for moving a conversation or Work task`,
        },
        removeFromProject: {
          id: `chatgptProjectHome.chats.projectActions.remove`,
          defaultMessage: `Remove from project`,
          description: `Action in a conversation header or project-home chat's overflow menu that moves the chat back to general history; the project name appears in the section heading`,
        },
        moveFailed: {
          id: `chatgptProjectHome.chats.projectActions.moveFailed`,
          defaultMessage: `Failed to move the conversation to the project`,
          description: `Error toast after moving a chat from the project-home or conversation-header overflow menu fails; the chat's previous project membership is restored`,
        },
        removeFailed: {
          id: `chatgptProjectHome.chats.projectActions.removeFailed`,
          defaultMessage: `Failed to remove the conversation from the project`,
          description: `Error toast after a chat cannot be removed from its current project; its previous membership is restored`,
        },
        newProject: {
          id: `chatgptProjectHome.chats.projectActions.newProject`,
          defaultMessage: `New project`,
          description: `Action in the project-home or conversation-header Move to project submenu that creates a new cloud project and then moves the chat into it`,
        },
        destinationsFailed: {
          id: `chatgptProjectHome.chats.projectActions.destinationsFailed`,
          defaultMessage: `Couldn’t load projects. Try again`,
          description: `Retry action in the project-home or conversation-header Move to project submenu when project destinations fail to load; already loaded destinations remain available`,
        },
        loading: {
          id: `chatgptConversations.projects.loadingMenu`,
          defaultMessage: `Loading projects…`,
          description: `Disabled menu item while project destinations load`,
        },
        reopen: {
          id: `chatgptConversations.projects.reopenMenu`,
          defaultMessage: `Reopen this menu to refresh project destinations`,
          description: `Native menu hint for refreshing project destinations`,
        },
        noDestinations: {
          id: `chatgptProjectHome.chats.projectActions.noDestinations`,
          defaultMessage: `No other projects`,
          description: `Empty state in a project-home or conversation-header Move to project submenu when no destination projects are available and project creation is not allowed`,
        },
      })));
  }))();
}
export { J as n, $ as r, q as t };
//# sourceMappingURL=conversation-move-menu-items-f6791042e1e9.js.map
