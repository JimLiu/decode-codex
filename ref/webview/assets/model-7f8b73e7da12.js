import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `DIGESTIVE_TRACT_ABSORPTION`),
      (n = `digestive-tract-absorption-v3`),
      (r = {
        nutrient: {
          kind: `enum`,
          defaultValue: `carbohydrate`,
          allowedValues: [`carbohydrate`, `protein`, `long-chain fat`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y, b;
function x() {
  return (x = e(() => {
    if (
      (a(),
      (o = [`carbohydrate`, `protein`, `long-chain fat`]),
      (s = i.parameters.nutrient),
      (c = s.allowedValues),
      (l = (e) => typeof e == `string` && o.some((t) => t === e)),
      c.some((e) => !l(e)))
    )
      throw Error(
        `Unsupported nutrient option in digestive-tract-absorption manifest`,
      );
    if (((u = s.defaultValue), !l(u)))
      throw Error(
        `Invalid nutrient default in digestive-tract-absorption manifest`,
      );
    ((d = { min: 0, max: c.length - 1, step: 1, defaultValue: u }),
      (f = (e) => ({ nutrient: l(e.nutrient) ? e.nutrient : u })),
      (p = (e) => Math.max(0, c.indexOf(e))),
      (m = (e) => {
        let t = c[Math.min(Math.max(Math.round(e), 0), c.length - 1)];
        return l(t) ? t : u;
      }),
      (h = (e) => (e === `long-chain fat` ? `lymph` : `blood`)),
      (g = (e, t) =>
        t === `carbohydrate`
          ? e.formatMessage({
              id: `learningBlock.digestiveTractAbsorption.control.carbohydrate`,
              defaultMessage: `Carbohydrate`,
            })
          : t === `protein`
            ? e.formatMessage({
                id: `learningBlock.digestiveTractAbsorption.control.protein`,
                defaultMessage: `Protein`,
              })
            : e.formatMessage({
                id: `learningBlock.digestiveTractAbsorption.control.fat`,
                defaultMessage: `Long-chain fat`,
              })),
      (_ = (e) =>
        c.map((t, n) => {
          if (!l(t))
            throw Error(
              `Unsupported nutrient option in digestive-tract-absorption manifest`,
            );
          return { value: n, label: g(e, t) };
        })),
      (v = (e, t) =>
        t === `carbohydrate`
          ? e.formatMessage({
              id: `learningBlock.digestiveTractAbsorption.form.carbohydrate`,
              defaultMessage: `Monosaccharides`,
            })
          : t === `protein`
            ? e.formatMessage({
                id: `learningBlock.digestiveTractAbsorption.form.protein`,
                defaultMessage: `Amino acids`,
              })
            : e.formatMessage({
                id: `learningBlock.digestiveTractAbsorption.form.fat`,
                defaultMessage: `Lipid products`,
              })),
      (y = (e, t) =>
        t === `carbohydrate`
          ? e.formatMessage({
              id: `learningBlock.digestiveTractAbsorption.caption.carbohydrate`,
              defaultMessage: `Monosaccharides → blood capillaries → portal blood`,
            })
          : t === `protein`
            ? e.formatMessage({
                id: `learningBlock.digestiveTractAbsorption.caption.protein`,
                defaultMessage: `Amino acids → blood capillaries → portal blood`,
              })
            : e.formatMessage({
                id: `learningBlock.digestiveTractAbsorption.caption.fat`,
                defaultMessage: `Lipid products → absorptive cells → chylomicrons in lymph`,
              })),
      (b = (e, t) =>
        t === `long-chain fat`
          ? e.formatMessage({
              id: `learningBlock.digestiveTractAbsorption.aria.fat`,
              defaultMessage: `Small-intestinal lining with circular folds, villi, and microvilli. Long-chain lipid products move from the lumen across the absorptive epithelium, are repackaged as chylomicrons, and enter the central lacteal and lymph. Blood capillaries remain visible as a separate route.`,
            })
          : e.formatMessage(
              {
                id: `learningBlock.digestiveTractAbsorption.aria.blood`,
                defaultMessage: `Small-intestinal lining with circular folds, villi, and microvilli. {form} move from the lumen across the absorptive epithelium into villus blood capillaries and toward the liver in portal blood. The central lacteal remains visible as a separate lymph route.`,
              },
              { form: v(e, t) },
            )));
  }))();
}
export {
  x as a,
  p as c,
  a as d,
  i as f,
  h as i,
  _ as l,
  b as n,
  v as o,
  y as r,
  m as s,
  d as t,
  f as u,
};
//# sourceMappingURL=model-7f8b73e7da12.js.map
