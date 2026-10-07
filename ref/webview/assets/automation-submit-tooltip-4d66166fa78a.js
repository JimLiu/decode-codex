import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  DO as t,
  MO as n,
  Nin as r,
  Oin as i,
  eln as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
function s(e) {
  let n = (0, u.c)(16),
    { allowNewThread: i, draft: a, executionLocation: o } = e,
    s = i !== void 0 && i,
    l = o === void 0 ? `local` : o,
    f,
    p,
    m,
    h,
    g;
  if (n[0] !== s || n[1] !== a || n[2] !== l) {
    g = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let { missingRequirements: e } = t(a, l, { allowNewThread: s });
      if (e.length === 0) {
        g = null;
        break bb0;
      }
      ((m = `flex flex-col gap-1 text-start`),
        n[8] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((h = (0, d.jsx)(r, {
              id: `settings.automations.saveTooltip.requirements`,
              defaultMessage: `To continue:`,
              description: `Heading for requirements that must be completed before submitting an automation`,
            })),
            (n[8] = h))
          : (h = n[8]),
        (f = `flex list-disc flex-col gap-1 ps-4`),
        (p = e.map(c)));
    }
    ((n[0] = s),
      (n[1] = a),
      (n[2] = l),
      (n[3] = f),
      (n[4] = p),
      (n[5] = m),
      (n[6] = h),
      (n[7] = g));
  } else ((f = n[3]), (p = n[4]), (m = n[5]), (h = n[6]), (g = n[7]));
  if (g !== Symbol.for(`react.early_return_sentinel`)) return g;
  let _;
  n[9] !== f || n[10] !== p
    ? ((_ = (0, d.jsx)(`ul`, { className: f, children: p })),
      (n[9] = f),
      (n[10] = p),
      (n[11] = _))
    : (_ = n[11]);
  let v;
  return (
    n[12] !== m || n[13] !== h || n[14] !== _
      ? ((v = (0, d.jsxs)(`div`, { className: m, children: [h, _] })),
        (n[12] = m),
        (n[13] = h),
        (n[14] = _),
        (n[15] = v))
      : (v = n[15]),
    v
  );
}
function c(e) {
  return (0, d.jsx)(`li`, { children: (0, d.jsx)(l, { requirement: e }) }, e);
}
function l(e) {
  let t = (0, u.c)(8),
    { requirement: n } = e;
  switch (n) {
    case `slackChannel`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, d.jsx)(r, {
              id: `automations.configuration.chooseSlackChannel`,
              defaultMessage: `Select at least one Slack channel`,
              description: `Explains why Create is disabled until a Slack trigger has a channel selected`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `githubRepository`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, d.jsx)(r, {
              id: `automations.configuration.chooseGitHubRepository`,
              defaultMessage: `Select a GitHub repository`,
              description: `Explains why Create is disabled until a GitHub trigger has a valid repository selected`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `name`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, d.jsx)(r, {
              id: `settings.automations.saveTooltip.requirement.name`,
              defaultMessage: `Add a task name`,
              description: `Tooltip requirement shown when the automation title is missing`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `prompt`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, d.jsx)(r, {
              id: `settings.automations.saveTooltip.requirement.prompt`,
              defaultMessage: `Add instructions`,
              description: `Tooltip requirement shown when the automation prompt is missing`,
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
    case `thread`: {
      let e;
      return (
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, d.jsx)(r, {
              id: `settings.automations.saveTooltip.requirement.thread`,
              defaultMessage: `Select a chat`,
              description: `Tooltip requirement shown when the heartbeat automation task selection is missing`,
            })),
            (t[4] = e))
          : (e = t[4]),
        e
      );
    }
    case `executionEnvironment`: {
      let e;
      return (
        t[5] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, d.jsx)(r, {
              id: `settings.automations.saveTooltip.requirement.executionEnvironment`,
              defaultMessage: `Choose where to run it`,
              description: `Tooltip requirement shown when the automation execution environment is missing`,
            })),
            (t[5] = e))
          : (e = t[5]),
        e
      );
    }
    case `model`: {
      let e;
      return (
        t[6] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, d.jsx)(r, {
              id: `settings.automations.saveTooltip.requirement.model`,
              defaultMessage: `Choose a model`,
              description: `Tooltip requirement shown when the automation model is missing`,
            })),
            (t[6] = e))
          : (e = t[6]),
        e
      );
    }
    case `schedule`: {
      let e;
      return (
        t[7] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, d.jsx)(r, {
              id: `settings.automations.saveTooltip.requirement.schedule`,
              defaultMessage: `Fix the schedule`,
              description: `Tooltip requirement shown when the automation schedule is invalid`,
            })),
            (t[7] = e))
          : (e = t[7]),
        e
      );
    }
  }
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = o()), i(), n(), (d = a()));
  }))();
}
export { f as n, s as t };
//# sourceMappingURL=automation-submit-tooltip-4d66166fa78a.js.map
