import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  cE as t,
  eln as n,
  f7t as r,
  lE as i,
  sfn as a,
  y7t as o,
} from "./app-shared-122c56612a72.js";
import { Ggn as s, e_n as c } from "./app-initial-69cd8dbddec5.js";
import { Bc as l, Vc as u } from "./app-primary-1a9a7a89414a.js";
import { i as d, r as f } from "./surface-741f49179d52.js";
function p(e) {
  let t = (0, m.c)(26),
    {
      content: n,
      conversationId: r,
      cwd: a,
      hideCodeBlocks: s,
      planKey: u,
      renderSlots: d,
      setTabState: p,
      tabState: g,
    } = e,
    _ = o(c),
    v;
  t[0] !== u || t[1] !== p || t[2] !== g
    ? ((v = (e) => {
        if (e != null)
          return (
            (e.scrollTop = g.planKey === u ? g.scrollTop : 0),
            () => {
              let t = e.scrollTop;
              p((e) =>
                e.planKey === u && e.scrollTop === t
                  ? e
                  : { planKey: u, scrollTop: t },
              );
            }
          );
      }),
      (t[0] = u),
      (t[1] = p),
      (t[2] = g),
      (t[3] = v))
    : (v = t[3]);
  let y = i(v),
    b;
  if (
    t[4] !== n ||
    t[5] !== r ||
    t[6] !== a ||
    t[7] !== s ||
    t[8] !== _ ||
    t[9] !== u ||
    t[10] !== d ||
    t[11] !== y
  ) {
    let e;
    t[13] === r ? (e = t[14]) : ((e = { [l]: r }), (t[13] = r), (t[14] = e));
    let i;
    t[15] !== n || t[16] !== r || t[17] !== a || t[18] !== s || t[19] !== _
      ? ((i = (0, h.jsx)(f, {
          markdown: n,
          conversationId: r,
          cwd: a,
          hideCodeBlocks: s,
          hostId: _,
        })),
        (t[15] = n),
        (t[16] = r),
        (t[17] = a),
        (t[18] = s),
        (t[19] = _),
        (t[20] = i))
      : (i = t[20]);
    let o;
    (t[21] !== u || t[22] !== y || t[23] !== e || t[24] !== i
      ? ((o = (0, h.jsx)(
          `div`,
          {
            ref: y,
            className: `h-full min-h-0 overflow-y-auto px-1`,
            ...e,
            children: i,
          },
          u,
        )),
        (t[21] = u),
        (t[22] = y),
        (t[23] = e),
        (t[24] = i),
        (t[25] = o))
      : (o = t[25]),
      (b = d({ headerRows: [], content: o })),
      (t[4] = n),
      (t[5] = r),
      (t[6] = a),
      (t[7] = s),
      (t[8] = _),
      (t[9] = u),
      (t[10] = d),
      (t[11] = y),
      (t[12] = b));
  } else b = t[12];
  return b;
}
var m, h;
function g() {
  return (g = e(() => {
    ((m = a()), r(), d(), s(), t(), u(), (h = n()));
  }))();
}
g();
export { p as PlanSidePanelTabContent };
//# sourceMappingURL=plan-tab-content-2ec56b160b41.js.map
