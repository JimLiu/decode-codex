import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Ejt as n,
  Gvt as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  dYt as c,
  eln as l,
  f7t as u,
  ikt as d,
  kjt as f,
  lkt as p,
  mkt as m,
  sfn as h,
  uYt as g,
  y7t as _,
} from "./app-shared-122c56612a72.js";
import {
  $d as v,
  _m as y,
  e1t as b,
  ef as x,
  n1t as S,
  t1t as C,
  vm as w,
} from "./app-initial-69cd8dbddec5.js";
import { i as T, n as E, r as D, t as O } from "./tooltip-887a44972d4b.js";
function k(e) {
  let n = (0, A.c)(24),
    { libraryFileId: r, children: o, renderPreview: s } = e,
    l = S(C()),
    u = _(d),
    m = _(p),
    h;
  n[0] !== u || n[1] !== r || n[2] !== m
    ? ((h = [`library-plan-summary-preview`, u, m, r]),
      (n[0] = u),
      (n[1] = r),
      (n[2] = m),
      (n[3] = h))
    : (h = n[3]);
  let g;
  n[4] === r
    ? (g = n[5])
    : ((g = (e) => {
        let { signal: n } = e;
        return t.safeGet(
          `/files/library/files/{library_file_id}/plan-summary`,
          { parameters: { path: { library_file_id: r } }, signal: n },
        );
      }),
      (n[4] = r),
      (n[5] = g));
  let b;
  n[6] !== h || n[7] !== g
    ? ((b = {
        queryKey: h,
        queryFn: g,
        staleTime: 0,
        refetchOnMount: `always`,
        retry: !1,
      }),
      (n[6] = h),
      (n[7] = g),
      (n[8] = b))
    : (b = n[8]);
  let {
      data: x,
      isPending: w,
      isFetching: T,
      isError: E,
      error: k,
      refetch: M,
    } = c(b),
    N;
  n[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, j.jsx)(a, {
        id: `libraryPlanSummaryPreview.error`,
        defaultMessage: `Couldn’t load this plan`,
        description: `Error shown when the summary for a saved learning plan cannot be loaded in the Library file viewer`,
      })),
      (n[9] = N))
    : (N = n[9]);
  let P;
  n[10] === M ? (P = n[11]) : ((P = () => void M()), (n[10] = M), (n[11] = P));
  let F;
  n[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, j.jsx)(a, {
        id: `libraryPlanSummaryPreview.retry`,
        defaultMessage: `Retry`,
        description: `Button that retries loading a saved learning plan summary in the Library file viewer`,
      })),
      (n[12] = F))
    : (F = n[12]);
  let I;
  n[13] === P
    ? (I = n[14])
    : ((I = (0, j.jsxs)(v, {
        className: `h-full flex-col gap-3`,
        children: [
          N,
          (0, j.jsx)(i, { color: `secondary`, onClick: P, children: F }),
        ],
      })),
      (n[13] = P),
      (n[14] = I));
  let L = I,
    R;
  if (w || T) {
    let e;
    (n[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, j.jsx)(y, {})), (n[15] = e))
      : (e = n[15]),
      (R = e));
  } else if (E) {
    if (k instanceof f && k.status === 404) return o;
    R = L;
  } else if (x == null) return o;
  else {
    let e;
    (n[16] !== x.code || n[17] !== x.state || n[18] !== L || n[19] !== l
      ? ((e = (0, j.jsx)(`div`, {
          className: `h-full min-h-0 overflow-y-auto bg-surface text-start`,
          children: (0, j.jsx)(`div`, {
            className: `mx-auto w-full max-w-(--thread-content-max-width) px-toolbar pt-20 pb-8`,
            children: (0, j.jsx)(D, {
              dil: x.code,
              appData: x.state,
              theme: l,
              tooltipComponent: O,
              errorFallback: L,
            }),
          }),
        })),
        (n[16] = x.code),
        (n[17] = x.state),
        (n[18] = L),
        (n[19] = l),
        (n[20] = e))
      : (e = n[20]),
      (R = e));
  }
  let z;
  return (
    n[21] !== R || n[22] !== s
      ? ((z = s == null ? R : s(R)), (n[21] = R), (n[22] = s), (n[23] = z))
      : (z = n[23]),
    z
  );
}
var A, j;
function M() {
  return (M = e(() => {
    ((A = h()),
      T(),
      g(),
      u(),
      o(),
      m(),
      r(),
      E(),
      s(),
      x(),
      w(),
      b(),
      n(),
      (j = l()));
  }))();
}
M();
export { k as PlanSummaryPreview };
//# sourceMappingURL=preview-feb5db4c78af.js.map
