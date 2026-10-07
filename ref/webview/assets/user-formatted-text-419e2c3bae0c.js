import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Kq as n,
  Ucn as r,
  Uq as i,
  eln as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
import { Ir as s, zr as c } from "./app-initial-69cd8dbddec5.js";
import { n as l, t as u } from "./user-message-markdown-12a9ab000df6.js";
function d(e) {
  let r = (0, f.c)(26),
    {
      text: i,
      ref: a,
      className: o,
      components: s,
      directives: l,
      externalLinkContextMenuConversationId: d,
      markdownClassName: m,
      cwd: h,
      hostId: g,
      pluginMentionPresentation: _,
      renderMath: v,
      variant: y,
    } = e,
    b = y === void 0 ? `default` : y,
    x;
  r[0] === o
    ? (x = r[1])
    : ((x = t(`text-size-chat whitespace-pre-wrap`, o)),
      (r[0] = o),
      (r[1] = x));
  let S =
      b === `user-message`
        ? `rich-text-user-turn [&>p]:!m-0 [&>p+p]:!mt-5`
        : `[&_li+li]:!mt-0 [&_li>ol]:!mt-0 [&_li>p+p]:!mt-0 [&_li>ul]:!mt-0 [&_p]:!m-0 [&_p+p]:!mt-5`,
    C =
      b === `compact` &&
      `![--markdown-font-size:var(--text-sm)] ![--markdown-line-height:var(--leading-relaxed)] !text-secondary`,
    w;
  r[2] !== m || r[3] !== S || r[4] !== C
    ? ((w = t(`[&_ol]:!ps-6 [&_ul]:!ps-6`, S, C, m)),
      (r[2] = m),
      (r[3] = S),
      (r[4] = C),
      (r[5] = w))
    : (w = r[5]);
  let T = d != null,
    E;
  r[6] === b
    ? (E = r[7])
    : ((E = b === `user-message` ? { tone: `user-message` } : void 0),
      (r[6] = b),
      (r[7] = E));
  let D;
  r[8] === i ? (D = r[9]) : ((D = n(i)), (r[8] = i), (r[9] = D));
  let O;
  r[10] !== s ||
  r[11] !== h ||
  r[12] !== l ||
  r[13] !== d ||
  r[14] !== g ||
  r[15] !== _ ||
  r[16] !== v ||
  r[17] !== w ||
  r[18] !== T ||
  r[19] !== E ||
  r[20] !== D
    ? ((O = (0, p.jsx)(c, {
        className: w,
        components: s,
        conversationId: d,
        cwd: h,
        directives: l,
        extensions: u,
        hostId: g,
        pluginMentionPresentation: _,
        renderMath: v,
        isBrowserEnabled: T,
        repairOrderedLists: !1,
        textStyle: E,
        children: D,
      })),
      (r[10] = s),
      (r[11] = h),
      (r[12] = l),
      (r[13] = d),
      (r[14] = g),
      (r[15] = _),
      (r[16] = v),
      (r[17] = w),
      (r[18] = T),
      (r[19] = E),
      (r[20] = D),
      (r[21] = O))
    : (O = r[21]);
  let k;
  return (
    r[22] !== a || r[23] !== x || r[24] !== O
      ? ((k = (0, p.jsx)(`div`, { ref: a, className: x, children: O })),
        (r[22] = a),
        (r[23] = x),
        (r[24] = O),
        (r[25] = k))
      : (k = r[25]),
    k
  );
}
var f, p;
function m() {
  return (m = e(() => {
    ((f = o()), r(), i(), s(), l(), (p = a()));
  }))();
}
export { m as n, d as t };
//# sourceMappingURL=user-formatted-text-419e2c3bae0c.js.map
