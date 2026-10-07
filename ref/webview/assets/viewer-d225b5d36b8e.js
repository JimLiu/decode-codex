import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  FE as n,
  IE as r,
  ME as i,
  Nin as a,
  Oin as o,
  P$ as s,
  PE as c,
  dYt as l,
  eln as u,
  f7t as d,
  m7t as f,
  sfn as p,
  uYt as m,
} from "./app-shared-122c56612a72.js";
import { Mqt as h, jqt as g } from "./app-initial-69cd8dbddec5.js";
function _(e) {
  let r = (0, v.c)(21),
    { source: o, signal: s, renderSlots: c, tabState: u } = e,
    d = f(t),
    { mcpAppId: p } = u,
    m;
  r[0] === p
    ? (m = r[1])
    : ((m = [`mcp-source-viewer`, p]), (r[0] = p), (r[1] = m));
  let h;
  r[2] !== p || r[3] !== d || r[4] !== s || r[5] !== o
    ? ((h = (e) => {
        let { signal: t } = e;
        return o.load({
          scope: d,
          signal: AbortSignal.any([s, t]),
          mcpAppId: p,
        });
      }),
      (r[2] = p),
      (r[3] = d),
      (r[4] = s),
      (r[5] = o),
      (r[6] = h))
    : (h = r[6]);
  let _;
  r[7] !== m || r[8] !== h
    ? ((_ = {
        queryKey: m,
        queryFn: h,
        retry: !1,
        staleTime: 1 / 0,
        gcTime: 1 / 0,
        structuralSharing: !1,
      }),
      (r[7] = m),
      (r[8] = h),
      (r[9] = _))
    : (_ = r[9]);
  let { data: b, isFetching: x, refetch: S } = l(_),
    C;
  if (r[10] !== b || r[11] !== x || r[12] !== S || r[13] !== c) {
    let e;
    r[15] !== b || r[16] !== x || r[17] !== S
      ? ((e =
          b ??
          (x
            ? (0, y.jsxs)(`div`, {
                className: `flex h-full items-center justify-center`,
                role: `status`,
                children: [
                  (0, y.jsx)(n, { className: `icon-lg` }),
                  (0, y.jsx)(`span`, {
                    className: `sr-only`,
                    children: (0, y.jsx)(a, {
                      id: `chatgpt.mcpSource.loading`,
                      defaultMessage: `Opening source…`,
                      description: `Loading status for a citation's source viewer`,
                    }),
                  }),
                ],
              })
            : (0, y.jsx)(g, {
                title: (0, y.jsx)(`span`, {
                  role: `status`,
                  children: (0, y.jsx)(a, {
                    id: `mcpCitation.viewerUnavailable`,
                    defaultMessage: `Couldn't open source`,
                    description: `Error when a citation's MCP app or connection is unavailable`,
                  }),
                }),
                actions: (0, y.jsx)(i, {
                  color: `secondary`,
                  onClick: () => void S(),
                  children: (0, y.jsx)(a, {
                    id: `chatgpt.mcpSource.retry`,
                    defaultMessage: `Retry`,
                    description: `Retry opening a citation's source viewer`,
                  }),
                }),
              }))),
        (r[15] = b),
        (r[16] = x),
        (r[17] = S),
        (r[18] = e))
      : (e = r[18]);
    let t;
    (r[19] === e
      ? (t = r[20])
      : ((t = (0, y.jsx)(`div`, { className: `h-full min-h-0`, children: e })),
        (r[19] = e),
        (r[20] = t)),
      (C = c({ headerRows: [], content: t })),
      (r[10] = b),
      (r[11] = x),
      (r[12] = S),
      (r[13] = c),
      (r[14] = C));
  } else C = r[14];
  return C;
}
var v, y;
function b() {
  return (b = e(() => {
    ((v = p()), m(), d(), o(), c(), h(), r(), s(), (y = u()));
  }))();
}
b();
export { _ as McpSourceViewer };
//# sourceMappingURL=viewer-d225b5d36b8e.js.map
