import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  QD as r,
  Rin as i,
  cO as a,
  eln as o,
  iO as s,
  nk as c,
  rk as l,
  sfn as u,
} from "./app-shared-122c56612a72.js";
import { G2t as d, q2t as f } from "./app-initial-69cd8dbddec5.js";
import { l as p, n as m } from "./schedule-draft-7ab5d6eee4c0.js";
import { a as h, t as g } from "./timestamps-85bd12c0e1b2.js";
function _(e) {
  let n = (0, x.c)(40),
    { automation: a, teamId: o, variant: c } = e,
    l = c === void 0 ? `editor` : c,
    u = i(),
    d = f(),
    p;
  n[0] === a ? (p = n[1]) : ((p = s(a)), (n[0] = a), (n[1] = p));
  let h = p,
    _ = a.schedule_components,
    C;
  n[2] !== a || n[3] !== o
    ? ((C = r({ automation: a, teamId: o })),
      (n[2] = a),
      (n[3] = o),
      (n[4] = C))
    : (C = n[4]);
  let w = C,
    T = `recurring`,
    E = ``,
    D = ``,
    O = ``,
    k = 1;
  if (h !== `active`) T = h;
  else if (w != null && a.timing_mode !== `condition_watch`) T = `everyMinutes`;
  else if (l === `summary` && a.display_schedule) {
    let e;
    return (
      n[5] === a.display_schedule
        ? (e = n[6])
        : ((e = (0, S.jsx)(S.Fragment, { children: a.display_schedule })),
          (n[5] = a.display_schedule),
          (n[6] = e)),
      e
    );
  } else if (a.timing_mode === `condition_watch`) T = `monitoring`;
  else {
    let e;
    n[7] === a ? (e = n[8]) : ((e = m(a)), (n[7] = a), (n[8] = e));
    let t = e.scheduleConfig;
    if (t.oneTimeDate != null) {
      if (
        n[9] !== a.schedule_time_of_day ||
        n[10] !== t.oneTimeDate ||
        n[11] !== t.time ||
        n[12] !== u ||
        n[13] !== d ||
        n[14] !== l
      ) {
        let e = new Date(`${t.oneTimeDate}T${t.time}:00`),
          r = g(e, d),
          i = a.schedule_time_of_day;
        (r === 0
          ? ((T = i ?? `time`), (D = b(e, u, l === `summary`)))
          : r > 0 && r < 7
            ? ((T = i == null ? `weekdayTime` : `weekday`),
              (O = u.formatDate(e, { weekday: i == null ? `short` : `long` })),
              (D = b(e, u, l === `summary`)))
            : ((T = `date`),
              (E = u.formatDate(e, { day: `numeric`, month: `short` }))),
          (n[9] = a.schedule_time_of_day),
          (n[10] = t.oneTimeDate),
          (n[11] = t.time),
          (n[12] = u),
          (n[13] = d),
          (n[14] = l),
          (n[15] = T),
          (n[16] = D),
          (n[17] = O),
          (n[18] = E));
      } else ((T = n[15]), (D = n[16]), (O = n[17]), (E = n[18]));
    } else if (t.mode === `hourly`)
      ((k = t.intervalHours ?? 1), (T = k === 1 ? `hourly` : `everyHours`));
    else {
      let e = /(?:^|\r?\n)RRULE:([^\r\n]+)/.exec(a.schedule)?.[1],
        t = /(?:^|;)INTERVAL=([^;]+)/.exec(e ?? ``)?.[1];
      if (t == null || t === `1`)
        bb0: switch (_.frequency) {
          case `custom`:
          case `once`:
          case `yearly`:
            break bb0;
          case `hourly`:
          case `monthly`:
            T = _.frequency;
            break bb0;
          case `daily`: {
            let e = _.by_hour,
              t = _.by_minute;
            if (a.timing_mode === `flexible_schedule`) T = `daily`;
            else if (
              e != null &&
              t != null &&
              Number.isInteger(e) &&
              Number.isInteger(t) &&
              e >= 0 &&
              e <= 23 &&
              t >= 0 &&
              t <= 59
            ) {
              T = `dailyTime`;
              let r;
              (n[19] !== e || n[20] !== u || n[21] !== t || n[22] !== l
                ? ((r = b(new Date(2e3, 0, 1, e, t), u, l === `summary`)),
                  (n[19] = e),
                  (n[20] = u),
                  (n[21] = t),
                  (n[22] = l),
                  (n[23] = r))
                : (r = n[23]),
                (D = r));
            }
            break bb0;
          }
          case `weekly`: {
            let e, t;
            if (
              (n[24] === _.by_day
                ? ((e = n[25]), (t = n[26]))
                : ((t = new Set(_.by_day?.split(`,`).map(y))),
                  (e = t.size === 0 || [...t].some(v)),
                  (n[24] = _.by_day),
                  (n[25] = e),
                  (n[26] = t)),
              e)
            )
              break bb0;
            if (t.size === 1) {
              let e;
              (n[27] === t
                ? (e = n[28])
                : ((e = [...t][0] ?? `recurring`), (n[27] = t), (n[28] = e)),
                (T = e));
            } else
              T =
                t.size === 5 &&
                [`MO`, `TU`, `WE`, `TH`, `FR`].every((e) => t.has(e))
                  ? `weekdays`
                  : t.size === 2 && t.has(`SA`) && t.has(`SU`)
                    ? `weekends`
                    : `weekly`;
          }
        }
    }
  }
  if (l === `summary` && (T === `dailyTime` || T === `weekdayTime`)) {
    let e;
    return (
      n[29] !== T || n[30] !== D || n[31] !== O
        ? ((e = (0, S.jsx)(t, {
            id: `automations.scheduled.summary.compactCadenceWithTime`,
            defaultMessage: `{cadence, select, dailyTime {Daily · {time}} other {{weekday} · {time}}}`,
            description: `Compact schedule in a conversation's Scheduled summary row. dailyTime means a daily recurrence; otherwise weekday is a locale-formatted weekday. time is a locale-formatted exact time. The middle dot separates the cadence or weekday from the time; adapt punctuation and order for the locale.`,
            values: { cadence: T, time: D, weekday: O },
          })),
          (n[29] = T),
          (n[30] = D),
          (n[31] = O),
          (n[32] = e))
        : (e = n[32]),
      e
    );
  }
  let A;
  return (
    n[33] !== T ||
    n[34] !== E ||
    n[35] !== k ||
    n[36] !== w ||
    n[37] !== D ||
    n[38] !== O
      ? ((A = (0, S.jsx)(t, {
          id: `automations.scheduled.editor.compactCadenceWithMinutes`,
          defaultMessage: `{cadence, select, completed {Completed} paused {Paused} monitoring {Monitoring} daily {Daily} dailyTime {Daily {time}} everyMinutes {Every {minutes, number} min} hourly {Hourly} everyHours {Every {hours, plural, one {hour} other {# hours}}} weekly {Weekly} weekdays {Weekdays} weekends {Weekends} monthly {Monthly} MO {Mondays} TU {Tuesdays} WE {Wednesdays} TH {Thursdays} FR {Fridays} SA {Saturdays} SU {Sundays} morning {Morning} afternoon {Afternoon} evening {Evening} night {Night} time {{time}} weekday {{weekday}} weekdayTime {{weekday} {time}} date {{date}} other {Recurring}}`,
          description: `Compact schedule or status above the task title in the Scheduled task editor. cadence selects the schedule type or paused/completed status. time is a locale-formatted exact time, minutes and hours are the recurrence intervals in their respective units, weekday is a locale-formatted weekday, and date is a locale-formatted month and day. Keep the label short.`,
          values: {
            cadence: T,
            date: E,
            time: D,
            weekday: O,
            hours: k,
            minutes: w,
          },
        })),
        (n[33] = T),
        (n[34] = E),
        (n[35] = k),
        (n[36] = w),
        (n[37] = D),
        (n[38] = O),
        (n[39] = A))
      : (A = n[39]),
    A
  );
}
function v(e) {
  return !C.has(e);
}
function y(e) {
  return e.trim();
}
function b(e, t, n) {
  let r = { hour: `numeric`, minute: `2-digit` },
    i = t.formatTimeToParts(e, r),
    a = i.find((e) => e.type === `dayPeriod`)?.value;
  n &&
    a != null &&
    i.find((e) => e.type === `minute`)?.value ===
      t.formatNumber(0, { minimumIntegerDigits: 2, useGrouping: !1 }) &&
    (r.minute = void 0);
  let o = t.formatTime(e, r);
  return a == null ? o : o.replace(a, a.toLocaleLowerCase(t.locale));
}
var x, S, C;
function w() {
  return (w = e(() => {
    ((x = u()), n(), h(), d(), a(), l(), p(), (S = o()), (C = new Set(c)));
  }))();
}
export { w as n, _ as t };
//# sourceMappingURL=compact-cadence-bd86f0334247.js.map
