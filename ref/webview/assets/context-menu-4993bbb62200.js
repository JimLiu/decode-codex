import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  GJt as n,
  KJt as r,
  ME as i,
  Nin as a,
  OC as o,
  Oin as s,
  PE as c,
  Rin as l,
  UPt as u,
  YPt as d,
  cfn as f,
  eln as p,
  f7t as m,
  iet as h,
  k4 as g,
  kC as _,
  kqt as v,
  m7t as y,
  n8 as b,
  nS as ee,
  oS as x,
  rS as S,
  sfn as C,
  t3 as w,
  tS as te,
  vtt as T,
} from "./app-shared-122c56612a72.js";
import {
  LXt as E,
  RXt as D,
  Sq as O,
  dc as k,
  fc as A,
  lc as j,
  uc as M,
  xq as N,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as P,
  r as F,
  t as I,
} from "./copy-generated-image-to-clipboard-c209b02e6c86.js";
import { i as L, r as R } from "./inline-elicitations-7bf89afb2e31.js";
function ne(e) {
  let t = (0, z.c)(15),
    { image: r, onSelect: o } = e,
    s = y(n),
    c = l(),
    u;
  t[0] !== r.alt || t[1] !== r.src || t[2] !== c || t[3] !== o || t[4] !== s
    ? ((u =
        I() &&
        (0, B.jsxs)(i, {
          className: `justify-start`,
          color: `ghostActive`,
          radius: `full`,
          size: `compact`,
          onClick: () => {
            (P({
              conversationId: null,
              filename: r.alt || `image.png`,
              hostId: `local`,
              queryClient: s.queryClient,
              src: r.src,
              onFailure: () => {
                s.get(d).danger(
                  c.formatMessage({
                    id: `messageActions.copyImageFailure`,
                    defaultMessage: `Could not copy image`,
                    description: `Error when copying a message's image to the clipboard fails`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `messageActions.copyImageFailure`,
                    },
                  },
                );
              },
            }),
              o());
          },
          children: [
            (0, B.jsx)(h, {}),
            (0, B.jsx)(a, {
              id: `messageActions.copyImage`,
              defaultMessage: `Copy image`,
              description: `Context menu action to copy the selected message image to the clipboard`,
            }),
          ],
        })),
      (t[0] = r.alt),
      (t[1] = r.src),
      (t[2] = c),
      (t[3] = o),
      (t[4] = s),
      (t[5] = u))
    : (u = t[5]);
  let f;
  t[6] !== r.canDownload ||
  t[7] !== r.src ||
  t[8] !== c ||
  t[9] !== o ||
  t[10] !== s
    ? ((f =
        r.canDownload &&
        (0, B.jsxs)(i, {
          className: `justify-start`,
          color: `ghostActive`,
          radius: `full`,
          size: `compact`,
          onClick: () => {
            (A({
              downloadSrc: r.src,
              suggestedFilename: j(c, M(r.src) ?? `png`),
            }).then((e) => {
              e ||
                s.get(d).danger(
                  c.formatMessage({
                    id: `messageActions.downloadImageFailure`,
                    defaultMessage: `Could not download image`,
                    description: `Error when downloading a message's image fails`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `messageActions.downloadImageFailure`,
                    },
                  },
                );
            }),
              o());
          },
          children: [
            (0, B.jsx)(g, {}),
            (0, B.jsx)(a, {
              id: `messageActions.downloadImage`,
              defaultMessage: `Download image`,
              description: `Context menu action to download the selected message image`,
            }),
          ],
        })),
      (t[6] = r.canDownload),
      (t[7] = r.src),
      (t[8] = c),
      (t[9] = o),
      (t[10] = s),
      (t[11] = f))
    : (f = t[11]);
  let p;
  return (
    t[12] !== u || t[13] !== f
      ? ((p = (0, B.jsxs)(B.Fragment, { children: [u, f] })),
        (t[12] = u),
        (t[13] = f),
        (t[14] = p))
      : (p = t[14]),
    p
  );
}
var z, B;
function V() {
  return (V = e(() => {
    ((z = C()), m(), s(), c(), T(), u(), F(), k(), r(), v(), (B = p()));
  }))();
}
function H(e) {
  let t = (0, U.c)(16),
    {
      reaction: n,
      onSelect: r,
      onMore: o,
      onReply: s,
      reactionsEnabled: c,
      showReactions: u,
    } = e,
    d = c === void 0 || c,
    f = u === void 0 || u,
    p = l(),
    m;
  t[0] !== p || t[1] !== n
    ? ((m = (e) => p.formatMessage(n === e ? G.remove : G.react, { emoji: e })),
      (t[0] = p),
      (t[1] = n),
      (t[2] = m))
    : (m = t[2]);
  let h = m,
    g;
  t[3] !== p ||
  t[4] !== o ||
  t[5] !== r ||
  t[6] !== n ||
  t[7] !== h ||
  t[8] !== d ||
  t[9] !== f
    ? ((g =
        f &&
        (0, W.jsxs)(`div`, {
          className: `flex min-h-8 items-center gap-1`,
          children: [
            R.map((e) =>
              (0, W.jsx)(
                i,
                {
                  className: `size-7 justify-center`,
                  "aria-label": h(e),
                  title: h(e),
                  "aria-pressed": n === e,
                  disabled: !d,
                  color: n === e ? `secondary` : `ghostActive`,
                  radius: `full`,
                  size: `inline`,
                  onClick: () => r(e),
                  children: (0, W.jsx)(N, { emoji: e }),
                },
                e,
              ),
            ),
            (0, W.jsx)(i, {
              className: `size-7 justify-center`,
              "aria-label": p.formatMessage({
                id: `mini.messageReactions.more`,
                defaultMessage: `More reactions`,
                description: `Label for opening the full emoji picker from Mini quick reactions`,
              }),
              color: `ghost`,
              radius: `full`,
              size: `inline`,
              onClick: o,
              disabled: !d,
              children: (0, W.jsx)(b, {}),
            }),
          ],
        })),
      (t[3] = p),
      (t[4] = o),
      (t[5] = r),
      (t[6] = n),
      (t[7] = h),
      (t[8] = d),
      (t[9] = f),
      (t[10] = g))
    : (g = t[10]);
  let _;
  t[11] === s
    ? (_ = t[12])
    : ((_ =
        s == null
          ? null
          : (0, W.jsxs)(i, {
              className: `justify-start`,
              color: `ghostActive`,
              radius: `full`,
              size: `compact`,
              onClick: s,
              children: [
                (0, W.jsx)(w, {}),
                (0, W.jsx)(a, {
                  id: `mini.messageReactions.reply`,
                  defaultMessage: `Reply`,
                  description: `Reply to the selected dot message from Mini's context menu`,
                }),
              ],
            })),
      (t[11] = s),
      (t[12] = _));
  let v;
  return (
    t[13] !== g || t[14] !== _
      ? ((v = (0, W.jsxs)(W.Fragment, { children: [g, _] })),
        (t[13] = g),
        (t[14] = _),
        (t[15] = v))
      : (v = t[15]),
    v
  );
}
var U, W, G;
function K() {
  return (K = e(() => {
    ((U = C()),
      s(),
      c(),
      T(),
      O(),
      L(),
      (W = p()),
      (G = t({
        react: {
          id: `mini.messageReactions.react`,
          defaultMessage: `React with {emoji}`,
          description: `Label for adding the given emoji reaction to a Mini agent message`,
        },
        remove: {
          id: `mini.messageReactions.remove`,
          defaultMessage: `Remove {emoji} reaction`,
          description: `Label for removing the selected emoji reaction from a Mini message`,
        },
      })));
  }))();
}
function re(e) {
  let t = (0, J.c)(41),
    {
      children: n,
      reactions: r,
      reactionPending: i,
      onReact: a,
      onReply: o,
    } = e,
    s = i !== void 0 && i,
    c = l(),
    [u, d] = (0, Y.useState)(null),
    [f, p] = (0, Y.useState)(null),
    [m, h] = (0, Y.useState)(null),
    g = (0, Y.useRef)(null),
    v = (0, Y.useRef)(null),
    y = a != null || o != null,
    b = r.find(ie)?.emoji ?? null,
    x;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (e) => {
        (!e && !document.hasFocus() && (v.current = null),
          d(e ? `quick` : null));
      }),
      (t[0] = x))
    : (x = t[0]);
  let { open: C, handleOpenChange: w } = _(y && u != null, x),
    T;
  t[1] !== a || t[2] !== s
    ? ((T = (e) => {
        (s || a?.(e), d(null));
      }),
      (t[1] = a),
      (t[2] = s),
      (t[3] = T))
    : (T = t[3]);
  let D = T,
    O;
  t[4] !== c || t[5] !== b
    ? ((O = (e) => c.formatMessage(b === e ? Q.remove : Q.react, { emoji: e })),
      (t[4] = c),
      (t[5] = b),
      (t[6] = O))
    : (O = t[6]);
  let k = O,
    A;
  t[7] === f
    ? (A = t[8])
    : ((A =
        f != null &&
        (0, X.jsx)(ee, {
          virtualRef: { current: { getBoundingClientRect: () => f } },
        })),
      (t[7] = f),
      (t[8] = A));
  let j, M;
  t[9] !== y || t[10] !== n
    ? ((j = (e) => {
        (n.props.onContextMenu?.(e),
          !(
            !y ||
            e.defaultPrevented ||
            (e.target instanceof Element && e.target.closest(Z))
          ) &&
            (e.preventDefault(),
            e.stopPropagation(),
            h(q(e.target)),
            p(new DOMRect(e.clientX, e.clientY)),
            d(`quick`)));
      }),
      (M = (e) => {
        if (
          (n.props.onKeyDown?.(e),
          !(
            !y ||
            e.defaultPrevented ||
            (e.target instanceof Element && e.target.closest(Z))
          ) &&
            (e.key === `ContextMenu` || (e.shiftKey && e.key === `F10`)))
        ) {
          (e.preventDefault(), e.stopPropagation(), h(q(e.target)));
          let t = e.currentTarget.getBoundingClientRect();
          (p(new DOMRect(t.left, t.bottom)), d(`quick`));
        }
      }),
      (t[9] = y),
      (t[10] = n),
      (t[11] = j),
      (t[12] = M))
    : ((j = t[11]), (M = t[12]));
  let N;
  t[13] !== n || t[14] !== j || t[15] !== M
    ? ((N = (0, Y.cloneElement)(n, { onContextMenu: j, onKeyDown: M })),
      (t[13] = n),
      (t[14] = j),
      (t[15] = M),
      (t[16] = N))
    : (N = t[16]);
  let P;
  t[17] === c
    ? (P = t[18])
    : ((P = c.formatMessage({
        id: `messageActions.title`,
        defaultMessage: `Message actions`,
        description: `Title of the context menu for reacting or replying to a message`,
      })),
      (t[17] = c),
      (t[18] = P));
  let F = u === `all` ? `top` : `bottom`,
    I,
    L,
    R;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = () => {
        v.current =
          document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;
      }),
      (L = () => {
        v.current = null;
      }),
      (R = (e) => {
        e.preventDefault();
        let t = g.current;
        ((g.current = null), t ? t() : v.current?.focus({ preventScroll: !0 }));
      }),
      (t[19] = I),
      (t[20] = L),
      (t[21] = R))
    : ((I = t[19]), (L = t[20]), (R = t[21]));
  let z;
  t[22] !== D ||
  t[23] !== m ||
  t[24] !== a ||
  t[25] !== o ||
  t[26] !== u ||
  t[27] !== b ||
  t[28] !== k ||
  t[29] !== s
    ? ((z =
        u === `all`
          ? (0, X.jsx)(E, {
              capabilities: {
                emoji: {
                  selectedEmojis: b == null ? [] : [b],
                  getEmojiLabel: k,
                },
              },
              onClear: b == null ? void 0 : () => D(b),
              onSelect: (e) => {
                e.kind === `emoji` && D(e.value);
              },
            })
          : (0, X.jsxs)(X.Fragment, {
              children: [
                (0, X.jsx)(H, {
                  reaction: b,
                  showReactions: a != null,
                  reactionsEnabled: !s,
                  onSelect: D,
                  onMore: () => d(`all`),
                  onReply:
                    o == null
                      ? void 0
                      : () => {
                          ((g.current = o), d(null));
                        },
                }),
                m != null &&
                  (0, X.jsx)(ne, { image: m, onSelect: () => d(null) }),
              ],
            })),
      (t[22] = D),
      (t[23] = m),
      (t[24] = a),
      (t[25] = o),
      (t[26] = u),
      (t[27] = b),
      (t[28] = k),
      (t[29] = s),
      (t[30] = z))
    : (z = t[30]);
  let B;
  t[31] !== F || t[32] !== z || t[33] !== P
    ? ((B = (0, X.jsx)(S, {
        "aria-label": P,
        variant: `menu`,
        size: `content`,
        side: F,
        className: `gap-1 select-none`,
        onOpenAutoFocus: I,
        onInteractOutside: L,
        onCloseAutoFocus: R,
        children: z,
      })),
      (t[31] = F),
      (t[32] = z),
      (t[33] = P),
      (t[34] = B))
    : (B = t[34]);
  let V;
  return (
    t[35] !== w || t[36] !== C || t[37] !== B || t[38] !== A || t[39] !== N
      ? ((V = (0, X.jsxs)(te, {
          open: C,
          onOpenChange: w,
          children: [A, N, B],
        })),
        (t[35] = w),
        (t[36] = C),
        (t[37] = B),
        (t[38] = A),
        (t[39] = N),
        (t[40] = V))
      : (V = t[40]),
    V
  );
}
function ie(e) {
  return e.reacted;
}
function q(e) {
  let t = e instanceof Element ? e.closest(`[data-message-image]`) : null,
    n = t?.querySelector(`img`);
  return n?.getAttribute(`src`)
    ? {
        src: n.currentSrc || n.src,
        alt: n.alt,
        canDownload: t?.dataset.messageImage === `original`,
      }
    : null;
}
var J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((J = C()),
      (Y = f()),
      s(),
      o(),
      x(),
      D(),
      V(),
      K(),
      (X = p()),
      (Z = `input, textarea, select, [contenteditable='true']`),
      (Q = t({
        react: {
          id: `messageActions.react`,
          defaultMessage: `React with {emoji}`,
          description: `Label for adding the given emoji reaction to a message`,
        },
        remove: {
          id: `messageActions.remove`,
          defaultMessage: `Remove {emoji} reaction`,
          description: `Label for removing the selected emoji reaction from a message`,
        },
      })));
  }))();
}
export { K as i, $ as n, H as r, re as t };
//# sourceMappingURL=context-menu-4993bbb62200.js.map
