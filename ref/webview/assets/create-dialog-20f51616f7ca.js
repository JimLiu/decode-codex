import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  GJt as ee,
  GS as te,
  KJt as r,
  KS as ne,
  LE as re,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  RE as c,
  Rin as ie,
  UPt as l,
  US as ae,
  WS as oe,
  YPt as se,
  YS as ce,
  ZRt as le,
  ZS as ue,
  cfn as u,
  eC as de,
  eln as d,
  f7t as f,
  k7 as fe,
  m7t as pe,
  ns as me,
  sfn as he,
  tC as p,
  ts as ge,
  vtt as m,
  y7t as _e,
} from "./app-shared-122c56612a72.js";
import {
  a as ve,
  n as ye,
  t as be,
} from "./chatgpt_reference_images-1ef80e77bfff.js";
import {
  c as h,
  i as xe,
  l as g,
  r as _,
  s as v,
  t as y,
  u as Se,
} from "./query-5a12c60d5267.js";
import { n as b, t as Ce } from "./identity-form-df547cb963e2.js";
import { n as we, t as x } from "./save-manual-reference-77986b5550ef.js";
function S(e) {
  let r = (0, Te.c)(71),
    { onClose: o, referenceImagesAccountId: s } = e,
    c = pe(ee),
    l = ie(),
    ce = _e(y),
    le = _e(Se),
    u = (0, C.useRef)(null),
    d = (0, C.useRef)(null),
    [f, he] = (0, C.useState)(null),
    [p, ge] = (0, C.useState)(``),
    [m, ve] = (0, C.useState)(null),
    [g, _] = (0, C.useState)(`idle`),
    v = g === `saving`,
    b = m?.previewUrl,
    x;
  r[0] !== p || r[1] !== f || r[2] !== l
    ? ((x = f === `self` ? l.formatMessage(h.selfEntityName) : p.trim()),
      (r[0] = p),
      (r[1] = f),
      (r[2] = l),
      (r[3] = x))
    : (x = r[3]);
  let S = x,
    T = le && ce === s,
    E = !v && T && m != null && f != null && S.length > 0,
    D,
    O;
  (r[4] !== T || r[5] !== o
    ? ((D = () => {
        T || (d.current?.abort(), o());
      }),
      (O = [T, o]),
      (r[4] = T),
      (r[5] = o),
      (r[6] = D),
      (r[7] = O))
    : ((D = r[6]), (O = r[7])),
    (0, C.useEffect)(D, O));
  let k, A;
  (r[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = () => () => d.current?.abort()), (A = []), (r[8] = k), (r[9] = A))
    : ((k = r[8]), (A = r[9])),
    (0, C.useEffect)(k, A));
  let j, M;
  (r[10] === b
    ? ((j = r[11]), (M = r[12]))
    : ((j = () => () => {
        b != null && URL.revokeObjectURL(b);
      }),
      (M = [b]),
      (r[10] = b),
      (r[11] = j),
      (r[12] = M)),
    (0, C.useEffect)(j, M));
  let N;
  r[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = () => {
        u.current != null && ((u.current.value = ``), u.current.click());
      }),
      (r[13] = N))
    : (N = r[13]);
  let Ee = N,
    P;
  r[14] !== E ||
  r[15] !== f ||
  r[16] !== l ||
  r[17] !== S ||
  r[18] !== o ||
  r[19] !== m ||
  r[20] !== s ||
  r[21] !== c
    ? ((P = async () => {
        if (d.current != null || !E || m == null || f == null) return;
        let e = new AbortController();
        ((d.current = e), _(`saving`));
        let n = () => {
          if ((e.signal.throwIfAborted(), !c.get(Se) || c.get(y) !== s))
            throw Error(`Reference image access changed`);
        };
        try {
          (await we(c, m, {
            accountId: s,
            entityName: S,
            entityType: f,
            onUploaded: ve,
            signal: e.signal,
            assertActive: n,
          }),
            n(),
            t(c, be, {
              interactionType:
                ye.CHATGPT_REFERENCE_IMAGES_LIBRARY_INTERACTION_TYPE_CREATED_FROM_UPLOAD,
            }),
            await xe(c),
            n(),
            c.get(se).success(l.formatMessage(h.saveSuccess, { name: S })),
            o());
        } catch {
          e.signal.aborted ||
            (!c.get(Se) || c.get(y) !== s ? o() : _(`failed`));
        }
        d.current = null;
      }),
      (r[14] = E),
      (r[15] = f),
      (r[16] = l),
      (r[17] = S),
      (r[18] = o),
      (r[19] = m),
      (r[20] = s),
      (r[21] = c),
      (r[22] = P))
    : (P = r[22]);
  let De = P,
    F;
  r[23] !== v || r[24] !== o
    ? ((F = (e) => !e && !v && o()), (r[23] = v), (r[24] = o), (r[25] = F))
    : (F = r[25]);
  let I;
  r[26] === De
    ? (I = r[27])
    : ((I = (e) => {
        (e.preventDefault(), De());
      }),
      (r[26] = De),
      (r[27] = I));
  let L;
  r[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, w.jsx)(n, {
        children: (0, w.jsx)(a, { ...h.confirmDescription }),
      })),
      (r[28] = L))
    : (L = r[28]);
  let R;
  r[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, w.jsx)(ne, {
        children: (0, w.jsx)(te, {
          subtitle: L,
          title: (0, w.jsx)(de, {
            children: (0, w.jsx)(a, { ...h.addReference }),
          }),
        }),
      })),
      (r[29] = R))
    : (R = r[29]);
  let z;
  r[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, w.jsx)(`input`, {
        ref: u,
        accept: `image/jpeg,image/png,image/webp`,
        hidden: !0,
        tabIndex: -1,
        type: `file`,
        onChange: (e) => {
          let t = e.currentTarget.files?.[0];
          t != null &&
            (ve({
              file: t,
              previewUrl: URL.createObjectURL(t),
              idempotencyKey: crypto.randomUUID(),
            }),
            _(`idle`));
        },
      })),
      (r[30] = z))
    : (z = r[30]);
  let B, V;
  r[31] !== l || r[32] !== T || r[33] !== v || r[34] !== b
    ? ((B =
        b == null
          ? (0, w.jsx)(i, {
              "aria-label": l.formatMessage(h.chooseImage),
              color: `secondary`,
              disabled: v || !T,
              radius: `full`,
              size: `inline`,
              type: `button`,
              onClick: Ee,
              children: (0, w.jsxs)(`span`, {
                className: `flex size-32 flex-col items-center justify-center gap-2 text-secondary`,
                children: [
                  (0, w.jsx)(fe, {}),
                  (0, w.jsx)(`span`, {
                    className: `text-xs font-medium`,
                    children: (0, w.jsx)(a, { ...h.chooseImage }),
                  }),
                ],
              }),
            })
          : (0, w.jsx)(`img`, {
              alt: ``,
              className: `size-32 rounded-full object-cover`,
              src: b,
            })),
      (V =
        b == null
          ? null
          : (0, w.jsx)(`div`, {
              className: `absolute end-1 bottom-1 rounded-full bg-surface`,
              children: (0, w.jsx)(i, {
                uniform: !0,
                "aria-label": l.formatMessage(h.replacePhoto),
                color: `outlineSurface`,
                disabled: v || !T,
                size: `dialog`,
                type: `button`,
                onClick: Ee,
                children: (0, w.jsx)(re, { asset: me }),
              }),
            })),
      (r[31] = l),
      (r[32] = T),
      (r[33] = v),
      (r[34] = b),
      (r[35] = B),
      (r[36] = V))
    : ((B = r[35]), (V = r[36]));
  let H;
  r[37] !== B || r[38] !== V
    ? ((H = (0, w.jsxs)(`div`, { className: `relative`, children: [B, V] })),
      (r[37] = B),
      (r[38] = V),
      (r[39] = H))
    : (H = r[39]);
  let Oe = v || !T,
    ke = g === `failed`,
    U;
  r[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (e) => {
        (he(e), _(`idle`));
      }),
      (r[40] = U))
    : (U = r[40]);
  let W;
  r[41] !== p || r[42] !== f || r[43] !== Oe || r[44] !== ke
    ? ((W = (0, w.jsx)(Ce, {
        disabled: Oe,
        entityName: p,
        entityType: f,
        saveFailed: ke,
        onEntityNameChange: ge,
        onEntityTypeChange: U,
      })),
      (r[41] = p),
      (r[42] = f),
      (r[43] = Oe),
      (r[44] = ke),
      (r[45] = W))
    : (W = r[45]);
  let G;
  r[46] === g
    ? (G = r[47])
    : ((G =
        g === `failed`
          ? (0, w.jsx)(`p`, {
              className: `text-sm text-danger`,
              role: `alert`,
              children: (0, w.jsx)(a, { ...h.createError }),
            })
          : null),
      (r[46] = g),
      (r[47] = G));
  let K;
  r[48] !== H || r[49] !== W || r[50] !== G
    ? ((K = (0, w.jsxs)(ne, {
        className: `items-center gap-4`,
        children: [z, H, W, G],
      })),
      (r[48] = H),
      (r[49] = W),
      (r[50] = G),
      (r[51] = K))
    : (K = r[51]);
  let q;
  r[52] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, w.jsx)(a, { ...h.cancel })), (r[52] = q))
    : (q = r[52]);
  let J;
  r[53] !== v || r[54] !== o
    ? ((J = (0, w.jsx)(i, {
        className: `flex-1`,
        color: `outlineSurface`,
        disabled: v,
        size: `beaconAction`,
        type: `button`,
        onClick: o,
        children: q,
      })),
      (r[53] = v),
      (r[54] = o),
      (r[55] = J))
    : (J = r[55]);
  let Ae = !E,
    Y;
  r[56] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Y = (0, w.jsx)(a, { ...h.save })), (r[56] = Y))
    : (Y = r[56]);
  let X;
  r[57] !== v || r[58] !== Ae
    ? ((X = (0, w.jsx)(i, {
        className: `flex-1`,
        disabled: Ae,
        loading: v,
        size: `beaconAction`,
        type: `submit`,
        children: Y,
      })),
      (r[57] = v),
      (r[58] = Ae),
      (r[59] = X))
    : (X = r[59]);
  let Z;
  r[60] !== J || r[61] !== X
    ? ((Z = (0, w.jsx)(ne, {
        children: (0, w.jsxs)(oe, { expandSingleButton: !1, children: [J, X] }),
      })),
      (r[60] = J),
      (r[61] = X),
      (r[62] = Z))
    : (Z = r[62]);
  let Q;
  r[63] !== I || r[64] !== K || r[65] !== Z
    ? ((Q = (0, w.jsxs)(ae, { as: `form`, onSubmit: I, children: [R, K, Z] })),
      (r[63] = I),
      (r[64] = K),
      (r[65] = Z),
      (r[66] = Q))
    : (Q = r[66]);
  let $;
  return (
    r[67] !== v || r[68] !== F || r[69] !== Q
      ? (($ = (0, w.jsx)(ue, {
          open: !0,
          shouldIgnoreClickOutside: v,
          size: `compact`,
          onOpenChange: F,
          children: Q,
        })),
        (r[67] = v),
        (r[68] = F),
        (r[69] = Q),
        (r[70] = $))
      : ($ = r[70]),
    $
  );
}
var Te, C, w;
function T() {
  return (T = e(() => {
    ((Te = he()),
      ve(),
      ge(),
      f(),
      (C = u()),
      o(),
      s(),
      p(),
      ce(),
      c(),
      m(),
      l(),
      le(),
      g(),
      b(),
      v(),
      r(),
      _(),
      x(),
      (w = d()));
  }))();
}
T();
export { S as ReferenceImageCreateDialog };
//# sourceMappingURL=create-dialog-20f51616f7ca.js.map
