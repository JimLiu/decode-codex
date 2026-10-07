import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  ME as n,
  PE as r,
  Ucn as i,
  eln as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
function s(e) {
  let r = (0, l.c)(28),
    i,
    a,
    o,
    s,
    f;
  r[0] === e
    ? ((i = r[1]), (a = r[2]), (o = r[3]), (s = r[4]), (f = r[5]))
    : (({ appearance: s, children: i, className: a, iconOnly: f, ...o } = e),
      (r[0] = e),
      (r[1] = i),
      (r[2] = a),
      (r[3] = o),
      (r[4] = s),
      (r[5] = f));
  let p = s === void 0 ? `compact` : s,
    m = f !== void 0 && f,
    h = p === `blurred`,
    g,
    _,
    v,
    y,
    b,
    x;
  if (r[6] !== a || r[7] !== m || r[8] !== h || r[9] !== o) {
    let e = t(
      `h-6 !bg-media-background/45 !px-2 !py-0 !text-media-foreground enabled:hover:!bg-media-background/60`,
      d,
    );
    (h && m
      ? (e = `group pointer-events-auto h-10 w-10 !bg-transparent !p-0 !text-media-foreground enabled:hover:!bg-transparent`)
      : h &&
        (e = `pointer-events-auto h-10 !bg-media-background/15 !px-3 !py-0 font-medium !text-media-foreground backdrop-blur-md enabled:hover:!bg-media-background/30 focus:!bg-media-background/30`),
      (g = n),
      (_ = o),
      (v = `secondary`),
      (y = h ? `full` : `default`),
      (b = h ? `default` : `icon`),
      (x = t(e, a)),
      (r[6] = a),
      (r[7] = m),
      (r[8] = h),
      (r[9] = o),
      (r[10] = g),
      (r[11] = _),
      (r[12] = v),
      (r[13] = y),
      (r[14] = b),
      (r[15] = x));
  } else
    ((g = r[10]),
      (_ = r[11]),
      (v = r[12]),
      (y = r[13]),
      (b = r[14]),
      (x = r[15]));
  let S;
  r[16] !== i || r[17] !== m || r[18] !== h
    ? ((S =
        h && m
          ? (0, u.jsx)(`span`, {
              className: `flex size-9 items-center justify-center rounded-full bg-media-background/15 backdrop-blur-md group-hover:bg-media-background/30 group-focus:bg-media-background/30`,
              children: i,
            })
          : i),
      (r[16] = i),
      (r[17] = m),
      (r[18] = h),
      (r[19] = S))
    : (S = r[19]);
  let C;
  return (
    r[20] !== g ||
    r[21] !== _ ||
    r[22] !== v ||
    r[23] !== y ||
    r[24] !== b ||
    r[25] !== x ||
    r[26] !== S
      ? ((C = (0, u.jsx)(g, {
          ..._,
          color: v,
          radius: y,
          size: b,
          className: x,
          onPointerUp: c,
          children: S,
        })),
        (r[20] = g),
        (r[21] = _),
        (r[22] = v),
        (r[23] = y),
        (r[24] = b),
        (r[25] = x),
        (r[26] = S),
        (r[27] = C))
      : (C = r[27]),
    C
  );
}
function c(e) {
  e.currentTarget.blur();
}
var l, u, d;
function f() {
  return (f = e(() => {
    ((l = o()),
      i(),
      r(),
      (u = a()),
      (d = `rounded-full bg-media-background/45 font-medium text-media-foreground shadow-sm backdrop-blur-[12px]`));
  }))();
}
export { f as n, s as t };
//# sourceMappingURL=generated-image-gallery-action-button-16182620ed5f.js.map
