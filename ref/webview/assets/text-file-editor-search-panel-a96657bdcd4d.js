import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $p as t,
  Hcn as n,
  Jp as r,
  Qp as i,
  Ucn as a,
  Xp as o,
  Yp as s,
  Zcn as c,
  Zp as l,
  cfn as u,
  eln as d,
  qp as f,
  sfn as p,
} from "./app-shared-122c56612a72.js";
import { g as m, l as h, o as g, r as ee } from "./dist-c49309ceeb35.js";
import {
  $ as _,
  A as v,
  B as y,
  C as b,
  D as x,
  G as S,
  K as C,
  L as w,
  M as T,
  N as E,
  P as te,
  Q as ne,
  T as re,
  V as ie,
  X as ae,
  Y as D,
  Z as oe,
  _t as O,
  b as se,
  dt as ce,
  et as k,
  ft as le,
  gt as ue,
  ht as de,
  it as fe,
  j as pe,
  k as me,
  lt as he,
  mt as ge,
  n as _e,
  nt as A,
  ot as ve,
  pt as ye,
  q as be,
  rt as xe,
  st as Se,
  t as Ce,
  ut as we,
  vt as Te,
  w as Ee,
  x as De,
  yt as Oe,
} from "./dist-83074df72a1b.js";
function ke(e, t) {
  return ({ state: n, dispatch: r }) => {
    if (n.readOnly) return !1;
    let i = e(t, n);
    return i ? (r(n.update(i)), !0) : !1;
  };
}
function Ae(e, t) {
  let n = e.languageDataAt(`commentTokens`, t, 1);
  return n.length ? n[0] : {};
}
function je(e, { open: t, close: n }, r, i) {
  let a = e.sliceDoc(r - R, r),
    o = e.sliceDoc(i, i + R),
    s = /\s*$/.exec(a)[0].length,
    c = /^\s*/.exec(o)[0].length,
    l = a.length - s;
  if (a.slice(l - t.length, l) == t && o.slice(c, c + n.length) == n)
    return {
      open: { pos: r - s, margin: s && 1 },
      close: { pos: i + c, margin: c && 1 },
    };
  let u, d;
  i - r <= 100
    ? (u = d = e.sliceDoc(r, i))
    : ((u = e.sliceDoc(r, r + R)), (d = e.sliceDoc(i - R, i)));
  let f = /^\s*/.exec(u)[0].length,
    p = /\s*$/.exec(d)[0].length,
    m = d.length - p - n.length;
  return u.slice(f, f + t.length) == t && d.slice(m, m + n.length) == n
    ? {
        open: {
          pos: r + f + t.length,
          margin: +!!/\s/.test(u.charAt(f + t.length)),
        },
        close: { pos: i - p - n.length, margin: +!!/\s/.test(d.charAt(m - 1)) },
      }
    : null;
}
function Me(e) {
  let t = [];
  for (let n of e.selection.ranges) {
    let r = e.doc.lineAt(n.from),
      i = n.to <= r.to ? r : e.doc.lineAt(n.to);
    i.from > r.from &&
      i.from == n.to &&
      (i = n.to == r.to + 1 ? r : e.doc.lineAt(n.to - 1));
    let a = t.length - 1;
    a >= 0 && t[a].to > r.from
      ? (t[a].to = i.to)
      : t.push({ from: r.from + /^\s*/.exec(r.text)[0].length, to: i.to });
  }
  return t;
}
function Ne(e, t, n = t.selection.ranges) {
  let r = n.map((e) => Ae(t, e.from).block);
  if (!r.every((e) => e)) return null;
  let i = n.map((e, n) => je(t, r[n], e.from, e.to));
  if (e != 2 && !i.every((e) => e))
    return {
      changes: t.changes(
        n.map((e, t) =>
          i[t]
            ? []
            : [
                { from: e.from, insert: r[t].open + ` ` },
                { from: e.to, insert: ` ` + r[t].close },
              ],
        ),
      ),
    };
  if (e != 1 && i.some((e) => e)) {
    let e = [];
    for (let t = 0, n; t < i.length; t++)
      if ((n = i[t])) {
        let i = r[t],
          { open: a, close: o } = n;
        e.push(
          { from: a.pos - i.open.length, to: a.pos + a.margin },
          { from: o.pos - o.margin, to: o.pos + i.close.length },
        );
      }
    return { changes: e };
  }
  return null;
}
function Pe(e, t, n = t.selection.ranges) {
  let r = [],
    i = -1;
  ranges: for (let { from: e, to: a } of n) {
    let n = r.length,
      o = 1e9,
      s;
    for (let n = e; n <= a; ) {
      let c = t.doc.lineAt(n);
      if (s == null && ((s = Ae(t, c.from).line), !s)) continue ranges;
      if (c.from > i && (e == a || a > c.from)) {
        i = c.from;
        let e = /^\s*/.exec(c.text)[0].length,
          t = e == c.length,
          n = c.text.slice(e, e + s.length) == s ? e : -1;
        (e < c.text.length && e < o && (o = e),
          r.push({
            line: c,
            comment: n,
            token: s,
            indent: e,
            empty: t,
            single: !1,
          }));
      }
      n = c.to + 1;
    }
    if (o < 1e9)
      for (let e = n; e < r.length; e++)
        r[e].indent < r[e].line.text.length && (r[e].indent = o);
    r.length == n + 1 && (r[n].single = !0);
  }
  if (e != 2 && r.some((e) => e.comment < 0 && (!e.empty || e.single))) {
    let e = [];
    for (let { line: t, token: n, indent: i, empty: a, single: o } of r)
      (o || !a) && e.push({ from: t.from + i, insert: n + ` ` });
    let n = t.changes(e);
    return { changes: n, selection: t.selection.map(n, 1) };
  }
  if (e != 1 && r.some((e) => e.comment >= 0)) {
    let e = [];
    for (let { line: t, comment: n, token: i } of r)
      if (n >= 0) {
        let r = t.from + n,
          a = r + i.length;
        (t.text[a - t.from] == ` ` && a++, e.push({ from: r, to: a }));
      }
    return { changes: e };
  }
  return null;
}
function Fe(e = {}) {
  return [
    z,
    bt.of(e),
    E.domEventHandlers({
      beforeinput(e, t) {
        let n =
          e.inputType == `historyUndo`
            ? St
            : e.inputType == `historyRedo`
              ? B
              : null;
        return n ? (e.preventDefault(), n(t)) : !1;
      },
    }),
  ];
}
function Ie(e, t) {
  return function ({ state: n, dispatch: r }) {
    if (!t && n.readOnly) return !1;
    let i = n.field(z, !1);
    if (!i) return !1;
    let a = i.pop(e, n, t);
    return a ? (r(a), !0) : !1;
  };
}
function Le(e) {
  return function (t) {
    let n = t.field(z, !1);
    if (!n) return 0;
    let r = e == 0 ? n.done : n.undone;
    return r.length - (r.length && !r[0].changes ? 1 : 0);
  };
}
function Re(e, t, n, r) {
  let i = t + 1 > n + 20 ? t - n - 1 : 0,
    a = e.slice(i, t);
  return (a.push(r), a);
}
function ze(e, t) {
  let n = [],
    r = !1;
  return (
    e.iterChangedRanges((e, t) => n.push(e, t)),
    t.iterChangedRanges((e, t, i, a) => {
      for (let e = 0; e < n.length; ) {
        let t = n[e++],
          o = n[e++];
        a >= t && i <= o && (r = !0);
      }
    }),
    r
  );
}
function Be(e, t) {
  return (
    e.ranges.length == t.ranges.length &&
    e.ranges.filter((e, n) => e.empty != t.ranges[n].empty).length === 0
  );
}
function Ve(e, t) {
  return e.length ? (t.length ? e.concat(t) : e) : t;
}
function He(e, t) {
  if (e.length) {
    let n = e[e.length - 1],
      r = n.selectionsAfter.slice(Math.max(0, n.selectionsAfter.length - Dt));
    return r.length && r[r.length - 1].eq(t)
      ? e
      : (r.push(t), Re(e, e.length - 1, 1e9, n.setSelAfter(r)));
  }
  return [V.selection([t])];
}
function Ue(e) {
  let t = e[e.length - 1],
    n = e.slice();
  return (
    (n[e.length - 1] = t.setSelAfter(
      t.selectionsAfter.slice(0, t.selectionsAfter.length - 1),
    )),
    n
  );
}
function We(e, t) {
  if (!e.length) return e;
  let n = e.length,
    r = H;
  for (; n; ) {
    let i = Ge(e[n - 1], t, r);
    if ((i.changes && !i.changes.empty) || i.effects.length) {
      let t = e.slice(0, n);
      return ((t[n - 1] = i), t);
    }
    ((t = i.mapped), n--, (r = i.selectionsAfter));
  }
  return r.length ? [V.selection(r)] : H;
}
function Ge(e, t, n) {
  let r = Ve(
    e.selectionsAfter.length ? e.selectionsAfter.map((e) => e.map(t)) : H,
    n,
  );
  if (!e.changes) return V.selection(r);
  let i = e.changes.map(t),
    a = t.mapDesc(e.changes, !0),
    o = e.mapped ? e.mapped.composeDesc(a) : a;
  return new V(i, he.mapEffects(e.effects, t), o, e.startSelection.map(a), r);
}
function j(e, t) {
  return A.create(e.ranges.map(t), e.mainIndex);
}
function M(e, t) {
  return e.update({ selection: t, scrollIntoView: !0, userEvent: `select` });
}
function N({ state: e, dispatch: t }, n) {
  let r = j(e.selection, n);
  return !r.eq(e.selection, !0) && (t(M(e, r)), !0);
}
function Ke(e, t) {
  return A.cursor(t ? e.to : e.from);
}
function qe(e, t) {
  return N(e, (n) => (n.empty ? e.moveByChar(n, t) : Ke(n, t)));
}
function P(e) {
  return e.textDirectionAt(e.state.selection.main.head) == T.LTR;
}
function Je(e, t) {
  return N(e, (n) => (n.empty ? e.moveByGroup(n, t) : Ke(n, t)));
}
function Ye(e, t, n) {
  if (t.type.prop(n)) return !0;
  let r = t.to - t.from;
  return (
    (r && (r > 2 || /[^\s,.;:]/.test(e.sliceDoc(t.from, t.to)))) || t.firstChild
  );
}
function Xe(e, t, n) {
  let r = v(e).resolveInner(t.head),
    i = n ? h.closedBy : h.openedBy;
  for (let a = t.head; ; ) {
    let t = n ? r.childAfter(a) : r.childBefore(a);
    if (!t) break;
    Ye(e, t, i) ? (r = t) : (a = n ? t.to : t.from);
  }
  let a = r.type.prop(i),
    o,
    s;
  return (
    (s =
      a && (o = n ? x(e, r.from, 1) : x(e, r.to, -1)) && o.matched
        ? n
          ? o.end.to
          : o.end.from
        : n
          ? r.to
          : r.from),
    A.cursor(s, n ? -1 : 1)
  );
}
function Ze(e, t) {
  return N(e, (n) => {
    if (!n.empty) return Ke(n, t);
    let r = e.moveVertically(n, t);
    return r.head == n.head ? e.moveToLineBoundary(n, t) : r;
  });
}
function Qe(e) {
  let t = e.scrollDOM.clientHeight < e.scrollDOM.scrollHeight - 2,
    n = 0,
    r = 0,
    i;
  if (t) {
    for (let t of e.state.facet(E.scrollMargins)) {
      let i = t(e);
      (i?.top && (n = Math.max(i?.top, n)),
        i?.bottom && (r = Math.max(i?.bottom, r)));
    }
    i = e.scrollDOM.clientHeight - n - r;
  } else i = (e.dom.ownerDocument.defaultView || window).innerHeight;
  return {
    marginTop: n,
    marginBottom: r,
    selfScroll: t,
    height: Math.max(e.defaultLineHeight, i - 5),
  };
}
function $e(e, t) {
  let n = Qe(e),
    { state: r } = e,
    i = j(r.selection, (r) =>
      r.empty ? e.moveVertically(r, t, n.height) : Ke(r, t),
    );
  if (i.eq(r.selection)) return !1;
  let a;
  if (n.selfScroll) {
    let t = e.coordsAtPos(r.selection.main.head),
      o = e.scrollDOM.getBoundingClientRect(),
      s = o.top + n.marginTop,
      c = o.bottom - n.marginBottom;
    t &&
      t.top > s &&
      t.bottom < c &&
      (a = E.scrollIntoView(i.main.head, { y: `start`, yMargin: t.top - s }));
  }
  return (e.dispatch(M(r, i), { effects: a }), !0);
}
function F(e, t, n) {
  let r = e.lineBlockAt(t.head),
    i = e.moveToLineBoundary(t, n);
  if (
    (i.head == t.head &&
      i.head != (n ? r.to : r.from) &&
      (i = e.moveToLineBoundary(t, n, !1)),
    !n && i.head == r.from && r.length)
  ) {
    let n = /^\s*/.exec(
      e.state.sliceDoc(r.from, Math.min(r.from + 100, r.to)),
    )[0].length;
    n && t.head != r.from + n && (i = A.cursor(r.from + n));
  }
  return i;
}
function et(e, t, n) {
  let r = !1,
    i = j(e.selection, (t) => {
      let i =
        x(e, t.head, -1) ||
        x(e, t.head, 1) ||
        (t.head > 0 && x(e, t.head - 1, 1)) ||
        (t.head < e.doc.length && x(e, t.head + 1, -1));
      if (!i || !i.end) return t;
      r = !0;
      let a = i.start.from == t.head ? i.end.to : i.end.from;
      return n ? A.range(t.anchor, a) : A.cursor(a);
    });
  return r ? (t(M(e, i)), !0) : !1;
}
function I(e, t, n) {
  let r = j(e.state.selection, (e) => {
    e.undirectional &&
      e.head >= e.anchor != t &&
      (e = A.range(e.head, e.anchor));
    let r = n(e);
    return A.range(
      e.anchor,
      r.head,
      r.goalColumn,
      r.bidiLevel || void 0,
      r.assoc,
    );
  });
  return !r.eq(e.state.selection) && (e.dispatch(M(e.state, r)), !0);
}
function tt(e, t) {
  return I(e, t, (n) => e.moveByChar(n, t));
}
function nt(e, t) {
  return I(e, t, (n) => e.moveByGroup(n, t));
}
function rt(e, t) {
  return I(e, t, (n) => e.moveVertically(n, t));
}
function it(e, t) {
  return I(e, t, (n) => e.moveVertically(n, t, Qe(e).height));
}
function at(e, t) {
  let { state: n } = e,
    r = n.selection,
    i = n.selection.ranges.slice();
  for (let r of n.selection.ranges) {
    let a = n.doc.lineAt(r.head);
    if (t ? a.to < e.state.doc.length : a.from > 0)
      for (let n = r; ; ) {
        let r = e.moveVertically(n, t);
        if (r.head < a.from || r.head > a.to) {
          i.some((e) => e.head == r.head) || i.push(r);
          break;
        }
        if (r.head == n.head) break;
        n = r;
      }
  }
  return (
    i.length != r.ranges.length &&
    (e.dispatch(M(n, A.create(i, i.length - 1))), !0)
  );
}
function L(e, t) {
  if (e.state.readOnly) return !1;
  let n = `delete.selection`,
    { state: r } = e,
    i = r.changeByRange((r) => {
      let { from: i, to: a } = r;
      if (i == a) {
        let o = t(r);
        (o < i
          ? ((n = `delete.backward`), (o = ot(e, o, !1)))
          : o > i && ((n = `delete.forward`), (o = ot(e, o, !0))),
          (i = Math.min(i, o)),
          (a = Math.max(a, o)));
      } else ((i = ot(e, i, !1)), (a = ot(e, a, !0)));
      return i == a
        ? { range: r }
        : {
            changes: { from: i, to: a },
            range: A.cursor(i, i < r.head ? -1 : 1),
          };
    });
  return (
    !i.changes.empty &&
    (e.dispatch(
      r.update(i, {
        scrollIntoView: !0,
        userEvent: n,
        effects:
          n == `delete.selection`
            ? E.announce.of(r.phrase(`Selection deleted`))
            : void 0,
      }),
    ),
    !0)
  );
}
function ot(e, t, n) {
  if (e instanceof E)
    for (let r of e.state.facet(E.atomicRanges).map((t) => t(e)))
      r.between(t, t, (e, r) => {
        e < t && r > t && (t = n ? r : e);
      });
  return t;
}
function st(e) {
  let t = [],
    n = -1;
  for (let r of e.selection.ranges) {
    let i = e.doc.lineAt(r.from),
      a = e.doc.lineAt(r.to);
    if (
      (!r.empty && r.to == a.from && (a = e.doc.lineAt(r.to - 1)),
      n >= i.number)
    ) {
      let e = t[t.length - 1];
      ((e.to = a.to), e.ranges.push(r));
    } else t.push({ from: i.from, to: a.to, ranges: [r] });
    n = a.number + 1;
  }
  return t;
}
function ct(e, t, n) {
  if (e.readOnly) return !1;
  let r = [],
    i = [];
  for (let t of st(e)) {
    if (n ? t.to == e.doc.length : t.from == 0) continue;
    let a = e.doc.lineAt(n ? t.to + 1 : t.from - 1),
      o = a.length + 1;
    if (n) {
      r.push(
        { from: t.to, to: a.to },
        { from: t.from, insert: a.text + e.lineBreak },
      );
      for (let n of t.ranges)
        i.push(
          A.range(
            Math.min(e.doc.length, n.anchor + o),
            Math.min(e.doc.length, n.head + o),
          ),
        );
    } else {
      r.push(
        { from: a.from, to: t.from },
        { from: t.to, insert: e.lineBreak + a.text },
      );
      for (let e of t.ranges) i.push(A.range(e.anchor - o, e.head - o));
    }
  }
  return r.length
    ? (t(
        e.update({
          changes: r,
          scrollIntoView: !0,
          selection: A.create(i, e.selection.mainIndex),
          userEvent: `move.line`,
        }),
      ),
      !0)
    : !1;
}
function lt(e, t, n) {
  if (e.readOnly) return !1;
  let r = [];
  for (let t of st(e))
    n
      ? r.push({
          from: t.from,
          insert: e.doc.slice(t.from, t.to) + e.lineBreak,
        })
      : r.push({ from: t.to, insert: e.lineBreak + e.doc.slice(t.from, t.to) });
  let i = e.changes(r);
  return (
    t(
      e.update({
        changes: i,
        selection: e.selection.map(i, n ? 1 : -1),
        scrollIntoView: !0,
        userEvent: `input.copyline`,
      }),
    ),
    !0
  );
}
function ut(e, t) {
  if (/\(\)|\[\]|\{\}/.test(e.sliceDoc(t - 1, t + 1)))
    return { from: t, to: t };
  let n = v(e).resolveInner(t),
    r = n.childBefore(t),
    i = n.childAfter(t),
    a;
  return r &&
    i &&
    r.to <= t &&
    i.from >= t &&
    (a = r.type.prop(h.closedBy)) &&
    a.indexOf(i.name) > -1 &&
    e.doc.lineAt(r.to).from == e.doc.lineAt(i.from).from &&
    !/\S/.test(e.sliceDoc(r.to, i.from))
    ? { from: r.to, to: i.from }
    : null;
}
function dt(e) {
  return ({ state: t, dispatch: n }) => {
    if (t.readOnly) return !1;
    let r = t.changeByRange((n) => {
      let { from: r, to: i } = n,
        a = t.doc.lineAt(r),
        o = !e && r == i && ut(t, r);
      e && (r = i = (i <= a.to ? a : t.doc.lineAt(i)).to);
      let s = new _e(t, { simulateBreak: r, simulateDoubleBreak: !!o }),
        c = De(s, r);
      for (
        c ??= ue(/^\s*/.exec(t.doc.lineAt(r).text)[0], t.tabSize);
        i < a.to && /\s/.test(a.text[i - a.from]);

      )
        i++;
      o
        ? ({ from: r, to: i } = o)
        : r > a.from &&
          r < a.from + 100 &&
          !/\S/.test(a.text.slice(0, r)) &&
          (r = a.from);
      let l = [``, b(t, c)];
      return (
        o && l.push(b(t, s.lineIndent(a.from, -1))),
        {
          changes: { from: r, to: i, insert: ce.of(l) },
          range: A.cursor(r + 1 + l[1].length),
        }
      );
    });
    return (n(t.update(r, { scrollIntoView: !0, userEvent: `input` })), !0);
  };
}
function ft(e, t) {
  let n = -1;
  return e.changeByRange((r) => {
    let i = [];
    for (let a = r.from; a <= r.to; ) {
      let o = e.doc.lineAt(a);
      (o.number > n &&
        (r.empty || r.to > o.from) &&
        (t(o, i, r), (n = o.number)),
        (a = o.to + 1));
    }
    let a = e.changes(i);
    return {
      changes: i,
      range: A.range(a.mapPos(r.anchor, 1), a.mapPos(r.head, 1)),
    };
  });
}
var pt,
  mt,
  ht,
  gt,
  R,
  _t,
  vt,
  yt,
  bt,
  z,
  xt,
  St,
  B,
  Ct,
  wt,
  Tt,
  Et,
  V,
  H,
  Dt,
  Ot,
  U,
  kt,
  At,
  jt,
  Mt,
  Nt,
  Pt,
  Ft,
  It,
  Lt,
  Rt,
  zt,
  Bt,
  Vt,
  Ht,
  Ut,
  Wt,
  Gt,
  Kt,
  qt,
  Jt,
  Yt,
  Xt,
  Zt,
  Qt,
  $t,
  en,
  tn,
  nn,
  rn,
  an,
  on,
  sn,
  cn,
  ln,
  un,
  dn,
  fn,
  pn,
  mn,
  hn,
  gn,
  _n,
  vn,
  yn,
  bn,
  xn,
  Sn,
  Cn,
  wn,
  Tn,
  En,
  Dn,
  On,
  kn,
  An,
  jn,
  Mn,
  Nn,
  Pn,
  Fn,
  In,
  Ln,
  Rn,
  zn,
  Bn,
  Vn,
  Hn,
  Un,
  Wn,
  Gn;
