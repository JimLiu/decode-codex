import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  E6 as t,
  J4 as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  QT as s,
  Qht as c,
  Rin as l,
  XT as u,
  Y4 as d,
  Zht as f,
  _E as p,
  cC as m,
  e8 as h,
  eln as g,
  hE as _,
  oC as v,
  pC as y,
  sfn as b,
  t8 as x,
  vlt as S,
  vtt as C,
  ylt as w,
} from "./app-shared-122c56612a72.js";
import { Xwn as T, ca as E, la as D } from "./app-initial-69cd8dbddec5.js";
async function O({
  code: e,
  language: t,
  previewLanguage: n,
  captureScreenshotDataUrl: r,
}) {
  if (n === `latex`) {
    T(
      new Blob([e], { type: `application/x-tex;charset=utf-8` }),
      `document.tex`,
    );
    return;
  }
  if (n === `html` || n === `react`) {
    let r = `tsx`;
    (n === `html`
      ? (r = `html`)
      : (t === `javascript` || t === `js` || t === `jsx`) && (r = `jsx`),
      T(
        new Blob([e], {
          type:
            n === `html`
              ? `text/html;charset=utf-8`
              : `text/plain;charset=utf-8`,
        }),
        `preview.${r}`,
      ));
    return;
  }
  await document.fonts.ready;
  let i = await r();
  if (i == null) throw Error(`Preview is not ready for export`);
  T(
    new Blob([c(i.slice(i.indexOf(`,`) + 1))], { type: `image/png` }),
    `mermaid-diagram.png`,
  );
}
function k() {
  return (k = e(() => {
    f();
  }))();
}
function A(e) {
  let a = (0, M.c)(19),
    { onDownload: o, onCopyCode: s, onExpand: c, onShowSource: f } = e,
    p = l(),
    g;
  a[0] === p
    ? (g = a[1])
    : ((g = p.formatMessage({
        id: `chatgpt.codeBlocks.mermaid.options.ariaLabel`,
        defaultMessage: `Diagram options`,
        description: `Accessible label and tooltip for the actions menu shown over an inline Mermaid diagram in a ChatGPT message`,
      })),
      (a[0] = p),
      (a[1] = g));
  let y = g,
    b;
  a[2] === p
    ? (b = a[3])
    : ((b = p.formatMessage({
        id: `chatgpt.codeBlocks.mermaid.expand`,
        defaultMessage: `Expand diagram`,
        description: `Tooltip and accessible label for opening a Mermaid diagram in the full-size image viewer with zoom controls`,
      })),
      (a[2] = p),
      (a[3] = b));
  let C = b,
    w;
  a[4] !== s || a[5] !== o || a[6] !== f || a[7] !== y
    ? ((w =
        o != null || s != null || f != null
          ? (0, N.jsxs)(v, {
              align: `end`,
              contentWidth: `xs`,
              triggerButton: (0, N.jsx)(u, {
                tooltipContent: y,
                children: (0, N.jsx)(r, {
                  "aria-label": y,
                  color: `blockAction`,
                  radius: `full`,
                  size: `inputIcon`,
                  children: (0, N.jsx)(_, { icon: { 16: h, 20: x } }),
                }),
              }),
              children: [
                f == null
                  ? null
                  : (0, N.jsx)(m.Item, {
                      LeftIcon: t,
                      onSelect: f,
                      children: (0, N.jsx)(i, {
                        id: `chatgpt.codeBlocks.mermaid.showSource`,
                        defaultMessage: `Show source`,
                        description: `Menu action that shows the Mermaid source code in its document editor`,
                      }),
                    }),
                s == null
                  ? null
                  : (0, N.jsx)(m.Item, {
                      LeftIcon: t,
                      onSelect: s,
                      children: (0, N.jsx)(i, {
                        id: `chatgpt.codeBlocks.mermaid.copyAsCode`,
                        defaultMessage: `Copy as code`,
                        description: `Menu action that copies the raw Mermaid source code to the clipboard`,
                      }),
                    }),
                o == null
                  ? null
                  : (0, N.jsx)(m.Item, {
                      leftIconAsset: S,
                      onSelect: o,
                      children: (0, N.jsx)(i, {
                        id: `chatgpt.codeBlocks.mermaid.downloadPng`,
                        defaultMessage: `Download image`,
                        description: `Action that downloads the rendered Mermaid diagram as a PNG image`,
                      }),
                    }),
              ],
            })
          : null),
      (a[4] = s),
      (a[5] = o),
      (a[6] = f),
      (a[7] = y),
      (a[8] = w))
    : (w = a[8]);
  let T;
  a[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, N.jsx)(_, { icon: { 16: n, 20: d } })), (a[9] = T))
    : (T = a[9]);
  let D;
  a[10] !== C || a[11] !== c
    ? ((D = (0, N.jsx)(r, {
        "aria-label": C,
        color: `blockAction`,
        radius: `full`,
        size: `inputIcon`,
        onClick: c,
        children: T,
      })),
      (a[10] = C),
      (a[11] = c),
      (a[12] = D))
    : (D = a[12]);
  let O;
  a[13] !== C || a[14] !== D
    ? ((O = (0, N.jsx)(u, { tooltipContent: C, delayOpen: !0, children: D })),
      (a[13] = C),
      (a[14] = D),
      (a[15] = O))
    : (O = a[15]);
  let k;
  return (
    a[16] !== w || a[17] !== O
      ? ((k = (0, N.jsxs)(E, {
          "data-markdown-copy": `exclude`,
          onPointerDown: j,
          children: [w, O],
        })),
        (a[16] = w),
        (a[17] = O),
        (a[18] = k))
      : (k = a[18]),
    k
  );
}
function j(e) {
  return e.stopPropagation();
}
var M, N;
function P() {
  return (P = e(() => {
    ((M = b()), w(), a(), o(), y(), C(), p(), s(), D(), (N = g()));
  }))();
}
export { k as i, P as n, O as r, A as t };
//# sourceMappingURL=chatgpt-mermaid-preview-actions-1f054fe15f9c.js.map
