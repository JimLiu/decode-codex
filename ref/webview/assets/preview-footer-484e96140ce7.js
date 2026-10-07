import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Alt as t,
  GJt as n,
  KJt as r,
  LE as i,
  Nin as a,
  Oin as o,
  QJt as s,
  RE as c,
  Rin as l,
  UPt as u,
  Y5t as d,
  YPt as f,
  ZJt as p,
  ajt as m,
  cjt as h,
  eln as g,
  f7t as _,
  i7t as v,
  jlt as y,
  m7t as b,
  n7t as x,
  sfn as S,
  y7t as C,
} from "./app-shared-122c56612a72.js";
import {
  Bet as w,
  DF as T,
  Get as E,
  Iet as D,
  Let as O,
  O4t as k,
  OF as A,
  Ret as j,
  Vet as M,
  Wet as N,
  mJ as P,
  pJ as F,
  v4t as I,
} from "./app-initial-69cd8dbddec5.js";
import { n as L, t as R } from "./preview-footer-controls-35e18d96b559.js";
function z(e) {
  let r = (0, B.c)(36),
    { conversationId: o, kind: c } = e,
    u = b(n),
    d = l(),
    p = x(),
    h = v(),
    g;
  r[0] !== p.hash ||
  r[1] !== p.pathname ||
  r[2] !== p.search ||
  r[3] !== h ||
  r[4] !== u
    ? ((g = () => {
        (O(u),
          h(
            { pathname: p.pathname, search: p.search, hash: p.hash },
            { replace: !0, state: null },
          ));
      }),
      (r[0] = p.hash),
      (r[1] = p.pathname),
      (r[2] = p.search),
      (r[3] = h),
      (r[4] = u),
      (r[5] = g))
    : (g = r[5]);
  let _ = g,
    y = C(w),
    S;
  r[6] !== o || r[7] !== y
    ? ((S = y?.find((e) => N(e.task) === `hosted:${o}`)),
      (r[6] = o),
      (r[7] = y),
      (r[8] = S))
    : (S = r[8]);
  let E = S,
    A;
  r[9] !== o || r[10] !== u
    ? ((A = () => {
        let e = u.get(M);
        return e != null && N(e) === `hosted:${o}` ? D(u, e) : void 0;
      }),
      (r[9] = o),
      (r[10] = u),
      (r[11] = A))
    : (A = r[11]);
  let j;
  r[12] !== o || r[13] !== c || r[14] !== u
    ? ((j = async () => {
        if (c === `cloud`) {
          (await m.safePost(`/wham/tasks/{task_id}/recover`, {
            parameters: { path: { task_id: o } },
          }),
            P(u, o, !1));
          return;
        }
        await k({ scope: u, conversationId: o });
      }),
      (r[12] = o),
      (r[13] = c),
      (r[14] = u),
      (r[15] = j))
    : (j = r[15]);
  let F;
  r[16] !== o || r[17] !== _ || r[18] !== c || r[19] !== u
    ? ((F = (e, n, r) => {
        r?.(`restored`);
        let s = u.get(f).info((0, V.jsx)(a, { ...T.unarchiveSuccessPlain }), {
          leading: (0, V.jsx)(i, { "aria-hidden": !1, asset: t }),
          primaryAction: {
            label: (0, V.jsx)(a, { ...T.viewNow }),
            onClick: () => {
              (s.close(), _());
            },
          },
          id: `unarchive-thread-${c}:${o}`,
        });
      }),
      (r[16] = o),
      (r[17] = _),
      (r[18] = c),
      (r[19] = u),
      (r[20] = F))
    : (F = r[20]);
  let I;
  r[21] !== d || r[22] !== u
    ? ((I = (e, t, n) => {
        (n?.(null),
          u.get(f).danger(d.formatMessage(T.unarchiveError), {
            errorAnalytics: {
              toastId: `previewFooter.onError.unarchiveError`,
            },
          }));
      }),
      (r[21] = d),
      (r[22] = u),
      (r[23] = I))
    : (I = r[23]);
  let L;
  r[24] !== A || r[25] !== j || r[26] !== F || r[27] !== I
    ? ((L = { onMutate: A, mutationFn: j, onSuccess: F, onError: I }),
      (r[24] = A),
      (r[25] = j),
      (r[26] = F),
      (r[27] = I),
      (r[28] = L))
    : (L = r[28]);
  let { mutate: z, isPending: H, isSuccess: U } = s(L),
    W = U || E?.status === `restored`,
    G = H || E?.status === `restoring`,
    K;
  r[29] === z ? (K = r[30]) : ((K = () => z()), (r[29] = z), (r[30] = K));
  let q;
  return (
    r[31] !== _ || r[32] !== K || r[33] !== W || r[34] !== G
      ? ((q = (0, V.jsx)(R, {
          restored: W,
          restoring: G,
          onUnarchive: K,
          onDone: _,
        })),
        (r[31] = _),
        (r[32] = K),
        (r[33] = W),
        (r[34] = G),
        (r[35] = q))
      : (q = r[35]),
    q
  );
}
var B, V;
function H() {
  return (H = e(() => {
    ((B = S()),
      y(),
      p(),
      _(),
      o(),
      d(),
      I(),
      c(),
      u(),
      F(),
      r(),
      A(),
      h(),
      L(),
      j(),
      E(),
      (V = g()));
  }))();
}
export { H as n, z as t };
//# sourceMappingURL=preview-footer-484e96140ce7.js.map
