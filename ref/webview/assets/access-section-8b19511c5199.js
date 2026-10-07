import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  KS as t,
  ME as n,
  Mst as r,
  Nin as i,
  Nst as a,
  Oin as o,
  PE as s,
  YS as c,
  cC as l,
  eln as u,
  i6 as d,
  oC as f,
  pC as p,
  sfn as m,
  vtt as h,
} from "./app-shared-122c56612a72.js";
function g(e) {
  let t = (0, v.c)(37),
    { disabled: i, options: a, renderLabel: o, value: s, onChange: c } = e,
    u = i !== void 0 && i,
    p;
  if (t[0] !== a || t[1] !== s) {
    let e;
    (t[3] === s
      ? (e = t[4])
      : ((e = (e) => e.value === s), (t[3] = s), (t[4] = e)),
      (p = a.find(e)),
      (t[0] = a),
      (t[1] = s),
      (t[2] = p));
  } else p = t[2];
  let m = p,
    h,
    g;
  t[5] === u
    ? ((h = t[6]), (g = t[7]))
    : ((h = (e) => {
        u && [`Enter`, ` `, `ArrowDown`].includes(e.key) && e.preventDefault();
      }),
      (g = (e) => {
        u && e.preventDefault();
      }),
      (t[5] = u),
      (t[6] = h),
      (t[7] = g));
  let b = m?.icon,
    x;
  t[8] === b
    ? (x = t[9])
    : ((x = (0, y.jsx)(`span`, {
        className: `flex size-9 shrink-0 items-center justify-center rounded-full bg-text/10`,
        children: b,
      })),
      (t[8] = b),
      (t[9] = x));
  let S;
  t[10] !== o || t[11] !== s
    ? ((S = o(s)), (t[10] = o), (t[11] = s), (t[12] = S))
    : (S = t[12]);
  let C;
  t[13] === S
    ? (C = t[14])
    : ((C = (0, y.jsx)(`span`, { className: `truncate`, children: S })),
      (t[13] = S),
      (t[14] = C));
  let w;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, y.jsx)(d, { className: `text-codex-description` })),
      (t[15] = w))
    : (w = t[15]);
  let T;
  t[16] !== u || t[17] !== h || t[18] !== g || t[19] !== x || t[20] !== C
    ? ((T = (0, y.jsxs)(n, {
        className: `min-w-0 gap-3 text-start text-base`,
        color: `ghostMuted`,
        disabled: u,
        focusRing: `inset`,
        size: `inline`,
        type: `button`,
        onKeyDown: h,
        onPointerDown: g,
        children: [x, C, w],
      })),
      (t[16] = u),
      (t[17] = h),
      (t[18] = g),
      (t[19] = x),
      (t[20] = C),
      (t[21] = T))
    : (T = t[21]);
  let E;
  if (t[22] !== u || t[23] !== c || t[24] !== a || t[25] !== o || t[26] !== s) {
    let e;
    (t[28] !== u || t[29] !== c || t[30] !== o || t[31] !== s
      ? ((e = (e) =>
          (0, y.jsx)(
            l.Item,
            {
              disabled: u || e.disabled,
              focusableWhenDisabled: e.disabled && e.tooltipText != null,
              leftIcon: e.icon,
              rightIconAsset: e.value === s ? r : void 0,
              SubText:
                e.description == null
                  ? void 0
                  : (0, y.jsx)(y.Fragment, { children: e.description }),
              subTextAllowWrap: !0,
              tooltipText: e.tooltipText,
              onSelect: () => {
                !u && !e.disabled && c(e.value);
              },
              children: o(e.value),
            },
            e.value,
          )),
        (t[28] = u),
        (t[29] = c),
        (t[30] = o),
        (t[31] = s),
        (t[32] = e))
      : (e = t[32]),
      (E = a.filter(_).map(e)),
      (t[22] = u),
      (t[23] = c),
      (t[24] = a),
      (t[25] = o),
      (t[26] = s),
      (t[27] = E));
  } else E = t[27];
  let D;
  return (
    t[33] !== u || t[34] !== T || t[35] !== E
      ? ((D = (0, y.jsx)(f, {
          align: `start`,
          contentWidth: `menu`,
          disabled: u,
          triggerButton: T,
          children: E,
        })),
        (t[33] = u),
        (t[34] = T),
        (t[35] = E),
        (t[36] = D))
      : (D = t[36]),
    D
  );
}
function _(e) {
  return !e.hidden;
}
var v, y;
function b() {
  return (b = e(() => {
    ((v = m()), a(), s(), p(), h(), (y = u()));
  }))();
}
function x({
  children: e,
  title: n = (0, S.jsx)(i, {
    id: `shareDialog.whoHasAccess`,
    defaultMessage: `Who has access`,
    description: `Heading above the audience, people, groups, and permissions in a share dialog`,
  }),
}) {
  return (0, S.jsx)(t, {
    children: (0, S.jsxs)(`div`, {
      className: `flex flex-col gap-3`,
      children: [
        (0, S.jsx)(`div`, {
          className: `text-base font-medium select-none`,
          children: n,
        }),
        e,
      ],
    }),
  });
}
var S;
function C() {
  return (C = e(() => {
    (o(), c(), (S = u()));
  }))();
}
export { b as i, C as n, g as r, x as t };
//# sourceMappingURL=access-section-8b19511c5199.js.map
