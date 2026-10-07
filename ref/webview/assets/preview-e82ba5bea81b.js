import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $9t as n,
  BY as r,
  CS as i,
  Ez as a,
  G9t as o,
  GJt as s,
  GZ as c,
  H9t as l,
  I9t as u,
  JZ as d,
  KJt as f,
  Lun as p,
  M9t as m,
  N5t as h,
  N9t as g,
  Oin as _,
  P7t as v,
  P9t as y,
  Qcn as b,
  R9t as x,
  Rin as S,
  Ry as C,
  TS as ee,
  U9t as w,
  Uet as te,
  W9t as T,
  X9t as E,
  Y9t as ne,
  _en as re,
  cfn as ie,
  den as D,
  eln as ae,
  f7t as oe,
  gen as se,
  j9t as O,
  pz as ce,
  q9t as le,
  qZ as ue,
  rz as de,
  sen as fe,
  sfn as pe,
  ten as me,
  uen as he,
  vYt as ge,
  vtt as _e,
  wS as ve,
  wz as ye,
  z9t as be,
  zY as xe,
  zy as Se,
} from "./app-shared-122c56612a72.js";
import {
  $$ as Ce,
  A5t as we,
  B$ as k,
  B5t as Te,
  D0 as Ee,
  D5t as De,
  E0 as Oe,
  F$t as ke,
  H$t as Ae,
  HQ as je,
  I$ as A,
  JOn as Me,
  Jen as j,
  N$ as M,
  P$ as N,
  P$t as Ne,
  Q$ as Pe,
  R$ as Fe,
  R$t as Ie,
  Ren as Le,
  T0 as Re,
  V$t as ze,
  VQ as Be,
  Ven as Ve,
  W5t as He,
  XOn as Ue,
  w0 as We,
  z$ as Ge,
  z$t as Ke,
} from "./app-initial-69cd8dbddec5.js";
import { n as qe, t as Je } from "./lock-f46fa0889938.js";
import {
  n as Ye,
  t as Xe,
} from "./writing-block-editor-styles-90146127a9c9.js";
import { a as Ze, t as Qe } from "./layout-239faa7faa69.js";
import { n as $e, t as et } from "./editor.module-7f2d4f30504f.js";
function tt(e) {
  let t = (0, nt.c)(9),
    { editable: n, registry: r } = e,
    i = S(),
    a = (0, rt.useSyncExternalStore)(r.subscribe, r.getSnapshot),
    o;
  if (t[0] !== n || t[1] !== a || t[2] !== i) {
    let e;
    (t[4] !== n || t[5] !== i
      ? ((e = (e) =>
          (0, it.createPortal)(
            (0, P.jsx)(`div`, {
              className: `relative flex items-center`,
              onPointerDown: (t) => {
                n &&
                  t.button === 0 &&
                  t.pointerType !== `touch` &&
                  (t.preventDefault(), e.focusEditor());
              },
              children: (0, P.jsx)(C, {
                id: e.id,
                "aria-describedby": e.contentId,
                "aria-label": i.formatMessage({
                  id: `codex.space.page.checklist.checkboxLabel`,
                  defaultMessage: `Checklist item`,
                  description: `Accessible label for a Page checklist checkbox; the associated description contains the item's text`,
                }),
                checked: e.checked,
                disabled: !n,
                variant: `checklist`,
                onCheckedChange: e.setChecked,
              }),
            }),
            e.container,
            e.id,
          )),
        (t[4] = n),
        (t[5] = i),
        (t[6] = e))
      : (e = t[6]),
      (o = a.map(e)),
      (t[0] = n),
      (t[1] = a),
      (t[2] = i),
      (t[3] = o));
  } else o = t[3];
  let s;
  return (
    t[7] === o
      ? (s = t[8])
      : ((s = (0, P.jsx)(P.Fragment, { children: o })), (t[7] = o), (t[8] = s)),
    s
  );
}
var nt, rt, it, P;
function at() {
  return (at = e(() => {
    ((nt = pe()), (rt = ie()), (it = b()), _(), Se(), (P = ae()));
  }))();
}
var ot;
function st() {
  return (st = e(() => {
    (xe(),
      re(),
      T(),
      (ot = class {
        idPrefix;
        entries = new Map();
        listeners = new Set();
        snapshot = [];
        nextId = 0;
        changed = !1;
        constructor(e) {
          this.idPrefix = e;
        }
        getSnapshot = () => this.snapshot;
        subscribe = (e) => (
          this.listeners.add(e),
          () => this.listeners.delete(e)
        );
        plugin = new x({
          props: {
            handleKeyDown: r({
              "Mod-Enter": (e, t, n) =>
                n != null && this.toggleSelectedCheckboxes(n),
            }),
            handleDOMEvents: {
              click: (e, t) =>
                t.target instanceof Element &&
                t.target.closest(`.task-list-item-checkbox`) != null,
            },
            nodeViews: {
              task_list_item: (e, t, n) => {
                let r = e.type.spec.toDOM;
                if (r == null) throw Error(`Checklist DOM is missing`);
                let { dom: i, contentDOM: a } = he.renderSpec(
                    t.dom.ownerDocument,
                    r(e),
                  ),
                  o = i.querySelector(`.task-list-item-checkbox`);
                if (o == null || a == null)
                  throw Error(`Checklist checkbox or content is missing`);
                o.replaceChildren();
                let s = `${this.idPrefix}-${this.nextId++}`;
                a.id = `${s}-content`;
                let c = {
                  id: s,
                  checked: e.attrs.checked === !0,
                  container: o,
                  contentId: a.id,
                  focusEditor: () => {
                    !t.isDestroyed && t.editable && t.focus();
                  },
                  setChecked: (r) => {
                    if (t.isDestroyed || !t.editable) return;
                    let i = n(),
                      a = i == null ? null : t.state.doc.nodeAt(i);
                    i != null &&
                      a?.type === e.type &&
                      a.attrs.checked !== r &&
                      t.dispatch(
                        t.state.tr.setNodeMarkup(i, void 0, {
                          ...a.attrs,
                          checked: r,
                        }),
                      );
                  },
                };
                return (
                  this.entries.set(s, c),
                  (this.changed = !0),
                  {
                    dom: i,
                    contentDOM: a,
                    update: (t) => {
                      if (t.type !== e.type) return !1;
                      let n = t.attrs.checked === !0;
                      return (
                        n !== c.checked &&
                          ((c = { ...c, checked: n }),
                          this.entries.set(s, c),
                          (this.changed = !0),
                          i.setAttribute(`data-checked`, String(n))),
                        !0
                      );
                    },
                    ignoreMutation: (e) =>
                      o.contains(e.target) ||
                      (e.type === `attributes` && e.target === i),
                    stopEvent: (e) =>
                      e.target instanceof Node && o.contains(e.target),
                    destroy: () => {
                      this.changed = this.entries.delete(s) || this.changed;
                    },
                  }
                );
              },
            },
          },
          view: () => (
            this.publish(),
            {
              update: () => this.publish(),
              destroy: () => {
                (this.entries.clear(), (this.changed = !0), this.publish());
              },
            }
          ),
        });
        toggleSelectedCheckboxes(e) {
          if (!e.editable) return !1;
          let { doc: t, selection: n } = e.state,
            r = new Map(),
            i = (e) => {
              for (let t = e.depth; t > 0; --t) {
                let n = e.node(t);
                if (n.type.name === `task_list_item`) {
                  r.set(e.before(t), n);
                  return;
                }
              }
            };
          if (
            (n.empty
              ? i(n.$from)
              : t.nodesBetween(n.from, n.to, (e, r) => {
                  if (!e.isTextblock) return !0;
                  let a = r + 1,
                    o = a + e.content.size;
                  return (
                    a < n.to &&
                      o >= n.from &&
                      (o !== n.from || e.content.size === 0) &&
                      i(t.resolve(a)),
                    !1
                  );
                }),
            r.size === 0)
          )
            return !1;
          let a = [...r.values()].some((e) => e.attrs.checked !== !0),
            o = e.state.tr;
          for (let [e, t] of r)
            t.attrs.checked !== a &&
              o.setNodeMarkup(e, void 0, { ...t.attrs, checked: a });
          return (e.dispatch(o), !0);
        }
        publish() {
          this.changed &&
            ((this.changed = !1),
            (this.snapshot = [...this.entries.values()]),
            this.listeners.forEach((e) => e()));
        }
      }));
  }))();
}
var F, I, ct;
function L() {
  return (L = e(() => {
    ((F = t(p(), 1)),
      oe(),
      Le(),
      ye(),
      de(),
      Be(),
      De(),
      f(),
      (I = v(
        s,
        (e, { get: t }) => {
          let n = new Map();
          if (!t(ce) || t(j) == null) return n;
          let { data: r, isError: i, isFetching: o } = t(je, e);
          for (let e of r?.items ?? [])
            n.set(
              e.page_id,
              `title` in e
                ? { status: `resolved`, page: e }
                : { status: `unavailable` },
            );
          for (let a of e.targetPageIds) {
            let e = n.get(a);
            if (e?.status === `unavailable`) continue;
            let s = t(Te, a);
            if (s != null) {
              let e =
                s.serverPageId == null
                  ? s.metadata
                  : (t(He, a) ?? s.unlistedMetadata);
              if (e != null) {
                n.set(
                  a,
                  e.access.can_read && e.deleted_at == null
                    ? {
                        status: `resolved`,
                        page: {
                          page_id: a,
                          title:
                            s.titleUpdate != null &&
                            (s.titleUpdate.sequence == null ||
                              e.projection_through_sequence <
                                s.titleUpdate.sequence)
                              ? s.titleUpdate.title
                              : (e.title ?? ``),
                        },
                      }
                    : { status: `unavailable` },
                );
                continue;
              }
            }
            e ??
              n.set(a, {
                status: i || (r != null && !o) ? `error` : `loading`,
              });
          }
          for (let [e, r] of n) {
            if (r.status !== `resolved`) continue;
            let i = t(we, e);
            i != null &&
              (!i.access.can_read || i.deleted_at != null
                ? n.set(e, { status: `unavailable` })
                : a(i) !== `page` &&
                  a(i) !== `unsupported` &&
                  n.set(e, { ...r, nativeTitle: i.title ?? void 0 }));
          }
          return n;
        },
        { isEqual: F.default },
      )),
      (ct = v(
        s,
        (e, { get: t }) => {
          let n = t(j);
          return n == null
            ? []
            : t(Ve, n).flatMap(({ localPageId: t, parentLink: n }) =>
                n?.parentPageId === e && n.status !== `saving`
                  ? [{ pageId: t, parentLink: n }]
                  : [],
              );
        },
        { isEqual: F.default },
      )));
  }))();
}
function lt(e) {
  return O.widget(e, (e) => e.dom.ownerDocument.createElement(`span`), {
    marks: [],
    side: -1,
    inlineMentionEndBoundary: !0,
  });
}
function R() {
  return (R = e(() => {
    y();
  }))();
}
function ut(e, t, r, i, a, o) {
  if (i.length !== t.length) return !1;
  let s = 0,
    c = 0,
    l,
    u = 0;
  if (e.state.doc.childCount === i.length)
    ((s = a.start),
      (u = 1),
      (l = e.state.doc.child(a.start)),
      (c = e.state.doc.resolve(0).posAtIndex(a.start)));
  else
    for (
      let t = 0;
      t < e.state.doc.childCount &&
      ((l = e.state.doc.child(t)),
      (u = A(
        e.state.doc.type.createChecked(e.state.doc.attrs, D.from(l)),
        r,
      ).length),
      !(a.start < s + u));
      t += 1
    )
      ((s += u), (c += l.nodeSize), (l = void 0));
  if (l == null || u === 0 || i.length - a.suffix > s + u) return !1;
  let d = N(e.state.doc, t.slice(s, s + u), r);
  if (d.childCount !== 1) return !1;
  let f = d.child(0);
  if (f.type !== l.type) return !1;
  let p = M(l),
    m = M(f),
    h = !p.sameMarkup(m),
    g = p.content.findDiffStart(m.content),
    _ = p.content.findDiffEnd(m.content),
    v = e.state.tr;
  if (g != null && _ != null) {
    if (_.a < g || _.b < g) {
      let e = _.b - _.a;
      ((_.a = g + Math.max(0, -e)), (_.b = g + Math.max(0, e)));
    }
    v.step(new n(c + 1 + g, c + 1 + _.a, f.slice(g, _.b)));
  } else if (!h) return !1;
  h && v.setNodeMarkup(c, void 0, f.attrs, f.marks);
  let y = v.doc.nodeAt(c);
  return (
    y != null && Ge(y, t.slice(s, s + u), r),
    o(v, u === 1 ? [s] : []),
    !0
  );
}
function dt(e, t, n, r, { start: i, suffix: a }, o) {
  let s = e.state.doc;
  if (s.childCount !== r.length || t.length === 0) return !1;
  let c = t.slice(i, t.length - a),
    l = c.length === 0 ? D.empty : N(s, c, n).content;
  if (l.childCount !== c.length) return !1;
  for (
    let e = Math.max(0, i - 1);
    e <= Math.min(s.childCount - 1, r.length - a);
    e += 1
  )
    if (/^(?:list|ordered_list)$/u.test(s.child(e).type.name)) return !1;
  for (let e = 0; e < l.childCount; e += 1)
    if (/^(?:list|ordered_list)$/u.test(l.child(e).type.name)) return !1;
  let u = s.resolve(0);
  return (
    o(
      e.state.tr.replaceWith(u.posAtIndex(i), u.posAtIndex(r.length - a), l),
      c.map((e, t) => i + t),
    ),
    !0
  );
}
function ft(e, t, n, r, i) {
  let a = e.state.doc;
  if (a.childCount !== r.length || a.childCount !== t.length) return !1;
  let o = [],
    s = 0;
  for (let e = 0; e < r.length; e += 1) {
    let i = a.child(e),
      c = s + i.nodeSize;
    if (!z(r[e], t[e])) {
      if (/^(?:list|ordered_list)$/u.test(i.type.name)) return !1;
      let r = N(a, [t[e]], n);
      if (
        r.childCount !== 1 ||
        /^(?:list|ordered_list)$/u.test(r.child(0).type.name)
      )
        return !1;
      o.push({ from: s, index: e, node: r.child(0), to: c });
    }
    s = c;
  }
  if (o.length < 2) return !1;
  let c = o[0],
    l = o[o.length - 1],
    u = a.content.content.slice(c.index, l.index + 1),
    d = [];
  for (let e of o) {
    u[e.index - c.index] = e.node;
    let t = M(a.child(e.index)),
      n = M(e.node),
      r = t.content.findDiffStart(n.content),
      i = t.content.findDiffEnd(n.content);
    !t.sameMarkup(n) || r == null || i == null || i.a < r || i.b < r
      ? d.push(e.from, e.to - e.from, e.node.nodeSize)
      : d.push(e.from + 1 + r, i.a - r, i.b - r);
  }
  let f = e.state.tr;
  return (
    (f =
      o.length === 2 && d[0] + d[1] === d[3]
        ? f.replaceWith(l.from, l.to, l.node).replaceWith(c.from, c.to, c.node)
        : f.step(new ht(c.from, l.to, new se(D.fromArray(u), 0, 0), d))),
    i(
      f,
      o.map(({ index: e }) => e),
    ),
    !0
  );
}
function pt(
  e,
  t,
  r = Oe({
    isRichTableCellSupportEnabled:
      !e.state.schema.nodes.table_cell.inlineContent,
  }),
  i,
) {
  let a = A(e.state.doc, r),
    o = Math.min(a.length, t.length),
    s = 0;
  for (; s < o && z(a[s], t[s]); ) s += 1;
  if (s === a.length && s === t.length) return !1;
  let c = 0;
  for (; c < o - s && z(a[a.length - c - 1], t[t.length - c - 1]); ) c += 1;
  let l = (n, a) => {
    mt(e, n, i);
    let o = e.state.doc;
    if (a == null) k(o, t, r);
    else if (o.childCount === t.length)
      for (let e of a)
        k(o.type.createChecked(o.attrs, D.from(o.child(e))), [t[e]], r);
    Ge(o, t, r);
  };
  if (
    ut(e, t, r, a, { start: s, suffix: c }, l) ||
    ft(e, t, r, a, l) ||
    dt(e, t, r, a, { start: s, suffix: c }, l)
  )
    return !0;
  let u = N(e.state.doc, t, r),
    d = M(e.state.doc).content,
    f = M(u).content;
  if (d.eq(f)) return !1;
  let p = d.findDiffStart(f),
    m = d.findDiffEnd(f),
    h = e.state.tr;
  if (p != null && m != null) {
    if (m.a < p || m.b < p) {
      let e = m.b - m.a;
      ((m.a = p + Math.max(0, -e)), (m.b = p + Math.max(0, e)));
    }
    h = h.step(new n(p, m.a, u.slice(p, m.b)));
  } else h = h.replaceWith(0, e.state.doc.content.size, u.content);
  return (l(h), !0);
}
function mt(e, t, n) {
  let r = n?.(t);
  r != null && !r.eq(t.selection) && t.setSelection(r);
  let i = r == null ? null : e.state.storedMarks;
  (r ?? t.setStoredMarks(null),
    e.dispatch(t.setMeta(V, !0).setMeta(We, !0).setMeta(`addToHistory`, !1)),
    i != null &&
      e.state.selection instanceof l &&
      e.state.selection.empty &&
      e.dispatch(
        e.state.tr.setStoredMarks(
          e.state.selection.$from.parent.type.allowedMarks(i),
        ),
      ));
}
function z(e, t) {
  return (
    e === t ||
    (e.kind === t.kind &&
      e.markdown === t.markdown &&
      e.layout === t.layout &&
      (0, B.default)(e.image ?? null, t.image ?? null) &&
      (0, B.default)(e.images ?? [], t.images ?? []) &&
      (0, B.default)(e.visualization ?? null, t.visualization ?? null) &&
      (0, B.default)(e.codeWrap, t.codeWrap) &&
      (0, B.default)(e.tableWidths, t.tableWidths) &&
      (0, B.default)(e.tableRowHeights, t.tableRowHeights))
  );
}
var B, V, ht;
function H() {
  return (H = e(() => {
    (Ee(),
      Re(),
      (B = t(p(), 1)),
      re(),
      T(),
      fe(),
      Fe(),
      (V = `spacePageEditorProjection`),
      (ht = class extends n {
        ranges;
        constructor(e, t, n, r) {
          (super(e, t, n), (this.ranges = r));
        }
        getMap() {
          return new me(this.ranges);
        }
      }));
  }))();
}
function gt(
  {
    getLink: e,
    getPendingLinks: t,
    loadingPageLabel: n,
    loadErrorLabel: r,
    onOpen: a,
    unavailablePageLabel: s,
    untitledPageLabel: u,
  },
  d,
) {
  let f = (t) => {
      let o = [];
      for (let {
        authoredLabel: l,
        blockId: f,
        from: p,
        isMention: m,
        pageId: g,
        to: _,
        remove: v,
      } of t) {
        let t = e(g),
          y = t.status === `resolved` || t.status === `unresolved`,
          b =
            (t.status === `resolved` ? t.nativeTitle : void 0) ||
            l ||
            (t.status === `resolved`
              ? t.page.title.trim() || u
              : { unresolved: u, loading: n, error: r, unavailable: s }[
                  t.status
                ]),
          x =
            t.status === `resolved` ||
            (l.length > 0 && t.status !== `unavailable`)
              ? Ie(
                  b,
                  void 0,
                  void 0,
                  t.status === `resolved` ? t.page.symbol : void 0,
                )
              : null,
          S = {
            pageId: g,
            length: _ - p,
            text: x?.title ?? b,
            element: null,
            widget: null,
            iconElement: null,
          },
          C = new WeakMap(),
          w = new WeakMap();
        (o.push(
          O.widget(
            p,
            (n) => {
              let r = C.get(n);
              if (r != null) return ((r.references += 1), r.dom);
              S.element = n.dom.ownerDocument.createElement(`span`);
              let o = x?.icon ?? te;
              t.status === `unavailable`
                ? (o = Je)
                : t.status === `resolved` &&
                  (o = (0, Tt.createElement)(Ne, {
                    href: c({ kind: `page`, id: g }),
                    title: b,
                  }));
              let s = ee({
                dataAttributes: { "aria-label": b, role: `group` },
                fontWeight: `inherit`,
                icon: o,
                interactive: y,
                text: S.text,
                textElement: S.element,
              });
              S.iconElement = i(s)?.container ?? null;
              let l = n.dom.ownerDocument.createElement(`span`);
              return (
                (S.widget = l),
                (l.contentEditable = `false`),
                (l.dataset.pageLinkTooltip =
                  y && v == null
                    ? new URL(
                        `/space/${encodeURIComponent(g)}${f == null ? `` : `#${f}`}`,
                        h,
                      ).toString()
                    : b),
                l.append(s),
                d.register(l, s),
                y &&
                  ((l.dataset.pageLinkId = g),
                  l.setAttribute(`data-inline-mention-interactive`, ``),
                  l.setAttribute(`role`, `button`),
                  (l.tabIndex = 0),
                  l.classList.add(`cursor-pointer`),
                  s.classList.add(`cursor-pointer`),
                  l.addEventListener(`click`, (t) => {
                    (t.preventDefault(), t.stopPropagation());
                    let n = e(g);
                    (n.status === `resolved` || n.status === `unresolved`) &&
                      a(g, f, t);
                  }),
                  l.addEventListener(`keydown`, (e) => {
                    (e.key === `Enter` || e.key === ` `) &&
                      (e.preventDefault(), e.stopPropagation(), l.click());
                  })),
                C.set(n, { dom: l, references: 1 }),
                w.set(l, n),
                l
              );
            },
            {
              marks: [],
              side: 1,
              remove: v,
              pageLinkLabel: S,
              destroy: (e) => {
                let t = w.get(e),
                  n = t == null ? void 0 : C.get(t);
                if (t != null && n != null) {
                  if ((--n.references, n.references > 0)) return;
                  (C.delete(t), w.delete(e));
                }
                (e.contains(S.element) &&
                  ((S.element = null),
                  (S.widget = null),
                  (S.iconElement = null)),
                  d.unregister(e));
              },
            },
          ),
        ),
          p !== _ &&
            (o.push(
              m
                ? O.node(
                    p,
                    _,
                    { "aria-hidden": `true`, class: `hidden` },
                    { authoredLabel: l, blockId: f, isMention: m, pageId: g },
                  )
                : O.inline(
                    p,
                    _,
                    { "aria-hidden": `true`, class: `hidden` },
                    { authoredLabel: l, blockId: f, isMention: m, pageId: g },
                  ),
            ),
            m || o.push(lt(_))));
      }
      return o;
    },
    p = (e) =>
      m.create(
        e,
        f(
          t?.(e).map(({ pageId: e, label: t, position: n, remove: r }) => ({
            authoredLabel: t ?? ``,
            pageId: e,
            from: n,
            isMention: !1,
            to: n,
            remove: r,
          })) ?? [],
        ),
      ),
    g = (e) => {
      let t = G(e);
      return {
        decorations: m.create(e, f(t)),
        pendingDecorations: p(e),
        targetIds: [...new Set(t.map(({ pageId: e }) => e))].sort((e, t) =>
          e.localeCompare(t),
        ),
      };
    };
  return new x({
    key: X,
    view(e) {
      let t = new Set(),
        n = (e, n) => {
          let r = X.getState(e.state);
          if (
            n != null &&
            e.state.selection.eq(n.selection) &&
            r === X.getState(n)
          )
            return;
          let i = new Set(),
            { selection: a } = e.state,
            o = e.dom.ownerDocument.getSelection(),
            s = o?.rangeCount ? o.getRangeAt(0) : null;
          if (s != null && !s.collapsed && a instanceof l)
            for (let { spec: e } of [
              ...(r?.decorations.find(a.from, a.to) ?? []),
              ...(r?.pendingDecorations.find(a.from, a.to) ?? []),
            ]) {
              let t = e.pageLinkLabel;
              t?.iconElement != null &&
                s.comparePoint(t.iconElement, 0) === 0 &&
                s.comparePoint(
                  t.iconElement,
                  t.iconElement.childNodes.length,
                ) === 0 &&
                i.add(t.iconElement);
            }
          for (let e of t)
            i.has(e) || e.removeAttribute(`data-page-link-icon-selected`);
          for (let e of i)
            t.has(e) || e.setAttribute(`data-page-link-icon-selected`, ``);
          t = i;
        },
        r = () => n(e);
      return (
        e.dom.ownerDocument.addEventListener(`selectionchange`, r),
        n(e),
        {
          update: n,
          destroy() {
            e.dom.ownerDocument.removeEventListener(`selectionchange`, r);
            for (let e of t) e.removeAttribute(`data-page-link-icon-selected`);
          },
        }
      );
    },
    props: {
      createSelectionBetween(e, t, n) {
        let r = e.dom.ownerDocument.getSelection();
        if (r == null || t.doc !== e.state.doc) return null;
        let i = (t, n, r) => {
            let i = X.getState(e.state)?.decorations;
            for (let { from: e, spec: a } of i?.find(t, t) ?? []) {
              let i = a.pageLinkLabel;
              if (
                e === t &&
                n === i?.widget?.parentNode &&
                n?.childNodes[r - 1] === i.widget
              )
                return e + i.length;
            }
            return t;
          },
          a = i(t.pos, r.anchorNode, r.anchorOffset),
          o = i(n.pos, r.focusNode, r.focusOffset);
        if (a === t.pos && o === n.pos) return null;
        let s = e.domAtPos(a, -1),
          c = e.domAtPos(o, -1);
        return (
          r.setBaseAndExtent(s.node, s.offset, c.node, c.offset),
          l.create(e.state.doc, a, o)
        );
      },
      decorations(e) {
        let t = X.getState(e);
        return t?.decorations.add(e.doc, t.pendingDecorations.find());
      },
      handleKeyDown(e, t) {
        let { selection: n } = e.state;
        if (t.key === `ArrowLeft` || t.key === `ArrowRight`) {
          if (t.altKey || t.ctrlKey || t.metaKey) return !1;
          let r = J(e.state, n.head, n.head).find((e) =>
            t.key === `ArrowLeft`
              ? n.head > e.from && n.head <= e.to
              : n.head >= e.from && n.head < e.to,
          );
          if (r == null) return !1;
          let i = t.key === `ArrowLeft` ? r.from : r.to;
          return (
            e.dispatch(
              e.state.tr
                .setSelection(
                  l.create(e.state.doc, t.shiftKey ? n.anchor : i, i),
                )
                .scrollIntoView(),
            ),
            !0
          );
        }
        if (!e.editable || (t.key !== `Backspace` && t.key !== `Delete`))
          return !1;
        let r = K(e, n.from, n.to);
        if (n.empty && r) return !0;
        if (t.altKey || t.ctrlKey || t.metaKey) return !1;
        if (!n.empty) {
          let t = q(e.state, n.from, n.to);
          return t.from === n.from && t.to === n.to
            ? !1
            : (e.dispatch(e.state.tr.delete(t.from, t.to).scrollIntoView()),
              !0);
        }
        let { from: i } = n,
          a = J(e.state, i, i).find((e) =>
            t.key === `Backspace`
              ? i > e.from && i <= e.to
              : i >= e.from && i < e.to,
          );
        return (
          a != null &&
          (e.dispatch(e.state.tr.delete(a.from, a.to).scrollIntoView()), !0)
        );
      },
      handleTextInput(e, t, n, r) {
        t !== n && K(e, t, n);
        let i = q(e.state, t, n);
        return i.from === t && i.to === n
          ? !1
          : (e.dispatch(
              e.state.tr.insertText(r, i.from, i.to).scrollIntoView(),
            ),
            !0);
      },
    },
    state: {
      apply(e, t, n, r) {
        if (e.getMeta(X)) {
          if (e.docChanged) return g(r.doc);
          let n = t.decorations
            .find(void 0, void 0, Y)
            .flatMap(({ from: e, spec: t, to: n }) => {
              let { authoredLabel: r, blockId: i, isMention: a, pageId: o } = t;
              return typeof o == `string`
                ? [
                    {
                      authoredLabel: r,
                      blockId: i,
                      from: e,
                      isMention: a,
                      pageId: o,
                      to: n,
                    },
                  ]
                : [];
            });
          return {
            decorations: m.create(r.doc, f(n)),
            pendingDecorations: p(r.doc),
            targetIds: t.targetIds,
          };
        }
        if (!e.docChanged) return t;
        let i = e.getMeta(`appendedTransaction`),
          a =
            e.getMeta(`spacePageEditorProjection`) === !0 ||
            (i instanceof w && i.getMeta(`spacePageEditorProjection`) === !0);
        if (
          !a &&
          e.steps.every(
            (e) =>
              (e instanceof o || e instanceof E) && e.mark.type.name !== `link`,
          )
        )
          return t;
        let s = !1,
          c = t.decorations.map(e.mapping, r.doc, {
            onRemove: (e) => {
              s ||= Y(e);
            },
          });
        for (let t of wt([e], r.doc)) {
          let e = c.find(t.from, t.to),
            n = t.from,
            i = t.to;
          for (let t of e) ((n = Math.min(n, t.from)), (i = Math.max(i, t.to)));
          let a = G(r.doc, n, i);
          for (let e of a) ((n = Math.min(n, e.from)), (i = Math.max(i, e.to)));
          let o = c
            .find(n, i)
            .filter((e) =>
              e.from === e.to
                ? e.from >= n &&
                  (e.from < i ||
                    (e.from === i && e.spec.inlineMentionEndBoundary === !0))
                : e.from < i && e.to > n,
            );
          (o.length !== 0 || a.length !== 0) &&
            ((s = !0), (c = c.remove(o).add(r.doc, f(G(r.doc, n, i)))));
        }
        return {
          decorations: c,
          pendingDecorations: a
            ? p(r.doc)
            : t.pendingDecorations.map(e.mapping, r.doc),
          targetIds: s
            ? [
                ...new Set(
                  c.find(void 0, void 0, Y).flatMap(({ spec: e }) => {
                    let { pageId: t } = e;
                    return typeof t == `string` ? [t] : [];
                  }),
                ),
              ].sort((e, t) => e.localeCompare(t))
            : t.targetIds,
        };
      },
      init(e, t) {
        return g(t.doc);
      },
    },
  });
}
function _t(e) {
  let t = X.getState(e);
  return [
    ...(t?.decorations.find() ?? []),
    ...(t?.pendingDecorations.find() ?? []),
  ]
    .flatMap(({ from: e, spec: t }) => {
      let n = t.pageLinkLabel;
      return n == null
        ? []
        : [
            {
              id: `${e}:${n.pageId}`,
              targetId: n.pageId,
              from: e,
              to: e + n.length,
              text: n.text,
              element: n.element,
            },
          ];
    })
    .sort((e, t) => e.from - t.from);
}
function vt(e) {
  return X.getState(e)?.targetIds ?? [];
}
function yt(e) {
  return !!X.getState(e)?.pendingDecorations.find(
    e.selection.from,
    e.selection.to,
  ).length;
}
function bt(e) {
  e.isDestroyed || e.dispatch(e.state.tr.setMeta(X, !0));
}
function xt(e, t) {
  let n = U(e.state, t);
  n != null && (e.dispatch(n.scrollIntoView()), e.focus());
}
function U(e, t, n, r = ``) {
  let i = e.schema.nodes.pageReferenceMention;
  if (i == null) return null;
  let a = i.create({ path: c({ kind: `page`, id: t }), title: r });
  return n == null
    ? e.tr.replaceSelectionWith(a, !1)
    : e.tr.replaceRangeWith(n, n, a);
}
function W(e) {
  let t = d(e);
  return t?.kind === `page` ? t.id : St(e);
}
function St(e) {
  let t = e.startsWith(`page:`) ? e.slice(5) : ``;
  return /^page_[A-Za-z0-9][A-Za-z0-9_-]{0,122}$/u.test(t) ? t : null;
}
function G(e, t = 0, n = e.content.size) {
  let r = [];
  if (t >= n) return r;
  let i;
  return (
    e.nodesBetween(t, n, (e, t) => {
      if (e.type.name === `pageReferenceMention`) {
        let n = e.attrs.path,
          a = typeof n == `string` ? d(n) : null;
        return (
          a?.kind === `page` &&
            r.push({
              authoredLabel: e.attrs.title,
              blockId: a.blockId,
              from: t,
              isMention: !0,
              pageId: a.id,
              to: t + e.nodeSize,
            }),
          (i = void 0),
          !1
        );
      }
      if (!e.isText) {
        i = void 0;
        return;
      }
      let n = e.marks.find((e) => e.type.name === `link`)?.attrs.href,
        a = typeof n == `string` ? d(n) : null,
        o = typeof n == `string` ? W(n) : null;
      if (o == null) {
        i = void 0;
        return;
      }
      let s = r.at(-1),
        c = t + e.nodeSize;
      (s?.pageId === o && s.to === t && i === n
        ? ((s.authoredLabel += e.textContent), (s.to = c))
        : r.push({
            authoredLabel: e.textContent,
            blockId: a?.kind === `page` ? a.blockId : void 0,
            from: t,
            isMention: !1,
            pageId: o,
            to: c,
          }),
        (i = n));
    }),
    r
  );
}
function Ct(e) {
  let { selection: t } = e.state;
  if (!t.empty) for (let { $from: n, $to: r } of t.ranges) K(e, n.pos, r.pos);
  let n = e.state.tr;
  if (t.ranges.length > 1) return n;
  let r = q(e.state, t.from, t.to);
  return r.from === t.from && r.to === t.to
    ? n
    : n.setSelection(l.create(n.doc, r.from, r.to));
}
function K(e, t, n) {
  let r = X.getState(e.state)?.pendingDecorations.find(t, n);
  for (let { spec: e } of r ?? []) {
    let t = e.remove;
    t?.();
  }
  return (r?.length ?? 0) > 0;
}
function q(e, t, n) {
  let r = t,
    i = n;
  for (let a of J(e, t, n))
    ((t === n && t > a.from && t < a.to) || (t < a.to && n > a.from)) &&
      ((r = Math.min(r, a.from)), (i = Math.max(i, a.to)));
  return { from: r, to: i };
}
function J(e, t, n) {
  let r = X.getState(e)?.decorations;
  return r == null
    ? []
    : r
        .find(Math.max(0, t - 1), Math.min(e.doc.content.size, n + 1), Y)
        .flatMap(({ from: e, spec: t, to: n }) => {
          let { authoredLabel: r, blockId: i, isMention: a, pageId: o } = t;
          return typeof o == `string`
            ? [
                {
                  authoredLabel: r,
                  blockId: i,
                  from: e,
                  isMention: a,
                  pageId: o,
                  to: n,
                },
              ]
            : [];
        });
}
function Y(e) {
  return e.pageId != null;
}
function wt(e, t) {
  let n = new ne();
  for (let t of e) n.appendMapping(t.mapping);
  let r = [],
    i = 0;
  for (let a of e)
    for (let e of a.steps) {
      let a = n.slice(i + 1),
        s = (e, n, i, o) => {
          let s = Math.max(0, a.map(i, -1) - 1),
            c = Math.min(t.content.size, a.map(o, 1) + 1),
            l = r.at(-1);
          l != null && s <= l.to && c >= l.from
            ? ((l.from = Math.min(l.from, s)), (l.to = Math.max(l.to, c)))
            : r.push({ from: s, to: c });
        };
      (e instanceof le
        ? s(e.pos, e.pos + 1, e.pos, e.pos + 1)
        : e instanceof o || e instanceof E
          ? s(e.from, e.to, e.from, e.to)
          : n.maps[i].forEach(s),
        (i += 1));
    }
  return r;
}
var Tt, X;
function Z() {
  return (Z = e(() => {
    (T(),
      fe(),
      y(),
      ge(),
      ue(),
      (Tt = ie()),
      _e(),
      qe(),
      ve(),
      R(),
      H(),
      ke(),
      Ke(),
      (X = new be(`spacePageLinks`)));
  }))();
}
function Et(
  e,
  t,
  {
    checkboxes: n,
    loadingLabels: r,
    plugins: i = [],
    onOpenLink: a,
    pageLinks: o,
  },
) {
  let s,
    c,
    l =
      o == null
        ? []
        : [
            gt(
              {
                getLink: (e) => s?.get(e) ?? { status: `loading` },
                loadingPageLabel: o.intl.formatMessage({
                  id: `codex.space.page.linkLoading`,
                  defaultMessage: `Loading page…`,
                  description: `Label for a Page link while its title and access are being checked`,
                }),
                loadErrorLabel: o.intl.formatMessage({
                  id: `codex.space.page.linkLoadError`,
                  defaultMessage: `Couldn’t load page`,
                  description: `Status shown for an unlabeled Page link when its details could not be loaded`,
                }),
                unavailablePageLabel: o.intl.formatMessage({
                  id: `codex.space.page.linkPrivate`,
                  defaultMessage: `Unavailable page`,
                  description: `Replacement text for a linked Page that is unavailable to the current viewer, without revealing its title or why it is unavailable`,
                }),
                untitledPageLabel: o.intl.formatMessage(Ae.untitled),
                onOpen: (e, t, n) => {
                  let r = new URL(`/space/${encodeURIComponent(e)}`, h);
                  (t != null && (r.hash = t), a?.(n, r.toString()));
                },
              },
              o.icons,
            ),
            new x({ view: () => ({ destroy: () => c?.() }) }),
          ],
    d = new g(e, {
      state: u.create({ doc: M(t), plugins: [n.plugin, Qe(), ...i, ...l] }),
      attributes: {
        class: `${Ye.content} ${et.PageDocument} ${et.PagePreview}`,
      },
      editable: () => !1,
      handleScrollToSelection: () => !0,
      nodeViews:
        r == null
          ? void 0
          : {
              [Pe]: () => ({ dom: Q(e.ownerDocument, `div`, r.visualization) }),
              pageReferenceMention: () => ({
                dom: Q(e.ownerDocument, `span`, r.pageReference),
              }),
            },
      markViews: {
        link: (t) => {
          if (
            r != null &&
            typeof t.attrs.href == `string` &&
            W(t.attrs.href) != null
          ) {
            let t = Q(e.ownerDocument, `span`, r.pageReference),
              n = e.ownerDocument.createElement(`span`);
            return (
              (n.hidden = !0),
              n.setAttribute(`aria-hidden`, `true`),
              t.append(n),
              { dom: t, contentDOM: n }
            );
          }
          let n = e.ownerDocument.createElement(`a`),
            i = typeof t.attrs.href == `string` ? Me(t.attrs.href) : void 0;
          if (a != null && typeof i == `string`) {
            n.setAttribute(`href`, i);
            let e = (e) => {
              (e.preventDefault(), a(e, i));
            };
            (n.addEventListener(`click`, e), n.addEventListener(`auxclick`, e));
          }
          return { dom: n, contentDOM: n };
        },
      },
    });
  if (o != null) {
    let e = vt(d.state);
    e.length > 0 &&
      (c = o.scope.watch(({ get: t }) => {
        ((s = t(I, { sourcePageId: o.pageId, targetPageIds: e })), bt(d));
      }));
  }
  return d;
}
function Dt(e, t) {
  let n = M(t),
    r = e.state.doc,
    i = r.content.findDiffStart(n.content),
    a = r.content.findDiffEnd(n.content);
  if (i == null || a == null) return;
  let o = i - Math.min(a.a, a.b);
  o > 0 && ((a.a += o), (a.b += o));
  let s = e.state.tr.replace(i, a.a, n.slice(i, a.b));
  e.updateState(e.state.apply(s));
}
function Q(e, t, n) {
  let r = e.createElement(t);
  return (
    (r.className = `loading-shimmer-pure-text text-sm text-secondary select-none`),
    r.setAttribute(`role`, `status`),
    r.setAttribute(`aria-label`, n),
    (r.textContent = n),
    r
  );
}
function $() {
  return ($ = e(() => {
    (Xe(), T(), y(), ge(), Ue(), ze(), Ce(), Fe(), L(), Ze(), Z(), $e());
  }))();
}
export {
  ct as C,
  at as D,
  tt as E,
  I as S,
  st as T,
  H as _,
  U as a,
  R as b,
  _t as c,
  xt as d,
  X as f,
  mt as g,
  V as h,
  gt as i,
  yt as l,
  bt as m,
  $ as n,
  Ct as o,
  W as p,
  Dt as r,
  vt as s,
  Et as t,
  Z as u,
  pt as v,
  ot as w,
  L as x,
  lt as y,
};
//# sourceMappingURL=preview-e82ba5bea81b.js.map
