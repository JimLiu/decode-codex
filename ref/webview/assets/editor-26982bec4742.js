const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./mermaid-be1910dab3ec.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./mermaid-54e250569eb6.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  CEt as n,
  Oin as r,
  Qun as i,
  Rin as a,
  bE as o,
  cE as s,
  cfn as c,
  eln as l,
  jEt as u,
  lE as d,
  sfn as f,
  vYt as p,
  xE as m,
  yZt as h,
} from "./app-shared-122c56612a72.js";
import {
  Jft as g,
  Qft as _,
  sRn as v,
  yRn as y,
} from "./app-initial-69cd8dbddec5.js";
import {
  m as b,
  n as x,
  p as S,
  r as C,
} from "./codex-diff-css-4ba7916df144.js";
import { t as w } from "./register-pierre-themes-c8b5f9a9419a.js";
import { n as T, t as E } from "./File-d96464e4b6c6.js";
import { n as D, t as O } from "./editor-b8512a110f36.js";
function k(e) {
  let t = (0, M.c)(29),
    { initialCode: n, editStateKey: r, onChange: i, onBlur: o } = e,
    s = a(),
    c = m() ? `dark` : `light`,
    l = u(c === `dark` ? h.darkCodeThemeId : h.lightCodeThemeId),
    f;
  t[0] === i
    ? (f = t[1])
    : ((f = (e) => i?.(e.contents)), (t[0] = i), (t[1] = f));
  let p = d(f),
    g = (0, N.useEffectEvent)(o),
    v;
  t[2] === g ? (v = t[3]) : ((v = () => () => g()), (t[2] = g), (t[3] = v));
  let y;
  (t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = []), (t[4] = y))
    : (y = t[4]),
    (0, N.useEffect)(v, y));
  let b = i != null,
    C;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = { "mermaid-source": { lineComment: `%%` } }), (t[5] = C))
    : (C = t[5]);
  let w;
  t[6] === p
    ? (w = t[7])
    : ((w = {
        languageCommentConfig: C,
        onAttach: A,
        onChange: (e) => {
          let { file: t } = e;
          return p(t);
        },
      }),
      (t[6] = p),
      (t[7] = w));
  let T;
  t[8] === s
    ? (T = t[9])
    : ((T = s.formatMessage({
        id: `chatgpt.codeBlocks.editor.ariaLabel`,
        defaultMessage: `Edit code`,
        description: `Accessible label for an editable code block in a ChatGPT conversation or its execution dialog`,
      })),
      (t[8] = s),
      (t[9] = T));
  let D;
  t[10] !== n || t[11] !== T
    ? ((D = {
        name: T,
        contents: n,
        lang: `mermaid-source`,
        cacheKey: `mermaid-source`,
      }),
      (t[10] = n),
      (t[11] = T),
      (t[12] = D))
    : (D = t[12]);
  let O;
  t[13] !== l || t[14] !== c
    ? ((O = _(l, c)), (t[13] = l), (t[14] = c), (t[15] = O))
    : (O = t[15]);
  let k = O.name,
    F;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = x({
        includeDiffHeader: !1,
        includeSimpleLineSeparators: !1,
        rootSelector: `[data-file]`,
        surface: `var(--color-surface)`,
      })),
      (t[16] = F))
    : (F = t[16]);
  let I;
  t[17] !== O.name || t[18] !== c
    ? ((I = {
        disableFileHeader: !0,
        overflow: `wrap`,
        theme: k,
        themeType: c,
        useTokenTransformer: !0,
        unsafeCSS: F,
      }),
      (t[17] = O.name),
      (t[18] = c),
      (t[19] = I))
    : (I = t[19]);
  let L;
  t[20] !== r || t[21] !== I || t[22] !== b || t[23] !== w || t[24] !== D
    ? ((L = (0, P.jsx)(S, {
        createEditor: j,
        children: (0, P.jsx)(E, {
          className: `[--diffs-editor-selection-bg:var(--color-background-info-soft)] [--diffs-min-number-column-width:1ch]`,
          disableWorkerPool: !0,
          edit: b,
          editStateKey: r,
          editorOptions: w,
          file: D,
          options: I,
        }),
      })),
      (t[20] = r),
      (t[21] = I),
      (t[22] = b),
      (t[23] = w),
      (t[24] = D),
      (t[25] = L))
    : (L = t[25]);
  let R;
  return (
    t[26] !== o || t[27] !== L
      ? ((R = (0, P.jsx)(`div`, {
          className: `h-full overflow-auto pe-4`,
          onBlur: o,
          children: L,
        })),
        (t[26] = o),
        (t[27] = L),
        (t[28] = R))
      : (R = t[28]),
    R
  );
}
function A(e) {
  return e.focus({ preventScroll: !0 });
}
function j(e, t, n) {
  return new O(e, t, n);
}
var M, N, P;
function F() {
  return (F = e(() => {
    ((M = f()),
      v(),
      D(),
      b(),
      T(),
      p(),
      (N = c()),
      r(),
      C(),
      w(),
      n(),
      g(),
      o(),
      s(),
      (P = l()),
      t(),
      y(`mermaid-source`, async () => {
        let { default: e } = await i(
          async () => {
            let { default: e } = await import(`./mermaid-be1910dab3ec.js`);
            return { default: e };
          },
          __vite__mapDeps([0, 1, 2]),
          import.meta.url,
        );
        return {
          default: e.map((e) => ({
            ...e,
            name: `mermaid-source`,
            scopeName: `source.mermaid`,
            aliases: [],
            injectionSelector: void 0,
            patterns: [{ include: `#mermaid` }],
          })),
        };
      }));
  }))();
}
F();
export { k as MermaidCodeEditor };
//# sourceMappingURL=editor-26982bec4742.js.map
