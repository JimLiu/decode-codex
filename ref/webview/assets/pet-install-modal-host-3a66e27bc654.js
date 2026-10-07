import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $S as n,
  FE as r,
  GJt as i,
  GS as a,
  IE as o,
  KJt as s,
  KS as c,
  ME as l,
  Nin as u,
  Oin as d,
  PE as f,
  QMt as p,
  US as m,
  WS as h,
  YS as g,
  ZS as _,
  eC as v,
  eln as y,
  f7t as b,
  jOt as x,
  kOt as S,
  m7t as C,
  sfn as w,
  tC as T,
  y7t as E,
} from "./app-shared-122c56612a72.js";
import {
  A4 as D,
  D4 as O,
  R4 as k,
  X4 as A,
  Z4 as j,
  fE as M,
  j4 as N,
  mE as P,
} from "./app-initial-69cd8dbddec5.js";
import { r as F, t as I } from "./avatar-mascot-button-ca321ff79dff.js";
import {
  i as L,
  n as R,
  r as z,
  t as B,
} from "./pet-install-state-1dca904f2e0d.js";
function V(e) {
  let t = (0, H.c)(39),
    { session: i, onClose: o, onInstall: s } = e,
    { setSelectedAvatarId: d } = P(),
    f = i.status !== `installing`,
    p = i.status === `ready` || i.status === `installError`,
    g;
  t[0] !== f || t[1] !== o
    ? ((g = (e) => {
        !e && f && o();
      }),
      (t[0] = f),
      (t[1] = o),
      (t[2] = g))
    : (g = t[2]);
  let y = !f,
    b;
  t[3] !== p || t[4] !== s
    ? ((b = (e) => {
        (e.preventDefault(), p && s());
      }),
      (t[3] = p),
      (t[4] = s),
      (t[5] = b))
    : (b = t[5]);
  let x;
  t[6] !== i.name || t[7] !== i.status
    ? ((x = (0, U.jsx)(v, {
        children:
          i.status === `installed`
            ? (0, U.jsx)(u, {
                id: `pets.install.installedTitle`,
                defaultMessage: `Installed {petName}`,
                description: `Title shown after a pet installs successfully`,
                values: { petName: i.name },
              })
            : (0, U.jsx)(u, {
                id: `pets.install.title`,
                defaultMessage: `Install {petName}?`,
                description: `Title for the pet install modal`,
                values: { petName: i.name },
              }),
      })),
      (t[6] = i.name),
      (t[7] = i.status),
      (t[8] = x))
    : (x = t[8]);
  let S;
  t[9] === i.description
    ? (S = t[10])
    : ((S = i.description
        ? (0, U.jsx)(n, { children: i.description })
        : void 0),
      (t[9] = i.description),
      (t[10] = S));
  let C;
  t[11] !== x || t[12] !== S
    ? ((C = (0, U.jsx)(c, {
        children: (0, U.jsx)(a, { title: x, subtitle: S }),
      })),
      (t[11] = x),
      (t[12] = S),
      (t[13] = C))
    : (C = t[13]);
  let w;
  t[14] !== i.name || t[15] !== i.preview || t[16] !== i.status
    ? ((w = (0, U.jsx)(c, {
        children: (0, U.jsx)(`div`, {
          className: `flex min-h-32 items-center justify-center`,
          children:
            i.status === `loading`
              ? (0, U.jsxs)(`div`, {
                  className: `flex items-center gap-2 text-sm text-secondary`,
                  children: [
                    (0, U.jsx)(r, { className: `icon-xs` }),
                    (0, U.jsx)(u, {
                      id: `pets.install.loading`,
                      defaultMessage: `Loading {petName}`,
                      description: `Loading state shown while a pet preview is prepared`,
                      values: { petName: i.name },
                    }),
                  ],
                })
              : i.status === `previewError`
                ? (0, U.jsx)(`div`, {
                    className: `px-5 text-center text-sm text-secondary`,
                    children: (0, U.jsx)(u, {
                      id: `pets.install.error`,
                      defaultMessage: `Unable to load {petName}`,
                      description: `Error state shown when a pet cannot be prepared`,
                      values: { petName: i.name },
                    }),
                  })
                : (0, U.jsx)(I, {
                    source: {
                      petId: i.name,
                      spriteRowCount: A(i.preview.spriteVersionNumber),
                      spritesheetUrl: i.preview.spritesheetDataUrl,
                    },
                  }),
        }),
      })),
      (t[14] = i.name),
      (t[15] = i.preview),
      (t[16] = i.status),
      (t[17] = w))
    : (w = t[17]);
  let T;
  t[18] !== i.name || t[19] !== i.status
    ? ((T =
        i.status === `installError`
          ? (0, U.jsx)(c, {
              children: (0, U.jsx)(`div`, {
                className: `text-sm text-secondary`,
                children: (0, U.jsx)(u, {
                  id: `pets.install.installError`,
                  defaultMessage: `Unable to install {petName}`,
                  description: `Error state shown when a pet preview is valid but installation fails`,
                  values: { petName: i.name },
                }),
              }),
            })
          : null),
      (t[18] = i.name),
      (t[19] = i.status),
      (t[20] = T))
    : (T = t[20]);
  let E;
  t[21] !== f ||
  t[22] !== p ||
  t[23] !== o ||
  t[24] !== i.installedAvatarId ||
  t[25] !== i.status ||
  t[26] !== d
    ? ((E = (0, U.jsx)(c, {
        children:
          i.status === `installed`
            ? (0, U.jsxs)(h, {
                children: [
                  (0, U.jsx)(l, {
                    color: `outline`,
                    type: `button`,
                    onClick: o,
                    children: (0, U.jsx)(u, {
                      id: `pets.install.close`,
                      defaultMessage: `Close`,
                      description: `Button label to close a completed pet install modal`,
                    }),
                  }),
                  (0, U.jsx)(l, {
                    type: `button`,
                    onClick: () => {
                      (d(i.installedAvatarId), o());
                    },
                    children: (0, U.jsx)(u, {
                      id: `pets.install.usePet`,
                      defaultMessage: `Use this pet`,
                      description: `Button label to select an installed pet`,
                    }),
                  }),
                ],
              })
            : (0, U.jsxs)(h, {
                children: [
                  (0, U.jsx)(l, {
                    color: `outline`,
                    disabled: !f,
                    type: `button`,
                    onClick: o,
                    children: (0, U.jsx)(u, {
                      id: `pets.install.cancel`,
                      defaultMessage: `Cancel`,
                      description: `Button label to cancel a pet install`,
                    }),
                  }),
                  (0, U.jsx)(l, {
                    disabled: !p,
                    loading: i.status === `installing`,
                    type: `submit`,
                    children:
                      i.status === `installError`
                        ? (0, U.jsx)(u, {
                            id: `pets.install.tryAgain`,
                            defaultMessage: `Try again`,
                            description: `Button label to retry a failed pet install`,
                          })
                        : (0, U.jsx)(u, {
                            id: `pets.install.install`,
                            defaultMessage: `Install`,
                            description: `Button label to install a pet`,
                          }),
                  }),
                ],
              }),
      })),
      (t[21] = f),
      (t[22] = p),
      (t[23] = o),
      (t[24] = i.installedAvatarId),
      (t[25] = i.status),
      (t[26] = d),
      (t[27] = E))
    : (E = t[27]);
  let D;
  t[28] !== b || t[29] !== C || t[30] !== w || t[31] !== T || t[32] !== E
    ? ((D = (0, U.jsxs)(m, {
        as: `form`,
        onSubmit: b,
        children: [C, w, T, E],
      })),
      (t[28] = b),
      (t[29] = C),
      (t[30] = w),
      (t[31] = T),
      (t[32] = E),
      (t[33] = D))
    : (D = t[33]);
  let O;
  return (
    t[34] !== f || t[35] !== g || t[36] !== D || t[37] !== y
      ? ((O = (0, U.jsx)(_, {
          open: !0,
          onOpenChange: g,
          shouldIgnoreClickOutside: y,
          showDialogClose: f,
          size: `compact`,
          children: D,
        })),
        (t[34] = f),
        (t[35] = g),
        (t[36] = D),
        (t[37] = y),
        (t[38] = O))
      : (O = t[38]),
    O
  );
}
var H, U;
function W() {
  return (W = e(() => {
    ((H = w()), d(), F(), j(), M(), f(), T(), g(), o(), (U = y()));
  }))();
}
function G(e) {
  let n = (0, K.c)(10),
    { onClose: r } = e,
    a = C(i),
    o = E(L),
    s = x();
  if (o == null) return null;
  let c;
  n[0] !== r || n[1] !== a
    ? ((c = () => {
        (B(a), r());
      }),
      (n[0] = r),
      (n[1] = a),
      (n[2] = c))
    : (c = n[2]);
  let l;
  n[3] !== s || n[4] !== a
    ? ((l = () => z(a, () => s(a.get(t, `1655510532`) ? N : O))),
      (n[3] = s),
      (n[4] = a),
      (n[5] = l))
    : (l = n[5]);
  let u;
  return (
    n[6] !== o || n[7] !== c || n[8] !== l
      ? ((u = (0, q.jsx)(V, { session: o, onClose: c, onInstall: l })),
        (n[6] = o),
        (n[7] = c),
        (n[8] = l),
        (n[9] = u))
      : (u = n[9]),
    u
  );
}
var K, q;
function J() {
  return (J = e(() => {
    ((K = w()), b(), k(), D(), S(), s(), p(), W(), R(), (q = y()));
  }))();
}
J();
export { G as PetInstallModalHost };
//# sourceMappingURL=pet-install-modal-host-3a66e27bc654.js.map
