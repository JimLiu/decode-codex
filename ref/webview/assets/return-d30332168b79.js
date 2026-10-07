import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hdn as t,
  Ldn as n,
  Rdn as r,
  eln as i,
  sfn as a,
  udn as o,
} from "./app-shared-122c56612a72.js";
import { DTt as s, S9 as c, x9 as l } from "./app-initial-69cd8dbddec5.js";
import { n as u, t as d } from "./secure-form-status-d69769843fcd.js";
import { i as f, r as p } from "./shell-c29543a27c93.js";
function m(e) {
  let t = (0, h.c)(16),
    {
      loading: n,
      error: r,
      onRetry: i,
      context: a,
      exitRequested: o,
      onExitReady: s,
      loadingContent: c,
      returnPath: u,
      presentation: f,
      onBack: m,
      documentReturnPath: _,
    } = e;
  if (f != null) {
    let e;
    return (
      t[0] !== r || t[1] !== n || t[2] !== i
        ? ((e = (0, g.jsx)(d, {
            kind: `payment`,
            loading: n,
            error: r,
            onRetry: i,
          })),
          (t[0] = r),
          (t[1] = n),
          (t[2] = i),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  if (n) {
    if (c !== void 0) return c;
    let e;
    return (
      t[4] !== a || t[5] !== o || t[6] !== s
        ? ((e = (0, g.jsx)(l, {
            context: a,
            exitRequested: o,
            onExitReady: s,
          })),
          (t[4] = a),
          (t[5] = o),
          (t[6] = s),
          (t[7] = e))
        : (e = t[7]),
      e
    );
  }
  let v;
  t[8] !== r || t[9] !== i
    ? ((v = (0, g.jsx)(d, {
        kind: `payment`,
        loading: !1,
        error: r,
        onRetry: i,
      })),
      (t[8] = r),
      (t[9] = i),
      (t[10] = v))
    : (v = t[10]);
  let y;
  return (
    t[11] !== _ || t[12] !== m || t[13] !== u || t[14] !== v
      ? ((y = (0, g.jsx)(p, {
          returnPath: u,
          onBack: m,
          documentReturnPath: _,
          children: v,
        })),
        (t[11] = _),
        (t[12] = m),
        (t[13] = u),
        (t[14] = v),
        (t[15] = y))
      : (y = t[15]),
    y
  );
}
var h, g;
function _() {
  return (_ = e(() => {
    ((h = a()), c(), u(), f(), (g = i()));
  }))();
}
function v(e, t, n, r) {
  try {
    window.sessionStorage.setItem(
      `${C}${e}`,
      JSON.stringify({
        accountId: t,
        userId: n,
        returnPath: r,
        createdAt: Date.now(),
      }),
    );
  } catch {}
}
function y(e, t) {
  try {
    let n = `${C}${t}`,
      r = window.sessionStorage.getItem(`${C}${e}`);
    r != null &&
      window.sessionStorage.getItem(n) == null &&
      window.sessionStorage.setItem(n, r);
  } catch {}
}
function b(e, t, n, r, i) {
  let a = x(e);
  try {
    window.sessionStorage.removeItem(`${C}${e}`);
  } catch {}
  return s(
    (a?.accountId === t && a.userId === n ? a.returnPath : null) ??
      r.get(`return_to`),
    i,
  );
}
function x(e) {
  try {
    let t = window.sessionStorage.getItem(`${C}${e}`);
    if (t != null) {
      let e = T.safeParse(JSON.parse(t)),
        n = e.success ? Date.now() - e.data.createdAt : -1;
      if (e.success && n >= 0 && n < w) return e.data;
    }
  } catch {}
  return null;
}
function S(e) {
  window.location.replace(e);
}
var C, w, T;
function E() {
  return (E = e(() => {
    (o(),
      (C = `oai/apps/codexResetCheckout/`),
      (w = 72e5),
      (T = r({
        accountId: t(),
        userId: t(),
        returnPath: t(),
        createdAt: n(),
      })));
  }))();
}
export { S as a, _ as c, v as i, b as n, y as o, E as r, m as s, x as t };
//# sourceMappingURL=return-d30332168b79.js.map
