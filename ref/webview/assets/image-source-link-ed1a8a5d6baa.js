import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Ucn as i,
  eln as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
import {
  FO as s,
  Gwn as c,
  PO as l,
  Uln as u,
  Vln as d,
  Xln as f,
  Zln as p,
} from "./app-initial-69cd8dbddec5.js";
function m(e) {
  let r = (0, h.c)(22),
    {
      className: i,
      href: a,
      title: o,
      attribution: s,
      conversationId: u,
      loadRemote: p,
      openTarget: m,
    } = e,
    _ = i ?? `inline-flex items-center gap-1`,
    v;
  r[0] === _
    ? (v = r[1])
    : ((v = t(`min-w-0 max-w-full select-none`, _)), (r[0] = _), (r[1] = v));
  let y;
  r[2] !== a || r[3] !== p
    ? ((y = (0, g.jsx)(l, { className: `icon-sm`, href: a, loadRemote: p })),
      (r[2] = a),
      (r[3] = p),
      (r[4] = y))
    : (y = r[4]);
  let b;
  r[5] !== s || r[6] !== a || r[7] !== o
    ? ((b = o
        ? (0, g.jsx)(n, {
            id: `chatgptConversations.imageLightbox.attribution`,
            defaultMessage: `{source} · {title}`,
            description: `Single image attribution link in the image viewer. Source is the website name and title is the image caption. The text may be truncated.`,
            values: { source: s ?? c(a), title: o },
          })
        : (s ?? c(a))),
      (r[5] = s),
      (r[6] = a),
      (r[7] = o),
      (r[8] = b))
    : (b = r[8]);
  let x;
  r[9] === b
    ? (x = r[10])
    : ((x = (0, g.jsx)(`span`, { className: `min-w-0 truncate`, children: b })),
      (r[9] = b),
      (r[10] = x));
  let S;
  r[11] !== a || r[12] !== m
    ? ((S = (0, g.jsx)(f, { className: `icon-xs`, href: a, openTarget: m })),
      (r[11] = a),
      (r[12] = m),
      (r[13] = S))
    : (S = r[13]);
  let C;
  return (
    r[14] !== u ||
    r[15] !== a ||
    r[16] !== m ||
    r[17] !== v ||
    r[18] !== y ||
    r[19] !== x ||
    r[20] !== S
      ? ((C = (0, g.jsxs)(d, {
          className: v,
          href: a,
          initiator: `markdown_link_click`,
          conversationId: u,
          openTarget: m,
          children: [y, x, S],
        })),
        (r[14] = u),
        (r[15] = a),
        (r[16] = m),
        (r[17] = v),
        (r[18] = y),
        (r[19] = x),
        (r[20] = S),
        (r[21] = C))
      : (C = r[21]),
    C
  );
}
var h, g;
function _() {
  return (_ = e(() => {
    ((h = o()), i(), r(), u(), s(), p(), (g = a()));
  }))();
}
export { _ as n, m as t };
//# sourceMappingURL=image-source-link-ed1a8a5d6baa.js.map
