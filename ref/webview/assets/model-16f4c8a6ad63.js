import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    ((t = [`normal`, `deficiency`, `resistance`]),
      (n = [0, 1, 2, 3, 4]),
      (r = { condition: `normal`, checkpoint: 0 }),
      (i = (e) => typeof e == `string` && t.some((t) => t === e)),
      (a = (e) =>
        typeof e == `number` && Number.isInteger(e) && n.some((t) => t === e)),
      (o = (e) => ({
        condition: i(e.condition) ? e.condition : r.condition,
        checkpoint: a(e.checkpoint) ? e.checkpoint : r.checkpoint,
      })),
      (s = (e) => {
        switch (e) {
          case `normal`:
            return {
              insulinCount: 3,
              signalStrength: 1,
              membraneGlut4Count: 4,
              uptakeCount: 4,
              bloodGlucoseCount: 2,
              firstDivergence: null,
            };
          case `deficiency`:
            return {
              insulinCount: 1,
              signalStrength: 0.35,
              membraneGlut4Count: 1,
              uptakeCount: 1,
              bloodGlucoseCount: 5,
              firstDivergence: 0,
            };
          case `resistance`:
            return {
              insulinCount: 4,
              signalStrength: 0.42,
              membraneGlut4Count: 2,
              uptakeCount: 2,
              bloodGlucoseCount: 4,
              firstDivergence: 2,
            };
        }
      }),
      (c = (e, t) => {
        switch (t) {
          case `normal`:
            return e.formatMessage({
              id: `learningBlock.insulinDeficiencyVsResistance.condition.normal`,
              defaultMessage: `Normal insulin response`,
            });
          case `deficiency`:
            return e.formatMessage({
              id: `learningBlock.insulinDeficiencyVsResistance.condition.deficiency`,
              defaultMessage: `Insulin deficiency`,
            });
          case `resistance`:
            return e.formatMessage({
              id: `learningBlock.insulinDeficiencyVsResistance.condition.resistance`,
              defaultMessage: `Insulin resistance`,
            });
        }
      }),
      (l = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.insulinDeficiencyVsResistance.checkpoint.pancreas`,
              defaultMessage: `Pancreas responds`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.insulinDeficiencyVsResistance.checkpoint.receptor`,
              defaultMessage: `Insulin reaches receptor`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.insulinDeficiencyVsResistance.checkpoint.response`,
              defaultMessage: `Cell responds`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.insulinDeficiencyVsResistance.checkpoint.glut4`,
              defaultMessage: `GLUT4 moves`,
            });
          case 4:
            return e.formatMessage({
              id: `learningBlock.insulinDeficiencyVsResistance.checkpoint.uptake`,
              defaultMessage: `Glucose uptake`,
            });
        }
      }),
      (u = (e, t, n) => {
        if (t === `normal`)
          switch (n) {
            case 0:
              return e.formatMessage({
                id: `learningBlock.insulinDeficiencyVsResistance.caption.normalPancreas`,
                defaultMessage: `The pancreas releases insulin when blood glucose rises`,
              });
            case 1:
              return e.formatMessage({
                id: `learningBlock.insulinDeficiencyVsResistance.caption.normalReceptor`,
                defaultMessage: `Insulin binds to a receptor on the muscle cell`,
              });
            case 2:
              return e.formatMessage({
                id: `learningBlock.insulinDeficiencyVsResistance.caption.normalResponse`,
                defaultMessage: `The muscle cell responds to the insulin signal`,
              });
            case 3:
              return e.formatMessage({
                id: `learningBlock.insulinDeficiencyVsResistance.caption.normalGlut4`,
                defaultMessage: `The signal moves GLUT4 transporters to the cell membrane`,
              });
            case 4:
              return e.formatMessage({
                id: `learningBlock.insulinDeficiencyVsResistance.caption.normalUptake`,
                defaultMessage: `Glucose enters the muscle cell, lowering blood glucose`,
              });
          }
        if (t === `deficiency`)
          switch (n) {
            case 0:
              return e.formatMessage({
                id: `learningBlock.insulinDeficiencyVsResistance.caption.deficiencyPancreas`,
                defaultMessage: `The pancreas releases too little insulin`,
              });
            case 1:
              return e.formatMessage({
                id: `learningBlock.insulinDeficiencyVsResistance.caption.deficiencyReceptor`,
                defaultMessage: `Less insulin reaches the muscle cell`,
              });
            case 2:
              return e.formatMessage({
                id: `learningBlock.insulinDeficiencyVsResistance.caption.deficiencyResponse`,
                defaultMessage: `The muscle cell receives a weaker overall insulin signal`,
              });
            case 3:
              return e.formatMessage({
                id: `learningBlock.insulinDeficiencyVsResistance.caption.deficiencyGlut4`,
                defaultMessage: `Fewer GLUT4 transporters move to the cell membrane`,
              });
            case 4:
              return e.formatMessage({
                id: `learningBlock.insulinDeficiencyVsResistance.caption.deficiencyUptake`,
                defaultMessage: `Less glucose enters the muscle cell, so more stays in the blood`,
              });
          }
        switch (n) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.insulinDeficiencyVsResistance.caption.resistancePancreas`,
              defaultMessage: `The pancreas compensates by releasing extra insulin`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.insulinDeficiencyVsResistance.caption.resistanceReceptor`,
              defaultMessage: `Extra insulin reaches the receptor; resistance first diverges when the cell responds`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.insulinDeficiencyVsResistance.caption.resistanceResponse`,
              defaultMessage: `First divergence: the muscle cell responds weakly to insulin`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.insulinDeficiencyVsResistance.caption.resistanceGlut4`,
              defaultMessage: `Fewer GLUT4 transporters move to the cell membrane`,
            });
          case 4:
            return e.formatMessage({
              id: `learningBlock.insulinDeficiencyVsResistance.caption.resistanceUptake`,
              defaultMessage: `Less glucose enters the muscle cell, so more stays in the blood`,
            });
        }
      }));
  }))();
}
export { l as a, s as c, u as i, o as l, t as n, c as o, r, d as s, n as t };
//# sourceMappingURL=model-16f4c8a6ad63.js.map
