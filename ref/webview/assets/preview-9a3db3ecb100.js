import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  C8t as n,
  D$ as r,
  Dqt as i,
  FE as a,
  IE as o,
  KNt as s,
  ME as c,
  Nin as l,
  Oin as u,
  P$ as d,
  PE as f,
  Zft as p,
  cfn as m,
  cft as h,
  dYt as g,
  eA as _,
  eln as v,
  f7t as y,
  i9t as b,
  m7t as x,
  r9t as S,
  sfn as C,
  uYt as w,
  vYt as T,
  y7t as E,
} from "./app-shared-122c56612a72.js";
import { Bwn as D, jwn as O } from "./app-initial-69cd8dbddec5.js";
import { n as k, r as A } from "./scope-57fe71b1fe81.js";
function j(e) {
  let o = (0, M.c)(27),
    { current: s, renderPreview: u } = e,
    d = x(r),
    f = E(p),
    m = E(A),
    h = m?.previewVersion,
    _ = m != null && h != null,
    v;
  o[0] !== f || o[1] !== m || o[2] !== h || o[3] !== d
    ? ((v = async (e) => {
        let { signal: r } = e;
        if (m == null || h == null || d.get(p) !== f) throw new S();
        let a = await O({
          conversationId: m.file.conversationId,
          gizmoId: m.file.gizmoId,
          maxBytes: n,
          signal: r,
          target: {
            fileId: h.file_id,
            libraryFileId: m.file.libraryFileId,
            type: `file-id`,
          },
        });
        if (r.aborted || d.get(p) !== f) throw new S();
        let o = await t.workspaceFiles.createTemporaryFile?.({
          bytes: new Uint8Array(await a.arrayBuffer()),
          fileName: h.file_name,
        });
        if (o == null)
          throw Error(`Library file version preview is unavailable`);
        if (r.aborted || d.get(p) !== f)
          throw (
            await t.workspaceFiles.releaseTemporaryFile?.({ path: o.path }),
            new S()
          );
        return {
          hostId: i,
          path: o.path,
          title: h.file_name,
          versionNumber: h.version_number,
        };
      }),
      (o[0] = f),
      (o[1] = m),
      (o[2] = h),
      (o[3] = d),
      (o[4] = v))
    : (v = o[4]);
  let y = m?.file.libraryFileId,
    b = h?.file_id,
    C;
  o[5] !== f || o[6] !== y || o[7] !== b
    ? ((C = [`library-file-version-preview`, f, y, b]),
      (o[5] = f),
      (o[6] = y),
      (o[7] = b),
      (o[8] = C))
    : (C = o[8]);
  let w;
  o[9] !== _ || o[10] !== v || o[11] !== C
    ? ((w = {
        enabled: _,
        gcTime: 0,
        queryFn: v,
        queryKey: C,
        retry: !1,
        staleTime: 1 / 0,
      }),
      (o[9] = _),
      (o[10] = v),
      (o[11] = C),
      (o[12] = w))
    : (w = o[12]);
  let { data: T, isError: D, isFetching: k, refetch: j } = g(w),
    F,
    I;
  (o[13] === T
    ? ((F = o[14]), (I = o[15]))
    : ((F = () => {
        if (T != null)
          return () => {
            t.workspaceFiles.releaseTemporaryFile?.({ path: T.path });
          };
      }),
      (I = [T]),
      (o[13] = T),
      (o[14] = F),
      (o[15] = I)),
    (0, N.useEffect)(F, I));
  let L = T ?? s,
    R;
  o[16] !== m || o[17] !== u || o[18] !== L
    ? ((R = u(L, m)), (o[16] = m), (o[17] = u), (o[18] = L), (o[19] = R))
    : (R = o[19]);
  let z = R;
  if (h == null || T != null) return z;
  let B;
  o[20] !== D || o[21] !== k || o[22] !== j
    ? ((B = (0, P.jsx)(`div`, {
        className: `absolute inset-x-0 top-toolbar bottom-0 z-20 flex items-center justify-center bg-surface`,
        children: D
          ? (0, P.jsxs)(`div`, {
              className: `flex flex-col items-center gap-3 px-6 text-center text-sm text-secondary`,
              children: [
                (0, P.jsx)(l, {
                  id: `chatgptFilePreview.versionHistory.previewFailed`,
                  defaultMessage: `Couldn’t load this version`,
                  description: `Error shown in a Library file preview when a selected historical version cannot be loaded`,
                }),
                (0, P.jsx)(c, {
                  "aria-disabled": k,
                  color: `secondary`,
                  onClick: () => {
                    k || j();
                  },
                  children: (0, P.jsx)(l, {
                    id: `chatgptFilePreview.versionHistory.retryPreview`,
                    defaultMessage: `Retry`,
                    description: `Button that retries loading the selected historical Library file version`,
                  }),
                }),
              ],
            })
          : (0, P.jsxs)(`div`, {
              role: `status`,
              children: [
                (0, P.jsx)(a, {}),
                (0, P.jsx)(`span`, {
                  className: `sr-only`,
                  children: (0, P.jsx)(l, {
                    id: `chatgptFilePreview.versionHistory.loadingPreview`,
                    defaultMessage: `Loading file version…`,
                    description: `Accessible status announced while a selected historical Library file version is loading`,
                  }),
                }),
              ],
            }),
      })),
      (o[20] = D),
      (o[21] = k),
      (o[22] = j),
      (o[23] = B))
    : (B = o[23]);
  let V;
  return (
    o[24] !== z || o[25] !== B
      ? ((V = (0, P.jsxs)(`div`, {
          className: `relative h-full min-h-0`,
          children: [z, B],
        })),
        (o[24] = z),
        (o[25] = B),
        (o[26] = V))
      : (V = o[26]),
    V
  );
}
var M, N, P;
function F() {
  return (F = e(() => {
    ((M = C()),
      b(),
      w(),
      y(),
      T(),
      (N = m()),
      u(),
      D(),
      h(),
      f(),
      o(),
      _(),
      d(),
      s(),
      k(),
      (P = v()));
  }))();
}
export { F as n, j as t };
//# sourceMappingURL=preview-9a3db3ecb100.js.map
