import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, sfn as n } from "./app-shared-122c56612a72.js";
import {
  JEn as r,
  ZEn as i,
  aDn as a,
  eDn as o,
} from "./app-initial-69cd8dbddec5.js";
function s(e) {
  let t = (0, m.c)(24),
    {
      isPersistenceReady: n,
      isStreaming: r,
      metadata: i,
      onPersistSelection: a,
      storedActiveToneSectionId: o,
      toneSections: s,
    } = e,
    l = o ?? p(i?.active_option_id),
    [g, _] = (0, h.useState)(),
    v = f(s, d(s, l)),
    y = c(g, s, l, r, n);
  y !== g && _(y);
  let b = f(s, d(s, y?.section.id)),
    x = y != null && (r || y.shouldPersist || y.section.id === l) ? y : void 0,
    S = x == null ? void 0 : b,
    C = r && x != null && S == null ? x : void 0,
    w;
  t[0] !== C || t[1] !== s
    ? ((w = u(s, C)), (t[0] = C), (t[1] = s), (t[2] = w))
    : (w = t[2]);
  let T = w,
    E = S?.id ?? C?.section.id ?? v?.id ?? T?.[0]?.id,
    D = (0, h.useRef)(void 0),
    O = (0, h.useEffectEvent)(a),
    k;
  t[3] !== n ||
  t[4] !== r ||
  t[5] !== b ||
  t[6] !== O ||
  t[7] !== l ||
  t[8] !== y
    ? ((k = () => {
        !r &&
          n &&
          y?.shouldPersist === !0 &&
          y.section.id !== l &&
          b != null &&
          D.current !== y.token &&
          ((D.current = y.token), O(y.section.id));
      }),
      (t[3] = n),
      (t[4] = r),
      (t[5] = b),
      (t[6] = O),
      (t[7] = l),
      (t[8] = y),
      (t[9] = k))
    : (k = t[9]);
  let A;
  (t[10] !== n || t[11] !== r || t[12] !== b || t[13] !== l || t[14] !== y
    ? ((A = [n, r, b, l, y]),
      (t[10] = n),
      (t[11] = r),
      (t[12] = b),
      (t[13] = l),
      (t[14] = y),
      (t[15] = A))
    : (A = t[15]),
    (0, h.useEffect)(k, A));
  let j;
  t[16] !== E || t[17] !== T || t[18] !== _
    ? ((j = (e) => {
        if (e === E) return;
        let t = d(T, e),
          n = f(T, t);
        n != null &&
          _({ index: t, section: n, shouldPersist: !0, token: Symbol() });
      }),
      (t[16] = E),
      (t[17] = T),
      (t[18] = _),
      (t[19] = j))
    : (j = t[19]);
  let M = j,
    N;
  return (
    t[20] !== E || t[21] !== T || t[22] !== M
      ? ((N = {
          activeToneSectionId: E,
          displayedToneSections: T,
          selectToneSection: M,
        }),
        (t[20] = E),
        (t[21] = T),
        (t[22] = M),
        (t[23] = N))
      : (N = t[23]),
    N
  );
}
function c(e, t, n, r, i) {
  let a = e,
    o = d(t, e?.section.id),
    s = f(t, o);
  if (e?.shouldPersist === !0) {
    if (e.section.id === n) {
      if (!r) a = void 0;
      else return l(e, o, s, !1);
    } else if (!r && s == null) a = void 0;
    else return l(e, o, s, !0);
  }
  if (r && e?.shouldPersist === !1 && s == null) return e;
  let c = d(t, n),
    u = f(t, c);
  if (r) return u == null ? (a?.section.id === n ? a : void 0) : l(a, c, u, !1);
  let p = t?.[0];
  if (i && n != null && u == null && p != null) return l(void 0, 0, p, !0);
}
function l(e, t, n, r) {
  return n == null ||
    (e?.index === t &&
      e.section.content === n.content &&
      e.section.id === n.id &&
      e.section.tone === n.tone &&
      e.shouldPersist === r)
    ? e
    : { index: t, section: n, shouldPersist: r, token: e?.token ?? Symbol() };
}
function u(e, t) {
  if (t == null) return e;
  let n = [...(e ?? [])];
  return (
    n.splice(Math.min(Math.max(t.index, 0), 2, n.length), 0, t.section),
    n.slice(0, 3)
  );
}
function d(e, t) {
  return e?.findIndex((e) => e.id === t) ?? -1;
}
function f(e, t) {
  return t < 0 ? void 0 : e?.[t];
}
function p(e) {
  return typeof e == `string` ? e : void 0;
}
var m, h;
function g() {
  return (g = e(() => {
    ((m = n()), r(), a(), (h = t()));
  }))();
}
function _(e, t) {
  let n = e?.findIndex((e) => e.id === t) ?? -1,
    r = e?.[n];
  return n > 0 && r != null
    ? { id: r.id, index: n, isOriginal: !1 }
    : { isOriginal: !0 };
}
function v(e, t) {
  return t == null || o(e).length > 0
    ? e
    : {
        ...e,
        [i]: t.map((e) => ({ content: e.content, id: e.id, label: e.tone })),
      };
}
function y({ nextContent: e, toneSectionId: t, toneSections: n }) {
  if (n == null || n.length === 0 || t == null || !n.some((e) => e.id === t))
    return { activeToneSectionId: void 0, content: e, toneSections: n };
  let r = n.map((n) => (n.id === t ? { ...n, content: e } : n));
  return {
    activeToneSectionId: t,
    content: r[0]?.content ?? e,
    toneSections: r,
  };
}
function b() {
  return (b = e(() => {
    a();
  }))();
}
export { g as a, b as i, v as n, s as o, _ as r, y as t };
//# sourceMappingURL=writing-block-content-update-9701ddd686f3.js.map
