import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FJt as t,
  NJt as n,
  PJt as r,
  RM as i,
  zM as a,
} from "./app-shared-122c56612a72.js";
function o({
  allowedWorkspaceId: e,
  authUrl: t,
  codexAppVersion: r,
  currentWorkspaceId: i,
  desktopAuthOrigin: a,
  loginHint: o,
  sourceSurfaceStableId: s = l.StableID.get(n),
  includeCodexOriginStableId: f = !1,
  useDesktopAuth: p,
  useStreamlinedLoginUx: h,
}) {
  let g = !!(e || r || i || o || s);
  if (!g && !p && !h) return t;
  try {
    let n = new URL(t);
    if (n.pathname === u) {
      let t = n.searchParams.get(`authorize_url`);
      if (g && t) {
        let a = new URL(t);
        (c(a, e, r, i, o, s, f),
          n.searchParams.set(`authorize_url`, a.toString()));
      }
      return (h && n.searchParams.set(m, `true`), n.toString());
    }
    if ((g && c(n, e, r, i, o, s, f), h && n.searchParams.set(m, `true`), !p))
      return n.toString();
    let l = new URL(u, a?.trim() || d);
    return (
      l.searchParams.set(`authorize_url`, n.toString()),
      h && l.searchParams.set(m, `true`),
      l.toString()
    );
  } catch {
    return t;
  }
}
function s(e) {
  return e.get(i).data?.version;
}
function c(e, t, n, r, i, a, o) {
  (t && e.searchParams.set(h, t),
    n && e.searchParams.set(f, n),
    r && e.searchParams.set(g, r),
    i && e.searchParams.set(_, i),
    a && (e.searchParams.set(v, a), o && e.searchParams.set(p, a)));
}
var l, u, d, f, p, m, h, g, _, v;
function y() {
  return (y = e(() => {
    ((l = t()),
      a(),
      r(),
      (u = `/codex/desktop-auth`),
      (d = `https://chatgpt.com`),
      (f = `codex_app_version`),
      (p = `codex_origin_stable_id`),
      (m = `codex_streamlined_login`),
      (h = `allowed_workspace_id`),
      (g = `current_workspace_id`),
      (_ = `login_hint`),
      (v = `source_surface_stable_id`));
  }))();
}
export { s as n, y as r, o as t };
//# sourceMappingURL=chatgpt-desktop-auth-url-e57ba8ab3ea6.js.map
