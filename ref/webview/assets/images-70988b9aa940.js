import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D7 as t,
  GJt as n,
  Gjt as r,
  Hcn as i,
  KJt as a,
  ME as o,
  Nin as s,
  Oin as c,
  PE as l,
  Qcn as u,
  R9t as d,
  Rin as f,
  Ucn as p,
  W9t as m,
  Wjt as h,
  c9t as g,
  cE as _,
  cfn as v,
  dYt as y,
  eln as b,
  f7t as x,
  i3 as S,
  lE as C,
  lkt as w,
  m7t as T,
  mkt as E,
  o9t as D,
  pz as O,
  rz as k,
  sfn as A,
  uYt as j,
  vtt as M,
  y7t as N,
} from "./app-shared-122c56612a72.js";
import {
  B9t as P,
  D5t as F,
  F9t as I,
  GFn as ee,
  H1 as L,
  I9t as R,
  Jen as z,
  O9t as B,
  R1 as V,
  T5t as H,
  T9t as U,
  V9t as W,
  a1 as te,
  i1 as ne,
  j9t as re,
  qFn as ie,
  r1 as ae,
} from "./app-initial-69cd8dbddec5.js";
import {
  b as oe,
  d as se,
  f as G,
  i as ce,
  r as le,
  t as ue,
  x as de,
} from "./url-f38c249c7d72.js";
import { r as fe, t as pe } from "./page-metadata-9d6290ff2db0.js";
import { c as me, i as he } from "./assets-4f7817c757db.js";
var K;
function q() {
  return (q = e(() => {
    (L(),
      m(),
      W(),
      U(),
      ne(),
      (K = class {
        entries = [];
        snapshot = [];
        listeners = new Set();
        getSnapshot = () => this.snapshot;
        subscribe = (e) => (
          this.listeners.add(e),
          () => this.listeners.delete(e)
        );
        plugin = new d({
          props: {
            nodeViews: {
              [ae]: (e, t, n) => {
                let r = t.dom.ownerDocument.createElement(`span`);
                r.className = `inline-block max-w-full align-bottom`;
                let i = n(),
                  a = i == null ? null : t.state.doc.resolve(i),
                  o = a?.parent,
                  s = a != null && V(a) != null,
                  c =
                    !s &&
                    o?.type === t.state.schema.nodes.paragraph &&
                    o.childCount === 1;
                (r.classList.toggle(`w-full`, c || s),
                  r.classList.toggle(`my-0.75`, c));
                let l = {
                  container: r,
                  attrs: te.parse(e.attrs),
                  geometry: B(e.attrs.geometry),
                  layout: s ? `normal` : P(o?.attrs.pageLayout),
                  standalone: c,
                  inTableCell: s,
                };
                return (
                  this.entries.push(l),
                  {
                    dom: r,
                    ignoreMutation: () => !0,
                    destroy: () => {
                      this.entries = this.entries.filter((e) => e !== l);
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
                ((this.entries = []), this.publish());
              },
            }
          ),
        });
        publish() {
          (this.entries.length === this.snapshot.length &&
            this.entries.every((e, t) => e === this.snapshot[t])) ||
            ((this.snapshot = [...this.entries]),
            this.listeners.forEach((e) => e()));
        }
      }));
  }))();
}
function ge(e) {
  let n = (0, J.c)(58),
    {
      entry: r,
      data: a,
      isError: c,
      isFetching: l,
      isVisible: u,
      unavailable: d,
      onRetry: p,
      onImageError: m,
    } = e,
    h = f(),
    { attrs: g, geometry: _, layout: v, standalone: y } = r,
    b = a?.blob,
    x = C(m),
    [w, T] = (0, Y.useState)(null),
    E;
  n[0] !== b || n[1] !== x
    ? ((E = (e) => {
        if (e == null || b == null) return;
        let t = new AbortController(),
          n = null;
        return (
          ue(b, t.signal).then(
            (r) => {
              if (t.signal.aborted) {
                URL.revokeObjectURL(r);
                return;
              }
              ((n = r), (e.src = r));
            },
            () => {
              t.signal.aborted || (T({ blob: b, size: null }), x());
            },
          ),
          () => {
            (t.abort(),
              e.removeAttribute(`src`),
              n != null && URL.revokeObjectURL(n));
          }
        );
      }),
      (n[0] = b),
      (n[1] = x),
      (n[2] = E))
    : (E = n[2]);
  let D = E,
    O = a != null && w?.blob === a.blob && w.size != null,
    k = c || (a != null && w?.blob === a.blob && w.size == null),
    A = g.src == null,
    j = !A && !d && !O && (!k || l),
    M = null;
  if (j) {
    let e = u ? `status` : void 0,
      t;
    n[3] === u
      ? (t = n[4])
      : ((t = u ? (0, X.jsx)(ee, { as: `span`, size: `fill` }) : null),
        (n[3] = u),
        (n[4] = t));
    let r;
    n[5] === u
      ? (r = n[6])
      : ((r = u
          ? null
          : (0, X.jsx)(`span`, {
              className: `block size-full bg-secondary-soft-alpha`,
              "aria-hidden": !0,
            })),
        (n[5] = u),
        (n[6] = r));
    let i;
    n[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, X.jsx)(`span`, {
          className: `sr-only`,
          children: (0, X.jsx)(s, {
            id: `codex.page.preview.imageLoading`,
            defaultMessage: `Loading image…`,
            description: `Accessible status while an image in a Page hover preview downloads or decodes`,
          }),
        })),
        (n[7] = i))
      : (i = n[7]);
    let a;
    (n[8] !== e || n[9] !== t || n[10] !== r
      ? ((a = (0, X.jsxs)(`span`, {
          className: `absolute inset-0`,
          role: e,
          children: [t, r, i],
        })),
        (n[8] = e),
        (n[9] = t),
        (n[10] = r),
        (n[11] = a))
      : (a = n[11]),
      (M = a));
  } else if (!O) {
    let e;
    n[12] !== A || n[13] !== p
      ? ((e = A || p == null ? (0, X.jsx)(t, {}) : null),
        (n[12] = A),
        (n[13] = p),
        (n[14] = e))
      : (e = n[14]);
    let r = y ? void 0 : `sr-only`,
      i;
    n[15] === A
      ? (i = n[16])
      : ((i = A
          ? (0, X.jsx)(s, {
              id: `codex.page.preview.imageEmpty`,
              defaultMessage: `No image added`,
              description: `An empty image block in a Page hover preview, with no file to load`,
            })
          : (0, X.jsx)(s, {
              id: `codex.page.preview.imageUnavailable`,
              defaultMessage: `Image unavailable`,
              description: `An image in a Page hover preview could not be downloaded or decoded`,
            })),
        (n[15] = A),
        (n[16] = i));
    let a;
    n[17] !== r || n[18] !== i
      ? ((a = (0, X.jsx)(`span`, {
          role: `status`,
          className: r,
          children: i,
        })),
        (n[17] = r),
        (n[18] = i),
        (n[19] = a))
      : (a = n[19]);
    let c;
    n[20] !== A || n[21] !== h || n[22] !== p || n[23] !== y
      ? ((c =
          !A && p != null
            ? (0, X.jsx)(o, {
                "aria-label": h.formatMessage({
                  id: `codex.page.preview.retryImage`,
                  defaultMessage: `Retry loading image`,
                  description: `Retry button for an image that failed to load in a Page hover preview`,
                }),
                color: `ghostSecondary`,
                size: `compact`,
                uniform: !y,
                onClick: p,
                children: y
                  ? (0, X.jsx)(s, {
                      id: `codex.page.preview.imageRetry`,
                      defaultMessage: `Try again`,
                      description: `Retry loading an image in a Page hover preview`,
                    })
                  : (0, X.jsx)(S, {}),
              })
            : null),
        (n[20] = A),
        (n[21] = h),
        (n[22] = p),
        (n[23] = y),
        (n[24] = c))
      : (c = n[24]);
    let l;
    (n[25] !== e || n[26] !== a || n[27] !== c
      ? ((l = (0, X.jsxs)(`span`, {
          className: `absolute inset-0 flex flex-col items-center justify-center gap-2 overflow-hidden bg-secondary-soft-alpha p-2 text-center text-sm text-secondary select-none`,
          children: [e, a, c],
        })),
        (n[25] = e),
        (n[26] = a),
        (n[27] = c),
        (n[28] = l))
      : (l = n[28]),
      (M = l));
  }
  let N = r.inTableCell && G.tableCell,
    P;
  n[29] === N ? (P = n[30]) : ((P = i(`block`, N)), (n[29] = N), (n[30] = P));
  let F = (j && u) || void 0,
    L = _?.alignment,
    R;
  n[31] === g.src
    ? (R = n[32])
    : ((R = g.src == null ? `full` : (I(g.src) ?? `full`)),
      (n[31] = g.src),
      (n[32] = R));
  let z = _ ?? (O ? w.size : null),
    B = _?.crop ?? null,
    V;
  n[33] === r.container
    ? (V = n[34])
    : ((V = () => r.container.focus({ preventScroll: !0 })),
      (n[33] = r.container),
      (n[34] = V));
  let H;
  n[35] !== g.alt ||
  n[36] !== g.title ||
  n[37] !== a ||
  n[38] !== D ||
  n[39] !== u ||
  n[40] !== O ||
  n[41] !== m ||
  n[42] !== d
    ? ((H =
        u && !d && a != null
          ? (0, X.jsx)(`img`, {
              ref: D,
              alt: g.alt,
              className: i(
                G.image,
                `col-start-1 row-start-1 block size-full object-fill`,
                !O && `opacity-0`,
              ),
              draggable: !1,
              title: g.title ?? void 0,
              onLoad: (e) =>
                T({
                  blob: a.blob,
                  size: {
                    width: e.currentTarget.naturalWidth,
                    height: e.currentTarget.naturalHeight,
                  },
                }),
              onError: () => {
                (T({ blob: a.blob, size: null }), m());
              },
            })
          : null),
      (n[35] = g.alt),
      (n[36] = g.title),
      (n[37] = a),
      (n[38] = D),
      (n[39] = u),
      (n[40] = O),
      (n[41] = m),
      (n[42] = d),
      (n[43] = H))
    : (H = n[43]);
  let U;
  n[44] !== g.src ||
  n[45] !== v ||
  n[46] !== M ||
  n[47] !== H ||
  n[48] !== L ||
  n[49] !== R ||
  n[50] !== z ||
  n[51] !== B ||
  n[52] !== V
    ? ((U = (0, X.jsx)(le, {
        alignment: L,
        source: g.src,
        layout: v,
        overlay: M,
        display: R,
        placeholder: !1,
        size: z,
        crop: B,
        onResize: null,
        onCrop: null,
        onRestoreFocus: V,
        children: H,
      })),
      (n[44] = g.src),
      (n[45] = v),
      (n[46] = M),
      (n[47] = H),
      (n[48] = L),
      (n[49] = R),
      (n[50] = z),
      (n[51] = B),
      (n[52] = V),
      (n[53] = U))
    : (U = n[53]);
  let W;
  return (
    n[54] !== U || n[55] !== P || n[56] !== F
      ? ((W = (0, X.jsx)(`span`, {
          className: P,
          "aria-busy": F,
          children: U,
        })),
        (n[54] = U),
        (n[55] = P),
        (n[56] = F),
        (n[57] = W))
      : (W = n[57]),
    W
  );
}
var J, Y, X;
function _e() {
  return (_e = e(() => {
    ((J = A()),
      p(),
      (Y = v()),
      c(),
      l(),
      M(),
      ie(),
      ce(),
      re(),
      _(),
      se(),
      (X = b()));
  }))();
}
function ve(e) {
  let t = (0, Z.c)(9),
    { pageId: n, registry: r, active: i } = e,
    a = i === void 0 || i,
    o = (0, Q.useSyncExternalStore)(r.subscribe, r.getSnapshot),
    s;
  if (t[0] !== a || t[1] !== o || t[2] !== n) {
    let e;
    (t[4] !== a || t[5] !== n
      ? ((e = (e, t) =>
          (0, we.createPortal)(
            (0, $.jsx)(ye, { entry: e, pageId: n, active: a }),
            e.container,
            String(t),
          )),
        (t[4] = a),
        (t[5] = n),
        (t[6] = e))
      : (e = t[6]),
      (s = o.map(e)),
      (t[0] = a),
      (t[1] = o),
      (t[2] = n),
      (t[3] = s));
  } else s = t[3];
  let c;
  return (
    t[7] === s
      ? (c = t[8])
      : ((c = (0, $.jsx)($.Fragment, { children: s })), (t[7] = s), (t[8] = c)),
    c
  );
}
function ye(e) {
  let t = (0, Z.c)(38),
    { entry: r, pageId: i, active: a } = e,
    o = T(n),
    s = N(z),
    c = N(w),
    l = N(O),
    [u, d] = (0, Q.useState)(xe),
    [f, p] = (0, Q.useState)(!0),
    m,
    h;
  (t[0] !== r.container || t[1] !== u
    ? ((m = () => {
        if (u || typeof IntersectionObserver > `u`) return;
        let e = new IntersectionObserver((t) => {
          t.some(be) && (d(!0), e.disconnect());
        });
        return (e.observe(r.container), () => e.disconnect());
      }),
      (h = [r.container, u]),
      (t[0] = r.container),
      (t[1] = u),
      (t[2] = m),
      (t[3] = h))
    : ((m = t[2]), (h = t[3])),
    (0, Q.useEffect)(m, h));
  let { attrs: _ } = r,
    v = l && s != null,
    y;
  t[4] === _.src
    ? (y = t[5])
    : ((y = _.src == null ? null : R(_.src)), (t[4] = _.src), (t[5] = y));
  let b = y,
    x;
  t[6] !== s || t[7] !== b || t[8] !== i || t[9] !== f || t[10] !== c
    ? ((x = [...H(s, i), `preview`, c, `image`, b, f]),
      (t[6] = s),
      (t[7] = b),
      (t[8] = i),
      (t[9] = f),
      (t[10] = c),
      (t[11] = x))
    : (x = t[11]);
  let S = x,
    C;
  t[12] !== S || t[13] !== o.queryClient
    ? ((C = (e) =>
        o.queryClient.getQueryCache().subscribe((t) => {
          (t.type === `added` ||
            t.type === `updated` ||
            t.type === `removed`) &&
            g({ queryKey: S, exact: !0 }, t.query) &&
            e();
        })),
      (t[12] = S),
      (t[13] = o.queryClient),
      (t[14] = C))
    : (C = t[14]);
  let E = C,
    D;
  t[15] !== S || t[16] !== o.queryClient
    ? ((D = () => o.queryClient.getQueryData(S) != null),
      (t[15] = S),
      (t[16] = o.queryClient),
      (t[17] = D))
    : (D = t[17]);
  let k = (0, Q.useSyncExternalStore)(E, D),
    A;
  t[18] !== a ||
  t[19] !== v ||
  t[20] !== b ||
  t[21] !== u ||
  t[22] !== i ||
  t[23] !== S ||
  t[24] !== f
    ? ((A =
        a &&
        u &&
        v &&
        b != null &&
        (0, $.jsx)(Ce, { pageId: i, fileId: b, thumbnail: f, queryKey: S })),
      (t[18] = a),
      (t[19] = v),
      (t[20] = b),
      (t[21] = u),
      (t[22] = i),
      (t[23] = S),
      (t[24] = f),
      (t[25] = A))
    : (A = t[25]);
  let j = k ? `image` : `empty`,
    M = a && v && b != null,
    P;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = () => p(!1)), (t[26] = P))
    : (P = t[26]);
  let F;
  t[27] !== v ||
  t[28] !== r ||
  t[29] !== u ||
  t[30] !== S ||
  t[31] !== E ||
  t[32] !== j ||
  t[33] !== M
    ? ((F = (0, $.jsx)(
        Se,
        {
          entry: r,
          queryKey: S,
          subscribe: E,
          canRead: v,
          canRetry: M,
          isVisible: u,
          onThumbnailError: P,
        },
        j,
      )),
      (t[27] = v),
      (t[28] = r),
      (t[29] = u),
      (t[30] = S),
      (t[31] = E),
      (t[32] = j),
      (t[33] = M),
      (t[34] = F))
    : (F = t[34]);
  let I;
  return (
    t[35] !== F || t[36] !== A
      ? ((I = (0, $.jsxs)($.Fragment, { children: [A, F] })),
        (t[35] = F),
        (t[36] = A),
        (t[37] = I))
      : (I = t[37]),
    I
  );
}
function be(e) {
  return e.isIntersecting;
}
function xe() {
  return typeof IntersectionObserver > `u`;
}
function Se(e) {
  let t = (0, Z.c)(21),
    {
      entry: r,
      queryKey: i,
      subscribe: a,
      canRead: o,
      canRetry: s,
      isVisible: c,
      onThumbnailError: l,
    } = e,
    u = T(n),
    d;
  t[0] !== i || t[1] !== u.queryClient
    ? ((d = () => u.queryClient.getQueryState(i)),
      (t[0] = i),
      (t[1] = u.queryClient),
      (t[2] = d))
    : (d = t[2]);
  let f = (0, Q.useSyncExternalStore)(a, d),
    p = f?.data,
    m = o ? (p ?? void 0) : void 0,
    h = f?.status === `error`,
    g = f?.fetchStatus === `fetching`,
    _ = !o,
    v;
  t[3] !== s || t[4] !== i || t[5] !== u.queryClient
    ? ((v = s
        ? () => void u.queryClient.refetchQueries({ queryKey: i, exact: !0 })
        : void 0),
      (t[3] = s),
      (t[4] = i),
      (t[5] = u.queryClient),
      (t[6] = v))
    : (v = t[6]);
  let y;
  t[7] !== p?.isThumbnail || t[8] !== l || t[9] !== i || t[10] !== u.queryClient
    ? ((y = () => {
        (u.queryClient.invalidateQueries({
          exact: !0,
          queryKey: i,
          refetchType: `none`,
        }),
          p?.isThumbnail && l());
      }),
      (t[7] = p?.isThumbnail),
      (t[8] = l),
      (t[9] = i),
      (t[10] = u.queryClient),
      (t[11] = y))
    : (y = t[11]);
  let b;
  return (
    t[12] !== r ||
    t[13] !== c ||
    t[14] !== m ||
    t[15] !== h ||
    t[16] !== g ||
    t[17] !== _ ||
    t[18] !== v ||
    t[19] !== y
      ? ((b = (0, $.jsx)(ge, {
          entry: r,
          data: m,
          isError: h,
          isFetching: g,
          isVisible: c,
          unavailable: _,
          onRetry: v,
          onImageError: y,
        })),
        (t[12] = r),
        (t[13] = c),
        (t[14] = m),
        (t[15] = h),
        (t[16] = g),
        (t[17] = _),
        (t[18] = v),
        (t[19] = y),
        (t[20] = b))
      : (b = t[20]),
    b
  );
}
function Ce(e) {
  let t = (0, Z.c)(11),
    { pageId: r, fileId: i, thumbnail: a, queryKey: o } = e,
    s = T(n),
    c = N(z),
    l = N(w),
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = { pageHoverPreviewImage: !0 }), (t[0] = u))
    : (u = t[0]);
  let d;
  t[1] !== c ||
  t[2] !== i ||
  t[3] !== r ||
  t[4] !== s ||
  t[5] !== a ||
  t[6] !== l
    ? ((d = async (e) => {
        let { signal: t } = e,
          n = () => {
            if (
              (t.throwIfAborted(),
              !s.get(O) || s.get(z) !== c || s.get(w) !== l)
            )
              throw Error(`The Page preview is no longer active`);
          };
        if ((n(), i === `page-asset:welcome-banner-v1`)) {
          let e = await fetch(me, { signal: t });
          if (!e.ok) throw Error(`Could not load the built-in Page banner`);
          let r = await e.blob();
          return (n(), { blob: r, isThumbnail: !1 });
        }
        let o = await oe({
          assertReadable: n,
          fileId: i,
          getPageMetadata: () => pe(s, r),
          pageId: r,
          signal: t,
          thumbnail: a,
        });
        return (n(), o);
      }),
      (t[1] = c),
      (t[2] = i),
      (t[3] = r),
      (t[4] = s),
      (t[5] = a),
      (t[6] = l),
      (t[7] = d))
    : (d = t[7]);
  let f;
  return (
    t[8] !== o || t[9] !== d
      ? ((f = {
          queryKey: o,
          gcTime: h.FIVE_MINUTES,
          meta: u,
          retry: !1,
          staleTime: h.FIVE_MINUTES,
          queryFn: d,
        }),
        (t[8] = o),
        (t[9] = d),
        (t[10] = f))
      : (f = t[10]),
    y(f),
    null
  );
}
var Z, Q, we, $;
function Te() {
  return (Te = e(() => {
    ((Z = A()),
      D(),
      j(),
      x(),
      (Q = v()),
      (we = u()),
      E(),
      k(),
      de(),
      fe(),
      re(),
      he(),
      F(),
      a(),
      r(),
      _e(),
      ($ = b()));
  }))();
}
export { q as i, Te as n, K as r, ve as t };
//# sourceMappingURL=images-70988b9aa940.js.map
