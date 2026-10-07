import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  ME as n,
  MS as r,
  NS as i,
  Nin as a,
  Oin as o,
  PE as s,
  Tx as c,
  Ucn as l,
  cfn as u,
  eln as d,
  sfn as f,
  wx as p,
} from "./app-shared-122c56612a72.js";
import {
  Ka as m,
  nc as h,
  qa as g,
  tc as _,
} from "./app-initial-69cd8dbddec5.js";
function v(e) {
  let i = (0, x.c)(46),
    {
      children: o,
      collapsedLineCount: s,
      collapseIndicator: l,
      isAeonFormatted: u,
      text: d,
    } = e,
    f = s === void 0 ? w : s,
    p = l === void 0 ? `ellipsis` : l,
    g = u !== void 0 && u,
    _;
  i[0] !== f || i[1] !== d
    ? ((_ = { text: d, collapsedLineCount: f, fallbackFontSizePx: 13 }),
      (i[0] = f),
      (i[1] = d),
      (i[2] = _))
    : (_ = i[2]);
  let {
      setTextContentMeasurementRef: v,
      collapseState: k,
      handleToggleExpansion: A,
    } = c(_),
    j = k === `collapsed`,
    M = j && p === `ellipsis` && f > 2,
    N = f - +!!M,
    P = (0, S.useRef)(null),
    F;
  i[3] !== N || i[4] !== j
    ? ((F = () => {
        if (!j) return;
        let e = P.current,
          t = e?.firstElementChild;
        if (e == null || t == null) return;
        let n = () => {
          let t = Number.parseFloat(window.getComputedStyle(e).lineHeight);
          if (!Number.isFinite(t)) return;
          let n = e.getBoundingClientRect(),
            r = e.offsetHeight === 0 ? 1 : n.height / e.offsetHeight,
            i = Math.ceil(t * N);
          for (let t of e.querySelectorAll(E)) {
            let e = t.getBoundingClientRect(),
              a = (e.top - n.top) / r,
              o = (e.bottom - n.top) / r;
            a < i && o > i && (i = Math.ceil(o));
          }
          e.style.maxHeight = `${i}px`;
        };
        n();
        let r = new ResizeObserver(n);
        r.observe(t);
        let i = new MutationObserver(n);
        return (
          i.observe(t, { childList: !0, subtree: !0 }),
          () => {
            (r.disconnect(), i.disconnect());
          }
        );
      }),
      (i[3] = N),
      (i[4] = j),
      (i[5] = F))
    : (F = i[5]);
  let I;
  (i[6] !== N || i[7] !== j || i[8] !== d
    ? ((I = [N, j, d]), (i[6] = N), (i[7] = j), (i[8] = d), (i[9] = I))
    : (I = i[9]),
    (0, S.useLayoutEffect)(F, I));
  let L;
  i[10] === j
    ? (L = i[11])
    : ((L = () => {
        if (!j) return;
        let e = P.current;
        if (e == null) return;
        let t =
            typeof IntersectionObserver > `u`
              ? null
              : new IntersectionObserver(
                  (e) => {
                    for (let t of e)
                      n.has(t.target) &&
                        y(
                          t.target,
                          t.isIntersecting &&
                            (t.target.matches(D)
                              ? t.intersectionRatio > 0
                              : t.intersectionRatio >= 1),
                          n.get(t.target) ?? null,
                        );
                  },
                  { root: e, rootMargin: `0px`, threshold: [2 ** -52, 1] },
                ),
          n = new Map(),
          r = () => {
            for (let r of n.keys())
              e.contains(r) || (t?.unobserve(r), n.delete(r));
            for (let r of e.querySelectorAll(O)) {
              if (n.has(r) || r.hasAttribute(`inert`)) continue;
              let i = r.getAttribute(`aria-hidden`);
              (n.set(r, i), y(r, t == null && b(r, e), i), t?.observe(r));
            }
          };
        r();
        let i = new MutationObserver(r);
        return (
          i.observe(e, { childList: !0, subtree: !0 }),
          () => {
            (t?.disconnect(), i.disconnect());
            for (let [e, t] of n) y(e, !0, t);
          }
        );
      }),
      (i[10] = j),
      (i[11] = L));
  let R;
  (i[12] !== f || i[13] !== j || i[14] !== d
    ? ((R = [f, j, d]), (i[12] = f), (i[13] = j), (i[14] = d), (i[15] = R))
    : (R = i[15]),
    (0, S.useEffect)(L, R));
  let z;
  i[16] !== A || i[17] !== j || i[18] !== d
    ? ((z = (e) => {
        if (((P.current = e), e != null))
          return h(e, { highlight: `text`, text: d, reveal: j ? A : void 0 });
      }),
      (i[16] = A),
      (i[17] = j),
      (i[18] = d),
      (i[19] = z))
    : (z = i[19]);
  let B = j && `overflow-hidden`,
    V = j && p === `fade` && `mask-b-from-80% mask-b-to-100%`,
    H;
  i[20] !== B || i[21] !== V
    ? ((H = t(B, V)), (i[20] = B), (i[21] = V), (i[22] = H))
    : (H = i[22]);
  let U;
  i[23] !== N || i[24] !== j
    ? ((U = j ? { maxHeight: `${N}lh` } : void 0),
      (i[23] = N),
      (i[24] = j),
      (i[25] = U))
    : (U = i[25]);
  let W;
  i[26] !== o || i[27] !== v
    ? ((W = (0, C.jsx)(`div`, { ref: v, children: o })),
      (i[26] = o),
      (i[27] = v),
      (i[28] = W))
    : (W = i[28]);
  let G;
  i[29] !== H || i[30] !== U || i[31] !== W || i[32] !== z
    ? ((G = (0, C.jsx)(m.Provider, {
        value: !0,
        children: (0, C.jsx)(`div`, {
          ref: z,
          className: H,
          style: U,
          children: W,
        }),
      })),
      (i[29] = H),
      (i[30] = U),
      (i[31] = W),
      (i[32] = z),
      (i[33] = G))
    : (G = i[33]);
  let K;
  i[34] === M
    ? (K = i[35])
    : ((K = M
        ? (0, C.jsx)(`span`, {
            "aria-hidden": `true`,
            className: `block`,
            children: T,
          })
        : null),
      (i[34] = M),
      (i[35] = K));
  let q;
  i[36] !== G || i[37] !== K
    ? ((q = (0, C.jsxs)(`div`, {
        className: `relative w-full min-w-0 text-size-chat leading-relaxed`,
        children: [G, K],
      })),
      (i[36] = G),
      (i[37] = K),
      (i[38] = q))
    : (q = i[38]);
  let J;
  i[39] !== k || i[40] !== A || i[41] !== g
    ? ((J =
        k === `uncollapsible`
          ? null
          : (0, C.jsxs)(n, {
              className: t(
                `mt-1.5 self-start text-size-chat`,
                !g && `text-codex-description`,
              ),
              "aria-expanded": k === `expanded`,
              "data-thread-find-skip": !0,
              color: g ? `ghostUserMessage` : `ghostMuted`,
              onClick: A,
              size: `inline`,
              children: [
                (0, C.jsx)(`span`, {
                  children:
                    k === `expanded`
                      ? (0, C.jsx)(a, {
                          id: `codex.userMessage.showLess`,
                          defaultMessage: `Show less`,
                          description: `Button label for collapsing an expanded user message`,
                        })
                      : (0, C.jsx)(a, {
                          id: `codex.userMessage.showMore`,
                          defaultMessage: `Show more`,
                          description: `Button label for expanding a truncated user message`,
                        }),
                }),
                (0, C.jsx)(r, {
                  className:
                    k === `expanded` ? `icon-2xs rotate-180` : `icon-2xs`,
                }),
              ],
            })),
      (i[39] = k),
      (i[40] = A),
      (i[41] = g),
      (i[42] = J))
    : (J = i[42]);
  let Y;
  return (
    i[43] !== q || i[44] !== J
      ? ((Y = (0, C.jsxs)(`div`, {
          className: `flex flex-col items-end gap-1`,
          children: [q, J],
        })),
        (i[43] = q),
        (i[44] = J),
        (i[45] = Y))
      : (Y = i[45]),
    Y
  );
}
function y(e, t, n) {
  (e.toggleAttribute(`inert`, !t),
    t
      ? n == null
        ? e.removeAttribute(`aria-hidden`)
        : e.setAttribute(`aria-hidden`, n)
      : e.setAttribute(`aria-hidden`, `true`));
}
function b(e, t) {
  let n = e.getBoundingClientRect(),
    r = t.getBoundingClientRect();
  return e.matches(D)
    ? Math.min(n.right, r.right) > Math.max(n.left, r.left) &&
        Math.min(n.bottom, r.bottom) > Math.max(n.top, r.top)
    : n.top >= r.top &&
        n.right <= r.right &&
        n.bottom <= r.bottom &&
        n.left >= r.left;
}
var x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    ((x = f()),
      l(),
      (S = u()),
      o(),
      _(),
      s(),
      p(),
      i(),
      g(),
      (C = d()),
      (w = 20),
      (T = `…`),
      (E = `[data-markdown-copy="code-block"]`),
      (D = `a[href], area[href]`),
      (O = `a[href], area[href], button, input, select, textarea, summary, audio[controls], video[controls], iframe, [contenteditable]:not([contenteditable="false"]), [tabindex]:not([tabindex="-1"])`));
  }))();
}
export { k as n, v as t };
//# sourceMappingURL=collapsible-user-message-content-aa312a76b878.js.map
