import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  D2 as n,
  GJt as r,
  KJt as i,
  ZRt as a,
  cfn as o,
  eln as s,
  f7t as c,
  m7t as l,
  sfn as u,
  w2 as d,
  y7t as f,
} from "./app-shared-122c56612a72.js";
import {
  Gi as p,
  Is as m,
  Ki as h,
  Ls as g,
  OMn as _,
  Uln as v,
  Vln as ee,
  e1t as te,
  kMn as y,
  n1t as b,
  t1t as x,
} from "./app-initial-69cd8dbddec5.js";
import { n as S, t as C } from "./release-state-208146499768.js";
import {
  c as w,
  f as T,
  l as E,
  n as ne,
  s as D,
  t as O,
} from "./chatgpt_engagement-c4bdc2e975a1.js";
import {
  a as k,
  i as A,
  n as j,
  o as M,
  r as N,
  t as P,
} from "./tooltip-887a44972d4b.js";
import {
  n as F,
  t as I,
} from "./thread-scroll-controller-context-value-de2c61d97741.js";
function L(e) {
  let t = (0, R.c)(6),
    n,
    r;
  if (t[0] !== e) {
    r = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let t = _(e.src);
      if (t?.connectorId !== `connector_openai_browser`) {
        r = (0, z.jsx)(B, { ...e });
        break bb0;
      }
      n = d(t.connectorId)?.iconUrl;
    }
    ((t[0] = e), (t[1] = n), (t[2] = r));
  } else ((n = t[1]), (r = t[2]));
  if (r !== Symbol.for(`react.early_return_sentinel`)) return r;
  let i = n,
    a;
  return (
    t[3] !== e || t[4] !== i
      ? ((a =
          i == null ? (e.fallback ?? null) : (0, z.jsx)(B, { ...e, src: i })),
        (t[3] = e),
        (t[4] = i),
        (t[5] = a))
      : (a = t[5]),
    a
  );
}
var R, z, B;
function V() {
  return (V = e(() => {
    ((R = u()), k(), n(), y(), (z = s()), (B = M.image));
  }))();
}
function H(e) {
  let t = (0, W.c)(16),
    { children: n, href: i, title: a } = e,
    o = l(r),
    s;
  t[0] !== i || t[1] !== o
    ? ((s = () => {
        U(o, i, `show`);
      }),
      (t[0] = i),
      (t[1] = o),
      (t[2] = s))
    : (s = t[2]);
  let c = (0, G.useEffectEvent)(s),
    u;
  t[3] === c
    ? (u = t[4])
    : ((u = () => {
        c();
      }),
      (t[3] = c),
      (t[4] = u));
  let d;
  (t[5] !== i || t[6] !== a
    ? ((d = [i, a]), (t[5] = i), (t[6] = a), (t[7] = d))
    : (d = t[7]),
    (0, G.useEffect)(u, d));
  let f;
  t[8] !== i || t[9] !== o
    ? ((f = () => U(o, i, `click`)), (t[8] = i), (t[9] = o), (t[10] = f))
    : (f = t[10]);
  let p;
  return (
    t[11] !== n || t[12] !== i || t[13] !== f || t[14] !== a
      ? ((p = (0, K.jsx)(ee, {
          href: i,
          initiator: `markdown_link_click`,
          onClick: f,
          title: a,
          children: n,
        })),
        (t[11] = n),
        (t[12] = i),
        (t[13] = f),
        (t[14] = a),
        (t[15] = p))
      : (p = t[15]),
    p
  );
}
function U(e, n, r) {
  let i = URL.parse(n);
  (i?.origin !== window.location.origin ||
    i.pathname.endsWith(`/bing/redirect`)) &&
    t(e, D, {
      actionType:
        r === `show`
          ? O.CHATGPT_ENGAGEMENT_ACTION_TYPE_SHOWN
          : O.CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED,
      surfaceLocation: ne.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_RESPONSE,
      linkAffordance: w.CHATGPT_LINK_AFFORDANCE_PILL,
      linkType: E.CHATGPT_LINK_TYPE_SEARCH_SOURCE,
      url: n,
    });
}
var W, G, K;
function q() {
  return (q = e(() => {
    ((W = u()), T(), c(), (G = o()), v(), a(), i(), (K = s()));
  }))();
}
function J(e) {
  let t = (0, X.c)(3);
  if ((0, Z.useContext)(m) === `restricted`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(p, {})), (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  let n;
  return (
    t[1] === e
      ? (n = t[2])
      : ((n = (0, Q.jsx)(Y, { ...e })), (t[1] = e), (t[2] = n)),
    n
  );
}
function Y(e) {
  let t = (0, X.c)(10),
    { code: n, appData: r } = e,
    { data: i } = f(C),
    a = (0, Z.useContext)(I)?.holdViewport,
    o = b(x());
  if (i == null) return null;
  let s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = { image: L, link: H }), (t[0] = s))
    : (s = t[0]);
  let c;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, Q.jsx)(p, {})), (t[1] = c))
    : (c = t[1]);
  let l;
  t[2] === a
    ? (l = t[3])
    : ((l = (e) => {
        let { action: t } = e;
        (a?.(), t?.());
      }),
      (t[2] = a),
      (t[3] = l));
  let u;
  return (
    t[4] !== r ||
    t[5] !== n ||
    t[6] !== i.release.components ||
    t[7] !== l ||
    t[8] !== o
      ? ((u = (0, Q.jsx)(N, {
          appData: r,
          components: s,
          dil: n,
          dilComponents: i.release.components,
          errorFallback: c,
          onInteraction: l,
          theme: o,
          tooltipComponent: P,
        })),
        (t[4] = r),
        (t[5] = n),
        (t[6] = i.release.components),
        (t[7] = l),
        (t[8] = o),
        (t[9] = u))
      : (u = t[9]),
    u
  );
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = u()),
      A(),
      c(),
      (Z = o()),
      h(),
      j(),
      g(),
      te(),
      F(),
      V(),
      S(),
      q(),
      (Q = s()));
  }))();
}
$();
export { J as DilReasoningResponse };
//# sourceMappingURL=response-23437535ee7d.js.map
