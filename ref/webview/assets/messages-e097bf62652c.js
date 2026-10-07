import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import { Fhn as a, Uln as o, Vln as s } from "./app-initial-69cd8dbddec5.js";
function c(e) {
  let n = (0, d.c)(20),
    {
      safetyFlag: r,
      findingsUrl: i,
      learnMoreUrl: a,
      confirmation: o,
      onFindingsClick: c,
      onLearnMoreClick: p,
    } = e,
    m = o !== void 0 && o,
    h;
  n[0] !== m || n[1] !== i || n[2] !== c
    ? ((h = (e) =>
        (0, f.jsx)(s, {
          href: i,
          appearance: `secondary`,
          openTarget: m ? `external-browser` : void 0,
          initiator: `open_in_browser_bridge`,
          onActivate: c,
          children: e,
        })),
      (n[0] = m),
      (n[1] = i),
      (n[2] = c),
      (n[3] = h))
    : (h = n[3]);
  let g = h,
    _;
  n[4] !== m || n[5] !== a || n[6] !== p
    ? ((_ = (e) =>
        (0, f.jsx)(s, {
          href: a,
          appearance: `secondary`,
          openTarget: m ? `external-browser` : void 0,
          initiator: `open_in_browser_bridge`,
          onActivate: p,
          children: e,
        })),
      (n[4] = m),
      (n[5] = a),
      (n[6] = p),
      (n[7] = _))
    : (_ = n[7]);
  let v = _;
  if (r === `guardian_circuit_breaker`) {
    let e = !!a,
      r;
    return (
      n[8] !== v || n[9] !== e
        ? ((r = (0, f.jsx)(t, {
            id: `orbit.safety.guardianExplanation.optionalHelp`,
            defaultMessage: `Auto-review did not approve some recent actions, so your {dot} was paused. The auto-review policy determines which actions are allowed and can be adjusted.{hasHelp, select, true { <help>Learn more</help>} other {}}`,
            description: `Safety banner after automatic review denied actions. Explains that the policy can be adjusted. The dot placeholder is the untranslated assistant term. hasHelp indicates whether the help link to the safety FAQ is available.`,
            values: { dot: `dot`, hasHelp: e, help: v },
          })),
          (n[8] = v),
          (n[9] = e),
          (n[10] = r))
        : (r = n[10]),
      r
    );
  }
  if (r !== `misalignment_monitor`) {
    let e = !!a,
      r;
    return (
      n[11] !== v || n[12] !== e
        ? ((r = (0, f.jsx)(t, {
            id: `orbit.safety.unknownExplanation.optionalHelp`,
            defaultMessage: `We paused your {dot} out of precaution after a safety check. You may choose to proceed, or <b>delete your {dot}</b> to start over.{hasHelp, select, true { <help>Learn more.</help>} other {}}`,
            description: `Safety banner for an unknown pause reason with no findings to review. The user can resume or delete the assistant. The dot placeholder is the untranslated assistant term, b emphasizes deletion, and hasHelp indicates whether the help link to the safety FAQ is available.`,
            values: { dot: `dot`, hasHelp: e, help: v, b: u },
          })),
          (n[11] = v),
          (n[12] = e),
          (n[13] = r))
        : (r = n[13]),
      r
    );
  }
  let y;
  return (
    n[14] !== m || n[15] !== g || n[16] !== i || n[17] !== v || n[18] !== a
      ? ((y = m
          ? (0, f.jsx)(t, {
              id: `orbit.safety.confirmationWithLinks.productName`,
              defaultMessage: `By continuing, you confirm that you've carefully {hasFindings, select, true {<findings>reviewed the findings</findings>} other {reviewed the findings}} and believe it's safe for your {dot} to resume.{hasHelp, select, true { <help>Learn more</help>} other {}}`,
              description: `Final misalignment safety acknowledgement before resuming the user's assistant. The dot placeholder is the untranslated assistant term. hasFindings and hasHelp indicate available links; findings opens the flagged actions and help explains the safety review.`,
              values: {
                dot: `dot`,
                hasFindings: !!i,
                hasHelp: !!a,
                findings: g,
                help: v,
              },
            })
          : (0, f.jsx)(t, {
              id: `orbit.safety.warningWithLinks.productName`,
              defaultMessage: `We couldn’t confirm your {dot} was interpreting your instructions correctly. {hasFindings, select, true {<findings>Review what was flagged</findings>} other {Review what was flagged}} and choose whether to proceed, or <b>delete your {dot}</b> to start over.{hasHelp, select, true { <help>Learn more</help>} other {}}`,
              description: `Misalignment safety banner explaining the choice to review flagged actions and resume, or delete the assistant. The dot placeholder is the untranslated assistant term. hasFindings and hasHelp indicate available links; findings opens the flagged actions, help explains the review, and b emphasizes the deletion alternative.`,
              values: {
                dot: `dot`,
                hasFindings: !!i,
                hasHelp: !!a,
                findings: g,
                help: v,
                b: l,
              },
            })),
        (n[14] = m),
        (n[15] = g),
        (n[16] = i),
        (n[17] = v),
        (n[18] = a),
        (n[19] = y))
      : (y = n[19]),
    y
  );
}
function l(e) {
  return (0, f.jsx)(`strong`, { children: e });
}
function u(e) {
  return (0, f.jsx)(`strong`, { children: e });
}
var d, f;
function p() {
  return (p = e(() => {
    ((d = i()), n(), o(), a(), (f = r()));
  }))();
}
var m, h;
function g() {
  return (g = e(() => {
    (n(),
      a(),
      (m = r()),
      (h = {
        pausedTitle: (0, m.jsx)(t, {
          id: `orbit.safety.pausedTitle.productName`,
          defaultMessage: `Your {dot} was paused out of precaution`,
          description: `Safety banner title when the user's assistant has been paused out of precaution. The dot placeholder is the untranslated assistant term.`,
          values: { dot: `dot` },
        }),
        proceed: (0, m.jsx)(t, {
          id: `orbit.safety.proceed`,
          defaultMessage: `I want to proceed`,
          description: `Misalignment safety banner button that opens a final confirmation before resuming the user's assistant. The alternative is to delete the assistant.`,
        }),
        resume: (0, m.jsx)(t, {
          id: `orbit.safety.resume.productName`,
          defaultMessage: `Resume your {dot}`,
          description: `Safety banner button that immediately resumes the assistant after an automatic review or unknown safety pause, without another confirmation. The dot placeholder is the untranslated assistant term.`,
          values: { dot: `dot` },
        }),
        resumeFailed: (0, m.jsx)(t, {
          id: `orbit.safety.resumeFailed`,
          defaultMessage: `Something went wrong`,
          description: `Error when resuming the assistant after safety confirmation fails`,
        }),
        cancel: (0, m.jsx)(t, {
          id: `orbit.safety.cancel`,
          defaultMessage: `Cancel`,
          description: `Returns to the safety warning without resuming the assistant`,
        }),
      }));
  }))();
}
export { p as i, h as n, c as r, g as t };
//# sourceMappingURL=messages-e097bf62652c.js.map
