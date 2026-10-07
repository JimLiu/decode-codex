import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `SET_OPERATIONS_VENN_REGIONS`),
      (n = `set-operations-venn-regions-v1`),
      (r = {
        operation: {
          kind: `enum`,
          defaultValue: `union`,
          allowedValues: [
            `union`,
            `intersection`,
            `a_minus_b`,
            `b_minus_a`,
            `a_complement`,
            `b_complement`,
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
      (o = i.parameters.operation),
      (s = (e) => typeof e == `string` && o.allowedValues.some((t) => t === e)),
      (c = s(o.defaultValue) ? o.defaultValue : `union`),
      (l = o.allowedValues.filter(s)),
      (u = [
        { value: 1, region: `outside`, x: 60, y: 100 },
        { value: 2, region: `only_a`, x: 105, y: 145 },
        { value: 3, region: `only_a`, x: 112, y: 204 },
        { value: 4, region: `intersection`, x: 190, y: 144 },
        { value: 5, region: `intersection`, x: 190, y: 195 },
        { value: 6, region: `only_b`, x: 275, y: 145 },
        { value: 7, region: `only_b`, x: 268, y: 204 },
        { value: 8, region: `outside`, x: 320, y: 100 },
        { value: 9, region: `outside`, x: 68, y: 234 },
        { value: 10, region: `outside`, x: 312, y: 234 },
      ]),
      (d = {
        union: {
          operationLatex: `A \\cup B`,
          selectedRegions: [`only_a`, `intersection`, `only_b`],
        },
        intersection: {
          operationLatex: `A \\cap B`,
          selectedRegions: [`intersection`],
        },
        a_minus_b: {
          operationLatex: `A \\setminus B`,
          selectedRegions: [`only_a`],
        },
        b_minus_a: {
          operationLatex: `B \\setminus A`,
          selectedRegions: [`only_b`],
        },
        a_complement: {
          operationLatex: `A^{c}`,
          selectedRegions: [`outside`, `only_b`],
        },
        b_complement: {
          operationLatex: `B^{c}`,
          selectedRegions: [`outside`, `only_a`],
        },
      }),
      (f = (e) => ({ operation: s(e.operation) ? e.operation : c })),
      (p = (e) => {
        let { operation: t } = f(e),
          { operationLatex: n, selectedRegions: r } = d[t],
          i = u
            .filter(({ region: e }) => r.includes(e))
            .map(({ value: e }) => e);
        return {
          operation: t,
          operationLatex: n,
          resultLatex: `${n} = \\{${i.join(`,`)}\\}`,
          selectedElements: i,
          selectedRegions: r,
        };
      }));
  }))();
}
export { m as a, i as c, p as i, l as n, f as o, u as r, a as s, c as t };
//# sourceMappingURL=model-ec0b6a77f077.js.map
