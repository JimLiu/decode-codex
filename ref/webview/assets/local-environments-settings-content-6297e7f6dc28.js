import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ay as n,
  B5t as r,
  C5t as i,
  DOt as a,
  Din as o,
  Dit as s,
  EJt as c,
  EOt as l,
  Eit as u,
  Ey as d,
  FE as f,
  Fh as p,
  Fy as m,
  GJt as h,
  HMt as g,
  Hcn as _,
  IE as v,
  KJt as y,
  KNt as b,
  LE as x,
  M$t as ee,
  ME as S,
  MS as te,
  NS as ne,
  Nin as C,
  Ny as w,
  Oin as T,
  PE as re,
  Ph as ie,
  QT as ae,
  RE as oe,
  Rin as se,
  Rrt as ce,
  Ty as E,
  Ucn as D,
  WMt as le,
  XT as ue,
  Y5t as de,
  _7t as fe,
  _Ot as pe,
  cfn as O,
  d4t as k,
  d7t as me,
  eln as A,
  f7t as j,
  g1t as he,
  hlt as M,
  i7t as ge,
  kJt as N,
  l$t as P,
  l4t as _e,
  m7t as ve,
  mlt as ye,
  n7t as be,
  r7t as xe,
  sfn as F,
  vOt as I,
  vYt as L,
  wJt as Se,
  y7t as Ce,
  zrt as we,
} from "./app-shared-122c56612a72.js";
import {
  $Yt as R,
  $d as Te,
  Bsn as Ee,
  Fgt as De,
  GD as Oe,
  Jet as ke,
  Ket as Ae,
  O3 as je,
  Pgt as z,
  Sit as Me,
  Vsn as Ne,
  WD as Pe,
  XS as B,
  YWt as Fe,
  Yet as Ie,
  ZS as Le,
  ZYt as Re,
  aGt as ze,
  aO as Be,
  ef as Ve,
  eyn as He,
  git as Ue,
  iO as We,
  k3 as Ge,
  lw as Ke,
  nW as qe,
  pit as Je,
  rO as Ye,
  sO as V,
  tXt as Xe,
  tyn as Ze,
  uw as Qe,
  vsn as H,
  xit as $e,
  xsn as et,
  yit as tt,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as nt,
  t as U,
} from "./local-environment-workflow-messages-9c5a8278d544.js";
import {
  _ as rt,
  a as it,
  g as at,
  i as ot,
  l as st,
  n as ct,
  o as lt,
  r as ut,
  t as dt,
  u as W,
} from "./local-environment-editor-916e99452bd3.js";
import { n as ft, t as pt } from "./toolbar-breadcrumb-fa1d5e0274d8.js";
import { n as mt, t as G } from "./settings-row-disclosure-e498c3db5b64.js";
import { n as ht, t as gt } from "./settings-tabs-4f2f329f86b3.js";
function _t(e, t) {
  return t?.label ?? qe(e) ?? e;
}
function vt() {
  return (vt = e(() => {}))();
}
function yt() {
  let e = (0, q.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, J.jsx)(`div`, {
          className: `select-none`,
          children: (0, J.jsx)(C, {
            id: `settings.localEnvironments.workspaceSelect.descriptionWithLink`,
            defaultMessage: `Local environments tell ChatGPT how to set up worktrees for a project. <learnMore>Learn more</learnMore>`,
            description: `Explanatory text for local environments in Worktrees settings. Local environments configure project worktree setup on the user's machine. The learnMore tag links to the environments guide.`,
            values: { learnMore: K },
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function K(e) {
  return (0, J.jsx)(`a`, {
    className: `inline-flex items-center gap-1 text-base text-info`,
    href: Fe,
    target: `_blank`,
    rel: `noreferrer`,
    onClick: bt,
    children: e,
  });
}
function bt(e) {
  Ze({ event: e, href: Fe, initiator: `open_in_browser_bridge` });
}
var q, J;
function xt() {
  return (xt = e(() => {
    ((q = F()), T(), ze(), He(), (J = A()));
  }))();
}
function Y(e) {
  let t = (0, St.c)(29),
    { actions: n, lifecycle: r, scriptType: i } = e,
    a = se(),
    [o, s] = (0, Ct.useState)(`default`),
    c = r?.script ?? ``,
    l = o === "default" ? null : (r?.[o]?.script ?? ``),
    u = l === `` && c.length > 0,
    d = l == null || u ? c : l,
    f;
  t[0] !== c.length || t[1] !== r
    ? ((f = c.length > 0 || he.some((e) => !!r?.[e]?.script)),
      (t[0] = c.length),
      (t[1] = r),
      (t[2] = f))
    : (f = t[2]);
  let p = f,
    m = i === `setup`,
    h,
    g;
  t[3] === m
    ? ((h = t[4]), (g = t[5]))
    : ((h = m
        ? (0, X.jsx)(C, { ...W.setupScript })
        : (0, X.jsx)(C, { ...W.cleanupScript })),
      (g = m
        ? (0, X.jsx)(C, {
            id: `settings.localEnvironments.environment.setup.description`,
            defaultMessage: `This script runs on worktree creation`,
            description: `Description for environment setup script summary`,
          })
        : (0, X.jsx)(C, { ...W.cleanupDescription })),
      (t[3] = m),
      (t[4] = h),
      (t[5] = g));
  let _;
  t[6] !== n || t[7] !== h || t[8] !== g
    ? ((_ = (0, X.jsx)(B.Header, { title: h, subtitle: g, actions: n })),
      (t[6] = n),
      (t[7] = h),
      (t[8] = g),
      (t[9] = _))
    : (_ = t[9]);
  let v;
  t[10] !== p || t[11] !== a || t[12] !== o || t[13] !== m
    ? ((v = p
        ? (0, X.jsx)(it, {
            leadingOption: `default`,
            selectedId: o,
            onSelect: s,
            ariaLabel: m
              ? a.formatMessage(W.setupPlatformSelector)
              : a.formatMessage(W.cleanupPlatformSelector),
          })
        : null),
      (t[10] = p),
      (t[11] = a),
      (t[12] = o),
      (t[13] = m),
      (t[14] = v))
    : (v = t[14]);
  let y;
  t[15] !== o || t[16] !== u
    ? ((y =
        o !== "default" && u
          ? (0, X.jsx)(`p`, {
              className: `text-sm text-secondary`,
              children: (0, X.jsx)(C, {
                id: `settings.localEnvironments.environment.platformUsesDefault`,
                defaultMessage: `No platform override. Using the default script`,
                description: `Message shown when a platform uses the default local environment script`,
              }),
            })
          : null),
      (t[15] = o),
      (t[16] = u),
      (t[17] = y))
    : (y = t[17]);
  let b;
  t[18] !== p || t[19] !== d || t[20] !== o
    ? ((b =
        d.length > 0
          ? (0, X.jsx)(ie, {
              language: o === `win32` ? `text` : `bash`,
              content: d,
              shouldWrapCode: !0,
              codeContainerClassName: `max-h-56`,
            })
          : (0, X.jsx)(E, {
              variant: `secondary`,
              children: (0, X.jsx)(w, {
                label:
                  o === "default" || !p
                    ? (0, X.jsx)(C, {
                        id: `settings.localEnvironments.environment.script.empty`,
                        defaultMessage: `No script configured`,
                        description: `Empty state for a local environment script`,
                      })
                    : (0, X.jsx)(C, {
                        id: `settings.localEnvironments.environment.platformScript.empty`,
                        defaultMessage: `No script configured for this platform`,
                        description: `Empty state for a local environment platform script`,
                      }),
                control: null,
                size: `compact`,
              }),
            })),
      (t[18] = p),
      (t[19] = d),
      (t[20] = o),
      (t[21] = b))
    : (b = t[21]);
  let x;
  t[22] !== v || t[23] !== y || t[24] !== b
    ? ((x = (0, X.jsxs)(B.Content, {
        className: `gap-2`,
        children: [v, y, b],
      })),
      (t[22] = v),
      (t[23] = y),
      (t[24] = b),
      (t[25] = x))
    : (x = t[25]);
  let ee;
  return (
    t[26] !== _ || t[27] !== x
      ? ((ee = (0, X.jsxs)(B, { className: `gap-2`, children: [_, x] })),
        (t[26] = _),
        (t[27] = x),
        (t[28] = ee))
      : (ee = t[28]),
    ee
  );
}
var St, Ct, X;
function wt() {
  return (wt = e(() => {
    ((St = F()),
      L(),
      (Ct = O()),
      T(),
      p(),
      st(),
      lt(),
      Le(),
      m(),
      d(),
      (X = A()));
  }))();
}
function Tt(e) {
  let t = (0, Ot.c)(12),
    {
      configExists: n,
      initialEnvironment: r,
      hasParseError: i,
      hasReadError: a,
    } = e,
    o = r != null,
    s = r?.actions,
    c;
  t[0] !== n || t[1] !== i || t[2] !== o || t[3] !== a
    ? ((c =
        !o || i || a
          ? (0, Z.jsx)(B, {
              className: `gap-2`,
              children: (0, Z.jsxs)(B.Content, {
                children: [
                  n
                    ? null
                    : (0, Z.jsx)(E, {
                        children: (0, Z.jsx)(Te, {
                          layout: `settings-row`,
                          children: (0, Z.jsx)(C, {
                            id: `settings.localEnvironments.environment.empty`,
                            defaultMessage: `No local environment is configured for this project yet`,
                            description: `Empty state when no local environment is configured`,
                          }),
                        }),
                      }),
                  i
                    ? (0, Z.jsx)(`div`, {
                        className: `mt-2 text-sm text-danger`,
                        children: (0, Z.jsx)(C, { ...nt.parseError }),
                      })
                    : null,
                  a
                    ? (0, Z.jsx)(`div`, {
                        className: `mt-2 text-sm text-danger`,
                        children: (0, Z.jsx)(C, { ...nt.readError }),
                      })
                    : null,
                ],
              }),
            })
          : null),
      (t[0] = n),
      (t[1] = i),
      (t[2] = o),
      (t[3] = a),
      (t[4] = c))
    : (c = t[4]);
  let l;
  t[5] !== s || t[6] !== o || t[7] !== r
    ? ((l = o
        ? (0, Z.jsxs)(Z.Fragment, {
            children: [
              (0, Z.jsx)(Y, {
                actions: (0, Z.jsx)(ut, {}),
                lifecycle: r.setup,
                scriptType: `setup`,
              }),
              (0, Z.jsx)(Y, { lifecycle: r.cleanup, scriptType: `cleanup` }),
              (0, Z.jsxs)(B, {
                className: `gap-2`,
                children: [
                  (0, Z.jsx)(B.Header, {
                    title: (0, Z.jsx)(C, {
                      id: `settings.localEnvironments.environment.actionsLabel`,
                      defaultMessage: `Actions`,
                      description: `Label for actions count in local environment summary`,
                    }),
                    subtitle: (0, Z.jsx)(C, { ...W.actionsDescription }),
                  }),
                  (0, Z.jsx)(B.Content, {
                    children: (0, Z.jsx)(E, {
                      children:
                        s != null && s.length > 0
                          ? s.map(Et)
                          : (0, Z.jsx)(Te, {
                              layout: `settings-row`,
                              children: (0, Z.jsx)(C, { ...W.actionsEmpty }),
                            }),
                    }),
                  }),
                ],
              }),
            ],
          })
        : null),
      (t[5] = s),
      (t[6] = o),
      (t[7] = r),
      (t[8] = l))
    : (l = t[8]);
  let u;
  return (
    t[9] !== c || t[10] !== l
      ? ((u = (0, Z.jsxs)(Z.Fragment, { children: [c, l] })),
        (t[9] = c),
        (t[10] = l),
        (t[11] = u))
      : (u = t[11]),
    u
  );
}
function Et(e, t) {
  return (0, Z.jsx)(Dt, { action: e }, `${e.name}-${t}`);
}
function Dt(e) {
  let t = (0, Ot.c)(25),
    { action: n } = e,
    [r, i] = (0, kt.useState)(!1),
    a = (0, kt.useId)(),
    o;
  if (t[0] !== n.command) {
    let e;
    (t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = /\r?\n/), (t[2] = e))
      : (e = t[2]),
      (o = n.command.trimEnd().split(e)),
      (t[0] = n.command),
      (t[1] = o));
  } else o = t[1];
  let s = o,
    c = s.length > 1,
    l;
  t[3] !== n.command || t[4] !== c
    ? ((l = c
        ? (0, Z.jsx)(w, {
            label: null,
            control: (0, Z.jsx)(`code`, {
              className: `block w-full font-mono text-xs break-all whitespace-pre-wrap`,
              dir: `ltr`,
              children: n.command,
            }),
            variant: `nested`,
          })
        : null),
      (t[3] = n.command),
      (t[4] = c),
      (t[5] = l))
    : (l = t[5]);
  let u = c && r,
    d = n.icon ?? `tool`,
    f;
  t[6] === d
    ? (f = t[7])
    : ((f = (0, Z.jsx)(`span`, {
        className: `text-secondary`,
        children: (0, Z.jsx)(at, { icon: d }),
      })),
      (t[6] = d),
      (t[7] = f));
  let p;
  t[8] === s[0]
    ? (p = t[9])
    : ((p = (0, Z.jsx)(`code`, {
        className: `font-mono text-wrap break-all`,
        dir: `ltr`,
        children: s[0],
      })),
      (t[8] = s[0]),
      (t[9] = p));
  let m;
  t[10] !== n.name || t[11] !== a || t[12] !== r || t[13] !== c
    ? ((m = c
        ? (0, Z.jsxs)(S, {
            "aria-controls": a,
            "aria-expanded": r,
            color: `ghost`,
            size: `icon`,
            uniform: !0,
            onClick: () => {
              i(!r);
            },
            children: [
              (0, Z.jsx)(`span`, {
                className: `sr-only`,
                children: r
                  ? (0, Z.jsx)(C, {
                      id: `settings.localEnvironments.environment.action.hideCommand`,
                      defaultMessage: `Hide full command for {actionName}`,
                      description: `Accessible label for collapsing a local environment action command`,
                      values: { actionName: n.name },
                    })
                  : (0, Z.jsx)(C, {
                      id: `settings.localEnvironments.environment.action.showCommand`,
                      defaultMessage: `Show full command for {actionName}`,
                      description: `Accessible label for expanding a local environment action command`,
                      values: { actionName: n.name },
                    }),
              }),
              (0, Z.jsx)(te, {
                "aria-hidden": !0,
                className: _(
                  `icon-2xs shrink-0 text-tertiary transition-transform`,
                  r ? `rotate-0` : `-rotate-90`,
                ),
              }),
            ],
          })
        : null),
      (t[10] = n.name),
      (t[11] = a),
      (t[12] = r),
      (t[13] = c),
      (t[14] = m))
    : (m = t[14]);
  let h;
  t[15] !== n.name || t[16] !== f || t[17] !== p || t[18] !== m
    ? ((h = (0, Z.jsx)(w, {
        icon: f,
        label: n.name,
        description: p,
        control: m,
      })),
      (t[15] = n.name),
      (t[16] = f),
      (t[17] = p),
      (t[18] = m),
      (t[19] = h))
    : (h = t[19]);
  let g;
  return (
    t[20] !== a || t[21] !== l || t[22] !== u || t[23] !== h
      ? ((g = (0, Z.jsx)(G, {
          content: l,
          contentId: a,
          expanded: u,
          children: h,
        })),
        (t[20] = a),
        (t[21] = l),
        (t[22] = u),
        (t[23] = h),
        (t[24] = g))
      : (g = t[24]),
    g
  );
}
var Ot, kt, Z;
function At() {
  return (At = e(() => {
    ((Ot = F()),
      D(),
      (kt = O()),
      T(),
      re(),
      Ve(),
      ne(),
      rt(),
      wt(),
      st(),
      ot(),
      U(),
      Le(),
      m(),
      mt(),
      d(),
      (Z = A()));
  }))();
}
var jt;
function Mt() {
  return (Mt = e(() => {
    (T(),
      (jt = o({
        selectProject: {
          id: `settings.localEnvironments.workspaceSelect.title`,
          defaultMessage: `Select a project`,
          description: `Title for the workspace selection step`,
        },
        editEnvironment: {
          id: `settings.localEnvironments.environment.editAction`,
          defaultMessage: `Edit`,
          description: `Button label to edit a local environment`,
        },
        createEnvironment: {
          id: `settings.localEnvironments.environment.create`,
          defaultMessage: `Create local environment`,
          description: `Button label to create a local environment`,
        },
      })));
  }))();
}
function Nt(e) {
  let t = (0, zt.c)(17),
    {
      groups: n,
      hasError: r,
      hostId: i,
      isLoading: a,
      workspaceRoots: o,
      onAddWorkspace: s,
      onCreateEnvironment: c,
      onRetry: l,
      onSelectEnvironment: u,
    } = e,
    d;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, Q.jsx)(C, { ...jt.selectProject })), (t[0] = d))
    : (d = t[0]);
  let f;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Q.jsx)(C, {
        id: `settings.localEnvironments.workspace.add`,
        defaultMessage: `Add project`,
        description: `Button label to add a new workspace`,
      })),
      (t[1] = f))
    : (f = t[1]);
  let p;
  t[2] === s
    ? (p = t[3])
    : ((p = (0, Q.jsx)(B.Header, {
        title: d,
        actions: (0, Q.jsx)(S, {
          color: `secondary`,
          size: `toolbar`,
          onClick: s,
          children: f,
        }),
      })),
      (t[2] = s),
      (t[3] = p));
  let m;
  t[4] !== n ||
  t[5] !== r ||
  t[6] !== i ||
  t[7] !== a ||
  t[8] !== s ||
  t[9] !== c ||
  t[10] !== l ||
  t[11] !== u ||
  t[12] !== o
    ? ((m = (0, Q.jsx)(B.Content, {
        children: (0, Q.jsx)(`div`, {
          className: `flex flex-col gap-2`,
          children: (0, Q.jsx)(Pt, {
            groups: n,
            hasError: r,
            hostId: i,
            isLoading: a,
            workspaceRoots: o,
            onAddWorkspace: s,
            onCreateEnvironment: c,
            onRetry: l,
            onSelectEnvironment: u,
          }),
        }),
      })),
      (t[4] = n),
      (t[5] = r),
      (t[6] = i),
      (t[7] = a),
      (t[8] = s),
      (t[9] = c),
      (t[10] = l),
      (t[11] = u),
      (t[12] = o),
      (t[13] = m))
    : (m = t[13]);
  let h;
  return (
    t[14] !== p || t[15] !== m
      ? ((h = (0, Q.jsxs)(B, { children: [p, m] })),
        (t[14] = p),
        (t[15] = m),
        (t[16] = h))
      : (h = t[16]),
    h
  );
}
function Pt(e) {
  let t = (0, zt.c)(33),
    {
      groups: n,
      hasError: r,
      hostId: i,
      isLoading: a,
      workspaceRoots: o,
      onAddWorkspace: s,
      onCreateEnvironment: c,
      onRetry: l,
      onSelectEnvironment: u,
    } = e,
    d = se(),
    f,
    p,
    m,
    h,
    g;
  if (
    t[0] !== n ||
    t[1] !== r ||
    t[2] !== i ||
    t[3] !== d ||
    t[4] !== a ||
    t[5] !== s ||
    t[6] !== c ||
    t[7] !== l ||
    t[8] !== u ||
    t[9] !== o
  ) {
    g = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = new Set();
      if (a) {
        let e;
        (t[15] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(Ye, {
              children: (0, Q.jsx)(C, {
                id: `settings.localEnvironments.workspaceSelect.loading`,
                defaultMessage: `Loading projects…`,
                description: `Loading message while workspace options are fetched`,
              }),
            })),
            (t[15] = e))
          : (e = t[15]),
          (g = e));
        break bb0;
      }
      if (r) {
        let e;
        t[16] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(C, { ...nt.retry })), (t[16] = e))
          : (e = t[16]);
        let n;
        t[17] === l
          ? (n = t[18])
          : ((n = (0, Q.jsx)(S, {
              color: `secondary`,
              size: `toolbar`,
              onClick: l,
              children: e,
            })),
            (t[17] = l),
            (t[18] = n));
        let r;
        t[19] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((r = (0, Q.jsx)(`span`, {
              className: `text-danger`,
              role: `alert`,
              children: (0, Q.jsx)(C, {
                id: `settings.localEnvironments.workspaceSelect.error`,
                defaultMessage: `Could not load projects`,
                description: `Error shown when local environment projects cannot be loaded`,
              }),
            })),
            (t[19] = r))
          : (r = t[19]);
        let i;
        (t[20] === n
          ? (i = t[21])
          : ((i = (0, Q.jsx)(E, {
              children: (0, Q.jsx)(w, { control: n, label: r }),
            })),
            (t[20] = n),
            (t[21] = i)),
          (g = i));
        break bb0;
      }
      if (o.length === 0) {
        let e;
        t[22] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(C, {
              id: `settings.localEnvironments.workspaceSelect.empty`,
              defaultMessage: `No projects yet. Add one to configure local environments.`,
              description: `Empty state when no workspace roots are available`,
            })),
            (t[22] = e))
          : (e = t[22]);
        let n;
        t[23] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((n = (0, Q.jsx)(C, {
              id: `settings.localEnvironments.workspace.add`,
              defaultMessage: `Add project`,
              description: `Button label to add a new workspace`,
            })),
            (t[23] = n))
          : (n = t[23]);
        let r;
        (t[24] === s
          ? (r = t[25])
          : ((r = (0, Q.jsx)(E, {
              children: (0, Q.jsxs)(`div`, {
                className: `flex flex-col gap-3 p-3 text-sm text-secondary`,
                children: [
                  e,
                  (0, Q.jsx)(`div`, {
                    children: (0, Q.jsx)(S, {
                      color: `primary`,
                      size: `toolbar`,
                      onClick: s,
                      children: n,
                    }),
                  }),
                ],
              }),
            })),
            (t[24] = s),
            (t[25] = r)),
          (g = r));
        break bb0;
      }
      ((f = `flex flex-col gap-3`),
        (p = `list`),
        t[26] === d
          ? (m = t[27])
          : ((m = d.formatMessage({
              id: `settings.localEnvironments.workspaceSelect.listLabel`,
              defaultMessage: `Available projects`,
              description: `Aria label for the workspace selection list`,
            })),
            (t[26] = d),
            (t[27] = m)),
        (h = o.map((t) => {
          let r = k(t),
            a =
              n.find(
                (n) =>
                  !e.has(`${n.projectId}:${r}`) &&
                  n.path != null &&
                  _e(n.path, t),
              ) ?? null;
          return (
            a != null && e.add(`${a.projectId}:${r}`),
            (0, Q.jsx)(
              Ft,
              {
                hostId: i,
                resolvedProject: a,
                workspaceRoot: t,
                onCreateEnvironment: c,
                onSelectEnvironment: u,
              },
              `${a?.projectId ?? `unassigned`}:${t}`,
            )
          );
        })));
    }
    ((t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = d),
      (t[4] = a),
      (t[5] = s),
      (t[6] = c),
      (t[7] = l),
      (t[8] = u),
      (t[9] = o),
      (t[10] = f),
      (t[11] = p),
      (t[12] = m),
      (t[13] = h),
      (t[14] = g));
  } else ((f = t[10]), (p = t[11]), (m = t[12]), (h = t[13]), (g = t[14]));
  if (g !== Symbol.for(`react.early_return_sentinel`)) return g;
  let _;
  return (
    t[28] !== f || t[29] !== p || t[30] !== m || t[31] !== h
      ? ((_ = (0, Q.jsx)(`div`, {
          className: f,
          role: p,
          "aria-label": m,
          children: h,
        })),
        (t[28] = f),
        (t[29] = p),
        (t[30] = m),
        (t[31] = h),
        (t[32] = _))
      : (_ = t[32]),
    _
  );
}
function Ft(e) {
  let t = (0, zt.c)(34),
    {
      hostId: r,
      resolvedProject: i,
      workspaceRoot: a,
      onCreateEnvironment: o,
      onSelectEnvironment: s,
    } = e,
    c = se(),
    l;
  t[0] !== r || t[1] !== a
    ? ((l = { hostId: r, workspaceRoot: a }),
      (t[0] = r),
      (t[1] = a),
      (t[2] = l))
    : (l = t[2]);
  let {
      data: u,
      isLoading: d,
      isFetching: p,
      error: m,
      refetch: h,
    } = fe(Ue, l),
    g = u === void 0 ? [] : u,
    [v, y] = (0, Vt.useState)(!1),
    b = `local-environment-inherited-${(0, Vt.useId)()}`,
    ne = i == null ? void 0 : ee(i.projectId),
    T = !d && !p && m == null,
    re = T ? Lt(g, a) : null,
    ie = re?.projectEnvironments ?? [],
    ae = re?.inheritedEnvironments ?? [],
    oe = tt(ie),
    ce = i?.isCodexWorktree ? z : Ke,
    D,
    le,
    de,
    pe,
    O,
    k;
  t[3] !== m ||
  t[4] !== p ||
  t[5] !== d ||
  t[6] !== c ||
  t[7] !== i ||
  t[8] !== a
    ? ((k = _t(a, i)),
      (de = i?.gitRepos[0]?.ownerRepo?.owner ?? null),
      (pe = d || p),
      (le = m != null),
      (D = c.formatMessage(
        {
          id: `settings.localEnvironments.workspaceSelect.addLabel`,
          defaultMessage: `Add environment to {projectName}`,
          description: `Aria label for add environment button`,
        },
        { projectName: k },
      )),
      (O = c.formatMessage(
        {
          id: `settings.localEnvironments.workspaceSelect.openProject`,
          defaultMessage: `Open {projectName}`,
          description: `Aria label for opening a project's default environment`,
        },
        { projectName: k },
      )),
      (t[3] = m),
      (t[4] = p),
      (t[5] = d),
      (t[6] = c),
      (t[7] = i),
      (t[8] = a),
      (t[9] = D),
      (t[10] = le),
      (t[11] = de),
      (t[12] = pe),
      (t[13] = O),
      (t[14] = k))
    : ((D = t[9]),
      (le = t[10]),
      (de = t[11]),
      (pe = t[12]),
      (O = t[13]),
      (k = t[14]));
  let me = O,
    A = T ? $e(g, a) : null,
    j;
  t[15] === c
    ? (j = t[16])
    : ((j = c.formatMessage({
        id: `settings.localEnvironments.workspaceSelect.loadingLabel`,
        defaultMessage: `Loading environment`,
        description: `Label for environment row while loading`,
      })),
      (t[15] = c),
      (t[16] = j));
  let he = j,
    M;
  t[17] === c
    ? (M = t[18])
    : ((M = c.formatMessage({
        id: `settings.localEnvironments.workspaceSelect.errorLabel`,
        defaultMessage: `Environment needs attention`,
        description: `Label for environment row when environment data fails`,
      })),
      (t[17] = c),
      (t[18] = M));
  let ge = M,
    N;
  t[19] !== c || t[20] !== v
    ? ((N = v
        ? c.formatMessage({
            id: `settings.localEnvironments.workspaceSelect.inherited.hide`,
            defaultMessage: `Hide inherited environments`,
            description: `Aria label for hiding inherited local environments`,
          })
        : c.formatMessage({
            id: `settings.localEnvironments.workspaceSelect.inherited.show`,
            defaultMessage: `Show inherited environments`,
            description: `Aria label for showing inherited local environments`,
          })),
      (t[19] = c),
      (t[20] = v),
      (t[21] = N))
    : (N = t[21]);
  let P = N,
    _e;
  t[22] === ce
    ? (_e = t[23])
    : ((_e = (0, Q.jsx)(ce, { className: `icon-sm text-secondary` })),
      (t[22] = ce),
      (t[23] = _e));
  let ve = _e,
    ye;
  t[24] === k
    ? (ye = t[25])
    : ((ye = (0, Q.jsx)(`span`, { className: `block truncate`, children: k })),
      (t[24] = k),
      (t[25] = ye));
  let be = ye,
    xe;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((xe = (0, Q.jsx)(x, { "aria-hidden": !1, asset: we })), (t[26] = xe))
    : (xe = t[26]);
  let F = (0, Q.jsx)(ue, {
      cloneCustomTrigger: !0,
      tooltipContent: D,
      children: (0, Q.jsx)(S, {
        "aria-label": D,
        color: `secondary`,
        disabled: A == null,
        size: `toolbar`,
        uniform: !0,
        onClick: () => {
          A != null && o(a, A, ne);
        },
        children: xe,
      }),
    }),
    I = E,
    L =
      oe == null
        ? (0, Q.jsx)(w, { control: F, description: de, icon: ve, label: be })
        : (0, Q.jsx)(n, {
            actions: F,
            ariaLabel: me,
            description: de,
            icon: ve,
            label: be,
            onClick: () => {
              s(a, oe, ne);
            },
          }),
    Ce = pe
      ? (0, Q.jsx)(w, {
          control: null,
          icon: (0, Q.jsx)(f, { className: `icon-xs` }),
          label: he,
          size: `compact`,
        })
      : le
        ? (0, Q.jsx)(w, {
            control: (0, Q.jsx)(S, {
              color: `secondary`,
              size: `toolbar`,
              onClick: () => {
                h();
              },
              children: (0, Q.jsx)(C, { ...nt.retry }),
            }),
            label: (0, Q.jsx)(`span`, {
              className: `text-danger`,
              role: `alert`,
              children: ge,
            }),
            size: `compact`,
          })
        : (0, Q.jsxs)(Q.Fragment, {
            children: [
              ie.map((e) =>
                (0, Q.jsx)(
                  It,
                  {
                    environment: e,
                    errorLabel: ge,
                    onSelectEnvironment: () => {
                      s(a, e.configPath, ne);
                    },
                  },
                  e.configPath,
                ),
              ),
              ae.length > 0
                ? (0, Q.jsx)(G, {
                    content: ae.map((e) =>
                      (0, Q.jsx)(
                        It,
                        {
                          environment: e,
                          errorLabel: ge,
                          sourceFolderName: Se(Rt(e.configPath)),
                          onSelectEnvironment: () => {
                            s(a, e.configPath, ne);
                          },
                        },
                        e.configPath,
                      ),
                    ),
                    contentId: b,
                    expanded: v,
                    children: (0, Q.jsx)(w, {
                      control: (0, Q.jsx)(S, {
                        "aria-controls": b,
                        "aria-expanded": v,
                        "aria-label": P,
                        color: `ghost`,
                        size: `icon`,
                        uniform: !0,
                        onClick: () => {
                          y(!v);
                        },
                        children: (0, Q.jsx)(te, {
                          className: _(
                            `icon-2xs text-tertiary transition-transform`,
                            v ? `rotate-0` : `-rotate-90`,
                          ),
                        }),
                      }),
                      label: (0, Q.jsx)(C, {
                        id: `settings.localEnvironments.workspaceSelect.inherited`,
                        defaultMessage: `Inherited environments ({count})`,
                        description: `Accordion label for local environments inherited from parent folders`,
                        values: { count: ae.length },
                      }),
                      size: `compact`,
                    }),
                  })
                : null,
            ],
          }),
    R;
  t[27] !== I || t[28] !== L || t[29] !== Ce
    ? ((R = (0, Q.jsxs)(I, { children: [L, Ce] })),
      (t[27] = I),
      (t[28] = L),
      (t[29] = Ce),
      (t[30] = R))
    : (R = t[30]);
  let Te;
  return (
    t[31] !== R || t[32] !== k
      ? ((Te = (0, Q.jsx)(`div`, {
          "aria-label": k,
          role: `listitem`,
          children: R,
        })),
        (t[31] = R),
        (t[32] = k),
        (t[33] = Te))
      : (Te = t[33]),
    Te
  );
}
function It(e) {
  let t = (0, zt.c)(23),
    {
      environment: r,
      errorLabel: i,
      sourceFolderName: a,
      onSelectEnvironment: o,
    } = e,
    s = se(),
    c,
    l,
    u,
    d,
    f;
  if (
    t[0] !== r.configPath ||
    t[1] !== r.environment ||
    t[2] !== r.type ||
    t[3] !== s ||
    t[4] !== a
  ) {
    c = Se(r.configPath);
    let e =
      r.type === `success` &&
      r.environment?.name != null &&
      r.environment.name.length > 0;
    ((l = e ? r.environment.name : c),
      (d = r.type === `error`),
      (u = d || (e && c !== l) ? c : null));
    let n = d ? c : l;
    ((f =
      a == null
        ? s.formatMessage(
            {
              id: `settings.localEnvironments.workspaceSelect.viewAction`,
              defaultMessage: `View {environmentName}`,
              description: `Action label to view a local environment`,
            },
            { environmentName: n },
          )
        : s.formatMessage(
            {
              id: `settings.localEnvironments.workspaceSelect.viewInheritedAction`,
              defaultMessage: `View {environmentName} from {sourceFolderName}`,
              description: `Action label to view a local environment inherited from a parent folder`,
            },
            { environmentName: n, sourceFolderName: a },
          )),
      (t[0] = r.configPath),
      (t[1] = r.environment),
      (t[2] = r.type),
      (t[3] = s),
      (t[4] = a),
      (t[5] = c),
      (t[6] = l),
      (t[7] = u),
      (t[8] = d),
      (t[9] = f));
  } else ((c = t[5]), (l = t[6]), (u = t[7]), (d = t[8]), (f = t[9]));
  let p = f,
    m;
  t[10] !== c || t[11] !== u || t[12] !== a
    ? ((m =
        a == null
          ? u
          : (0, Q.jsx)(C, {
              id: `settings.localEnvironments.workspaceSelect.inheritedSource`,
              defaultMessage: `From {sourceFolderName} · {fileName}`,
              description: `Description identifying the source folder and file for an inherited local environment`,
              values: { fileName: c, sourceFolderName: a },
            })),
      (t[10] = c),
      (t[11] = u),
      (t[12] = a),
      (t[13] = m))
    : (m = t[13]);
  let h = d ? `text-danger` : void 0,
    g = d ? i : l,
    _;
  t[14] !== h || t[15] !== g
    ? ((_ = (0, Q.jsx)(`span`, { className: h, children: g })),
      (t[14] = h),
      (t[15] = g),
      (t[16] = _))
    : (_ = t[16]);
  let v;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, Q.jsx)(te, { className: `icon-2xs -rotate-90 text-tertiary` })),
      (t[17] = v))
    : (v = t[17]);
  let y;
  return (
    t[18] !== o || t[19] !== m || t[20] !== _ || t[21] !== p
      ? ((y = (0, Q.jsx)(n, {
          ariaLabel: p,
          description: m,
          label: _,
          onClick: o,
          trailing: v,
        })),
        (t[18] = o),
        (t[19] = m),
        (t[20] = _),
        (t[21] = p),
        (t[22] = y))
      : (y = t[22]),
    y
  );
}
function Lt(e, t) {
  let n = [],
    r = [];
  for (let i of e) _e(Rt(i.configPath), t) ? n.push(i) : r.push(i);
  return { projectEnvironments: n, inheritedEnvironments: r };
}
function Rt(e) {
  let t = N(e),
    n = Bt.default.posix.dirname(t),
    r = Bt.default.posix.dirname(n);
  return Bt.default.posix.basename(n) !== `environments` ||
    Bt.default.posix.basename(r) !== `.codex`
    ? t
    : Bt.default.posix.dirname(r);
}
var zt, Bt, Vt, Q;
function Ht() {
  return (Ht = e(() => {
    ((zt = F()),
      ce(),
      D(),
      j(),
      (Bt = t(P(), 1)),
      L(),
      (Vt = O()),
      T(),
      re(),
      oe(),
      v(),
      ae(),
      ne(),
      Qe(),
      De(),
      Je(),
      U(),
      vt(),
      Le(),
      We(),
      m(),
      mt(),
      d(),
      Me(),
      c(),
      Mt(),
      (Q = A()));
  }))();
}
function Ut(e) {
  let t = (0, qt.c)(85),
    { settingsHostId: n } = e,
    o = ve(h),
    c = le(`375130565`),
    l = se(),
    [u] = me(),
    d = be(),
    f = ge(),
    p = xe(Ae) != null,
    m = p ? ke(u, d.state) : null,
    g = m?.hostId ?? n,
    {
      error: _,
      isFetching: v,
      isLoading: y,
      refetch: b,
    } = fe(pe, i.LOCAL_PROJECTS),
    {
      error: te,
      isFetching: ne,
      isLoading: T,
      refetch: re,
    } = fe(pe, i.REMOTE_PROJECTS),
    ie = Ce(et),
    ae = je(ie, g),
    oe = ae.flatMap(Gt),
    ce = g === `local` ? y : T,
    D = g === `local` ? v : ne,
    ue = g === `local` ? _ : te,
    [de, O] = (0, Jt.useState)(m?.workspaceRoot ?? u.get(`workspaceRoot`)),
    k = u.get(`projectId`),
    [A, j] = (0, Jt.useState)(m?.projectId ?? (k == null ? null : ee(k))),
    [he, M] = (0, Jt.useState)(m?.configPath ?? u.get(`configPath`)),
    [N, P] = (0, Jt.useState)(m != null || u.get(`mode`) === `edit`),
    [_e, F] = (0, Jt.useState)(0),
    I = de ?? null,
    L = I != null && (m != null || oe.includes(I) || he != null) ? I : null,
    Se =
      L == null
        ? null
        : (ae.find((e) => e.projectId === A || (A == null && e.path === L)) ??
          null),
    we = L == null,
    Te = () => {
      if (g !== `local`) {
        R({ hostId: g });
        return;
      }
      Xe(o);
    },
    Ee = () => {
      g === `local` ? b() : re();
    },
    De;
  t[0] !== P || t[1] !== M
    ? ((De = () => {
        (j(null), O(null), M(null), P(!1));
      }),
      (t[0] = P),
      (t[1] = M),
      (t[2] = De))
    : (De = t[2]);
  let Oe = De,
    z = () => {
      if (m != null) {
        f(m.returnTo, { replace: !0 });
        return;
      }
      P(!1);
    },
    Me;
  t[3] !== P || t[4] !== M
    ? ((Me = (e, t, n) => {
        (j(n ?? null), O(e), M(t), P(!1));
      }),
      (t[3] = P),
      (t[4] = M),
      (t[5] = Me))
    : (Me = t[5]);
  let Ne = Me,
    Pe;
  t[6] !== P || t[7] !== M
    ? ((Pe = (e, t, n) => {
        (j(n ?? null), O(e), M(t), P(!0));
      }),
      (t[6] = P),
      (t[7] = M),
      (t[8] = Pe))
    : (Pe = t[8]);
  let Fe = Pe,
    {
      data: Ie,
      isLoading: Le,
      isFetching: Re,
      error: ze,
      refetch: Be,
    } = fe(Ue, { hostId: g, workspaceRoot: L }),
    Ve = Ie != null && !Le && !Re && ze == null,
    He;
  t[9] !== Ve || t[10] !== Ie
    ? ((He = Ve ? tt(Ie) : null), (t[9] = Ve), (t[10] = Ie), (t[11] = He))
    : (He = t[11]);
  let We = He,
    Ge =
      m != null && m.configPath == null && Ve && L != null ? $e(Ie, L) : null,
    Ke = m?.configPath ?? Ge ?? (m == null ? We : null);
  N && he == null && Ke != null && M(Ke);
  let qe = he ?? Ke,
    Je = L != null && qe != null,
    {
      data: V,
      isLoading: Ze,
      error: Qe,
      refetch: H,
    } = a(`local-environment-config`, {
      params: { configPath: qe ?? ``, hostId: g },
      queryConfig: { enabled: Je },
    }),
    U = V?.environment?.type === `success` ? V.environment.environment : null,
    rt = V?.environment?.type === `error`,
    it = Qe != null,
    at = ze != null || Qe != null,
    ot = () => {
      if (qe == null) {
        Be();
        return;
      }
      Promise.all([Be(), H()]);
    },
    st;
  t[12] !== H || t[13] !== Be
    ? ((st = async () => {
        Be();
        let e = await H();
        e.data != null && e.error == null && F(Wt);
      }),
      (t[12] = H),
      (t[13] = Be),
      (t[14] = st))
    : (st = t[14]);
  let ct = st,
    lt;
  t[15] !== H || t[16] !== P || t[17] !== M
    ? ((lt = async () => {
        let e = await H();
        e.isSuccess && (M(e.data.configPath), P(!0));
      }),
      (t[15] = H),
      (t[16] = P),
      (t[17] = M),
      (t[18] = lt))
    : (lt = t[18]);
  let ut = lt,
    W = Le || (Re && qe == null) || (Je && Ze);
  if (p && m == null) {
    let e;
    return (
      t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(r, {
            to: `/settings/local-environments`,
            replace: !0,
          })),
          (t[19] = e))
        : (e = t[19]),
      e
    );
  }
  if (we) {
    let e;
    t[20] === c
      ? (e = t[21])
      : ((e = c ? (0, $.jsx)(gt, { selectedTab: `environments` }) : null),
        (t[20] = c),
        (t[21] = e));
    let n;
    return (
      t[22] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, $.jsx)(yt, {})), (t[22] = n))
        : (n = t[22]),
      (0, $.jsx)(Kt, {
        stickyControls: e,
        subtitle: n,
        children: (0, $.jsx)(Nt, {
          groups: ae,
          hasError: ue != null,
          hostId: g,
          isLoading: ce || (ue != null && D),
          workspaceRoots: oe,
          onAddWorkspace: Te,
          onCreateEnvironment: Fe,
          onRetry: Ee,
          onSelectEnvironment: Ne,
        }),
      })
    );
  }
  let ft = _t(L, Se),
    mt;
  t[23] !== m || t[24] !== Oe || t[25] !== z || t[26] !== N || t[27] !== ft
    ? ((mt =
        m == null
          ? (0, $.jsx)(pt, {
              ancestors: [
                {
                  id: `environments`,
                  label: (0, $.jsx)(C, {
                    id: `settings.localEnvironments.breadcrumb.root`,
                    defaultMessage: `Environments`,
                    description: `Breadcrumb label for the local environments page`,
                  }),
                  onClick: Oe,
                },
                ...(N ? [{ id: `workspace`, label: ft, onClick: z }] : []),
              ],
              current: N
                ? (0, $.jsx)(C, {
                    id: `settings.localEnvironments.breadcrumb.edit`,
                    defaultMessage: `edit`,
                    description: `Breadcrumb label for local environment edit mode`,
                  })
                : ft,
            })
          : (0, $.jsxs)(S, {
              color: `ghost`,
              size: `toolbar`,
              onClick: z,
              children: [
                (0, $.jsx)(x, { "aria-hidden": !1, asset: ye }),
                (0, $.jsx)(C, {
                  id: `settings.localEnvironments.breadcrumb.back`,
                  defaultMessage: `Back`,
                  description: `Button label to return from local environment creation`,
                }),
              ],
            })),
      (t[23] = m),
      (t[24] = Oe),
      (t[25] = z),
      (t[26] = N),
      (t[27] = ft),
      (t[28] = mt))
    : (mt = t[28]);
  let G = mt;
  if (W) {
    let e;
    t[29] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(Ye, {
          children: (0, $.jsx)(C, {
            id: `settings.localEnvironments.loading.body`,
            defaultMessage: `Fetching your project configuration…`,
            description: `Loading state body for local environments settings`,
          }),
        })),
        (t[29] = e))
      : (e = t[29]);
    let n;
    return (
      t[30] === G
        ? (n = t[31])
        : ((n = (0, $.jsx)(Kt, { backSlot: G, children: e })),
          (t[30] = G),
          (t[31] = n)),
      n
    );
  }
  if (!V || L == null) {
    let e;
    t[32] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(B.Header, {
          title: (0, $.jsx)(C, {
            id: `settings.localEnvironments.unavailable.title`,
            defaultMessage: `Local environments unavailable`,
            description: `Title for missing local environment config state`,
          }),
        })),
        (t[32] = e))
      : (e = t[32]);
    let n;
    t[33] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, $.jsx)(C, {
          id: `settings.localEnvironments.unavailable.body`,
          defaultMessage: `We could not load local environment settings for this project`,
          description: `Body text for missing local environment config state`,
        })),
        (t[33] = n))
      : (n = t[33]);
    let r;
    t[34] !== ot || t[35] !== at
      ? ((r = at
          ? (0, $.jsx)(S, {
              color: `secondary`,
              size: `toolbar`,
              type: `button`,
              onClick: ot,
              children: (0, $.jsx)(C, { ...nt.retry }),
            })
          : null),
        (t[34] = ot),
        (t[35] = at),
        (t[36] = r))
      : (r = t[36]);
    let i;
    t[37] === r
      ? (i = t[38])
      : ((i = (0, $.jsxs)(B, {
          children: [
            e,
            (0, $.jsx)(B.Content, {
              children: (0, $.jsx)(E, {
                children: (0, $.jsx)(w, { label: n, control: r }),
              }),
            }),
          ],
        })),
        (t[37] = r),
        (t[38] = i));
    let a;
    return (
      t[39] !== G || t[40] !== i
        ? ((a = (0, $.jsx)(Kt, { backSlot: G, children: i })),
          (t[39] = G),
          (t[40] = i),
          (t[41] = a))
        : (a = t[41]),
      a
    );
  }
  let ht;
  t[42] !== V.configPath ||
  t[43] !== V.exists ||
  t[44] !== ut ||
  t[45] !== P ||
  t[46] !== M
    ? ((ht = () => {
        if (V.exists) {
          ut();
          return;
        }
        (M(V.configPath), P(!0));
      }),
      (t[42] = V.configPath),
      (t[43] = V.exists),
      (t[44] = ut),
      (t[45] = P),
      (t[46] = M),
      (t[47] = ht))
    : (ht = t[47]);
  let vt = ht;
  if (N) {
    let e;
    t[48] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(C, {
          id: `settings.localEnvironments.edit.title`,
          defaultMessage: `Edit local environment`,
          description: `Title for the local environment editor`,
        })),
        (t[48] = e))
      : (e = t[48]);
    let n = `${g}:${V.configPath}:${_e}`,
      r;
    t[49] !== V.configPath ||
    t[50] !== V.revision ||
    t[51] !== ct ||
    t[52] !== z ||
    t[53] !== ot ||
    t[54] !== rt ||
    t[55] !== it ||
    t[56] !== U ||
    t[57] !== L ||
    t[58] !== g ||
    t[59] !== Se ||
    t[60] !== n
      ? ((r = (0, $.jsx)(
          dt,
          {
            hostId: g,
            workspaceRoot: L,
            resolvedProject: Se,
            configPath: V.configPath,
            expectedRevision: V.revision,
            initialEnvironment: U,
            hasParseError: rt,
            hasReadError: it,
            onDiscardConflict: ct,
            onRetryRead: ot,
            onSaved: z,
          },
          n,
        )),
        (t[49] = V.configPath),
        (t[50] = V.revision),
        (t[51] = ct),
        (t[52] = z),
        (t[53] = ot),
        (t[54] = rt),
        (t[55] = it),
        (t[56] = U),
        (t[57] = L),
        (t[58] = g),
        (t[59] = Se),
        (t[60] = n),
        (t[61] = r))
      : (r = t[61]);
    let i;
    return (
      t[62] !== G || t[63] !== r
        ? ((i = (0, $.jsx)(Kt, { backSlot: G, title: e, children: r })),
          (t[62] = G),
          (t[63] = r),
          (t[64] = i))
        : (i = t[64]),
      i
    );
  }
  let K;
  t[65] !== V.exists || t[66] !== l
    ? ((K = V.exists
        ? l.formatMessage({
            id: `settings.localEnvironments.environment.editLabel`,
            defaultMessage: `Edit local environment`,
            description: `Accessible label for editing a local environment`,
          })
        : void 0),
      (t[65] = V.exists),
      (t[66] = l),
      (t[67] = K))
    : (K = t[67]);
  let bt = V.exists ? `secondary` : `primary`,
    q;
  t[68] === V.exists
    ? (q = t[69])
    : ((q = V.exists
        ? (0, $.jsxs)($.Fragment, {
            children: [
              (0, $.jsx)(x, { "aria-hidden": !1, asset: s }),
              (0, $.jsx)(C, { ...jt.editEnvironment }),
            ],
          })
        : (0, $.jsx)(C, { ...jt.createEnvironment })),
      (t[68] = V.exists),
      (t[69] = q));
  let J;
  t[70] !== vt || t[71] !== bt || t[72] !== q || t[73] !== K
    ? ((J = (0, $.jsx)(S, {
        "aria-label": K,
        color: bt,
        size: `toolbar`,
        onClick: vt,
        children: q,
      })),
      (t[70] = vt),
      (t[71] = bt),
      (t[72] = q),
      (t[73] = K),
      (t[74] = J))
    : (J = t[74]);
  let xt = U?.name,
    Y;
  t[75] !== V.exists || t[76] !== rt || t[77] !== it || t[78] !== U
    ? ((Y = (0, $.jsx)(Tt, {
        configExists: V.exists,
        initialEnvironment: U,
        hasParseError: rt,
        hasReadError: it,
      })),
      (t[75] = V.exists),
      (t[76] = rt),
      (t[77] = it),
      (t[78] = U),
      (t[79] = Y))
    : (Y = t[79]);
  let St;
  return (
    t[80] !== G || t[81] !== J || t[82] !== xt || t[83] !== Y
      ? ((St = (0, $.jsx)(Kt, {
          action: J,
          backSlot: G,
          title: xt,
          children: Y,
        })),
        (t[80] = G),
        (t[81] = J),
        (t[82] = xt),
        (t[83] = Y),
        (t[84] = St))
      : (St = t[84]),
    St
  );
}
function Wt(e) {
  return e + 1;
}
function Gt(e) {
  return e.projectKind === `local` ? Ee(e) : [e.path];
}
function Kt(e) {
  let t = (0, qt.c)(10),
    {
      action: n,
      backSlot: r,
      stickyControls: i,
      subtitle: a,
      title: o,
      children: s,
    } = e,
    c = le(`375130565`),
    l;
  t[0] !== c || t[1] !== o
    ? ((l =
        o === void 0
          ? (0, $.jsx)(Pe, { slug: c ? `worktrees` : `local-environments` })
          : o),
      (t[0] = c),
      (t[1] = o),
      (t[2] = l))
    : (l = t[2]);
  let u;
  return (
    t[3] !== n ||
    t[4] !== r ||
    t[5] !== s ||
    t[6] !== i ||
    t[7] !== a ||
    t[8] !== l
      ? ((u = (0, $.jsx)(Be, {
          action: n,
          title: l,
          subtitle: a,
          backSlot: r,
          stickyControls: i,
          children: s,
        })),
        (t[3] = n),
        (t[4] = r),
        (t[5] = s),
        (t[6] = i),
        (t[7] = a),
        (t[8] = l),
        (t[9] = u))
      : (u = t[9]),
    u
  );
}
var qt, Jt, $;
function Yt() {
  return (Yt = e(() => {
    ((qt = F()),
      M(),
      u(),
      j(),
      L(),
      (Jt = O()),
      T(),
      de(),
      re(),
      oe(),
      ft(),
      I(),
      Je(),
      ct(),
      U(),
      vt(),
      Re(),
      Ne(),
      y(),
      V(),
      Le(),
      Ge(),
      We(),
      m(),
      Oe(),
      d(),
      b(),
      H(),
      g(),
      Me(),
      l(),
      ht(),
      xt(),
      Ie(),
      At(),
      Ht(),
      Mt(),
      ($ = A()));
  }))();
}
export { Yt as n, Ut as t };
//# sourceMappingURL=local-environments-settings-content-6297e7f6dc28.js.map
