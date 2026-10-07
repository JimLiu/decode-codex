import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
  sfn as s,
} from "./app-shared-122c56612a72.js";
import { a as c, r as l } from "./timestamps-85bd12c0e1b2.js";
function u(e) {
  let t = (0, h.c)(20),
    { sentAtMs: r, nowMs: a } = e,
    o = i(),
    [s] = (0, g.useState)(p);
  if (!Number.isFinite(r)) return null;
  let c, u, y, b, x;
  if (t[0] !== o || t[1] !== s || t[2] !== a || t[3] !== r) {
    let {
      date: e,
      time: n,
      includeAt: i,
    } = l(o, new Date(r), new Date(a ?? s));
    ((u = e),
      (x = n),
      (y = i ? v.older : v.recent),
      (c = m),
      (b = o.formatMessage(y, { date: u, time: x, day: f })),
      (t[0] = o),
      (t[1] = s),
      (t[2] = a),
      (t[3] = r),
      (t[4] = c),
      (t[5] = u),
      (t[6] = y),
      (t[7] = b),
      (t[8] = x));
  } else ((c = t[4]), (u = t[5]), (y = t[6]), (b = t[7]), (x = t[8]));
  let S;
  t[9] !== u || t[10] !== x
    ? ((S = { date: u, time: x, day: d }), (t[9] = u), (t[10] = x), (t[11] = S))
    : (S = t[11]);
  let C;
  t[12] !== y || t[13] !== S
    ? ((C = (0, _.jsx)(n, { ...y, values: S })),
      (t[12] = y),
      (t[13] = S),
      (t[14] = C))
    : (C = t[14]);
  let w;
  return (
    t[15] !== c || t[16] !== r || t[17] !== b || t[18] !== C
      ? ((w = (0, _.jsx)(c, { label: b, sentAtMs: r, children: C })),
        (t[15] = c),
        (t[16] = r),
        (t[17] = b),
        (t[18] = C),
        (t[19] = w))
      : (w = t[19]),
    w
  );
}
function d(e) {
  return (0, _.jsx)(`span`, { className: `font-medium`, children: e });
}
function f(e) {
  return e.join(``);
}
function p() {
  return Date.now();
}
function m(e) {
  let t = (0, h.c)(11),
    { children: n, compact: r, label: i, sentAtMs: a } = e,
    o = r !== void 0 && r,
    s = o ? `flex justify-center py-2` : `flex justify-center py-4`,
    c = i == null ? void 0 : `separator`,
    l = o
      ? `text-xs text-tertiary select-none`
      : `text-sm leading-5 font-normal text-tertiary select-none`,
    u;
  t[0] === a
    ? (u = t[1])
    : ((u = new Date(a).toISOString()), (t[0] = a), (t[1] = u));
  let d;
  t[2] !== n || t[3] !== l || t[4] !== u
    ? ((d = (0, _.jsx)(`time`, { className: l, dateTime: u, children: n })),
      (t[2] = n),
      (t[3] = l),
      (t[4] = u),
      (t[5] = d))
    : (d = t[5]);
  let f;
  return (
    t[6] !== i || t[7] !== s || t[8] !== c || t[9] !== d
      ? ((f = (0, _.jsx)(`div`, {
          "aria-label": i,
          className: s,
          role: c,
          children: d,
        })),
        (t[6] = i),
        (t[7] = s),
        (t[8] = c),
        (t[9] = d),
        (t[10] = f))
      : (f = t[10]),
    f
  );
}
var h, g, _, v;
function y() {
  return (y = e(() => {
    ((h = s()),
      (g = a()),
      r(),
      c(),
      (_ = o()),
      (v = t({
        recent: {
          id: `conversation.timestampSeparator.recent`,
          defaultMessage: `<day>{date}</day> {time}`,
          description: `Centered timestamp separating messages in a Codex conversation. The date is a localized relative day such as Today, Yesterday, or Monday; time is the localized time of day. The day tag emphasizes the date. Keep the complete label short and adjust its order or punctuation for the locale.`,
        },
        older: {
          id: `conversation.timestampSeparator.older`,
          defaultMessage: `<day>{date}</day> at {time}`,
          description: `Centered timestamp separating older messages in a Codex conversation. The date is a localized calendar date, including the year when more than 365 days old; time is the localized time of day. The day tag emphasizes the date. Keep the complete label short and translate the date-time relationship naturally.`,
        },
      })));
  }))();
}
export { u as n, y as r, m as t };
//# sourceMappingURL=timestamp-separator-e40c4e25d609.js.map
