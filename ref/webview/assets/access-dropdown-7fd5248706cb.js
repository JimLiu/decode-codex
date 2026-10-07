import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import { BR as a, zR as o } from "./app-initial-69cd8dbddec5.js";
import { n as s } from "./modal-footer-c48180e4f58a.js";
function c() {
  return (c = e(() => {
    s();
  }))();
}
function l(e, t) {
  return t ?? (e ? `editor` : `viewer`);
}
function u() {
  return (u = e(() => {}))();
}
function d(e) {
  let n = (0, p.c)(15),
    {
      disabled: r,
      options: i,
      restrictedLabel: a,
      value: s,
      workspaceName: c,
      onChange: l,
    } = e,
    u = r !== void 0 && r,
    d;
  if (n[0] !== i || n[1] !== c) {
    let e;
    (n[3] === c
      ? (e = n[4])
      : ((e = (e) => {
          let n;
          return (
            e.mode === `restricted`
              ? (n = (0, m.jsx)(t, {
                  id: `librarySharing.link.collaboratorsDescription`,
                  defaultMessage: `People who already have access can use this link`,
                  description: `Explanation of the Collaborators only option in the sharing link-access menu; existing access includes direct invitations and access inherited from a parent, group, or workspace`,
                }))
              : e.mode === `workspace` &&
                (n =
                  c == null
                    ? (0, m.jsx)(t, {
                        id: `librarySharing.link.unnamedWorkspaceDescription`,
                        defaultMessage: `Anyone in this workspace with the link`,
                        description: `Explanation of workspace-wide link access when the current workspace's display name is unavailable`,
                      })
                    : (0, m.jsx)(t, {
                        id: `librarySharing.link.workspaceDescription`,
                        defaultMessage: `Anyone at {workspaceName} with the link`,
                        description: `Explanation of workspace-wide link access in the Library share menu; workspaceName is the current workspace's display name`,
                        values: { workspaceName: c },
                      })),
            { ...e, description: n }
          );
        }),
        (n[3] = c),
        (n[4] = e)),
      (d = i.map(e)),
      (n[0] = i),
      (n[1] = c),
      (n[2] = d));
  } else d = n[2];
  let h;
  n[5] !== i || n[6] !== a || n[7] !== c
    ? ((h = (e) => {
        let t = i.find((t) => t.value === e);
        return t == null
          ? null
          : (0, m.jsx)(f, {
              mode: t.mode,
              restrictedLabel: a,
              workspaceName: c,
            });
      }),
      (n[5] = i),
      (n[6] = a),
      (n[7] = c),
      (n[8] = h))
    : (h = n[8]);
  let g;
  return (
    n[9] !== u || n[10] !== l || n[11] !== d || n[12] !== h || n[13] !== s
      ? ((g = (0, m.jsx)(o, {
          disabled: u,
          iconVariant: `thumbnail`,
          options: d,
          value: s,
          renderLabel: h,
          onChange: l,
        })),
        (n[9] = u),
        (n[10] = l),
        (n[11] = d),
        (n[12] = h),
        (n[13] = s),
        (n[14] = g))
      : (g = n[14]),
    g
  );
}
function f(e) {
  let n = (0, p.c)(9),
    { mode: r, restrictedLabel: i, workspaceName: a } = e;
  switch (r) {
    case `workspace`: {
      let e;
      n[0] === a
        ? (e = n[1])
        : ((e =
            a ??
            (0, m.jsx)(t, {
              id: `librarySharing.workspace`,
              defaultMessage: `Workspace`,
              description: `Fallback current workspace name in the Library link-access menu`,
            })),
          (n[0] = a),
          (n[1] = e));
      let r;
      return (
        n[2] === e
          ? (r = n[3])
          : ((r = (0, m.jsx)(m.Fragment, { children: e })),
            (n[2] = e),
            (n[3] = r)),
        r
      );
    }
    case `link`: {
      let e;
      return (
        n[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, m.jsx)(t, {
              id: `codex.space.shareDialog.accessLink`,
              defaultMessage: `Anyone with the link`,
              description: `General-access setting that allows anyone with the Space link to access it, shown only when the server explicitly permits link sharing`,
            })),
            (n[4] = e))
          : (e = n[4]),
        e
      );
    }
    case `restricted`: {
      let e;
      n[5] === i
        ? (e = n[6])
        : ((e =
            i ??
            (0, m.jsx)(t, {
              id: `librarySharing.link.collaborators`,
              defaultMessage: `Collaborators only`,
              description: `Library share dialog link-access option restricting a file or folder to people who already have access`,
            })),
          (n[5] = i),
          (n[6] = e));
      let r;
      return (
        n[7] === e
          ? (r = n[8])
          : ((r = (0, m.jsx)(m.Fragment, { children: e })),
            (n[7] = e),
            (n[8] = r)),
        r
      );
    }
  }
}
var p, m;
function h() {
  return (h = e(() => {
    ((p = i()), n(), a(), (m = r()));
  }))();
}
export { u as a, l as i, f as n, c as o, h as r, d as t };
//# sourceMappingURL=access-dropdown-7fd5248706cb.js.map
