import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Fen as n,
  Ren as r,
  Tqt as i,
  Uen as a,
  _en as o,
  den as s,
  uen as c,
} from "./app-shared-122c56612a72.js";
import {
  B9t as l,
  F1t as u,
  H$ as d,
  I1t as f,
  N$ as p,
  R$ as m,
  U$ as h,
  V9t as g,
  g1 as _,
  m1 as v,
} from "./app-initial-69cd8dbddec5.js";
import { n as y, t as b } from "./editor.module-7f2d4f30504f.js";
function x(e, t) {
  let n = t == null ? d(e)?.[0] : void 0,
    r = n?.filter((e) => e != null),
    i = r?.length ? r.reduce((e, t) => e + t, 0) / r.length : 0,
    a = t ?? n?.map((e) => e ?? i);
  if (a == null) return;
  let o = a.reduce((e, t) => e + t, 0);
  return {
    widths: a,
    totalWidth: o,
    attributes: {
      "data-page-table-resized": `true`,
      style: `inline-size: ${o}px; min-inline-size: ${l(e.attrs.pageLayout) === `full-width` ? `100%` : `0`}; max-inline-size: none;`,
    },
  };
}
function S() {
  return (S = e(() => {
    (g(), h());
  }))();
}
function C(e, t) {
  return e.hasMarkup(
    t.type,
    {
      ...t.attrs,
      ...(0, w.default)(e.attrs, [
        `pageLayout`,
        `pageCodeWrap`,
        `pageColumnWidth`,
        `pageRowHeight`,
        `sourceMarkdown`,
        `sourceCanonicalMarkdown`,
      ]),
    },
    t.marks,
  );
}
var w;
function T() {
  return (T = e(() => {
    w = t(i(), 1);
  }))();
}
function E(e, t, n) {
  let r = e.type.schema,
    i = c.nodesFromSchema(r);
  for (let [e, t] of Object.entries(r.nodes))
    (t.spec.leafText != null || t.spec.inlineMention) &&
      (i[e] = (e) => [`span`, D(e)]);
  let o = new c(i, { ...c.marksFromSchema(r), link: () => [`a`, 0] }),
    u = n.createElement(`div`);
  ((u.className = `font-content ${b.PageDocument}`),
    (u.dataset.pageBlockDiff = ``));
  let d = (e, t, r) => {
      let i = r == null ? void 0 : n.createElement(r);
      (i != null &&
        ((i.className =
          r === `ins`
            ? `bg-text-info/10 text-info no-underline`
            : `text-secondary line-through`),
        t.appendChild(i)),
        (i ?? t).appendChild(o.serializeFragment(e, { document: n })));
    },
    f = (e, t, r) => {
      let { after: i } = e,
        p = e.before != null && r.has(O(e.before)) ? void 0 : e.before,
        h = i == null ? void 0 : r.get(O(i));
      if (
        p != null &&
        i != null &&
        (!A(p, i) || (O(p) === `table` && !p.eq(i) && !M([p, i])))
      ) {
        (f({ before: p }, t, r), f({ after: i }, t, r));
        return;
      }
      let g = p ?? i;
      if (g == null) return;
      let _ = t;
      if (t === u) {
        let e = n.createElement(`div`);
        ((e.dataset.pageBlockRow = ``),
          (e.dataset.pageBlockType = g.type.name),
          (e.dataset.pageBlockLayout = l(g.attrs.pageLayout)));
        let t = n.createElement(`div`);
        ((t.dataset.pageBlockViewport = ``),
          g.type.name === `table` &&
            (t.className = `horizontal-scroll-fade-mask`));
        let r = n.createElement(`div`);
        ((r.dataset.pageBlockDiff = ``),
          t.append(r),
          e.append(t),
          u.append(e),
          (_ = r));
      }
      let v;
      if ((p == null ? (v = `ins`) : (i ?? (v = `del`)), g.isLeaf)) {
        d(s.from(g), _, v);
        return;
      }
      let { dom: y, contentDOM: b } = c.renderSpec(n, o.nodes[g.type.name](g)),
        S = g.type.name === `table` ? x(e.before ?? g) : void 0;
      if (S != null) {
        for (let [e, t] of Object.entries(S.attributes)) y.setAttribute(e, t);
        let e = n.createElement(`colgroup`);
        (S.widths.forEach((t) => {
          let r = n.createElement(`col`);
          ((r.style.width = `${t}px`), e.append(r));
        }),
          y.prepend(e));
      }
      if (
        (g.type.name === `task_list_item` &&
          y.querySelector(`input`)?.setAttribute(
            `aria-label`,
            (i ?? g).content.content
              .filter((e) => e.isTextblock)
              .map((e) => e.textBetween(0, e.content.size, ` `, D))
              .join(` `),
          ),
        _.appendChild(y),
        b == null)
      )
        return;
      if (g.isTextblock) {
        if (p == null || i == null || p.content.eq(i.content))
          d(g.content, b, v);
        else {
          let e = a(
            p.textBetween(
              0,
              p.content.size,
              `
`,
              `
`,
            ),
            i.textBetween(
              0,
              i.content.size,
              `
`,
              `
`,
            ),
            { maxEditLength: F },
          );
          if (e == null) {
            (d(p.content, b, `del`), d(i.content, b, `ins`));
            return;
          }
          let t = 0,
            n = 0;
          for (let r of e) {
            let e = t + (r.added ? 0 : r.value.length),
              a = n + (r.removed ? 0 : r.value.length),
              o = p.content.cut(t, e),
              s = i.content.cut(n, a);
            (!r.added && !r.removed && o.eq(s)
              ? d(s, b)
              : (r.added || d(o, b, `del`), r.removed || d(s, b, `ins`)),
              (t = e),
              (n = a));
          }
        }
        return;
      }
      if (h != null) {
        if (
          (g.forEach(() => {
            for (
              ;
              h.index < h.changes.length && h.changes[h.index].after == null;

            )
              f(h.changes[h.index++], b, r);
            f(h.changes[h.index++], b, r);
          }),
          g === h.last)
        )
          for (; h.index < h.changes.length; ) f(h.changes[h.index++], b, r);
        return;
      }
      let C = new Map(),
        w = r.get(`list`);
      (g.type.isInGroup(`list_item`) && w != null && C.set(`list`, w),
        p == null || i == null || g.type.name === `table_row`
          ? g.forEach((e, t, n) =>
              f({ before: p?.child(n), after: i?.child(n) }, b, C),
            )
          : m(p.content.content, i.content.content, b, C));
    },
    m = (e, t, n, r) => {
      for (let i of N(e, t)) {
        let e = new Map(r);
        for (let t of [`list`, `table`]) {
          if (e.has(t)) continue;
          let n = i.flatMap(({ before: e }) =>
              e != null && O(e) === t ? [e] : [],
            ),
            r = i.flatMap(({ after: e }) =>
              e != null && O(e) === t ? [e] : [],
            );
          n.length > 0 &&
            r.length > 0 &&
            (t === `list` || M([...n, ...r])) &&
            e.set(t, {
              changes: N(n.flatMap(k), r.flatMap(k), t).flat(),
              index: 0,
              last: r[r.length - 1],
            });
        }
        i.forEach((t) => f(t, n, e));
      }
    };
  return (
    m(p(e).content.content, p(t).content.content, u, new Map()),
    u.querySelectorAll(`pre`).forEach((e) => {
      e.classList.add(`horizontal-scroll-fade-mask`);
    }),
    u.querySelectorAll(`input`).forEach((e) => {
      e.disabled = !0;
    }),
    u
      .querySelectorAll(`[data-page-block-kind="agent_instructions"]`)
      .forEach((e) => {
        _(e, !0);
        let t = e.querySelector(`[data-page-agent-instructions="toggle"]`);
        if (t != null) {
          t.querySelector(`[data-page-agent-instructions="icon"]`)?.remove();
          let e = n.createElement(`div`);
          ((e.className = `text-sm text-secondary`),
            e.append(...t.childNodes),
            t.replaceWith(e));
        }
      }),
    u
  );
}
function D(e) {
  return (
    e.type.spec.leafText?.(e) ??
    f(s.from(e.type.schema.nodes.paragraph.create(null, e)), {
      preserveUnresolvedSkillMentions: !0,
    }).content
  );
}
function O(e) {
  return e.type.name === `ordered_list` ? `list` : e.type.name;
}
function k(e) {
  return e.content.content.flatMap((t) => [
    t,
    ...(O(e) === `list`
      ? t.content.content.filter((e) => O(e) === `list`).flatMap(k)
      : []),
  ]);
}
function A(e, t) {
  return e.type.name !== `table_cell` || t.type.name !== `table_cell`
    ? C(e, t)
    : (e.attrs.rowIndex === 0) == (t.attrs.rowIndex === 0) &&
        C(
          e,
          t.type.create(
            { ...t.attrs, rowIndex: e.attrs.rowIndex },
            t.content,
            t.marks,
          ),
        );
}
function j(e, t, n, r) {
  if (n === `table`)
    return (
      e.childCount === t.childCount &&
      e.content.content.every(
        (e, n) => A(e, t.child(n)) && (!r || e.content.eq(t.child(n).content)),
      )
    );
  if (!r) return !0;
  if (n === `list`) {
    let n = (e) =>
      s.fromArray(e.content.content.filter((e) => O(e) !== `list`));
    return A(e, t) && n(e).eq(n(t));
  }
  return e.eq(t);
}
function M(e) {
  let t = e[0].firstChild?.childCount;
  return e.every((e) =>
    e.content.content.every(
      (e) =>
        e.childCount === t &&
        e.content.content.every(
          (e) => (e.attrs.colspan ?? 1) === 1 && (e.attrs.rowspan ?? 1) === 1,
        ),
    ),
  );
}
function N(e, t, n) {
  let i =
    e.length + t.length > P
      ? void 0
      : r([...e], [...t], {
          comparator: (e, t) => j(e, t, n, !0),
          maxEditLength: F,
        });
  if (i == null)
    return [
      [
        ...t.map((t, n) => ({ before: e[n], after: t })),
        ...e.slice(t.length).map((e) => ({ before: e })),
      ],
    ];
  let a = [],
    o = [],
    s = 0;
  for (let t of i)
    t.added || t.removed
      ? (o.push(
          ...t.value.map((e) => (t.removed ? { before: e } : { after: e })),
        ),
        t.removed && (s += t.value.length))
      : (a.push(
          o,
          t.value.map((t) => ({ before: e[s++], after: t })),
        ),
        (o = []));
  a.push(o);
  let c = a.flat(),
    l = c.filter((e) => e.after == null);
  for (let e of c) {
    let t = e.after;
    if (e.before == null && t != null) {
      let r = l.find(({ before: e }) => e != null && j(e, t, n, !0));
      r != null && ((e.before = r.before), (r.before = void 0));
    }
  }
  return a.map((e) => {
    let t = e.filter((e) => e.after == null && e.before != null),
      r = e.filter((e) => e.after != null);
    for (let e of r) {
      let r = e.after;
      if (e.before == null && r != null) {
        let i = t.findIndex(({ before: e }) => e != null && j(e, r, n, !1));
        i >= 0 && (e.before = t.splice(i, 1)[0].before);
      }
    }
    return [...r, ...t];
  });
}
var P, F;
function I() {
  return (I = e(() => {
    (n(), o(), u(), v(), g(), m(), S(), T(), y(), (P = 256), (F = 128));
  }))();
}
export { x as a, T as i, E as n, S as o, C as r, I as t };
//# sourceMappingURL=render-f931186a7267.js.map
