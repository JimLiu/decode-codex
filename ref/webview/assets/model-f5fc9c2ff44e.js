import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `GEOTHERMAL_POWER`),
      (n = `geothermal-power-v2`),
      (r = {
        plant_type: {
          kind: `enum`,
          defaultValue: `dry steam`,
          allowedValues: [`dry steam`, `flash steam`, `binary cycle`],
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (a(),
      (o = i.parameters.plant_type),
      (s = o.allowedValues),
      (c = {
        min: 0,
        max: s.length - 1,
        step: 1,
        defaultValue: o.defaultValue,
        options: s,
      }),
      (l = (e) => Math.max(0, s.indexOf(e))),
      (u = (e) =>
        s[Math.min(Math.max(Math.round(e), 0), s.length - 1)] ??
        c.defaultValue),
      (d = (e) => ({
        plant_type: s.includes(e.plant_type ?? ``)
          ? e.plant_type
          : c.defaultValue,
      })),
      (f = (e, t) => {
        switch (t) {
          case `dry steam`:
            return e.formatMessage({
              id: `learningBlock.geothermalPower.control.drySteam`,
              defaultMessage: `Dry steam`,
            });
          case `flash steam`:
            return e.formatMessage({
              id: `learningBlock.geothermalPower.control.flashSteam`,
              defaultMessage: `Flash steam`,
            });
          case `binary cycle`:
            return e.formatMessage({
              id: `learningBlock.geothermalPower.control.binaryCycle`,
              defaultMessage: `Binary cycle`,
            });
        }
      }),
      (p = (e, t) => {
        switch (t) {
          case `flash steam`:
            return e.formatMessage({
              id: `learningBlock.geothermalPower.caption.flashSteam`,
              defaultMessage: `A pressure drop separates steam; brine and condensate return underground`,
            });
          case `binary cycle`:
            return e.formatMessage({
              id: `learningBlock.geothermalPower.caption.binaryCycle`,
              defaultMessage: `Hot water heats a separate fluid; its vapor drives the turbine and cycles back`,
            });
          case `dry steam`:
            return e.formatMessage({
              id: `learningBlock.geothermalPower.caption.drySteam`,
              defaultMessage: `Reservoir steam drives the turbine, condenses, and is reinjected`,
            });
        }
      }),
      (m = (e, t) => {
        switch (t) {
          case `flash steam`:
            return e.formatMessage({
              id: `learningBlock.geothermalPower.aria.flashSteam`,
              defaultMessage: `Flash-steam geothermal plant. Hot pressurized water rises from a hot, permeable reservoir through the production well. A pressure drop in the flash tank separates steam, which drives the turbine and generator. The remaining liquid joins condensed steam and returns through the injection well. The generator supplies electricity.`,
            });
          case `binary cycle`:
            return e.formatMessage({
              id: `learningBlock.geothermalPower.aria.binaryCycle`,
              defaultMessage: `Binary-cycle geothermal plant. Hot water rises from a hot, permeable reservoir through the production well and transfers heat in an exchanger before returning through the injection well. A separate low-boiling fluid vaporizes, drives the turbine and generator, condenses in the cooler, and returns to the exchanger without mixing with geothermal water. The generator supplies electricity.`,
            });
          case `dry steam`:
            return e.formatMessage({
              id: `learningBlock.geothermalPower.aria.drySteam`,
              defaultMessage: `Dry-steam geothermal plant. Natural steam rises from a hot, permeable reservoir through the production well and drives the turbine and generator. The steam condenses in the cooler and the cooled geothermal fluid returns through the injection well. The generator supplies electricity.`,
            });
        }
      }));
  }))();
}
export {
  u as a,
  d as c,
  f as i,
  a as l,
  m as n,
  l as o,
  p as r,
  h as s,
  c as t,
  i as u,
};
//# sourceMappingURL=model-f5fc9c2ff44e.js.map
