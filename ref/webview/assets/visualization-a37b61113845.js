import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
var p, m, h, g, _, v, y;
function b() {
  return (b = e(() => {
    ((p = {
      mitosis: [
        { key: `interphase` },
        { key: `prophase` },
        { key: `metaphase` },
        { key: `anaphase` },
        { key: `telophase-cytokinesis` },
      ],
      meiosis: [
        { key: `interphase` },
        { key: `prophase-one` },
        { key: `metaphase-one` },
        { key: `anaphase-one` },
        { key: `telophase-one` },
        { key: `prophase-two` },
        { key: `metaphase-two` },
        { key: `anaphase-two` },
        { key: `telophase-two` },
      ],
    }),
      (m = 0),
      (h = (e, t, n) => Math.min(Math.max(e, t), n)),
      (g = (e) => p[e]),
      (_ = (e, t) =>
        h(Number.isFinite(t) ? Math.round(t) : m, 0, g(e).length - 1)),
      (v = (e, t) => ({ phaseIndex: _(e, t.phaseIndex) })),
      (y = (e, t) => {
        let n = v(e, t);
        return g(e)[n.phaseIndex];
      }));
  }))();
}
var x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (o(),
      n(),
      s(),
      d(),
      b(),
      (x = i()),
      (S = (e, t) =>
        t === `mitosis`
          ? e.formatMessage({
              id: `learningBlock.cellDivision.type.mitosis`,
              defaultMessage: `Mitosis`,
            })
          : e.formatMessage({
              id: `learningBlock.cellDivision.type.meiosis`,
              defaultMessage: `Meiosis`,
            })),
      (C = (e, t, n) => {
        switch (`${t}:${n}`) {
          case `mitosis:interphase`:
          case `meiosis:interphase`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.phase.interphase`,
              defaultMessage: `Interphase`,
            });
          case `mitosis:prophase`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.phase.mitosis.prophase`,
              defaultMessage: `Prophase`,
            });
          case `mitosis:metaphase`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.phase.mitosis.metaphase`,
              defaultMessage: `Metaphase`,
            });
          case `mitosis:anaphase`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.phase.mitosis.anaphase`,
              defaultMessage: `Anaphase`,
            });
          case `mitosis:telophase-cytokinesis`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.phase.mitosis.telophaseCytokinesis`,
              defaultMessage: `Telophase + Cytokinesis`,
            });
          case `meiosis:prophase-one`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.phase.meiosis.prophaseOne`,
              defaultMessage: `Prophase I`,
            });
          case `meiosis:metaphase-one`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.phase.meiosis.metaphaseOne`,
              defaultMessage: `Metaphase I`,
            });
          case `meiosis:anaphase-one`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.phase.meiosis.anaphaseOne`,
              defaultMessage: `Anaphase I`,
            });
          case `meiosis:telophase-one`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.phase.meiosis.telophaseOne`,
              defaultMessage: `Telophase I + Cytokinesis`,
            });
          case `meiosis:prophase-two`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.phase.meiosis.prophaseTwo`,
              defaultMessage: `Prophase II`,
            });
          case `meiosis:metaphase-two`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.phase.meiosis.metaphaseTwo`,
              defaultMessage: `Metaphase II`,
            });
          case `meiosis:anaphase-two`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.phase.meiosis.anaphaseTwo`,
              defaultMessage: `Anaphase II`,
            });
          case `meiosis:telophase-two`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.phase.meiosis.telophaseTwo`,
              defaultMessage: `Telophase II + Cytokinesis`,
            });
          default:
            return n;
        }
      }),
      (w = (e, t, n) => {
        switch (`${t}:${n}`) {
          case `mitosis:interphase`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.detailedSummary.mitosis.interphase`,
              defaultMessage: `DNA has been copied before mitosis, but it still remains uncondensed inside one nucleus.`,
            });
          case `mitosis:prophase`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.detailedSummary.mitosis.prophase`,
              defaultMessage: `Chromosomes condense and the spindle starts to form.`,
            });
          case `mitosis:metaphase`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.detailedSummary.mitosis.metaphase`,
              defaultMessage: `Duplicated chromosomes line up across the middle.`,
            });
          case `mitosis:anaphase`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.detailedSummary.mitosis.anaphase`,
              defaultMessage: `Sister chromatids move toward opposite sides.`,
            });
          case `mitosis:telophase-cytokinesis`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.detailedSummary.mitosis.telophaseCytokinesis`,
              defaultMessage: `Two identical daughter cells finish forming as new nuclei reappear around decondensing DNA.`,
            });
          case `meiosis:interphase`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.detailedSummary.meiosis.interphase`,
              defaultMessage: `DNA copies once before meiosis while chromatin stays uncondensed.`,
            });
          case `meiosis:prophase-one`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.detailedSummary.meiosis.prophaseOne`,
              defaultMessage: `Chromosomes condense as homologous pairs form tetrads and can exchange segments.`,
            });
          case `meiosis:metaphase-one`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.detailedSummary.meiosis.metaphaseOne`,
              defaultMessage: `Homologous chromosome pairs align together at the center.`,
            });
          case `meiosis:anaphase-one`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.detailedSummary.meiosis.anaphaseOne`,
              defaultMessage: `Homologous chromosomes separate to opposite poles while sister chromatids stay together.`,
            });
          case `meiosis:telophase-one`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.detailedSummary.meiosis.telophaseOne`,
              defaultMessage: `The cell divides into two haploid cells that still contain duplicated chromosomes.`,
            });
          case `meiosis:prophase-two`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.detailedSummary.meiosis.prophaseTwo`,
              defaultMessage: `A new spindle forms in each haploid cell around the duplicated chromosomes.`,
            });
          case `meiosis:metaphase-two`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.detailedSummary.meiosis.metaphaseTwo`,
              defaultMessage: `Chromosomes line up individually at the center of each haploid cell.`,
            });
          case `meiosis:anaphase-two`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.detailedSummary.meiosis.anaphaseTwo`,
              defaultMessage: `Sister chromatids separate and move toward opposite poles in each cell.`,
            });
          case `meiosis:telophase-two`:
            return e.formatMessage({
              id: `learningBlock.cellDivision.detailedSummary.meiosis.telophaseTwo`,
              defaultMessage: `Nuclei reform and cytokinesis produces four haploid daughter cells.`,
            });
          default:
            return n;
        }
      }),
      (T = (e, t, n) => {
        let r = y(t, n);
        return { title: C(e, t, r.key), subtitle: w(e, t, r.key) };
      }),
      (E = (e, t, n) => {
        let { title: r, subtitle: i } = T(e, t, n);
        return e.formatMessage(
          {
            id: `learningBlock.cellDivision.visualizationAriaLabel`,
            defaultMessage: `{divisionType} sequence: {phaseLabel}. {phaseSummary}.`,
          },
          {
            divisionType: S(e, t),
            phaseLabel: r,
            phaseSummary: i.replace(/[\p{Sentence_Terminal}\s]+$/gu, ``),
          },
        );
      }),
      (D = ({ divisionType: e, values: t }) => {
        "use forget";
        let n = r(),
          { title: i, subtitle: a } = T(n, e, t);
        return (0, x.jsxs)(u, {
          children: [
            (0, x.jsx)(c, { content: i, variant: `title` }),
            (0, x.jsx)(c, { content: a }),
          ],
        });
      }),
      (O = ({ divisionType: e, values: n, setValues: i }) => {
        "use forget";
        let o = r(),
          s = v(e, n),
          c = g(e),
          u = o.formatMessage({
            id: `learningBlock.cellDivision.phaseSelectorLabel`,
            defaultMessage: `Phase`,
          });
        return (0, x.jsx)(l, {
          screenReaderContent: (0, x.jsx)(t, {
            id: `learningBlock.cellDivision.controlsDescription`,
            defaultMessage: `Move the phase slider to step through the current stage of cell division.`,
          }),
          children: (0, x.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, x.jsx)(f, {
              inputs: [
                {
                  ariaLabel: u,
                  min: 1,
                  max: c.length,
                  step: 1,
                  sliderStyle: `stepped`,
                  value: s.phaseIndex + 1,
                  onChange: (t) =>
                    i(
                      v(e, { phaseIndex: Math.round(t) - 1 }),
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
          }),
        });
      }));
  }))();
}
export { b as a, k as i, O as n, v as o, E as r, D as t };
//# sourceMappingURL=visualization-a37b61113845.js.map
