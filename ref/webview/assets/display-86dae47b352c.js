import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $D as t,
  KO as n,
  LE as r,
  Nin as i,
  Oin as a,
  RE as o,
  ZD as s,
  ZO as c,
  _D as l,
  cO as u,
  cfn as d,
  df as f,
  eln as p,
  ff as m,
  gD as h,
  iO as g,
  nO as _,
  rO as v,
  sfn as y,
} from "./app-shared-122c56612a72.js";
import {
  Bln as b,
  Lln as x,
  Mln as S,
  Nln as C,
  Pln as w,
  Rln as T,
  zln as E,
} from "./app-initial-69cd8dbddec5.js";
import { n as D, t as O } from "./cloud-automation-actions-8aae5021e104.js";
function k(e) {
  let t = (0, A.c)(28),
    {
      ref: n,
      title: a,
      subtitle: o,
      ariaLabel: s,
      canOpen: c,
      onOpen: l,
      openLabel: u,
      actions: d,
    } = e,
    p = (0, j.useId)(),
    m = (0, j.useId)(),
    h = d;
  if (d == null && c) {
    let e;
    t[0] === u
      ? (e = t[1])
      : ((e =
          u ??
          (0, M.jsx)(i, {
            id: `automation.updateDirective.open`,
            defaultMessage: `Open`,
            description: `Button label for opening an automation from a task message`,
          })),
        (t[0] = u),
        (t[1] = e));
    let n;
    (t[2] === e
      ? (n = t[3])
      : ((n = (0, M.jsx)(T, { label: e })), (t[2] = e), (t[3] = n)),
      (h = n));
  }
  let g;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, M.jsx)(x, {
        children: (0, M.jsx)(r, { asset: f, "aria-hidden": !0 }),
      })),
      (t[4] = g))
    : (g = t[4]);
  let _;
  t[5] !== a || t[6] !== m
    ? ((_ = (0, M.jsx)(`span`, { id: m, children: a })),
      (t[5] = a),
      (t[6] = m),
      (t[7] = _))
    : (_ = t[7]);
  let v;
  t[8] !== p || t[9] !== o
    ? ((v = o ? (0, M.jsx)(`span`, { id: p, children: o }) : null),
      (t[8] = p),
      (t[9] = o),
      (t[10] = v))
    : (v = t[10]);
  let y;
  t[11] === h
    ? (y = t[12])
    : ((y =
        h == null
          ? null
          : (0, M.jsx)(`span`, {
              className: `pointer-events-auto flex shrink-0 items-center gap-1`,
              children: h,
            })),
      (t[11] = h),
      (t[12] = y));
  let b;
  t[13] !== _ || t[14] !== v || t[15] !== y
    ? ((b = (0, M.jsx)(E, {
        className: `pointer-events-none relative z-10`,
        icon: g,
        title: _,
        subtitle: v,
        trailing: y,
      })),
      (t[13] = _),
      (t[14] = v),
      (t[15] = y),
      (t[16] = b))
    : (b = t[16]);
  let w = b,
    D = s == null ? m : void 0,
    O = o ? p : void 0,
    k = !c,
    N = d == null ? w : null,
    P;
  t[17] !== s ||
  t[18] !== l ||
  t[19] !== n ||
  t[20] !== D ||
  t[21] !== O ||
  t[22] !== k ||
  t[23] !== N
    ? ((P = (0, M.jsx)(C, {
        ref: n,
        "aria-label": s,
        "aria-labelledby": D,
        "aria-describedby": O,
        disabled: k,
        onClick: l,
        children: N,
      })),
      (t[17] = s),
      (t[18] = l),
      (t[19] = n),
      (t[20] = D),
      (t[21] = O),
      (t[22] = k),
      (t[23] = N),
      (t[24] = P))
    : (P = t[24]);
  let F = d == null ? null : w,
    I;
  return (
    t[25] !== P || t[26] !== F
      ? ((I = (0, M.jsx)(S, {
          as: `span`,
          className: `mt-3 select-none`,
          children: (0, M.jsxs)(`span`, {
            className: `group/resource-card relative`,
            "data-automation-card": !0,
            children: [P, F],
          }),
        })),
        (t[25] = P),
        (t[26] = F),
        (t[27] = I))
      : (I = t[27]),
    I
  );
}
var A, j, M;
function N() {
  return (N = e(() => {
    ((A = y()), m(), (j = d()), a(), o(), b(), (M = p()));
  }))();
}
function P(e) {
  let t = (0, I.c)(3),
    { item: n, onEdit: r } = e,
    i;
  return (
    t[0] !== n || t[1] !== r
      ? ((i = (0, L.jsx)(O, { item: n, onEdit: r, renderActions: F })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function F(e) {
  let { runNowAction: t, editAction: n } = e;
  return (0, L.jsxs)(L.Fragment, {
    children: [
      n == null
        ? null
        : (0, L.jsx)(w, {
            disabled: n.disabled,
            onClick: n.onSelect,
            children: (0, L.jsx)(i, {
              id: `settings.automations.edit`,
              defaultMessage: `Edit`,
              description: `Menu item for editing a scheduled task`,
            }),
          }),
      t == null
        ? null
        : (0, L.jsx)(w, {
            disabled: t.disabled,
            onClick: t.onSelectAsync ?? t.onSelect,
            children: (0, L.jsx)(i, {
              id: `settings.automations.runNow`,
              defaultMessage: `Run now`,
              description: `Button label for running an automation immediately`,
            }),
          }),
    ],
  });
}
var I, L;
function R() {
  return (R = e(() => {
    ((I = y()), a(), D(), b(), (L = p()));
  }))();
}
function z(e, r, i) {
  let a = r != null && g(r.automation) === `completed`,
    o = !a && (r?.automation.is_enabled ?? e.isEnabled),
    c = r == null ? e.title : s(r);
  if (!o)
    return {
      isEnabled: o,
      nextRunAt: null,
      scheduleLabel: a
        ? i.formatMessage(h.completed)
        : i.formatMessage(h.paused),
      title: c,
    };
  let l = r?.automation.schedule ?? e.schedule,
    u =
      (/^DTSTART[;:]/m.test(l) && !/^RRULE:/m.test(l)) ||
      /(?:^|[;:])COUNT=1(?:;|$)/m.test(l),
    d = r == null ? (e.nextRunAt ?? null) : t(r),
    f;
  return (
    (f = u
      ? n({
          rrule: l,
          nextRunAt: d == null ? null : Date.parse(d),
          intl: i,
          fallbackMessage: i.formatMessage({
            id: `settings.automations.rruleSummaryFallback`,
            defaultMessage: `Custom schedule`,
            description: `Fallback label when RRULE summary cannot be generated`,
          }),
        })
      : r == null
        ? e.displaySchedule?.trim() ||
          n({
            rrule: _(e.schedule),
            intl: i,
            fallbackMessage: i.formatMessage({
              id: `settings.automations.rruleSummaryFallback`,
              defaultMessage: `Custom schedule`,
              description: `Fallback label when RRULE summary cannot be generated`,
            }),
          })
        : v(r, i)),
    { isEnabled: o, nextRunAt: d, scheduleLabel: f, title: c }
  );
}
function B() {
  return (B = e(() => {
    (c(), l(), u());
  }))();
}
export { k as a, R as i, B as n, N as o, P as r, z as t };
//# sourceMappingURL=display-86dae47b352c.js.map
