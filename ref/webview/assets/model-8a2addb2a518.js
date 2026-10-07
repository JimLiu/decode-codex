import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `CRITICAL_PATH_NETWORK`),
      (n = `critical-path-network-v2`),
      (r = {
        durationADays: { kind: `number`, defaultValue: 3, min: 1, max: 10 },
        durationBDays: { kind: `number`, defaultValue: 4, min: 1, max: 10 },
        durationCDays: { kind: `number`, defaultValue: 4, min: 1, max: 10 },
        durationDDays: { kind: `number`, defaultValue: 3, min: 1, max: 10 },
        durationEDays: { kind: `number`, defaultValue: 4, min: 1, max: 10 },
        durationFDays: { kind: `number`, defaultValue: 5, min: 1, max: 10 },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (a(),
      (o = [`A`, `B`, `C`, `D`, `E`, `F`]),
      (s = {
        A: `durationADays`,
        B: `durationBDays`,
        C: `durationCDays`,
        D: `durationDDays`,
        E: `durationEDays`,
        F: `durationFDays`,
      }),
      (c = {
        A: { ...i.parameters.durationADays, step: 1 },
        B: { ...i.parameters.durationBDays, step: 1 },
        C: { ...i.parameters.durationCDays, step: 1 },
        D: { ...i.parameters.durationDDays, step: 1 },
        E: { ...i.parameters.durationEDays, step: 1 },
        F: { ...i.parameters.durationFDays, step: 1 },
      }),
      (l = {
        durationADays: i.parameters.durationADays.defaultValue,
        durationBDays: i.parameters.durationBDays.defaultValue,
        durationCDays: i.parameters.durationCDays.defaultValue,
        durationDDays: i.parameters.durationDDays.defaultValue,
        durationEDays: i.parameters.durationEDays.defaultValue,
        durationFDays: i.parameters.durationFDays.defaultValue,
      }),
      (u = { A: [], B: [], C: [`A`], D: [`A`, `B`], E: [`C`], F: [`D`] }),
      (d = { A: [`C`, `D`], B: [`D`], C: [`E`], D: [`F`], E: [], F: [] }),
      (f = [
        [`A`, `C`],
        [`A`, `D`],
        [`B`, `D`],
        [`C`, `E`],
        [`D`, `F`],
      ]),
      (p = (e, t, n) => Math.min(Math.max(e, t), n)),
      (m = (e, t) =>
        Number.isFinite(e) ? p(e, t.min, t.max) : t.defaultValue),
      (h = (e) => ({
        durationADays: m(e.durationADays, c.A),
        durationBDays: m(e.durationBDays, c.B),
        durationCDays: m(e.durationCDays, c.C),
        durationDDays: m(e.durationDDays, c.D),
        durationEDays: m(e.durationEDays, c.E),
        durationFDays: m(e.durationFDays, c.F),
      })),
      (g = (e, t) => `${e}-${t}`),
      (_ = (e) => {
        let t = h(e),
          n = {};
        for (let e of o) {
          let r = t[s[e]],
            i = Math.max(0, ...u[e].map((e) => n[e]?.earlyFinish ?? 0));
          n[e] = {
            duration: r,
            earlyStart: i,
            earlyFinish: i + r,
            lateStart: 0,
            lateFinish: 0,
            slack: 0,
            critical: !1,
          };
        }
        let r = Math.max(
            ...o
              .filter((e) => d[e].length === 0)
              .map((e) => n[e]?.earlyFinish ?? 0),
          ),
          i = n;
        for (let e of [...o].reverse()) {
          let t = d[e],
            n = t.length === 0 ? r : Math.min(...t.map((e) => i[e].lateStart)),
            a = n - i[e].duration,
            o = a - i[e].earlyStart;
          i[e] = {
            ...i[e],
            lateStart: a,
            lateFinish: n,
            slack: o,
            critical: o === 0,
          };
        }
        let a = new Set();
        for (let [e, t] of f)
          i[e].critical &&
            i[t].critical &&
            i[e].earlyFinish === i[t].earlyStart &&
            a.add(g(e, t));
        let c = [],
          l = o.filter((e) => i[e].critical && u[e].length === 0),
          p = (e, t) => {
            let n = d[e].filter((t) => a.has(g(e, t)));
            if (n.length === 0) {
              d[e].length === 0 && i[e].earlyFinish === r && c.push(t);
              return;
            }
            n.forEach((e) => p(e, [...t, e]));
          };
        return (
          l.forEach((e) => p(e, [e])),
          {
            values: t,
            tasks: i,
            projectDuration: r,
            criticalPaths: c,
            criticalEdges: a,
          }
        );
      }));
  }))();
}
export { v as a, i as c, _ as i, c as n, h as o, o as r, a as s, l as t };
//# sourceMappingURL=model-8a2addb2a518.js.map
