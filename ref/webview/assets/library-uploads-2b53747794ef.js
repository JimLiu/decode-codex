import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  Hcn as n,
  IE as r,
  LE as i,
  ME as a,
  Nin as o,
  OS as s,
  Oin as c,
  Ott as l,
  PE as u,
  Qcn as d,
  RE as f,
  Rin as p,
  Ucn as m,
  cfn as h,
  clt as g,
  eln as _,
  f7t as v,
  i6 as y,
  kS as b,
  ktt as x,
  l8 as S,
  llt as C,
  m7t as w,
  q3 as T,
  sfn as E,
  vtt as D,
  x6 as O,
  y7t as k,
} from "./app-shared-122c56612a72.js";
import {
  $B as A,
  $it as j,
  BGt as M,
  QB as N,
  Qit as P,
  Wit as F,
  Yit as I,
  ZB as L,
  eV as R,
  eot as z,
  lot as B,
  nV as V,
  rV as H,
  tV as U,
  tot as ee,
  zGt as te,
} from "./app-initial-69cd8dbddec5.js";
import { bt as ne, xt as re } from "./app-primary-1a9a7a89414a.js";
function ie(e) {
  let t = (0, W.c)(63),
    { items: r, onClose: c, onRemove: l, onRetry: u } = e,
    d = p(),
    f = (0, G.useId)(),
    m = (0, G.useId)(),
    [h, g] = (0, G.useState)(!1);
  if (r.length === 0) return null;
  let _;
  t[0] === r ? (_ = t[1]) : ((_ = r.filter(se)), (t[0] = r), (t[1] = _));
  let v = _.length,
    b;
  t[2] === r ? (b = t[3]) : ((b = r.some(oe)), (t[2] = r), (t[3] = b));
  let S = b,
    C;
  t[4] === r.length
    ? (C = t[5])
    : ((C = (0, K.jsx)(o, {
        id: `appgenPage.cloudUpload.panel.title`,
        defaultMessage: `{count, plural, one {Uploading # file} other {Uploading # files}}`,
        description: `Title of the floating Library upload progress panel. The count is the number of files in the current panel, including files that are queued, uploading, completed, or failed`,
        values: { count: r.length },
      })),
      (t[4] = r.length),
      (t[5] = C));
  let w;
  t[6] !== C || t[7] !== f
    ? ((w = (0, K.jsx)(`h2`, {
        id: f,
        className: `min-w-0 truncate text-sm font-medium`,
        children: C,
      })),
      (t[6] = C),
      (t[7] = f),
      (t[8] = w))
    : (w = t[8]);
  let T;
  t[9] !== v || t[10] !== d || t[11] !== r.length
    ? ((T = d.formatMessage(
        {
          id: `appgenPage.cloudUpload.panel.progressLabel`,
          defaultMessage: `{completedCount} of {totalCount} files uploaded`,
          description: `Accessible label for the floating Library upload panel's overall progress indicator. completedCount is the number of successfully uploaded files and totalCount is the total number of files in the panel`,
        },
        { completedCount: v, totalCount: r.length },
      )),
      (t[9] = v),
      (t[10] = d),
      (t[11] = r.length),
      (t[12] = T))
    : (T = t[12]);
  let E = (v / r.length) * 100,
    D;
  t[13] === E
    ? (D = t[14])
    : ((D = (0, K.jsx)(s, { percent: E, size: 14 })), (t[13] = E), (t[14] = D));
  let O;
  t[15] !== v || t[16] !== r.length
    ? ((O = (0, K.jsx)(`span`, {
        className: `tabular-nums`,
        children: (0, K.jsx)(o, {
          id: `appgenPage.cloudUpload.panel.progress`,
          defaultMessage: `{completedCount}/{totalCount}`,
          description: `Compact overall progress in the floating Library upload panel. completedCount is the number of successfully uploaded files and totalCount is the number of files in the panel`,
          values: { completedCount: v, totalCount: r.length },
        }),
      })),
      (t[15] = v),
      (t[16] = r.length),
      (t[17] = O))
    : (O = t[17]);
  let k;
  t[18] !== T || t[19] !== D || t[20] !== O
    ? ((k = (0, K.jsxs)(`div`, {
        "aria-label": T,
        className: `flex items-center gap-1.5 text-xs`,
        role: `img`,
        children: [D, O],
      })),
      (t[18] = T),
      (t[19] = D),
      (t[20] = O),
      (t[21] = k))
    : (k = t[21]);
  let A = !h,
    j;
  t[22] !== d || t[23] !== h
    ? ((j = h
        ? d.formatMessage({
            id: `appgenPage.cloudUpload.panel.expand`,
            defaultMessage: `Expand upload progress`,
            description: `Accessible label for the button that expands the floating Library upload progress panel to show individual files`,
          })
        : d.formatMessage({
            id: `appgenPage.cloudUpload.panel.collapse`,
            defaultMessage: `Collapse upload progress`,
            description: `Accessible label for the button that collapses the floating Library upload progress panel while keeping its overall progress visible`,
          })),
      (t[22] = d),
      (t[23] = h),
      (t[24] = j))
    : (j = t[24]);
  let M;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = () => g(ae)), (t[25] = M))
    : (M = t[25]);
  let N = h && `rotate-180`,
    P;
  t[26] === N ? (P = t[27]) : ((P = n(N)), (t[26] = N), (t[27] = P));
  let F;
  t[28] === P
    ? (F = t[29])
    : ((F = (0, K.jsx)(y, { className: P })), (t[28] = P), (t[29] = F));
  let I;
  t[30] !== m || t[31] !== A || t[32] !== j || t[33] !== F
    ? ((I = (0, K.jsx)(a, {
        "aria-controls": m,
        "aria-expanded": A,
        "aria-label": j,
        color: `ghostSecondary`,
        size: `iconMd`,
        onClick: M,
        children: F,
      })),
      (t[30] = m),
      (t[31] = A),
      (t[32] = j),
      (t[33] = F),
      (t[34] = I))
    : (I = t[34]);
  let L;
  t[35] !== S || t[36] !== d || t[37] !== c
    ? ((L = S
        ? null
        : (0, K.jsx)(a, {
            "aria-label": d.formatMessage({
              id: `appgenPage.cloudUpload.panel.close`,
              defaultMessage: `Close upload progress`,
              description: `Accessible label for the button that dismisses the floating Library upload progress panel after all uploads finish`,
            }),
            color: `ghostSecondary`,
            size: `iconMd`,
            onClick: c,
            children: (0, K.jsx)(i, { asset: x }),
          })),
      (t[35] = S),
      (t[36] = d),
      (t[37] = c),
      (t[38] = L))
    : (L = t[38]);
  let R;
  t[39] !== I || t[40] !== L || t[41] !== k
    ? ((R = (0, K.jsxs)(`div`, {
        className: `flex shrink-0 items-center gap-2`,
        children: [k, I, L],
      })),
      (t[39] = I),
      (t[40] = L),
      (t[41] = k),
      (t[42] = R))
    : (R = t[42]);
  let z;
  t[43] !== R || t[44] !== w
    ? ((z = (0, K.jsxs)(`div`, {
        className: `flex items-center justify-between gap-3 border-b border-default px-4 py-3`,
        children: [w, R],
      })),
      (t[43] = R),
      (t[44] = w),
      (t[45] = z))
    : (z = t[45]);
  let B;
  if (t[46] !== r || t[47] !== l || t[48] !== u) {
    let e;
    (t[50] !== l || t[51] !== u
      ? ((e = (e) =>
          (0, K.jsx)(ce, { item: e, onRemove: l, onRetry: u }, e.id)),
        (t[50] = l),
        (t[51] = u),
        (t[52] = e))
      : (e = t[52]),
      (B = r.map(e)),
      (t[46] = r),
      (t[47] = l),
      (t[48] = u),
      (t[49] = B));
  } else B = t[49];
  let V;
  t[53] !== h || t[54] !== m || t[55] !== B
    ? ((V = (0, K.jsx)(`div`, {
        id: m,
        className: `max-h-64 overflow-y-auto`,
        hidden: h,
        role: `list`,
        children: B,
      })),
      (t[53] = h),
      (t[54] = m),
      (t[55] = B),
      (t[56] = V))
    : (V = t[56]);
  let H;
  t[57] !== z || t[58] !== V
    ? ((H = (0, K.jsxs)(`div`, {
        className: `pointer-events-auto overflow-hidden rounded-xl border border-default bg-surface-elevated-secondary text-default shadow-lg`,
        children: [z, V],
      })),
      (t[57] = z),
      (t[58] = V),
      (t[59] = H))
    : (H = t[59]);
  let U;
  return (
    t[60] !== H || t[61] !== f
      ? ((U = (0, K.jsx)(`section`, {
          "aria-labelledby": f,
          className: `fixed inset-x-4 bottom-4 z-50 select-none sm:left-auto sm:w-96`,
          children: H,
        })),
        (t[60] = H),
        (t[61] = f),
        (t[62] = U))
      : (U = t[62]),
    U
  );
}
function ae(e) {
  return !e;
}
function oe(e) {
  return (
    e.status === `queued` ||
    e.status === `uploading` ||
    e.status === `processing`
  );
}
function se(e) {
  return e.status === `success`;
}
function ce(e) {
  let r = (0, W.c)(44),
    { item: s, onRemove: c, onRetry: l } = e,
    u = p(),
    d,
    f;
  bb0: switch (s.status) {
    case `failed`: {
      let e;
      (r[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, K.jsx)(S, { className: `text-chart-red` })), (r[0] = e))
        : (e = r[0]),
        (d = e));
      let t;
      (r[1] === s.errorMessage
        ? (t = r[2])
        : ((t =
            s.errorMessage ??
            (0, K.jsx)(o, {
              id: `appgenPage.cloudUpload.panel.failed`,
              defaultMessage: `Unable to upload`,
              description: `Status shown under an individual file in the floating Library upload progress panel when that file fails to upload`,
            })),
          (r[1] = s.errorMessage),
          (r[2] = t)),
        (f = t));
      break bb0;
    }
    case `queued`: {
      let e;
      (r[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, K.jsx)(O, { className: `text-secondary` })), (r[3] = e))
        : (e = r[3]),
        (d = e));
      let t;
      (r[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, K.jsx)(o, {
            id: `appgenPage.cloudUpload.panel.queued`,
            defaultMessage: `Queued`,
            description: `Status shown under an individual file in the floating Library upload progress panel while it waits for an earlier file to finish uploading`,
          })),
          (r[4] = t))
        : (t = r[4]),
        (f = t));
      break bb0;
    }
    case `processing`: {
      let e;
      (r[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, K.jsx)(t, { className: `icon-sm text-secondary` })),
          (r[5] = e))
        : (e = r[5]),
        (d = e));
      let n;
      (r[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, K.jsx)(o, {
            id: `appgenPage.cloudUpload.panel.processing`,
            defaultMessage: `Processing…`,
            description: `Status shown under an individual file in the floating Library upload progress panel after its bytes upload while its Library record is being processed`,
          })),
          (r[6] = n))
        : (n = r[6]),
        (f = n));
      break bb0;
    }
    case `success`: {
      let e;
      (r[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, K.jsx)(T, { className: `text-chart-green` })), (r[7] = e))
        : (e = r[7]),
        (d = e));
      let t;
      (r[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, K.jsx)(o, {
            id: `appgenPage.cloudUpload.panel.uploaded`,
            defaultMessage: `Uploaded`,
            description: `Status shown under an individual file in the floating Library upload progress panel after the file is successfully added to the Library`,
          })),
          (r[8] = t))
        : (t = r[8]),
        (f = t));
      break bb0;
    }
    case `uploading`: {
      let e;
      (r[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, K.jsx)(t, { className: `icon-sm text-secondary` })),
          (r[9] = e))
        : (e = r[9]),
        (d = e));
      let n;
      r[10] === s.progress
        ? (n = r[11])
        : ((n = Math.round(s.progress)), (r[10] = s.progress), (r[11] = n));
      let i;
      (r[12] === n
        ? (i = r[13])
        : ((i = (0, K.jsx)(o, {
            id: `appgenPage.cloudUpload.panel.uploading`,
            defaultMessage: `Uploading… {progress}%`,
            description: `Status shown under an individual file in the floating Library upload progress panel while its bytes are uploading. progress is a whole-number percentage from 0 to 100`,
            values: { progress: n },
          })),
          (r[12] = n),
          (r[13] = i)),
        (f = i));
    }
  }
  let m;
  r[14] === d
    ? (m = r[15])
    : ((m = (0, K.jsx)(`div`, {
        className: `flex size-8 shrink-0 items-center justify-center rounded-lg border border-default`,
        children: d,
      })),
      (r[14] = d),
      (r[15] = m));
  let h;
  r[16] === s.fileName
    ? (h = r[17])
    : ((h = (0, K.jsx)(`div`, {
        className: `truncate text-sm`,
        children: s.fileName,
      })),
      (r[16] = s.fileName),
      (r[17] = h));
  let _ =
      s.status === `failed`
        ? `whitespace-normal text-chart-red`
        : `truncate text-secondary`,
    v;
  r[18] === _ ? (v = r[19]) : ((v = n(`text-xs`, _)), (r[18] = _), (r[19] = v));
  let y;
  r[20] !== f || r[21] !== v
    ? ((y = (0, K.jsx)(`div`, { className: v, children: f })),
      (r[20] = f),
      (r[21] = v),
      (r[22] = y))
    : (y = r[22]);
  let b;
  r[23] !== h || r[24] !== y
    ? ((b = (0, K.jsxs)(`div`, {
        className: `min-w-0 flex-1`,
        children: [h, y],
      })),
      (r[23] = h),
      (r[24] = y),
      (r[25] = b))
    : (b = r[25]);
  let C;
  r[26] !== u ||
  r[27] !== s.fileName ||
  r[28] !== s.id ||
  r[29] !== s.retryable ||
  r[30] !== s.status ||
  r[31] !== l
    ? ((C =
        s.status === `failed` && s.retryable
          ? (0, K.jsx)(a, {
              "aria-label": u.formatMessage(
                {
                  id: `appgenPage.cloudUpload.panel.retry`,
                  defaultMessage: `Retry uploading {fileName}`,
                  description: `Accessible label for the button that retries a failed file in the floating Library upload progress panel. fileName is the name of the failed file`,
                },
                { fileName: s.fileName },
              ),
              color: `ghostSecondary`,
              size: `iconMd`,
              onClick: () => l(s.id),
              children: (0, K.jsx)(i, { asset: g }),
            })
          : null),
      (r[26] = u),
      (r[27] = s.fileName),
      (r[28] = s.id),
      (r[29] = s.retryable),
      (r[30] = s.status),
      (r[31] = l),
      (r[32] = C))
    : (C = r[32]);
  let w;
  r[33] !== u ||
  r[34] !== s.fileName ||
  r[35] !== s.id ||
  r[36] !== s.status ||
  r[37] !== c
    ? ((w =
        s.status === `failed`
          ? (0, K.jsx)(a, {
              "aria-label": u.formatMessage(
                {
                  id: `appgenPage.cloudUpload.panel.remove`,
                  defaultMessage: `Remove failed upload {fileName}`,
                  description: `Accessible label for the button that removes a failed file from the floating Library upload progress panel without deleting any existing Library file. fileName is the name of the failed upload`,
                },
                { fileName: s.fileName },
              ),
              color: `ghostSecondary`,
              size: `iconMd`,
              onClick: () => c(s.id),
              children: (0, K.jsx)(i, { asset: x }),
            })
          : null),
      (r[33] = u),
      (r[34] = s.fileName),
      (r[35] = s.id),
      (r[36] = s.status),
      (r[37] = c),
      (r[38] = w))
    : (w = r[38]);
  let E;
  return (
    r[39] !== m || r[40] !== b || r[41] !== C || r[42] !== w
      ? ((E = (0, K.jsxs)(`div`, {
          className: `flex min-w-0 items-center gap-3 border-b border-default px-4 py-3 last:border-b-0`,
          role: `listitem`,
          children: [m, b, C, w],
        })),
        (r[39] = m),
        (r[40] = b),
        (r[41] = C),
        (r[42] = w),
        (r[43] = E))
      : (E = r[43]),
    E
  );
}
var W, G, K;
function q() {
  return (q = e(() => {
    ((W = E()),
      C(),
      l(),
      m(),
      (G = h()),
      c(),
      u(),
      f(),
      D(),
      b(),
      r(),
      (K = _()));
  }))();
}
function le() {
  let e = (0, Y.c)(12),
    t = w(ee),
    n = (0, X.useContext)(te)?.shellElement,
    r = k(H),
    i,
    a,
    o;
  e[0] === t
    ? ((i = e[1]), (a = e[2]), (o = e[3]))
    : ((i = () => L(t)),
      (a = (e) => L(t, e)),
      (o = (e) => void A(t, e)),
      (e[0] = t),
      (e[1] = i),
      (e[2] = a),
      (e[3] = o));
  let s;
  e[4] !== i || e[5] !== a || e[6] !== o || e[7] !== r
    ? ((s = (0, Q.jsx)(ie, { items: r, onClose: i, onRemove: a, onRetry: o })),
      (e[4] = i),
      (e[5] = a),
      (e[6] = o),
      (e[7] = r),
      (e[8] = s))
    : (s = e[8]);
  let c = s,
    l;
  return (
    e[9] !== c || e[10] !== n
      ? ((l = n == null ? c : (0, Z.createPortal)(c, n)),
        (e[9] = c),
        (e[10] = n),
        (e[11] = l))
      : (l = e[11]),
    l
  );
}
function ue(e) {
  let t = (0, Y.c)(12),
    { children: n } = e,
    r = w(z),
    i = k(U),
    [a, o] = (0, X.useState)(!1),
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = []), (t[0] = s))
    : (s = t[0]);
  let c = (0, X.useRef)(s),
    l;
  t[1] !== i || t[2] !== r
    ? ((l = (e) => {
        if (
          F(e.dataTransfer) &&
          (e.preventDefault(),
          e.target instanceof Node &&
            e.currentTarget.contains(e.target) &&
            (e.stopPropagation(),
            e.type === `dragenter`
              ? c.current.push(e.target)
              : e.type === `drop` && (c.current = []),
            (e.dataTransfer.dropEffect = i ? `copy` : `none`),
            o(i && e.type !== `drop`),
            i && e.type === `drop`))
        ) {
          let t = P(e.dataTransfer).filter(fe).map(de);
          R(r, t);
        }
      }),
      (t[1] = i),
      (t[2] = r),
      (t[3] = l))
    : (l = t[3]);
  let u = l,
    d;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (e) => {
        if (!(e.target instanceof Node) || !e.currentTarget.contains(e.target))
          return;
        let t = c.current.filter((t) => e.currentTarget.contains(t)),
          n = t.indexOf(e.target);
        (n !== -1 && t.splice(n, 1),
          (c.current = t),
          t.length === 0 &&
            !(
              e.relatedTarget instanceof Node &&
              e.currentTarget.contains(e.relatedTarget)
            ) &&
            o(!1));
      }),
      (t[4] = d))
    : (d = t[4]);
  let f;
  t[5] !== i || t[6] !== a
    ? ((f = a && i && (0, Z.createPortal)((0, Q.jsx)(J, {}), document.body)),
      (t[5] = i),
      (t[6] = a),
      (t[7] = f))
    : (f = t[7]);
  let p;
  return (
    t[8] !== n || t[9] !== u || t[10] !== f
      ? ((p = (0, Q.jsxs)(`div`, {
          className: `relative h-full min-h-0`,
          onDragEnterCapture: u,
          onDragOverCapture: u,
          onDropCapture: u,
          onDragLeaveCapture: d,
          children: [n, f],
        })),
        (t[8] = n),
        (t[9] = u),
        (t[10] = f),
        (t[11] = p))
      : (p = t[11]),
    p
  );
}
function de(e) {
  let { file: t } = e;
  return t;
}
function fe(e) {
  let { isDirectory: t } = e;
  return !t;
}
function J() {
  let e = (0, Y.c)(3),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = (0, Q.jsx)(ne, { "aria-hidden": !0, focusable: `false` })),
      (e[0] = t))
    : (t = e[0]);
  let n;
  e[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = (0, Q.jsx)(`h3`, {
        className: `text-2xl font-semibold`,
        children: (0, Q.jsx)(o, {
          id: `libraryNext.upload.dragInstructions`,
          defaultMessage: `Add anything`,
          description: `Heading displayed while dragging files over the Library, inviting the user to upload them`,
        }),
      })),
      (e[1] = n))
    : (n = e[1]);
  let r;
  return (
    e[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, Q.jsxs)(`div`, {
          className: `pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center gap-2 bg-surface/80 text-default select-none`,
          inert: !0,
          children: [
            t,
            n,
            (0, Q.jsx)(`h4`, {
              className: `w-2/3 text-center text-base font-normal`,
              children: (0, Q.jsx)(o, {
                id: `libraryNext.upload.dropPrompt`,
                defaultMessage: `Drop any file here to add it to your library`,
                description: `Instruction under the heading in the Library file drag overlay explaining where dropped files will be saved`,
              }),
            }),
          ],
        })),
        (e[2] = r))
      : (r = e[2]),
    r
  );
}
var Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((Y = E()),
      v(),
      (X = h()),
      (Z = d()),
      c(),
      M(),
      I(),
      j(),
      B(),
      N(),
      V(),
      re(),
      q(),
      (Q = _()));
  }))();
}
export { $ as i, ue as n, le as r, J as t };
//# sourceMappingURL=library-uploads-2b53747794ef.js.map
