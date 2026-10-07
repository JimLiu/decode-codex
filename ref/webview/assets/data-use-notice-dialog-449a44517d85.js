import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  GS as n,
  KS as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  US as c,
  WS as l,
  YS as u,
  ZS as d,
  eC as f,
  eln as p,
  sfn as m,
  tC as h,
} from "./app-shared-122c56612a72.js";
import { Fhn as g, Uln as _, Vln as v } from "./app-initial-69cd8dbddec5.js";
function y(e) {
  let o = (0, x.c)(18),
    { onAcknowledge: s, onDismiss: u } = e,
    p;
  o[0] === u
    ? (p = o[1])
    : ((p = (e) => {
        e || u();
      }),
      (o[0] = u),
      (o[1] = p));
  let m;
  o[2] === s
    ? (m = o[3])
    : ((m = (e) => {
        (e.preventDefault(), s());
      }),
      (o[2] = s),
      (o[3] = m));
  let h;
  o[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, S.jsx)(f, {
        children: (0, S.jsx)(a, {
          id: `restricted.orbitDataUseNotice.title.dotPlaceholder`,
          defaultMessage: `Internal {dot} Dogfood Data Use`,
          description: `Title of the employee notice shown before starting each new internal dot session. {dot} is the untranslated term for the user's agent.`,
          values: { dot: `dot` },
        }),
      })),
      (o[4] = h))
    : (h = o[4]);
  let g;
  o[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, S.jsx)(r, {
        children: (0, S.jsx)(n, {
          title: h,
          subtitle: (0, S.jsx)(t, {
            children: (0, S.jsx)(a, {
              id: `restricted.orbitDataUseNotice.descriptionWithOptOut.dotPlaceholder`,
              defaultMessage: `By default, your internal {dot} sessions, including data accessed through your {dot}’s proactive agent’s activities (e.g. scanning Slack), will be used for internal evals and training purposes. We will not use your {dot} sessions to train public-facing models. Your data will be accessible only by a limited set of employees. If you plan to use your {dot} to query raw user data from production traffic, or access tented or sensitive personal information, or would otherwise like to opt out, please opt out <link>here</link>.`,
              description: `Employee notice explaining how internal dot sessions, including data accessed by an agent acting proactively without a user prompt, are used for evaluation and training, who can access the data, and when and how to opt out. The link opens the opt-out form. {dot} is the untranslated term for the user's agent.`,
              values: { dot: `dot`, link: b },
            }),
          }),
        }),
      })),
      (o[5] = g))
    : (g = o[5]);
  let _;
  o[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, S.jsx)(a, {
        id: `restricted.orbitDataUseNotice.dismiss`,
        defaultMessage: `Not now`,
        description: `Dismisses the internal dot data-use notice and returns to a new chat without creating a dot`,
      })),
      (o[6] = _))
    : (_ = o[6]);
  let v;
  o[7] === u
    ? (v = o[8])
    : ((v = (0, S.jsx)(i, {
        color: `secondary`,
        type: `button`,
        onClick: u,
        children: _,
      })),
      (o[7] = u),
      (o[8] = v));
  let y;
  o[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, S.jsx)(i, {
        type: `submit`,
        children: (0, S.jsx)(a, {
          id: `restricted.orbitDataUseNotice.acknowledge`,
          defaultMessage: `Got it`,
          description: `Acknowledges the data-use notice and continues creating this dot session`,
        }),
      })),
      (o[9] = y))
    : (y = o[9]);
  let C;
  o[10] === v
    ? (C = o[11])
    : ((C = (0, S.jsx)(r, { children: (0, S.jsxs)(l, { children: [v, y] }) })),
      (o[10] = v),
      (o[11] = C));
  let w;
  o[12] !== m || o[13] !== C
    ? ((w = (0, S.jsxs)(c, { as: `form`, onSubmit: m, children: [g, C] })),
      (o[12] = m),
      (o[13] = C),
      (o[14] = w))
    : (w = o[14]);
  let T;
  return (
    o[15] !== p || o[16] !== w
      ? ((T = (0, S.jsx)(d, {
          open: !0,
          shouldIgnoreClickOutside: !0,
          size: `compact`,
          onOpenChange: p,
          children: w,
        })),
        (o[15] = p),
        (o[16] = w),
        (o[17] = T))
      : (T = o[17]),
    T
  );
}
function b(e) {
  return (0, S.jsx)(v, {
    href: `https://docs.google.com/forms/d/e/1FAIpQLSfNaFdCdgIkKfUKhMlFZcF3nXchJmFlVWqvunyM3GNd108Vng/viewform?usp=header`,
    initiator: `external_link`,
    openTarget: `external-browser`,
    underline: `always`,
    children: e,
  });
}
var x, S;
function C() {
  return (C = e(() => {
    ((x = m()), o(), s(), h(), u(), _(), g(), (S = p()));
  }))();
}
export { C as n, y as t };
//# sourceMappingURL=data-use-notice-dialog-449a44517d85.js.map
