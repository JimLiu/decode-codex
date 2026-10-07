import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-2d8109ac9cd3.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `animal-bile-emulsification-and-fat-digestion-v1-a8b849266a0e.json`,
        import.meta.url,
      ).href;
  }))();
}
function u({ presentationMode: e }) {
  let t = n();
  return (0, d.jsx)(a, {
    animationUrl: c,
    ariaLabel: t.formatMessage({
      id: `learningBlock.animalBileEmulsificationAndFatDigestion.aria`,
      defaultMessage: `Fat digestion animation: bile first disperses one large fat droplet into multiple smaller droplets with greater combined surface, then lipase acts at those droplet surfaces and releases smaller digestion products; bile is not an enzyme.`,
    }),
    mode: `animated`,
    textReplacements: {
      fat: t.formatMessage({
        id: `learningBlock.animalBileEmulsificationAndFatDigestion.label.fat`,
        defaultMessage: `Fat`,
      }),
      bile: t.formatMessage({
        id: `learningBlock.animalBileEmulsificationAndFatDigestion.label.bile`,
        defaultMessage: `Bile`,
      }),
      lipase: t.formatMessage({
        id: `learningBlock.animalBileEmulsificationAndFatDigestion.label.lipase`,
        defaultMessage: `Lipase`,
      }),
      surface: t.formatMessage({
        id: `learningBlock.animalBileEmulsificationAndFatDigestion.label.surface`,
        defaultMessage: `More surface`,
      }),
    },
    thumbnailAssetKey: o.thumbnailAssetKey,
    presentationMode: e,
  });
}
var d;
function f() {
  return (f = e(() => {
    (t(), i(), s(), l(), (d = r()));
  }))();
}
f();
export { u as AnimalBileEmulsificationAndFatDigestionVisualization };
//# sourceMappingURL=visualization-ddad36175952.js.map
