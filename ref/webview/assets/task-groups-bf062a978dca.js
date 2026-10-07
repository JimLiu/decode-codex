import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cO as t, lO as n } from "./app-shared-122c56612a72.js";
function r(...e) {
  let t = new Map();
  for (let n of e)
    for (let e of n ?? []) {
      let n = t.get(e.id);
      (n == null || e.updated_at >= n.updated_at) && t.set(e.id, e);
    }
  return Array.from(t.values(), (e) => ({ automation: e }));
}
function i(e) {
  return !n(e) && e.next_run_times.length === 0
    ? `completed`
    : e.is_enabled
      ? `active`
      : `paused`;
}
function a(e, t, n) {
  let r = { active: [], recent: [], paused: [], completed: [] };
  for (let a of e) {
    let e = i(a.automation);
    (r[e].push(a),
      e !== `active` &&
        o(a, e === `paused` ? n : void 0) >= t - 864e5 &&
        r.recent.push(a));
  }
  for (let e of [r.paused, r.completed]) e.sort((e, t) => o(t) - o(e));
  return (r.recent.sort((e, t) => o(t, n) - o(e, n)), r);
}
function o({ automation: e }, t) {
  let n = t?.[e.id] ?? Date.parse(e.updated_at);
  return Number.isNaN(n) ? 0 : n;
}
function s() {
  return (s = e(() => {
    t();
  }))();
}
export { s as i, i as n, a as r, r as t };
//# sourceMappingURL=task-groups-bf062a978dca.js.map
