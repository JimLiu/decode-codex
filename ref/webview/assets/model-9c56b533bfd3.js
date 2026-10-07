import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    ((t = [
      `3-ethyl-2,4-dimethylhexane`,
      `2-ethylpent-1-ene`,
      `4-methylhex-2-yne`,
    ]),
      (n = {
        "3-ethyl-2,4-dimethylhexane": {
          id: `3-ethyl-2,4-dimethylhexane`,
          atoms: [
            { x: 58, y: 130, label: `CH₃` },
            { x: 198, y: 130, label: `CH` },
            { x: 338, y: 130, label: `CH` },
            { x: 478, y: 130, label: `CH` },
            { x: 618, y: 130, label: `CH₂` },
            { x: 618, y: 62, label: `CH₃` },
            { x: 198, y: 62, label: `CH₃` },
            { x: 338, y: 202, label: `CH₂` },
            { x: 432, y: 232, label: `CH₃` },
            { x: 478, y: 204, label: `CH₃` },
          ],
          bonds: [
            { from: 0, to: 1, order: 1 },
            { from: 1, to: 2, order: 1 },
            { from: 2, to: 3, order: 1 },
            { from: 3, to: 4, order: 1 },
            { from: 4, to: 5, order: 1 },
            { from: 1, to: 6, order: 1 },
            { from: 2, to: 7, order: 1 },
            { from: 7, to: 8, order: 1 },
            { from: 3, to: 9, order: 1 },
          ],
          parentLength: 6,
          bondOrder: 1,
          branches: [
            { name: `ethyl`, locant: 3, atoms: [7, 8] },
            { name: `methyl`, locant: 2, atoms: [6] },
            { name: `methyl`, locant: 4, atoms: [9] },
          ],
        },
        "2-ethylpent-1-ene": {
          id: `2-ethylpent-1-ene`,
          atoms: [
            { x: 58, y: 138, label: `CH₂` },
            { x: 198, y: 138, label: `C` },
            { x: 338, y: 138, label: `CH₂` },
            { x: 478, y: 138, label: `CH₂` },
            { x: 618, y: 138, label: `CH₃` },
            { x: 198, y: 64, label: `CH₂` },
            { x: 322, y: 64, label: `CH₃` },
          ],
          bonds: [
            { from: 0, to: 1, order: 2 },
            { from: 1, to: 2, order: 1 },
            { from: 2, to: 3, order: 1 },
            { from: 3, to: 4, order: 1 },
            { from: 1, to: 5, order: 1 },
            { from: 5, to: 6, order: 1 },
          ],
          parentLength: 5,
          bondOrder: 2,
          bondLocant: 1,
          branches: [{ name: `ethyl`, locant: 2, atoms: [5, 6] }],
        },
        "4-methylhex-2-yne": {
          id: `4-methylhex-2-yne`,
          atoms: [
            { x: 58, y: 138, label: `CH₃` },
            { x: 170, y: 138, label: `C` },
            { x: 282, y: 138, label: `C` },
            { x: 394, y: 138, label: `CH` },
            { x: 506, y: 138, label: `CH₂` },
            { x: 618, y: 138, label: `CH₃` },
            { x: 394, y: 65, label: `CH₃` },
          ],
          bonds: [
            { from: 0, to: 1, order: 1 },
            { from: 1, to: 2, order: 3 },
            { from: 2, to: 3, order: 1 },
            { from: 3, to: 4, order: 1 },
            { from: 4, to: 5, order: 1 },
            { from: 3, to: 6, order: 1 },
          ],
          parentLength: 6,
          bondOrder: 3,
          bondLocant: 2,
          branches: [{ name: `methyl`, locant: 4, atoms: [6] }],
        },
      }),
      (r = (e) => (e === 5 ? `pent` : `hex`)),
      (i = (e) => (e === 2 ? `di` : e === 3 ? `tri` : ``)),
      (a = (e) => (typeof e == `string` && t.some((t) => t === e) ? e : t[0])),
      (o = (e) =>
        typeof e == `number` && Number.isFinite(e)
          ? Math.min(3, Math.max(0, Math.round(e)))
          : 0),
      (s = (e) => n[a(e)]),
      (c = (e) =>
        [`ethyl`, `methyl`]
          .map((t) => ({
            name: t,
            locants: e.branches
              .filter((e) => e.name === t)
              .map((e) => e.locant)
              .sort((e, t) => e - t),
          }))
          .filter((e) => e.locants.length > 0)),
      (l = (e) => {
        let t = c(e).map(
            ({ name: e, locants: t }) => `${t.join(`,`)}-${i(t.length)}${e}`,
          ),
          n =
            e.bondOrder === 1
              ? `${r(e.parentLength)}ane`
              : `${r(e.parentLength)}-${e.bondLocant}-${e.bondOrder === 2 ? `ene` : `yne`}`;
        return { prefixes: t, parent: n, full: `${t.join(`-`)}${n}` };
      }),
      (u = (e) =>
        e.branches
          .map((t) => e.parentLength + 1 - t.locant)
          .sort((e, t) => e - t)),
      (d = (e) =>
        e.bondLocant === void 0 ? void 0 : e.parentLength - e.bondLocant));
  }))();
}
export { l as a, a as c, f as i, o as l, s as n, d as o, c as r, u as s, t };
//# sourceMappingURL=model-9c56b533bfd3.js.map
