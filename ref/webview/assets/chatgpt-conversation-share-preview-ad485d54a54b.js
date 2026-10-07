const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./writing-block-directive-renderer-22cd2f8b24b2.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./writing-block-directive-renderer-5b6bccdff7b3.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./editable-writing-block-ddbe880393a5.js",
      "./menu-items-e6f6a863c5c9.js",
      "./panel-state-1e9acefa7a03.js",
      "./query-873cf1824f28.js",
      "./library-file-metadata-f1f8e248f32e.js",
      "./writing-block-markdown-editor-1e3393b3a69b.js",
      "./writing-block-theme-61c0ed2a12ed.js",
      "./writing-block-editor-styles-90146127a9c9.js",
      "./writing-block-editor-styles-4dc32da811e5.css",
      "./writing-block-floating-slash-menu-62d5191c628f.js",
      "./writing-block-editor-a08cac3aae02.js",
      "./writing-block-surface-e355e6d61607.js",
      "./writing-block-surface-949f991f608d.css",
      "./writing-block-copy-button-323335c9d4b7.js",
      "./inline-59c1f9cca95c.js",
      "./browser-c07272df507d.js",
      "./color-palette-17b6a18ef348.js",
      "./browser-8d1b02c868ea.css",
      "./editable-writing-block-ab7b5ef2685d.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  B2 as n,
  Bpt as r,
  Cmt as i,
  Dqt as a,
  FE as o,
  Gq as s,
  Gxt as c,
  Hcn as l,
  Hpt as u,
  IE as d,
  KNt as f,
  Nin as p,
  Oin as m,
  Oun as h,
  Qun as g,
  TE as _,
  Tmt as v,
  Ucn as ee,
  Uq as te,
  V2 as ne,
  Wxt as re,
  bR as y,
  dDt as ie,
  eln as ae,
  kun as oe,
  lDt as se,
  mR as ce,
  pDt as le,
  qq as ue,
  qxt as de,
  sfn as fe,
  wE as pe,
} from "./app-shared-122c56612a72.js";
import {
  Gbt as me,
  Is as he,
  Ja as b,
  Jbt as x,
  Ls as S,
  Mr as C,
  N2 as w,
  Nr as T,
  P2 as E,
  QN as D,
  Wbt as O,
  XOn as k,
  Ya as A,
  Ybt as j,
  ZN as M,
  ZOn as N,
  _En as P,
  aTn as F,
  fEn as I,
  gEn as L,
  hEn as R,
  mo as ge,
  nTn as _e,
  na as z,
  po as ve,
  rTn as ye,
  ra as be,
  xl as xe,
  yl as Se,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as Ce,
  t as B,
} from "./chatgpt-assistant-message-content-f85537112985.js";
import { n as we, t as Te } from "./user-formatted-text-419e2c3bae0c.js";
import { n as Ee, t as De } from "./composer-scope-provider-25dffb6bf3af.js";
import { n as Oe, t as ke } from "./thread-preview-cc2592482f88.js";
var V, H;
function U() {
  return (U = e(() => {
    ((V = `_responseTypography_vn997_1`), (H = { responseTypography: V }));
  }))();
}
function Ae(e) {
  let t = (0, J.c)(22),
    { prompt: n, response: i, serverConversationId: o, turns: s } = e,
    c = i != null,
    u = `default`,
    d;
  if (n != null) {
    let e;
    (t[0] === n.text
      ? (e = t[1])
      : ((e = (0, Y.jsx)(K, { text: n.text })), (t[0] = n.text), (t[1] = e)),
      (d = e));
  } else if (i != null) {
    u = `response`;
    let e;
    t[2] === o ? (e = t[3]) : ((e = r(o)), (t[2] = o), (t[3] = e));
    let n;
    (t[4] !== i || t[5] !== e
      ? ((n = (0, Y.jsx)(B, {
          conversationId: e,
          cwd: null,
          hostId: a,
          item: i,
          renderRestrictedImages: !0,
          renderRestrictedWidgets: !0,
          trackShownImpressions: !1,
          turnId: `share-preview`,
        })),
        (t[4] = i),
        (t[5] = e),
        (t[6] = n))
      : (n = t[6]),
      (d = n));
  } else {
    s?.some(je) && (u = `transcript`);
    let e;
    (t[7] !== o || t[8] !== s
      ? ((e =
          s == null
            ? null
            : (0, Y.jsx)(G, { serverConversationId: o, turns: s })),
        (t[7] = o),
        (t[8] = s),
        (t[9] = e))
      : (e = t[9]),
      (d = e));
  }
  let f = n == null && i == null && s == null,
    p = u,
    m = c ? H.responseTypography : `p-4`,
    h;
  t[10] === m
    ? (h = t[11])
    : ((h = l(`flex min-w-0 flex-col gap-4`, m)), (t[10] = m), (t[11] = h));
  let g;
  t[12] !== d || t[13] !== h
    ? ((g = (0, Y.jsx)(`div`, { className: h, children: d })),
      (t[12] = d),
      (t[13] = h),
      (t[14] = g))
    : (g = t[14]);
  let _;
  t[15] !== o || t[16] !== g
    ? ((_ = (0, Y.jsx)(W, { serverConversationId: o, children: g })),
      (t[15] = o),
      (t[16] = g),
      (t[17] = _))
    : (_ = t[17]);
  let v;
  return (
    t[18] !== f || t[19] !== _ || t[20] !== u
      ? ((v = (0, Y.jsx)(ke, { isLoading: f, variant: p, children: _ })),
        (t[18] = f),
        (t[19] = _),
        (t[20] = u),
        (t[21] = v))
      : (v = t[21]),
    v
  );
}
function je(e) {
  let { turn: t } = e;
  return t.items.some(Me);
}
function Me(e) {
  return e.type === `generated-image`;
}
function Ne(e) {
  let t = (0, J.c)(6),
    { serverConversationId: n, turns: r } = e,
    i;
  t[0] !== n || t[1] !== r
    ? ((i = (0, Y.jsx)(`div`, {
        className: `flex min-w-0 flex-col gap-4 p-4`,
        children: (0, Y.jsx)(G, {
          markdownDirectives: Z,
          serverConversationId: n,
          turns: r,
        }),
      })),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i))
    : (i = t[2]);
  let a;
  return (
    t[3] !== n || t[4] !== i
      ? ((a = (0, Y.jsx)(W, { serverConversationId: n, children: i })),
        (t[3] = n),
        (t[4] = i),
        (t[5] = a))
      : (a = t[5]),
    a
  );
}
function W(e) {
  let t = (0, J.c)(10),
    { children: n, serverConversationId: r } = e,
    i;
  t[0] === r ? (i = t[1]) : ((i = ie(r)), (t[0] = r), (t[1] = i));
  let a;
  t[2] !== r || t[3] !== i
    ? ((a = {
        conversationId: r,
        pathname: i,
        routeKind: `chatgpt-thread`,
        routeTemplate: se,
      }),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a))
    : (a = t[4]);
  let o;
  t[5] === n
    ? (o = t[6])
    : ((o = (0, Y.jsx)(he.Provider, {
        value: `restricted`,
        children: (0, Y.jsx)(De, { children: n }),
      })),
      (t[5] = n),
      (t[6] = o));
  let s;
  return (
    t[7] !== a || t[8] !== o
      ? ((s = (0, Y.jsx)(M, { route: a, children: o })),
        (t[7] = a),
        (t[8] = o),
        (t[9] = s))
      : (s = t[9]),
    s
  );
}
function G({ markdownDirectives: e, serverConversationId: t, turns: n }) {
  return n.map(({ id: n, turn: i }) =>
    (0, Y.jsx)(
      `div`,
      {
        className: `flex min-w-0 flex-col gap-4`,
        children: i.items.map((i, o) =>
          i.type === `user-message`
            ? (0, Y.jsxs)(
                `div`,
                {
                  className: `flex min-w-0 flex-col items-end gap-2`,
                  children: [
                    i.images.map((e) =>
                      (0, Y.jsx)(q, { src: e, serverConversationId: t }, e),
                    ),
                    i.message.trim()
                      ? (0, Y.jsx)(K, { item: i, text: h(i.message) })
                      : null,
                  ],
                },
                o,
              )
            : i.type === `assistant-message`
              ? (0, Y.jsx)(
                  B,
                  {
                    conversationId: r(t),
                    cwd: null,
                    hostId: a,
                    item: i,
                    markdownDirectives: e,
                    trackShownImpressions: !1,
                    turnId: n,
                  },
                  o,
                )
              : i.type === `generated-image` && i.src != null
                ? (0, Y.jsx)(
                    q,
                    { isGenerated: !0, src: i.src, serverConversationId: t },
                    o,
                  )
                : null,
        ),
      },
      n,
    ),
  );
}
function Pe(e) {
  let t = (0, J.c)(3),
    n = ge()?.contentReferences,
    r;
  return (
    t[0] !== e || t[1] !== n
      ? ((r = (0, Y.jsx)(X, {
          ...e,
          contentReferences: n,
          isStreaming: !1,
          testId: `chatgpt-writing-block`,
        })),
        (t[0] = e),
        (t[1] = n),
        (t[2] = r))
      : (r = t[2]),
    r
  );
}
function K(e) {
  let t = (0, J.c)(6),
    { item: n, text: r } = e,
    i;
  t[0] !== n || t[1] !== r
    ? ((i = Ie(r, n)), (t[0] = n), (t[1] = r), (t[2] = i))
    : (i = t[2]);
  let o;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = { a: Fe }), (t[3] = o))
    : (o = t[3]);
  let s;
  return (
    t[4] === i
      ? (s = t[5])
      : ((s = (0, Y.jsx)(`div`, {
          className: `max-w-[77%] min-w-0 self-end overflow-hidden rounded-2xl bg-text/5 px-3 py-2 break-words`,
          children: (0, Y.jsx)(Te, {
            text: i,
            components: o,
            cwd: null,
            hostId: a,
            renderMath: !1,
            variant: `user-message`,
          }),
        })),
        (t[4] = i),
        (t[5] = s)),
    s
  );
}
function Fe(e) {
  let t = (0, J.c)(10);
  if (e.href !== c) {
    let n = e[x],
      r;
    return (
      t[0] !== e.children || t[1] !== e.href || t[2] !== e.title || t[3] !== n
        ? ((r = (0, Y.jsx)(Q, {
            href: e.href,
            title: e.title,
            "data-markdown-raw-link-label": n,
            children: e.children,
          })),
          (t[0] = e.children),
          (t[1] = e.href),
          (t[2] = e.title),
          (t[3] = n),
          (t[4] = r))
        : (r = t[4]),
      r
    );
  }
  let r = e[x],
    i;
  t[5] !== e.children || t[6] !== r
    ? ((i = typeof r == `string` ? ue(r) : O(e.children)),
      (t[5] = e.children),
      (t[6] = r),
      (t[7] = i))
    : (i = t[7]);
  let a;
  return (
    t[8] === i
      ? (a = t[9])
      : ((a = (0, Y.jsx)(Se, {
          icon: n,
          layout: `selection-pill`,
          children: i,
        })),
        (t[8] = i),
        (t[9] = a)),
    a
  );
}
function Ie(e, t) {
  let n = t?.chatGptSystemHintMentions ?? I([], e),
    r = e;
  for (let e of n.toReversed()) {
    let t = e.id.replace(/^(?:connector|plugin):/u, ``);
    (t === re || L.has(t) || ce(e.id) != null) &&
      (r = r.slice(0, e.startIndex) + s(e.label, c) + r.slice(e.endIndex));
  }
  return r;
}
function q(e) {
  let t = (0, J.c)(7),
    { isGenerated: n, src: i, serverConversationId: a } = e,
    s = n !== void 0 && n,
    c = ye(i) ? i : ``,
    l;
  t[0] === a ? (l = t[1]) : ((l = w(r(a))), (t[0] = a), (t[1] = l));
  let { src: u, isLoading: d } = F(c, l),
    f = N(i) ? i : null;
  if ((c && (f = u), d)) {
    let e;
    return (
      t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(o, { className: `icon-sm` })), (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  if (f == null) {
    let e;
    return (
      t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(`span`, {
            className: `text-sm text-secondary`,
            children: (0, Y.jsx)(p, {
              id: `chatgptConversations.shareDialog.imageUnavailable`,
              defaultMessage: `Image preview unavailable`,
              description: `Placeholder inside the cropped ChatGPT sharing preview when an image cannot be loaded safely. This does not change whether the image is included in the shared chat.`,
            }),
          })),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  let m;
  return (
    t[4] !== f || t[5] !== s
      ? ((m = s
          ? (0, Y.jsx)(`img`, {
              alt: ``,
              className: `block max-h-56 max-w-full self-start rounded-2xl object-contain`,
              loading: `lazy`,
              referrerPolicy: `no-referrer`,
              src: f,
            })
          : (0, Y.jsx)(C, {
              src: f,
              previewEnabled: !1,
              imageLoading: `lazy`,
            })),
        (t[4] = f),
        (t[5] = s),
        (t[6] = m))
      : (m = t[6]),
    m
  );
}
var J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((J = fe()),
      v(),
      ee(),
      oe(),
      m(),
      T(),
      y(),
      te(),
      pe(),
      d(),
      we(),
      ne(),
      Ee(),
      j(),
      be(),
      k(),
      me(),
      S(),
      xe(),
      de(),
      D(),
      f(),
      Oe(),
      _e(),
      b(),
      Ce(),
      E(),
      P(),
      u(),
      ve(),
      R(),
      le(),
      U(),
      (Y = ae()),
      t(),
      (X = _(
        async () =>
          (
            await g(
              async () => {
                let { WritingBlockDirectiveRenderer: e } = await import(
                  `./writing-block-directive-renderer-22cd2f8b24b2.js`
                );
                return { WritingBlockDirectiveRenderer: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                18, 19, 20, 21, 22, 23, 24, 25,
              ]),
              import.meta.url,
            )
          ).WritingBlockDirectiveRenderer,
        A,
      )),
      (Z = { [i]: Pe }),
      (Q = z({
        conversationId: null,
        externalResourcePolicy: `restricted`,
        isBrowserEnabled: !1,
        openFileLinksInSidePanel: !1,
      })));
  }))();
}
export { Ae as n, $ as r, Ne as t };
//# sourceMappingURL=chatgpt-conversation-share-preview-ad485d54a54b.js.map
