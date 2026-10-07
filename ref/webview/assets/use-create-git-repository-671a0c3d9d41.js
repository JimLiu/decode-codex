import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  COt as t,
  Cht as n,
  EOt as r,
  GJt as i,
  KJt as a,
  Oin as o,
  QJt as s,
  Rin as c,
  Sht as l,
  UPt as u,
  YPt as d,
  ZJt as f,
  _Yt as p,
  f7t as m,
  gYt as h,
  ght as g,
  l0t as _,
  m7t as v,
  sfn as y,
  vYt as b,
} from "./app-shared-122c56612a72.js";
function x(e) {
  let r = (0, S.c)(31),
    { cwd: a, hostConfig: o, onErrorMessage: l, showErrorToast: u } = e,
    f = u !== void 0 && u,
    m = v(i),
    h = p(),
    y = c(),
    b;
  r[0] === o ? (b = r[1]) : ((b = g(o)), (r[0] = o), (r[1] = b));
  let x = b,
    C = a ?? ``,
    w;
  r[2] !== x || r[3] !== C
    ? ((w = [`git`, `init-repo`, x, C]), (r[2] = x), (r[3] = C), (r[4] = w))
    : (w = r[4]);
  let T;
  r[5] !== a || r[6] !== o
    ? ((T = async () => {
        if (a == null) throw Error(`Missing git context`);
        await n(`git`).request({
          method: `git-init-repo`,
          params: { cwd: _(a), hostConfig: o, operationSource: `review_model` },
        });
      }),
      (r[5] = a),
      (r[6] = o),
      (r[7] = T))
    : (T = r[7]);
  let E;
  r[8] !== a || r[9] !== x || r[10] !== y || r[11] !== h || r[12] !== m
    ? ((E = async () => {
        m.get(d).success(
          y.formatMessage({
            id: `codex.review.noDiff.gitInit.success`,
            defaultMessage: `Git repository created`,
            description: `Toast shown after creating a git repository from the diff empty state`,
          }),
        );
        let e = [h.invalidateQueries({ queryKey: t(`git-origins`) })];
        (a != null &&
          e.push(h.invalidateQueries({ queryKey: [`git`, `metadata`, x, a] })),
          await Promise.all(e));
      }),
      (r[8] = a),
      (r[9] = x),
      (r[10] = y),
      (r[11] = h),
      (r[12] = m),
      (r[13] = E))
    : (E = r[13]);
  let D;
  r[14] !== y || r[15] !== l || r[16] !== m || r[17] !== f
    ? ((D = (e) => {
        let t = e instanceof Error ? e.message : String(e);
        (f &&
          m.get(d).danger(
            y.formatMessage(
              {
                id: `codex.review.noDiff.gitInit.error`,
                defaultMessage: `Git init failed: {message}`,
                description: `Error text shown when git initialization fails from the diff empty state`,
              },
              { message: t },
            ),
            {
              errorAnalytics: {
                toastId: `codex.review.noDiff.gitInit.error`,
              },
            },
          ),
          l?.(t));
      }),
      (r[14] = y),
      (r[15] = l),
      (r[16] = m),
      (r[17] = f),
      (r[18] = D))
    : (D = r[18]);
  let O;
  r[19] !== w || r[20] !== T || r[21] !== E || r[22] !== D
    ? ((O = { mutationKey: w, mutationFn: T, onSuccess: E, onError: D }),
      (r[19] = w),
      (r[20] = T),
      (r[21] = E),
      (r[22] = D),
      (r[23] = O))
    : (O = r[23]);
  let k = s(O),
    A;
  r[24] !== a || r[25] !== k
    ? ((A = async () => {
        if (!(a == null || k.isPending))
          try {
            await k.mutateAsync();
          } catch {
            return;
          }
      }),
      (r[24] = a),
      (r[25] = k),
      (r[26] = A))
    : (A = r[26]);
  let j = A,
    M = a != null,
    N;
  return (
    r[27] !== j || r[28] !== k.isPending || r[29] !== M
      ? ((N = {
          canCreateGitRepository: M,
          createGitRepository: j,
          isCreatingGitRepository: k.isPending,
        }),
        (r[27] = j),
        (r[28] = k.isPending),
        (r[29] = M),
        (r[30] = N))
      : (N = r[30]),
    N
  );
}
var S;
function C() {
  return (C = e(() => {
    ((S = y()), f(), h(), m(), b(), o(), u(), a(), r(), l());
  }))();
}
export { x as n, C as t };
//# sourceMappingURL=use-create-git-repository-671a0c3d9d41.js.map
