import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nq as t,
  UX as n,
  VX as r,
  XX as i,
  YX as a,
  jq as o,
} from "./app-shared-122c56612a72.js";
function s(e) {
  return e.name.startsWith(`artifact-template-`)
    ? e.files[`assets/reference.docx`]
      ? `document`
      : e.files[`assets/reference.pptx`]
        ? `presentation`
        : e.files[`assets/reference.xlsx`]
          ? `spreadsheet`
          : a(e.description)
    : null;
}
function c(e) {
  return e.flatMap(({ servicePlugin: e }) =>
    e == null || !(`enabled` in e) || !e.enabled || e.status !== `ENABLED`
      ? []
      : (e.release.skills ?? []).flatMap((t) => {
          if (
            !t.name.startsWith(`artifact-template-`) ||
            e.disabled_skill_names.includes(t.name)
          )
            return [];
          let n = a(t.description);
          return n == null || r(n) == null
            ? []
            : [{ plugin: e, skill: t, type: n }];
        }),
  );
}
function l(e) {
  return o(e.display_name?.trim() || e.name, s(e));
}
function u() {
  return (u = e(() => {
    (n(), i(), t());
  }))();
}
export { u as i, s as n, c as r, l as t };
//# sourceMappingURL=hosted-template-catalog-f7b775a076c7.js.map
