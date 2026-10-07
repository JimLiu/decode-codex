import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  IE as n,
  Nin as r,
  Oin as i,
  QT as a,
  XT as o,
  eln as s,
  sfn as c,
} from "./app-shared-122c56612a72.js";
import {
  $ht as l,
  JI as u,
  JY as d,
  YI as f,
  YY as p,
  egt as m,
} from "./app-initial-69cd8dbddec5.js";
function h(e) {
  let n = (0, g.c)(30),
    {
      actions: i,
      branchName: a,
      onOpenReviewTab: s,
      diffStats: c,
      isDiffStatsLoading: f,
      worktreeCreated: p,
    } = e,
    m = p !== void 0 && p,
    h;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, _.jsx)(d.ItemLeading, { children: (0, _.jsx)(u, {}) })),
      (n[0] = h))
    : (h = n[0]);
  let v;
  n[1] !== a || n[2] !== s
    ? ((v =
        s == null
          ? a ||
            (0, _.jsx)(r, {
              id: `codex.localConversation.gitSummary.branchChangesLabel`,
              defaultMessage: `Changes`,
              description: `Label for the branch changes row`,
            })
          : (0, _.jsx)(r, {
              id: `codex.localConversation.gitSummary.reviewChanges`,
              defaultMessage: `Changes`,
              description: `Action in a checkout's summary row that opens its local changes in the Review panel`,
            })),
      (n[1] = a),
      (n[2] = s),
      (n[3] = v))
    : (v = n[3]);
  let y;
  n[4] === v
    ? (y = n[5])
    : ((y = (0, _.jsx)(d.ItemLabel, { children: v })), (n[4] = v), (n[5] = y));
  let b;
  n[6] === m
    ? (b = n[7])
    : ((b = m
        ? (0, _.jsx)(`span`, {
            className: `sr-only`,
            role: `status`,
            children: (0, _.jsx)(r, {
              id: `codex.localConversation.environmentSummary.worktreeReady`,
              defaultMessage: `Worktree ready`,
              description: `Screen reader confirmation in the summary panel when a managed worktree has finished creating and attaching`,
            }),
          })
        : null),
      (n[6] = m),
      (n[7] = b));
  let x = i == null ? `text` : `action-preview`,
    S = i == null ? `always` : `rest`,
    C;
  n[8] !== c || n[9] !== f
    ? ((C = f
        ? (0, _.jsx)(d.ItemMeta, {
            variant: `icon`,
            children: (0, _.jsx)(t, {}),
          })
        : c != null &&
          (0, _.jsx)(l, {
            linesAdded: c.additions,
            linesRemoved: c.deletions,
          })),
      (n[8] = c),
      (n[9] = f),
      (n[10] = C))
    : (C = n[10]);
  let w;
  n[11] !== x || n[12] !== S || n[13] !== C
    ? ((w = (0, _.jsx)(d.ItemMeta, { variant: x, visibility: S, children: C })),
      (n[11] = x),
      (n[12] = S),
      (n[13] = C),
      (n[14] = w))
    : (w = n[14]);
  let T;
  n[15] !== y || n[16] !== b || n[17] !== w
    ? ((T = (0, _.jsxs)(_.Fragment, { children: [h, y, b, w] })),
      (n[15] = y),
      (n[16] = b),
      (n[17] = w),
      (n[18] = T))
    : (T = n[18]);
  let E = T,
    D = s != null,
    O = s == null ? `muted` : `default`,
    k;
  n[19] !== a || n[20] !== E || n[21] !== s
    ? ((k =
        s == null
          ? E
          : (0, _.jsx)(o, {
              cloneCustomTrigger: !0,
              tooltipContent: a || null,
              children: (0, _.jsx)(d.ItemTrigger, { onClick: s, children: E }),
            })),
      (n[19] = a),
      (n[20] = E),
      (n[21] = s),
      (n[22] = k))
    : (k = n[22]);
  let A;
  n[23] === i
    ? (A = n[24])
    : ((A =
        i == null
          ? null
          : (0, _.jsx)(d.ItemActions, {
              align: `section-actions`,
              placement: `overlay`,
              visibility: `interaction`,
              children: i,
            })),
      (n[23] = i),
      (n[24] = A));
  let j;
  return (
    n[25] !== D || n[26] !== O || n[27] !== k || n[28] !== A
      ? ((j = (0, _.jsxs)(d.Item, {
          interactive: D,
          tone: O,
          children: [k, A],
        })),
        (n[25] = D),
        (n[26] = O),
        (n[27] = k),
        (n[28] = A),
        (n[29] = j))
      : (j = n[29]),
    j
  );
}
var g, _;
function v() {
  return (v = e(() => {
    ((g = c()), i(), n(), a(), m(), f(), p(), (_ = s()));
  }))();
}
export { v as n, h as t };
//# sourceMappingURL=git-summary-branch-changes-row-a401f7f4e2ea.js.map
