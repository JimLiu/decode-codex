import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Ucn as i,
  cfn as a,
  eln as o,
  k6 as s,
  sfn as c,
  vtt as l,
} from "./app-shared-122c56612a72.js";
import { r as u } from "./payment-method-display-ffff0d3ecb4f.js";
import { r as d } from "./billing-state-8665b37187da.js";
import { n as f, t as p } from "./display-114d83666abf.js";
function m(e) {
  let t = (0, _.c)(4),
    { children: n, "aria-label": r, "aria-labelledby": i } = e,
    a;
  return (
    t[0] !== r || t[1] !== i || t[2] !== n
      ? ((a = (0, v.jsx)(`ul`, {
          className: `divide-y divide-(--border-default) overflow-hidden rounded-2xl border border-(--border-default)`,
          role: `radiogroup`,
          "aria-label": r,
          "aria-labelledby": i,
          children: n,
        })),
        (t[0] = r),
        (t[1] = i),
        (t[2] = n),
        (t[3] = a))
      : (a = t[3]),
    a
  );
}
function h(e) {
  let n = (0, _.c)(46),
    {
      ref: r,
      name: i,
      value: a,
      selected: o,
      disabled: s,
      title: c,
      subtitle: l,
      imageUrl: u,
      fallbackIcon: d,
      statusBadge: f,
      actions: p,
      onSelect: m,
    } = e,
    h = s
      ? `cursor-not-allowed opacity-60`
      : `cursor-pointer hover:bg-black/[0.02] dark:hover:bg-white/[0.06]`,
    g;
  n[0] === h
    ? (g = n[1])
    : ((g = t(`group relative flex min-h-16 items-center gap-4 px-4 py-3`, h)),
      (n[0] = h),
      (n[1] = g));
  let y;
  n[2] !== m || n[3] !== a
    ? ((y = () => m(a)), (n[2] = m), (n[3] = a), (n[4] = y))
    : (y = n[4]);
  let b;
  n[5] !== s ||
  n[6] !== i ||
  n[7] !== r ||
  n[8] !== o ||
  n[9] !== y ||
  n[10] !== a
    ? ((b = (0, v.jsx)(`input`, {
        ref: r,
        className: `peer sr-only`,
        type: `radio`,
        name: i,
        value: a,
        checked: o,
        disabled: s,
        onChange: y,
      })),
      (n[5] = s),
      (n[6] = i),
      (n[7] = r),
      (n[8] = o),
      (n[9] = y),
      (n[10] = a),
      (n[11] = b))
    : (b = n[11]);
  let x = o
      ? `border-(--text-primary) bg-(--text-primary)`
      : `border-(--border-heavy) bg-transparent`,
    S =
      !s &&
      `peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--text-primary)`,
    C;
  n[12] !== x || n[13] !== S
    ? ((C = t(
        `flex h-5 w-5 shrink-0 items-center justify-center rounded-full border`,
        x,
        S,
      )),
      (n[12] = x),
      (n[13] = S),
      (n[14] = C))
    : (C = n[14]);
  let w;
  n[15] === o
    ? (w = n[16])
    : ((w = o
        ? (0, v.jsx)(`span`, {
            className: `h-2 w-2 rounded-full bg-(--bg-primary)`,
          })
        : null),
      (n[15] = o),
      (n[16] = w));
  let T;
  n[17] !== C || n[18] !== w
    ? ((T = (0, v.jsx)(`span`, {
        "aria-hidden": !0,
        className: C,
        children: w,
      })),
      (n[17] = C),
      (n[18] = w),
      (n[19] = T))
    : (T = n[19]);
  let E;
  n[20] !== d || n[21] !== u
    ? ((E = u
        ? (0, v.jsx)(`img`, {
            src: u,
            alt: ``,
            className: `h-5 w-6 object-contain`,
          })
        : d),
      (n[20] = d),
      (n[21] = u),
      (n[22] = E))
    : (E = n[22]);
  let D;
  n[23] === E
    ? (D = n[24])
    : ((D = (0, v.jsx)(`div`, {
        "aria-hidden": !0,
        className: `flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-(--border-default) bg-(--bg-primary)`,
        children: E,
      })),
      (n[23] = E),
      (n[24] = D));
  let O;
  n[25] === c
    ? (O = n[26])
    : ((O = (0, v.jsx)(`p`, {
        className: `truncate text-sm font-semibold text-(--text-primary)`,
        children: c,
      })),
      (n[25] = c),
      (n[26] = O));
  let k;
  n[27] !== f || n[28] !== O
    ? ((k = (0, v.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-2`,
        children: [O, f],
      })),
      (n[27] = f),
      (n[28] = O),
      (n[29] = k))
    : (k = n[29]);
  let A;
  n[30] === l
    ? (A = n[31])
    : ((A = l
        ? (0, v.jsx)(`p`, {
            className: `truncate text-[13px] leading-4 text-(--text-secondary)`,
            children: l,
          })
        : null),
      (n[30] = l),
      (n[31] = A));
  let j;
  n[32] !== k || n[33] !== A
    ? ((j = (0, v.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 flex-col gap-1`,
        children: [k, A],
      })),
      (n[32] = k),
      (n[33] = A),
      (n[34] = j))
    : (j = n[34]);
  let M;
  n[35] !== D || n[36] !== j
    ? ((M = (0, v.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 items-center gap-3`,
        children: [D, j],
      })),
      (n[35] = D),
      (n[36] = j),
      (n[37] = M))
    : (M = n[37]);
  let N;
  n[38] !== M || n[39] !== b || n[40] !== T
    ? ((N = (0, v.jsxs)(`label`, {
        className: `cursor-inherit flex min-w-0 flex-1 items-center gap-4`,
        children: [b, T, M],
      })),
      (n[38] = M),
      (n[39] = b),
      (n[40] = T),
      (n[41] = N))
    : (N = n[41]);
  let P;
  return (
    n[42] !== p || n[43] !== N || n[44] !== g
      ? ((P = (0, v.jsx)(`li`, {
          children: (0, v.jsxs)(`div`, { className: g, children: [N, p] }),
        })),
        (n[42] = p),
        (n[43] = N),
        (n[44] = g),
        (n[45] = P))
      : (P = n[45]),
    P
  );
}
function g(e) {
  let n = (0, _.c)(6),
    { children: r, variant: i } = e,
    a =
      i === `expired`
        ? `bg-[#FB6A2229] text-[#923B0F]`
        : `bg-[#0285FF21] text-[#004F99]`,
    o = i === `new` && `dark:text-[#7CC4FF]`,
    s;
  n[0] !== a || n[1] !== o
    ? ((s = t(
        `rounded-full px-1 py-0 text-center text-[11px] leading-4 font-semibold tracking-[0px]`,
        a,
        o,
      )),
      (n[0] = a),
      (n[1] = o),
      (n[2] = s))
    : (s = n[2]);
  let c;
  return (
    n[3] !== r || n[4] !== s
      ? ((c = (0, v.jsx)(`span`, { className: s, children: r })),
        (n[3] = r),
        (n[4] = s),
        (n[5] = c))
      : (c = n[5]),
    c
  );
}
var _, v;
function y() {
  return (y = e(() => {
    ((_ = c()), i(), (v = o()));
  }))();
}
function b(e) {
  let t = (0, x.c)(21),
    {
      ref: r,
      methods: i,
      selected: a,
      placeholder: o,
      disabled: c,
      isMethodDisabled: l,
      onSelect: d,
      "aria-label": f,
    } = e,
    _ = (0, S.useId)(),
    v;
  t[0] !== l || t[1] !== i || t[2] !== a
    ? ((v = a != null && !l?.(a) ? a : i?.find((e) => !l?.(e))),
      (t[0] = l),
      (t[1] = i),
      (t[2] = a),
      (t[3] = v))
    : (v = t[3]);
  let y = v,
    b = a == null ? `text-sm text-secondary` : `sr-only`,
    w;
  t[4] !== _ || t[5] !== o || t[6] !== b
    ? ((w = (0, C.jsx)(`p`, { id: _, className: b, children: o })),
      (t[4] = _),
      (t[5] = o),
      (t[6] = b),
      (t[7] = w))
    : (w = t[7]);
  let T;
  t[8] !== f ||
  t[9] !== c ||
  t[10] !== y?.id ||
  t[11] !== l ||
  t[12] !== _ ||
  t[13] !== i ||
  t[14] !== d ||
  t[15] !== r ||
  t[16] !== a?.id
    ? ((T =
        i != null && i.length > 0
          ? (0, C.jsx)(m, {
              "aria-label": f,
              "aria-labelledby": f == null ? _ : void 0,
              children: i.map((e) => {
                let t = p(e);
                return (0, C.jsx)(
                  h,
                  {
                    ref: e.id === y?.id ? r : void 0,
                    name: _,
                    value: e.id,
                    selected: e.id === a?.id,
                    disabled: c || l?.(e) === !0,
                    title: t.label,
                    subtitle: t.description,
                    imageUrl: t.imageUrl,
                    fallbackIcon: (0, C.jsx)(s, {}),
                    statusBadge: u(e)
                      ? (0, C.jsx)(g, {
                          variant: `expired`,
                          children: (0, C.jsx)(n, {
                            id: `settings.consumerBilling.expiredCard`,
                            defaultMessage: `Expired`,
                            description: `Badge for a saved card whose expiration date has passed`,
                          }),
                        })
                      : null,
                    onSelect: d,
                  },
                  e.id,
                );
              }),
            })
          : null),
      (t[8] = f),
      (t[9] = c),
      (t[10] = y?.id),
      (t[11] = l),
      (t[12] = _),
      (t[13] = i),
      (t[14] = d),
      (t[15] = r),
      (t[16] = a?.id),
      (t[17] = T))
    : (T = t[17]);
  let E;
  return (
    t[18] !== w || t[19] !== T
      ? ((E = (0, C.jsxs)(`div`, {
          className: `flex flex-col gap-3 [--bg-primary:var(--color-surface)] [--border-default:var(--color-border)] [--border-heavy:var(--color-border-strong)] [--text-primary:var(--color-text)] [--text-secondary:var(--color-text-secondary)]`,
          children: [w, T],
        })),
        (t[18] = w),
        (t[19] = T),
        (t[20] = E))
      : (E = t[20]),
    E
  );
}
var x, S, C;
function w() {
  return (w = e(() => {
    ((x = c()), y(), (S = a()), r(), l(), d(), f(), (C = o()));
  }))();
}
export { w as n, b as t };
//# sourceMappingURL=selector-77af68b7ebad.js.map
