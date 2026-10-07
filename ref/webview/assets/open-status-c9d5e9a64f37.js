import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
  sfn as a,
} from "./app-shared-122c56612a72.js";
function o(e) {
  let n = (0, s.c)(20),
    { business: i, showHourDetail: a } = e,
    o = r();
  if (i.is_closed_permanently) {
    let e;
    return (
      n[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, c.jsx)(`span`, {
            className: `text-danger`,
            children: (0, c.jsx)(t, {
              id: `chatgpt.localBusiness.closedPermanently`,
              defaultMessage: `Permanently closed`,
              description: `Status in a local business preview or details sidebar indicating the business has permanently closed`,
            }),
          })),
          (n[0] = e))
        : (e = n[0]),
      e
    );
  }
  let l = i.is_open;
  if (l == null) return null;
  let u = i.next_open_hour;
  if (!a || u == null) {
    let e;
    return (
      n[1] === l
        ? (e = n[2])
        : ((e = l
            ? (0, c.jsx)(`span`, {
                className: `text-success`,
                children: (0, c.jsx)(t, {
                  id: `chatgpt.localBusiness.open`,
                  defaultMessage: `Open`,
                  description: `Status in a local business preview or details sidebar indicating the business is currently open`,
                }),
              })
            : (0, c.jsx)(`span`, {
                className: `text-danger`,
                children: (0, c.jsx)(t, {
                  id: `chatgpt.localBusiness.closed`,
                  defaultMessage: `Closed`,
                  description: `Status in a local business preview or details sidebar indicating the business is currently closed`,
                }),
              })),
          (n[1] = l),
          (n[2] = e)),
      e
    );
  }
  let d = i.local_day ?? new Date().getDay(),
    f = i.local_day != null && l && u.end <= u.start ? (u.day + 1) % 7 : u.day,
    p = l ? u.end : u.start,
    m;
  n[3] !== o || n[4] !== p
    ? ((m = o.formatTime(
        new Date(
          0,
          0,
          0,
          Number.parseInt(p.slice(0, 2), 10),
          Number.parseInt(p.slice(2, 4), 10),
        ),
        { hour: `numeric`, minute: `2-digit` },
      )),
      (n[3] = o),
      (n[4] = p),
      (n[5] = m))
    : (m = n[5]);
  let h = m,
    g;
  n[6] === l
    ? (g = n[7])
    : ((g = (e) =>
        (0, c.jsx)(`span`, {
          className: l ? `text-success` : `text-danger`,
          children: e,
        })),
      (n[6] = l),
      (n[7] = g));
  let _ = g;
  if (f === d) {
    let e;
    return (
      n[8] !== l || n[9] !== _ || n[10] !== h
        ? ((e = l
            ? (0, c.jsx)(`span`, {
                children: (0, c.jsx)(t, {
                  id: `chatgpt.localBusiness.openUntilTime`,
                  defaultMessage: `<status>Open</status> until {time}`,
                  description: `Business status in a details sidebar when the business is currently open and closes today. The time is the locale-formatted closing time. The status tag styles Open as a positive status`,
                  values: { status: _, time: h },
                }),
              })
            : (0, c.jsx)(`span`, {
                children: (0, c.jsx)(t, {
                  id: `chatgpt.localBusiness.closedUntilTime`,
                  defaultMessage: `<status>Closed</status> until {time}`,
                  description: `Business status in a details sidebar when the business is currently closed and opens today. The time is the locale-formatted opening time. The status tag styles Closed as a negative status`,
                  values: { status: _, time: h },
                }),
              })),
          (n[8] = l),
          (n[9] = _),
          (n[10] = h),
          (n[11] = e))
        : (e = n[11]),
      e
    );
  }
  let v;
  n[12] !== o || n[13] !== f
    ? ((v = o.formatDate(new Date(0, 0, f), { weekday: `short` })),
      (n[12] = o),
      (n[13] = f),
      (n[14] = v))
    : (v = n[14]);
  let y = v,
    b;
  return (
    n[15] !== y || n[16] !== l || n[17] !== _ || n[18] !== h
      ? ((b = l
          ? (0, c.jsx)(`span`, {
              children: (0, c.jsx)(t, {
                id: `chatgpt.localBusiness.openUntilDayTime`,
                defaultMessage: `<status>Open</status> until {day} {time}`,
                description: `Business status in a details sidebar when the business is currently open and closes on a different day. The day is the locale-formatted abbreviated weekday and time is the closing time. The status tag styles Open as a positive status`,
                values: { status: _, day: y, time: h },
              }),
            })
          : (0, c.jsx)(`span`, {
              children: (0, c.jsx)(t, {
                id: `chatgpt.localBusiness.closedUntilDayTime`,
                defaultMessage: `<status>Closed</status> until {day} {time}`,
                description: `Business status in a details sidebar when the business is currently closed and opens on a different day. The day is the locale-formatted abbreviated weekday and time is the opening time. The status tag styles Closed as a negative status`,
                values: { status: _, day: y, time: h },
              }),
            })),
        (n[15] = y),
        (n[16] = l),
        (n[17] = _),
        (n[18] = h),
        (n[19] = b))
      : (b = n[19]),
    b
  );
}
var s, c;
function l() {
  return (l = e(() => {
    ((s = a()), n(), (c = i()));
  }))();
}
export { l as n, o as t };
//# sourceMappingURL=open-status-c9d5e9a64f37.js.map
