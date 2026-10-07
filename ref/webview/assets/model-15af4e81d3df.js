import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = { min: 0, max: 5, step: 1, defaultValue: 0 }),
      (n = (e) => {
        let n = Number.isFinite(e.stageIndex)
          ? Math.round(e.stageIndex ?? t.defaultValue)
          : t.defaultValue;
        return { stageIndex: Math.min(t.max, Math.max(t.min, n)) };
      }),
      (r = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.wastewaterTreatment.stage.screening.title`,
              defaultMessage: `Screening and grit removal`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.wastewaterTreatment.stage.primary.title`,
              defaultMessage: `Primary settling`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.wastewaterTreatment.stage.aeration.title`,
              defaultMessage: `Biological aeration`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.wastewaterTreatment.stage.clarification.title`,
              defaultMessage: `Secondary clarification`,
            });
          case 4:
            return e.formatMessage({
              id: `learningBlock.wastewaterTreatment.stage.final.title`,
              defaultMessage: `Final polishing and disinfection`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.wastewaterTreatment.stage.outcomes.title`,
              defaultMessage: `Effluent and sludge outcomes`,
            });
        }
      }),
      (i = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.wastewaterTreatment.stage.screening.sentence`,
              defaultMessage: `Screens and grit removal take out debris, sand, and stones; fines continue.`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.wastewaterTreatment.stage.primary.sentence`,
              defaultMessage: `Heavy solids settle, floating material is skimmed, and dissolved organics continue.`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.wastewaterTreatment.stage.aeration.sentence`,
              defaultMessage: `Air helps microbes consume biodegradable organics and form settleable flocs.`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.wastewaterTreatment.stage.clarification.sentence`,
              defaultMessage: `Flocs settle; some return to aeration and the excess becomes waste sludge.`,
            });
          case 4:
            return e.formatMessage({
              id: `learningBlock.wastewaterTreatment.stage.final.sentence`,
              defaultMessage: `Final treatment removes fines or nutrients and reduces pathogens.`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.wastewaterTreatment.stage.outcomes.sentence`,
              defaultMessage: `Effluent can be discharged or reused, not drunk; separated solids need treatment.`,
            });
        }
      }));
  }))();
}
export { n as a, a as i, i as n, r, t };
//# sourceMappingURL=model-15af4e81d3df.js.map
