import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  $x as r,
  $yt as i,
  Abt as a,
  Apt as o,
  B7t as s,
  BGt as c,
  BPt as l,
  C$ as u,
  Czt as d,
  D$ as f,
  Dqt as p,
  Dv as m,
  Edn as h,
  Ev as g,
  F4 as _,
  F7t as v,
  Fct as y,
  Fdt as b,
  Fut as x,
  GJt as S,
  GS as C,
  Gx as w,
  HL as T,
  HMt as E,
  Hdn as D,
  Iut as ee,
  Jbt as te,
  K4 as ne,
  K4t as re,
  KJt as O,
  KS as ie,
  Kbt as k,
  Kdn as A,
  Kx as ae,
  LE as oe,
  LSt as j,
  Lbt as M,
  Ldn as N,
  M$ as se,
  ME as ce,
  MKt as P,
  N4 as F,
  Ndn as I,
  Nin as le,
  Odn as L,
  Oin as R,
  P$ as z,
  P7t as ue,
  PE as B,
  Pbt as de,
  Pct as V,
  Pdt as fe,
  Put as pe,
  QFt as me,
  QT as H,
  Qcn as U,
  RE as he,
  Rdn as W,
  Rin as ge,
  S1 as _e,
  Sdn as ve,
  Tdn as G,
  US as ye,
  Ux as be,
  Uyt as xe,
  WMt as Se,
  WS as Ce,
  X4 as we,
  XT as Te,
  Y5t as K,
  YS as q,
  Ybt as Ee,
  ZFt as J,
  ZRt as De,
  ZS as Oe,
  ZVt as ke,
  _7t as Ae,
  _E as Y,
  _dn as X,
  _tt as je,
  aK as Me,
  ax as Ne,
  axt as Pe,
  cC as Fe,
  cfn as Ie,
  cot as Le,
  dK as Re,
  dlt as ze,
  eC as Be,
  eHt as Ve,
  eln as He,
  ex as Ue,
  f7t as We,
  hE as Ge,
  hdt as Ke,
  jpt as qe,
  kpt as Je,
  kqt as Ye,
  lot as Xe,
  m7t as Ze,
  mDt as Qe,
  ndn as $e,
  oC as et,
  oK as tt,
  ox as nt,
  pC as rt,
  pDt as it,
  q4 as at,
  qpt as ot,
  rK as st,
  sfn as ct,
  t7t as lt,
  t8 as ut,
  tC as dt,
  tHt as ft,
  tdn as pt,
  uK as mt,
  udn as ht,
  ult as gt,
  uxt as _t,
  vYt as vt,
  vtt as yt,
  wdt as bt,
  x1 as xt,
  x6 as St,
  xzt as Ct,
  y$ as wt,
  y7t as Tt,
  zPt as Et,
  zdt as Dt,
} from "./app-shared-122c56612a72.js";
import {
  $In as Ot,
  $d as kt,
  $qt as At,
  Ggn as jt,
  JO as Mt,
  Kkn as Nt,
  OOn as Pt,
  QIn as Ft,
  Qqt as It,
  S2t as Lt,
  TQt as Rt,
  Ucn as zt,
  Wxn as Bt,
  YO as Vt,
  aE as Ht,
  bcn as Ut,
  e_n as Wt,
  ef as Gt,
  eyn as Kt,
  fGt as qt,
  iAn as Jt,
  ign as Yt,
  jcn as Xt,
  kOn as Zt,
  oE as Qt,
  pGt as $t,
  rgn as en,
  tyn as tn,
  w2t as nn,
  x2t as rn,
  zQt as an,
  zkn as on,
} from "./app-initial-69cd8dbddec5.js";
import {
  Dp as sn,
  Ep as cn,
  Op as ln,
  bp as un,
  ec as dn,
  gh as fn,
  mh as pn,
  ph as mn,
  tc as hn,
  wp as gn,
  xp as _n,
} from "./app-primary-1a9a7a89414a.js";
import {
  a as vn,
  t as yn,
} from "./PopcornManualEditHeaderControls-1f0616bc3159.js";
import { o as bn, t as xn } from "./appgen-access-e71011dbf77a.js";
import { n as Sn, t as Cn } from "./open-appgen-share-dialog-176bb438259c.js";
import {
  o as wn,
  t as Tn,
} from "./artifact-annotation-batch-controls-97361ca4b4b6.js";
import { n as En, t as Dn } from "./annotation-mode-icon-775f8ddb5895.js";
async function On(e) {
  if (!Fn.safeParse(e).success) throw Error(`Invalid Site annotation capture`);
  let t = new DataView(await e.blob.slice(0, 24).arrayBuffer());
  if (
    t.byteLength !== 24 ||
    t.getUint32(0) !== 2303741511 ||
    t.getUint32(4) !== 218765834 ||
    t.getUint32(8) !== 13 ||
    t.getUint32(12) !== 1229472850 ||
    t.getUint32(16) !== e.width ||
    t.getUint32(20) !== e.height
  )
    throw Error(`Invalid Site annotation PNG header`);
}
function kn(e, t, n, r) {
  if (!e.isTrusted || e.source !== t || !n.includes(e.origin)) return null;
  let i = Ln.safeParse(e.data);
  if (!i.success || i.data.sessionId !== r) return null;
  if (i.data.event.type !== `state`) return i.data.event;
  let { annotations: a } = i.data.event;
  if (
    new Set(a.map((e) => e.id)).size !== a.length ||
    a.some((t) => new URL(t.target.url).origin !== e.origin)
  )
    return null;
  let o = 20971520;
  for (let e of a) {
    let t = e.capture?.blob.size ?? 0;
    t > o ? (e.capture = void 0) : (o -= t);
  }
  return i.data.event;
}
function An(e) {
  try {
    let t = new URL(e);
    if (
      t.protocol !== `https:` ||
      t.username ||
      t.password ||
      t.port ||
      !/^[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:chatgpt\.site|chatgpt-team\.site|appgardenapps\.dev|appgardenapps\.com)$/.test(
        t.hostname,
      )
    )
      return [];
    let n = new URL(t);
    return (
      (n.hostname = t.hostname.replace(
        /\.chatgpt-team\.site$/,
        `.chatgpt.site`,
      )),
      [...new Set([t.origin, n.origin])]
    );
  } catch {
    return [];
  }
}
var jn, Mn, Nn, Pn, Fn, In, Ln;
function Rn() {
  return (Rn = e(() => {
    (ht(),
      (jn = `sites-preview-annotations`),
      (Mn = D().min(1).max(128)),
      (Nn = N().min(-1e7).max(1e7)),
      (Pn = N().nonnegative().max(1e7)),
      (Fn = W({
        blob: h(
          (e) =>
            e instanceof Blob &&
            e.type === `image/png` &&
            e.size > 0 &&
            e.size <= 4194304,
        ),
        width: N().int().positive().max(1600),
        height: N().int().positive().max(1600),
      })),
      (In = W({
        id: Mn,
        revision: N()
          .int()
          .positive()
          .max(2 ** 53 - 1),
        text: D().trim().min(1).max(4e3),
        target: W({
          url: A().max(8192),
          selector: D().min(1).max(4e3),
          tagName: D().min(1).max(128),
          text: D().max(2e3),
          bounds: W({ x: Nn, y: Nn, width: Pn, height: Pn }),
          point: W({ x: Nn, y: Nn }).optional(),
          viewport: W({ width: Pn, height: Pn, scrollX: Nn, scrollY: Nn }),
        }),
        capture: Fn.optional(),
      })),
      (Ln = W({
        channel: I(jn),
        version: I(1),
        sessionId: Mn,
        event: L(`type`, [
          W({
            type: I(`state`),
            mode: X([`interact`, `annotate`]),
            annotations: h((e) => Array.isArray(e) && e.length <= 100).pipe(
              ve(In),
            ),
          }),
          W({ type: I(`request-mode`), mode: X([`interact`, `annotate`]) }),
          W({ type: I(`navigation-state`), canGoBack: G(), canGoForward: G() }),
        ]),
      })));
  }))();
}
function zn({
  scope: e,
  composerScope: t,
  conversationId: n,
  resource: r,
  cancelPreview: i,
  getComposerAnnotationIds: a,
  isAnnotationConsumed: o,
  removePreviewAnnotation: s,
  onAnnotationAdmitted: c,
  onAnnotationsDetached: l,
  onSendingChange: u,
}) {
  let d = !0,
    f,
    p = () => (t?.value.kind === `local` ? t.get(Rt) : e.get(Ut, n)),
    m = new Map(),
    h = [],
    g = null,
    _ = !1,
    v = `site:${r.projectId}:`,
    y = (e) => `${v}${e}`,
    b = (e) => {
      for (let t of e) m.delete(t.id);
    },
    x = () => {
      (b([...m.values()].map(({ annotation: e }) => e)),
        b(h),
        (h = []),
        (g = null));
    },
    S = (e) =>
      e.localArtifactAnnotationContext?.annotationId?.startsWith(v) ?? !1,
    C = () => {
      (i(), nn(e, n, (e) => e.filter((e) => !S(e))));
    },
    w = (e, t) => {
      let n = f === !0 && !e;
      if ((e !== f && ((f = e), f && ((h = []), (g = null)), u(f)), e)) return;
      let r = new Map(
          t.map((e) => [e.localArtifactAnnotationContext?.annotationId, e]),
        ),
        o = [...a()].filter((e) => !r.has(y(e)));
      l(o, n ? `submit` : `user`);
      let c = [];
      for (let [e, t] of m) {
        let n = r.get(y(e));
        n ? (t.comment = n) : c.push(h.find((t) => t.id === e) ?? t.annotation);
      }
      if (c.length > 0) {
        if ((b(c), m.size === 0)) i();
        else for (let e of c) s(e.id);
      }
      if (!n) {
        let e = new Set(c.map((e) => e.id));
        for (let t of o) e.has(t) || s(t);
      }
    },
    T = async () => {
      _ = !0;
      try {
        for (; d && g && !p(); ) {
          let t = g;
          g = null;
          let i = new Map(),
            a = Math.max(0, ...e.get(rn, n).map((e) => e.position.line));
          for (let e of t) {
            if (g || !d) break;
            if (o(e.id, e.revision)) continue;
            let t = m.get(e.id);
            if (t && t.annotation.revision >= e.revision) {
              i.set(e.id, t);
              continue;
            }
            let n = Vn(e, r, y(e.id), t?.comment.position.line ?? ++a);
            (e.capture &&
              (n.localBrowserScreenshot = await Hn(e.capture, y(e.id))),
              !o(e.id, e.revision) &&
                i.set(e.id, { annotation: e, comment: n }));
          }
          if (!d || p() || g || t !== h) continue;
          let s = new Set([...m.keys(), ...i.keys()].map(y));
          m.clear();
          for (let [e, t] of i) o(e, t.annotation.revision) || m.set(e, t);
          nn(e, n, (e) => [
            ...e.filter(
              (e) =>
                !s.has(e.localArtifactAnnotationContext?.annotationId ?? ``),
            ),
            ...[...m.values()].map(({ comment: e }) => e),
          ]);
          for (let { annotation: e } of m.values()) c(e);
        }
      } finally {
        _ = !1;
      }
    },
    E =
      t?.value.kind === `local`
        ? t.watch((e) => w(e.get(Rt), e.get(rn, n)))
        : e.watch((e) => w(e.get(Ut, n), e.get(rn, n)));
  return {
    reconcile: (e) => {
      p() || ((h = e), (g = h), _ || T());
    },
    discardAll: x,
    cancel: C,
    dispose: () => {
      ((d = !1), (g = null), E());
    },
  };
}
function Bn(e) {
  return e.replace(/[\r\n\u2028\u2029]/g, ` `);
}
function Vn(e, t, n, r) {
  let i = new URL(e.target.url);
  return (
    (i.search = ``),
    (i.hash = ``),
    (i.username = ``),
    (i.password = ``),
    re({
      annotationId: n,
      artifactKind: `site`,
      body: e.text,
      label: gn(e.target),
      line: r,
      path: i.origin + i.pathname,
      title: Bn(t.title ?? i.hostname),
      metadata: {
        target: {
          ...e.target,
          url: i.toString(),
          type: `site-element-selection`,
          projectId: t.projectId,
        },
      },
    })
  );
}
async function Hn(e, t) {
  try {
    return (
      await On(e),
      {
        commentId: t,
        dataUrl: await Dt(e.blob),
        width: e.width,
        height: e.height,
      }
    );
  } catch {
    return;
  }
}
async function Un(e, t, n, r, i) {
  let a = r[0];
  if (!a) return;
  let o = r.map(J).join(`

`),
    s = !1;
  if (e.value.routeKind === `chatgpt-thread`)
    s = await hn(e, {
      conversationId: t,
      commentAttachments: r,
      prompt: o,
      draft: { kind: `preserve` },
      isTemporaryChat: Qe(e.value.search ?? ``),
      selectedModel: e.get(Xt, t),
      submitErrorFallback: e.get(l).formatMessage(en.submitError),
    });
  else {
    let i = {
        conversationId: t,
        hostId: `hostId` in e.value ? (e.value.hostId ?? `local`) : p,
        path: `site:${n}`,
      },
      c = crypto.randomUUID();
    (e.set(st, i, r), tt(e, { ...i, sessionId: c }));
    try {
      ($e.dispatchHostMessage({
        type: `artifact-direct-comment`,
        artifactBatch: { hostId: i.hostId, path: i.path },
        body: o,
        comment: a,
        comments: r,
        conversationId: t,
        sessionId: c,
      }),
        await e.when(({ get: e }) => !e(Me, i)?.isSubmitting),
        (s = e.get(Me, i)?.sessionId === c));
    } finally {
      (Re(e, i), e.set(st, i, []));
    }
  }
  if (s) {
    i();
    let n = new Set(r);
    nn(e, t, (e) => e.filter((e) => !n.has(e)));
  }
}
function Wn() {
  return (Wn = e(() => {
    (vt(),
      me(),
      mt(),
      zt(),
      dn(),
      Yt(),
      it(),
      Lt(),
      an(),
      Et(),
      pt(),
      Ye(),
      Rn());
  }))();
}
function Gn(e = ``) {
  return new Kn(e);
}
var Kn;
function qn() {
  return (qn = e(() => {
    Kn = class {
      scopeKey;
      composerRevisionById = new Map();
      consumedRevisionById = new Map();
      observedRevisionById = new Map();
      presentDocumentIds = new Set();
      snapshotFrame = null;
      constructor(e = ``) {
        this.scopeKey = e;
      }
      resetDocument(e) {
        (e == null || e !== this.snapshotFrame) &&
          (this.presentDocumentIds.clear(),
          e != null && (this.snapshotFrame = e));
      }
      observeSnapshot(e) {
        let t = new Set(e.map((e) => e.id));
        for (let t of e) {
          let e = this.consumedRevisionById.get(t.id);
          e != null && t.revision > e && this.consumedRevisionById.delete(t.id);
        }
        let n = e.filter(
            (e) =>
              !this.observedRevisionById.has(e.id) &&
              !this.isConsumed(e.id, e.revision),
          ).length,
          r = e.filter((e) => {
            let t = this.observedRevisionById.get(e.id);
            return (
              t != null && e.revision > t && !this.isConsumed(e.id, e.revision)
            );
          }).length,
          i = [...this.presentDocumentIds].filter((e) => !t.has(e)),
          a = i.filter(
            (e) => !this.isConsumed(e, this.observedRevisionById.get(e) ?? 0),
          ).length;
        this.detachFromComposer(i, `remote`);
        for (let t of e)
          this.observedRevisionById.set(
            t.id,
            Math.max(t.revision, this.observedRevisionById.get(t.id) ?? 0),
          );
        this.presentDocumentIds.clear();
        for (let e of t) this.presentDocumentIds.add(e);
        let o = [];
        return (
          n > 0 && o.push({ annotationCount: n, changeType: `added` }),
          r > 0 && o.push({ annotationCount: r, changeType: `edited` }),
          a > 0 && o.push({ annotationCount: a, changeType: `removed` }),
          o
        );
      }
      admitToComposer(e) {
        this.isConsumed(e.id, e.revision) ||
          this.composerRevisionById.set(e.id, e.revision);
      }
      discardCurrentBatch() {
        this.detachFromComposer(
          new Set([
            ...this.presentDocumentIds,
            ...this.composerRevisionById.keys(),
          ]),
          `batch-discard`,
        );
      }
      detachFromComposer(e, t) {
        let n = 0;
        for (let r of e) {
          let e = this.composerRevisionById.get(r),
            i = this.observedRevisionById.get(r),
            a = Math.max(e ?? 0, i ?? 0);
          (a > 0 &&
            this.consumedRevisionById.set(
              r,
              Math.max(a, this.consumedRevisionById.get(r) ?? 0),
            ),
            this.composerRevisionById.delete(r) && t === `user` && (n += 1));
        }
        return n > 0 ? { annotationCount: n, changeType: `removed` } : null;
      }
      getComposerAnnotationIds() {
        return new Set(this.composerRevisionById.keys());
      }
      isConsumed(e, t) {
        return (this.consumedRevisionById.get(e) ?? 0) >= t;
      }
    };
  }))();
}
function Jn({
  scope: e,
  composerScope: t,
  wrapper: n,
  conversationId: r,
  resource: i,
  canAnnotate: a = !0,
  hasPendingAnnotations: o = () => !1,
  annotationLifecycle: s = Gn(),
  onAnnotationChange: c = () => {},
  onNavigationChange: l,
  onModeChange: u,
  onReadyChange: d,
  onSendingChange: f = () => {},
}) {
  let p,
    m,
    h = !1,
    g = !1,
    _ = (e, t) => {
      let n = s.detachFromComposer(e, t);
      n && c(n);
    },
    v = () => {},
    y = (e) => {
      g || (e && (!a || r == null)) || ((h = e), u(e), m ? m() : x());
    },
    b = () => {},
    x = () => {
      (p?.(),
        d?.(!1),
        l?.({ canGoBack: !1, canGoForward: !1 }),
        (v = () => {}),
        u(h),
        (m = void 0),
        (b = () => {}));
      let S = Yn(n),
        C = S?.contentWindow;
      if (!S || !C) return;
      s.resetDocument(S);
      let w = S.src,
        T = An(w);
      if (T.length === 0) return;
      let E = crypto.randomUUID(),
        D,
        ee = { canGoBack: !1, canGoForward: !1 },
        te = !1,
        ne = !0,
        re = 1e3,
        O,
        ie = (e) => {
          if (ne)
            for (let t of D ? [D] : T)
              C.postMessage(
                { channel: jn, version: 1, sessionId: E, command: e },
                t,
              );
        },
        k = () => {
          (s.discardCurrentBatch(),
            M?.discardAll(),
            (h = !1),
            u(!1),
            clearTimeout(O),
            D ? ie({ type: `cancel` }) : ((te = !0), j()));
        };
      v = (e) => {
        if (!(!ne || !D || g || h || o())) {
          if (Yn(n) !== S || S.src !== w) {
            x();
            return;
          }
          (e === `back` ? ee.canGoBack : ee.canGoForward) &&
            (ie({ type: e === `back` ? `navigate-back` : `navigate-forward` }),
            C.focus());
        }
      };
      let A = (e) =>
          g || te || (e === `interact` && o()) ? !1 : (y(e === `annotate`), !0),
        ae = (e) => {
          e.key === `Escape` &&
            !e.defaultPrevented &&
            !e.isComposing &&
            h &&
            A(`interact`) &&
            (e.preventDefault(), e.stopPropagation());
        },
        oe = (e) => {
          if (!ne || Yn(n) !== S || S.src !== w) return;
          let t = kn(e, C, D ? [D] : T, E);
          if (t) {
            if (!D) {
              if (
                t.type !== `state` ||
                t.mode !== (h ? `annotate` : `interact`)
              )
                return;
              ((D = e.origin), d?.(!0));
            }
            if (t.type === `navigation-state`) {
              ((ee = { canGoBack: t.canGoBack, canGoForward: t.canGoForward }),
                l?.(ee));
              return;
            }
            if (t.type === `request-mode`) {
              A(t.mode);
              return;
            }
            if (
              t.mode === (h ? `annotate` : `interact`) &&
              (clearTimeout(O), te)
            ) {
              ((te = !1), ie({ type: `cancel` }), h && j());
              return;
            }
            if (!g && h && t.mode === `annotate`) {
              for (let e of s.observeSnapshot(t.annotations)) c(e);
              M?.reconcile(t.annotations);
            }
          }
        },
        j = () => {
          if ((clearTimeout(O), ne)) {
            if (Yn(n) !== S || S.src !== w) {
              x();
              return;
            }
            (ie({ type: `set-mode`, mode: h ? `annotate` : `interact` }),
              (O = setTimeout(j, re)),
              (re = Math.min(re * 2, 5e3)));
          }
        },
        M =
          a && r != null
            ? zn({
                scope: e,
                composerScope: t,
                conversationId: r,
                resource: i,
                cancelPreview: k,
                getComposerAnnotationIds: () => s.getComposerAnnotationIds(),
                isAnnotationConsumed: (e, t) => s.isConsumed(e, t),
                removePreviewAnnotation: (e) =>
                  ie({ type: `remove`, annotationId: e }),
                onAnnotationAdmitted: (e) => s.admitToComposer(e),
                onAnnotationsDetached: _,
                onSendingChange: (e) => {
                  ((g = e), e && ((h = !1), u(!1), m?.()), f(e));
                },
              })
            : null;
      ((b = () => {
        M?.cancel();
      }),
        (m = () => {
          ((re = 1e3), j());
        }),
        window.addEventListener(`message`, oe),
        window.addEventListener(`keydown`, ae));
      let N = () => {
        (s.resetDocument(), x());
      };
      (S.addEventListener(`load`, N),
        a &&
          r != null &&
          e.set(
            ln,
            { conversationId: r, projectId: i.projectId },
            {
              focus: (e) => {
                !g &&
                  D &&
                  ((h = !0),
                  u(!0),
                  j(),
                  ie({ type: `focus`, annotationId: e }));
              },
            },
          ),
        (p = () => {
          (a &&
            r != null &&
            e.set(ln, { conversationId: r, projectId: i.projectId }, null),
            ie({ type: `set-mode`, mode: `interact` }),
            (ne = !1),
            clearTimeout(O),
            M?.dispose(),
            window.removeEventListener(`message`, oe),
            window.removeEventListener(`keydown`, ae),
            S.removeEventListener(`load`, N));
        }),
        j());
    };
  return (
    n.addEventListener(`load`, x),
    x(),
    {
      setMode: y,
      navigate: (e) => v(e),
      cancel: () => {
        g || b();
      },
      detachSubmittedAnnotations: (e) => {
        _(e, `submit`);
      },
      dispose: () => {
        (d?.(!1), n.removeEventListener(`load`, x), p?.());
      },
    }
  );
}
function Yn(e) {
  try {
    return e.contentDocument?.querySelector(`iframe`) ?? null;
  } catch {
    return null;
  }
}
function Xn() {
  return (Xn = e(() => {
    (Wn(), sn(), qn(), Rn());
  }))();
}
function Zn(e) {
  let t = (0, rr.c)(5),
    n = Ze(f),
    r;
  t[0] === n.value
    ? (r = t[1])
    : ((r = se(n.value)), (t[0] = n.value), (t[1] = r));
  let i = r,
    a;
  return (
    t[2] !== i || t[3] !== e
      ? ((a = (0, Q.jsx)(Qn, { ...e, conversationId: i })),
        (t[2] = i),
        (t[3] = e),
        (t[4] = a))
      : (a = t[4]),
    a
  );
}
function Qn(e) {
  let t = (0, rr.c)(102),
    {
      resource: r,
      wrapper: i,
      conversationId: a,
      canAnnotate: o,
      compact: s,
      controlsRef: c,
      onRefresh: l,
      refreshDisabled: u,
    } = e,
    d = o === void 0 || o,
    h = s !== void 0 && s,
    g = Ze(f),
    _ = ge(),
    [v, y] = (0, Z.useState)(null),
    [b, x] = (0, Z.useState)(!1),
    [S, w] = (0, Z.useState)(!1),
    [T, E] = (0, Z.useState)(!1),
    D;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = { canGoBack: !1, canGoForward: !1 }), (t[0] = D))
    : (D = t[0]);
  let [ee, te] = (0, Z.useState)(D),
    [ne, re] = (0, Z.useState)(null),
    O = i?.parentElement,
    k = (0, Z.useRef)(null),
    A;
  t[1] !== a || t[2] !== r.projectId
    ? ((A = JSON.stringify([a, r.projectId])),
      (t[1] = a),
      (t[2] = r.projectId),
      (t[3] = A))
    : (A = t[3]);
  let ae = A,
    oe = (0, Z.useRef)(null),
    j;
  t[4] !== a || t[5] !== r.projectId
    ? ((j = { conversationId: a, projectId: r.projectId }),
      (t[4] = a),
      (t[5] = r.projectId),
      (t[6] = j))
    : (j = t[6]);
  let M = Ae(or, j),
    N;
  t[7] === g ? (N = t[8]) : ((N = wt(g)), (t[7] = g), (t[8] = N));
  let se = Ae(ar, N),
    P;
  t[9] !== a || t[10] !== r.projectId || t[11] !== g
    ? ((P = (e) => {
        let t = g.get(or, { conversationId: a, projectId: r.projectId }).length;
        (k.current?.cancel(),
          a != null &&
            (nn(g, a, (e) =>
              e.filter((e) => {
                let t = e.localArtifactAnnotationMetadata?.target;
                return (
                  t?.type !== `site-element-selection` ||
                  t.projectId !== r.projectId
                );
              }),
            ),
            e &&
              t > 0 &&
              qe(g, {
                annotationCount: t,
                conversationId: a,
                interactionType:
                  ot.CHATGPT_SITES_INTERACTION_TYPE_ANNOTATION_BATCH_DISCARDED,
                projectId: r.projectId,
              })));
      }),
      (t[9] = a),
      (t[10] = r.projectId),
      (t[11] = g),
      (t[12] = P))
    : (P = t[12]);
  let F = P,
    I;
  t[13] === F ? (I = t[14]) : ((I = () => F(!0)), (t[13] = F), (t[14] = I));
  let L = I,
    R;
  t[15] !== a || t[16] !== r.projectId || t[17] !== g || t[18] !== T
    ? ((R = (e) =>
        T
          ? !1
          : g.get(or, { conversationId: a, projectId: r.projectId }).length > 0
            ? (re(() => e), !1)
            : !0),
      (t[15] = a),
      (t[16] = r.projectId),
      (t[17] = g),
      (t[18] = T),
      (t[19] = R))
    : (R = t[19]);
  let z = R,
    ue;
  t[20] !== M.length || t[21] !== T
    ? ((ue = (e) => {
        let { currentLocation: t, nextLocation: n } = e;
        return (
          (M.length > 0 || T) &&
          (t.pathname !== n.pathname || t.search !== n.search)
        );
      }),
      (t[20] = M.length),
      (t[21] = T),
      (t[22] = ue))
    : (ue = t[22]);
  let B;
  t[23] !== L || t[24] !== T
    ? ((B = () => {
        if (T) throw Error(`Cannot discard Site annotations while submitting`);
        L();
      }),
      (t[23] = L),
      (t[24] = T),
      (t[25] = B))
    : (B = t[25]);
  let de = Qt(ue, 10, B),
    V;
  t[26] === de
    ? (V = t[27])
    : ((V = () => {
        (de.state === `blocked` && de.reset(), re(null));
      }),
      (t[26] = de),
      (t[27] = V));
  let fe = V,
    pe;
  t[28] === F ? (pe = t[29]) : ((pe = () => F(!1)), (t[28] = F), (t[29] = pe));
  let me = (0, Z.useEffectEvent)(pe),
    H = M.length > 0,
    U;
  t[30] !== a || t[31] !== r.projectId || t[32] !== g
    ? ((U = (e) => {
        let { annotationCount: t, changeType: n } = e;
        if (a == null) return;
        let i = ot.CHATGPT_SITES_INTERACTION_TYPE_ANNOTATION_REMOVED;
        (n === `added`
          ? (i = ot.CHATGPT_SITES_INTERACTION_TYPE_ANNOTATION_ADDED)
          : n === `edited` &&
            (i = ot.CHATGPT_SITES_INTERACTION_TYPE_ANNOTATION_EDITED),
          qe(g, {
            annotationCount: t,
            conversationId: a,
            interactionType: i,
            projectId: r.projectId,
          }));
      }),
      (t[30] = a),
      (t[31] = r.projectId),
      (t[32] = g),
      (t[33] = U))
    : (U = t[33]);
  let he = (0, Z.useEffectEvent)(U),
    W;
  t[34] !== me || t[35] !== H
    ? ((W = () => {
        if (!H) return;
        let e = er,
          t = () => me();
        return (
          window.addEventListener(`beforeunload`, e),
          window.addEventListener(`pagehide`, t),
          () => {
            (window.removeEventListener(`beforeunload`, e),
              window.removeEventListener(`pagehide`, t));
          }
        );
      }),
      (t[34] = me),
      (t[35] = H),
      (t[36] = W))
    : (W = t[36]);
  let _e;
  (t[37] === H ? (_e = t[38]) : ((_e = [H]), (t[37] = H), (t[38] = _e)),
    (0, Z.useEffect)(W, _e));
  let ve;
  (t[39] === z
    ? (ve = t[40])
    : ((ve = () => ({ confirmAction: z })), (t[39] = z), (t[40] = ve)),
    (0, Z.useImperativeHandle)(c, ve));
  let G;
  t[41] === z
    ? (G = t[42])
    : ((G = (e) => {
        let t = () => {
          (k.current?.setMode(!1), k.current?.navigate(e));
        };
        z(t) && t();
      }),
      (t[41] = z),
      (t[42] = G));
  let be = G,
    xe;
  t[43] !== ae ||
  t[44] !== d ||
  t[45] !== a ||
  t[46] !== he ||
  t[47] !== r ||
  t[48] !== g ||
  t[49] !== i
    ? ((xe = () => {
        if (!i) return;
        let e = oe.current?.scopeKey === ae ? oe.current : Gn(ae);
        oe.current = e;
        let t = Jn({
          scope: g,
          composerScope: Ft(g),
          wrapper: i,
          conversationId: a,
          resource: r,
          canAnnotate: d,
          annotationLifecycle: e,
          hasPendingAnnotations: () =>
            g.get(or, { conversationId: a, projectId: r.projectId }).length > 0,
          onAnnotationChange: he,
          onNavigationChange: te,
          onModeChange: x,
          onReadyChange: w,
          onSendingChange: E,
        });
        return (
          (k.current = t),
          () => {
            (t.dispose(), (k.current = null));
          }
        );
      }),
      (t[43] = ae),
      (t[44] = d),
      (t[45] = a),
      (t[46] = he),
      (t[47] = r),
      (t[48] = g),
      (t[49] = i),
      (t[50] = xe))
    : (xe = t[50]);
  let Se;
  (t[51] !== ae ||
  t[52] !== d ||
  t[53] !== a ||
  t[54] !== r ||
  t[55] !== g ||
  t[56] !== i
    ? ((Se = [ae, i, g, a, r, d]),
      (t[51] = ae),
      (t[52] = d),
      (t[53] = a),
      (t[54] = r),
      (t[55] = g),
      (t[56] = i),
      (t[57] = Se))
    : (Se = t[57]),
    (0, Z.useEffect)(xe, Se));
  let we = S && !T && ee.canGoBack,
    Te = S && !T && ee.canGoForward,
    K,
    q;
  t[58] === be
    ? ((K = t[59]), (q = t[60]))
    : ((K = () => be(`back`)),
      (q = () => be(`forward`)),
      (t[58] = be),
      (t[59] = K),
      (t[60] = q));
  let Ee = u || T,
    J;
  t[61] !== h ||
  t[62] !== l ||
  t[63] !== we ||
  t[64] !== Te ||
  t[65] !== K ||
  t[66] !== q ||
  t[67] !== Ee
    ? ((J = (0, Q.jsx)(nr, {
        compact: h,
        canGoBack: we,
        canGoForward: Te,
        onBack: K,
        onForward: q,
        onRefresh: l,
        refreshDisabled: Ee,
      })),
      (t[61] = h),
      (t[62] = l),
      (t[63] = we),
      (t[64] = Te),
      (t[65] = K),
      (t[66] = q),
      (t[67] = Ee),
      (t[68] = J))
    : (J = t[68]);
  let De;
  t[69] !== b ||
  t[70] !== d ||
  t[71] !== h ||
  t[72] !== a ||
  t[73] !== S ||
  t[74] !== r.projectId ||
  t[75] !== g ||
  t[76] !== T
    ? ((De =
        d && a != null
          ? (0, Q.jsx)(tr, {
              annotating: b,
              compact: h,
              disabled: !S || T,
              onToggle: () => {
                let e = !b;
                (k.current?.setMode(e),
                  qe(g, {
                    conversationId: a,
                    interactionType: e
                      ? ot.CHATGPT_SITES_INTERACTION_TYPE_ANNOTATION_MODE_ENABLE_CLICKED
                      : ot.CHATGPT_SITES_INTERACTION_TYPE_ANNOTATION_MODE_DISABLE_CLICKED,
                    projectId: r.projectId,
                  }));
              },
            })
          : null),
      (t[69] = b),
      (t[70] = d),
      (t[71] = h),
      (t[72] = a),
      (t[73] = S),
      (t[74] = r.projectId),
      (t[75] = g),
      (t[76] = T),
      (t[77] = De))
    : (De = t[77]);
  let ke;
  t[78] !== b ||
  t[79] !== d ||
  t[80] !== se ||
  t[81] !== M ||
  t[82] !== a ||
  t[83] !== L ||
  t[84] !== _ ||
  t[85] !== O ||
  t[86] !== r.projectId ||
  t[87] !== g ||
  t[88] !== T ||
  t[89] !== v
    ? ((ke =
        d && a != null && O && !T && (b || M.length > 0)
          ? (0, ir.createPortal)(
              (0, Q.jsx)(m, {
                variant: `annotation`,
                enterFromBottom: b && M.length === 0,
                attention: b && M.length === 0,
                label: _.formatMessage({
                  id: `sites.preview.annotations.toolbar`,
                  defaultMessage: `Site annotations`,
                  description: `Accessible label for the floating Site annotation toolbar`,
                }),
                dragHandleLabel: _.formatMessage({
                  id: `sites.preview.annotations.moveToolbar`,
                  defaultMessage: `Move toolbar`,
                  description: `Accessible label for the Site annotation toolbar drag handle`,
                }),
                position: v,
                onPositionChange: y,
                children: (e) =>
                  (0, Q.jsx)(Tn, {
                    previewDisabled: e,
                    annotationCount: M.length,
                    embedded: !0,
                    isAnnotating: b,
                    previewContent: (0, Q.jsx)(un, {
                      commentAttachments: M,
                      onEditAnnotation: (e) => cn(g, a, e),
                      onRemoveAnnotation: (e) => {
                        nn(g, a, (t) =>
                          t.filter(
                            (t) =>
                              t.localArtifactAnnotationContext?.annotationId !==
                              e.localArtifactAnnotationContext?.annotationId,
                          ),
                        );
                      },
                      cwd: null,
                      hostId:
                        `hostId` in g.value ? (g.value.hostId ?? `local`) : p,
                    }),
                    phase: `idle`,
                    isSubmitting: T,
                    sendDisabled: !se,
                    onCancel: L,
                    onSend: () => {
                      if (!se || T) return;
                      let e = g.get(or, {
                        conversationId: a,
                        projectId: r.projectId,
                      });
                      if (e.length === 0) return;
                      let t = k.current,
                        n = `site:${r.projectId}:`,
                        i = e.flatMap((e) => {
                          let t =
                            e.localArtifactAnnotationContext?.annotationId;
                          return t?.startsWith(n) ? [t.slice(n.length)] : [];
                        });
                      (t?.setMode(!1),
                        E(!0),
                        qe(g, {
                          annotationCount: e.length,
                          conversationId: a,
                          interactionType:
                            ot.CHATGPT_SITES_INTERACTION_TYPE_ANNOTATION_BATCH_SUBMIT_CLICKED,
                          projectId: r.projectId,
                        }),
                        Un(g, a, r.projectId, e, () =>
                          t?.detachSubmittedAnnotations(i),
                        )
                          .catch($n)
                          .finally(() => E(!1)));
                    },
                  }),
              }),
              O,
            )
          : null),
      (t[78] = b),
      (t[79] = d),
      (t[80] = se),
      (t[81] = M),
      (t[82] = a),
      (t[83] = L),
      (t[84] = _),
      (t[85] = O),
      (t[86] = r.projectId),
      (t[87] = g),
      (t[88] = T),
      (t[89] = v),
      (t[90] = ke))
    : (ke = t[90]);
  let Y;
  t[91] !== de || t[92] !== L || t[93] !== fe || t[94] !== ne || t[95] !== T
    ? ((Y =
        ne != null || de.state === `blocked`
          ? (0, Q.jsx)(Oe, {
              open: !0,
              size: `compact`,
              onOpenChange: (e) => {
                e || fe();
              },
              children: (0, Q.jsxs)(ye, {
                as: `form`,
                onSubmit: (e) => {
                  (e.preventDefault(),
                    !T &&
                      (de.state === `blocked`
                        ? (re(null), de.proceed())
                        : (L(), re(null), ne?.())));
                },
                children: [
                  (0, Q.jsx)(ie, {
                    children: (0, Q.jsx)(C, {
                      title: (0, Q.jsx)(Be, {
                        children: (0, Q.jsx)(le, {
                          id: `sites.preview.discardAnnotations.title`,
                          defaultMessage: `Discard annotations?`,
                          description: `Confirmation title before closing, refreshing, or navigating a Site preview with pending comments`,
                        }),
                      }),
                      subtitle: (0, Q.jsx)(n, {
                        children: (0, Q.jsx)(le, {
                          id: `sites.preview.discardAnnotations.description`,
                          defaultMessage: `Your annotations haven’t been sent yet.`,
                          description: `Reminds the user that their annotations have not been sent yet before they choose whether to discard them.`,
                        }),
                      }),
                    }),
                  }),
                  (0, Q.jsx)(ie, {
                    children: (0, Q.jsxs)(Ce, {
                      children: [
                        (0, Q.jsx)(ce, {
                          color: `outline`,
                          onClick: fe,
                          children: (0, Q.jsx)(le, {
                            id: `sites.preview.discardAnnotations.cancel`,
                            defaultMessage: `Keep editing`,
                            description: `Cancels the requested preview action and preserves pending annotations`,
                          }),
                        }),
                        (0, Q.jsx)(ce, {
                          type: `submit`,
                          color: `dangerSolid`,
                          disabled: T,
                          children: (0, Q.jsx)(le, {
                            id: `sites.preview.discardAnnotations.confirm`,
                            defaultMessage: `Discard`,
                            description: `Discards this Site's pending annotations and continues the requested close, refresh, or navigation`,
                          }),
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            })
          : null),
      (t[91] = de),
      (t[92] = L),
      (t[93] = fe),
      (t[94] = ne),
      (t[95] = T),
      (t[96] = Y))
    : (Y = t[96]);
  let X;
  return (
    t[97] !== J || t[98] !== De || t[99] !== ke || t[100] !== Y
      ? ((X = (0, Q.jsxs)(Q.Fragment, { children: [J, De, ke, Y] })),
        (t[97] = J),
        (t[98] = De),
        (t[99] = ke),
        (t[100] = Y),
        (t[101] = X))
      : (X = t[101]),
    X
  );
}
function $n() {}
function er(e) {
  e.preventDefault();
}
function tr(e) {
  let t = (0, rr.c)(17),
    { annotating: n, compact: r, disabled: i, onToggle: a } = e,
    o = r !== void 0 && r,
    s = ge(),
    c;
  t[0] === s
    ? (c = t[1])
    : ((c = s.formatMessage({
        id: `sites.preview.annotations.requestEdits`,
        defaultMessage: `Request edits`,
        description: `Button label and collapsed button tooltip in the Site preview toolbar. Toggles selection mode so users can select website content and leave comments requesting edits.`,
      })),
      (t[0] = s),
      (t[1] = c));
  let l = c,
    u = o ? l : null,
    d = o ? void 0 : l,
    f;
  t[2] === n
    ? (f = t[3])
    : ((f = (0, Q.jsx)(Dn, { active: n })), (t[2] = n), (t[3] = f));
  let p;
  t[4] !== n ||
  t[5] !== i ||
  t[6] !== l ||
  t[7] !== a ||
  t[8] !== d ||
  t[9] !== f
    ? ((p = (0, Q.jsx)(yn, {
        "aria-label": l,
        label: d,
        pressed: n,
        size: `default`,
        variant: `annotation`,
        disabled: i,
        onClick: a,
        children: f,
      })),
      (t[4] = n),
      (t[5] = i),
      (t[6] = l),
      (t[7] = a),
      (t[8] = d),
      (t[9] = f),
      (t[10] = p))
    : (p = t[10]);
  let m;
  t[11] !== u || t[12] !== p
    ? ((m = (0, Q.jsx)(Te, { tooltipContent: u, delayOpen: !0, children: p })),
      (t[11] = u),
      (t[12] = p),
      (t[13] = m))
    : (m = t[13]);
  let h;
  return (
    t[14] !== l || t[15] !== m
      ? ((h = (0, Q.jsx)(nt, { label: l, children: m })),
        (t[14] = l),
        (t[15] = m),
        (t[16] = h))
      : (h = t[16]),
    h
  );
}
function nr(e) {
  let t = (0, rr.c)(29),
    {
      compact: n,
      canGoBack: r,
      canGoForward: i,
      onBack: a,
      onForward: o,
      onRefresh: s,
      refreshDisabled: c,
      showNavigation: l,
    } = e,
    u = n !== void 0 && n,
    d = l === void 0 || l,
    f = ge(),
    p;
  t[0] === f
    ? (p = t[1])
    : ((p = f.formatMessage({
        id: `sites.preview.back`,
        defaultMessage: `Go back`,
        description: `Navigate back within the Site preview`,
      })),
      (t[0] = f),
      (t[1] = p));
  let m = p,
    h;
  t[2] === f
    ? (h = t[3])
    : ((h = f.formatMessage({
        id: `sites.preview.forward`,
        defaultMessage: `Go forward`,
        description: `Navigate forward within the Site preview`,
      })),
      (t[2] = f),
      (t[3] = h));
  let g = h,
    v;
  t[4] === f
    ? (v = t[5])
    : ((v = f.formatMessage({
        id: `sites.preview.refresh`,
        defaultMessage: `Refresh preview`,
        description: `Button to reload the generated Site preview or retry after an error`,
      })),
      (t[4] = f),
      (t[5] = v));
  let y = v,
    b;
  t[6] === f
    ? (b = t[7])
    : ((b = f.formatMessage({
        id: `sites.preview.history`,
        defaultMessage: `Navigation history`,
        description: `Accessible label for a menu containing back and forward navigation options in a narrow Site preview header`,
      })),
      (t[6] = f),
      (t[7] = b));
  let x = b,
    S;
  t[8] === f
    ? (S = t[9])
    : ((S = f.formatMessage({
        id: `sites.preview.navigationControls`,
        defaultMessage: `Preview navigation`,
        description: `Accessible label for Site preview back, forward, and refresh controls`,
      })),
      (t[8] = f),
      (t[9] = S));
  let C;
  t[10] !== m ||
  t[11] !== r ||
  t[12] !== i ||
  t[13] !== u ||
  t[14] !== g ||
  t[15] !== x ||
  t[16] !== a ||
  t[17] !== o ||
  t[18] !== d
    ? ((C =
        d &&
        (u
          ? (0, Q.jsxs)(et, {
              align: `start`,
              contentWidth: `menu`,
              triggerButton: (0, Q.jsx)(Ue, {
                "aria-label": x,
                uniform: !0,
                children: (0, Q.jsx)(St, {}),
              }),
              children: [
                (0, Q.jsx)(Fe.Item, {
                  disabled: !r,
                  leftIcon: (0, Q.jsx)(F, {}),
                  onSelect: a,
                  children: (0, Q.jsx)(le, {
                    id: `sites.preview.history.back`,
                    defaultMessage: `Back`,
                    description: `Menu item that navigates backward within the Site preview history`,
                  }),
                }),
                (0, Q.jsx)(Fe.Item, {
                  disabled: !i,
                  leftIcon: (0, Q.jsx)(_, {}),
                  onSelect: o,
                  children: (0, Q.jsx)(le, {
                    id: `sites.preview.history.forward`,
                    defaultMessage: `Forward`,
                    description: `Menu item that navigates forward within the Site preview history`,
                  }),
                }),
              ],
            })
          : (0, Q.jsxs)(Q.Fragment, {
              children: [
                (0, Q.jsx)(Ue, {
                  "aria-label": m,
                  uniform: !0,
                  disabled: !r,
                  onClick: a,
                  children: (0, Q.jsx)(F, {}),
                }),
                (0, Q.jsx)(Ue, {
                  "aria-label": g,
                  uniform: !0,
                  disabled: !i,
                  onClick: o,
                  children: (0, Q.jsx)(_, {}),
                }),
                (0, Q.jsx)(Ne, {}),
              ],
            }))),
      (t[10] = m),
      (t[11] = r),
      (t[12] = i),
      (t[13] = u),
      (t[14] = g),
      (t[15] = x),
      (t[16] = a),
      (t[17] = o),
      (t[18] = d),
      (t[19] = C))
    : (C = t[19]);
  let w;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, Q.jsx)(oe, { asset: V })), (t[20] = w))
    : (w = t[20]);
  let T;
  t[21] !== s || t[22] !== y || t[23] !== c
    ? ((T = (0, Q.jsx)(Ue, {
        "aria-label": y,
        uniform: !0,
        disabled: c,
        onClick: s,
        children: w,
      })),
      (t[21] = s),
      (t[22] = y),
      (t[23] = c),
      (t[24] = T))
    : (T = t[24]);
  let E;
  return (
    t[25] !== T || t[26] !== S || t[27] !== C
      ? ((E = (0, Q.jsxs)(nt, {
          variant: `window`,
          label: S,
          children: [C, T],
        })),
        (t[25] = T),
        (t[26] = S),
        (t[27] = C),
        (t[28] = E))
      : (E = t[28]),
    E
  );
}
var rr, Z, ir, Q, ar, or;
function sr() {
  return (sr = e(() => {
    ((rr = ct()),
      y(),
      vn(),
      We(),
      (Z = Ie()),
      (ir = U()),
      R(),
      wn(),
      u(),
      pn(),
      En(),
      Lt(),
      B(),
      dt(),
      q(),
      rt(),
      he(),
      yt(),
      H(),
      _n(),
      O(),
      Ot(),
      z(),
      Ye(),
      Ht(),
      g(),
      Je(),
      Wn(),
      Xn(),
      sn(),
      (Q = He()),
      (ar = v(
        S,
        (e) => !1,
        (e, { set: t }) => {
          if (e == null) return;
          let n = () => t(mn(e) ?? !1),
            r = fn(e, n);
          return (n(), r);
        },
      )),
      (or = ue(
        S,
        (e, { get: t }) =>
          e.conversationId == null
            ? []
            : t(rn, e.conversationId).filter((t) => {
                let n = t.localArtifactAnnotationMetadata?.target;
                return (
                  n?.type === `site-element-selection` &&
                  n.projectId === e.projectId
                );
              }),
        {
          isEqual: (e, t) =>
            e.length === t.length && e.every((e, n) => e === t[n]),
        },
      )));
  }))();
}
var cr;
function lr() {
  return (lr = e(() => {
    (We(),
      k(),
      Bt(),
      Zt(),
      xt(),
      z(),
      jt(),
      xe(),
      ee(),
      (cr = s(
        f,
        (e, { scope: t, derived: n }) =>
          n((n, { scope: { get: r } }) => {
            if (
              t.value.routeKind === `local-thread` ||
              t.value.routeKind === `client-local-thread`
            ) {
              let n = r(i);
              if (n == null) return null;
              let a = r(Pe, { hostId: r(Wt), threadId: n });
              for (let n of a?.slice().reverse() ?? []) {
                r(_t, n);
                let i = Ee(t, n);
                if (i != null)
                  for (let t of T(i.items).reverse()) {
                    if (t.type !== `mcpToolCall`) continue;
                    let a = r(te, { ...n, itemId: t.id });
                    if (a?.type !== `mcpToolCall`) continue;
                    let o = x([_e(i, a)])[0];
                    if (o?.projectId === e && o.publishedRevision != null)
                      return o.publishedRevision;
                  }
              }
              return null;
            }
            if (t.value.routeKind !== `chatgpt-thread`) return null;
            let a = t.value.conversationId,
              o = r(on, a);
            r(Jt, a);
            let s = t.get(Nt, a);
            if (o == null || s == null) return null;
            let c = j({ current_node: o, mapping: s });
            for (let t of c.reverse()) {
              if (t.author.role !== `tool`) continue;
              let n = Pt(t)?.item;
              if (n?.type !== `mcp-tool-call`) continue;
              let r = x([n])[0];
              if (r?.projectId === e && r.publishedRevision != null)
                return r.publishedRevision;
            }
            return null;
          }),
        { autoDispose: 6e4 },
      )));
  }))();
}
function ur(e) {
  let t = (0, mr.c)(5),
    { resource: n, onClose: r, controlsRef: i } = e,
    a = Tt(b),
    o = Ae(a ? null : cr, n.projectId) ?? n.publishedRevision ?? n.projectId,
    s;
  return (
    t[0] !== i || t[1] !== r || t[2] !== n || t[3] !== o
      ? ((s = (0, $.jsx)(dr, { resource: n, controlsRef: i, onClose: r }, o)),
        (t[0] = i),
        (t[1] = r),
        (t[2] = n),
        (t[3] = o),
        (t[4] = s))
      : (s = t[4]),
    s
  );
}
function dr(e) {
  let t = (0, mr.c)(24),
    { resource: n, onClose: r, controlsRef: i } = e,
    a = ge(),
    o = lt(`/sites/${encodeURIComponent(n.projectId)}/preview`),
    [s, c] = (0, hr.useState)(0),
    l = (0, hr.useRef)(null),
    u = i ?? l,
    d;
  t[0] === u.current
    ? (d = t[1])
    : ((d = (e) => {
        u.current?.confirmAction(e) !== !1 && e();
      }),
      (t[0] = u.current),
      (t[1] = d));
  let f = d,
    [p, m] = (0, hr.useState)(null),
    [h, g] = (0, hr.useState)(`loading`),
    _;
  t[2] !== a || t[3] !== n.title
    ? ((_ =
        n.title ??
        a.formatMessage({
          id: `sites.preview.title`,
          defaultMessage: `Site preview`,
          description: `Accessible title of the generated Site preview iframe`,
        })),
      (t[2] = a),
      (t[3] = n.title),
      (t[4] = _))
    : (_ = t[4]);
  let v = _,
    y;
  t[5] !== r || t[6] !== f
    ? ((y = () => f(r)), (t[5] = r), (t[6] = f), (t[7] = y))
    : (y = t[7]);
  let b;
  t[8] === f
    ? (b = t[9])
    : ((b = () =>
        f(() => {
          (g(`loading`), c(fr));
        })),
      (t[8] = f),
      (t[9] = b));
  let x, S;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = () => g(`error`)),
      (S = (e) => {
        g(
          e.currentTarget.contentDocument?.querySelector(`iframe`) == null
            ? `error`
            : `ready`,
        );
      }),
      (t[10] = x),
      (t[11] = S))
    : ((x = t[10]), (S = t[11]));
  let C;
  t[12] !== o || t[13] !== v
    ? ((C = (0, $.jsx)(`iframe`, {
        ref: m,
        allow: `clipboard-write`,
        className: `min-h-0 w-full flex-1 border-0`,
        title: v,
        src: o,
        referrerPolicy: `no-referrer`,
        onError: x,
        onLoad: S,
      })),
      (t[12] = o),
      (t[13] = v),
      (t[14] = C))
    : (C = t[14]);
  let w;
  return (
    t[15] !== u ||
    t[16] !== s ||
    t[17] !== n ||
    t[18] !== h ||
    t[19] !== y ||
    t[20] !== b ||
    t[21] !== C ||
    t[22] !== p
      ? ((w = (0, $.jsx)(
          pr,
          {
            controlsRef: u,
            wrapper: p,
            resource: n,
            status: h,
            onClose: y,
            onRefresh: b,
            children: C,
          },
          s,
        )),
        (t[15] = u),
        (t[16] = s),
        (t[17] = n),
        (t[18] = h),
        (t[19] = y),
        (t[20] = b),
        (t[21] = C),
        (t[22] = p),
        (t[23] = w))
      : (w = t[23]),
    w
  );
}
function fr(e) {
  return e + 1;
}
function pr(e) {
  let n = (0, mr.c)(147),
    {
      annotationControl: i,
      controlsRef: s,
      wrapper: l,
      children: u,
      resource: p,
      status: m,
      onRefresh: h,
      onClose: g,
    } = e,
    _ = l === void 0 ? null : l,
    v = Ze(f),
    y = ge(),
    b;
  n[0] === p.projectId
    ? (b = n[1])
    : ((b = a(p.projectId)), (n[0] = p.projectId), (n[1] = b));
  let x = lt(b),
    S;
  n[2] === p.projectId
    ? (S = n[3])
    : ((S = de(p.projectId)), (n[2] = p.projectId), (n[3] = S));
  let C = lt(S),
    [T, E] = (0, hr.useState)(!1),
    D;
  n[4] === T
    ? (D = n[5])
    : ((D = (e) => {
        let t = r(e).width <= 720;
        t !== T && E(t);
      }),
      (n[4] = T),
      (n[5] = D));
  let ee = w(D),
    [te, re] = ae(),
    [O, ie] = ae(),
    k = Math.max(re ?? 0, ie ?? 0),
    { data: A } = Ae(Ke, p.projectId),
    oe;
  n[6] === A ? (oe = n[7]) : ((oe = xn(A)), (n[6] = A), (n[7] = oe));
  let j = oe,
    M = j || A?.current_user_role === `editor`,
    N = Se(`262557526`),
    se = Se(`3051515858`),
    ce,
    P,
    F,
    I,
    L,
    R,
    z,
    ue,
    B,
    V,
    fe,
    me,
    H,
    U,
    he,
    W,
    _e,
    ve,
    G,
    ye;
  if (
    n[8] !== N ||
    n[9] !== x ||
    n[10] !== i ||
    n[11] !== se ||
    n[12] !== M ||
    n[13] !== j ||
    n[14] !== T ||
    n[15] !== s ||
    n[16] !== y ||
    n[17] !== te ||
    n[18] !== h ||
    n[19] !== ee ||
    n[20] !== A?.current_live_url ||
    n[21] !== A?.title ||
    n[22] !== p ||
    n[23] !== v ||
    n[24] !== C ||
    n[25] !== k ||
    n[26] !== m ||
    n[27] !== _
  ) {
    let e = pe(p, A?.current_live_url),
      r = p.title ?? new URL(e.url).hostname,
      a;
    n[48] === y
      ? (a = n[49])
      : ((a = y.formatMessage({
          id: `sites.preview.visit`,
          defaultMessage: `Open site in browser`,
          description: `Tooltip and accessible label for the title bar button that opens the published Site in a new browser tab`,
        })),
        (n[48] = y),
        (n[49] = a));
    let l = a,
      u;
    (n[50] === y
      ? (u = n[51])
      : ((u = y.formatMessage({
          id: `sites.preview.moreActions`,
          defaultMessage: `More site actions`,
          description: `Accessible label for the Site preview menu containing sharing, settings, and analytics actions`,
        })),
        (n[50] = y),
        (n[51] = u)),
      (I = u));
    let f;
    (n[52] === y
      ? (f = n[53])
      : ((f = y.formatMessage({
          id: `sites.preview.close`,
          defaultMessage: `Close site preview`,
          description: `Accessible label for the close button in the Site preview header. Closes the preview panel, not the website itself.`,
        })),
        (n[52] = y),
        (n[53] = f)),
      (ce = f));
    let g;
    (n[54] === y
      ? (g = n[55])
      : ((g = y.formatMessage({
          id: `sites.preview.share.label`,
          defaultMessage: `Share`,
          description: `Short label for the Share button in the Site preview header and its narrow-view menu item. Opens sharing controls for the current website.`,
        })),
        (n[54] = y),
        (n[55] = g)),
      (L = g));
    let b;
    (n[56] !== A?.title ||
    n[57] !== p.projectId ||
    n[58] !== p.title ||
    n[59] !== v
      ? ((b = () => {
          (t(v, Ve, {
            action:
              ft.CODEX_IN_APP_BROWSER_TOOLBAR_ACTION_TYPE_SITES_SHARE_CLICKED,
          }),
            Sn(v, p.projectId, {
              initialProjectTitle: p.title ?? A?.title,
              source: c.CODEX_SITES_SHARING_SOURCE_IN_APP_BROWSER,
            }));
        }),
        (n[56] = A?.title),
        (n[57] = p.projectId),
        (n[58] = p.title),
        (n[59] = v),
        (n[60] = b))
      : (b = n[60]),
      (P = b));
    let S;
    (n[61] !== N ||
    n[62] !== x ||
    n[63] !== j ||
    n[64] !== T ||
    n[65] !== P ||
    n[66] !== I ||
    n[67] !== p.projectId ||
    n[68] !== v ||
    n[69] !== C ||
    n[70] !== L
      ? ((S =
          j || T
            ? (0, $.jsxs)(et, {
                align: `end`,
                contentWidth: `menu`,
                triggerButton: (0, $.jsx)(yn, {
                  "aria-label": I,
                  size: `default`,
                  children: (0, $.jsx)(ut, {}),
                }),
                children: [
                  T
                    ? (0, $.jsx)(Fe.Item, {
                        leftIcon: (0, $.jsx)(at, {}),
                        onSelect: P,
                        children: L,
                      })
                    : null,
                  j && N
                    ? (0, $.jsx)(Fe.Item, {
                        asChild: !0,
                        leftIconAsset: gt,
                        onSelect: () => {
                          o(v, {
                            action:
                              Ct.CODEX_APPGEN_INTERACTION_ACTION_ANALYTICS_OPENED,
                            projectId: p.projectId,
                            source:
                              d.CODEX_APPGEN_INTERACTION_SOURCE_RESPONSE_CARD,
                          });
                        },
                        children: (0, $.jsx)(`a`, {
                          href: x,
                          target: `_blank`,
                          rel: `noopener noreferrer`,
                          children: (0, $.jsx)(le, {
                            id: `appgenPage.analytics.label`,
                            defaultMessage: `Analytics`,
                            description: `Menu item for opening site analytics`,
                          }),
                        }),
                      })
                    : null,
                  j
                    ? (0, $.jsx)(Fe.Item, {
                        asChild: !0,
                        leftIconAsset: Le,
                        onSelect: () => {
                          t(v, Ve, {
                            action:
                              ft.CODEX_IN_APP_BROWSER_TOOLBAR_ACTION_TYPE_SITES_SETTINGS_CLICKED,
                          });
                        },
                        children: (0, $.jsx)(`a`, {
                          href: C,
                          target: `_blank`,
                          rel: `noopener noreferrer`,
                          children: (0, $.jsx)(le, {
                            id: `appgenPage.settings.label`,
                            defaultMessage: `Settings`,
                            description: `Menu item for opening site settings`,
                          }),
                        }),
                      })
                    : null,
                ],
              })
            : null),
        (n[61] = N),
        (n[62] = x),
        (n[63] = j),
        (n[64] = T),
        (n[65] = P),
        (n[66] = I),
        (n[67] = p.projectId),
        (n[68] = v),
        (n[69] = C),
        (n[70] = L),
        (n[71] = S))
      : (S = n[71]),
      (F = S),
      (he = ee),
      (W = `@container/site-preview flex h-full min-h-0 flex-col bg-surface`),
      (me = `grid min-h-toolbar shrink-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-toolbar py-2 draggable @max-[560px]/site-preview:gap-1 @max-[560px]/site-preview:px-2`),
      n[72] === k
        ? (H = n[73])
        : ((H = k
            ? { gridTemplateColumns: `${k}px minmax(0, 1fr) ${k}px` }
            : void 0),
          (n[72] = k),
          (n[73] = H)));
    let w;
    (n[74] !== i ||
    n[75] !== se ||
    n[76] !== M ||
    n[77] !== T ||
    n[78] !== s ||
    n[79] !== h ||
    n[80] !== p ||
    n[81] !== m ||
    n[82] !== _
      ? ((w = se
          ? (i?.(T) ??
            (0, $.jsx)(Zn, {
              controlsRef: s,
              compact: T,
              resource: p,
              wrapper: _,
              canAnnotate: M,
              onRefresh: h,
              refreshDisabled: m === `loading`,
            }))
          : (0, $.jsx)(nr, {
              compact: T,
              showNavigation: !1,
              canGoBack: !1,
              canGoForward: !1,
              onRefresh: h,
              refreshDisabled: m === `loading`,
            })),
        (n[74] = i),
        (n[75] = se),
        (n[76] = M),
        (n[77] = T),
        (n[78] = s),
        (n[79] = h),
        (n[80] = p),
        (n[81] = m),
        (n[82] = _),
        (n[83] = w))
      : (w = n[83]),
      n[84] !== te || n[85] !== w
        ? ((U = (0, $.jsx)(`div`, {
            ref: te,
            className: `flex w-max items-center gap-1.5`,
            children: w,
          })),
          (n[84] = te),
          (n[85] = w),
          (n[86] = U))
        : (U = n[86]),
      (V = `flex max-w-full min-w-0 flex-col items-center justify-self-center text-center`),
      (fe = (0, $.jsx)(`span`, {
        className: `w-full truncate text-sm font-medium`,
        children: r,
      })),
      (G = l),
      (ye = e.url),
      (R = `_blank`),
      (z = `noopener noreferrer`),
      (ue = `group/site-url inline-flex max-w-full min-w-0 items-center gap-1 rounded-sm text-xs text-secondary no-drag`),
      (B = (n) => {
        (t(v, ke, {}),
          t(v, Ve, {
            action:
              ft.CODEX_IN_APP_BROWSER_TOOLBAR_ACTION_TYPE_OPENED_IN_EXTERNAL_BROWSER,
          }),
          tn({
            event: n,
            href: e.url,
            initiator: `mcp_app_resource`,
            openTarget: `external-browser`,
          }));
      }),
      (_e = `min-w-0 truncate pb-0.5 leading-5 underline-offset-2 group-hover/site-url:underline group-focus-visible/site-url:underline`),
      (ve = Mt(e.url)),
      (n[8] = N),
      (n[9] = x),
      (n[10] = i),
      (n[11] = se),
      (n[12] = M),
      (n[13] = j),
      (n[14] = T),
      (n[15] = s),
      (n[16] = y),
      (n[17] = te),
      (n[18] = h),
      (n[19] = ee),
      (n[20] = A?.current_live_url),
      (n[21] = A?.title),
      (n[22] = p),
      (n[23] = v),
      (n[24] = C),
      (n[25] = k),
      (n[26] = m),
      (n[27] = _),
      (n[28] = ce),
      (n[29] = P),
      (n[30] = F),
      (n[31] = I),
      (n[32] = L),
      (n[33] = R),
      (n[34] = z),
      (n[35] = ue),
      (n[36] = B),
      (n[37] = V),
      (n[38] = fe),
      (n[39] = me),
      (n[40] = H),
      (n[41] = U),
      (n[42] = he),
      (n[43] = W),
      (n[44] = _e),
      (n[45] = ve),
      (n[46] = G),
      (n[47] = ye));
  } else
    ((ce = n[28]),
      (P = n[29]),
      (F = n[30]),
      (I = n[31]),
      (L = n[32]),
      (R = n[33]),
      (z = n[34]),
      (ue = n[35]),
      (B = n[36]),
      (V = n[37]),
      (fe = n[38]),
      (me = n[39]),
      (H = n[40]),
      (U = n[41]),
      (he = n[42]),
      (W = n[43]),
      (_e = n[44]),
      (ve = n[45]),
      (G = n[46]),
      (ye = n[47]));
  let be;
  n[87] !== _e || n[88] !== ve
    ? ((be = (0, $.jsx)(`span`, { className: _e, children: ve })),
      (n[87] = _e),
      (n[88] = ve),
      (n[89] = be))
    : (be = n[89]);
  let xe;
  n[90] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((xe = (0, $.jsx)(we, { className: `size-3.5` })), (n[90] = xe))
    : (xe = n[90]);
  let Ce;
  n[91] !== R ||
  n[92] !== z ||
  n[93] !== ue ||
  n[94] !== B ||
  n[95] !== be ||
  n[96] !== G ||
  n[97] !== ye
    ? ((Ce = (0, $.jsxs)(`a`, {
        "aria-label": G,
        href: ye,
        target: R,
        rel: z,
        className: ue,
        onClick: B,
        children: [be, xe],
      })),
      (n[91] = R),
      (n[92] = z),
      (n[93] = ue),
      (n[94] = B),
      (n[95] = be),
      (n[96] = G),
      (n[97] = ye),
      (n[98] = Ce))
    : (Ce = n[98]);
  let K;
  n[99] !== V || n[100] !== fe || n[101] !== Ce
    ? ((K = (0, $.jsxs)(`div`, { className: V, children: [fe, Ce] })),
      (n[99] = V),
      (n[100] = fe),
      (n[101] = Ce),
      (n[102] = K))
    : (K = n[102]);
  let q;
  n[103] !== T || n[104] !== P || n[105] !== L
    ? ((q = T
        ? null
        : (0, $.jsx)(nt, {
            label: L,
            children: (0, $.jsxs)(Ue, {
              "aria-label": L,
              onClick: P,
              children: [
                (0, $.jsx)(Ge, { icon: { 16: ne, 20: at } }),
                (0, $.jsx)(`span`, { children: L }),
              ],
            }),
          })),
      (n[103] = T),
      (n[104] = P),
      (n[105] = L),
      (n[106] = q))
    : (q = n[106]);
  let Ee;
  n[107] !== F || n[108] !== I
    ? ((Ee = F && (0, $.jsx)(nt, { label: I, children: F })),
      (n[107] = F),
      (n[108] = I),
      (n[109] = Ee))
    : (Ee = n[109]);
  let J;
  n[110] === y
    ? (J = n[111])
    : ((J = y.formatMessage({
        id: `sites.preview.windowControls`,
        defaultMessage: `Preview controls`,
        description: `Accessible label for the group of buttons that expand or close the Site preview panel.`,
      })),
      (n[110] = y),
      (n[111] = J));
  let De;
  n[112] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((De = (0, $.jsx)(qt, { appearance: `viewer` })), (n[112] = De))
    : (De = n[112]);
  let Oe;
  n[113] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Oe = (0, $.jsx)(je, {})), (n[113] = Oe))
    : (Oe = n[113]);
  let Y;
  n[114] !== ce || n[115] !== g
    ? ((Y = (0, $.jsx)(Ue, {
        "aria-label": ce,
        uniform: !0,
        onClick: g,
        children: Oe,
      })),
      (n[114] = ce),
      (n[115] = g),
      (n[116] = Y))
    : (Y = n[116]);
  let X;
  n[117] !== ce || n[118] !== Y
    ? ((X = (0, $.jsx)(Te, { tooltipContent: ce, delayOpen: !0, children: Y })),
      (n[117] = ce),
      (n[118] = Y),
      (n[119] = X))
    : (X = n[119]);
  let Me;
  n[120] !== J || n[121] !== X
    ? ((Me = (0, $.jsxs)(nt, {
        variant: `window`,
        label: J,
        children: [De, X],
      })),
      (n[120] = J),
      (n[121] = X),
      (n[122] = Me))
    : (Me = n[122]);
  let Ne;
  n[123] !== O || n[124] !== q || n[125] !== Ee || n[126] !== Me
    ? ((Ne = (0, $.jsxs)(`div`, {
        ref: O,
        className: `flex w-max items-center gap-1.5 justify-self-end`,
        children: [q, Ee, Me],
      })),
      (n[123] = O),
      (n[124] = q),
      (n[125] = Ee),
      (n[126] = Me),
      (n[127] = Ne))
    : (Ne = n[127]);
  let Pe;
  n[128] !== me || n[129] !== H || n[130] !== U || n[131] !== K || n[132] !== Ne
    ? ((Pe = (0, $.jsxs)(`header`, {
        className: me,
        style: H,
        children: [U, K, Ne],
      })),
      (n[128] = me),
      (n[129] = H),
      (n[130] = U),
      (n[131] = K),
      (n[132] = Ne),
      (n[133] = Pe))
    : (Pe = n[133]);
  let Ie;
  n[134] === m
    ? (Ie = n[135])
    : ((Ie =
        m === `loading`
          ? (0, $.jsxs)(`div`, {
              className: `absolute inset-0 z-10 bg-surface`,
              role: `status`,
              children: [
                (0, $.jsx)(It, { debugName: `SitePreview`, fillParent: !0 }),
                (0, $.jsx)(`span`, {
                  className: `sr-only`,
                  children: (0, $.jsx)(le, {
                    id: `sites.preview.loading`,
                    defaultMessage: `Loading preview…`,
                    description: `Status announced to assistive technology while the hosted website opens or reloads in the Site preview. No placeholders.`,
                  }),
                }),
              ],
            })
          : null),
      (n[134] = m),
      (n[135] = Ie));
  let Re;
  n[136] === m
    ? (Re = n[137])
    : ((Re =
        m === `error`
          ? (0, $.jsx)(`div`, {
              className: `absolute inset-0 z-10 bg-surface`,
              role: `alert`,
              children: (0, $.jsx)(kt, {
                className: `h-full`,
                children: (0, $.jsx)(`p`, {
                  className: `max-w-md text-balance`,
                  children: (0, $.jsx)(le, {
                    id: `sites.preview.error`,
                    defaultMessage: `Couldn’t load the site preview. Refresh to try again, or open the site in a new tab.`,
                    description: `Error shown when the Site preview cannot be loaded`,
                  }),
                }),
              }),
            })
          : null),
      (n[136] = m),
      (n[137] = Re));
  let ze;
  n[138] !== u || n[139] !== Ie || n[140] !== Re
    ? ((ze = (0, $.jsxs)(`div`, {
        className: `relative flex min-h-0 flex-1 flex-col`,
        children: [Ie, Re, u],
      })),
      (n[138] = u),
      (n[139] = Ie),
      (n[140] = Re),
      (n[141] = ze))
    : (ze = n[141]);
  let Be;
  return (
    n[142] !== he || n[143] !== W || n[144] !== Pe || n[145] !== ze
      ? ((Be = (0, $.jsxs)(`div`, {
          ref: he,
          className: W,
          children: [Pe, ze],
        })),
        (n[142] = he),
        (n[143] = W),
        (n[144] = Pe),
        (n[145] = ze),
        (n[146] = Be))
      : (Be = n[146]),
    Be
  );
}
var mr, hr, $;
function gr() {
  return (gr = e(() => {
    ((mr = ct()),
      P(),
      ze(),
      Xe(),
      vn(),
      We(),
      (hr = Ie()),
      R(),
      K(),
      $t(),
      rt(),
      Kt(),
      yt(),
      Gt(),
      Y(),
      H(),
      At(),
      De(),
      be(),
      z(),
      E(),
      g(),
      sr(),
      bn(),
      Je(),
      ee(),
      bt(),
      M(),
      Vt(),
      Cn(),
      fe(),
      lr(),
      ($ = He()));
  }))();
}
gr();
export { ur as SitePreview };
//# sourceMappingURL=site-preview-ae4994851f98.js.map
