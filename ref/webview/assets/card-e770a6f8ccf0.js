import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BS as t,
  Ein as n,
  Nin as r,
  Oin as i,
  Rin as a,
  VS as o,
  aC as s,
  eln as c,
  iC as l,
  r8 as u,
  ret as d,
  sfn as f,
  vtt as p,
} from "./app-shared-122c56612a72.js";
function m(e) {
  let t = (0, _.c)(2),
    { subject: n } = e,
    i;
  return (
    t[0] === n
      ? (i = t[1])
      : ((i = n?.trim()
          ? (0, v.jsx)(v.Fragment, { children: n })
          : (0, v.jsx)(r, {
              id: `restricted.aeonMessaging.email.noSubject`,
              defaultMessage: `No subject`,
              description: `Fallback subject for a dot email whose subject is empty`,
            })),
        (t[0] = n),
        (t[1] = i)),
    i
  );
}
function h(e) {
  let r = (0, _.c)(24),
    { email: i, incoming: o, fullText: s, onOpen: c } = e,
    f = a(),
    p;
  r[0] === f
    ? (p = r[1])
    : ((p = f.formatMessage({
        id: `restricted.aeonMessaging.email.open`,
        defaultMessage: `Open email details`,
        description: `Action hint for opening a read-only dot email card`,
      })),
      (r[0] = f),
      (r[1] = p));
  let h = p,
    y,
    b;
  r[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = n({
        id: `restricted.aeonMessaging.email.copy`,
        defaultMessage: `Copy`,
        description: `Menu action that copies the full text of a dot email message`,
      })),
      (b = n({
        id: `restricted.aeonMessaging.email.copyFull`,
        defaultMessage: `Copy full message text`,
        description: `Action hint for copying the full legacy text of a dot email message`,
      })),
      (r[2] = y),
      (r[3] = b))
    : ((y = r[2]), (b = r[3]));
  let x;
  r[4] === s
    ? (x = r[5])
    : ((x = [
        {
          id: `copy-email`,
          icon: d,
          message: y,
          tooltipMessage: b,
          onSelect: () => {
            t(s);
          },
        },
      ]),
      (r[4] = s),
      (r[5] = x));
  let S;
  r[6] === c
    ? (S = r[7])
    : ((S = (e) => c(e.currentTarget)), (r[6] = c), (r[7] = S));
  let C;
  r[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, v.jsx)(u, {})), (r[8] = C))
    : (C = r[8]);
  let w;
  r[9] === i.subject
    ? (w = r[10])
    : ((w = (0, v.jsx)(`span`, {
        className: `truncate text-base font-medium`,
        children: (0, v.jsx)(m, { subject: i.subject }),
      })),
      (r[9] = i.subject),
      (r[10] = w));
  let T = o && i.recipient_role === `cc`,
    E;
  r[11] !== i.body_preview || r[12] !== T
    ? ((E = (0, v.jsx)(`span`, {
        className: `truncate text-sm text-secondary`,
        children: (0, v.jsx)(g, { preview: i.body_preview, copied: T }),
      })),
      (r[11] = i.body_preview),
      (r[12] = T),
      (r[13] = E))
    : (E = r[13]);
  let D;
  r[14] !== w || r[15] !== E
    ? ((D = (0, v.jsxs)(`span`, {
        className: `flex min-w-0 flex-1 flex-col`,
        children: [w, E],
      })),
      (r[14] = w),
      (r[15] = E),
      (r[16] = D))
    : (D = r[16]);
  let O;
  r[17] !== h || r[18] !== D || r[19] !== S
    ? ((O = (0, v.jsxs)(`button`, {
        type: `button`,
        className: `flex w-full min-w-0 cursor-interaction items-center gap-2.5 rounded-xl border border-default bg-surface px-3 py-2 text-start text-default select-none hover:bg-primary-ghost-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`,
        title: h,
        onClick: S,
        children: [C, D],
      })),
      (r[17] = h),
      (r[18] = D),
      (r[19] = S),
      (r[20] = O))
    : (O = r[20]);
  let k;
  return (
    r[21] !== O || r[22] !== x
      ? ((k = (0, v.jsx)(l, { items: x, children: O })),
        (r[21] = O),
        (r[22] = x),
        (r[23] = k))
      : (k = r[23]),
    k
  );
}
function g(e) {
  let t = (0, _.c)(4),
    { preview: n, copied: i } = e;
  if (i) {
    let e;
    return (
      t[0] === n
        ? (e = t[1])
        : ((e = n?.trim()
            ? (0, v.jsx)(r, {
                id: `restricted.aeonMessaging.email.copiedPreview`,
                defaultMessage: `CC • {preview}`,
                description: `Email preview prefixed with CC when the dot was copied rather than directly addressed`,
                values: { preview: n },
              })
            : (0, v.jsx)(r, {
                id: `restricted.aeonMessaging.email.copiedNoPreview`,
                defaultMessage: `CC • No preview available`,
                description: `Fallback preview when the dot was copied on an email without readable preview text`,
              })),
          (t[0] = n),
          (t[1] = e)),
      e
    );
  }
  let a;
  return (
    t[2] === n
      ? (a = t[3])
      : ((a = n?.trim()
          ? (0, v.jsx)(v.Fragment, { children: n })
          : (0, v.jsx)(r, {
              id: `restricted.aeonMessaging.email.noPreview`,
              defaultMessage: `No preview available`,
              description: `Fallback preview for a dot email without readable preview text`,
            })),
        (t[2] = n),
        (t[3] = a)),
    a
  );
}
var _, v;
function y() {
  return (y = e(() => {
    ((_ = f()), i(), s(), p(), o(), (v = c()));
  }))();
}
export { m as n, y as r, h as t };
//# sourceMappingURL=card-e770a6f8ccf0.js.map
