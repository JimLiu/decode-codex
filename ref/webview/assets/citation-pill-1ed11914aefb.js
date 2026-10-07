import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import { Uln as a, Vln as o } from "./app-initial-69cd8dbddec5.js";
function s(e) {
  let n = (0, c.c)(37),
    r,
    i,
    a,
    s,
    u,
    d,
    f,
    p,
    m,
    h;
  n[0] === e
    ? ((r = n[1]),
      (i = n[2]),
      (a = n[3]),
      (s = n[4]),
      (u = n[5]),
      (d = n[6]),
      (f = n[7]),
      (p = n[8]),
      (m = n[9]),
      (h = n[10]))
    : (({
        ref: d,
        ariaLabel: i,
        icon: a,
        isActive: p,
        isTerminalInline: s,
        label: u,
        supportingCountLabel: f,
        testId: h,
        variant: m,
        ...r
      } = e),
      (n[0] = e),
      (n[1] = r),
      (n[2] = i),
      (n[3] = a),
      (n[4] = s),
      (n[5] = u),
      (n[6] = d),
      (n[7] = f),
      (n[8] = p),
      (n[9] = m),
      (n[10] = h));
  let g = p !== void 0 && p,
    _ = (m === void 0 ? `default` : m) === `file`,
    v = `disabled` in r && r.disabled,
    y = v ? `cursor-default` : `group cursor-interaction`,
    b =
      !v &&
      (_
        ? `hover:bg-primary-ghost-hover hover:text-default!`
        : `hover:bg-primary-solid hover:text-inverse!`),
    x;
  n[11] !== g || n[12] !== _ || n[13] !== y || n[14] !== b
    ? ((x = t(
        `no-underline!`,
        y,
        b,
        _
          ? `relative flex h-[25px] items-center justify-center gap-1 rounded-xl bg-secondary-soft px-2 text-[10px] leading-[13px] text-secondary-solid! select-none corner-superellipse/1.1`
          : t(
              `flex h-4.5 max-w-[15rem] overflow-hidden rounded-xl pe-2 ps-1 text-[9px] leading-none font-medium select-none`,
              g
                ? `bg-primary-solid text-inverse!`
                : `bg-secondary-soft text-secondary-solid!`,
            ),
      )),
      (n[11] = g),
      (n[12] = _),
      (n[13] = y),
      (n[14] = b),
      (n[15] = x))
    : (x = n[15]);
  let S = x,
    C;
  n[16] !== _ || n[17] !== f
    ? ((C =
        f == null
          ? null
          : (0, l.jsx)(`span`, {
              className: t(
                `text-inherit`,
                _
                  ? `ms-0.5 inline-flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full bg-text-tertiary/15 px-1 text-[8px] leading-none font-semibold group-hover:bg-text-tertiary/20`
                  : `-me-1 flex h-full shrink-0 items-center px-1`,
              ),
              "aria-hidden": `true`,
              children: f,
            })),
      (n[16] = _),
      (n[17] = f),
      (n[18] = C))
    : (C = n[18]);
  let w = C,
    T;
  n[19] !== a || n[20] !== _ || n[21] !== u || n[22] !== w
    ? ((T = _
        ? (0, l.jsxs)(l.Fragment, {
            children: [
              a,
              (0, l.jsx)(`span`, {
                className: `min-w-0 flex-auto truncate`,
                children: u,
              }),
              w,
            ],
          })
        : (0, l.jsxs)(`span`, {
            className: `relative start-0 bottom-0 flex h-full w-full items-center`,
            children: [
              (0, l.jsxs)(`span`, {
                className: `flex min-w-0 flex-1 items-center gap-1`,
                children: [
                  a,
                  (0, l.jsx)(`span`, {
                    className: `max-w-[15ch] min-w-0 grow truncate overflow-hidden text-center`,
                    children: u,
                  }),
                ],
              }),
              w,
            ],
          })),
      (n[19] = a),
      (n[20] = _),
      (n[21] = u),
      (n[22] = w),
      (n[23] = T))
    : (T = n[23]);
  let E = T,
    D = _ && `relative`,
    O = _ && s ? `align-middle` : `relative top-[-0.094rem] translate-y-0.5`,
    k;
  n[24] !== D || n[25] !== O
    ? ((k = t(
        `ms-1 inline-flex max-w-full items-center font-sans select-none`,
        D,
        O,
      )),
      (n[24] = D),
      (n[25] = O),
      (n[26] = k))
    : (k = n[26]);
  let A;
  n[27] !== r || n[28] !== i || n[29] !== S || n[30] !== E || n[31] !== h
    ? ((A =
        `href` in r
          ? (0, l.jsx)(o, {
              className: S,
              href: r.href,
              initiator: `markdown_link_click`,
              "data-testid": h,
              requiresConfirmation: r.requiresConfirmation,
              showHoverActions: r.showHoverActions,
              tooltipContent: r.tooltipContent,
              "aria-label": i,
              onActivate: r.onActivate,
              onClick: r.onClick,
              onAuxClick: r.onAuxClick,
              onUnmodifiedClick: r.onUnmodifiedClick,
              children: E,
            })
          : (0, l.jsx)(`button`, {
              className: S,
              "aria-label": i,
              "data-testid": h,
              disabled: r.disabled,
              type: `button`,
              onClick: r.onClick,
              children: E,
            })),
      (n[27] = r),
      (n[28] = i),
      (n[29] = S),
      (n[30] = E),
      (n[31] = h),
      (n[32] = A))
    : (A = n[32]);
  let j;
  return (
    n[33] !== d || n[34] !== k || n[35] !== A
      ? ((j = (0, l.jsx)(`span`, { ref: d, className: k, children: A })),
        (n[33] = d),
        (n[34] = k),
        (n[35] = A),
        (n[36] = j))
      : (j = n[36]),
    j
  );
}
var c, l;
function u() {
  return (u = e(() => {
    ((c = i()), n(), a(), (l = r()));
  }))();
}
export { u as n, s as t };
//# sourceMappingURL=citation-pill-1ed11914aefb.js.map
