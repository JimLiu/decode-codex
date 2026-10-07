import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Din as n,
  Oin as r,
  ZRt as i,
} from "./app-shared-122c56612a72.js";
import {
  $4t as a,
  Q4t as o,
  e3t as s,
  p8t as c,
} from "./app-initial-69cd8dbddec5.js";
function l(e, n, { action: r, actionId: i }) {
  let a;
  if (r === `impression`)
    a = o.CHATGPT_CLINICIANS_PERSONAL_WORKSPACE_BEACON_ACTION_SHOWN;
  else if (r === `dismiss`)
    a = o.CHATGPT_CLINICIANS_PERSONAL_WORKSPACE_BEACON_ACTION_DISMISSED;
  else if (r === `click` && i === `get_verified`)
    a =
      o.CHATGPT_CLINICIANS_PERSONAL_WORKSPACE_BEACON_ACTION_PRIMARY_CTA_CLICKED;
  else if (r === `click` && i === `learn_more`)
    a =
      o.CHATGPT_CLINICIANS_PERSONAL_WORKSPACE_BEACON_ACTION_SECONDARY_CTA_CLICKED;
  else return;
  t(e, s, { action: a, copyVariant: u[n] });
}
var u;
function d() {
  return (d = e(() => {
    (c(),
      i(),
      (u = {
        control:
          a.CHATGPT_CLINICIANS_PERSONAL_WORKSPACE_BEACON_COPY_VARIANT_CONTROL,
        current_without_secondary_cta:
          a.CHATGPT_CLINICIANS_PERSONAL_WORKSPACE_BEACON_COPY_VARIANT_CURRENT_WITHOUT_SECONDARY_CTA,
        free_access:
          a.CHATGPT_CLINICIANS_PERSONAL_WORKSPACE_BEACON_COPY_VARIANT_FREE_ACCESS,
        clinical_answers:
          a.CHATGPT_CLINICIANS_PERSONAL_WORKSPACE_BEACON_COPY_VARIANT_CLINICAL_ANSWERS,
        medical_sources:
          a.CHATGPT_CLINICIANS_PERSONAL_WORKSPACE_BEACON_COPY_VARIANT_MEDICAL_SOURCES,
      }));
  }))();
}
function f(e, { intl: t, copyVariant: n, headerImageUrl: r = h }) {
  let i = _[n],
    a = n !== `current_without_secondary_cta` && n !== `medical_sources`,
    o = [
      {
        id: `get_verified`,
        type: `primary`,
        text: t.formatMessage(i.cta),
        action_v2: { action_enum: `open_url`, url: p },
      },
    ];
  return (
    a &&
      o.unshift({
        id: `learn_more`,
        type: `secondary`,
        text: t.formatMessage(g.learnMoreCta),
        action_v2: { action_enum: `open_url`, url: m },
      }),
    {
      ...e,
      onLifecycle: (e, t) => {
        l(e, n, t);
      },
      ui_info: {
        type: `beacon_modal_info`,
        title: t.formatMessage(i.title),
        description: t.formatMessage(i.subtitle),
        header_image_url: r,
        header_image_url_dark: null,
        header_image_alt: null,
        footer_text: null,
        footer_link: null,
        web_design: `default`,
      },
      action_items: o,
    }
  );
}
var p, m, h, g, _;
function v() {
  return (v = e(() => {
    (r(),
      d(),
      (p = `/cfc-verification?source=personal_workspace_beacon&beacon_id=cfc_personal_workspace_beacon`),
      (m = `https://chatgpt.com/plans/clinicians/`),
      (h = `https://persistent.oaistatic.com/assets/m/e8c3bfef-9710-4a9f-b68f-da7df49f772e.png`),
      (g = n({
        title: {
          id: `cfcPersonalWorkspaceBeacon.title`,
          defaultMessage: `Try ChatGPT for Clinicians`,
          description: `Headline inviting eligible US clinicians, including physicians, nurse practitioners, and physician assistants, to begin verification. Try is not a time-limited free trial or demo.`,
        },
        subtitle: {
          id: `cfcPersonalWorkspaceBeacon.description`,
          defaultMessage: `Verify your NPI to unlock free access to clinical tools for trusted medical evidence, documentation support, and CME. Identity verification helps protect your NPI.`,
          description: `Invites eligible US healthcare professionals to submit their NPI and complete identity verification for free-of-charge access. Medical evidence means reputable medical sources; documentation support means drafting clinical notes. NPI is National Provider Identifier and CME is Continuing Medical Education; keep both acronyms untranslated.`,
        },
        freeAccessTitle: {
          id: `cfcPersonalWorkspaceBeacon.freeAccessTitle`,
          defaultMessage: `You now have access to clinical tools`,
          description: `Headline inviting eligible US clinicians to begin verification. Access means eligibility to verify for clinical tools, not immediate access or diagnostic or treatment tools.`,
        },
        freeAccessSubtitle: {
          id: `cfcPersonalWorkspaceBeacon.freeAccessDescription`,
          defaultMessage: `Verify your NPI to unlock free access to clinical search with citations, documentation support, and CME.`,
          description: `Invites eligible US clinicians to submit an NPI and complete identity verification for free-of-charge access. Clinical search means reputable medical sources with inspectable citations; documentation means clinical notes. Keep NPI (National Provider Identifier) and CME (Continuing Medical Education) untranslated.`,
        },
        clinicalAnswersTitle: {
          id: `cfcPersonalWorkspaceBeacon.clinicalAnswersTitle`,
          defaultMessage: `Get cited answers to clinical questions`,
          description: `Headline inviting eligible US clinicians to begin verification. Cited answers are grounded in medical sources with inspectable citations, not diagnoses or treatment decisions.`,
        },
        clinicalAnswersSubtitle: {
          id: `cfcPersonalWorkspaceBeacon.clinicalAnswersDescription`,
          defaultMessage: `Reason through cases with trusted clinical search, clear citations, documentation support, and CME. Free for verified U.S. clinicians.`,
          description: `Invites eligible US clinicians to verify. Reason through cases means clinical workflow help, not diagnosis or treatment decisions. Search means reputable medical sources, documentation means clinical notes, and free means no charge. Keep CME (Continuing Medical Education) untranslated.`,
        },
        medicalSourcesSubtitle: {
          id: `cfcPersonalWorkspaceBeacon.medicalSourcesDescription`,
          defaultMessage: `Get real-time answers grounded in peer-reviewed medical sources. Free for verified U.S. clinicians.`,
          description: `Promotional copy inviting eligible US clinicians to verify. Real-time means timely responses, not live patient monitoring. Peer-reviewed means evaluated by other experts. Keep the eligibility condition explicit; do not imply diagnoses, treatment decisions, or immediate access without verification.`,
        },
        learnMoreCta: {
          id: `cfcPersonalWorkspaceBeacon.learnMoreCta`,
          defaultMessage: `Learn more`,
          description: `Secondary button opening information about ChatGPT for Clinicians.`,
        },
        getClinicianAccessCta: {
          id: `cfcPersonalWorkspaceBeacon.getClinicianAccessCta`,
          defaultMessage: `Get clinician access`,
          description: `Primary button starting verification for an eligible clinician's access to ChatGPT for Clinicians. Does not mean access to other clinicians and does not immediately grant access.`,
        },
        getStartedCta: {
          id: `cfcPersonalWorkspaceBeacon.getStartedCta`,
          defaultMessage: `Get started`,
          description: `Primary button starting clinician verification. Does not immediately grant access or start a paid subscription.`,
        },
      })),
      (_ = {
        control: {
          title: g.title,
          subtitle: g.subtitle,
          cta: g.getClinicianAccessCta,
        },
        current_without_secondary_cta: {
          title: g.title,
          subtitle: g.subtitle,
          cta: g.getClinicianAccessCta,
        },
        free_access: {
          title: g.freeAccessTitle,
          subtitle: g.freeAccessSubtitle,
          cta: g.getClinicianAccessCta,
        },
        clinical_answers: {
          title: g.clinicalAnswersTitle,
          subtitle: g.clinicalAnswersSubtitle,
          cta: g.getClinicianAccessCta,
        },
        medical_sources: {
          title: g.title,
          subtitle: g.medicalSourcesSubtitle,
          cta: g.getStartedCta,
        },
      }));
  }))();
}
v();
export { f as createClinicianPersonalWorkspaceModal };
//# sourceMappingURL=personal-workspace-beacon-998827a4d7dd.js.map
