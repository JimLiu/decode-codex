const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./version-preview-5cc0f4520220.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./snapshot-300cc4129e5d.js",
      "./document-50c351056424.js",
      "./presentation-b15e27d58b86.js",
      "./spreadsheet-d74081890a07.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  FE as n,
  GJt as r,
  GS as i,
  Gjt as a,
  IE as o,
  KJt as s,
  ME as c,
  Nin as l,
  Oin as u,
  PE as d,
  Qun as f,
  Rin as p,
  TE as m,
  US as h,
  Wjt as g,
  YS as _,
  ZS as v,
  cfn as y,
  dYt as b,
  eC as x,
  eln as S,
  f7t as C,
  m7t as w,
  sfn as T,
  tC as E,
  uYt as D,
  wE as O,
} from "./app-shared-122c56612a72.js";
import {
  FGn as k,
  Fqt as A,
  Hl as j,
  JGn as M,
  Nqt as ee,
  P$ as N,
  R$ as te,
  Ul as ne,
  X$ as re,
  Z$ as ie,
  _2 as ae,
  _l as oe,
  eyn as se,
  tyn as ce,
  v2 as le,
  vl as ue,
  yKn as P,
} from "./app-initial-69cd8dbddec5.js";
import { n as F, t as I } from "./writing-block-theme-61c0ed2a12ed.js";
import { n as L, t as R } from "./writing-block-editor-styles-90146127a9c9.js";
import {
  D as z,
  E as B,
  T as V,
  n as H,
  t as U,
  w as de,
} from "./preview-e82ba5bea81b.js";
import { n as fe, t as pe } from "./editor.module-7f2d4f30504f.js";
import { i as me, n as he, r as ge, t as _e } from "./images-70988b9aa940.js";
import { n as ve, t as ye } from "./checkpoint-b4d8338061aa.js";
function be(e) {
  let t = (0, W.c)(33),
    { update: n, pageId: i } = e,
    a = w(r),
    o = p(),
    s = (0, G.useId)(),
    c;
  t[0] === s ? (c = t[1]) : ((c = () => new de(s)), (t[0] = s), (t[1] = c));
  let [u] = (0, G.useState)(c),
    [d] = (0, G.useState)(Ce),
    [f] = (0, G.useState)(Se),
    m;
  t[2] === n ? (m = t[3]) : ((m = () => we(n)), (t[2] = n), (t[3] = m));
  let [h] = (0, G.useState)(m);
  if (h == null) {
    let e;
    return (
      t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, K.jsx)(`p`, {
            role: `alert`,
            children: (0, K.jsx)(l, {
              id: `codex.page.versions.invalidDocument`,
              defaultMessage: `This version could not be displayed`,
              description: `Error when saved Page content is not a valid document`,
            }),
          })),
          (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  let g, _;
  t[5] !== o.formatMessage || t[6] !== h.units
    ? ((g = re(o.formatMessage)),
      (_ = N(g.parse(``), h.units, g)),
      (t[5] = o.formatMessage),
      (t[6] = h.units),
      (t[7] = g),
      (t[8] = _))
    : ((g = t[7]), (_ = t[8]));
  let v = _,
    y;
  t[9] === h.title
    ? (y = t[10])
    : ((y = (0, K.jsx)(`h1`, {
        className: `text-xl font-semibold`,
        children: h.title,
      })),
      (t[9] = h.title),
      (t[10] = y));
  let b;
  t[11] !== u ||
  t[12] !== v ||
  t[13] !== d ||
  t[14] !== o ||
  t[15] !== g ||
  t[16] !== f ||
  t[17] !== i ||
  t[18] !== a
    ? ((b = (0, K.jsx)(`div`, {
        ref: (e) => {
          if (e == null) return;
          let t = U(e, v, {
            pageLinks: { scope: a, pageId: i, intl: o, icons: f },
            checkboxes: u,
            onOpenLink: xe,
            plugins: [f.createPlugin(g.schema()), d.plugin],
          });
          return () => t.destroy();
        },
        className: `${L.root} px-0`,
        style: F,
      })),
      (t[11] = u),
      (t[12] = v),
      (t[13] = d),
      (t[14] = o),
      (t[15] = g),
      (t[16] = f),
      (t[17] = i),
      (t[18] = a),
      (t[19] = b))
    : (b = t[19]);
  let x;
  t[20] === u
    ? (x = t[21])
    : ((x = (0, K.jsx)(B, { editable: !1, registry: u })),
      (t[20] = u),
      (t[21] = x));
  let S;
  t[22] === f
    ? (S = t[23])
    : ((S = (0, K.jsx)(oe, { registry: f })), (t[22] = f), (t[23] = S));
  let C;
  t[24] !== d || t[25] !== i
    ? ((C = (0, K.jsx)(_e, { pageId: i, registry: d })),
      (t[24] = d),
      (t[25] = i),
      (t[26] = C))
    : (C = t[26]);
  let T;
  return (
    t[27] !== y || t[28] !== b || t[29] !== x || t[30] !== S || t[31] !== C
      ? ((T = (0, K.jsxs)(`div`, {
          className: `${pe.PageDocumentTheme} flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-panel`,
          children: [y, b, x, S, C],
        })),
        (t[27] = y),
        (t[28] = b),
        (t[29] = x),
        (t[30] = S),
        (t[31] = C),
        (t[32] = T))
      : (T = t[32]),
    T
  );
}
function xe(e, t) {
  ce({
    event: e,
    href: t,
    initiator: `markdown_link_click`,
    openTarget: `external-browser`,
  });
}
function Se() {
  return new j();
}
function Ce() {
  return new ge();
}
function we(e) {
  let t = new k();
  try {
    return (M(t, e), le(t));
  } catch {
    return null;
  } finally {
    t.destroy();
  }
}
var W, G, K;
function q() {
  return (q = e(() => {
    ((W = T()),
      R(),
      I(),
      C(),
      (G = y()),
      u(),
      P(),
      se(),
      ue(),
      ne(),
      ae(),
      z(),
      V(),
      te(),
      ie(),
      H(),
      me(),
      he(),
      s(),
      fe(),
      (K = S()));
  }))();
}
function Te(e) {
  let t = (0, X.c)(40),
    {
      accountId: r,
      pageId: a,
      selection: o,
      streamKind: s,
      documentType: c,
      onClose: u,
    } = e,
    d = o.kind === `checkpoint` ? o.checkpointId : `current`,
    f;
  t[0] !== r || t[1] !== a || t[2] !== s || t[3] !== d
    ? ((f = [`space`, `page-version-content`, r, a, s, d]),
      (t[0] = r),
      (t[1] = a),
      (t[2] = s),
      (t[3] = d),
      (t[4] = f))
    : (f = t[4]);
  let p = o.kind === `checkpoint`,
    m;
  t[5] !== a || t[6] !== o.checkpointId || t[7] !== o.kind || t[8] !== s
    ? ((m = (e) => {
        let { signal: t } = e;
        if (o.kind !== `checkpoint`) throw Error(`No checkpoint selected`);
        return ye({
          pageId: a,
          checkpointId: o.checkpointId,
          streamKind: s,
          signal: t,
        });
      }),
      (t[5] = a),
      (t[6] = o.checkpointId),
      (t[7] = o.kind),
      (t[8] = s),
      (t[9] = m))
    : (m = t[9]);
  let _;
  t[10] !== f || t[11] !== p || t[12] !== m
    ? ((_ = {
        queryKey: f,
        enabled: p,
        queryFn: m,
        staleTime: 1 / 0,
        gcTime: g.FIVE_MINUTES,
        retry: !1,
      }),
      (t[10] = f),
      (t[11] = p),
      (t[12] = m),
      (t[13] = _))
    : (_ = t[13]);
  let { data: y, isPending: S, isError: C, refetch: w } = b(_),
    T = o.kind === `current` ? o.update : y,
    E;
  t[14] === u
    ? (E = t[15])
    : ((E = (e) => {
        e || u();
      }),
      (t[14] = u),
      (t[15] = E));
  let D;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = { "aria-describedby": void 0 }), (t[16] = D))
    : (D = t[16]);
  let O;
  t[17] !== o.kind || t[18] !== o.sequence
    ? ((O = (0, Z.jsx)(i, {
        title: (0, Z.jsx)(x, {
          className: `contents`,
          children:
            o.kind === `current`
              ? (0, Z.jsx)(l, {
                  id: `codex.page.versions.current`,
                  defaultMessage: `Current version`,
                  description: `The current live Page document captured when its version preview was opened`,
                })
              : (0, Z.jsx)(l, {
                  id: `codex.page.versions.checkpoint`,
                  defaultMessage: `Checkpoint #{sequence}`,
                  description: `Saved Page checkpoint identified by its document sequence number`,
                  values: { sequence: o.sequence },
                }),
        }),
      })),
      (t[17] = o.kind),
      (t[18] = o.sequence),
      (t[19] = O))
    : (O = t[19]);
  let k;
  t[20] !== c || t[21] !== u || t[22] !== a || t[23] !== T
    ? ((k =
        T == null
          ? null
          : (0, Z.jsxs)(ee, {
              name: `PageVersionPreview`,
              fallback: J,
              children: [
                c === `page` ? (0, Z.jsx)(be, { pageId: a, update: T }) : null,
                c !== `page` && c !== `unsupported`
                  ? (0, Z.jsx)(Q, { pageId: a, update: T, documentType: c })
                  : null,
                c === `unsupported` ? (0, Z.jsx)(Y, { onRetry: u }) : null,
              ],
            })),
      (t[20] = c),
      (t[21] = u),
      (t[22] = a),
      (t[23] = T),
      (t[24] = k))
    : (k = t[24]);
  let A;
  t[25] !== C || t[26] !== w || t[27] !== T
    ? ((A =
        T == null && C
          ? (0, Z.jsx)(Y, {
              onRetry: () => {
                w();
              },
            })
          : null),
      (t[25] = C),
      (t[26] = w),
      (t[27] = T),
      (t[28] = A))
    : (A = t[28]);
  let j;
  t[29] !== S || t[30] !== T
    ? ((j =
        T == null && S
          ? (0, Z.jsxs)(`div`, {
              className: `flex items-center gap-2 text-sm text-codex-description`,
              role: `status`,
              children: [
                (0, Z.jsx)(n, { className: `icon-xs` }),
                (0, Z.jsx)(l, {
                  id: `codex.page.versions.loadingPreview`,
                  defaultMessage: `Loading version…`,
                  description: `Status while downloading and verifying a historical Page checkpoint`,
                }),
              ],
            })
          : null),
      (t[29] = S),
      (t[30] = T),
      (t[31] = j))
    : (j = t[31]);
  let M;
  t[32] !== A || t[33] !== j || t[34] !== O || t[35] !== k
    ? ((M = (0, Z.jsxs)(h, { size: `full`, children: [O, k, A, j] })),
      (t[32] = A),
      (t[33] = j),
      (t[34] = O),
      (t[35] = k),
      (t[36] = M))
    : (M = t[36]);
  let N;
  return (
    t[37] !== M || t[38] !== E
      ? ((N = (0, Z.jsx)(v, {
          open: !0,
          size: `xxxwideTall`,
          onOpenChange: E,
          contentProps: D,
          children: M,
        })),
        (t[37] = M),
        (t[38] = E),
        (t[39] = N))
      : (N = t[39]),
    N
  );
}
function J(e) {
  return (0, Z.jsx)(Y, { onRetry: () => e.resetError() });
}
function Y(e) {
  let t = (0, X.c)(4),
    { onRetry: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, Z.jsx)(l, {
        id: `codex.page.versions.previewError`,
        defaultMessage: `Could not load this version`,
        description: `Error when a saved Page checkpoint is unavailable or cannot be verified`,
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, Z.jsx)(l, {
        id: `codex.page.versions.retry`,
        defaultMessage: `Try again`,
        description: `Retry loading Page version history or a historical checkpoint after a failure`,
      })),
      (t[1] = i))
    : (i = t[1]);
  let a;
  return (
    t[2] === n
      ? (a = t[3])
      : ((a = (0, Z.jsxs)(`div`, {
          className: `flex items-center justify-between gap-3`,
          role: `alert`,
          children: [
            r,
            (0, Z.jsx)(c, {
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
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = T()),
      D(),
      u(),
      d(),
      E(),
      _(),
      A(),
      O(),
      o(),
      a(),
      ve(),
      q(),
      (Z = S()),
      t(),
      (Q = m(
        async () =>
          (
            await f(
              async () => {
                let { NativePageVersionPreview: e } = await import(
                  `./version-preview-5cc0f4520220.js`
                );
                return { NativePageVersionPreview: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]),
              import.meta.url,
            )
          ).NativePageVersionPreview,
        {
          fallback: (0, Z.jsx)(`span`, {
            role: `status`,
            children: (0, Z.jsx)(l, {
              id: `codex.page.versions.loadingPreview`,
              defaultMessage: `Loading version…`,
              description: `Status while downloading and verifying a historical Page checkpoint`,
            }),
          }),
          errorFallback: (0, Z.jsx)(`span`, {
            role: `alert`,
            children: (0, Z.jsx)(l, {
              id: `codex.page.versions.nativeLoadError`,
              defaultMessage: `Could not open this preview. Reopen the page to try again`,
              description: `Error when the native version preview interface could not be loaded`,
            }),
          }),
        },
      )));
  }))();
}
$();
export { Te as PageVersionDialog };
//# sourceMappingURL=dialog-4ab9168a3387.js.map
