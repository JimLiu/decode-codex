import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  GS as n,
  KS as r,
  LE as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  RE as l,
  US as u,
  YS as d,
  ZS as f,
  cfn as p,
  eC as m,
  eln as h,
  is as g,
  rs as _,
  sfn as v,
  tC as y,
} from "./app-shared-122c56612a72.js";
function b(e) {
  let s = (0, C.c)(35),
    { presentation: c, onClose: l, onUpgradeAfterClose: d } = e,
    { variant: p } = c,
    h = p === `thinking` || p === `instant`,
    _ = (0, w.useRef)(null),
    v;
  s[0] === l
    ? (v = s[1])
    : ((v = (e) => {
        e || l();
      }),
      (s[0] = l),
      (s[1] = v));
  let y;
  s[2] === d
    ? (y = s[3])
    : ((y = {
        onCloseAutoFocus: (e) => {
          let t = _.current;
          ((_.current = null), t != null && (e.preventDefault(), d(t)));
        },
      }),
      (s[2] = d),
      (s[3] = y));
  let b;
  s[4] === c
    ? (b = s[5])
    : ((b = (0, T.jsx)(n, {
        title: (0, T.jsx)(m, { children: (0, T.jsx)(x, { presentation: c }) }),
      })),
      (s[4] = c),
      (s[5] = b));
  let E;
  s[6] === c
    ? (E = s[7])
    : ((E = (0, T.jsx)(r, {
        children: (0, T.jsx)(t, {
          asChild: !0,
          children: (0, T.jsx)(`div`, {
            className: `flex flex-col gap-3 text-sm text-secondary`,
            children: (0, T.jsx)(S, { presentation: c }),
          }),
        }),
      })),
      (s[6] = c),
      (s[7] = E));
  let D;
  s[8] === l
    ? (D = s[9])
    : ((D = (e) => {
        _.current ?? ((_.current = e), l());
      }),
      (s[8] = l),
      (s[9] = D));
  let O;
  s[10] === h
    ? (O = s[11])
    : ((O =
        h &&
        (0, T.jsxs)(T.Fragment, {
          children: [
            (0, T.jsx)(i, { asset: g }),
            (0, T.jsx)(o, {
              id: `chatgptConversations.firstLimit.upgradeToPlus`,
              defaultMessage: `Upgrade to Plus`,
              description: `Opens existing Plus upgrade options after a first message limit`,
            }),
          ],
        })),
      (s[10] = h),
      (s[11] = O));
  let k;
  s[12] !== h || s[13] !== p
    ? ((k =
        !h &&
        (p === `plan_intro`
          ? (0, T.jsx)(o, {
              id: `chatgptConversations.firstLimit.comparePlans`,
              defaultMessage: `Compare plans`,
              description: `Primary button from the first-limit plan introduction to existing upgrade options`,
            })
          : (0, T.jsx)(o, {
              id: `chatgptConversations.firstLimit.upgradePlan`,
              defaultMessage: `Upgrade plan`,
              description: `Primary button from the first-limit notice to the existing upgrade flow`,
            }))),
      (s[12] = h),
      (s[13] = p),
      (s[14] = k))
    : (k = s[14]);
  let A;
  s[15] !== D || s[16] !== O || s[17] !== k
    ? ((A = (0, T.jsxs)(a, {
        className: `justify-center`,
        color: `accentSubtle`,
        radius: `full`,
        size: `dialog`,
        onClick: D,
        children: [O, k],
      })),
      (s[15] = D),
      (s[16] = O),
      (s[17] = k),
      (s[18] = A))
    : (A = s[18]);
  let j;
  s[19] === h
    ? (j = s[20])
    : ((j = h
        ? (0, T.jsx)(o, {
            id: `chatgptConversations.firstLimit.continueChatting`,
            defaultMessage: `Continue with less intelligence`,
            description: `Dismisses the message-limit introduction and returns to the existing conversation`,
          })
        : (0, T.jsx)(o, {
            id: `chatgptConversations.firstLimit.gotIt`,
            defaultMessage: `Got it`,
            description: `Dismisses the first-limit introduction and returns to the conversation`,
          })),
      (s[19] = h),
      (s[20] = j));
  let M;
  s[21] !== l || s[22] !== j
    ? ((M = (0, T.jsx)(a, {
        className: `justify-center`,
        color: `ghost`,
        radius: `full`,
        size: `dialog`,
        onClick: l,
        children: j,
      })),
      (s[21] = l),
      (s[22] = j),
      (s[23] = M))
    : (M = s[23]);
  let N;
  s[24] !== M || s[25] !== A
    ? ((N = (0, T.jsx)(r, {
        children: (0, T.jsxs)(`div`, {
          className: `flex flex-col gap-2`,
          children: [A, M],
        }),
      })),
      (s[24] = M),
      (s[25] = A),
      (s[26] = N))
    : (N = s[26]);
  let P;
  s[27] !== N || s[28] !== b || s[29] !== E
    ? ((P = (0, T.jsxs)(u, {
        className: `select-none`,
        "data-testid": `first-rate-limit-nux`,
        children: [b, E, N],
      })),
      (s[27] = N),
      (s[28] = b),
      (s[29] = E),
      (s[30] = P))
    : (P = s[30]);
  let F;
  return (
    s[31] !== v || s[32] !== P || s[33] !== y
      ? ((F = (0, T.jsx)(f, {
          open: !0,
          variant: `chatgpt`,
          size: `compact`,
          onOpenChange: v,
          contentProps: y,
          children: P,
        })),
        (s[31] = v),
        (s[32] = P),
        (s[33] = y),
        (s[34] = F))
      : (F = s[34]),
    F
  );
}
function x(e) {
  let t = (0, C.c)(4),
    { presentation: n } = e;
  switch (n.variant) {
    case `thinking`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, T.jsx)(o, {
              id: `chatgptConversations.firstLimit.thinkingTitle`,
              defaultMessage: `You’re out of messages with advanced intelligence`,
              description: `Title at a Free plan message limit for the Thinking model`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `instant`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, T.jsx)(o, {
              id: `chatgptConversations.firstLimit.instantTitle`,
              defaultMessage: `You’re out of messages with standard intelligence`,
              description: `Title at a Free plan message limit for the Instant model`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `plan_intro`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, T.jsx)(o, {
              id: `chatgptConversations.firstLimit.planTitle`,
              defaultMessage: `What’s in your Free plan`,
              description: `Title explaining the Free plan when a person reaches their first usage limit`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `limit_reached`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, T.jsx)(o, {
              id: `chatgptConversations.firstLimit.limitTitle`,
              defaultMessage: `You’ve reached a limit`,
              description: `Title shown at a person's first Free plan usage limit`,
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
  }
}
function S(e) {
  let t = (0, C.c)(8),
    { presentation: n } = e;
  switch (n.variant) {
    case `thinking`: {
      let e;
      return (
        t[0] !== n.resetDay || t[1] !== n.resetTime
          ? ((e = (0, T.jsx)(`p`, {
              children: (0, T.jsx)(o, {
                id: `chatgptConversations.firstLimit.thinkingDescription`,
                defaultMessage: `Keep chatting with less detail and precision until usage resets {resetDay, select, today {at {resetTime, time, short}} other {on {resetTime, date, medium} at {resetTime, time, short}}}, or upgrade for expanded access.`,
                description: `Explains continued chatting after a Thinking message limit; resetTime is the server reset timestamp; resetDay chooses time only for today or date and time for a later day`,
                values: { resetTime: n.resetTime, resetDay: n.resetDay },
              }),
            })),
            (t[0] = n.resetDay),
            (t[1] = n.resetTime),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `instant`: {
      let e;
      return (
        t[3] !== n.resetDay || t[4] !== n.resetTime
          ? ((e = (0, T.jsx)(`p`, {
              children: (0, T.jsx)(o, {
                id: `chatgptConversations.firstLimit.instantDescription`,
                defaultMessage: `Keep chatting with basic intelligence until usage resets {resetDay, select, today {at {resetTime, time, short}} other {on {resetTime, date, medium} at {resetTime, time, short}}}, or upgrade for expanded access.`,
                description: `Explains continued chatting after an Instant message limit; resetTime is the server reset timestamp; resetDay chooses time only for today or date and time for a later day`,
                values: { resetTime: n.resetTime, resetDay: n.resetDay },
              }),
            })),
            (t[3] = n.resetDay),
            (t[4] = n.resetTime),
            (t[5] = e))
          : (e = t[5]),
        e
      );
    }
    case `plan_intro`: {
      let e;
      return (
        t[6] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, T.jsxs)(T.Fragment, {
              children: [
                (0, T.jsx)(`p`, {
                  children: (0, T.jsx)(o, {
                    id: `chatgptConversations.firstLimit.planUsage`,
                    defaultMessage: `The free version of ChatGPT includes a limited amount of usage that runs out periodically.`,
                    description: `Explains periodic usage limits in the first-limit Free plan introduction`,
                  }),
                }),
                (0, T.jsx)(`p`, {
                  children: (0, T.jsx)(o, {
                    id: `chatgptConversations.firstLimit.planUpgrade`,
                    defaultMessage: `Upgrade for extended usage, more memory, and advanced capabilities.`,
                    description: `Explains paid plan benefits in the first-limit Free plan introduction`,
                  }),
                }),
              ],
            })),
            (t[6] = e))
          : (e = t[6]),
        e
      );
    }
    case `limit_reached`: {
      let e;
      return (
        t[7] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, T.jsx)(`p`, {
              children: (0, T.jsx)(o, {
                id: `chatgptConversations.firstLimit.limitDescription`,
                defaultMessage: `Some features on your Free plan may be unavailable until usage resets. Upgrade for more usage and advanced features.`,
                description: `Explains the reset and upgrade choices after a person's first Free plan limit`,
              }),
            })),
            (t[7] = e))
          : (e = t[7]),
        e
      );
    }
  }
}
var C, w, T;
function E() {
  return (E = e(() => {
    ((C = v()), _(), (w = p()), s(), c(), y(), d(), l(), (T = h()));
  }))();
}
E();
export { b as FirstLimitDialog };
//# sourceMappingURL=dialog-367de4e7d882.js.map
