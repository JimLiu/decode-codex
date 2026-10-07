import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as n,
  $Rt as r,
  Bdn as i,
  Bvt as a,
  GJt as o,
  Gdn as s,
  Gvt as c,
  Hcn as l,
  Hdn as u,
  J2 as d,
  JW as ee,
  K2 as f,
  KJt as p,
  Lun as m,
  Nin as h,
  Oin as te,
  P7t as g,
  QMt as ne,
  QW as re,
  R2 as ie,
  R7t as ae,
  Sdn as oe,
  UPt as se,
  Ucn as _,
  Y2 as ce,
  YPt as v,
  ZRt as le,
  _B as ue,
  cdn as de,
  eln as y,
  f7t as b,
  ikt as x,
  ldn as fe,
  lkt as S,
  mkt as C,
  nMt as pe,
  oA as me,
  oMt as he,
  q2 as ge,
  sA as _e,
  sfn as ve,
  udn as ye,
  ukt as be,
  vB as w,
  z2 as xe,
} from "./app-shared-122c56612a72.js";
import {
  BSn as T,
  Dpn as E,
  FN as D,
  Jpn as O,
  Opn as k,
  Qpn as A,
  WSn as j,
  _N as M,
  vN as Se,
  yN as Ce,
} from "./app-initial-69cd8dbddec5.js";
import { i as N, n as P, r as we } from "./source-queries-f74ca73d934c.js";
var F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    ((F = t(m(), 1)),
      b(),
      ye(),
      re(),
      C(),
      ce(),
      ge(),
      xe(),
      p(),
      ue(),
      k(),
      T(),
      P(),
      (I = {
        google_drive: {
          connectorId: `connector_5f3c8c41a1e54ad7a76272c89e2554fa`,
          name: `Google Drive`,
          Icon: d,
        },
        linear: {
          connectorId: `asdk_app_69a089a326dc8191b32a3f2553f5be2c`,
          name: `Linear`,
          Icon: f,
        },
        slack: { connectorId: ee, name: `Slack`, Icon: ie },
      }),
      (L = [`google_drive`, `linear`, `slack`]),
      (R = [`google_drive`, `slack`]),
      (z = oe(s())),
      (B = i(u(), s())),
      (V = ae(
        o,
        ({ get: e }) => {
          let t = z.safeParse(
              e(w, `301381018`)?.get(`supportedProjectScopedConnectors`, R),
            ),
            n = t.success ? t.data : R,
            r = B.safeParse(e(w, `3365181325`)?.get(`old_to_new_mapping`, {}));
          return L.filter((e) => n.includes(e)).map((e) => {
            let t = I[e],
              n = u()
                .min(1)
                .safeParse(r.success ? r.data[t.connectorId] : void 0).data;
            return {
              ...t,
              type: e,
              connectorIds:
                n && n !== t.connectorId ? [t.connectorId, n] : [t.connectorId],
            };
          });
        },
        { isEqual: F.default },
      )),
      (H = g(
        o,
        (e, { get: t }) => {
          let { data: n, isError: r } = t(E, e),
            i =
              t(be).status === `allowed` &&
              n != null &&
              n.gizmo.gizmo_snorlax_type == null;
          return {
            eligible: i,
            canWrite:
              i && !r && n?.gizmo.current_user_permission?.can_write === !0,
            isShared: n != null && j(n),
          };
        },
        { isEqual: F.default },
      )),
      (U = g(
        o,
        (e, { get: t }) => {
          let n = t(E, e),
            r = t(we, e),
            i =
              n.data?.project_connector_scope_limits?.max_connector_scope_limit,
            a = r.data?.filter((e) => e.connector_type !== `website`).length;
          return {
            isPending: n.isPending || r.isPending,
            isError: n.isError || r.isError,
            reached: i != null && a != null && a >= i,
            limit: i,
            count: a,
          };
        },
        { isEqual: F.default },
      )));
  }))();
}
async function Te(
  e,
  { projectId: t, connectorScope: n, accountId: i, trigger: o },
) {
  let s = e.get(S);
  if (e.get(x) !== i)
    throw new DOMException(`The project account changed`, `AbortError`);
  let c = performance.now(),
    l = Date.now(),
    u = { accountId: i, projectId: t };
  e.set(N, u, (e) => new Map(e).set(n.scope_id, l));
  let d = () => {
    let t = e.get(N, u);
    if (t.get(n.scope_id) === l) {
      let r = new Map(t);
      (r.delete(n.scope_id), e.set(N, u, r));
    }
  };
  r(e, Ce, { projectId: t, connectorType: n.connector_type });
  try {
    await a.safePost(
      `/projects/{project_id}/connector_scopes/{scope_id}/sync`,
      {
        additionalHeaders: { "ChatGPT-Account-ID": i },
        parameters: { path: { project_id: t, scope_id: n.scope_id } },
      },
    );
  } catch (a) {
    if ((d(), e.get(x) !== i || e.get(S) !== s)) throw a;
    let l;
    throw (
      a instanceof Error ? (l = a.name) : typeof a == `string` && (l = a),
      r(e, Se, { projectId: t, errorType: l }),
      K(e, {
        operation: `sync`,
        result: `failed`,
        connectorType: n.connector_type,
        startedAt: c,
        syncTrigger: o,
        scopeType: n.scope_type,
      }),
      a
    );
  }
  (setTimeout(d, 2e4),
    e.get(x) === i &&
      e.get(S) === s &&
      (r(e, M, {
        projectId: t,
        connectorType: n.connector_type,
        userE2eLatencyMs: pe(Math.round(performance.now() - c)),
      }),
      K(e, {
        operation: `sync`,
        result: `succeeded`,
        connectorType: n.connector_type,
        startedAt: c,
        syncTrigger: o,
        scopeType: n.scope_type,
      })));
}
async function Ee(e, t, n) {
  let r = [
    [`chatgpt-project-connector-scopes`, t, `all`, n],
    [`chatgpt-project-connector-scopes`, t],
  ];
  (await Promise.all(
    r.map((t) => e.queryClient.cancelQueries({ queryKey: t, exact: !0 })),
  ),
    await Promise.all(
      r.map((t) =>
        e.queryClient.invalidateQueries({
          queryKey: t,
          exact: !0,
          refetchType: e.get(x) === n ? `active` : `none`,
        }),
      ),
    ));
}
function G(e) {
  let t = e?.trim();
  if (t && /^https?:\/\//i.test(t))
    try {
      let e = new URL(t);
      return e.protocol === `https:` || e.protocol === `http:`
        ? e.toString()
        : void 0;
    } catch {
      return;
    }
}
function K(
  e,
  {
    operation: t,
    result: n,
    connectorType: r,
    startedAt: i,
    syncTrigger: a,
    scopeType: o,
  },
) {
  let s = e.get(me),
    c = { operation: t, result: n, connector_type: r };
  (s.count(`projects`, `connector_scope_operation`, c),
    s.hist(
      `projects`,
      `connector_scope_operation_duration_ms`,
      c,
      Math.max(0, Math.round(performance.now() - i)),
    ),
    fe.debug(`Project connector scope operation`, {
      safe: {
        operation: t,
        result: n,
        connectorType: r,
        scopeType: o,
        syncTrigger: a,
      },
    }));
}
var q;
function J() {
  return (J = e(() => {
    (D(),
      he(),
      b(),
      _e(),
      C(),
      le(),
      p(),
      ne(),
      de(),
      k(),
      T(),
      c(),
      P(),
      (q = g(
        o,
        ({ projectId: e, connectorType: t }, { get: r }) =>
          t === `google_drive` && j(r(E, e).data) && !r(n, `2821958399`),
      )));
  }))();
}
function De(e) {
  "use forget";
  let t = (0, Y.c)(5),
    { isDragActive: n } = e,
    r = n !== void 0 && n ? `text-ring` : `text-border-strong`,
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = l(`pointer-events-none absolute inset-0 size-full`, r)),
      (t[0] = r),
      (t[1] = i));
  let a;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, X.jsx)(`rect`, {
        x: `1`,
        y: `1`,
        width: `calc(100% - 2px)`,
        height: `calc(100% - 2px)`,
        rx: `15`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1`,
        strokeDasharray: `7 6.3`,
      })),
      (t[2] = a))
    : (a = t[2]);
  let o;
  return (
    t[3] === i
      ? (o = t[4])
      : ((o = (0, X.jsx)(`svg`, {
          className: i,
          "aria-hidden": !0,
          focusable: `false`,
          children: a,
        })),
        (t[3] = i),
        (t[4] = o)),
    o
  );
}
var Y, X;
function Z() {
  return (Z = e(() => {
    ((Y = ve()), _(), (X = y()));
  }))();
}
function Oe({ scope: e, files: t, fileCount: n, project: r, upload: i }) {
  let a = r.project_file_limits?.max_file_limit,
    o = a == null ? t.length : Math.max(0, a - n),
    s = t[o];
  return (
    s != null &&
      (i?.filesRejected(),
      e.get(v).warning(
        (0, Q.jsx)(h, {
          id: `chatgptProjectHome.sources.partialUploadLimitWarning`,
          defaultMessage: `Maximum file limit reached: Couldn't add {firstRejectedFileName}{remainingRejectedCount, plural, =0 {} one { and # other} other { and # others}}`,
          description: `Warning after a project source selection exceeds the remaining file slots. Files that fit are added; firstRejectedFileName is the first skipped filename and remainingRejectedCount is the number of additional skipped files.`,
          values: {
            firstRejectedFileName: s.name,
            remainingRejectedCount: t.length - o - 1,
          },
        }),
      )),
    t.slice(0, o)
  );
}
function ke(e) {
  e.get(v).danger(
    (0, Q.jsx)(h, {
      id: `chatgptConversations.projectHome.addSourcesDialog.fileTooLarge`,
      defaultMessage: `Files must be {maxSizeMb, number} MB or smaller`,
      description: `Error toast when files selected or dropped into a ChatGPT project exceed the upload size limit. Valid files from the same selection are still added. maxSizeMb is the maximum size of each file in megabytes.`,
      values: { maxSizeMb: O / 1048576 },
    }),
    {
      errorAnalytics: {
        toastId: `chatgptConversations.projectHome.addSourcesDialog.fileTooLarge`,
      },
    },
  );
}
var Q;
function $() {
  return ($ = e(() => {
    (te(), se(), A(), (Q = y()));
  }))();
}
export {
  Z as a,
  K as c,
  Te as d,
  W as f,
  V as h,
  De as i,
  q as l,
  U as m,
  $ as n,
  G as o,
  H as p,
  ke as r,
  J as s,
  Oe as t,
  Ee as u,
};
//# sourceMappingURL=source-file-selection-95a17d2506c5.js.map
