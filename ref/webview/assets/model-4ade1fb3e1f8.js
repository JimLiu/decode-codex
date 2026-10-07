import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `NITROGEN_CYCLE`),
      (n = `nitrogen-cycle-v3`),
      (r = {
        focus_process: {
          kind: `enum`,
          defaultValue: `whole cycle`,
          allowedValues: [
            `whole cycle`,
            `fixation`,
            `assimilation and food web`,
            `ammonification`,
            `nitrification`,
            `denitrification`,
          ],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (a(),
      (o = i.parameters.focus_process),
      (s = o.allowedValues),
      (c = {
        min: 0,
        max: s.length - 1,
        step: 1,
        defaultValue: o.defaultValue,
      }),
      (l = (e) => Math.max(0, s.indexOf(e))),
      (u = (e) =>
        s[Math.min(Math.max(Math.round(e), 0), s.length - 1)] ??
        c.defaultValue),
      (d = (e) => ({
        focus_process: s.includes(e.focus_process ?? ``)
          ? e.focus_process
          : c.defaultValue,
      })),
      (f = (e, t) => {
        switch (t) {
          case `fixation`:
            return e.formatMessage({
              id: `learningBlock.nitrogenCycle.caption.fixation`,
              defaultMessage: `Fixation: microbes turn atmospheric N₂ into plant-available NH₄⁺`,
            });
          case `assimilation and food web`:
            return e.formatMessage({
              id: `learningBlock.nitrogenCycle.caption.assimilation`,
              defaultMessage: `Assimilation and food web: plants take up NH₄⁺ or NO₃⁻; feeding moves organic N to animals`,
            });
          case `ammonification`:
            return e.formatMessage({
              id: `learningBlock.nitrogenCycle.caption.ammonification`,
              defaultMessage: `Ammonification: decomposers return organic N in waste and remains to NH₄⁺`,
            });
          case `nitrification`:
            return e.formatMessage({
              id: `learningBlock.nitrogenCycle.caption.nitrification`,
              defaultMessage: `Nitrification: soil bacteria convert NH₄⁺ → NO₂⁻ → NO₃⁻ in two steps`,
            });
          case `denitrification`:
            return e.formatMessage({
              id: `learningBlock.nitrogenCycle.caption.denitrification`,
              defaultMessage: `Denitrification: soil bacteria return NO₃⁻ to the atmosphere as N₂`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.nitrogenCycle.caption.wholeCycle`,
              defaultMessage: `Atmospheric N₂ is unavailable to plants; microbes recycle nitrogen through soil and living things`,
            });
        }
      }),
      (p = (e, t) => {
        switch (t) {
          case `fixation`:
            return e.formatMessage({
              id: `learningBlock.nitrogenCycle.control.fixation`,
              defaultMessage: `Fixation`,
            });
          case `assimilation and food web`:
            return e.formatMessage({
              id: `learningBlock.nitrogenCycle.process.assimilation`,
              defaultMessage: `Assimilation and food web`,
            });
          case `ammonification`:
            return e.formatMessage({
              id: `learningBlock.nitrogenCycle.control.ammonification`,
              defaultMessage: `Ammonification`,
            });
          case `nitrification`:
            return e.formatMessage({
              id: `learningBlock.nitrogenCycle.control.nitrification`,
              defaultMessage: `Nitrification`,
            });
          case `denitrification`:
            return e.formatMessage({
              id: `learningBlock.nitrogenCycle.control.denitrification`,
              defaultMessage: `Denitrification`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.nitrogenCycle.control.wholeCycle`,
              defaultMessage: `Whole cycle`,
            });
        }
      }),
      (m = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.nitrogenCycle.visualizationAriaLabel`,
            defaultMessage: `Terrestrial nitrogen-cycle diagram. Focus: {process}. Atmospheric N₂ is fixed to ammonium. Plants assimilate ammonium or nitrate and transfer organic nitrogen to animals. Waste and remains are ammonified to ammonium. Nitrification proceeds from ammonium to nitrite to nitrate. Denitrification returns nitrate to atmospheric nitrogen.`,
          },
          { process: p(e, t) },
        )));
  }))();
}
export {
  l as a,
  d as c,
  u as i,
  a as l,
  m as n,
  p as o,
  f as r,
  h as s,
  c as t,
  i as u,
};
//# sourceMappingURL=model-4ade1fb3e1f8.js.map
