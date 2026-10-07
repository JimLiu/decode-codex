import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  KNt as t,
  UU as n,
  VU as r,
  XA as i,
  ZA as a,
  _7t as o,
  _W as s,
  _Yt as c,
  cfn as l,
  f7t as u,
  gYt as d,
  hW as f,
  pW as p,
  qNt as m,
  sfn as h,
} from "./app-shared-122c56612a72.js";
import {
  Cbn as g,
  Sbn as _,
  aTn as v,
  nTn as y,
  rTn as b,
} from "./app-initial-69cd8dbddec5.js";
function x(e) {
  let t = (0, S.c)(32),
    {
      src: n,
      conversationId: a,
      hostId: l,
      imageAssetResolver: u,
      shouldLoadFileDataUrl: d,
    } = e,
    f = c(),
    h = o(i, a),
    _ = l ?? h ?? `local`,
    y = m(_),
    x;
  t[0] === a
    ? (x = t[1])
    : ((x = a == null ? null : { kind: `app-server`, conversationId: a }),
      (t[0] = a),
      (t[1] = x));
  let w = o(g, x),
    T = w?.hostId === _ ? w.environmentId : void 0,
    [E, D] = (0, C.useState)(null),
    O;
  t[2] === n ? (O = t[3]) : ((O = n.trim()), (t[2] = n), (t[3] = O));
  let k = O.length > 0,
    A = k && b(n) ? n : ``,
    { dataUrl: j, src: M, isError: N, refetch: P, deleted: F } = v(A, u),
    I,
    L;
  t[4] !== k || t[5] !== y.id || t[6] !== y.kind || t[7] !== _ || t[8] !== n
    ? ((I = k ? p(n) : null),
      (L = y.kind === `local` && y.id === _ && I != null ? r(I) : null),
      (t[4] = k),
      (t[5] = y.id),
      (t[6] = y.kind),
      (t[7] = _),
      (t[8] = n),
      (t[9] = I),
      (t[10] = L))
    : ((I = t[9]), (L = t[10]));
  let R = L,
    z = E?.src === n && E.environmentId === T ? E.dataUrl : null,
    B = k ? (M ?? R ?? (I == null && !A ? n : z)) : null,
    V,
    H;
  (t[11] !== I ||
  t[12] !== a ||
  t[13] !== R ||
  t[14] !== T ||
  t[15] !== _ ||
  t[16] !== f ||
  t[17] !== d ||
  t[18] !== n
    ? ((V = () => {
        if (I == null || (R != null && !d)) return;
        let e = !1;
        return (
          D({ src: n, dataUrl: null, environmentId: T }),
          s(I, _, f, void 0, a, T).then((t) => {
            e || D({ src: n, dataUrl: t, environmentId: T });
          }),
          () => {
            e = !0;
          }
        );
      }),
      (H = [I, a, R, T, _, f, d, n]),
      (t[11] = I),
      (t[12] = a),
      (t[13] = R),
      (t[14] = T),
      (t[15] = _),
      (t[16] = f),
      (t[17] = d),
      (t[18] = n),
      (t[19] = V),
      (t[20] = H))
    : ((V = t[19]), (H = t[20])),
    (0, C.useEffect)(V, H));
  let U;
  t[21] !== j || t[22] !== z || t[23] !== n
    ? ((U = j ?? z ?? (n.startsWith(`data:image/`) ? n : null)),
      (t[21] = j),
      (t[22] = z),
      (t[23] = n),
      (t[24] = U))
    : (U = t[24]);
  let W = j ?? z ?? B,
    G = !!A && N,
    K;
  return (
    t[25] !== F ||
    t[26] !== B ||
    t[27] !== P ||
    t[28] !== U ||
    t[29] !== W ||
    t[30] !== G
      ? ((K = {
          dataUrl: U,
          previewSrc: B,
          downloadSrc: W,
          isError: G,
          refetch: P,
          deleted: F,
        }),
        (t[25] = F),
        (t[26] = B),
        (t[27] = P),
        (t[28] = U),
        (t[29] = W),
        (t[30] = G),
        (t[31] = K))
      : (K = t[31]),
    K
  );
}
var S, C;
function w() {
  return (w = e(() => {
    ((S = h()), d(), u(), (C = l()), a(), f(), t(), _(), y(), n());
  }))();
}
export { x as n, w as t };
//# sourceMappingURL=generated-image-source-3981c1fd9c6a.js.map
