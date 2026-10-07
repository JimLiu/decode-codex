import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  IE as n,
  Oin as r,
  Rin as i,
  cE as a,
  cfn as o,
  eln as s,
  lE as c,
  sfn as l,
} from "./app-shared-122c56612a72.js";
import { $L as u, QL as d, Vo as f } from "./app-initial-69cd8dbddec5.js";
import { n as p, t as m } from "./writing-block-theme-61c0ed2a12ed.js";
import { n as h, t as g } from "./writing-block-editor-styles-90146127a9c9.js";
import { n as _, t as v } from "./preview-e82ba5bea81b.js";
import { n as y, t as b } from "./editor.module-7f2d4f30504f.js";
function x(e) {
  let t = [],
    n = 0;
  for (let r of e.slice(0, 32)) {
    let e = S - n;
    if (e <= 0) break;
    (t.push(r.markdown.slice(0, e)), (n += Math.min(r.markdown.length, e)));
  }
  return t.join(`

`);
}
var S;
function C() {
  return (C = e(() => {
    (f(), (S = 32768));
  }))();
}
function w(e) {
  let t = (0, E.c)(18),
    {
      ariaLabel: n,
      checkboxes: r,
      markdown: a,
      mentionIcons: o,
      restoreBodyFocusRef: s,
      units: l,
      onPaint: u,
    } = e,
    f = i(),
    m = (0, D.useRef)(null),
    g = (0, D.useRef)(null),
    _;
  t[0] !== n ||
  t[1] !== r ||
  t[2] !== f ||
  t[3] !== a ||
  t[4] !== o ||
  t[5] !== s ||
  t[6] !== l
    ? ((_ = (e) => {
        (g.current?.(),
          (g.current = null),
          m.current != null && s != null && (s.current = m.current.hasFocus()),
          m.current?.destroy(),
          (m.current = null),
          e != null &&
            ((m.current = v(e, a.parse(x(l)), {
              checkboxes: r,
              loadingLabels: {
                pageReference: f.formatMessage({
                  id: `codex.space.page.linkLoading`,
                  defaultMessage: `Loading page…`,
                  description: `Label for a Page link while its title and access are being checked`,
                }),
                visualization: f.formatMessage({
                  id: `codex.visualization.loading`,
                  defaultMessage: `Loading visualization`,
                  description: `Accessible label for an inline visualization loading placeholder`,
                }),
              },
              plugins: [o.createPlugin(a.schema())],
            })),
            m.current.dom.setAttribute(`aria-label`, n),
            (m.current.dom.tabIndex = 0)));
      }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = f),
      (t[3] = a),
      (t[4] = o),
      (t[5] = s),
      (t[6] = l),
      (t[7] = _))
    : (_ = t[7]);
  let y = c(_),
    S;
  t[8] === u
    ? (S = t[9])
    : ((S =
        u == null
          ? null
          : (0, O.jsx)(d, {
              onPaint: () => {
                g.current = u();
              },
            })),
      (t[8] = u),
      (t[9] = S));
  let C;
  t[10] === y
    ? (C = t[11])
    : ((C = (0, O.jsx)(`div`, {
        ref: y,
        className: `${h.root} ${b.PageDocumentTheme} px-0`,
        "aria-busy": `true`,
        style: p,
        "data-page-checkpoint-preview": !0,
      })),
      (t[10] = y),
      (t[11] = C));
  let w;
  t[12] === u
    ? (w = t[13])
    : ((w = u == null ? null : (0, O.jsx)(T, {})), (t[12] = u), (t[13] = w));
  let k;
  return (
    t[14] !== S || t[15] !== C || t[16] !== w
      ? ((k = (0, O.jsxs)(O.Fragment, { children: [S, C, w] })),
        (t[14] = S),
        (t[15] = C),
        (t[16] = w),
        (t[17] = k))
      : (k = t[17]),
    k
  );
}
function T() {
  let e = (0, E.c)(5),
    n = i(),
    r;
  e[0] === n
    ? (r = e[1])
    : ((r = n.formatMessage({
        id: `codex.space.page.loadingRemainingContent`,
        defaultMessage: `Loading the rest of the page…`,
        description: `Status below a large Page's partial content while the full editor loads`,
      })),
      (e[0] = n),
      (e[1] = r));
  let a;
  e[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, O.jsx)(t, { className: `icon-xs text-secondary` })), (e[2] = a))
    : (a = e[2]);
  let o;
  return (
    e[3] === r
      ? (o = e[4])
      : ((o = (0, O.jsx)(`div`, {
          className: `flex w-full justify-center py-3`,
          role: `status`,
          "aria-label": r,
          children: a,
        })),
        (e[3] = r),
        (e[4] = o)),
    o
  );
}
var E, D, O;
function k() {
  return (k = e(() => {
    ((E = l()),
      g(),
      m(),
      (D = o()),
      r(),
      n(),
      C(),
      _(),
      u(),
      a(),
      y(),
      (O = s()));
  }))();
}
export { C as a, x as i, T as n, k as r, w as t };
//# sourceMappingURL=checkpoint-preview-252aed08c834.js.map
