import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Qin as r,
  Zin as i,
  eln as a,
  gsn as o,
  i6 as s,
  qin as c,
  sfn as l,
  vtt as u,
} from "./app-shared-122c56612a72.js";
import { HR as d, VR as f } from "./app-initial-69cd8dbddec5.js";
function p(e) {
  let n = (0, h.c)(42),
    {
      alignOffset: i,
      options: a,
      disabled: c,
      indicatorVariant: l,
      renderLabel: u,
      mixed: f,
      opticallyAlign: p,
      removeLabel: _,
      sideOffset: v,
      size: y,
      variant: b,
      value: x,
      onChange: S,
      onRemoveAccess: C,
    } = e,
    w = c !== void 0 && c,
    T = l === void 0 ? `checkmark` : l,
    E = f !== void 0 && f,
    D = y === void 0 ? `sm` : y,
    O = (b === void 0 ? `default` : b) === `inline` ? `sm` : void 0,
    k;
  n[0] !== E || n[1] !== u || n[2] !== x
    ? ((k = E
        ? (0, g.jsx)(t, {
            id: `shareDialog.mixedRoles`,
            defaultMessage: `Mixed`,
            description: `Role selector label when selected sharing recipients have different permissions`,
          })
        : u(x)),
      (n[0] = E),
      (n[1] = u),
      (n[2] = x),
      (n[3] = k))
    : (k = n[3]);
  let A;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, g.jsx)(s, {})), (n[4] = A))
    : (A = n[4]);
  let j;
  n[5] !== w || n[6] !== p || n[7] !== D || n[8] !== O || n[9] !== k
    ? ((j = (0, g.jsxs)(o, {
        color: `secondary`,
        variant: `ghost`,
        size: D,
        pill: !0,
        gutterSize: O,
        opticallyAlign: p,
        disabled: w,
        children: [k, A],
      })),
      (n[5] = w),
      (n[6] = p),
      (n[7] = D),
      (n[8] = O),
      (n[9] = k),
      (n[10] = j))
    : (j = n[10]);
  let M;
  n[11] !== w || n[12] !== j
    ? ((M = (0, g.jsx)(d.Trigger, { disabled: w, children: j })),
      (n[11] = w),
      (n[12] = j),
      (n[13] = M))
    : (M = n[13]);
  let N = E ? `` : x,
    P;
  n[14] !== S || n[15] !== a
    ? ((P = (e) => {
        let t = a.find((t) => t.value === e);
        t != null && S?.(t.value);
      }),
      (n[14] = S),
      (n[15] = a),
      (n[16] = P))
    : (P = n[16]);
  let F;
  if (n[17] !== w || n[18] !== T || n[19] !== a || n[20] !== u) {
    let e;
    (n[22] !== w || n[23] !== T || n[24] !== u
      ? ((e = (e) =>
          (0, g.jsx)(
            r,
            {
              content: e.tooltipText,
              children: (0, g.jsx)(d.RadioItem, {
                indicatorVariant: T,
                value: e.value,
                disabled: w || e.disabled,
                "aria-label": e.ariaLabel,
                "aria-description": e.description,
                children: (0, g.jsxs)(`span`, {
                  className: `flex max-w-64 min-w-0 flex-1 flex-col`,
                  children: [
                    (0, g.jsx)(`span`, { children: u(e.value) }),
                    e.description == null
                      ? null
                      : (0, g.jsx)(`span`, {
                          className: `text-sm text-pretty whitespace-normal text-secondary`,
                          children: e.description,
                        }),
                  ],
                }),
              }),
            },
            e.value,
          )),
        (n[22] = w),
        (n[23] = T),
        (n[24] = u),
        (n[25] = e))
      : (e = n[25]),
      (F = a.map(e)),
      (n[17] = w),
      (n[18] = T),
      (n[19] = a),
      (n[20] = u),
      (n[21] = F));
  } else F = n[21];
  let I;
  n[26] !== N || n[27] !== P || n[28] !== F
    ? ((I = (0, g.jsx)(d.RadioGroup, { value: N, onChange: P, children: F })),
      (n[26] = N),
      (n[27] = P),
      (n[28] = F),
      (n[29] = I))
    : (I = n[29]);
  let L;
  n[30] !== w || n[31] !== C || n[32] !== _
    ? ((L =
        C == null
          ? null
          : (0, g.jsxs)(g.Fragment, {
              children: [
                (0, g.jsx)(d.Separator, {}),
                (0, g.jsx)(d.Item, {
                  color: `danger`,
                  disabled: w,
                  onSelect: C,
                  children: _,
                }),
              ],
            })),
      (n[30] = w),
      (n[31] = C),
      (n[32] = _),
      (n[33] = L))
    : (L = n[33]);
  let R;
  n[34] !== i || n[35] !== v || n[36] !== I || n[37] !== L
    ? ((R = (0, g.jsxs)(d.Content, {
        align: `end`,
        alignOffset: i,
        minWidth: `auto`,
        sideOffset: v,
        children: [I, L],
      })),
      (n[34] = i),
      (n[35] = v),
      (n[36] = I),
      (n[37] = L),
      (n[38] = R))
    : (R = n[38]);
  let z;
  return (
    n[39] !== M || n[40] !== R
      ? ((z = (0, g.jsx)(`span`, {
          className: `inline-flex`,
          role: `presentation`,
          onMouseDown: m,
          children: (0, g.jsxs)(d, { children: [M, R] }),
        })),
        (n[39] = M),
        (n[40] = R),
        (n[41] = z))
      : (z = n[41]),
    z
  );
}
function m(e) {
  return e.stopPropagation();
}
var h, g;
function _() {
  return (_ = e(() => {
    ((h = l()), c(), f(), i(), n(), u(), (g = a()));
  }))();
}
export { _ as n, p as t };
//# sourceMappingURL=modal-permission-dropdown-954b1f549c6b.js.map
