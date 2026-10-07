import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n } from "./app-shared-122c56612a72.js";
var r, i, a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    (n(),
      (r = { min: 0, max: 6, step: 1, defaultValue: 0 }),
      (i = t({
        restingLabel: {
          id: `learningBlock.synapticTransmission.stage.resting.label`,
          defaultMessage: `Synapse is ready`,
        },
        restingSummary: {
          id: `learningBlock.synapticTransmission.stage.resting.summary`,
          defaultMessage: `The sending cell has neurotransmitter ready to release.`,
        },
        actionPotentialLabel: {
          id: `learningBlock.synapticTransmission.stage.actionPotential.label`,
          defaultMessage: `Signal arrives`,
        },
        actionPotentialSummary: {
          id: `learningBlock.synapticTransmission.stage.actionPotential.summary`,
          defaultMessage: `An electrical signal reaches the sending cell.`,
        },
        calciumLabel: {
          id: `learningBlock.synapticTransmission.stage.calcium.label`,
          defaultMessage: `Calcium enters`,
        },
        calciumSummary: {
          id: `learningBlock.synapticTransmission.stage.calcium.summary`,
          defaultMessage: `The signal opens channels that let calcium enter the sending cell.`,
        },
        fusionLabel: {
          id: `learningBlock.synapticTransmission.stage.fusion.label`,
          defaultMessage: `Neurotransmitter is released`,
        },
        fusionSummary: {
          id: `learningBlock.synapticTransmission.stage.fusion.summary`,
          defaultMessage: `Calcium causes a vesicle to release neurotransmitter.`,
        },
        diffusionLabel: {
          id: `learningBlock.synapticTransmission.stage.diffusion.label`,
          defaultMessage: `Message crosses the gap`,
        },
        diffusionSummary: {
          id: `learningBlock.synapticTransmission.stage.diffusion.summary`,
          defaultMessage: `Neurotransmitter carries the message across the gap between cells.`,
        },
        receptorLabel: {
          id: `learningBlock.synapticTransmission.stage.receptor.label`,
          defaultMessage: `Receptors activate`,
        },
        receptorSummary: {
          id: `learningBlock.synapticTransmission.stage.receptor.summary`,
          defaultMessage: `Neurotransmitter binds to receptors on the receiving cell.`,
        },
        responseLabel: {
          id: `learningBlock.synapticTransmission.stage.response.label`,
          defaultMessage: `Receiving cell responds`,
        },
        responseSummary: {
          id: `learningBlock.synapticTransmission.stage.response.summary`,
          defaultMessage: `The activated receptors start a new response in the receiving cell.`,
        },
      })),
      (a = [
        { id: `resting`, label: i.restingLabel, summary: i.restingSummary },
        {
          id: `action-potential`,
          label: i.actionPotentialLabel,
          summary: i.actionPotentialSummary,
        },
        { id: `calcium`, label: i.calciumLabel, summary: i.calciumSummary },
        { id: `fusion`, label: i.fusionLabel, summary: i.fusionSummary },
        {
          id: `diffusion`,
          label: i.diffusionLabel,
          summary: i.diffusionSummary,
        },
        { id: `receptor`, label: i.receptorLabel, summary: i.receptorSummary },
        { id: `response`, label: i.responseLabel, summary: i.responseSummary },
      ]),
      (o = (e) => Math.min(r.max, Math.max(r.min, Math.round(e)))),
      (s = (e) => ({
        stage: o(
          typeof e.stage == `number` && Number.isFinite(e.stage)
            ? e.stage
            : r.defaultValue,
        ),
      })),
      (c = (e) => {
        let t = s(e);
        return { safeValues: t, activeStage: a[t.stage] };
      }),
      (l = (e, t) => t.formatMessage(e.label)),
      (u = (e, t) => t.formatMessage(e.summary)));
  }))();
}
export { d as a, u as i, c as n, s as o, l as r, r as t };
//# sourceMappingURL=model-9682fef07cbf.js.map
