import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  O$ as t,
  O5t as n,
  O6t as r,
  P$ as i,
  _7t as a,
  eln as o,
  f7t as s,
  pz as c,
  rz as l,
  sfn as u,
  vYt as d,
  y7t as f,
} from "./app-shared-122c56612a72.js";
import {
  D5t as p,
  HL as m,
  Jen as h,
  Ren as g,
  Uan as _,
  VL as v,
  Wan as y,
  _in as b,
  aon as x,
  gin as S,
  lon as C,
  son as w,
  zen as T,
} from "./app-initial-69cd8dbddec5.js";
import { n as E, r as D } from "./tab-thumbnail-603c98115dd3.js";
function O(e) {
  let i = (0, k.c)(11),
    { pin: o, fallback: s } = e,
    l = f(c),
    u = f(h),
    d = f(b),
    p = f(_),
    g;
  i[0] === o.threadId
    ? (g = i[1])
    : ((g = n(o.threadId)), (i[0] = o.threadId), (i[1] = g));
  let v = w(a(C, g)),
    y = v?.routes.find((e) => e.tabId === o.tabId && e.kind === o.tabKind),
    x = m.safeParse(y?.params),
    S = t({ pathname: o.routePath, routeTemplate: r, search: o.routeSearch });
  if (
    !l ||
    !d.includes(o.id) ||
    (o.accountId != null && o.accountId !== u) ||
    S.routeKind !== `local-thread` ||
    S.conversationId !== o.threadId ||
    (S.hostId != null && S.hostId !== o.hostId) ||
    y?.kind !== `space-page` ||
    y.payloadVersion !== 1 ||
    !x.success ||
    x.data.accountId !== u ||
    T(x.data.pageId) ||
    !(
      v?.topology.right.tabIds.includes(o.tabId) ||
      v?.topology.bottom.tabIds.includes(o.tabId)
    ) ||
    p.some((e) => e.sourceThreadId === o.clientThreadId && e.tabId === o.tabId)
  )
    return s;
  let D;
  i[2] !== x.data.accountId || i[3] !== x.data.pageId || i[4] !== o.title
    ? ((D = (0, A.jsx)(`div`, {
        className: `peer contents`,
        children: (0, A.jsx)(E, {
          accountId: x.data.accountId,
          pageId: x.data.pageId,
          title: o.title,
          loadMissingMetadata: !0,
        }),
      })),
      (i[2] = x.data.accountId),
      (i[3] = x.data.pageId),
      (i[4] = o.title),
      (i[5] = D))
    : (D = i[5]);
  let O;
  i[6] === s
    ? (O = i[7])
    : ((O = (0, A.jsx)(`div`, {
        className: `hidden peer-empty:contents`,
        children: s,
      })),
      (i[6] = s),
      (i[7] = O));
  let j;
  return (
    i[8] !== D || i[9] !== O
      ? ((j = (0, A.jsxs)(A.Fragment, { children: [D, O] })),
        (i[8] = D),
        (i[9] = O),
        (i[10] = j))
      : (j = i[10]),
    j
  );
}
var k, A;
function j() {
  return (j = e(() => {
    ((k = u()),
      s(),
      d(),
      y(),
      S(),
      g(),
      l(),
      v(),
      p(),
      i(),
      x(),
      D(),
      (A = o()));
  }))();
}
j();
export { O as PinnedSpacePageThumbnail };
//# sourceMappingURL=pinned-tab-thumbnail-d2a70b3d87b4.js.map
