import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = [
      `location`,
      `electronEntry`,
      `protonPumping`,
      `oxygenReduction`,
      `protonGradient`,
      `atpSynthesis`,
    ]),
      (n = {
        min: 0,
        max: 5,
        step: 1,
        defaultValue: 0,
        thumbnailDefaultValue: 5,
      }),
      (r = n.max - n.min + 1),
      (i = (e) =>
        Number.isFinite(e)
          ? Math.min(Math.max(Math.round(e), n.min), n.max)
          : n.defaultValue),
      (a = (e) => ({ stageIndex: i(e.stageIndex ?? n.defaultValue) })),
      (o = (e) => {
        let n = a(e),
          r = t[n.stageIndex];
        return {
          safeValues: n,
          stage: r,
          stageNumber: n.stageIndex + 1,
          focus:
            r === `location`
              ? `membrane`
              : r === `electronEntry`
                ? `electronDonors`
                : r === `protonPumping`
                  ? `protonPumps`
                  : r === `oxygenReduction`
                    ? `oxygen`
                    : r === `protonGradient`
                      ? `gradient`
                      : `atpSynthase`,
          animation: r === `location` || r === `protonGradient` ? `none` : r,
          highlightLocation: r === `location`,
          showElectronEntry: n.stageIndex >= 1,
          showFullElectronPath: n.stageIndex >= 2,
          showPumps: n.stageIndex >= 2,
          showWaterFormation: n.stageIndex >= 3,
          showGradient: n.stageIndex >= 4,
          showAtpSynthesis: n.stageIndex >= 5,
          upperProtonCount:
            n.stageIndex < 2
              ? 2
              : n.stageIndex === 2
                ? 6
                : n.stageIndex === 3
                  ? 7
                  : 9,
        };
      }));
  }))();
}
export { a, s as i, n, o as r, r as t };
//# sourceMappingURL=model-b0c57c4c50ba.js.map
