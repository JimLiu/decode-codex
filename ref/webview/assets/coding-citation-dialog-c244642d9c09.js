import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Fh as t,
  Nin as n,
  Oin as r,
  Ph as i,
  US as a,
  YS as o,
  ZS as s,
  eC as c,
  eln as l,
  sfn as u,
  tC as d,
} from "./app-shared-122c56612a72.js";
function f(e) {
  let t = (0, p.c)(20),
    { citation: r, onClose: o } = e,
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = { "aria-describedby": void 0 }), (t[0] = l))
    : (l = t[0]);
  let u;
  t[1] === o
    ? (u = t[2])
    : ((u = (e) => {
        e || o();
      }),
      (t[1] = o),
      (t[2] = u));
  let d;
  t[3] === r.title
    ? (d = t[4])
    : ((d = (0, m.jsx)(c, {
        className: `shrink-0 p-4 pe-14 text-lg font-normal select-none`,
        children: r.title,
      })),
      (t[3] = r.title),
      (t[4] = d));
  let f;
  t[5] !== r.code || t[6] !== r.language
    ? ((f = r.code
        ? (0, m.jsx)(i, { content: r.code, language: r.language })
        : null),
      (t[5] = r.code),
      (t[6] = r.language),
      (t[7] = f))
    : (f = t[7]);
  let h;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, m.jsx)(n, {
        id: `chatgpt.codingCitation.results`,
        defaultMessage: `Results`,
        description: `Heading above the output cited from a Python or shell execution`,
      })),
      (t[8] = h))
    : (h = t[8]);
  let g;
  t[9] === r.output
    ? (g = t[10])
    : ((g = (0, m.jsx)(i, { content: r.output, language: `text`, title: h })),
      (t[9] = r.output),
      (t[10] = g));
  let _;
  t[11] !== f || t[12] !== g
    ? ((_ = (0, m.jsx)(`div`, {
        className: `min-h-0 overflow-y-auto p-4 pt-1`,
        children: (0, m.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-4`,
          children: [f, g],
        }),
      })),
      (t[11] = f),
      (t[12] = g),
      (t[13] = _))
    : (_ = t[13]);
  let v;
  t[14] !== d || t[15] !== _
    ? ((v = (0, m.jsxs)(a, {
        className: `max-h-[calc(100dvh/var(--codex-window-zoom)-2rem)] min-h-0 overflow-hidden`,
        variant: `chatgpt`,
        children: [d, _],
      })),
      (t[14] = d),
      (t[15] = _),
      (t[16] = v))
    : (v = t[16]);
  let y;
  return (
    t[17] !== u || t[18] !== v
      ? ((y = (0, m.jsx)(s, {
          open: !0,
          contentProps: l,
          onOpenChange: u,
          size: `large`,
          variant: `chatgpt`,
          children: v,
        })),
        (t[17] = u),
        (t[18] = v),
        (t[19] = y))
      : (y = t[19]),
    y
  );
}
var p, m;
function h() {
  return (h = e(() => {
    ((p = u()), r(), t(), d(), o(), (m = l()));
  }))();
}
h();
export { f as CodingCitationDialog };
//# sourceMappingURL=coding-citation-dialog-c244642d9c09.js.map
