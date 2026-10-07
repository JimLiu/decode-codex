import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { n as h, t as g } from "./svg-arrow-110061980a04.js";
import {
  a as _,
  i as v,
  o as y,
  r as b,
  s as x,
  t as S,
} from "./model-21889c1e147f.js";
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (c(),
      a(),
      r(),
      l(),
      p(),
      h(),
      y(),
      (C = o()),
      (w = `var(--learning-block-accent)`),
      (T = `var(--border-heavy)`),
      (E = (e, t) =>
        ({
          fetch: e.formatMessage({
            id: `learningBlock.cpuFetchDecodeExecute.phase.fetch`,
            defaultMessage: `Fetch`,
          }),
          decode: e.formatMessage({
            id: `learningBlock.cpuFetchDecodeExecute.phase.decode`,
            defaultMessage: `Decode`,
          }),
          execute: e.formatMessage({
            id: `learningBlock.cpuFetchDecodeExecute.phase.execute`,
            defaultMessage: `Execute`,
          }),
          "next-fetch": e.formatMessage({
            id: `learningBlock.cpuFetchDecodeExecute.phase.nextFetch`,
            defaultMessage: `Next fetch`,
          }),
        })[t]),
      (D = (e, t) => {
        switch (t.activePath) {
          case `ready`:
            return e.formatMessage({
              id: `learningBlock.cpuFetchDecodeExecute.transfer.ready`,
              defaultMessage: `PC ready`,
            });
          case `pc-mar`:
            return `PC → MAR`;
          case `address`:
            return e.formatMessage({
              id: `learningBlock.cpuFetchDecodeExecute.transfer.address`,
              defaultMessage: `MAR → memory`,
            });
          case `data`:
          case `operand`:
            return e.formatMessage({
              id: `learningBlock.cpuFetchDecodeExecute.transfer.data`,
              defaultMessage: `Memory → MDR`,
            });
          case `mdr-cir`:
            return `MDR → CIR`;
          case `decode`:
            return e.formatMessage({
              id: `learningBlock.cpuFetchDecodeExecute.transfer.decode`,
              defaultMessage: `CIR → control unit`,
            });
          case `alu`:
            return `MDR → ALU → ACC`;
          case `load`:
            return `MDR → ACC`;
          case `branch`:
            return e.formatMessage({
              id: `learningBlock.cpuFetchDecodeExecute.transfer.branch`,
              defaultMessage: `Control unit → PC`,
            });
        }
      }),
      (O = (e, t) => {
        switch (t.step) {
          case 0:
            return e.formatMessage(
              {
                id: `learningBlock.cpuFetchDecodeExecute.step.ready`,
                defaultMessage: `PC holds address {address}.`,
              },
              { address: t.instructionAddress },
            );
          case 1:
            return e.formatMessage(
              {
                id: `learningBlock.cpuFetchDecodeExecute.step.pcMar`,
                defaultMessage: `PC → MAR: address {address}.`,
              },
              { address: t.instructionAddress },
            );
          case 2:
            return e.formatMessage(
              {
                id: `learningBlock.cpuFetchDecodeExecute.step.read`,
                defaultMessage: `MAR selects {address}; PC advances to {next}.`,
              },
              { address: t.instructionAddress, next: t.pc },
            );
          case 3:
            return e.formatMessage(
              {
                id: `learningBlock.cpuFetchDecodeExecute.step.mdr`,
                defaultMessage: `Memory → MDR: {instruction}.`,
              },
              { instruction: t.instruction },
            );
          case 4:
            return e.formatMessage(
              {
                id: `learningBlock.cpuFetchDecodeExecute.step.cir`,
                defaultMessage: `MDR → CIR: {instruction}.`,
              },
              { instruction: t.instruction },
            );
          case 5:
            return e.formatMessage(
              {
                id: `learningBlock.cpuFetchDecodeExecute.step.decode`,
                defaultMessage: `CU decodes {instruction}; ACC is unchanged.`,
              },
              { instruction: t.instruction },
            );
          case 6:
            return t.instruction.startsWith(`JUMP`)
              ? e.formatMessage(
                  {
                    id: `learningBlock.cpuFetchDecodeExecute.step.branchPrepare`,
                    defaultMessage: `CU selects branch target {address}.`,
                  },
                  { address: t.nextAddress },
                )
              : e.formatMessage(
                  {
                    id: `learningBlock.cpuFetchDecodeExecute.step.operand`,
                    defaultMessage: `MAR selects {address}; MDR receives operand {value}.`,
                  },
                  { address: t.dataAddress, value: t.dataValue },
                );
          case 7:
            return t.instruction.startsWith(`JUMP`)
              ? e.formatMessage(
                  {
                    id: `learningBlock.cpuFetchDecodeExecute.step.branch`,
                    defaultMessage: `Execute redirects PC to {address}; ACC is unchanged.`,
                  },
                  { address: t.nextAddress },
                )
              : t.instruction.startsWith(`LOAD`)
                ? e.formatMessage(
                    {
                      id: `learningBlock.cpuFetchDecodeExecute.step.load`,
                      defaultMessage: `MDR loads {value} into ACC.`,
                    },
                    { value: t.accumulator },
                  )
                : e.formatMessage(
                    {
                      id: `learningBlock.cpuFetchDecodeExecute.step.alu`,
                      defaultMessage: `The ALU adds {operand}; ACC becomes {value}.`,
                    },
                    { operand: t.dataValue, value: t.accumulator },
                  );
          default:
            return e.formatMessage(
              {
                id: `learningBlock.cpuFetchDecodeExecute.step.nextFetch`,
                defaultMessage: `The next fetch copies address {address} into MAR.`,
              },
              { address: t.nextAddress },
            );
        }
      }),
      (k = ({ active: e, label: n, value: r }) =>
        (0, C.jsxs)(`div`, {
          className: t(
            `flex min-h-6 min-w-0 gap-x-1 rounded-md border px-2 py-0.5`,
            typeof r == `string` && r.length > 4
              ? `flex-col items-start justify-center`
              : `items-center justify-between`,
            e
              ? `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)]`
              : `border-token-border-light bg-token-bg-primary`,
          ),
          children: [
            (0, C.jsx)(`span`, {
              className: t(
                `text-xs font-semibold whitespace-nowrap`,
                e
                  ? `text-[var(--learning-block-accent)]`
                  : `text-token-text-secondary`,
              ),
              children: n,
            }),
            r === void 0
              ? null
              : (0, C.jsx)(`span`, {
                  className: `text-token-text-primary text-xs font-semibold whitespace-nowrap`,
                  children: r,
                }),
          ],
        })),
      (A = ({ active: e, direction: t = `right` }) => {
        let n = t === `down`;
        return (0, C.jsx)(`svg`, {
          "aria-hidden": `true`,
          className: n ? `h-3 w-full` : `h-4 w-full`,
          preserveAspectRatio: `none`,
          viewBox: n ? `0 0 18 14` : `0 0 22 16`,
          children: (0, C.jsx)(g, {
            anchor: n ? { x: 9, y: 1 } : { x: 1, y: 8 },
            color: e ? w : T,
            maxLength: n ? 12 : 20,
            minLength: n ? 12 : 20,
            size: 1,
            strokeWidth: e ? 2.5 : 1.5,
            toward: n ? { x: 9, y: 13 } : { x: 21, y: 8 },
          }),
        });
      }),
      (j = ({ frame: e, intl: r }) => {
        let i =
            e.step < 2
              ? null
              : e.step >= 8
                ? e.nextAddress
                : e.step >= 6 && !e.instruction.startsWith(`JUMP`)
                  ? e.dataAddress
                  : e.instructionAddress,
          a = [
            { address: 20, value: e.instruction },
            { address: 21, value: `STORE 43` },
            { address: 24, value: `LOAD 42` },
            { address: 42, value: String(e.dataValue) },
          ];
        return (0, C.jsxs)(`section`, {
          className: `border-token-border-light bg-token-bg-primary flex min-w-0 flex-col gap-1 rounded-lg border p-2 @md:h-full @md:justify-center @md:p-3`,
          "data-cpu-memory": !0,
          children: [
            (0, C.jsxs)(`div`, {
              className: `flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5`,
              children: [
                (0, C.jsx)(`span`, {
                  className: `text-token-text-secondary text-xs font-semibold`,
                  children: (0, C.jsx)(n, {
                    id: `learningBlock.cpuFetchDecodeExecute.memory`,
                    defaultMessage: `Main memory`,
                  }),
                }),
                (0, C.jsx)(`span`, {
                  className: `text-token-text-tertiary text-xs whitespace-nowrap`,
                  children: (0, C.jsx)(n, {
                    id: `learningBlock.cpuFetchDecodeExecute.memoryColumns`,
                    defaultMessage: `Address · Value`,
                  }),
                }),
              ],
            }),
            (0, C.jsx)(`div`, {
              className: `grid min-w-0 grid-cols-2 gap-1 @md:grid-cols-1`,
              "data-cpu-memory-rows": !0,
              children: a.map((e) =>
                (0, C.jsxs)(
                  `div`,
                  {
                    className: t(
                      `flex min-h-6 min-w-0 items-center justify-between gap-1 rounded px-1.5 py-0.5`,
                      e.address === i
                        ? `bg-[var(--learning-block-accent-surface)]`
                        : `bg-token-bg-secondary`,
                    ),
                    children: [
                      (0, C.jsx)(`span`, {
                        className: `text-token-text-secondary text-xs font-semibold`,
                        children: r.formatNumber(e.address),
                      }),
                      (0, C.jsx)(`span`, {
                        className: `text-token-text-primary text-xs whitespace-nowrap`,
                        children: e.value,
                      }),
                    ],
                  },
                  e.address,
                ),
              ),
            }),
          ],
        });
      }),
      (M = ({ active: e, compact: n, direction: r, label: i }) => {
        let a = r === `to-memory`;
        return (0, C.jsxs)(`div`, {
          className: `flex min-w-0 flex-col items-center justify-center gap-0.5`,
          children: [
            (0, C.jsx)(`svg`, {
              "aria-hidden": `true`,
              className: n ? `h-4 w-12` : `h-4 w-full`,
              preserveAspectRatio: `none`,
              viewBox: n ? `0 0 80 16` : `0 0 100 16`,
              children: (0, C.jsx)(g, {
                anchor: n ? { x: 40, y: a ? 15 : 1 } : { x: a ? 99 : 1, y: 8 },
                color: e ? w : T,
                maxLength: n ? 14 : 98,
                minLength: n ? 14 : 98,
                size: 1,
                strokeWidth: e ? 2.5 : 1.5,
                toward: n ? { x: 40, y: a ? 1 : 15 } : { x: a ? 1 : 99, y: 8 },
              }),
            }),
            (0, C.jsx)(`span`, {
              className: t(
                `max-w-full text-center text-xs font-semibold`,
                e
                  ? `text-[var(--learning-block-accent)]`
                  : `text-token-text-tertiary`,
              ),
              children: i,
            }),
          ],
        });
      }),
      (N = ({ compact: e, frame: t, intl: n }) => {
        let r = t.activePath === `address` || t.activePath === `operand`,
          i = t.activePath === `data` || t.activePath === `operand`,
          a =
            t.step === 2 ||
            t.step === 3 ||
            (t.step === 6 && !t.instruction.startsWith(`JUMP`)),
          o = n.formatMessage({
            id: `learningBlock.cpuFetchDecodeExecute.addressBus`,
            defaultMessage: `Address`,
          }),
          s = n.formatMessage({
            id: `learningBlock.cpuFetchDecodeExecute.dataBus`,
            defaultMessage: `Data`,
          }),
          c = a
            ? n.formatMessage({
                id: `learningBlock.cpuFetchDecodeExecute.controlRead`,
                defaultMessage: `Read`,
              })
            : n.formatMessage({
                id: `learningBlock.cpuFetchDecodeExecute.controlBus`,
                defaultMessage: `Control`,
              });
        return (0, C.jsxs)(`div`, {
          className: e
            ? `grid w-full grid-cols-3 gap-2 @md:hidden`
            : `hidden min-w-0 flex-col justify-center gap-4 @md:flex`,
          "data-cpu-buses": e ? `compact` : `wide`,
          children: [
            (0, C.jsx)(M, {
              active: r,
              compact: e,
              direction: `to-memory`,
              label: o,
            }),
            (0, C.jsx)(M, {
              active: i,
              compact: e,
              direction: `to-cpu`,
              label: s,
            }),
            (0, C.jsx)(M, {
              active: a,
              compact: e,
              direction: `to-memory`,
              label: c,
            }),
          ],
        });
      }),
      (P = ({ frame: e }) => {
        let t = e.activePath === `alu`,
          r = e.activePath === `load`,
          i = e.activePath === `branch`;
        return (0, C.jsxs)(`section`, {
          className: `border-token-border-light bg-token-bg-primary relative flex min-w-0 flex-col justify-center gap-1 rounded-lg border p-2 @md:h-full @md:p-3`,
          "data-cpu-core": !0,
          children: [
            (0, C.jsx)(`span`, {
              className: `text-token-text-secondary text-xs font-semibold`,
              children: (0, C.jsx)(n, {
                id: `learningBlock.cpuFetchDecodeExecute.cpu`,
                defaultMessage: `CPU`,
              }),
            }),
            i
              ? (0, C.jsx)(`svg`, {
                  "aria-hidden": `true`,
                  className: `pointer-events-none h-4 w-full`,
                  preserveAspectRatio: `none`,
                  viewBox: `0 0 300 16`,
                  children: (0, C.jsx)(g, {
                    anchor: { x: 282, y: 8 },
                    color: w,
                    maxLength: 258,
                    minLength: 258,
                    size: 1,
                    strokeWidth: 2.5,
                    toward: { x: 24, y: 8 },
                  }),
                })
              : null,
            (0, C.jsxs)(`div`, {
              className: `grid min-w-0 items-center gap-y-1`,
              style: {
                gridTemplateColumns: `minmax(0, 1fr) 22px minmax(0, 1fr) 22px minmax(0, 1fr)`,
              },
              children: [
                (0, C.jsx)(k, {
                  active: e.activeRegister === `PC`,
                  label: `PC`,
                  value: e.pc,
                }),
                (0, C.jsx)(A, { active: e.activePath === `pc-mar` }),
                (0, C.jsx)(k, {
                  active: e.activeRegister === `MAR`,
                  label: `MAR`,
                  value: e.mar,
                }),
                (0, C.jsx)(`span`, { "aria-hidden": `true` }),
                (0, C.jsx)(`span`, { "aria-hidden": `true` }),
                (0, C.jsx)(k, {
                  active: e.activeRegister === `MDR`,
                  label: `MDR`,
                  value: e.mdr,
                }),
                (0, C.jsx)(A, { active: e.activePath === `mdr-cir` }),
                (0, C.jsx)(k, {
                  active: e.activeRegister === `CIR`,
                  label: `CIR`,
                  value: e.cir,
                }),
                (0, C.jsx)(A, { active: e.activePath === `decode` }),
                (0, C.jsx)(k, {
                  active: e.activeRegister === `CU` || i,
                  label: `CU`,
                }),
                (0, C.jsx)(`div`, {
                  className: `h-3`,
                  style: { gridColumn: `1 / -1` },
                  children: r
                    ? (0, C.jsx)(`svg`, {
                        "aria-hidden": `true`,
                        className: `h-3 w-full`,
                        preserveAspectRatio: `none`,
                        viewBox: `0 0 300 14`,
                        children: (0, C.jsx)(g, {
                          anchor: { x: 42, y: 1 },
                          color: w,
                          maxLength: 145,
                          minLength: 145,
                          size: 1,
                          strokeWidth: 2.5,
                          toward: { x: 186, y: 13 },
                        }),
                      })
                    : (0, C.jsx)(`div`, {
                        style: { width: `calc((100% - 44px) / 3)` },
                        children: (0, C.jsx)(A, {
                          active: t,
                          direction: `down`,
                        }),
                      }),
                }),
                (0, C.jsx)(k, { active: t, label: `ALU` }),
                (0, C.jsx)(A, { active: t }),
                (0, C.jsx)(k, {
                  active: e.activeRegister === `ACC` || r,
                  label: `ACC`,
                  value: e.accumulator,
                }),
                (0, C.jsx)(`span`, { "aria-hidden": `true` }),
                (0, C.jsx)(`span`, { "aria-hidden": `true` }),
              ],
            }),
          ],
        });
      }),
      (F = ({ frame: e, intl: n }) => {
        let r = e.activePath === `address`,
          i =
            e.activePath === `pc-mar` ||
            e.activePath === `mdr-cir` ||
            e.activePath === `decode` ||
            e.activePath === `alu` ||
            e.activePath === `load` ||
            e.activePath === `branch`;
        return (0, C.jsxs)(`div`, {
          "aria-label": n.formatMessage(
            {
              id: `learningBlock.cpuFetchDecodeExecute.thumbnailAria`,
              defaultMessage: `CPU and main memory instruction cycle: {transfer}.`,
            },
            { transfer: D(n, e) },
          ),
          className: `text-token-text-primary flex h-full w-full items-center justify-center gap-1 px-1`,
          role: `img`,
          children: [
            (0, C.jsxs)(`div`, {
              className: `border-token-border-light bg-token-bg-primary flex h-12 w-7 shrink-0 flex-col justify-center gap-0.5 rounded border p-1`,
              children: [
                (0, C.jsx)(`span`, {
                  className: `text-token-text-secondary text-center text-xs font-semibold`,
                  children: `RAM`,
                }),
                (0, C.jsx)(`span`, {
                  className: `h-1.5 rounded-sm bg-[var(--learning-block-accent-surface)]`,
                }),
                (0, C.jsx)(`span`, {
                  className: `bg-token-bg-secondary h-1.5 rounded-sm`,
                }),
              ],
            }),
            (0, C.jsx)(`svg`, {
              "aria-hidden": `true`,
              className: `h-4 w-4 shrink-0`,
              viewBox: `0 0 18 16`,
              children: (0, C.jsx)(g, {
                anchor: r ? { x: 17, y: 8 } : { x: 1, y: 8 },
                color: e.activePath === `ready` || i ? T : w,
                maxLength: 16,
                minLength: 16,
                size: 1,
                strokeWidth: 2,
                toward: r ? { x: 1, y: 8 } : { x: 17, y: 8 },
              }),
            }),
            (0, C.jsx)(`div`, {
              className: t(
                `flex h-10 w-8 shrink-0 items-center justify-center rounded border text-xs font-semibold`,
                i
                  ? `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)] text-[var(--learning-block-accent)]`
                  : `border-token-border-light bg-token-bg-primary text-token-text-secondary`,
              ),
              children: `CPU`,
            }),
          ],
        });
      }),
      (I = ({ values: e, presentationMode: n }) => {
        "use forget";
        let r = i(),
          a = b(e);
        if (n === `thumbnail`) return (0, C.jsx)(F, { frame: a, intl: r });
        let o = [`fetch`, `decode`, `execute`];
        return (0, C.jsxs)(`div`, {
          "aria-label": r.formatMessage(
            {
              id: `learningBlock.cpuFetchDecodeExecute.visualizationAria`,
              defaultMessage: `CPU instruction cycle. {phase}. {description} Registers: PC {pc}, MAR {mar}, MDR {mdr}, CIR {cir}, accumulator {accumulator}.`,
            },
            {
              accumulator: a.accumulator,
              cir: a.cir,
              description: O(r, a),
              mar: a.mar,
              mdr: a.mdr,
              pc: a.pc,
              phase: E(r, a.phase),
            },
          ),
          className: `text-token-text-primary @container flex h-[344px] w-full min-w-0 flex-col gap-1 px-6 pb-5`,
          "data-learning-block-wide-width": `44rem`,
          "data-cpu-fetch-decode-execute-visualization": !0,
          role: `img`,
          children: [
            (0, C.jsxs)(`div`, {
              className: `flex min-w-0 flex-wrap items-center justify-center gap-x-1 gap-y-0.5`,
              children: [
                o.map((e, n) =>
                  (0, C.jsxs)(
                    `div`,
                    {
                      className: `flex min-w-0 items-center gap-1`,
                      children: [
                        (0, C.jsx)(`span`, {
                          className: t(
                            `rounded-full px-1.5 py-0.5 text-xs font-semibold whitespace-nowrap`,
                            a.phase === e ||
                              (e === `fetch` && a.phase === `next-fetch`)
                              ? `bg-[var(--learning-block-accent-surface)] text-[var(--learning-block-accent)]`
                              : `text-token-text-tertiary`,
                          ),
                          children:
                            e === `fetch` && a.phase === `next-fetch`
                              ? E(r, `next-fetch`)
                              : E(r, e),
                        }),
                        n < o.length - 1
                          ? (0, C.jsx)(`span`, {
                              "aria-hidden": `true`,
                              className: `text-token-text-tertiary text-xs`,
                              children: `→`,
                            })
                          : null,
                      ],
                    },
                    e,
                  ),
                ),
                (0, C.jsx)(`span`, {
                  "aria-hidden": `true`,
                  className: t(
                    `text-xs font-semibold`,
                    a.phase === `next-fetch`
                      ? `text-[var(--learning-block-accent)]`
                      : `text-token-text-tertiary`,
                  ),
                  children: `↺`,
                }),
              ],
            }),
            (0, C.jsxs)(`div`, {
              className: `mx-auto grid h-full min-h-0 w-full max-w-[760px] grid-cols-1 items-stretch gap-1 @md:grid-cols-[minmax(0,0.92fr)_minmax(100px,0.46fr)_minmax(0,1.62fr)] @md:gap-3`,
              "data-cpu-diagram": !0,
              children: [
                (0, C.jsx)(j, { frame: a, intl: r }),
                (0, C.jsx)(N, { compact: !0, frame: a, intl: r }),
                (0, C.jsx)(N, { compact: !1, frame: a, intl: r }),
                (0, C.jsx)(P, { frame: a }),
              ],
            }),
          ],
        });
      }),
      (L = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = b(e),
          o = x(e),
          c = [
            {
              value: 0,
              label: r.formatMessage({
                id: `learningBlock.cpuFetchDecodeExecute.example.load`,
                defaultMessage: `Load`,
              }),
            },
            {
              value: 1,
              label: r.formatMessage({
                id: `learningBlock.cpuFetchDecodeExecute.example.add`,
                defaultMessage: `Add`,
              }),
            },
            {
              value: 2,
              label: r.formatMessage({
                id: `learningBlock.cpuFetchDecodeExecute.example.branch`,
                defaultMessage: `Branch`,
              }),
            },
          ];
        return (0, C.jsx)(d, {
          screenReaderContent: (0, C.jsx)(n, {
            id: `learningBlock.cpuFetchDecodeExecute.controlsDescription`,
            defaultMessage: `Select an instruction example and move through each CPU transfer.`,
          }),
          children: (0, C.jsx)(m, {
            inputs: [
              {
                ...S,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.cpuFetchDecodeExecute.stepControl`,
                  defaultMessage: `Instruction-cycle step`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.cpuFetchDecodeExecute.stepControlValue`,
                    defaultMessage: `{phase}: {description}`,
                  },
                  { description: O(r, a), phase: E(r, a.phase) },
                ),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, step: Math.round(e) }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                showValueInput: !1,
                sliderStyle: `stepped`,
                value: a.step,
              },
              {
                min: 0,
                max: 2,
                step: 1,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.cpuFetchDecodeExecute.exampleControl`,
                  defaultMessage: `Instruction example`,
                }),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, instructionExample: v(e) }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                options: c,
                value: _(o.instructionExample),
                variable: r.formatMessage({
                  id: `learningBlock.cpuFetchDecodeExecute.example`,
                  defaultMessage: `Example`,
                }),
                variableFormat: `text`,
              },
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = b(e);
        return (0, C.jsxs)(f, {
          reserveLines: 3,
          children: [
            (0, C.jsx)(u, { content: E(t, n.phase), variant: `title` }),
            (0, C.jsx)(u, { content: O(t, n) }),
          ],
        });
      }));
  }))();
}
z();
export {
  R as CpuFetchDecodeExecuteCaption,
  L as CpuFetchDecodeExecuteControls,
  I as CpuFetchDecodeExecuteVisualization,
};
//# sourceMappingURL=visualization-f8734cec8795.js.map
