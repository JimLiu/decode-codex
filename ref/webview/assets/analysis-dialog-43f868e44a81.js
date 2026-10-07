import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  US as r,
  YS as i,
  ZS as a,
  eC as o,
  eln as s,
  sfn as c,
  tC as l,
} from "./app-shared-122c56612a72.js";
import { n as u, t as d } from "./details-84aae010e731.js";
function f(e) {
  let n = (0, m.c)(13),
    { items: i, onClose: s, onCloseAutoFocus: c } = e,
    l;
  n[0] === c
    ? (l = n[1])
    : ((l = { "aria-describedby": void 0, onCloseAutoFocus: c }),
      (n[0] = c),
      (n[1] = l));
  let u;
  n[2] === s
    ? (u = n[3])
    : ((u = (e) => {
        e || s();
      }),
      (n[2] = s),
      (n[3] = u));
  let d;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, h.jsx)(o, {
        className: `shrink-0 p-4 pe-14 text-lg font-normal select-none`,
        children: (0, h.jsx)(t, {
          id: `chatgpt.pythonExecution.analysisTitle`,
          defaultMessage: `Analysis`,
          description: `Title of the dialog displaying the read-only Python source and output behind an assistant response`,
        }),
      })),
      (n[4] = d))
    : (d = n[4]);
  let f;
  n[5] === i ? (f = n[6]) : ((f = i.map(p)), (n[5] = i), (n[6] = f));
  let g;
  n[7] === f
    ? (g = n[8])
    : ((g = (0, h.jsxs)(r, {
        className: `max-h-[calc(100dvh/var(--codex-window-zoom)-2rem)] min-h-0 overflow-hidden`,
        variant: `chatgpt`,
        children: [
          d,
          (0, h.jsx)(`div`, {
            className: `min-h-0 overflow-y-auto p-4 pt-1`,
            children: (0, h.jsx)(`div`, {
              className: `flex min-w-0 flex-col gap-4`,
              children: f,
            }),
          }),
        ],
      })),
      (n[7] = f),
      (n[8] = g));
  let _;
  return (
    n[9] !== l || n[10] !== u || n[11] !== g
      ? ((_ = (0, h.jsx)(a, {
          open: !0,
          contentProps: l,
          onOpenChange: u,
          size: `large`,
          variant: `chatgpt`,
          children: g,
        })),
        (n[9] = l),
        (n[10] = u),
        (n[11] = g),
        (n[12] = _))
      : (_ = n[12]),
    _
  );
}
function p(e) {
  return (0, h.jsx)(d, { item: e }, e.id);
}
var m, h;
function g() {
  return (g = e(() => {
    ((m = c()), n(), l(), i(), u(), (h = s()));
  }))();
}
g();
export { f as PythonAnalysisDialog };
//# sourceMappingURL=analysis-dialog-43f868e44a81.js.map
