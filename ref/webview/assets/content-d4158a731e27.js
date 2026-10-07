import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  _7t as t,
  cfn as n,
  eln as r,
  f7t as i,
  nE as a,
  pz as o,
  rE as s,
  rz as c,
  sfn as l,
  y7t as u,
} from "./app-shared-122c56612a72.js";
import {
  Ao as d,
  D5t as f,
  Go as p,
  Io as m,
  Jen as h,
  Ko as g,
  Lo as _,
  Oo as v,
  Ren as y,
  U5t as b,
  Wo as x,
  d$ as S,
  jo as C,
  ko as w,
  p$ as T,
  qo as E,
  zen as D,
} from "./app-initial-69cd8dbddec5.js";
import { r as O, t as k } from "./document-baf329830b4f.js";
function A(e) {
  let n = (0, j.c)(51),
    { pageId: r, blockId: i, title: s, onOpen: c } = e,
    l = u(o),
    d = u(h),
    f = t(b, r),
    _ = t(T, f),
    y = _ === void 0,
    S;
  n[0] === y ? (S = n[1]) : ((S = { enabled: y }), (n[0] = y), (n[1] = S));
  let {
      data: w,
      isError: E,
      isPending: O,
      isFetching: A,
      refetch: P,
    } = t(C, r, S),
    F,
    I,
    L,
    R;
  if (
    n[2] !== d ||
    n[3] !== i ||
    n[4] !== l ||
    n[5] !== w ||
    n[6] !== E ||
    n[7] !== A ||
    n[8] !== O ||
    n[9] !== c ||
    n[10] !== P ||
    n[11] !== _ ||
    n[12] !== f ||
    n[13] !== s
  ) {
    R = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      ((F = w),
        (w != null || w === void 0) &&
          _ !== void 0 &&
          (F =
            _ == null
              ? null
              : { kind: `page`, document: _, blockIds: _.blockIds }));
      let e;
      n[18] !== d || n[19] !== l || n[20] !== f
        ? ((e = !l || d == null || D(f)),
          (n[18] = d),
          (n[19] = l),
          (n[20] = f),
          (n[21] = e))
        : (e = n[21]);
      let t = e,
        r;
      if (
        (n[22] !== i || n[23] !== c
          ? ((r = () => {
              (c(i ?? null), a());
            }),
            (n[22] = i),
            (n[23] = c),
            (n[24] = r))
          : (r = n[24]),
        (I = r),
        !t && _ === void 0 && O && !E)
      ) {
        let e;
        (n[25] !== i || n[26] !== I || n[27] !== f || n[28] !== s
          ? ((e = (0, N.jsx)(v, {
              pageId: f,
              blockId: i,
              title: s,
              onOpen: I,
            })),
            (n[25] = i),
            (n[26] = I),
            (n[27] = f),
            (n[28] = s),
            (n[29] = e))
          : (e = n[29]),
          (R = e));
        break bb0;
      }
      if (t || (_ === void 0 && E) || F == null) {
        let e = !t && E,
          r = !t && E ? I : void 0,
          i;
        n[30] !== E || n[31] !== P || n[32] !== t
          ? ((i = !t && E ? () => void P() : void 0),
            (n[30] = E),
            (n[31] = P),
            (n[32] = t),
            (n[33] = i))
          : (i = n[33]);
        let a;
        (n[34] !== A || n[35] !== e || n[36] !== r || n[37] !== i
          ? ((a = (0, N.jsx)(g, {
              failed: e,
              isRetrying: A,
              onOpen: r,
              onRetry: i,
            })),
            (n[34] = A),
            (n[35] = e),
            (n[36] = r),
            (n[37] = i),
            (n[38] = a))
          : (a = n[38]),
          (R = a));
        break bb0;
      }
      if (F.kind === `native`) {
        R = (0, N.jsx)(M.Suspense, {
          fallback: (0, N.jsx)(x, {
            pageId: f,
            title: F.title,
            documentType: F.documentType,
            onOpen: I,
          }),
          children: (0, N.jsx)(m, {
            pageId: f,
            documentType: F.documentType,
            title: F.title,
            initialCrdtState: F.initialCrdtState,
            onOpen: I,
          }),
        });
        break bb0;
      }
      if (F.kind === `metadata`) {
        R = (0, N.jsx)(v, {
          pageId: f,
          blockId: i,
          title: s,
          metadata: F.metadata,
          isLoading: A,
          onOpen: I,
        });
        break bb0;
      }
      L = i == null ? void 0 : F.blockIds.indexOf(i);
    }
    ((n[2] = d),
      (n[3] = i),
      (n[4] = l),
      (n[5] = w),
      (n[6] = E),
      (n[7] = A),
      (n[8] = O),
      (n[9] = c),
      (n[10] = P),
      (n[11] = _),
      (n[12] = f),
      (n[13] = s),
      (n[14] = F),
      (n[15] = I),
      (n[16] = L),
      (n[17] = R));
  } else ((F = n[14]), (I = n[15]), (L = n[16]), (R = n[17]));
  if (R !== Symbol.for(`react.early_return_sentinel`)) return R;
  let z = L;
  if (z === -1) {
    let e;
    return (
      n[39] !== F.document.title || n[40] !== I || n[41] !== f
        ? ((e = (0, N.jsx)(p, {
            pageId: f,
            title: F.document.title,
            excerpt: null,
            onOpen: I,
          })),
          (n[39] = F.document.title),
          (n[40] = I),
          (n[41] = f),
          (n[42] = e))
        : (e = n[42]),
      e
    );
  }
  let B;
  n[43] !== F.blockIds || n[44] !== c
    ? ((B = (e) => {
        (c(e == null ? null : (F.blockIds[e] ?? null)), a());
      }),
      (n[43] = F.blockIds),
      (n[44] = c),
      (n[45] = B))
    : (B = n[45]);
  let V;
  return (
    n[46] !== z || n[47] !== F.document || n[48] !== f || n[49] !== B
      ? ((V = (0, N.jsx)(k, {
          document: F.document,
          pageId: f,
          blockIndex: z,
          onOpen: B,
        })),
        (n[46] = z),
        (n[47] = F.document),
        (n[48] = f),
        (n[49] = B),
        (n[50] = V))
      : (V = n[50]),
    V
  );
}
var j, M, N;
function P() {
  return (P = e(() => {
    ((j = l()),
      i(),
      (M = n()),
      s(),
      y(),
      c(),
      S(),
      f(),
      O(),
      E(),
      _(),
      w(),
      d(),
      (N = r()));
  }))();
}
P();
export { A as PageHoverPreviewContent };
//# sourceMappingURL=content-d4158a731e27.js.map
