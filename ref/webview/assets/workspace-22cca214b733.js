import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as n,
  Al as r,
  Ev as i,
  FE as a,
  Fen as o,
  Fv as s,
  GJt as c,
  GS as l,
  Gjt as u,
  Hcn as d,
  IE as f,
  JJt as p,
  KJt as m,
  KS as h,
  LE as g,
  Lun as _,
  Lv as v,
  M9t as y,
  ME as b,
  Nin as x,
  Nv as S,
  Oin as C,
  P9t as w,
  PE as T,
  Q3 as E,
  QT as D,
  Qcn as O,
  R9t as k,
  RE as A,
  Rin as ee,
  Sin as j,
  US as M,
  Ucn as N,
  Uen as P,
  W9t as F,
  WS as te,
  Wjt as ne,
  XT as re,
  YAt as ie,
  YS as I,
  ZS as L,
  _C as R,
  _E as z,
  _en as B,
  _tt as ae,
  aS as V,
  ajt as oe,
  cC as se,
  cfn as H,
  cjt as ce,
  dE as le,
  dYt as ue,
  den as U,
  eC as de,
  eln as W,
  ex as fe,
  f7t as pe,
  fE as me,
  gC as G,
  gtt as he,
  hE as ge,
  i6 as _e,
  iS as ve,
  ix as ye,
  j9t as be,
  jjt as xe,
  kjt as Se,
  kl as Ce,
  lkt as we,
  m7t as Te,
  mC as Ee,
  mkt as De,
  ny as Oe,
  oS as ke,
  ox as Ae,
  pC as je,
  pE as Me,
  qAt as Ne,
  qJt as Pe,
  r6 as Fe,
  rS as Ie,
  sfn as K,
  tC as Le,
  tS as Re,
  tjt as ze,
  uYt as Be,
  vC as Ve,
  vtt as He,
  y7t as Ue,
  z9t as We,
} from "./app-shared-122c56612a72.js";
import {
  $$ as Ge,
  D$ as Ke,
  D5t as qe,
  F$ as Je,
  F1t as Ye,
  F9t as Xe,
  FGn as Ze,
  Fqt as Qe,
  G2t as $e,
  GFn as et,
  H$t as tt,
  Hl as nt,
  J1t as rt,
  JGn as it,
  Jen as at,
  KFn as ot,
  Ktn as st,
  N$ as ct,
  N1t as lt,
  Nqt as ut,
  P$ as dt,
  P9t as ft,
  Q$ as pt,
  Q7 as mt,
  R$ as ht,
  T$ as gt,
  Ul as _t,
  Utn as vt,
  V$t as yt,
  X$ as bt,
  Yen as xt,
  Z$ as St,
  _2 as Ct,
  _Yt as wt,
  _l as Tt,
  bI as Et,
  cI as Dt,
  ctn as Ot,
  dtn as kt,
  e1 as At,
  eyn as jt,
  g9t as Mt,
  hI as Nt,
  j9t as Pt,
  m9t as Ft,
  q1t as It,
  q2t as Lt,
  qFn as Rt,
  qtn as zt,
  t9 as Bt,
  twn as Vt,
  tyn as Ht,
  vYt as Ut,
  vl as Wt,
  w$ as Gt,
  y2 as Kt,
  yKn as qt,
} from "./app-initial-69cd8dbddec5.js";
import { Hl as Jt, Ul as Yt, Wl as Xt } from "./app-primary-1a9a7a89414a.js";
import { n as Zt, t as Qt } from "./artifact-operation-metrics-22937a761673.js";
import { n as $t, t as en } from "./writing-block-theme-61c0ed2a12ed.js";
import {
  n as tn,
  t as nn,
} from "./writing-block-editor-styles-90146127a9c9.js";
import {
  D as rn,
  E as an,
  T as on,
  n as sn,
  t as cn,
  w as ln,
} from "./preview-e82ba5bea81b.js";
import { n as un, t as dn } from "./editor.module-7f2d4f30504f.js";
import { i as fn, n as pn, r as mn, t as hn } from "./images-70988b9aa940.js";
import { r as gn, t as _n } from "./presentation-9e74850b0c36.js";
import { n as vn, t as yn } from "./page-activity-panel-65583e0b24ff.js";
import { n as bn, t as xn } from "./render-f931186a7267.js";
import { n as Sn, t as Cn } from "./checkpoint-b4d8338061aa.js";
import { i as wn, n as Tn, r as En, t as Dn } from "./editors-46b61b2b81ac.js";
function On(e) {
  let t = (0, kn.c)(9),
    { change: n, target: r, view: i } = e,
    a = (0, An.useRef)(null),
    o,
    s;
  (t[0] !== n || t[1] !== r || t[2] !== i
    ? ((o = () => {
        let e = a.current,
          t = e?.parentElement,
          o = n?.id === `title` ? t?.querySelector(`h1`) : r,
          s = t?.querySelector(`[data-page-reading-column]`);
        if (n == null || o == null || e == null || t == null || s == null)
          return;
        let c = [o],
          l = i.current;
        n.id !== `title` &&
          n.mode !== `diff` &&
          n.kind !== `removed` &&
          n.after != null &&
          l != null &&
          l.state.doc.nodesBetween(n.from, n.to, (e, t) => {
            let n = l.nodeDOM(t);
            return (n instanceof HTMLElement && c.push(n), !1);
          });
        let u = () => {
          let n = t.getBoundingClientRect(),
            r = o.getBoundingClientRect(),
            i = s.getBoundingClientRect(),
            a = t.currentCSSZoom || 1,
            l = i.left,
            u = i.right,
            d = r.bottom;
          for (let e of c) {
            d = Math.max(d, e.getBoundingClientRect().bottom);
            for (let t of e.querySelectorAll(`[data-page-block-viewport]`)) {
              let e = t.getBoundingClientRect();
              ((l = Math.min(l, e.left)), (u = Math.max(u, e.right)));
            }
          }
          ((e.style.top = `${(r.top - n.top) / a + t.scrollTop}px`),
            (e.style.left = `${(l - n.left) / a + t.scrollLeft}px`),
            (e.style.width = `${(u - l) / a}px`),
            (e.style.height = `${(d - r.top) / a}px`));
        };
        u();
        let d = new ResizeObserver(u);
        return (
          c.forEach((e) => d.observe(e)),
          d.observe(t),
          s.parentElement != null && d.observe(s.parentElement),
          () => d.disconnect()
        );
      }),
      (s = [n, r, i]),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = o),
      (t[4] = s))
    : ((o = t[3]), (s = t[4])),
    (0, An.useLayoutEffect)(o, s));
  let c = n == null,
    l,
    u;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, jn.jsx)(`span`, {
        className: `absolute -inset-x-2 -inset-y-1 rounded-md bg-text/5`,
      })),
      (u = (0, jn.jsx)(`span`, {
        className: `absolute inset-y-0 end-full me-4 w-0.5 rounded-full bg-text-info`,
      })),
      (t[5] = l),
      (t[6] = u))
    : ((l = t[5]), (u = t[6]));
  let d;
  return (
    t[7] === c
      ? (d = t[8])
      : ((d = (0, jn.jsxs)(`span`, {
          ref: a,
          className: `pointer-events-none absolute select-none`,
          hidden: c,
          "aria-hidden": !0,
          "data-markdown-copy": `exclude`,
          children: [l, u],
        })),
        (t[7] = c),
        (t[8] = d)),
    d
  );
}
var kn, An, jn;
function Mn() {
  return (Mn = e(() => {
    ((kn = K()), (An = H()), (jn = W()));
  }))();
}
function Nn(e) {
  let t = (0, Fn.c)(16),
    { change: n } = e,
    r = n.after ?? n.before,
    i;
  t[0] === r ? (i = t[1]) : ((i = Pn(r)), (t[0] = r), (t[1] = i));
  let a = i;
  if (n.kind === `added`) {
    let e;
    return (
      t[2] === a
        ? (e = t[3])
        : ((e = (0, In.jsx)(x, {
            id: `codex.page.versions.comparison.contentAdded`,
            defaultMessage: `{content, select, paragraph {Paragraph added} heading {Heading added} table {Table added} checklist {Checklist added} list {List added} code {Code added} sections {Sections added} other {Content added}}`,
            description: `Names the kind of content added from the comparison's starting version to the selected version`,
            values: { content: a },
          })),
          (t[2] = a),
          (t[3] = e)),
      e
    );
  }
  if (n.kind === `removed`) {
    let e;
    t[4] === n.before
      ? (e = t[5])
      : ((e = Pn(n.before)), (t[4] = n.before), (t[5] = e));
    let r;
    return (
      t[6] === e
        ? (r = t[7])
        : ((r = (0, In.jsx)(x, {
            id: `codex.page.versions.comparison.contentRemoved`,
            defaultMessage: `{content, select, paragraph {Paragraph removed} heading {Heading removed} table {Table removed} checklist {Checklist removed} list {List removed} code {Code removed} sections {Sections removed} other {Content removed}}`,
            description: `Names content that exists in the comparison's starting version but is absent from the selected version; also labels an expandable preview of large removals`,
            values: { content: e },
          })),
          (t[6] = e),
          (t[7] = r)),
      r
    );
  }
  if (
    n.blockIds.length > 1 &&
    n.mode === `before` &&
    (n.before?.type.name === `doc` || n.after?.type.name === `doc`)
  ) {
    let e;
    return (
      t[8] === a
        ? (e = t[9])
        : ((e = (0, In.jsx)(x, {
            id: `codex.page.versions.comparison.groupedContentChanged`,
            defaultMessage: `{content, select, sections {Content changed across sections} other {Several passages changed}}`,
            description: `Expandable label for a group of changed Page content shown together; individual block correspondence may be uncertain, so this does not claim a particular movement or replacement`,
            values: { content: a },
          })),
          (t[8] = a),
          (t[9] = e)),
      e
    );
  }
  if (n.formattingRanges.length > 0 && n.mode === `marker`) {
    let e;
    return (
      t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, In.jsx)(x, {
            id: `codex.page.versions.comparison.inlineFormattingChanged`,
            defaultMessage: `Formatting changed`,
            description: `The highlighted text has different inline formatting, such as bold or italic, without changing its words`,
          })),
          (t[10] = e))
        : (e = t[10]),
      e
    );
  }
  if (n.blockPresentationChanged) {
    if (n.contentChanged) {
      let e;
      return (
        t[11] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, In.jsx)(x, {
              id: `codex.page.versions.comparison.contentAndLayoutChanged`,
              defaultMessage: `Content and layout changed`,
              description: `Expandable label when a Page block's content and its width, image size, table column width, or code wrapping both changed`,
            })),
            (t[11] = e))
          : (e = t[11]),
        e
      );
    }
    let e;
    return (
      t[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, In.jsx)(x, {
            id: `codex.page.versions.comparison.layoutChanged`,
            defaultMessage: `Layout changed`,
            description: `Expandable label for a Page block whose width, image size, table column width, or code wrapping changed`,
          })),
          (t[12] = e))
        : (e = t[12]),
      e
    );
  }
  if (
    n.tableStructureChanged &&
    n.before?.type.name === `table` &&
    n.after?.type.name === `table`
  ) {
    let e;
    return (
      t[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, In.jsx)(x, {
            id: `codex.page.versions.comparison.tableStructure`,
            defaultMessage: `Table structure changed`,
            description: `Expandable label for a table whose rows, columns, or merged cells changed; opening shows both table versions`,
          })),
          (t[13] = e))
        : (e = t[13]),
      e
    );
  }
  let o =
      n.before != null && n.after != null && n.before.type !== n.after.type
        ? `content`
        : a,
    s;
  return (
    t[14] === o
      ? (s = t[15])
      : ((s = (0, In.jsx)(x, {
          id: `codex.page.versions.comparison.contentEdited`,
          defaultMessage: `{content, select, paragraph {Paragraph edited} heading {Heading changed} table {Table changed} checklist {Checklist changed} list {List changed} code {Code changed} sections {Sections changed} other {Content changed}}`,
          description: `Names the kind of Page content that changed; when expandable, opens the exact content before the change alongside the selected content`,
          values: { content: o },
        })),
        (t[14] = o),
        (t[15] = s)),
    s
  );
}
function Pn(e) {
  if (e == null) return `content`;
  if (e.type.name === `doc`)
    return e.content.content.some((e) => e.type.name === `heading`)
      ? `sections`
      : `content`;
  if (
    e.type.name === `paragraph` &&
    e.content.content.some((e) => !e.isText && e.type.name !== `hard_break`)
  )
    return `content`;
  if ([`list`, `ordered_list`].includes(e.type.name)) {
    let t = !1;
    return (
      e.descendants((e) => ((t ||= e.type.name === `task_list_item`), !t)),
      t ? `checklist` : `list`
    );
  }
  return e.type.name === `code_block` ? `code` : e.type.name;
}
var Fn, In;
function Ln() {
  return (Ln = e(() => {
    ((Fn = K()), C(), (In = W()));
  }))();
}
function Rn(e) {
  let t = (0, Un.c)(28),
    { links: n } = e,
    [r, i] = (0, Wn.useState)(!1),
    a = (0, Wn.useId)(),
    o;
  t[0] !== n.after || t[1] !== n.before
    ? ((o = [...n.before, ...n.after].every(Bn)),
      (t[0] = n.after),
      (t[1] = n.before),
      (t[2] = o))
    : (o = t[2]);
  let s = o,
    c;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, q.jsx)(x, {
        id: `codex.page.versions.comparison.linkTargetsChanged`,
        defaultMessage: `Link updated`,
        description: `Opens the previous and new destinations of changed links, relative to the selected comparison direction`,
      })),
      (t[3] = c))
    : (c = t[3]);
  let l = c;
  if (s && n.before.length === 1 && n.after.length === 1) {
    let e;
    (t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, q.jsx)(x, {
          id: `codex.page.versions.comparison.fileReferencesChanged`,
          defaultMessage: `File replaced`,
          description: `Opens details of changed file references between Page versions, showing saved filenames instead of internal file IDs`,
        })),
        (t[4] = e))
      : (e = t[4]),
      (l = e));
  } else if (s && n.before.length === 0) {
    let e;
    (t[5] === n.after.length
      ? (e = t[6])
      : ((e = (0, q.jsx)(x, {
          id: `codex.page.versions.comparison.filesAdded`,
          defaultMessage: `{count, plural, one {File added} other {Files added}}`,
          description: `Opens the saved file references added between the comparison baseline and selected Page version`,
          values: { count: n.after.length },
        })),
        (t[5] = n.after.length),
        (t[6] = e)),
      (l = e));
  } else if (s && n.after.length === 0) {
    let e;
    (t[7] === n.before.length
      ? (e = t[8])
      : ((e = (0, q.jsx)(x, {
          id: `codex.page.versions.comparison.filesRemoved`,
          defaultMessage: `{count, plural, one {File removed} other {Files removed}}`,
          description: `Opens the saved file references removed between the comparison baseline and selected Page version`,
          values: { count: n.before.length },
        })),
        (t[7] = n.before.length),
        (t[8] = e)),
      (l = e));
  } else if (n.before.length === 0) {
    let e;
    (t[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, q.jsx)(x, {
          id: `codex.page.versions.comparison.linkAdded`,
          defaultMessage: `Link added`,
          description: `Opens the destination of a hyperlink added to existing Page content`,
        })),
        (t[9] = e))
      : (e = t[9]),
      (l = e));
  } else if (n.after.length === 0) {
    let e;
    (t[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, q.jsx)(x, {
          id: `codex.page.versions.comparison.linkRemoved`,
          defaultMessage: `Link removed`,
          description: `Opens the original destination of a hyperlink removed from existing Page content`,
        })),
        (t[10] = e))
      : (e = t[10]),
      (l = e));
  } else if (s) {
    let e;
    (t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, q.jsx)(x, {
          id: `codex.page.versions.comparison.filesChanged`,
          defaultMessage: `Files changed`,
          description: `Opens saved comparison-version and selected-version file references when several attachments changed in one Page passage`,
        })),
        (t[11] = e))
      : (e = t[11]),
      (l = e));
  }
  let u;
  t[12] === l
    ? (u = t[13])
    : ((u = (0, q.jsx)(V, {
        asChild: !0,
        children: (0, q.jsx)(b, {
          color: `ghostSecondary`,
          size: `inline`,
          children: l,
        }),
      })),
      (t[12] = l),
      (t[13] = u));
  let d;
  t[14] !== s ||
  t[15] !== l ||
  t[16] !== n.after ||
  t[17] !== n.before ||
  t[18] !== r ||
  t[19] !== a
    ? ((d = r
        ? (0, q.jsxs)(`div`, {
            className: `flex min-w-0 flex-col gap-3 p-2 text-sm`,
            children: [
              (0, q.jsx)(ve, { id: a, className: `sr-only`, children: l }),
              s &&
              n.before.length === 1 &&
              n.after.length === 1 &&
              n.before[0].text === n.after[0].text
                ? (0, q.jsx)(`p`, {
                    className: `text-secondary`,
                    children: (0, q.jsx)(x, {
                      id: `codex.page.versions.comparison.sameNameReplacement`,
                      defaultMessage: `The linked file was replaced with a different file of the same name`,
                      description: `Explains why two identical filenames appear in before/after details: the saved file reference was replaced, not merely renamed`,
                    }),
                  })
                : null,
              n.before.length > 0
                ? (0, q.jsx)(Vn, {
                    links: n.before,
                    before: !0,
                    changed: n.after.length > 0,
                    filesOnly: s,
                  })
                : null,
              n.after.length > 0
                ? (0, q.jsx)(Vn, {
                    links: n.after,
                    before: !1,
                    changed: n.before.length > 0,
                    filesOnly: s,
                  })
                : null,
            ],
          })
        : null),
      (t[14] = s),
      (t[15] = l),
      (t[16] = n.after),
      (t[17] = n.before),
      (t[18] = r),
      (t[19] = a),
      (t[20] = d))
    : (d = t[20]);
  let f;
  t[21] !== d || t[22] !== a
    ? ((f = (0, q.jsx)(Ie, {
        "aria-labelledby": a,
        opaque: !0,
        onEscapeKeyDown: zn,
        children: d,
      })),
      (t[21] = d),
      (t[22] = a),
      (t[23] = f))
    : (f = t[23]);
  let p;
  return (
    t[24] !== r || t[25] !== u || t[26] !== f
      ? ((p = (0, q.jsxs)(Re, { open: r, onOpenChange: i, children: [u, f] })),
        (t[24] = r),
        (t[25] = u),
        (t[26] = f),
        (t[27] = p))
      : (p = t[27]),
    p
  );
}
function zn(e) {
  return e.stopPropagation();
}
function Bn(e) {
  let { href: t } = e;
  return ft(t) != null;
}
function Vn(e) {
  let t = (0, Un.c)(23),
    { links: n, before: r, changed: i, filesOnly: a } = e,
    o;
  if (a && i && r) {
    let e;
    (t[0] === n.length
      ? (e = t[1])
      : ((e = (0, q.jsx)(x, {
          id: `codex.page.versions.comparison.previousFiles`,
          defaultMessage: `{count, plural, one {Previous file} other {Previous files}}`,
          description: `Heading for saved file references in the comparison baseline, regardless of the chronological order of the two compared versions`,
          values: { count: n.length },
        })),
        (t[0] = n.length),
        (t[1] = e)),
      (o = e));
  } else if (a && i) {
    let e;
    (t[2] === n.length
      ? (e = t[3])
      : ((e = (0, q.jsx)(x, {
          id: `codex.page.versions.comparison.newFiles`,
          defaultMessage: `{count, plural, one {New file} other {New files}}`,
          description: `Heading for saved file references in the selected Page version, which is the destination of the comparison even when chronologically older`,
          values: { count: n.length },
        })),
        (t[2] = n.length),
        (t[3] = e)),
      (o = e));
  } else if (a && r) {
    let e;
    (t[4] === n.length
      ? (e = t[5])
      : ((e = (0, q.jsx)(x, {
          id: `codex.page.versions.comparison.removedFiles`,
          defaultMessage: `{count, plural, one {Removed file} other {Removed files}}`,
          description: `Heading for saved file references removed between the comparison baseline and selected Page version`,
          values: { count: n.length },
        })),
        (t[4] = n.length),
        (t[5] = e)),
      (o = e));
  } else if (a) {
    let e;
    (t[6] === n.length
      ? (e = t[7])
      : ((e = (0, q.jsx)(x, {
          id: `codex.page.versions.comparison.addedFiles`,
          defaultMessage: `{count, plural, one {Added file} other {Added files}}`,
          description: `Heading for saved file references added between the comparison baseline and selected Page version`,
          values: { count: n.length },
        })),
        (t[6] = n.length),
        (t[7] = e)),
      (o = e));
  } else if (i && r) {
    let e;
    (t[8] === n.length
      ? (e = t[9])
      : ((e = (0, q.jsx)(x, {
          id: `codex.page.versions.comparison.previousDestinations`,
          defaultMessage: `{count, plural, one {Previous destination} other {Previous destinations}}`,
          description: `Heading for hyperlink destinations in the comparison baseline, regardless of the chronological order of the two compared versions`,
          values: { count: n.length },
        })),
        (t[8] = n.length),
        (t[9] = e)),
      (o = e));
  } else if (i) {
    let e;
    (t[10] === n.length
      ? (e = t[11])
      : ((e = (0, q.jsx)(x, {
          id: `codex.page.versions.comparison.newDestinations`,
          defaultMessage: `{count, plural, one {New destination} other {New destinations}}`,
          description: `Heading for hyperlink destinations in the selected Page version, which is the destination of the comparison even when chronologically older`,
          values: { count: n.length },
        })),
        (t[10] = n.length),
        (t[11] = e)),
      (o = e));
  } else if (r) {
    let e;
    (t[12] === n.length
      ? (e = t[13])
      : ((e = (0, q.jsx)(x, {
          id: `codex.page.versions.comparison.removedDestinations`,
          defaultMessage: `{count, plural, one {Removed destination} other {Removed destinations}}`,
          description: `Heading for saved destinations of hyperlinks removed between the comparison baseline and selected Page version`,
          values: { count: n.length },
        })),
        (t[12] = n.length),
        (t[13] = e)),
      (o = e));
  } else {
    let e;
    (t[14] === n.length
      ? (e = t[15])
      : ((e = (0, q.jsx)(x, {
          id: `codex.page.versions.comparison.addedDestinations`,
          defaultMessage: `{count, plural, one {Added destination} other {Added destinations}}`,
          description: `Heading for saved destinations of hyperlinks added between the comparison baseline and selected Page version`,
          values: { count: n.length },
        })),
        (t[14] = n.length),
        (t[15] = e)),
      (o = e));
  }
  let s;
  t[16] === o
    ? (s = t[17])
    : ((s = (0, q.jsx)(`div`, {
        className: `text-xs text-secondary select-none`,
        children: o,
      })),
      (t[16] = o),
      (t[17] = s));
  let c;
  t[18] === n ? (c = t[19]) : ((c = n.map(Hn)), (t[18] = n), (t[19] = c));
  let l;
  return (
    t[20] !== s || t[21] !== c
      ? ((l = (0, q.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-1`,
          children: [s, c],
        })),
        (t[20] = s),
        (t[21] = c),
        (t[22] = l))
      : (l = t[22]),
    l
  );
}
function Hn(e, t) {
  let { href: n, text: r } = e,
    i = r;
  return (
    (!r || r === n) &&
      (i =
        ft(n) == null
          ? (0, q.jsx)(x, {
              id: `codex.page.versions.comparison.unnamedLink`,
              defaultMessage: `Linked content`,
              description: `Fallback name for an internal historical link without a readable saved label`,
            })
          : (0, q.jsx)(x, {
              id: `codex.page.versions.comparison.unnamedFile`,
              defaultMessage: `File`,
              description: `Fallback name for a historical file reference without a readable saved filename`,
            })),
    (0, q.jsxs)(
      `div`,
      {
        className: `flex min-w-0 flex-col gap-1`,
        children: [
          /^https?:\/\//iu.test(n)
            ? (0, q.jsx)(`a`, {
                className: `break-words underline`,
                href: n,
                onClick: (e) =>
                  Ht({ event: e, href: n, initiator: `markdown_link_click` }),
                children: r || n,
              })
            : (0, q.jsx)(`span`, { className: `break-words`, children: i }),
          !/^(?:project-file|library-file|visualize|page|space|chatgpt-conversation):/u.test(
            n,
          ) && n !== r
            ? (0, q.jsx)(`span`, {
                className: `text-xs break-all text-secondary`,
                children: n,
              })
            : null,
        ],
      },
      t,
    )
  );
}
var Un, Wn, q;
function Gn() {
  return (Gn = e(() => {
    ((Un = K()), (Wn = H()), C(), T(), jt(), ke(), Pt(), (q = W()));
  }))();
}
function Kn(e, t, n) {
  let r = { text: ``, spans: [] },
    i = (e, i) =>
      i > t && n.has(i)
        ? !1
        : !e.isTextblock ||
          (r.spans.length > 0 &&
            (r.text += `
`),
          e.forEach((e, t) => {
            let n = r.text.length;
            ((r.text += e.isText ? (e.text ?? ``) : `￼`),
              r.spans.push({
                start: n,
                end: r.text.length,
                from: i + 1 + t,
                to: i + 1 + t + e.nodeSize,
                marks: e.marks,
              }));
          }),
          !1);
  return (i(e, t) && e.descendants((e, n) => i(e, t + 1 + n)), r);
}
function qn(e, t) {
  let n =
    e.length === 0
      ? [{ value: t.text, added: !0, removed: !1 }]
      : P(e, t.text, { maxEditLength: 128 });
  if (n == null) return null;
  let r = [],
    i = 0,
    a = 0,
    o = 0;
  for (let e of n) {
    if (e.removed) continue;
    let n = i + e.value.length;
    if (e.added)
      for (; a < t.spans.length; ) {
        let e = t.spans[a];
        if (e.start >= n) break;
        if (e.end > i) {
          let a = e.from + Math.max(0, i - e.start),
            s = e.to - Math.max(0, e.end - n),
            c = r.at(-1),
            l = Math.max(i, e.start);
          (c != null && a - c.to === l - o && t.text.slice(o, l).trim() === ``
            ? (c.to = s)
            : r.push({ from: a, to: s }),
            (o = Math.min(n, e.end)));
        }
        if (e.end > n) break;
        a++;
      }
    i = n;
  }
  return r;
}
function Jn(e, t) {
  if (e.text !== t.text) return [];
  let n = [],
    r = 0,
    i = 0;
  for (; r < e.spans.length && i < t.spans.length; ) {
    let a = e.spans[r],
      o = t.spans[i],
      s = Math.max(a.start, o.start),
      c = Math.min(a.end, o.end);
    if (s < c && !Yn(a.marks, o.marks)) {
      let e = o.from + s - o.start,
        t = o.to - (o.end - c),
        r = n.at(-1);
      r?.to === e ? (r.to = t) : n.push({ from: e, to: t });
    }
    (a.end <= o.end && r++, o.end <= a.end && i++);
  }
  return n;
}
function Yn(e, t) {
  let n = e.filter(Xn),
    r = t.filter(Xn);
  return n.length === r.length && n.every((e, t) => e.eq(r[t]));
}
function Xn(e) {
  return e.type.name !== `startend` && e.type.name !== `link`;
}
function Zn() {
  return (Zn = e(() => {
    o();
  }))();
}
function Qn(e, t) {
  let n = new Map(e.blocks.map((e, t) => [e.id, t])),
    r = new Map(t.blocks.map((e, t) => [e.id, t])),
    i = $n(
      t.blocks.flatMap(({ id: e }) => {
        let t = n.get(e);
        return t == null ? [] : [{ id: e, index: t }];
      }),
    ),
    a = [];
  for (let r = 0; r < t.blocks.length; r++) {
    let { id: o, unit: s } = t.blocks[r],
      c = n.get(o) ?? null,
      l = c == null ? null : e.blocks[c].unit,
      u = l == null || l.kind !== s.kind || l.markdown !== s.markdown,
      d =
        l != null &&
        !(0, er.default)(
          { ...l, markdown: ``, kind: s.kind },
          { ...s, markdown: `` },
        ),
      f = c != null && !i.has(o);
    (u || d || f) &&
      a.push({
        blockId: o,
        beforeIndex: c,
        afterIndex: r,
        contentChanged: u,
        presentationChanged: d,
        moved: f,
      });
  }
  let o = [];
  for (let t = 0; t < e.blocks.length; t++) {
    let n = e.blocks[t].id;
    r.has(n) ||
      o.push({
        blockId: n,
        beforeIndex: t,
        afterIndex: null,
        contentChanged: !0,
        presentationChanged: !1,
        moved: !1,
      });
  }
  return [...a, ...o];
}
function $n(e) {
  let t = [],
    n = [];
  for (let r = 0; r < e.length; r++) {
    let i = 0,
      a = t.length;
    for (; i < a; ) {
      let n = Math.floor((i + a) / 2);
      e[t[n]].index < e[r].index ? (i = n + 1) : (a = n);
    }
    (n.push(i === 0 ? -1 : t[i - 1]), (t[i] = r));
  }
  let r = new Set(),
    i = t.at(-1) ?? -1;
  for (; i >= 0; ) (r.add(e[i].id), (i = n[i]));
  return r;
}
var er;
function tr() {
  return (tr = e(() => {
    er = t(_(), 1);
  }))();
}
function nr(e, t) {
  let n = new Map(),
    r = 0,
    i = (e) => {
      let t = e,
        r = n.get(t);
      for (; r != null; ) {
        let e = n.get(r);
        (e != null && n.set(t, e), (t = r), (r = e));
      }
      return (t !== e && n.set(e, t), t);
    },
    a = (e, t) => {
      let a = i(e),
        o = i(t);
      a !== o && (n.set(a, o), r++);
    };
  for (let [n, r] of e.blocks) {
    let e = t.blocks.get(n);
    e != null && a(r, e);
  }
  let o = (e) => {
    let t = new Map();
    e.roots.forEach((e, n) => {
      let r = i(e),
        a = t.get(r);
      a == null ? t.set(r, { root: e, start: n, end: n }) : (a.end = n);
    });
    let n = [...t.values()].sort((e, t) => e.start - t.start),
      r = n[0];
    for (let t = 1; t <= n.length; t++) {
      let i = n[t];
      if (i != null && i.start <= r.end) {
        r.end = Math.max(r.end, i.end);
        continue;
      }
      if (r != null)
        for (let t = r.start; t <= r.end; t++) a(r.root, e.roots[t]);
      r = i;
    }
  };
  for (let n = 0; n < 4; n++) {
    let i = r;
    if ((o(e), o(t), r === i)) break;
    if (n === 3) {
      let n = [...e.roots, ...t.roots];
      for (let e of n) a(n[0], e);
    }
  }
  let s = (e, t) => {
    let n = new Set(t.roots.map(i)),
      r = null;
    for (let t of e.roots)
      n.has(i(t)) ? (r = null) : (r != null && a(t, r), (r = t));
  };
  (s(e, t), s(t, e));
  let c = new Map();
  for (let [n, r] of [
    [`before`, e],
    [`after`, t],
  ])
    for (let e of r.roots) {
      let t = i(e),
        r = c.get(t);
      (r ?? ((r = { before: [], after: [] }), c.set(t, r)), r[n].push(e));
    }
  let l = new Map();
  for (let [n, r] of c) {
    let i = r.after[0]?.from ?? t.document.content.size;
    l.set(n, {
      before: ir(r.before, e.document),
      after: ir(r.after, t.document),
      from: i,
      to: r.after.at(-1)?.to ?? i,
    });
  }
  let u = new Map();
  for (let n of [e, t])
    for (let [e, t] of n.blocks) {
      let n = l.get(i(t));
      n != null && u.set(e, n);
    }
  return u;
}
function rr(e, t) {
  let n = ar.get(e);
  if (n?.markdown === t) return n.projection;
  let r = dt(
      t.parse(``),
      e.blocks.map(({ unit: e }) => e),
      t,
    ),
    i = Je(r, t, e.blocks.length),
    a = ct(r),
    o = [];
  a.forEach((e, t) => o.push({ from: t, to: t + e.nodeSize, node: e }));
  let s = new Map(),
    c = new Map();
  (i.length !== e.blocks.length ||
    i.some((e) => e == null) ||
    (o.length === 0 && e.blocks.length > 0)) &&
    o.splice(0, o.length, { from: 0, to: a.content.size, node: a });
  let l = 0;
  for (let t = 0; t < e.blocks.length; t++) {
    let n = i[t];
    for (; l + 1 < o.length && o[l + 1].from <= (n?.from ?? 0); ) l++;
    let r = o[l];
    (r != null && s.set(e.blocks[t].id, r),
      n != null &&
        i.length === e.blocks.length &&
        c.set(e.blocks[t].id, {
          from: n.from,
          to: n.from + n.node.nodeSize,
          node: n.node,
        }));
  }
  let u = { document: a, blocks: s, blockRanges: c, roots: o };
  return (ar.set(e, { markdown: t, projection: u }), u);
}
function ir(e, t) {
  return e.length === 0
    ? null
    : e.length === 1
      ? e[0].node
      : t.copy(
          U.fromArray(
            e.flatMap(({ node: e }) =>
              e.type === t.type ? [...e.content.content] : [e],
            ),
          ),
        );
}
var ar;
function or() {
  return (or = e(() => {
    (B(), ht(), (ar = new WeakMap()));
  }))();
}
function sr(e, t, n, r) {
  let i = new Map(t.blocks.map((e, t) => [e.id, t])),
    a = new Map(),
    o = new Set(),
    s = (e, t) => {
      (a.set(e, t), o.add(t));
    };
  e.blocks.forEach((e, n) => {
    let r = i.get(e.id);
    r != null && (0, pr.default)(e.unit, t.blocks[r].unit) && s(n, r);
  });
  let c = dr(e, new Set(a.keys())),
    l = dr(t, o);
  for (let [e, t] of c) {
    let n = l.get(e);
    t.length === 1 && n?.length === 1 && s(t[0], n[0]);
  }
  e.blocks.forEach((e, t) => {
    let c = i.get(e.id);
    if (a.has(t) || c == null || o.has(c)) return;
    let l = n.blockRanges.get(e.id)?.node,
      u = r.blockRanges.get(e.id)?.node;
    (l == null ||
      u == null ||
      l.type === u.type ||
      (l.textContent.length > 0 && l.textContent === u.textContent)) &&
      s(t, c);
  });
  let u = mr,
    d = hr,
    f = [],
    p = t.blocks.length;
  for (let t = e.blocks.length - 1; t >= 0; t--)
    ((f[t] = p), (p = a.get(t) ?? p));
  let m = -1;
  e.blocks.forEach((c, l) => {
    let p = a.get(l);
    if (p != null) {
      m = p;
      return;
    }
    let h = i.get(c.id),
      g = n.blockRanges.get(c.id)?.node,
      _ = r.blockRanges.get(c.id)?.node;
    if (
      h != null &&
      !o.has(h) &&
      g != null &&
      _ != null &&
      m < h &&
      h < f[l] &&
      (m >= 0 ||
        f[l] < t.blocks.length ||
        (e.blocks.length === 1 && t.blocks.length === 1))
    ) {
      let e = g.nodeSize + _.nodeSize;
      if (e > u || d === 0) return;
      ((u -= e), d--, lr(g, _) && (s(l, h), (m = h)));
    }
  });
  let h = new Map(),
    g = new Map(),
    _ = new Map();
  t.blocks.forEach((e, t) => {
    let n = r.blockRanges.get(e.id)?.node;
    if (o.has(t) || n == null) return;
    let i = _.get(n.type);
    i == null
      ? _.set(n.type, [{ after: t, node: n }])
      : i.push({ after: t, node: n });
  });
  let v = [],
    y = 0,
    b = !0;
  matching: for (let t = 0; t < e.blocks.length; t++) {
    if (a.has(t)) continue;
    let r = n.blockRanges.get(e.blocks[t].id)?.node;
    if (r == null) continue;
    let i = ur(r);
    for (let { after: e, node: n } of _.get(r.type) ?? []) {
      if (((y += i.length + ur(n).length), v.length === d || y > u)) {
        b = !1;
        break matching;
      }
      v.push({
        before: t,
        after: e,
        beforeNode: r,
        afterNode: n,
        beforeText: i,
      });
    }
  }
  for (let e of b ? v : []) {
    if (!cr(e.beforeNode, e.afterNode, e.beforeText)) continue;
    let t = h.get(e.before);
    (t == null ? h.set(e.before, [e.after]) : t.push(e.after),
      g.set(e.after, (g.get(e.after) ?? 0) + 1));
  }
  for (let [e, t] of h) t.length === 1 && g.get(t[0]) === 1 && s(e, t[0]);
  let x = new Set([
      ...e.blocks.map(({ id: e }) => e),
      ...t.blocks.map(({ id: e }) => e),
    ]),
    S = e.blocks.map((e, n) => {
      let r = a.get(n);
      if (r != null) {
        let n = t.blocks[r].id;
        return n === e.id ? e : { ...e, id: n };
      }
      if (!i.has(e.id)) return e;
      let o = `before:${e.id}`;
      for (; x.has(o); ) o = `before:${o}`;
      return (x.add(o), { ...e, id: o });
    });
  if (S.every((t, n) => t === e.blocks[n]))
    return { baseline: e, projection: n };
  let C = (t) =>
    new Map(
      e.blocks.flatMap((e, n) => {
        let r = t.get(e.id);
        return r == null ? [] : [[S[n].id, r]];
      }),
    );
  return {
    baseline: { ...e, blocks: S },
    projection: { ...n, blocks: C(n.blocks), blockRanges: C(n.blockRanges) },
  };
}
function cr(e, t, n) {
  let r = ur(t),
    i = P(n, r, { maxEditLength: 128 });
  if (i == null) return !1;
  let a = i.filter((e) => !e.added && !e.removed),
    o = a.reduce((e, t) => e + t.value.length, 0),
    s = Math.min(n.length, r.length);
  return e.type.name === `table`
    ? e.firstChild != null &&
        t.firstChild != null &&
        ur(e.firstChild) === ur(t.firstChild) &&
        o >= 40 &&
        o / s >= 0.5
    : o >= 80 && o / s >= 0.8 && a.some((e) => e.value.trim().length >= 40);
}
function lr(e, t) {
  if (
    ![e, t].every(
      (e) => e.isTextblock || (e.type.spec.group ?? ``).includes(`list_item`),
    )
  )
    return !1;
  let n = ur(e),
    r = ur(t);
  if (n.length + r.length > 4e3) return !1;
  let i =
    P(n, r, { maxEditLength: 32 })?.reduce(
      (e, t) => e + (!t.added && !t.removed ? t.value.length : 0),
      0,
    ) ?? 0;
  return i >= 8 && i / Math.min(n.length, r.length) >= 0.8;
}
function ur(e) {
  return e.textBetween(0, e.content.size, ` `, ` `);
}
function dr(e, t) {
  let n = new Map();
  return (
    e.blocks.forEach(({ unit: e }, r) => {
      if (t.has(r)) return;
      let i = `${e.kind}\u0000${fr(e.markdown)}`,
        a = n.get(i);
      a == null ? n.set(i, [r]) : a.push(r);
    }),
    n
  );
}
function fr(e) {
  let t = e.trim().split(`
`);
  if (
    t.length < 2 ||
    t.some((e) => {
      let t = e.trim();
      return !t.startsWith(`|`) || !t.endsWith(`|`);
    })
  )
    return e;
  let n = t.map((e, t) =>
    e
      .trim()
      .split(/(?<!\\)\|/u)
      .map((e) => {
        let n = e.trim();
        return t === 1 ? n.replace(/^(:?)-+(:?)$/u, `$1---$2`) : n;
      })
      .join(`|`),
  );
  return /^\|(?::?-+:?\|)+$/u.test(n[1])
    ? n.join(`
`)
    : e;
}
var pr, mr, hr;
function gr() {
  return (gr = e(() => {
    (o(), (pr = t(_(), 1)), (mr = 8e4), (hr = 256));
  }))();
}
async function _r({ snapshot: e, baseline: t, markdown: n, signal: r }) {
  r.throwIfAborted();
  let i = rr(e, n),
    a = {
      snapshot: e,
      baseline: t,
      document: i.document,
      changes: [],
      titleChanged: t.title !== e.title,
      detailed: !0,
    };
  if (e === t) return a;
  await Er(r);
  let { baseline: o, projection: s } = sr(t, e, rr(t, n), i),
    c = Qn(o, e),
    l = nr(s, i),
    u = new Map(),
    d = new Map(),
    f = new Map(),
    p = new Map();
  for (let e of c) {
    let t = e.moved ? s.blocks.get(e.blockId) : null;
    if (t != null) {
      p.set(e.blockId, e.contentChanged || e.presentationChanged);
      let n = f.get(t.from);
      n == null ? f.set(t.from, [e.blockId]) : n.push(e.blockId);
    }
  }
  let m = new Map(),
    h = new Map();
  if (f.size > 0) {
    let e = new Map(),
      t = null;
    for (let n of i.roots)
      (e.set(n.from, t),
        n.node.type.name === `heading` && (t = n.node.textContent));
    let n = new Map(),
      r = null;
    s.roots.forEach((t, a) => {
      let o = f.get(t.from),
        c = o == null ? null : l.get(o[0]);
      if (o != null && c != null) {
        let l = {
            id: o[0],
            section: r,
            before: s.roots[a - 1]?.node ?? null,
            content: t.node,
            after: s.roots[a + 1]?.node ?? null,
            movedRanges: o
              .flatMap((e) => {
                let n = s.blockRanges.get(e);
                return n == null
                  ? []
                  : [{ from: n.from - t.from, to: n.to - t.from }];
              })
              .sort((e, t) => e.from - t.from),
          },
          u = m.get(c);
        u == null ? m.set(c, [l]) : u.push(l);
        let d = l.movedRanges[0],
          f = i.blocks.get(l.id),
          g = i.blockRanges.get(l.id);
        if (
          t.node.type !== s.document.type &&
          t.node.type.name !== `heading` &&
          l.movedRanges.length === 1 &&
          d.from === 0 &&
          d.to === t.node.nodeSize &&
          f != null &&
          f.node.type === t.node.type &&
          g?.from === f.from &&
          g.to === f.to
        ) {
          let r = n.get(c);
          if (r == null) {
            let e = new Map();
            (c.before?.type === s.document.type
              ? c.before.forEach((t, n) => e.set(t, n))
              : c.before != null && e.set(c.before, 0),
              n.set(c, e),
              (r = e));
          }
          let i = r.get(t.node);
          if (i != null) {
            let t = {
                from: i,
                section: e.get(f.from) ?? null,
                edited: p.get(l.id) ?? !1,
              },
              n = h.get(c);
            n == null ? h.set(c, [t]) : n.push(t);
          }
        }
      }
      t.node.type.name === `heading` && (r = t.node.textContent);
    });
  }
  let g = new Set(c.filter(({ moved: e }) => e).map(({ blockId: e }) => e)),
    _ = i.document.content.size;
  for (let e = o.blocks.length - 1; e >= 0; e--) {
    let { id: t } = o.blocks[e];
    (g.has(t) || (_ = i.blocks.get(t)?.from ?? _), d.set(t, _));
  }
  let v = Or,
    y = performance.now() + kr;
  for (let e = 0; e < c.length; e++) {
    e % 32 == 0 &&
      performance.now() >= y &&
      (await Er(r), (y = performance.now() + kr));
    let t = c[e],
      n = l.get(t.blockId);
    if (n == null) throw Error(`Page comparison could not place a saved block`);
    let i = u.get(n);
    if (i != null) {
      (i.blockIds.push(t.blockId),
        (i.moved = i.moved || t.moved),
        (i.contentChanged = i.contentChanged || t.contentChanged),
        (i.presentationChanged =
          i.presentationChanged || t.presentationChanged),
        (i.blockPresentationChanged =
          i.blockPresentationChanged || t.presentationChanged),
        i.kind === `moved` && i.presentationChanged && (i.kind = `modified`));
      continue;
    }
    let { before: a, after: o } = n,
      s = a != null && o != null && a.eq(o);
    if (s && !t.moved && !t.presentationChanged) continue;
    let f = o == null ? (d.get(t.blockId) ?? n.from) : n.from,
      p = wr(a),
      g = wr(o),
      _ =
        p.length !== g.length ||
        p.some(
          ({ href: e }, t) => (ft(e) ?? e) !== (ft(g[t].href) ?? g[t].href),
        ),
      v =
        t.presentationChanged ||
        (a != null &&
          o != null &&
          !s &&
          !_ &&
          a.textContent === o.textContent &&
          !xr(a) &&
          !xr(o)),
      b = `modified`;
    a == null
      ? (b = `added`)
      : o == null
        ? (b = `removed`)
        : Sr(a) && (o.isLeaf || o.childCount > 0)
          ? (b = `added`)
          : Sr(o) && (a.isLeaf || a.childCount > 0)
            ? (b = `removed`)
            : s && t.moved && !v && (b = `moved`);
    let x = yr(a) || yr(o);
    u.set(n, {
      id: `block:${t.blockId}`,
      blockIds: [t.blockId],
      kind: b,
      moved: t.moved,
      contentChanged: t.contentChanged,
      moveOrigins: m.get(n) ?? [],
      beforeMoves: h.get(n) ?? [],
      blockPresentationChanged: t.presentationChanged,
      presentationChanged: v,
      tableChanged: x,
      tableStructureChanged: !s && br(a, o),
      links: _ ? { before: p, after: g } : null,
      linkOnly: !1,
      from: f,
      to: o == null ? f : n.to,
      before: a,
      after: o,
      mode: `marker`,
      detailLimited: !1,
      addedRanges: [],
      formattingRanges: [],
    });
  }
  for (let e of u.values()) {
    let t =
      e.moved &&
      e.blockIds.length === 1 &&
      e.before != null &&
      e.after != null &&
      e.before.type !== e.after.type;
    t && ((e.moved = !1), (e.moveOrigins = []), (e.beforeMoves = []));
    let n = (e.before?.nodeSize ?? 0) + (e.after?.nodeSize ?? 0),
      r = n <= Dr && n <= v,
      i = !1;
    r &&
      e.links != null &&
      !e.presentationChanged &&
      e.before != null &&
      e.after != null &&
      e.before.textContent === e.after.textContent &&
      ((i = !0), (e.linkOnly = Tr(e.before).eq(Tr(e.after))));
    let o = e.kind !== `moved` && !e.presentationChanged && !e.linkOnly,
      s =
        o &&
        !e.moved &&
        !t &&
        r &&
        !xr(e.before) &&
        !xr(e.after) &&
        !e.tableStructureChanged &&
        (!e.tableChanged ||
          (e.before?.type.name === `table` && e.after?.type.name === `table`));
    (s
      ? (e.mode = `diff`)
      : e.before != null &&
        e.kind !== `added` &&
        e.kind !== `moved` &&
        !e.linkOnly &&
        (e.mode = `before`),
      s || i
        ? (v -= n)
        : o &&
          (n > Dr || n > v) &&
          ((a.detailed = !1), (e.detailLimited = !0)));
  }
  let b = c.filter(({ contentChanged: e, afterIndex: t }) => e && t != null);
  if (b.length > 0) {
    let e = new Map(),
      t = new Map(),
      n = new Set(),
      o = new Set(),
      c = new Set(),
      d = new Set();
    for (let e of i.blockRanges.values())
      (n.has(e.from) && o.add(e.from), n.add(e.from));
    for (let e of s.blockRanges.values())
      (c.has(e.from) && d.add(e.from), c.add(e.from));
    for (let [f, { blockId: p, beforeIndex: m }] of b.entries()) {
      f % 32 == 0 &&
        performance.now() >= y &&
        (await Er(r), (y = performance.now() + kr));
      let h = l.get(p),
        g = h == null ? null : u.get(h),
        _ = i.blockRanges.get(p),
        b = s.blockRanges.get(p);
      if (
        (g != null && e.set(g, (e.get(g) ?? 0) + 1),
        g != null &&
          _ != null &&
          b != null &&
          !g.blockPresentationChanged &&
          g.links == null &&
          !xr(b.node) &&
          !xr(_.node) &&
          !o.has(_.from) &&
          !d.has(b.from))
      ) {
        let e = Jn(Kn(b.node, b.from, c), Kn(_.node, _.from, n));
        e.length > 0 &&
          (g.formattingRanges.push(...e), t.set(g, (t.get(g) ?? 0) + 1));
      }
      if (
        g?.mode !== `before` ||
        _ == null ||
        o.has(_.from) ||
        (m != null && (b == null || d.has(b.from))) ||
        (g.tableChanged &&
          (b?.node.type.name === `table` || _.node.type.name === `table`))
      )
        continue;
      let x = (b?.node.nodeSize ?? 0) + _.node.nodeSize;
      if (b != null && (x > Dr || x > v)) {
        ((a.detailed = !1), (g.detailLimited = !0));
        continue;
      }
      let S = Kn(_.node, _.from, n),
        C = qn(b == null ? `` : Kn(b.node, b.from, c).text, S);
      (b != null && (v -= x),
        C == null
          ? ((a.detailed = !1), (g.detailLimited = !0))
          : g.addedRanges.push(...C));
    }
    for (let [n, r] of e)
      t.get(n) === r &&
      n.before != null &&
      n.after != null &&
      Cr(n.before).eq(Cr(n.after))
        ? (n.mode = `marker`)
        : (n.formattingRanges = []);
  }
  return (
    (a.changes = [...u.values()].sort(
      (e, t) =>
        e.from - t.from ||
        (e.after == null ? 0 : 1) - (t.after == null ? 0 : 1),
    )),
    a.titleChanged &&
      a.changes.unshift({
        id: `title`,
        blockIds: [],
        kind: `modified`,
        moved: !1,
        contentChanged: !0,
        moveOrigins: [],
        beforeMoves: [],
        blockPresentationChanged: !1,
        presentationChanged: !1,
        tableChanged: !1,
        tableStructureChanged: !1,
        links: null,
        linkOnly: !1,
        from: 0,
        to: 0,
        before: null,
        after: null,
        mode: `marker`,
        detailLimited: !1,
        addedRanges: [],
        formattingRanges: [],
      }),
    r.throwIfAborted(),
    a
  );
}
function vr(e, t) {
  if (e.type === t.type) return e;
  let n = Ar.get(e);
  if (n != null) return n;
  let r = t.copy(U.from(e));
  return (Ar.set(e, r), r);
}
function yr(e) {
  if (e?.type.name === `table`) return !0;
  let t = !1;
  return (e?.descendants((e) => (e.type.name === `table` && (t = !0), !t)), t);
}
function br(e, t) {
  if (e == null || t == null) return !1;
  let n = (e) => {
    let t = [],
      n = (e) =>
        e.type.name !== `table` ||
        (t.push(
          JSON.stringify(
            e.content.content.map((e) =>
              e.content.content.map((e) => [
                typeof e.attrs.colspan == `number` ? e.attrs.colspan : 1,
                typeof e.attrs.rowspan == `number` ? e.attrs.rowspan : 1,
              ]),
            ),
          ),
        ),
        !1);
    return (n(e) && e.descendants(n), t);
  };
  return JSON.stringify(n(e)) !== JSON.stringify(n(t));
}
function xr(e) {
  if (e?.type.spec.leafText != null || e?.type.spec.inlineMention) return !0;
  let t = !1;
  return (
    e?.descendants(
      (e) => (
        (e.type.spec.leafText != null || e.type.spec.inlineMention) && (t = !0),
        !t
      ),
    ),
    t
  );
}
function Sr(e) {
  return e.type.name === `paragraph` && e.childCount === 0;
}
function Cr(e) {
  return e.isText ? e.mark([]) : e.copy(U.fromArray(e.content.content.map(Cr)));
}
function wr(e) {
  let t = [],
    n = -1;
  return (
    e?.descendants((e, r) => {
      let i = lt(e);
      i != null && (t.push(i), (n = -1));
      let a = e.marks.find((e) => e.type.name === `link`)?.attrs.href;
      if (typeof a != `string` || a === i?.href) return;
      let o = i?.text ?? e.textContent,
        s = t.at(-1);
      (s?.href === a && n === r ? (s.text += o) : t.push({ href: a, text: o }),
        (n = i == null ? r + e.nodeSize : -1));
    }),
    t
  );
}
function Tr(e) {
  let t = e.marks.map((e) => {
    if (e.type.name !== `link`) return e;
    let t = e.attrs.href;
    return e.type.create({
      ...e.attrs,
      href: typeof t == `string` && ft(t) != null ? (Xe(t) ?? ``) : ``,
    });
  });
  return e.isText
    ? e.mark(t)
    : e.type.create(e.attrs, U.fromArray(e.content.content.map(Tr)), t);
}
async function Er(e) {
  (e.throwIfAborted(),
    await new Promise((e) => setTimeout(e, 0)),
    e.throwIfAborted());
}
var Dr, Or, kr, Ar;
function jr() {
  return (jr = e(() => {
    (B(),
      Ye(),
      Pt(),
      Zn(),
      tr(),
      or(),
      gr(),
      (Dr = 16e3),
      (Or = 8e4),
      (kr = 8),
      (Ar = new WeakMap()));
  }))();
}
function Mr(e) {
  return new k({
    props: {
      nodeViews: {
        [pt]: (t, n) => {
          let { fileId: r, title: i } = At.parse(t.attrs),
            a = n.dom.ownerDocument.createElement(`div`);
          ((a.className = `flex flex-col gap-1 py-2 text-sm`),
            a.setAttribute(`data-markdown-copy`, `code-block`),
            a.setAttribute(`data-markdown-copy-text`, Ft(r, i)));
          let o = n.dom.ownerDocument.createElement(`div`);
          o.textContent = i;
          let s = n.dom.ownerDocument.createElement(`div`);
          return (
            (s.className = `text-secondary`),
            (s.textContent = e.formatMessage({
              id: `codex.page.versions.comparison.visualizationUnavailable`,
              defaultMessage: `Interactive content can’t be previewed in version history`,
              description: `Explanation beneath a saved visualization title; version history does not execute interactive content or replace it with the live version`,
            })),
            a.append(o, s),
            { dom: a }
          );
        },
      },
    },
  });
}
function Nr() {
  return (Nr = e(() => {
    (F(), Mt(), Ge());
  }))();
}
function Pr(e) {
  let t = (0, Rr.c)(26),
    { pageId: n, content: r, movedRanges: i, moves: a } = e,
    o = Te(c),
    s = ee(),
    l = (0, zr.useId)(),
    u;
  t[0] === l ? (u = t[1]) : ((u = () => new ln(l)), (t[0] = l), (t[1] = u));
  let [d] = (0, zr.useState)(u),
    [f] = (0, zr.useState)(Lr),
    [p] = (0, zr.useState)(Ir),
    m;
  t[2] !== d ||
  t[3] !== r ||
  t[4] !== f ||
  t[5] !== s ||
  t[6] !== p ||
  t[7] !== i ||
  t[8] !== a ||
  t[9] !== n ||
  t[10] !== o
    ? ((m = (e) => {
        if (e == null) return;
        let t = [];
        for (let n of a ?? []) {
          let r = e.ownerDocument.createElement(`div`);
          ((r.className = `${dn.PageReadingColumn} mx-auto text-xs text-secondary select-none`),
            r.setAttribute(`data-markdown-copy`, `exclude`),
            (r.textContent =
              n.section == null
                ? s.formatMessage(
                    {
                      id: `codex.page.versions.comparison.movedElsewhere`,
                      defaultMessage: `{edited, select, true {Moved elsewhere and edited} other {Moved elsewhere}}`,
                      description: `Label above an old passage inside a grouped comparison; it still exists at a different position in the selected version, outside a named section`,
                    },
                    { edited: n.edited },
                  )
                : s.formatMessage(
                    {
                      id: `codex.page.versions.comparison.movedToSection`,
                      defaultMessage: `{edited, select, true {Moved to {section} and edited} other {Moved to {section}}}`,
                      description: `Label above an old passage inside a grouped comparison naming the section where it appears in the selected version; edited means its content or formatting also changed`,
                    },
                    { edited: n.edited, section: n.section },
                  )),
            t.push(be.widget(n.from, r, { side: -1, ignoreSelection: !0 })));
        }
        for (let e of i ?? [])
          r.nodesBetween(e.from, e.to, (n, r) =>
            r >= e.from && r + n.nodeSize <= e.to
              ? (t.push(
                  be.node(r, r + n.nodeSize, { class: `bg-text-info/10` }),
                ),
                !1)
              : !0,
          );
        let c = y.create(r, t),
          l = cn(e, r, {
            pageLinks: { scope: o, pageId: n, intl: s, icons: p },
            checkboxes: d,
            onOpenLink: Fr,
            plugins: [
              p.createPlugin(r.type.schema),
              f.plugin,
              Mr(s),
              new k({ props: { decorations: () => c } }),
            ],
          });
        return () => l.destroy();
      }),
      (t[2] = d),
      (t[3] = r),
      (t[4] = f),
      (t[5] = s),
      (t[6] = p),
      (t[7] = i),
      (t[8] = a),
      (t[9] = n),
      (t[10] = o),
      (t[11] = m))
    : (m = t[11]);
  let h = m,
    g;
  t[12] === h
    ? (g = t[13])
    : ((g = (0, Br.jsx)(`div`, {
        ref: h,
        className: `${tn.root} p-0`,
        style: $t,
      })),
      (t[12] = h),
      (t[13] = g));
  let _;
  t[14] === d
    ? (_ = t[15])
    : ((_ = (0, Br.jsx)(an, { editable: !1, registry: d })),
      (t[14] = d),
      (t[15] = _));
  let v;
  t[16] === p
    ? (v = t[17])
    : ((v = (0, Br.jsx)(Tt, { registry: p })), (t[16] = p), (t[17] = v));
  let b;
  t[18] !== f || t[19] !== n
    ? ((b = (0, Br.jsx)(hn, { pageId: n, registry: f })),
      (t[18] = f),
      (t[19] = n),
      (t[20] = b))
    : (b = t[20]);
  let x;
  return (
    t[21] !== g || t[22] !== _ || t[23] !== v || t[24] !== b
      ? ((x = (0, Br.jsxs)(Br.Fragment, { children: [g, _, v, b] })),
        (t[21] = g),
        (t[22] = _),
        (t[23] = v),
        (t[24] = b),
        (t[25] = x))
      : (x = t[25]),
    x
  );
}
function Fr(e, t) {
  return Ht({ event: e, href: t, initiator: `markdown_link_click` });
}
function Ir() {
  return new nt();
}
function Lr() {
  return new mn();
}
var Rr, zr, Br;
function Vr() {
  return (Vr = e(() => {
    ((Rr = K()),
      nn(),
      en(),
      pe(),
      F(),
      w(),
      (zr = H()),
      C(),
      jt(),
      Wt(),
      _t(),
      rn(),
      on(),
      sn(),
      fn(),
      pn(),
      m(),
      Nr(),
      un(),
      (Br = W()));
  }))();
}
function Hr(e) {
  let t = (0, Wr.c)(25),
    { pageId: n, origin: r, document: i, edited: a } = e,
    [o, s] = (0, Gr.useState)(!1),
    c = (0, Gr.useId)(),
    l;
  if (r.section == null && a) {
    let e;
    (t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Kr.jsx)(x, {
          id: `codex.page.versions.comparison.viewEditedMoveOrigin`,
          defaultMessage: `Moved and edited · View original location`,
          description: `Button beside Page content that moved and changed between the two compared versions; opens its exact content and location in the comparison baseline`,
        })),
        (t[0] = e))
      : (e = t[0]),
      (l = e));
  } else if (r.section == null) {
    let e;
    (t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Kr.jsx)(x, {
          id: `codex.page.versions.comparison.viewMoveOrigin`,
          defaultMessage: `Moved · View original location`,
          description: `Button beside moved Page content that previews its location in the comparison baseline, regardless of the chronological order of the two compared versions`,
        })),
        (t[1] = e))
      : (e = t[1]),
      (l = e));
  } else if (a) {
    let e;
    (t[2] === r.section
      ? (e = t[3])
      : ((e = (0, Kr.jsx)(x, {
          id: `codex.page.versions.comparison.viewNamedEditedMoveOrigin`,
          defaultMessage: `Moved from {section} · Edited`,
          description: `Button beside Page content that moved from the named section and also changed between compared versions; opens its exact content and location in the comparison baseline`,
          values: { section: r.section },
        })),
        (t[2] = r.section),
        (t[3] = e)),
      (l = e));
  } else {
    let e;
    (t[4] === r.section
      ? (e = t[5])
      : ((e = (0, Kr.jsx)(x, {
          id: `codex.page.versions.comparison.viewNamedMoveOrigin`,
          defaultMessage: `Moved from {section}`,
          description: `Button beside moved Page content that names its section in the comparison version and opens a preview of that location`,
          values: { section: r.section },
        })),
        (t[4] = r.section),
        (t[5] = e)),
      (l = e));
  }
  let u;
  t[6] === l
    ? (u = t[7])
    : ((u = (0, Kr.jsx)(V, {
        asChild: !0,
        children: (0, Kr.jsx)(b, {
          color: `ghostSecondary`,
          size: `inline`,
          children: l,
        }),
      })),
      (t[6] = l),
      (t[7] = u));
  let d;
  t[8] !== i ||
  t[9] !== o ||
  t[10] !== r.after ||
  t[11] !== r.before ||
  t[12] !== r.content ||
  t[13] !== r.movedRanges ||
  t[14] !== r.section ||
  t[15] !== n ||
  t[16] !== c
    ? ((d = o
        ? (0, Kr.jsxs)(`div`, {
            className: `${dn.PageDocumentTheme} flex min-h-0 flex-col gap-3 p-2 text-sm`,
            children: [
              (0, Kr.jsx)(ve, {
                id: c,
                className: `select-none`,
                children: (0, Kr.jsx)(x, {
                  id: `codex.page.versions.comparison.originalLocation`,
                  defaultMessage: `Original location`,
                  description: `Title of a preview showing moved content at its source location in the comparison baseline, regardless of the chronological order of the two compared versions`,
                }),
              }),
              (0, Kr.jsxs)(`section`, {
                className: `flex min-w-0 flex-col gap-3`,
                children: [
                  r.section == null
                    ? null
                    : (0, Kr.jsx)(`p`, {
                        className: `font-medium`,
                        children: r.section,
                      }),
                  r.before != null && r.before.textContent !== r.section
                    ? (0, Kr.jsx)(`p`, {
                        className: `line-clamp-3 text-secondary`,
                        children: r.before.textBetween(
                          0,
                          r.before.content.size,
                          ` · `,
                        ),
                      })
                    : null,
                  (0, Kr.jsx)(Pr, {
                    pageId: n,
                    content: vr(r.content, i),
                    movedRanges: r.movedRanges,
                  }),
                  r.after == null
                    ? null
                    : (0, Kr.jsx)(`p`, {
                        className: `line-clamp-3 text-secondary`,
                        children: r.after.textBetween(
                          0,
                          r.after.content.size,
                          ` · `,
                        ),
                      }),
                ],
              }),
            ],
          })
        : null),
      (t[8] = i),
      (t[9] = o),
      (t[10] = r.after),
      (t[11] = r.before),
      (t[12] = r.content),
      (t[13] = r.movedRanges),
      (t[14] = r.section),
      (t[15] = n),
      (t[16] = c),
      (t[17] = d))
    : (d = t[17]);
  let f;
  t[18] !== d || t[19] !== c
    ? ((f = (0, Kr.jsx)(Ie, {
        "aria-labelledby": c,
        opaque: !0,
        size: `extraLarge`,
        onEscapeKeyDown: Ur,
        children: d,
      })),
      (t[18] = d),
      (t[19] = c),
      (t[20] = f))
    : (f = t[20]);
  let p;
  return (
    t[21] !== o || t[22] !== u || t[23] !== f
      ? ((p = (0, Kr.jsxs)(Re, { open: o, onOpenChange: s, children: [u, f] })),
        (t[21] = o),
        (t[22] = u),
        (t[23] = f),
        (t[24] = p))
      : (p = t[24]),
    p
  );
}
function Ur(e) {
  return e.stopPropagation();
}
var Wr, Gr, Kr;
function qr() {
  return (qr = e(() => {
    ((Wr = K()), (Gr = H()), C(), T(), ke(), jr(), Vr(), un(), (Kr = W()));
  }))();
}
function Jr(e) {
  let t = (0, Qr.c)(40),
    {
      pageId: n,
      change: r,
      document: i,
      active: a,
      visible: o,
      baselineDate: s,
      selectedDate: c,
    } = e,
    l = r.links != null && r.kind === `modified` && r.mode !== `before`,
    u;
  t[0] !== r.after || t[1] !== r.before || t[2] !== i
    ? ((u = (e) => {
        if (e == null) return;
        let t = i.copy(U.empty),
          n = bn(
            r.before == null ? t : vr(r.before, i),
            r.after == null ? t : vr(r.after, i),
            e.ownerDocument,
          );
        return (
          n.querySelectorAll(`del.line-through`).forEach(Yr),
          e.append(n),
          () => n.remove()
        );
      }),
      (t[0] = r.after),
      (t[1] = r.before),
      (t[2] = i),
      (t[3] = u))
    : (u = t[3]);
  let d = u,
    f = a ? `step` : void 0,
    p =
      (r.mode === `diff` || r.mode === `before`) && !r.moved && !l
        ? `sr-only`
        : `${dn.PageReadingColumn} flex flex-wrap items-center gap-2 self-center text-xs text-secondary select-none`,
    m;
  t[4] !== r || t[5] !== l
    ? ((m =
        r.kind !== `moved` && r.mode !== `before` && !l
          ? (0, J.jsx)(`span`, {
              className:
                r.mode === `marker` && r.presentationChanged
                  ? void 0
                  : `sr-only`,
              children: (0, J.jsx)(Nn, { change: r }),
            })
          : null),
      (t[4] = r),
      (t[5] = l),
      (t[6] = m))
    : (m = t[6]);
  let h;
  t[7] !== r.links || t[8] !== l || t[9] !== o
    ? ((h =
        o && l && r.links != null ? (0, J.jsx)(Rn, { links: r.links }) : null),
      (t[7] = r.links),
      (t[8] = l),
      (t[9] = o),
      (t[10] = h))
    : (h = t[10]);
  let g;
  t[11] !== r.blockIds ||
  t[12] !== r.blockPresentationChanged ||
  t[13] !== r.contentChanged ||
  t[14] !== r.moveOrigins ||
  t[15] !== r.moved ||
  t[16] !== i ||
  t[17] !== n ||
  t[18] !== o
    ? ((g =
        o && r.moved && r.blockIds.length === 1 && r.moveOrigins[0] != null
          ? (0, J.jsx)(Hr, {
              pageId: n,
              origin: r.moveOrigins[0],
              document: i,
              edited: r.contentChanged || r.blockPresentationChanged,
            })
          : null),
      (t[11] = r.blockIds),
      (t[12] = r.blockPresentationChanged),
      (t[13] = r.contentChanged),
      (t[14] = r.moveOrigins),
      (t[15] = r.moved),
      (t[16] = i),
      (t[17] = n),
      (t[18] = o),
      (t[19] = g))
    : (g = t[19]);
  let _;
  t[20] !== p || t[21] !== m || t[22] !== h || t[23] !== g
    ? ((_ = (0, J.jsxs)(`div`, {
        className: p,
        "data-markdown-copy": `exclude`,
        children: [m, h, g],
      })),
      (t[20] = p),
      (t[21] = m),
      (t[22] = h),
      (t[23] = g),
      (t[24] = _))
    : (_ = t[24]);
  let v;
  t[25] !== r.mode || t[26] !== d
    ? ((v = r.mode === `diff` ? (0, J.jsx)(`div`, { ref: d }) : null),
      (t[25] = r.mode),
      (t[26] = d),
      (t[27] = v))
    : (v = t[27]);
  let y;
  t[28] !== s ||
  t[29] !== r ||
  t[30] !== i ||
  t[31] !== n ||
  t[32] !== c ||
  t[33] !== o
    ? ((y =
        r.mode === `before` &&
        r.before != null &&
        !(r.moved && r.blockIds.length === 1)
          ? (0, J.jsx)(Xr, {
              pageId: n,
              content: vr(r.before, i),
              change: r,
              visible: o,
              baselineDate: s,
              selectedDate: c,
            })
          : null),
      (t[28] = s),
      (t[29] = r),
      (t[30] = i),
      (t[31] = n),
      (t[32] = c),
      (t[33] = o),
      (t[34] = y))
    : (y = t[34]);
  let b;
  return (
    t[35] !== f || t[36] !== _ || t[37] !== v || t[38] !== y
      ? ((b = (0, J.jsxs)(`div`, {
          className: `relative flex min-w-0 flex-col gap-1`,
          "aria-current": f,
          children: [_, v, y],
        })),
        (t[35] = f),
        (t[36] = _),
        (t[37] = v),
        (t[38] = y),
        (t[39] = b))
      : (b = t[39]),
    b
  );
}
function Yr(e) {
  return e.setAttribute(`data-page-version-deleted`, ``);
}
function Xr(e) {
  let t = (0, Qr.c)(25),
    {
      pageId: n,
      content: r,
      change: i,
      visible: a,
      baselineDate: o,
      selectedDate: s,
    } = e,
    [c, l] = (0, $r.useState)(!1);
  if (i.kind !== `removed` || i.detailLimited) {
    let e;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (e) => l(e.currentTarget.open)), (t[0] = e))
      : (e = t[0]);
    let u;
    t[1] === i
      ? (u = t[2])
      : ((u = (0, J.jsx)(`summary`, {
          className: `${dn.PageReadingColumn} mx-auto cursor-interaction text-xs text-secondary select-none`,
          "data-markdown-copy": `exclude`,
          children: (0, J.jsx)(Nn, { change: i }),
        })),
        (t[1] = i),
        (t[2] = u));
    let d;
    t[3] !== o ||
    t[4] !== i.beforeMoves ||
    t[5] !== i.kind ||
    t[6] !== i.links ||
    t[7] !== r ||
    t[8] !== c ||
    t[9] !== n ||
    t[10] !== s ||
    t[11] !== a
      ? ((d = c
          ? (0, J.jsxs)(`div`, {
              className: `flex min-w-0 flex-col gap-2`,
              "data-page-version-before": !0,
              children: [
                (0, J.jsx)(`div`, {
                  className: `${dn.PageReadingColumn} flex flex-col gap-1 self-center text-xs text-secondary select-none`,
                  "data-markdown-copy": `exclude`,
                  children: (0, J.jsx)(`span`, {
                    children: (0, J.jsx)(Zr, { date: o, before: !0 }),
                  }),
                }),
                a && i.links != null
                  ? (0, J.jsx)(`div`, {
                      className: `${dn.PageReadingColumn} self-center text-xs text-secondary select-none`,
                      "data-markdown-copy": `exclude`,
                      children: (0, J.jsx)(Rn, { links: i.links }),
                    })
                  : null,
                (0, J.jsx)(Pr, { pageId: n, content: r, moves: i.beforeMoves }),
                i.kind === `removed`
                  ? null
                  : (0, J.jsx)(`div`, {
                      className: `${dn.PageReadingColumn} self-center text-xs text-secondary select-none`,
                      "data-markdown-copy": `exclude`,
                      children: (0, J.jsx)(Zr, { date: s, before: !1 }),
                    }),
              ],
            })
          : null),
        (t[3] = o),
        (t[4] = i.beforeMoves),
        (t[5] = i.kind),
        (t[6] = i.links),
        (t[7] = r),
        (t[8] = c),
        (t[9] = n),
        (t[10] = s),
        (t[11] = a),
        (t[12] = d))
      : (d = t[12]);
    let f;
    return (
      t[13] !== c || t[14] !== u || t[15] !== d
        ? ((f = (0, J.jsxs)(`details`, {
            open: c,
            onToggle: e,
            children: [u, d],
          })),
          (t[13] = c),
          (t[14] = u),
          (t[15] = d),
          (t[16] = f))
        : (f = t[16]),
      f
    );
  }
  let u;
  t[17] === i
    ? (u = t[18])
    : ((u = (0, J.jsx)(`div`, {
        className: `${dn.PageReadingColumn} self-center text-xs text-secondary select-none`,
        "data-markdown-copy": `exclude`,
        children: (0, J.jsx)(Nn, { change: i }),
      })),
      (t[17] = i),
      (t[18] = u));
  let d;
  t[19] !== r || t[20] !== n
    ? ((d = (0, J.jsx)(`div`, {
        className: `text-secondary line-through`,
        "data-page-version-before": !0,
        children: (0, J.jsx)(Pr, { pageId: n, content: r }),
      })),
      (t[19] = r),
      (t[20] = n),
      (t[21] = d))
    : (d = t[21]);
  let f;
  return (
    t[22] !== u || t[23] !== d
      ? ((f = (0, J.jsxs)(J.Fragment, { children: [u, d] })),
        (t[22] = u),
        (t[23] = d),
        (t[24] = f))
      : (f = t[24]),
    f
  );
}
function Zr(e) {
  let t = (0, Qr.c)(8),
    { date: n, before: r } = e;
  if (n === void 0) {
    let e;
    return (
      t[0] === r
        ? (e = t[1])
        : ((e = (0, J.jsx)(x, {
            id: `codex.page.versions.comparison.changeSide`,
            defaultMessage: `{before, select, true {Before these changes} other {After these changes}}`,
            description: `Boundary for the reference content (Before) or selected content (After) inside an expanded change; direction follows Compare from to Selected version, including reverse chronological comparisons`,
            values: { before: r },
          })),
          (t[0] = r),
          (t[1] = e)),
      e
    );
  }
  let i = n == null,
    a;
  t[2] === n
    ? (a = t[3])
    : ((a =
        n == null
          ? null
          : (0, J.jsx)(j, {
              value: n,
              month: `short`,
              day: `numeric`,
              year: `numeric`,
              hour: `numeric`,
              minute: `2-digit`,
              second: `2-digit`,
            })),
      (t[2] = n),
      (t[3] = a));
  let o;
  return (
    t[4] !== r || t[5] !== i || t[6] !== a
      ? ((o = (0, J.jsx)(x, {
          id: `codex.page.versions.comparison.datedChangeSide`,
          defaultMessage: `{before, select, true {Before} other {After}} · {current, select, true {Current version} other {{date}}}`,
          description: `Identifies exact version content within an expanded change. Before is Compare from and After is Selected version, even when the comparison runs backwards in time. Current version is a frozen local capture.`,
          values: { before: r, current: i, date: a },
        })),
        (t[4] = r),
        (t[5] = i),
        (t[6] = a),
        (t[7] = o))
      : (o = t[7]),
    o
  );
}
var Qr, $r, J;
function ei() {
  return (ei = e(() => {
    ((Qr = K()),
      B(),
      ($r = H()),
      C(),
      xn(),
      Ln(),
      Gn(),
      qr(),
      jr(),
      Vr(),
      un(),
      (J = W()));
  }))();
}
function ti(e, t) {
  let n = e.ownerDocument.getSelection();
  if (n == null || n.isCollapsed || n.rangeCount === 0) return !1;
  let r = n.getRangeAt(0);
  if (!e.contains(r.startContainer) || !e.contains(r.endContainer)) return !1;
  let i = (
      r.startContainer instanceof Element
        ? r.startContainer
        : r.startContainer.parentElement
    )?.closest(`[data-page-version-before], [data-page-version-deleted]`),
    a = e.ownerDocument.createElement(`div`);
  (a.append(r.cloneContents()),
    a.querySelectorAll(`[data-page-section-hidden]`).forEach((e) => e.remove()),
    (i == null || !i.contains(r.endContainer)) &&
      a
        .querySelectorAll(
          `[data-page-version-before], [data-page-version-deleted]`,
        )
        .forEach((e) => e.remove()));
  let o = It(a);
  return (
    o != null &&
    (t.setData(`text/html`, o.htmlText),
    t.setData(`text/plain`, o.plainText),
    !0)
  );
}
function ni() {
  return (ni = e(() => {
    rt();
  }))();
}
function ri(e) {
  return new k({
    key: oi,
    state: {
      init: () => e,
      apply(e, t) {
        let n = e.getMeta(oi);
        return n instanceof y ? n : t;
      },
    },
    props: { decorations: (e) => oi.getState(e) },
  });
}
function ii(e, t) {
  e.dispatch(e.state.tr.setMeta(oi, t).setMeta(`addToHistory`, !1));
}
function ai(e, t) {
  let n = [],
    r = [];
  for (let i of e.changes) {
    if (i.id === `title`) continue;
    let a = t.createElement(`div`);
    ((a.dataset.pageVersionChange = i.id),
      a.setAttribute(`data-markdown-copy`, `contents`),
      (a.className = `min-w-0`),
      n.push({ change: i, container: a }),
      r.push(be.widget(i.from, a, { side: -1, ignoreSelection: !0 })));
    for (let { from: e, to: t } of i.addedRanges)
      r.push(
        be.inline(e, t, {
          nodeName: `ins`,
          class: `bg-text-info/10 text-info no-underline`,
        }),
      );
    for (let { from: e, to: t } of i.formattingRanges)
      r.push(
        be.inline(e, t, {
          "data-page-version-formatting": ``,
          class: `bg-text-info/10`,
        }),
      );
    i.after != null &&
      (i.mode === `diff` || i.kind === `removed` || i.kind === `added`) &&
      e.document.nodesBetween(i.from, i.to, (e, t) =>
        i.kind === `added` && i.mode !== `diff`
          ? (e.isTextblock &&
              e.content.size > 0 &&
              r.push(
                be.inline(t + 1, t + e.nodeSize - 1, {
                  class: `bg-text-info/10`,
                }),
              ),
            !e.isTextblock)
          : (t >= i.from &&
              t + e.nodeSize <= i.to &&
              r.push(
                be.node(t, t + e.nodeSize, {
                  "data-page-section-hidden": `true`,
                }),
              ),
            !1),
      );
  }
  return { slots: n, decorations: y.create(e.document, r) };
}
var oi;
function si() {
  return (si = e(() => {
    (F(), w(), (oi = new We(`pageVersionComparison`)));
  }))();
}
function ci(e) {
  let t = (0, fi.c)(100),
    {
      pageId: n,
      comparison: r,
      showChanges: i,
      activeChangeId: a,
      baselineDate: o,
      selectedDate: s,
    } = e,
    l = Te(c),
    u = ee(),
    d = (0, pi.useId)(),
    f;
  t[0] === d ? (f = t[1]) : ((f = () => new ln(d)), (t[0] = d), (t[1] = f));
  let [p] = (0, pi.useState)(f),
    [m] = (0, pi.useState)(di),
    [h] = (0, pi.useState)(ui),
    g;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = []), (t[2] = g))
    : (g = t[2]);
  let _;
  t[3] === i
    ? (_ = t[4])
    : ((_ = { slots: g, visible: i }), (t[3] = i), (t[4] = _));
  let [v, b] = (0, pi.useState)(_),
    { slots: S, visible: C } = v,
    w = (0, pi.useRef)(null),
    T = (0, pi.useRef)(null),
    E = (0, pi.useRef)(null),
    D = (0, pi.useRef)(null),
    O = (0, pi.useRef)(null),
    k = (0, pi.useRef)(null),
    A = (0, pi.useRef)(0),
    j = r.document,
    M;
  if (t[5] !== a || t[6] !== r.changes) {
    let e;
    (t[8] === a
      ? (e = t[9])
      : ((e = (e) => e.id === a), (t[8] = a), (t[9] = e)),
      (M = r.changes.find(e)),
      (t[5] = a),
      (t[6] = r.changes),
      (t[7] = M));
  } else M = t[7];
  let N = M,
    P;
  t[10] !== p ||
  t[11] !== r ||
  t[12] !== j ||
  t[13] !== m.plugin ||
  t[14] !== u ||
  t[15] !== h ||
  t[16] !== n ||
  t[17] !== l ||
  t[18] !== i
    ? ((P = (e) => {
        let t = i ? ai(r, e.ownerDocument) : null,
          a = cn(e, j, {
            pageLinks: { scope: l, pageId: n, intl: u, icons: h },
            checkboxes: p,
            onOpenLink: li,
            plugins: [
              h.createPlugin(j.type.schema),
              m.plugin,
              ri(t?.decorations ?? y.empty),
              Mr(u),
            ],
          });
        return (
          (k.current = { comparison: r, showChanges: i, review: t }),
          b({ slots: t?.slots ?? [], visible: i }),
          a
        );
      }),
      (t[10] = p),
      (t[11] = r),
      (t[12] = j),
      (t[13] = m.plugin),
      (t[14] = u),
      (t[15] = h),
      (t[16] = n),
      (t[17] = l),
      (t[18] = i),
      (t[19] = P))
    : (P = t[19]);
  let F = (0, pi.useEffectEvent)(P),
    te;
  t[20] === F
    ? (te = t[21])
    : ((te = () => {
        if (T.current == null) return;
        let e = F(T.current);
        return (
          (w.current = e),
          () => {
            (e.destroy(), (w.current = null), (k.current = null));
          }
        );
      }),
      (t[20] = F),
      (t[21] = te));
  let ne;
  (t[22] !== j || t[23] !== u || t[24] !== n || t[25] !== l
    ? ((ne = [j, u, n, l]),
      (t[22] = j),
      (t[23] = u),
      (t[24] = n),
      (t[25] = l),
      (t[26] = ne))
    : (ne = t[26]),
    (0, pi.useLayoutEffect)(te, ne));
  let re;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((re = () => {
        let e = w.current,
          t = E.current;
        if (e == null || t == null || A.current === 0) return;
        let n = t.getBoundingClientRect().top;
        for (let t of e.dom.children) {
          let r = t.getBoundingClientRect();
          if (r.height > 0 && r.bottom > n) {
            let n = e.state.doc.resolve(e.posAtDOM(t, 0));
            D.current = {
              position: n.depth > 0 ? n.before(1) : n.pos,
              top: r.top,
            };
            break;
          }
        }
      }),
      (t[27] = re))
    : (re = t[27]);
  let ie = (0, pi.useEffectEvent)(re),
    I;
  t[28] !== ie || t[29] !== r || t[30] !== i
    ? ((I = () => {
        if (
          w.current == null ||
          (k.current?.comparison === r && k.current.showChanges === i)
        )
          return;
        k.current != null && ie();
        let e =
          (k.current?.comparison === r ? k.current.review : null) ??
          (i ? ai(r, w.current.dom.ownerDocument) : null);
        ((k.current = { comparison: r, showChanges: i, review: e }),
          ii(w.current, i ? (e?.decorations ?? y.empty) : y.empty),
          b({ slots: e?.slots ?? [], visible: i }));
      }),
      (t[28] = ie),
      (t[29] = r),
      (t[30] = i),
      (t[31] = I))
    : (I = t[31]);
  let L = (0, pi.useEffectEvent)(I),
    R;
  t[32] === L
    ? (R = t[33])
    : ((R = () => {
        L();
      }),
      (t[32] = L),
      (t[33] = R));
  let z;
  (t[34] !== r || t[35] !== i
    ? ((z = [r, i]), (t[34] = r), (t[35] = i), (t[36] = z))
    : (z = t[36]),
    (0, pi.useLayoutEffect)(R, z));
  let B, ae;
  (t[37] !== S || t[38] !== C
    ? ((B = () => {
        let e = D.current;
        if (
          ((D.current = null),
          e != null && w.current != null && E.current != null)
        ) {
          let t =
            (C
              ? S.find((t) => {
                  let { change: n } = t;
                  return n.from === e.position;
                })?.container
              : void 0) ?? w.current.nodeDOM(e.position);
          if (t instanceof HTMLElement) {
            let n = E.current,
              r = n.currentCSSZoom || 1;
            ((n.scrollTop += (t.getBoundingClientRect().top - e.top) / r),
              (A.current = n.scrollTop));
          }
        }
      }),
      (ae = [S, C]),
      (t[37] = S),
      (t[38] = C),
      (t[39] = B),
      (t[40] = ae))
    : ((B = t[39]), (ae = t[40])),
    (0, pi.useLayoutEffect)(B, ae));
  let V, oe;
  (t[41] !== a || t[42] !== i || t[43] !== S
    ? ((V = () => {
        if (a == null) {
          O.current = null;
          return;
        }
        if (!i || E.current == null || O.current === a) return;
        let e = S.find((e) => {
            let { change: t } = e;
            return t.id === a;
          }),
          t = e?.container;
        if (
          (a === `title`
            ? (t = E.current.querySelector(`h1`))
            : e != null &&
              e.change.mode !== `diff` &&
              e.change.kind !== `removed` &&
              e.change.after != null &&
              w.current != null &&
              (t = w.current.nodeDOM(e.change.from)),
          t instanceof HTMLElement)
        ) {
          let e = E.current,
            n = e.getBoundingClientRect(),
            r = e.currentCSSZoom || 1;
          (e.scrollTo({
            top: Math.max(
              0,
              e.scrollTop +
                (t.getBoundingClientRect().top - n.top) / r -
                Math.max(
                  e.clientHeight / 4,
                  Number.parseFloat(getComputedStyle(e).scrollPaddingTop) || 0,
                ),
            ),
            behavior: `instant`,
          }),
            (A.current = e.scrollTop),
            (O.current = a));
        }
      }),
      (oe = [a, i, S]),
      (t[41] = a),
      (t[42] = i),
      (t[43] = S),
      (t[44] = V),
      (t[45] = oe))
    : ((V = t[44]), (oe = t[45])),
    (0, pi.useLayoutEffect)(V, oe));
  let se;
  t[46] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((se = (e) => {
        A.current = e.currentTarget.scrollTop;
      }),
      (t[46] = se))
    : (se = t[46]);
  let H;
  t[47] === i
    ? (H = t[48])
    : ((H = (e) => {
        i &&
          ti(e.currentTarget, e.clipboardData) &&
          (e.preventDefault(), e.stopPropagation());
      }),
      (t[47] = i),
      (t[48] = H));
  let ce = i && a === `title` ? `step` : void 0,
    le;
  t[49] !== r.baseline ||
  t[50] !== r.snapshot.title ||
  t[51] !== r.titleChanged ||
  t[52] !== i
    ? ((le =
        i && r.titleChanged
          ? (0, hi.jsxs)(hi.Fragment, {
              children: [
                (0, hi.jsx)(`del`, {
                  className: `text-secondary`,
                  "data-page-version-deleted": !0,
                  children: r.baseline.title,
                }),
                ` `,
                (0, hi.jsx)(`ins`, {
                  className: `bg-text-info/10 text-info no-underline`,
                  children: r.snapshot.title,
                }),
              ],
            })
          : r.snapshot.title || (0, hi.jsx)(x, { ...tt.untitled })),
      (t[49] = r.baseline),
      (t[50] = r.snapshot.title),
      (t[51] = r.titleChanged),
      (t[52] = i),
      (t[53] = le))
    : (le = t[53]);
  let ue;
  t[54] !== ce || t[55] !== le
    ? ((ue = (0, hi.jsx)(`h1`, {
        className: `${dn.PageTitle} relative font-semibold break-words text-default`,
        "aria-current": ce,
        children: le,
      })),
      (t[54] = ce),
      (t[55] = le),
      (t[56] = ue))
    : (ue = t[56]);
  let U;
  t[57] !== r.detailed || t[58] !== i
    ? ((U =
        i && !r.detailed
          ? (0, hi.jsx)(`p`, {
              className: `${dn.PageReadingColumn} text-sm text-secondary`,
              role: `status`,
              children: (0, hi.jsx)(x, {
                id: `codex.page.versions.comparison.detailLimitSelected`,
                defaultMessage: `Some large changes aren’t highlighted word by word. Expand a change to compare the full content before and after.`,
                description: `Explains the word-level comparison limit without suggesting that any saved content is missing; full before and after content remains available in each expandable change`,
              }),
            })
          : null),
      (t[57] = r.detailed),
      (t[58] = i),
      (t[59] = U))
    : (U = t[59]);
  let de;
  t[60] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((de = (0, hi.jsx)(`div`, {
        ref: T,
        className: `${tn.root} min-w-0 px-0`,
        "data-page-document-selection": !0,
        style: $t,
      })),
      (t[60] = de))
    : (de = t[60]);
  let W;
  t[61] !== ue || t[62] !== U
    ? ((W = (0, hi.jsxs)(_n, { heading: ue, children: [U, de] })),
      (t[61] = ue),
      (t[62] = U),
      (t[63] = W))
    : (W = t[63]);
  let fe = C ? N : void 0,
    pe;
  t[64] !== a || t[65] !== S
    ? ((pe = S.find((e) => {
        let { change: t } = e;
        return t.id === a;
      })?.container),
      (t[64] = a),
      (t[65] = S),
      (t[66] = pe))
    : (pe = t[66]);
  let me;
  t[67] !== fe || t[68] !== pe
    ? ((me = (0, hi.jsx)(On, { change: fe, target: pe, view: w })),
      (t[67] = fe),
      (t[68] = pe),
      (t[69] = me))
    : (me = t[69]);
  let G;
  t[70] === p
    ? (G = t[71])
    : ((G = (0, hi.jsx)(an, { editable: !1, registry: p })),
      (t[70] = p),
      (t[71] = G));
  let he;
  t[72] === h
    ? (he = t[73])
    : ((he = (0, hi.jsx)(Tt, { registry: h })), (t[72] = h), (t[73] = he));
  let ge;
  t[74] !== m || t[75] !== n
    ? ((ge = (0, hi.jsx)(hn, { pageId: n, registry: m })),
      (t[74] = m),
      (t[75] = n),
      (t[76] = ge))
    : (ge = t[76]);
  let _e;
  if (
    t[77] !== a ||
    t[78] !== o ||
    t[79] !== j ||
    t[80] !== n ||
    t[81] !== s ||
    t[82] !== S ||
    t[83] !== C
  ) {
    let e;
    (t[85] !== a ||
    t[86] !== o ||
    t[87] !== j ||
    t[88] !== n ||
    t[89] !== s ||
    t[90] !== C
      ? ((e = (e) => {
          let { change: t, container: r } = e;
          return (0, mi.createPortal)(
            (0, hi.jsx)(Jr, {
              pageId: n,
              change: t,
              document: j,
              active: C && t.id === a,
              visible: C,
              baselineDate: o,
              selectedDate: s,
            }),
            r,
            t.id,
          );
        }),
        (t[85] = a),
        (t[86] = o),
        (t[87] = j),
        (t[88] = n),
        (t[89] = s),
        (t[90] = C),
        (t[91] = e))
      : (e = t[91]),
      (_e = S.map(e)),
      (t[77] = a),
      (t[78] = o),
      (t[79] = j),
      (t[80] = n),
      (t[81] = s),
      (t[82] = S),
      (t[83] = C),
      (t[84] = _e));
  } else _e = t[84];
  let ve;
  return (
    t[92] !== H ||
    t[93] !== W ||
    t[94] !== me ||
    t[95] !== G ||
    t[96] !== he ||
    t[97] !== ge ||
    t[98] !== _e
      ? ((ve = (0, hi.jsxs)(`div`, {
          ref: E,
          className: `${dn.PageDocumentTheme} relative min-h-0 flex-1 scroll-pt-[var(--pane-overlay-header-height,0px)] overflow-y-auto pt-[var(--pane-overlay-header-height,0px)]`,
          onScroll: se,
          onCopyCapture: H,
          children: [W, me, G, he, ge, _e],
        })),
        (t[92] = H),
        (t[93] = W),
        (t[94] = me),
        (t[95] = G),
        (t[96] = he),
        (t[97] = ge),
        (t[98] = _e),
        (t[99] = ve))
      : (ve = t[99]),
    ve
  );
}
function li(e, t) {
  return Ht({ event: e, href: t, initiator: `markdown_link_click` });
}
function ui() {
  return new nt();
}
function di() {
  return new mn();
}
var fi, pi, mi, hi;
function gi() {
  return (gi = e(() => {
    ((fi = K()),
      nn(),
      en(),
      pe(),
      w(),
      (pi = H()),
      (mi = O()),
      C(),
      jt(),
      Wt(),
      _t(),
      rn(),
      on(),
      gn(),
      sn(),
      fn(),
      pn(),
      yt(),
      m(),
      Mn(),
      ei(),
      ni(),
      si(),
      Nr(),
      un(),
      (hi = W()));
  }))();
}
function _i(e) {
  let t = (0, vi.c)(8),
    { comparison: n } = e,
    r = n !== void 0 && n,
    i = ee(),
    a;
  t[0] !== r || t[1] !== i
    ? ((a = r
        ? i.formatMessage({
            id: `codex.page.versions.loadingComparison`,
            defaultMessage: `Loading comparison…`,
            description: `Status while the requested Page comparison is loading; document content and changes appear together when ready`,
          })
        : i.formatMessage({
            id: `codex.page.versions.loadingPreview`,
            defaultMessage: `Loading version…`,
            description: `Status while downloading and verifying a historical Page checkpoint`,
          })),
      (t[0] = r),
      (t[1] = i),
      (t[2] = a))
    : (a = t[2]);
  let o;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, yi.jsx)(et, { size: `lg`, widthPercent: 55 })), (t[3] = o))
    : (o = t[3]);
  let s;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, yi.jsx)(ot, { lines: 3, seed: `page-version-introduction` })),
      (t[4] = s))
    : (s = t[4]);
  let c;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, yi.jsx)(_n, {
        heading: o,
        children: (0, yi.jsxs)(`div`, {
          className: `${dn.PageReadingColumn} flex flex-col gap-6`,
          children: [
            s,
            (0, yi.jsxs)(`div`, {
              className: `flex flex-col gap-4`,
              children: [
                (0, yi.jsx)(et, { size: `lg`, widthPercent: 40 }),
                (0, yi.jsx)(ot, { lines: 4, seed: `page-version-body` }),
              ],
            }),
          ],
        }),
      })),
      (t[5] = c))
    : (c = t[5]);
  let l;
  return (
    t[6] === a
      ? (l = t[7])
      : ((l = (0, yi.jsx)(`div`, {
          className: `${dn.PageDocumentTheme} min-h-0 flex-1 overflow-hidden`,
          role: `status`,
          "aria-label": a,
          children: c,
        })),
        (t[6] = a),
        (t[7] = l)),
    l
  );
}
var vi, yi;
function bi() {
  return (bi = e(() => {
    ((vi = K()), C(), Rt(), gn(), un(), (yi = W()));
  }))();
}
function xi() {
  let e = (0, Ci.c)(2),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = (0, wi.jsx)(`span`, {
        className: `sr-only`,
        children: (0, wi.jsx)(x, {
          id: `codex.page.versions.loadingHistory`,
          defaultMessage: `Loading history…`,
          description: `Status while the list of saved Page versions loads`,
        }),
      })),
      (e[0] = t))
    : (t = e[0]);
  let n;
  return (
    e[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, wi.jsxs)(`div`, {
          className: `-mx-[var(--padding-row-x)]`,
          role: `status`,
          children: [
            t,
            (0, wi.jsx)(`div`, {
              "aria-hidden": !0,
              inert: !0,
              children: [1, 2, 3, 4, 5].map(Si),
            }),
          ],
        })),
        (e[1] = n))
      : (n = e[1]),
    n
  );
}
function Si(e) {
  return (0, wi.jsx)(
    mt,
    {
      compactSecondLine: !0,
      density: `row`,
      hasInteractiveContent: !0,
      buttonProps: { disabled: !0 },
      isSelected: !1,
      title: (0, wi.jsx)(et, {
        as: `span`,
        className: `block w-16`,
        size: `sm`,
      }),
      rightText: (0, wi.jsx)(et, {
        as: `span`,
        className: `block w-24`,
        size: `sm`,
      }),
    },
    e,
  );
}
var Ci, wi;
function Ti() {
  return (Ti = e(() => {
    ((Ci = K()), C(), Bt(), Rt(), (wi = W()));
  }))();
}
function Ei(e) {
  let t = (0, Di.c)(49),
    {
      endpoint: n,
      index: r,
      minIndex: i,
      maxIndex: a,
      timeline: o,
      label: s,
      pressed: c,
      previewLabel: l,
      previewMethod: u,
      onChoose: f,
      onPreview: p,
      onCommit: m,
      onCancel: h,
    } = e,
    g = (0, Oi.useRef)(null),
    _ = (0, Oi.useRef)(!1),
    v,
    y;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = () => () => g.current?.()), (y = []), (t[0] = v), (t[1] = y))
    : ((v = t[0]), (y = t[1])),
    (0, Oi.useEffect)(v, y));
  let S;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, ki.jsx)(x, {
        id: `codex.page.versions.timelineHandleHint`,
        defaultMessage: `Click or drag to change version`,
        description: `Tooltip for a Page version comparison handle; clicking lets the user choose a version from the list, and dragging moves the comparison endpoint`,
      })),
      (t[2] = S))
    : (S = t[2]);
  let C = c ? `open` : void 0,
    w;
  t[3] === f
    ? (w = t[4])
    : ((w = (e) => {
        ((!_.current || e.detail === 0) && f(e.currentTarget, e.detail > 0),
          (_.current = !1));
      }),
      (t[3] = f),
      (t[4] = w));
  let T;
  t[5] !== h || t[6] !== u
    ? ((T = () => {
        u === `keyboard` && h(!1);
      }),
      (t[5] = h),
      (t[6] = u),
      (t[7] = T))
    : (T = t[7]);
  let E;
  t[8] !== r ||
  t[9] !== a ||
  t[10] !== i ||
  t[11] !== h ||
  t[12] !== m ||
  t[13] !== p ||
  t[14] !== u ||
  t[15] !== o
    ? ((E = (e) => {
        if (e.key === `Tab` && u === `keyboard`) h(!1);
        else if (e.key === `ArrowUp` || e.key === `ArrowDown`) {
          (e.preventDefault(), e.stopPropagation());
          let t = o.current?.querySelectorAll(`[data-version-history-index]`);
          if (t == null || t.length === 0) return;
          let n = Math.max(i, Math.min(a, r + (e.key === `ArrowUp` ? -1 : 1)));
          (p(n, `keyboard`, e.currentTarget),
            t[n]?.scrollIntoView({ block: `nearest` }));
        } else
          (e.key === `Enter` || e.key === ` `) &&
            u === `keyboard` &&
            (e.preventDefault(), e.stopPropagation(), m(r, !1));
      }),
      (t[8] = r),
      (t[9] = a),
      (t[10] = i),
      (t[11] = h),
      (t[12] = m),
      (t[13] = p),
      (t[14] = u),
      (t[15] = o),
      (t[16] = E))
    : (E = t[16]);
  let D;
  t[17] !== r ||
  t[18] !== a ||
  t[19] !== i ||
  t[20] !== h ||
  t[21] !== m ||
  t[22] !== p ||
  t[23] !== o
    ? ((D = (e) => {
        if (e.button !== 0 || e.isPrimary === !1 || g.current != null) return;
        let t = o.current,
          n = t?.closest(`[role="region"]`),
          s = e.currentTarget,
          c = s.ownerDocument,
          l = c.defaultView;
        if (t == null || n == null || l == null) return;
        (s.focus({ preventScroll: !0 }), (_.current = !1));
        let u = n.getBoundingClientRect(),
          d = 0,
          f = 1,
          v = [],
          y = !1,
          b = (e) => {
            ((u = e),
              (d =
                Number.parseFloat(l.getComputedStyle(n).scrollPaddingBottom) ||
                0),
              (f = n.offsetHeight > 0 ? u.height / n.offsetHeight : 1),
              (v = Array.from(
                t.querySelectorAll(`[data-version-history-index]`),
                (e) => {
                  let t = e.getBoundingClientRect();
                  return {
                    index: Number(e.dataset.versionHistoryIndex),
                    center: t.top + t.height / 2 + n.scrollTop * f,
                  };
                },
              )),
              (y = !1));
          };
        if ((b(u), v.length === 0)) return;
        let x = new AbortController(),
          S = e.pointerId,
          C = e.clientX,
          w = e.clientY,
          T = w,
          E = !1,
          D = r,
          O = !1,
          k = 0,
          A = 0,
          ee = () => {
            (x.abort(),
              F.disconnect(),
              l.cancelAnimationFrame(k),
              (g.current = null),
              s.hasPointerCapture?.(S) && s.releasePointerCapture(S));
          },
          j = () => {
            (ee(), E && h());
          },
          M = () => {
            let e = T + n.scrollTop * f,
              t = v.reduce((t, n) =>
                Math.abs(n.center - e) < Math.abs(t.center - e) ? n : t,
              ),
              r = Math.max(i, Math.min(a, t.index));
            (!O || D !== r) && ((D = r), (O = !0), p(D, `pointer`, s));
          },
          N = (e) => {
            k = 0;
            let t = n.getBoundingClientRect();
            (y ||
              u.top !== t.top ||
              u.width !== t.width ||
              u.height !== t.height) &&
              b(t);
            let r = t.top + 32 * f,
              i = t.bottom - (32 + d) * f,
              a = 0;
            (T < r && (a = T - r), T > i && (a = T - i));
            let o =
                Math.max(-1, Math.min(1, a / (32 * f))) *
                Math.min(e - (A || e - 16), 32) *
                0.5,
              s = n.scrollTop;
            (o !== 0 && (n.scrollTop += o),
              M(),
              n.scrollTop === s
                ? (A = 0)
                : ((A = e), (k = l.requestAnimationFrame(N))));
          },
          P = () => {
            ((y = !0), E && k === 0 && (k = l.requestAnimationFrame(N)));
          },
          F = new ResizeObserver(P);
        (F.observe(t),
          F.observe(n),
          l.addEventListener(`resize`, P, { signal: x.signal }),
          (g.current = ee),
          s.setPointerCapture?.(S),
          c.addEventListener(
            `pointermove`,
            (e) => {
              if (e.pointerId === S) {
                if (((T = e.clientY), !E)) {
                  if (Math.hypot(e.clientX - C, T - w) < 4) return;
                  ((E = !0), (_.current = !0));
                }
                (e.preventDefault(),
                  k === 0 && (k = l.requestAnimationFrame(N)));
              }
            },
            { capture: !0, signal: x.signal },
          ),
          n.addEventListener(
            `scroll`,
            () => {
              E && k === 0 && (k = l.requestAnimationFrame(N));
            },
            { passive: !0, signal: x.signal },
          ),
          c.addEventListener(
            `pointerup`,
            (e) => {
              e.pointerId === S &&
                (E && ((T = e.clientY), b(n.getBoundingClientRect()), M()),
                ee(),
                E && m(D, !0));
            },
            { capture: !0, signal: x.signal },
          ),
          s.addEventListener(`lostpointercapture`, j, { signal: x.signal }),
          c.addEventListener(
            `pointercancel`,
            (e) => {
              e.pointerId === S && j();
            },
            { signal: x.signal },
          ),
          c.addEventListener(
            `keydown`,
            (e) => {
              e.key === `Escape` &&
                (e.preventDefault(), e.stopPropagation(), ee(), h());
            },
            { capture: !0, signal: x.signal },
          ),
          l.addEventListener(`blur`, j, { signal: x.signal }));
      }),
      (t[17] = r),
      (t[18] = a),
      (t[19] = i),
      (t[20] = h),
      (t[21] = m),
      (t[22] = p),
      (t[23] = o),
      (t[24] = D))
    : (D = t[24]);
  let O = n === `from` && `border border-strong`,
    k;
  t[25] === O
    ? (k = t[26])
    : ((k = d(
        `relative size-4 rounded-full bg-surface-elevated-secondary shadow-sm transition-transform duration-basic ease-enter-snappy group-hover/endpoint:scale-110 group-focus-visible/endpoint:scale-110 group-data-[state=open]/endpoint:scale-110 group-active/endpoint:scale-95 motion-reduce:transition-none`,
        O,
      )),
      (t[25] = O),
      (t[26] = k));
  let A;
  t[27] === n
    ? (A = t[28])
    : ((A =
        n === `to`
          ? (0, ki.jsx)(`span`, {
              className: `absolute inset-0 rounded-full bg-text-secondary`,
            })
          : null),
      (t[27] = n),
      (t[28] = A));
  let ee;
  t[29] !== k || t[30] !== A
    ? ((ee = (0, ki.jsx)(`span`, {
        "aria-hidden": !0,
        className: k,
        children: A,
      })),
      (t[29] = k),
      (t[30] = A),
      (t[31] = ee))
    : (ee = t[31]);
  let j;
  t[32] !== s ||
  t[33] !== c ||
  t[34] !== ee ||
  t[35] !== C ||
  t[36] !== w ||
  t[37] !== T ||
  t[38] !== E ||
  t[39] !== D
    ? ((j = (0, ki.jsx)(b, {
        className: `group/endpoint touch-none hover:cursor-grab active:cursor-grabbing`,
        color: `ghostMuted`,
        size: `dragHandle`,
        radius: `full`,
        "data-state": C,
        "aria-label": s,
        "aria-pressed": c,
        onClick: w,
        onBlur: T,
        onKeyDown: E,
        onPointerDown: D,
        children: ee,
      })),
      (t[32] = s),
      (t[33] = c),
      (t[34] = ee),
      (t[35] = C),
      (t[36] = w),
      (t[37] = T),
      (t[38] = E),
      (t[39] = D),
      (t[40] = j))
    : (j = t[40]);
  let M;
  t[41] !== c || t[42] !== j
    ? ((M = (0, ki.jsx)(re, {
        tooltipContent: S,
        triggerPopupOpen: c,
        side: `right`,
        children: j,
      })),
      (t[41] = c),
      (t[42] = j),
      (t[43] = M))
    : (M = t[43]);
  let N = u === `keyboard` ? l : null,
    P;
  t[44] === N
    ? (P = t[45])
    : ((P = (0, ki.jsx)(`span`, {
        className: `sr-only`,
        role: `status`,
        "aria-atomic": `true`,
        children: N,
      })),
      (t[44] = N),
      (t[45] = P));
  let F;
  return (
    t[46] !== M || t[47] !== P
      ? ((F = (0, ki.jsxs)(ki.Fragment, { children: [M, P] })),
        (t[46] = M),
        (t[47] = P),
        (t[48] = F))
      : (F = t[48]),
    F
  );
}
var Di, Oi, ki;
function Ai() {
  return (Ai = e(() => {
    ((Di = K()), N(), (Oi = H()), C(), T(), D(), (ki = W()));
  }))();
}
function ji(e, t) {
  let n = new Map(),
    r = e.map((e) => {
      let r = t.formatTime(e.created_at, {
          hour: `numeric`,
          minute: `2-digit`,
        }),
        i = t.formatDate(e.created_at, {
          year: `numeric`,
          month: `2-digit`,
          day: `2-digit`,
        }),
        a = JSON.stringify([i, r]);
      return (
        n.set(a, (n.get(a) ?? 0) + 1),
        { version: e, label: r, minute: a }
      );
    });
  return new Map(
    r.map(({ version: e, label: r, minute: i }) => [
      e.checkpoint_id,
      (n.get(i) ?? 0) > 1
        ? t.formatTime(e.created_at, {
            hour: `numeric`,
            minute: `2-digit`,
            second: `2-digit`,
          })
        : r,
    ]),
  );
}
function Mi(e) {
  let t = (0, Li.c)(179),
    {
      showHeader: n,
      selectedId: r,
      baselineId: i,
      showChanges: o,
      versions: s,
      names: c,
      currentSummary: l,
      renderControls: u,
      children: d,
      onLoadMore: f,
      isLoadingMore: p,
      isLoadMoreError: m,
      onSelect: h,
      onSelectEnd: g,
      onBaselineChange: _,
      onClose: y,
    } = e,
    S = n === void 0 || n,
    C = p !== void 0 && p,
    w = m !== void 0 && m,
    T = ee(),
    E = (0, Ri.useId)(),
    [D, O] = (0, Ri.useState)(null),
    [k, A] = (0, Ri.useState)(null),
    j = (0, Ri.useRef)(null),
    M = (0, Ri.useRef)(null),
    N = (0, Ri.useRef)(null),
    P = (0, Ri.useRef)(!1),
    F = (0, Ri.useRef)(null),
    [te, ne] = (0, Ri.useState)(!0),
    ie = Ue(Et),
    I = Me(),
    L = (0, Ri.useSyncExternalStore)(v, Ii, Fi),
    z;
  t[0] !== ie || t[1] !== L || t[2] !== I
    ? ((z = ie > 0 ? me(L, I) : 0),
      (t[0] = ie),
      (t[1] = L),
      (t[2] = I),
      (t[3] = z))
    : (z = t[3]);
  let B = Math.max(ie, z, Dt),
    V;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = () => {
        P.current &&
          N.current != null &&
          (N.current.scrollTop =
            N.current.scrollHeight - N.current.clientHeight);
      }),
      (t[4] = V))
    : (V = t[4]);
  let oe;
  (t[5] === B ? (oe = t[6]) : ((oe = [B]), (t[5] = B), (t[6] = oe)),
    (0, Ri.useLayoutEffect)(V, oe));
  let se;
  t[7] !== T || t[8] !== s
    ? ((se = ji(s, T)), (t[7] = T), (t[8] = s), (t[9] = se))
    : (se = t[9]);
  let H = se,
    ce = i === null,
    le;
  if (t[10] !== i || t[11] !== s) {
    let e;
    (t[13] === i
      ? (e = t[14])
      : ((e = (e) => e.checkpoint_id === i), (t[13] = i), (t[14] = e)),
      (le = s.find(e)),
      (t[10] = i),
      (t[11] = s),
      (t[12] = le));
  } else le = t[12];
  let ue = le,
    U;
  if (t[15] !== r || t[16] !== s) {
    let e;
    (t[18] === r
      ? (e = t[19])
      : ((e = (e) => e.checkpoint_id === r), (t[18] = r), (t[19] = e)),
      (U = s.find(e)),
      (t[15] = r),
      (t[16] = s),
      (t[17] = U));
  } else U = t[17];
  let de = U,
    W = o ? i : r,
    pe = W === null,
    G;
  t[20] === s.length
    ? (G = t[21])
    : ((G = () => {
        let e = F.current;
        if (e == null || s.length <= e.count) return;
        F.current = null;
        let { activeElement: t } = e.trigger.ownerDocument;
        if (t !== e.trigger && (e.trigger.isConnected || t !== document.body))
          return;
        let n =
          M.current?.querySelector(
            `[data-version-history-index="${e.count + 1}"] [role="button"]:not([aria-disabled="true"])`,
          ) ??
          M.current?.querySelector(
            `[aria-current="true"][role="button"]:not([aria-disabled="true"])`,
          );
        (n?.focus({ preventScroll: !0 }),
          n?.scrollIntoView({ block: `nearest` }));
      }),
      (t[20] = s.length),
      (t[21] = G));
  let _e;
  (t[22] === s ? (_e = t[23]) : ((_e = [s]), (t[22] = s), (t[23] = _e)),
    (0, Ri.useLayoutEffect)(G, _e));
  let ve;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ve = (0, Y.jsx)(x, {
        id: `codex.page.versions.currentCaptureDetail`,
        defaultMessage: `Captured when history opened; may include unsaved changes and does not update with live edits`,
        description: `Tooltip and accessible description for the current Page version captured when history was opened; it may contain local edits that have not been saved`,
      })),
      (t[24] = ve))
    : (ve = t[24]);
  let ye = ve,
    be;
  t[25] !== D || t[26] !== E || t[27] !== k?.method
    ? ((be = function (e, t) {
        let n = e === void 0 ? (D ?? void 0) : e;
        ((t === void 0 || t) &&
          (j.current?.focus({ preventScroll: !0 }),
          n != null &&
            M.current
              ?.querySelector(
                n === `from`
                  ? `[aria-describedby~="${E}-comparison-start"]`
                  : `[aria-describedby~="${E}-viewing"]`,
              )
              ?.scrollIntoView({ block: `nearest` })),
          ne(k?.method !== `keyboard`),
          A(null),
          O(null));
      }),
      (t[25] = D),
      (t[26] = E),
      (t[27] = k?.method),
      (t[28] = be))
    : (be = t[28]);
  let xe = be,
    Se;
  t[29] !== i ||
  t[30] !== D ||
  t[31] !== E ||
  t[32] !== _ ||
  t[33] !== h ||
  t[34] !== g ||
  t[35] !== r
    ? ((Se = function (e, t, n) {
        let a = n === void 0 ? (D ?? void 0) : n;
        if ((ne(t), a != null)) {
          let t = a === `from` ? r : i,
            n = j.current;
          ((e?.checkpoint_id ?? null) === t &&
            (n = M.current?.querySelector(
              a === `from`
                ? `[aria-describedby~="${E}-viewing"]`
                : `[aria-describedby~="${E}-comparison-start"]`,
            )),
            n?.focus({ preventScroll: !0 }));
        }
        (a === `from` ? _(e?.checkpoint_id ?? null) : a === `to` ? g(e) : h(e),
          A(null),
          O(null));
      }),
      (t[29] = i),
      (t[30] = D),
      (t[31] = E),
      (t[32] = _),
      (t[33] = h),
      (t[34] = g),
      (t[35] = r),
      (t[36] = Se))
    : (Se = t[36]);
  let Ce = Se,
    we;
  t[37] !== ue || t[38] !== D || t[39] !== ce || t[40] !== de || t[41] !== o
    ? ((we = function (e) {
        return o
          ? D === `to`
            ? e != null &&
              (ce || (ue != null && e.through_sequence < ue.through_sequence))
            : de != null &&
              (e == null || e.through_sequence > de.through_sequence)
          : !1;
      }),
      (t[37] = ue),
      (t[38] = D),
      (t[39] = ce),
      (t[40] = de),
      (t[41] = o),
      (t[42] = we))
    : (we = t[42]);
  let Te = we,
    Ee;
  t[43] === T
    ? (Ee = t[44])
    : ((Ee = function (e, t) {
        return e == null
          ? T.formatMessage(
              {
                id: `codex.page.versions.selectCurrentComparisonNode`,
                defaultMessage: `{endpoint, select, from {Use current version for comparison} other {Select current version}}`,
                description: `Choose the frozen Current snapshot using its timeline node, either as the comparison version or the selected version`,
              },
              { endpoint: t },
            )
          : T.formatMessage(
              {
                id: `codex.page.versions.selectComparisonNode`,
                defaultMessage: `{endpoint, select, from {Use {date} for comparison} other {Select version from {date}}}`,
                description: `Accessible label for a timeline node when moving a comparison endpoint; date is the full checkpoint date and time`,
              },
              {
                endpoint: t,
                date: T.formatDate(e.created_at, {
                  dateStyle: `full`,
                  timeStyle: `medium`,
                }),
              },
            );
      }),
      (t[43] = T),
      (t[44] = Ee));
  let De = Ee,
    ke;
  t[45] !== D || t[46] !== Te || t[47] !== De || t[48] !== Ce
    ? ((ke = function (e) {
        if (D == null || Te(e)) return null;
        let t = De(e, D);
        return (0, Y.jsx)(re, {
          tooltipContent: t,
          children: (0, Y.jsx)(b, {
            unstyled: !0,
            className: `group/node flex h-7 w-6 shrink-0 items-center justify-center rounded-full`,
            "aria-label": t,
            onClick: (t) => Ce(e, t.detail > 0),
            children: (0, Y.jsx)(`span`, {
              "aria-hidden": !0,
              className: `relative size-1.5 rounded-full bg-surface transition-transform duration-basic ease-enter-snappy group-hover/node:scale-150 group-focus-visible/node:scale-150 group-active/node:scale-125 motion-reduce:transition-none`,
              children: (0, Y.jsx)(`span`, {
                className: `absolute inset-0 rounded-full bg-text-tertiary`,
              }),
            }),
          }),
        });
      }),
      (t[45] = D),
      (t[46] = Te),
      (t[47] = De),
      (t[48] = Ce),
      (t[49] = ke))
    : (ke = t[49]);
  let Ae = ke,
    je;
  t[50] === s
    ? (je = t[51])
    : ((je = function (e) {
        let t = M.current?.querySelector(`[data-version-history-index="${e}"]`);
        if (t != null)
          return e === 0
            ? null
            : s.find((e) => e.checkpoint_id === t.dataset.versionHistoryKey);
      }),
      (t[50] = s),
      (t[51] = je));
  let Ne = je,
    Pe;
  t[52] !== i ||
  t[53] !== xe ||
  t[54] !== D ||
  t[55] !== T ||
  t[56] !== De ||
  t[57] !== k ||
  t[58] !== Ce ||
  t[59] !== r ||
  t[60] !== Ne ||
  t[61] !== s
    ? ((Pe = function (e, t) {
        let n = D != null && D !== e,
          a = e === `from` ? i : r,
          o = a == null ? null : s.find((e) => e.checkpoint_id === a),
          c = e === `from` ? r : i,
          l = c == null ? 0 : s.findIndex((e) => e.checkpoint_id === c) + 1,
          u =
            e === `from`
              ? T.formatMessage({
                  id: `codex.page.versions.adjustComparisonStart`,
                  defaultMessage: `Adjust comparison start`,
                  description: `Accessible label and tooltip for the outlined comparison timeline handle; click then choose a version, drag, or use arrow keys and Enter to change the earlier version`,
                })
              : T.formatMessage({
                  id: `codex.page.versions.adjustComparisonEnd`,
                  defaultMessage: `Adjust comparison end`,
                  description: `Accessible label and tooltip for the filled comparison timeline handle; click then choose a version, drag, or use arrow keys and Enter to change the later displayed version`,
                }),
          d = k?.endpoint === e ? k : null,
          f = null;
        return (
          d != null &&
            (f =
              d.version == null
                ? T.formatMessage({
                    id: `codex.page.versions.current`,
                    defaultMessage: `Current version`,
                    description: `The current live Page document captured when its version preview was opened`,
                  })
                : T.formatDate(d.version.created_at, {
                    month: `short`,
                    day: `numeric`,
                    hour: `numeric`,
                    minute: `numeric`,
                    second: `numeric`,
                  })),
          (0, Y.jsx)(Ei, {
            endpoint: e,
            index: t,
            minIndex: e === `from` ? l : 0,
            maxIndex: e === `to` ? l : s.length,
            timeline: M,
            label: n ? De(o ?? null, D) : u,
            pressed: D === e,
            previewLabel: f,
            previewMethod: d?.method ?? null,
            onChoose: (t, r) => {
              n
                ? Ce(o ?? null, r)
                : ((j.current = t), A(null), O(D === e ? null : e));
            },
            onPreview: (t, n, r) => {
              let i = Ne(t);
              i !== void 0 &&
                ((j.current = r),
                ne(!1),
                O(e),
                A((t) =>
                  t?.endpoint === e && t.version === i && t.method === n
                    ? t
                    : { endpoint: e, version: i, method: n },
                ));
            },
            onCommit: (t, n) => {
              let r = Ne(t);
              r !== void 0 && Ce(r, n, e);
            },
            onCancel: (t) => xe(e, t),
          })
        );
      }),
      (t[52] = i),
      (t[53] = xe),
      (t[54] = D),
      (t[55] = T),
      (t[56] = De),
      (t[57] = k),
      (t[58] = Ce),
      (t[59] = r),
      (t[60] = Ne),
      (t[61] = s),
      (t[62] = Pe))
    : (Pe = t[62]);
  let Fe = Pe,
    Ie;
  t[63] === B
    ? (Ie = t[64])
    : ((Ie = { paddingBottom: B }), (t[63] = B), (t[64] = Ie));
  let K;
  t[65] !== xe || t[66] !== D || t[67] !== y || t[68] !== k
    ? ((K = (e) => {
        e.key === `Escape` &&
          !e.defaultPrevented &&
          (e.stopPropagation(),
          D != null || k != null ? xe(k?.endpoint ?? D ?? void 0) : y());
      }),
      (t[65] = xe),
      (t[66] = D),
      (t[67] = y),
      (t[68] = k),
      (t[69] = K))
    : (K = t[69]);
  let Le;
  t[70] !== E || t[71] !== T || t[72] !== y || t[73] !== S
    ? ((Le = S
        ? (0, Y.jsx)(Oe, {
            density: `surface`,
            leading: [
              {
                id: `title`,
                content: (0, Y.jsx)(`h2`, {
                  id: `${E}-title`,
                  className: `truncate text-sm font-medium select-none`,
                  children: (0, Y.jsx)(x, {
                    id: `codex.page.versions.title`,
                    defaultMessage: `Version history`,
                    description: `Title of the Page side panel listing saved checkpoints`,
                  }),
                }),
              },
            ],
            trailing: [
              {
                id: `close`,
                content: (0, Y.jsx)(fe, {
                  "aria-label": T.formatMessage({
                    id: `codex.page.versions.closeHistory`,
                    defaultMessage: `Close version history`,
                    description: `Close version history and show the document's current contents`,
                  }),
                  uniform: !0,
                  onClick: y,
                  children: (0, Y.jsx)(ge, { icon: { 16: he, 20: ae } }),
                }),
              },
            ],
          })
        : (0, Y.jsx)(`h2`, {
            id: `${E}-title`,
            className: `sr-only`,
            children: (0, Y.jsx)(x, {
              id: `codex.page.versions.title`,
              defaultMessage: `Version history`,
              description: `Title of the Page side panel listing saved checkpoints`,
            }),
          })),
      (t[70] = E),
      (t[71] = T),
      (t[72] = y),
      (t[73] = S),
      (t[74] = Le))
    : (Le = t[74]);
  let Re = `${E}-read-only`,
    ze;
  t[75] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ze = (0, Y.jsx)(x, {
        id: `codex.page.versions.readOnlyDescription`,
        defaultMessage: `History previews are read only`,
        description: `Accessible description of the Page version history region, which previews versions without editing the live document`,
      })),
      (t[75] = ze))
    : (ze = t[75]);
  let Be;
  t[76] === Re
    ? (Be = t[77])
    : ((Be = (0, Y.jsx)(`span`, {
        id: Re,
        className: `sr-only`,
        children: ze,
      })),
      (t[76] = Re),
      (t[77] = Be));
  let Ve = `${E}-comparison-start`,
    He;
  t[78] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((He = (0, Y.jsx)(x, {
        id: `codex.page.versions.comparisonVersionDescription`,
        defaultMessage: `Version used for comparison`,
        description: `Accessible description identifying the Page version used as the baseline for comparison highlights`,
      })),
      (t[78] = He))
    : (He = t[78]);
  let We;
  t[79] === Ve
    ? (We = t[80])
    : ((We = (0, Y.jsx)(`span`, { id: Ve, hidden: !0, children: He })),
      (t[79] = Ve),
      (t[80] = We));
  let Ge = `${E}-viewing`,
    Ke;
  t[81] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ke = (0, Y.jsx)(x, {
        id: `codex.page.versions.viewingDescription`,
        defaultMessage: `Version shown in the document`,
        description: `Accessible description identifying the selected Page version displayed in the document canvas`,
      })),
      (t[81] = Ke))
    : (Ke = t[81]);
  let qe;
  t[82] === Ge
    ? (qe = t[83])
    : ((qe = (0, Y.jsx)(`span`, { id: Ge, hidden: !0, children: Ke })),
      (t[82] = Ge),
      (t[83] = qe));
  let Je;
  t[84] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Je = (e) => {
        (ne(e.detail > 0), A(null), O(null));
      }),
      (t[84] = Je))
    : (Je = t[84]);
  let Ye;
  t[85] !== xe || t[86] !== D || t[87] !== k
    ? ((Ye =
        D != null || k != null
          ? (0, Y.jsxs)(`div`, {
              className: `flex min-h-8 items-center justify-between gap-2`,
              children: [
                (0, Y.jsxs)(`span`, {
                  className: `text-xs text-secondary`,
                  role: `status`,
                  children: [
                    k?.method === `keyboard`
                      ? (0, Y.jsx)(x, {
                          id: `codex.page.versions.confirmKeyboardRange`,
                          defaultMessage: `Arrow keys to adjust · Enter to compare`,
                          description: `Instruction while a timeline endpoint is being adjusted with the keyboard; Enter confirms and loads the comparison`,
                        })
                      : null,
                    k?.method === `pointer`
                      ? (0, Y.jsx)(x, {
                          id: `codex.page.versions.confirmDraggedRange`,
                          defaultMessage: `Release to compare`,
                          description: `Instruction while dragging a comparison endpoint along the Page revision timeline`,
                        })
                      : null,
                    k == null && D === `from`
                      ? (0, Y.jsx)(x, {
                          id: `codex.page.versions.chooseComparisonRow`,
                          defaultMessage: `Choose a comparison version`,
                          description: `Instruction while choosing a new comparison version directly in the Page history timeline`,
                        })
                      : null,
                    k == null && D === `to`
                      ? (0, Y.jsx)(x, {
                          id: `codex.page.versions.chooseSelectedVersion`,
                          defaultMessage: `Choose the selected version`,
                          description: `Instruction while choosing which Page version to show directly in the history timeline`,
                        })
                      : null,
                  ],
                }),
                k?.method === `pointer`
                  ? (0, Y.jsx)(`span`, {
                      className: `text-xs text-secondary select-none`,
                      children: (0, Y.jsx)(x, {
                        id: `codex.page.versions.cancelDraggedRange`,
                        defaultMessage: `Esc to cancel`,
                        description: `Keyboard hint while dragging a Page comparison timeline endpoint: press Escape to discard the drag and keep the previous comparison`,
                      }),
                    })
                  : (0, Y.jsx)(b, {
                      color: `ghostSecondary`,
                      size: `compact`,
                      onClick: () => xe(),
                      children: (0, Y.jsx)(x, {
                        id: `codex.page.versions.cancelEndpointSelection`,
                        defaultMessage: `Cancel`,
                        description: `Cancel changing a Page comparison timeline endpoint without changing either selected version`,
                      }),
                    }),
              ],
            })
          : void 0),
      (t[85] = xe),
      (t[86] = D),
      (t[87] = k),
      (t[88] = Ye))
    : (Ye = t[88]);
  let Xe;
  t[89] !== u || t[90] !== Ye
    ? ((Xe = u(Ye)), (t[89] = u), (t[90] = Ye), (t[91] = Xe))
    : (Xe = t[91]);
  let Ze;
  t[92] === Xe
    ? (Ze = t[93])
    : ((Ze = (0, Y.jsx)(`div`, {
        className: `shrink-0 px-toolbar pt-3`,
        role: `presentation`,
        onClick: Je,
        children: Xe,
      })),
      (t[92] = Xe),
      (t[93] = Ze));
  let Qe = `${E}-title`,
    $e = `${E}-read-only`,
    et;
  t[94] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((et = (e) => {
        let {
          scrollTop: t,
          scrollHeight: n,
          clientHeight: r,
        } = e.currentTarget;
        P.current = n - r - t <= 1;
      }),
      (t[94] = et))
    : (et = t[94]);
  let tt;
  t[95] !== Qe || t[96] !== $e
    ? ((tt = {
        ref: N,
        "aria-labelledby": Qe,
        "aria-describedby": $e,
        role: `region`,
        tabIndex: 0,
        onScroll: et,
      }),
      (t[95] = Qe),
      (t[96] = $e),
      (t[97] = tt))
    : (tt = t[97]);
  let nt = `${E}-timeline`,
    rt;
  t[98] === T
    ? (rt = t[99])
    : ((rt = T.formatMessage({
        id: `codex.page.versions.listLabel`,
        defaultMessage: `Page versions`,
        description: `Accessible label for the current Page and its saved checkpoints grouped by date`,
      })),
      (t[98] = T),
      (t[99] = rt));
  let it = k?.endpoint === `from` ? (k.version?.checkpoint_id ?? null) : i,
    at = k?.endpoint === `to` ? (k.version?.checkpoint_id ?? null) : r,
    ot = k?.endpoint ?? (i === r ? `from` : void 0),
    st,
    ct;
  t[100] === Fe
    ? ((st = t[101]), (ct = t[102]))
    : ((st = (e) => Fe(`from`, e)),
      (ct = (e) => Fe(`to`, e)),
      (t[100] = Fe),
      (t[101] = st),
      (t[102] = ct));
  let lt;
  t[103] !== te ||
  t[104] !== Ae ||
  t[105] !== o ||
  t[106] !== it ||
  t[107] !== at ||
  t[108] !== ot ||
  t[109] !== st ||
  t[110] !== ct
    ? ((lt = {
        showChanges: o,
        animate: te,
        fromKey: it,
        toKey: at,
        activeEndpoint: ot,
        fromControl: st,
        toControl: ct,
        renderNodeControl: Ae,
      }),
      (t[103] = te),
      (t[104] = Ae),
      (t[105] = o),
      (t[106] = it),
      (t[107] = at),
      (t[108] = ot),
      (t[109] = st),
      (t[110] = ct),
      (t[111] = lt))
    : (lt = t[111]);
  let ut;
  t[112] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ut = (0, Y.jsx)(x, {
        id: `codex.page.versions.currentCaptureTooltip`,
        defaultMessage: `Captured on opening. May include unsaved edits`,
        description: `Brief tooltip for the frozen current Page snapshot, captured when version history opened`,
      })),
      (t[112] = ut))
    : (ut = t[112]);
  let dt;
  t[113] === T
    ? (dt = t[114])
    : ((dt = T.formatMessage({
        id: `codex.page.versions.current`,
        defaultMessage: `Current version`,
        description: `The current live Page document captured when its version preview was opened`,
      })),
      (t[113] = T),
      (t[114] = dt));
  let ft = `${E}-current ${E}-current-editors${o && ce ? ` ${E}-comparison-start` : ``}${o && r == null ? ` ${E}-viewing` : ``}`,
    pt = Te(null),
    ht;
  t[115] === Ce
    ? (ht = t[116])
    : ((ht = (e) => Ce(null, e.detail > 0)), (t[115] = Ce), (t[116] = ht));
  let gt = pe ? `font-medium` : void 0,
    _t;
  t[117] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_t = (0, Y.jsx)(x, {
        id: `codex.page.versions.current`,
        defaultMessage: `Current version`,
        description: `The current live Page document captured when its version preview was opened`,
      })),
      (t[117] = _t))
    : (_t = t[117]);
  let vt;
  t[118] === gt
    ? (vt = t[119])
    : ((vt = (0, Y.jsx)(`span`, { className: gt, children: _t })),
      (t[118] = gt),
      (t[119] = vt));
  let yt = `${E}-current-editors`,
    bt;
  t[120] !== l || t[121] !== c
    ? ((bt = (0, Y.jsx)(Dn, {
        compact: !0,
        current: !0,
        summary: l,
        names: c,
      })),
      (t[120] = l),
      (t[121] = c),
      (t[122] = bt))
    : (bt = t[122]);
  let xt;
  t[123] !== yt || t[124] !== bt
    ? ((xt = (0, Y.jsx)(`span`, {
        id: yt,
        className: `max-w-40 min-w-0`,
        children: bt,
      })),
      (t[123] = yt),
      (t[124] = bt),
      (t[125] = xt))
    : (xt = t[125]);
  let St;
  t[126] !== pe ||
  t[127] !== dt ||
  t[128] !== ft ||
  t[129] !== pt ||
  t[130] !== ht ||
  t[131] !== vt ||
  t[132] !== xt
    ? ((St = (0, Y.jsx)(re, {
        tooltipContent: ut,
        side: `bottom`,
        align: `start`,
        children: (0, Y.jsx)(mt, {
          ariaCurrent: pe,
          ariaLabel: dt,
          ariaDescribedBy: ft,
          compactSecondLine: !0,
          density: `row`,
          isSelected: pe,
          isDisabled: pt,
          onSelect: ht,
          title: vt,
          rightText: xt,
        }),
      })),
      (t[126] = pe),
      (t[127] = dt),
      (t[128] = ft),
      (t[129] = pt),
      (t[130] = ht),
      (t[131] = vt),
      (t[132] = xt),
      (t[133] = St))
    : (St = t[133]);
  let Ct = `${E}-current`,
    wt;
  t[134] === Ct
    ? (wt = t[135])
    : ((wt = (0, Y.jsx)(`span`, {
        id: Ct,
        className: `sr-only`,
        children: ye,
      })),
      (t[134] = Ct),
      (t[135] = wt));
  let Tt;
  t[136] !== St || t[137] !== wt
    ? ((Tt = (0, Y.jsxs)(Y.Fragment, { children: [St, wt] })),
      (t[136] = St),
      (t[137] = wt),
      (t[138] = Tt))
    : (Tt = t[138]);
  let Ot;
  t[139] !== i ||
  t[140] !== W ||
  t[141] !== E ||
  t[142] !== T ||
  t[143] !== Te ||
  t[144] !== c ||
  t[145] !== Ce ||
  t[146] !== r ||
  t[147] !== o ||
  t[148] !== H
    ? ((Ot = (e) =>
        (0, Y.jsx)(mt, {
          ariaCurrent: W === e.checkpoint_id,
          ariaLabel: T.formatDate(e.created_at, {
            dateStyle: `full`,
            timeStyle: `medium`,
          }),
          ariaDescribedBy: `${E}-${e.checkpoint_id}${o && e.checkpoint_id === i ? ` ${E}-comparison-start` : ``}${o && e.checkpoint_id === r ? ` ${E}-viewing` : ``}`,
          compactSecondLine: !0,
          density: `row`,
          isSelected: W === e.checkpoint_id,
          isDisabled: Te(e),
          onSelect: (t) => Ce(e, t.detail > 0),
          title: (0, Y.jsx)(`span`, {
            className: W === e.checkpoint_id ? `font-medium` : void 0,
            children: H.get(e.checkpoint_id),
          }),
          rightText: (0, Y.jsx)(`span`, {
            id: `${E}-${e.checkpoint_id}`,
            className: `max-w-40 min-w-0`,
            children: (0, Y.jsx)(Dn, { compact: !0, summary: e, names: c }),
          }),
        })),
      (t[139] = i),
      (t[140] = W),
      (t[141] = E),
      (t[142] = T),
      (t[143] = Te),
      (t[144] = c),
      (t[145] = Ce),
      (t[146] = r),
      (t[147] = o),
      (t[148] = H),
      (t[149] = Ot))
    : (Ot = t[149]);
  let kt;
  t[150] !== E ||
  t[151] !== w ||
  t[152] !== C ||
  t[153] !== f ||
  t[154] !== s.length
    ? ((kt =
        f == null
          ? null
          : (0, Y.jsxs)(b, {
              className: `w-full shrink-0 justify-center`,
              color: `ghost`,
              size: `compact`,
              "aria-labelledby": `${E}-load-older`,
              "aria-busy": C,
              "aria-disabled": C,
              onBlur: () => {
                F.current = null;
              },
              onClick: (e) => {
                C ||
                  ((F.current = { trigger: e.currentTarget, count: s.length }),
                  f());
              },
              children: [
                C ? (0, Y.jsx)(a, { className: `icon-xxs` }) : null,
                (0, Y.jsx)(`span`, {
                  id: `${E}-load-older`,
                  role: `status`,
                  children: w
                    ? (0, Y.jsx)(x, {
                        id: `codex.page.versions.retryOlder`,
                        defaultMessage: `Retry loading older versions`,
                        description: `Retry action after loading older Page versions failed`,
                      })
                    : (0, Y.jsx)(x, {
                        id: `codex.page.versions.loadOlder`,
                        defaultMessage: `Load older versions`,
                        description: `Load older checkpoints in the Page version history panel`,
                      }),
                }),
              ],
            })),
      (t[150] = E),
      (t[151] = w),
      (t[152] = C),
      (t[153] = f),
      (t[154] = s.length),
      (t[155] = kt))
    : (kt = t[155]);
  let At;
  t[156] !== rt ||
  t[157] !== lt ||
  t[158] !== Tt ||
  t[159] !== Ot ||
  t[160] !== kt ||
  t[161] !== s
    ? ((At = (0, Y.jsx)(En, {
        label: rt,
        items: s,
        getDate: Pi,
        getKey: Ni,
        comparison: lt,
        current: Tt,
        renderItem: Ot,
        continuation: kt,
      })),
      (t[156] = rt),
      (t[157] = lt),
      (t[158] = Tt),
      (t[159] = Ot),
      (t[160] = kt),
      (t[161] = s),
      (t[162] = At))
    : (At = t[162]);
  let jt;
  t[163] !== d || t[164] !== nt || t[165] !== At
    ? ((jt = (0, Y.jsxs)(`div`, { id: nt, ref: M, children: [At, d] })),
      (t[163] = d),
      (t[164] = nt),
      (t[165] = At),
      (t[166] = jt))
    : (jt = t[166]);
  let Mt;
  t[167] !== tt || t[168] !== jt
    ? ((Mt = (0, Y.jsx)(R, {
        className: `relative grid min-h-0 flex-1 overflow-hidden`,
        fade: `mask`,
        scrollClassName: `min-h-0 overflow-y-auto overscroll-contain px-toolbar py-3 focus-visible:outline-2 focus-visible:outline-ring`,
        scrollProps: tt,
        children: jt,
      })),
      (t[167] = tt),
      (t[168] = jt),
      (t[169] = Mt))
    : (Mt = t[169]);
  let Nt;
  return (
    t[170] !== Ie ||
    t[171] !== K ||
    t[172] !== Le ||
    t[173] !== Be ||
    t[174] !== We ||
    t[175] !== qe ||
    t[176] !== Ze ||
    t[177] !== Mt
      ? ((Nt = (0, Y.jsxs)(`div`, {
          className: `flex h-full min-h-0 flex-col`,
          style: Ie,
          role: `presentation`,
          onKeyDown: K,
          children: [Le, Be, We, qe, Ze, Mt],
        })),
        (t[170] = Ie),
        (t[171] = K),
        (t[172] = Le),
        (t[173] = Be),
        (t[174] = We),
        (t[175] = qe),
        (t[176] = Ze),
        (t[177] = Mt),
        (t[178] = Nt))
      : (Nt = t[178]),
    Nt
  );
}
function Ni(e) {
  return e.checkpoint_id;
}
function Pi(e) {
  return e.created_at;
}
function Fi() {
  return 0;
}
function Ii() {
  return S().reduce((e, t) => Math.max(e, window.innerHeight - t.top), 0);
}
var Li, Ri, Y;
function zi() {
  return (zi = e(() => {
    ((Li = K()),
      pe(),
      (Ri = H()),
      C(),
      le(),
      T(),
      He(),
      Ve(),
      Bt(),
      f(),
      z(),
      D(),
      s(),
      Nt(),
      i(),
      wn(),
      Tn(),
      Ai(),
      (Y = W()));
  }))();
}
function Bi(e) {
  let t = (0, Hi.c)(59),
    {
      pageId: r,
      streamKind: i,
      version: a,
      ready: o,
      signal: s,
      onRestore: u,
      onRestored: d,
    } = e,
    f = Te(c),
    p = ee(),
    m;
  t[0] !== p || t[1] !== a.created_at
    ? ((m = p.formatMessage(
        {
          id: `codex.page.versions.restore.target`,
          defaultMessage: `Restore version from {date}`,
          description: `Accessible label and tooltip identifying the exact saved Page version that the Restore button will restore`,
        },
        {
          date: p.formatDate(a.created_at, {
            dateStyle: `medium`,
            timeStyle: `medium`,
          }),
        },
      )),
      (t[0] = p),
      (t[1] = a.created_at),
      (t[2] = m))
    : (m = t[2]);
  let g = m,
    [_, v] = (0, Ui.useState)(!1),
    [y, S] = (0, Ui.useState)(!1),
    [C, w] = (0, Ui.useState)(null),
    T = C !== `unsupported` && C !== `limit_exceeded`,
    E = (0, Ui.useRef)(null),
    D,
    O;
  (t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = () => () => E.current?.abort()), (O = []), (t[3] = D), (t[4] = O))
    : ((D = t[3]), (O = t[4])),
    (0, Ui.useEffect)(D, O));
  let k;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = () => {
        (E.current?.abort(), (E.current = null), S(!1), v(!1));
      }),
      (t[5] = k))
    : (k = t[5]);
  let A = k,
    j;
  t[6] !== T ||
  t[7] !== u ||
  t[8] !== d ||
  t[9] !== r ||
  t[10] !== f ||
  t[11] !== s ||
  t[12] !== i ||
  t[13] !== a.checkpoint_id
    ? ((j = async () => {
        if (!T || E.current != null || s.aborted) return;
        let e = new AbortController();
        E.current = e;
        let t = AbortSignal.any([s, e.signal]),
          n = Qt(f, `version_restore`, { stream_kind: i }, t);
        (S(!0), w(null));
        try {
          let e = await Cn({
            pageId: r,
            checkpointId: a.checkpoint_id,
            streamKind: i,
            signal: t,
          });
          t.throwIfAborted();
          let o = await u(e, t);
          (t.throwIfAborted(), n(o), o === `restored` ? d() : w(o));
        } catch {
          (n(t.aborted ? `canceled` : `failure`),
            t.aborted || w(`unavailable`));
        }
        E.current === e && ((E.current = null), S(!1));
      }),
      (t[6] = T),
      (t[7] = u),
      (t[8] = d),
      (t[9] = r),
      (t[10] = f),
      (t[11] = s),
      (t[12] = i),
      (t[13] = a.checkpoint_id),
      (t[14] = j))
    : (j = t[14]);
  let N = j,
    P;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = { onEscapeKeyDown: Vi }), (t[15] = P))
    : (P = t[15]);
  let F = !o,
    ne;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ne = (0, X.jsx)(x, {
        id: `codex.page.versions.restore.open`,
        defaultMessage: `Restore`,
        description: `Open confirmation to restore the saved Page version beside this button`,
      })),
      (t[16] = ne))
    : (ne = t[16]);
  let ie;
  t[17] !== g || t[18] !== F
    ? ((ie = (0, X.jsx)(b, {
        color: `ghostSecondary`,
        size: `actionSm`,
        radius: `full`,
        disabled: F,
        "aria-label": g,
        children: ne,
      })),
      (t[17] = g),
      (t[18] = F),
      (t[19] = ie))
    : (ie = t[19]);
  let I;
  t[20] !== _ || t[21] !== g || t[22] !== ie
    ? ((I = (0, X.jsx)(re, {
        cloneCustomTrigger: !0,
        triggerPopupOpen: _,
        tooltipContent: g,
        children: ie,
      })),
      (t[20] = _),
      (t[21] = g),
      (t[22] = ie),
      (t[23] = I))
    : (I = t[23]);
  let R;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (e) => {
        e ? (w(null), v(!0)) : A();
      }),
      (t[24] = R))
    : (R = t[24]);
  let z;
  t[25] === N
    ? (z = t[26])
    : ((z = (e) => {
        (e.preventDefault(), N());
      }),
      (t[25] = N),
      (t[26] = z));
  let B;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, X.jsx)(de, {
        className: `contents`,
        children: (0, X.jsx)(x, {
          id: `codex.page.versions.restore.title`,
          defaultMessage: `Restore this version?`,
          description: `Confirmation title before restoring a historical Page version`,
        }),
      })),
      (t[27] = B))
    : (B = t[27]);
  let ae;
  t[28] !== p || t[29] !== a.created_at
    ? ((ae = p.formatDate(a.created_at, {
        dateStyle: `long`,
        timeStyle: `medium`,
      })),
      (t[28] = p),
      (t[29] = a.created_at),
      (t[30] = ae))
    : (ae = t[30]);
  let V;
  t[31] === ae
    ? (V = t[32])
    : ((V = (0, X.jsx)(l, {
        subtitleTone: `secondary`,
        title: B,
        subtitle: (0, X.jsx)(n, {
          className: `contents`,
          children: (0, X.jsx)(x, {
            id: `codex.page.versions.restore.description`,
            defaultMessage: `Replace the current page content with the version from {date}. Current comments will be kept.`,
            description: `Confirmation explaining which historical Page version will replace the current content, while preserving current comments`,
            values: { date: ae },
          }),
        }),
      })),
      (t[31] = ae),
      (t[32] = V));
  let oe;
  t[33] === C
    ? (oe = t[34])
    : ((oe =
        C == null
          ? null
          : (0, X.jsxs)(`p`, {
              role: `alert`,
              className: `text-sm text-secondary`,
              children: [
                C === `unsupported`
                  ? (0, X.jsx)(x, {
                      id: `codex.page.versions.restore.unsupported`,
                      defaultMessage: `This version includes changes that can’t be restored. Choose another version`,
                      description: `Error when a historical Page version cannot be restored because its changes conflict with protected document content or current editing capabilities`,
                    })
                  : null,
                C === `limit_exceeded`
                  ? (0, X.jsx)(x, {
                      id: `codex.page.versions.restore.limitExceeded`,
                      defaultMessage: `This version is too large to restore in one edit. Choose another version`,
                      description: `Error when restoring a historical Page version would exceed the document update size limit`,
                    })
                  : null,
                C === `unavailable`
                  ? (0, X.jsx)(x, {
                      id: `codex.page.versions.restore.error`,
                      defaultMessage: `Could not restore this version. Check your connection and editing access, then try again`,
                      description: `Error when downloading or applying a historical Page version fails; the dialog remains open for retry`,
                    })
                  : null,
              ],
            })),
      (t[33] = C),
      (t[34] = oe));
  let se;
  t[35] === y
    ? (se = t[36])
    : ((se = y
        ? (0, X.jsx)(x, {
            id: `codex.page.versions.restore.pending`,
            defaultMessage: `Restoring version…`,
            description: `Status while preparing and applying the selected historical Page version`,
          })
        : null),
      (t[35] = y),
      (t[36] = se));
  let H;
  t[37] === se
    ? (H = t[38])
    : ((H = (0, X.jsx)(`p`, {
        role: `status`,
        "aria-atomic": !0,
        className: `text-sm text-secondary`,
        children: se,
      })),
      (t[37] = se),
      (t[38] = H));
  let ce;
  t[39] !== V || t[40] !== oe || t[41] !== H
    ? ((ce = (0, X.jsxs)(h, { children: [V, oe, H] })),
      (t[39] = V),
      (t[40] = oe),
      (t[41] = H),
      (t[42] = ce))
    : (ce = t[42]);
  let le;
  t[43] === T
    ? (le = t[44])
    : ((le = T
        ? (0, X.jsx)(b, {
            color: `secondary`,
            type: `button`,
            onClick: A,
            children: (0, X.jsx)(x, {
              id: `codex.page.versions.restore.cancel`,
              defaultMessage: `Cancel`,
              description: `Cancel restoring a historical Page version`,
            }),
          })
        : null),
      (t[43] = T),
      (t[44] = le));
  let ue;
  t[45] !== T || t[46] !== y
    ? ((ue = T
        ? (0, X.jsx)(b, {
            color: `primary`,
            type: `submit`,
            loading: y,
            children: (0, X.jsx)(x, {
              id: `codex.page.versions.restore.confirm`,
              defaultMessage: `Restore version`,
              description: `Confirm replacing the current Page content with the selected historical version`,
            }),
          })
        : (0, X.jsx)(b, {
            color: `primary`,
            type: `button`,
            onClick: A,
            children: (0, X.jsx)(x, {
              id: `codex.page.versions.restore.chooseAnother`,
              defaultMessage: `Choose another version`,
              description: `Return to Page version history after the selected version cannot be restored`,
            }),
          })),
      (t[45] = T),
      (t[46] = y),
      (t[47] = ue))
    : (ue = t[47]);
  let U;
  t[48] !== le || t[49] !== ue
    ? ((U = (0, X.jsx)(h, {
        children: (0, X.jsxs)(te, { children: [le, ue] }),
      })),
      (t[48] = le),
      (t[49] = ue),
      (t[50] = U))
    : (U = t[50]);
  let W;
  t[51] !== z || t[52] !== ce || t[53] !== U
    ? ((W = (0, X.jsxs)(M, { as: `form`, onSubmit: z, children: [ce, U] })),
      (t[51] = z),
      (t[52] = ce),
      (t[53] = U),
      (t[54] = W))
    : (W = t[54]);
  let fe;
  return (
    t[55] !== _ || t[56] !== I || t[57] !== W
      ? ((fe = (0, X.jsx)(L, {
          open: _,
          size: `compact`,
          contentProps: P,
          triggerContent: I,
          onOpenChange: R,
          children: W,
        })),
        (t[55] = _),
        (t[56] = I),
        (t[57] = W),
        (t[58] = fe))
      : (fe = t[58]),
    fe
  );
}
function Vi(e) {
  return e.stopPropagation();
}
var Hi, Ui, X;
function Wi() {
  return (Wi = e(() => {
    ((Hi = K()),
      pe(),
      (Ui = H()),
      C(),
      Zt(),
      T(),
      Le(),
      I(),
      D(),
      m(),
      Sn(),
      (X = W()));
  }))();
}
function Gi(e) {
  let t = new Ze();
  try {
    if ((vt(t), it(t, e), Ke(t))) return null;
    kt(t);
    let n = zt(t);
    return {
      title: n.title.toJSON(),
      blocks: st(n).map((e) => ({ id: e.id, unit: Kt(e) })),
    };
  } catch {
    return null;
  } finally {
    t.destroy();
  }
}
function Ki() {
  return (Ki = e(() => {
    (Ot(), qt(), Ct(), gt(), Gt());
  }))();
}
function qi({ scope: e, accountId: t, userId: n, pageId: r, streamKind: i }) {
  let a = new wt({ max: Xi, maxSize: Zi, sizeCalculation: Yi }),
    o = new Map(),
    s = new Set(),
    l = new Set(),
    u = new AbortController(),
    d,
    f = !1,
    p = !1,
    m = 0;
  function h() {
    if (d != null || f) return;
    let a = xt(e, t, n),
      o = ze((n, a, o, s, l) => {
        (n.chain.get(c.id) ?? n.node) === (e.chain.get(c.id) ?? e.node) &&
          a === t &&
          o === r &&
          (l?.streamKind ?? `content`) === i &&
          _();
      });
    ((d = () => {
      (a.stop(), o(), a.signal.removeEventListener(`abort`, _));
    }),
      a.signal.addEventListener(`abort`, _, { once: !0 }),
      a.signal.aborted && _());
  }
  function g() {
    ((f = !0), u.abort(), d?.(), (d = void 0), a.clear());
    for (let e of o.values()) v(e);
  }
  function _() {
    if (!f) {
      ((p = !0), g());
      for (let e of l) e();
    }
  }
  function v(e) {
    e.controller.abort();
    for (let t of e.subscribers) t.reject(Ji(e.controller.signal));
    o.delete(e.checkpointId);
  }
  function y(e, t) {
    let n = {
      checkpointId: e,
      controller: new AbortController(),
      subscribers: new Set(),
      prefetch: t,
      started: !1,
    };
    return (o.set(e, n), n);
  }
  function b() {
    for (; !f && s.size < Qi; ) {
      let e = [...o.values()].filter((e) => !e.started),
        t =
          e.find((e) => !e.prefetch) ??
          ([...s].some((e) => e.prefetch) ? void 0 : e.find((e) => e.prefetch));
      if (t == null) return;
      ((t.started = !0), s.add(t), x(t));
    }
  }
  async function x(t) {
    let n = Qt(
      e,
      `version_snapshot`,
      { stream_kind: i, source: t.prefetch ? `prefetch` : `requested` },
      t.controller.signal,
    );
    try {
      let e = await Cn({
        pageId: r,
        checkpointId: t.checkpointId,
        streamKind: i,
        signal: t.controller.signal,
      });
      t.controller.signal.throwIfAborted();
      let o = Gi(e);
      if (o == null)
        throw Error(`The Page checkpoint contains an invalid document`);
      (a.set(t.checkpointId, o), n(`success`));
      for (let e of t.subscribers) e.resolve(o);
    } catch (e) {
      (n(t.controller.signal.aborted ? `canceled` : `failure`),
        !t.controller.signal.aborted &&
          e instanceof Se &&
          (e.status === 401 || e.status === 403) &&
          _());
      let r =
        e instanceof Error
          ? e
          : Error(`The Page version could not be loaded`, { cause: e });
      for (let e of t.subscribers) e.reject(r);
    } finally {
      (o.get(t.checkpointId) === t && o.delete(t.checkpointId),
        s.delete(t),
        b());
    }
  }
  return {
    signal: u.signal,
    retain() {
      return (
        (m += 1),
        h(),
        () => {
          (--m,
            queueMicrotask(() => {
              m === 0 && g();
            }));
        }
      );
    },
    subscribeInvalidation: (e) => (
      l.add(e),
      h(),
      () => {
        l.delete(e);
      }
    ),
    getInvalidated: () => p,
    peek(e) {
      return a.get(e);
    },
    read(e, t) {
      if ((h(), f || t.aborted)) return Promise.reject(Ji(t));
      let n = a.get(e);
      if (n != null) return Promise.resolve(n);
      let r = o.get(e);
      if (
        (r == null || (!r.started && r.prefetch)) &&
        [...o.values()].filter((e) => !e.started && !e.prefetch).length >= $i
      )
        return Promise.reject(
          new DOMException(`Page version request superseded`, `AbortError`),
        );
      let i = r ?? y(e, !1);
      return (
        (i.prefetch = !1),
        new Promise((e, n) => {
          let r = {
              resolve: (t) => {
                (a(), e(t));
              },
              reject: (e) => {
                (a(), n(e));
              },
            },
            a = () => {
              (t.removeEventListener(`abort`, o), i.subscribers.delete(r));
            },
            o = () => {
              (r.reject(Ji(t)),
                i.subscribers.size === 0 && !i.prefetch && v(i));
            };
          (i.subscribers.add(r),
            t.addEventListener(`abort`, o, { once: !0 }),
            b());
        })
      );
    },
    prefetch(e) {
      if ((h(), f)) return;
      let t = new Set(e.slice(0, ea));
      for (let e of o.values()) e.prefetch && !t.has(e.checkpointId) && v(e);
      for (let e of t) !a.has(e) && !o.has(e) && y(e, !0);
      b();
    },
    dispose: g,
  };
}
function Ji(e) {
  return e.reason instanceof Error
    ? e.reason
    : new DOMException(`Aborted`, `AbortError`);
}
function Yi(e) {
  let t = 128 + e.title.length * 2;
  for (let { id: n, unit: r } of e.blocks) {
    ((t += 256 + (n.length + r.markdown.length) * 2),
      (t += (r.codeWrap?.length ?? 0) * 8));
    for (let e of r.tableWidths ?? []) t += 32 + e.length * 8;
    ((t += (r.image?.file_id.length ?? 0) * 2),
      (t += (r.image?.blurhash?.length ?? 0) * 2),
      (t += (r.visualization?.file_id.length ?? 0) * 2));
  }
  return t;
}
var Xi, Zi, Qi, $i, ea;
function ta() {
  return (ta = e(() => {
    (Ut(),
      Zt(),
      Ne(),
      qe(),
      m(),
      xe(),
      Sn(),
      Ki(),
      (Xi = 12),
      (Zi = 8388608),
      (Qi = 2),
      ($i = 2),
      (ea = 2));
  }))();
}
function na({
  scope: e,
  accountId: t,
  userId: n,
  pageId: r,
  streamKind: i,
  markdown: a,
}) {
  let o = null,
    s,
    c = new Map(),
    l = qi({ scope: e, accountId: t, userId: n, pageId: r, streamKind: i });
  l.signal.addEventListener(
    `abort`,
    () => {
      ((o = null), (s = void 0), c.clear());
    },
    { once: !0 },
  );
  function u(e) {
    let t = c.get(e);
    return (t != null && (c.delete(e), c.set(e, t)), t);
  }
  return {
    loader: l,
    peekSnapshot(e) {
      if (e !== void 0) return e == null ? s : l.peek(e);
    },
    peekComparison: u,
    readCurrent(e) {
      return (
        (o ??= Promise.resolve()
          .then(async () => {
            if ((l.signal.throwIfAborted(), e == null))
              throw Error(`The current Page is not available`);
            let t = await e();
            l.signal.throwIfAborted();
            let n = Gi(t);
            if (n == null) throw Error(`The current Page snapshot is invalid`);
            return ((s = n), n);
          })
          .catch((e) => {
            throw ((o = null), e);
          })),
        o
      );
    },
    async prepare(e, t, n, r) {
      let i = AbortSignal.any([r, l.signal]);
      i.throwIfAborted();
      let o = u(n);
      if (o != null) return o;
      let s = await _r({ snapshot: t, baseline: e, markdown: a, signal: i });
      i.throwIfAborted();
      let d = e === t ? 0 : rr(e, a).document.nodeSize;
      if (s.document.nodeSize + d <= 25e4)
        for (c.set(n, s); c.size > 4; ) {
          let e = c.keys().next().value;
          e != null && c.delete(e);
        }
      return s;
    },
  };
}
function ra() {
  return (ra = e(() => {
    (or(), jr(), ta(), Ki());
  }))();
}
function ia(e) {
  let t = (0, aa.c)(22),
    { version: n, timeLabel: r, pickerOpen: i } = e,
    a = i !== void 0 && i,
    o = ee(),
    s = Lt(),
    c;
  t[0] !== o || t[1] !== n.created_at
    ? ((c = o.formatDate(n.created_at, {
        dateStyle: `full`,
        timeStyle: `medium`,
      })),
      (t[0] = o),
      (t[1] = n.created_at),
      (t[2] = c))
    : (c = t[2]);
  let l = c,
    u = n.created_at,
    d;
  t[3] !== o || t[4] !== s || t[5] !== n.created_at
    ? ((d = o.formatDate(n.created_at, {
        month: `short`,
        day: `numeric`,
        year:
          o.formatDate(n.created_at, { year: `numeric` }) ===
          o.formatDate(s, { year: `numeric` })
            ? void 0
            : `numeric`,
      })),
      (t[3] = o),
      (t[4] = s),
      (t[5] = n.created_at),
      (t[6] = d))
    : (d = t[6]);
  let f;
  t[7] !== o || t[8] !== r || t[9] !== n.created_at
    ? ((f = r ?? o.formatDate(n.created_at, { timeStyle: `medium` })),
      (t[7] = o),
      (t[8] = r),
      (t[9] = n.created_at),
      (t[10] = f))
    : (f = t[10]);
  let p;
  t[11] !== d || t[12] !== f
    ? ((p = (0, oa.jsx)(x, {
        id: `codex.page.versions.timestamp.compact`,
        defaultMessage: `{date} · {time}`,
        description: `Compact date and time identifying one saved Page version; time may include seconds to distinguish versions saved within the same minute`,
        values: { date: d, time: f },
      })),
      (t[11] = d),
      (t[12] = f),
      (t[13] = p))
    : (p = t[13]);
  let m;
  t[14] !== l || t[15] !== p || t[16] !== n.created_at
    ? ((m = (0, oa.jsx)(`time`, {
        className: `block min-w-0 truncate text-start text-sm tabular-nums`,
        "aria-label": l,
        dateTime: u,
        children: p,
      })),
      (t[14] = l),
      (t[15] = p),
      (t[16] = n.created_at),
      (t[17] = m))
    : (m = t[17]);
  let h;
  return (
    t[18] !== l || t[19] !== a || t[20] !== m
      ? ((h = (0, oa.jsx)(re, {
          tooltipContent: l,
          triggerPopupOpen: a,
          children: m,
        })),
        (t[18] = l),
        (t[19] = a),
        (t[20] = m),
        (t[21] = h))
      : (h = t[21]),
    h
  );
}
var aa, oa;
function sa() {
  return (sa = e(() => {
    ((aa = K()), C(), D(), $e(), (oa = W()));
  }))();
}
function ca(e) {
  let t = (0, da.c)(96),
    {
      versions: n,
      selectedId: r,
      endpoint: i,
      allowCurrent: a,
      onSelect: o,
      onLoadMore: s,
      isLoadingMore: c,
      isLoadMoreError: l,
    } = e,
    u = c !== void 0 && c,
    d = l !== void 0 && l,
    f = ee(),
    p = Lt(),
    [m, h] = (0, pa.useState)(!1),
    [g, _] = (0, pa.useState)(``),
    v = (0, pa.useId)(),
    y = r == null && r !== void 0,
    b,
    S,
    C,
    w,
    T,
    D,
    O,
    k,
    A,
    j,
    M,
    N,
    P,
    F,
    te,
    ne;
  if (
    t[0] !== a ||
    t[1] !== i ||
    t[2] !== f ||
    t[3] !== y ||
    t[4] !== p ||
    t[5] !== o ||
    t[6] !== m ||
    t[7] !== g ||
    t[8] !== r ||
    t[9] !== v ||
    t[10] !== n
  ) {
    let e;
    t[27] === r
      ? (e = t[28])
      : ((e = (e) => e.checkpoint_id === r), (t[27] = r), (t[28] = e));
    let s = n.find(e),
      c;
    t[29] !== f || t[30] !== p
      ? ((c = f.formatDate(p, { year: `numeric` })),
        (t[29] = f),
        (t[30] = p),
        (t[31] = c))
      : (c = t[31]);
    let l = c,
      u,
      d;
    t[32] !== f || t[33] !== m || t[34] !== n || t[35] !== l
      ? ((d = ji(n, f)),
        (u = m
          ? n.map((e) => {
              let t = f.formatDate(e.created_at, {
                  month: `long`,
                  day: `numeric`,
                  year:
                    f.formatDate(e.created_at, { year: `numeric` }) === l
                      ? void 0
                      : `numeric`,
                }),
                n = f.formatDate(e.created_at, {
                  dateStyle: `full`,
                  timeStyle: `medium`,
                }),
                r = d.get(e.checkpoint_id);
              return {
                version: e,
                date: t,
                fullDate: n,
                timeLabel: r,
                searchable: [
                  n,
                  f.formatDate(e.created_at, { dateStyle: `medium` }),
                  `${t} ${r}`,
                  `${f.formatDate(e.created_at, { month: `short`, day: `numeric` })} ${r}`,
                ]
                  .join(` `)
                  .replace(/\s+/g, ` `)
                  .toLocaleLowerCase(f.locale),
              };
            })
          : []),
        (t[32] = f),
        (t[33] = m),
        (t[34] = n),
        (t[35] = l),
        (t[36] = u),
        (t[37] = d))
      : ((u = t[36]), (d = t[37]));
    let ee = u,
      re;
    t[38] !== ee || t[39] !== d
      ? ((re = { timeLabels: d, options: ee }),
        (t[38] = ee),
        (t[39] = d),
        (t[40] = re))
      : (re = t[40]);
    let { timeLabels: ie, options: I } = re;
    ((T = g.trim().replace(/\s+/g, ` `).toLocaleLowerCase(f.locale)),
      (w = (0, fa.default)(
        I.filter((e) => e.searchable.includes(T)),
        ua,
      )));
    let L;
    t[41] !== i || t[42] !== f
      ? ((L =
          i === `from`
            ? f.formatMessage({
                id: `codex.page.versions.toolbar.chooseStartVersion`,
                defaultMessage: `Choose start version`,
                description: `Open the menu to choose the earlier Page version at the start of a comparison`,
              })
            : f.formatMessage({
                id: `codex.page.versions.toolbar.chooseEndVersion`,
                defaultMessage: `Choose end version`,
                description: `Open the menu to choose the later Page version at the end of a comparison`,
              })),
        (t[41] = i),
        (t[42] = f),
        (t[43] = L))
      : (L = t[43]);
    let R = L;
    ((C = Jt),
      (F = m),
      t[44] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((te = (e) => {
            (_(``), h(e));
          }),
          (t[44] = te))
        : (te = t[44]),
      (ne = `end`),
      (D = `panel`),
      (O = `list`),
      (k = la));
    let z;
    t[45] === r
      ? (z = t[46])
      : ((z =
          r === void 0
            ? (0, Z.jsx)(x, {
                id: `codex.page.versions.toolbar.chooseVersion`,
                defaultMessage: `Choose version`,
                description: `Placeholder for a Page comparison endpoint before a version is selected`,
              })
            : null),
        (t[45] = r),
        (t[46] = z));
    let B =
        s == null
          ? null
          : (0, Z.jsx)(ia, {
              version: s,
              timeLabel: ie.get(s.checkpoint_id),
              pickerOpen: m,
            }),
      ae;
    t[47] === y
      ? (ae = t[48])
      : ((ae = y
          ? (0, Z.jsx)(x, {
              id: `codex.page.versions.current`,
              defaultMessage: `Current version`,
              description: `The current live Page document captured when its version preview was opened`,
            })
          : null),
        (t[47] = y),
        (t[48] = ae));
    let V;
    t[49] !== r || t[50] !== s
      ? ((V =
          r != null && s == null
            ? (0, Z.jsx)(x, {
                id: `codex.page.versions.toolbar.chosenVersion`,
                defaultMessage: `Chosen version`,
                description: `Comparison endpoint selector when the chosen version is outside the loaded version history`,
              })
            : null),
        (t[49] = r),
        (t[50] = s),
        (t[51] = V))
      : (V = t[51]);
    let oe;
    t[52] !== z || t[53] !== B || t[54] !== ae || t[55] !== V || t[56] !== v
      ? ((oe = (0, Z.jsxs)(`span`, {
          id: v,
          className: `min-w-0 flex-1 truncate text-start`,
          children: [z, B, ae, V],
        })),
        (t[52] = z),
        (t[53] = B),
        (t[54] = ae),
        (t[55] = V),
        (t[56] = v),
        (t[57] = oe))
      : (oe = t[57]);
    let H;
    (t[58] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((H = (0, Z.jsx)(Fe, {})), (t[58] = H))
      : (H = t[58]),
      t[59] !== R || t[60] !== oe || t[61] !== v
        ? ((A = (0, Z.jsxs)(fe, {
            className: `max-w-full min-w-0`,
            variant: `dropdown`,
            "aria-label": R,
            "aria-describedby": v,
            children: [oe, H],
          })),
          (t[59] = R),
          (t[60] = oe),
          (t[61] = v),
          (t[62] = A))
        : (A = t[62]),
      (S = Yt.Root),
      (N = R));
    let ce;
    (t[63] === f
      ? (ce = t[64])
      : ((ce = f.formatMessage({
          id: `codex.page.versions.baseline.search`,
          defaultMessage: `Find a date or time…`,
          description: `Placeholder for filtering the loaded Page version history by its local date or time`,
        })),
        (t[63] = f),
        (t[64] = ce)),
      t[65] !== g || t[66] !== ce
        ? ((P = (0, Z.jsx)(Yt.Input, {
            placeholder: ce,
            value: g,
            onValueChange: _,
          })),
          (t[65] = g),
          (t[66] = ce),
          (t[67] = P))
        : (P = t[67]),
      (b = Yt.List),
      (j =
        a && T === ``
          ? (0, Z.jsxs)(Z.Fragment, {
              children: [
                (0, Z.jsx)(Yt.Item, {
                  value: `current`,
                  "aria-current": y ? !0 : void 0,
                  rightIcon: y ? (0, Z.jsx)(E, {}) : void 0,
                  onSelect: () => {
                    (o(null), h(!1));
                  },
                  children: (0, Z.jsx)(x, {
                    id: `codex.page.versions.current`,
                    defaultMessage: `Current version`,
                    description: `The current live Page document captured when its version preview was opened`,
                  }),
                }),
                (0, Z.jsx)(se.Separator, {}),
              ],
            })
          : null),
      (M = Object.entries(w).map((e) => {
        let [t, n] = e;
        return (0, Z.jsxs)(
          pa.Fragment,
          {
            children: [
              (0, Z.jsx)(se.SectionLabel, { children: t }),
              n.map((e) => {
                let { version: t, fullDate: n, timeLabel: i } = e;
                return (0, Z.jsx)(
                  Yt.Item,
                  {
                    value: t.checkpoint_id,
                    "aria-label": n,
                    "aria-current": t.checkpoint_id === r || void 0,
                    tooltipText: n,
                    rightIcon:
                      t.checkpoint_id === r ? (0, Z.jsx)(E, {}) : void 0,
                    onSelect: () => {
                      (o(t), h(!1));
                    },
                    children: (0, Z.jsx)(`span`, {
                      className: `tabular-nums`,
                      children: i,
                    }),
                  },
                  t.checkpoint_id,
                );
              }),
            ],
          },
          t,
        );
      })),
      (t[0] = a),
      (t[1] = i),
      (t[2] = f),
      (t[3] = y),
      (t[4] = p),
      (t[5] = o),
      (t[6] = m),
      (t[7] = g),
      (t[8] = r),
      (t[9] = v),
      (t[10] = n),
      (t[11] = b),
      (t[12] = S),
      (t[13] = C),
      (t[14] = w),
      (t[15] = T),
      (t[16] = D),
      (t[17] = O),
      (t[18] = k),
      (t[19] = A),
      (t[20] = j),
      (t[21] = M),
      (t[22] = N),
      (t[23] = P),
      (t[24] = F),
      (t[25] = te),
      (t[26] = ne));
  } else
    ((b = t[11]),
      (S = t[12]),
      (C = t[13]),
      (w = t[14]),
      (T = t[15]),
      (D = t[16]),
      (O = t[17]),
      (k = t[18]),
      (A = t[19]),
      (j = t[20]),
      (M = t[21]),
      (N = t[22]),
      (P = t[23]),
      (F = t[24]),
      (te = t[25]),
      (ne = t[26]));
  let re;
  t[68] !== w || t[69] !== T
    ? ((re =
        T !== `` && Object.keys(w).length === 0
          ? (0, Z.jsx)(se.Message, {
              compact: !0,
              children: (0, Z.jsx)(x, {
                id: `codex.page.versions.baseline.empty`,
                defaultMessage: `No matching versions`,
                description: `Empty state when no loaded saved Page versions match the entered date or time`,
              }),
            })
          : null),
      (t[68] = w),
      (t[69] = T),
      (t[70] = re))
    : (re = t[70]);
  let ie;
  t[71] !== d || t[72] !== u || t[73] !== s
    ? ((ie =
        s == null
          ? null
          : (0, Z.jsxs)(Z.Fragment, {
              children: [
                (0, Z.jsx)(se.Separator, {}),
                d && !u
                  ? (0, Z.jsx)(se.Message, {
                      compact: !0,
                      children: (0, Z.jsx)(x, {
                        id: `codex.page.versions.baseline.loadMoreError`,
                        defaultMessage: `Couldn’t load older versions`,
                        description: `Error in the comparison picker when fetching another page of revision metadata failed; the action below retries the request`,
                      }),
                    })
                  : null,
                (0, Z.jsx)(Yt.Item, {
                  value: `load-older`,
                  disabled: u,
                  onSelect: s,
                  children: u
                    ? (0, Z.jsx)(x, {
                        id: `codex.page.versions.baseline.loadingMore`,
                        defaultMessage: `Loading older versions…`,
                        description: `Status while fetching another page of older saved Page revision metadata`,
                      })
                    : (0, Z.jsx)(x, {
                        id: `codex.page.versions.baseline.loadMore`,
                        defaultMessage: `Load older versions`,
                        description: `Fetch earlier saved Page revisions to browse or search in the comparison picker`,
                      }),
                }),
              ],
            })),
      (t[71] = d),
      (t[72] = u),
      (t[73] = s),
      (t[74] = ie))
    : (ie = t[74]);
  let I;
  t[75] !== b || t[76] !== re || t[77] !== ie || t[78] !== j || t[79] !== M
    ? ((I = (0, Z.jsxs)(b, { children: [j, M, re, ie] })),
      (t[75] = b),
      (t[76] = re),
      (t[77] = ie),
      (t[78] = j),
      (t[79] = M),
      (t[80] = I))
    : (I = t[80]);
  let L;
  t[81] !== S || t[82] !== I || t[83] !== N || t[84] !== P
    ? ((L = (0, Z.jsxs)(S, { label: N, children: [P, I] })),
      (t[81] = S),
      (t[82] = I),
      (t[83] = N),
      (t[84] = P),
      (t[85] = L))
    : (L = t[85]);
  let R;
  return (
    t[86] !== C ||
    t[87] !== D ||
    t[88] !== O ||
    t[89] !== k ||
    t[90] !== A ||
    t[91] !== L ||
    t[92] !== F ||
    t[93] !== te ||
    t[94] !== ne
      ? ((R = (0, Z.jsx)(C, {
          open: F,
          onOpenChange: te,
          align: ne,
          contentWidth: D,
          contentMaxHeight: O,
          onEscapeKeyDown: k,
          triggerButton: A,
          children: L,
        })),
        (t[86] = C),
        (t[87] = D),
        (t[88] = O),
        (t[89] = k),
        (t[90] = A),
        (t[91] = L),
        (t[92] = F),
        (t[93] = te),
        (t[94] = ne),
        (t[95] = R))
      : (R = t[95]),
    R
  );
}
function la(e) {
  return e.stopPropagation();
}
function ua(e) {
  return e.date;
}
var da, fa, pa, Z;
function ma() {
  return (ma = e(() => {
    ((da = K()),
      (fa = t(Vt(), 1)),
      (pa = H()),
      C(),
      Xt(),
      je(),
      He(),
      $e(),
      i(),
      sa(),
      (Z = W()));
  }))();
}
function ha(e) {
  let t = (0, ga.c)(46),
    {
      showChanges: n,
      onShowChangesChange: r,
      versions: i,
      selectedVersion: a,
      previousVersion: o,
      baselineSelection: s,
      onBaselineChange: c,
      onLoadMore: l,
      isLoadingMore: u,
      isLoadMoreError: f,
      activeChange: p,
      changeCount: m,
      onNavigateChange: h,
      onSelectVersion: _,
      comparisonStatus: v,
      selectionControls: y,
      restoreAction: b,
    } = e,
    S = ee(),
    C = (0, _a.useId)(),
    w = v === `ready` && m != null && m > 0,
    T;
  t[0] !== s.checkpointId || t[1] !== s.kind || t[2] !== o?.checkpoint_id
    ? ((T = o?.checkpoint_id),
      s.kind === `checkpoint`
        ? (T = s.checkpointId)
        : s.kind === `current` && (T = null),
      (t[0] = s.checkpointId),
      (t[1] = s.kind),
      (t[2] = o?.checkpoint_id),
      (t[3] = T))
    : (T = t[3]);
  let E;
  if (t[4] !== T || t[5] !== i) {
    let e;
    (t[7] === T
      ? (e = t[8])
      : ((e = (e) => e.checkpoint_id === T), (t[7] = T), (t[8] = e)),
      (E = i.find(e)),
      (t[4] = T),
      (t[5] = i),
      (t[6] = E));
  } else E = t[6];
  let D = E,
    O;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, Q.jsx)(x, {
        id: `codex.page.versions.toolbar.showChanges`,
        defaultMessage: `Show changes`,
        description: `Toggle comparison highlights on the selected historical Page version`,
      })),
      (t[9] = O))
    : (O = t[9]);
  let k;
  t[10] === C
    ? (k = t[11])
    : ((k = (0, Q.jsx)(`label`, {
        className: `text-sm`,
        htmlFor: C,
        children: O,
      })),
      (t[10] = C),
      (t[11] = k));
  let A;
  t[12] !== r || t[13] !== n || t[14] !== C
    ? ((A = (0, Q.jsx)(Ee, { id: C, checked: n, onChange: r })),
      (t[12] = r),
      (t[13] = n),
      (t[14] = C),
      (t[15] = A))
    : (A = t[15]);
  let j;
  t[16] !== k || t[17] !== A
    ? ((j = (0, Q.jsxs)(`div`, {
        className: `flex min-h-8 items-center justify-between gap-2`,
        children: [k, A],
      })),
      (t[16] = k),
      (t[17] = A),
      (t[18] = j))
    : (j = t[18]);
  let M;
  t[19] !== b || t[20] !== a || t[21] !== n
    ? ((M =
        !n && a != null
          ? (0, Q.jsxs)(`div`, {
              className: `grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-2`,
              children: [(0, Q.jsx)(ia, { version: a, timeLabel: void 0 }), b],
            })
          : null),
      (t[19] = b),
      (t[20] = a),
      (t[21] = n),
      (t[22] = M))
    : (M = t[22]);
  let N;
  t[23] !== p ||
  t[24] !== T ||
  t[25] !== D ||
  t[26] !== w ||
  t[27] !== m ||
  t[28] !== v ||
  t[29] !== S ||
  t[30] !== f ||
  t[31] !== u ||
  t[32] !== c ||
  t[33] !== l ||
  t[34] !== h ||
  t[35] !== _ ||
  t[36] !== b ||
  t[37] !== a ||
  t[38] !== y ||
  t[39] !== n ||
  t[40] !== i
    ? ((N = n
        ? (0, Q.jsxs)(`div`, {
            className: `flex min-w-0 flex-col gap-2`,
            children: [
              (0, Q.jsxs)(`div`, {
                className: `grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2`,
                children: [
                  (0, Q.jsx)(`span`, {
                    className: `text-xs text-secondary`,
                    children: (0, Q.jsx)(x, {
                      id: `codex.page.versions.fromLabel`,
                      defaultMessage: `From`,
                      description: `Label for the earlier endpoint of a Page version comparison`,
                    }),
                  }),
                  (0, Q.jsx)(`div`, {
                    className: `flex min-h-7 min-w-0 items-center`,
                    children: (0, Q.jsx)(ca, {
                      endpoint: `from`,
                      versions: i.filter(
                        (e) =>
                          a == null || e.through_sequence <= a.through_sequence,
                      ),
                      selectedId: T,
                      allowCurrent: a == null,
                      onSelect: (e) =>
                        c(
                          e == null
                            ? { kind: `current` }
                            : {
                                kind: `checkpoint`,
                                checkpointId: e.checkpoint_id,
                              },
                        ),
                      onLoadMore: l,
                      isLoadingMore: u,
                      isLoadMoreError: f,
                    }),
                  }),
                  (0, Q.jsx)(`div`, {
                    className: `flex items-center`,
                    children: b,
                  }),
                  (0, Q.jsx)(`span`, {
                    className: `text-xs text-secondary`,
                    children: (0, Q.jsx)(x, {
                      id: `codex.page.versions.toLabel`,
                      defaultMessage: `To`,
                      description: `Label for the later endpoint of a Page version comparison, which is displayed in the document`,
                    }),
                  }),
                  (0, Q.jsx)(`div`, {
                    className: `col-span-2 flex min-h-7 min-w-0 items-center`,
                    children: (0, Q.jsx)(ca, {
                      endpoint: `to`,
                      versions: i.filter(
                        (e) =>
                          T === void 0 ||
                          (D != null &&
                            e.through_sequence >= D.through_sequence),
                      ),
                      selectedId: a?.checkpoint_id ?? null,
                      allowCurrent: !0,
                      onSelect: _,
                    }),
                  }),
                ],
              }),
              (0, Q.jsxs)(`div`, {
                className: `grid`,
                children: [
                  (0, Q.jsxs)(`div`, {
                    className: d(
                      `col-start-1 row-start-1 flex min-h-8 min-w-0 items-center justify-between gap-2`,
                      y != null && `invisible`,
                    ),
                    inert: y != null,
                    "aria-hidden": y != null,
                    children: [
                      (0, Q.jsxs)(`span`, {
                        className: `flex min-w-0 items-center gap-2 text-xs text-secondary tabular-nums`,
                        role: `status`,
                        "aria-atomic": !0,
                        children: [
                          v === `loading` || v === `pending`
                            ? (0, Q.jsx)(x, {
                                id: `codex.page.versions.toolbar.comparing`,
                                defaultMessage: `Comparing…`,
                                description: `Status while fetching Page versions and computing the differences between them`,
                              })
                            : null,
                          v === `error`
                            ? (0, Q.jsx)(x, {
                                id: `codex.page.versions.toolbar.comparisonError`,
                                defaultMessage: `Comparison unavailable`,
                                description: `Status when a Page comparison failed; detailed error and retry controls appear in the document area`,
                              })
                            : null,
                          v === `ready` && m == null
                            ? (0, Q.jsx)(x, {
                                id: `codex.page.versions.toolbar.chooseComparison`,
                                defaultMessage: `Choose a comparison version`,
                                description: `Status when no valid baseline is available for the selected Page version`,
                              })
                            : null,
                          v === `unavailable`
                            ? (0, Q.jsx)(x, {
                                id: `codex.page.versions.toolbar.noEarlierComparison`,
                                defaultMessage: `No earlier version to compare`,
                                description: `Status when automatic Page comparison has no earlier saved version; this does not mean the document has no changes`,
                              })
                            : null,
                          v === `ready` && m === 0
                            ? (0, Q.jsx)(x, {
                                id: `codex.page.versions.toolbar.noChanges`,
                                defaultMessage: `No changes`,
                                description: `Status when two compared Page versions have identical document content`,
                              })
                            : null,
                          v === `same`
                            ? (0, Q.jsx)(x, {
                                id: `codex.page.versions.toolbar.sameVersion`,
                                defaultMessage: `Same version selected`,
                                description: `Status when the viewed Page version and the comparison version are identical`,
                              })
                            : null,
                          w && p == null
                            ? (0, Q.jsx)(x, {
                                id: `codex.page.versions.toolbar.changeCount`,
                                defaultMessage: `{count, plural, one {# change} other {# changes}}`,
                                description: `Number of changed sections between two Page versions before navigating to a particular change`,
                                values: { count: m },
                              })
                            : null,
                          w && p != null
                            ? (0, Q.jsx)(x, {
                                id: `codex.page.versions.toolbar.changePosition`,
                                defaultMessage: `{position} of {count}`,
                                description: `Position of the active changed section within the Page comparison`,
                                values: { position: p + 1, count: m },
                              })
                            : null,
                        ],
                      }),
                      (0, Q.jsxs)(Ae, {
                        label: S.formatMessage({
                          id: `codex.page.versions.toolbar.navigateChanges`,
                          defaultMessage: `Navigate changes`,
                          description: `Accessible label for the previous and next change controls in Page version history`,
                        }),
                        children: [
                          (0, Q.jsx)(ye, {
                            uniform: !0,
                            disabled: !w || p == null || p === 0,
                            "aria-label": S.formatMessage({
                              id: `codex.page.versions.toolbar.previousChange`,
                              defaultMessage: `Previous change`,
                              description: `Navigate to the preceding changed section in the formatted Page comparison`,
                            }),
                            onClick: () => {
                              p != null && h(p - 1);
                            },
                            children: (0, Q.jsx)(g, { asset: Ce }),
                          }),
                          (0, Q.jsx)(ye, {
                            uniform: !0,
                            disabled:
                              !w || (p != null && m != null && p >= m - 1),
                            "aria-label": S.formatMessage({
                              id: `codex.page.versions.toolbar.nextChange`,
                              defaultMessage: `Next change`,
                              description: `Navigate to the next changed section in the formatted Page comparison`,
                            }),
                            onClick: () => h((p ?? -1) + 1),
                            children: (0, Q.jsx)(_e, {}),
                          }),
                        ],
                      }),
                    ],
                  }),
                  y == null
                    ? null
                    : (0, Q.jsx)(`div`, {
                        className: `col-start-1 row-start-1 grid items-center`,
                        children: y,
                      }),
                ],
              }),
            ],
          })
        : null),
      (t[23] = p),
      (t[24] = T),
      (t[25] = D),
      (t[26] = w),
      (t[27] = m),
      (t[28] = v),
      (t[29] = S),
      (t[30] = f),
      (t[31] = u),
      (t[32] = c),
      (t[33] = l),
      (t[34] = h),
      (t[35] = _),
      (t[36] = b),
      (t[37] = a),
      (t[38] = y),
      (t[39] = n),
      (t[40] = i),
      (t[41] = N))
    : (N = t[41]);
  let P;
  return (
    t[42] !== j || t[43] !== M || t[44] !== N
      ? ((P = (0, Q.jsxs)(`div`, {
          className: `flex flex-col gap-3 select-none`,
          children: [j, M, N],
        })),
        (t[42] = j),
        (t[43] = M),
        (t[44] = N),
        (t[45] = P))
      : (P = t[45]),
    P
  );
}
var ga, _a, Q;
function va() {
  return (va = e(() => {
    ((ga = K()),
      r(),
      N(),
      (_a = H()),
      C(),
      A(),
      He(),
      G(),
      i(),
      sa(),
      ma(),
      (Q = W()));
  }))();
}
function ya(e) {
  let t = (0, ja.c)(4),
    n = Ue(at),
    r = Ue(we),
    i;
  return (
    t[0] !== n || t[1] !== e || t[2] !== r
      ? ((i =
          n == null
            ? (0, $.jsx)(ka, { onClose: e.onClose })
            : (0, $.jsx)(
                ba,
                { ...e, accountId: n, userId: r },
                JSON.stringify([n, r, e.pageId, e.streamKind]),
              )),
        (t[0] = n),
        (t[1] = e),
        (t[2] = r),
        (t[3] = i))
      : (i = t[3]),
    i
  );
}
function ba(e) {
  let t = (0, ja.c)(15),
    n = Te(c),
    r = ee(),
    i;
  t[0] !== r.formatMessage ||
  t[1] !== e.accountId ||
  t[2] !== e.pageId ||
  t[3] !== e.streamKind ||
  t[4] !== e.userId ||
  t[5] !== n
    ? ((i = () =>
        na({
          scope: n,
          accountId: e.accountId,
          userId: e.userId,
          pageId: e.pageId,
          streamKind: e.streamKind,
          markdown: bt(r.formatMessage),
        })),
      (t[0] = r.formatMessage),
      (t[1] = e.accountId),
      (t[2] = e.pageId),
      (t[3] = e.streamKind),
      (t[4] = e.userId),
      (t[5] = n),
      (t[6] = i))
    : (i = t[6]);
  let [a] = (0, Ma.useState)(i),
    o;
  t[7] === a.loader
    ? (o = t[8])
    : ((o = () => a.loader.retain()), (t[7] = a.loader), (t[8] = o));
  let s;
  (t[9] === a ? (s = t[10]) : ((s = [a]), (t[9] = a), (t[10] = s)),
    (0, Ma.useEffect)(o, s));
  let l = (0, Ma.useSyncExternalStore)(
      a.loader.subscribeInvalidation,
      a.loader.getInvalidated,
      a.loader.getInvalidated,
    ),
    u;
  return (
    t[11] !== l || t[12] !== e || t[13] !== a
      ? ((u = l
          ? (0, $.jsx)(ka, { onClose: e.onClose })
          : (0, $.jsx)(xa, { ...e, session: a })),
        (t[11] = l),
        (t[12] = e),
        (t[13] = a),
        (t[14] = u))
      : (u = t[14]),
    u
  );
}
function xa(e) {
  let t = (0, ja.c)(143),
    {
      accountId: n,
      userId: r,
      pageId: i,
      streamKind: a,
      getCurrentUpdate: o,
      isPanelOpen: s,
      renderPanel: l,
      onClose: u,
      onRestore: f,
      session: m,
    } = e,
    h = Te(c),
    g = ee(),
    _ = (0, Ma.useId)(),
    { loader: v, readCurrent: y, prepare: b } = m,
    [S, C] = (0, Ma.useState)(null),
    [w, T] = (0, Ma.useState)(null),
    E;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = { kind: `previous` }), (t[0] = E))
    : (E = t[0]);
  let [D, O] = (0, Ma.useState)(E),
    [k, A] = (0, Ma.useState)(!1),
    j = k ? w : S,
    M = j?.checkpoint_id ?? null,
    [N, P] = (0, Ma.useState)(null),
    F;
  t[1] !== n || t[2] !== i || t[3] !== a || t[4] !== r
    ? ((F = [`space`, `page-version-history`, n, i, a, r]),
      (t[1] = n),
      (t[2] = i),
      (t[3] = a),
      (t[4] = r),
      (t[5] = F))
    : (F = t[5]);
  let te;
  t[6] !== n || t[7] !== v || t[8] !== i || t[9] !== h || t[10] !== a
    ? ((te = async (e) => {
        let { pageParam: t, signal: r } = e,
          o = Qt(
            h,
            `version_history`,
            { stream_kind: a, page: t ? `older` : `initial` },
            AbortSignal.any([r, v.signal]),
          );
        try {
          let e = await oe.safeGet(`/pages/{page_id}/versions`, {
            parameters: {
              path: { page_id: i },
              query: { cursor: t || void 0, limit: 20, stream_kind: a },
            },
            signal: AbortSignal.any([r, v.signal]),
          });
          return (o(`success`), e);
        } catch (e) {
          let t = e;
          throw (
            o(r.aborted || v.signal.aborted ? `canceled` : `failure`),
            !r.aborted &&
              !v.signal.aborted &&
              t instanceof Se &&
              (t.status === 401 || t.status === 403) &&
              ie(h, n, i, `page_read_forbidden`, {
                definitive: !0,
                streamKind: a,
              }),
            t
          );
        }
      }),
      (t[6] = n),
      (t[7] = v),
      (t[8] = i),
      (t[9] = h),
      (t[10] = a),
      (t[11] = te))
    : (te = t[11]);
  let re;
  t[12] !== F || t[13] !== te
    ? ((re = {
        queryKey: F,
        initialPageParam: ``,
        getNextPageParam: Oa,
        queryFn: te,
        staleTime: ne.THIRTY_SECONDS,
        refetchOnMount: `always`,
        refetchOnWindowFocus: !1,
        retry: !1,
      }),
      (t[12] = F),
      (t[13] = te),
      (t[14] = re))
    : (re = t[14]);
  let {
      data: I,
      fetchNextPage: L,
      hasNextPage: R,
      isFetchingNextPage: z,
      isFetchNextPageError: B,
      isPending: ae,
      isError: V,
      refetch: se,
    } = p(re),
    H = I?.pages.flatMap(Da).sort(Ea),
    ce = H?.findIndex((e) => e.checkpoint_id === M) ?? -1,
    le = H?.[0];
  M != null && (le = ce < 0 ? void 0 : H?.[ce + 1]);
  let U = le?.checkpoint_id;
  D.kind === `current`
    ? (U = null)
    : D.kind === `checkpoint` && (U = D.checkpointId);
  let de = M != null && ce >= 0 && le == null && R,
    W;
  t[15] === I?.pages
    ? (W = t[16])
    : ((W = new Map(I?.pages.flatMap(wa))), (t[15] = I?.pages), (t[16] = W));
  let fe = W,
    pe = [`space`, `page-version-review`, n, r, i, a, _],
    me;
  t[17] !== M || t[18] !== m
    ? ((me = () => m.peekSnapshot(M)), (t[17] = M), (t[18] = m), (t[19] = me))
    : (me = t[19]);
  let {
      data: G,
      isError: he,
      refetch: ge,
    } = ue({
      enabled: M != null || o != null,
      initialData: me,
      queryKey: [...pe, `snapshot`, { checkpointId: M }],
      queryFn: async (e) => {
        let { signal: t } = e,
          n = M == null ? await y(o) : await v.read(M, t);
        return (
          t.throwIfAborted(),
          v.signal.throwIfAborted(),
          v.prefetch(
            [le?.checkpoint_id, H?.[ce - 1]?.checkpoint_id].filter(Ca),
          ),
          n
        );
      },
      staleTime: 1 / 0,
      gcTime: 0,
      retry: !1,
    }),
    {
      data: _e,
      isError: ve,
      refetch: ye,
    } = ue({
      enabled: k && U !== void 0 && (D.kind !== `current` || o != null),
      initialData: () => m.peekSnapshot(U),
      queryKey: [...pe, `snapshot`, { checkpointId: U }],
      queryFn: async (e) => {
        let { signal: t } = e;
        if (U === void 0) throw Error(`No comparison version selected`);
        let n = U == null ? await y(o) : await v.read(U, t);
        return (t.throwIfAborted(), v.signal.throwIfAborted(), n);
      },
      staleTime: 1 / 0,
      gcTime: 0,
      retry: !1,
    }),
    be = JSON.stringify({ selectedId: M, baseline: U }),
    xe;
  t[20] === G
    ? (xe = t[21])
    : ((xe = (e) => (e?.snapshot === G ? e : void 0)),
      (t[20] = G),
      (t[21] = xe));
  let {
      data: Ce,
      isPlaceholderData: we,
      isError: Ee,
      refetch: De,
    } = ue({
      enabled: k && U !== void 0 && G != null && _e != null,
      initialData: () => m.peekComparison(be),
      queryKey: [...pe, `comparison`, { selectedId: M, baseline: U }],
      queryFn: (e) => {
        let { signal: t } = e;
        if (G == null || _e == null)
          throw Error(`The comparison snapshots are unavailable`);
        return b(_e, G, be, t);
      },
      staleTime: 1 / 0,
      gcTime: 0,
      retry: !1,
      placeholderData: xe,
    }),
    Oe;
  t[22] !== b || t[23] !== M || t[24] !== G
    ? ((Oe = (e) => {
        let { signal: t } = e;
        if (G == null) throw Error(`No Page snapshot loaded`);
        return b(G, G, JSON.stringify([M]), t);
      }),
      (t[22] = b),
      (t[23] = M),
      (t[24] = G),
      (t[25] = Oe))
    : (Oe = t[25]);
  let {
      data: ke,
      isError: Ae,
      refetch: je,
    } = ue({
      enabled:
        G != null &&
        Ce == null &&
        (!k ||
          ve ||
          Ee ||
          (U === void 0 && !de && !ae) ||
          (D.kind === `previous` && de && V)),
      initialData: () =>
        m.peekComparison(be) ?? m.peekComparison(JSON.stringify([M])),
      queryKey: [...pe, `document`, M],
      queryFn: Oe,
      staleTime: 1 / 0,
      gcTime: 0,
      retry: !1,
    }),
    Me = we ? void 0 : Ce,
    Ne = N?.pair === be ? N.index : null,
    Pe = Me == null ? `pending` : `ready`;
  (Me == null && (G == null || _e == null) && (Pe = `loading`),
    he || Ae || ve || Ee || (D.kind === `previous` && de && V)
      ? (Pe = `error`)
      : U === void 0 && !de && !ae
        ? (Pe = `unavailable`)
        : Me != null && M === U && (Pe = `same`));
  let Fe = k && (Pe === `loading` || Pe === `pending`),
    Ie = Me ?? (Fe ? Ce : void 0),
    [K, Le] = (0, Ma.useState)(),
    Re = K?.snapshot === G ? K : void 0,
    ze = Re ?? ke ?? Me;
  (k && Ie != null ? (ze = Ie) : Fe && (ze = Re), K !== ze && Le(ze));
  let Be = !he && !Ae && (ze == null || Fe),
    Ve;
  t[26] === u
    ? (Ve = t[27])
    : ((Ve = (e) => {
        e.key === `Escape` && !e.defaultPrevented && (e.stopPropagation(), u());
      }),
      (t[26] = u),
      (t[27] = Ve));
  let He = Ve,
    Ue;
  t[28] !== w || t[29] !== k
    ? ((Ue = (e) => {
        (O(
          e == null
            ? { kind: `current` }
            : { kind: `checkpoint`, checkpointId: e.checkpoint_id },
        ),
          k ||
            (C(e),
            w != null &&
              (e == null || e.through_sequence > w.through_sequence) &&
              T(null)));
      }),
      (t[28] = w),
      (t[29] = k),
      (t[30] = Ue))
    : (Ue = t[30]);
  let We = Ue,
    Ge = function (e) {
      (D.kind === `previous` &&
        U !== void 0 &&
        O(
          U == null
            ? { kind: `current` }
            : { kind: `checkpoint`, checkpointId: U },
        ),
        T(e),
        U === void 0 && e != null && e === H?.at(-1) && R && L());
    },
    Ke = k ? H?.find((e) => e.checkpoint_id === U) : j,
    qe = k ? _e != null && !ve : G != null && !he,
    Je;
  t[31] === H ? (Je = t[32]) : ((Je = H ?? []), (t[31] = H), (t[32] = Je));
  let Ye = I?.pages[0]?.current_editor_summary,
    Xe;
  t[33] !== L || t[34] !== R
    ? ((Xe = R
        ? () => {
            L();
          }
        : void 0),
      (t[33] = L),
      (t[34] = R),
      (t[35] = Xe))
    : (Xe = t[35]);
  let Ze;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ze = (e) =>
        O(
          e == null
            ? { kind: `current` }
            : { kind: `checkpoint`, checkpointId: e },
        )),
      (t[36] = Ze))
    : (Ze = t[36]);
  let Qe;
  t[37] !== Ne ||
  t[38] !== D ||
  t[39] !== Me?.changes.length ||
  t[40] !== Pe ||
  t[41] !== Be ||
  t[42] !== L ||
  t[43] !== R ||
  t[44] !== B ||
  t[45] !== z ||
  t[46] !== v ||
  t[47] !== de ||
  t[48] !== u ||
  t[49] !== f ||
  t[50] !== i ||
  t[51] !== be ||
  t[52] !== S ||
  t[53] !== le ||
  t[54] !== qe ||
  t[55] !== Ke ||
  t[56] !== Ge ||
  t[57] !== j ||
  t[58] !== k ||
  t[59] !== a ||
  t[60] !== H
    ? ((Qe = (e) =>
        (0, $.jsx)(ha, {
          restoreAction:
            Ke != null && f != null
              ? (0, $.jsx)(
                  Bi,
                  {
                    pageId: i,
                    streamKind: a,
                    version: Ke,
                    ready: qe && !Be,
                    signal: v.signal,
                    onRestore: f,
                    onRestored: u,
                  },
                  Ke.checkpoint_id,
                )
              : null,
          selectionControls: e,
          versions: H ?? [],
          selectedVersion: j,
          previousVersion: le,
          showChanges: k,
          onShowChangesChange: (e) => {
            (e
              ? S != null &&
                O({ kind: `checkpoint`, checkpointId: S.checkpoint_id })
              : C(Ke ?? null),
              A(e),
              e && D.kind === `previous` && de && L());
          },
          baselineSelection: D,
          onLoadMore: R
            ? () => {
                L();
              }
            : void 0,
          isLoadingMore: z,
          isLoadMoreError: B,
          onBaselineChange: (e) => {
            (O(e), e.kind === `previous` && de && L());
          },
          activeChange: Ne,
          changeCount: Me?.changes.length ?? null,
          onNavigateChange: (e) => P({ pair: be, index: e }),
          onSelectVersion: Ge,
          comparisonStatus: Pe,
        })),
      (t[37] = Ne),
      (t[38] = D),
      (t[39] = Me?.changes.length),
      (t[40] = Pe),
      (t[41] = Be),
      (t[42] = L),
      (t[43] = R),
      (t[44] = B),
      (t[45] = z),
      (t[46] = v),
      (t[47] = de),
      (t[48] = u),
      (t[49] = f),
      (t[50] = i),
      (t[51] = be),
      (t[52] = S),
      (t[53] = le),
      (t[54] = qe),
      (t[55] = Ke),
      (t[56] = Ge),
      (t[57] = j),
      (t[58] = k),
      (t[59] = a),
      (t[60] = H),
      (t[61] = Qe))
    : (Qe = t[61]);
  let $e;
  t[62] === ae
    ? ($e = t[63])
    : (($e = ae ? (0, $.jsx)(xi, {}) : null), (t[62] = ae), (t[63] = $e));
  let et;
  t[64] !== V || t[65] !== B || t[66] !== se
    ? ((et =
        V && !B
          ? (0, $.jsx)(Aa, {
              kind: `history`,
              onRetry: () => {
                se();
              },
            })
          : null),
      (t[64] = V),
      (t[65] = B),
      (t[66] = se),
      (t[67] = et))
    : (et = t[67]);
  let tt;
  t[68] === H?.length
    ? (tt = t[69])
    : ((tt =
        H?.length === 0
          ? (0, $.jsx)(`p`, {
              className: `text-sm text-secondary`,
              children: (0, $.jsx)(x, {
                id: `codex.page.versions.noSavedVersions`,
                defaultMessage: `No saved versions yet`,
                description: `Empty state when a Page has no stored historical checkpoints`,
              }),
            })
          : null),
      (t[68] = H?.length),
      (t[69] = tt));
  let nt;
  t[70] !== U ||
  t[71] !== B ||
  t[72] !== z ||
  t[73] !== fe ||
  t[74] !== u ||
  t[75] !== Ge ||
  t[76] !== We ||
  t[77] !== M ||
  t[78] !== k ||
  t[79] !== Je ||
  t[80] !== Ye ||
  t[81] !== Xe ||
  t[82] !== Qe ||
  t[83] !== $e ||
  t[84] !== et ||
  t[85] !== tt
    ? ((nt = (0, $.jsxs)(Mi, {
        showHeader: !1,
        selectedId: M,
        baselineId: U,
        showChanges: k,
        versions: Je,
        names: fe,
        currentSummary: Ye,
        onLoadMore: Xe,
        isLoadingMore: z,
        isLoadMoreError: B,
        onBaselineChange: Ze,
        onSelect: We,
        onSelectEnd: Ge,
        onClose: u,
        renderControls: Qe,
        children: [$e, et, tt],
      })),
      (t[70] = U),
      (t[71] = B),
      (t[72] = z),
      (t[73] = fe),
      (t[74] = u),
      (t[75] = Ge),
      (t[76] = We),
      (t[77] = M),
      (t[78] = k),
      (t[79] = Je),
      (t[80] = Ye),
      (t[81] = Xe),
      (t[82] = Qe),
      (t[83] = $e),
      (t[84] = et),
      (t[85] = tt),
      (t[86] = nt))
    : (nt = t[86]);
  let rt = nt,
    it = k && ((ve && U !== M) || Ee || (D.kind === `previous` && de && V)),
    at = he || Ae,
    ot;
  t[87] === g
    ? (ot = t[88])
    : ((ot = g.formatMessage({
        id: `codex.page.versions.workspaceLabel`,
        defaultMessage: `Page version history`,
        description: `Accessible label for the read-only Page history and comparison workspace`,
      })),
      (t[87] = g),
      (t[88] = ot));
  let st;
  t[89] !== ve ||
  t[90] !== Ee ||
  t[91] !== it ||
  t[92] !== at ||
  t[93] !== L ||
  t[94] !== de ||
  t[95] !== ye ||
  t[96] !== je ||
  t[97] !== De ||
  t[98] !== ge ||
  t[99] !== he
    ? ((st =
        it || at
          ? (0, $.jsxs)(`div`, {
              className: `pt-[var(--pane-overlay-header-height,0px)]`,
              children: [
                it
                  ? (0, $.jsx)(Aa, {
                      kind: `comparison`,
                      onRetry: () => {
                        (ve ? ye() : Ee && De(), de && L());
                      },
                    })
                  : null,
                at
                  ? (0, $.jsx)(Aa, {
                      onRetry: () => {
                        he ? ge() : je();
                      },
                    })
                  : null,
              ],
            })
          : null),
      (t[89] = ve),
      (t[90] = Ee),
      (t[91] = it),
      (t[92] = at),
      (t[93] = L),
      (t[94] = de),
      (t[95] = ye),
      (t[96] = je),
      (t[97] = De),
      (t[98] = ge),
      (t[99] = he),
      (t[100] = st))
    : (st = t[100]);
  let ct = (it || at) && `[--pane-overlay-header-height:0px]`,
    lt;
  t[101] === ct
    ? (lt = t[102])
    : ((lt = d(`relative flex min-h-0 flex-1 flex-col`, ct)),
      (t[101] = ct),
      (t[102] = lt));
  let dt = `flex min-h-0 flex-1 flex-col${Fe ? ` invisible` : ``}`,
    ft = Fe || void 0,
    pt;
  t[103] !== Ne ||
  t[104] !== U ||
  t[105] !== Ae ||
  t[106] !== Me?.changes ||
  t[107] !== ze ||
  t[108] !== Ie ||
  t[109] !== i ||
  t[110] !== M ||
  t[111] !== j?.created_at ||
  t[112] !== k ||
  t[113] !== he ||
  t[114] !== H
    ? ((pt =
        !he && !Ae && ze != null
          ? (0, $.jsx)(
              ut,
              {
                name: `PageVersionComparison`,
                fallback: Sa,
                children: (0, $.jsx)(ci, {
                  pageId: i,
                  comparison: ze,
                  baselineDate:
                    U == null
                      ? U
                      : H?.find((e) => {
                          let { checkpoint_id: t } = e;
                          return t === U;
                        })?.created_at,
                  selectedDate: j?.created_at ?? null,
                  showChanges: k && Ie != null,
                  activeChangeId:
                    Ne == null ? null : (Me?.changes[Ne]?.id ?? null),
                }),
              },
              M,
            )
          : null),
      (t[103] = Ne),
      (t[104] = U),
      (t[105] = Ae),
      (t[106] = Me?.changes),
      (t[107] = ze),
      (t[108] = Ie),
      (t[109] = i),
      (t[110] = M),
      (t[111] = j?.created_at),
      (t[112] = k),
      (t[113] = he),
      (t[114] = H),
      (t[115] = pt))
    : (pt = t[115]);
  let mt;
  t[116] !== Fe || t[117] !== dt || t[118] !== ft || t[119] !== pt
    ? ((mt = (0, $.jsx)(`div`, {
        className: dt,
        "aria-hidden": ft,
        inert: Fe,
        children: pt,
      })),
      (t[116] = Fe),
      (t[117] = dt),
      (t[118] = ft),
      (t[119] = pt),
      (t[120] = mt))
    : (mt = t[120]);
  let ht;
  t[121] !== Fe || t[122] !== Be
    ? ((ht = Be
        ? (0, $.jsx)(`div`, {
            className: `absolute inset-0 flex flex-col pt-[var(--pane-overlay-header-height,0px)]`,
            children: (0, $.jsx)(_i, { comparison: Fe }),
          })
        : null),
      (t[121] = Fe),
      (t[122] = Be),
      (t[123] = ht))
    : (ht = t[123]);
  let gt;
  t[124] !== Be || t[125] !== lt || t[126] !== mt || t[127] !== ht
    ? ((gt = (0, $.jsxs)(`div`, {
        className: lt,
        "aria-busy": Be,
        children: [mt, ht],
      })),
      (t[124] = Be),
      (t[125] = lt),
      (t[126] = mt),
      (t[127] = ht),
      (t[128] = gt))
    : (gt = t[128]);
  let _t;
  t[129] !== He || t[130] !== ot || t[131] !== st || t[132] !== gt
    ? ((_t = (0, $.jsxs)(`section`, {
        className: `flex min-h-0 min-w-0 flex-1 flex-col`,
        "aria-label": ot,
        "data-page-version-history": !0,
        onKeyDown: He,
        children: [st, gt],
      })),
      (t[129] = He),
      (t[130] = ot),
      (t[131] = st),
      (t[132] = gt),
      (t[133] = _t))
    : (_t = t[133]);
  let vt;
  t[134] !== s || t[135] !== u || t[136] !== i || t[137] !== l || t[138] !== rt
    ? ((vt =
        l == null
          ? (0, $.jsx)(yn, {
              open: s,
              pageId: i,
              view: `versions`,
              canViewEdits: !1,
              canViewHistory: !1,
              onClose: u,
              versions: rt,
            })
          : l(rt)),
      (t[134] = s),
      (t[135] = u),
      (t[136] = i),
      (t[137] = l),
      (t[138] = rt),
      (t[139] = vt))
    : (vt = t[139]);
  let yt;
  return (
    t[140] !== _t || t[141] !== vt
      ? ((yt = (0, $.jsxs)(`div`, {
          className: `@container/page-activity relative flex min-h-0 flex-1`,
          children: [_t, vt],
        })),
        (t[140] = _t),
        (t[141] = vt),
        (t[142] = yt))
      : (yt = t[142]),
    yt
  );
}
function Sa(e) {
  return (0, $.jsx)(`div`, {
    className: `pt-[var(--pane-overlay-header-height,0px)]`,
    children: (0, $.jsx)(Aa, { onRetry: () => e.resetError() }),
  });
}
function Ca(e) {
  return e != null;
}
function wa(e) {
  return e.actor_displays?.map(Ta) ?? [];
}
function Ta(e) {
  return [e.account_user_id, e.display_name];
}
function Ea(e, t) {
  return t.through_sequence - e.through_sequence;
}
function Da(e) {
  return e.items;
}
function Oa(e) {
  return e.next_cursor ?? void 0;
}
function ka(e) {
  let t = (0, ja.c)(4),
    { onClose: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, $.jsx)(x, {
        id: `codex.page.versions.sessionUnavailable`,
        defaultMessage: `Version history is no longer available. Your account or Page access may have changed`,
        description: `Shown when Page version history loses its account context or authorization, requiring the user to leave the history session`,
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, $.jsx)(x, {
        id: `codex.space.page.activity.close`,
        defaultMessage: `Close page activity`,
        description: `Accessible label for closing the Page activity side panel`,
      })),
      (t[1] = i))
    : (i = t[1]);
  let a;
  return (
    t[2] === n
      ? (a = t[3])
      : ((a = (0, $.jsxs)(`div`, {
          className: `mt-[var(--pane-overlay-header-height,0px)] flex items-center justify-between gap-3 p-panel text-sm text-secondary select-none`,
          role: `alert`,
          children: [
            r,
            (0, $.jsx)(b, {
              autoFocus: !0,
              color: `secondary`,
              size: `compact`,
              onClick: n,
              children: i,
            }),
          ],
        })),
        (t[2] = n),
        (t[3] = a)),
    a
  );
}
function Aa(e) {
  let t = (0, ja.c)(14),
    { kind: n, onRetry: r } = e,
    i = n === void 0 ? `preview` : n,
    a;
  t[0] === i
    ? (a = t[1])
    : ((a =
        i === `history`
          ? (0, $.jsx)(x, {
              id: `codex.page.versions.historyError`,
              defaultMessage: `Could not load version history`,
              description: `Error when the list of saved Page versions could not be loaded; the adjacent action retries`,
            })
          : null),
      (t[0] = i),
      (t[1] = a));
  let o;
  t[2] === i
    ? (o = t[3])
    : ((o =
        i === `comparison`
          ? (0, $.jsx)(x, {
              id: `codex.page.versions.comparisonError`,
              defaultMessage: `Could not compare these versions`,
              description: `Error when loading or comparing Page versions failed; the adjacent action retries`,
            })
          : null),
      (t[2] = i),
      (t[3] = o));
  let s;
  t[4] === i
    ? (s = t[5])
    : ((s =
        i === `preview`
          ? (0, $.jsx)(x, {
              id: `codex.page.versions.previewError`,
              defaultMessage: `Could not load this version`,
              description: `Error when a saved Page checkpoint is unavailable or cannot be verified`,
            })
          : null),
      (t[4] = i),
      (t[5] = s));
  let c;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, $.jsx)(x, {
        id: `codex.page.versions.retry`,
        defaultMessage: `Try again`,
        description: `Retry loading Page version history or a historical checkpoint after a failure`,
      })),
      (t[6] = c))
    : (c = t[6]);
  let l;
  t[7] === r
    ? (l = t[8])
    : ((l = (0, $.jsx)(b, {
        color: `secondary`,
        size: `compact`,
        onClick: r,
        children: c,
      })),
      (t[7] = r),
      (t[8] = l));
  let u;
  return (
    t[9] !== a || t[10] !== o || t[11] !== s || t[12] !== l
      ? ((u = (0, $.jsxs)(`div`, {
          className: `flex items-center justify-between gap-3 p-panel text-sm text-secondary`,
          role: `alert`,
          children: [a, o, s, l],
        })),
        (t[9] = a),
        (t[10] = o),
        (t[11] = s),
        (t[12] = l),
        (t[13] = u))
      : (u = t[13]),
    u
  );
}
var ja, Ma, $;
function Na() {
  return (Na = e(() => {
    ((ja = K()),
      Pe(),
      Be(),
      N(),
      pe(),
      (Ma = H()),
      C(),
      Zt(),
      De(),
      T(),
      Qe(),
      St(),
      vn(),
      Ne(),
      qe(),
      m(),
      u(),
      ce(),
      xe(),
      gi(),
      bi(),
      Ti(),
      zi(),
      Wi(),
      ra(),
      va(),
      ($ = W()));
  }))();
}
Na();
export { ya as PageVersionHistory };
//# sourceMappingURL=workspace-22cca214b733.js.map
