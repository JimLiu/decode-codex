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
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as v,
  c as y,
  i as b,
  n as x,
  o as S,
  r as C,
  s as w,
  t as T,
} from "./model-c23e01a5b875.js";
var E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (l(),
      a(),
      (E = o()),
      r(),
      u(),
      m(),
      g(),
      w(),
      (D = s()),
      (O = `light-dark(var(--green-600, #008635), var(--green-400, #04b84c))`),
      (k = `light-dark(var(--orange-700, #a82f00), var(--orange-400, #fb6a22))`),
      (A = `light-dark(var(--red-500, #e02e2a), var(--red-400, #fa423e))`),
      (j = (e) => e.slice(0, 6)),
      (M = (e) => (e.isTampered ? k : e.isValid ? O : A)),
      (N = (e, t) => {
        if (t.index === 0)
          return e.formatMessage({
            id: `learningBlock.blockchainHashChain.genesisData`,
            defaultMessage: `Initial record`,
          });
        let n = {
          1: {
            sender: `Alice`,
            recipient: `Bob`,
            amount: t.isTampered ? 8 : 4,
          },
          2: { sender: `Bob`, recipient: `Chen`, amount: t.isTampered ? 9 : 2 },
          3: {
            sender: `Chen`,
            recipient: `Dana`,
            amount: t.isTampered ? 6 : 1,
          },
        }[t.index];
        return e.formatMessage(
          {
            id: `learningBlock.blockchainHashChain.transactionData`,
            defaultMessage: `{sender} pays {recipient} {amount, number} coins`,
          },
          n,
        );
      }),
      (P = (e, t) => ({ chainState: S(e) === t ? x : b(t) })),
      (F = (e, t, n) => {
        (0, E.startTransition)(() => {
          e(P(t, n), c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
        });
      }),
      (I = (e, t) => {
        switch (t) {
          case `original`:
            return e.formatMessage({
              id: `learningBlock.blockchainHashChain.state.original`,
              defaultMessage: `None`,
            });
          case `tamper_block_1`:
            return e.formatMessage(
              {
                id: `learningBlock.blockchainHashChain.state.block`,
                defaultMessage: `Block {blockNumber, number}`,
              },
              { blockNumber: 1 },
            );
          case `tamper_block_2`:
            return e.formatMessage(
              {
                id: `learningBlock.blockchainHashChain.state.block`,
                defaultMessage: `Block {blockNumber, number}`,
              },
              { blockNumber: 2 },
            );
          case `tamper_block_3`:
            return e.formatMessage(
              {
                id: `learningBlock.blockchainHashChain.state.block`,
                defaultMessage: `Block {blockNumber, number}`,
              },
              { blockNumber: 3 },
            );
        }
      }),
      (L = ({ values: e, setValues: t }) => {
        "use forget";
        let n = i(),
          { chainState: r } = y(e),
          a = n.formatMessage({
            id: `learningBlock.blockchainHashChain.chainStateLabel`,
            defaultMessage: `Tampered block`,
          });
        return (0, D.jsx)(f, {
          children: (0, D.jsx)(h, {
            inputs: [
              {
                variable: a,
                ariaLabel: a,
                min: 0,
                max: T.length - 1,
                step: 1,
                value: T.indexOf(r),
                options: T.map((e, t) => ({
                  value: t,
                  label: t === 0 ? `—` : n.formatNumber(t),
                  ariaLabel: I(n, e),
                })),
                onChange: (e) => {
                  let n = T[e] ?? x;
                  (0, E.startTransition)(() => {
                    t(
                      { chainState: n },
                      c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        "use forget";
        let { chainState: t } = y(e),
          r = S(t);
        return (0, D.jsx)(p, {
          children: (0, D.jsx)(d, {
            children:
              r === -1
                ? (0, D.jsx)(n, {
                    id: `learningBlock.blockchainHashChain.validCaption`,
                    defaultMessage: `Every stored hash matches: the chain is valid.`,
                  })
                : (0, D.jsx)(n, {
                    id: `learningBlock.blockchainHashChain.changedCaption`,
                    defaultMessage: `Block {blockNumber, number} changed: its hash and every later link are invalid.`,
                    values: { blockNumber: r },
                  }),
          }),
        });
      }),
      (z = ({ label: e, value: t, emphasis: n }) =>
        (0, D.jsxs)(`div`, {
          className: `flex min-h-10 items-center justify-between gap-2 border-t px-1 py-2 sm:min-h-12 sm:flex-col sm:items-start sm:justify-center sm:gap-1`,
          style: {
            borderColor: `color-mix(in srgb, var(--text-primary) 10%, transparent)`,
          },
          children: [
            (0, D.jsx)(`span`, { className: `text-xs`, children: e }),
            (0, D.jsx)(`span`, {
              className: `text-xs font-semibold`,
              style: {
                color:
                  n === `changed`
                    ? k
                    : n === `invalid`
                      ? A
                      : `var(--text-primary)`,
              },
              children: t,
            }),
          ],
        })),
      (B = ({ isTampered: e }) =>
        (0, D.jsx)(`span`, {
          className: `text-token-text-secondary flex size-6 shrink-0 items-center justify-center`,
          style: { color: e ? k : void 0 },
          "aria-hidden": !0,
          children: e
            ? (0, D.jsx)(`svg`, {
                viewBox: `0 0 24 24`,
                className: `size-4`,
                fill: `none`,
                children: (0, D.jsx)(_, {
                  from: { x: 18, y: 12 },
                  to: { x: 6, y: 12 },
                  variant: `roundedArrowAccent`,
                  color: `currentColor`,
                  strokeWidth: 1.75,
                  arrowHeadLength: 3.5,
                  arrowHeadHalfWidth: 3.5,
                }),
              })
            : (0, D.jsxs)(`svg`, {
                viewBox: `0 0 24 24`,
                className: `size-4`,
                fill: `none`,
                children: [
                  (0, D.jsx)(_, {
                    from: { x: 5, y: 16 },
                    to: { x: 16, y: 5 },
                    variant: `solidNeutral`,
                    color: `currentColor`,
                    strokeWidth: 1.75,
                  }),
                  (0, D.jsx)(_, {
                    from: { x: 8, y: 19 },
                    to: { x: 19, y: 8 },
                    variant: `solidNeutral`,
                    color: `currentColor`,
                    strokeWidth: 1.75,
                  }),
                  (0, D.jsx)(_, {
                    from: { x: 16, y: 5 },
                    to: { x: 19, y: 8 },
                    variant: `solidNeutral`,
                    color: `currentColor`,
                    strokeWidth: 1.75,
                  }),
                  (0, D.jsx)(_, {
                    from: { x: 5, y: 16 },
                    to: { x: 8, y: 19 },
                    variant: `solidNeutral`,
                    color: `currentColor`,
                    strokeWidth: 1.75,
                  }),
                ],
              }),
        })),
      (V = ({ block: e, intl: n, onSelect: r }) => {
        let i =
            e.index === 0
              ? n.formatMessage({
                  id: `learningBlock.blockchainHashChain.genesisBlockLabel`,
                  defaultMessage: `Genesis`,
                })
              : n.formatMessage(
                  {
                    id: `learningBlock.blockchainHashChain.blockLabel`,
                    defaultMessage: `Block {blockNumber, number}`,
                  },
                  { blockNumber: e.index },
                ),
          a = e.isTampered
            ? n.formatMessage({
                id: `learningBlock.blockchainHashChain.changedStatus`,
                defaultMessage: `Changed`,
              })
            : e.isValid
              ? n.formatMessage({
                  id: `learningBlock.blockchainHashChain.validStatus`,
                  defaultMessage: `Valid`,
                })
              : n.formatMessage({
                  id: `learningBlock.blockchainHashChain.invalidStatus`,
                  defaultMessage: `Invalid`,
                }),
          o = n.formatMessage({
            id: `learningBlock.blockchainHashChain.previousHashLabel`,
            defaultMessage: `Previous hash`,
          }),
          s = n.formatMessage({
            id: `learningBlock.blockchainHashChain.blockHashLabel`,
            defaultMessage: `Block hash`,
          }),
          c = N(n, e),
          l = n.formatMessage(
            {
              id: `learningBlock.blockchainHashChain.blockStatusLabel`,
              defaultMessage: `{blockLabel}: {statusLabel}`,
            },
            { blockLabel: i, statusLabel: a },
          );
        return (0, D.jsxs)(`article`, {
          className: `w-full overflow-hidden rounded-lg border sm:min-w-0 sm:flex-1`,
          style: { borderColor: M(e) },
          "data-chain-block": e.index,
          "aria-label": l,
          children: [
            (0, D.jsxs)(`div`, {
              className: `flex min-h-8 items-center justify-between gap-1 px-2 py-1`,
              children: [
                (0, D.jsx)(`span`, {
                  className: `text-xs font-semibold`,
                  children: i,
                }),
                (0, D.jsx)(`span`, {
                  className: `inline-block size-1.5 rounded-full`,
                  style: { background: M(e) },
                  "aria-hidden": !0,
                }),
              ],
            }),
            e.index === 0
              ? (0, D.jsx)(`div`, {
                  className: `flex min-h-16 items-center px-2 py-2`,
                  children: (0, D.jsx)(`div`, {
                    className: `text-xs`,
                    children: c,
                  }),
                })
              : (0, D.jsxs)(`button`, {
                  type: `button`,
                  "aria-pressed": e.isTampered,
                  "aria-label": n.formatMessage(
                    {
                      id: `learningBlock.blockchainHashChain.tamperBlockDataLabel`,
                      defaultMessage: `{action} Block {blockNumber, number} data. Current data: {data}.`,
                    },
                    {
                      action: e.isTampered
                        ? n.formatMessage({
                            id: `learningBlock.blockchainHashChain.restoreAction`,
                            defaultMessage: `Restore`,
                          })
                        : n.formatMessage({
                            id: `learningBlock.blockchainHashChain.tamperAction`,
                            defaultMessage: `Tamper with`,
                          }),
                      blockNumber: e.index,
                      data: c,
                    },
                  ),
                  className: t(
                    `group flex min-h-16 w-full cursor-pointer items-center justify-between gap-2 px-2 py-2 text-left transition-colors`,
                    `focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--text-primary)]`,
                  ),
                  onClick: r,
                  children: [
                    (0, D.jsx)(`div`, { className: `text-xs`, children: c }),
                    (0, D.jsx)(B, { isTampered: e.isTampered }),
                  ],
                }),
            (0, D.jsx)(z, {
              label: o,
              value: j(e.storedPreviousHash),
              emphasis: e.previousHashMatches ? void 0 : `invalid`,
            }),
            (0, D.jsx)(z, {
              label: s,
              value: j(e.calculatedHash),
              emphasis: e.blockHashMatches
                ? void 0
                : e.isTampered
                  ? `changed`
                  : `invalid`,
            }),
          ],
        });
      }),
      (H = ({ isValid: e, mismatchLabel: t }) =>
        (0, D.jsxs)(`div`, {
          className: `flex h-6 shrink-0 items-center justify-center sm:h-auto sm:w-3 sm:self-stretch`,
          "data-chain-connector": e ? `valid` : `invalid`,
          role: e ? void 0 : `img`,
          "aria-label": e ? void 0 : t,
          children: [
            (0, D.jsx)(`svg`, {
              viewBox: `0 0 24 16`,
              className: `hidden h-4 w-3 overflow-visible sm:block`,
              "aria-hidden": !0,
              children: e
                ? (0, D.jsx)(_, {
                    "data-chain-stroke": `arrow`,
                    from: { x: 0, y: 8 },
                    to: { x: 23.5, y: 8 },
                    variant: `roundedArrowAccent`,
                    color: O,
                  })
                : (0, D.jsxs)(D.Fragment, {
                    children: [
                      (0, D.jsx)(_, {
                        "data-chain-stroke": `broken-start`,
                        from: { x: 0, y: 8 },
                        to: { x: 8, y: 8 },
                        variant: `guideDashed`,
                        color: A,
                        strokeWidth: 2,
                        dashArray: `2 2`,
                      }),
                      (0, D.jsx)(_, {
                        "data-chain-stroke": `broken-end-shaft`,
                        from: { x: 16, y: 8 },
                        to: { x: 19.5, y: 8 },
                        variant: `guideDashed`,
                        color: A,
                        strokeWidth: 2,
                        dashArray: `2 2`,
                      }),
                      (0, D.jsx)(_, {
                        "data-chain-stroke": `broken-end`,
                        from: { x: 19.5, y: 8 },
                        to: { x: 23.5, y: 8 },
                        variant: `roundedArrowAccent`,
                        color: A,
                      }),
                      (0, D.jsx)(_, {
                        "data-chain-stroke": `mismatch`,
                        from: { x: 10, y: 5 },
                        to: { x: 14, y: 11 },
                        color: A,
                      }),
                      (0, D.jsx)(_, {
                        "data-chain-stroke": `mismatch`,
                        from: { x: 14, y: 5 },
                        to: { x: 10, y: 11 },
                        color: A,
                      }),
                    ],
                  }),
            }),
            (0, D.jsx)(`svg`, {
              viewBox: `0 0 16 24`,
              className: `h-6 w-4 overflow-visible sm:hidden`,
              "aria-hidden": !0,
              children: e
                ? (0, D.jsx)(_, {
                    "data-chain-stroke": `arrow`,
                    from: { x: 8, y: 0 },
                    to: { x: 8, y: 23.5 },
                    variant: `roundedArrowAccent`,
                    color: O,
                  })
                : (0, D.jsxs)(D.Fragment, {
                    children: [
                      (0, D.jsx)(_, {
                        "data-chain-stroke": `broken-start`,
                        from: { x: 8, y: 0 },
                        to: { x: 8, y: 8 },
                        variant: `guideDashed`,
                        color: A,
                        strokeWidth: 2,
                        dashArray: `2 2`,
                      }),
                      (0, D.jsx)(_, {
                        "data-chain-stroke": `broken-end-shaft`,
                        from: { x: 8, y: 16 },
                        to: { x: 8, y: 19.5 },
                        variant: `guideDashed`,
                        color: A,
                        strokeWidth: 2,
                        dashArray: `2 2`,
                      }),
                      (0, D.jsx)(_, {
                        "data-chain-stroke": `broken-end`,
                        from: { x: 8, y: 19.5 },
                        to: { x: 8, y: 23.5 },
                        variant: `roundedArrowAccent`,
                        color: A,
                      }),
                      (0, D.jsx)(_, {
                        "data-chain-stroke": `mismatch`,
                        from: { x: 5, y: 9 },
                        to: { x: 11, y: 15 },
                        color: A,
                      }),
                      (0, D.jsx)(_, {
                        "data-chain-stroke": `mismatch`,
                        from: { x: 11, y: 9 },
                        to: { x: 5, y: 15 },
                        color: A,
                      }),
                    ],
                  }),
            }),
          ],
        })),
      (U = ({ isValid: e }) =>
        (0, D.jsx)(`svg`, {
          viewBox: `0 0 16 12`,
          className: `h-3 w-4 shrink-0 overflow-visible`,
          "data-thumbnail-connector": e ? `valid` : `invalid`,
          "aria-hidden": !0,
          children: e
            ? (0, D.jsx)(_, {
                "data-thumbnail-stroke": `arrow`,
                from: { x: 0, y: 6 },
                to: { x: 15.5, y: 6 },
                variant: `roundedArrowAccent`,
                color: O,
              })
            : (0, D.jsxs)(D.Fragment, {
                children: [
                  (0, D.jsx)(_, {
                    "data-thumbnail-stroke": `broken-start`,
                    from: { x: 0, y: 6 },
                    to: { x: 5, y: 6 },
                    variant: `guideDashed`,
                    color: A,
                    strokeWidth: 2,
                    dashArray: `2 2`,
                  }),
                  (0, D.jsx)(_, {
                    "data-thumbnail-stroke": `broken-end`,
                    from: { x: 11.5, y: 6 },
                    to: { x: 15.5, y: 6 },
                    variant: `roundedArrowAccent`,
                    color: A,
                  }),
                  (0, D.jsx)(_, {
                    "data-thumbnail-stroke": `mismatch`,
                    from: { x: 6, y: 3 },
                    to: { x: 10, y: 9 },
                    color: A,
                  }),
                  (0, D.jsx)(_, {
                    "data-thumbnail-stroke": `mismatch`,
                    from: { x: 10, y: 3 },
                    to: { x: 6, y: 9 },
                    color: A,
                  }),
                ],
              }),
        })),
      (W = ({ blocks: e, ariaLabel: t }) =>
        (0, D.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center px-2`,
          role: `img`,
          "aria-label": t,
          children: e.map((e, t) =>
            (0, D.jsxs)(
              `div`,
              {
                className: `contents`,
                children: [
                  t > 0
                    ? (0, D.jsx)(U, { isValid: e.previousHashMatches })
                    : null,
                  (0, D.jsx)(`div`, {
                    className: `flex h-12 w-11 flex-col overflow-hidden rounded-md border`,
                    style: { borderColor: M(e) },
                    children: (0, D.jsxs)(`div`, {
                      className: `flex flex-1 flex-col justify-center gap-1 px-1`,
                      children: [
                        (0, D.jsx)(`div`, {
                          className: `h-1 rounded-full`,
                          style: { background: M(e) },
                        }),
                        (0, D.jsx)(`div`, {
                          className: `h-1 rounded-full`,
                          style: {
                            background: e.blockHashMatches
                              ? `var(--text-secondary)`
                              : M(e),
                          },
                        }),
                      ],
                    }),
                  }),
                ],
              },
              e.index,
            ),
          ),
        })),
      (G = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let r = i(),
          a = y(e),
          o = S(a.chainState),
          s = C(a),
          c =
            v(s) === -1
              ? r.formatMessage({
                  id: `learningBlock.blockchainHashChain.validVisualizationDescription`,
                  defaultMessage: `A valid chain of four blocks. Each block stores the hash of the block before it.`,
                })
              : r.formatMessage(
                  {
                    id: `learningBlock.blockchainHashChain.invalidVisualizationDescription`,
                    defaultMessage: `A chain of four blocks with Block {blockNumber, number} changed. Its block hash changed, and each later block's stored previous hash no longer matches the recalculated hash before it.`,
                  },
                  { blockNumber: o },
                );
        return n === `thumbnail`
          ? (0, D.jsx)(W, { blocks: s, ariaLabel: c })
          : (0, D.jsx)(`div`, {
              className: `text-token-text-primary learning-block-wide-safe-spacing flex h-full w-full items-start justify-center overflow-auto px-6 pt-6 pb-6`,
              role: `group`,
              "aria-label": c,
              children: (0, D.jsx)(`div`, {
                className: `my-auto w-full max-w-[700px]`,
                children: (0, D.jsx)(`div`, {
                  className: `flex flex-col items-stretch justify-center sm:flex-row`,
                  children: s.map((e, n) =>
                    (0, D.jsxs)(
                      E.Fragment,
                      {
                        children: [
                          n > 0
                            ? (0, D.jsx)(H, {
                                isValid: e.previousHashMatches,
                                mismatchLabel: r.formatMessage(
                                  {
                                    id: `learningBlock.blockchainHashChain.linkMismatch`,
                                    defaultMessage: `Invalid link before Block {blockNumber, number}: its stored previous hash does not match the recalculated hash of the block before it.`,
                                  },
                                  { blockNumber: e.index },
                                ),
                              })
                            : null,
                          (0, D.jsx)(V, {
                            block: e,
                            intl: r,
                            onSelect: () => F(t, a.chainState, e.index),
                          }),
                        ],
                      },
                      e.index,
                    ),
                  ),
                }),
              }),
            });
      }));
  }))();
}
K();
export {
  R as BlockchainHashChainCaption,
  L as BlockchainHashChainControls,
  G as BlockchainHashChainVisualization,
};
//# sourceMappingURL=visualization-ae25ab150175.js.map
