import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  bE as t,
  eln as n,
  sfn as r,
  xE as i,
} from "./app-shared-122c56612a72.js";
function a() {
  let e = (0, o.c)(2),
    t = i()
      ? `https://persistent.oaistatic.com/beacons/dots/dots-dark-d53fa511a8be295d.svg`
      : `https://persistent.oaistatic.com/beacons/dots/dots-light-28508431038271bf.svg`,
    n;
  return (
    e[0] === t
      ? (n = e[1])
      : ((n = (0, s.jsx)(`img`, {
          className: `h-auto w-full`,
          src: t,
          width: 446,
          height: 238,
          alt: ``,
        })),
        (e[0] = t),
        (e[1] = n)),
    n
  );
}
var o, s;
function c() {
  return (c = e(() => {
    ((o = r()), t(), (s = n()));
  }))();
}
export { c as n, a as t };
//# sourceMappingURL=access-artwork-4a1bd7b60e48.js.map
