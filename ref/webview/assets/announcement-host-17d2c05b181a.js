import { n as e, r as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Dt as n,
  $Mt as r,
  $Rt as i,
  $S as a,
  Bvt as o,
  FG as s,
  GDt as c,
  GJt as l,
  GS as u,
  Got as d,
  Gvt as f,
  HMt as p,
  Hz as m,
  Ist as h,
  Iy as g,
  JDt as _,
  KJt as v,
  KS as y,
  LE as b,
  LMt as x,
  Lst as S,
  Ly as C,
  ME as w,
  Nin as T,
  Oin as E,
  PE as D,
  PG as O,
  QMt as k,
  RE as A,
  Rin as j,
  UPt as M,
  US as ee,
  Uz as N,
  WS as P,
  Wot as F,
  Y5t as I,
  YPt as L,
  YS as R,
  ZRt as z,
  ZS as te,
  Zft as B,
  Zjt as V,
  _7t as H,
  _r as U,
  cfn as W,
  cft as G,
  d7t as K,
  eC as q,
  eln as J,
  f7t as Y,
  gr as ne,
  hr as re,
  iOt as ie,
  jjt as ae,
  k7t as oe,
  kjt as se,
  lOt as ce,
  lkt as le,
  m7t as ue,
  mkt as de,
  nft as fe,
  oft as pe,
  qMt as me,
  qjt as he,
  rNt as ge,
  rOt as _e,
  sfn as X,
  t7t as ve,
  tC as ye,
  uOt as be,
  vr as xe,
  y7t as Se,
} from "./app-shared-122c56612a72.js";
import {
  Cwt as Ce,
  D6t as we,
  Uln as Te,
  Vln as Ee,
  XE as De,
  f8t as Oe,
  mln as ke,
  nZt as Ae,
  p8t as je,
  tZt as Me,
  vln as Ne,
  wwt as Pe,
} from "./app-initial-69cd8dbddec5.js";
import { o as Fe, s as Ie } from "./workspace-f4d3d9a660a8.js";
import { n as Le, t as Re } from "./radio-group-3acd6424cfd1.js";
import {
  d as ze,
  r as Be,
  t as Ve,
  u as He,
} from "./progress-state-a59905a04dfa.js";
function Ue(e, t, n, r, i = `onboarding`) {
  let a = e.accounts[t],
    o = Object.values(e.accounts).find(
      ({ account: e }) => e.structure === `personal` && !e.is_deactivated,
    );
  if (
    a?.account.structure !== `workspace` ||
    a.account.is_deactivated ||
    a.can_access_with_session === !1 ||
    a.features?.includes(`codex_only`) ||
    a.account.started_as_free_workspace ||
    (i === `settings` &&
      (!ce(a.account.plan_type) || be(a.account.plan_type))) ||
    o?.account.account_id == null
  )
    return null;
  let s = a.account.account_residency_region;
  return s !== `` && s !== `no_constraint` && (!n || !r)
    ? null
    : { destination: a.account, personalAccountId: o.account.account_id };
}
var We;
function Ge() {
  return (Ge = e(() => {
    (ie(), (We = `oai/apps/hasSeenMigrationOnboarding`));
  }))();
}
var Z, Ke;
function qe() {
  return (qe = e(() => {
    ((Z = (function (e) {
      return (
        (e.CHATGPT_PERSONAL_MIGRATION_ACTION_UNSPECIFIED = `CHATGPT_PERSONAL_MIGRATION_ACTION_UNSPECIFIED`),
        (e.CHATGPT_PERSONAL_MIGRATION_ACTION_SELECT_KEEP_SEPARATE = `CHATGPT_PERSONAL_MIGRATION_ACTION_SELECT_KEEP_SEPARATE`),
        (e.CHATGPT_PERSONAL_MIGRATION_ACTION_SELECT_TRANSFER = `CHATGPT_PERSONAL_MIGRATION_ACTION_SELECT_TRANSFER`),
        (e.CHATGPT_PERSONAL_MIGRATION_ACTION_CONTINUE_KEEP_SEPARATE = `CHATGPT_PERSONAL_MIGRATION_ACTION_CONTINUE_KEEP_SEPARATE`),
        (e.CHATGPT_PERSONAL_MIGRATION_ACTION_CONTINUE_TRANSFER = `CHATGPT_PERSONAL_MIGRATION_ACTION_CONTINUE_TRANSFER`),
        (e.CHATGPT_PERSONAL_MIGRATION_ACTION_CONFIRM_TRANSFER = `CHATGPT_PERSONAL_MIGRATION_ACTION_CONFIRM_TRANSFER`),
        (e.CHATGPT_PERSONAL_MIGRATION_ACTION_BACK = `CHATGPT_PERSONAL_MIGRATION_ACTION_BACK`),
        (e.CHATGPT_PERSONAL_MIGRATION_ACTION_CANCEL = `CHATGPT_PERSONAL_MIGRATION_ACTION_CANCEL`),
        (e.CHATGPT_PERSONAL_MIGRATION_ACTION_DISMISS = `CHATGPT_PERSONAL_MIGRATION_ACTION_DISMISS`),
        (e.CHATGPT_PERSONAL_MIGRATION_ACTION_LEARN_MORE_CLICKED = `CHATGPT_PERSONAL_MIGRATION_ACTION_LEARN_MORE_CLICKED`),
        (e.CHATGPT_PERSONAL_MIGRATION_ACTION_REFRESH = `CHATGPT_PERSONAL_MIGRATION_ACTION_REFRESH`),
        (e.CHATGPT_PERSONAL_MIGRATION_ACTION_WALLET_RETRY = `CHATGPT_PERSONAL_MIGRATION_ACTION_WALLET_RETRY`),
        (e.UNRECOGNIZED = `UNRECOGNIZED`),
        e
      );
    })({})),
      (Ke = {
        $type: `protobuf_analytics_events.v1.ChatgptPersonalMigrationInteraction`,
      }));
  }))();
}
function Je(e) {
  let t = (0, Ze.c)(67),
    {
      step: n,
      isBusinessOwner: r,
      formattedPersonalWalletBalance: i,
      pending: o,
      loadingBalance: s,
      error: c,
      transferAccepted: l,
      onTransfer: d,
      onBack: f,
      onClose: p,
      onConfirm: m,
      onChoiceChange: h,
      onLearnMore: g,
    } = e,
    _ = j(),
    v = Ne(),
    b = (0, Qe.useRef)(null),
    [x, S] = (0, Qe.useState)(`create`),
    C = n === `transfer`,
    E = o || (C && s),
    D;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = () => {
        b.current?.focus();
      }),
      (t[0] = D))
    : (D = t[0]);
  let O;
  (t[1] === n ? (O = t[2]) : ((O = [n]), (t[1] = n), (t[2] = O)),
    (0, Qe.useEffect)(D, O));
  let k;
  if (C) {
    let e;
    (t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(T, {
          id: `teamTransferModal.confirmation.title`,
          defaultMessage: `Are you sure?`,
          description: `Short title of the final Business workspace migration confirmation dialog. Shown to a user who chose to move their personal ChatGPT data into a Business workspace. Asks them to confirm the irreversible transfer before it starts.`,
        })),
        (t[3] = e))
      : (e = t[3]),
      (k = e));
  } else if (r) {
    let e;
    (t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(T, {
          id: `teamAccountTransferModal.title`,
          defaultMessage: `Your ChatGPT Business workspace is ready`,
          description: `Initial modal title for Business account transfer`,
        })),
        (t[4] = e))
      : (e = t[4]),
      (k = e));
  } else {
    let e;
    (t[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(T, {
          id: `teamAccountTransferModal.member.title`,
          defaultMessage: `Your ChatGPT workspace is ready`,
          description: `Title of the optional personal-data migration dialog shown to a new Business or Enterprise workspace member. The user has already joined the destination workspace and can choose whether to transfer personal data into it.`,
        })),
        (t[5] = e))
      : (e = t[5]),
      (k = e));
  }
  let A;
  if (C) {
    let e;
    (t[6] === r
      ? (e = t[7])
      : ((e = r
          ? (0, Q.jsx)(T, {
              id: `teamTransferModal.confirmation.description`,
              defaultMessage: `Your personal ChatGPT data will be transferred to your business account. This can’t be undone.`,
              description: `Subtitle in the final Business workspace migration confirmation dialog. Warns a user who selected transfer that moving their personal ChatGPT data into the Business workspace is permanent.`,
            })
          : (0, Q.jsx)(T, {
              id: `teamAccountTransferModal.member.confirmation.description`,
              defaultMessage: `Your personal ChatGPT data will be transferred to this workspace. This can’t be undone.`,
              description: `Subtitle in the final optional migration confirmation dialog for a Business or Enterprise workspace member. Warns that confirming the transfer of personal ChatGPT data into the current workspace is irreversible.`,
            })),
        (t[6] = r),
        (t[7] = e)),
      (A = e));
  } else {
    let e;
    (t[8] === r
      ? (e = t[9])
      : ((e = r
          ? (0, Q.jsx)(T, {
              id: `teamAccountTransferModal.v2.owner.explanation`,
              defaultMessage: `Do you want to transfer your personal data to your new Business workspace?`,
              description: `Question in the optional migration dialog shown to a new Business workspace owner. Asks whether to transfer supported data from the owner's personal workspace into the new Business workspace. The choices below explain which data is supported and allow the user to keep personal data separate instead. Business is a workspace type. No placeholders.`,
            })
          : (0, Q.jsx)(T, {
              id: `teamAccountTransferModal.v2.member.explanation`,
              defaultMessage: `Do you want to transfer your personal data to this workspace?`,
              description: `Question in the optional migration dialog shown after a user joins a Business or Enterprise workspace. Asks whether to transfer supported data from their personal workspace into the current workspace. The choices below explain which data is supported and allow the user to keep personal data separate instead. No placeholders.`,
            })),
        (t[8] = r),
        (t[9] = e)),
      (A = e));
  }
  let M;
  if (l) {
    let e;
    (t[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(T, {
          id: `personalMigration.refresh.button`,
          defaultMessage: `Refresh workspace`,
          description: `Retries refreshing the browser after personal-data migration has already started; does not submit another transfer`,
        })),
        (t[10] = e))
      : (e = t[10]),
      (M = e));
  } else if (C && o) {
    let e;
    (t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(T, {
          id: `personalMigration.startingTransfer`,
          defaultMessage: `Starting transfer…`,
          description: `Disabled confirmation button while the request to start transferring personal data into the current workspace is pending`,
        })),
        (t[11] = e))
      : (e = t[11]),
      (M = e));
  } else if (C) {
    let e;
    (t[12] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(T, {
          id: `teamTransferModal.confirm`,
          defaultMessage: `Confirm transfer`,
          description: `Short, explicit label for the final danger button in the Business workspace migration confirmation dialog. Shown to an end user who chose to move their personal ChatGPT data into a Business workspace. Clicking immediately starts the irreversible transfer; it does not open another confirmation step.`,
        })),
        (t[12] = e))
      : (e = t[12]),
      (M = e));
  } else {
    let e;
    (t[13] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(T, {
          id: `teamAccountTransferModal.confirm`,
          defaultMessage: `Continue`,
          description: `Short primary button label in the initial optional personal-to-workspace migration dialog for Business and Enterprise owners and members. With Start fresh selected, it completes this onboarding step and keeps personal data separate. With Transfer personal data selected, it opens the final confirmation dialog without starting the transfer. No placeholders.`,
        })),
        (t[13] = e))
      : (e = t[13]),
      (M = e));
  }
  let N = !o && !l,
    F;
  t[14] !== p || t[15] !== o || t[16] !== l
    ? ((F = (e) => {
        !e && !o && !l && p(`dismiss`);
      }),
      (t[14] = p),
      (t[15] = o),
      (t[16] = l),
      (t[17] = F))
    : (F = t[17]);
  let I;
  t[18] !== E ||
  t[19] !== x ||
  t[20] !== C ||
  t[21] !== p ||
  t[22] !== m ||
  t[23] !== d
    ? ((I = (e) => {
        (e.preventDefault(),
          !E && (C ? m() : x === `transfer` ? d() : p(`start-fresh`)));
      }),
      (t[18] = E),
      (t[19] = x),
      (t[20] = C),
      (t[21] = p),
      (t[22] = m),
      (t[23] = d),
      (t[24] = I))
    : (I = t[24]);
  let L;
  t[25] === k
    ? (L = t[26])
    : ((L = (0, Q.jsx)(q, {
        asChild: !0,
        children: (0, Q.jsx)(`h2`, { ref: b, tabIndex: -1, children: k }),
      })),
      (t[25] = k),
      (t[26] = L));
  let R;
  t[27] === A
    ? (R = t[28])
    : ((R = (0, Q.jsx)(a, { children: A })), (t[27] = A), (t[28] = R));
  let z;
  t[29] !== L || t[30] !== R
    ? ((z = (0, Q.jsx)(u, { title: L, subtitle: R })),
      (t[29] = L),
      (t[30] = R),
      (t[31] = z))
    : (z = t[31]);
  let B;
  t[32] !== x ||
  t[33] !== C ||
  t[34] !== i ||
  t[35] !== _ ||
  t[36] !== r ||
  t[37] !== h ||
  t[38] !== g ||
  t[39] !== o ||
  t[40] !== v
    ? ((B = C
        ? (0, Q.jsxs)(Q.Fragment, {
            children: [
              (0, Q.jsx)(`h3`, {
                className: `text-sm font-semibold`,
                children: (0, Q.jsx)(T, {
                  id: `teamTransferModal.confirmTitle`,
                  defaultMessage: `Transfer of existing data is permanent and can’t be undone`,
                  description: `Heading above the outcome list in the final optional personal-to-workspace migration confirmation dialog. Warns Business and Enterprise owners and members that the transfer is irreversible. Introduces the supported data, excluded Sites, account-access, and subscription consequences. No placeholders.`,
                }),
              }),
              (0, Q.jsxs)(`ul`, {
                className: `list-disc ps-5 text-sm text-secondary`,
                children: [
                  (0, Q.jsx)(`li`, {
                    children: v
                      ? (0, Q.jsx)(T, {
                          id: `teamAccountTransferModal.v2.dataTypes.space`,
                          defaultMessage: `Your chats, GPTs, projects, and saved memories will transfer to this workspace. Space files, tasks, personalization (including custom instructions), and connected apps will also transfer where supported by your workspace.`,
                          description: `Data summary in the final confirmation of optional personal-to-workspace migration for Business and Enterprise owners and members. Chats, GPTs, projects, and saved memories are the core migration resources. Space files, scheduled tasks, explicit personalization, app connections, and installed apps are separately enabled and subject to destination support. Personalization includes custom instructions, not every account setting. Preserve the qualification that additional resources transfer only where supported. Plain text with no placeholders. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                        })
                      : (0, Q.jsx)(T, {
                          id: `teamAccountTransferModal.v2.dataTypes`,
                          defaultMessage: `Your chats, GPTs, projects, and saved memories will transfer to this workspace. Library files, tasks, personalization (including custom instructions), and connected apps will also transfer where supported by your workspace.`,
                          description: `Data summary in the final confirmation of optional personal-to-workspace migration for Business and Enterprise owners and members. Chats, GPTs, projects, and saved memories are the core migration resources. Library files, scheduled tasks, explicit personalization, app connections, and installed apps are separately enabled and subject to destination support. Personalization includes custom instructions, not every account setting. Preserve the qualification that additional resources transfer only where supported. Plain text with no placeholders.`,
                        }),
                  }),
                  (0, Q.jsx)(`li`, {
                    children: (0, Q.jsx)(`strong`, {
                      className: `font-semibold text-default`,
                      children: (0, Q.jsx)(T, {
                        id: `teamAccountTransferModal.v2.sitesExcluded`,
                        defaultMessage: `Your sites won’t transfer.`,
                        description: `Prominent warning in the final confirmation for optional personal-to-workspace migration, shown to Business and Enterprise owners and members. Sites means the user's hosted websites or apps created with the Sites product, not physical locations. These are excluded from this migration. Rendered in bold; a complete short sentence with no placeholders.`,
                      }),
                    }),
                  }),
                  (0, Q.jsx)(`li`, {
                    children: (0, Q.jsx)(T, {
                      id: `teamAccountTransferModal.v2.personalWorkspace`,
                      defaultMessage: `Your personal workspace will be inaccessible.`,
                      description: `Access warning in the final confirmation for optional personal-to-workspace migration, shown to Business and Enterprise owners and members. The personal workspace is the source Personal workspace, not the destination Business or Enterprise workspace. Confirming deactivates access to that source workspace; this does not claim that its data is deleted or the user's entire login is disabled. A complete short sentence with no placeholders.`,
                    }),
                  }),
                  (0, Q.jsx)(`li`, {
                    children: (0, Q.jsx)(T, {
                      id: `teamTransferModal.cancelPlus`,
                      defaultMessage: `If you have a ChatGPT Plus subscription, it will be canceled and refunded upon merging.`,
                      description: `Description to explain existing Plus subscription will be cancelled`,
                    }),
                  }),
                ],
              }),
              i != null &&
                (0, Q.jsx)(`p`, {
                  className: `text-sm text-secondary`,
                  children: r
                    ? (0, Q.jsx)(T, {
                        id: `teamTransferModal.walletBalanceWithAmount`,
                        defaultMessage: `Your remaining personal Wallet balance of {currentBalance} will be lost and won’t transfer to your Business workspace.`,
                        description: `Plain-text warning bullet in the Business workspace merge confirmation modal, shown only to an end user with remaining personal Wallet credit who chose to transfer their personal chat history and GPTs and is about to confirm the merge. Warns that the personal Wallet credit will be permanently lost and will not transfer to the Business workspace. Placeholder {currentBalance} is the nonempty personal Wallet credit formatted as a positive monetary amount in its currency and the user's locale. Contains no markup or links.`,
                        values: { currentBalance: i },
                      })
                    : (0, Q.jsx)(T, {
                        id: `teamAccountTransferModal.member.confirmation.walletBalance`,
                        defaultMessage: `Your remaining personal Wallet balance of {currentBalance} will be lost and won’t transfer to this workspace.`,
                        description: `Warning in the optional migration confirmation for a Business or Enterprise workspace member with remaining personal Wallet credit. The credit will not transfer to the destination workspace. The currentBalance placeholder is a positive monetary amount already formatted with its currency and locale.`,
                        values: { currentBalance: i },
                      }),
                }),
              (0, Q.jsx)(Me, {
                type: `warning`,
                variant: `callout`,
                layout: `vertical`,
                title: (0, Q.jsx)(T, {
                  id: `teamTransferModal.warning.title`,
                  defaultMessage: `You may lose access to your data`,
                  description: `Prominent warning heading in the final Business workspace migration confirmation dialog. Alerts the user that access to their transferred personal data depends on continued access to the Business workspace.`,
                }),
                content: (0, Q.jsx)(T, {
                  id: `teamTransferModal.warning.description`,
                  defaultMessage: `If you leave the workspace, or if the workspace is deactivated, you will lose your data. <link>Learn more</link>`,
                  description: `Warning body in the final Business workspace migration confirmation dialog. Explains that the user will lose access to their transferred personal data if they leave the Business workspace or it is deactivated. The link opens the Help Center article about workspace migration and access risks. Preserve the link tag.`,
                  values: {
                    link: (e) =>
                      (0, Q.jsx)(Ee, {
                        href: `https://help.openai.com/articles/8801890`,
                        openTarget: `external-browser`,
                        initiator: `open_in_browser_bridge`,
                        onClick: g,
                        onAuxClick: (e) => {
                          e.button === 1 && g?.();
                        },
                        children: e,
                      }),
                  },
                }),
              }),
            ],
          })
        : (0, Q.jsxs)(Le, {
            name: `personal-migration-choice`,
            direction: `col`,
            value: x,
            onChange: (e) => {
              (S(e), h?.(e));
            },
            disabled: o,
            "aria-label": _.formatMessage({
              id: `personalMigration.choice.label`,
              defaultMessage: `Personal data transfer`,
              description: `Accessible name of the choices to keep personal ChatGPT data separate or transfer it into the current workspace`,
            }),
            children: [
              (0, Q.jsx)(Le.Item, {
                value: `create`,
                block: !0,
                children: (0, Q.jsxs)(`span`, {
                  className: `flex flex-col gap-1`,
                  children: [
                    (0, Q.jsx)(`span`, {
                      className: `text-sm font-semibold`,
                      children: (0, Q.jsx)(T, {
                        id: `teamAccountTransferModal.keepSeparateLabel`,
                        defaultMessage: `Start fresh in this workspace`,
                        description: `Short label for the keep-separate option in the optional personal-data migration dialog for Business and Enterprise workspace owners and members. Selecting it and continuing keeps personal data in the Personal workspace instead of transferring it. Start fresh means continuing without importing personal data; it does not create, empty, or reset the shared workspace. The alternative transfers supported personal data. No placeholders.`,
                      }),
                    }),
                    (0, Q.jsx)(`span`, {
                      className: `text-sm text-secondary`,
                      children: (0, Q.jsx)(T, {
                        id: `teamAccountTransferModal.create.paidPlanDetail`,
                        defaultMessage: `Keep your personal data separate. If you’re on a paid plan, you’ll maintain your subscription until you cancel.`,
                        description: `Description of the keep-separate option in the optional personal-to-workspace migration dialog for Business and Enterprise owners and members. Explains that personal data stays separate and any existing personal paid subscription remains active until the user cancels it. No placeholders.`,
                      }),
                    }),
                  ],
                }),
              }),
              (0, Q.jsx)(Le.Item, {
                value: `transfer`,
                block: !0,
                children: (0, Q.jsxs)(`span`, {
                  className: `flex flex-col gap-1`,
                  children: [
                    (0, Q.jsx)(`span`, {
                      className: `text-sm font-semibold`,
                      children: (0, Q.jsx)(T, {
                        id: `teamAccountTransferModal.v2.transferHistoryLabel`,
                        defaultMessage: `Transfer your personal account history`,
                        description: `Short label for the transfer radio option in the optional personal-to-workspace migration dialog for Business and Enterprise owners and members. Account history includes chats, saved memories, files, connected apps, automations, and other supported data. Selecting it and continuing opens a confirmation before transfer starts. The alternative is Start fresh in this workspace, which keeps personal data separate. No placeholders.`,
                      }),
                    }),
                    (0, Q.jsx)(`span`, {
                      className: `text-sm text-secondary`,
                      children: (0, Q.jsxs)(`span`, {
                        className: `flex flex-col gap-3`,
                        children: [
                          (0, Q.jsx)(`span`, {
                            children: (0, Q.jsx)(T, {
                              id: `teamAccountTransferModal.v2.supportedDataDescription.emphasized`,
                              defaultMessage: `Bring your personal data to your new workspace to preserve your memory and context. Your supported chats, saved memories, files, connected apps, automations, and more will be transferred. <strong>Sites won’t be transferred.</strong>`,
                              description: `First paragraph under the transfer radio option in the optional personal-to-workspace migration dialog for Business and Enterprise owners and members. Describes supported data copied from the Personal workspace. Saved memories are stored facts and preferences; files includes Library files; connected apps covers app connections and installed apps; automations are scheduled tasks. And more includes other supported data such as GPTs, projects, and personalization. Resources depend on destination support and configuration, so preserve the supported qualification for all listed data types. Sites means hosted websites or apps created with the Sites product, which are not migrated. Preserve the strong tag around the complete Sites exclusion sentence, rendered in bold with primary text color. Selecting this option and continuing opens a separate confirmation. No variable placeholders.`,
                              values: { strong: Xe },
                            }),
                          }),
                          (0, Q.jsx)(`span`, {
                            children: (0, Q.jsx)(T, {
                              id: `teamAccountTransferModal.v2.transferConsequences.emphasized`,
                              defaultMessage: `Your personal workspace <strong>will no longer be accessible</strong>, and your personal subscription will be canceled. If you leave the new workspace or it is deactivated, you’ll lose access to the transferred data. The transfer <strong>can’t be undone</strong>. <link>Learn more</link>`,
                              description: `Second paragraph under the transfer radio option in the optional personal-to-workspace migration dialog for Business and Enterprise owners and members. Explains what happens after the user separately confirms transfer: the source Personal workspace becomes inaccessible and an existing personal subscription is canceled. This does not claim deletion of personal data or disabling the user's entire login. The new workspace means the destination Business or Enterprise workspace. Losing access to that destination also removes access to the copied data. The transfer is irreversible. Preserve both strong tags, which render the loss-of-access and irreversibility phrases in bold, and the link tag, which opens the Help Center article about migration and access risks in a new tab. Calm explanatory text with no variable placeholders.`,
                              values: {
                                strong: Ye,
                                link: (e) =>
                                  (0, Q.jsx)(Ee, {
                                    appearance: `secondary`,
                                    href: `https://help.openai.com/articles/8801890`,
                                    openTarget: `external-browser`,
                                    initiator: `open_in_browser_bridge`,
                                    onClick: g,
                                    onAuxClick: (e) => {
                                      e.button === 1 && g?.();
                                    },
                                    children: e,
                                  }),
                              },
                            }),
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              }),
            ],
          })),
      (t[32] = x),
      (t[33] = C),
      (t[34] = i),
      (t[35] = _),
      (t[36] = r),
      (t[37] = h),
      (t[38] = g),
      (t[39] = o),
      (t[40] = v),
      (t[41] = B))
    : (B = t[41]);
  let V;
  t[42] !== c || t[43] !== B
    ? ((V = (0, Q.jsxs)(y, {
        className: `flex flex-col gap-4`,
        children: [B, c],
      })),
      (t[42] = c),
      (t[43] = B),
      (t[44] = V))
    : (V = t[44]);
  let H;
  t[45] !== C || t[46] !== f || t[47] !== p || t[48] !== o || t[49] !== l
    ? ((H =
        !l &&
        (0, Q.jsx)(w, {
          type: `button`,
          color: `secondary`,
          disabled: o,
          onClick: C
            ? () => {
                (S(`create`), f());
              }
            : () => p(`cancel`),
          children: C
            ? (0, Q.jsx)(T, {
                id: `selectedModal.back`,
                defaultMessage: `Back`,
                description: `Back button text to return to previous step`,
              })
            : (0, Q.jsx)(T, {
                id: `teamAccountTransferModal.cancel`,
                defaultMessage: `Cancel`,
                description: `Button in the initial Business workspace migration dialog. Closes the dialog without transferring any personal data and keeps the Personal workspace separate.`,
              }),
        })),
      (t[45] = C),
      (t[46] = f),
      (t[47] = p),
      (t[48] = o),
      (t[49] = l),
      (t[50] = H))
    : (H = t[50]);
  let U = C && !l ? `dangerSolid` : `primary`,
    W;
  t[51] !== E || t[52] !== M || t[53] !== U
    ? ((W = (0, Q.jsx)(w, {
        type: `submit`,
        color: U,
        loading: E,
        disabled: E,
        children: M,
      })),
      (t[51] = E),
      (t[52] = M),
      (t[53] = U),
      (t[54] = W))
    : (W = t[54]);
  let G;
  t[55] !== H || t[56] !== W
    ? ((G = (0, Q.jsxs)(P, { children: [H, W] })),
      (t[55] = H),
      (t[56] = W),
      (t[57] = G))
    : (G = t[57]);
  let K;
  t[58] !== V || t[59] !== G || t[60] !== I || t[61] !== z
    ? ((K = (0, Q.jsxs)(ee, {
        as: `form`,
        size: `viewport`,
        className: `select-none`,
        onSubmit: I,
        children: [z, V, G],
      })),
      (t[58] = V),
      (t[59] = G),
      (t[60] = I),
      (t[61] = z),
      (t[62] = K))
    : (K = t[62]);
  let J;
  return (
    t[63] !== K || t[64] !== N || t[65] !== F
      ? ((J = (0, Q.jsx)(te, {
          open: !0,
          size: `wide`,
          showDialogClose: N,
          onOpenChange: F,
          children: K,
        })),
        (t[63] = K),
        (t[64] = N),
        (t[65] = F),
        (t[66] = J))
      : (J = t[66]),
    J
  );
}
function Ye(e) {
  return (0, Q.jsx)(`strong`, { className: `font-semibold`, children: e });
}
function Xe(e) {
  return (0, Q.jsx)(`strong`, {
    className: `font-semibold text-default`,
    children: e,
  });
}
var Ze, Qe, Q;
function $e() {
  return ($e = e(() => {
    ((Ze = X()),
      Re(),
      (Qe = W()),
      E(),
      Ae(),
      D(),
      ye(),
      R(),
      Te(),
      ke(),
      (Q = J()));
  }))();
}
function et(e) {
  let t = (0, tt.c)(5),
    { icon: n, children: r } = e,
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = (0, nt.jsx)(`span`, {
        className: `max-w-full text-onboarding-label wrap-break-word`,
        children: r,
      })),
      (t[0] = r),
      (t[1] = i));
  let a;
  return (
    t[2] !== n || t[3] !== i
      ? ((a = (0, nt.jsxs)(`li`, {
          className: `flex min-w-0 flex-col items-center rounded-2xl bg-(--color-background-primary-soft-alpha)/50 px-3 py-4 text-center`,
          children: [n, i],
        })),
        (t[2] = n),
        (t[3] = i),
        (t[4] = a))
      : (a = t[4]),
    a
  );
}
var tt, nt;
function rt() {
  return (rt = e(() => {
    ((tt = X()), (nt = J()));
  }))();
}
function it(e) {
  let t = (0, st.c)(72),
    {
      step: n,
      fromSettings: r,
      formattedPersonalWalletBalance: i,
      pending: o,
      loadingBalance: s,
      error: c,
      transferAccepted: l,
      allowCloseAfterTransfer: u,
      description: d,
      primaryLabel: f,
      secondaryLabel: p,
      onTransfer: m,
      onBack: h,
      onClose: g,
      onConfirm: _,
      onLearnMore: v,
    } = e,
    y = r !== void 0 && r,
    b = u !== void 0 && u,
    x = (0, ct.useRef)(null),
    S = n === `transfer`,
    C = o || (S && s),
    E;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = () => {
        x.current?.focus();
      }),
      (t[0] = E))
    : (E = t[0]);
  let D;
  (t[1] === n ? (D = t[2]) : ((D = [n]), (t[1] = n), (t[2] = D)),
    (0, ct.useEffect)(E, D));
  let O;
  if (l) {
    let e;
    (t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(T, {
          id: `personalMigration.refresh.button`,
          defaultMessage: `Refresh workspace`,
          description: `Retries refreshing the browser after personal-data migration has already started; does not submit another transfer`,
        })),
        (t[3] = e))
      : (e = t[3]),
      (O = e));
  } else if (S && o) {
    let e;
    (t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(T, {
          id: `personalMigration.startingTransfer`,
          defaultMessage: `Starting transfer…`,
          description: `Disabled confirmation button while the request to start transferring personal data into the current workspace is pending`,
        })),
        (t[4] = e))
      : (e = t[4]),
      (O = e));
  } else if (S) {
    let e;
    (t[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(T, {
          id: `personalMigration.history.startTransfer`,
          defaultMessage: `Start transfer`,
          description: `Starts the irreversible personal-data migration after the user has reviewed the confirmation`,
        })),
        (t[5] = e))
      : (e = t[5]),
      (O = e));
  } else {
    let e;
    (t[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(T, {
          id: `personalMigration.history.transferData`,
          defaultMessage: `Transfer data`,
          description: `Opens the final migration confirmation without starting a transfer`,
        })),
        (t[6] = e))
      : (e = t[6]),
      (O = e));
  }
  let k;
  if (l) {
    let e;
    (t[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(T, {
          id: `common.close`,
          defaultMessage: `Close`,
          description: `Close button label`,
        })),
        (t[7] = e))
      : (e = t[7]),
      (k = e));
  } else if (y && !S) {
    let e;
    (t[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(T, {
          id: `common.cancel`,
          defaultMessage: `Cancel`,
          description: `Cancel button`,
        })),
        (t[8] = e))
      : (e = t[8]),
      (k = e));
  } else if (S) {
    let e;
    (t[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(T, {
          id: `selectedModal.back`,
          defaultMessage: `Back`,
          description: `Returns to the preceding step without starting the transfer`,
        })),
        (t[9] = e))
      : (e = t[9]),
      (k = e));
  } else {
    let e;
    (t[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(T, {
          id: `personalMigration.history.startFresh`,
          defaultMessage: `Start fresh`,
          description: `Continues in the current workspace while keeping the personal workspace and subscription separate`,
        })),
        (t[10] = e))
      : (e = t[10]),
      (k = e));
  }
  let A;
  t[11] === v
    ? (A = t[12])
    : ((A = {
        strong: at,
        link: (e) =>
          (0, $.jsx)(Ee, {
            appearance: `secondary`,
            href: `https://help.openai.com/articles/8801890`,
            openTarget: `external-browser`,
            initiator: `open_in_browser_bridge`,
            onClick: v,
            onAuxClick: (e) => {
              e.button === 1 && v?.();
            },
            children: e,
          }),
      }),
      (t[11] = v),
      (t[12] = A));
  let j = A,
    M = d;
  if (M == null) {
    if (S && y) {
      let e;
      (t[13] !== j.link || t[14] !== j.strong
        ? ((e = (0, $.jsx)(T, {
            id: `personalMigration.settings.confirmation.accessWarning.sitesEmphasized`,
            defaultMessage: `Your personal ChatGPT data will be transferred to this workspace. <strong>Your sites won’t transfer.</strong> Your personal workspace will become inaccessible as soon as the transfer starts. <strong>Your personal subscription will be canceled</strong>. If you leave this workspace, or if the workspace is deactivated, you will lose your data. This can’t be undone. <link>Learn more</link>`,
            description: `Final confirmation opened from Data controls in an existing Business workspace. Warns that Sites (hosted websites or apps created with Sites) are excluded, personal workspace access and subscription end when transfer starts, and access to transferred data depends on destination membership. Preserve both strong tags, which emphasize the complete Sites exclusion sentence and subscription cancellation; the link opens migration help.`,
            values: { strong: j.strong, link: j.link },
          })),
          (t[13] = j.link),
          (t[14] = j.strong),
          (t[15] = e))
        : (e = t[15]),
        (M = e));
    } else if (S) {
      let e;
      (t[16] !== j.link || t[17] !== j.strong
        ? ((e = (0, $.jsx)(T, {
            id: `personalMigration.history.confirmation.accessWarning.sitesEmphasized`,
            defaultMessage: `Your personal ChatGPT data will be transferred to your new business workspace. <strong>Your sites won’t transfer.</strong> Your personal workspace will become inaccessible as soon as the transfer starts. <strong>Your personal subscription will be canceled</strong>. If you leave the business workspace, or if the workspace is deactivated, you will lose your data. This can’t be undone. <link>Learn more</link>`,
            description: `Final confirmation body shown after a user chooses to transfer personal ChatGPT data into a Business workspace. Warns that Sites (hosted websites or apps created with Sites) are excluded, the source personal workspace becomes inaccessible when transfer starts, the personal subscription is canceled, and access to transferred data depends on membership in the destination workspace. Serious, direct tone. Preserve both strong tags, which emphasize the complete Sites exclusion sentence and subscription cancellation with primary text color and medium font weight; the link tag opens migration Help Center guidance. No variable placeholders.`,
            values: { strong: j.strong, link: j.link },
          })),
          (t[16] = j.link),
          (t[17] = j.strong),
          (t[18] = e))
        : (e = t[18]),
        (M = e));
    } else if (y) {
      let e;
      (t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(T, {
            id: `personalMigration.settings.overview.description`,
            defaultMessage: `Bring your personal ChatGPT data into this workspace to preserve your memory and context. You can transfer:`,
            description: `Introduces the five personal data categories in the optional Settings migration overview for an existing Business workspace member. Cancel leaves the personal workspace and its data unchanged.`,
          })),
          (t[19] = e))
        : (e = t[19]),
        (M = e));
    } else {
      let e;
      (t[20] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(T, {
            id: `personalMigration.history.description`,
            defaultMessage: `You can bring your personal account data to your new workspace to preserve your memory and context. If you transfer, this data will be copied into your workspace:`,
            description: `Introduces the personal data categories copied into the new workspace if the user chooses Transfer data. Choosing Start fresh keeps personal data separate and does not remove access to it.`,
          })),
          (t[20] = e))
        : (e = t[20]),
        (M = e));
    }
  }
  let N;
  t[21] !== b || t[22] !== g || t[23] !== o || t[24] !== l
    ? ((N = (e) => {
        !e && !o && (!l || b) && g(`dismiss`);
      }),
      (t[21] = b),
      (t[22] = g),
      (t[23] = o),
      (t[24] = l),
      (t[25] = N))
    : (N = t[25]);
  let F;
  t[26] !== C || t[27] !== S || t[28] !== _ || t[29] !== m
    ? ((F = (e) => {
        (e.preventDefault(), !C && (S ? _() : m()));
      }),
      (t[26] = C),
      (t[27] = S),
      (t[28] = _),
      (t[29] = m),
      (t[30] = F))
    : (F = t[30]);
  let I = S
      ? `flex flex-col gap-6 px-8 pt-6 pb-8`
      : `flex flex-col gap-6 px-8 pt-8 pb-4`,
    L;
  t[31] === S
    ? (L = t[32])
    : ((L = (0, $.jsx)(q, {
        asChild: !0,
        children: (0, $.jsx)(`h2`, {
          ref: x,
          className: `text-onboarding-title font-medium`,
          tabIndex: -1,
          children: S
            ? (0, $.jsx)(T, {
                id: `teamTransferModal.confirmation.title`,
                defaultMessage: `Are you sure?`,
                description: `Title of the final confirmation before permanently transferring personal ChatGPT data into the current workspace`,
              })
            : (0, $.jsx)(T, {
                id: `personalMigration.history.title`,
                defaultMessage: `Transfer your account history?`,
                description: `Title asking whether to bring personal ChatGPT data into the workspace the user has joined`,
              }),
        }),
      })),
      (t[31] = S),
      (t[32] = L));
  let R;
  t[33] === M
    ? (R = t[34])
    : ((R = (0, $.jsx)(a, {
        className: `text-onboarding-body text-secondary`,
        children: M,
      })),
      (t[33] = M),
      (t[34] = R));
  let z;
  t[35] !== R || t[36] !== L
    ? ((z = (0, $.jsxs)(`div`, {
        className: `flex flex-col gap-2`,
        children: [L, R],
      })),
      (t[35] = R),
      (t[36] = L),
      (t[37] = z))
    : (z = t[37]);
  let B;
  t[38] === S
    ? (B = t[39])
    : ((B = !S && (0, $.jsx)(ot, {})), (t[38] = S), (t[39] = B));
  let V;
  t[40] !== S || t[41] !== i
    ? ((V =
        S &&
        i != null &&
        (0, $.jsx)(`p`, {
          className: `text-onboarding-body text-secondary`,
          children: (0, $.jsx)(T, {
            id: `teamAccountTransferModal.member.confirmation.walletBalance`,
            defaultMessage: `Your remaining personal Wallet balance of {currentBalance} will be lost and won’t transfer to this workspace.`,
            description: `Warning before migration when personal Wallet credit remains. The currentBalance placeholder is a positive monetary amount formatted with its currency and locale.`,
            values: { currentBalance: i },
          }),
        })),
      (t[40] = S),
      (t[41] = i),
      (t[42] = V))
    : (V = t[42]);
  let H;
  t[43] !== b ||
  t[44] !== k ||
  t[45] !== S ||
  t[46] !== y ||
  t[47] !== h ||
  t[48] !== g ||
  t[49] !== o ||
  t[50] !== p ||
  t[51] !== l
    ? ((H =
        (!l || b) &&
        (0, $.jsx)(w, {
          className: `flex-1`,
          allowShrink: !0,
          type: `button`,
          color: `outlineGhost`,
          size: `onboardingAction`,
          disabled: o,
          onClick: () => {
            S && !l ? h() : g(l ? `dismiss` : y ? `cancel` : `start-fresh`);
          },
          children: p ?? k,
        })),
      (t[43] = b),
      (t[44] = k),
      (t[45] = S),
      (t[46] = y),
      (t[47] = h),
      (t[48] = g),
      (t[49] = o),
      (t[50] = p),
      (t[51] = l),
      (t[52] = H))
    : (H = t[52]);
  let U = f ?? O,
    W;
  t[53] !== C || t[54] !== U
    ? ((W = (0, $.jsx)(w, {
        className: `flex-1`,
        allowShrink: !0,
        type: `submit`,
        color: `primary`,
        size: `onboardingAction`,
        loading: C,
        disabled: C,
        children: U,
      })),
      (t[53] = C),
      (t[54] = U),
      (t[55] = W))
    : (W = t[55]);
  let G;
  t[56] !== H || t[57] !== W
    ? ((G = (0, $.jsxs)(P, { children: [H, W] })),
      (t[56] = H),
      (t[57] = W),
      (t[58] = G))
    : (G = t[58]);
  let K;
  t[59] !== c ||
  t[60] !== z ||
  t[61] !== B ||
  t[62] !== V ||
  t[63] !== G ||
  t[64] !== I
    ? ((K = (0, $.jsxs)(`div`, { className: I, children: [z, B, V, c, G] })),
      (t[59] = c),
      (t[60] = z),
      (t[61] = B),
      (t[62] = V),
      (t[63] = G),
      (t[64] = I),
      (t[65] = K))
    : (K = t[65]);
  let J;
  t[66] !== K || t[67] !== F
    ? ((J = (0, $.jsx)(ee, {
        as: `form`,
        className: `select-none`,
        size: `viewport`,
        variant: `chatgpt`,
        onSubmit: F,
        children: K,
      })),
      (t[66] = K),
      (t[67] = F),
      (t[68] = J))
    : (J = t[68]);
  let Y;
  return (
    t[69] !== J || t[70] !== N
      ? ((Y = (0, $.jsx)(te, {
          open: !0,
          size: `beacon`,
          variant: `onboarding`,
          showDialogClose: !1,
          onOpenChange: N,
          children: J,
        })),
        (t[69] = J),
        (t[70] = N),
        (t[71] = Y))
      : (Y = t[71]),
    Y
  );
}
function at(e) {
  return (0, $.jsx)(`strong`, {
    className: `font-medium text-default`,
    children: e,
  });
}
function ot() {
  let e = (0, st.c)(5),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = (0, $.jsx)(et, {
        icon: (0, $.jsx)(b, { asset: h }),
        children: (0, $.jsx)(T, {
          id: `personalMigration.history.chats`,
          defaultMessage: `Chats`,
          description: `Personal chat history category in the migration overview`,
        }),
      })),
      (e[0] = t))
    : (t = e[0]);
  let n;
  e[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = (0, $.jsx)(et, {
        icon: (0, $.jsx)(b, { asset: F }),
        children: (0, $.jsx)(T, {
          id: `personalMigration.history.files`,
          defaultMessage: `Files`,
          description: `Personal files category in the migration overview`,
        }),
      })),
      (e[1] = n))
    : (n = e[1]);
  let r;
  e[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, $.jsx)(et, {
        icon: (0, $.jsx)(b, { asset: U }),
        children: (0, $.jsx)(T, {
          id: `personalMigration.history.memories`,
          defaultMessage: `Memories`,
          description: `Saved personal memories category in the migration overview`,
        }),
      })),
      (e[2] = r))
    : (r = e[2]);
  let i;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, $.jsx)(et, {
        icon: (0, $.jsx)(b, { asset: re }),
        children: (0, $.jsx)(T, {
          id: `personalMigration.history.automations`,
          defaultMessage: `Automations`,
          description: `Personal scheduled tasks category in the migration overview`,
        }),
      })),
      (e[3] = i))
    : (i = e[3]);
  let a;
  return (
    e[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, $.jsxs)(`ul`, {
          className: `grid grid-cols-2 gap-4 sm:grid-cols-3`,
          children: [
            t,
            n,
            r,
            i,
            (0, $.jsx)(et, {
              icon: (0, $.jsx)(b, { asset: C }),
              children: (0, $.jsx)(T, {
                id: `personalMigration.history.plugins`,
                defaultMessage: `Plugins`,
                description: `Personal plugins category in the migration overview`,
              }),
            }),
          ],
        })),
        (e[4] = a))
      : (a = e[4]),
    a
  );
}
var st, ct, $;
function lt() {
  return (lt = e(() => {
    ((st = X()),
      xe(),
      S(),
      ne(),
      d(),
      g(),
      (ct = W()),
      E(),
      D(),
      ye(),
      R(),
      Te(),
      A(),
      rt(),
      ($ = J()));
  }))();
}
var ut;
function dt() {
  return (dt = e(() => {
    (Y(),
      f(),
      v(),
      (ut = oe(l, (e) => ({
        queryKey: [`personal-migration-wallet`, e],
        queryFn: ({ signal: t }) =>
          o.safeGet(`/accounts/{account_id}/customer-balance`, {
            parameters: { path: { account_id: e } },
            signal: t,
            expectedErrorStatuses: [401, 403, 404, 503],
          }),
        staleTime: 0,
        gcTime: 0,
        retry: !1,
      }))));
  }))();
}
function ft(e, t) {
  e.get(L).success(
    t.formatMessage({
      id: `chatgpt.account_transfer.toast.migration_started`,
      defaultMessage: `Your data is being migrated into this workspace. It will appear gradually, and the full process may take some time to finish.`,
      description: `Success toast shown after the app switches to the destination workspace for a personal workspace merge or an internal test copy from a personal account or workspace. The migration runs asynchronously, so this message confirms that copying started rather than claiming it finished. Shown to the signed-in user; no placeholders.`,
    }),
    { id: `personal-migration-started`, duration: 1 / 0, hasCloseButton: !0 },
  );
}
function pt() {
  return (pt = e(() => {
    M();
  }))();
}
function mt(e) {
  let t = (0, _t.c)(79),
    {
      accountId: r,
      userId: a,
      personalAccountId: s,
      isBusinessOwner: c,
      onTransferActiveChange: u,
      onTransferStarted: d,
      settings: f,
    } = e,
    p = ue(l),
    m = j(),
    h = (0, vt.useRef)(!1),
    g,
    v;
  (t[0] !== p || t[1] !== f
    ? ((g = () => {
        h.current ||
          f != null ||
          ((h.current = !0),
          i(p, we, {
            eventId: `team_account_transfer_modal`,
            type: Oe.UPSELL_OR_MODAL_TYPE_BLOCKING_INITIAL_MODAL,
          }));
      }),
      (v = [p, f]),
      (t[0] = p),
      (t[1] = f),
      (t[2] = g),
      (t[3] = v))
    : ((g = t[2]), (v = t[3])),
    (0, vt.useEffect)(g, v));
  let y = ve(`/`),
    b = me(),
    S;
  t[4] === b
    ? (S = t[5])
    : ((S = () => x(b, `500944450`)), (t[4] = b), (t[5] = S));
  let [C] = (0, vt.useState)(S),
    [w, E] = (0, vt.useState)(`initial`),
    D = (0, vt.useRef)(!1),
    [O, k] = (0, vt.useState)(!1),
    [A, M] = (0, vt.useState)(!1),
    [ee, N] = (0, vt.useState)(null),
    { data: P, isPending: F, isError: I, refetch: L } = H(ut, s),
    R;
  t[6] === P
    ? (R = t[7])
    : ((R =
        P?.balances?.usd ??
        (P?.currency?.toLowerCase() === `usd` ? P.balance : 0)),
      (t[6] = P),
      (t[7] = R));
  let z = R,
    te = z === 0 ? P?.balance : z,
    V;
  if (t[8] !== te || t[9] !== m || t[10] !== z || t[11] !== P?.currency) {
    let e = z === 0 ? P?.currency?.toUpperCase() : `USD`;
    ((V =
      te != null && te < 0 && e != null
        ? Ce({
            intl: m,
            amount: -te / 10 ** Pe({ intl: m, currencyCode: e }),
            currencyCode: e,
          })
        : null),
      (t[8] = te),
      (t[9] = m),
      (t[10] = z),
      (t[11] = P?.currency),
      (t[12] = V));
  } else V = t[12];
  let U = V,
    W;
  t[13] !== r || t[14] !== p || t[15] !== a
    ? ((W = function () {
        return p.get(B) === r && p.get(le) === a;
      }),
      (t[13] = r),
      (t[14] = p),
      (t[15] = a),
      (t[16] = W))
    : (W = t[16]);
  let G = W,
    K;
  t[17] !== G || t[18] !== C || t[19] !== p || t[20] !== f || t[21] !== w
    ? ((K = function (e) {
        G() &&
          i(p, Ke, {
            action: e,
            uiVariant: C ? `redesigned` : `legacy`,
            entryPoint: f == null ? `onboarding` : `settings`,
            step: w === `transfer` ? `confirmation` : `choice`,
          });
      }),
      (t[17] = G),
      (t[18] = C),
      (t[19] = p),
      (t[20] = f),
      (t[21] = w),
      (t[22] = K))
    : (K = t[22]);
  let q = K,
    J;
  t[23] !== r ||
  t[24] !== G ||
  t[25] !== O ||
  t[26] !== p ||
  t[27] !== f ||
  t[28] !== A
    ? ((J = async function () {
        if (!(O || A || !G())) {
          if (f != null) {
            f.onCancel();
            return;
          }
          (k(!0), N(null));
          try {
            await fe(p, r, We);
          } catch {
            N(
              (0, yt.jsx)(T, {
                id: `personalMigration.dismiss.error`,
                defaultMessage: `Couldn’t save your choice. Please try again.`,
                description: `Error in the optional migration dialog when saving dismissal or the choice to keep personal data separate fails; the dialog remains open for retry`,
              }),
            );
          }
          k(!1);
        }
      }),
      (t[23] = r),
      (t[24] = G),
      (t[25] = O),
      (t[26] = p),
      (t[27] = f),
      (t[28] = A),
      (t[29] = J))
    : (J = t[29]);
  let Y = J,
    ne;
  t[30] !== r ||
  t[31] !== y ||
  t[32] !== m ||
  t[33] !== G ||
  t[34] !== u ||
  t[35] !== d ||
  t[36] !== O ||
  t[37] !== p ||
  t[38] !== f ||
  t[39] !== b ||
  t[40] !== A ||
  t[41] !== a
    ? ((ne = async function () {
        if (O || !G()) return;
        (k(!0), N(null));
        let e = x(b, `279671486`),
          t = A;
        u(!0);
        let i = (0, yt.jsx)(T, {
          id: `personalMigration.transfer.error`,
          defaultMessage: `Couldn’t start the transfer. Please try again.`,
          description: `Error in the final personal-data transfer confirmation when the migration request fails; the user can retry or go back without dismissing onboarding`,
        });
        try {
          if (!t) {
            if (
              !(
                await o.safePost(`/accounts/transfer`, {
                  additionalHeaders: { "ChatGPT-Account-ID": r },
                  requestBody: {
                    workspace_id: r,
                    migration_trigger:
                      f == null ? `modal-optional` : `settings`,
                  },
                  expectedErrorStatuses: [401, 403, 404, 409, 503],
                })
              ).success
            ) {
              (u(!1), N(i), k(!1));
              return;
            }
            if (((t = !0), M(!0), !G())) {
              k(!1);
              return;
            }
            if (e) {
              let e = `${a}:${r}`;
              (ze(e), p.set(Be, e));
            }
            if (f != null || e) {
              (f != null && !e && ft(p, m),
                d(),
                f ?? fe(p, r, We).catch(gt),
                _(`accounts-check`).then(() => {
                  if (G())
                    return Promise.all([
                      p.queryClient.invalidateQueries({
                        queryKey: [`accounts`],
                      }),
                      p.queryClient.invalidateQueries({ queryKey: n }),
                    ]);
                }));
              return;
            }
            await o
              .safePost(`/settings/announcement_viewed`, {
                additionalHeaders: { "ChatGPT-Account-ID": r },
                parameters: { query: { announcement_id: We } },
              })
              .catch(ht);
          }
          if (!G()) {
            k(!1);
            return;
          }
          let s = new URL(y, window.location.origin);
          (s.searchParams.set(`refresh_account`, `true`),
            s.searchParams.set(`account_switch`, `true`),
            s.searchParams.set(`_tm`, `account_transfer_started`),
            s.searchParams.set(`migration_workspace_id`, r),
            await Fe(s.toString()));
        } catch (e) {
          let n = e;
          t
            ? N(
                (0, yt.jsx)(T, {
                  id: `personalMigration.refresh.error`,
                  defaultMessage: `Your migration has started, but the workspace couldn’t refresh. Try refreshing again.`,
                  description: `Error after the transfer was accepted but browser refresh failed. Retrying only refreshes the destination workspace; it does not start another migration.`,
                }),
              )
            : n instanceof se &&
                [401, 403, 503].includes(n.status) &&
                n.diagnosticError instanceof he
              ? N(n.diagnosticError.message)
              : N(i);
        }
        (t || u(!1), k(!1));
      }),
      (t[30] = r),
      (t[31] = y),
      (t[32] = m),
      (t[33] = G),
      (t[34] = u),
      (t[35] = d),
      (t[36] = O),
      (t[37] = p),
      (t[38] = f),
      (t[39] = b),
      (t[40] = A),
      (t[41] = a),
      (t[42] = ne))
    : (ne = t[42]);
  let re = ne,
    ie = null;
  if (ee != null) {
    let e;
    (t[43] === ee
      ? (e = t[44])
      : ((e = (0, yt.jsx)(Me, {
          type: `error`,
          variant: `callout`,
          role: `alert`,
          content: ee,
        })),
        (t[43] = ee),
        (t[44] = e)),
      (ie = e));
  } else if (I && w === `transfer`) {
    let e, n;
    t[45] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, yt.jsx)(T, {
          id: `personalMigration.wallet.error`,
          defaultMessage: `Your Wallet balance couldn’t be loaded. Any remaining personal Wallet balance won’t transfer to this workspace.`,
          description: `Warning in transfer confirmation when the balance request fails. The amount is unknown, but remaining personal Wallet credit will not transfer.`,
        })),
        (n = (0, yt.jsx)(T, {
          id: `personalMigration.wallet.retry`,
          defaultMessage: `Retry`,
          description: `Retries loading the personal Wallet balance before confirming migration`,
        })),
        (t[45] = e),
        (t[46] = n))
      : ((e = t[45]), (n = t[46]));
    let r;
    (t[47] !== q || t[48] !== L
      ? ((r = (0, yt.jsx)(Me, {
          type: `warning`,
          variant: `callout`,
          content: e,
          primaryCtaText: n,
          onPrimaryCtaClick: () => {
            (q(Z.CHATGPT_PERSONAL_MIGRATION_ACTION_WALLET_RETRY), L());
          },
        })),
        (t[47] = q),
        (t[48] = L),
        (t[49] = r))
      : (r = t[49]),
      (ie = r));
  }
  let ae = f != null || C ? it : Je,
    oe = f != null,
    ce = !A && F,
    de,
    pe;
  t[50] === q
    ? ((de = t[51]), (pe = t[52]))
    : ((de = () => {
        (q(Z.CHATGPT_PERSONAL_MIGRATION_ACTION_CONTINUE_TRANSFER),
          N(null),
          E(`transfer`));
      }),
      (pe = () => {
        (q(Z.CHATGPT_PERSONAL_MIGRATION_ACTION_BACK), N(null), E(`initial`));
      }),
      (t[50] = q),
      (t[51] = de),
      (t[52] = pe));
  let ge;
  t[53] !== Y || t[54] !== q
    ? ((ge = (e) => {
        (q(
          e === `start-fresh`
            ? Z.CHATGPT_PERSONAL_MIGRATION_ACTION_CONTINUE_KEEP_SEPARATE
            : e === `cancel`
              ? Z.CHATGPT_PERSONAL_MIGRATION_ACTION_CANCEL
              : Z.CHATGPT_PERSONAL_MIGRATION_ACTION_DISMISS,
        ),
          Y());
      }),
      (t[53] = Y),
      (t[54] = q),
      (t[55] = ge))
    : (ge = t[55]);
  let _e;
  t[56] !== re || t[57] !== q || t[58] !== A
    ? ((_e = () => {
        D.current ||
          (q(
            A
              ? Z.CHATGPT_PERSONAL_MIGRATION_ACTION_REFRESH
              : Z.CHATGPT_PERSONAL_MIGRATION_ACTION_CONFIRM_TRANSFER,
          ),
          (D.current = !0),
          re().finally(() => {
            D.current = !1;
          }));
      }),
      (t[56] = re),
      (t[57] = q),
      (t[58] = A),
      (t[59] = _e))
    : (_e = t[59]);
  let X, ye;
  t[60] === q
    ? ((X = t[61]), (ye = t[62]))
    : ((X = (e) => {
        q(
          e === `transfer`
            ? Z.CHATGPT_PERSONAL_MIGRATION_ACTION_SELECT_TRANSFER
            : Z.CHATGPT_PERSONAL_MIGRATION_ACTION_SELECT_KEEP_SEPARATE,
        );
      }),
      (ye = () => {
        q(Z.CHATGPT_PERSONAL_MIGRATION_ACTION_LEARN_MORE_CLICKED);
      }),
      (t[60] = q),
      (t[61] = X),
      (t[62] = ye));
  let be;
  return (
    t[63] !== ae ||
    t[64] !== ie ||
    t[65] !== U ||
    t[66] !== c ||
    t[67] !== O ||
    t[68] !== w ||
    t[69] !== oe ||
    t[70] !== ce ||
    t[71] !== de ||
    t[72] !== pe ||
    t[73] !== ge ||
    t[74] !== _e ||
    t[75] !== X ||
    t[76] !== ye ||
    t[77] !== A
      ? ((be = (0, yt.jsx)(ae, {
          isBusinessOwner: c,
          fromSettings: oe,
          step: w,
          formattedPersonalWalletBalance: U,
          pending: O,
          loadingBalance: ce,
          transferAccepted: A,
          error: ie,
          onTransfer: de,
          onBack: pe,
          onClose: ge,
          onConfirm: _e,
          onChoiceChange: X,
          onLearnMore: ye,
        })),
        (t[63] = ae),
        (t[64] = ie),
        (t[65] = U),
        (t[66] = c),
        (t[67] = O),
        (t[68] = w),
        (t[69] = oe),
        (t[70] = ce),
        (t[71] = de),
        (t[72] = pe),
        (t[73] = ge),
        (t[74] = _e),
        (t[75] = X),
        (t[76] = ye),
        (t[77] = A),
        (t[78] = be))
      : (be = t[78]),
    be
  );
}
function ht() {}
function gt() {}
var _t, vt, yt;
function bt() {
  return (bt = e(() => {
    ((_t = X()),
      je(),
      qe(),
      Y(),
      (vt = W()),
      E(),
      I(),
      c(),
      _e(),
      de(),
      f(),
      G(),
      V(),
      Ae(),
      z(),
      v(),
      De(),
      Ie(),
      p(),
      ae(),
      Ge(),
      $e(),
      lt(),
      dt(),
      He(),
      Ve(),
      pt(),
      (yt = J()));
  }))();
}
var xt = t({ PersonalMigrationAnnouncementHost: () => St });
function St(e) {
  let t = (0, Dt.c)(10),
    { children: n } = e,
    { authMethod: r, accountId: i, userId: a } = s(),
    o = Se(B);
  if (r !== `chatgpt` || i == null || a == null) return n;
  if (i !== o) return null;
  let c;
  t[0] === i
    ? (c = t[1])
    : ((c = (0, kt.jsx)(Tt, { accountId: i })), (t[0] = i), (t[1] = c));
  let l = `${a}:${i}`,
    u;
  t[2] !== i || t[3] !== n || t[4] !== l || t[5] !== a
    ? ((u = (0, kt.jsx)(Ct, { accountId: i, userId: a, children: n }, l)),
      (t[2] = i),
      (t[3] = n),
      (t[4] = l),
      (t[5] = a),
      (t[6] = u))
    : (u = t[6]);
  let d;
  return (
    t[7] !== c || t[8] !== u
      ? ((d = (0, kt.jsxs)(kt.Fragment, { children: [c, u] })),
        (t[7] = c),
        (t[8] = u),
        (t[9] = d))
      : (d = t[9]),
    d
  );
}
function Ct(e) {
  let t = (0, Dt.c)(6),
    { accountId: n, userId: r, children: i } = e,
    [a, o] = (0, Ot.useState)(!1),
    [s, c] = (0, Ot.useState)(null),
    { data: l, isError: u } = Se(pe);
  if (a || (s == null && u)) return i;
  if (s == null && l == null) return null;
  if (
    s == null &&
    !l?.eligibleAnnouncements?.includes(`oai/apps/hasSeenMigrationOnboarding`)
  )
    return i;
  let d;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = () => o(!0)), (t[0] = d))
    : (d = t[0]);
  let f;
  return (
    t[1] !== n || t[2] !== s || t[3] !== i || t[4] !== r
      ? ((f = (0, kt.jsx)(wt, {
          accountId: n,
          userId: r,
          activeTransferAccounts: s,
          onActiveTransferChange: c,
          onTransferStarted: d,
          children: i,
        })),
        (t[1] = n),
        (t[2] = s),
        (t[3] = i),
        (t[4] = r),
        (t[5] = f))
      : (f = t[5]),
    f
  );
}
function wt(e) {
  let t = (0, Dt.c)(19),
    {
      accountId: n,
      userId: i,
      activeTransferAccounts: a,
      onActiveTransferChange: o,
      onTransferStarted: s,
      children: c,
    } = e,
    { data: l, isError: u } = H(m, n),
    d = H(r, `3283824397`),
    f = H(r, `1439503871`),
    p = Se(ge),
    h = l?.accounts[n]?.account.account_residency_region;
  if (a == null && u) return c;
  if (
    a == null &&
    (l == null || (h != null && h !== `` && h !== `no_constraint` && p))
  )
    return null;
  let g;
  t[0] !== n || t[1] !== l || t[2] !== a || t[3] !== d || t[4] !== f
    ? ((g = a ?? (l == null ? null : Ue(l, n, d, f))),
      (t[0] = n),
      (t[1] = l),
      (t[2] = a),
      (t[3] = d),
      (t[4] = f),
      (t[5] = g))
    : (g = t[5]);
  let _ = g;
  if (_ == null) return c;
  let v;
  t[6] !== _ || t[7] !== o
    ? ((v = (e) => {
        o(e ? _ : null);
      }),
      (t[6] = _),
      (t[7] = o),
      (t[8] = v))
    : (v = t[8]);
  let y;
  t[9] !== _.destination.account_user_role || t[10] !== _.destination.plan_type
    ? ((y =
        _.destination.account_user_role === `account-owner` &&
        ce(_.destination.plan_type)),
      (t[9] = _.destination.account_user_role),
      (t[10] = _.destination.plan_type),
      (t[11] = y))
    : (y = t[11]);
  let b;
  return (
    t[12] !== n ||
    t[13] !== _.personalAccountId ||
    t[14] !== s ||
    t[15] !== v ||
    t[16] !== y ||
    t[17] !== i
      ? ((b = (0, kt.jsx)(mt, {
          accountId: n,
          userId: i,
          personalAccountId: _.personalAccountId,
          onTransferStarted: s,
          onTransferActiveChange: v,
          isBusinessOwner: y,
        })),
        (t[12] = n),
        (t[13] = _.personalAccountId),
        (t[14] = s),
        (t[15] = v),
        (t[16] = y),
        (t[17] = i),
        (t[18] = b))
      : (b = t[18]),
    b
  );
}
function Tt(e) {
  let t = (0, Dt.c)(7),
    { accountId: n } = e,
    r = ue(l),
    i = j(),
    [a, o] = K(),
    s,
    c;
  return (
    t[0] !== n || t[1] !== i || t[2] !== r || t[3] !== a || t[4] !== o
      ? ((s = () => {
          a.get(`_tm`) === `account_transfer_started` &&
            a.get(`migration_workspace_id`) === n &&
            (ft(r, i), o(Et, { replace: !0 }));
        }),
        (c = [n, i, r, a, o]),
        (t[0] = n),
        (t[1] = i),
        (t[2] = r),
        (t[3] = a),
        (t[4] = o),
        (t[5] = s),
        (t[6] = c))
      : ((s = t[5]), (c = t[6])),
    (0, Ot.useEffect)(s, c),
    null
  );
}
function Et(e) {
  return (e.delete(`_tm`), e.delete(`migration_workspace_id`), e);
}
var Dt, Ot, kt;
function At() {
  return (At = e(() => {
    ((Dt = X()),
      Y(),
      (Ot = W()),
      E(),
      I(),
      O(),
      N(),
      G(),
      v(),
      k(),
      ie(),
      Ge(),
      bt(),
      pt(),
      (kt = J()));
  }))();
}
export { At as n, xt as t };
//# sourceMappingURL=announcement-host-17d2c05b181a.js.map
