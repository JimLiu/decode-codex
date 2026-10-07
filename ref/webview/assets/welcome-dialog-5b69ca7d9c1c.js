import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  KS as n,
  M2 as r,
  ME as i,
  N2 as a,
  Nin as o,
  Oin as s,
  PE as c,
  US as l,
  WS as u,
  YS as d,
  ZS as f,
  cfn as p,
  eC as m,
  eln as h,
  sfn as g,
  tC as _,
} from "./app-shared-122c56612a72.js";
import { Js as v, Ys as y } from "./app-primary-1a9a7a89414a.js";
var b;
function x() {
  return (x = e(() => {
    b =
      `` +
      new URL(
        `browser-extension-install-background-76b8a5def430.png`,
        import.meta.url,
      ).href;
  }))();
}
function S(e) {
  let a = (0, C.c)(30),
    { browserFamily: s, onClose: c, onDismiss: d, onTryIt: p } = e,
    h = (0, w.useRef)(null),
    g;
  a[0] === s ? (g = a[1]) : ((g = r(s)), (a[0] = s), (a[1] = g));
  let _ = g;
  if (_ == null) return null;
  let y;
  a[2] !== c || a[3] !== d
    ? ((y = (e) => {
        e || ((h.current = d), c());
      }),
      (a[2] = c),
      (a[3] = d),
      (a[4] = y))
    : (y = a[4]);
  let x;
  a[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = {
        onCloseAutoFocus: (e) => {
          (e.preventDefault(), h.current?.());
        },
      }),
      (a[5] = x))
    : (x = a[5]);
  let S;
  a[6] !== c || a[7] !== p
    ? ((S = (e) => {
        (e.preventDefault(), (h.current = p), c());
      }),
      (a[6] = c),
      (a[7] = p),
      (a[8] = S))
    : (S = a[8]);
  let E;
  a[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, T.jsx)(`img`, {
        className: `size-full object-cover`,
        alt: ``,
        src: b,
      })),
      (a[9] = E))
    : (E = a[9]);
  let D;
  a[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, T.jsx)(`span`, {
        className: `flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-3xl border border-default bg-surface-elevated text-default`,
        children: (0, T.jsx)(v, { className: `size-11` }),
      })),
      (a[10] = D))
    : (D = a[10]);
  let O;
  a[11] === _.iconUrl
    ? (O = a[12])
    : ((O = (0, T.jsxs)(`div`, {
        className: `relative h-45 w-full shrink-0 overflow-hidden bg-surface`,
        "aria-hidden": `true`,
        children: [
          E,
          (0, T.jsx)(`div`, {
            className: `pointer-events-none absolute inset-0 flex items-center justify-center px-5`,
            children: (0, T.jsxs)(`div`, {
              className: `flex items-center gap-6`,
              children: [
                D,
                (0, T.jsx)(`span`, {
                  className: `flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-3xl border border-default bg-surface-elevated`,
                  children: (0, T.jsx)(`img`, {
                    className: `size-10`,
                    alt: ``,
                    src: _.iconUrl,
                  }),
                }),
              ],
            }),
          }),
        ],
      })),
      (a[11] = _.iconUrl),
      (a[12] = O));
  let k;
  a[13] === _.name
    ? (k = a[14])
    : ((k = (0, T.jsx)(m, {
        className: `heading-lg`,
        children: (0, T.jsx)(o, {
          id: `browserExtension.installWelcome.browserTitle`,
          defaultMessage: `Bring your {browser} tabs into ChatGPT`,
          description: `Title of the welcome dialog after installing the browser extension from the ChatGPT composer. browser is the current browser's brand name and must not be translated.`,
          values: { browser: _.name },
        }),
      })),
      (a[13] = _.name),
      (a[14] = k));
  let A;
  a[15] === _.name
    ? (A = a[16])
    : ((A = (0, T.jsx)(t, {
        className: `text-sm leading-normal tracking-normal text-secondary`,
        children: (0, T.jsx)(o, {
          id: `browserExtension.installWelcome.browserDescription`,
          defaultMessage: `Now that you've installed the {browser} extension, ask questions about your tabs in Chat, or get things done in your browser with Work`,
          description: `Explains that the installed extension lets users discuss tabs in Chat mode or perform browser tasks in Work mode. browser is the current browser's brand name and must not be translated.`,
          values: { browser: _.name },
        }),
      })),
      (a[15] = _.name),
      (a[16] = A));
  let j;
  a[17] !== k || a[18] !== A
    ? ((j = (0, T.jsxs)(n, {
        className: `gap-2 text-center`,
        children: [k, A],
      })),
      (a[17] = k),
      (a[18] = A),
      (a[19] = j))
    : (j = a[19]);
  let M;
  a[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, T.jsx)(n, {
        spacing: `large`,
        children: (0, T.jsx)(u, {
          children: (0, T.jsx)(i, {
            autoFocus: !0,
            color: `primary`,
            "data-thread-find-composer": ``,
            "data-composer-navigation-target": `add-context`,
            size: `detailAction`,
            type: `submit`,
            children: (0, T.jsx)(o, {
              id: `browserExtension.installWelcome.tryIt`,
              defaultMessage: `Try It`,
              description: `Button that closes the extension welcome dialog and opens the browser tabs submenu in the ChatGPT composer`,
            }),
          }),
        }),
      })),
      (a[20] = M))
    : (M = a[20]);
  let N;
  a[21] === j
    ? (N = a[22])
    : ((N = (0, T.jsxs)(l, { children: [j, M] })), (a[21] = j), (a[22] = N));
  let P;
  a[23] !== N || a[24] !== S || a[25] !== O
    ? ((P = (0, T.jsxs)(l, {
        as: `form`,
        className: `select-none`,
        size: `viewport`,
        variant: `chatgpt`,
        onSubmit: S,
        children: [O, N],
      })),
      (a[23] = N),
      (a[24] = S),
      (a[25] = O),
      (a[26] = P))
    : (P = a[26]);
  let F;
  return (
    a[27] !== P || a[28] !== y
      ? ((F = (0, T.jsx)(f, {
          open: !0,
          onOpenChange: y,
          contentProps: x,
          size: `narrow`,
          variant: `promotional`,
          children: P,
        })),
        (a[27] = P),
        (a[28] = y),
        (a[29] = F))
      : (F = a[29]),
    F
  );
}
var C, w, T;
function E() {
  return (E = e(() => {
    ((C = g()), (w = p()), s(), x(), c(), _(), d(), y(), a(), (T = h()));
  }))();
}
E();
export { S as BrowserExtensionInstallWelcomeDialog };
//# sourceMappingURL=welcome-dialog-5b69ca7d9c1c.js.map
