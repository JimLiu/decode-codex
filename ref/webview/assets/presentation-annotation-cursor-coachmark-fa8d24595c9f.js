import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Con as t,
  Din as n,
  Dtn as r,
  GJt as i,
  Hcn as a,
  IT as o,
  KJt as s,
  Nin as c,
  Oin as l,
  Otn as u,
  Qcn as d,
  Son as f,
  Stn as p,
  Ucn as m,
  bon as h,
  cfn as g,
  dE as _,
  dtn as v,
  eln as y,
  f7t as b,
  ftn as x,
  gon as S,
  m7t as C,
  pE as w,
  sfn as T,
  von as E,
  xtn as D,
  y7t as O,
  yon as k,
} from "./app-shared-122c56612a72.js";
import {
  Fct as A,
  Pct as j,
  gFn as M,
  hFn as N,
} from "./app-initial-69cd8dbddec5.js";
var P;
function F() {
  return (F = e(() => {
    (l(),
      (P = n({
        document: {
          id: `artifactAnnotationCursorOnboarding.documentDescription`,
          defaultMessage: `Select text to request changes or ask questions`,
          description: `First-use cursor-following tip over an annotation-capable Word document preview. It tells the user to select document text before requesting changes or asking questions.`,
        },
        pdf: {
          id: `artifactAnnotationCursorOnboarding.pdfDescription`,
          defaultMessage: `Select text or objects to request changes or ask questions`,
          description: `First-use cursor-following tip over an annotation-capable PDF preview. It tells the user to select PDF text or objects before requesting changes or asking questions.`,
        },
        presentation: {
          id: `artifactAnnotationCursorOnboarding.presentationDescription`,
          defaultMessage: `Select text, images, or objects to request changes or ask questions`,
          description: `First-use cursor-following tip over an annotation-capable PowerPoint preview. It tells the user to select slide text, images, or objects before requesting changes or asking questions.`,
        },
        spreadsheet: {
          id: `artifactAnnotationCursorOnboarding.spreadsheetDescription`,
          defaultMessage: `Select a cell or range to request changes or ask questions`,
          description: `First-use cursor-following tip over an annotation-capable Excel workbook preview. It tells the user to select a cell or range before requesting changes or asking questions.`,
        },
      })));
  }))();
}
function I(e) {
  let t = (0, z.c)(22),
    { children: n, contentSelector: a, message: o, onDismiss: s, open: c } = e,
    l = a === void 0 ? W : a,
    u = C(i),
    [d, f] = (0, B.useState)(!1),
    [p, m] = (0, B.useState)(!1),
    h;
  t[0] !== l || t[1] !== d || t[2] !== c || t[3] !== u
    ? ((h = function (e) {
        if (!c || e.pointerType !== `mouse`) return;
        let t = e.target instanceof Element && e.target.closest(l) != null;
        if ((m(t), t)) {
          if (!d && !j(u)) return;
          f(!0);
        }
      }),
      (t[0] = l),
      (t[1] = d),
      (t[2] = c),
      (t[3] = u),
      (t[4] = h))
    : (h = t[4]);
  let g = h,
    _;
  t[5] !== l || t[6] !== d || t[7] !== s || t[8] !== c
    ? ((_ = function (e) {
        c &&
          d &&
          e.button === 0 &&
          e.target instanceof Element &&
          e.target.closest(l) != null &&
          (m(!1), s());
      }),
      (t[5] = l),
      (t[6] = d),
      (t[7] = s),
      (t[8] = c),
      (t[9] = _))
    : (_ = t[9]);
  let v = _,
    y;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (e) => {
        e.pointerType === `mouse` && m(!1);
      }),
      (t[10] = y))
    : (y = t[10]);
  let b;
  t[11] !== d || t[12] !== p || t[13] !== o || t[14] !== s || t[15] !== c
    ? ((b =
        typeof document > `u`
          ? null
          : (0, V.createPortal)(
              (0, H.jsx)(r, {
                initial: !1,
                children:
                  c && d
                    ? (0, H.jsx)(L, {
                        isPointerOverContent: p,
                        message: o,
                        onDismiss: s,
                      })
                    : null,
              }),
              document.body,
            )),
      (t[11] = d),
      (t[12] = p),
      (t[13] = o),
      (t[14] = s),
      (t[15] = c),
      (t[16] = b))
    : (b = t[16]);
  let x;
  return (
    t[17] !== n || t[18] !== v || t[19] !== g || t[20] !== b
      ? ((x = (0, H.jsxs)(`div`, {
          className: `relative h-full min-h-0`,
          onPointerDownCapture: v,
          onPointerEnter: g,
          onPointerLeave: y,
          onPointerMove: g,
          children: [n, b],
        })),
        (t[17] = n),
        (t[18] = v),
        (t[19] = g),
        (t[20] = b),
        (t[21] = x))
      : (x = t[21]),
    x
  );
}
function L(e) {
  let n = (0, z.c)(38),
    { isPointerOverContent: r, message: i, onDismiss: o } = e,
    s = O(N),
    l = w(),
    u = x(),
    d;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = { x: 0, y: 0 }), (n[0] = d))
    : (d = n[0]);
  let m = (0, B.useRef)(d),
    g;
  n[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = () => ({
        getBoundingClientRect: () =>
          new DOMRect(m.current.x, m.current.y, 0, 0),
      })),
      (n[1] = g))
    : (g = n[1]);
  let [_] = (0, B.useState)(g),
    v;
  n[2] === _ ? (v = n[3]) : ((v = { reference: _ }), (n[2] = _), (n[3] = v));
  let y;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = [
        k({ crossAxis: 12, mainAxis: 12 }),
        S({ padding: 8 }),
        h({ padding: 8 }),
      ]),
      (n[4] = y))
    : (y = n[4]);
  let b;
  n[5] === v
    ? (b = n[6])
    : ((b = {
        elements: v,
        middleware: y,
        placement: `bottom-start`,
        strategy: `fixed`,
        whileElementsMounted: t,
      }),
      (n[5] = v),
      (n[6] = b));
  let { floatingStyles: C, placement: T, refs: E, update: D } = f(b),
    { setFloating: A } = E,
    j;
  n[7] === o
    ? (j = n[8])
    : ((j = () => {
        o();
      }),
      (n[7] = o),
      (n[8] = j));
  let M = (0, B.useEffectEvent)(j),
    P;
  n[9] === M
    ? (P = n[10])
    : ((P = () => {
        let e = window.setTimeout(() => {
          M();
        }, U);
        return () => {
          window.clearTimeout(e);
        };
      }),
      (n[9] = M),
      (n[10] = P));
  let F;
  (n[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = []), (n[11] = F))
    : (F = n[11]),
    (0, B.useEffect)(P, F));
  let I, L;
  if (
    (n[12] !== s.x || n[13] !== s.y || n[14] !== r || n[15] !== D
      ? ((I = () => {
          r &&
            s.x != null &&
            s.y != null &&
            ((m.current = { x: s.x, y: s.y }), D());
        }),
        (L = [s.x, s.y, r, D]),
        (n[12] = s.x),
        (n[13] = s.y),
        (n[14] = r),
        (n[15] = D),
        (n[16] = I),
        (n[17] = L))
      : ((I = n[16]), (L = n[17])),
    (0, B.useLayoutEffect)(I, L),
    !(r && s.x != null && s.y != null))
  )
    return null;
  let V;
  n[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = { opacity: 1 }), (n[18] = V))
    : (V = n[18]);
  let W, G;
  n[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = { opacity: 0 }), (G = { opacity: 0 }), (n[19] = W), (n[20] = G))
    : ((W = n[19]), (G = n[20]));
  let K = u ? 0 : 150 / 1e3,
    q;
  n[21] === K ? (q = n[22]) : ((q = { duration: K }), (n[21] = K), (n[22] = q));
  let J;
  n[23] === T
    ? (J = n[24])
    : ((J = a(
        `pointer-events-none max-w-64 bg-surface-elevated-secondary px-4 py-3 text-base leading-snug text-default shadow-lg select-none`,
        R(T),
      )),
      (n[23] = T),
      (n[24] = J));
  let Y = l === 1 ? void 0 : l,
    X;
  n[25] === Y ? (X = n[26]) : ((X = { zoom: Y }), (n[25] = Y), (n[26] = X));
  let Z;
  n[27] === i
    ? (Z = n[28])
    : ((Z = (0, H.jsx)(c, { ...i })), (n[27] = i), (n[28] = Z));
  let Q;
  n[29] !== J || n[30] !== X || n[31] !== Z
    ? ((Q = (0, H.jsx)(`div`, {
        role: `tooltip`,
        className: J,
        style: X,
        children: Z,
      })),
      (n[29] = J),
      (n[30] = X),
      (n[31] = Z),
      (n[32] = Q))
    : (Q = n[32]);
  let $;
  return (
    n[33] !== C || n[34] !== A || n[35] !== q || n[36] !== Q
      ? (($ = (0, H.jsx)(p.div, {
          ref: A,
          animate: V,
          className: `pointer-events-none z-50`,
          exit: W,
          initial: G,
          style: C,
          transition: q,
          children: Q,
        })),
        (n[33] = C),
        (n[34] = A),
        (n[35] = q),
        (n[36] = Q),
        (n[37] = $))
      : ($ = n[37]),
    $
  );
}
function R(e) {
  switch (e) {
    case `bottom`:
    case `bottom-start`:
    case `right`:
    case `right-start`:
      return `rounded-tl-md rounded-tr-3xl rounded-br-3xl rounded-bl-3xl`;
    case `bottom-end`:
    case `left`:
    case `left-start`:
      return `rounded-tl-3xl rounded-tr-md rounded-br-3xl rounded-bl-3xl`;
    case `top`:
    case `top-start`:
    case `right-end`:
      return `rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-md`;
    case `top-end`:
    case `left-end`:
      return `rounded-tl-3xl rounded-tr-3xl rounded-br-md rounded-bl-3xl`;
  }
}
var z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    ((z = T()),
      E(),
      m(),
      u(),
      D(),
      v(),
      b(),
      (B = g()),
      (V = d()),
      l(),
      M(),
      _(),
      s(),
      o(),
      A(),
      (H = y()),
      (U = 3e4),
      (W = `[data-testid='popcorn-presentation-stage']`));
  }))();
}
export { F as i, G as n, P as r, I as t };
//# sourceMappingURL=presentation-annotation-cursor-coachmark-fa8d24595c9f.js.map
