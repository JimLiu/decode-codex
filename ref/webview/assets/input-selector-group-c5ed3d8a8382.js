import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Dan as t,
  Ean as n,
  Hcn as r,
  Oan as i,
  Oin as a,
  Rin as o,
  Tan as s,
  Ucn as c,
  cfn as l,
  eln as u,
  kan as d,
} from "./app-shared-122c56612a72.js";
import { n as ee, s as f } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { n as p, t as te } from "./learning-block-katex-c3eca68090f3.js";
import { d as m, g as h, u as g } from "./format-number-input-b026fe0339b2.js";
import { n as ne, t as _ } from "./input-selector.module-8f2e4339193c.js";
var v,
  y,
  b,
  x,
  S,
  C,
  re,
  ie,
  w,
  ae,
  oe,
  se,
  T,
  E,
  ce,
  le,
  ue,
  de,
  fe,
  D,
  pe,
  me,
  he,
  ge,
  _e;
function O() {
  return (O = e(() => {
    (d(),
      c(),
      (v = l()),
      a(),
      p(),
      m(),
      _(),
      (y = u()),
      (b = (e, t, n) => Math.min(Math.max(e, t), n)),
      (x = (e) => Math.max(1, g(e))),
      (S = /[-+]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[-+]?\d+)?/i),
      (C = (e, t, n, r) => {
        if (!Number.isFinite(e)) return t;
        let i = b(e, t, n),
          a = t + Math.round((i - t) / r) * r,
          o = g(r),
          s = h(a, Math.max(1, o));
        return b(s, t, n);
      }),
      (re = (e, { max: t, min: n, normalizeCommittedValue: r, step: i }) =>
        r ? r(e) : C(e, n, t, i)),
      (ie = (e, t) => (Number.isFinite(e) ? e.toFixed(x(t)) : ``)),
      (w = (e, t, n) => {
        let r = n(e, t);
        return r.match(S)?.[0] ?? r;
      }),
      (ae = (e) => {
        let t = e.trim();
        return t === `` || t === `-` || t === `.` ? e : (t.match(S)?.[0] ?? e);
      }),
      (oe = (e, t, n, r) => Math.max(w(e, n, r).length, w(t, n, r).length)),
      (se = 1),
      (T = 4),
      (E = 12),
      (ce = (e, t) => e > t + se),
      (le = ({
        availableWidth: e,
        labelWidth: t,
        minSliderWidthPx: n = 96,
        unitWidth: r,
        valueWidth: i,
      }) => {
        let a = 2 + Number(i > 0) + Number(r > 0);
        return t + i + r + (a - 1) * E + n > e + se;
      }),
      (ue = ({ boundary: e, menuHeight: t, trigger: n }) => {
        let r = e.bottom - n.bottom - T;
        if (t <= r) return `below`;
        let i = n.top - e.top - T;
        return t <= i || i > r ? `above` : `below`;
      }),
      (de = ({ clippingAncestors: e, viewport: t }) =>
        e.reduce(
          (e, t) => ({
            bottom: Math.min(e.bottom, t.bottom),
            top: Math.max(e.top, t.top),
          }),
          t,
        )),
      (fe = (e) => {
        let t = [],
          n = e.parentElement;
        for (; n; )
          (window.getComputedStyle(n).overflowY !== `visible` && t.push(n),
            (n = n.parentElement));
        return t;
      }),
      (D = (e) => e),
      (pe = (e, t, n) => {
        let r = e.displayValues ??
          e.ariaValueTexts ?? [w(e.values[0], t, n), w(e.values[1], t, n)];
        return `(${r[0]}, ${r[1]})`;
      }),
      (me = (0, v.createContext)({ isNativeSlider: !1 })),
      (he = () =>
        (0, y.jsx)(`svg`, {
          "aria-hidden": !0,
          className: `h-4 w-4 flex-none`,
          fill: `none`,
          viewBox: `0 0 16 16`,
          children: (0, y.jsx)(`path`, {
            d: `m5 6 3-3 3 3M5 10l3 3 3-3`,
            stroke: `currentColor`,
            strokeLinecap: `round`,
            strokeLinejoin: `round`,
            strokeWidth: `1.5`,
          }),
        })),
      (ge = (e, t) =>
        !e || t === `text`
          ? !1
          : t === `katex` || /\\/.test(e)
            ? !0
            : /^[A-Za-zθμσλπΔ](?:[_^][A-Za-z0-9{}]+)?$/.test(e)),
      (_e = ({
        min: e,
        max: a,
        step: c,
        value: l,
        displayValue: u,
        onChange: d,
        onActiveChange: ee,
        disabled: f,
        options: p,
        optionLabelFormat: m = `text`,
        sliderStyle: h = `continuous`,
        ariaLabel: g,
        ariaValueText: _,
        variable: b,
        variableBold: x,
        variableFormat: S,
        inlineUnit: se,
        unit: T,
        formatValueForInput: E = ie,
        parseInputValue: D,
        normalizeCommittedValue: _e,
        minSliderWidthPx: O,
        showValueInput: k = !0,
        range: A,
        valueClassName: ve,
        groupVariableWidthCh: j,
        groupVariableWidthPx: M,
        groupUnitWidthCh: N,
        groupValueWidthCh: P,
      }) => {
        "use forget";
        let {
            isNativeSlider: F,
            onSliderInteractionEnd: I,
            onSliderInteractionStart: ye,
          } = (0, v.useContext)(me),
          be = o(),
          xe = D ?? Number.parseFloat,
          L = C(l, e, a, c),
          R = Number.isFinite(u) ? u : L,
          [Se, z] = (0, v.useState)(() => w(R, c, E)),
          [Ce, B] = (0, v.useState)(!1),
          we = (0, v.useRef)(!1),
          V = (0, v.useRef)(!1),
          Te = (0, v.useRef)(!1),
          Ee = (0, v.useRef)(null),
          De = (0, v.useRef)(null),
          Oe = (0, v.useRef)(null),
          H = (0, v.useRef)(null),
          ke = (0, v.useRef)(null),
          Ae = (0, v.useRef)(null),
          je = (0, v.useRef)(null),
          U = (0, v.useRef)(null),
          W = (0, v.useRef)(!1),
          [G, Me] = (0, v.useState)(!1),
          [K, Ne] = (0, v.useState)(!1),
          [q, J] = (0, v.useState)(!1),
          [Pe, Fe] = (0, v.useState)(F ? `above` : `below`),
          Ie = (e = `blur`) => {
            (e === `blur` && Te.current) ||
              (V.current && ((V.current = !1), ee?.(!1), I?.()));
          },
          Le = () => {
            V.current || ((V.current = !0), ee?.(!0), ye?.(b));
          },
          Re = () => {
            ((Te.current = !0), Le());
          };
        ((0, v.useEffect)(() => {
          let e = () => {
            ((Te.current = !1), Ie(`pointer-end`));
          };
          return (
            window.addEventListener(`pointerup`, e),
            window.addEventListener(`pointercancel`, e),
            () => {
              (window.removeEventListener(`pointerup`, e),
                window.removeEventListener(`pointercancel`, e));
            }
          );
        }, [ee, I]),
          (0, v.useLayoutEffect)(() => {
            let e = ke.current,
              t = Ae.current;
            if (!p || !e || !t) {
              Me(!1);
              return;
            }
            let n = () => {
              let n = e.clientWidth,
                r = ce(t.scrollWidth, n);
              Me((e) => (e === r ? e : r));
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
          }, [p, m]),
          (0, v.useEffect)(() => {
            let e = (e) => {
              e.key === `Escape` &&
                W.current &&
                ((W.current = !1), e.preventDefault(), e.stopPropagation());
            };
            return (
              document.addEventListener(`keyup`, e, !0),
              () => document.removeEventListener(`keyup`, e, !0)
            );
          }, []),
          (0, v.useEffect)(() => {
            if (!q) return;
            W.current = !1;
            let e = (e) => {
                let t = e.target;
                t instanceof Node &&
                  (je.current?.contains(t) || U.current?.contains(t) || J(!1));
              },
              t = (e) => {
                e.key === `Escape` &&
                  ((W.current = !0),
                  e.preventDefault(),
                  e.stopPropagation(),
                  J(!1),
                  U.current?.focus());
              };
            return (
              document.addEventListener(`pointerdown`, e),
              document.addEventListener(`keydown`, t, !0),
              () => {
                (document.removeEventListener(`pointerdown`, e),
                  document.removeEventListener(`keydown`, t, !0));
              }
            );
          }, [q]),
          (0, v.useEffect)(() => {
            (!G || f) && J(!1);
          }, [f, G]),
          (0, v.useLayoutEffect)(() => {
            if (!q) {
              Fe(F ? `above` : `below`);
              return;
            }
            let e = je.current,
              t = U.current;
            if (!e || !t) return;
            let n = () => {
              Fe(
                ue({
                  boundary: de({
                    clippingAncestors: fe(t).map((e) =>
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
              fe(t).forEach((e) => r.observe(e)),
              () => {
                (window.removeEventListener(`resize`, n), r.disconnect());
              }
            );
          }, [q, F]));
        let ze = Ce ? Se : w(R, c, E),
          Be = oe(e, a, c, E),
          Ve = A ? pe(A, c, E) : void 0,
          He = A ? Be * 2 + 2 : Be,
          Ue = P ?? He,
          We = O ?? 96,
          Y = b,
          Ge = S,
          Ke = x ?? !1,
          qe = Y ? Y.replace(/[^\w-]+/g, `_`) : `input-selector-value`,
          X =
            g ??
            (Y
              ? be.formatMessage(
                  {
                    id: `learningBlock.inputSelector.valueAriaLabel`,
                    defaultMessage: `{label} value`,
                  },
                  { label: Y },
                )
              : void 0),
          Je = ge(Y, Ge),
          Ye = p?.find((t) => C(t.value, e, a, c) === L) ?? p?.[0],
          Xe = G
            ? be.formatMessage(
                {
                  id: `learningBlock.inputSelector.overflowMenuAriaLabel`,
                  defaultMessage: `{value}. Show all {label} options`,
                },
                {
                  label:
                    X ??
                    be.formatMessage({
                      id: `learningBlock.inputSelector.selectorAriaLabel`,
                      defaultMessage: `selector`,
                    }),
                  value: Ye?.ariaLabel ?? Ye?.label ?? ``,
                },
              )
            : void 0,
          Ze = (0, v.useId)(),
          Qe = (e, t) =>
            t === `katex`
              ? (0, y.jsx)(te, { className: `katex`, latex: e })
              : e,
          $e = (t) => C(t.value, e, a, c),
          et = p?.find((e) => $e(e) === L) ?? p?.[0],
          tt = (t) => {
            let n = xe(t);
            if (!Number.isFinite(n)) {
              z(w(R, c, E));
              return;
            }
            let r = re(n, {
              min: e,
              max: a,
              step: c,
              normalizeCommittedValue: _e,
            });
            (d(r, `input`), z(w(r, c, E)));
          },
          nt = (e) => {
            if (e.key === `Enter`) {
              (e.preventDefault(),
                (we.current = !0),
                B(!1),
                tt(Se),
                e.currentTarget.blur());
              return;
            }
            e.key === `Escape` &&
              (e.preventDefault(),
              (we.current = !0),
              B(!1),
              z(w(L, c, E)),
              e.currentTarget.blur());
          },
          rt = Y
            ? (0, y.jsx)(`div`, {
                "data-input-selector-variable": !0,
                "data-input-selector-label-layout": K ? `stacked` : `inline`,
                className: r(
                  `text-token-text-primary min-w-0 max-w-full justify-self-start text-sm leading-5 whitespace-normal hyphens-auto [overflow-wrap:anywhere] [&_.katex]:!text-[1em]`,
                  Ke && `font-medium`,
                ),
                children: Je
                  ? (0, y.jsx)(te, { className: `katex`, latex: Y ?? `` })
                  : Y,
              })
            : null,
          it = !!(se && T && !A),
          at =
            T && !it
              ? (0, y.jsx)(`div`, {
                  ref: H,
                  className: `text-token-text-secondary shrink-0 text-xs leading-4 whitespace-nowrap [&_.katex]:text-inherit`,
                  children: T,
                })
              : null,
          ot = !!P,
          st = `minmax(max(${Ue}ch,2rem), max(${Ue}ch,2rem))`,
          ct = !!N,
          lt = `minmax(${N ?? 0}ch, ${N ?? 0}ch)`,
          ut =
            !p && ct
              ? (at ?? (0, y.jsx)(`div`, { ref: H, "aria-hidden": !0 }))
              : null,
          dt = M ? `${M}px` : j ? `${j}ch` : null,
          ft = dt ? `minmax(0, min(${dt}, 40%))` : `fit-content(40%)`;
        (0, v.useLayoutEffect)(() => {
          let e = Ee.current,
            t = De.current;
          if (p || !e || !t) {
            Ne(!1);
            return;
          }
          let n = () => {
            let n = e.clientWidth;
            if (n === 0) return;
            let r = Math.max(t.scrollWidth, M ?? 0),
              i = le({
                availableWidth: n,
                labelWidth: r,
                minSliderWidthPx: We,
                unitWidth: H.current?.clientWidth ?? 0,
                valueWidth: Oe.current?.clientWidth ?? 0,
              });
            Ne((e) => (e === i ? e : i));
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
            Oe.current && i.observe(Oe.current),
            H.current && i.observe(H.current),
            () => {
              (r?.removeEventListener(`loadingdone`, n), i.disconnect());
            }
          );
        }, [N, P, M, p, We, Y, k, T]);
        let Z = (e) =>
          je.current
            ?.querySelectorAll(`[data-input-selector-discrete-menu-option]`)
            .item(e)
            .focus();
        (0, v.useEffect)(() => {
          if (!q || !p) return;
          let e = p.findIndex((e) => $e(e) === L);
          Z(Math.max(e, 0));
        }, [q, p, L]);
        let pt = (e, t) => {
            if (p)
              switch (e.key) {
                case `ArrowDown`:
                  (e.preventDefault(), Z((t + 1) % p.length));
                  break;
                case `ArrowUp`:
                  (e.preventDefault(), Z((t - 1 + p.length) % p.length));
                  break;
                case `Home`:
                  (e.preventDefault(), Z(0));
                  break;
                case `End`:
                  (e.preventDefault(), Z(p.length - 1));
              }
          },
          mt = p
            ? (0, y.jsx)(`div`, {
                role: `radiogroup`,
                "aria-label": X,
                className: r(
                  `flex h-6 w-full min-w-0 flex-nowrap gap-0.5 overflow-x-auto overflow-y-hidden rounded-full bg-black/7 p-0.5 dark:bg-white/6`,
                  f && `opacity-40`,
                ),
                children: p.map((e) => {
                  let t = $e(e),
                    n = t === L;
                  return (0, y.jsx)(
                    `button`,
                    {
                      type: `button`,
                      role: `radio`,
                      "aria-checked": n,
                      "aria-label": e.ariaLabel,
                      disabled: f,
                      className: r(
                        `text-token-text-secondary flex h-5 min-w-max flex-1 items-center justify-center rounded-full px-2 text-[13px] leading-5 whitespace-nowrap transition-colors [&_.katex]:!text-[1em]`,
                        n &&
                          `bg-token-bg-primary !text-token-text-primary shadow-sm dark:bg-white dark:!text-black`,
                        !n &&
                          !f &&
                          `hover:text-token-text-primary focus-visible:text-token-text-primary`,
                        !f &&
                          `focus-visible:outline-token-border-heavy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2`,
                      ),
                      onClick: () => d(t, `input`),
                      children: (0, y.jsx)(`span`, {
                        className: `min-w-6`,
                        children: Qe(e.label, m),
                      }),
                    },
                    e.value,
                  );
                }),
              })
            : null,
          ht = p
            ? (0, y.jsxs)(`div`, {
                "data-input-selector-discrete-rail": !0,
                className: r(
                  `relative h-6 w-full min-w-0`,
                  G && `flex justify-end`,
                ),
                children: [
                  G && et
                    ? (0, y.jsxs)(y.Fragment, {
                        children: [
                          (0, y.jsxs)(`button`, {
                            type: `button`,
                            "aria-controls": Ze,
                            "aria-expanded": q,
                            "aria-haspopup": `listbox`,
                            "aria-label": Xe,
                            disabled: f,
                            "data-input-selector-discrete-menu-trigger": !0,
                            ref: U,
                            className: r(
                              `text-token-text-primary flex h-6 max-w-full min-w-0 items-center gap-1 overflow-hidden rounded-full px-2 text-[15px] leading-5 whitespace-nowrap transition-colors [&_.katex]:!text-[1em]`,
                              !f &&
                                `hover:bg-black/5 focus-visible:bg-black/7 focus-visible:outline-token-border-heavy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 dark:hover:bg-white/7 dark:focus-visible:bg-white/10`,
                            ),
                            onClick: () => J((e) => !e),
                            children: [
                              (0, y.jsx)(`span`, {
                                className: `min-w-0 truncate`,
                                children: Qe(et.label, m),
                              }),
                              (0, y.jsx)(he, {}),
                            ],
                          }),
                          q
                            ? (0, y.jsx)(`div`, {
                                ref: je,
                                "aria-label": X,
                                className: r(
                                  `border-token-border-default bg-token-bg-primary text-token-text-primary absolute end-0 z-50 flex min-w-max flex-col gap-0.5 overflow-hidden rounded-lg border p-1 shadow-lg`,
                                  Pe === `above`
                                    ? `bottom-full mb-1`
                                    : `top-full mt-1`,
                                ),
                                id: Ze,
                                role: `listbox`,
                                children: p.map((e, t) => {
                                  let n = $e(e),
                                    i = n === L;
                                  return (0, y.jsx)(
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
                                        (d(n, `input`),
                                          J(!1),
                                          U.current?.focus());
                                      },
                                      onKeyDown: (e) => pt(e, t),
                                      children: Qe(e.label, m),
                                    },
                                    e.value,
                                  );
                                }),
                              })
                            : null,
                        ],
                      })
                    : mt,
                  (0, y.jsx)(`div`, {
                    ref: Ae,
                    "aria-hidden": !0,
                    "data-input-selector-overflow-measure": !0,
                    className: `pointer-events-none absolute inset-x-0 top-0 h-6 overflow-hidden opacity-0`,
                    children: (0, y.jsx)(`div`, {
                      className: `flex h-6 w-max min-w-max gap-0.5 p-0.5`,
                      children: p.map((e) =>
                        (0, y.jsx)(
                          `span`,
                          {
                            className: `flex h-5 min-w-max flex-none items-center justify-center rounded-full px-2 text-[13px] leading-5 whitespace-nowrap [&_.katex]:!text-[1em]`,
                            children: (0, y.jsx)(`span`, {
                              className: `min-w-6`,
                              children: Qe(e.label, m),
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
          gt =
            Y &&
            !p &&
            k &&
            (0, y.jsxs)(`div`, {
              ref: Oe,
              className: r(
                `text-token-text-primary grid h-5 min-w-8 grid-rows-1 rounded-md px-1.5 text-end text-[11px] leading-none whitespace-nowrap after:invisible after:font-mono after:whitespace-pre after:content-[attr(data-value)] after:[grid-area:1/1]`,
                it ? `grid-cols-[minmax(0,1fr)_auto] gap-x-0.5` : `grid-cols-1`,
                A && (K ? `text-end` : `text-start`),
                ve,
                !f &&
                  !A &&
                  `transition-colors focus-within:bg-black/7 hover:bg-black/5 dark:focus-within:bg-white/10 dark:hover:bg-white/7`,
              ),
              "data-value": `0`.repeat(Ue),
              children: [
                A
                  ? (0, y.jsx)(`span`, {
                      "data-input-selector-range-value": !0,
                      className: r(
                        `relative flex h-full items-center tabular-nums [grid-area:1/1]`,
                        K ? `justify-end` : `justify-start`,
                      ),
                      children: Ve,
                    })
                  : (0, y.jsx)(`input`, {
                      "aria-label": X,
                      className: `relative h-full min-w-[4ch] border-none bg-transparent p-0 text-end text-[11px] leading-none whitespace-nowrap shadow-[none] outline-none [grid-area:1/1] focus:outline-none`,
                      disabled: f,
                      inputMode: `decimal`,
                      name: qe,
                      size: 1,
                      type: `text`,
                      value: ze,
                      onBlur: () => {
                        if (we.current) {
                          we.current = !1;
                          return;
                        }
                        (B(!1), tt(Se));
                      },
                      onChange: (e) =>
                        z(
                          D ? e.currentTarget.value : ae(e.currentTarget.value),
                        ),
                      onFocus: () => {
                        (B(!0), z(w(R, c, E)));
                      },
                      onKeyDown: nt,
                    }),
                it
                  ? (0, y.jsx)(`span`, {
                      "aria-hidden": !0,
                      className: `text-token-text-secondary self-center text-xs leading-4`,
                      children: T,
                    })
                  : null,
              ],
            }),
          Q = [];
        K
          ? (Y && Q.push(`minmax(0, 1fr)`), gt && Q.push(st), ut && Q.push(lt))
          : (Y && Q.push(ft),
            gt && Q.push(st),
            ut && Q.push(lt),
            Q.push(`minmax(0, 1fr)`));
        let $ = [],
          _t = ot && !!Y,
          vt = ct && !!Y;
        (Y && $.push(ft),
          _t && $.push(st),
          vt && $.push(lt),
          $.push(`minmax(0, 1fr)`));
        let yt = `${$.length} / ${$.length + 1}`,
          bt = Y ? `2 / -1` : `1 / -1`,
          xt =
            Number.isFinite(e) &&
            Number.isFinite(a) &&
            Number.isFinite(c) &&
            c > 0 &&
            a >= e
              ? Math.max(0, Math.round((a - e) / c))
              : 0,
          St = Math.min(xt + 1, 12),
          Ct =
            h === `stepped` && xt > 0
              ? Array.from({ length: St }, (e, t) => t)
              : [],
          wt = h === `stepped` ? `h-6 w-6` : `h-5 w-5`,
          Tt = `relative flex h-6 w-full min-w-0 flex-1 items-center rounded-full bg-[rgba(0,0,0,0.04)] dark:bg-[rgba(255,255,255,0.06)]`,
          Et =
            Ct.length > 0
              ? (0, y.jsx)(`div`, {
                  "aria-hidden": !0,
                  "data-input-selector-rendered-marker-count": Ct.length,
                  className: `pointer-events-none absolute inset-x-4 top-1/2 z-0 flex -translate-y-1/2 justify-between`,
                  children: Ct.map((e) =>
                    (0, y.jsx)(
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
          Dt =
            F && !A
              ? (0, y.jsxs)(`div`, {
                  "data-input-selector-slider": !0,
                  "data-input-selector-slider-style": h,
                  className: r(Tt, f && `opacity-40`),
                  children: [
                    Et,
                    (0, y.jsx)(`input`, {
                      "aria-label": X,
                      "aria-valuetext": _,
                      type: `range`,
                      className: r(
                        ne.inputSelector,
                        h === `stepped` && ne.inputSelectorStepped,
                        `text-token-text-primary relative z-10 flex w-full min-w-0 flex-1 items-center`,
                      ),
                      disabled: f,
                      max: a,
                      min: e,
                      step: c,
                      value: L,
                      onBlur: () => Ie(`blur`),
                      onChange: (t) => {
                        (Le(),
                          d(
                            C(t.currentTarget.valueAsNumber, e, a, c),
                            `slider`,
                          ));
                      },
                      onPointerDown: Re,
                    }),
                  ],
                })
              : (0, y.jsxs)(s, {
                  "data-input-selector-slider": !0,
                  "data-input-selector-slider-style": h,
                  className: r(Tt, `touch-pan-y`, f && `opacity-40`),
                  disabled: f,
                  max: a,
                  min: e,
                  onBlurCapture: () => Ie(`blur`),
                  onPointerDownCapture: Re,
                  step: c,
                  value: A ? A.values.map((t) => C(t, e, a, c)) : [L],
                  onValueChange: (t) => {
                    if ((Le(), A)) {
                      A.onChange([C(t[0], e, a, c), C(t[1], e, a, c)]);
                      return;
                    }
                    d(C(t[0], e, a, c), `slider`);
                  },
                  children: [
                    (0, y.jsx)(i, {
                      className: `absolute inset-0 rounded-full`,
                      children: (0, y.jsx)(n, {
                        className: `absolute inset-y-0 rounded-full bg-transparent`,
                      }),
                    }),
                    Et,
                    (0, y.jsx)(t, {
                      "aria-label": A?.ariaLabels[0] ?? X,
                      "aria-valuetext": A?.ariaValueTexts?.[0] ?? _,
                      className: r(
                        `border-token-border-default bg-token-bg-primary hover:border-token-border-heavy relative cursor-pointer rounded-full border shadow-sm transition-transform after:absolute after:-inset-1 after:content-[''] hover:scale-105 focus-visible:outline-token-border-heavy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-none dark:bg-white`,
                        wt,
                        A
                          ? `flex items-center justify-center text-black`
                          : `block`,
                      ),
                      children:
                        A?.thumbLabels?.[0] &&
                        (0, y.jsx)(`span`, {
                          "aria-hidden": !0,
                          className: `text-[10px] leading-none font-medium`,
                          children: A.thumbLabels[0],
                        }),
                    }),
                    A &&
                      (0, y.jsx)(t, {
                        "aria-label": A.ariaLabels[1],
                        "aria-valuetext": A.ariaValueTexts?.[1],
                        className: r(
                          `border-token-border-default bg-token-bg-primary hover:border-token-border-heavy relative flex cursor-pointer items-center justify-center rounded-full border text-black shadow-sm transition-transform after:absolute after:-inset-1 after:content-[''] hover:scale-105 focus-visible:outline-token-border-heavy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-none dark:bg-white`,
                          wt,
                        ),
                        children:
                          A.thumbLabels?.[1] &&
                          (0, y.jsx)(`span`, {
                            "aria-hidden": !0,
                            className: `text-[10px] leading-none font-medium`,
                            children: A.thumbLabels[1],
                          }),
                      }),
                  ],
                });
        return p
          ? (0, y.jsxs)(`div`, {
              className: `grid h-full min-w-0 items-center gap-x-3`,
              style: { gridTemplateColumns: $.join(` `) },
              children: [
                rt,
                !G && _t ? (0, y.jsx)(`div`, { "aria-hidden": !0 }) : null,
                !G && vt ? (0, y.jsx)(`div`, { "aria-hidden": !0 }) : null,
                (0, y.jsx)(`div`, {
                  className: `h-full min-w-0`,
                  style: { gridColumn: G ? bt : yt, gridRow: 1 },
                  children: ht,
                }),
                (0, y.jsx)(`div`, {
                  ref: ke,
                  "aria-hidden": !0,
                  "data-input-selector-discrete-width-measure": !0,
                  className: `pointer-events-none h-0 min-w-0 opacity-0`,
                  style: { gridColumn: yt, gridRow: 1 },
                }),
              ],
            })
          : (0, y.jsxs)(`div`, {
              ref: Ee,
              className: r(
                `relative grid min-w-0 items-center gap-x-3`,
                A && `text-[11px]`,
                K && `gap-y-2`,
              ),
              style: { gridTemplateColumns: Q.join(` `) },
              children: [
                rt,
                gt,
                ut,
                (0, y.jsx)(`div`, {
                  className: `min-w-0`,
                  style: K ? { gridColumn: `1 / -1` } : void 0,
                  children: Dt,
                }),
                Y
                  ? (0, y.jsx)(`div`, {
                      ref: De,
                      "aria-hidden": !0,
                      "data-input-selector-label-measure": !0,
                      className: r(
                        `pointer-events-none absolute inset-0 h-0 w-max max-w-none overflow-hidden text-sm leading-5 whitespace-nowrap opacity-0 [&_.katex]:!text-[1em]`,
                        Ke && `font-medium`,
                      ),
                      children: Je
                        ? (0, y.jsx)(te, { className: `katex`, latex: Y ?? `` })
                        : Y,
                    })
                  : null,
              ],
            });
      }));
  }))();
}
var k, A, ve, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (f(),
      c(),
      (k = l()),
      O(),
      (A = u()),
      (ve = (e) => e.match(/[A-Za-z]/)?.[0] ?? e),
      (j = (
        e,
        t,
        n,
        r,
        {
          before: i,
          disabled: a,
          displayValue: o,
          editType: s = ee.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
          formatValueForInput: c,
          inlineUnit: l,
          parseInputValue: u,
          mapValue: d,
          options: f,
          optionLabelFormat: p,
          showValueInput: te,
          sliderStyle: m,
          ariaLabel: h,
          ariaValueText: g,
          onActiveChange: ne,
          value: _,
          variable: v,
          variableBold: y,
          variableFormat: b,
          unit: x,
        } = {},
      ) => ({
        before: i,
        disabled: a,
        displayValue: o,
        options: f,
        optionLabelFormat: p,
        showValueInput: te,
        sliderStyle: m,
        inlineUnit: l,
        ariaLabel: h,
        ariaValueText: g,
        variable: v ?? t.variable ?? ve(String(e)),
        variableBold: y ?? t.variableBold,
        variableFormat: b ?? t.variableFormat,
        unit: x ?? t.unit,
        formatValueForInput: c,
        parseInputValue: u,
        max: t.max,
        min: t.min,
        step: t.step,
        value: _ ?? Number(n[e]),
        onActiveChange: ne,
        onChange: (t, n) => {
          let i = d ? d(t) : t;
          r((t) => ({ ...t, [e]: i }), typeof s == `function` ? s(n) : s);
        },
      })),
      (M = (e) =>
        e
          ? e
              .replace(/\\mid/g, `|`)
              .replace(/\\neg/g, `¬`)
              .replace(/\\cap/g, `∩`)
              .replace(/\\cup/g, `∪`)
              .replace(/\\text\{([^}]*)\}/g, `$1`)
              .replace(/\\mathrm\{([^}]*)\}/g, `$1`)
              .replace(/\\[a-zA-Z]+/g, ``)
              .replace(/[{}_^]/g, ``)
              .replace(/\s+/g, ` `)
              .trim().length
          : 0),
      (N = (e) => e.variable),
      (P = (e) => {
        let t = e.formatValueForInput ?? ie,
          n = Math.max(w(e.min, e.step, t).length, w(e.max, e.step, t).length),
          r = e.inlineUnit ? (e.unit?.length ?? 0) : 0;
        return e.range ? n * 2 + 2 : n + r;
      }),
      (F = ({ inputs: e }) => {
        "use forget";
        let t = (0, k.useRef)(null),
          [n, i] = (0, k.useState)(),
          a = e.some((e) => e.before),
          o = e.filter((e) => !e.options && e.showValueInput !== !1),
          s = Math.max(0, ...e.map((e) => M(N(e)))),
          c = Math.max(0, ...o.map(P)),
          l = Math.max(0, ...o.map((e) => M(e.inlineUnit ? void 0 : e.unit))),
          u = e.map((e) => e.variable ?? ``).join(`\0`);
        return (
          (0, k.useLayoutEffect)(() => {
            let e = t.current;
            if (!e) return;
            let n = Array.from(
              e.querySelectorAll(`[data-input-selector-variable]`),
            );
            if (n.length === 0) return;
            let r = () => {
              let t = n.filter(
                  (e) => e.dataset.inputSelectorLabelLayout !== `stacked`,
                ),
                r = t.length
                  ? Math.max(
                      ...t.map((t) => {
                        let n = t.cloneNode(!0);
                        (n.removeAttribute(`data-input-selector-variable`),
                          Object.assign(n.style, {
                            inset: `0 auto auto 0`,
                            maxWidth: `none`,
                            position: `absolute`,
                            visibility: `hidden`,
                            whiteSpace: `nowrap`,
                            width: `max-content`,
                          }),
                          e.appendChild(n));
                        let r = n.getBoundingClientRect().width;
                        return (n.remove(), r);
                      }),
                    )
                  : void 0;
              i((e) => (e === r ? e : r));
            };
            if ((r(), typeof ResizeObserver > `u`)) return;
            let a = new ResizeObserver(r);
            n.forEach((e) => a.observe(e));
            let o = new MutationObserver(r);
            return (
              n.forEach((e) =>
                o.observe(e, {
                  attributeFilter: [`data-input-selector-label-layout`],
                }),
              ),
              () => {
                (a.disconnect(), o.disconnect());
              }
            );
          }, [u]),
          (0, A.jsx)(`div`, {
            ref: t,
            "data-input-selector-group": !0,
            className: `grid min-h-fit min-w-0 shrink grow-0 gap-y-3`,
            children: e.map((e, t) =>
              (0, A.jsxs)(
                `div`,
                {
                  className: r(
                    `grid h-full min-w-0 items-center gap-x-2`,
                    a
                      ? `grid-cols-[auto_minmax(0,1fr)]`
                      : `grid-cols-[minmax(0,1fr)]`,
                  ),
                  children: [
                    a
                      ? (e.before ?? (0, A.jsx)(`div`, { "aria-hidden": !0 }))
                      : null,
                    (0, A.jsx)(_e, {
                      ...e,
                      groupVariableWidthCh: s,
                      groupVariableWidthPx: n,
                      groupUnitWidthCh: l,
                      groupValueWidthCh: c,
                    }),
                  ],
                },
                t,
              ),
            ),
          })
        );
      }));
  }))();
}
export { O as a, D as i, j as n, I as r, F as t };
//# sourceMappingURL=input-selector-group-c5ed3d8a8382.js.map
