import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n } from "./app-shared-122c56612a72.js";
var r, i, a, o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (n(),
      (r = {
        min: 0,
        max: 6,
        step: 1,
        defaultValue: 0,
        thumbnailDefaultValue: 0,
      }),
      (i = t({
        restingLabel: {
          id: `learningBlock.actionPotentialNeuron.stage.resting`,
          defaultMessage: `Resting membrane potential`,
        },
        restingCaption: {
          id: `learningBlock.actionPotentialNeuron.caption.resting`,
          defaultMessage: `With voltage-gated channels closed, potassium leak helps set the resting voltage while the sodium-potassium pump maintains the ion gradients.`,
        },
        restingCaptionHeading: {
          id: `learningBlock.actionPotentialNeuron.captionHeading.resting`,
          defaultMessage: `Ready at rest`,
        },
        thresholdLabel: {
          id: `learningBlock.actionPotentialNeuron.stage.threshold`,
          defaultMessage: `Threshold`,
        },
        thresholdCaption: {
          id: `learningBlock.actionPotentialNeuron.caption.threshold`,
          defaultMessage: `Reaching threshold rapidly activates voltage-gated sodium channels while potassium activation is delayed, so sodium enters and makes the inside less negative.`,
        },
        thresholdCaptionHeading: {
          id: `learningBlock.actionPotentialNeuron.captionHeading.threshold`,
          defaultMessage: `The signal starts`,
        },
        depolarizationLabel: {
          id: `learningBlock.actionPotentialNeuron.stage.depolarization`,
          defaultMessage: `Depolarization (rising phase)`,
        },
        depolarizationCaption: {
          id: `learningBlock.actionPotentialNeuron.caption.depolarization`,
          defaultMessage: `Rapidly activated voltage-gated sodium channels stay open while potassium activation is delayed, so sodium rushes in and the membrane voltage rises.`,
        },
        depolarizationCaptionHeading: {
          id: `learningBlock.actionPotentialNeuron.captionHeading.depolarization`,
          defaultMessage: `The voltage rises`,
        },
        peakLabel: {
          id: `learningBlock.actionPotentialNeuron.stage.peak`,
          defaultMessage: `Peak`,
        },
        peakCaption: {
          id: `learningBlock.actionPotentialNeuron.caption.peak`,
          defaultMessage: `Sodium channels inactivate as delayed voltage-gated potassium channels open, so sodium entry stops and potassium begins to leave.`,
        },
        peakCaptionHeading: {
          id: `learningBlock.actionPotentialNeuron.captionHeading.peak`,
          defaultMessage: `The ion flow switches`,
        },
        repolarizationLabel: {
          id: `learningBlock.actionPotentialNeuron.stage.repolarization`,
          defaultMessage: `Repolarization (falling phase)`,
        },
        repolarizationCaption: {
          id: `learningBlock.actionPotentialNeuron.caption.repolarization`,
          defaultMessage: `With sodium channels inactivated and potassium channels open, potassium leaves and the membrane voltage falls.`,
        },
        repolarizationCaptionHeading: {
          id: `learningBlock.actionPotentialNeuron.captionHeading.repolarization`,
          defaultMessage: `The voltage falls`,
        },
        hyperpolarizationLabel: {
          id: `learningBlock.actionPotentialNeuron.stage.hyperpolarization`,
          defaultMessage: `Hyperpolarization (undershoot)`,
        },
        hyperpolarizationCaption: {
          id: `learningBlock.actionPotentialNeuron.caption.hyperpolarization`,
          defaultMessage: `Potassium channels remain open briefly after sodium channels reset, so continued potassium loss dips the voltage below rest.`,
        },
        hyperpolarizationCaptionHeading: {
          id: `learningBlock.actionPotentialNeuron.captionHeading.hyperpolarization`,
          defaultMessage: `The voltage dips`,
        },
        returnLabel: {
          id: `learningBlock.actionPotentialNeuron.stage.return`,
          defaultMessage: `Return to resting potential`,
        },
        returnCaption: {
          id: `learningBlock.actionPotentialNeuron.caption.return`,
          defaultMessage: `With voltage-gated channels closed again, potassium leak sets the resting voltage while the pump maintains the ion gradients.`,
        },
        returnCaptionHeading: {
          id: `learningBlock.actionPotentialNeuron.captionHeading.return`,
          defaultMessage: `Back at rest`,
        },
      })),
      (a = [
        {
          id: `resting`,
          label: i.restingLabel,
          captionHeading: i.restingCaptionHeading,
          caption: i.restingCaption,
          voltageMillivolts: -70,
          sodiumChannel: `closed`,
          potassiumChannel: `closed`,
          flow: `potassiumLeak`,
          flowIntensity: 0.35,
          chargePolarity: `negative`,
          chargeCount: 6,
        },
        {
          id: `threshold`,
          label: i.thresholdLabel,
          captionHeading: i.thresholdCaptionHeading,
          caption: i.thresholdCaption,
          voltageMillivolts: -55,
          sodiumChannel: `opening`,
          potassiumChannel: `closed`,
          flow: `sodiumInflux`,
          flowIntensity: 0.55,
          chargePolarity: `negative`,
          chargeCount: 5,
        },
        {
          id: `depolarization`,
          label: i.depolarizationLabel,
          captionHeading: i.depolarizationCaptionHeading,
          caption: i.depolarizationCaption,
          voltageMillivolts: -10,
          sodiumChannel: `open`,
          potassiumChannel: `closed`,
          flow: `sodiumInflux`,
          flowIntensity: 1,
          chargePolarity: `negative`,
          chargeCount: 2,
        },
        {
          id: `peak`,
          label: i.peakLabel,
          captionHeading: i.peakCaptionHeading,
          caption: i.peakCaption,
          voltageMillivolts: 30,
          sodiumChannel: `inactivated`,
          potassiumChannel: `open`,
          flow: `potassiumEfflux`,
          flowIntensity: 0.65,
          chargePolarity: `positive`,
          chargeCount: 4,
        },
        {
          id: `repolarization`,
          label: i.repolarizationLabel,
          captionHeading: i.repolarizationCaptionHeading,
          caption: i.repolarizationCaption,
          voltageMillivolts: -20,
          sodiumChannel: `inactivated`,
          potassiumChannel: `open`,
          flow: `potassiumEfflux`,
          flowIntensity: 1,
          chargePolarity: `negative`,
          chargeCount: 2,
        },
        {
          id: `hyperpolarization`,
          label: i.hyperpolarizationLabel,
          captionHeading: i.hyperpolarizationCaptionHeading,
          caption: i.hyperpolarizationCaption,
          voltageMillivolts: -80,
          sodiumChannel: `closed`,
          potassiumChannel: `open`,
          flow: `potassiumEfflux`,
          flowIntensity: 0.65,
          chargePolarity: `negative`,
          chargeCount: 7,
        },
        {
          id: `return`,
          label: i.returnLabel,
          captionHeading: i.returnCaptionHeading,
          caption: i.returnCaption,
          voltageMillivolts: -70,
          sodiumChannel: `closed`,
          potassiumChannel: `closed`,
          flow: `potassiumLeak`,
          flowIntensity: 0.25,
          chargePolarity: `negative`,
          chargeCount: 6,
        },
      ]),
      (o = (e) => {
        let t = Number.isFinite(e.stageIndex)
          ? Number(e.stageIndex)
          : r.defaultValue;
        return { stageIndex: Math.min(r.max, Math.max(r.min, Math.round(t))) };
      }),
      (s = (e) => {
        let t = o(e);
        return a[t.stageIndex] ?? a[0];
      }),
      (c = (e, t) => t.formatMessage(s(e).label)),
      (l = (e, t) => {
        let n = o(e);
        return t.formatMessage(
          {
            id: `learningBlock.actionPotentialNeuron.stage.identity`,
            defaultMessage: `{stage} · {position}/{count}`,
          },
          { position: n.stageIndex + 1, count: f, stage: c(n, t) },
        );
      }),
      (u = (e, t) => t.formatMessage(s(e).caption)),
      (d = (e, t) => t.formatMessage(s(e).captionHeading)),
      (f = a.length));
  }))();
}
export { l as a, o as c, s as i, u as n, c as o, d as r, p as s, r as t };
//# sourceMappingURL=model-8687364cd4af.js.map
