import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  iln as t,
  nln as n,
  rln as r,
  tln as i,
} from "./app-shared-122c56612a72.js";
import {
  a,
  c as o,
  d as s,
  g as c,
  h as l,
  i as u,
  l as d,
  m as f,
  n as p,
  o as m,
  p as h,
  r as g,
  u as _,
} from "./dist-c49309ceeb35.js";
function v(e) {
  if (e < 768) return !1;
  for (let t = 0, n = se.length; ; ) {
    let r = (t + n) >> 1;
    if (e < se[r]) n = r;
    else if (e >= ce[r]) t = r + 1;
    else return !0;
    if (t == n) return !1;
  }
}
function y(e) {
  return e >= 127462 && e <= 127487;
}
function ee(e, t, n = !0, r = !0) {
  return (n ? te : ne)(e, t, r);
}
function te(e, t, n) {
  if (t == e.length) return t;
  t && ie(e.charCodeAt(t)) && ae(e.charCodeAt(t - 1)) && t--;
  let r = re(e, t);
  for (t += oe(r); t < e.length; ) {
    let i = re(e, t);
    if (r == le || i == le || (n && v(i))) ((t += oe(i)), (r = i));
    else if (y(i)) {
      let n = 0,
        r = t - 2;
      for (; r >= 0 && y(re(e, r)); ) (n++, (r -= 2));
      if (n % 2 == 0) break;
      t += 2;
    } else break;
  }
  return t;
}
function ne(e, t, n) {
  for (; t > 1; ) {
    let r = te(e, t - 2, n);
    if (r < t) return r;
    t--;
  }
  return 0;
}
function re(e, t) {
  let n = e.charCodeAt(t);
  if (!ae(n) || t + 1 == e.length) return n;
  let r = e.charCodeAt(t + 1);
  return ie(r) ? ((n - 55296) << 10) + (r - 56320) + 65536 : n;
}
function ie(e) {
  return e >= 56320 && e < 57344;
}
function ae(e) {
  return e >= 55296 && e < 56320;
}
function oe(e) {
  return e < 65536 ? 1 : 2;
}
var se, ce, le;
function ue() {
  return (ue = e(() => {
    ((se = []),
      (ce = []),
      (() => {
        let e =
          `lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o`
            .split(`,`)
            .map((e) => (e ? parseInt(e, 36) : 1));
        for (let t = 0, n = 0; t < e.length; t++)
          (t % 2 ? ce : se).push((n += e[t]));
      })(),
      (le = 8205));
  }))();
}
function de(e) {
  let t = -1;
  for (let n of e) t += n.length + 1;
  return t;
}
function fe(e, t, n = 0, r = 1e9) {
  for (let i = 0, a = 0, o = !0; a < e.length && i <= r; a++) {
    let s = e[a],
      c = i + s.length;
    (c >= n &&
      (c > r && (s = s.slice(0, r - i)),
      i < n && (s = s.slice(n - i)),
      o ? ((t[t.length - 1] += s), (o = !1)) : t.push(s)),
      (i = c + 1));
  }
  return t;
}
function pe(e, t, n) {
  return fe(e, [``], t, n);
}
function me(e, t, n) {
  return (
    (t = Math.max(0, Math.min(e.length, t))),
    [t, Math.max(t, Math.min(e.length, n))]
  );
}
function b(e, t, n = !0, r = !0) {
  return ee(e, t, n, r);
}
function he(e) {
  return e >= 56320 && e < 57344;
}
function ge(e) {
  return e >= 55296 && e < 56320;
}
function _e(e, t) {
  let n = e.charCodeAt(t);
  if (!ge(n) || t + 1 == e.length) return n;
  let r = e.charCodeAt(t + 1);
  return he(r) ? ((n - 55296) << 10) + (r - 56320) + 65536 : n;
}
function ve(e) {
  return e <= 65535
    ? String.fromCharCode(e)
    : ((e -= 65536),
      String.fromCharCode((e >> 10) + 55296, (e & 1023) + 56320));
}
function ye(e) {
  return e < 65536 ? 1 : 2;
}
function x(e, t, n, r = !1) {
  if (t == 0 && n <= 0) return;
  let i = e.length - 2;
  i >= 0 && n <= 0 && n == e[i + 1]
    ? (e[i] += t)
    : i >= 0 && t == 0 && e[i] == 0
      ? (e[i + 1] += n)
      : r
        ? ((e[i] += t), (e[i + 1] += n))
        : e.push(t, n);
}
function be(e, t, n) {
  if (n.length == 0) return;
  let r = (t.length - 2) >> 1;
  if (r < e.length) e[e.length - 1] = e[e.length - 1].append(n);
  else {
    for (; e.length < r; ) e.push(S.empty);
    e.push(n);
  }
}
function xe(e, t, n) {
  let r = e.inserted;
  for (let i = 0, a = 0, o = 0; o < e.sections.length; ) {
    let s = e.sections[o++],
      c = e.sections[o++];
    if (c < 0) ((i += s), (a += s));
    else {
      let l = i,
        u = a,
        d = S.empty;
      for (
        ;
        (l += s),
          (u += c),
          c && r && (d = d.append(r[(o - 2) >> 1])),
          !(n || o == e.sections.length || e.sections[o + 1] < 0);

      )
        ((s = e.sections[o++]), (c = e.sections[o++]));
      (t(i, l, a, u, d), (i = l), (a = u));
    }
  }
}
function Se(e, t, n, r = !1) {
  let i = [],
    a = r ? [] : null,
    o = new ct(e),
    s = new ct(t);
  for (let e = -1; ; )
    if ((o.done && s.len) || (s.done && o.len))
      throw Error(`Mismatched change set lengths`);
    else if (o.ins == -1 && s.ins == -1) {
      let e = Math.min(o.len, s.len);
      (x(i, e, -1), o.forward(e), s.forward(e));
    } else if (
      s.ins >= 0 &&
      (o.ins < 0 ||
        e == o.i ||
        (o.off == 0 && (s.len < o.len || (s.len == o.len && !n))))
    ) {
      let t = s.len;
      for (x(i, s.ins, -1); t; ) {
        let n = Math.min(o.len, t);
        (o.ins >= 0 &&
          e < o.i &&
          o.len <= n &&
          (x(i, 0, o.ins), a && be(a, i, o.text), (e = o.i)),
          o.forward(n),
          (t -= n));
      }
      s.next();
    } else if (o.ins >= 0) {
      let t = 0,
        n = o.len;
      for (; n; )
        if (s.ins == -1) {
          let e = Math.min(n, s.len);
          ((t += e), (n -= e), s.forward(e));
        } else if (s.ins == 0 && s.len < n) ((n -= s.len), s.next());
        else break;
      (x(i, t, e < o.i ? o.ins : 0),
        a && e < o.i && be(a, i, o.text),
        (e = o.i),
        o.forward(o.len - n));
    } else if (o.done && s.done) return a ? T.createSet(i, a) : st.create(i);
    else throw Error(`Mismatched change set lengths`);
}
function Ce(e, t, n = !1) {
  let r = [],
    i = n ? [] : null,
    a = new ct(e),
    o = new ct(t);
  for (let e = !1; ; )
    if (a.done && o.done) return i ? T.createSet(r, i) : st.create(r);
    else if (a.ins == 0) (x(r, a.len, 0, e), a.next());
    else if (o.len == 0 && !o.done)
      (x(r, 0, o.ins, e), i && be(i, r, o.text), o.next());
    else if (a.done || o.done) throw Error(`Mismatched change set lengths`);
    else {
      let t = Math.min(a.len2, o.len),
        n = r.length;
      if (a.ins == -1) {
        let n = o.ins == -1 ? -1 : o.off ? 0 : o.ins;
        (x(r, t, n, e), i && n && be(i, r, o.text));
      } else
        o.ins == -1
          ? (x(r, a.off ? 0 : a.len, t, e), i && be(i, r, a.textBit(t)))
          : (x(r, a.off ? 0 : a.len, o.off ? 0 : o.ins, e),
            i && !o.off && be(i, r, o.text));
      ((e = (a.ins > t || (o.ins >= 0 && o.len > t)) && (e || r.length > n)),
        a.forward2(t),
        o.forward(t));
    }
}
function we(e, t) {
  for (let n of e.ranges)
    if (n.to > t) throw RangeError(`Selection points outside of document`);
}
function Te(e, t) {
  return e == t || (e.length == t.length && e.every((e, n) => e === t[n]));
}
function Ee(e, t, n) {
  if (e.length != t.length) return !1;
  for (let r = 0; r < e.length; r++) if (!n(e[r], t[r])) return !1;
  return !0;
}
function De(e, t) {
  let n = !1;
  for (let r of t) je(e, r) & 1 && (n = !0);
  return n;
}
function Oe(e, t, n) {
  let r = n.map((t) => e[t.id]),
    i = n.map((e) => e.type),
    a = r.filter((e) => !(e & 1)),
    o = e[t.id] >> 1;
  function s(e) {
    let n = [];
    for (let t = 0; t < r.length; t++) {
      let a = Me(e, r[t]);
      if (i[t] == 2) for (let e of a) n.push(e);
      else n.push(a);
    }
    return t.combine(n);
  }
  return {
    create(e) {
      for (let t of r) je(e, t);
      return ((e.values[o] = s(e)), 1);
    },
    update(e, n) {
      if (!De(e, a)) return 0;
      let r = s(e);
      return t.compare(r, e.values[o]) ? 0 : ((e.values[o] = r), 1);
    },
    reconfigure(e, i) {
      let a = De(e, r),
        c = i.config.facets[t.id],
        l = i.facet(t);
      if (c && !a && Te(n, c)) return ((e.values[o] = l), 0);
      let u = s(e);
      return t.compare(u, l) ? ((e.values[o] = l), 0) : ((e.values[o] = u), 1);
    },
  };
}
function ke(e) {
  return (t) => new gt(t, e);
}
function Ae(e, t, n) {
  let r = [[], [], [], [], []],
    i = new Map();
  function a(e, o) {
    let s = i.get(e);
    if (s != null) {
      if (s <= o) return;
      let t = r[s].indexOf(e);
      (t > -1 && r[s].splice(t, 1), e instanceof vt && n.delete(e.compartment));
    }
    if ((i.set(e, o), Array.isArray(e))) for (let t of e) a(t, o);
    else if (e instanceof vt) {
      if (n.has(e.compartment))
        throw RangeError(`Duplicate use of compartment in extensions`);
      let r = t.get(e.compartment) || e.inner;
      (n.set(e.compartment, r), a(r, o));
    } else if (e instanceof gt) a(e.inner, e.prec);
    else if (e instanceof pt) (r[o].push(e), e.provides && a(e.provides, o));
    else if (e instanceof dt)
      (r[o].push(e), e.facet.extensions && a(e.facet.extensions, mt.default));
    else {
      let t = e.extension;
      if (!t)
        throw Error(`Unrecognized extension value in extension set (${e}).`);
      if (t == e)
        throw Error(
          `Unrecognized extension value in extension set (${e}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`,
        );
      a(t, o);
    }
  }
  return (a(e, mt.default), r.reduce((e, t) => e.concat(t)));
}
function je(e, t) {
  if (t & 1) return 2;
  let n = t >> 1,
    r = e.status[n];
  if (r == 4) throw Error(`Cyclic dependency between fields and/or facets`);
  if (r & 2) return r;
  e.status[n] = 4;
  let i = e.computeSlot(e, e.config.dynamicSlots[n]);
  return (e.status[n] = 2 | i);
}
function Me(e, t) {
  return t & 1 ? e.config.staticValues[t >> 1] : e.values[t >> 1];
}
function Ne(e, t) {
  let n = [];
  for (let r = 0, i = 0; ; ) {
    let a, o;
    if (r < e.length && (i == t.length || t[i] >= e[r]))
      ((a = e[r++]), (o = e[r++]));
    else if (i < t.length) ((a = t[i++]), (o = t[i++]));
    else return n;
    !n.length || n[n.length - 1] < a
      ? n.push(a, o)
      : n[n.length - 1] < o && (n[n.length - 1] = o);
  }
}
function Pe(e, t, n) {
  let r, i, a;
  return (
    n
      ? ((r = t.changes),
        (i = T.empty(t.changes.length)),
        (a = e.changes.compose(t.changes)))
      : ((r = t.changes.map(e.changes)),
        (i = e.changes.mapDesc(t.changes, !0)),
        (a = e.changes.compose(r))),
    {
      changes: a,
      selection: t.selection ? t.selection.map(i) : e.selection?.map(r),
      effects: O.mapEffects(e.effects, r).concat(O.mapEffects(t.effects, i)),
      annotations: e.annotations.length
        ? e.annotations.concat(t.annotations)
        : t.annotations,
      scrollIntoView: e.scrollIntoView || t.scrollIntoView,
    }
  );
}
function Fe(e, t, n) {
  let r = t.selection,
    i = ze(t.annotations);
  return (
    t.userEvent && (i = i.concat(k.userEvent.of(t.userEvent))),
    {
      changes:
        t.changes instanceof T
          ? t.changes
          : T.of(t.changes || [], n, e.facet(St)),
      selection: r && (r instanceof E ? r : E.single(r.anchor, r.head)),
      effects: ze(t.effects),
      annotations: i,
      scrollIntoView: !!t.scrollIntoView,
    }
  );
}
function Ie(e, t, n) {
  let r = Fe(e, t.length ? t[0] : {}, e.doc.length);
  t.length && t[0].filter === !1 && (n = !1);
  for (let i = 1; i < t.length; i++) {
    t[i].filter === !1 && (n = !1);
    let a = !!t[i].sequential;
    r = Pe(r, Fe(e, t[i], a ? r.changes.newLength : e.doc.length), a);
  }
  let i = k.create(
    e,
    r.changes,
    r.selection,
    r.effects,
    r.annotations,
    r.scrollIntoView,
  );
  return Re(n ? Le(i) : i);
}
function Le(e) {
  let t = e.startState,
    n = !0;
  for (let r of t.facet(Ct)) {
    let t = r(e);
    if (t === !1) {
      n = !1;
      break;
    }
    Array.isArray(t) && (n = n === !0 ? t : Ne(n, t));
  }
  if (n !== !0) {
    let r, i;
    if (n === !1) ((i = e.changes.invertedDesc), (r = T.empty(t.doc.length)));
    else {
      let t = e.changes.filter(n);
      ((r = t.changes), (i = t.filtered.mapDesc(t.changes).invertedDesc));
    }
    e = k.create(
      t,
      r,
      e.selection && e.selection.map(i),
      O.mapEffects(e.effects, i),
      e.annotations,
      e.scrollIntoView,
    );
  }
  let r = t.facet(wt);
  for (let n = r.length - 1; n >= 0; n--) {
    let i = r[n](e);
    e =
      i instanceof k
        ? i
        : Array.isArray(i) && i.length == 1 && i[0] instanceof k
          ? i[0]
          : Ie(t, ze(i), !1);
  }
  return e;
}
function Re(e) {
  let t = e.startState,
    n = t.facet(Tt),
    r = e;
  for (let i = n.length - 1; i >= 0; i--) {
    let a = n[i](e);
    a &&
      Object.keys(a).length &&
      (r = Pe(r, Fe(t, a, e.changes.newLength), !0));
  }
  return r == e
    ? e
    : k.create(
        t,
        e.changes,
        e.selection,
        r.effects,
        r.annotations,
        r.scrollIntoView,
      );
}
function ze(e) {
  return e == null ? At : Array.isArray(e) ? e : [e];
}
function Be(e) {
  if (Mt) return Mt.test(e);
  for (let t = 0; t < e.length; t++) {
    let n = e[t];
    if (
      /\w/.test(n) ||
      (n > `` && (n.toUpperCase() != n.toLowerCase() || jt.test(n)))
    )
      return !0;
  }
  return !1;
}
function Ve(e) {
  return (t) => {
    if (!/\S/.test(t)) return A.Space;
    if (Be(t)) return A.Word;
    for (let n = 0; n < e.length; n++) if (t.indexOf(e[n]) > -1) return A.Word;
    return A.Other;
  };
}
function He(e, t, n = {}) {
  let r = {};
  for (let t of e)
    for (let e of Object.keys(t)) {
      let i = t[e],
        a = r[e];
      if (a === void 0) r[e] = i;
      else if (a !== i && i !== void 0) {
        if (Object.hasOwnProperty.call(n, e)) r[e] = n[e](a, i);
        else throw Error(`Config merge conflict for field ` + e);
      }
    }
  for (let e in t) r[e] === void 0 && (r[e] = t[e]);
  return r;
}
function Ue(e, t) {
  return e == t || (e.constructor == t.constructor && e.eq(t));
}
function We(e, t) {
  return e.from - t.from || e.value.startSide - t.value.startSide;
}
function Ge(e) {
  if (e.length > 1)
    for (let t = e[0], n = 1; n < e.length; n++) {
      let r = e[n];
      if (We(t, r) > 0) return e.slice().sort(We);
      t = r;
    }
  return e;
}
function Ke(e, t, n) {
  let r = new Map();
  for (let t of e)
    for (let e = 0; e < t.chunk.length; e++)
      t.chunk[e].maxPoint <= 0 && r.set(t.chunk[e], t.chunkPos[e]);
  let i = new Set();
  for (let e of t)
    for (let t = 0; t < e.chunk.length; t++) {
      let a = r.get(e.chunk[t]);
      a != null &&
        (n ? n.mapPos(a) : a) == e.chunkPos[t] &&
        !n?.touchesRange(a, a + e.chunk[t].length) &&
        i.add(e.chunk[t]);
    }
  return i;
}
function qe(e, t) {
  for (let n = e[t]; ; ) {
    let r = (t << 1) + 1;
    if (r >= e.length) break;
    let i = e[r];
    if (
      (r + 1 < e.length && i.compare(e[r + 1]) >= 0 && ((i = e[r + 1]), r++),
      n.compare(i) < 0)
    )
      break;
    ((e[r] = n), (e[t] = i), (t = r));
  }
}
function Je(e, t, n, r, i, a) {
  (e.goto(t), n.goto(r));
  let o = r + i,
    s = r,
    c = r - t,
    l = !!a.boundChange;
  for (let t = !1; ; ) {
    let r = e.to + c - n.to,
      i = r || e.endSide - n.endSide,
      u = i < 0 ? e.to + c : n.to,
      d = Math.min(u, o);
    if (
      (e.point || n.point
        ? ((e.point &&
            n.point &&
            Ue(e.point, n.point) &&
            Ye(e.activeForPoint(e.to), n.activeForPoint(n.to))) ||
            a.comparePoint(s, d, e.point, n.point),
          (t = !1))
        : (t && a.boundChange(s),
          d > s &&
            !Ye(e.active, n.active) &&
            a.compareRange(s, d, e.active, n.active),
          l && d < o && (r || e.openEnd(u) != n.openEnd(u)) && (t = !0)),
      u > o)
    )
      break;
    ((s = u), i <= 0 && e.next(), i >= 0 && n.next());
  }
}
function Ye(e, t) {
  if (e.length != t.length) return !1;
  for (let n = 0; n < e.length; n++)
    if (e[n] != t[n] && !Ue(e[n], t[n])) return !1;
  return !0;
}
function Xe(e, t) {
  for (let n = t, r = e.length - 1; n < r; n++) e[n] = e[n + 1];
  e.pop();
}
function Ze(e, t, n) {
  for (let n = e.length - 1; n >= t; n--) e[n + 1] = e[n];
  e[t] = n;
}
function Qe(e, t) {
  let n = -1,
    r = 1e9;
  for (let i = 0; i < t.length; i++)
    (t[i] - r || e[i].endSide - e[n].endSide) < 0 && ((n = i), (r = t[i]));
  return n;
}
function $e(e, t, n = e.length) {
  let r = 0;
  for (let i = 0; i < n && i < e.length; )
    e.charCodeAt(i) == 9 ? ((r += t - (r % t)), i++) : (r++, (i = b(e, i)));
  return r;
}
function et(e, t, n, r) {
  for (let r = 0, i = 0; ; ) {
    if (i >= t) return r;
    if (r == e.length) break;
    ((i += e.charCodeAt(r) == 9 ? n - (i % n) : 1), (r = b(e, r)));
  }
  return r === !0 ? -1 : e.length;
}
var S,
  C,
  tt,
  nt,
  rt,
  it,
  at,
  ot,
  w,
  st,
  T,
  ct,
  lt,
  E,
  ut,
  D,
  dt,
  ft,
  pt,
  mt,
  ht,
  gt,
  _t,
  vt,
  yt,
  bt,
  xt,
  St,
  Ct,
  wt,
  Tt,
  Et,
  Dt,
  Ot,
  kt,
  O,
  k,
  At,
  A,
  jt,
  Mt,
  j,
  Nt,
  Pt,
  Ft,
  M,
  It,
  Lt,
  Rt,
  zt;
function Bt() {
  return (Bt = e(() => {
    (ue(),
      (S = class e {
        lineAt(e) {
          if (e < 0 || e > this.length)
            throw RangeError(
              `Invalid position ${e} in document of length ${this.length}`,
            );
          return this.lineInner(e, !1, 1, 0);
        }
        line(e) {
          if (e < 1 || e > this.lines)
            throw RangeError(
              `Invalid line number ${e} in ${this.lines}-line document`,
            );
          return this.lineInner(e, !0, 1, 0);
        }
        replace(e, t, n) {
          [e, t] = me(this, e, t);
          let r = [];
          return (
            this.decompose(0, e, r, 2),
            n.length && n.decompose(0, n.length, r, 3),
            this.decompose(t, this.length, r, 1),
            tt.from(r, this.length - (t - e) + n.length)
          );
        }
        append(e) {
          return this.replace(this.length, this.length, e);
        }
        slice(e, t = this.length) {
          [e, t] = me(this, e, t);
          let n = [];
          return (this.decompose(e, t, n, 0), tt.from(n, t - e));
        }
        eq(e) {
          if (e == this) return !0;
          if (e.length != this.length || e.lines != this.lines) return !1;
          let t = this.scanIdentical(e, 1),
            n = this.length - this.scanIdentical(e, -1),
            r = new nt(this),
            i = new nt(e);
          for (let e = t, a = t; ; ) {
            if (
              (r.next(e),
              i.next(e),
              (e = 0),
              r.lineBreak != i.lineBreak ||
                r.done != i.done ||
                r.value != i.value)
            )
              return !1;
            if (((a += r.value.length), r.done || a >= n)) return !0;
          }
        }
        iter(e = 1) {
          return new nt(this, e);
        }
        iterRange(e, t = this.length) {
          return new rt(this, e, t);
        }
        iterLines(e, t) {
          let n;
          if (e == null) n = this.iter();
          else {
            t ??= this.lines + 1;
            let r = this.line(e).from;
            n = this.iterRange(
              r,
              Math.max(
                r,
                t == this.lines + 1
                  ? this.length
                  : t <= 1
                    ? 0
                    : this.line(t - 1).to,
              ),
            );
          }
          return new it(n);
        }
        toString() {
          return this.sliceString(0);
        }
        toJSON() {
          let e = [];
          return (this.flatten(e), e);
        }
        constructor() {}
        static of(t) {
          if (t.length == 0)
            throw RangeError(`A document must have at least one line`);
          return t.length == 1 && !t[0]
            ? e.empty
            : t.length <= 32
              ? new C(t)
              : tt.from(C.split(t, []));
        }
      }),
      (C = class e extends S {
        constructor(e, t = de(e)) {
          (super(), (this.text = e), (this.length = t));
        }
        get lines() {
          return this.text.length;
        }
        get children() {
          return null;
        }
        lineInner(e, t, n, r) {
          for (let i = 0; ; i++) {
            let a = this.text[i],
              o = r + a.length;
            if ((t ? n : o) >= e) return new at(r, o, n, a);
            ((r = o + 1), n++);
          }
        }
        decompose(t, n, r, i) {
          let a =
            t <= 0 && n >= this.length
              ? this
              : new e(
                  pe(this.text, t, n),
                  Math.min(n, this.length) - Math.max(0, t),
                );
          if (i & 1) {
            let t = r.pop(),
              n = fe(a.text, t.text.slice(), 0, a.length);
            if (n.length <= 32) r.push(new e(n, t.length + a.length));
            else {
              let t = n.length >> 1;
              r.push(new e(n.slice(0, t)), new e(n.slice(t)));
            }
          } else r.push(a);
        }
        replace(t, n, r) {
          if (!(r instanceof e)) return super.replace(t, n, r);
          [t, n] = me(this, t, n);
          let i = fe(this.text, fe(r.text, pe(this.text, 0, t)), n),
            a = this.length + r.length - (n - t);
          return i.length <= 32 ? new e(i, a) : tt.from(e.split(i, []), a);
        }
        sliceString(
          e,
          t = this.length,
          n = `
`,
        ) {
          [e, t] = me(this, e, t);
          let r = ``;
          for (let i = 0, a = 0; i <= t && a < this.text.length; a++) {
            let o = this.text[a],
              s = i + o.length;
            (i > e && a && (r += n),
              e < s && t > i && (r += o.slice(Math.max(0, e - i), t - i)),
              (i = s + 1));
          }
          return r;
        }
        flatten(e) {
          for (let t of this.text) e.push(t);
        }
        scanIdentical() {
          return 0;
        }
        static split(t, n) {
          let r = [],
            i = -1;
          for (let a of t)
            (r.push(a),
              (i += a.length + 1),
              r.length == 32 && (n.push(new e(r, i)), (r = []), (i = -1)));
          return (i > -1 && n.push(new e(r, i)), n);
        }
      }),
      (tt = class e extends S {
        constructor(e, t) {
          (super(), (this.children = e), (this.length = t), (this.lines = 0));
          for (let t of e) this.lines += t.lines;
        }
        lineInner(e, t, n, r) {
          for (let i = 0; ; i++) {
            let a = this.children[i],
              o = r + a.length,
              s = n + a.lines - 1;
            if ((t ? s : o) >= e) return a.lineInner(e, t, n, r);
            ((r = o + 1), (n = s + 1));
          }
        }
        decompose(e, t, n, r) {
          for (let i = 0, a = 0; a <= t && i < this.children.length; i++) {
            let o = this.children[i],
              s = a + o.length;
            if (e <= s && t >= a) {
              let i = r & ((a <= e) | (s >= t ? 2 : 0));
              a >= e && s <= t && !i
                ? n.push(o)
                : o.decompose(e - a, t - a, n, i);
            }
            a = s + 1;
          }
        }
        replace(t, n, r) {
          if ((([t, n] = me(this, t, n)), r.lines < this.lines))
            for (let i = 0, a = 0; i < this.children.length; i++) {
              let o = this.children[i],
                s = a + o.length;
              if (t >= a && n <= s) {
                let c = o.replace(t - a, n - a, r),
                  l = this.lines - o.lines + c.lines;
                if (c.lines < l >> 4 && c.lines > l >> 6) {
                  let a = this.children.slice();
                  return (
                    (a[i] = c),
                    new e(a, this.length - (n - t) + r.length)
                  );
                }
                return super.replace(a, s, c);
              }
              a = s + 1;
            }
          return super.replace(t, n, r);
        }
        sliceString(
          e,
          t = this.length,
          n = `
`,
        ) {
          [e, t] = me(this, e, t);
          let r = ``;
          for (let i = 0, a = 0; i < this.children.length && a <= t; i++) {
            let o = this.children[i],
              s = a + o.length;
            (a > e && i && (r += n),
              e < s && t > a && (r += o.sliceString(e - a, t - a, n)),
              (a = s + 1));
          }
          return r;
        }
        flatten(e) {
          for (let t of this.children) t.flatten(e);
        }
        scanIdentical(t, n) {
          if (!(t instanceof e)) return 0;
          let r = 0,
            [i, a, o, s] =
              n > 0
                ? [0, 0, this.children.length, t.children.length]
                : [this.children.length - 1, t.children.length - 1, -1, -1];
          for (; ; i += n, a += n) {
            if (i == o || a == s) return r;
            let e = this.children[i],
              c = t.children[a];
            if (e != c) return r + e.scanIdentical(c, n);
            r += e.length + 1;
          }
        }
        static from(t, n = t.reduce((e, t) => e + t.length + 1, -1)) {
          let r = 0;
          for (let e of t) r += e.lines;
          if (r < 32) {
            let e = [];
            for (let n of t) n.flatten(e);
            return new C(e, n);
          }
          let i = Math.max(32, r >> 5),
            a = i << 1,
            o = i >> 1,
            s = [],
            c = 0,
            l = -1,
            u = [];
          function d(t) {
            let n;
            if (t.lines > a && t instanceof e) for (let e of t.children) d(e);
            else
              t.lines > o && (c > o || !c)
                ? (f(), s.push(t))
                : t instanceof C &&
                    c &&
                    (n = u[u.length - 1]) instanceof C &&
                    t.lines + n.lines <= 32
                  ? ((c += t.lines),
                    (l += t.length + 1),
                    (u[u.length - 1] = new C(
                      n.text.concat(t.text),
                      n.length + 1 + t.length,
                    )))
                  : (c + t.lines > i && f(),
                    (c += t.lines),
                    (l += t.length + 1),
                    u.push(t));
          }
          function f() {
            c != 0 &&
              (s.push(u.length == 1 ? u[0] : e.from(u, l)),
              (l = -1),
              (c = u.length = 0));
          }
          for (let e of t) d(e);
          return (f(), s.length == 1 ? s[0] : new e(s, n));
        }
      }),
      (S.empty = new C([``], 0)),
      (nt = class {
        constructor(e, t = 1) {
          ((this.dir = t),
            (this.done = !1),
            (this.lineBreak = !1),
            (this.value = ``),
            (this.nodes = [e]),
            (this.offsets = [
              t > 0
                ? 1
                : (e instanceof C ? e.text.length : e.children.length) << 1,
            ]));
        }
        nextInner(e, t) {
          for (this.done = this.lineBreak = !1; ; ) {
            let n = this.nodes.length - 1,
              r = this.nodes[n],
              i = this.offsets[n],
              a = i >> 1,
              o = r instanceof C ? r.text.length : r.children.length;
            if (a == (t > 0 ? o : 0)) {
              if (n == 0) return ((this.done = !0), (this.value = ``), this);
              (t > 0 && this.offsets[n - 1]++,
                this.nodes.pop(),
                this.offsets.pop());
            } else if ((i & 1) == (t > 0 ? 0 : 1)) {
              if (((this.offsets[n] += t), e == 0))
                return (
                  (this.lineBreak = !0),
                  (this.value = `
`),
                  this
                );
              e--;
            } else if (r instanceof C) {
              let i = r.text[a + (t < 0 ? -1 : 0)];
              if (((this.offsets[n] += t), i.length > Math.max(0, e)))
                return (
                  (this.value =
                    e == 0 ? i : t > 0 ? i.slice(e) : i.slice(0, i.length - e)),
                  this
                );
              e -= i.length;
            } else {
              let i = r.children[a + (t < 0 ? -1 : 0)];
              e > i.length
                ? ((e -= i.length), (this.offsets[n] += t))
                : (t < 0 && this.offsets[n]--,
                  this.nodes.push(i),
                  this.offsets.push(
                    t > 0
                      ? 1
                      : (i instanceof C ? i.text.length : i.children.length) <<
                          1,
                  ));
            }
          }
        }
        next(e = 0) {
          return (
            e < 0 && (this.nextInner(-e, -this.dir), (e = this.value.length)),
            this.nextInner(e, this.dir)
          );
        }
      }),
      (rt = class {
        constructor(e, t, n) {
          ((this.value = ``),
            (this.done = !1),
            (this.cursor = new nt(e, t > n ? -1 : 1)),
            (this.pos = t > n ? e.length : 0),
            (this.from = Math.min(t, n)),
            (this.to = Math.max(t, n)));
        }
        nextInner(e, t) {
          if (t < 0 ? this.pos <= this.from : this.pos >= this.to)
            return ((this.value = ``), (this.done = !0), this);
          e += Math.max(0, t < 0 ? this.pos - this.to : this.from - this.pos);
          let n = t < 0 ? this.pos - this.from : this.to - this.pos;
          (e > n && (e = n), (n -= e));
          let { value: r } = this.cursor.next(e);
          return (
            (this.pos += (r.length + e) * t),
            (this.value =
              r.length <= n
                ? r
                : t < 0
                  ? r.slice(r.length - n)
                  : r.slice(0, n)),
            (this.done = !this.value),
            this
          );
        }
        next(e = 0) {
          return (
            e < 0
              ? (e = Math.max(e, this.from - this.pos))
              : e > 0 && (e = Math.min(e, this.to - this.pos)),
            this.nextInner(e, this.cursor.dir)
          );
        }
        get lineBreak() {
          return this.cursor.lineBreak && this.value != ``;
        }
      }),
      (it = class {
        constructor(e) {
          ((this.inner = e),
            (this.afterBreak = !0),
            (this.value = ``),
            (this.done = !1));
        }
        next(e = 0) {
          let { done: t, lineBreak: n, value: r } = this.inner.next(e);
          return (
            t && this.afterBreak
              ? ((this.value = ``), (this.afterBreak = !1))
              : t
                ? ((this.done = !0), (this.value = ``))
                : n
                  ? this.afterBreak
                    ? (this.value = ``)
                    : ((this.afterBreak = !0), this.next())
                  : ((this.value = r), (this.afterBreak = !1)),
            this
          );
        }
        get lineBreak() {
          return !1;
        }
      }),
      typeof Symbol < `u` &&
        ((S.prototype[Symbol.iterator] = function () {
          return this.iter();
        }),
        (nt.prototype[Symbol.iterator] =
          rt.prototype[Symbol.iterator] =
          it.prototype[Symbol.iterator] =
            function () {
              return this;
            })),
      (at = class {
        constructor(e, t, n, r) {
          ((this.from = e), (this.to = t), (this.number = n), (this.text = r));
        }
        get length() {
          return this.to - this.from;
        }
      }),
      (ot = /\r\n?|\n/),
      (w = (function (e) {
        return (
          (e[(e.Simple = 0)] = `Simple`),
          (e[(e.TrackDel = 1)] = `TrackDel`),
          (e[(e.TrackBefore = 2)] = `TrackBefore`),
          (e[(e.TrackAfter = 3)] = `TrackAfter`),
          e
        );
      })((w ||= {}))),
      (st = class e {
        constructor(e) {
          this.sections = e;
        }
        get length() {
          let e = 0;
          for (let t = 0; t < this.sections.length; t += 2)
            e += this.sections[t];
          return e;
        }
        get newLength() {
          let e = 0;
          for (let t = 0; t < this.sections.length; t += 2) {
            let n = this.sections[t + 1];
            e += n < 0 ? this.sections[t] : n;
          }
          return e;
        }
        get empty() {
          return (
            this.sections.length == 0 ||
            (this.sections.length == 2 && this.sections[1] < 0)
          );
        }
        iterGaps(e) {
          for (let t = 0, n = 0, r = 0; t < this.sections.length; ) {
            let i = this.sections[t++],
              a = this.sections[t++];
            (a < 0 ? (e(n, r, i), (r += i)) : (r += a), (n += i));
          }
        }
        iterChangedRanges(e, t = !1) {
          xe(this, e, t);
        }
        get invertedDesc() {
          let t = [];
          for (let e = 0; e < this.sections.length; ) {
            let n = this.sections[e++],
              r = this.sections[e++];
            r < 0 ? t.push(n, r) : t.push(r, n);
          }
          return new e(t);
        }
        composeDesc(e) {
          return this.empty ? e : e.empty ? this : Ce(this, e);
        }
        mapDesc(e, t = !1) {
          return e.empty ? this : Se(this, e, t);
        }
        mapPos(e, t = -1, n = w.Simple) {
          let r = 0,
            i = 0;
          for (let a = 0; a < this.sections.length; ) {
            let o = this.sections[a++],
              s = this.sections[a++],
              c = r + o;
            if (s < 0) {
              if (c > e) return i + (e - r);
              i += o;
            } else {
              if (
                n != w.Simple &&
                c >= e &&
                ((n == w.TrackDel && r < e && c > e) ||
                  (n == w.TrackBefore && r < e) ||
                  (n == w.TrackAfter && c > e))
              )
                return null;
              if (c > e || (c == e && t < 0 && !o))
                return e == r || t < 0 ? i : i + s;
              i += s;
            }
            r = c;
          }
          if (e > r)
            throw RangeError(
              `Position ${e} is out of range for changeset of length ${r}`,
            );
          return i;
        }
        touchesRange(e, t = e) {
          for (let n = 0, r = 0; n < this.sections.length && r <= t; ) {
            let i = this.sections[n++],
              a = this.sections[n++],
              o = r + i;
            if (a >= 0 && r <= t && o >= e)
              return r < e && o > t ? `cover` : !0;
            r = o;
          }
          return !1;
        }
        toString() {
          let e = ``;
          for (let t = 0; t < this.sections.length; ) {
            let n = this.sections[t++],
              r = this.sections[t++];
            e += (e ? ` ` : ``) + n + (r >= 0 ? `:` + r : ``);
          }
          return e;
        }
        toJSON() {
          return this.sections;
        }
        static fromJSON(t) {
          if (
            !Array.isArray(t) ||
            t.length % 2 ||
            t.some((e) => typeof e != `number`)
          )
            throw RangeError(`Invalid JSON representation of ChangeDesc`);
          return new e(t);
        }
        static create(t) {
          return new e(t);
        }
      }),
      (T = class e extends st {
        constructor(e, t) {
          (super(e), (this.inserted = t));
        }
        apply(e) {
          if (this.length != e.length)
            throw RangeError(
              `Applying change set to a document with the wrong length`,
            );
          return (
            xe(this, (t, n, r, i, a) => (e = e.replace(r, r + (n - t), a)), !1),
            e
          );
        }
        mapDesc(e, t = !1) {
          return Se(this, e, t, !0);
        }
        invert(t) {
          let n = this.sections.slice(),
            r = [];
          for (let e = 0, i = 0; e < n.length; e += 2) {
            let a = n[e],
              o = n[e + 1];
            if (o >= 0) {
              ((n[e] = o), (n[e + 1] = a));
              let s = e >> 1;
              for (; r.length < s; ) r.push(S.empty);
              r.push(a ? t.slice(i, i + a) : S.empty);
            }
            i += a;
          }
          return new e(n, r);
        }
        compose(e) {
          return this.empty ? e : e.empty ? this : Ce(this, e, !0);
        }
        map(e, t = !1) {
          return e.empty ? this : Se(this, e, t, !0);
        }
        iterChanges(e, t = !1) {
          xe(this, e, t);
        }
        get desc() {
          return st.create(this.sections);
        }
        filter(t) {
          let n = [],
            r = [],
            i = [],
            a = new ct(this);
          done: for (let e = 0, o = 0; ; ) {
            let s = e == t.length ? 1e9 : t[e++];
            for (; o < s || (o == s && a.len == 0); ) {
              if (a.done) break done;
              let e = Math.min(a.len, s - o);
              x(i, e, -1);
              let t = a.ins == -1 ? -1 : a.off == 0 ? a.ins : 0;
              (x(n, e, t), t > 0 && be(r, n, a.text), a.forward(e), (o += e));
            }
            let c = t[e++];
            for (; o < c; ) {
              if (a.done) break done;
              let e = Math.min(a.len, c - o);
              (x(n, e, -1),
                x(i, e, a.ins == -1 ? -1 : a.off == 0 ? a.ins : 0),
                a.forward(e),
                (o += e));
            }
          }
          return { changes: new e(n, r), filtered: st.create(i) };
        }
        toJSON() {
          let e = [];
          for (let t = 0; t < this.sections.length; t += 2) {
            let n = this.sections[t],
              r = this.sections[t + 1];
            r < 0
              ? e.push(n)
              : r == 0
                ? e.push([n])
                : e.push([n].concat(this.inserted[t >> 1].toJSON()));
          }
          return e;
        }
        static of(t, n, r) {
          let i = [],
            a = [],
            o = 0,
            s = null;
          function c(t = !1) {
            if (!t && !i.length) return;
            o < n && x(i, n - o, -1);
            let r = new e(i, a);
            ((s = s ? s.compose(r.map(s)) : r), (i = []), (a = []), (o = 0));
          }
          function l(t) {
            if (Array.isArray(t)) for (let e of t) l(e);
            else if (t instanceof e) {
              if (t.length != n)
                throw RangeError(
                  `Mismatched change set length (got ${t.length}, expected ${n})`,
                );
              (c(), (s = s ? s.compose(t.map(s)) : t));
            } else {
              let { from: e, to: s = e, insert: l } = t;
              if (e > s || e < 0 || s > n)
                throw RangeError(
                  `Invalid change range ${e} to ${s} (in doc of length ${n})`,
                );
              let u = l
                  ? typeof l == `string`
                    ? S.of(l.split(r || ot))
                    : l
                  : S.empty,
                d = u.length;
              if (e == s && d == 0) return;
              (e < o && c(),
                e > o && x(i, e - o, -1),
                x(i, s - e, d),
                be(a, i, u),
                (o = s));
            }
          }
          return (l(t), c(!s), s);
        }
        static empty(t) {
          return new e(t ? [t, -1] : [], []);
        }
        static fromJSON(t) {
          if (!Array.isArray(t))
            throw RangeError(`Invalid JSON representation of ChangeSet`);
          let n = [],
            r = [];
          for (let e = 0; e < t.length; e++) {
            let i = t[e];
            if (typeof i == `number`) n.push(i, -1);
            else if (
              !Array.isArray(i) ||
              typeof i[0] != `number` ||
              i.some((e, t) => t && typeof e != `string`)
            )
              throw RangeError(`Invalid JSON representation of ChangeSet`);
            else if (i.length == 1) n.push(i[0], 0);
            else {
              for (; r.length < e; ) r.push(S.empty);
              ((r[e] = S.of(i.slice(1))), n.push(i[0], r[e].length));
            }
          }
          return new e(n, r);
        }
        static createSet(t, n) {
          return new e(t, n);
        }
      }),
      (ct = class {
        constructor(e) {
          ((this.set = e), (this.i = 0), this.next());
        }
        next() {
          let { sections: e } = this.set;
          (this.i < e.length
            ? ((this.len = e[this.i++]), (this.ins = e[this.i++]))
            : ((this.len = 0), (this.ins = -2)),
            (this.off = 0));
        }
        get done() {
          return this.ins == -2;
        }
        get len2() {
          return this.ins < 0 ? this.len : this.ins;
        }
        get text() {
          let { inserted: e } = this.set,
            t = (this.i - 2) >> 1;
          return t >= e.length ? S.empty : e[t];
        }
        textBit(e) {
          let { inserted: t } = this.set,
            n = (this.i - 2) >> 1;
          return n >= t.length && !e
            ? S.empty
            : t[n].slice(this.off, e == null ? void 0 : this.off + e);
        }
        forward(e) {
          e == this.len ? this.next() : ((this.len -= e), (this.off += e));
        }
        forward2(e) {
          this.ins == -1
            ? this.forward(e)
            : e == this.ins
              ? this.next()
              : ((this.ins -= e), (this.off += e));
        }
      }),
      (lt = class e {
        constructor(e, t, n, r) {
          ((this.from = e),
            (this.to = t),
            (this.flags = n),
            (this.goalColumn = r));
        }
        get anchor() {
          return this.flags & 32 ? this.to : this.from;
        }
        get head() {
          return this.flags & 32 ? this.from : this.to;
        }
        get empty() {
          return this.from == this.to;
        }
        get assoc() {
          return this.flags & 8 ? -1 : this.flags & 16 ? 1 : 0;
        }
        get undirectional() {
          return (this.flags & 64) > 0;
        }
        get bidiLevel() {
          let e = this.flags & 7;
          return e == 7 ? null : e;
        }
        map(t, n = -1) {
          let r, i;
          return (
            this.empty
              ? (r = i = t.mapPos(this.from, n))
              : ((r = t.mapPos(this.from, 1)), (i = t.mapPos(this.to, -1))),
            r == this.from && i == this.to
              ? this
              : new e(r, i, this.flags, this.goalColumn)
          );
        }
        extend(e, t = e, n = 0) {
          if (e <= this.anchor && t >= this.anchor)
            return E.range(e, t, void 0, void 0, n);
          let r = Math.abs(e - this.anchor) > Math.abs(t - this.anchor) ? e : t;
          return E.range(this.anchor, r, void 0, void 0, n);
        }
        eq(e, t = !1) {
          return (
            this.anchor == e.anchor &&
            this.head == e.head &&
            this.goalColumn == e.goalColumn &&
            (!t || !this.empty || this.assoc == e.assoc)
          );
        }
        toJSON() {
          return { anchor: this.anchor, head: this.head };
        }
        static fromJSON(e) {
          if (!e || typeof e.anchor != `number` || typeof e.head != `number`)
            throw RangeError(`Invalid JSON representation for SelectionRange`);
          return E.range(e.anchor, e.head);
        }
        static create(t, n, r, i) {
          return new e(t, n, r, i);
        }
      }),
      (E = class e {
        constructor(e, t) {
          ((this.ranges = e), (this.mainIndex = t));
        }
        map(t, n = -1) {
          return t.empty
            ? this
            : e.create(
                this.ranges.map((e) => e.map(t, n)),
                this.mainIndex,
              );
        }
        eq(e, t = !1) {
          if (
            this.ranges.length != e.ranges.length ||
            this.mainIndex != e.mainIndex
          )
            return !1;
          for (let n = 0; n < this.ranges.length; n++)
            if (!this.ranges[n].eq(e.ranges[n], t)) return !1;
          return !0;
        }
        get main() {
          return this.ranges[this.mainIndex];
        }
        asSingle() {
          return this.ranges.length == 1 ? this : new e([this.main], 0);
        }
        addRange(t, n = !0) {
          return e.create([t].concat(this.ranges), n ? 0 : this.mainIndex + 1);
        }
        replaceRange(t, n = this.mainIndex) {
          let r = this.ranges.slice();
          return ((r[n] = t), e.create(r, this.mainIndex));
        }
        toJSON() {
          return {
            ranges: this.ranges.map((e) => e.toJSON()),
            main: this.mainIndex,
          };
        }
        static fromJSON(t) {
          if (
            !t ||
            !Array.isArray(t.ranges) ||
            typeof t.main != `number` ||
            t.main >= t.ranges.length
          )
            throw RangeError(`Invalid JSON representation for EditorSelection`);
          return new e(
            t.ranges.map((e) => lt.fromJSON(e)),
            t.main,
          );
        }
        static single(t, n = t) {
          return new e([e.range(t, n)], 0);
        }
        static create(t, n = 0) {
          if (t.length == 0)
            throw RangeError(`A selection needs at least one range`);
          for (let r = 0, i = 0; i < t.length; i++) {
            let a = t[i];
            if (a.empty ? a.from <= r : a.from < r)
              return e.normalized(t.slice(), n);
            r = a.to;
          }
          return new e(t, n);
        }
        static cursor(e, t = 0, n, r) {
          return lt.create(
            e,
            e,
            (t == 0 ? 0 : t < 0 ? 8 : 16) | (n == null ? 7 : Math.min(6, n)),
            r,
          );
        }
        static range(e, t, n, r, i) {
          let a = r == null ? 7 : Math.min(6, r);
          return (
            !i && e != t && (i = t < e ? 1 : -1),
            i && (a |= i < 0 ? 8 : 16),
            t < e ? lt.create(t, e, a | 32, n) : lt.create(e, t, a, n)
          );
        }
        static undirectionalRange(e, t) {
          return lt.create(e, t, 64, void 0);
        }
        static normalized(t, n = 0) {
          let r = t[n];
          (t.sort((e, t) => e.from - t.from), (n = t.indexOf(r)));
          for (let r = 1; r < t.length; r++) {
            let i = t[r],
              a = t[r - 1];
            if (i.empty ? i.from <= a.to : i.from < a.to) {
              let o = a.from,
                s = Math.max(i.to, a.to);
              (r <= n && n--,
                t.splice(
                  --r,
                  2,
                  i.anchor > i.head ? e.range(s, o) : e.range(o, s),
                ));
            }
          }
          return new e(t, n);
        }
      }),
      (ut = 0),
      (D = class e {
        constructor(e, t, n, r, i) {
          ((this.combine = e),
            (this.compareInput = t),
            (this.compare = n),
            (this.isStatic = r),
            (this.id = ut++),
            (this.default = e([])),
            (this.extensions = typeof i == `function` ? i(this) : i));
        }
        get reader() {
          return this;
        }
        static define(t = {}) {
          return new e(
            t.combine || ((e) => e),
            t.compareInput || ((e, t) => e === t),
            t.compare || (t.combine ? (e, t) => e === t : Te),
            !!t.static,
            t.enables,
          );
        }
        of(e) {
          return new dt([], this, 0, e);
        }
        compute(e, t) {
          if (this.isStatic) throw Error(`Can't compute a static facet`);
          return new dt(e, this, 1, t);
        }
        computeN(e, t) {
          if (this.isStatic) throw Error(`Can't compute a static facet`);
          return new dt(e, this, 2, t);
        }
        from(e, t) {
          return ((t ||= (e) => e), this.compute([e], (n) => t(n.field(e))));
        }
      }),
      (dt = class {
        constructor(e, t, n, r) {
          ((this.dependencies = e),
            (this.facet = t),
            (this.type = n),
            (this.value = r),
            (this.id = ut++));
        }
        dynamicSlot(e) {
          let t = this.value,
            n = this.facet.compareInput,
            r = this.id,
            i = e[r] >> 1,
            a = this.type == 2,
            o = !1,
            s = !1,
            c = [];
          for (let t of this.dependencies)
            t == `doc`
              ? (o = !0)
              : t == `selection`
                ? (s = !0)
                : (e[t.id] ?? 1) & 1 || c.push(e[t.id]);
          return {
            create(e) {
              return ((e.values[i] = t(e)), 1);
            },
            update(e, r) {
              if (
                (o && r.docChanged) ||
                (s && (r.docChanged || r.selection)) ||
                De(e, c)
              ) {
                let r = t(e);
                if (a ? !Ee(r, e.values[i], n) : !n(r, e.values[i]))
                  return ((e.values[i] = r), 1);
              }
              return 0;
            },
            reconfigure: (e, o) => {
              let s,
                c = o.config.address[r];
              if (c != null) {
                let r = Me(o, c);
                if (
                  this.dependencies.every((t) =>
                    t instanceof D
                      ? o.facet(t) === e.facet(t)
                      : t instanceof pt
                        ? o.field(t, !1) == e.field(t, !1)
                        : !0,
                  ) ||
                  (a ? Ee((s = t(e)), r, n) : n((s = t(e)), r))
                )
                  return ((e.values[i] = r), 0);
              } else s = t(e);
              return ((e.values[i] = s), 1);
            },
          };
        }
        get extension() {
          return this;
        }
      }),
      (ft = D.define({ static: !0 })),
      (pt = class e {
        constructor(e, t, n, r, i) {
          ((this.id = e),
            (this.createF = t),
            (this.updateF = n),
            (this.compareF = r),
            (this.spec = i),
            (this.provides = void 0));
        }
        static define(t) {
          let n = new e(
            ut++,
            t.create,
            t.update,
            t.compare || ((e, t) => e === t),
            t,
          );
          return (t.provide && (n.provides = t.provide(n)), n);
        }
        create(e) {
          return (
            e.facet(ft).find((e) => e.field == this)?.create || this.createF
          )(e);
        }
        slot(e) {
          let t = e[this.id] >> 1;
          return {
            create: (e) => ((e.values[t] = this.create(e)), 1),
            update: (e, n) => {
              let r = e.values[t],
                i = this.updateF(r, n);
              return this.compareF(r, i) ? 0 : ((e.values[t] = i), 1);
            },
            reconfigure: (e, n) => {
              let r = e.facet(ft),
                i = n.facet(ft),
                a;
              return (a = r.find((e) => e.field == this)) &&
                a != i.find((e) => e.field == this)
                ? ((e.values[t] = a.create(e)), 1)
                : n.config.address[this.id] == null
                  ? ((e.values[t] = this.create(e)), 1)
                  : ((e.values[t] = n.field(this)), 0);
            },
          };
        }
        init(e) {
          return [this, ft.of({ field: this, create: e })];
        }
        get extension() {
          return this;
        }
      }),
      (mt = { lowest: 4, low: 3, default: 2, high: 1, highest: 0 }),
      (ht = {
        highest: ke(mt.highest),
        high: ke(mt.high),
        default: ke(mt.default),
        low: ke(mt.low),
        lowest: ke(mt.lowest),
      }),
      (gt = class {
        constructor(e, t) {
          ((this.inner = e), (this.prec = t));
        }
        get extension() {
          return this;
        }
      }),
      (_t = class e {
        of(e) {
          return new vt(this, e);
        }
        reconfigure(t) {
          return e.reconfigure.of({ compartment: this, extension: t });
        }
        get(e) {
          return e.config.compartments.get(this);
        }
      }),
      (vt = class {
        constructor(e, t) {
          ((this.compartment = e), (this.inner = t));
        }
        get extension() {
          return this;
        }
      }),
      (yt = class e {
        constructor(e, t, n, r, i, a) {
          for (
            this.base = e,
              this.compartments = t,
              this.dynamicSlots = n,
              this.address = r,
              this.staticValues = i,
              this.facets = a,
              this.statusTemplate = [];
            this.statusTemplate.length < n.length;

          )
            this.statusTemplate.push(0);
        }
        staticFacet(e) {
          let t = this.address[e.id];
          return t == null ? e.default : this.staticValues[t >> 1];
        }
        static resolve(t, n, r) {
          let i = [],
            a = Object.create(null),
            o = new Map();
          for (let e of Ae(t, n, o))
            e instanceof pt
              ? i.push(e)
              : (a[e.facet.id] || (a[e.facet.id] = [])).push(e);
          let s = Object.create(null),
            c = [],
            l = [];
          for (let e of i)
            ((s[e.id] = l.length << 1), l.push((t) => e.slot(t)));
          let u = r?.config.facets;
          for (let e in a) {
            let t = a[e],
              n = t[0].facet,
              i = (u && u[e]) || [];
            if (t.every((e) => e.type == 0)) {
              if (((s[n.id] = (c.length << 1) | 1), Te(i, t)))
                c.push(r.facet(n));
              else {
                let e = n.combine(t.map((e) => e.value));
                c.push(r && n.compare(e, r.facet(n)) ? r.facet(n) : e);
              }
            } else {
              for (let e of t)
                e.type == 0
                  ? ((s[e.id] = (c.length << 1) | 1), c.push(e.value))
                  : ((s[e.id] = l.length << 1),
                    l.push((t) => e.dynamicSlot(t)));
              ((s[n.id] = l.length << 1), l.push((e) => Oe(e, n, t)));
            }
          }
          let d = l.map((e) => e(s));
          return new e(t, o, d, s, c, a);
        }
      }),
      (bt = D.define()),
      (xt = D.define({ combine: (e) => e.some((e) => e), static: !0 })),
      (St = D.define({
        combine: (e) => (e.length ? e[0] : void 0),
        static: !0,
      })),
      (Ct = D.define()),
      (wt = D.define()),
      (Tt = D.define()),
      (Et = D.define({ combine: (e) => (e.length ? e[0] : !1) })),
      (Dt = class {
        constructor(e, t) {
          ((this.type = e), (this.value = t));
        }
        static define() {
          return new Ot();
        }
      }),
      (Ot = class {
        of(e) {
          return new Dt(this, e);
        }
      }),
      (kt = class {
        constructor(e) {
          this.map = e;
        }
        of(e) {
          return new O(this, e);
        }
      }),
      (O = class e {
        constructor(e, t) {
          ((this.type = e), (this.value = t));
        }
        map(t) {
          let n = this.type.map(this.value, t);
          return n === void 0
            ? void 0
            : n == this.value
              ? this
              : new e(this.type, n);
        }
        is(e) {
          return this.type == e;
        }
        static define(e = {}) {
          return new kt(e.map || ((e) => e));
        }
        static mapEffects(e, t) {
          if (!e.length) return e;
          let n = [];
          for (let r of e) {
            let e = r.map(t);
            e && n.push(e);
          }
          return n;
        }
      }),
      (O.reconfigure = O.define()),
      (O.appendConfig = O.define()),
      (k = class e {
        constructor(t, n, r, i, a, o) {
          ((this.startState = t),
            (this.changes = n),
            (this.selection = r),
            (this.effects = i),
            (this.annotations = a),
            (this.scrollIntoView = o),
            (this._doc = null),
            (this._state = null),
            r && we(r, n.newLength),
            a.some((t) => t.type == e.time) ||
              (this.annotations = a.concat(e.time.of(Date.now()))));
        }
        static create(t, n, r, i, a, o) {
          return new e(t, n, r, i, a, o);
        }
        get newDoc() {
          return (this._doc ||= this.changes.apply(this.startState.doc));
        }
        get newSelection() {
          return this.selection || this.startState.selection.map(this.changes);
        }
        get state() {
          return (
            this._state || this.startState.applyTransaction(this),
            this._state
          );
        }
        annotation(e) {
          for (let t of this.annotations) if (t.type == e) return t.value;
        }
        get docChanged() {
          return !this.changes.empty;
        }
        get reconfigured() {
          return this.startState.config != this.state.config;
        }
        isUserEvent(t) {
          let n = this.annotation(e.userEvent);
          return !!(
            n &&
            (n == t ||
              (n.length > t.length &&
                n.slice(0, t.length) == t &&
                n[t.length] == `.`))
          );
        }
      }),
      (k.time = Dt.define()),
      (k.userEvent = Dt.define()),
      (k.addToHistory = Dt.define()),
      (k.remote = Dt.define()),
      (At = []),
      (A = (function (e) {
        return (
          (e[(e.Word = 0)] = `Word`),
          (e[(e.Space = 1)] = `Space`),
          (e[(e.Other = 2)] = `Other`),
          e
        );
      })((A ||= {}))),
      (jt =
        /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/));
    try {
      Mt = RegExp(`[\\p{Alphabetic}\\p{Number}_]`, `u`);
    } catch {}
    ((j = class e {
      constructor(e, t, n, r, i, a) {
        ((this.config = e),
          (this.doc = t),
          (this.selection = n),
          (this.values = r),
          (this.status = e.statusTemplate.slice()),
          (this.computeSlot = i),
          a && (a._state = this));
        for (let e = 0; e < this.config.dynamicSlots.length; e++)
          je(this, e << 1);
        this.computeSlot = null;
      }
      field(e, t = !0) {
        let n = this.config.address[e.id];
        if (n == null) {
          if (t) throw RangeError(`Field is not present in this state`);
          return;
        }
        return (je(this, n), Me(this, n));
      }
      update(...e) {
        return Ie(this, e, !0);
      }
      applyTransaction(t) {
        let n = this.config,
          { base: r, compartments: i } = n;
        for (let e of t.effects)
          e.is(_t.reconfigure)
            ? ((n &&=
                ((i = new Map()),
                n.compartments.forEach((e, t) => i.set(t, e)),
                null)),
              i.set(e.value.compartment, e.value.extension))
            : e.is(O.reconfigure)
              ? ((n = null), (r = e.value))
              : e.is(O.appendConfig) &&
                ((n = null), (r = ze(r).concat(e.value)));
        let a;
        n
          ? (a = t.startState.values.slice())
          : ((n = yt.resolve(r, i, this)),
            (a = new e(
              n,
              this.doc,
              this.selection,
              n.dynamicSlots.map(() => null),
              (e, t) => t.reconfigure(e, this),
              null,
            ).values));
        let o = t.startState.facet(xt)
          ? t.newSelection
          : t.newSelection.asSingle();
        new e(n, t.newDoc, o, a, (e, n) => n.update(e, t), t);
      }
      replaceSelection(e) {
        return (
          typeof e == `string` && (e = this.toText(e)),
          this.changeByRange((t) => ({
            changes: { from: t.from, to: t.to, insert: e },
            range: E.cursor(t.from + e.length),
          }))
        );
      }
      changeByRange(e) {
        let t = this.selection,
          n = e(t.ranges[0]),
          r = this.changes(n.changes),
          i = [n.range],
          a = ze(n.effects);
        for (let n = 1; n < t.ranges.length; n++) {
          let o = e(t.ranges[n]),
            s = this.changes(o.changes),
            c = s.map(r);
          for (let e = 0; e < n; e++) i[e] = i[e].map(c);
          let l = r.mapDesc(s, !0);
          (i.push(o.range.map(l)),
            (r = r.compose(c)),
            (a = O.mapEffects(a, c).concat(O.mapEffects(ze(o.effects), l))));
        }
        return { changes: r, selection: E.create(i, t.mainIndex), effects: a };
      }
      changes(t = []) {
        return t instanceof T
          ? t
          : T.of(t, this.doc.length, this.facet(e.lineSeparator));
      }
      toText(t) {
        return S.of(t.split(this.facet(e.lineSeparator) || ot));
      }
      sliceDoc(e = 0, t = this.doc.length) {
        return this.doc.sliceString(e, t, this.lineBreak);
      }
      facet(e) {
        let t = this.config.address[e.id];
        return t == null ? e.default : (je(this, t), Me(this, t));
      }
      toJSON(e) {
        let t = { doc: this.sliceDoc(), selection: this.selection.toJSON() };
        if (e)
          for (let n in e) {
            let r = e[n];
            r instanceof pt &&
              this.config.address[r.id] != null &&
              (t[n] = r.spec.toJSON(this.field(e[n]), this));
          }
        return t;
      }
      static fromJSON(t, n = {}, r) {
        if (!t || typeof t.doc != `string`)
          throw RangeError(`Invalid JSON representation for EditorState`);
        let i = [];
        if (r) {
          for (let e in r)
            if (Object.prototype.hasOwnProperty.call(t, e)) {
              let n = r[e],
                a = t[e];
              i.push(n.init((e) => n.spec.fromJSON(a, e)));
            }
        }
        return e.create({
          doc: t.doc,
          selection: E.fromJSON(t.selection),
          extensions: n.extensions ? i.concat([n.extensions]) : i,
        });
      }
      static create(t = {}) {
        let n = yt.resolve(t.extensions || [], new Map()),
          r =
            t.doc instanceof S
              ? t.doc
              : S.of((t.doc || ``).split(n.staticFacet(e.lineSeparator) || ot)),
          i = t.selection
            ? t.selection instanceof E
              ? t.selection
              : E.single(t.selection.anchor, t.selection.head)
            : E.single(0);
        return (
          we(i, r.length),
          n.staticFacet(xt) || (i = i.asSingle()),
          new e(
            n,
            r,
            i,
            n.dynamicSlots.map(() => null),
            (e, t) => t.create(e),
            null,
          )
        );
      }
      get tabSize() {
        return this.facet(e.tabSize);
      }
      get lineBreak() {
        return (
          this.facet(e.lineSeparator) ||
          `
`
        );
      }
      get readOnly() {
        return this.facet(Et);
      }
      phrase(t, ...n) {
        for (let n of this.facet(e.phrases))
          if (Object.prototype.hasOwnProperty.call(n, t)) {
            t = n[t];
            break;
          }
        return (
          n.length &&
            (t = t.replace(/\$(\$|\d*)/g, (e, t) => {
              if (t == `$`) return `$`;
              let r = +(t || 1);
              return !r || r > n.length ? e : n[r - 1];
            })),
          t
        );
      }
      languageDataAt(e, t, n = -1) {
        let r = [];
        for (let i of this.facet(bt))
          for (let a of i(this, t, n))
            Object.prototype.hasOwnProperty.call(a, e) && r.push(a[e]);
        return r;
      }
      charCategorizer(e) {
        let t = this.languageDataAt(`wordChars`, e);
        return Ve(t.length ? t[0] : ``);
      }
      wordAt(e) {
        let { text: t, from: n, length: r } = this.doc.lineAt(e),
          i = this.charCategorizer(e),
          a = e - n,
          o = e - n;
        for (; a > 0; ) {
          let e = b(t, a, !1);
          if (i(t.slice(e, a)) != A.Word) break;
          a = e;
        }
        for (; o < r; ) {
          let e = b(t, o);
          if (i(t.slice(o, e)) != A.Word) break;
          o = e;
        }
        return a == o ? null : E.range(a + n, o + n);
      }
    }),
      (j.allowMultipleSelections = xt),
      (j.tabSize = D.define({ combine: (e) => (e.length ? e[0] : 4) })),
      (j.lineSeparator = St),
      (j.readOnly = Et),
      (j.phrases = D.define({
        compare(e, t) {
          let n = Object.keys(e),
            r = Object.keys(t);
          return n.length == r.length && n.every((n) => e[n] == t[n]);
        },
      })),
      (j.languageData = bt),
      (j.changeFilter = Ct),
      (j.transactionFilter = wt),
      (j.transactionExtender = Tt),
      (_t.reconfigure = O.define()),
      (Nt = class {
        eq(e) {
          return this == e;
        }
        range(e, t = e) {
          return Pt.create(e, t, this);
        }
      }),
      (Nt.prototype.startSide = Nt.prototype.endSide = 0),
      (Nt.prototype.point = !1),
      (Nt.prototype.mapMode = w.TrackDel),
      (Pt = class e {
        constructor(e, t, n) {
          ((this.from = e), (this.to = t), (this.value = n));
        }
        static create(t, n, r) {
          return new e(t, n, r);
        }
      }),
      (Ft = class e {
        constructor(e, t, n, r) {
          ((this.from = e),
            (this.to = t),
            (this.value = n),
            (this.maxPoint = r));
        }
        get length() {
          return this.to[this.to.length - 1];
        }
        findIndex(e, t, n, r = 0) {
          let i = n ? this.to : this.from;
          for (let a = r, o = i.length; ; ) {
            if (a == o) return a;
            let r = (a + o) >> 1,
              s =
                i[r] - e ||
                (n ? this.value[r].endSide : this.value[r].startSide) - t;
            if (r == a) return s >= 0 ? a : o;
            s >= 0 ? (o = r) : (a = r + 1);
          }
        }
        between(e, t, n, r) {
          for (
            let i = this.findIndex(t, -1e9, !0),
              a = this.findIndex(n, 1e9, !1, i);
            i < a;
            i++
          )
            if (r(this.from[i] + e, this.to[i] + e, this.value[i]) === !1)
              return !1;
        }
        map(t, n) {
          let r = [],
            i = [],
            a = [],
            o = -1,
            s = -1;
          for (let e = 0; e < this.value.length; e++) {
            let c = this.value[e],
              l = this.from[e] + t,
              u = this.to[e] + t,
              d,
              f;
            if (l == u) {
              let e = n.mapPos(l, c.startSide, c.mapMode);
              if (
                e == null ||
                ((d = f = e),
                c.startSide != c.endSide &&
                  ((f = n.mapPos(l, c.endSide)), f < d))
              )
                continue;
            } else if (
              ((d = n.mapPos(l, c.startSide)),
              (f = n.mapPos(u, c.endSide)),
              d > f || (d == f && c.startSide > 0 && c.endSide <= 0))
            )
              continue;
            (f - d || c.endSide - c.startSide) < 0 ||
              (o < 0 && (o = d),
              c.point && (s = Math.max(s, f - d)),
              r.push(c),
              i.push(d - o),
              a.push(f - o));
          }
          return { mapped: r.length ? new e(i, a, r, s) : null, pos: o };
        }
      }),
      (M = class e {
        constructor(e, t, n, r) {
          ((this.chunkPos = e),
            (this.chunk = t),
            (this.nextLayer = n),
            (this.maxPoint = r));
        }
        static create(t, n, r, i) {
          return new e(t, n, r, i);
        }
        get length() {
          let e = this.chunk.length - 1;
          return e < 0 ? 0 : Math.max(this.chunkEnd(e), this.nextLayer.length);
        }
        get size() {
          if (this.isEmpty) return 0;
          let e = this.nextLayer.size;
          for (let t of this.chunk) e += t.value.length;
          return e;
        }
        chunkEnd(e) {
          return this.chunkPos[e] + this.chunk[e].length;
        }
        update(t) {
          let {
              add: n = [],
              sort: r = !1,
              filterFrom: i = 0,
              filterTo: a = this.length,
            } = t,
            o = t.filter;
          if (n.length == 0 && !o) return this;
          if ((r && (n = n.slice().sort(We)), this.isEmpty))
            return n.length ? e.of(n) : this;
          let s = new Lt(this, null, -1).goto(0),
            c = 0,
            l = [],
            u = new It();
          for (; s.value || c < n.length; )
            if (
              c < n.length &&
              (s.from - n[c].from || s.startSide - n[c].value.startSide) >= 0
            ) {
              let e = n[c++];
              u.addInner(e.from, e.to, e.value) || l.push(e);
            } else
              s.rangeIndex == 1 &&
              s.chunkIndex < this.chunk.length &&
              (c == n.length || this.chunkEnd(s.chunkIndex) < n[c].from) &&
              (!o ||
                i > this.chunkEnd(s.chunkIndex) ||
                a < this.chunkPos[s.chunkIndex]) &&
              u.addChunk(this.chunkPos[s.chunkIndex], this.chunk[s.chunkIndex])
                ? s.nextChunk()
                : ((!o || i > s.to || a < s.from || o(s.from, s.to, s.value)) &&
                    (u.addInner(s.from, s.to, s.value) ||
                      l.push(Pt.create(s.from, s.to, s.value))),
                  s.next());
          return u.finishInner(
            this.nextLayer.isEmpty && !l.length
              ? e.empty
              : this.nextLayer.update({
                  add: l,
                  filter: o,
                  filterFrom: i,
                  filterTo: a,
                }),
          );
        }
        map(t) {
          if (t.empty || this.isEmpty) return this;
          let n = [],
            r = [],
            i = -1;
          for (let e = 0; e < this.chunk.length; e++) {
            let a = this.chunkPos[e],
              o = this.chunk[e],
              s = t.touchesRange(a, a + o.length);
            if (s === !1)
              ((i = Math.max(i, o.maxPoint)), n.push(o), r.push(t.mapPos(a)));
            else if (s === !0) {
              let { mapped: e, pos: s } = o.map(a, t);
              e && ((i = Math.max(i, e.maxPoint)), n.push(e), r.push(s));
            }
          }
          let a = this.nextLayer.map(t);
          return n.length == 0 ? a : new e(r, n, a || e.empty, i);
        }
        between(e, t, n) {
          if (!this.isEmpty) {
            for (let r = 0; r < this.chunk.length; r++) {
              let i = this.chunkPos[r],
                a = this.chunk[r];
              if (
                t >= i &&
                e <= i + a.length &&
                a.between(i, e - i, t - i, n) === !1
              )
                return;
            }
            this.nextLayer.between(e, t, n);
          }
        }
        iter(e = 0) {
          return Rt.from([this]).goto(e);
        }
        get isEmpty() {
          return this.nextLayer == this;
        }
        static iter(e, t = 0) {
          return Rt.from(e).goto(t);
        }
        static compare(e, t, n, r, i = -1) {
          let a = e.filter(
              (e) => e.maxPoint > 0 || (!e.isEmpty && e.maxPoint >= i),
            ),
            o = t.filter(
              (e) => e.maxPoint > 0 || (!e.isEmpty && e.maxPoint >= i),
            ),
            s = Ke(a, o, n),
            c = new zt(a, s, i),
            l = new zt(o, s, i);
          (n.iterGaps((e, t, n) => Je(c, e, l, t, n, r)),
            n.empty && n.length == 0 && Je(c, 0, l, 0, 0, r));
        }
        static eq(e, t, n = 0, r) {
          r ??= 1e9 - 1;
          let i = e.filter((e) => !e.isEmpty && t.indexOf(e) < 0),
            a = t.filter((t) => !t.isEmpty && e.indexOf(t) < 0);
          if (i.length != a.length) return !1;
          if (!i.length) return !0;
          let o = Ke(i, a),
            s = new zt(i, o, 0).goto(n),
            c = new zt(a, o, 0).goto(n);
          for (;;) {
            if (
              s.to != c.to ||
              !Ye(s.active, c.active) ||
              (s.point && (!c.point || !Ue(s.point, c.point)))
            )
              return !1;
            if (s.to > r) return !0;
            (s.next(), c.next());
          }
        }
        static spans(e, t, n, r, i = -1) {
          let a = new zt(e, null, i).goto(t),
            o = t,
            s = a.openStart;
          for (;;) {
            let e = Math.min(a.to, n);
            if (a.point) {
              let n = a.activeForPoint(a.to),
                i =
                  a.pointFrom < t
                    ? n.length + 1
                    : a.point.startSide < 0
                      ? n.length
                      : Math.min(n.length, s);
              (r.point(o, e, a.point, n, i, a.pointRank),
                (s = Math.min(a.openEnd(e), n.length)));
            } else e > o && (r.span(o, e, a.active, s), (s = a.openEnd(e)));
            if (a.to > n) return s + (a.point && a.to > n ? 1 : 0);
            ((o = a.to), a.next());
          }
        }
        static of(e, t = !1) {
          let n = new It();
          for (let r of e instanceof Pt ? [e] : t ? Ge(e) : e)
            n.add(r.from, r.to, r.value);
          return n.finish();
        }
        static join(t) {
          if (!t.length) return e.empty;
          let n = t[t.length - 1];
          for (let r = t.length - 2; r >= 0; r--)
            for (let i = t[r]; i != e.empty; i = i.nextLayer)
              n = new e(
                i.chunkPos,
                i.chunk,
                n,
                Math.max(i.maxPoint, n.maxPoint),
              );
          return n;
        }
      }),
      (M.empty = new M([], [], null, -1)),
      (M.empty.nextLayer = M.empty),
      (It = class e {
        finishChunk(e) {
          (this.chunks.push(
            new Ft(this.from, this.to, this.value, this.maxPoint),
          ),
            this.chunkPos.push(this.chunkStart),
            (this.chunkStart = -1),
            (this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint)),
            (this.maxPoint = -1),
            e && ((this.from = []), (this.to = []), (this.value = [])));
        }
        constructor() {
          ((this.chunks = []),
            (this.chunkPos = []),
            (this.chunkStart = -1),
            (this.last = null),
            (this.lastFrom = -1e9),
            (this.lastTo = -1e9),
            (this.from = []),
            (this.to = []),
            (this.value = []),
            (this.maxPoint = -1),
            (this.setMaxPoint = -1),
            (this.nextLayer = null));
        }
        add(t, n, r) {
          this.addInner(t, n, r) || (this.nextLayer ||= new e()).add(t, n, r);
        }
        addInner(e, t, n) {
          let r = e - this.lastTo || n.startSide - this.last.endSide;
          if (
            r <= 0 &&
            (e - this.lastFrom || n.startSide - this.last.startSide) < 0
          )
            throw Error(
              "Ranges must be added sorted by `from` position and `startSide`",
            );
          return r < 0
            ? !1
            : (this.from.length == 250 && this.finishChunk(!0),
              this.chunkStart < 0 && (this.chunkStart = e),
              this.from.push(e - this.chunkStart),
              this.to.push(t - this.chunkStart),
              (this.last = n),
              (this.lastFrom = e),
              (this.lastTo = t),
              this.value.push(n),
              n.point && (this.maxPoint = Math.max(this.maxPoint, t - e)),
              !0);
        }
        addChunk(e, t) {
          if ((e - this.lastTo || t.value[0].startSide - this.last.endSide) < 0)
            return !1;
          (this.from.length && this.finishChunk(!0),
            (this.setMaxPoint = Math.max(this.setMaxPoint, t.maxPoint)),
            this.chunks.push(t),
            this.chunkPos.push(e));
          let n = t.value.length - 1;
          return (
            (this.last = t.value[n]),
            (this.lastFrom = t.from[n] + e),
            (this.lastTo = t.to[n] + e),
            !0
          );
        }
        finish() {
          return this.finishInner(M.empty);
        }
        finishInner(e) {
          if (
            (this.from.length && this.finishChunk(!1), this.chunks.length == 0)
          )
            return e;
          let t = M.create(
            this.chunkPos,
            this.chunks,
            this.nextLayer ? this.nextLayer.finishInner(e) : e,
            this.setMaxPoint,
          );
          return ((this.from = null), t);
        }
      }),
      (Lt = class {
        constructor(e, t, n, r = 0) {
          ((this.layer = e),
            (this.skip = t),
            (this.minPoint = n),
            (this.rank = r));
        }
        get startSide() {
          return this.value ? this.value.startSide : 0;
        }
        get endSide() {
          return this.value ? this.value.endSide : 0;
        }
        goto(e, t = -1e9) {
          return (
            (this.chunkIndex = this.rangeIndex = 0),
            this.gotoInner(e, t, !1),
            this
          );
        }
        gotoInner(e, t, n) {
          for (; this.chunkIndex < this.layer.chunk.length; ) {
            let t = this.layer.chunk[this.chunkIndex];
            if (
              !(
                (this.skip && this.skip.has(t)) ||
                this.layer.chunkEnd(this.chunkIndex) < e ||
                t.maxPoint < this.minPoint
              )
            )
              break;
            (this.chunkIndex++, (n = !1));
          }
          if (this.chunkIndex < this.layer.chunk.length) {
            let r = this.layer.chunk[this.chunkIndex].findIndex(
              e - this.layer.chunkPos[this.chunkIndex],
              t,
              !0,
            );
            (!n || this.rangeIndex < r) && this.setRangeIndex(r);
          }
          this.next();
        }
        forward(e, t) {
          (this.to - e || this.endSide - t) < 0 && this.gotoInner(e, t, !0);
        }
        next() {
          for (;;)
            if (this.chunkIndex == this.layer.chunk.length) {
              ((this.from = this.to = 1e9), (this.value = null));
              break;
            } else {
              let e = this.layer.chunkPos[this.chunkIndex],
                t = this.layer.chunk[this.chunkIndex],
                n = e + t.from[this.rangeIndex];
              if (
                ((this.from = n),
                (this.to = e + t.to[this.rangeIndex]),
                (this.value = t.value[this.rangeIndex]),
                this.setRangeIndex(this.rangeIndex + 1),
                this.minPoint < 0 ||
                  (this.value.point && this.to - this.from >= this.minPoint))
              )
                break;
            }
        }
        setRangeIndex(e) {
          if (e == this.layer.chunk[this.chunkIndex].value.length) {
            if ((this.chunkIndex++, this.skip))
              for (
                ;
                this.chunkIndex < this.layer.chunk.length &&
                this.skip.has(this.layer.chunk[this.chunkIndex]);

              )
                this.chunkIndex++;
            this.rangeIndex = 0;
          } else this.rangeIndex = e;
        }
        nextChunk() {
          (this.chunkIndex++, (this.rangeIndex = 0), this.next());
        }
        compare(e) {
          return (
            this.from - e.from ||
            this.startSide - e.startSide ||
            this.rank - e.rank ||
            this.to - e.to ||
            this.endSide - e.endSide
          );
        }
      }),
      (Rt = class e {
        constructor(e) {
          this.heap = e;
        }
        static from(t, n = null, r = -1) {
          let i = [];
          for (let e = 0; e < t.length; e++)
            for (let a = t[e]; !a.isEmpty; a = a.nextLayer)
              a.maxPoint >= r && i.push(new Lt(a, n, r, e));
          return i.length == 1 ? i[0] : new e(i);
        }
        get startSide() {
          return this.value ? this.value.startSide : 0;
        }
        goto(e, t = -1e9) {
          for (let n of this.heap) n.goto(e, t);
          for (let e = this.heap.length >> 1; e >= 0; e--) qe(this.heap, e);
          return (this.next(), this);
        }
        forward(e, t) {
          for (let n of this.heap) n.forward(e, t);
          for (let e = this.heap.length >> 1; e >= 0; e--) qe(this.heap, e);
          (this.to - e || this.value.endSide - t) < 0 && this.next();
        }
        next() {
          if (this.heap.length == 0)
            ((this.from = this.to = 1e9),
              (this.value = null),
              (this.rank = -1));
          else {
            let e = this.heap[0];
            ((this.from = e.from),
              (this.to = e.to),
              (this.value = e.value),
              (this.rank = e.rank),
              e.value && e.next(),
              qe(this.heap, 0));
          }
        }
      }),
      (zt = class {
        constructor(e, t, n) {
          ((this.minPoint = n),
            (this.active = []),
            (this.activeTo = []),
            (this.activeRank = []),
            (this.minActive = -1),
            (this.point = null),
            (this.pointFrom = 0),
            (this.pointRank = 0),
            (this.to = -1e9),
            (this.endSide = 0),
            (this.openStart = -1),
            (this.cursor = Rt.from(e, t, n)));
        }
        goto(e, t = -1e9) {
          return (
            this.cursor.goto(e, t),
            (this.active.length =
              this.activeTo.length =
              this.activeRank.length =
                0),
            (this.minActive = -1),
            (this.to = e),
            (this.endSide = t),
            (this.openStart = -1),
            this.next(),
            this
          );
        }
        forward(e, t) {
          for (
            ;
            this.minActive > -1 &&
            (this.activeTo[this.minActive] - e ||
              this.active[this.minActive].endSide - t) < 0;

          )
            this.removeActive(this.minActive);
          this.cursor.forward(e, t);
        }
        removeActive(e) {
          (Xe(this.active, e),
            Xe(this.activeTo, e),
            Xe(this.activeRank, e),
            (this.minActive = Qe(this.active, this.activeTo)));
        }
        addActive(e) {
          let t = 0,
            { value: n, to: r, rank: i } = this.cursor;
          for (
            ;
            t < this.activeRank.length &&
            (i - this.activeRank[t] || r - this.activeTo[t]) > 0;

          )
            t++;
          (Ze(this.active, t, n),
            Ze(this.activeTo, t, r),
            Ze(this.activeRank, t, i),
            e && Ze(e, t, this.cursor.from),
            (this.minActive = Qe(this.active, this.activeTo)));
        }
        next() {
          let e = this.to,
            t = this.point;
          this.point = null;
          let n = this.openStart < 0 ? [] : null;
          for (;;) {
            let r = this.minActive;
            if (
              r > -1 &&
              (this.activeTo[r] - this.cursor.from ||
                this.active[r].endSide - this.cursor.startSide) < 0
            ) {
              if (this.activeTo[r] > e) {
                ((this.to = this.activeTo[r]),
                  (this.endSide = this.active[r].endSide));
                break;
              }
              (this.removeActive(r), n && Xe(n, r));
            } else if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break;
            } else if (this.cursor.from > e) {
              ((this.to = this.cursor.from),
                (this.endSide = this.cursor.startSide));
              break;
            } else {
              let e = this.cursor.value;
              if (!e.point) (this.addActive(n), this.cursor.next());
              else if (
                t &&
                this.cursor.to == this.to &&
                this.cursor.from < this.cursor.to
              )
                this.cursor.next();
              else {
                ((this.point = e),
                  (this.pointFrom = this.cursor.from),
                  (this.pointRank = this.cursor.rank),
                  (this.to = this.cursor.to),
                  (this.endSide = e.endSide),
                  this.cursor.next(),
                  this.forward(this.to, this.endSide));
                break;
              }
            }
          }
          if (n) {
            this.openStart = 0;
            for (let t = n.length - 1; t >= 0 && n[t] < e; t--)
              this.openStart++;
          }
        }
        activeForPoint(e) {
          if (!this.active.length) return this.active;
          let t = [];
          for (
            let n = this.active.length - 1;
            n >= 0 && !(this.activeRank[n] < this.pointRank);
            n--
          )
            (this.activeTo[n] > e ||
              (this.activeTo[n] == e &&
                this.active[n].endSide >= this.point.endSide)) &&
              t.push(this.active[n]);
          return t.reverse();
        }
        openEnd(e) {
          let t = 0;
          for (
            let n = this.activeTo.length - 1;
            n >= 0 && this.activeTo[n] > e;
            n--
          )
            t++;
          return t;
        }
      }));
  }))();
}
var Vt, Ht, Ut, Wt, Gt, Kt, qt;
function Jt() {
  return (Jt = e(() => {
    ((Vt = `ͼ`),
      (Ht = typeof Symbol > `u` ? `__ͼ` : Symbol.for(Vt)),
      (Ut =
        typeof Symbol > `u`
          ? `__styleSet` + Math.floor(Math.random() * 1e8)
          : Symbol(`styleSet`)),
      (Wt =
        typeof globalThis < `u`
          ? globalThis
          : typeof window < `u`
            ? window
            : {}),
      (Gt = class {
        constructor(e, t) {
          this.rules = [];
          let { finish: n } = t || {};
          function r(e) {
            return /^@/.test(e) ? [e] : e.split(/,\s*/);
          }
          function i(e, t, a, o) {
            let s = [],
              c = /^@(\w+)\b/.exec(e[0]),
              l = c && c[1] == `keyframes`;
            if (c && t == null) return a.push(e[0] + `;`);
            for (let n in t) {
              let o = t[n];
              if (/&/.test(n))
                i(
                  n
                    .split(/,\s*/)
                    .map((t) => e.map((e) => t.replace(/&/, e)))
                    .reduce((e, t) => e.concat(t)),
                  o,
                  a,
                );
              else if (o && typeof o == `object`) {
                if (!c)
                  throw RangeError(
                    `The value of a property (` +
                      n +
                      `) should be a primitive value.`,
                  );
                i(r(n), o, s, l);
              } else
                o != null &&
                  s.push(
                    n
                      .replace(/_.*/, ``)
                      .replace(/[A-Z]/g, (e) => `-` + e.toLowerCase()) +
                      `: ` +
                      o +
                      `;`,
                  );
            }
            (s.length || l) &&
              a.push(
                (n && !c && !o ? e.map(n) : e).join(`, `) +
                  ` {` +
                  s.join(` `) +
                  `}`,
              );
          }
          for (let t in e) i(r(t), e[t], this.rules);
        }
        getRules() {
          return this.rules.join(`
`);
        }
        static newName() {
          let e = Wt[Ht] || 1;
          return ((Wt[Ht] = e + 1), Vt + e.toString(36));
        }
        static mount(e, t, n) {
          let r = e[Ut],
            i = n && n.nonce;
          (r ? i && r.setNonce(i) : (r = new qt(e, i)),
            r.mount(Array.isArray(t) ? t : [t], e));
        }
      }),
      (Kt = new Map()),
      (qt = class {
        constructor(e, t) {
          let n = e.ownerDocument || e,
            r = n.defaultView;
          if (!e.head && e.adoptedStyleSheets && r.CSSStyleSheet) {
            let t = Kt.get(n);
            if (t) return (e[Ut] = t);
            ((this.sheet = new r.CSSStyleSheet()), Kt.set(n, this));
          } else
            ((this.styleTag = n.createElement(`style`)),
              t && this.styleTag.setAttribute(`nonce`, t));
          ((this.modules = []), (e[Ut] = this));
        }
        mount(e, t) {
          let n = this.sheet,
            r = 0,
            i = 0;
          for (let t = 0; t < e.length; t++) {
            let a = e[t],
              o = this.modules.indexOf(a);
            if (
              (o < i && o > -1 && (this.modules.splice(o, 1), i--, (o = -1)),
              o == -1)
            ) {
              if ((this.modules.splice(i++, 0, a), n))
                for (let e = 0; e < a.rules.length; e++)
                  n.insertRule(a.rules[e], r++);
            } else {
              for (; i < o; ) r += this.modules[i++].rules.length;
              ((r += a.rules.length), i++);
            }
          }
          if (n)
            t.adoptedStyleSheets.indexOf(this.sheet) < 0 &&
              (t.adoptedStyleSheets = [this.sheet, ...t.adoptedStyleSheets]);
          else {
            let e = ``;
            for (let t = 0; t < this.modules.length; t++)
              e +=
                this.modules[t].getRules() +
                `
`;
            this.styleTag.textContent = e;
            let n = t.head || t;
            this.styleTag.parentNode != n &&
              n.insertBefore(this.styleTag, n.firstChild);
          }
        }
        setNonce(e) {
          this.styleTag &&
            this.styleTag.getAttribute(`nonce`) != e &&
            this.styleTag.setAttribute(`nonce`, e);
        }
      }));
  }))();
}
function Yt() {
  var e = arguments[0];
  typeof e == `string` && (e = document.createElement(e));
  var t = 1,
    n = arguments[1];
  if (n && typeof n == `object` && n.nodeType == null && !Array.isArray(n)) {
    for (var r in n)
      if (Object.prototype.hasOwnProperty.call(n, r)) {
        var i = n[r];
        typeof i == `string` ? e.setAttribute(r, i) : i != null && (e[r] = i);
      }
    t++;
  }
  for (; t < arguments.length; t++) Xt(e, arguments[t]);
  return e;
}
function Xt(e, t) {
  if (typeof t == `string`) e.appendChild(document.createTextNode(t));
  else if (t != null) {
    if (t.nodeType != null) e.appendChild(t);
    else if (Array.isArray(t)) for (var n = 0; n < t.length; n++) Xt(e, t[n]);
    else throw RangeError(`Unsupported child node: ` + t);
  }
}
function Zt() {
  return (Zt = e(() => {}))();
}
function Qt(e, t) {
  for (let n in e)
    n == `class` && t.class
      ? (t.class += ` ` + e.class)
      : n == `style` && t.style
        ? (t.style += `;` + e.style)
        : (t[n] = e[n]);
  return t;
}
function $t(e, t, n) {
  if (e == t) return !0;
  ((e ||= ia), (t ||= ia));
  let r = Object.keys(e),
    i = Object.keys(t);
  if (
    r.length - (n && r.indexOf(n) > -1 ? 1 : 0) !=
    i.length - (n && i.indexOf(n) > -1 ? 1 : 0)
  )
    return !1;
  for (let a of r)
    if (a != n && (i.indexOf(a) == -1 || e[a] !== t[a])) return !1;
  return !0;
}
function en(e, t) {
  for (let n = e.attributes.length - 1; n >= 0; n--) {
    let r = e.attributes[n].name;
    t[r] ?? e.removeAttribute(r);
  }
  for (let n in t) {
    let r = t[n];
    n == `style`
      ? (e.style.cssText = r)
      : e.getAttribute(n) != r && e.setAttribute(n, r);
  }
}
function tn(e, t, n) {
  let r = !1;
  if (t)
    for (let i in t)
      (n && i in n) ||
        ((r = !0),
        i == `style` ? (e.style.cssText = ``) : e.removeAttribute(i));
  if (n)
    for (let i in n)
      (t && t[i] == n[i]) ||
        ((r = !0),
        i == `style` ? (e.style.cssText = n[i]) : e.setAttribute(i, n[i]));
  return r;
}
function nn(e) {
  let t = Object.create(null);
  for (let n = 0; n < e.attributes.length; n++) {
    let r = e.attributes[n];
    t[r.name] = r.value;
  }
  return t;
}
function rn(e, t = !1) {
  let { inclusiveStart: n, inclusiveEnd: r } = e;
  return (
    (n ??= e.inclusive),
    (r ??= e.inclusive),
    { start: n ?? t, end: r ?? t }
  );
}
function an(e, t) {
  return e == t || !!(e && t && e.compare(t));
}
function on(e, t, n, r = 0) {
  let i = n.length - 1;
  i >= 0 && n[i] + r >= e ? (n[i] = Math.max(n[i], t)) : n.push(e, t);
}
function sn(e) {
  let t;
  return (
    (t = e.nodeType == 11 ? (e.getSelection ? e : e.ownerDocument) : e),
    t.getSelection()
  );
}
function cn(e, t) {
  return t ? e == t || e.contains(t.nodeType == 1 ? t : t.parentNode) : !1;
}
function ln(e, t) {
  if (!t.anchorNode) return !1;
  try {
    return cn(e, t.anchorNode);
  } catch {
    return !1;
  }
}
function un(e) {
  return e.nodeType == 3
    ? Sn(e, 0, e.nodeValue.length).getClientRects()
    : e.nodeType == 1
      ? e.getClientRects()
      : [];
}
function dn(e, t, n, r) {
  return n ? mn(e, t, n, r, -1) || mn(e, t, n, r, 1) : !1;
}
function fn(e) {
  for (var t = 0; ; t++) if (((e = e.previousSibling), !e)) return t;
}
function pn(e) {
  return (
    e.nodeType == 1 &&
    /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(e.nodeName)
  );
}
function mn(e, t, n, r, i) {
  for (;;) {
    if (e == n && t == r) return !0;
    if (t == (i < 0 ? 0 : hn(e))) {
      if (e.nodeName == `DIV`) return !1;
      let n = e.parentNode;
      if (!n || n.nodeType != 1) return !1;
      ((t = fn(e) + (i < 0 ? 0 : 1)), (e = n));
    } else if (e.nodeType == 1) {
      if (
        ((e = e.childNodes[t + (i < 0 ? -1 : 0)]),
        e.nodeType == 1 && e.contentEditable == `false`)
      )
        return !1;
      t = i < 0 ? hn(e) : 0;
    } else return !1;
  }
}
function hn(e) {
  return e.nodeType == 3 ? e.nodeValue.length : e.childNodes.length;
}
function gn(e, t) {
  let { left: n, right: r } = e;
  if (n == r) return e;
  let i = t ? n : r;
  return { left: i, right: i, top: e.top, bottom: e.bottom };
}
function _n(e) {
  let t = e.visualViewport;
  return t
    ? { left: 0, right: t.width, top: 0, bottom: t.height }
    : { left: 0, right: e.innerWidth, top: 0, bottom: e.innerHeight };
}
function vn(e, t) {
  let n = t.width / e.offsetWidth,
    r = t.height / e.offsetHeight;
  return (
    ((n > 0.995 && n < 1.005) ||
      !isFinite(n) ||
      Math.abs(t.width - e.offsetWidth) < 1) &&
      (n = 1),
    ((r > 0.995 && r < 1.005) ||
      !isFinite(r) ||
      Math.abs(t.height - e.offsetHeight) < 1) &&
      (r = 1),
    { scaleX: n, scaleY: r }
  );
}
function yn(e, t, n, r, i, a, o, s) {
  let c = e.ownerDocument,
    l = c.defaultView || window;
  for (let u = e, d = !1; u && !d; )
    if (u.nodeType == 1) {
      let e,
        f = u == c.body,
        p = 1,
        m = 1;
      if (f) e = _n(l);
      else {
        if (
          (/^(fixed|sticky)$/.test(getComputedStyle(u).position) && (d = !0),
          u.scrollHeight <= u.clientHeight && u.scrollWidth <= u.clientWidth)
        ) {
          u = u.assignedSlot || u.parentNode;
          continue;
        }
        let t = u.getBoundingClientRect();
        (({ scaleX: p, scaleY: m } = vn(u, t)),
          (e = {
            left: t.left,
            right: t.left + u.clientWidth * p,
            top: t.top,
            bottom: t.top + u.clientHeight * m,
          }));
      }
      let h = 0,
        g = 0;
      if (i == `nearest`)
        t.top < e.top + o
          ? ((g = t.top - (e.top + o)),
            n > 0 && t.bottom > e.bottom + g && (g = t.bottom - e.bottom + o))
          : t.bottom > e.bottom - o &&
            ((g = t.bottom - e.bottom + o),
            n < 0 && t.top - g < e.top && (g = t.top - (e.top + o)));
      else {
        let r = t.bottom - t.top,
          a = e.bottom - e.top;
        g =
          (i == `center` && r <= a
            ? t.top + r / 2 - a / 2
            : i == `start` || (i == `center` && n < 0)
              ? t.top - o
              : t.bottom - a + o) - e.top;
      }
      if (
        (r == `nearest`
          ? t.left < e.left + a
            ? ((h = t.left - (e.left + a)),
              n > 0 && t.right > e.right + h && (h = t.right - e.right + a))
            : t.right > e.right - a &&
              ((h = t.right - e.right + a),
              n < 0 && t.left < e.left + h && (h = t.left - (e.left + a)))
          : (h =
              (r == `center`
                ? t.left + (t.right - t.left) / 2 - (e.right - e.left) / 2
                : (r == `start`) == s
                  ? t.left - a
                  : t.right - (e.right - e.left) + a) - e.left),
        h || g)
      ) {
        if (f) l.scrollBy(h, g);
        else {
          let e = 0,
            n = 0;
          if (g) {
            let e = u.scrollTop;
            ((u.scrollTop += g / m), (n = (u.scrollTop - e) * m));
          }
          if (h) {
            let t = u.scrollLeft;
            ((u.scrollLeft += h / p), (e = (u.scrollLeft - t) * p));
          }
          ((t = {
            left: t.left - e,
            top: t.top - n,
            right: t.right - e,
            bottom: t.bottom - n,
          }),
            e && Math.abs(e - h) < 1 && (r = `nearest`),
            n && Math.abs(n - g) < 1 && (i = `nearest`));
        }
      }
      if (f) break;
      ((t.top < e.top ||
        t.bottom > e.bottom ||
        t.left < e.left ||
        t.right > e.right) &&
        (t = {
          left: Math.max(t.left, e.left),
          right: Math.min(t.right, e.right),
          top: Math.max(t.top, e.top),
          bottom: Math.min(t.bottom, e.bottom),
        }),
        (u = u.assignedSlot || u.parentNode));
    } else if (u.nodeType == 11) u = u.host;
    else break;
}
function bn(e, t = !0) {
  let n = e.ownerDocument,
    r = null,
    i = null;
  for (let a = e.parentNode; a && !(a == n.body || ((!t || r) && i)); )
    if (a.nodeType == 1)
      (!i && a.scrollHeight > a.clientHeight && (i = a),
        t && !r && a.scrollWidth > a.clientWidth && (r = a),
        (a = a.assignedSlot || a.parentNode));
    else if (a.nodeType == 11) a = a.host;
    else break;
  return { x: r, y: i };
}
function xn(e) {
  if (e.setActive) return e.setActive();
  if (ua) return e.focus(ua);
  let t = [];
  for (
    let n = e;
    n && (t.push(n, n.scrollTop, n.scrollLeft), n != n.ownerDocument);
    n = n.parentNode
  );
  if (
    (e.focus(
      ua == null
        ? {
            get preventScroll() {
              return ((ua = { preventScroll: !0 }), !0);
            },
          }
        : void 0,
    ),
    !ua)
  ) {
    ua = !1;
    for (let e = 0; e < t.length; ) {
      let n = t[e++],
        r = t[e++],
        i = t[e++];
      (n.scrollTop != r && (n.scrollTop = r),
        n.scrollLeft != i && (n.scrollLeft = i));
    }
  }
}
function Sn(e, t, n = t) {
  let r = (da ||= document.createRange());
  return (r.setEnd(e, n), r.setStart(e, t), r);
}
function Cn(e, t, n, r) {
  let i = { key: t, code: t, keyCode: n, which: n, cancelable: !0 };
  r &&
    ({
      altKey: i.altKey,
      ctrlKey: i.ctrlKey,
      shiftKey: i.shiftKey,
      metaKey: i.metaKey,
    } = r);
  let a = new KeyboardEvent(`keydown`, i);
  ((a.synthetic = !0), e.dispatchEvent(a));
  let o = new KeyboardEvent(`keyup`, i);
  return (
    (o.synthetic = !0),
    e.dispatchEvent(o),
    a.defaultPrevented || o.defaultPrevented
  );
}
function wn(e) {
  for (; e; ) {
    if (e && (e.nodeType == 9 || (e.nodeType == 11 && e.host))) return e;
    e = e.assignedSlot || e.parentNode;
  }
  return null;
}
function Tn(e, t) {
  let n = t.focusNode,
    r = t.focusOffset;
  if (!n || t.anchorNode != n || t.anchorOffset != r) return !1;
  for (r = Math.min(r, hn(n)); ; )
    if (r) {
      if (n.nodeType != 1) return !1;
      let e = n.childNodes[r - 1];
      e.contentEditable == `false` ? r-- : ((n = e), (r = hn(n)));
    } else if (n == e) return !0;
    else ((r = fn(n)), (n = n.parentNode));
}
function En(e) {
  return e instanceof Window
    ? e.pageYOffset >
        Math.max(0, e.document.documentElement.scrollHeight - e.innerHeight - 4)
    : e.scrollTop > Math.max(1, e.scrollHeight - e.clientHeight - 4);
}
function Dn(e, t) {
  for (let n = e, r = t; ; )
    if (n.nodeType == 3 && r > 0) return { node: n, offset: r };
    else if (n.nodeType == 1 && r > 0) {
      if (n.contentEditable == `false`) return null;
      ((n = n.childNodes[r - 1]), (r = hn(n)));
    } else if (n.parentNode && !pn(n)) ((r = fn(n)), (n = n.parentNode));
    else return null;
}
function On(e, t) {
  for (let n = e, r = t; ; )
    if (n.nodeType == 3 && r < n.nodeValue.length)
      return { node: n, offset: r };
    else if (n.nodeType == 1 && r < n.childNodes.length) {
      if (n.contentEditable == `false`) return null;
      ((n = n.childNodes[r]), (r = 0));
    } else if (n.parentNode && !pn(n)) ((r = fn(n) + 1), (n = n.parentNode));
    else return null;
}
function kn(e) {
  let t = [];
  for (let n = 0; n < e.length; n++) t.push(1 << e[n]);
  return t;
}
function An(e) {
  return e <= 247
    ? ha[e]
    : 1424 <= e && e <= 1524
      ? 2
      : 1536 <= e && e <= 1785
        ? ga[e - 1536]
        : 1774 <= e && e <= 2220
          ? 4
          : 8192 <= e && e <= 8204
            ? 256
            : 64336 <= e && e <= 65023
              ? 4
              : 1;
}
function jn(e, t) {
  if (e.length != t.length) return !1;
  for (let n = 0; n < e.length; n++) {
    let r = e[n],
      i = t[n];
    if (
      r.from != i.from ||
      r.to != i.to ||
      r.direction != i.direction ||
      !jn(r.inner, i.inner)
    )
      return !1;
  }
  return !0;
}
function Mn(e, t, n, r, i) {
  for (let a = 0; a <= r.length; a++) {
    let o = a ? r[a - 1].to : t,
      s = a < r.length ? r[a].from : n,
      c = a ? 256 : i;
    for (let t = o, n = c, r = c; t < s; t++) {
      let i = An(e.charCodeAt(t));
      (i == 512 ? (i = n) : i == 8 && r == 4 && (i = 16),
        (H[t] = i == 4 ? 2 : i),
        i & 7 && (r = i),
        (n = i));
    }
    for (let e = o, t = c, r = c; e < s; e++) {
      let i = H[e];
      if (i == 128)
        e < s - 1 && t == H[e + 1] && t & 24 ? (i = H[e] = t) : (H[e] = 256);
      else if (i == 64) {
        let i = e + 1;
        for (; i < s && H[i] == 64; ) i++;
        let a = (e && t == 8) || (i < n && H[i] == 8) ? (r == 1 ? 1 : 8) : 256;
        for (let t = e; t < i; t++) H[t] = a;
        e = i - 1;
      } else i == 8 && r == 1 && (H[e] = 1);
      ((t = i), i & 7 && (r = i));
    }
  }
}
function Nn(e, t, n, r, i) {
  let a = i == 1 ? 2 : 1;
  for (let o = 0, s = 0, c = 0; o <= r.length; o++) {
    let l = o ? r[o - 1].to : t,
      u = o < r.length ? r[o].from : n;
    for (let t = l, n, r, o; t < u; t++)
      if ((r = _a[(n = e.charCodeAt(t))])) {
        if (r < 0) {
          for (let e = s - 3; e >= 0; e -= 3)
            if (B[e + 1] == -r) {
              let n = B[e + 2],
                r = n & 2 ? i : n & 4 ? (n & 1 ? a : i) : 0;
              (r && (H[t] = H[B[e]] = r), (s = e));
              break;
            }
        } else if (B.length == 189) break;
        else ((B[s++] = t), (B[s++] = n), (B[s++] = c));
      } else if ((o = H[t]) == 2 || o == 1) {
        let e = o == i;
        c = +!e;
        for (let t = s - 3; t >= 0; t -= 3) {
          let n = B[t + 2];
          if (n & 2) break;
          if (e) B[t + 2] |= 2;
          else {
            if (n & 4) break;
            B[t + 2] |= 4;
          }
        }
      }
  }
}
function Pn(e, t, n, r) {
  for (let i = 0, a = r; i <= n.length; i++) {
    let o = i ? n[i - 1].to : e,
      s = i < n.length ? n[i].from : t;
    for (let c = o; c < s; ) {
      let o = H[c];
      if (o == 256) {
        let o = c + 1;
        for (;;)
          if (o == s) {
            if (i == n.length) break;
            ((o = n[i++].to), (s = i < n.length ? n[i].from : t));
          } else if (H[o] == 256) o++;
          else break;
        let l = a == 1,
          u = l == ((o < t ? H[o] : r) == 1) ? (l ? 1 : 2) : r;
        for (let t = o, r = i, a = r ? n[r - 1].to : e; t > c; )
          (t == a && ((t = n[--r].from), (a = r ? n[r - 1].to : e)),
            (H[--t] = u));
        c = o;
      } else ((a = o), c++);
    }
  }
}
function Fn(e, t, n, r, i, a, o) {
  let s = r % 2 ? 2 : 1;
  if (r % 2 == i % 2)
    for (let c = t, l = 0; c < n; ) {
      let t = !0,
        u = !1;
      if (l == a.length || c < a[l].from) {
        let e = H[c];
        e != s && ((t = !1), (u = e == 16));
      }
      let d = !t && s == 1 ? [] : null,
        f = t ? r : r + 1,
        p = c;
      run: for (;;)
        if (l < a.length && p == a[l].from) {
          if (u) break run;
          let m = a[l];
          if (!t)
            for (let e = m.to, t = l + 1; ; ) {
              if (e == n) break run;
              if (t < a.length && a[t].from == e) e = a[t++].to;
              else if (H[e] == s) break run;
              else break;
            }
          (l++,
            d
              ? d.push(m)
              : (m.from > c && o.push(new V(c, m.from, f)),
                In(
                  e,
                  (m.direction == pa) == !(f % 2) ? r : r + 1,
                  i,
                  m.inner,
                  m.from,
                  m.to,
                  o,
                ),
                (c = m.to)),
            (p = m.to));
        } else if (p == n || (t ? H[p] != s : H[p] == s)) break;
        else p++;
      (d ? Fn(e, c, p, r + 1, i, d, o) : c < p && o.push(new V(c, p, f)),
        (c = p));
    }
  else
    for (let c = n, l = a.length; c > t; ) {
      let n = !0,
        u = !1;
      if (!l || c > a[l - 1].to) {
        let e = H[c - 1];
        e != s && ((n = !1), (u = e == 16));
      }
      let d = !n && s == 1 ? [] : null,
        f = n ? r : r + 1,
        p = c;
      run: for (;;)
        if (l && p == a[l - 1].to) {
          if (u) break run;
          let m = a[--l];
          if (!n)
            for (let e = m.from, n = l; ; ) {
              if (e == t) break run;
              if (n && a[n - 1].to == e) e = a[--n].from;
              else if (H[e - 1] == s) break run;
              else break;
            }
          (d
            ? d.push(m)
            : (m.to < c && o.push(new V(m.to, c, f)),
              In(
                e,
                (m.direction == pa) == !(f % 2) ? r : r + 1,
                i,
                m.inner,
                m.from,
                m.to,
                o,
              ),
              (c = m.from)),
            (p = m.from));
        } else if (p == t || (n ? H[p - 1] != s : H[p - 1] == s)) break;
        else p--;
      (d ? Fn(e, p, c, r + 1, i, d, o) : p < c && o.push(new V(p, c, f)),
        (c = p));
    }
}
function In(e, t, n, r, i, a, o) {
  let s = t % 2 ? 2 : 1;
  (Mn(e, i, a, r, s),
    Nn(e, i, a, r, s),
    Pn(i, a, r, s),
    Fn(e, i, a, t, n, r, o));
}
function Ln(e, t, n) {
  if (!e) return [new V(0, 0, +(t == ma))];
  if (t == pa && !n.length && !va.test(e)) return Rn(e.length);
  if (n.length) for (; e.length > H.length; ) H[H.length] = 256;
  let r = [],
    i = t == pa ? 0 : 1;
  return (In(e, i, i, n, 0, e.length, r), r);
}
function Rn(e) {
  return [new V(0, e, 0)];
}
function zn(e, t, n, r, i) {
  let a = r.head - e.from,
    o = V.find(t, a, r.bidiLevel ?? -1, r.assoc),
    s = t[o],
    c = s.side(i, n);
  if (a == c) {
    let e = (o += i ? 1 : -1);
    if (e < 0 || e >= t.length) return null;
    ((s = t[(o = e)]), (a = s.side(!i, n)), (c = s.side(i, n)));
  }
  let l = b(e.text, a, s.forward(i, n));
  ((l < s.from || l > s.to) && (l = c),
    (ya = e.text.slice(Math.min(a, l), Math.max(a, l))));
  let u = o == (i ? t.length - 1 : 0) ? null : t[o + (i ? 1 : -1)];
  return u && l == c && u.level + +!i < s.level
    ? E.cursor(u.side(!i, n) + e.from, u.forward(i, n) ? 1 : -1, u.level)
    : E.cursor(l + e.from, s.forward(i, n) ? -1 : 1, s.level);
}
function Bn(e, t, n) {
  for (let r = t; r < n; r++) {
    let t = An(e.charCodeAt(r));
    if (t == 1) return pa;
    if (t == 2 || t == 4) return ma;
  }
  return pa;
}
function N(e, t, n) {
  let r = e.facet(Ca);
  r.length
    ? r[0](t)
    : (window.onerror && window.onerror(String(t), n, void 0, void 0, t)) ||
      (n ? console.error(n + `:`, t) : console.error(t));
}
function Vn(e, t) {
  let n = e.state.facet(Ga);
  if (!n.length) return n;
  let r = n.map((t) => (t instanceof Function ? t(e) : t)),
    i = [];
  return (
    M.spans(r, t.from, t.to, {
      point() {},
      span(e, n, r, a) {
        let o = e - t.from,
          s = n - t.from,
          c = i;
        for (let e = r.length - 1; e >= 0; e--, a--) {
          let n = r[e].spec.bidiIsolate,
            i;
          if (
            ((n ??= Bn(t.text, o, s)),
            a > 0 &&
              c.length &&
              (i = c[c.length - 1]).to == o &&
              i.direction == n)
          )
            ((i.to = s), (c = i.inner));
          else {
            let e = { from: o, to: s, direction: n, inner: [] };
            (c.push(e), (c = e.inner));
          }
        }
      },
    }),
    i
  );
}
function Hn(e) {
  let t = 0,
    n = 0,
    r = 0,
    i = 0;
  for (let a of e.state.facet(Ka)) {
    let o = a(e);
    o &&
      (o.left != null && (t = Math.max(t, o.left)),
      o.right != null && (n = Math.max(n, o.right)),
      o.top != null && (r = Math.max(r, o.top)),
      o.bottom != null && (i = Math.max(i, o.bottom)));
  }
  return { left: t, right: n, top: r, bottom: i };
}
function Un(e) {
  let t = e.nextSibling;
  return (e.parentNode.removeChild(e), t);
}
function Wn(e) {
  let t = e.dom.lastChild;
  if (!t) return e.dom.getBoundingClientRect();
  let n = un(t);
  return n[n.length - 1] || null;
}
function Gn(e, t) {
  let n = e.coordsIn(0, 1),
    r = t.coordsIn(0, 1);
  return n && r && r.top < n.bottom;
}
function Kn(e, t) {
  let n = (e) => {
    for (let r of e.children)
      if ((t ? r.isText() : r.length) || n(r)) return !0;
    return !1;
  };
  return n(e);
}
function qn(e) {
  let t = e.isReplace
    ? (e.startSide < 0 ? 64 : 0) | (e.endSide > 0 ? 128 : 0)
    : e.startSide > 0
      ? 32
      : 16;
  return (e.block && (t |= 256), t);
}
function Jn(e, t) {
  let n = t.spec.attributes,
    r = t.spec.class;
  return !n && !r
    ? e
    : ((e ||= { class: `cm-line` }),
      n && Qt(n, e),
      r && (e.class += ` ` + r),
      e);
}
function Yn(e) {
  let t = [];
  for (let n = e.parents.length; n > 1; n--) {
    let r = n == e.parents.length ? e.tile : e.parents[n].tile;
    r instanceof G && t.push(r.mark);
  }
  return t;
}
function Xn(e) {
  let t = W.get(e);
  return (t && t.setDOM(e.cloneNode()), e);
}
function Zn(e, t) {
  let n = t?.get(e);
  if (n != 1) {
    n ?? e.destroy();
    for (let n of e.children) Zn(n, t);
  }
}
function Qn(e) {
  return (
    e.node.nodeType == 1 &&
    e.node.firstChild &&
    (e.offset == 0 ||
      e.node.childNodes[e.offset - 1].contentEditable == `false`) &&
    (e.offset == e.node.childNodes.length ||
      e.node.childNodes[e.offset].contentEditable == `false`)
  );
}
function $n(e, t) {
  let n = e.observer.selectionRange;
  if (!n.focusNode) return null;
  let r = Dn(n.focusNode, n.focusOffset),
    i = On(n.focusNode, n.focusOffset),
    a = r || i;
  if (i && r && i.node != r.node) {
    let t = W.get(i.node);
    if (!t || (t.isText() && t.text != i.node.nodeValue)) a = i;
    else if (e.docView.lastCompositionAfterCursor) {
      let e = W.get(r.node);
      !e || (e.isText() && e.text != r.node.nodeValue) || (a = i);
    }
  }
  if (((e.docView.lastCompositionAfterCursor = a != r), !a)) return null;
  let o = t - a.offset;
  return { from: o, to: o + a.node.nodeValue.length, node: a.node };
}
function er(e, t, n) {
  let r = $n(e, n);
  if (!r) return null;
  let { node: i, from: a, to: o } = r,
    s = i.nodeValue;
  if (/[\n\r]/.test(s) || e.state.doc.sliceString(r.from, r.to) != s)
    return null;
  let c = t.invertedDesc;
  return { range: new Ja(c.mapPos(a), c.mapPos(o), a, o), text: i };
}
function tr(e, t) {
  return e.nodeType == 1
    ? (t && e.childNodes[t - 1].contentEditable == `false` ? 1 : 0) |
        (t < e.childNodes.length && e.childNodes[t].contentEditable == `false`
          ? 2
          : 0)
    : 0;
}
function nr(e, t, n) {
  let r = new go();
  return (M.compare(e, t, n, r), r.changes);
}
function rr(e, t, n) {
  let r = new _o();
  return (M.compare(e, t, n, r), r.changes);
}
function ir(e, t) {
  for (let n = e; n && n != t; n = n.assignedSlot || n.parentNode)
    if (n.nodeType == 1 && n.contentEditable == `false`) return !0;
  return !1;
}
function ar(e, t) {
  let n = !1;
  return (
    t &&
      e.iterChangedRanges((e, r) => {
        e < t.to && r > t.from && (n = !0);
      }),
    n
  );
}
function or(e, t, n = 1) {
  let r = e.charCategorizer(t),
    i = e.doc.lineAt(t),
    a = t - i.from;
  if (i.length == 0) return E.cursor(t);
  a == 0 ? (n = 1) : a == i.length && (n = -1);
  let o = a,
    s = a;
  n < 0 ? (o = b(i.text, a, !1)) : (s = b(i.text, a));
  let c = r(i.text.slice(o, s));
  for (; o > 0; ) {
    let e = b(i.text, o, !1);
    if (r(i.text.slice(e, o)) != c) break;
    o = e;
  }
  for (; s < i.length; ) {
    let e = b(i.text, s);
    if (r(i.text.slice(s, e)) != c) break;
    s = e;
  }
  return E.undirectionalRange(o + i.from, s + i.from);
}
function sr(e, t, n, r, i) {
  let a = Math.round((r - t.left) * e.defaultCharacterWidth);
  if (e.lineWrapping && n.height > e.defaultLineHeight * 1.5) {
    let t = e.viewState.heightOracle.textHeight,
      r = Math.floor((i - n.top - (e.defaultLineHeight - t) * 0.5) / t);
    a += r * e.viewState.heightOracle.lineLength;
  }
  let o = e.state.sliceDoc(n.from, n.to);
  return n.from + et(o, a, e.state.tabSize);
}
function cr(e, t, n) {
  let r = e.lineBlockAt(t);
  if (Array.isArray(r.type)) {
    let e;
    for (let i of r.type) {
      if (i.from > t) break;
      if (!(i.to < t)) {
        if (i.from < t && i.to > t) return i;
        (!e ||
          (i.type == L.Text &&
            (e.type != i.type || (n < 0 ? i.from < t : i.to > t)))) &&
          (e = i);
      }
    }
    return e || r;
  }
  return r;
}
function lr(e, t, n, r) {
  let i = cr(e, t.head, t.assoc || -1),
    a =
      !r || i.type != L.Text || !(e.lineWrapping || i.widgetLineBreaks)
        ? null
        : e.coordsAtPos(t.assoc < 0 && t.head > i.from ? t.head - 1 : t.head);
  if (a) {
    let t = e.dom.getBoundingClientRect(),
      r = e.textDirectionAt(i.from),
      o = e.posAtCoords({
        x: n == (r == z.LTR) ? t.right - 1 : t.left + 1,
        y: (a.top + a.bottom) / 2,
      });
    if (o != null) return E.cursor(o, n ? -1 : 1);
  }
  return E.cursor(n ? i.to : i.from, n ? -1 : 1);
}
function ur(e, t, n, r) {
  let i = e.state.doc.lineAt(t.head),
    a = e.bidiSpans(i),
    o = e.textDirectionAt(i.from);
  for (let s = t, c = null; ; ) {
    let t = zn(i, a, o, s, n),
      l = ya;
    if (!t) {
      if (i.number == (n ? e.state.doc.lines : 1)) return s;
      ((l = `
`),
        (i = e.state.doc.line(i.number + (n ? 1 : -1))),
        (a = e.bidiSpans(i)),
        (t = e.visualLineSide(i, !n)));
    }
    if (!c) {
      if (!r) return t;
      c = r(l);
    } else if (!c(l)) return s;
    s = t;
  }
}
function dr(e, t, n) {
  let r = e.state.charCategorizer(t),
    i = r(n);
  return (e) => {
    let t = r(e);
    return (i == A.Space && (i = t), i == t);
  };
}
function fr(e, t, n, r) {
  let i = t.head,
    a = n ? 1 : -1;
  if (i == (n ? e.state.doc.length : 0)) return E.cursor(i, t.assoc);
  let o = t.goalColumn,
    s,
    c = e.contentDOM.getBoundingClientRect(),
    l = e.coordsAtPos(
      i,
      t.assoc || ((t.empty ? n : t.head == t.from) ? 1 : -1),
    ),
    u = e.documentTop;
  if (l) ((o ??= l.left - c.left), (s = a < 0 ? l.top : l.bottom));
  else {
    let t = e.viewState.lineBlockAt(i);
    ((o ??= Math.min(c.right - c.left, e.defaultCharacterWidth * (i - t.from))),
      (s = (a < 0 ? t.top : t.bottom) + u));
  }
  let d = c.left + o,
    f = e.viewState.heightOracle.textHeight >> 1,
    p = r ?? f;
  for (let t = 0; ; t += f) {
    let r = s + (p + t) * a,
      i = gr(e, { x: d, y: r }, !1, a);
    if (n ? r > c.bottom : r < c.top) return E.cursor(i.pos, i.assoc);
    let l = e.coordsAtPos(i.pos, i.assoc),
      u = l ? (l.top + l.bottom) / 2 : 0;
    if (!l || (n ? u > s : u < s)) return E.cursor(i.pos, i.assoc, void 0, o);
  }
}
function pr(e, t, n) {
  for (;;) {
    let r = 0;
    for (let i of e)
      i.between(t - 1, t + 1, (e, i, a) => {
        if (t > e && t < i) {
          let a = r || n || (t - e < i - t ? -1 : 1);
          ((t = a < 0 ? e : i), (r = a));
        }
      });
    if (!r) return t;
  }
}
function mr(e, t) {
  let n = null;
  for (let r = 0; r < t.ranges.length; r++) {
    let i = t.ranges[r],
      a = null;
    if (i.empty) {
      let t = pr(e, i.from, 0);
      t != i.from && (a = E.cursor(t, -1));
    } else {
      let t = pr(e, i.from, -1),
        n = pr(e, i.to, 1);
      (t != i.from || n != i.to) &&
        (a = i.undirectional
          ? E.undirectionalRange(i.from, i.to)
          : E.range(i.from == i.anchor ? t : n, i.from == i.head ? t : n));
    }
    a && ((n ||= t.ranges.slice()), (n[r] = a));
  }
  return n ? E.create(n, t.mainIndex) : t;
}
function hr(e, t, n) {
  let r = pr(
    e.state.facet(Wa).map((t) => t(e)),
    n.from,
    t.head > n.from ? -1 : 1,
  );
  return r == n.from ? n : E.cursor(r, r < n.from ? 1 : -1);
}
function gr(e, t, n, r) {
  let i = e.contentDOM.getBoundingClientRect(),
    a = i.top + e.viewState.paddingTop,
    { x: o, y: s } = t,
    c = s - a,
    l;
  for (;;) {
    if (c < 0) return new K(0, 1);
    if (c > e.viewState.docHeight) return new K(e.state.doc.length, -1);
    if (((l = e.elementAtHeight(c)), r == null)) break;
    if (l.type == L.Text) {
      if (r < 0 ? l.to < e.viewport.from : l.from > e.viewport.to) break;
      let t = e.docView.coordsAt(r < 0 ? l.from : l.to, r > 0 ? -1 : 1);
      if (t && (r < 0 ? t.top <= c + a : t.bottom >= c + a)) break;
    }
    let t = e.viewState.heightOracle.textHeight / 2;
    c = r > 0 ? l.bottom + t : l.top - t;
  }
  if (e.viewport.from >= l.to || e.viewport.to <= l.from) {
    if (n) return null;
    if (l.type == L.Text) {
      let t = sr(e, i, l, o, s);
      return new K(t, t == l.from ? 1 : -1);
    }
  }
  if (l.type != L.Text)
    return c < (l.top + l.bottom) / 2 ? new K(l.from, 1) : new K(l.to, -1);
  let u = e.docView.lineAt(l.from, 2);
  return (
    (!u || u.length != l.length) && (u = e.docView.lineAt(l.from, -2)),
    new yo(e, o, s, e.textDirectionAt(l.from)).scanTile(u, l.from)
  );
}
function _r(e, t, n) {
  for (;;) {
    if (!t || n < hn(t)) return !1;
    if (t == e) return !0;
    ((n = fn(t) + 1), (t = t.parentNode));
  }
}
function vr(e, t) {
  let n;
  for (; e != t && e; e = e.nextSibling) {
    let t = W.get(e);
    if (!t?.isWidget()) return !1;
    t && (n ||= []).push(t);
  }
  if (n) {
    for (let e of n) if (e.overrideDOMText?.length) return !1;
  }
  return !0;
}
function yr(e, t, n, r) {
  if (e.isComposite()) {
    let i = -1,
      a = -1,
      o = -1,
      s = -1;
    for (let c = 0, l = r, u = r; c < e.children.length; c++) {
      let r = e.children[c],
        d = l + r.length;
      if (l < t && d > n) return yr(r, t, n, l);
      if (
        (d >= t && i == -1 && ((i = c), (a = l)),
        l > n && r.dom.parentNode == e.dom)
      ) {
        ((o = c), (s = u));
        break;
      }
      ((u = d), (l = d + r.breakAfter));
    }
    return {
      from: a,
      to: s < 0 ? r + e.length : s,
      startDOM:
        (i ? e.children[i - 1].dom.nextSibling : null) || e.dom.firstChild,
      endDOM: o < e.children.length && o >= 0 ? e.children[o].dom : null,
    };
  }
  return e.isText()
    ? { from: r, to: r + e.length, startDOM: e.dom, endDOM: e.dom.nextSibling }
    : null;
}
function br(e, t) {
  let n,
    { newSel: r } = t,
    { state: i } = e,
    a = i.selection.main,
    o =
      e.inputState.lastKeyTime > Date.now() - 100
        ? e.inputState.lastKeyCode
        : -1;
  if (t.bounds) {
    let { from: e, to: r } = t.bounds,
      s = a.from,
      c = null;
    (o === 8 || (F.android && t.text.length < r - e)) &&
      ((s = a.to), (c = `end`));
    let l = i.doc.sliceString(e, r, bo),
      u,
      d;
    !a.empty &&
    a.from >= e &&
    a.to <= r &&
    (t.typeOver || l != t.text) &&
    l.slice(0, a.from - e) == t.text.slice(0, a.from - e) &&
    l.slice(a.to - e) ==
      t.text.slice((u = t.text.length - (l.length - (a.to - e))))
      ? (n = {
          from: a.from,
          to: a.to,
          insert: S.of(t.text.slice(a.from - e, u).split(bo)),
        })
      : (d = Cr(l, t.text, s - e, c)) &&
        (F.chrome &&
          o == 13 &&
          d.toB == d.from + 2 &&
          t.text.slice(d.from, d.toB) == `￿￿` &&
          d.toB--,
        (n = {
          from: e + d.from,
          to: e + d.toA,
          insert: S.of(t.text.slice(d.from, d.toB).split(bo)),
        }));
  } else r && ((!e.hasFocus && i.facet(Fa)) || Er(r, a)) && (r = null);
  if (!n && !r) return !1;
  if (
    ((F.mac || F.android) &&
    n &&
    n.from == n.to &&
    n.from == a.head - 1 &&
    /^\. ?$/.test(n.insert.toString()) &&
    e.contentDOM.getAttribute(`autocorrect`) == `off`
      ? (r &&
          n.insert.length == 2 &&
          (r = E.single(r.main.anchor - 1, r.main.head - 1)),
        (n = {
          from: n.from,
          to: n.to,
          insert: S.of([n.insert.toString().replace(`.`, ` `)]),
        }))
      : i.doc.lineAt(a.from).to < a.to &&
          e.docView.lineHasWidget(a.to) &&
          e.inputState.insertingTextAt > Date.now() - 50
        ? (n = {
            from: a.from,
            to: a.to,
            insert: i.toText(e.inputState.insertingText),
          })
        : F.chrome &&
          n &&
          n.from == n.to &&
          n.from == a.head &&
          n.insert.toString() ==
            `
 ` &&
          e.lineWrapping &&
          ((r &&= E.single(r.main.anchor - 1, r.main.head - 1)),
          (n = { from: a.from, to: a.to, insert: S.of([` `]) })),
    n)
  )
    return xr(e, n, r, o);
  if (r && !Er(r, a)) {
    let t = !1,
      n = `select`;
    return (
      e.inputState.lastSelectionTime > Date.now() - 50 &&
        (e.inputState.lastSelectionOrigin == `select` && (t = !0),
        (n = e.inputState.lastSelectionOrigin),
        n == `select.pointer` &&
          (r = mr(
            i.facet(Wa).map((t) => t(e)),
            r,
          ))),
      e.dispatch({ selection: r, scrollIntoView: t, userEvent: n }),
      !0
    );
  }
  return !1;
}
function xr(e, t, n, r = -1) {
  if (F.ios && e.inputState.flushIOSKey(t)) return !0;
  let i = e.state.selection.main;
  if (
    F.android &&
    ((t.to == i.to &&
      (t.from == i.from ||
        (t.from == i.from - 1 && e.state.sliceDoc(t.from, i.from) == ` `)) &&
      t.insert.length == 1 &&
      t.insert.lines == 2 &&
      Cn(e.contentDOM, `Enter`, 13)) ||
      (((t.from == i.from - 1 && t.to == i.to && t.insert.length == 0) ||
        (r == 8 && t.insert.length < t.to - t.from && t.to > i.head)) &&
        Cn(e.contentDOM, `Backspace`, 8)) ||
      (t.from == i.from &&
        t.to == i.to + 1 &&
        t.insert.length == 0 &&
        Cn(e.contentDOM, `Delete`, 46)))
  )
    return !0;
  let a = t.insert.toString();
  e.inputState.composing >= 0 && e.inputState.composing++;
  let o,
    s = () => (o ||= Sr(e, t, n));
  return (
    e.state.facet(Ta).some((n) => n(e, t.from, t.to, a, s)) || e.dispatch(s()),
    !0
  );
}
function Sr(e, t, n) {
  let r,
    i = e.state,
    a = i.selection.main,
    o = -1;
  if ((t.from == t.to && t.from < a.from) || t.from > a.to) {
    let n = t.from < a.from ? -1 : 1,
      r = n < 0 ? a.from : a.to,
      s = pr(
        i.facet(Wa).map((t) => t(e)),
        r,
        n,
      );
    t.from == s && (o = s);
  }
  if (o > -1)
    r = { changes: t, selection: E.cursor(t.from + t.insert.length, -1) };
  else if (
    t.from >= a.from &&
    t.to <= a.to &&
    t.to - t.from >= (a.to - a.from) / 3 &&
    (!n || (n.main.empty && n.main.from == t.from + t.insert.length)) &&
    e.inputState.composing < 0
  ) {
    let n = a.from < t.from ? i.sliceDoc(a.from, t.from) : ``,
      o = a.to > t.to ? i.sliceDoc(t.to, a.to) : ``;
    r = i.replaceSelection(
      e.state.toText(
        n + t.insert.sliceString(0, void 0, e.state.lineBreak) + o,
      ),
    );
  } else {
    let o = i.changes(t),
      s = n && n.main.to <= o.newLength ? n.main : void 0;
    if (
      i.selection.ranges.length > 1 &&
      (e.inputState.composing >= 0 || e.inputState.compositionPendingChange) &&
      t.to <= a.to + 10 &&
      t.to >= a.to - 10
    ) {
      let c = e.state.sliceDoc(t.from, t.to),
        l,
        u = n && $n(e, n.main.head);
      if (u) {
        let e = t.insert.length - (t.to - t.from);
        l = { from: u.from, to: u.to - e };
      } else l = e.state.doc.lineAt(a.head);
      let d = a.to - t.to;
      r = i.changeByRange((n) => {
        if (n.from == a.from && n.to == a.to)
          return { changes: o, range: s || n.map(o) };
        let r = n.to - d,
          u = r - c.length;
        if (e.state.sliceDoc(u, r) != c || (r >= l.from && u <= l.to))
          return { range: n };
        let f = i.changes({ from: u, to: r, insert: t.insert }),
          p = n.to - a.to;
        return {
          changes: f,
          range: s
            ? E.range(Math.max(0, s.anchor + p), Math.max(0, s.head + p))
            : n.map(f),
        };
      });
    } else r = { changes: o, selection: s && i.selection.replaceRange(s) };
  }
  let s = `input.type`;
  return (
    (e.composing ||
      (e.inputState.compositionPendingChange &&
        e.inputState.compositionEndedAt > Date.now() - 50)) &&
      ((e.inputState.compositionPendingChange = !1),
      (s += `.compose`),
      e.inputState.compositionFirstChange &&
        ((s += `.start`), (e.inputState.compositionFirstChange = !1))),
    i.update(r, { userEvent: s, scrollIntoView: !0 })
  );
}
function Cr(e, t, n, r) {
  let i = Math.min(e.length, t.length),
    a = 0;
  for (; a < i && e.charCodeAt(a) == t.charCodeAt(a); ) a++;
  if (a == i && e.length == t.length) return null;
  let o = e.length,
    s = t.length;
  for (; o > 0 && s > 0 && e.charCodeAt(o - 1) == t.charCodeAt(s - 1); )
    (o--, s--);
  if (r == `end`) {
    let e = Math.max(0, a - Math.min(o, s));
    n -= o + e - a;
  }
  if (o < a && e.length < t.length) {
    let e = n <= a && n >= o ? a - n : 0;
    ((a -= e), (s = a + (s - o)), (o = a));
  } else if (s < a) {
    let e = n <= a && n >= s ? a - n : 0;
    ((a -= e), (o = a + (o - s)), (s = a));
  }
  return { from: a, toA: o, toB: s };
}
function wr(e) {
  let t = [];
  if (e.root.activeElement != e.contentDOM) return t;
  let {
    anchorNode: n,
    anchorOffset: r,
    focusNode: i,
    focusOffset: a,
  } = e.observer.selectionRange;
  return (
    n && (t.push(new So(n, r)), (i != n || a != r) && t.push(new So(i, a))),
    t
  );
}
function Tr(e, t) {
  if (e.length == 0) return null;
  let n = e[0].pos,
    r = e.length == 2 ? e[1].pos : n;
  return n > -1 && r > -1 ? E.single(n + t, r + t) : null;
}
function Er(e, t) {
  return t.head == e.main.head && t.anchor == e.main.anchor;
}
function Dr(e) {
  return e.visualViewport
    ? (e.visualViewport.height * e.visualViewport.scale) /
        e.document.documentElement.clientHeight <
        0.85
    : !1;
}
function Or(e, t) {
  return (n, r) => {
    try {
      return t.call(e, r, n);
    } catch (e) {
      N(n.state, e);
    }
  };
}
function kr(e) {
  let t = Object.create(null);
  function n(e) {
    return t[e] || (t[e] = { observers: [], handlers: [] });
  }
  for (let t of e) {
    let e = t.spec,
      r = e && e.plugin.domEventHandlers,
      i = e && e.plugin.domEventObservers;
    if (r)
      for (let e in r) {
        let i = r[e];
        i && n(e).handlers.push(Or(t.value, i));
      }
    if (i)
      for (let e in i) {
        let r = i[e];
        r && n(e).observers.push(Or(t.value, r));
      }
  }
  for (let e in q) n(e).handlers.push(q[e]);
  for (let e in J) n(e).observers.push(J[e]);
  return t;
}
function Ar(e) {
  return Math.max(0, e) * 0.7 + 8;
}
function jr(e, t) {
  return Math.max(
    Math.abs(e.clientX - t.clientX),
    Math.abs(e.clientY - t.clientY),
  );
}
function Mr(e, t) {
  let n = e.state.facet(ba);
  return n.length ? n[0](t) : F.mac ? t.metaKey : t.ctrlKey;
}
function Nr(e, t) {
  let n = e.state.facet(xa);
  return n.length ? n[0](t) : F.mac ? !t.altKey : !t.ctrlKey;
}
function Pr(e, t) {
  let { main: n } = e.state.selection;
  if (n.empty) return !1;
  let r = sn(e.root);
  if (!r || r.rangeCount == 0) return !0;
  let i = r.getRangeAt(0).getClientRects();
  for (let e = 0; e < i.length; e++) {
    let n = i[e];
    if (
      n.left <= t.clientX &&
      n.right >= t.clientX &&
      n.top <= t.clientY &&
      n.bottom >= t.clientY
    )
      return !0;
  }
  return !1;
}
function Fr(e, t) {
  if (!t.bubbles) return !0;
  if (t.defaultPrevented) return !1;
  for (let n = t.target, r; n != e.contentDOM; n = n.parentNode)
    if (
      !n ||
      n.nodeType == 11 ||
      ((r = W.get(n)) && r.isWidget() && !r.isHidden && r.widget.ignoreEvent(t))
    )
      return !1;
  return !0;
}
function Ir(e) {
  let t = e.dom.parentNode;
  if (!t) return;
  let n = t.appendChild(document.createElement(`textarea`));
  ((n.style.cssText = `position: fixed; left: -10000px; top: 10px`),
    n.focus(),
    setTimeout(() => {
      (e.focus(), n.remove(), Rr(e, n.value));
    }, 50));
}
function Lr(e, t, n) {
  for (let r of e.facet(t)) n = r(n, e);
  return n;
}
function Rr(e, t) {
  t = Lr(e.state, Da, t);
  let { state: n } = e,
    r,
    i = 1,
    a = n.toText(t),
    o = a.lines == n.selection.ranges.length;
  if (
    Fo != null &&
    n.selection.ranges.every((e) => e.empty) &&
    Fo == a.toString()
  ) {
    let e = -1;
    r = n.changeByRange((r) => {
      let s = n.doc.lineAt(r.from);
      if (s.from == e) return { range: r };
      e = s.from;
      let c = n.toText((o ? a.line(i++).text : t) + n.lineBreak);
      return {
        changes: { from: s.from, insert: c },
        range: E.cursor(r.from + c.length),
      };
    });
  } else
    r = o
      ? n.changeByRange((e) => {
          let t = a.line(i++);
          return {
            changes: { from: e.from, to: e.to, insert: t.text },
            range: E.cursor(e.from + t.length),
          };
        })
      : n.replaceSelection(a);
  e.dispatch(r, { userEvent: `input.paste`, scrollIntoView: !0 });
}
function zr(e, t, n, r) {
  if (r == 1) return E.cursor(t, n);
  if (r == 2) return or(e.state, t, n);
  {
    let r = e.docView.lineAt(t, n),
      i = e.state.doc.lineAt(r ? r.posAtEnd : t),
      a = r ? r.posAtStart : i.from,
      o = r ? r.posAtEnd : i.to;
    return (
      o < e.state.doc.length && o == i.to && o++,
      E.undirectionalRange(a, o)
    );
  }
}
function Br(e) {
  if (!jo) return e.detail;
  let t = Mo,
    n = Po;
  return (
    (Mo = e),
    (Po = Date.now()),
    (No =
      !t ||
      (n > Date.now() - 400 &&
        Math.abs(t.clientX - e.clientX) < 2 &&
        Math.abs(t.clientY - e.clientY) < 2)
        ? (No + 1) % 3
        : 1)
  );
}
function Vr(e, t) {
  let n = e.posAndSideAtCoords({ x: t.clientX, y: t.clientY }, !1),
    r = Br(t),
    i = e.state.selection;
  return {
    update(e) {
      e.docChanged &&
        ((n.pos = e.changes.mapPos(n.pos)), (i = i.map(e.changes)));
    },
    get(t, a, o) {
      let s = e.posAndSideAtCoords({ x: t.clientX, y: t.clientY }, !1),
        c,
        l = zr(e, s.pos, s.assoc, r);
      if (n.pos != s.pos && !a) {
        let t = zr(e, n.pos, n.assoc, r),
          i = Math.min(t.from, l.from),
          a = Math.max(t.to, l.to);
        l = i < l.from ? E.range(i, a, l.assoc) : E.range(a, i, l.assoc);
      }
      return a
        ? i.replaceRange(i.main.extend(l.from, l.to, l.assoc))
        : o && r == 1 && i.ranges.length > 1 && (c = Hr(i, s.pos))
          ? c
          : o
            ? i.addRange(l)
            : E.create([l]);
    },
  };
}
function Hr(e, t) {
  for (let n = 0; n < e.ranges.length; n++) {
    let { from: r, to: i } = e.ranges[n];
    if (r <= t && i >= t)
      return E.create(
        e.ranges.slice(0, n).concat(e.ranges.slice(n + 1)),
        e.mainIndex == n ? 0 : e.mainIndex - +(e.mainIndex > n),
      );
  }
  return null;
}
function Ur(e, t, n, r) {
  if (((n = Lr(e.state, Da, n)), !n)) return;
  let i = e.posAtCoords({ x: t.clientX, y: t.clientY }, !1),
    { draggedContent: a } = e.inputState,
    o = r && a && Nr(e, t) ? { from: a.from, to: a.to } : null,
    s = { from: i, insert: n },
    c = e.state.changes(o ? [o, s] : s);
  (e.focus(),
    e.dispatch({
      changes: c,
      selection: { anchor: c.mapPos(i, -1), head: c.mapPos(i, 1) },
      userEvent: o ? `move.drop` : `input.drop`,
    }),
    (e.inputState.draggedContent = null));
}
function Wr(e, t) {
  let n = e.dom.parentNode;
  if (!n) return;
  let r = n.appendChild(document.createElement(`textarea`));
  ((r.style.cssText = `position: fixed; left: -10000px; top: 10px`),
    (r.value = t),
    r.focus(),
    (r.selectionEnd = t.length),
    (r.selectionStart = 0),
    setTimeout(() => {
      (r.remove(), e.focus());
    }, 50));
}
function Gr(e) {
  let t = [],
    n = [],
    r = !1;
  for (let r of e.selection.ranges)
    r.empty || (t.push(e.sliceDoc(r.from, r.to)), n.push(r));
  if (!t.length) {
    let i = -1;
    for (let { from: r } of e.selection.ranges) {
      let a = e.doc.lineAt(r);
      (a.number > i &&
        (t.push(a.text),
        n.push({ from: a.from, to: Math.min(e.doc.length, a.to + 1) })),
        (i = a.number));
    }
    r = !0;
  }
  return { text: Lr(e, Oa, t.join(e.lineBreak)), ranges: n, linewise: r };
}
function Kr(e, t) {
  let n = [];
  for (let r of e.facet(Ea)) {
    let i = r(e, t);
    i && n.push(i);
  }
  return n.length ? e.update({ effects: n, annotations: Io.of(!0) }) : null;
}
function qr(e) {
  setTimeout(() => {
    let t = e.hasFocus;
    if (t != e.inputState.notifiedFocused) {
      let n = Kr(e.state, t);
      n ? e.dispatch(n) : e.update([]);
    }
  }, 10);
}
function Jr(e) {
  Lo.has(e) ||
    (Lo.add(e),
    e.addEventListener(`copy`, () => {}),
    e.addEventListener(`cut`, () => {}));
}
function Yr() {
  zo = !1;
}
function Xr(e, t) {
  return e == t ? e : (e.constructor != t.constructor && (zo = !0), t);
}
function Zr(e, t) {
  let n, r;
  e[t] == null &&
    (n = e[t - 1]) instanceof Ko &&
    (r = e[t + 1]) instanceof Ko &&
    e.splice(t - 1, 3, new Ko(n.length + 1 + r.length));
}
function Qr(e, t, n) {
  let r = new Xo();
  return (M.compare(e, t, n, r, 0), r.changes);
}
function $r(e, t) {
  let n = e.getBoundingClientRect(),
    r = e.ownerDocument,
    i = r.defaultView || window,
    a = Math.max(0, n.left),
    o = Math.min(i.innerWidth, n.right),
    s = Math.max(0, n.top),
    c = Math.min(i.innerHeight, n.bottom);
  for (let t = e.parentNode; t && t != r.body; )
    if (t.nodeType == 1) {
      let n = t,
        r = window.getComputedStyle(n);
      if (
        (n.scrollHeight > n.clientHeight || n.scrollWidth > n.clientWidth) &&
        r.overflow != `visible`
      ) {
        let r = n.getBoundingClientRect();
        ((a = Math.max(a, r.left)),
          (o = Math.min(o, r.right)),
          (s = Math.max(s, r.top)),
          (c = Math.min(t == e.parentNode ? i.innerHeight : c, r.bottom)));
      }
      t =
        r.position == `absolute` || r.position == `fixed`
          ? n.offsetParent
          : n.parentNode;
    } else if (t.nodeType == 11) t = t.host;
    else break;
  return {
    left: a - n.left,
    right: Math.max(a, o) - n.left,
    top: s - (n.top + t),
    bottom: Math.max(s, c) - (n.top + t),
  };
}
function ei(e) {
  let t = e.getBoundingClientRect(),
    n = e.ownerDocument.defaultView || window;
  return (
    t.left < n.innerWidth &&
    t.right > 0 &&
    t.top < n.innerHeight &&
    t.bottom > 0
  );
}
function ti(e, t) {
  let n = e.getBoundingClientRect();
  return {
    left: 0,
    right: n.right - n.left,
    top: t,
    bottom: n.bottom - (n.top + t),
  };
}
function ni(e, t, n) {
  let r = [],
    i = e,
    a = 0;
  return (
    M.spans(
      n,
      e,
      t,
      {
        span() {},
        point(e, t) {
          (e > i && (r.push({ from: i, to: e }), (a += e - i)), (i = t));
        },
      },
      20,
    ),
    i < t && (r.push({ from: i, to: t }), (a += t - i)),
    { total: a, ranges: r }
  );
}
function ri({ total: e, ranges: t }, n) {
  if (n <= 0) return t[0].from;
  if (n >= 1) return t[t.length - 1].to;
  let r = Math.floor(e * n);
  for (let e = 0; ; e++) {
    let { from: n, to: i } = t[e],
      a = i - n;
    if (r <= a) return n + r;
    r -= a;
  }
}
function ii(e, t) {
  let n = 0;
  for (let { from: r, to: i } of e.ranges) {
    if (t <= i) {
      n += t - r;
      break;
    }
    n += i - r;
  }
  return n / e.total;
}
function ai(e, t) {
  for (let n of e) if (t(n)) return n;
}
function oi(e) {
  let t = e.facet(Va).filter((e) => typeof e != `function`),
    n = e.facet(Ua).filter((e) => typeof e != `function`);
  return (n.length && t.push(M.join(n)), t);
}
function si(e, t) {
  if (t.scale == 1) return e;
  let n = t.toDOM(e.top),
    r = t.toDOM(e.bottom);
  return new Ho(
    e.from,
    e.length,
    n,
    r - n,
    Array.isArray(e._content) ? e._content.map((e) => si(e, t)) : e._content,
  );
}
function ci(e, t, n) {
  return new Gt(t, {
    finish(t) {
      return /&/.test(t)
        ? t.replace(/&\w*/, (t) => {
            if (t == `&`) return e;
            if (!n || !n[t]) throw RangeError(`Unsupported selector: ${t}`);
            return n[t];
          })
        : e + ` ` + t;
    },
  });
}
function li(e, t, n) {
  for (; t; ) {
    let r = W.get(t);
    if (r && r.parent == e) return r;
    let i = t.parentNode;
    t = i == e.dom ? (n > 0 ? t.nextSibling : t.previousSibling) : i;
  }
  return null;
}
function ui(e, t) {
  let n = t.startContainer,
    r = t.startOffset,
    i = t.endContainer,
    a = t.endOffset,
    o = e.docView.domAtPos(e.state.selection.main.anchor, 1);
  return (
    dn(o.node, o.offset, i, a) && ([n, r, i, a] = [i, a, n, r]),
    { anchorNode: n, anchorOffset: r, focusNode: i, focusOffset: a }
  );
}
function di(e, t) {
  if (t.getComposedRanges) {
    let n = t.getComposedRanges(e.root)[0];
    if (n) return ui(e, n);
  }
  let n = null;
  function r(e) {
    (e.preventDefault(),
      e.stopImmediatePropagation(),
      (n = e.getTargetRanges()[0]));
  }
  return (
    e.contentDOM.addEventListener(`beforeinput`, r, !0),
    e.dom.ownerDocument.execCommand(`indent`),
    e.contentDOM.removeEventListener(`beforeinput`, r, !0),
    n ? ui(e, n) : null
  );
}
function fi(e, t, n) {
  for (let r = e.state.facet(t), i = r.length - 1; i >= 0; i--) {
    let t = r[i],
      a = typeof t == `function` ? t(e) : t;
    a && Qt(a, n);
  }
  return n;
}
function pi(e, t) {
  let n = e.split(/-(?!$)/),
    r = n[n.length - 1];
  r == `Space` && (r = ` `);
  let i, a, o, s;
  for (let e = 0; e < n.length - 1; ++e) {
    let r = n[e];
    if (/^(cmd|meta|m)$/i.test(r)) s = !0;
    else if (/^a(lt)?$/i.test(r)) i = !0;
    else if (/^(c|ctrl|control)$/i.test(r)) a = !0;
    else if (/^s(hift)?$/i.test(r)) o = !0;
    else if (/^mod$/i.test(r)) t == `mac` ? (s = !0) : (a = !0);
    else throw Error(`Unrecognized modifier name: ` + r);
  }
  return (
    i && (r = `Alt-` + r),
    a && (r = `Ctrl-` + r),
    s && (r = `Meta-` + r),
    o && (r = `Shift-` + r),
    r
  );
}
function mi(e, t, n) {
  return (
    t.altKey && (e = `Alt-` + e),
    t.ctrlKey && (e = `Ctrl-` + e),
    t.metaKey && (e = `Meta-` + e),
    n !== !1 && t.shiftKey && (e = `Shift-` + e),
    e
  );
}
function hi(e) {
  let t = e.facet(ys),
    n = bs.get(t);
  return (n || bs.set(t, (n = _i(t.reduce((e, t) => e.concat(t), [])))), n);
}
function gi(e, t, n) {
  return vi(hi(e.state), t, e, n);
}
function _i(e, t = _s) {
  let n = Object.create(null),
    r = Object.create(null),
    i = (e, t) => {
      let n = r[e];
      if (n == null) r[e] = t;
      else if (n != t)
        throw Error(
          `Key binding ` +
            e +
            ` is used both as a regular binding and as a multi-stroke prefix`,
        );
    },
    a = (e, r, a, o, s) => {
      let c = n[e] || (n[e] = Object.create(null)),
        l = r.split(/ (?!$)/).map((e) => pi(e, t));
      for (let t = 1; t < l.length; t++) {
        let n = l.slice(0, t).join(` `);
        (i(n, !0),
          c[n] ||
            (c[n] = {
              preventDefault: !0,
              stopPropagation: !1,
              run: [
                (t) => {
                  let r = (xs = { view: t, prefix: n, scope: e });
                  return (
                    setTimeout(() => {
                      xs == r && (xs = null);
                    }, Ss),
                    !0
                  );
                },
              ],
            }));
      }
      let u = l.join(` `);
      i(u, !1);
      let d =
        c[u] ||
        (c[u] = {
          preventDefault: !1,
          stopPropagation: !1,
          run: c._any?.run?.slice() || [],
        });
      (a && d.run.push(a),
        o && (d.preventDefault = !0),
        s && (d.stopPropagation = !0));
    };
  for (let r of e) {
    let e = r.scope ? r.scope.split(` `) : [`editor`];
    if (r.any)
      for (let t of e) {
        let e = n[t] || (n[t] = Object.create(null));
        e._any ||= { preventDefault: !1, stopPropagation: !1, run: [] };
        let { any: i } = r;
        for (let t in e) e[t].run.push((e) => i(e, Cs));
      }
    let i = r[t] || r.key;
    if (i)
      for (let t of e)
        (a(t, i, r.run, r.preventDefault, r.stopPropagation),
          r.shift &&
            a(t, `Shift-` + i, r.shift, r.preventDefault, r.stopPropagation));
  }
  return n;
}
function vi(e, n, a, o) {
  Cs = n;
  let s = r(n),
    c = ye(_e(s, 0)) == s.length && s != ` `,
    l = ``,
    u = !1,
    d = !1,
    f = !1;
  xs &&
    xs.view == a &&
    xs.scope == o &&
    ((l = xs.prefix + ` `),
    Do.indexOf(n.keyCode) < 0 && ((d = !0), (xs = null)));
  let p = new Set(),
    m = (e) => {
      if (e) {
        for (let t of e.run)
          if (!p.has(t) && (p.add(t), t(a)))
            return (e.stopPropagation && (f = !0), !0);
        e.preventDefault && (e.stopPropagation && (f = !0), (d = !0));
      }
      return !1;
    },
    h = e[o],
    g,
    _;
  return (
    h &&
      (m(h[l + mi(s, n, !c)])
        ? (u = !0)
        : c &&
            (n.altKey || n.metaKey || n.ctrlKey) &&
            !(F.windows && n.ctrlKey && n.altKey) &&
            !(F.mac && n.altKey && !(n.ctrlKey || n.metaKey)) &&
            (g = i[n.keyCode]) &&
            g != s
          ? (m(h[l + mi(g, n, !0)]) ||
              (n.shiftKey &&
                (_ = t[n.keyCode]) != s &&
                _ != g &&
                m(h[l + mi(_, n, !1)]))) &&
            (u = !0)
          : c && n.shiftKey && m(h[l + mi(s, n, !0)]) && (u = !0),
      !u && m(h._any) && (u = !0)),
    d && (u = !0),
    u && f && n.stopPropagation(),
    (Cs = null),
    u
  );
}
function yi(e) {
  let t = e.scrollDOM.getBoundingClientRect();
  return {
    left:
      (e.textDirection == z.LTR
        ? t.left
        : t.right - e.scrollDOM.clientWidth * e.scaleX) -
      e.scrollDOM.scrollLeft * e.scaleX,
    top: t.top - e.scrollDOM.scrollTop * e.scaleY,
  };
}
function bi(e, t, n, r) {
  let i = e.coordsAtPos(t, n * 2);
  if (!i) return r;
  let a = e.dom.getBoundingClientRect(),
    o = (i.top + i.bottom) / 2,
    s = e.posAtCoords({ x: a.left + 1, y: o }),
    c = e.posAtCoords({ x: a.right - 1, y: o });
  return s == null || c == null
    ? r
    : {
        from: Math.max(r.from, Math.min(s, c)),
        to: Math.min(r.to, Math.max(s, c)),
      };
}
function xi(e, t, n) {
  if (n.to <= e.viewport.from || n.from >= e.viewport.to) return [];
  let r = Math.max(n.from, e.viewport.from),
    i = Math.min(n.to, e.viewport.to),
    a = e.textDirection == z.LTR,
    o = e.contentDOM,
    s = o.getBoundingClientRect(),
    c = yi(e),
    l = o.querySelector(`.cm-line`),
    u = l && window.getComputedStyle(l),
    d =
      s.left +
      (u ? parseInt(u.paddingLeft) + Math.min(0, parseInt(u.textIndent)) : 0),
    f = s.right - (u ? parseInt(u.paddingRight) : 0),
    p = cr(e, r, 1),
    m = cr(e, i, -1),
    h = p.type == L.Text ? p : null,
    g = m.type == L.Text ? m : null;
  if (
    (h && (e.lineWrapping || p.widgetLineBreaks) && (h = bi(e, r, 1, h)),
    g && (e.lineWrapping || m.widgetLineBreaks) && (g = bi(e, i, -1, g)),
    h && g && h.from == g.from && h.to == g.to)
  )
    return v(y(n.from, n.to, h));
  {
    let t = h ? y(n.from, null, h) : ee(p, !1),
      r = g ? y(null, n.to, g) : ee(m, !0),
      i = [];
    return (
      (h || p).to < (g || m).from - (h && g ? 1 : 0) ||
      (p.widgetLineBreaks > 1 && t.bottom + e.defaultLineHeight / 2 < r.top)
        ? i.push(_(d, t.bottom, f, r.top))
        : t.bottom < r.top &&
          e.elementAtHeight((t.bottom + r.top) / 2).type == L.Text &&
          (t.bottom = r.top = (t.bottom + r.top) / 2),
      v(t).concat(i).concat(v(r))
    );
  }
  function _(e, n, r, i) {
    return new ws(t, e - c.left, n - c.top, Math.max(0, r - e), i - n);
  }
  function v({ top: e, bottom: t, horizontal: n }) {
    let r = [];
    for (let i = 0; i < n.length; i += 2) r.push(_(n[i], e, n[i + 1], t));
    return r;
  }
  function y(t, n, r) {
    let i = 1e9,
      o = -1e9,
      s = [];
    function c(t, n, c, l, u) {
      let p = e.coordsAtPos(t, t == r.to ? -2 : 2),
        m = e.coordsAtPos(c, c == r.from ? 2 : -2);
      p &&
        m &&
        ((i = Math.min(p.top, m.top, i)),
        (o = Math.max(p.bottom, m.bottom, o)),
        u == z.LTR
          ? s.push(a && n ? d : p.left, a && l ? f : m.right)
          : s.push(!a && l ? d : m.left, !a && n ? f : p.right));
    }
    let l = t ?? r.from,
      u = n ?? r.to;
    for (let r of e.visibleRanges)
      if (r.to > l && r.from < u)
        for (let i = Math.max(r.from, l), a = Math.min(r.to, u); ; ) {
          let r = e.state.doc.lineAt(i);
          for (let o of e.bidiSpans(r)) {
            let e = o.from + r.from,
              s = o.to + r.from;
            if (e >= a) break;
            s > i &&
              c(
                Math.max(e, i),
                t == null && e <= l,
                Math.min(s, a),
                n == null && s >= u,
                o.dir,
              );
          }
          if (((i = r.to + 1), i >= a)) break;
        }
    return (
      s.length == 0 && c(l, t == null, u, n == null, e.textDirection),
      { top: i, bottom: o, horizontal: s }
    );
  }
  function ee(e, t) {
    let n = s.top + (t ? e.top : e.bottom);
    return { top: n, bottom: n, horizontal: [] };
  }
}
function Si(e, t) {
  return e.constructor == t.constructor && e.eq(t);
}
function Ci(e) {
  return [U.define((t) => new Ts(t, e)), Es.of(e)];
}
function wi(e = {}) {
  return [Ds.of(e), Os, ks, As, Aa.of(!0)];
}
function Ti(e) {
  return e.startState.facet(Ds) != e.state.facet(Ds);
}
function Ei(e, t) {
  t.style.animationDuration = e.facet(Ds).cursorBlinkRate + `ms`;
}
function Di(e, t, n, r, i) {
  t.lastIndex = 0;
  for (let a = e.iterRange(n, r), o = n, s; !a.next().done; o += a.value.length)
    if (!a.lineBreak) for (; (s = t.exec(a.value)); ) i(o + s.index, s);
}
function Oi(e, t) {
  let n = e.visibleRanges;
  if (n.length == 1 && n[0].from == e.viewport.from && n[0].to == e.viewport.to)
    return n;
  let r = [];
  for (let { from: i, to: a } of n)
    ((i = Math.max(e.state.doc.lineAt(i).from, i - t)),
      (a = Math.min(e.state.doc.lineAt(a).to, a + t)),
      r.length && r[r.length - 1].to >= i
        ? (r[r.length - 1].to = a)
        : r.push({ from: i, to: a }));
  return r;
}
function ki() {
  if (Fs == null && typeof document < `u` && document.body) {
    let e = document.body.style;
    Fs = (e.tabSize ?? e.MozTabSize) != null;
  }
  return Fs || !1;
}
function Ai(e = {}) {
  return [Is.of(e), ji()];
}
function ji() {
  return (Ls ||= U.fromClass(
    class {
      constructor(e) {
        ((this.view = e),
          (this.decorations = R.none),
          (this.decorationCache = Object.create(null)),
          (this.decorator = this.makeDecorator(e.state.facet(Is))),
          (this.decorations = this.decorator.createDeco(e)));
      }
      makeDecorator(e) {
        return new js({
          regexp: e.specialChars,
          decoration: (t, n, r) => {
            let { doc: i } = n.state,
              a = _e(t[0], 0);
            if (a == 9) {
              let e = i.lineAt(r),
                t = n.state.tabSize,
                a = $e(e.text, t, r - e.from);
              return R.replace({
                widget: new Bs(
                  ((t - (a % t)) * this.view.defaultCharacterWidth) /
                    this.view.scaleX,
                ),
              });
            }
            return (
              this.decorationCache[a] ||
              (this.decorationCache[a] = R.replace({ widget: new zs(e, a) }))
            );
          },
          boundary: e.replaceTabs ? void 0 : /[^]/,
        });
      }
      update(e) {
        let t = e.state.facet(Is);
        e.startState.facet(Is) == t
          ? (this.decorations = this.decorator.updateDeco(e, this.decorations))
          : ((this.decorator = this.makeDecorator(t)),
            (this.decorations = this.decorator.createDeco(e.view)));
      }
    },
    { decorations: (e) => e.decorations },
  ));
}
function Mi(e) {
  return e >= 32 ? Rs : e == 10 ? `␤` : String.fromCharCode(9216 + e);
}
function Ni(e) {
  let t = U.fromClass(
    class {
      constructor(t) {
        ((this.view = t),
          (this.placeholder = e
            ? R.set([R.widget({ widget: new Vs(e), side: 1 }).range(0)])
            : R.none));
      }
      get decorations() {
        return this.view.state.doc.length ? R.none : this.placeholder;
      }
    },
    { decorations: (e) => e.decorations },
  );
  return typeof e == `string`
    ? [t, Q.contentAttributes.of({ "aria-placeholder": e })]
    : t;
}
function Pi(e) {
  let t = e.dom.ownerDocument.documentElement;
  return { top: 0, left: 0, bottom: t.clientHeight, right: t.clientWidth };
}
function Fi(e, t) {
  let n = parseInt(e.style.left, 10);
  (isNaN(n) || Math.abs(t - n) > 1) && (e.style.left = t + `px`);
}
function Ii(e, t) {
  let n = e.plugin(Ks);
  if (!n) return null;
  let r = n.manager.tooltips.indexOf(t);
  return r < 0 ? null : n.manager.tooltipViews[r];
}
function Li(e, t) {
  let n = e.plugin(Zs),
    r = n ? n.specs.indexOf(t) : -1;
  return r > -1 ? n.panels[r] : null;
}
function Ri(e) {
  let t = e.nextSibling;
  return (e.remove(), t);
}
function zi(e, t) {
  let n,
    r = new Promise((e) => (n = e)),
    i = (e) => Bi(e, t, n);
  e.state.field(ec, !1)
    ? e.dispatch({ effects: tc.of(i) })
    : e.dispatch({ effects: O.appendConfig.of(ec.init(() => [i])) });
  let a = nc.of(i);
  return {
    close: a,
    result: r.then(
      (t) => (
        (e.win.queueMicrotask || ((t) => e.win.setTimeout(t, 10)))(() => {
          e.state.field(ec).indexOf(i) > -1 && e.dispatch({ effects: a });
        }),
        t
      ),
    ),
  };
}
function Bi(e, t, n) {
  let r = t.content ? t.content(e, () => o(null)) : null;
  if (!r) {
    if (((r = Yt(`form`)), t.input)) {
      let e = Yt(`input`, t.input);
      (/^(text|password|number|email|tel|url)$/.test(e.type) &&
        e.classList.add(`cm-textfield`),
        (e.name ||= `input`),
        r.appendChild(Yt(`label`, (t.label || ``) + `: `, e)));
    } else r.appendChild(document.createTextNode(t.label || ``));
    (r.appendChild(document.createTextNode(` `)),
      r.appendChild(
        Yt(
          `button`,
          { class: `cm-button`, type: `submit` },
          t.submitLabel || `OK`,
        ),
      ));
  }
  let i = r.nodeName == `FORM` ? [r] : r.querySelectorAll(`form`);
  for (let e = 0; e < i.length; e++) {
    let t = i[e];
    (t.addEventListener(`keydown`, (e) => {
      e.keyCode == 27
        ? (e.preventDefault(), o(null))
        : e.keyCode == 13 && (e.preventDefault(), o(t));
    }),
      t.addEventListener(`submit`, (e) => {
        (e.preventDefault(), o(t));
      }));
  }
  let a = Yt(
    `div`,
    r,
    Yt(
      `button`,
      {
        onclick: () => o(null),
        "aria-label": e.state.phrase(`close`),
        class: `cm-dialog-close`,
        type: `button`,
      },
      [`×`],
    ),
  );
  (t.class && (a.className = t.class), a.classList.add(`cm-dialog`));
  function o(t) {
    (a.contains(a.ownerDocument.activeElement) && e.focus(), n(t));
  }
  return {
    dom: a,
    top: t.top,
    mount: () => {
      if (t.focus) {
        let e;
        ((e =
          typeof t.focus == `string`
            ? r.querySelector(t.focus)
            : r.querySelector(`input`) || r.querySelector(`button`)),
          e && `select` in e ? e.select() : e && `focus` in e && e.focus());
      }
    },
  };
}
function Vi(e) {
  let t = [cc];
  return (e && e.fixed === !1 && t.push(sc.of(!0)), t);
}
function Hi(e) {
  return Array.isArray(e) ? e : [e];
}
function Ui(e, t, n) {
  for (; e.value && e.from <= n; ) (e.from == n && t.push(e.value), e.next());
}
function Wi(e, t) {
  if (e.length != t.length) return !1;
  for (let n = 0; n < e.length; n++) if (!e[n].compare(t[n])) return !1;
  return !0;
}
function Gi(e, t) {
  return e.state.facet(mc).formatNumber(t, e.state);
}
function Ki(e = {}) {
  return [mc.of(e), Vi(), gc];
}
function qi(e) {
  let t = 9;
  for (; t < e; ) t = t * 10 + 9;
  return t;
}
var P,
  Ji,
  Yi,
  Xi,
  Zi,
  Qi,
  $i,
  ea,
  ta,
  na,
  ra,
  F,
  ia,
  I,
  L,
  R,
  aa,
  oa,
  sa,
  ca,
  la,
  ua,
  da,
  fa,
  z,
  pa,
  ma,
  ha,
  ga,
  _a,
  B,
  va,
  V,
  H,
  ya,
  ba,
  xa,
  Sa,
  Ca,
  wa,
  Ta,
  Ea,
  Da,
  Oa,
  ka,
  Aa,
  ja,
  Ma,
  Na,
  Pa,
  Fa,
  Ia,
  La,
  U,
  Ra,
  za,
  Ba,
  Va,
  Ha,
  Ua,
  Wa,
  Ga,
  Ka,
  qa,
  Ja,
  Ya,
  Xa,
  W,
  Za,
  Qa,
  $a,
  eo,
  G,
  to,
  no,
  ro,
  io,
  ao,
  oo,
  so,
  co,
  lo,
  uo,
  fo,
  po,
  mo,
  ho,
  go,
  _o,
  vo,
  K,
  yo,
  bo,
  xo,
  So,
  Co,
  wo,
  To,
  Eo,
  Do,
  Oo,
  ko,
  q,
  J,
  Ao,
  jo,
  Mo,
  No,
  Po,
  Fo,
  Io,
  Lo,
  Ro,
  zo,
  Bo,
  Vo,
  Ho,
  Y,
  Uo,
  X,
  Wo,
  Go,
  Z,
  Ko,
  qo,
  Jo,
  Yo,
  Xo,
  Zo,
  Qo,
  $o,
  es,
  ts,
  ns,
  rs,
  is,
  as,
  os,
  ss,
  cs,
  ls,
  us,
  ds,
  fs,
  ps,
  Q,
  ms,
  hs,
  gs,
  _s,
  vs,
  ys,
  bs,
  xs,
  Ss,
  Cs,
  ws,
  Ts,
  Es,
  Ds,
  Os,
  ks,
  As,
  js,
  Ms,
  Ns,
  Ps,
  Fs,
  Is,
  Ls,
  Rs,
  zs,
  Bs,
  Vs,
  Hs,
  Us,
  Ws,
  Gs,
  Ks,
  qs,
  Js,
  Ys,
  Xs,
  Zs,
  Qs,
  $s,
  ec,
  tc,
  nc,
  rc,
  ic,
  ac,
  oc,
  sc,
  cc,
  lc,
  uc,
  dc,
  fc,
  pc,
  mc,
  hc,
  gc;
function _c() {
  return (_c = e(() => {
    (Bt(),
      Jt(),
      n(),
      Zt(),
      (P =
        typeof navigator < `u`
          ? navigator
          : { userAgent: ``, vendor: ``, platform: `` }),
      (Ji =
        typeof document < `u` ? document : { documentElement: { style: {} } }),
      (Yi = /Edge\/(\d+)/.exec(P.userAgent)),
      (Xi = /MSIE \d/.test(P.userAgent)),
      (Zi = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(P.userAgent)),
      (Qi = !!(Xi || Zi || Yi)),
      ($i = !Qi && /gecko\/(\d+)/i.test(P.userAgent)),
      (ea = !Qi && /Chrome\/(\d+)/.exec(P.userAgent)),
      (ta = `webkitFontSmoothing` in Ji.documentElement.style),
      (na = !Qi && /Apple Computer/.test(P.vendor)),
      (ra = na && (/Mobile\/\w+/.test(P.userAgent) || P.maxTouchPoints > 2)),
      (F = {
        mac: ra || /Mac/.test(P.platform),
        windows: /Win/.test(P.platform),
        linux: /Linux|X11/.test(P.platform),
        ie: Qi,
        ie_version: Xi ? Ji.documentMode || 6 : Zi ? +Zi[1] : Yi ? +Yi[1] : 0,
        gecko: $i,
        gecko_version: $i
          ? +(/Firefox\/(\d+)/.exec(P.userAgent) || [0, 0])[1]
          : 0,
        chrome: !!ea,
        chrome_version: ea ? +ea[1] : 0,
        ios: ra,
        android: /Android\b/.test(P.userAgent),
        webkit: ta,
        webkit_version: ta
          ? +(/\bAppleWebKit\/(\d+)/.exec(P.userAgent) || [0, 0])[1]
          : 0,
        safari: na,
        safari_version: na
          ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(P.userAgent) || [0, 0])[1]
          : 0,
        tabSize:
          Ji.documentElement.style.tabSize == null
            ? `-moz-tab-size`
            : `tab-size`,
      }),
      (ia = Object.create(null)),
      (I = class {
        eq(e) {
          return !1;
        }
        updateDOM(e, t, n) {
          return !1;
        }
        compare(e) {
          return this == e || (this.constructor == e.constructor && this.eq(e));
        }
        get estimatedHeight() {
          return -1;
        }
        get lineBreaks() {
          return 0;
        }
        ignoreEvent(e) {
          return !0;
        }
        coordsAt(e, t, n) {
          return null;
        }
        get isHidden() {
          return !1;
        }
        get editable() {
          return !1;
        }
        destroy(e) {}
      }),
      (L = (function (e) {
        return (
          (e[(e.Text = 0)] = `Text`),
          (e[(e.WidgetBefore = 1)] = `WidgetBefore`),
          (e[(e.WidgetAfter = 2)] = `WidgetAfter`),
          (e[(e.WidgetRange = 3)] = `WidgetRange`),
          e
        );
      })((L ||= {}))),
      (R = class extends Nt {
        constructor(e, t, n, r) {
          (super(),
            (this.startSide = e),
            (this.endSide = t),
            (this.widget = n),
            (this.spec = r));
        }
        get heightRelevant() {
          return !1;
        }
        static mark(e) {
          return new aa(e);
        }
        static widget(e) {
          let t = Math.max(-1e4, Math.min(1e4, e.side || 0)),
            n = !!e.block;
          return (
            (t +=
              n && !e.inlineOrder ? (t > 0 ? 3e8 : -4e8) : t > 0 ? 1e8 : -1e8),
            new sa(e, t, t, n, e.widget || null, !1)
          );
        }
        static replace(e) {
          let t = !!e.block,
            n,
            r;
          if (e.isBlockGap) ((n = -5e8), (r = 4e8));
          else {
            let { start: i, end: a } = rn(e, t);
            ((n = (i ? (t ? -3e8 : -1) : 5e8) - 1),
              (r = (a ? (t ? 2e8 : 1) : -6e8) + 1));
          }
          return new sa(e, n, r, t, e.widget || null, !0);
        }
        static line(e) {
          return new oa(e);
        }
        static set(e, t = !1) {
          return M.of(e, t);
        }
        hasHeight() {
          return this.widget ? this.widget.estimatedHeight > -1 : !1;
        }
      }),
      (R.none = M.empty),
      (aa = class e extends R {
        constructor(e) {
          let { start: t, end: n } = rn(e);
          (super(t ? -1 : 5e8, n ? 1 : -6e8, null, e),
            (this.tagName = e.tagName || `span`),
            (this.attrs =
              e.class && e.attributes
                ? Qt(e.attributes, { class: e.class })
                : e.class
                  ? { class: e.class }
                  : e.attributes || ia));
        }
        eq(t) {
          return (
            this == t ||
            (t instanceof e &&
              this.tagName == t.tagName &&
              $t(this.attrs, t.attrs))
          );
        }
        range(e, t = e) {
          if (e >= t) throw RangeError(`Mark decorations may not be empty`);
          return super.range(e, t);
        }
      }),
      (aa.prototype.point = !1),
      (oa = class e extends R {
        constructor(e) {
          super(-2e8, -2e8, null, e);
        }
        eq(t) {
          return (
            t instanceof e &&
            this.spec.class == t.spec.class &&
            $t(this.spec.attributes, t.spec.attributes)
          );
        }
        range(e, t = e) {
          if (t != e)
            throw RangeError(`Line decoration ranges must be zero-length`);
          return super.range(e, t);
        }
      }),
      (oa.prototype.mapMode = w.TrackBefore),
      (oa.prototype.point = !0),
      (sa = class e extends R {
        constructor(e, t, n, r, i, a) {
          (super(t, n, i, e),
            (this.block = r),
            (this.isReplace = a),
            (this.mapMode = r
              ? t <= 0
                ? w.TrackBefore
                : w.TrackAfter
              : w.TrackDel));
        }
        get type() {
          return this.startSide == this.endSide
            ? this.startSide <= 0
              ? L.WidgetBefore
              : L.WidgetAfter
            : L.WidgetRange;
        }
        get heightRelevant() {
          return (
            this.block ||
            (!!this.widget &&
              (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0))
          );
        }
        eq(t) {
          return (
            t instanceof e &&
            an(this.widget, t.widget) &&
            this.block == t.block &&
            this.startSide == t.startSide &&
            this.endSide == t.endSide
          );
        }
        range(e, t = e) {
          if (
            this.isReplace &&
            (e > t || (e == t && this.startSide > 0 && this.endSide <= 0))
          )
            throw RangeError(`Invalid range for replacement decoration`);
          if (!this.isReplace && t != e)
            throw RangeError(
              `Widget decorations can only have zero-length ranges`,
            );
          return super.range(e, t);
        }
      }),
      (sa.prototype.point = !0),
      (ca = class e extends Nt {
        constructor(e, t, n) {
          (super(), (this.tagName = e), (this.attributes = t), (this.rank = n));
        }
        eq(t) {
          return (
            t == this ||
            (t instanceof e &&
              this.tagName == t.tagName &&
              $t(this.attributes, t.attributes))
          );
        }
        static create(t) {
          return new e(
            t.tagName,
            t.attributes || ia,
            t.rank == null ? 50 : Math.max(0, Math.min(t.rank, 100)),
          );
        }
        static set(e, t = !1) {
          return M.of(e, t);
        }
      }),
      (ca.prototype.startSide = ca.prototype.endSide = -1),
      (la = class {
        constructor() {
          ((this.anchorNode = null),
            (this.anchorOffset = 0),
            (this.focusNode = null),
            (this.focusOffset = 0));
        }
        eq(e) {
          return (
            this.anchorNode == e.anchorNode &&
            this.anchorOffset == e.anchorOffset &&
            this.focusNode == e.focusNode &&
            this.focusOffset == e.focusOffset
          );
        }
        setRange(e) {
          let { anchorNode: t, focusNode: n } = e;
          this.set(
            t,
            Math.min(e.anchorOffset, t ? hn(t) : 0),
            n,
            Math.min(e.focusOffset, n ? hn(n) : 0),
          );
        }
        set(e, t, n, r) {
          ((this.anchorNode = e),
            (this.anchorOffset = t),
            (this.focusNode = n),
            (this.focusOffset = r));
        }
      }),
      (ua = null),
      F.safari && F.safari_version >= 26 && (ua = !1),
      (fa = class e {
        constructor(e, t, n = !0) {
          ((this.node = e), (this.offset = t), (this.precise = n));
        }
        static before(t, n) {
          return new e(t.parentNode, fn(t), n);
        }
        static after(t, n) {
          return new e(t.parentNode, fn(t) + 1, n);
        }
      }),
      (z = (function (e) {
        return ((e[(e.LTR = 0)] = `LTR`), (e[(e.RTL = 1)] = `RTL`), e);
      })((z ||= {}))),
      (pa = z.LTR),
      (ma = z.RTL),
      (ha = kn(
        `88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008`,
      )),
      (ga = kn(
        `4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333`,
      )),
      (_a = Object.create(null)),
      (B = []));
    for (let e of [`()`, `[]`, `{}`]) {
      let t = e.charCodeAt(0),
        n = e.charCodeAt(1);
      ((_a[t] = n), (_a[n] = -t));
    }
    ((va = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/),
      (V = class {
        get dir() {
          return this.level % 2 ? ma : pa;
        }
        constructor(e, t, n) {
          ((this.from = e), (this.to = t), (this.level = n));
        }
        side(e, t) {
          return (this.dir == t) == e ? this.to : this.from;
        }
        forward(e, t) {
          return e == (this.dir == t);
        }
        static find(e, t, n, r) {
          let i = -1;
          for (let a = 0; a < e.length; a++) {
            let o = e[a];
            if (o.from <= t && o.to >= t) {
              if (o.level == n) return a;
              (i < 0 ||
                (r == 0
                  ? e[i].level > o.level
                  : r < 0
                    ? o.from < t
                    : o.to > t)) &&
                (i = a);
            }
          }
          if (i < 0) throw RangeError(`Index out of range`);
          return i;
        }
      }),
      (H = []),
      (ya = ``),
      (ba = D.define()),
      (xa = D.define()),
      (Sa = D.define()),
      (Ca = D.define()),
      (wa = D.define()),
      (Ta = D.define()),
      (Ea = D.define()),
      (Da = D.define()),
      (Oa = D.define()),
      (ka = D.define({ combine: (e) => e.some((e) => e) })),
      (Aa = D.define({ combine: (e) => e.some((e) => e) })),
      (ja = D.define()),
      (Ma = class e {
        constructor(e, t, n, r, i, a = !1) {
          ((this.range = e),
            (this.y = t),
            (this.x = n),
            (this.yMargin = r),
            (this.xMargin = i),
            (this.isSnapshot = a));
        }
        map(t) {
          return t.empty
            ? this
            : new e(
                this.range.map(t),
                this.y,
                this.x,
                this.yMargin,
                this.xMargin,
                this.isSnapshot,
              );
        }
        clip(t) {
          return this.range.to <= t.doc.length
            ? this
            : new e(
                E.cursor(t.doc.length),
                this.y,
                this.x,
                this.yMargin,
                this.xMargin,
                this.isSnapshot,
              );
        }
      }),
      (Na = O.define({ map: (e, t) => e.map(t) })),
      (Pa = O.define()),
      (Fa = D.define({ combine: (e) => !e.length || e[0] })),
      (Ia = 0),
      (La = D.define({
        combine(e) {
          return e.filter((t, n) => {
            for (let r = 0; r < n; r++) if (e[r].plugin == t.plugin) return !1;
            return !0;
          });
        },
      })),
      (U = class e {
        constructor(e, t, n, r, i) {
          ((this.id = e),
            (this.create = t),
            (this.domEventHandlers = n),
            (this.domEventObservers = r),
            (this.baseExtensions = i(this)),
            (this.extension = this.baseExtensions.concat(
              La.of({ plugin: this, arg: void 0 }),
            )));
        }
        of(e) {
          return this.baseExtensions.concat(La.of({ plugin: this, arg: e }));
        }
        static define(t, n) {
          let {
            eventHandlers: r,
            eventObservers: i,
            provide: a,
            decorations: o,
          } = n || {};
          return new e(Ia++, t, r, i, (e) => {
            let t = [];
            return (
              o &&
                t.push(
                  Va.of((t) => {
                    let n = t.plugin(e);
                    return n ? o(n) : R.none;
                  }),
                ),
              a && t.push(a(e)),
              t
            );
          });
        }
        static fromClass(t, n) {
          return e.define((e, n) => new t(e, n), n);
        }
      }),
      (Ra = class {
        constructor(e) {
          ((this.spec = e), (this.mustUpdate = null), (this.value = null));
        }
        get plugin() {
          return this.spec && this.spec.plugin;
        }
        update(e) {
          if (!this.value) {
            if (this.spec)
              try {
                this.value = this.spec.plugin.create(e, this.spec.arg);
              } catch (t) {
                (N(e.state, t, `CodeMirror plugin crashed`), this.deactivate());
              }
          } else if (this.mustUpdate) {
            let e = this.mustUpdate;
            if (((this.mustUpdate = null), this.value.update))
              try {
                this.value.update(e);
              } catch (t) {
                if (
                  (N(e.state, t, `CodeMirror plugin crashed`),
                  this.value.destroy)
                )
                  try {
                    this.value.destroy();
                  } catch {}
                this.deactivate();
              }
          }
          return this;
        }
        destroy(e) {
          if (this.value?.destroy)
            try {
              this.value.destroy();
            } catch (t) {
              N(e.state, t, `CodeMirror plugin crashed`);
            }
        }
        deactivate() {
          this.spec = this.value = null;
        }
      }),
      (za = D.define()),
      (Ba = D.define()),
      (Va = D.define()),
      (Ha = D.define()),
      (Ua = D.define()),
      (Wa = D.define()),
      (Ga = D.define()),
      (Ka = D.define()),
      (qa = D.define()),
      (Ja = class e {
        constructor(e, t, n, r) {
          ((this.fromA = e), (this.toA = t), (this.fromB = n), (this.toB = r));
        }
        join(t) {
          return new e(
            Math.min(this.fromA, t.fromA),
            Math.max(this.toA, t.toA),
            Math.min(this.fromB, t.fromB),
            Math.max(this.toB, t.toB),
          );
        }
        addToSet(e) {
          let t = e.length,
            n = this;
          for (; t > 0; t--) {
            let r = e[t - 1];
            if (!(r.fromA > n.toA)) {
              if (r.toA < n.fromA) break;
              ((n = n.join(r)), e.splice(t - 1, 1));
            }
          }
          return (e.splice(t, 0, n), e);
        }
        static extendWithRanges(t, n) {
          if (n.length == 0) return t;
          let r = [];
          for (let i = 0, a = 0, o = 0; ; ) {
            let s = i < t.length ? t[i].fromB : 1e9,
              c = a < n.length ? n[a] : 1e9,
              l = Math.min(s, c);
            if (l == 1e9) break;
            let u = l + o,
              d = l,
              f = u;
            for (;;)
              if (a < n.length && n[a] <= d) {
                let e = n[a + 1];
                ((a += 2), (d = Math.max(d, e)));
                for (let e = i; e < t.length && t[e].fromB <= d; e++)
                  o = t[e].toA - t[e].toB;
                f = Math.max(f, e + o);
              } else if (i < t.length && t[i].fromB <= d) {
                let e = t[i++];
                ((d = Math.max(d, e.toB)),
                  (f = Math.max(f, e.toA)),
                  (o = e.toA - e.toB));
              } else break;
            r.push(new e(u, f, l, d));
          }
          return r;
        }
      }),
      (Ya = class e {
        constructor(e, t, n) {
          ((this.view = e),
            (this.state = t),
            (this.transactions = n),
            (this.flags = 0),
            (this.startState = e.state),
            (this.changes = T.empty(this.startState.doc.length)));
          for (let e of n) this.changes = this.changes.compose(e.changes);
          let r = [];
          (this.changes.iterChangedRanges((e, t, n, i) =>
            r.push(new Ja(e, t, n, i)),
          ),
            (this.changedRanges = r));
        }
        static create(t, n, r) {
          return new e(t, n, r);
        }
        get viewportChanged() {
          return (this.flags & 4) > 0;
        }
        get viewportMoved() {
          return (this.flags & 8) > 0;
        }
        get heightChanged() {
          return (this.flags & 2) > 0;
        }
        get geometryChanged() {
          return this.docChanged || (this.flags & 18) > 0;
        }
        get focusChanged() {
          return (this.flags & 1) > 0;
        }
        get docChanged() {
          return !this.changes.empty;
        }
        get selectionSet() {
          return this.transactions.some((e) => e.selection);
        }
        get empty() {
          return this.flags == 0 && this.transactions.length == 0;
        }
      }),
      (Xa = []),
      (W = class {
        constructor(e, t, n = 0) {
          ((this.dom = e),
            (this.length = t),
            (this.flags = n),
            (this.parent = null),
            (e.cmTile = this));
        }
        get breakAfter() {
          return this.flags & 1;
        }
        get children() {
          return Xa;
        }
        isWidget() {
          return !1;
        }
        get isHidden() {
          return !1;
        }
        isComposite() {
          return !1;
        }
        isLine() {
          return !1;
        }
        isText() {
          return !1;
        }
        isBlock() {
          return !1;
        }
        get domAttrs() {
          return null;
        }
        sync(e) {
          if (((this.flags |= 2), this.flags & 4)) {
            this.flags &= -5;
            let e = this.domAttrs;
            e && en(this.dom, e);
          }
        }
        toString() {
          return (
            this.constructor.name +
            (this.children.length ? `(${this.children})` : ``) +
            (this.breakAfter ? `#` : ``)
          );
        }
        destroy() {
          this.parent = null;
        }
        setDOM(e) {
          ((this.dom = e), (e.cmTile = this));
        }
        get posAtStart() {
          return this.parent ? this.parent.posBefore(this) : 0;
        }
        get posAtEnd() {
          return this.posAtStart + this.length;
        }
        posBefore(e, t = this.posAtStart) {
          let n = t;
          for (let t of this.children) {
            if (t == e) return n;
            n += t.length + t.breakAfter;
          }
          throw RangeError(`Invalid child in posBefore`);
        }
        posAfter(e) {
          return this.posBefore(e) + e.length;
        }
        covers(e) {
          return !0;
        }
        coordsIn(e, t, n) {
          return null;
        }
        domPosFor(e, t) {
          let n = fn(this.dom),
            r = this.length ? e > 0 : t > 0;
          return new fa(this.parent.dom, n + +!!r, e == 0 || e == this.length);
        }
        markDirty(e) {
          ((this.flags &= -3),
            e && (this.flags |= 4),
            this.parent && this.parent.flags & 2 && this.parent.markDirty(!1));
        }
        get overrideDOMText() {
          return null;
        }
        get root() {
          for (let e = this; e; e = e.parent) if (e instanceof Qa) return e;
          return null;
        }
        static get(e) {
          return e.cmTile;
        }
      }),
      (Za = class extends W {
        constructor(e) {
          (super(e, 0), (this._children = []));
        }
        isComposite() {
          return !0;
        }
        get children() {
          return this._children;
        }
        get lastChild() {
          return this.children.length
            ? this.children[this.children.length - 1]
            : null;
        }
        append(e) {
          (this.children.push(e), (e.parent = this));
        }
        sync(e) {
          if (this.flags & 2) return;
          super.sync(e);
          let t = this.dom,
            n = null,
            r,
            i = e?.node == t ? e : null,
            a = 0;
          for (let o of this.children) {
            if (
              (o.sync(e),
              (a += o.length + o.breakAfter),
              (r = n ? n.nextSibling : t.firstChild),
              i && r != o.dom && (i.written = !0),
              o.dom.parentNode == t)
            )
              for (; r && r != o.dom; ) r = Un(r);
            else t.insertBefore(o.dom, r);
            n = o.dom;
          }
          for (
            r = n ? n.nextSibling : t.firstChild, i && r && (i.written = !0);
            r;

          )
            r = Un(r);
          this.length = a;
        }
      }),
      (Qa = class extends Za {
        constructor(e, t) {
          (super(t), (this.view = e));
        }
        owns(e) {
          for (; e; e = e.parent) if (e == this) return !0;
          return !1;
        }
        isBlock() {
          return !0;
        }
        nearest(e) {
          for (;;) {
            if (!e) return null;
            let t = W.get(e);
            if (t && this.owns(t)) return t;
            e = e.parentNode;
          }
        }
        blockTiles(e) {
          for (let t = [], n = this, r = 0, i = 0; ; )
            if (r == n.children.length) {
              if (!t.length) return;
              ((n = n.parent), n.breakAfter && i++, (r = t.pop()));
            } else {
              let a = n.children[r++];
              if (a instanceof $a) (t.push(r), (n = a), (r = 0));
              else {
                let t = i + a.length,
                  n = e(a, i);
                if (n !== void 0) return n;
                i = t + a.breakAfter;
              }
            }
        }
        resolveBlock(e, t) {
          let n,
            r = -1,
            i,
            a = -1;
          if (
            (this.blockTiles((o, s) => {
              let c = s + o.length;
              if (e >= s && e <= c) {
                if (o.isWidget() && t >= -1 && t <= 1) {
                  if (o.flags & 32) return !0;
                  o.flags & 16 && (n = void 0);
                }
                ((s < e || (e == c && (t < -1 ? o.length : o.covers(1)))) &&
                  (!n || (!o.isWidget() && n.isWidget())) &&
                  ((n = o), (r = e - s)),
                  (c > e || (e == s && (t > 1 ? o.length : o.covers(-1)))) &&
                    (!i || (!o.isWidget() && i.isWidget())) &&
                    ((i = o), (a = e - s)));
              }
            }),
            !n && !i)
          )
            throw Error(`No tile at position ` + e);
          return (n && t < 0) || !i
            ? { tile: n, offset: r }
            : { tile: i, offset: a };
        }
      }),
      ($a = class e extends Za {
        constructor(e, t) {
          (super(e), (this.wrapper = t));
        }
        isBlock() {
          return !0;
        }
        covers(e) {
          return this.children.length
            ? e < 0
              ? this.children[0].covers(-1)
              : this.lastChild.covers(1)
            : !1;
        }
        get domAttrs() {
          return this.wrapper.attributes;
        }
        static of(t, n) {
          let r = new e(n || document.createElement(t.tagName), t);
          return (n || (r.flags |= 4), r);
        }
      }),
      (eo = class e extends Za {
        constructor(e, t) {
          (super(e), (this.attrs = t));
        }
        isLine() {
          return !0;
        }
        static start(t, n, r) {
          let i = new e(n || document.createElement(`div`), t);
          return ((!n || !r) && (i.flags |= 4), i);
        }
        get domAttrs() {
          return this.attrs;
        }
        resolveInline(e, t, n) {
          let r = null,
            i = -1,
            a = null,
            o = -1;
          function s(e, c) {
            for (let l = 0, u = 0; l < e.children.length && u <= c; l++) {
              let d = e.children[l],
                f = u + d.length;
              (f >= c &&
                (d.isComposite()
                  ? s(d, c - u)
                  : (!a ||
                        (a.isHidden &&
                          ((t > 0 && !(a.flags & 32)) || (n && Gn(a, d))))) &&
                      (f > c || d.flags & 32)
                    ? ((a = d), (o = c - u))
                    : (u < c || (d.flags & 16 && !d.isHidden)) &&
                      ((r = d), (i = c - u))),
                (u = f));
            }
          }
          s(this, e);
          let c = (t < 0 ? r : a) || r || a;
          return c ? { tile: c, offset: c == r ? i : o } : null;
        }
        coordsIn(e, t, n) {
          let r = this.resolveInline(e, t, !0);
          return r ? r.tile.coordsIn(Math.max(0, r.offset), t, n) : Wn(this);
        }
        domIn(e, t) {
          let n = this.resolveInline(e, t);
          if (n) {
            let { tile: e, offset: r } = n;
            if (this.dom.contains(e.dom))
              return e.isText()
                ? new fa(e.dom, Math.min(e.dom.nodeValue.length, r))
                : e.domPosFor(r, e.flags & 16 ? 1 : e.flags & 32 ? -1 : t);
            let i = n.tile.parent,
              a = !1;
            for (let e of i.children) {
              if (a) return new fa(e.dom, 0);
              e == n.tile && (a = !0);
            }
          }
          return new fa(this.dom, 0);
        }
      }),
      (G = class e extends Za {
        constructor(e, t) {
          (super(e), (this.mark = t));
        }
        get domAttrs() {
          return this.mark.attrs;
        }
        static of(t, n) {
          let r = new e(n || document.createElement(t.tagName), t);
          return (n || (r.flags |= 4), r);
        }
      }),
      (to = class e extends W {
        constructor(e, t) {
          (super(e, t.length), (this.text = t));
        }
        sync(e) {
          this.flags & 2 ||
            (super.sync(e),
            this.dom.nodeValue != this.text &&
              (e && e.node == this.dom && (e.written = !0),
              (this.dom.nodeValue = this.text)));
        }
        isText() {
          return !0;
        }
        toString() {
          return JSON.stringify(this.text);
        }
        coordsIn(e, t, n) {
          let r = this.dom.nodeValue.length;
          e > r && (e = r);
          let i = e,
            a = e,
            o = 0;
          (e == 0 && t < 0) || (e == r && t >= 0)
            ? F.chrome ||
              F.gecko ||
              (e ? (i--, (o = 1)) : a < r && (a++, (o = -1)))
            : t < 0
              ? i--
              : a < r && a++;
          let s = Sn(this.dom, i, a).getClientRects();
          if (!s.length) return null;
          let c = s[(o ? o < 0 : t >= 0) ? 0 : s.length - 1];
          return (
            F.safari &&
              !o &&
              c.width == 0 &&
              (c = Array.prototype.find.call(s, (e) => e.width) || c),
            n == null ? c : gn(c, (o ? o > 0 : t < 0) == n)
          );
        }
        static of(t, n) {
          let r = new e(n || document.createTextNode(t), t);
          return (n || (r.flags |= 2), r);
        }
      }),
      (no = class e extends W {
        constructor(e, t, n, r) {
          (super(e, t, r), (this.widget = n));
        }
        isWidget() {
          return !0;
        }
        get isHidden() {
          return this.widget.isHidden;
        }
        covers(e) {
          return this.flags & 48 ? !1 : (this.flags & (e < 0 ? 64 : 128)) > 0;
        }
        coordsIn(e, t) {
          return this.coordsInWidget(e, t, !1);
        }
        coordsInWidget(e, t, n) {
          let r = this.widget.coordsAt(this.dom, e, t);
          if (r) return r;
          if (n)
            return gn(
              this.dom.getBoundingClientRect(),
              this.length ? e == 0 : t <= 0,
            );
          {
            let t = this.dom.getClientRects(),
              n = null;
            if (!t.length) return null;
            let r = this.flags & 16 ? !0 : this.flags & 32 ? !1 : e > 0;
            for (
              let i = r ? t.length - 1 : 0;
              (n = t[i]),
                !(e > 0 ? i == 0 : i == t.length - 1 || n.top < n.bottom);
              i += r ? -1 : 1
            );
            return gn(n, !r);
          }
        }
        get overrideDOMText() {
          if (!this.length) return S.empty;
          let { root: e } = this;
          if (!e) return S.empty;
          let t = this.posAtStart;
          return e.view.state.doc.slice(t, t + this.length);
        }
        destroy() {
          (super.destroy(), this.widget.destroy(this.dom));
        }
        static of(t, n, r, i, a) {
          return (
            a ||
              ((a = t.toDOM(n)), t.editable || (a.contentEditable = `false`)),
            new e(a, r, t, i)
          );
        }
      }),
      (ro = class extends W {
        constructor(e) {
          let t = document.createElement(`img`);
          ((t.className = `cm-widgetBuffer`),
            t.setAttribute(`aria-hidden`, `true`),
            super(t, 0, e));
        }
        get isHidden() {
          return !0;
        }
        get overrideDOMText() {
          return S.empty;
        }
        coordsIn(e, t, n) {
          let r = this.dom.getBoundingClientRect();
          return n == null ? r : gn(r, t > 0 == n);
        }
      }),
      (io = class {
        constructor(e) {
          ((this.index = 0),
            (this.beforeBreak = !1),
            (this.parents = []),
            (this.tile = e));
        }
        advance(e, t, n) {
          let { tile: r, index: i, beforeBreak: a, parents: o } = this;
          for (; e || t > 0; )
            if (!r.isComposite()) {
              if (i == r.length)
                ((a = !!r.breakAfter), ({ tile: r, index: i } = o.pop()), i++);
              else if (e) {
                let t = Math.min(e, r.length - i);
                (n && n.skip(r, i, i + t), (e -= t), (i += t));
              } else break;
            } else if (a) {
              if (!e) break;
              (n && n.break(), e--, (a = !1));
            } else if (i == r.children.length) {
              if (!e && !o.length) break;
              (n && n.leave(r),
                (a = !!r.breakAfter),
                ({ tile: r, index: i } = o.pop()),
                i++);
            } else {
              let s = r.children[i],
                c = s.breakAfter;
              (t > 0 ? s.length <= e : s.length < e) &&
              (!n || n.skip(s, 0, s.length) !== !1 || !s.isComposite)
                ? ((a = !!c), i++, (e -= s.length))
                : (o.push({ tile: r, index: i }),
                  (r = s),
                  (i = 0),
                  n && s.isComposite() && n.enter(s));
            }
          return (
            (this.tile = r),
            (this.index = i),
            (this.beforeBreak = a),
            this
          );
        }
        get root() {
          return this.parents.length ? this.parents[0].tile : this.tile;
        }
      }),
      (ao = class {
        constructor(e, t, n, r) {
          ((this.from = e), (this.to = t), (this.wrapper = n), (this.rank = r));
        }
      }),
      (oo = class {
        constructor(e, t, n) {
          ((this.cache = e),
            (this.root = t),
            (this.blockWrappers = n),
            (this.curLine = null),
            (this.lastBlock = null),
            (this.afterWidget = null),
            (this.pos = 0),
            (this.wrappers = []),
            (this.wrapperPos = 0));
        }
        addText(e, t, n, r) {
          this.flushBuffer();
          let i = this.ensureMarks(t, n),
            a = i.lastChild;
          if (a && a.isText() && !(a.flags & 8) && a.length + e.length < 512) {
            this.cache.reused.set(a, 2);
            let t = (i.children[i.children.length - 1] = new to(
              a.dom,
              a.text + e,
            ));
            t.parent = i;
          } else i.append(r || to.of(e, this.cache.find(to)?.dom));
          ((this.pos += e.length), (this.afterWidget = null));
        }
        addComposition(e, t) {
          let n = this.curLine;
          n.dom != t.line.dom &&
            (n.setDOM(
              this.cache.reused.has(t.line) ? Xn(t.line.dom) : t.line.dom,
            ),
            this.cache.reused.set(t.line, 2));
          let r = n;
          for (let e = t.marks.length - 1; e >= 0; e--) {
            let n = t.marks[e],
              i = r.lastChild;
            if (i instanceof G && i.mark.eq(n.mark))
              (i.dom != n.dom && i.setDOM(Xn(n.dom)), (r = i));
            else {
              if (this.cache.reused.get(n)) {
                let e = W.get(n.dom);
                e && e.setDOM(Xn(n.dom));
              }
              let e = G.of(n.mark, n.dom);
              (r.append(e), (r = e));
            }
            this.cache.reused.set(n, 2);
          }
          let i = W.get(e.text);
          i && this.cache.reused.set(i, 2);
          let a = new to(e.text, e.text.nodeValue);
          ((a.flags |= 8), (this.pos = e.range.toB), r.append(a));
        }
        addInlineWidget(e, t, n) {
          let r =
            this.afterWidget &&
            e.flags & 48 &&
            (this.afterWidget.flags & 48) == (e.flags & 48);
          r || this.flushBuffer();
          let i = this.ensureMarks(t, n);
          (!r && !(e.flags & 16) && i.append(this.getBuffer(1)),
            i.append(e),
            (this.pos += e.length),
            (this.afterWidget = e));
        }
        addMark(e, t, n) {
          (this.flushBuffer(),
            this.ensureMarks(t, n).append(e),
            (this.pos += e.length),
            (this.afterWidget = null));
        }
        addBlockWidget(e) {
          (this.getBlockPos().append(e),
            (this.pos += e.length),
            (this.lastBlock = e),
            this.endLine());
        }
        continueWidget(e) {
          let t = this.afterWidget || this.lastBlock;
          ((t.length += e), (this.pos += e));
        }
        addLineStart(e, t) {
          e ||= fo;
          let n = eo.start(e, t || this.cache.find(eo)?.dom, !!t);
          this.getBlockPos().append((this.lastBlock = this.curLine = n));
        }
        addLine(e) {
          (this.getBlockPos().append(e),
            (this.pos += e.length),
            (this.lastBlock = e),
            this.endLine());
        }
        addBreak() {
          ((this.lastBlock.flags |= 1), this.endLine(), this.pos++);
        }
        addLineStartIfNotCovered(e) {
          this.blockPosCovered() || this.addLineStart(e);
        }
        ensureLine(e) {
          this.curLine || this.addLineStart(e);
        }
        ensureMarks(e, t) {
          let n = this.curLine;
          for (let r = e.length - 1; r >= 0; r--) {
            let i = e[r],
              a;
            if (t > 0 && (a = n.lastChild) && a instanceof G && a.mark.eq(i))
              ((n = a), t--);
            else {
              let e = G.of(i, this.cache.find(G, (e) => e.mark.eq(i))?.dom);
              (n.append(e), (n = e), (t = 0));
            }
          }
          return n;
        }
        endLine() {
          if (this.curLine) {
            this.flushBuffer();
            let e = this.curLine.lastChild;
            ((!e ||
              !Kn(this.curLine, !1) ||
              (e.dom.nodeName != `BR` &&
                e.isWidget() &&
                !(F.ios && Kn(this.curLine, !0)))) &&
              this.curLine.append(
                this.cache.findWidget(mo, 0, 32) ||
                  new no(mo.toDOM(), 0, mo, 32),
              ),
              (this.curLine = this.afterWidget = null));
          }
        }
        updateBlockWrappers() {
          this.wrapperPos > this.pos + 1e4 &&
            (this.blockWrappers.goto(this.pos), (this.wrappers.length = 0));
          for (let e = this.wrappers.length - 1; e >= 0; e--)
            this.wrappers[e].to < this.pos && this.wrappers.splice(e, 1);
          for (
            let e = this.blockWrappers;
            e.value && e.from <= this.pos;
            e.next()
          )
            if (e.to >= this.pos) {
              let t = e.rank * 102 + e.value.rank,
                n = new ao(e.from, e.to, e.value, t),
                r = this.wrappers.length;
              for (
                ;
                r > 0 &&
                (this.wrappers[r - 1].rank - n.rank ||
                  this.wrappers[r - 1].to - n.to) < 0;

              )
                r--;
              this.wrappers.splice(r, 0, n);
            }
          this.wrapperPos = this.pos;
        }
        getBlockPos() {
          this.updateBlockWrappers();
          let e = this.root;
          for (let t of this.wrappers) {
            let n = e.lastChild;
            if (t.from < this.pos && n instanceof $a && n.wrapper.eq(t.wrapper))
              e = n;
            else {
              let n = $a.of(
                t.wrapper,
                this.cache.find($a, (e) => e.wrapper.eq(t.wrapper))?.dom,
              );
              (e.append(n), (e = n));
            }
          }
          return e;
        }
        blockPosCovered() {
          let e = this.lastBlock;
          return (
            e != null && !e.breakAfter && (!e.isWidget() || (e.flags & 160) > 0)
          );
        }
        getBuffer(e) {
          let t = 2 | (e < 0 ? 16 : 32),
            n = this.cache.find(ro, void 0, 1);
          return (n && (n.flags = t), n || new ro(t));
        }
        flushBuffer() {
          this.afterWidget &&
            !(this.afterWidget.flags & 32) &&
            (this.afterWidget.parent.append(this.getBuffer(-1)),
            (this.afterWidget = null));
        }
      }),
      (so = class {
        constructor(e) {
          ((this.skipCount = 0),
            (this.text = ``),
            (this.textOff = 0),
            (this.cursor = e.iter()));
        }
        skip(e) {
          this.textOff + e <= this.text.length
            ? (this.textOff += e)
            : ((this.skipCount += e - (this.text.length - this.textOff)),
              (this.text = ``),
              (this.textOff = 0));
        }
        next(e) {
          if (this.textOff == this.text.length) {
            let {
              value: t,
              lineBreak: n,
              done: r,
            } = this.cursor.next(this.skipCount);
            if (((this.skipCount = 0), r))
              throw Error(`Ran out of text content when drawing inline views`);
            this.text = t;
            let i = (this.textOff = Math.min(e, t.length));
            return n ? null : t.slice(0, i);
          }
          let t = Math.min(this.text.length, this.textOff + e),
            n = this.text.slice(this.textOff, t);
          return ((this.textOff = t), n);
        }
      }),
      (co = [no, eo, to, G, ro, $a, Qa]));
    for (let e = 0; e < co.length; e++) co[e].bucket = e;
    ((lo = class {
      constructor(e) {
        ((this.view = e),
          (this.buckets = co.map(() => [])),
          (this.index = co.map(() => 0)),
          (this.reused = new Map()));
      }
      add(e) {
        let t = e.constructor.bucket,
          n = this.buckets[t];
        n.length < 6
          ? n.push(e)
          : (n[(this.index[t] = (this.index[t] + 1) % 6)] = e);
      }
      find(e, t, n = 2) {
        let r = e.bucket,
          i = this.buckets[r],
          a = this.index[r];
        for (let e = 0; e < i.length; e++) {
          let o = (e + a) % i.length,
            s = i[o];
          if ((!t || t(s)) && !this.reused.has(s))
            return (
              i.splice(o, 1),
              o < a && this.index[r]--,
              this.reused.set(s, n),
              s
            );
        }
        return null;
      }
      findWidget(e, t, n) {
        let r = this.buckets[0];
        if (r.length)
          for (let i = 0, a = 0; ; i++) {
            if (i == r.length) {
              if (a) return null;
              ((a = 1), (i = 0));
            }
            let o = r[i];
            if (
              !this.reused.has(o) &&
              (a == 0
                ? o.widget.compare(e)
                : o.widget.constructor == e.constructor &&
                  e.updateDOM(o.dom, this.view, o.widget))
            )
              return (
                r.splice(i, 1),
                i < this.index[0] && this.index[0]--,
                o.widget == e && o.length == t && (o.flags & 497) == n
                  ? (this.reused.set(o, 1), o)
                  : (this.reused.set(o, 2),
                    new no(o.dom, t, e, (o.flags & -498) | n))
              );
          }
      }
      reuse(e) {
        return (this.reused.set(e, 1), e);
      }
      maybeReuse(e, t = 2) {
        if (!this.reused.has(e)) return (this.reused.set(e, t), e.dom);
      }
      clear() {
        for (let e = 0; e < this.buckets.length; e++)
          this.buckets[e].length = this.index[e] = 0;
      }
    }),
      (uo = class {
        constructor(e, t, n, r, i) {
          ((this.view = e),
            (this.decorations = r),
            (this.disallowBlockEffectsFor = i),
            (this.openWidget = !1),
            (this.openMarks = 0),
            (this.cache = new lo(e)),
            (this.text = new so(e.state.doc)),
            (this.builder = new oo(
              this.cache,
              new Qa(e, e.contentDOM),
              M.iter(n),
            )),
            this.cache.reused.set(t, 2),
            (this.old = new io(t)),
            (this.reuseWalker = {
              skip: (e, t, n) => {
                if ((this.cache.add(e), e.isComposite())) return !1;
              },
              enter: (e) => this.cache.add(e),
              leave: () => {},
              break: () => {},
            }));
        }
        run(e, t) {
          let n = t && this.getCompositionContext(t.text);
          for (let r = 0, i = 0, a = 0; ; ) {
            let o = a < e.length ? e[a++] : null,
              s = o ? o.fromA : this.old.root.length;
            if (s > r) {
              let e = s - r;
              (this.preserve(e, !a, !o), (r = s), (i += e));
            }
            if (!o) break;
            (t && o.fromA <= t.range.fromA && o.toA >= t.range.toA
              ? (this.forward(
                  o.fromA,
                  t.range.fromA,
                  t.range.fromA < t.range.toA ? 1 : -1,
                ),
                this.emit(i, t.range.fromB),
                this.builder.flushBuffer(),
                this.cache.clear(),
                this.builder.addComposition(t, n),
                this.text.skip(t.range.toB - t.range.fromB),
                this.forward(t.range.fromA, o.toA),
                this.emit(t.range.toB, o.toB))
              : (this.forward(o.fromA, o.toA), this.emit(i, o.toB)),
              (i = o.toB),
              (r = o.toA));
          }
          return (
            this.builder.curLine && this.builder.endLine(),
            this.builder.root
          );
        }
        preserve(e, t, n) {
          let r = Yn(this.old),
            i = this.openMarks;
          (this.old.advance(e, n ? 1 : -1, {
            skip: (e, t, n) => {
              if (e.isWidget()) {
                if (this.openWidget) this.builder.continueWidget(n - t);
                else {
                  let a =
                    n > 0 || t < e.length
                      ? no.of(
                          e.widget,
                          this.view,
                          n - t,
                          e.flags & 496,
                          this.cache.maybeReuse(e),
                        )
                      : this.cache.reuse(e);
                  a.flags & 256
                    ? ((a.flags &= -2), this.builder.addBlockWidget(a))
                    : (this.builder.ensureLine(null),
                      this.builder.addInlineWidget(a, r, i),
                      (i = r.length));
                }
              } else if (e.isText())
                (this.builder.ensureLine(null),
                  !t && n == e.length && !this.cache.reused.has(e)
                    ? this.builder.addText(e.text, r, i, this.cache.reuse(e))
                    : (this.cache.add(e),
                      this.builder.addText(e.text.slice(t, n), r, i)),
                  (i = r.length));
              else if (e.isLine())
                ((e.flags &= -2),
                  this.cache.reused.set(e, 1),
                  this.builder.addLine(e));
              else if (e instanceof ro) this.cache.add(e);
              else if (e instanceof G)
                (this.builder.ensureLine(null),
                  this.builder.addMark(e, r, i),
                  this.cache.reused.set(e, 1),
                  (i = r.length));
              else return !1;
              this.openWidget = !1;
            },
            enter: (e) => {
              (e.isLine()
                ? this.builder.addLineStart(e.attrs, this.cache.maybeReuse(e))
                : (this.cache.add(e), e instanceof G && r.unshift(e.mark)),
                (this.openWidget = !1));
            },
            leave: (e) => {
              e.isLine()
                ? (r.length &&= i = 0)
                : e instanceof G && (r.shift(), (i = Math.min(i, r.length)));
            },
            break: () => {
              (this.builder.addBreak(), (this.openWidget = !1));
            },
          }),
            this.text.skip(e));
        }
        emit(e, t) {
          let n = null,
            r = this.builder,
            i = -1,
            a = M.spans(this.decorations, e, t, {
              point: (e, t, a, o, s, c) => {
                if (a instanceof sa) {
                  if (this.disallowBlockEffectsFor[c]) {
                    if (a.block)
                      throw RangeError(
                        `Block decorations may not be specified via plugins`,
                      );
                    if (t > this.view.state.doc.lineAt(e).to)
                      throw RangeError(
                        `Decorations that replace line breaks may not be specified via plugins`,
                      );
                  }
                  if (((i = o.length), s > o.length)) r.continueWidget(t - e);
                  else {
                    let i = a.widget || (a.block ? po.block : po.inline),
                      c = qn(a),
                      l =
                        this.cache.findWidget(i, t - e, c) ||
                        no.of(i, this.view, t - e, c);
                    a.block
                      ? (a.startSide > 0 && r.addLineStartIfNotCovered(n),
                        r.addBlockWidget(l))
                      : (r.ensureLine(n), r.addInlineWidget(l, o, s));
                  }
                  n = null;
                } else n = Jn(n, a);
                t > e && this.text.skip(t - e);
              },
              span: (e, t, a, o) => {
                for (let i = e; i < t; ) {
                  let s = this.text.next(Math.min(512, t - i));
                  (s == null
                    ? (r.addLineStartIfNotCovered(n), r.addBreak(), i++)
                    : (r.ensureLine(n),
                      r.addText(s, a, i == e ? o : a.length),
                      (i += s.length)),
                    (n = null));
                }
                i = a.length;
              },
            });
          (i > -1 && (this.openWidget = a > i),
            this.openWidget || r.addLineStartIfNotCovered(n),
            (this.openMarks = a));
        }
        forward(e, t, n = 1) {
          t - e <= 10
            ? this.old.advance(t - e, n, this.reuseWalker)
            : (this.old.advance(5, -1, this.reuseWalker),
              this.old.advance(t - e - 10, -1),
              this.old.advance(5, n, this.reuseWalker));
        }
        getCompositionContext(e) {
          let t = [],
            n = null;
          for (let r = e.parentNode; ; r = r.parentNode) {
            let e = W.get(r);
            if (r == this.view.contentDOM) break;
            e instanceof G
              ? t.push(e)
              : e?.isLine()
                ? (n = e)
                : e instanceof $a ||
                  (r.nodeName == `DIV` && !n && r != this.view.contentDOM
                    ? (n = new eo(r, fo))
                    : n ||
                      t.push(
                        G.of(
                          new aa({
                            tagName: r.nodeName.toLowerCase(),
                            attributes: nn(r),
                          }),
                          r,
                        ),
                      ));
          }
          return { line: n, marks: t };
        }
      }),
      (fo = { class: `cm-line` }),
      (po = class extends I {
        constructor(e) {
          (super(), (this.tag = e));
        }
        eq(e) {
          return e.tag == this.tag;
        }
        toDOM() {
          return document.createElement(this.tag);
        }
        updateDOM(e) {
          return e.nodeName.toLowerCase() == this.tag;
        }
        get isHidden() {
          return !0;
        }
      }),
      (po.inline = new po(`span`)),
      (po.block = new po(`div`)),
      (mo = new (class extends I {
        toDOM() {
          return document.createElement(`br`);
        }
        get isHidden() {
          return !0;
        }
        get editable() {
          return !0;
        }
      })()),
      (ho = class {
        constructor(e) {
          ((this.view = e),
            (this.decorations = []),
            (this.blockWrappers = []),
            (this.dynamicDecorationMap = [!1]),
            (this.domChanged = null),
            (this.hasComposition = null),
            (this.editContextFormatting = R.none),
            (this.lastCompositionAfterCursor = !1),
            (this.minWidth = 0),
            (this.minWidthFrom = 0),
            (this.minWidthTo = 0),
            (this.impreciseAnchor = null),
            (this.impreciseHead = null),
            (this.forceSelection = !1),
            (this.lastUpdate = Date.now()),
            this.updateDeco(),
            (this.tile = new Qa(e, e.contentDOM)),
            this.updateInner([new Ja(0, 0, 0, e.state.doc.length)], null));
        }
        update(e) {
          let t = e.changedRanges;
          (this.minWidth > 0 &&
            t.length &&
            (t.every(
              ({ fromA: e, toA: t }) =>
                t < this.minWidthFrom || e > this.minWidthTo,
            )
              ? ((this.minWidthFrom = e.changes.mapPos(this.minWidthFrom, 1)),
                (this.minWidthTo = e.changes.mapPos(this.minWidthTo, 1)))
              : (this.minWidth = this.minWidthFrom = this.minWidthTo = 0)),
            this.updateEditContextFormatting(e));
          let n = -1;
          this.view.inputState.composing >= 0 &&
            !this.view.observer.editContext &&
            (this.domChanged?.newSel
              ? (n = this.domChanged.newSel.head)
              : !ar(e.changes, this.hasComposition) &&
                !e.selectionSet &&
                (n = e.state.selection.main.head));
          let r = n > -1 ? er(this.view, e.changes, n) : null;
          if (((this.domChanged = null), this.hasComposition)) {
            let { from: n, to: r } = this.hasComposition;
            t = new Ja(
              n,
              r,
              e.changes.mapPos(n, -1),
              e.changes.mapPos(r, 1),
            ).addToSet(t.slice());
          }
          ((this.hasComposition = r
            ? { from: r.range.fromB, to: r.range.toB }
            : null),
            (F.ie || F.chrome) &&
              !r &&
              e &&
              e.state.doc.lines != e.startState.doc.lines &&
              (this.forceSelection = !0));
          let i = this.decorations,
            a = this.blockWrappers;
          this.updateDeco();
          let o = nr(i, this.decorations, e.changes);
          o.length && (t = Ja.extendWithRanges(t, o));
          let s = rr(a, this.blockWrappers, e.changes);
          return (
            s.length && (t = Ja.extendWithRanges(t, s)),
            r &&
              !t.some(
                (e) => e.fromA <= r.range.fromA && e.toA >= r.range.toA,
              ) &&
              (t = r.range.addToSet(t.slice())),
            this.tile.flags & 2 && t.length == 0
              ? !1
              : (this.updateInner(t, r),
                e.transactions.length && (this.lastUpdate = Date.now()),
                !0)
          );
        }
        updateInner(e, t) {
          this.view.viewState.mustMeasureContent = !0;
          let { observer: n } = this.view;
          n.ignore(() => {
            if (t || e.length) {
              let n = this.tile,
                r = new uo(
                  this.view,
                  n,
                  this.blockWrappers,
                  this.decorations,
                  this.dynamicDecorationMap,
                );
              (t && W.get(t.text) && r.cache.reused.set(W.get(t.text), 2),
                (this.tile = r.run(e, t)),
                Zn(n, r.cache.reused));
            }
            ((this.tile.dom.style.height =
              this.view.viewState.contentHeight / this.view.scaleY + `px`),
              (this.tile.dom.style.flexBasis = this.minWidth
                ? this.minWidth + `px`
                : ``));
            let r =
              F.chrome || F.ios
                ? { node: n.selectionRange.focusNode, written: !1 }
                : void 0;
            (this.tile.sync(r),
              r &&
                (r.written ||
                  n.selectionRange.focusNode != r.node ||
                  !this.tile.dom.contains(r.node)) &&
                (this.forceSelection = !0),
              (this.tile.dom.style.height = ``));
          });
          let r = [];
          if (
            this.view.viewport.from ||
            this.view.viewport.to < this.view.state.doc.length
          )
            for (let e of this.tile.children)
              e.isWidget() && e.widget instanceof vo && r.push(e.dom);
          n.updateGaps(r);
        }
        updateEditContextFormatting(e) {
          this.editContextFormatting = this.editContextFormatting.map(
            e.changes,
          );
          for (let t of e.transactions)
            for (let e of t.effects)
              e.is(Pa) && (this.editContextFormatting = e.value);
        }
        updateSelection(e = !1, t = !1) {
          (e || !this.view.observer.selectionRange.focusNode) &&
            this.view.observer.readSelectionRange();
          let { dom: n } = this.tile,
            r = this.view.root.activeElement,
            i = r == n,
            a =
              !i &&
              !(this.view.state.facet(Fa) || n.tabIndex > -1) &&
              ln(n, this.view.observer.selectionRange) &&
              !(r && n.contains(r));
          if (!(i || t || a)) return;
          let o = this.forceSelection;
          this.forceSelection = !1;
          let s = this.view.state.selection.main,
            c,
            l;
          if (
            (s.empty
              ? (l = c = this.inlineDOMNearPos(s.anchor, s.assoc || 1))
              : ((l = this.inlineDOMNearPos(s.head, s.head == s.from ? 1 : -1)),
                (c = this.inlineDOMNearPos(
                  s.anchor,
                  s.anchor == s.from ? 1 : -1,
                ))),
            F.gecko && s.empty && !this.hasComposition && Qn(c))
          ) {
            let e = document.createTextNode(``);
            (this.view.observer.ignore(() =>
              c.node.insertBefore(e, c.node.childNodes[c.offset] || null),
            ),
              (c = l = new fa(e, 0)),
              (o = !0));
          }
          let u = this.view.observer.selectionRange;
          ((o ||
            !u.focusNode ||
            ((!dn(c.node, c.offset, u.anchorNode, u.anchorOffset) ||
              !dn(l.node, l.offset, u.focusNode, u.focusOffset)) &&
              !this.suppressWidgetCursorChange(u, s))) &&
            (this.view.observer.ignore(() => {
              F.android &&
                F.chrome &&
                n.contains(u.focusNode) &&
                ir(u.focusNode, n) &&
                (n.blur(), n.focus({ preventScroll: !0 }));
              let e = sn(this.view.root);
              if (e) {
                if (s.empty) {
                  if (F.gecko) {
                    let e = tr(c.node, c.offset);
                    if (e && e != 3) {
                      let t = (e == 1 ? Dn : On)(c.node, c.offset);
                      t && (c = new fa(t.node, t.offset));
                    }
                  }
                  (e.collapse(c.node, c.offset),
                    s.bidiLevel != null &&
                      e.caretBidiLevel !== void 0 &&
                      (e.caretBidiLevel = s.bidiLevel));
                } else if (e.extend) {
                  e.collapse(c.node, c.offset);
                  try {
                    e.extend(l.node, l.offset);
                  } catch {}
                } else {
                  let t = document.createRange();
                  (s.anchor > s.head && ([c, l] = [l, c]),
                    t.setEnd(l.node, l.offset),
                    t.setStart(c.node, c.offset),
                    e.removeAllRanges(),
                    e.addRange(t));
                }
              }
              a &&
                this.view.root.activeElement == n &&
                (n.blur(), r && r.focus());
            }),
            this.view.observer.setSelectionRange(c, l)),
            (this.impreciseAnchor = c.precise
              ? null
              : new fa(u.anchorNode, u.anchorOffset)),
            (this.impreciseHead = l.precise
              ? null
              : new fa(u.focusNode, u.focusOffset)));
        }
        suppressWidgetCursorChange(e, t) {
          return (
            this.hasComposition &&
            t.empty &&
            dn(e.focusNode, e.focusOffset, e.anchorNode, e.anchorOffset) &&
            this.posFromDOM(e.focusNode, e.focusOffset) == t.head
          );
        }
        enforceCursorAssoc() {
          if (this.hasComposition) return;
          let { view: e } = this,
            t = e.state.selection.main,
            n = sn(e.root),
            { anchorNode: r, anchorOffset: i } = e.observer.selectionRange;
          if (!n || !t.empty || !t.assoc || !n.modify) return;
          let a = this.lineAt(t.head, t.assoc);
          if (!a) return;
          let o = a.posAtStart;
          if (t.head == o || t.head == o + a.length) return;
          let s = this.coordsAt(t.head, -1),
            c = this.coordsAt(t.head, 1);
          if (!s || !c || s.bottom > c.top) return;
          let l = this.domAtPos(t.head + t.assoc, t.assoc);
          (n.collapse(l.node, l.offset),
            n.modify(
              `move`,
              t.assoc < 0 ? `forward` : `backward`,
              `lineboundary`,
            ),
            e.observer.readSelectionRange());
          let u = e.observer.selectionRange;
          e.docView.posFromDOM(u.anchorNode, u.anchorOffset) != t.from &&
            n.collapse(r, i);
        }
        posFromDOM(e, t) {
          let n = this.tile.nearest(e);
          if (!n)
            return this.tile.dom.compareDocumentPosition(e) & 2
              ? 0
              : this.view.state.doc.length;
          let r = n.posAtStart;
          if (n.isComposite()) {
            let i;
            if (e == n.dom) i = n.dom.childNodes[t];
            else {
              let r = hn(e) == 0 ? 0 : t == 0 ? -1 : 1;
              for (;;) {
                let t = e.parentNode;
                if (t == n.dom) break;
                (r == 0 &&
                  t.firstChild != t.lastChild &&
                  (r = e == t.firstChild ? -1 : 1),
                  (e = t));
              }
              i = r < 0 ? e : e.nextSibling;
            }
            if (i == n.dom.firstChild) return r;
            for (; i && !W.get(i); ) i = i.nextSibling;
            if (!i) return r + n.length;
            for (let e = 0, t = r; ; e++) {
              let r = n.children[e];
              if (r.dom == i) return t;
              t += r.length + r.breakAfter;
            }
          } else if (n.isText())
            return e == n.dom ? r + t : r + (t ? n.length : 0);
          else return r;
        }
        domAtPos(e, t) {
          let { tile: n, offset: r } = this.tile.resolveBlock(e, t);
          return n.isWidget() ? n.domPosFor(r, t) : n.domIn(r, t);
        }
        inlineDOMNearPos(e, t) {
          let n,
            r = -1,
            i = !1,
            a,
            o = -1,
            s = !1;
          return (
            this.tile.blockTiles((t, c) => {
              if (t.isWidget()) {
                if (t.flags & 32 && c >= e) return !0;
                t.flags & 16 && (i = !0);
              } else {
                let l = c + t.length;
                if (
                  (c <= e && ((n = t), (r = e - c), (i = l < e)),
                  l >= e && !a && ((a = t), (o = e - c), (s = c > e)),
                  c > e && a)
                )
                  return !0;
              }
            }),
            !n && !a
              ? this.domAtPos(e, t)
              : (i && a ? (n = null) : s && n && (a = null),
                (n && t < 0) || !a ? n.domIn(r, t) : a.domIn(o, t))
          );
        }
        coordsAt(e, t, n) {
          let { tile: r, offset: i } = this.tile.resolveBlock(e, t);
          return r.isWidget()
            ? r.widget instanceof vo
              ? null
              : r.coordsInWidget(i, t, !0)
            : r.coordsIn(i, t, n);
        }
        lineAt(e, t) {
          let { tile: n } = this.tile.resolveBlock(e, t);
          return n.isLine() ? n : null;
        }
        coordsForChar(e) {
          let { tile: t, offset: n } = this.tile.resolveBlock(e, 1);
          if (!t.isLine()) return null;
          function r(e, t) {
            if (e.isComposite())
              for (let n of e.children) {
                if (n.length >= t) {
                  let e = r(n, t);
                  if (e) return e;
                }
                if (((t -= n.length), t < 0)) break;
              }
            else if (e.isText() && t < e.length) {
              let n = b(e.text, t);
              if (n == t) return null;
              let r = Sn(e.dom, t, n).getClientRects();
              for (let e = 0; e < r.length; e++) {
                let t = r[e];
                if (e == r.length - 1 || (t.top < t.bottom && t.left < t.right))
                  return t;
              }
            }
            return null;
          }
          return r(t, n);
        }
        measureVisibleLineHeights(e) {
          let t = [],
            { from: n, to: r } = e,
            i = this.view.contentDOM.clientWidth,
            a =
              i > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
            o = -1,
            s = this.view.textDirection == z.LTR,
            c = 0,
            l = (e, u, d) => {
              for (let f = 0; f < e.children.length && !(u > r); f++) {
                let r = e.children[f],
                  p = u + r.length,
                  m = r.dom.getBoundingClientRect(),
                  { height: h } = m;
                if ((d && !f && (c += m.top - d.top), r instanceof $a))
                  p > n && l(r, u, m);
                else if (
                  u >= n &&
                  (c > 0 && t.push(-c), t.push(h + c), (c = 0), a)
                ) {
                  let e = r.dom.lastChild,
                    t = e ? un(e) : [];
                  if (t.length) {
                    let e = t[t.length - 1],
                      n = s ? e.right - m.left : m.right - e.left;
                    n > o &&
                      ((o = n),
                      (this.minWidth = i),
                      (this.minWidthFrom = u),
                      (this.minWidthTo = p));
                  }
                }
                (d && f == e.children.length - 1 && (c += d.bottom - m.bottom),
                  (u = p + r.breakAfter));
              }
            };
          return (l(this.tile, 0, null), t);
        }
        textDirectionAt(e) {
          let { tile: t } = this.tile.resolveBlock(e, 1);
          return getComputedStyle(t.dom).direction == `rtl` ? z.RTL : z.LTR;
        }
        measureTextSize() {
          let e = this.tile.blockTiles((e) => {
            if (e.isLine() && e.children.length && e.length <= 20) {
              let t = 0,
                n;
              for (let r of e.children) {
                if (!r.isText() || /[^ -~]/.test(r.text)) return;
                let e = un(r.dom);
                if (e.length != 1) return;
                ((t += e[0].width), (n = e[0].height));
              }
              if (t)
                return {
                  lineHeight: e.dom.getBoundingClientRect().height,
                  charWidth: t / e.length,
                  textHeight: n,
                };
            }
          });
          if (e) return e;
          let t = document.createElement(`div`),
            n,
            r,
            i;
          return (
            (t.className = `cm-line`),
            (t.style.width = `99999px`),
            (t.style.position = `absolute`),
            (t.textContent = `abc def ghi jkl mno pqr stu`),
            this.view.observer.ignore(() => {
              this.tile.dom.appendChild(t);
              let e = un(t.firstChild)[0];
              ((n = t.getBoundingClientRect().height),
                (r = e && e.width ? e.width / 27 : 7),
                (i = e && e.height ? e.height : n),
                t.remove());
            }),
            { lineHeight: n, charWidth: r, textHeight: i }
          );
        }
        computeBlockGapDeco() {
          let e = [],
            t = this.view.viewState;
          for (let n = 0, r = 0; ; r++) {
            let i = r == t.viewports.length ? null : t.viewports[r],
              a = i ? i.from - 1 : this.view.state.doc.length;
            if (a > n) {
              let r =
                (t.lineBlockAt(a).bottom - t.lineBlockAt(n).top) /
                this.view.scaleY;
              e.push(
                R.replace({
                  widget: new vo(r),
                  block: !0,
                  inclusive: !0,
                  isBlockGap: !0,
                }).range(n, a),
              );
            }
            if (!i) break;
            n = i.to + 1;
          }
          return R.set(e);
        }
        updateDeco() {
          let e = 1,
            t = this.view.state
              .facet(Va)
              .map((t) =>
                (this.dynamicDecorationMap[e++] = typeof t == `function`)
                  ? t(this.view)
                  : t,
              ),
            n = !1,
            r = this.view.state.facet(Ua).map((e, t) => {
              let r = typeof e == `function`;
              return (r && (n = !0), r ? e(this.view) : e);
            });
          for (
            r.length &&
              ((this.dynamicDecorationMap[e++] = n), t.push(M.join(r))),
              this.decorations = [
                this.editContextFormatting,
                ...t,
                this.computeBlockGapDeco(),
                this.view.viewState.lineGapDeco,
              ];
            e < this.decorations.length;

          )
            this.dynamicDecorationMap[e++] = !1;
          this.blockWrappers = this.view.state
            .facet(Ha)
            .map((e) => (typeof e == `function` ? e(this.view) : e));
        }
        scrollIntoView(e) {
          if (e.isSnapshot) {
            let t = this.view.viewState.lineBlockAt(e.range.head);
            ((this.view.scrollDOM.scrollTop = t.top - e.yMargin),
              (this.view.scrollDOM.scrollLeft = e.xMargin));
            return;
          }
          for (let t of this.view.state.facet(ja))
            try {
              if (t(this.view, e.range, e)) return !0;
            } catch (e) {
              N(this.view.state, e, `scroll handler`);
            }
          let { range: t } = e,
            n = this.coordsAt(t.head, t.assoc || (t.head > t.anchor ? -1 : 1)),
            r;
          if (!n) return;
          !t.empty &&
            (r = this.coordsAt(t.anchor, t.anchor > t.head ? -1 : 1)) &&
            (n = {
              left: Math.min(n.left, r.left),
              top: Math.min(n.top, r.top),
              right: Math.max(n.right, r.right),
              bottom: Math.max(n.bottom, r.bottom),
            });
          let i = Hn(this.view),
            a = {
              left: n.left - i.left,
              top: n.top - i.top,
              right: n.right + i.right,
              bottom: n.bottom + i.bottom,
            },
            { offsetWidth: o, offsetHeight: s } = this.view.scrollDOM;
          if (
            (yn(
              this.view.scrollDOM,
              a,
              t.head < t.anchor ? -1 : 1,
              e.x,
              e.y,
              Math.max(Math.min(e.xMargin, o), -o),
              Math.max(Math.min(e.yMargin, s), -s),
              this.view.textDirection == z.LTR,
            ),
            window.visualViewport &&
              window.innerHeight - window.visualViewport.height > 1 &&
              (n.top >
                window.pageYOffset +
                  window.visualViewport.offsetTop +
                  window.visualViewport.height ||
                n.bottom <
                  window.pageYOffset + window.visualViewport.offsetTop))
          ) {
            let e = this.view.docView.lineAt(t.head, 1);
            e && e.dom.scrollIntoView({ block: `nearest` });
          }
        }
        lineHasWidget(e) {
          let t = (e) => e.isWidget() || e.children.some(t);
          return t(this.tile.resolveBlock(e, 1).tile);
        }
        destroy() {
          Zn(this.tile);
        }
      }),
      (go = class {
        constructor() {
          this.changes = [];
        }
        compareRange(e, t) {
          on(e, t, this.changes);
        }
        comparePoint(e, t) {
          on(e, t, this.changes);
        }
        boundChange(e) {
          on(e, e, this.changes);
        }
      }),
      (_o = class {
        constructor() {
          this.changes = [];
        }
        compareRange(e, t) {
          on(e, t, this.changes);
        }
        comparePoint() {}
        boundChange(e) {
          on(e, e, this.changes);
        }
      }),
      (vo = class extends I {
        constructor(e) {
          (super(), (this.height = e));
        }
        toDOM() {
          let e = document.createElement(`div`);
          return ((e.className = `cm-gap`), this.updateDOM(e), e);
        }
        eq(e) {
          return e.height == this.height;
        }
        updateDOM(e) {
          return ((e.style.height = this.height + `px`), !0);
        }
        get editable() {
          return !0;
        }
        get estimatedHeight() {
          return this.height;
        }
        ignoreEvent() {
          return !1;
        }
      }),
      (K = class {
        constructor(e, t) {
          ((this.pos = e), (this.assoc = t));
        }
      }),
      (yo = class {
        constructor(e, t, n, r) {
          ((this.view = e),
            (this.x = t),
            (this.y = n),
            (this.baseDir = r),
            (this.line = null),
            (this.spans = null));
        }
        bidiSpansAt(e) {
          return (
            (!this.line || this.line.from > e || this.line.to < e) &&
              ((this.line = this.view.state.doc.lineAt(e)),
              (this.spans = this.view.bidiSpans(this.line))),
            this
          );
        }
        baseDirAt(e, t) {
          let { line: n, spans: r } = this.bidiSpansAt(e);
          return r[V.find(r, e - n.from, -1, t)].level == this.baseDir;
        }
        dirAt(e, t) {
          let { line: n, spans: r } = this.bidiSpansAt(e);
          return r[V.find(r, e - n.from, -1, t)].dir;
        }
        bidiIn(e, t) {
          let { spans: n, line: r } = this.bidiSpansAt(e);
          return (
            n.length > 1 ||
            (n.length && (n[0].level != this.baseDir || n[0].to + r.from < t))
          );
        }
        scan(e, t, n = !1) {
          let r = 0,
            i = e.length - 1,
            a = new Set(),
            o = this.bidiIn(e[0], e[i]),
            s,
            c,
            l = -1,
            u = 1e9,
            d;
          search: for (; r < i; ) {
            let n = i - r,
              f = (r + i) >> 1;
            adjust: if (a.has(f)) {
              let e = r + Math.floor(Math.random() * n);
              for (let t = 0; t < n; t++) {
                if (!a.has(e)) {
                  f = e;
                  break adjust;
                }
                (e++, e == i && (e = r));
              }
              break search;
            }
            a.add(f);
            let p = t(f);
            if (p)
              for (let t = 0; t < p.length; t++) {
                let n = p[t],
                  a = 0;
                if (!(n.width == 0 && p.length > 1)) {
                  if (n.bottom < this.y)
                    ((!s || s.bottom < n.bottom) && (s = n), (a = 1));
                  else if (n.top > this.y)
                    ((!c || c.top > n.top) && (c = n), (a = -1));
                  else {
                    let e =
                        n.left > this.x
                          ? this.x - n.left
                          : n.right < this.x
                            ? this.x - n.right
                            : 0,
                      t = Math.abs(e);
                    (t < u && ((l = f), (u = t), (d = n)),
                      e && (a = e < 0 == (this.baseDir == z.LTR) ? -1 : 1));
                  }
                  a == -1 && (!o || this.baseDirAt(e[f], 1))
                    ? (i = f)
                    : a == 1 &&
                      (!o || this.baseDirAt(e[f + 1], -1)) &&
                      (r = f + 1);
                }
              }
          }
          if (!d) {
            if (!c && !s) return { i: e[0], after: !1 };
            let n = s && (!c || this.y - s.bottom < c.top - this.y) ? s : c;
            return ((this.y = (n.top + n.bottom) / 2), this.scan(e, t, !0));
          }
          if (u && !n) {
            let { top: n, bottom: r } = d;
            if (s && s.bottom > (n + n + r) / 3)
              return ((this.y = s.bottom - 1), this.scan(e, t, !0));
            if (c && c.top < (n + r + r) / 3)
              return ((this.y = c.top + 1), this.scan(e, t, !0));
          }
          let f = (o ? this.dirAt(e[l], 1) : this.baseDir) == z.LTR;
          return { i: l, after: this.x > (d.left + d.right) / 2 == f };
        }
        scanText(e, t) {
          let n = [];
          for (let r = 0; r < e.length; r = b(e.text, r)) n.push(t + r);
          n.push(t + e.length);
          let r = this.scan(n, (r) => {
            let i = n[r] - t,
              a = n[r + 1] - t;
            return Sn(e.dom, i, a).getClientRects();
          });
          return r.after ? new K(n[r.i + 1], -1) : new K(n[r.i], 1);
        }
        scanTile(e, t) {
          if (!e.length) return new K(t, 1);
          if (e.children.length == 1) {
            let n = e.children[0];
            if (n.isText()) return this.scanText(n, t);
            if (n.isComposite()) return this.scanTile(n, t);
          }
          let n = [t];
          for (let r = 0, i = t; r < e.children.length; r++)
            n.push((i += e.children[r].length));
          let r = this.scan(n, (t) => {
              let n = e.children[t];
              return n.flags & 48
                ? null
                : (n.dom.nodeType == 1
                    ? n.dom
                    : Sn(n.dom, 0, n.length)
                  ).getClientRects();
            }),
            i = e.children[r.i],
            a = n[r.i];
          return i.isText()
            ? this.scanText(i, a)
            : i.isComposite()
              ? this.scanTile(i, a)
              : r.after
                ? new K(n[r.i + 1], -1)
                : new K(a, 1);
        }
      }),
      (bo = `￿`),
      (xo = class {
        constructor(e, t) {
          ((this.points = e),
            (this.view = t),
            (this.text = ``),
            (this.lineSeparator = t.state.facet(j.lineSeparator)));
        }
        append(e) {
          this.text += e;
        }
        lineBreak() {
          this.text += bo;
        }
        readRange(e, t) {
          if (!e) return this;
          let n = e.parentNode;
          for (let r = e; ; ) {
            this.findPointBefore(n, r);
            let e = this.text.length;
            this.readNode(r);
            let i = W.get(r),
              a = r.nextSibling;
            if (a == t) {
              i?.breakAfter &&
                !a &&
                n != this.view.contentDOM &&
                this.lineBreak();
              break;
            }
            let o = W.get(a);
            ((i && o
              ? i.breakAfter
              : (i ? i.breakAfter : pn(r)) ||
                (pn(a) &&
                  (r.nodeName != `BR` || i?.isWidget()) &&
                  this.text.length > e)) &&
              !vr(a, t) &&
              this.lineBreak(),
              (r = a));
          }
          return (this.findPointBefore(n, t), this);
        }
        readTextNode(e) {
          let t = e.nodeValue;
          for (let n of this.points)
            n.node == e &&
              (n.pos = this.text.length + Math.min(n.offset, t.length));
          for (let n = 0, r = this.lineSeparator ? null : /\r\n?|\n/g; ; ) {
            let i = -1,
              a = 1,
              o;
            if (
              (this.lineSeparator
                ? ((i = t.indexOf(this.lineSeparator, n)),
                  (a = this.lineSeparator.length))
                : (o = r.exec(t)) && ((i = o.index), (a = o[0].length)),
              this.append(t.slice(n, i < 0 ? t.length : i)),
              i < 0)
            )
              break;
            if ((this.lineBreak(), a > 1))
              for (let t of this.points)
                t.node == e && t.pos > this.text.length && (t.pos -= a - 1);
            n = i + a;
          }
        }
        readNode(e) {
          let t = W.get(e),
            n = t && t.overrideDOMText;
          if (n != null) {
            this.findPointInside(e, n.length);
            for (let e = n.iter(); !e.next().done; )
              e.lineBreak ? this.lineBreak() : this.append(e.value);
          } else
            e.nodeType == 3
              ? this.readTextNode(e)
              : e.nodeName == `BR`
                ? e.nextSibling && this.lineBreak()
                : e.nodeType == 1 && this.readRange(e.firstChild, null);
        }
        findPointBefore(e, t) {
          for (let n of this.points)
            n.node == e &&
              e.childNodes[n.offset] == t &&
              (n.pos = this.text.length);
        }
        findPointInside(e, t) {
          for (let n of this.points)
            (e.nodeType == 3 ? n.node == e : e.contains(n.node)) &&
              (n.pos = this.text.length + (_r(e, n.node, n.offset) ? t : 0));
        }
      }),
      (So = class {
        constructor(e, t) {
          ((this.node = e), (this.offset = t), (this.pos = -1));
        }
      }),
      (Co = class {
        constructor(e, t, n, r) {
          ((this.typeOver = r),
            (this.bounds = null),
            (this.text = ``),
            (this.domChanged = t > -1));
          let { impreciseHead: i, impreciseAnchor: a } = e.docView,
            o = e.state.selection;
          if (e.state.readOnly && t > -1) this.newSel = null;
          else if (t > -1 && (this.bounds = yr(e.docView.tile, t, n, 0))) {
            let t = i || a ? [] : wr(e),
              n = new xo(t, e);
            (n.readRange(this.bounds.startDOM, this.bounds.endDOM),
              (this.text = n.text),
              (this.newSel = Tr(t, this.bounds.from)));
          } else {
            let t = e.observer.selectionRange,
              n =
                (i && i.node == t.focusNode && i.offset == t.focusOffset) ||
                !cn(e.contentDOM, t.focusNode)
                  ? o.main.head
                  : e.docView.posFromDOM(t.focusNode, t.focusOffset),
              r =
                (a && a.node == t.anchorNode && a.offset == t.anchorOffset) ||
                !cn(e.contentDOM, t.anchorNode)
                  ? o.main.anchor
                  : e.docView.posFromDOM(t.anchorNode, t.anchorOffset),
              s = e.viewport;
            if (
              (F.ios || F.chrome) &&
              n != r &&
              Math.min(n, r) <= o.main.from &&
              Math.max(n, r) >= o.main.to &&
              (s.from > 0 || s.to < e.state.doc.length)
            ) {
              let t = Math.min(n, r),
                i = Math.max(n, r),
                a = s.from - t,
                o = s.to - i;
              (a == 0 || a == 1 || t == 0) &&
                (o == 0 || o == -1 || i == e.state.doc.length) &&
                ((n = 0), (r = e.state.doc.length));
            }
            if (e.inputState.composing > -1 && o.ranges.length > 1)
              this.newSel = o.replaceRange(E.range(r, n));
            else if (
              e.lineWrapping &&
              r == n &&
              !(o.main.empty && o.main.head == n) &&
              e.inputState.lastTouchTime > Date.now() - 100
            ) {
              let t = e.coordsAtPos(n, -1),
                r = 0;
              (t && (r = e.inputState.lastTouchY <= t.bottom ? -1 : 1),
                (this.newSel = E.create([E.cursor(n, r)])));
            } else this.newSel = E.single(r, n);
          }
        }
      }),
      (wo = class {
        setSelectionOrigin(e) {
          ((this.lastSelectionOrigin = e),
            (this.lastSelectionTime = Date.now()));
        }
        constructor(e) {
          ((this.view = e),
            (this.lastKeyCode = 0),
            (this.lastKeyTime = 0),
            (this.touchActive = !1),
            (this.lastTouchTime = 0),
            (this.lastTouchX = 0),
            (this.lastTouchY = 0),
            (this.lastFocusTime = 0),
            (this.lastScrollTop = 0),
            (this.lastScrollLeft = 0),
            (this.lastWheelEvent = 0),
            (this.pendingIOSKey = void 0),
            (this.lastIOSMomentumScroll = 0),
            (this.tabFocusMode = -1),
            (this.lastSelectionOrigin = null),
            (this.lastSelectionTime = 0),
            (this.lastContextMenu = 0),
            (this.scrollHandlers = []),
            (this.handlers = Object.create(null)),
            (this.composing = -1),
            (this.compositionFirstChange = null),
            (this.compositionEndedAt = 0),
            (this.compositionPendingKey = !1),
            (this.compositionPendingChange = !1),
            (this.insertingText = ``),
            (this.insertingTextAt = 0),
            (this.mouseSelection = null),
            (this.draggedContent = null),
            (this.handleEvent = this.handleEvent.bind(this)),
            (this.notifiedFocused = e.hasFocus),
            F.safari && e.contentDOM.addEventListener(`input`, () => null),
            F.gecko && Jr(e.contentDOM.ownerDocument));
        }
        handleEvent(e) {
          Fr(this.view, e) &&
            !this.ignoreDuringComposition(e) &&
            ((e.type == `keydown` && this.keydown(e)) ||
              (this.view.updateState == 0
                ? this.runHandlers(e.type, e)
                : Promise.resolve().then(() => this.runHandlers(e.type, e))));
        }
        runHandlers(e, t) {
          let n = this.handlers[e];
          if (n) {
            for (let e of n.observers) e(this.view, t);
            for (let e of n.handlers) {
              if (t.defaultPrevented) break;
              if (e(this.view, t)) {
                t.preventDefault();
                break;
              }
            }
          }
        }
        ensureHandlers(e) {
          let t = kr(e),
            n = this.handlers,
            r = this.view.contentDOM;
          for (let e in t)
            if (e != `scroll`) {
              let i = !t[e].handlers.length,
                a = n[e];
              (a &&
                i != !a.handlers.length &&
                (r.removeEventListener(e, this.handleEvent), (a = null)),
                a || r.addEventListener(e, this.handleEvent, { passive: i }));
            }
          for (let e in n)
            e != `scroll` &&
              !t[e] &&
              r.removeEventListener(e, this.handleEvent);
          this.handlers = t;
        }
        keydown(e) {
          if (
            ((this.lastKeyCode = e.keyCode),
            (this.lastKeyTime = Date.now()),
            e.keyCode == 9 &&
              this.tabFocusMode > -1 &&
              (!this.tabFocusMode || Date.now() <= this.tabFocusMode))
          )
            return !0;
          if (
            (this.tabFocusMode > 0 &&
              e.keyCode != 27 &&
              Do.indexOf(e.keyCode) < 0 &&
              (this.tabFocusMode = -1),
            F.android &&
              F.chrome &&
              !e.synthetic &&
              (e.keyCode == 13 || e.keyCode == 8))
          )
            return (this.view.observer.delayAndroidKey(e.key, e.keyCode), !0);
          if (
            F.ios &&
            !e.synthetic &&
            !e.altKey &&
            !e.metaKey &&
            ((To.some((t) => t.keyCode == e.keyCode) && !e.ctrlKey) ||
              (Eo.indexOf(e.key) > -1 && e.ctrlKey))
          ) {
            let t = {
              ctrlKey: e.ctrlKey,
              altKey: e.altKey,
              metaKey: e.metaKey,
              shiftKey: e.shiftKey,
            };
            return (
              t.shiftKey &&
                F.ios &&
                !/^(off|none)$/.test(this.view.contentDOM.autocapitalize) &&
                Dr(this.view.win) &&
                (t.shiftKey = !1),
              (this.pendingIOSKey = {
                key: e.key,
                keyCode: e.keyCode,
                mods: t,
              }),
              setTimeout(() => this.flushIOSKey(), 250),
              !0
            );
          }
          return (e.keyCode != 229 && this.view.observer.forceFlush(), !1);
        }
        flushIOSKey(e) {
          let t = this.pendingIOSKey;
          return !t ||
            (t.key == `Enter` &&
              e &&
              e.from < e.to &&
              /^\S+$/.test(e.insert.toString()))
            ? !1
            : ((this.pendingIOSKey = void 0),
              Cn(this.view.contentDOM, t.key, t.keyCode, t.mods));
        }
        ignoreDuringComposition(e) {
          return !/^key/.test(e.type) || e.synthetic
            ? !1
            : this.composing > 0
              ? !0
              : F.safari &&
                  !F.ios &&
                  this.compositionPendingKey &&
                  Date.now() - this.compositionEndedAt < 100
                ? ((this.compositionPendingKey = !1), !0)
                : !1;
        }
        startMouseSelection(e) {
          (this.mouseSelection && this.mouseSelection.destroy(),
            (this.mouseSelection = e));
        }
        update(e) {
          (this.view.observer.update(e),
            this.mouseSelection && this.mouseSelection.update(e),
            this.draggedContent &&
              e.docChanged &&
              (this.draggedContent = this.draggedContent.map(e.changes)),
            e.transactions.length &&
              (this.lastKeyCode = this.lastSelectionTime = 0));
        }
        destroy() {
          this.mouseSelection && this.mouseSelection.destroy();
        }
      }),
      (To = [
        { key: `Backspace`, keyCode: 8, inputType: `deleteContentBackward` },
        { key: `Enter`, keyCode: 13, inputType: `insertParagraph` },
        { key: `Enter`, keyCode: 13, inputType: `insertLineBreak` },
        { key: `Delete`, keyCode: 46, inputType: `deleteContentForward` },
      ]),
      (Eo = `dthko`),
      (Do = [16, 17, 18, 20, 91, 92, 224, 225]),
      (Oo = 6),
      (ko = class {
        constructor(e, t, n, r) {
          ((this.view = e),
            (this.startEvent = t),
            (this.style = n),
            (this.mustSelect = r),
            (this.scrollSpeed = { x: 0, y: 0 }),
            (this.scrolling = -1),
            (this.lastEvent = t),
            (this.scrollParents = bn(e.contentDOM)),
            (this.atoms = e.state.facet(Wa).map((t) => t(e))));
          let i = e.contentDOM.ownerDocument;
          (i.addEventListener(`mousemove`, (this.move = this.move.bind(this))),
            i.addEventListener(`mouseup`, (this.up = this.up.bind(this))),
            (this.extend = t.shiftKey),
            (this.multiple =
              e.state.facet(j.allowMultipleSelections) && Mr(e, t)),
            (this.dragging = Pr(e, t) && Br(t) == 1 ? null : !1));
        }
        start(e) {
          this.dragging === !1 && this.select(e);
        }
        move(e) {
          if (e.buttons == 0) return this.destroy();
          if (
            this.dragging ||
            (this.dragging == null && jr(this.startEvent, e) < 10)
          )
            return;
          this.select((this.lastEvent = e));
          let t = 0,
            n = 0,
            r = 0,
            i = 0,
            a = this.view.win.innerWidth,
            o = this.view.win.innerHeight;
          (this.scrollParents.x &&
            ({ left: r, right: a } =
              this.scrollParents.x.getBoundingClientRect()),
            this.scrollParents.y &&
              ({ top: i, bottom: o } =
                this.scrollParents.y.getBoundingClientRect()));
          let s = Hn(this.view);
          (e.clientX - s.left <= r + Oo
            ? (t = -Ar(r - e.clientX))
            : e.clientX + s.right >= a - Oo && (t = Ar(e.clientX - a)),
            e.clientY - s.top <= i + Oo
              ? (n = -Ar(i - e.clientY))
              : e.clientY + s.bottom >= o - Oo && (n = Ar(e.clientY - o)),
            this.setScrollSpeed(t, n));
        }
        up(e) {
          (this.dragging ?? this.select(this.lastEvent),
            this.dragging || e.preventDefault(),
            this.destroy());
        }
        destroy() {
          this.setScrollSpeed(0, 0);
          let e = this.view.contentDOM.ownerDocument;
          (e.removeEventListener(`mousemove`, this.move),
            e.removeEventListener(`mouseup`, this.up),
            (this.view.inputState.mouseSelection =
              this.view.inputState.draggedContent =
                null));
        }
        setScrollSpeed(e, t) {
          ((this.scrollSpeed = { x: e, y: t }),
            e || t
              ? this.scrolling < 0 &&
                (this.scrolling = setInterval(() => this.scroll(), 50))
              : this.scrolling > -1 &&
                (clearInterval(this.scrolling), (this.scrolling = -1)));
        }
        scroll() {
          let { x: e, y: t } = this.scrollSpeed;
          (e &&
            this.scrollParents.x &&
            ((this.scrollParents.x.scrollLeft += e), (e = 0)),
            t &&
              this.scrollParents.y &&
              ((this.scrollParents.y.scrollTop += t), (t = 0)),
            (e || t) && this.view.win.scrollBy(e, t),
            this.dragging === !1 && this.select(this.lastEvent));
        }
        select(e) {
          let { view: t } = this,
            n = mr(this.atoms, this.style.get(e, this.extend, this.multiple));
          ((this.mustSelect ||
            !n.eq(t.state.selection, this.dragging === !1)) &&
            this.view.dispatch({ selection: n, userEvent: `select.pointer` }),
            (this.mustSelect = !1));
        }
        update(e) {
          e.transactions.some((e) => e.isUserEvent(`input.type`))
            ? this.destroy()
            : this.style.update(e) &&
              setTimeout(() => this.select(this.lastEvent), 20);
        }
      }),
      (q = Object.create(null)),
      (J = Object.create(null)),
      (Ao = (F.ie && F.ie_version < 15) || (F.ios && F.webkit_version < 604)),
      (J.scroll = (e) => {
        let t = e.inputState;
        ((t.lastScrollTop = e.scrollDOM.scrollTop),
          (t.lastScrollLeft = e.scrollDOM.scrollLeft),
          F.ios && !t.touchActive && (t.lastIOSMomentumScroll = Date.now()));
      }),
      (J.wheel = J.mousewheel =
        (e) => {
          e.inputState.lastWheelEvent = Date.now();
        }),
      (q.keydown = (e, t) => (
        e.inputState.setSelectionOrigin(`select`),
        t.keyCode == 27 &&
          e.inputState.tabFocusMode != 0 &&
          (e.inputState.tabFocusMode = Date.now() + 2e3),
        !1
      )),
      (J.touchstart = (e, t) => {
        let n = e.inputState,
          r = t.targetTouches[0];
        ((n.touchActive = !0),
          (n.lastTouchTime = Date.now()),
          r && ((n.lastTouchX = r.clientX), (n.lastTouchY = r.clientY)),
          n.setSelectionOrigin(`select.pointer`));
      }),
      (J.touchmove = (e) => {
        e.inputState.setSelectionOrigin(`select.pointer`);
      }),
      (J.touchend = (e, t) => {
        e.inputState.touchActive = !1;
      }),
      (q.mousedown = (e, t) => {
        if ((e.observer.flush(), e.inputState.lastTouchTime > Date.now() - 2e3))
          return !1;
        let n = null;
        for (let r of e.state.facet(Sa)) if (((n = r(e, t)), n)) break;
        if ((!n && t.button == 0 && (n = Vr(e, t)), n)) {
          let r = !e.hasFocus;
          (e.inputState.startMouseSelection(new ko(e, t, n, r)),
            r &&
              e.observer.ignore(() => {
                xn(e.contentDOM);
                let t = e.root.activeElement;
                t && !t.contains(e.contentDOM) && t.blur();
              }));
          let i = e.inputState.mouseSelection;
          if (i) return (i.start(t), i.dragging === !1);
        } else e.inputState.setSelectionOrigin(`select.pointer`);
        return !1;
      }),
      (jo = F.ie && F.ie_version <= 11),
      (Mo = null),
      (No = 0),
      (Po = 0),
      (q.dragstart = (e, t) => {
        let {
          selection: { main: n },
        } = e.state;
        if (t.target.draggable) {
          let r = e.docView.tile.nearest(t.target);
          if (r && r.isWidget()) {
            let e = r.posAtStart,
              t = e + r.length;
            (e >= n.to || t <= n.from) && (n = E.undirectionalRange(e, t));
          }
        }
        let { inputState: r } = e;
        return (
          r.mouseSelection && (r.mouseSelection.dragging = !0),
          (r.draggedContent = n),
          t.dataTransfer &&
            (t.dataTransfer.setData(
              `Text`,
              Lr(e.state, Oa, e.state.sliceDoc(n.from, n.to)),
            ),
            (t.dataTransfer.effectAllowed = `copyMove`)),
          !1
        );
      }),
      (q.dragend = (e) => ((e.inputState.draggedContent = null), !1)),
      (q.drop = (e, t) => {
        if (!t.dataTransfer) return !1;
        if (e.state.readOnly) return !0;
        let n = t.dataTransfer.files;
        if (n && n.length) {
          let r = Array(n.length),
            i = 0,
            a = () => {
              ++i == n.length &&
                Ur(
                  e,
                  t,
                  r.filter((e) => e != null).join(e.state.lineBreak),
                  !1,
                );
            };
          for (let e = 0; e < n.length; e++) {
            let t = new FileReader();
            ((t.onerror = a),
              (t.onload = () => {
                (/[\x00-\x08\x0e-\x1f]{2}/.test(t.result) || (r[e] = t.result),
                  a());
              }),
              t.readAsText(n[e]));
          }
          return !0;
        }
        {
          let n = t.dataTransfer.getData(`Text`);
          if (n) return (Ur(e, t, n, !0), !0);
        }
        return !1;
      }),
      (q.paste = (e, t) => {
        if (e.state.readOnly) return !0;
        e.observer.flush();
        let n = Ao ? null : t.clipboardData;
        return n
          ? (Rr(e, n.getData(`text/plain`) || n.getData(`text/uri-list`)), !0)
          : (Ir(e), !1);
      }),
      (Fo = null),
      (q.copy = q.cut =
        (e, t) => {
          if (!ln(e.contentDOM, e.observer.selectionRange)) return !1;
          let { text: n, ranges: r, linewise: i } = Gr(e.state);
          if (!n && !i) return !1;
          ((Fo = i ? n : null),
            t.type == `cut` &&
              !e.state.readOnly &&
              e.dispatch({
                changes: r,
                scrollIntoView: !0,
                userEvent: `delete.cut`,
              }));
          let a = Ao ? null : t.clipboardData;
          return a
            ? (a.clearData(), a.setData(`text/plain`, n), !0)
            : (Wr(e, n), !1);
        }),
      (Io = Dt.define()),
      (J.focus = (e) => {
        ((e.inputState.lastFocusTime = Date.now()),
          !e.scrollDOM.scrollTop &&
            (e.inputState.lastScrollTop || e.inputState.lastScrollLeft) &&
            ((e.scrollDOM.scrollTop = e.inputState.lastScrollTop),
            (e.scrollDOM.scrollLeft = e.inputState.lastScrollLeft)),
          qr(e));
      }),
      (J.blur = (e) => {
        (e.observer.clearSelectionRange(), qr(e));
      }),
      (J.compositionstart = J.compositionupdate =
        (e) => {
          e.observer.editContext ||
            (e.inputState.compositionFirstChange ??
              (e.inputState.compositionFirstChange = !0),
            e.inputState.composing < 0 && (e.inputState.composing = 0));
        }),
      (J.compositionend = (e) => {
        e.observer.editContext ||
          ((e.inputState.composing = -1),
          (e.inputState.compositionEndedAt = Date.now()),
          (e.inputState.compositionPendingKey = !0),
          (e.inputState.compositionPendingChange =
            e.observer.pendingRecords().length > 0),
          (e.inputState.compositionFirstChange = null),
          F.chrome && F.android
            ? e.observer.flushSoon()
            : e.inputState.compositionPendingChange
              ? Promise.resolve().then(() => e.observer.flush())
              : setTimeout(() => {
                  e.inputState.composing < 0 &&
                    e.docView.hasComposition &&
                    e.update([]);
                }, 50));
      }),
      (J.contextmenu = (e) => {
        e.inputState.lastContextMenu = Date.now();
      }),
      (q.beforeinput = (e, t) => {
        if (
          ((t.inputType == `insertText` ||
            t.inputType == `insertCompositionText`) &&
            ((e.inputState.insertingText = t.data),
            (e.inputState.insertingTextAt = Date.now())),
          t.inputType == `insertReplacementText` && e.observer.editContext)
        ) {
          let n = t.dataTransfer?.getData(`text/plain`),
            r = t.getTargetRanges();
          if (n && r.length) {
            let t = r[0];
            return (
              xr(
                e,
                {
                  from: e.posAtDOM(t.startContainer, t.startOffset),
                  to: e.posAtDOM(t.endContainer, t.endOffset),
                  insert: e.state.toText(n),
                },
                null,
              ),
              !0
            );
          }
        }
        let n;
        if (
          F.chrome &&
          F.android &&
          (n = To.find((e) => e.inputType == t.inputType)) &&
          (e.observer.delayAndroidKey(n.key, n.keyCode),
          n.key == `Backspace` || n.key == `Delete`)
        ) {
          let t = window.visualViewport?.height || 0;
          setTimeout(() => {
            (window.visualViewport?.height || 0) > t + 10 &&
              e.hasFocus &&
              (e.contentDOM.blur(), e.focus());
          }, 100);
        }
        return (
          F.ios &&
            t.inputType == `deleteContentForward` &&
            e.observer.flushSoon(),
          F.safari &&
            t.inputType == `insertText` &&
            e.inputState.composing >= 0 &&
            setTimeout(() => J.compositionend(e, t), 20),
          !1
        );
      }),
      (Lo = new Set()),
      (Ro = [`pre-wrap`, `normal`, `pre-line`, `break-spaces`]),
      (zo = !1),
      (Bo = class {
        constructor(e) {
          ((this.lineWrapping = e),
            (this.doc = S.empty),
            (this.heightSamples = {}),
            (this.lineHeight = 14),
            (this.charWidth = 7),
            (this.textHeight = 14),
            (this.lineLength = 30));
        }
        heightForGap(e, t) {
          let n = this.doc.lineAt(t).number - this.doc.lineAt(e).number + 1;
          return (
            this.lineWrapping &&
              (n += Math.max(
                0,
                Math.ceil(
                  (t - e - n * this.lineLength * 0.5) / this.lineLength,
                ),
              )),
            this.lineHeight * n
          );
        }
        heightForLine(e) {
          return this.lineWrapping
            ? (1 +
                Math.max(
                  0,
                  Math.ceil(
                    (e - this.lineLength) / Math.max(1, this.lineLength - 5),
                  ),
                )) *
                this.lineHeight
            : this.lineHeight;
        }
        setDoc(e) {
          return ((this.doc = e), this);
        }
        mustRefreshForWrapping(e) {
          return Ro.indexOf(e) > -1 != this.lineWrapping;
        }
        mustRefreshForHeights(e) {
          let t = !1;
          for (let n = 0; n < e.length; n++) {
            let r = e[n];
            r < 0
              ? n++
              : this.heightSamples[Math.floor(r * 10)] ||
                ((t = !0), (this.heightSamples[Math.floor(r * 10)] = !0));
          }
          return t;
        }
        refresh(e, t, n, r, i, a) {
          let o = Ro.indexOf(e) > -1,
            s = Math.abs(t - this.lineHeight) > 0.3 || this.lineWrapping != o;
          if (
            ((this.lineWrapping = o),
            (this.lineHeight = t),
            (this.charWidth = n),
            (this.textHeight = r),
            (this.lineLength = i),
            s)
          ) {
            this.heightSamples = {};
            for (let e = 0; e < a.length; e++) {
              let t = a[e];
              t < 0 ? e++ : (this.heightSamples[Math.floor(t * 10)] = !0);
            }
          }
          return s;
        }
      }),
      (Vo = class {
        constructor(e, t) {
          ((this.from = e), (this.heights = t), (this.index = 0));
        }
        get more() {
          return this.index < this.heights.length;
        }
      }),
      (Ho = class e {
        constructor(e, t, n, r, i) {
          ((this.from = e),
            (this.length = t),
            (this.top = n),
            (this.height = r),
            (this._content = i));
        }
        get type() {
          return typeof this._content == `number`
            ? L.Text
            : Array.isArray(this._content)
              ? this._content
              : this._content.type;
        }
        get to() {
          return this.from + this.length;
        }
        get bottom() {
          return this.top + this.height;
        }
        get widget() {
          return this._content instanceof sa ? this._content.widget : null;
        }
        get widgetLineBreaks() {
          return typeof this._content == `number` ? this._content : 0;
        }
        join(t) {
          let n = (
            Array.isArray(this._content) ? this._content : [this]
          ).concat(Array.isArray(t._content) ? t._content : [t]);
          return new e(
            this.from,
            this.length + t.length,
            this.top,
            this.height + t.height,
            n,
          );
        }
      }),
      (Y = (function (e) {
        return (
          (e[(e.ByPos = 0)] = `ByPos`),
          (e[(e.ByHeight = 1)] = `ByHeight`),
          (e[(e.ByPosNoHeight = 2)] = `ByPosNoHeight`),
          e
        );
      })((Y ||= {}))),
      (Uo = 0.001),
      (X = class e {
        constructor(e, t, n = 2) {
          ((this.length = e), (this.height = t), (this.flags = n));
        }
        get outdated() {
          return (this.flags & 2) > 0;
        }
        set outdated(e) {
          this.flags = (e ? 2 : 0) | (this.flags & -3);
        }
        setHeight(e) {
          this.height != e &&
            (Math.abs(this.height - e) > Uo && (zo = !0), (this.height = e));
        }
        replace(t, n, r) {
          return e.of(r);
        }
        decomposeLeft(e, t) {
          t.push(this);
        }
        decomposeRight(e, t) {
          t.push(this);
        }
        applyChanges(e, t, n, r) {
          let i = this,
            a = n.doc;
          for (let o = r.length - 1; o >= 0; o--) {
            let { fromA: s, toA: c, fromB: l, toB: u } = r[o],
              d = i.lineAt(s, Y.ByPosNoHeight, n.setDoc(t), 0, 0),
              f = d.to >= c ? d : i.lineAt(c, Y.ByPosNoHeight, n, 0, 0);
            for (u += f.to - c, c = f.to; o > 0 && d.from <= r[o - 1].toA; )
              ((s = r[o - 1].fromA),
                (l = r[o - 1].fromB),
                o--,
                s < d.from && (d = i.lineAt(s, Y.ByPosNoHeight, n, 0, 0)));
            ((l += d.from - s), (s = d.from));
            let p = Yo.build(n.setDoc(a), e, l, u);
            i = Xr(i, i.replace(s, c, p));
          }
          return i.updateHeight(n, 0);
        }
        static empty() {
          return new Z(0, 0, 0);
        }
        static of(t) {
          if (t.length == 1) return t[0];
          let n = 0,
            r = t.length,
            i = 0,
            a = 0;
          for (;;)
            if (n == r) {
              if (i > a * 2) {
                let e = t[n - 1];
                (e.break
                  ? t.splice(--n, 1, e.left, null, e.right)
                  : t.splice(--n, 1, e.left, e.right),
                  (r += 1 + e.break),
                  (i -= e.size));
              } else if (a > i * 2) {
                let e = t[r];
                (e.break
                  ? t.splice(r, 1, e.left, null, e.right)
                  : t.splice(r, 1, e.left, e.right),
                  (r += 2 + e.break),
                  (a -= e.size));
              } else break;
            } else if (i < a) {
              let e = t[n++];
              e && (i += e.size);
            } else {
              let e = t[--r];
              e && (a += e.size);
            }
          let o = 0;
          return (
            t[n - 1] == null ? ((o = 1), n--) : (t[n] ?? ((o = 1), r++)),
            new qo(e.of(t.slice(0, n)), o, e.of(t.slice(r)))
          );
        }
      }),
      (X.prototype.size = 1),
      (Wo = R.replace({})),
      (Go = class extends X {
        constructor(e, t, n) {
          (super(e, t), (this.deco = n), (this.spaceAbove = 0));
        }
        mainBlock(e, t) {
          return new Ho(
            t,
            this.length,
            e + this.spaceAbove,
            this.height - this.spaceAbove,
            this.deco || 0,
          );
        }
        blockAt(e, t, n, r) {
          return this.spaceAbove && e < n + this.spaceAbove
            ? new Ho(r, 0, n, this.spaceAbove, Wo)
            : this.mainBlock(n, r);
        }
        lineAt(e, t, n, r, i) {
          let a = this.mainBlock(r, i);
          return this.spaceAbove ? this.blockAt(0, n, r, i).join(a) : a;
        }
        forEachLine(e, t, n, r, i, a) {
          e <= i + this.length && t >= i && a(this.lineAt(0, Y.ByPos, n, r, i));
        }
        setMeasuredHeight(e) {
          let t = e.heights[e.index++];
          (t < 0
            ? ((this.spaceAbove = -t), (t = e.heights[e.index++]))
            : (this.spaceAbove = 0),
            this.setHeight(t));
        }
        updateHeight(e, t = 0, n = !1, r) {
          return (
            r && r.from <= t && r.more && this.setMeasuredHeight(r),
            (this.outdated = !1),
            this
          );
        }
        toString() {
          return `block(${this.length})`;
        }
      }),
      (Z = class e extends Go {
        constructor(e, t, n) {
          (super(e, t, null),
            (this.collapsed = 0),
            (this.widgetHeight = 0),
            (this.breaks = 0),
            (this.spaceAbove = n));
        }
        mainBlock(e, t) {
          return new Ho(
            t,
            this.length,
            e + this.spaceAbove,
            this.height - this.spaceAbove,
            this.breaks,
          );
        }
        replace(t, n, r) {
          let i = r[0];
          return r.length == 1 &&
            (i instanceof e || (i instanceof Ko && i.flags & 4)) &&
            Math.abs(this.length - i.length) < 10
            ? (i instanceof Ko
                ? (i = new e(i.length, this.height, this.spaceAbove))
                : (i.height = this.height),
              this.outdated || (i.outdated = !1),
              i)
            : X.of(r);
        }
        updateHeight(e, t = 0, n = !1, r) {
          return (
            r && r.from <= t && r.more
              ? this.setMeasuredHeight(r)
              : (n || this.outdated) &&
                ((this.spaceAbove = 0),
                this.setHeight(
                  Math.max(
                    this.widgetHeight,
                    e.heightForLine(this.length - this.collapsed),
                  ) +
                    this.breaks * e.lineHeight,
                )),
            (this.outdated = !1),
            this
          );
        }
        toString() {
          return `line(${this.length}${this.collapsed ? -this.collapsed : ``}${this.widgetHeight ? `:` + this.widgetHeight : ``})`;
        }
      }),
      (Ko = class e extends X {
        constructor(e) {
          super(e, 0);
        }
        heightMetrics(e, t) {
          let n = e.doc.lineAt(t).number,
            r = e.doc.lineAt(t + this.length).number,
            i = r - n + 1,
            a,
            o = 0;
          if (e.lineWrapping) {
            let t = Math.min(this.height, e.lineHeight * i);
            ((a = t / i),
              this.length > i + 1 &&
                (o = (this.height - t) / (this.length - i - 1)));
          } else a = this.height / i;
          return { firstLine: n, lastLine: r, perLine: a, perChar: o };
        }
        blockAt(e, t, n, r) {
          let {
            firstLine: i,
            lastLine: a,
            perLine: o,
            perChar: s,
          } = this.heightMetrics(t, r);
          if (t.lineWrapping) {
            let i =
                r +
                (e < t.lineHeight
                  ? 0
                  : Math.round(
                      Math.max(0, Math.min(1, (e - n) / this.height)) *
                        this.length,
                    )),
              a = t.doc.lineAt(i),
              c = o + a.length * s,
              l = Math.max(n, e - c / 2);
            return new Ho(a.from, a.length, l, c, 0);
          }
          {
            let r = Math.max(0, Math.min(a - i, Math.floor((e - n) / o))),
              { from: s, length: c } = t.doc.line(i + r);
            return new Ho(s, c, n + o * r, o, 0);
          }
        }
        lineAt(e, t, n, r, i) {
          if (t == Y.ByHeight) return this.blockAt(e, n, r, i);
          if (t == Y.ByPosNoHeight) {
            let { from: t, to: r } = n.doc.lineAt(e);
            return new Ho(t, r - t, 0, 0, 0);
          }
          let {
              firstLine: a,
              perLine: o,
              perChar: s,
            } = this.heightMetrics(n, i),
            c = n.doc.lineAt(e),
            l = o + c.length * s,
            u = c.number - a,
            d = r + o * u + s * (c.from - i - u);
          return new Ho(
            c.from,
            c.length,
            Math.max(r, Math.min(d, r + this.height - l)),
            l,
            0,
          );
        }
        forEachLine(e, t, n, r, i, a) {
          ((e = Math.max(e, i)), (t = Math.min(t, i + this.length)));
          let {
            firstLine: o,
            perLine: s,
            perChar: c,
          } = this.heightMetrics(n, i);
          for (let l = e, u = r; l <= t; ) {
            let t = n.doc.lineAt(l);
            if (l == e) {
              let n = t.number - o;
              u += s * n + c * (e - i - n);
            }
            let r = s + c * t.length;
            (a(new Ho(t.from, t.length, u, r, 0)), (u += r), (l = t.to + 1));
          }
        }
        replace(t, n, r) {
          let i = this.length - n;
          if (i > 0) {
            let t = r[r.length - 1];
            t instanceof e
              ? (r[r.length - 1] = new e(t.length + i))
              : r.push(null, new e(i - 1));
          }
          if (t > 0) {
            let n = r[0];
            n instanceof e
              ? (r[0] = new e(t + n.length))
              : r.unshift(new e(t - 1), null);
          }
          return X.of(r);
        }
        decomposeLeft(t, n) {
          n.push(new e(t - 1), null);
        }
        decomposeRight(t, n) {
          n.push(null, new e(this.length - t - 1));
        }
        updateHeight(t, n = 0, r = !1, i) {
          let a = n + this.length;
          if (i && i.from <= n + this.length && i.more) {
            let r = [],
              o = Math.max(n, i.from),
              s = -1;
            for (
              i.from > n && r.push(new e(i.from - n - 1).updateHeight(t, n));
              o <= a && i.more;

            ) {
              let e = t.doc.lineAt(o).length;
              r.length && r.push(null);
              let n = i.heights[i.index++],
                a = 0;
              (n < 0 && ((a = -n), (n = i.heights[i.index++])),
                s == -1 ? (s = n) : Math.abs(n - s) >= Uo && (s = -2));
              let c = new Z(e, n, a);
              ((c.outdated = !1), r.push(c), (o += e + 1));
            }
            o <= a && r.push(null, new e(a - o).updateHeight(t, o));
            let c = X.of(r);
            return (
              (s < 0 ||
                Math.abs(c.height - this.height) >= Uo ||
                Math.abs(s - this.heightMetrics(t, n).perLine) >= Uo) &&
                (zo = !0),
              Xr(this, c)
            );
          }
          return (
            (r || this.outdated) &&
              (this.setHeight(t.heightForGap(n, n + this.length)),
              (this.outdated = !1)),
            this
          );
        }
        toString() {
          return `gap(${this.length})`;
        }
      }),
      (qo = class extends X {
        constructor(e, t, n) {
          (super(
            e.length + t + n.length,
            e.height + n.height,
            t | (e.outdated || n.outdated ? 2 : 0),
          ),
            (this.left = e),
            (this.right = n),
            (this.size = e.size + n.size));
        }
        get break() {
          return this.flags & 1;
        }
        blockAt(e, t, n, r) {
          let i = n + this.left.height;
          return e < i
            ? this.left.blockAt(e, t, n, r)
            : this.right.blockAt(e, t, i, r + this.left.length + this.break);
        }
        lineAt(e, t, n, r, i) {
          let a = r + this.left.height,
            o = i + this.left.length + this.break,
            s = t == Y.ByHeight ? e < a : e < o,
            c = s
              ? this.left.lineAt(e, t, n, r, i)
              : this.right.lineAt(e, t, n, a, o);
          if (this.break || (s ? c.to < o : c.from > o)) return c;
          let l = t == Y.ByPosNoHeight ? Y.ByPosNoHeight : Y.ByPos;
          return s
            ? c.join(this.right.lineAt(o, l, n, a, o))
            : this.left.lineAt(o, l, n, r, i).join(c);
        }
        forEachLine(e, t, n, r, i, a) {
          let o = r + this.left.height,
            s = i + this.left.length + this.break;
          if (this.break)
            (e < s && this.left.forEachLine(e, t, n, r, i, a),
              t >= s && this.right.forEachLine(e, t, n, o, s, a));
          else {
            let c = this.lineAt(s, Y.ByPos, n, r, i);
            (e < c.from && this.left.forEachLine(e, c.from - 1, n, r, i, a),
              c.to >= e && c.from <= t && a(c),
              t > c.to && this.right.forEachLine(c.to + 1, t, n, o, s, a));
          }
        }
        replace(e, t, n) {
          let r = this.left.length + this.break;
          if (t < r)
            return this.balanced(this.left.replace(e, t, n), this.right);
          if (e > this.left.length)
            return this.balanced(
              this.left,
              this.right.replace(e - r, t - r, n),
            );
          let i = [];
          e > 0 && this.decomposeLeft(e, i);
          let a = i.length;
          for (let e of n) i.push(e);
          if ((e > 0 && Zr(i, a - 1), t < this.length)) {
            let e = i.length;
            (this.decomposeRight(t, i), Zr(i, e));
          }
          return X.of(i);
        }
        decomposeLeft(e, t) {
          let n = this.left.length;
          if (e <= n) return this.left.decomposeLeft(e, t);
          (t.push(this.left),
            this.break && (n++, e >= n && t.push(null)),
            e > n && this.right.decomposeLeft(e - n, t));
        }
        decomposeRight(e, t) {
          let n = this.left.length,
            r = n + this.break;
          if (e >= r) return this.right.decomposeRight(e - r, t);
          (e < n && this.left.decomposeRight(e, t),
            this.break && e < r && t.push(null),
            t.push(this.right));
        }
        balanced(e, t) {
          return e.size > 2 * t.size || t.size > 2 * e.size
            ? X.of(this.break ? [e, null, t] : [e, t])
            : ((this.left = Xr(this.left, e)),
              (this.right = Xr(this.right, t)),
              this.setHeight(e.height + t.height),
              (this.outdated = e.outdated || t.outdated),
              (this.size = e.size + t.size),
              (this.length = e.length + this.break + t.length),
              this);
        }
        updateHeight(e, t = 0, n = !1, r) {
          let { left: i, right: a } = this,
            o = t + i.length + this.break,
            s = null;
          return (
            r && r.from <= t + i.length && r.more
              ? (s = i = i.updateHeight(e, t, n, r))
              : i.updateHeight(e, t, n),
            r && r.from <= o + a.length && r.more
              ? (s = a = a.updateHeight(e, o, n, r))
              : a.updateHeight(e, o, n),
            s
              ? this.balanced(i, a)
              : ((this.height = this.left.height + this.right.height),
                (this.outdated = !1),
                this)
          );
        }
        toString() {
          return this.left + (this.break ? ` ` : `-`) + this.right;
        }
      }),
      (Jo = 5),
      (Yo = class e {
        constructor(e, t) {
          ((this.pos = e),
            (this.oracle = t),
            (this.nodes = []),
            (this.lineStart = -1),
            (this.lineEnd = -1),
            (this.covering = null),
            (this.writtenTo = e));
        }
        get isCovered() {
          return (
            this.covering && this.nodes[this.nodes.length - 1] == this.covering
          );
        }
        span(e, t) {
          if (this.lineStart > -1) {
            let e = Math.min(t, this.lineEnd),
              n = this.nodes[this.nodes.length - 1];
            (n instanceof Z
              ? (n.length += e - this.pos)
              : (e > this.pos || !this.isCovered) &&
                this.nodes.push(new Z(e - this.pos, -1, 0)),
              (this.writtenTo = e),
              t > e &&
                (this.nodes.push(null),
                this.writtenTo++,
                (this.lineStart = -1)));
          }
          this.pos = t;
        }
        point(e, t, n) {
          if (e < t || n.heightRelevant) {
            let r = n.widget ? n.widget.estimatedHeight : 0,
              i = n.widget ? n.widget.lineBreaks : 0;
            r < 0 && (r = this.oracle.lineHeight);
            let a = t - e;
            n.block
              ? this.addBlock(new Go(a, r, n))
              : (a || i || r >= Jo) && this.addLineDeco(r, i, a);
          } else t > e && this.span(e, t);
          this.lineEnd > -1 &&
            this.lineEnd < this.pos &&
            (this.lineEnd = this.oracle.doc.lineAt(this.pos).to);
        }
        enterLine() {
          if (this.lineStart > -1) return;
          let { from: e, to: t } = this.oracle.doc.lineAt(this.pos);
          ((this.lineStart = e),
            (this.lineEnd = t),
            this.writtenTo < e &&
              ((this.writtenTo < e - 1 ||
                this.nodes[this.nodes.length - 1] == null) &&
                this.nodes.push(this.blankContent(this.writtenTo, e - 1)),
              this.nodes.push(null)),
            this.pos > e && this.nodes.push(new Z(this.pos - e, -1, 0)),
            (this.writtenTo = this.pos));
        }
        blankContent(e, t) {
          let n = new Ko(t - e);
          return (this.oracle.doc.lineAt(e).to == t && (n.flags |= 4), n);
        }
        ensureLine() {
          this.enterLine();
          let e = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
          if (e instanceof Z) return e;
          let t = new Z(0, -1, 0);
          return (this.nodes.push(t), t);
        }
        addBlock(e) {
          this.enterLine();
          let t = e.deco;
          (t && t.startSide > 0 && !this.isCovered && this.ensureLine(),
            this.nodes.push(e),
            (this.writtenTo = this.pos += e.length),
            t && t.endSide > 0 && (this.covering = e));
        }
        addLineDeco(e, t, n) {
          let r = this.ensureLine();
          ((r.length += n),
            (r.collapsed += n),
            (r.widgetHeight = Math.max(r.widgetHeight, e)),
            (r.breaks += t),
            (this.writtenTo = this.pos += n));
        }
        finish(e) {
          let t =
            this.nodes.length == 0 ? null : this.nodes[this.nodes.length - 1];
          this.lineStart > -1 && !(t instanceof Z) && !this.isCovered
            ? this.nodes.push(new Z(0, -1, 0))
            : (this.writtenTo < this.pos || t == null) &&
              this.nodes.push(this.blankContent(this.writtenTo, this.pos));
          let n = e;
          for (let e of this.nodes)
            (e instanceof Z && e.updateHeight(this.oracle, n),
              (n += e ? e.length : 1));
          return this.nodes;
        }
        static build(t, n, r, i) {
          let a = new e(r, t);
          return (M.spans(n, r, i, a, 0), a.finish(r));
        }
      }),
      (Xo = class {
        constructor() {
          this.changes = [];
        }
        compareRange() {}
        comparePoint(e, t, n, r) {
          (e < t || (n && n.heightRelevant) || (r && r.heightRelevant)) &&
            on(e, t, this.changes, 5);
        }
      }),
      (Zo = class {
        constructor(e, t, n, r) {
          ((this.from = e),
            (this.to = t),
            (this.size = n),
            (this.displaySize = r));
        }
        static same(e, t) {
          if (e.length != t.length) return !1;
          for (let n = 0; n < e.length; n++) {
            let r = e[n],
              i = t[n];
            if (r.from != i.from || r.to != i.to || r.size != i.size) return !1;
          }
          return !0;
        }
        draw(e, t) {
          return R.replace({
            widget: new Qo(this.displaySize * (t ? e.scaleY : e.scaleX), t),
          }).range(this.from, this.to);
        }
      }),
      (Qo = class extends I {
        constructor(e, t) {
          (super(), (this.size = e), (this.vertical = t));
        }
        eq(e) {
          return e.size == this.size && e.vertical == this.vertical;
        }
        toDOM() {
          let e = document.createElement(`div`);
          return (
            this.vertical
              ? (e.style.height = this.size + `px`)
              : ((e.style.width = this.size + `px`),
                (e.style.height = `2px`),
                (e.style.display = `inline-block`)),
            e
          );
        }
        get estimatedHeight() {
          return this.vertical ? this.size : -1;
        }
      }),
      ($o = class {
        constructor(e, t) {
          ((this.view = e),
            (this.state = t),
            (this.pixelViewport = {
              left: 0,
              right: window.innerWidth,
              top: 0,
              bottom: 0,
            }),
            (this.inView = !0),
            (this.paddingTop = 0),
            (this.paddingBottom = 0),
            (this.contentDOMWidth = 0),
            (this.contentDOMHeight = 0),
            (this.editorHeight = 0),
            (this.editorWidth = 0),
            (this.scaleX = 1),
            (this.scaleY = 1),
            (this.scrollOffset = 0),
            (this.scrolledToBottom = !1),
            (this.scrollAnchorPos = 0),
            (this.scrollAnchorHeight = -1),
            (this.scaler = ts),
            (this.scrollTarget = null),
            (this.printing = !1),
            (this.mustMeasureContent = !0),
            (this.defaultTextDirection = z.LTR),
            (this.visibleRanges = []),
            (this.mustEnforceCursorAssoc = !1));
          let n = t
            .facet(Ba)
            .some(
              (e) => typeof e != `function` && e.class == `cm-lineWrapping`,
            );
          ((this.heightOracle = new Bo(n)),
            (this.stateDeco = oi(t)),
            (this.heightMap = X.empty().applyChanges(
              this.stateDeco,
              S.empty,
              this.heightOracle.setDoc(t.doc),
              [new Ja(0, 0, 0, t.doc.length)],
            )));
          for (
            let e = 0;
            e < 2 &&
            ((this.viewport = this.getViewport(0, null)),
            this.updateForViewport());
            e++
          );
          (this.updateViewportLines(),
            (this.lineGaps = this.ensureLineGaps([])),
            (this.lineGapDeco = R.set(
              this.lineGaps.map((e) => e.draw(this, !1)),
            )),
            (this.scrollParent = e.scrollDOM),
            this.computeVisibleRanges());
        }
        updateForViewport() {
          let e = [this.viewport],
            { main: t } = this.state.selection;
          for (let n = 0; n <= 1; n++) {
            let r = n ? t.head : t.anchor;
            if (!e.some(({ from: e, to: t }) => r >= e && r <= t)) {
              let { from: t, to: n } = this.lineBlockAt(r);
              e.push(new es(t, n));
            }
          }
          return (
            (this.viewports = e.sort((e, t) => e.from - t.from)),
            this.updateScaler()
          );
        }
        updateScaler() {
          let e = this.scaler;
          return (
            (this.scaler =
              this.heightMap.height <= 7e6
                ? ts
                : new ns(this.heightOracle, this.heightMap, this.viewports)),
            e.eq(this.scaler) ? 0 : 2
          );
        }
        updateViewportLines() {
          ((this.viewportLines = []),
            this.heightMap.forEachLine(
              this.viewport.from,
              this.viewport.to,
              this.heightOracle.setDoc(this.state.doc),
              0,
              0,
              (e) => {
                this.viewportLines.push(si(e, this.scaler));
              },
            ));
        }
        update(e, t = null) {
          this.state = e.state;
          let n = this.stateDeco;
          this.stateDeco = oi(this.state);
          let r = e.changedRanges,
            i = Ja.extendWithRanges(
              r,
              Qr(
                n,
                this.stateDeco,
                e ? e.changes : T.empty(this.state.doc.length),
              ),
            ),
            a = this.heightMap.height,
            o = this.scrolledToBottom
              ? null
              : this.scrollAnchorAt(this.scrollOffset);
          (Yr(),
            (this.heightMap = this.heightMap.applyChanges(
              this.stateDeco,
              e.startState.doc,
              this.heightOracle.setDoc(this.state.doc),
              i,
            )),
            (this.heightMap.height != a || zo) && (e.flags |= 2),
            o
              ? ((this.scrollAnchorPos = e.changes.mapPos(o.from, -1)),
                (this.scrollAnchorHeight = o.top))
              : ((this.scrollAnchorPos = -1), (this.scrollAnchorHeight = a)));
          let s = i.length
            ? this.mapViewport(this.viewport, e.changes)
            : this.viewport;
          ((t && (t.range.head < s.from || t.range.head > s.to)) ||
            !this.viewportIsAppropriate(s)) &&
            (s = this.getViewport(0, t));
          let c = s.from != this.viewport.from || s.to != this.viewport.to;
          ((this.viewport = s),
            (e.flags |= this.updateForViewport()),
            (c || !e.changes.empty || e.flags & 2) &&
              this.updateViewportLines(),
            (this.lineGaps.length ||
              this.viewport.to - this.viewport.from > 4e3) &&
              this.updateLineGaps(
                this.ensureLineGaps(this.mapLineGaps(this.lineGaps, e.changes)),
              ),
            (e.flags |= this.computeVisibleRanges(e.changes)),
            t && (this.scrollTarget = t),
            !this.mustEnforceCursorAssoc &&
              (e.selectionSet || e.focusChanged) &&
              e.view.lineWrapping &&
              e.state.selection.main.empty &&
              e.state.selection.main.assoc &&
              !e.state.facet(Aa) &&
              (this.mustEnforceCursorAssoc = !0));
        }
        measure() {
          let { view: e } = this,
            t = e.contentDOM,
            n = window.getComputedStyle(t),
            r = this.heightOracle,
            i = n.whiteSpace;
          this.defaultTextDirection = n.direction == `rtl` ? z.RTL : z.LTR;
          let a =
              this.heightOracle.mustRefreshForWrapping(i) ||
              this.mustMeasureContent === `refresh`,
            o = t.getBoundingClientRect(),
            s =
              a || this.mustMeasureContent || this.contentDOMHeight != o.height;
          ((this.contentDOMHeight = o.height), (this.mustMeasureContent = !1));
          let c = 0,
            l = 0;
          if (o.width && o.height) {
            let { scaleX: e, scaleY: n } = vn(t, o);
            ((e > 0.005 && Math.abs(this.scaleX - e) > 0.005) ||
              (n > 0.005 && Math.abs(this.scaleY - n) > 0.005)) &&
              ((this.scaleX = e), (this.scaleY = n), (c |= 16), (a = s = !0));
          }
          let u = (parseInt(n.paddingTop) || 0) * this.scaleY,
            d = (parseInt(n.paddingBottom) || 0) * this.scaleY;
          ((this.paddingTop != u || this.paddingBottom != d) &&
            ((this.paddingTop = u), (this.paddingBottom = d), (c |= 18)),
            this.editorWidth != e.scrollDOM.clientWidth &&
              (r.lineWrapping && (s = !0),
              (this.editorWidth = e.scrollDOM.clientWidth),
              (c |= 16)));
          let f = bn(this.view.contentDOM, !1).y;
          f != this.scrollParent &&
            ((this.scrollParent = f),
            (this.scrollAnchorHeight = -1),
            (this.scrollOffset = 0));
          let p = this.getScrollOffset();
          (this.scrollOffset != p &&
            ((this.scrollAnchorHeight = -1), (this.scrollOffset = p)),
            (this.scrolledToBottom = En(this.scrollParent || e.win)));
          let m = (this.printing ? ti : $r)(t, this.paddingTop),
            h = m.top - this.pixelViewport.top,
            g = m.bottom - this.pixelViewport.bottom;
          this.pixelViewport = m;
          let _ =
            this.pixelViewport.bottom > this.pixelViewport.top &&
            this.pixelViewport.right > this.pixelViewport.left;
          if (
            (_ != this.inView && ((this.inView = _), _ && (s = !0)),
            !this.inView && !this.scrollTarget && !ei(e.dom))
          )
            return 0;
          let v = o.width;
          if (
            ((this.contentDOMWidth != v ||
              this.editorHeight != e.scrollDOM.clientHeight) &&
              ((this.contentDOMWidth = o.width),
              (this.editorHeight = e.scrollDOM.clientHeight),
              (c |= 16)),
            s)
          ) {
            let t = e.docView.measureVisibleLineHeights(this.viewport);
            if (
              (r.mustRefreshForHeights(t) && (a = !0),
              a ||
                (r.lineWrapping &&
                  Math.abs(v - this.contentDOMWidth) > r.charWidth))
            ) {
              let {
                lineHeight: n,
                charWidth: o,
                textHeight: s,
              } = e.docView.measureTextSize();
              ((a = n > 0 && r.refresh(i, n, o, s, Math.max(5, v / o), t)),
                a && ((e.docView.minWidth = 0), (c |= 16)));
            }
            (h > 0 && g > 0
              ? (l = Math.max(h, g))
              : h < 0 && g < 0 && (l = Math.min(h, g)),
              Yr());
            for (let n of this.viewports) {
              let i =
                n.from == this.viewport.from
                  ? t
                  : e.docView.measureVisibleLineHeights(n);
              this.heightMap = (
                a
                  ? X.empty().applyChanges(
                      this.stateDeco,
                      S.empty,
                      this.heightOracle,
                      [new Ja(0, 0, 0, e.state.doc.length)],
                    )
                  : this.heightMap
              ).updateHeight(r, 0, a, new Vo(n.from, i));
            }
            zo && (c |= 2);
          }
          let y =
            !this.viewportIsAppropriate(this.viewport, l) ||
            (this.scrollTarget &&
              (this.scrollTarget.range.head < this.viewport.from ||
                this.scrollTarget.range.head > this.viewport.to));
          return (
            y &&
              (c & 2 && (c |= this.updateScaler()),
              (this.viewport = this.getViewport(l, this.scrollTarget)),
              (c |= this.updateForViewport())),
            (c & 2 || y) && this.updateViewportLines(),
            (this.lineGaps.length ||
              this.viewport.to - this.viewport.from > 4e3) &&
              this.updateLineGaps(
                this.ensureLineGaps(a ? [] : this.lineGaps, e),
              ),
            (c |= this.computeVisibleRanges()),
            this.mustEnforceCursorAssoc &&
              ((this.mustEnforceCursorAssoc = !1),
              e.docView.enforceCursorAssoc()),
            c
          );
        }
        get visibleTop() {
          return this.scaler.fromDOM(this.pixelViewport.top);
        }
        get visibleBottom() {
          return this.scaler.fromDOM(this.pixelViewport.bottom);
        }
        getViewport(e, t) {
          let n = 0.5 - Math.max(-0.5, Math.min(0.5, e / 1e3 / 2)),
            r = this.heightMap,
            i = this.heightOracle,
            { visibleTop: a, visibleBottom: o } = this,
            s = new es(
              r.lineAt(a - n * 1e3, Y.ByHeight, i, 0, 0).from,
              r.lineAt(o + (1 - n) * 1e3, Y.ByHeight, i, 0, 0).to,
            );
          if (t) {
            let { head: e } = t.range;
            if (e < s.from || e > s.to) {
              let n = Math.min(
                  this.editorHeight,
                  this.pixelViewport.bottom - this.pixelViewport.top,
                ),
                a = r.lineAt(e, Y.ByPos, i, 0, 0),
                o;
              ((o =
                t.y == `center`
                  ? (a.top + a.bottom) / 2 - n / 2
                  : t.y == `start` || (t.y == `nearest` && e < s.from)
                    ? a.top
                    : a.bottom - n),
                (s = new es(
                  r.lineAt(o - 500, Y.ByHeight, i, 0, 0).from,
                  r.lineAt(o + n + 500, Y.ByHeight, i, 0, 0).to,
                )));
            }
          }
          return s;
        }
        mapViewport(e, t) {
          let n = t.mapPos(e.from, -1),
            r = t.mapPos(e.to, 1);
          return new es(
            this.heightMap.lineAt(n, Y.ByPos, this.heightOracle, 0, 0).from,
            this.heightMap.lineAt(r, Y.ByPos, this.heightOracle, 0, 0).to,
          );
        }
        viewportIsAppropriate({ from: e, to: t }, n = 0) {
          if (!this.inView) return !0;
          let { top: r } = this.heightMap.lineAt(
              e,
              Y.ByPos,
              this.heightOracle,
              0,
              0,
            ),
            { bottom: i } = this.heightMap.lineAt(
              t,
              Y.ByPos,
              this.heightOracle,
              0,
              0,
            ),
            { visibleTop: a, visibleBottom: o } = this;
          return (
            (e == 0 || r <= a - Math.max(10, Math.min(-n, 250))) &&
            (t == this.state.doc.length ||
              i >= o + Math.max(10, Math.min(n, 250))) &&
            r > a - 2e3 &&
            i < o + 2e3
          );
        }
        mapLineGaps(e, t) {
          if (!e.length || t.empty) return e;
          let n = [];
          for (let r of e)
            t.touchesRange(r.from, r.to) ||
              n.push(
                new Zo(t.mapPos(r.from), t.mapPos(r.to), r.size, r.displaySize),
              );
          return n;
        }
        ensureLineGaps(e, t) {
          let n = this.heightOracle.lineWrapping,
            r = n ? 1e4 : 2e3,
            i = r >> 1,
            a = r << 1;
          if (this.defaultTextDirection != z.LTR && !n) return [];
          let o = [],
            s = (r, a, c, l) => {
              if (a - r < i) return;
              let u = this.state.selection.main,
                d = [u.from];
              u.empty || d.push(u.to);
              for (let e of d)
                if (e > r && e < a) {
                  (s(r, e - 10, c, l), s(e + 10, a, c, l));
                  return;
                }
              let f = ai(
                e,
                (e) =>
                  e.from >= c.from &&
                  e.to <= c.to &&
                  Math.abs(e.from - r) < i &&
                  Math.abs(e.to - a) < i &&
                  !d.some((t) => e.from < t && e.to > t),
              );
              if (!f) {
                if (
                  a < c.to &&
                  t &&
                  n &&
                  t.visibleRanges.some((e) => e.from <= a && e.to >= a)
                ) {
                  let e = t.moveToLineBoundary(E.cursor(a), !1, !0).head;
                  e > r && (a = e);
                }
                let e = this.gapSize(c, r, a, l);
                f = new Zo(r, a, e, n || e < 2e6 ? e : 2e6);
              }
              o.push(f);
            },
            c = (t) => {
              if (t.length < a || t.type != L.Text) return;
              let i = ni(t.from, t.to, this.stateDeco);
              if (i.total < a) return;
              let o = this.scrollTarget ? this.scrollTarget.range.head : null,
                c,
                l;
              if (n) {
                let e =
                    (r / this.heightOracle.lineLength) *
                    this.heightOracle.lineHeight,
                  n,
                  a;
                if (o != null) {
                  let r = ii(i, o),
                    s =
                      ((this.visibleBottom - this.visibleTop) / 2 + e) /
                      t.height;
                  ((n = r - s), (a = r + s));
                } else
                  ((n = (this.visibleTop - t.top - e) / t.height),
                    (a = (this.visibleBottom - t.top + e) / t.height));
                ((c = ri(i, n)), (l = ri(i, a)));
              } else {
                let n = i.total * this.heightOracle.charWidth,
                  a = r * this.heightOracle.charWidth,
                  s = 0;
                if (n > 2e6)
                  for (let n of e)
                    n.from >= t.from &&
                      n.from < t.to &&
                      n.size != n.displaySize &&
                      n.from * this.heightOracle.charWidth + s <
                        this.pixelViewport.left &&
                      (s = n.size - n.displaySize);
                let u = this.pixelViewport.left + s,
                  d = this.pixelViewport.right + s,
                  f,
                  p;
                if (o != null) {
                  let e = ii(i, o),
                    t = ((d - u) / 2 + a) / n;
                  ((f = e - t), (p = e + t));
                } else ((f = (u - a) / n), (p = (d + a) / n));
                ((c = ri(i, f)), (l = ri(i, p)));
              }
              (c > t.from && s(t.from, c, t, i), l < t.to && s(l, t.to, t, i));
            };
          for (let e of this.viewportLines)
            Array.isArray(e.type) ? e.type.forEach(c) : c(e);
          return o;
        }
        gapSize(e, t, n, r) {
          let i = ii(r, n) - ii(r, t);
          return this.heightOracle.lineWrapping
            ? e.height * i
            : r.total * this.heightOracle.charWidth * i;
        }
        updateLineGaps(e) {
          Zo.same(e, this.lineGaps) ||
            ((this.lineGaps = e),
            (this.lineGapDeco = R.set(
              e.map((e) => e.draw(this, this.heightOracle.lineWrapping)),
            )));
        }
        computeVisibleRanges(e) {
          let t = this.stateDeco;
          this.lineGaps.length && (t = t.concat(this.lineGapDeco));
          let n = [];
          M.spans(
            t,
            this.viewport.from,
            this.viewport.to,
            {
              span(e, t) {
                n.push({ from: e, to: t });
              },
              point() {},
            },
            20,
          );
          let r = 0;
          if (n.length != this.visibleRanges.length) r = 12;
          else
            for (let t = 0; t < n.length && !(r & 8); t++) {
              let i = this.visibleRanges[t],
                a = n[t];
              (i.from != a.from || i.to != a.to) &&
                ((r |= 4),
                (e &&
                  e.mapPos(i.from, -1) == a.from &&
                  e.mapPos(i.to, 1) == a.to) ||
                  (r |= 8));
            }
          return ((this.visibleRanges = n), r);
        }
        lineBlockAt(e) {
          return (
            (e >= this.viewport.from &&
              e <= this.viewport.to &&
              this.viewportLines.find((t) => t.from <= e && t.to >= e)) ||
            si(
              this.heightMap.lineAt(e, Y.ByPos, this.heightOracle, 0, 0),
              this.scaler,
            )
          );
        }
        lineBlockAtHeight(e) {
          return (
            (e >= this.viewportLines[0].top &&
              e <= this.viewportLines[this.viewportLines.length - 1].bottom &&
              this.viewportLines.find((t) => t.top <= e && t.bottom >= e)) ||
            si(
              this.heightMap.lineAt(
                this.scaler.fromDOM(e),
                Y.ByHeight,
                this.heightOracle,
                0,
                0,
              ),
              this.scaler,
            )
          );
        }
        getScrollOffset() {
          return (
            (this.scrollParent == this.view.scrollDOM
              ? this.scrollParent.scrollTop
              : (this.scrollParent
                  ? this.scrollParent.getBoundingClientRect().top
                  : 0) - this.view.contentDOM.getBoundingClientRect().top) *
            this.scaleY
          );
        }
        scrollAnchorAt(e) {
          let t = this.lineBlockAtHeight(e + 8);
          return t.from >= this.viewport.from ||
            this.viewportLines[0].top - e > 200
            ? t
            : this.viewportLines[0];
        }
        elementAtHeight(e) {
          return si(
            this.heightMap.blockAt(
              this.scaler.fromDOM(e),
              this.heightOracle,
              0,
              0,
            ),
            this.scaler,
          );
        }
        get docHeight() {
          return this.scaler.toDOM(this.heightMap.height);
        }
        get contentHeight() {
          return this.docHeight + this.paddingTop + this.paddingBottom;
        }
      }),
      (es = class {
        constructor(e, t) {
          ((this.from = e), (this.to = t));
        }
      }),
      (ts = {
        toDOM(e) {
          return e;
        },
        fromDOM(e) {
          return e;
        },
        scale: 1,
        eq(e) {
          return e == this;
        },
      }),
      (ns = class e {
        constructor(e, t, n) {
          let r = 0,
            i = 0,
            a = 0;
          ((this.viewports = n.map(({ from: n, to: i }) => {
            let a = t.lineAt(n, Y.ByPos, e, 0, 0).top,
              o = t.lineAt(i, Y.ByPos, e, 0, 0).bottom;
            return (
              (r += o - a),
              { from: n, to: i, top: a, bottom: o, domTop: 0, domBottom: 0 }
            );
          })),
            (this.scale = (7e6 - r) / (t.height - r)));
          for (let e of this.viewports)
            ((e.domTop = a + (e.top - i) * this.scale),
              (a = e.domBottom = e.domTop + (e.bottom - e.top)),
              (i = e.bottom));
        }
        toDOM(e) {
          for (let t = 0, n = 0, r = 0; ; t++) {
            let i = t < this.viewports.length ? this.viewports[t] : null;
            if (!i || e < i.top) return r + (e - n) * this.scale;
            if (e <= i.bottom) return i.domTop + (e - i.top);
            ((n = i.bottom), (r = i.domBottom));
          }
        }
        fromDOM(e) {
          for (let t = 0, n = 0, r = 0; ; t++) {
            let i = t < this.viewports.length ? this.viewports[t] : null;
            if (!i || e < i.domTop) return n + (e - r) / this.scale;
            if (e <= i.domBottom) return i.top + (e - i.domTop);
            ((n = i.bottom), (r = i.domBottom));
          }
        }
        eq(t) {
          return (
            t instanceof e &&
            this.scale == t.scale &&
            this.viewports.length == t.viewports.length &&
            this.viewports.every(
              (e, n) =>
                e.from == t.viewports[n].from && e.to == t.viewports[n].to,
            )
          );
        }
      }),
      (rs = D.define({ combine: (e) => e.join(` `) })),
      (is = D.define({ combine: (e) => e.indexOf(!0) > -1 })),
      (as = Gt.newName()),
      (os = Gt.newName()),
      (ss = Gt.newName()),
      (cs = { "&light": `.` + os, "&dark": `.` + ss }),
      (ls = ci(
        `.` + as,
        {
          "&": {
            position: `relative !important`,
            boxSizing: `border-box`,
            "&.cm-focused": { outline: `1px dotted #212121` },
            display: `flex !important`,
            flexDirection: `column`,
          },
          ".cm-scroller": {
            display: `flex !important`,
            alignItems: `flex-start !important`,
            fontFamily: `monospace`,
            lineHeight: 1.4,
            height: `100%`,
            overflowX: `auto`,
            position: `relative`,
            zIndex: 0,
            overflowAnchor: `none`,
          },
          ".cm-content": {
            margin: 0,
            flexGrow: 2,
            flexShrink: 0,
            display: `block`,
            whiteSpace: `pre`,
            wordWrap: `normal`,
            boxSizing: `border-box`,
            minHeight: `100%`,
            padding: `4px 0`,
            outline: `none`,
            "&[contenteditable=true]": {
              WebkitUserModify: `read-write-plaintext-only`,
            },
          },
          ".cm-lineWrapping": {
            whiteSpace_fallback: `pre-wrap`,
            whiteSpace: `break-spaces`,
            wordBreak: `break-word`,
            overflowWrap: `anywhere`,
            flexShrink: 1,
          },
          "&light .cm-content": { caretColor: `black` },
          "&dark .cm-content": { caretColor: `white` },
          ".cm-line": { display: `block`, padding: `0 2px 0 6px` },
          ".cm-layer": {
            userSelect: `none`,
            position: `absolute`,
            left: 0,
            top: 0,
            contain: `size style`,
            "& > *": { position: `absolute` },
          },
          "&light .cm-selectionBackground": { background: `#d9d9d9` },
          "&dark .cm-selectionBackground": { background: `#222` },
          "&light.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground":
            { background: `#d7d4f0` },
          "&dark.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground":
            { background: `#233` },
          ".cm-cursorLayer": { pointerEvents: `none` },
          "&.cm-focused > .cm-scroller > .cm-cursorLayer": {
            animation: `steps(1) cm-blink 1.2s infinite`,
          },
          "@keyframes cm-blink": {
            "0%": {},
            "50%": { opacity: 0 },
            "100%": {},
          },
          "@keyframes cm-blink2": {
            "0%": {},
            "50%": { opacity: 0 },
            "100%": {},
          },
          ".cm-cursor, .cm-dropCursor": {
            borderLeft: `1.2px solid black`,
            marginLeft: `-0.6px`,
            pointerEvents: `none`,
          },
          ".cm-cursor": { display: `none` },
          "&dark .cm-cursor": { borderLeftColor: `#ddd` },
          ".cm-selectionHandle": {
            backgroundColor: `currentColor`,
            width: `1.5px`,
          },
          ".cm-selectionHandle-start::before, .cm-selectionHandle-end::before":
            {
              content: `""`,
              backgroundColor: `inherit`,
              borderRadius: `50%`,
              width: `8px`,
              height: `8px`,
              position: `absolute`,
              left: `-3.25px`,
            },
          ".cm-selectionHandle-start::before": { top: `-8px` },
          ".cm-selectionHandle-end::before": { bottom: `-8px` },
          ".cm-dropCursor": { position: `absolute` },
          "&.cm-focused > .cm-scroller > .cm-cursorLayer .cm-cursor": {
            display: `block`,
          },
          ".cm-iso": { unicodeBidi: `isolate` },
          ".cm-announced": { position: `fixed`, top: `-10000px` },
          "@media print": { ".cm-announced": { display: `none` } },
          "&light .cm-activeLine": { backgroundColor: `#cceeff44` },
          "&dark .cm-activeLine": { backgroundColor: `#99eeff33` },
          "&light .cm-specialChar": { color: `red` },
          "&dark .cm-specialChar": { color: `#f78` },
          ".cm-gutters": {
            flexShrink: 0,
            display: `flex`,
            height: `100%`,
            boxSizing: `border-box`,
            zIndex: 200,
          },
          ".cm-gutters-before": { insetInlineStart: 0 },
          ".cm-gutters-after": { insetInlineEnd: 0 },
          "&light .cm-gutters": {
            backgroundColor: `#f5f5f5`,
            color: `#6c6c6c`,
            border: `0px solid #ddd`,
            "&.cm-gutters-before": { borderRightWidth: `1px` },
            "&.cm-gutters-after": { borderLeftWidth: `1px` },
          },
          "&dark .cm-gutters": { backgroundColor: `#333338`, color: `#ccc` },
          ".cm-gutter": {
            display: `flex !important`,
            flexDirection: `column`,
            flexShrink: 0,
            boxSizing: `border-box`,
            minHeight: `100%`,
            overflow: `hidden`,
          },
          ".cm-gutterElement": { boxSizing: `border-box` },
          ".cm-lineNumbers .cm-gutterElement": {
            padding: `0 3px 0 5px`,
            minWidth: `20px`,
            textAlign: `right`,
            whiteSpace: `nowrap`,
          },
          "&light .cm-activeLineGutter": { backgroundColor: `#e2f2ff` },
          "&dark .cm-activeLineGutter": { backgroundColor: `#222227` },
          ".cm-panels": {
            boxSizing: `border-box`,
            position: `sticky`,
            left: 0,
            right: 0,
            zIndex: 300,
          },
          "&light .cm-panels": { backgroundColor: `#f5f5f5`, color: `black` },
          "&light .cm-panels-top": { borderBottom: `1px solid #ddd` },
          "&light .cm-panels-bottom": { borderTop: `1px solid #ddd` },
          "&dark .cm-panels": { backgroundColor: `#333338`, color: `white` },
          ".cm-dialog": {
            padding: `2px 19px 4px 6px`,
            position: `relative`,
            "& label": { fontSize: `80%` },
          },
          ".cm-dialog-close": {
            position: `absolute`,
            top: `3px`,
            right: `4px`,
            backgroundColor: `inherit`,
            border: `none`,
            font: `inherit`,
            fontSize: `14px`,
            padding: `0`,
          },
          ".cm-tab": {
            display: `inline-block`,
            overflow: `hidden`,
            verticalAlign: `bottom`,
          },
          ".cm-widgetBuffer": {
            verticalAlign: `text-top`,
            height: `1em`,
            width: 0,
            display: `inline`,
          },
          ".cm-placeholder": {
            color: `#888`,
            display: `inline-block`,
            verticalAlign: `top`,
            userSelect: `none`,
          },
          ".cm-highlightSpace": {
            backgroundImage: `radial-gradient(circle at 50% 55%, #aaa 20%, transparent 5%)`,
            backgroundPosition: `center`,
          },
          ".cm-highlightTab": {
            backgroundImage: `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="20"><path stroke="%23888" stroke-width="1" fill="none" d="M1 10H196L190 5M190 15L196 10M197 4L197 16"/></svg>')`,
            backgroundSize: `auto 100%`,
            backgroundPosition: `right 90%`,
            backgroundRepeat: `no-repeat`,
          },
          ".cm-trailingSpace": { backgroundColor: `#ff332255` },
          ".cm-button": {
            verticalAlign: `middle`,
            color: `inherit`,
            fontSize: `70%`,
            padding: `.2em 1em`,
            borderRadius: `1px`,
          },
          "&light .cm-button": {
            backgroundImage: `linear-gradient(#eff1f5, #d9d9df)`,
            border: `1px solid #888`,
            "&:active": {
              backgroundImage: `linear-gradient(#b4b4b4, #d0d3d6)`,
            },
          },
          "&dark .cm-button": {
            backgroundImage: `linear-gradient(#393939, #111)`,
            border: `1px solid #888`,
            "&:active": { backgroundImage: `linear-gradient(#111, #333)` },
          },
          ".cm-textfield": {
            verticalAlign: `middle`,
            color: `inherit`,
            fontSize: `70%`,
            border: `1px solid silver`,
            padding: `.2em .5em`,
          },
          "&light .cm-textfield": { backgroundColor: `white` },
          "&dark .cm-textfield": {
            border: `1px solid #555`,
            backgroundColor: `inherit`,
          },
        },
        cs,
      )),
      (us = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0,
      }),
      (ds = F.ie && F.ie_version <= 11),
      (fs = class {
        constructor(e) {
          ((this.view = e),
            (this.active = !1),
            (this.editContext = null),
            (this.selectionRange = new la()),
            (this.selectionChanged = !1),
            (this.delayedFlush = -1),
            (this.resizeTimeout = -1),
            (this.queue = []),
            (this.delayedAndroidKey = null),
            (this.flushingAndroidKey = -1),
            (this.lastChange = 0),
            (this.scrollTargets = []),
            (this.intersection = null),
            (this.resizeScroll = null),
            (this.intersecting = !1),
            (this.gapIntersection = null),
            (this.gaps = []),
            (this.printQuery = null),
            (this.parentCheck = -1),
            (this.dom = e.contentDOM),
            (this.observer = new MutationObserver((t) => {
              for (let e of t) this.queue.push(e);
              ((F.ie && F.ie_version <= 11) || (F.ios && e.composing)) &&
              t.some(
                (e) =>
                  (e.type == `childList` && e.removedNodes.length) ||
                  (e.type == `characterData` &&
                    e.oldValue.length > e.target.nodeValue.length),
              )
                ? this.flushSoon()
                : this.flush();
            })),
            window.EditContext &&
              F.android &&
              e.constructor.EDIT_CONTEXT !== !1 &&
              !(F.chrome && F.chrome_version < 126) &&
              ((this.editContext = new ps(e)),
              e.state.facet(Fa) &&
                (e.contentDOM.editContext = this.editContext.editContext)),
            ds &&
              (this.onCharData = (e) => {
                (this.queue.push({
                  target: e.target,
                  type: `characterData`,
                  oldValue: e.prevValue,
                }),
                  this.flushSoon());
              }),
            (this.onSelectionChange = this.onSelectionChange.bind(this)),
            (this.onResize = this.onResize.bind(this)),
            (this.onPrint = this.onPrint.bind(this)),
            (this.onScroll = this.onScroll.bind(this)),
            window.matchMedia && (this.printQuery = window.matchMedia(`print`)),
            typeof ResizeObserver == `function` &&
              ((this.resizeScroll = new ResizeObserver(() => {
                this.view.docView?.lastUpdate < Date.now() - 75 &&
                  this.onResize();
              })),
              this.resizeScroll.observe(e.scrollDOM)),
            this.addWindowListeners((this.win = e.win)),
            this.start(),
            typeof IntersectionObserver == `function` &&
              ((this.intersection = new IntersectionObserver(
                (e) => {
                  (this.parentCheck < 0 &&
                    (this.parentCheck = setTimeout(
                      this.listenForScroll.bind(this),
                      1e3,
                    )),
                    e.length > 0 &&
                      e[e.length - 1].intersectionRatio > 0 !=
                        this.intersecting &&
                      ((this.intersecting = !this.intersecting),
                      this.intersecting != this.view.inView &&
                        this.onScrollChanged(document.createEvent(`Event`))));
                },
                { threshold: [0, 0.001] },
              )),
              this.intersection.observe(this.dom),
              (this.gapIntersection = new IntersectionObserver((e) => {
                e.length > 0 &&
                  e[e.length - 1].intersectionRatio > 0 &&
                  this.onScrollChanged(document.createEvent(`Event`));
              }, {}))),
            this.listenForScroll(),
            this.readSelectionRange());
        }
        onScrollChanged(e) {
          (this.view.inputState.runHandlers(`scroll`, e),
            this.intersecting && this.view.measure());
        }
        onScroll(e) {
          (this.intersecting && this.flush(!1),
            this.editContext &&
              this.view.requestMeasure(this.editContext.measureReq),
            this.onScrollChanged(e));
        }
        onResize() {
          this.resizeTimeout < 0 &&
            (this.resizeTimeout = setTimeout(() => {
              ((this.resizeTimeout = -1), this.view.requestMeasure());
            }, 50));
        }
        onPrint(e) {
          ((e.type != `change` && e.type) || e.matches) &&
            ((this.view.viewState.printing = !0),
            this.view.measure(),
            setTimeout(() => {
              ((this.view.viewState.printing = !1), this.view.requestMeasure());
            }, 500));
        }
        updateGaps(e) {
          if (
            this.gapIntersection &&
            (e.length != this.gaps.length ||
              this.gaps.some((t, n) => t != e[n]))
          ) {
            this.gapIntersection.disconnect();
            for (let t of e) this.gapIntersection.observe(t);
            this.gaps = e;
          }
        }
        onSelectionChange(e) {
          let t = this.selectionChanged;
          if (!this.readSelectionRange() || this.delayedAndroidKey) return;
          let { view: n } = this,
            r = this.selectionRange;
          if (
            n.state.facet(Fa)
              ? n.root.activeElement != this.dom
              : !ln(this.dom, r)
          )
            return;
          let i = r.anchorNode && n.docView.tile.nearest(r.anchorNode);
          if (i && i.isWidget() && i.widget.ignoreEvent(e)) {
            t || (this.selectionChanged = !1);
            return;
          }
          ((F.ie && F.ie_version <= 11) || (F.android && F.chrome)) &&
          !n.state.selection.main.empty &&
          r.focusNode &&
          dn(r.focusNode, r.focusOffset, r.anchorNode, r.anchorOffset)
            ? this.flushSoon()
            : this.flush(!1);
        }
        readSelectionRange() {
          let { view: e } = this,
            t = sn(e.root);
          if (!t) return !1;
          let n =
            (F.safari &&
              e.root.nodeType == 11 &&
              e.root.activeElement == this.dom &&
              di(this.view, t)) ||
            t;
          if (!n || this.selectionRange.eq(n)) return !1;
          let r = ln(this.dom, n);
          return r &&
            !this.selectionChanged &&
            e.inputState.lastFocusTime > Date.now() - 200 &&
            e.inputState.lastTouchTime < Date.now() - 300 &&
            Tn(this.dom, n)
            ? ((this.view.inputState.lastFocusTime = 0),
              e.docView.updateSelection(),
              !1)
            : (this.selectionRange.setRange(n),
              r && (this.selectionChanged = !0),
              !0);
        }
        setSelectionRange(e, t) {
          (this.selectionRange.set(e.node, e.offset, t.node, t.offset),
            (this.selectionChanged = !1));
        }
        clearSelectionRange() {
          this.selectionRange.set(null, 0, null, 0);
        }
        listenForScroll() {
          this.parentCheck = -1;
          let e = 0,
            t = null;
          for (let n = this.dom; n; )
            if (n.nodeType == 1)
              (!t && e < this.scrollTargets.length && this.scrollTargets[e] == n
                ? e++
                : (t ||= this.scrollTargets.slice(0, e)),
                t && t.push(n),
                (n = n.assignedSlot || n.parentNode));
            else if (n.nodeType == 11) n = n.host;
            else break;
          if (
            (e < this.scrollTargets.length &&
              !t &&
              (t = this.scrollTargets.slice(0, e)),
            t)
          ) {
            for (let e of this.scrollTargets)
              e.removeEventListener(`scroll`, this.onScroll);
            for (let e of (this.scrollTargets = t))
              e.addEventListener(`scroll`, this.onScroll);
          }
        }
        ignore(e) {
          if (!this.active) return e();
          try {
            return (this.stop(), e());
          } finally {
            (this.start(), this.clear());
          }
        }
        start() {
          this.active ||=
            (this.observer.observe(this.dom, us),
            ds &&
              this.dom.addEventListener(
                `DOMCharacterDataModified`,
                this.onCharData,
              ),
            !0);
        }
        stop() {
          this.active &&
            ((this.active = !1),
            this.observer.disconnect(),
            ds &&
              this.dom.removeEventListener(
                `DOMCharacterDataModified`,
                this.onCharData,
              ));
        }
        clear() {
          (this.processRecords(),
            (this.queue.length = 0),
            (this.selectionChanged = !1));
        }
        delayAndroidKey(e, t) {
          if (!this.delayedAndroidKey) {
            let e = () => {
              let e = this.delayedAndroidKey;
              e &&
                (this.clearDelayedAndroidKey(),
                (this.view.inputState.lastKeyCode = e.keyCode),
                (this.view.inputState.lastKeyTime = Date.now()),
                !this.flush() && e.force && Cn(this.dom, e.key, e.keyCode));
            };
            this.flushingAndroidKey = this.view.win.requestAnimationFrame(e);
          }
          (!this.delayedAndroidKey || e == `Enter`) &&
            (this.delayedAndroidKey = {
              key: e,
              keyCode: t,
              force:
                this.lastChange < Date.now() - 50 ||
                !!this.delayedAndroidKey?.force,
            });
        }
        clearDelayedAndroidKey() {
          (this.win.cancelAnimationFrame(this.flushingAndroidKey),
            (this.delayedAndroidKey = null),
            (this.flushingAndroidKey = -1));
        }
        flushSoon() {
          this.delayedFlush < 0 &&
            (this.delayedFlush = this.view.win.requestAnimationFrame(() => {
              ((this.delayedFlush = -1), this.flush());
            }));
        }
        forceFlush() {
          (this.delayedFlush >= 0 &&
            (this.view.win.cancelAnimationFrame(this.delayedFlush),
            (this.delayedFlush = -1)),
            this.flush());
        }
        pendingRecords() {
          for (let e of this.observer.takeRecords()) this.queue.push(e);
          return this.queue;
        }
        processRecords() {
          let e = this.pendingRecords();
          e.length && (this.queue = []);
          let t = -1,
            n = -1,
            r = !1;
          for (let i of e) {
            let e = this.readMutation(i);
            e &&
              (e.typeOver && (r = !0),
              t == -1
                ? ({ from: t, to: n } = e)
                : ((t = Math.min(e.from, t)), (n = Math.max(e.to, n))));
          }
          return { from: t, to: n, typeOver: r };
        }
        readChange() {
          let { from: e, to: t, typeOver: n } = this.processRecords(),
            r = this.selectionChanged && ln(this.dom, this.selectionRange);
          if (e < 0 && !r) return null;
          (e > -1 && (this.lastChange = Date.now()),
            (this.view.inputState.lastFocusTime = 0),
            (this.selectionChanged = !1));
          let i = new Co(this.view, e, t, n);
          return (
            (this.view.docView.domChanged = {
              newSel: i.newSel ? i.newSel.main : null,
            }),
            i
          );
        }
        flush(e = !0) {
          if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
          e && this.readSelectionRange();
          let t = this.readChange();
          if (!t) return (this.view.requestMeasure(), !1);
          let n = this.view.state,
            r = br(this.view, t);
          return (
            this.view.state == n &&
              (t.domChanged ||
                (t.newSel && !Er(this.view.state.selection, t.newSel.main))) &&
              this.view.update([]),
            r
          );
        }
        readMutation(e) {
          let t = this.view.docView.tile.nearest(e.target);
          if (!t || t.isWidget()) return null;
          if ((t.markDirty(e.type == `attributes`), e.type == `childList`)) {
            let n = li(t, e.previousSibling || e.target.previousSibling, -1),
              r = li(t, e.nextSibling || e.target.nextSibling, 1);
            return {
              from: n ? t.posAfter(n) : t.posAtStart,
              to: r ? t.posBefore(r) : t.posAtEnd,
              typeOver: !1,
            };
          }
          return e.type == `characterData`
            ? {
                from: t.posAtStart,
                to: t.posAtEnd,
                typeOver: e.target.nodeValue == e.oldValue,
              }
            : null;
        }
        setWindow(e) {
          e != this.win &&
            (this.removeWindowListeners(this.win),
            (this.win = e),
            this.addWindowListeners(this.win));
        }
        addWindowListeners(e) {
          (e.addEventListener(`resize`, this.onResize),
            this.printQuery
              ? this.printQuery.addEventListener
                ? this.printQuery.addEventListener(`change`, this.onPrint)
                : this.printQuery.addListener(this.onPrint)
              : e.addEventListener(`beforeprint`, this.onPrint),
            e.addEventListener(`scroll`, this.onScroll),
            e.document.addEventListener(
              `selectionchange`,
              this.onSelectionChange,
            ));
        }
        removeWindowListeners(e) {
          (e.removeEventListener(`scroll`, this.onScroll),
            e.removeEventListener(`resize`, this.onResize),
            this.printQuery
              ? this.printQuery.removeEventListener
                ? this.printQuery.removeEventListener(`change`, this.onPrint)
                : this.printQuery.removeListener(this.onPrint)
              : e.removeEventListener(`beforeprint`, this.onPrint),
            e.document.removeEventListener(
              `selectionchange`,
              this.onSelectionChange,
            ));
        }
        update(e) {
          this.editContext &&
            (this.editContext.update(e),
            e.startState.facet(Fa) != e.state.facet(Fa) &&
              (e.view.contentDOM.editContext = e.state.facet(Fa)
                ? this.editContext.editContext
                : null));
        }
        destroy() {
          var e, t, n;
          (this.stop(),
            (e = this.intersection) == null || e.disconnect(),
            (t = this.gapIntersection) == null || t.disconnect(),
            (n = this.resizeScroll) == null || n.disconnect());
          for (let e of this.scrollTargets)
            e.removeEventListener(`scroll`, this.onScroll);
          (this.removeWindowListeners(this.win),
            clearTimeout(this.parentCheck),
            clearTimeout(this.resizeTimeout),
            this.win.cancelAnimationFrame(this.delayedFlush),
            this.win.cancelAnimationFrame(this.flushingAndroidKey),
            this.editContext &&
              ((this.view.contentDOM.editContext = null),
              this.editContext.destroy()));
        }
      }),
      (ps = class {
        constructor(e) {
          ((this.from = 0),
            (this.to = 0),
            (this.pendingContextChange = null),
            (this.handlers = Object.create(null)),
            (this.composing = null),
            this.resetRange(e.state));
          let t = (this.editContext = new window.EditContext({
            text: e.state.doc.sliceString(this.from, this.to),
            selectionStart: this.toContextPos(
              Math.max(
                this.from,
                Math.min(this.to, e.state.selection.main.anchor),
              ),
            ),
            selectionEnd: this.toContextPos(e.state.selection.main.head),
          }));
          ((this.handlers.textupdate = (n) => {
            let r = e.state.selection.main,
              { anchor: i, head: a } = r,
              o = this.toEditorPos(n.updateRangeStart),
              s = this.toEditorPos(n.updateRangeEnd);
            e.inputState.composing >= 0 &&
              !this.composing &&
              (this.composing = {
                contextBase: n.updateRangeStart,
                editorBase: o,
                drifted: !1,
              });
            let c = s - o > n.text.length;
            o == this.from && i < this.from
              ? (o = i)
              : s == this.to && i > this.to && (s = i);
            let l = Cr(
              e.state.sliceDoc(o, s),
              n.text,
              (c ? r.from : r.to) - o,
              c ? `end` : null,
            );
            if (!l) {
              let t = E.single(
                this.toEditorPos(n.selectionStart),
                this.toEditorPos(n.selectionEnd),
              );
              Er(t, r) || e.dispatch({ selection: t, userEvent: `select` });
              return;
            }
            let u = {
              from: l.from + o,
              to: l.toA + o,
              insert: S.of(
                n.text.slice(l.from, l.toB).split(`
`),
              ),
            };
            if (
              ((F.mac || F.android) &&
                u.from == a - 1 &&
                /^\. ?$/.test(n.text) &&
                e.contentDOM.getAttribute(`autocorrect`) == `off` &&
                (u = {
                  from: o,
                  to: s,
                  insert: S.of([n.text.replace(`.`, ` `)]),
                }),
              (this.pendingContextChange = u),
              !e.state.readOnly)
            ) {
              let t = this.to - this.from + (u.to - u.from + u.insert.length);
              xr(
                e,
                u,
                E.single(
                  this.toEditorPos(n.selectionStart, t),
                  this.toEditorPos(n.selectionEnd, t),
                ),
              );
            }
            (this.pendingContextChange &&
              (this.revertPending(e.state), this.setSelection(e.state)),
              u.from < u.to &&
                !u.insert.length &&
                e.inputState.composing >= 0 &&
                !/[\\p{Alphabetic}\\p{Number}_]/.test(
                  t.text.slice(
                    Math.max(0, n.updateRangeStart - 1),
                    Math.min(t.text.length, n.updateRangeStart + 1),
                  ),
                ) &&
                this.handlers.compositionend(n));
          }),
            (this.handlers.characterboundsupdate = (n) => {
              let r = [],
                i = null;
              for (
                let t = this.toEditorPos(n.rangeStart),
                  a = this.toEditorPos(n.rangeEnd);
                t < a;
                t++
              ) {
                let n = e.coordsForChar(t);
                ((i =
                  (n &&
                    new DOMRect(
                      n.left,
                      n.top,
                      n.right - n.left,
                      n.bottom - n.top,
                    )) ||
                  i ||
                  new DOMRect()),
                  r.push(i));
              }
              t.updateCharacterBounds(n.rangeStart, r);
            }),
            (this.handlers.textformatupdate = (t) => {
              let n = [];
              for (let e of t.getTextFormats()) {
                let t = e.underlineStyle,
                  r = e.underlineThickness;
                if (!/none/i.test(t) && !/none/i.test(r)) {
                  let i = this.toEditorPos(e.rangeStart),
                    a = this.toEditorPos(e.rangeEnd);
                  if (i < a) {
                    let e = `text-decoration: underline ${/^[a-z]/.test(t) ? t + ` ` : t == `Dashed` ? `dashed ` : t == `Squiggle` ? `wavy ` : ``}${/thin/i.test(r) ? 1 : 2}px`;
                    n.push(R.mark({ attributes: { style: e } }).range(i, a));
                  }
                }
              }
              e.dispatch({ effects: Pa.of(R.set(n)) });
            }),
            (this.handlers.compositionstart = () => {
              e.inputState.composing < 0 &&
                ((e.inputState.composing = 0),
                (e.inputState.compositionFirstChange = !0));
            }),
            (this.handlers.compositionend = () => {
              if (
                ((e.inputState.composing = -1),
                (e.inputState.compositionFirstChange = null),
                this.composing)
              ) {
                let { drifted: t } = this.composing;
                ((this.composing = null), t && this.reset(e.state));
              }
            }));
          for (let e in this.handlers) t.addEventListener(e, this.handlers[e]);
          this.measureReq = {
            read: (e) => {
              let t = sn(e.root);
              t &&
                t.rangeCount &&
                this.editContext.updateSelectionBounds(
                  t.getRangeAt(0).getBoundingClientRect(),
                );
            },
          };
        }
        applyEdits(e) {
          let t = 0,
            n = !1,
            r = this.pendingContextChange;
          return (
            e.changes.iterChanges((i, a, o, s, c) => {
              if (n) return;
              let l = c.length - (a - i);
              if (r && a >= r.to) {
                if (r.from == i && r.to == a && r.insert.eq(c)) {
                  ((r = this.pendingContextChange = null),
                    (t += l),
                    (this.to += l));
                  return;
                }
                ((r = null), this.revertPending(e.state));
              }
              if (((i += t), (a += t), a <= this.from))
                ((this.from += l), (this.to += l));
              else if (i < this.to) {
                if (
                  i < this.from ||
                  a > this.to ||
                  this.to - this.from + c.length > 3e4
                ) {
                  n = !0;
                  return;
                }
                (this.editContext.updateText(
                  this.toContextPos(i),
                  this.toContextPos(a),
                  c.toString(),
                ),
                  (this.to += l));
              }
              t += l;
            }),
            r && !n && this.revertPending(e.state),
            !n
          );
        }
        update(e) {
          let t = this.pendingContextChange,
            n = e.startState.selection.main;
          (this.composing &&
          (this.composing.drifted ||
            (!e.changes.touchesRange(n.from, n.to) &&
              e.transactions.some(
                (e) =>
                  !e.isUserEvent(`input.type`) &&
                  e.changes.touchesRange(this.from, this.to),
              )))
            ? ((this.composing.drifted = !0),
              (this.composing.editorBase = e.changes.mapPos(
                this.composing.editorBase,
              )))
            : !this.applyEdits(e) || !this.rangeIsValid(e.state)
              ? ((this.pendingContextChange = null), this.reset(e.state))
              : (e.docChanged || e.selectionSet || t) &&
                this.setSelection(e.state),
            (e.geometryChanged || e.docChanged || e.selectionSet) &&
              e.view.requestMeasure(this.measureReq));
        }
        resetRange(e) {
          let { head: t } = e.selection.main;
          ((this.from = Math.max(0, t - 1e4)),
            (this.to = Math.min(e.doc.length, t + 1e4)));
        }
        reset(e) {
          (this.resetRange(e),
            this.editContext.updateText(
              0,
              this.editContext.text.length,
              e.doc.sliceString(this.from, this.to),
            ),
            this.setSelection(e));
        }
        revertPending(e) {
          let t = this.pendingContextChange;
          ((this.pendingContextChange = null),
            this.editContext.updateText(
              this.toContextPos(t.from),
              this.toContextPos(t.from + t.insert.length),
              e.doc.sliceString(t.from, t.to),
            ));
        }
        setSelection(e) {
          let { main: t } = e.selection,
            n = this.toContextPos(
              Math.max(this.from, Math.min(this.to, t.anchor)),
            ),
            r = this.toContextPos(t.head);
          (this.editContext.selectionStart != n ||
            this.editContext.selectionEnd != r) &&
            this.editContext.updateSelection(n, r);
        }
        rangeIsValid(e) {
          let { head: t } = e.selection.main;
          return !(
            (this.from > 0 && t - this.from < 500) ||
            (this.to < e.doc.length && this.to - t < 500) ||
            this.to - this.from > 3e4
          );
        }
        toEditorPos(e, t = this.to - this.from) {
          e = Math.min(e, t);
          let n = this.composing;
          return n && n.drifted
            ? n.editorBase + (e - n.contextBase)
            : e + this.from;
        }
        toContextPos(e) {
          let t = this.composing;
          return t && t.drifted
            ? t.contextBase + (e - t.editorBase)
            : e - this.from;
        }
        destroy() {
          for (let e in this.handlers)
            this.editContext.removeEventListener(e, this.handlers[e]);
        }
      }),
      (Q = class e {
        get state() {
          return this.viewState.state;
        }
        get viewport() {
          return this.viewState.viewport;
        }
        get visibleRanges() {
          return this.viewState.visibleRanges;
        }
        get inView() {
          return this.viewState.inView;
        }
        get composing() {
          return !!this.inputState && this.inputState.composing > 0;
        }
        get compositionStarted() {
          return !!this.inputState && this.inputState.composing >= 0;
        }
        get root() {
          return this._root;
        }
        get win() {
          return this.dom.ownerDocument.defaultView || window;
        }
        constructor(e = {}) {
          ((this.plugins = []),
            (this.pluginMap = new Map()),
            (this.editorAttrs = {}),
            (this.contentAttrs = {}),
            (this.bidiCache = []),
            (this.destroyed = !1),
            (this.updateState = 2),
            (this.measureScheduled = -1),
            (this.measureRequests = []),
            (this.contentDOM = document.createElement(`div`)),
            (this.scrollDOM = document.createElement(`div`)),
            (this.scrollDOM.tabIndex = -1),
            (this.scrollDOM.className = `cm-scroller`),
            this.scrollDOM.appendChild(this.contentDOM),
            (this.announceDOM = document.createElement(`div`)),
            (this.announceDOM.className = `cm-announced`),
            this.announceDOM.setAttribute(`aria-live`, `polite`),
            (this.dom = document.createElement(`div`)),
            this.dom.appendChild(this.announceDOM),
            this.dom.appendChild(this.scrollDOM),
            e.parent && e.parent.appendChild(this.dom));
          let { dispatch: t } = e;
          ((this.dispatchTransactions =
            e.dispatchTransactions ||
            (t && ((e) => e.forEach((e) => t(e, this)))) ||
            ((e) => this.update(e))),
            (this.dispatch = this.dispatch.bind(this)),
            (this._root = e.root || wn(e.parent) || document),
            (this.viewState = new $o(this, e.state || j.create(e))),
            e.scrollTo &&
              e.scrollTo.is(Na) &&
              (this.viewState.scrollTarget = e.scrollTo.value.clip(
                this.viewState.state,
              )),
            (this.plugins = this.state.facet(La).map((e) => new Ra(e))));
          for (let e of this.plugins) e.update(this);
          ((this.observer = new fs(this)),
            (this.inputState = new wo(this)),
            this.inputState.ensureHandlers(this.plugins),
            (this.docView = new ho(this)),
            this.mountStyles(),
            this.updateAttrs(),
            (this.updateState = 0),
            this.requestMeasure(),
            document.fonts?.ready &&
              document.fonts.ready.then(() => {
                ((this.viewState.mustMeasureContent = `refresh`),
                  this.requestMeasure());
              }));
        }
        dispatch(...e) {
          let t =
            e.length == 1 && e[0] instanceof k
              ? e
              : e.length == 1 && Array.isArray(e[0])
                ? e[0]
                : [this.state.update(...e)];
          this.dispatchTransactions(t, this);
        }
        update(t) {
          if (this.updateState != 0)
            throw Error(
              `Calls to EditorView.update are not allowed while an update is in progress`,
            );
          let n = !1,
            r = !1,
            i,
            a = this.state;
          for (let e of t) {
            if (e.startState != a)
              throw RangeError(
                `Trying to update state with a transaction that doesn't start from the previous state.`,
              );
            a = e.state;
          }
          if (this.destroyed) {
            this.viewState.state = a;
            return;
          }
          let o = this.hasFocus,
            s = 0,
            c = null;
          t.some((e) => e.annotation(Io))
            ? ((this.inputState.notifiedFocused = o), (s = 1))
            : o != this.inputState.notifiedFocused &&
              ((this.inputState.notifiedFocused = o),
              (c = Kr(a, o)),
              c || (s = 1));
          let l = this.observer.delayedAndroidKey,
            u = null;
          if (
            (l
              ? (this.observer.clearDelayedAndroidKey(),
                (u = this.observer.readChange()),
                ((u && !this.state.doc.eq(a.doc)) ||
                  !this.state.selection.eq(a.selection)) &&
                  (u = null))
              : this.observer.clear(),
            a.facet(j.phrases) != this.state.facet(j.phrases))
          )
            return this.setState(a);
          ((i = Ya.create(this, a, t)), (i.flags |= s));
          let d = this.viewState.scrollTarget;
          try {
            this.updateState = 2;
            for (let n of t) {
              if (((d &&= d.map(n.changes)), n.scrollIntoView)) {
                let { main: t } = n.state.selection,
                  { x: r, y: i } = this.state.facet(e.cursorScrollMargin);
                d = new Ma(
                  t.empty ? t : E.cursor(t.head, t.head > t.anchor ? -1 : 1),
                  `nearest`,
                  `nearest`,
                  i,
                  r,
                );
              }
              for (let e of n.effects)
                e.is(Na) && (d = e.value.clip(this.state));
            }
            (this.viewState.update(i, d),
              (this.bidiCache = gs.update(this.bidiCache, i.changes)),
              i.empty || (this.updatePlugins(i), this.inputState.update(i)),
              (n = this.docView.update(i)),
              this.state.facet(qa) != this.styleModules && this.mountStyles(),
              (r = this.updateAttrs()),
              this.showAnnouncements(t),
              this.docView.updateSelection(
                n,
                t.some((e) => e.isUserEvent(`select.pointer`)),
              ));
          } finally {
            this.updateState = 0;
          }
          if (
            (i.startState.facet(rs) != i.state.facet(rs) &&
              (this.viewState.mustMeasureContent = !0),
            (n ||
              r ||
              d ||
              this.viewState.mustEnforceCursorAssoc ||
              this.viewState.mustMeasureContent) &&
              this.requestMeasure(),
            n && this.docViewUpdate(),
            !i.empty)
          )
            for (let e of this.state.facet(wa))
              try {
                e(i);
              } catch (e) {
                N(this.state, e, `update listener`);
              }
          (c || u) &&
            Promise.resolve().then(() => {
              (c && this.state == c.startState && this.dispatch(c),
                u &&
                  !br(this, u) &&
                  l.force &&
                  Cn(this.contentDOM, l.key, l.keyCode));
            });
        }
        setState(e) {
          if (this.updateState != 0)
            throw Error(
              `Calls to EditorView.setState are not allowed while an update is in progress`,
            );
          if (this.destroyed) {
            this.viewState.state = e;
            return;
          }
          this.updateState = 2;
          let t = this.hasFocus;
          try {
            for (let e of this.plugins) e.destroy(this);
            ((this.viewState = new $o(this, e)),
              (this.plugins = e.facet(La).map((e) => new Ra(e))),
              this.pluginMap.clear());
            for (let e of this.plugins) e.update(this);
            (this.docView.destroy(),
              (this.docView = new ho(this)),
              this.inputState.ensureHandlers(this.plugins),
              this.mountStyles(),
              this.updateAttrs(),
              (this.bidiCache = []));
          } finally {
            this.updateState = 0;
          }
          (t && this.focus(), this.requestMeasure());
        }
        updatePlugins(e) {
          let t = e.startState.facet(La),
            n = e.state.facet(La);
          if (t != n) {
            let r = [];
            for (let i of n) {
              let n = t.indexOf(i);
              if (n < 0) r.push(new Ra(i));
              else {
                let t = this.plugins[n];
                ((t.mustUpdate = e), r.push(t));
              }
            }
            for (let t of this.plugins) t.mustUpdate != e && t.destroy(this);
            ((this.plugins = r), this.pluginMap.clear());
          } else for (let t of this.plugins) t.mustUpdate = e;
          for (let e = 0; e < this.plugins.length; e++)
            this.plugins[e].update(this);
          t != n && this.inputState.ensureHandlers(this.plugins);
        }
        docViewUpdate() {
          for (let e of this.plugins) {
            let t = e.value;
            if (t && t.docViewUpdate)
              try {
                t.docViewUpdate(this);
              } catch (e) {
                N(this.state, e, `doc view update listener`);
              }
          }
        }
        measure(e = !0) {
          if (this.destroyed) return;
          if (
            (this.measureScheduled > -1 &&
              this.win.cancelAnimationFrame(this.measureScheduled),
            this.observer.delayedAndroidKey)
          ) {
            ((this.measureScheduled = -1), this.requestMeasure());
            return;
          }
          ((this.measureScheduled = 0), e && this.observer.forceFlush());
          let t = null,
            n = this.viewState.scrollParent,
            r = this.viewState.getScrollOffset(),
            { scrollAnchorPos: i, scrollAnchorHeight: a } = this.viewState;
          (Math.abs(r - this.viewState.scrollOffset) > 1 && (a = -1),
            (this.viewState.scrollAnchorHeight = -1));
          try {
            for (let e = 0; ; e++) {
              if (a < 0) {
                if (En(n || this.win))
                  ((i = -1), (a = this.viewState.heightMap.height));
                else {
                  let e = this.viewState.scrollAnchorAt(r);
                  ((i = e.from), (a = e.top));
                }
              }
              this.updateState = 1;
              let o = this.viewState.measure();
              if (
                !o &&
                !this.measureRequests.length &&
                this.viewState.scrollTarget == null
              )
                break;
              if (e > 5) {
                console.warn(
                  this.measureRequests.length
                    ? `Measure loop restarted more than 5 times`
                    : `Viewport failed to stabilize`,
                );
                break;
              }
              let s = [];
              o & 4 || ([this.measureRequests, s] = [s, this.measureRequests]);
              let c = s.map((e) => {
                  try {
                    return e.read(this);
                  } catch (e) {
                    return (N(this.state, e), hs);
                  }
                }),
                l = Ya.create(this, this.state, []),
                u = !1;
              ((l.flags |= o),
                t ? (t.flags |= o) : (t = l),
                (this.updateState = 2),
                l.empty ||
                  (this.updatePlugins(l),
                  this.inputState.update(l),
                  this.updateAttrs(),
                  (u = this.docView.update(l)),
                  u && this.docViewUpdate()));
              for (let e = 0; e < s.length; e++)
                if (c[e] != hs)
                  try {
                    let t = s[e];
                    t.write && t.write(c[e], this);
                  } catch (e) {
                    N(this.state, e);
                  }
              if (
                (u && this.docView.updateSelection(!0),
                !l.viewportChanged && this.measureRequests.length == 0)
              ) {
                if (this.viewState.editorHeight) {
                  if (this.viewState.scrollTarget) {
                    (this.docView.scrollIntoView(this.viewState.scrollTarget),
                      (this.viewState.scrollTarget = null),
                      (a = -1));
                    continue;
                  }
                  {
                    let e =
                      ((i < 0
                        ? this.viewState.heightMap.height
                        : this.viewState.lineBlockAt(i).top) -
                        a) /
                      this.scaleY;
                    if (
                      (e > 1 || e < -1) &&
                      !(
                        F.ios &&
                        this.inputState.lastIOSMomentumScroll > Date.now() - 100
                      ) &&
                      (n == this.scrollDOM ||
                        this.hasFocus ||
                        Math.max(
                          this.inputState.lastWheelEvent,
                          this.inputState.lastTouchTime,
                        ) >
                          Date.now() - 100)
                    ) {
                      ((r += e),
                        n ? (n.scrollTop += e) : this.win.scrollBy(0, e),
                        (a = -1));
                      continue;
                    }
                  }
                }
                break;
              }
            }
          } finally {
            ((this.updateState = 0), (this.measureScheduled = -1));
          }
          if (t && !t.empty) for (let e of this.state.facet(wa)) e(t);
        }
        get themeClasses() {
          return (
            as +
            ` ` +
            (this.state.facet(is) ? ss : os) +
            ` ` +
            this.state.facet(rs)
          );
        }
        updateAttrs() {
          let e = fi(this, za, {
              class:
                `cm-editor` +
                (this.hasFocus ? ` cm-focused ` : ` `) +
                this.themeClasses,
            }),
            t = {
              spellcheck: `false`,
              autocorrect: `off`,
              autocapitalize: `off`,
              writingsuggestions: `false`,
              translate: `no`,
              contenteditable: this.state.facet(Fa) ? `true` : `false`,
              class: `cm-content`,
              style: `${F.tabSize}: ${this.state.tabSize}`,
              role: `textbox`,
              "aria-multiline": `true`,
            };
          (this.state.readOnly && (t[`aria-readonly`] = `true`),
            fi(this, Ba, t));
          let n = this.observer.ignore(() => {
            let n = tn(this.contentDOM, this.contentAttrs, t),
              r = tn(this.dom, this.editorAttrs, e);
            return n || r;
          });
          return ((this.editorAttrs = e), (this.contentAttrs = t), n);
        }
        showAnnouncements(t) {
          let n = !0;
          for (let r of t)
            for (let t of r.effects)
              if (t.is(e.announce)) {
                (n && (this.announceDOM.textContent = ``), (n = !1));
                let e = this.announceDOM.appendChild(
                  document.createElement(`div`),
                );
                e.textContent = t.value;
              }
        }
        mountStyles() {
          this.styleModules = this.state.facet(qa);
          let t = this.state.facet(e.cspNonce);
          Gt.mount(
            this.root,
            this.styleModules.concat(ls).reverse(),
            t ? { nonce: t } : void 0,
          );
        }
        readMeasured() {
          if (this.updateState == 2)
            throw Error(
              `Reading the editor layout isn't allowed during an update`,
            );
          this.updateState == 0 &&
            this.measureScheduled > -1 &&
            this.measure(!1);
        }
        requestMeasure(e) {
          if (
            (this.measureScheduled < 0 &&
              (this.measureScheduled = this.win.requestAnimationFrame(() =>
                this.measure(),
              )),
            e)
          ) {
            if (this.measureRequests.indexOf(e) > -1) return;
            if (e.key != null) {
              for (let t = 0; t < this.measureRequests.length; t++)
                if (this.measureRequests[t].key === e.key) {
                  this.measureRequests[t] = e;
                  return;
                }
            }
            this.measureRequests.push(e);
          }
        }
        plugin(e) {
          let t = this.pluginMap.get(e);
          return (
            (t === void 0 || (t && t.plugin != e)) &&
              this.pluginMap.set(
                e,
                (t = this.plugins.find((t) => t.plugin == e) || null),
              ),
            t && t.update(this).value
          );
        }
        get documentTop() {
          return (
            this.contentDOM.getBoundingClientRect().top +
            this.viewState.paddingTop
          );
        }
        get documentPadding() {
          return {
            top: this.viewState.paddingTop,
            bottom: this.viewState.paddingBottom,
          };
        }
        get scaleX() {
          return this.viewState.scaleX;
        }
        get scaleY() {
          return this.viewState.scaleY;
        }
        elementAtHeight(e) {
          return (this.readMeasured(), this.viewState.elementAtHeight(e));
        }
        lineBlockAtHeight(e) {
          return (this.readMeasured(), this.viewState.lineBlockAtHeight(e));
        }
        get viewportLineBlocks() {
          return this.viewState.viewportLines;
        }
        lineBlockAt(e) {
          return this.viewState.lineBlockAt(e);
        }
        get contentHeight() {
          return this.viewState.contentHeight;
        }
        moveByChar(e, t, n) {
          return hr(this, e, ur(this, e, t, n));
        }
        moveByGroup(e, t) {
          return hr(
            this,
            e,
            ur(this, e, t, (t) => dr(this, e.head, t)),
          );
        }
        visualLineSide(e, t) {
          let n = this.bidiSpans(e),
            r = this.textDirectionAt(e.from),
            i = n[t ? n.length - 1 : 0];
          return E.cursor(i.side(t, r) + e.from, i.forward(!t, r) ? 1 : -1);
        }
        moveToLineBoundary(e, t, n = !0) {
          return lr(this, e, t, n);
        }
        moveVertically(e, t, n) {
          return hr(this, e, fr(this, e, t, n));
        }
        domAtPos(e, t = 1) {
          return this.docView.domAtPos(e, t);
        }
        posAtDOM(e, t = 0) {
          return this.docView.posFromDOM(e, t);
        }
        posAtCoords(e, t = !0) {
          this.readMeasured();
          let n = gr(this, e, t);
          return n && n.pos;
        }
        posAndSideAtCoords(e, t = !0) {
          return (this.readMeasured(), gr(this, e, t));
        }
        coordsAtPos(e, t = 1) {
          this.readMeasured();
          let n = this.state.doc.lineAt(e),
            r = this.bidiSpans(n),
            i = r[V.find(r, e - n.from, -1, t)];
          return this.docView.coordsAt(e, t, i.dir == z.RTL);
        }
        coordsForChar(e) {
          return (this.readMeasured(), this.docView.coordsForChar(e));
        }
        get defaultCharacterWidth() {
          return this.viewState.heightOracle.charWidth;
        }
        get defaultLineHeight() {
          return this.viewState.heightOracle.lineHeight;
        }
        get textDirection() {
          return this.viewState.defaultTextDirection;
        }
        textDirectionAt(e) {
          return !this.state.facet(ka) ||
            e < this.viewport.from ||
            e > this.viewport.to
            ? this.textDirection
            : (this.readMeasured(), this.docView.textDirectionAt(e));
        }
        get lineWrapping() {
          return this.viewState.heightOracle.lineWrapping;
        }
        bidiSpans(e) {
          if (e.length > ms) return Rn(e.length);
          let t = this.textDirectionAt(e.from),
            n;
          for (let r of this.bidiCache)
            if (
              r.from == e.from &&
              r.dir == t &&
              (r.fresh || jn(r.isolates, (n = Vn(this, e))))
            )
              return r.order;
          n ||= Vn(this, e);
          let r = Ln(e.text, t, n);
          return (this.bidiCache.push(new gs(e.from, e.to, t, n, !0, r)), r);
        }
        get hasFocus() {
          return (
            (this.dom.ownerDocument.hasFocus() ||
              (F.safari &&
                this.inputState?.lastContextMenu > Date.now() - 3e4)) &&
            this.root.activeElement == this.contentDOM
          );
        }
        focus() {
          this.observer.ignore(() => {
            (xn(this.contentDOM), this.docView.updateSelection());
          });
        }
        setRoot(e) {
          this._root != e &&
            ((this._root = e),
            this.observer.setWindow(
              (e.nodeType == 9 ? e : e.ownerDocument).defaultView || window,
            ),
            this.mountStyles());
        }
        destroy() {
          this.root.activeElement == this.contentDOM && this.contentDOM.blur();
          for (let e of this.plugins) e.destroy(this);
          ((this.plugins = []),
            this.inputState.destroy(),
            this.docView.destroy(),
            this.dom.remove(),
            this.observer.destroy(),
            this.measureScheduled > -1 &&
              this.win.cancelAnimationFrame(this.measureScheduled),
            (this.destroyed = !0));
        }
        static scrollIntoView(e, t = {}) {
          return Na.of(
            new Ma(
              typeof e == `number` ? E.cursor(e) : e,
              t.y ?? `nearest`,
              t.x ?? `nearest`,
              t.yMargin ?? 5,
              t.xMargin ?? 5,
            ),
          );
        }
        scrollSnapshot() {
          let { scrollTop: e, scrollLeft: t } = this.scrollDOM,
            n = this.viewState.scrollAnchorAt(e);
          return Na.of(
            new Ma(E.cursor(n.from), `start`, `start`, n.top - e, t, !0),
          );
        }
        setTabFocusMode(e) {
          e == null
            ? (this.inputState.tabFocusMode =
                this.inputState.tabFocusMode < 0 ? 0 : -1)
            : typeof e == `boolean`
              ? (this.inputState.tabFocusMode = e ? 0 : -1)
              : this.inputState.tabFocusMode != 0 &&
                (this.inputState.tabFocusMode = Date.now() + e);
        }
        static domEventHandlers(e) {
          return U.define(() => ({}), { eventHandlers: e });
        }
        static domEventObservers(e) {
          return U.define(() => ({}), { eventObservers: e });
        }
        static theme(e, t) {
          let n = Gt.newName(),
            r = [rs.of(n), qa.of(ci(`.${n}`, e))];
          return (t && t.dark && r.push(is.of(!0)), r);
        }
        static baseTheme(e) {
          return ht.lowest(qa.of(ci(`.` + as, e, cs)));
        }
        static findFromDOM(e) {
          let t = e.querySelector(`.cm-content`);
          return ((t && W.get(t)) || W.get(e))?.root?.view || null;
        }
      }),
      (Q.styleModule = qa),
      (Q.inputHandler = Ta),
      (Q.clipboardInputFilter = Da),
      (Q.clipboardOutputFilter = Oa),
      (Q.scrollHandler = ja),
      (Q.focusChangeEffect = Ea),
      (Q.perLineTextDirection = ka),
      (Q.exceptionSink = Ca),
      (Q.updateListener = wa),
      (Q.editable = Fa),
      (Q.mouseSelectionStyle = Sa),
      (Q.dragMovesSelection = xa),
      (Q.clickAddsSelectionRange = ba),
      (Q.decorations = Va),
      (Q.blockWrappers = Ha),
      (Q.outerDecorations = Ua),
      (Q.atomicRanges = Wa),
      (Q.bidiIsolatedRanges = Ga),
      (Q.cursorScrollMargin = D.define({
        combine: (e) => {
          let t = 5,
            n = 5;
          for (let r of e)
            typeof r == `number` ? (t = n = r) : ({ x: t, y: n } = r);
          return { x: t, y: n };
        },
      })),
      (Q.scrollMargins = Ka),
      (Q.darkTheme = is),
      (Q.cspNonce = D.define({ combine: (e) => (e.length ? e[0] : ``) })),
      (Q.contentAttributes = Ba),
      (Q.editorAttributes = za),
      (Q.lineWrapping = Q.contentAttributes.of({ class: `cm-lineWrapping` })),
      (Q.announce = O.define()),
      (ms = 4096),
      (hs = {}),
      (gs = class e {
        constructor(e, t, n, r, i, a) {
          ((this.from = e),
            (this.to = t),
            (this.dir = n),
            (this.isolates = r),
            (this.fresh = i),
            (this.order = a));
        }
        static update(t, n) {
          if (n.empty && !t.some((e) => e.fresh)) return t;
          let r = [],
            i = t.length ? t[t.length - 1].dir : z.LTR;
          for (let a = Math.max(0, t.length - 10); a < t.length; a++) {
            let o = t[a];
            o.dir == i &&
              !n.touchesRange(o.from, o.to) &&
              r.push(
                new e(
                  n.mapPos(o.from, 1),
                  n.mapPos(o.to, -1),
                  o.dir,
                  o.isolates,
                  !1,
                  o.order,
                ),
              );
          }
          return r;
        }
      }),
      (_s = F.mac ? `mac` : F.windows ? `win` : F.linux ? `linux` : `key`),
      (vs = ht.default(
        Q.domEventHandlers({
          keydown(e, t) {
            return vi(hi(t.state), e, t, `editor`);
          },
        }),
      )),
      (ys = D.define({ enables: vs })),
      (bs = new WeakMap()),
      (xs = null),
      (Ss = 4e3),
      (Cs = null),
      (ws = class e {
        constructor(e, t, n, r, i) {
          ((this.className = e),
            (this.left = t),
            (this.top = n),
            (this.width = r),
            (this.height = i));
        }
        draw() {
          let e = document.createElement(`div`);
          return ((e.className = this.className), this.adjust(e), e);
        }
        update(e, t) {
          return t.className == this.className && (this.adjust(e), !0);
        }
        adjust(e) {
          ((e.style.left = this.left + `px`),
            (e.style.top = this.top + `px`),
            this.width != null && (e.style.width = this.width + `px`),
            (e.style.height = this.height + `px`));
        }
        eq(e) {
          return (
            this.left == e.left &&
            this.top == e.top &&
            this.width == e.width &&
            this.height == e.height &&
            this.className == e.className
          );
        }
        static forRange(t, n, r) {
          if (r.empty) {
            let i = t.coordsAtPos(r.head, r.assoc || 1);
            if (!i) return [];
            let a = yi(t);
            return [
              new e(n, i.left - a.left, i.top - a.top, null, i.bottom - i.top),
            ];
          }
          return xi(t, n, r);
        }
      }),
      (Ts = class {
        constructor(e, t) {
          ((this.view = e),
            (this.layer = t),
            (this.drawn = []),
            (this.scaleX = 1),
            (this.scaleY = 1),
            (this.measureReq = {
              read: this.measure.bind(this),
              write: this.draw.bind(this),
            }),
            (this.dom = e.scrollDOM.appendChild(document.createElement(`div`))),
            this.dom.classList.add(`cm-layer`),
            t.above && this.dom.classList.add(`cm-layer-above`),
            t.class && this.dom.classList.add(t.class),
            this.scale(),
            this.dom.setAttribute(`aria-hidden`, `true`),
            this.setOrder(e.state),
            e.requestMeasure(this.measureReq),
            t.mount && t.mount(this.dom, e));
        }
        update(e) {
          (e.startState.facet(Es) != e.state.facet(Es) &&
            this.setOrder(e.state),
            (this.layer.update(e, this.dom) || e.geometryChanged) &&
              (this.scale(), e.view.requestMeasure(this.measureReq)));
        }
        docViewUpdate(e) {
          this.layer.updateOnDocViewUpdate !== !1 &&
            e.requestMeasure(this.measureReq);
        }
        setOrder(e) {
          let t = 0,
            n = e.facet(Es);
          for (; t < n.length && n[t] != this.layer; ) t++;
          this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - t);
        }
        measure() {
          return this.layer.markers(this.view);
        }
        scale() {
          let { scaleX: e, scaleY: t } = this.view;
          (e != this.scaleX || t != this.scaleY) &&
            ((this.scaleX = e),
            (this.scaleY = t),
            (this.dom.style.transform = `scale(${1 / e}, ${1 / t})`));
        }
        draw(e) {
          if (
            e.length != this.drawn.length ||
            e.some((e, t) => !Si(e, this.drawn[t]))
          ) {
            let t = this.dom.firstChild,
              n = 0;
            for (let r of e)
              r.update &&
              t &&
              r.constructor &&
              this.drawn[n].constructor &&
              r.update(t, this.drawn[n])
                ? ((t = t.nextSibling), n++)
                : this.dom.insertBefore(r.draw(), t);
            for (; t; ) {
              let e = t.nextSibling;
              (t.remove(), (t = e));
            }
            ((this.drawn = e),
              F.webkit &&
                (this.dom.style.display = this.dom.firstChild ? `` : `none`));
          }
        }
        destroy() {
          (this.layer.destroy && this.layer.destroy(this.dom, this.view),
            this.dom.remove());
        }
      }),
      (Es = D.define()),
      (Ds = D.define({
        combine(e) {
          return He(
            e,
            {
              cursorBlinkRate: 1200,
              drawRangeCursor: !0,
              iosSelectionHandles: !0,
            },
            {
              cursorBlinkRate: (e, t) => Math.min(e, t),
              drawRangeCursor: (e, t) => e || t,
            },
          );
        },
      })),
      (Os = Ci({
        above: !0,
        markers(e) {
          let { state: t } = e,
            n = t.facet(Ds),
            r = [];
          for (let i of t.selection.ranges) {
            let a = i == t.selection.main;
            if (
              i.empty ||
              (n.drawRangeCursor && !(a && F.ios && n.iosSelectionHandles))
            ) {
              let t = a
                  ? `cm-cursor cm-cursor-primary`
                  : `cm-cursor cm-cursor-secondary`,
                n = i.empty ? i : E.cursor(i.head, i.assoc);
              for (let i of ws.forRange(e, t, n)) r.push(i);
            }
          }
          return r;
        },
        update(e, t) {
          e.transactions.some((e) => e.selection) &&
            (t.style.animationName =
              t.style.animationName == `cm-blink` ? `cm-blink2` : `cm-blink`);
          let n = Ti(e);
          return (n && Ei(e.state, t), e.docChanged || e.selectionSet || n);
        },
        mount(e, t) {
          Ei(t.state, e);
        },
        class: `cm-cursorLayer`,
      })),
      (ks = Ci({
        above: !1,
        markers(e) {
          let t = [],
            { main: n, ranges: r } = e.state.selection;
          for (let n of r)
            if (!n.empty)
              for (let r of ws.forRange(e, `cm-selectionBackground`, n))
                t.push(r);
          if (F.ios && !n.empty && e.state.facet(Ds).iosSelectionHandles) {
            for (let r of ws.forRange(
              e,
              `cm-selectionHandle cm-selectionHandle-start`,
              E.cursor(n.from, 1),
            ))
              t.push(r);
            for (let r of ws.forRange(
              e,
              `cm-selectionHandle cm-selectionHandle-end`,
              E.cursor(n.to, 1),
            ))
              t.push(r);
          }
          return t;
        },
        update(e, t) {
          return e.docChanged || e.selectionSet || e.viewportChanged || Ti(e);
        },
        class: `cm-selectionLayer`,
      })),
      (As = ht.highest(
        Q.theme({
          ".cm-line": {
            "& ::selection, &::selection": {
              backgroundColor: `transparent !important`,
            },
            caretColor: `transparent !important`,
          },
          ".cm-content": {
            caretColor: `transparent !important`,
            "& :focus": {
              caretColor: `initial !important`,
              "&::selection, & ::selection": {
                backgroundColor: `Highlight !important`,
              },
            },
          },
        }),
      )),
      (js = class {
        constructor(e) {
          let {
            regexp: t,
            decoration: n,
            decorate: r,
            boundary: i,
            maxLength: a = 1e3,
          } = e;
          if (!t.global)
            throw RangeError(
              `The regular expression given to MatchDecorator should have its 'g' flag set`,
            );
          if (((this.regexp = t), r))
            this.addMatch = (e, t, n, i) => r(i, n, n + e[0].length, e, t);
          else if (typeof n == `function`)
            this.addMatch = (e, t, r, i) => {
              let a = n(e, t, r);
              a && i(r, r + e[0].length, a);
            };
          else if (n) this.addMatch = (e, t, r, i) => i(r, r + e[0].length, n);
          else
            throw RangeError(
              `Either 'decorate' or 'decoration' should be provided to MatchDecorator`,
            );
          ((this.boundary = i), (this.maxLength = a));
        }
        createDeco(e) {
          let t = new It(),
            n = t.add.bind(t);
          for (let { from: t, to: r } of Oi(e, this.maxLength))
            Di(e.state.doc, this.regexp, t, r, (t, r) =>
              this.addMatch(r, e, t, n),
            );
          return t.finish();
        }
        updateDeco(e, t) {
          let n = 1e9,
            r = -1;
          return (
            e.docChanged &&
              e.changes.iterChanges((t, i, a, o) => {
                o >= e.view.viewport.from &&
                  a <= e.view.viewport.to &&
                  ((n = Math.min(a, n)), (r = Math.max(o, r)));
              }),
            e.viewportMoved || r - n > 1e3
              ? this.createDeco(e.view)
              : r > -1
                ? this.updateRange(e.view, t.map(e.changes), n, r)
                : t
          );
        }
        updateRange(e, t, n, r) {
          for (let i of e.visibleRanges) {
            let a = Math.max(i.from, n),
              o = Math.min(i.to, r);
            if (o >= a) {
              let n = e.state.doc.lineAt(a),
                r = n.to < o ? e.state.doc.lineAt(o) : n,
                s = Math.max(i.from, n.from),
                c = Math.min(i.to, r.to);
              if (this.boundary) {
                for (; a > n.from; a--)
                  if (this.boundary.test(n.text[a - 1 - n.from])) {
                    s = a;
                    break;
                  }
                for (; o < r.to; o++)
                  if (this.boundary.test(r.text[o - r.from])) {
                    c = o;
                    break;
                  }
              }
              let l = [],
                u,
                d = (e, t, n) => l.push(n.range(e, t));
              if (n == r)
                for (
                  this.regexp.lastIndex = s - n.from;
                  (u = this.regexp.exec(n.text)) && u.index < c - n.from;

                )
                  this.addMatch(u, e, u.index + n.from, d);
              else
                Di(e.state.doc, this.regexp, s, c, (t, n) =>
                  this.addMatch(n, e, t, d),
                );
              t = t.update({
                filterFrom: s,
                filterTo: c,
                filter: (e, t) => e < s || t > c,
                add: l,
              });
            }
          }
          return t;
        }
      }),
      (Ms = /x/.unicode == null ? `g` : `gu`),
      (Ns = RegExp(
        `[\0-\b
--­؜​‎‏\u2028\u2029‭‮⁦⁧⁩﻿￹-￼]`,
        Ms,
      )),
      (Ps = {
        0: `null`,
        7: `bell`,
        8: `backspace`,
        10: `newline`,
        11: `vertical tab`,
        13: `carriage return`,
        27: `escape`,
        8203: `zero width space`,
        8204: `zero width non-joiner`,
        8205: `zero width joiner`,
        8206: `left-to-right mark`,
        8207: `right-to-left mark`,
        8232: `line separator`,
        8237: `left-to-right override`,
        8238: `right-to-left override`,
        8294: `left-to-right isolate`,
        8295: `right-to-left isolate`,
        8297: `pop directional isolate`,
        8233: `paragraph separator`,
        65279: `zero width no-break space`,
        65532: `object replacement`,
      }),
      (Fs = null),
      (Is = D.define({
        combine(e) {
          let t = He(e, {
            render: null,
            specialChars: Ns,
            addSpecialChars: null,
          });
          return (
            (t.replaceTabs = !ki()) &&
              (t.specialChars = RegExp(`	|` + t.specialChars.source, Ms)),
            t.addSpecialChars &&
              (t.specialChars = RegExp(
                t.specialChars.source + `|` + t.addSpecialChars.source,
                Ms,
              )),
            t
          );
        },
      })),
      (Ls = null),
      (Rs = `•`),
      (zs = class extends I {
        constructor(e, t) {
          (super(), (this.options = e), (this.code = t));
        }
        eq(e) {
          return e.code == this.code;
        }
        toDOM(e) {
          let t = Mi(this.code),
            n =
              e.state.phrase(`Control character`) +
              ` ` +
              (Ps[this.code] || `0x` + this.code.toString(16)),
            r = this.options.render && this.options.render(this.code, n, t);
          if (r) return r;
          let i = document.createElement(`span`);
          return (
            (i.textContent = t),
            (i.title = n),
            i.setAttribute(`aria-label`, n),
            (i.className = `cm-specialChar`),
            i
          );
        }
        ignoreEvent() {
          return !1;
        }
      }),
      (Bs = class extends I {
        constructor(e) {
          (super(), (this.width = e));
        }
        eq(e) {
          return e.width == this.width;
        }
        toDOM() {
          let e = document.createElement(`span`);
          return (
            (e.textContent = `	`),
            (e.className = `cm-tab`),
            (e.style.width = this.width + `px`),
            e
          );
        }
        ignoreEvent() {
          return !1;
        }
      }),
      (Vs = class extends I {
        constructor(e) {
          (super(), (this.content = e));
        }
        toDOM(e) {
          let t = document.createElement(`span`);
          return (
            (t.className = `cm-placeholder`),
            (t.style.pointerEvents = `none`),
            t.appendChild(
              typeof this.content == `string`
                ? document.createTextNode(this.content)
                : typeof this.content == `function`
                  ? this.content(e)
                  : this.content.cloneNode(!0),
            ),
            t.setAttribute(`aria-hidden`, `true`),
            t
          );
        }
        coordsAt(e) {
          let t = e.firstChild ? un(e.firstChild) : [];
          if (!t.length) return null;
          let n = window.getComputedStyle(e.parentNode),
            r = gn(t[0], n.direction != `rtl`),
            i = parseInt(n.lineHeight);
          return r.bottom - r.top > i * 1.5
            ? { left: r.left, right: r.right, top: r.top, bottom: r.top + i }
            : r;
        }
        ignoreEvent() {
          return !1;
        }
      }),
      (Hs = `-10000px`),
      (Us = class {
        constructor(e, t, n, r) {
          ((this.facet = t),
            (this.createTooltipView = n),
            (this.removeTooltipView = r),
            (this.input = e.state.facet(t)),
            (this.tooltips = this.input.filter((e) => e)));
          let i = null;
          this.tooltipViews = this.tooltips.map((e) => (i = n(e, i)));
        }
        update(e, t) {
          var n;
          let r = e.state.facet(this.facet),
            i = r.filter((e) => e);
          if (r === this.input) {
            for (let t of this.tooltipViews) t.update && t.update(e);
            return !1;
          }
          let a = [],
            o = t ? [] : null;
          for (let n = 0; n < i.length; n++) {
            let r = i[n],
              s = -1;
            if (r) {
              for (let e = 0; e < this.tooltips.length; e++) {
                let t = this.tooltips[e];
                t && t.create == r.create && (s = e);
              }
              if (s < 0)
                ((a[n] = this.createTooltipView(r, n ? a[n - 1] : null)),
                  o && (o[n] = !!r.above));
              else {
                let r = (a[n] = this.tooltipViews[s]);
                (o && (o[n] = t[s]), r.update && r.update(e));
              }
            }
          }
          for (let e of this.tooltipViews)
            a.indexOf(e) < 0 &&
              (this.removeTooltipView(e), (n = e.destroy) == null || n.call(e));
          return (
            t && (o.forEach((e, n) => (t[n] = e)), (t.length = o.length)),
            (this.input = r),
            (this.tooltips = i),
            (this.tooltipViews = a),
            !0
          );
        }
      }),
      (Ws = D.define({
        combine: (e) => ({
          position: F.ios
            ? `absolute`
            : e.find((e) => e.position)?.position || `fixed`,
          parent: e.find((e) => e.parent)?.parent || null,
          tooltipSpace: e.find((e) => e.tooltipSpace)?.tooltipSpace || Pi,
        }),
      })),
      (Gs = new WeakMap()),
      (Ks = U.fromClass(
        class {
          constructor(e) {
            ((this.view = e),
              (this.above = []),
              (this.inView = !0),
              (this.madeAbsolute = !1),
              (this.lastTransaction = 0),
              (this.measureTimeout = -1));
            let t = e.state.facet(Ws);
            ((this.position = t.position),
              (this.parent = t.parent),
              (this.classes = e.themeClasses),
              this.createContainer(),
              (this.measureReq = {
                read: this.readMeasure.bind(this),
                write: this.writeMeasure.bind(this),
                key: this,
              }),
              (this.resizeObserver =
                typeof ResizeObserver == `function`
                  ? new ResizeObserver(() => this.measureSoon())
                  : null),
              (this.manager = new Us(
                e,
                Ys,
                (e, t) => this.createTooltip(e, t),
                (e) => {
                  (this.resizeObserver && this.resizeObserver.unobserve(e.dom),
                    e.dom.remove());
                },
              )),
              (this.above = this.manager.tooltips.map((e) => !!e.above)),
              (this.intersectionObserver =
                typeof IntersectionObserver == `function`
                  ? new IntersectionObserver(
                      (e) => {
                        Date.now() > this.lastTransaction - 50 &&
                          e.length > 0 &&
                          e[e.length - 1].intersectionRatio < 1 &&
                          this.measureSoon();
                      },
                      { threshold: [1] },
                    )
                  : null),
              this.observeIntersection(),
              e.win.addEventListener(
                `resize`,
                (this.measureSoon = this.measureSoon.bind(this)),
              ),
              this.maybeMeasure());
          }
          createContainer() {
            this.parent
              ? ((this.container = document.createElement(`div`)),
                (this.container.style.position = `relative`),
                (this.container.className = this.view.themeClasses),
                this.parent.appendChild(this.container))
              : (this.container = this.view.dom);
          }
          observeIntersection() {
            if (this.intersectionObserver) {
              this.intersectionObserver.disconnect();
              for (let e of this.manager.tooltipViews)
                this.intersectionObserver.observe(e.dom);
            }
          }
          measureSoon() {
            this.measureTimeout < 0 &&
              (this.measureTimeout = setTimeout(() => {
                ((this.measureTimeout = -1), this.maybeMeasure());
              }, 50));
          }
          update(e) {
            e.transactions.length && (this.lastTransaction = Date.now());
            let t = this.manager.update(e, this.above);
            t && this.observeIntersection();
            let n = t || e.geometryChanged,
              r = e.state.facet(Ws);
            if (r.position != this.position && !this.madeAbsolute) {
              this.position = r.position;
              for (let e of this.manager.tooltipViews)
                e.dom.style.position = this.position;
              n = !0;
            }
            if (r.parent != this.parent) {
              (this.parent && this.container.remove(),
                (this.parent = r.parent),
                this.createContainer());
              for (let e of this.manager.tooltipViews)
                this.container.appendChild(e.dom);
              n = !0;
            } else
              this.parent &&
                this.view.themeClasses != this.classes &&
                (this.classes = this.container.className =
                  this.view.themeClasses);
            n && this.maybeMeasure();
          }
          createTooltip(e, t) {
            let n = e.create(this.view),
              r = t ? t.dom : null;
            if (
              (n.dom.classList.add(`cm-tooltip`),
              e.arrow &&
                !n.dom.querySelector(`.cm-tooltip > .cm-tooltip-arrow`))
            ) {
              let e = document.createElement(`div`);
              ((e.className = `cm-tooltip-arrow`), n.dom.appendChild(e));
            }
            return (
              (n.dom.style.position = this.position),
              (n.dom.style.top = Hs),
              (n.dom.style.left = `0px`),
              this.container.insertBefore(n.dom, r),
              n.mount && n.mount(this.view),
              this.resizeObserver && this.resizeObserver.observe(n.dom),
              n
            );
          }
          destroy() {
            var e, t, n;
            this.view.win.removeEventListener(`resize`, this.measureSoon);
            for (let t of this.manager.tooltipViews)
              (t.dom.remove(), (e = t.destroy) == null || e.call(t));
            (this.parent && this.container.remove(),
              (t = this.resizeObserver) == null || t.disconnect(),
              (n = this.intersectionObserver) == null || n.disconnect(),
              clearTimeout(this.measureTimeout));
          }
          readMeasure() {
            let e = 1,
              t = 1,
              n = !1;
            if (this.position == `fixed` && this.manager.tooltipViews.length) {
              let { dom: e } = this.manager.tooltipViews[0];
              if (F.safari) {
                let t = e.getBoundingClientRect();
                n = Math.abs(t.top + 1e4) > 1 || Math.abs(t.left) > 1;
              } else
                n =
                  !!e.offsetParent &&
                  e.offsetParent != this.container.ownerDocument.body;
            }
            if (n || this.position == `absolute`) {
              if (this.parent) {
                let n = this.parent.getBoundingClientRect();
                n.width &&
                  n.height &&
                  ((e = n.width / this.parent.offsetWidth),
                  (t = n.height / this.parent.offsetHeight));
              } else ({ scaleX: e, scaleY: t } = this.view.viewState);
            }
            let r = this.view.scrollDOM.getBoundingClientRect(),
              i = Hn(this.view);
            return {
              visible: {
                left: r.left + i.left,
                top: r.top + i.top,
                right: r.right - i.right,
                bottom: r.bottom - i.bottom,
              },
              parent: this.parent
                ? this.container.getBoundingClientRect()
                : this.view.dom.getBoundingClientRect(),
              pos: this.manager.tooltips.map((e, t) => {
                let n = this.manager.tooltipViews[t];
                return n.getCoords
                  ? n.getCoords(e.pos)
                  : this.view.coordsAtPos(e.pos);
              }),
              size: this.manager.tooltipViews.map(({ dom: e }) =>
                e.getBoundingClientRect(),
              ),
              space: this.view.state.facet(Ws).tooltipSpace(this.view),
              scaleX: e,
              scaleY: t,
              makeAbsolute: n,
            };
          }
          writeMeasure(e) {
            if (e.makeAbsolute) {
              ((this.madeAbsolute = !0), (this.position = `absolute`));
              for (let e of this.manager.tooltipViews)
                e.dom.style.position = `absolute`;
            }
            let { visible: t, space: n, scaleX: r, scaleY: i } = e,
              a = [];
            for (let o = 0; o < this.manager.tooltips.length; o++) {
              let s = this.manager.tooltips[o],
                c = this.manager.tooltipViews[o],
                { dom: l } = c,
                u = e.pos[o],
                d = e.size[o];
              if (
                !u ||
                (s.clip !== !1 &&
                  (u.bottom <= Math.max(t.top, n.top) ||
                    u.top >= Math.min(t.bottom, n.bottom) ||
                    u.right < Math.max(t.left, n.left) - 0.1 ||
                    u.left > Math.min(t.right, n.right) + 0.1))
              ) {
                l.style.top = Hs;
                continue;
              }
              let f = s.arrow ? c.dom.querySelector(`.cm-tooltip-arrow`) : null,
                p = f ? 7 : 0,
                m = d.right - d.left,
                h = Gs.get(c) ?? d.bottom - d.top,
                g = c.offset || Js,
                _ = this.view.textDirection == z.LTR,
                v =
                  d.width > n.right - n.left
                    ? _
                      ? n.left
                      : n.right - d.width
                    : _
                      ? Math.max(
                          n.left,
                          Math.min(u.left - (f ? 14 : 0) + g.x, n.right - m),
                        )
                      : Math.min(
                          Math.max(n.left, u.left - m + (f ? 14 : 0) - g.x),
                          n.right - m,
                        ),
                y = this.above[o];
              !s.strictSide &&
                (y
                  ? u.top - h - p - g.y < n.top
                  : u.bottom + h + p + g.y > n.bottom) &&
                y == n.bottom - u.bottom > u.top - n.top &&
                (y = this.above[o] = !y);
              let ee = (y ? u.top - n.top : n.bottom - u.bottom) - p;
              if (ee < h && c.resize !== !1) {
                if (ee < this.view.defaultLineHeight) {
                  l.style.top = Hs;
                  continue;
                }
                (Gs.set(c, h), (l.style.height = (h = ee) / i + `px`));
              } else l.style.height && (l.style.height = ``);
              let te = y ? u.top - h - p - g.y : u.bottom + p + g.y,
                ne = v + m;
              if (c.overlap !== !0)
                for (let e of a)
                  e.left < ne &&
                    e.right > v &&
                    e.top < te + h &&
                    e.bottom > te &&
                    (te = y ? e.top - h - 2 - p : e.bottom + p + 2);
              if (
                (this.position == `absolute`
                  ? ((l.style.top = (te - e.parent.top) / i + `px`),
                    Fi(l, (v - e.parent.left) / r))
                  : ((l.style.top = te / i + `px`), Fi(l, v / r)),
                f)
              ) {
                let e = u.left + (_ ? g.x : -g.x) - (v + 14 - 7);
                f.style.left = e / r + `px`;
              }
              (c.overlap !== !0 &&
                a.push({ left: v, top: te, right: ne, bottom: te + h }),
                l.classList.toggle(`cm-tooltip-above`, y),
                l.classList.toggle(`cm-tooltip-below`, !y),
                c.positioned && c.positioned(e.space));
            }
          }
          maybeMeasure() {
            if (
              this.manager.tooltips.length &&
              (this.view.inView && this.view.requestMeasure(this.measureReq),
              this.inView != this.view.inView &&
                ((this.inView = this.view.inView), !this.inView))
            )
              for (let e of this.manager.tooltipViews) e.dom.style.top = Hs;
          }
        },
        {
          eventObservers: {
            scroll() {
              this.maybeMeasure();
            },
          },
        },
      )),
      (qs = Q.baseTheme({
        ".cm-tooltip": { zIndex: 500, boxSizing: `border-box` },
        "&light .cm-tooltip": {
          border: `1px solid #bbb`,
          backgroundColor: `#f5f5f5`,
        },
        "&light .cm-tooltip-section:not(:first-child)": {
          borderTop: `1px solid #bbb`,
        },
        "&dark .cm-tooltip": { backgroundColor: `#333338`, color: `white` },
        ".cm-tooltip-arrow": {
          height: `7px`,
          width: `14px`,
          position: `absolute`,
          zIndex: -1,
          overflow: `hidden`,
          "&:before, &:after": {
            content: `''`,
            position: `absolute`,
            width: 0,
            height: 0,
            borderLeft: `7px solid transparent`,
            borderRight: `7px solid transparent`,
          },
          ".cm-tooltip-above &": {
            bottom: `-7px`,
            "&:before": { borderTop: `7px solid #bbb` },
            "&:after": { borderTop: `7px solid #f5f5f5`, bottom: `1px` },
          },
          ".cm-tooltip-below &": {
            top: `-7px`,
            "&:before": { borderBottom: `7px solid #bbb` },
            "&:after": { borderBottom: `7px solid #f5f5f5`, top: `1px` },
          },
        },
        "&dark .cm-tooltip .cm-tooltip-arrow": {
          "&:before": {
            borderTopColor: `#333338`,
            borderBottomColor: `#333338`,
          },
          "&:after": {
            borderTopColor: `transparent`,
            borderBottomColor: `transparent`,
          },
        },
      })),
      (Js = { x: 0, y: 0 }),
      (Ys = D.define({ enables: [Ks, qs] })),
      (Xs = D.define({
        combine(e) {
          let t, n;
          for (let r of e) ((t ||= r.topContainer), (n ||= r.bottomContainer));
          return { topContainer: t, bottomContainer: n };
        },
      })),
      (Zs = U.fromClass(
        class {
          constructor(e) {
            ((this.input = e.state.facet($s)),
              (this.specs = this.input.filter((e) => e)),
              (this.panels = this.specs.map((t) => t(e))));
            let t = e.state.facet(Xs);
            ((this.top = new Qs(e, !0, t.topContainer)),
              (this.bottom = new Qs(e, !1, t.bottomContainer)),
              this.top.sync(this.panels.filter((e) => e.top)),
              this.bottom.sync(this.panels.filter((e) => !e.top)));
            for (let e of this.panels)
              (e.dom.classList.add(`cm-panel`), e.mount && e.mount());
          }
          update(e) {
            let t = e.state.facet(Xs);
            (this.top.container != t.topContainer &&
              (this.top.sync([]),
              (this.top = new Qs(e.view, !0, t.topContainer))),
              this.bottom.container != t.bottomContainer &&
                (this.bottom.sync([]),
                (this.bottom = new Qs(e.view, !1, t.bottomContainer))),
              this.top.syncClasses(),
              this.bottom.syncClasses());
            let n = e.state.facet($s);
            if (n != this.input) {
              let t = n.filter((e) => e),
                r = [],
                i = [],
                a = [],
                o = [];
              for (let n of t) {
                let t = this.specs.indexOf(n),
                  s;
                (t < 0
                  ? ((s = n(e.view)), o.push(s))
                  : ((s = this.panels[t]), s.update && s.update(e)),
                  r.push(s),
                  (s.top ? i : a).push(s));
              }
              ((this.specs = t),
                (this.panels = r),
                this.top.sync(i),
                this.bottom.sync(a));
              for (let e of o)
                (e.dom.classList.add(`cm-panel`), e.mount && e.mount());
            } else for (let t of this.panels) t.update && t.update(e);
          }
          destroy() {
            (this.top.sync([]), this.bottom.sync([]));
          }
        },
        {
          provide: (e) =>
            Q.scrollMargins.of((t) => {
              let n = t.plugin(e);
              return (
                n && {
                  top: n.top.scrollMargin(),
                  bottom: n.bottom.scrollMargin(),
                }
              );
            }),
        },
      )),
      (Qs = class {
        constructor(e, t, n) {
          ((this.view = e),
            (this.top = t),
            (this.container = n),
            (this.dom = void 0),
            (this.classes = ``),
            (this.panels = []),
            this.syncClasses());
        }
        sync(e) {
          for (let t of this.panels)
            t.destroy && e.indexOf(t) < 0 && t.destroy();
          ((this.panels = e), this.syncDOM());
        }
        syncDOM() {
          if (this.panels.length == 0) {
            this.dom &&= (this.dom.remove(), void 0);
            return;
          }
          if (!this.dom) {
            ((this.dom = document.createElement(`div`)),
              (this.dom.className = this.top
                ? `cm-panels cm-panels-top`
                : `cm-panels cm-panels-bottom`),
              (this.dom.style[this.top ? `top` : `bottom`] = `0`));
            let e = this.container || this.view.dom;
            e.insertBefore(this.dom, this.top ? e.firstChild : null);
          }
          let e = this.dom.firstChild;
          for (let t of this.panels)
            if (t.dom.parentNode == this.dom) {
              for (; e != t.dom; ) e = Ri(e);
              e = e.nextSibling;
            } else this.dom.insertBefore(t.dom, e);
          for (; e; ) e = Ri(e);
        }
        scrollMargin() {
          return !this.dom || this.container
            ? 0
            : Math.max(
                0,
                this.top
                  ? this.dom.getBoundingClientRect().bottom -
                      Math.max(
                        0,
                        this.view.scrollDOM.getBoundingClientRect().top,
                      )
                  : Math.min(
                      innerHeight,
                      this.view.scrollDOM.getBoundingClientRect().bottom,
                    ) - this.dom.getBoundingClientRect().top,
              );
        }
        syncClasses() {
          if (this.container && this.classes != this.view.themeClasses) {
            for (let e of this.classes.split(` `))
              e && this.container.classList.remove(e);
            for (let e of (this.classes = this.view.themeClasses).split(` `))
              e && this.container.classList.add(e);
          }
        }
      }),
      ($s = D.define({ enables: Zs })),
      (ec = pt.define({
        create() {
          return [];
        },
        update(e, t) {
          for (let n of t.effects)
            n.is(tc)
              ? (e = [n.value].concat(e))
              : n.is(nc) && (e = e.filter((e) => e != n.value));
          return e;
        },
        provide: (e) => $s.computeN([e], (t) => t.field(e)),
      })),
      (tc = O.define()),
      (nc = O.define()),
      (rc = class extends Nt {
        compare(e) {
          return this == e || (this.constructor == e.constructor && this.eq(e));
        }
        eq(e) {
          return !1;
        }
        destroy(e) {}
      }),
      (rc.prototype.elementClass = ``),
      (rc.prototype.toDOM = void 0),
      (rc.prototype.mapMode = w.TrackBefore),
      (rc.prototype.startSide = rc.prototype.endSide = -1),
      (rc.prototype.point = !0),
      (ic = D.define()),
      (ac = D.define()),
      (oc = D.define()),
      (sc = D.define({ combine: (e) => e.some((e) => e) })),
      (cc = U.fromClass(
        class {
          constructor(e) {
            ((this.view = e),
              (this.domAfter = null),
              (this.prevViewport = e.viewport),
              (this.dom = document.createElement(`div`)),
              (this.dom.className = `cm-gutters cm-gutters-before`),
              this.dom.setAttribute(`aria-hidden`, `true`),
              (this.dom.style.minHeight =
                this.view.contentHeight / this.view.scaleY + `px`),
              (this.gutters = e.state.facet(oc).map((t) => new uc(e, t))),
              (this.fixed = !e.state.facet(sc)));
            for (let e of this.gutters)
              e.config.side == `after`
                ? this.getDOMAfter().appendChild(e.dom)
                : this.dom.appendChild(e.dom);
            (this.fixed && (this.dom.style.position = `sticky`),
              this.syncGutters(!1),
              e.scrollDOM.insertBefore(this.dom, e.contentDOM));
          }
          getDOMAfter() {
            return (
              this.domAfter ||
                ((this.domAfter = document.createElement(`div`)),
                (this.domAfter.className = `cm-gutters cm-gutters-after`),
                this.domAfter.setAttribute(`aria-hidden`, `true`),
                (this.domAfter.style.minHeight =
                  this.view.contentHeight / this.view.scaleY + `px`),
                (this.domAfter.style.position = this.fixed ? `sticky` : ``),
                this.view.scrollDOM.appendChild(this.domAfter)),
              this.domAfter
            );
          }
          update(e) {
            if (this.updateGutters(e)) {
              let t = this.prevViewport,
                n = e.view.viewport,
                r = Math.min(t.to, n.to) - Math.max(t.from, n.from);
              this.syncGutters(r < (n.to - n.from) * 0.8);
            }
            if (e.geometryChanged) {
              let e = this.view.contentHeight / this.view.scaleY + `px`;
              ((this.dom.style.minHeight = e),
                this.domAfter && (this.domAfter.style.minHeight = e));
            }
            (this.view.state.facet(sc) != !this.fixed &&
              ((this.fixed = !this.fixed),
              (this.dom.style.position = this.fixed ? `sticky` : ``),
              this.domAfter &&
                (this.domAfter.style.position = this.fixed ? `sticky` : ``)),
              (this.prevViewport = e.view.viewport));
          }
          syncGutters(e) {
            let t = this.dom.nextSibling;
            e && (this.dom.remove(), this.domAfter && this.domAfter.remove());
            let n = M.iter(this.view.state.facet(ic), this.view.viewport.from),
              r = [],
              i = this.gutters.map(
                (e) =>
                  new lc(e, this.view.viewport, -this.view.documentPadding.top),
              );
            for (let e of this.view.viewportLineBlocks)
              if ((r.length && (r = []), Array.isArray(e.type))) {
                let t = !0;
                for (let a of e.type)
                  if (a.type == L.Text && t) {
                    Ui(n, r, a.from);
                    for (let e of i) e.line(this.view, a, r);
                    t = !1;
                  } else if (a.widget) for (let e of i) e.widget(this.view, a);
              } else if (e.type == L.Text) {
                Ui(n, r, e.from);
                for (let t of i) t.line(this.view, e, r);
              } else if (e.widget) for (let t of i) t.widget(this.view, e);
            for (let e of i) e.finish();
            e &&
              (this.view.scrollDOM.insertBefore(this.dom, t),
              this.domAfter && this.view.scrollDOM.appendChild(this.domAfter));
          }
          updateGutters(e) {
            let t = e.startState.facet(oc),
              n = e.state.facet(oc),
              r =
                e.docChanged ||
                e.heightChanged ||
                e.viewportChanged ||
                !M.eq(
                  e.startState.facet(ic),
                  e.state.facet(ic),
                  e.view.viewport.from,
                  e.view.viewport.to,
                );
            if (t == n) for (let t of this.gutters) t.update(e) && (r = !0);
            else {
              r = !0;
              let i = [];
              for (let r of n) {
                let n = t.indexOf(r);
                n < 0
                  ? i.push(new uc(this.view, r))
                  : (this.gutters[n].update(e), i.push(this.gutters[n]));
              }
              for (let e of this.gutters)
                (e.dom.remove(), i.indexOf(e) < 0 && e.destroy());
              for (let e of i)
                e.config.side == `after`
                  ? this.getDOMAfter().appendChild(e.dom)
                  : this.dom.appendChild(e.dom);
              this.gutters = i;
            }
            return r;
          }
          destroy() {
            for (let e of this.gutters) e.destroy();
            (this.dom.remove(), this.domAfter && this.domAfter.remove());
          }
        },
        {
          provide: (e) =>
            Q.scrollMargins.of((t) => {
              let n = t.plugin(e);
              if (!n || n.gutters.length == 0 || !n.fixed) return null;
              let r = n.dom.offsetWidth * t.scaleX,
                i = n.domAfter ? n.domAfter.offsetWidth * t.scaleX : 0;
              return t.textDirection == z.LTR
                ? { left: r, right: i }
                : { right: r, left: i };
            }),
        },
      )),
      (lc = class {
        constructor(e, t, n) {
          ((this.gutter = e),
            (this.height = n),
            (this.i = 0),
            (this.cursor = M.iter(e.markers, t.from)));
        }
        addElement(e, t, n) {
          let { gutter: r } = this,
            i = (t.top - this.height) / e.scaleY,
            a = t.height / e.scaleY;
          if (this.i == r.elements.length) {
            let t = new dc(e, a, i, n);
            (r.elements.push(t), r.dom.appendChild(t.dom));
          } else r.elements[this.i].update(e, a, i, n);
          ((this.height = t.bottom), this.i++);
        }
        line(e, t, n) {
          let r = [];
          (Ui(this.cursor, r, t.from), n.length && (r = r.concat(n)));
          let i = this.gutter.config.lineMarker(e, t, r);
          i && r.unshift(i);
          let a = this.gutter;
          (r.length != 0 || a.config.renderEmptyElements) &&
            this.addElement(e, t, r);
        }
        widget(e, t) {
          let n = this.gutter.config.widgetMarker(e, t.widget, t),
            r = n ? [n] : null;
          for (let n of e.state.facet(ac)) {
            let i = n(e, t.widget, t);
            i && (r ||= []).push(i);
          }
          r && this.addElement(e, t, r);
        }
        finish() {
          let e = this.gutter;
          for (; e.elements.length > this.i; ) {
            let t = e.elements.pop();
            (e.dom.removeChild(t.dom), t.destroy());
          }
        }
      }),
      (uc = class {
        constructor(e, t) {
          ((this.view = e),
            (this.config = t),
            (this.elements = []),
            (this.spacer = null),
            (this.dom = document.createElement(`div`)),
            (this.dom.className =
              `cm-gutter` +
              (this.config.class ? ` ` + this.config.class : ``)));
          for (let n in t.domEventHandlers)
            this.dom.addEventListener(n, (r) => {
              let i = r.target,
                a;
              if (i != this.dom && this.dom.contains(i)) {
                for (; i.parentNode != this.dom; ) i = i.parentNode;
                let e = i.getBoundingClientRect();
                a = (e.top + e.bottom) / 2;
              } else a = r.clientY;
              let o = e.lineBlockAtHeight(a - e.documentTop);
              t.domEventHandlers[n](e, o, r) && r.preventDefault();
            });
          ((this.markers = Hi(t.markers(e))),
            t.initialSpacer &&
              ((this.spacer = new dc(e, 0, 0, [t.initialSpacer(e)])),
              this.dom.appendChild(this.spacer.dom),
              (this.spacer.dom.style.cssText += `visibility: hidden; pointer-events: none`)));
        }
        update(e) {
          let t = this.markers;
          if (
            ((this.markers = Hi(this.config.markers(e.view))),
            this.spacer && this.config.updateSpacer)
          ) {
            let t = this.config.updateSpacer(this.spacer.markers[0], e);
            t != this.spacer.markers[0] &&
              this.spacer.update(e.view, 0, 0, [t]);
          }
          let n = e.view.viewport;
          return (
            !M.eq(this.markers, t, n.from, n.to) ||
            (this.config.lineMarkerChange
              ? this.config.lineMarkerChange(e)
              : !1)
          );
        }
        destroy() {
          for (let e of this.elements) e.destroy();
        }
      }),
      (dc = class {
        constructor(e, t, n, r) {
          ((this.height = -1),
            (this.above = 0),
            (this.markers = []),
            (this.dom = document.createElement(`div`)),
            (this.dom.className = `cm-gutterElement`),
            this.update(e, t, n, r));
        }
        update(e, t, n, r) {
          (this.height != t &&
            ((this.height = t), (this.dom.style.height = t + `px`)),
            this.above != n &&
              (this.dom.style.marginTop = (this.above = n) ? n + `px` : ``),
            Wi(this.markers, r) || this.setMarkers(e, r));
        }
        setMarkers(e, t) {
          let n = `cm-gutterElement`,
            r = this.dom.firstChild;
          for (let i = 0, a = 0; ; ) {
            let o = a,
              s = i < t.length ? t[i++] : null,
              c = !1;
            if (s) {
              let e = s.elementClass;
              e && (n += ` ` + e);
              for (let e = a; e < this.markers.length; e++)
                if (this.markers[e].compare(s)) {
                  ((o = e), (c = !0));
                  break;
                }
            } else o = this.markers.length;
            for (; a < o; ) {
              let e = this.markers[a++];
              if (e.toDOM) {
                e.destroy(r);
                let t = r.nextSibling;
                (r.remove(), (r = t));
              }
            }
            if (!s) break;
            (s.toDOM &&
              (c ? (r = r.nextSibling) : this.dom.insertBefore(s.toDOM(e), r)),
              c && a++);
          }
          ((this.dom.className = n), (this.markers = t));
        }
        destroy() {
          this.setMarkers(null, []);
        }
      }),
      (fc = D.define()),
      (pc = D.define()),
      (mc = D.define({
        combine(e) {
          return He(
            e,
            { formatNumber: String, domEventHandlers: {} },
            {
              domEventHandlers(e, t) {
                let n = Object.assign({}, e);
                for (let e in t) {
                  let r = n[e],
                    i = t[e];
                  n[e] = r ? (e, t, n) => r(e, t, n) || i(e, t, n) : i;
                }
                return n;
              },
            },
          );
        },
      })),
      (hc = class extends rc {
        constructor(e) {
          (super(), (this.number = e));
        }
        eq(e) {
          return this.number == e.number;
        }
        toDOM() {
          return document.createTextNode(this.number);
        }
      }),
      (gc = oc.compute([mc], (e) => ({
        class: `cm-lineNumbers`,
        renderEmptyElements: !1,
        markers(e) {
          return e.state.facet(fc);
        },
        lineMarker(e, t, n) {
          return n.some((e) => e.toDOM)
            ? null
            : new hc(Gi(e, e.state.doc.lineAt(t.from).number));
        },
        widgetMarker: (e, t, n) => {
          for (let r of e.state.facet(pc)) {
            let i = r(e, t, n);
            if (i) return i;
          }
          return null;
        },
        lineMarkerChange: (e) => e.startState.facet(mc) != e.state.facet(mc),
        initialSpacer(e) {
          return new hc(Gi(e, qi(e.state.doc.lines)));
        },
        updateSpacer(e, t) {
          let n = Gi(t.view, qi(t.view.state.doc.lines));
          return n == e.number ? e : new hc(n);
        },
        domEventHandlers: e.facet(mc).domEventHandlers,
        side: `before`,
      }))));
  }))();
}
function vc(e) {
  return D.define({ combine: e ? (t) => t.concat(e) : void 0 });
}
function yc(e, t, n) {
  let r = e.facet(wl),
    i = bc(e).topNode;
  if (!r || r.allowsNesting)
    for (let e = i; e; e = e.enter(t, n, o.ExcludeBuffers | o.EnterBracketed))
      e.type.isTop && (i = e);
  return i;
}
function bc(e) {
  let t = e.field($.state, !1);
  return t ? t.tree : f.empty;
}
function xc(e, t, n) {
  return l.applyChanges(e, [{ fromA: t, toA: n, fromB: t, toB: n }]);
}
function Sc(e) {
  let t = e.facet(Ol);
  return t.charCodeAt(0) == 9 ? e.tabSize * t.length : t.length;
}
function Cc(e, t) {
  let n = ``,
    r = e.tabSize,
    i = e.facet(Ol)[0];
  if (i == `	`) {
    for (; t >= r; ) ((n += `	`), (t -= r));
    i = ` `;
  }
  for (let e = 0; e < t; e++) n += i;
  return n;
}
function wc(e, t) {
  e instanceof j && (e = new kl(e));
  for (let n of e.state.facet(Dl)) {
    let r = n(e, t);
    if (r !== void 0) return r;
  }
  let n = bc(e.state);
  return n.length >= t ? Tc(e, n, t) : null;
}
function Tc(e, t, n) {
  let r = t.resolveStack(n),
    i = t.resolveInner(n, -1).resolve(n, 0).enterUnfinishedNodesBefore(n);
  if (i != r.node) {
    let e = [];
    for (
      let t = i;
      t &&
      !(
        t.from < r.node.from ||
        t.to > r.node.to ||
        (t.from == r.node.from && t.type == r.node.type)
      );
      t = t.parent
    )
      e.push(t);
    for (let t = e.length - 1; t >= 0; t--) r = { node: e[t], next: r };
  }
  return Ec(r, e, n);
}
function Ec(e, t, n) {
  for (let r = e; r; r = r.next) {
    let e = Oc(r.node);
    if (e) return e(jl.create(t, n, r));
  }
  return 0;
}
function Dc(e) {
  return e.pos == e.options.simulateBreak && e.options.simulateDoubleBreak;
}
function Oc(e) {
  let t = e.type.prop(Al);
  if (t) return t;
  let n = e.firstChild,
    r;
  if (n && (r = n.type.prop(d.closedBy))) {
    let t = e.lastChild,
      n = t && r.indexOf(t.name) > -1;
    return (e) => Nc(e, !0, 1, void 0, n && !Dc(e) ? t.from : void 0);
  }
  return e.parent == null ? kc : null;
}
function kc() {
  return 0;
}
function Ac(e, t) {
  for (let n = t; n; n = n.parent) if (e == n) return !0;
  return !1;
}
function jc(e) {
  let t = e.node,
    n = t.childAfter(t.from),
    r = t.lastChild;
  if (!n) return null;
  let i = e.options.simulateBreak,
    a = e.state.doc.lineAt(n.from),
    o = i == null || i <= a.from ? a.to : Math.min(a.to, i);
  for (let e = n.to; ; ) {
    let i = t.childAfter(e);
    if (!i || i == r) return null;
    if (!i.type.isSkipped) {
      if (i.from >= o) return null;
      let e = /^ */.exec(a.text.slice(n.to - a.from))[0].length;
      return { from: n.from, to: n.to + e };
    }
    e = i.to;
  }
}
function Mc({ closing: e, align: t = !0, units: n = 1 }) {
  return (r) => Nc(r, t, n, e);
}
function Nc(e, t, n, r, i) {
  let a = e.textAfter,
    o = a.match(/^\s*/)[0].length,
    s = (r && a.slice(o, o + r.length) == r) || i == e.pos + o,
    c = t ? jc(e) : null;
  return c
    ? s
      ? e.column(c.from)
      : e.column(c.to)
    : e.baseIndent + (s ? 0 : e.unit * n);
}
function Pc({ except: e, units: t = 1 } = {}) {
  return (n) => {
    let r = e && e.test(n.textAfter);
    return n.baseIndent + (r ? 0 : t * n.unit);
  };
}
function Fc(e) {
  let t = e.firstChild,
    n = e.lastChild;
  return t && t.to < n.from
    ? { from: t.to, to: n.type.isError ? e.to : n.from }
    : null;
}
function Ic(e, t, n) {
  let r = bc(e);
  if (r.length < n) return null;
  let i = r.resolveStack(n, 1),
    a = null;
  for (let o = i; o; o = o.next) {
    let i = o.node;
    if (i.to <= n || i.from > n) continue;
    if (a && i.from < t) break;
    let s = i.type.prop(Pl);
    if (s && (i.to < r.length - 50 || r.length == e.doc.length || !Lc(i))) {
      let r = s(i, e);
      r && r.from <= n && r.from >= t && r.to > n && (a = r);
    }
  }
  return a;
}
function Lc(e) {
  let t = e.lastChild;
  return t && t.to == e.to && t.type.isError;
}
function Rc(e, t, n) {
  for (let r of e.facet(Nl)) {
    let i = r(e, t, n);
    if (i) return i;
  }
  return Ic(e, t, n);
}
function zc(e, t) {
  let n = t.mapPos(e.from, 1),
    r = t.mapPos(e.to, -1);
  return n >= r ? void 0 : { from: n, to: r };
}
function Bc(e) {
  let t = [];
  for (let { head: n } of e.state.selection.ranges)
    t.some((e) => e.from <= n && e.to >= n) || t.push(e.lineBlockAt(n));
  return t;
}
function Vc(e, t, n = t) {
  let r = !1;
  return (
    e.between(t, n, (e, i) => {
      e < n && i > t && (r = !0);
    }),
    r
      ? e.update({
          filterFrom: t,
          filterTo: n,
          filter: (e, r) => e >= n || r <= t,
        })
      : e
  );
}
function Hc(e, t, n) {
  var r;
  let i = null;
  return (
    (r = e.field(Ll, !1)) == null ||
      r.between(t, n, (e, t) => {
        (!i || i.from > e) && (i = { from: e, to: t });
      }),
    i
  );
}
function Uc(e, t, n) {
  let r = !1;
  return (
    e.between(t, t, (e, i) => {
      e == t && i == n && (r = !0);
    }),
    r
  );
}
function Wc(e, t) {
  return e.field(Ll, !1) ? t : t.concat(O.appendConfig.of(Kc()));
}
function Gc(e, t, n = !0) {
  let r = e.state.doc.lineAt(t.from).number,
    i = e.state.doc.lineAt(t.to).number;
  return Q.announce.of(
    `${e.state.phrase(n ? `Folded lines` : `Unfolded lines`)} ${r} ${e.state.phrase(`to`)} ${i}.`,
  );
}
function Kc(e) {
  let t = [Ll, ql];
  return (e && t.push(Wl.of(e)), t);
}
function qc(e, t) {
  let { state: n } = e,
    r = n.facet(Wl),
    i = (t) => {
      let n = e.lineBlockAt(e.posAtDOM(t.target)),
        r = Hc(e.state, n.from, n.to);
      (r && e.dispatch({ effects: Il.of(r) }), t.preventDefault());
    };
  if (r.placeholderDOM) return r.placeholderDOM(e, i, t);
  let a = document.createElement(`span`);
  return (
    (a.textContent = r.placeholderText),
    a.setAttribute(`aria-label`, n.phrase(`folded code`)),
    (a.title = n.phrase(`unfold`)),
    (a.className = `cm-foldPlaceholder`),
    (a.onclick = i),
    a
  );
}
function Jc(e) {
  let t = e.facet(Yl);
  return t.length ? t : e.facet(Xl);
}
function Yc(e, t) {
  let n = [Ql],
    r;
  return (
    e instanceof Jl &&
      (e.module && n.push(Q.styleModule.of(e.module)), (r = e.themeType)),
    t?.fallback
      ? n.push(Xl.of(e))
      : r
        ? n.push(
            Yl.computeN([Q.darkTheme], (t) =>
              t.facet(Q.darkTheme) == (r == `dark`) ? [e] : [],
            ),
          )
        : n.push(Yl.of(e)),
    n
  );
}
function Xc(e) {
  let t = [],
    n = e.matched ? iu : au;
  return (
    t.push(n.range(e.start.from, e.start.to)),
    e.end && t.push(n.range(e.end.from, e.end.to)),
    t
  );
}
function Zc(e) {
  let t = [],
    n = e.facet(ru);
  for (let r of e.selection.ranges) {
    if (!r.empty) continue;
    let i =
      tl(e, r.head, -1, n) ||
      (r.head > 0 && tl(e, r.head - 1, 1, n)) ||
      (n.afterCursor &&
        (tl(e, r.head, 1, n) ||
          (r.head < e.doc.length && tl(e, r.head + 1, -1, n))));
    i && (t = t.concat(n.renderMatch(i, e)));
  }
  return R.set(t, !0);
}
function Qc(e = {}) {
  return [ru.of(e), ou];
}
function $c(e, t, n) {
  let r = e.prop(t < 0 ? d.openedBy : d.closedBy);
  if (r) return r;
  if (e.name.length == 1) {
    let r = n.indexOf(e.name);
    if (r > -1 && r % 2 == +(t < 0)) return [n[r + t]];
  }
  return null;
}
function el(e) {
  let t = e.type.prop(su);
  return t ? t(e.node) : e;
}
function tl(e, t, n, r = {}) {
  let i = r.maxScanDistance || tu,
    a = r.brackets || nu,
    o = bc(e),
    s = o.resolveInner(t, n);
  for (let r = s; r; r = r.parent) {
    let i = $c(r.type, n, a);
    if (i && r.from < r.to) {
      let o = el(r);
      if (o && (n > 0 ? t >= o.from && t < o.to : t > o.from && t <= o.to))
        return nl(e, t, n, r, o, i, a);
    }
  }
  return rl(e, t, n, o, s.type, i, a);
}
function nl(e, t, n, r, i, a, o) {
  let s = r.parent,
    c = { from: i.from, to: i.to },
    l = 0,
    u = s?.cursor();
  if (u && (n < 0 ? u.childBefore(r.from) : u.childAfter(r.to)))
    do
      if (n < 0 ? u.to <= r.from : u.from >= r.to) {
        if (l == 0 && a.indexOf(u.type.name) > -1 && u.from < u.to) {
          let e = el(u);
          return {
            start: c,
            end: e ? { from: e.from, to: e.to } : void 0,
            matched: !0,
          };
        }
        if ($c(u.type, n, o)) l++;
        else if ($c(u.type, -n, o)) {
          if (l == 0) {
            let e = el(u);
            return {
              start: c,
              end: e && e.from < e.to ? { from: e.from, to: e.to } : void 0,
              matched: !1,
            };
          }
          l--;
        }
      }
    while (n < 0 ? u.prevSibling() : u.nextSibling());
  return { start: c, matched: !1 };
}
function rl(e, t, n, r, i, a, o) {
  if (n < 0 ? !t : t == e.doc.length) return null;
  let s = n < 0 ? e.sliceDoc(t - 1, t) : e.sliceDoc(t, t + 1),
    c = o.indexOf(s);
  if (c < 0 || (c % 2 == 0) != n > 0) return null;
  let l = { from: n < 0 ? t - 1 : t, to: n > 0 ? t + 1 : t },
    u = e.doc.iterRange(t, n > 0 ? e.doc.length : 0),
    d = 0;
  for (let e = 0; !u.next().done && e <= a; ) {
    let a = u.value;
    n < 0 && (e += a.length);
    let s = t + e * n;
    for (
      let e = n > 0 ? 0 : a.length - 1, t = n > 0 ? a.length : -1;
      e != t;
      e += n
    ) {
      let t = o.indexOf(a[e]);
      if (!(t < 0 || r.resolveInner(s + e, 1).type != i)) {
        if ((t % 2 == 0) == n > 0) d++;
        else if (d == 1)
          return {
            start: l,
            end: { from: s + e, to: s + e + 1 },
            matched: t >> 1 == c >> 1,
          };
        else d--;
      }
    }
    n > 0 && (e += a.length);
  }
  return u.done ? { start: l, matched: !1 } : null;
}
function il(e, t, n, r = 0, i = 0) {
  t ?? ((t = e.search(/[^\s\u00a0]/)), t == -1 && (t = e.length));
  let a = i;
  for (let i = r; i < t; i++) e.charCodeAt(i) == 9 ? (a += n - (a % n)) : a++;
  return a;
}
function al(e) {
  return {
    name: e.name || ``,
    token: e.token,
    blankLine: e.blankLine || (() => {}),
    startState: e.startState || (() => !0),
    copyState: e.copyState || ol,
    indent: e.indent || (() => null),
    languageData: e.languageData || {},
    tokenTable: e.tokenTable || fu,
    mergeTokens: e.mergeTokens !== !1,
  };
}
function ol(e) {
  if (typeof e != `object`) return e;
  let t = {};
  for (let n in e) {
    let r = e[n];
    t[n] = r instanceof Array ? r.slice() : r;
  }
  return t;
}
function sl(e, t, n, r, i) {
  let a = n >= r && n + t.length <= i && t.prop(e.stateAfter);
  if (a) return { state: e.streamParser.copyState(a), pos: n + t.length };
  for (let a = t.children.length - 1; a >= 0; a--) {
    let o = t.children[a],
      s = n + t.positions[a],
      c = o instanceof f && s < i && sl(e, o, s, r, i);
    if (c) return c;
  }
  return null;
}
function cl(e, t, n, r, i) {
  if (i && n <= 0 && r >= t.length) return t;
  !i && n == 0 && t.type == e.topNode && (i = !0);
  for (let a = t.children.length - 1; a >= 0; a--) {
    let o = t.positions[a],
      s = t.children[a],
      c;
    if (o < r && s instanceof f) {
      if (!(c = cl(e, s, n - o, r - o, i))) break;
      return i
        ? new f(
            t.type,
            t.children.slice(0, a).concat(c),
            t.positions.slice(0, a + 1),
            o + c.length,
          )
        : c;
    }
  }
  return null;
}
function ll(e, t, n, r, i) {
  for (let i of t) {
    let t = i.from + (i.openStart ? 25 : 0),
      a = i.to - (i.openEnd ? 25 : 0),
      o = t <= n && a > n && sl(e, i.tree, 0 - i.offset, n, a),
      s;
    if (
      o &&
      o.pos <= r &&
      (s = cl(e, i.tree, n + i.offset, o.pos + i.offset, !1))
    )
      return { state: o.state, tree: s };
  }
  return { state: e.streamParser.startState(i ? Sc(i) : 4), tree: f.empty };
}
function ul(e, t, n) {
  t.start = t.pos;
  for (let r = 0; r < 10; r++) {
    let r = e(t, n);
    if (t.pos > t.start) return r;
  }
  throw Error(`Stream parser failed to advance stream.`);
}
function dl(e, t) {
  hu.indexOf(e) > -1 || (hu.push(e), console.warn(t));
}
function fl(e, t) {
  let n = [];
  for (let r of t.split(` `)) {
    let t = [];
    for (let n of r.split(`.`)) {
      let r = e[n] || m[n];
      r
        ? typeof r == `function`
          ? t.length
            ? (t = t.map(r))
            : dl(n, `Modifier ${n} used at start of tag`)
          : t.length
            ? dl(n, `Tag ${n} used as modifier`)
            : (t = Array.isArray(r) ? r : [r])
        : dl(n, `Unknown highlighting tag ${n}`);
    }
    for (let e of t) n.push(e);
  }
  if (!n.length) return 0;
  let r = t.replace(/ /g, `_`),
    i = r + ` ` + n.map((e) => e.id),
    a = gu[i];
  if (a) return a.id;
  let o = (gu[i] = s.define({
    id: pu.length,
    name: r,
    props: [u({ [r]: n })],
  }));
  return (pu.push(o), o.id);
}
function pl(e, t) {
  let n = s.define({
    id: pu.length,
    name: `Document`,
    props: [ml.add(() => e), Al.add(() => (e) => t.getIndent(e))],
    top: !0,
  });
  return (pu.push(n), n);
}
var ml,
  hl,
  $,
  gl,
  _l,
  vl,
  yl,
  bl,
  xl,
  Sl,
  Cl,
  wl,
  Tl,
  El,
  Dl,
  Ol,
  kl,
  Al,
  jl,
  Ml,
  Nl,
  Pl,
  Fl,
  Il,
  Ll,
  Rl,
  zl,
  Bl,
  Vl,
  Hl,
  Ul,
  Wl,
  Gl,
  Kl,
  ql,
  Jl,
  Yl,
  Xl,
  Zl,
  Ql,
  $l,
  eu,
  tu,
  nu,
  ru,
  iu,
  au,
  ou,
  su,
  cu,
  lu,
  uu,
  du,
  fu,
  pu,
  mu,
  hu,
  gu,
  _u,
  vu,
  yu;
function bu() {
  return (bu = e(() => {
    (c(),
      Bt(),
      _c(),
      g(),
      Jt(),
      (ml = new d()),
      (hl = new d()),
      ($ = class {
        constructor(e, t, n = [], r = ``) {
          ((this.data = e),
            (this.name = r),
            j.prototype.hasOwnProperty(`tree`) ||
              Object.defineProperty(j.prototype, "tree", {
                get() {
                  return bc(this);
                },
              }),
            (this.parser = t),
            (this.extension = [
              wl.of(this),
              j.languageData.of((e, t, n) => {
                let r = yc(e, t, n),
                  i = r.type.prop(ml);
                if (!i) return [];
                let a = e.facet(i),
                  o = r.type.prop(hl);
                if (o) {
                  let i = r.resolve(t - r.from, n);
                  for (let t of o)
                    if (t.test(i, e)) {
                      let n = e.facet(t.facet);
                      return t.type == `replace` ? n : n.concat(a);
                    }
                }
                return a;
              }),
            ].concat(n)));
        }
        isActiveAt(e, t, n = -1) {
          return yc(e, t, n).type.prop(ml) == this.data;
        }
        findRegions(e) {
          let t = e.facet(wl);
          if (t?.data == this.data) return [{ from: 0, to: e.doc.length }];
          if (!t || !t.allowsNesting) return [];
          let n = [],
            r = (e, t) => {
              if (e.prop(ml) == this.data) {
                n.push({ from: t, to: t + e.length });
                return;
              }
              let i = e.prop(d.mounted);
              if (i) {
                if (i.tree.prop(ml) == this.data) {
                  if (i.overlay)
                    for (let e of i.overlay)
                      n.push({ from: e.from + t, to: e.to + t });
                  else n.push({ from: t, to: t + e.length });
                  return;
                }
                if (i.overlay) {
                  let e = n.length;
                  if ((r(i.tree, i.overlay[0].from + t), n.length > e)) return;
                }
              }
              for (let n = 0; n < e.children.length; n++) {
                let i = e.children[n];
                i instanceof f && r(i, e.positions[n] + t);
              }
            };
          return (r(bc(e), 0), n);
        }
        get allowsNesting() {
          return !0;
        }
      }),
      ($.setState = O.define()),
      (gl = class e extends $ {
        constructor(e, t, n) {
          (super(e, t, [], n), (this.parser = t));
        }
        static define(t) {
          let n = vc(t.languageData);
          return new e(
            n,
            t.parser.configure({
              props: [ml.add((e) => (e.isTop ? n : void 0))],
            }),
            t.name,
          );
        }
        configure(t, n) {
          return new e(this.data, this.parser.configure(t), n || this.name);
        }
        get allowsNesting() {
          return this.parser.hasWrappers();
        }
      }),
      (_l = class {
        constructor(e) {
          ((this.doc = e),
            (this.cursorPos = 0),
            (this.string = ``),
            (this.cursor = e.iter()));
        }
        get length() {
          return this.doc.length;
        }
        syncTo(e) {
          return (
            (this.string = this.cursor.next(e - this.cursorPos).value),
            (this.cursorPos = e + this.string.length),
            this.cursorPos - this.string.length
          );
        }
        chunk(e) {
          return (this.syncTo(e), this.string);
        }
        get lineChunks() {
          return !0;
        }
        read(e, t) {
          let n = this.cursorPos - this.string.length;
          return e < n || t >= this.cursorPos
            ? this.doc.sliceString(e, t)
            : this.string.slice(e - n, t - n);
        }
      }),
      (vl = null),
      (yl = class e {
        constructor(e, t, n = [], r, i, a, o, s) {
          ((this.parser = e),
            (this.state = t),
            (this.fragments = n),
            (this.tree = r),
            (this.treeLen = i),
            (this.viewport = a),
            (this.skipped = o),
            (this.scheduleOn = s),
            (this.parse = null),
            (this.tempSkipped = []));
        }
        static create(t, n, r) {
          return new e(t, n, [], f.empty, 0, r, [], null);
        }
        startParse() {
          return this.parser.startParse(new _l(this.state.doc), this.fragments);
        }
        work(e, t) {
          return (
            t != null && t >= this.state.doc.length && (t = void 0),
            this.tree != f.empty && this.isDone(t ?? this.state.doc.length)
              ? (this.takeTree(), !0)
              : this.withContext(() => {
                  if (typeof e == `number`) {
                    let t = Date.now() + e;
                    e = () => Date.now() > t;
                  }
                  for (
                    this.parse ||= this.startParse(),
                      t != null &&
                        (this.parse.stoppedAt == null ||
                          this.parse.stoppedAt > t) &&
                        t < this.state.doc.length &&
                        this.parse.stopAt(t);
                    ;

                  ) {
                    let n = this.parse.advance();
                    if (n) {
                      if (
                        ((this.fragments = this.withoutTempSkipped(
                          l.addTree(
                            n,
                            this.fragments,
                            this.parse.stoppedAt != null,
                          ),
                        )),
                        (this.treeLen =
                          this.parse.stoppedAt ?? this.state.doc.length),
                        (this.tree = n),
                        (this.parse = null),
                        this.treeLen < (t ?? this.state.doc.length))
                      )
                        this.parse = this.startParse();
                      else return !0;
                    }
                    if (e()) return !1;
                  }
                })
          );
        }
        takeTree() {
          let e, t;
          this.parse &&
            (e = this.parse.parsedPos) >= this.treeLen &&
            ((this.parse.stoppedAt == null || this.parse.stoppedAt > e) &&
              this.parse.stopAt(e),
            this.withContext(() => {
              for (; !(t = this.parse.advance()); );
            }),
            (this.treeLen = e),
            (this.tree = t),
            (this.fragments = this.withoutTempSkipped(
              l.addTree(this.tree, this.fragments, !0),
            )),
            (this.parse = null));
        }
        withContext(e) {
          let t = vl;
          vl = this;
          try {
            return e();
          } finally {
            vl = t;
          }
        }
        withoutTempSkipped(e) {
          for (let t; (t = this.tempSkipped.pop()); ) e = xc(e, t.from, t.to);
          return e;
        }
        changes(t, n) {
          let {
            fragments: r,
            tree: i,
            treeLen: a,
            viewport: o,
            skipped: s,
          } = this;
          if ((this.takeTree(), !t.empty)) {
            let e = [];
            if (
              (t.iterChangedRanges((t, n, r, i) =>
                e.push({ fromA: t, toA: n, fromB: r, toB: i }),
              ),
              (r = l.applyChanges(r, e)),
              (i = f.empty),
              (a = 0),
              (o = { from: t.mapPos(o.from, -1), to: t.mapPos(o.to, 1) }),
              this.skipped.length)
            ) {
              s = [];
              for (let e of this.skipped) {
                let n = t.mapPos(e.from, 1),
                  r = t.mapPos(e.to, -1);
                n < r && s.push({ from: n, to: r });
              }
            }
          }
          return new e(this.parser, n, r, i, a, o, s, this.scheduleOn);
        }
        updateViewport(e) {
          if (this.viewport.from == e.from && this.viewport.to == e.to)
            return !1;
          this.viewport = e;
          let t = this.skipped.length;
          for (let t = 0; t < this.skipped.length; t++) {
            let { from: n, to: r } = this.skipped[t];
            n < e.to &&
              r > e.from &&
              ((this.fragments = xc(this.fragments, n, r)),
              this.skipped.splice(t--, 1));
          }
          return this.skipped.length >= t ? !1 : (this.reset(), !0);
        }
        reset() {
          this.parse &&= (this.takeTree(), null);
        }
        skipUntilInView(e, t) {
          this.skipped.push({ from: e, to: t });
        }
        static getSkippingParser(e) {
          return new (class extends h {
            createParse(t, n, r) {
              let i = r[0].from,
                a = r[r.length - 1].to;
              return {
                parsedPos: i,
                advance() {
                  let t = vl;
                  if (t) {
                    for (let e of r) t.tempSkipped.push(e);
                    e &&
                      (t.scheduleOn = t.scheduleOn
                        ? Promise.all([t.scheduleOn, e])
                        : e);
                  }
                  return ((this.parsedPos = a), new f(s.none, [], [], a - i));
                },
                stoppedAt: null,
                stopAt() {},
              };
            }
          })();
        }
        isDone(e) {
          e = Math.min(e, this.state.doc.length);
          let t = this.fragments;
          return (
            this.treeLen >= e && t.length && t[0].from == 0 && t[0].to >= e
          );
        }
        static get() {
          return vl;
        }
      }),
      (bl = class e {
        constructor(e) {
          ((this.context = e), (this.tree = e.tree));
        }
        apply(t) {
          if (!t.docChanged && this.tree == this.context.tree) return this;
          let n = this.context.changes(t.changes, t.state),
            r =
              this.context.treeLen == t.startState.doc.length
                ? void 0
                : Math.max(
                    t.changes.mapPos(this.context.treeLen),
                    n.viewport.to,
                  );
          return (n.work(20, r) || n.takeTree(), new e(n));
        }
        static init(t) {
          let n = Math.min(3e3, t.doc.length),
            r = yl.create(t.facet(wl).parser, t, { from: 0, to: n });
          return (r.work(20, n) || r.takeTree(), new e(r));
        }
      }),
      ($.state = pt.define({
        create: bl.init,
        update(e, t) {
          for (let e of t.effects) if (e.is($.setState)) return e.value;
          return t.startState.facet(wl) == t.state.facet(wl)
            ? e.apply(t)
            : bl.init(t.state);
        },
      })),
      (xl = (e) => {
        let t = setTimeout(() => e(), 500);
        return () => clearTimeout(t);
      }),
      typeof requestIdleCallback < `u` &&
        (xl = (e) => {
          let t = -1,
            n = setTimeout(() => {
              t = requestIdleCallback(e, { timeout: 400 });
            }, 100);
          return () => (t < 0 ? clearTimeout(n) : cancelIdleCallback(t));
        }),
      (Sl =
        typeof navigator < `u` && navigator.scheduling?.isInputPending
          ? () => navigator.scheduling.isInputPending()
          : null),
      (Cl = U.fromClass(
        class {
          constructor(e) {
            ((this.view = e),
              (this.working = null),
              (this.workScheduled = 0),
              (this.chunkEnd = -1),
              (this.chunkBudget = -1),
              (this.work = this.work.bind(this)),
              this.scheduleWork());
          }
          update(e) {
            let t = this.view.state.field($.state).context;
            ((t.updateViewport(e.view.viewport) ||
              this.view.viewport.to > t.treeLen) &&
              this.scheduleWork(),
              (e.docChanged || e.selectionSet) &&
                (this.view.hasFocus && (this.chunkBudget += 50),
                this.scheduleWork()),
              this.checkAsyncSchedule(t));
          }
          scheduleWork() {
            if (this.working) return;
            let { state: e } = this.view,
              t = e.field($.state);
            (t.tree != t.context.tree || !t.context.isDone(e.doc.length)) &&
              (this.working = xl(this.work));
          }
          work(e) {
            this.working = null;
            let t = Date.now();
            if (
              (this.chunkEnd < t &&
                (this.chunkEnd < 0 || this.view.hasFocus) &&
                ((this.chunkEnd = t + 3e4), (this.chunkBudget = 3e3)),
              this.chunkBudget <= 0)
            )
              return;
            let {
                state: n,
                viewport: { to: r },
              } = this.view,
              i = n.field($.state);
            if (i.tree == i.context.tree && i.context.isDone(r + 1e5)) return;
            let a =
                Date.now() +
                Math.min(
                  this.chunkBudget,
                  100,
                  e && !Sl ? Math.max(25, e.timeRemaining() - 5) : 1e9,
                ),
              o = i.context.treeLen < r && n.doc.length > r + 1e3,
              s = i.context.work(
                () => (Sl && Sl()) || Date.now() > a,
                r + (o ? 0 : 1e5),
              );
            ((this.chunkBudget -= Date.now() - t),
              (s || this.chunkBudget <= 0) &&
                (i.context.takeTree(),
                this.view.dispatch({
                  effects: $.setState.of(new bl(i.context)),
                })),
              this.chunkBudget > 0 && (!s || o) && this.scheduleWork(),
              this.checkAsyncSchedule(i.context));
          }
          checkAsyncSchedule(e) {
            e.scheduleOn &&=
              (this.workScheduled++,
              e.scheduleOn
                .then(() => this.scheduleWork())
                .catch((e) => N(this.view.state, e))
                .then(() => this.workScheduled--),
              null);
          }
          destroy() {
            this.working && this.working();
          }
          isWorking() {
            return !!(this.working || this.workScheduled > 0);
          }
        },
        {
          eventHandlers: {
            focus() {
              this.scheduleWork();
            },
          },
        },
      )),
      (wl = D.define({
        combine(e) {
          return e.length ? e[0] : null;
        },
        enables: (e) => [
          $.state,
          Cl,
          Q.contentAttributes.compute([e], (t) => {
            let n = t.facet(e);
            return n && n.name ? { "data-language": n.name } : {};
          }),
        ],
      })),
      (Tl = class {
        constructor(e, t = []) {
          ((this.language = e), (this.support = t), (this.extension = [e, t]));
        }
      }),
      (El = class e {
        constructor(e, t, n, r, i, a = void 0) {
          ((this.name = e),
            (this.alias = t),
            (this.extensions = n),
            (this.filename = r),
            (this.loadFunc = i),
            (this.support = a),
            (this.loading = null));
        }
        load() {
          return (this.loading ||= this.loadFunc().then(
            (e) => (this.support = e),
            (e) => {
              throw ((this.loading = null), e);
            },
          ));
        }
        static of(t) {
          let { load: n, support: r } = t;
          if (!n) {
            if (!r)
              throw RangeError(
                `Must pass either 'load' or 'support' to LanguageDescription.of`,
              );
            n = () => Promise.resolve(r);
          }
          return new e(
            t.name,
            (t.alias || []).concat(t.name).map((e) => e.toLowerCase()),
            t.extensions || [],
            t.filename,
            n,
            r,
          );
        }
        static matchFilename(e, t) {
          for (let n of e) if (n.filename && n.filename.test(t)) return n;
          let n = /\.([^.]+)$/.exec(t);
          if (n) {
            for (let t of e) if (t.extensions.indexOf(n[1]) > -1) return t;
          }
          return null;
        }
        static matchLanguageName(e, t, n = !0) {
          t = t.toLowerCase();
          for (let n of e) if (n.alias.some((e) => e == t)) return n;
          if (n)
            for (let n of e)
              for (let e of n.alias) {
                let r = t.indexOf(e);
                if (
                  r > -1 &&
                  (e.length > 2 ||
                    (!/\w/.test(t[r - 1]) && !/\w/.test(t[r + e.length])))
                )
                  return n;
              }
          return null;
        }
      }),
      (Dl = D.define()),
      (Ol = D.define({
        combine: (e) => {
          if (!e.length) return `  `;
          let t = e[0];
          if (!t || /\S/.test(t) || Array.from(t).some((e) => e != t[0]))
            throw Error(`Invalid indent unit: ` + JSON.stringify(e[0]));
          return t;
        },
      })),
      (kl = class {
        constructor(e, t = {}) {
          ((this.state = e), (this.options = t), (this.unit = Sc(e)));
        }
        lineAt(e, t = 1) {
          let n = this.state.doc.lineAt(e),
            { simulateBreak: r, simulateDoubleBreak: i } = this.options;
          return r != null && r >= n.from && r <= n.to
            ? i && r == e
              ? { text: ``, from: e }
              : (t < 0 ? r < e : r <= e)
                ? { text: n.text.slice(r - n.from), from: r }
                : { text: n.text.slice(0, r - n.from), from: n.from }
            : n;
        }
        textAfterPos(e, t = 1) {
          if (
            this.options.simulateDoubleBreak &&
            e == this.options.simulateBreak
          )
            return ``;
          let { text: n, from: r } = this.lineAt(e, t);
          return n.slice(e - r, Math.min(n.length, e + 100 - r));
        }
        column(e, t = 1) {
          let { text: n, from: r } = this.lineAt(e, t),
            i = this.countColumn(n, e - r),
            a = this.options.overrideIndentation
              ? this.options.overrideIndentation(r)
              : -1;
          return (
            a > -1 && (i += a - this.countColumn(n, n.search(/\S|$/))),
            i
          );
        }
        countColumn(e, t = e.length) {
          return $e(e, this.state.tabSize, t);
        }
        lineIndent(e, t = 1) {
          let { text: n, from: r } = this.lineAt(e, t),
            i = this.options.overrideIndentation;
          if (i) {
            let e = i(r);
            if (e > -1) return e;
          }
          return this.countColumn(n, n.search(/\S|$/));
        }
        get simulatedBreak() {
          return this.options.simulateBreak || null;
        }
      }),
      (Al = new d()),
      (jl = class e extends kl {
        constructor(e, t, n) {
          (super(e.state, e.options),
            (this.base = e),
            (this.pos = t),
            (this.context = n));
        }
        get node() {
          return this.context.node;
        }
        static create(t, n, r) {
          return new e(t, n, r);
        }
        get textAfter() {
          return this.textAfterPos(this.pos);
        }
        get baseIndent() {
          return this.baseIndentFor(this.node);
        }
        baseIndentFor(e) {
          let t = this.state.doc.lineAt(e.from);
          for (;;) {
            let n = e.resolve(t.from);
            for (; n.parent && n.parent.from == n.from; ) n = n.parent;
            if (Ac(n, e)) break;
            t = this.state.doc.lineAt(n.from);
          }
          return this.lineIndent(t.from);
        }
        continue() {
          return Ec(this.context.next, this.base, this.pos);
        }
      }),
      (Ml = (e) => e.baseIndent),
      (Nl = D.define()),
      (Pl = new d()),
      (Fl = O.define({ map: zc })),
      (Il = O.define({ map: zc })),
      (Ll = pt.define({
        create() {
          return R.none;
        },
        update(e, t) {
          (t.isUserEvent(`delete`) &&
            t.changes.iterChangedRanges((t, n) => (e = Vc(e, t, n))),
            (e = e.map(t.changes)));
          let n = [];
          for (let r of t.effects)
            r.is(Fl) && !Uc(e, r.value.from, r.value.to)
              ? n.push(r.value)
              : r.is(Il) &&
                (e = e.update({
                  filter: (e, t) => r.value.from != e || r.value.to != t,
                  filterFrom: r.value.from,
                  filterTo: r.value.to,
                }));
          if (n.length) {
            let { preparePlaceholder: r } = t.state.facet(Wl),
              i = n.map((e) =>
                (r ? R.replace({ widget: new Kl(r(t.state, e)) }) : Gl).range(
                  e.from,
                  e.to,
                ),
              );
            e = e.update({ add: i });
          }
          return (t.selection && (e = Vc(e, t.selection.main.head)), e);
        },
        provide: (e) => Q.decorations.from(e),
        toJSON(e, t) {
          let n = [];
          return (
            e.between(0, t.doc.length, (e, t) => {
              n.push(e, t);
            }),
            n
          );
        },
        fromJSON(e) {
          if (!Array.isArray(e) || e.length % 2)
            throw RangeError(`Invalid JSON for fold state`);
          let t = [];
          for (let n = 0; n < e.length; ) {
            let r = e[n++],
              i = e[n++];
            if (typeof r != `number` || typeof i != `number`)
              throw RangeError(`Invalid JSON for fold state`);
            t.push(Gl.range(r, i));
          }
          return R.set(t, !0);
        },
      })),
      (Rl = (e) => {
        for (let t of Bc(e)) {
          let n = Rc(e.state, t.from, t.to);
          if (n)
            return (
              e.dispatch({ effects: Wc(e.state, [Fl.of(n), Gc(e, n)]) }),
              !0
            );
        }
        return !1;
      }),
      (zl = (e) => {
        if (!e.state.field(Ll, !1)) return !1;
        let t = [];
        for (let n of Bc(e)) {
          let r = Hc(e.state, n.from, n.to);
          r && t.push(Il.of(r), Gc(e, r, !1));
        }
        return (t.length && e.dispatch({ effects: t }), t.length > 0);
      }),
      (Bl = (e) => {
        let { state: t } = e,
          n = [];
        for (let r = 0; r < t.doc.length; ) {
          let i = e.lineBlockAt(r),
            a = Rc(t, i.from, i.to);
          (a && n.push(Fl.of(a)), (r = (a ? e.lineBlockAt(a.to) : i).to + 1));
        }
        return (
          n.length && e.dispatch({ effects: Wc(e.state, n) }),
          !!n.length
        );
      }),
      (Vl = (e) => {
        let t = e.state.field(Ll, !1);
        if (!t || !t.size) return !1;
        let n = [];
        return (
          t.between(0, e.state.doc.length, (e, t) => {
            n.push(Il.of({ from: e, to: t }));
          }),
          e.dispatch({ effects: n }),
          !0
        );
      }),
      (Hl = [
        { key: `Ctrl-Shift-[`, mac: `Cmd-Alt-[`, run: Rl },
        { key: `Ctrl-Shift-]`, mac: `Cmd-Alt-]`, run: zl },
        { key: `Ctrl-Alt-[`, run: Bl },
        { key: `Ctrl-Alt-]`, run: Vl },
      ]),
      (Ul = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: `…`,
      }),
      (Wl = D.define({
        combine(e) {
          return He(e, Ul);
        },
      })),
      (Gl = R.replace({
        widget: new (class extends I {
          toDOM(e) {
            return qc(e, null);
          }
        })(),
      })),
      (Kl = class extends I {
        constructor(e) {
          (super(), (this.value = e));
        }
        eq(e) {
          return this.value == e.value;
        }
        toDOM(e) {
          return qc(e, this.value);
        }
      }),
      (ql = Q.baseTheme({
        ".cm-foldPlaceholder": {
          backgroundColor: `#eee`,
          border: `1px solid #ddd`,
          color: `#888`,
          borderRadius: `.2em`,
          margin: `0 1px`,
          padding: `0 1px`,
          cursor: `pointer`,
        },
        ".cm-foldGutter span": { padding: `0 1px`, cursor: `pointer` },
      })),
      (Jl = class e {
        constructor(e, t) {
          this.specs = e;
          let n;
          function r(e) {
            let t = Gt.newName();
            return (((n ||= Object.create(null))[`.` + t] = e), t);
          }
          let i = typeof t.all == `string` ? t.all : t.all ? r(t.all) : void 0,
            o = t.scope;
          ((this.scope =
            o instanceof $
              ? (e) => e.prop(ml) == o.data
              : o
                ? (e) => e == o
                : void 0),
            (this.style = a(
              e.map((e) => ({
                tag: e.tag,
                class: e.class || r(Object.assign({}, e, { tag: null })),
              })),
              { all: i },
            ).style),
            (this.module = n ? new Gt(n) : null),
            (this.themeType = t.themeType));
        }
        static define(t, n) {
          return new e(t, n || {});
        }
      }),
      (Yl = D.define()),
      (Xl = D.define({
        combine(e) {
          return e.length ? [e[0]] : null;
        },
      })),
      (Zl = class {
        constructor(e) {
          ((this.markCache = Object.create(null)),
            (this.tree = bc(e.state)),
            (this.decorations = this.buildDeco(e, Jc(e.state))),
            (this.decoratedTo = e.viewport.to));
        }
        update(e) {
          let t = bc(e.state),
            n = Jc(e.state),
            r = n != Jc(e.startState),
            { viewport: i } = e.view,
            a = e.changes.mapPos(this.decoratedTo, 1);
          t.length < i.to && !r && t.type == this.tree.type && a >= i.to
            ? ((this.decorations = this.decorations.map(e.changes)),
              (this.decoratedTo = a))
            : (t != this.tree || e.viewportChanged || r) &&
              ((this.tree = t),
              (this.decorations = this.buildDeco(e.view, n)),
              (this.decoratedTo = i.to));
        }
        buildDeco(e, t) {
          if (!t || !this.tree.length) return R.none;
          let n = new It();
          for (let { from: r, to: i } of e.visibleRanges)
            p(
              this.tree,
              t,
              (e, t, r) => {
                n.add(
                  e,
                  t,
                  this.markCache[r] ||
                    (this.markCache[r] = R.mark({ class: r })),
                );
              },
              r,
              i,
            );
          return n.finish();
        }
      }),
      (Ql = ht.high(U.fromClass(Zl, { decorations: (e) => e.decorations }))),
      ($l = Jl.define([
        { tag: m.meta, color: `#404740` },
        { tag: m.link, textDecoration: `underline` },
        { tag: m.heading, textDecoration: `underline`, fontWeight: `bold` },
        { tag: m.emphasis, fontStyle: `italic` },
        { tag: m.strong, fontWeight: `bold` },
        { tag: m.strikethrough, textDecoration: `line-through` },
        { tag: m.keyword, color: `#708` },
        {
          tag: [m.atom, m.bool, m.url, m.contentSeparator, m.labelName],
          color: `#219`,
        },
        { tag: [m.literal, m.inserted], color: `#164` },
        { tag: [m.string, m.deleted], color: `#a11` },
        { tag: [m.regexp, m.escape, m.special(m.string)], color: `#e40` },
        { tag: m.definition(m.variableName), color: `#00f` },
        { tag: m.local(m.variableName), color: `#30a` },
        { tag: [m.typeName, m.namespace], color: `#085` },
        { tag: m.className, color: `#167` },
        { tag: [m.special(m.variableName), m.macroName], color: `#256` },
        { tag: m.definition(m.propertyName), color: `#00c` },
        { tag: m.comment, color: `#940` },
        { tag: m.invalid, color: `#f00` },
      ])),
      (eu = Q.baseTheme({
        "&.cm-focused .cm-matchingBracket": { backgroundColor: `#328c8252` },
        "&.cm-focused .cm-nonmatchingBracket": { backgroundColor: `#bb555544` },
      })),
      (tu = 1e4),
      (nu = `()[]{}`),
      (ru = D.define({
        combine(e) {
          return He(e, {
            afterCursor: !0,
            brackets: nu,
            maxScanDistance: tu,
            renderMatch: Xc,
          });
        },
      })),
      (iu = R.mark({ class: `cm-matchingBracket` })),
      (au = R.mark({ class: `cm-nonmatchingBracket` })),
      (ou = [
        U.fromClass(
          class {
            constructor(e) {
              ((this.paused = !1), (this.decorations = Zc(e.state)));
            }
            update(e) {
              (e.docChanged || e.selectionSet || this.paused) &&
                (e.view.composing
                  ? ((this.decorations = this.decorations.map(e.changes)),
                    (this.paused = !0))
                  : ((this.decorations = Zc(e.state)), (this.paused = !1)));
            }
          },
          { decorations: (e) => e.decorations },
        ),
        eu,
      ]),
      (su = new d()),
      (cu = class {
        constructor(e, t, n, r) {
          ((this.string = e),
            (this.tabSize = t),
            (this.indentUnit = n),
            (this.overrideIndent = r),
            (this.pos = 0),
            (this.start = 0),
            (this.lastColumnPos = 0),
            (this.lastColumnValue = 0));
        }
        eol() {
          return this.pos >= this.string.length;
        }
        sol() {
          return this.pos == 0;
        }
        peek() {
          return this.string.charAt(this.pos) || void 0;
        }
        next() {
          if (this.pos < this.string.length)
            return this.string.charAt(this.pos++);
        }
        eat(e) {
          let t = this.string.charAt(this.pos),
            n;
          if (
            ((n =
              typeof e == `string`
                ? t == e
                : t && (e instanceof RegExp ? e.test(t) : e(t))),
            n)
          )
            return (++this.pos, t);
        }
        eatWhile(e) {
          let t = this.pos;
          for (; this.eat(e); );
          return this.pos > t;
        }
        eatSpace() {
          let e = this.pos;
          for (; /[\s\u00a0]/.test(this.string.charAt(this.pos)); ) ++this.pos;
          return this.pos > e;
        }
        skipToEnd() {
          this.pos = this.string.length;
        }
        skipTo(e) {
          let t = this.string.indexOf(e, this.pos);
          if (t > -1) return ((this.pos = t), !0);
        }
        backUp(e) {
          this.pos -= e;
        }
        column() {
          return (
            this.lastColumnPos < this.start &&
              ((this.lastColumnValue = il(
                this.string,
                this.start,
                this.tabSize,
                this.lastColumnPos,
                this.lastColumnValue,
              )),
              (this.lastColumnPos = this.start)),
            this.lastColumnValue
          );
        }
        indentation() {
          return this.overrideIndent ?? il(this.string, null, this.tabSize);
        }
        match(e, t, n) {
          if (typeof e == `string`) {
            let r = (e) => (n ? e.toLowerCase() : e);
            return r(this.string.substr(this.pos, e.length)) == r(e)
              ? (t !== !1 && (this.pos += e.length), !0)
              : null;
          }
          {
            let n = this.string.slice(this.pos).match(e);
            return n && n.index > 0
              ? null
              : (n && t !== !1 && (this.pos += n[0].length), n);
          }
        }
        current() {
          return this.string.slice(this.start, this.pos);
        }
      }),
      (lu = new WeakMap()),
      (uu = class e extends $ {
        constructor(e) {
          let t = vc(e.languageData),
            n = al(e),
            r,
            i = new (class extends h {
              createParse(e, t, n) {
                return new du(r, e, t, n);
              }
            })();
          (super(t, i, [], e.name),
            (this.topNode = pl(t, this)),
            (r = this),
            (this.streamParser = n),
            (this.stateAfter = new d({ perNode: !0 })),
            (this.tokenTable = e.tokenTable ? new vu(n.tokenTable) : yu));
        }
        static define(t) {
          return new e(t);
        }
        getIndent(e) {
          let t,
            { overrideIndentation: n } = e.options;
          n &&
            ((t = lu.get(e.state)),
            t != null && t < e.pos - 1e4 && (t = void 0));
          let r = sl(this, e.node.tree, e.node.from, e.node.from, t ?? e.pos),
            i,
            a;
          if (
            (r
              ? ((a = r.state), (i = r.pos + 1))
              : ((a = this.streamParser.startState(e.unit)), (i = e.node.from)),
            e.pos - i > 1e4)
          )
            return null;
          for (; i < e.pos; ) {
            let t = e.state.doc.lineAt(i),
              r = Math.min(e.pos, t.to);
            if (t.length) {
              let i = n ? n(t.from) : -1,
                o = new cu(t.text, e.state.tabSize, e.unit, i < 0 ? void 0 : i);
              for (; o.pos < r - t.from; ) ul(this.streamParser.token, o, a);
            } else this.streamParser.blankLine(a, e.unit);
            if (r == e.pos) break;
            i = t.to + 1;
          }
          let o = e.lineAt(e.pos);
          return (
            n && t == null && lu.set(e.state, o.from),
            this.streamParser.indent(a, /^\s*(.*)/.exec(o.text)[1], e)
          );
        }
        get allowsNesting() {
          return !1;
        }
      }),
      (du = class {
        constructor(e, t, n, r) {
          ((this.lang = e),
            (this.input = t),
            (this.fragments = n),
            (this.ranges = r),
            (this.stoppedAt = null),
            (this.chunks = []),
            (this.chunkPos = []),
            (this.chunk = []),
            (this.chunkReused = void 0),
            (this.rangeIndex = 0),
            (this.to = r[r.length - 1].to));
          let i = yl.get(),
            a = r[0].from,
            { state: o, tree: s } = ll(e, n, a, this.to, i?.state);
          ((this.state = o), (this.parsedPos = this.chunkStart = a + s.length));
          for (let e = 0; e < s.children.length; e++)
            (this.chunks.push(s.children[e]),
              this.chunkPos.push(s.positions[e]));
          (i &&
            this.parsedPos < i.viewport.from - 1e5 &&
            r.some(
              (e) => e.from <= i.viewport.from && e.to >= i.viewport.from,
            ) &&
            ((this.state = this.lang.streamParser.startState(Sc(i.state))),
            i.skipUntilInView(this.parsedPos, i.viewport.from),
            (this.parsedPos = i.viewport.from)),
            this.moveRangeIndex());
        }
        advance() {
          let e = yl.get(),
            t =
              this.stoppedAt == null
                ? this.to
                : Math.min(this.to, this.stoppedAt),
            n = Math.min(t, this.chunkStart + 512);
          for (e && (n = Math.min(n, e.viewport.to)); this.parsedPos < n; )
            this.parseLine(e);
          return (
            this.chunkStart < this.parsedPos && this.finishChunk(),
            this.parsedPos >= t
              ? this.finish()
              : e && this.parsedPos >= e.viewport.to
                ? (e.skipUntilInView(this.parsedPos, t), this.finish())
                : null
          );
        }
        stopAt(e) {
          this.stoppedAt = e;
        }
        lineAfter(e) {
          let t = this.input.chunk(e);
          if (this.input.lineChunks)
            t ==
              `
` && (t = ``);
          else {
            let e = t.indexOf(`
`);
            e > -1 && (t = t.slice(0, e));
          }
          return e + t.length <= this.to ? t : t.slice(0, this.to - e);
        }
        nextLine() {
          let e = this.parsedPos,
            t = this.lineAfter(e),
            n = e + t.length;
          for (let e = this.rangeIndex; ; ) {
            let r = this.ranges[e].to;
            if (
              r >= n ||
              ((t = t.slice(0, r - (n - t.length))),
              e++,
              e == this.ranges.length)
            )
              break;
            let i = this.ranges[e].from,
              a = this.lineAfter(i);
            ((t += a), (n = i + a.length));
          }
          return { line: t, end: n };
        }
        skipGapsTo(e, t, n) {
          for (;;) {
            let r = this.ranges[this.rangeIndex].to,
              i = e + t;
            if (n > 0 ? r > i : r >= i) break;
            let a = this.ranges[++this.rangeIndex].from;
            t += a - r;
          }
          return t;
        }
        moveRangeIndex() {
          for (; this.ranges[this.rangeIndex].to < this.parsedPos; )
            this.rangeIndex++;
        }
        emitToken(e, t, n, r) {
          let i = 4;
          if (this.ranges.length > 1) {
            ((r = this.skipGapsTo(t, r, 1)), (t += r));
            let e = this.chunk.length;
            ((r = this.skipGapsTo(n, r, -1)),
              (n += r),
              (i += this.chunk.length - e));
          }
          let a = this.chunk.length - 4;
          return (
            this.lang.streamParser.mergeTokens &&
            i == 4 &&
            a >= 0 &&
            this.chunk[a] == e &&
            this.chunk[a + 2] == t
              ? (this.chunk[a + 2] = n)
              : this.chunk.push(e, t, n, i),
            r
          );
        }
        parseLine(e) {
          let { line: t, end: n } = this.nextLine(),
            r = 0,
            { streamParser: i } = this.lang,
            a = new cu(t, e ? e.state.tabSize : 4, e ? Sc(e.state) : 2);
          if (a.eol()) i.blankLine(this.state, a.indentUnit);
          else
            for (; !a.eol(); ) {
              let e = ul(i.token, a, this.state);
              if (
                (e &&
                  (r = this.emitToken(
                    this.lang.tokenTable.resolve(e),
                    this.parsedPos + a.start,
                    this.parsedPos + a.pos,
                    r,
                  )),
                a.start > 1e4)
              )
                break;
            }
          ((this.parsedPos = n),
            this.moveRangeIndex(),
            this.parsedPos < this.to && this.parsedPos++);
        }
        finishChunk() {
          let e = f.build({
            buffer: this.chunk,
            start: this.chunkStart,
            length: this.parsedPos - this.chunkStart,
            nodeSet: mu,
            topID: 0,
            maxBufferLength: 512,
            reused: this.chunkReused,
          });
          ((e = new f(e.type, e.children, e.positions, e.length, [
            [
              this.lang.stateAfter,
              this.lang.streamParser.copyState(this.state),
            ],
          ])),
            this.chunks.push(e),
            this.chunkPos.push(this.chunkStart - this.ranges[0].from),
            (this.chunk = []),
            (this.chunkReused = void 0),
            (this.chunkStart = this.parsedPos));
        }
        finish() {
          return new f(
            this.lang.topNode,
            this.chunks,
            this.chunkPos,
            this.parsedPos - this.ranges[0].from,
          ).balance();
        }
      }),
      (fu = Object.create(null)),
      (pu = [s.none]),
      (mu = new _(pu)),
      (hu = []),
      (gu = Object.create(null)),
      (_u = Object.create(null)));
    for (let [e, t] of [
      [`variable`, `variableName`],
      [`variable-2`, `variableName.special`],
      [`string-2`, `string.special`],
      [`def`, `variableName.definition`],
      [`tag`, `tagName`],
      [`attribute`, `attributeName`],
      [`type`, `typeName`],
      [`builtin`, `variableName.standard`],
      [`qualifier`, `modifier`],
      [`error`, `invalid`],
      [`header`, `heading`],
      [`property`, `propertyName`],
    ])
      _u[e] = fl(fu, t);
    ((vu = class {
      constructor(e) {
        ((this.extra = e),
          (this.table = Object.assign(Object.create(null), _u)));
      }
      resolve(e) {
        return e ? this.table[e] || (this.table[e] = fl(this.extra, e)) : 0;
      }
    }),
      (yu = new vu(fu)),
      z.RTL,
      z.LTR);
  }))();
}
export {
  T as $,
  bc as A,
  _c as B,
  Cc as C,
  tl as D,
  ml as E,
  I as F,
  gi as G,
  Ki as H,
  wi as I,
  Ys as J,
  zi as K,
  Li as L,
  z as M,
  Q as N,
  hl as O,
  U as P,
  st as Q,
  Ii as R,
  Al as S,
  bu as T,
  N as U,
  ys as V,
  Ni as W,
  Zt as X,
  Yt as Y,
  Dt as Z,
  Hl as _,
  b as _t,
  El as a,
  w as at,
  Sc as b,
  uu as c,
  Nt as ct,
  Pc as d,
  S as dt,
  A as et,
  $l as f,
  k as ft,
  Fc as g,
  $e as gt,
  Ml as h,
  He as ht,
  $ as i,
  D as it,
  R as j,
  Yc as k,
  Qc as l,
  O as lt,
  Mc as m,
  ye as mt,
  kl as n,
  E as nt,
  Tl as o,
  ht as ot,
  vc as p,
  _e as pt,
  $s as q,
  gl as r,
  j as rt,
  yl as s,
  It as st,
  Jl as t,
  _t as tt,
  su as u,
  pt as ut,
  Pl as v,
  ve as vt,
  Ol as w,
  wc as x,
  Nl as y,
  Bt as yt,
  Ai as z,
};
//# sourceMappingURL=dist-83074df72a1b.js.map
