const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./editor-26982bec4742.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./codex-diff-css-4ba7916df144.js",
      "./register-pierre-themes-c8b5f9a9419a.js",
      "./File-d96464e4b6c6.js",
      "./renderFileChildren-79cce54f7131.js",
      "./editor-b8512a110f36.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  HPt as n,
  Nin as r,
  Oin as i,
  Qun as a,
  Rin as ee,
  TE as o,
  UPt as s,
  _7t as te,
  bE as c,
  cE as l,
  cfn as u,
  eln as d,
  f7t as f,
  lE as ne,
  sfn as p,
  wE as m,
  xE as re,
} from "./app-shared-122c56612a72.js";
import {
  Ma as ie,
  Na as h,
  dc as g,
  fc as ae,
  oo as oe,
  so as _,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as v,
  c as se,
  d as y,
  i as b,
  l as x,
  n as ce,
  o as S,
  r as C,
  s as le,
  t as ue,
  u as de,
} from "./image-2e0d9ab34797.js";
function w(e) {
  let t = (0, T.c)(66),
    {
      alt: i,
      chatTheme: a,
      code: o,
      downloadAriaLabel: s,
      image: c,
      onCodeChange: l,
      onCodeBlur: u,
      onOpenChange: d,
      viewOnly: f,
    } = e,
    p = f !== void 0 && f,
    m = ee(),
    h = (0, E.useId)(),
    g = re(),
    _;
  t[0] !== a || t[1] !== g
    ? ((_ =
        a != null && g != null ? se({ chatTheme: a, isDarkMode: g }) : null),
      (t[0] = a),
      (t[1] = g),
      (t[2] = _))
    : (_ = t[2]);
  let v = _,
    y;
  t[3] !== a || t[4] !== g
    ? ((y = { chatTheme: a, isDarkMode: g }),
      (t[3] = a),
      (t[4] = g),
      (t[5] = y))
    : (y = t[5]);
  let x = te(a == null ? le : v, y),
    [S, C] = (0, E.useState)(o),
    [w, k] = (0, E.useState)(o),
    [A, fe] = (0, E.useState)(c),
    j;
  t[6] !== g || t[7] !== x
    ? ((j =
        x == null || g == null ? null : { themeVariables: x, isDarkMode: g }),
      (t[6] = g),
      (t[7] = x),
      (t[8] = j))
    : (j = t[8]);
  let [M, N] = (0, E.useState)(j),
    [P, F] = (0, E.useState)(c == null ? `code` : `diagram`),
    I = (0, E.useRef)(0);
  M == null &&
    A != null &&
    x != null &&
    g != null &&
    N({ themeVariables: x, isDarkMode: g });
  let L, R;
  (t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = () => () => {
        I.current += 1;
      }),
      (R = []),
      (t[9] = L),
      (t[10] = R))
    : ((L = t[9]), (R = t[10])),
    (0, E.useEffect)(L, R));
  let z;
  t[11] !== m || t[12] !== P
    ? ((z =
        P === `code`
          ? m.formatMessage({
              id: `mermaidDiagram.viewDiagram`,
              defaultMessage: `View Diagram`,
              description: `Button that switches from editing Mermaid source code to the rendered diagram`,
            })
          : m.formatMessage({
              id: `mermaidDiagram.editCode`,
              defaultMessage: `Edit Code`,
              description: `Button that switches from the rendered Mermaid diagram to its code editor`,
            })),
      (t[11] = m),
      (t[12] = P),
      (t[13] = z))
    : (z = t[13]);
  let B = z,
    V;
  t[14] !== h ||
  t[15] !== S ||
  t[16] !== A ||
  t[17] !== g ||
  t[18] !== w ||
  t[19] !== x ||
  t[20] !== P ||
  t[21] !== p
    ? ((V = async () => {
        if (p) return;
        let e = (I.current += 1);
        if (P !== `code`) {
          F(`code`);
          return;
        }
        if (S === w && A != null) {
          F(`diagram`);
          return;
        }
        if (x != null && g != null) {
          F(`loading`);
          try {
            let t = await de({
                source: S,
                themeVariables: x,
                isDarkMode: g,
                diagramId: `chatgpt-mermaid-expanded-${h.replace(/[^a-zA-Z0-9_-]/g, ``)}`,
              }),
              n = document.createElement(`template`);
            n.innerHTML = t ?? ``;
            let r = ce(n.content.querySelector(`svg`));
            if (e !== I.current) return;
            if (r == null) {
              F(`error`);
              return;
            }
            (fe(r),
              k(S),
              N({ themeVariables: x, isDarkMode: g }),
              F(`diagram`));
          } catch {
            e === I.current && F(`error`);
          }
        }
      }),
      (t[14] = h),
      (t[15] = S),
      (t[16] = A),
      (t[17] = g),
      (t[18] = w),
      (t[19] = x),
      (t[20] = P),
      (t[21] = p),
      (t[22] = V))
    : (V = t[22]);
  let H = ne(V),
    U;
  t[23] !== A || t[24] !== m || t[25] !== p
    ? ((U = async () => {
        if (p || A == null) return;
        let e = await ue(A.src);
        (e != null &&
          (await ae({
            downloadSrc: e,
            suggestedFilename: `mermaid-diagram.png`,
          }))) ||
          n().danger(
            m.formatMessage({
              id: `imageSidePanel.downloadFailure`,
              defaultMessage: `Could not download image`,
              description: `Error shown when the image toolbar download fails.`,
            }),
            { errorAnalytics: { toastId: `imageSidePanel.downloadFailure` } },
          );
      }),
      (t[23] = A),
      (t[24] = m),
      (t[25] = p),
      (t[26] = U))
    : (U = t[26]);
  let W = U,
    G;
  if (!p && P === `code`) {
    let e;
    t[27] === l
      ? (e = t[28])
      : ((e =
          l == null
            ? void 0
            : (e) => {
                (C(e), l(e));
              }),
        (t[27] = l),
        (t[28] = e));
    let n;
    t[29] === u ? (n = t[30]) : ((n = () => u?.()), (t[29] = u), (t[30] = n));
    let r;
    (t[31] !== h || t[32] !== S || t[33] !== e || t[34] !== n
      ? ((r = (0, D.jsx)(O, {
          initialCode: S,
          editStateKey: h,
          onChange: e,
          onBlur: n,
        })),
        (t[31] = h),
        (t[32] = S),
        (t[33] = e),
        (t[34] = n),
        (t[35] = r))
      : (r = t[35]),
      (G = r));
  } else if (P === `loading`) {
    let e;
    (t[36] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, D.jsx)(oe, { isStreaming: !1 })), (t[36] = e))
      : (e = t[36]),
      (G = e));
  } else if (P === `error`) {
    let e;
    (t[37] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, D.jsx)(`div`, {
          className: `flex min-h-0 flex-1 items-center justify-center p-4`,
          role: `alert`,
          children: (0, D.jsx)(r, {
            id: `mermaidDiagram.editRenderFailed`,
            defaultMessage: `Couldn’t render diagram. Edit the code to try again`,
            description: `Error shown when edited Mermaid source cannot be rendered as a diagram; the Edit Code button remains available`,
          }),
        })),
        (t[37] = e))
      : (e = t[37]),
      (G = e));
  }
  let K = A?.src ?? ``,
    q;
  t[38] !== W || t[39] !== p
    ? ((q = p ? void 0 : () => void W()), (t[38] = W), (t[39] = p), (t[40] = q))
    : (q = t[40]);
  let J;
  t[41] === G
    ? (J = t[42])
    : ((J =
        G == null
          ? void 0
          : (0, D.jsx)(`div`, {
              className: `flex h-full min-h-0 w-full flex-col bg-surface text-default`,
              children: G,
            })),
      (t[41] = G),
      (t[42] = J));
  let Y;
  t[43] !== a ||
  t[44] !== h ||
  t[45] !== A ||
  t[46] !== w ||
  t[47] !== M ||
  t[48] !== p
    ? ((Y =
        A == null || M == null
          ? void 0
          : {
              width: A.width,
              height: A.height,
              content: (0, D.jsx)(b, {
                chatTheme: a,
                code: w,
                diagramId: `expanded-${h}`,
                renderTheme: M,
                sizing: `fill`,
                onError: () => {
                  p || F(`error`);
                },
              }),
            }),
      (t[43] = a),
      (t[44] = h),
      (t[45] = A),
      (t[46] = w),
      (t[47] = M),
      (t[48] = p),
      (t[49] = Y))
    : (Y = t[49]);
  let X = !p && P === `diagram`,
    Z = p || P === `diagram`,
    Q;
  t[50] !== l || t[51] !== B || t[52] !== H || t[53] !== p
    ? ((Q =
        p || l == null
          ? void 0
          : { ariaLabel: B, label: B, onClick: () => void H() }),
      (t[50] = l),
      (t[51] = B),
      (t[52] = H),
      (t[53] = p),
      (t[54] = Q))
    : (Q = t[54]);
  let $;
  return (
    t[55] !== i ||
    t[56] !== s ||
    t[57] !== d ||
    t[58] !== K ||
    t[59] !== q ||
    t[60] !== J ||
    t[61] !== Y ||
    t[62] !== X ||
    t[63] !== Z ||
    t[64] !== Q
      ? (($ = (0, D.jsx)(ie, {
          src: K,
          alt: i,
          downloadAriaLabel: s,
          imageSurface: `card`,
          open: !0,
          onOpenChange: d,
          onDownload: q,
          previewContent: J,
          zoomableContent: Y,
          showDownload: X,
          showZoomControls: Z,
          toolbarLeadingAction: Q,
        })),
        (t[55] = i),
        (t[56] = s),
        (t[57] = d),
        (t[58] = K),
        (t[59] = q),
        (t[60] = J),
        (t[61] = Y),
        (t[62] = X),
        (t[63] = Z),
        (t[64] = Q),
        (t[65] = $))
      : ($ = t[65]),
    $
  );
}
var T, E, D, O;
function k() {
  return (k = e(() => {
    ((T = p()),
      f(),
      (E = u()),
      i(),
      m(),
      s(),
      h(),
      g(),
      c(),
      l(),
      y(),
      v(),
      C(),
      _(),
      x(),
      S(),
      (D = d()),
      t(),
      (O = o(async () => {
        let { MermaidCodeEditor: e } = await a(
          async () => {
            let { MermaidCodeEditor: e } = await import(
              `./editor-26982bec4742.js`
            );
            return { MermaidCodeEditor: e };
          },
          __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
          import.meta.url,
        );
        return e;
      })));
  }))();
}
k();
export { w as MermaidEditablePreview };
//# sourceMappingURL=editable-preview-a1e8ec360710.js.map
