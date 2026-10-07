import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t, sfn as n } from "./app-shared-122c56612a72.js";
import { a as r, r as i } from "./metadata-5e12b335a2d7.js";
import { n as a, t as o } from "./entity-metadata-db8e810d8bd3.js";
function s(e) {
  let t = (0, c.c)(7),
    { contentReferenceIndex: n, reference: r, turnContext: a } = e,
    s;
  t[0] !== n || t[1] !== r || t[2] !== a
    ? ((s =
        a == null
          ? null
          : (0, l.jsx)(o, {
              contentReferenceIndex: n,
              reference: r,
              turnContext: a,
            })),
      (t[0] = n),
      (t[1] = r),
      (t[2] = a),
      (t[3] = s))
    : (s = t[3]);
  let u;
  return (
    t[4] !== r || t[5] !== s
      ? ((u = (0, l.jsx)(i, { reference: r, actions: s })),
        (t[4] = r),
        (t[5] = s),
        (t[6] = u))
      : (u = t[6]),
    u
  );
}
var c, l;
function u() {
  return (u = e(() => {
    ((c = n()), r(), a(), (l = t()));
  }))();
}
u();
export { s as ChatGptEntityMetadataContentReference };
//# sourceMappingURL=entity-metadata-reference-91a40a8e9fb1.js.map
