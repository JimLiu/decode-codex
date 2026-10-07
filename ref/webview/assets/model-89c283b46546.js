import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `CELL_MEMBRANE_TRANSPORT`),
      (n = `cell-membrane-transport-v2`),
      (r = {
        mechanism: {
          kind: `enum`,
          defaultValue: `diffusion`,
          allowedValues: [
            `diffusion`,
            `facilitatedDiffusion`,
            `activeTransport`,
          ],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (a(),
      (o = (e) =>
        e === `diffusion` ||
        e === `facilitatedDiffusion` ||
        e === `activeTransport`),
      (s = (e) => {
        if (!o(e))
          throw Error(`Unsupported cell membrane transport mechanism: ${e}`);
        return e;
      }),
      (c = i.parameters.mechanism.allowedValues.map(s)),
      (l = { min: 0, max: c.length - 1, step: 1 }),
      (u = s(i.parameters.mechanism.defaultValue)),
      (d = (e) => ({
        mechanism:
          typeof e.mechanism == `string` &&
          i.parameters.mechanism.allowedValues.includes(e.mechanism) &&
          o(e.mechanism)
            ? e.mechanism
            : u,
      })),
      (f = (e, t) => {
        switch (t) {
          case `diffusion`:
            return e.formatMessage({
              id: `learningBlock.cellMembraneTransport.mechanism.diffusion`,
              defaultMessage: `Diffusion`,
            });
          case `facilitatedDiffusion`:
            return e.formatMessage({
              id: `learningBlock.cellMembraneTransport.mechanism.facilitatedDiffusion`,
              defaultMessage: `Facilitated diffusion`,
            });
          case `activeTransport`:
            return e.formatMessage({
              id: `learningBlock.cellMembraneTransport.mechanism.activeTransport`,
              defaultMessage: `Active transport`,
            });
        }
      }),
      (p = (e, t) => {
        switch (d(e).mechanism) {
          case `diffusion`:
            return t.formatMessage({
              id: `learningBlock.cellMembraneTransport.caption.diffusion`,
              defaultMessage: `In simple diffusion, small nonpolar molecules move down their concentration gradient directly through the phospholipid bilayer.`,
            });
          case `facilitatedDiffusion`:
            return t.formatMessage({
              id: `learningBlock.cellMembraneTransport.caption.facilitatedDiffusion`,
              defaultMessage: `In facilitated diffusion, a channel protein allows solute particles to move down their concentration gradient without ATP.`,
            });
          case `activeTransport`:
            return t.formatMessage({
              id: `learningBlock.cellMembraneTransport.caption.activeTransport`,
              defaultMessage: `In this active transport example, ATP powers a pump that moves solute particles against their concentration gradient.`,
            });
        }
      }));
  }))();
}
export {
  f as a,
  a as c,
  p as i,
  i as l,
  l as n,
  m as o,
  c as r,
  d as s,
  u as t,
};
//# sourceMappingURL=model-89c283b46546.js.map
