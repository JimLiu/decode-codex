import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  D$ as n,
  GJt as r,
  Gvt as i,
  JJt as a,
  KJt as o,
  Oin as s,
  P$ as c,
  QJt as ee,
  Rin as te,
  UPt as l,
  YPt as ne,
  ZJt as u,
  ZRt as d,
  Zft as f,
  _7t as re,
  _Yt as ie,
  b7t as p,
  cfn as m,
  cft as h,
  eln as g,
  f7t as _,
  gYt as v,
  i9t as y,
  m7t as ae,
  nzt as b,
  qJt as oe,
  r9t as se,
  sfn as x,
  y7t as ce,
} from "./app-shared-122c56612a72.js";
import { ddn as S, fdn as C } from "./app-initial-69cd8dbddec5.js";
import {
  a as le,
  d as ue,
  l as de,
  n as fe,
  u as w,
} from "./panel-state-1e9acefa7a03.js";
import { n as pe, t as T } from "./version-history-mutation-50182d8212b2.js";
import { n as E, r as D, t as me } from "./scope-57fe71b1fe81.js";
function O(e) {
  let t = (0, A.c)(9),
    { children: n, file: r, onRestored: i } = e,
    a = (0, j.useId)(),
    o;
  t[0] === a ? (o = t[1]) : ((o = { id: a }), (t[0] = a), (t[1] = o));
  let s;
  t[2] !== r || t[3] !== i
    ? ((s = r == null ? null : (0, M.jsx)(k, { file: r, onRestored: i })),
      (t[2] = r),
      (t[3] = i),
      (t[4] = s))
    : (s = t[4]);
  let c;
  return (
    t[5] !== n || t[6] !== o || t[7] !== s
      ? ((c = (0, M.jsxs)(p, { scope: me, value: o, children: [s, n] })),
        (t[5] = n),
        (t[6] = o),
        (t[7] = s),
        (t[8] = c))
      : (c = t[8]),
    c
  );
}
function k(e) {
  let i = (0, A.c)(93),
    { file: o, onRestored: s } = e,
    c = ae(n),
    l = ae(r),
    u;
  i[0] === o.libraryFileId
    ? (u = i[1])
    : ((u = de(o.libraryFileId)), (i[0] = o.libraryFileId), (i[1] = u));
  let d = u,
    p = re(fe, d)?.accessory === `version-history`,
    m = te(),
    h = ce(f),
    g = ie(),
    [_, v] = (0, j.useState)(null),
    [y, oe] = (0, j.useState)(),
    x;
  i[2] !== h || i[3] !== o.libraryFileId
    ? ((x = [`chatgpt-file-preview-version-history`, h, o.libraryFileId]),
      (i[2] = h),
      (i[3] = o.libraryFileId),
      (i[4] = x))
    : (x = i[4]);
  let C = x,
    w;
  i[5] !== h || i[6] !== o.libraryFileId || i[7] !== c
    ? ((w = async (e) => {
        let { pageParam: n, signal: r } = e;
        if (r.aborted || c.get(f) !== h) throw new se();
        let i;
        try {
          i = await t.safeGet(
            `/files/library/files/{library_file_id}/versions`,
            {
              parameters: {
                path: { library_file_id: o.libraryFileId },
                query: { cursor: n || void 0, limit: be },
              },
              signal: r,
            },
          );
        } catch (e) {
          let t = e;
          throw (
            !r.aborted &&
              !(t instanceof se) &&
              !(t instanceof Error && t.name === `AbortError`) &&
              c.get(f) === h &&
              c
                .get(b)
                .trackCounter(
                  S.CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_LOAD_FAILED,
                ),
            t
          );
        }
        if (r.aborted || c.get(f) !== h) throw new se();
        return (
          c
            .get(b)
            .trackCounter(
              S.CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_LOAD_SUCCEEDED,
            ),
          i.items.length > 0 &&
            c
              .get(b)
              .trackCounter(
                S.CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_LOADED_ITEMS,
                i.items.length,
              ),
          i
        );
      }),
      (i[5] = h),
      (i[6] = o.libraryFileId),
      (i[7] = c),
      (i[8] = w))
    : (w = i[8]);
  let T;
  i[9] !== C || i[10] !== p || i[11] !== w
    ? ((T = {
        enabled: p,
        initialPageParam: ``,
        getNextPageParam: ve,
        queryFn: w,
        queryKey: C,
        refetchOnWindowFocus: !1,
        retry: !1,
        staleTime: 0,
      }),
      (i[9] = C),
      (i[10] = p),
      (i[11] = w),
      (i[12] = T))
    : (T = i[12]);
  let {
      data: E,
      fetchNextPage: D,
      hasNextPage: me,
      isError: O,
      isFetching: k,
      isFetchingNextPage: N,
      isPending: xe,
      refetch: Se,
    } = a(T),
    P,
    F,
    I,
    L,
    R;
  if (
    i[13] !== E?.pages ||
    i[14] !== o.versionNumber ||
    i[15] !== y ||
    i[16] !== _
  ) {
    let e = E?.pages.flatMap(_e);
    ((I =
      y != null &&
      (o.versionNumber == null || y.version_number >= o.versionNumber)
        ? y
        : void 0),
      (R =
        I == null ||
        e?.some((e) => e.is_current && e.version_number >= I.version_number)
          ? e
          : [
              I,
              ...(e ?? [])
                .filter((e) => e.version_number !== I.version_number)
                .map(ge),
            ]),
      (F = R?.find(he)),
      (P =
        I == null ? (o.versionNumber ?? F?.version_number) : F?.version_number),
      (L = R?.find((e) => e.version_number === (_ ?? P)) ?? F),
      (i[13] = E?.pages),
      (i[14] = o.versionNumber),
      (i[15] = y),
      (i[16] = _),
      (i[17] = P),
      (i[18] = F),
      (i[19] = I),
      (i[20] = L),
      (i[21] = R));
  } else ((P = i[17]), (F = i[18]), (I = i[19]), (L = i[20]), (R = i[21]));
  let z = L,
    B;
  i[22] !== P || i[23] !== F || i[24] !== p || i[25] !== I || i[26] !== z
    ? ((B = I == null ? void 0 : F),
      p && z?.version_number !== P && (B = z),
      (i[22] = P),
      (i[23] = F),
      (i[24] = p),
      (i[25] = I),
      (i[26] = z),
      (i[27] = B))
    : (B = i[27]);
  let V;
  i[28] !== o.openFileContext || i[29] !== B || i[30] !== c
    ? ((V = () => {
        o.openFileContext?.selectVersion(c, B);
      }),
      (i[28] = o.openFileContext),
      (i[29] = B),
      (i[30] = c),
      (i[31] = V))
    : (V = i[31]);
  let H;
  (i[32] !== o.openFileContext || i[33] !== B || i[34] !== c
    ? ((H = [o.openFileContext, B, c]),
      (i[32] = o.openFileContext),
      (i[33] = B),
      (i[34] = c),
      (i[35] = H))
    : (H = i[35]),
    (0, j.useLayoutEffect)(V, H));
  let U;
  i[36] !== h ||
  i[37] !== F ||
  i[38] !== o.libraryFileId ||
  i[39] !== k ||
  i[40] !== N ||
  i[41] !== c
    ? ((U = async (e) => {
        if ((k && !N) || F == null || e.is_current || c.get(f) !== h)
          return null;
        let n = await pe(c, `restore`, () =>
          t.safePost(
            `/files/library/files/{library_file_id}/versions/{version_number}/restore`,
            {
              parameters: {
                path: {
                  library_file_id: o.libraryFileId,
                  version_number: e.version_number,
                },
              },
              requestBody: { expected_current_version: F.version_number },
            },
          ),
        );
        if (c.get(f) !== h) return null;
        if (n.current_version_number == null)
          throw Error(`The restored Library file revision is unavailable`);
        return n;
      }),
      (i[36] = h),
      (i[37] = F),
      (i[38] = o.libraryFileId),
      (i[39] = k),
      (i[40] = N),
      (i[41] = c),
      (i[42] = U))
    : (U = i[42]);
  let W;
  i[43] !== m || i[44] !== c
    ? ((W = () => {
        c.get(ne).danger(
          m.formatMessage({
            id: `chatgptFilePreview.versionHistory.restoreFailed`,
            defaultMessage: `The file changed or this version couldn’t be restored. Try again`,
            description: `Error toast shown when restoring a historical Library file version fails, including when another edit changed the current version`,
          }),
          {
            errorAnalytics: {
              toastId: `chatgptFilePreview.versionHistory.restoreFailed`,
            },
          },
        );
      }),
      (i[43] = m),
      (i[44] = c),
      (i[45] = W))
    : (W = i[45]);
  let G;
  i[46] !== h ||
  i[47] !== o.openFileContext ||
  i[48] !== C ||
  i[49] !== s ||
  i[50] !== g ||
  i[51] !== c
    ? ((G = async (e) => {
        if (e?.current_version_number == null) return;
        let t = {
          library_file_id: e.id,
          version_number: e.current_version_number,
          is_current: !0,
          file_id: e.file_id,
          file_name: e.file_name,
          mime_type: e.mime_type,
          file_extension: e.file_extension,
          file_size_bytes: e.file_size_bytes,
          library_file_category: e.library_file_category,
          version_created_at: e.updated_at,
          file_upload_time: e.file_upload_time,
          app_id: e.app_id,
          origination_message_id: e.origination_message_id,
          origination_thread_id: e.origination_thread_id,
          library_artifact_type: e.library_artifact_type,
          gizmo_id: e.gizmo_id,
          is_project: e.is_project,
        };
        (o.openFileContext?.selectVersion(c, t),
          oe(t),
          v(null),
          await Promise.all([
            g.invalidateQueries({ queryKey: C }),
            g.invalidateQueries({ queryKey: [`library-api`, h] }),
            s?.(e),
          ]));
      }),
      (i[46] = h),
      (i[47] = o.openFileContext),
      (i[48] = C),
      (i[49] = s),
      (i[50] = g),
      (i[51] = c),
      (i[52] = G))
    : (G = i[52]);
  let K;
  i[53] !== G || i[54] !== U || i[55] !== W
    ? ((K = { mutationFn: U, onError: W, onSuccess: G }),
      (i[53] = G),
      (i[54] = U),
      (i[55] = W),
      (i[56] = K))
    : (K = i[56]);
  let { isPending: q, mutate: Ce } = ee(K),
    J;
  i[57] === D ? (J = i[58]) : ((J = () => void D()), (i[57] = D), (i[58] = J));
  let we = me === !0,
    Y;
  i[59] === Se
    ? (Y = i[60])
    : ((Y = () => void Se()), (i[59] = Se), (i[60] = Y));
  let X;
  i[61] !== l || i[62] !== d || i[63] !== q
    ? ((X = () => {
        q || (v(null), le(l, d, `version-history`));
      }),
      (i[61] = l),
      (i[62] = d),
      (i[63] = q),
      (i[64] = X))
    : (X = i[64]);
  let Z;
  i[65] !== l || i[66] !== d || i[67] !== p || i[68] !== c
    ? ((Z = (e) => {
        let t = e === void 0 ? null : e;
        (p ||
          c
            .get(b)
            .trackCounter(
              S.CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_OPENED,
            ),
          v(t),
          ue(l, d, `version-history`));
      }),
      (i[65] = l),
      (i[66] = d),
      (i[67] = p),
      (i[68] = c),
      (i[69] = Z))
    : (Z = i[69]);
  let Q;
  i[70] !== q || i[71] !== c
    ? ((Q = (e) => {
        q ||
          (c
            .get(b)
            .trackCounter(
              S.CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_SELECTED,
            ),
          v(e.version_number));
      }),
      (i[70] = q),
      (i[71] = c),
      (i[72] = Q))
    : (Q = i[72]);
  let $;
  i[73] !== o ||
  i[74] !== O ||
  i[75] !== k ||
  i[76] !== N ||
  i[77] !== p ||
  i[78] !== xe ||
  i[79] !== q ||
  i[80] !== B ||
  i[81] !== Ce ||
  i[82] !== z ||
  i[83] !== J ||
  i[84] !== we ||
  i[85] !== Y ||
  i[86] !== X ||
  i[87] !== Z ||
  i[88] !== Q ||
  i[89] !== R
    ? (($ = {
        fetchNextPage: J,
        file: o,
        hasNextPage: we,
        isError: O,
        isFetching: k,
        isFetchingNextPage: N,
        isOpen: p,
        isPending: xe,
        isRestoring: q,
        previewVersion: B,
        refetch: Y,
        selectedVersion: z,
        versions: R,
        close: X,
        open: Z,
        restore: Ce,
        select: Q,
      }),
      (i[73] = o),
      (i[74] = O),
      (i[75] = k),
      (i[76] = N),
      (i[77] = p),
      (i[78] = xe),
      (i[79] = q),
      (i[80] = B),
      (i[81] = Ce),
      (i[82] = z),
      (i[83] = J),
      (i[84] = we),
      (i[85] = Y),
      (i[86] = X),
      (i[87] = Z),
      (i[88] = Q),
      (i[89] = R),
      (i[90] = $))
    : ($ = i[90]);
  let Te = $,
    Ee;
  return (
    i[91] === Te
      ? (Ee = i[92])
      : ((Ee = (0, M.jsx)(ye, { value: Te })), (i[91] = Te), (i[92] = Ee)),
    Ee
  );
}
function he(e) {
  return e.is_current;
}
function ge(e) {
  return e.is_current ? { ...e, is_current: !1 } : e;
}
function _e(e) {
  return e.items;
}
function ve(e) {
  return e.cursor ?? void 0;
}
function ye(e) {
  let t = (0, A.c)(4),
    { value: n } = e,
    r = ae(me),
    i,
    a;
  return (
    t[0] !== r || t[1] !== n
      ? ((i = () => {
          r.set(D, n);
        }),
        (a = [r, n]),
        (t[0] = r),
        (t[1] = n),
        (t[2] = i),
        (t[3] = a))
      : ((i = t[2]), (a = t[3])),
    (0, j.useLayoutEffect)(i, a),
    null
  );
}
var A, j, M, be;
function N() {
  return (N = e(() => {
    ((A = x()),
      C(),
      y(),
      oe(),
      u(),
      v(),
      _(),
      (j = m()),
      s(),
      i(),
      h(),
      l(),
      d(),
      o(),
      c(),
      w(),
      T(),
      E(),
      (M = g()),
      (be = 20));
  }))();
}
export { N as n, O as t };
//# sourceMappingURL=context-71ebe9fd36ea.js.map
