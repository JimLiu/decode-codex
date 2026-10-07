import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  B7t as n,
  GJt as r,
  KJt as i,
  O5t as a,
  Uut as o,
  ZA as s,
  eA as c,
  f7t as l,
  hA as u,
  iwt as d,
  lkt as f,
  mA as p,
  mkt as m,
  pz as h,
  rwt as g,
  rz as _,
  vA as v,
  vYt as y,
  zut as b,
} from "./app-shared-122c56612a72.js";
import {
  $r as x,
  D5t as S,
  Jen as C,
  ni as w,
} from "./app-initial-69cd8dbddec5.js";
import { i as T, n as E } from "./artifact-session-binding-e7a8eae909f3.js";
async function D(e, n, r, i) {
  if (!d(n.hostId) || t.artifactSessions == null) return null;
  let o =
      n.artifactRef == null
        ? await e.query.fetch(w, {
            hostId: n.hostId,
            conversationId: n.threadId,
          })
        : [],
    s = e.get(A, void 0),
    c = JSON.stringify([n.accountId, n.hostId, n.threadId, n.pageId]),
    l = s.get(c),
    u = (e, t) => {
      s.get(e) === t &&
        (s.delete(e),
        clearTimeout(t.timer),
        t.stopWatching(),
        t.binding.dispose());
    },
    m = () => {
      l == null ||
        s.get(c) !== l ||
        l.retainUntilTurnEnds ||
        (clearTimeout(l.timer),
        (l.timer = setTimeout(() => {
          l != null && u(c, l);
        }, M)),
        s.delete(c),
        s.set(c, l));
    };
  if (l == null) {
    if (s.size >= j) {
      let e = [...s.entries()].find(([, e]) => !e.retainUntilTurnEnds);
      if (e == null) return null;
      u(...e);
    }
    let t = new p(e),
      d = t.getImplForHostId(n.hostId),
      g = a(n.threadId);
    if (d?.getConversation(g) == null) return null;
    let _ = () => {
        let e = d.getConversation(g);
        return e == null ? null : b(e);
      },
      y,
      x = !1,
      S = (e) => {
        let r = _()?.turnId,
          i = () => {
            let i = _();
            if (
              x ||
              t.getForHostId(n.hostId) !== d ||
              r == null ||
              (e != null && r !== e) ||
              r === y ||
              i?.turnId !== r ||
              i.status !== `inProgress`
            )
              throw Error(`native_artifact_task_inactive`);
          };
        return (i(), i);
      },
      w =
        i ??
        E(
          e,
          {
            ...n,
            artifactRef:
              n.artifactRef ??
              o.find((e) => e.pageId === n.pageId)?.targetArtifactRef,
          },
          r,
          m,
          S,
        );
    (i?.transferToTask(n, m, S),
      (l = {
        binding: w,
        timer: void 0,
        stopWatching: () => {},
        release: () => u(c, T),
        retainUntilTurnEnds: i != null,
      }),
      s.set(c, l));
    let T = l,
      D = d.addTurnInterruptStartedListener((e) => {
        e === g && (y = _()?.turnId);
      }),
      O = d.addThreadDeletedListener((e) => {
        e === g && ((x = !0), u(c, T));
      }),
      k = T.retainUntilTurnEnds
        ? d.addNotificationCallback([`turn/completed`], (e) => {
            e.params.threadId === g && u(c, T);
          })
        : void 0,
      A = e.get(f),
      M = e.watch(({ get: e }) => {
        (e(v, n.hostId) !== d || e(C) !== n.accountId || e(f) !== A || !e(h)) &&
          u(c, T);
      });
    T.stopWatching = () => {
      (M(), D(), O(), k?.());
    };
  }
  m();
  try {
    let e = await l.binding.prepare();
    return e == null
      ? (u(c, l), null)
      : (await l.binding.activate(n.threadId), e);
  } catch (e) {
    throw (u(c, l), e);
  }
}
function O(e, t, n) {
  let r = e
    .get(A, void 0)
    .get(JSON.stringify([t.accountId, t.hostId, t.threadId, t.pageId]));
  r?.binding === n && r.release();
}
function k(e, t) {
  let n = e
    .get(A, void 0)
    .get(JSON.stringify([t.accountId, t.hostId, t.threadId, t.pageId]));
  if (n == null) throw Error(`canvas_cursor_unavailable`);
  n.binding.moveCursorTo(t.turnId, t.point);
}
var A, j, M;
function N() {
  return (N = e(() => {
    (l(),
      y(),
      u(),
      s(),
      o(),
      m(),
      g(),
      c(),
      i(),
      x(),
      _(),
      S(),
      T(),
      (A = n(r, () => new Map())),
      (j = 32),
      (M = 18e5));
  }))();
}
N();
export {
  D as connectPageArtifactForTask,
  O as disconnectPageArtifactForTask,
  k as movePageArtifactCursorForTask,
};
//# sourceMappingURL=task-artifact-session-25338235c727.js.map
