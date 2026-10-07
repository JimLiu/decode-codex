import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  P$ as n,
  cE as r,
  cfn as i,
  eln as a,
  f7t as o,
  lE as s,
  m7t as c,
  sfn as l,
} from "./app-shared-122c56612a72.js";
import { n as u, t as d } from "./input-dd50a2a27b9f.js";
function f(e) {
  let n = (0, p.c)(27),
    r,
    i,
    a,
    o,
    l;
  n[0] === e
    ? ((r = n[1]), (i = n[2]), (a = n[3]), (o = n[4]), (l = n[5]))
    : (({
        conversationId: r,
        providers: o,
        sources: l,
        onNavigate: i,
        ...a
      } = e),
      (n[0] = e),
      (n[1] = r),
      (n[2] = i),
      (n[3] = a),
      (n[4] = o),
      (n[5] = l));
  let u = c(t),
    f;
  n[6] !== r ||
  n[7] !== a.addressValue ||
  n[8] !== a.id ||
  n[9] !== a.panelTarget
    ? ((f = () => ({
        id: a.id,
        conversationId: r,
        panelTarget: a.panelTarget,
        value: a.addressValue,
      })),
      (n[6] = r),
      (n[7] = a.addressValue),
      (n[8] = a.id),
      (n[9] = a.panelTarget),
      (n[10] = f))
    : (f = n[10]);
  let g = s(f),
    _ = s(i),
    v;
  n[11] !== g || n[12] !== _ || n[13] !== o || n[14] !== u
    ? ((v = () => o.map((e) => e(u, { getContext: g, onNavigate: _ }))),
      (n[11] = g),
      (n[12] = _),
      (n[13] = o),
      (n[14] = u),
      (n[15] = v))
    : (v = n[15]);
  let [y] = (0, m.useState)(v),
    b;
  n[16] === l ? (b = n[17]) : ((b = l ?? []), (n[16] = l), (n[17] = b));
  let x;
  n[18] !== y || n[19] !== b
    ? ((x = [...b, ...y]), (n[18] = y), (n[19] = b), (n[20] = x))
    : (x = n[20]);
  let S;
  n[21] === i ? (S = n[22]) : ((S = (e) => i(e, !1)), (n[21] = i), (n[22] = S));
  let C;
  return (
    n[23] !== a || n[24] !== x || n[25] !== S
      ? ((C = (0, h.jsx)(d, { ...a, sources: x, onCommitAddress: S })),
        (n[23] = a),
        (n[24] = x),
        (n[25] = S),
        (n[26] = C))
      : (C = n[26]),
    C
  );
}
var p, m, h;
function g() {
  return (g = e(() => {
    ((p = l()), o(), (m = i()), n(), r(), u(), (h = a()));
  }))();
}
export { g as n, f as t };
//# sourceMappingURL=tab-input-c045f3507357.js.map
