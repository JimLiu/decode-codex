import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
var a, o, s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (n(),
      (a = i()),
      (o = {
        c: `var(--learning-block-accent)`,
        i: `var(--learning-block-color-secondary)`,
        g: `var(--learning-block-color-third)`,
        nx: `var(--learning-block-color-fourth)`,
      }),
      (s = [
        { key: `c`, label: `C`, width: 0.56 },
        { key: `i`, label: `I`, width: 0.2 },
        { key: `g`, label: `G`, width: 0.24 },
      ]),
      (c = [
        { key: `c`, label: `C`, width: 0.53 },
        { key: `i`, label: `I`, width: 0.18 },
        { key: `g`, label: `G`, width: 0.19 },
        { key: `nx`, label: `NX`, width: 0.1 },
      ]),
      (l = 36),
      (u = 88),
      (d = 248),
      (f = 44),
      (p = (e, t) => {
        switch (e) {
          case `c`:
            return t.formatMessage({
              id: `learningBlock.gdpExpenditureIdentity.householdsCaption`,
              defaultMessage: `households`,
            });
          case `i`:
            return t.formatMessage({
              id: `learningBlock.gdpExpenditureIdentity.firmsCaption`,
              defaultMessage: `firms`,
            });
          case `g`:
            return t.formatMessage({
              id: `learningBlock.gdpExpenditureIdentity.governmentCaption`,
              defaultMessage: `government`,
            });
          default:
            return t.formatMessage({
              id: `learningBlock.gdpExpenditureIdentity.tradeCaption`,
              defaultMessage: `trade`,
            });
        }
      }),
      (m = ({ content: e }) => {
        "use forget";
        let n = r(),
          i = e.includes(`X`) || e.includes(`M`),
          m = i ? c : s,
          h = n.formatMessage(
            {
              id: `learningBlock.gdpExpenditureIdentity.gdpExpenditureIdentityVisualizationShowingOutputSplit`,
              defaultMessage: `GDP expenditure identity visualization showing output split across consumption, investment, government spending, and {tradeLabel}.`,
            },
            {
              tradeLabel: i
                ? n.formatMessage({
                    id: `learningBlock.gdpExpenditureIdentity.netExportsAriaLabel`,
                    defaultMessage: `net exports`,
                  })
                : n.formatMessage({
                    id: `learningBlock.gdpExpenditureIdentity.noTradeAdjustmentAriaLabel`,
                    defaultMessage: `no trade adjustment`,
                  }),
            },
          ),
          g = l,
          _ = m.map((e) => {
            let t = d * e.width,
              n = { ...e, x: g, pixelWidth: t };
            return ((g += t), n);
          });
        return (0, a.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-4`,
          children: (0, a.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 320 220`,
            role: `img`,
            "aria-label": h,
            className: `mx-auto block h-full max-h-[240px] w-full max-w-[360px]`,
            children: [
              (0, a.jsx)(`text`, {
                x: 160,
                y: 30,
                textAnchor: `middle`,
                fill: `var(--text-primary)`,
                className: `text-xs`,
                children: i ? `Y = C + I + G + (X - M)` : `Y = C + I + G`,
              }),
              (0, a.jsx)(`text`, {
                x: 160,
                y: 50,
                textAnchor: `middle`,
                fill: `var(--text-secondary)`,
                className: `text-xs`,
                children: (0, a.jsx)(t, {
                  id: `learningBlock.gdpExpenditureIdentity.outputSumCaption`,
                  defaultMessage: `output is the sum of spending categories`,
                }),
              }),
              (0, a.jsx)(`rect`, {
                x: l,
                y: u,
                width: d,
                height: f,
                rx: 12,
                fill: `var(--constant-background)`,
                stroke: `var(--border-subtle)`,
                strokeWidth: 1.5,
              }),
              _.map((e, t) =>
                (0, a.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, a.jsx)(`rect`, {
                        x: e.x,
                        y: u,
                        width: e.pixelWidth,
                        height: f,
                        fill: o[e.key],
                        stroke: `var(--border-subtle)`,
                        strokeWidth: 1,
                        rx:
                          e.pixelWidth > 36 && (t === 0 || t === _.length - 1)
                            ? 10
                            : 0,
                      }),
                      (0, a.jsx)(`text`, {
                        x: e.x + e.pixelWidth / 2,
                        y: 115,
                        textAnchor: `middle`,
                        fill: `var(--text-primary)`,
                        className: `text-xs font-semibold`,
                        children: e.label,
                      }),
                    ],
                  },
                  e.key,
                ),
              ),
              _.map((e) =>
                (0, a.jsx)(
                  `text`,
                  {
                    x: e.x + e.pixelWidth / 2,
                    y: 164,
                    textAnchor: `middle`,
                    fill: `var(--text-secondary)`,
                    className: `text-xs`,
                    children: p(e.key, n),
                  },
                  `${e.key}-caption`,
                ),
              ),
              (0, a.jsx)(`text`, {
                x: 160,
                y: 196,
                textAnchor: `middle`,
                fill: `var(--text-secondary)`,
                className: `text-xs`,
                children: (0, a.jsx)(t, {
                  id: `learningBlock.gdpExpenditureIdentity.totalDemandCaption`,
                  defaultMessage: `each segment is one source of total demand`,
                }),
              }),
            ],
          }),
        });
      }));
  }))();
}
h();
export { m as GdpExpenditureIdentityVisualization };
//# sourceMappingURL=visualization-4455bc0287c9.js.map
