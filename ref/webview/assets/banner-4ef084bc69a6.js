import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  CE as n,
  DCt as r,
  F2 as i,
  GJt as a,
  HAt as o,
  I2 as s,
  KJt as c,
  L2 as l,
  LE as u,
  Nin as d,
  OCt as f,
  Oin as p,
  Owt as m,
  P2 as h,
  QMt as g,
  R7t as _,
  RE as v,
  Rin as y,
  SE as b,
  UAt as x,
  _u as S,
  cfn as C,
  eln as w,
  f7t as T,
  g2 as E,
  h2 as D,
  m7t as O,
  sfn as k,
  vu as A,
  y7t as j,
} from "./app-shared-122c56612a72.js";
import { aNt as M, tNt as N } from "./app-initial-69cd8dbddec5.js";
import { My as P, Ny as F } from "./app-primary-1a9a7a89414a.js";
import { n as I, t as L } from "./conversation-gap-7d242efd6074.js";
function R(e) {
  let t = (0, B.c)(16),
    { turnKey: n } = e,
    r = O(a),
    i = j(K),
    o = j(G),
    s = Date.now(),
    c =
      i != null &&
      (o == null || (o.turnKey === n ? !o.closed : s >= o.nextEligibleAtMs)),
    l,
    u;
  if (
    (t[0] !== r || t[1] !== n || t[2] !== c
      ? ((l = () => {
          c &&
            r.set(G, (e) => {
              let t = Date.now();
              if (e != null && (e.turnKey === n || t < e.nextEligibleAtMs))
                return e;
              let r = [...(e?.impressionTimestampsMs ?? []), t].slice(-3);
              return {
                turnKey: n,
                closed: !1,
                impressionTimestampsMs: r,
                nextEligibleAtMs: Math.max(
                  t + U,
                  r.length === 3 ? r[0] + W : 0,
                ),
              };
            });
        }),
        (u = [r, n, c]),
        (t[0] = r),
        (t[1] = n),
        (t[2] = c),
        (t[3] = l),
        (t[4] = u))
      : ((l = t[3]), (u = t[4])),
    (0, V.useEffect)(l, u),
    !c || i == null)
  )
    return null;
  let d;
  t[5] !== r || t[6] !== n
    ? ((d = (e) => {
        r.set(G, (t) =>
          t?.turnKey === n
            ? {
                ...t,
                closed: !0,
                nextEligibleAtMs: Math.max(t.nextEligibleAtMs, Date.now() + e),
              }
            : t,
        );
      }),
      (t[5] = r),
      (t[6] = n),
      (t[7] = d))
    : (d = t[7]);
  let f = d,
    p;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, H.jsx)(L, {})), (t[8] = p))
    : (p = t[8]);
  let m, h;
  t[9] === f
    ? ((m = t[10]), (h = t[11]))
    : ((m = () => f(14 * U)),
      (h = () => {
        window.dispatchEvent(
          new CustomEvent(`chatgpt-extension-request-action`, {
            cancelable: !0,
            detail: {
              type: `OPEN_CODEX_SIDE_PANEL`,
              source: `chatgpt_website_onboarding`,
            },
          }),
        ) || f(W);
      }),
      (t[9] = f),
      (t[10] = m),
      (t[11] = h));
  let g;
  return (
    t[12] !== i || t[13] !== m || t[14] !== h
      ? ((g = (0, H.jsxs)(H.Fragment, {
          children: [
            p,
            (0, H.jsx)(z, { browserFamily: i, onDismiss: m, onOpen: h }),
          ],
        })),
        (t[12] = i),
        (t[13] = m),
        (t[14] = h),
        (t[15] = g))
      : (g = t[15]),
    g
  );
}
function z(e) {
  let t = (0, B.c)(21),
    { browserFamily: n, onDismiss: r, onOpen: i } = e,
    a = y(),
    o = j(E),
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, H.jsx)(d, {
        id: `browserExtension.useSideChatBanner.title`,
        defaultMessage: `Bring ChatGPT with you everywhere`,
        description: `Title of the suggestion to open ChatGPT side chat after using the browser extension`,
      })),
      (t[0] = s))
    : (s = t[0]);
  let c;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, H.jsx)(
        u,
        { className: `inline-block align-middle`, asset: A },
        `extensions-icon`,
      )),
      (t[1] = c))
    : (c = t[1]);
  let l = o === `macOS` ? `⌘⇧.` : `Ctrl+Shift+.`,
    f;
  t[2] === l
    ? (f = t[3])
    : ((f = (0, H.jsx)(d, {
        id: `browserExtension.useSideChatBanner.description`,
        defaultMessage: `Open side chat on any tab from your browser's extensions menu {extensionsIcon} or press {shortcut}`,
        description: `Instructions for opening ChatGPT side chat; extensionsIcon is the browser extensions puzzle-piece icon and shortcut is the keyboard shortcut`,
        values: {
          extensionsIcon: c,
          shortcut: (0, H.jsx)(b, { keysLabel: l }, `shortcut`),
        },
      })),
      (t[2] = l),
      (t[3] = f));
  let p;
  t[4] === n ? (p = t[5]) : ((p = h(n)), (t[4] = n), (t[5] = p));
  let m;
  t[6] === p
    ? (m = t[7])
    : ((m = (0, H.jsx)(`img`, {
        className: `size-8 shrink-0`,
        alt: ``,
        draggable: !1,
        src: p,
      })),
      (t[6] = p),
      (t[7] = m));
  let g;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, H.jsx)(d, {
        id: `browserExtension.useSideChatBanner.open`,
        defaultMessage: `Try it`,
        description: `Button that opens ChatGPT in the browser's side panel`,
      })),
      (t[8] = g))
    : (g = t[8]);
  let _;
  t[9] === i
    ? (_ = t[10])
    : ((_ = { label: g, onClick: i }), (t[9] = i), (t[10] = _));
  let v;
  t[11] === a
    ? (v = t[12])
    : ((v = a.formatMessage({
        id: `browserExtension.useSideChatBanner.dismiss`,
        defaultMessage: `Dismiss side chat suggestion`,
        description: `Accessible label for dismissing the suggestion to open ChatGPT side chat`,
      })),
      (t[11] = a),
      (t[12] = v));
  let x;
  t[13] !== r || t[14] !== v
    ? ((x = { ariaLabel: v, onClick: r }),
      (t[13] = r),
      (t[14] = v),
      (t[15] = x))
    : (x = t[15]);
  let S;
  return (
    t[16] !== x || t[17] !== f || t[18] !== m || t[19] !== _
      ? ((S = (0, H.jsx)(`div`, {
          className: `select-none`,
          children: (0, H.jsx)(P, {
            variant: `beacon`,
            title: s,
            description: f,
            leadingVisual: m,
            primaryAction: _,
            dismissAction: x,
          }),
        })),
        (t[16] = x),
        (t[17] = f),
        (t[18] = m),
        (t[19] = _),
        (t[20] = S))
      : (S = t[20]),
    S
  );
}
var B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    ((B = k()),
      S(),
      m(),
      T(),
      (V = C()),
      p(),
      v(),
      n(),
      F(),
      D(),
      I(),
      i(),
      c(),
      g(),
      r(),
      l(),
      x(),
      M(),
      (H = w()),
      (U = 864e5),
      (W = 365 * U),
      (G = f(`use-side-chat-banner-v1`, null)),
      (K = _(a, ({ get: e }) => {
        if (!e(t, `767455704`)) return null;
        let n = e(N);
        return o() == null &&
          n?.toolbar?.pin === `unpinned` &&
          n.sidePanel?.currentWindow === `closed` &&
          n.capabilities?.[`toolbar.pin.read`] === !0 &&
          n.capabilities[`sidePanel.open`] === !0 &&
          n.capabilities[`website.action.request`] === !0
          ? s()
          : null;
      })));
  }))();
}
q();
export { R as UseSideChatBanner };
//# sourceMappingURL=banner-4ef084bc69a6.js.map
