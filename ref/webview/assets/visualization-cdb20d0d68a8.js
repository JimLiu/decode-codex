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
import { n as s, t as c } from "./type-5573d3c7efeb.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(`animal-cell-v1@3x-5b701e05ae5d.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var d;
function f() {
  return (f = e(() => {
    (u(), (d = { "animal-cell-v1@3x.webp": l }));
  }))();
}
var p;
function m() {
  return (m = e(() => {
    p =
      `` + new URL(`animal-cell-v1@3x-5b701e05ae5d.webp`, import.meta.url).href;
  }))();
}
var h;
function g() {
  return (g = e(() => {
    h = `` + new URL(`cell-size-v1-96e6560105ff.json`, import.meta.url).href;
  }))();
}
var _, v, y, b;
function x() {
  return (x = e(() => {
    (f(),
      n(),
      m(),
      a(),
      c(),
      g(),
      (_ = i()),
      (v = t({
        ariaLabel: {
          id: `learningBlock.cellSize.ariaLabel`,
          defaultMessage: `A small cell has a higher surface-area-to-volume ratio and a shorter membrane-to-center distance than a larger, similarly shaped cell; materials enter and leave across both cell membranes.`,
        },
        smallCell: {
          id: `learningBlock.cellSize.smallCell`,
          defaultMessage: `Small cell`,
        },
        largeCell: {
          id: `learningBlock.cellSize.largeCell`,
          defaultMessage: `Large cell`,
        },
        highRatio: {
          id: `learningBlock.cellSize.highRatio`,
          defaultMessage: `High SA:V`,
        },
        lowRatio: {
          id: `learningBlock.cellSize.lowRatio`,
          defaultMessage: `Low SA:V`,
        },
        shortPath: {
          id: `learningBlock.cellSize.shortPath`,
          defaultMessage: `Short path`,
        },
        longPath: {
          id: `learningBlock.cellSize.longPath`,
          defaultMessage: `Long path`,
        },
      })),
      (y = `${p}?lottieAsset=`),
      (b = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            smallCell: t.formatMessage(v.smallCell),
            largeCell: t.formatMessage(v.largeCell),
            highRatio: t.formatMessage(v.highRatio),
            lowRatio: t.formatMessage(v.lowRatio),
            shortPath: t.formatMessage(v.shortPath),
            longPath: t.formatMessage(v.longPath),
          };
        return (0, _.jsx)(o, {
          animationUrl: h,
          assetsPath: y,
          imageAssetUrls: d,
          ariaLabel: t.formatMessage(v.ariaLabel),
          mode: `static`,
          textReplacements: n,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
x();
export { b as CellSizeVisualization };
//# sourceMappingURL=visualization-cdb20d0d68a8.js.map
