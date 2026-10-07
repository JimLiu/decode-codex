import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  K_t as t,
  _dn as n,
  q_t as r,
  udn as i,
} from "./app-shared-122c56612a72.js";
function a(e) {
  let n = t({
    schema_version: 1,
    appearance: {
      schemaVersion: 1,
      shape: `circle`,
      color: e === `gray` ? `authored` : e,
      eyes: `none`,
      eyewear: `none`,
      accessories: [],
      depth: 0.5,
    },
  });
  if (!n) throw Error(`Invalid default avatar`);
  return n;
}
function o() {
  let e = t({
    schema_version: 1,
    appearance: {
      schemaVersion: 1,
      shape: `rounded_triangle`,
      color: `pink`,
      eyes: `oval`,
      eyewear: `none`,
      accessories: [],
      depth: 0.5,
    },
  });
  if (!e) throw Error(`Invalid custom avatar`);
  return e;
}
var s;
function c() {
  return (c = e(() => {
    (i(),
      r(),
      (s = n([
        `gray`,
        `cyan`,
        `yellow`,
        `orchid`,
        `lime`,
        `pink`,
        `coral`,
        `teal`,
        `blue`,
        `violet`,
      ])));
  }))();
}
export { o as i, a as n, c as r, s as t };
//# sourceMappingURL=chooser-state-8d3432e18f7e.js.map
