import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $9t as t,
  M9t as n,
  OX as r,
  P9t as i,
  R9t as a,
  W9t as o,
  j9t as s,
  kX as c,
  sen as l,
} from "./app-shared-122c56612a72.js";
import {
  B9t as u,
  P9t as d,
  V9t as f,
  i1 as p,
  j9t as m,
  x0 as h,
  y0 as g,
} from "./app-initial-69cd8dbddec5.js";
function _() {
  return new a({
    state: {
      init: (e, t) => C(t.doc),
      apply: (e, r) => {
        if (!e.docChanged) return r;
        if (!T(e)) return C(e.doc);
        let i = e.steps[0];
        if (e.steps.length === 1 && i instanceof t && e.before.childCount > 1) {
          let t = e.before.resolve(i.from);
          if (t.index(0) === e.before.childCount - 1) {
            let i = r.find(t.start(1));
            return w(
              r
                .remove(i)
                .add(e.doc, n.create(e.before, i).map(e.mapping, e.doc).find()),
            );
          }
        }
        return w(r.map(e.mapping, e.doc));
      },
    },
    props: {
      nodeViews: {
        paragraph(e, t, n) {
          let r = t.dom.ownerDocument.createElement(`p`),
            i = n(),
            a = i != null && t.state.doc.resolve(i).depth === 0,
            o = a ? v(t.dom.ownerDocument, e, r) : null,
            s = (e) => {
              let i = D(e) ? `normal` : u(e.attrs.pageLayout),
                a = E(e);
              if (
                (i === `normal`
                  ? r.removeAttribute(`data-page-layout`)
                  : r.setAttribute(`data-page-layout`, i),
                o != null)
              ) {
                ((o.dataset.pageBlockLayout = i),
                  a
                    ? (o.dataset.pageImageBlock = `true`)
                    : delete o.dataset.pageImageBlock);
                let s = h.getState(t.state),
                  c = n();
                s?.decorations
                  .find()
                  .some((t) => t.from === c && t.to === t.from + e.nodeSize)
                  ? r.setAttribute(
                      `data-writing-block-empty-placeholder`,
                      typeof s.placeholderText == `function`
                        ? s.placeholderText(t.state.selection)
                        : s.placeholderText,
                    )
                  : r.removeAttribute(`data-writing-block-empty-placeholder`);
              }
            };
          return (
            s(e),
            {
              dom: o ?? r,
              contentDOM: r,
              update: (r) => {
                let i = n();
                return r.type !== e.type ||
                  i == null ||
                  (t.state.doc.resolve(i).depth === 0) !== a
                  ? !1
                  : (s(r), !0);
              },
            }
          );
        },
      },
      decorations(e) {
        let t = this.getState(e),
          { $head: n } = e.selection;
        if (t == null || n.depth === 0) return t;
        let r = n.before(1);
        return w(
          t.add(e.doc, [
            s.node(r, r + n.node(1).nodeSize, { "data-page-active-block": `` }),
          ]),
        );
      },
    },
  });
}
function v(e, t, n) {
  let r = e.createElement(`div`);
  ((r.dataset.pageBlockRow = ``),
    (r.dataset.pageBlockType = t.type.name),
    (r.dataset.pageBlockLayout = D(t) ? `normal` : u(t.attrs.pageLayout)));
  let i = e.createElement(`div`);
  return ((i.dataset.pageBlockViewport = ``), i.append(n), r.append(i), r);
}
function y(e) {
  let t = e.depth === 0 ? e.pos : e.before(1),
    n = e.doc.nodeAt(t);
  return n?.type.spec.attrs?.pageLayout == null ? null : { from: t, node: n };
}
function b(e, t) {
  return x(e.nodeDOM(t));
}
function x(e) {
  if (!(e instanceof HTMLElement)) return null;
  if (!e.hasAttribute(`data-page-block-row`)) return e;
  let t = e.firstElementChild?.firstElementChild;
  return t instanceof HTMLElement ? t : null;
}
function S(e, t, n) {
  if (
    e.isDestroyed ||
    !e.editable ||
    t.from > e.state.doc.content.size ||
    e.state.doc.nodeAt(t.from) !== t.node
  )
    return !1;
  let r = e.state.tr;
  return (
    u(t.node.attrs.pageLayout) !== n &&
      r.setNodeAttribute(t.from, `pageLayout`, n),
    (t.node.type.name === `list` || t.node.type.name === `ordered_list`) &&
      t.node.descendants((e, i) => {
        e.type.spec.attrs?.pageLayout != null &&
          u(e.attrs.pageLayout) !== n &&
          r.setNodeAttribute(t.from + 1 + i, `pageLayout`, n);
      }),
    !r.docChanged || (e.dispatch(c(r)), e.focus(), !0)
  );
}
function C(e) {
  let t = [];
  return (
    e.forEach((e, n) => {
      if (e.type.name === `paragraph`) return;
      let r = D(e) ? `normal` : u(e.attrs.pageLayout),
        i = E(e);
      t.push(
        s.node(n, n + e.nodeSize, {
          nodeName: `div`,
          "data-page-block-viewport": ``,
          class:
            e.type.name === `table` ? `horizontal-scroll-fade-mask` : void 0,
        }),
        s.node(n, n + e.nodeSize, {
          nodeName: `div`,
          "data-page-block-row": ``,
          "data-page-block-type": e.type.name,
          "data-page-block-layout": r,
          ...(i ? { "data-page-image-block": `true` } : {}),
        }),
      );
    }),
    w(n.create(e, t))
  );
}
function w(e) {
  return e === n.empty ? e : Object.assign(e, { forChild: () => n.empty });
}
function T(e) {
  return e.steps.every((n, r) => {
    if (
      !(n instanceof t) ||
      n.slice.openStart !== 0 ||
      n.slice.openEnd !== 0 ||
      !n.slice.content.content.every((e) => e.isInline)
    )
      return !1;
    let i = e.docs[r],
      a = i.resolve(n.from);
    if (!a.parent.isTextblock || !a.sameParent(i.resolve(n.to))) return !1;
    let o = a.node(1),
      s = (e.docs[r + 1] ?? e.doc).resolve(n.from).node(1);
    return o.sameMarkup(s) && E(o) === E(s) && D(o) === D(s);
  });
}
function E(e) {
  return (
    e.type.name === `paragraph` &&
    e.childCount === 1 &&
    e.firstChild?.type.name === `page_image`
  );
}
function D(e) {
  if (e.type.name !== `paragraph`) return !1;
  let t = e.firstChild?.marks.find((e) => e.type.name === `link`)?.attrs.href;
  return (
    typeof t == `string` &&
    d(t) != null &&
    e.content.content.every(
      (e) =>
        e.isText &&
        e.marks.some((e) => e.type.name === `link` && e.attrs.href === t),
    )
  );
}
function O() {
  return (O = e(() => {
    (r(), g(), o(), l(), i(), f(), p(), m());
  }))();
}
export { O as a, y as i, v as n, S as o, b as r, _ as t };
//# sourceMappingURL=layout-239faa7faa69.js.map
