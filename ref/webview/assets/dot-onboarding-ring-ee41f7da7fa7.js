import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  AT as t,
  Hcn as n,
  IT as r,
  Ucn as i,
  cfn as a,
  eln as o,
  jT as s,
  sfn as c,
} from "./app-shared-122c56612a72.js";
function l() {
  let e = [];
  function t(t, n, r, i = 0, a = f.easeEnter) {
    let o = t.animate(n, { duration: r, delay: i, easing: a, fill: `both` });
    return (e.push(o), o.finished);
  }
  return {
    animate: t,
    reveal: (e) =>
      Promise.all(
        e.flatMap((e, n) =>
          e == null
            ? []
            : [
                t(
                  e,
                  [{ opacity: 0 }, { opacity: 1 }],
                  f.revealDuration,
                  n * f.revealStagger,
                  f.easeFade,
                ),
                t(
                  e,
                  [{ transform: f.copyOffset }, { transform: `none` }],
                  f.revealDuration,
                  n * f.revealStagger,
                  f.easeSettle,
                ),
              ],
        ),
      ),
    finish: () => e.forEach((e) => e.finish()),
    cancel: () => e.forEach((e) => e.cancel()),
  };
}
function u(e, t, n, r = n) {
  return `translate(${(t.left + t.width / 2 - e.left - e.width / 2) / n}px, ${(t.top + t.height / 2 - e.top - e.height / 2) / r}px)`;
}
function d(e, t, n, r, i = r) {
  Object.assign(e.style, {
    left: `${(t.left - n.left) / r}px`,
    top: `${(t.top - n.top) / i}px`,
    width: `${t.width / r}px`,
    height: `${t.height / i}px`,
    transform: `none`,
  });
}
var f;
function p() {
  return (p = e(() => {
    (r(),
      (f = {
        easeEnter: `cubic-bezier(${s.join(`, `)})`,
        easeMove: `cubic-bezier(${t.join(`, `)})`,
        easeTravel: `cubic-bezier(0.77, 0, 0.175, 1)`,
        easeFade: `cubic-bezier(0.37, 0, 0.63, 1)`,
        easeSettle: `cubic-bezier(0.22, 1, 0.36, 1)`,
        growDuration: 650,
        holeDuration: 400,
        holeDelay: 250,
        welcomeExitDuration: 240,
        stepExitDuration: 280,
        flightDuration: 650,
        flightDelay: 80,
        longFlightDuration: 1050,
        birthFlightDelay: 140,
        revealDuration: 800,
        revealStagger: 100,
        copyOffset: `translateY(calc(var(--spacing) * 1.5))`,
      }));
  }))();
}
var m, h;
function g() {
  return (g = e(() => {
    (a(),
      (m = o()),
      (h = (e) =>
        (0, m.jsx)(`svg`, {
          width: 1024,
          height: 1024,
          viewBox: `102 102 820 820`,
          fill: `#BAC1D3`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, m.jsx)(`path`, {
            d: `M512 102C738.437 102 922 285.563 922 512C922 738.437 738.437 922 512 922C285.563 922 102 738.437 102 512C102 285.563 285.563 102 512 102ZM512 349.796C422.417 349.796 349.796 422.417 349.796 512C349.796 601.583 422.417 674.204 512 674.204C601.583 674.204 674.204 601.583 674.204 512C674.204 422.417 601.583 349.796 512 349.796Z`,
          }),
        })));
  }))();
}
function _(e) {
  let t = (0, v.c)(9),
    r,
    i;
  t[0] === e
    ? ((r = t[1]), (i = t[2]))
    : (({ className: r, ...i } = e), (t[0] = e), (t[1] = r), (t[2] = i));
  let a;
  t[3] === r ? (a = t[4]) : ((a = n(`block`, r)), (t[3] = r), (t[4] = a));
  let o;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, y.jsx)(h, {
        className: `size-full`,
        fill: `currentColor`,
        "aria-hidden": !0,
        focusable: `false`,
      })),
      (t[5] = o))
    : (o = t[5]);
  let s;
  return (
    t[6] !== i || t[7] !== a
      ? ((s = (0, y.jsx)(`span`, { ...i, className: a, children: o })),
        (t[6] = i),
        (t[7] = a),
        (t[8] = s))
      : (s = t[8]),
    s
  );
}
var v, y;
function b() {
  return (b = e(() => {
    ((v = c()), i(), g(), (y = o()));
  }))();
}
export { u as a, l as i, b as n, p as o, f as r, d as s, _ as t };
//# sourceMappingURL=dot-onboarding-ring-ee41f7da7fa7.js.map
