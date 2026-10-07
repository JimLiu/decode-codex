const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./panel-3a2e730fd864.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./state-e7ded9175cc2.js",
      "./row-5bd2cd2ba10b.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  D$ as n,
  D5 as r,
  Nin as i,
  Oin as a,
  P$ as o,
  Qun as s,
  Rin as c,
  TE as l,
  Vj as u,
  ZA as d,
  _7t as f,
  cfn as p,
  eln as m,
  f7t as h,
  m7t as g,
  sfn as _,
  vtt as v,
  wE as y,
} from "./app-shared-122c56612a72.js";
import {
  Ian as b,
  JY as x,
  Lan as S,
  YY as C,
  ban as w,
  gan as T,
} from "./app-initial-69cd8dbddec5.js";
import { r as E, t as D } from "./state-e7ded9175cc2.js";
import { n as O, t as k } from "./dynamic-isle-list-498714ad96f9.js";
import { a as A, o as j } from "./feedback-9f0def27c7ba.js";
import { n as M, t as N } from "./row-5bd2cd2ba10b.js";
function P(e, t, n) {
  w.openTab(e, L, { revealAndFocus: !0, props: { parent: t }, title: n });
}
var F, I, L;
function R() {
  return (R = e(() => {
    ((F = p()),
      T(),
      b(),
      v(),
      y(),
      t(),
      (I = l(
        async () =>
          (
            await s(
              async () => {
                let { TopOfMindTasksPanel: e } = await import(
                  `./panel-3a2e730fd864.js`
                );
                return { TopOfMindTasksPanel: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
              import.meta.url,
            )
          ).TopOfMindTasksPanel,
        { propagateLoadError: !0 },
      )),
      (L = S(`aeon-tasks`, I, {
        getIcon: () => (0, F.createElement)(r),
        getId: (e, { parent: t }) => `aeon-tasks:${t.hostId}:${t.threadId}`,
        isAvailable: () => !0,
        open: P,
      })));
  }))();
}
function z(e) {
  let t = (0, V.c)(31),
    { conversationId: a, isVisible: o, mode: s, onSelect: l } = e,
    d = s === void 0 ? `section` : s,
    p = g(n),
    m = c(),
    h = f(u, a),
    _;
  t[0] !== a || t[1] !== h
    ? ((_ = { hostId: h, threadId: a }), (t[0] = a), (t[1] = h), (t[2] = _))
    : (_ = t[2]);
  let v = _,
    y = f(E, o ? v : null);
  if (y == null || y.all.length === 0) return null;
  if (d === `profile`) {
    let e = `${h}:${a}`,
      n;
    t[3] === l
      ? (n = t[4])
      : ((n = (e) => (0, H.jsx)(N, { ...e, profile: !0, onSelect: l })),
        (t[3] = l),
        (t[4] = n));
    let r;
    return (
      t[5] !== e || t[6] !== n || t[7] !== y.all
        ? ((r = (0, H.jsx)(A, {
            children: (0, H.jsx)(
              k,
              {
                items: y.all,
                getKey: B,
                visibleItemLimit: 4,
                visibleItemIncrement: 4,
                preserveExpandedOrder: !0,
                children: n,
              },
              e,
            ),
          })),
          (t[5] = e),
          (t[6] = n),
          (t[7] = y.all),
          (t[8] = r))
        : (r = t[8]),
      r
    );
  }
  let b;
  t[9] !== m || t[10] !== v || t[11] !== p
    ? ((b = () => {
        P(
          p,
          v,
          m.formatMessage({
            id: `restricted.aeon.topOfMind.tasksTitle`,
            defaultMessage: `Tasks`,
            description: `Title of the side panel listing all tasks created by a dot`,
          }),
        );
      }),
      (t[9] = m),
      (t[10] = v),
      (t[11] = p),
      (t[12] = b))
    : (b = t[12]);
  let S = b,
    C = null;
  if (y.all.length > y.visible.length) {
    let e;
    t[13] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, H.jsx)(x.ItemLeading, {
          variant: `custom`,
          children: (0, H.jsx)(r, {}),
        })),
        (t[13] = e))
      : (e = t[13]);
    let n = d === `section` ? void 0 : `leading-5`,
      a;
    t[14] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, H.jsx)(i, {
          id: `restricted.aeon.topOfMind.viewAllTasks`,
          defaultMessage: `View all`,
          description: `Open the side panel containing all tasks created by a dot, including older completed tasks`,
        })),
        (t[14] = a))
      : (a = t[14]);
    let o;
    t[15] === n
      ? (o = t[16])
      : ((o = (0, H.jsx)(x.ItemLabel, { className: n, children: a })),
        (t[15] = n),
        (t[16] = o));
    let s;
    (t[17] !== S || t[18] !== o
      ? ((s = (0, H.jsxs)(x.ItemButton, {
          tone: `muted`,
          onClick: S,
          children: [e, o],
        })),
        (t[17] = S),
        (t[18] = o),
        (t[19] = s))
      : (s = t[19]),
      (C = s));
  }
  let w;
  if (t[20] !== d || t[21] !== y.visible) {
    let e;
    (t[23] === d
      ? (e = t[24])
      : ((e = (e) =>
          (0, H.jsx)(
            N,
            { ...e, compact: d !== `section` },
            `${e.hostId}:${e.threadId}`,
          )),
        (t[23] = d),
        (t[24] = e)),
      (w = y.visible.map(e)),
      (t[20] = d),
      (t[21] = y.visible),
      (t[22] = w));
  } else w = t[22];
  let T;
  t[25] !== C || t[26] !== w
    ? ((T = (0, H.jsxs)(H.Fragment, { children: [w, C] })),
      (t[25] = C),
      (t[26] = w),
      (t[27] = T))
    : (T = t[27]);
  let D = T,
    O;
  return (
    t[28] !== d || t[29] !== D
      ? ((O =
          d === `content`
            ? (0, H.jsx)(`div`, {
                className: `relative z-10 flex min-w-0 flex-col select-none`,
                children: D,
              })
            : (0, H.jsx)(x.Section, {
                sectionKey: `aeon-top-of-mind`,
                mode: `accordion`,
                title: (0, H.jsx)(i, {
                  id: `restricted.aeon.topOfMind.title`,
                  defaultMessage: `Top of mind`,
                  description: `Heading for a dot's active tasks and most recently completed tasks`,
                }),
                children: (0, H.jsx)(x.ItemGroup, {
                  className: `select-none`,
                  children: D,
                }),
              })),
        (t[28] = d),
        (t[29] = D),
        (t[30] = O))
      : (O = t[30]),
    O
  );
}
function B(e) {
  return `${e.hostId}:${e.threadId}`;
}
var V, H;
function U() {
  return (U = e(() => {
    ((V = _()),
      h(),
      a(),
      d(),
      v(),
      O(),
      o(),
      C(),
      j(),
      R(),
      M(),
      D(),
      (H = m()));
  }))();
}
export { U as n, z as t };
//# sourceMappingURL=section-bdbb317ec7bf.js.map
