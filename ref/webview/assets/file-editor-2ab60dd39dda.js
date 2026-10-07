import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  D$ as n,
  EJt as r,
  FE as i,
  Hpt as a,
  IE as o,
  P$ as s,
  Vpt as c,
  dYt as l,
  eA as u,
  eln as d,
  f7t as f,
  m7t as p,
  sfn as m,
  uYt as h,
  wJt as g,
} from "./app-shared-122c56612a72.js";
import { n as _, t as v } from "./pierre-file-editor-c82ff22a6323.js";
import { n as y, t as b } from "./workspace-60ed2c375ec8.js";
function x(e) {
  let r = (0, S.c)(23),
    { value: a } = p(n),
    o;
  r[0] !== e.filePath || r[1] !== e.hostId
    ? ((o = {
        queryKey: [`latex-file-metadata`, e.hostId, e.filePath],
        queryFn: async () =>
          (await t.workspaceFiles.getMetadata?.({
            hostId: e.hostId,
            path: e.filePath,
            includeCanonicalPath: !0,
          })) ?? null,
        staleTime: 0,
        gcTime: 0,
        retry: !1,
      }),
      (r[0] = e.filePath),
      (r[1] = e.hostId),
      (r[2] = o))
    : (o = r[2]);
  let { data: s, isPending: u } = l(o),
    d = s?.canonicalPath ?? e.filePath,
    f =
      e.conversationId ??
      (a.routeKind === `local-thread` ? a.conversationId : void 0),
    m;
  if (
    r[3] !== f ||
    r[4] !== e.hostId ||
    r[5] !== a.conversationId ||
    r[6] !== a.routeKind
  ) {
    if (a.routeKind === `chatgpt-thread`) {
      let e;
      (r[8] === a.conversationId
        ? (e = r[9])
        : ((e = c(a.conversationId)), (r[8] = a.conversationId), (r[9] = e)),
        (m = { kind: `chatgpt`, conversationId: e }));
    } else
      f != null && (m = { kind: `local`, conversationId: f, hostId: e.hostId });
    ((r[3] = f),
      (r[4] = e.hostId),
      (r[5] = a.conversationId),
      (r[6] = a.routeKind),
      (r[7] = m));
  } else m = r[7];
  if (u) {
    let e;
    return (
      r[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, C.jsx)(i, {})), (r[10] = e))
        : (e = r[10]),
      e
    );
  }
  let h;
  r[11] !== d ||
  r[12] !== m ||
  r[13] !== e.filePath ||
  r[14] !== e.hostId ||
  r[15] !== e.isActive ||
  r[16] !== e.line ||
  r[17] !== e.onAddSelectedTextToChat ||
  r[18] !== e.onLineRevealHandled
    ? ((h = (t) => {
        let { content: n, onChange: r } = t;
        return (0, C.jsx)(
          b,
          {
            code: n,
            filePath: d,
            imageContext: m,
            hostId: e.hostId,
            line: e.line,
            onLineRevealHandled: e.onLineRevealHandled,
            title: g(e.filePath),
            storage: `file`,
            onChange: r,
            onAddToChat: e.isActive === !1 ? void 0 : e.onAddSelectedTextToChat,
          },
          JSON.stringify([e.hostId, e.filePath, m]),
        );
      }),
      (r[11] = d),
      (r[12] = m),
      (r[13] = e.filePath),
      (r[14] = e.hostId),
      (r[15] = e.isActive),
      (r[16] = e.line),
      (r[17] = e.onAddSelectedTextToChat),
      (r[18] = e.onLineRevealHandled),
      (r[19] = h))
    : (h = r[19]);
  let _;
  return (
    r[20] !== e || r[21] !== h
      ? ((_ = (0, C.jsx)(v, {
          ...e,
          reloadCleanExternalChanges: !0,
          renderContent: h,
        })),
        (r[20] = e),
        (r[21] = h),
        (r[22] = _))
      : (_ = r[22]),
    _
  );
}
var S, C;
function w() {
  return (w = e(() => {
    ((S = m()), h(), f(), a(), o(), _(), u(), s(), r(), y(), (C = d()));
  }))();
}
w();
export { x as LatexFileEditor };
//# sourceMappingURL=file-editor-2ab60dd39dda.js.map