function Kn() {
  return (Kn = e(() => {
    (Oe(),
      y(),
      re(),
      m(),
      (pt = (e) => {
        let { state: t } = e,
          n = t.doc.lineAt(t.selection.main.from),
          r = Ae(e.state, n.from);
        return r.line ? mt(e) : r.block ? gt(e) : !1;
      }),
      (mt = ke(Pe, 0)),
      (ht = ke(Ne, 0)),
      (gt = ke((e, t) => Ne(e, t, Me(t)), 0)),
      (R = 50),
      (_t = oe.define()),
      (vt = oe.define()),
      (yt = fe.define()),
      (bt = fe.define({
        combine(e) {
          return de(
            e,
            { minDepth: 100, newGroupDelay: 500, joinToEvent: (e, t) => t },
            {
              minDepth: Math.max,
              newGroupDelay: Math.min,
              joinToEvent: (e, t) => (n, r) => e(n, r) || t(n, r),
            },
          );
        },
      })),
      (z = we.define({
        create() {
          return U.empty;
        },
        update(e, t) {
          let n = t.state.facet(bt),
            r = t.annotation(_t);
          if (r) {
            let i = V.fromTransaction(t, r.selection),
              a = r.side,
              o = a == 0 ? e.undone : e.done;
            return (
              (o = i
                ? Re(o, o.length, n.minDepth, i)
                : He(o, t.startState.selection)),
              new U(a == 0 ? r.rest : o, a == 0 ? o : r.rest)
            );
          }
          let i = t.annotation(vt);
          if (
            ((i == `full` || i == `before`) && (e = e.isolate()),
            t.annotation(le.addToHistory) === !1)
          )
            return t.changes.empty ? e : e.addMapping(t.changes.desc);
          let a = V.fromTransaction(t),
            o = t.annotation(le.time),
            s = t.annotation(le.userEvent);
          return (
            a
              ? (e = e.addChanges(a, o, s, n, t))
              : t.selection &&
                (e = e.addSelection(
                  t.startState.selection,
                  o,
                  s,
                  n.newGroupDelay,
                )),
            (i == `full` || i == `after`) && (e = e.isolate()),
            e
          );
        },
        toJSON(e) {
          return {
            done: e.done.map((e) => e.toJSON()),
            undone: e.undone.map((e) => e.toJSON()),
          };
        },
        fromJSON(e) {
          return new U(e.done.map(V.fromJSON), e.undone.map(V.fromJSON));
        },
      })),
      (xt = z),
      (St = Ie(0, !1)),
      (B = Ie(1, !1)),
      (Ct = Ie(0, !0)),
      (wt = Ie(1, !0)),
      (Tt = Le(0)),
      (Et = Le(1)),
      (V = class e {
        constructor(e, t, n, r, i) {
          ((this.changes = e),
            (this.effects = t),
            (this.mapped = n),
            (this.startSelection = r),
            (this.selectionsAfter = i));
        }
        setSelAfter(t) {
          return new e(
            this.changes,
            this.effects,
            this.mapped,
            this.startSelection,
            t,
          );
        }
        toJSON() {
          return {
            changes: this.changes?.toJSON(),
            mapped: this.mapped?.toJSON(),
            startSelection: this.startSelection?.toJSON(),
            selectionsAfter: this.selectionsAfter.map((e) => e.toJSON()),
          };
        }
        static fromJSON(t) {
          return new e(
            t.changes && _.fromJSON(t.changes),
            [],
            t.mapped && ne.fromJSON(t.mapped),
            t.startSelection && A.fromJSON(t.startSelection),
            t.selectionsAfter.map(A.fromJSON),
          );
        }
        static fromTransaction(t, n) {
          let r = H;
          for (let e of t.startState.facet(yt)) {
            let n = e(t);
            n.length && (r = r.concat(n));
          }
          return !r.length && t.changes.empty
            ? null
            : new e(
                t.changes.invert(t.startState.doc),
                r,
                void 0,
                n || t.startState.selection,
                H,
              );
        }
        static selection(t) {
          return new e(void 0, H, void 0, void 0, t);
        }
      }),
      (H = []),
      (Dt = 200),
      (Ot = /^(input\.type|delete)($|\.)/),
      (U = class e {
        constructor(e, t, n = 0, r = void 0) {
          ((this.done = e),
            (this.undone = t),
            (this.prevTime = n),
            (this.prevUserEvent = r));
        }
        isolate() {
          return this.prevTime ? new e(this.done, this.undone) : this;
        }
        addChanges(t, n, r, i, a) {
          let o = this.done,
            s = o[o.length - 1];
          return (
            (o =
              s &&
              s.changes &&
              !s.changes.empty &&
              t.changes &&
              (!r || Ot.test(r)) &&
              ((!s.selectionsAfter.length &&
                n - this.prevTime < i.newGroupDelay &&
                i.joinToEvent(a, ze(s.changes, t.changes))) ||
                r == `input.type.compose`)
                ? Re(
                    o,
                    o.length - 1,
                    i.minDepth,
                    new V(
                      t.changes.compose(s.changes),
                      Ve(he.mapEffects(t.effects, s.changes), s.effects),
                      s.mapped,
                      s.startSelection,
                      H,
                    ),
                  )
                : Re(o, o.length, i.minDepth, t)),
            new e(o, H, n, r)
          );
        }
        addSelection(t, n, r, i) {
          let a = this.done.length
            ? this.done[this.done.length - 1].selectionsAfter
            : H;
          return a.length > 0 &&
            n - this.prevTime < i &&
            r == this.prevUserEvent &&
            r &&
            /^select($|\.)/.test(r) &&
            Be(a[a.length - 1], t)
            ? this
            : new e(He(this.done, t), this.undone, n, r);
        }
        addMapping(t) {
          return new e(
            We(this.done, t),
            We(this.undone, t),
            this.prevTime,
            this.prevUserEvent,
          );
        }
        pop(e, t, n) {
          let r = e == 0 ? this.done : this.undone;
          if (r.length == 0) return null;
          let i = r[r.length - 1],
            a =
              i.selectionsAfter[0] ||
              (i.startSelection
                ? i.startSelection.map(i.changes.invertedDesc, 1)
                : t.selection);
          if (n && i.selectionsAfter.length)
            return t.update({
              selection: i.selectionsAfter[i.selectionsAfter.length - 1],
              annotations: _t.of({ side: e, rest: Ue(r), selection: a }),
              userEvent: e == 0 ? `select.undo` : `select.redo`,
              scrollIntoView: !0,
            });
          if (i.changes) {
            let n = r.length == 1 ? H : r.slice(0, r.length - 1);
            return (
              i.mapped && (n = We(n, i.mapped)),
              t.update({
                changes: i.changes,
                selection: i.startSelection,
                effects: i.effects,
                annotations: _t.of({ side: e, rest: n, selection: a }),
                filter: !1,
                userEvent: e == 0 ? `undo` : `redo`,
                scrollIntoView: !0,
              })
            );
          }
          return null;
        }
      }),
      (U.empty = new U(H, H)),
      (kt = [
        { key: `Mod-z`, run: St, preventDefault: !0 },
        { key: `Mod-y`, mac: `Mod-Shift-z`, run: B, preventDefault: !0 },
        { linux: `Ctrl-Shift-z`, run: B, preventDefault: !0 },
        { key: `Mod-u`, run: Ct, preventDefault: !0 },
        { key: `Alt-u`, mac: `Mod-Shift-u`, run: wt, preventDefault: !0 },
      ]),
      (At = (e) => qe(e, !P(e))),
      (jt = (e) => qe(e, P(e))),
      (Mt = (e) => Je(e, !P(e))),
      (Nt = (e) => Je(e, P(e))),
      typeof Intl < `u` && Intl.Segmenter,
      (Pt = (e) => N(e, (t) => Xe(e.state, t, !P(e)))),
      (Ft = (e) => N(e, (t) => Xe(e.state, t, P(e)))),
      (It = (e) => Ze(e, !1)),
      (Lt = (e) => Ze(e, !0)),
      (Rt = (e) => $e(e, !1)),
      (zt = (e) => $e(e, !0)),
      (Bt = (e) => N(e, (t) => F(e, t, !0))),
      (Vt = (e) => N(e, (t) => F(e, t, !1))),
      (Ht = (e) => N(e, (t) => F(e, t, !P(e)))),
      (Ut = (e) => N(e, (t) => F(e, t, P(e)))),
      (Wt = (e) => N(e, (t) => A.cursor(e.lineBlockAt(t.head).from, 1))),
      (Gt = (e) => N(e, (t) => A.cursor(e.lineBlockAt(t.head).to, -1))),
      (Kt = ({ state: e, dispatch: t }) => et(e, t, !1)),
      (qt = (e) => tt(e, !P(e))),
      (Jt = (e) => tt(e, P(e))),
      (Yt = (e) => nt(e, !P(e))),
      (Xt = (e) => nt(e, P(e))),
      (Zt = (e) => {
        let t = !P(e);
        return I(e, t, (n) => Xe(e.state, n, t));
      }),
      (Qt = (e) => {
        let t = P(e);
        return I(e, t, (n) => Xe(e.state, n, t));
      }),
      ($t = (e) => rt(e, !1)),
      (en = (e) => rt(e, !0)),
      (tn = (e) => it(e, !1)),
      (nn = (e) => it(e, !0)),
      (rn = (e) => I(e, !0, (t) => F(e, t, !0))),
      (an = (e) => I(e, !1, (t) => F(e, t, !1))),
      (on = (e) => {
        let t = !P(e);
        return I(e, t, (n) => F(e, n, t));
      }),
      (sn = (e) => {
        let t = P(e);
        return I(e, t, (n) => F(e, n, t));
      }),
      (cn = (e) => I(e, !1, (t) => A.cursor(e.lineBlockAt(t.head).from))),
      (ln = (e) => I(e, !0, (t) => A.cursor(e.lineBlockAt(t.head).to))),
      (un = ({ state: e, dispatch: t }) => (t(M(e, { anchor: 0 })), !0)),
      (dn = ({ state: e, dispatch: t }) => (
        t(M(e, { anchor: e.doc.length })),
        !0
      )),
      (fn = ({ state: e, dispatch: t }) => (
        t(M(e, { anchor: e.selection.main.anchor, head: 0 })),
        !0
      )),
      (pn = ({ state: e, dispatch: t }) => (
        t(M(e, { anchor: e.selection.main.anchor, head: e.doc.length })),
        !0
      )),
      (mn = ({ state: e, dispatch: t }) => (
        t(
          e.update({
            selection: { anchor: 0, head: e.doc.length },
            userEvent: `select`,
          }),
        ),
        !0
      )),
      (hn = ({ state: e, dispatch: t }) => {
        let n = st(e).map(({ from: t, to: n }) =>
          A.range(t, Math.min(n + 1, e.doc.length)),
        );
        return (
          t(e.update({ selection: A.create(n), userEvent: `select` })),
          !0
        );
      }),
      (gn = ({ state: e, dispatch: t }) => {
        let n = j(e.selection, (t) => {
          let n = v(e),
            r = n.resolveStack(t.from, 1);
          if (t.empty) {
            let e = n.resolveStack(t.from, -1);
            e.node.from >= r.node.from && e.node.to <= r.node.to && (r = e);
          }
          for (let e = r; e; e = e.next) {
            let { node: n } = e;
            if (
              ((n.from < t.from && n.to >= t.to) ||
                (n.to > t.to && n.from <= t.from)) &&
              e.next
            )
              return A.range(n.to, n.from);
          }
          return t;
        });
        return !n.eq(e.selection) && (t(M(e, n)), !0);
      }),
      (_n = (e) => at(e, !1)),
      (vn = (e) => at(e, !0)),
      (yn = ({ state: e, dispatch: t }) => {
        let n = e.selection,
          r = null;
        return (
          n.ranges.length > 1
            ? (r = A.create([n.main]))
            : n.main.empty || (r = A.create([A.cursor(n.main.head)])),
          r ? (t(M(e, r)), !0) : !1
        );
      }),
      (bn = (e, t, n) =>
        L(e, (r) => {
          let i = r.from,
            { state: a } = e,
            o = a.doc.lineAt(i),
            s,
            c;
          if (
            n &&
            !t &&
            i > o.from &&
            i < o.from + 200 &&
            !/[^ \t]/.test((s = o.text.slice(0, i - o.from)))
          ) {
            if (s[s.length - 1] == `	`) return i - 1;
            let e = ue(s, a.tabSize) % se(a) || se(a);
            for (let t = 0; t < e && s[s.length - 1 - t] == ` `; t++) i--;
            c = i;
          } else
            ((c = O(o.text, i - o.from, t, t) + o.from),
              c == i && o.number != (t ? a.doc.lines : 1)
                ? (c += t ? 1 : -1)
                : !t &&
                  /[\ufe00-\ufe0f]/.test(
                    o.text.slice(c - o.from, i - o.from),
                  ) &&
                  (c = O(o.text, c - o.from, !1, !1) + o.from));
          return c;
        })),
      (xn = (e) => bn(e, !1, !0)),
      (Sn = (e) => bn(e, !0, !1)),
      (Cn = (e, t) =>
        L(e, (n) => {
          let r = n.head,
            { state: i } = e,
            a = i.doc.lineAt(r),
            o = i.charCategorizer(r);
          for (let e = null; ; ) {
            if (r == (t ? a.to : a.from)) {
              r == n.head &&
                a.number != (t ? i.doc.lines : 1) &&
                (r += t ? 1 : -1);
              break;
            }
            let s = O(a.text, r - a.from, t) + a.from,
              c = a.text.slice(
                Math.min(r, s) - a.from,
                Math.max(r, s) - a.from,
              ),
              l = o(c);
            if (e != null && l != e) break;
            ((c != ` ` || r != n.head) && (e = l), (r = s));
          }
          return r;
        })),
      (wn = (e) => Cn(e, !1)),
      (Tn = (e) => Cn(e, !0)),
      (En = (e) =>
        L(e, (t) => {
          let n = e.lineBlockAt(t.head).to;
          return t.head < n ? n : Math.min(e.state.doc.length, t.head + 1);
        })),
      (Dn = (e) =>
        L(e, (t) => {
          let n = e.moveToLineBoundary(t, !1).head;
          return t.head > n ? n : Math.max(0, t.head - 1);
        })),
      (On = (e) =>
        L(e, (t) => {
          let n = e.moveToLineBoundary(t, !0).head;
          return t.head < n ? n : Math.min(e.state.doc.length, t.head + 1);
        })),
      (kn = ({ state: e, dispatch: t }) => {
        if (e.readOnly) return !1;
        let n = e.changeByRange((e) => ({
          changes: { from: e.from, to: e.to, insert: ce.of([``, ``]) },
          range: A.cursor(e.from),
        }));
        return (t(e.update(n, { scrollIntoView: !0, userEvent: `input` })), !0);
      }),
      (An = ({ state: e, dispatch: t }) => {
        if (e.readOnly) return !1;
        let n = e.changeByRange((t) => {
          if (!t.empty || t.from == 0 || t.from == e.doc.length)
            return { range: t };
          let n = t.from,
            r = e.doc.lineAt(n),
            i = n == r.from ? n - 1 : O(r.text, n - r.from, !1) + r.from,
            a = n == r.to ? n + 1 : O(r.text, n - r.from, !0) + r.from;
          return {
            changes: {
              from: i,
              to: a,
              insert: e.doc.slice(n, a).append(e.doc.slice(i, n)),
            },
            range: A.cursor(a),
          };
        });
        return (
          !n.changes.empty &&
          (t(e.update(n, { scrollIntoView: !0, userEvent: `move.character` })),
          !0)
        );
      }),
      (jn = ({ state: e, dispatch: t }) => ct(e, t, !1)),
      (Mn = ({ state: e, dispatch: t }) => ct(e, t, !0)),
      (Nn = ({ state: e, dispatch: t }) => lt(e, t, !1)),
      (Pn = ({ state: e, dispatch: t }) => lt(e, t, !0)),
      (Fn = (e) => {
        if (e.state.readOnly) return !1;
        let { state: t } = e,
          n = t.changes(
            st(t).map(
              ({ from: e, to: n }) => (
                e > 0 ? e-- : n < t.doc.length && n++,
                { from: e, to: n }
              ),
            ),
          ),
          r = j(t.selection, (t) => {
            let n;
            if (e.lineWrapping) {
              let r = e.lineBlockAt(t.head),
                i = e.coordsAtPos(t.head, t.assoc || 1);
              i &&
                (n =
                  r.bottom +
                  e.documentTop -
                  i.bottom +
                  e.defaultLineHeight / 2);
            }
            return e.moveVertically(t, !0, n);
          }).map(n);
        return (
          e.dispatch({
            changes: n,
            selection: r,
            scrollIntoView: !0,
            userEvent: `delete.line`,
          }),
          !0
        );
      }),
      (In = dt(!1)),
      (Ln = dt(!0)),
      (Rn = ({ state: e, dispatch: t }) => {
        if (e.readOnly) return !1;
        let n = Object.create(null),
          r = new _e(e, { overrideIndentation: (e) => n[e] ?? -1 }),
          i = ft(e, (t, i, a) => {
            let o = De(r, t.from);
            if (o == null) return;
            /\S/.test(t.text) || (o = 0);
            let s = /^\s*/.exec(t.text)[0],
              c = b(e, o);
            (s != c || a.from < t.from + s.length) &&
              ((n[t.from] = o),
              i.push({ from: t.from, to: t.from + s.length, insert: c }));
          });
        return (i.changes.empty || t(e.update(i, { userEvent: `indent` })), !0);
      }),
      (zn = ({ state: e, dispatch: t }) =>
        !e.readOnly &&
        (t(
          e.update(
            ft(e, (t, n) => {
              n.push({ from: t.from, insert: e.facet(Ee) });
            }),
            { userEvent: `input.indent` },
          ),
        ),
        !0)),
      (Bn = ({ state: e, dispatch: t }) =>
        !e.readOnly &&
        (t(
          e.update(
            ft(e, (t, n) => {
              let r = /^\s*/.exec(t.text)[0];
              if (!r) return;
              let i = ue(r, e.tabSize),
                a = 0,
                o = b(e, Math.max(0, i - se(e)));
              for (
                ;
                a < r.length &&
                a < o.length &&
                r.charCodeAt(a) == o.charCodeAt(a);

              )
                a++;
              n.push({
                from: t.from + a,
                to: t.from + r.length,
                insert: o.slice(a),
              });
            }),
            { userEvent: `delete.dedent` },
          ),
        ),
        !0)),
      (Vn = (e) => (e.setTabFocusMode(), !0)),
      (Hn = [
        { key: `Ctrl-b`, run: At, shift: qt, preventDefault: !0 },
        { key: `Ctrl-f`, run: jt, shift: Jt },
        { key: `Ctrl-p`, run: It, shift: $t },
        { key: `Ctrl-n`, run: Lt, shift: en },
        { key: `Ctrl-a`, run: Wt, shift: cn },
        { key: `Ctrl-e`, run: Gt, shift: ln },
        { key: `Ctrl-d`, run: Sn },
        { key: `Ctrl-h`, run: xn },
        { key: `Ctrl-k`, run: En },
        { key: `Ctrl-Alt-h`, run: wn },
        { key: `Ctrl-o`, run: kn },
        { key: `Ctrl-t`, run: An },
        { key: `Ctrl-v`, run: zt },
      ]),
      (Un = [
        { key: `ArrowLeft`, run: At, shift: qt, preventDefault: !0 },
        {
          key: `Mod-ArrowLeft`,
          mac: `Alt-ArrowLeft`,
          run: Mt,
          shift: Yt,
          preventDefault: !0,
        },
        { mac: `Cmd-ArrowLeft`, run: Ht, shift: on, preventDefault: !0 },
        { key: `ArrowRight`, run: jt, shift: Jt, preventDefault: !0 },
        {
          key: `Mod-ArrowRight`,
          mac: `Alt-ArrowRight`,
          run: Nt,
          shift: Xt,
          preventDefault: !0,
        },
        { mac: `Cmd-ArrowRight`, run: Ut, shift: sn, preventDefault: !0 },
        { key: `ArrowUp`, run: It, shift: $t, preventDefault: !0 },
        { mac: `Cmd-ArrowUp`, run: un, shift: fn },
        { mac: `Ctrl-ArrowUp`, run: Rt, shift: tn },
        { key: `ArrowDown`, run: Lt, shift: en, preventDefault: !0 },
        { mac: `Cmd-ArrowDown`, run: dn, shift: pn },
        { mac: `Ctrl-ArrowDown`, run: zt, shift: nn },
        { key: `PageUp`, run: Rt, shift: tn },
        { key: `PageDown`, run: zt, shift: nn },
        { key: `Home`, run: Vt, shift: an, preventDefault: !0 },
        { key: `Mod-Home`, run: un, shift: fn },
        { key: `End`, run: Bt, shift: rn, preventDefault: !0 },
        { key: `Mod-End`, run: dn, shift: pn },
        { key: `Enter`, run: In, shift: In },
        { key: `Mod-a`, run: mn },
        { key: `Backspace`, run: xn, shift: xn, preventDefault: !0 },
        { key: `Delete`, run: Sn, preventDefault: !0 },
        {
          key: `Mod-Backspace`,
          mac: `Alt-Backspace`,
          run: wn,
          preventDefault: !0,
        },
        { key: `Mod-Delete`, mac: `Alt-Delete`, run: Tn, preventDefault: !0 },
        { mac: `Mod-Backspace`, run: Dn, preventDefault: !0 },
        { mac: `Mod-Delete`, run: On, preventDefault: !0 },
      ].concat(Hn.map((e) => ({ mac: e.key, run: e.run, shift: e.shift })))),
      (Wn = [
        { key: `Alt-ArrowLeft`, mac: `Ctrl-ArrowLeft`, run: Pt, shift: Zt },
        { key: `Alt-ArrowRight`, mac: `Ctrl-ArrowRight`, run: Ft, shift: Qt },
        { key: `Alt-ArrowUp`, run: jn },
        { key: `Shift-Alt-ArrowUp`, run: Nn },
        { key: `Alt-ArrowDown`, run: Mn },
        { key: `Shift-Alt-ArrowDown`, run: Pn },
        { key: `Mod-Alt-ArrowUp`, run: _n },
        { key: `Mod-Alt-ArrowDown`, run: vn },
        { key: `Escape`, run: yn },
        { key: `Mod-Enter`, run: Ln },
        { key: `Alt-l`, mac: `Ctrl-l`, run: hn },
        { key: `Mod-i`, run: gn, preventDefault: !0 },
        { key: `Mod-[`, run: Bn },
        { key: `Mod-]`, run: zn },
        { key: `Mod-Alt-\\`, run: Rn },
        { key: `Shift-Mod-k`, run: Fn },
        { key: `Shift-Mod-\\`, run: Kt },
        { key: `Mod-/`, run: pt },
        { key: `Alt-A`, run: ht },
        { key: `Ctrl-m`, mac: `Shift-Alt-m`, run: Vn },
      ].concat(Un)),
      (Gn = { key: `Tab`, run: zn, shift: Bn }));
  }))();
}
var qn, Jn;
function Yn() {
  return (Yn = e(() => {
    (re(),
      y(),
      ee(),
      (qn = me(
        Ce.define([
          {
            tag: g.heading1,
            class: `file-editor-heading file-editor-heading-1`,
          },
          {
            tag: g.heading2,
            class: `file-editor-heading file-editor-heading-2`,
          },
          {
            tag: g.heading3,
            class: `file-editor-heading file-editor-heading-3`,
          },
          {
            tag: [g.heading4, g.heading5, g.heading6],
            class: `file-editor-heading file-editor-heading-4`,
          },
          {
            tag: [g.link, g.url],
            color: `var(--color-text-info)`,
            textDecoration: `underline`,
          },
          {
            tag: g.monospace,
            backgroundColor: `var(--color-codex-editor-inline-code-background)`,
            color: `var(--color-codex-editor-inline-code-foreground)`,
            fontFamily: `var(--font-code-family)`,
          },
          { tag: g.quote, color: `var(--color-text-secondary)` },
          {
            tag: [g.meta, g.contentSeparator],
            color: `var(--color-text-tertiary)`,
          },
          { tag: g.emphasis, fontStyle: `italic` },
          { tag: g.strong, fontWeight: `600` },
          { tag: g.strikethrough, textDecoration: `line-through` },
        ]),
      )),
      (Jn = E.theme({
        "&": {
          height: `100%`,
          backgroundColor: `transparent`,
          color: `var(--color-text)`,
          fontSize: `var(--file-editor-font-size, var(--text-lg))`,
          fontWeight: `var(--font-ui-weight)`,
        },
        "&.cm-focused": { outline: `none` },
        ".cm-scroller": {
          boxSizing: `border-box`,
          fontFamily: `var(--font-ui-family)`,
          padding: `var(--file-editor-padding, calc(var(--spacing) * 6))`,
        },
        ".cm-content": {
          caretColor: `var(--color-codex-editor-cursor)`,
          minHeight: `100%`,
          padding: `0`,
        },
        ".cm-line": { padding: `2px 0` },
        ".file-editor-heading": {
          color: `var(--color-text)`,
          fontWeight: `500`,
        },
        ".file-editor-heading-1": {
          fontSize: `var(--file-editor-heading-font-size, var(--text-heading-lg))`,
        },
        ".file-editor-heading-2": {
          fontSize: `var(--file-editor-heading-font-size, var(--text-heading-md))`,
        },
        ".file-editor-heading-3": {
          fontSize: `var(--file-editor-heading-font-size, var(--text-heading-sm))`,
        },
        ".file-editor-heading-4": {
          fontSize: `var(--file-editor-heading-font-size, var(--file-editor-font-size, var(--text-lg)))`,
        },
        ".cm-cursor": { borderLeftColor: `var(--color-codex-editor-cursor)` },
        ".cm-selectionLayer .cm-selectionBackground": {
          backgroundColor: `color-mix(in srgb, var(--color-text) 14%, transparent)`,
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground":
          {
            backgroundColor: `color-mix(in srgb, var(--color-text) 14%, transparent)`,
          },
        ".cm-activeLine": {
          backgroundColor: `var(--color-codex-editor-line-highlight)`,
        },
        ".cm-placeholder": { color: `var(--color-text-tertiary)` },
      })));
  }))();
}
function Xn(e) {
  try {
    return (new RegExp(e, hr), !0);
  } catch {
    return !1;
  }
}
function Zn(e, t) {
  if (t >= e.length) return t;
  let n = e.lineAt(t),
    r;
  for (
    ;
    t < n.to && (r = n.text.charCodeAt(t - n.from)) >= 56320 && r < 57344;

  )
    t++;
  return t;
}
function Qn(e, t) {
  let { main: n, ranges: r } = e.selection,
    i = e.wordAt(n.head),
    a = i && i.from == n.from && i.to == n.to;
  for (let n = !1, i = new q(e.doc, t, r[r.length - 1].to); ; )
    if ((i.next(), i.done)) {
      if (n) return null;
      ((i = new q(e.doc, t, 0, Math.max(0, r[r.length - 1].from - 1))),
        (n = !0));
    } else {
      if (n && r.some((e) => e.from == i.value.from)) continue;
      if (a) {
        let t = e.wordAt(i.value.from);
        if (!t || t.from != i.value.from || t.to != i.value.to) continue;
      }
      return i.value;
    }
}
function $n(e) {
  return e ? [J.of(e), Ur] : Ur;
}
function er(e, t, n) {
  return (r, i, a, o) =>
    n && !n(r, i, a, o)
      ? !1
      : e(
          r >= o && i <= o + a.length
            ? a.slice(r - o, i - o)
            : t.doc.sliceString(r, i),
          t,
          r,
          i,
        );
}
function W(e, t, n, r) {
  let i;
  return (
    e.wholeWord && (i = tr(t.doc, t.charCategorizer(t.selection.main.head))),
    e.test && (i = er(e.test, t, i)),
    new q(
      t.doc,
      e.unquoted,
      n,
      r,
      e.caseSensitive ? void 0 : (e) => e.toLowerCase(),
      i,
    )
  );
}
function tr(e, t) {
  return (n, r, i, a) => (
    (a > n || a + i.length < r) &&
      ((a = Math.max(0, n - 2)),
      (i = e.sliceString(a, Math.min(e.length, r + 2)))),
    (t(rr(i, n - a)) != k.Word || t(ir(i, n - a)) != k.Word) &&
      (t(ir(i, r - a)) != k.Word || t(rr(i, r - a)) != k.Word)
  );
}
function nr(e, t, n) {
  return (r, i, a) => (!n || n(r, i, a)) && e(a[0], t, r, i);
}
function G(e, t, n, r) {
  let i;
  return (
    e.wholeWord && (i = ar(t.charCategorizer(t.selection.main.head))),
    e.test && (i = nr(e.test, t, i)),
    new gr(t.doc, e.search, { ignoreCase: !e.caseSensitive, test: i }, n, r)
  );
}
function rr(e, t) {
  return e.slice(O(e, t, !1), t);
}
function ir(e, t) {
  return e.slice(t, O(e, t));
}
function ar(e) {
  return (t, n, r) =>
    !r[0].length ||
    ((e(rr(r.input, r.index)) != k.Word || e(ir(r.input, r.index)) != k.Word) &&
      (e(ir(r.input, r.index + r[0].length)) != k.Word ||
        e(rr(r.input, r.index + r[0].length)) != k.Word));
}
function or(e) {
  let t = e.field(X, !1);
  return t ? t.query.spec : lr(e);
}
function sr(e) {
  return (t) => {
    let n = t.state.field(X, !1);
    return n && n.query.spec.valid ? e(t, n) : Ir(t);
  };
}
function cr(e) {
  return e.state.facet(J).createPanel(e);
}
function lr(e, t) {
  let n = e.selection.main,
    r = n.empty || n.to > n.from + 100 ? `` : e.sliceDoc(n.from, n.to);
  if (t && !r) return t;
  let i = e.facet(J);
  return new Cr({
    search: (t?.literal ?? i.literal) ? r : r.replace(/\n/g, `\\n`),
    caseSensitive: t?.caseSensitive ?? i.caseSensitive,
    literal: t?.literal ?? i.literal,
    regexp: t?.regexp ?? i.regexp,
    wholeWord: t?.wholeWord ?? i.wholeWord,
  });
}
function ur(e) {
  let t = w(e, cr);
  return t && t.dom.querySelector(`[main-field]`);
}
function dr(e) {
  let t = ur(e);
  t && t == e.root.activeElement && t.select();
}
function K(e, t) {
  return e.state.phrase(t);
}
function fr(e, { from: t, to: n }) {
  let r = e.state.doc.lineAt(t),
    i = e.state.doc.lineAt(n).to,
    a = Math.max(r.from, t - Br),
    o = Math.min(i, n + Br),
    s = e.state.sliceDoc(a, o);
  if (a != r.from) {
    for (let e = 0; e < Br; e++)
      if (!Vr.test(s[e + 1]) && Vr.test(s[e])) {
        s = s.slice(e);
        break;
      }
  }
  if (o != i) {
    for (let e = s.length - 1; e > s.length - Br; e--)
      if (!Vr.test(s[e - 1]) && Vr.test(s[e])) {
        s = s.slice(0, e);
        break;
      }
  }
  return E.announce.of(
    `${e.state.phrase(`current match`)}. ${s} ${e.state.phrase(`on line`)} ${r.number}.`,
  );
}
var pr,
  q,
  mr,
  hr,
  gr,
  _r,
  vr,
  yr,
  br,
  xr,
  Sr,
  J,
  Cr,
  wr,
  Tr,
  Er,
  Y,
  Dr,
  X,
  Or,
  kr,
  Ar,
  jr,
  Z,
  Q,
  Mr,
  Nr,
  Pr,
  Fr,
  Ir,
  Lr,
  Rr,
  zr,
  Br,
  Vr,
  Hr,
  Ur;
function Wr() {
  return (Wr = e(() => {
    (y(),
      Oe(),
      ae(),
      (pr =
        typeof String.prototype.normalize == `function`
          ? (e) => e.normalize(`NFKD`)
          : (e) => e),
      (q = class {
        constructor(e, t, n = 0, r = e.length, i, a) {
          ((this.test = a),
            (this.value = { from: 0, to: 0, precise: !1 }),
            (this.done = !1),
            (this.matches = []),
            (this.buffer = ``),
            (this.bufferPos = 0),
            (this.iter = e.iterRange(n, r)),
            (this.bufferStart = n),
            (this.normalize = i ? (e) => i(pr(e)) : pr),
            (this.query = this.normalize(t)));
        }
        peek() {
          if (this.bufferPos == this.buffer.length) {
            if (
              ((this.bufferStart += this.buffer.length),
              this.iter.next(),
              this.iter.done)
            )
              return -1;
            ((this.bufferPos = 0), (this.buffer = this.iter.value));
          }
          return ye(this.buffer, this.bufferPos);
        }
        next() {
          for (; this.matches.length; ) this.matches.pop();
          return this.nextOverlapping();
        }
        nextOverlapping() {
          for (;;) {
            let e = this.peek();
            if (e < 0) return ((this.done = !0), this);
            let t = Te(e),
              n = this.bufferStart + this.bufferPos;
            this.bufferPos += ge(e);
            let r = this.normalize(t);
            if (r.length)
              for (let e = 0, i = n, a = !0; ; e++) {
                let n = r.charCodeAt(e),
                  o = this.match(
                    n,
                    i,
                    a,
                    this.bufferPos + this.bufferStart,
                    e == r.length - 1,
                  );
                if (o) return ((this.value = o), this);
                if (e == r.length - 1) break;
                a && e < t.length && t.charCodeAt(e) == n ? i++ : (a = !1);
              }
          }
        }
        match(e, t, n, r, i) {
          let a = null;
          for (let t = 0; t < this.matches.length; ) {
            let n = this.matches[t],
              o = !1;
            (this.query.charCodeAt(n.index) == e &&
              (n.index == this.query.length - 1
                ? (a = { from: n.from, to: r, precise: i && n.precise })
                : (n.index++, (o = !0))),
              o ? t++ : this.matches.splice(t, 1));
          }
          return (
            this.query.charCodeAt(0) == e &&
              (this.query.length == 1
                ? (a = { from: t, to: r, precise: n && i })
                : this.matches.push({ from: t, index: 1, precise: n })),
            a &&
              this.test &&
              !this.test(a.from, a.to, this.buffer, this.bufferStart) &&
              (a = null),
            a
          );
        }
      }),
      typeof Symbol < `u` &&
        (q.prototype[Symbol.iterator] = function () {
          return this;
        }),
      (mr = { from: -1, to: -1, match: /.*/.exec(``), precise: !0 }),
      (hr = `gm` + (/x/.unicode == null ? `` : `u`)),
      (gr = class {
        constructor(e, t, n, r = 0, i = e.length) {
          if (
            ((this.text = e),
            (this.to = i),
            (this.curLine = ``),
            (this.done = !1),
            (this.value = mr),
            /\\[sWDnr]|\n|\r|\[\^/.test(t))
          )
            return new yr(e, t, n, r, i);
          ((this.re = new RegExp(t, hr + (n?.ignoreCase ? `i` : ``))),
            (this.test = n?.test),
            (this.iter = e.iter()));
          let a = e.lineAt(r);
          ((this.curLineStart = a.from),
            (this.matchPos = Zn(e, r)),
            this.getLine(this.curLineStart));
        }
        getLine(e) {
          (this.iter.next(e),
            this.iter.lineBreak
              ? (this.curLine = ``)
              : ((this.curLine = this.iter.value),
                this.curLineStart + this.curLine.length > this.to &&
                  (this.curLine = this.curLine.slice(
                    0,
                    this.to - this.curLineStart,
                  )),
                this.iter.next()));
        }
        nextLine() {
          ((this.curLineStart = this.curLineStart + this.curLine.length + 1),
            this.curLineStart > this.to
              ? (this.curLine = ``)
              : this.getLine(0));
        }
        next() {
          for (let e = this.matchPos - this.curLineStart; ; ) {
            this.re.lastIndex = e;
            let t = this.matchPos <= this.to && this.re.exec(this.curLine);
            if (t) {
              let n = this.curLineStart + t.index,
                r = n + t[0].length;
              if (
                ((this.matchPos = Zn(this.text, r + +(n == r))),
                n == this.curLineStart + this.curLine.length && this.nextLine(),
                (n < r || n > this.value.to) &&
                  (!this.test || this.test(n, r, t)))
              )
                return (
                  (this.value = { from: n, to: r, precise: !0, match: t }),
                  this
                );
              e = this.matchPos - this.curLineStart;
            } else if (this.curLineStart + this.curLine.length < this.to)
              (this.nextLine(), (e = 0));
            else return ((this.done = !0), this);
          }
        }
      }),
      (_r = new WeakMap()),
      (vr = class e {
        constructor(e, t) {
          ((this.from = e), (this.text = t));
        }
        get to() {
          return this.from + this.text.length;
        }
        static get(t, n, r) {
          let i = _r.get(t);
          if (!i || i.from >= r || i.to <= n) {
            let i = new e(n, t.sliceString(n, r));
            return (_r.set(t, i), i);
          }
          if (i.from == n && i.to == r) return i;
          let { text: a, from: o } = i;
          return (
            o > n && ((a = t.sliceString(n, o) + a), (o = n)),
            i.to < r && (a += t.sliceString(i.to, r)),
            _r.set(t, new e(o, a)),
            new e(n, a.slice(n - o, r - o))
          );
        }
      }),
      (yr = class {
        constructor(e, t, n, r, i) {
          ((this.text = e),
            (this.to = i),
            (this.done = !1),
            (this.value = mr),
            (this.matchPos = Zn(e, r)),
            (this.re = new RegExp(t, hr + (n?.ignoreCase ? `i` : ``))),
            (this.test = n?.test),
            (this.flat = vr.get(e, r, this.chunkEnd(r + 5e3))));
        }
        chunkEnd(e) {
          return e >= this.to ? this.to : this.text.lineAt(e).to;
        }
        next() {
          for (;;) {
            let e = (this.re.lastIndex = this.matchPos - this.flat.from),
              t = this.re.exec(this.flat.text);
            if (
              (t &&
                !t[0] &&
                t.index == e &&
                ((this.re.lastIndex = e + 1),
                (t = this.re.exec(this.flat.text))),
              t)
            ) {
              let e = this.flat.from + t.index,
                n = e + t[0].length;
              if (
                (this.flat.to >= this.to ||
                  t.index + t[0].length <= this.flat.text.length - 10) &&
                (!this.test || this.test(e, n, t))
              )
                return (
                  (this.value = { from: e, to: n, precise: !0, match: t }),
                  (this.matchPos = Zn(this.text, n + +(e == n))),
                  this
                );
            }
            if (this.flat.to == this.to) return ((this.done = !0), this);
            this.flat = vr.get(
              this.text,
              this.flat.from,
              this.chunkEnd(this.flat.from + this.flat.text.length * 2),
            );
          }
        }
      }),
      typeof Symbol < `u` &&
        (gr.prototype[Symbol.iterator] = yr.prototype[Symbol.iterator] =
          function () {
            return this;
          }),
      (br = (e) => {
        let { state: t } = e,
          n = String(t.doc.lineAt(e.state.selection.main.head).number),
          { close: r, result: i } = C(e, {
            label: t.phrase(`Go to line`),
            input: { type: `text`, name: `line`, value: n },
            focus: !0,
            submitLabel: t.phrase(`go`),
          });
        return (
          i.then((n) => {
            let i =
              n && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(n.elements.line.value);
            if (!i) {
              e.dispatch({ effects: r });
              return;
            }
            let a = t.doc.lineAt(t.selection.main.head),
              [, o, s, c, l] = i,
              u = c ? +c.slice(1) : 0,
              d = s ? +s : a.number;
            if (s && l) {
              let e = d / 100;
              (o && (e = e * (o == `-` ? -1 : 1) + a.number / t.doc.lines),
                (d = Math.round(t.doc.lines * e)));
            } else s && o && (d = d * (o == `-` ? -1 : 1) + a.number);
            let f = t.doc.line(Math.max(1, Math.min(t.doc.lines, d))),
              p = A.cursor(f.from + Math.max(0, Math.min(u, f.length)));
            e.dispatch({
              effects: [r, E.scrollIntoView(p.from, { y: `center` })],
              selection: p,
            });
          }),
          !0
        );
      }),
      (xr = ({ state: e, dispatch: t }) => {
        let { selection: n } = e,
          r = A.create(
            n.ranges.map((t) => e.wordAt(t.head) || A.cursor(t.head)),
            n.mainIndex,
          );
        return !r.eq(n) && (t(e.update({ selection: r })), !0);
      }),
      (Sr = ({ state: e, dispatch: t }) => {
        let { ranges: n } = e.selection;
        if (n.some((e) => e.from === e.to))
          return xr({ state: e, dispatch: t });
        let r = e.sliceDoc(n[0].from, n[0].to);
        if (e.selection.ranges.some((t) => e.sliceDoc(t.from, t.to) != r))
          return !1;
        let i = Qn(e, r);
        return i
          ? (t(
              e.update({
                selection: e.selection.addRange(A.range(i.from, i.to), !1),
                effects: E.scrollIntoView(i.to),
              }),
            ),
            !0)
          : !1;
      }),
      (J = fe.define({
        combine(e) {
          return de(e, {
            top: !1,
            caseSensitive: !1,
            literal: !1,
            regexp: !1,
            wholeWord: !1,
            createPanel: (e) => new zr(e),
            scrollToMatch: (e) => E.scrollIntoView(e),
          });
        },
      })),
      (Cr = class {
        constructor(e) {
          ((this.search = e.search),
            (this.caseSensitive = !!e.caseSensitive),
            (this.literal = !!e.literal),
            (this.regexp = !!e.regexp),
            (this.replace = e.replace || ``),
            (this.valid = !!this.search && (!this.regexp || Xn(this.search))),
            (this.unquoted = this.unquote(this.search)),
            (this.wholeWord = !!e.wholeWord),
            (this.test = e.test));
        }
        unquote(e) {
          return this.literal
            ? e
            : e.replace(/\\([nrt\\])/g, (e, t) =>
                t == `n`
                  ? `
`
                  : t == `r`
                    ? `\r`
                    : t == `t`
                      ? `	`
                      : `\\`,
              );
        }
        eq(e) {
          return (
            this.search == e.search &&
            this.replace == e.replace &&
            this.caseSensitive == e.caseSensitive &&
            this.regexp == e.regexp &&
            this.wholeWord == e.wholeWord &&
            this.test == e.test
          );
        }
        create() {
          return this.regexp ? new Er(this) : new Tr(this);
        }
        getCursor(e, t = 0, n) {
          let r = e.doc ? e : xe.create({ doc: e });
          return (
            (n ??= r.doc.length),
            this.regexp ? G(this, r, t, n) : W(this, r, t, n)
          );
        }
      }),
      (wr = class {
        constructor(e) {
          this.spec = e;
        }
      }),
      (Tr = class extends wr {
        constructor(e) {
          super(e);
        }
        nextMatch(e, t, n) {
          let r = W(this.spec, e, n, e.doc.length).nextOverlapping();
          if (r.done) {
            let n = Math.min(e.doc.length, t + this.spec.unquoted.length);
            r = W(this.spec, e, 0, n).nextOverlapping();
          }
          return r.done || (r.value.from == t && r.value.to == n)
            ? null
            : r.value;
        }
        prevMatchInRange(e, t, n) {
          for (let r = n; ; ) {
            let n = Math.max(t, r - 1e4 - this.spec.unquoted.length),
              i = W(this.spec, e, n, r),
              a = null;
            for (; !i.nextOverlapping().done; ) a = i.value;
            if (a) return a;
            if (n == t) return null;
            r -= 1e4;
          }
        }
        prevMatch(e, t, n) {
          let r = this.prevMatchInRange(e, 0, t);
          return (
            (r ||= this.prevMatchInRange(
              e,
              Math.max(0, n - this.spec.unquoted.length),
              e.doc.length,
            )),
            r && (r.from != t || r.to != n) ? r : null
          );
        }
        getReplacement(e) {
          return this.spec.unquote(this.spec.replace);
        }
        matchAll(e, t) {
          let n = W(this.spec, e, 0, e.doc.length),
            r = [];
          for (; !n.next().done; ) {
            if (r.length >= t) return null;
            r.push(n.value);
          }
          return r;
        }
        highlight(e, t, n, r) {
          let i = W(
            this.spec,
            e,
            Math.max(0, t - this.spec.unquoted.length),
            Math.min(n + this.spec.unquoted.length, e.doc.length),
          );
          for (; !i.next().done; ) r(i.value.from, i.value.to);
        }
      }),
      (Er = class extends wr {
        nextMatch(e, t, n) {
          let r = G(this.spec, e, n, e.doc.length).next();
          return (
            r.done && (r = G(this.spec, e, 0, t).next()),
            r.done ? null : r.value
          );
        }
        prevMatchInRange(e, t, n) {
          for (let r = 1; ; r++) {
            let i = Math.max(t, n - r * 1e4),
              a = G(this.spec, e, i, n),
              o = null;
            for (; !a.next().done; ) o = a.value;
            if (o && (i == t || o.from > i + 10)) return o;
            if (i == t) return null;
          }
        }
        prevMatch(e, t, n) {
          return (
            this.prevMatchInRange(e, 0, t) ||
            this.prevMatchInRange(e, n, e.doc.length)
          );
        }
        getReplacement(e) {
          return this.spec
            .unquote(this.spec.replace)
            .replace(/\$([$&]|\d+)/g, (t, n) => {
              if (n == `&`) return e.match[0];
              if (n == `$`) return `$`;
              for (let t = n.length; t > 0; t--) {
                let r = +n.slice(0, t);
                if (r > 0 && r < e.match.length) return e.match[r] + n.slice(t);
              }
              return t;
            });
        }
        matchAll(e, t) {
          let n = G(this.spec, e, 0, e.doc.length),
            r = [];
          for (; !n.next().done; ) {
            if (r.length >= t) return null;
            r.push(n.value);
          }
          return r;
        }
        highlight(e, t, n, r) {
          let i = G(
            this.spec,
            e,
            Math.max(0, t - 250),
            Math.min(n + 250, e.doc.length),
          );
          for (; !i.next().done; ) r(i.value.from, i.value.to);
        }
      }),
      (Y = he.define()),
      (Dr = he.define()),
      (X = we.define({
        create(e) {
          return new Or(lr(e).create(), null);
        },
        update(e, t) {
          for (let n of t.effects)
            n.is(Y)
              ? (e = new Or(n.value.create(), e.panel))
              : n.is(Dr) && (e = new Or(e.query, n.value ? cr : null));
          return e;
        },
        provide: (e) => be.from(e, (e) => e.panel),
      })),
      (Or = class {
        constructor(e, t) {
          ((this.query = e), (this.panel = t));
        }
      }),
      (kr = pe.mark({ class: `cm-searchMatch` })),
      (Ar = pe.mark({ class: `cm-searchMatch cm-searchMatch-selected` })),
      (jr = te.fromClass(
        class {
          constructor(e) {
            ((this.view = e),
              (this.decorations = this.highlight(e.state.field(X))));
          }
          update(e) {
            let t = e.state.field(X);
            (t != e.startState.field(X) ||
              e.docChanged ||
              e.selectionSet ||
              e.viewportChanged) &&
              (this.decorations = this.highlight(t));
          }
          highlight({ query: e, panel: t }) {
            if (!t || !e.spec.valid) return pe.none;
            let { view: n } = this,
              r = new Se();
            for (let t = 0, i = n.visibleRanges, a = i.length; t < a; t++) {
              let { from: o, to: s } = i[t];
              for (; t < a - 1 && s > i[t + 1].from - 500; ) s = i[++t].to;
              e.highlight(n.state, o, s, (e, t) => {
                let i = n.state.selection.ranges.some(
                  (n) => n.from == e && n.to == t,
                );
                r.add(e, t, i ? Ar : kr);
              });
            }
            return r.finish();
          }
        },
        { decorations: (e) => e.decorations },
      )),
      (Z = sr((e, { query: t }) => {
        let { to: n } = e.state.selection.main,
          r = t.nextMatch(e.state, n, n);
        if (!r) return !1;
        let i = A.single(r.from, r.to),
          a = e.state.facet(J);
        return (
          e.dispatch({
            selection: i,
            effects: [fr(e, r), a.scrollToMatch(i.main, e)],
            userEvent: `select.search`,
          }),
          dr(e),
          !0
        );
      })),
      (Q = sr((e, { query: t }) => {
        let { state: n } = e,
          { from: r } = n.selection.main,
          i = t.prevMatch(n, r, r);
        if (!i) return !1;
        let a = A.single(i.from, i.to),
          o = e.state.facet(J);
        return (
          e.dispatch({
            selection: a,
            effects: [fr(e, i), o.scrollToMatch(a.main, e)],
            userEvent: `select.search`,
          }),
          dr(e),
          !0
        );
      })),
      (Mr = sr((e, { query: t }) => {
        let n = t.matchAll(e.state, 1e3);
        return !n || !n.length
          ? !1
          : (e.dispatch({
              selection: A.create(n.map((e) => A.range(e.from, e.to))),
              userEvent: `select.search.matches`,
            }),
            !0);
      })),
      (Nr = ({ state: e, dispatch: t }) => {
        let n = e.selection;
        if (n.ranges.length > 1 || n.main.empty) return !1;
        let { from: r, to: i } = n.main,
          a = [],
          o = 0;
        for (let t = new q(e.doc, e.sliceDoc(r, i)); !t.next().done; ) {
          if (a.length > 1e3) return !1;
          (t.value.from == r && (o = a.length),
            a.push(A.range(t.value.from, t.value.to)));
        }
        return (
          t(
            e.update({
              selection: A.create(a, o),
              userEvent: `select.search.matches`,
            }),
          ),
          !0
        );
      }),
      (Pr = sr((e, { query: t }) => {
        let { state: n } = e,
          { from: r, to: i } = n.selection.main;
        if (n.readOnly) return !1;
        let a = t.nextMatch(n, r, r);
        if (!a) return !1;
        let o = a,
          s = [],
          c,
          l,
          u = [];
        o.precise
          ? o.from == r &&
            o.to == i &&
            ((l = n.toText(t.getReplacement(o))),
            s.push({ from: o.from, to: o.to, insert: l }),
            (o = t.nextMatch(n, o.from, o.to)),
            u.push(
              E.announce.of(
                n.phrase(`replaced match on line $`, n.doc.lineAt(r).number) +
                  `.`,
              ),
            ))
          : (o = t.nextMatch(n, o.from, o.to));
        let d = e.state.changes(s);
        return (
          o &&
            ((c = A.single(o.from, o.to).map(d)),
            u.push(fr(e, o)),
            u.push(n.facet(J).scrollToMatch(c.main, e))),
          e.dispatch({
            changes: d,
            selection: c,
            effects: u,
            userEvent: `input.replace`,
          }),
          !0
        );
      })),
      (Fr = sr((e, { query: t }) => {
        if (e.state.readOnly) return !1;
        let n = [];
        for (let r of t.matchAll(e.state, 1e9)) {
          let { from: e, to: i, precise: a } = r;
          a && n.push({ from: e, to: i, insert: t.getReplacement(r) });
        }
        if (!n.length) return !1;
        let r = e.state.phrase(`replaced $ matches`, n.length) + `.`;
        return (
          e.dispatch({
            changes: n,
            effects: E.announce.of(r),
            userEvent: `input.replace.all`,
          }),
          !0
        );
      })),
      (Ir = (e) => {
        let t = e.state.field(X, !1);
        if (t && t.panel) {
          let n = ur(e);
          if (n && n != e.root.activeElement) {
            let r = lr(e.state, t.query.spec);
            (r.valid && e.dispatch({ effects: Y.of(r) }),
              n.focus(),
              n.select());
          }
        } else
          e.dispatch({
            effects: [
              Dr.of(!0),
              t ? Y.of(lr(e.state, t.query.spec)) : he.appendConfig.of(Ur),
            ],
          });
        return !0;
      }),
      (Lr = (e) => {
        let t = e.state.field(X, !1);
        if (!t || !t.panel) return !1;
        let n = w(e, cr);
        return (
          n && n.dom.contains(e.root.activeElement) && e.focus(),
          e.dispatch({ effects: Dr.of(!1) }),
          !0
        );
      }),
      (Rr = [
        { key: `Mod-f`, run: Ir, scope: `editor search-panel` },
        {
          key: `F3`,
          run: Z,
          shift: Q,
          scope: `editor search-panel`,
          preventDefault: !0,
        },
        {
          key: `Mod-g`,
          run: Z,
          shift: Q,
          scope: `editor search-panel`,
          preventDefault: !0,
        },
        { key: `Escape`, run: Lr, scope: `editor search-panel` },
        { key: `Mod-Shift-l`, run: Nr },
        { key: `Mod-Alt-g`, run: br },
        { key: `Mod-d`, run: Sr, preventDefault: !0 },
      ]),
      (zr = class {
        constructor(e) {
          this.view = e;
          let t = (this.query = e.state.field(X).query.spec);
          ((this.commit = this.commit.bind(this)),
            (this.searchField = D(`input`, {
              value: t.search,
              placeholder: K(e, `Find`),
              "aria-label": K(e, `Find`),
              class: `cm-textfield`,
              name: `search`,
              form: ``,
              "main-field": `true`,
              onchange: this.commit,
              onkeyup: this.commit,
            })),
            (this.replaceField = D(`input`, {
              value: t.replace,
              placeholder: K(e, `Replace`),
              "aria-label": K(e, `Replace`),
              class: `cm-textfield`,
              name: `replace`,
              form: ``,
              onchange: this.commit,
              onkeyup: this.commit,
            })),
            (this.caseField = D(`input`, {
              type: `checkbox`,
              name: `case`,
              form: ``,
              checked: t.caseSensitive,
              onchange: this.commit,
            })),
            (this.reField = D(`input`, {
              type: `checkbox`,
              name: `re`,
              form: ``,
              checked: t.regexp,
              onchange: this.commit,
            })),
            (this.wordField = D(`input`, {
              type: `checkbox`,
              name: `word`,
              form: ``,
              checked: t.wholeWord,
              onchange: this.commit,
            })));
          function n(e, t, n) {
            return D(
              `button`,
              { class: `cm-button`, name: e, onclick: t, type: `button` },
              n,
            );
          }
          this.dom = D(
            `div`,
            { onkeydown: (e) => this.keydown(e), class: `cm-search` },
            [
              this.searchField,
              n(`next`, () => Z(e), [K(e, `next`)]),
              n(`prev`, () => Q(e), [K(e, `previous`)]),
              n(`select`, () => Mr(e), [K(e, `all`)]),
              D(`label`, null, [this.caseField, K(e, `match case`)]),
              D(`label`, null, [this.reField, K(e, `regexp`)]),
              D(`label`, null, [this.wordField, K(e, `by word`)]),
              ...(e.state.readOnly
                ? []
                : [
                    D(`br`),
                    this.replaceField,
                    n(`replace`, () => Pr(e), [K(e, `replace`)]),
                    n(`replaceAll`, () => Fr(e), [K(e, `replace all`)]),
                  ]),
              D(
                `button`,
                {
                  name: `close`,
                  onclick: () => Lr(e),
                  "aria-label": K(e, `close`),
                  type: `button`,
                },
                [`×`],
              ),
            ],
          );
        }
        commit() {
          let e = new Cr({
            search: this.searchField.value,
            caseSensitive: this.caseField.checked,
            regexp: this.reField.checked,
            wholeWord: this.wordField.checked,
            replace: this.replaceField.value,
          });
          e.eq(this.query) ||
            ((this.query = e), this.view.dispatch({ effects: Y.of(e) }));
        }
        keydown(e) {
          S(this.view, e, `search-panel`)
            ? e.preventDefault()
            : e.keyCode == 13 && e.target == this.searchField
              ? (e.preventDefault(), (e.shiftKey ? Q : Z)(this.view))
              : e.keyCode == 13 &&
                e.target == this.replaceField &&
                (e.preventDefault(), Pr(this.view));
        }
        update(e) {
          for (let t of e.transactions)
            for (let e of t.effects)
              e.is(Y) && !e.value.eq(this.query) && this.setQuery(e.value);
        }
        setQuery(e) {
          ((this.query = e),
            (this.searchField.value = e.search),
            (this.replaceField.value = e.replace),
            (this.caseField.checked = e.caseSensitive),
            (this.reField.checked = e.regexp),
            (this.wordField.checked = e.wholeWord));
        }
        mount() {
          this.searchField.select();
        }
        get pos() {
          return 80;
        }
        get top() {
          return this.view.state.facet(J).top;
        }
      }),
      (Br = 30),
      (Vr = /[\s\.,:;?!]/),
      (Hr = E.baseTheme({
        ".cm-panel.cm-search": {
          padding: `2px 6px 4px`,
          position: `relative`,
          "& [name=close]": {
            position: `absolute`,
            top: `0`,
            right: `4px`,
            backgroundColor: `inherit`,
            border: `none`,
            font: `inherit`,
            padding: 0,
            margin: 0,
          },
          "& input, & button, & label": { margin: `.2em .6em .2em 0` },
          "& input[type=checkbox]": { marginRight: `.2em` },
          "& label": { fontSize: `80%`, whiteSpace: `pre` },
        },
        "&light .cm-searchMatch": { backgroundColor: `#ffff0054` },
        "&dark .cm-searchMatch": { backgroundColor: `#00ffff8a` },
        "&light .cm-searchMatch-selected": { backgroundColor: `#ff6a0054` },
        "&dark .cm-searchMatch-selected": { backgroundColor: `#ff00ff8a` },
      })),
      (Ur = [X, ve.low(jr), Hr]));
  }))();
}
var Gr, Kr;
function qr() {
  return (qr = e(() => {
    ((Gr = `_root_1kvaf_1`), (Kr = { root: Gr }));
  }))();
}
function Jr(e) {
  return e == null
    ? []
    : [$n({ top: !0, createPanel: (t) => new ii(t, e) }), ri, ie.of(Rr)];
}
function Yr(e) {
  let t = (0, $r.c)(35),
    {
      active: r,
      isCapped: a,
      matches: c,
      messages: u,
      query: d,
      onClose: p,
      onNext: m,
      onPrevious: h,
      onQueryChange: g,
    } = e,
    ee = (0, ei.useId)(),
    _ = d.length > 0,
    v;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = n(Kr.root, `max-w-full`)), (t[0] = v))
    : (v = t[0]);
  let y;
  t[1] !== m || t[2] !== h
    ? ((y = (e) => (e ? h() : m())), (t[1] = m), (t[2] = h), (t[3] = y))
    : (y = t[3]);
  let b;
  t[4] !== ee ||
  t[5] !== u.find ||
  t[6] !== u.placeholder ||
  t[7] !== p ||
  t[8] !== g ||
  t[9] !== d ||
  t[10] !== y
    ? ((b = (0, $.jsx)(o, {
        id: ee,
        label: u.find,
        placeholder: u.placeholder,
        value: d,
        onChange: g,
        onEnter: y,
        onEscape: p,
        onFocus: Xr,
      })),
      (t[4] = ee),
      (t[5] = u.find),
      (t[6] = u.placeholder),
      (t[7] = p),
      (t[8] = g),
      (t[9] = d),
      (t[10] = y),
      (t[11] = b))
    : (b = t[11]);
  let x;
  t[12] !== _ ||
  t[13] !== c ||
  t[14] !== u.next ||
  t[15] !== u.previous ||
  t[16] !== m ||
  t[17] !== h
    ? ((x = (0, $.jsx)(l, {
        isVisible: _,
        matches: c,
        nextLabel: u.next,
        previousLabel: u.previous,
        onNext: m,
        onPrevious: h,
      })),
      (t[12] = _),
      (t[13] = c),
      (t[14] = u.next),
      (t[15] = u.previous),
      (t[16] = m),
      (t[17] = h),
      (t[18] = x))
    : (x = t[18]);
  let S;
  t[19] !== r || t[20] !== a || t[21] !== c || t[22] !== u
    ? ((S = c === 0 ? u.noResults : u.results(r, c, a)),
      (t[19] = r),
      (t[20] = a),
      (t[21] = c),
      (t[22] = u),
      (t[23] = S))
    : (S = t[23]);
  let C;
  t[24] !== _ || t[25] !== S
    ? ((C = (0, $.jsx)(i, { isVisible: _, label: S })),
      (t[24] = _),
      (t[25] = S),
      (t[26] = C))
    : (C = t[26]);
  let w;
  t[27] !== u.close || t[28] !== p
    ? ((w = (0, $.jsx)(s, { label: u.close, onClose: p })),
      (t[27] = u.close),
      (t[28] = p),
      (t[29] = w))
    : (w = t[29]);
  let T;
  return (
    t[30] !== b || t[31] !== x || t[32] !== C || t[33] !== w
      ? ((T = (0, $.jsx)(`div`, {
          ref: Zr,
          className: v,
          children: (0, $.jsxs)(f, {
            className: `max-w-full`,
            children: [b, x, C, w],
          }),
        })),
        (t[30] = b),
        (t[31] = x),
        (t[32] = C),
        (t[33] = w),
        (t[34] = T))
      : (T = t[34]),
    T
  );
}
function Xr(e) {
  return e.currentTarget.select();
}
function Zr(e) {
  return e?.querySelector(`input`)?.setAttribute(`main-field`, `true`);
}
function Qr(e, t) {
  if (!t.valid) return { active: 0, isCapped: !1, matches: 0 };
  let n = e.state.selection.main,
    r = 0,
    i = 0,
    a = !1,
    o = t.getCursor(e.state);
  for (let e = o.next(); !e.done; e = o.next()) {
    if (i === ni) {
      a = !0;
      break;
    }
    i += 1;
    let t = e.value;
    t.from === n.from && t.to === n.to && (r = i);
  }
  return { active: r === 0 && i > 0 ? 1 : r, isCapped: a, matches: i };
}
var $r, ei, ti, $, ni, ri, ii;
function ai() {
  return (ai = e(() => {
    (($r = p()),
      Wr(),
      y(),
      a(),
      (ei = u()),
      (ti = c()),
      t(),
      r(),
      qr(),
      ($ = d()),
      (ni = 999),
      (ri = E.theme({
        ".cm-panels.cm-panels-top:has(.cm-text-file-search-panel)": {
          position: `absolute`,
          inset: `0 0 auto`,
          zIndex: `10`,
          boxSizing: `border-box`,
          display: `flex`,
          justifyContent: `flex-end`,
          padding: `12px`,
          pointerEvents: `none`,
          background: `transparent`,
          border: `none`,
        },
        ".cm-text-file-search-panel": {
          maxWidth: `100%`,
          pointerEvents: `auto`,
          background: `transparent`,
        },
        ".cm-searchMatch": {
          backgroundColor: `var(--color-background-info-soft)`,
        },
        ".cm-searchMatch.cm-searchMatch-selected": {
          backgroundColor: `var(--color-background-info-surface)`,
        },
      })),
      (ii = class {
        view;
        messages;
        dom;
        top = !0;
        root;
        query;
        constructor(e, t) {
          ((this.view = e),
            (this.messages = t),
            (this.dom = e.dom.ownerDocument.createElement(`div`)),
            (this.dom.className = `cm-text-file-search-panel`),
            (this.query = or(e.state)),
            (this.root = (0, ti.createRoot)(this.dom)),
            this.draw());
        }
        update(e) {
          let t = or(e.state);
          (e.docChanged || e.selectionSet || !t.eq(this.query)) &&
            ((this.query = t), this.draw());
        }
        destroy() {
          queueMicrotask(() => this.root.unmount());
        }
        draw() {
          let {
            active: e,
            isCapped: t,
            matches: n,
          } = Qr(this.view, this.query);
          this.root.render(
            (0, $.jsx)(Yr, {
              active: e,
              isCapped: t,
              matches: n,
              messages: this.messages,
              query: this.query.search,
              onClose: () => Lr(this.view),
              onNext: () => Z(this.view),
              onPrevious: () => Q(this.view),
              onQueryChange: (e) => {
                let t = new Cr({
                  search: e,
                  caseSensitive: this.query.caseSensitive,
                  literal: this.query.literal,
                  regexp: this.query.regexp,
                  replace: this.query.replace,
                  wholeWord: this.query.wholeWord,
                  test: this.query.test,
                });
                this.view.dispatch({ effects: Y.of(t) });
              },
            }),
          );
        }
      }));
  }))();
}
export {
  Tt as _,
  qn as a,
  Wn as c,
  kt as d,
  Gn as f,
  St as g,
  Et as h,
  Wr as i,
  Fe as l,
  B as m,
  ai as n,
  Jn as o,
  Kn as p,
  Lr as r,
  Yn as s,
  Jr as t,
  xt as u,
};
//# sourceMappingURL=text-file-editor-search-panel-a96657bdcd4d.js.map
