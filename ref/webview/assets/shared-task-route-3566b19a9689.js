import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  FG as n,
  PG as r,
  Y5t as i,
  eln as a,
  i7t as o,
  n7t as s,
  s7t as c,
  sfn as l,
} from "./app-shared-122c56612a72.js";
import { n as u, t as d } from "./shared-task-dialog-6232d9d82cec.js";
function f() {
  let e = (0, p.c)(15),
    { postId: r } = c(),
    { search: i, hash: a, state: l } = s(),
    u = o(),
    { authMethod: f, isLoading: h } = n();
  if (h) return null;
  if (r == null) {
    let n;
    return (
      e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, m.jsx)(t, { to: `/`, replace: !0 })), (e[0] = n))
        : (n = e[0]),
      n
    );
  }
  if (f === `chatgpt`) {
    let n;
    e[1] !== r || e[2] !== i
      ? ((n = new URLSearchParams(i)),
        n.set(`shared_task`, r),
        (e[1] = r),
        (e[2] = i),
        (e[3] = n))
      : (n = e[3]);
    let o = `?${n}`,
      s;
    e[4] !== a || e[5] !== o
      ? ((s = { pathname: `/scheduled`, search: o, hash: a }),
        (e[4] = a),
        (e[5] = o),
        (e[6] = s))
      : (s = e[6]);
    let c;
    return (
      e[7] !== l || e[8] !== s
        ? ((c = (0, m.jsx)(t, { to: s, state: l, replace: !0 })),
          (e[7] = l),
          (e[8] = s),
          (e[9] = c))
        : (c = e[9]),
      c
    );
  }
  let g;
  e[10] === u
    ? (g = e[11])
    : ((g = () => void u(`/`)), (e[10] = u), (e[11] = g));
  let _;
  return (
    e[12] !== r || e[13] !== g
      ? ((_ = (0, m.jsx)(d, { postId: r, onClose: g })),
        (e[12] = r),
        (e[13] = g),
        (e[14] = _))
      : (_ = e[14]),
    _
  );
}
var p, m;
function h() {
  return (h = e(() => {
    ((p = l()), i(), r(), u(), (m = a()));
  }))();
}
h();
export { f as ScheduledSharedTaskRoute };
//# sourceMappingURL=shared-task-route-3566b19a9689.js.map
