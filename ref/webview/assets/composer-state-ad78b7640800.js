import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import { Lun as n } from "./app-shared-122c56612a72.js";
import { n as r, t as i } from "./sketch-df4e03bdab5b.js";
function a(e, t) {
  let n = e().composerId,
    i = new Map(),
    a = [],
    s = new Set(),
    c = [],
    l = !1,
    u,
    d = { active: null, confirmingDiscard: !1, transition: null },
    f = () => !l && e().composerId === n,
    p = (e) => {
      ((d = { ...d, ...e }), s.forEach((e) => e()));
    },
    m = (e) => {
      ((e.openOptions = {}),
        e.editor.pointerCancel(),
        e.editor.discardPendingTextEdit(),
        i.delete(e.id));
      let t = a.indexOf(e);
      t !== -1 && a.splice(t, 1);
    },
    h = () => {
      ((u = void 0), p({ active: a.at(-1) ?? null, confirmingDiscard: !1 }));
    };
  function g(e) {
    d.transition === e &&
      (URL.revokeObjectURL(e.imageUrl), p({ transition: null }));
  }
  let _ = t.subscribe((e) => {
    c = e;
    let t = !1;
    d.transition != null &&
      !c.includes(d.transition.targetUploadId) &&
      g(d.transition);
    for (let e of i.values())
      e.saving == null &&
        e.uploadId != null &&
        !c.includes(e.uploadId) &&
        ((t ||= d.active === e), e.undoRetentionCount === 0 && m(e));
    t && h();
  });
  function v(n = {}) {
    let o = e();
    if (!f() || !o.canOpenSketch || d.active != null) return !1;
    let s = a.at(-1);
    return (
      s == null
        ? ((s = {
            id: crypto.randomUUID(),
            editor: r({
              style: { color: o.isDarkMode ? `#ffffff` : `#000000` },
            }),
            uploadId: null,
            fileName: null,
            savedDocument: null,
            saving: null,
            undoRetentionCount: 0,
            openOptions: { ...n },
          }),
          i.set(s.id, s),
          a.push(s))
        : (s.openOptions = { ...n }),
      d.transition != null && g(d.transition),
      p({ active: s, confirmingDiscard: !1 }),
      t.track(`opened`),
      !0
    );
  }
  function y(n) {
    if (!f() || !e().canEditSketch || !c.includes(n)) return !1;
    let r = Array.from(i.values()).find((e) => e.uploadId === n);
    return r == null || r.saving != null
      ? !1
      : (d.transition != null && g(d.transition),
        p({ active: r, confirmingDiscard: !1 }),
        t.track(`reopened`),
        !0);
  }
  function b(e) {
    let t = Array.from(i.values()).find((t) => t.uploadId === e);
    if (t == null || t.saving != null || !c.includes(e)) return;
    t.undoRetentionCount += 1;
    let n = t.id;
    return () => {
      let t = i.get(n);
      t != null &&
        (--t.undoRetentionCount,
        t.undoRetentionCount === 0 && !c.includes(e) && m(t));
    };
  }
  function x() {
    let e = d.active;
    e != null &&
      e.saving == null &&
      (e.savedDocument == null
        ? m(e)
        : ((e.openOptions = {}), e.editor.replaceDocument(e.savedDocument)),
      h());
  }
  function S(e) {
    let t = d.active;
    if (!f() || t == null || t.saving != null) return;
    let { effectiveDocument: n, hasActiveGesture: r } = t.editor.getSnapshot();
    r ||
    (t.savedDocument == null
      ? n.objects.length > 0
      : !(0, o.default)(n, t.savedDocument))
      ? ((u = e), p({ confirmingDiscard: !0 }))
      : x();
  }
  async function C(n) {
    let r = d.active,
      i = e();
    if (
      !f() ||
      r == null ||
      r.saving != null ||
      r.editor.getSnapshot().hasActiveGesture ||
      !i.canEditSketch ||
      (r.uploadId == null && !i.canOpenSketch)
    )
      return;
    r.editor.commitPendingTextEdit();
    let s = r.editor.getSnapshot().document;
    if (s.objects.length === 0) return;
    if (r.savedDocument != null && (0, o.default)(s, r.savedDocument)) {
      (r.editor.replaceDocument(s), h());
      return;
    }
    let l = new AbortController();
    ((r.saving = l), p({ confirmingDiscard: !1 }));
    let u = null,
      _ = null,
      v = !1,
      y = null,
      b = (e) => {
        v ||
          ((v = !0),
          f() &&
            (e !== `success` &&
              d.transition?.targetUploadId === u &&
              g(d.transition),
            (r.saving = null),
            e === `success` && u != null
              ? ((_ = u),
                (r.uploadId = u),
                (r.savedDocument = s),
                t.track(`saveCompleted`))
              : e === `canceled`
                ? m(r)
                : (r.uploadId == null && !a.includes(r) && a.push(r),
                  d.active ?? p({ active: r })),
            p({})));
      };
    try {
      let o = await r.editor.export({
        backgroundColor: i.isDarkMode ? `#212121` : `#ffffff`,
        padding: 36,
        scale: 1,
        mimeType: `image/png`,
      });
      if (!f() || l.signal.aborted) return;
      let s = e();
      if (!s.canEditSketch || (r.uploadId == null && !s.canOpenSketch)) {
        b(`blocked`);
        return;
      }
      if (o.kind !== `success`) {
        b(`error`);
        return;
      }
      if (n != null) {
        let e = null;
        try {
          e = URL.createObjectURL(o.blob);
          let t = new Image();
          t.src = e;
          let r = t.decode(),
            i = await new Promise((e) => {
              let t = (t) => {
                  (window.clearTimeout(i),
                    l.signal.removeEventListener(`abort`, n),
                    e(t));
                },
                n = () => t(!1),
                i = window.setTimeout(n, 150);
              (l.signal.addEventListener(`abort`, n, { once: !0 }),
                r.then(() => t(!0), n));
            });
          if (!f() || l.signal.aborted) return;
          let a = i ? n(o.bounds) : null;
          a != null &&
            a.width > 0 &&
            a.height > 0 &&
            ((y = { source: a, imageUrl: e }), (e = null));
        } catch {
        } finally {
          e != null && URL.revokeObjectURL(e);
        }
      }
      if (!f() || l.signal.aborted) return;
      let c = r.fileName ?? t.createFileName();
      await t.save(new File([o.blob], c, { type: `image/png` }), {
        id: r.id,
        replaceUploadId: r.uploadId,
        signal: l.signal,
        isAvailable: () => {
          let t = e();
          return (
            f() &&
            t.canEditSketch &&
            (r.uploadId != null || u != null || t.canOpenSketch)
          );
        },
        onQueued: (e) => {
          if (((u = e), !f())) {
            l.abort();
            return;
          }
          r.fileName = c;
          let t = a.indexOf(r);
          (t !== -1 && a.splice(t, 1),
            d.active === r && h(),
            y != null &&
              (d.transition != null && g(d.transition),
              p({ transition: { ...y, targetUploadId: e } }),
              (y = null)));
          let n = r.openOptions.onSave;
          ((r.openOptions.onSave = void 0), n?.());
        },
        onComplete: b,
      });
    } catch {
      v || b(l.signal.aborted ? `canceled` : `error`);
    } finally {
      (y != null && URL.revokeObjectURL(y.imageUrl),
        (r.saving = null),
        f() && p({}));
    }
    if (_ != null) {
      let { onUploadComplete: e, isRequestCurrent: t } = r.openOptions;
      ((r.openOptions.onUploadComplete = void 0),
        (r.openOptions.isRequestCurrent = void 0),
        f() && !l.signal.aborted && c.includes(_) && (t?.() ?? !0) && e?.(_));
    }
  }
  return {
    subscribe: (e) => (
      s.add(e),
      () => {
        s.delete(e);
      }
    ),
    getSnapshot: () => d,
    openNew: v,
    openAttachment: y,
    retainAttachmentForUndo: b,
    requestClose: S,
    discard: x,
    keepEditing: () => {
      let e = u;
      ((u = void 0), p({ confirmingDiscard: !1 }), e?.());
    },
    save: C,
    completeTransition: g,
    dispose: () => {
      ((l = !0),
        (u = void 0),
        _(),
        s.clear(),
        d.transition != null && g(d.transition));
      for (let e of i.values()) (e.saving?.abort(), m(e));
    },
  };
}
var o;
function s() {
  return (s = e(() => {
    (i(), (o = t(n(), 1)));
  }))();
}
s();
export { a as createSketchComposerState };
//# sourceMappingURL=composer-state-ad78b7640800.js.map
