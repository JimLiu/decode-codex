import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  R9t as i,
  Rin as a,
  Ucn as o,
  W9t as s,
  _C as c,
  cfn as l,
  eln as u,
  sfn as d,
  vC as f,
} from "./app-shared-122c56612a72.js";
import {
  $$ as p,
  $d as m,
  F$ as h,
  Hl as g,
  P$ as _,
  Q$ as v,
  R$ as y,
  Ul as b,
  Uo as x,
  Vo as S,
  X$ as C,
  Z$ as w,
  _l as T,
  e1 as ee,
  ef as E,
  qo as D,
  vl as O,
} from "./app-initial-69cd8dbddec5.js";
import { n as te, t as k } from "./writing-block-theme-61c0ed2a12ed.js";
import { n as ne, t as A } from "./writing-block-editor-styles-90146127a9c9.js";
import {
  D as j,
  E as M,
  T as N,
  n as P,
  r as F,
  t as re,
  w as ie,
} from "./preview-e82ba5bea81b.js";
import { a as I, r as L } from "./layout-239faa7faa69.js";
import { n as R, t as z } from "./editor.module-7f2d4f30504f.js";
import { i as B, n as V, r as H, t as U } from "./images-70988b9aa940.js";
function W(e) {
  let t = (0, Y.c)(18),
    { document: r, pageId: i, blockIndex: a, onOpen: o } = e,
    s = (0, X.useRef)(null);
  if (r.units.every(G)) {
    let e;
    t[0] === o ? (e = t[1]) : ((e = () => o(null)), (t[0] = o), (t[1] = e));
    let a;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, Z.jsx)(m, {
          className: `min-h-0 flex-1 select-none`,
          children: (0, Z.jsx)(`span`, {
            role: `status`,
            children: (0, Z.jsx)(n, {
              id: `codex.page.preview.empty`,
              defaultMessage: `This page is empty`,
              description: `Shown in a hover preview when the referenced Page has no document content`,
            }),
          }),
        })),
        (t[2] = a))
      : (a = t[2]);
    let s;
    return (
      t[3] !== r.title || t[4] !== i || t[5] !== e
        ? ((s = (0, Z.jsx)(x, {
            pageId: i,
            title: r.title,
            onOpen: e,
            children: a,
          })),
          (t[3] = r.title),
          (t[4] = i),
          (t[5] = e),
          (t[6] = s))
        : (s = t[6]),
      s
    );
  }
  let c;
  t[7] === o
    ? (c = t[8])
    : ((c = () => o(s.current?.() ?? null)), (t[7] = o), (t[8] = c));
  let l;
  t[9] !== a || t[10] !== r.units || t[11] !== i
    ? ((l = (0, Z.jsx)(J, {
        pageId: i,
        units: r.units,
        blockIndex: a,
        getVisibleBlockRef: s,
      })),
      (t[9] = a),
      (t[10] = r.units),
      (t[11] = i),
      (t[12] = l))
    : (l = t[12]);
  let u;
  return (
    t[13] !== r.title || t[14] !== i || t[15] !== c || t[16] !== l
      ? ((u = (0, Z.jsx)(x, {
          pageId: i,
          title: r.title,
          onOpen: c,
          children: l,
        })),
        (t[13] = r.title),
        (t[14] = i),
        (t[15] = c),
        (t[16] = l),
        (t[17] = u))
      : (u = t[17]),
    u
  );
}
function G(e) {
  return e.kind === `markdown` && e.markdown.trim() === ``;
}
function K(e) {
  let t = (0, Y.c)(9),
    { ref: n, document: r, pageId: i, imagesActive: a } = e,
    o = a === void 0 || a,
    s;
  t[0] === r ? (s = t[1]) : ((s = q(r)), (t[0] = r), (t[1] = s));
  let c = s,
    l;
  t[2] !== o || t[3] !== i || t[4] !== c
    ? ((l = (0, Z.jsx)(J, {
        pageId: i,
        units: c,
        thumbnail: !0,
        imagesActive: o,
      })),
      (t[2] = o),
      (t[3] = i),
      (t[4] = c),
      (t[5] = l))
    : (l = t[5]);
  let u;
  return (
    t[6] !== n || t[7] !== l
      ? ((u = (0, Z.jsx)(`div`, {
          ref: n,
          "aria-hidden": !0,
          className: `h-full min-h-0 overflow-hidden select-none`,
          inert: !0,
          children: l,
        })),
        (t[6] = n),
        (t[7] = l),
        (t[8] = u))
      : (u = t[8]),
    u
  );
}
function q(e) {
  let t = 32768,
    n = [];
  for (let r of e.units.slice(0, 32)) {
    if (t <= 0) break;
    (n.push({ ...r, markdown: r.markdown.slice(0, t) }),
      (t -= r.markdown.length));
  }
  return n;
}
function J(e) {
  let n = (0, Y.c)(53),
    {
      pageId: r,
      units: o,
      blockIndex: s,
      getVisibleBlockRef: l,
      thumbnail: u,
      imagesActive: d,
    } = e,
    f = u !== void 0 && u,
    p = d === void 0 || d,
    m = a(),
    g = (0, X.useId)(),
    y;
  n[0] === g ? (y = n[1]) : ((y = () => new ie(g)), (n[0] = g), (n[1] = y));
  let [b] = (0, X.useState)(y),
    [x] = (0, X.useState)(oe),
    [S] = (0, X.useState)(ae),
    w = (0, X.useRef)(null),
    E,
    D,
    O,
    k;
  n[2] !== s || n[3] !== m.formatMessage || n[4] !== f || n[5] !== o
    ? ((k = C(m.formatMessage)),
      (O = !f && s == null ? o.slice(0, Q) : o),
      (E = _(k.parse(``), O, k)),
      (D = O.length < o.length),
      D &&
        (E.lastChild?.type.name === `list` ||
          E.lastChild?.type.name === `ordered_list`) &&
        (E.childCount > 1
          ? (E = E.cut(0, E.content.size - E.lastChild.nodeSize))
          : ((E = _(k.parse(``), o, k)), (D = !1))),
      (n[2] = s),
      (n[3] = m.formatMessage),
      (n[4] = f),
      (n[5] = o),
      (n[6] = E),
      (n[7] = D),
      (n[8] = O),
      (n[9] = k))
    : ((E = n[6]), (D = n[7]), (O = n[8]), (k = n[9]));
  let A;
  n[10] !== s ||
  n[11] !== b ||
  n[12] !== E ||
  n[13] !== l ||
  n[14] !== D ||
  n[15] !== x ||
  n[16] !== O ||
  n[17] !== m ||
  n[18] !== k ||
  n[19] !== S ||
  n[20] !== f ||
  n[21] !== o
    ? ((A = (e) => {
        let t = w.current;
        if (t == null || e == null) return;
        let n = f ? Math.min(4, E.childCount) : E.childCount,
          r = () => {
            if (n === E.childCount) return E;
            let e = 0;
            for (let t = 0; t < n; t++) e += E.child(t).nodeSize;
            return E.cut(0, e);
          },
          a = re(t, r(), {
            checkboxes: b,
            plugins: [
              S.createPlugin(k.schema()),
              x.plugin,
              new i({
                props: {
                  nodeViews: {
                    [v]: (e) => {
                      let { title: n } = ee.parse(e.attrs),
                        r = t.ownerDocument.createElement(`div`);
                      return (
                        (r.className = `text-sm text-secondary`),
                        (r.textContent = m.formatMessage(
                          {
                            id: `codex.page.preview.visualization`,
                            defaultMessage: `{title} — open the page to interact`,
                            description: `Placeholder for an interactive visualization in a Page hover preview; title is the visualization title`,
                          },
                          { title: n },
                        )),
                        { dom: r }
                      );
                    },
                  },
                },
              }),
            ],
          });
        if (f) {
          let i = () => {
            let i = t.offsetWidth;
            if (i > 0 && e.clientWidth > 0) {
              let o = e.clientWidth / i;
              t.style.transform = `scale(${o})`;
              let s = parseFloat(getComputedStyle(t).paddingBottom) || 0;
              for (
                ;
                n < E.childCount && (t.scrollHeight - s) * o < e.clientHeight;

              )
                ((n = Math.min(E.childCount, n * 2)), F(a, r()));
            }
          };
          i();
          let o = new ResizeObserver(i);
          return (
            o.observe(e),
            o.observe(t),
            () => {
              (o.disconnect(), a.destroy());
            }
          );
        }
        let c = h(E, k, D ? O.length : o.length),
          u;
        (D &&
          (u = requestAnimationFrame(() => {
            u = requestAnimationFrame(() => {
              let e = _(k.parse(``), o, k);
              (F(a, e), (c = h(e, k, o.length)));
            });
          })),
          l != null &&
            (l.current = () => {
              if (e.scrollTop === 0) return null;
              let t =
                  e.getBoundingClientRect().top +
                  parseFloat(getComputedStyle(e).paddingTop) *
                    (e.currentCSSZoom || 1),
                n = c.findIndex((e) => {
                  let n = e == null ? null : L(a, e.from);
                  return (
                    n instanceof HTMLElement &&
                    n.getBoundingClientRect().bottom > t
                  );
                });
              return n < 0 ? null : n;
            }));
        let d = s == null ? null : c[s],
          p = d == null ? null : L(a, d.from),
          g = t.style.paddingBottom,
          y;
        if (p instanceof HTMLElement) {
          let n = parseFloat(getComputedStyle(t).paddingBottom) || 0,
            r = () => {
              let r = e.currentCSSZoom || 1,
                i = getComputedStyle(e),
                a = parseFloat(i.paddingTop),
                o = p.getBoundingClientRect().top,
                s = Math.max(
                  n,
                  e.clientHeight -
                    a -
                    parseFloat(i.paddingBottom) -
                    (t.getBoundingClientRect().bottom - o) / r +
                    (parseFloat(getComputedStyle(t).paddingBottom) || 0),
                );
              ((t.style.paddingBottom = `${s}px`),
                e.scrollTo({
                  top:
                    e.scrollTop +
                    (p.getBoundingClientRect().top -
                      e.getBoundingClientRect().top) /
                      r -
                    a,
                }));
            };
          r();
          let i = new ResizeObserver(r);
          (i.observe(t), i.observe(e));
          let a = new AbortController();
          y = () => {
            (i.disconnect(), a.abort());
          };
          for (let t of [`wheel`, `pointerdown`, `keydown`])
            e.addEventListener(t, y, { passive: !0, signal: a.signal });
        } else e.scrollTo({ top: 0 });
        return () => {
          (u != null && cancelAnimationFrame(u),
            l != null && (l.current = null),
            y?.(),
            (t.style.paddingBottom = g),
            a.destroy());
        };
      }),
      (n[10] = s),
      (n[11] = b),
      (n[12] = E),
      (n[13] = l),
      (n[14] = D),
      (n[15] = x),
      (n[16] = O),
      (n[17] = m),
      (n[18] = k),
      (n[19] = S),
      (n[20] = f),
      (n[21] = o),
      (n[22] = A))
    : (A = n[22]);
  let j = A,
    N = f ? `w-md origin-top-left p-8` : `px-0`,
    P;
  n[23] === N ? (P = n[24]) : ((P = t(ne.root, N)), (n[23] = N), (n[24] = P));
  let I;
  n[25] === P
    ? (I = n[26])
    : ((I = (0, Z.jsx)(`div`, { ref: w, className: P, style: te })),
      (n[25] = P),
      (n[26] = I));
  let R;
  n[27] === b
    ? (R = n[28])
    : ((R = (0, Z.jsx)(M, { editable: !1, registry: b })),
      (n[27] = b),
      (n[28] = R));
  let B;
  n[29] === S
    ? (B = n[30])
    : ((B = (0, Z.jsx)(T, { registry: S })), (n[29] = S), (n[30] = B));
  let V;
  n[31] !== x || n[32] !== p || n[33] !== r
    ? ((V = (0, Z.jsx)(U, { pageId: r, registry: x, active: p })),
      (n[31] = x),
      (n[32] = p),
      (n[33] = r),
      (n[34] = V))
    : (V = n[34]);
  let H;
  n[35] !== V || n[36] !== I || n[37] !== R || n[38] !== B
    ? ((H = (0, Z.jsxs)(Z.Fragment, { children: [I, R, B, V] })),
      (n[35] = V),
      (n[36] = I),
      (n[37] = R),
      (n[38] = B),
      (n[39] = H))
    : (H = n[39]);
  let W = H;
  if (f) {
    let e;
    n[40] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = t(z.PageDocumentTheme, `h-full overflow-hidden`)), (n[40] = e))
      : (e = n[40]);
    let r;
    return (
      n[41] !== W || n[42] !== j
        ? ((r = (0, Z.jsx)(`div`, { ref: j, className: e, children: W })),
          (n[41] = W),
          (n[42] = j),
          (n[43] = r))
        : (r = n[43]),
      r
    );
  }
  let G;
  n[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = t(
        z.PageDocumentTheme,
        `relative grid min-h-0 flex-1 overflow-hidden`,
      )),
      (n[44] = G))
    : (G = n[44]);
  let K;
  n[45] === m
    ? (K = n[46])
    : ((K = m.formatMessage({
        id: `codex.page.preview.content`,
        defaultMessage: `Page content`,
        description: `Accessible label for the scrollable document in a Page hover preview`,
      })),
      (n[45] = m),
      (n[46] = K));
  let q;
  n[47] !== j || n[48] !== K
    ? ((q = { "aria-label": K, ref: j, role: `region`, tabIndex: 0 }),
      (n[47] = j),
      (n[48] = K),
      (n[49] = q))
    : (q = n[49]);
  let J;
  return (
    n[50] !== W || n[51] !== q
      ? ((J = (0, Z.jsx)(c, {
          className: G,
          fade: `mask`,
          scrollClassName: `min-h-0 overflow-auto overscroll-contain p-5`,
          scrollProps: q,
          children: W,
        })),
        (n[50] = W),
        (n[51] = q),
        (n[52] = J))
      : (J = n[52]),
    J
  );
}
function ae() {
  return new g();
}
function oe() {
  return new H();
}
var Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((Y = d()),
      A(),
      k(),
      o(),
      s(),
      (X = l()),
      r(),
      E(),
      f(),
      O(),
      b(),
      j(),
      N(),
      S(),
      y(),
      w(),
      I(),
      P(),
      p(),
      D(),
      B(),
      V(),
      R(),
      (Z = u()),
      (Q = 32));
  }))();
}
export { K as n, $ as r, W as t };
//# sourceMappingURL=document-baf329830b4f.js.map
