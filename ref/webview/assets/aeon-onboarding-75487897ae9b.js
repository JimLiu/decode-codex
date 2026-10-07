import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  Dtn as n,
  GCt as r,
  Hcn as i,
  Nin as a,
  Oin as o,
  Otn as s,
  P$ as c,
  Rin as l,
  Stn as u,
  Ucn as d,
  W7t as f,
  ZCt as p,
  _7t as m,
  cfn as h,
  eln as g,
  f7t as _,
  m7t as v,
  sfn as y,
  xtn as b,
} from "./app-shared-122c56612a72.js";
import {
  D2 as x,
  Fhn as S,
  G2t as C,
  O2 as w,
  _4 as T,
  q2t as E,
  v4 as D,
} from "./app-initial-69cd8dbddec5.js";
import { a as O, t as k } from "./timestamps-85bd12c0e1b2.js";
import { r as A, t as j } from "./timestamp-separator-e40c4e25d609.js";
import {
  n as M,
  r as N,
  t as P,
} from "./aeon-response-status-row-97d45d578583.js";
var F;
function I() {
  return (I = e(() => {
    (_(), c(), (F = f(t, !1)));
  }))();
}
function L(e) {
  let t = (0, R.c)(7),
    { nowMs: n, sentAtMs: r } = e,
    i = l();
  if (!Number.isFinite(r)) return null;
  let o;
  if (t[0] !== i || t[1] !== n || t[2] !== r) {
    let e = new Date(r),
      s = n == null ? new Date() : new Date(n),
      c = i.formatDate(e, { hour: `numeric`, minute: `2-digit` }),
      l = k(e, s);
    ((o =
      l === 0
        ? (0, z.jsx)(a, {
            id: `aeon.threadTimestamp.today`,
            defaultMessage: `Today, {time}`,
            description: `Timestamp label for a dot thread message sent today`,
            values: { time: c },
          })
        : l === -1
          ? (0, z.jsx)(a, {
              id: `aeon.threadTimestamp.yesterday`,
              defaultMessage: `Yesterday, {time}`,
              description: `Timestamp label for a dot thread message sent yesterday`,
              values: { time: c },
            })
          : l < 0 && l > -7
            ? i.formatDate(e, {
                weekday: `long`,
                hour: `numeric`,
                minute: `2-digit`,
              })
            : i.formatDate(e, {
                year: e.getFullYear() === s.getFullYear() ? void 0 : `numeric`,
                month: `short`,
                day: `numeric`,
                hour: `numeric`,
                minute: `2-digit`,
              })),
      (t[0] = i),
      (t[1] = n),
      (t[2] = r),
      (t[3] = o));
  } else o = t[3];
  let s;
  return (
    t[4] !== o || t[5] !== r
      ? ((s = (0, z.jsx)(j, { compact: !0, sentAtMs: r, children: o })),
        (t[4] = o),
        (t[5] = r),
        (t[6] = s))
      : (s = t[6]),
    s
  );
}
var R, z;
function B() {
  return (B = e(() => {
    ((R = y()), o(), A(), O(), (z = g()));
  }))();
}
var V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    ((V = y()),
      d(),
      s(),
      b(),
      _(),
      (H = h()),
      o(),
      C(),
      p(),
      w(),
      I(),
      N(),
      B(),
      S(),
      T(),
      c(),
      (U = g()),
      (W = function (e) {
        let t = (0, V.c)(44),
          {
            avatar: o,
            avatarEntryAnimation: s,
            avatarLayoutId: c,
            identity: d,
            isThinking: f,
            name: p,
            petId: h,
            trackInlineAvatarVisibility: g,
            startedAtMs: _,
          } = e,
          v = o === void 0 ? r.avatar : o,
          y = d === void 0 ? `orbit-draft` : d,
          b = f !== void 0 && f,
          S = g !== void 0 && g,
          C = l(),
          w = m(y === `legacy-draft` && D, y),
          T;
        t[0] === s
          ? (T = t[1])
          : ((T = s != null && { opacity: 0, y: 8 }), (t[0] = s), (t[1] = T));
        let E = T,
          O;
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((O = { duration: 0.3, ease: `easeOut` }), (t[2] = O))
          : (O = t[2]);
        let k = O,
          A;
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((A = { type: `spring`, stiffness: 300, damping: 27 }), (t[3] = A))
          : (A = t[3]);
        let j = A,
          N;
        t[4] === C
          ? (N = t[5])
          : ((N = C.formatMessage(
              {
                id: `restricted.aeonOnboarding.introductionAriaLabel.productName.dot`,
                defaultMessage: `Your {productName} introduction`,
                description: `Accessible label for the agent introduction; productName is the untranslated term for the user's agent`,
              },
              { productName: `dot` },
            )),
            (t[4] = C),
            (t[5] = N));
        let F = b && `mb-2`,
          I;
        t[6] === F
          ? (I = t[7])
          : ((I = i(`flex w-full flex-col gap-8`, F)), (t[6] = F), (t[7] = I));
        let L = s === `layout` ? c : void 0,
          R;
        t[8] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((R = { layout: j }), (t[8] = R))
          : (R = t[8]);
        let z;
        t[9] !== v || t[10] !== y || t[11] !== h || t[12] !== S
          ? ((z = S
              ? (0, U.jsx)(G, { avatar: v, identity: y, petId: h })
              : (0, U.jsx)(x, {
                  className: `size-full`,
                  avatar: v,
                  identity: y,
                  petId: h,
                })),
            (t[9] = v),
            (t[10] = y),
            (t[11] = h),
            (t[12] = S),
            (t[13] = z))
          : (z = t[13]);
        let B;
        t[14] !== L || t[15] !== z
          ? ((B = (0, U.jsx)(u.div, {
              className: `size-16`,
              initial: !1,
              layoutId: L,
              transition: R,
              children: z,
            })),
            (t[14] = L),
            (t[15] = z),
            (t[16] = B))
          : (B = t[16]);
        let H;
        t[17] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((H = { opacity: 1, y: 0 }), (t[17] = H))
          : (H = t[17]);
        let W;
        t[18] !== p || t[19] !== w
          ? ((W = w
              ? (0, U.jsx)(a, {
                  id: `restricted.aeonOnboarding.legacyName`,
                  defaultMessage: `{name} (Legacy)`,
                  description: `Heading showing a new legacy agent's name with a Legacy label to distinguish it from a new dot`,
                  values: { name: p },
                })
              : p),
            (t[18] = p),
            (t[19] = w),
            (t[20] = W))
          : (W = t[20]);
        let q;
        t[21] === W
          ? (q = t[22])
          : ((q = (0, U.jsx)(`h2`, {
              className: `heading-xl max-w-full truncate font-normal tracking-[0.39px] text-default`,
              children: W,
            })),
            (t[21] = W),
            (t[22] = q));
        let J;
        t[23] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((J = (0, U.jsx)(`p`, {
              className: `text-base leading-5 tracking-[-0.14px] text-tertiary`,
              children: (0, U.jsx)(a, {
                id: `restricted.aeonOnboarding.conversationStart`,
                defaultMessage: `Start of conversation`,
                description: `Label beneath an agent's name at the beginning of its conversation`,
              }),
            })),
            (t[23] = J))
          : (J = t[23]);
        let Y;
        t[24] !== E || t[25] !== q
          ? ((Y = (0, U.jsxs)(u.div, {
              animate: H,
              className: `flex w-full flex-col items-center gap-1.5`,
              initial: E,
              transition: k,
              children: [q, J],
            })),
            (t[24] = E),
            (t[25] = q),
            (t[26] = Y))
          : (Y = t[26]);
        let X;
        t[27] !== B || t[28] !== Y
          ? ((X = (0, U.jsxs)(`div`, {
              className: `flex w-full max-w-[528px] flex-col items-center gap-2 self-center pt-1 text-center select-none`,
              children: [B, Y],
            })),
            (t[27] = B),
            (t[28] = Y),
            (t[29] = X))
          : (X = t[29]);
        let Z;
        t[30] !== v ||
        t[31] !== E ||
        t[32] !== y ||
        t[33] !== b ||
        t[34] !== h ||
        t[35] !== _
          ? ((Z =
              _ != null || b
                ? (0, U.jsxs)(u.div, {
                    animate: { opacity: 1, y: 0 },
                    className: `mt-6 flex w-full flex-col`,
                    initial: E,
                    transition: k,
                    children: [
                      _ == null || b ? null : (0, U.jsx)(K, { sentAtMs: _ }),
                      (0, U.jsx)(n, {
                        initial: !1,
                        mode: `popLayout`,
                        children: b
                          ? (0, U.jsx)(
                              u.div,
                              {
                                exit: { opacity: 0 },
                                role: `status`,
                                transition: k,
                                children: (0, U.jsx)(P, {
                                  avatar: (0, U.jsx)(x, {
                                    className: `size-7`,
                                    avatar: v,
                                    identity: y,
                                    petId: h,
                                  }),
                                  children: (0, U.jsx)(M, {
                                    children: (0, U.jsx)(a, {
                                      id: `thinkingShimmer.default`,
                                      defaultMessage: `Thinking`,
                                      description: `Default placeholder shown while the assistant is thinking`,
                                    }),
                                  }),
                                }),
                              },
                              `thinking`,
                            )
                          : null,
                      }),
                    ],
                  })
                : null),
            (t[30] = v),
            (t[31] = E),
            (t[32] = y),
            (t[33] = b),
            (t[34] = h),
            (t[35] = _),
            (t[36] = Z))
          : (Z = t[36]);
        let Q;
        t[37] !== X || t[38] !== Z
          ? ((Q = (0, U.jsxs)(`div`, {
              className: `flex w-full flex-col`,
              children: [X, Z],
            })),
            (t[37] = X),
            (t[38] = Z),
            (t[39] = Q))
          : (Q = t[39]);
        let $;
        return (
          t[40] !== I || t[41] !== Q || t[42] !== N
            ? (($ = (0, U.jsx)(`section`, {
                "aria-label": N,
                className: I,
                children: Q,
              })),
              (t[40] = I),
              (t[41] = Q),
              (t[42] = N),
              (t[43] = $))
            : ($ = t[43]),
          $
        );
      }),
      (G = function (e) {
        let n = (0, V.c)(7),
          { avatar: r, identity: i, petId: a } = e,
          o = v(t),
          s = (0, H.useRef)(null),
          c,
          l;
        (n[0] === o
          ? ((c = n[1]), (l = n[2]))
          : ((c = () => {
              let e = s.current;
              if (
                (o.set(F, !0), e == null || typeof IntersectionObserver > `u`)
              )
                return () => {
                  o.set(F, !1);
                };
              let t = new IntersectionObserver((e) => {
                let [t] = e;
                o.set(F, t?.isIntersecting === !0);
              });
              return (
                t.observe(e),
                () => {
                  (t.disconnect(), o.set(F, !1));
                }
              );
            }),
            (l = [o]),
            (n[0] = o),
            (n[1] = c),
            (n[2] = l)),
          (0, H.useLayoutEffect)(c, l));
        let u;
        return (
          n[3] !== r || n[4] !== i || n[5] !== a
            ? ((u = (0, U.jsx)(`span`, {
                ref: s,
                className: `block size-16`,
                children: (0, U.jsx)(x, {
                  className: `size-full`,
                  avatar: r,
                  identity: i,
                  petId: a,
                }),
              })),
              (n[3] = r),
              (n[4] = i),
              (n[5] = a),
              (n[6] = u))
            : (u = n[6]),
          u
        );
      }),
      (K = function (e) {
        let t = (0, V.c)(5),
          { sentAtMs: n } = e,
          r = E(),
          i;
        t[0] === r ? (i = t[1]) : ((i = r.getTime()), (t[0] = r), (t[1] = i));
        let a;
        return (
          t[2] !== n || t[3] !== i
            ? ((a = (0, U.jsx)(L, { nowMs: i, sentAtMs: n })),
              (t[2] = n),
              (t[3] = i),
              (t[4] = a))
            : (a = t[4]),
          a
        );
      }));
  }))();
}
export { F as a, B as i, q as n, I as o, L as r, W as t };
//# sourceMappingURL=aeon-onboarding-75487897ae9b.js.map
