import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Atn as t,
  BT as n,
  Dtn as r,
  Hcn as i,
  ME as a,
  Oin as o,
  Otn as s,
  PE as c,
  QT as l,
  Rin as u,
  Stn as d,
  Ucn as f,
  XT as p,
  _tt as m,
  cfn as h,
  eln as g,
  f7t as _,
  ktn as v,
  sfn as y,
  vtt as b,
  xtn as x,
  y7t as S,
  zT as C,
} from "./app-shared-122c56612a72.js";
import {
  SLt as w,
  _Lt as T,
  vLt as E,
  xLt as D,
} from "./app-initial-69cd8dbddec5.js";
var O, k;
function A() {
  return (A = e(() => {
    ((O = `_promptPreview_1nf7m_2`), (k = { promptPreview: O }));
  }))();
}
function j(e) {
  let t = (0, M.c)(24),
    n,
    r,
    a,
    o,
    s,
    c,
    l,
    u,
    d,
    f;
  if (t[0] !== e) {
    f = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let { variant: t, compact: m, ...h } = e;
      a = h;
      let g = t === void 0 ? `promptPreview` : t;
      if (((r = m !== void 0 && m), g === `rich`)) {
        f = (0, N.jsx)(p, { ...a, variant: `rich` });
        break bb0;
      }
      ((n = p),
        (o = a),
        (s = `unstyled`),
        (c = a.sideOffset ?? 14),
        (l = !0),
        (u = i(
          `relative overflow-hidden rounded-3xl border-[0.5px] border-strong bg-surface text-default shadow-card`,
          a.tooltipClassName,
        )),
        (d = i(
          `overflow-hidden`,
          r ? `px-3 py-2` : `p-5`,
          a.tooltipBodyClassName,
        )));
    }
    ((t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = a),
      (t[4] = o),
      (t[5] = s),
      (t[6] = c),
      (t[7] = l),
      (t[8] = u),
      (t[9] = d),
      (t[10] = f));
  } else
    ((n = t[1]),
      (r = t[2]),
      (a = t[3]),
      (o = t[4]),
      (s = t[5]),
      (c = t[6]),
      (l = t[7]),
      (u = t[8]),
      (d = t[9]),
      (f = t[10]));
  if (f !== Symbol.for(`react.early_return_sentinel`)) return f;
  let m =
      a.tooltipMaxWidth ??
      `min(calc(var(--spacing) * 108), var(--radix-tooltip-content-available-width), calc(100vw - var(--spacing) * 8))`,
    h;
  t[11] !== r || t[12] !== a.tooltipContent
    ? ((h =
        a.tooltipContent == null
          ? null
          : (0, N.jsx)(`div`, {
              className: r
                ? `w-max max-w-full text-sm leading-5 font-normal`
                : i(k.promptPreview, `w-108`),
              children: a.tooltipContent,
            })),
      (t[11] = r),
      (t[12] = a.tooltipContent),
      (t[13] = h))
    : (h = t[13]);
  let g;
  return (
    t[14] !== n ||
    t[15] !== o ||
    t[16] !== s ||
    t[17] !== c ||
    t[18] !== l ||
    t[19] !== u ||
    t[20] !== d ||
    t[21] !== m ||
    t[22] !== h
      ? ((g = (0, N.jsx)(n, {
          ...o,
          variant: s,
          sideOffset: c,
          scaleAvailableSizeWithZoom: l,
          tooltipClassName: u,
          tooltipBodyClassName: d,
          tooltipMaxWidth: m,
          tooltipContent: h,
        })),
        (t[14] = n),
        (t[15] = o),
        (t[16] = s),
        (t[17] = c),
        (t[18] = l),
        (t[19] = u),
        (t[20] = d),
        (t[21] = m),
        (t[22] = h),
        (t[23] = g))
      : (g = t[23]),
    g
  );
}
var M, N;
function P() {
  return (P = e(() => {
    ((M = y()), f(), l(), A(), (N = g()));
  }))();
}
function F(e) {
  let t = (0, I.c)(13),
    n,
    r,
    a;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (a = t[3]))
    : (({ className: n, size: a, ...r } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = a));
  let o = a === void 0 ? `small` : a,
    s = o === `tile`,
    c = o === `composer`,
    l = o === `large`,
    u = o === `small`,
    d;
  t[4] !== n || t[5] !== s || t[6] !== c || t[7] !== l || t[8] !== u
    ? ((d = i(
        `flex shrink-0 items-center justify-center`,
        {
          "size-6": s,
          "h-5 w-token-button-composer": c,
          "size-5": l,
          "size-4": u,
        },
        n,
      )),
      (t[4] = n),
      (t[5] = s),
      (t[6] = c),
      (t[7] = l),
      (t[8] = u),
      (t[9] = d))
    : (d = t[9]);
  let f;
  return (
    t[10] !== r || t[11] !== d
      ? ((f = (0, L.jsx)(`span`, { className: d, ...r })),
        (t[10] = r),
        (t[11] = d),
        (t[12] = f))
      : (f = t[12]),
    f
  );
}
var I, L;
function R() {
  return (R = e(() => {
    ((I = y()), f(), (L = g()));
  }))();
}
function z(e) {
  let r = (0, B.c)(22),
    {
      className: i,
      children: a,
      disableAnimations: o,
      index: s,
      variant: c,
    } = e,
    l = o !== void 0 && o,
    u = n(),
    f = t(),
    p = c !== `card`,
    m = c === `feed` ? Math.min(s, 5) * 0.09 : s * 0.025,
    h = c === `feed` ? 0.34 : 0.15;
  if (l) {
    let e;
    return (
      r[0] !== a || r[1] !== i
        ? ((e = (0, V.jsx)(`div`, { className: i, children: a })),
          (r[0] = a),
          (r[1] = i),
          (r[2] = e))
        : (e = r[2]),
      e
    );
  }
  let g = !f,
    _ = !f || void 0,
    v;
  r[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = { opacity: 1, transform: `translateY(0)` }), (r[3] = v))
    : (v = r[3]);
  let y;
  r[4] !== p || r[5] !== u
    ? ((y = !u && { opacity: 0, transform: `translateY(${p ? 4 : 8}px)` }),
      (r[4] = p),
      (r[5] = u),
      (r[6] = y))
    : (y = r[6]);
  let b;
  r[7] !== u || r[8] !== c
    ? ((b =
        c === `feed`
          ? { opacity: 0, transition: { duration: u ? 0 : 0.12 } }
          : void 0),
      (r[7] = u),
      (r[8] = c),
      (r[9] = b))
    : (b = r[9]);
  let x = u ? 0 : m,
    S = u ? 0 : h,
    C;
  r[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = [0.23, 1, 0.32, 1]), (r[10] = C))
    : (C = r[10]);
  let w;
  r[11] !== x || r[12] !== S
    ? ((w = { delay: x, duration: S, ease: C }),
      (r[11] = x),
      (r[12] = S),
      (r[13] = w))
    : (w = r[13]);
  let T;
  return (
    r[14] !== a ||
    r[15] !== i ||
    r[16] !== w ||
    r[17] !== g ||
    r[18] !== _ ||
    r[19] !== y ||
    r[20] !== b
      ? ((T = (0, V.jsx)(d.div, {
          className: i,
          inert: g,
          "aria-hidden": _,
          animate: v,
          initial: y,
          exit: b,
          transition: w,
          children: a,
        })),
        (r[14] = a),
        (r[15] = i),
        (r[16] = w),
        (r[17] = g),
        (r[18] = _),
        (r[19] = y),
        (r[20] = b),
        (r[21] = T))
      : (T = r[21]),
    T
  );
}
var B, V;
function H() {
  return (H = e(() => {
    ((B = y()), x(), v(), C(), (V = g()));
  }))();
}
function U(e) {
  let t = (0, X.c)(53),
    {
      composerMode: n,
      disableWhileModelPickerOpen: o,
      disableAnimations: s,
      emptyState: c,
      highlightedItemId: l,
      items: d,
      navigationGroup: f,
      onItemHover: p,
      placement: h,
      variant: g,
      revealOrder: _,
    } = e,
    v = o !== void 0 && o,
    y = s !== void 0 && s,
    b = h === void 0 ? `above-composer` : h,
    x = g === void 0 ? `composer` : g,
    C = u(),
    w = S(v ? D : null) ?? !1,
    E = y ? Z.Fragment : r,
    [O, k] = (0, Z.useState)(null);
  w && O != null && k(null);
  let A = x === `composer` && n != null,
    M;
  if (
    (t[0] !== n || t[1] !== x
      ? ((M = n == null ? `small` : `composer`),
        n === `work` && (M = `large`),
        x === `feed` && (M = `tile`),
        (t[0] = n),
        (t[1] = x),
        (t[2] = M))
      : (M = t[2]),
    d.length === 0 && c === void 0)
  )
    return null;
  let N;
  if (
    t[3] !== n ||
    t[4] !== A ||
    t[5] !== w ||
    t[6] !== d ||
    t[7] !== b ||
    t[8] !== x
  ) {
    let e;
    (t[10] !== n || t[11] !== A || t[12] !== d
      ? ((e =
          A &&
          n === `work` &&
          !d.some(q) &&
          `px-(--home-composer-inline-inset)`),
        (t[10] = n),
        (t[11] = A),
        (t[12] = d),
        (t[13] = e))
      : (e = t[13]),
      (N = i(
        `flex flex-col`,
        d.length > 0 && d.every(J) && `pb-2.5`,
        e,
        !A && `py-2`,
        x === `composer` && !A && `min-h-32 ps-6`,
        b === `below-composer` ? `justify-start` : `justify-end`,
        w && `pointer-events-none`,
      )),
      (t[3] = n),
      (t[4] = A),
      (t[5] = w),
      (t[6] = d),
      (t[7] = b),
      (t[8] = x),
      (t[9] = N));
  } else N = t[9];
  let P = d.length === 0 ? c : null,
    I;
  if (
    t[14] !== n ||
    t[15] !== y ||
    t[16] !== l ||
    t[17] !== M ||
    t[18] !== C ||
    t[19] !== A ||
    t[20] !== w ||
    t[21] !== d ||
    t[22] !== f ||
    t[23] !== p ||
    t[24] !== O ||
    t[25] !== b ||
    t[26] !== _ ||
    t[27] !== x
  ) {
    let e;
    (t[29] !== n ||
    t[30] !== y ||
    t[31] !== l ||
    t[32] !== M ||
    t[33] !== C ||
    t[34] !== A ||
    t[35] !== w ||
    t[36] !== d.length ||
    t[37] !== f ||
    t[38] !== p ||
    t[39] !== O ||
    t[40] !== b ||
    t[41] !== _ ||
    t[42] !== x
      ? ((e = (e, t) => {
          let r = e.listAppearance === `divided`,
            o = e.interactiveLabel != null || !!e.actions?.length,
            s = i(
              `flex w-full items-center text-start`,
              r && [
                `min-h-14 gap-3 rounded-2xl px-3 py-3 text-base leading-6 font-normal text-default`,
                e.onDismiss != null && `pe-11`,
                !e.disabled &&
                  `group-focus-within/home-suggestion-list-item:bg-(--color-background-home-suggestion-hover) group-hover/home-suggestion-list-item:bg-(--color-background-home-suggestion-hover)`,
                !e.disabled &&
                  l === e.id &&
                  `bg-(--color-background-home-suggestion-hover)`,
              ],
              !r && x === `composer` && T.RowHeight,
              x === `feed` &&
                `min-h-11 gap-4 rounded-2xl py-2 ps-3 text-sm text-codex-description group-focus-within/home-suggestion-list-item:bg-(--color-background-home-suggestion-hover) group-hover/home-suggestion-list-item:bg-(--color-background-home-suggestion-hover)`,
              !r &&
                A && [
                  `gap-(--spacing-composer-single-line-controls) rounded-2xl px-2 data-[composer-mode=work]:gap-3.25 data-[dismissible]:pe-[calc(var(--spacing-token-button-composer)+var(--spacing)*2)]`,
                  T.Button,
                ],
              x === `composer` &&
                !A &&
                `gap-1.5 rounded-2xl text-sm text-codex-description hover:text-default browser:text-base browser:leading-relaxed`,
              x === `feed` && (e.onDismiss == null ? `pe-2` : `pe-11`),
              x === `composer` && !A && (e.onDismiss == null ? `pe-1` : `pe-8`),
            ),
            c = (0, Q.jsxs)(Q.Fragment, {
              children: [
                e.listIcon == null && e.icon == null
                  ? null
                  : (0, Q.jsx)(F, {
                      className: i(
                        !r &&
                          x === `composer` && [
                            n == null
                              ? `[&_img]:size-4 [&>svg]:size-4`
                              : `browser:size-6`,
                            n === `chat` && `min-w-token-button-composer`,
                          ],
                      ),
                      size: r ? `large` : M,
                      "aria-hidden": `true`,
                      children: e.listIcon ?? e.icon,
                    }),
                (0, Q.jsx)(`span`, {
                  className: `min-w-0 flex-1 truncate`,
                  children: e.interactiveLabel ?? e.label,
                }),
                e.trailing,
                e.actions?.length
                  ? (0, Q.jsx)(`div`, {
                      className: `flex max-w-1/2 min-w-0 shrink-0 items-center gap-2 ps-8`,
                      children: e.actions.map((t, n) =>
                        (0, Q.jsx)(
                          `span`,
                          {
                            className: `min-w-0`,
                            children: (0, Q.jsx)(a, {
                              className: `pointer-events-auto max-w-full font-normal`,
                              allowShrink: !0,
                              color: `outlineGhost`,
                              size: `actionSm`,
                              radius: `full`,
                              disabled: e.disabled,
                              onClick: t.onClick,
                              onMouseDown: K,
                              children: (0, Q.jsx)(`span`, {
                                className: `truncate`,
                                children: t.label,
                              }),
                            }),
                          },
                          n,
                        ),
                      ),
                    })
                  : null,
              ],
            }),
            u = (0, Q.jsx)(`button`, {
              ref: (t) => {
                if (t != null && x === `feed` && O === e.id)
                  return (
                    t.addEventListener(`wheel`, Y, { passive: !1 }),
                    () => t.removeEventListener(`wheel`, Y)
                  );
              },
              type: `button`,
              "aria-label": e.accessibleLabel,
              className: i(
                `cursor-interaction outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default disabled:opacity-40`,
                o ? `absolute inset-0 rounded-2xl` : s,
              ),
              "data-dismissible": e.onDismiss != null || void 0,
              "data-composer-mode": A ? n : void 0,
              "data-highlighted": l === e.id || void 0,
              "data-home-suggestion-id": f == null ? void 0 : e.id,
              disabled: e.disabled,
              onClick: e.onClick,
              onMouseMove: () => p?.(e, t),
              onMouseDown: x === `feed` || A ? G : void 0,
              children: o
                ? (0, Q.jsx)(`span`, {
                    className: `sr-only`,
                    children: e.label,
                  })
                : c,
            }),
            h = (0, Q.jsx)(j, {
              disabled: w,
              tooltipContent:
                e.tooltipContent != null && e.tooltipVariant == null
                  ? (0, Q.jsx)(`div`, {
                      className: `min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 leading-relaxed`,
                      children: e.tooltipContent,
                    })
                  : e.tooltipContent,
              variant: e.tooltipVariant ?? `rich`,
              tooltipBodyClassName: `max-h-full overflow-hidden`,
              sideOffset: x === `feed` ? 14 : void 0,
              closeOnTriggerClick: !0,
              skipDelayKey: x === `feed` ? e.id : void 0,
              onOpenChange: (t) => {
                (k(t ? e.id : null), t && e.onPreviewOpen?.());
              },
              interactive: e.tooltipInteractive,
              keyboardNavigation: e.tooltipInteractive,
              selectable: e.tooltipInteractive,
              delayDuration: e.tooltipInteractive ? 250 : void 0,
              tooltipMaxWidth:
                e.tooltipVariant == null
                  ? `min(24rem, var(--radix-tooltip-content-available-width), calc(100vw - 16px))`
                  : void 0,
              children: u,
            });
          return (0, Q.jsxs)(
            z,
            {
              className: i(
                `group/home-suggestion-list-item relative`,
                r && `border-b border-default last:border-b-0`,
                !r &&
                  A && [
                    `rounded-2xl text-tertiary`,
                    T.Row,
                    !e.disabled && T.Enabled,
                    !e.disabled && l === e.id && T.Highlighted,
                  ],
                e.hidden && `invisible`,
              ),
              disableAnimations: y,
              index:
                (_ ??
                  (x === `feed` || b === `below-composer`
                    ? `top-to-bottom`
                    : `bottom-to-top`)) === `top-to-bottom`
                  ? t
                  : d.length - t - 1,
              variant: x === `feed` ? `feed` : `list`,
              children: [
                o
                  ? (0, Q.jsxs)(`div`, {
                      className: `relative`,
                      children: [
                        h,
                        (0, Q.jsx)(`div`, {
                          className: i(
                            s,
                            `pointer-events-none relative`,
                            e.disabled && `opacity-40`,
                          ),
                          "data-dismissible": e.onDismiss != null || void 0,
                          "data-composer-mode": A ? n : void 0,
                          inert: e.disabled,
                          children: c,
                        }),
                      ],
                    })
                  : h,
                e.onDismiss == null
                  ? null
                  : (0, Q.jsx)(a, {
                      className: `pointer-events-none absolute end-1 top-1/2 -translate-y-1/2 opacity-0 group-focus-within/home-suggestion-list-item:pointer-events-auto group-focus-within/home-suggestion-list-item:opacity-100 group-hover/home-suggestion-list-item:pointer-events-auto group-hover/home-suggestion-list-item:opacity-100`,
                      "aria-label":
                        e.dismissLabel ??
                        C.formatMessage({
                          id: `home.taskSuggestions.dismiss`,
                          defaultMessage: `Dismiss suggestion`,
                          description: `Accessible label for the X button on one suggested task below the Home composer. It removes only this suggestion without starting the task or changing the draft.`,
                        }),
                      color: `ghostTertiary`,
                      disabled: e.disabled,
                      size: A ? `composerAuxiliary` : `compact`,
                      radius: `large`,
                      uniform: !0,
                      onClick: e.onDismiss,
                      onMouseDown: W,
                      children: (0, Q.jsx)(m, {}),
                    }),
              ],
            },
            e.id,
          );
        }),
        (t[29] = n),
        (t[30] = y),
        (t[31] = l),
        (t[32] = M),
        (t[33] = C),
        (t[34] = A),
        (t[35] = w),
        (t[36] = d.length),
        (t[37] = f),
        (t[38] = p),
        (t[39] = O),
        (t[40] = b),
        (t[41] = _),
        (t[42] = x),
        (t[43] = e))
      : (e = t[43]),
      (I = d.map(e)),
      (t[14] = n),
      (t[15] = y),
      (t[16] = l),
      (t[17] = M),
      (t[18] = C),
      (t[19] = A),
      (t[20] = w),
      (t[21] = d),
      (t[22] = f),
      (t[23] = p),
      (t[24] = O),
      (t[25] = b),
      (t[26] = _),
      (t[27] = x),
      (t[28] = I));
  } else I = t[28];
  let L;
  t[44] !== E || t[45] !== I
    ? ((L = (0, Q.jsx)(E, { children: I })),
      (t[44] = E),
      (t[45] = I),
      (t[46] = L))
    : (L = t[46]);
  let R;
  return (
    t[47] !== w || t[48] !== f || t[49] !== N || t[50] !== P || t[51] !== L
      ? ((R = (0, Q.jsxs)(`div`, {
          className: N,
          "data-home-suggestion-group": f,
          inert: w,
          children: [P, L],
        })),
        (t[47] = w),
        (t[48] = f),
        (t[49] = N),
        (t[50] = P),
        (t[51] = L),
        (t[52] = R))
      : (R = t[52]),
    R
  );
}
function W(e) {
  return e.preventDefault();
}
function G(e) {
  return e.preventDefault();
}
function K(e) {
  return e.preventDefault();
}
function q(e) {
  return e.listAppearance === `divided`;
}
function J(e) {
  return e.listAppearance === `divided`;
}
function Y(e) {
  e.ctrlKey || e.preventDefault();
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = y()),
      f(),
      s(),
      _(),
      (Z = h()),
      o(),
      w(),
      P(),
      c(),
      b(),
      R(),
      H(),
      E(),
      (Q = g()));
  }))();
}
export { j as a, H as i, $ as n, P as o, z as r, U as t };
//# sourceMappingURL=home-suggestion-list-1430a2a96a06.js.map
