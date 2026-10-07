import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
  sfn as a,
} from "./app-shared-122c56612a72.js";
import { dP as o, uP as s } from "./app-initial-69cd8dbddec5.js";
function c(e) {
  let n = (0, l.c)(11),
    { children: i, onDismiss: a, open: o } = e,
    c = r();
  if (!o) {
    let e;
    return (
      n[0] === i
        ? (e = n[1])
        : ((e = (0, u.jsx)(u.Fragment, { children: i })),
          (n[0] = i),
          (n[1] = e)),
      e
    );
  }
  let d;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, u.jsx)(t, {
        id: `presentationAnnotationOnboarding.description`,
        defaultMessage: `Select part of the file, then request changes or ask a question.`,
        description: `Body copy shown in the presentation annotate coachmark`,
      })),
      (n[2] = d))
    : (d = n[2]);
  let f;
  n[3] === c
    ? (f = n[4])
    : ((f = c.formatMessage({
        id: `presentationAnnotationOnboarding.dismiss`,
        defaultMessage: `Dismiss onboarding tip`,
        description: `Accessible label for dismissing the presentation annotate coachmark`,
      })),
      (n[3] = c),
      (n[4] = f));
  let p;
  n[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, u.jsx)(t, {
        id: `presentationAnnotationOnboarding.title`,
        defaultMessage: `Add an annotation`,
        description: `Title shown in the presentation annotate coachmark`,
      })),
      (n[5] = p))
    : (p = n[5]);
  let m;
  return (
    n[6] !== i || n[7] !== a || n[8] !== o || n[9] !== f
      ? ((m = (0, u.jsx)(s, {
          align: `end`,
          description: d,
          dismissLabel: f,
          onDismiss: a,
          open: o,
          side: `bottom`,
          sideOffset: 12,
          title: p,
          children: i,
        })),
        (n[6] = i),
        (n[7] = a),
        (n[8] = o),
        (n[9] = f),
        (n[10] = m))
      : (m = n[10]),
    m
  );
}
var l, u;
function d() {
  return (d = e(() => {
    ((l = a()), n(), o(), (u = i()));
  }))();
}
export { d as n, c as t };
//# sourceMappingURL=presentation-annotation-coachmark-f3c53dc72c4a.js.map
