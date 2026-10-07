import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $9t as t,
  CY as n,
  EY as r,
  Fen as i,
  Hen as a,
  IJ as o,
  IT as s,
  LJ as c,
  M9t as l,
  OX as u,
  OY as d,
  P9t as f,
  R9t as p,
  RJ as ee,
  Ren as te,
  SY as ne,
  TY as re,
  W9t as m,
  _X as ie,
  aJ as ae,
  bJ as oe,
  bY as se,
  cfn as ce,
  eln as le,
  gX as ue,
  hX as de,
  iJ as fe,
  j9t as h,
  kX as pe,
  sen as me,
  sfn as he,
  xJ as ge,
  z9t as _e,
} from "./app-shared-122c56612a72.js";
import {
  $1 as ve,
  A1 as ye,
  C0 as g,
  D0 as _,
  E0 as v,
  H1 as be,
  K1 as xe,
  M1 as Se,
  N1 as Ce,
  P1 as we,
  S0 as y,
  T0 as b,
  c0 as Te,
  e0 as Ee,
  eyn as De,
  j1 as Oe,
  k1 as ke,
  m0 as Ae,
  n0 as je,
  t0 as Me,
  tyn as Ne,
  u0 as Pe,
  v0 as Fe,
  w0 as x,
} from "./app-initial-69cd8dbddec5.js";
import { n as Ie, t as Le } from "./writing-block-theme-61c0ed2a12ed.js";
import {
  n as Re,
  t as ze,
} from "./writing-block-editor-styles-90146127a9c9.js";
function Be(e) {
  let t = (0, S.c)(20),
    {
      actions: n,
      editorView: r,
      labels: i,
      onEditLink: a,
      ranges: o,
      renderAction: s,
      trailingActions: c,
    } = e,
    l;
  t[0] === n
    ? (l = t[1])
    : ((l = n === void 0 ? [`bold`, `italic`, `code`, `link`] : n),
      (t[0] = n),
      (t[1] = l));
  let u = l;
  if (r.isDestroyed) return null;
  let d = o ?? r.state.selection.ranges;
  if (d.every(Ve)) return null;
  let f;
  if (
    t[2] !== u ||
    t[3] !== r ||
    t[4] !== i ||
    t[5] !== a ||
    t[6] !== o ||
    t[7] !== s ||
    t[8] !== d
  ) {
    let e;
    (t[10] !== r ||
    t[11] !== i ||
    t[12] !== a ||
    t[13] !== o ||
    t[14] !== s ||
    t[15] !== d
      ? ((e = (e) => {
          let t = i[e],
            n = r.state.schema.marks[Ge[e]];
          if (n == null || t == null) return null;
          let c = d.some((e) => {
            let { $from: t, $to: i } = e;
            return r.state.doc.rangeHasMark(t.pos, i.pos, n);
          });
          if (e === `bold` || e === `italic`) {
            let e = !1,
              t = !0;
            for (let { $from: i, $to: a } of d)
              r.state.doc.nodesBetween(i.pos, a.pos, (r, o) => {
                r.text?.slice(Math.max(0, i.pos - o), a.pos - o)?.trim() &&
                  ((e = !0), n.isInSet(r.marks) || (t = !1));
              });
            c = e && t;
          }
          return (0, C.jsx)(
            We.Fragment,
            {
              children: s({
                action: e,
                isActive: c,
                label: t,
                markType: n,
                onClick: () => {
                  if (e === `link`) {
                    a();
                    return;
                  }
                  (e === `code`
                    ? ge(r.state, r.dispatch, o)
                    : o == null
                      ? ue(r.state, r.dispatch, n)
                      : ie(r.state, r.dispatch, n, d),
                    r.focus());
                },
              }),
            },
            e,
          );
        }),
        (t[10] = r),
        (t[11] = i),
        (t[12] = a),
        (t[13] = o),
        (t[14] = s),
        (t[15] = d),
        (t[16] = e))
      : (e = t[16]),
      (f = u.map(e)),
      (t[2] = u),
      (t[3] = r),
      (t[4] = i),
      (t[5] = a),
      (t[6] = o),
      (t[7] = s),
      (t[8] = d),
      (t[9] = f));
  } else f = t[9];
  let p;
  return (
    t[17] !== f || t[18] !== c
      ? ((p = (0, C.jsxs)(C.Fragment, { children: [f, c] })),
        (t[17] = f),
        (t[18] = c),
        (t[19] = p))
      : (p = t[19]),
    p
  );
}
function Ve(e) {
  let { $from: t, $to: n } = e;
  return t.pos === n.pos;
}
function He(e) {
  let t = (0, S.c)(6),
    { editorView: i, labels: a, renderMenu: o } = e;
  if (i.isDestroyed) return null;
  let s;
  if (t[0] !== i || t[1] !== a || t[2] !== o) {
    let e = Oe(i.state.selection),
      c = i.state.schema.nodes.task_list_item;
    ((s = o({
      activeStyle: e,
      options: [...n, ...(c == null ? [] : [`checklist`])].map((t) => ({
        isActive: t === e,
        label: a[t],
        onSelect: () => {
          (t === `checklist` ? r(i) : se(i, t), i.focus());
        },
        style: t,
      })),
    })),
      (t[0] = i),
      (t[1] = a),
      (t[2] = o),
      (t[3] = s));
  } else s = t[3];
  let c;
  return (
    t[4] === s
      ? (c = t[5])
      : ((c = (0, C.jsx)(C.Fragment, { children: s })), (t[4] = s), (t[5] = c)),
    c
  );
}
function Ue(e) {
  if (e == null) return null;
  let t = e.$from.doc,
    n = t.type.schema.marks.link;
  if (n == null) return null;
  let r =
    n.isInSet(e.$from.marks()) ?? n.isInSet(e.$from.nodeAfter?.marks ?? []);
  if (r == null || typeof r.attrs.href != `string`) return null;
  if (!e.empty) {
    let i = !0;
    if (
      (t.nodesBetween(e.from, e.to, (e) => {
        e.isText && n.isInSet(e.marks)?.attrs.href !== r.attrs.href && (i = !1);
      }),
      !i)
    )
      return null;
  }
  let i = e.from,
    a = e.to;
  for (
    ;
    i > 0 &&
    n.isInSet(t.resolve(i).nodeBefore?.marks ?? [])?.attrs.href ===
      r.attrs.href;

  )
    --i;
  for (
    ;
    a < t.content.size &&
    n.isInSet(t.resolve(a).nodeAfter?.marks ?? [])?.attrs.href === r.attrs.href;

  )
    a += 1;
  return i === a ? null : { from: i, href: r.attrs.href, to: a };
}
var S, We, C, Ge;
function w() {
  return (w = e(() => {
    ((S = he()),
      d(),
      ne(),
      re(),
      oe(),
      de(),
      (We = ce()),
      Se(),
      (C = le()),
      (Ge = {
        bold: `strong`,
        italic: `em`,
        underline: `underline`,
        strikethrough: `strikethrough`,
        code: `code`,
        link: `link`,
      }));
  }))();
}
function Ke(e, t, n) {
  let r = e.editorView;
  if (t?.key == null || r == null || r.isDestroyed) return null;
  let i = E.getState(r.state);
  return i?.key === t.key
    ? null
    : v().serialize(i?.committedDoc ?? r.state.doc) === n
      ? `unchanged`
      : `changed`;
}
function qe({
  getExternalContentUpdate: e,
  getTransactionFollowup: t,
  onBeforeExternalContentUpdate: n,
  onChange: r,
  proseMirrorStore: i,
  ...a
}) {
  let o = a.pmu ?? v(a.pmuOptions),
    s = [
      ...a.pluginStack,
      new p({
        key: E,
        state: {
          init: (t, n) => ({ key: e?.()?.key ?? null, committedDoc: n.doc }),
          apply(e, t) {
            let n = e.getMeta(E);
            return n != null ||
              (e.docChanged && !e.getMeta(`writingBlockSkipSerialize`)) ||
              e.getMeta(`writingBlockSkipSerialize`) === !1
              ? { key: n ?? t.key, committedDoc: e.doc }
              : t;
          },
        },
      }),
    ],
    c = i?.restoreStateFromProps({ schema: o.schema(), plugins: s }),
    l = null,
    u = !1,
    d = y({
      ...a,
      markdown: c == null ? a.markdown : o.serialize(c.doc),
      pluginStack: s,
      pmu: o,
      pmuOptions: void 0,
      getTransactionFollowup(e, n) {
        let r = t?.(e, n) ?? null;
        return l == null
          ? r
          : (r ?? n.tr).setMeta(`addToHistory`, !1).setMeta(x, !1);
      },
      onChange(e) {
        l ?? r?.(e);
      },
    }),
    f = d.view.props.dispatchTransaction;
  return (
    f != null &&
      d.view.setProps({
        dispatchTransaction(e) {
          ((u || l != null) && e.setMeta(T, !0),
            l === `reset` && e.setMeta(`addToHistory`, !1),
            f.call(d.view, e));
        },
      }),
    c != null && d.view.updateState(c),
    {
      ...d,
      setMarkdown(t) {
        let r = e?.();
        if (r?.key == null) {
          u = !0;
          try {
            return d.setMarkdown(t);
          } finally {
            u = !1;
          }
        }
        if (E.getState(d.view.state)?.key === r.key) return !1;
        l = `reset`;
        try {
          (n?.(d.view), (l = `apply`));
          let e = o.parse(t),
            i = d.getMarkdown() !== o.serialize(e);
          return (
            i &&
              d.view.dispatch(
                pe(
                  d.view.state.tr.replaceWith(
                    0,
                    d.view.state.doc.content.size,
                    e.content,
                  ),
                ).setMeta(x, !0),
              ),
            d.view.dispatch(
              d.view.state.tr.setMeta(E, r.key).setMeta(`addToHistory`, !1),
            ),
            i
          );
        } finally {
          l = null;
        }
      },
    }
  );
}
var T, E;
function D() {
  return (D = e(() => {
    (g(),
      _(),
      u(),
      b(),
      m(),
      (T = `writingBlockSourceUpdate`),
      (E = new _e(`writingBlockAppliedExternalContentUpdate`)));
  }))();
}
function Je(e, t) {
  let n = {
    selected: [],
    deletions: [],
    isComplete: !0,
    previousDoc: e,
    selectedDoc: t,
    remaining: B,
    signatures: new WeakMap(),
  };
  return (
    z(M(e, 0), M(t, 0), n, 0),
    {
      selected: rt(n.selected),
      deletions: it(n.deletions),
      isComplete: n.isComplete,
    }
  );
}
function Ye(e) {
  return Object.fromEntries(
    Object.entries(e).filter(([e]) => e !== `start` && e !== `end`),
  );
}
function O(e) {
  return {
    type: e.type.name,
    attrs: Ye(e.attrs),
    marks: e.marks
      .filter((e) => e.type.name !== `startend`)
      .map((e) => ({ type: e.type.name, attrs: Ye(e.attrs) })),
  };
}
function k(e) {
  let t = [];
  return (
    e.forEach((e) => t.push(k(e))),
    { ...O(e), text: e.text, children: t }
  );
}
function A(e, t) {
  let n = t.signatures.get(e);
  if (n != null) return n;
  let r = JSON.stringify(k(e));
  return (t.signatures.set(e, r), r);
}
function j(e, t) {
  let n = [];
  return (
    e.forEach((e) => n.push(A(e, t))),
    n.join(`
`)
  );
}
function M(e, t) {
  let n = [];
  return (e.forEach((e, r) => n.push({ node: e, from: t + r })), n);
}
function Xe(e, t) {
  return t > e.remaining
    ? ((e.remaining = 0), (e.isComplete = !1), !1)
    : ((e.remaining -= t), !0);
}
function N(e, t, n) {
  t < n && e.push({ from: t, to: n });
}
function Ze(e, t, n = !1) {
  let r = e.deletions.at(-1);
  r?.position !== t || r.nextMatchEnd != null
    ? e.deletions.push({
        position: t,
        nextMatchEnd: null,
        ...(n ? { breaksWordRun: !0 } : {}),
      })
    : n && (r.breaksWordRun = !0);
}
function Qe(e, t) {
  for (let n = e.deletions.length - 1; n >= 0; n--) {
    let r = e.deletions[n];
    if (r.nextMatchEnd != null) break;
    r.position < t && (r.nextMatchEnd = t);
  }
}
function $e(e) {
  if (e.isText) return /\S/u.test(e.text ?? ``);
  if (e.isAtom) return !0;
  let t = !1;
  return (
    e.descendants(
      (e) => !t && ((t = e.isText ? /\S/u.test(e.text ?? ``) : e.isAtom), !t),
    ),
    t
  );
}
function P(e, t) {
  let n = ``,
    r = [t];
  return (
    e.forEach((e, i) => {
      if (e.isText) {
        let a = e.text ?? ``;
        n += a;
        for (let e = 1; e <= a.length; e++) r.push(t + i + e);
      } else ((n += `￼`), r.push(t + i + e.nodeSize));
    }),
    { text: n, positions: r, fragment: (n, r) => e.content.cut(n - t, r - t) }
  );
}
function F(e, t, n) {
  let r = ``,
    i = [],
    a = (e, t, n) => {
      (i.length === 0
        ? i.push(t)
        : i.at(-1) !== t &&
          ((r += `
`),
          i.push(t)),
        (r += e));
      for (let r = 1; r <= e.length; r++) i.push(r === e.length ? n : t + r);
    },
    o = ({ node: e, from: t }, n) => {
      if (n >= U) return !1;
      if (e.isText) a(e.text ?? ``, t, t + e.nodeSize);
      else if (e.isInline || e.isLeaf) a(`￼`, t, t + e.nodeSize);
      else if (e.childCount === 0)
        a(
          `
`,
          t,
          t + e.nodeSize,
        );
      else return M(e, t + 1).every((e) => o(e, n + 1));
      return !0;
    };
  return e.every((e) => o(e, n))
    ? { text: r, positions: i, fragment: (e, n) => t.slice(e, n, !0).content }
    : null;
}
function I(e) {
  let t = [],
    n = 0,
    r = a(e, e, W);
  if (r == null) return null;
  for (let i of r) {
    let r = i.value.trim();
    if (r.length > 0) {
      let i = e.indexOf(r, n);
      if (i < n) return null;
      ((n = i + r.length), t.push({ from: i, to: n }));
    }
  }
  return t;
}
function L({ node: e, from: t }, n) {
  if (n >= U) return null;
  if (e.isTextblock) {
    if (e.content.size > V) return null;
    let n = P(e, t + 1),
      r = I(n.text)?.[0];
    return r == null ? null : n.positions[r.to];
  }
  if (e.isAtom) return $e(e) ? t + e.nodeSize : null;
  let r = null;
  return (
    e.forEach((e, i) => {
      r ??= L({ node: e, from: t + 1 + i }, n + 1);
    }),
    r
  );
}
function et(e, t, n) {
  if (e.node.content.size + t.node.content.size > V) {
    n.isComplete = !1;
    return;
  }
  R(P(e.node, e.from + 1), P(t.node, t.from + 1), n);
}
function R(e, t, n) {
  let r = I(e.text),
    i = I(t.text);
  if (r == null || i == null) {
    n.isComplete = !1;
    return;
  }
  if (!Xe(n, r.length + i.length)) return;
  let o = a(e.text, t.text, W);
  if (o == null) {
    n.isComplete = !1;
    return;
  }
  let s = (r, i, a, o) => {
      let s = e.positions[r],
        c = e.positions[i],
        l = t.positions[a],
        u = t.positions[o];
      j(e.fragment(s, c), n) !== j(t.fragment(l, u), n) &&
        (N(n.selected, l, u),
        /\S/u.test(e.text.slice(r, i)) &&
          !/\S/u.test(t.text.slice(a, o)) &&
          Ze(n, l, /[\p{L}\p{N}]/u.test(e.text.slice(r, i))));
    },
    c = (n, r, i, a) => {
      let o = 0,
        c = 0,
        l = Math.min(r - n, a - i);
      for (
        ;
        o < l && e.text[n + o] === t.text[i + o] && /\s/u.test(e.text[n + o]);

      )
        o++;
      for (
        ;
        c < l - o &&
        e.text[r - c - 1] === t.text[a - c - 1] &&
        /\s/u.test(e.text[r - c - 1]);

      )
        c++;
      (s(n, n + o, i, i + o),
        s(n + o, r - c, i + o, a - c),
        s(r - c, r, a - c, a));
    },
    l = 0,
    u = 0,
    d = 0,
    f = 0;
  if (r.length > 0 && i.length > 0)
    for (let e of o) {
      let a = e.count ?? 0;
      if (e.removed) l += a;
      else if (e.added) u += a;
      else
        for (let e = 0; e < a; e++) {
          let e = r[l++],
            a = i[u++];
          if (e == null || a == null) {
            n.isComplete = !1;
            return;
          }
          (c(d, e.from, f, a.from),
            s(e.from, e.to, a.from, a.to),
            Qe(n, t.positions[a.to]),
            (d = e.to),
            (f = a.to));
        }
    }
  c(d, e.text.length, f, t.text.length);
}
function tt(e, t, n, r) {
  if ([...e, ...t].reduce((e, { node: t }) => e + t.nodeSize, 0) > V) {
    n.isComplete = !1;
    return;
  }
  let i = F(e, n.previousDoc, r),
    a = F(t, n.selectedDoc, r);
  if (i == null || a == null) {
    n.isComplete = !1;
    return;
  }
  R(i, a, n);
}
function nt(e, t, n, r) {
  e.node.isLeaf || JSON.stringify(O(e.node)) !== JSON.stringify(O(t.node))
    ? N(n.selected, t.from, t.from + t.node.nodeSize)
    : e.node.isTextblock
      ? et(e, t, n)
      : z(M(e.node, e.from + 1), M(t.node, t.from + 1), n, r + 1, t.from + 1);
}
function z(e, t, n, r, i = 0) {
  if (r >= U) {
    n.isComplete = !1;
    return;
  }
  if (!Xe(n, e.length + t.length)) return;
  let a = te(e, t, {
    comparator: (e, t) => A(e.node, n) === A(t.node, n),
    maxEditLength: H,
    timeout: 100,
  });
  if (a == null) {
    n.isComplete = !1;
    return;
  }
  let o = [],
    s = [],
    c = 0,
    l = t.at(-1),
    u = l == null ? i : l.from + l.node.nodeSize,
    d = () => {
      if (o.length === 1 && s.length === 1) nt(o[0], s[0], n, r);
      else if (o.length > 0 && s.length > 0) tt(o, s, n, r);
      else {
        o.some(({ node: e }) => $e(e)) &&
          Ze(
            n,
            t[c]?.from ?? u,
            o.some(({ node: e }) => /[\p{L}\p{N}]/u.test(e.textContent)),
          );
        for (let e of s) N(n.selected, e.from, e.from + e.node.nodeSize);
      }
      ((o = []), (s = []));
    };
  for (let e of a)
    if (e.removed) o.push(...e.value);
    else if (e.added) (s.push(...e.value), (c += e.value.length));
    else {
      d();
      for (let i = 0; i < e.value.length; i++) {
        let e = n.deletions.at(-1);
        if (e != null && e.nextMatchEnd == null) {
          let e = L(t[c + i], r);
          e != null && Qe(n, e);
        }
      }
      c += e.value.length;
    }
  d();
}
function rt(e) {
  let t = [];
  for (let n of e.sort((e, t) => e.from - t.from)) {
    let e = t.at(-1);
    e != null && n.from <= e.to
      ? (e.to = Math.max(e.to, n.to))
      : t.push({ ...n });
  }
  return t;
}
function it(e) {
  let t = [];
  for (let n of e.sort((e, t) => e.position - t.position)) {
    let e = t.at(-1);
    e?.position === n.position
      ? (n.breaksWordRun && (e.breaksWordRun = !0),
        (e.nextMatchEnd == null ||
          (n.nextMatchEnd != null && n.nextMatchEnd < e.nextMatchEnd)) &&
          (e.nextMatchEnd = n.nextMatchEnd))
      : t.push({ ...n });
  }
  return t;
}
var B, V, H, U, W;
function G() {
  return (G = e(() => {
    (i(),
      (B = 2e5),
      (V = 2e5),
      (H = 2e3),
      (U = 12),
      (W = {
        ignoreCase: !1,
        oneChangePerToken: !0,
        intlSegmenter:
          typeof Intl.Segmenter == `function`
            ? new Intl.Segmenter(`en`, { granularity: `word` })
            : void 0,
        maxEditLength: H,
        timeout: 100,
      }));
  }))();
}
function at(e, t) {
  if (t === `5s`) return 5e3;
  if (t === `10s`) return 1e4;
  if (t !== `length-dependent`) return null;
  let n = 0;
  if (Y == null) n = e.match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}'’]*/gu)?.length ?? 0;
  else for (let t of Y.segment(e)) t.isWordLike && n++;
  return Math.min(3e4, 5e3 + n * 10);
}
function K(e) {
  if (Y == null)
    return (e.match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}'’]*/gu)?.length ?? 0) < J;
  let t = 0;
  for (let n of Y.segment(e)) if (n.isWordLike && ++t >= J) return !1;
  return !0;
}
function ot(e, t, n, r, i, a) {
  let o = t + e.content.size,
    s = r.filter((e) => t < e && e < o);
  if (s.length === 0 || n.length === 0) return n;
  let c = [...n],
    l = t,
    u = (n) => {
      let r = s.filter((e) => l < e && e < n);
      if (r.length === 0) return;
      let u = l;
      for (let s of [...r, n]) {
        if (s <= a && !(i && s === o)) {
          let n = u - t,
            r = s - t;
          for (; n < r && /^\s$/u.test(e.textBetween(n, n + 1)); ) n++;
          for (; n < r && /^\s$/u.test(e.textBetween(r - 1, r)); ) r--;
          n < r &&
            K(
              e.textBetween(
                n,
                r,
                ``,
                `
`,
              ),
            ) &&
            c.push({ from: t + n, to: t + r });
        }
        u = s;
      }
    };
  for (let e of n) (u(Math.min(e.from, o)), (l = Math.max(l, e.to)));
  return (u(o), c.sort((e, t) => e.from - t.from));
}
function st(e, t, n, r = [], i = e.content.size) {
  let a = [],
    o = -1;
  n && e.descendants((e, t) => (e.isTextblock ? ((o = t), !1) : !e.isAtom));
  let s = 0;
  return (
    e.descendants((e, c) => {
      if (!e.isTextblock) return !e.isAtom;
      let l = c + 1,
        u = l + e.content.size;
      for (; s < t.length && t[s].to <= l; ) s++;
      let d = [];
      for (let e = s; e < t.length && t[e].from < u; e++) d.push(t[e]);
      let f;
      for (let t of ot(e, l, d, r, n && c === o, i)) {
        let n = { ...t, from: Math.max(l, t.from), to: Math.min(u, t.to) };
        n.from >= n.to ||
          (f == null &&
            K(
              e.textBetween(
                0,
                n.from - l,
                ``,
                `
`,
              ),
            ) &&
            (n.from = l),
          f != null &&
          (n.from <= f.to ||
            K(
              e.textBetween(
                f.to - l,
                n.from - l,
                ``,
                `
`,
              ),
            ))
            ? ((f.to = Math.max(f.to, n.to)),
              n.revealAfter != null &&
                (f.revealAfter == null || n.revealAfter >= f.revealAfter) &&
                ((f.revealFrom = n.revealFrom),
                (f.revealAfter = n.revealAfter)),
              n.waitForCompletion && (f.waitForCompletion = !0))
            : (a.push(n), (f = n)));
      }
      return (
        f != null &&
          (!n || c !== o) &&
          K(
            e.textBetween(
              f.to - l,
              e.content.size,
              ``,
              `
`,
            ),
          ) &&
          (f.to = u),
        !1
      );
    }),
    a
  );
}
function ct(e, t, n, r = e.content.size) {
  let i = t.selected.flatMap((e) =>
    e.from < r ? [{ ...e, to: Math.min(e.to, r) }] : [],
  );
  if (t.selected.length > 0 || t.deletions.length === 0)
    return st(
      e,
      i,
      n,
      t.deletions.flatMap((e) =>
        e.breaksWordRun &&
        (!n || (e.nextMatchEnd != null && e.nextMatchEnd <= r))
          ? [e.position]
          : [],
      ),
      r,
    );
  let a = [];
  e.descendants((e, t) => {
    if (!e.isTextblock) return !e.isAtom;
    let n = ``;
    e.forEach((e) => {
      n += e.isText ? (e.text ?? ``) : ` `.repeat(e.nodeSize);
    });
    let r = t + 1;
    if (Y == null)
      for (let e of n.matchAll(/[\p{L}\p{N}][\p{L}\p{N}\p{M}'’]*/gu))
        a.push({ from: r + e.index, to: r + e.index + e[0].length });
    else
      for (let e of Y.segment(n))
        e.isWordLike &&
          a.push({ from: r + e.index, to: r + e.index + e.segment.length });
    return !1;
  });
  let o = [],
    s = 0;
  for (let r of t.deletions) {
    if (n && r.nextMatchEnd == null) continue;
    for (; s < a.length && a[s].to <= r.position; ) s++;
    let t = a[s],
      i = t != null && t.from < r.position ? t : a[s - 1],
      c = Math.max(r.nextMatchEnd ?? e.content.size, t?.to ?? 0);
    for (let e of i === t ? [i] : [i, t])
      e != null &&
        o.push({
          ...e,
          revealFrom: t?.from,
          revealAfter: c,
          waitForCompletion: r.nextMatchEnd == null || t == null,
        });
  }
  if (o.length === 0) return i;
  let c = st(
    e,
    [...t.selected, ...o].sort((e, t) => e.from - t.from),
    n,
  );
  return [...i, ...o, ...c.filter((e) => e.revealAfter != null)].sort(
    (e, t) => e.from - t.from,
  );
}
function q(e, t = []) {
  let n = { text: ``, nodes: [], ranges: [] },
    r = 0;
  e.descendants((e, i) => {
    if (e.isText && e.text != null) {
      let a = n.text.length,
        o = i + e.nodeSize;
      for (
        n.text += e.text,
          n.nodes.push({ from: i, offset: a, length: e.nodeSize });
        r < t.length && t[r].to <= i;

      )
        r++;
      for (let e = r; e < t.length && t[e].from < o; e++) {
        let r = t[e];
        r.to <= i ||
          n.ranges.push({
            ...r,
            from: a + Math.max(i, r.from) - i,
            to: a + Math.min(o, r.to) - i,
          });
      }
    }
    return !e.isAtom;
  });
  let i = (e) => {
    let t = 0,
      r = n.nodes.length;
    for (; t < r; ) {
      let i = Math.floor((t + r) / 2),
        a = n.nodes[i];
      e > a.from + a.length ? (t = i + 1) : (r = i);
    }
    let i = n.nodes[t];
    return i == null ? n.text.length : i.offset + Math.max(0, e - i.from);
  };
  for (let e of n.ranges)
    (e.revealAfter != null && (e.revealAfter = i(e.revealAfter)),
      e.revealFrom != null && (e.revealFrom = i(e.revealFrom)));
  return n;
}
function lt({
  previousDoc: e,
  receivedDoc: t,
  isStreaming: n,
  endsAtWordBoundary: r,
}) {
  let i = Je(e, t);
  if (!i.isComplete || (i.selected.length === 0 && i.deletions.length === 0))
    return null;
  let a = q(t),
    o = a.text.length;
  if (n && !r) {
    if (Y == null) o = Math.max(0, a.text.search(/\S+$/u));
    else
      for (let e of Y.segment(a.text))
        o = e.isWordLike ? e.index : a.text.length;
  }
  let s = a.nodes.find((e) => e.offset + e.length >= o),
    c = t.content.size;
  o !== a.text.length && (c = s == null ? 0 : s.from + o - s.offset);
  let l = q(t, ct(t, i, n, c));
  return {
    text: l.text,
    ranges: l.ranges.flatMap((e) =>
      e.from < o && (e.revealAfter ?? 0) <= o
        ? [{ ...e, to: Math.min(e.to, o) }]
        : [],
    ),
  };
}
function ut(e, t, n = !1) {
  let r = q(e),
    i = 0,
    a = Math.min(r.text.length, t?.text.length ?? 0);
  for (; i < a && r.text[i] === t?.text[i]; ) i++;
  let o = [];
  for (let e of t?.ranges ?? []) {
    if (
      (e.revealAfter != null && e.revealAfter > i) ||
      (e.waitForCompletion && n)
    )
      continue;
    let t = Math.max(0, e.from),
      r = Math.min(e.to, i);
    if (t >= r) continue;
    let a = o.at(-1);
    a != null && t <= a.to
      ? (a.to = Math.max(a.to, r))
      : o.push({ from: t, to: r });
  }
  return { ...r, ranges: o, matchedCharacters: i };
}
function dt(e, t, n, r = !1) {
  let i = ut(e, t, r),
    a = i.ranges,
    o = i.matchedCharacters,
    s = [],
    c = 0;
  for (let e of i.nodes) {
    if (e.offset >= o) break;
    let t = Math.min(e.offset + e.length, o);
    for (; c < a.length && a[c].to <= e.offset; ) c++;
    for (let r = c; r < a.length && a[r].from < t; r++) {
      let i = a[r];
      s.push(
        h.inline(
          e.from + Math.max(e.offset, i.from) - e.offset,
          e.from + Math.min(t, i.to) - e.offset,
          { class: n },
        ),
      );
    }
  }
  return s;
}
var ft, J, Y;
function X() {
  return (X = e(() => {
    (f(),
      G(),
      (ft = 2e4),
      (J = 3),
      (Y =
        typeof Intl.Segmenter == `function`
          ? new Intl.Segmenter(`en`, { granularity: `word` })
          : null));
  }))();
}
function pt() {
  return new p({
    key: Z,
    state: {
      init: () => ({
        id: null,
        cue: null,
        decorations: l.empty,
        fadeEndsAt: null,
      }),
      apply(e, t) {
        try {
          let n = e.getMeta(Z);
          if (n === `clear`) return { ...t, cue: null, decorations: l.empty };
          if (n != null && n !== `fade`) {
            if (n.cue.dismissed === `edit` && t.id === n.id) return t;
            let r = n.cue;
            return {
              id: n.id,
              cue: r,
              fadeEndsAt: null,
              decorations:
                r.dismissed != null ||
                r.changes == null ||
                (r.expiresAt != null && r.expiresAt <= Date.now())
                  ? l.empty
                  : l.create(e.doc, dt(e.doc, r.changes, Q, r.isStreaming)),
            };
          }
          if ((!e.docChanged && n !== `fade`) || t.cue?.changes == null)
            return t;
          if (t.cue.dismissed != null) return { ...t, decorations: l.empty };
          if (t.fadeEndsAt != null)
            return { ...t, decorations: t.decorations.map(e.mapping, e.doc) };
          if (
            n !== `fade` &&
            (e.getMeta(`writingBlockSkipSerialize`) === !0 ||
              e.getMeta(`writingBlockSourceUpdate`) === !0)
          ) {
            let n = t.cue.changes;
            return {
              ...t,
              decorations:
                !t.cue.isStreaming && q(e.doc).text !== n.text
                  ? l.empty
                  : l.create(e.doc, dt(e.doc, n, Q, t.cue.isStreaming)),
            };
          }
          return {
            ...t,
            fadeEndsAt: Date.now() + 300,
            decorations: l.create(
              e.doc,
              t.decorations
                .map(e.mapping, e.doc)
                .find()
                .map(({ from: e, to: t }) =>
                  h.inline(e, t, {
                    class: `text-inherit transition-colors duration-relaxed ease-basic motion-reduce:transition-none`,
                  }),
                ),
            ),
          };
        } catch {
          return { ...t, cue: null, decorations: l.empty };
        }
      },
    },
    props: {
      decorations(e) {
        let t = Z.getState(e);
        return t?.fadeEndsAt != null && t.fadeEndsAt <= Date.now()
          ? l.empty
          : t?.decorations;
      },
    },
    view(e) {
      let t,
        n = () => {
          clearTimeout(t);
          let n = Z.getState(e.state),
            r = n?.fadeEndsAt ?? n?.cue?.expiresAt ?? 1 / 0;
          n?.decorations.find().length &&
            Number.isFinite(r) &&
            (t = setTimeout(
              () => {
                e.isDestroyed ||
                  e.dispatch(
                    e.state.tr
                      .setMeta(Z, n.fadeEndsAt == null ? `fade` : `clear`)
                      .setMeta(`addToHistory`, !1)
                      .setMeta(x, !0),
                  );
              },
              Math.max(0, r - Date.now()),
            ));
        };
      return (n(), { update: n, destroy: () => clearTimeout(t) });
    },
  });
}
function mt(e, t, n) {
  let r = Z.getState(e.state);
  e.isDestroyed ||
    (r?.id === t && r.cue === n) ||
    e.dispatch(
      e.state.tr
        .setMeta(Z, { id: t, cue: n })
        .setMeta(`addToHistory`, !1)
        .setMeta(x, !0),
    );
}
function ht(e) {
  e.isDestroyed ||
    Z.getState(e.state)?.cue == null ||
    e.dispatch(
      e.state.tr.setMeta(Z, `clear`).setMeta(`addToHistory`, !1).setMeta(x, !0),
    );
}
var Z, Q;
function $() {
  return ($ = e(() => {
    (b(),
      m(),
      f(),
      s(),
      D(),
      X(),
      (Z = new _e(`writingBlockAssistantRevision`)),
      (Q = `text-info`));
  }))();
}
function gt(e) {
  let t = [];
  return (
    e.descendants((e, n) => {
      (e.type.name === `paragraph` || e.type.name === `heading`) &&
        t.push(h.node(n, n + e.nodeSize, { dir: `auto` }));
    }),
    l.create(e, t)
  );
}
var _t;
function vt() {
  return (vt = e(() => {
    (m(),
      me(),
      f(),
      (_t = new p({
        props: {
          decorations(e) {
            return this.getState(e);
          },
        },
        state: {
          init(e, t) {
            return gt(t.doc);
          },
          apply(e, n) {
            return e.docChanged
              ? e.steps.every((n, r) => {
                  if (!(n instanceof t)) return !1;
                  let i = e.docs[r],
                    a = i.resolve(n.from);
                  if (
                    !a.parent.isTextblock ||
                    !a.sameParent(i.resolve(n.to)) ||
                    n.slice.openStart !== 0 ||
                    n.slice.openEnd !== 0
                  )
                    return !1;
                  let o = !0;
                  return (
                    n.slice.content.forEach((e) => {
                      e.isInline || (o = !1);
                    }),
                    o
                  );
                })
                ? n.map(e.mapping, e.doc)
                : gt(e.doc)
              : n;
          },
        },
      })));
  }))();
}
function yt({
  collaboration: e,
  enableGenerate: t = !1,
  leadingPlugins: n = [],
  onGeneratePromptReset: r = () => {},
  onTaskCheckboxToggled: i,
  plugins: a = [],
  ...o
}) {
  let s = o.pmu ?? v(o.pmuOptions),
    l = (e == null ? qe : y)({
      ...o,
      handleDOMEvents:
        e == null
          ? o.handleDOMEvents
          : { ...o.handleDOMEvents, beforeinput: e.handleBeforeInput },
      pluginStack: Ce({
        emptyNodePlaceholderText: o.placeholder ?? ``,
        extraLinkPlugins: [
          fe({
            openLink: ({ event: e, href: t }) => {
              Ne({ event: e, href: t, initiator: `open_in_browser_bridge` });
            },
          }),
        ],
        isDisabled: o.editable === !1,
        isEmojiMenuAvailable: !0,
        isGenerateAvailable: t,
        isLinkSupportEnabled: !0,
        isSlashMenuAvailable: !0,
        isTableEditingEnabled: !0,
        isTaskListSupportEnabled: !0,
        leadingPlugins: [...(e?.plugins ?? []), ...n],
        maxLength: e == null ? 2e4 : null,
        undo: e?.undo,
        redo: e?.redo,
        onSlashMenuExecute: (e) => xt(e, r),
        onTaskCheckboxToggled: i,
        pmu: s,
        tableEditingOptions: {
          floatingUiClassName: Re.tableFloatingUi,
          getFloatingUiContainer: (e) =>
            e.dom.closest(`[data-writing-block-table-controls-container]`),
          floatingUiStyle: Object.fromEntries(Object.entries(Ie)),
        },
        trailingPlugins: [_t, ...(e == null ? [pt()] : []), ...a],
      }),
      pmu: s,
      pmuOptions: void 0,
    });
  return (
    l.view.setProps({ clipboardTextSerializer: ee, transformPastedHTML: c }),
    l
  );
}
function bt(e) {
  let t = Fe.getState(e.state),
    n = xe.getState(e.state);
  return (
    e.hasFocus() &&
    e.state.selection.empty &&
    !Me(je.getState(e.state)) &&
    Pe.getState(e.state)?.suggestion == null &&
    t?.input == null &&
    t?.suggestion == null &&
    !n?.isStructureMode &&
    !n?.isEditMode
  );
}
function xt({ commandId: e, query: t, view: n }, r = () => {}) {
  ke({
    commandId: e,
    view: n,
    isTableEditingEnabled: !0,
    isTaskListSupportEnabled: !0,
    onGeneratePromptReset: r,
    onSlashMenuRequestClose: () => ve(n),
    slashMenuQuery: t,
  });
}
function St() {
  return (St = e(() => {
    (Ee(),
      g(),
      ae(),
      we(),
      ye(),
      _(),
      o(),
      Te(),
      Ae(),
      be(),
      ze(),
      Le(),
      De(),
      D(),
      $(),
      vt());
  }))();
}
export {
  Ue as _,
  ht as a,
  ft as c,
  X as d,
  q as f,
  He as g,
  Be as h,
  St as i,
  lt as l,
  D as m,
  yt as n,
  $ as o,
  Ke as p,
  xt as r,
  mt as s,
  bt as t,
  at as u,
  w as v,
};
//# sourceMappingURL=writing-block-editor-a08cac3aae02.js.map
