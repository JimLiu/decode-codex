import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as o, r as s } from "./control-panel-8a714d48e044.js";
import { r as c, t as l } from "./input-selector-group-55b516b8b3e2.js";
import { n as u, t as d } from "./learning-block-path-6cee608f096f.js";
var f, p, m, h, g, _, v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    ((f = [
      `C`,
      `C-sharp`,
      `D`,
      `E-flat`,
      `E`,
      `F`,
      `F-sharp`,
      `G`,
      `A-flat`,
      `A`,
      `B-flat`,
      `B`,
    ]),
      (p = {
        C: [`C`, `D`, `E♭`, `F`, `G`, `A♭`, `B♭`, `C`],
        "C-sharp": [`C♯`, `D♯`, `E`, `F♯`, `G♯`, `A`, `B`, `C♯`],
        D: [`D`, `E`, `F`, `G`, `A`, `B♭`, `C`, `D`],
        "E-flat": [`E♭`, `F`, `G♭`, `A♭`, `B♭`, `C♭`, `D♭`, `E♭`],
        E: [`E`, `F♯`, `G`, `A`, `B`, `C`, `D`, `E`],
        F: [`F`, `G`, `A♭`, `B♭`, `C`, `D♭`, `E♭`, `F`],
        "F-sharp": [`F♯`, `G♯`, `A`, `B`, `C♯`, `D`, `E`, `F♯`],
        G: [`G`, `A`, `B♭`, `C`, `D`, `E♭`, `F`, `G`],
        "A-flat": [`A♭`, `B♭`, `C♭`, `D♭`, `E♭`, `F♭`, `G♭`, `A♭`],
        A: [`A`, `B`, `C`, `D`, `E`, `F`, `G`, `A`],
        "B-flat": [`B♭`, `C`, `D♭`, `E♭`, `F`, `G♭`, `A♭`, `B♭`],
        B: [`B`, `C♯`, `D`, `E`, `F♯`, `G`, `A`, `B`],
      }),
      (m = {
        C: 0,
        "C-sharp": 1,
        D: 2,
        "E-flat": 3,
        E: 4,
        F: 5,
        "F-sharp": 6,
        G: 7,
        "A-flat": 8,
        A: 9,
        "B-flat": 10,
        B: 11,
      }),
      (h = {
        C: -2,
        "C-sharp": -2,
        D: -1,
        "E-flat": 0,
        E: 0,
        F: 1,
        "F-sharp": 1,
        G: 2,
        "A-flat": 3,
        A: 3,
        "B-flat": 4,
        B: 4,
      }),
      (g = [2, 1, 2, 2, 1, 2, 2]),
      (_ = [0, 2, 3, 5, 7, 8, 10, 12]),
      (v = new Set([1, 3, 6, 8, 10])),
      (y = Array.from({ length: 25 }, (e, t) => ({
        midiOffset: t,
        isBlack: v.has(t % 12),
      })).filter((e) => !e.isBlack)),
      (b = Array.from({ length: 24 }, (e, t) => ({
        midiOffset: t,
        isBlack: v.has(t % 12),
      })).filter((e) => e.isBlack)),
      (x = (e) => {
        let t = y.findIndex((t) => t.midiOffset === e);
        return t >= 0
          ? (t + 0.5) / y.length
          : y.filter((t) => t.midiOffset < e).length / y.length;
      }),
      (S = (e) => ({
        tonicLabel: p[e][0],
        notes: p[e],
        pitchClasses: _.map((t) => (m[e] + t) % 12),
        staffSteps: _.map((t, n) => h[e] + n),
        pianoDegrees: _.map((t, n) => {
          let r = m[e] + t;
          return {
            degree: n,
            midiOffset: r,
            isBlack: v.has(r % 12),
            position: x(r),
          };
        }),
      })),
      (C = (e) => ({ tonic: f.some((t) => t === e.tonic) ? e.tonic : `A` })));
  }))();
}
var T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (a(),
      t(),
      o(),
      c(),
      u(),
      w(),
      (T = r()),
      (E = [0, 2, 4, 6, 8]),
      (D = 88),
      (O = 6),
      (k = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          { tonic: i } = C(e),
          a = S(i),
          o = t === `thumbnail`,
          s = r.formatMessage({
            id: `learningBlock.minorScaleFormulaV4.wholeAbbreviation`,
            defaultMessage: `W`,
          }),
          c = r.formatMessage({
            id: `learningBlock.minorScaleFormulaV4.halfAbbreviation`,
            defaultMessage: `H`,
          }),
          l = r.formatMessage(
            {
              id: `learningBlock.minorScaleFormulaV4.visualAria`,
              defaultMessage: `{tonic} natural minor: {notes}. The adjacent steps are whole, half, whole, whole, half, whole, whole; the half steps are between degrees two and three, and five and six. The final whole step returns to the octave tonic.`,
            },
            { tonic: a.tonicLabel, notes: a.notes.join(`, `) },
          );
        return o
          ? (0, T.jsx)(`div`, {
              role: `img`,
              "aria-label": l,
              className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
              children: (0, T.jsxs)(`div`, {
                className: `relative h-10 w-full`,
                children: [
                  g.map((e, t) => {
                    let n = (_[t] / 12) * 100,
                      r = (e / 12) * 100,
                      i = e === 1;
                    return (0, T.jsx)(
                      `div`,
                      {
                        className: `absolute border-x border-b`,
                        style: {
                          left: `${n}%`,
                          width: `${r}%`,
                          top: 3,
                          height: i ? 11 : 15,
                          borderColor: i
                            ? `var(--learning-block-accent)`
                            : `var(--border-heavy)`,
                        },
                      },
                      t,
                    );
                  }),
                  _.map((e, t) =>
                    (0, T.jsx)(
                      `span`,
                      {
                        className: `absolute block h-2 w-2 rounded-full border`,
                        style: {
                          left: `${(e / 12) * 100}%`,
                          bottom: 1,
                          transform: `translateX(-50%)`,
                          borderColor:
                            t === 0 || t === 7
                              ? `var(--learning-block-accent)`
                              : `var(--text-primary)`,
                          background:
                            t === 0 || t === 7
                              ? `var(--learning-block-accent-surface)`
                              : `var(--learning-block-visualization-surface, var(--bg-primary))`,
                        },
                      },
                      e,
                    ),
                  ),
                ],
              }),
            })
          : (0, T.jsx)(`div`, {
              role: `img`,
              "aria-label": l,
              className: `text-token-text-primary mx-auto flex w-full max-w-[760px] flex-col px-6 py-6`,
              children: (0, T.jsxs)(`div`, {
                className: `relative h-[226px] w-full`,
                children: [
                  (0, T.jsx)(`div`, {
                    className: `absolute inset-x-8 top-0 h-7`,
                    children: g.map((e, t) => {
                      let n = (_[t] / 12) * 100,
                        r = (e / 12) * 100,
                        i = e === 1,
                        a = i ? c : s;
                      return (0, T.jsx)(
                        `div`,
                        {
                          className: `absolute border-x border-b`,
                          style: {
                            left: `${n}%`,
                            width: `${r}%`,
                            top: 0,
                            height: i ? 22 : 28,
                            borderColor: i
                              ? `var(--learning-block-accent)`
                              : `var(--border-heavy)`,
                          },
                          children: (0, T.jsx)(`span`, {
                            className: `absolute px-1 text-xs font-semibold whitespace-nowrap`,
                            style: {
                              top: -2,
                              left: `50%`,
                              transform: `translateX(-50%)`,
                              color: i
                                ? `var(--learning-block-accent)`
                                : `var(--text-secondary)`,
                              background: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                            },
                            children: a,
                          }),
                        },
                        t,
                      );
                    }),
                  }),
                  (0, T.jsxs)(`div`, {
                    className: `absolute inset-x-0 top-8 h-[126px]`,
                    children: [
                      E.map((e) =>
                        (0, T.jsx)(
                          `div`,
                          {
                            className: `absolute inset-x-0 border-t`,
                            style: {
                              top: D - e * O,
                              borderColor: `var(--border-heavy)`,
                            },
                          },
                          e,
                        ),
                      ),
                      (0, T.jsx)(`svg`, {
                        "aria-hidden": `true`,
                        className: `absolute left-0`,
                        viewBox: `0 0 24 76`,
                        style: { top: 26, width: 22, height: 76 },
                        children: (0, T.jsx)(d, {
                          path: `M 13 71 C 18 73 19 67 15 65 C 11 63 9 67 12 70 C 14 62 14 49 13 15 C 13 4 7 2 7 12 C 7 21 16 21 17 30 C 19 43 7 45 5 36 C 3 27 12 23 18 29 C 25 37 20 51 9 51 C 3 51 1 45 4 41`,
                          color: `var(--text-secondary)`,
                          strokeWidth: 1.75,
                        }),
                      }),
                      (0, T.jsx)(`div`, {
                        className: `absolute inset-x-8 inset-y-0`,
                        children: a.notes.map((e, t) => {
                          let n = a.staffSteps[t],
                            r = D - n * O,
                            i = e.includes(`♯`)
                              ? `♯`
                              : e.includes(`♭`)
                                ? `♭`
                                : null,
                            o = n < 0 ? -2 : 10,
                            s = t === 0 || t === 7;
                          return (0, T.jsxs)(
                            `div`,
                            {
                              className: `absolute`,
                              style: {
                                left: `${(_[t] / 12) * 100}%`,
                                top: r,
                                transform: `translate(-50%, -50%)`,
                              },
                              children: [
                                n <= -2 || n >= 10
                                  ? (0, T.jsx)(`span`, {
                                      className: `absolute top-1/2 block w-7 border-t`,
                                      style: {
                                        left: `50%`,
                                        transform: `translate(-50%, calc(-50% + ${(n - o) * O}px))`,
                                        borderColor: `var(--border-heavy)`,
                                      },
                                    })
                                  : null,
                                i
                                  ? (0, T.jsx)(`span`, {
                                      className: `absolute text-xs font-semibold`,
                                      style: {
                                        right: `100%`,
                                        top: `50%`,
                                        transform: `translate(-1px, -50%)`,
                                        color: `var(--text-primary)`,
                                      },
                                      children: i,
                                    })
                                  : null,
                                (0, T.jsx)(`span`, {
                                  className: `relative block h-3 w-4 rounded-full border-2`,
                                  style: {
                                    transform: `rotate(-18deg)`,
                                    borderColor: s
                                      ? `var(--learning-block-accent)`
                                      : `var(--text-primary)`,
                                    background: s
                                      ? `var(--learning-block-accent-surface)`
                                      : `var(--learning-block-visualization-surface, var(--bg-primary))`,
                                  },
                                }),
                                (0, T.jsx)(`span`, {
                                  className: `absolute left-1/2 text-xs font-semibold whitespace-nowrap`,
                                  style: {
                                    top: 12,
                                    transform: `translateX(-50%)`,
                                    color: `var(--text-primary)`,
                                    background: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                                  },
                                  children: e,
                                }),
                              ],
                            },
                            `${e}-${t}`,
                          );
                        }),
                      }),
                    ],
                  }),
                  (0, T.jsxs)(`div`, {
                    className: `absolute inset-x-0 bottom-0 h-[68px] overflow-hidden rounded-b-md border`,
                    style: { borderColor: `var(--border-heavy)` },
                    children: [
                      (0, T.jsx)(`div`, {
                        className: `absolute inset-0 flex`,
                        children: y.map(({ midiOffset: e }) =>
                          (0, T.jsx)(
                            `span`,
                            {
                              className: `block h-full flex-1 border-r bg-white last:border-r-0`,
                              style: { borderColor: `var(--border-light)` },
                            },
                            e,
                          ),
                        ),
                      }),
                      b.map(({ midiOffset: e }) => {
                        let t = y.filter((t) => t.midiOffset < e).length;
                        return (0, T.jsx)(
                          `span`,
                          {
                            className: `absolute top-0 block h-[42px] rounded-b-sm bg-black`,
                            style: {
                              left: `${(t / y.length) * 100}%`,
                              width: `4%`,
                              transform: `translateX(-50%)`,
                            },
                          },
                          e,
                        );
                      }),
                      a.pianoDegrees.map(
                        ({ degree: e, isBlack: t, position: n }) =>
                          (0, T.jsx)(
                            `span`,
                            {
                              className: `absolute flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-xs font-semibold text-white`,
                              style: {
                                left: `${n * 100}%`,
                                top: t ? 20 : 47,
                                transform: `translateX(-50%)`,
                                background: `var(--learning-block-accent)`,
                              },
                              children: r.formatNumber(e + 1),
                            },
                            e,
                          ),
                      ),
                    ],
                  }),
                ],
              }),
            });
      }),
      (A = ({ values: e, setValues: t }) => {
        let r = n(),
          { tonic: a } = C(e),
          o = S(a).tonicLabel,
          c = f.indexOf(a);
        return (0, T.jsx)(s, {
          children: (0, T.jsx)(l, {
            inputs: [
              {
                min: 0,
                max: f.length - 1,
                step: 1,
                value: c,
                variable: r.formatMessage(
                  {
                    id: `learningBlock.minorScaleFormulaV4.tonicLabel`,
                    defaultMessage: `Tonic: {tonic}`,
                  },
                  { tonic: o },
                ),
                variableFormat: `text`,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.minorScaleFormulaV4.tonicAria`,
                  defaultMessage: `Choose a tonic for the natural minor scale`,
                }),
                ariaValueText: o,
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, tonic: f[Math.round(e)] }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
j();
export { A as Controls, k as Visualization };
//# sourceMappingURL=visualization-791ce8122605.js.map
