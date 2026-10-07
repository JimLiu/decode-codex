import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e) {
  let t = [];
  if ((e.network != null && t.push({ kind: `network` }), e.fileSystem == null))
    return t;
  let r = new Set(),
    i = new Set();
  for (let t of e.fileSystem.entries ?? []) {
    let e = n(t.path);
    switch (t.access) {
      case `read`:
        r.add(e);
        break;
      case `write`:
        i.add(e);
    }
  }
  let a = Array.from(r),
    o = Array.from(i),
    s = a.filter((e) => i.has(e)),
    c = a.filter((e) => !i.has(e)),
    l = o.filter((e) => !r.has(e));
  return (
    s.length > 0 &&
      t.push({ kind: `fileSystem`, access: `readWrite`, paths: s }),
    c.length > 0 && t.push({ kind: `fileSystem`, access: `read`, paths: c }),
    l.length > 0 && t.push({ kind: `fileSystem`, access: `write`, paths: l }),
    t
  );
}
function n(e) {
  switch (e.type) {
    case `path`:
      return e.path;
    case `glob_pattern`:
      return e.pattern;
    case `special`:
      return r(e.value);
  }
}
function r(e) {
  switch (e.kind) {
    case `root`:
      return `/`;
    case `minimal`:
      return `:minimal`;
    case `project_roots`:
      return e.subpath == null
        ? `:project_roots`
        : `:project_roots/${e.subpath}`;
    case `tmpdir`:
      return `:tmpdir`;
    case `slash_tmp`:
      return `/tmp`;
    case `unknown`:
      return e.subpath == null ? e.path : `${e.path}/${e.subpath}`;
  }
}
function i() {
  return (i = e(() => {}))();
}
export { i as n, t };
//# sourceMappingURL=permission-request-model-5651a96c7a72.js.map
