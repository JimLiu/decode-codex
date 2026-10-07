import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as n,
  IE as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  Rin as c,
  _7t as l,
  cC as u,
  eln as d,
  f7t as f,
  fq as p,
  pC as m,
  sfn as h,
} from "./app-shared-122c56612a72.js";
import { Mqt as g, jqt as _ } from "./app-initial-69cd8dbddec5.js";
import {
  i as v,
  n as y,
  r as b,
} from "./pull-request-revision-queries-9731f46e9594.js";
import {
  i as x,
  u as S,
} from "./pull-request-code-review-navigation-ff70a8a1db12.js";
import { n as C, t as w } from "./pull-request-code-review-493cc3694b88.js";
import {
  a as T,
  i as E,
  o as D,
  t as O,
} from "./revision-review-unavailable-message-38adfb09dc4d.js";
function k(e) {
  let t = (0, j.c)(38),
    { request: n, snapshot: r, commitSha: i, onSelect: o } = e,
    s = l(S, n),
    c;
  t[0] !== r.headRevision || t[1] !== r.mergeBaseRevision
    ? ((c = {
        baseRevision: r.mergeBaseRevision,
        headRevision: r.headRevision,
      }),
      (t[0] = r.headRevision),
      (t[1] = r.mergeBaseRevision),
      (t[2] = c))
    : (c = t[2]);
  let d;
  t[3] !== n || t[4] !== c
    ? ((d = { ...n, comparison: c }), (t[3] = n), (t[4] = c), (t[5] = d))
    : (d = t[5]);
  let f = l(S, d),
    p;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, N.jsx)(a, {
        id: `pullRequestRevision.allChanges`,
        defaultMessage: `All PR changes`,
        description: `Review all changes in the selected pull request`,
      })),
      (t[6] = p))
    : (p = t[6]);
  let m = p,
    h;
  t[7] === s ? (h = t[8]) : ((h = A(s)), (t[7] = s), (t[8] = h));
  let g;
  t[9] === i
    ? (g = t[10])
    : ((g =
        i == null
          ? m
          : (0, N.jsx)(a, {
              id: `codex.review.source.local.selectedCommit`,
              defaultMessage: `Commit`,
              description: `Source button label when the Codex review shows one selected commit`,
            })),
      (t[9] = i),
      (t[10] = g));
  let _ = i == null ? `true` : void 0,
    v;
  t[11] === o ? (v = t[12]) : ((v = () => o(null)), (t[11] = o), (t[12] = v));
  let y;
  t[13] === f ? (y = t[14]) : ((y = A(f)), (t[13] = f), (t[14] = y));
  let b = i == null,
    x;
  t[15] !== y || t[16] !== b
    ? ((x = (0, N.jsx)(T, {
        diffStats: y,
        isSelected: b,
        label: m,
        showDiffStats: !0,
      })),
      (t[15] = y),
      (t[16] = b),
      (t[17] = x))
    : (x = t[17]);
  let C;
  t[18] !== x || t[19] !== _ || t[20] !== v
    ? ((C = (0, N.jsx)(u.Item, {
        "aria-current": _,
        onSelect: v,
        children: x,
      })),
      (t[18] = x),
      (t[19] = _),
      (t[20] = v),
      (t[21] = C))
    : (C = t[21]);
  let w;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, N.jsx)(u.Separator, {})), (t[22] = w))
    : (w = t[22]);
  let D;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, N.jsx)(T, {
        diffStats: null,
        isSelected: !1,
        label: (0, N.jsx)(a, {
          id: `codex.review.source.local.commits`,
          defaultMessage: `Commits`,
          description: `Dropdown submenu label in the Codex review header for choosing a commit to review. Keep it short for a compact menu item.`,
        }),
        showDiffStats: !1,
      })),
      (t[23] = D))
    : (D = t[23]);
  let O;
  if (t[24] !== i || t[25] !== o || t[26] !== r.commits) {
    let e;
    (t[28] !== i || t[29] !== o
      ? ((e = (e) => {
          let t = `${e.sha.slice(0, 7)} ${e.title}`;
          return (0, N.jsx)(
            u.Item,
            {
              "aria-current": e.sha === i ? `true` : void 0,
              disabled: e.parentSha == null,
              onSelect: () => o(e.sha),
              tooltipText: e.title,
              tooltipOpenWhen: `trigger-overflows`,
              children: (0, N.jsx)(T, {
                diffStats: null,
                isSelected: e.sha === i,
                label: t,
                showDiffStats: !1,
              }),
            },
            e.sha,
          );
        }),
        (t[28] = i),
        (t[29] = o),
        (t[30] = e))
      : (e = t[30]),
      (O = r.commits.map(e)),
      (t[24] = i),
      (t[25] = o),
      (t[26] = r.commits),
      (t[27] = O));
  } else O = t[27];
  let k;
  t[31] === O
    ? (k = t[32])
    : ((k = (0, N.jsx)(u.FlyoutSubmenuItem, {
        label: D,
        children: (0, N.jsx)(`div`, {
          className: `max-h-80 overflow-y-auto`,
          children: O,
        }),
      })),
      (t[31] = O),
      (t[32] = k));
  let M;
  return (
    t[33] !== C || t[34] !== k || t[35] !== h || t[36] !== g
      ? ((M = (0, N.jsxs)(E, { diffStats: h, label: g, children: [C, w, k] })),
        (t[33] = C),
        (t[34] = k),
        (t[35] = h),
        (t[36] = g),
        (t[37] = M))
      : (M = t[37]),
    M
  );
}
function A(e) {
  return e == null
    ? null
    : {
        additions: (0, M.default)(e, (e) => e.additions),
        deletions: (0, M.default)(e, (e) => e.deletions),
      };
}
var j, M, N;
function P() {
  return (P = e(() => {
    ((j = h()), (M = t(p(), 1)), f(), o(), m(), D(), x(), (N = d()));
  }))();
}
var F, I, L;
function R() {
  return (R = e(() => {
    ((F = h()),
      f(),
      o(),
      s(),
      g(),
      r(),
      C(),
      y(),
      P(),
      (I = d()),
      (L = function (e) {
        let t = (0, F.c)(48),
          { request: r, renderSlots: o, tabState: s, setTabState: u } = e,
          d = l(v, r),
          { data: f, error: p, isFetching: m, refetch: h } = l(b, r),
          g = s.snapshot ?? (f?.status === `success` ? f.snapshot : null),
          y = c(),
          x;
        t[0] !== h || t[1] !== u || t[2] !== g || t[3] !== s.commitSha
          ? ((x = async () => {
              g != null && u({ snapshot: g, commitSha: s.commitSha });
              let e = await h();
              e.data?.status === `success` &&
                u({ snapshot: e.data.snapshot, commitSha: null });
            }),
            (t[0] = h),
            (t[1] = u),
            (t[2] = g),
            (t[3] = s.commitSha),
            (t[4] = x))
          : (x = t[4]);
        let S = x;
        if (g == null || d !== `available`) {
          let e;
          t[5] !== d ||
          t[6] !== f ||
          t[7] !== p?.message ||
          t[8] !== y ||
          t[9] !== m ||
          t[10] !== S
            ? ((e =
                m || d === `loading`
                  ? (0, I.jsx)(`div`, {
                      className: `flex h-full items-center justify-center`,
                      role: `status`,
                      children: (0, I.jsx)(n, {}),
                    })
                  : (0, I.jsx)(_, {
                      className: `h-full`,
                      title: y.formatMessage({
                        id: `pullRequestDetail.code.unavailable`,
                        defaultMessage: `Changes unavailable`,
                        description: `Error title for an unavailable pull request diff`,
                      }),
                      description:
                        O(y, d) ??
                        (f?.status === `error` ? f.error : p?.message),
                      actions:
                        d === `available`
                          ? (0, I.jsx)(i, {
                              color: `secondary`,
                              onClick: () => void S(),
                              children: (0, I.jsx)(a, {
                                id: `pullRequestDetail.code.retry`,
                                defaultMessage: `Try again`,
                                description: `Action to retry loading a pull request diff`,
                              }),
                            })
                          : void 0,
                    })),
              (t[5] = d),
              (t[6] = f),
              (t[7] = p?.message),
              (t[8] = y),
              (t[9] = m),
              (t[10] = S),
              (t[11] = e))
            : (e = t[11]);
          let r = e,
            s;
          return (
            t[12] !== r || t[13] !== o
              ? ((s = o({ headerRows: [], content: r })),
                (t[12] = r),
                (t[13] = o),
                (t[14] = s))
              : (s = t[14]),
            s
          );
        }
        let C;
        if (t[15] !== g.commits || t[16] !== s.commitSha) {
          let e;
          (t[18] === s.commitSha
            ? (e = t[19])
            : ((e = (e) => e.sha === s.commitSha),
              (t[18] = s.commitSha),
              (t[19] = e)),
            (C = g.commits.find(e)),
            (t[15] = g.commits),
            (t[16] = s.commitSha),
            (t[17] = C));
        } else C = t[17];
        let T = C,
          E = T?.parentSha ?? g.mergeBaseRevision,
          D = T?.sha ?? g.headRevision,
          A;
        t[20] !== E || t[21] !== D
          ? ((A = { baseRevision: E, headRevision: D }),
            (t[20] = E),
            (t[21] = D),
            (t[22] = A))
          : (A = t[22]);
        let j;
        t[23] !== r || t[24] !== A
          ? ((j = { ...r, comparison: A }),
            (t[23] = r),
            (t[24] = A),
            (t[25] = j))
          : (j = t[25]);
        let M = j,
          N = `${M.comparison.baseRevision}:${M.comparison.headRevision}`,
          P;
        t[26] === S
          ? (P = t[27])
          : ((P = () => void S()), (t[26] = S), (t[27] = P));
        let L = T?.sha ?? null,
          R;
        t[28] !== u || t[29] !== g
          ? ((R = (e) => u({ snapshot: g, commitSha: e })),
            (t[28] = u),
            (t[29] = g),
            (t[30] = R))
          : (R = t[30]);
        let z;
        t[31] !== M || t[32] !== g || t[33] !== R || t[34] !== L
          ? ((z = (0, I.jsx)(k, {
              request: M,
              snapshot: g,
              commitSha: L,
              onSelect: R,
            })),
            (t[31] = M),
            (t[32] = g),
            (t[33] = R),
            (t[34] = L),
            (t[35] = z))
          : (z = t[35]);
        let B;
        t[36] === f
          ? (B = t[37])
          : ((B =
              f?.status === `error`
                ? (0, I.jsx)(`span`, { role: `alert`, children: f.error })
                : null),
            (t[36] = f),
            (t[37] = B));
        let V;
        t[38] !== z || t[39] !== B
          ? ((V = (0, I.jsxs)(`div`, {
              className: `flex min-w-0 items-center gap-2`,
              children: [z, B],
            })),
            (t[38] = z),
            (t[39] = B),
            (t[40] = V))
          : (V = t[40]);
        let H;
        return (
          t[41] !== m ||
          t[42] !== o ||
          t[43] !== M ||
          t[44] !== V ||
          t[45] !== N ||
          t[46] !== P
            ? ((H = (0, I.jsx)(
                w,
                {
                  request: M,
                  renderSlots: o,
                  baseBranch: null,
                  headBranch: null,
                  headRevision: M.comparison.headRevision,
                  onRefresh: P,
                  isRefreshing: m,
                  sourceControl: V,
                },
                N,
              )),
              (t[41] = m),
              (t[42] = o),
              (t[43] = M),
              (t[44] = V),
              (t[45] = N),
              (t[46] = P),
              (t[47] = H))
            : (H = t[47]),
          H
        );
      }));
  }))();
}
R();
export { L as PullRequestRevisionTab };
//# sourceMappingURL=pull-request-revision-tab-ab5ad96be2fc.js.map
