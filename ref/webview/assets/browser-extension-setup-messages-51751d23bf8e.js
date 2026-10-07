import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BT as t,
  Den as n,
  Din as r,
  Hcn as i,
  Jsn as a,
  Mcn as o,
  Nin as ee,
  Oin as s,
  Qsn as c,
  Rin as l,
  Stn as u,
  Ucn as d,
  Xsn as f,
  Ysn as p,
  cfn as m,
  eln as h,
  i6 as te,
  iin as ne,
  jcn as g,
  jen as re,
  oin as _,
  sfn as v,
  vtt as y,
  xtn as b,
  zT as ie,
} from "./app-shared-122c56612a72.js";
import {
  $bt as x,
  Qo as S,
  Uln as C,
  Vln as ae,
  aa as w,
  ea as oe,
  ext as T,
  ia as E,
  nxt as D,
  ta as O,
  ts as k,
  txt as se,
} from "./app-initial-69cd8dbddec5.js";
function ce(e) {
  return A(P.lexer(e));
}
function A(e) {
  return e
    .filter((e) => e.type !== `html` && e.type !== `image`)
    .map((e) => {
      if (
        e.type === `heading` ||
        e.type === `hr` ||
        e.type === `plugin-description-footnote`
      ) {
        let t = e.raw.trimEnd();
        return {
          type: `paragraph`,
          raw: e.raw,
          text: t,
          tokens: t
            .split(
              `
`,
            )
            .flatMap((e, t) => [
              ...(t === 0
                ? []
                : [
                    {
                      type: `br`,
                      raw: `
`,
                    },
                  ]),
              { type: `text`, raw: e, text: x(e) },
            ]),
        };
      }
      return e.type === `table`
        ? {
            ...e,
            header: e.header.map((e) => ({ ...e, tokens: A(e.tokens) })),
            rows: e.rows.map((e) =>
              e.map((e) => ({ ...e, tokens: A(e.tokens) })),
            ),
          }
        : e.type === `list`
          ? {
              ...e,
              items: e.items.map((e) => {
                let t = A(e.tokens);
                if (e.task) {
                  let n = e.checked ? `[x] ` : `[ ] `,
                    r = t.findIndex((e) => e.type !== `space`),
                    i = t[r];
                  i?.type === `text` || i?.type === `paragraph`
                    ? (t[r] = {
                        ...i,
                        text: n + i.text,
                        tokens: i.tokens
                          ? [{ type: `text`, raw: n, text: n }, ...i.tokens]
                          : void 0,
                      })
                    : t.unshift({ type: `text`, raw: n, text: n });
                }
                return { ...e, task: !1, checked: void 0, tokens: t };
              }),
            }
          : `tokens` in e && e.tokens
            ? { ...e, tokens: A(e.tokens) }
            : e;
    })
    .filter((e) => e.type !== `link` || j(e));
}
function j(e) {
  return `tokens` in e && e.tokens
    ? e.tokens.some(j)
    : !(`text` in e) || typeof e.text != `string`
      ? !1
      : (e.type === `codespan` ? e.text : se(e.text)).trim().length > 0;
}
var M, N, P;
function F() {
  return (F = e(() => {
    (D(),
      T(),
      re(),
      o(),
      c(),
      p(),
      (M = /^ {0,3}\[\^(?:\\[^\s]|[^\s[\]\\])+\]:/),
      (N = { extensions: [a()], mdastExtensions: [f()] }),
      (P = new n({
        gfm: !0,
        breaks: !0,
        extensions: [
          {
            name: `plugin-description-footnote`,
            level: `block`,
            start(e) {
              return /\n {0,3}\[\^(?:\\[^\s]|[^\s[\]\\])+\]:/.exec(e)?.index;
            },
            tokenizer(e) {
              let t = M.exec(e)?.[0];
              if (
                t == null ||
                g(t, N).children[0]?.type !== `footnoteDefinition`
              )
                return;
              let n = e.length;
              for (let t of e.matchAll(
                /\n {0,3}\[\^(?:\\[^\s]|[^\s[\]\\])+\]:/g,
              ))
                if (g(t[0], N).children[0]?.type === `footnoteDefinition`) {
                  n = t.index;
                  break;
                }
              let r = g(e.slice(0, n), N).children[0],
                i =
                  r?.type === `footnoteDefinition`
                    ? r.position?.end.offset
                    : void 0;
              if (i != null)
                return {
                  type: `plugin-description-footnote`,
                  raw: e.slice(0, i),
                };
            },
          },
        ],
      })));
  }))();
}
var I, le;
function L() {
  return (L = e(() => {
    ((I = `_viewport_t3q37_1`), (le = { viewport: I }));
  }))();
}
function R(e) {
  let n = (0, B.c)(53),
    { children: r, openTarget: a } = e,
    o = (0, V.useId)(),
    s = (0, V.useRef)(null),
    c = (0, V.useRef)(null),
    l = (0, V.useRef)(!1),
    d;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = new Set()), (n[0] = d))
    : (d = n[0]);
  let f = (0, V.useRef)(d),
    p = (0, V.useRef)(0),
    m = t(),
    [h, g] = (0, V.useState)(!1),
    [re, _] = (0, V.useState)(!1),
    v = h ? 0.18 : 0.16,
    y = h ? 0.09 : 0.16,
    [b, ie] = (0, V.useState)(null),
    x = b != null && b.full > b.collapsed,
    S;
  n[1] === h
    ? (S = n[2])
    : ((S = (e) => {
        for (let e of f.current) e.removeAttribute(`inert`);
        f.current.clear();
        let t = s.current;
        if (t == null || h) return;
        let n = t.getBoundingClientRect(),
          r = t.offsetHeight === 0 ? 1 : n.height / t.offsetHeight,
          i = n.top + e * r;
        for (let e of t.querySelectorAll(
          `a[href], p, ul, ol, li, blockquote, pre, tr, th, td, [data-plugin-description-table]`,
        )) {
          let t = e.getBoundingClientRect(),
            n = e.matches(`a[href]`) ? t.bottom > i : t.top >= i;
          !e.hasAttribute(`inert`) &&
            n &&
            (e.setAttribute(`inert`, ``), f.current.add(e));
        }
      }),
      (n[1] = h),
      (n[2] = S));
  let C = (0, V.useEffectEvent)(S),
    w;
  n[3] === C
    ? (w = n[4])
    : ((w = () => {
        let e = s.current;
        if (e == null) return;
        let t = () => {
          let t = e.classList.contains(`line-clamp-[15]`);
          e.classList.remove(`line-clamp-[15]`);
          let n = e.scrollHeight,
            r = Array.from(e.querySelectorAll(`pre`), ue);
          for (let { element: e } of r) e.style.overflow = `visible`;
          e.classList.add(`line-clamp-[15]`);
          let i = e.clientHeight;
          if (e.querySelector(`table`) != null) {
            let t = e.querySelector(`[data-markdown-text-style]`),
              n = Number.parseFloat(getComputedStyle(t ?? e).lineHeight);
            Number.isFinite(n) && (i = Math.min(i, n * 15));
          }
          t || e.classList.remove(`line-clamp-[15]`);
          for (let { element: e, style: t } of r)
            t == null ? e.removeAttribute(`style`) : e.setAttribute(`style`, t);
          (ie((e) =>
            e?.full === n && e.collapsed === i ? e : { full: n, collapsed: i },
          ),
            C(i));
        };
        t();
        let n = new ResizeObserver(t);
        return (n.observe(e), () => n.disconnect());
      }),
      (n[3] = C),
      (n[4] = w));
  let T;
  (n[5] === r ? (T = n[6]) : ((T = [r]), (n[5] = r), (n[6] = T)),
    (0, V.useLayoutEffect)(w, T));
  let E;
  n[7] !== b || n[8] !== C
    ? ((E = () => {
        b != null && C(b.collapsed);
      }),
      (n[7] = b),
      (n[8] = C),
      (n[9] = E))
    : (E = n[9]);
  let D;
  (n[10] !== b || n[11] !== h
    ? ((D = [b, h]), (n[10] = b), (n[11] = h), (n[12] = D))
    : (D = n[12]),
    (0, V.useLayoutEffect)(E, D));
  let O;
  n[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = () => {
        let e = c.current;
        l.current &&
          e != null &&
          e.scrollIntoView({
            block: `nearest`,
            inline: `nearest`,
            behavior: `instant`,
          });
      }),
      (n[13] = O))
    : (O = n[13]);
  let k = O,
    A = re || void 0,
    j;
  n[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = i(`overflow-clip`, le.viewport)), (n[14] = j))
    : (j = n[14]);
  let M = (h ? b?.full : b?.collapsed) ?? `auto`,
    N = h || !x ? 1 : 0,
    P;
  n[15] !== M || n[16] !== N
    ? ((P = { height: M, "--description-fade": N }),
      (n[15] = M),
      (n[16] = N),
      (n[17] = P))
    : (P = n[17]);
  let F = m ? 0 : v,
    I;
  n[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = [0.22, 1, 0.36, 1]), (n[18] = I))
    : (I = n[18]);
  let L = m ? 0 : y,
    R;
  n[19] === L ? (R = n[20]) : ((R = { duration: L }), (n[19] = L), (n[20] = R));
  let z;
  n[21] !== F || n[22] !== R
    ? ((z = { duration: F, ease: I, "--description-fade": R }),
      (n[21] = F),
      (n[22] = R),
      (n[23] = z))
    : (z = n[23]);
  let U;
  n[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = () => {
        let e = p.current;
        ne.postRender(() => {
          e === p.current && (k(), (l.current = !1), _(!1));
        });
      }),
      (n[24] = U))
    : (U = n[24]);
  let W = b == null && `line-clamp-[15]`,
    G;
  n[25] === W ? (G = n[26]) : ((G = i(W)), (n[25] = W), (n[26] = G));
  let K;
  n[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = { kind: `small` }), (n[27] = K))
    : (K = n[27]);
  let q;
  n[28] === r ? (q = n[29]) : ((q = ce(r)), (n[28] = r), (n[29] = q));
  let J;
  n[30] === a
    ? (J = n[31])
    : ((J = () => ({
        ...de,
        a: (e) => {
          let { children: t, href: n, title: r } = e;
          return n
            ? (0, H.jsx)(ae, {
                className: `hover:opacity-70 focus-visible:opacity-70`,
                href: n,
                title: r,
                initiator: `markdown_link_click`,
                openTarget: a,
                underline: `always`,
                children: t,
              })
            : (0, H.jsx)(H.Fragment, { children: t });
        },
      })),
      (n[30] = a),
      (n[31] = J));
  let Y;
  n[32] !== q || n[33] !== J
    ? ((Y = (0, H.jsx)(oe, {
        textStyle: K,
        renderText: se,
        tokens: q,
        getDefaultComponents: J,
      })),
      (n[32] = q),
      (n[33] = J),
      (n[34] = Y))
    : (Y = n[34]);
  let X;
  n[35] !== G || n[36] !== Y
    ? ((X = (0, H.jsx)(`div`, { ref: s, className: G, children: Y })),
      (n[35] = G),
      (n[36] = Y),
      (n[37] = X))
    : (X = n[37]);
  let Z;
  n[38] !== o || n[39] !== P || n[40] !== z || n[41] !== X
    ? ((Z = (0, H.jsx)(u.div, {
        id: o,
        className: j,
        initial: !1,
        animate: P,
        transition: z,
        onUpdate: k,
        onAnimationComplete: U,
        children: X,
      })),
      (n[38] = o),
      (n[39] = P),
      (n[40] = z),
      (n[41] = X),
      (n[42] = Z))
    : (Z = n[42]);
  let Q;
  n[43] !== o || n[44] !== v || n[45] !== x || n[46] !== h || n[47] !== m
    ? ((Q =
        x || h
          ? (0, H.jsxs)(`button`, {
              ref: c,
              className: `mt-4 flex cursor-interaction scroll-my-4 items-center gap-1 text-sm text-secondary select-none hover:underline`,
              type: `button`,
              "aria-controls": o,
              "aria-expanded": h,
              onClick: () => {
                ((p.current += 1), _(!0), (l.current = h), g(!h));
              },
              children: [
                h
                  ? (0, H.jsx)(ee, {
                      id: `plugins.description.showLess`,
                      defaultMessage: `Show less`,
                      description: `Short text button on a plugin detail page that lets the user collapse an expanded description to its first 15 displayed lines.`,
                    })
                  : (0, H.jsx)(ee, {
                      id: `plugins.description.showMore`,
                      defaultMessage: `Show more`,
                      description: `Short text button on a plugin detail page that lets the user reveal the rest of a description longer than 15 displayed lines.`,
                    }),
                (0, H.jsx)(u.span, {
                  "aria-hidden": !0,
                  initial: !1,
                  animate: { rotate: h ? 180 : 0 },
                  transition: { duration: m ? 0 : v, ease: [0.22, 1, 0.36, 1] },
                  children: (0, H.jsx)(te, {}),
                }),
              ],
            })
          : null),
      (n[43] = o),
      (n[44] = v),
      (n[45] = x),
      (n[46] = h),
      (n[47] = m),
      (n[48] = Q))
    : (Q = n[48]);
  let $;
  return (
    n[49] !== Z || n[50] !== Q || n[51] !== A
      ? (($ = (0, H.jsxs)(`div`, {
          "data-plugin-description-transitioning": A,
          children: [Z, Q],
        })),
        (n[49] = Z),
        (n[50] = Q),
        (n[51] = A),
        (n[52] = $))
      : ($ = n[52]),
    $
  );
}
function ue(e) {
  return { element: e, style: e.getAttribute(`style`) };
}
function z(e) {
  let t = (0, B.c)(7),
    { children: n } = e,
    r = l(),
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = r.formatMessage({
        id: `plugins.description.table`,
        defaultMessage: `Description table`,
        description: `Accessible label for a horizontally scrollable Markdown table in a plugin description.`,
      })),
      (t[0] = r),
      (t[1] = i));
  let a;
  t[2] === n
    ? (a = t[3])
    : ((a = (0, H.jsx)(S, { children: n })), (t[2] = n), (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, H.jsx)(`div`, {
          className: `my-3 max-w-full overflow-x-auto`,
          role: `region`,
          "aria-label": i,
          tabIndex: 0,
          "data-plugin-description-table": !0,
          children: a,
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
var B, V, H, de;
function U() {
  return (U = e(() => {
    ((B = v()),
      d(),
      D(),
      _(),
      b(),
      (V = m()),
      s(),
      C(),
      y(),
      ie(),
      w(),
      O(),
      k(),
      F(),
      L(),
      (H = h()),
      (de = {
        ...E({ allowWideBlocks: !1, mediaComponent: void 0 }),
        img: () => null,
        table: z,
        p: ({ children: e }) =>
          (0, H.jsx)(`p`, {
            className: `my-2 font-content`,
            dir: `auto`,
            children: e,
          }),
        pre: ({ children: e }) =>
          (0, H.jsx)(`pre`, {
            className: `my-3 overflow-x-auto rounded-lg bg-token-text-code-block-background p-3 [&>code]:rounded-none [&>code]:bg-transparent [&>code]:p-0`,
            children: e,
          }),
        code: ({ children: e, inline: t }) =>
          t
            ? (0, H.jsx)(`span`, {
                className: `inline-markdown`,
                "data-markdown-copy": `inline-code`,
                dir: `ltr`,
                children: e,
              })
            : (0, H.jsx)(`code`, {
                className: `font-mono text-sm`,
                children: e,
              }),
      }));
  }))();
}
function W(e) {
  return q[e]?.description ?? K.browserExtensionDescription;
}
function G(e) {
  return q[e]?.name ?? K.browserExtensionName;
}
var K, q;
function J() {
  return (J = e(() => {
    (s(),
      (K = r({
        browserExtensionDescription: {
          id: `plugins.installModal.browserExtension.description`,
          defaultMessage: `Install this extension to connect ChatGPT to your browser`,
          description: `Description for the required Chromium browser extension in the plugin finish setup modal`,
        },
        browserExtensionName: {
          id: `plugins.browserExtension.name`,
          defaultMessage: `ChatGPT browser extension`,
          description: `Name of the ChatGPT extension for a Chromium browser`,
        },
        chromeBrowserExtensionDescription: {
          id: `plugins.installModal.codexChrome.description`,
          defaultMessage: `Install this extension in Chrome to connect ChatGPT to your browser`,
          description: `Description for the required Chrome browser extension in the plugin finish setup modal`,
        },
        chromeBrowserExtensionName: {
          id: `plugins.browserExtension.chrome.name`,
          defaultMessage: `ChatGPT for Chrome`,
          description: `Name of the ChatGPT extension for Chrome`,
        },
        edgeBrowserExtensionName: {
          id: `plugins.browserExtension.edge.name`,
          defaultMessage: `ChatGPT for Edge`,
          description: `Name of the ChatGPT extension for Edge`,
        },
        edgeBrowserExtensionDescription: {
          id: `plugins.installModal.edgeBrowserExtension.description`,
          defaultMessage: `Install this extension in Edge to connect ChatGPT to your browser`,
          description: `Description for the required Edge browser extension in the plugin finish setup modal`,
        },
      })),
      (q = {
        chrome: {
          description: K.chromeBrowserExtensionDescription,
          name: K.chromeBrowserExtensionName,
        },
        edge: {
          description: K.edgeBrowserExtensionDescription,
          name: K.edgeBrowserExtensionName,
        },
      }));
  }))();
}
export { U as a, R as i, G as n, J as r, W as t };
//# sourceMappingURL=browser-extension-setup-messages-51751d23bf8e.js.map
