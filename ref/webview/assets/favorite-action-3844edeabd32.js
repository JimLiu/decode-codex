import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Y5t as t,
  b7t as n,
  eln as r,
  f7t as i,
  i7t as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
import {
  DZt as s,
  OZt as c,
  lot as l,
  tot as u,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as d,
  t as f,
} from "./saved-entity-folder-menu-action-78e6683b3d8d.js";
function p(e) {
  let t = (0, m.c)(16),
    {
      className: r,
      accountId: i,
      userId: o,
      conversationId: c,
      messageId: l,
      request: d,
      surface: p,
    } = e,
    g = a(),
    _;
  t[0] !== i || t[1] !== o
    ? ((_ = { accountId: i, userId: o }), (t[0] = i), (t[1] = o), (t[2] = _))
    : (_ = t[2]);
  let v = p === `product_card` ? `product-card` : `entity-header`,
    y;
  t[3] === g
    ? (y = t[4])
    : ((y = (e) => {
        g(
          s(
            e == null
              ? `/library?tab=favorites`
              : `/library/d/${encodeURIComponent(e)}`,
            `banner`,
          ),
        );
      }),
      (t[3] = g),
      (t[4] = y));
  let b;
  t[5] !== r ||
  t[6] !== c ||
  t[7] !== l ||
  t[8] !== d ||
  t[9] !== p ||
  t[10] !== v ||
  t[11] !== y
    ? ((b = (0, h.jsx)(f, {
        className: r,
        appearance: v,
        conversationId: c,
        messageId: l,
        request: d,
        surface: p,
        onOpenLibrary: y,
      })),
      (t[5] = r),
      (t[6] = c),
      (t[7] = l),
      (t[8] = d),
      (t[9] = p),
      (t[10] = v),
      (t[11] = y),
      (t[12] = b))
    : (b = t[12]);
  let x;
  return (
    t[13] !== _ || t[14] !== b
      ? ((x = (0, h.jsx)(n, { scope: u, value: _, children: b })),
        (t[13] = _),
        (t[14] = b),
        (t[15] = x))
      : (x = t[15]),
    x
  );
}
var m, h;
function g() {
  return (g = e(() => {
    ((m = o()), i(), t(), d(), l(), c(), (h = r()));
  }))();
}
g();
export { p as ProductFavoriteAction };
//# sourceMappingURL=favorite-action-3844edeabd32.js.map
