import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bpt as t,
  Dqt as n,
  FE as r,
  Hpt as i,
  IE as a,
  KNt as o,
  Nin as s,
  Oin as c,
  QD as l,
  Rin as u,
  cO as d,
  eln as f,
  sfn as p,
} from "./app-shared-122c56612a72.js";
import {
  G2t as m,
  NCn as h,
  ODn as g,
  jCn as _,
  kDn as v,
  q2t as y,
} from "./app-initial-69cd8dbddec5.js";
import { l as b, n as x, s as S } from "./schedule-draft-7ab5d6eee4c0.js";
import { i as C, n as w } from "./task-groups-bf062a978dca.js";
import { a as T, r as E, t as D } from "./timestamps-85bd12c0e1b2.js";
import {
  n as O,
  t as k,
} from "./chatgpt-assistant-message-content-f85537112985.js";
function A(e) {
  let t = (0, N.c)(32),
    {
      automation: n,
      footer: r,
      lastRunFailed: i,
      showLastRun: a,
      showNextRun: o,
    } = e,
    c = r !== void 0 && r,
    l = i !== void 0 && i,
    d = a === void 0 || a,
    f = o !== void 0 && o,
    p = u(),
    m = y(),
    h,
    g,
    _,
    v,
    b;
  if (
    t[0] !== n.is_enabled ||
    t[1] !== n.last_run_time ||
    t[2] !== n.next_run_times[0] ||
    t[3] !== p ||
    t[4] !== l ||
    t[5] !== m ||
    t[6] !== d ||
    t[7] !== f
  ) {
    let e = n.last_run_time == null ? null : new Date(n.last_run_time),
      r = n.next_run_times[0] == null ? null : new Date(n.next_run_times[0]);
    if (
      ((g = `none`),
      (_ = ``),
      (h = ``),
      d && e != null && Number.isFinite(e.getTime()))
    ) {
      let t = M(e, m, p);
      if (t != null) ((g = l ? `failedRecent` : `recent`), (_ = t));
      else {
        let t = D(m, e);
        t === 0 || t === 1
          ? ((g = `at`),
            (h = p.formatRelativeTime(-t, `day`, { numeric: `auto` })),
            (_ = p.formatTime(e, { hour: `numeric`, minute: `2-digit` })))
          : ((g = `on`),
            (_ =
              t <= 7
                ? p.formatDate(e, { weekday: `long` })
                : p.formatDate(e, {
                    month: `short`,
                    day: `numeric`,
                    year: `numeric`,
                  })));
      }
    }
    if (
      ((v = `none`),
      (b = ``),
      f && n.is_enabled && r != null && Number.isFinite(r.getTime()))
    ) {
      let e = r.getTime() - m.getTime();
      if (((v = e <= 6e4 ? `running` : `next`), e < 36e5)) {
        let n;
        (t[13] !== p || t[14] !== e
          ? ((n = p.formatRelativeTime(Math.round(e / 6e4), `minute`)),
            (t[13] = p),
            (t[14] = e),
            (t[15] = n))
          : (n = t[15]),
          (b = n));
      } else if (e < 864e5) {
        let n;
        (t[16] !== p || t[17] !== e
          ? ((n = p.formatRelativeTime(Math.round(e / 36e5), `hour`)),
            (t[16] = p),
            (t[17] = e),
            (t[18] = n))
          : (n = t[18]),
          (b = n));
      } else if (e < 6048e5) {
        let n;
        (t[19] !== p || t[20] !== e
          ? ((n = p.formatRelativeTime(Math.round(e / 864e5), `day`, {
              numeric: `auto`,
            })),
            (t[19] = p),
            (t[20] = e),
            (t[21] = n))
          : (n = t[21]),
          (b = n));
      } else
        b = p.formatDate(r, {
          month: `short`,
          day: `numeric`,
          year: r.getFullYear() === m.getFullYear() ? void 0 : `numeric`,
        });
    }
    ((t[0] = n.is_enabled),
      (t[1] = n.last_run_time),
      (t[2] = n.next_run_times[0]),
      (t[3] = p),
      (t[4] = l),
      (t[5] = m),
      (t[6] = d),
      (t[7] = f),
      (t[8] = h),
      (t[9] = g),
      (t[10] = _),
      (t[11] = v),
      (t[12] = b));
  } else ((h = t[8]), (g = t[9]), (_ = t[10]), (v = t[11]), (b = t[12]));
  if (g === `none` && v === `none`) return null;
  let x = ``;
  g !== `none` &&
    v !== `none` &&
    (x = c
      ? `
`
      : ` · `);
  let S;
  t[22] !== h ||
  t[23] !== g ||
  t[24] !== _ ||
  t[25] !== v ||
  t[26] !== b ||
  t[27] !== x
    ? ((S = (0, P.jsx)(s, {
        id: `automations.scheduled.detailRunTiming`,
        defaultMessage: `{lastKind, select, recent {Last ran {lastTime}} failedRecent {{lastTime}} at {Last ran {lastDay} at {lastTime}} on {Last ran on {lastTime}} other {}}{separator}{nextKind, select, running {Running now} next {Next run {nextTime}} other {}}`,
        description: `Timing summary in the Scheduled task details drawer. lastKind chooses a relative last-run time, a day and clock time, a calendar date, or no last-run status. For a failed first run it shows only the relative time beneath Last run failed. lastDay, lastTime, and nextTime are locale-formatted dates or durations. nextKind is running, next, or none. separator is a middle dot in the empty state or a line break in the footer, present only when both statuses are shown.`,
        values: {
          lastKind: g,
          lastDay: h,
          lastTime: _,
          nextKind: v,
          nextTime: b,
          separator: x,
        },
      })),
      (t[22] = h),
      (t[23] = g),
      (t[24] = _),
      (t[25] = v),
      (t[26] = b),
      (t[27] = x),
      (t[28] = S))
    : (S = t[28]);
  let C = S,
    w;
  return (
    t[29] !== c || t[30] !== C
      ? ((w = c
          ? (0, P.jsx)(`div`, {
              className: `border-t border-default pt-4 text-sm leading-5 whitespace-pre-line text-tertiary select-none`,
              children: C,
            })
          : C),
        (t[29] = c),
        (t[30] = C),
        (t[31] = w))
      : (w = t[31]),
    w
  );
}
function j(e) {
  let t = (0, N.c)(13),
    { value: n, showLastUpdateLabel: r } = e,
    i = r !== void 0 && r,
    a = u(),
    o = y(),
    c,
    l,
    d;
  if (t[0] !== a || t[1] !== o || t[2] !== n) {
    d = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = new Date(n);
      if (!Number.isFinite(e.getTime())) {
        d = null;
        break bb0;
      }
      ((c = M(e, o, a)), (l = E(a, e, o)));
    }
    ((t[0] = a), (t[1] = o), (t[2] = n), (t[3] = c), (t[4] = l), (t[5] = d));
  } else ((c = t[3]), (l = t[4]), (d = t[5]));
  if (d !== Symbol.for(`react.early_return_sentinel`)) return d;
  let f = l,
    p = i ? `yes` : `no`,
    m = c == null ? `no` : `yes`,
    h = c ?? ``,
    g = f.includeAt ? `yes` : `no`,
    _;
  return (
    t[6] !== f.date ||
    t[7] !== f.time ||
    t[8] !== p ||
    t[9] !== m ||
    t[10] !== h ||
    t[11] !== g
      ? ((_ = (0, P.jsx)(s, {
          id: `automations.scheduled.detailUpdateTimestampWithLabel`,
          defaultMessage: `{showLastUpdateLabel, select, yes {Last update · } other {}}{recent, select, yes {{relativeTime}} other {{date}{includeAt, select, yes { at } other { }}{time}}}`,
          description: `Timestamp above a task update in the Scheduled details drawer. showLastUpdateLabel adds Last update to distinguish the last report from a newer run that is still starting. Recent updates use relativeTime, a localized duration such as 22 minutes ago. Older updates use date, a localized day or calendar date, and time, a localized clock time; includeAt inserts the preposition for dates more than a week old.`,
          values: {
            showLastUpdateLabel: p,
            recent: m,
            relativeTime: h,
            date: f.date,
            time: f.time,
            includeAt: g,
          },
        })),
        (t[6] = f.date),
        (t[7] = f.time),
        (t[8] = p),
        (t[9] = m),
        (t[10] = h),
        (t[11] = g),
        (t[12] = _))
      : (_ = t[12]),
    _
  );
}
function M(e, t, n) {
  let r = t.getTime() - e.getTime();
  return r < 0 || r >= 864e5
    ? null
    : r < 36e5
      ? n.formatRelativeTime(-Math.max(1, Math.round(r / 6e4)), `minute`)
      : n.formatRelativeTime(-Math.max(1, Math.round(r / 36e5)), `hour`);
}
var N, P;
function F() {
  return (F = e(() => {
    ((N = p()), c(), T(), m(), (P = f()));
  }))();
}
function I(e) {
  let t = (0, R.c)(70),
    { item: n, runPhase: r, status: i } = e,
    a = u(),
    o = y(),
    { automation: c } = n,
    d;
  t[0] !== c || t[1] !== i
    ? ((d = i ?? w(c)), (t[0] = c), (t[1] = i), (t[2] = d))
    : (d = t[2]);
  let f = d,
    p = c.schedule_components.frequency,
    m,
    h,
    g,
    _,
    v,
    b,
    C,
    T,
    E,
    D,
    O,
    k,
    A,
    j;
  if (
    t[3] !== c ||
    t[4] !== p ||
    t[5] !== a ||
    t[6] !== n ||
    t[7] !== o ||
    t[8] !== r ||
    t[9] !== f
  ) {
    let e = p === `once` || c.timing_mode === `condition_watch` ? void 0 : S(c),
      i = c.schedule_components.start_time,
      u = i != null && !Number.isNaN(Date.parse(i)) ? i : null,
      d;
    t[24] === n ? (d = t[25]) : ((d = l(n)), (t[24] = n), (t[25] = d));
    let y = d,
      w = p;
    if (p === `once` && u != null) w = `once`;
    else if (c.timing_mode === `condition_watch`) w = `monitoring`;
    else if (y != null) w = `everyMinutes`;
    else if (p === `once`) w = `scheduled`;
    else if (p === `custom`) {
      let { scheduleConfig: e } = x(c);
      w = c.display_schedule?.toLowerCase().includes(`hour`)
        ? `hourly`
        : e.mode === `hourly` || e.oneTimeDate != null
          ? `scheduled`
          : `daily`;
    }
    let M = c.next_run_times[0],
      N,
      P,
      F;
    if (
      t[26] !== c.last_run_time ||
      t[27] !== p ||
      t[28] !== a ||
      t[29] !== M ||
      t[30] !== o ||
      t[31] !== r ||
      t[32] !== f
    ) {
      let e = c.last_run_time == null ? null : new Date(c.last_run_time);
      if (
        ((N = e != null && !Number.isNaN(e.getTime())),
        (F = `none`),
        (P = ``),
        r != null)
      )
        F = r === `starting` ? `starting` : `executing`;
      else if (f === `active` && p === `once`) F = `scheduled`;
      else if (f === `active` && M != null && !Number.isNaN(Date.parse(M))) {
        let e = Date.parse(M) - o.getTime();
        if (((F = e <= 6e4 ? `running` : `next`), e < 36e5)) {
          let n;
          (t[36] !== a || t[37] !== e
            ? ((n = a.formatRelativeTime(Math.round(e / 6e4), `minute`)),
              (t[36] = a),
              (t[37] = e),
              (t[38] = n))
            : (n = t[38]),
            (P = n));
        } else if (e < 864e5) {
          let n;
          (t[39] !== a || t[40] !== e
            ? ((n = a.formatRelativeTime(Math.round(e / 36e5), `hour`)),
              (t[39] = a),
              (t[40] = e),
              (t[41] = n))
            : (n = t[41]),
            (P = n));
        } else if (e < 6048e5) {
          let n;
          (t[42] !== a || t[43] !== e
            ? ((n = a.formatRelativeTime(Math.round(e / 864e5), `day`, {
                numeric: `auto`,
              })),
              (t[42] = a),
              (t[43] = e),
              (t[44] = n))
            : (n = t[44]),
            (P = n));
        } else {
          let e;
          (t[45] !== a || t[46] !== M || t[47] !== o
            ? ((e = a.formatDate(M, {
                month: `short`,
                day: `numeric`,
                year:
                  new Date(M).getFullYear() === o.getFullYear()
                    ? void 0
                    : `numeric`,
              })),
              (t[45] = a),
              (t[46] = M),
              (t[47] = o),
              (t[48] = e))
            : (e = t[48]),
            (P = e));
        }
      } else if (N) {
        F = `last`;
        let t = new Date(o.getFullYear(), o.getMonth(), o.getDate()),
          n = new Date(e.getFullYear(), e.getMonth(), e.getDate()),
          r = Math.round((n.getTime() - t.getTime()) / 864e5);
        r === 0 || r === -1
          ? (F = r === 0 ? `lastToday` : `lastYesterday`)
          : (P =
              r >= -7
                ? a.formatDate(e, { weekday: `long` })
                : a.formatDate(e, {
                    month: `short`,
                    day: `numeric`,
                    year: `numeric`,
                  }));
      }
      ((t[26] = c.last_run_time),
        (t[27] = p),
        (t[28] = a),
        (t[29] = M),
        (t[30] = o),
        (t[31] = r),
        (t[32] = f),
        (t[33] = N),
        (t[34] = P),
        (t[35] = F));
    } else ((N = t[33]), (P = t[34]), (F = t[35]));
    let I = r != null || f === `active` || (f === `paused` && !N);
    ((m = s),
      (_ = `automations.scheduled.taskSummaryWithMinutesAndRunStatus`),
      (v = `{status, select, paused {Paused{showCadence, select, yes { · } other {}}} completed {{showCadence, select, no {Completed} other {}}} other {}}{showCadence, select, yes {{cadence, select, monitoring {Monitoring} everyMinutes {Every {minutes, number} min} hourly {Hourly} daily {Daily} weekly {Weekly} monthly {Monthly} yearly {Annually} once {{date}} other {Scheduled}}{hasEndDate, select, yes { until {endDate}} other {}}} other {}}{timing, select, starting { · <run>Starting run…</run>} executing { · <run>Running now</run>} next { · Next run {time}} last { · Last run {time}} lastToday { · Last run Today} lastYesterday { · Last run Yesterday} running { · Running now} scheduled { · Scheduled} other {}}`),
      (b = `Complete secondary line for a scheduled task. status is active, paused, or completed; cadence is its recurrence or monitoring; minutes is the minute recurrence interval. showCadence adds its schedule for active tasks, paused tasks that have never run, or a run that is starting or executing. It also hides Completed while a run is active. date is a one-time task date, endDate is the final recurrence date, and time is a locale-formatted relative duration or date. The middle dot separates cadence/status from next or last run information. The run tag adds a spinner beside the status while a requested run is starting or executing.`),
      (C = f),
      (T = w),
      (E = y),
      (D = F),
      (O = P),
      (k = L),
      (A = I ? `yes` : `no`),
      t[49] !== a || t[50] !== o || t[51] !== u
        ? ((j =
            u == null
              ? ``
              : a.formatDate(u, {
                  month: `short`,
                  day: `numeric`,
                  year:
                    new Date(u).getFullYear() === o.getFullYear()
                      ? void 0
                      : `numeric`,
                })),
          (t[49] = a),
          (t[50] = o),
          (t[51] = u),
          (t[52] = j))
        : (j = t[52]),
      (h = I && e != null ? `yes` : `no`),
      (g =
        e == null
          ? ``
          : a.formatDate(e, {
              month: `short`,
              day: `numeric`,
              year: e.getFullYear() === o.getFullYear() ? void 0 : `numeric`,
            })),
      (t[3] = c),
      (t[4] = p),
      (t[5] = a),
      (t[6] = n),
      (t[7] = o),
      (t[8] = r),
      (t[9] = f),
      (t[10] = m),
      (t[11] = h),
      (t[12] = g),
      (t[13] = _),
      (t[14] = v),
      (t[15] = b),
      (t[16] = C),
      (t[17] = T),
      (t[18] = E),
      (t[19] = D),
      (t[20] = O),
      (t[21] = k),
      (t[22] = A),
      (t[23] = j));
  } else
    ((m = t[10]),
      (h = t[11]),
      (g = t[12]),
      (_ = t[13]),
      (v = t[14]),
      (b = t[15]),
      (C = t[16]),
      (T = t[17]),
      (E = t[18]),
      (D = t[19]),
      (O = t[20]),
      (k = t[21]),
      (A = t[22]),
      (j = t[23]));
  let M;
  t[53] !== h ||
  t[54] !== g ||
  t[55] !== C ||
  t[56] !== T ||
  t[57] !== E ||
  t[58] !== D ||
  t[59] !== O ||
  t[60] !== k ||
  t[61] !== A ||
  t[62] !== j
    ? ((M = {
        status: C,
        cadence: T,
        minutes: E,
        timing: D,
        time: O,
        run: k,
        showCadence: A,
        date: j,
        hasEndDate: h,
        endDate: g,
      }),
      (t[53] = h),
      (t[54] = g),
      (t[55] = C),
      (t[56] = T),
      (t[57] = E),
      (t[58] = D),
      (t[59] = O),
      (t[60] = k),
      (t[61] = A),
      (t[62] = j),
      (t[63] = M))
    : (M = t[63]);
  let N;
  return (
    t[64] !== m || t[65] !== _ || t[66] !== v || t[67] !== b || t[68] !== M
      ? ((N = (0, z.jsx)(m, {
          id: _,
          defaultMessage: v,
          description: b,
          values: M,
        })),
        (t[64] = m),
        (t[65] = _),
        (t[66] = v),
        (t[67] = b),
        (t[68] = M),
        (t[69] = N))
      : (N = t[69]),
    N
  );
}
function L(e) {
  return (0, z.jsxs)(`span`, {
    children: [
      (0, z.jsx)(r, {
        as: `span`,
        className: `icon-xs`,
        containerClassName: `me-1 align-middle`,
      }),
      e,
    ],
  });
}
var R, z;
function B() {
  return (B = e(() => {
    ((R = p()), c(), a(), m(), d(), b(), C(), (z = f()));
  }))();
}
function V(e) {
  let r = (0, H.c)(16),
    { conversationId: i, update: a } = e,
    o = a.id,
    s = a.author_name ?? void 0,
    c,
    l,
    u;
  if (
    r[0] !== i ||
    r[1] !== s ||
    r[2] !== a.channel ||
    r[3] !== a.content ||
    r[4] !== a.created_at ||
    r[5] !== a.id ||
    r[6] !== a.metadata ||
    r[7] !== a.recipient
  ) {
    u = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = {
        id: o,
        author: { role: `assistant`, name: s },
        content: a.content,
        metadata: a.metadata,
        channel: a.channel,
        recipient: a.recipient,
        create_time: Date.parse(a.created_at) / 1e3,
        end_turn: !0,
      };
      if (!v(e)) {
        u = null;
        break bb0;
      }
      let d = _(
        { current_node: a.id, mapping: { [a.id]: { message: e } } },
        { mode: `sidebar` },
      );
      c = `select-text`;
      let f;
      (r[11] === i
        ? (f = r[12])
        : ((f = (e) =>
            e.turn.items.map((e) =>
              e.type === `assistant-message`
                ? (0, U.jsx)(
                    k,
                    {
                      item: e,
                      conversationId: t(i),
                      cwd: null,
                      hostId: n,
                      trackShownImpressions: !1,
                    },
                    e.messageId,
                  )
                : null,
            )),
          (r[11] = i),
          (r[12] = f)),
        (l = d.flatMap(f)));
    }
    ((r[0] = i),
      (r[1] = s),
      (r[2] = a.channel),
      (r[3] = a.content),
      (r[4] = a.created_at),
      (r[5] = a.id),
      (r[6] = a.metadata),
      (r[7] = a.recipient),
      (r[8] = c),
      (r[9] = l),
      (r[10] = u));
  } else ((c = r[8]), (l = r[9]), (u = r[10]));
  if (u !== Symbol.for(`react.early_return_sentinel`)) return u;
  let d;
  return (
    r[13] !== c || r[14] !== l
      ? ((d = (0, U.jsx)(`div`, { className: c, children: l })),
        (r[13] = c),
        (r[14] = l),
        (r[15] = d))
      : (d = r[15]),
    d
  );
}
var H, U;
function W() {
  return (W = e(() => {
    ((H = p()), O(), g(), h(), i(), o(), (U = f()));
  }))();
}
export { A as a, B as i, W as n, j as o, I as r, F as s, V as t };
//# sourceMappingURL=update-content-7fa5991c67d7.js.map
