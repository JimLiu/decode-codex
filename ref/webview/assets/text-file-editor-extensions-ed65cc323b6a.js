const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./katex-fb2359bfd034.js",
      "./katex-b62b0c0d6a07.js",
      "./rolldown-runtime-2d059c5e81f4.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Aen as n,
  Een as r,
  Kmt as i,
  Nen as a,
  Qun as o,
  UU as s,
  VU as c,
  eht as l,
  iQ as u,
  jen as d,
  kqt as f,
  nht as p,
  tQ as m,
  tht as h,
} from "./app-shared-122c56612a72.js";
import {
  _ as g,
  d as _,
  g as ee,
  i as te,
  l as v,
  m as y,
  o as b,
  p as ne,
  r as re,
  t as ie,
  u as ae,
} from "./dist-c49309ceeb35.js";
import {
  A as x,
  B as oe,
  E as se,
  F as ce,
  N as S,
  P as le,
  S as ue,
  T as de,
  V as fe,
  W as pe,
  a as me,
  f as he,
  gt as C,
  i as ge,
  j as w,
  k as _e,
  lt as ve,
  nt as T,
  o as ye,
  ot as be,
  p as xe,
  rt as Se,
  s as Ce,
  t as we,
  ut as E,
  v as Te,
  w as Ee,
  y as De,
  yt as D,
  z as Oe,
} from "./dist-83074df72a1b.js";
import { a as ke, t as Ae } from "./dist-33bbf047d197.js";
import { n as je, o as Me, r as Ne } from "./dist-7245609933d2.js";
import {
  JOn as Pe,
  Qbt as Fe,
  XOn as Ie,
  Zbt as Le,
  Zvn as Re,
  eyn as ze,
  tyn as Be,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as Ve,
  c as He,
  d as Ue,
  l as We,
  n as Ge,
  o as Ke,
  p as qe,
  s as Je,
  t as Ye,
} from "./text-file-editor-search-panel-a96657bdcd4d.js";
function Xe(e, t, n) {
  if (
    n.pos == n.text.length ||
    (e != t.block && n.indent >= t.stack[n.depth + 1].value + n.baseIndent)
  )
    return !0;
  if (n.indent >= n.baseIndent + 4) return !1;
  let r = (e.type == P.OrderedList ? rt : nt)(n, t, !1);
  return (
    r > 0 &&
    (e.type != P.BulletList || et(n, t, !1) < 0) &&
    n.text.charCodeAt(n.pos + r - 1) == e.value
  );
}
function O(e) {
  return e == 32 || e == 9 || e == 10 || e == 13;
}
function k(e, t = 0) {
  for (; t < e.length && O(e.charCodeAt(t)); ) t++;
  return t;
}
function Ze(e, t, n) {
  for (; t > n && O(e.charCodeAt(t - 1)); ) t--;
  return t;
}
function Qe(e) {
  if (e.next != 96 && e.next != 126) return -1;
  let t = e.pos + 1;
  for (; t < e.text.length && e.text.charCodeAt(t) == e.next; ) t++;
  if (t < e.pos + 3) return -1;
  if (e.next == 96) {
    for (let n = t; n < e.text.length; n++)
      if (e.text.charCodeAt(n) == 96) return -1;
  }
  return t;
}
function $e(e) {
  return e.next == 62 ? (e.text.charCodeAt(e.pos + 1) == 32 ? 2 : 1) : -1;
}
function et(e, t, n) {
  if (e.next != 42 && e.next != 45 && e.next != 95) return -1;
  let r = 1;
  for (let t = e.pos + 1; t < e.text.length; t++) {
    let n = e.text.charCodeAt(t);
    if (n == e.next) r++;
    else if (!O(n)) return -1;
  }
  return (n &&
    e.next == 45 &&
    at(e) > -1 &&
    e.depth == t.stack.length &&
    t.parser.leafBlockParsers.indexOf(Nt.SetextHeading) > -1) ||
    r < 3
    ? -1
    : 1;
}
function tt(e, t) {
  for (let n = e.stack.length - 1; n >= 0; n--)
    if (e.stack[n].type == t) return !0;
  return !1;
}
function nt(e, t, n) {
  return (e.next == 45 || e.next == 43 || e.next == 42) &&
    (e.pos == e.text.length - 1 || O(e.text.charCodeAt(e.pos + 1))) &&
    (!n || tt(t, P.BulletList) || e.skipSpace(e.pos + 2) < e.text.length)
    ? 1
    : -1;
}
function rt(e, t, n) {
  let r = e.pos,
    i = e.next;
  for (; i >= 48 && i <= 57; ) {
    if ((r++, r == e.text.length)) return -1;
    i = e.text.charCodeAt(r);
  }
  return r == e.pos ||
    r > e.pos + 9 ||
    (i != 46 && i != 41) ||
    (r < e.text.length - 1 && !O(e.text.charCodeAt(r + 1))) ||
    (n &&
      !tt(t, P.OrderedList) &&
      (e.skipSpace(r + 1) == e.text.length || r > e.pos + 1 || e.next != 49))
    ? -1
    : r + 1 - e.pos;
}
function it(e) {
  if (e.next != 35) return -1;
  let t = e.pos + 1;
  for (; t < e.text.length && e.text.charCodeAt(t) == 35; ) t++;
  if (t < e.text.length && e.text.charCodeAt(t) != 32) return -1;
  let n = t - e.pos;
  return n > 6 ? -1 : n;
}
function at(e) {
  if ((e.next != 45 && e.next != 61) || e.indent >= e.baseIndent + 4) return -1;
  let t = e.pos + 1;
  for (; t < e.text.length && e.text.charCodeAt(t) == e.next; ) t++;
  let n = t;
  for (; t < e.text.length && O(e.text.charCodeAt(t)); ) t++;
  return t == e.text.length ? n : -1;
}
function ot(e, t, n) {
  if (e.next != 60) return -1;
  let r = e.text.slice(e.pos);
  for (let e = 0, t = I.length - +!!n; e < t; e++)
    if (I[e][0].test(r)) return e;
  return -1;
}
function st(e, t) {
  let n = e.countIndent(t, e.pos, e.indent),
    r = e.skipSpace(t),
    i = e.countIndent(r, t, n);
  return i >= n + 5 || r == e.text.length ? n + 1 : i;
}
function A(e, t, n) {
  let r = e.length - 1;
  r >= 0 && e[r].to == t && e[r].type == P.CodeText
    ? (e[r].to = n)
    : e.push(M(P.CodeText, t, n));
}
function ct(e, t) {
  for (; t < e.length; t++) {
    let n = e.charCodeAt(t);
    if (n == 10) break;
    if (!O(n)) return -1;
  }
  return t;
}
function lt(e, t, n, r, i) {
  let a = e[t].to,
    o = [],
    s = [],
    c = n.from + r;
  function l(n, i) {
    for (; i ? n >= a : n > a; ) {
      let i = e[t + 1].from - a;
      ((r += i), (n += i), t++, (a = e[t].to));
    }
  }
  for (let u = n.firstChild; u; u = u.nextSibling) {
    l(u.from + r, !0);
    let n = u.from + r,
      d,
      f = i.get(u.tree);
    (f
      ? (d = f)
      : u.to + r > a
        ? ((d = lt(e, t, u, r, i)), l(u.to + r, !1))
        : (d = u.toTree()),
      o.push(d),
      s.push(n - c));
  }
  return (
    l(n.to + r, !1),
    new y(n.type, o, s, n.to + r - c, n.tree ? n.tree.propValues : void 0)
  );
}
function j(e) {
  return e != null && e.length > 0;
}
function ut(e) {
  if (!Array.isArray(e)) return e;
  if (e.length == 0) return null;
  let t = ut(e[0]);
  if (e.length == 1) return t;
  let n = ut(e.slice(1));
  if (!n || !t) return t || n;
  let r = (e, t) => (e || R).concat(t || R),
    i = t.wrap,
    a = n.wrap;
  return {
    props: r(t.props, n.props),
    defineNodes: r(t.defineNodes, n.defineNodes),
    parseBlock: r(t.parseBlock, n.parseBlock),
    parseInline: r(t.parseInline, n.parseInline),
    remove: r(t.remove, n.remove),
    wrap: i ? (a ? (e, t, n, r) => i(a(e, t, n, r), t, n, r) : i) : a,
  };
}
function dt(e, t) {
  let n = e.indexOf(t);
  if (n < 0)
    throw RangeError(`Position specified relative to unknown parser ${t}`);
  return n;
}
function M(e, t, n, r) {
  return new z(e, t, n, r);
}
function ft(e, t, n, r, i) {
  let { text: a } = e,
    o = e.char(i),
    s = i;
  if (
    (t.unshift(M(P.LinkMark, r, r + (n == P.Image ? 2 : 1))),
    t.push(M(P.LinkMark, i - 1, i)),
    o == 40)
  ) {
    let n = e.skipSpace(i + 1),
      r = pt(a, n - e.offset, e.offset),
      o;
    (r &&
      ((n = e.skipSpace(r.to)),
      n != r.to &&
        ((o = mt(a, n - e.offset, e.offset)), o && (n = e.skipSpace(o.to)))),
      e.char(n) == 41 &&
        (t.push(M(P.LinkMark, i, i + 1)),
        (s = n + 1),
        r && t.push(r),
        o && t.push(o),
        t.push(M(P.LinkMark, n, s))));
  } else if (o == 91) {
    let n = ht(a, i - e.offset, e.offset, !1);
    n && (t.push(n), (s = n.to));
  }
  return M(n, r, s, t);
}
function pt(e, t, n) {
  if (e.charCodeAt(t) == 60) {
    for (let r = t + 1; r < e.length; r++) {
      let i = e.charCodeAt(r);
      if (i == 62) return M(P.URL, t + n, r + 1 + n);
      if (i == 60 || i == 10) return !1;
    }
    return null;
  }
  {
    let r = 0,
      i = t;
    for (let t = !1; i < e.length; i++) {
      let n = e.charCodeAt(i);
      if (O(n)) break;
      if (t) t = !1;
      else if (n == 40) r++;
      else if (n == 41) {
        if (!r) break;
        r--;
      } else n == 92 && (t = !0);
    }
    return i > t ? M(P.URL, t + n, i + n) : i == e.length && null;
  }
}
function mt(e, t, n) {
  let r = e.charCodeAt(t);
  if (r != 39 && r != 34 && r != 40) return !1;
  let i = r == 40 ? 41 : r;
  for (let r = t + 1, a = !1; r < e.length; r++) {
    let o = e.charCodeAt(r);
    if (a) a = !1;
    else if (o == i) return M(P.LinkTitle, t + n, r + 1 + n);
    else o == 92 && (a = !0);
  }
  return null;
}
function ht(e, t, n, r) {
  for (let i = !1, a = t + 1, o = Math.min(e.length, a + 999); a < o; a++) {
    let o = e.charCodeAt(a);
    if (i) i = !1;
    else if (o == 93) return !r && M(P.LinkLabel, t + n, a + 1 + n);
    else {
      if ((r && !O(o) && (r = !1), o == 91)) return !1;
      o == 92 && (i = !0);
    }
  }
  return null;
}
function gt(e, t) {
  if (!t.length) return e;
  if (!e.length) return t;
  let n = e.slice(),
    r = 0;
  for (let e of t) {
    for (; r < n.length && n[r].to < e.to; ) r++;
    if (r < n.length && n[r].from < e.from) {
      let t = n[r];
      t instanceof z &&
        (n[r] = new z(t.type, t.from, t.to, gt(t.children, [e])));
    } else n.splice(r++, 0, e);
  }
  return n;
}
function _t(e, t) {
  let n = e;
  for (let r = 1; r < t.length; r++) {
    let i = t[r - 1].to,
      a = t[r].from;
    i < e && (n -= a - i);
  }
  return n;
}
function vt(e, t, n) {
  let r = [];
  for (let i = e.firstChild, a = t; ; i = i.nextSibling) {
    let e = i ? i.from : n;
    if ((e > a && r.push({ from: a, to: e }), !i)) break;
    a = i.to;
  }
  return r;
}
function yt(e) {
  let { codeParser: t, htmlParser: n } = e;
  return {
    wrap: g((e, r) => {
      let i = e.type.id;
      if (t && (i == P.CodeBlock || i == P.FencedCode)) {
        let n = ``;
        if (i == P.FencedCode) {
          let t = e.node.getChild(P.CodeInfo);
          t && (n = r.read(t.from, t.to));
        }
        let a = t(n);
        if (a)
          return {
            parser: a,
            overlay: (e) => e.type.id == P.CodeText,
            bracketed: i == P.FencedCode,
          };
      } else if (
        n &&
        (i == P.HTMLBlock || i == P.HTMLTag || i == P.CommentBlock)
      )
        return { parser: n, overlay: vt(e.node, e.from, e.to) };
      return null;
    }),
  };
}
function N(e, t, n = 0, r, i = 0) {
  let a = 0,
    o = !0,
    s = -1,
    c = -1,
    l = !1,
    u = () => {
      r.push(
        e.elt(
          `TableCell`,
          i + s,
          i + c,
          e.parser.parseInline(t.slice(s, c), i + s),
        ),
      );
    };
  for (let d = n; d < t.length; d++) {
    let n = t.charCodeAt(d);
    (n == 124 && !l
      ? ((!o || s > -1) && a++,
        (o = !1),
        r && (s > -1 && u(), r.push(e.elt(`TableDelimiter`, d + i, d + i + 1))),
        (s = c = -1))
      : (l || (n != 32 && n != 9)) && (s < 0 && (s = d), (c = d + 1)),
      (l = !l && n == 92));
  }
  return (s > -1 && (a++, r && u()), a);
}
function bt(e, t) {
  for (let n = t; n < e.length; n++) {
    let t = e.charCodeAt(n);
    if (t == 124) return !0;
    t == 92 && n++;
  }
  return !1;
}
function xt(e, t, n, r) {
  let i = 0;
  for (let a = t; a < n; a++) e[a] == r && i++;
  return i;
}
function St(e, t) {
  nn.lastIndex = t;
  let n = nn.exec(e);
  if (!n || rn.exec(n[0])[0].indexOf(`_`) > -1) return -1;
  let r = t + n[0].length;
  for (;;) {
    let n = e[r - 1],
      i;
    if (
      /[?!.,:*_~]/.test(n) ||
      (n == `)` && xt(e, t, r, `)`) > xt(e, t, r, `(`))
    )
      r--;
    else if (n == `;` && (i = /&(?:#\d+|#x[a-f\d]+|\w+);$/.exec(e.slice(t, r))))
      r = t + i.index;
    else break;
  }
  return r;
}
function Ct(e, t) {
  an.lastIndex = t;
  let n = an.exec(e);
  if (!n) return -1;
  let r = n[0][n[0].length - 1];
  return r == `_` || r == `-` ? -1 : t + n[0].length - +(r == `.`);
}
function wt(e, t, n) {
  return (r, i, a) => {
    if (i != e || r.char(a + 1) == e) return -1;
    let o = [r.elt(n, a, a + 1)];
    for (let i = a + 1; i < r.end; i++) {
      let s = r.char(i);
      if (s == e)
        return r.addElement(r.elt(t, a, i + 1, o.concat(r.elt(n, i, i + 1))));
      if ((s == 92 && o.push(r.elt(`Escape`, i, i++ + 2)), O(s))) break;
    }
    return -1;
  };
}
var Tt,
  P,
  Et,
  Dt,
  Ot,
  F,
  kt,
  At,
  I,
  L,
  jt,
  Mt,
  Nt,
  Pt,
  Ft,
  It,
  Lt,
  Rt,
  R,
  zt,
  z,
  Bt,
  Vt,
  Ht,
  B,
  V,
  H,
  Ut,
  U,
  W,
  G,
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
  dn;
function fn() {
  return (fn = e(() => {
    (ee(),
      re(),
      (Tt = class e {
        static create(t, n, r, i, a) {
          let o = (i + (i << 8) + t + (n << 4)) | 0;
          return new e(t, n, r, o, a, [], []);
        }
        constructor(e, t, n, r, i, a, o) {
          ((this.type = e),
            (this.value = t),
            (this.from = n),
            (this.hash = r),
            (this.end = i),
            (this.children = a),
            (this.positions = o),
            (this.hashProp = [[v.contextHash, r]]));
        }
        addChild(e, t) {
          (e.prop(v.contextHash) != this.hash &&
            (e = new y(
              e.type,
              e.children,
              e.positions,
              e.length,
              this.hashProp,
            )),
            this.children.push(e),
            this.positions.push(t));
        }
        toTree(e, t = this.end) {
          let n = this.children.length - 1;
          return (
            n >= 0 &&
              (t = Math.max(
                t,
                this.positions[n] + this.children[n].length + this.from,
              )),
            new y(
              e.types[this.type],
              this.children,
              this.positions,
              t - this.from,
            ).balance({
              makeTree: (e, t, n) => new y(_.none, e, t, n, this.hashProp),
            })
          );
        }
      }),
      (function (e) {
        ((e[(e.Document = 1)] = `Document`),
          (e[(e.CodeBlock = 2)] = `CodeBlock`),
          (e[(e.FencedCode = 3)] = `FencedCode`),
          (e[(e.Blockquote = 4)] = `Blockquote`),
          (e[(e.HorizontalRule = 5)] = `HorizontalRule`),
          (e[(e.BulletList = 6)] = `BulletList`),
          (e[(e.OrderedList = 7)] = `OrderedList`),
          (e[(e.ListItem = 8)] = `ListItem`),
          (e[(e.ATXHeading1 = 9)] = `ATXHeading1`),
          (e[(e.ATXHeading2 = 10)] = `ATXHeading2`),
          (e[(e.ATXHeading3 = 11)] = `ATXHeading3`),
          (e[(e.ATXHeading4 = 12)] = `ATXHeading4`),
          (e[(e.ATXHeading5 = 13)] = `ATXHeading5`),
          (e[(e.ATXHeading6 = 14)] = `ATXHeading6`),
          (e[(e.SetextHeading1 = 15)] = `SetextHeading1`),
          (e[(e.SetextHeading2 = 16)] = `SetextHeading2`),
          (e[(e.HTMLBlock = 17)] = `HTMLBlock`),
          (e[(e.LinkReference = 18)] = `LinkReference`),
          (e[(e.Paragraph = 19)] = `Paragraph`),
          (e[(e.CommentBlock = 20)] = `CommentBlock`),
          (e[(e.ProcessingInstructionBlock = 21)] =
            `ProcessingInstructionBlock`),
          (e[(e.Escape = 22)] = `Escape`),
          (e[(e.Entity = 23)] = `Entity`),
          (e[(e.HardBreak = 24)] = `HardBreak`),
          (e[(e.Emphasis = 25)] = `Emphasis`),
          (e[(e.StrongEmphasis = 26)] = `StrongEmphasis`),
          (e[(e.Link = 27)] = `Link`),
          (e[(e.Image = 28)] = `Image`),
          (e[(e.InlineCode = 29)] = `InlineCode`),
          (e[(e.HTMLTag = 30)] = `HTMLTag`),
          (e[(e.Comment = 31)] = `Comment`),
          (e[(e.ProcessingInstruction = 32)] = `ProcessingInstruction`),
          (e[(e.Autolink = 33)] = `Autolink`),
          (e[(e.HeaderMark = 34)] = `HeaderMark`),
          (e[(e.QuoteMark = 35)] = `QuoteMark`),
          (e[(e.ListMark = 36)] = `ListMark`),
          (e[(e.LinkMark = 37)] = `LinkMark`),
          (e[(e.EmphasisMark = 38)] = `EmphasisMark`),
          (e[(e.CodeMark = 39)] = `CodeMark`),
          (e[(e.CodeText = 40)] = `CodeText`),
          (e[(e.CodeInfo = 41)] = `CodeInfo`),
          (e[(e.LinkTitle = 42)] = `LinkTitle`),
          (e[(e.LinkLabel = 43)] = `LinkLabel`),
          (e[(e.URL = 44)] = `URL`));
      })((P ||= {})),
      (Et = class {
        constructor(e, t) {
          ((this.start = e),
            (this.content = t),
            (this.marks = []),
            (this.parsers = []));
        }
      }),
      (Dt = class {
        constructor() {
          ((this.text = ``),
            (this.baseIndent = 0),
            (this.basePos = 0),
            (this.depth = 0),
            (this.markers = []),
            (this.pos = 0),
            (this.indent = 0),
            (this.next = -1));
        }
        forward() {
          this.basePos > this.pos && this.forwardInner();
        }
        forwardInner() {
          let e = this.skipSpace(this.basePos);
          ((this.indent = this.countIndent(e, this.pos, this.indent)),
            (this.pos = e),
            (this.next = e == this.text.length ? -1 : this.text.charCodeAt(e)));
        }
        skipSpace(e) {
          return k(this.text, e);
        }
        reset(e) {
          for (
            this.text = e,
              this.baseIndent = this.basePos = this.pos = this.indent = 0,
              this.forwardInner(),
              this.depth = 1;
            this.markers.length;

          )
            this.markers.pop();
        }
        moveBase(e) {
          ((this.basePos = e),
            (this.baseIndent = this.countIndent(e, this.pos, this.indent)));
        }
        moveBaseColumn(e) {
          ((this.baseIndent = e), (this.basePos = this.findColumn(e)));
        }
        addMarker(e) {
          this.markers.push(e);
        }
        countIndent(e, t = 0, n = 0) {
          for (let r = t; r < e; r++)
            n += this.text.charCodeAt(r) == 9 ? 4 - (n % 4) : 1;
          return n;
        }
        findColumn(e) {
          let t = 0;
          for (let n = 0; t < this.text.length && n < e; t++)
            n += this.text.charCodeAt(t) == 9 ? 4 - (n % 4) : 1;
          return t;
        }
        scrub() {
          if (!this.baseIndent) return this.text;
          let e = ``;
          for (let t = 0; t < this.basePos; t++) e += ` `;
          return e + this.text.slice(this.basePos);
        }
      }),
      (Ot = {
        [P.Blockquote](e, t, n) {
          return (
            n.next == 62 &&
            (n.markers.push(
              M(P.QuoteMark, t.lineStart + n.pos, t.lineStart + n.pos + 1),
            ),
            n.moveBase(n.pos + (O(n.text.charCodeAt(n.pos + 1)) ? 2 : 1)),
            (e.end = t.lineStart + n.text.length),
            !0)
          );
        },
        [P.ListItem](e, t, n) {
          return n.indent < n.baseIndent + e.value && n.next > -1
            ? !1
            : (n.moveBaseColumn(n.baseIndent + e.value), !0);
        },
        [P.OrderedList]: Xe,
        [P.BulletList]: Xe,
        [P.Document]() {
          return !0;
        },
      }),
      (F = /^[ \t]*$/),
      (kt = /-->/),
      (At = /\?>/),
      (I = [
        [/^<(?:script|pre|style)(?:\s|>|$)/i, /<\/(?:script|pre|style)>/i],
        [/^\s*<!--/, kt],
        [/^\s*<\?/, At],
        [/^\s*<![A-Z]/, />/],
        [/^\s*<!\[CDATA\[/, /\]\]>/],
        [
          /^\s*<\/?(?:address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h1|h2|h3|h4|h5|h6|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|nav|noframes|ol|optgroup|option|p|param|section|source|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul)(?:\s|\/?>|$)/i,
          F,
        ],
        [
          /^\s*(?:<\/[a-z][\w-]*\s*>|<[a-z][\w-]*(\s+[a-z:_][\w-.]*(?:\s*=\s*(?:[^\s"'=<>`]+|'[^']*'|"[^"]*"))?)*\s*>)\s*$/i,
          F,
        ],
      ]),
      (L = {
        LinkReference: void 0,
        IndentedCode(e, t) {
          let n = t.baseIndent + 4;
          if (t.indent < n) return !1;
          let r = t.findColumn(n),
            i = e.lineStart + r,
            a = e.lineStart + t.text.length,
            o = [],
            s = [];
          for (A(o, i, a); e.nextLine() && t.depth >= e.stack.length; )
            if (t.pos == t.text.length) {
              A(s, e.lineStart - 1, e.lineStart);
              for (let e of t.markers) s.push(e);
            } else if (t.indent < n) break;
            else {
              if (s.length) {
                for (let e of s)
                  e.type == P.CodeText ? A(o, e.from, e.to) : o.push(e);
                s = [];
              }
              A(o, e.lineStart - 1, e.lineStart);
              for (let e of t.markers) o.push(e);
              a = e.lineStart + t.text.length;
              let n = e.lineStart + t.findColumn(t.baseIndent + 4);
              n < a && A(o, n, a);
            }
          return (
            s.length &&
              ((s = s.filter((e) => e.type != P.CodeText)),
              s.length && (t.markers = s.concat(t.markers))),
            e.addNode(
              e.buffer.writeElements(o, -i).finish(P.CodeBlock, a - i),
              i,
            ),
            !0
          );
        },
        FencedCode(e, t) {
          let n = Qe(t);
          if (n < 0) return !1;
          let r = e.lineStart + t.pos,
            i = t.next,
            a = n - t.pos,
            o = t.skipSpace(n),
            s = Ze(t.text, t.text.length, o),
            c = [M(P.CodeMark, r, r + a)];
          o < s && c.push(M(P.CodeInfo, e.lineStart + o, e.lineStart + s));
          for (
            let n = !0, r = !0, o = !1;
            e.nextLine() && t.depth >= e.stack.length;
            n = !1
          ) {
            let s = t.pos;
            if (t.indent - t.baseIndent < 4)
              for (; s < t.text.length && t.text.charCodeAt(s) == i; ) s++;
            if (s - t.pos >= a && t.skipSpace(s) == t.text.length) {
              for (let e of t.markers) c.push(e);
              (r && o && A(c, e.lineStart - 1, e.lineStart),
                c.push(M(P.CodeMark, e.lineStart + t.pos, e.lineStart + s)),
                e.nextLine());
              break;
            }
            {
              ((o = !0), n || (A(c, e.lineStart - 1, e.lineStart), (r = !1)));
              for (let e of t.markers) c.push(e);
              let i = e.lineStart + t.basePos,
                a = e.lineStart + t.text.length;
              i < a && (A(c, i, a), (r = !1));
            }
          }
          return (
            e.addNode(
              e.buffer
                .writeElements(c, -r)
                .finish(P.FencedCode, e.prevLineEnd() - r),
              r,
            ),
            !0
          );
        },
        Blockquote(e, t) {
          let n = $e(t);
          return n < 0
            ? !1
            : (e.startContext(P.Blockquote, t.pos),
              e.addNode(
                P.QuoteMark,
                e.lineStart + t.pos,
                e.lineStart + t.pos + 1,
              ),
              t.moveBase(t.pos + n),
              null);
        },
        HorizontalRule(e, t) {
          if (et(t, e, !1) < 0) return !1;
          let n = e.lineStart + t.pos;
          return (e.nextLine(), e.addNode(P.HorizontalRule, n), !0);
        },
        BulletList(e, t) {
          let n = nt(t, e, !1);
          if (n < 0) return !1;
          e.block.type != P.BulletList &&
            e.startContext(P.BulletList, t.basePos, t.next);
          let r = st(t, t.pos + 1);
          return (
            e.startContext(P.ListItem, t.basePos, r - t.baseIndent),
            e.addNode(P.ListMark, e.lineStart + t.pos, e.lineStart + t.pos + n),
            t.moveBaseColumn(r),
            null
          );
        },
        OrderedList(e, t) {
          let n = rt(t, e, !1);
          if (n < 0) return !1;
          e.block.type != P.OrderedList &&
            e.startContext(
              P.OrderedList,
              t.basePos,
              t.text.charCodeAt(t.pos + n - 1),
            );
          let r = st(t, t.pos + n);
          return (
            e.startContext(P.ListItem, t.basePos, r - t.baseIndent),
            e.addNode(P.ListMark, e.lineStart + t.pos, e.lineStart + t.pos + n),
            t.moveBaseColumn(r),
            null
          );
        },
        ATXHeading(e, t) {
          let n = it(t);
          if (n < 0) return !1;
          let r = t.pos,
            i = e.lineStart + r,
            a = Ze(t.text, t.text.length, r),
            o = a;
          for (; o > r && t.text.charCodeAt(o - 1) == t.next; ) o--;
          (o == a || o == r || !O(t.text.charCodeAt(o - 1))) &&
            (o = t.text.length);
          let s = e.buffer
            .write(P.HeaderMark, 0, n)
            .writeElements(
              e.parser.parseInline(t.text.slice(r + n + 1, o), i + n + 1),
              -i,
            );
          o < t.text.length && s.write(P.HeaderMark, o - r, a - r);
          let c = s.finish(P.ATXHeading1 - 1 + n, t.text.length - r);
          return (e.nextLine(), e.addNode(c, i), !0);
        },
        HTMLBlock(e, t) {
          let n = ot(t, e, !1);
          if (n < 0) return !1;
          let r = e.lineStart + t.pos,
            i = I[n][1],
            a = [],
            o = i != F;
          for (; !i.test(t.text) && e.nextLine(); ) {
            if (t.depth < e.stack.length) {
              o = !1;
              break;
            }
            for (let e of t.markers) a.push(e);
          }
          o && e.nextLine();
          let s =
              i == kt
                ? P.CommentBlock
                : i == At
                  ? P.ProcessingInstructionBlock
                  : P.HTMLBlock,
            c = e.prevLineEnd();
          return (
            e.addNode(e.buffer.writeElements(a, -r).finish(s, c - r), r),
            !0
          );
        },
        SetextHeading: void 0,
      }),
      (jt = class {
        constructor(e) {
          ((this.stage = 0),
            (this.elts = []),
            (this.pos = 0),
            (this.start = e.start),
            this.advance(e.content));
        }
        nextLine(e, t, n) {
          if (this.stage == -1) return !1;
          let r =
              n.content +
              `
` +
              t.scrub(),
            i = this.advance(r);
          return i > -1 && i < r.length && this.complete(e, n, i);
        }
        finish(e, t) {
          return (
            (this.stage == 2 || this.stage == 3) &&
            k(t.content, this.pos) == t.content.length &&
            this.complete(e, t, t.content.length)
          );
        }
        complete(e, t, n) {
          return (
            e.addLeafElement(
              t,
              M(P.LinkReference, this.start, this.start + n, this.elts),
            ),
            !0
          );
        }
        nextStage(e) {
          return e
            ? ((this.pos = e.to - this.start),
              this.elts.push(e),
              this.stage++,
              !0)
            : (e === !1 && (this.stage = -1), !1);
        }
        advance(e) {
          for (;;)
            if (this.stage == -1) return -1;
            else if (this.stage == 0) {
              if (!this.nextStage(ht(e, this.pos, this.start, !0))) return -1;
              if (e.charCodeAt(this.pos) != 58) return (this.stage = -1);
              (this.elts.push(
                M(P.LinkMark, this.pos + this.start, this.pos + this.start + 1),
              ),
                this.pos++);
            } else if (this.stage == 1) {
              if (!this.nextStage(pt(e, k(e, this.pos), this.start))) return -1;
            } else if (this.stage == 2) {
              let t = k(e, this.pos),
                n = 0;
              if (t > this.pos) {
                let r = mt(e, t, this.start);
                if (r) {
                  let t = ct(e, r.to - this.start);
                  t > 0 && (this.nextStage(r), (n = t));
                }
              }
              return ((n ||= ct(e, this.pos)), n > 0 && n < e.length ? n : -1);
            } else return ct(e, this.pos);
        }
      }),
      (Mt = class {
        nextLine(e, t, n) {
          let r = t.depth < e.stack.length ? -1 : at(t),
            i = t.next;
          if (r < 0) return !1;
          let a = M(P.HeaderMark, e.lineStart + t.pos, e.lineStart + r);
          return (
            e.nextLine(),
            e.addLeafElement(
              n,
              M(
                i == 61 ? P.SetextHeading1 : P.SetextHeading2,
                n.start,
                e.prevLineEnd(),
                [...e.parser.parseInline(n.content, n.start), a],
              ),
            ),
            !0
          );
        }
        finish() {
          return !1;
        }
      }),
      (Nt = {
        LinkReference(e, t) {
          return t.content.charCodeAt(0) == 91 ? new jt(t) : null;
        },
        SetextHeading() {
          return new Mt();
        },
      }),
      (Pt = [
        (e, t) => it(t) >= 0,
        (e, t) => Qe(t) >= 0,
        (e, t) => $e(t) >= 0,
        (e, t) => nt(t, e, !0) >= 0,
        (e, t) => rt(t, e, !0) >= 0,
        (e, t) => et(t, e, !0) >= 0,
        (e, t) => ot(t, e, !0) >= 0,
      ]),
      (Ft = { text: ``, end: 0 }),
      (It = class {
        constructor(e, t, n, r) {
          ((this.parser = e),
            (this.input = t),
            (this.ranges = r),
            (this.line = new Dt()),
            (this.atEnd = !1),
            (this.reusePlaceholders = new Map()),
            (this.stoppedAt = null),
            (this.rangeI = 0),
            (this.to = r[r.length - 1].to),
            (this.lineStart =
              this.absoluteLineStart =
              this.absoluteLineEnd =
                r[0].from),
            (this.block = Tt.create(P.Document, 0, this.lineStart, 0, 0)),
            (this.stack = [this.block]),
            (this.fragments = n.length ? new Gt(n, t) : null),
            this.readLine());
        }
        get parsedPos() {
          return this.absoluteLineStart;
        }
        advance() {
          if (this.stoppedAt != null && this.absoluteLineStart > this.stoppedAt)
            return this.finish();
          let { line: e } = this;
          for (;;) {
            for (let t = 0; ; ) {
              let n =
                e.depth < this.stack.length
                  ? this.stack[this.stack.length - 1]
                  : null;
              for (
                ;
                t < e.markers.length && (!n || e.markers[t].from < n.end);

              ) {
                let n = e.markers[t++];
                this.addNode(n.type, n.from, n.to);
              }
              if (!n) break;
              this.finishContext();
            }
            if (e.pos < e.text.length) break;
            if (!this.nextLine()) return this.finish();
          }
          if (this.fragments && this.reuseFragment(e.basePos)) return null;
          start: for (;;) {
            for (let t of this.parser.blockParsers)
              if (t) {
                let n = t(this, e);
                if (n != 0) {
                  if (n == 1) return null;
                  e.forward();
                  continue start;
                }
              }
            break;
          }
          if (e.pos == e.text.length)
            return this.nextLine() ? null : this.finish();
          let t = new Et(this.lineStart + e.pos, e.text.slice(e.pos));
          for (let e of this.parser.leafBlockParsers)
            if (e) {
              let n = e(this, t);
              n && t.parsers.push(n);
            }
          lines: for (; this.nextLine() && e.pos != e.text.length; ) {
            if (e.indent < e.baseIndent + 4) {
              for (let n of this.parser.endLeafBlock)
                if (n(this, e, t)) break lines;
            }
            for (let n of t.parsers) if (n.nextLine(this, e, t)) return null;
            t.content +=
              `
` + e.scrub();
            for (let n of e.markers) t.marks.push(n);
          }
          return (this.finishLeaf(t), null);
        }
        stopAt(e) {
          if (this.stoppedAt != null && this.stoppedAt < e)
            throw RangeError(`Can't move stoppedAt forward`);
          this.stoppedAt = e;
        }
        reuseFragment(e) {
          if (
            !this.fragments.moveTo(
              this.absoluteLineStart + e,
              this.absoluteLineStart,
            ) ||
            !this.fragments.matches(this.block.hash)
          )
            return !1;
          let t = this.fragments.takeNodes(this);
          return t
            ? ((this.absoluteLineStart += t),
              (this.lineStart = _t(this.absoluteLineStart, this.ranges)),
              this.moveRangeI(),
              this.absoluteLineStart < this.to
                ? (this.lineStart++, this.absoluteLineStart++, this.readLine())
                : ((this.atEnd = !0), this.readLine()),
              !0)
            : !1;
        }
        get depth() {
          return this.stack.length;
        }
        parentType(e = this.depth - 1) {
          return this.parser.nodeSet.types[this.stack[e].type];
        }
        nextLine() {
          return (
            (this.lineStart += this.line.text.length),
            this.absoluteLineEnd >= this.to
              ? ((this.absoluteLineStart = this.absoluteLineEnd),
                (this.atEnd = !0),
                this.readLine(),
                !1)
              : (this.lineStart++,
                (this.absoluteLineStart = this.absoluteLineEnd + 1),
                this.moveRangeI(),
                this.readLine(),
                !0)
          );
        }
        peekLine() {
          return this.scanLine(this.absoluteLineEnd + 1).text;
        }
        moveRangeI() {
          for (
            ;
            this.rangeI < this.ranges.length - 1 &&
            this.absoluteLineStart >= this.ranges[this.rangeI].to;

          )
            (this.rangeI++,
              (this.absoluteLineStart = Math.max(
                this.absoluteLineStart,
                this.ranges[this.rangeI].from,
              )));
        }
        scanLine(e) {
          let t = Ft;
          if (((t.end = e), e >= this.to)) t.text = ``;
          else if (
            ((t.text = this.lineChunkAt(e)),
            (t.end += t.text.length),
            this.ranges.length > 1)
          ) {
            let e = this.absoluteLineStart,
              n = this.rangeI;
            for (; this.ranges[n].to < t.end; ) {
              n++;
              let r = this.ranges[n].from,
                i = this.lineChunkAt(r);
              ((t.end = r + i.length),
                (t.text = t.text.slice(0, this.ranges[n - 1].to - e) + i),
                (e = t.end - t.text.length));
            }
          }
          return t;
        }
        readLine() {
          let { line: e } = this,
            { text: t, end: n } = this.scanLine(this.absoluteLineStart);
          for (
            this.absoluteLineEnd = n, e.reset(t);
            e.depth < this.stack.length;
            e.depth++
          ) {
            let t = this.stack[e.depth],
              n = this.parser.skipContextMarkup[t.type];
            if (!n) throw Error(`Unhandled block context ` + P[t.type]);
            let r = this.line.markers.length;
            if (!n(t, this, e)) {
              (this.line.markers.length > r &&
                (t.end = this.line.markers[this.line.markers.length - 1].to),
                e.forward());
              break;
            }
            e.forward();
          }
        }
        lineChunkAt(e) {
          let t = this.input.chunk(e),
            n;
          if (this.input.lineChunks)
            n =
              t ==
              `
`
                ? ``
                : t;
          else {
            let e = t.indexOf(`
`);
            n = e < 0 ? t : t.slice(0, e);
          }
          return e + n.length > this.to ? n.slice(0, this.to - e) : n;
        }
        prevLineEnd() {
          return this.atEnd ? this.lineStart : this.lineStart - 1;
        }
        startContext(e, t, n = 0) {
          ((this.block = Tt.create(
            e,
            n,
            this.lineStart + t,
            this.block.hash,
            this.lineStart + this.line.text.length,
          )),
            this.stack.push(this.block));
        }
        startComposite(e, t, n = 0) {
          this.startContext(this.parser.getNodeType(e), t, n);
        }
        addNode(e, t, n) {
          (typeof e == `number` &&
            (e = new y(
              this.parser.nodeSet.types[e],
              R,
              R,
              (n ?? this.prevLineEnd()) - t,
            )),
            this.block.addChild(e, t - this.block.from));
        }
        addElement(e) {
          this.block.addChild(
            e.toTree(this.parser.nodeSet),
            e.from - this.block.from,
          );
        }
        addLeafElement(e, t) {
          this.addNode(
            this.buffer
              .writeElements(gt(t.children, e.marks), -t.from)
              .finish(t.type, t.to - t.from),
            t.from,
          );
        }
        finishContext() {
          let e = this.stack.pop(),
            t = this.stack[this.stack.length - 1];
          (t.addChild(e.toTree(this.parser.nodeSet), e.from - t.from),
            (this.block = t));
        }
        finish() {
          for (; this.stack.length > 1; ) this.finishContext();
          return this.addGaps(
            this.block.toTree(this.parser.nodeSet, this.lineStart),
          );
        }
        addGaps(e) {
          return this.ranges.length > 1
            ? lt(
                this.ranges,
                0,
                e.topNode,
                this.ranges[0].from,
                this.reusePlaceholders,
              )
            : e;
        }
        finishLeaf(e) {
          for (let t of e.parsers) if (t.finish(this, e)) return;
          let t = gt(this.parser.parseInline(e.content, e.start), e.marks);
          this.addNode(
            this.buffer
              .writeElements(t, -e.start)
              .finish(P.Paragraph, e.content.length),
            e.start,
          );
        }
        elt(e, t, n, r) {
          return typeof e == `string`
            ? M(this.parser.getNodeType(e), t, n, r)
            : new Bt(e, t);
        }
        get buffer() {
          return new zt(this.parser.nodeSet);
        }
      }),
      (Lt = class e extends ne {
        constructor(e, t, n, r, i, a, o, s, c) {
          (super(),
            (this.nodeSet = e),
            (this.blockParsers = t),
            (this.leafBlockParsers = n),
            (this.blockNames = r),
            (this.endLeafBlock = i),
            (this.skipContextMarkup = a),
            (this.inlineParsers = o),
            (this.inlineNames = s),
            (this.wrappers = c),
            (this.nodeTypes = Object.create(null)));
          for (let t of e.types) this.nodeTypes[t.name] = t.id;
        }
        createParse(e, t, n) {
          let r = new It(this, e, t, n);
          for (let i of this.wrappers) r = i(r, e, t, n);
          return r;
        }
        configure(t) {
          let n = ut(t);
          if (!n) return this;
          let { nodeSet: r, skipContextMarkup: i } = this,
            a = this.blockParsers.slice(),
            o = this.leafBlockParsers.slice(),
            s = this.blockNames.slice(),
            c = this.inlineParsers.slice(),
            l = this.inlineNames.slice(),
            u = this.endLeafBlock.slice(),
            d = this.wrappers;
          if (j(n.defineNodes)) {
            i = Object.assign({}, i);
            let e = r.types.slice(),
              t;
            for (let r of n.defineNodes) {
              let {
                name: n,
                block: a,
                composite: o,
                style: s,
              } = typeof r == `string` ? { name: r } : r;
              if (e.some((e) => e.name == n)) continue;
              o && (i[e.length] = (e, t, n) => o(t, n, e.value));
              let c = e.length,
                l = o
                  ? [`Block`, `BlockContext`]
                  : a
                    ? c >= P.ATXHeading1 && c <= P.SetextHeading2
                      ? [`Block`, `LeafBlock`, `Heading`]
                      : [`Block`, `LeafBlock`]
                    : void 0;
              (e.push(_.define({ id: c, name: n, props: l && [[v.group, l]] })),
                s &&
                  ((t ||= {}),
                  Array.isArray(s) || s instanceof ie
                    ? (t[n] = s)
                    : Object.assign(t, s)));
            }
            ((r = new ae(e)), t && (r = r.extend(te(t))));
          }
          if ((j(n.props) && (r = r.extend(...n.props)), j(n.remove)))
            for (let e of n.remove) {
              let t = this.blockNames.indexOf(e),
                n = this.inlineNames.indexOf(e);
              (t > -1 && (a[t] = o[t] = void 0), n > -1 && (c[n] = void 0));
            }
          if (j(n.parseBlock))
            for (let e of n.parseBlock) {
              let t = s.indexOf(e.name);
              if (t > -1) ((a[t] = e.parse), (o[t] = e.leaf));
              else {
                let t = e.before
                  ? dt(s, e.before)
                  : e.after
                    ? dt(s, e.after) + 1
                    : s.length - 1;
                (a.splice(t, 0, e.parse),
                  o.splice(t, 0, e.leaf),
                  s.splice(t, 0, e.name));
              }
              e.endLeaf && u.push(e.endLeaf);
            }
          if (j(n.parseInline))
            for (let e of n.parseInline) {
              let t = l.indexOf(e.name);
              if (t > -1) c[t] = e.parse;
              else {
                let t = e.before
                  ? dt(l, e.before)
                  : e.after
                    ? dt(l, e.after) + 1
                    : l.length - 1;
                (c.splice(t, 0, e.parse), l.splice(t, 0, e.name));
              }
            }
          return (
            n.wrap && (d = d.concat(n.wrap)),
            new e(r, a, o, s, u, i, c, l, d)
          );
        }
        getNodeType(e) {
          let t = this.nodeTypes[e];
          if (t == null) throw RangeError(`Unknown node type '${e}'`);
          return t;
        }
        parseInline(e, t) {
          let n = new G(this, e, t);
          outer: for (let e = t; e < n.end; ) {
            let t = n.char(e);
            for (let r of this.inlineParsers)
              if (r) {
                let i = r(n, t, e);
                if (i >= 0) {
                  e = i;
                  continue outer;
                }
              }
            e++;
          }
          return n.resolveMarkers(0);
        }
      }),
      (Rt = [_.none]));
    for (let e = 1, t; (t = P[e]); e++)
      Rt[e] = _.define({
        id: e,
        name: t,
        props:
          e >= P.Escape
            ? []
            : [
                [
                  v.group,
                  e in Ot ? [`Block`, `BlockContext`] : [`Block`, `LeafBlock`],
                ],
              ],
        top: t == `Document`,
      });
    ((R = []),
      (zt = class {
        constructor(e) {
          ((this.nodeSet = e), (this.content = []), (this.nodes = []));
        }
        write(e, t, n, r = 0) {
          return (this.content.push(e, t, n, 4 + r * 4), this);
        }
        writeElements(e, t = 0) {
          for (let n of e) n.writeTo(this, t);
          return this;
        }
        finish(e, t) {
          return y.build({
            buffer: this.content,
            nodeSet: this.nodeSet,
            reused: this.nodes,
            topID: e,
            length: t,
          });
        }
      }),
      (z = class {
        constructor(e, t, n, r = R) {
          ((this.type = e),
            (this.from = t),
            (this.to = n),
            (this.children = r));
        }
        writeTo(e, t) {
          let n = e.content.length;
          (e.writeElements(this.children, t),
            e.content.push(
              this.type,
              this.from + t,
              this.to + t,
              e.content.length + 4 - n,
            ));
        }
        toTree(e) {
          return new zt(e)
            .writeElements(this.children, -this.from)
            .finish(this.type, this.to - this.from);
        }
      }),
      (Bt = class {
        constructor(e, t) {
          ((this.tree = e), (this.from = t));
        }
        get to() {
          return this.from + this.tree.length;
        }
        get type() {
          return this.tree.type.id;
        }
        get children() {
          return R;
        }
        writeTo(e, t) {
          (e.nodes.push(this.tree),
            e.content.push(e.nodes.length - 1, this.from + t, this.to + t, -1));
        }
        toTree() {
          return this.tree;
        }
      }),
      (Vt = { resolve: `Emphasis`, mark: `EmphasisMark` }),
      (Ht = { resolve: `Emphasis`, mark: `EmphasisMark` }),
      (B = {}),
      (V = {}),
      (H = class {
        constructor(e, t, n, r) {
          ((this.type = e), (this.from = t), (this.to = n), (this.side = r));
        }
      }),
      (Ut = `!"#$%&'()*+,-./:;<=>?@[\\]^_\`{|}~`),
      (U = /[!"#$%&'()*+,\-.\/:;<=>?@\[\\\]^_`{|}~\xA1\u2010-\u2027]/));
    try {
      U = RegExp(`[\\p{S}|\\p{P}]`, `u`);
    } catch {}
    ((W = {
      Escape(e, t, n) {
        if (t != 92 || n == e.end - 1) return -1;
        let r = e.char(n + 1);
        for (let t = 0; t < 32; t++)
          if (Ut.charCodeAt(t) == r) return e.append(M(P.Escape, n, n + 2));
        return -1;
      },
      Entity(e, t, n) {
        if (t != 38) return -1;
        let r = /^(?:#\d+|#x[a-f\d]+|\w+);/i.exec(e.slice(n + 1, n + 31));
        return r ? e.append(M(P.Entity, n, n + 1 + r[0].length)) : -1;
      },
      InlineCode(e, t, n) {
        if (t != 96 || (n && e.char(n - 1) == 96)) return -1;
        let r = n + 1;
        for (; r < e.end && e.char(r) == 96; ) r++;
        let i = r - n,
          a = 0;
        for (; r < e.end; r++)
          if (e.char(r) == 96) {
            if ((a++, a == i && e.char(r + 1) != 96))
              return e.append(
                M(P.InlineCode, n, r + 1, [
                  M(P.CodeMark, n, n + i),
                  M(P.CodeMark, r + 1 - i, r + 1),
                ]),
              );
          } else a = 0;
        return -1;
      },
      HTMLTag(e, t, n) {
        if (t != 60 || n == e.end - 1) return -1;
        let r = e.slice(n + 1, e.end),
          i =
            /^(?:[a-z][-\w+.]+:[^\s>]+|[a-z\d.!#$%&'*+/=?^_`{|}~-]+@[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?)*)>/i.exec(
              r,
            );
        if (i)
          return e.append(
            M(P.Autolink, n, n + 1 + i[0].length, [
              M(P.LinkMark, n, n + 1),
              M(P.URL, n + 1, n + i[0].length),
              M(P.LinkMark, n + i[0].length, n + 1 + i[0].length),
            ]),
          );
        let a = /^!--[^>](?:-[^-]|[^-])*?-->/i.exec(r);
        if (a) return e.append(M(P.Comment, n, n + 1 + a[0].length));
        let o = /^\?[^]*?\?>/.exec(r);
        if (o)
          return e.append(M(P.ProcessingInstruction, n, n + 1 + o[0].length));
        let s =
          /^(?:![A-Z][^]*?>|!\[CDATA\[[^]*?\]\]>|\/\s*[a-zA-Z][\w-]*\s*>|\s*[a-zA-Z][\w-]*(\s+[a-zA-Z:_][\w-.:]*(?:\s*=\s*(?:[^\s"'=<>`]+|'[^']*'|"[^"]*"))?)*\s*(\/\s*)?>)/.exec(
            r,
          );
        return s ? e.append(M(P.HTMLTag, n, n + 1 + s[0].length)) : -1;
      },
      Emphasis(e, t, n) {
        if (t != 95 && t != 42) return -1;
        let r = n + 1;
        for (; e.char(r) == t; ) r++;
        let i = e.slice(n - 1, n),
          a = e.slice(r, r + 1),
          o = U.test(i),
          s = U.test(a),
          c = /\s|^$/.test(i),
          l = /\s|^$/.test(a),
          u = !l && (!s || c || o),
          d = !c && (!o || l || s),
          f = u && (t == 42 || !d || o),
          p = d && (t == 42 || !u || s);
        return e.append(new H(t == 95 ? Vt : Ht, n, r, !!f | (p ? 2 : 0)));
      },
      HardBreak(e, t, n) {
        if (t == 92 && e.char(n + 1) == 10)
          return e.append(M(P.HardBreak, n, n + 2));
        if (t == 32) {
          let t = n + 1;
          for (; e.char(t) == 32; ) t++;
          if (e.char(t) == 10 && t >= n + 2)
            return e.append(M(P.HardBreak, n, t + 1));
        }
        return -1;
      },
      Link(e, t, n) {
        return t == 91 ? e.append(new H(B, n, n + 1, 1)) : -1;
      },
      Image(e, t, n) {
        return t == 33 && e.char(n + 1) == 91
          ? e.append(new H(V, n, n + 2, 1))
          : -1;
      },
      LinkEnd(e, t, n) {
        if (t != 93) return -1;
        for (let t = e.parts.length - 1; t >= 0; t--) {
          let r = e.parts[t];
          if (r instanceof H && (r.type == B || r.type == V)) {
            if (
              !r.side ||
              (e.skipSpace(r.to) == n && !/[(\[]/.test(e.slice(n + 1, n + 2)))
            )
              return ((e.parts[t] = null), -1);
            let i = e.takeContent(t),
              a = (e.parts[t] = ft(
                e,
                i,
                r.type == B ? P.Link : P.Image,
                r.from,
                n + 1,
              ));
            if (r.type == B)
              for (let n = 0; n < t; n++) {
                let t = e.parts[n];
                t instanceof H && t.type == B && (t.side = 0);
              }
            return a.to;
          }
        }
        return -1;
      },
    }),
      (G = class {
        constructor(e, t, n) {
          ((this.parser = e),
            (this.text = t),
            (this.offset = n),
            (this.parts = []));
        }
        char(e) {
          return e >= this.end ? -1 : this.text.charCodeAt(e - this.offset);
        }
        get end() {
          return this.offset + this.text.length;
        }
        slice(e, t) {
          return this.text.slice(e - this.offset, t - this.offset);
        }
        append(e) {
          return (this.parts.push(e), e.to);
        }
        addDelimiter(e, t, n, r, i) {
          return this.append(new H(e, t, n, !!r | (i ? 2 : 0)));
        }
        get hasOpenLink() {
          for (let e = this.parts.length - 1; e >= 0; e--) {
            let t = this.parts[e];
            if (t instanceof H && (t.type == B || t.type == V)) return !0;
          }
          return !1;
        }
        addElement(e) {
          return this.append(e);
        }
        resolveMarkers(e) {
          for (let t = e; t < this.parts.length; t++) {
            let n = this.parts[t];
            if (!(n instanceof H && n.type.resolve && n.side & 2)) continue;
            let r = n.type == Vt || n.type == Ht,
              i = n.to - n.from,
              a,
              o = t - 1;
            for (; o >= e; o--) {
              let e = this.parts[o];
              if (
                e instanceof H &&
                e.side & 1 &&
                e.type == n.type &&
                !(
                  r &&
                  (n.side & 1 || e.side & 2) &&
                  (e.to - e.from + i) % 3 == 0 &&
                  ((e.to - e.from) % 3 || i % 3)
                )
              ) {
                a = e;
                break;
              }
            }
            if (!a) continue;
            let s = n.type.resolve,
              c = [],
              l = a.from,
              u = n.to;
            if (r) {
              let e = Math.min(2, a.to - a.from, i);
              ((l = a.to - e),
                (u = n.from + e),
                (s = e == 1 ? `Emphasis` : `StrongEmphasis`));
            }
            a.type.mark && c.push(this.elt(a.type.mark, l, a.to));
            for (let e = o + 1; e < t; e++)
              (this.parts[e] instanceof z && c.push(this.parts[e]),
                (this.parts[e] = null));
            n.type.mark && c.push(this.elt(n.type.mark, n.from, u));
            let d = this.elt(s, l, u, c);
            ((this.parts[o] =
              r && a.from != l ? new H(a.type, a.from, l, a.side) : null),
              (this.parts[t] =
                r && n.to != u ? new H(n.type, u, n.to, n.side) : null)
                ? this.parts.splice(t, 0, d)
                : (this.parts[t] = d));
          }
          let t = [];
          for (let n = e; n < this.parts.length; n++) {
            let e = this.parts[n];
            e instanceof z && t.push(e);
          }
          return t;
        }
        findOpeningDelimiter(e) {
          for (let t = this.parts.length - 1; t >= 0; t--) {
            let n = this.parts[t];
            if (n instanceof H && n.type == e && n.side & 1) return t;
          }
          return null;
        }
        takeContent(e) {
          let t = this.resolveMarkers(e);
          return ((this.parts.length = e), t);
        }
        getDelimiterAt(e) {
          let t = this.parts[e];
          return t instanceof H ? t : null;
        }
        skipSpace(e) {
          return k(this.text, e - this.offset) + this.offset;
        }
        elt(e, t, n, r) {
          return typeof e == `string`
            ? M(this.parser.getNodeType(e), t, n, r)
            : new Bt(e, t);
        }
      }),
      (G.linkStart = B),
      (G.imageStart = V),
      (Wt = [P.CodeBlock, P.ListItem, P.OrderedList, P.BulletList]),
      (Gt = class {
        constructor(e, t) {
          ((this.fragments = e),
            (this.input = t),
            (this.i = 0),
            (this.fragment = null),
            (this.fragmentEnd = -1),
            (this.cursor = null),
            e.length && (this.fragment = e[this.i++]));
        }
        nextFragment() {
          ((this.fragment =
            this.i < this.fragments.length ? this.fragments[this.i++] : null),
            (this.cursor = null),
            (this.fragmentEnd = -1));
        }
        moveTo(e, t) {
          for (; this.fragment && this.fragment.to <= e; ) this.nextFragment();
          if (!this.fragment || this.fragment.from > (e ? e - 1 : 0)) return !1;
          if (this.fragmentEnd < 0) {
            let e = this.fragment.to;
            for (
              ;
              e > 0 &&
              this.input.read(e - 1, e) !=
                `
`;

            )
              e--;
            this.fragmentEnd = e ? e - 1 : 0;
          }
          let n = this.cursor;
          n ||
            ((n = this.cursor = this.fragment.tree.cursor()), n.firstChild());
          let r = e + this.fragment.offset;
          for (; n.to <= r; ) if (!n.parent()) return !1;
          for (;;) {
            if (n.from >= r) return this.fragment.from <= t;
            if (!n.childAfter(r)) return !1;
          }
        }
        matches(e) {
          let t = this.cursor.tree;
          return t && t.prop(v.contextHash) == e;
        }
        takeNodes(e) {
          let t = this.cursor,
            n = this.fragment.offset,
            r = this.fragmentEnd - +!!this.fragment.openEnd,
            i = e.absoluteLineStart,
            a = i,
            o = e.block.children.length,
            s = a,
            c = o;
          for (;;) {
            if (t.to - n > r) {
              if (t.type.isAnonymous && t.firstChild()) continue;
              break;
            }
            let i = _t(t.from - n, e.ranges);
            if (t.to - n <= e.ranges[e.rangeI].to) e.addNode(t.tree, i);
            else {
              let n = new y(
                e.parser.nodeSet.types[P.Paragraph],
                [],
                [],
                0,
                e.block.hashProp,
              );
              (e.reusePlaceholders.set(n, t.tree), e.addNode(n, i));
            }
            if (
              (t.type.is(`Block`) &&
                (Wt.indexOf(t.type.id) < 0
                  ? ((a = t.to - n), (o = e.block.children.length))
                  : ((a = s), (o = c)),
                (s = t.to - n),
                (c = e.block.children.length)),
              !t.nextSibling())
            )
              break;
          }
          for (; e.block.children.length > o; )
            (e.block.children.pop(), e.block.positions.pop());
          return a - i;
        }
      }),
      (Kt = te({
        "Blockquote/...": b.quote,
        HorizontalRule: b.contentSeparator,
        "ATXHeading1/... SetextHeading1/...": b.heading1,
        "ATXHeading2/... SetextHeading2/...": b.heading2,
        "ATXHeading3/...": b.heading3,
        "ATXHeading4/...": b.heading4,
        "ATXHeading5/...": b.heading5,
        "ATXHeading6/...": b.heading6,
        "Comment CommentBlock": b.comment,
        Escape: b.escape,
        Entity: b.character,
        "Emphasis/...": b.emphasis,
        "StrongEmphasis/...": b.strong,
        "Link/... Image/...": b.link,
        "OrderedList/... BulletList/...": b.list,
        "BlockQuote/...": b.quote,
        "InlineCode CodeText": b.monospace,
        "URL Autolink": b.url,
        "HeaderMark HardBreak QuoteMark ListMark LinkMark EmphasisMark CodeMark":
          b.processingInstruction,
        "CodeInfo LinkLabel": b.labelName,
        LinkTitle: b.string,
        Paragraph: b.content,
      })),
      (qt = new Lt(
        new ae(Rt).extend(Kt),
        Object.keys(L).map((e) => L[e]),
        Object.keys(L).map((e) => Nt[e]),
        Object.keys(L),
        Pt,
        Ot,
        Object.keys(W).map((e) => W[e]),
        Object.keys(W),
        [],
      )),
      (Jt = { resolve: `Strikethrough`, mark: `StrikethroughMark` }),
      (Yt = {
        defineNodes: [
          {
            name: `Strikethrough`,
            style: { "Strikethrough/...": b.strikethrough },
          },
          { name: `StrikethroughMark`, style: b.processingInstruction },
        ],
        parseInline: [
          {
            name: `Strikethrough`,
            parse(e, t, n) {
              if (t != 126 || e.char(n + 1) != 126 || e.char(n + 2) == 126)
                return -1;
              let r = e.slice(n - 1, n),
                i = e.slice(n + 2, n + 3),
                a = /\s|^$/.test(r),
                o = /\s|^$/.test(i),
                s = U.test(r),
                c = U.test(i);
              return e.addDelimiter(
                Jt,
                n,
                n + 2,
                !o && (!c || a || s),
                !a && (!s || o || c),
              );
            },
            after: `Emphasis`,
          },
        ],
      }),
      (Xt = /^[>\s]*\|?(\s*:?-+:?\s*\|)+(\s*:?-+:?\s*)?$/),
      (Zt = class {
        constructor() {
          this.rows = null;
        }
        nextLine(e, t, n) {
          if (this.rows == null) {
            this.rows = !1;
            let r;
            if (
              (t.next == 45 || t.next == 58 || t.next == 124) &&
              Xt.test((r = t.text.slice(t.pos)))
            ) {
              let i = [];
              N(e, n.content, 0, i, n.start) == N(e, r, 0) &&
                (this.rows = [
                  e.elt(`TableHeader`, n.start, n.start + n.content.length, i),
                  e.elt(
                    `TableDelimiter`,
                    e.lineStart + t.pos,
                    e.lineStart + t.text.length,
                  ),
                ]);
            }
          } else if (this.rows) {
            let n = [];
            (N(e, t.text, t.pos, n, e.lineStart),
              this.rows.push(
                e.elt(
                  `TableRow`,
                  e.lineStart + t.pos,
                  e.lineStart + t.text.length,
                  n,
                ),
              ));
          }
          return !1;
        }
        finish(e, t) {
          return this.rows
            ? (e.addLeafElement(
                t,
                e.elt(`Table`, t.start, t.start + t.content.length, this.rows),
              ),
              !0)
            : !1;
        }
      }),
      (Qt = {
        defineNodes: [
          { name: `Table`, block: !0 },
          { name: `TableHeader`, style: { "TableHeader/...": b.heading } },
          `TableRow`,
          { name: `TableCell`, style: b.content },
          { name: `TableDelimiter`, style: b.processingInstruction },
        ],
        parseBlock: [
          {
            name: `Table`,
            leaf(e, t) {
              return bt(t.content, 0) ? new Zt() : null;
            },
            endLeaf(e, t, n) {
              if (
                n.parsers.some((e) => e instanceof Zt) ||
                !bt(t.text, t.basePos)
              )
                return !1;
              let r = e.peekLine();
              return (
                Xt.test(r) && N(e, t.text, t.basePos) == N(e, r, t.basePos)
              );
            },
            before: `SetextHeading`,
          },
        ],
      }),
      ($t = class {
        nextLine() {
          return !1;
        }
        finish(e, t) {
          return (
            e.addLeafElement(
              t,
              e.elt(`Task`, t.start, t.start + t.content.length, [
                e.elt(`TaskMarker`, t.start, t.start + 3),
                ...e.parser.parseInline(t.content.slice(3), t.start + 3),
              ]),
            ),
            !0
          );
        }
      }),
      (en = {
        defineNodes: [
          { name: `Task`, block: !0, style: b.list },
          { name: `TaskMarker`, style: b.atom },
        ],
        parseBlock: [
          {
            name: `TaskList`,
            leaf(e, t) {
              return /^\[[ xX]\][ \t]/.test(t.content) &&
                e.parentType().name == `ListItem`
                ? new $t()
                : null;
            },
            after: `SetextHeading`,
          },
        ],
      }),
      (tn = /(www\.)|(https?:\/\/)|([\w.+-]{1,100}@)|(mailto:|xmpp:)/gy),
      (nn = /[\w-]+(\.[\w-]+)+(:\d+)?(\/[^\s<]*)?/gy),
      (rn = /[\w-]+\.[\w-]+($|[/:])/),
      (an = /[\w.+-]+@[\w-]+(\.[\w.-]+)+/gy),
      (on = /\/[a-zA-Z\d@.]+/gy),
      (sn = {
        parseInline: [
          {
            name: `Autolink`,
            parse(e, t, n) {
              let r = n - e.offset;
              if (r && /\w/.test(e.text[r - 1])) return -1;
              tn.lastIndex = r;
              let i = tn.exec(e.text),
                a = -1;
              return !i ||
                (i[1] || i[2]
                  ? ((a = St(e.text, r + i[0].length)),
                    a > -1 &&
                      e.hasOpenLink &&
                      (a =
                        r +
                        /([^\[\]]|\[[^\]]*\])*/.exec(e.text.slice(r, a))[0]
                          .length))
                  : i[3]
                    ? (a = Ct(e.text, r))
                    : ((a = Ct(e.text, r + i[0].length)),
                      a > -1 &&
                        i[0] == `xmpp:` &&
                        ((on.lastIndex = a),
                        (i = on.exec(e.text)),
                        i && (a = i.index + i[0].length))),
                a < 0)
                ? -1
                : (e.addElement(e.elt(`URL`, n, a + e.offset)), a + e.offset);
            },
          },
        ],
      }),
      (cn = [Qt, en, Yt, sn]),
      (ln = {
        defineNodes: [
          { name: `Superscript`, style: b.special(b.content) },
          { name: `SuperscriptMark`, style: b.processingInstruction },
        ],
        parseInline: [
          {
            name: `Superscript`,
            parse: wt(94, `Superscript`, `SuperscriptMark`),
          },
        ],
      }),
      (un = {
        defineNodes: [
          { name: `Subscript`, style: b.special(b.content) },
          { name: `SubscriptMark`, style: b.processingInstruction },
        ],
        parseInline: [
          { name: `Subscript`, parse: wt(126, `Subscript`, `SubscriptMark`) },
        ],
      }),
      (dn = {
        defineNodes: [{ name: `Emoji`, style: b.character }],
        parseInline: [
          {
            name: `Emoji`,
            parse(e, t, n) {
              let r;
              return t != 58 ||
                !(r = /^[a-zA-Z_0-9]+:/.exec(e.slice(n + 1, e.end)))
                ? -1
                : e.addElement(e.elt(`Emoji`, n, n + 1 + r[0].length));
            },
          },
        ],
      }));
  }))();
}
function pn(e) {
  let t = /^(?:ATX|Setext)Heading(\d)$/.exec(e.name);
  return t ? +t[1] : void 0;
}
function mn(e) {
  return e.name == `OrderedList` || e.name == `BulletList`;
}
function hn(e, t) {
  let n = e;
  for (;;) {
    let e = n.nextSibling,
      r;
    if (!e || ((r = pn(e.type)) != null && r <= t)) break;
    n = e;
  }
  return n.to;
}
function gn(e) {
  return new ge(kn, e, [], `markdown`);
}
function _n(e, t) {
  return (n) => {
    if (n && e) {
      let t = null;
      if (
        ((n = /\S*/.exec(n)[0]),
        (t = typeof e == `function` ? e(n) : me.matchLanguageName(e, n, !0)),
        t instanceof me)
      )
        return t.support
          ? t.support.language.parser
          : Ce.getSkippingParser(t.load());
      if (t) return t.parser;
    }
    return t ? t.parser : null;
  };
}
function vn(e, t) {
  let n = [],
    r = [];
  for (let t = e; t; t = t.parent) {
    if (t.name == `FencedCode`) return r;
    (t.name == `ListItem` || t.name == `Blockquote`) && n.push(t);
  }
  for (let e = n.length - 1; e >= 0; e--) {
    let i = n[e],
      a,
      o = t.lineAt(i.from),
      s = i.from - o.from;
    if (i.name == `Blockquote` && (a = /^ *>( ?)/.exec(o.text.slice(s))))
      r.push(new q(i, s, s + a[0].length, ``, a[1], `>`, null));
    else if (
      i.name == `ListItem` &&
      i.parent.name == `OrderedList` &&
      (a = /^( *)\d+([.)])( *)/.exec(o.text.slice(s)))
    ) {
      let e = a[3],
        t = a[0].length;
      (e.length >= 4 && ((e = e.slice(0, e.length - 4)), (t -= 4)),
        r.push(new q(i.parent, s, s + t, a[1], e, a[2], i)));
    } else if (
      i.name == `ListItem` &&
      i.parent.name == `BulletList` &&
      (a = /^( *)([-+*])( {1,4}\[[ xX]\])?( +)/.exec(o.text.slice(s)))
    ) {
      let e = a[4],
        t = a[0].length;
      e.length > 4 && ((e = e.slice(0, e.length - 4)), (t -= 4));
      let n = a[2];
      (a[3] && (n += a[3].replace(/[xX]/, ` `)),
        r.push(new q(i.parent, s, s + t, a[1], e, n, i)));
    }
  }
  return r;
}
function yn(e, t) {
  return /^(\s*)(\d+)(?=[.)])/.exec(t.sliceString(e.from, e.from + 10));
}
function bn(e, t, n, r = 0) {
  for (let i = -1, a = e; ; ) {
    if (a.name == `ListItem`) {
      let e = yn(a, t),
        o = +e[2];
      if (i >= 0) {
        if (o != i + 1) return;
        n.push({
          from: a.from + e[1].length,
          to: a.from + e[0].length,
          insert: String(i + 2 + r),
        });
      }
      i = o;
    }
    let e = a.nextSibling;
    if (!e) break;
    a = e;
  }
}
function xn(e, t) {
  let n = /^[ \t]*/.exec(e)[0].length;
  if (!n || t.facet(Ee) != `	`) return e;
  let r = C(e, 4, n),
    i = ``;
  for (let e = r; e > 0; ) e >= 4 ? ((i += `	`), (e -= 4)) : ((i += ` `), e--);
  return i + e.slice(n);
}
function Sn(e) {
  return e.name == `QuoteMark` || e.name == `ListMark`;
}
function Cn(e, t) {
  if (e.name != `OrderedList` && e.name != `BulletList`) return !1;
  let n = e.firstChild,
    r = e.getChild(`ListItem`, `ListItem`);
  if (!r) return !1;
  let i = t.lineAt(n.to),
    a = t.lineAt(r.from),
    o = /^[\s>]*$/.test(i.text);
  return i.number + +!o < a.number;
}
function wn(e, t, n) {
  let r = ``;
  for (let t = 0, i = e.length - 2; t <= i; t++)
    r += e[t].blank(
      t < i ? C(n.text, 4, e[t + 1].from) - r.length : null,
      t < i,
    );
  return xn(r, t);
}
function Tn(e, t) {
  let n = e.resolveInner(t, -1),
    r = t;
  Sn(n) && ((r = n.from), (n = n.parent));
  for (let e; (e = n.childBefore(r)); )
    if (Sn(e)) r = e.from;
    else if (e.name == `OrderedList` || e.name == `BulletList`)
      ((n = e.lastChild), (r = n.to));
    else break;
  return n;
}
function En(e = {}) {
  let {
    codeLanguages: t,
    defaultCodeLanguage: n,
    addKeymap: r = !0,
    base: { parser: i } = Nn,
    completeHTMLTags: a = !0,
    pasteURLAsLink: o = !0,
    htmlTagLanguage: s = Rn,
  } = e;
  if (!(i instanceof Lt))
    throw RangeError(
      "Base parser provided to `markdown` should be a Markdown parser",
    );
  let c = e.extensions ? [e.extensions] : [],
    l = [s.support, Mn],
    u;
  (o && l.push(Bn),
    n instanceof ye ? (l.push(n.support), (u = n.language)) : n && (u = n));
  let d = t || u ? _n(t, u) : void 0;
  (c.push(yt({ codeParser: d, htmlParser: s.language.parser })),
    r && l.push(be.high(fe.of(Ln))));
  let f = gn(i.configure(c));
  return (a && l.push(f.data.of({ autocomplete: Dn })), new ye(f, l));
}
function Dn(e) {
  let { state: t, pos: n } = e,
    r = /<[:\-\.\w\u00b7-\uffff]*$/.exec(t.sliceDoc(n - 25, n));
  if (!r) return null;
  let i = x(t).resolveInner(n, -1);
  for (; i && !i.type.isTop; ) {
    if (
      i.name == `CodeBlock` ||
      i.name == `FencedCode` ||
      i.name == `ProcessingInstructionBlock` ||
      i.name == `CommentBlock` ||
      i.name == `Link` ||
      i.name == `Image`
    )
      return null;
    i = i.parent;
  }
  return {
    from: n - r[0].length,
    to: n,
    options: On(),
    validFor: /^<[:\-\.\w\u00b7-\uffff]*$/,
  };
}
function On() {
  if (J) return J;
  let e = Ne(new Ae(Se.create({ extensions: Rn }), 0, !0));
  return (J = e ? e.options : []);
}
var kn, An, jn, Mn, Nn, K, q, Pn, Fn, In, Ln, Rn, J, zn, Bn;
function Vn() {
  return (Vn = e(() => {
    (D(),
      oe(),
      de(),
      ke(),
      fn(),
      Me(),
      ee(),
      (kn = xe({ commentTokens: { block: { open: `<!--`, close: `-->` } } })),
      (An = new v()),
      (jn = qt.configure({
        props: [
          Te.add((e) =>
            !e.is(`Block`) || e.is(`Document`) || pn(e) != null || mn(e)
              ? void 0
              : (e, t) => ({ from: t.doc.lineAt(e.from).to, to: e.to }),
          ),
          An.add(pn),
          ue.add({ Document: () => null }),
          se.add({ Document: kn }),
        ],
      })),
      (Mn = De.of((e, t, n) => {
        for (
          let r = x(e).resolveInner(n, -1);
          r && !(r.from < t);
          r = r.parent
        ) {
          let e = r.type.prop(An);
          if (e == null) continue;
          let t = hn(r, e);
          if (t > n) return { from: n, to: t };
        }
        return null;
      })),
      (Nn = gn(jn)),
      (K = gn(
        jn.configure([
          cn,
          un,
          ln,
          dn,
          {
            props: [
              Te.add({
                Table: (e, t) => ({ from: t.doc.lineAt(e.from).to, to: e.to }),
              }),
            ],
          },
        ]),
      )),
      (q = class {
        constructor(e, t, n, r, i, a, o) {
          ((this.node = e),
            (this.from = t),
            (this.to = n),
            (this.spaceBefore = r),
            (this.spaceAfter = i),
            (this.type = a),
            (this.item = o));
        }
        blank(e, t = !0) {
          let n =
            this.spaceBefore + (this.node.name == `Blockquote` ? `>` : ``);
          if (e != null) {
            for (; n.length < e; ) n += ` `;
            return n;
          }
          for (
            let e = this.to - this.from - n.length - this.spaceAfter.length;
            e > 0;
            e--
          )
            n += ` `;
          return n + (t ? this.spaceAfter : ``);
        }
        marker(e, t) {
          let n =
            this.node.name == `OrderedList`
              ? String(+yn(this.item, e)[2] + t)
              : ``;
          return this.spaceBefore + n + this.type + this.spaceAfter;
        }
      }),
      (Pn =
        (e = {}) =>
        ({ state: t, dispatch: n }) => {
          let r = x(t),
            { doc: i } = t,
            a = null,
            o = t.changeByRange((n) => {
              if (
                !n.empty ||
                (!K.isActiveAt(t, n.from, -1) && !K.isActiveAt(t, n.from, 1))
              )
                return (a = { range: n });
              let o = n.from,
                s = i.lineAt(o),
                c = vn(r.resolveInner(o, -1), i);
              for (; c.length && c[c.length - 1].from > o - s.from; ) c.pop();
              if (!c.length) return (a = { range: n });
              let l = c[c.length - 1];
              if (l.to - l.spaceAfter.length > o - s.from)
                return (a = { range: n });
              let u =
                o >= l.to - l.spaceAfter.length &&
                !/\S/.test(s.text.slice(l.to));
              if (l.item && u) {
                let n = l.node.firstChild,
                  r = l.node.getChild(`ListItem`, `ListItem`);
                if (
                  n.to >= o ||
                  (r && r.to < o) ||
                  (s.from > 0 && !/[^\s>]/.test(i.lineAt(s.from - 1).text)) ||
                  e.nonTightLists === !1
                ) {
                  let e = c.length > 1 ? c[c.length - 2] : null,
                    t,
                    n = ``;
                  e && e.item
                    ? ((t = s.from + e.from), (n = e.marker(i, 1)))
                    : (t = s.from + (e ? e.to : 0));
                  let r = [{ from: t, to: o, insert: n }];
                  return (
                    l.node.name == `OrderedList` && bn(l.item, i, r, -2),
                    e && e.node.name == `OrderedList` && bn(e.item, i, r),
                    { range: T.cursor(t + n.length), changes: r }
                  );
                }
                {
                  let e = wn(c, t, s);
                  return {
                    range: T.cursor(o + e.length + 1),
                    changes: { from: s.from, insert: e + t.lineBreak },
                  };
                }
              }
              if (l.node.name == `Blockquote` && u && s.from) {
                let e = i.lineAt(s.from - 1),
                  r = />\s*$/.exec(e.text);
                if (r && r.index == l.from) {
                  let i = t.changes([
                    { from: e.from + r.index, to: e.to },
                    { from: s.from + l.from, to: s.to },
                  ]);
                  return { range: n.map(i), changes: i };
                }
              }
              let d = [];
              l.node.name == `OrderedList` && bn(l.item, i, d);
              let f = l.item && l.item.from < s.from,
                p = ``;
              if (!f || /^[\s\d.)\-+*>]*/.exec(s.text)[0].length >= l.to)
                for (let e = 0, t = c.length - 1; e <= t; e++)
                  p +=
                    e == t && !f
                      ? c[e].marker(i, 1)
                      : c[e].blank(
                          e < t ? C(s.text, 4, c[e + 1].from) - p.length : null,
                        );
              let m = o;
              for (; m > s.from && /\s/.test(s.text.charAt(m - s.from - 1)); )
                m--;
              return (
                (p = xn(p, t)),
                Cn(l.node, t.doc) && (p = wn(c, t, s) + t.lineBreak + p),
                d.push({ from: m, to: o, insert: t.lineBreak + p }),
                { range: T.cursor(m + p.length + 1), changes: d }
              );
            });
          return (
            !a &&
            (n(t.update(o, { scrollIntoView: !0, userEvent: `input` })), !0)
          );
        }),
      (Fn = Pn()),
      (In = ({ state: e, dispatch: t }) => {
        let n = x(e),
          r = null,
          i = e.changeByRange((t) => {
            let i = t.from,
              { doc: a } = e;
            if (t.empty && K.isActiveAt(e, t.from)) {
              let t = a.lineAt(i),
                r = vn(Tn(n, i), a);
              if (r.length) {
                let n = r[r.length - 1],
                  a = n.to - n.spaceAfter.length + +!!n.spaceAfter;
                if (i - t.from > a && !/\S/.test(t.text.slice(a, i - t.from)))
                  return {
                    range: T.cursor(t.from + a),
                    changes: { from: t.from + a, to: i },
                  };
                if (
                  i - t.from == a &&
                  (!n.item ||
                    t.from <= n.item.from ||
                    !/\S/.test(t.text.slice(0, n.to)))
                ) {
                  let r = t.from + n.from;
                  if (
                    n.item &&
                    n.node.from < n.item.from &&
                    /\S/.test(t.text.slice(n.from, n.to))
                  ) {
                    let i = n.blank(C(t.text, 4, n.to) - C(t.text, 4, n.from));
                    return (
                      r == t.from && (i = xn(i, e)),
                      {
                        range: T.cursor(r + i.length),
                        changes: { from: r, to: t.from + n.to, insert: i },
                      }
                    );
                  }
                  if (r < i)
                    return { range: T.cursor(r), changes: { from: r, to: i } };
                }
              }
            }
            return (r = { range: t });
          });
        return (
          !r &&
          (t(e.update(i, { scrollIntoView: !0, userEvent: `delete` })), !0)
        );
      }),
      (Ln = [
        { key: `Enter`, run: Fn },
        { key: `Backspace`, run: In },
      ]),
      (Rn = je({ matchClosingTags: !1 })),
      (J = null),
      (zn =
        /code|horizontalrule|html|link|comment|processing|escape|entity|image|mark|url/i),
      (Bn = S.domEventHandlers({
        paste: (e, t) => {
          let { main: n } = t.state.selection;
          if (n.empty) return !1;
          let r = e.clipboardData?.getData(`text/plain`);
          if (
            !r ||
            !/^(https?:\/\/|mailto:|xmpp:|www\.)/.test(r) ||
            (/^www\./.test(r) && (r = `https://` + r),
            !K.isActiveAt(t.state, n.from, 1))
          )
            return !1;
          let i = x(t.state),
            a = !1;
          return (
            i.iterate({
              from: n.from,
              to: n.to,
              enter: (e) => {
                (e.from > n.from || zn.test(e.name)) && (a = !0);
              },
              leave: (e) => {
                e.to < n.to && (a = !0);
              },
            }),
            !a &&
              (t.dispatch({
                changes: [
                  { from: n.from, insert: `[` },
                  { from: n.to, insert: `](${r})` },
                ],
                userEvent: `input.paste`,
                scrollIntoView: !0,
              }),
              !0)
          );
        },
      })));
  }))();
}
function Hn(e) {
  let t = [];
  return (
    x(e).iterate({
      enter(n) {
        let r = n.name === `MathBlock`,
          i = n.name === `FencedCode` ? n.node.getChild(`CodeInfo`) : null,
          a =
            i != null && e.sliceDoc(i.from, i.to).split(/\s+/, 1)[0] === `math`;
        if (!r && n.name !== `MathInline` && !a) return;
        let o = e.sliceDoc(n.from, n.to),
          s,
          c;
        if (r || a) {
          let t = n.node.getChildren(r ? `MathContent` : `CodeText`);
          if (t.length === 0) return !1;
          ((c = t[t.length - 1].to - n.from),
            (s = t
              .map((t) => e.sliceDoc(t.from, t.to))
              .join(
                r
                  ? `
`
                  : ``,
              )));
        } else
          ((s = l(o)?.text),
            (c = o.length - (o.match(/^\$+/)?.[0].length ?? 2)));
        return (
          typeof s == `string` &&
            s.trim() !== `` &&
            t.push(
              w
                .replace({ block: r || a, widget: new Kn(s, r || a, o, c) })
                .range(n.from, n.to),
            ),
          !1
        );
      },
    }),
    w.set(t, !0)
  );
}
var Un, Wn, Gn, Kn;
function qn() {
  return (qn = e(() => {
    (Vn(),
      de(),
      D(),
      oe(),
      p(),
      t(),
      (Un = ve.define()),
      (Wn = E.define({
        create(e) {
          let t = Hn(e);
          return { focused: !1, allDecorations: t, decorations: t };
        },
        update(e, t) {
          let n = t.effects.find((e) => e.is(Un))?.value ?? e.focused,
            r =
              t.docChanged || x(t.startState) !== x(t.state)
                ? Hn(t.state)
                : e.allDecorations;
          if (r === e.allDecorations && !t.selection && n === e.focused)
            return e;
          let i = r;
          if (n)
            for (let e of t.state.selection.ranges)
              i = i.update({
                filterFrom: e.from,
                filterTo: e.to,
                filter: (t, n) =>
                  e.empty ? e.from < t || e.from > n : e.from >= n || e.to <= t,
              });
          return { focused: n, allDecorations: r, decorations: i };
        },
        provide: (e) => S.decorations.from(e, (e) => e.decorations),
      })),
      (Gn = [
        En({
          base: K,
          extensions: {
            defineNodes: [
              { name: `MathBlock`, block: !0 },
              `MathInline`,
              `MathContent`,
            ],
            parseBlock: [
              {
                name: `MathBlock`,
                before: `FencedCode`,
                parse(e, t) {
                  if (t.indent >= t.baseIndent + 4) return !1;
                  let n = h(null, t.text.slice(t.pos));
                  if (n == null) return !1;
                  let r = e.lineStart + t.pos,
                    i = t.baseIndent,
                    a = [];
                  for (
                    ;
                    e.nextLine() && !(t.text.trim() !== `` && t.baseIndent < i);

                  ) {
                    if (h(n, t.text.slice(t.basePos)) == null) {
                      e.nextLine();
                      break;
                    }
                    a.push(
                      e.elt(
                        `MathContent`,
                        e.lineStart + t.basePos,
                        e.lineStart + t.text.length,
                      ),
                    );
                  }
                  return (
                    e.addElement(e.elt(`MathBlock`, r, e.prevLineEnd(), a)),
                    !0
                  );
                },
                endLeaf(e, t) {
                  return (
                    t.indent < t.baseIndent + 4 &&
                    h(null, t.text.slice(t.pos)) != null
                  );
                },
              },
            ],
            parseInline: [
              {
                name: `MathInline`,
                before: `Escape`,
                parse(e, t, n) {
                  if (t !== 36 && t !== 92) return -1;
                  if (t === 36 && e.char(n - 1) === 36) {
                    let t = !1;
                    for (let r = n - 2; e.char(r) === 92; r--) t = !t;
                    if (!t) return -1;
                  }
                  let r = l(e.slice(n, e.end));
                  return r == null
                    ? -1
                    : e.addElement(e.elt(`MathInline`, n, n + r.raw.length));
                },
              },
            ],
          },
        }),
        Wn,
        S.focusChangeEffect.of((e, t) => Un.of(t)),
      ]),
      (Kn = class extends ce {
        text;
        display;
        raw;
        contentEndOffset;
        constructor(e, t, n, r) {
          (super(),
            (this.text = e),
            (this.display = t),
            (this.raw = n),
            (this.contentEndOffset = r));
        }
        eq(e) {
          return (
            this.text === e.text &&
            this.display === e.display &&
            this.raw === e.raw &&
            this.contentEndOffset === e.contentEndOffset
          );
        }
        toDOM(e) {
          let t = e.dom.ownerDocument.createElement(
            this.display ? `div` : `span`,
          );
          return (
            this.display && (t.className = `overflow-x-auto`),
            (t.textContent = this.raw),
            (t.dataset.mathSource = this.text),
            t.addEventListener(`mousedown`, (n) => {
              (n.preventDefault(),
                e.dispatch({
                  selection: { anchor: e.posAtDOM(t) + this.contentEndOffset },
                }),
                e.focus());
            }),
            o(
              async () => {
                let { default: e } = await import(`./katex-fb2359bfd034.js`);
                return { default: e };
              },
              __vite__mapDeps([0, 1, 2]),
              import.meta.url,
            )
              .then(({ default: n }) => {
                t.isConnected &&
                  ((t.innerHTML = n.renderToString(this.text, {
                    displayMode: this.display,
                    strict: `ignore`,
                    throwOnError: !1,
                  })),
                  e.requestMeasure());
              })
              .catch(() => {}),
            t
          );
        }
      }));
  }))();
}
function Jn(e) {
  return E.define({
    create: (t) => Yn(t, e),
    update: (t, n) => {
      if (n.docChanged) {
        let r = t.map(n.changes);
        return Zn(n) ? Yn(n.state, e, Xn(r)) : r;
      }
      return x(n.startState) === x(n.state) ? t : Yn(n.state, e, Xn(t));
    },
    provide: (e) => [
      S.decorations.from(e),
      S.atomicRanges.of((t) => t.state.field(e)),
    ],
  });
}
function Yn(e, t, n) {
  let r = [];
  return (
    x(e).iterate({
      enter: (i) => {
        if (i.name !== `FencedCode`)
          return i.type.is(`BlockContext`) ? void 0 : !1;
        if (i.node.getChildren(`CodeMark`).length !== 2) return !1;
        let a = i.node.getChild(`CodeInfo`);
        if (
          a == null ||
          e.doc.sliceString(a.from, a.to).split(/\s+/, 1)[0] !== `mermaid`
        )
          return !1;
        let o = e.doc.lineAt(i.from).from,
          s = e.doc.lineAt(i.to).to,
          c = i.node
            .getChildren(`CodeText`)
            .map((t) => e.doc.sliceString(t.from, t.to))
            .join(``),
          l = n?.get(o),
          u = l?.to === s && l.code === c ? l.id : $n++;
        return (
          r.push(w.replace({ block: !0, widget: new er(c, u, t) }).range(o, s)),
          !1
        );
      },
    }),
    w.set(r, !0)
  );
}
function Xn(e) {
  let t = new Map();
  for (let n = e.iter(); n.value != null; n.next()) {
    let e = n.value.spec.widget;
    e instanceof er && t.set(n.from, { code: e.code, id: e.id, to: n.to });
  }
  return t;
}
function Zn(e) {
  let t = !1;
  return (
    e.changes.iterChangedRanges((n, r, i, a) => {
      t ||= Qn(e.startState, n, r) || Qn(e.state, i, a);
    }),
    t
  );
}
function Qn(e, t, n) {
  let r = x(e);
  for (let e of [r.resolveInner(t, 1), r.resolveInner(n, -1)]) {
    if (e.name === `FencedCode`) return !0;
    for (let t = e.parent; t != null; t = t.parent)
      if (t.name === `FencedCode`) return !0;
  }
  let i = !1;
  return (
    r.iterate({
      from: e.doc.lineAt(t).from,
      to: e.doc.lineAt(n).to,
      enter: (e) =>
        e.name === `FencedCode`
          ? ((i = !0), !1)
          : e.type.is(`BlockContext`)
            ? void 0
            : !1,
    }),
    i
  );
}
var Y, $n, er;
function tr() {
  return (tr = e(() => {
    (de(),
      D(),
      oe(),
      (Y = new WeakMap()),
      ($n = 0),
      (er = class extends ce {
        code;
        id;
        render;
        constructor(e, t, n) {
          (super(), (this.code = e), (this.id = t), (this.render = n));
        }
        eq(e) {
          return this.code === e.code && this.id === e.id;
        }
        toDOM(e) {
          let t = e.dom.ownerDocument.createElement(`div`);
          t.className = `flow-root`;
          let n = this.render({ code: this.code, host: t, id: this.id }),
            r =
              typeof ResizeObserver > `u`
                ? null
                : new ResizeObserver(() => e.requestMeasure());
          return (
            r?.observe(t),
            Y.set(t, () => {
              (r?.disconnect(), n());
            }),
            queueMicrotask(() => e.requestMeasure()),
            t
          );
        }
        destroy(e) {
          (Y.get(e)?.(), Y.delete(e));
        }
      }));
  }))();
}
function nr({
  editorLifetimeSignal: e,
  currentFilePath: t,
  fileKind: n,
  onChange: r,
  openFileLink: i,
  onSave: a,
  onSelectionChange: o,
  onSelectionStart: s,
  originHostId: c,
  placeholderText: l,
  renderMermaidDiagram: u,
  searchMessages: d,
}) {
  let f = !1,
    p = !1,
    m = () => {
      queueMicrotask(() => {
        ((p = !1), !(e?.aborted || f) && o());
      });
    };
  return [
    Oe(),
    We(),
    ...Ye(d),
    _e(he, { fallback: !0 }),
    fe.of([...He, ...Ue]),
    S.lineWrapping,
    S.domEventHandlers({
      mousedown: (t, r) => {
        if (t.button !== 0) return !1;
        if (
          n === `markdown` &&
          t.detail < 2 &&
          r.state.selection.main.empty &&
          Re(t) === `new-tab`
        ) {
          let e = r.posAtCoords({ x: t.clientX, y: t.clientY });
          if (e != null && sr(r.state, e) != null) return !0;
        }
        return (
          s(),
          (p = !0),
          r.contentDOM.ownerDocument.addEventListener(`mouseup`, m, {
            once: !0,
            signal: e,
          }),
          !1
        );
      },
      click: (e, t) => {
        if (
          n !== `markdown` ||
          e.button !== 0 ||
          (e.shiftKey && Re(e) == null) ||
          e.detail > 1 ||
          !t.state.selection.main.empty
        )
          return !1;
        let r = t.posAtCoords({ x: e.clientX, y: e.clientY }),
          a = r == null ? null : sr(t.state, r);
        return a != null && i?.(a)
          ? (e.preventDefault(), !0)
          : a != null &&
              Be({
                event: e,
                href: a,
                initiator: `markdown_link_click`,
                originHostId: c,
              });
      },
      dblclick: (e, t) => {
        let n = t.posAtCoords({ x: e.clientX, y: e.clientY }, !1);
        if (n == null || t.state.wordAt(n) != null) return !1;
        let r = t.state.doc.lineAt(n),
          i = n - r.from;
        return /[\t ]/.test(r.text.slice(Math.max(0, i - 1), i + 1))
          ? (t.dispatch({ selection: T.cursor(n) }), !0)
          : !1;
      },
    }),
    S.updateListener.of((e) => {
      (e.docChanged && r(),
        e.focusChanged &&
          !e.view.hasFocus &&
          ((p = !1),
          e.view.contentDOM.ownerDocument.removeEventListener(`mouseup`, m)),
        !p &&
          (e.docChanged ||
            e.focusChanged ||
            e.geometryChanged ||
            e.selectionSet ||
            e.viewportChanged) &&
          o());
    }),
    le.define((e) => ({
      destroy: () => {
        ((f = !0),
          e.contentDOM.ownerDocument.removeEventListener(`mouseup`, m));
      },
    })),
    fe.of([{ key: `Mod-s`, run: () => (a(), !0) }]),
    ...(n === `markdown`
      ? [
          Gn,
          Er,
          ...(c === `local` ? [$.init(() => t)] : []),
          Ve,
          pr,
          Tr,
          ...(u == null ? [] : [Jn(u)]),
        ]
      : []),
    pe(l),
    Ke,
    mr,
  ];
}
function rr(e) {
  let t = e.doc.line(1).text.includes(`---`) ? i(e.sliceDoc()) : null,
    n = t && e.doc.length - t.body.length - 1;
  return {
    ranges:
      n == null
        ? w.none
        : w.set(w.replace({ block: !0 }).range(0, e.doc.lineAt(n).to)),
    entries: t?.entries ?? null,
  };
}
function ir(e, t) {
  if (!t.docChanged) return !1;
  let { changes: n, startState: r, state: i } = t,
    a = e.iter().to;
  if (!e.size) {
    let e = r.doc.line(1).to + 1,
      t = x(r).resolveInner(e, 1);
    a = t.name === `Document` ? e : t.to + 1;
  }
  if (n.touchesRange(0, a)) return !0;
  if (e.size) return !1;
  let o = !1;
  return (
    n.iterChanges((e, t, n, r, a) => {
      o =
        o ||
        /---|:/.test(a.toString()) ||
        /^-{3,}$/.test(i.doc.lineAt(n).text.trim()) ||
        /^-{3,}$/.test(i.doc.lineAt(r).text.trim());
    }),
    o
  );
}
function ar(e, t) {
  let i = [],
    o = x(e.state),
    s = e.state.field($, !1),
    c = [],
    l = new Map(),
    d = 0,
    f = 0;
  for (let p of e.visibleRanges)
    (o.iterate({
      from: d,
      to: p.from,
      enter: (t) => {
        t.to <= p.from &&
          t.to > f &&
          (t.name === `HTMLTag` || t.name === `HTMLBlock`) &&
          (or(e.state, t.from, t.to, c, l), (f = t.to));
      },
    }),
      o.iterate({
        from: p.from,
        to: p.to,
        enter: (d) => {
          if (d.name === `MathBlock` || d.name === `MathInline`) return !1;
          let m = d.name === `FencedCode` ? d.node.getChild(`CodeInfo`) : null;
          if (
            m != null &&
            e.state.sliceDoc(m.from, m.to).split(/\s+/, 1)[0] === `math`
          )
            return !1;
          if (d.name === `HTMLTag` || d.name === `HTMLBlock`) {
            d.to > f && (or(e.state, d.from, d.to, c, l), (f = d.to));
            return;
          }
          if (d.name === `Entity` || (d.name === `Image` && s)) {
            let l = e.state.doc.sliceString(d.from, d.to);
            if (
              l.includes(`
`)
            )
              return;
            let f = d.name === `Image` ? new a() : void 0;
            if (f != null && d.node.getChild(`URL`) == null) {
              let n = t.get(o);
              if (n == null) {
                try {
                  let t = e.state.doc.sliceString(0, fr);
                  f.blockTokens(
                    t.length < e.state.doc.length
                      ? t.slice(
                          0,
                          t.lastIndexOf(`
`) + 1,
                        )
                      : t,
                  );
                } catch {}
                t.set(o, f.tokens.links);
              } else f.tokens.links = n;
            }
            let p = f?.inlineTokens(l)[0],
              m =
                p?.type === `image` && typeof p.href == `string`
                  ? Le(p.href)
                  : void 0,
              h =
                p?.type === `image` && typeof p.title == `string`
                  ? Le(p.title)
                  : void 0,
              g =
                m == null || m.startsWith(`\\`) || s == null
                  ? void 0
                  : u(s, m)?.path,
              _ = Le(
                p?.type === `image` && p.tokens != null
                  ? new n().parseInline(p.tokens, new r())
                  : l,
              );
            if (
              _ === l ||
              /[\t\n\v\f\r\u0085\u2028\u2029]/.test(_) ||
              c.length > 0 ||
              (d.name === `Image` &&
                (g == null ||
                  /^[\\/]{2}/.test(g) ||
                  /[\uD800-\uDFFF]/u.test(g)))
            )
              return;
            for (let t = d.node.parent; t != null; t = t.parent) {
              if (
                t.name === `Image` ||
                (t.name === `Link` &&
                  (t.getChild(`URL`) == null ||
                    t.getChild(`LinkTitle`) != null)) ||
                (e.hasFocus &&
                  (t.name === `Emphasis` ||
                    t.name === `StrongEmphasis` ||
                    t.name === `Strikethrough` ||
                    t.name === `Link`) &&
                  e.state.selection.ranges.some(
                    (e) => e.from < t.to && e.to > t.from,
                  ))
              )
                return;
              let n = t.getChild(`HeaderMark`);
              if (
                e.hasFocus &&
                n != null &&
                e.state.selection.ranges.some((t) => {
                  if (t.empty) {
                    let r =
                      e.state.doc.sliceString(n.to, n.to + 1) === ` `
                        ? n.to + 1
                        : n.to;
                    return t.from >= n.from && t.from <= r;
                  }
                  return t.from < n.to && t.to > n.from;
                })
              )
                return;
            }
            return e.hasFocus &&
              e.state.selection.ranges.some((e) =>
                e.empty
                  ? e.from >= d.from && e.from <= d.to
                  : e.from < d.to && e.to > d.from,
              )
              ? void 0
              : (i.push(
                  w.replace({ widget: new Cr(_, g, h) }).range(d.from, d.to),
                ),
                !1);
          }
          let h = d.node.parent,
            g = null;
          if (
            (d.name === `Blockquote` && h?.name !== `Blockquote`
              ? (g = hr)
              : (d.name === `BulletList` || d.name === `OrderedList`) &&
                h?.name !== `ListItem` &&
                (g = _r),
            g != null)
          ) {
            let t = e.state.doc.lineAt(Math.max(d.from, p.from)).number,
              n = e.state.doc.lineAt(Math.min(d.to, p.to)).number;
            for (let r = t; r <= n; r += 1)
              i.push(g.range(e.state.doc.line(r).from));
            return;
          }
          if (d.name === `HorizontalRule`) {
            i.push(
              gr.range(e.state.doc.lineAt(d.from).from),
              X.range(d.from, d.to),
            );
            return;
          }
          if (d.name === `QuoteMark`) {
            let t = 0;
            for (let e = h; e != null; e = e.parent)
              e.name === `Blockquote` && (t += 1);
            if (t > 1) return;
            i.push(
              X.range(
                d.from,
                /[\t ]/.test(e.state.doc.sliceString(d.to, d.to + 1))
                  ? d.to + 1
                  : d.to,
              ),
            );
            return;
          }
          if (d.name === `TableHeader` || d.name === `TableRow`) {
            i.push(
              w
                .line({
                  class:
                    d.name === `TableHeader`
                      ? `cm-markdown-table-row cm-markdown-table-header`
                      : `cm-markdown-table-row`,
                })
                .range(e.state.doc.lineAt(d.from).from),
            );
            return;
          }
          if (d.name === `TableCell`) {
            i.push(
              w.mark({ class: `cm-markdown-table-cell` }).range(d.from, d.to),
            );
            return;
          }
          if (d.name === `TableDelimiter`) {
            (h?.name === `Table` &&
              i.push(
                w
                  .line({ class: `cm-markdown-table-separator` })
                  .range(e.state.doc.lineAt(d.from).from),
              ),
              i.push(X.range(d.from, d.to)));
            return;
          }
          if (
            d.name === `FencedCode` &&
            d.node.getChildren(`CodeMark`).length === 2
          ) {
            lr(e, d.from, d.to, d.node.getChild(`CodeInfo`), p.from, p.to, i);
            return;
          }
          if (
            h == null ||
            !dr(d.name, h.name) ||
            (h.name === `Link` &&
              (h.getChild(`URL`) == null || h.getChild(`LinkTitle`) != null))
          )
            return;
          let _ =
            d.name === `HeaderMark` &&
            e.state.doc.sliceString(d.to, d.to + 1) === ` `
              ? d.to + 1
              : d.to;
          (e.hasFocus &&
            e.state.selection.ranges.some((e) =>
              d.name === `HeaderMark`
                ? e.empty
                  ? e.from >= d.from && e.from <= _
                  : e.from < d.to && e.to > d.from
                : e.from < h.to && e.to > h.from,
            )) ||
            i.push(X.range(d.from, _));
        },
      }),
      (d = p.to));
  return w.set(i, !0);
}
function or(e, t, n, r, i) {
  let o = e.doc.sliceString(t, n);
  for (let e of a.lexInline(o)) {
    if (e.type !== `html`) continue;
    let t = e.raw.match(vr)?.[1];
    if (t == null) continue;
    let n = t.toLowerCase(),
      a = e.raw.startsWith(`</`),
      o = br.find((e) => i.has(e));
    if (
      o === `plaintext` ||
      (o != null && (!a || n !== o)) ||
      (!a && n === `form` && i.has(`form`))
    )
      continue;
    let s = i.has(`select`),
      c = a && i.has(n) ? r.lastIndexOf(n) : -1;
    if (!a) {
      let e = Sr.get(n) ?? [];
      n === `optgroup` && !s
        ? (e = Sr.get(`option`) ?? [])
        : (n === `rb` || n === `rp` || n === `rt` || n === `rtc`) &&
          !i.has(`ruby`) &&
          (e = []);
      for (let t of e)
        if (i.has(t)) {
          let e = r.lastIndexOf(t);
          c = c === -1 ? e : Math.min(c, e);
        }
      if (xr.has(n) && i.has(`p`)) {
        let e = r.lastIndexOf(`p`);
        c = c === -1 ? e : Math.min(c, e);
      }
      if (s && (n === `input` || n === `keygen` || n === `textarea`)) {
        let e = r.lastIndexOf(`select`);
        c = c === -1 ? e : Math.min(c, e);
      }
    }
    if (c !== -1)
      for (let e of r.splice(c)) {
        let t = i.get(e);
        t === 1 ? i.delete(e) : t != null && i.set(e, t - 1);
      }
    (a || n !== `select` || !s) &&
      !a &&
      !e.raw.endsWith(`/>`) &&
      !yr.has(n) &&
      (r.push(n), i.set(n, (i.get(n) ?? 0) + 1));
  }
}
function sr(e, t) {
  let n = x(e).resolveInner(t, 1);
  for (;;) {
    if (n.name === `URL`)
      return cr(
        e.doc.sliceString(n.from, n.to),
        n.parent?.name === `Autolink` ? `autolink` : `inline`,
      );
    if (n.name === `Link` || n.name === `Autolink`) {
      let t = n.getChild(`URL`);
      return t == null
        ? null
        : cr(
            e.doc.sliceString(t.from, t.to),
            n.name === `Autolink` ? `autolink` : `inline`,
          );
    }
    if (n.parent == null) return null;
    n = n.parent;
  }
}
function cr(e, t) {
  let n = a.lexInline(t === `autolink` ? `<${e}>` : `[link](${e})`)[0];
  if (n?.type !== `link` || typeof n.href != `string`) return null;
  let r = Le(n.href);
  return Pe(r) == null ? null : r;
}
function lr(e, t, n, r, i, a, o) {
  let s = e.state.doc.lineAt(t),
    c = e.state.doc.lineAt(n);
  if (c.number <= s.number) return;
  let l = e.state.doc.lineAt(i).number,
    u = e.state.doc.lineAt(a).number;
  (s.number >= l &&
    s.number <= u &&
    (o.push(X.range(s.from, s.to)), ur(e, s.number, !0, !1, r, o)),
    c.number >= l &&
      c.number <= u &&
      (o.push(X.range(c.from, c.to)), ur(e, c.number, !1, !0, null, o)));
  for (
    let t = Math.max(s.number + 1, l);
    t <= Math.min(c.number - 1, u);
    t += 1
  )
    ur(e, t, !1, !1, null, o);
}
function ur(e, t, n, r, i, a) {
  a.push(
    w
      .line({
        class: [
          `cm-markdown-code-line`,
          n ? `cm-markdown-code-line-first` : ``,
          r ? `cm-markdown-code-line-last` : ``,
        ]
          .filter((e) => e.length > 0)
          .join(` `),
        attributes:
          n && i != null
            ? { "data-language": e.state.doc.sliceString(i.from, i.to) }
            : void 0,
      })
      .range(e.state.doc.line(t).from),
  );
}
function dr(e, t) {
  return (
    e === `HeaderMark` ||
    e === `EmphasisMark` ||
    e === `StrikethroughMark` ||
    (e === `CodeMark` && t === `InlineCode`) ||
    ((e === `LinkMark` || e === `URL`) && t === `Link`) ||
    (e === `LinkMark` && t === `Autolink`)
  );
}
var fr, pr, mr, X, hr, gr, _r, vr, yr, br, xr, Z, Q, Sr, Cr, wr, $, Tr, Er;
function Dr() {
  return (Dr = e(() => {
    (qe(),
      de(),
      D(),
      oe(),
      re(),
      d(),
      ze(),
      Je(),
      Fe(),
      Ie(),
      m(),
      f(),
      qn(),
      tr(),
      Ge(),
      s(),
      (fr = 131072),
      (pr = _e(
        we.define([
          { tag: [b.link, b.url], cursor: `var(--cursor-interaction)` },
        ]),
      )),
      (mr = S.theme({
        "&": {
          "--file-editor-font-size": `var(--codex-chat-font-size)`,
          "--file-editor-padding": `0 var(--padding-toolbar) calc(var(--spacing) * 16)`,
        },
        ".cm-content": { minInlineSize: `0` },
        ".cm-activeLine": { backgroundColor: `transparent` },
        ".cm-cursor": { borderLeftWidth: `2px` },
        ".cm-line .cm-selection-edit-pending, .cm-line .cm-selection-edit-review":
          {
            boxDecorationBreak: `clone`,
            paddingBlock: `3px`,
            WebkitBoxDecorationBreak: `clone`,
          },
        ".cm-line .cm-selection-edit-pending": {
          backgroundColor: `color-mix(in srgb, var(--color-chart-purple) 32%, transparent)`,
          borderRadius: `2px`,
        },
        ".cm-line .cm-selection-edit-review": {
          backgroundColor: `var(--color-codex-diff-deleted)`,
        },
        ".cm-selection-edit-review-widget": {
          padding: `calc(var(--spacing) * 2) var(--padding-toolbar) calc(var(--spacing) * 3)`,
        },
        ".cm-markdown-code-line": {
          boxSizing: `border-box`,
          backgroundColor: `color-mix(in srgb, var(--color-background-secondary-soft-alpha) 10%, transparent)`,
          fontFamily: `var(--font-code-family)`,
          fontSize: `var(--codex-chat-code-font-size)`,
          paddingInline: `calc(var(--spacing) * 3)`,
        },
        ".cm-markdown-code-line span": { backgroundColor: `transparent` },
        ".cm-markdown-code-line-first": {
          position: `relative`,
          borderStartStartRadius: `var(--radius-lg)`,
          borderStartEndRadius: `var(--radius-lg)`,
          paddingInlineEnd: `calc(var(--spacing) * 16)`,
        },
        ".cm-markdown-code-line-first::after": {
          position: `absolute`,
          insetBlockStart: `calc(var(--spacing) * 2)`,
          insetInlineEnd: `calc(var(--spacing) * 3)`,
          color: `var(--color-text-secondary)`,
          content: `attr(data-language)`,
          fontFamily: `var(--font-ui-family)`,
          fontSize: `var(--text-xs)`,
        },
        ".cm-markdown-code-line-last": {
          borderEndStartRadius: `var(--radius-lg)`,
          borderEndEndRadius: `var(--radius-lg)`,
        },
        ".cm-line.cm-markdown-list-item": {
          paddingInlineStart: `calc(var(--spacing) * 3)`,
        },
        ".cm-line.cm-markdown-blockquote": {
          borderInlineStart: `4px solid var(--color-border)`,
          paddingInlineStart: `calc(var(--spacing) * 3)`,
        },
        ".cm-line.cm-markdown-horizontal-rule": {
          background: `linear-gradient(var(--color-border-strong), var(--color-border-strong)) center / 100% 1px no-repeat`,
        },
        ".cm-line.cm-markdown-table-row": { display: `flex`, padding: `0` },
        ".cm-line.cm-markdown-table-row:not(.cm-markdown-table-header)": {
          borderBlockStart: `1px solid var(--color-border-subtle)`,
        },
        ".cm-markdown-table-cell": {
          flex: `1 1 0`,
          minInlineSize: `0`,
          overflowWrap: `anywhere`,
          padding: `calc(var(--spacing) * 2) calc(var(--spacing) * 3)`,
        },
        ".cm-markdown-table-header .cm-markdown-table-cell": {
          fontWeight: `600`,
        },
        ".cm-markdown-table-row .cm-widgetBuffer": { display: `none` },
        ".cm-line.cm-markdown-table-separator": {
          fontSize: `0`,
          lineHeight: `0`,
          padding: `0`,
        },
      })),
      (X = w.replace({})),
      (hr = w.line({ class: `cm-markdown-blockquote` })),
      (gr = w.line({ class: `cm-markdown-horizontal-rule` })),
      (_r = w.line({ class: `cm-markdown-list-item` })),
      (vr = /^<\/?([a-z][a-z\d:-]*)(?=[\s/>])/i),
      (yr = new Set([
        `area`,
        `base`,
        `basefont`,
        `bgsound`,
        `br`,
        `col`,
        `embed`,
        `hr`,
        `img`,
        `image`,
        `input`,
        `keygen`,
        `link`,
        `meta`,
        `param`,
        `source`,
        `track`,
        `wbr`,
      ])),
      (br = [
        `iframe`,
        `noembed`,
        `noframes`,
        `noscript`,
        `plaintext`,
        `script`,
        `style`,
        `textarea`,
        `title`,
        `xmp`,
      ]),
      (xr = new Set(
        `address.article.aside.blockquote.center.dd.details.dialog.dir.div.dl.dt.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.hr.li.listing.main.menu.nav.ol.p.plaintext.pre.search.section.summary.table.ul.xmp`.split(
          `.`,
        ),
      )),
      (Z = [`h1`, `h2`, `h3`, `h4`, `h5`, `h6`]),
      (Q = [
        `dd`,
        `dt`,
        `li`,
        `optgroup`,
        `option`,
        `p`,
        `rb`,
        `rp`,
        `rt`,
        `rtc`,
      ]),
      (Sr = new Map([
        [`button`, [`button`]],
        [`dd`, [`dd`, `dt`]],
        [`dt`, [`dd`, `dt`]],
        [`h1`, Z],
        [`h2`, Z],
        [`h3`, Z],
        [`h4`, Z],
        [`h5`, Z],
        [`h6`, Z],
        [`li`, [`li`]],
        [`optgroup`, [`option`, `optgroup`]],
        [`option`, [`option`]],
        [`rb`, Q],
        [`rp`, Q.slice(0, -1)],
        [`rt`, Q.slice(0, -1)],
        [`rtc`, Q],
        [`select`, [`select`]],
        [`tbody`, [`thead`, `tbody`]],
        [`td`, [`td`, `th`]],
        [`thead`, [`tbody`, `tfoot`]],
        [`tfoot`, [`thead`, `tbody`]],
        [`th`, [`td`, `th`]],
        [`tr`, [`tr`]],
      ])),
      (Cr = class extends ce {
        text;
        path;
        title;
        constructor(e, t, n) {
          (super(), (this.text = e), (this.path = t), (this.title = n));
        }
        eq(e) {
          return (
            this.text === e.text &&
            this.path === e.path &&
            this.title === e.title
          );
        }
        ignoreEvent() {
          return !1;
        }
        toDOM(e) {
          if (this.path != null) {
            let t = e.dom.ownerDocument.createElement(`img`);
            return (
              (t.alt = this.text),
              this.title != null && (t.title = this.title),
              (t.className = `max-w-full`),
              (t.onload = () => e.requestMeasure()),
              (t.src = c(this.path)),
              t
            );
          }
          let t = e.dom.ownerDocument.createElement(`span`);
          return ((t.textContent = this.text), t);
        }
      }),
      (wr = ve.define()),
      ($ = E.define({
        create: () => void 0,
        update: (e, t) => t.effects.find((e) => e.is(wr))?.value ?? e,
      })),
      (Tr = le.fromClass(
        class {
          decorations;
          imageReferences = new WeakMap();
          constructor(e) {
            this.decorations = ar(e, this.imageReferences);
          }
          update(e) {
            (e.docChanged ||
              e.focusChanged ||
              e.selectionSet ||
              e.viewportChanged ||
              e.startState.field($, !1) !== e.state.field($, !1) ||
              x(e.startState) !== x(e.state)) &&
              (this.decorations = ar(e.view, this.imageReferences));
          }
        },
        { decorations: (e) => e.decorations },
      )),
      (Er = E.define({
        create: rr,
        update: ({ ranges: e, entries: t }, n) =>
          ir(e, n) ? rr(n.state) : { ranges: e.map(n.changes), entries: t },
        provide: (e) => [
          S.decorations.compute([e, `selection`], (t) =>
            t.selection.main.empty ||
            t.selection.main.from >= t.field(e).ranges.iter().to
              ? t.field(e).ranges
              : w.none,
          ),
          S.atomicRanges.of((t) => t.state.field(e).ranges),
        ],
      })));
  }))();
}
export { wr as i, nr as n, Dr as r, Er as t };
//# sourceMappingURL=text-file-editor-extensions-ed65cc323b6a.js.map
