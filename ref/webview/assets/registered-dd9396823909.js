import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GC as n,
  Nin as r,
  Oin as i,
  UC as a,
  W7t as o,
  cfn as s,
  e9 as c,
  eln as l,
  f7t as u,
  fq as d,
  iN as f,
  sfn as p,
  tN as m,
  vtt as h,
  y7t as g,
} from "./app-shared-122c56612a72.js";
import {
  $ht as _,
  Ddt as v,
  Eft as y,
  Fj as b,
  Ij as x,
  Mdt as S,
  Odt as C,
  egt as w,
  iKt as T,
  kdt as E,
  qdt as D,
  rKt as O,
  wft as k,
} from "./app-initial-69cd8dbddec5.js";
function A(e) {
  let t = (0, P.c)(17),
    { source: n, files: i, omittedCount: o } = e,
    s = o === void 0 ? 0 : o,
    l;
  if (t[0] !== i || t[1] !== s) {
    if (((l = []), i != null)) {
      let e = s === 0 && i.every(N),
        n;
      t[3] !== i.length || t[4] !== s
        ? ((n =
            s > 0
              ? (0, L.jsx)(r, {
                  id: `tabThumbnail.review.loadedFiles`,
                  defaultMessage: `{count, plural, one {# loaded file} other {# loaded files}}`,
                  description: `Number of files in an incomplete cached Review summary`,
                  values: { count: i.length },
                })
              : (0, L.jsx)(r, {
                  id: `tabThumbnail.review.changedFiles`,
                  defaultMessage: `{count, plural, =0 {No changes} one {# changed file} other {# changed files}}`,
                  description: `Number of changed files in a complete cached Review summary`,
                  values: { count: i.length },
                })),
          (t[3] = i.length),
          (t[4] = s),
          (t[5] = n))
        : (n = t[5]);
      let o;
      t[6] !== i || t[7] !== e
        ? ((o =
            e &&
            i.length > 0 &&
            (0, L.jsx)(_, {
              linesAdded: (0, F.default)(i, M),
              linesRemoved: (0, F.default)(i, j),
            })),
          (t[6] = i),
          (t[7] = e),
          (t[8] = o))
        : (o = t[8]);
      let c;
      (t[9] !== n || t[10] !== o
        ? ((c = {
            kind: `block`,
            content: (0, L.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-between gap-2 text-xs text-codex-description`,
              children: [n, o],
            }),
          }),
          (t[9] = n),
          (t[10] = o),
          (t[11] = c))
        : (c = t[11]),
        l.push(c));
      for (let e of i.slice(0, 4))
        l.push({
          kind: `block`,
          content: (0, L.jsxs)(`div`, {
            className: `flex min-w-0 items-center gap-1.5 text-sm leading-5`,
            children: [
              (0, I.createElement)(a(e.path), {
                className: `icon-sm shrink-0 text-codex-description`,
              }),
              (0, L.jsx)(`span`, {
                className: `min-w-0 flex-1 truncate`,
                children: e.path,
              }),
              e.additions != null &&
                e.deletions != null &&
                (0, L.jsx)(_, {
                  linesAdded: e.additions,
                  linesRemoved: e.deletions,
                }),
            ],
          }),
        });
    }
    ((t[0] = i), (t[1] = s), (t[2] = l));
  } else l = t[2];
  let u;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, L.jsx)(c, {})), (t[12] = u))
    : (u = t[12]);
  let d = R[n],
    f;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, L.jsx)(r, {
        id: `tabThumbnail.review.title`,
        defaultMessage: `Changes`,
        description: `Title of a miniature preview of the Changes tab showing local diffs`,
      })),
      (t[13] = f))
    : (f = t[13]);
  let p;
  return (
    t[14] !== l || t[15] !== d
      ? ((p = (0, L.jsx)(b, { icon: u, subtitle: d, title: f, sections: l })),
        (t[14] = l),
        (t[15] = d),
        (t[16] = p))
      : (p = t[16]),
    p
  );
}
function j(e) {
  return e.deletions ?? 0;
}
function M(e) {
  return e.additions ?? 0;
}
function N(e) {
  return e.additions != null && e.deletions != null;
}
var P, F, I, L, R;
function z() {
  return (z = e(() => {
    ((P = p()),
      (F = t(d(), 1)),
      (I = s()),
      i(),
      x(),
      h(),
      w(),
      n(),
      (L = l()),
      (R = {
        branch: (0, L.jsx)(r, {
          id: `tabThumbnail.review.scope.branch`,
          defaultMessage: `Branch changes`,
          description: `Label for branch changes in a Review tab thumbnail`,
        }),
        cloud: (0, L.jsx)(r, {
          id: `tabThumbnail.review.scope.cloud`,
          defaultMessage: `Cloud changes`,
          description: `Label for cloud task changes in a Review tab thumbnail`,
        }),
        commit: (0, L.jsx)(r, {
          id: `tabThumbnail.review.scope.commit`,
          defaultMessage: `Commit changes`,
          description: `Label for the selected commit's changes in a Review tab thumbnail`,
        }),
        "last-turn": (0, L.jsx)(r, {
          id: `tabThumbnail.review.scope.lastTurn`,
          defaultMessage: `Last turn`,
          description: `Label for the most recent assistant turn's changes in a Review tab thumbnail`,
        }),
        staged: (0, L.jsx)(r, {
          id: `tabThumbnail.review.scope.staged`,
          defaultMessage: `Staged changes`,
          description: `Label for staged changes in a Review tab thumbnail`,
        }),
        uncommitted: (0, L.jsx)(r, {
          id: `tabThumbnail.review.scope.uncommitted`,
          defaultMessage: `Uncommitted changes`,
          description: `Label for all uncommitted changes in a Review tab thumbnail`,
        }),
        unstaged: (0, L.jsx)(r, {
          id: `tabThumbnail.review.scope.unstaged`,
          defaultMessage: `Unstaged changes`,
          description: `Label for unstaged changes in a Review tab thumbnail`,
        }),
      }));
  }))();
}
function B() {
  let e = (0, V.c)(2),
    t = g(U),
    n;
  return (
    e[0] === t
      ? (n = e[1])
      : ((n = (0, H.jsx)(A, { ...t })), (e[0] = t), (e[1] = n)),
    n
  );
}
var V, H, U;
function W() {
  return (W = e(() => {
    ((V = p()),
      u(),
      T(),
      z(),
      k(),
      f(),
      v(),
      (H = l()),
      (U = o(O, ({ scope: e }) => {
        let t = e.get(S) === `cloud` ? `cloud` : e.get(y);
        if (t === `last-turn` || t === `cloud`) {
          let n = e.get(E).diff;
          if (n == null || n.length === 0) return { source: t, files: void 0 };
          let r = e.get(C);
          return {
            source: t,
            files: n.map((e) => ({
              path: m({ cwd: r, path: e.metadata.name }),
              additions: e.additions,
              deletions: e.deletions,
            })),
          };
        }
        let n = e.get(D).data;
        return n?.type === `success`
          ? {
              source: t,
              files: n.files,
              omittedCount: n.untrackedFilesOmitted?.count ?? 0,
            }
          : { source: t, files: void 0 };
      })));
  }))();
}
W();
export { B as RegisteredReviewThumbnail };
//# sourceMappingURL=registered-dd9396823909.js.map
