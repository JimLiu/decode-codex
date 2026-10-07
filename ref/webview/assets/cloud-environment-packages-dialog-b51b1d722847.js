import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Ey as n,
  Fy as r,
  GS as i,
  KS as a,
  ME as o,
  Nin as s,
  Ny as c,
  Oin as l,
  PE as u,
  Rin as d,
  Ty as f,
  US as p,
  WS as m,
  YS as h,
  ZS as g,
  cC as _,
  eC as v,
  eln as y,
  oC as b,
  pC as x,
  sfn as S,
  tC as C,
} from "./app-shared-122c56612a72.js";
import {
  GD as w,
  GNn as T,
  HD as E,
  Uln as D,
  Vln as O,
  WNn as k,
} from "./app-initial-69cd8dbddec5.js";
function A(e) {
  let n = (0, M.c)(24),
    { form: r, isPending: l, onClose: u } = e,
    h = d(),
    y;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, N.jsx)(s, {
        id: `settings.cloudEnvironments.packages.default`,
        defaultMessage: `Image default`,
        description: `Use the version of a language supplied by the Universal image without setting an override`,
      })),
      (n[0] = y))
    : (y = n[0]);
  let x = y,
    S;
  n[1] === u
    ? (S = n[2])
    : ((S = (e) => {
        e || u();
      }),
      (n[1] = u),
      (n[2] = S));
  let C;
  n[3] === u
    ? (C = n[4])
    : ((C = (e) => {
        (e.preventDefault(), e.stopPropagation(), u());
      }),
      (n[3] = u),
      (n[4] = C));
  let w;
  n[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, N.jsx)(v, {
        children: (0, N.jsx)(s, {
          id: `settings.cloudEnvironments.packages.title`,
          defaultMessage: `Preinstalled packages`,
          description: `Title of the dialog for language versions in the Universal cloud environment image`,
        }),
      })),
      (n[5] = w))
    : (w = n[5]);
  let T;
  n[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, N.jsx)(i, {
        title: w,
        subtitle: (0, N.jsx)(t, {
          className: `contents`,
          children: (0, N.jsx)(s, {
            id: `settings.cloudEnvironments.packages.description`,
            defaultMessage: `Choose language versions for the Universal image. Install additional packages in your setup script.`,
            description: `Explains the scope of the language-version controls and how to install other packages in a cloud environment`,
          }),
        }),
      })),
      (n[6] = T))
    : (T = n[6]);
  let D;
  n[7] !== r || n[8] !== h || n[9] !== l
    ? ((D = (e) =>
        k.map((t) => {
          let n = e.find((e) => {
              let { key: n } = e;
              return n.trim() === t.variable;
            })?.value,
            i = [...new Set([...(n == null ? [] : [n]), ...t.versions])],
            a = (e) => {
              let n = r.getFieldValue(`environmentVariables`).filter((e) => {
                let { key: n } = e;
                return n.trim() !== t.variable;
              });
              r.setFieldValue(
                `environmentVariables`,
                e == null ? n : [...n, { key: t.variable, value: e }],
              );
            };
          return (0, N.jsx)(
            c,
            {
              label: t.name,
              control: (0, N.jsx)(b, {
                triggerButton: (0, N.jsx)(E, {
                  disabled: l,
                  "aria-label": h.formatMessage(
                    {
                      id: `settings.cloudEnvironments.packages.version.aria`,
                      defaultMessage: `{language} version`,
                      description: `Accessible label for a cloud environment runtime version menu; language is a programming language name`,
                    },
                    { language: t.name },
                  ),
                  children: n ?? x,
                }),
                children: (0, N.jsxs)(_.RadioGroup, {
                  value: n ?? `default`,
                  children: [
                    (0, N.jsx)(_.RadioItem, {
                      value: `default`,
                      onSelect: () => a(null),
                      children: x,
                    }),
                    i.map((e) =>
                      (0, N.jsx)(
                        _.RadioItem,
                        { value: e, onSelect: () => a(e), children: e },
                        e,
                      ),
                    ),
                  ],
                }),
              }),
            },
            t.variable,
          );
        })),
      (n[7] = r),
      (n[8] = h),
      (n[9] = l),
      (n[10] = D))
    : (D = n[10]);
  let A;
  n[11] !== r.Subscribe || n[12] !== D
    ? ((A = (0, N.jsx)(f, {
        children: (0, N.jsx)(r.Subscribe, { selector: j, children: D }),
      })),
      (n[11] = r.Subscribe),
      (n[12] = D),
      (n[13] = A))
    : (A = n[13]);
  let P;
  n[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, N.jsx)(O, {
        href: `https://github.com/openai/codex-universal`,
        openTarget: `external-browser`,
        initiator: `external_link`,
        children: (0, N.jsx)(s, {
          id: `settings.cloudEnvironments.packages.details`,
          defaultMessage: `View all preinstalled packages`,
          description: `Link to the Universal image documentation containing the installed package list`,
        }),
      })),
      (n[14] = P))
    : (P = n[14]);
  let F;
  n[15] === A
    ? (F = n[16])
    : ((F = (0, N.jsxs)(a, { children: [A, P] })), (n[15] = A), (n[16] = F));
  let I;
  n[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, N.jsx)(m, {
        children: (0, N.jsx)(o, {
          color: `primary`,
          type: `submit`,
          children: (0, N.jsx)(s, {
            id: `settings.cloudEnvironments.packages.done`,
            defaultMessage: `Done`,
            description: `Close the cloud environment package-version dialog and keep changes in the environment draft`,
          }),
        }),
      })),
      (n[17] = I))
    : (I = n[17]);
  let L;
  n[18] !== C || n[19] !== F
    ? ((L = (0, N.jsxs)(p, {
        as: `form`,
        size: `viewport`,
        onSubmit: C,
        children: [T, F, I],
      })),
      (n[18] = C),
      (n[19] = F),
      (n[20] = L))
    : (L = n[20]);
  let R;
  return (
    n[21] !== L || n[22] !== S
      ? ((R = (0, N.jsx)(g, { open: !0, onOpenChange: S, children: L })),
        (n[21] = L),
        (n[22] = S),
        (n[23] = R))
      : (R = n[23]),
    R
  );
}
function j(e) {
  return e.values.environmentVariables;
}
var M, N;
function P() {
  return (P = e(() => {
    ((M = S()), l(), u(), C(), h(), x(), D(), r(), w(), n(), T(), (N = y()));
  }))();
}
P();
export { A as CloudEnvironmentPackagesDialog };
//# sourceMappingURL=cloud-environment-packages-dialog-b51b1d722847.js.map
