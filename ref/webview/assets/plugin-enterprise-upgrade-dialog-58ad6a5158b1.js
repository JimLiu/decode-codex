import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  EU as n,
  GS as r,
  KS as i,
  NE as a,
  Nin as o,
  Oin as s,
  PE as c,
  US as l,
  WS as u,
  YS as d,
  ZS as f,
  bU as p,
  eC as m,
  eln as h,
  s9 as g,
  sfn as _,
  tC as v,
  vtt as y,
} from "./app-shared-122c56612a72.js";
import {
  OLt as b,
  eyn as x,
  kLt as S,
  tyn as C,
} from "./app-initial-69cd8dbddec5.js";
function w(e) {
  let n = (0, T.c)(27),
    { onOpenChange: s, open: c, plugin: d } = e,
    h = d.interface?.displayName ?? d.name,
    _;
  n[0] === d ? (_ = n[1]) : ((_ = p(d)), (n[0] = d), (n[1] = _));
  let { composerIconPath: v, logoPath: y, logoDarkPath: x } = _,
    S;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, E.jsx)(g, {})), (n[2] = S))
    : (S = n[2]);
  let w = v ?? y,
    D;
  n[3] !== x || n[4] !== h || n[5] !== w
    ? ((D = (0, E.jsx)(b, {
        alt: h,
        fallback: S,
        logoUrl: w,
        logoDarkUrl: x,
        size: 20,
      })),
      (n[3] = x),
      (n[4] = h),
      (n[5] = w),
      (n[6] = D))
    : (D = n[6]);
  let O;
  n[7] === h
    ? (O = n[8])
    : ((O = (0, E.jsx)(m, {
        children: (0, E.jsx)(o, {
          id: `plugins.detail.enterpriseUpgrade.title`,
          defaultMessage: `{pluginName} is available with an enterprise plan`,
          description: `Title of a plugin-specific Enterprise contact-sales dialog. pluginName is the plugin display name. The plugin may also be available on other managed plans such as Education; do not imply Enterprise is the only eligible plan.`,
          values: { pluginName: h },
        }),
      })),
      (n[7] = h),
      (n[8] = O));
  let k;
  n[9] === d.interface
    ? (k = n[10])
    : ((k = d.interface?.shortDescription
        ? (0, E.jsx)(t, { children: d.interface.shortDescription })
        : void 0),
      (n[9] = d.interface),
      (n[10] = k));
  let A;
  n[11] !== D || n[12] !== O || n[13] !== k
    ? ((A = (0, E.jsx)(i, {
        children: (0, E.jsx)(r, {
          className: `select-none`,
          icon: D,
          title: O,
          subtitle: k,
        }),
      })),
      (n[11] = D),
      (n[12] = O),
      (n[13] = k),
      (n[14] = A))
    : (A = n[14]);
  let j;
  n[15] === s
    ? (j = n[16])
    : ((j = (e) => {
        (s(!1),
          C({
            event: e,
            href: `https://chatgpt.com/contact-sales`,
            disposition: `current-tab`,
            initiator: `open_in_browser_bridge`,
          }));
      }),
      (n[15] = s),
      (n[16] = j));
  let M;
  n[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, E.jsx)(o, {
        id: `plugins.detail.enterpriseUpgrade.contactSales`,
        defaultMessage: `Contact sales`,
        description: `Primary action in the plugin-specific Enterprise upgrade dialog. Opens the ChatGPT Enterprise contact-sales page. Keep the button label short.`,
      })),
      (n[17] = M))
    : (M = n[17]);
  let N;
  n[18] === j
    ? (N = n[19])
    : ((N = (0, E.jsx)(i, {
        children: (0, E.jsx)(u, {
          children: (0, E.jsx)(a, {
            color: `primary`,
            href: `https://chatgpt.com/contact-sales`,
            size: `medium`,
            onClick: j,
            children: M,
          }),
        }),
      })),
      (n[18] = j),
      (n[19] = N));
  let P;
  n[20] !== N || n[21] !== A
    ? ((P = (0, E.jsxs)(l, { children: [A, N] })),
      (n[20] = N),
      (n[21] = A),
      (n[22] = P))
    : (P = n[22]);
  let F;
  return (
    n[23] !== s || n[24] !== c || n[25] !== P
      ? ((F = (0, E.jsx)(f, {
          open: c,
          onOpenChange: s,
          size: `narrow`,
          children: P,
        })),
        (n[23] = s),
        (n[24] = c),
        (n[25] = P),
        (n[26] = F))
      : (F = n[26]),
    F
  );
}
var T, E;
function D() {
  return (D = e(() => {
    ((T = _()), s(), S(), c(), v(), d(), x(), y(), n(), (E = h()));
  }))();
}
D();
export { w as PluginEnterpriseUpgradeDialog };
//# sourceMappingURL=plugin-enterprise-upgrade-dialog-58ad6a5158b1.js.map
