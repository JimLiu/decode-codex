import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n } from "./app-shared-122c56612a72.js";
var r, i, a, o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (n(),
      (r = [
        { x: 0, y: -70 },
        { x: 0.8, y: -70 },
        { x: 1.4, y: -70 },
        { x: 1.8, y: -70 },
        { x: 2, y: -69 },
        { x: 2.1, y: -65 },
        { x: 2.2, y: -60 },
        { x: 2.3, y: -55 },
        { x: 2.4, y: -43 },
        { x: 2.5, y: -25 },
        { x: 2.6, y: -5 },
        { x: 2.7, y: 15 },
        { x: 2.8, y: 30 },
        { x: 2.9, y: 38 },
        { x: 3, y: 40 },
        { x: 3.1, y: 38 },
        { x: 3.2, y: 32 },
        { x: 3.3, y: 20 },
        { x: 3.45, y: 0 },
        { x: 3.6, y: -20 },
        { x: 3.8, y: -40 },
        { x: 4, y: -55 },
        { x: 4.2, y: -65 },
        { x: 4.4, y: -72 },
        { x: 4.6, y: -78 },
        { x: 4.8, y: -83 },
        { x: 5, y: -85 },
        { x: 5.2, y: -84 },
        { x: 5.5, y: -80 },
        { x: 5.8, y: -76 },
        { x: 6.1, y: -73 },
        { x: 6.5, y: -71 },
        { x: 7, y: -70 },
        { x: 8.5, y: -70 },
        { x: 10, y: -70 },
      ]),
      (i = t({
        restingPotentialLabel: {
          id: `learningBlock.actionPotentialVoltage.stage.restingPotential`,
          defaultMessage: `Resting potential`,
        },
        thresholdLabel: {
          id: `learningBlock.actionPotentialVoltage.stage.threshold`,
          defaultMessage: `Threshold`,
        },
        depolarizationLabel: {
          id: `learningBlock.actionPotentialVoltage.stage.depolarization`,
          defaultMessage: `Depolarization`,
        },
        peakLabel: {
          id: `learningBlock.actionPotentialVoltage.stage.peak`,
          defaultMessage: `Peak`,
        },
        repolarizationLabel: {
          id: `learningBlock.actionPotentialVoltage.stage.repolarization`,
          defaultMessage: `Repolarization`,
        },
        hyperpolarizationLabel: {
          id: `learningBlock.actionPotentialVoltage.stage.hyperpolarization`,
          defaultMessage: `Hyperpolarization`,
        },
        returnToRestLabel: {
          id: `learningBlock.actionPotentialVoltage.stage.returnToRest`,
          defaultMessage: `Return to resting potential`,
        },
        stableStatus: {
          id: `learningBlock.actionPotentialVoltage.status.stable`,
          defaultMessage: `stable`,
        },
        risingStatus: {
          id: `learningBlock.actionPotentialVoltage.status.rising`,
          defaultMessage: `rising`,
        },
        fallingStatus: {
          id: `learningBlock.actionPotentialVoltage.status.falling`,
          defaultMessage: `falling`,
        },
        belowRestStatus: {
          id: `learningBlock.actionPotentialVoltage.status.belowRest`,
          defaultMessage: `below rest`,
        },
        restingPotentialCaption: {
          id: `learningBlock.actionPotentialVoltage.caption.restingPotential`,
          defaultMessage: `The membrane voltage is steady at its resting level.`,
        },
        thresholdCaption: {
          id: `learningBlock.actionPotentialVoltage.caption.threshold`,
          defaultMessage: `The membrane reaches threshold and begins to rise.`,
        },
        depolarizationCaption: {
          id: `learningBlock.actionPotentialVoltage.caption.depolarization`,
          defaultMessage: `Sodium enters the neuron, making the membrane voltage rise quickly.`,
        },
        peakCaption: {
          id: `learningBlock.actionPotentialVoltage.caption.peak`,
          defaultMessage: `Sodium entry stops and potassium begins to leave.`,
        },
        repolarizationCaption: {
          id: `learningBlock.actionPotentialVoltage.caption.repolarization`,
          defaultMessage: `Potassium leaves the neuron, making the membrane voltage fall.`,
        },
        hyperpolarizationCaption: {
          id: `learningBlock.actionPotentialVoltage.caption.hyperpolarization`,
          defaultMessage: `Continued potassium loss briefly lowers the voltage below rest.`,
        },
        returnToRestCaption: {
          id: `learningBlock.actionPotentialVoltage.caption.returnToRest`,
          defaultMessage: `The membrane voltage returns to its resting level.`,
        },
      })),
      (a = [
        {
          id: `resting-potential`,
          label: i.restingPotentialLabel,
          status: i.stableStatus,
          caption: i.restingPotentialCaption,
          representativeVoltage: -70,
          point: { x: 0.8, y: -70 },
          traceStartIndex: 0,
          traceEndIndex: 4,
        },
        {
          id: `threshold`,
          label: i.thresholdLabel,
          status: i.risingStatus,
          caption: i.thresholdCaption,
          representativeVoltage: -55,
          point: { x: 2.3, y: -55 },
          traceStartIndex: 4,
          traceEndIndex: 9,
        },
        {
          id: `depolarization`,
          label: i.depolarizationLabel,
          status: i.risingStatus,
          caption: i.depolarizationCaption,
          representativeVoltage: -5,
          point: { x: 2.6, y: -5 },
          traceStartIndex: 7,
          traceEndIndex: 15,
        },
        {
          id: `peak`,
          label: i.peakLabel,
          status: i.stableStatus,
          caption: i.peakCaption,
          representativeVoltage: 40,
          point: { x: 3, y: 40 },
          traceStartIndex: 13,
          traceEndIndex: 17,
        },
        {
          id: `repolarization`,
          label: i.repolarizationLabel,
          status: i.fallingStatus,
          caption: i.repolarizationCaption,
          representativeVoltage: -20,
          point: { x: 3.6, y: -20 },
          traceStartIndex: 15,
          traceEndIndex: 23,
        },
        {
          id: `hyperpolarization`,
          label: i.hyperpolarizationLabel,
          status: i.belowRestStatus,
          caption: i.hyperpolarizationCaption,
          representativeVoltage: -85,
          point: { x: 5, y: -85 },
          traceStartIndex: 22,
          traceEndIndex: 29,
        },
        {
          id: `return-to-rest`,
          label: i.returnToRestLabel,
          status: i.risingStatus,
          caption: i.returnToRestCaption,
          representativeVoltage: -76,
          point: { x: 5.8, y: -76 },
          traceStartIndex: 26,
          traceEndIndex: 35,
        },
      ]),
      (o = { min: 1, max: a.length, step: 1, defaultValue: 1 }),
      (s = (e, t, n) => Math.min(Math.max(e, t), n)),
      (c = (e) => ({
        stage: s(
          Number.isFinite(e.stage)
            ? Math.round(Number(e.stage))
            : o.defaultValue,
          o.min,
          o.max,
        ),
      })),
      (l = (e) => {
        let t = c(e),
          n = a[t.stage - o.min];
        return {
          safeValues: t,
          activeStage: n,
          activeTrace: r.slice(n.traceStartIndex, n.traceEndIndex),
        };
      }),
      (u = (e, t) => t.formatMessage(e.label)),
      (d = (e, t) => t.formatMessage(e.status)),
      (f = (e, t) => t.formatMessage(e.caption)));
  }))();
}
export { u as a, c, f as i, r as n, d as o, l as r, p as s, o as t };
//# sourceMappingURL=model-118608aa6017.js.map
