import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BS as t,
  FG as n,
  LE as r,
  ME as i,
  NE as a,
  Nin as o,
  Oin as s,
  PE as c,
  PG as l,
  RE as u,
  Rin as d,
  Sl as f,
  VS as p,
  _7t as m,
  eln as h,
  f7t as g,
  h2 as _,
  m2 as v,
  sfn as y,
  xl as b,
} from "./app-shared-122c56612a72.js";
import {
  C as x,
  Dhn as S,
  Ehn as C,
  Fhn as w,
  H4 as T,
  Ihn as E,
  Jf as D,
  N2 as O,
  P2 as k,
  S as A,
  V4 as j,
  Yf as ee,
  a3 as te,
  aTn as ne,
  e3 as re,
  eyn as ie,
  jX as M,
  kX as N,
  nTn as P,
  p4 as F,
  s3 as I,
  tyn as L,
  u4 as R,
} from "./app-initial-69cd8dbddec5.js";
import { n as z, t as B } from "./parsePhoneNumber-1c038b3a80d8.js";
function V(e) {
  let t = (0, H.c)(12),
    { children: n, description: r, disclaimer: i } = e,
    a;
  t[0] === n
    ? (a = t[1])
    : ((a = (0, U.jsx)(`div`, {
        className: `flex min-w-0 flex-1 flex-col items-center justify-center gap-2`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = a));
  let o;
  t[2] === r
    ? (o = t[3])
    : ((o =
        r == null
          ? null
          : (0, U.jsx)(`div`, { className: `shrink-0`, children: r })),
      (t[2] = r),
      (t[3] = o));
  let s;
  t[4] !== a || t[5] !== o
    ? ((s = (0, U.jsxs)(`div`, {
        className: `flex min-h-55.5 min-w-0 flex-1 flex-col gap-3 rounded-2xl bg-text/5 px-6 py-5 @max-xs/contact-setup:min-h-88`,
        children: [a, o],
      })),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s))
    : (s = t[6]);
  let c;
  t[7] === i
    ? (c = t[8])
    : ((c =
        i == null
          ? null
          : (0, U.jsx)(`div`, { className: `shrink-0`, children: i })),
      (t[7] = i),
      (t[8] = c));
  let l;
  return (
    t[9] !== s || t[10] !== c
      ? ((l = (0, U.jsxs)(`div`, {
          className: `flex w-full min-w-0 flex-1 flex-col gap-3 text-center`,
          children: [s, c],
        })),
        (t[9] = s),
        (t[10] = c),
        (t[11] = l))
      : (l = t[11]),
    l
  );
}
function ae({
  title: e,
  description: t,
  icon: n = (0, U.jsx)(r, { asset: b, className: `text-secondary` }),
  titleAs: i = `h3`,
  role: a,
}) {
  return (0, U.jsxs)(V, {
    description: null,
    children: [
      n,
      (0, U.jsxs)(`div`, {
        className: `flex flex-col gap-3 select-none`,
        children: [
          (0, U.jsx)(i, { className: `text-base font-semibold`, children: e }),
          (0, U.jsx)(`div`, {
            className: `px-6 text-sm text-secondary`,
            role: a,
            children: t,
          }),
        ],
      }),
    ],
  });
}
function oe() {
  let e = (0, H.c)(3),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = (0, U.jsx)(D, {
        className: `mx-auto h-3 w-48 max-w-full rounded`,
        variant: `prominent`,
        "aria-hidden": !0,
      })),
      (e[0] = t))
    : (t = e[0]);
  let n;
  e[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = (0, U.jsx)(V, {
        description: t,
        children: (0, U.jsxs)(`div`, {
          className: `flex w-full flex-col items-center gap-3`,
          "aria-hidden": !0,
          children: [
            (0, U.jsx)(D, {
              className: `h-7 w-32 max-w-full rounded-md`,
              variant: `prominent`,
            }),
            (0, U.jsx)(D, {
              className: `h-4 w-24 max-w-full rounded`,
              variant: `prominent`,
            }),
          ],
        }),
      })),
      (e[1] = n))
    : (n = e[1]);
  let r;
  return (
    e[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, U.jsxs)(`div`, {
          className: `flex flex-1 flex-col gap-6`,
          role: `status`,
          children: [
            n,
            (0, U.jsx)(i, {
              color: `primary`,
              size: `detailAction`,
              loading: !0,
              disabled: !0,
              children: (0, U.jsx)(o, {
                id: `restricted.aeon.contact.loading`,
                defaultMessage: `Loading…`,
                description: `Status and disabled action while the selected contact channel loads`,
              }),
            }),
          ],
        })),
        (e[2] = r))
      : (r = e[2]),
    r
  );
}
var H, U;
function W() {
  return (W = e(() => {
    ((H = y()), f(), s(), c(), u(), ee(), (U = h()));
  }))();
}
function se(e) {
  let t = (0, G.c)(19),
    { value: n, ariaLabel: r, conversationId: i } = e,
    a = m(i == null ? null : R, i),
    o = a?.kind === `snapshot` && a.inlineSrc == null,
    s;
  t[0] === o ? (s = t[1]) : ((s = { enabled: o }), (t[0] = o), (t[1] = s));
  let { src: c } = ne(a?.kind === `snapshot` ? a.assetPointer : ``, q, s),
    l;
  if (a?.kind === `image`) {
    let e = a.src === T,
      n;
    (t[2] !== a.src || t[3] !== e
      ? ((n = { src: a.src, fillSilhouette: e }),
        (t[2] = a.src),
        (t[3] = e),
        (t[4] = n))
      : (n = t[4]),
      (l = n));
  } else if (a?.kind === `snapshot`) {
    let e = a.inlineSrc ?? c ?? a.fallbackSrc,
      n = e === T,
      r;
    (t[5] !== e || t[6] !== n
      ? ((r = { src: e, fillSilhouette: n }),
        (t[5] = e),
        (t[6] = n),
        (t[7] = r))
      : (r = t[7]),
      (l = r));
  } else if (a?.kind === `pet`) {
    let e;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = te(`idle`, !0)), (t[8] = e))
      : (e = t[8]);
    let n = e.frames[0],
      r = I.columns,
      i = a.spriteRowCount ?? I.rows,
      o = n.rowIndex / i,
      s = 1 / i,
      c;
    t[9] !== o || t[10] !== s
      ? ((c = { x: n.columnIndex / r, y: o, width: 1 / r, height: s }),
        (t[9] = o),
        (t[10] = s),
        (t[11] = c))
      : (c = t[11]);
    let u;
    (t[12] !== a.spritesheetUrl || t[13] !== c
      ? ((u = { src: a.spritesheetUrl, crop: c }),
        (t[12] = a.spritesheetUrl),
        (t[13] = c),
        (t[14] = u))
      : (u = t[14]),
      (l = u));
  }
  let u;
  return (
    t[15] !== r || t[16] !== l || t[17] !== n
      ? ((u = (0, K.jsx)(A, {
          value: n,
          ariaLabel: r,
          size: `compact`,
          portrait: l,
          fallback: null,
        })),
        (t[15] = r),
        (t[16] = l),
        (t[17] = n),
        (t[18] = u))
      : (u = t[18]),
    u
  );
}
var G, K, q;
function J() {
  return (J = e(() => {
    ((G = y()), re(), g(), j(), k(), x(), F(), P(), (K = h()), (q = O()));
  }))();
}
function Y(e, t, n, r, i) {
  let a = n == null || E(n) ? `dot` : n.trim(),
    o = r?.trim(),
    s = o
      ? e.formatMessage(
          {
            id: `restricted.aeon.messaging.greeting.withSender`,
            defaultMessage: `Hey {name}, it's {sender}!`,
            description: `Editable text-message draft introducing the user by their profile name (sender). name is the dot's custom name, or the lowercase untranslated product name dot. No message is sent automatically.`,
          },
          { name: a, sender: o },
        )
      : e.formatMessage(
          {
            id: `restricted.aeon.messaging.greeting.withoutSender`,
            defaultMessage: `Hey {name}!`,
            description: `Editable text-message draft used when the user has no profile name. name is the dot's custom name, or the lowercase untranslated product name dot. No message is sent automatically.`,
          },
          { name: a },
        );
  return `sms:${t}${i === `messages` ? `&` : `?&`}body=${encodeURIComponent(s)}`;
}
function X() {
  return (X = e(() => {
    w();
  }))();
}
function ce(e) {
  let r = (0, Z.c)(47),
    { destination: a, orbitName: s, conversationId: c } = e,
    l = d(),
    { accountId: u, userId: f, nameAtLogin: p } = n(),
    h;
  r[0] !== u || r[1] !== f
    ? ((h = { accountId: u, userId: f }), (r[0] = u), (r[1] = f), (r[2] = h))
    : (h = r[2]);
  let { data: g } = m(N, h),
    _ = m(S, c),
    v,
    y,
    b,
    x,
    C,
    w,
    T,
    E;
  if (
    r[3] !== c ||
    r[4] !== a ||
    r[5] !== l ||
    r[6] !== p ||
    r[7] !== s ||
    r[8] !== _ ||
    r[9] !== g
  ) {
    let e = z(a),
      t = s ?? _,
      n = g == null ? p : g.name,
      i;
    r[18] !== a || r[19] !== l || r[20] !== n || r[21] !== t
      ? ((i = Y(l, a, t, n, `qr`)),
        (r[18] = a),
        (r[19] = l),
        (r[20] = n),
        (r[21] = t),
        (r[22] = i))
      : (i = r[22]);
    let u = i;
    T = `flex min-w-0 flex-col items-center gap-3`;
    let d;
    (r[23] === l
      ? (d = r[24])
      : ((d = l.formatMessage(
          {
            id: `restricted.aeon.messaging.textQrCode.label.productName`,
            defaultMessage: `QR code to text your {dot}`,
            description: `Accessible label for a QR code that opens a message addressed to the user's dot. It does not send a message. The dot placeholder is the untranslated term for the user's agent.`,
          },
          { dot: `dot` },
        )),
        (r[23] = l),
        (r[24] = d)),
      r[25] !== c || r[26] !== u || r[27] !== d
        ? ((E = (0, Q.jsx)(se, { value: u, ariaLabel: d, conversationId: c })),
          (r[25] = c),
          (r[26] = u),
          (r[27] = d),
          (r[28] = E))
        : (E = r[28]),
      (w = `text-sm text-secondary select-none`),
      (v = o),
      (b = `restricted.aeon.messaging.textQrCode.verify`),
      (x = `Send a text to <number>{phoneNumber}</number> to verify`),
      (C = `Instruction for verifying texting with a dot. phoneNumber is the dot's destination phone number; the number tag is a button that copies that number.`),
      (y =
        e?.countryCallingCode === `1`
          ? `+1 ${e.formatNational()}`
          : (e?.formatInternational() ?? a)),
      (r[3] = c),
      (r[4] = a),
      (r[5] = l),
      (r[6] = p),
      (r[7] = s),
      (r[8] = _),
      (r[9] = g),
      (r[10] = v),
      (r[11] = y),
      (r[12] = b),
      (r[13] = x),
      (r[14] = C),
      (r[15] = w),
      (r[16] = T),
      (r[17] = E));
  } else
    ((v = r[10]),
      (y = r[11]),
      (b = r[12]),
      (x = r[13]),
      (C = r[14]),
      (w = r[15]),
      (T = r[16]),
      (E = r[17]));
  let D;
  r[29] === a
    ? (D = r[30])
    : ((D = (e) =>
        (0, Q.jsx)(
          i,
          {
            className: `inline-flex align-baseline underline`,
            color: `ghostActive`,
            size: `inline`,
            type: `button`,
            "data-dd-privacy": `mask`,
            onClick: (e) => void t(a, e),
            children: e,
          },
          `phone-number`,
        )),
      (r[29] = a),
      (r[30] = D));
  let O;
  r[31] !== y || r[32] !== D
    ? ((O = { phoneNumber: y, number: D }),
      (r[31] = y),
      (r[32] = D),
      (r[33] = O))
    : (O = r[33]);
  let k;
  r[34] !== v || r[35] !== O || r[36] !== b || r[37] !== x || r[38] !== C
    ? ((k = (0, Q.jsx)(v, {
        id: b,
        defaultMessage: x,
        description: C,
        values: O,
      })),
      (r[34] = v),
      (r[35] = O),
      (r[36] = b),
      (r[37] = x),
      (r[38] = C),
      (r[39] = k))
    : (k = r[39]);
  let A;
  r[40] !== k || r[41] !== w
    ? ((A = (0, Q.jsx)(`p`, { className: w, children: k })),
      (r[40] = k),
      (r[41] = w),
      (r[42] = A))
    : (A = r[42]);
  let j;
  return (
    r[43] !== A || r[44] !== T || r[45] !== E
      ? ((j = (0, Q.jsxs)(`div`, { className: T, children: [E, A] })),
        (r[43] = A),
        (r[44] = T),
        (r[45] = E),
        (r[46] = j))
      : (j = r[46]),
    j
  );
}
function le(e) {
  let r = (0, Z.c)(23),
    { destination: s, orbitName: c, conversationId: l, color: u, size: f } = e,
    p = u === void 0 ? `primary` : u,
    h = f === void 0 ? `detailAction` : f,
    g = d(),
    { accountId: _, userId: y, nameAtLogin: b } = n(),
    x;
  r[0] !== _ || r[1] !== y
    ? ((x = { accountId: _, userId: y }), (r[0] = _), (r[1] = y), (r[2] = x))
    : (x = r[2]);
  let { data: C } = m(N, x),
    w = m(S, l),
    T = c ?? w,
    E = C == null ? b : C.name,
    D;
  r[3] !== s || r[4] !== g || r[5] !== T || r[6] !== E
    ? ((D = Y(g, s, T, E, `messages`)),
      (r[3] = s),
      (r[4] = g),
      (r[5] = T),
      (r[6] = E),
      (r[7] = D))
    : (D = r[7]);
  let O = D;
  if (v() !== `macOS`) {
    let e;
    r[8] === s
      ? (e = r[9])
      : ((e = (e) => void t(s, e)), (r[8] = s), (r[9] = e));
    let n;
    r[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, Q.jsx)(o, {
          id: `restricted.aeon.messaging.textQrCode.copyNumber`,
          defaultMessage: `Copy number`,
          description: `Copies the dot's destination phone number so the user can text it from their phone`,
        })),
        (r[10] = n))
      : (n = r[10]);
    let a;
    return (
      r[11] !== p || r[12] !== h || r[13] !== e
        ? ((a = (0, Q.jsx)(i, {
            className: `flex-1`,
            color: p,
            size: h,
            type: `button`,
            onClick: e,
            children: n,
          })),
          (r[11] = p),
          (r[12] = h),
          (r[13] = e),
          (r[14] = a))
        : (a = r[14]),
      a
    );
  }
  let k;
  r[15] === O
    ? (k = r[16])
    : ((k = (e) => L({ event: e, href: O, initiator: `side_panel_menu` })),
      (r[15] = O),
      (r[16] = k));
  let A;
  r[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, Q.jsx)(o, {
        id: `restricted.aeon.messaging.success.openMessages`,
        defaultMessage: `Open Messages`,
        description: `Opens Messages on Mac with the dot's destination phone number prefilled as the recipient`,
      })),
      (r[17] = A))
    : (A = r[17]);
  let j;
  return (
    r[18] !== p || r[19] !== O || r[20] !== h || r[21] !== k
      ? ((j = (0, Q.jsx)(a, {
          className: `flex-1`,
          href: O,
          color: p,
          size: h,
          onClick: k,
          children: A,
        })),
        (r[18] = p),
        (r[19] = O),
        (r[20] = h),
        (r[21] = k),
        (r[22] = j))
      : (j = r[22]),
    j
  );
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = y()),
      B(),
      g(),
      s(),
      l(),
      M(),
      c(),
      ie(),
      _(),
      C(),
      w(),
      p(),
      J(),
      X(),
      (Q = h()));
  }))();
}
export { oe as a, ae as i, ce as n, V as o, $ as r, W as s, le as t };
//# sourceMappingURL=text-message-instructions-8432c08d3ac5.js.map
