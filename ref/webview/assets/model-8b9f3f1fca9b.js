import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s;
function c() {
  return (c = e(() => {
    ((t = { min: 1, max: 12, step: 1, defaultValue: 6 }),
      (n = [
        { id: `P1`, onsetMonth: 0.15, recoveryMonth: 2.35 },
        { id: `P2`, onsetMonth: 0.7, recoveryMonth: 1.45 },
        { id: `P3`, onsetMonth: 1.25, recoveryMonth: 4.4 },
        { id: `P4`, onsetMonth: 2.15, recoveryMonth: 2.72 },
        { id: `P5`, onsetMonth: 3.25, recoveryMonth: 7.45 },
        { id: `P6`, onsetMonth: 4.15, recoveryMonth: 11.82 },
        { id: `P7`, onsetMonth: 5.12, recoveryMonth: 5.68 },
        { id: `P8`, onsetMonth: 5.35, recoveryMonth: 8.6 },
        { id: `P9`, onsetMonth: 7.2, recoveryMonth: 9.45 },
        { id: `P10`, onsetMonth: 8.15, recoveryMonth: 8.65 },
        { id: `P11`, onsetMonth: 9.25, recoveryMonth: 11.4 },
        { id: `P12`, onsetMonth: 11.18, recoveryMonth: 11.72 },
      ]),
      (r = (e, t, n) => Math.min(Math.max(e, t), n)),
      (i = (e) => {
        let n = Number.isFinite(e.selectedMonth)
          ? Math.round(e.selectedMonth ?? t.defaultValue)
          : t.defaultValue;
        return { selectedMonth: r(n, t.min, t.max) };
      }),
      (a = (e, t) => e.onsetMonth > t - 1 && e.onsetMonth <= t),
      (o = (e, t) => e.onsetMonth <= t && e.recoveryMonth > t),
      (s = (e) => {
        let { selectedMonth: t } = i(e),
          r = n.filter((e) => a(e, t)),
          s = n.filter((e) => o(e, t)),
          c = new Set(r.map(({ id: e }) => e)),
          l = new Set(s.map(({ id: e }) => e));
        return {
          selectedMonth: t,
          newCases: r,
          currentCases: s,
          both: r.filter(({ id: e }) => l.has(e)),
          newOnly: r.filter(({ id: e }) => !l.has(e)),
          currentOnly: s.filter(({ id: e }) => !c.has(e)),
        };
      }));
  }))();
}
export { i as a, c as i, t as n, s as r, n as t };
//# sourceMappingURL=model-8b9f3f1fca9b.js.map
