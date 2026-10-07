import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  IE as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  Rin as s,
  US as c,
  YS as l,
  ZS as u,
  cfn as d,
  dYt as f,
  eC as p,
  eln as m,
  jen as h,
  ken as g,
  o7 as _,
  r8 as v,
  sfn as y,
  tC as b,
  uYt as x,
  vtt as S,
} from "./app-shared-122c56612a72.js";
import {
  $i as C,
  Qi as w,
  Uln as T,
  Umt as E,
  Vln as D,
  Wmt as O,
  bGt as k,
  vGt as A,
} from "./app-initial-69cd8dbddec5.js";
import { n as j, r as M } from "./card-e770a6f8ccf0.js";
function N(e) {
  let t = (0, L.c)(6),
    { body: n } = e,
    r;
  t[0] === n
    ? (r = t[1])
    : ((r = g(n, { gfm: !0, breaks: !0 })), (t[0] = n), (t[1] = r));
  let i = r,
    a,
    o;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = { kind: `base` }),
      (o = { a: I, img: P, code: F }),
      (t[2] = a),
      (t[3] = o))
    : ((a = t[2]), (o = t[3]));
  let s;
  return (
    t[4] === i
      ? (s = t[5])
      : ((s = (0, R.jsx)(`div`, {
          className: `min-w-0 text-base select-text`,
          children: (0, R.jsx)(w, {
            tokens: i,
            externalResourcePolicy: `restricted`,
            textStyle: a,
            components: o,
          }),
        })),
        (t[4] = i),
        (t[5] = s)),
    s
  );
}
function P() {
  return null;
}
function F(e) {
  let t = (0, L.c)(3),
    { children: n, inline: r } = e,
    i;
  return (
    t[0] !== n || t[1] !== r
      ? ((i = r
          ? (0, R.jsx)(`code`, { children: n })
          : (0, R.jsx)(`pre`, {
              className: `overflow-x-auto rounded-lg bg-surface-secondary p-3 text-sm whitespace-pre`,
              children: (0, R.jsx)(`code`, { children: n }),
            })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function I(e) {
  let t = (0, L.c)(12),
    { children: n, href: r } = e,
    i = s(),
    a;
  try {
    let e = r ?? ``,
      n;
    (t[0] === e ? (n = t[1]) : ((n = new URL(e)), (t[0] = e), (t[1] = n)),
      (a = n));
  } catch {
    let e;
    return (
      t[2] === n
        ? (e = t[3])
        : ((e = (0, R.jsx)(R.Fragment, { children: n })),
          (t[2] = n),
          (t[3] = e)),
      e
    );
  }
  if (a.protocol !== `https:`) {
    let e;
    return (
      t[4] === n
        ? (e = t[5])
        : ((e = (0, R.jsx)(R.Fragment, { children: n })),
          (t[4] = n),
          (t[5] = e)),
      e
    );
  }
  let o = a.href,
    c;
  t[6] === i
    ? (c = t[7])
    : ((c = i.formatMessage({
        id: `restricted.aeonMessaging.email.openLink`,
        defaultMessage: `Open link in browser`,
        description: `Action hint for an HTTPS link in a received dot email`,
      })),
      (t[6] = i),
      (t[7] = c));
  let l;
  return (
    t[8] !== n || t[9] !== c || t[10] !== a.href
      ? ((l = (0, R.jsx)(D, {
          href: o,
          initiator: `external_link`,
          requiresConfirmation: !0,
          title: c,
          children: n,
        })),
        (t[8] = n),
        (t[9] = c),
        (t[10] = a.href),
        (t[11] = l))
      : (l = t[11]),
    l
  );
}
var L, R;
function z() {
  return (z = e(() => {
    ((L = y()), h(), a(), T(), C(), (R = m()));
  }))();
}
function B(e) {
  let n = (0, G.c)(43),
    {
      client: a,
      sessionKey: o,
      roomId: l,
      messageId: d,
      openId: m,
      trigger: h,
      onClose: g,
    } = e,
    _ = s(),
    y = (0, K.useContext)(A),
    b = (0, K.useRef)(!1),
    x;
  n[0] !== d || n[1] !== m || n[2] !== l || n[3] !== o
    ? ((x = [`orbit-email-details`, o, l, d, m]),
      (n[0] = d),
      (n[1] = m),
      (n[2] = l),
      (n[3] = o),
      (n[4] = x))
    : (x = n[4]);
  let S;
  n[5] !== a || n[6] !== d || n[7] !== l
    ? ((S = (e) => {
        let { signal: t } = e;
        return a.read(l, d, t);
      }),
      (n[5] = a),
      (n[6] = d),
      (n[7] = l),
      (n[8] = S))
    : (S = n[8]);
  let C;
  n[9] !== x || n[10] !== S
    ? ((C = {
        queryKey: x,
        queryFn: S,
        staleTime: 0,
        gcTime: 0,
        retry: !1,
        refetchOnMount: `always`,
      }),
      (n[9] = x),
      (n[10] = S),
      (n[11] = C))
    : (C = n[11]);
  let {
      data: w,
      error: T,
      isPending: D,
      isFetching: O,
      isPaused: k,
      refetch: j,
    } = f(C),
    M;
  n[12] === T
    ? (M = n[13])
    : ((M = T instanceof E && [401, 403, 404].includes(T.status ?? 0)),
      (n[12] = T),
      (n[13] = M));
  let N = M,
    P = D || O || k,
    F = y == null ? void 0 : `max-w-full`,
    I;
  n[14] === g
    ? (I = n[15])
    : ((I = (e) => {
        e || ((b.current = !0), g());
      }),
      (n[14] = g),
      (n[15] = I));
  let L;
  n[16] === h
    ? (L = n[17])
    : ((L = {
        "aria-describedby": void 0,
        onInteractOutside: V,
        onCloseAutoFocus: (e) => {
          (e.preventDefault(),
            b.current && h.isConnected && h.focus({ preventScroll: !0 }));
        },
      }),
      (n[16] = h),
      (n[17] = L));
  let R;
  n[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, q.jsx)(v, {})), (n[18] = R))
    : (R = n[18]);
  let z;
  n[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, q.jsxs)(`div`, {
        className: `flex shrink-0 items-center gap-2 pe-8 text-secondary select-none`,
        children: [
          R,
          (0, q.jsx)(p, {
            className: `text-sm font-medium`,
            children: (0, q.jsx)(i, {
              id: `restricted.aeonMessaging.email.details`,
              defaultMessage: `Email details`,
              description: `Title of the read-only saved email detail panel in dot messaging`,
            }),
          }),
        ],
      })),
      (n[19] = z))
    : (z = n[19]);
  let B;
  n[20] !== k || n[21] !== P
    ? ((B =
        P &&
        (0, q.jsxs)(`div`, {
          role: `status`,
          className: `flex items-center gap-2 text-secondary`,
          children: [
            (0, q.jsx)(t, {}),
            k
              ? (0, q.jsx)(i, {
                  id: `restricted.aeonMessaging.email.waitingForConnection`,
                  defaultMessage: `Waiting for a connection…`,
                  description: `Status when reading a saved dot email is paused offline and will resume after reconnecting`,
                })
              : (0, q.jsx)(i, {
                  id: `restricted.aeonMessaging.email.loading`,
                  defaultMessage: `Loading email…`,
                  description: `Status while reading a saved dot email`,
                }),
          ],
        })),
      (n[20] = k),
      (n[21] = P),
      (n[22] = B))
    : (B = n[22]);
  let U;
  n[23] !== T || n[24] !== _ || n[25] !== P || n[26] !== j || n[27] !== N
    ? ((U =
        !P &&
        T != null &&
        (0, q.jsxs)(`div`, {
          role: `alert`,
          className: `flex flex-col gap-3`,
          children: [
            N
              ? (0, q.jsx)(i, {
                  id: `restricted.aeonMessaging.email.unavailable`,
                  defaultMessage: `This email is no longer available`,
                  description: `Message when a saved dot email is missing or inaccessible to the current account`,
                })
              : (0, q.jsx)(i, {
                  id: `restricted.aeonMessaging.email.failed`,
                  defaultMessage: `Couldn’t load this email`,
                  description: `Retryable error reading a saved dot email`,
                }),
            !N &&
              (0, q.jsx)(r, {
                color: `outline`,
                onClick: () => void j(),
                title: _.formatMessage({
                  id: `restricted.aeonMessaging.email.retry`,
                  defaultMessage: `Retry loading email`,
                  description: `Action to retry reading a saved dot email`,
                }),
                children: (0, q.jsx)(i, {
                  id: `restricted.aeonMessaging.email.retry`,
                  defaultMessage: `Retry loading email`,
                  description: `Action to retry reading a saved dot email`,
                }),
              }),
          ],
        })),
      (n[23] = T),
      (n[24] = _),
      (n[25] = P),
      (n[26] = j),
      (n[27] = N),
      (n[28] = U))
    : (U = n[28]);
  let W;
  n[29] !== w || n[30] !== T || n[31] !== P
    ? ((W = !P && T == null && w != null && (0, q.jsx)(H, { detail: w })),
      (n[29] = w),
      (n[30] = T),
      (n[31] = P),
      (n[32] = W))
    : (W = n[32]);
  let J;
  n[33] !== B || n[34] !== U || n[35] !== W
    ? ((J = (0, q.jsxs)(c, {
        className: `max-h-[min(680px,calc(100dvh/var(--codex-window-zoom)-4rem))] min-h-0 gap-4 overflow-hidden`,
        children: [
          z,
          (0, q.jsxs)(`div`, {
            className: `min-h-0 overflow-y-auto`,
            children: [B, U, W],
          }),
        ],
      })),
      (n[33] = B),
      (n[34] = U),
      (n[35] = W),
      (n[36] = J))
    : (J = n[36]);
  let Y;
  return (
    n[37] !== y || n[38] !== J || n[39] !== F || n[40] !== I || n[41] !== L
      ? ((Y = (0, q.jsx)(u, {
          open: !0,
          modal: !1,
          size: `wide`,
          variant: `chatgpt`,
          portalContainer: y,
          contentClassName: F,
          onOpenChange: I,
          contentProps: L,
          children: J,
        })),
        (n[37] = y),
        (n[38] = J),
        (n[39] = F),
        (n[40] = I),
        (n[41] = L),
        (n[42] = Y))
      : (Y = n[42]),
    Y
  );
}
function V(e) {
  return e.preventDefault();
}
function H(e) {
  let t = (0, G.c)(59),
    { detail: n } = e,
    r = s(),
    a,
    o,
    c,
    l,
    u,
    d,
    f,
    p,
    m,
    h,
    g;
  if (
    t[0] !== n.cc_addresses ||
    t[1] !== n.from_address ||
    t[2] !== n.sent_at ||
    t[3] !== n.subject ||
    t[4] !== n.to_addresses ||
    t[5] !== r
  ) {
    let e = n.sent_at == null ? null : new Date(n.sent_at);
    ((o = `flex min-w-0 flex-col gap-4 select-text`),
      t[17] === n.subject
        ? (c = t[18])
        : ((c = (0, q.jsx)(`h3`, {
            className: `heading-lg font-semibold wrap-anywhere`,
            children: (0, q.jsx)(j, { subject: n.subject }),
          })),
          (t[17] = n.subject),
          (t[18] = c)),
      (p = `grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm wrap-anywhere`));
    let s;
    (t[19] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (0, q.jsx)(`dt`, {
          className: `text-secondary`,
          children: (0, q.jsx)(i, {
            id: `restricted.aeonMessaging.email.from`,
            defaultMessage: `From`,
            description: `Sender field in saved email details`,
          }),
        })),
        (t[19] = s))
      : (s = t[19]),
      t[20] === n.from_address
        ? (m = t[21])
        : ((m = (0, q.jsxs)(`div`, {
            className: `contents`,
            children: [
              s,
              (0, q.jsx)(`dd`, {
                className: `min-w-0 font-medium`,
                children: n.from_address,
              }),
            ],
          })),
          (t[20] = n.from_address),
          (t[21] = m)));
    let _;
    t[22] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((_ = (0, q.jsx)(`dt`, {
          className: `text-secondary`,
          children: (0, q.jsx)(i, {
            id: `restricted.aeonMessaging.email.to`,
            defaultMessage: `To`,
            description: `Direct recipients field in saved email details`,
          }),
        })),
        (t[22] = _))
      : (_ = t[22]);
    let v;
    (t[23] === n.to_addresses
      ? (v = t[24])
      : ((v = n.to_addresses.join(`, `)),
        (t[23] = n.to_addresses),
        (t[24] = v)),
      t[25] === v
        ? (h = t[26])
        : ((h = (0, q.jsxs)(`div`, {
            className: `contents`,
            children: [
              _,
              (0, q.jsx)(`dd`, { className: `min-w-0`, children: v }),
            ],
          })),
          (t[25] = v),
          (t[26] = h)),
      t[27] === n.cc_addresses
        ? (g = t[28])
        : ((g =
            n.cc_addresses.length > 0 &&
            (0, q.jsxs)(`div`, {
              className: `contents`,
              children: [
                (0, q.jsx)(`dt`, {
                  className: `text-secondary`,
                  children: (0, q.jsx)(i, {
                    id: `restricted.aeonMessaging.email.cc`,
                    defaultMessage: `Cc`,
                    description: `Copied recipients field in saved email details`,
                  }),
                }),
                (0, q.jsx)(`dd`, {
                  className: `min-w-0`,
                  children: n.cc_addresses.join(`, `),
                }),
              ],
            })),
          (t[27] = n.cc_addresses),
          (t[28] = g)),
      (d = `contents`),
      t[29] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((f = (0, q.jsx)(`dt`, {
            className: `text-secondary`,
            children: (0, q.jsx)(i, {
              id: `restricted.aeonMessaging.email.date`,
              defaultMessage: `Date`,
              description: `Date field in saved email details`,
            }),
          })),
          (t[29] = f))
        : (f = t[29]),
      (a = `min-w-0 text-secondary`),
      (l = n.sent_at ?? void 0),
      (u =
        e == null || Number.isNaN(e.getTime())
          ? n.sent_at
          : r.formatDate(e, { dateStyle: `medium`, timeStyle: `short` })),
      (t[0] = n.cc_addresses),
      (t[1] = n.from_address),
      (t[2] = n.sent_at),
      (t[3] = n.subject),
      (t[4] = n.to_addresses),
      (t[5] = r),
      (t[6] = a),
      (t[7] = o),
      (t[8] = c),
      (t[9] = l),
      (t[10] = u),
      (t[11] = d),
      (t[12] = f),
      (t[13] = p),
      (t[14] = m),
      (t[15] = h),
      (t[16] = g));
  } else
    ((a = t[6]),
      (o = t[7]),
      (c = t[8]),
      (l = t[9]),
      (u = t[10]),
      (d = t[11]),
      (f = t[12]),
      (p = t[13]),
      (m = t[14]),
      (h = t[15]),
      (g = t[16]));
  let _;
  t[30] !== a || t[31] !== l || t[32] !== u
    ? ((_ = (0, q.jsx)(`dd`, { className: a, title: l, children: u })),
      (t[30] = a),
      (t[31] = l),
      (t[32] = u),
      (t[33] = _))
    : (_ = t[33]);
  let v;
  t[34] !== _ || t[35] !== d || t[36] !== f
    ? ((v = (0, q.jsxs)(`div`, { className: d, children: [f, _] })),
      (t[34] = _),
      (t[35] = d),
      (t[36] = f),
      (t[37] = v))
    : (v = t[37]);
  let y;
  t[38] !== v || t[39] !== p || t[40] !== m || t[41] !== h || t[42] !== g
    ? ((y = (0, q.jsxs)(`dl`, { className: p, children: [m, h, g, v] })),
      (t[38] = v),
      (t[39] = p),
      (t[40] = m),
      (t[41] = h),
      (t[42] = g),
      (t[43] = y))
    : (y = t[43]);
  let b;
  t[44] === n.attachment_names
    ? (b = t[45])
    : ((b =
        n.attachment_names.length > 0 &&
        (0, q.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-2 text-sm`,
          children: [
            (0, q.jsx)(`h3`, {
              className: `text-secondary`,
              children: (0, q.jsx)(i, {
                id: `restricted.aeonMessaging.email.attachmentNames`,
                defaultMessage: `Attachments`,
                description: `Heading for attachment filenames in saved email details`,
              }),
            }),
            (0, q.jsx)(`ul`, {
              className: `flex min-w-0 flex-wrap gap-2`,
              children: n.attachment_names.map(U),
            }),
          ],
        })),
      (t[44] = n.attachment_names),
      (t[45] = b));
  let x;
  t[46] === n
    ? (x = t[47])
    : ((x = (0, q.jsx)(W, { detail: n })), (t[46] = n), (t[47] = x));
  let S;
  t[48] === n.body_text
    ? (S = t[49])
    : ((S = (0, q.jsx)(N, { body: n.body_text })),
      (t[48] = n.body_text),
      (t[49] = S));
  let C;
  t[50] !== x || t[51] !== S
    ? ((C = (0, q.jsxs)(`div`, {
        className: `flex min-w-0 flex-col gap-4 border-t border-default pt-4`,
        children: [x, S],
      })),
      (t[50] = x),
      (t[51] = S),
      (t[52] = C))
    : (C = t[52]);
  let w;
  return (
    t[53] !== o || t[54] !== c || t[55] !== y || t[56] !== b || t[57] !== C
      ? ((w = (0, q.jsxs)(`article`, { className: o, children: [c, y, b, C] })),
        (t[53] = o),
        (t[54] = c),
        (t[55] = y),
        (t[56] = b),
        (t[57] = C),
        (t[58] = w))
      : (w = t[58]),
    w
  );
}
function U(e, t) {
  return (0, q.jsxs)(
    `li`,
    {
      className: `flex min-w-0 items-center gap-2 rounded-lg border border-default bg-surface-secondary px-3 py-2`,
      children: [
        (0, q.jsx)(_, {}),
        (0, q.jsx)(`span`, { className: `min-w-0 wrap-anywhere`, children: e }),
      ],
    },
    `${t}:${e}`,
  );
}
function W(e) {
  let t = (0, G.c)(23),
    { detail: n } = e,
    r;
  t[0] === n.headers_truncated
    ? (r = t[1])
    : ((r =
        n.headers_truncated &&
        (0, q.jsx)(`p`, {
          children: (0, q.jsx)(i, {
            id: `restricted.aeonMessaging.email.truncatedHeaders`,
            defaultMessage: `Some email headers were shortened`,
            description: `Warning that the saved email header projection was truncated`,
          }),
        })),
      (t[0] = n.headers_truncated),
      (t[1] = r));
  let a;
  t[2] === n.to_addresses_truncated
    ? (a = t[3])
    : ((a =
        n.to_addresses_truncated &&
        (0, q.jsx)(`p`, {
          children: (0, q.jsx)(i, {
            id: `restricted.aeonMessaging.email.truncatedTo`,
            defaultMessage: `Some To recipients are not shown`,
            description: `Warning that the saved email To recipient list was truncated`,
          }),
        })),
      (t[2] = n.to_addresses_truncated),
      (t[3] = a));
  let o;
  t[4] === n.cc_addresses_truncated
    ? (o = t[5])
    : ((o =
        n.cc_addresses_truncated &&
        (0, q.jsx)(`p`, {
          children: (0, q.jsx)(i, {
            id: `restricted.aeonMessaging.email.truncatedCc`,
            defaultMessage: `Some Cc recipients are not shown`,
            description: `Warning that the saved email Cc recipient list was truncated`,
          }),
        })),
      (t[4] = n.cc_addresses_truncated),
      (t[5] = o));
  let s;
  t[6] === n.body_text_truncated
    ? (s = t[7])
    : ((s =
        n.body_text_truncated &&
        (0, q.jsx)(`p`, {
          children: (0, q.jsx)(i, {
            id: `restricted.aeonMessaging.email.truncatedBody`,
            defaultMessage: `This email was shortened because it is too long to display in full`,
            description: `Warning that the saved email body was truncated`,
          }),
        })),
      (t[6] = n.body_text_truncated),
      (t[7] = s));
  let c;
  t[8] !== n.body_text_total_utf8_bytes ||
  t[9] !== n.body_text_total_utf8_bytes_is_lower_bound
    ? ((c =
        n.body_text_total_utf8_bytes_is_lower_bound &&
        (0, q.jsx)(`p`, {
          children: (0, q.jsx)(i, {
            id: `restricted.aeonMessaging.email.minimumBodySize`,
            defaultMessage: `The full email body is at least {count, number} bytes`,
            description: `Warning that only a lower bound of the saved email body size is known; count is the minimum UTF-8 byte count`,
            values: { count: n.body_text_total_utf8_bytes },
          }),
        })),
      (t[8] = n.body_text_total_utf8_bytes),
      (t[9] = n.body_text_total_utf8_bytes_is_lower_bound),
      (t[10] = c))
    : (c = t[10]);
  let l;
  t[11] === n.mime_structure_truncated
    ? (l = t[12])
    : ((l =
        n.mime_structure_truncated &&
        (0, q.jsx)(`p`, {
          children: (0, q.jsx)(i, {
            id: `restricted.aeonMessaging.email.truncatedMime`,
            defaultMessage: `Some parts of this email could not be included`,
            description: `Warning that the saved email MIME structure was truncated during bounded parsing`,
          }),
        })),
      (t[11] = n.mime_structure_truncated),
      (t[12] = l));
  let u;
  t[13] === n.attachments_truncated
    ? (u = t[14])
    : ((u =
        n.attachments_truncated &&
        (0, q.jsx)(`p`, {
          children: (0, q.jsx)(i, {
            id: `restricted.aeonMessaging.email.truncatedAttachments`,
            defaultMessage: `Some attachments are not shown`,
            description: `Warning that the saved email attachment list was truncated`,
          }),
        })),
      (t[13] = n.attachments_truncated),
      (t[14] = u));
  let d;
  return (
    t[15] !== r ||
    t[16] !== a ||
    t[17] !== o ||
    t[18] !== s ||
    t[19] !== c ||
    t[20] !== l ||
    t[21] !== u
      ? ((d = (0, q.jsxs)(`div`, {
          className: `flex flex-col gap-1 text-sm text-secondary empty:hidden`,
          role: `status`,
          children: [r, a, o, s, c, l, u],
        })),
        (t[15] = r),
        (t[16] = a),
        (t[17] = o),
        (t[18] = s),
        (t[19] = c),
        (t[20] = l),
        (t[21] = u),
        (t[22] = d))
      : (d = t[22]),
    d
  );
}
var G, K, q;
function J() {
  return (J = e(() => {
    ((G = y()),
      x(),
      (K = d()),
      a(),
      k(),
      o(),
      b(),
      l(),
      S(),
      n(),
      O(),
      z(),
      M(),
      (q = m()));
  }))();
}
J();
export { B as OrbitEmailDetails };
//# sourceMappingURL=details-f92e316f3179.js.map
