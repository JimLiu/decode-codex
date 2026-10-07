import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as t,
  ME as n,
  Nin as r,
  Oin as i,
  PE as a,
  UPt as o,
  US as s,
  W7t as c,
  WS as l,
  YPt as u,
  YS as d,
  ZS as f,
  b7t as p,
  eC as m,
  eln as h,
  f7t as g,
  m7t as _,
  sfn as v,
  tC as y,
  y7t as b,
  zPt as x,
} from "./app-shared-122c56612a72.js";
import {
  Aot as S,
  Eun as C,
  fdn as w,
  fot as T,
  lot as E,
  tot as D,
} from "./app-initial-69cd8dbddec5.js";
import { n as O } from "./reset-image-library-state-acd4cb23c6bc.js";
import { n as k, t as A } from "./library-trash-analytics-6e28c0d49116.js";
function j(e) {
  let t = (0, P.c)(10),
    { accountId: n, userId: r, sessionId: i, action: a, onClose: o } = e,
    s;
  t[0] !== n || t[1] !== r
    ? ((s = { accountId: n, userId: r }), (t[0] = n), (t[1] = r), (t[2] = s))
    : (s = t[2]);
  let c;
  t[3] !== a || t[4] !== o || t[5] !== i
    ? ((c = (0, F.jsx)(M, { sessionId: i, action: a, onClose: o })),
      (t[3] = a),
      (t[4] = o),
      (t[5] = i),
      (t[6] = c))
    : (c = t[6]);
  let l;
  return (
    t[7] !== s || t[8] !== c
      ? ((l = (0, F.jsx)(p, { scope: D, value: s, children: c })),
        (t[7] = s),
        (t[8] = c),
        (t[9] = l))
      : (l = t[9]),
    l
  );
}
function M(e) {
  let t = (0, P.c)(34),
    { sessionId: i, action: a, onClose: o } = e,
    c = _(D),
    u = b(I),
    d;
  t[0] !== a || t[1] !== o || t[2] !== c || t[3] !== i
    ? ((d = async () => {
        c.get(I) ||
          (c.set(I, !0),
          await (a == null ? N(c, i) : a.onConfirm())
            .then((e) => {
              e && o();
            })
            .finally(() => c.set(I, !1)));
      }),
      (t[0] = a),
      (t[1] = o),
      (t[2] = c),
      (t[3] = i),
      (t[4] = d))
    : (d = t[4]);
  let p = d,
    h;
  t[5] !== o || t[6] !== c
    ? ((h = (e) => {
        !e && !c.get(I) && o();
      }),
      (t[5] = o),
      (t[6] = c),
      (t[7] = h))
    : (h = t[7]);
  let g;
  t[8] === p
    ? (g = t[9])
    : ((g = (e) => {
        (e.preventDefault(), p());
      }),
      (t[8] = p),
      (t[9] = g));
  let v;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, F.jsx)(m, {
        className: `heading-lg`,
        children: (0, F.jsx)(r, {
          id: `library.emptyTrash.title`,
          defaultMessage: `Delete forever?`,
          description: `Confirmation title before permanently deleting all recently deleted Library files`,
        }),
      })),
      (t[10] = v))
    : (v = t[10]);
  let y;
  t[11] === a?.description
    ? (y = t[12])
    : ((y =
        a?.description ??
        (0, F.jsx)(r, {
          id: `library.emptyTrash.description`,
          defaultMessage: `Files in Trash will be deleted forever. This can't be undone.`,
          description: `Warning in the Empty file trash confirmation: confirming permanently deletes every recently deleted Library file, not only visible or selected files`,
        })),
      (t[11] = a?.description),
      (t[12] = y));
  let x;
  t[13] === y
    ? (x = t[14])
    : ((x = (0, F.jsx)(`p`, { children: y })), (t[13] = y), (t[14] = x));
  let S;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, F.jsx)(r, {
        id: `libraryNext.dialog.cancel`,
        defaultMessage: `Cancel`,
        description: `Dismiss a Library action dialog without making changes`,
      })),
      (t[15] = S))
    : (S = t[15]);
  let C;
  t[16] !== o || t[17] !== u
    ? ((C = (0, F.jsx)(n, {
        color: `ghost`,
        disabled: u,
        onClick: o,
        children: S,
      })),
      (t[16] = o),
      (t[17] = u),
      (t[18] = C))
    : (C = t[18]);
  let w;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, F.jsx)(r, {
        id: `library.emptyTrash.confirm`,
        defaultMessage: `Delete forever`,
        description: `Destructive confirmation button that permanently deletes all files in Library Trash`,
      })),
      (t[19] = w))
    : (w = t[19]);
  let T;
  t[20] === u
    ? (T = t[21])
    : ((T = (0, F.jsx)(n, {
        type: `submit`,
        color: `dangerSolid`,
        loading: u,
        children: w,
      })),
      (t[20] = u),
      (t[21] = T));
  let E;
  t[22] !== T || t[23] !== C
    ? ((E = (0, F.jsxs)(l, { children: [C, T] })),
      (t[22] = T),
      (t[23] = C),
      (t[24] = E))
    : (E = t[24]);
  let O;
  t[25] !== E || t[26] !== x
    ? ((O = (0, F.jsxs)(`div`, {
        className: `flex flex-col gap-4`,
        children: [v, x, E],
      })),
      (t[25] = E),
      (t[26] = x),
      (t[27] = O))
    : (O = t[27]);
  let k;
  t[28] !== O || t[29] !== g
    ? ((k = (0, F.jsx)(s, { as: `form`, onSubmit: g, children: O })),
      (t[28] = O),
      (t[29] = g),
      (t[30] = k))
    : (k = t[30]);
  let A;
  return (
    t[31] !== k || t[32] !== h
      ? ((A = (0, F.jsx)(f, { open: !0, onOpenChange: h, children: k })),
        (t[31] = k),
        (t[32] = h),
        (t[33] = A))
      : (A = t[33]),
    A
  );
}
async function N(e, n) {
  let r = e.get(u),
    i = e.get(t);
  k(e, n, C.CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_DELETE);
  try {
    let t = await e.get(T).safeDelete(`/files/library/trash`);
    return (
      (t.deleted_count > 0 || t.failed_count === 0) && e.set(S, []),
      await Promise.all([
        t.deleted_count > 0 ? O(e.queryClient) : void 0,
        ...[
          [`library-api`, e.value.accountId],
          [`chatgpt-composer-library-files`, e.value.accountId],
          [`4231797315`],
        ].map((t) => e.queryClient.invalidateQueries({ queryKey: t })),
      ]),
      t.failed_count > 0
        ? (k(
            e,
            n,
            t.deleted_count === 0
              ? C.CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_DELETE_FAILED
              : C.CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_DELETE_PARTIAL,
          ),
          r.danger(
            i.formatMessage({
              id: `library.emptyTrash.partialFailure`,
              defaultMessage: `Some files couldn't be deleted. Try again.`,
              description: `Library Empty file trash result when at least one file could not be permanently deleted; the remaining files can be retried`,
            }),
            {
              errorAnalytics: { toastId: `library.emptyTrash.partialFailure` },
            },
          ))
        : (k(
            e,
            n,
            C.CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_DELETE_SUCCEEDED,
          ),
          r.success(
            i.formatMessage({
              id: `library.emptyTrash.success`,
              defaultMessage: `File trash emptied`,
              description: `Success toast after all recently deleted Library files have been permanently deleted`,
            }),
          )),
      !0
    );
  } catch (t) {
    return (
      k(
        e,
        n,
        C.CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_DELETE_FAILED,
        t instanceof Error ? t : void 0,
      ),
      r.danger(
        i.formatMessage({
          id: `library.emptyTrash.failed`,
          defaultMessage: `Failed to empty file trash`,
          description: `Failure toast when the request to permanently delete all recently deleted Library files fails; the confirmation remains open for retry or cancel`,
        }),
        { errorAnalytics: { toastId: `library.emptyTrash.failed` } },
      ),
      !1
    );
  }
}
var P, F, I;
function L() {
  return (L = e(() => {
    ((P = v()),
      w(),
      g(),
      i(),
      a(),
      y(),
      d(),
      o(),
      x(),
      E(),
      A(),
      (F = h()),
      (I = c(D, !1)));
  }))();
}
L();
export { j as EmptyLibraryTrashDialog };
//# sourceMappingURL=library-empty-trash-d60100591996.js.map
