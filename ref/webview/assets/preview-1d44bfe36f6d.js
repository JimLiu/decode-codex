const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./editable-preview-a1e8ec360710.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./image-2e0d9ab34797.js",
      "./chunk-ZW26E7AF-c8fea83f7f61.js",
      "./visualization-theme-5e6eb0bf8790.js",
      "./chart-colors-7214911051c2.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  HPt as ee,
  Hcn as n,
  Oin as r,
  Qun as i,
  Rin as te,
  TE as a,
  UPt as o,
  Ucn as s,
  cE as c,
  cfn as l,
  eln as u,
  lE as d,
  sfn as f,
  wE as p,
} from "./app-shared-122c56612a72.js";
import { oo as ne, so as m } from "./app-initial-69cd8dbddec5.js";
import {
  a as h,
  i as re,
  n as g,
  r as _,
  t as ie,
} from "./image-2e0d9ab34797.js";
function v(e) {
  let t = (0, y.c)(54),
    {
      ref: r,
      actions: i,
      chatTheme: a,
      code: o,
      diagramId: s,
      errorFallback: c,
      isStreaming: l,
      onCodeChange: u,
      onCodeBlur: f,
      onRenderOutcome: p,
      viewOnly: m,
    } = e,
    h = m !== void 0 && m,
    _ = te(),
    v;
  t[0] === o ? (v = t[1]) : ((v = o.trim()), (t[0] = o), (t[1] = v));
  let C = v,
    [ae, oe] = (0, b.useState)(null),
    [se, ce] = (0, b.useState)(null),
    [w, T] = (0, b.useState)(null),
    E = (0, b.useRef)(null),
    D = (0, b.useRef)(null),
    O = !l && (ae === C || se === C),
    k;
  t[2] === _
    ? (k = t[3])
    : ((k = _.formatMessage({
        id: `mermaidDiagram.ariaLabel`,
        defaultMessage: `Mermaid diagram`,
        description: `Accessible description of a Mermaid diagram generated in a ChatGPT message`,
      })),
      (t[2] = _),
      (t[3] = k));
  let A = k,
    j;
  t[4] === _
    ? (j = t[5])
    : ((j = _.formatMessage({
        id: `chatgpt.codeBlocks.mermaid.downloadPng`,
        defaultMessage: `Download image`,
        description: `Action that downloads the rendered Mermaid diagram as a PNG image`,
      })),
      (t[4] = _),
      (t[5] = j));
  let M = j,
    N;
  t[6] !== C || t[7] !== p
    ? ((N = (e) => {
        ((D.current = e),
          oe(e == null ? null : C),
          e != null && p?.(`success`));
      }),
      (t[6] = C),
      (t[7] = p),
      (t[8] = N))
    : (N = t[8]);
  let P = d(N),
    F;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = async () => {
        let e = g(D.current)?.src;
        return e == null ? null : ie(e);
      }),
      (t[9] = F))
    : (F = t[9]);
  let I = d(F),
    L;
  t[10] === _
    ? (L = t[11])
    : ((L = () => {
        ee().danger(
          _.formatMessage({
            id: `mermaidDiagram.openPreviewFailed`,
            defaultMessage: `Couldn’t open diagram preview`,
            description: `Error shown when preparing a Mermaid diagram for the full-size image viewer fails`,
          }),
          { errorAnalytics: { toastId: `mermaidDiagram.openPreviewFailed` } },
        );
      }),
      (t[10] = _),
      (t[11] = L));
  let R = L,
    z;
  t[12] !== u || t[13] !== R || t[14] !== h
    ? ((z = async () => {
        try {
          await document.fonts.ready;
          let e = g(D.current);
          if (e == null && (h || u == null)) return;
          T({ image: e });
        } catch {
          R();
        }
      }),
      (t[12] = u),
      (t[13] = R),
      (t[14] = h),
      (t[15] = z))
    : (z = t[15]);
  let B = d(z),
    V,
    H;
  (t[16] !== I || t[17] !== B
    ? ((H = () => ({
        focus: () => {
          E.current?.focus();
        },
        captureScreenshotDataUrl: I,
        openFullscreen: B,
      })),
      (V = [I, B]),
      (t[16] = I),
      (t[17] = B),
      (t[18] = V),
      (t[19] = H))
    : ((V = t[18]), (H = t[19])),
    (0, b.useImperativeHandle)(r, H, V));
  let U = !l && `min-h-60`,
    W;
  t[20] === U
    ? (W = t[21])
    : ((W = n(
        `group/mermaid-preview relative isolate flex w-full items-center justify-center`,
        U,
      )),
      (t[20] = U),
      (t[21] = W));
  let G;
  t[22] !== l || t[23] !== O
    ? ((G = O ? null : (0, x.jsx)(ne, { isStreaming: l })),
      (t[22] = l),
      (t[23] = O),
      (t[24] = G))
    : (G = t[24]);
  let K = O ? `opacity-100` : `pointer-events-none absolute inset-0 opacity-0`,
    q = !l && `min-h-60`,
    J;
  t[25] !== K || t[26] !== q
    ? ((J = n(
        `flex h-full w-full items-center justify-center overflow-hidden rounded-lg`,
        K,
        q,
      )),
      (t[25] = K),
      (t[26] = q),
      (t[27] = J))
    : (J = t[27]);
  let Y;
  t[28] !== a ||
  t[29] !== C ||
  t[30] !== s ||
  t[31] !== c ||
  t[32] !== l ||
  t[33] !== p ||
  t[34] !== P
    ? ((Y = l
        ? null
        : (0, x.jsx)(
            re,
            {
              chatTheme: a,
              code: C,
              diagramId: s,
              errorFallback: c,
              onError: () => {
                (ce(C), p?.(`failure`));
              },
              svgRef: P,
            },
            C,
          )),
      (t[28] = a),
      (t[29] = C),
      (t[30] = s),
      (t[31] = c),
      (t[32] = l),
      (t[33] = p),
      (t[34] = P),
      (t[35] = Y))
    : (Y = t[35]);
  let X;
  t[36] !== J || t[37] !== Y
    ? ((X = (0, x.jsx)(`div`, { className: J, children: Y })),
      (t[36] = J),
      (t[37] = Y),
      (t[38] = X))
    : (X = t[38]);
  let Z = O ? i : null,
    Q;
  t[39] !== a ||
  t[40] !== A ||
  t[41] !== M ||
  t[42] !== w ||
  t[43] !== f ||
  t[44] !== u ||
  t[45] !== o ||
  t[46] !== h
    ? ((Q =
        w == null
          ? null
          : (0, x.jsx)(S, {
              viewOnly: h,
              alt: A,
              code: o,
              chatTheme: a,
              image: w.image,
              onCodeChange: h ? void 0 : u,
              onCodeBlur: h ? void 0 : f,
              downloadAriaLabel: M,
              onOpenChange: (e) => {
                e || T(null);
              },
            })),
      (t[39] = a),
      (t[40] = A),
      (t[41] = M),
      (t[42] = w),
      (t[43] = f),
      (t[44] = u),
      (t[45] = o),
      (t[46] = h),
      (t[47] = Q))
    : (Q = t[47]);
  let $;
  return (
    t[48] !== W || t[49] !== G || t[50] !== X || t[51] !== Z || t[52] !== Q
      ? (($ = (0, x.jsxs)(`div`, {
          ref: E,
          className: W,
          tabIndex: -1,
          children: [G, X, Z, Q],
        })),
        (t[48] = W),
        (t[49] = G),
        (t[50] = X),
        (t[51] = Z),
        (t[52] = Q),
        (t[53] = $))
      : ($ = t[53]),
    $
  );
}
var y, b, x, S;
function C() {
  return (C = e(() => {
    ((y = f()),
      s(),
      (b = l()),
      r(),
      p(),
      o(),
      c(),
      h(),
      _(),
      m(),
      (x = u()),
      t(),
      (S = a(
        async () =>
          (
            await i(
              async () => {
                let { MermaidEditablePreview: e } = await import(
                  `./editable-preview-a1e8ec360710.js`
                );
                return { MermaidEditablePreview: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]),
              import.meta.url,
            )
          ).MermaidEditablePreview,
      )));
  }))();
}
export { C as n, v as t };
//# sourceMappingURL=preview-1d44bfe36f6d.js.map
