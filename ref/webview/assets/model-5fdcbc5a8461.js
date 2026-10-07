import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c;
function l() {
  return (l = e(() => {
    ((t = [`moist-air-rises`, `clouds-form`, `rain-falls`, `dry-air-descends`]),
      (n = { min: 0, max: 3, defaultValue: 0 }),
      (r = { min: n.min, max: n.max, step: 1, defaultValue: n.defaultValue }),
      (i = (e, t, n) => Math.min(Math.max(e, t), n)),
      (a = (e) => {
        let t = Number.isFinite(e.stageIndex)
          ? Math.round(e.stageIndex)
          : r.defaultValue;
        return { stageIndex: i(t, r.min, r.max) };
      }),
      (o = (e) => t[a(e).stageIndex]),
      (s = (e, t) => {
        switch (e) {
          case `moist-air-rises`:
            return t
              ? t.formatMessage({
                  id: `learningBlock.rainShadow.stage.moistAirRises.title`,
                  defaultMessage: `Moist air rises`,
                })
              : `Moist air rises`;
          case `clouds-form`:
            return t
              ? t.formatMessage({
                  id: `learningBlock.rainShadow.stage.cloudsForm.title`,
                  defaultMessage: `Clouds form`,
                })
              : `Clouds form`;
          case `rain-falls`:
            return t
              ? t.formatMessage({
                  id: `learningBlock.rainShadow.stage.rainFalls.title`,
                  defaultMessage: `Rain falls`,
                })
              : `Rain falls`;
          case `dry-air-descends`:
            return t
              ? t.formatMessage({
                  id: `learningBlock.rainShadow.stage.dryAirDescends.title`,
                  defaultMessage: `Dry air descends`,
                })
              : `Dry air descends`;
        }
      }),
      (c = (e, t) => {
        switch (o(e)) {
          case `moist-air-rises`:
            return t
              ? t.formatMessage({
                  id: `learningBlock.rainShadow.stage.moistAirRises.caption`,
                  defaultMessage: `Moist ocean air rises up the windward slope.`,
                })
              : `Moist ocean air rises up the windward slope.`;
          case `clouds-form`:
            return t
              ? t.formatMessage({
                  id: `learningBlock.rainShadow.stage.cloudsForm.caption`,
                  defaultMessage: `Rising air cools and condenses into clouds.`,
                })
              : `Rising air cools and condenses into clouds.`;
          case `rain-falls`:
            return t
              ? t.formatMessage({
                  id: `learningBlock.rainShadow.stage.rainFalls.caption`,
                  defaultMessage: `Rain falls on the windward slope, drying the air.`,
                })
              : `Rain falls on the windward slope, drying the air.`;
          case `dry-air-descends`:
            return t
              ? t.formatMessage({
                  id: `learningBlock.rainShadow.stage.dryAirDescends.caption`,
                  defaultMessage: `Descending dry air warms, creating a rain shadow.`,
                })
              : `Descending dry air warms, creating a rain shadow.`;
        }
      }));
  }))();
}
export { s as a, c as i, r as n, l as o, o as r, a as s, t };
//# sourceMappingURL=model-5fdcbc5a8461.js.map
