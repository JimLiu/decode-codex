import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `PHASE_CHANGE_CYCLE`),
      (n = `phase-change-cycle-v2`),
      (r = {
        initial_transition: {
          kind: `enum`,
          defaultValue: `melting`,
          allowedValues: [
            `melting`,
            `freezing`,
            `vaporization`,
            `condensation`,
            `sublimation`,
            `deposition`,
          ],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (a(),
      (o = i.parameters.initial_transition),
      (s = o.allowedValues),
      (c = {
        min: 0,
        max: s.length - 1,
        step: 1,
        defaultValue: o.defaultValue,
      }),
      (l = {
        melting: { source: `solid`, destination: `liquid`, absorbsHeat: !0 },
        freezing: { source: `liquid`, destination: `solid`, absorbsHeat: !1 },
        vaporization: { source: `liquid`, destination: `gas`, absorbsHeat: !0 },
        condensation: { source: `gas`, destination: `liquid`, absorbsHeat: !1 },
        sublimation: { source: `solid`, destination: `gas`, absorbsHeat: !0 },
        deposition: { source: `gas`, destination: `solid`, absorbsHeat: !1 },
      }),
      (u = (e) => ({
        initial_transition: s.some((t) => t === e.initial_transition)
          ? e.initial_transition
          : c.defaultValue,
      })),
      (d = (e) => Math.max(0, s.indexOf(e))),
      (f = (e) =>
        s[Math.min(Math.max(Math.round(e), c.min), c.max)] ?? c.defaultValue),
      (p = (e, t) => {
        switch (t) {
          case `melting`:
            return e.formatMessage({
              id: `learningBlock.phaseChangeCycle.transition.melting`,
              defaultMessage: `Melting`,
            });
          case `freezing`:
            return e.formatMessage({
              id: `learningBlock.phaseChangeCycle.transition.freezing`,
              defaultMessage: `Freezing`,
            });
          case `vaporization`:
            return e.formatMessage({
              id: `learningBlock.phaseChangeCycle.transition.vaporization`,
              defaultMessage: `Vaporization`,
            });
          case `condensation`:
            return e.formatMessage({
              id: `learningBlock.phaseChangeCycle.transition.condensation`,
              defaultMessage: `Condensation`,
            });
          case `sublimation`:
            return e.formatMessage({
              id: `learningBlock.phaseChangeCycle.transition.sublimation`,
              defaultMessage: `Sublimation`,
            });
          case `deposition`:
            return e.formatMessage({
              id: `learningBlock.phaseChangeCycle.transition.deposition`,
              defaultMessage: `Deposition`,
            });
        }
      }),
      (m = (e, t) => {
        switch (t) {
          case `solid`:
            return e.formatMessage({
              id: `learningBlock.phaseChangeCycle.state.solid`,
              defaultMessage: `solid`,
            });
          case `liquid`:
            return e.formatMessage({
              id: `learningBlock.phaseChangeCycle.state.liquid`,
              defaultMessage: `liquid`,
            });
          case `gas`:
            return e.formatMessage({
              id: `learningBlock.phaseChangeCycle.state.gas`,
              defaultMessage: `gas`,
            });
        }
      }),
      (h = (e, t) => {
        let n = l[t],
          r = { source: m(e, n.source), destination: m(e, n.destination) };
        return t === `sublimation` || t === `deposition`
          ? n.absorbsHeat
            ? e.formatMessage(
                {
                  id: `learningBlock.phaseChangeCycle.caption.directAbsorbs`,
                  defaultMessage: `{source} changes directly to {destination} and absorbs thermal energy`,
                },
                r,
              )
            : e.formatMessage(
                {
                  id: `learningBlock.phaseChangeCycle.caption.directReleases`,
                  defaultMessage: `{source} changes directly to {destination} and releases thermal energy`,
                },
                r,
              )
          : n.absorbsHeat
            ? e.formatMessage(
                {
                  id: `learningBlock.phaseChangeCycle.caption.absorbs`,
                  defaultMessage: `{source} changes to {destination} and absorbs thermal energy`,
                },
                r,
              )
            : e.formatMessage(
                {
                  id: `learningBlock.phaseChangeCycle.caption.releases`,
                  defaultMessage: `{source} changes to {destination} and releases thermal energy`,
                },
                r,
              );
      }),
      (g = (e, t) => {
        let n = l[t];
        return e.formatMessage(
          {
            id: `learningBlock.phaseChangeCycle.visualizationAriaLabel`,
            defaultMessage: `{transition} is highlighted: {source} changes to {destination} and {energy}. Solid particles are closely packed and ordered, liquid particles are close but disordered, and gas particles are widely separated. Sublimation and deposition connect solid and gas directly.`,
          },
          {
            transition: p(e, t),
            source: m(e, n.source),
            destination: m(e, n.destination),
            energy: n.absorbsHeat
              ? e.formatMessage({
                  id: `learningBlock.phaseChangeCycle.energy.absorbs`,
                  defaultMessage: `absorbs thermal energy`,
                })
              : e.formatMessage({
                  id: `learningBlock.phaseChangeCycle.energy.releases`,
                  defaultMessage: `releases thermal energy`,
                }),
          },
        );
      }));
  }))();
}
export {
  h as a,
  p as c,
  a as d,
  i as f,
  g as i,
  _ as l,
  l as n,
  f as o,
  c as r,
  d as s,
  s as t,
  u,
};
//# sourceMappingURL=model-f0617ef38ba2.js.map
