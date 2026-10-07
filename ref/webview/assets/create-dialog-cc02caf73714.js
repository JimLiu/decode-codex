import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  E_t as n,
  GJt as r,
  KJt as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  Qcn as l,
  Rin as u,
  T_t as d,
  US as f,
  WS as p,
  Y5t as m,
  YS as h,
  ZS as g,
  cfn as _,
  eC as v,
  eln as y,
  f7t as b,
  i7t as x,
  m7t as S,
  n7t as C,
  sfn as w,
  tC as T,
} from "./app-shared-122c56612a72.js";
import {
  Hpt as E,
  Szt as D,
  Vpt as O,
  bzt as k,
} from "./app-initial-69cd8dbddec5.js";
import { n as ee, t as A } from "./setup-artwork-79981dcd1620.js";
import {
  n as j,
  r as M,
  t as N,
} from "./pending-onboarding-actions-ed80884d5a95.js";
import { n as P, t as F } from "./repository-picker-47b96b9a556b.js";
function I(e) {
  let n = (0, L.c)(45),
    { onClose: i, onStartSetup: s } = e,
    c = S(r),
    { modelSettings: l } = D(),
    m = u(),
    h = x(),
    _ = C(),
    y = E(),
    b;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = []), (n[0] = b))
    : (b = n[0]);
  let [w, T] = (0, R.useState)(b),
    [O, k] = (0, R.useState)(!1),
    A = _.pathname !== `/connector/oauth_callback`,
    N;
  n[1] !== i || n[2] !== O
    ? ((N = (e) => {
        !e && !O && i();
      }),
      (n[1] = i),
      (n[2] = O),
      (n[3] = N))
    : (N = n[3]);
  let P;
  n[4] !== m ||
  n[5] !== l ||
  n[6] !== h ||
  n[7] !== y ||
  n[8] !== i ||
  n[9] !== s ||
  n[10] !== w ||
  n[11] !== c ||
  n[12] !== O
    ? ((P = (e) => {
        e.preventDefault();
        let t = w[0];
        if (t == null || O || l.isLoading) return;
        k(!0);
        let n = j(c, m, {
          name: t.repository.name,
          githubRepositories: w,
          modelSettings: l,
          networkPolicy: {
            type: `restricted`,
            presets: [`package_managers`],
            egress_rules: [],
          },
        });
        ((0, z.flushSync)(() => {
          (s?.(), i(), y(n, d()));
        }),
          M(c, m, h, n));
      }),
      (n[4] = m),
      (n[5] = l),
      (n[6] = h),
      (n[7] = y),
      (n[8] = i),
      (n[9] = s),
      (n[10] = w),
      (n[11] = c),
      (n[12] = O),
      (n[13] = P))
    : (P = n[13]);
  let I;
  n[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, B.jsx)(`img`, {
        className: `h-24 w-36 shrink-0 self-center object-contain`,
        alt: ``,
        draggable: !1,
        src: ee,
      })),
      (n[14] = I))
    : (I = n[14]);
  let V;
  n[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, B.jsx)(v, {
        className: `heading-lg font-semibold`,
        children: (0, B.jsx)(o, {
          id: `restricted.environmentSetup.create.title`,
          defaultMessage: `Create a cloud environment`,
          description: `Title of the dialog for choosing repositories before cloud environment setup`,
        }),
      })),
      (n[15] = V))
    : (V = n[15]);
  let H;
  n[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, B.jsxs)(B.Fragment, {
        children: [
          V,
          (0, B.jsx)(t, {
            className: `text-base text-secondary`,
            children: (0, B.jsx)(o, {
              id: `restricted.environmentSetup.create.description`,
              defaultMessage: `Select repositories so Codex can work out what to install and how to configure your environment`,
              description: `Explains what Codex does after the user starts cloud environment setup`,
            }),
          }),
        ],
      })),
      (n[16] = H))
    : (H = n[16]);
  let U;
  n[17] !== w || n[18] !== O
    ? ((U = (0, B.jsx)(F, {
        disabled: O,
        selectedRepositories: w,
        header: H,
        onChange: T,
      })),
      (n[17] = w),
      (n[18] = O),
      (n[19] = U))
    : (U = n[19]);
  let W;
  n[20] === w.length
    ? (W = n[21])
    : ((W = (0, B.jsx)(`span`, {
        className: `me-auto text-sm text-secondary select-none`,
        "aria-live": `polite`,
        children: (0, B.jsx)(o, {
          id: `environmentSetup.create.repositorySelectionCount`,
          defaultMessage: `{count, plural, =0 {None selected} one {# selected} other {# selected}}`,
          description: `Number of selected repositories in the cloud environment creation dialog`,
          values: { count: w.length },
        }),
      })),
      (n[20] = w.length),
      (n[21] = W));
  let G;
  n[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, B.jsx)(o, {
        id: `restricted.environmentSetup.create.cancel`,
        defaultMessage: `Cancel`,
        description: `Closes cloud environment creation without starting setup`,
      })),
      (n[22] = G))
    : (G = n[22]);
  let K;
  n[23] !== i || n[24] !== O
    ? ((K = (0, B.jsx)(a, {
        color: `secondary`,
        disabled: O,
        onClick: i,
        size: `dialog`,
        type: `button`,
        children: G,
      })),
      (n[23] = i),
      (n[24] = O),
      (n[25] = K))
    : (K = n[25]);
  let q = O || w.length === 0 || l.isLoading,
    J;
  n[26] === O
    ? (J = n[27])
    : ((J = O
        ? (0, B.jsx)(o, {
            id: `restricted.environmentSetup.create.starting`,
            defaultMessage: `Starting setup…`,
            description: `Button label while the cloud environment setup conversation is being created`,
          })
        : (0, B.jsx)(o, {
            id: `restricted.environmentSetup.create.startSetup`,
            defaultMessage: `Get started`,
            description: `Starts Cloud v2 setup with the selected GitHub repositories`,
          })),
      (n[26] = O),
      (n[27] = J));
  let Y;
  n[28] !== q || n[29] !== J
    ? ((Y = (0, B.jsx)(a, {
        color: `primary`,
        disabled: q,
        size: `dialog`,
        type: `submit`,
        children: J,
      })),
      (n[28] = q),
      (n[29] = J),
      (n[30] = Y))
    : (Y = n[30]);
  let X;
  n[31] !== K || n[32] !== Y || n[33] !== W
    ? ((X = (0, B.jsxs)(p, {
        className: `flex-wrap`,
        expandSingleButton: !1,
        children: [W, K, Y],
      })),
      (n[31] = K),
      (n[32] = Y),
      (n[33] = W),
      (n[34] = X))
    : (X = n[34]);
  let Z;
  n[35] !== X || n[36] !== U
    ? ((Z = (0, B.jsxs)(`div`, {
        className: `flex min-h-0 flex-col gap-5 pt-6`,
        children: [U, X],
      })),
      (n[35] = X),
      (n[36] = U),
      (n[37] = Z))
    : (Z = n[37]);
  let Q;
  n[38] !== Z || n[39] !== P
    ? ((Q = (0, B.jsxs)(f, {
        as: `form`,
        size: `viewport`,
        onSubmit: P,
        children: [I, Z],
      })),
      (n[38] = Z),
      (n[39] = P),
      (n[40] = Q))
    : (Q = n[40]);
  let $;
  return (
    n[41] !== Q || n[42] !== A || n[43] !== N
      ? (($ = (0, B.jsx)(g, {
          open: A,
          size: `beacon`,
          onOpenChange: N,
          children: Q,
        })),
        (n[41] = Q),
        (n[42] = A),
        (n[43] = N),
        (n[44] = $))
      : ($ = n[44]),
    $
  );
}
var L, R, z, B;
function V() {
  return (V = e(() => {
    ((L = w()),
      b(),
      (R = _()),
      (z = l()),
      s(),
      m(),
      c(),
      T(),
      h(),
      n(),
      k(),
      i(),
      O(),
      N(),
      P(),
      A(),
      (B = y()));
  }))();
}
export { V as n, I as t };
//# sourceMappingURL=create-dialog-cc02caf73714.js.map
