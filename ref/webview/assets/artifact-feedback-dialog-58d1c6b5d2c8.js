import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  GS as n,
  HMt as r,
  Hcn as i,
  JS as a,
  KS as o,
  ME as s,
  MS as ee,
  Mst as te,
  NS as c,
  Nin as l,
  Nst as u,
  Oin as d,
  PE as f,
  Rin as ne,
  Ry as re,
  US as ie,
  Ucn as p,
  WMt as ae,
  WS as oe,
  YS as m,
  ZS as se,
  cC as h,
  cfn as ce,
  dw as g,
  eC as le,
  eln as ue,
  oC as de,
  pC as _,
  qS as fe,
  r6 as pe,
  sfn as me,
  tC as v,
  uw as y,
  vtt as he,
  zy as b,
} from "./app-shared-122c56612a72.js";
import {
  BO as x,
  Jln as ge,
  RO as S,
  VO as _e,
  Yln as C,
  zO as ve,
} from "./app-initial-69cd8dbddec5.js";
import { n as w, t as ye } from "./feedback-legal-notice-85c1b33cf6c2.js";
function be(e) {
  let t = (0, Ce.c)(69),
    { artifacts: r, onClose: c, onSubmit: u, showArtifactSelector: d } = e,
    f = d !== void 0 && d,
    p = ne(),
    [m, ce] = (0, T.useState)(r?.[0]),
    g = ae(`2303743841`),
    ue = ae(`3569283526`),
    [_, me] = (0, T.useState)(null),
    v;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = []), (t[0] = v))
    : (v = t[0]);
  let [y, he] = (0, T.useState)(v),
    [b, x] = (0, T.useState)(null),
    [S, _e] = (0, T.useState)(``),
    [C, ve] = (0, T.useState)(!0),
    [w, be] = (0, T.useState)(!0),
    [O, De] = (0, T.useState)(!1),
    k = ue && (m?.allowArtifactAttachment ?? !0),
    A;
  t[1] !== C ||
  t[2] !== k ||
  t[3] !== g ||
  t[4] !== S ||
  t[5] !== w ||
  t[6] !== y ||
  t[7] !== O ||
  t[8] !== c ||
  t[9] !== u ||
  t[10] !== _ ||
  t[11] !== m ||
  t[12] !== b
    ? ((A = async (e) => {
        if ((e.preventDefault(), _ == null || O)) return;
        De(!0);
        let t = !1;
        (await (async () => {
          let e = {
            attachArtifact: k && C,
            details: S.trim(),
            includeLogs: g && w,
            influences: y,
            rating: _,
            timeSaved: b,
          };
          t = m == null ? await u(e) : await u(e, m);
        })().finally(() => {
          De(!1);
        }),
          t && c());
      }),
      (t[1] = C),
      (t[2] = k),
      (t[3] = g),
      (t[4] = S),
      (t[5] = w),
      (t[6] = y),
      (t[7] = O),
      (t[8] = c),
      (t[9] = u),
      (t[10] = _),
      (t[11] = m),
      (t[12] = b),
      (t[13] = A))
    : (A = t[13]);
  let Oe = A,
    j;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = { "aria-describedby": void 0 }), (t[14] = j))
    : (j = t[14]);
  let M;
  t[15] === c
    ? (M = t[16])
    : ((M = (e) => {
        e || c();
      }),
      (t[15] = c),
      (t[16] = M));
  let N;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, E.jsx)(o, {
        children: (0, E.jsx)(n, {
          title: (0, E.jsx)(le, {
            children: (0, E.jsx)(l, {
              id: `artifactFeedback.title`,
              defaultMessage: `Help our team improve ChatGPT`,
              description: `Title of the artifact preview feedback survey dialog`,
            }),
          }),
          titleSize: `dialog`,
        }),
      })),
      (t[17] = N))
    : (N = t[17]);
  let P;
  t[18] !== r || t[19] !== m || t[20] !== f
    ? ((P =
        r != null && (r.length > 1 || f) && m != null
          ? (0, E.jsxs)(a, {
              className: `justify-between`,
              children: [
                (0, E.jsx)(`label`, {
                  id: `artifact-feedback-target-label`,
                  className: `text-sm font-medium select-none`,
                  htmlFor: `artifact-feedback-target`,
                  children: (0, E.jsx)(l, {
                    id: `artifactFeedback.artifact.label`,
                    defaultMessage: `Artifact`,
                    description: `Label for selecting the generated artifact that a feedback survey is about`,
                  }),
                }),
                (0, E.jsx)(de, {
                  align: `end`,
                  contentWidth: `menuWide`,
                  triggerButton: (0, E.jsxs)(s, {
                    id: `artifact-feedback-target`,
                    className: `max-w-full min-w-0`,
                    "aria-labelledby": `artifact-feedback-target-label artifact-feedback-target-value`,
                    color: `outline`,
                    size: `toolbar`,
                    children: [
                      (0, E.jsx)(Se, {
                        id: `artifact-feedback-target-value`,
                        artifact: m,
                      }),
                      (0, E.jsx)(ee, {
                        "aria-hidden": !0,
                        className: `icon-2xs shrink-0 text-tertiary`,
                      }),
                    ],
                  }),
                  children: r.map((e) =>
                    (0, E.jsx)(
                      h.Item,
                      {
                        rightIconAsset: e === m ? te : void 0,
                        onSelect: () => ce(e),
                        children: (0, E.jsx)(Se, { artifact: e }),
                      },
                      e.path ?? e.label,
                    ),
                  ),
                }),
              ],
            })
          : null),
      (t[18] = r),
      (t[19] = m),
      (t[20] = f),
      (t[21] = P))
    : (P = t[21]);
  let F;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, E.jsx)(`legend`, {
        className: `mb-2 text-sm font-medium`,
        children: (0, E.jsx)(l, {
          id: `artifactFeedback.rating.question`,
          defaultMessage: `How does the experience of making this file compare to what you would’ve made yourself?`,
          description: `Survey question asking the user to compare an artifact created with ChatGPT against work they would have created themselves`,
        }),
      })),
      (t[22] = F))
    : (F = t[22]);
  let I;
  t[23] === _
    ? (I = t[24])
    : ((I = we.map((e) => {
        let t = _ === e;
        return (0, E.jsxs)(
          `label`,
          {
            className: `flex cursor-interaction items-center gap-2`,
            children: [
              (0, E.jsx)(`input`, {
                className: `peer sr-only`,
                checked: t,
                name: `artifact-feedback-rating`,
                required: !0,
                type: `radio`,
                value: e,
                onChange: () => {
                  (me(e), e !== `better` && x(null));
                },
              }),
              (0, E.jsx)(`span`, {
                "aria-hidden": !0,
                className: i(
                  `flex size-4 shrink-0 items-center justify-center rounded-full border peer-focus-visible:outline-2 peer-focus-visible:outline-offset-0 peer-focus-visible:outline-ring`,
                  t
                    ? `border-text-emphasis bg-text-emphasis`
                    : `border-codex-radio-inactive`,
                ),
                children: t
                  ? (0, E.jsx)(`span`, {
                      className: `size-2 rounded-full bg-surface`,
                    })
                  : null,
              }),
              (0, E.jsx)(`span`, {
                className: `text-sm`,
                children: (0, E.jsx)(l, { ...D[e] }),
              }),
            ],
          },
          e,
        );
      })),
      (t[23] = _),
      (t[24] = I));
  let L;
  t[25] === I
    ? (L = t[26])
    : ((L = (0, E.jsxs)(`fieldset`, {
        className: `flex flex-col gap-2 select-none`,
        children: [F, I],
      })),
      (t[25] = I),
      (t[26] = L));
  let R;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, E.jsx)(`legend`, {
        className: `mb-2 text-sm font-medium`,
        children: (0, E.jsx)(l, {
          id: `artifactFeedback.influences.question`,
          defaultMessage: `What influenced your rating? (optional)`,
          description: `Survey question introducing the optional, multiple-select reasons behind an artifact preview feedback rating`,
        }),
      })),
      (t[27] = R))
    : (R = t[27]);
  let z;
  t[28] === y
    ? (z = t[29])
    : ((z = Te.map((e) => {
        let t = y.includes(e);
        return (0, E.jsx)(
          `button`,
          {
            type: `button`,
            role: `checkbox`,
            "aria-checked": t,
            className: i(
              `border-default cursor-interaction flex items-center gap-1 rounded-full border px-3 py-1`,
              `focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-2`,
              t
                ? `bg-primary-solid text-primary-solid`
                : `text-default hover:bg-surface-elevated/60`,
            ),
            onClick: () => {
              (he((t) =>
                t.includes(e) ? t.filter((t) => t !== e) : [...t, e],
              ),
                e === `time_saved` && t && x(null));
            },
            children: (0, E.jsx)(l, { ...D[e] }),
          },
          e,
        );
      })),
      (t[28] = y),
      (t[29] = z));
  let B;
  t[30] === z
    ? (B = t[31])
    : ((B = (0, E.jsxs)(`fieldset`, {
        className: `mt-2 flex flex-col gap-2 select-none`,
        children: [
          R,
          (0, E.jsx)(`div`, { className: `flex flex-wrap gap-2`, children: z }),
        ],
      })),
      (t[30] = z),
      (t[31] = B));
  let V;
  t[32] !== y || t[33] !== _ || t[34] !== b
    ? ((V =
        _ === `better` && y.includes(`time_saved`)
          ? (0, E.jsxs)(fe, {
              className: `mt-2`,
              children: [
                (0, E.jsx)(`label`, {
                  id: `artifact-feedback-time-saved-label`,
                  className: `text-sm font-medium select-none`,
                  htmlFor: `artifact-feedback-time-saved`,
                  children: (0, E.jsx)(l, {
                    id: `artifactFeedback.timeSaved.question`,
                    defaultMessage: `How much time did ChatGPT save you on this file? (optional)`,
                    description: `Question in the artifact feedback survey asking how much time the user saved creating this file with ChatGPT compared with making it themselves; answering is optional`,
                  }),
                }),
                (0, E.jsx)(de, {
                  align: `start`,
                  contentWidth: `menuWide`,
                  triggerButton: (0, E.jsxs)(s, {
                    id: `artifact-feedback-time-saved`,
                    className: `max-w-full min-w-0`,
                    "aria-labelledby": `artifact-feedback-time-saved-label artifact-feedback-time-saved-value`,
                    color: `outline`,
                    size: `toolbar`,
                    children: [
                      (0, E.jsx)(`span`, {
                        id: `artifact-feedback-time-saved-value`,
                        className: `min-w-0 truncate`,
                        children: (0, E.jsx)(l, {
                          ...D[b ?? `timeSavedPlaceholder`],
                        }),
                      }),
                      (0, E.jsx)(pe, { className: `text-tertiary` }),
                    ],
                  }),
                  children: (0, E.jsxs)(h.RadioGroup, {
                    value: b ?? ``,
                    children: [
                      (0, E.jsx)(h.RadioItem, {
                        value: ``,
                        onSelect: () => x(null),
                        children: (0, E.jsx)(l, { ...D.timeSavedPlaceholder }),
                      }),
                      Ee.map((e) =>
                        (0, E.jsx)(
                          h.RadioItem,
                          {
                            value: e,
                            onSelect: () => x(e),
                            children: (0, E.jsx)(l, { ...D[e] }),
                          },
                          e,
                        ),
                      ),
                    ],
                  }),
                }),
              ],
            })
          : null),
      (t[32] = y),
      (t[33] = _),
      (t[34] = b),
      (t[35] = V))
    : (V = t[35]);
  let H;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, E.jsx)(`label`, {
        htmlFor: `artifact-feedback-details`,
        className: `text-sm font-medium select-none`,
        children: (0, E.jsx)(l, {
          id: `artifactFeedback.details.question`,
          defaultMessage: `How else could we improve? (optional)`,
          description: `Label introducing the optional freeform text field in the artifact preview feedback survey`,
        }),
      })),
      (t[36] = H))
    : (H = t[36]);
  let U;
  t[37] === p
    ? (U = t[38])
    : ((U = p.formatMessage({
        id: `artifactFeedback.details.placeholder`,
        defaultMessage: `Share details`,
        description: `Placeholder for the optional written feedback field in the artifact preview feedback survey`,
      })),
      (t[37] = p),
      (t[38] = U));
  let W;
  t[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (e) => _e(e.target.value)), (t[39] = W))
    : (W = t[39]);
  let G;
  t[40] !== S || t[41] !== U
    ? ((G = (0, E.jsxs)(fe, {
        className: `mt-2`,
        children: [
          H,
          (0, E.jsx)(ge, {
            id: `artifact-feedback-details`,
            name: `artifact-feedback-details`,
            placeholder: U,
            value: S,
            onChange: W,
            onKeyDown: xe,
          }),
        ],
      })),
      (t[40] = S),
      (t[41] = U),
      (t[42] = G))
    : (G = t[42]);
  let K;
  t[43] !== C || t[44] !== k
    ? ((K = k
        ? (0, E.jsxs)(a, {
            className: `relative text-default select-none`,
            children: [
              (0, E.jsx)(re, {
                id: `artifact-feedback-attach-artifact`,
                checked: C,
                onCheckedChange: ve,
              }),
              (0, E.jsx)(`label`, {
                htmlFor: `artifact-feedback-attach-artifact`,
                children: (0, E.jsx)(l, {
                  id: `artifactFeedback.attachArtifact.label`,
                  defaultMessage: `Attach created file to feedback`,
                  description: `Label for a checkbox that controls whether the currently previewed artifact file is attached to a feedback submission`,
                }),
              }),
            ],
          })
        : null),
      (t[43] = C),
      (t[44] = k),
      (t[45] = K))
    : (K = t[45]);
  let q;
  t[46] !== g || t[47] !== w
    ? ((q = g
        ? (0, E.jsxs)(a, {
            className: `relative text-default select-none`,
            children: [
              (0, E.jsx)(re, {
                id: `artifact-feedback-include-logs`,
                checked: w,
                onCheckedChange: be,
              }),
              (0, E.jsx)(`label`, {
                htmlFor: `artifact-feedback-include-logs`,
                children: (0, E.jsx)(l, {
                  id: `feedback.dialog.includeLogsLabel`,
                  defaultMessage: `Include current ChatGPT session logs`,
                  description: `Label for the checkbox that toggles including session logs`,
                }),
              }),
            ],
          })
        : null),
      (t[46] = g),
      (t[47] = w),
      (t[48] = q))
    : (q = t[48]);
  let J;
  t[49] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((J = (0, E.jsx)(ye, {})), (t[49] = J))
    : (J = t[49]);
  let Y;
  t[50] !== L ||
  t[51] !== B ||
  t[52] !== V ||
  t[53] !== G ||
  t[54] !== K ||
  t[55] !== q ||
  t[56] !== P
    ? ((Y = (0, E.jsx)(o, {
        children: (0, E.jsxs)(fe, {
          className: `gap-4`,
          children: [P, L, B, V, G, K, q, J],
        }),
      })),
      (t[50] = L),
      (t[51] = B),
      (t[52] = V),
      (t[53] = G),
      (t[54] = K),
      (t[55] = q),
      (t[56] = P),
      (t[57] = Y))
    : (Y = t[57]);
  let ke = _ == null,
    X;
  t[58] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((X = (0, E.jsx)(l, {
        id: `artifactFeedback.submit`,
        defaultMessage: `Submit`,
        description: `Primary action that submits the artifact preview feedback survey`,
      })),
      (t[58] = X))
    : (X = t[58]);
  let Z;
  t[59] !== O || t[60] !== ke
    ? ((Z = (0, E.jsx)(o, {
        children: (0, E.jsx)(oe, {
          expandSingleButton: !1,
          children: (0, E.jsx)(s, {
            color: `primary`,
            disabled: ke,
            loading: O,
            type: `submit`,
            children: X,
          }),
        }),
      })),
      (t[59] = O),
      (t[60] = ke),
      (t[61] = Z))
    : (Z = t[61]);
  let Q;
  t[62] !== Oe || t[63] !== Y || t[64] !== Z
    ? ((Q = (0, E.jsxs)(ie, {
        as: `form`,
        className: `gap-2`,
        onSubmit: Oe,
        children: [N, Y, Z],
      })),
      (t[62] = Oe),
      (t[63] = Y),
      (t[64] = Z),
      (t[65] = Q))
    : (Q = t[65]);
  let $;
  return (
    t[66] !== Q || t[67] !== M
      ? (($ = (0, E.jsx)(se, {
          open: !0,
          size: `wide`,
          contentProps: j,
          onOpenChange: M,
          children: Q,
        })),
        (t[66] = Q),
        (t[67] = M),
        (t[68] = $))
      : ($ = t[68]),
    $
  );
}
function xe(e) {
  e.key === `Enter` &&
    (e.metaKey || e.ctrlKey) &&
    (e.preventDefault(), e.currentTarget.form?.requestSubmit());
}
function Se(e) {
  let t = (0, Ce.c)(12),
    { id: n, artifact: r } = e,
    i;
  if (r.path == null) {
    let e = r.artifactType === `slides` ? `file.pptx` : `file.xlsx`,
      n;
    (t[0] === e
      ? (n = t[1])
      : ((n = (0, E.jsx)(y, { fileName: e, mimeType: void 0, size: 16 })),
        (t[0] = e),
        (t[1] = n)),
      (i = n));
  } else if (r.allowArtifactAttachment) {
    let e;
    (t[2] === r.path
      ? (e = t[3])
      : ((e = (0, E.jsx)(x, { iconClassName: `icon-xs`, path: r.path })),
        (t[2] = r.path),
        (t[3] = e)),
      (i = e));
  } else {
    let e = r.artifactType === `slides` ? `presentation` : r.artifactType,
      n;
    (t[4] === e
      ? (n = t[5])
      : ((n = (0, E.jsx)(S, {
          className: `icon-xs shrink-0`,
          resourceKind: e,
        })),
        (t[4] = e),
        (t[5] = n)),
      (i = n));
  }
  let a;
  t[6] === r.label
    ? (a = t[7])
    : ((a = (0, E.jsx)(`span`, { className: `truncate`, children: r.label })),
      (t[6] = r.label),
      (t[7] = a));
  let o;
  return (
    t[8] !== i || t[9] !== n || t[10] !== a
      ? ((o = (0, E.jsxs)(`span`, {
          id: n,
          className: `flex min-w-0 items-center gap-2`,
          children: [i, a],
        })),
        (t[8] = i),
        (t[9] = n),
        (t[10] = a),
        (t[11] = o))
      : (o = t[11]),
    o
  );
}
var Ce, T, E, we, Te, Ee, D;
function O() {
  return (O = e(() => {
    ((Ce = me()),
      u(),
      p(),
      (T = ce()),
      d(),
      f(),
      b(),
      v(),
      m(),
      _(),
      he(),
      C(),
      w(),
      g(),
      c(),
      ve(),
      r(),
      _e(),
      (E = ue()),
      (we = [`better`, `same`, `worse`]),
      (Te = [`content`, `visual_quality`, `time_saved`, `other`]),
      (Ee = [
        `under_15_minutes`,
        `15_to_under_60_minutes`,
        `1_to_under_4_hours`,
        `4_to_under_8_hours`,
        `8_hours_or_more`,
      ]),
      (D = t({
        better: {
          id: `artifactFeedback.rating.better`,
          defaultMessage: `Better than what I would’ve made`,
          description: `Artifact preview survey rating indicating ChatGPT produced a better file than the user would have made themselves`,
        },
        same: {
          id: `artifactFeedback.rating.same`,
          defaultMessage: `About the same`,
          description: `Artifact preview survey rating indicating ChatGPT produced a file comparable to what the user would have made themselves`,
        },
        worse: {
          id: `artifactFeedback.rating.worse`,
          defaultMessage: `Worse than what I would’ve made`,
          description: `Artifact preview survey rating indicating ChatGPT produced a worse file than the user would have made themselves`,
        },
        content: {
          id: `artifactFeedback.influences.content`,
          defaultMessage: `Content`,
          description: `Selectable artifact feedback survey reason indicating the file's content influenced the user's rating`,
        },
        visual_quality: {
          id: `artifactFeedback.influences.visualQuality`,
          defaultMessage: `Visual quality`,
          description: `Selectable artifact feedback survey reason indicating the file's appearance influenced the user's rating`,
        },
        time_saved: {
          id: `artifactFeedback.influences.timeSaved`,
          defaultMessage: `Time saved`,
          description: `Selectable artifact feedback survey reason indicating the amount of time saved influenced the user's rating`,
        },
        other: {
          id: `artifactFeedback.influences.other`,
          defaultMessage: `Other`,
          description: `Selectable artifact feedback survey reason for an influence not covered by the other available categories`,
        },
        timeSavedPlaceholder: {
          id: `artifactFeedback.timeSaved.placeholder`,
          defaultMessage: `Select an estimate`,
          description: `Placeholder in the artifact feedback survey's optional time-saved dropdown; selecting this again clears the answer`,
        },
        under_15_minutes: {
          id: `artifactFeedback.timeSaved.option.under15Minutes`,
          defaultMessage: `Less than 15 minutes`,
          description: `Time-saved option in the artifact feedback survey meaning that ChatGPT saved the user more than zero but less than 15 minutes creating this file`,
        },
        "15_to_under_60_minutes": {
          id: `artifactFeedback.timeSaved.option.15ToUnder60Minutes`,
          defaultMessage: `15 minutes to under 1 hour`,
          description: `Time-saved option in the artifact feedback survey meaning that ChatGPT saved the user at least 15 minutes but less than 1 hour creating this file`,
        },
        "1_to_under_4_hours": {
          id: `artifactFeedback.timeSaved.option.1ToUnder4Hours`,
          defaultMessage: `1 to under 4 hours`,
          description: `Time-saved option in the artifact feedback survey meaning that ChatGPT saved the user at least 1 hour but less than 4 hours creating this file`,
        },
        "4_to_under_8_hours": {
          id: `artifactFeedback.timeSaved.option.4ToUnder8Hours`,
          defaultMessage: `4 to under 8 hours`,
          description: `Time-saved option in the artifact feedback survey meaning that ChatGPT saved the user at least 4 hours but less than 8 hours creating this file`,
        },
        "8_hours_or_more": {
          id: `artifactFeedback.timeSaved.option.8HoursOrMore`,
          defaultMessage: `8 hours or more`,
          description: `Time-saved option in the artifact feedback survey meaning that ChatGPT saved the user at least 8 hours creating this file`,
        },
      })));
  }))();
}
O();
export { be as ArtifactFeedbackDialog };
//# sourceMappingURL=artifact-feedback-dialog-58d1c6b5d2c8.js.map
