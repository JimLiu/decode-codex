import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BO as t,
  Din as n,
  Ey as r,
  Fy as i,
  Gdn as a,
  ME as o,
  Nin as s,
  Ny as c,
  Oin as l,
  PE as u,
  QMt as d,
  Rdn as f,
  Rin as p,
  Sdn as m,
  Ty as h,
  ZO as g,
  aS as ee,
  c6 as te,
  cO as _,
  cfn as v,
  d6 as y,
  ek as b,
  eln as x,
  f7t as S,
  i6 as C,
  oS as w,
  rO as T,
  rS as ne,
  sfn as E,
  tNt as D,
  tS as O,
  udn as k,
  vtt as A,
  y7t as j,
} from "./app-shared-122c56612a72.js";
import {
  l as M,
  n as N,
  o as P,
  t as re,
  u as ie,
} from "./schedule-draft-7ab5d6eee4c0.js";
import {
  a as F,
  c as I,
  d as L,
  f as R,
  g as z,
  i as B,
  l as V,
  n as ae,
  o as oe,
  r as H,
  s as U,
  u as se,
} from "./automation-frequency-section-5fa30e5f7829.js";
function ce(e) {
  let t = (0, K.c)(85),
    { value: n, onChange: r } = e,
    i = p(),
    [a, c] = (0, q.useState)(!1),
    [l, u] = (0, q.useState)(G),
    d,
    f,
    m,
    h,
    g,
    _,
    v,
    b,
    x,
    S,
    w,
    T,
    E,
    D;
  if (t[0] !== i || t[1] !== l || t[2] !== r || t[3] !== a || t[4] !== n) {
    let e = new Date(l.getFullYear(), l.getMonth() + 1, 0).getDate();
    ((f = O),
      (h = a),
      t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((g = (e) => {
            if (e) {
              let e = new Date();
              u(new Date(e.getFullYear(), e.getMonth(), 1));
            }
            c(e);
          }),
          (t[19] = g))
        : (g = t[19]));
    let p;
    t[20] === i
      ? (p = t[21])
      : ((p = i.formatMessage({
          id: `automations.editor.schedule.monthlyDate`,
          defaultMessage: `Monthly date`,
          description: `Label for the monthly day-of-month calendar control`,
        })),
        (t[20] = i),
        (t[21] = p));
    let k;
    t[22] === n
      ? (k = t[23])
      : ((k = (0, J.jsx)(`span`, {
          className: `truncate`,
          children: (0, J.jsx)(s, {
            id: `automations.editor.schedule.everyMonthOnDay`,
            defaultMessage: `Every month on the {day, selectordinal, one {#st} two {#nd} few {#rd} other {#th}}`,
            description: `Summary text for a monthly schedule day selection`,
            values: { day: n },
          }),
        })),
        (t[22] = n),
        (t[23] = k));
    let A;
    (t[24] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((A = (0, J.jsx)(C, {})), (t[24] = A))
      : (A = t[24]),
      t[25] !== p || t[26] !== k
        ? ((_ = (0, J.jsx)(ee, {
            asChild: !0,
            children: (0, J.jsxs)(o, {
              color: `ghost`,
              size: `composerPill`,
              "aria-label": p,
              children: [k, A],
            }),
          })),
          (t[25] = p),
          (t[26] = k),
          (t[27] = _))
        : (_ = t[27]),
      (d = ne),
      (T = `end`),
      (E = `content`),
      (D = `menu`),
      (S = `flex flex-col gap-3 text-sm select-none`));
    let j;
    t[28] !== i || t[29] !== l
      ? ((j = i.formatDate(l, { month: `long`, year: `numeric` })),
        (t[28] = i),
        (t[29] = l),
        (t[30] = j))
      : (j = t[30]);
    let M;
    t[31] === j
      ? (M = t[32])
      : ((M = (0, J.jsx)(`span`, { className: `font-medium`, children: j })),
        (t[31] = j),
        (t[32] = M));
    let N;
    t[33] === i
      ? (N = t[34])
      : ((N = i.formatMessage({
          id: `automations.editor.schedule.previousMonth`,
          defaultMessage: `Previous month`,
          description: `Accessible label for moving the monthly calendar backward`,
        })),
        (t[33] = i),
        (t[34] = N));
    let P;
    t[35] === l
      ? (P = t[36])
      : ((P = () => u(new Date(l.getFullYear(), l.getMonth() - 1, 1))),
        (t[35] = l),
        (t[36] = P));
    let re;
    t[37] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((re = (0, J.jsx)(te, {})), (t[37] = re))
      : (re = t[37]);
    let ie;
    t[38] !== N || t[39] !== P
      ? ((ie = (0, J.jsx)(o, {
          color: `ghost`,
          radius: `full`,
          size: `iconCircle`,
          "aria-label": N,
          onClick: P,
          children: re,
        })),
        (t[38] = N),
        (t[39] = P),
        (t[40] = ie))
      : (ie = t[40]);
    let F;
    t[41] === i
      ? (F = t[42])
      : ((F = i.formatMessage({
          id: `automations.editor.schedule.nextMonth`,
          defaultMessage: `Next month`,
          description: `Accessible label for moving the monthly calendar forward`,
        })),
        (t[41] = i),
        (t[42] = F));
    let I;
    t[43] === l
      ? (I = t[44])
      : ((I = () => u(new Date(l.getFullYear(), l.getMonth() + 1, 1))),
        (t[43] = l),
        (t[44] = I));
    let L;
    t[45] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((L = (0, J.jsx)(y, {})), (t[45] = L))
      : (L = t[45]);
    let R;
    t[46] !== F || t[47] !== I
      ? ((R = (0, J.jsx)(o, {
          color: `ghost`,
          radius: `full`,
          size: `iconCircle`,
          "aria-label": F,
          onClick: I,
          children: L,
        })),
        (t[46] = F),
        (t[47] = I),
        (t[48] = R))
      : (R = t[48]);
    let z;
    (t[49] !== ie || t[50] !== R
      ? ((z = (0, J.jsxs)(`div`, {
          className: `flex gap-1`,
          children: [ie, R],
        })),
        (t[49] = ie),
        (t[50] = R),
        (t[51] = z))
      : (z = t[51]),
      t[52] !== M || t[53] !== z
        ? ((w = (0, J.jsxs)(`div`, {
            className: `flex items-center justify-between gap-3`,
            children: [M, z],
          })),
          (t[52] = M),
          (t[53] = z),
          (t[54] = w))
        : (w = t[54]),
      (m = `grid grid-cols-7 gap-1`),
      t[55] === i
        ? (v = t[56])
        : ((v = Array.from({ length: 7 }, (e, t) =>
            (0, J.jsx)(
              `span`,
              {
                className: `flex size-8 items-center justify-center text-xs text-secondary`,
                children: i.formatDate(new Date(2021, 0, 3 + t), {
                  weekday: `narrow`,
                }),
              },
              t,
            ),
          )),
          (t[55] = i),
          (t[56] = v)),
      t[57] === l
        ? (b = t[58])
        : ((b = Array.from({ length: l.getDay() }, W)),
          (t[57] = l),
          (t[58] = b)));
    let B;
    (t[59] !== i || t[60] !== l || t[61] !== r || t[62] !== n
      ? ((B = (e, t) => {
          let a = t + 1;
          return (0, J.jsx)(
            o,
            {
              "aria-label": i.formatDate(
                new Date(l.getFullYear(), l.getMonth(), a),
                { dateStyle: `long` },
              ),
              "aria-pressed": a === n,
              color: a === n ? `primary` : `ghostActive`,
              radius: `full`,
              size: `iconCircle`,
              onClick: () => {
                (r(a), c(!1));
              },
              children: a,
            },
            a,
          );
        }),
        (t[59] = i),
        (t[60] = l),
        (t[61] = r),
        (t[62] = n),
        (t[63] = B))
      : (B = t[63]),
      (x = Array.from({ length: e }, B)),
      (t[0] = i),
      (t[1] = l),
      (t[2] = r),
      (t[3] = a),
      (t[4] = n),
      (t[5] = d),
      (t[6] = f),
      (t[7] = m),
      (t[8] = h),
      (t[9] = g),
      (t[10] = _),
      (t[11] = v),
      (t[12] = b),
      (t[13] = x),
      (t[14] = S),
      (t[15] = w),
      (t[16] = T),
      (t[17] = E),
      (t[18] = D));
  } else
    ((d = t[5]),
      (f = t[6]),
      (m = t[7]),
      (h = t[8]),
      (g = t[9]),
      (_ = t[10]),
      (v = t[11]),
      (b = t[12]),
      (x = t[13]),
      (S = t[14]),
      (w = t[15]),
      (T = t[16]),
      (E = t[17]),
      (D = t[18]));
  let k;
  t[64] !== m || t[65] !== v || t[66] !== b || t[67] !== x
    ? ((k = (0, J.jsxs)(`div`, { className: m, children: [v, b, x] })),
      (t[64] = m),
      (t[65] = v),
      (t[66] = b),
      (t[67] = x),
      (t[68] = k))
    : (k = t[68]);
  let A;
  t[69] !== k || t[70] !== S || t[71] !== w
    ? ((A = (0, J.jsxs)(`div`, { className: S, children: [w, k] })),
      (t[69] = k),
      (t[70] = S),
      (t[71] = w),
      (t[72] = A))
    : (A = t[72]);
  let j;
  t[73] !== d || t[74] !== A || t[75] !== T || t[76] !== E || t[77] !== D
    ? ((j = (0, J.jsx)(d, { align: T, size: E, variant: D, children: A })),
      (t[73] = d),
      (t[74] = A),
      (t[75] = T),
      (t[76] = E),
      (t[77] = D),
      (t[78] = j))
    : (j = t[78]);
  let M;
  return (
    t[79] !== f || t[80] !== h || t[81] !== g || t[82] !== _ || t[83] !== j
      ? ((M = (0, J.jsxs)(f, { open: h, onOpenChange: g, children: [_, j] })),
        (t[79] = f),
        (t[80] = h),
        (t[81] = g),
        (t[82] = _),
        (t[83] = j),
        (t[84] = M))
      : (M = t[84]),
    M
  );
}
function W(e, t) {
  return (0, J.jsx)(`span`, {}, `blank-${t}`);
}
function G() {
  return new Date(new Date().getFullYear(), new Date().getMonth(), 1);
}
var K, q, J;
function Y() {
  return (Y = e(() => {
    ((K = E()), (q = v()), l(), u(), A(), w(), (J = x()));
  }))();
}
function X(e) {
  let n = (0, Z.c)(124),
    {
      afterScheduleRows: r,
      automation: i,
      draft: a,
      onChange: o,
      sharedPreview: l,
      weekdayLabelFormat: u,
      form: d,
    } = e,
    f = l !== void 0 && l,
    m = d !== void 0 && d,
    g = p(),
    ee = j(D),
    te,
    _,
    v,
    y,
    x,
    S,
    C,
    w,
    ne,
    E,
    O,
    k,
    A,
    M,
    F,
    L,
    z,
    V,
    H;
  if (
    n[0] !== i ||
    n[1] !== ee ||
    n[2] !== a ||
    n[3] !== m ||
    n[4] !== g ||
    n[5] !== o ||
    n[6] !== f ||
    n[7] !== u
  ) {
    w = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = fe.safeParse(
          ee
            ?.getDynamicConfig(`208167308`)
            .get(`automation_capabilities`, null),
        ),
        r = e.success ? e.data.allowed_frequencies?.filter(ue) : void 0;
      ((_ = a.scheduleConfig), (y = i.timing_mode === `condition_watch`));
      let l;
      (n[27] === _.time
        ? (l = n[28])
        : ((l = P(_.time)), (n[27] = _.time), (n[28] = l)),
        (L = l),
        (v =
          _.mode === `daily` ||
          _.mode === `weekdays` ||
          _.mode === `weekly` ||
          _.mode === `monthly` ||
          (_.oneTimeDate != null && i.timing_mode === `flexible_schedule`)));
      let d =
          N(i).scheduleConfig.mode === `custom` &&
          ![`daily`, `weekly`, `monthly`].includes(
            i.schedule_components.frequency,
          ),
        p = _.mode === `custom` ? b(_.customRrule) : null,
        D = _.mode === `custom` && !d && p != null,
        j;
      (n[29] !== a || n[30] !== o
        ? ((j = (e) =>
            o({ ...a, scheduleConfig: e, scheduleDirty: !0, rawRrule: null })),
          (n[29] = a),
          (n[30] = o),
          (n[31] = j))
        : (j = n[31]),
        (H = j));
      let B;
      n[32] !== _ || n[33] !== H
        ? ((B = (e) =>
            H({
              ..._,
              time: e.time,
              weekdays: e.weekdays,
              monthDay: e.monthDays[0],
              customRrule: t(e),
            })),
          (n[32] = _),
          (n[33] = H),
          (n[34] = B))
        : (B = n[34]);
      let U = B,
        W;
      n[35] !== i || n[36] !== _ || n[37] !== H
        ? ((W = (e) => {
            e !== _.mode && H(ie(i, _, e));
          }),
          (n[35] = i),
          (n[36] = _),
          (n[37] = H),
          (n[38] = W))
        : (W = n[38]);
      let G = W,
        K;
      n[39] === _.mode
        ? (K = n[40])
        : ((K = (e) => e.id === _.mode), (n[39] = _.mode), (n[40] = K));
      let q = R.find(K),
        J = R.filter(
          (e) => r == null || r.includes(e.id === `weekdays` ? `weekly` : e.id),
        ),
        Y;
      (n[41] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Y = new Intl.DateTimeFormat(`sv-SE`, {
            year: `numeric`,
            month: `2-digit`,
            day: `2-digit`,
            hour: `2-digit`,
            minute: `2-digit`,
            hourCycle: `h23`,
          }).format(new Date())),
          (n[41] = Y))
        : (Y = n[41]),
        (V = Y));
      let X;
      n[42] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((X = [`morning`, `afternoon`, `evening`, `night`]), (n[42] = X))
        : (X = n[42]);
      let Z;
      n[43] === _.oneTimeDate
        ? (Z = n[44])
        : ((Z = X.filter(
            (e) => _.oneTimeDate == null || `${_.oneTimeDate} ${re[e]}` >= V,
          )),
          (n[43] = _.oneTimeDate),
          (n[44] = Z));
      let pe;
      if (
        (n[45] !== g || n[46] !== Z
          ? ((pe = Z.map((e) => ({ id: e, label: g.formatMessage($[e]) }))),
            (n[45] = g),
            (n[46] = Z),
            (n[47] = pe))
          : (pe = n[47]),
        (z = pe),
        m && y)
      ) {
        let e;
        n[48] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(s, { ...$.repeat })), (n[48] = e))
          : (e = n[48]);
        let t;
        (n[49] === i
          ? (t = n[50])
          : ((t = (0, Q.jsx)(h, {
              variant: `input`,
              children: (0, Q.jsx)(c, {
                variant: `nested`,
                label: e,
                control: (0, Q.jsx)(`span`, {
                  className: `text-tertiary`,
                  children: (0, Q.jsx)(de, { automation: i }),
                }),
              }),
            })),
            (n[49] = i),
            (n[50] = t)),
          (w = t));
        break bb0;
      }
      ((C = `flex flex-col gap-5`),
        (te = h),
        (ne = f ? `outlined` : `default`),
        n[51] !== i || n[52] !== y
          ? ((E = y
              ? (0, Q.jsx)(c, {
                  label: (0, Q.jsx)(s, { ...$.repeat }),
                  control: (0, Q.jsx)(de, { automation: i }),
                })
              : null),
            (n[51] = i),
            (n[52] = y),
            (n[53] = E))
          : (E = n[53]),
        n[54] !== i || n[55] !== g || n[56] !== y || n[57] !== f
          ? ((O =
              y && f
                ? (0, Q.jsx)(c, {
                    label: T({ automation: i }, g),
                    control: null,
                  })
                : null),
            (n[54] = i),
            (n[55] = g),
            (n[56] = y),
            (n[57] = f),
            (n[58] = O))
          : (O = n[58]),
        (k =
          !y && _.oneTimeDate == null && q != null
            ? (0, Q.jsx)(c, {
                label: (0, Q.jsx)(s, { ...$.repeat }),
                control: (0, Q.jsx)(I, {
                  ariaLabel: g.formatMessage($.repeat),
                  options: J.map((e) => ({
                    id: e.id,
                    label: g.formatMessage(e.labelMessage),
                  })),
                  selectedId: _.mode,
                  selectedLabel: g.formatMessage(q.labelMessage),
                  onSelect: G,
                }),
              })
            : null),
        n[59] !== _ || n[60] !== g || n[61] !== y || n[62] !== H
          ? ((A =
              !y && _.oneTimeDate != null
                ? (0, Q.jsx)(c, {
                    label: (0, Q.jsx)(s, { ...$.date }),
                    control: (0, Q.jsx)(ae, {
                      ariaLabel: g.formatMessage($.date),
                      value: _.oneTimeDate,
                      onChange: (e) => H({ ..._, oneTimeDate: e }),
                    }),
                  })
                : null),
            (n[59] = _),
            (n[60] = g),
            (n[61] = y),
            (n[62] = H),
            (n[63] = A))
          : (A = n[63]),
        n[64] !== _ || n[65] !== g || n[66] !== y || n[67] !== H
          ? ((M =
              !y && _.oneTimeDate == null && _.mode === `hourly`
                ? (0, Q.jsx)(c, {
                    label: (0, Q.jsx)(s, { ...$.every }),
                    control: (0, Q.jsx)(I, {
                      ariaLabel: g.formatMessage($.every),
                      options: Array.from({ length: 23 }, (e, t) => ({
                        id: String(t + 1),
                        label: g.formatMessage($.hours, { hours: t + 1 }),
                      })),
                      selectedId: String(_.intervalHours),
                      selectedLabel: g.formatMessage($.hours, {
                        hours: _.intervalHours,
                      }),
                      onSelect: (e) =>
                        H({
                          ..._,
                          intervalHours: Number(e),
                          intervalMinutes: null,
                        }),
                    }),
                  })
                : null),
            (n[64] = _),
            (n[65] = g),
            (n[66] = y),
            (n[67] = H),
            (n[68] = M))
          : (M = n[68]),
        n[69] !== _ || n[70] !== y || n[71] !== H || n[72] !== u
          ? ((F =
              !y && _.mode === `weekly` && _.oneTimeDate == null
                ? (0, Q.jsx)(c, {
                    label: (0, Q.jsx)(s, { ...$.daysOfWeek }),
                    control: (0, Q.jsx)(oe, {
                      value: _.weekdays,
                      onChange: (e) => H({ ..._, weekdays: e }),
                      weekdayLabelFormat: u,
                    }),
                  })
                : null),
            (n[69] = _),
            (n[70] = y),
            (n[71] = H),
            (n[72] = u),
            (n[73] = F))
          : (F = n[73]),
        n[74] !== _ || n[75] !== y || n[76] !== H
          ? ((x =
              !y && _.mode === `monthly` && _.oneTimeDate == null
                ? (0, Q.jsx)(c, {
                    label: (0, Q.jsx)(s, { ...$.monthlyDate }),
                    control: (0, Q.jsx)(ce, {
                      value: _.monthDay ?? 1,
                      onChange: (e) => H({ ..._, monthDay: e }),
                    }),
                  })
                : null),
            (n[74] = _),
            (n[75] = y),
            (n[76] = H),
            (n[77] = x))
          : (x = n[77]),
        (S =
          !y && D && p != null
            ? (0, Q.jsxs)(Q.Fragment, {
                children: [
                  (0, Q.jsx)(c, {
                    label: (0, Q.jsx)(s, { ...$.frequency }),
                    control: (0, Q.jsx)(I, {
                      ariaLabel: g.formatMessage($.frequency),
                      options: R.filter(le).map((e) => ({
                        id: e.id,
                        label: g.formatMessage(e.labelMessage),
                      })),
                      selectedId: p.frequency,
                      selectedLabel: g.formatMessage($.customFrequency, {
                        frequency: p.frequency,
                      }),
                      onSelect: (e) => {
                        (e === `daily` || e === `weekly` || e === `monthly`) &&
                          U({ ...p, frequency: e, interval: 1 });
                      },
                    }),
                  }),
                  p.frequency === `weekly`
                    ? (0, Q.jsx)(c, {
                        label: (0, Q.jsx)(s, { ...$.daysOfWeek }),
                        control: (0, Q.jsx)(oe, {
                          value: p.weekdays,
                          onChange: (e) => U({ ...p, weekdays: e }),
                          weekdayLabelFormat: u,
                        }),
                      })
                    : null,
                  p.frequency === `monthly`
                    ? (0, Q.jsx)(c, {
                        label: (0, Q.jsx)(s, { ...$.monthlyDate }),
                        control: (0, Q.jsx)(ce, {
                          value: p.monthDays[0] ?? 1,
                          onChange: (e) => U({ ...p, monthDays: [e] }),
                        }),
                      })
                    : null,
                  (0, Q.jsx)(c, {
                    label: (0, Q.jsx)(s, { ...$.time }),
                    control: (0, Q.jsx)(se, {
                      value: p.time,
                      onChange: (e) => U({ ...p, time: e }),
                    }),
                  }),
                ],
              })
            : null));
    }
    ((n[0] = i),
      (n[1] = ee),
      (n[2] = a),
      (n[3] = m),
      (n[4] = g),
      (n[5] = o),
      (n[6] = f),
      (n[7] = u),
      (n[8] = te),
      (n[9] = _),
      (n[10] = v),
      (n[11] = y),
      (n[12] = x),
      (n[13] = S),
      (n[14] = C),
      (n[15] = w),
      (n[16] = ne),
      (n[17] = E),
      (n[18] = O),
      (n[19] = k),
      (n[20] = A),
      (n[21] = M),
      (n[22] = F),
      (n[23] = L),
      (n[24] = z),
      (n[25] = V),
      (n[26] = H));
  } else
    ((te = n[8]),
      (_ = n[9]),
      (v = n[10]),
      (y = n[11]),
      (x = n[12]),
      (S = n[13]),
      (C = n[14]),
      (w = n[15]),
      (ne = n[16]),
      (E = n[17]),
      (O = n[18]),
      (k = n[19]),
      (A = n[20]),
      (M = n[21]),
      (F = n[22]),
      (L = n[23]),
      (z = n[24]),
      (V = n[25]),
      (H = n[26]));
  if (w !== Symbol.for(`react.early_return_sentinel`)) return w;
  let U;
  n[78] !== _ ||
  n[79] !== v ||
  n[80] !== g ||
  n[81] !== y ||
  n[82] !== L ||
  n[83] !== z ||
  n[84] !== H
    ? ((U =
        !y && v
          ? (0, Q.jsx)(c, {
              label: (0, Q.jsx)(s, { ...$.time }),
              control: (0, Q.jsx)(I, {
                ariaLabel: g.formatMessage($.time),
                options: z,
                selectedId: L,
                selectedLabel: g.formatMessage($[L]),
                onSelect: (e) => H({ ..._, time: re[e], oneTimeSeconds: 0 }),
              }),
            })
          : null),
      (n[78] = _),
      (n[79] = v),
      (n[80] = g),
      (n[81] = y),
      (n[82] = L),
      (n[83] = z),
      (n[84] = H),
      (n[85] = U))
    : (U = n[85]);
  let W;
  n[86] !== _ || n[87] !== v || n[88] !== y || n[89] !== V || n[90] !== H
    ? ((W =
        !y && _.oneTimeDate != null && !v
          ? (0, Q.jsx)(c, {
              label: (0, Q.jsx)(s, { ...$.time }),
              control: (0, Q.jsx)(se, {
                value: _.time,
                isOptionVisible: (e) =>
                  _.oneTimeDate == null || `${_.oneTimeDate} ${e}` >= V,
                onChange: (e) => H({ ..._, time: e, oneTimeSeconds: 0 }),
              }),
            })
          : null),
      (n[86] = _),
      (n[87] = v),
      (n[88] = y),
      (n[89] = V),
      (n[90] = H),
      (n[91] = W))
    : (W = n[91]);
  let G;
  n[92] !== te ||
  n[93] !== r ||
  n[94] !== x ||
  n[95] !== S ||
  n[96] !== U ||
  n[97] !== W ||
  n[98] !== ne ||
  n[99] !== E ||
  n[100] !== O ||
  n[101] !== k ||
  n[102] !== A ||
  n[103] !== M ||
  n[104] !== F
    ? ((G = (0, Q.jsxs)(te, {
        variant: ne,
        children: [E, O, k, A, M, F, x, S, U, W, r],
      })),
      (n[92] = te),
      (n[93] = r),
      (n[94] = x),
      (n[95] = S),
      (n[96] = U),
      (n[97] = W),
      (n[98] = ne),
      (n[99] = E),
      (n[100] = O),
      (n[101] = k),
      (n[102] = A),
      (n[103] = M),
      (n[104] = F),
      (n[105] = G))
    : (G = n[105]);
  let K;
  n[106] !== i.default_timezone ||
  n[107] !== _ ||
  n[108] !== g ||
  n[109] !== y ||
  n[110] !== f ||
  n[111] !== H
    ? ((K =
        !y && _.oneTimeDate == null
          ? (0, Q.jsxs)(h, {
              variant: f ? `outlined` : `default`,
              children: [
                (0, Q.jsx)(c, {
                  label: (0, Q.jsx)(s, { ...$.endRepeat }),
                  control: (0, Q.jsx)(I, {
                    ariaLabel: g.formatMessage($.endRepeat),
                    options: [
                      { id: `never`, label: g.formatMessage($.never) },
                      { id: `on-date`, label: g.formatMessage($.onDate) },
                    ],
                    selectedId: _.untilDate == null ? `never` : `on-date`,
                    selectedLabel: g.formatMessage(
                      _.untilDate == null ? $.never : $.onDate,
                    ),
                    onSelect: (e) => {
                      if (e === `never`) {
                        H({ ..._, untilDate: void 0, untilTime: void 0 });
                        return;
                      }
                      if (_.untilDate != null) return;
                      let t = new Date();
                      (t.setMonth(t.getMonth() + 1),
                        H({
                          ..._,
                          untilTime: `23:59:59`,
                          untilDate: new Intl.DateTimeFormat(`en-CA`, {
                            timeZone: i.default_timezone,
                            year: `numeric`,
                            month: `2-digit`,
                            day: `2-digit`,
                          }).format(t),
                        }));
                    },
                  }),
                }),
                _.untilDate == null
                  ? null
                  : (0, Q.jsx)(c, {
                      label: (0, Q.jsx)(s, { ...$.date }),
                      control: (0, Q.jsx)(ae, {
                        ariaLabel: g.formatMessage($.date),
                        value: _.untilDate,
                        timeZone: i.default_timezone,
                        onChange: (e) =>
                          H({ ..._, untilDate: e, untilTime: `23:59:59` }),
                      }),
                    }),
              ],
            })
          : null),
      (n[106] = i.default_timezone),
      (n[107] = _),
      (n[108] = g),
      (n[109] = y),
      (n[110] = f),
      (n[111] = H),
      (n[112] = K))
    : (K = n[112]);
  let q;
  n[113] !== y || n[114] !== f
    ? ((q =
        y && f
          ? (0, Q.jsx)(h, {
              variant: `outlined`,
              children: (0, Q.jsx)(c, {
                label: (0, Q.jsx)(s, { ...$.time }),
                control: (0, Q.jsx)(s, { ...$.custom }),
              }),
            })
          : null),
      (n[113] = y),
      (n[114] = f),
      (n[115] = q))
    : (q = n[115]);
  let J;
  n[116] !== C || n[117] !== G || n[118] !== K || n[119] !== q
    ? ((J = (0, Q.jsxs)(`div`, { className: C, children: [G, K, q] })),
      (n[116] = C),
      (n[117] = G),
      (n[118] = K),
      (n[119] = q),
      (n[120] = J))
    : (J = n[120]);
  let Y = J,
    X;
  return (
    n[121] !== Y || n[122] !== f
      ? ((X = f
          ? Y
          : (0, Q.jsx)(B, {
              title: (0, Q.jsx)(`span`, {
                className: `text-xs uppercase select-none`,
                children: (0, Q.jsx)(s, { ...$.frequency }),
              }),
              children: Y,
            })),
        (n[121] = Y),
        (n[122] = f),
        (n[123] = X))
      : (X = n[123]),
    X
  );
}
function le(e) {
  return e.id === `daily` || e.id === `weekly` || e.id === `monthly`;
}
function ue(e) {
  return typeof e == `string`;
}
function de(e) {
  let t = (0, Z.c)(9),
    { automation: n } = e,
    r,
    i;
  if (t[0] !== n.schedule) {
    let e = n.schedule.match(/^RRULE:(.+)$/m)?.[1];
    ((r = Number(e?.match(/(?:^|;)INTERVAL=(\d+)/)?.[1] ?? 1)),
      (i = e?.match(/(?:^|;)FREQ=(\w+)/)?.[1]),
      (t[0] = n.schedule),
      (t[1] = r),
      (t[2] = i));
  } else ((r = t[1]), (i = t[2]));
  let a = i;
  if (
    n.schedule_components.frequency === `custom` &&
    Number.isSafeInteger(r) &&
    r > 0
  ) {
    if (a === `MINUTELY`) {
      let e;
      return (
        t[3] === r
          ? (e = t[4])
          : ((e = (0, Q.jsx)(s, { ...$.minutes, values: { minutes: r } })),
            (t[3] = r),
            (t[4] = e)),
        e
      );
    }
    if (a === `HOURLY`) {
      let e;
      return (
        t[5] === r
          ? (e = t[6])
          : ((e = (0, Q.jsx)(s, { ...$.everyHours, values: { hours: r } })),
            (t[5] = r),
            (t[6] = e)),
        e
      );
    }
  }
  let o;
  return (
    t[7] === n.schedule_components.frequency
      ? (o = t[8])
      : ((o = (0, Q.jsx)(s, {
          ...$.repeatValue,
          values: { frequency: n.schedule_components.frequency },
        })),
        (t[7] = n.schedule_components.frequency),
        (t[8] = o)),
    o
  );
}
var Z, Q, fe, $;
function pe() {
  return (pe = e(() => {
    ((Z = E()),
      S(),
      l(),
      k(),
      i(),
      r(),
      d(),
      H(),
      g(),
      z(),
      L(),
      V(),
      U(),
      F(),
      _(),
      Y(),
      M(),
      (Q = x()),
      (fe = f({ allowed_frequencies: m(a()).optional() })),
      ($ = n({
        frequency: {
          id: `automations.editor.schedule.frequencySectionLabel`,
          defaultMessage: `Frequency`,
          description: `Section label for the schedule controls in the Scheduled task editor`,
        },
        repeat: {
          id: `automations.editor.schedule.repeat`,
          defaultMessage: `Repeat`,
          description: `Row label for the repeat frequency in the Scheduled task editor`,
        },
        date: {
          id: `automations.editor.schedule.date`,
          defaultMessage: `Date`,
          description: `Row label for choosing the scheduled date in the Scheduled task editor`,
        },
        every: {
          id: `automations.editor.schedule.every`,
          defaultMessage: `Every`,
          description: `Row label for an hourly interval in the Scheduled task editor`,
        },
        hours: {
          id: `automations.editor.schedule.hourInterval`,
          defaultMessage: `{hours, plural, one {# hour} other {# hours}}`,
          description: `Choice of hourly interval in the Scheduled editor; hours is the number between runs`,
        },
        daysOfWeek: {
          id: `automations.editor.schedule.daysOfWeek`,
          defaultMessage: `Days of the week`,
          description: `Row label for weekdays in the Scheduled task editor`,
        },
        monthlyDate: {
          id: `automations.editor.schedule.monthlyDate`,
          defaultMessage: `Monthly date`,
          description: `Row label for choosing a day of the month in the Scheduled task editor`,
        },
        time: {
          id: `automations.editor.schedule.time`,
          defaultMessage: `Time`,
          description: `Row label for task time in the Scheduled editor`,
        },
        morning: {
          id: `automations.editor.schedule.morning`,
          defaultMessage: `Morning`,
          description: `Flexible task time option in the Scheduled editor, represented by 9 AM`,
        },
        afternoon: {
          id: `automations.editor.schedule.afternoon`,
          defaultMessage: `Afternoon`,
          description: `Flexible task time option in the Scheduled editor, represented by 2 PM`,
        },
        evening: {
          id: `automations.editor.schedule.evening`,
          defaultMessage: `Evening`,
          description: `Flexible task time option in the Scheduled editor, represented by 6 PM`,
        },
        night: {
          id: `automations.editor.schedule.night`,
          defaultMessage: `Night`,
          description: `Flexible task time option in the Scheduled editor, represented by 10 PM`,
        },
        customFrequency: {
          id: `automations.scheduled.custom.frequency`,
          defaultMessage: `{frequency, select, daily {Daily} weekly {Weekly} monthly {Monthly} other {Custom}}`,
          description: `Selected structured custom frequency in the Scheduled editor`,
        },
        endRepeat: {
          id: `automations.editor.schedule.until`,
          defaultMessage: `End repeat`,
          description: `Row label for when a repeating scheduled task stops`,
        },
        never: {
          id: `automations.editor.schedule.untilNever`,
          defaultMessage: `Never`,
          description: `End-repeat option for a scheduled task that does not expire`,
        },
        onDate: {
          id: `automations.editor.schedule.untilOnDate`,
          defaultMessage: `On date`,
          description: `End-repeat option that enables choosing an end date`,
        },
        custom: {
          id: `automations.sharing.preview.dialog.custom_task_time`,
          defaultMessage: `Custom`,
          description: `Read-only time value for a shared monitoring task`,
        },
        minutes: {
          id: `automations.scheduled.monitoring.minutes`,
          defaultMessage: `Every {minutes, plural, one {minute} other {# minutes}}`,
          description: `Monitoring interval shown in the Scheduled editor; minutes is the interval length`,
        },
        everyHours: {
          id: `automations.scheduled.monitoring.hours`,
          defaultMessage: `Every {hours, plural, one {hour} other {# hours}}`,
          description: `Monitoring interval shown in the Scheduled editor; hours is the interval length`,
        },
        repeatValue: {
          id: `automations.sharing.preview.repeatValue`,
          defaultMessage: `{frequency, select, once {Once} hourly {Hourly} daily {Daily} weekly {Weekly} monthly {Monthly} yearly {Annually} other {Custom}}`,
          description: `Repeat frequency of a shared monitoring task`,
        },
      })));
  }))();
}
export { pe as n, X as t };
//# sourceMappingURL=schedule-fields-8be5fd0232ed.js.map
