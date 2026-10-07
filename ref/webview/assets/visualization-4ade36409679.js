import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, r as c } from "./asset-urls-46300507968d.js";
import { n as l, t as u } from "./type-36653fcd2e7f.js";
function d({ presentationMode: e }) {
  let t = r();
  return (0, f.jsx)(o, {
    animationUrl: p,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(m.ariaLabel),
    mode: `static`,
    textReplacements: {
      rain: t.formatMessage(m.rain),
      highRainfall: t.formatMessage(m.highRainfall),
      lowRainfall: t.formatMessage(m.lowRainfall),
      boreal: t.formatMessage(m.boreal),
      forest: t.formatMessage(m.forest),
      rainforest: t.formatMessage(m.rainforest),
      tundra: t.formatMessage(m.tundra),
      savanna: t.formatMessage(m.savanna),
      grassland: t.formatMessage(m.grassland),
      desert: t.formatMessage(m.desert),
      cold: t.formatMessage(m.cold),
      warm: t.formatMessage(m.warm),
    },
    thumbnailAssetKey: l.thumbnailAssetKey,
    presentationMode: e,
  });
}
var f, p, m;
function h() {
  return (h = e(() => {
    (s(),
      n(),
      a(),
      u(),
      (f = i()),
      (p = new URL(
        `` +
          new URL(
            `biome-whittaker-climate-diagram-v1-b83dc3e58ad8.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        ariaLabel: {
          id: `learningBlock.biomeWhittakerClimateDiagram.ariaLabel`,
          defaultMessage: `How do annual temperature and precipitation together organize the major terrestrial biomes?`,
        },
        rain: {
          id: `learningBlock.biomeWhittakerClimateDiagram.rain`,
          defaultMessage: `Rain cm/yr`,
        },
        highRainfall: {
          id: `learningBlock.biomeWhittakerClimateDiagram.highRainfall`,
          defaultMessage: `300`,
        },
        lowRainfall: {
          id: `learningBlock.biomeWhittakerClimateDiagram.lowRainfall`,
          defaultMessage: `0`,
        },
        boreal: {
          id: `learningBlock.biomeWhittakerClimateDiagram.boreal`,
          defaultMessage: `Boreal`,
        },
        forest: {
          id: `learningBlock.biomeWhittakerClimateDiagram.forest`,
          defaultMessage: `Forest`,
        },
        rainforest: {
          id: `learningBlock.biomeWhittakerClimateDiagram.rainforest`,
          defaultMessage: `Rainforest`,
        },
        tundra: {
          id: `learningBlock.biomeWhittakerClimateDiagram.tundra`,
          defaultMessage: `Tundra`,
        },
        savanna: {
          id: `learningBlock.biomeWhittakerClimateDiagram.savanna`,
          defaultMessage: `Savanna`,
        },
        grassland: {
          id: `learningBlock.biomeWhittakerClimateDiagram.grassland`,
          defaultMessage: `Grassland`,
        },
        desert: {
          id: `learningBlock.biomeWhittakerClimateDiagram.desert`,
          defaultMessage: `Desert`,
        },
        cold: {
          id: `learningBlock.biomeWhittakerClimateDiagram.cold`,
          defaultMessage: `Cold −10 °C`,
        },
        warm: {
          id: `learningBlock.biomeWhittakerClimateDiagram.warm`,
          defaultMessage: `Warm 30 °C`,
        },
      })));
  }))();
}
h();
export { d as Visualization };
//# sourceMappingURL=visualization-4ade36409679.js.map
