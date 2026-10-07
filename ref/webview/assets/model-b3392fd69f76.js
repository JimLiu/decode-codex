import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `FOOD_CHAIN`),
      (n = `food-chain-v2`),
      (r = {
        ecosystem: {
          kind: `enum`,
          defaultValue: `grassland`,
          allowedValues: [`grassland`, `pond`, `ocean`],
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (a(),
      (o = i.parameters.ecosystem),
      (s = (e) => e === `grassland` || e === `pond` || e === `ocean`),
      (c = o.allowedValues.filter(s)),
      (l = s(o.defaultValue) ? o.defaultValue : `grassland`),
      (u = { min: 0, max: 4, step: 1 }),
      (d = (e) => ({
        ecosystem: s(e.ecosystem) ? e.ecosystem : l,
        step: Number.isFinite(e.step)
          ? Math.min(u.max, Math.max(u.min, Math.round(e.step)))
          : u.min,
      })),
      (f = (e, t) =>
        t === `pond`
          ? {
              ecosystem: e.formatMessage({
                id: `learningBlock.foodChain.ecosystem.pond`,
                defaultMessage: `Pond`,
              }),
              producerAction: e.formatMessage({
                id: `learningBlock.foodChain.producerAction.algae`,
                defaultMessage: `Algae capture energy from sunlight`,
              }),
              organisms: [
                {
                  icon: `algae`,
                  name: e.formatMessage({
                    id: `learningBlock.foodChain.organism.algae`,
                    defaultMessage: `Algae`,
                  }),
                },
                {
                  icon: `snail`,
                  name: e.formatMessage({
                    id: `learningBlock.foodChain.organism.pondSnail`,
                    defaultMessage: `Pond snail`,
                  }),
                },
                {
                  icon: `fish`,
                  name: e.formatMessage({
                    id: `learningBlock.foodChain.organism.smallFish`,
                    defaultMessage: `Small fish`,
                  }),
                },
                {
                  icon: `frog`,
                  name: e.formatMessage({
                    id: `learningBlock.foodChain.organism.bullfrog`,
                    defaultMessage: `Bullfrog`,
                  }),
                },
                {
                  icon: `heron`,
                  name: e.formatMessage({
                    id: `learningBlock.foodChain.organism.heron`,
                    defaultMessage: `Heron`,
                  }),
                },
              ],
            }
          : t === `ocean`
            ? {
                ecosystem: e.formatMessage({
                  id: `learningBlock.foodChain.ecosystem.ocean`,
                  defaultMessage: `Ocean`,
                }),
                producerAction: e.formatMessage({
                  id: `learningBlock.foodChain.producerAction.phytoplankton`,
                  defaultMessage: `Phytoplankton capture energy from sunlight`,
                }),
                organisms: [
                  {
                    icon: `plankton`,
                    name: e.formatMessage({
                      id: `learningBlock.foodChain.organism.phytoplankton`,
                      defaultMessage: `Phytoplankton`,
                    }),
                  },
                  {
                    icon: `shrimp`,
                    name: e.formatMessage({
                      id: `learningBlock.foodChain.organism.zooplankton`,
                      defaultMessage: `Zooplankton`,
                    }),
                  },
                  {
                    icon: `fish`,
                    name: e.formatMessage({
                      id: `learningBlock.foodChain.organism.sardine`,
                      defaultMessage: `Sardine`,
                    }),
                  },
                  {
                    icon: `tuna`,
                    name: e.formatMessage({
                      id: `learningBlock.foodChain.organism.tuna`,
                      defaultMessage: `Tuna`,
                    }),
                  },
                  {
                    icon: `shark`,
                    name: e.formatMessage({
                      id: `learningBlock.foodChain.organism.shark`,
                      defaultMessage: `Shark`,
                    }),
                  },
                ],
              }
            : {
                ecosystem: e.formatMessage({
                  id: `learningBlock.foodChain.ecosystem.grassland`,
                  defaultMessage: `Grassland`,
                }),
                producerAction: e.formatMessage({
                  id: `learningBlock.foodChain.producerAction.grass`,
                  defaultMessage: `Grass captures energy from sunlight`,
                }),
                organisms: [
                  {
                    icon: `grass`,
                    name: e.formatMessage({
                      id: `learningBlock.foodChain.organism.grass`,
                      defaultMessage: `Grass`,
                    }),
                  },
                  {
                    icon: `grasshopper`,
                    name: e.formatMessage({
                      id: `learningBlock.foodChain.organism.grasshopper`,
                      defaultMessage: `Grasshopper`,
                    }),
                  },
                  {
                    icon: `frog`,
                    name: e.formatMessage({
                      id: `learningBlock.foodChain.organism.frog`,
                      defaultMessage: `Frog`,
                    }),
                  },
                  {
                    icon: `snake`,
                    name: e.formatMessage({
                      id: `learningBlock.foodChain.organism.snake`,
                      defaultMessage: `Snake`,
                    }),
                  },
                  {
                    icon: `hawk`,
                    name: e.formatMessage({
                      id: `learningBlock.foodChain.organism.hawk`,
                      defaultMessage: `Hawk`,
                    }),
                  },
                ],
              }),
      (p = (e, t) =>
        [
          e.formatMessage({
            id: `learningBlock.foodChain.role.producer`,
            defaultMessage: `Producer`,
          }),
          e.formatMessage({
            id: `learningBlock.foodChain.role.primaryConsumer`,
            defaultMessage: `Primary consumer`,
          }),
          e.formatMessage({
            id: `learningBlock.foodChain.role.secondaryConsumer`,
            defaultMessage: `Secondary consumer`,
          }),
          e.formatMessage({
            id: `learningBlock.foodChain.role.tertiaryConsumer`,
            defaultMessage: `Tertiary consumer`,
          }),
          e.formatMessage({
            id: `learningBlock.foodChain.role.quaternaryConsumer`,
            defaultMessage: `Top consumer`,
          }),
        ][t] ?? ``));
  }))();
}
export {
  p as a,
  a as c,
  f as i,
  i as l,
  c as n,
  m as o,
  u as r,
  d as s,
  l as t,
};
//# sourceMappingURL=model-b3392fd69f76.js.map
