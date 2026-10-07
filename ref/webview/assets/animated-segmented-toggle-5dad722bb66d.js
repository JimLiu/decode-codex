import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Stn as n,
  Ucn as r,
  cfn as i,
  eln as a,
  sfn as o,
  xtn as s,
} from "./app-shared-122c56612a72.js";
function c(e) {
  let r = (0, l.c)(23),
    {
      ariaLabel: i,
      className: a,
      options: o,
      selectedId: s,
      animateSelection: c,
      size: f,
      onSelect: p,
    } = e,
    m = c === void 0 || c,
    h = f === void 0 ? `default` : f,
    g = (0, u.useId)(),
    _ =
      h === `compact`
        ? `inline-grid gap-0.5 rounded-[10px] bg-surface-secondary/92 p-0.5`
        : `bg-text/10 inline-grid gap-1 rounded-2xl p-1`,
    v;
  r[0] !== a || r[1] !== _
    ? ((v = t(_, a)), (r[0] = a), (r[1] = _), (r[2] = v))
    : (v = r[2]);
  let y = `repeat(${o.length}, minmax(0, 1fr))`,
    b;
  r[3] === y
    ? (b = r[4])
    : ((b = { gridTemplateColumns: y }), (r[3] = y), (r[4] = b));
  let x;
  if (
    r[5] !== m ||
    r[6] !== g ||
    r[7] !== p ||
    r[8] !== o ||
    r[9] !== s ||
    r[10] !== h
  ) {
    let e;
    (r[12] !== m || r[13] !== g || r[14] !== p || r[15] !== s || r[16] !== h
      ? ((e = (e) => {
          let r = e.id === s;
          return (0, d.jsxs)(
            `button`,
            {
              className: t(
                `cursor-interaction relative isolate min-w-0 transition-transform duration-basic active:scale-[0.98]`,
                h === `compact`
                  ? `flex h-6 items-center justify-center rounded-lg px-2 py-0 text-xs leading-4 font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0`
                  : `rounded-xl px-3 py-1.5 text-sm font-medium`,
                r
                  ? (h === `compact` && `text-default`) || `text-black`
                  : `text-secondary`,
              ),
              type: `button`,
              "aria-label": e.ariaLabel,
              "aria-pressed": r,
              onClick: () => {
                p(e.id);
              },
              children: [
                r
                  ? (0, d.jsx)(n.span, {
                      layoutId: m ? g : void 0,
                      className:
                        h === `compact`
                          ? `absolute inset-0 -z-10 rounded-lg bg-surface shadow-sm`
                          : `absolute inset-0 -z-10 rounded-xl bg-white shadow-sm`,
                      transition: { type: `spring`, duration: 0.28, bounce: 0 },
                    })
                  : null,
                e.label,
              ],
            },
            e.id,
          );
        }),
        (r[12] = m),
        (r[13] = g),
        (r[14] = p),
        (r[15] = s),
        (r[16] = h),
        (r[17] = e))
      : (e = r[17]),
      (x = o.map(e)),
      (r[5] = m),
      (r[6] = g),
      (r[7] = p),
      (r[8] = o),
      (r[9] = s),
      (r[10] = h),
      (r[11] = x));
  } else x = r[11];
  let S;
  return (
    r[18] !== i || r[19] !== v || r[20] !== b || r[21] !== x
      ? ((S = (0, d.jsx)(`div`, {
          className: v,
          role: `group`,
          "aria-label": i,
          style: b,
          children: x,
        })),
        (r[18] = i),
        (r[19] = v),
        (r[20] = b),
        (r[21] = x),
        (r[22] = S))
      : (S = r[22]),
    S
  );
}
var l, u, d;
function f() {
  return (f = e(() => {
    ((l = o()), r(), s(), (u = i()), (d = a()));
  }))();
}
export { f as n, c as t };
//# sourceMappingURL=animated-segmented-toggle-5dad722bb66d.js.map
