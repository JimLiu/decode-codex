import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
import { BXt as i, zXt as a } from "./app-initial-69cd8dbddec5.js";
import { n as o, t as s } from "./browser-c07272df507d.js";
function c(e) {
  let t = (0, l.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = (0, u.jsx)(a, { ...e, content: s })), (t[0] = e), (t[1] = n)),
    n
  );
}
var l, u;
function d() {
  return (d = e(() => {
    ((l = r()), o(), i(), (u = n()));
  }))();
}
function f(e) {
  let t = (0, p.c)(31),
    n,
    r,
    i,
    a;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]))
    : (({ query: n, keyboardTarget: r, onDismiss: i, ...a } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a));
  let o = (0, m.useRef)(null),
    s;
  t[5] === n
    ? (s = t[6])
    : ((s = { inlineQuery: n, manualQuery: void 0 }), (t[5] = n), (t[6] = s));
  let [l, u] = (0, m.useState)(s);
  l.inlineQuery !== n && u({ inlineQuery: n, manualQuery: void 0 });
  let d;
  t[7] !== r || t[8] !== i
    ? ((d = (e) => {
        e.target instanceof Node &&
          !o.current?.contains(e.target) &&
          !r.contains(e.target) &&
          i();
      }),
      (t[7] = r),
      (t[8] = i),
      (t[9] = d))
    : (d = t[9]);
  let f = (0, m.useEffectEvent)(d),
    g;
  t[10] !== f || t[11] !== r.ownerDocument
    ? ((g = () => {
        let e = r.ownerDocument,
          t = (e) => f(e);
        return (
          e.addEventListener(`pointerdown`, t, !0),
          () => e.removeEventListener(`pointerdown`, t, !0)
        );
      }),
      (t[10] = f),
      (t[11] = r.ownerDocument),
      (t[12] = g))
    : (g = t[12]);
  let _;
  (t[13] === r ? (_ = t[14]) : ((_ = [r]), (t[13] = r), (t[14] = _)),
    (0, m.useEffect)(g, _));
  let v, y;
  t[15] !== r || t[16] !== i
    ? ((v = (e) => {
        !e.currentTarget.contains(e.relatedTarget) &&
          !r.contains(e.relatedTarget) &&
          r.ownerDocument.hasFocus() &&
          i();
      }),
      (y = (e) => {
        e.key === `Escape` &&
          !e.nativeEvent.isComposing &&
          (e.preventDefault(), e.stopPropagation(), i(), r.focus());
      }),
      (t[15] = r),
      (t[16] = i),
      (t[17] = v),
      (t[18] = y))
    : ((v = t[17]), (y = t[18]));
  let b = l.manualQuery ?? n,
    x = l.manualQuery ?? ``,
    S;
  t[19] === n
    ? (S = t[20])
    : ((S = (e) => u({ inlineQuery: n, manualQuery: e })),
      (t[19] = n),
      (t[20] = S));
  let C;
  t[21] !== r || t[22] !== a || t[23] !== b || t[24] !== x || t[25] !== S
    ? ((C = (0, h.jsx)(c, {
        ...a,
        autoFocus: !1,
        keyboardTarget: r,
        query: b,
        inputValue: x,
        onQueryChange: S,
      })),
      (t[21] = r),
      (t[22] = a),
      (t[23] = b),
      (t[24] = x),
      (t[25] = S),
      (t[26] = C))
    : (C = t[26]);
  let w;
  return (
    t[27] !== C || t[28] !== v || t[29] !== y
      ? ((w = (0, h.jsx)(`div`, {
          ref: o,
          role: `presentation`,
          onBlur: v,
          onKeyDown: y,
          children: C,
        })),
        (t[27] = C),
        (t[28] = v),
        (t[29] = y),
        (t[30] = w))
      : (w = t[30]),
    w
  );
}
var p, m, h;
function g() {
  return (g = e(() => {
    ((p = r()), (m = t()), d(), (h = n()));
  }))();
}
export { g as n, f as t };
//# sourceMappingURL=inline-59c1f9cca95c.js.map
