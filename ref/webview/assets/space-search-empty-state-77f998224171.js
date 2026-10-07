import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  LE as t,
  Nin as n,
  Oin as r,
  RE as i,
  eln as a,
  oat as o,
  sat as s,
  sfn as c,
} from "./app-shared-122c56612a72.js";
import { Mqt as l, jqt as u } from "./app-initial-69cd8dbddec5.js";
function d(e) {
  let r = (0, p.c)(4),
    { query: i } = e,
    a,
    o;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, m.jsx)(`span`, {
        className: `flex size-12 shrink-0 items-center justify-center rounded-xl bg-background-secondary-soft`,
        children: (0, m.jsx)(t, { asset: s }),
      })),
      (o = (0, m.jsx)(`h2`, {
        children: (0, m.jsx)(n, {
          id: `search.empty.title`,
          defaultMessage: `No results found`,
          description: `Heading when a search in a content collection has no matching items`,
        }),
      })),
      (r[0] = a),
      (r[1] = o))
    : ((a = r[0]), (o = r[1]));
  let c;
  return (
    r[2] === i
      ? (c = r[3])
      : ((c = (0, m.jsx)(u, {
          className: `max-w-80 self-center wrap-anywhere select-none`,
          layout: `page`,
          spacing: `default`,
          illustration: a,
          title: o,
          description: (0, m.jsx)(n, {
            id: `spaceSearch.empty.descriptionWithQuery`,
            defaultMessage: `No matches for “{query}”. <guidance>Try a different search.</guidance>`,
            description: `Guidance when a Space or Sites search has no matching items. query is the text the user searched for. The guidance tag places the suggestion on a separate line below the no-matches sentence.`,
            values: { query: i, guidance: f },
          }),
        })),
        (r[2] = i),
        (r[3] = c)),
    c
  );
}
function f(e) {
  return (0, m.jsx)(`span`, { className: `block`, children: e });
}
var p, m;
function h() {
  return (h = e(() => {
    ((p = c()), o(), r(), i(), l(), (m = a()));
  }))();
}
export { h as n, d as t };
//# sourceMappingURL=space-search-empty-state-77f998224171.js.map
