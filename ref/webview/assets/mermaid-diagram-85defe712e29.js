import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BS as t,
  HPt as n,
  Hcn as r,
  Oin as i,
  Rin as a,
  UPt as o,
  Ucn as s,
  VS as c,
  cfn as l,
  eln as u,
  sfn as d,
} from "./app-shared-122c56612a72.js";
import { Ss as f, xs as p } from "./app-initial-69cd8dbddec5.js";
import {
  i as m,
  n as h,
  r as g,
  t as _,
} from "./chatgpt-mermaid-preview-actions-1f054fe15f9c.js";
import { n as v, t as y } from "./preview-1d44bfe36f6d.js";
function b(e) {
  let i = (0, x.c)(33),
    {
      allowWideBlocks: o,
      chatTheme: s,
      className: c,
      clipboardContent: l,
      code: u,
      fallback: d,
      isCodeFenceOpen: p,
      onCopy: m,
      onDownload: h,
      onShowSource: v,
      wideBlockKind: b,
      viewOnly: w,
    } = e,
    T = o !== void 0 && o,
    E = p !== void 0 && p,
    D = w !== void 0 && w,
    O = a(),
    k = (0, S.useId)(),
    A = (0, S.useRef)(null),
    j = T && f.MermaidWideBlock,
    M;
  i[0] !== c || i[1] !== j
    ? ((M = r(`group/app-widget relative`, f.MermaidBlock, j, c)),
      (i[0] = c),
      (i[1] = j),
      (i[2] = M))
    : (M = i[2]);
  let N = E ? `exclude` : `code-block`,
    P = E ? void 0 : `\`\`\`mermaid\n${u}\n\`\`\``,
    F = b == null ? void 0 : `true`,
    I;
  i[3] !== u || i[4] !== O || i[5] !== h || i[6] !== D
    ? ((I = D
        ? void 0
        : () => {
            (h?.(),
              g({
                code: u,
                language: `mermaid`,
                previewLanguage: `mermaid`,
                captureScreenshotDataUrl: async () =>
                  A.current?.captureScreenshotDataUrl() ?? null,
              }).catch(() => {
                n().danger(
                  O.formatMessage({
                    id: `chatgpt.codeBlocks.download.error`,
                    defaultMessage: `Couldn’t download preview`,
                    description: `Error toast shown when exporting an interactive ChatGPT code-block preview or Mermaid diagram fails`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `code_block_preview_export_failed`,
                    },
                  },
                );
              }));
          }),
      (i[3] = u),
      (i[4] = O),
      (i[5] = h),
      (i[6] = D),
      (i[7] = I))
    : (I = i[7]);
  let L;
  i[8] !== l || i[9] !== u || i[10] !== m || i[11] !== D
    ? ((L = D
        ? void 0
        : () => {
            t(l ?? u, void 0, m);
          }),
      (i[8] = l),
      (i[9] = u),
      (i[10] = m),
      (i[11] = D),
      (i[12] = L))
    : (L = i[12]);
  let R;
  i[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = () => {
        A.current?.openFullscreen();
      }),
      (i[13] = R))
    : (R = i[13]);
  let z = D ? void 0 : v,
    B;
  i[14] !== L || i[15] !== z || i[16] !== I
    ? ((B = (0, C.jsx)(_, {
        onDownload: I,
        onCopyCode: L,
        onExpand: R,
        onShowSource: z,
      })),
      (i[14] = L),
      (i[15] = z),
      (i[16] = I),
      (i[17] = B))
    : (B = i[17]);
  let V;
  i[18] !== s ||
  i[19] !== u ||
  i[20] !== k ||
  i[21] !== d ||
  i[22] !== E ||
  i[23] !== B ||
  i[24] !== D
    ? ((V = (0, C.jsx)(y, {
        ref: A,
        viewOnly: D,
        chatTheme: s,
        code: u,
        diagramId: k,
        errorFallback: d,
        isStreaming: E,
        actions: B,
      })),
      (i[18] = s),
      (i[19] = u),
      (i[20] = k),
      (i[21] = d),
      (i[22] = E),
      (i[23] = B),
      (i[24] = D),
      (i[25] = V))
    : (V = i[25]);
  let H;
  return (
    i[26] !== V ||
    i[27] !== M ||
    i[28] !== N ||
    i[29] !== P ||
    i[30] !== F ||
    i[31] !== b
      ? ((H = (0, C.jsx)(`div`, {
          className: M,
          "data-markdown-copy": N,
          "data-markdown-copy-text": P,
          "data-wide-markdown-block": F,
          "data-wide-markdown-block-kind": b,
          children: V,
        })),
        (i[26] = V),
        (i[27] = M),
        (i[28] = N),
        (i[29] = P),
        (i[30] = F),
        (i[31] = b),
        (i[32] = H))
      : (H = i[32]),
    H
  );
}
var x, S, C;
function w() {
  return (w = e(() => {
    ((x = d()), s(), (S = l()), i(), m(), h(), v(), o(), c(), p(), (C = u()));
  }))();
}
w();
export { b as MermaidDiagram };
//# sourceMappingURL=mermaid-diagram-85defe712e29.js.map
