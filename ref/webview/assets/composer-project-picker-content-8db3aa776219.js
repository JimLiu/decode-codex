import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BC as t,
  Cot as n,
  FE as r,
  IE as i,
  LE as a,
  Nin as o,
  Oin as s,
  RE as c,
  Rin as l,
  Sot as u,
  VC as d,
  bot as f,
  cC as p,
  eln as m,
  f7t as h,
  nC as g,
  pC as _,
  rC as v,
  sfn as y,
  xot as b,
  y7t as x,
} from "./app-shared-122c56612a72.js";
import {
  BSn as S,
  Dq as ee,
  LSn as te,
  Oq as C,
  XM as w,
  YM as T,
  aht as E,
  hP as D,
  mP as O,
  rht as k,
  zSn as A,
} from "./app-initial-69cd8dbddec5.js";
import {
  Ft as j,
  Pt as M,
  Ul as N,
  Wl as P,
  ct as F,
  lt as I,
  st as L,
  ut as R,
} from "./app-primary-1a9a7a89414a.js";
function z(e) {
  let n = (0, U.c)(59),
    {
      cloudProjectsEnabled: i,
      workCloudOnly: s,
      isPending: c,
      workspaceProjectOptions: d,
      projectId: m,
      searchQuery: h,
      onSearchQueryChange: _,
      onCreateProject: v,
      onProjectChange: y,
      onSelectProject: b,
      onSelectWorkspaceProject: S,
      onClose: C,
    } = e,
    w = l(),
    E;
  n[0] === i ? (E = n[1]) : ((E = { enabled: i }), (n[0] = i), (n[1] = E));
  let { isError: D, isLoading: O, projects: M } = x(k, E),
    P,
    F,
    R,
    z,
    G;
  if (
    n[2] !== D ||
    n[3] !== O ||
    n[4] !== i ||
    n[5] !== w ||
    n[6] !== c ||
    n[7] !== M ||
    n[8] !== b ||
    n[9] !== m ||
    n[10] !== h ||
    n[11] !== s ||
    n[12] !== d
  ) {
    let e = i ? M : [],
      l;
    (n[18] !== h || n[19] !== d
      ? ((l = d == null ? void 0 : j(d.projects, h, H)),
        (n[18] = h),
        (n[19] = d),
        (n[20] = l))
      : (l = n[20]),
      (R = l),
      (F = j(e, h, V)));
    let u;
    if (
      (n[21] === w
        ? (u = n[22])
        : ((u = w.formatMessage({
            id: `chatgptConversations.composer.projectSelector.clearProject`,
            defaultMessage: `Don't work in a project`,
            description: `Menu item in the composer project picker that clears the selected local or cloud project`,
          })),
          (n[21] = w),
          (n[22] = u)),
      (z = u),
      (P = null),
      i && O)
    ) {
      let e;
      (n[23] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, W.jsx)(p.Message, {
            children: (0, W.jsx)(o, {
              id: `chatgptConversations.composer.projectSelector.loading`,
              defaultMessage: `Loading projects…`,
              description: `Loading message for the cloud project section of the composer project picker`,
            }),
          })),
          (n[23] = e))
        : (e = n[23]),
        (P = e));
    } else if (i && D) {
      let e;
      (n[24] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, W.jsx)(p.Message, {
            tone: `error`,
            children: (0, W.jsx)(o, {
              id: `chatgptConversations.composer.projectSelector.error`,
              defaultMessage: `Projects couldn't be loaded`,
              description: `Error message for the cloud project section of the composer project picker`,
            }),
          })),
          (n[24] = e))
        : (e = n[24]),
        (P = e));
    }
    let g;
    (n[25] !== c || n[26] !== b || n[27] !== m || n[28] !== s
      ? ((g = (e) => {
          let n = e.gizmo.display.name.trim() || e.gizmo.id,
            i = e.gizmo.id === m,
            l = s && te(e) !== `open-default` ? T(A(e)) : void 0;
          return (0, W.jsx)(
            N.Item,
            {
              disabled: l != null,
              tooltipText: l == null ? void 0 : (0, W.jsx)(o, { ...l }),
              icon:
                i && c
                  ? (0, W.jsx)(r, { className: `icon-xs` })
                  : (0, W.jsx)(ee, {
                      className: `icon-xs`,
                      size: 16,
                      fallbackIcon: (0, W.jsx)(a, {
                        className: `shrink-0`,
                        "aria-hidden": !1,
                        asset: f,
                      }),
                      isRemoteProject: !1,
                      projectId: e.gizmo.id,
                    }),
              RightIcon: i ? t : void 0,
              value: e.gizmo.id,
              onSelect: () => {
                b(e.gizmo.id, n);
              },
              children: n,
            },
            e.gizmo.id,
          );
        }),
        (n[25] = c),
        (n[26] = b),
        (n[27] = m),
        (n[28] = s),
        (n[29] = g))
      : (g = n[29]),
      (G = F.map(g)),
      (n[2] = D),
      (n[3] = O),
      (n[4] = i),
      (n[5] = w),
      (n[6] = c),
      (n[7] = M),
      (n[8] = b),
      (n[9] = m),
      (n[10] = h),
      (n[11] = s),
      (n[12] = d),
      (n[13] = P),
      (n[14] = F),
      (n[15] = R),
      (n[16] = z),
      (n[17] = G));
  } else ((P = n[13]), (F = n[14]), (R = n[15]), (z = n[16]), (G = n[17]));
  let K = G,
    q = (R?.length ?? 0) + F.length > 0,
    J;
  n[30] !== C || n[31] !== v || n[32] !== h
    ? ((J =
        v != null && h.trim().length === 0
          ? (0, W.jsx)(N.Action, {
              leftIconAsset: u,
              onClick: () => {
                (v(), C());
              },
              children: (0, W.jsx)(o, {
                id: `chatgptConversations.composer.projectSelector.createProject`,
                defaultMessage: `New project`,
                description: `Menu item in the composer project picker that opens the project creation flow`,
              }),
            })
          : null),
      (n[30] = C),
      (n[31] = v),
      (n[32] = h),
      (n[33] = J))
    : (J = n[33]);
  let Y;
  n[34] !== R || n[35] !== S || n[36] !== m || n[37] !== d
    ? ((Y =
        d == null
          ? null
          : (0, W.jsx)(L, {
              groups: R ?? [],
              selectedProjectIds: m == null ? [] : [m],
              getProjectDetails: B,
              getProjectTooltipText: ne,
              onSelectProject: (e) => {
                (d.onSelectProject(e), S());
              },
            })),
      (n[34] = R),
      (n[35] = S),
      (n[36] = m),
      (n[37] = d),
      (n[38] = Y))
    : (Y = n[38]);
  let X;
  n[39] !== K || n[40] !== Y
    ? ((X = (0, W.jsxs)(W.Fragment, { children: [K, Y] })),
      (n[39] = K),
      (n[40] = Y),
      (n[41] = X))
    : (X = n[41]);
  let Z;
  n[42] !== C || n[43] !== y || n[44] !== m || n[45] !== z
    ? ((Z =
        m == null
          ? null
          : (0, W.jsx)(N.Action, {
              LeftIcon: g,
              onClick: () => {
                (y(null, null), C());
              },
              children: z,
            })),
      (n[42] = C),
      (n[43] = y),
      (n[44] = m),
      (n[45] = z),
      (n[46] = Z))
    : (Z = n[46]);
  let Q;
  n[47] !== h || n[48] !== d
    ? ((Q =
        d == null && h.trim().length === 0
          ? (0, W.jsx)(o, {
              id: `chatgptConversations.composer.projectSelector.empty`,
              defaultMessage: `No projects`,
              description: `Empty message for the cloud project section of the composer project picker`,
            })
          : void 0),
      (n[47] = h),
      (n[48] = d),
      (n[49] = Q))
    : (Q = n[49]);
  let $;
  return (
    n[50] !== P ||
    n[51] !== _ ||
    n[52] !== h ||
    n[53] !== q ||
    n[54] !== J ||
    n[55] !== X ||
    n[56] !== Z ||
    n[57] !== Q
      ? (($ = (0, W.jsx)(I, {
          searchQuery: h,
          onSearchQueryChange: _,
          hasProjectItems: q,
          headerItems: J,
          projectItems: X,
          status: P,
          footerItems: Z,
          emptyMessage: Q,
        })),
        (n[50] = P),
        (n[51] = _),
        (n[52] = h),
        (n[53] = q),
        (n[54] = J),
        (n[55] = X),
        (n[56] = Z),
        (n[57] = Q),
        (n[58] = $))
      : ($ = n[58]),
    $
  );
}
function ne(e) {
  return e.projectKind === `remote` ? e.path : void 0;
}
function B(e) {
  return e.projectKind === `remote`
    ? (0, W.jsx)(`span`, {
        className: `truncate text-sm text-codex-description`,
        children: e.hostDisplayName,
      })
    : (0, W.jsx)(O, {
        "aria-hidden": !0,
        className: `icon-xs shrink-0 text-tertiary opacity-0 group-hover:opacity-100`,
      });
}
function V(e) {
  return [e.gizmo.display.name.trim() || e.gizmo.id, e.gizmo.id];
}
function H(e) {
  return [e.label, e.gitRepos[0]?.rootFolder, e.path, e.hostDisplayName];
}
var U, W;
function G() {
  return (G = e(() => {
    ((U = y()),
      n(),
      b(),
      h(),
      s(),
      P(),
      _(),
      c(),
      i(),
      d(),
      D(),
      v(),
      C(),
      R(),
      M(),
      F(),
      S(),
      E(),
      w(),
      (W = m()));
  }))();
}
G();
export { z as ComposerProjectPickerContent };
//# sourceMappingURL=composer-project-picker-content-8db3aa776219.js.map
