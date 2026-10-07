import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Gp as t,
  Hcn as n,
  Hp as r,
  Kp as i,
  LE as a,
  ME as o,
  Oin as s,
  PE as c,
  Q3 as l,
  QT as u,
  RE as d,
  Rin as f,
  Ucn as p,
  V8t as m,
  Vp as h,
  XT as g,
  cC as _,
  cfn as v,
  eln as y,
  gC as b,
  gIt as x,
  hIt as S,
  mC as C,
  oC as w,
  pC as T,
  q8t as E,
  r6 as D,
  sfn as O,
  vYt as k,
  vtt as A,
} from "./app-shared-122c56612a72.js";
import { ku as j } from "./app-primary-1a9a7a89414a.js";
function M(e) {
  let t = (0, N.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, P.jsx)(`div`, {
          className: `grid grid-cols-[minmax(0,--spacing(30))_minmax(0,1fr)] items-start gap-x-3 gap-y-1.5 px-4 py-2`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var N, P;
function F() {
  return (F = e(() => {
    ((N = O()), (P = y()));
  }))();
}
var I, L, R;
function z() {
  return (z = e(() => {
    ((I = `_numericInput_1ui1c_1`),
      (L = `_colorInput_1ui1c_19`),
      (R = { numericInput: I, colorInput: L }));
  }))();
}
function B(e) {
  let t = (0, K.c)(15),
    {
      dropdownPortalContainer: n,
      editorState: r,
      isEditable: i,
      onReset: a,
      onValueChange: o,
    } = e,
    s = r.annotationControls;
  if (s.controls.length === 0) return null;
  let c;
  if (
    t[0] !== s.controls ||
    t[1] !== n ||
    t[2] !== r.annotationControlChanges ||
    t[3] !== i ||
    t[4] !== a ||
    t[5] !== o
  ) {
    let e;
    (t[7] !== n ||
    t[8] !== r.annotationControlChanges ||
    t[9] !== i ||
    t[10] !== a ||
    t[11] !== o
      ? ((e = (e) =>
          (0, J.jsx)(
            V,
            {
              change: r.annotationControlChanges?.find(
                (t) => t.callback === e.callback,
              ) ?? {
                callback: e.callback,
                previousValue: e.currentValue,
                value: e.currentValue ?? S(e),
              },
              control: e,
              dropdownPortalContainer: n,
              isEditable: i,
              onReset: () => a(e.callback),
              onValueChange: (t) => o(e.callback, t),
            },
            e.callback,
          )),
        (t[7] = n),
        (t[8] = r.annotationControlChanges),
        (t[9] = i),
        (t[10] = a),
        (t[11] = o),
        (t[12] = e))
      : (e = t[12]),
      (c = s.controls.map(e)),
      (t[0] = s.controls),
      (t[1] = n),
      (t[2] = r.annotationControlChanges),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = c));
  } else c = t[6];
  let l;
  return (
    t[13] === c
      ? (l = t[14])
      : ((l = (0, J.jsx)(J.Fragment, { children: c })),
        (t[13] = c),
        (t[14] = l)),
    l
  );
}
function V(e) {
  let r = (0, K.c)(39),
    {
      change: i,
      control: s,
      dropdownPortalContainer: c,
      isEditable: l,
      onReset: u,
      onValueChange: d,
    } = e,
    p = f(),
    m = (0, q.useId)(),
    _ = l && i.previousValue != null && i.value !== i.previousValue,
    v;
  r[0] !== s.label || r[1] !== p
    ? ((v = p.formatMessage(
        {
          id: `browserSidebarDesignEditor.resetProperty`,
          defaultMessage: `Reset {property}`,
          description: `Accessible label for resetting a design tweak property in the in-app browser design edit card`,
        },
        { property: s.label },
      )),
      (r[0] = s.label),
      (r[1] = p),
      (r[2] = v))
    : (v = r[2]);
  let y = v,
    b;
  r[3] === s.label
    ? (b = r[4])
    : ((b = (0, J.jsx)(`span`, { className: `truncate`, children: s.label })),
      (r[3] = s.label),
      (r[4] = b));
  let x;
  r[5] !== s.label || r[6] !== c || r[7] !== b
    ? ((x = (0, J.jsx)(g, {
        delayOpen: !0,
        openWhen: `trigger-overflows`,
        portalContainer: c,
        tooltipContent: s.label,
        children: b,
      })),
      (r[5] = s.label),
      (r[6] = c),
      (r[7] = b),
      (r[8] = x))
    : (x = r[8]);
  let S;
  r[9] !== s.label ||
  r[10] !== s.reference ||
  r[11] !== c ||
  r[12] !== p ||
  r[13] !== m
    ? ((S =
        s.reference == null
          ? null
          : (0, J.jsxs)(J.Fragment, {
              children: [
                (0, J.jsx)(`span`, {
                  id: m,
                  className: `sr-only`,
                  dir: `ltr`,
                  children: s.reference,
                }),
                (0, J.jsx)(g, {
                  cloneCustomTrigger: !0,
                  delayOpen: !0,
                  interactive: !0,
                  portalContainer: c,
                  tooltipContent: (0, J.jsx)(`span`, {
                    className: `font-mono text-xs select-text`,
                    dir: `ltr`,
                    children: s.reference,
                  }),
                  children: (0, J.jsx)(o, {
                    "aria-label": p.formatMessage(
                      {
                        id: `browserSidebarDesignEditor.annotationControls.reference`,
                        defaultMessage: `Reference for {property}`,
                        description: `Accessible label for a code icon that shows the site's design-system reference for a named annotation control`,
                      },
                      { property: s.label },
                    ),
                    color: `secondary`,
                    radius: `full`,
                    size: `iconSm`,
                    uniform: !0,
                    children: (0, J.jsx)(`span`, {
                      className: `inline-flex`,
                      children: (0, J.jsx)(a, {
                        className: `text-tertiary`,
                        asset: h,
                      }),
                    }),
                  }),
                }),
              ],
            })),
      (r[9] = s.label),
      (r[10] = s.reference),
      (r[11] = c),
      (r[12] = p),
      (r[13] = m),
      (r[14] = S))
    : (S = r[14]);
  let C;
  r[15] !== x || r[16] !== S
    ? ((C = (0, J.jsxs)(`span`, {
        className: `flex min-h-7 min-w-0 items-center gap-2 text-base text-secondary select-none`,
        children: [x, S],
      })),
      (r[15] = x),
      (r[16] = S),
      (r[17] = C))
    : (C = r[17]);
  let w = s.type !== `toggle` && `w-48`,
    T;
  r[18] === w
    ? (T = r[19])
    : ((T = n(`relative flex max-w-full min-w-0 items-center justify-end`, w)),
      (r[18] = w),
      (r[19] = T));
  let E;
  r[20] !== c || r[21] !== u || r[22] !== y || r[23] !== _
    ? ((E = _
        ? (0, J.jsx)(`span`, {
            className: `absolute end-full top-1/2 me-1.5 -translate-y-1/2`,
            children: (0, J.jsx)(g, {
              cloneCustomTrigger: !0,
              portalContainer: c,
              tooltipContent: y,
              children: (0, J.jsx)(o, {
                "aria-label": y,
                color: `ghost`,
                size: `iconSm`,
                uniform: !0,
                onClick: u,
                children: (0, J.jsx)(`span`, {
                  className: `inline-flex`,
                  children: (0, J.jsx)(a, { asset: t }),
                }),
              }),
            }),
          })
        : null),
      (r[20] = c),
      (r[21] = u),
      (r[22] = y),
      (r[23] = _),
      (r[24] = E))
    : (E = r[24]);
  let D = s.reference == null ? void 0 : m,
    O;
  r[25] !== i ||
  r[26] !== s ||
  r[27] !== c ||
  r[28] !== l ||
  r[29] !== d ||
  r[30] !== D
    ? ((O = (0, J.jsx)(H, {
        ariaDescribedBy: D,
        change: i,
        control: s,
        dropdownPortalContainer: c,
        isEditable: l,
        onValueChange: d,
      })),
      (r[25] = i),
      (r[26] = s),
      (r[27] = c),
      (r[28] = l),
      (r[29] = d),
      (r[30] = D),
      (r[31] = O))
    : (O = r[31]);
  let k;
  r[32] !== O || r[33] !== T || r[34] !== E
    ? ((k = (0, J.jsx)(`span`, {
        className: `flex min-h-7 min-w-0 items-center justify-end ps-6`,
        children: (0, J.jsxs)(`span`, { className: T, children: [E, O] }),
      })),
      (r[32] = O),
      (r[33] = T),
      (r[34] = E),
      (r[35] = k))
    : (k = r[35]);
  let A;
  return (
    r[36] !== k || r[37] !== C
      ? ((A = (0, J.jsxs)(`div`, { className: `contents`, children: [C, k] })),
        (r[36] = k),
        (r[37] = C),
        (r[38] = A))
      : (A = r[38]),
    A
  );
}
function H(e) {
  let t = (0, K.c)(60),
    {
      ariaDescribedBy: r,
      change: i,
      control: a,
      dropdownPortalContainer: o,
      isEditable: s,
      onValueChange: c,
    } = e;
  if (a.type === `select`) {
    let e;
    if (t[0] !== i.value || t[1] !== a.options) {
      let n;
      (t[3] === i.value
        ? (n = t[4])
        : ((n = (e) => e.value === i.value), (t[3] = i.value), (t[4] = n)),
        (e = a.options.find(n)),
        (t[0] = i.value),
        (t[1] = a.options),
        (t[2] = e));
    } else e = t[2];
    let u = e?.label ?? String(i.value),
      d = a.label,
      f;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((f = n(
          `min-w-0 rounded-lg border border-primary-outline bg-primary-soft text-default shadow-sm outline-none transition-colors focus-within:border-ring focus-within:ring-1 focus-within:ring-ring`,
          `w-full`,
          `flex min-h-7 min-w-0 cursor-interaction items-center gap-2 overflow-hidden px-3 text-start`,
        )),
        (t[5] = f))
      : (f = t[5]);
    let p = s ? void 0 : u,
      m = i.value === i.previousValue ? `text-tertiary` : `text-default`,
      h;
    t[6] === m
      ? (h = t[7])
      : ((h = n(`min-w-0 flex-1 truncate font-mono text-xs`, m)),
        (t[6] = m),
        (t[7] = h));
    let g;
    t[8] !== u || t[9] !== h
      ? ((g = (0, J.jsx)(`span`, { className: h, children: u })),
        (t[8] = u),
        (t[9] = h),
        (t[10] = g))
      : (g = t[10]);
    let v;
    t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((v = (0, J.jsx)(D, { className: `text-tertiary` })), (t[11] = v))
      : (v = t[11]);
    let y;
    t[12] !== r || t[13] !== a.label || t[14] !== p || t[15] !== g
      ? ((y = (0, J.jsxs)(`button`, {
          "aria-describedby": r,
          "aria-label": d,
          className: f,
          title: p,
          type: `button`,
          children: [g, v],
        })),
        (t[12] = r),
        (t[13] = a.label),
        (t[14] = p),
        (t[15] = g),
        (t[16] = y))
      : (y = t[16]);
    let b = y,
      x = !s,
      S;
    if (t[17] !== i.value || t[18] !== a.options || t[19] !== c) {
      let e;
      (t[21] !== i.value || t[22] !== c
        ? ((e = (e) =>
            (0, J.jsx)(
              _.Item,
              {
                className: `wrap-anywhere`,
                allowWrap: !0,
                rightIcon:
                  e.value === i.value
                    ? (0, J.jsx)(l, {
                        className: `opacity-75 group-hover:opacity-100 group-focus:opacity-100`,
                      })
                    : null,
                onSelect: () => c(e.value),
                children: e.label,
              },
              e.value,
            )),
          (t[21] = i.value),
          (t[22] = c),
          (t[23] = e))
        : (e = t[23]),
        (S = a.options.map(e)),
        (t[17] = i.value),
        (t[18] = a.options),
        (t[19] = c),
        (t[20] = S));
    } else S = t[20];
    let C;
    t[24] === S
      ? (C = t[25])
      : ((C = (0, J.jsx)(_.Section, {
          className: `flex max-h-[220px] flex-col overflow-y-auto`,
          children: S,
        })),
        (t[24] = S),
        (t[25] = C));
    let T;
    return (
      t[26] !== o || t[27] !== x || t[28] !== C || t[29] !== b
        ? ((T = (0, J.jsx)(w, {
            align: `end`,
            contentWidth: `sm`,
            disabled: x,
            portalContainer: o,
            triggerButton: b,
            children: C,
          })),
          (t[26] = o),
          (t[27] = x),
          (t[28] = C),
          (t[29] = b),
          (t[30] = T))
        : (T = t[30]),
      T
    );
  }
  if (a.type === `toggle`) {
    let e = i.value === !0,
      n = !s,
      o;
    return (
      t[31] !== r ||
      t[32] !== a.label ||
      t[33] !== c ||
      t[34] !== e ||
      t[35] !== n
        ? ((o = (0, J.jsx)(C, {
            "aria-describedby": r,
            ariaLabel: a.label,
            checked: e,
            disabled: n,
            onChange: c,
          })),
          (t[31] = r),
          (t[32] = a.label),
          (t[33] = c),
          (t[34] = e),
          (t[35] = n),
          (t[36] = o))
        : (o = t[36]),
      o
    );
  }
  if (a.type === `color`) {
    let e = !s,
      n = i.value !== i.previousValue,
      o =
        typeof i.value == `string`
          ? i.value
          : (a.defaultValue ?? a.currentValue ?? `#ffffff`),
      l;
    return (
      t[37] !== r ||
      t[38] !== a.label ||
      t[39] !== c ||
      t[40] !== e ||
      t[41] !== n ||
      t[42] !== o
        ? ((l = (0, J.jsx)(U, {
            ariaDescribedBy: r,
            ariaLabel: a.label,
            disabled: e,
            isEdited: n,
            maxLength: 512,
            value: o,
            onValueChange: c,
          })),
          (t[37] = r),
          (t[38] = a.label),
          (t[39] = c),
          (t[40] = e),
          (t[41] = n),
          (t[42] = o),
          (t[43] = l))
        : (l = t[43]),
      l
    );
  }
  let u =
      typeof i.value == `number`
        ? i.value
        : (a.defaultValue ?? a.currentValue ?? a.min),
    d = !s,
    f;
  t[44] === c
    ? (f = t[45])
    : ((f = (e) => c(e.currentTarget.valueAsNumber)), (t[44] = c), (t[45] = f));
  let p;
  t[46] !== r ||
  t[47] !== a.label ||
  t[48] !== a.max ||
  t[49] !== a.min ||
  t[50] !== a.step ||
  t[51] !== d ||
  t[52] !== f ||
  t[53] !== u
    ? ((p = (0, J.jsx)(`input`, {
        "aria-describedby": r,
        "aria-label": a.label,
        className: `w-0 min-w-0 flex-1 cursor-interaction`,
        disabled: d,
        max: a.max,
        min: a.min,
        step: a.step,
        type: `range`,
        value: u,
        onChange: f,
      })),
      (t[46] = r),
      (t[47] = a.label),
      (t[48] = a.max),
      (t[49] = a.min),
      (t[50] = a.step),
      (t[51] = d),
      (t[52] = f),
      (t[53] = u),
      (t[54] = p))
    : (p = t[54]);
  let m;
  t[55] === u
    ? (m = t[56])
    : ((m = (0, J.jsx)(`span`, {
        className: `min-w-6 shrink-0 text-end font-mono text-xs text-secondary tabular-nums`,
        children: u,
      })),
      (t[55] = u),
      (t[56] = m));
  let h;
  return (
    t[57] !== p || t[58] !== m
      ? ((h = (0, J.jsxs)(`span`, {
          className: `flex w-full min-w-0 items-center gap-2`,
          children: [p, m],
        })),
        (t[57] = p),
        (t[58] = m),
        (t[59] = h))
      : (h = t[59]),
    h
  );
}
function U(e) {
  let t = (0, K.c)(36),
    {
      ariaDescribedBy: r,
      ariaLabel: i,
      disabled: a,
      isEdited: o,
      maxLength: s,
      placeholderValue: c,
      value: l,
      onValueChange: u,
    } = e,
    [d, f] = (0, q.useState)(null);
  d != null && d.value !== l && f(null);
  let p;
  t[0] !== d || t[1] !== l
    ? ((p = d?.value === l ? d.text : W(l)), (t[0] = d), (t[1] = l), (t[2] = p))
    : (p = t[2]);
  let m = p,
    h;
  t[3] === c
    ? (h = t[4])
    : ((h = c == null ? void 0 : W(c)), (t[3] = c), (t[4] = h));
  let g = h,
    _;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = n(
        `min-w-0 rounded-lg border border-primary-outline bg-primary-soft text-default shadow-sm outline-none transition-colors focus-within:border-ring focus-within:ring-1 focus-within:ring-ring`,
        `w-full`,
        `flex min-h-7 min-w-0 items-center gap-2 px-2`,
      )),
      (t[5] = _))
    : (_ = t[5]);
  let v;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = n(
        R.colorInput,
        `h-5 w-5 shrink-0 cursor-interaction overflow-hidden rounded-md border border-default bg-transparent p-0`,
      )),
      (t[6] = v))
    : (v = t[6]);
  let y = l || c,
    b;
  t[7] === y ? (b = t[8]) : ((b = G(y)), (t[7] = y), (t[8] = b));
  let x;
  t[9] === u
    ? (x = t[10])
    : ((x = (e) => {
        (f(null), u(e.target.value));
      }),
      (t[9] = u),
      (t[10] = x));
  let S;
  t[11] !== r || t[12] !== i || t[13] !== a || t[14] !== b || t[15] !== x
    ? ((S = (0, J.jsx)(`input`, {
        "aria-describedby": r,
        "aria-label": i,
        className: v,
        disabled: a,
        type: `color`,
        value: b,
        onChange: x,
      })),
      (t[11] = r),
      (t[12] = i),
      (t[13] = a),
      (t[14] = b),
      (t[15] = x),
      (t[16] = S))
    : (S = t[16]);
  let C = !o && `text-tertiary`,
    w;
  t[17] === C
    ? (w = t[18])
    : ((w = n(
        `min-w-0 appearance-none border-0 bg-transparent font-mono text-default outline-none ring-0 placeholder:text-tertiary focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0`,
        `h-7 w-full truncate text-start text-xs`,
        C,
      )),
      (t[17] = C),
      (t[18] = w));
  let T;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = () => f(null)), (t[19] = T))
    : (T = t[19]);
  let E;
  t[20] !== u || t[21] !== l
    ? ((E = (e) => {
        let t = e.target.value;
        if (!Y.test(t)) {
          f({ value: l, text: t });
          return;
        }
        (f(null), u(t));
      }),
      (t[20] = u),
      (t[21] = l),
      (t[22] = E))
    : (E = t[22]);
  let D;
  t[23] !== r ||
  t[24] !== i ||
  t[25] !== a ||
  t[26] !== s ||
  t[27] !== w ||
  t[28] !== E ||
  t[29] !== g ||
  t[30] !== m ||
  t[31] !== l
    ? ((D = (0, J.jsx)(`input`, {
        "aria-describedby": r,
        "aria-label": i,
        className: w,
        dir: `ltr`,
        disabled: a,
        maxLength: s,
        value: m,
        placeholder: g,
        title: l,
        onBlur: T,
        onChange: E,
      })),
      (t[23] = r),
      (t[24] = i),
      (t[25] = a),
      (t[26] = s),
      (t[27] = w),
      (t[28] = E),
      (t[29] = g),
      (t[30] = m),
      (t[31] = l),
      (t[32] = D))
    : (D = t[32]);
  let O;
  return (
    t[33] !== D || t[34] !== S
      ? ((O = (0, J.jsxs)(`span`, { className: _, children: [S, D] })),
        (t[33] = D),
        (t[34] = S),
        (t[35] = O))
      : (O = t[35]),
    O
  );
}
function W(e) {
  return e
    .match(/^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/i)
    ?.slice(1)
    .every((e) => Number(e) <= 255)
    ? m(e)
    : e;
}
function G(e) {
  let t = e?.trim() ?? ``,
    n = t.match(Y);
  if (n != null) {
    let e = n[1];
    return e.length <= 4
      ? `#${e
          .slice(0, 3)
          .split(``)
          .map((e) => `${e}${e}`)
          .join(``)}`
      : `#${e.slice(0, 6)}`;
  }
  let r = t.match(/^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/i);
  return r == null
    ? `#000000`
    : `#${r
        .slice(1, 4)
        .map((e) => Math.min(255, Number(e)).toString(16).padStart(2, `0`))
        .join(``)}`;
}
var K, q, J, Y;
function X() {
  return (X = e(() => {
    ((K = O()),
      i(),
      r(),
      p(),
      k(),
      x(),
      (q = v()),
      s(),
      c(),
      T(),
      d(),
      A(),
      b(),
      u(),
      z(),
      (J = y()),
      (Y = /^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i));
  }))();
}
function Z() {
  return (Z = e(() => {
    E();
  }))();
}
function Q() {
  return (Q = e(() => {
    (E(), Z(), j());
  }))();
}
function ee(e, t, n) {
  let r = e.annotationControls.controls.find((e) => e.callback === t);
  if (r == null) return e;
  let i = e.annotationControlChanges ?? [],
    a = i.find((e) => e.callback === t),
    o = a == null ? r.currentValue : a.previousValue,
    s = { callback: t, previousValue: o, value: n ?? o ?? S(r) };
  return {
    ...e,
    annotationControlChanges:
      a == null ? [...i, s] : i.map((e) => (e.callback === t ? s : e)),
  };
}
function $() {
  return ($ = e(() => {
    (x(), E(), Q());
  }))();
}
export { R as a, F as c, X as i, ee as n, z as o, B as r, M as s, $ as t };
//# sourceMappingURL=design-editor-state-b0f945784883.js.map
