import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `PHOTOSYNTHESIS_OVERVIEW`),
      (n = `photosynthesis-overview-v2`),
      (r = `6CO_2 + 6H_2O + \\text{light energy} \\rightarrow C_6H_{12}O_6 + 6O_2`),
      (i = {
        initial_focus: {
          kind: `enum`,
          defaultValue: `whole process`,
          allowedValues: [`whole process`, `light reactions`, `Calvin cycle`],
        },
      }),
      (a = {
        type: t,
        version: 1,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (o(),
      (s = a.parameters.initial_focus),
      (c = s.allowedValues),
      (l = {
        min: 0,
        max: c.length - 1,
        step: 1,
        defaultValue: s.defaultValue,
      }),
      (u = (e) => Math.max(0, c.indexOf(e))),
      (d = (e) =>
        c[Math.min(Math.max(Math.round(e), 0), c.length - 1)] ??
        l.defaultValue),
      (f = (e) => ({
        initial_focus: c.includes(e.initial_focus ?? ``)
          ? e.initial_focus
          : l.defaultValue,
      })),
      (p = (e, t) =>
        t === `light reactions`
          ? e.formatMessage({
              id: `learningBlock.photosynthesisOverview.caption.light`,
              defaultMessage: `Light splits water at the thylakoid, releasing O₂ and loading ATP and NADPH for the Calvin cycle`,
            })
          : t === `Calvin cycle`
            ? e.formatMessage({
                id: `learningBlock.photosynthesisOverview.caption.calvin`,
                defaultMessage: `The Calvin cycle fixes CO₂ into G3P using ATP and NADPH, then returns ADP + phosphate and NADP⁺`,
              })
            : e.formatMessage({
                id: `learningBlock.photosynthesisOverview.caption.whole`,
                defaultMessage: `Light and water power the thylakoid reactions; their energy carriers drive CO₂ fixation into G3P in the stroma`,
              })),
      (m = (e, t) => {
        let n =
          t === `light reactions`
            ? e.formatMessage({
                id: `learningBlock.photosynthesisOverview.aria.focusLight`,
                defaultMessage: `The light reactions are emphasized.`,
              })
            : t === `Calvin cycle`
              ? e.formatMessage({
                  id: `learningBlock.photosynthesisOverview.aria.focusCalvin`,
                  defaultMessage: `The Calvin cycle is emphasized.`,
                })
              : e.formatMessage({
                  id: `learningBlock.photosynthesisOverview.aria.focusWhole`,
                  defaultMessage: `The whole photosynthesis process is emphasized.`,
                });
        return e.formatMessage(
          {
            id: `learningBlock.photosynthesisOverview.aria.diagram`,
            defaultMessage: `Chloroplast overview. {focus} Light and water enter the thylakoid light reactions and oxygen leaves. ATP and NADPH travel to the Calvin cycle in the stroma; ADP, phosphate, and NADP⁺ return. Carbon dioxide enters the Calvin cycle and three-carbon sugar, G3P, leaves.`,
          },
          { focus: n },
        );
      }));
  }))();
}
export {
  p as a,
  o as c,
  m as i,
  a as l,
  d as n,
  h as o,
  u as r,
  f as s,
  l as t,
};
//# sourceMappingURL=model-7354fd8cc5a6.js.map
