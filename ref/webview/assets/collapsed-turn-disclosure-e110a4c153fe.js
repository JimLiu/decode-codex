import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  ME as n,
  Nin as r,
  Oin as i,
  PE as a,
  QT as o,
  RC as s,
  Ucn as c,
  XT as l,
  eln as u,
  sfn as d,
  zC as f,
} from "./app-shared-122c56612a72.js";
import {
  Kl as p,
  Um as m,
  Wm as h,
  ql as g,
} from "./app-primary-1a9a7a89414a.js";
import {
  o as _,
  t as v,
} from "./automatic-approval-review-details-3ad78ee53aba.js";
function y(e) {
  let t = (0, x.c)(17),
    {
      collapsedMessageCount: n,
      workedDurationMs: i,
      workedForItem: a,
      className: o,
    } = e;
  if (a != null) {
    let e;
    return (
      t[0] !== o ||
      t[1] !== a.completedAtMs ||
      t[2] !== a.startedAtMs ||
      t[3] !== a.status
        ? ((e = (0, S.jsx)(p, {
            className: o,
            status: a.status,
            startedAtMs: a.startedAtMs,
            completedAtMs: a.completedAtMs,
          })),
          (t[0] = o),
          (t[1] = a.completedAtMs),
          (t[2] = a.startedAtMs),
          (t[3] = a.status),
          (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  if (i != null) {
    let e = o ?? `text-tertiary`,
      n;
    t[5] === i ? (n = t[6]) : ((n = m(i)), (t[5] = i), (t[6] = n));
    let a;
    t[7] === n
      ? (a = t[8])
      : ((a = (0, S.jsx)(r, {
          id: `localConversation.workedFor`,
          defaultMessage: `Worked for {time}`,
          description: `Divider shown between agent activity and the final assistant response in a completed turn`,
          values: { time: n },
        })),
        (t[7] = n),
        (t[8] = a));
    let s;
    return (
      t[9] !== e || t[10] !== a
        ? ((s = (0, S.jsx)(`span`, { className: e, children: a })),
          (t[9] = e),
          (t[10] = a),
          (t[11] = s))
        : (s = t[11]),
      s
    );
  }
  let s = o ?? `text-tertiary`,
    c;
  t[12] === n
    ? (c = t[13])
    : ((c = (0, S.jsx)(r, {
        id: `localConversation.previousMessagesSummary`,
        defaultMessage: `{count, plural, one {# previous message} other {# previous messages}}`,
        description: `Summary shown in collapsed turns when no worked-for duration is available`,
        values: { count: n },
      })),
      (t[12] = n),
      (t[13] = c));
  let l;
  return (
    t[14] !== s || t[15] !== c
      ? ((l = (0, S.jsx)(`span`, { className: s, children: c })),
        (t[14] = s),
        (t[15] = c),
        (t[16] = l))
      : (l = t[16]),
    l
  );
}
function b(e) {
  let i = (0, x.c)(26),
    {
      collapsedMessageCount: a,
      deniedActionCount: o,
      workedDurationMs: c,
      workedForItem: u,
      isCollapsed: d,
      onFocus: f,
      onBlur: p,
      onPointerEnter: m,
      onPointerLeave: h,
      onToggle: g,
    } = e,
    _ = o === void 0 ? 0 : o,
    b = _ > 0 && `w-full`,
    C;
  i[0] === b
    ? (C = i[1])
    : ((C = t(`inline-flex max-w-full flex-wrap text-size-chat`, b)),
      (i[0] = b),
      (i[1] = C));
  let w = !d,
    T;
  i[2] !== a || i[3] !== c || i[4] !== u
    ? ((T = (0, S.jsx)(`span`, {
        children: (0, S.jsx)(y, {
          className: `text-inherit`,
          collapsedMessageCount: a,
          workedDurationMs: c,
          workedForItem: u,
        }),
      })),
      (i[2] = a),
      (i[3] = c),
      (i[4] = u),
      (i[5] = T))
    : (T = i[5]);
  let E = d ? `rotate-0` : `rotate-90`,
    D;
  i[6] === E
    ? (D = i[7])
    : ((D = t(`icon-2xs transition-transform duration-basic`, E)),
      (i[6] = E),
      (i[7] = D));
  let O;
  i[8] === D
    ? (O = i[9])
    : ((O = (0, S.jsx)(s, { className: D })), (i[8] = D), (i[9] = O));
  let k;
  i[10] === _
    ? (k = i[11])
    : ((k =
        _ > 0
          ? (0, S.jsx)(l, {
              closeOnTriggerClick: !0,
              tooltipContent: (0, S.jsx)(r, {
                id: `localConversation.deniedActionsTooltip`,
                defaultMessage: `{count, plural, one {Auto-review denied # action. View the action and why it was denied.} other {Auto-review denied # actions. View the actions and why they were denied.}}`,
                description: `Tooltip for the denied-action count beside Worked for. Clicking this part of the disclosure opens or closes the turn's activity, where denial details can be viewed.`,
                values: { count: _ },
              }),
              children: (0, S.jsxs)(`span`, {
                className: `ms-auto inline-flex items-center gap-1 text-secondary`,
                "data-denied-action-count": !0,
                children: [
                  (0, S.jsx)(v, {}),
                  (0, S.jsx)(r, {
                    id: `localConversation.deniedActionsCount`,
                    defaultMessage: `{count, plural, one {# denied action} other {# denied actions}}`,
                    description: `Historical number of actions denied by auto-review in this turn, shown beside Worked for. Approving a retry does not remove a past denial from this count.`,
                    values: { count: _ },
                  }),
                ],
              }),
            })
          : null),
      (i[10] = _),
      (i[11] = k));
  let A;
  i[12] !== p ||
  i[13] !== f ||
  i[14] !== m ||
  i[15] !== h ||
  i[16] !== g ||
  i[17] !== C ||
  i[18] !== w ||
  i[19] !== T ||
  i[20] !== O ||
  i[21] !== k
    ? ((A = (0, S.jsx)(`div`, {
        className: `text-size-chat text-secondary`,
        children: (0, S.jsxs)(n, {
          className: C,
          color: `ghostTertiary`,
          radius: `small`,
          size: `inline`,
          "aria-expanded": w,
          onFocus: f,
          onBlur: p,
          onPointerEnter: m,
          onPointerLeave: h,
          onClick: g,
          children: [T, O, k],
        }),
      })),
      (i[12] = p),
      (i[13] = f),
      (i[14] = m),
      (i[15] = h),
      (i[16] = g),
      (i[17] = C),
      (i[18] = w),
      (i[19] = T),
      (i[20] = O),
      (i[21] = k),
      (i[22] = A))
    : (A = i[22]);
  let j;
  i[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, S.jsx)(`div`, {
        className: `pt-1 text-size-chat text-secondary`,
        children: (0, S.jsx)(`div`, {
          className: `w-full border-t border-default`,
        }),
      })),
      (i[23] = j))
    : (j = i[23]);
  let M;
  return (
    i[24] === A
      ? (M = i[25])
      : ((M = (0, S.jsxs)(S.Fragment, { children: [A, j] })),
        (i[24] = A),
        (i[25] = M)),
    M
  );
}
var x, S;
function C() {
  return (C = e(() => {
    ((x = d()), c(), i(), a(), o(), f(), _(), h(), g(), (S = u()));
  }))();
}
export { y as n, C as r, b as t };
//# sourceMappingURL=collapsed-turn-disclosure-e110a4c153fe.js.map
