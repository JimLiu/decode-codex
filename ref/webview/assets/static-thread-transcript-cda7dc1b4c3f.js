const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./shared-snapshot-visualization-905d468b2493.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./mcp-sandbox-rpc-19a7a68f39a9.js",
      "./visualization-sandbox-config-6b6f7f81aeb3.js",
      "./visualization-theme-5e6eb0bf8790.js",
      "./visualization-sandbox-runtime-30e5d8c64c31.js",
      "./shared-snapshot-asset-reference-33214426cc96.js",
      "./shared-snapshot-asset-scope-6d63456cc326.js",
      "./mermaid-diagram-85defe712e29.js",
      "./chatgpt-mermaid-preview-actions-1f054fe15f9c.js",
      "./preview-1d44bfe36f6d.js",
      "./image-2e0d9ab34797.js",
      "./chunk-ZW26E7AF-c8fea83f7f61.js",
      "./chart-colors-7214911051c2.js",
      "./dist-d6f7cb968c22.js",
      "./file-diff-presentation-2ddc445fb2fd.js",
      "./file-diff-presentation-eaabd748f5f2.js",
      "./codex-diff-css-4ba7916df144.js",
      "./register-pierre-themes-c8b5f9a9419a.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Z as n,
  $un as r,
  AQt as i,
  Cst as a,
  GC as o,
  H2 as s,
  Hcn as c,
  J1 as l,
  Jmt as u,
  LE as d,
  Lh as f,
  Mc as p,
  Nin as m,
  Oin as h,
  Oun as g,
  QZ as _,
  Qun as v,
  RE as y,
  Rin as b,
  S0 as x,
  Sst as S,
  TE as C,
  U2 as ee,
  UC as te,
  Ucn as ne,
  Umt as re,
  Wmt as ie,
  Xmt as w,
  Ymt as ae,
  b7t as oe,
  cfn as se,
  eln as ce,
  f7t as le,
  gYt as ue,
  h6t as T,
  if as de,
  jc as fe,
  kun as pe,
  m7t as E,
  mYt as me,
  rQ as D,
  rf as he,
  sfn as O,
  tQ as ge,
  wE as _e,
  y0 as ve,
} from "./app-shared-122c56612a72.js";
import {
  $ht as ye,
  Bln as be,
  Ga as xe,
  Gbt as Se,
  Gi as Ce,
  Hr as we,
  Iln as k,
  Js as Te,
  Kf as Ee,
  Ki as De,
  Lln as Oe,
  Ma as ke,
  Mln as Ae,
  Mr as A,
  Na as je,
  Nr as Me,
  Vi as Ne,
  Vr as Pe,
  Wa as Fe,
  Wbt as j,
  XOn as Ie,
  Ys as Le,
  __ as Re,
  aa as ze,
  ea as Be,
  egt as Ve,
  fa as M,
  g_ as He,
  ia as Ue,
  oo as We,
  pa as N,
  qf as Ge,
  so as Ke,
  ta as qe,
  xl as Je,
  yl as P,
  zi as Ye,
  zln as Xe,
} from "./app-initial-69cd8dbddec5.js";
import { Rh as Ze, zh as Qe } from "./app-primary-1a9a7a89414a.js";
import {
  n as $e,
  t as et,
} from "./collapsible-user-message-content-aa312a76b878.js";
import { n as tt, t as nt } from "./user-message-markdown-12a9ab000df6.js";
import { n as rt, t as it } from "./conversation-gap-7d242efd6074.js";
import { n as at, t as ot } from "./timeline-activity-body-b27b39133634.js";
import { r as st, t as ct } from "./collapsed-turn-disclosure-e110a4c153fe.js";
import {
  i as lt,
  n as ut,
  r as dt,
  t as ft,
} from "./generated-image-tile-841756bc5c21.js";
import {
  a as pt,
  i as mt,
  r as F,
  t as I,
} from "./shared-snapshot-asset-reference-33214426cc96.js";
import {
  i as ht,
  n as gt,
  r as _t,
  t as L,
} from "./shared-snapshot-asset-scope-6d63456cc326.js";
import { a as vt, t as yt } from "./shared-codex-snapshot-de55c7fcb357.js";
var bt;
function xt() {
  return (xt = e(() => {
    bt = class {
      #e = new Map();
      #t = new Map();
      #n = new Map();
      #r = new WeakSet();
      getAssetId(e) {
        return this.#t.get(e);
      }
      recover({
        assetId: e,
        assetUrl: t,
        image: n,
        loadAsset: r,
        setSource: i,
      }) {
        if (this.#r.has(n)) {
          let e = this.#e.get(t);
          return (
            e != null &&
              (URL.revokeObjectURL(e), this.#e.delete(t), this.#t.delete(e)),
            !1
          );
        }
        (n.classList.add(`invisible`), this.#r.add(n));
        let a = this.#e.get(t);
        if (a != null) return (i(a), !0);
        let o = this.#n.get(t);
        if (o == null) {
          let n = new AbortController();
          ((o = {
            controller: n,
            source: (async () => {
              try {
                let i = await r(e, n.signal);
                n.signal.throwIfAborted();
                let a = URL.createObjectURL(i);
                return (this.#e.set(t, a), this.#t.set(a, e), a);
              } finally {
                this.#n.get(t)?.controller === n && this.#n.delete(t);
              }
            })(),
          }),
            this.#n.set(t, o));
        }
        let { controller: s } = o;
        return (
          o.source
            .then((e) => {
              n.isConnected && i(e);
            })
            .catch(() => {
              n.isConnected &&
                !s.signal.aborted &&
                n.dispatchEvent(new Event(`error`));
            }),
          !0
        );
      }
      dispose() {
        for (let { controller: e } of this.#n.values()) e.abort();
        for (let e of this.#e.values()) URL.revokeObjectURL(e);
        (this.#n.clear(), this.#e.clear(), this.#t.clear());
      }
    };
  }))();
}
function St(e) {
  let t = (0, H.c)(26),
    {
      assets: n,
      children: r,
      shareId: i,
      previewAssetSources: a,
      loadAsset: o,
    } = e,
    s = (0, U.useContext)(me),
    c;
  t[0] !== s || t[1] !== i
    ? ((c =
        i != null &&
        s?.getQueryData([`shared-codex-snapshot`, i])?.isAuthenticated === !0),
      (t[0] = s),
      (t[1] = i),
      (t[2] = c))
    : (c = t[2]);
  let l = c,
    u;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = new WeakSet()), (t[3] = u))
    : (u = t[3]);
  let d = (0, U.useRef)(u),
    [f] = (0, U.useState)(Ct),
    p,
    m;
  (t[4] === f
    ? ((p = t[5]), (m = t[6]))
    : ((p = () => () => f.dispose()),
      (m = [f]),
      (t[4] = f),
      (t[5] = p),
      (t[6] = m)),
    (0, U.useEffect)(p, m));
  let h = n ?? null,
    g = i ?? null,
    _ = o != null,
    v;
  t[7] === a
    ? (v = t[8])
    : ((v = a == null ? void 0 : Object.fromEntries(a)),
      (t[7] = a),
      (t[8] = v));
  let y;
  t[9] !== h || t[10] !== g || t[11] !== _ || t[12] !== v
    ? ((y = {
        assets: h,
        shareId: g,
        usesAssetLoader: _,
        previewAssetSources: v,
      }),
      (t[9] = h),
      (t[10] = g),
      (t[11] = _),
      (t[12] = v),
      (t[13] = y))
    : (y = t[13]);
  let b;
  t[14] !== f || t[15] !== l || t[16] !== o || t[17] !== i
    ? ((b = (e) => {
        if (
          !(e.target instanceof HTMLImageElement) ||
          (!l && o == null && pt() == null) ||
          i == null
        )
          return;
        let t = e.target,
          n = new URL(t.src),
          r = new URL(F({ assetId: ``, shareId: i }), window.location.href),
          a = o == null ? K.get(t.src) : f.getAssetId(t.src);
        if (
          (n.origin === r.origin &&
            n.pathname.startsWith(r.pathname) &&
            (a = n.pathname.slice(r.pathname.length)),
          a == null || a.length === 0)
        )
          return;
        let s = new URL(F({ assetId: a, shareId: i }), window.location.href)
          .href;
        if (o != null) {
          f.recover({
            assetId: a,
            assetUrl: s,
            image: t,
            loadAsset: o,
            setSource: (e) => B(t, e),
          }) && e.stopPropagation();
          return;
        }
        if (d.current.has(t)) {
          G.delete(s);
          return;
        }
        (e.stopPropagation(), t.classList.add(`invisible`));
        let c = G.get(s);
        if (n.origin === r.origin && c != null) {
          B(t, c);
          return;
        }
        (d.current.add(t),
          _t(F({ assetId: a, shareId: i }), { headers: { Range: `bytes=0-0` } })
            .then(async (e) => {
              if (!e.ok) throw Error(`Shared thread image is unavailable`);
              (await e.body?.cancel(),
                G.set(s, e.url),
                K.set(e.url, a),
                B(t, e.url));
            })
            .catch(() => {
              (G.delete(s), t.dispatchEvent(new Event(`error`)));
            }));
      }),
      (t[14] = f),
      (t[15] = l),
      (t[16] = o),
      (t[17] = i),
      (t[18] = b))
    : (b = t[18]);
  let x;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (e) => {
        e.target instanceof HTMLImageElement &&
          (e.target.classList.remove(`invisible`), d.current.delete(e.target));
      }),
      (t[19] = x))
    : (x = t[19]);
  let S;
  t[20] !== r || t[21] !== b
    ? ((S = (0, W.jsx)(`span`, {
        className: `contents`,
        onErrorCapture: b,
        onLoadCapture: x,
        children: r,
      })),
      (t[20] = r),
      (t[21] = b),
      (t[22] = S))
    : (S = t[22]);
  let C;
  return (
    t[23] !== S || t[24] !== y
      ? ((C = (0, W.jsx)(oe, { scope: L, value: y, children: S })),
        (t[23] = S),
        (t[24] = y),
        (t[25] = C))
      : (C = t[25]),
    C
  );
}
function Ct() {
  return new bt();
}
function R(e) {
  let t = (0, H.c)(14),
    { images: n } = e,
    { shareId: r, previewAssetSources: i } = E(L).value,
    a,
    o;
  if (t[0] !== n || t[1] !== i || t[2] !== r) {
    ((o = []), (a = new Map()));
    for (let [e, t] of n.entries())
      V(t.src, r, i) != null &&
        (a.set(e, o.length), o.push({ alt: t.alt, src: t.src }));
    ((t[0] = n), (t[1] = i), (t[2] = r), (t[3] = a), (t[4] = o));
  } else ((a = t[3]), (o = t[4]));
  let s;
  if (t[5] !== n || t[6] !== a || t[7] !== o) {
    let e;
    (t[9] !== a || t[10] !== o
      ? ((e = (e, t) => {
          let { alt: n, src: r } = e;
          return (0, W.jsx)(
            Tt,
            {
              alt: n,
              filename: n,
              previewIndex: a.get(t),
              previewItems: o,
              src: r,
            },
            `${r}:${t}`,
          );
        }),
        (t[9] = a),
        (t[10] = o),
        (t[11] = e))
      : (e = t[11]),
      (s = n.map(e)),
      (t[5] = n),
      (t[6] = a),
      (t[7] = o),
      (t[8] = s));
  } else s = t[8];
  let c;
  return (
    t[12] === s
      ? (c = t[13])
      : ((c = (0, W.jsx)(W.Fragment, { children: s })),
        (t[12] = s),
        (t[13] = c)),
    c
  );
}
function wt(e) {
  let t = (0, H.c)(31),
    { images: n } = e,
    { shareId: r, previewAssetSources: i, usesAssetLoader: a } = E(L).value,
    [o, s] = (0, U.useState)(null),
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = new Set()), (t[0] = c))
    : (c = t[0]);
  let [l, u] = (0, U.useState)(c),
    d,
    f,
    p,
    m;
  if (
    t[1] !== l ||
    t[2] !== n ||
    t[3] !== i ||
    t[4] !== o ||
    t[5] !== r ||
    t[6] !== a
  ) {
    let e;
    (t[11] !== i || t[12] !== r
      ? ((e = (e) => {
          let { alt: t, src: n } = e,
            a = V(n, r, i);
          return a == null ? [] : [{ alt: t, src: a }];
        }),
        (t[11] = i),
        (t[12] = r),
        (t[13] = e))
      : (e = t[13]),
      (f = n.flatMap(e)),
      (d = o == null ? null : (f[o] ?? null)),
      (p = d?.src ?? ``),
      a || (p = G.get(p) ?? p));
    let c;
    (t[14] === l
      ? (c = t[15])
      : ((c = (e, t) => {
          let { alt: n, src: r } = e;
          return (0, W.jsx)(
            `span`,
            {
              className: `contents`,
              onErrorCapture: () => {
                u((e) => new Set(e).add(r));
              },
              children: l.has(r)
                ? (0, W.jsx)(z, {
                    onRetry: () => {
                      u((e) => {
                        let t = new Set(e);
                        return (t.delete(r), t);
                      });
                    },
                  })
                : (0, W.jsx)(ft, {
                    className: `w-full max-w-[400px]`,
                    "aria-label": n,
                    "aria-haspopup": `dialog`,
                    onClick: () => s(t),
                    children: (0, W.jsx)(lt, {
                      className: `block h-auto w-full object-contain image-transparency-backdrop`,
                      src: r,
                      alt: n,
                      loading: `lazy`,
                    }),
                  }),
            },
            `${r}:${t}`,
          );
        }),
        (t[14] = l),
        (t[15] = c)),
      (m = f.map(c)),
      (t[1] = l),
      (t[2] = n),
      (t[3] = i),
      (t[4] = o),
      (t[5] = r),
      (t[6] = a),
      (t[7] = d),
      (t[8] = f),
      (t[9] = p),
      (t[10] = m));
  } else ((d = t[7]), (f = t[8]), (p = t[9]), (m = t[10]));
  let h = d?.alt ?? ``,
    g = d != null,
    _;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (e) => {
        e || s(null);
      }),
      (t[16] = _))
    : (_ = t[16]);
  let v;
  t[17] === o
    ? (v = t[18])
    : ((v = o != null && o > 0 ? () => s(o - 1) : void 0),
      (t[17] = o),
      (t[18] = v));
  let y;
  t[19] !== o || t[20] !== f
    ? ((y = o != null && o + 1 < f.length ? () => s(o + 1) : void 0),
      (t[19] = o),
      (t[20] = f),
      (t[21] = y))
    : (y = t[21]);
  let b;
  t[22] !== p || t[23] !== h || t[24] !== g || t[25] !== v || t[26] !== y
    ? ((b = (0, W.jsx)(ke, {
        src: p,
        alt: h,
        open: g,
        onOpenChange: _,
        onPreviousImage: v,
        onNextImage: y,
      })),
      (t[22] = p),
      (t[23] = h),
      (t[24] = g),
      (t[25] = v),
      (t[26] = y),
      (t[27] = b))
    : (b = t[27]);
  let x;
  return (
    t[28] !== m || t[29] !== b
      ? ((x = (0, W.jsxs)(W.Fragment, { children: [m, b] })),
        (t[28] = m),
        (t[29] = b),
        (t[30] = x))
      : (x = t[30]),
    x
  );
}
function Tt(e) {
  let t = (0, H.c)(20),
    { shareId: n, previewAssetSources: r, usesAssetLoader: i } = E(L).value,
    [a, o] = (0, U.useState)(!1),
    s;
  t[0] !== r || t[1] !== e.previewItems || t[2] !== n
    ? ((s = () =>
        e.previewItems?.flatMap((e) => {
          let t = V(e.src, n, r);
          return t == null ? [] : [{ ...e, src: t }];
        })),
      (t[0] = r),
      (t[1] = e.previewItems),
      (t[2] = n),
      (t[3] = s))
    : (s = t[3]);
  let [c, l] = (0, U.useState)(s),
    u;
  t[4] !== r || t[5] !== e.src || t[6] !== n
    ? ((u = V(e.src, n, r)), (t[4] = r), (t[5] = e.src), (t[6] = n), (t[7] = u))
    : (u = t[7]);
  let d = u;
  if (d == null) {
    let n;
    return (
      t[8] === e.alt
        ? (n = t[9])
        : ((n = (0, W.jsx)(M, { alt: e.alt, src: yt })),
          (t[8] = e.alt),
          (t[9] = n)),
      n
    );
  }
  if (a) {
    let e;
    return (
      t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, W.jsx)(z, { onRetry: () => o(!1) })), (t[10] = e))
        : (e = t[10]),
      e
    );
  }
  let f;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = () => o(!0)), (t[11] = f))
    : (f = t[11]);
  let p;
  t[12] !== e || t[13] !== i
    ? ((p = () => {
        (l((e) =>
          e?.map((e) => ({ ...e, src: i ? e.src : (G.get(e.src) ?? e.src) })),
        ),
          e.onPreviewOpen?.());
      }),
      (t[12] = e),
      (t[13] = i),
      (t[14] = p))
    : (p = t[14]);
  let m;
  return (
    t[15] !== c || t[16] !== e || t[17] !== d || t[18] !== p
      ? ((m = (0, W.jsx)(`span`, {
          className: `contents`,
          onErrorCapture: f,
          children: (0, W.jsx)(A, {
            ...e,
            imageLoading: `lazy`,
            onPreviewOpen: p,
            previewItems: c,
            src: d,
          }),
        })),
        (t[15] = c),
        (t[16] = e),
        (t[17] = d),
        (t[18] = p),
        (t[19] = m))
      : (m = t[19]),
    m
  );
}
function Et(e) {
  let t = (0, H.c)(16),
    { assets: n, shareId: r, previewAssetSources: i } = E(L).value,
    [a, o] = (0, U.useState)(!1),
    s;
  t[0] !== i || t[1] !== e.src || t[2] !== r
    ? ((s = e.src == null ? null : V(e.src, r, i)),
      (t[0] = i),
      (t[1] = e.src),
      (t[2] = r),
      (t[3] = s))
    : (s = t[3]);
  let c = s,
    l = e.src == null ? null : I(e.src),
    u = l == null ? void 0 : n?.[l];
  if (c == null) {
    let n;
    return (
      t[4] === e
        ? (n = t[5])
        : ((n = (0, W.jsx)(M, { ...e, src: yt })), (t[4] = e), (t[5] = n)),
      n
    );
  }
  if (e.src != null && i?.[e.src] != null) {
    let n = e.alt ?? ``,
      r;
    return (
      t[6] !== c || t[7] !== n
        ? ((r = (0, W.jsx)(A, {
            alt: n,
            src: c,
            previewEnabled: !1,
            imageLoading: `lazy`,
          })),
          (t[6] = c),
          (t[7] = n),
          (t[8] = r))
        : (r = t[8]),
      r
    );
  }
  if (a) {
    let e;
    return (
      t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, W.jsx)(z, { onRetry: () => o(!1) })), (t[9] = e))
        : (e = t[9]),
      e
    );
  }
  let d;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = () => o(!0)), (t[10] = d))
    : (d = t[10]);
  let f = u?.height,
    p = u?.width,
    m;
  return (
    t[11] !== e || t[12] !== c || t[13] !== f || t[14] !== p
      ? ((m = (0, W.jsx)(`span`, {
          className: `contents`,
          onErrorCapture: d,
          children: (0, W.jsx)(M, { ...e, height: f, src: c, width: p }),
        })),
        (t[11] = e),
        (t[12] = c),
        (t[13] = f),
        (t[14] = p),
        (t[15] = m))
      : (m = t[15]),
    m
  );
}
function z(e) {
  let t = (0, H.c)(3),
    { onRetry: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, W.jsx)(m, {
        id: `codex.sharedSnapshot.imageRetry`,
        defaultMessage: `Retry image`,
        description: `Button shown when a shared thread image fails to load`,
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  return (
    t[1] === n
      ? (i = t[2])
      : ((i = (0, W.jsx)(`span`, {
          className: `flex size-20 shrink-0 items-center justify-center rounded-lg border border-default bg-surface-secondary/92 px-2 text-center text-size-chat-sm text-secondary`,
          children: (0, W.jsx)(`button`, {
            type: `button`,
            onClick: n,
            children: r,
          }),
        })),
        (t[1] = n),
        (t[2] = i)),
    i
  );
}
function B(e, t) {
  ((e.src = t),
    e
      .closest(`[role="dialog"]`)
      ?.querySelector(`a[download]`)
      ?.setAttribute(`href`, t));
}
function V(e, t, n) {
  let r = n?.[e];
  if (r != null) return r;
  if (t == null) return null;
  let i = I(e);
  return i == null
    ? null
    : new URL(F({ assetId: i, shareId: t }), window.location.href).href;
}
var H, U, W, G, K;
function q() {
  return (q = e(() => {
    ((H = O()),
      dt(),
      ue(),
      le(),
      (U = se()),
      h(),
      ht(),
      Me(),
      ut(),
      je(),
      N(),
      Ie(),
      xt(),
      vt(),
      mt(),
      gt(),
      (W = ce()),
      (G = new Map()),
      (K = new Map()));
  }))();
}
function Dt(e) {
  let t = (0, X.c)(13),
    {
      idPrefix: n,
      initialMessageId: r,
      initialMessageRef: i,
      shareId: a,
      snapshot: o,
      previewAssetSources: s,
      loadAsset: c,
    } = e,
    l = n === void 0 ? `` : n,
    u;
  t[0] === r
    ? (u = t[1])
    : ((u = r === void 0 ? window.location.hash.slice(1) : r),
      (t[0] = r),
      (t[1] = u));
  let d = u,
    f;
  t[2] !== l || t[3] !== d || t[4] !== i || t[5] !== o
    ? ((f = (0, $.jsx)(Ot, {
        idPrefix: l,
        initialMessageId: d,
        initialMessageRef: i,
        snapshot: o,
      })),
      (t[2] = l),
      (t[3] = d),
      (t[4] = i),
      (t[5] = o),
      (t[6] = f))
    : (f = t[6]);
  let p;
  return (
    t[7] !== c || t[8] !== s || t[9] !== a || t[10] !== o.assets || t[11] !== f
      ? ((p = (0, $.jsx)(He, {
          children: (0, $.jsx)(St, {
            assets: o.assets,
            shareId: a,
            previewAssetSources: s,
            loadAsset: c,
            children: f,
          }),
        })),
        (t[7] = c),
        (t[8] = s),
        (t[9] = a),
        (t[10] = o.assets),
        (t[11] = f),
        (t[12] = p))
      : (p = t[12]),
    p
  );
}
function Ot(e) {
  let t = (0, X.c)(18),
    { idPrefix: n, initialMessageId: r, initialMessageRef: i, snapshot: a } = e,
    o = b(),
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = new Map()), (t[0] = s))
    : (s = t[0]);
  let c = (0, Q.useRef)(s),
    l;
  t[1] === o
    ? (l = t[2])
    : ((l = o.formatMessage({
        id: `codex.localConversation.userImageAttachment`,
        defaultMessage: `User attachment`,
        description: `Alt text for user image attachment in local conversation`,
      })),
      (t[1] = o),
      (t[2] = l));
  let u = l,
    d;
  t[3] === a.turns
    ? (d = t[4])
    : ((d = (0, Z.default)(a.turns, It)), (t[3] = a.turns), (t[4] = d));
  let f = d,
    p,
    m,
    h;
  if (
    t[5] !== n ||
    t[6] !== r ||
    t[7] !== i ||
    t[8] !== f ||
    t[9] !== a ||
    t[10] !== u
  ) {
    let e = Rt(a);
    ((p = !0),
      (m = `relative mx-auto flex w-full max-w-3xl flex-1 shrink-0 flex-col gap-4 px-toolbar pt-4 pb-8 text-default`),
      (h = a.turns.map((t, a) => {
        let o = e[a],
          s = t.items.flatMap(Ft),
          l = t.items.flatMap(Pt),
          d = t.items.flatMap(Mt),
          p = o.findIndex(jt),
          m = a === f ? (0, Z.default)(o, kt) : -1;
        return (0, $.jsxs)(
          `section`,
          {
            "data-turn-key": `turn-${a}`,
            className: `flex flex-col gap-4`,
            children: [
              o.map((e, a) =>
                (0, $.jsxs)(
                  Q.Fragment,
                  {
                    children: [
                      a === p && s.length > 0
                        ? (0, $.jsx)(Wt, { images: s })
                        : null,
                      e.type === `work`
                        ? (0, $.jsx)(zt, {
                            durationMs: t.durationMs,
                            idPrefix: n,
                            imagePreviewsRef: c,
                            initialMessageId: r,
                            initialMessageRef: (
                              r.length > 0
                                ? e.items.some(
                                    (e) => e.type === `message` && r === e.id,
                                  )
                                : a === m
                            )
                              ? i
                              : void 0,
                            items: e.items,
                            userImageAlt: u,
                          })
                        : (0, $.jsx)(J, {
                            id: `${n}${e.id}`,
                            imagePreviewsRef: c,
                            initialMessageRef: (
                              r.length > 0 ? r === e.id : a === m
                            )
                              ? i
                              : void 0,
                            isInitialUserMessage: a === m,
                            message: e.message,
                            userImageAlt: u,
                          }),
                    ],
                  },
                  a,
                ),
              ),
              p === -1 && s.length > 0 ? (0, $.jsx)(Wt, { images: s }) : null,
              l.length > 0 ? (0, $.jsx)(Ut, { images: l }) : null,
              d.length > 0 ? (0, $.jsx)(Gt, { diffs: d }) : null,
            ],
          },
          a,
        );
      })),
      (t[5] = n),
      (t[6] = r),
      (t[7] = i),
      (t[8] = f),
      (t[9] = a),
      (t[10] = u),
      (t[11] = p),
      (t[12] = m),
      (t[13] = h));
  } else ((p = t[11]), (m = t[12]), (h = t[13]));
  let g;
  return (
    t[14] !== p || t[15] !== m || t[16] !== h
      ? ((g = (0, $.jsx)(`main`, {
          "data-thread-user-message-navigation-content": p,
          className: m,
          children: h,
        })),
        (t[14] = p),
        (t[15] = m),
        (t[16] = h),
        (t[17] = g))
      : (g = t[17]),
    g
  );
}
function kt(e) {
  return e.type === `message` ? e.message.role === `user` : e.items.some(At);
}
function At(e) {
  return e.type === `message` && e.message.role === `user`;
}
function jt(e) {
  return e.type === `message` && e.message.role === `assistant`;
}
function Mt(e) {
  return e.type === `fileChange` ? e.changes.map(Nt) : [];
}
function Nt(e) {
  let { path: t, diff: n } = e;
  return { fileName: t, text: n };
}
function Pt(e) {
  return e.type === `imageGeneration` ? [e.result] : [];
}
function Ft(e) {
  return e.type === `imageView` ? [e.url] : [];
}
function It(e) {
  return e.items.some(Lt);
}
function Lt(e) {
  return e.type === `userMessage`;
}
function Rt(e) {
  let t = 0;
  return e.turns.map((e, n) => {
    let r = [];
    for (let [i, a] of e.items.entries()) {
      if (
        a.type === `reasoning` ||
        (a.type === `agentMessage` && a.phase === `commentary`)
      ) {
        let e =
            a.type === `reasoning`
              ? { type: `reasoning`, id: `item-${n}-${i}`, text: a.summary }
              : { type: `commentary`, id: `item-${n}-${i}`, text: a.text },
          t = r.at(-1);
        t?.type === `work`
          ? t.items.push(e)
          : r.push({ type: `work`, items: [e] });
        continue;
      }
      if (a.type === `agentMessage`) {
        ((t += 1),
          r.push({
            type: `message`,
            id: `message-${t}`,
            message: { role: `assistant`, text: a.text, images: [] },
          }));
        continue;
      }
      a.type === `userMessage` &&
        ((t += 1),
        r.push({
          type: `message`,
          id: `message-${t}`,
          message: {
            role: `user`,
            text: a.content.flatMap((e) => (e.type === `text` ? [e.text] : []))
              .join(`
`),
            images: a.content.flatMap((e) =>
              e.type === `image` ? [e.url] : [],
            ),
          },
        }));
    }
    let i = r.findIndex((e) => e.type === `work`),
      a = r.reduce((e, t, n) => (t.type === `work` ? n : e), -1);
    return (
      a > i &&
        r.splice(i, a - i + 1, {
          type: `work`,
          items: r
            .slice(i, a + 1)
            .flatMap((e) =>
              e.type === `work`
                ? e.items
                : [{ type: `message`, id: e.id, message: e.message }],
            ),
        }),
      r
    );
  });
}
function zt(e) {
  let t = (0, X.c)(24),
    {
      durationMs: n,
      idPrefix: r,
      imagePreviewsRef: i,
      initialMessageId: a,
      initialMessageRef: o,
      items: s,
      userImageAlt: c,
    } = e,
    l;
  t[0] !== a || t[1] !== s
    ? ((l = () =>
        !s.some(
          (e) =>
            e.type === `message` &&
            e.message.role === `assistant` &&
            a === e.id,
        )),
      (t[0] = a),
      (t[1] = s),
      (t[2] = l))
    : (l = t[2]);
  let [u, d] = (0, Q.useState)(l),
    f;
  t[3] !== u || t[4] !== s
    ? ((f = u ? s.filter(Vt) : s), (t[3] = u), (t[4] = s), (t[5] = f))
    : (f = t[5]);
  let p = f,
    m = s[(0, Z.default)(s, Bt)],
    h = n ?? null,
    g;
  t[6] === u ? (g = t[7]) : ((g = () => d(!u)), (t[6] = u), (t[7] = g));
  let _;
  t[8] !== u || t[9] !== s.length || t[10] !== h || t[11] !== g
    ? ((_ = (0, $.jsx)(ct, {
        collapsedMessageCount: s.length,
        workedDurationMs: h,
        workedForItem: null,
        isCollapsed: u,
        onToggle: g,
      })),
      (t[8] = u),
      (t[9] = s.length),
      (t[10] = h),
      (t[11] = g),
      (t[12] = _))
    : (_ = t[12]);
  let v;
  t[13] !== r ||
  t[14] !== i ||
  t[15] !== a ||
  t[16] !== o ||
  t[17] !== m ||
  t[18] !== c ||
  t[19] !== p
    ? ((v =
        p.length > 0
          ? (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(it, {}),
                (0, $.jsx)(`div`, {
                  className: `flex flex-col gap-[var(--conversation-item-gap,16px)]`,
                  children: p.map((e, t) =>
                    e.type === `message`
                      ? (0, $.jsx)(
                          J,
                          {
                            id: `${r}${e.id}`,
                            imagePreviewsRef: i,
                            initialMessageRef: (
                              a.length > 0 ? a === e.id : e === m
                            )
                              ? o
                              : void 0,
                            isInitialUserMessage:
                              e === m && o != null && a.length === 0,
                            message: e.message,
                            userImageAlt: c,
                          },
                          t,
                        )
                      : (0, $.jsx)(
                          Ee,
                          {
                            className:
                              e.type === `reasoning`
                                ? `text-secondary`
                                : void 0,
                            children: (0, $.jsx)(Y, {
                              id: `${r}${e.id}`,
                              imagePreviewsRef: i,
                              message: {
                                role: `assistant`,
                                text: e.text,
                                images: [],
                              },
                            }),
                          },
                          t,
                        ),
                  ),
                }),
              ],
            })
          : null),
      (t[13] = r),
      (t[14] = i),
      (t[15] = a),
      (t[16] = o),
      (t[17] = m),
      (t[18] = c),
      (t[19] = p),
      (t[20] = v))
    : (v = t[20]);
  let y;
  return (
    t[21] !== _ || t[22] !== v
      ? ((y = (0, $.jsxs)(`div`, { children: [_, v] })),
        (t[21] = _),
        (t[22] = v),
        (t[23] = y))
      : (y = t[23]),
    y
  );
}
function Bt(e) {
  return e.type === `message` && e.message.role === `user`;
}
function Vt(e) {
  return e.type === `message` && e.message.role === `user`;
}
function J(e) {
  let t = (0, X.c)(27),
    {
      id: n,
      imagePreviewsRef: r,
      initialMessageRef: i,
      isInitialUserMessage: a,
      message: o,
      userImageAlt: l,
    } = e,
    u = o.role === `user` ? n : void 0,
    d = o.role === `user` ? `items-end justify-end gap-2` : `gap-1`,
    f = a && `scroll-mt-4`,
    p;
  t[0] !== d || t[1] !== f
    ? ((p = c(`flex w-full min-w-0 flex-col`, d, f)),
      (t[0] = d),
      (t[1] = f),
      (t[2] = p))
    : (p = t[2]);
  let h;
  t[3] !== o.images || t[4] !== l
    ? ((h =
        o.images.length > 0
          ? (0, $.jsx)(Ht, { alt: l, images: o.images })
          : null),
      (t[3] = o.images),
      (t[4] = l),
      (t[5] = h))
    : (h = t[5]);
  let g;
  t[6] !== o.role || t[7] !== o.text
    ? ((g =
        o.role === `user` && T(o.text) != null
          ? (0, $.jsxs)(`div`, {
              className: `flex items-center gap-1 px-1 py-0.5 text-size-chat-sm text-codex-description`,
              children: [
                (0, $.jsx)(s, { className: `icon-2xs` }),
                (0, $.jsx)(m, {
                  id: `localConversation.codexDelegationUserMessage.app`,
                  defaultMessage: `Sent by {appName} from another task`,
                  description: `Label shown above a user-message-style prompt delegated from another task; {appName} is the product name, either ChatGPT or Codex`,
                  values: { appName: `ChatGPT` },
                }),
              ],
            })
          : null),
      (t[6] = o.role),
      (t[7] = o.text),
      (t[8] = g))
    : (g = t[8]);
  let _ = o.role === `user` || void 0,
    v =
      o.role === `user`
        ? `bg-text/5 max-w-[77%] min-w-0 overflow-hidden break-words rounded-2xl px-3 py-2 [&_.contain-inline-size]:[contain:initial]`
        : `group flex min-w-0 flex-col`,
    y;
  t[9] === v ? (y = t[10]) : ((y = c(v)), (t[9] = v), (t[10] = y));
  let b;
  t[11] !== n || t[12] !== r || t[13] !== o
    ? ((b =
        o.role === `user`
          ? (0, $.jsx)(et, {
              text: o.text,
              children: (0, $.jsx)(Y, {
                id: n,
                imagePreviewsRef: r,
                message: o,
              }),
            })
          : (0, $.jsx)(Y, { id: n, imagePreviewsRef: r, message: o })),
      (t[11] = n),
      (t[12] = r),
      (t[13] = o),
      (t[14] = b))
    : (b = t[14]);
  let x;
  t[15] !== b || t[16] !== _ || t[17] !== y
    ? ((x = (0, $.jsx)(`div`, {
        "data-user-message-bubble": _,
        className: y,
        children: b,
      })),
      (t[15] = b),
      (t[16] = _),
      (t[17] = y),
      (t[18] = x))
    : (x = t[18]);
  let S;
  return (
    t[19] !== n ||
    t[20] !== i ||
    t[21] !== u ||
    t[22] !== x ||
    t[23] !== p ||
    t[24] !== h ||
    t[25] !== g
      ? ((S = (0, $.jsxs)(`article`, {
          id: n,
          ref: i,
          "data-content-search-unit-key": u,
          className: p,
          tabIndex: -1,
          children: [h, g, x],
        })),
        (t[19] = n),
        (t[20] = i),
        (t[21] = u),
        (t[22] = x),
        (t[23] = p),
        (t[24] = h),
        (t[25] = g),
        (t[26] = S))
      : (S = t[26]),
    S
  );
}
function Y(e) {
  let t = (0, X.c)(14),
    { id: n, imagePreviewsRef: r, message: i } = e,
    a;
  t[0] === r
    ? (a = t[1])
    : ((a = {
        a: an,
        code: sn,
        img: (e) => (0, $.jsx)(Et, { ...e, imagePreviewsRef: r }),
        pre: Q.Fragment,
      }),
      (t[0] = r),
      (t[1] = a));
  let o;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = { ...Pe(), [ve]: un }), (t[2] = o))
    : (o = t[2]);
  let s;
  t[3] !== i.role || t[4] !== i.text
    ? ((s = i.role === `user` ? g(T(i.text)?.input ?? i.text) : i.text),
      (t[3] = i.role),
      (t[4] = i.text),
      (t[5] = s))
    : (s = t[5]);
  let c = i.role === `user` ? nt : void 0,
    l = i.role === `assistant`,
    u;
  t[6] !== s || t[7] !== c || t[8] !== l
    ? ((u = ie(s, c, l)), (t[6] = s), (t[7] = c), (t[8] = l), (t[9] = u))
    : (u = t[9]);
  let d;
  return (
    t[10] !== n || t[11] !== a || t[12] !== u
      ? ((d = (0, $.jsx)(Be, {
          allowWideBlocks: !0,
          className: `[&>*:last-child]:mb-0 [&>ol:first-child]:mt-0 [&>ul:first-child]:mt-0`,
          components: a,
          externalResourcePolicy: `restricted`,
          directiveIdPrefix: n,
          directives: o,
          getDefaultComponents: on,
          tokens: u,
        })),
        (t[10] = n),
        (t[11] = a),
        (t[12] = u),
        (t[13] = d))
      : (d = t[13]),
    d
  );
}
function Ht(e) {
  let t = (0, X.c)(7),
    { alt: n, images: r } = e,
    i;
  if (t[0] !== n || t[1] !== r) {
    let e;
    (t[3] === n
      ? (e = t[4])
      : ((e = (e) => ({ alt: n, src: e })), (t[3] = n), (t[4] = e)),
      (i = r.map(e)),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i));
  } else i = t[2];
  let a;
  return (
    t[5] === i
      ? (a = t[6])
      : ((a = (0, $.jsx)(`div`, {
          className: `hide-scrollbar flex max-w-full flex-row-reverse self-end overflow-x-auto`,
          children: (0, $.jsx)(`div`, {
            className: `flex min-w-max items-end gap-2`,
            children: (0, $.jsx)(R, { images: i }),
          }),
        })),
        (t[5] = i),
        (t[6] = a)),
    a
  );
}
function Ut(e) {
  let t = (0, X.c)(7),
    { images: n } = e,
    r = b(),
    i;
  if (t[0] !== n || t[1] !== r) {
    let e;
    (t[3] === r
      ? (e = t[4])
      : ((e = (e, t) => ({
          alt: r.formatMessage(
            {
              id: `codex.localConversation.generatedImage`,
              defaultMessage: `Generated image {imageNumber}`,
              description: `Alt text for an assistant-generated image shown in the final response`,
            },
            { imageNumber: t + 1 },
          ),
          src: e,
        })),
        (t[3] = r),
        (t[4] = e)),
      (i = n.map(e)),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i));
  } else i = t[2];
  let a = i,
    o;
  return (
    t[5] === a
      ? (o = t[6])
      : ((o = (0, $.jsx)(`div`, {
          className: `hide-scrollbar flex max-w-full overflow-x-auto pb-1`,
          children: (0, $.jsx)(`div`, {
            className: `flex min-w-max items-end gap-2`,
            children: (0, $.jsx)(wt, { images: a }),
          }),
        })),
        (t[5] = a),
        (t[6] = o)),
    o
  );
}
function Wt(e) {
  let t = (0, X.c)(18),
    { images: n } = e,
    r = b(),
    [i, a] = (0, Q.useState)(!1),
    o;
  if (t[0] !== n || t[1] !== r) {
    let e = r.formatMessage({
      id: `localConversation.imageView.previewAlt`,
      defaultMessage: `Inspected image`,
      description: `Alt text for an image inspected by the agent`,
    });
    ((o = n.map((t) => ({ alt: e, src: t }))),
      (t[0] = n),
      (t[1] = r),
      (t[2] = o));
  } else o = t[2];
  let s = o,
    c;
  t[3] !== i || t[4] !== s
    ? ((c = i
        ? (0, $.jsx)(ot, {
            className: `min-w-0`,
            children: (0, $.jsx)(`div`, {
              className: `hide-scrollbar flex max-w-full overflow-x-auto pb-1`,
              children: (0, $.jsx)(`div`, {
                className: `flex min-w-max gap-2`,
                children: (0, $.jsx)(R, { images: s }),
              }),
            }),
          })
        : null),
      (t[3] = i),
      (t[4] = s),
      (t[5] = c))
    : (c = t[5]);
  let l;
  t[6] === i ? (l = t[7]) : ((l = () => a(!i)), (t[6] = i), (t[7] = l));
  let u;
  t[8] !== i || t[9] !== l
    ? ((u = { expanded: i, onToggle: l }), (t[8] = i), (t[9] = l), (t[10] = u))
    : (u = t[10]);
  let f;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, $.jsx)(d, { className: `shrink-0 text-text/60`, asset: de })),
      (t[11] = f))
    : (f = t[11]);
  let p;
  t[12] === n.length
    ? (p = t[13])
    : ((p = (0, $.jsx)(`span`, {
        className: `block truncate text-text/40`,
        children: (0, $.jsx)(m, {
          id: `localConversation.imageView.summary`,
          defaultMessage: `{imageCount, plural, one {Viewed an image} other {Viewed # images}}`,
          description: `Summary label for images inspected by the agent`,
          values: { imageCount: n.length },
        }),
      })),
      (t[12] = n.length),
      (t[13] = p));
  let h;
  return (
    t[14] !== c || t[15] !== u || t[16] !== p
      ? ((h = (0, $.jsx)(Ze, {
          body: c,
          className: `overflow-clip`,
          disclosure: u,
          icon: f,
          summary: p,
        })),
        (t[14] = c),
        (t[15] = u),
        (t[16] = p),
        (t[17] = h))
      : (h = t[17]),
    h
  );
}
function Gt(e) {
  let t = (0, X.c)(6),
    { diffs: n } = e,
    [r, i] = (0, Q.useState)(!1),
    [a, o] = (0, Q.useState)($t),
    [s, l] = (0, Q.useState)(!1),
    u;
  if (t[0] !== n || t[1] !== a || t[2] !== r || t[3] !== s) {
    let e = n.map(Xt),
      f = e.reduce(Yt, 0),
      h = e.reduce(Jt, 0),
      g = e.filter(qt),
      _ = s ? g : g.slice(0, 3),
      v = g.length - _.length,
      y;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((y = (0, $.jsx)(Oe, {
          children: (0, $.jsx)(d, { "aria-hidden": !1, asset: p }),
        })),
        (t[5] = y))
      : (y = t[5]);
    let b = (0, $.jsx)(Xe, {
      icon: y,
      title:
        g.length === 1
          ? (0, $.jsx)(m, {
              id: `codex.sharedSnapshot.editedFile`,
              defaultMessage: `Edited {filename}`,
              description: `Completed shared-snapshot diff title when one file was edited`,
              values: { filename: g[0]?.fileName },
            })
          : (0, $.jsx)(m, {
              id: `codex.sharedSnapshot.editedFiles`,
              defaultMessage: `{fileCount, plural, one {Edited a file} other {Edited # files}}`,
              description: `Completed shared-snapshot diff title when files were edited`,
              values: { fileCount: Math.max(g.length, e.length) },
            }),
      subtitle: (0, $.jsx)(ye, {
        className: `text-size-chat-sm`,
        linesAdded: f,
        linesRemoved: h,
      }),
      trailing:
        g.length <= 1
          ? (0, $.jsx)(d, {
              className: c(`text-tertiary`, r && `rotate-180`),
              "aria-hidden": !1,
              asset: S,
            })
          : null,
    });
    ((u = (0, $.jsxs)(Ae, {
      className: `mb-2 text-base`,
      children: [
        g.length > 1
          ? b
          : (0, $.jsx)(`button`, {
              type: `button`,
              "aria-expanded": r,
              className: `cursor-interaction hover:bg-background-primary-ghost-hover/30 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset`,
              onClick: () => i(!r),
              children: b,
            }),
        g.length > 1
          ? (0, $.jsxs)(`div`, {
              className: `flex flex-col border-t border-default`,
              children: [
                _.map((e, t) =>
                  (0, $.jsxs)(
                    Q.Fragment,
                    {
                      children: [
                        (0, $.jsxs)(`button`, {
                          type: `button`,
                          "aria-expanded": a.has(t),
                          className: `flex min-h-9 cursor-interaction items-center gap-2 px-[var(--resource-card-row-padding-x)] py-1 text-start text-size-chat hover:bg-background-primary-ghost-hover/60 focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset`,
                          onClick: () =>
                            o((e) => {
                              let n = new Set(e);
                              return (n.delete(t) || n.add(t), n);
                            }),
                          children: [
                            (0, $.jsx)(`span`, {
                              className: `min-w-0 flex-1 truncate text-secondary`,
                              children: e.fileName,
                            }),
                            (0, $.jsx)(ye, {
                              linesAdded: e.linesAdded,
                              linesRemoved: e.linesRemoved,
                            }),
                          ],
                        }),
                        a.has(t)
                          ? (0, $.jsx)(en, {
                              fileName: e.fileName,
                              lines: e.lines,
                            })
                          : null,
                      ],
                    },
                    `${e.fileName}:${t}`,
                  ),
                ),
                v > 0
                  ? (0, $.jsx)(k, {
                      isExpanded: !1,
                      onClick: () => l(!0),
                      children: (0, $.jsx)(m, {
                        id: `codex.sharedSnapshot.showMoreFiles`,
                        defaultMessage: `{count, plural, one {Show # more file} other {Show # more files}}`,
                        description: `Button label that expands hidden changed-file rows in a shared-snapshot diff`,
                        values: { count: v },
                      }),
                    })
                  : s && g.length > 3
                    ? (0, $.jsx)(k, {
                        isExpanded: !0,
                        onClick: () => l(!1),
                        children: (0, $.jsx)(m, {
                          id: `codex.sharedSnapshot.collapseFiles`,
                          defaultMessage: `Collapse files`,
                          description: `Button label that collapses changed-file rows in a shared-snapshot diff`,
                        }),
                      })
                    : null,
              ],
            })
          : null,
        g.length <= 1 && r ? e.map(Kt) : null,
      ],
    })),
      (t[0] = n),
      (t[1] = a),
      (t[2] = r),
      (t[3] = s),
      (t[4] = u));
  } else u = t[4];
  return u;
}
function Kt(e, t) {
  return (0, $.jsx)(en, { fileName: e.fileName, lines: e.lines }, t);
}
function qt(e) {
  return e.fileName != null;
}
function Jt(e, t) {
  return e + t.linesRemoved;
}
function Yt(e, t) {
  return e + t.linesAdded;
}
function Xt(e) {
  let t = e.text.split(`
`);
  return {
    ...e,
    lines: t,
    linesAdded: t.filter(Qt).length,
    linesRemoved: t.filter(Zt).length,
  };
}
function Zt(e) {
  return e.startsWith(`-`) && !e.startsWith(`---`);
}
function Qt(e) {
  return e.startsWith(`+`) && !e.startsWith(`+++`);
}
function $t() {
  return new Set();
}
function en(e) {
  let t = (0, X.c)(17),
    { fileName: n, lines: r } = e,
    i = n ?? `file`,
    a;
  t[0] === r ? (a = t[1]) : ((a = r.some(rn)), (t[0] = r), (t[1] = a));
  let o = a,
    s;
  t[2] === r ? (s = t[3]) : ((s = r.filter(nn)), (t[2] = r), (t[3] = s));
  let c = s.length,
    l;
  t[4] === r ? (l = t[5]) : ((l = r.filter(tn)), (t[4] = r), (t[5] = l));
  let u = l.length,
    d = r.length - c - u,
    f = u + d,
    p = c + d,
    m = `@@ -${f === 0 ? 0 : 1},${f} +${p === 0 ? 0 : 1},${p} @@`,
    h = `diff --git a/${i} b/${i}`,
    g = `--- a/${i}`,
    _ = `+++ b/${i}`,
    v;
  t[6] !== o || t[7] !== m || t[8] !== r
    ? ((v = o ? r : [m, ...r]), (t[6] = o), (t[7] = m), (t[8] = r), (t[9] = v))
    : (v = t[9]);
  let y;
  t[10] !== h || t[11] !== g || t[12] !== _ || t[13] !== v
    ? ((y = [h, g, _, ...v]),
      (t[10] = h),
      (t[11] = g),
      (t[12] = _),
      (t[13] = v),
      (t[14] = y))
    : (y = t[14]);
  let b = y.join(`
`),
    x;
  return (
    t[15] === b
      ? (x = t[16])
      : ((x = (0, $.jsx)(Q.Suspense, {
          fallback: null,
          children: (0, $.jsx)(fn, { patch: b }),
        })),
        (t[15] = b),
        (t[16] = x)),
    x
  );
}
function tn(e) {
  return e.startsWith(`-`);
}
function nn(e) {
  return e.startsWith(`+`);
}
function rn(e) {
  return e.startsWith(`@@ `);
}
function an(e) {
  let t = (0, X.c)(22),
    { children: r, href: i } = e;
  if (i == null) {
    let e;
    return (
      t[0] === r
        ? (e = t[1])
        : ((e = (0, $.jsx)(`span`, { children: r })), (t[0] = r), (t[1] = e)),
      e
    );
  }
  let a, o, s, c, l;
  if (t[2] !== r || t[3] !== i) {
    l = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = w(i);
      if (!(u(e.path) != null || D(e.path))) {
        let e;
        t[9] === i
          ? (e = t[10])
          : ((e = (0, $.jsx)(Te, { href: i })), (t[9] = i), (t[10] = e));
        let n;
        t[11] !== r || t[12] !== e
          ? ((n = (0, $.jsx)(P, { icon: e, children: r })),
            (t[11] = r),
            (t[12] = e),
            (t[13] = n))
          : (n = t[13]);
        let a = n;
        try {
          if (
            !/^https:\/\/[^/\\]/i.test(i) ||
            new URL(i).protocol !== `https:`
          ) {
            l = a;
            break bb0;
          }
        } catch {
          l = a;
          break bb0;
        }
        let o;
        (t[14] !== i || t[15] !== a
          ? ((o = (0, $.jsx)(`a`, {
              href: i,
              target: `_blank`,
              rel: `noopener noreferrer`,
              children: a,
            })),
            (t[14] = i),
            (t[15] = a),
            (t[16] = o))
          : (o = t[16]),
          (l = o));
        break bb0;
      }
      let d = j(r).trim(),
        f = u(d) != null || D(d) ? _(w(d)) : d,
        p = n(e).slice(e.path.length);
      ((a = P), (o = te(e.path)), (s = f), (c = f.endsWith(p) ? null : p));
    }
    ((t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l));
  } else ((a = t[4]), (o = t[5]), (s = t[6]), (c = t[7]), (l = t[8]));
  if (l !== Symbol.for(`react.early_return_sentinel`)) return l;
  let d;
  return (
    t[17] !== a || t[18] !== o || t[19] !== s || t[20] !== c
      ? ((d = (0, $.jsxs)(a, { icon: o, children: [s, c] })),
        (t[17] = a),
        (t[18] = o),
        (t[19] = s),
        (t[20] = c),
        (t[21] = d))
      : (d = t[21]),
    d
  );
}
function on({ allowWideBlocks: e }) {
  return Ue({ allowWideBlocks: e, mediaComponent: M });
}
function sn(e) {
  let t = (0, X.c)(22),
    { children: n, className: r, inline: i } = e;
  if (i) {
    let e;
    t[0] === r
      ? (e = t[1])
      : ((e = c(`inline-markdown`, r)), (t[0] = r), (t[1] = e));
    let i;
    return (
      t[2] !== n || t[3] !== e
        ? ((i = (0, $.jsx)(`span`, {
            className: e,
            "data-markdown-copy": `inline-code`,
            children: n,
          })),
          (t[2] = n),
          (t[3] = e),
          (t[4] = i))
        : (i = t[4]),
      i
    );
  }
  let a, o, s, l, u, d, p;
  if (t[5] !== n || t[6] !== r) {
    let e = j(n);
    ((o = r?.split(` `).find(cn)?.slice(9)),
      (a = Fe),
      (s = !0),
      (l = e),
      (u = !1),
      (d = !1),
      (p = f(e, o) ? `plaintext` : o),
      (t[5] = n),
      (t[6] = r),
      (t[7] = a),
      (t[8] = o),
      (t[9] = s),
      (t[10] = l),
      (t[11] = u),
      (t[12] = d),
      (t[13] = p));
  } else
    ((a = t[7]),
      (o = t[8]),
      (s = t[9]),
      (l = t[10]),
      (u = t[11]),
      (d = t[12]),
      (p = t[13]));
  let m = o !== `mermaid`,
    h;
  return (
    t[14] !== a ||
    t[15] !== s ||
    t[16] !== l ||
    t[17] !== u ||
    t[18] !== d ||
    t[19] !== p ||
    t[20] !== m
      ? ((h = (0, $.jsx)(a, {
          allowWideBlocks: s,
          content: l,
          forceCodeBlockWordWrap: u,
          isCodeFenceOpen: d,
          language: p,
          mermaidDiagram: ln,
          renderImmediately: m,
        })),
        (t[14] = a),
        (t[15] = s),
        (t[16] = l),
        (t[17] = u),
        (t[18] = d),
        (t[19] = p),
        (t[20] = m),
        (t[21] = h))
      : (h = t[21]),
    h
  );
}
function cn(e) {
  return e.startsWith(`language-`);
}
function ln(e) {
  let t = (0, X.c)(7),
    n = e.isCodeFenceOpen ?? !1,
    r;
  t[0] === n
    ? (r = t[1])
    : ((r = (0, $.jsx)(We, { isStreaming: n })), (t[0] = n), (t[1] = r));
  let i;
  t[2] === e
    ? (i = t[3])
    : ((i = (0, $.jsx)(dn, { ...e, chatTheme: `default` })),
      (t[2] = e),
      (t[3] = i));
  let a;
  return (
    t[4] !== r || t[5] !== i
      ? ((a = (0, $.jsx)(Q.Suspense, { fallback: r, children: i })),
        (t[4] = r),
        (t[5] = i),
        (t[6] = a))
      : (a = t[6]),
    a
  );
}
var X, Z, Q, $, un, dn, fn;
function pn() {
  return (pn = e(() => {
    ((X = O()),
      a(),
      he(),
      fe(),
      ne(),
      (Z = t(i(), 1)),
      ae(),
      pe(),
      (Q = se()),
      h(),
      Ke(),
      De(),
      l(),
      $e(),
      y(),
      _e(),
      be(),
      Le(),
      tt(),
      Ve(),
      o(),
      ee(),
      st(),
      Qe(),
      rt(),
      at(),
      Ge(),
      xe(),
      N(),
      we(),
      ze(),
      Se(),
      ge(),
      qe(),
      re(),
      Je(),
      Re(),
      x(),
      Ne(),
      q(),
      ($ = ce()),
      r(),
      (un = C(
        async () =>
          (
            await v(
              async () => {
                let { SharedSnapshotVisualization: e } = await import(
                  `./shared-snapshot-visualization-905d468b2493.js`
                );
                return { SharedSnapshotVisualization: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
              import.meta.url,
            )
          ).SharedSnapshotVisualization,
        { fallback: (0, $.jsx)(Ye, {}), errorFallback: (0, $.jsx)(Ce, {}) },
      )),
      (dn = (0, Q.lazy)(async () => ({
        default: (
          await v(
            async () => {
              let { MermaidDiagram: e } = await import(
                `./mermaid-diagram-85defe712e29.js`
              );
              return { MermaidDiagram: e };
            },
            __vite__mapDeps([12, 1, 2, 3, 4, 5, 13, 14, 15, 16, 8, 17]),
            import.meta.url,
          )
        ).MermaidDiagram,
      }))),
      (fn = (0, Q.lazy)(async () => {
        let { parsePatchFiles: e } = await v(
            async () => {
              let { parsePatchFiles: e } = await import(
                `./dist-d6f7cb968c22.js`
              );
              return { parsePatchFiles: e };
            },
            __vite__mapDeps([18, 4, 1, 2, 3, 5]),
            import.meta.url,
          ),
          { FileDiffPresentation: t } = await v(
            async () => {
              let { FileDiffPresentation: e } = await import(
                `./file-diff-presentation-2ddc445fb2fd.js`
              );
              return { FileDiffPresentation: e };
            },
            __vite__mapDeps([19, 2, 1, 3, 20, 4, 5, 21, 22]),
            import.meta.url,
          );
        return {
          default: function ({ patch: n }) {
            let r = e(n)[0]?.files[0];
            return r == null
              ? (0, $.jsx)($.Fragment, {})
              : (0, $.jsx)(t, {
                  className: `composer-diff-simple-line relative overflow-clip border-t border-default [contain:content]`,
                  diffStyle: `unified`,
                  fileDiff: r,
                  hunkSeparators: `simple`,
                });
          },
        };
      })));
  }))();
}
export { pn as n, Dt as t };
//# sourceMappingURL=static-thread-transcript-cda7dc1b4c3f.js.map
