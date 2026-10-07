import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Fan as t,
  Hcn as n,
  Ian as r,
  Lan as i,
  Man as a,
  Nan as o,
  Pan as s,
  Ucn as c,
  cfn as l,
  eln as u,
} from "./app-shared-122c56612a72.js";
import {
  EUn as d,
  SUn as f,
  bUn as p,
  nUn as ee,
  rUn as m,
  xUn as h,
  yUn as g,
} from "./app-initial-69cd8dbddec5.js";
import {
  L as _,
  _ as v,
  f as te,
  m as y,
  p as ne,
} from "./PopcornIcons-fca0954ea5ae.js";
import {
  C as b,
  D as re,
  E as ie,
  O as ae,
  S as x,
  T as oe,
  _ as S,
  f as C,
  g as w,
  m as se,
  p as ce,
  v as T,
  w as E,
} from "./artifact-source-bootstrap-3954430b35dc.js";
import { r as D } from "./presentation-panel-2a24f7e675bc.js";
function le({
  currentIndex: e,
  totalCount: t,
  itemLabel: n,
  onChangeIndex: r,
  disabled: i = !1,
  testId: a = `popcorn-page-number-navigation`,
}) {
  if (t <= 1) return null;
  let o = t > 0 ? e + 1 : 0,
    s = !i && t > 0 && e > 0,
    c = !i && t > 0 && e < t - 1;
  return (0, O.jsxs)(`div`, {
    className: `flex items-center gap-0.5 text-base leading-5 tabular-nums`,
    "data-testid": a,
    children: [
      (0, O.jsx)(`button`, {
        type: `button`,
        "aria-label": `Go to previous ${n}`,
        "data-testid": `${a}-previous`,
        className: A,
        disabled: !s,
        onClick: () => r(e - 1),
        children: (0, O.jsx)(ne, { style: k }),
      }),
      (0, O.jsxs)(`span`, {
        className: `min-w-12 px-1 text-center text-token-text-primary`,
        "data-testid": `${a}-indicator`,
        children: [o, `/`, Math.max(0, t)],
      }),
      (0, O.jsx)(`button`, {
        type: `button`,
        "aria-label": `Go to next ${n}`,
        "data-testid": `${a}-next`,
        className: A,
        disabled: !c,
        onClick: () => r(e + 1),
        children: (0, O.jsx)(y, { style: k }),
      }),
    ],
  });
}
var O, k, A;
function j() {
  return (j = e(() => {
    (_(),
      (O = u()),
      (k = { height: `18px`, width: `18px` }),
      (A = `text-token-text-secondary inline-flex h-8 w-8 cursor-interaction items-center justify-center rounded-md border border-transparent focus:outline-none focus-visible:ring-1 focus-visible:ring-token-focus-border enabled:hover:bg-token-list-hover-background enabled:hover:text-token-text-primary disabled:cursor-not-allowed disabled:opacity-40`));
  }))();
}
function M({
  value: e,
  previewColor: i,
  currentValueLabel: a,
  authoredValueKey: c,
  ariaLabel: l,
  disabled: u = !1,
  inline: d = !1,
  allowNone: f = !1,
  allowCustom: m = !0,
  palette: h,
  mixed: g = !1,
  mixedLabel: _ = `Mixed`,
  compact: v = !1,
  themeColors: y = [],
  paintRole: ne,
  backgroundColor: b,
  onChange: re,
  className: ie,
  config: ae,
}) {
  let x = ae ?? { state: `enabled` },
    S = u || x.state !== `enabled`,
    C = f && x.options?.allowNone !== !1,
    w = m && x.options?.allowCustom !== !1,
    se = x.options?.palette ?? h,
    ce = (0, I.useContext)(ue),
    E = v ? fe : [de, ...ce],
    D =
      se?.map((e) => {
        let t = P(e);
        return { value: t, label: E.find((e) => e.value === t)?.label ?? t };
      }) ?? E,
    le = T(
      x,
      re,
      (e, t) =>
        !u &&
        p(
          e,
          t,
          f,
          D.map((e) => e.value),
        ),
    ),
    O = (e) => y.find((t) => t.value === e)?.value ?? P(e),
    k = (0, I.useContext)(ee),
    A = b && b !== `none` ? k.withBackground(b) : k,
    j = (e) => (ne === `text` ? A.text(e) : A.color(e)),
    M = C && (e === `none` || e === `transparent`) ? `none` : O(e),
    [{ value: F, pending: z }, B] = (0, I.useState)({ value: M, pending: !1 }),
    V = (0, I.useRef)(M),
    H = (0, I.useRef)([]),
    me = (0, I.useRef)(null),
    [U, W] = (0, I.useState)(M === `none` ? `` : M),
    [he, ge] = (0, I.useState)(!1),
    [G, K] = (0, I.useState)(!1),
    q = y.find((e) => e.value === F)?.displayColor ?? F;
  ((0, I.useEffect)(() => {
    let e = H.current.indexOf(M);
    if (e >= 0) {
      if ((H.current.splice(0, e + 1), H.current.length > 0)) return;
    } else H.current = [];
    ((V.current = M), B({ value: M, pending: !1 }));
  }, [M, a, g, c]),
    (0, I.useEffect)(() => W(F === `none` ? `` : q), [F, q]));
  let J = (e) => {
      let t = e === `none` ? `none` : O(e);
      S ||
        (t === `none` ? !C : !w && !D.some((e) => e.value === t)) ||
        (t === V.current && ((!g && a === void 0) || H.current.length > 0)) ||
        (H.current.push(t),
        (V.current = t),
        B({ value: t, pending: !0 }),
        le(e));
    },
    Y = () => {
      let e = U.trim().replace(/^#?/, `#`);
      if (/^#[\da-f]{3}(?:[\da-f]{3})?$/i.test(e)) {
        let t = P(e);
        (J(t), W(t));
      } else W(F === `none` ? `` : q);
    },
    X = g && !z,
    Z = F === `none`,
    Q =
      [...y, ...D].find((e) => e.value.toUpperCase() === F.toUpperCase())
        ?.label ?? F;
  X ? (Q = _) : Z ? (Q = `None`) : F === M && !z && a !== void 0 && (Q = a);
  let _e = X
    ? { backgroundImage: pe, backgroundSize: `8px 8px` }
    : Z
      ? { backgroundImage: R }
      : { backgroundColor: j(F === M ? (i ?? q) : q) };
  if (x.state === `hidden`) return null;
  let ve = (0, L.jsx)(`input`, {
      ref: me,
      "aria-label": l,
      disabled: S,
      title: x.reason,
      type: `color`,
      tabIndex: -1,
      value: Z ? `#FFFFFF` : q,
      onChange: (e) => J(e.currentTarget.value),
      className: `pointer-events-none absolute bottom-0 left-0 size-px opacity-0`,
    }),
    $ = (0, L.jsxs)(`div`, {
      className: v
        ? `relative outline-none`
        : `relative z-50 w-56 rounded-xl bg-surface-elevated-secondary p-3 font-sans text-default shadow-lg ring-[0.5px] ring-border outline-none`,
      children: [
        d && w ? ve : null,
        v
          ? (0, L.jsxs)(`div`, {
              className: `mb-3 border-b border-token-border-light pb-3`,
              children: [
                (0, L.jsx)(`p`, {
                  className: `mb-2 text-xs text-token-text-secondary`,
                  children: `Theme colors`,
                }),
                (0, L.jsxs)(`div`, {
                  className: `grid grid-cols-9 gap-1.5`,
                  children: [
                    w &&
                      (0, L.jsx)(`button`, {
                        type: `button`,
                        disabled: S,
                        "aria-label": `Custom color`,
                        title: `Custom color`,
                        "aria-expanded": G,
                        onClick: () => K((e) => !e),
                        className: `flex aspect-square cursor-interaction items-center justify-center rounded-[4px] border border-default text-base leading-none text-token-text-secondary outline-hidden hover:bg-primary-ghost-hover focus-visible:ring-2 focus-visible:ring-ring`,
                        children: `+`,
                      }),
                    y
                      .filter((e) => w || D.some((t) => t.value === e.value))
                      .map((e) =>
                        (0, L.jsx)(
                          N,
                          {
                            disabled: S,
                            compact: !0,
                            label: e.label,
                            selected: !X && F === e.value,
                            style: {
                              backgroundColor: j(e.displayColor ?? e.value),
                            },
                            onClick: () => J(e.value),
                          },
                          e.value,
                        ),
                      ),
                  ],
                }),
              ],
            })
          : (0, L.jsx)(`p`, {
              className: `mb-2 text-xs font-medium text-token-text-secondary`,
              children: l,
            }),
        (0, L.jsxs)(`div`, {
          className: v ? `grid grid-cols-9 gap-1.5` : `grid grid-cols-5 gap-2`,
          children: [
            C
              ? (0, L.jsx)(N, {
                  disabled: S,
                  label: `No fill`,
                  selected: !X && Z,
                  style: { backgroundImage: R },
                  onClick: () => J(`none`),
                })
              : null,
            D.map((e) =>
              (0, L.jsx)(
                N,
                {
                  disabled: S,
                  compact: v,
                  label: e.label,
                  selected: !X && F === e.value.toUpperCase(),
                  style: { backgroundColor: j(e.displayColor ?? e.value) },
                  onClick: () => J(e.value),
                },
                e.value,
              ),
            ),
          ],
        }),
        w && (!v || G)
          ? (0, L.jsxs)(`div`, {
              className: `mt-3 flex items-center gap-2 border-t border-token-border-light pt-3`,
              children: [
                (0, L.jsx)(`button`, {
                  type: `button`,
                  disabled: S,
                  "aria-label": `Choose custom ${l.toLowerCase()}`,
                  title: `Custom color`,
                  onClick: () => me.current?.click(),
                  className: `size-7 shrink-0 cursor-interaction rounded-lg border border-default p-1 outline-hidden hover:bg-primary-ghost-hover focus-visible:ring-2 focus-visible:ring-ring active:bg-primary-ghost-active`,
                  children: (0, L.jsx)(`span`, {
                    "aria-hidden": `true`,
                    className: `block size-full rounded-full`,
                    style: {
                      background: `conic-gradient(#EF4444,#EAB308,#22C55E,#3B82F6,#A855F7,#EF4444)`,
                    },
                  }),
                }),
                (0, L.jsx)(`input`, {
                  disabled: S,
                  "aria-label": `${l} hex value`,
                  autoComplete: `off`,
                  spellCheck: !1,
                  value: U,
                  placeholder: Z || X ? `Hex color` : void 0,
                  className: n(oe, `uppercase`),
                  onChange: (e) => W(e.currentTarget.value),
                  onBlur: Y,
                  onKeyDown: (e) => {
                    e.key === `Enter`
                      ? (e.preventDefault(), e.currentTarget.blur())
                      : e.key === `Escape` &&
                        (e.preventDefault(),
                        e.stopPropagation(),
                        W(F === `none` ? `` : q));
                  },
                }),
              ],
            })
          : null,
      ],
    });
  return d
    ? $
    : (0, L.jsxs)(t, {
        open: he,
        onOpenChange: ge,
        children: [
          (0, L.jsxs)(`div`, {
            className: n(`relative min-w-0`, ie),
            children: [
              (0, L.jsx)(r, {
                asChild: !0,
                children: (0, L.jsxs)(`button`, {
                  type: `button`,
                  "aria-label": `${l} picker`,
                  disabled: S,
                  title: x.reason,
                  className: `flex h-7 w-full min-w-0 cursor-interaction items-center gap-2 rounded-lg border border-default bg-transparent px-2 text-left text-sm text-default outline-hidden focus-visible:ring-2 focus-visible:ring-ring enabled:hover:bg-primary-ghost-hover enabled:active:bg-primary-ghost-active disabled:cursor-default disabled:opacity-40 data-[state=open]:bg-primary-ghost-hover`,
                  children: [
                    (0, L.jsx)(`span`, {
                      "aria-hidden": `true`,
                      className: `size-4 shrink-0 rounded-full border border-token-border-light`,
                      style: _e,
                    }),
                    (0, L.jsx)(`span`, {
                      className: `min-w-0 flex-1 truncate`,
                      children: Q,
                    }),
                    (0, L.jsx)(te, {
                      className: `size-3 shrink-0 text-token-text-secondary`,
                    }),
                  ],
                }),
              }),
              w ? ve : null,
            ],
          }),
          (0, L.jsx)(s, {
            children: (0, L.jsx)(o, {
              asChild: !0,
              "data-popcorn-edit-toolbar-root": `true`,
              "aria-label": `${l} palette`,
              align: `end`,
              sideOffset: 6,
              collisionPadding: 12,
              children: $,
            }),
          }),
        ],
      });
}
function N({
  label: e,
  selected: t,
  style: r,
  onClick: i,
  compact: o = !1,
  disabled: s = !1,
}) {
  let c = (0, L.jsx)(`button`, {
    type: `button`,
    disabled: s,
    "aria-label": e,
    "aria-pressed": t,
    title: e,
    onClick: i,
    className: n(
      `aspect-square min-w-0 cursor-interaction border border-default outline-hidden focus-visible:ring-2 focus-visible:ring-ring`,
      o ? `rounded-[4px]` : `rounded-lg`,
      t
        ? `ring-2 ring-ring ring-offset-2 ring-offset-surface-elevated-secondary`
        : `hover:ring-2 hover:ring-border`,
    ),
    style: r,
  });
  return o ? c : (0, L.jsx)(a, { asChild: !0, children: c });
}
function P(e) {
  let t = e.trim();
  if (/^#[0-9a-f]{6}$/i.test(t)) return t.toUpperCase();
  if (/^#[0-9a-f]{3}$/i.test(t))
    return `#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`.toUpperCase();
  let n = t.match(
    /^rgba?\(\s*(\d{1,3})\s*(?:,\s*|\s+)(\d{1,3})\s*(?:,\s*|\s+)(\d{1,3})/i,
  );
  if (n) {
    let [e, t, r] = n
      .slice(1, 4)
      .map((e) => Math.min(Math.max(Number(e), 0), 255));
    return `#${F(e ?? 0)}${F(t ?? 0)}${F(r ?? 0)}`;
  }
  return `#0F172A`;
}
function F(e) {
  return Math.round(e).toString(16).padStart(2, `0`).toUpperCase();
}
var I, L, ue, de, fe, R, pe;
function z() {
  return (z = e(() => {
    (i(),
      c(),
      (I = l()),
      _(),
      ae(),
      m(),
      x(),
      D(),
      d(),
      S(),
      (L = u()),
      w(),
      (ue = (0, I.createContext)(se)),
      (de = { label: `White`, value: `#FFFFFF` }),
      (fe = [
        `Blue`,
        `Purple`,
        `Red`,
        `Orange`,
        `Yellow`,
        `Green`,
        `DesaturatedCool`,
      ].flatMap((e) =>
        (e === `DesaturatedCool`
          ? [900, 700, 600, 500, 400, 300, 200, 100, 0]
          : [900, 800, 700, 600, 500, 400, 300, 200, 100]
        ).map((t) => ({
          label: `${e === `DesaturatedCool` ? `Gray` : e} ${t}`,
          value: re[e][t],
        })),
      )),
      (R = `linear-gradient(135deg, transparent 45%, #EF4444 46%, #EF4444 54%, transparent 55%)`),
      (pe = `conic-gradient(#D4D4D4 25%, #FFFFFF 0 50%, #D4D4D4 0 75%, #FFFFFF 0)`));
  }))();
}
function B({ label: e, children: t, className: r, config: i }) {
  return i?.state === `hidden`
    ? null
    : (0, V.jsxs)(`label`, {
        className: n(
          `grid grid-cols-[72px_minmax(0,1fr)] items-center gap-2 text-xs`,
          r,
        ),
        children: [
          (0, V.jsx)(`span`, {
            className: `text-token-text-tertiary truncate font-medium`,
            children: e,
          }),
          (0, V.jsx)(`div`, { className: `min-w-0`, children: t }),
        ],
      });
}
var V;
function H() {
  return (H = e(() => {
    (c(), (V = u()));
  }))();
}
function me({
  label: e,
  value: t,
  placeholder: n,
  min: r,
  max: i,
  step: a,
  unit: o,
  onChange: s,
  config: c,
}) {
  let l = c ?? { state: `enabled` },
    u = T(l, s, (e, t) => h(e, t, { min: r, max: i })),
    d = Math.max(r ?? -1 / 0, l.options?.min ?? -1 / 0),
    p = Math.min(i ?? 1 / 0, l.options?.max ?? 1 / 0),
    ee = f(l),
    m = t == null ? `` : String(Math.round(t * 100) / 100),
    [g, _] = (0, U.useState)(m);
  return (
    (0, U.useEffect)(() => _(m), [m, ee]),
    l.state === `hidden`
      ? null
      : (0, W.jsx)(B, {
          label: e,
          children: (0, W.jsxs)(`div`, {
            className: b,
            children: [
              (0, W.jsx)(`input`, {
                "aria-label": e,
                type: `number`,
                disabled: l.state !== `enabled`,
                title: l.reason,
                min: Number.isFinite(d) ? d : void 0,
                max: Number.isFinite(p) ? p : void 0,
                step: a ?? `any`,
                placeholder: n,
                value: g,
                className: `h-full w-full min-w-0 rounded-[inherit] border-0 bg-transparent px-2 text-sm text-token-text-primary outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none`,
                onChange: (e) => _(e.currentTarget.value),
                onBlur: () => {
                  let e = Number(g);
                  g.trim() &&
                  Number.isFinite(e) &&
                  (r == null || e >= r) &&
                  (i == null || e <= i) &&
                  h(l, e)
                    ? g !== m && e !== t && u(e)
                    : _(m);
                },
                onKeyDown: (e) => {
                  (e.key === `Enter` &&
                    (e.preventDefault(), e.currentTarget.blur()),
                    e.key === `Escape` &&
                      (_(m), e.preventDefault(), e.stopPropagation()));
                },
              }),
              o
                ? (0, W.jsx)(`span`, {
                    "aria-hidden": `true`,
                    className: `shrink-0 pr-2 text-xs text-token-text-tertiary`,
                    children: o,
                  })
                : null,
            ],
          }),
        })
  );
}
var U, W;
function he() {
  return (he = e(() => {
    ((U = l()), d(), S(), H(), x(), (W = u()));
  }))();
}
function ge({
  title: e,
  icon: t,
  defaultOpen: r = !0,
  children: i,
  className: a,
}) {
  let [o, s] = (0, G.useState)(r);
  return (0, K.jsxs)(`details`, {
    open: o,
    onToggle: (e) => {
      s(e.currentTarget.open);
    },
    className: n(`group`, a),
    children: [
      (0, K.jsxs)(`summary`, {
        className: `text-token-text-primary flex h-6 cursor-pointer list-none items-center gap-2 text-sm font-semibold [&::-webkit-details-marker]:hidden`,
        children: [
          t ? (0, K.jsx)(t, { className: `size-4` }) : null,
          (0, K.jsx)(`span`, {
            className: `min-w-0 flex-1 truncate`,
            children: e,
          }),
          (0, K.jsx)(`span`, {
            className: n(
              `text-token-text-secondary inline-flex size-7 shrink-0 items-center justify-center transition-colors`,
              E,
            ),
            children: (0, K.jsx)(C, {
              className: `size-4 transition-transform duration-150 group-open:rotate-90`,
            }),
          }),
        ],
      }),
      (0, K.jsx)(`div`, { className: `flex flex-col gap-4 pt-4`, children: i }),
    ],
  });
}
var G, K;
function q() {
  return (q = e(() => {
    (c(), (G = l()), x(), ce(), (K = u()));
  }))();
}
function J({
  value: e,
  options: t,
  onChange: r,
  ariaLabel: i,
  className: a,
  config: o,
}) {
  let s = o ?? { state: `enabled` },
    c = T(s, r, g),
    l = t.filter(
      (t) => t.value === e || !s.options || s.options.values.includes(t.value),
    ),
    u = l.filter((e) => g(s, e.value));
  return s.state === `hidden`
    ? null
    : (0, Y.jsx)(`div`, {
        role: `group`,
        "aria-label": i,
        className: n(
          `flex min-h-8 gap-0.5 rounded-lg border border-token-border-default bg-token-bg-primary p-0.5`,
          a,
        ),
        children: l.map((t) => {
          let r = t.icon,
            i = t.value === e;
          return (0, Y.jsxs)(
            `button`,
            {
              type: `button`,
              "aria-label": t.label,
              "aria-pressed": i,
              title: s.reason ?? t.label,
              disabled: !g(s, t.value),
              tabIndex:
                i || (!u.some((t) => t.value === e) && t === u[0]) ? 0 : -1,
              onClick: () => {
                c(t.value);
              },
              onKeyDown: (e) => {
                let n = u.indexOf(t),
                  r =
                    e.key === `ArrowRight` || e.key === `ArrowDown`
                      ? (n + 1) % u.length
                      : e.key === `ArrowLeft` || e.key === `ArrowUp`
                        ? (n - 1 + u.length) % u.length
                        : e.key === `Home`
                          ? 0
                          : e.key === `End`
                            ? u.length - 1
                            : void 0,
                  i = r === void 0 ? void 0 : u[r];
                i &&
                  (e.preventDefault(),
                  e.stopPropagation(),
                  e.currentTarget.parentElement
                    ?.querySelectorAll(`button:not(:disabled)`)
                    [r]?.focus(),
                  c(i.value));
              },
              className: n(
                `flex min-h-6 min-w-0 flex-1 cursor-interaction items-center justify-center gap-1 rounded-md px-1.5 py-1 text-xs font-medium select-none`,
                i ? ie : E,
              ),
              children: [
                r ? (0, Y.jsx)(r, { className: `size-4` }) : null,
                (0, Y.jsx)(`span`, {
                  className: r ? `sr-only` : `truncate`,
                  children: t.label,
                }),
              ],
            },
            t.value,
          );
        }),
      });
}
var Y;
function X() {
  return (X = e(() => {
    (c(), d(), S(), x(), (Y = u()));
  }))();
}
function Z({
  title: e,
  subtitle: t,
  onClose: r,
  onKeyDown: i,
  widthPx: a = 240,
  children: o,
  className: s,
  embedded: c = !1,
}) {
  return (0, Q.jsxs)(`section`, {
    "aria-label": e,
    className: n(
      `flex min-h-0 max-h-full flex-col gap-4 overflow-hidden`,
      !c &&
        `shrink-0 rounded-xl bg-surface-elevated-secondary shadow-lg ring-[0.5px] ring-border`,
      s,
    ),
    style: c ? void 0 : { width: a },
    onKeyDown: i,
    children: [
      (0, Q.jsxs)(`header`, {
        className: `mx-4 mt-4 flex min-h-6 shrink-0 items-center justify-between gap-3`,
        children: [
          (0, Q.jsxs)(`div`, {
            className: `min-w-0`,
            children: [
              (0, Q.jsx)(`h2`, {
                className: `truncate text-base font-semibold text-token-text-primary`,
                children: e,
              }),
              t
                ? (0, Q.jsx)(`p`, {
                    className: `mt-0.5 text-xs text-token-text-tertiary`,
                    children: t,
                  })
                : null,
            ],
          }),
          r
            ? (0, Q.jsx)(`button`, {
                type: `button`,
                "aria-label": `Close ${e}`,
                onClick: r,
                className: `flex size-6 shrink-0 cursor-interaction items-center justify-center rounded-md text-secondary hover:bg-primary-ghost-hover hover:text-default focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset active:bg-primary-ghost-active`,
                children: (0, Q.jsx)(v, { className: `size-4` }),
              })
            : null,
        ],
      }),
      (0, Q.jsx)(`div`, {
        className: `popcorn-inspector-panel-scroll min-h-0 overflow-x-hidden overflow-y-auto overscroll-contain`,
        children: (0, Q.jsx)(`div`, {
          className: `popcorn-inspector-panel-content px-4 pb-4`,
          children: o,
        }),
      }),
    ],
  });
}
var Q;
function _e() {
  return (_e = e(() => {
    (c(), _(), (Q = u()));
  }))();
}
function ve({ className: e, ...t }) {
  return (0, $.jsxs)(`svg`, {
    viewBox: `0 0 16 16`,
    fill: `none`,
    xmlns: `http://www.w3.org/2000/svg`,
    className: n(`size-4`, e),
    ...t,
    children: [
      (0, $.jsx)(`path`, {
        d: `M13 14.1699C13.2761 14.1699 13.5 14.3938 13.5 14.6699C13.5 14.9461 13.2761 15.1699 13 15.1699H3C2.72386 15.1699 2.5 14.9461 2.5 14.6699C2.50003 14.3938 2.72388 14.1699 3 14.1699H13Z`,
        fill: `currentColor`,
      }),
      (0, $.jsx)(`path`, {
        d: `M11.3301 2.73535C11.6973 2.73544 11.9951 3.03317 11.9951 3.40039V9.65411C11.9949 11.678 10.354 13.3191 8.33008 13.3191H7.66992C5.64598 13.3191 4.00508 11.678 4.00488 9.65411V3.40039C4.00488 3.03316 4.30271 2.73542 4.66992 2.73535C5.03719 2.73535 5.33496 3.03312 5.33496 3.40039V9.65411C5.33516 10.9435 6.38052 11.989 7.66992 11.9891H8.33008C9.61947 11.989 10.6648 10.9435 10.665 9.65411V3.40039C10.665 3.03316 10.9629 2.73542 11.3301 2.73535Z`,
        fill: `currentColor`,
      }),
    ],
  });
}
var $;
function ye() {
  return (ye = e(() => {
    (c(), ($ = u()));
  }))();
}
export {
  J as a,
  q as c,
  B as d,
  H as f,
  j as g,
  le as h,
  _e as i,
  me as l,
  z as m,
  ye as n,
  X as o,
  M as p,
  Z as r,
  ge as s,
  ve as t,
  he as u,
};
//# sourceMappingURL=TextUnderlineIcon-ab64797e3aa9.js.map
