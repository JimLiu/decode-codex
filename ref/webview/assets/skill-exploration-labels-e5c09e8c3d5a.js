import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  AJt as t,
  Din as n,
  EJt as r,
  M6t as i,
  N6t as a,
  Oin as o,
  SZ as s,
  TZ as c,
  Uq as l,
  d5t as u,
  f5t as d,
  iIt as f,
  sIt as p,
  vYt as m,
  xZ as h,
} from "./app-shared-122c56612a72.js";
function g(e) {
  return !x.test(e) || !S.test(e)
    ? null
    : C.test(e)
      ? `create`
      : w.test(e)
        ? `update`
        : T.test(e)
          ? null
          : `create`;
}
function _(e) {
  if (e == null) return !0;
  switch (e) {
    case `inProgress`:
    case `completed`:
      return !0;
    case `failed`:
    case `declined`:
    case `interrupted`:
      return !1;
  }
}
function v(e) {
  return (
    e?.isSkillDefinitionFile === !0 &&
    (e.skillId.toLowerCase() === `visualize` ||
      (e.pluginId?.toLowerCase() === `visualize` &&
        (e.skillId.toLowerCase() === `live` ||
          e.skillId.toLowerCase() === `persisted`)))
  );
}
function y(e, t) {
  let n = [e];
  for (let e of t)
    (e.type === `userMessage` && n.push(e.content),
      e.type === `steeringUserMessage` &&
        e.status === `accepted` &&
        n.push(e.input));
  let r = !1;
  for (let e of n)
    for (let t of e) {
      if (t.type !== `text`) continue;
      A.test(t.text) && (r = !0);
      let e = 0;
      for (; e < t.text.length; ) {
        let n = f(t.text, e);
        if (n == null) break;
        let r = k.exec(p(n.path))?.[1]?.trim().toLowerCase();
        if (r === E || r === D || r === O) return `explicit`;
        e = n.end;
      }
    }
  return r ? `soft` : `none`;
}
function b({ intl: e, kind: t, isFinished: n, isLeadingSegment: r }) {
  switch (t) {
    case `create`:
      return n
        ? r
          ? e.formatMessage(j.summaryCreatedLeading)
          : e.formatMessage(j.summaryCreated)
        : r
          ? e.formatMessage(j.summaryCreatingLeading)
          : e.formatMessage(j.summaryCreating);
    case `update`:
      return n
        ? r
          ? e.formatMessage(j.summaryUpdatedLeading)
          : e.formatMessage(j.summaryUpdated)
        : r
          ? e.formatMessage(j.summaryUpdatingLeading)
          : e.formatMessage(j.summaryUpdating);
  }
}
var x, S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (m(),
      o(),
      l(),
      (x = /(?:^|[\\/])visualizations(?:[\\/"'\s;]|$)/i),
      (S =
        /(?:^|\s)(?:apply_patch|mkdir|tee|touch|cp|mv|install)(?:\s|$)|(?:^|[^<])>>?/),
      (C = /\*\*\* Add File:[^\r\n]*[\\/]visualizations(?:[\\/"'\s;]|$)/i),
      (w = /\*\*\* Update File:[^\r\n]*[\\/]visualizations(?:[\\/"'\s;]|$)/i),
      (T = /\*\*\* Delete File:[^\r\n]*[\\/]visualizations(?:[\\/"'\s;]|$)/i),
      (E = `${u}@${d}`),
      (D = `${u}@${i}`),
      (O = `${u}@${a}`),
      (k = /^plugin:\/\/([^?]+)(?:\?|$)/i),
      (A =
        /\b(?:visuals?|visuali[sz](?:e|ed|es|er|ers|ing|ations?)|(?:flow)?charts?|plot(?:s|ted|ting)?|graphs?|diagrams?|maps?|simulat(?:e|ed|es|ing|ions?|ors?)|labs?|compar(?:e|ed|es|ing|isons?)|scenarios?|explor(?:e|ed|es|ing|ations?)|interactive|adjustable[-\s]+inputs?)\b|\bshow\s+(?:(?:me|us)\s+)?how\b/i),
      (j = n({
        activeCreating: {
          id: `codex.visualization.activity.active.creating`,
          defaultMessage: `<action>Creating</action> <detail>visualization</detail>`,
          description: `Active tool activity summary while Codex creates an inline visualization`,
        },
        activeUpdating: {
          id: `codex.visualization.activity.active.updating`,
          defaultMessage: `<action>Updating</action> <detail>visualization</detail>`,
          description: `Active tool activity summary while Codex updates an inline visualization`,
        },
        rowCreating: {
          id: `codex.visualization.activity.row.creating`,
          defaultMessage: `<verb>Creating</verb> visualization`,
          description: `Tool activity row while Codex creates an inline visualization`,
        },
        rowCreated: {
          id: `codex.visualization.activity.row.created`,
          defaultMessage: `<verb>Created</verb> visualization`,
          description: `Tool activity row after Codex creates an inline visualization`,
        },
        rowUpdating: {
          id: `codex.visualization.activity.row.updating`,
          defaultMessage: `<verb>Updating</verb> visualization`,
          description: `Tool activity row while Codex updates an inline visualization`,
        },
        rowUpdated: {
          id: `codex.visualization.activity.row.updated`,
          defaultMessage: `<verb>Updated</verb> visualization`,
          description: `Tool activity row after Codex updates an inline visualization`,
        },
        summaryCreatingLeading: {
          id: `codex.visualization.activity.summary.creating.leading`,
          defaultMessage: `Creating visualization`,
          description: `Leading collapsed tool activity summary while Codex creates an inline visualization`,
        },
        summaryCreating: {
          id: `codex.visualization.activity.summary.creating`,
          defaultMessage: `creating visualization`,
          description: `Collapsed tool activity summary while Codex creates an inline visualization`,
        },
        summaryCreatedLeading: {
          id: `codex.visualization.activity.summary.created.leading`,
          defaultMessage: `Created visualization`,
          description: `Leading collapsed tool activity summary after Codex creates an inline visualization`,
        },
        summaryCreated: {
          id: `codex.visualization.activity.summary.created`,
          defaultMessage: `created visualization`,
          description: `Collapsed tool activity summary after Codex creates an inline visualization`,
        },
        summaryUpdatingLeading: {
          id: `codex.visualization.activity.summary.updating.leading`,
          defaultMessage: `Updating visualization`,
          description: `Leading collapsed tool activity summary while Codex updates an inline visualization`,
        },
        summaryUpdating: {
          id: `codex.visualization.activity.summary.updating`,
          defaultMessage: `updating visualization`,
          description: `Collapsed tool activity summary while Codex updates an inline visualization`,
        },
        summaryUpdatedLeading: {
          id: `codex.visualization.activity.summary.updated.leading`,
          defaultMessage: `Updated visualization`,
          description: `Leading collapsed tool activity summary after Codex updates an inline visualization`,
        },
        summaryUpdated: {
          id: `codex.visualization.activity.summary.updated`,
          defaultMessage: `updated visualization`,
          description: `Collapsed tool activity summary after Codex updates an inline visualization`,
        },
      })));
  }))();
}
function N({ summary: e, cwd: t }) {
  return P({ summary: e, cwd: t })?.isSkillDefinitionFile === !0;
}
function P({ summary: e, cwd: t }) {
  let n = F({ summary: e, cwd: t });
  return n ? h(n) : null;
}
function F({ summary: e, cwd: t }) {
  switch (e.type) {
    case `read`:
      return I({ path: e.path ?? e.name, cwd: t });
    case `list_files`:
      return e.path ? I({ path: e.path, cwd: t }) : null;
    case `search`:
      return e.path ? I({ path: e.path, cwd: t }) : null;
  }
}
function I({ path: e, cwd: n }) {
  if (!e) return null;
  let r = c(e);
  return r.length === 0 ? null : n == null ? r : c(t(n, r));
}
function L() {
  return (L = e(() => {
    (r(), s());
  }))();
}
export {
  g as a,
  v as c,
  b as i,
  _ as l,
  L as n,
  y as o,
  N as r,
  M as s,
  P as t,
  j as u,
};
//# sourceMappingURL=skill-exploration-labels-e5c09e8c3d5a.js.map
