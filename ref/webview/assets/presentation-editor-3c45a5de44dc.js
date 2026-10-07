import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ev as n,
  Lun as r,
  Oin as i,
  Rin as a,
  Zv as o,
  cfn as s,
  eln as c,
  kAt as l,
  sfn as u,
} from "./app-shared-122c56612a72.js";
import {
  Hxn as d,
  I$t as ee,
  L$t as f,
  YH as p,
  ZH as m,
} from "./app-initial-69cd8dbddec5.js";
import { $ as h, $t as g } from "./presentation-b15e27d58b86.js";
import { n as _, t as te } from "./presentation-panel-2a24f7e675bc.js";
import { n as v, t as y } from "./annotation-mode-icon-775f8ddb5895.js";
import { n as b, t as x } from "./presentation-icons-40db1343f0de.js";
import {
  n as S,
  t as C,
} from "./pptx-artifact-comment-persistence.electron-9564363c097b.js";
import { n as w, t as T } from "./avatar-cb103a85d768.js";
import { n as E, t as D } from "./collaborator-avatar-19505c4df544.js";
import { n as O, t as k } from "./facepile-1f8894c52ff1.js";
import {
  a as ne,
  i as re,
  n as ie,
  o as A,
  r as j,
  t as M,
} from "./view-only-header-a9760ab81459.js";
import {
  i as N,
  n as P,
  r as F,
  t as I,
} from "./presence-appearance-539d531b6ac2.js";
function L(e) {
  let t = (0, B.c)(10),
    { realtime: n, slideId: r } = e,
    i = (0, U.useSyncExternalStore)(n.subscribe, n.getCommentActor, z),
    o;
  t[0] !== i?.accountUserId || t[1] !== r
    ? ((o = (e) =>
        (0, H.default)(
          e
            .filter((e) => {
              let { accountUserId: t, selection: n } = e;
              return (
                t !== i?.accountUserId &&
                n.document_type === `granola_presentation` &&
                (n.selection?.surface_id ?? n.cursor?.surface_id) === r
              );
            })
            .map(R),
          `accountUserId`,
        )),
      (t[0] = i?.accountUserId),
      (t[1] = r),
      (t[2] = o))
    : (o = t[2]);
  let s = (0, W.useSyncExternalStoreWithSelector)(
      n.subscribe,
      n.getNativeCollaborators,
      n.getNativeCollaborators,
      o,
      V.default,
    ),
    c = a();
  if (s.length === 0) return null;
  let l;
  if (t[3] !== s || t[4] !== c) {
    let e;
    (t[6] === c
      ? (e = t[7])
      : ((e = (e) => {
          let { accountUserId: t, displayName: n } = e;
          return {
            id: t,
            name: n,
            avatar: (0, G.jsx)(D, {
              tooltip: c.formatMessage(
                {
                  id: `codex.space.presentation.slideCollaborator`,
                  defaultMessage: `{name} is viewing this slide`,
                  description: `Label for a collaborator avatar on a presentation slide thumbnail; name is the person's display name`,
                },
                { name: n },
              ),
              children: (0, G.jsx)(T, { accountUserId: t, name: n }),
            }),
          };
        }),
        (t[6] = c),
        (t[7] = e)),
      (l = s.map(e)),
      (t[3] = s),
      (t[4] = c),
      (t[5] = l));
  } else l = t[5];
  let u;
  return (
    t[8] === l
      ? (u = t[9])
      : ((u = (0, G.jsx)(k, { interactive: !1, people: l })),
        (t[8] = l),
        (t[9] = u)),
    u
  );
}
function R(e) {
  let { accountUserId: t, displayName: n } = e;
  return { accountUserId: t, displayName: n };
}
function z() {
  return null;
}
var B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    ((B = u()),
      (V = t(r(), 1)),
      (H = t(l(), 1)),
      (U = s()),
      i(),
      (W = d()),
      E(),
      O(),
      w(),
      (G = c()));
  }))();
}
function q(e) {
  let t = (0, Y.c)(30),
    n,
    r,
    i,
    a,
    s,
    c,
    l;
  t[0] === e
    ? ((n = t[1]),
      (r = t[2]),
      (i = t[3]),
      (a = t[4]),
      (s = t[5]),
      (c = t[6]),
      (l = t[7]))
    : (({
        renderHeaderObserver: c,
        realtime: a,
        renderArtifactHeader: s,
        onControllerReady: r,
        onAdditionalUserContextReady: n,
        viewOnly: l,
        ...i
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = s),
      (t[6] = c),
      (t[7] = l));
  let u = l !== void 0 && l,
    d;
  t[8] === u ? (d = t[9]) : ((d = p(u)), (t[8] = u), (t[9] = d));
  let f = d,
    m = (0, X.useRef)(null),
    [h, g] = (0, X.useState)(null),
    _;
  t[10] === f.collaboration
    ? (_ = t[11])
    : ((_ = (e) =>
        f.collaboration
          ? (0, Z.jsx)(j, { controls: e, editorElement: m })
          : null),
      (t[10] = f.collaboration),
      (t[11] = _));
  let v;
  t[12] !== f.export ||
  t[13] !== i.title ||
  t[14] !== h ||
  t[15] !== s ||
  t[16] !== c
    ? ((v = (e) =>
        f.export
          ? (0, Z.jsx)(ee, {
              documentType: `granola_presentation`,
              title: i.title ?? ``,
              children: (t) => {
                let { title: n } = t;
                return (0, Z.jsxs)(Z.Fragment, {
                  children: [
                    c?.(e),
                    (0, Z.jsx)(ne, {
                      kind: `presentation`,
                      renderHeader: s,
                      controls: e,
                      title: n,
                      exportReady: h != null,
                      exportFile: async () => {
                        if (h == null)
                          throw Error(`Presentation editor is unavailable`);
                        return C(await h.exportPresentationProto());
                      },
                    }),
                  ],
                });
              },
            })
          : (0, Z.jsx)(M, { controls: e, title: i.title ?? `` })),
      (t[12] = f.export),
      (t[13] = i.title),
      (t[14] = h),
      (t[15] = s),
      (t[16] = c),
      (t[17] = v))
    : (v = t[17]);
  let y;
  t[18] === a
    ? (y = t[19])
    : ((y = (e, t) => {
        let { isSelected: n } = t;
        return !n && a != null
          ? (0, Z.jsx)(L, { realtime: a, slideId: e })
          : null;
      }),
      (t[18] = a),
      (t[19] = y));
  let x;
  t[20] !== n || t[21] !== r || t[22] !== a
    ? ((x = (e, t) => {
        g(e);
        let i = r?.(e, t),
          o = n?.(() => {
            let { selectedSlideIdx: t, slideIds: n } = e.getSnapshot(),
              r = n[t];
            if (r != null)
              return `The user's presentation view when they sent this message: ${JSON.stringify({ slideId: r, slideNumber: t + 1, slideCount: n.length })}. Slide numbers are 1-based. This is a snapshot at Send, not live view state.`;
          }),
          s =
            a != null && m.current != null
              ? F({
                  host: m.current,
                  realtime: a,
                  documentType: `granola_presentation`,
                  controller: {
                    subscribe: (t) => e.subscribe(t),
                    getLocalPresence: () => {
                      let {
                          localAwarenessCursor: t,
                          selectedElementIds: n,
                          selectedSlideIdx: r,
                          slideIds: i,
                        } = e.getSnapshot(),
                        a = i[r];
                      return a == null
                        ? null
                        : {
                            document_type: `granola_presentation`,
                            cursor:
                              t?.slideId === a
                                ? {
                                    surface_id: a,
                                    ...t.point,
                                    last_click_at: t.lastClickAt,
                                  }
                                : null,
                            selection: {
                              surface_id: a,
                              selected_element_ids: n.slice(0, 128),
                            },
                          };
                    },
                    setCollaborator: (t, n) => {
                      let {
                          accountUserId: r,
                          sessionId: i,
                          displayName: o,
                          selection: s,
                        } = t,
                        c =
                          r === a.getSnapshot().commentActor?.accountUserId
                            ? `user`
                            : `collaborator`;
                      (s.cursor == null
                        ? e.clearPresenceCursor(i)
                        : e.setPresenceCursor(
                            i,
                            {
                              slideId: s.cursor.surface_id,
                              point: { x: s.cursor.x, y: s.cursor.y },
                              label: o,
                              lastClickAt: s.cursor.last_click_at,
                            },
                            { kind: c, color: n },
                          ),
                        s.selection == null
                          ? e.clearPresenceSelection(i)
                          : e.setPresenceSelection(
                              i,
                              {
                                slideId: s.selection.surface_id,
                                selectedElementIds:
                                  s.selection.selected_element_ids,
                                label: o,
                              },
                              { kind: c, color: n },
                            ));
                    },
                    clearCollaborator: (t) => {
                      (e.clearPresenceCursor(t), e.clearPresenceSelection(t));
                    },
                  },
                })
              : void 0;
        return () => {
          (g((t) => (t === e ? null : t)), o?.(), s?.dispose(), i?.());
        };
      }),
      (t[20] = n),
      (t[21] = r),
      (t[22] = a),
      (t[23] = x))
    : (x = t[23]);
  let S;
  return (
    t[24] !== i || t[25] !== _ || t[26] !== v || t[27] !== y || t[28] !== x
      ? ((S = (0, Z.jsx)(I, {
          ref: m,
          children: (0, Z.jsx)(te, {
            ...i,
            renderDrawingToolCommands: _,
            headerEditingIcons: b,
            headerAnnotationIcon: J,
            initialPresentationProto: Q,
            renderHeader: v,
            renderHeaderZoomControl: o,
            renderSlideThumbnailOverlay: y,
            onControllerReady: x,
          }),
        })),
        (t[24] = i),
        (t[25] = _),
        (t[26] = v),
        (t[27] = y),
        (t[28] = x),
        (t[29] = S))
      : (S = t[29]),
    S
  );
}
function J(e) {
  return (0, Z.jsx)(y, { active: e });
}
var Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((Y = u()),
      g(),
      (X = s()),
      S(),
      _(),
      x(),
      v(),
      m(),
      f(),
      n(),
      A(),
      re(),
      N(),
      P(),
      K(),
      ie(),
      (Z = c()),
      (Q = h.fromPartial({})));
  }))();
}
$();
export { q as PresentationEditor };
//# sourceMappingURL=presentation-editor-3c45a5de44dc.js.map
