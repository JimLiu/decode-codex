import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BT as t,
  GJt as n,
  KJt as r,
  Y5t as i,
  cfn as a,
  e1 as o,
  eln as s,
  f7t as c,
  ikt as l,
  lkt as u,
  m7t as d,
  mkt as f,
  n7t as p,
  sfn as m,
  t1 as h,
  y7t as g,
  zT as _,
} from "./app-shared-122c56612a72.js";
import {
  i as v,
  n as y,
  t as b,
} from "./dot-onboarding-handoff-state-33682fc90339.js";
import {
  a as x,
  i as S,
  n as C,
  o as w,
  r as T,
  s as E,
  t as D,
} from "./dot-onboarding-ring-ee41f7da7fa7.js";
function O() {
  let e = (0, A.c)(24),
    r = d(n),
    i = (0, j.useId)(),
    a = (0, j.useRef)(null),
    s = g(y),
    c = g(l),
    f = g(u),
    m = (0, j.useRef)(null),
    h = p(),
    _ = t(),
    v;
  e[0] !== h.pathname || e[1] !== r
    ? ((v = () => {
        let e = r.get(y);
        e != null &&
          (e.phase !== `flying` ||
            e.conversationId == null ||
            h.pathname !== o(e.conversationId)) &&
          r.set(y, null);
      }),
      (e[0] = h.pathname),
      (e[1] = r),
      (e[2] = v))
    : (v = e[2]);
  let C;
  (e[3] !== h.key || e[4] !== h.pathname || e[5] !== r
    ? ((C = [h.key, h.pathname, r]),
      (e[3] = h.key),
      (e[4] = h.pathname),
      (e[5] = r),
      (e[6] = C))
    : (C = e[6]),
    (0, j.useLayoutEffect)(v, C));
  let w;
  e[7] === r
    ? (w = e[8])
    : ((w = () => () => {
        r.set(y, null);
      }),
      (e[7] = r),
      (e[8] = w));
  let O;
  (e[9] !== c || e[10] !== r || e[11] !== f
    ? ((O = [r, c, f]), (e[9] = c), (e[10] = r), (e[11] = f), (e[12] = O))
    : (O = e[12]),
    (0, j.useLayoutEffect)(w, O));
  let N, P;
  (e[13] !== s || e[14] !== _ || e[15] !== r
    ? ((N = () => {
        let e = a.current,
          t = m.current;
        if (e == null || t == null || s?.phase === `departing`) return;
        if (s == null || s.phase === `arrived`) {
          e.style.visibility = `hidden`;
          return;
        }
        let n = s.source,
          i = t.getBoundingClientRect(),
          o = i.width / t.offsetWidth,
          c = i.height / t.offsetHeight;
        (E(e, n, i, o, c),
          (e.style.color = s.sourceColor),
          (e.style.visibility = `visible`));
        let l = S(),
          u = !1,
          d = () => {
            !u && r.get(y) === s && r.set(y, { ...s, phase: `arrived` });
          },
          f = () => {
            (l.finish(), d());
          },
          p = s.destination;
        p != null &&
          l
            .animate(
              e,
              [
                { transform: `none`, color: s.sourceColor },
                {
                  transform: `${x(n, p, o, c)} scale(${p.width / n.width})`,
                  color: s.color,
                },
              ],
              _ ? 0 : T.flightDuration,
              0,
              T.easeTravel,
            )
            .then(d, k);
        let h =
          p == null
            ? window.setTimeout(d, T.longFlightDuration + T.revealDuration)
            : void 0;
        return (
          window.addEventListener(`resize`, f),
          document.addEventListener(`visibilitychange`, f),
          () => {
            ((u = !0),
              l.cancel(),
              window.clearTimeout(h),
              window.removeEventListener(`resize`, f),
              document.removeEventListener(`visibilitychange`, f));
          }
        );
      }),
      (P = [s, _, r]),
      (e[13] = s),
      (e[14] = _),
      (e[15] = r),
      (e[16] = N),
      (e[17] = P))
    : ((N = e[16]), (P = e[17])),
    (0, j.useLayoutEffect)(N, P));
  let F;
  e[18] !== i || e[19] !== r
    ? ((F = (e) => {
        if (((a.current = e), e != null))
          return (
            r.set(b, i),
            () => {
              ((a.current = null), r.get(b) === i && r.set(b, null));
            }
          );
      }),
      (e[18] = i),
      (e[19] = r),
      (e[20] = F))
    : (F = e[20]);
  let I;
  return (
    e[21] !== i || e[22] !== F
      ? ((I = (0, M.jsx)(`div`, {
          ref: m,
          className: `pointer-events-none fixed inset-0 z-50 overflow-hidden`,
          "aria-hidden": !0,
          children: (0, M.jsx)(D, {
            id: i,
            ref: F,
            className: `invisible absolute origin-center`,
          }),
        })),
        (e[21] = i),
        (e[22] = F),
        (e[23] = I))
      : (I = e[23]),
    I
  );
}
function k() {}
var A, j, M;
function N() {
  return (N = e(() => {
    ((A = m()),
      c(),
      (j = a()),
      i(),
      f(),
      _(),
      r(),
      h(),
      v(),
      w(),
      C(),
      (M = s()));
  }))();
}
N();
export { O as DotOnboardingFlight };
//# sourceMappingURL=dot-onboarding-flight-c15daab23e31.js.map
