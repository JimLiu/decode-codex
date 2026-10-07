import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `MEIOSIS_NONDISJUNCTION`),
      (n = `meiosis-nondisjunction-v1`),
      (r = {
        errorDivision: {
          kind: `enum`,
          defaultValue: `meiosis-one`,
          allowedValues: [`meiosis-one`, `meiosis-two`],
        },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (a(),
      (o = [
        `interphase`,
        `prophase-one`,
        `metaphase-one`,
        `anaphase-one`,
        `telophase-one`,
        `prophase-two`,
        `metaphase-two`,
        `anaphase-two`,
        `gamete-outcome`,
      ]),
      (s = {
        "meiosis-one": [0, 1, 2, 3, 8],
        "meiosis-two": [0, 1, 2, 3, 4, 5, 6, 7, 8],
      }),
      (c = i.parameters.errorDivision),
      (l = { min: 0, max: 8, defaultValue: 3 }),
      (u = { errorDivision: c.defaultValue, phaseIndex: l.defaultValue }),
      (d = (e, t, n) => Math.min(Math.max(e, t), n)),
      (f = (e, { defaultValue: t, min: n, max: r }) =>
        d(Number.isFinite(e) ? Math.round(e) : t, n, r)),
      (p = (e) => ({
        errorDivision: c.allowedValues.includes(e.errorDivision ?? ``)
          ? e.errorDivision
          : u.errorDivision,
        phaseIndex: f(e.phaseIndex, l),
      })),
      (m = (e) => {
        let t = p(e),
          n = s[t.errorDivision];
        return n.includes(t.phaseIndex) ? t.phaseIndex : n[n.length - 1];
      }),
      (h = (e) => {
        let t = p(e),
          n = s[t.errorDivision],
          r = n.indexOf(m(t));
        return n.slice(r + 1, r + 3);
      }),
      (g = (e, t) =>
        t === `meiosis-one`
          ? e.formatMessage({
              id: `learningBlock.meiosisNondisjunction.division.meiosisOne`,
              defaultMessage: `Meiosis I`,
            })
          : e.formatMessage({
              id: `learningBlock.meiosisNondisjunction.division.meiosisTwo`,
              defaultMessage: `Meiosis II`,
            })),
      (_ = (e, t) => {
        switch (o[t]) {
          case `interphase`:
            return e.formatMessage({
              id: `learningBlock.meiosisNondisjunction.phase.interphase`,
              defaultMessage: `Interphase`,
            });
          case `prophase-one`:
            return e.formatMessage({
              id: `learningBlock.meiosisNondisjunction.phase.prophaseOne`,
              defaultMessage: `Prophase I`,
            });
          case `metaphase-one`:
            return e.formatMessage({
              id: `learningBlock.meiosisNondisjunction.phase.metaphaseOne`,
              defaultMessage: `Metaphase I`,
            });
          case `anaphase-one`:
            return e.formatMessage({
              id: `learningBlock.meiosisNondisjunction.phase.anaphaseOne`,
              defaultMessage: `Anaphase I`,
            });
          case `telophase-one`:
            return e.formatMessage({
              id: `learningBlock.meiosisNondisjunction.phase.telophaseOne`,
              defaultMessage: `Telophase I + Cytokinesis`,
            });
          case `prophase-two`:
            return e.formatMessage({
              id: `learningBlock.meiosisNondisjunction.phase.prophaseTwo`,
              defaultMessage: `Prophase II`,
            });
          case `metaphase-two`:
            return e.formatMessage({
              id: `learningBlock.meiosisNondisjunction.phase.metaphaseTwo`,
              defaultMessage: `Metaphase II`,
            });
          case `anaphase-two`:
            return e.formatMessage({
              id: `learningBlock.meiosisNondisjunction.phase.anaphaseTwo`,
              defaultMessage: `Anaphase II`,
            });
          case `gamete-outcome`:
            return e.formatMessage({
              id: `learningBlock.meiosisNondisjunction.phase.gameteOutcome`,
              defaultMessage: `Gamete outcome`,
            });
          default:
            return ``;
        }
      }));
  }))();
}
export {
  _ as a,
  p as c,
  g as i,
  a as l,
  s as n,
  h as o,
  m as r,
  v as s,
  u as t,
  i as u,
};
//# sourceMappingURL=model-265ef64a42f0.js.map
