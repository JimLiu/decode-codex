import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CE as t,
  FE as n,
  IE as r,
  NC as i,
  Nin as a,
  Oin as o,
  PC as s,
  QT as c,
  Rin as l,
  Ry as u,
  SE as d,
  Uw as f,
  Vw as p,
  XT as m,
  cfn as h,
  eln as g,
  sfn as _,
  zy as v,
} from "./app-shared-122c56612a72.js";
import {
  $ht as y,
  HK as b,
  VK as x,
  dN as S,
  egt as C,
  fN as w,
  n$ as T,
  r$ as E,
} from "./app-initial-69cd8dbddec5.js";
import {
  $ as ee,
  n as D,
  t as te,
  tt as ne,
} from "./git-action-new-branch-field-8a28eae34c56.js";
import { n as O, t as re } from "./pull-request-5893d6f403d5.js";
var k, A;
function j() {
  return (j = e(() => {
    (h(),
      (k = g()),
      (A = (e) =>
        (0, k.jsx)(`svg`, {
          width: 21,
          height: 21,
          viewBox: `0 0 21 21`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, k.jsx)(`path`, {
            d: `M6.12695 15.4998C6.12695 14.8315 5.58526 14.2898 4.91699 14.2898C4.24873 14.2898 3.70703 14.8315 3.70703 15.4998C3.70703 16.168 4.24873 16.7097 4.91699 16.7097C5.58526 16.7097 6.12695 16.168 6.12695 15.4998ZM16.96 5.49976C16.96 4.83149 16.4183 4.28979 15.75 4.28979C15.0819 4.28997 14.54 4.8316 14.54 5.49976C14.54 6.16791 15.0819 6.70954 15.75 6.70972C16.4183 6.70972 16.96 6.16802 16.96 5.49976ZM7.45703 15.4998C7.45703 16.9026 6.3198 18.0398 4.91699 18.0398C3.51419 18.0398 2.37695 16.9026 2.37695 15.4998C2.37695 14.3273 3.17207 13.3431 4.25195 13.0505V7.16675C4.25195 5.879 5.29624 4.83472 6.58398 4.83472H8.72754L8.19629 4.30347L8.11133 4.19897C7.94107 3.94099 7.96939 3.59025 8.19629 3.36304C8.42365 3.13568 8.77504 3.10735 9.0332 3.27808L9.1377 3.36304L10.8037 5.02905C11.0634 5.28875 11.0634 5.71076 10.8037 5.97046L9.1377 7.63647L9.0332 7.72144C8.77504 7.89216 8.42365 7.86383 8.19629 7.63647C7.93697 7.3768 7.93686 6.95565 8.19629 6.69604L8.72754 6.16479H6.58398C6.03078 6.16479 5.58203 6.61354 5.58203 7.16675V13.0505C6.66191 13.3431 7.45703 14.3273 7.45703 15.4998ZM18.29 5.49976C18.29 6.67221 17.4949 7.6555 16.415 7.948V13.8328C16.415 15.1204 15.3716 16.1646 14.084 16.1648H11.9395L12.4707 16.696L12.5557 16.8005C12.7261 17.0586 12.6978 17.4092 12.4707 17.6365C12.2435 17.8637 11.8929 17.8918 11.6348 17.7214L11.5303 17.6365L9.86328 15.9705C9.73857 15.8457 9.66895 15.6761 9.66895 15.4998C9.66895 15.3234 9.73857 15.1538 9.86328 15.0291L11.5303 13.363C11.79 13.1033 12.211 13.1033 12.4707 13.363C12.7302 13.6227 12.7303 14.0438 12.4707 14.3035L11.9395 14.8347H14.084C14.637 14.8345 15.085 14.3859 15.085 13.8328V7.948C14.0054 7.65529 13.21 6.67199 13.21 5.49976C13.21 4.09706 14.3473 2.95989 15.75 2.95972C17.1528 2.95972 18.29 4.09695 18.29 5.49976Z`,
          }),
        })));
  }))();
}
function M(e) {
  let t = (0, P.c)(51),
    {
      defaultToDraft: n,
      isGitLab: r,
      repositoryName: i,
      baseBranch: o,
      headBranch: s,
      branchSummary: c,
      title: d,
      description: f,
      existingPullRequestUrl: p,
      hasOpenPr: m,
      includeLocalChanges: h,
      blockedStep: g,
      newBranch: _,
      isWorkflowPending: v,
      onTitleChange: b,
      onDescriptionChange: C,
      onIncludeLocalChangesChange: w,
      onCreate: E,
      onOpenPullRequest: D,
    } = e,
    ne = n !== void 0 && n,
    O = r !== void 0 && r,
    k = v !== void 0 && v,
    j = l(),
    M;
  t[0] !== g || t[1] !== _?.isSelectionBlocked
    ? ((M =
        _?.isSelectionBlocked === !0 || g == null
          ? void 0
          : (0, F.jsx)(ee, { blockedStep: g })),
      (t[0] = g),
      (t[1] = _?.isSelectionBlocked),
      (t[2] = M))
    : (M = t[2]);
  let I = M,
    L = m && p == null,
    R = L || k,
    z = _ != null,
    B = !m && !R && _?.isSelectionBlocked !== !0 && g == null,
    V;
  t[3] !== j || t[4] !== O
    ? ((V = O
        ? j.formatMessage({
            id: `localConversationPage.createPrModal.gitLabTitle`,
            defaultMessage: `Create merge request`,
            description: `Title for the GitLab merge request creation dialog`,
          })
        : j.formatMessage({
            id: `localConversationPage.createPrModal.title`,
            defaultMessage: `Create PR`,
            description: `Title for the create pull request modal`,
          })),
      (t[3] = j),
      (t[4] = O),
      (t[5] = V))
    : (V = t[5]);
  let H = V,
    U = `create-pr`;
  m ? (U = `open-pr`) : ne && (U = `create-draft-pr`);
  let W;
  t[6] === i
    ? (W = t[7])
    : ((W =
        i == null
          ? null
          : (0, F.jsxs)(F.Fragment, {
              children: [
                (0, F.jsx)(`span`, {
                  className: `max-w-[30%] min-w-0 shrink-0 truncate`,
                  children: i,
                }),
                (0, F.jsx)(`span`, {
                  "aria-hidden": !0,
                  className: `shrink-0`,
                  children: (0, F.jsx)(a, {
                    id: `localConversationPage.gitActions.repositoryBranchSeparator`,
                    defaultMessage: `·`,
                    description: `Separator between the repository name and branch in a Git action dialog`,
                  }),
                }),
              ],
            })),
      (t[6] = i),
      (t[7] = W));
  let G;
  t[8] !== z || t[9] !== s
    ? ((G = z
        ? (0, F.jsx)(a, {
            id: `localConversationPage.createPrModal.newBranch`,
            defaultMessage: `New branch`,
            description: `Label for a new head branch in the create PR modal`,
          })
        : (s ??
          (0, F.jsx)(a, {
            id: `localConversationPage.createPrModal.missingHeadBranch`,
            defaultMessage: `-`,
            description: `Fallback label shown when the create PR modal does not have a head branch`,
          }))),
      (t[8] = z),
      (t[9] = s),
      (t[10] = G))
    : (G = t[10]);
  let K;
  t[11] === G
    ? (K = t[12])
    : ((K = (0, F.jsx)(`span`, { className: `min-w-0 truncate`, children: G })),
      (t[11] = G),
      (t[12] = K));
  let q;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, F.jsx)(`span`, {
        "aria-hidden": !0,
        className: `shrink-0`,
        children: (0, F.jsx)(a, {
          id: `localConversationPage.createPrModal.branchArrow`,
          defaultMessage: `→`,
          description: `Arrow separator shown between head and base branches in the create PR modal`,
        }),
      })),
      (t[13] = q))
    : (q = t[13]);
  let J;
  t[14] === o
    ? (J = t[15])
    : ((J =
        o ??
        (0, F.jsx)(a, {
          id: `localConversationPage.createPrModal.missingBaseBranch`,
          defaultMessage: `-`,
          description: `Fallback label shown when the create PR modal does not have a base branch`,
        })),
      (t[14] = o),
      (t[15] = J));
  let Y;
  t[16] === J
    ? (Y = t[17])
    : ((Y = (0, F.jsx)(`span`, {
        className: `max-w-[30%] min-w-0 shrink-0 truncate`,
        children: J,
      })),
      (t[16] = J),
      (t[17] = Y));
  let X;
  t[18] !== Y || t[19] !== W || t[20] !== K
    ? ((X = (0, F.jsx)(`div`, {
        className: `flex h-9 items-center justify-between gap-3 px-3`,
        children: (0, F.jsx)(`span`, {
          className: `flex min-w-0 flex-1 items-center justify-between gap-2 text-codex-description`,
          children: (0, F.jsxs)(`span`, {
            className: `flex min-w-0 flex-1 items-center gap-1 whitespace-nowrap`,
            children: [W, K, q, Y],
          }),
        }),
      })),
      (t[18] = Y),
      (t[19] = W),
      (t[20] = K),
      (t[21] = X))
    : (X = t[21]);
  let Z;
  t[22] !== c ||
  t[23] !== z ||
  t[24] !== f ||
  t[25] !== m ||
  t[26] !== h ||
  t[27] !== j ||
  t[28] !== R ||
  t[29] !== _ ||
  t[30] !== C ||
  t[31] !== w ||
  t[32] !== b ||
  t[33] !== d
    ? ((Z = m
        ? (0, F.jsx)(`div`, {
            className: `min-h-32 px-3 py-2 text-codex-description`,
            children: (0, F.jsx)(a, {
              id: `localConversationPage.createPrModal.viewDescription`,
              defaultMessage: `A pull request already exists for this branch`,
              description: `Description shown when a pull request already exists`,
            }),
          })
        : (0, F.jsxs)(`div`, {
            className: `flex min-h-32 flex-col gap-2 text-codex-description`,
            children: [
              _ == null
                ? null
                : (0, F.jsx)(te, {
                    branchAlreadyExists: _.branchAlreadyExists,
                    disabled: R,
                    placeholder: _.placeholder,
                    value: _.value,
                    onChange: _.onChange,
                  }),
              (0, F.jsx)(`input`, {
                autoFocus: !z,
                id: `create-pr-title`,
                className: `w-full bg-transparent px-3 pt-2 font-semibold text-default outline-none placeholder:text-codex-description`,
                "aria-label": j.formatMessage({
                  id: `localConversationPage.createPrModal.titleField`,
                  defaultMessage: `Title`,
                  description: `Label for create PR title input`,
                }),
                placeholder: j.formatMessage({
                  id: `localConversationPage.createPrModal.titlePlaceholder`,
                  defaultMessage: `Title`,
                  description: `Placeholder for create PR title input`,
                }),
                value: d,
                disabled: R,
                onChange: (e) => {
                  b(e.target.value);
                },
              }),
              (0, F.jsx)(`textarea`, {
                id: `create-pr-message`,
                rows: 3,
                className: `min-h-0 w-full flex-1 resize-none bg-transparent px-3 pb-2 text-default outline-none placeholder:text-codex-description`,
                "aria-label": j.formatMessage({
                  id: `localConversationPage.createPrModal.message`,
                  defaultMessage: `Message`,
                  description: `Accessible label for the pull request description/body textarea in the create-PR dialog`,
                }),
                placeholder: j.formatMessage({
                  id: `localConversationPage.createPrModal.messagePlaceholder`,
                  defaultMessage: `Description (leave empty to generate)`,
                  description: `Placeholder for the pull request description/body textarea in the create-PR dialog`,
                }),
                value: f,
                disabled: R,
                onKeyDown: ie,
                onChange: (e) => {
                  C(e.target.value);
                },
              }),
              (0, F.jsxs)(`div`, {
                className: `relative flex items-center gap-2 px-3 pt-2 pb-3`,
                children: [
                  (0, F.jsx)(u, {
                    id: `create-pr-include-local-changes`,
                    checked: h,
                    disabled: R,
                    onCheckedChange: w,
                  }),
                  (0, F.jsx)(`label`, {
                    htmlFor: `create-pr-include-local-changes`,
                    className: `min-w-0 truncate text-default`,
                    children: (0, F.jsx)(a, {
                      id: `localConversationPage.createPrModal.includeLocalChanges`,
                      defaultMessage: `Commit and push local changes`,
                      description: `Label for toggling inclusion of local changes when creating a pull request`,
                    }),
                  }),
                  c == null
                    ? null
                    : (0, F.jsx)(`span`, {
                        className: `ms-auto shrink-0`,
                        children: (0, F.jsx)(y, {
                          variant: `color`,
                          linesAdded: c.totalAdditions,
                          linesRemoved: c.totalDeletions,
                        }),
                      }),
                ],
              }),
            ],
          })),
      (t[22] = c),
      (t[23] = z),
      (t[24] = f),
      (t[25] = m),
      (t[26] = h),
      (t[27] = j),
      (t[28] = R),
      (t[29] = _),
      (t[30] = C),
      (t[31] = w),
      (t[32] = b),
      (t[33] = d),
      (t[34] = Z))
    : (Z = t[34]);
  let Q;
  t[35] !== I ||
  t[36] !== B ||
  t[37] !== p ||
  t[38] !== m ||
  t[39] !== O ||
  t[40] !== L ||
  t[41] !== k ||
  t[42] !== E ||
  t[43] !== D
    ? ((Q = (0, F.jsx)(`div`, {
        className: `border-t border-default py-1`,
        children: (0, F.jsx)(T.List, {
          children: (0, F.jsx)(`div`, {
            className: `flex flex-col gap-1`,
            children: m
              ? (0, F.jsx)(N, {
                  Icon: A,
                  disabled: p == null,
                  loading: L,
                  value: `open-pr`,
                  onModifiedClick: D,
                  onSelect: D,
                  children: (0, F.jsx)(a, {
                    id: `localConversationPage.createPrModal.open`,
                    defaultMessage: `Open PR in browser`,
                    description: `Button label to open an existing pull request`,
                  }),
                })
              : (0, F.jsxs)(F.Fragment, {
                  children: [
                    (0, F.jsx)(N, {
                      Icon: x,
                      disabled: !B,
                      loading: k,
                      tooltipContent: I,
                      value: `create-draft-pr`,
                      onSelect: () => {
                        E(!0);
                      },
                      children: O
                        ? (0, F.jsx)(a, {
                            id: `localConversationPage.createPrModal.createDraftMergeRequest`,
                            defaultMessage: `Create draft merge request`,
                            description: `Action label to create a draft GitLab merge request`,
                          })
                        : (0, F.jsx)(a, {
                            id: `localConversationPage.createPrModal.createDraft`,
                            defaultMessage: `Create draft PR`,
                            description: `Action label to create a draft pull request`,
                          }),
                    }),
                    (0, F.jsx)(N, {
                      Icon: re,
                      disabled: !B,
                      loading: k,
                      tooltipContent: I,
                      value: `create-pr`,
                      onSelect: () => {
                        E(!1);
                      },
                      children: O
                        ? (0, F.jsx)(a, {
                            id: `localConversationPage.createPrModal.createMergeRequest`,
                            defaultMessage: `Create merge request`,
                            description: `Action label to create a GitLab merge request`,
                          })
                        : (0, F.jsx)(a, {
                            id: `localConversationPage.createPrModal.confirm`,
                            defaultMessage: `Create PR`,
                            description: `Button label to create a pull request`,
                          }),
                    }),
                    (0, F.jsx)(N, {
                      Icon: S,
                      disabled: !B,
                      loading: k,
                      tooltipContent: I,
                      value: `open-pr-in-browser`,
                      onSelect: () => {
                        E(!1, !0);
                      },
                      children: O
                        ? (0, F.jsx)(a, {
                            id: `localConversationPage.createPrModal.openGitLabInBrowser`,
                            defaultMessage: `Open merge request in browser`,
                            description: `Open a prefilled GitLab merge request form in the browser`,
                          })
                        : (0, F.jsx)(a, {
                            id: `localConversationPage.createPrModal.openInBrowser`,
                            defaultMessage: `Open PR in browser`,
                            description: `Action label to create a pull request in the browser`,
                          }),
                    }),
                  ],
                }),
          }),
        }),
      })),
      (t[35] = I),
      (t[36] = B),
      (t[37] = p),
      (t[38] = m),
      (t[39] = O),
      (t[40] = L),
      (t[41] = k),
      (t[42] = E),
      (t[43] = D),
      (t[44] = Q))
    : (Q = t[44]);
  let $;
  return (
    t[45] !== U || t[46] !== H || t[47] !== X || t[48] !== Z || t[49] !== Q
      ? (($ = (0, F.jsx)(`div`, {
          className: `command-menu-dialog contents`,
          children: (0, F.jsxs)(T, {
            defaultValue: U,
            "data-codex-shortcut-capture": !0,
            className: `w-[420px] max-w-[92vw]`,
            label: H,
            shouldFilter: !1,
            loop: !0,
            children: [X, Z, Q],
          }),
        })),
        (t[45] = U),
        (t[46] = H),
        (t[47] = X),
        (t[48] = Z),
        (t[49] = Q),
        (t[50] = $))
      : ($ = t[50]),
    $
  );
}
function ie(e) {
  e.key === `Enter` && !e.metaKey && !e.ctrlKey && e.stopPropagation();
}
function N(e) {
  let t = (0, P.c)(22),
    {
      children: r,
      Icon: a,
      disabled: o,
      loading: s,
      tooltipContent: c,
      value: l,
      onModifiedClick: u,
      onSelect: p,
    } = e,
    h;
  t[0] === u
    ? (h = t[1])
    : ((h = (e) => {
        u != null && f(e) && (e.preventDefault(), e.stopPropagation(), u(e));
      }),
      (t[0] = u),
      (t[1] = h));
  let g;
  t[2] !== a || t[3] !== s
    ? ((g = s
        ? (0, F.jsx)(n, { className: `icon-xs shrink-0` })
        : (0, F.jsx)(a, { className: `icon-xs shrink-0` })),
      (t[2] = a),
      (t[3] = s),
      (t[4] = g))
    : (g = t[4]);
  let _;
  t[5] === r
    ? (_ = t[6])
    : ((_ = (0, F.jsx)(`span`, { className: `truncate`, children: r })),
      (t[5] = r),
      (t[6] = _));
  let v;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, F.jsx)(`span`, {
        className: `invisible ms-auto flex shrink-0 items-center opacity-80 group-aria-[selected=true]:visible group-data-[selected=true]:visible`,
        children: (0, F.jsx)(d, {
          keysLabel: i(`CmdOrCtrl+Enter`),
          variant: `button`,
        }),
      })),
      (t[7] = v))
    : (v = t[7]);
  let y;
  t[8] !== g || t[9] !== _
    ? ((y = (0, F.jsxs)(`span`, {
        className: `flex w-full min-w-0 items-center gap-2`,
        children: [g, _, v],
      })),
      (t[8] = g),
      (t[9] = _),
      (t[10] = y))
    : (y = t[10]);
  let b;
  t[11] !== o || t[12] !== p || t[13] !== h || t[14] !== y || t[15] !== l
    ? ((b = (0, F.jsx)(T.Item, {
        className: `group`,
        disabled: o,
        value: l,
        onClickCapture: h,
        onSelect: p,
        children: y,
      })),
      (t[11] = o),
      (t[12] = p),
      (t[13] = h),
      (t[14] = y),
      (t[15] = l),
      (t[16] = b))
    : (b = t[16]);
  let x = b;
  if (!o || c == null) return x;
  let S;
  t[17] === x
    ? (S = t[18])
    : ((S = (0, F.jsx)(`div`, { children: x })), (t[17] = x), (t[18] = S));
  let C;
  return (
    t[19] !== S || t[20] !== c
      ? ((C = (0, F.jsx)(m, { tooltipContent: c, children: S })),
        (t[19] = S),
        (t[20] = c),
        (t[21] = C))
      : (C = t[21]),
    C
  );
}
var P, F;
function I() {
  return (I = e(() => {
    ((P = _()),
      E(),
      o(),
      v(),
      t(),
      r(),
      c(),
      C(),
      w(),
      j(),
      b(),
      O(),
      s(),
      p(),
      ne(),
      D(),
      (F = g()));
  }))();
}
export { I as n, M as t };
//# sourceMappingURL=create-pull-request-modal-content-e85dd625b31f.js.map
