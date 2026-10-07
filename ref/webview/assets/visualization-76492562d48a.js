import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, r as o } from "./control-panel-8a714d48e044.js";
import { o as s, r as c } from "./input-selector-0899bf1ff342.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { i as f, r as p } from "./learning-block-stroke-9948196f3e51.js";
import { n as m, t as h } from "./type-f409ad2953b1.js";
var g, _, v, y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (h(),
      (g = m.parameters.root_note.allowedValues),
      (_ = m.parameters.quality.allowedValues),
      (v = {
        C: 0,
        Db: 1,
        D: 2,
        Eb: 3,
        E: 4,
        F: 5,
        "F#": 6,
        G: 7,
        Ab: 8,
        A: 9,
        Bb: 10,
        B: 11,
      }),
      (y = [`C`, `D`, `E`, `F`, `G`, `A`, `B`]),
      (b = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }),
      (x = (e) => typeof e == `string` && g.includes(e)),
      (S = (e) => typeof e == `string` && _.includes(e)),
      (C = (e) => ({
        root_note: x(e.root_note)
          ? e.root_note
          : m.parameters.root_note.defaultValue,
        quality: S(e.quality) ? e.quality : m.parameters.quality.defaultValue,
      })),
      (w = (e, t, n) => {
        let r = y.indexOf(e[0]),
          i = y[(r + t) % y.length],
          a = ((n - b[i] + 18) % 12) - 6;
        return a === -1 ? `${i}b` : a === 1 ? `${i}#` : i;
      }),
      (T = (e) => {
        let t = C(e),
          n = v[t.root_note],
          r = t.quality === `major` ? 4 : 3,
          i = n + r,
          a = n + 7,
          o = w(t.root_note, 2, i % 12),
          s = w(t.root_note, 4, a % 12);
        return {
          ...t,
          symbol: t.quality === `major` ? t.root_note : `${t.root_note}m`,
          rootPitch: n,
          thirdPitch: i,
          fifthPitch: a,
          thirdInterval: r,
          upperInterval: 7 - r,
          notes: [t.root_note, o, s],
        };
      }));
  }))();
}
var D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (n(),
      a(),
      s(),
      u(),
      f(),
      E(),
      (D = i()),
      (O = new Set([0, 2, 4, 5, 7, 9, 11])),
      (k = Array.from({ length: 24 }, (e, t) => t).filter((e) =>
        O.has(e % 12),
      )),
      (A = Array.from({ length: 24 }, (e, t) => t).filter(
        (e) => !O.has(e % 12),
      )),
      (j = (e) => e.replace(`b`, `♭`).replace(`#`, `♯`)),
      (M = g.filter((e) => !e.includes(`b`) && !e.includes(`#`))),
      (N = g.filter((e) => e.includes(`b`) || e.includes(`#`))),
      (P = c(M.map((e, t) => ({ value: t, label: j(e) })))),
      (F = c(N.map((e, t) => ({ value: t, label: j(e) })))),
      (I = t({
        major: {
          id: `learningBlocks.pianoChordChartV4.major`,
          defaultMessage: `Major`,
        },
        minor: {
          id: `learningBlocks.pianoChordChartV4.minor`,
          defaultMessage: `Minor`,
        },
      })),
      (L = {
        root: {
          fill: `var(--learning-block-color-primary)`,
          text: `var(--white)`,
        },
        third: {
          fill: `var(--learning-block-color-secondary)`,
          text: `var(--black)`,
        },
        fifth: {
          fill: `var(--learning-block-color-companion)`,
          text: `var(--black)`,
        },
      }),
      (R = (e, t) => {
        if (e === t.rootPitch) return `root`;
        if (e === t.thirdPitch) return `third`;
        if (e === t.fifthPitch) return `fifth`;
      }),
      (z = (e) => (e === `root` ? `1` : e === `third` ? `3` : `5`)),
      (B = (e, t) =>
        O.has(e % 12)
          ? ((t.indexOf(e) + 0.5) / t.length) * 100
          : (t.filter((t) => t < e).length / t.length) * 100),
      (V = ({
        color: e,
        from: t,
        label: n,
        labelBelow: r = !1,
        to: i,
        top: a,
      }) =>
        (0, D.jsxs)(`div`, {
          className: `absolute h-4`,
          style: { left: `${t}%`, top: a, width: `${i - t}%` },
          children: [
            (0, D.jsx)(`svg`, {
              "aria-hidden": !0,
              className: `absolute inset-0 h-4 w-full overflow-visible`,
              preserveAspectRatio: `none`,
              viewBox: `0 0 100 16`,
              children: (0, D.jsx)(p, {
                color: e,
                from: { x: 1, y: 8 },
                strokeWidth: 1.5,
                to: { x: 99, y: 8 },
                variant: `cappedNeutral`,
                vectorEffect: `non-scaling-stroke`,
              }),
            }),
            (0, D.jsx)(`span`, {
              className: `absolute left-1/2 -translate-x-1/2 px-1 text-xs font-semibold whitespace-nowrap ${r ? `top-full` : `top-1/2 -translate-y-1/2`}`,
              style: {
                backgroundColor: r
                  ? void 0
                  : `var(--learning-block-visualization-surface, var(--bg-primary))`,
                color: e,
              },
              children: n,
            }),
          ],
        })),
      (H = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = T(e),
          a = t === `thumbnail`,
          o = a ? k.filter((e) => e <= 18) : k,
          s = a ? A.filter((e) => e <= 18) : A,
          c = n.formatMessage(I[i.quality]),
          l = B(i.rootPitch, o),
          u = B(i.thirdPitch, o),
          d = B(i.fifthPitch, o),
          f = n.formatMessage(
            {
              id: `learningBlocks.pianoChordChartV4.visualizationAria`,
              defaultMessage: `{symbol} {quality} triad on a piano keyboard. Root {root}, third {third}, fifth {fifth}. The third is {thirdInterval} semitones above the root and the fifth is seven semitones above the root.`,
            },
            {
              symbol: j(i.symbol),
              quality: c,
              root: j(i.notes[0]),
              third: j(i.notes[1]),
              fifth: j(i.notes[2]),
              thirdInterval: i.thirdInterval,
            },
          );
        return (0, D.jsxs)(`div`, {
          role: `img`,
          "aria-label": f,
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary flex h-full w-full flex-col items-center justify-center ${a ? `px-1 pb-1` : `px-6 pb-6`}`,
          children: [
            a
              ? null
              : (0, D.jsxs)(`div`, {
                  className: `w-full max-w-[640px] min-w-0`,
                  children: [
                    (0, D.jsx)(`div`, {
                      className: `text-lg leading-none font-semibold`,
                      children: j(i.symbol),
                    }),
                    (0, D.jsx)(`div`, {
                      className: `text-token-text-secondary mt-1 text-xs`,
                      children: n.formatMessage(
                        {
                          id: `learningBlocks.pianoChordChartV4.chordTones`,
                          defaultMessage: `{root} root · {third} third · {fifth} fifth`,
                        },
                        {
                          root: j(i.notes[0]),
                          third: j(i.notes[1]),
                          fifth: j(i.notes[2]),
                        },
                      ),
                    }),
                  ],
                }),
            (0, D.jsxs)(`div`, {
              className: `relative w-full max-w-[640px] overflow-hidden rounded-md border ${a ? `mt-0` : `mt-3`}`,
              style: {
                borderColor: `var(--border-heavy)`,
                height: a ? 44 : 132,
              },
              children: [
                (0, D.jsx)(`div`, {
                  className: `absolute inset-0 flex`,
                  children: o.map((e) => {
                    let t = R(e, i);
                    return (0, D.jsx)(
                      `div`,
                      {
                        className: `relative flex min-w-0 flex-1 items-end justify-center border-r last:border-r-0 ${a ? `pb-1` : `pb-3`}`,
                        style: {
                          backgroundColor: t ? L[t].fill : `var(--white)`,
                          borderColor: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                          color: t ? L[t].text : `var(--text-tertiary)`,
                        },
                        children: t
                          ? (0, D.jsx)(`span`, {
                              className: `text-xs leading-none font-semibold`,
                              children: z(t),
                            })
                          : null,
                      },
                      e,
                    );
                  }),
                }),
                s.map((e) => {
                  let t = R(e, i),
                    n = o.filter((t) => t < e).length;
                  return (0, D.jsx)(
                    `div`,
                    {
                      className: `absolute top-0 z-10 flex -translate-x-1/2 items-end justify-center rounded-b-sm pb-2`,
                      style: {
                        left: `${(n / o.length) * 100}%`,
                        width: `${62 / o.length}%`,
                        height: a ? 26 : 80,
                        backgroundColor: t ? L[t].fill : `var(--black)`,
                        color: t ? L[t].text : `var(--white)`,
                      },
                      children: t
                        ? (0, D.jsx)(`span`, {
                            className: `text-xs leading-none font-semibold`,
                            children: z(t),
                          })
                        : null,
                    },
                    e,
                  );
                }),
              ],
            }),
            a
              ? null
              : (0, D.jsxs)(`div`, {
                  className: `relative mt-2 h-12 w-full max-w-[640px]`,
                  children: [
                    (0, D.jsx)(V, {
                      color: L.third.fill,
                      from: l,
                      label: String(i.thirdInterval),
                      to: u,
                      top: 0,
                    }),
                    (0, D.jsx)(V, {
                      color: L.fifth.fill,
                      from: u,
                      label: String(i.upperInterval),
                      to: d,
                      top: 0,
                    }),
                    (0, D.jsx)(V, {
                      color: `var(--text-secondary)`,
                      from: l,
                      label: n.formatMessage(
                        {
                          id: `learningBlocks.pianoChordChartV4.semitones`,
                          defaultMessage: `{count} semitones`,
                        },
                        { count: 7 },
                      ),
                      labelBelow: !0,
                      to: d,
                      top: 20,
                    }),
                  ],
                }),
          ],
        });
      }),
      (U = ({ values: e, setValues: t }) => {
        let n = r(),
          i = T(e),
          a = i.root_note.includes(`b`) || i.root_note.includes(`#`),
          s = a ? N : M,
          u = a ? F : P,
          f = s.indexOf(i.root_note),
          p = _.indexOf(i.quality),
          m = c([
            {
              value: 0,
              label: n.formatMessage({
                id: `learningBlocks.pianoChordChartV4.natural`,
                defaultMessage: `Natural`,
              }),
            },
            {
              value: 1,
              label: n.formatMessage({
                id: `learningBlocks.pianoChordChartV4.accidental`,
                defaultMessage: `Accidental`,
              }),
            },
          ]),
          h = c(_.map((e, t) => ({ value: t, label: n.formatMessage(I[e]) })));
        return (0, D.jsx)(o, {
          screenReaderContent: n.formatMessage({
            id: `learningBlocks.pianoChordChartV4.controlsHelp`,
            defaultMessage: `Choose a natural or accidental root family, then choose the chord root and quality.`,
          }),
          children: (0, D.jsx)(d, {
            inputs: [
              l(`root_note`, { min: 0, max: 1, step: 1 }, e, t, {
                value: +!!a,
                options: m,
                optionLabelFormat: `text`,
                variable: n.formatMessage({
                  id: `learningBlocks.pianoChordChartV4.rootFamilyControl`,
                  defaultMessage: `Root family`,
                }),
                variableFormat: `text`,
                ariaLabel: n.formatMessage({
                  id: `learningBlocks.pianoChordChartV4.rootFamilyAria`,
                  defaultMessage: `Chord root family`,
                }),
                mapValue: (e) => (e === 0 ? M[0] : N[0]),
              }),
              l(`root_note`, { min: 0, max: s.length - 1, step: 1 }, e, t, {
                value: f,
                options: u,
                optionLabelFormat: `text`,
                variable: n.formatMessage({
                  id: `learningBlocks.pianoChordChartV4.rootControl`,
                  defaultMessage: `Root`,
                }),
                variableFormat: `text`,
                ariaLabel: n.formatMessage({
                  id: `learningBlocks.pianoChordChartV4.rootAria`,
                  defaultMessage: `Chord root`,
                }),
                mapValue: (e) => s[Math.round(e)],
              }),
              l(`quality`, { min: 0, max: _.length - 1, step: 1 }, e, t, {
                value: p,
                options: h,
                variable: n.formatMessage({
                  id: `learningBlocks.pianoChordChartV4.qualityControl`,
                  defaultMessage: `Quality`,
                }),
                variableFormat: `text`,
                optionLabelFormat: `text`,
                ariaLabel: n.formatMessage({
                  id: `learningBlocks.pianoChordChartV4.qualityAria`,
                  defaultMessage: `Chord quality`,
                }),
                mapValue: (e) => _[Math.round(e)],
              }),
            ],
          }),
        });
      }));
  }))();
}
W();
export { U as Controls, H as Visualization };
//# sourceMappingURL=visualization-76492562d48a.js.map
