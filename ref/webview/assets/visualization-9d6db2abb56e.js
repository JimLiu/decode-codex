import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { o as m, u as h } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as g, r as _, t as v } from "./button-a9047f567576.js";
var y, b, x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    ((y = [2, 2, 1, 2, 2, 2, 1]),
      (b = {
        C: { pitch: 0, notes: [`C`, `D`, `E`, `F`, `G`, `A`, `B`, `C`] },
        G: { pitch: 7, notes: [`G`, `A`, `B`, `C`, `D`, `E`, `F♯`, `G`] },
        "B-flat": {
          pitch: 10,
          notes: [`B♭`, `C`, `D`, `E♭`, `F`, `G`, `A`, `B♭`],
        },
      }),
      (x = new Map([
        [0, 0],
        [2, 1],
        [4, 2],
        [5, 3],
        [7, 4],
        [9, 5],
        [11, 6],
      ])),
      (S = (e) => ((e % 12) + 12) % 12),
      (C = (e) => x.has(S(e))),
      (w = (e) => ({
        tonic: e.tonic === `G` || e.tonic === `B-flat` ? e.tonic : `C`,
        revealedSteps: Number.isFinite(e.revealedSteps)
          ? Math.max(0, Math.min(7, Math.round(e.revealedSteps)))
          : 7,
      })),
      (T = (e) => {
        let t = Math.floor(e / 12),
          n = x.get(S(e));
        if (n != null) return t * 7 + n;
        let r = x.get(S(e - 1));
        return t * 7 + (r ?? 0) + 0.5;
      }),
      (E = (e) => {
        let t = w(e),
          { pitch: n, notes: r } = b[t.tonic],
          i = y.reduce((e, t) => [...e, e[e.length - 1] + t], [0]),
          a = i.map((e) => n + e),
          o = C(n) ? n : n - 1,
          s = n + 12,
          c = C(s) ? s : s + 1,
          l = Array.from({ length: c - o + 1 }, (e, t) => o + t).filter(C),
          u = Array.from({ length: c - o + 1 }, (e, t) => o + t).filter(
            (e) => !C(e),
          ),
          d = T(o),
          f = l.length,
          p = (e) => ((T(e) - d + 0.5) / f) * 100,
          m = a.map(p);
        return {
          ...t,
          notes: r,
          scalePitches: a,
          whitePitches: l,
          blackPositions: u.map(p),
          intervalSubdivisions: y.map((e, t) =>
            Array.from({ length: e - 1 }, (e, n) => p(a[t] + n + 1)),
          ),
          scalePositions: m,
          cumulative: i,
          semitonesReached: i[t.revealedSteps],
        };
      }));
  }))();
}
var O, k, A, j;
function M() {
  return (M = e(() => {
    ((O = `_keyboard_kyo1d_2`),
      (k = `_pitchButton_kyo1d_7`),
      (A = `_playGlyph_kyo1d_24`),
      (j = { keyboard: O, pitchButton: k, playGlyph: A }));
  }))();
}
var N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (a(),
      t(),
      o(),
      u(),
      f(),
      _(),
      h(),
      D(),
      M(),
      (N = r()),
      (P = d([
        { value: 0, label: `C` },
        { value: 1, label: `G` },
        { value: 2, label: `B♭` },
      ])),
      (F = [`C`, `G`, `B-flat`]),
      (I = 261.625565),
      (L = (e) => {
        if (typeof window > `u`) return;
        let t = window.AudioContext ?? window.webkitAudioContext;
        if (t == null) return;
        let n,
          r = () => {
            n && n.state !== `closed` && n.close().catch(() => void 0);
          };
        (async () => {
          if (
            ((n = new t()),
            n.state === `suspended` && (await n.resume()),
            n.state !== `running`)
          ) {
            r();
            return;
          }
          let i = n.createOscillator(),
            a = n.createGain(),
            o = n.currentTime;
          ((i.type = `sine`),
            (i.frequency.value = I * 2 ** (e / 12)),
            a.gain.setValueAtTime(0, o),
            a.gain.linearRampToValueAtTime(0.16, o + 0.015),
            a.gain.exponentialRampToValueAtTime(0.001, o + 0.55),
            i.connect(a),
            a.connect(n.destination),
            i.addEventListener(`ended`, r, { once: !0 }),
            i.start(o),
            i.stop(o + 0.6));
        })().catch(r);
      }),
      (R = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = E(e),
          a = t === `thumbnail`,
          o = i.tonic === `B-flat` ? `B♭` : i.tonic,
          s = r.formatMessage({
            id: `learning-block.major-scale-formula-v5.whole-abbreviation`,
            defaultMessage: `W`,
          }),
          c = r.formatMessage({
            id: `learning-block.major-scale-formula-v5.half-abbreviation`,
            defaultMessage: `H`,
          }),
          l = r.formatMessage(
            {
              id: `learning-block.major-scale-formula-v5.visualization-aria`,
              defaultMessage: `{tonic} major scale on a piano keyboard. The interval pattern is whole, whole, half, whole, whole, whole, half. {reached, plural, one {{reached} of 12 semitones is traced} other {{reached} of 12 semitones are traced}}.`,
            },
            { tonic: o, reached: i.semitonesReached },
          );
        return (0, N.jsxs)(`div`, {
          role: `group`,
          "aria-label": l,
          "data-learning-block-wide-width": `38rem`,
          className: a
            ? `text-token-text-primary flex w-full min-w-0 flex-col p-1`
            : `text-token-text-primary flex w-full min-w-0 flex-col px-6 pb-6`,
          children: [
            (0, N.jsx)(`div`, {
              className: a
                ? `relative mx-auto h-3 w-full`
                : `relative mx-auto h-11 w-full max-w-2xl`,
              children: y.map((e, t) => {
                let n = i.scalePositions[t],
                  o = i.scalePositions[t + 1] - n,
                  l = t < i.revealedSteps,
                  u = e === 1,
                  d = l
                    ? u
                      ? `var(--learning-block-accent)`
                      : `var(--learning-block-color-primary)`
                    : `var(--border-heavy)`;
                return (0, N.jsxs)(
                  `div`,
                  {
                    className: `absolute top-0 h-full`,
                    style: { left: `${n}%`, width: `${o}%` },
                    children: [
                      (0, N.jsxs)(`div`, {
                        className: a
                          ? `relative mx-auto h-2.5 w-full rounded-t-sm border-x border-t`
                          : `mx-auto flex h-7 w-full items-center justify-center rounded-t-xl border-x-2 border-t-2 text-xs font-semibold`,
                        style: {
                          borderColor: d,
                          color: l
                            ? u
                              ? `var(--learning-block-accent)`
                              : `var(--text-primary)`
                            : `var(--text-tertiary)`,
                        },
                        children: [
                          !a && l ? (u ? c : s) : null,
                          i.intervalSubdivisions[t].map((e) =>
                            (0, N.jsx)(
                              `span`,
                              {
                                className: a
                                  ? `absolute top-0 h-1 border-l`
                                  : `absolute top-0 h-2 border-l-2`,
                                style: {
                                  left: `${((e - n) / o) * 100}%`,
                                  borderColor: d,
                                },
                              },
                              `subdivision-${t}-${e}`,
                            ),
                          ),
                        ],
                      }),
                      !a && l
                        ? (0, N.jsx)(`div`, {
                            className: `text-token-text-tertiary mt-0.5 text-center text-xs`,
                            children: r.formatNumber(e),
                          })
                        : null,
                    ],
                  },
                  `interval-${t}`,
                );
              }),
            }),
            (0, N.jsxs)(`div`, {
              className: a
                ? `relative mx-auto h-14 w-full`
                : `${j.keyboard} relative mx-auto h-32 w-full max-w-2xl`,
              children: [
                (0, N.jsx)(`div`, {
                  className: `absolute inset-0 flex overflow-hidden rounded-b-xl border border-[var(--border-heavy)]`,
                  children: i.whitePitches.map((e) =>
                    (0, N.jsx)(
                      `div`,
                      {
                        className: `h-full flex-1 border-r border-[var(--border-light)] last:border-r-0`,
                        style: { backgroundColor: `var(--white)` },
                      },
                      `white-${e}`,
                    ),
                  ),
                }),
                i.blackPositions.map((e, t) =>
                  (0, N.jsx)(
                    `div`,
                    {
                      className: `absolute top-0 -translate-x-1/2 rounded-b-md`,
                      style: {
                        left: `${e}%`,
                        width: a ? `7%` : `6.5%`,
                        height: `58%`,
                        background: `var(--black)`,
                        border: `1px solid var(--border-heavy)`,
                      },
                    },
                    `black-${t}`,
                  ),
                ),
                i.scalePositions.map((e, t) => {
                  let n = t <= i.revealedSteps,
                    o = t === 0 || t === 7,
                    s = /[♭♯]/.test(i.notes[t]),
                    c =
                      t === 7
                        ? r.formatMessage(
                            {
                              id: `learning-block.major-scale-formula-v2.high-note`,
                              defaultMessage: `high {note}`,
                            },
                            { note: i.notes[t] },
                          )
                        : i.notes[t],
                    l = r.formatMessage(
                      {
                        id: `learning-block.major-scale-formula-v2.play-pitch`,
                        defaultMessage: `Play {note}`,
                      },
                      { note: c },
                    ),
                    u = a
                      ? (0, N.jsx)(`span`, {
                          className: `absolute bottom-2 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full border`,
                          style: {
                            borderColor: n
                              ? o
                                ? `var(--learning-block-accent)`
                                : `var(--learning-block-color-primary)`
                              : `var(--black)`,
                            background: n
                              ? `var(--learning-block-accent-surface)`
                              : `var(--white)`,
                            opacity: n ? 1 : 0.4,
                          },
                        })
                      : (0, N.jsx)(m, {
                          pointerSide: s ? `top` : `bottom`,
                          pointerHeight: 0,
                          pointerWidth: 0,
                          bodyHeight: 28,
                          bodyWidth: 28,
                          paddingX: 0,
                          radius: 14,
                          fill: `var(--white)`,
                          stroke: n
                            ? o
                              ? `var(--learning-block-accent)`
                              : `var(--learning-block-color-primary)`
                            : `var(--black)`,
                          strokeWidth: 2,
                          className: `pointer-events-none`,
                          style: { opacity: n ? 1 : 0.4 },
                          contentStyle: { color: `var(--black)` },
                          children: n ? i.notes[t] : `·`,
                        });
                  return (0, N.jsxs)(
                    `div`,
                    {
                      className: `absolute inset-y-0 -translate-x-1/2`,
                      style: { left: `${e}%` },
                      children: [
                        a
                          ? u
                          : n
                            ? (0, N.jsxs)(`button`, {
                                type: `button`,
                                "aria-label": l,
                                className: `${j.pitchButton} absolute left-1/2 -translate-x-1/2 ${s ? `top-1` : `bottom-5`}`,
                                onClick: () => L(i.scalePitches[t]),
                                children: [
                                  u,
                                  (0, N.jsx)(`span`, {
                                    "aria-hidden": `true`,
                                    className: j.playGlyph,
                                    children: `♪`,
                                  }),
                                ],
                              })
                            : (0, N.jsx)(`span`, {
                                className: `absolute left-1/2 -translate-x-1/2 ${s ? `top-3` : `bottom-7`}`,
                                children: u,
                              }),
                        !a && n
                          ? (0, N.jsx)(`span`, {
                              className: `absolute bottom-2 left-1/2 -translate-x-1/2 text-xs font-semibold`,
                              style: {
                                color:
                                  n && o
                                    ? `var(--learning-block-accent)`
                                    : `var(--black)`,
                                opacity: n ? 1 : 0.4,
                              },
                              children:
                                t === 7
                                  ? `${r.formatNumber(1)}′`
                                  : r.formatNumber(t + 1),
                            })
                          : null,
                      ],
                    },
                    `degree-${t}`,
                  );
                }),
              ],
            }),
          ],
        });
      }),
      (z = ({ values: e, setValues: t }) => {
        let r = n(),
          a = E(e);
        return (0, N.jsxs)(c, {
          screenReaderContent: r.formatMessage({
            id: `learning-block.major-scale-formula-v5.control-help`,
            defaultMessage: `Choose a tonic, then trace each interval to build the scale.`,
          }),
          children: [
            (0, N.jsx)(p, {
              inputs: [
                {
                  min: 0,
                  max: 2,
                  step: 1,
                  value: F.indexOf(a.tonic),
                  options: P,
                  variable: r.formatMessage({
                    id: `learning-block.major-scale-formula-v5.tonic`,
                    defaultMessage: `Tonic`,
                  }),
                  variableFormat: `text`,
                  ariaLabel: r.formatMessage({
                    id: `learning-block.major-scale-formula-v5.tonic-aria`,
                    defaultMessage: `Choose the major-scale tonic`,
                  }),
                  onChange: (e) =>
                    t(
                      (t) => ({ ...t, tonic: F[e] ?? `C` }),
                      i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, N.jsx)(g, {
              children: (0, N.jsx)(v, {
                onClick: () =>
                  t((e) => {
                    let { revealedSteps: t } = w(e);
                    return { ...e, revealedSteps: t === 7 ? 0 : t + 1 };
                  }, i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
                children:
                  a.revealedSteps === 7
                    ? r.formatMessage({
                        id: `learning-block.major-scale-formula-v5.trace-again`,
                        defaultMessage: `Trace the scale again`,
                      })
                    : r.formatMessage({
                        id: `learning-block.major-scale-formula-v5.trace-next`,
                        defaultMessage: `Trace next step`,
                      }),
              }),
            }),
          ],
        });
      }),
      (B = ({ values: e }) => {
        let t = n(),
          r = E(e),
          i = r.tonic === `B-flat` ? `B♭` : r.tonic,
          a =
            r.revealedSteps === 7
              ? t.formatMessage(
                  {
                    id: `learning-block.major-scale-formula-v2.complete-descriptor`,
                    defaultMessage: `{tonic} major complete`,
                  },
                  { tonic: i },
                )
              : r.revealedSteps === 0
                ? t.formatMessage(
                    {
                      id: `learning-block.major-scale-formula-v2.start-descriptor`,
                      defaultMessage: `Start at {tonic}`,
                    },
                    { tonic: i },
                  )
                : t.formatMessage(
                    {
                      id: `learning-block.major-scale-formula-v2.step-descriptor`,
                      defaultMessage: `Step {step}: {from} → {to}`,
                    },
                    {
                      step: r.revealedSteps,
                      from: r.notes[r.revealedSteps - 1],
                      to: r.notes[r.revealedSteps],
                    },
                  ),
          o =
            r.revealedSteps === 7
              ? t.formatMessage(
                  {
                    id: `learning-block.major-scale-formula-v2.complete-sentence`,
                    defaultMessage: `{notes} — the octave is reached after 12 semitones.`,
                  },
                  { notes: r.notes.join(` · `) },
                )
              : r.revealedSteps === 0
                ? t.formatMessage({
                    id: `learning-block.major-scale-formula-v2.start-sentence`,
                    defaultMessage: `Trace the first whole step to find the next pitch.`,
                  })
                : t.formatMessage(
                    {
                      id: `learning-block.major-scale-formula-v2.step-sentence`,
                      defaultMessage: `A {step} step spans {size, plural, one {# semitone} other {# semitones}}; {reached, plural, one {# of 12 semitones is now traced.} other {# of 12 semitones are now traced.}}`,
                    },
                    {
                      step:
                        y[r.revealedSteps - 1] === 1
                          ? t.formatMessage({
                              id: `learning-block.major-scale-formula-v5.half`,
                              defaultMessage: `half`,
                            })
                          : t.formatMessage({
                              id: `learning-block.major-scale-formula-v5.whole`,
                              defaultMessage: `whole`,
                            }),
                      size: y[r.revealedSteps - 1],
                      reached: r.semitonesReached,
                    },
                  );
        return (0, N.jsxs)(l, {
          reserveLines: 3,
          children: [
            (0, N.jsx)(s, { variant: `title`, children: a }),
            (0, N.jsx)(s, { children: o }),
          ],
        });
      }));
  }))();
}
V();
export { B as Caption, z as Controls, R as Visualization };
//# sourceMappingURL=visualization-9d6db2abb56e.js.map
