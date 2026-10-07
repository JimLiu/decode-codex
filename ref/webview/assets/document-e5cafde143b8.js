const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./debug-panel-44f84b3d8a2c.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./writing-block-theme-61c0ed2a12ed.js",
      "./debug-panel-c8186ab9545f.css",
      "./image-editor-329db65aed69.js",
      "./image-tools-toolbar-e75e4683a53c.js",
      "./image-edit-toolbar-2aedf6299baf.js",
      "./drawing-size-slider-ff08308adeb9.js",
      "./image-edit-size-control-b54bdd4011cc.js",
      "./image-tools-toolbar-31339d60746a.css",
      "./image-generation-addac2131b0e.js",
      "./image-drawing-c99ec0ee5df5.js",
      "./sketch-df4e03bdab5b.js",
      "./sketch-6b4d12fa567e.css",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as n,
  B9t as r,
  BC as i,
  Bvt as a,
  D7 as o,
  Ejt as s,
  Ev as c,
  F7t as l,
  FE as u,
  FG as d,
  FJ as f,
  GJt as p,
  Gjt as m,
  Gvt as h,
  Hcn as g,
  I9 as _,
  IE as v,
  KJt as y,
  L9t as b,
  Lun as x,
  M9t as S,
  ME as C,
  Nin as w,
  OX as T,
  Oin as E,
  P7t as D,
  P9t as O,
  PE as k,
  PG as A,
  PJ as j,
  PX as M,
  QT as N,
  Qun as P,
  R9t as F,
  Rin as ee,
  TE as I,
  TJ as L,
  UPt as R,
  Ucn as z,
  VC as B,
  W9t as V,
  Wjt as H,
  XT as U,
  Y9 as te,
  YPt as ne,
  _7t as re,
  _en as W,
  cC as G,
  cE as ie,
  cdn as K,
  cfn as q,
  den as J,
  e3 as ae,
  eln as Y,
  ex as oe,
  f7t as se,
  gen as ce,
  ikt as le,
  ix as ue,
  j9t as de,
  jjt as fe,
  k4 as pe,
  k7t as me,
  kX as he,
  kjt as ge,
  lE as _e,
  ldn as ve,
  lkt as ye,
  m7t as be,
  mkt as xe,
  n3 as Se,
  n7 as Ce,
  o9t as we,
  okt as Te,
  ox as Ee,
  pC as De,
  px as Oe,
  qv as ke,
  rkt as Ae,
  sfn as je,
  u9t as Me,
  ukt as Ne,
  vtt as Pe,
  wE as Fe,
  wJ as Ie,
  wjt as Le,
  y7t as Re,
  z9t as ze,
} from "./app-shared-122c56612a72.js";
import {
  $pn as Be,
  Cmn as Ve,
  D0 as He,
  E0 as Ue,
  F0 as We,
  I0 as Ge,
  Jpn as Ke,
  L0 as qe,
  Qpn as Je,
  R0 as Ye,
  STn as Xe,
  SX as Ze,
  Sn as Qe,
  Xwn as $e,
  Zpn as et,
  _m as tt,
  bX as nt,
  dst as rt,
  e1t as it,
  fst as at,
  imn as ot,
  jX as st,
  kX as ct,
  n1t as lt,
  nZt as ut,
  rmn as dt,
  t1t as ft,
  tZt as pt,
  tmn as mt,
  v1 as ht,
  vm as gt,
  xX as _t,
  xmn as vt,
  xn as yt,
  y1 as bt,
  yTn as xt,
  yX as St,
  z0 as Ct,
} from "./app-initial-69cd8dbddec5.js";
import {
  i as wt,
  n as Tt,
  r as Et,
  t as Dt,
} from "./writing-block-markdown-editor-1e3393b3a69b.js";
import {
  _ as Ot,
  a as kt,
  c as At,
  d as jt,
  g as Mt,
  i as Nt,
  l as Pt,
  m as Ft,
  n as It,
  o as Lt,
  r as Rt,
  s as zt,
  t as Bt,
  u as Vt,
  v as Ht,
} from "./writing-block-floating-slash-menu-62d5191c628f.js";
import {
  n as Ut,
  t as Wt,
} from "./writing-block-editor-styles-90146127a9c9.js";
import {
  _ as Gt,
  i as Kt,
  n as qt,
  r as Jt,
  t as Yt,
  v as Xt,
} from "./writing-block-editor-a08cac3aae02.js";
import {
  i as Zt,
  n as Qt,
  r as $t,
  t as en,
} from "./chatgpt-writing-block-ai-tools-b8b7da5eeeda.js";
import { i as tn, t as nn } from "./writing-block-surface-e355e6d61607.js";
import {
  a as rn,
  c as an,
  i as on,
  n as sn,
  o as cn,
  r as ln,
  s as un,
} from "./document-session-f9cca6294b57.js";
import { t as dn } from "./content-disposition-f5891d5ac038.js";
import { f as fn, l as pn, u as mn } from "./model-a47df9af7c52.js";
import { n as hn, t as gn } from "./api-2e6cca895945.js";
function _n(e, t) {
  let n = new Map(),
    i = () =>
      e.state?.schemaCompatible === !0 &&
      (e.state.canEdit || e.state.synchronized || e.state.optimistic),
    a = (e) => {
      let t = n.get(e);
      t != null &&
        (t.timeout != null && clearTimeout(t.timeout),
        t.animation?.cancel(),
        n.delete(e));
    },
    o = (e, t) => {
      let n = e.label.isConnected ? getComputedStyle(e.label).opacity : null;
      (e.animation?.cancel(),
        (e.animation = null),
        (e.isActive = t),
        e.label.setAttribute(`aria-hidden`, String(!t)),
        e.label.classList.toggle(Sn, !t));
      let r = t ? `1` : `0`;
      if (n == null || n === r) return;
      let i = e.label.animate([{ opacity: n }, { opacity: r }], {
        duration: 200,
        easing: `ease`,
      });
      ((e.animation = i),
        (i.onfinish = () => {
          e.animation === i && (e.animation = null);
        }));
    },
    s = (e) => {
      e.isIdle ||
        (e.timeout != null && clearTimeout(e.timeout),
        e.isActive || o(e, !0),
        (e.timeout = setTimeout(() => {
          (o(e, !1), (e.timeout = null));
        }, vn)));
    },
    c = (e, t) => {
      ((e.isIdle = t), (e.element.style.opacity = t ? `0.5` : `1`));
    },
    l = (e, t, r, i, a) => {
      let l = n.get(r);
      if (l != null) return l.element;
      let u = document.createElement(`span`);
      (u.classList.add(`ProseMirror-yjs-cursor`),
        (u.style.borderColor = t),
        (u.style.transition = `opacity 200ms ease`));
      let d = document.createElement(`div`);
      (d.setAttribute(`aria-hidden`, `false`),
        d.classList.add(xn),
        (d.style.transition = `none`),
        (d.style.backgroundColor = t),
        (d.textContent = e.name),
        u.append(`⁠`, d, `⁠`));
      let f = {
        element: u,
        label: d,
        color: t,
        selectionKey: a,
        animation: null,
        isActive: !0,
        isIdle: i,
        timeout: null,
      };
      return (n.set(r, f), c(f, i), i && o(f, !1), s(f), u);
    },
    u = (o) => {
      let u = e.participants;
      if (!i() || u == null) {
        if (e.state?.schemaCompatible === !1) for (let e of n.keys()) a(e);
        return S.empty;
      }
      let d = e.editor,
        f = d.presenceSnapshot(),
        p = [],
        m = new Map(u.map((e) => [e.userId, e])),
        h = new Set();
      for (let { clientId: e, state: i } of f.clients) {
        let { user: a, cursor: u } = i;
        if (e.value === f.localClientId.value || a == null || u == null)
          continue;
        let g = a.userId == null ? null : m.get(a.userId);
        if (a.userId != null && g == null) continue;
        let _ = t?.(a) ?? a.color,
          v = g?.isIdle ?? !1;
        if (g?.isSelf) {
          let e = Date.now() - g.lastActivityAt * 1e3;
          if (e >= bn) continue;
          v = e >= yn;
        }
        let y = d.resolveSelection(u).selection;
        if (y == null) continue;
        let { anchor: b, head: x } = y,
          S = o.doc.content.size,
          C = Math.min(b.position, x.position, S),
          w = Math.min(Math.max(b.position, x.position), S),
          T = Math.min(x.position, S),
          E = o.doc.resolve(T),
          D = T;
        (E.parent.inlineContent || (D = r.findFrom(E, -1, !0)?.head ?? T),
          h.add(e.value));
        let O = `${u.anchor.bytes.join(`,`)}|${u.head.bytes.join(`,`)}`,
          k = n.get(e.value);
        (k != null &&
          (c(k, v),
          k.label.textContent !== a.name && (k.label.textContent = a.name),
          k.color !== _ &&
            ((k.color = _),
            (k.element.style.borderColor = _),
            (k.label.style.backgroundColor = _)),
          k.selectionKey !== O && ((k.selectionKey = O), s(k))),
          p.push(
            de.widget(D, () => l(a, _, e.value, v, O), {
              key: e.value,
              side: 10,
            }),
          ),
          C < w &&
            p.push(
              de.inline(
                C,
                w,
                {
                  class: `ProseMirror-yjs-selection`,
                  style: `background-color: ${t == null ? `${_}${v ? `38` : `70`}` : `color-mix(in srgb, ${_} ${v ? `22%` : `44%`}, transparent)`}`,
                },
                { inclusiveEnd: !0, inclusiveStart: !1 },
              ),
            ));
      }
      for (let e of n.keys()) h.has(e) || a(e);
      return S.create(o.doc, p);
    },
    d = (t) => {
      if (!i()) return;
      let n = e.editor,
        r = n.presenceSnapshot(),
        a = r.clients.find(
          ({ clientId: e }) => e.value === r.localClientId.value,
        )?.state;
      if (a?.user != null) {
        if (!t.hasFocus()) {
          a.cursor != null &&
            n.publishSelection({
              baseRevision: n.snapshot().revision,
              selection: void 0,
            });
          return;
        }
        n.publishSelection({
          baseRevision: n.snapshot().revision,
          selection: {
            anchor: {
              position: t.state.selection.anchor,
              affinity: Ft.FORWARD,
            },
            head: { position: t.state.selection.head, affinity: Ft.FORWARD },
          },
        });
      }
    };
  return [
    new F({
      key: Cn,
      state: {
        init(e, t) {
          return u(t);
        },
        apply(e, t, n, r) {
          return e.getMeta(Cn) ? u(r) : t.map(e.mapping, e.doc);
        },
      },
      props: {
        decorations(e) {
          return Cn.getState(e);
        },
      },
      view(t) {
        let r = e.editor.snapshot().revision,
          o = !1,
          l = !1,
          u = () => {
            for (let { element: e, label: r } of n.values()) {
              if (!e.isConnected) continue;
              let n = e.closest(`pre`);
              if (n == null) {
                ((r.style.left = ``),
                  (r.style.top = ``),
                  (r.style.visibility = ``));
                continue;
              }
              let i = e.getBoundingClientRect(),
                a = t.dom.getBoundingClientRect(),
                o = t.dom.offsetWidth ? a.width / t.dom.offsetWidth : 1,
                s = t.dom.offsetHeight ? a.height / t.dom.offsetHeight : 1,
                c = getComputedStyle(e).direction;
              ((r.style.left = `${(c === `rtl` ? (i.right - a.left) / o - r.offsetWidth + 1 : (i.left - a.left) / o - 1) - t.dom.clientLeft}px`),
                (r.style.top = `${(i.top - a.top) / s - t.dom.clientTop - r.offsetHeight - 2}px`));
              let l = n.getBoundingClientRect();
              r.style.visibility =
                i.right > l.left &&
                i.left < l.right &&
                i.bottom > l.top &&
                i.top < l.bottom
                  ? ``
                  : `hidden`;
            }
          },
          f = typeof ResizeObserver > `u` ? null : new ResizeObserver(u);
        f?.observe(t.dom);
        let p = () => {
            o ||
              l ||
              ((l = !0),
              queueMicrotask(() => {
                ((l = !1), !o && !t.isDestroyed && d(t));
              }));
          },
          m = () => {
            t.isDestroyed ||
              t.dispatch(
                t.state.tr.setMeta(Cn, !0).setMeta(`addToHistory`, !1),
              );
          },
          h = [
            e.subscribeState(m),
            e.subscribeToEditorPresence((e) => {
              let t = e.removed.some(({ value: e }) => n.has(e));
              for (let t of e.removed) a(t.value);
              (e.upserts.length !== 0 || t) && m();
            }),
            e.subscribeToEditorPresenceActivity((e) => {
              let t = n.get(e);
              t != null && (c(t, !1), s(t));
            }),
            e.subscribeToParticipants(m),
            e.subscribeToEditorChanges((e) => {
              ((r = e.revision), p(), m());
            }),
          ];
        return (
          t.dom.addEventListener(`focusin`, p),
          t.dom.addEventListener(`focusout`, p),
          t.dom.addEventListener(`scroll`, u, !0),
          u(),
          {
            update() {
              (u(), p());
            },
            destroy() {
              o = !0;
              for (let e of h) e();
              (t.dom.removeEventListener(`focusin`, p),
                t.dom.removeEventListener(`focusout`, p),
                t.dom.removeEventListener(`scroll`, u, !0),
                f?.disconnect(),
                i() &&
                  e.editor.publishSelection({
                    baseRevision: r,
                    selection: void 0,
                  }));
              for (let e of n.keys()) a(e);
            },
          }
        );
      },
    }),
  ];
}
var vn, yn, bn, xn, Sn, Cn;
function wn() {
  return (wn = e(() => {
    (Ht(),
      V(),
      O(),
      (vn = 1e3),
      (yn = 6e5),
      (bn = 12e5),
      (xn = `writing-block-collaborator-cursor-label`),
      (Sn = `writing-block-collaborator-cursor-inactive`),
      (Cn = new ze(`writing-block-collaborative-cursors`)));
  }))();
}
function Tn(e, { getParticipantColor: t, onConversionError: n } = {}) {
  let r = crypto.randomUUID(),
    i = 0,
    a = 0,
    o = !0,
    s = At(e, !1),
    c = At(e, !0);
  return {
    plugins: [En(), Pt(e, r), ..._n(e, t)],
    undo: s,
    redo: c,
    handleBeforeInput(e, t) {
      let n = `inputType` in t ? t.inputType : void 0;
      return !e.editable || (n !== `historyUndo` && n !== `historyRedo`)
        ? !1
        : (t.preventDefault(),
          (n === `historyRedo` ? c : s)(e.state, e.dispatch),
          !0);
    },
    commitTransaction({
      view: t,
      previousState: s,
      nextState: c,
      transactions: l,
      baseState: u = s,
      steps: d = l.flatMap((e) => e.steps),
      forceUndoBoundary: f = !1,
    }) {
      if (
        !l.some((e) => e.docChanged) ||
        l[0]?.getMeta(jt)?.isChangeOrigin === !0
      )
        return !0;
      let p =
          f ||
          l.some(
            (e) =>
              e.getMeta(`closeHistory$`) === !0 ||
              e.getMeta(`isolateHistory$`) === !0,
          ),
        m = l.some((e) => e.docChanged && e.getMeta(`addToHistory`) !== !1);
      m && (o || p || M(u) !== M(c)) && (i += 1);
      let h = Lt(e, u, c, d, `${r}:${i}`, {
        editId: `${r}:${++a}`,
        addToHistory: m,
        onConversionError: n,
      });
      return (m && (o = p), h || t.updateState(s), h);
    },
  };
}
function En() {
  return new F({
    appendTransaction(e, t, n) {
      let r = n.schema.marks.startend;
      if (!e.some((e) => e.docChanged)) return null;
      let i = n.tr;
      return (
        n.doc.descendants((e, t) => {
          if (e.type.name === `writing_block_image` && e.marks.length > 0) {
            i.removeMark(t, t + e.nodeSize);
            return;
          }
          e.isInline &&
            r?.isInSet(e.marks) != null &&
            i.removeMark(t, t + e.nodeSize, r);
        }),
        i.docChanged
          ? e.some((e) => e.docChanged && e.getMeta(`addToHistory`) !== !1)
            ? i
            : i.setMeta(`addToHistory`, !1)
          : null
      );
    },
  });
}
function Dn() {
  return (Dn = e(() => {
    (T(), V(), wn(), Vt(), Ge());
  }))();
}
function On(e, t, n) {
  if (n.length === 0) return !1;
  if (t) {
    if (t.length > Nn) return !e?.trim();
    let n = document.createElement(`template`);
    if (((n.innerHTML = t), An(n.content))) return !1;
    if (kn(n.content)) return !0;
  }
  let r = new Set(n.map((e) => e.name));
  return !(e ?? ``).split(/\r?\n/).some((e) => {
    let t = e.trim(),
      n = t
        .replace(/[\\/]+$/, ``)
        .split(/[\\/]/)
        .at(-1);
    return t !== `` && !r.has(n ?? ``);
  });
}
function kn(e) {
  return Array.from(e.querySelectorAll(Pn)).some((e) => !jn(e));
}
function An(e) {
  let t = document.createTreeWalker(e, window.NodeFilter.SHOW_TEXT);
  for (let e = t.nextNode(); e != null; e = t.nextNode())
    if (
      (e.textContent?.trim() ?? ``) !== `` &&
      e.parentElement?.closest(Pn) == null &&
      !jn(e.parentElement)
    )
      return !0;
  return !1;
}
function jn(e) {
  for (let t = e; t != null; t = t.parentElement)
    if (
      t.matches(Fn) ||
      t.hasAttribute(`hidden`) ||
      t.getAttribute(`aria-hidden`) === `true` ||
      Mn(t)
    )
      return !0;
  return !1;
}
function Mn(e) {
  return (
    (e instanceof window.HTMLElement || e instanceof window.SVGElement) &&
    (e.style.display === `none` || e.style.visibility === `hidden`)
  );
}
var Nn, Pn, Fn;
function In() {
  return (In = e(() => {
    ((Nn = 1e5),
      (Pn = `img, svg, canvas, video`),
      (Fn = `head, script, style, template, noscript, title, meta, link`));
  }))();
}
function Ln(e) {
  let t = e.type.toLowerCase();
  return (
    e.size > 0 &&
    (t.startsWith(`image/`)
      ? /^image\/(?:avif|gif|jpe?g|png|webp|x-png)$/u.test(t)
      : /\.(?:avif|gif|jpe?g|png|webp)$/iu.test(e.name))
  );
}
function Rn(e) {
  let t = e.type.toLowerCase();
  return (
    t === `image/avif` ||
    (!t.startsWith(`image/`) && e.name.toLowerCase().endsWith(`.avif`))
  );
}
async function zn(e, t, n) {
  n.throwIfAborted();
  let r = URL.createObjectURL(e),
    i = t.createElement(`img`),
    a = () => {},
    o = new Promise((e, t) => {
      a = () => t(n.reason);
    });
  n.addEventListener(`abort`, a, { once: !0 });
  try {
    ((i.src = r), await Promise.race([i.decode(), o]), n.throwIfAborted());
    let { naturalWidth: a, naturalHeight: s } = i;
    if (a === 0 || s === 0) throw Error(`Image dimensions are unavailable`);
    let c = e;
    if (Rn(e)) {
      let l = t.createElement(`canvas`);
      ((l.width = a), (l.height = s));
      let u = l.getContext(`2d`);
      if (u == null) throw Error(`AVIF image conversion is unavailable`);
      u.drawImage(i, 0, 0);
      let d = await Promise.race([
        new Promise((e, t) => {
          l.toBlob((n) => {
            n == null ? t(Error(`AVIF image conversion failed`)) : e(n);
          }, `image/png`);
        }),
        o,
      ]);
      (n.throwIfAborted(),
        (c = new File([d], `${e.name.replace(/\.[^.]+$/, ``)}.png`, {
          type: `image/png`,
          lastModified: e.lastModified,
        })),
        URL.revokeObjectURL(r),
        (r = URL.createObjectURL(c)));
    }
    return { file: c, url: r, naturalWidth: a, naturalHeight: s };
  } catch (e) {
    throw (URL.revokeObjectURL(r), n.throwIfAborted(), e);
  } finally {
    (n.removeEventListener(`abort`, a), i.removeAttribute(`src`));
  }
}
function Bn() {
  return (Bn = e(() => {}))();
}
var Vn, Hn, Un, Wn, Gn, Kn, qn;
function Jn() {
  return (Jn = e(() => {
    ((Vn = `_container_1ct9j_1`),
      (Hn = `_frame_1ct9j_8`),
      (Un = `_progress_1ct9j_25`),
      (Wn = `_preview_1ct9j_47`),
      (Gn = `_status_1ct9j_86`),
      (Kn = `_screenReaderStatus_1ct9j_90`),
      (qn = {
        container: Vn,
        frame: Hn,
        progress: Un,
        preview: Wn,
        status: Gn,
        screenReaderStatus: Kn,
        "image-spin": `_image-spin_1ct9j_136`,
      }));
  }))();
}
function Yn(e, t, n, r) {
  let i = t.dom.ownerDocument,
    a = i.createElement(`span`);
  ((a.className = qn.container),
    (a.contentEditable = `false`),
    (a.tabIndex = -1));
  let o = i.createElement(`span`);
  o.className = qn.frame;
  let s = i.createElement(`img`);
  s.draggable = !1;
  let c = i.createElement(`span`);
  ((c.className = qn.status), c.setAttribute(`role`, `status`));
  let l = i.createElement(`button`);
  ((l.type = `button`),
    (l.className = `cursor-pointer rounded-md border-0 px-3 py-1 text-sm [background:var(--oai-wb-surface-secondary)] [color:var(--oai-wb-text-primary)] hover:[background:var(--oai-wb-interactive-secondary-hover)] focus-visible:[outline:2px_solid_var(--oai-wb-focus)] focus-visible:[outline-offset:2px]`),
    (l.dataset.imageRetry = ``));
  let u = i.createElement(`button`);
  ((u.type = `button`),
    (u.className = qn.preview),
    u.setAttribute(`aria-label`, n.labels.openPreview),
    u.setAttribute(`aria-haspopup`, `dialog`));
  let d = `http://www.w3.org/2000/svg`,
    f = i.createElementNS(d, `svg`);
  (f.setAttribute(`width`, `16`),
    f.setAttribute(`height`, `16`),
    f.setAttribute(`viewBox`, `0 0 16 16`),
    f.setAttribute(`fill`, `none`),
    f.setAttribute(`aria-hidden`, `true`));
  let p = i.createElementNS(d, `path`);
  (p.setAttribute(`d`, `M9 3h4v4m0-4L9 7M7 13H3V9m0 4 4-4`),
    p.setAttribute(`stroke`, `currentColor`),
    p.setAttribute(`stroke-width`, `1.5`),
    p.setAttribute(`stroke-linecap`, `round`),
    p.setAttribute(`stroke-linejoin`, `round`),
    f.append(p),
    u.append(f));
  let m = i.createElement(`span`);
  ((m.className = qn.progress), m.setAttribute(`aria-hidden`, `true`));
  let h = i.createElement(`input`);
  ((h.type = `file`),
    (h.accept = `image/png,image/jpeg,image/gif,image/webp,image/avif`),
    (h.hidden = !0),
    o.append(s, m, u),
    a.append(o, c, l, h));
  let g = e,
    _ = null,
    v = null,
    y = null,
    x = null,
    S = ``,
    C = !1,
    w = null,
    T = null,
    E = null,
    D = null,
    O = !1,
    k = null,
    A = !1,
    j = !1,
    M = null,
    N = null,
    P = !1,
    F = null,
    ee = () => {
      let e = _?.();
      A ||
        t.isDestroyed ||
        e == null ||
        (t.dispatch(t.state.tr.setSelection(b.create(t.state.doc, e))),
        t.editable ? t.focus() : a.focus({ preventScroll: !0 }));
    },
    I = (e, n = C) => {
      let r = _?.();
      if (
        A ||
        t.isDestroyed ||
        !t.editable ||
        r == null ||
        t.state.doc.nodeAt(r) !== g
      )
        return !1;
      let i = n ? t.state.tr.setMeta(`addToHistory`, !1) : he(t.state.tr);
      for (let [t, n] of Object.entries(e))
        n !== g.attrs[t] && i.setNodeAttribute(r, t, n);
      if (!i.docChanged) return !0;
      t.dispatch(i);
      let a = t.state.doc.nodeAt(r);
      return a != null && a.hasMarkup(g.type, e);
    },
    L = () => {
      ((s.alt = g.attrs.alt), (s.title = g.attrs.title ?? ``));
      let e = y?.naturalWidth ?? (O ? s.naturalWidth : g.attrs.naturalWidth),
        r = y?.naturalHeight ?? (O ? s.naturalHeight : g.attrs.naturalHeight),
        i = e != null && r != null,
        d = !O && i;
      ((o.style.width = i
        ? `${Math.min(e * (g.attrs.scale ?? 1), 1024)}px`
        : ``),
        (o.style.height = d ? `auto` : ``),
        (o.style.aspectRatio = d ? `${e} / ${r}` : ``));
      let f = T != null,
        p = g.attrs.src == null && v == null;
      ((o.hidden = !O && !f && E == null),
        o.toggleAttribute(`data-placeholder`, !O),
        (s.hidden = !O),
        (m.hidden = !f),
        (c.className = f ? qn.screenReaderStatus : qn.status),
        (c.textContent =
          k ??
          (f
            ? v == null
              ? n.labels.loading
              : n.labels.uploading
            : p
              ? n.labels.dropImage
              : ``)),
        (l.textContent = p ? n.labels.addImage : n.labels.retry),
        (l.hidden = !t.editable || (!p && k == null)),
        (u.hidden = !O || f),
        a.setAttribute(`aria-busy`, String(f)));
    },
    R = () => {
      ((N = null),
        F?.abort(),
        M?.(),
        (M = null),
        D != null && URL.revokeObjectURL(D),
        (D = null),
        (O = !1),
        (y = null),
        (x = null),
        s.removeAttribute(`src`));
    },
    z = () => {
      (E?.disconnect(), (E = null), T?.abort(), (T = null), F?.abort());
    },
    B = async () => {
      (z(), R(), (k = null));
      let e = g.attrs.src;
      if (e == null) {
        L();
        return;
      }
      let t = new AbortController();
      ((T = t), L());
      try {
        let r = await n.loadImage(e, t.signal);
        if ((t.signal.throwIfAborted(), r.size > 20971520))
          throw Error(`Image exceeds 20 MiB`);
        ((x = r),
          (D = URL.createObjectURL(r)),
          (s.src = D),
          await s.decode(),
          t.signal.throwIfAborted(),
          (O = !0));
      } catch {
        t.signal.aborted || (k = n.labels.loadError);
      } finally {
        T === t && ((T = null), L());
      }
    },
    V = () => {
      (z(), R(), (k = null));
      let e = i.defaultView?.IntersectionObserver;
      if (g.attrs.src == null || e == null) {
        B();
        return;
      }
      ((E = new e(
        (e) => {
          e.some((e) => e.isIntersecting) && B();
        },
        { rootMargin: `256px` },
      )),
        E.observe(a),
        L());
    },
    H = async () => {
      if (A || !t.editable || v == null || T != null) return;
      let e = new AbortController();
      ((T = e), (k = null), L());
      try {
        if (typeof v == `string`) {
          let t = v,
            r = await n.loadImage(t, e.signal);
          (e.signal.throwIfAborted(), (v = r));
        }
        if (!Ln(v) || v.size > 20971520)
          throw Error(`Images must be nonempty and at most 20 MiB`);
        if (y == null) {
          let t = await zn(v, i, e.signal);
          (e.signal.aborted && URL.revokeObjectURL(t.url),
            e.signal.throwIfAborted(),
            (y = t),
            (D = t.url),
            (s.src = D),
            (O = !0),
            L());
        }
        if (y.file.size > 20971520) throw Error(`Image exceeds 20 MiB`);
        let r = w ?? (await n.uploadImage(y.file, e.signal));
        if ((e.signal.throwIfAborted(), Ct(r) == null))
          throw Error(`Invalid image upload reference`);
        if (((w = r), !t.editable || g.attrs.src != null)) return;
        j = !0;
        let a = !1;
        try {
          a = I({
            ...g.attrs,
            src: r + S,
            naturalWidth: y.naturalWidth,
            naturalHeight: y.naturalHeight,
          });
        } finally {
          j = !1;
        }
        if (!a) {
          k = n.labels.saveError;
          return;
        }
        ((v = null), (w = null));
      } catch {
        e.signal.aborted || (k = n.labels.uploadError);
      } finally {
        T === e && ((T = null), L());
      }
    },
    U = (e, n = !1) => {
      t.editable &&
        !A &&
        g.attrs.src == null &&
        (z(),
        R(),
        (v = e),
        (C = n),
        (S =
          typeof e == `string`
            ? (/#display=(?:minimal|full)$/u.exec(e)?.[0] ?? ``)
            : ``),
        (w = null),
        H());
    },
    te = () => {
      let e = y?.file ?? x;
      if (!O || D == null || e == null || A) return !1;
      (M?.(), F?.abort());
      let r = {};
      ((N = r), (P = t.editable && g.attrs.src != null));
      let a = D,
        o = g.attrs.src,
        c = () => {
          let e = _?.();
          return (
            N === r &&
            o != null &&
            !A &&
            !t.isDestroyed &&
            t.editable &&
            e != null &&
            t.state.doc.nodeAt(e) === g &&
            g.attrs.src === o
          );
        };
      return (
        (M = n.openPreview({
          src: a,
          file: e,
          alt: g.attrs.alt,
          title: g.attrs.title,
          naturalWidth: y?.naturalWidth ?? s.naturalWidth,
          naturalHeight: y?.naturalHeight ?? s.naturalHeight,
          onApply: P
            ? async (e, t) => {
                if ((t.throwIfAborted(), !c() || F != null)) return !1;
                if (!Ln(e) || e.size > 20971520)
                  throw Error(`Images must be nonempty and at most 20 MiB`);
                let r = new AbortController();
                F = r;
                let a = () => r.abort(t.reason);
                t.addEventListener(`abort`, a, { once: !0 });
                let l = null;
                try {
                  if (
                    ((l = await zn(e, i, r.signal)),
                    r.signal.throwIfAborted(),
                    l.file.size > 20971520)
                  )
                    throw Error(`Image exceeds 20 MiB`);
                  let t = await n.uploadImage(l.file, r.signal);
                  if ((r.signal.throwIfAborted(), Ct(t) == null))
                    throw Error(`Invalid image upload reference`);
                  if (!c()) return !1;
                  j = !0;
                  let a = !1;
                  try {
                    a = I(
                      {
                        ...g.attrs,
                        src:
                          t +
                          (/#display=(?:minimal|full)$/u.exec(o ?? ``)?.[0] ??
                            ``),
                        naturalWidth: l.naturalWidth,
                        naturalHeight: l.naturalHeight,
                      },
                      !1,
                    );
                  } finally {
                    j = !1;
                  }
                  return a
                    ? (R(),
                      (y = l),
                      (D = l.url),
                      (l = null),
                      (s.src = D),
                      (O = !0),
                      L(),
                      !0)
                    : !1;
                } catch (e) {
                  if (r.signal.aborted && !t.aborted) return !1;
                  throw e;
                } finally {
                  (l != null && URL.revokeObjectURL(l.url),
                    t.removeEventListener(`abort`, a),
                    F === r && (F = null));
                }
              }
            : void 0,
          onClose() {
            N === r &&
              ((N = null),
              F?.abort(),
              (M = null),
              i.defaultView?.requestAnimationFrame(() => {
                D === a && ee();
              }));
          },
        })),
        !0
      );
    };
  return (
    (u.onclick = te),
    (l.onclick = () => {
      t.editable && g.attrs.src == null && v == null
        ? h.click()
        : v == null
          ? B()
          : H();
    }),
    (h.onchange = () => {
      let e = h.files?.[0];
      (e != null && U(e), (h.value = ``));
    }),
    (a.ondragover = (e) => {
      t.editable &&
        g.attrs.src == null &&
        e.dataTransfer?.types.includes(`Files`) &&
        e.preventDefault();
    }),
    (a.ondrop = (e) => {
      let i = _?.(),
        a = Array.from(e.dataTransfer?.files ?? []);
      if (
        t.editable &&
        g.attrs.src == null &&
        i != null &&
        a.length !== 0 &&
        a.every(Ln)
      ) {
        if ((e.preventDefault(), e.stopPropagation(), a.length > 20)) {
          n.onInsertError(Error(`At most 20 images can be uploaded at once`));
          return;
        }
        if ((U(a[0]), a.length > 1)) {
          let e = t.state.doc.resolve(i);
          r(
            a.slice(1),
            e.parent.type.name === `paragraph` && e.parent.childCount === 1
              ? e.after()
              : i + 1,
          );
        }
      }
    }),
    (s.onload = L),
    (s.onerror = () => {
      (z(),
        R(),
        (k = v == null ? n.labels.loadError : n.labels.uploadError),
        L());
    }),
    {
      nodeView: {
        dom: a,
        update(e) {
          if (e.type !== g.type) return !1;
          if (e !== g) {
            let e = !1;
            if (
              (t.state.doc.descendants((t) => {
                e ||= t === g;
              }),
              e)
            )
              return !1;
          }
          let n = Ct(e.attrs.src ?? ``) !== Ct(g.attrs.src ?? ``);
          return ((g = e), n && !j && ((v = null), (w = null), V()), L(), !0);
        },
        ignoreMutation: () => !0,
        stopEvent: (e) =>
          e.target instanceof Element &&
          e.target.closest(`button,input`) != null &&
          !(e instanceof KeyboardEvent && (e.metaKey || e.ctrlKey)),
      },
      node: () => g,
      position: () => _?.(),
      attach(e) {
        let t = _ == null && D == null && T == null && E == null && v == null;
        ((_ = e), t ? V() : L());
      },
      detach(e) {
        _ === e && (_ = null);
      },
      upload: U,
      openPreview: te,
      refresh() {
        let e = _?.(),
          r = e == null ? null : t.state.doc.nodeAt(e);
        (r?.eq(g) && (g = r),
          !t.editable &&
            v != null &&
            T != null &&
            (z(), (k = n.labels.uploadError)),
          !t.editable &&
            P &&
            (F?.abort(), (N = null), M?.(), (M = null), (P = !1)),
          L());
      },
      destroy() {
        ((A = !0), z(), R());
      },
    }
  );
}
function Xn() {
  return (Xn = e(() => {
    (T(), V(), Bn(), Ye(), Jn());
  }))();
}
function Zn(e, t) {
  let n = er.getState(t.state),
    { $from: r } = t.state.selection;
  if (n == null || t.isDestroyed || !t.editable) return null;
  let i = $t(e, t, {
    anchorPos: r.pos,
    caretPos: r.pos,
    triggerPos: r.pos,
    blockFrom: r.start(),
    blockTo: r.end(),
  });
  return i == null
    ? null
    : {
        insert(e) {
          let r = i.resolve();
          return (
            i.dispose(),
            r != null &&
              er.getState(t.state) === n &&
              n.insert(t, [e], r.caretPos)
          );
        },
        dispose: i.dispose,
      };
}
function Qn(e) {
  let t = new Set(),
    n = (e) => [...t].find((t) => t.position() === e),
    i = (t, i, a, o = a) => {
      if (t.isDestroyed || !t.editable || i.length === 0) return !1;
      try {
        if (i.length > 20)
          throw Error(`At most 20 images can be uploaded at once`);
        if (!i.every(Ln)) throw Error(`Unsupported image format`);
        let e = i.map((e) =>
            t.state.schema.nodes[We].createChecked({ src: null, alt: e.name }),
          ),
          s = t.state.schema.nodes.paragraph,
          c = he(t.state.tr).delete(a, o),
          l = c.doc.resolve(a),
          u = l.parent.type.name === `table_cell`;
        if (u) c.insert(a, J.fromArray(e));
        else {
          let t = e.map((e) => s.createChecked(null, e));
          l.depth === 1 && l.parent.type === s && l.parent.content.size === 0
            ? c.replaceWith(l.before(), l.after(), [...t, s.createChecked()])
            : c.replaceRange(a, a, new ce(J.fromArray(t), 0, 0));
        }
        let d = [];
        if (
          (c.doc.descendants((t, n) => {
            e.includes(t) && d.push(n);
          }),
          d.length !== e.length)
        )
          throw Error(`Images could not be inserted at this position`);
        let f = d[d.length - 1],
          p = u ? f + 1 : c.doc.resolve(f).after();
        (p === c.doc.content.size && c.insert(p, s.createChecked()),
          c.setSelection(r.near(c.doc.resolve(p), 1)),
          t.dispatch(c.scrollIntoView()));
        for (let [e, t] of d.entries()) {
          let r = n(t);
          if (r == null) throw Error(`The image insertion was not accepted`);
          r.upload(i[e], !0);
        }
        return !0;
      } catch (t) {
        return (e.onInsertError(t), !1);
      }
    },
    a = Ie({
      schemaFamily: `writing-blocks`,
      handlePaste(e, t, r) {
        if (!e.editable || (r.kind === `standard` && r.plain)) return !1;
        if (r.kind === `internal`) {
          let t = new Set();
          if (
            (r.content.slice.content.descendants((e) => {
              e.type.name === `writing_block_image` && t.add(e);
            }),
            t.size === 0)
          )
            return !1;
          let i = j(e.state.tr, r.content);
          if (i == null) return !1;
          let a = [];
          i.doc.descendants((e, n) => {
            t.has(e) &&
              e.attrs.src != null &&
              a.push({ position: n, src: e.attrs.src });
          });
          for (let { position: e } of a) i.setNodeAttribute(e, `src`, null);
          e.dispatch(he(i).scrollIntoView());
          for (let { position: e, src: t } of a) n(e)?.upload(t, !0);
          return !0;
        }
        let a = $n(t.clipboardData);
        return t.defaultPrevented ||
          !On(
            t.clipboardData?.getData(`text/plain`),
            t.clipboardData?.getData(`text/html`),
            a,
          )
          ? !1
          : (t.preventDefault(),
            t.stopPropagation(),
            i(e, a, e.state.selection.from, e.state.selection.to),
            !0);
      },
    }),
    o = (e) => n(e)?.openPreview() ?? !1;
  return new F({
    key: er,
    state: { init: () => ({ insert: i }), apply: (e, t) => t },
    props: {
      ...a.props,
      handleClickOn(e, t, n, r, i, a) {
        return !a || n.type.name !== `writing_block_image`
          ? !1
          : (e.dispatch(e.state.tr.setSelection(b.create(e.state.doc, r))),
            e.editable ? e.focus() : e.nodeDOM(r)?.focus({ preventScroll: !0 }),
            !0);
      },
      handleDoubleClickOn(e, t, n, r, i, a) {
        return a && n.type.name === `writing_block_image` && o(r);
      },
      handleDOMEvents: {
        ...a.props.handleDOMEvents,
        keydown(e, t) {
          a.props.handleDOMEvents?.keydown?.call(a, e, t);
          let { selection: n } = e.state;
          if (
            t.key !== ` ` ||
            t.altKey ||
            t.ctrlKey ||
            t.metaKey ||
            t.shiftKey ||
            t.isComposing ||
            !(n instanceof b) ||
            (t.target !== e.dom && t.target !== e.nodeDOM(n.from))
          )
            return !1;
          let r = o(n.from);
          return (r && t.preventDefault(), r);
        },
      },
      handleDrop(e, t, n, r) {
        let a = $n(t.dataTransfer),
          o = e.posAtCoords({ left: t.clientX, top: t.clientY });
        return !e.editable ||
          t.defaultPrevented ||
          r ||
          a.length === 0 ||
          o == null
          ? !1
          : (t.preventDefault(), t.stopPropagation(), i(e, a, o.pos), !0);
      },
      nodeViews: {
        [We](n, r, a) {
          let o = 0;
          r.state.doc.descendants((e) => {
            e === n && o++;
          });
          let s =
            (o === 1 ? [...t].find((e) => e.node() === n) : null) ??
            Yn(n, r, e, (e, t) => i(r, e, t));
          return (
            s.attach(a),
            t.add(s),
            {
              ...s.nodeView,
              destroy() {
                s.detach(a);
              },
            }
          );
        },
      },
    },
    view() {
      return {
        update() {
          for (let e of t)
            e.position() == null ? (t.delete(e), e.destroy()) : e.refresh();
        },
        destroy() {
          for (let e of t) e.destroy();
          t.clear();
        },
      };
    },
  });
}
function $n(e) {
  let t = Array.from(e?.files ?? []);
  if (t.length === 0)
    for (let n of Array.from(e?.items ?? [])) {
      let e = n.kind === `file` ? n.getAsFile() : null;
      e != null && t.push(e);
    }
  return t.every(Ln) ? t : [];
}
var er;
function tr() {
  return (tr = e(() => {
    (L(),
      f(),
      T(),
      W(),
      V(),
      Zt(),
      In(),
      Bn(),
      Xn(),
      Ge(),
      (er = new ze(`multiplayer-images`)));
  }))();
}
var nr;
function rr() {
  return (rr = e(() => {
    nr = class {
      options;
      connection = null;
      stopObservingAccount = void 0;
      unsubscribe = null;
      listeners = new Set();
      snapshot;
      constructor(e) {
        ((this.options = e),
          (this.snapshot = this.snapshotFor(e.retainedSession ?? null)));
      }
      getSnapshot = () => this.snapshot;
      subscribe = (e) => (
        this.listeners.add(e),
        () => {
          this.listeners.delete(e);
        }
      );
      connect = () => {
        if (this.connection != null) return this.disconnect;
        let e = new AbortController();
        this.connection = e;
        let t = (t) => {
          this.connection === e &&
            this.disconnect(
              t instanceof Error
                ? t
                : Error(`The document could not be opened.`),
            );
        };
        try {
          ((this.stopObservingAccount = this.options.onConnect?.(e.signal)),
            this.publish(
              this.snapshotFor(this.options.retainedSession ?? null),
            ),
            this.options.retainedSession == null
              ? this.options
                  .open(e.signal)
                  .then((t) => {
                    if (this.connection !== e) {
                      this.close(t);
                      return;
                    }
                    this.adopt(t);
                  })
                  .catch(t)
              : this.adopt(this.options.retainedSession));
        } catch (e) {
          t(e);
        }
        return this.disconnect;
      };
      disconnect = (e = null) => {
        let t = this.snapshot.session,
          n = this.connection;
        ((this.connection = null),
          n?.abort(),
          this.stopObservingAccount?.(),
          (this.stopObservingAccount = void 0),
          this.unsubscribe?.(),
          (this.unsubscribe = null),
          t != null && t !== this.options.retainedSession && this.close(t),
          this.publish({ ...this.snapshotFor(null), error: e }));
      };
      retry = () => {
        this.connection != null && this.snapshot.session != null
          ? this.snapshot.session.retry()
          : this.connect();
      };
      reportActivity = (e) => {
        e.isTrusted &&
          document.visibilityState !== `hidden` &&
          this.snapshot.error == null &&
          (this.connect(), this.snapshot.session?.reportActivity());
      };
      adopt(e) {
        let t = this.connection,
          n = () => {
            this.connection === t &&
              t != null &&
              this.publish(this.snapshotFor(e));
          },
          r = e.subscribeState(n),
          i = e.subscribeToParticipants(n);
        ((this.unsubscribe = () => {
          (r(), i());
        }),
          n(),
          this.connection != null &&
            this.snapshot.session === e &&
            e.connect(this.options.documentId));
      }
      snapshotFor(e) {
        return {
          session: e,
          state: e?.state ?? null,
          initialized: e?.initialized ?? !1,
          participants: e?.participants,
          error: null,
          retry: this.retry,
          reportActivity: this.reportActivity,
        };
      }
      publish(e) {
        this.snapshot = e;
        for (let e of this.listeners) e();
      }
      close(e) {
        e.destroy().catch((e) => {
          this.options.onCloseError?.(e);
        });
      }
    };
  }))();
}
function ir(e) {
  return e?.failure?.kind === or.MultiplayerFailureKind.CONNECTION &&
    (e.failure.connectionReason ===
      sr.OAIMultiplayerConnectionFailureReason.UNKNOWN ||
      e.failure.connectionReason ===
        sr.OAIMultiplayerConnectionFailureReason.RETRYABLE ||
      e.failure.connectionReason ===
        sr.OAIMultiplayerConnectionFailureReason.GRANT_EXPIRED)
    ? `disconnected`
    : e?.error == null
      ? e?.synchronized
        ? `connected`
        : `connecting`
      : `error`;
}
function ar(e, t) {
  if (e?.schemaCompatible === !1) return `unsupported`;
  let n = ir(e) === `disconnected`;
  return e?.error != null && !n
    ? `view-only`
    : t
      ? e?.canEdit
        ? `editable`
        : n
          ? `disconnected`
          : `view-only`
      : n
        ? `disconnected`
        : `connecting`;
}
var or, sr;
function cr() {
  return (cr = e(() => {
    ((or = an()), (sr = un()));
  }))();
}
function lr(e) {
  let t = (0, ur.c)(34),
    { capture: n, state: r } = e,
    i = ee(),
    [a, o] = (0, dr.useState)(!1),
    s;
  t[0] === r ? (s = t[1]) : ((s = ir(r)), (t[0] = r), (t[1] = s));
  let c = s,
    l = c === `disconnected`,
    u = c === `error`,
    d = c === `connected`,
    f;
  if (l) {
    let e;
    (t[2] === i
      ? (e = t[3])
      : ((e = i.formatMessage({
          id: `multiplayer.debug.disconnected`,
          defaultMessage: `Disconnected`,
          description: `Connection status on the shared note Realtime debug button when the collaboration connection is unavailable`,
        })),
        (t[2] = i),
        (t[3] = e)),
      (f = e));
  } else if (u) {
    let e;
    (t[4] === i
      ? (e = t[5])
      : ((e = i.formatMessage({
          id: `multiplayer.debug.error`,
          defaultMessage: `Synchronization error`,
          description: `Connection status on the shared note Realtime debug button when document synchronization has failed`,
        })),
        (t[4] = i),
        (t[5] = e)),
      (f = e));
  } else if (d) {
    let e;
    (t[6] === i
      ? (e = t[7])
      : ((e = i.formatMessage({
          id: `multiplayer.debug.connected`,
          defaultMessage: `Connected`,
          description: `Connection status on the shared note Realtime debug button when the document is synchronized with the collaboration service`,
        })),
        (t[6] = i),
        (t[7] = e)),
      (f = e));
  } else {
    let e;
    (t[8] === i
      ? (e = t[9])
      : ((e = i.formatMessage({
          id: `multiplayer.debug.connecting`,
          defaultMessage: `Connecting…`,
          description: `Connection status on the shared note Realtime debug button while the document connects to the collaboration service`,
        })),
        (t[8] = i),
        (t[9] = e)),
      (f = e));
  }
  let p;
  t[10] === i
    ? (p = t[11])
    : ((p = i.formatMessage({
        id: `multiplayer.debug.open`,
        defaultMessage: `Note realtime debug`,
        description: `Accessible label for the button that opens a shared Library note's realtime event capture inspector`,
      })),
      (t[10] = i),
      (t[11] = p));
  let m;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = () => o(!0)), (t[12] = m))
    : (m = t[12]);
  let h = f,
    _ = !u && !d,
    v;
  t[13] !== d || t[14] !== u || t[15] !== _
    ? ((v = g(`block size-2 rounded-full`, {
        "bg-red": u,
        "bg-green": d,
        "bg-codex-description": _,
      })),
      (t[13] = d),
      (t[14] = u),
      (t[15] = _),
      (t[16] = v))
    : (v = t[16]);
  let y;
  t[17] === v
    ? (y = t[18])
    : ((y = (0, fr.jsx)(`span`, { "aria-hidden": !0, className: v })),
      (t[17] = v),
      (t[18] = y));
  let b;
  t[19] === f
    ? (b = t[20])
    : ((b = (0, fr.jsx)(`span`, { className: `sr-only`, children: f })),
      (t[19] = f),
      (t[20] = b));
  let x;
  t[21] !== y || t[22] !== b
    ? ((x = (0, fr.jsxs)(`span`, { role: `status`, children: [y, b] })),
      (t[21] = y),
      (t[22] = b),
      (t[23] = x))
    : (x = t[23]);
  let S;
  t[24] !== f || t[25] !== p || t[26] !== x
    ? ((S = (0, fr.jsx)(C, {
        "aria-label": p,
        color: `ghost`,
        onClick: m,
        radius: `full`,
        size: `icon`,
        title: h,
        type: `button`,
        children: x,
      })),
      (t[24] = f),
      (t[25] = p),
      (t[26] = x),
      (t[27] = S))
    : (S = t[27]);
  let w;
  t[28] !== n || t[29] !== a
    ? ((w = a ? (0, fr.jsx)(pr, { capture: n, onClose: () => o(!1) }) : null),
      (t[28] = n),
      (t[29] = a),
      (t[30] = w))
    : (w = t[30]);
  let T;
  return (
    t[31] !== S || t[32] !== w
      ? ((T = (0, fr.jsxs)(fr.Fragment, { children: [S, w] })),
        (t[31] = S),
        (t[32] = w),
        (t[33] = T))
      : (T = t[33]),
    T
  );
}
var ur, dr, fr, pr;
function mr() {
  return (mr = e(() => {
    ((ur = je()),
      cr(),
      z(),
      (dr = q()),
      E(),
      ut(),
      k(),
      Fe(),
      v(),
      (fr = Y()),
      n(),
      (pr = I(
        async () =>
          (
            await P(
              async () => {
                let { MultiplayerDebugPanel: e } = await import(
                  `./debug-panel-44f84b3d8a2c.js`
                );
                return { MultiplayerDebugPanel: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
              import.meta.url,
            )
          ).MultiplayerDebugPanel,
        {
          fallback: (0, fr.jsx)(u, {}),
          errorFallback: (0, fr.jsx)(pt, {
            content: (0, fr.jsx)(w, {
              id: `multiplayer.debug.loadError`,
              defaultMessage: `Couldn’t open the realtime inspector. Reload to try again`,
              description: `Error when the shared note debug inspector's code cannot load. Reloading the app retries the download`,
            }),
            role: `alert`,
            type: `error`,
          }),
        },
      )));
  }))();
}
function hr({
  createEditor: e = qt,
  images: t,
  session: n,
  onEditRejected: r,
  ...i
}) {
  let a = Ue({ isMultiplayerImageSupportEnabled: !0 }),
    o = zt(n, a.schema());
  if (o == null) throw Error(`The multiplayer document is not ready`);
  let s = Tn(n, {
    getParticipantColor: (e) =>
      `var(--color-content-${_t(e.userId || e.name)})`,
  });
  return e({
    ...i,
    collaboration: s,
    initialDocument: o,
    leadingPlugins: [Qn(t)],
    pmu: a,
    onTransaction(e) {
      let t = s.commitTransaction(e);
      return (t || r(), t);
    },
  });
}
function gr() {
  return (gr = e(() => {
    (He(), Vt(), tr(), Dn(), Ze(), Kt());
  }))();
}
function _r({ scope: e, getDocumentId: t, intl: n, openPreview: r }) {
  let i = {
    loading: n.formatMessage({
      id: `multiplayer.image.loading`,
      defaultMessage: `Loading image…`,
      description: `Status inside an image block in a shared Library note while the image uploads or downloads.`,
    }),
    uploadError: n.formatMessage({
      id: `multiplayer.image.uploadError`,
      defaultMessage: `Couldn’t add this image`,
      description: `Error inside an image block in a shared Library note when upload fails. A Retry button lets the collaborator try again.`,
    }),
    loadError: n.formatMessage({
      id: `multiplayer.image.loadError`,
      defaultMessage: `Couldn’t load this image`,
      description: `Error inside an image block in a shared Library note when its saved image cannot be downloaded.`,
    }),
    retry: n.formatMessage({
      id: `multiplayer.image.retry`,
      defaultMessage: `Retry`,
      description: `Button inside a failed image block in a shared Library note. Retries uploading or loading that image.`,
    }),
    addImage: n.formatMessage({
      id: `multiplayer.image.addImage`,
      defaultMessage: `Add image`,
      description: `Button in an empty image block in a shared Library note. Opens a file picker to upload an image into that block.`,
    }),
    uploading: n.formatMessage({
      id: `multiplayer.image.uploading`,
      defaultMessage: `Uploading…`,
      description: `Screen-reader status inside an image block in a shared Library note while the selected image file uploads.`,
    }),
    dropImage: n.formatMessage({
      id: `multiplayer.image.dropImage`,
      defaultMessage: `Drop to upload image`,
      description: `Short prompt inside an empty image block in a shared Library note while a collaborator drags an image file over it. Releasing the file uploads it into that block.`,
    }),
    openPreview: n.formatMessage({
      id: `multiplayer.image.openPreview`,
      defaultMessage: `Open image preview`,
      description: `Accessible label for the button on an image in a shared Library note. Opens the original image in a viewer with zoom and download controls.`,
    }),
    saveError: n.formatMessage({
      id: `multiplayer.image.saveError`,
      defaultMessage: `The image couldn’t be saved. Try again.`,
      description: `Error inside an image block in a shared Library note after the image uploads successfully but its saved file reference cannot be added to the note. The Retry button tries saving that reference again without uploading the image again.`,
    }),
  };
  return {
    labels: i,
    openPreview: r,
    onInsertError: () =>
      e.get(ne).danger(i.uploadError, {
        errorAnalytics: { toastId: `multiplayer.image.uploadError` },
      }),
    async loadImage(e, t) {
      let n = Ct(e);
      if (n == null) throw Error(`Invalid multiplayer image reference`);
      let { content_url: r } = await a.safeGet(
          `/files/library/files/{library_file_id}/content_url`,
          { parameters: { path: { library_file_id: n } }, signal: t },
        ),
        { downloadUrl: i, requestHeaders: o } = xt({ download_url: r }),
        s = await Le.getInstance().fetch(i, { headers: o, signal: t }),
        c = await s.blob();
      return new File([c], dn(s.headers.get(`Content-Disposition`)) ?? n, {
        type: c.type,
      });
    },
    async uploadImage(n, r) {
      r.throwIfAborted();
      let i = await t();
      if ((r.throwIfAborted(), i == null))
        throw Error(`The multiplayer image note has not been saved yet`);
      if (n.size > Ke)
        throw Error(`ChatGPT file exceeds the 512 MiB upload limit`);
      let { mimeType: a } = vt(n, void 0),
        o = {
          entry_surface: `writing_block_fullscreen`,
          file_name: n.name,
          library_persistence_mode: `required`,
          mime_type: a || null,
          note_id: i,
          use_case: `my_files`,
        },
        {
          file_id: s,
          upload_url: c,
          upload_headers: l,
          direct_library_upload_strategy: u,
        } = await ot(
          e,
          () =>
            et(
              {
                ...o,
                file_size: n.size,
                reset_rate_limits: !1,
                store_in_library: !0,
                supports_direct_azure_multipart: !0,
                timezone_offset_min: new Date().getTimezoneOffset(),
              },
              r,
            ),
          { retryStep: `create_file_entry`, signal: r },
        );
      (r.throwIfAborted(),
        await mt(e, {
          file: n,
          fileId: s,
          fileName: n.name,
          contentType: o.mime_type,
          requiredHeaders: l ?? void 0,
          uploadStrategy: u,
          signal: r,
          uploadUrl: c,
        }),
        r.throwIfAborted());
      let { libraryFileId: d } = await Be(
        {
          ...o,
          file_id: s,
          index_for_retrieval: !1,
          metadata: { store_in_library: !0 },
        },
        { signal: r, unhandledMimeTypePolicy: `reject` },
      );
      if ((r.throwIfAborted(), d == null))
        throw Error(`The image was not persisted in Library`);
      return qe(d);
    },
  };
}
function vr() {
  return (vr = e(() => {
    (Ye(), Je(), Ve(), h(), Xe(), dt(), R(), s());
  }))();
}
var yr, br;
function xr() {
  return (xr = e(() => {
    ((yr = `_editor_3xxga_1`), (br = { editor: yr }));
  }))();
}
function Sr(e) {
  let t = (0, wr.c)(70),
    {
      ref: n,
      autoFocus: r,
      documentId: i,
      prepareImageUpload: a,
      session: o,
      themed: s,
      onEditRejected: c,
    } = e,
    l = be(p),
    u = ee(),
    d;
  t[0] !== i || t[1] !== a
    ? ((d = () => i ?? a?.()), (t[0] = i), (t[1] = a), (t[2] = d))
    : (d = t[2]);
  let f = _e(d),
    m;
  t[3] === u ? (m = t[4]) : ((m = () => u), (t[3] = u), (t[4] = m));
  let h = _e(m),
    [_] = (0, Tr.useState)(Et),
    [v, y] = (0, Tr.useState)(null),
    [b, x] = (0, Tr.useState)(null),
    S;
  t[5] === b?.target
    ? (S = t[6])
    : ((S = () => () => b?.target.dispose()), (t[5] = b?.target), (t[6] = S));
  let C;
  (t[7] === b ? (C = t[8]) : ((C = [b]), (t[7] = b), (t[8] = C)),
    (0, Tr.useEffect)(S, C));
  let w;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (e) => (
        y(e),
        () => {
          y((t) => (t === e ? null : t));
        }
      )),
      (t[9] = w))
    : (w = t[9]);
  let T = _e(w),
    E = (0, Tr.useSyncExternalStore)(o.subscribeState, o.getSnapshot, Cr),
    D = (0, Tr.useSyncExternalStore)(_.subscribe, _.getSnapshot, _.getSnapshot),
    O;
  t[10] === u
    ? (O = t[11])
    : ((O = u.formatMessage({
        id: `codex.writingBlock.editor.placeholder`,
        defaultMessage: `Start writing`,
        description: `Placeholder in an editable writing block shared by local Codex threads and Quick Chat. It prompts the user to begin entering the writing block's content.`,
      })),
      (t[10] = u),
      (t[11] = O));
  let k = O,
    A = _e(c),
    j = D.editorView,
    M = j?.state.selection,
    N;
  t[12] !== o.initialized || t[13] !== E
    ? ((N = ar(E, o.initialized)),
      (t[12] = o.initialized),
      (t[13] = E),
      (t[14] = N))
    : (N = t[14]);
  let P = N === `editable`,
    F;
  (t[15] !== P || t[16] !== j || t[17] !== o
    ? ((F = () => ({
        uploadImage: () => {
          if (j == null || !P) return;
          let e = Zn(o, j);
          e != null &&
            Qe({
              accept: [`.avif`, `.gif`, `.jpg`, `.jpeg`, `.png`, `.webp`],
              allowMultiple: !1,
            })
              .then((t) => {
                let [n] = t;
                n != null && e.insert(n);
              })
              .finally(e.dispose);
        },
        drawImage: () => {
          if (j == null || !P) return;
          let e = Zn(o, j);
          e != null && x({ target: e, session: o, view: j });
        },
      })),
      (t[15] = P),
      (t[16] = j),
      (t[17] = o),
      (t[18] = F))
    : (F = t[18]),
    (0, Tr.useImperativeHandle)(n, F),
    b != null && (b.session !== o || b.view !== j || !P) && x(null));
  let I;
  t[19] !== P || t[20] !== j || t[21] !== o || t[22] !== D.generatePluginState
    ? ((I = {
        editorView: j,
        enableAiTools: !0,
        generatePluginState: D.generatePluginState,
        isEditable: P,
        multiplayerSession: o,
        serverConversationId: void 0,
        showMagicEditAction: !1,
      }),
      (t[19] = P),
      (t[20] = j),
      (t[21] = o),
      (t[22] = D.generatePluginState),
      (t[23] = I))
    : (I = t[23]);
  let {
      createEditor: L,
      editorOverlays: R,
      editorRootRef: z,
      resetGeneratePrompt: B,
    } = Qt(I),
    V;
  t[24] !== r ||
  t[25] !== L ||
  t[26] !== f ||
  t[27] !== h ||
  t[28] !== A ||
  t[29] !== T ||
  t[30] !== l ||
  t[31] !== o
    ? ((V = (e) => {
        let t = hr({
          ...e,
          createEditor: L,
          images: _r({ scope: l, getDocumentId: f, intl: h(), openPreview: T }),
          session: o,
          onEditRejected: A,
        });
        return (
          r &&
            queueMicrotask(() => {
              t.view.isDestroyed || t.view.focus();
            }),
          t
        );
      }),
      (t[24] = r),
      (t[25] = L),
      (t[26] = f),
      (t[27] = h),
      (t[28] = A),
      (t[29] = T),
      (t[30] = l),
      (t[31] = o),
      (t[32] = V))
    : (V = t[32]);
  let H = V,
    U;
  t[33] === j
    ? (U = t[34])
    : ((U = (e) => {
        e.key === `Escape` && j != null && !Yt(j) && e.preventDefault();
      }),
      (t[33] = j),
      (t[34] = U));
  let te = s && br.editor,
    ne;
  t[35] === te
    ? (ne = t[36])
    : ((ne = g(Ut.page, te)), (t[35] = te), (t[36] = ne));
  let re;
  t[37] !== H || t[38] !== P || t[39] !== k || t[40] !== _ || t[41] !== ne
    ? ((re = (0, Er.jsx)(Dt, {
        className: ne,
        editorKey: `multiplayer`,
        ariaLabel: k,
        createEditor: H,
        editable: P,
        editorClassName: `leading-relaxed`,
        placeholder: k,
        proseMirrorStore: _,
      })),
      (t[37] = H),
      (t[38] = P),
      (t[39] = k),
      (t[40] = _),
      (t[41] = ne),
      (t[42] = re))
    : (re = t[42]);
  let W = P ? R : null,
    G;
  t[43] !== z || t[44] !== U || t[45] !== re || t[46] !== W
    ? ((G = (0, Er.jsxs)(`div`, {
        ref: z,
        className: `relative flex grow flex-col`,
        dir: `auto`,
        role: `group`,
        onKeyDown: U,
        children: [re, W],
      })),
      (t[43] = z),
      (t[44] = U),
      (t[45] = re),
      (t[46] = W),
      (t[47] = G))
    : (G = t[47]);
  let ie;
  t[48] !== P || t[49] !== j || t[50] !== B || t[51] !== D.slashMenuState
    ? ((ie =
        j != null && P
          ? (0, Er.jsx)(Bt, {
              editorView: j,
              state: D.slashMenuState,
              onExecute: (e, t) => Jt({ commandId: e, query: t, view: j }, B),
            })
          : null),
      (t[48] = P),
      (t[49] = j),
      (t[50] = B),
      (t[51] = D.slashMenuState),
      (t[52] = ie))
    : (ie = t[52]);
  let K;
  t[53] !== P || t[54] !== j || t[55] !== M || t[56] !== _
    ? ((K =
        j != null && M != null && (!M.empty || Gt(M) != null)
          ? (0, Er.jsx)(Rt, { editable: P, editorView: j, proseMirrorStore: _ })
          : null),
      (t[53] = P),
      (t[54] = j),
      (t[55] = M),
      (t[56] = _),
      (t[57] = K))
    : (K = t[57]);
  let q;
  t[58] !== G || t[59] !== ie || t[60] !== K
    ? ((q = (0, Er.jsxs)(`div`, {
        className: `flex grow flex-col`,
        children: [G, ie, K],
      })),
      (t[58] = G),
      (t[59] = ie),
      (t[60] = K),
      (t[61] = q))
    : (q = t[61]);
  let J;
  t[62] === v
    ? (J = t[63])
    : ((J =
        v == null
          ? null
          : (0, Er.jsx)(
              Dr,
              {
                image: v,
                onClose: () => {
                  (y(null), v.onClose());
                },
              },
              v.src,
            )),
      (t[62] = v),
      (t[63] = J));
  let ae;
  t[64] === b
    ? (ae = t[65])
    : ((ae =
        b == null
          ? null
          : (0, Er.jsx)(Or, {
              onInsert: b.target.insert,
              onClose: () => x(null),
            })),
      (t[64] = b),
      (t[65] = ae));
  let Y;
  return (
    t[66] !== q || t[67] !== J || t[68] !== ae
      ? ((Y = (0, Er.jsxs)(nn, {
          className: `flex h-full min-h-0 flex-col overflow-y-auto [--wb-editor-page-bottom-inset:calc(var(--spacing)*8)] [--wb-editor-page-inline-inset:var(--padding-toolbar)] [--wb-editor-page-max-width:min(48rem,calc(100vw-2rem))]`,
          children: [q, J, ae],
        })),
        (t[66] = q),
        (t[67] = J),
        (t[68] = ae),
        (t[69] = Y))
      : (Y = t[69]),
    Y
  );
}
function Cr() {
  return null;
}
var wr, Tr, Er, Dr, Or;
function kr() {
  return (kr = e(() => {
    ((wr = je()),
      tr(),
      cr(),
      wt(),
      Xt(),
      Wt(),
      Tt(),
      z(),
      se(),
      (Tr = q()),
      E(),
      yt(),
      Fe(),
      y(),
      ie(),
      en(),
      Kt(),
      Nt(),
      It(),
      tn(),
      gr(),
      vr(),
      xr(),
      (Er = Y()),
      n(),
      (Dr = I(() =>
        P(
          () =>
            import(`./image-editor-329db65aed69.js`).then(
              (e) => e.NoteImageEditor,
            ),
          __vite__mapDeps([8, 1, 2, 3, 4, 5, 9, 10, 11, 12, 13, 14]),
          import.meta.url,
        ),
      )),
      (Or = I(() =>
        P(
          () =>
            import(`./image-drawing-c99ec0ee5df5.js`).then(
              (e) => e.NoteImageDrawing,
            ),
          __vite__mapDeps([15, 1, 2, 3, 4, 5, 16, 17, 14]),
          import.meta.url,
        ),
      )));
  }))();
}
function Ar(e) {
  let t = (0, jr.c)(26),
    { inline: n, onUpload: r, onDraw: i } = e,
    a = ee(),
    s;
  t[0] === a
    ? (s = t[1])
    : ((s = a.formatMessage({
        id: `multiplayer.image.menu`,
        defaultMessage: `Image`,
        description: `Tooltip and accessible label for the shared note's image menu, with options to upload an image or draw one.`,
      })),
      (t[0] = a),
      (t[1] = s));
  let c = s,
    l;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, X.jsx)(o, {})), (t[2] = l))
    : (l = t[2]);
  let u;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, X.jsx)(w, {
        id: `multiplayer.image.upload`,
        defaultMessage: `Upload image`,
        description: `Option in the shared note's Image menu. Opens a file picker and inserts the selected image at the cursor. The other option is Draw image.`,
      })),
      (t[3] = u))
    : (u = t[3]);
  let d;
  t[4] === r
    ? (d = t[5])
    : ((d = (0, X.jsx)(G.Item, { leftIcon: l, onSelect: r, children: u })),
      (t[4] = r),
      (t[5] = d));
  let f;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, X.jsx)(_, {})), (t[6] = f))
    : (f = t[6]);
  let p;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, X.jsx)(w, {
        id: `multiplayer.image.draw`,
        defaultMessage: `Draw image`,
        description: `Button in the shared Library note editor. Opens the drawing canvas, then generates an image from the drawing and inserts it at the cursor without opening a chat.`,
      })),
      (t[7] = p))
    : (p = t[7]);
  let m;
  t[8] === i
    ? (m = t[9])
    : ((m = (0, X.jsx)(G.Item, { leftIcon: f, onSelect: i, children: p })),
      (t[8] = i),
      (t[9] = m));
  let h;
  t[10] !== d || t[11] !== m
    ? ((h = (0, X.jsxs)(X.Fragment, { children: [d, m] })),
      (t[10] = d),
      (t[11] = m),
      (t[12] = h))
    : (h = t[12]);
  let g = h;
  if (n) {
    let e;
    t[13] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(o, {})), (t[13] = e))
      : (e = t[13]);
    let n;
    return (
      t[14] !== c || t[15] !== g
        ? ((n = (0, X.jsx)(G.FlyoutSubmenuItem, {
            contentWidth: `menu`,
            label: c,
            leftIcon: e,
            children: g,
          })),
          (t[14] = c),
          (t[15] = g),
          (t[16] = n))
        : (n = t[16]),
      n
    );
  }
  let v;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, X.jsx)(o, {})), (t[17] = v))
    : (v = t[17]);
  let y;
  t[18] === c
    ? (y = t[19])
    : ((y = (0, X.jsx)(ue, {
        "aria-label": c,
        type: `button`,
        uniform: !0,
        children: v,
      })),
      (t[18] = c),
      (t[19] = y));
  let b;
  t[20] !== c || t[21] !== y
    ? ((b = (0, X.jsx)(U, { tooltipContent: c, children: y })),
      (t[20] = c),
      (t[21] = y),
      (t[22] = b))
    : (b = t[22]);
  let x;
  return (
    t[23] !== g || t[24] !== b
      ? ((x = (0, X.jsx)(Oe, {
          align: `start`,
          contentWidth: `menu`,
          triggerButton: b,
          children: g,
        })),
        (t[23] = g),
        (t[24] = b),
        (t[25] = x))
      : (x = t[25]),
    x
  );
}
var jr, X;
function Mr() {
  return (Mr = e(() => {
    ((jr = je()), E(), De(), Pe(), N(), c(), (X = Y()));
  }))();
}
function Nr(e, t) {
  let n = t ? e.darkColorScheme : e.lightColorScheme;
  return {
    "--color-surface": (0, Ir.default)(e, rn(void 0)) ? void 0 : n.background,
    "--note-bg": `var(--color-surface)`,
    "--wb-surface-primary": `var(--note-bg)`,
    "--note-text": n.text,
    "--note-heading1-font": Fr(e.fonts.heading1),
    "--note-heading1-weight": e.fonts.heading1.weight,
    "--note-heading2-font": Fr(e.fonts.heading2),
    "--note-heading2-weight": e.fonts.heading2.weight,
    "--note-heading3-font": Fr(e.fonts.heading3),
    "--note-heading3-weight": e.fonts.heading3.weight,
    "--note-heading4-font": Fr(e.fonts.heading4),
    "--note-heading4-weight": e.fonts.heading4.weight,
    "--note-heading5-font": Fr(e.fonts.heading5),
    "--note-heading5-weight": e.fonts.heading5.weight,
    "--note-heading6-font": Fr(e.fonts.heading6),
    "--note-heading6-weight": e.fonts.heading6.weight,
    "--note-body-font": Fr(e.fonts.body),
    "--note-body-weight": e.fonts.body.weight,
    "--note-link": n.link,
    "--note-diff": n.diff,
    "--note-code-text": n.monospaceText,
    "--note-code-bg": n.monospaceBackground,
  };
}
function Pr(e) {
  for (let t of Object.values(e.fonts)) {
    if (t.ttfUrl == null) continue;
    let e = new FontFace(
        `note ${t.ttfUrl}`,
        `url(${JSON.stringify(t.ttfUrl)}) format("truetype")`,
        { weight: String(t.weight), display: `swap` },
      ),
      n = !1;
    (document.fonts.forEach((t) => {
      t.family === e.family && t.weight === e.weight && (n = !0);
    }),
      n || document.fonts.add(e));
  }
}
function Fr(e) {
  if (e.family === `system` && e.ttfUrl == null)
    return `var(--font-sans, system-ui)`;
  let t = `cursive`;
  /mono/i.test(e.family)
    ? (t = `var(--font-mono, monospace)`)
    : /serif/i.test(e.family) && (t = `Georgia, serif`);
  let n = e.ttfUrl == null ? e.family : `note ${e.ttfUrl}`;
  return `${JSON.stringify(n)}, ${t}`;
}
var Ir;
function Lr() {
  return (Lr = e(() => {
    (cn(), (Ir = t(x(), 1)));
  }))();
}
function Rr(e) {
  let t = (0, zr.c)(38),
    {
      theme: n,
      session: r,
      disabled: a,
      dark: o,
      inline: s,
      onEditRejected: c,
    } = e,
    l = s !== void 0 && s,
    u = ee(),
    d,
    f,
    p,
    m,
    h,
    g,
    _;
  if (t[0] !== o || t[1] !== u || t[2] !== c || t[3] !== r || t[4] !== n.id) {
    let e = on(),
      a;
    (t[12] === u
      ? (a = t[13])
      : ((a = u.formatMessage({
          id: `multiplayer.note.theme`,
          defaultMessage: `Note theme`,
          description: `Accessible label for the palette button in a Library note header. Opens the menu for choosing the note's paper, text colors, and fonts. Keep this button label short.`,
        })),
        (t[12] = u),
        (t[13] = a)),
      (p = a),
      (f = function (t) {
        if (t) for (let t of e) Pr(t.theme);
      }),
      (d = G.RadioGroup),
      (m = `flex flex-col gap-0.5`),
      (h = n.id),
      (g = (t) => {
        let n = e.find((e) => e.theme.id === t);
        if (n == null) return;
        let i = crypto.randomUUID();
        r.editor.applyLocalEdits({
          baseRevision: r.editor.snapshot().revision,
          editId: i,
          undoGroup: i,
          operations: [
            {
              kind: Mt.SET_DOCUMENT_THEME,
              setDocumentTheme: { theme: n.theme },
            },
          ],
        }).status === Ot.REJECTED && c?.();
      }));
    let s;
    (t[14] !== o || t[15] !== n.id
      ? ((s = (e) => {
          let { theme: t, shortDescription: r } = e;
          return (0, Z.jsxs)(
            G.RadioItem,
            {
              className: `group/note-theme relative after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] data-[highlighted]:after:bg-media-scrim/5 data-[state=checked]:after:bg-media-scrim/5`,
              value: t.id,
              textValue: t.name,
              "aria-label": t.name,
              style: {
                ...Nr(t, o),
                backgroundColor: `var(--note-bg)`,
                color: `var(--note-text)`,
              },
              children: [
                (0, Z.jsx)(`span`, {
                  className: `block truncate text-base`,
                  style: {
                    fontFamily: `var(--note-heading1-font)`,
                    fontWeight: `var(--note-heading1-weight)`,
                  },
                  children: t.name,
                }),
                (0, Z.jsx)(`span`, {
                  "aria-hidden": !0,
                  className: `block truncate text-sm`,
                  style: {
                    fontFamily: `var(--note-body-font)`,
                    fontWeight: `var(--note-body-weight)`,
                  },
                  children:
                    r ??
                    (0, Z.jsx)(w, {
                      id: `multiplayer.note.themeFallbackDescription`,
                      defaultMessage: `Lorem ipsum dolor sit amet`,
                      description: `One-line Latin placeholder in a Library note theme menu when the catalog has no short description. It is a specimen of the body font, not note content. Keep the traditional Latin words unchanged.`,
                    }),
                }),
                t.id === n.id
                  ? null
                  : (0, Z.jsx)(`span`, {
                      "aria-hidden": !0,
                      className: `pointer-events-none absolute inset-0 hidden items-center justify-end p-[var(--app-menu-item-padding,var(--padding-row-y)_var(--padding-row-x))] group-data-[highlighted]/note-theme:flex`,
                      children: (0, Z.jsx)(i, { className: `icon-sm` }),
                    }),
              ],
            },
            t.id,
          );
        }),
        (t[14] = o),
        (t[15] = n.id),
        (t[16] = s))
      : (s = t[16]),
      (_ = e.map(s)),
      (t[0] = o),
      (t[1] = u),
      (t[2] = c),
      (t[3] = r),
      (t[4] = n.id),
      (t[5] = d),
      (t[6] = f),
      (t[7] = p),
      (t[8] = m),
      (t[9] = h),
      (t[10] = g),
      (t[11] = _));
  } else
    ((d = t[5]),
      (f = t[6]),
      (p = t[7]),
      (m = t[8]),
      (h = t[9]),
      (g = t[10]),
      (_ = t[11]));
  let v;
  t[17] !== d || t[18] !== m || t[19] !== h || t[20] !== g || t[21] !== _
    ? ((v = (0, Z.jsx)(d, {
        className: m,
        value: h,
        onValueChange: g,
        children: _,
      })),
      (t[17] = d),
      (t[18] = m),
      (t[19] = h),
      (t[20] = g),
      (t[21] = _),
      (t[22] = v))
    : (v = t[22]);
  let y = v;
  if (l) {
    let e, n;
    t[23] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(w, {
          id: `multiplayer.note.themeSubmenu`,
          defaultMessage: `Theme`,
          description: `Submenu label in an inline note's actions menu. Opens visual themes that set the note's background, colors, and fonts.`,
        })),
        (n = (0, Z.jsx)(Ce, {})),
        (t[23] = e),
        (t[24] = n))
      : ((e = t[23]), (n = t[24]));
    let r;
    return (
      t[25] !== a || t[26] !== f || t[27] !== y
        ? ((r = (0, Z.jsx)(G.FlyoutSubmenuItem, {
            contentWidth: `menu`,
            disabled: a,
            label: e,
            leftIcon: n,
            onOpenChange: f,
            children: y,
          })),
          (t[25] = a),
          (t[26] = f),
          (t[27] = y),
          (t[28] = r))
        : (r = t[28]),
      r
    );
  }
  let b;
  t[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, Z.jsx)(Ce, {})), (t[29] = b))
    : (b = t[29]);
  let x;
  t[30] !== a || t[31] !== p
    ? ((x = (0, Z.jsx)(ue, {
        "aria-label": p,
        disabled: a,
        type: `button`,
        uniform: !0,
        children: b,
      })),
      (t[30] = a),
      (t[31] = p),
      (t[32] = x))
    : (x = t[32]);
  let S;
  return (
    t[33] !== a || t[34] !== f || t[35] !== x || t[36] !== y
      ? ((S = (0, Z.jsx)(Oe, {
          align: `start`,
          contentWidth: `menu`,
          disabled: a,
          onOpenChange: f,
          triggerButton: x,
          children: y,
        })),
        (t[33] = a),
        (t[34] = f),
        (t[35] = x),
        (t[36] = y),
        (t[37] = S))
      : (S = t[37]),
    S
  );
}
var zr, Z;
function Br() {
  return (Br = e(() => {
    ((zr = je()), cn(), Ht(), E(), De(), Pe(), B(), c(), Lr(), (Z = Y()));
  }))();
}
function Vr(e, t) {
  return gn({
    scope: t.sharingScope,
    assertCurrentScope: () => {
      if (
        !e.get(at) ||
        e.get(le) !== t.sharingScope.accountId ||
        e.get(ye) !== t.userId ||
        e.get(Te) !== t.accountUserId
      )
        throw Error(`Library sharing session changed`);
    },
  });
}
var Hr, Ur, Wr, Gr;
function Kr() {
  return (Kr = e(() => {
    (we(),
      se(),
      xe(),
      y(),
      m(),
      hn(),
      rt(),
      fn(),
      (Hr = D(p, (e, { get: t }) => {
        let n = t(le),
          r = t(ye),
          i = t(Te),
          a = t(Ae);
        if (!t(at) || n == null || r == null || a.status !== `loaded`)
          return null;
        let o = a.structure === `personal` ? r : i;
        return o == null
          ? null
          : {
              accountUserId: i,
              sharingScope: {
                accountId: n,
                accountUserId: o,
                libraryFileId: e,
                resourceKind: `file`,
              },
              isWorkspace: a.structure === `workspace`,
              userId: r,
            };
      })),
      (Ur = me(p, (e, { get: t, scope: n }) => {
        let r = t(Hr, e);
        return {
          enabled: r != null,
          queryKey:
            r == null
              ? [`library-note-sharing`, e, `state`]
              : pn(r.sharingScope, `state`),
          queryFn:
            r == null ? Me : ({ signal: e }) => Vr(n, r).getSharingState(e),
          refetchInterval: H.THIRTY_SECONDS,
          refetchOnMount: `always`,
          retry: !1,
          staleTime: H.THIRTY_SECONDS,
        };
      })),
      (Wr = me(p, (e, { get: t, scope: n }) => {
        let r = t(Hr, e);
        return {
          enabled: r != null,
          queryKey:
            r == null
              ? [`library-note-sharing`, e, `collaborators`]
              : pn(r.sharingScope, `collaborators`),
          queryFn:
            r == null
              ? Me
              : ({ signal: e }) => Vr(n, r).getCollaborators({ signal: e }),
          refetchInterval: H.THIRTY_SECONDS,
          retry: !1,
          staleTime: H.THIRTY_SECONDS,
        };
      })),
      (Gr = me(p, (e, { get: t, scope: n }) => {
        let r = t(Hr, e),
          i = t(Ur, e);
        return {
          enabled:
            r?.isWorkspace === !0 &&
            i.isFetchedAfterMount &&
            !i.isError &&
            !i.isFetching &&
            !i.isStale &&
            i.data?.capabilities?.can_manage_access_requests === !0 &&
            i.data.owner.principal.principal_id ===
              r.sharingScope.accountUserId,
          queryKey:
            r == null
              ? [`library-note-sharing`, e, `owner-access-requests`]
              : [
                  ...pn(r.sharingScope, `owner-access-requests`),
                  `note-facepile`,
                ],
          queryFn:
            r == null
              ? Me
              : ({ signal: e }) =>
                  Vr(n, r).getOwnerAccessRequests({ signal: e }),
          refetchInterval: H.THIRTY_SECONDS,
          retry: !1,
          staleTime: H.THIRTY_SECONDS,
        };
      })));
  }))();
}
function qr(e) {
  let t = (0, Xr.c)(31),
    {
      appearance: n,
      collaborators: r,
      debugControl: i,
      isLoading: a,
      onShare: o,
      hasPendingAccessRequests: s,
    } = e,
    c = a !== void 0 && a,
    l = s !== void 0 && s,
    u = ee(),
    d,
    f,
    p;
  if (
    t[0] !== n ||
    t[1] !== r ||
    t[2] !== i ||
    t[3] !== u ||
    t[4] !== c ||
    t[5] !== o
  ) {
    p = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = r.slice(0, r.length > Qr ? 3 : Qr),
        a = r.length - e.length;
      if (r.length === 0 && !c && o == null && i == null) {
        p = null;
        break bb0;
      }
      let s;
      (t[9] === u
        ? (s = t[10])
        : ((s = u.formatMessage({
            id: `multiplayer.facepile.peopleWithAccess`,
            defaultMessage: `People with access`,
            description: `Accessible label for the profile pictures button in a shared Library note header. Opens the list of people who can access the note, including people who are offline`,
          })),
          (t[9] = u),
          (t[10] = s)),
        (d = s),
        (f =
          r.length > 0
            ? (0, Q.jsx)(Oe, {
                align: `end`,
                contentWidth: `menu`,
                contentMaxHeight: `list`,
                triggerButton: (0, Q.jsx)(oe, {
                  "aria-label": d,
                  variant: `avatarGroup`,
                  type: `button`,
                  children: (0, Q.jsxs)(`span`, {
                    className: `isolate flex items-center`,
                    "aria-hidden": !0,
                    children: [
                      e.map((e, t) =>
                        (0, Q.jsx)(
                          U,
                          {
                            tooltipContent: e.label ?? e.name,
                            side: `bottom`,
                            children: (0, Q.jsx)(`span`, {
                              className: `relative -ms-2 inline-flex shrink-0 rounded-full first:ms-0`,
                              "data-viewer-header-collapsible":
                                n === `viewer` && t > 0 ? `` : void 0,
                              children: (0, Q.jsx)(Yr, {
                                collaborator: e,
                                showPresence: n !== `viewer`,
                              }),
                            }),
                          },
                          e.id,
                        ),
                      ),
                      a > 0
                        ? (0, Q.jsx)(`span`, {
                            className: `relative -ms-2 flex size-7 shrink-0 items-center justify-center rounded-full border-2 border-surface bg-surface-elevated-secondary text-xs text-secondary`,
                            "data-viewer-header-collapsible":
                              n === `viewer` ? `` : void 0,
                            children: (0, Q.jsx)(w, {
                              id: `multiplayer.facepile.overflow`,
                              defaultMessage: `+{count}`,
                              description: `Number of additional people with access beyond the visible profile pictures in a shared Library note header. Count is the number of people hidden; opening the button lists everyone`,
                              values: { count: a },
                            }),
                          })
                        : null,
                    ],
                  }),
                }),
                children: r.map(Jr),
              })
            : null));
    }
    ((t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = u),
      (t[4] = c),
      (t[5] = o),
      (t[6] = d),
      (t[7] = f),
      (t[8] = p));
  } else ((d = t[6]), (f = t[7]), (p = t[8]));
  if (p !== Symbol.for(`react.early_return_sentinel`)) return p;
  let m;
  t[11] !== n || t[12] !== r.length || t[13] !== u || t[14] !== c
    ? ((m =
        r.length === 0 && c
          ? (0, Q.jsx)(`span`, {
              "aria-label": u.formatMessage({
                id: `multiplayer.facepile.loading`,
                defaultMessage: `Loading people with access`,
                description: `Accessible status while the shared Library note header loads who can access the note. Neutral profile-picture placeholders are shown until the list is available`,
              }),
              className: `flex items-center ps-0.5`,
              role: `status`,
              children: [0, 1, 2].map((e) =>
                (0, Q.jsx)(
                  `span`,
                  {
                    "aria-hidden": !0,
                    className: `-ms-2 size-7 shrink-0 rounded-full border-2 border-surface bg-surface-elevated-secondary first:ms-0`,
                    "data-viewer-header-collapsible":
                      n === `viewer` && e > 0 ? `` : void 0,
                  },
                  e,
                ),
              ),
            })
          : null),
      (t[11] = n),
      (t[12] = r.length),
      (t[13] = u),
      (t[14] = c),
      (t[15] = m))
    : (m = t[15]);
  let h;
  t[16] !== l || t[17] !== o
    ? ((h =
        o == null
          ? null
          : (0, Q.jsxs)(oe, {
              variant: `label`,
              type: `button`,
              onClick: o,
              children: [
                (0, Q.jsx)(w, {
                  id: `library.multiplayer.share`,
                  defaultMessage: `Share`,
                  description: `Button opening access and sharing settings for a collaborative Library note`,
                }),
                l
                  ? (0, Q.jsxs)(Q.Fragment, {
                      children: [
                        (0, Q.jsx)(`span`, {
                          "aria-hidden": !0,
                          className: `absolute end-0 top-0 size-2 rounded-full bg-info-solid`,
                        }),
                        (0, Q.jsx)(`span`, {
                          className: `sr-only`,
                          children: (0, Q.jsx)(w, {
                            id: `multiplayer.facepile.pendingAccessRequests`,
                            defaultMessage: `Pending access requests`,
                            description: `Accessible indicator on a shared Library note's Share button when the owner has requests to review for additional people to gain access`,
                          }),
                        }),
                      ],
                    })
                  : null,
              ],
            })),
      (t[16] = l),
      (t[17] = o),
      (t[18] = h))
    : (h = t[18]);
  let g;
  t[19] !== f || t[20] !== m || t[21] !== h
    ? ((g = (0, Q.jsxs)(Q.Fragment, { children: [f, m, h] })),
      (t[19] = f),
      (t[20] = m),
      (t[21] = h),
      (t[22] = g))
    : (g = t[22]);
  let _ = g,
    v;
  t[23] !== _ || t[24] !== d
    ? ((v = (0, Q.jsx)(Ee, { label: d, variant: `joined`, children: _ })),
      (t[23] = _),
      (t[24] = d),
      (t[25] = v))
    : (v = t[25]);
  let y = v;
  if (i == null) return y;
  let b;
  t[26] === i
    ? (b = t[27])
    : ((b = (0, Q.jsx)(`div`, {
        className: `absolute -end-0.5 -top-0.5`,
        children: i,
      })),
      (t[26] = i),
      (t[27] = b));
  let x;
  return (
    t[28] !== y || t[29] !== b
      ? ((x = (0, Q.jsxs)(`div`, {
          className: `relative inline-flex shrink-0`,
          children: [y, b],
        })),
        (t[28] = y),
        (t[29] = b),
        (t[30] = x))
      : (x = t[30]),
    x
  );
}
function Jr(e) {
  return (0, Q.jsx)(
    G.Item,
    {
      leftIcon: (0, Q.jsx)(`span`, {
        className: `inline-flex p-1`,
        children: (0, Q.jsx)(Yr, { collaborator: e, size: `sm` }),
      }),
      children: e.label ?? e.name,
    },
    e.id,
  );
}
function Yr(e) {
  let t = (0, Xr.c)(29),
    { collaborator: n, size: r, showPresence: i } = e,
    a = r === void 0 ? `group` : r,
    o = i === void 0 || i,
    s = n.profilePictureUrl ?? null,
    c;
  t[0] === s
    ? (c = t[1])
    : ((c = () => ({
        request: { src: s },
        displayedSrc: null,
        status: `loading`,
      })),
      (t[0] = s),
      (t[1] = c));
  let [l, u] = (0, Zr.useState)(c);
  l.request.src !== s &&
    u({
      request: { src: s },
      displayedSrc: s == null ? null : l.displayedSrc,
      status: `loading`,
    });
  let d = l.request,
    f;
  t[2] === d
    ? (f = t[3])
    : ((f = (e) => {
        u((t) =>
          t.request === d && t.status === `loading`
            ? {
                request: d,
                displayedSrc: e ? d.src : null,
                status: e ? `loaded` : `error`,
              }
            : t,
        );
      }),
      (t[2] = d),
      (t[3] = f));
  let p = f,
    m = a === `group` && `bg-surface p-0.5`,
    h =
      o &&
      n.isActive &&
      (a === `group`
        ? `outline-1 -outline-offset-1 outline-solid`
        : `ring-2 ring-surface outline-2 outline-offset-2 outline-solid`),
    _;
  t[4] !== m || t[5] !== h
    ? ((_ = g(`relative inline-flex shrink-0 rounded-full`, m, h)),
      (t[4] = m),
      (t[5] = h),
      (t[6] = _))
    : (_ = t[6]);
  let v;
  t[7] !== n.id || t[8] !== n.isActive || t[9] !== n.name || t[10] !== o
    ? ((v =
        o && n.isActive
          ? `var(--color-content-${_t(n.id || n.name)})`
          : void 0),
      (t[7] = n.id),
      (t[8] = n.isActive),
      (t[9] = n.name),
      (t[10] = o),
      (t[11] = v))
    : (v = t[11]);
  let y;
  t[12] === v
    ? (y = t[13])
    : ((y = { outlineColor: v }), (t[12] = v), (t[13] = y));
  let b;
  t[14] !== p || t[15] !== l.status || t[16] !== d.src
    ? ((b =
        d.src != null && l.status === `loading`
          ? (0, Q.jsx)(
              `img`,
              {
                ref: (e) => {
                  e?.complete && p(e.naturalWidth > 0);
                },
                alt: ``,
                hidden: !0,
                src: d.src,
                onLoad: () => p(!0),
                onError: () => p(!1),
              },
              d.src,
            )
          : null),
      (t[14] = p),
      (t[15] = l.status),
      (t[16] = d.src),
      (t[17] = b))
    : (b = t[17]);
  let x;
  t[18] !== n.id ||
  t[19] !== n.name ||
  t[20] !== l.displayedSrc ||
  t[21] !== l.status ||
  t[22] !== d.src
    ? ((x =
        d.src != null && l.status === `loading` && l.displayedSrc == null
          ? (0, Q.jsx)(`span`, {
              "aria-hidden": !0,
              className: `size-6 shrink-0 rounded-full bg-surface-elevated-secondary`,
            })
          : (0, Q.jsx)(St, {
              alt: ``,
              colorKey: n.id,
              name: n.name,
              src: l.displayedSrc,
              size: `sm`,
            })),
      (t[18] = n.id),
      (t[19] = n.name),
      (t[20] = l.displayedSrc),
      (t[21] = l.status),
      (t[22] = d.src),
      (t[23] = x))
    : (x = t[23]);
  let S;
  return (
    t[24] !== b || t[25] !== x || t[26] !== _ || t[27] !== y
      ? ((S = (0, Q.jsxs)(`span`, {
          className: _,
          style: y,
          children: [b, x],
        })),
        (t[24] = b),
        (t[25] = x),
        (t[26] = _),
        (t[27] = y),
        (t[28] = S))
      : (S = t[28]),
    S
  );
}
var Xr, Zr, Q, Qr;
function $r() {
  return ($r = e(() => {
    ((Xr = je()),
      z(),
      (Zr = q()),
      E(),
      nt(),
      Ze(),
      De(),
      N(),
      c(),
      (Q = Y()),
      (Qr = 4));
  }))();
}
var ei, ti, ni, ri;
function ii() {
  return (ii = e(() => {
    (rr(),
      (ei = t(x(), 1)),
      se(),
      xe(),
      y(),
      K(),
      sn(),
      (ti = l(
        p,
        (e) => ({
          session: null,
          state: null,
          initialized: !1,
          participants: void 0,
          error: null,
          ownerMultiplayerDisabled: !1,
        }),
        (e, { get: t, set: n, scope: r }) => {
          let i = t(ye),
            a = t(le),
            o = t(Ne);
          if (
            (n({
              session: null,
              state: null,
              initialized: !1,
              participants: void 0,
              error: null,
              ownerMultiplayerDisabled: !1,
            }),
            o.status !== `allowed` ||
              i == null ||
              a == null ||
              !(`accountId` in o) ||
              o.accountId !== a)
          )
            return;
          let s = !1,
            c = () => {
              n({ ...l.getSnapshot(), ownerMultiplayerDisabled: s });
            },
            l = new nr({
              documentId: e,
              open: (t) =>
                ln(r, e, { userId: i, accountId: a }, t, () => {
                  ((s = !0), c());
                }),
              onCloseError: (e) => {
                ve.warning(`Failed to close the multiplayer document`, {
                  safe: {},
                  sensitive: { error: e },
                });
              },
            }),
            u = l.subscribe(c);
          return (
            l.connect(),
            () => {
              (u(), l.disconnect());
            }
          );
        },
        { autoDispose: !0 },
      )),
      (ni = l(
        p,
        (e) => void 0,
        (e, { set: t }) => {
          if (e != null)
            return (
              t(e.editor.snapshot().document?.ast.attrs?.theme),
              e.subscribeToEditorChanges((e) => {
                t(e.documentAttributes?.theme);
              })
            );
        },
        { autoDispose: !0, isEqual: ei.default },
      )),
      (ri = D(p, (e, { get: t }) => t(ti, e).participants)));
  }))();
}
function ai(e) {
  let t = (0, fi.c)(28),
    {
      appearance: n,
      debugControl: r,
      documentId: i,
      onShare: a,
      session: o,
    } = e,
    s = ee(),
    c = Re(le),
    l = Re(ye),
    u = Re(Te),
    f = Re(Ae),
    { nameAtLogin: p, profilePictureUrlAtLogin: m } = d(),
    h;
  t[0] !== c || t[1] !== l
    ? ((h = { accountId: c, userId: l }), (t[0] = c), (t[1] = l), (t[2] = h))
    : (h = t[2]);
  let { data: g } = re(ct, h),
    _;
  t[3] === o
    ? (_ = t[4])
    : ((_ = (e) => o?.subscribeToParticipants(e) ?? di),
      (t[3] = o),
      (t[4] = _));
  let v;
  t[5] !== o?.participants || t[6] !== o?.signal
    ? ((v = () => (o?.signal.aborted ? void 0 : o?.participants)),
      (t[5] = o?.participants),
      (t[6] = o?.signal),
      (t[7] = v))
    : (v = t[7]);
  let y;
  t[8] !== _ || t[9] !== v
    ? ((y = { subscribe: _, getSnapshot: v }),
      (t[8] = _),
      (t[9] = v),
      (t[10] = y))
    : (y = t[10]);
  let b = y,
    x = (0, pi.useSyncExternalStore)(b.subscribe, b.getSnapshot, b.getSnapshot),
    S = re(o == null && i != null ? ri : null, i ?? ``),
    C = o == null ? S : x,
    {
      data: w,
      error: T,
      isLoading: E,
    } = re(i == null ? null : Ur, i ?? ``) ?? {},
    {
      data: D,
      error: O,
      isLoading: k,
    } = re(i == null ? null : Wr, i ?? ``) ?? {},
    { data: A } = re(i == null ? null : Gr, i ?? ``) ?? {},
    j = null;
  f.status === `loaded` && (j = f.structure === `personal` ? l : u);
  let M = g == null ? m : g.picture,
    N = [T, O].some(ui),
    P = N ? void 0 : w,
    F = N ? void 0 : D,
    I = new Map();
  if (P != null)
    for (let e of [P.viewer, P.owner])
      I.set(e.principal.principal_id, {
        id: e.principal.principal_id,
        name: e.display_name || e.email || ``,
        profilePictureUrl: e.avatar_url,
      });
  for (let e of F?.collaborators ?? [])
    e.principal.principal_type === `user` &&
      I.set(e.principal.principal_id, {
        id: e.principal.principal_id,
        name: e.display_name || e.email || ``,
        profilePictureUrl: e.avatar_url,
      });
  let L;
  t[11] === C
    ? (L = t[12])
    : ((L = new Set(C?.filter(li).map(ci))), (t[11] = C), (t[12] = L));
  let R = L;
  for (let e of C ?? [])
    R.has(e.userId) &&
      !I.has(e.userId) &&
      I.set(e.userId, {
        id: e.userId,
        name: e.displayName,
        profilePictureUrl: e.profilePictureUrl,
      });
  j != null &&
    !I.has(j) &&
    I.set(j, { id: j, name: g?.name ?? p ?? ``, profilePictureUrl: M });
  let z = new Map(C?.map(si)),
    B = [...I.values()].map((e) => {
      let t = z.get(e.id),
        n = e.id === j,
        r =
          t?.displayName ||
          (n ? (g?.name ?? p) : void 0) ||
          e.name ||
          s.formatMessage({
            id: `multiplayer.participants.unknown`,
            defaultMessage: `Participant`,
            description: `Fallback name for someone with access to a shared Library note whose display name is unavailable`,
          });
      return {
        ...e,
        name: r,
        label: n
          ? s.formatMessage(
              {
                id: `multiplayer.participants.self`,
                defaultMessage: `{name} (you)`,
                description: `Tooltip for the current user's avatar in a shared Library note. Name is the user's display name`,
              },
              { name: r },
            )
          : r,
        profilePictureUrl:
          t?.profilePictureUrl ?? (n ? M : void 0) ?? e.profilePictureUrl,
        isActive: R.has(e.id),
      };
    }),
    V;
  (t[13] === R
    ? (V = t[14])
    : ((V = (e, t) => Number(R.has(t.id)) - Number(R.has(e.id))),
      (t[13] = R),
      (t[14] = V)),
    B.sort(V));
  let H = E || k,
    U;
  t[15] !== A?.requests ||
  t[16] !== f ||
  t[17] !== N ||
  t[18] !== j ||
  t[19] !== P
    ? ((U =
        !N &&
        f.status === `loaded` &&
        f.structure === `workspace` &&
        P?.capabilities?.can_manage_access_requests === !0 &&
        P.owner.principal.principal_id === j &&
        A?.requests.some(oi)),
      (t[15] = A?.requests),
      (t[16] = f),
      (t[17] = N),
      (t[18] = j),
      (t[19] = P),
      (t[20] = U))
    : (U = t[20]);
  let te;
  return (
    t[21] !== n ||
    t[22] !== B ||
    t[23] !== r ||
    t[24] !== a ||
    t[25] !== H ||
    t[26] !== U
      ? ((te = (0, mi.jsx)(qr, {
          appearance: n,
          collaborators: B,
          debugControl: r,
          isLoading: H,
          onShare: a,
          hasPendingAccessRequests: U,
        })),
        (t[21] = n),
        (t[22] = B),
        (t[23] = r),
        (t[24] = a),
        (t[25] = H),
        (t[26] = U),
        (t[27] = te))
      : (te = t[27]),
    te
  );
}
function oi(e) {
  return mn(e).length > 0;
}
function si(e) {
  return [e.userId, e];
}
function ci(e) {
  return e.userId;
}
function li(e) {
  return e.isSelf || !e.isIdle;
}
function ui(e) {
  return (
    e instanceof ge &&
    e.errorKind !== `network` &&
    (e.status === 403 || e.status === 404)
  );
}
function di() {}
var fi, pi, mi;
function hi() {
  return (hi = e(() => {
    ((fi = je()),
      se(),
      (pi = q()),
      E(),
      xe(),
      A(),
      st(),
      fn(),
      Kr(),
      fe(),
      $r(),
      ii(),
      (mi = Y()));
  }))();
}
function gi(e) {
  let t = (0, bi.c)(88),
    {
      appearance: n,
      autoFocus: r,
      documentId: i,
      notice: a,
      onDownloaded: o,
      onShare: s,
      ownerDisabledFallback: c,
      prepareImageUpload: l,
      render: d,
      saving: f,
      session: p,
      themeInMenu: m,
      title: h,
    } = e,
    g = ee(),
    _;
  t[0] === g
    ? (_ = t[1])
    : ((_ = g.formatMessage({
        id: `multiplayer.saving`,
        defaultMessage: `Saving`,
        description: `Tooltip and accessible label for the spinner beside a shared Library note title while waiting for the server to acknowledge the current edits`,
      })),
      (t[0] = g),
      (t[1] = _));
  let v = _,
    y = re(p == null && i != null ? ti : null, i ?? ``),
    b = (0, xi.useSyncExternalStore)(
      p == null ? vi : p.subscribeState,
      p == null ? yi : p.getSnapshot,
      yi,
    ),
    x = p ?? y?.session,
    S = (p == null ? y?.state : b) ?? null,
    C = p?.initialized ?? y?.initialized ?? !1,
    T = y?.error,
    E = re(C ? ni : null, x ?? null),
    D = ft(),
    O = lt(D) === `dark`,
    k = C ? rn(E ?? void 0) : void 0,
    A = k == null ? void 0 : Nr(k, O),
    j = A?.[`--color-surface`] == null ? void 0 : A;
  (0, xi.useEffect)(() => {
    k != null && Pr(k);
  }, [k]);
  let M;
  t[2] !== p || t[3] !== y
    ? ((M = (e) => {
        p == null
          ? y?.reportActivity?.(e)
          : e.isTrusted &&
            document.visibilityState !== `hidden` &&
            p.reportActivity();
      }),
      (t[2] = p),
      (t[3] = y),
      (t[4] = M))
    : (M = t[4]);
  let N = M,
    [P, F] = (0, xi.useState)(!1),
    I = (0, xi.useRef)(null),
    L;
  t[5] !== C || t[6] !== S
    ? ((L = ar(S, C)), (t[5] = C), (t[6] = S), (t[7] = L))
    : (L = t[7]);
  let R = L,
    z = R === `editable`,
    B;
  t[8] !== C || t[9] !== x?.editor
    ? ((B = C && x?.editor.snapshot().document != null),
      (t[8] = C),
      (t[9] = x?.editor),
      (t[10] = B))
    : (B = t[10]);
  let V = B,
    H;
  t[11] !== p || t[12] !== y
    ? ((H = () => {
        (F(!1), p == null ? y?.retry?.() : p.retry());
      }),
      (t[11] = p),
      (t[12] = y),
      (t[13] = H))
    : (H = t[13]);
  let ne = H;
  if (y?.ownerMultiplayerDisabled && !C && c != null) return c;
  let W = a;
  if (R === `unsupported`) {
    let e;
    t[14] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(w, {
          id: `multiplayer.schemaIncompatible`,
          defaultMessage: `This document uses a newer editor. Reload to continue`,
          description: `A shared Library note contains content this version of the editor cannot safely edit. The document is preserved and editing is paused until the app reloads`,
        })),
        (t[14] = e))
      : (e = t[14]);
    let n;
    (t[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, $.jsx)(pt, {
          content: e,
          onPrimaryCtaClick: _i,
          primaryCtaText: (0, $.jsx)(w, {
            id: `multiplayer.reload`,
            defaultMessage: `Reload`,
            description: `Button that reloads the app to open a shared Library note with a newer editor`,
          }),
          type: `warning`,
        })),
        (t[15] = n))
      : (n = t[15]),
      (W = n));
  } else if (a == null && (T != null || S?.error != null || P)) {
    let e;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(w, {
          id: `multiplayer.syncError`,
          defaultMessage: `Couldn’t sync this document. Try again to reconnect`,
          description: `Error in a shared Library note when opening or synchronizing fails. The user can retry without replacing the shared document`,
        })),
        (t[16] = e))
      : (e = t[16]);
    let n;
    t[17] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, $.jsx)(w, {
          id: `multiplayer.retry`,
          defaultMessage: `Try again`,
          description: `Button to retry opening or reconnecting a shared Library note`,
        })),
        (t[17] = n))
      : (n = t[17]);
    let r;
    (t[18] === ne
      ? (r = t[19])
      : ((r = (0, $.jsx)(pt, {
          content: e,
          onPrimaryCtaClick: ne,
          primaryCtaText: n,
          role: `alert`,
          type: `error`,
        })),
        (t[18] = ne),
        (t[19] = r)),
      (W = r));
  }
  if (W != null && W !== a) {
    let e;
    (t[20] === W
      ? (e = t[21])
      : ((e = (0, $.jsx)(`div`, { className: `px-toolbar py-3`, children: W })),
        (t[20] = W),
        (t[21] = e)),
      (W = e));
  }
  let ie;
  if (V && x != null) {
    let e = j != null,
      n;
    t[22] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = () => F(!0)), (t[22] = n))
      : (n = t[22]);
    let a;
    (t[23] !== r || t[24] !== i || t[25] !== l || t[26] !== x || t[27] !== e
      ? ((a = (0, $.jsx)(Sr, {
          ref: I,
          autoFocus: r,
          documentId: i,
          prepareImageUpload: l,
          session: x,
          themed: e,
          onEditRejected: n,
        })),
        (t[23] = r),
        (t[24] = i),
        (t[25] = l),
        (t[26] = x),
        (t[27] = e),
        (t[28] = a))
      : (a = t[28]),
      (ie = a));
  } else if (W == null) {
    let e;
    (t[29] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(tt, {})), (t[29] = e))
      : (e = t[29]),
      (ie = e));
  }
  let K =
      x != null && k != null
        ? (0, $.jsx)(Rr, {
            dark: O,
            disabled: !z,
            inline: m,
            onEditRejected: () => F(!0),
            session: x,
            theme: k,
          })
        : null,
    q;
  t[30] !== z || t[31] !== m
    ? ((q = z
        ? (0, $.jsx)(Ar, {
            inline: m,
            onUpload: () => I.current?.uploadImage(),
            onDraw: () => I.current?.drawImage(),
          })
        : null),
      (t[30] = z),
      (t[31] = m),
      (t[32] = q))
    : (q = t[32]);
  let J = q,
    Y;
  t[33] !== n || t[34] !== z || t[35] !== x || t[36] !== S?.history
    ? ((Y =
        n === `viewer`
          ? (0, $.jsx)(ke, {
              canUndo: S?.history.canUndo ?? !1,
              canRedo: S?.history.canRedo ?? !1,
              disabled: !z,
              onUndo: () => {
                x != null && kt(x, !1);
              },
              onRedo: () => {
                x != null && kt(x, !0);
              },
            })
          : null),
      (t[33] = n),
      (t[34] = z),
      (t[35] = x),
      (t[36] = S?.history),
      (t[37] = Y))
    : (Y = t[37]);
  let oe;
  t[38] !== x || t[39] !== S
    ? ((oe =
        x?.debugCapture == null
          ? null
          : (0, $.jsx)(
              lr,
              { capture: x.debugCapture, state: S },
              x.debugCapture.sessionId,
            )),
      (t[38] = x),
      (t[39] = S),
      (t[40] = oe))
    : (oe = t[40]);
  let se;
  t[41] !== n || t[42] !== i || t[43] !== s || t[44] !== p || t[45] !== oe
    ? ((se = (0, $.jsx)(ai, {
        appearance: n,
        debugControl: oe,
        documentId: i,
        onShare: s,
        session: p,
      })),
      (t[41] = n),
      (t[42] = i),
      (t[43] = s),
      (t[44] = p),
      (t[45] = oe),
      (t[46] = se))
    : (se = t[46]);
  let ce;
  t[47] === S
    ? (ce = t[48])
    : ((ce =
        S?.synchronized && !S.canEdit
          ? (0, $.jsx)(`span`, {
              className: `truncate text-xs text-secondary`,
              "data-viewer-header-collapsible": !0,
              role: `status`,
              children: (0, $.jsx)(w, {
                id: `multiplayer.readOnly`,
                defaultMessage: `View only`,
                description: `Status indicating that the current user can read this shared Library note but cannot edit it`,
              }),
            })
          : null),
      (t[47] = S),
      (t[48] = ce));
  let le;
  t[49] !== se || t[50] !== ce
    ? ((le = (0, $.jsxs)($.Fragment, { children: [se, ce] })),
      (t[49] = se),
      (t[50] = ce),
      (t[51] = le))
    : (le = t[51]);
  let ue;
  t[52] !== n ||
  t[53] !== z ||
  t[54] !== J ||
  t[55] !== x ||
  t[56] !== S?.history ||
  t[57] !== K ||
  t[58] !== m
    ? ((ue =
        n === `viewer`
          ? null
          : (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(G.Item, {
                  leftIcon: (0, $.jsx)(ae, {}),
                  disabled: !z || !S?.history.canUndo,
                  onSelect: () => {
                    x != null && kt(x, !1);
                  },
                  children: (0, $.jsx)(w, {
                    id: `multiplayer.undo`,
                    defaultMessage: `Undo last edit`,
                    description: `Menu action to undo your last edit in a shared Library note while preserving other collaborators' edits`,
                  }),
                }),
                (0, $.jsx)(G.Item, {
                  leftIcon: (0, $.jsx)(Se, {}),
                  disabled: !z || !S?.history.canRedo,
                  onSelect: () => {
                    x != null && kt(x, !0);
                  },
                  children: (0, $.jsx)(w, {
                    id: `multiplayer.redo`,
                    defaultMessage: `Redo last edit`,
                    description: `Menu action to redo your last undone edit in a shared Library note`,
                  }),
                }),
                m && K,
                m && J,
                (0, $.jsx)(G.Separator, {}),
              ],
            })),
      (t[52] = n),
      (t[53] = z),
      (t[54] = J),
      (t[55] = x),
      (t[56] = S?.history),
      (t[57] = K),
      (t[58] = m),
      (t[59] = ue))
    : (ue = t[59]);
  let de;
  t[60] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((de = (0, $.jsx)(pe, {})), (t[60] = de))
    : (de = t[60]);
  let fe = !V,
    me;
  t[61] !== o || t[62] !== x?.editor || t[63] !== h
    ? ((me = () => {
        let e = x?.editor.snapshot().document;
        if (e != null) {
          let t = Ue({ isMultiplayerImageSupportEnabled: !0 }),
            n = h.replaceAll(`/`, `-`).replaceAll(`\\`, `-`);
          ($e(
            new Blob([t.serialize(t.schema().nodeFromJSON(e.ast))], {
              type: `text/markdown;charset=utf-8`,
            }),
            n.toLowerCase().endsWith(`.md`) ? n : `${n}.md`,
          ),
            o?.());
        }
      }),
      (t[61] = o),
      (t[62] = x?.editor),
      (t[63] = h),
      (t[64] = me))
    : (me = t[64]);
  let he;
  t[65] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((he = (0, $.jsx)(w, {
        id: `multiplayer.download`,
        defaultMessage: `Download note`,
        description: `Menu action to download the current shared Library note as Markdown`,
      })),
      (t[65] = he))
    : (he = t[65]);
  let ge;
  t[66] !== fe || t[67] !== me
    ? ((ge = (0, $.jsx)(G.Item, {
        leftIcon: de,
        disabled: fe,
        onSelect: me,
        children: he,
      })),
      (t[66] = fe),
      (t[67] = me),
      (t[68] = ge))
    : (ge = t[68]);
  let _e;
  t[69] !== ue || t[70] !== ge
    ? ((_e = (0, $.jsxs)($.Fragment, { children: [ue, ge] })),
      (t[69] = ue),
      (t[70] = ge),
      (t[71] = _e))
    : (_e = t[71]);
  let ve;
  t[72] !== J || t[73] !== K || t[74] !== m
    ? ((ve =
        !m && (K != null || J != null)
          ? (0, $.jsxs)($.Fragment, { children: [K, J] })
          : null),
      (t[72] = J),
      (t[73] = K),
      (t[74] = m),
      (t[75] = ve))
    : (ve = t[75]);
  let ye;
  t[76] !== ie || t[77] !== W
    ? ((ye = (0, $.jsxs)(`div`, {
        className: `flex h-full min-h-0 flex-col`,
        children: [W, ie],
      })),
      (t[76] = ie),
      (t[77] = W),
      (t[78] = ye))
    : (ye = t[78]);
  let be;
  t[79] !== i || t[80] !== f || t[81] !== v || t[82] !== S
    ? ((be =
        f || (i != null && S?.canEdit && !S.localEditsSynced)
          ? (0, $.jsx)(U, {
              tooltipContent: v,
              children: (0, $.jsx)(`span`, {
                "aria-label": v,
                className: `inline-flex shrink-0 text-tertiary select-none`,
                role: `status`,
                children: (0, $.jsx)(u, { as: `span`, Icon: te }),
              }),
            })
          : null),
      (t[79] = i),
      (t[80] = f),
      (t[81] = v),
      (t[82] = S),
      (t[83] = be))
    : (be = t[83]);
  let xe = d({
      historyControls: Y,
      sharingControls: le,
      menuItems: _e,
      editingControls: ve,
      content: ye,
      isLoading: !V && W == null,
      themeStyle: j,
      title: bt(h),
      status: be,
    }),
    Ce;
  return (
    t[84] !== N || t[85] !== xe || t[86] !== j
      ? ((Ce = (0, $.jsx)(`div`, {
          className: `h-full min-h-0`,
          style: j,
          onKeyDownCapture: N,
          onPointerDownCapture: N,
          onPointerMoveCapture: N,
          onWheelCapture: N,
          children: xe,
        })),
        (t[84] = N),
        (t[85] = xe),
        (t[86] = j),
        (t[87] = Ce))
      : (Ce = t[87]),
    Ce
  );
}
function _i() {
  return window.location.reload();
}
function vi() {
  return () => void 0;
}
function yi() {
  return null;
}
var bi, xi, $;
function Si() {
  return (Si = e(() => {
    ((bi = je()),
      cn(),
      He(),
      ht(),
      Vt(),
      cr(),
      se(),
      (xi = q()),
      E(),
      ut(),
      De(),
      Pe(),
      v(),
      N(),
      gt(),
      it(),
      c(),
      mr(),
      kr(),
      Mr(),
      Br(),
      Lr(),
      hi(),
      ii(),
      ($ = Y()));
  }))();
}
export { Si as n, gi as t };
//# sourceMappingURL=document-e5cafde143b8.js.map
