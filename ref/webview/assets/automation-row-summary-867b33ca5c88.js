import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  C3t as t,
  CYt as n,
  KO as r,
  ZO as i,
  vYt as a,
} from "./app-shared-122c56612a72.js";
function o({
  automation: e,
  intl: i,
  formatProjectLabel: a,
  formatRootLabel: o,
  threadLabelById: s,
}) {
  let c = i.formatMessage({
      id: `settings.automations.rruleSummaryFallback`,
      defaultMessage: `Custom schedule`,
      description: `Fallback label when RRULE summary cannot be generated`,
    }),
    l =
      r({
        rrule: e.rrule,
        nextRunAt: e.nextRunAt,
        intl: i,
        fallbackMessage: c,
      }) ?? c;
  return {
    workspaceLabel: t(e)
      ? (() => {
          let t = s?.get(e.targetThreadId) ?? e.targetThreadId;
          return i.formatMessage(
            {
              id: `inbox.automations.rowSummary.heartbeat`,
              defaultMessage: `Heartbeat • {thread}`,
              description: `Summary label for heartbeat automations in the automation list`,
            },
            { thread: t },
          );
        })()
      : (() => {
          if (e.target?.type === `project`)
            return a?.(e.target.projectId) ?? e.target.projectId;
          if (e.target?.type === `projectless`)
            return (
              o?.(`~`) ??
              i.formatMessage({
                id: `settings.automations.projectDropdown.none`,
                defaultMessage: `None`,
                description: `Label for selecting no project in the automation project dropdown`,
              })
            );
          let t = e.cwds.map((e) => (o ? o(e) : n({ root: e, labels: {} })));
          return t.length > 0 ? i.formatList(t, { type: `conjunction` }) : null;
        })(),
    scheduleLabel: l,
  };
}
function s({
  automations: e,
  intl: t,
  formatProjectLabel: n,
  formatRootLabel: r,
  threadLabelById: i,
}) {
  let a = new Map();
  for (let s of e)
    a.set(
      s.id,
      o({
        automation: s,
        intl: t,
        formatProjectLabel: n,
        formatRootLabel: r,
        threadLabelById: i,
      }),
    );
  return a;
}
function c() {
  return (c = e(() => {
    (a(), i());
  }))();
}
export { c as n, s as t };
//# sourceMappingURL=automation-row-summary-867b33ca5c88.js.map
