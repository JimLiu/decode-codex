import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  $Wt as n,
  $k as r,
  BG as i,
  C5t as a,
  DOt as o,
  EJt as s,
  EOt as c,
  Ein as l,
  GJt as u,
  GS as ee,
  Hcn as d,
  KJt as f,
  KS as p,
  M$t as m,
  ME as h,
  MKt as g,
  Nin as _,
  Oin as v,
  PE as y,
  QT as b,
  QWt as x,
  Rin as te,
  SOt as ne,
  UPt as re,
  US as ie,
  UTt as ae,
  Ucn as oe,
  VG as se,
  WS as ce,
  XQt as le,
  XT as S,
  Y1t as ue,
  YPt as de,
  YS as fe,
  ZRt as pe,
  ZS as me,
  cdn as he,
  cfn as C,
  eA as ge,
  eC as _e,
  eEt as ve,
  eln as w,
  f7t as ye,
  gtt as T,
  hEt as be,
  hOt as xe,
  lPt as Se,
  lXt as Ce,
  ldn as we,
  m7t as Te,
  mEt as Ee,
  nGt as De,
  ndn as Oe,
  nzt as ke,
  oV as Ae,
  p4t as je,
  qQt as Me,
  sXt as Ne,
  sfn as E,
  tC as Pe,
  tEt as Fe,
  tGt as Ie,
  tdn as D,
  uPt as Le,
  uXt as Re,
  vOt as ze,
  vYt as O,
  vtt as k,
  w8 as Be,
  wJt as Ve,
  y7t as He,
  yOt as Ue,
} from "./app-shared-122c56612a72.js";
import {
  CXt as A,
  Cpn as We,
  Gsn as j,
  Hnn as M,
  Isn as N,
  Jsn as Ge,
  Ksn as Ke,
  M3 as qe,
  MJt as P,
  NJt as Je,
  Psn as Ye,
  SXt as Xe,
  Spn as Ze,
  XXt as Qe,
  YXt as $e,
  a_n as et,
  at as tt,
  b8t as nt,
  bpn as rt,
  it,
  j3 as F,
  o_n as at,
  qsn as ot,
  x8t as st,
  xpn as ct,
  ypn as I,
} from "./app-initial-69cd8dbddec5.js";
import {
  _y as L,
  eg as lt,
  gy as ut,
  tg as dt,
} from "./app-primary-1a9a7a89414a.js";
import { n as ft, t as R } from "./enroll-new-project-5c09237a45b5.js";
import {
  n as pt,
  r as z,
  t as mt,
} from "./project-device-picker-7395299b7137.js";
function ht({
  hasConnectedRemoteConnections: e,
  isRemoteProjectPathReady: t,
  selectedConnection: n,
}) {
  return e
    ? n == null
      ? { kind: `selected-remote-unavailable` }
      : t
        ? null
        : { kind: `path-not-ready` }
    : { kind: `no-connected-remote` };
}
function gt({ submitBlocker: e }) {
  if (e != null)
    switch (e.kind) {
      case `no-connected-remote`:
        return {
          message: l({
            id: `projectSetupDialog.noConnectedRemotes`,
            defaultMessage: `No remote hosts are connected right now.`,
            description: `Message shown in the remote project setup dialog when no remote hosts are connected`,
          }),
        };
      case `selected-remote-unavailable`:
        return {
          message: l({
            id: `projectSetupDialog.selectedRemoteUnavailable`,
            defaultMessage: `Choose a connected remote host to continue.`,
            description: `Message shown when the selected remote host is no longer available for project setup`,
          }),
        };
      case `path-not-ready`:
        return null;
    }
  return null;
}
function B() {
  return (B = e(() => {
    v();
  }))();
}
function _t(e) {
  let t = (0, V.c)(21),
    {
      devicePicker: n,
      hostId: r,
      path: i,
      defaultPath: a,
      onPathChange: o,
      disabled: s,
      isConnected: c,
      errorId: l,
    } = e,
    u = te(),
    [d, f] = (0, vt.useState)(!1),
    [m, g] = (0, vt.useState)(null),
    v = m ?? a,
    y;
  t[0] !== n ||
  t[1] !== s ||
  t[2] !== l ||
  t[3] !== u ||
  t[4] !== c ||
  t[5] !== o ||
  t[6] !== i
    ? ((y = (0, H.jsx)(`div`, {
        className: `divide-y divide-border overflow-hidden rounded-lg border border-default bg-primary-soft`,
        children: i
          ? (0, H.jsxs)(`div`, {
              className: `flex h-12 min-w-0 items-center gap-2 px-3 text-sm`,
              children: [
                (0, H.jsx)(Be, { className: `text-secondary` }),
                (0, H.jsx)(S, {
                  tooltipContent: i,
                  children: (0, H.jsx)(`button`, {
                    type: `button`,
                    className: `min-w-0 flex-1 cursor-interaction truncate text-start`,
                    disabled: s || !c,
                    "aria-describedby": l,
                    onClick: () => {
                      (g(i), f(!0));
                    },
                    children: Ve(i) || i,
                  }),
                }),
                (0, H.jsx)(h, {
                  color: `ghost`,
                  size: `icon`,
                  type: `button`,
                  disabled: s,
                  "aria-label": u.formatMessage({
                    id: `projectSetup.remoteSource.remove`,
                    defaultMessage: `Remove folder`,
                    description: `Removes the chosen folder from the new remote project`,
                  }),
                  onClick: () => o(null),
                  children: (0, H.jsx)(T, {}),
                }),
              ],
            })
          : (0, H.jsx)(pt, {
              disabled: s || !c,
              onAdd: () => {
                (g(null), f(!0));
              },
              children: n,
            }),
      })),
      (t[0] = n),
      (t[1] = s),
      (t[2] = l),
      (t[3] = u),
      (t[4] = c),
      (t[5] = o),
      (t[6] = i),
      (t[7] = y))
    : (y = t[7]);
  let b;
  t[8] !== s ||
  t[9] !== m ||
  t[10] !== l ||
  t[11] !== r ||
  t[12] !== c ||
  t[13] !== d ||
  t[14] !== o ||
  t[15] !== i ||
  t[16] !== v
    ? ((b =
        d && r != null
          ? (0, H.jsx)(me, {
              open: !0,
              onOpenChange: f,
              children: (0, H.jsxs)(ie, {
                as: `form`,
                onSubmit: (e) => {
                  (e.preventDefault(),
                    e.stopPropagation(),
                    !s &&
                      c &&
                      v != null &&
                      je(v.trim()) &&
                      (o(v.trim()), f(!1)));
                },
                children: [
                  (0, H.jsx)(p, {
                    children: (0, H.jsx)(ee, {
                      title: (0, H.jsx)(_e, {
                        className: `contents`,
                        children: (0, H.jsx)(_, {
                          id: `projectSetup.remoteSource.choose`,
                          defaultMessage: `Choose a source folder`,
                          description: `Title of the remote source folder picker opened from project creation`,
                        }),
                      }),
                    }),
                  }),
                  (0, H.jsx)(p, {
                    children: (0, H.jsx)(it, {
                      hostId: r,
                      initialDirectoryPath: i,
                      selectedPath: m,
                      inputDescriptionId: l,
                      inputInvalid: l != null,
                      setSelectedPath: g,
                      disabled: s || !c,
                    }),
                  }),
                  (0, H.jsx)(p, {
                    children: (0, H.jsxs)(ce, {
                      children: [
                        (0, H.jsx)(h, {
                          type: `button`,
                          color: `ghost`,
                          onClick: () => f(!1),
                          children: (0, H.jsx)(_, {
                            id: `projectSetup.remoteSource.cancel`,
                            defaultMessage: `Cancel`,
                            description: `Cancels choosing a remote project source folder`,
                          }),
                        }),
                        (0, H.jsx)(h, {
                          type: `submit`,
                          color: `primary`,
                          disabled: s || !c || v == null || !je(v.trim()),
                          children: (0, H.jsx)(_, {
                            id: `projectSetup.remoteSource.useFolder`,
                            defaultMessage: `Use folder`,
                            description: `Adds the selected remote folder to the project creation form`,
                          }),
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            })
          : null),
      (t[8] = s),
      (t[9] = m),
      (t[10] = l),
      (t[11] = r),
      (t[12] = c),
      (t[13] = d),
      (t[14] = o),
      (t[15] = i),
      (t[16] = v),
      (t[17] = b))
    : (b = t[17]);
  let x;
  return (
    t[18] !== y || t[19] !== b
      ? ((x = (0, H.jsxs)(H.Fragment, { children: [y, b] })),
        (t[18] = y),
        (t[19] = b),
        (t[20] = x))
      : (x = t[20]),
    x
  );
}
var V, vt, H;
function U() {
  return (U = e(() => {
    ((V = E()),
      O(),
      (vt = C()),
      v(),
      y(),
      Pe(),
      fe(),
      k(),
      b(),
      s(),
      z(),
      tt(),
      (H = w()));
  }))();
}
function W(e) {
  let i = (0, Ct.c)(97),
    {
      initialName: s,
      initialRequest: c,
      onSelectLocalDevice: l,
      onClose: d,
      onProjectCreated: f,
    } = e,
    g = s === void 0 ? `` : s,
    v = Te(u),
    y = He(ke),
    b = te(),
    ne = He(Je),
    { remoteConnections: re, selectedRemoteHostId: ae } = He(at),
    oe = He(ve),
    S = qe(re),
    { data: fe } = se(a.REMOTE_PROJECTS),
    { isLoading: pe } = se(a.PROJECT_APPEARANCES),
    he;
  i[0] !== S || i[1] !== ae || i[2] !== oe?.hostId
    ? ((he =
        S.find((e) => e.hostId === oe?.hostId)?.hostId ??
        S.find((e) => e.hostId === ae)?.hostId ??
        S[0]?.hostId ??
        null),
      (i[0] = S),
      (i[1] = ae),
      (i[2] = oe?.hostId),
      (i[3] = he))
    : (he = i[3]);
  let C = he,
    ge;
  i[4] !== S || i[5] !== c || i[6] !== C
    ? ((ge = () => {
        if (c == null)
          return {
            mode: `setup`,
            initialDirectoryPath: null,
            selectedHostId: `local`,
            setActive: !0,
          };
        if (c.type === `open-create-remote-project-modal`)
          return {
            mode: `setup`,
            initialDirectoryPath: null,
            selectedHostId: S.find((e) => e.hostId === c.hostId)?.hostId ?? C,
            setActive: c.setActive,
          };
        let e = c.host.trim(),
          t = c.hostId ?? S.find((t) => t.displayName === e)?.hostId ?? C;
        return c.mode === `pick`
          ? {
              mode: `choose-remote-folder`,
              host: e,
              initialDirectoryPath: c.initialPath?.trim() ?? null,
              selectedHostId: t,
            }
          : {
              mode: `setup`,
              initialDirectoryPath: c.initialPath?.trim() ?? null,
              selectedHostId: t,
              setActive: c.setActive,
            };
      }),
      (i[4] = S),
      (i[5] = c),
      (i[6] = C),
      (i[7] = ge))
    : (ge = i[7]);
  let [w, ye] = (0, G.useState)(ge),
    [T, Se] = (0, G.useState)(g),
    Ee;
  i[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ee = []), (i[8] = Ee))
    : (Ee = i[8]);
  let [E, Pe] = (0, G.useState)(Ee),
    [D, ze] = (0, G.useState)(null),
    O;
  i[9] === c
    ? (O = i[10])
    : ((O = () =>
        c?.type === `remote-workspace-root-requested`
          ? (c.initialPath?.trim() ?? null)
          : null),
      (i[9] = c),
      (i[10] = O));
  let [k, Be] = (0, G.useState)(O),
    [Ve, A] = (0, G.useState)(null),
    [j, M] = (0, G.useState)(null),
    [N, Ge] = (0, G.useState)(!1),
    P = (0, G.useRef)(null),
    Qe = k?.trim() ?? ``,
    et;
  i[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((et = () => {
        (Be(null), A(null), M(null));
      }),
      (i[11] = et))
    : (et = i[11]);
  let tt = et,
    nt = k != null && Qe.length > 0 ? Re(Qe) : null,
    { data: F } = o(`remote-workspace-directory-entries`, {
      params: {
        hostId: w?.selectedHostId ?? ``,
        directoryPath: nt,
        directoriesOnly: !0,
      },
      queryConfig: {
        enabled:
          w?.selectedHostId != null &&
          w.selectedHostId !== `local` &&
          k == null,
      },
    });
  if (ne != null) return null;
  let I = w.mode === `choose-remote-folder`,
    L = !I && w.selectedHostId === `local`,
    dt = S.length > 0,
    R = S.find((e) => e.hostId === w.selectedHostId) ?? null,
    z = R != null && ue(R) ? R : null,
    B = I && k == null && F != null ? Re(F.directoryPath) : nt,
    V = B == null ? null : Ce(B),
    vt = B != null && je(B),
    H = L
      ? null
      : ht({
          hasConnectedRemoteConnections: dt,
          isRemoteProjectPathReady: vt,
          selectedConnection: R,
        }),
    U = gt({ submitBlocker: H }),
    W = Ve?.hostId === w.selectedHostId && Ve.comparablePath === V ? Ve : null,
    q = N || H != null || (D != null && pe),
    Tt;
  i[12] === N
    ? (Tt = i[13])
    : ((Tt = (e) => {
        N || (Be(e), A(null), M(null));
      }),
      (i[12] = N),
      (i[13] = Tt));
  let Et = Tt,
    Dt;
  i[14] === d
    ? (Dt = i[15])
    : ((Dt = () => {
        d();
      }),
      (i[14] = d),
      (i[15] = Dt));
  let Ot = Dt,
    kt;
  i[16] !== Ot || i[17] !== I || i[18] !== N || i[19] !== v
    ? ((kt = () => {
        N || (I || rt({ scope: v }), Ot());
      }),
      (i[16] = Ot),
      (i[17] = I),
      (i[18] = N),
      (i[19] = v),
      (i[20] = kt))
    : (kt = i[20]);
  let J = kt,
    At;
  i[21] !== w ||
  i[22] !== I ||
  i[23] !== N ||
  i[24] !== T ||
  i[25] !== l ||
  i[26] !== v
    ? ((At = (e) => {
        if (!(N || e === w.selectedHostId)) {
          if (
            (I ||
              Ze({ scope: v, projectType: e === `local` ? `local` : `remote` }),
            e === `local` && l != null)
          ) {
            l(T);
            return;
          }
          (tt(), ye({ ...w, initialDirectoryPath: null, selectedHostId: e }));
        }
      }),
      (i[21] = w),
      (i[22] = I),
      (i[23] = N),
      (i[24] = T),
      (i[25] = l),
      (i[26] = v),
      (i[27] = At))
    : (At = i[27]);
  let jt = At,
    Mt = async () => {
      if (q) return;
      let e = ft(v);
      (Ge(!0),
        await (async () => {
          try {
            let t = await ot().createLocal({
              appearance: D,
              initializeDefaultWorkspaceGitRepository: !v.get(be),
              name: T.trim(),
              setActive: f == null,
              sources: E,
            });
            if (t == null) {
              requestAnimationFrame(() => {
                P.current?.focus();
              });
              return;
            }
            (st(v, Ae(t.projectId)),
              f == null
                ? Fe(v, t.projectId)
                : f({ type: `local`, projectId: m(t.projectId) }),
              We({ scope: v, projectType: `local`, projectId: t.projectId }),
              e?.(t.projectId),
              d());
          } catch (e) {
            (ct({ scope: v, projectType: `local`, error: e }),
              v.get(de).danger(
                b.formatMessage({
                  id: `projectSetup.createLocalProject.saveError`,
                  defaultMessage: `Failed to create project`,
                  description: `Toast shown when creating a local project fails`,
                }),
                {
                  errorAnalytics: {
                    toastId: `projectSetup.createLocalProject.saveError`,
                  },
                },
              ));
          }
        })().finally(() => Ge(!1)));
    },
    Nt = async (e) => {
      if (q) return;
      let t = w.selectedHostId;
      if (t == null || R == null || B == null || V == null) return;
      if (
        e != null &&
        (e.hostId !== t || e.path !== B || e.comparablePath !== V)
      ) {
        M(null);
        return;
      }
      let i = f == null && w.mode === `setup` && w.setActive === !0;
      await (async () => {
        try {
          (Ge(!0), A(null));
          let n = await bt(t, B, V),
            o = I ? fe : (xe(v.get, a.REMOTE_PROJECTS) ?? fe);
          if (!I) {
            let e = Ye(o, t, B);
            if (e != null) {
              A({
                comparablePath: V,
                conflictingProjectName: e.label,
                hostId: t,
                kind: `duplicate-project`,
                remoteName: R.displayName,
              });
              return;
            }
          }
          if (
            !n &&
            !I &&
            e == null &&
            r.workspaceFiles.createDirectory != null
          ) {
            M({
              comparablePath: V,
              hostId: t,
              path: B,
              remoteName: R.displayName,
            });
            return;
          }
          if (
            (!n &&
              e != null &&
              (await xt(e.hostId, e.path)) &&
              (n = await bt(t, B, V)),
            M(null),
            !n)
          ) {
            A({ comparablePath: V, hostId: t, kind: `verification` });
            return;
          }
          if (I) {
            (Oe.dispatchHostMessage({
              type: `workspace-root-option-picked`,
              root: B,
            }),
              Ot());
            return;
          }
          let s = {
              appearance: D,
              hostId: t,
              label: T.trim() || Ne(B),
              remotePath: B,
            },
            c;
          if (r.projects != null) {
            let e = await r.projects.createRemote(s);
            if (e == null) {
              requestAnimationFrame(() => {
                P.current?.focus();
              });
              return;
            }
            c = e;
          } else
            ((c = {
              id: m(crypto.randomUUID()),
              hostId: s.hostId,
              label: s.label,
              remotePath: s.remotePath,
            }),
              await Ue(v, a.REMOTE_PROJECTS, [c, ...(o ?? [])]),
              D != null &&
                (await Ue(
                  v,
                  a.PROJECT_APPEARANCES,
                  Me({
                    projectAppearances: le(xe(v.get, a.PROJECT_APPEARANCES)),
                    projectId: c.id,
                    appearance: D,
                  }),
                )),
              await Ke(v, [
                c.id,
                ...(xe(v.get, a.PROJECT_ORDER)?.filter((e) => e !== c.id) ??
                  []),
              ]));
          (st(v, Ae(c.id)),
            i &&
              (Fe(v, c.id),
              await Ue(v, a.SELECTED_PROJECT, {
                type: `remote`,
                projectId: m(c.id),
              })),
            z != null &&
              Le(y, {
                action:
                  x.CODEX_REMOTE_SSH_CONNECTION_ACTION_CREATE_REMOTE_PROJECT,
                result: De.CODEX_REMOTE_SSH_CONNECTION_RESULT_SUCCEEDED,
                source:
                  Ie.CODEX_REMOTE_SSH_CONNECTION_EVENT_SOURCE_PROJECT_SETUP,
                connection: z,
                setActiveRemoteProject: i,
              }),
            We({ scope: v, projectType: `remote`, projectId: c.id }),
            f?.({ type: `remote`, projectId: m(c.id) }),
            Ot());
        } catch (e) {
          let t = e;
          (M(null),
            I || ct({ scope: v, projectType: `remote`, error: t }),
            z != null &&
              Le(y, {
                action:
                  x.CODEX_REMOTE_SSH_CONNECTION_ACTION_CREATE_REMOTE_PROJECT,
                result: De.CODEX_REMOTE_SSH_CONNECTION_RESULT_FAILED,
                source:
                  Ie.CODEX_REMOTE_SSH_CONNECTION_EVENT_SOURCE_PROJECT_SETUP,
                connection: z,
                errorCategory:
                  n.CODEX_REMOTE_SSH_CONNECTION_ERROR_CATEGORY_UNKNOWN,
                setActiveRemoteProject: i,
              }),
            we.error(`[remote-connections/mapping] save_failed`, {
              safe: {},
              sensitive: {
                hostId: w.selectedHostId,
                remoteProjectPath: B,
                error: t,
              },
            }),
            v.get(de).danger(
              b.formatMessage({
                id: `projectSetupDialog.saveError`,
                defaultMessage: `Failed to save project`,
                description: `Toast shown when project setup fails`,
              }),
              { errorAnalytics: { toastId: `projectSetupDialog.saveError` } },
            ));
        }
      })().finally(() => {
        (Ge(!1),
          e != null &&
            requestAnimationFrame(() => {
              P.current?.focus();
            }));
      });
    },
    Pt = (e) => {
      (e.preventDefault(), L ? Mt() : Nt(null));
    },
    Y = L ? E.length > 0 : Qe.length > 0,
    Ft = !I && Y,
    It;
  i[28] !== w.selectedHostId ||
  i[29] !== jt ||
  i[30] !== I ||
  i[31] !== N ||
  i[32] !== Ft
    ? ((It = (0, K.jsx)(mt, {
        disabled: N,
        readOnly: Ft,
        selectedHostId: w.selectedHostId,
        onSelect: jt,
        remoteOnly: I,
      })),
      (i[28] = w.selectedHostId),
      (i[29] = jt),
      (i[30] = I),
      (i[31] = N),
      (i[32] = Ft),
      (i[33] = It))
    : (It = i[33]);
  let X = It,
    Lt;
  i[34] === I
    ? (Lt = i[35])
    : ((Lt = I
        ? (0, K.jsx)(_, {
            id: `workspaceRootDialog.title.pick`,
            defaultMessage: `Choose folder path`,
            description: `Title for the remote workspace path dialog when selecting a workspace`,
          })
        : (0, K.jsx)(_, {
            id: `projectSetup.createProject.title`,
            defaultMessage: `Create project`,
            description: `Title for the project creation dialog for local and remote devices`,
          })),
      (i[34] = I),
      (i[35] = Lt));
  let Rt = Lt,
    zt = I
      ? (0, K.jsx)(_, {
          id: `workspaceRootDialog.description.pick`,
          defaultMessage: `Enter a folder path on {host} to use for this project.`,
          description: `Description for the remote workspace path dialog`,
          values: {
            host: (0, K.jsx)(`span`, {
              className: `font-medium text-default`,
              children:
                R?.displayName ??
                (w.mode === `choose-remote-folder` ? w.host : ``),
            }),
          },
        })
      : null,
    Bt = me,
    Z;
  i[36] === J
    ? (Z = i[37])
    : ((Z = (e) => {
        e || J();
      }),
      (i[36] = J),
      (i[37] = Z));
  let Vt = ie,
    Q;
  i[38] === Rt
    ? (Q = i[39])
    : ((Q = (0, K.jsx)(_e, { className: `contents`, children: Rt })),
      (i[38] = Rt),
      (i[39] = Q));
  let $;
  i[40] === zt
    ? ($ = i[41])
    : (($ =
        zt == null
          ? void 0
          : (0, K.jsx)(t, { className: `contents`, children: zt })),
      (i[40] = zt),
      (i[41] = $));
  let Ht;
  i[42] !== Q || i[43] !== $
    ? ((Ht = (0, K.jsx)(p, {
        children: (0, K.jsx)(ee, { title: Q, subtitle: $ }),
      })),
      (i[42] = Q),
      (i[43] = $),
      (i[44] = Ht))
    : (Ht = i[44]);
  let Ut =
      w.mode === `setup`
        ? (0, K.jsx)(p, {
            className: `gap-2`,
            children: (0, K.jsx)(Xe, {
              appearance: D,
              name: T,
              onAppearanceChange: (e) => {
                N || ze(e);
              },
              onNameChange: (e) => {
                N || Se(e);
              },
              projectName: T || (B == null ? `` : Ne(B)),
            }),
          })
        : null,
    Wt;
  i[45] !== W ||
  i[46] !== X ||
  i[47] !== w.initialDirectoryPath ||
  i[48] !== w.selectedHostId ||
  i[49] !== Et ||
  i[50] !== Y ||
  i[51] !== I ||
  i[52] !== L ||
  i[53] !== N ||
  i[54] !== E ||
  i[55] !== k ||
  i[56] !== R ||
  i[57] !== F?.directoryPath
    ? ((Wt = L
        ? (0, K.jsx)($e, {
            disabled: N,
            sources: E,
            setSources: Pe,
            deviceLabel: Y ? X : void 0,
            renderAddFolder: Y
              ? void 0
              : (e) => (0, K.jsx)(pt, { onAdd: e, children: X }),
          })
        : (0, K.jsxs)(p, {
            className: `gap-2`,
            children: [
              (0, K.jsxs)(`div`, {
                className: `flex items-center justify-between gap-2`,
                children: [
                  (0, K.jsx)(`span`, {
                    className: `shrink-0 text-sm font-medium text-default select-none`,
                    children: (0, K.jsx)(_, {
                      id: `projectSetup.createProject.sourceFolders`,
                      defaultMessage: `Source folders`,
                      description: `Label for project source folders on the selected device`,
                    }),
                  }),
                  !I && Y ? X : null,
                ],
              }),
              I
                ? (0, K.jsxs)(K.Fragment, {
                    children: [
                      X,
                      w.selectedHostId == null
                        ? null
                        : (0, K.jsx)(
                            it,
                            {
                              disabled: N,
                              hostId: w.selectedHostId,
                              initialDirectoryPath: w.initialDirectoryPath,
                              inputDescriptionId: W == null ? void 0 : wt,
                              inputInvalid: W != null,
                              selectedPath: k,
                              setSelectedPath: Et,
                            },
                            w.selectedHostId,
                          ),
                    ],
                  })
                : (0, K.jsx)(
                    _t,
                    {
                      hostId: w.selectedHostId,
                      path: k,
                      errorId: W == null ? void 0 : wt,
                      defaultPath: F?.directoryPath ?? null,
                      onPathChange: Et,
                      disabled: N,
                      isConnected: R != null,
                      devicePicker: X,
                    },
                    w.selectedHostId,
                  ),
              W == null
                ? null
                : (0, K.jsx)(`div`, {
                    id: wt,
                    role: `alert`,
                    children: (0, K.jsx)(St, {
                      Icon: lt,
                      tone: `danger`,
                      children:
                        W.kind === `verification`
                          ? (0, K.jsx)(_, {
                              id: `projectSetupDialog.pathVerificationFailed`,
                              defaultMessage: `We couldn’t verify this folder on the remote host. Check that it exists and try again`,
                              description: `Error shown after the app cannot verify a submitted remote folder path`,
                            })
                          : (0, K.jsx)(_, {
                              id: `projectSetupDialog.conflict.remoteProjectAlreadyMapped.standalone`,
                              defaultMessage: `This remote project on {remoteName} is already set up for {projectName}. Choose a different folder or remove that setup first.`,
                              description: `Error shown after submitting a remote project that is already set up for a different sidebar project on the same host`,
                              values: {
                                projectName: W.conflictingProjectName,
                                remoteName: W.remoteName,
                              },
                            }),
                    }),
                  }),
            ],
          })),
      (i[45] = W),
      (i[46] = X),
      (i[47] = w.initialDirectoryPath),
      (i[48] = w.selectedHostId),
      (i[49] = Et),
      (i[50] = Y),
      (i[51] = I),
      (i[52] = L),
      (i[53] = N),
      (i[54] = E),
      (i[55] = k),
      (i[56] = R),
      (i[57] = F?.directoryPath),
      (i[58] = Wt))
    : (Wt = i[58]);
  let Gt;
  i[59] === U
    ? (Gt = i[60])
    : ((Gt =
        U == null
          ? null
          : (0, K.jsx)(St, {
              Icon: ut,
              tone: `warning`,
              children: (0, K.jsx)(_, { ...U.message }),
            })),
      (i[59] = U),
      (i[60] = Gt));
  let Kt;
  i[61] === Gt
    ? (Kt = i[62])
    : ((Kt = (0, K.jsx)(`div`, { className: `min-h-5`, children: Gt })),
      (i[61] = Gt),
      (i[62] = Kt));
  let qt;
  i[63] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((qt = (0, K.jsx)(_, {
        id: `workspaceRootDialog.cancel`,
        defaultMessage: `Cancel`,
        description: `Cancel button label for the project setup dialog`,
      })),
      (i[63] = qt))
    : (qt = i[63]);
  let Jt;
  i[64] === J
    ? (Jt = i[65])
    : ((Jt = (0, K.jsx)(h, {
        color: `ghost`,
        onClick: J,
        type: `button`,
        children: qt,
      })),
      (i[64] = J),
      (i[65] = Jt));
  let Yt;
  i[66] === I
    ? (Yt = i[67])
    : ((Yt = I
        ? (0, K.jsx)(_, {
            id: `workspaceRootDialog.confirmPick`,
            defaultMessage: `Use folder`,
            description: `Confirm button label for selecting a remote workspace path`,
          })
        : (0, K.jsx)(_, {
            id: `projectSetup.createProject.submit`,
            defaultMessage: `Create project`,
            description: `Confirm button label for creating a local or remote project`,
          })),
      (i[66] = I),
      (i[67] = Yt));
  let Xt;
  i[68] !== q || i[69] !== N || i[70] !== Yt
    ? ((Xt = (0, K.jsx)(h, {
        ref: P,
        color: `primary`,
        type: `submit`,
        loading: N,
        disabled: q,
        children: Yt,
      })),
      (i[68] = q),
      (i[69] = N),
      (i[70] = Yt),
      (i[71] = Xt))
    : (Xt = i[71]);
  let Zt;
  i[72] !== Jt || i[73] !== Xt
    ? ((Zt = (0, K.jsxs)(ce, { children: [Jt, Xt] })),
      (i[72] = Jt),
      (i[73] = Xt),
      (i[74] = Zt))
    : (Zt = i[74]);
  let Qt;
  i[75] !== Kt || i[76] !== Zt
    ? ((Qt = (0, K.jsxs)(p, { children: [Kt, Zt] })),
      (i[75] = Kt),
      (i[76] = Zt),
      (i[77] = Qt))
    : (Qt = i[77]);
  let $t;
  i[78] !== N || i[79] !== Ht || i[80] !== Ut || i[81] !== Wt || i[82] !== Qt
    ? (($t = (0, K.jsxs)(`fieldset`, {
        className: `contents`,
        disabled: N,
        children: [Ht, Ut, Wt, Qt],
      })),
      (i[78] = N),
      (i[79] = Ht),
      (i[80] = Ut),
      (i[81] = Wt),
      (i[82] = Qt),
      (i[83] = $t))
    : ($t = i[83]);
  let en;
  i[84] !== Vt || i[85] !== Pt || i[86] !== $t
    ? ((en = (0, K.jsx)(Vt, { as: `form`, onSubmit: Pt, children: $t })),
      (i[84] = Vt),
      (i[85] = Pt),
      (i[86] = $t),
      (i[87] = en))
    : (en = i[87]);
  let tn;
  i[88] !== N || i[89] !== j || i[90] !== Nt
    ? ((tn =
        j == null
          ? null
          : (0, K.jsx)(yt, {
              isCreating: N,
              missingDirectory: j,
              onCancel: () => {
                M(null);
              },
              onCloseAutoFocus: () => {
                P.current?.focus();
              },
              onConfirm: () => {
                Nt(j);
              },
            })),
      (i[88] = N),
      (i[89] = j),
      (i[90] = Nt),
      (i[91] = tn))
    : (tn = i[91]);
  let nn;
  return (
    i[92] !== Bt || i[93] !== Z || i[94] !== en || i[95] !== tn
      ? ((nn = (0, K.jsxs)(Bt, {
          contentOverflow: `visible`,
          open: !0,
          onOpenChange: Z,
          children: [en, tn],
        })),
        (i[92] = Bt),
        (i[93] = Z),
        (i[94] = en),
        (i[95] = tn),
        (i[96] = nn))
      : (nn = i[96]),
    nn
  );
}
function yt(e) {
  let n = (0, Ct.c)(29),
    {
      isCreating: r,
      missingDirectory: i,
      onCancel: a,
      onCloseAutoFocus: o,
      onConfirm: s,
    } = e,
    c;
  n[0] === o
    ? (c = n[1])
    : ((c = {
        onCloseAutoFocus: (e) => {
          (e.preventDefault(), o());
        },
      }),
      (n[0] = o),
      (n[1] = c));
  let l;
  n[2] !== r || n[3] !== a
    ? ((l = (e) => {
        !e && !r && a();
      }),
      (n[2] = r),
      (n[3] = a),
      (n[4] = l))
    : (l = n[4]);
  let u;
  n[5] === s
    ? (u = n[6])
    : ((u = (e) => {
        (e.preventDefault(), s());
      }),
      (n[5] = s),
      (n[6] = u));
  let d;
  n[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, K.jsx)(_e, {
        className: `contents`,
        children: (0, K.jsx)(_, {
          id: `projectSetupDialog.createMissingRemoteFolderTitle`,
          defaultMessage: `Create missing folder?`,
          description: `Title for a confirmation dialog shown before creating a missing folder on a remote host`,
        }),
      })),
      (n[7] = d))
    : (d = n[7]);
  let f;
  n[8] !== i.path || n[9] !== i.remoteName
    ? ((f = (0, K.jsx)(p, {
        children: (0, K.jsx)(ee, {
          title: d,
          subtitle: (0, K.jsx)(t, {
            className: `contents`,
            children: (0, K.jsx)(_, {
              id: `projectSetupDialog.createMissingRemoteFolderDescription`,
              defaultMessage: `Create {path} on {remoteName} before adding the project?`,
              description: `Confirmation question shown before creating a missing folder on a remote host. The path is the folder path and the remote name identifies the remote host`,
              values: { path: i.path, remoteName: i.remoteName },
            }),
          }),
        }),
      })),
      (n[8] = i.path),
      (n[9] = i.remoteName),
      (n[10] = f))
    : (f = n[10]);
  let m;
  n[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, K.jsx)(_, {
        id: `projectSetupDialog.createMissingRemoteFolderCancel`,
        defaultMessage: `Cancel`,
        description: `Button label that cancels creating a missing folder on a remote host`,
      })),
      (n[11] = m))
    : (m = n[11]);
  let g;
  n[12] !== r || n[13] !== a
    ? ((g = (0, K.jsx)(h, {
        autoFocus: !0,
        color: `secondary`,
        disabled: r,
        type: `button`,
        onClick: a,
        children: m,
      })),
      (n[12] = r),
      (n[13] = a),
      (n[14] = g))
    : (g = n[14]);
  let v;
  n[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, K.jsx)(_, {
        id: `projectSetupDialog.createMissingRemoteFolderConfirm`,
        defaultMessage: `Create folder`,
        description: `Button label that confirms creating a missing folder on a remote host`,
      })),
      (n[15] = v))
    : (v = n[15]);
  let y;
  n[16] === r
    ? (y = n[17])
    : ((y = (0, K.jsx)(h, {
        color: `primary`,
        loading: r,
        type: `submit`,
        children: v,
      })),
      (n[16] = r),
      (n[17] = y));
  let b;
  n[18] !== g || n[19] !== y
    ? ((b = (0, K.jsx)(p, { children: (0, K.jsxs)(ce, { children: [g, y] }) })),
      (n[18] = g),
      (n[19] = y),
      (n[20] = b))
    : (b = n[20]);
  let x;
  n[21] !== b || n[22] !== u || n[23] !== f
    ? ((x = (0, K.jsxs)(ie, { as: `form`, onSubmit: u, children: [f, b] })),
      (n[21] = b),
      (n[22] = u),
      (n[23] = f),
      (n[24] = x))
    : (x = n[24]);
  let te;
  return (
    n[25] !== c || n[26] !== x || n[27] !== l
      ? ((te = (0, K.jsx)(me, {
          open: !0,
          contentProps: c,
          showDialogClose: !1,
          size: `compact`,
          onOpenChange: l,
          children: x,
        })),
        (n[25] = c),
        (n[26] = x),
        (n[27] = l),
        (n[28] = te))
      : (te = n[28]),
    te
  );
}
async function bt(e, t, n) {
  if (!je(t.trim())) return !1;
  try {
    let r = await ne(`remote-workspace-directory-entries`, {
      params: { hostId: e, directoryPath: t, directoriesOnly: !0 },
    });
    return Ce(r.directoryPath) === n;
  } catch {
    return !1;
  }
}
async function xt(e, t) {
  let n = r.workspaceFiles.createDirectory;
  if (n == null) return !1;
  try {
    return (await n({ hostId: e, path: t }), !0);
  } catch {
    return !1;
  }
}
function St(e) {
  let t = (0, Ct.c)(11),
    { children: n, Icon: r, tone: i } = e,
    a = i === `warning` ? `text-warning` : `text-danger`,
    o;
  t[0] === a
    ? (o = t[1])
    : ((o = d(`mt-1 flex items-start gap-1.5 text-sm leading-5`, a)),
      (t[0] = a),
      (t[1] = o));
  let s;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = d(`icon-xs mt-1 shrink-0`)), (t[2] = s))
    : (s = t[2]);
  let c;
  t[3] === r
    ? (c = t[4])
    : ((c = (0, K.jsx)(r, { className: s })), (t[3] = r), (t[4] = c));
  let l;
  t[5] === n
    ? (l = t[6])
    : ((l = (0, K.jsx)(`div`, { children: n })), (t[5] = n), (t[6] = l));
  let u;
  return (
    t[7] !== o || t[8] !== c || t[9] !== l
      ? ((u = (0, K.jsxs)(`div`, { className: o, children: [c, l] })),
        (t[7] = o),
        (t[8] = c),
        (t[9] = l),
        (t[10] = u))
      : (u = t[10]),
    u
  );
}
var Ct, G, K, wt;
function q() {
  return (q = e(() => {
    ((Ct = E()),
      g(),
      oe(),
      ye(),
      O(),
      (G = C()),
      v(),
      Se(),
      F(),
      y(),
      Pe(),
      fe(),
      re(),
      M(),
      ze(),
      i(),
      dt(),
      L(),
      D(),
      pe(),
      I(),
      A(),
      tt(),
      R(),
      j(),
      Ge(),
      P(),
      et(),
      N(),
      ge(),
      f(),
      ae(),
      Ee(),
      nt(),
      he(),
      c(),
      Qe(),
      B(),
      z(),
      U(),
      (K = w()),
      (wt = `remote-project-path-submit-error`));
  }))();
}
export { yt as n, q as r, W as t };
//# sourceMappingURL=create-project-dialog-ae7f8c6b2975.js.map
