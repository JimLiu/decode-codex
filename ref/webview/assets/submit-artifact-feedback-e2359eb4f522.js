import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  EJt as n,
  Nen as r,
  OJt as i,
  Oen as a,
  QMt as o,
  SJt as s,
  Uq as c,
  ZA as l,
  ZMt as u,
  ZRt as d,
  _0 as f,
  _Q as p,
  _V as m,
  aIt as h,
  bZ as g,
  cdn as _,
  fMt as v,
  g0 as y,
  g2 as b,
  gQ as x,
  h2 as S,
  jen as C,
  jj as w,
  kJt as T,
  kQt as E,
  l$t as D,
  ldn as O,
  nzt as k,
  pMt as A,
  sIt as j,
  t8t as M,
  vYt as N,
  wJt as P,
  yV as F,
  yZ as I,
} from "./app-shared-122c56612a72.js";
import { LS as L, RS as R } from "./app-initial-69cd8dbddec5.js";
function z(e, { artifactType: t, fileFormat: n, fileSizeBytes: i, path: o }) {
  let s = o == null ? null : P(o),
    c = o == null ? null : H(void 0, o),
    l = u(e, `3496322927`),
    d = new Set(),
    f = new Set(),
    p = new Map(),
    g = new Set(),
    _ = e.get(b),
    v = _ === `windows`,
    S = new Set(),
    C = e.value,
    T = new Set(),
    E = 0;
  if (C.routeKind === `local-thread` && c != null && s != null) {
    let t = e.get(w, C.conversationId);
    for (let e of t ?? []) {
      let t = y(e),
        n = [],
        i = !1;
      for (let r of t.outputFilePaths)
        H(e.params.cwd, r) === c ? (i = !0) : x(r) === `mjs` && n.push(r);
      let o = i || t.editedFilePaths.some((t) => H(e.params.cwd, t) === c);
      if (!o) {
        let t = (0, W.default)(e.items, (e) => e?.type === `agentMessage`);
        t?.type === `agentMessage` &&
          (t.phase === `final_answer` ||
            (t.phase == null && e.status === `completed`)) &&
          (t.text.includes(s) || t.text.includes(encodeURIComponent(s))) &&
          a(r.lex(t.text), (t) => {
            if (t.type !== `link` || typeof t.href != `string`) return;
            let n;
            try {
              n = decodeURIComponent(t.href);
            } catch {
              return;
            }
            H(e.params.cwd, n) === c && (o = !0);
          });
      }
      if (o) {
        E += 1;
        let t = e.params.model ?? e.params.collaborationMode?.settings.model;
        if (t != null) {
          let n =
            e.params.collaborationMode?.settings.reasoning_effort ??
            e.params.effort ??
            `default`;
          g.add(`${t}:${n}`);
        }
      }
      if (o) {
        if (l) {
          for (let t of e.params.input)
            if (t.type === `text`)
              for (let e of h(t.text)) {
                let t = m(j(e.path));
                t != null && S.add(U(t));
              }
        }
        for (let t of n)
          B({
            artifactPath: c,
            cwd: e.params.cwd,
            generatedSourcePaths: p,
            isWindowsHost: v,
            sourcePath: t,
          });
        for (let n of t.referencedFilePaths)
          B({
            artifactPath: c,
            cwd: e.params.cwd,
            generatedSourcePaths: p,
            isWindowsHost: v,
            sourcePath: n,
          });
        for (let t of e.items)
          if (t?.type === `mcpToolCall`) {
            if (
              !l ||
              (t.pluginId != null && S.add(U(t.pluginId)), !A(t.server))
            )
              continue;
            let e = t.appContext?.connectorId.trim();
            e && d.add(e);
            let n = t.appContext?.appName?.trim();
            n && f.add(n);
          } else if (t?.type === `fileChange` && t.status === `completed`)
            for (let n of t.changes)
              n.kind.type === `add` &&
                B({
                  artifactPath: c,
                  cwd: e.params.cwd,
                  generatedSourcePaths: p,
                  isWindowsHost: v,
                  sourcePath: n.path,
                });
        if (l)
          for (let t of I(e))
            (T.add(t.skillId), t.pluginId != null && S.add(t.pluginId));
      }
    }
  }
  return {
    generatedSourcePaths: [...p.values()].sort(),
    metadata: {
      artifactType: t,
      connectorIds: [...d].sort(),
      connectorNames: [...f].sort(),
      fileFormat: n,
      fileSizeBytes: i,
      authoringTurnCount: E,
      modelConfigurations: [...g].sort(),
      platform: _ === `macOS` ? `mac` : _,
      pluginIds: [...S].sort(),
      skillPluginConnectorUsageCollected: o != null && l,
      skillIds: [...T].sort(),
    },
  };
}
function B({
  artifactPath: e,
  cwd: t,
  generatedSourcePaths: n,
  isWindowsHost: r,
  sourcePath: a,
}) {
  if (x(a) !== `mjs`) return;
  let o = V(t, a, r),
    s = i(o);
  s !== `` && s !== e && !n.has(s) && n.set(s, o);
}
function V(e, t, n = !1) {
  let r = s(e ?? ``, t, n);
  if (r === ``) return ``;
  let i = T(r),
    a = G.default.posix.normalize(i);
  return i.startsWith(`//`) ? `/${a}` : a;
}
function H(e, t) {
  return t.startsWith(`https://`) ? t : i(V(e, t));
}
function U(e) {
  let t = M(e);
  return t == null ? e : e.slice(0, -t.length - 1);
}
var W, G;
function K() {
  return (K = e(() => {
    ((W = t(E(), 1)),
      C(),
      (G = t(D(), 1)),
      N(),
      l(),
      v(),
      F(),
      c(),
      p(),
      S(),
      f(),
      g(),
      o(),
      n());
  }))();
}
function q({
  attachArtifact: e,
  metadata: t,
  influences: n,
  planType: r,
  rating: i,
  timeSaved: a,
}) {
  let o = t.skillPluginConnectorUsageCollected ? `none` : `not_collected`;
  return {
    artifact_attached: String(e),
    artifact_feedback_influences:
      n.length === 0 ? `none` : [...n].sort().join(`,`),
    artifact_feedback_rating: i,
    artifact_feedback_time_saved: a ?? `not_answered`,
    artifact_file_format: t.fileFormat,
    artifact_file_size_bytes:
      t.fileSizeBytes == null ? `unknown` : String(t.fileSizeBytes),
    artifact_authoring_turn_count: String(t.authoringTurnCount),
    artifact_model_configurations:
      t.modelConfigurations.length === 0
        ? `unknown`
        : t.modelConfigurations.join(`,`),
    artifact_type: t.artifactType,
    connectors_used: t.connectorIds.length === 0 ? o : t.connectorIds.join(`,`),
    connector_names_used:
      t.connectorNames.length === 0 ? o : t.connectorNames.join(`,`),
    feedback_surface: `artifact_preview`,
    plan_type: r ?? `unknown`,
    platform: t.platform,
    plugins_used: t.pluginIds.length === 0 ? o : t.pluginIds.join(`,`),
    skills_used: t.skillIds.length === 0 ? o : t.skillIds.join(`,`),
  };
}
async function J(
  e,
  {
    appInfo: t,
    artifactType: n,
    classification: r,
    description: i,
    fileFormat: a,
    fileSizeBytes: o,
    hostId: c,
    path: l,
    planType: u,
    threadId: d,
  },
  { attachArtifact: f, includeLogs: p, influences: m, rating: h, timeSaved: g },
) {
  let { generatedSourcePaths: _, metadata: v } = z(e, {
      artifactType: n,
      fileFormat: a,
      fileSizeBytes: o,
      path: l,
    }),
    y = o != null && o > Y,
    b = f && l != null && !y,
    x = q({
      attachArtifact: b,
      metadata: v,
      influences: m,
      planType: u,
      rating: h,
      timeSaved: g,
    });
  if (f && y) {
    x.artifact_attachment_omission_reason = `artifact_exceeds_preflight_size_limit`;
    let t = {
      artifact_type: n,
      artifact_file_format: a,
      artifact_file_size_bytes: o,
      attachment_limit_bytes: Y,
      omission_reason: x.artifact_attachment_omission_reason,
    };
    (e
      .get(k)
      .logEventWithStatsig?.(`codex_artifact_feedback_attachment_omitted`, t),
      O.warning(`Artifact feedback attachment omitted because of size`, {
        safe: t,
      }));
  }
  return R({
    scope: e,
    appInfo: t,
    attachmentPaths:
      b || (p && _.length > 0)
        ? [
            ...(b && l != null ? [s(``, l, v.platform === `windows`)] : []),
            ...(p ? _ : []),
          ]
        : void 0,
    classification: r,
    description: i,
    extraTags: x,
    hostId: c,
    includeBrowserTabs: !1,
    includeDesktopLogArchive: !1,
    includeLogs: p,
    includeNativeHostDiagnostics: !1,
    threadId: d,
  });
}
var Y;
function X() {
  return (X = e(() => {
    (L(), d(), _(), n(), K(), (Y = 15e7));
  }))();
}
X();
export { J as submitArtifactFeedback };
//# sourceMappingURL=submit-artifact-feedback-e2359eb4f522.js.map
