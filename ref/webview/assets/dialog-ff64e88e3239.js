import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Bg as n,
  GJt as r,
  KJt as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  Rin as ee,
  UPt as l,
  US as u,
  W$t as te,
  WS as ne,
  Y5t as d,
  YPt as f,
  YS as p,
  ZS as re,
  _7t as ie,
  cfn as m,
  eC as ae,
  eln as h,
  f7t as g,
  i7t as oe,
  m7t as se,
  sfn as _,
  tC as v,
  zg as y,
} from "./app-shared-122c56612a72.js";
import {
  Arn as ce,
  Gbn as le,
  Ubn as b,
  jrn as x,
} from "./app-initial-69cd8dbddec5.js";
import { i as ue, n as de, r as S } from "./target-ee6188f9174f.js";
import { n as C, r as fe } from "./start-36f2edf134ba.js";
import { n as w, t as pe } from "./plugin-install-logo-row-b8d3ccf2912e.js";
function T(e) {
  let t = (0, D.c)(6),
    { onboarding: n, onClose: r } = e,
    i;
  t[0] === n.target
    ? (i = t[1])
    : ((i = JSON.stringify(n.target)), (t[0] = n.target), (t[1] = i));
  let a = `${i}:${n.plugin.plugin.id}`,
    o;
  return (
    t[2] !== r || t[3] !== n || t[4] !== a
      ? ((o = (0, k.jsx)(E, { onboarding: n, onClose: r }, a)),
        (t[2] = r),
        (t[3] = n),
        (t[4] = a),
        (t[5] = o))
      : (o = t[5]),
    o
  );
}
function E(e) {
  let i = (0, D.c)(71),
    { onboarding: s, onClose: c } = e,
    l = se(r),
    d = n(),
    p = ee(),
    m = oe(),
    [h, g] = (0, O.useState)(!1),
    [_, v] = (0, O.useState)(null),
    y = _?.status === `outcome-unknown`,
    b;
  i[0] === s.plugin
    ? (b = i[1])
    : ((b = ce(s.plugin)), (i[0] = s.plugin), (i[1] = b));
  let x = b,
    { target: S } = s,
    C = S.conversationId,
    w = ie(ue, S),
    T;
  i[2] !== h || i[3] !== c
    ? ((T = function () {
        h || c();
      }),
      (i[2] = h),
      (i[3] = c),
      (i[4] = T))
    : (T = i[4]);
  let E = T,
    A;
  i[5] !== m || i[6] !== c || i[7] !== l
    ? ((A = async function (e) {
        try {
          (c(), await m(e));
        } catch (e) {
          let t = e;
          l.get(f).danger(te(t), {
            errorAnalytics: { toastId: `plugins.onboarding.navigationFailed` },
          });
        }
      }),
      (i[5] = m),
      (i[6] = c),
      (i[7] = l),
      (i[8] = A))
    : (A = i[8]);
  let j = A,
    M;
  i[9] !== E ||
  i[10] !== j ||
  i[11] !== C ||
  i[12] !== h ||
  i[13] !== l ||
  i[14] !== S
    ? ((M = async function () {
        if (!(h || C == null)) {
          if (S.type === `chatgpt` && le(l, C)) {
            E();
            return;
          }
          await j(de(S, C));
        }
      }),
      (i[9] = E),
      (i[10] = j),
      (i[11] = C),
      (i[12] = h),
      (i[13] = l),
      (i[14] = S),
      (i[15] = M))
    : (M = i[15]);
  let N = M,
    P;
  i[16] !== j ||
  i[17] !== p ||
  i[18] !== d ||
  i[19] !== w ||
  i[20] !== y ||
  i[21] !== h ||
  i[22] !== s ||
  i[23] !== l
    ? ((P = function () {
        if (h || y || !w) return;
        (g(!0), v(null));
        let e = async (e) => {
          if (d()) {
            if (e.status === `started`) {
              (await j(e.route),
                e.message != null &&
                  l.get(f).danger(e.message, {
                    errorAnalytics: {
                      toastId: `plugins.onboarding.startFailed`,
                    },
                  }));
              return;
            }
            v(e);
          }
        };
        fe(l, s, e)
          .then(e, (e) => {
            if (!d()) return;
            let t =
              e instanceof Error
                ? e.message
                : p.formatMessage({
                    id: `plugins.onboarding.startFailed`,
                    defaultMessage: `Couldn’t start setup. Please try again`,
                    description: `Error when starting a plugin setup conversation fails`,
                  });
            v({ status: `failed`, message: t });
          })
          .finally(() => g(!1));
      }),
      (i[16] = j),
      (i[17] = p),
      (i[18] = d),
      (i[19] = w),
      (i[20] = y),
      (i[21] = h),
      (i[22] = s),
      (i[23] = l),
      (i[24] = P))
    : (P = i[24]);
  let F = P,
    I;
  i[25] === E
    ? (I = i[26])
    : ((I = (e) => {
        e || E();
      }),
      (i[25] = E),
      (i[26] = I));
  let L = !h,
    R;
  i[27] === F
    ? (R = i[28])
    : ((R = (e) => {
        (e.preventDefault(), F());
      }),
      (i[27] = F),
      (i[28] = R));
  let z;
  i[29] === s.plugin
    ? (z = i[30])
    : ((z = (0, k.jsx)(pe, { plugin: s.plugin })),
      (i[29] = s.plugin),
      (i[30] = z));
  let B;
  i[31] === x
    ? (B = i[32])
    : ((B = (0, k.jsx)(ae, {
        className: `heading-dialog font-semibold text-pretty`,
        children: (0, k.jsx)(o, {
          id: `plugins.onboarding.title`,
          defaultMessage: `{pluginName} is ready for use`,
          description: `Title after installing a plugin that offers a setup conversation`,
          values: { pluginName: x },
        }),
      })),
      (i[31] = x),
      (i[32] = B));
  let V;
  i[33] === x
    ? (V = i[34])
    : ((V = (0, k.jsx)(t, {
        className: `text-base text-pretty text-secondary`,
        children: (0, k.jsx)(o, {
          id: `plugins.onboarding.description`,
          defaultMessage: `Set up {pluginName} to start using it in ChatGPT`,
          description: `Invites the user to set up their newly installed plugin in a conversation`,
          values: { pluginName: x },
        }),
      })),
      (i[33] = x),
      (i[34] = V));
  let H;
  i[35] !== B || i[36] !== V || i[37] !== z
    ? ((H = (0, k.jsxs)(`div`, {
        className: `flex flex-col items-center gap-2 text-center`,
        children: [z, B, V],
      })),
      (i[35] = B),
      (i[36] = V),
      (i[37] = z),
      (i[38] = H))
    : (H = i[38]);
  let U;
  i[39] === _
    ? (U = i[40])
    : ((U =
        _ == null
          ? null
          : (0, k.jsx)(`p`, {
              role: `alert`,
              className: `text-sm text-secondary`,
              children: _.message,
            })),
      (i[39] = _),
      (i[40] = U));
  let W;
  i[41] !== E || i[42] !== N || i[43] !== C
    ? ((W = C == null ? E : () => void N()),
      (i[41] = E),
      (i[42] = N),
      (i[43] = C),
      (i[44] = W))
    : (W = i[44]);
  let G;
  i[45] === C
    ? (G = i[46])
    : ((G =
        C == null
          ? (0, k.jsx)(o, {
              id: `plugins.onboarding.later`,
              defaultMessage: `Maybe later`,
              description: `Dismiss plugin setup without starting a conversation`,
            })
          : (0, k.jsx)(o, {
              id: `plugins.onboarding.continue`,
              defaultMessage: `Continue`,
              description: `Return to the conversation after plugin installation without starting optional setup`,
            })),
      (i[45] = C),
      (i[46] = G));
  let K;
  i[47] !== h || i[48] !== W || i[49] !== G
    ? ((K = (0, k.jsx)(a, {
        className: `w-full justify-center`,
        color: `outlineGhost`,
        radius: `full`,
        size: `auth`,
        type: `button`,
        disabled: h,
        onClick: W,
        children: G,
      })),
      (i[47] = h),
      (i[48] = W),
      (i[49] = G),
      (i[50] = K))
    : (K = i[50]);
  let q = y || h || !w,
    J;
  i[51] === x
    ? (J = i[52])
    : ((J = (0, k.jsx)(o, {
        id: `plugins.onboarding.setup`,
        defaultMessage: `Set up {pluginName}`,
        description: `Start a conversation with the plugin’s onboarding skill`,
        values: { pluginName: x },
      })),
      (i[51] = x),
      (i[52] = J));
  let Y;
  i[53] !== h || i[54] !== q || i[55] !== J
    ? ((Y = (0, k.jsx)(a, {
        className: `w-full justify-center`,
        color: `primary`,
        radius: `full`,
        size: `auth`,
        type: `submit`,
        disabled: q,
        loading: h,
        children: J,
      })),
      (i[53] = h),
      (i[54] = q),
      (i[55] = J),
      (i[56] = Y))
    : (Y = i[56]);
  let X;
  i[57] !== K || i[58] !== Y
    ? ((X = (0, k.jsxs)(ne, { className: `flex-col`, children: [K, Y] })),
      (i[57] = K),
      (i[58] = Y),
      (i[59] = X))
    : (X = i[59]);
  let Z;
  i[60] !== H || i[61] !== U || i[62] !== X
    ? ((Z = (0, k.jsxs)(`div`, {
        className: `flex flex-col gap-6 px-8 pt-6 pb-8 select-none`,
        children: [H, U, X],
      })),
      (i[60] = H),
      (i[61] = U),
      (i[62] = X),
      (i[63] = Z))
    : (Z = i[63]);
  let Q;
  i[64] !== Z || i[65] !== R
    ? ((Q = (0, k.jsx)(u, {
        as: `form`,
        variant: `chatgpt`,
        onSubmit: R,
        children: Z,
      })),
      (i[64] = Z),
      (i[65] = R),
      (i[66] = Q))
    : (Q = i[66]);
  let $;
  return (
    i[67] !== Q || i[68] !== I || i[69] !== L
      ? (($ = (0, k.jsx)(re, {
          open: !0,
          onOpenChange: I,
          size: `feature`,
          variant: `beacon`,
          showDialogClose: L,
          children: Q,
        })),
        (i[67] = Q),
        (i[68] = I),
        (i[69] = L),
        (i[70] = $))
      : ($ = i[70]),
    $
  );
}
var D, O, k;
function A() {
  return (A = e(() => {
    ((D = _()),
      g(),
      x(),
      (O = m()),
      s(),
      d(),
      b(),
      c(),
      v(),
      p(),
      l(),
      i(),
      y(),
      w(),
      C(),
      S(),
      (k = h()));
  }))();
}
A();
export { T as PluginOnboardingDialog };
//# sourceMappingURL=dialog-ff64e88e3239.js.map
