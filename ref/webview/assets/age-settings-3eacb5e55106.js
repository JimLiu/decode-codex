import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  B5t as n,
  B7t as r,
  Din as i,
  Ey as a,
  Fy as o,
  GJt as s,
  HMt as c,
  KJt as l,
  ME as u,
  Nin as d,
  Ny as f,
  Oin as p,
  PE as m,
  Ty as h,
  Y5t as g,
  ZRt as _,
  Zft as v,
  akt as y,
  c6 as b,
  cft as x,
  ckt as S,
  eln as C,
  f7t as w,
  fxt as ee,
  i7t as T,
  ikt as E,
  lkt as D,
  m7t as te,
  mkt as O,
  pkt as k,
  pxt as ne,
  sfn as A,
  vtt as re,
  y7t as j,
} from "./app-shared-122c56612a72.js";
import {
  GD as ie,
  IAn as M,
  LAn as ae,
  RAn as oe,
  Uln as se,
  Vln as ce,
  WD as le,
  XS as ue,
  ZS as de,
  aO as fe,
  iO as N,
  rO as P,
  sO as F,
} from "./app-initial-69cd8dbddec5.js";
import { n as I, t as L } from "./age-settings-state-6b3b4aa2c255.js";
import { n as R, t as z } from "./age-verification-session-cf1c5dae800e.js";
import { c as B, n as pe, t as me } from "./chatgpt_family-e849ec087b1a.js";
function he(e) {
  return e.get(V, `settings`);
}
var V;
function H() {
  return (H = e(() => {
    (B(),
      w(),
      ee(),
      O(),
      x(),
      _(),
      l(),
      R(),
      (V = r(s, (e, { scope: n }) => {
        let r = { phase: `idle` },
          i,
          a,
          o = ne(n, {
            read: () => r,
            getServerSnapshot: () => ({ phase: `idle` }),
          }),
          s = (e) => {
            ((r = e), o.publish(`state`));
          },
          c = () => {
            (i?.dispose(),
              (i = void 0),
              a?.(),
              (a = void 0),
              s({ phase: `idle` }));
          };
        return o.own(
          {
            state$: o.at(`state`),
            start() {
              let e = n.get(v),
                r = n.get(D),
                o = n.get(S);
              e != null &&
                r != null &&
                n.get(k) &&
                n.get(y) &&
                n.get(E) === e &&
                (i ??
                  ((i = z(n, { accountId: e, userId: r }, s, () =>
                    t(n, me, {
                      entryPoint:
                        pe.CHATGPT_FAMILY_AGE_VERIFICATION_ENTRY_POINT_SETTINGS,
                    }),
                  )),
                  (a = n.watch((t) => {
                    (!t.get(k) ||
                      !t.get(y) ||
                      t.get(v) !== e ||
                      t.get(D) !== r ||
                      t.get(S) !== o ||
                      t.get(E) !== e) &&
                      c();
                  }))),
                i.start());
            },
          },
          c,
        );
      })));
  }))();
}
var U;
function W() {
  return (W = e(() => {
    (p(),
      (U = i({
        verify: {
          id: `settings.chatGpt.age.verify`,
          defaultMessage: `Verify age`,
          description: `Button to start Persona age verification from Settings`,
        },
        retry: {
          id: `settings.chatGpt.age.retry`,
          defaultMessage: `Retry`,
          description: `Button to retry a failed age status read or age verification attempt`,
        },
      })));
  }))();
}
function G(e) {
  let t = (0, K.c)(24),
    { primary: n } = e,
    r = n !== void 0 && n,
    i = te(s),
    a;
  t[0] === i ? (a = t[1]) : ((a = he(i)), (t[0] = i), (t[1] = a));
  let o = a,
    c = j(o.state$),
    l =
      c.phase === `loading` || c.phase === `active` || c.phase === `refreshing`,
    f;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, q.jsx)(d, { ...U.verify })), (t[2] = f))
    : (f = t[2]);
  let p = f;
  if (
    c.phase === `refresh-error` ||
    c.phase === `pending` ||
    c.phase === `redirect` ||
    c.phase === `refreshing`
  ) {
    let e;
    (t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, q.jsx)(d, {
          id: `settings.chatGpt.age.refresh`,
          defaultMessage: `Refresh status`,
          description: `Read back age settings after verification without starting another inquiry`,
        })),
        (t[3] = e))
      : (e = t[3]),
      (p = e));
  } else if (c.phase === `error` || c.phase === `canceled`) {
    let e;
    (t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, q.jsx)(d, { ...U.retry })), (t[4] = e))
      : (e = t[4]),
      (p = e));
  }
  let m;
  t[5] === c.phase
    ? (m = t[6])
    : ((m =
        c.phase === `error`
          ? (0, q.jsx)(`span`, {
              role: `alert`,
              children: (0, q.jsx)(d, {
                id: `settings.chatGpt.age.verificationError`,
                defaultMessage: `Couldn’t start age verification`,
                description: `Persona failed to start; the user can retry verification`,
              }),
            })
          : null),
      (t[5] = c.phase),
      (t[6] = m));
  let h;
  t[7] === c.phase
    ? (h = t[8])
    : ((h =
        c.phase === `refresh-error`
          ? (0, q.jsx)(`span`, {
              role: `alert`,
              children: (0, q.jsx)(d, {
                id: `settings.chatGpt.age.refreshError`,
                defaultMessage: `Verification finished, but we couldn’t refresh your age settings`,
                description: `Authoritative readback failed after verification; retry refresh does not submit another inquiry`,
              }),
            })
          : null),
      (t[7] = c.phase),
      (t[8] = h));
  let g;
  t[9] === c.phase
    ? (g = t[10])
    : ((g =
        c.phase === `pending`
          ? (0, q.jsx)(`span`, {
              role: `status`,
              children: (0, q.jsx)(d, {
                id: `settings.chatGpt.age.pending`,
                defaultMessage: `Your verification is still being processed`,
                description: `Provider completed but authoritative verification evidence is not yet available; this is not an age label`,
              }),
            })
          : null),
      (t[9] = c.phase),
      (t[10] = g));
  let _ = r ? `primary` : `secondary`,
    v;
  t[11] !== c || t[12] !== o
    ? ((v = () => (c.retry ? c.retry() : o.start())),
      (t[11] = c),
      (t[12] = o),
      (t[13] = v))
    : (v = t[13]);
  let y;
  t[14] !== l || t[15] !== p || t[16] !== _ || t[17] !== v
    ? ((y = (0, q.jsx)(u, {
        color: _,
        size: `toolbar`,
        disabled: l,
        loading: l,
        onClick: v,
        children: p,
      })),
      (t[14] = l),
      (t[15] = p),
      (t[16] = _),
      (t[17] = v),
      (t[18] = y))
    : (y = t[18]);
  let b;
  return (
    t[19] !== m || t[20] !== h || t[21] !== g || t[22] !== y
      ? ((b = (0, q.jsxs)(`div`, {
          className: `flex flex-col items-start gap-2`,
          children: [m, h, g, y],
        })),
        (t[19] = m),
        (t[20] = h),
        (t[21] = g),
        (t[22] = y),
        (t[23] = b))
      : (b = t[23]),
    b
  );
}
var K, q;
function J() {
  return (J = e(() => {
    ((K = A()), w(), p(), m(), l(), H(), W(), (q = C()));
  }))();
}
function ge() {
  let e = (0, Z.c)(23),
    t = j(L),
    r = T(),
    { data: i } = j(M),
    a;
  e[0] === i ? (a = e[1]) : ((a = ae(i)), (e[0] = i), (e[1] = a));
  let o = a;
  if (!t) {
    let t;
    return (
      e[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Q.jsx)(n, { to: `/settings/account`, replace: !0 })),
          (e[2] = t))
        : (t = e[2]),
      t
    );
  }
  let s;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, Q.jsx)(_e, {})), (e[3] = s))
    : (s = e[3]);
  let c = s;
  if (o?.ageGroup === `teen`) {
    let t, n;
    e[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Q.jsx)(d, {
          id: `settings.chatGpt.age.teenRange`,
          defaultMessage: `17 or under`,
          description: `Age range heading on the teen Age details page`,
        })),
        (n = (0, Q.jsx)(Y, { teen: !0 })),
        (e[4] = t),
        (e[5] = n))
      : ((t = e[4]), (n = e[5]));
    let r;
    e[6] === o.canVerifyAge
      ? (r = e[7])
      : ((r = o.canVerifyAge ? (0, Q.jsx)(G, {}) : null),
        (e[6] = o.canVerifyAge),
        (e[7] = r));
    let i;
    (e[8] === r
      ? (i = e[9])
      : ((i = (0, Q.jsx)(f, { label: t, description: n, control: r })),
        (e[8] = r),
        (e[9] = i)),
      (c = i));
  } else if (o?.ageGroup === `unsure`) {
    let t;
    (e[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Q.jsx)(f, {
          label: (0, Q.jsx)(G, { primary: !0 }),
          description: (0, Q.jsx)(Y, { teen: !1 }),
          control: null,
        })),
        (e[10] = t))
      : (t = e[10]),
      (c = t));
  }
  let l;
  e[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, Q.jsx)(le, { slug: `age` })), (e[11] = l))
    : (l = e[11]);
  let p;
  e[12] === r
    ? (p = e[13])
    : ((p = () => void r(`/settings/account#age`, { replace: !0 })),
      (e[12] = r),
      (e[13] = p));
  let m, g;
  e[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, Q.jsx)(b, {})),
      (g = (0, Q.jsx)(d, {
        id: `settings.chatGpt.age.back`,
        defaultMessage: `Account`,
        description: `Back button from Age details to Account settings`,
      })),
      (e[14] = m),
      (e[15] = g))
    : ((m = e[14]), (g = e[15]));
  let _;
  e[16] === p
    ? (_ = e[17])
    : ((_ = (0, Q.jsxs)(u, {
        color: `ghost`,
        size: `toolbar`,
        autoFocus: !0,
        onClick: p,
        children: [m, g],
      })),
      (e[16] = p),
      (e[17] = _));
  let v;
  e[18] === c
    ? (v = e[19])
    : ((v = (0, Q.jsx)(ue, { children: (0, Q.jsx)(h, { children: c }) })),
      (e[18] = c),
      (e[19] = v));
  let y;
  return (
    e[20] !== _ || e[21] !== v
      ? ((y = (0, Q.jsx)(fe, { title: l, backSlot: _, children: v })),
        (e[20] = _),
        (e[21] = v),
        (e[22] = y))
      : (y = e[22]),
    y
  );
}
function Y(e) {
  let t = (0, Z.c)(2),
    { teen: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = n
          ? (0, Q.jsx)(d, {
              id: `settings.chatGpt.age.teenExplanation`,
              defaultMessage: `Your ChatGPT experience includes additional safeguards and features designed to support teens. <learnMore>Learn more</learnMore>`,
              description: `Teen Age details explanation; learnMore links to the age verification help article`,
              values: { learnMore: X },
            })
          : (0, Q.jsx)(d, {
              id: `settings.chatGpt.age.unsureExplanation`,
              defaultMessage: `Because we don’t know your age, additional safeguards apply. Verify your age to get the right settings and features. <learnMore>Learn more</learnMore>`,
              description: `Unknown age explanation, also used for unrecognized age statuses; learnMore links to the age verification help article`,
              values: { learnMore: X },
            })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function _e() {
  let e = (0, Z.c)(4),
    { isError: t, isFetching: n, refetch: r } = j(M),
    i;
  return (
    e[0] !== t || e[1] !== n || e[2] !== r
      ? ((i = t
          ? (0, Q.jsxs)(`div`, {
              role: `alert`,
              className: `flex items-center gap-2`,
              children: [
                (0, Q.jsx)(d, {
                  id: `settings.chatGpt.age.unavailable`,
                  defaultMessage: `Couldn’t load age`,
                  description: `Age status failed to load; does not imply any age group`,
                }),
                (0, Q.jsx)(u, {
                  color: `secondary`,
                  size: `toolbar`,
                  disabled: n,
                  loading: n,
                  onClick: () => void r(),
                  children: (0, Q.jsx)(d, { ...U.retry }),
                }),
              ],
            })
          : (0, Q.jsx)(P, {})),
        (e[0] = t),
        (e[1] = n),
        (e[2] = r),
        (e[3] = i))
      : (i = e[3]),
    i
  );
}
function X(e) {
  return (0, Q.jsx)(ce, {
    appearance: `secondary`,
    initiator: `open_in_browser_bridge`,
    href: `https://help.openai.com/articles/12652064-age-verification`,
    underline: `always`,
    children: e,
  });
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = A()),
      w(),
      p(),
      g(),
      O(),
      oe(),
      x(),
      m(),
      se(),
      re(),
      F(),
      de(),
      N(),
      o(),
      ie(),
      a(),
      c(),
      I(),
      J(),
      W(),
      (Q = C()),
      i({
        verification: {
          id: `settings.chatGpt.age.verification`,
          defaultMessage: `Age verification`,
          description: `Account settings entry for legacy age verification when the Age page rollout is disabled`,
        },
      }));
  }))();
}
$();
export { ge as ChatGptAgeSettings };
//# sourceMappingURL=age-settings-3eacb5e55106.js.map
