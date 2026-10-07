import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n } from "./app-shared-122c56612a72.js";
var r, i, a, o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    (n(),
      (r = { min: 1, max: 5, step: 1, defaultValue: 1 }),
      (i = t({
        recognitionLabel: {
          id: `learningBlock.immuneCellPhagocytosis.stage.recognition`,
          defaultMessage: `Recognition`,
        },
        recognitionCaption: {
          id: `learningBlock.immuneCellPhagocytosis.caption.recognition`,
          defaultMessage: `Recognition: receptors bind the pathogen.`,
        },
        cupLabel: {
          id: `learningBlock.immuneCellPhagocytosis.stage.cup`,
          defaultMessage: `Membrane wrapping`,
        },
        cupCaption: {
          id: `learningBlock.immuneCellPhagocytosis.caption.cup`,
          defaultMessage: `Membrane wrapping: the cell surrounds it.`,
        },
        phagosomeLabel: {
          id: `learningBlock.immuneCellPhagocytosis.stage.phagosome`,
          defaultMessage: `Sealed phagosome`,
        },
        phagosomeCaption: {
          id: `learningBlock.immuneCellPhagocytosis.caption.phagosome`,
          defaultMessage: `Sealed phagosome: a vesicle encloses it.`,
        },
        fusionLabel: {
          id: `learningBlock.immuneCellPhagocytosis.stage.fusion`,
          defaultMessage: `Lysosome fusion`,
        },
        fusionCaption: {
          id: `learningBlock.immuneCellPhagocytosis.caption.fusion`,
          defaultMessage: `Lysosome fusion: the compartments merge.`,
        },
        digestionLabel: {
          id: `learningBlock.immuneCellPhagocytosis.stage.digestion`,
          defaultMessage: `Digestion`,
        },
        digestionCaption: {
          id: `learningBlock.immuneCellPhagocytosis.caption.digestion`,
          defaultMessage: `Digestion: enzymes break down the pathogen.`,
        },
      })),
      (a = [
        {
          id: `recognition`,
          label: i.recognitionLabel,
          caption: i.recognitionCaption,
        },
        { id: `cup`, label: i.cupLabel, caption: i.cupCaption },
        {
          id: `phagosome`,
          label: i.phagosomeLabel,
          caption: i.phagosomeCaption,
        },
        { id: `fusion`, label: i.fusionLabel, caption: i.fusionCaption },
        {
          id: `digestion`,
          label: i.digestionLabel,
          caption: i.digestionCaption,
        },
      ]),
      (o = (e, t, n) => Math.min(Math.max(e, t), n)),
      (s = (e) => ({
        stage: o(
          Number.isFinite(e.stage)
            ? Math.round(Number(e.stage))
            : r.defaultValue,
          r.min,
          r.max,
        ),
      })),
      (c = (e) => {
        let t = s(e);
        return { safeValues: t, activeStage: a[t.stage - 1] };
      }),
      (l = (e, t) => (t ? t.formatMessage(e) : e.defaultMessage)),
      (u = (e, t) => l(e.label, t)),
      (d = (e, t) => l(e.caption, t)));
  }))();
}
export { f as a, u as i, c as n, s as o, d as r, r as t };
//# sourceMappingURL=model-9750d9edba96.js.map
