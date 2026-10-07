import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { i as f, r as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as ee } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { a as _, n as v } from "./adaptive-slider-field-38d0711e14bf.js";
import {
  i as y,
  n as b,
  r as x,
  t as S,
} from "./format-currency-eb8e6670acd3.js";
import { a as C, i as w, n as T, r as E } from "./model-deaf0a16998f.js";
var D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q;
function $() {
  return ($ = e(() => {
    (s(),
      (D = i()),
      n(),
      v(),
      c(),
      m(),
      y(),
      f(),
      h(),
      E(),
      w(),
      (O = a()),
      (k = C.parameters.initialDepositUsd),
      (A = C.parameters.reserveRatioPercent),
      (j = { baseMax: k.max, baseMin: k.min, step: 100 }),
      (M = { baseMax: A.max, baseMin: A.min, step: 5 }),
      (N = {
        loan: `var(--learning-block-color-primary)`,
        reserve: `var(--learning-block-color-secondary)`,
        surface: `var(--learning-block-visualization-surface, var(--bg-primary))`,
        text: `var(--text-primary)`,
        mutedText: `var(--text-secondary)`,
      }),
      (P = { width: 416, height: 312 }),
      (F = 160),
      (I = 16),
      (L = 8),
      (R = (e, t) =>
        S(e, t, {
          currencyCode: x(e),
          maximumFractionDigits: Number.isInteger(t) ? 0 : 2,
          minimumFractionDigits: 0,
        })),
      (z = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 1,
          minimumFractionDigits: 0,
        })),
      (B = ({ deposit: e, maximumDeposit: t, maximumWidth: n, x: r }) => {
        let i = (e / t) * n;
        return { width: i, x: r + (n - i) / 2 };
      }),
      (V = (e, t, n, r) => {
        let i = Math.min(r / 2, n),
          a = e + n,
          o = t + r;
        return [
          `M ${e + i} ${t}`,
          `H ${a}`,
          `V ${o}`,
          `H ${e + i}`,
          `Q ${e} ${o} ${e} ${o - i}`,
          `V ${t + i}`,
          `Q ${e} ${t} ${e + i} ${t}`,
          `Z`,
        ].join(` `);
      }),
      (H = (e, t, n, r) => {
        let i = Math.min(r / 2, n),
          a = e + n,
          o = t + r;
        return [
          `M ${e} ${t}`,
          `H ${a - i}`,
          `Q ${a} ${t} ${a} ${t + i}`,
          `V ${o - i}`,
          `Q ${a} ${o} ${a - i} ${o}`,
          `H ${e}`,
          `Z`,
        ].join(` `);
      }),
      (U = ({
        deposit: e,
        height: t,
        maximumDeposit: n,
        maximumWidth: r,
        reserveRate: i,
        x: a,
        y: o,
      }) => {
        let s = (e / n) * r,
          c = s * i,
          l = s - c,
          u = a + c,
          d = Math.min(2, c, l);
        return {
          barWidth: s,
          boundaryX: u,
          loanPath: H(u, o, l, t),
          loanWidth: l,
          reservePath: V(a, o, c, t),
          reserveWidth: c,
          separatorStrokeWidth: d,
          x: a,
          y: o,
        };
      }),
      (W = (e, t) => {
        let n = Math.max(Array.from(e).length, 1),
          r = /[\u1100-\u11ff\u2e80-\u9fff\uac00-\ud7af\uff01-\uff60]/u.test(e);
        return n * 12 * (r ? 1 : 0.68) > t
          ? { lengthAdjust: `spacingAndGlyphs`, textLength: t }
          : {};
      }),
      (G = ({ children: e, maximumWidth: t, ...n }) =>
        (0, O.jsx)(`text`, {
          ...n,
          ...W(e, t),
          "data-fit-max-width": t,
          children: e,
        })),
      (K = ({ geometry: e, index: t }) =>
        (0, O.jsxs)(`g`, {
          "data-bar-width": e.barWidth,
          "data-deposit-bar": t + 1,
          children: [
            (0, O.jsx)(`path`, {
              "data-reserve-region": ``,
              d: e.reservePath,
              fill: N.reserve,
            }),
            (0, O.jsx)(`path`, {
              "data-loan-region": ``,
              d: e.loanPath,
              fill: N.loan,
            }),
            (0, O.jsx)(g, {
              color: N.surface,
              "data-reserve-boundary": ``,
              from: { x: e.boundaryX, y: e.y },
              strokeWidth: e.separatorStrokeWidth,
              to: { x: e.boundaryX, y: e.y + I },
              variant: `solidNeutral`,
            }),
          ],
        })),
      (q = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = T(e),
          a = i.rounds.map((e) => R(n, e.deposit)),
          o = R(n, i.initialDepositUsd),
          s = R(n, i.fullChainDepositLimit);
        return (0, O.jsxs)(d, {
          children: [
            (0, O.jsx)(l, {
              children: (0, O.jsx)(t, {
                id: `learningBlock.bankCreditMoneyMultiplier.fourRoundCalculation`,
                defaultMessage: `Four rounds: {roundOne} + {roundTwo} + {roundThree} + {roundFour} = {fourRoundTotal}`,
                values: {
                  roundOne: a[0],
                  roundTwo: a[1],
                  roundThree: a[2],
                  roundFour: a[3],
                  fourRoundTotal: R(n, i.cumulativeDepositsShown),
                },
              }),
            }),
            (0, O.jsx)(l, {
              children: (0, O.jsx)(t, {
                id: `learningBlock.bankCreditMoneyMultiplier.limitCalculation`,
                defaultMessage: `Limit: {initialDeposit} ÷ {reserveRatio} = {totalDeposits}`,
                values: {
                  initialDeposit: o,
                  reserveRatio: n.formatNumber(i.reserveRate, {
                    maximumFractionDigits: 1,
                    style: `percent`,
                  }),
                  totalDeposits: s,
                },
              }),
            }),
            (0, O.jsx)(l, {
              children: (0, O.jsx)(t, {
                id: `learningBlock.bankCreditMoneyMultiplier.additionalDepositsCalculation`,
                defaultMessage: `Additional deposits: {totalDeposits} − {initialDeposit} = {additionalDeposits}`,
                values: {
                  totalDeposits: s,
                  initialDeposit: o,
                  additionalDeposits: R(n, i.additionalDeposits),
                },
              }),
            }),
          ],
        });
      }),
      (J = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          { inputSelectorProps: s, safeValue: c } = _({
            allowed: k,
            control: j,
            onChange: (e) => {
              (0, D.startTransition)(() => {
                i(
                  (t) => ({ ...t, initialDepositUsd: e }),
                  o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            value: e.initialDepositUsd,
            valuesVersion: n,
          }),
          { inputSelectorProps: l, safeValue: d } = _({
            allowed: A,
            control: M,
            onChange: (e) => {
              (0, D.startTransition)(() => {
                i(
                  (t) => ({ ...t, reserveRatioPercent: e }),
                  o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            value: e.reserveRatioPercent,
            valuesVersion: n,
          }),
          f = p(a);
        return (0, O.jsx)(u, {
          screenReaderContent: (0, O.jsx)(t, {
            id: `learningBlock.bankCreditMoneyMultiplier.controlsDescription`,
            defaultMessage: `Adjust the initial deposit and required reserve ratio. In this idealized textbook upper bound, the initial deposit adds new reserves, each bank lends the maximum, every loan is spent and fully redeposited, banks hold no excess reserves, and no currency leaves the banking system.`,
          }),
          children: (0, O.jsx)(ee, {
            inputs: [
              {
                variable: a.formatMessage({
                  id: `learningBlock.bankCreditMoneyMultiplier.initialDeposit`,
                  defaultMessage: `Initial deposit`,
                }),
                unit: b(a, x(a)),
                ...s,
                ...f,
                ariaValueText: R(a, c),
              },
              {
                variable: a.formatMessage({
                  id: `learningBlock.bankCreditMoneyMultiplier.reserveRatio`,
                  defaultMessage: `Required reserve ratio`,
                }),
                unit: `%`,
                ...l,
                ...f,
                ariaValueText: a.formatNumber(d / 100, {
                  maximumFractionDigits: 1,
                  style: `percent`,
                }),
              },
            ],
          }),
        });
      }),
      (Y = ({ index: e, intl: t, reserveRate: n, round: r, x: i, y: a }) => {
        let o = B({
            deposit: r.deposit,
            maximumDeposit: k.max,
            maximumWidth: F,
            x: i,
          }),
          s = U({
            deposit: r.deposit,
            height: I,
            maximumDeposit: k.max,
            maximumWidth: F,
            reserveRate: n,
            x: o.x,
            y: a + 48,
          }),
          c = s.boundaryX,
          l = F / 2 - 12,
          u = Math.max(12, Math.min(l, c - i + 16 - 4)),
          d = Math.max(12, Math.min(l, i + F + 16 - c - 4)),
          f = t.formatMessage(
            {
              id: `learningBlock.bankCreditMoneyMultiplier.bankNumber`,
              defaultMessage: `Bank {number}`,
            },
            { number: e + 1 },
          );
        return (0, O.jsxs)(`g`, {
          "data-bank-index": e + 1,
          children: [
            (0, O.jsx)(G, {
              className: `text-xs`,
              fill: N.mutedText,
              maximumWidth: F,
              textAnchor: `middle`,
              x: i + F / 2,
              y: a + 8,
              children: f,
            }),
            (0, O.jsx)(G, {
              className: `text-xs font-semibold`,
              fill: N.text,
              maximumWidth: 144,
              textAnchor: `middle`,
              x: i + F / 2,
              y: a + 28,
              children: R(t, r.deposit),
            }),
            (0, O.jsx)(K, { geometry: s, index: e }),
            (0, O.jsx)(G, {
              className: `text-xs font-semibold`,
              "data-reserve-amount": ``,
              fill: N.text,
              maximumWidth: u,
              textAnchor: `end`,
              x: c - 4,
              y: a + 80,
              children: R(t, r.reserve),
            }),
            (0, O.jsx)(G, {
              className: `text-xs font-semibold`,
              "data-loan-amount": ``,
              fill: N.text,
              maximumWidth: d,
              textAnchor: `start`,
              x: c + 4,
              y: a + 80,
              children: R(t, r.loan),
            }),
          ],
        });
      }),
      (X = ({
        cumulativeDeposits: e,
        fullChainDepositLimit: t,
        intl: n,
        multiplier: r,
        progress: i,
      }) => {
        let a = 264 * Math.min(Math.max(i, 0), 1),
          o = n.formatMessage(
            {
              id: `learningBlock.bankCreditMoneyMultiplier.depositsShown`,
              defaultMessage: `4-round total {amount}`,
            },
            { amount: R(n, e) },
          ),
          s = n.formatMessage(
            {
              id: `learningBlock.bankCreditMoneyMultiplier.totalLimit`,
              defaultMessage: `Total limit {amount}`,
            },
            { amount: R(n, t) },
          );
        return (0, O.jsxs)(`g`, {
          "data-summary": ``,
          children: [
            (0, O.jsx)(G, {
              className: `text-xs`,
              fill: N.mutedText,
              maximumWidth: 124,
              x: 24,
              y: 280,
              children: o,
            }),
            (0, O.jsx)(G, {
              className: `text-xs`,
              fill: N.mutedText,
              maximumWidth: 124,
              textAnchor: `end`,
              x: 288,
              y: 280,
              children: s,
            }),
            (0, O.jsx)(`rect`, {
              fill: `var(--learning-block-accent-surface)`,
              height: `12`,
              rx: `6`,
              width: 264,
              x: 24,
              y: 288,
            }),
            (0, O.jsx)(`rect`, {
              fill: N.text,
              height: `12`,
              rx: `6`,
              width: a,
              x: 24,
              y: 288,
            }),
            (0, O.jsx)(G, {
              className: `text-xs font-semibold`,
              fill: N.text,
              maximumWidth: 92,
              textAnchor: `end`,
              x: 392,
              y: 300,
              children: `${z(n, r)}×`,
            }),
          ],
        });
      }),
      (Z = ({ ariaLabel: e, reserveRate: t, rounds: n }) =>
        (0, O.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-6`,
          children: (0, O.jsxs)(`svg`, {
            "aria-label": e,
            className: `h-full w-full max-w-[430px]`,
            role: `img`,
            viewBox: `0 0 384 96`,
            children: [
              n.slice(0, 3).map((e, n) => {
                let r = 16 + n * 120,
                  i = B({
                    deposit: e.deposit,
                    maximumDeposit: k.max,
                    maximumWidth: 104,
                    x: r,
                  }),
                  a = U({
                    deposit: e.deposit,
                    height: I,
                    maximumDeposit: k.max,
                    maximumWidth: 104,
                    reserveRate: t,
                    x: i.x,
                    y: 40,
                  });
                return (0, O.jsx)(K, { geometry: a, index: n }, n);
              }),
              (0, O.jsx)(`text`, {
                className: `text-xs font-semibold`,
                fill: N.mutedText,
                textAnchor: `end`,
                x: `376`,
                y: `54`,
                children: `…`,
              }),
            ],
          }),
        })),
      (Q = ({ presentationMode: e, values: t }) => {
        "use forget";
        let n = r(),
          i = T(t),
          a = n.formatMessage({
            id: `learningBlock.bankCreditMoneyMultiplier.reserveLegend`,
            defaultMessage: `Required reserves`,
          }),
          o = n.formatMessage({
            id: `learningBlock.bankCreditMoneyMultiplier.loanLegend`,
            defaultMessage: `Loans`,
          }),
          s = n.formatMessage(
            {
              id: `learningBlock.bankCreditMoneyMultiplier.visualizationDescription`,
              defaultMessage: `Idealized four-bank deposit chain. The initial deposit is {initialDeposit}, which adds the same amount of new reserves. Each bank keeps {reserveRatio} and lends the rest; each loan is spent and redeposited at the next bank. The four deposits shown total {depositsShown}, and the sequence continues toward {totalDeposits} in total deposits with a multiplier of {multiplier}.`,
            },
            {
              initialDeposit: R(n, i.initialDepositUsd),
              reserveRatio: n.formatNumber(i.reserveRate, {
                maximumFractionDigits: 1,
                style: `percent`,
              }),
              depositsShown: R(n, i.cumulativeDepositsShown),
              totalDeposits: R(n, i.fullChainDepositLimit),
              multiplier: z(n, i.simpleDepositMultiplier),
            },
          );
        if (e === `thumbnail`)
          return (0, O.jsx)(Z, {
            ariaLabel: s,
            reserveRate: i.reserveRate,
            rounds: i.rounds,
          });
        let c = [
            { x: 24, y: 32 },
            { x: 232, y: 32 },
            { x: 232, y: 152 },
            { x: 24, y: 152 },
          ],
          l = i.rounds.map((e, t) => {
            let n = c[t],
              r = B({
                deposit: e.deposit,
                maximumDeposit: k.max,
                maximumWidth: F,
                x: n.x,
              });
            return U({
              deposit: e.deposit,
              height: I,
              maximumDeposit: k.max,
              maximumWidth: F,
              reserveRate: i.reserveRate,
              x: r.x,
              y: n.y + 48,
            });
          });
        return (0, O.jsx)(`div`, {
          className: `text-token-text-primary flex h-full w-full items-center justify-center p-6`,
          children: (0, O.jsxs)(`svg`, {
            "aria-label": s,
            className: `h-full w-full max-w-[480px]`,
            role: `img`,
            viewBox: `0 0 ${P.width} ${P.height}`,
            children: [
              (0, O.jsx)(`rect`, {
                fill: N.reserve,
                height: `8`,
                rx: `4`,
                width: `16`,
                x: `24`,
                y: `8`,
              }),
              (0, O.jsx)(G, {
                className: `text-xs font-semibold`,
                fill: N.mutedText,
                maximumWidth: 144,
                x: `48`,
                y: `16`,
                children: a,
              }),
              (0, O.jsx)(`rect`, {
                fill: N.loan,
                height: `8`,
                rx: `4`,
                width: `16`,
                x: `224`,
                y: `8`,
              }),
              (0, O.jsx)(G, {
                className: `text-xs font-semibold`,
                fill: N.mutedText,
                maximumWidth: 144,
                x: `248`,
                y: `16`,
                children: o,
              }),
              (0, O.jsx)(g, {
                color: N.loan,
                "data-connector": `bank-1-to-bank-2`,
                from: { x: l[0].x + l[0].barWidth, y: 88 },
                strokeWidth: 2,
                to: { x: l[1].x - L, y: 88 },
                variant: `roundedArrowAccent`,
              }),
              (0, O.jsxs)(`g`, {
                "data-connector": `bank-2-to-bank-3`,
                children: [
                  (0, O.jsx)(g, {
                    color: N.loan,
                    from: { x: l[1].x + l[1].barWidth, y: 88 },
                    strokeWidth: 2,
                    to: { x: 408, y: 88 },
                    variant: `solidAccent`,
                  }),
                  (0, O.jsx)(g, {
                    color: N.loan,
                    from: { x: 408, y: 88 },
                    strokeWidth: 2,
                    to: { x: 408, y: 208 },
                    variant: `solidAccent`,
                  }),
                  (0, O.jsx)(g, {
                    color: N.loan,
                    from: { x: 408, y: 208 },
                    strokeWidth: 2,
                    to: { x: l[2].x + l[2].barWidth + L, y: 208 },
                    variant: `roundedArrowAccent`,
                  }),
                ],
              }),
              (0, O.jsx)(g, {
                color: N.loan,
                "data-connector": `bank-3-to-bank-4`,
                from: { x: l[2].x, y: 208 },
                strokeWidth: 2,
                to: { x: l[3].x + l[3].barWidth + L, y: 208 },
                variant: `roundedArrowAccent`,
              }),
              (0, O.jsx)(g, {
                color: N.loan,
                "data-connector": `continuation`,
                from: { x: l[3].x, y: 208 },
                opacity: 1,
                strokeWidth: 2,
                to: { x: 24, y: 208 },
                variant: `guideDashed`,
              }),
              (0, O.jsx)(`text`, {
                className: `text-xs font-semibold`,
                fill: N.mutedText,
                textAnchor: `middle`,
                x: `8`,
                y: `216`,
                children: `…`,
              }),
              i.rounds.map((e, t) =>
                (0, O.jsx)(
                  Y,
                  {
                    index: t,
                    intl: n,
                    reserveRate: i.reserveRate,
                    round: e,
                    x: c[t].x,
                    y: c[t].y,
                  },
                  t,
                ),
              ),
              (0, O.jsx)(X, {
                cumulativeDeposits: i.cumulativeDepositsShown,
                fullChainDepositLimit: i.fullChainDepositLimit,
                intl: n,
                multiplier: i.simpleDepositMultiplier,
                progress: i.visibleProgress,
              }),
            ],
          }),
        });
      }));
  }))();
}
$();
export {
  q as BankCreditMoneyMultiplierCaption,
  J as BankCreditMoneyMultiplierControls,
  Q as BankCreditMoneyMultiplierVisualization,
};
//# sourceMappingURL=visualization-8adf029c4da1.js.map
