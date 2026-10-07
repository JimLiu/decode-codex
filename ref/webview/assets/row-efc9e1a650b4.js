import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  QT as r,
  Rin as i,
  XT as ee,
  ZO as a,
  _D as o,
  d6 as te,
  ek as s,
  eln as c,
  gD as l,
  i6 as ne,
  q3 as re,
  sfn as u,
  tk as d,
  vtt as f,
} from "./app-shared-122c56612a72.js";
import {
  G2t as p,
  OJ as m,
  cX as h,
  kJ as g,
  lX as _,
  q2t as v,
} from "./app-initial-69cd8dbddec5.js";
function y(e) {
  let n = (0, x.c)(84),
    r,
    a,
    o,
    c,
    u,
    f,
    p,
    g,
    _,
    y,
    C,
    w;
  n[0] === e
    ? ((r = n[1]),
      (a = n[2]),
      (o = n[3]),
      (c = n[4]),
      (u = n[5]),
      (f = n[6]),
      (p = n[7]),
      (g = n[8]),
      (_ = n[9]),
      (y = n[10]),
      (C = n[11]),
      (w = n[12]))
    : (({
        date: r,
        rrule: c,
        scheduleLabel: f,
        scheduleIcon: u,
        status: p,
        oneTime: _,
        canExpand: y,
        title: w,
        expanded: a,
        statusState: g,
        alignTrailingRailToTitle: C,
        ...o
      } = e),
      (n[0] = e),
      (n[1] = r),
      (n[2] = a),
      (n[3] = o),
      (n[4] = c),
      (n[5] = u),
      (n[6] = f),
      (n[7] = p),
      (n[8] = g),
      (n[9] = _),
      (n[10] = y),
      (n[11] = C),
      (n[12] = w));
  let T = _ !== void 0 && _,
    E = y !== void 0 && y,
    D = C !== void 0 && C,
    O = i(),
    k = v(),
    A,
    j,
    M,
    N,
    P,
    F,
    I,
    L,
    R,
    z,
    B,
    V,
    H,
    U,
    W,
    G,
    K,
    q,
    J,
    Y;
  if (
    n[13] !== D ||
    n[14] !== E ||
    n[15] !== r ||
    n[16] !== a ||
    n[17] !== O ||
    n[18] !== k ||
    n[19] !== T ||
    n[20] !== o ||
    n[21] !== c ||
    n[22] !== u ||
    n[23] !== f ||
    n[24] !== p ||
    n[25] !== g ||
    n[26] !== w
  ) {
    let e = r == null ? null : new Date(r),
      i = e?.toDateString() === k.toDateString(),
      _ = new Date(k);
    _.setDate(_.getDate() + 1);
    let v = e?.toDateString() === _.toDateString();
    if (n[47] !== O || n[48] !== T || n[49] !== c || n[50] !== f) {
      let e = s(c);
      ((j = ``),
        T ||
          (j =
            e?.interval === 1
              ? b(d(c).mode === `daily` ? `daily` : e.frequency, O)
              : f),
        (n[47] = O),
        (n[48] = T),
        (n[49] = c),
        (n[50] = f),
        (n[51] = j));
    } else j = n[51];
    ((A = m),
      (N = o),
      (P = w),
      (F = p === `active` ? `default` : `muted`),
      (I = `sidebar`),
      (L = D),
      (R = !1),
      (z = `none`),
      n[52] !== E || n[53] !== a
        ? ((B = E
            ? (0, S.jsx)(`span`, {
                className: a
                  ? `inline-flex text-tertiary`
                  : `hidden text-tertiary group-hover:inline-flex group-focus-visible:inline-flex group-has-[:focus-visible]:inline-flex`,
                children: (0, S.jsx)(`span`, {
                  className: `inline-flex size-5 items-center justify-center`,
                  children: a ? (0, S.jsx)(ne, {}) : (0, S.jsx)(te, {}),
                }),
              })
            : null),
          (n[52] = E),
          (n[53] = a),
          (n[54] = B))
        : (B = n[54]),
      (V = g),
      (H = !0),
      n[55] === p
        ? (U = n[56])
        : ((U =
            p === `completed`
              ? (0, S.jsx)(ee, {
                  tooltipContent: (0, S.jsx)(t, { ...l[p] }),
                  children: (0, S.jsx)(`span`, {
                    className: `inline-flex text-tertiary`,
                    children: (0, S.jsx)(re, {}),
                  }),
                })
              : void 0),
          (n[55] = p),
          (n[56] = U)),
      (J = `flex w-full min-w-0 items-center gap-1 pe-row-y text-xs leading-4 text-tertiary select-none`),
      (Y = !0),
      (M = u),
      (W = `min-w-0 flex-1 truncate`),
      (G =
        p === `paused`
          ? (0, S.jsxs)(S.Fragment, {
              children: [
                (0, S.jsx)(t, {
                  id: `scheduled.sidebar.paused`,
                  defaultMessage: `Paused`,
                  description: `Status shown beside the schedule of a paused task in the Scheduled sidebar`,
                }),
                j || (T && e != null)
                  ? (0, S.jsx)(h, { className: `mx-1` })
                  : null,
              ],
            })
          : null),
      (K =
        p === `completed`
          ? (0, S.jsxs)(S.Fragment, {
              children: [
                (0, S.jsx)(t, { ...l.completed }),
                j || e != null ? (0, S.jsx)(h, {}) : null,
              ],
            })
          : null),
      (q =
        (p !== `paused` || T) && e != null
          ? (0, S.jsxs)(S.Fragment, {
              children: [
                (0, S.jsx)(`span`, {
                  children:
                    i || v
                      ? (0, S.jsx)(t, {
                          id: `scheduled.sidebar.dayAt`,
                          defaultMessage: `{day, select, today {Today} other {Tomorrow}} {time}`,
                          description: `Scheduled task time today or tomorrow`,
                          values: {
                            day: i ? `today` : `tomorrow`,
                            time: O.formatTime(e, {
                              hour: `numeric`,
                              minute: e.getMinutes() === 0 ? void 0 : `2-digit`,
                            }),
                          },
                        })
                      : O.formatDate(e, {
                          month: `short`,
                          day: `numeric`,
                          hour: T ? `numeric` : void 0,
                          minute: T ? `2-digit` : void 0,
                        }),
                }),
                j ? (0, S.jsx)(h, { className: `mx-1` }) : null,
              ],
            })
          : null),
      (n[13] = D),
      (n[14] = E),
      (n[15] = r),
      (n[16] = a),
      (n[17] = O),
      (n[18] = k),
      (n[19] = T),
      (n[20] = o),
      (n[21] = c),
      (n[22] = u),
      (n[23] = f),
      (n[24] = p),
      (n[25] = g),
      (n[26] = w),
      (n[27] = A),
      (n[28] = j),
      (n[29] = M),
      (n[30] = N),
      (n[31] = P),
      (n[32] = F),
      (n[33] = I),
      (n[34] = L),
      (n[35] = R),
      (n[36] = z),
      (n[37] = B),
      (n[38] = V),
      (n[39] = H),
      (n[40] = U),
      (n[41] = W),
      (n[42] = G),
      (n[43] = K),
      (n[44] = q),
      (n[45] = J),
      (n[46] = Y));
  } else
    ((A = n[27]),
      (j = n[28]),
      (M = n[29]),
      (N = n[30]),
      (P = n[31]),
      (F = n[32]),
      (I = n[33]),
      (L = n[34]),
      (R = n[35]),
      (z = n[36]),
      (B = n[37]),
      (V = n[38]),
      (H = n[39]),
      (U = n[40]),
      (W = n[41]),
      (G = n[42]),
      (K = n[43]),
      (q = n[44]),
      (J = n[45]),
      (Y = n[46]));
  let X;
  n[57] === j
    ? (X = n[58])
    : ((X = j ? (0, S.jsx)(`span`, { children: j }) : null),
      (n[57] = j),
      (n[58] = X));
  let Z;
  n[59] !== X || n[60] !== W || n[61] !== G || n[62] !== K || n[63] !== q
    ? ((Z = (0, S.jsxs)(`span`, { className: W, children: [G, K, q, X] })),
      (n[59] = X),
      (n[60] = W),
      (n[61] = G),
      (n[62] = K),
      (n[63] = q),
      (n[64] = Z))
    : (Z = n[64]);
  let Q;
  n[65] !== M || n[66] !== Z || n[67] !== J || n[68] !== Y
    ? ((Q = (0, S.jsxs)(`span`, {
        className: J,
        "data-thread-secondary-title": Y,
        children: [M, Z],
      })),
      (n[65] = M),
      (n[66] = Z),
      (n[67] = J),
      (n[68] = Y),
      (n[69] = Q))
    : (Q = n[69]);
  let $;
  return (
    n[70] !== A ||
    n[71] !== N ||
    n[72] !== P ||
    n[73] !== F ||
    n[74] !== I ||
    n[75] !== L ||
    n[76] !== R ||
    n[77] !== z ||
    n[78] !== B ||
    n[79] !== V ||
    n[80] !== H ||
    n[81] !== U ||
    n[82] !== Q
      ? (($ = (0, S.jsx)(A, {
          ...N,
          title: P,
          titleTone: F,
          variant: I,
          alignTrailingRailToTitle: L,
          secondaryLineWraps: R,
          envIconLocation: z,
          titleSuffix: B,
          statusState: V,
          floatStatusIconsEnd: H,
          idleStatusIndicatorNode: U,
          secondaryLine: Q,
        })),
        (n[70] = A),
        (n[71] = N),
        (n[72] = P),
        (n[73] = F),
        (n[74] = I),
        (n[75] = L),
        (n[76] = R),
        (n[77] = z),
        (n[78] = B),
        (n[79] = V),
        (n[80] = H),
        (n[81] = U),
        (n[82] = Q),
        (n[83] = $))
      : ($ = n[83]),
    $
  );
}
function b(e, t) {
  switch (e) {
    case `hourly`:
      return t.formatMessage({
        id: `scheduled.sidebar.hourly`,
        defaultMessage: `Hourly`,
        description: `Scheduled task recurrence frequency`,
      });
    case `daily`:
      return t.formatMessage({
        id: `scheduled.sidebar.daily`,
        defaultMessage: `Daily`,
        description: `Scheduled task recurrence frequency`,
      });
    case `weekly`:
      return t.formatMessage({
        id: `scheduled.sidebar.weekly`,
        defaultMessage: `Weekly`,
        description: `Scheduled task recurrence frequency`,
      });
    case `monthly`:
      return t.formatMessage({
        id: `scheduled.sidebar.monthly`,
        defaultMessage: `Monthly`,
        description: `Scheduled task recurrence frequency`,
      });
    case `yearly`:
      return t.formatMessage({
        id: `scheduled.sidebar.yearly`,
        defaultMessage: `Yearly`,
        description: `Scheduled task recurrence frequency`,
      });
  }
}
var x, S;
function C() {
  return (C = e(() => {
    ((x = u()), n(), a(), o(), _(), f(), r(), p(), g(), (S = c()));
  }))();
}
export { C as n, y as t };
//# sourceMappingURL=row-efc9e1a650b4.js.map
