const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./chatgpt-request-25e54cf68cc6.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  GJt as n,
  Hdn as r,
  KJt as i,
  L7t as a,
  Qun as o,
  R7t as s,
  Rdn as c,
  S0t as l,
  aqt as u,
  cdn as d,
  cft as f,
  f7t as p,
  fqt as m,
  ldn as h,
  oft as g,
  udn as _,
  vYt as v,
} from "./app-shared-122c56612a72.js";
import {
  Jen as y,
  Sg as b,
  _g as x,
  bg as S,
  gen as C,
  gg as w,
  men as T,
  pen as E,
  qen as D,
  sen as O,
  vg as k,
  xg as A,
  yg as j,
} from "./app-initial-69cd8dbddec5.js";
import {
  E as M,
  O as N,
  _ as P,
  g as F,
  h as I,
  l as L,
  m as R,
} from "./state-672cf5c97e16.js";
function z(e, t) {
  e.get(W)?.key !== t ||
    e.get(E, t) ||
    (e.set(U, t, !1),
    e.get(A) !== !0 && m(x, { entries: { [t]: { value: !0 } } }),
    B(e));
}
async function B(e) {
  let t = e.get(W);
  if (
    !e.get(C) ||
    t == null ||
    e.get(E, t.key) ||
    e.get(b)[t.key] !== !0 ||
    e.get(H, t.key)
  )
    return;
  let n = new AbortController(),
    r = e.watch(({ get: e }) => {
      (e(W)?.key !== t.key || e(y) !== t.accountId) && n.abort();
    }),
    i = e.query.snapshot(g);
  e.set(H, t.key, !0);
  try {
    let { Request: e } = await o(
      async () => {
        let { Request: e } = await import(`./chatgpt-request-25e54cf68cc6.js`);
        return { Request: e };
      },
      __vite__mapDeps([0, 1, 2, 3]),
      import.meta.url,
    );
    n.signal.throwIfAborted();
    let r = await e.safePost(`/settings/announcement_viewed`, {
      expectedIdentity: { accountId: t.accountId, userId: t.userId },
      additionalHeaders: {
        "ChatGPT-Account-ID": t.accountId,
        [l]: t.accountId,
      },
      parameters: { query: { announcement_id: w } },
      signal: n.signal,
    });
    n.signal.throwIfAborted();
    let a = V.safeParse(r);
    if (!a.success) return;
    (m(x, { entries: { [t.key]: { value: a.data[w] } } }),
      await i.cancel(),
      i.setData((e) =>
        e == null
          ? e
          : {
              ...e,
              seenAnnouncements: { ...e.seenAnnouncements, [w]: a.data[w] },
            },
      ),
      i.getData() == null && !n.signal.aborted && (await i.invalidate()));
  } catch {
    n.signal.aborted ||
      h.warning(`Failed to sync Space introduction viewed state`);
  } finally {
    (r(), e.set(H, t.key, !1));
  }
}
var V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (p(),
      v(),
      _(),
      k(),
      f(),
      i(),
      d(),
      u(),
      D(),
      M(),
      L(),
      T(),
      O(),
      t(),
      (V = c({ [w]: r() })),
      (H = a(n, (e) => !1)),
      (U = a(n, (e) => !1)),
      (W = s(n, ({ get: e }) => {
        let t = e(j);
        return t != null && t.accountId === e(y) ? t : null;
      })),
      (G = s(n, ({ get: e }) => {
        let t = e(W);
        return (
          e(C) &&
          t != null &&
          !e(E, t.key) &&
          (e(S, t.key) || e(U, t.key) || e(A) === !1)
        );
      })),
      (K = s(n, ({ get: e }) => {
        let t = e(I);
        return t != null &&
          e(A) != null &&
          e(F) === !1 &&
          !e(G) &&
          !e(E, t.key) &&
          e(R, t.key) === `available` &&
          e(N)[t.key] != null &&
          !e(P, t.key)
          ? t.key
          : null;
      })));
  }))();
}
export { U as a, B as c, G as i, z as n, H as o, W as r, K as s, q as t };
//# sourceMappingURL=introduction-state-3cf2f00f0b6d.js.map
