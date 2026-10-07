import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  GS as n,
  Hcn as r,
  KJt as i,
  KS as a,
  ME as o,
  Nin as s,
  Oin as c,
  PE as l,
  QT as u,
  Rin as ee,
  Ry as te,
  US as ne,
  Ucn as d,
  WS as re,
  XT as ie,
  Y5t as f,
  YS as p,
  ZS as ae,
  _7t as oe,
  cfn as m,
  eC as se,
  eln as h,
  f7t as g,
  i7t as ce,
  m7t as le,
  o6 as ue,
  sfn as _,
  tC as v,
  vtt as de,
  zy as y,
} from "./app-shared-122c56612a72.js";
import {
  E3 as fe,
  T3 as b,
  XFt as pe,
  YFt as me,
  cjn as he,
  ojn as ge,
  ujn as _e,
} from "./app-initial-69cd8dbddec5.js";
import { i as ve, p as x } from "./hooks-settings-model-f200bbc1bcb6.js";
import { n as ye, r as S } from "./hooks-settings-route-8191acda142e.js";
import { a as C, i as w, r as be } from "./hooks-settings-copy-8f7f0c0e45ad.js";
import {
  a as T,
  n as E,
  r as xe,
  t as D,
} from "./hooks-settings-source-label-9a3af527e780.js";
import { n as Se, t as O } from "./hooks-settings-navigation-7012593671fd.js";
function k(e) {
  let i = (0, A.c)(61),
    { hooks: c, hostId: l, onClose: u } = e,
    d = le(t),
    f = ee(),
    p = ce(),
    m = (0, j.useId)(),
    h;
  i[0] === f
    ? (h = i[1])
    : ((h = f.formatMessage({
        id: `composer.hooks.review.details`,
        defaultMessage: `Details`,
        description: `Toggle the full configuration details of a hook without selecting it`,
      })),
      (i[0] = f),
      (i[1] = h));
  let g = h,
    _;
  i[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = new Set()), (i[2] = _))
    : (_ = i[2]);
  let [v, de] = (0, j.useState)(_),
    y;
  i[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = new Set()), (i[3] = y))
    : (y = i[3]);
  let [b, pe] = (0, j.useState)(y),
    [he, ve] = (0, j.useState)(`selected`),
    x = (0, j.useRef)(null),
    S;
  i[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (e, t) => {
        pe((n) => {
          let r = new Set(n);
          return (t ? r.add(e) : r.delete(e), r);
        });
      }),
      (i[4] = S))
    : (S = i[4]);
  let C = S,
    { mutate: w, isPending: T, error: E } = oe(_e, l),
    D;
  i[5] !== c || i[6] !== T || i[7] !== w || i[8] !== u || i[9] !== b
    ? ((D = (e) => {
        let t = e === `all` ? c : c.filter((e) => b.has(e.key));
        T || t.length === 0 || (ve(e), w(t.map(Ce), { onSuccess: u }));
      }),
      (i[5] = c),
      (i[6] = T),
      (i[7] = w),
      (i[8] = u),
      (i[9] = b),
      (i[10] = D))
    : (D = i[10]);
  let O = D,
    k = ae,
    N;
  i[11] !== T || i[12] !== u
    ? ((N = (e) => {
        !e && !T && u();
      }),
      (i[11] = T),
      (i[12] = u),
      (i[13] = N))
    : (N = i[13]);
  let P;
  i[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = { "aria-describedby": void 0 }), (i[14] = P))
    : (P = i[14]);
  let F = ne,
    I;
  i[15] === O
    ? (I = i[16])
    : ((I = (e) => {
        (e.preventDefault(), O(`selected`));
      }),
      (i[15] = O),
      (i[16] = I));
  let L;
  i[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, M.jsx)(a, {
        children: (0, M.jsx)(n, {
          title: (0, M.jsx)(se, {
            children: (0, M.jsx)(s, {
              id: `composer.hooks.review.title`,
              defaultMessage: `Review hooks`,
              description: `Title of the hook approval dialog`,
            }),
          }),
        }),
      })),
      (i[17] = L))
    : (L = i[17]);
  let R = a,
    z = c.map((e, t) =>
      (0, M.jsxs)(
        `div`,
        {
          className: r(
            `min-w-0 rounded-lg border`,
            b.has(e.key)
              ? `border-strong bg-surface-secondary`
              : `border-default`,
            !T && `cursor-interaction hover:bg-surface-secondary`,
          ),
          role: `presentation`,
          onMouseDown: (t) => {
            t.detail === 1 &&
              (x.current = { key: e.key, checked: b.has(e.key) });
          },
          onClick: (t) => {
            if (
              T ||
              !(t.target instanceof Element) ||
              t.target.closest(`button, input, label`)
            )
              return;
            let n = t.currentTarget.ownerDocument.getSelection();
            if (n != null && !n.isCollapsed) {
              t.detail > 1 &&
                x.current?.key === e.key &&
                C(e.key, x.current.checked);
              return;
            }
            C(e.key, !b.has(e.key));
          },
          children: [
            (0, M.jsxs)(`div`, {
              className: `relative flex items-center gap-3 px-3 py-2`,
              children: [
                (0, M.jsx)(te, {
                  id: `${m}-${t}`,
                  checked: b.has(e.key),
                  disabled: T,
                  onCheckedChange: (t) => C(e.key, t),
                }),
                (0, M.jsx)(`div`, {
                  className: `min-w-0 flex-1`,
                  children: (0, M.jsxs)(`label`, {
                    htmlFor: `${m}-${t}`,
                    className: `flex cursor-interaction items-center gap-3 text-sm font-medium select-none`,
                    children: [
                      (0, M.jsx)(`span`, {
                        className: `truncate`,
                        title: be(e, t, f),
                        children: be(e, t, f),
                      }),
                      (0, M.jsx)(me, {
                        className: `shrink-0`,
                        variant:
                          e.trustStatus === `modified` ? `caution` : `success`,
                        children:
                          e.trustStatus === `modified`
                            ? (0, M.jsx)(s, {
                                id: `composer.hooks.review.changed`,
                                defaultMessage: `Modified`,
                                description: `Label for a hook changed since its last approval`,
                              })
                            : (0, M.jsx)(s, {
                                id: `composer.hooks.review.new`,
                                defaultMessage: `New`,
                                description: `Label for a hook awaiting its first approval`,
                              }),
                      }),
                    ],
                  }),
                }),
                (0, M.jsx)(ie, {
                  cloneCustomTrigger: !0,
                  tooltipContent: g,
                  children: (0, M.jsx)(o, {
                    color: `ghost`,
                    size: `compact`,
                    "aria-label": g,
                    "aria-expanded": v.has(e.key),
                    "aria-controls": `${m}-${t}-details`,
                    onClick: (t) => {
                      (t.stopPropagation(),
                        de((t) => {
                          let n = new Set(t);
                          return (
                            n.has(e.key) ? n.delete(e.key) : n.add(e.key),
                            n
                          );
                        }));
                    },
                    children: (0, M.jsx)(ue, {
                      className: r(v.has(e.key) && `rotate-180`),
                    }),
                  }),
                }),
              ],
            }),
            (0, M.jsx)(`div`, {
              id: `${m}-${t}-details`,
              className: `border-t border-default p-3`,
              hidden: !v.has(e.key),
              children: v.has(e.key)
                ? (0, M.jsx)(xe, {
                    hook: e,
                    source: (0, M.jsx)(we, { hook: e }),
                    variant: `embedded`,
                  })
                : null,
            }),
          ],
        },
        e.key,
      ),
    ),
    B;
  i[18] !== R || i[19] !== z
    ? ((B = (0, M.jsx)(R, {
        className: `min-h-0 gap-2 overflow-y-auto`,
        children: z,
      })),
      (i[18] = R),
      (i[19] = z),
      (i[20] = B))
    : (B = i[20]);
  let V;
  i[21] === E
    ? (V = i[22])
    : ((V =
        E == null
          ? null
          : (0, M.jsx)(a, {
              children: (0, M.jsx)(`p`, {
                role: `alert`,
                className: `text-sm text-danger`,
                children:
                  E instanceof ge
                    ? (0, M.jsx)(s, {
                        id: `composer.hooks.review.overridden`,
                        defaultMessage: `Another config layer overrides these hook settings and must be changed before approval can take effect`,
                        description: `Explains why saved hook approval did not take effect`,
                      })
                    : (0, M.jsx)(s, {
                        id: `composer.hooks.review.error`,
                        defaultMessage: `Could not allow hooks`,
                        description: `Error after saving hook approval fails`,
                      }),
              }),
            })),
      (i[21] = E),
      (i[22] = V));
  let H;
  i[23] !== l || i[24] !== T || i[25] !== p || i[26] !== u || i[27] !== d
    ? ((H = (0, M.jsx)(`p`, {
        className: `min-w-0 flex-1 basis-full text-xs text-secondary select-none sm:basis-0`,
        children: (0, M.jsx)(s, {
          id: `composer.hooks.review.persistenceLink`,
          defaultMessage: `You can change this later in <settings>settings</settings>`,
          description: `Explains that hook approval choices can be changed later. The settings link opens Hooks settings.`,
          values: {
            settings: (e) =>
              (0, M.jsx)(`button`, {
                className: `cursor-interaction rounded-sm border-0 bg-transparent p-0 align-baseline text-inherit underline decoration-current underline-offset-2 hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring`,
                type: `button`,
                disabled: T,
                onClick: () => {
                  (u(),
                    Se({
                      hostId: l,
                      navigate: p,
                      section: ye({ hostId: l }),
                      setSelectedHostId: (e) => fe(d, e),
                    }));
                },
                children: e,
              }),
          },
        }),
      })),
      (i[23] = l),
      (i[24] = T),
      (i[25] = p),
      (i[26] = u),
      (i[27] = d),
      (i[28] = H))
    : (H = i[28]);
  let U;
  i[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, M.jsx)(s, {
        id: `composer.hooks.review.notNow`,
        defaultMessage: `Not now`,
        description: `Dismiss hook review without changing trust`,
      })),
      (i[29] = U))
    : (U = i[29]);
  let W;
  i[30] !== T || i[31] !== u
    ? ((W = (0, M.jsx)(o, {
        color: `secondary`,
        disabled: T,
        onClick: u,
        children: U,
      })),
      (i[30] = T),
      (i[31] = u),
      (i[32] = W))
    : (W = i[32]);
  let G = c.length === 0 || T,
    Te = T && he === `all`,
    K;
  i[33] === O ? (K = i[34]) : ((K = () => O(`all`)), (i[33] = O), (i[34] = K));
  let q;
  i[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, M.jsx)(s, {
        id: `composer.hooks.review.allowAll`,
        defaultMessage: `Allow all`,
        description: `Immediately approve every hook definition shown in the review dialog`,
      })),
      (i[35] = q))
    : (q = i[35]);
  let J;
  i[36] !== G || i[37] !== Te || i[38] !== K
    ? ((J = (0, M.jsx)(o, {
        color: `secondary`,
        disabled: G,
        loading: Te,
        onClick: K,
        children: q,
      })),
      (i[36] = G),
      (i[37] = Te),
      (i[38] = K),
      (i[39] = J))
    : (J = i[39]);
  let Ee = b.size === 0 || T,
    De = T && he === `selected`,
    Y;
  i[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Y = (0, M.jsx)(s, {
        id: `composer.hooks.review.allow`,
        defaultMessage: `Allow selected`,
        description: `Approve only the selected hook definitions`,
      })),
      (i[40] = Y))
    : (Y = i[40]);
  let X;
  i[41] !== Ee || i[42] !== De
    ? ((X = (0, M.jsx)(o, {
        type: `submit`,
        disabled: Ee,
        loading: De,
        children: Y,
      })),
      (i[41] = Ee),
      (i[42] = De),
      (i[43] = X))
    : (X = i[43]);
  let Z;
  i[44] !== H || i[45] !== W || i[46] !== J || i[47] !== X
    ? ((Z = (0, M.jsx)(a, {
        children: (0, M.jsxs)(re, {
          className: `flex-wrap`,
          children: [H, W, J, X],
        }),
      })),
      (i[44] = H),
      (i[45] = W),
      (i[46] = J),
      (i[47] = X),
      (i[48] = Z))
    : (Z = i[48]);
  let Q;
  i[49] !== F ||
  i[50] !== I ||
  i[51] !== L ||
  i[52] !== B ||
  i[53] !== V ||
  i[54] !== Z
    ? ((Q = (0, M.jsxs)(F, {
        as: `form`,
        className: `max-h-[min(680px,calc(100dvh/var(--codex-window-zoom)-4rem))] min-h-0 overflow-hidden`,
        onSubmit: I,
        children: [L, B, V, Z],
      })),
      (i[49] = F),
      (i[50] = I),
      (i[51] = L),
      (i[52] = B),
      (i[53] = V),
      (i[54] = Z),
      (i[55] = Q))
    : (Q = i[55]);
  let $;
  return (
    i[56] !== k || i[57] !== P || i[58] !== Q || i[59] !== N
      ? (($ = (0, M.jsx)(k, {
          open: !0,
          size: `xwide`,
          showDialogClose: !1,
          onOpenChange: N,
          contentProps: P,
          children: Q,
        })),
        (i[56] = k),
        (i[57] = P),
        (i[58] = Q),
        (i[59] = N),
        (i[60] = $))
      : ($ = i[60]),
    $
  );
}
function Ce(e) {
  return { key: e.key, trustedHash: e.currentHash };
}
function we(e) {
  let t = (0, A.c)(10),
    { hook: n } = e,
    r;
  t[0] === n.source
    ? (r = t[1])
    : ((r = ve(n.source)), (t[0] = n.source), (t[1] = r));
  let i = r,
    a;
  t[2] === i
    ? (a = t[3])
    : ((a = (0, M.jsx)(D, { source: i })), (t[2] = i), (t[3] = a));
  let o = a;
  if (i === `plugin`) {
    let e;
    (t[4] !== n.pluginId || t[5] !== o
      ? ((e = w(n.pluginId) ?? o), (t[4] = n.pluginId), (t[5] = o), (t[6] = e))
      : (e = t[6]),
      (o = e));
  } else if (i === `project`) {
    let e;
    (t[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, M.jsx)(s, {
          id: `composer.hooks.review.project`,
          defaultMessage: `This project`,
          description: `Source label for a hook defined in the current project`,
        })),
        (t[7] = e))
      : (e = t[7]),
      (o = e));
  }
  let c;
  return (
    t[8] === o
      ? (c = t[9])
      : ((c = (0, M.jsx)(`span`, { className: `select-none`, children: o })),
        (t[8] = o),
        (t[9] = c)),
    c
  );
}
var A, j, M;
function N() {
  return (N = e(() => {
    ((A = _()),
      d(),
      g(),
      (j = m()),
      c(),
      f(),
      pe(),
      l(),
      y(),
      v(),
      p(),
      de(),
      u(),
      i(),
      C(),
      T(),
      x(),
      O(),
      he(),
      S(),
      E(),
      b(),
      (M = h()));
  }))();
}
N();
export { k as HookReviewDialog };
//# sourceMappingURL=dialog-939989c73e2c.js.map
