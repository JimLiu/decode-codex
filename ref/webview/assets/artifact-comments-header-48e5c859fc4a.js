import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Con as t,
  Ev as n,
  Fan as r,
  Hcn as i,
  Ian as a,
  Lan as o,
  ME as s,
  Man as c,
  Nan as l,
  Nin as u,
  Oin as d,
  PE as f,
  Pan as p,
  Qcn as m,
  Rin as h,
  Son as g,
  Ucn as _,
  bon as v,
  cC as y,
  cfn as b,
  eln as x,
  gon as S,
  m8 as C,
  pC as w,
  px as T,
  sfn as E,
  von as D,
  vtt as O,
  yon as k,
  zv as A,
} from "./app-shared-122c56612a72.js";
import {
  E as j,
  L as M,
  P as ee,
  T as te,
  d as ne,
  l as N,
  o as re,
  r as P,
  v as F,
  y as I,
} from "./PopcornIcons-fca0954ea5ae.js";
import { _x as L, gx as ie } from "./app-primary-1a9a7a89414a.js";
import {
  n as ae,
  r as oe,
  t as se,
} from "./PopcornCommentsSidebarLayout-2bd70ffdbb16.js";
import { n as R, t as z } from "./PopcornCommentMessageLayout-14a8d03be050.js";
function B({
  children: e,
  label: n,
  disabled: r = !1,
  className: i = `inline-flex`,
}) {
  let a = (0, V.useId)(),
    [o, s] = (0, V.useState)(!1),
    c = (0, V.useRef)(null),
    {
      refs: l,
      elements: u,
      floatingStyles: d,
    } = g({
      open: o && !r,
      placement: `top`,
      middleware: [k(2), S({ padding: 8 }), v({ padding: 8 })],
      whileElementsMounted: t,
    });
  (0, V.useEffect)(
    () => (r && s(!1), () => clearTimeout(c.current ?? void 0)),
    [r],
  );
  function f() {
    (clearTimeout(c.current ?? void 0), (c.current = null), s(!1));
  }
  let p = o && !r,
    m =
      [e.props[`aria-describedby`], p ? a : void 0].filter(Boolean).join(` `) ||
      void 0,
    h = u.reference,
    _ =
      h instanceof Element
        ? (h.closest(`[data-theme]`) ?? h.ownerDocument.body)
        : null;
  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)(`span`, {
        ref: l.setReference,
        className: i,
        onPointerEnter: (e) => {
          r ||
            e.pointerType === `touch` ||
            (clearTimeout(c.current ?? void 0),
            (c.current = setTimeout(() => s(!0), 700)));
        },
        onPointerLeave: f,
        onFocus: (e) => {
          !r && e.target.matches(`:focus-visible`) && s(!0);
        },
        onBlur: f,
        onPointerDown: f,
        onClick: f,
        onKeyDown: (e) => {
          e.key === `Escape` &&
            p &&
            (e.preventDefault(), e.stopPropagation(), f());
        },
        children: (0, V.cloneElement)(e, { "aria-describedby": m }),
      }),
      p &&
        _ != null &&
        (0, H.createPortal)(
          (0, U.jsx)(`div`, {
            id: a,
            ref: l.setFloating,
            role: `tooltip`,
            className: `pointer-events-none z-50 w-fit max-w-80 rounded-2xl border border-default bg-surface-elevated-secondary px-2 py-1.5 text-sm whitespace-normal text-default select-none`,
            style: d,
            children: n,
          }),
          _,
        ),
    ],
  });
}
var V, H, U;
function W() {
  return (W = e(() => {
    (D(), (V = b()), (H = m()), (U = x()));
  }))();
}
var G, ce;
function le() {
  return (le = e(() => {
    ((G = b()), (ce = typeof window > `u` ? G.useEffect : G.useLayoutEffect));
  }))();
}
function ue({ renderInput: e, recipient: t, ...n }) {
  let r = {
    ...n,
    recipient: (0, K.jsx)(`span`, {
      className: `me-1 font-medium text-tip select-none`,
      children: t,
    }),
    recipientPlaceholder: (0, K.jsx)(`span`, {
      className: `pointer-events-none text-tertiary select-none`,
      children: n.placeholder,
    }),
  };
  return (0, K.jsx)(`div`, {
    className: `min-w-0`,
    children: e == null ? (0, K.jsx)(de, { ...r }) : e(r),
  });
}
function de({
  value: e,
  disabled: t = !1,
  onChange: n,
  placeholder: r,
  ariaLabel: i = r,
  assignedToChatGpt: a,
  recipient: o,
  inputRef: s,
  autoFocus: c = !0,
  onRemoveRecipient: l,
  onSubmit: u,
}) {
  let [d, f] = (0, fe.useState)(null),
    [p, m] = (0, fe.useState)(0);
  return (
    ce(() => {
      if (d == null) return;
      let e = () => m(d.offsetWidth);
      if ((e(), typeof ResizeObserver > `u`)) return;
      let t = new ResizeObserver(e);
      return (t.observe(d), () => t.disconnect());
    }, [d]),
    (0, K.jsx)(`div`, {
      className: `max-h-[25dvh] overflow-y-auto`,
      children: (0, K.jsxs)(`div`, {
        className: `relative min-w-0 text-sm leading-5`,
        children: [
          a &&
            (0, K.jsx)(`span`, {
              ref: f,
              className: `pointer-events-none absolute start-0 top-0 inline-flex whitespace-nowrap`,
              children: o,
            }),
          (0, K.jsx)(`textarea`, {
            ref: (e) => {
              if (typeof s == `function`) return s(e);
              s != null && (s.current = e);
            },
            "aria-label": i,
            autoFocus: c && !t,
            disabled: t,
            className: `block field-sizing-content min-h-5 w-full resize-none border-0 bg-transparent p-0 text-sm leading-5 shadow-none outline-none placeholder:text-tertiary focus:ring-0`,
            style: { textIndent: a ? p : 0 },
            rows: 1,
            placeholder: r,
            value: e,
            onChange: (e) => n(e.target.value),
            onKeyDown: (e) => {
              e.nativeEvent.isComposing ||
                (e.key === `Backspace` &&
                a &&
                l != null &&
                e.currentTarget.selectionStart === 0 &&
                e.currentTarget.selectionEnd === 0
                  ? (e.preventDefault(), e.stopPropagation(), l())
                  : e.key === `Enter` &&
                    !e.shiftKey &&
                    !e.altKey &&
                    (e.preventDefault(), e.stopPropagation(), u()));
            },
          }),
        ],
      }),
    })
  );
}
var fe, K;
function pe() {
  return (pe = e(() => {
    ((fe = b()), le(), (K = x()));
  }))();
}
function me({
  value: e,
  initialValue: t = ``,
  mode: n,
  disabled: r = !1,
  assignedToChatGpt: a,
  initialAssignedToChatGpt: o = !1,
  canAssignToChatGpt: s = !0,
  labels: c,
  assignmentIcon: l,
  submitIcon: u,
  renderInput: d,
  wrapSurface: f,
  wrapAssignmentControl: p,
  onCancel: m,
  onChange: h,
  onAssignmentChange: g,
  onSubmit: _,
}) {
  let [v, y] = (0, q.useState)(t),
    b = e ?? v,
    [x, S] = (0, q.useState)(o),
    C = s && (a ?? x),
    [w, T] = (0, q.useState)(!1),
    E = (0, q.useRef)(null),
    D = b.trim().length > 0,
    O = b.length > 0 || C || w,
    k = c?.placeholder ?? (n === `reply` ? `Add a reply` : `Add a comment`),
    A = c?.input ?? (n === `reply` ? `Reply to comment` : `Comment`),
    j = c?.assignment ?? `Assign to ChatGPT`;
  function M(e) {
    let t = b.trim();
    !r &&
      t &&
      _({ body: t, assignedToChatGpt: C, submitSource: e }) &&
      n === `reply` &&
      ee(``);
  }
  function ee(t) {
    r || (e ?? y(t), h?.(t));
  }
  function te(e) {
    r || (a ?? S(e), g?.(e));
  }
  let ne = (0, J.jsx)(ue, {
      value: b,
      disabled: r,
      onChange: ee,
      placeholder: k,
      ariaLabel: A,
      assignedToChatGpt: C,
      recipient: c?.recipient ?? `@ChatGPT`,
      inputRef: E,
      autoFocus: n === `create`,
      onRemoveRecipient: () => te(!1),
      onSubmit: () => M(`keyboard`),
      renderInput: d,
    }),
    N = (0, J.jsx)(`button`, {
      type: `button`,
      disabled: r,
      "aria-label": j,
      "aria-pressed": C,
      className: `flex size-7 shrink-0 cursor-interaction items-center justify-center rounded-full border-0 p-0 text-secondary select-none no-drag focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 enabled:hover:bg-primary-ghost-hover aria-pressed:bg-primary-ghost-hover`,
      onClick: () => {
        (te(!C), E.current?.focus());
      },
      children: l ?? (0, J.jsx)(re, { "aria-hidden": !0 }),
    }),
    F = s
      ? p == null
        ? (0, J.jsx)(B, { label: j, children: N })
        : p(N)
      : null,
    I =
      n !== `reply` || D
        ? (0, J.jsxs)(`button`, {
            type: `submit`,
            disabled: r || !D,
            "aria-keyshortcuts": `Enter`,
            className: `ms-auto flex size-7 shrink-0 cursor-interaction items-center justify-center rounded-full border-0 bg-primary-solid p-0 text-primary-solid select-none no-drag focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 enabled:hover:bg-text/80 disabled:cursor-default disabled:opacity-50`,
            children: [
              (0, J.jsx)(`span`, {
                className: `sr-only`,
                children: c?.submit ?? `Send`,
              }),
              u ?? (0, J.jsx)(P, { "aria-hidden": !0 }),
            ],
          })
        : null,
    L = (0, J.jsxs)(`div`, {
      className: `relative flex min-h-0 min-w-0 flex-1 flex-col`,
      children: [
        c?.heading != null &&
          (0, J.jsx)(`div`, {
            className: `px-3 pt-2 text-sm text-secondary select-none`,
            children: c.heading,
          }),
        (0, J.jsxs)(`div`, {
          className: i(
            `flex min-w-0 items-center gap-2 ps-3`,
            O || n === `reply` ? `pe-3` : `pe-2`,
            O && n === `create` ? `py-3` : `py-2`,
          ),
          children: [
            (0, J.jsx)(`div`, {
              className: i(`min-w-0 grow`, O && `min-h-10`),
              children: ne,
            }),
            !O &&
              n === `create` &&
              (0, J.jsxs)(`div`, {
                className: `flex shrink-0 items-center gap-1 select-none`,
                children: [F, I],
              }),
          ],
        }),
        O &&
          (0, J.jsxs)(`div`, {
            className: `flex items-center justify-between gap-2 p-1.5 select-none`,
            children: [F, I],
          }),
      ],
    });
  return (0, J.jsx)(`form`, {
    onFocusCapture: () => {
      n === `reply` && T(!0);
    },
    onBlurCapture: (e) => {
      n === `reply` && !e.currentTarget.contains(e.relatedTarget) && T(!1);
    },
    onSubmit: (e) => {
      (e.preventDefault(), M(`button`));
    },
    onKeyDownCapture: (e) => {
      e.nativeEvent.isComposing ||
        (e.key === `Escape` && m != null
          ? (e.preventDefault(), e.stopPropagation(), m())
          : e.key === `Enter` &&
            !e.shiftKey &&
            !e.altKey &&
            (e.metaKey || e.ctrlKey) &&
            (e.preventDefault(), e.stopPropagation(), M(`keyboard`)));
    },
    children: (0, J.jsx)(`div`, {
      onMouseDown: (e) => {
        !r &&
          e.button === 0 &&
          !e.defaultPrevented &&
          e.target instanceof Element &&
          !e.currentTarget.contains(
            e.target.closest(
              `a[href], button, input, select, textarea, [contenteditable], [role='button'], [tabindex]`,
            ),
          ) &&
          (e.preventDefault(), E.current?.focus());
      },
      children:
        f == null
          ? (0, J.jsxs)(`div`, {
              className: i(
                `flex min-w-0 flex-col text-default`,
                n === `reply`
                  ? `rounded-md border border-default bg-surface`
                  : `relative isolate rounded-2xl bg-background-primary-soft/90 shadow-lg-stronger backdrop-blur-lg dark:bg-surface-elevated-secondary`,
              ),
              children: [
                L,
                n === `create` &&
                  (0, J.jsx)(`div`, {
                    "aria-hidden": !0,
                    className: `pointer-events-none absolute inset-0 rounded-2xl mix-blend-multiply outline-1 outline-border`,
                  }),
              ],
            })
          : f(L),
    }),
  });
}
function he(e, t, n, r = !0) {
  let i = r && /^@ChatGPT(?:\s|$)/u.test(t);
  return {
    threadId: e.threadId,
    artifactKind: e.artifactKind,
    assignedToChatGpt: i,
    body: i ? t.replace(/^@ChatGPT\s*/u, ``) : t,
    label: e.label,
    target: n,
  };
}
var q, J;
function ge() {
  return (ge = e(() => {
    (_(), (q = b()), M(), W(), pe(), (J = x()));
  }))();
}
function _e(e) {
  let t = e.trim().split(/\s+/).filter(Boolean);
  return t.length === 0
    ? `??`
    : t
        .slice(0, 2)
        .map((e) => e[0] ?? ``)
        .join(``)
        .toUpperCase();
}
function ve(e) {
  return (
    (e.userId === `chatgpt` && e.providerId === `openai`) ||
    e.displayName === `ChatGPT`
  );
}
function ye() {
  return (ye = e(() => {}))();
}
function be(e, { point: t, label: n, color: r, scale: i, style: a }) {
  (e.save(),
    e.translate(t.x, t.y),
    e.scale(1 / i, 1 / i),
    (e.font = `${a.fontWeight} ${a.fontSize}px ${a.fontFamily}`),
    (e.textAlign = `left`),
    (e.textBaseline = `middle`));
  let o = Math.max(0, a.maxWidth - a.paddingX * 2),
    s = n;
  if (e.measureText(s).width > o) {
    let t = Array.from(s),
      n = 0,
      r = t.length;
    for (; n < r; ) {
      let i = Math.ceil((n + r) / 2);
      e.measureText(t.slice(0, i).join(``) + `…`).width <= o
        ? (n = i)
        : (r = i - 1);
    }
    s = t.slice(0, n).join(``) + `…`;
  }
  let c = Math.min(a.maxWidth, e.measureText(s).width + a.paddingX * 2),
    l = a.lineHeight + a.paddingY * 2;
  ((e.fillStyle = r),
    e.beginPath(),
    e.roundRect(0, 0, c, l, a.borderRadius),
    e.fill(),
    e.clip(),
    (e.fillStyle =
      (a.contrastColors == null
        ? null
        : ie(
            r,
            a.contrastColors.white,
            a.contrastColors.black,
            a.contrastColors.preferWhite,
          )) ?? a.color),
    e.fillText(s, a.paddingX, l / 2),
    e.restore());
}
function xe() {
  return (xe = e(() => {
    L();
  }))();
}
function Se({
  threads: e,
  selectedThreadId: t,
  embedded: n = !1,
  labels: o,
  testId: s = `artifact-comments-sidebar`,
  renderThread: c,
  onClose: u,
  onDeleteAll: d,
  closeButton: f,
  emptyIcon: m,
  filteredEmptyIcon: h,
  renderFilter: g,
  renderHeader: _,
  renderDeleteAllButton: v,
  renderChangeFilterButton: y,
  renderScrollContainer: b,
}) {
  let x = (0, Ce.useId)(),
    [S, C] = (0, Ce.useState)(`open`),
    [w, T] = (0, Ce.useState)(!1),
    E = e
      .filter((e) => e.comments.some((e) => !e.isDeleted))
      .sort((e, t) => {
        let n = Date.parse(e.comments[0]?.createdAt ?? ``);
        return Date.parse(t.comments[0]?.createdAt ?? ``) - n;
      }),
    D = E.filter((e) =>
      S === `resolved` ? e.status === `resolved` : e.status !== `resolved`,
    ),
    O = D.findIndex((e) => e.threadId === t),
    k = {
      children: S === `resolved` ? o.showOpen : o.showResolved,
      onClick: () => C(S === `resolved` ? `open` : `resolved`),
    },
    A = () => d?.(D),
    M = {
      className: i(
        `min-h-0 flex-1 overflow-y-auto px-2 pb-4`,
        D.length > 0 && `pt-2`,
      ),
      children: (0, Y.jsxs)(Y.Fragment, {
        children: [
          (0, Y.jsx)(`div`, {
            className: `flex flex-col`,
            hidden: D.length === 0,
            children: E.map((e) =>
              (0, Y.jsxs)(
                `div`,
                {
                  hidden:
                    S === `resolved`
                      ? e.status !== `resolved`
                      : e.status === `resolved`,
                  children: [
                    e.threadId !== D[0]?.threadId &&
                      (0, Y.jsx)(se, {
                        adjacentToSelected:
                          e.threadId === t ||
                          (O >= 0 && e.threadId === D[O + 1]?.threadId),
                      }),
                    c(e),
                  ],
                },
                e.threadId,
              ),
            ),
          }),
          D.length === 0 &&
            (0, Y.jsxs)(`div`, {
              className: i(
                `flex flex-col items-center gap-4 pt-40 text-center text-secondary select-none`,
                E.length === 0 && `px-8`,
              ),
              children: [
                (0, Y.jsx)(`div`, {
                  "aria-hidden": !0,
                  className: `flex size-7 items-center justify-center`,
                  children:
                    E.length === 0
                      ? (m ?? (0, Y.jsx)(N, {}))
                      : (h ?? (0, Y.jsx)(j, {})),
                }),
                (0, Y.jsxs)(`div`, {
                  className: `flex flex-col gap-2`,
                  children: [
                    (0, Y.jsx)(`p`, {
                      className: `text-base leading-4 font-medium`,
                      children: E.length === 0 ? o.empty : o.filteredEmpty,
                    }),
                    E.length === 0 &&
                      (0, Y.jsx)(`p`, {
                        className: `text-base leading-5`,
                        children: o.emptyDescription,
                      }),
                  ],
                }),
                E.length > 0 &&
                  (y == null
                    ? (0, Y.jsx)(`button`, {
                        type: `button`,
                        className: `flex min-h-9 cursor-interaction items-center justify-center rounded-full border border-default px-3 text-base leading-5 font-medium text-default hover:bg-primary-ghost-hover focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring`,
                        ...k,
                      })
                    : y(k)),
              ],
            }),
        ],
      }),
    };
  return (0, Y.jsxs)(ae, {
    labels: o,
    embedded: n,
    testId: s,
    onClose: u,
    closeButton: f,
    header: _?.({
      title: o.heading,
      closeLabel: o.close,
      onClose: u,
      filter: E.length > 0 ? { value: S, onChange: C } : void 0,
    }),
    controls:
      E.length > 0 &&
      (g == null
        ? (0, Y.jsxs)(r, {
            open: w,
            onOpenChange: T,
            children: [
              (0, Y.jsx)(a, {
                asChild: !0,
                children: (0, Y.jsx)(`button`, {
                  type: `button`,
                  "aria-label": o.filter,
                  className: `flex min-h-7 min-w-7 cursor-interaction items-center justify-center rounded-lg px-1 text-secondary hover:bg-primary-ghost-hover focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring`,
                  children: (0, Y.jsx)(te, {}),
                }),
              }),
              (0, Y.jsx)(p, {
                children: (0, Y.jsx)(l, {
                  align: `end`,
                  sideOffset: 4,
                  className: `z-50 min-w-40 rounded-2xl border border-default bg-surface-elevated-secondary p-1.5 text-default shadow-lg`,
                  children: (0, Y.jsx)(`fieldset`, {
                    "aria-label": o.filter,
                    children: [`open`, `resolved`].map((e) =>
                      (0, Y.jsxs)(
                        `label`,
                        {
                          className: `flex h-9 cursor-interaction items-center gap-1.5 rounded-md px-2 text-base leading-5 focus-within:bg-primary-ghost-hover hover:bg-primary-ghost-hover`,
                          children: [
                            (0, Y.jsx)(`input`, {
                              type: `radio`,
                              autoFocus: S === e,
                              className: `sr-only`,
                              name: x,
                              value: e,
                              checked: S === e,
                              onChange: () => C(e),
                              onClick: () => T(!1),
                            }),
                            (0, Y.jsx)(`span`, {
                              className: `flex-1`,
                              children: o[e],
                            }),
                            S === e && (0, Y.jsx)(ne, {}),
                          ],
                        },
                        e,
                      ),
                    ),
                  }),
                }),
              }),
            ],
          })
        : g({ value: S, onChange: C })),
    children: [
      E.length === 0
        ? (0, Y.jsx)(`div`, { "aria-hidden": !0, className: `h-12 shrink-0` })
        : S === `resolved` && D.length > 0
          ? (0, Y.jsx)(`div`, {
              className: `px-2 pb-2`,
              children: (0, Y.jsxs)(`div`, {
                className: `flex h-10 items-center justify-between gap-2 rounded-lg bg-background-secondary-soft px-3 text-base leading-4`,
                children: [
                  (0, Y.jsx)(`div`, {
                    className: `select-none`,
                    children: o.resolvedCount({
                      count: D.length,
                      label: (e) =>
                        (0, Y.jsx)(
                          `span`,
                          { className: `font-medium`, children: e },
                          `label`,
                        ),
                    }),
                  }),
                  d != null &&
                    (v == null
                      ? (0, Y.jsx)(`button`, {
                          type: `button`,
                          className: `cursor-interaction rounded-md text-base text-default hover:bg-primary-ghost-hover focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring`,
                          onClick: A,
                          children: o.deleteAll,
                        })
                      : v(A)),
                ],
              }),
            })
          : null,
      b == null ? (0, Y.jsx)(`div`, { ...M }) : b(M),
    ],
  });
}
var Ce, Y;
function we() {
  return (we = e(() => {
    (o(), _(), (Ce = b()), M(), oe(), (Y = x()));
  }))();
}
function Te(e, t = new Date()) {
  let n = new Date(e);
  if (Number.isNaN(n.getTime())) return ``;
  let r = Math.max(1, Math.floor((t.getTime() - n.getTime()) / 6e4));
  if (r < 60) return `${r}m`;
  let i = Math.floor(r / 60);
  if (i < 24) return `${i}h`;
  let a = new Date(t.getFullYear(), t.getMonth(), t.getDate()),
    o = new Date(n.getFullYear(), n.getMonth(), n.getDate()),
    s = Math.max(1, Math.round((a.getTime() - o.getTime()) / 864e5));
  return s < 7
    ? `${s}d`
    : s < 30
      ? `${Math.floor(s / 7)}w`
      : s < 365
        ? `${Math.floor(s / 30)}mo`
        : `${Math.floor(s / 365)}y`;
}
function Ee(e = !0) {
  let [t, n] = (0, De.useState)(() => new Date());
  return (
    (0, De.useEffect)(() => {
      if (!e) return;
      let t = globalThis.setInterval(() => {
        n(new Date());
      }, 6e4);
      return () => {
        globalThis.clearInterval(t);
      };
    }, [e]),
    t
  );
}
var De;
function Oe() {
  return (Oe = e(() => {
    De = b();
  }))();
}
function ke({ trigger: e, children: t }) {
  return (0, X.jsxs)(r, {
    children: [
      (0, X.jsx)(a, { asChild: !0, children: e }),
      (0, X.jsx)(p, {
        children: (0, X.jsx)(l, {
          side: `bottom`,
          align: `end`,
          sideOffset: 4,
          collisionPadding: 8,
          className: `z-50 rounded-2xl border border-default bg-surface p-1.5 text-default shadow-lg`,
          onCloseAutoFocus: (e) => e.preventDefault(),
          onPointerDown: (e) => e.stopPropagation(),
          children: t,
        }),
      }),
    ],
  });
}
function Ae({ author: e, authorRole: t, icons: n }) {
  let r = t === `assistant`;
  return (0, X.jsx)(`span`, {
    "aria-hidden": !0,
    className: i(
      `flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-full text-xs font-medium select-none`,
      r && `border border-subtle bg-surface`,
      !r && `bg-text/5 text-secondary`,
    ),
    children:
      !r && e?.avatarUrl != null
        ? (0, X.jsx)(`img`, {
            alt: ``,
            className: `size-full object-cover`,
            src: e.avatarUrl,
          })
        : ((r ? n?.assistant : t === `viewer` ? n?.viewer : null) ??
          e?.initials ??
          (e == null ? void 0 : _e(e.displayName))),
  });
}
function je({
  comment: e,
  presentation: t,
  threadId: n,
  timestampNow: r,
  isUnread: a,
  hasConnector: o,
  hasPrevious: s = !1,
  isSelected: c,
  selectLabel: l,
  sourceLabelId: u,
  onSelect: d,
  viewerAuthor: f,
  viewerAuthorId: p,
  isResolved: m = !1,
  onToggleResolved: h,
  onDelete: g,
  onToggleReaction: _,
}) {
  let {
      icons: v,
      labels: y,
      renderMetadata: b,
      formatTimestamp: x,
      renderDeleteMenu: S,
    } = t,
    C = g != null || _ != null || h != null,
    w = C && c && !s,
    T = C && c && s,
    E = /^@ChatGPT(?=\s|$)/u.exec(e.text),
    D = ve(e.author) ? `assistant` : `other`,
    O = e.editedAt ?? e.createdAt,
    k = x?.(O, r) ?? Te(O, r),
    A = (e) =>
      (0, X.jsx)(
        `span`,
        { className: `truncate font-medium text-default`, children: e },
        `author`,
      ),
    j = (t) =>
      (0, X.jsxs)(
        `time`,
        {
          className: i(
            `truncate text-sm leading-3.5 text-secondary`,
            C && `group-focus-within/comment:hidden`,
            w && `hidden`,
            T && `group-hover/comment:hidden`,
          ),
          dateTime: O,
          children: [t, e.editedAt != null && ` · ${y?.edited ?? `edited`}`],
        },
        `timestamp`,
      ),
    M = (0, X.jsx)(z, {
      avatar: (0, X.jsx)(Ae, { author: e.author, authorRole: D, icons: v }),
      hasPrevious: s,
      hasConnector: !1,
      header: (0, X.jsxs)(`span`, {
        className: i(
          `flex h-6 min-w-0 items-end gap-1.5 pb-1 text-base leading-4 select-none`,
          C && `group-focus-within/comment:pe-20`,
          w && `pe-20`,
          T && `group-hover/comment:pe-20`,
        ),
        children: [
          b?.({
            authorName: e.author.displayName,
            relativeTime: k,
            author: A,
            timestamp: j,
          }) ??
            (0, X.jsxs)(X.Fragment, {
              children: [A(e.author.displayName), j(k)],
            }),
          a &&
            (0, X.jsx)(`span`, {
              "aria-label": y?.unread ?? `New ChatGPT reply`,
              className: `ms-auto size-2 shrink-0 self-center rounded-full bg-text-info`,
              "data-testid": `artifact-comment-unread-${n}`,
            }),
        ],
      }),
      children: (0, X.jsx)(`p`, {
        className: i(
          `text-base leading-5 break-words whitespace-pre-wrap select-text`,
          e.isDeleted ? `text-secondary italic` : `text-default`,
        ),
        children: e.isDeleted
          ? (y?.deletedComment ?? `Comment deleted.`)
          : E == null
            ? e.text
            : (0, X.jsxs)(X.Fragment, {
                children: [
                  (0, X.jsx)(`span`, {
                    className: `font-medium text-info`,
                    children: E[0],
                  }),
                  e.text.slice(E[0].length),
                ],
              }),
      }),
    });
  return (0, X.jsxs)(`div`, {
    className: `group/comment relative`,
    children: [
      o &&
        (0, X.jsx)(`span`, {
          "aria-hidden": !0,
          className: `pointer-events-none absolute start-7 top-11.5 bottom-0 w-px bg-border-subtle`,
        }),
      (0, X.jsx)(`button`, {
        type: `button`,
        "aria-describedby": u,
        "aria-label": l,
        "aria-pressed": c,
        className: `relative flex w-full cursor-interaction flex-col rounded-2xl text-start focus-visible:outline-2 focus-visible:outline-ring`,
        onClick: d,
        children: M,
      }),
      C &&
        (0, X.jsx)(Ne, {
          isSelected: w,
          showOnHover: T,
          isResolved: m,
          onToggleResolved: h,
          onDelete: g,
          onToggleReaction: _,
          icons: v,
          labels: y,
          menuLabel: s
            ? (y?.commentActions ?? `Comment actions`)
            : (y?.menu ?? `Thread actions`),
          deleteLabel: s
            ? (y?.deleteComment ?? `Delete`)
            : (y?.delete ?? `Delete`),
          renderDeleteMenu: S,
        }),
      !e.isDeleted &&
        e.reactions.length > 0 &&
        (0, X.jsx)(`div`, {
          className: `flex flex-wrap items-center gap-1.5 ps-12.5 pe-3 pb-2`,
          children: e.reactions.map((e) => {
            let t =
                f?.id == null
                  ? f?.userId != null && f.providerId != null
                    ? (e.authors?.some(
                        (e) =>
                          e.userId === f.userId &&
                          e.providerId === f.providerId,
                      ) ?? !1)
                    : p != null && e.authorIds.includes(p)
                  : e.authorIds.includes(f.id),
              n = i(
                `inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs leading-4`,
                t
                  ? `bg-background-secondary-soft text-info`
                  : `bg-primary-ghost-hover text-secondary`,
              );
            return _ == null
              ? (0, X.jsx)(
                  `span`,
                  { className: n, children: `${e.type} ${e.count}` },
                  e.type,
                )
              : (0, X.jsx)(
                  `button`,
                  {
                    type: `button`,
                    className: n,
                    "aria-pressed": t,
                    onClick: () => _(e.type),
                    children: `${e.type} ${e.count}`,
                  },
                  e.type,
                );
          }),
        }),
    ],
  });
}
function Me({ threadId: e, icons: t, labels: n, hasConnector: r = !1 }) {
  return (0, X.jsx)(z, {
    "data-testid": `artifact-comment-thinking-${e}`,
    avatar: (0, X.jsx)(Ae, { authorRole: `assistant`, icons: t }),
    hasPrevious: !0,
    hasConnector: r,
    header: (0, X.jsx)(`span`, {
      className: `flex h-6 items-end pb-1 text-base leading-4 font-medium select-none`,
      children: n?.assistantName ?? `ChatGPT`,
    }),
    children: (0, X.jsx)(`span`, {
      className: `loading-shimmer-pure-text self-start text-base leading-5 select-none`,
      role: `status`,
      children: n?.thinking ?? `Thinking`,
    }),
  });
}
function Ne({
  isSelected: e,
  showOnHover: t,
  isResolved: n,
  onToggleResolved: r,
  onDelete: a,
  onToggleReaction: o,
  menuLabel: s,
  deleteLabel: l,
  icons: u,
  labels: d,
  renderDeleteMenu: f,
}) {
  let p = n ? (d?.reopen ?? `Reopen thread`) : (d?.resolve ?? `Resolve thread`),
    m = (0, X.jsx)(`button`, {
      type: `button`,
      "aria-label": s,
      className: `flex size-6 cursor-interaction items-center justify-center rounded-full text-secondary select-none no-drag hover:bg-primary-ghost-hover focus-visible:outline-2 focus-visible:outline-ring`,
      children: u?.menu ?? (0, X.jsx)(F, {}),
    });
  return (0, X.jsxs)(`div`, {
    className: i(
      `absolute end-2 top-3 flex gap-0.5`,
      !e &&
        `pointer-events-none opacity-0 group-focus-within/comment:pointer-events-auto group-focus-within/comment:opacity-100`,
      t &&
        `group-hover/comment:pointer-events-auto group-hover/comment:opacity-100`,
    ),
    children: [
      a != null &&
        (f == null
          ? (0, X.jsx)(ke, {
              trigger: m,
              children: (0, X.jsx)(c, {
                asChild: !0,
                children: (0, X.jsxs)(`button`, {
                  type: `button`,
                  className: `flex h-9 min-w-40 cursor-interaction items-center gap-1.5 rounded-md px-2 text-start text-base select-none hover:bg-primary-ghost-hover`,
                  onClick: a,
                  children: [u?.delete ?? (0, X.jsx)(ee, {}), l],
                }),
              }),
            })
          : f({ trigger: m, onDelete: a, label: l })),
      o != null &&
        (0, X.jsx)(ke, {
          trigger: (0, X.jsx)(`button`, {
            type: `button`,
            "aria-label": d?.addReaction ?? `Add reaction`,
            className: `flex size-6 cursor-interaction items-center justify-center rounded-full text-secondary select-none no-drag hover:bg-primary-ghost-hover focus-visible:outline-2 focus-visible:outline-ring`,
            children: u?.addReaction ?? (0, X.jsx)(I, {}),
          }),
          children: (0, X.jsx)(`div`, {
            className: `flex items-center gap-1`,
            children: Pe.map((e) =>
              (0, X.jsx)(
                c,
                {
                  asChild: !0,
                  children: (0, X.jsx)(`button`, {
                    type: `button`,
                    className: `flex size-8 cursor-interaction items-center justify-center rounded-lg text-lg hover:bg-primary-ghost-hover`,
                    onClick: () => o(e),
                    children: e,
                  }),
                },
                e,
              ),
            ),
          }),
        }),
      r != null &&
        (0, X.jsx)(`button`, {
          type: `button`,
          "aria-label": p,
          title: p,
          className: `flex size-6 cursor-interaction items-center justify-center rounded-full text-secondary select-none no-drag hover:bg-primary-ghost-hover focus-visible:outline-2 focus-visible:outline-ring`,
          onClick: r,
          children: u?.resolve ?? (0, X.jsx)(ne, {}),
        }),
    ],
  });
}
var X, Pe;
function Fe() {
  return (Fe = e(() => {
    (o(), _(), M(), Oe(), R(), (X = x()), (Pe = [`👍`, `❤️`, `👀`, `✅`]));
  }))();
}
function Ie({
  thread: e,
  borderless: t = !1,
  preview: n = !1,
  isSelected: r = !1,
  isUnread: a = !1,
  isPending: o = !1,
  icons: s,
  labels: c,
  renderMetadata: l,
  formatTimestamp: u,
  repliesToggleLabel: d,
  renderDeleteMenu: f,
  viewerAuthor: p,
  viewerAuthorId: m = e.viewerAuthorId,
  sourceLabel: h,
  selectLabel: g,
  selectRepliesLabel: _,
  timestampNow: v,
  onReply: y,
  onResolve: b,
  onReopen: x,
  onDelete: S,
  onDeleteComment: C,
  onToggleReaction: w,
  replyComposer: T,
  canAssignToChatGpt: E,
  canDeleteOthersComments: D = !0,
  onHover: O,
  onSelect: k,
}) {
  let A = (0, Z.useId)(),
    [j, M] = (0, Z.useState)(!1),
    [ee, te] = (0, Z.useState)(``),
    [ne, N] = (0, Z.useState)(),
    re = Ee(u == null && v == null),
    P = e.comments,
    F = e.status === `resolved`,
    I = F ? x : b,
    L = P[0],
    ie = L != null && (/^@ChatGPT(?=\s|$)/u.test(L.text) || ve(L.author)),
    ae = {
      icons: s,
      labels: c,
      renderMetadata: l,
      formatTimestamp: u,
      renderDeleteMenu: f,
    },
    oe = v ?? re,
    se =
      T === void 0 && y != null
        ? (0, Q.jsx)(me, {
            mode: `reply`,
            canAssignToChatGpt: E,
            disabled: o,
            value: ee,
            onChange: te,
            assignedToChatGpt: ne ?? ie,
            onAssignmentChange: N,
            onSubmit: ({ body: e, assignedToChatGpt: t }) =>
              !o && y(t && !/^@ChatGPT(?:\s|$)/u.test(e) ? `@ChatGPT ${e}` : e),
          })
        : T,
    R = P.slice(1),
    z = o ? R.length : Math.max(0, R.length - 1),
    B = j ? R : o ? [] : R.slice(-1),
    V = r && !n && !F && se != null,
    H = () => {
      if (r) {
        (O?.(null), k(null));
        return;
      }
      k(e.threadId);
    },
    U = p?.id ?? m,
    W = (e) =>
      D ||
      (p?.userId == null
        ? U != null && e.author.id === U
        : p.providerId != null &&
          e.author.userId === p.userId &&
          e.author.providerId === p.providerId),
    G = (e) => {
      let t;
      return (
        !n &&
          W(e) &&
          (e === L && S != null && P.every(W)
            ? (t = S)
            : !e.isDeleted && C != null && (t = () => C(e.id))),
        {
          viewerAuthor: p,
          viewerAuthorId: m,
          onDelete: t,
          onToggleReaction:
            !n && !e.isDeleted && w != null ? (t) => w(e.id, t) : void 0,
        }
      );
    };
  return (0, Q.jsxs)(`article`, {
    "aria-describedby": A,
    className: i(
      `group relative`,
      `rounded-2xl`,
      !t && r && `bg-background-secondary-soft`,
      !r && `hover:bg-primary-ghost-hover focus-within:bg-primary-ghost-hover`,
    ),
    "data-testid": `artifact-comment-thread-${e.threadId}`,
    onMouseEnter: () => O?.(e.threadId),
    onMouseLeave: () => O?.(null),
    onFocus: () => O?.(e.threadId),
    onBlur: (e) => {
      e.currentTarget.contains(e.relatedTarget) || O?.(null);
    },
    children: [
      (0, Q.jsx)(`span`, { id: A, className: `sr-only`, children: h }),
      (0, Q.jsxs)(`div`, {
        className: `relative`,
        children: [
          L != null &&
            (0, Q.jsx)(je, {
              comment: L,
              presentation: ae,
              threadId: e.threadId,
              timestampNow: oe,
              isUnread: a && P.length === 1,
              isResolved: F,
              onToggleResolved: n ? void 0 : I,
              hasConnector: P.length > 1 || o || V,
              isSelected: r,
              selectLabel: g,
              sourceLabelId: A,
              onSelect: H,
              ...G(L),
            }),
          z > 0 &&
            !n &&
            (0, Q.jsxs)(`div`, {
              className: `relative flex h-9 items-center ps-12.5 pe-2`,
              children: [
                (0, Q.jsx)(`span`, {
                  "aria-hidden": !0,
                  className: `pointer-events-none absolute start-7 top-0 bottom-0 w-px bg-border-subtle`,
                }),
                (0, Q.jsx)(`button`, {
                  type: `button`,
                  "aria-expanded": j,
                  className: `flex h-8 cursor-interaction items-center rounded-md px-2 text-base leading-5 text-secondary select-none no-drag hover:bg-primary-ghost-hover focus-visible:outline-2 focus-visible:outline-ring`,
                  onClick: () => M((e) => !e),
                  children:
                    d?.(j, z) ??
                    (j
                      ? `Hide replies`
                      : `Show ${z} ${z === 1 ? `reply` : `replies`}`),
                }),
              ],
            }),
          B.map((t, n) =>
            (0, Q.jsx)(
              je,
              {
                comment: t,
                presentation: ae,
                threadId: e.threadId,
                timestampNow: oe,
                isUnread: a && n === B.length - 1,
                hasConnector: n < B.length - 1 || o || V,
                hasPrevious: !0,
                isSelected: r,
                selectLabel: _,
                sourceLabelId: A,
                onSelect: H,
                ...G(t),
              },
              t.id,
            ),
          ),
          o &&
            (0, Q.jsx)(`button`, {
              type: `button`,
              "aria-describedby": A,
              "aria-label": _,
              "aria-pressed": r,
              className: `relative flex w-full cursor-interaction flex-col rounded-2xl text-start focus-visible:outline-2 focus-visible:outline-ring`,
              onClick: H,
              children: (0, Q.jsx)(Me, {
                threadId: e.threadId,
                icons: s,
                labels: c,
                hasConnector: V,
              }),
            }),
        ],
      }),
      V &&
        (0, Q.jsxs)(`div`, {
          className: `relative flex items-start gap-2.5 ps-4 pe-3 pt-2 pb-3`,
          children: [
            (0, Q.jsx)(`span`, {
              "aria-hidden": !0,
              className: `pointer-events-none absolute start-7 top-0 h-2.5 w-px bg-border-subtle`,
            }),
            (0, Q.jsx)(`div`, {
              className: `pt-1.5`,
              children: (0, Q.jsx)(Ae, {
                author: p,
                authorRole: `viewer`,
                icons: s,
              }),
            }),
            (0, Q.jsx)(`div`, { className: `min-w-0 flex-1`, children: se }),
          ],
        }),
    ],
  });
}
var Z, Q;
function Le() {
  return (Le = e(() => {
    (_(), (Z = b()), Oe(), ge(), Fe(), (Q = x()));
  }))();
}
function Re(e) {
  let t = (0, ze.c)(8),
    { title: n, closeLabel: r, filter: i, onClose: a } = e,
    o = h(),
    c;
  t[0] !== i || t[1] !== o
    ? ((c =
        i != null &&
        (0, $.jsx)(T, {
          align: `end`,
          contentWidth: `sidebar`,
          triggerButton: (0, $.jsx)(s, {
            "aria-label": o.formatMessage({
              id: `artifactComments.filterLabel`,
              defaultMessage: `Filter comments`,
              description: `Accessible label for the menu that filters artifact comments by open or resolved status`,
            }),
            color: `ghostSecondary`,
            size: `formatToolbar`,
            uniform: !0,
            children: (0, $.jsx)(C, {}),
          }),
          children: (0, $.jsxs)(y.RadioGroup, {
            value: i.value,
            onValueChange: (e) => {
              (e === `open` || e === `resolved`) && i.onChange(e);
            },
            children: [
              (0, $.jsx)(y.RadioItem, {
                value: `open`,
                variant: `chatgpt`,
                children: (0, $.jsx)(u, {
                  id: `artifactComments.filterOpen`,
                  defaultMessage: `Open`,
                  description: `Filter option showing artifact comment threads that have not been resolved`,
                }),
              }),
              (0, $.jsx)(y.RadioItem, {
                value: `resolved`,
                variant: `chatgpt`,
                children: (0, $.jsx)(u, {
                  id: `artifactComments.filterResolved`,
                  defaultMessage: `Resolved`,
                  description: `Filter option showing resolved artifact comment threads`,
                }),
              }),
            ],
          }),
        })),
      (t[0] = i),
      (t[1] = o),
      (t[2] = c))
    : (c = t[2]);
  let l;
  return (
    t[3] !== r || t[4] !== a || t[5] !== c || t[6] !== n
      ? ((l = (0, $.jsx)(A, {
          title: n,
          closeLabel: r,
          onClose: a,
          actions: c,
        })),
        (t[3] = r),
        (t[4] = a),
        (t[5] = c),
        (t[6] = n),
        (t[7] = l))
      : (l = t[7]),
    l
  );
}
var ze, $;
function Be() {
  return (Be = e(() => {
    ((ze = E()), d(), f(), w(), O(), n(), ($ = x()));
  }))();
}
export {
  le as _,
  Oe as a,
  W as b,
  we as c,
  _e as d,
  ye as f,
  ge as g,
  he as h,
  Le as i,
  be as l,
  me as m,
  Be as n,
  Ee as o,
  ve as p,
  Ie as r,
  Se as s,
  Re as t,
  xe as u,
  ce as v,
  B as y,
};
//# sourceMappingURL=artifact-comments-header-48e5c859fc4a.js.map
