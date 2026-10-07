import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n } from "./app-shared-122c56612a72.js";
function r(e) {
  switch (e) {
    case `plan_not_eligible`:
      return a.planNotEligible;
    case `required_app_unavailable`:
      return a.requiredAppUnavailable;
    case `unknown`:
      return a.unknown;
    case `disabled_by_admin`:
    case null:
    case void 0:
      return null;
  }
}
function i({ disabledReason: e, fallback: t, intl: n }) {
  let i = r(e);
  return i == null ? t : n.formatMessage(i);
}
var a;
function o() {
  return (o = e(() => {
    (n(),
      (a = t({
        planNotEligible: {
          id: `plugins.disabledReason.planNotEligible`,
          defaultMessage: `Not available on your plan`,
          description: `Label and tooltip shown for an unavailable plugin when the user's current plan is not eligible`,
        },
        requiredAppUnavailable: {
          id: `plugins.disabledReason.requiredAppUnavailable`,
          defaultMessage: `Required app unavailable`,
          description: `Label and tooltip shown for an unavailable plugin when one of its required apps is unavailable`,
        },
        unknown: {
          id: `plugins.disabledReason.unknown`,
          defaultMessage: `Unavailable`,
          description: `Label and tooltip shown for an unavailable plugin when its specific restriction is not recognized`,
        },
      })));
  }))();
}
export { r as n, o as r, i as t };
//# sourceMappingURL=messages-f72e9fa3ca82.js.map
