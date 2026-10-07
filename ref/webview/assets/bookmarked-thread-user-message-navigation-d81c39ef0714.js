const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./thread-user-message-navigation-rail-app-f50918979638.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./plan-implementation-request-0cd55f1ae7b1.js",
      "./commit-552664297e69.js",
      "./pull-request-5893d6f403d5.js",
      "./thread-scroll-controller-context-value-de2c61d97741.js",
      "./floating-navigation-rail-layout-a41c74f68690.js",
      "./floating-navigation-rail-layout-17bd6c59412b.css",
      "./thread-user-message-navigation-rail-app-9057905bb670.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  D$ as n,
  GN as r,
  HMt as i,
  KN as a,
  P$ as o,
  Qun as s,
  TE as c,
  WMt as l,
  WN as u,
  _7t as d,
  cE as f,
  cfn as p,
  eln as m,
  f7t as h,
  lE as g,
  m7t as _,
  qN as v,
  sfn as y,
  wE as b,
} from "./app-shared-122c56612a72.js";
import {
  n as x,
  r as S,
} from "./thread-scroll-controller-context-value-de2c61d97741.js";
function C(e) {
  let t = (0, j.c)(12),
    {
      enabled: n,
      getItems: r,
      onBookmarkChange: i,
      onPreviewItem: a,
      onRevealItem: o,
    } = e,
    s = n === void 0 || n,
    { getScrollElement: c, holdViewport: l } = S(),
    u = T(s),
    d;
  if (
    (t[0] !== r || t[1] !== c || t[2] !== l || t[3] !== o
      ? ((d = (e) => {
          if (
            e.defaultPrevented ||
            !e.altKey ||
            e.shiftKey ||
            e.ctrlKey ||
            e.metaKey ||
            (e.key !== `ArrowUp` && e.key !== `ArrowDown`)
          )
            return;
          let t = c(),
            n =
              e.target instanceof Element
                ? e.target.closest(`.thread-scroll-container`)
                : null;
          if (t == null || (n != null && n !== t)) return;
          let i = E(r(), t, e.key === `ArrowUp` ? `previous` : `next`);
          if (i == null) return;
          let a = D(t, i.id);
          if (a != null) {
            (e.preventDefault(), l(), A(t, a));
            return;
          }
          o != null && (e.preventDefault(), l(), O(t, i, o));
        }),
        (t[0] = r),
        (t[1] = c),
        (t[2] = l),
        (t[3] = o),
        (t[4] = d))
      : (d = t[4]),
    w(g(d)),
    !s || !u)
  )
    return null;
  let f;
  t[5] === r ? (f = t[6]) : ((f = r()), (t[5] = r), (t[6] = f));
  let p;
  return (
    t[7] !== i || t[8] !== a || t[9] !== o || t[10] !== f
      ? ((p = (0, N.jsx)(P, {
          items: f,
          onBookmarkChange: i,
          onPreviewItem: a,
          onRevealItem: o,
        })),
        (t[7] = i),
        (t[8] = a),
        (t[9] = o),
        (t[10] = f),
        (t[11] = p))
      : (p = t[11]),
    p
  );
}
function w(e) {
  let t = (0, j.c)(3),
    n,
    r;
  (t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : ((n = () => (
        document.addEventListener(`keydown`, e),
        () => {
          document.removeEventListener(`keydown`, e);
        }
      )),
      (r = [e]),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r)),
    (0, M.useEffect)(n, r));
}
function T(e) {
  let t = (0, j.c)(4),
    [n, r] = (0, M.useState)(!1),
    i,
    a;
  return (
    t[0] !== e || t[1] !== n
      ? ((i = () => {
          if (!e || n) return;
          let t = () => {
              r(!0);
            },
            i = window.requestIdleCallback?.bind(window),
            a = window.cancelIdleCallback?.bind(window);
          if (i && a) {
            let e = i(t, { timeout: 2e3 });
            return () => {
              a(e);
            };
          }
          let o = globalThis.setTimeout(t, 0);
          return () => {
            globalThis.clearTimeout(o);
          };
        }),
        (a = [e, n]),
        (t[0] = e),
        (t[1] = n),
        (t[2] = i),
        (t[3] = a))
      : ((i = t[2]), (a = t[3])),
    (0, M.useEffect)(i, a),
    n
  );
}
function E(e, t, n) {
  let r = new Map();
  for (let e of t.querySelectorAll(`[data-content-search-unit-key]`)) {
    let t = e.dataset.contentSearchUnitKey;
    t != null && !r.has(t) && r.set(t, e);
  }
  let i = e.flatMap((e, t) => {
    let n = r.get(e.id),
      i =
        n?.querySelector(`[data-user-message-bubble]`) ??
        n?.querySelector(R) ??
        n;
    return i == null ? [] : [{ element: i, index: t, item: e }];
  });
  if (i.length === 0) return n === `next` ? (e[0] ?? null) : (e.at(-1) ?? null);
  let a = t.getBoundingClientRect().top;
  if (n === `next`) {
    let t = i.findIndex(
      ({ element: e }) => e.getBoundingClientRect().top > a + F,
    );
    return t === -1
      ? (e[(i.at(-1)?.index ?? -1) + 1] ?? null)
      : (e[(i[t - 1]?.index ?? -1) + 1] ?? null);
  }
  for (let t = i.length - 1; t >= 0; --t) {
    let n = i[t],
      r = n.element.getBoundingClientRect();
    if (Math.abs(r.top - a) <= F) return e[n.index - 1] ?? null;
    if (r.top < a) return n.item;
  }
  return i[0]?.item ?? null;
}
function D(e, t) {
  for (let n of e.querySelectorAll(`[data-content-search-unit-key]`))
    if (n.dataset.contentSearchUnitKey === t) {
      let e = n.querySelector(`[data-user-message-bubble]`);
      if (e != null) return { measureElement: e, scrollElement: n };
      let t = n.querySelector(R);
      return t == null
        ? { measureElement: n, scrollElement: n }
        : { measureElement: t, scrollElement: t };
    }
  return null;
}
async function O(e, t, n) {
  await n(t);
  let r = await k(e, t.id);
  r != null && A(e, r);
}
function k(e, t) {
  let n = performance.now();
  return new Promise((r) => {
    let i = () => {
      let a = e.isConnected ? D(e, t) : null;
      if (a != null || !e.isConnected || performance.now() - n > L) {
        r(a);
        return;
      }
      window.requestAnimationFrame(i);
    };
    i();
  });
}
function A(e, t) {
  (t.scrollElement.scrollIntoView({ behavior: `smooth`, block: `start` }),
    window.setTimeout(() => {
      if (
        !e.isConnected ||
        !t.measureElement.isConnected ||
        !t.scrollElement.isConnected
      )
        return;
      let n = e.getBoundingClientRect().top,
        r = t.measureElement.getBoundingClientRect().top;
      Math.abs(r - n) <= F ||
        t.scrollElement.scrollIntoView({ behavior: `smooth`, block: `start` });
    }, I));
}
var j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    ((j = y()),
      (M = p()),
      b(),
      f(),
      x(),
      (N = m()),
      t(),
      (P = c(
        async () =>
          (
            await s(
              async () => {
                let { AppThreadUserMessageNavigationRail: e } = await import(
                  `./thread-user-message-navigation-rail-app-f50918979638.js`
                );
                return { AppThreadUserMessageNavigationRail: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
              import.meta.url,
            )
          ).AppThreadUserMessageNavigationRail,
        { propagateLoadError: !0 },
      )),
      (F = 24),
      (I = 350),
      (L = 1500),
      (R = `[aria-label="User attachment"], img[alt="User attachment"]`));
  }))();
}
function B(e) {
  let t = (0, H.c)(17),
    i,
    a,
    o;
  t[0] === e
    ? ((i = t[1]), (a = t[2]), (o = t[3]))
    : (({ bookmarkKey: i, getItems: a, ...o } = e),
      (t[0] = e),
      (t[1] = i),
      (t[2] = a),
      (t[3] = o));
  let s = _(n),
    c = l(u),
    f = d(r, c ? i : null),
    p;
  t[4] !== f || t[5] !== a
    ? ((p = () => {
        let e = a();
        if (f.size === 0) return e;
        let t = new Set(f);
        return e.map((e) => {
          let n = V(e.turnKey);
          return t.delete(n) || f.has(e.bookmarkId ?? e.id)
            ? { ...e, isBookmarked: !0 }
            : e;
        });
      }),
      (t[4] = f),
      (t[5] = a),
      (t[6] = p))
    : (p = t[6]);
  let m;
  t[7] !== i || t[8] !== f || t[9] !== a || t[10] !== c || t[11] !== s
    ? ((m =
        c && i != null
          ? (e, t) => {
              v(s, i, e.bookmarkId ?? e.id, t);
              let n = V(e.turnKey);
              !t &&
                f.has(n) &&
                a().find((e) => V(e.turnKey) === n)?.id === e.id &&
                v(s, i, n, !1);
            }
          : void 0),
      (t[7] = i),
      (t[8] = f),
      (t[9] = a),
      (t[10] = c),
      (t[11] = s),
      (t[12] = m))
    : (m = t[12]);
  let h;
  return (
    t[13] !== o || t[14] !== p || t[15] !== m
      ? ((h = (0, U.jsx)(C, { ...o, getItems: p, onBookmarkChange: m })),
        (t[13] = o),
        (t[14] = p),
        (t[15] = m),
        (t[16] = h))
      : (h = t[16]),
    h
  );
}
function V(e) {
  let t = e.indexOf(`:transcript:`);
  return t === -1 ? e : e.slice(0, t);
}
var H, U;
function W() {
  return (W = e(() => {
    ((H = y()), h(), o(), i(), a(), z(), (U = m()));
  }))();
}
export { W as n, B as t };
//# sourceMappingURL=bookmarked-thread-user-message-navigation-d81c39ef0714.js.map
