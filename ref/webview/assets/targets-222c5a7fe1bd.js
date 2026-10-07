import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ey as t,
  Fy as n,
  GJt as r,
  JS as i,
  KJt as a,
  ME as o,
  Nin as s,
  Ny as c,
  Oin as l,
  PE as u,
  Rin as d,
  Ry as f,
  Ty as p,
  YS as m,
  cC as h,
  cfn as g,
  eln as _,
  f7t as v,
  i6 as y,
  m7t as b,
  oC as x,
  pC as S,
  sfn as C,
  vtt as w,
  y7t as T,
  zy as E,
} from "./app-shared-122c56612a72.js";
import { $d as D, ef as O } from "./app-initial-69cd8dbddec5.js";
import { n as k, t as A } from "./entry-type-c1423ee879ed.js";
import { n as j, t as M } from "./settings-configs-de5c2f55e472.js";
function N(e) {
  let t = (0, P.c)(25),
    { namespace: n, disabled: r, onChange: a } = e,
    c = (0, F.useId)(),
    l = `${c}-label`,
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, I.jsx)(s, {
        id: `personalVault.entryType`,
        defaultMessage: `Type`,
        description: `Label for choosing whether a personal vault entry is an environment variable or a network secret`,
      })),
      (t[0] = u))
    : (u = t[0]);
  let d;
  t[1] === l
    ? (d = t[2])
    : ((d = (0, I.jsx)(`span`, {
        id: l,
        className: `text-sm select-none`,
        children: u,
      })),
      (t[1] = l),
      (t[2] = d));
  let f = `${c}-label ${c}-value`,
    p = `${c}-value`,
    m;
  t[3] === n
    ? (m = t[4])
    : ((m = (0, I.jsx)(A, { namespace: n })), (t[3] = n), (t[4] = m));
  let g;
  t[5] !== p || t[6] !== m
    ? ((g = (0, I.jsx)(`span`, { id: p, children: m })),
      (t[5] = p),
      (t[6] = m),
      (t[7] = g))
    : (g = t[7]);
  let _;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, I.jsx)(y, {})), (t[8] = _))
    : (_ = t[8]);
  let v;
  t[9] !== r || t[10] !== f || t[11] !== g
    ? ((v = (0, I.jsxs)(o, {
        "aria-labelledby": f,
        color: `outline`,
        size: `compact`,
        type: `button`,
        disabled: r,
        children: [g, _],
      })),
      (t[9] = r),
      (t[10] = f),
      (t[11] = g),
      (t[12] = v))
    : (v = t[12]);
  let b;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = [`not_sensitive`, `sensitive`]), (t[13] = b))
    : (b = t[13]);
  let S;
  t[14] === a
    ? (S = t[15])
    : ((S = b.map((e) =>
        (0, I.jsx)(
          h.RadioItem,
          {
            value: e,
            onSelect: () => a(e),
            SubText:
              e === `not_sensitive`
                ? (0, I.jsx)(s, {
                    id: `personalVault.variableTypeDescription`,
                    defaultMessage: `Real value inside the environment, visible to the task and its tools`,
                    description: `Subtitle for the Environment variable option in the personal vault Type menu. The task can read the actual value as an environment variable.`,
                  })
                : (0, I.jsx)(s, {
                    id: `personalVault.networkSecretTypeDescription`,
                    defaultMessage: `Placeholder inside the environment, replaced in outgoing requests`,
                    description: `Subtitle for the Network secret option in the personal vault Type menu. The task uses a placeholder; the network proxy sends the actual value only to domains allowed by the environment.`,
                  }),
            children: (0, I.jsx)(A, { namespace: e }),
          },
          e,
        ),
      )),
      (t[14] = a),
      (t[15] = S));
  let C;
  t[16] !== n || t[17] !== S
    ? ((C = (0, I.jsx)(h.RadioGroup, { value: n, children: S })),
      (t[16] = n),
      (t[17] = S),
      (t[18] = C))
    : (C = t[18]);
  let w;
  t[19] !== C || t[20] !== v
    ? ((w = (0, I.jsx)(x, {
        align: `end`,
        contentWidth: `panelWide`,
        triggerButton: v,
        children: C,
      })),
      (t[19] = C),
      (t[20] = v),
      (t[21] = w))
    : (w = t[21]);
  let T;
  return (
    t[22] !== w || t[23] !== d
      ? ((T = (0, I.jsxs)(i, {
          className: `justify-between`,
          children: [d, w],
        })),
        (t[22] = w),
        (t[23] = d),
        (t[24] = T))
      : (T = t[24]),
    T
  );
}
var P, F, I;
function L() {
  return (L = e(() => {
    ((P = C()), (F = g()), l(), u(), m(), S(), w(), k(), (I = _()));
  }))();
}
function R(e) {
  let t = (0, V.c)(39),
    { target: n, disabled: a, onChange: l } = e,
    u = b(r),
    m = d(),
    { data: g, isFetching: _, isPending: v, isError: S } = T(j),
    C;
  if (
    t[0] !== g ||
    t[1] !== a ||
    t[2] !== m ||
    t[3] !== S ||
    t[4] !== _ ||
    t[5] !== v ||
    t[6] !== l ||
    t[7] !== u ||
    t[8] !== n.ids ||
    t[9] !== n.type
  ) {
    let e = n.type === `environment_config_ids` ? n.ids : [],
      r = e.filter((e) => !g?.some((t) => t.id === e)),
      d;
    t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((d = (0, H.jsx)(`span`, {
          className: `text-sm select-none`,
          children: (0, H.jsx)(s, {
            id: `personalVault.appliesTo`,
            defaultMessage: `Applies to`,
            description: `Label for choosing which environments may use a personal vault entry`,
          }),
        })),
        (t[11] = d))
      : (d = t[11]);
    let b;
    t[12] === m
      ? (b = t[13])
      : ((b = m.formatMessage({
          id: `personalVault.appliesTo`,
          defaultMessage: `Applies to`,
          description: `Label for choosing which environments may use a personal vault entry`,
        })),
        (t[12] = m),
        (t[13] = b));
    let w;
    t[14] === n.type
      ? (w = t[15])
      : ((w =
          n.type === `all_environment_configs`
            ? (0, H.jsx)(s, {
                id: `personalVault.allEnvironments`,
                defaultMessage: `All environments`,
                description: `Allow all cloud environments to use a personal vault entry`,
              })
            : (0, H.jsx)(s, {
                id: `personalVault.selectedEnvironments`,
                defaultMessage: `Selected environments`,
                description: `Allow only selected cloud environments to use a personal vault entry`,
              })),
        (t[14] = n.type),
        (t[15] = w));
    let T;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((T = (0, H.jsx)(y, {})), (t[16] = T))
      : (T = t[16]);
    let E;
    t[17] !== a || t[18] !== b || t[19] !== w
      ? ((E = (0, H.jsxs)(o, {
          "aria-label": b,
          color: `outline`,
          size: `compact`,
          type: `button`,
          disabled: a,
          children: [w, T],
        })),
        (t[17] = a),
        (t[18] = b),
        (t[19] = w),
        (t[20] = E))
      : (E = t[20]);
    let O;
    t[21] === l
      ? (O = t[22])
      : ((O = () => l({ type: `all_environment_configs` })),
        (t[21] = l),
        (t[22] = O));
    let k;
    t[23] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((k = (0, H.jsx)(s, {
          id: `personalVault.allEnvironments`,
          defaultMessage: `All environments`,
          description: `Allow all cloud environments to use a personal vault entry`,
        })),
        (t[23] = k))
      : (k = t[23]);
    let A;
    t[24] === O
      ? (A = t[25])
      : ((A = (0, H.jsx)(h.RadioItem, {
          value: `all_environment_configs`,
          onSelect: O,
          children: k,
        })),
        (t[24] = O),
        (t[25] = A));
    let M;
    t[26] !== l || t[27] !== n.type
      ? ((M = () => {
          n.type !== `environment_config_ids` &&
            l({ type: `environment_config_ids`, ids: [] });
        }),
        (t[26] = l),
        (t[27] = n.type),
        (t[28] = M))
      : (M = t[28]);
    let N;
    t[29] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((N = (0, H.jsx)(s, {
          id: `personalVault.selectedEnvironments`,
          defaultMessage: `Selected environments`,
          description: `Allow only selected cloud environments to use a personal vault entry`,
        })),
        (t[29] = N))
      : (N = t[29]);
    let P;
    t[30] === M
      ? (P = t[31])
      : ((P = (0, H.jsx)(h.RadioItem, {
          value: `environment_config_ids`,
          onSelect: M,
          children: N,
        })),
        (t[30] = M),
        (t[31] = P));
    let F;
    t[32] !== P || t[33] !== A || t[34] !== n.type
      ? ((F = (0, H.jsxs)(h.RadioGroup, { value: n.type, children: [A, P] })),
        (t[32] = P),
        (t[33] = A),
        (t[34] = n.type),
        (t[35] = F))
      : (F = t[35]);
    let I;
    (t[36] !== F || t[37] !== E
      ? ((I = (0, H.jsxs)(i, {
          className: `justify-between`,
          children: [
            d,
            (0, H.jsx)(x, {
              align: `end`,
              contentWidth: `menu`,
              triggerButton: E,
              children: F,
            }),
          ],
        })),
        (t[36] = F),
        (t[37] = E),
        (t[38] = I))
      : (I = t[38]),
      (C = (0, H.jsxs)(`div`, {
        className: `flex flex-col gap-3`,
        children: [
          I,
          n.type === `environment_config_ids`
            ? (0, H.jsxs)(H.Fragment, {
                children: [
                  (0, H.jsx)(`p`, {
                    className: `text-sm text-secondary select-none`,
                    children: (0, H.jsx)(s, {
                      id: `personalVault.selectTargets`,
                      defaultMessage: `Select up to 100 environments`,
                      description: `Instruction for selecting which configurations may use a personal secret`,
                    }),
                  }),
                  (0, H.jsxs)(p, {
                    className: `max-h-40 min-h-40 flex-1 overflow-y-auto`,
                    children: [
                      [...(g?.map(B) ?? []), ...r.map(z)].map((t) => {
                        let n = e.includes(t.id),
                          r = a || (!n && e.length >= 100);
                        return (0, H.jsx)(
                          `label`,
                          {
                            className: r ? void 0 : `cursor-interaction`,
                            htmlFor: `personal-target-${t.id}`,
                            children: (0, H.jsx)(c, {
                              label: (0, H.jsx)(`span`, {
                                className: `select-none`,
                                children: t.name,
                              }),
                              control: (i) =>
                                (0, H.jsx)(`div`, {
                                  className: `relative`,
                                  children: (0, H.jsx)(f, {
                                    id: `personal-target-${t.id}`,
                                    ...i,
                                    checked: n,
                                    disabled: r,
                                    onCheckedChange: (n) =>
                                      l({
                                        type: `environment_config_ids`,
                                        ids: n
                                          ? [...e, t.id]
                                          : e.filter((e) => e !== t.id),
                                      }),
                                  }),
                                }),
                            }),
                          },
                          t.id,
                        );
                      }),
                      v && !S
                        ? (0, H.jsx)(D, {
                            layout: `settings-row`,
                            children: (0, H.jsx)(s, {
                              id: `personalVault.targetsLoading`,
                              defaultMessage: `Loading environments…`,
                              description: `Loading configuration targets for a personal secret`,
                            }),
                          })
                        : null,
                      S
                        ? (0, H.jsxs)(D, {
                            layout: `settings-row`,
                            children: [
                              (0, H.jsx)(s, {
                                id: `personalVault.targetsError`,
                                defaultMessage: `Couldn’t load environments`,
                                description: `Configuration target list failed to load`,
                              }),
                              (0, H.jsx)(o, {
                                color: `secondary`,
                                size: `compact`,
                                disabled: _,
                                onClick: () => void u.query.invalidate(j),
                                children: (0, H.jsx)(s, {
                                  id: `personalVault.retry`,
                                  defaultMessage: `Retry`,
                                  description: `Retry loading personal vault metadata`,
                                }),
                              }),
                            ],
                          })
                        : null,
                      g?.length === 0 && !v && !S
                        ? (0, H.jsx)(D, {
                            layout: `settings-row`,
                            children: (0, H.jsx)(s, {
                              id: `personalVault.noTargets`,
                              defaultMessage: `No saved environments`,
                              description: `There are no cloud configurations available to target`,
                            }),
                          })
                        : null,
                    ],
                  }),
                ],
              })
            : null,
        ],
      })),
      (t[0] = g),
      (t[1] = a),
      (t[2] = m),
      (t[3] = S),
      (t[4] = _),
      (t[5] = v),
      (t[6] = l),
      (t[7] = u),
      (t[8] = n.ids),
      (t[9] = n.type),
      (t[10] = C));
  } else C = t[10];
  return C;
}
function z(e) {
  return { id: e, name: e };
}
function B(e) {
  return { id: e.id, name: e.name };
}
var V, H;
function U() {
  return (U = e(() => {
    ((V = C()),
      v(),
      l(),
      u(),
      E(),
      m(),
      S(),
      w(),
      O(),
      a(),
      n(),
      t(),
      M(),
      (H = _()));
  }))();
}
export { L as i, U as n, N as r, R as t };
//# sourceMappingURL=targets-222c5a7fe1bd.js.map
