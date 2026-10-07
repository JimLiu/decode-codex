import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e) {
  return Array.from(new Set(e.map((e) => e.eventName)), (t) => {
    let n = e.filter((e) => e.eventName === t);
    return {
      eventName: t,
      active: n.filter(x).length,
      installed: n.length,
      needsReview: n.filter(u).length,
    };
  });
}
function n(e, t) {
  if (t == null) return [];
  let n = new Set(t.hooks.map((e) => e.key));
  return v(
    e?.flatMap((e) =>
      e.hooks.filter(
        (e) =>
          e.source === `plugin` &&
          e.pluginId === t.summary.id &&
          n.has(e.key) &&
          u(e),
      ),
    ) ?? [],
  );
}
function r(e, t, n) {
  if (e == null || !e.summary.installed || e.hooks.length === 0) return;
  let r = i(t, n, null);
  return r.length === 0 ? void 0 : r;
}
function i(e, t, n) {
  let r = new Set(t),
    i = [
      ...r,
      ...Array.from(new Set(e))
        .filter((e) => !r.has(e))
        .sort((e, t) => e.localeCompare(t)),
    ];
  return (n != null && !i.includes(n) && i.push(n), i);
}
function a(e) {
  return {
    issueCount: e.warnings.length + e.errors.length,
    needsReview: e.hooks.filter(u).length,
  };
}
function o(e) {
  let t = [];
  for (let n of C) {
    let r = p(e, n);
    r != null && t.push(r);
  }
  return t;
}
function s({ pluginId: e, source: t, projectRoot: n, projectRoots: r }) {
  let i = S(t);
  return (i === `project` || (i == null && t == null)) &&
    n != null &&
    r?.includes(n) === !0
    ? { source: `project`, projectRoot: n }
    : i == null || i === `project`
      ? null
      : i === `plugin`
        ? e == null
          ? { source: `plugin` }
          : e === `__unknown__`
            ? { source: `plugin`, pluginId: null }
            : { source: `plugin`, pluginId: e }
        : { source: i };
}
function c(e, t) {
  if (t == null) return null;
  let n = e.find((e) => e.id === t.source);
  return n == null
    ? null
    : t.source === `project`
      ? n.id === `project`
        ? (n.projectEntries.find((e) => e.cwd === t.projectRoot) ?? null)
        : null
      : t.source === `plugin`
        ? n.id === `plugin`
          ? t.pluginId === void 0
            ? n.entry
            : (n.pluginEntries.find((e) => e.pluginId === t.pluginId)?.entry ??
              null)
          : null
        : n.id === t.source
          ? n.entry
          : null;
}
function l(e, t) {
  return e
    .filter((e) => e.eventName === t)
    .sort((e, t) =>
      e.displayOrder < t.displayOrder ? -1 : +(e.displayOrder > t.displayOrder),
    );
}
function u(e) {
  return e.trustStatus === `untrusted` || e.trustStatus === `modified`;
}
function d(e) {
  switch (e) {
    case `plugin`:
      return `plugin`;
    case `user`:
      return `user`;
    case `system`:
    case `mdm`:
    case `cloudRequirements`:
    case `cloudManagedConfig`:
    case `legacyManagedConfigFile`:
    case `legacyManagedConfigMdm`:
      return `admin`;
    case `project`:
      return `project`;
    case `sessionFlags`:
      return `sessionFlags`;
    case `unknown`:
      return `unknown`;
  }
}
function f(e) {
  if (e.length === 0) return null;
  let t = new Set(e.map(d));
  return t.size === 1 ? (t.values().next().value ?? null) : null;
}
function p(e, t) {
  switch (t) {
    case `project`: {
      let n = e.map(m).filter((e) => e != null);
      return n.length === 0 ? null : { id: t, projectEntries: n };
    }
    case `plugin`: {
      let n = g(e, t),
        r = h(e);
      return n == null || r.length === 0
        ? null
        : { id: t, entry: n, pluginEntries: r };
    }
    case `user`:
    case `admin`:
    case `sessionFlags`:
    case `unknown`: {
      let n = g(e, t);
      return n == null ? null : { id: t, entry: n };
    }
  }
}
function m(e) {
  let t = e.hooks.filter((e) => d(e.source) === `project`);
  return t.length === 0 ? null : { ...e, hooks: t };
}
function h(e) {
  let t = new Map();
  for (let n of e)
    for (let e of n.hooks) {
      if (d(e.source) !== `plugin`) continue;
      let n = t.get(e.pluginId);
      n == null ? t.set(e.pluginId, [e]) : n.push(e);
    }
  return Array.from(t.entries())
    .sort(([e], [t]) => (e == null ? 1 : t == null ? -1 : e.localeCompare(t)))
    .map(([t, n]) => ({ pluginId: t, entry: _(e, n) }));
}
function g(e, t) {
  let n = e.flatMap((e) => e.hooks.filter((e) => d(e.source) === t)),
    r = t === `unknown` ? e.filter(b) : [];
  return n.length === 0 && r.length === 0 ? null : _(e, n, r);
}
function _(e, t, n = []) {
  let r = v(t),
    i = new Set(r.map((e) => e.key)),
    a = [...e.filter((e) => e.hooks.some((e) => i.has(e.key))), ...n];
  return {
    cwd: ``,
    hooks: r,
    warnings: Array.from(new Set(a.flatMap((e) => e.warnings))),
    errors: y(a.flatMap((e) => e.errors)),
  };
}
function v(e) {
  let t = new Map();
  for (let n of e) t.has(n.key) || t.set(n.key, n);
  return Array.from(t.values());
}
function y(e) {
  let t = new Map();
  for (let n of e) t.set(`${n.path}:${n.message}`, n);
  return Array.from(t.values());
}
function b(e) {
  return e.hooks.length === 0 && (e.warnings.length > 0 || e.errors.length > 0);
}
function x(e) {
  return (
    e.trustStatus === `managed` || (e.enabled && e.trustStatus === `trusted`)
  );
}
function S(e) {
  switch (e) {
    case `plugin`:
    case `user`:
    case `admin`:
    case `project`:
    case `sessionFlags`:
    case `unknown`:
      return e;
    case null:
      return null;
    default:
      return null;
  }
}
var C, w;
function T() {
  return (T = e(() => {
    ((C = [`plugin`, `user`, `admin`, `project`, `sessionFlags`, `unknown`]),
      (w = `__unknown__`));
  }))();
}
export {
  o as a,
  r as c,
  c as d,
  f,
  d as i,
  n as l,
  u as m,
  a as n,
  l as o,
  T as p,
  t as r,
  i as s,
  w as t,
  s as u,
};
//# sourceMappingURL=hooks-settings-model-f200bbc1bcb6.js.map
