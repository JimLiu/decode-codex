import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  cfn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { n as v, t as y } from "./svg-arrow-110061980a04.js";
import { i as b, n as x, r as S, t as C } from "./model-d30b7c46ced0.js";
var w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (l(),
      a(),
      (w = o()),
      r(),
      u(),
      m(),
      g(),
      v(),
      S(),
      (T = s()),
      (E = `var(--learning-block-accent)`),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--learning-block-color-secondary)`),
      (k = (e, t) =>
        t === `confidentiality`
          ? e.formatMessage({
              id: `learningBlock.asymmetricKeyRoles.goal.confidentiality`,
              defaultMessage: `Confidentiality`,
            })
          : e.formatMessage({
              id: `learningBlock.asymmetricKeyRoles.goal.authenticity`,
              defaultMessage: `Authenticity`,
            })),
      (A = (e, t) =>
        t === `confidentiality`
          ? e.formatMessage({
              id: `learningBlock.asymmetricKeyRoles.goalControl.confidential`,
              defaultMessage: `Confidential`,
            })
          : e.formatMessage({
              id: `learningBlock.asymmetricKeyRoles.goalControl.authentic`,
              defaultMessage: `Authentic`,
            })),
      (j = (e, t, n) => {
        let r = t === `confidentiality`;
        switch (n) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.asymmetricKeyRoles.step.original`,
              defaultMessage: `Original message`,
            });
          case 1:
            return r
              ? e.formatMessage({
                  id: `learningBlock.asymmetricKeyRoles.step.encrypt`,
                  defaultMessage: `Encrypt with recipient's public key`,
                })
              : e.formatMessage({
                  id: `learningBlock.asymmetricKeyRoles.step.sign`,
                  defaultMessage: `Sign with sender's private key`,
                });
          case 2:
            return r
              ? e.formatMessage({
                  id: `learningBlock.asymmetricKeyRoles.step.ciphertext`,
                  defaultMessage: `Ciphertext crosses the channel`,
                })
              : e.formatMessage({
                  id: `learningBlock.asymmetricKeyRoles.step.signedMessage`,
                  defaultMessage: `Message and signature cross the channel`,
                });
          case 3:
            return r
              ? e.formatMessage({
                  id: `learningBlock.asymmetricKeyRoles.step.decrypt`,
                  defaultMessage: `Decrypt with recipient's private key`,
                })
              : e.formatMessage({
                  id: `learningBlock.asymmetricKeyRoles.step.verify`,
                  defaultMessage: `Verify with sender's public key`,
                });
          default:
            return r
              ? e.formatMessage({
                  id: `learningBlock.asymmetricKeyRoles.step.secretResult`,
                  defaultMessage: `Only the recipient reads the message`,
                })
              : e.formatMessage({
                  id: `learningBlock.asymmetricKeyRoles.step.verifiedResult`,
                  defaultMessage: `Origin and integrity are verified`,
                });
        }
      }),
      (M = (e, t, n) => {
        let r = t === `confidentiality`;
        switch (n) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.asymmetricKeyRoles.descriptor.original`,
              defaultMessage: `Original message`,
            });
          case 1:
            return r
              ? e.formatMessage({
                  id: `learningBlock.asymmetricKeyRoles.descriptor.encrypt`,
                  defaultMessage: `Encrypt`,
                })
              : e.formatMessage({
                  id: `learningBlock.asymmetricKeyRoles.descriptor.sign`,
                  defaultMessage: `Sign`,
                });
          case 2:
            return r
              ? e.formatMessage({
                  id: `learningBlock.asymmetricKeyRoles.descriptor.ciphertext`,
                  defaultMessage: `Ciphertext`,
                })
              : e.formatMessage({
                  id: `learningBlock.asymmetricKeyRoles.descriptor.signed`,
                  defaultMessage: `Signed message`,
                });
          case 3:
            return r
              ? e.formatMessage({
                  id: `learningBlock.asymmetricKeyRoles.descriptor.decrypt`,
                  defaultMessage: `Decrypt`,
                })
              : e.formatMessage({
                  id: `learningBlock.asymmetricKeyRoles.descriptor.verify`,
                  defaultMessage: `Verify`,
                });
          default:
            return r
              ? e.formatMessage({
                  id: `learningBlock.asymmetricKeyRoles.descriptor.confidential`,
                  defaultMessage: `Confidential`,
                })
              : e.formatMessage({
                  id: `learningBlock.asymmetricKeyRoles.descriptor.verified`,
                  defaultMessage: `Verified`,
                });
        }
      }),
      (N = (e, t) => {
        switch (t) {
          case `encrypt`:
            return e.formatMessage({
              id: `learningBlock.asymmetricKeyRoles.encrypt`,
              defaultMessage: `Encrypt`,
            });
          case `sign`:
            return e.formatMessage({
              id: `learningBlock.asymmetricKeyRoles.sign`,
              defaultMessage: `Sign`,
            });
          case `decrypt`:
            return e.formatMessage({
              id: `learningBlock.asymmetricKeyRoles.decrypt`,
              defaultMessage: `Decrypt`,
            });
          case `verify`:
            return e.formatMessage({
              id: `learningBlock.asymmetricKeyRoles.verify`,
              defaultMessage: `Verify`,
            });
        }
      }),
      (P = (e, t, n) =>
        t === `recipient` && n === `public`
          ? e.formatMessage({
              id: `learningBlock.asymmetricKeyRoles.key.recipientPublic`,
              defaultMessage: `Recipient public · shareable`,
            })
          : t === `recipient`
            ? e.formatMessage({
                id: `learningBlock.asymmetricKeyRoles.key.recipientPrivate`,
                defaultMessage: `Recipient private · secret`,
              })
            : n === `private`
              ? e.formatMessage({
                  id: `learningBlock.asymmetricKeyRoles.key.senderPrivate`,
                  defaultMessage: `Sender private · secret`,
                })
              : e.formatMessage({
                  id: `learningBlock.asymmetricKeyRoles.key.senderPublic`,
                  defaultMessage: `Sender public · shareable`,
                })),
      (F = (e, t) =>
        t === `ciphertext`
          ? e.formatMessage({
              id: `learningBlock.asymmetricKeyRoles.cipherTile`,
              defaultMessage: `Ciphertext`,
            })
          : e.formatMessage({
              id: `learningBlock.asymmetricKeyRoles.signedTile`,
              defaultMessage: `Signed`,
            })),
      (I = (e, t) =>
        t === `confidentiality`
          ? e.formatMessage({
              id: `learningBlock.asymmetricKeyRoles.secretTile`,
              defaultMessage: `Plaintext`,
            })
          : e.formatMessage({
              id: `learningBlock.asymmetricKeyRoles.verifiedTile`,
              defaultMessage: `Verified`,
            })),
      (L = ({ color: e }) =>
        (0, T.jsxs)(`svg`, {
          "aria-hidden": !0,
          className: `h-5 w-5 shrink-0`,
          fill: `none`,
          viewBox: `0 0 24 24`,
          children: [
            (0, T.jsx)(`circle`, {
              cx: 8,
              cy: 10,
              r: 4,
              stroke: e,
              strokeWidth: 2,
            }),
            (0, T.jsx)(`path`, {
              d: `M12 10h9m-3 0v3m-3-3v2`,
              stroke: e,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: 2,
            }),
          ],
        })),
      (R = ({ color: e }) =>
        (0, T.jsxs)(`svg`, {
          "aria-hidden": !0,
          className: `h-5 w-5 shrink-0`,
          fill: `none`,
          viewBox: `0 0 24 24`,
          children: [
            (0, T.jsx)(`rect`, {
              x: 5,
              y: 10,
              width: 14,
              height: 11,
              rx: 2,
              stroke: e,
              strokeWidth: 2,
            }),
            (0, T.jsx)(`path`, {
              d: `M8 10V7a4 4 0 0 1 8 0v3`,
              stroke: e,
              strokeLinecap: `round`,
              strokeWidth: 2,
            }),
          ],
        })),
      (z = ({ label: e, keyLabel: n, active: r, complete: i }) =>
        (0, T.jsxs)(`div`, {
          className: `flex min-h-12 min-w-0 items-center justify-center gap-2 text-center`,
          children: [
            (0, T.jsx)(L, { color: r ? E : i ? D : O }),
            (0, T.jsxs)(`div`, {
              className: `flex min-w-0 flex-col items-center`,
              children: [
                (0, T.jsx)(`span`, {
                  className: t(
                    `text-xs font-semibold`,
                    r ? `text-token-text-primary` : `text-token-text-secondary`,
                  ),
                  children: e,
                }),
                (0, T.jsx)(`span`, {
                  className: `text-token-text-secondary text-xs`,
                  children: n,
                }),
              ],
            }),
          ],
        })),
      (B = ({ active: e, complete: t }) =>
        (0, T.jsx)(`svg`, {
          "aria-hidden": !0,
          className: `h-6 w-full`,
          preserveAspectRatio: `none`,
          viewBox: `0 0 100 24`,
          children: (0, T.jsx)(y, {
            anchor: { x: 3, y: 12 },
            toward: { x: 98, y: 12 },
            size: 1,
            strokeWidth: e ? 3 : 2.2,
            color: e ? E : t ? D : `var(--text-secondary)`,
          }),
        })),
      (V = ({ variant: e, title: r, active: i, complete: a, revealed: o }) =>
        (0, T.jsxs)(`div`, {
          className: `flex min-w-0 flex-col items-center gap-1 text-center`,
          children: [
            (0, T.jsx)(`div`, {
              className: t(
                `flex min-h-[72px] w-full min-w-0 flex-col items-center justify-center gap-1 rounded-xl border px-1.5`,
                !o && `border-dashed`,
              ),
              style: {
                borderColor: i
                  ? E
                  : o || a
                    ? `var(--border-heavy)`
                    : `var(--border-light)`,
                backgroundColor: i
                  ? `var(--learning-block-accent-surface)`
                  : `var(--bg-primary)`,
              },
              children: o
                ? e === `cipher`
                  ? (0, T.jsxs)(T.Fragment, {
                      children: [
                        (0, T.jsx)(R, { color: D }),
                        (0, T.jsx)(`span`, {
                          className: `text-token-text-primary text-xs font-semibold`,
                          children: `7F A9 3C`,
                        }),
                      ],
                    })
                  : (0, T.jsxs)(T.Fragment, {
                      children: [
                        (0, T.jsx)(`span`, {
                          className: `text-token-text-primary text-xs font-semibold`,
                          children: (0, T.jsx)(n, {
                            id: `learningBlock.asymmetricKeyRoles.message`,
                            defaultMessage: `Meet at 4`,
                          }),
                        }),
                        e === `signed`
                          ? (0, T.jsx)(`span`, {
                              "aria-hidden": !0,
                              className: `flex h-5 w-5 items-center justify-center rounded-full border text-xs font-semibold`,
                              style: { borderColor: O, color: O },
                              children: `✓`,
                            })
                          : null,
                        e === `verified`
                          ? (0, T.jsx)(`span`, {
                              className: `text-xs font-semibold`,
                              style: { color: D },
                              children: (0, T.jsx)(n, {
                                id: `learningBlock.asymmetricKeyRoles.signatureValid`,
                                defaultMessage: `✓ Valid`,
                              }),
                            })
                          : null,
                      ],
                    })
                : (0, T.jsx)(`span`, {
                    "aria-hidden": !0,
                    className: `h-1.5 w-7 rounded-full`,
                    style: { backgroundColor: `var(--border-heavy)` },
                  }),
            }),
            (0, T.jsx)(`span`, {
              className: t(
                `min-h-4 text-xs`,
                i
                  ? `text-token-text-primary font-semibold`
                  : o
                    ? `text-token-text-secondary`
                    : `invisible`,
              ),
              children: r,
            }),
          ],
        })),
      (H = ({ ariaLabel: e, goal: t, stepIndex: n }) => {
        let r = t === `confidentiality`,
          i = [28, 36, 48, 60, 68][n] ?? 28,
          a = n >= 2 && n < 4,
          o = n === 4,
          s = r ? 76 : 20;
        return (0, T.jsx)(`div`, {
          "aria-label": e,
          className: `h-full w-full p-1`,
          role: `img`,
          children: (0, T.jsxs)(`svg`, {
            "aria-hidden": !0,
            className: `h-full w-full`,
            viewBox: `0 0 96 72`,
            children: [
              (0, T.jsx)(`circle`, {
                cx: 14,
                cy: 42,
                r: 8,
                fill: `var(--bg-primary)`,
                stroke: D,
                strokeWidth: 3,
              }),
              (0, T.jsx)(`circle`, {
                cx: 82,
                cy: 42,
                r: 8,
                fill: `var(--bg-primary)`,
                stroke: O,
                strokeWidth: 3,
              }),
              (0, T.jsx)(y, {
                anchor: { x: 24, y: 42 },
                toward: { x: 71, y: 42 },
                size: 1.2,
                strokeWidth: 2.5,
                color: E,
              }),
              (0, T.jsx)(`circle`, {
                cx: s - 5,
                cy: 16,
                r: 4,
                fill: `none`,
                stroke: D,
                strokeWidth: 2.5,
              }),
              (0, T.jsx)(`path`, {
                d: `M${s - 1} 16h9m-3 0v3m-3-3v2`,
                fill: `none`,
                stroke: D,
                strokeLinecap: `round`,
                strokeWidth: 2.5,
              }),
              (0, T.jsx)(`rect`, {
                x: i - 7,
                y: 33,
                width: 14,
                height: 18,
                rx: 3,
                fill: `var(--bg-primary)`,
                stroke: a && r ? D : E,
                strokeWidth: 2.5,
              }),
              a && r
                ? (0, T.jsx)(`path`, {
                    d: `M${i - 3} 33v-2a3 3 0 0 1 6 0v2`,
                    fill: `none`,
                    stroke: D,
                    strokeLinecap: `round`,
                    strokeWidth: 2,
                  })
                : null,
              a && !r
                ? (0, T.jsx)(`circle`, { cx: i + 4, cy: 48, r: 4, fill: O })
                : null,
              o && !r
                ? (0, T.jsx)(`path`, {
                    d: `m${i - 3} 43 2 2 5-6`,
                    fill: `none`,
                    stroke: D,
                    strokeLinecap: `round`,
                    strokeLinejoin: `round`,
                    strokeWidth: 2,
                  })
                : null,
            ],
          }),
        });
      }),
      (U = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = i(),
          { initial_goal: a, stepIndex: o } = b(e),
          s = x(a),
          c = r.formatMessage(
            {
              id: `learningBlock.asymmetricKeyRoles.visualAria`,
              defaultMessage: `{goal} exchange from sender to recipient. {step}.`,
            },
            { goal: k(r, a), step: j(r, a, o) },
          );
        if (t === `thumbnail`)
          return (0, T.jsx)(H, { ariaLabel: c, goal: a, stepIndex: o });
        let l = N(r, s.senderOperation),
          u = N(r, s.recipientOperation);
        return (0, T.jsxs)(`div`, {
          "aria-label": c,
          className: `text-token-text-primary flex w-full flex-col gap-2 px-6 pb-6`,
          role: `img`,
          children: [
            (0, T.jsxs)(`div`, {
              className: `grid grid-cols-2 items-center gap-4`,
              children: [
                (0, T.jsxs)(`div`, {
                  className: `flex min-w-0 items-center gap-2`,
                  children: [
                    (0, T.jsx)(`span`, {
                      className: `flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold`,
                      style: { borderColor: D, color: D },
                      children: `S`,
                    }),
                    (0, T.jsx)(`span`, {
                      className: `min-w-0 text-xs font-semibold`,
                      children: (0, T.jsx)(n, {
                        id: `learningBlock.asymmetricKeyRoles.sender`,
                        defaultMessage: `Sender`,
                      }),
                    }),
                  ],
                }),
                (0, T.jsxs)(`div`, {
                  className: `flex min-w-0 items-center justify-end gap-2 text-end`,
                  children: [
                    (0, T.jsx)(`span`, {
                      className: `min-w-0 text-xs font-semibold`,
                      children: (0, T.jsx)(n, {
                        id: `learningBlock.asymmetricKeyRoles.recipient`,
                        defaultMessage: `Recipient`,
                      }),
                    }),
                    (0, T.jsx)(`span`, {
                      className: `flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold`,
                      style: { borderColor: O, color: O },
                      children: `R`,
                    }),
                  ],
                }),
              ],
            }),
            (0, T.jsx)(`span`, {
              className: `text-token-text-secondary text-center text-xs`,
              children: (0, T.jsx)(n, {
                id: `learningBlock.asymmetricKeyRoles.channel`,
                defaultMessage: `Public channel →`,
              }),
            }),
            (0, T.jsxs)(`div`, {
              className: `grid grid-cols-2 items-start gap-3`,
              children: [
                (0, T.jsx)(z, {
                  label: l,
                  keyLabel: P(r, s.senderKeyOwner, s.senderKeyType),
                  active: o === 1,
                  complete: o > 1,
                }),
                (0, T.jsx)(z, {
                  label: u,
                  keyLabel: P(r, s.recipientKeyOwner, s.recipientKeyType),
                  active: o === 3,
                  complete: o > 3,
                }),
              ],
            }),
            (0, T.jsxs)(`div`, {
              className: `grid min-w-0 items-center gap-1.5 sm:gap-3`,
              style: {
                gridTemplateColumns: `minmax(0, 1fr) minmax(22px, 0.42fr) minmax(0, 1.2fr) minmax(22px, 0.42fr) minmax(0, 1fr)`,
              },
              children: [
                (0, T.jsx)(V, {
                  variant: `plain`,
                  title: r.formatMessage({
                    id: `learningBlock.asymmetricKeyRoles.originalTile`,
                    defaultMessage: `Original`,
                  }),
                  active: o === 0,
                  complete: o > 0,
                  revealed: !0,
                }),
                (0, T.jsx)(B, { active: o === 1, complete: o > 1 }),
                (0, T.jsx)(V, {
                  variant: s.artifact === `ciphertext` ? `cipher` : `signed`,
                  title: F(r, s.artifact),
                  active: o === 2,
                  complete: o > 2,
                  revealed: o >= 2,
                }),
                (0, T.jsx)(B, { active: o === 3, complete: o > 3 }),
                (0, T.jsx)(V, {
                  variant:
                    s.outcome === `confidentiality` ? `plain` : `verified`,
                  title: I(r, s.outcome),
                  active: o === 4,
                  complete: !1,
                  revealed: o === 4,
                }),
              ],
            }),
          ],
        });
      }),
      (W = ({ values: e, setValues: t }) => {
        "use forget";
        let n = i(),
          r = b(e),
          a = h([
            {
              value: 0,
              label: A(n, `confidentiality`),
              ariaLabel: k(n, `confidentiality`),
            },
            {
              value: 1,
              label: A(n, `authenticity`),
              ariaLabel: k(n, `authenticity`),
            },
          ]),
          o = j(n, r.initial_goal, r.stepIndex);
        return (0, T.jsx)(f, {
          children: (0, T.jsx)(_, {
            inputs: [
              {
                ariaLabel: n.formatMessage({
                  id: `learningBlock.asymmetricKeyRoles.goalAria`,
                  defaultMessage: `Choose the security goal`,
                }),
                min: 0,
                max: 1,
                step: 1,
                value: r.initial_goal === `confidentiality` ? 0 : 1,
                options: a,
                onChange: (e) => {
                  (0, w.startTransition)(() => {
                    t(
                      {
                        ...r,
                        initial_goal:
                          e === 1 ? `authenticity` : `confidentiality`,
                      },
                      c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
              {
                ariaLabel: n.formatMessage({
                  id: `learningBlock.asymmetricKeyRoles.stepAria`,
                  defaultMessage: `Exchange step`,
                }),
                ariaValueText: n.formatMessage(
                  {
                    id: `learningBlock.asymmetricKeyRoles.stepValue`,
                    defaultMessage: `Step {step} of {total}: {label}`,
                  },
                  {
                    step: n.formatNumber(r.stepIndex + 1, { useGrouping: !1 }),
                    total: n.formatNumber(C.max + 1, { useGrouping: !1 }),
                    label: o,
                  },
                ),
                min: C.min,
                max: C.max,
                step: C.step,
                value: r.stepIndex,
                sliderStyle: `stepped`,
                showValueInput: !1,
                onChange: (e) => {
                  (0, w.startTransition)(() => {
                    t(
                      b({ ...r, stepIndex: e }),
                      c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (G = ({ values: e }) => {
        "use forget";
        let t = i(),
          { initial_goal: n, stepIndex: r } = b(e),
          a = n === `confidentiality`,
          o = M(t, n, r),
          s = (() => {
            switch (r) {
              case 0:
                return t.formatMessage({
                  id: `learningBlock.asymmetricKeyRoles.caption.original`,
                  defaultMessage: `The sender starts with a readable message.`,
                });
              case 1:
                return a
                  ? t.formatMessage({
                      id: `learningBlock.asymmetricKeyRoles.caption.encrypt`,
                      defaultMessage: `The recipient's shareable public key makes ciphertext.`,
                    })
                  : t.formatMessage({
                      id: `learningBlock.asymmetricKeyRoles.caption.sign`,
                      defaultMessage: `The sender's private key signs; the message stays readable.`,
                    });
              case 2:
                return a
                  ? t.formatMessage({
                      id: `learningBlock.asymmetricKeyRoles.caption.ciphertext`,
                      defaultMessage: `Unreadable ciphertext crosses the channel.`,
                    })
                  : t.formatMessage({
                      id: `learningBlock.asymmetricKeyRoles.caption.signedMessage`,
                      defaultMessage: `The readable message and signature cross together.`,
                    });
              case 3:
                return a
                  ? t.formatMessage({
                      id: `learningBlock.asymmetricKeyRoles.caption.decrypt`,
                      defaultMessage: `The recipient's private key recovers the original message.`,
                    })
                  : t.formatMessage({
                      id: `learningBlock.asymmetricKeyRoles.caption.verify`,
                      defaultMessage: `The sender's genuine public key checks message and signature.`,
                    });
              default:
                return a
                  ? t.formatMessage({
                      id: `learningBlock.asymmetricKeyRoles.caption.secretResult`,
                      defaultMessage: `Only the recipient's matching private key recovers plaintext.`,
                    })
                  : t.formatMessage({
                      id: `learningBlock.asymmetricKeyRoles.caption.verifiedResult`,
                      defaultMessage: `A valid signature confirms origin and integrity, not secrecy.`,
                    });
            }
          })();
        return (0, T.jsxs)(p, {
          reserveLines: 3,
          children: [
            (0, T.jsx)(d, { variant: `title`, children: o }),
            (0, T.jsx)(d, { children: s }),
          ],
        });
      }));
  }))();
}
K();
export {
  G as AsymmetricKeyRolesCaption,
  W as AsymmetricKeyRolesControls,
  U as AsymmetricKeyRolesVisualization,
};
//# sourceMappingURL=visualization-46aa44f99cfd.js.map
