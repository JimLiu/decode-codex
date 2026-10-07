import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Yht as t, Zht as n } from "./app-shared-122c56612a72.js";
import { Bh as r, Vh as i } from "./app-initial-69cd8dbddec5.js";
function a(e, t) {
  let n = new URLSearchParams(t);
  if (n.get(`review_access_requests`) !== `1`) return null;
  let r = n.get(`file_id`)?.trim();
  if (r != null)
    return (e === `/library` || e === `/library/`) && l.test(r)
      ? { resourceId: r, resourceKind: `file` }
      : null;
  let i = /^\/library\/d\/([^/]+)\/?$/.exec(e);
  if (i == null) return null;
  try {
    let e = decodeURIComponent(i[1]);
    return /^(?:[A-Fa-f0-9]{32}|(?:libdir_|libdir-)[A-Za-z0-9_-]+)$/.test(e)
      ? { resourceId: e, resourceKind: `folder` }
      : null;
  } catch {
    return null;
  }
}
function o(e, n) {
  let i = new URLSearchParams(n).get(`file_id`)?.trim() || null;
  if (e.startsWith(`/library/share/`)) {
    let n = /^\/library\/share\/([^/]+)(?:\/([^/]+))?(?:\/([^/]+))?\/?$/.exec(
      e,
    );
    if (n == null) return null;
    let r;
    try {
      r = n
        .slice(1)
        .filter((e) => e != null)
        .map(decodeURIComponent);
    } catch {
      return null;
    }
    let a = (e) => l.test(e);
    if (
      !r.every((e) => c.test(e)) ||
      r.slice(0, -1).some(a) ||
      (r.length === 3 && !a(r[2]))
    )
      return null;
    let o = r[r.length - 1],
      s = a(o) ? o : i;
    if (s != null && !c.test(s)) return null;
    a(o) && r.pop();
    let u = r[0] ?? null,
      d = r.map((e) =>
        t(e).replaceAll(`+`, `-`).replaceAll(`/`, `_`).replace(/=+$/u, ``),
      );
    return {
      fileId: s,
      directoryId:
        u == null
          ? null
          : `library:shared-directory:v1:${d[0]}.${d[1] ?? d[0]}`,
      folderResourceId: r[1] ?? u,
    };
  }
  if (i == null || !c.test(i)) return null;
  let a = null;
  if (e.startsWith(`/library/d/`))
    try {
      a = decodeURIComponent(e.slice(11));
    } catch {
      return null;
    }
  else if (e !== `/library` && e !== `/library/`) return null;
  return { fileId: i, directoryId: a, folderResourceId: r(a)?.[1] ?? null };
}
function s({
  libraryFileId: e,
  origin: t = u,
  resourceKind: n,
  sharedDirectoryId: i,
  workspaceId: a,
}) {
  let o = r(i),
    s = o?.[0],
    c = n === `folder` ? e : o?.[1],
    d = s ?? (n === `folder` ? e : void 0),
    f = `/library`;
  d != null &&
    c != null &&
    ((f = `/library/share/${encodeURIComponent(d)}`),
    c !== d && (f += `/${encodeURIComponent(c)}`));
  let p = n === `file` && l.test(e);
  p && (f = `${d == null ? `/library/share` : f}/${encodeURIComponent(e)}`);
  let m = new URL(f, t);
  return (
    n === `file` && !p && m.searchParams.set(`file_id`, e),
    m.searchParams.set(`account_id`, a ?? `personal`),
    m
  );
}
var c, l, u;
function d() {
  return (d = e(() => {
    (i(),
      n(),
      (c = /^[A-Za-z0-9_-]+$/),
      (l = /^(?:libfile_|libfile-)[A-Za-z0-9_-]+$/),
      (u = `https://chatgpt.com`));
  }))();
}
export { o as a, a as i, s as n, d as r, u as t };
//# sourceMappingURL=share-link-419ecfe36eef.js.map
