import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n } from "./app-shared-122c56612a72.js";
var r, i, a, o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    (n(),
      (r = t({
        pWaveLabel: {
          id: `learningBlock.ekgParts.stage.pWave`,
          defaultMessage: `P wave`,
        },
        pWaveSubtitle: {
          id: `learningBlock.ekgParts.subtitle.pWave`,
          defaultMessage: `Signal spreads through the atria`,
        },
        prLabel: {
          id: `learningBlock.ekgParts.stage.prSegment`,
          defaultMessage: `PR segment`,
        },
        prSubtitle: {
          id: `learningBlock.ekgParts.subtitle.prSegment`,
          defaultMessage: `Signal pauses briefly at the AV node`,
        },
        qrsLabel: {
          id: `learningBlock.ekgParts.stage.qrs`,
          defaultMessage: `QRS complex`,
        },
        qrsSubtitle: {
          id: `learningBlock.ekgParts.subtitle.qrs`,
          defaultMessage: `Signal spreads through the ventricles`,
        },
        stLabel: {
          id: `learningBlock.ekgParts.stage.stSegment`,
          defaultMessage: `ST segment`,
        },
        stSubtitle: {
          id: `learningBlock.ekgParts.subtitle.stSegment`,
          defaultMessage: `Ventricles stay electrically active`,
        },
        tWaveLabel: {
          id: `learningBlock.ekgParts.stage.tWave`,
          defaultMessage: `T wave`,
        },
        tWaveSubtitle: {
          id: `learningBlock.ekgParts.subtitle.tWave`,
          defaultMessage: `Ventricles electrically reset`,
        },
        tpSegmentLabel: {
          id: `learningBlock.ekgParts.stage.tpSegment`,
          defaultMessage: `TP segment`,
        },
        tpSegmentSubtitle: {
          id: `learningBlock.ekgParts.subtitle.tpSegment`,
          defaultMessage: `Electrical baseline between beats`,
        },
      })),
      (i = [
        {
          id: `p-wave`,
          label: r.pWaveLabel,
          subtitle: r.pWaveSubtitle,
          segment: `M 98 90 C 108 90 112 70 126 70 C 140 70 144 90 154 90`,
          point: { x: 126, y: 70 },
          activation: `atria`,
        },
        {
          id: `pr-segment`,
          label: r.prLabel,
          subtitle: r.prSubtitle,
          segment: `M 154 90 L 220 90`,
          point: { x: 187, y: 90 },
          activation: `av-node`,
        },
        {
          id: `qrs-complex`,
          label: r.qrsLabel,
          subtitle: r.qrsSubtitle,
          segment: `M 220 90 L 232 102 L 250 30 L 266 126 L 282 90`,
          point: { x: 250, y: 30 },
          activation: `ventricles`,
        },
        {
          id: `st-segment`,
          label: r.stLabel,
          subtitle: r.stSubtitle,
          segment: `M 282 90 L 384 90`,
          point: { x: 333, y: 90 },
          activation: `ventricles-hold`,
        },
        {
          id: `t-wave`,
          label: r.tWaveLabel,
          subtitle: r.tWaveSubtitle,
          segment: `M 384 90 C 405 90 416 55 440 55 C 464 55 475 90 496 90`,
          point: { x: 440, y: 55 },
          activation: `ventricles-reset`,
        },
        {
          id: `tp-segment`,
          label: r.tpSegmentLabel,
          subtitle: r.tpSegmentSubtitle,
          segment: `M 496 90 L 606 90`,
          point: { x: 551, y: 90 },
          activation: `rest`,
        },
      ]),
      (a = { min: 1, max: 6, step: 1, defaultValue: 1 }),
      (o = (e, t, n) => Math.min(Math.max(e, t), n)),
      (s = (e) => ({
        stage: o(
          Number.isFinite(e.stage)
            ? Math.round(Number(e.stage))
            : a.defaultValue,
          a.min,
          a.max,
        ),
      })),
      (c = (e) => {
        let t = s(e);
        return { safeValues: t, activeStage: i[t.stage - a.min] };
      }),
      (l = (e, t) => e.formatMessage(t)),
      (u = (e, t) => l(t, e.label)),
      (d = (e, t) => l(t, e.subtitle)));
  }))();
}
export { f as a, d as i, c as n, s as o, u as r, a as t };
//# sourceMappingURL=model-cb7f7603d155.js.map
