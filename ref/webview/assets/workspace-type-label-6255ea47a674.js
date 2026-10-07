import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  aOt as r,
  fOt as i,
  iOt as a,
  lOt as o,
} from "./app-shared-122c56612a72.js";
var s;
function c() {
  return (c = e(() => {
    (n(),
      (s = t({
        free: {
          id: `pricingPlanConstants.free.name`,
          defaultMessage: `Free`,
          description: `Name of the free pricing plan`,
        },
        plus: {
          id: `pricingPlanConstants.plus.name`,
          defaultMessage: `Plus`,
          description: `Name of the ChatGPT Plus pricing plan`,
        },
        go: {
          id: `pricingPlanConstants.go.name`,
          defaultMessage: `Go`,
          description: `Name of the Go pricing plan`,
        },
        team: {
          id: `pricingPlanConstants.teams.teamPlanName`,
          description: `Business plan title message`,
          defaultMessage: `Business`,
        },
        pro: {
          id: `pricingPlanConstants.pro.name`,
          defaultMessage: `Pro`,
          description: `Name of the pro pricing plan`,
        },
      })));
  }))();
}
function l(e) {
  if (e.structure.toLowerCase() !== `workspace`) return null;
  let t = e.plan_type;
  switch (t) {
    case `quorum`:
      return u.clinicians;
    case `sci`:
      return u.academicResearchers;
    case `free_workspace`:
      return u.businessFree;
    case `k12`:
      return u.k12;
  }
  return r(t) ? u.education : i(t) ? u.enterprise : o(t) ? s.team : null;
}
var u;
function d() {
  return (d = e(() => {
    (n(),
      a(),
      c(),
      (u = t({
        clinicians: {
          id: `navigation.cfcLabel`,
          defaultMessage: `ChatGPT for Clinicians`,
          description: `ChatGPT for Clinicians label shown for workspace account in the profile dropdown.`,
        },
        academicResearchers: {
          id: `navigation.academicResearchersLabel`,
          defaultMessage: `Academic Researchers`,
          description: `Short Academic Researchers plan label shown beneath the name of a Science workspace in the ChatGPT sidebar profile and account-switcher dropdown. Keep this audience-specific label concise because it appears on a single line in narrow sidebars.`,
        },
        businessFree: {
          id: `useWorkspaces.freeWorkspacePlanName`,
          defaultMessage: `Business Free`,
          description: `Label for the Business Free workspace tier shown in workspace settings and membership screens.`,
        },
        k12: {
          id: `useWorkspaces.k12PlanName`,
          defaultMessage: `ChatGPT for Teachers`,
          description: `label for K12 tier account`,
        },
        education: {
          id: `navigation.eduLabel`,
          defaultMessage: `EDU`,
          description: `EDU label shown for workspace account in the profile dropdown.`,
        },
        enterprise: {
          id: `navigation.enterpriseLabel`,
          defaultMessage: `Enterprise`,
          description: `Enterprise label shown for workspace account in the profile dropdown.`,
        },
      })));
  }))();
}
export { c as i, d as n, s as r, l as t };
//# sourceMappingURL=workspace-type-label-6255ea47a674.js.map
