import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Dan as t,
  Ean as n,
  Hcn as r,
  Oan as i,
  Oin as a,
  Rin as ee,
  Tan as te,
  Ucn as o,
  cfn as s,
  eln as c,
  kan as l,
} from "./app-shared-122c56612a72.js";
import { n as u, t as ne } from "./learning-block-katex-c3eca68090f3.js";
import {
  a as re,
  d,
  g as f,
  i as p,
  n as ie,
  u as m,
} from "./format-number-input-b026fe0339b2.js";
import { n as ae, t as oe } from "./input-selector.module-8f2e4339193c.js";
var h,
  g,
  _,
  v,
  y,
  se,
  b,
  ce,
  x,
  S,
  le,
  ue,
  de,
  fe,
  pe,
  me,
  he,
  C,
  ge,
  _e,
  ve,
  ye;
function be() {
  return (be = e(() => {
    (l(),
      o(),
      (h = s()),
      a(),
      p(),
      u(),
      d(),
      oe(),
      (g = c()),
      (_ = (e, t, n) => Math.min(Math.max(e, t), n)),
      (v =
        /[+\-−]?(?:\p{Nd}+(?:[.,\u066b\u066c\u00a0\u202f]\p{Nd}+)*|[.,\u066b]\p{Nd}+)(?:e[+\-−]?\p{Nd}+)?/iu),
      (y = (e, t, n, r) => {
        if (!Number.isFinite(e)) return t;
        let i = _(e, t, n),
          a = t + Math.round((i - t) / r) * r,
          ee = m(r),
          te = f(a, Math.max(1, ee));
        return _(te, t, n);
      }),
      (se = (e, { max: t, min: n, normalizeCommittedValue: r, step: i }) =>
        r ? r(e) : y(e, n, t, i)),
      (b = (e, t, n) => {
        let r = n(e, t);
        return r.match(v)?.[0] ?? r;
      }),
      (ce = (e, t, n, r) => Math.max(b(e, n, r).length, b(t, n, r).length)),
      (x = 1),
      (S = 4),
      (le = 12),
      (ue = (e, t) => e > t + x),
      (de = ({
        availableWidth: e,
        labelWidth: t,
        minSliderWidthPx: n = 96,
        unitWidth: r,
        valueWidth: i,
      }) => {
        let a = 2 + Number(i > 0) + Number(r > 0);
        return t + i + r + (a - 1) * le + n > e + x;
      }),
      (fe = (e) => Math.ceil(e.getBoundingClientRect().width)),
      (pe = ({ boundary: e, menuHeight: t, trigger: n }) => {
        let r = e.bottom - n.bottom - S;
        if (t <= r) return `below`;
        let i = n.top - e.top - S;
        return t <= i || i > r ? `above` : `below`;
      }),
      (me = ({ clippingAncestors: e, viewport: t }) =>
        e.reduce(
          (e, t) => ({
            bottom: Math.min(e.bottom, t.bottom),
            top: Math.max(e.top, t.top),
          }),
          t,
        )),
      (he = (e) => {
        let t = [],
          n = e.parentElement;
        for (; n; )
          (window.getComputedStyle(n).overflowY !== `visible` && t.push(n),
            (n = n.parentElement));
        return t;
      }),
      (C = (e) => e),
      (ge = (0, h.createContext)({ isNativeSlider: !1 })),
      (_e = () =>
        (0, g.jsx)(`svg`, {
          "aria-hidden": !0,
          className: `h-4 w-4 flex-none`,
          fill: `none`,
          viewBox: `0 0 16 16`,
          children: (0, g.jsx)(`path`, {
            d: `m5 6 3-3 3 3M5 10l3 3 3-3`,
            stroke: `currentColor`,
            strokeLinecap: `round`,
            strokeLinejoin: `round`,
            strokeWidth: `1.5`,
          }),
        })),
      (ve = (e, t) =>
        !e || t === `text`
          ? !1
          : t === `katex` || /\\/.test(e)
            ? !0
            : /^[A-Za-zθμσλπΔ](?:[_^][A-Za-z0-9{}]+)?$/.test(e)),
      (ye = ({
        min: e,
        max: a,
        step: o,
        value: s,
        displayValue: c,
        onChange: l,
        onActiveChange: u,
        disabled: d,
        options: f,
        optionLabelFormat: p = `text`,
        sliderStyle: m = `continuous`,
        ariaLabel: oe,
        ariaValueText: v,
        variable: x,
        variableBold: S,
        variableFormat: le,
        unit: C,
        formatValueForInput: ye,
        parseInputValue: be,
        normalizeCommittedValue: xe,
        minSliderWidthPx: Se,
        showValueInput: Ce = !0,
        valueClassName: we,
        groupVariableWidthCh: Te,
        groupVariableWidthPx: w,
        groupUnitWidthCh: T,
        groupValueWidthCh: E,
      }) => {
        "use forget";
        let {
            isNativeSlider: D,
            onSliderInteractionEnd: Ee,
            onSliderInteractionStart: De,
          } = (0, h.useContext)(ge),
          O = ee(),
          k = ye ?? ((e, t) => ie(O, e, t)),
          Oe = be ?? ((e) => re(O, e)),
          A = y(s, e, a, o),
          j = Number.isFinite(c)
            ? c
            : !f && Number.isFinite(s)
              ? _(s, e, a)
              : A,
          [ke, M] = (0, h.useState)(() => b(j, o, k)),
          [Ae, N] = (0, h.useState)(!1),
          P = (0, h.useRef)(!1),
          F = (0, h.useRef)(!1),
          je = (0, h.useRef)(!1),
          Me = (0, h.useRef)(null),
          Ne = (0, h.useRef)(null),
          I = (0, h.useRef)(null),
          L = (0, h.useRef)(null),
          Pe = (0, h.useRef)(null),
          Fe = (0, h.useRef)(null),
          R = (0, h.useRef)(null),
          z = (0, h.useRef)(null),
          B = (0, h.useRef)(!1),
          [V, Ie] = (0, h.useState)(!1),
          [H, Le] = (0, h.useState)(!1),
          [U, W] = (0, h.useState)(!1),
          [Re, ze] = (0, h.useState)(D ? `above` : `below`),
          G = (e = `blur`) => {
            (e === `blur` && je.current) ||
              (F.current && ((F.current = !1), u?.(!1), Ee?.()));
          },
          Be = () => {
            F.current || ((F.current = !0), u?.(!0), De?.(x));
          },
          Ve = () => {
            ((je.current = !0), Be());
          };
        ((0, h.useEffect)(() => {
          let e = () => {
            ((je.current = !1), G(`pointer-end`));
          };
          return (
            window.addEventListener(`pointerup`, e),
            window.addEventListener(`pointercancel`, e),
            () => {
              (window.removeEventListener(`pointerup`, e),
                window.removeEventListener(`pointercancel`, e));
            }
          );
        }, [u, Ee]),
          (0, h.useLayoutEffect)(() => {
            let e = Pe.current,
              t = Fe.current;
            if (!f || !e || !t) {
              Ie(!1);
              return;
            }
            let n = () => {
              let n = e.clientWidth,
                r = ue(t.scrollWidth, n);
              Ie((e) => (e === r ? e : r));
            };
            n();
            let r = typeof document > `u` ? void 0 : document.fonts;
            if (
              (r?.addEventListener(`loadingdone`, n),
              typeof ResizeObserver > `u`)
            )
              return () => r?.removeEventListener(`loadingdone`, n);
            let i = new ResizeObserver(n);
            return (
              i.observe(e),
              i.observe(t),
              () => {
                (r?.removeEventListener(`loadingdone`, n), i.disconnect());
              }
            );
          }, [f, p]),
          (0, h.useEffect)(() => {
            let e = (e) => {
              e.key === `Escape` &&
                B.current &&
                ((B.current = !1), e.preventDefault(), e.stopPropagation());
            };
            return (
              document.addEventListener(`keyup`, e, !0),
              () => document.removeEventListener(`keyup`, e, !0)
            );
          }, []),
          (0, h.useEffect)(() => {
            if (!U) return;
            B.current = !1;
            let e = (e) => {
                let t = e.target;
                t instanceof Node &&
                  (R.current?.contains(t) || z.current?.contains(t) || W(!1));
              },
              t = (e) => {
                e.key === `Escape` &&
                  ((B.current = !0),
                  e.preventDefault(),
                  e.stopPropagation(),
                  W(!1),
                  z.current?.focus());
              };
            return (
              document.addEventListener(`pointerdown`, e),
              document.addEventListener(`keydown`, t, !0),
              () => {
                (document.removeEventListener(`pointerdown`, e),
                  document.removeEventListener(`keydown`, t, !0));
              }
            );
          }, [U]),
          (0, h.useEffect)(() => {
            (!V || d) && W(!1);
          }, [d, V]),
          (0, h.useLayoutEffect)(() => {
            if (!U) {
              ze(D ? `above` : `below`);
              return;
            }
            let e = R.current,
              t = z.current;
            if (!e || !t) return;
            let n = () => {
              ze(
                pe({
                  boundary: me({
                    clippingAncestors: he(t).map((e) =>
                      e.getBoundingClientRect(),
                    ),
                    viewport: { bottom: window.innerHeight, top: 0 },
                  }),
                  menuHeight: e.getBoundingClientRect().height,
                  trigger: t.getBoundingClientRect(),
                }),
              );
            };
            if (
              (n(),
              window.addEventListener(`resize`, n),
              typeof ResizeObserver > `u`)
            )
              return () => window.removeEventListener(`resize`, n);
            let r = new ResizeObserver(n);
            return (
              r.observe(e),
              r.observe(t),
              he(t).forEach((e) => r.observe(e)),
              () => {
                (window.removeEventListener(`resize`, n), r.disconnect());
              }
            );
          }, [U, D]));
        let He = Ae ? ke : b(j, o, k),
          Ue = ce(e, a, o, k),
          We = E ?? Ue,
          K = x,
          Ge = le,
          Ke = S ?? !1,
          qe = K ? K.replace(/[^\w-]+/g, `_`) : `input-selector-value`,
          q =
            oe ??
            (K
              ? O.formatMessage(
                  {
                    id: `learningBlock.inputSelector.valueAriaLabel`,
                    defaultMessage: `{label} value`,
                  },
                  { label: K },
                )
              : void 0),
          Je = ve(K, Ge),
          Ye = f?.find((t) => y(t.value, e, a, o) === A) ?? f?.[0],
          Xe = V
            ? O.formatMessage(
                {
                  id: `learningBlock.inputSelector.overflowMenuAriaLabel`,
                  defaultMessage: `{value}. Show all {label} options`,
                },
                {
                  label:
                    q ??
                    O.formatMessage({
                      id: `learningBlock.inputSelector.selectorAriaLabel`,
                      defaultMessage: `selector`,
                    }),
                  value: Ye?.ariaLabel ?? Ye?.label ?? ``,
                },
              )
            : void 0,
          Ze = (0, h.useId)(),
          J = (e, t) =>
            t === `katex`
              ? (0, g.jsx)(ne, { className: `katex`, latex: e })
              : e,
          Y = (t) => y(t.value, e, a, o),
          Qe = f?.find((e) => Y(e) === A) ?? f?.[0],
          $e = (t) => {
            let n = Oe(t);
            if (!Number.isFinite(n)) {
              M(b(j, o, k));
              return;
            }
            let r = se(n, {
              min: e,
              max: a,
              step: o,
              normalizeCommittedValue: xe,
            });
            (l(r, `input`), M(b(r, o, k)));
          },
          et = (e) => {
            if (e.key === `Enter`) {
              (e.preventDefault(),
                (P.current = !0),
                N(!1),
                $e(ke),
                e.currentTarget.blur());
              return;
            }
            e.key === `Escape` &&
              (e.preventDefault(),
              (P.current = !0),
              N(!1),
              M(b(j, o, k)),
              e.currentTarget.blur());
          },
          tt = K
            ? (0, g.jsx)(`div`, {
                "data-input-selector-variable": !0,
                "data-input-selector-label-layout": H ? `stacked` : `inline`,
                className: r(
                  `text-token-text-primary min-w-0 max-w-full justify-self-start text-sm leading-5 whitespace-normal hyphens-auto [overflow-wrap:anywhere] [&_.katex]:!text-[1em]`,
                  Ke && `font-medium`,
                ),
                children: Je
                  ? (0, g.jsx)(ne, { className: `katex`, latex: K ?? `` })
                  : K,
              })
            : null,
          nt = C
            ? (0, g.jsx)(`div`, {
                ref: L,
                className: `text-token-text-secondary -ms-3 shrink-0 text-xs leading-4 whitespace-nowrap [&_.katex]:text-inherit`,
                children: C,
              })
            : null,
          rt = !!E,
          it = `minmax(max(${We}ch,2rem), max(${We}ch,2rem))`,
          at = !!T,
          X = `minmax(${T ?? 0}ch, ${T ?? 0}ch)`,
          ot =
            !f && at
              ? (nt ?? (0, g.jsx)(`div`, { ref: L, "aria-hidden": !0 }))
              : null,
          st = w ? `${w}px` : Te ? `${Te}ch` : null,
          ct = st ? `minmax(0, min(${st}, 40%))` : `fit-content(40%)`;
        (0, h.useLayoutEffect)(() => {
          let e = Me.current,
            t = Ne.current;
          if (f || !e || !t) {
            Le(!1);
            return;
          }
          let n = () => {
            let n = e.clientWidth;
            if (n === 0) return;
            let r = Math.max(fe(t), w ?? 0),
              i = de({
                availableWidth: n,
                labelWidth: r,
                minSliderWidthPx: Se,
                unitWidth: L.current?.clientWidth ?? 0,
                valueWidth: I.current?.clientWidth ?? 0,
              });
            Le((e) => (e === i ? e : i));
          };
          n();
          let r = typeof document > `u` ? void 0 : document.fonts;
          if (
            (r?.addEventListener(`loadingdone`, n), typeof ResizeObserver > `u`)
          )
            return () => r?.removeEventListener(`loadingdone`, n);
          let i = new ResizeObserver(n);
          return (
            i.observe(e),
            i.observe(t),
            I.current && i.observe(I.current),
            L.current && i.observe(L.current),
            () => {
              (r?.removeEventListener(`loadingdone`, n), i.disconnect());
            }
          );
        }, [T, E, w, Se, f, K, Ce, C]);
        let Z = (e) =>
          R.current
            ?.querySelectorAll(`[data-input-selector-discrete-menu-option]`)
            .item(e)
            .focus();
        (0, h.useEffect)(() => {
          if (!U || !f) return;
          let e = f.findIndex((e) => Y(e) === A);
          Z(Math.max(e, 0));
        }, [U, f, A]);
        let lt = (e, t) => {
            if (f)
              switch (e.key) {
                case `ArrowDown`:
                  (e.preventDefault(), Z((t + 1) % f.length));
                  break;
                case `ArrowUp`:
                  (e.preventDefault(), Z((t - 1 + f.length) % f.length));
                  break;
                case `Home`:
                  (e.preventDefault(), Z(0));
                  break;
                case `End`:
                  (e.preventDefault(), Z(f.length - 1));
              }
          },
          ut = f
            ? (0, g.jsx)(`div`, {
                role: `radiogroup`,
                "aria-label": q,
                className: r(
                  `flex h-6 w-full min-w-0 flex-nowrap gap-0.5 overflow-x-auto overflow-y-hidden rounded-full bg-black/7 p-0.5 dark:bg-white/6`,
                  d && `opacity-40`,
                ),
                children: f.map((e) => {
                  let t = Y(e),
                    n = t === A;
                  return (0, g.jsx)(
                    `button`,
                    {
                      type: `button`,
                      role: `radio`,
                      "aria-checked": n,
                      "aria-label": e.ariaLabel,
                      disabled: d,
                      className: r(
                        `text-token-text-secondary flex h-5 min-w-max flex-1 items-center justify-center rounded-full px-2 text-[13px] leading-5 whitespace-nowrap transition-colors [&_.katex]:!text-[1em]`,
                        n &&
                          `bg-token-bg-primary !text-token-text-primary shadow-sm dark:bg-white dark:!text-black`,
                        !n &&
                          !d &&
                          `hover:text-token-text-primary focus-visible:text-token-text-primary`,
                        !d &&
                          `focus-visible:outline-token-border-heavy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2`,
                      ),
                      onClick: () => l(t, `input`),
                      children: (0, g.jsx)(`span`, {
                        className: `min-w-6`,
                        children: J(e.label, p),
                      }),
                    },
                    e.value,
                  );
                }),
              })
            : null,
          dt = f
            ? (0, g.jsxs)(`div`, {
                "data-input-selector-discrete-rail": !0,
                className: r(
                  `relative h-6 w-full min-w-0`,
                  V && `flex justify-end`,
                ),
                children: [
                  V && Qe
                    ? (0, g.jsxs)(g.Fragment, {
                        children: [
                          (0, g.jsxs)(`button`, {
                            type: `button`,
                            "aria-controls": Ze,
                            "aria-expanded": U,
                            "aria-haspopup": `listbox`,
                            "aria-label": Xe,
                            disabled: d,
                            "data-input-selector-discrete-menu-trigger": !0,
                            ref: z,
                            className: r(
                              `text-token-text-primary flex h-6 max-w-full min-w-0 items-center gap-1 overflow-hidden rounded-full px-2 text-[15px] leading-5 whitespace-nowrap transition-colors [&_.katex]:!text-[1em]`,
                              !d &&
                                `hover:bg-black/5 focus-visible:bg-black/7 focus-visible:outline-token-border-heavy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 dark:hover:bg-white/7 dark:focus-visible:bg-white/10`,
                            ),
                            onClick: () => W((e) => !e),
                            children: [
                              (0, g.jsx)(`span`, {
                                className: `min-w-0 truncate`,
                                children: J(Qe.label, p),
                              }),
                              (0, g.jsx)(_e, {}),
                            ],
                          }),
                          U
                            ? (0, g.jsx)(`div`, {
                                ref: R,
                                "aria-label": q,
                                className: r(
                                  `border-token-border-default bg-token-bg-primary text-token-text-primary absolute end-0 z-50 flex min-w-max flex-col gap-0.5 overflow-hidden rounded-lg border p-1 shadow-lg`,
                                  Re === `above`
                                    ? `bottom-full mb-1`
                                    : `top-full mt-1`,
                                ),
                                id: Ze,
                                role: `listbox`,
                                children: f.map((e, t) => {
                                  let n = Y(e),
                                    i = n === A;
                                  return (0, g.jsx)(
                                    `button`,
                                    {
                                      type: `button`,
                                      "aria-selected": i,
                                      "data-input-selector-discrete-menu-option":
                                        !0,
                                      role: `option`,
                                      className: r(
                                        `flex min-w-full cursor-pointer items-center rounded-md px-2 py-1.5 text-start text-[15px] leading-5 whitespace-nowrap outline-none [&_.katex]:!text-[1em]`,
                                        i &&
                                          `bg-black/7 font-medium dark:bg-white/10`,
                                        !i &&
                                          `hover:bg-black/7 focus-visible:bg-black/7 dark:hover:bg-white/10 dark:focus-visible:bg-white/10`,
                                      ),
                                      onClick: () => {
                                        (l(n, `input`),
                                          W(!1),
                                          z.current?.focus());
                                      },
                                      onKeyDown: (e) => lt(e, t),
                                      children: J(e.label, p),
                                    },
                                    e.value,
                                  );
                                }),
                              })
                            : null,
                        ],
                      })
                    : ut,
                  (0, g.jsx)(`div`, {
                    ref: Fe,
                    "aria-hidden": !0,
                    "data-input-selector-overflow-measure": !0,
                    className: `pointer-events-none absolute inset-x-0 top-0 h-6 overflow-hidden opacity-0`,
                    children: (0, g.jsx)(`div`, {
                      className: `flex h-6 w-max min-w-max gap-0.5 p-0.5`,
                      children: f.map((e) =>
                        (0, g.jsx)(
                          `span`,
                          {
                            className: `flex h-5 min-w-max flex-none items-center justify-center rounded-full px-2 text-[13px] leading-5 whitespace-nowrap [&_.katex]:!text-[1em]`,
                            children: (0, g.jsx)(`span`, {
                              className: `min-w-6`,
                              children: J(e.label, p),
                            }),
                          },
                          e.value,
                        ),
                      ),
                    }),
                  }),
                ],
              })
            : null,
          ft =
            K &&
            !f &&
            Ce &&
            (0, g.jsx)(`div`, {
              ref: I,
              className: r(
                `text-token-text-primary grid h-5 min-w-8 grid-cols-1 grid-rows-1 rounded-md px-1.5 text-end text-[11px] leading-none whitespace-nowrap after:invisible after:font-mono after:whitespace-pre after:content-[attr(data-value)] after:[grid-area:1/1]`,
                we,
                !d &&
                  `transition-colors focus-within:bg-black/7 hover:bg-black/5 dark:focus-within:bg-white/10 dark:hover:bg-white/7`,
              ),
              "data-value": `0`.repeat(We),
              children: (0, g.jsx)(`input`, {
                "aria-label": q,
                className: `relative h-full min-w-[4ch] border-none bg-transparent p-0 text-end text-[11px] leading-none whitespace-nowrap shadow-[none] outline-none [grid-area:1/1] focus:outline-none`,
                disabled: d,
                inputMode: `decimal`,
                name: qe,
                size: 1,
                type: `text`,
                value: He,
                onBlur: () => {
                  if (P.current) {
                    P.current = !1;
                    return;
                  }
                  (N(!1), $e(ke));
                },
                onChange: (e) => M(e.currentTarget.value),
                onFocus: () => {
                  (N(!0), M(b(j, o, k)));
                },
                onKeyDown: et,
              }),
            }),
          Q = [];
        H
          ? (K && Q.push(`minmax(0, 1fr)`), ft && Q.push(it), ot && Q.push(X))
          : (K && Q.push(ct),
            ft && Q.push(it),
            ot && Q.push(X),
            Q.push(`minmax(0, 1fr)`));
        let $ = [];
        (K && $.push(ct),
          rt && $.push(it),
          at && $.push(X),
          $.push(`minmax(0, 1fr)`));
        let pt = `${$.length} / ${$.length + 1}`,
          mt = K ? `2 / -1` : `1 / -1`,
          ht =
            Number.isFinite(e) &&
            Number.isFinite(a) &&
            Number.isFinite(o) &&
            o > 0 &&
            a >= e
              ? Math.max(0, Math.round((a - e) / o))
              : 0,
          gt = Math.min(ht + 1, 12),
          _t =
            m === `stepped` && ht > 0
              ? Array.from({ length: gt }, (e, t) => t)
              : [],
          vt = m === `stepped` ? `h-6 w-6` : `h-5 w-5`,
          yt = `relative flex h-6 w-full min-w-0 flex-1 items-center rounded-full bg-[rgba(0,0,0,0.04)] dark:bg-[rgba(255,255,255,0.06)]`,
          bt =
            _t.length > 0
              ? (0, g.jsx)(`div`, {
                  "aria-hidden": !0,
                  "data-input-selector-rendered-marker-count": _t.length,
                  className: `pointer-events-none absolute inset-x-4 top-1/2 z-0 flex -translate-y-1/2 justify-between`,
                  children: _t.map((e) =>
                    (0, g.jsx)(
                      `span`,
                      {
                        "data-input-selector-step-marker": !0,
                        className: `h-[3px] w-[3px] rounded-full bg-black/20 dark:bg-white/20`,
                      },
                      e,
                    ),
                  ),
                })
              : null,
          xt = D
            ? (0, g.jsxs)(`div`, {
                "data-input-selector-slider": !0,
                "data-input-selector-slider-style": m,
                className: r(yt, d && `opacity-40`),
                children: [
                  bt,
                  (0, g.jsx)(`input`, {
                    "aria-label": q,
                    "aria-valuetext": v ?? k(j, o),
                    type: `range`,
                    className: r(
                      ae.inputSelector,
                      m === `stepped` && ae.inputSelectorStepped,
                      `text-token-text-primary relative z-10 flex w-full min-w-0 flex-1 items-center`,
                    ),
                    disabled: d,
                    max: a,
                    min: e,
                    step: o,
                    value: A,
                    onBlur: () => G(`blur`),
                    onChange: (t) => {
                      (Be(),
                        l(y(t.currentTarget.valueAsNumber, e, a, o), `slider`));
                    },
                    onPointerDown: Ve,
                  }),
                ],
              })
            : (0, g.jsxs)(te, {
                "data-input-selector-slider": !0,
                "data-input-selector-slider-style": m,
                className: r(yt, `touch-pan-y`, d && `opacity-40`),
                disabled: d,
                max: a,
                min: e,
                onBlurCapture: () => G(`blur`),
                onPointerDownCapture: Ve,
                step: o,
                value: [A],
                onValueChange: (t) => {
                  (Be(), l(y(t[0], e, a, o), `slider`));
                },
                children: [
                  (0, g.jsx)(i, {
                    className: `absolute inset-0 rounded-full`,
                    children: (0, g.jsx)(n, {
                      className: `absolute inset-y-0 rounded-full bg-transparent`,
                    }),
                  }),
                  bt,
                  (0, g.jsx)(t, {
                    "aria-label": q,
                    "aria-valuetext": v ?? k(j, o),
                    className: r(
                      `border-token-border-default bg-token-bg-primary hover:border-token-border-heavy relative block cursor-pointer rounded-full border shadow-sm transition-transform after:absolute after:-inset-1 after:content-[''] hover:scale-105 focus-visible:outline-token-border-heavy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-none dark:bg-white`,
                      vt,
                    ),
                  }),
                ],
              });
        return f
          ? (0, g.jsxs)(`div`, {
              className: `grid h-full min-w-0 items-center gap-x-3`,
              style: { gridTemplateColumns: $.join(` `) },
              children: [
                tt,
                !V && rt ? (0, g.jsx)(`div`, { "aria-hidden": !0 }) : null,
                !V && at ? (0, g.jsx)(`div`, { "aria-hidden": !0 }) : null,
                (0, g.jsx)(`div`, {
                  className: `h-full min-w-0`,
                  style: { gridColumn: V ? mt : pt, gridRow: 1 },
                  children: dt,
                }),
                (0, g.jsx)(`div`, {
                  ref: Pe,
                  "aria-hidden": !0,
                  "data-input-selector-discrete-width-measure": !0,
                  className: `pointer-events-none h-0 min-w-0 opacity-0`,
                  style: { gridColumn: pt, gridRow: 1 },
                }),
              ],
            })
          : (0, g.jsxs)(`div`, {
              ref: Me,
              className: r(
                `relative grid min-w-0 items-center gap-x-3`,
                H && `gap-y-2`,
              ),
              style: { gridTemplateColumns: Q.join(` `) },
              children: [
                tt,
                ft,
                ot,
                (0, g.jsx)(`div`, {
                  className: `min-w-0`,
                  style: H ? { gridColumn: `1 / -1` } : void 0,
                  children: xt,
                }),
                K
                  ? (0, g.jsx)(`div`, {
                      ref: Ne,
                      "aria-hidden": !0,
                      "data-input-selector-label-measure": !0,
                      className: r(
                        `pointer-events-none absolute inset-0 h-0 w-max max-w-none overflow-hidden text-sm leading-5 whitespace-nowrap opacity-0 [&_.katex]:!text-[1em]`,
                        Ke && `font-medium`,
                      ),
                      children: Je
                        ? (0, g.jsx)(ne, { className: `katex`, latex: K ?? `` })
                        : K,
                    })
                  : null,
              ],
            });
      }));
  }))();
}
export { fe as a, b as i, ge as n, be as o, C as r, ye as t };
//# sourceMappingURL=input-selector-0899bf1ff342.js.map
