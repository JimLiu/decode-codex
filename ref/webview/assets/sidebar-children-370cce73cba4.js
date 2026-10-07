import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as n,
  Ez as r,
  F7t as i,
  GJt as a,
  KJt as o,
  Lun as s,
  Nin as c,
  Oin as l,
  Y5t as u,
  _7t as d,
  eln as f,
  f7t as p,
  iFt as m,
  lkt as h,
  m7t as g,
  mkt as _,
  n7t as v,
  rFt as y,
  sfn as b,
  tFt as x,
  wz as S,
  y7t as C,
  zPt as w,
} from "./app-shared-122c56612a72.js";
import {
  CH as T,
  D5t as ee,
  G5t as E,
  HH as D,
  J$ as O,
  Jen as k,
  Ken as A,
  R5t as j,
  SH as M,
  UH as te,
  Wen as ne,
  Z$ as N,
  _2 as P,
  a$ as F,
  d$ as I,
  v2 as L,
} from "./app-initial-69cd8dbddec5.js";
import { a as R, i as z } from "./references-17fe29b0c42e.js";
import { r as B, t as V } from "./metadata-c58f602a5e0b.js";
import { n as H, r as U, t as W } from "./editor-startup-4c7fdeeb8293.js";
import { n as G, t as K } from "./icons-350c7c53d47d.js";
function q(e) {
  let t = (0, Y.c)(25),
    { pageId: n, indentLevel: r, expanded: i, onNavigate: o } = e,
    s = g(a),
    l = v(),
    u = C(k),
    { files: f, isError: p } = d(Q, n);
  if (!i) return null;
  if (f == null) {
    if (!p) return null;
    let e;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(c, {
          id: `codex.space.page.artifacts.retry`,
          defaultMessage: `Could not load files. Retry`,
          description: `Sidebar action to retry loading a Page's artifact children`,
        })),
        (t[0] = e))
      : (e = t[0]);
    let i;
    t[1] !== l.pathname || t[2] !== n || t[3] !== s
      ? ((i = () => {
          let e = s.get(U, n);
          if (l.pathname === `/space/${n}` && s.get(e.state$)?.error != null) {
            (e.retry(), s.get(E, n).refetch());
            return;
          }
          let t = F({ scope: s, pageId: n });
          (t.session.retry(), t.release(), s.get(E, n).refetch());
        }),
        (t[1] = l.pathname),
        (t[2] = n),
        (t[3] = s),
        (t[4] = i))
      : (i = t[4]);
    let a;
    return (
      t[5] !== r || t[6] !== i
        ? ((a = (0, Z.jsx)(M, { indentLevel: r, label: e, onPress: i })),
          (t[5] = r),
          (t[6] = i),
          (t[7] = a))
        : (a = t[7]),
      a
    );
  }
  let h;
  if (
    t[8] !== u ||
    t[9] !== f ||
    t[10] !== r ||
    t[11] !== l ||
    t[12] !== o ||
    t[13] !== n ||
    t[14] !== s
  ) {
    let e;
    (t[16] !== u ||
    t[17] !== r ||
    t[18] !== l ||
    t[19] !== o ||
    t[20] !== n ||
    t[21] !== s
      ? ((e = (e) => {
          let t = G[e.kind];
          return (0, Z.jsx)(
            M,
            {
              icon: (0, Z.jsx)(t, {}),
              indentLevel: r,
              label: e.fileName,
              onPress: () => {
                let t = {
                  ...l.state,
                  pageArtifact: { accountId: u, pageId: n, reference: e },
                };
                (m(s, `/space/${n}`, { state: { ...t, scrollPageToTop: !1 } }),
                  o?.());
              },
            },
            J(e),
          );
        }),
        (t[16] = u),
        (t[17] = r),
        (t[18] = l),
        (t[19] = o),
        (t[20] = n),
        (t[21] = s),
        (t[22] = e))
      : (e = t[22]),
      (h = f.map(e)),
      (t[8] = u),
      (t[9] = f),
      (t[10] = r),
      (t[11] = l),
      (t[12] = o),
      (t[13] = n),
      (t[14] = s),
      (t[15] = h));
  } else h = t[15];
  let _;
  return (
    t[23] === h
      ? (_ = t[24])
      : ((_ = (0, Z.jsx)(Z.Fragment, { children: h })),
        (t[23] = h),
        (t[24] = _)),
    _
  );
}
function J(e) {
  return `fileId` in e
    ? e.fileId
    : JSON.stringify([e.threadId, e.kind, e.relativePath ?? e.fileName]);
}
var Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((Y = b()),
      (X = t(s(), 1)),
      p(),
      l(),
      u(),
      y(),
      _(),
      w(),
      P(),
      S(),
      V(),
      N(),
      ne(),
      H(),
      I(),
      ee(),
      o(),
      T(),
      K(),
      R(),
      D(),
      (Z = f()),
      (Q = i(
        a,
        () => ({ files: void 0, isError: !1 }),
        (e, { get: t, scope: i, set: a }) => {
          let o = t(k),
            s = t(h);
          if (o == null) {
            a({ files: void 0, isError: !1 });
            return;
          }
          let c = (t) => {
              (a(t),
                (t.files != null || t.isError) &&
                  i.set(
                    te,
                    { accountId: o, userId: s, pageId: e },
                    t.files == null ? void 0 : t.files.length > 0,
                  ));
            },
            l = t(A),
            { data: u, isError: d } = t(E, e);
          if (
            u != null &&
            (!u.metadata.access.can_read || u.metadata.deleted_at != null)
          ) {
            c({ files: void 0, isError: !0 });
            return;
          }
          let f = t(x).pathname?.match(/^\/space\/([^/?]+)/)?.[1] === e,
            p = f ? t(U, e) : void 0,
            m = p == null ? null : t(p.state$),
            g = f
              ? (t(B, e) ??
                u?.metadata ??
                t(j, e, { enabled: !1 }).data?.metadata)
              : u?.metadata;
          if (f && g == null && m?.documentType == null) {
            c({ files: void 0, isError: d || m?.error != null });
            return;
          }
          let _ =
              f &&
              g?.site_project_id == null &&
              (g == null ? m?.documentType === `page` : r(g) === `page`),
            v = F({
              scope: i,
              pageId: e,
              requestedScope: _
                ? W(g?.access, `content`, m?.grantedScope)
                : `read`,
              initialBootstrap: _ ? p?.takeBootstrap() : void 0,
            });
          l && u != null && v.session.applyPageRead(u);
          let y = O((e) => i.get(n).formatMessage(e)),
            b,
            S = new Map(),
            C = () => {
              let e = v.session.getSnapshot();
              if (
                e.errorCode === `page_read_forbidden` ||
                e.errorCode === `page_not_found` ||
                e.errorCode === `page_deleted`
              ) {
                c({ files: void 0, isError: !0 });
                return;
              }
              if (b === e.documentRevision) return;
              let t = l ? u?.content?.blocks : void 0,
                n = e.hasDocument ? L(v.session.document).units : t;
              if (n == null) {
                c({ files: void 0, isError: d || e.status === `error` });
                return;
              }
              b = e.documentRevision;
              let r = new Map(),
                i = new Map();
              for (let e of n) {
                if (e.kind != null && e.kind !== `markdown`) continue;
                let t =
                  S.get(e.markdown) ??
                  z(y.parse(e.markdown)).map(({ reference: e }) => e);
                i.set(e.markdown, t);
                for (let e of t) r.set(J(e), e);
              }
              ((S = i),
                c(
                  d && r.size === 0
                    ? { files: void 0, isError: !0 }
                    : { files: [...r.values()], isError: !1 },
                ));
            },
            w = v.session.subscribe(C);
          return (
            C(),
            () => {
              (w(), v.release());
            }
          );
        },
        { autoDispose: !0, isEqual: X.default },
      )));
  }))();
}
$();
export { q as PageArtifactSidebarChildren };
//# sourceMappingURL=sidebar-children-370cce73cba4.js.map
