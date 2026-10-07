import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, t as a } from "./learning-block-time-loop-b6cb74cababb.js";
import { a as o, r as s } from "./control-panel-8a714d48e044.js";
import { r as c, t as l } from "./input-selector-group-55b516b8b3e2.js";
import { a as u, i as d } from "./model-e47d7e4cfcac.js";
var f, p;
function m() {
  return (m = e(() => {
    (t(),
      o(),
      c(),
      (f = r()),
      (p = ({
        additionalInputs: e = [],
        optionCount: t,
        screenReaderContent: r,
        selectionCount: i,
      }) => {
        "use forget";
        let a = n(),
          o = a.formatMessage({
            id: `learningBlock.selectionProcess.optionsControlLabel`,
            defaultMessage: `Options`,
          }),
          c = a.formatMessage({
            id: `learningBlock.selectionProcess.drawsControlLabel`,
            defaultMessage: `Draws`,
          });
        return (0, f.jsx)(s, {
          screenReaderContent: r,
          children: (0, f.jsx)(l, {
            inputs: [
              {
                ...t,
                variable: o,
                formatValueForInput: (e) => `${Math.round(e)}`,
              },
              {
                ...i,
                variable: c,
                formatValueForInput: (e) => `${Math.round(e)}`,
              },
              ...e,
            ],
          }),
        });
      }));
  }))();
}
var h, g, _, v, y, b, x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (t(),
      i(),
      u(),
      (h = r()),
      (g = 320),
      (_ = 232),
      (v = 24),
      (y = 82),
      (b = 180),
      (x = 15),
      (S = (e, t) => (t <= 1 ? g / 2 : v + (272 * e) / (t - 1))),
      (C = (e, t, n) => e + (t - e) * n),
      (w = ({ emphasized: e, instanceId: t, tokenId: n, x: r, y: i }) =>
        (0, h.jsxs)(`g`, {
          "data-selection-token-instance": t,
          transform: `translate(${r} ${i})`,
          children: [
            (0, h.jsx)(`circle`, {
              r: x,
              fill: e
                ? `var(--learning-block-color-accent)`
                : `var(--learning-block-color-primary)`,
              fillOpacity: e ? 1 : 0.12,
              stroke: e
                ? `var(--learning-block-color-accent)`
                : `var(--learning-block-color-primary)`,
              strokeWidth: 1.5,
            }),
            (0, h.jsx)(`text`, {
              x: 0,
              y: 4,
              textAnchor: `middle`,
              fill: e ? `var(--text-inverted-static)` : `var(--text-primary)`,
              className: `text-xs font-semibold`,
              children: n,
            }),
          ],
        })),
      (T = ({
        draw: e,
        movementProgress: t,
        optionCount: n,
        resultCount: r,
      }) => {
        let i = S(e.selectedTokenId - 1, n),
          a = S(e.resultIndex, r);
        return { x: C(i, a, t), y: C(y, b, t) };
      }),
      (E = (e, t, n) =>
        e === `available`
          ? t.formatMessage({
              id: `learningBlock.selectionProcess.phaseAvailable`,
              defaultMessage: `Every visible token is equally likely.`,
            })
          : e === `selected`
            ? t.formatMessage(
                {
                  id: `learningBlock.selectionProcess.phaseSelected`,
                  defaultMessage: `Token {token} was selected.`,
                },
                { token: n },
              )
            : e === `moving`
              ? t.formatMessage(
                  {
                    id: `learningBlock.selectionProcess.phaseMoving`,
                    defaultMessage: `Token {token} is moving into the result.`,
                  },
                  { token: n },
                )
              : t.formatMessage(
                  {
                    id: `learningBlock.selectionProcess.phasePlaced`,
                    defaultMessage: `Token {token} is now in the result.`,
                  },
                  { token: n },
                )),
      (D = ({
        elapsedSeconds: e,
        model: t,
        presentationMode: r,
        resultLabel: i,
      }) => {
        "use forget";
        let a = n(),
          o = d(t, e),
          s = o.activeDraw,
          c =
            o.phase !== `placed` || t.mode === `ordered-with-replacement`
              ? s.availableTokenIds
              : s.availableTokenIds.filter((e) => e !== s.selectedTokenId),
          l = T({
            draw: s,
            movementProgress: o.movementProgress,
            optionCount: t.optionCount,
            resultCount: t.selectionCount,
          }),
          u = t.draws.slice(0, o.activeDrawIndex + 1),
          f = a.formatMessage({
            id: `learningBlock.selectionProcess.availableLabel`,
            defaultMessage: `Available`,
          }),
          p = a.formatMessage(
            {
              id: `learningBlock.selectionProcess.drawLabel`,
              defaultMessage: `Draw {current} of {total}`,
            },
            { current: o.activeDrawIndex + 1, total: t.selectionCount },
          ),
          m = c.length
            ? a.formatList(c.map((e) => `${e}`))
            : a.formatMessage({
                id: `learningBlock.selectionProcess.noAvailableTokens`,
                defaultMessage: `none`,
              }),
          v = t.draws
            .slice(0, o.settledDrawCount)
            .sort((e, t) => e.resultIndex - t.resultIndex)
            .map((e) => `${e.selectedTokenId}`),
          C = v.length
            ? a.formatList(v)
            : a.formatMessage({
                id: `learningBlock.selectionProcess.emptyResult`,
                defaultMessage: `empty`,
              }),
          D = a.formatMessage(
            {
              id: `learningBlock.selectionProcess.sceneAriaLabel`,
              defaultMessage: `{draw}. Available tokens are {available}. {phase} {resultLabel}: {result}.`,
            },
            {
              available: m,
              draw: p,
              phase: E(o.phase, a, s.selectedTokenId),
              result: C,
              resultLabel: i,
            },
          ),
          O = r === `thumbnail`;
        return (0, h.jsx)(`div`, {
          className: O
            ? `flex h-full w-full items-center justify-center p-1`
            : `learning-block-wide-safe-spacing flex h-full w-full items-center justify-center p-6 pb-14`,
          children: (0, h.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: O ? `0 34 ${g} 180` : `0 0 ${g} ${_}`,
            role: `img`,
            "aria-label": D,
            className: `text-token-text-primary h-full max-h-[280px] w-full max-w-[520px]`,
            children: [
              O
                ? null
                : (0, h.jsx)(`text`, {
                    x: g / 2,
                    y: 18,
                    textAnchor: `middle`,
                    fill: `var(--text-secondary)`,
                    className: `text-xs`,
                    children: p,
                  }),
              (0, h.jsx)(`text`, {
                x: g / 2,
                y: 48,
                textAnchor: `middle`,
                fill: `var(--text-secondary)`,
                className: `text-xs`,
                children: f,
              }),
              c
                .filter(
                  (e) =>
                    e !== s.selectedTokenId ||
                    (o.phase === `placed` &&
                      t.mode === `ordered-with-replacement`),
                )
                .map((e) =>
                  (0, h.jsx)(
                    w,
                    {
                      emphasized: !1,
                      instanceId: `available-${o.activeDrawIndex}-${e}`,
                      tokenId: e,
                      x: S(e - 1, t.optionCount),
                      y,
                    },
                    `available-${o.activeDrawIndex}-${e}`,
                  ),
                ),
              (0, h.jsx)(`text`, {
                x: g / 2,
                y: 142,
                textAnchor: `middle`,
                fill: `var(--text-secondary)`,
                className: `text-xs`,
                children: i,
              }),
              Array.from({ length: t.selectionCount }, (e, n) =>
                (0, h.jsx)(
                  `circle`,
                  {
                    cx: S(n, t.selectionCount),
                    cy: b,
                    r: x,
                    fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    stroke: `var(--learning-block-color-primary)`,
                    strokeDasharray: `3 3`,
                    strokeOpacity: 0.34,
                    strokeWidth: 1.5,
                  },
                  `result-slot-${n}`,
                ),
              ),
              u.map((e) => {
                let n = e.drawIndex === o.activeDrawIndex,
                  r = n ? l : { x: S(e.resultIndex, t.selectionCount), y: b };
                return (0, h.jsx)(
                  w,
                  {
                    emphasized: n && o.phase !== `available`,
                    instanceId: `selection-${e.drawIndex}-${e.selectedTokenId}`,
                    tokenId: e.selectedTokenId,
                    x: r.x,
                    y: r.y,
                  },
                  `selection-${e.drawIndex}`,
                );
              }),
            ],
          }),
        });
      }),
      (O = ({ model: e, presentationMode: t, resultLabel: r }) => {
        "use forget";
        let i = n();
        if (t === `thumbnail`)
          return (0, h.jsx)(D, {
            elapsedSeconds: e.durationSeconds,
            model: e,
            presentationMode: `thumbnail`,
            resultLabel: r,
          });
        let o = i.formatMessage(
          {
            id: `learningBlock.selectionProcess.timelineAriaLabel`,
            defaultMessage: `Animated construction of one {resultLabel}`,
          },
          { resultLabel: r },
        );
        return (0, h.jsx)(
          a,
          {
            ariaLabel: o,
            durationSeconds: e.durationSeconds,
            timeStepSeconds: 0.05,
            endPauseSeconds: 0.8,
            children: ({ time: t }) =>
              (0, h.jsx)(D, { elapsedSeconds: t, model: e, resultLabel: r }),
          },
          e.signature,
        );
      }));
  }))();
}
export { m as i, k as n, p as r, O as t };
//# sourceMappingURL=visualization-305a50d5ff5d.js.map
