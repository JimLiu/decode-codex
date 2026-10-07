import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as n,
  $k as r,
  AC as i,
  ADt as a,
  Aq as o,
  CEt as s,
  CT as c,
  Ckt as l,
  DG as u,
  Din as d,
  Dqt as f,
  EEt as p,
  Ey as m,
  FE as h,
  Fy as g,
  GJt as _,
  GS as v,
  Gjt as y,
  HE as b,
  HMt as x,
  Hcn as S,
  IE as C,
  IKt as w,
  JC as T,
  KJt as E,
  KNt as D,
  KS as O,
  LE as k,
  Lun as A,
  ME as ee,
  Mst as j,
  Nin as M,
  Nq as N,
  Nst as P,
  Ny as F,
  OG as I,
  Oh as L,
  Oin as R,
  PE as z,
  QT as B,
  R7t as V,
  RE as H,
  RKt as U,
  Rin as te,
  TDt as W,
  Ty as G,
  UJt as K,
  US as ne,
  Ucn as q,
  VE as J,
  WJt as re,
  WMt as ie,
  WS as ae,
  Wjt as oe,
  XT as se,
  YC as ce,
  YS as le,
  ZS as ue,
  _7t as de,
  a6t as fe,
  c6t as pe,
  cC as me,
  cL as he,
  cfn as ge,
  clt as _e,
  dYt as ve,
  eA as ye,
  eC as be,
  eln as xe,
  f7t as Se,
  gC as Ce,
  gtt as we,
  i6t as Te,
  jC as Ee,
  jEt as De,
  jR as Oe,
  kAt as ke,
  kh as Ae,
  l6t as je,
  lW as Me,
  lZt as Ne,
  llt as Pe,
  m7t as Fe,
  mC as Ie,
  o6t as Le,
  oC as Re,
  pC as ze,
  r6t as Be,
  sfn as Ve,
  tC as He,
  uYt as Ue,
  vYt as We,
  vtt as Ge,
  wT as Ke,
  win as qe,
  y7t as Je,
} from "./app-shared-122c56612a72.js";
import {
  $D as Ye,
  B5 as Xe,
  EX as Ze,
  F5 as Qe,
  GD as $e,
  H5 as et,
  HD as tt,
  HMt as nt,
  I5 as rt,
  Jln as it,
  KD as at,
  L5 as ot,
  M$t as st,
  M3 as ct,
  Pmn as lt,
  Q7 as ut,
  QQ as dt,
  TX as ft,
  U5 as pt,
  UKt as mt,
  UMt as ht,
  Ugt as gt,
  W5 as _t,
  WKt as vt,
  Wgt as yt,
  XS as bt,
  Yln as xt,
  ZQ as St,
  ZS as Ct,
  _u as wt,
  a2t as Tt,
  aO as Et,
  cRt as Dt,
  du as Ot,
  eO as kt,
  ejn as At,
  fRt as jt,
  fsn as Mt,
  i6 as Nt,
  iFn as Pt,
  ijn as Ft,
  j$t as It,
  j3 as Lt,
  msn as Rt,
  mu as zt,
  n$ as Bt,
  nR as Vt,
  nin as Ht,
  njn as Ut,
  o2t as Wt,
  pu as Gt,
  qD as Kt,
  qPn as qt,
  r$ as Jt,
  r6 as Yt,
  sO as Xt,
  sqt as Zt,
  t9 as Qt,
  tR as $t,
  tin as en,
  vY as tn,
  vbn as nn,
  vu as rn,
  yY as an,
  ybn as on,
  yu as sn,
} from "./app-initial-69cd8dbddec5.js";
import {
  Bs as cn,
  K_ as ln,
  Rs as un,
  q_ as dn,
} from "./app-primary-1a9a7a89414a.js";
import {
  i as fn,
  n as pn,
  t as mn,
} from "./codex-micro-commands-e7898d69f05d.js";
import {
  c as hn,
  d as gn,
  f as _n,
  i as vn,
  l as yn,
  n as bn,
  o as xn,
  r as Sn,
  s as Cn,
  u as wn,
} from "./codex-micro-layout-b39ab82f7c44.js";
import {
  c as Tn,
  f as En,
  n as Dn,
  o as On,
  r as kn,
  u as An,
} from "./codex-micro-slot-signals-851d4b08807a.js";
import { n as jn, r as Mn, t as Nn } from "./command-messages-bf5f2f8006f5.js";
import {
  n as Pn,
  t as Fn,
} from "./codex-micro-analog-action-title-84eccf0bd1a6.js";
import {
  a as In,
  c as Ln,
  d as Rn,
  f as zn,
  i as Bn,
  l as Vn,
  n as Hn,
  o as Un,
  p as Wn,
  r as Gn,
  s as Kn,
  t as qn,
  u as Jn,
} from "./codex-micro-keyboard-surface-b02b4de98a0b.js";
import {
  n as Yn,
  t as Xn,
} from "./keyboard-shortcuts-search-input-506461fdb127.js";
function Zn(e, t, n) {
  let r = t.trim(),
    i = (0, $n.default)(
      e.flatMap((e) => {
        if (e.id === `personalitySettings`) return [];
        let { description: t, title: i } = Nn(e, n);
        return r.length > 0 && ![e.id, i, t].some((e) => Vt(e, r) > 0)
          ? []
          : [
              {
                command: e,
                description: t,
                group:
                  `commandMenuGroupKey` in e
                    ? (e.commandMenuGroupKey ?? `app`)
                    : `app`,
                title: i,
              },
            ];
      }),
      (e) => e.title.toLowerCase(),
    );
  return vt.flatMap((e) => {
    let t = i.filter((t) => t.group === e);
    return t.length === 0
      ? []
      : [{ id: e, label: n.formatMessage(tr[e]), options: t }];
  });
}
function Qn(e) {
  let t = l();
  return (0, $n.default)(
    (0, er.default)(
      e.filter((e) => e.enabled && sn(e, t)),
      (e) => e.path,
    ),
    (e) => o(e).toLowerCase(),
  );
}
var $n, er, tr;
function nr() {
  return (nr = e(() => {
    (mt(),
      ($n = t(Me(), 1)),
      (er = t(ke(), 1)),
      R(),
      Mn(),
      $t(),
      rn(),
      N(),
      (tr = d({
        thread: {
          id: `settings.codexMicro.analog.commands.thread`,
          defaultMessage: `Chat`,
          description: `Section heading for Codex Micro task action choices`,
        },
        navigation: {
          id: `settings.codexMicro.analog.commands.navigation`,
          defaultMessage: `Navigation`,
          description: `Section heading for Codex Micro navigation action choices`,
        },
        panels: {
          id: `settings.codexMicro.analog.commands.panels`,
          defaultMessage: `Panels`,
          description: `Section heading for Codex Micro panel action choices`,
        },
        workspace: {
          id: `settings.codexMicro.analog.commands.workspace`,
          defaultMessage: `Workspace`,
          description: `Section heading for Codex Micro workspace action choices`,
        },
        skills: {
          id: `settings.codexMicro.analog.commands.skills`,
          defaultMessage: `Skill actions`,
          description: `Section heading for Codex Micro skill management action choices`,
        },
        configure: {
          id: `settings.codexMicro.analog.commands.configure`,
          defaultMessage: `Settings`,
          description: `Section heading for Codex Micro settings action choices`,
        },
        app: {
          id: `settings.codexMicro.analog.commands.app`,
          defaultMessage: `App`,
          description: `Section heading for Codex Micro app action choices`,
        },
      })));
  }))();
}
function rr(e) {
  let t = (0, or.c)(46),
    {
      commands: n,
      heading: r,
      searchAriaLabel: i,
      searchQuery: a,
      selectedAction: s,
      skills: c,
      onActionChange: l,
      onSearchQueryChange: u,
    } = e,
    d = te(),
    f,
    p,
    m,
    h,
    g,
    _;
  if (
    t[0] !== n ||
    t[1] !== r ||
    t[2] !== d ||
    t[3] !== l ||
    t[4] !== u ||
    t[5] !== i ||
    t[6] !== a ||
    t[7] !== s ||
    t[8] !== c
  ) {
    let e = Qn(c),
      v = a.trim(),
      y;
    t[15] === s
      ? (y = t[16])
      : ((y = s?.type === `command` ? pn(s.commandId)?.id : null),
        (t[15] = s),
        (t[16] = y));
    let b = y,
      x =
        s == null
          ? d.formatMessage({
              id: `settings.codexMicro.actionPicker.none`,
              defaultMessage: `None`,
              description: `Short label for a Codex Micro control with no action assigned`,
            })
          : Fn(s, e, d),
      S = e.filter(
        (e) =>
          v.length === 0 || [e.name, o(e), Oe(e)].some((e) => Vt(e, v) > 0),
      ),
      C = Zn(n, v, d),
      w;
    t[17] === d
      ? (w = t[18])
      : ((w = d.formatMessage({
          id: `settings.codexMicro.analog.clearAssignment`,
          defaultMessage: `Clear assignment`,
          description: `Accessible label and tooltip for clearing a Codex Micro control action assignment`,
        })),
        (t[17] = d),
        (t[18] = w));
    let T = w;
    ((f = O), (h = `flex min-h-0 flex-1 flex-col gap-3`));
    let E;
    t[19] === r
      ? (E = t[20])
      : ((E = (0, sr.jsx)(`span`, { className: `font-medium`, children: r })),
        (t[19] = r),
        (t[20] = E));
    let D;
    t[21] === d
      ? (D = t[22])
      : ((D = d.formatMessage({
          id: `settings.codexMicro.analog.currentAssignment`,
          defaultMessage: `Current assignment`,
          description: `Accessible label for the current Codex Micro control action assignment`,
        })),
        (t[21] = d),
        (t[22] = D));
    let k;
    t[23] !== T || t[24] !== l || t[25] !== s
      ? ((k =
          s == null
            ? null
            : (0, sr.jsx)(se, {
                tooltipContent: T,
                children: (0, sr.jsx)(ee, {
                  uniform: !0,
                  "aria-label": T,
                  className: `shrink-0`,
                  color: `ghost`,
                  radius: `small`,
                  size: `iconCircleSm`,
                  onClick: () => {
                    l(null);
                  },
                  children: (0, sr.jsx)(we, {}),
                }),
              })),
        (t[23] = T),
        (t[24] = l),
        (t[25] = s),
        (t[26] = k))
      : (k = t[26]);
    let A = (0, sr.jsxs)(`div`, {
      "aria-label": D,
      className: `flex max-w-[60%] min-w-0 items-center gap-1`,
      role: `group`,
      children: [(0, sr.jsx)(ir, { title: x, unassigned: s == null }), k],
    });
    t[27] !== A || t[28] !== E
      ? ((g = (0, sr.jsxs)(`div`, {
          className: `flex items-center justify-between gap-4 text-sm`,
          children: [E, A],
        })),
        (t[27] = A),
        (t[28] = E),
        (t[29] = g))
      : (g = t[29]);
    let j;
    (t[30] === d
      ? (j = t[31])
      : ((j = d.formatMessage({
          id: `settings.codexMicro.analog.search.placeholder`,
          defaultMessage: `Search actions and skills`,
          description: `Placeholder for searching actions and skills in a Codex Micro control mapping dialog`,
        })),
        (t[30] = d),
        (t[31] = j)),
      t[32] !== u || t[33] !== i || t[34] !== a || t[35] !== j
        ? ((_ = (0, sr.jsx)(Xn, {
            ariaLabel: i,
            placeholder: j,
            value: a,
            onValueChange: u,
          })),
          (t[32] = u),
          (t[33] = i),
          (t[34] = a),
          (t[35] = j),
          (t[36] = _))
        : (_ = t[36]),
      (p = `vertical-scroll-fade-mask min-h-0 flex-1 overflow-y-auto pe-1 [--edge-fade-distance:1rem]`),
      (m =
        S.length === 0 && C.length === 0
          ? (0, sr.jsx)(`div`, {
              className: `py-2 text-sm text-secondary`,
              children: (0, sr.jsx)(M, {
                id: `settings.codexMicro.analog.noResults`,
                defaultMessage: `No matching actions or skills`,
                description: `Empty search state for Codex Micro control action choices`,
              }),
            })
          : (0, sr.jsxs)(`div`, {
              className: `flex flex-col gap-4`,
              children: [
                S.length === 0
                  ? null
                  : (0, sr.jsxs)(bt, {
                      children: [
                        (0, sr.jsx)(bt.Header, {
                          title: (0, sr.jsx)(M, {
                            id: `settings.codexMicro.analog.skills`,
                            defaultMessage: `Skills`,
                            description: `Section heading for Codex Micro control skill choices`,
                          }),
                        }),
                        (0, sr.jsx)(bt.Content, {
                          children: S.map((e) =>
                            (0, sr.jsx)(
                              ar,
                              {
                                description: Oe(e),
                                isSelected:
                                  s?.type === `skill` &&
                                  s.skillName === e.name &&
                                  s.skillPath === e.path,
                                onSelect: () => {
                                  l({
                                    type: `skill`,
                                    skillName: e.name,
                                    skillPath: e.path,
                                  });
                                },
                                title: o(e),
                              },
                              e.path,
                            ),
                          ),
                        }),
                      ],
                    }),
                C.map((e) =>
                  (0, sr.jsxs)(
                    bt,
                    {
                      children: [
                        (0, sr.jsx)(bt.Header, { title: e.label }),
                        (0, sr.jsx)(bt.Content, {
                          children: e.options.map((e) => {
                            let { command: t, description: n, title: r } = e;
                            return (0, sr.jsx)(
                              ar,
                              {
                                description: n || null,
                                isSelected: b === t.id,
                                onSelect: () => {
                                  l({ type: `command`, commandId: t.id });
                                },
                                title: r,
                              },
                              t.id,
                            );
                          }),
                        }),
                      ],
                    },
                    e.id,
                  ),
                ),
              ],
            })),
      (t[0] = n),
      (t[1] = r),
      (t[2] = d),
      (t[3] = l),
      (t[4] = u),
      (t[5] = i),
      (t[6] = a),
      (t[7] = s),
      (t[8] = c),
      (t[9] = f),
      (t[10] = p),
      (t[11] = m),
      (t[12] = h),
      (t[13] = g),
      (t[14] = _));
  } else
    ((f = t[9]),
      (p = t[10]),
      (m = t[11]),
      (h = t[12]),
      (g = t[13]),
      (_ = t[14]));
  let v;
  t[37] !== p || t[38] !== m
    ? ((v = (0, sr.jsx)(`div`, { className: p, children: m })),
      (t[37] = p),
      (t[38] = m),
      (t[39] = v))
    : (v = t[39]);
  let y;
  return (
    t[40] !== f || t[41] !== h || t[42] !== g || t[43] !== _ || t[44] !== v
      ? ((y = (0, sr.jsxs)(f, { className: h, children: [g, _, v] })),
        (t[40] = f),
        (t[41] = h),
        (t[42] = g),
        (t[43] = _),
        (t[44] = v),
        (t[45] = y))
      : (y = t[45]),
    y
  );
}
function ir(e) {
  let t = (0, or.c)(7),
    { compact: n, title: r, unassigned: i } = e,
    a = n !== void 0 && n,
    o = a || void 0,
    s = a ? `max-w-56 text-xs` : `max-w-full`,
    c = i && `text-codex-description`,
    l;
  t[0] !== s || t[1] !== c
    ? ((l = S(`block truncate`, s, c)), (t[0] = s), (t[1] = c), (t[2] = l))
    : (l = t[2]);
  let u;
  return (
    t[3] !== o || t[4] !== l || t[5] !== r
      ? ((u = (0, sr.jsx)(`span`, {
          "data-tooltip-overflow-target": o,
          className: l,
          children: r,
        })),
        (t[3] = o),
        (t[4] = l),
        (t[5] = r),
        (t[6] = u))
      : (u = t[6]),
    u
  );
}
function ar(e) {
  let t = (0, or.c)(11),
    { description: n, isSelected: r, onSelect: i, title: a } = e,
    o = r ? `true` : void 0,
    s;
  t[0] === r
    ? (s = t[1])
    : ((s = r
        ? (0, sr.jsx)(k, {
            className: `shrink-0 text-info`,
            "aria-hidden": !1,
            asset: j,
          })
        : null),
      (t[0] = r),
      (t[1] = s));
  let c;
  t[2] === n
    ? (c = t[3])
    : ((c =
        n == null
          ? null
          : (0, sr.jsx)(`span`, { className: `block truncate`, children: n })),
      (t[2] = n),
      (t[3] = c));
  let l;
  return (
    t[4] !== r ||
    t[5] !== i ||
    t[6] !== o ||
    t[7] !== s ||
    t[8] !== c ||
    t[9] !== a
      ? ((l = (0, sr.jsx)(ut, {
          ariaCurrent: o,
          compactSecondLine: !0,
          density: `compact`,
          isSelected: r,
          onSelect: i,
          rightText: s,
          secondLine: c,
          title: a,
        })),
        (t[4] = r),
        (t[5] = i),
        (t[6] = o),
        (t[7] = s),
        (t[8] = c),
        (t[9] = a),
        (t[10] = l))
      : (l = t[10]),
    l
  );
}
var or, sr;
function cr() {
  return (cr = e(() => {
    ((or = Ve()),
      P(),
      q(),
      R(),
      fn(),
      $t(),
      z(),
      le(),
      H(),
      Ge(),
      Qt(),
      B(),
      Yn(),
      Ct(),
      N(),
      Pn(),
      nr(),
      (sr = xe()));
  }))();
}
function lr(e) {
  let t = (0, fr.c)(62),
    {
      commands: r,
      mapping: i,
      joystick: a,
      selectedDirection: o,
      skills: s,
      onActionChange: c,
      onDirectionSelect: l,
      onEditorOpenChange: u,
    } = e,
    d = te(),
    [f, p] = (0, pr.useState)(!1),
    [m, h] = (0, pr.useState)(``),
    g;
  t[0] === s ? (g = t[1]) : ((g = Qn(s)), (t[0] = s), (t[1] = g));
  let _ = g,
    y;
  t[2] === u
    ? (y = t[3])
    : ((y = () => {
        u(!1);
      }),
      (t[2] = u),
      (t[3] = y));
  let b = (0, pr.useEffectEvent)(y),
    x;
  t[4] === b
    ? (x = t[5])
    : ((x = () => () => {
        b();
      }),
      (t[4] = b),
      (t[5] = x));
  let S;
  (t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = []), (t[6] = S))
    : (S = t[6]),
    (0, pr.useEffect)(x, S));
  let C;
  t[7] === u
    ? (C = t[8])
    : ((C = function (e) {
        (p(e), u(e), e || h(``));
      }),
      (t[7] = u),
      (t[8] = C));
  let w = C,
    T;
  t[9] === d
    ? (T = t[10])
    : ((T = d.formatMessage({
        id: `settings.codexMicro.keyboardLayout.analog.configure`,
        defaultMessage: `Configure analog stick actions`,
        description: `Accessible label for opening the Codex Micro analog stick action mapping editor`,
      })),
      (t[9] = d),
      (t[10] = T));
  let E;
  t[11] === a
    ? (E = t[12])
    : ((E = (0, Y.jsx)(qn, {
        className: `size-full group-hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.82),0_0_12px_rgba(141,181,255,0.2)] dark:group-hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14),0_0_12px_rgba(141,181,255,0.24)]`,
        joystick: a,
      })),
      (t[11] = a),
      (t[12] = E));
  let D;
  t[13] !== T || t[14] !== E
    ? ((D = (0, Y.jsx)(`button`, {
        type: `button`,
        "aria-label": T,
        className: `group relative z-10 m-auto size-[92%] cursor-interaction`,
        children: E,
      })),
      (t[13] = T),
      (t[14] = E),
      (t[15] = D))
    : (D = t[15]);
  let k;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, Y.jsx)(be, {
        children: (0, Y.jsx)(M, {
          id: `settings.codexMicro.analog.title`,
          defaultMessage: `Analog stick`,
          description: `Title of the Codex Micro analog stick action mapping dialog`,
        }),
      })),
      (t[16] = k))
    : (k = t[16]);
  let A;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, Y.jsx)(O, {
        children: (0, Y.jsx)(v, {
          title: k,
          subtitle: (0, Y.jsx)(n, {
            children: (0, Y.jsx)(M, {
              id: `settings.codexMicro.analog.description`,
              defaultMessage: `Choose what each direction triggers`,
              description: `Description of the Codex Micro analog stick action mapping dialog`,
            }),
          }),
        }),
      })),
      (t[17] = A))
    : (A = t[17]);
  let j;
  t[18] === a
    ? (j = t[19])
    : ((j = (0, Y.jsx)(qn, {
        className: `size-20 justify-self-center`,
        joystick: a,
      })),
      (t[18] = a),
      (t[19] = j));
  let N;
  t[20] === d
    ? (N = t[21])
    : ((N = d.formatMessage({
        id: `settings.codexMicro.analog.directionGroup.label`,
        defaultMessage: `Analog direction mappings`,
        description: `Accessible label for the Codex Micro analog direction mapping group`,
      })),
      (t[20] = d),
      (t[21] = N));
  let P;
  t[22] !== i || t[23] !== l || t[24] !== _ || t[25] !== o
    ? ((P = mr.map((e) =>
        (0, Y.jsx)(
          ur,
          {
            action: i[e],
            direction: e,
            isSelected: o === e,
            skills: _,
            onSelect: () => {
              l(e);
            },
          },
          e,
        ),
      )),
      (t[22] = i),
      (t[23] = l),
      (t[24] = _),
      (t[25] = o),
      (t[26] = P))
    : (P = t[26]);
  let F;
  t[27] !== N || t[28] !== P
    ? ((F = (0, Y.jsx)(`div`, {
        "aria-label": N,
        className: `flex min-w-0 flex-col gap-1`,
        role: `group`,
        children: P,
      })),
      (t[27] = N),
      (t[28] = P),
      (t[29] = F))
    : (F = t[29]);
  let I;
  t[30] !== j || t[31] !== F
    ? ((I = (0, Y.jsx)(O, {
        children: (0, Y.jsxs)(`div`, {
          className: `grid grid-cols-[8rem_minmax(0,1fr)] items-center gap-5`,
          children: [j, F],
        }),
      })),
      (t[30] = j),
      (t[31] = F),
      (t[32] = I))
    : (I = t[32]);
  let L;
  t[33] === o
    ? (L = t[34])
    : ((L = (0, Y.jsx)(M, {
        id: `settings.codexMicro.analog.assignDirection`,
        defaultMessage: `Assign {direction}`,
        description: `Label above Codex Micro analog direction action choices`,
        values: {
          direction: (0, Y.jsx)(
            dr,
            { direction: o, lowercase: !0 },
            `direction`,
          ),
        },
      })),
      (t[33] = o),
      (t[34] = L));
  let R;
  t[35] === d
    ? (R = t[36])
    : ((R = d.formatMessage({
        id: `settings.codexMicro.analog.search.label`,
        defaultMessage: `Search analog actions and skills`,
        description: `Accessible label for searching actions and skills in the Codex Micro analog mapping dialog`,
      })),
      (t[35] = d),
      (t[36] = R));
  let z = i[o],
    B;
  t[37] !== c || t[38] !== o
    ? ((B = (e) => {
        c(o, e);
      }),
      (t[37] = c),
      (t[38] = o),
      (t[39] = B))
    : (B = t[39]);
  let V;
  t[40] !== r ||
  t[41] !== m ||
  t[42] !== s ||
  t[43] !== L ||
  t[44] !== R ||
  t[45] !== z ||
  t[46] !== B
    ? ((V = (0, Y.jsx)(rr, {
        commands: r,
        heading: L,
        searchAriaLabel: R,
        searchQuery: m,
        selectedAction: z,
        skills: s,
        onActionChange: B,
        onSearchQueryChange: h,
      })),
      (t[40] = r),
      (t[41] = m),
      (t[42] = s),
      (t[43] = L),
      (t[44] = R),
      (t[45] = z),
      (t[46] = B),
      (t[47] = V))
    : (V = t[47]);
  let H;
  t[48] === w
    ? (H = t[49])
    : ((H = () => {
        w(!1);
      }),
      (t[48] = w),
      (t[49] = H));
  let U;
  t[50] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, Y.jsx)(M, {
        id: `settings.codexMicro.analog.done`,
        defaultMessage: `Done`,
        description: `Button that closes the Codex Micro analog action mapping dialog`,
      })),
      (t[50] = U))
    : (U = t[50]);
  let W;
  t[51] === H
    ? (W = t[52])
    : ((W = (0, Y.jsx)(O, {
        children: (0, Y.jsx)(ae, {
          children: (0, Y.jsx)(ee, {
            color: `primary`,
            onClick: H,
            children: U,
          }),
        }),
      })),
      (t[51] = H),
      (t[52] = W));
  let G;
  t[53] !== I || t[54] !== V || t[55] !== W
    ? ((G = (0, Y.jsxs)(ne, {
        className: `max-h-[min(680px,calc(100vh-4rem))] min-h-0 gap-0 overflow-hidden`,
        children: [A, I, V, W],
      })),
      (t[53] = I),
      (t[54] = V),
      (t[55] = W),
      (t[56] = G))
    : (G = t[56]);
  let K;
  return (
    t[57] !== f || t[58] !== w || t[59] !== G || t[60] !== D
      ? ((K = (0, Y.jsx)(ue, {
          open: f,
          size: `wide`,
          onOpenChange: w,
          triggerContent: D,
          children: G,
        })),
        (t[57] = f),
        (t[58] = w),
        (t[59] = G),
        (t[60] = D),
        (t[61] = K))
      : (K = t[61]),
    K
  );
}
function ur(e) {
  let t = (0, fr.c)(35),
    { action: n, direction: r, isSelected: i, skills: a, onSelect: o } = e,
    s = te(),
    l,
    u,
    d,
    f,
    p,
    m,
    h;
  if (t[0] !== n || t[1] !== r || t[2] !== s || t[3] !== i || t[4] !== a) {
    d = n == null ? s.formatMessage(gr.none) : Fn(n, a, s);
    let e = s.formatMessage(gr[r]);
    ((u = se),
      (m = `trigger-overflows`),
      (h = d),
      (l = ut),
      (f = i ? `true` : void 0),
      (p = s.formatMessage(
        {
          id: `settings.codexMicro.analog.direction.mapping`,
          defaultMessage: `{direction}: {action}`,
          description: `Accessible label for a Codex Micro analog direction and its assigned action`,
        },
        { action: d, direction: e },
      )),
      (t[0] = n),
      (t[1] = r),
      (t[2] = s),
      (t[3] = i),
      (t[4] = a),
      (t[5] = l),
      (t[6] = u),
      (t[7] = d),
      (t[8] = f),
      (t[9] = p),
      (t[10] = m),
      (t[11] = h));
  } else
    ((l = t[5]),
      (u = t[6]),
      (d = t[7]),
      (f = t[8]),
      (p = t[9]),
      (m = t[10]),
      (h = t[11]));
  let g = hr[r],
    _;
  t[12] === g
    ? (_ = t[13])
    : ((_ = S(`size-4 shrink-0`, g)), (t[12] = g), (t[13] = _));
  let v;
  t[14] === _
    ? (v = t[15])
    : ((v = (0, Y.jsx)(c, { className: _ })), (t[14] = _), (t[15] = v));
  let y = n == null,
    b;
  t[16] !== d || t[17] !== y
    ? ((b = (0, Y.jsx)(ir, { compact: !0, title: d, unassigned: y })),
      (t[16] = d),
      (t[17] = y),
      (t[18] = b))
    : (b = t[18]);
  let x;
  t[19] === r
    ? (x = t[20])
    : ((x = (0, Y.jsx)(dr, { direction: r })), (t[19] = r), (t[20] = x));
  let C;
  t[21] !== l ||
  t[22] !== i ||
  t[23] !== o ||
  t[24] !== f ||
  t[25] !== x ||
  t[26] !== p ||
  t[27] !== v ||
  t[28] !== b
    ? ((C = (0, Y.jsx)(l, {
        ariaCurrent: f,
        ariaLabel: p,
        density: `compact`,
        icon: v,
        isSelected: i,
        onSelect: o,
        rightText: b,
        title: x,
      })),
      (t[21] = l),
      (t[22] = i),
      (t[23] = o),
      (t[24] = f),
      (t[25] = x),
      (t[26] = p),
      (t[27] = v),
      (t[28] = b),
      (t[29] = C))
    : (C = t[29]);
  let w;
  return (
    t[30] !== u || t[31] !== C || t[32] !== m || t[33] !== h
      ? ((w = (0, Y.jsx)(u, { openWhen: m, tooltipContent: h, children: C })),
        (t[30] = u),
        (t[31] = C),
        (t[32] = m),
        (t[33] = h),
        (t[34] = w))
      : (w = t[34]),
    w
  );
}
function dr(e) {
  let t = (0, fr.c)(6),
    { direction: n, lowercase: r } = e;
  if (!(r !== void 0 && r)) {
    let e = gr[n],
      r;
    return (
      t[0] === e
        ? (r = t[1])
        : ((r = (0, Y.jsx)(M, { ...e })), (t[0] = e), (t[1] = r)),
      r
    );
  }
  switch (n) {
    case `up`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(M, { ...gr.upLowercase })), (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `right`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(M, { ...gr.rightLowercase })), (t[3] = e))
          : (e = t[3]),
        e
      );
    }
    case `down`: {
      let e;
      return (
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(M, { ...gr.downLowercase })), (t[4] = e))
          : (e = t[4]),
        e
      );
    }
    case `left`: {
      let e;
      return (
        t[5] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(M, { ...gr.leftLowercase })), (t[5] = e))
          : (e = t[5]),
        e
      );
    }
  }
}
var fr, pr, Y, mr, hr, gr;
function _r() {
  return (_r = e(() => {
    ((fr = Ve()),
      q(),
      (pr = ge()),
      R(),
      z(),
      He(),
      le(),
      Qt(),
      B(),
      Ke(),
      cr(),
      Pn(),
      nr(),
      In(),
      (Y = xe()),
      (mr = [`up`, `right`, `down`, `left`]),
      (hr = {
        up: ``,
        right: `rotate-90`,
        down: `rotate-180`,
        left: `-rotate-90`,
      }),
      (gr = d({
        none: {
          id: `settings.codexMicro.analog.none`,
          defaultMessage: `None`,
          description: `Short label for a Codex Micro analog direction with no action assigned`,
        },
        up: {
          id: `settings.codexMicro.analog.direction.up`,
          defaultMessage: `Up`,
          description: `Up direction label in the Codex Micro analog action dialog`,
        },
        right: {
          id: `settings.codexMicro.analog.direction.right`,
          defaultMessage: `Right`,
          description: `Right direction label in the Codex Micro analog action dialog`,
        },
        down: {
          id: `settings.codexMicro.analog.direction.down`,
          defaultMessage: `Down`,
          description: `Down direction label in the Codex Micro analog action dialog`,
        },
        left: {
          id: `settings.codexMicro.analog.direction.left`,
          defaultMessage: `Left`,
          description: `Left direction label in the Codex Micro analog action dialog`,
        },
        upLowercase: {
          id: `settings.codexMicro.analog.direction.up.lowercase`,
          defaultMessage: `up`,
          description: `Lowercase up direction label in the Codex Micro analog action dialog`,
        },
        rightLowercase: {
          id: `settings.codexMicro.analog.direction.right.lowercase`,
          defaultMessage: `right`,
          description: `Lowercase right direction label in the Codex Micro analog action dialog`,
        },
        downLowercase: {
          id: `settings.codexMicro.analog.direction.down.lowercase`,
          defaultMessage: `down`,
          description: `Lowercase down direction label in the Codex Micro analog action dialog`,
        },
        leftLowercase: {
          id: `settings.codexMicro.analog.direction.left.lowercase`,
          defaultMessage: `left`,
          description: `Lowercase left direction label in the Codex Micro analog action dialog`,
        },
      })));
  }))();
}
function vr(e) {
  let t = (0, yr.c)(29),
    {
      commands: n,
      noActionLabel: r,
      portalContainer: i,
      selectedAction: a,
      skills: s,
      triggerButton: c,
      onActionSelect: l,
    } = e,
    u = te(),
    [d, f] = (0, br.useState)(``),
    p;
  if (
    t[0] !== n ||
    t[1] !== u ||
    t[2] !== r ||
    t[3] !== l ||
    t[4] !== i?.ownerDocument.body ||
    t[5] !== d ||
    t[6] !== a ||
    t[7] !== s ||
    t[8] !== c
  ) {
    let e = Zn(n, d, u),
      m;
    t[10] === d
      ? (m = t[11])
      : ((m = (e) =>
          d.trim().length === 0 ||
          [e.name, o(e), Oe(e)].some((e) => Vt(e, d) > 0)),
        (t[10] = d),
        (t[11] = m));
    let h = Qn(s).filter(m),
      g;
    t[12] !== r || t[13] !== d
      ? ((g = d.trim().length === 0 || Vt(r, d) > 0),
        (t[12] = r),
        (t[13] = d),
        (t[14] = g))
      : (g = t[14]);
    let _ = g,
      v,
      y;
    t[15] !== u || t[16] !== d
      ? ((v = u.formatMessage({
          id: `settings.codexMicro.editor.action.insertText`,
          defaultMessage: `Insert text`,
          description: `Option for assigning custom composer text to a Codex Micro keycap`,
        })),
        (y = d.trim().length === 0 || Vt(v, d) > 0),
        (t[15] = u),
        (t[16] = d),
        (t[17] = v),
        (t[18] = y))
      : ((v = t[17]), (y = t[18]));
    let b = y,
      x;
    t[19] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((x = (e) => {
          e || f(``);
        }),
        (t[19] = x))
      : (x = t[19]);
    let S;
    t[20] === u
      ? (S = t[21])
      : ((S = u.formatMessage({
          id: `settings.codexMicro.editor.action.search.label`,
          defaultMessage: `Search actions for keycap`,
          description: `Accessible label for searching actions assignable to a Codex Micro keycap`,
        })),
        (t[20] = u),
        (t[21] = S));
    let C;
    t[22] === u
      ? (C = t[23])
      : ((C = u.formatMessage({
          id: `settings.codexMicro.editor.action.search.placeholder`,
          defaultMessage: `Search actions`,
          description: `Placeholder for searching actions assignable to a Codex Micro keycap`,
        })),
        (t[22] = u),
        (t[23] = C));
    let w;
    t[24] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((w = (e) => {
          f(e.currentTarget.value);
        }),
        (t[24] = w))
      : (w = t[24]);
    let T;
    (t[25] !== d || t[26] !== S || t[27] !== C
      ? ((T = (0, xr.jsx)(me.SearchInput, {
          className: `shrink-0`,
          "aria-label": S,
          placeholder: C,
          value: d,
          onChange: w,
        })),
        (t[25] = d),
        (t[26] = S),
        (t[27] = C),
        (t[28] = T))
      : (T = t[28]),
      (p = (0, xr.jsxs)(Re, {
        align: `end`,
        side: `top`,
        contentClassName: `overflow-hidden`,
        contentMaxHeight: `tall`,
        contentWidth: `panelWide`,
        portalContainer: i?.ownerDocument.body ?? null,
        onOpenChange: x,
        triggerButton: c,
        children: [
          T,
          _ || b || h.length > 0 || e.length > 0
            ? (0, xr.jsxs)(me.Section, {
                className: `min-h-0 flex-1 overflow-y-auto`,
                children: [
                  _
                    ? (0, xr.jsx)(me.Item, {
                        rightIcon:
                          a == null
                            ? (0, xr.jsx)(k, {
                                className: `text-info`,
                                "aria-hidden": !1,
                                asset: j,
                              })
                            : null,
                        onSelect: () => {
                          l(void 0);
                        },
                        children: r,
                      })
                    : null,
                  b
                    ? (0, xr.jsx)(me.Item, {
                        rightIcon:
                          a?.type === `composer-text`
                            ? (0, xr.jsx)(k, {
                                className: `text-info`,
                                "aria-hidden": !1,
                                asset: j,
                              })
                            : null,
                        SubText: (0, xr.jsx)(`span`, {
                          className: `text-xs text-codex-description`,
                          children: (0, xr.jsx)(M, {
                            id: `settings.codexMicro.editor.action.insertText.description`,
                            defaultMessage: `Add text to the active prompt without sending it`,
                            description: `Description of the custom composer text action for a Codex Micro keycap`,
                          }),
                        }),
                        onSelect: () => {
                          l({
                            type: `composer-text`,
                            text: a?.type === `composer-text` ? a.text : ``,
                          });
                        },
                        children: v,
                      })
                    : null,
                  e.map((e, t) =>
                    (0, xr.jsxs)(
                      br.Fragment,
                      {
                        children: [
                          _ || b || t > 0
                            ? (0, xr.jsx)(me.Separator, {})
                            : null,
                          (0, xr.jsx)(me.SectionLabel, { children: e.label }),
                          e.options.map((e) => {
                            let { command: t, description: n, title: r } = e;
                            return (0, xr.jsx)(
                              me.Item,
                              {
                                rightIcon:
                                  a?.type === `command` && t.id === a.commandId
                                    ? (0, xr.jsx)(k, {
                                        className: `text-info`,
                                        "aria-hidden": !1,
                                        asset: j,
                                      })
                                    : null,
                                SubText:
                                  n.length === 0
                                    ? null
                                    : (0, xr.jsx)(`span`, {
                                        className: `text-xs text-codex-description`,
                                        children: n,
                                      }),
                                onSelect: () => {
                                  l({ type: `command`, commandId: t.id });
                                },
                                children: r,
                              },
                              t.id,
                            );
                          }),
                        ],
                      },
                      e.id,
                    ),
                  ),
                  h.length === 0
                    ? null
                    : (0, xr.jsxs)(xr.Fragment, {
                        children: [
                          _ || b || e.length > 0
                            ? (0, xr.jsx)(me.Separator, {})
                            : null,
                          (0, xr.jsx)(me.SectionLabel, {
                            children: (0, xr.jsx)(M, {
                              id: `settings.codexMicro.editor.customShortcut.skills`,
                              defaultMessage: `Skills`,
                              description: `Section heading for skills assignable to a Codex Micro keycap`,
                            }),
                          }),
                          h.map((e) =>
                            (0, xr.jsx)(
                              me.Item,
                              {
                                rightIcon:
                                  a?.type === `skill` && a.skillPath === e.path
                                    ? (0, xr.jsx)(k, {
                                        className: `text-info`,
                                        "aria-hidden": !1,
                                        asset: j,
                                      })
                                    : null,
                                SubText: (0, xr.jsx)(`span`, {
                                  className: `text-xs text-codex-description`,
                                  children: Oe(e),
                                }),
                                onSelect: () => {
                                  l({
                                    type: `skill`,
                                    skillName: e.name,
                                    skillPath: e.path,
                                  });
                                },
                                children: o(e),
                              },
                              e.path,
                            ),
                          ),
                        ],
                      }),
                ],
              })
            : (0, xr.jsx)(me.Message, {
                centered: !0,
                children: (0, xr.jsx)(M, {
                  id: `settings.codexMicro.editor.action.search.noResults`,
                  defaultMessage: `No matching actions`,
                  description: `Empty search state for actions assignable to a Codex Micro keycap`,
                }),
              }),
        ],
      })),
      (t[0] = n),
      (t[1] = u),
      (t[2] = r),
      (t[3] = l),
      (t[4] = i?.ownerDocument.body),
      (t[5] = d),
      (t[6] = a),
      (t[7] = s),
      (t[8] = c),
      (t[9] = p));
  } else p = t[9];
  return p;
}
var yr, br, xr;
function Sr() {
  return (Sr = e(() => {
    ((yr = Ve()),
      P(),
      (br = ge()),
      R(),
      $t(),
      ze(),
      H(),
      N(),
      nr(),
      (xr = xe()));
  }))();
}
var X;
function Cr() {
  return (Cr = e(() => {
    (R(),
      (X = d({
        options: {
          id: `settings.codexMicro.options`,
          defaultMessage: `Options`,
          description: `Heading for Codex Micro device options`,
        },
        agentKeys: {
          id: `settings.codexMicro.agentKeys.label`,
          defaultMessage: `Agent keys`,
          description: `Label for choosing which tasks Codex Micro agent keys open`,
        },
        singleTapAgentKeys: {
          id: `settings.codexMicro.agentKeys.singleTap.label`,
          defaultMessage: `Focus Codex with a single tap`,
          description: `Label for the setting that focuses Codex and opens an assigned task with one agent-key tap`,
        },
        singleTapAgentKeysDescription: {
          id: `settings.codexMicro.agentKeys.singleTap.description`,
          defaultMessage: `Open the assigned task and focus the Codex window with a single tap instead of a double tap`,
          description: `Description for the setting that changes Codex Micro agent-key task navigation and window focus from double-tap to single-tap`,
        },
        customChats: {
          id: `settings.codexMicro.agentKeys.customChats`,
          defaultMessage: `Custom assignments`,
          description: `Option for assigning Codex Micro agent keys to individual tasks or actions`,
        },
        customChatsDescription: {
          id: `settings.codexMicro.agentKeys.customChatsDescription`,
          defaultMessage: `Choose a chat, shortcut, keycap, or skill for each key`,
          description: `Explanation of the Codex Micro custom agent source`,
        },
        connection: {
          id: `settings.codexMicro.connection.label`,
          defaultMessage: `Connection`,
          description: `Label for the Codex Micro connection state`,
        },
        connectionControlUnavailable: {
          id: `settings.codexMicro.connection.controlUnavailable`,
          defaultMessage: `Connected with limited functionality`,
          description: `Codex Micro connection status when keyboard input remains available but device controls cannot communicate`,
        },
        connectionControlUnavailableDescription: {
          id: `settings.codexMicro.connection.controlUnavailableDescriptionByDevice`,
          defaultMessage: `{deviceName} input remains available, but lighting and battery updates are temporarily unavailable`,
          description: `Explains that a connected Codex Micro or Creator Micro can still receive input while its device control channel is unavailable`,
        },
        connectionFailed: {
          id: `settings.codexMicro.connection.connectionFailed`,
          defaultMessage: `Connection failed`,
          description: `Codex Micro status when the app cannot connect to a detected device`,
        },
        connectionFailedDescription: {
          id: `settings.codexMicro.connection.connectionFailedDescriptionByDevice`,
          defaultMessage: `Codex found your {deviceName} but couldn't connect. Codex is reconnecting automatically. If the problem continues, reconnect it and check whether a keyboard remapper or security tool is blocking access.`,
          description: `Troubleshooting guidance shown when Codex cannot connect to a detected Codex Micro or Creator Micro`,
        },
        connectionProblem: {
          id: `settings.codexMicro.connection.problem`,
          defaultMessage: `Connection problem`,
          description: `Fallback Codex Micro error status`,
        },
        connectionProblemDescription: {
          id: `settings.codexMicro.connection.problemDescriptionByDevice`,
          defaultMessage: `Codex couldn't communicate with your {deviceName}. Codex is reconnecting automatically. If the problem continues, reconnect it and try again.`,
          description: `Fallback troubleshooting guidance for a Codex Micro or Creator Micro connection error`,
        },
        discoveryFailed: {
          id: `settings.codexMicro.connection.discoveryFailed`,
          defaultMessage: `Discovery failed`,
          description: `Codex Micro status when device discovery fails`,
        },
        discoveryFailedDescription: {
          id: `settings.codexMicro.connection.discoveryFailedDescriptionByDevice`,
          defaultMessage: `Codex couldn't check for your {deviceName}. Codex will try again automatically. If the problem continues, reconnect the device or restart Codex.`,
          description: `Troubleshooting guidance shown when Codex Micro or Creator Micro device discovery fails`,
        },
        transportUnavailable: {
          id: `settings.codexMicro.connection.transportUnavailable`,
          defaultMessage: `Connection interrupted`,
          description: `Codex Micro status when an active device connection becomes unusable`,
        },
        transportUnavailableDescription: {
          id: `settings.codexMicro.connection.transportUnavailableDescriptionByDevice`,
          defaultMessage: `Codex lost communication with your {deviceName} and is reconnecting automatically. If your computer still shows the device and the problem continues, a keyboard remapper or security tool may be blocking access. Check that tool's device rules, reconnect {deviceName}, or contact IT if it is managed.`,
          description: `Troubleshooting guidance shown when the Codex Micro or Creator Micro transport becomes unusable`,
        },
        inputMonitoring: {
          id: `settings.codexMicro.inputMonitoring.label`,
          defaultMessage: `Input Monitoring`,
          description: `Label for the macOS Input Monitoring permission state`,
        },
        microphoneKey: {
          id: `settings.codexMicro.microphoneKey.label`,
          defaultMessage: `Microphone key`,
          description: `Label for choosing how the Codex Micro microphone key works`,
        },
        microphoneKeyDescription: {
          id: `settings.codexMicro.microphoneKey.description`,
          defaultMessage: `Choose how the microphone key works`,
          description: `Description for the Codex Micro microphone-key mode setting`,
        },
        separateMicrophoneKeys: {
          id: `settings.codexMicro.microphoneKey.split.label`,
          defaultMessage: `Use separate microphone keys`,
          description: `Label for the setting that maps the two switches beneath the wide Codex Micro microphone key independently`,
        },
        separateMicrophoneKeysDescription: {
          id: `settings.codexMicro.microphoneKey.split.description`,
          defaultMessage: `Map the two switches beneath the wide key separately`,
          description: `Description for the setting that maps the two switches beneath the wide Codex Micro microphone key independently`,
        },
        microphoneKeyPushToTalk: {
          id: `settings.codexMicro.microphoneKey.pushToTalk`,
          defaultMessage: `Push to talk`,
          description: `Option that uses the Codex Micro microphone key for dictation`,
        },
        microphoneKeyPushToTalkDescription: {
          id: `settings.codexMicro.microphoneKey.pushToTalkDescription`,
          defaultMessage: `Hold to dictate or double-tap to keep recording`,
          description: `Explanation of the Codex Micro push-to-talk mode`,
        },
        microphoneKeyVoiceChat: {
          id: `settings.codexMicro.microphoneKey.voiceChat`,
          defaultMessage: `Voice Chat`,
          description: `Option that uses the Codex Micro microphone key for Voice Chat`,
        },
        microphoneKeyVoiceChatDescription: {
          id: `settings.codexMicro.microphoneKey.voiceChatDescription`,
          defaultMessage: `Tap to start a Voice Chat or toggle your microphone, then hold to end`,
          description: `Explanation of the Codex Micro Voice Chat mode`,
        },
        microphoneKeyStartVoiceChat: {
          id: `settings.codexMicro.microphoneKey.startVoiceChat`,
          defaultMessage: `Start a Voice Chat`,
          description: `Codex Micro microphone key action for starting a Voice Chat`,
        },
        keyboardLayout: {
          id: `settings.codexMicro.keyboardLayout.title`,
          defaultMessage: `Layout`,
          description: `Heading for the Codex Micro hardware layout preview`,
        },
        knob: {
          id: `settings.codexMicro.knob.label`,
          defaultMessage: `Knob`,
          description: `Label for choosing what the Codex Micro knob controls`,
        },
        knobDescription: {
          id: `settings.codexMicro.knob.description`,
          defaultMessage: `Choose what turning the knob controls`,
          description: `Description for the Codex Micro knob mode setting`,
        },
        knobCustom: {
          id: `settings.codexMicro.knob.custom`,
          defaultMessage: `Custom assignments`,
          description: `Option for assigning custom actions to each Codex Micro knob gesture`,
        },
        knobCustomDescription: {
          id: `settings.codexMicro.knob.customDescription`,
          defaultMessage: `Choose an action for each turn, click, and long press`,
          description: `Explanation of the Codex Micro custom knob assignment mode`,
        },
        knobComposerNavigation: {
          id: `settings.codexMicro.knob.composerNavigation`,
          defaultMessage: `Composer navigation`,
          description: `Option label for using the Codex Micro knob to move among controls and options in the prompt and message input area`,
        },
        knobComposerNavigationDescription: {
          id: `settings.codexMicro.knob.composerNavigationDescription`,
          defaultMessage: `Move through composer controls and options`,
          description: `Supporting text explaining that this Codex Micro knob mode moves among controls and options in the prompt and message input area`,
        },
        knobComposerNavigationTurnRight: {
          id: `settings.codexMicro.knob.composerNavigationTurnRight`,
          defaultMessage: `Move to the previous control or option`,
          description: `Action performed when turning the Codex Micro knob clockwise in composer navigation mode`,
        },
        knobComposerNavigationTurnLeft: {
          id: `settings.codexMicro.knob.composerNavigationTurnLeft`,
          defaultMessage: `Move to the next control or option`,
          description: `Action performed when turning the Codex Micro knob counterclockwise in composer navigation mode`,
        },
        knobComposerNavigationClick: {
          id: `settings.codexMicro.knob.composerNavigationClick`,
          defaultMessage: `Open or select the highlighted control`,
          description: `Action performed when clicking the Codex Micro knob in composer navigation mode`,
        },
        knobReasoning: {
          id: `settings.codexMicro.knob.reasoning`,
          defaultMessage: `Reasoning only`,
          description: `Option for controlling reasoning effort with the Codex Micro knob`,
        },
        knobReasoningDescription: {
          id: `settings.codexMicro.knob.reasoningDescription`,
          defaultMessage: `Open and adjust reasoning effort`,
          description: `Explanation of the Codex Micro reasoning-only knob mode`,
        },
        knobReasoningTurnRight: {
          id: `settings.codexMicro.knob.reasoningTurnRight`,
          defaultMessage: `Decrease reasoning effort`,
          description: `Action performed when turning the Codex Micro knob clockwise in reasoning-only mode`,
        },
        knobReasoningTurnLeft: {
          id: `settings.codexMicro.knob.reasoningTurnLeft`,
          defaultMessage: `Increase reasoning effort`,
          description: `Action performed when turning the Codex Micro knob counterclockwise in reasoning-only mode`,
        },
        knobReasoningClick: {
          id: `settings.codexMicro.knob.reasoningClick`,
          defaultMessage: `Open the slider or advanced options`,
          description: `Action performed when clicking the Codex Micro knob in reasoning-only mode`,
        },
        knobConversationScroll: {
          id: `settings.codexMicro.knob.conversationScroll`,
          defaultMessage: `Conversation scrolling`,
          description: `Option for scrolling the active conversation with the Codex Micro knob`,
        },
        knobConversationScrollDescription: {
          id: `settings.codexMicro.knob.conversationScrollDescription`,
          defaultMessage: `Scroll through the active conversation`,
          description: `Explanation of the Codex Micro conversation-scrolling knob mode`,
        },
        knobConversationScrollTurnRight: {
          id: `settings.codexMicro.knob.conversationScrollTurnRight`,
          defaultMessage: `Scroll up the conversation`,
          description: `Action performed when turning the Codex Micro knob clockwise in conversation-scrolling mode`,
        },
        knobConversationScrollTurnLeft: {
          id: `settings.codexMicro.knob.conversationScrollTurnLeft`,
          defaultMessage: `Scroll down the conversation`,
          description: `Action performed when turning the Codex Micro knob counterclockwise in conversation-scrolling mode`,
        },
        knobConversationScrollClick: {
          id: `settings.codexMicro.knob.conversationScrollClick`,
          defaultMessage: `Jump to the latest message`,
          description: `Action performed when clicking the Codex Micro knob in conversation-scrolling mode`,
        },
        lightingBrightness: {
          id: `settings.codexMicro.lightingBrightness.label`,
          defaultMessage: `Brightness`,
          description: `Label for the Codex Micro lighting brightness setting`,
        },
        lightingBrightnessDescription: {
          id: `settings.codexMicro.lightingBrightness.descriptionByDevice`,
          defaultMessage: `Adjusts the brightness of all {deviceName} lighting`,
          description: `Description for the Codex Micro or Creator Micro lighting brightness setting`,
        },
        lightingAutoOff: {
          id: `settings.codexMicro.lightingAutoOff.label`,
          defaultMessage: `Auto-dim`,
          description: `Label for the Codex Micro lighting auto-dim setting`,
        },
        lightingAutoOffDescription: {
          id: `settings.codexMicro.lightingAutoOff.descriptionByDevice`,
          defaultMessage: `Turns lighting off after inactivity and back on when you use {deviceName} or an agent key changes color or state`,
          description: `Description for the Codex Micro or Creator Micro lighting auto-dim setting`,
        },
        lightingAutoOffOff: {
          id: `settings.codexMicro.lightingAutoOff.off`,
          defaultMessage: `Off`,
          description: `Option that keeps Codex Micro lighting on indefinitely`,
        },
        lightingAutoOff30Seconds: {
          id: `settings.codexMicro.lightingAutoOff.thirtySeconds`,
          defaultMessage: `30 seconds`,
          description: `Codex Micro lighting auto-off interval of 30 seconds`,
        },
        lightingAutoOff1Minute: {
          id: `settings.codexMicro.lightingAutoOff.oneMinute`,
          defaultMessage: `1 minute`,
          description: `Codex Micro lighting auto-off interval of 1 minute`,
        },
        lightingAutoOff3Minutes: {
          id: `settings.codexMicro.lightingAutoOff.threeMinutes`,
          defaultMessage: `3 minutes`,
          description: `Codex Micro lighting auto-off interval of 3 minutes`,
        },
        lightingAutoOff10Minutes: {
          id: `settings.codexMicro.lightingAutoOff.tenMinutes`,
          defaultMessage: `10 minutes`,
          description: `Codex Micro lighting auto-off interval of 10 minutes`,
        },
        lightingAutoOff30Minutes: {
          id: `settings.codexMicro.lightingAutoOff.thirtyMinutes`,
          defaultMessage: `30 minutes`,
          description: `Codex Micro lighting auto-off interval of 30 minutes`,
        },
        lightingAutoOff1Hour: {
          id: `settings.codexMicro.lightingAutoOff.oneHour`,
          defaultMessage: `1 hour`,
          description: `Codex Micro lighting auto-off interval of 1 hour`,
        },
        pinnedChats: {
          id: `settings.codexMicro.agentKeys.pinnedChats`,
          defaultMessage: `Pinned chats`,
          description: `Option for mapping Codex Micro agent keys to pinned tasks`,
        },
        pinnedChatsDescription: {
          id: `settings.codexMicro.agentKeys.pinnedChatsDescription`,
          defaultMessage: `First six chats in Pinned`,
          description: `Explanation of the Codex Micro pinned tasks agent source`,
        },
        priorityChats: {
          id: `settings.codexMicro.agentKeys.priorityChats`,
          defaultMessage: `Priority chats`,
          description: `Option for mapping Codex Micro agent keys to priority tasks`,
        },
        priorityChatsDescription: {
          id: `settings.codexMicro.agentKeys.priorityChatsDescription`,
          defaultMessage: `Waiting, unread, and active chats first`,
          description: `Explanation of the Codex Micro priority tasks agent source`,
        },
        recentChats: {
          id: `settings.codexMicro.agentKeys.recentChats`,
          defaultMessage: `Most recent chats`,
          description: `Option for mapping Codex Micro agent keys to the most recently updated tasks`,
        },
        recentChatsDescription: {
          id: `settings.codexMicro.agentKeys.recentChatsDescription`,
          defaultMessage: `First six recently updated chats, pinned or unpinned`,
          description: `Explanation of the Codex Micro most recent tasks agent source`,
        },
      })));
  }))();
}
function wr(e) {
  let t = (0, Dr.c)(66),
    {
      commands: r,
      defaultOpen: i,
      deviceName: a,
      isPressed: o,
      mapping: s,
      open: c,
      pulse: l,
      skills: u,
      onActionChange: d,
      onOpenChange: f,
    } = e,
    p = i !== void 0 && i,
    m = te(),
    [h, g] = (0, Or.useState)(p),
    [_, y] = (0, Or.useState)(``),
    [b, x] = (0, Or.useState)(`left`),
    S = c ?? h,
    C;
  t[0] === u ? (C = t[1]) : ((C = Qn(u)), (t[0] = u), (t[1] = C));
  let w = C,
    T;
  t[2] !== c || t[3] !== f
    ? ((T = function (e) {
        (c ?? g(e), f?.(e), e || y(``));
      }),
      (t[2] = c),
      (t[3] = f),
      (t[4] = T))
    : (T = t[4]);
  let E = T,
    D;
  t[5] !== s || t[6] !== w
    ? ((D = (0, Z.jsx)(Tr, { mapping: s, skills: w })),
      (t[5] = s),
      (t[6] = w),
      (t[7] = D))
    : (D = t[7]);
  let k;
  t[8] !== a || t[9] !== m
    ? ((k = m.formatMessage(
        {
          id: `settings.codexMicro.keyboardLayout.knob.configureByDevice`,
          defaultMessage: `Configure {deviceName} knob actions`,
          description: `Accessible label for opening the Codex Micro or Creator Micro knob action mapping editor`,
        },
        { deviceName: a },
      )),
      (t[8] = a),
      (t[9] = m),
      (t[10] = k))
    : (k = t[10]);
  let A;
  t[11] !== o || t[12] !== l
    ? ((A = (0, Z.jsx)(Hn, { isPressed: o, pulse: l })),
      (t[11] = o),
      (t[12] = l),
      (t[13] = A))
    : (A = t[13]);
  let j;
  t[14] !== k || t[15] !== A
    ? ((j = (0, Z.jsx)(`button`, {
        type: `button`,
        "aria-label": k,
        className: `group relative z-10 m-auto size-full cursor-interaction`,
        children: A,
      })),
      (t[14] = k),
      (t[15] = A),
      (t[16] = j))
    : (j = t[16]);
  let N;
  t[17] !== D || t[18] !== j
    ? ((N = (0, Z.jsx)(se, {
        align: `start`,
        delayOpen: !0,
        disablePadding: !0,
        tooltipMaxWidth: `18rem`,
        tooltipContent: D,
        children: j,
      })),
      (t[17] = D),
      (t[18] = j),
      (t[19] = N))
    : (N = t[19]);
  let P;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, Z.jsx)(be, {
        children: (0, Z.jsx)(M, {
          id: `settings.codexMicro.encoder.title`,
          defaultMessage: `Knob`,
          description: `Title of the Codex Micro knob action mapping dialog`,
        }),
      })),
      (t[20] = P))
    : (P = t[20]);
  let F;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, Z.jsx)(O, {
        children: (0, Z.jsx)(v, {
          title: P,
          subtitle: (0, Z.jsx)(n, {
            children: (0, Z.jsx)(M, {
              id: `settings.codexMicro.encoder.description`,
              defaultMessage: `Choose what each knob gesture triggers`,
              description: `Description of the Codex Micro knob action mapping dialog`,
            }),
          }),
        }),
      })),
      (t[21] = F))
    : (F = t[21]);
  let I;
  t[22] !== o || t[23] !== l
    ? ((I = (0, Z.jsx)(`div`, {
        className: `size-20 justify-self-center`,
        children: (0, Z.jsx)(Hn, { isPressed: o, pulse: l }),
      })),
      (t[22] = o),
      (t[23] = l),
      (t[24] = I))
    : (I = t[24]);
  let L;
  t[25] === m
    ? (L = t[26])
    : ((L = m.formatMessage({
        id: `settings.codexMicro.encoder.inputGroup.label`,
        defaultMessage: `Knob gesture mappings`,
        description: `Accessible label for the Codex Micro knob gesture mapping group`,
      })),
      (t[25] = m),
      (t[26] = L));
  let R;
  t[27] !== s || t[28] !== w || t[29] !== b
    ? ((R = kr.map((e) =>
        (0, Z.jsx)(
          Er,
          {
            action: s[e],
            input: e,
            isSelected: b === e,
            skills: w,
            onSelect: () => {
              x(e);
            },
          },
          e,
        ),
      )),
      (t[27] = s),
      (t[28] = w),
      (t[29] = b),
      (t[30] = R))
    : (R = t[30]);
  let z;
  t[31] !== L || t[32] !== R
    ? ((z = (0, Z.jsx)(`div`, {
        "aria-label": L,
        className: `flex min-w-0 flex-col gap-1`,
        role: `group`,
        children: R,
      })),
      (t[31] = L),
      (t[32] = R),
      (t[33] = z))
    : (z = t[33]);
  let B;
  t[34] !== I || t[35] !== z
    ? ((B = (0, Z.jsx)(O, {
        children: (0, Z.jsxs)(`div`, {
          className: `grid grid-cols-[8rem_minmax(0,1fr)] items-center gap-5`,
          children: [I, z],
        }),
      })),
      (t[34] = I),
      (t[35] = z),
      (t[36] = B))
    : (B = t[36]);
  let V;
  t[37] === b
    ? (V = t[38])
    : ((V = (0, Z.jsx)(M, {
        id: `settings.codexMicro.encoder.assign`,
        defaultMessage: `{input, select, left {Assign left turn} right {Assign right turn} click {Assign click} longPress {Assign long press} other {Assign knob gesture}}`,
        description: `Label above action choices for a Codex Micro knob gesture`,
        values: { input: b },
      })),
      (t[37] = b),
      (t[38] = V));
  let H;
  t[39] === m
    ? (H = t[40])
    : ((H = m.formatMessage({
        id: `settings.codexMicro.encoder.search.label`,
        defaultMessage: `Search knob actions and skills`,
        description: `Accessible label for searching actions and skills in the Codex Micro knob mapping dialog`,
      })),
      (t[39] = m),
      (t[40] = H));
  let U = s[b],
    W;
  t[41] !== d || t[42] !== b
    ? ((W = (e) => {
        d(b, e);
      }),
      (t[41] = d),
      (t[42] = b),
      (t[43] = W))
    : (W = t[43]);
  let G;
  t[44] !== r ||
  t[45] !== _ ||
  t[46] !== u ||
  t[47] !== V ||
  t[48] !== H ||
  t[49] !== U ||
  t[50] !== W
    ? ((G = (0, Z.jsx)(rr, {
        commands: r,
        heading: V,
        searchAriaLabel: H,
        searchQuery: _,
        selectedAction: U,
        skills: u,
        onActionChange: W,
        onSearchQueryChange: y,
      })),
      (t[44] = r),
      (t[45] = _),
      (t[46] = u),
      (t[47] = V),
      (t[48] = H),
      (t[49] = U),
      (t[50] = W),
      (t[51] = G))
    : (G = t[51]);
  let K;
  t[52] === E
    ? (K = t[53])
    : ((K = () => {
        E(!1);
      }),
      (t[52] = E),
      (t[53] = K));
  let q;
  t[54] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, Z.jsx)(M, {
        id: `settings.codexMicro.encoder.done`,
        defaultMessage: `Done`,
        description: `Button that closes the Codex Micro knob action mapping dialog`,
      })),
      (t[54] = q))
    : (q = t[54]);
  let J;
  t[55] === K
    ? (J = t[56])
    : ((J = (0, Z.jsx)(O, {
        children: (0, Z.jsx)(ae, {
          children: (0, Z.jsx)(ee, {
            color: `primary`,
            onClick: K,
            children: q,
          }),
        }),
      })),
      (t[55] = K),
      (t[56] = J));
  let re;
  t[57] !== B || t[58] !== G || t[59] !== J
    ? ((re = (0, Z.jsxs)(ne, {
        className: `max-h-[min(680px,calc(100vh-4rem))] min-h-0 gap-0 overflow-hidden`,
        children: [F, B, G, J],
      })),
      (t[57] = B),
      (t[58] = G),
      (t[59] = J),
      (t[60] = re))
    : (re = t[60]);
  let ie;
  return (
    t[61] !== S || t[62] !== E || t[63] !== re || t[64] !== N
      ? ((ie = (0, Z.jsx)(ue, {
          open: S,
          size: `wide`,
          onOpenChange: E,
          triggerContent: N,
          children: re,
        })),
        (t[61] = S),
        (t[62] = E),
        (t[63] = re),
        (t[64] = N),
        (t[65] = ie))
      : (ie = t[65]),
    ie
  );
}
function Tr(e) {
  let t = (0, Dr.c)(8),
    { mapping: n, skills: r } = e,
    i = te(),
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, Z.jsx)(`span`, {
        className: `text-xs font-semibold`,
        children: (0, Z.jsx)(M, {
          id: `settings.codexMicro.keyboardLayout.knobTooltip.title`,
          defaultMessage: `Knob controls`,
          description: `Title for the tooltip describing Codex Micro encoder knob controls`,
        }),
      })),
      (t[0] = a))
    : (a = t[0]);
  let o;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Z.jsx)(`span`, {
        className: `text-xs opacity-65`,
        children: (0, Z.jsx)(M, { ...X.knobCustomDescription }),
      })),
      (t[1] = o))
    : (o = t[1]);
  let s;
  t[2] !== i || t[3] !== n || t[4] !== r
    ? ((s = kr.map((e) =>
        (0, Z.jsxs)(
          Or.Fragment,
          {
            children: [
              (0, Z.jsx)(`dt`, {
                className: `font-medium whitespace-nowrap`,
                children: (0, Z.jsx)(M, {
                  ...jr.gesture,
                  values: { input: e },
                }),
              }),
              (0, Z.jsx)(`dd`, {
                className: `opacity-65`,
                children:
                  n[e] == null ? i.formatMessage(jr.none) : Fn(n[e], r, i),
              }),
            ],
          },
          e,
        ),
      )),
      (t[2] = i),
      (t[3] = n),
      (t[4] = r),
      (t[5] = s))
    : (s = t[5]);
  let c;
  return (
    t[6] === s
      ? (c = t[7])
      : ((c = (0, Z.jsxs)(`div`, {
          className: `flex w-64 flex-col gap-2.5 p-3`,
          children: [
            a,
            o,
            (0, Z.jsx)(`dl`, {
              className: `grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 text-xs leading-4`,
              children: s,
            }),
          ],
        })),
        (t[6] = s),
        (t[7] = c)),
    c
  );
}
function Er(e) {
  let t = (0, Dr.c)(31),
    { action: n, input: r, isSelected: i, skills: a, onSelect: o } = e,
    s = te(),
    c,
    l,
    u,
    d,
    f,
    p,
    m;
  t[0] !== n || t[1] !== r || t[2] !== s || t[3] !== i || t[4] !== a
    ? ((u = n == null ? s.formatMessage(jr.none) : Fn(n, a, s)),
      (l = se),
      (p = `trigger-overflows`),
      (m = u),
      (c = ut),
      (d = i ? `true` : void 0),
      (f = s.formatMessage(
        {
          id: `settings.codexMicro.encoder.mapping`,
          defaultMessage: `{input, select, left {Turn left} right {Turn right} click {Click} longPress {Press and hold} other {Knob gesture}}: {action}`,
          description: `Accessible label for a Codex Micro knob gesture and its assigned action`,
        },
        { action: u, input: r },
      )),
      (t[0] = n),
      (t[1] = r),
      (t[2] = s),
      (t[3] = i),
      (t[4] = a),
      (t[5] = c),
      (t[6] = l),
      (t[7] = u),
      (t[8] = d),
      (t[9] = f),
      (t[10] = p),
      (t[11] = m))
    : ((c = t[5]),
      (l = t[6]),
      (u = t[7]),
      (d = t[8]),
      (f = t[9]),
      (p = t[10]),
      (m = t[11]));
  let h = Ar[r],
    g = n == null,
    _;
  t[12] !== u || t[13] !== g
    ? ((_ = (0, Z.jsx)(ir, { compact: !0, title: u, unassigned: g })),
      (t[12] = u),
      (t[13] = g),
      (t[14] = _))
    : (_ = t[14]);
  let v;
  t[15] === r
    ? (v = t[16])
    : ((v = (0, Z.jsx)(M, { ...jr.gesture, values: { input: r } })),
      (t[15] = r),
      (t[16] = v));
  let y;
  t[17] !== c ||
  t[18] !== i ||
  t[19] !== o ||
  t[20] !== d ||
  t[21] !== f ||
  t[22] !== h ||
  t[23] !== _ ||
  t[24] !== v
    ? ((y = (0, Z.jsx)(c, {
        ariaCurrent: d,
        ariaLabel: f,
        density: `compact`,
        icon: h,
        isSelected: i,
        onSelect: o,
        rightText: _,
        title: v,
      })),
      (t[17] = c),
      (t[18] = i),
      (t[19] = o),
      (t[20] = d),
      (t[21] = f),
      (t[22] = h),
      (t[23] = _),
      (t[24] = v),
      (t[25] = y))
    : (y = t[25]);
  let b;
  return (
    t[26] !== l || t[27] !== p || t[28] !== m || t[29] !== y
      ? ((b = (0, Z.jsx)(l, { openWhen: p, tooltipContent: m, children: y })),
        (t[26] = l),
        (t[27] = p),
        (t[28] = m),
        (t[29] = y),
        (t[30] = b))
      : (b = t[30]),
    b
  );
}
var Dr, Or, Z, kr, Ar, jr;
function Mr() {
  return (Mr = e(() => {
    ((Dr = Ve()),
      Pe(),
      Ae(),
      (Or = ge()),
      R(),
      z(),
      He(),
      le(),
      H(),
      Qt(),
      B(),
      Nt(),
      cr(),
      Pn(),
      nr(),
      In(),
      Cr(),
      (Z = xe()),
      (kr = [`left`, `right`, `click`, `longPress`]),
      (Ar = {
        left: (0, Z.jsx)(k, {
          className: `shrink-0`,
          "aria-hidden": !1,
          asset: _e,
        }),
        right: (0, Z.jsx)(k, {
          className: `shrink-0 -scale-x-100`,
          "aria-hidden": !1,
          asset: _e,
        }),
        click: (0, Z.jsx)(k, {
          className: `shrink-0`,
          "aria-hidden": !1,
          asset: L,
        }),
        longPress: (0, Z.jsx)(Yt, { className: `size-4 shrink-0` }),
      }),
      (jr = d({
        gesture: {
          id: `settings.codexMicro.encoder.gesture`,
          defaultMessage: `{input, select, left {Turn left} right {Turn right} click {Click} longPress {Press and hold} other {Knob gesture}}`,
          description: `Label for a Codex Micro knob gesture`,
        },
        none: {
          id: `settings.codexMicro.encoder.none`,
          defaultMessage: `None`,
          description: `Short label for a Codex Micro knob gesture with no action assigned`,
        },
      })));
  }))();
}
function Nr({
  onClose: e,
  onConfirm: t,
  title: r = (0, Pr.jsx)(M, {
    id: `settings.codexMicro.keyboardLayout.resetConfirmation.title`,
    defaultMessage: `Reset keyboard layout?`,
    description: `Title for the dialog confirming a Codex Micro keyboard layout reset`,
  }),
  description: i = (0, Pr.jsx)(M, {
    id: `settings.codexMicro.keyboardLayout.resetConfirmation.description`,
    defaultMessage: `This restores the command keys and analog stick to their default assignments without changing your agent key mode or custom chat assignments`,
    description: `Explanation shown before resetting the Codex Micro keyboard layout`,
  }),
  cancel: a = (0, Pr.jsx)(M, {
    id: `settings.codexMicro.keyboardLayout.resetConfirmation.cancel`,
    defaultMessage: `Cancel`,
    description: `Button that cancels resetting the Codex Micro keyboard layout`,
  }),
  confirm: o = (0, Pr.jsx)(M, {
    id: `settings.codexMicro.keyboardLayout.resetConfirmation.confirm`,
    defaultMessage: `Reset layout`,
    description: `Button that confirms resetting the Codex Micro keyboard layout`,
  }),
}) {
  return (0, Pr.jsx)(ue, {
    open: !0,
    showDialogClose: !1,
    size: `compact`,
    onOpenChange: (t) => {
      t || e();
    },
    children: (0, Pr.jsxs)(ne, {
      as: `form`,
      onSubmit: (n) => {
        (n.preventDefault(), t(), e());
      },
      children: [
        (0, Pr.jsx)(be, { className: `sr-only`, children: r }),
        (0, Pr.jsx)(n, { className: `sr-only`, children: i }),
        (0, Pr.jsx)(O, { children: (0, Pr.jsx)(v, { title: r, subtitle: i }) }),
        (0, Pr.jsx)(O, {
          children: (0, Pr.jsxs)(ae, {
            children: [
              (0, Pr.jsx)(ee, { color: `secondary`, onClick: e, children: a }),
              (0, Pr.jsx)(ee, { color: `danger`, type: `submit`, children: o }),
            ],
          }),
        }),
      ],
    }),
  });
}
var Pr;
function Fr() {
  return (Fr = e(() => {
    (R(), z(), He(), le(), (Pr = xe()));
  }))();
}
function Ir(e) {
  let t = (0, Lr.c)(11),
    { deviceName: n, onClose: r, onConfirm: i } = e,
    a;
  t[0] === n
    ? (a = t[1])
    : ((a = (0, Rr.jsx)(M, {
        id: `settings.codexMicro.connection.removeConfirmation.title`,
        defaultMessage: `Remove {deviceName}?`,
        description: `Title for the dialog confirming removal of an unavailable Codex Micro or Creator Micro connection from Codex`,
        values: { deviceName: n },
      })),
      (t[0] = n),
      (t[1] = a));
  let o;
  t[2] === n
    ? (o = t[3])
    : ((o = (0, Rr.jsx)(M, {
        id: `settings.codexMicro.connection.removeConfirmation.description`,
        defaultMessage: `This removes {deviceName} from Codex without changing its preferences, custom chat assignments, or Bluetooth pairing. Reconnect the device to add it again.`,
        description: `Explanation shown before removing an unavailable Codex Micro or Creator Micro connection from Codex`,
        values: { deviceName: n },
      })),
      (t[2] = n),
      (t[3] = o));
  let s, c;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, Rr.jsx)(M, {
        id: `settings.codexMicro.connection.removeConfirmation.cancel`,
        defaultMessage: `Cancel`,
        description: `Button that cancels removing an unavailable Codex Micro or Creator Micro connection`,
      })),
      (c = (0, Rr.jsx)(M, {
        id: `settings.codexMicro.connection.removeConfirmation.confirm`,
        defaultMessage: `Remove connection`,
        description: `Button that confirms removing an unavailable Codex Micro or Creator Micro connection from Codex`,
      })),
      (t[4] = s),
      (t[5] = c))
    : ((s = t[4]), (c = t[5]));
  let l;
  return (
    t[6] !== r || t[7] !== i || t[8] !== a || t[9] !== o
      ? ((l = (0, Rr.jsx)(Nr, {
          onClose: r,
          onConfirm: i,
          title: a,
          description: o,
          cancel: s,
          confirm: c,
        })),
        (t[6] = r),
        (t[7] = i),
        (t[8] = a),
        (t[9] = o),
        (t[10] = l))
      : (l = t[10]),
    l
  );
}
var Lr, Rr;
function zr() {
  return (zr = e(() => {
    ((Lr = Ve()), R(), Fr(), (Rr = xe()));
  }))();
}
function Br(e) {
  let t = (0, Gr.c)(5),
    n = Fe(_),
    { data: r, isLoading: i } = jt(),
    a = r === void 0 ? [] : r,
    { remoteConnections: o } = Ht(),
    s = ct(o) ?? [],
    { data: c } = Je(he),
    l = Je(Rt),
    u;
  t[0] === e ? (u = t[1]) : ((u = e.trim()), (t[0] = e), (t[1] = u));
  let d = u,
    p = Wt(d, Jr),
    m = [f, ...s.map(Ur).sort(Hr)],
    { data: h, isFetching: g } = ve({
      queryKey: [`codex-micro-custom-thread-search`, m, p],
      queryFn: async () =>
        (
          await Promise.allSettled(
            m.map((e) => K(n, e).searchThreads({ query: p, limit: qr })),
          )
        ).flatMap(Vr),
      enabled: p.length > 0,
      staleTime: oe.THIRTY_SECONDS,
    }),
    v = p === d,
    y = Je(
      V(
        _,
        (e) => {
          let { get: t } = e;
          return Wr({
            asyncResults: v ? h : void 0,
            cloudTasks: c,
            conversationsMeta: a,
            getSearchTitle: (e) => tn(t, e),
            hostIds: new Set(m),
            projectLabelByThreadKey: l,
            query: d,
            limit: qr,
          });
        },
        { isEqual: Kr.default },
      ),
    ),
    b = i || (d.length > 0 && (!v || g)),
    x;
  return (
    t[2] !== y || t[3] !== b
      ? ((x = { loading: b, options: y }), (t[2] = y), (t[3] = b), (t[4] = x))
      : (x = t[4]),
    x
  );
}
function Vr(e) {
  return e.status === `fulfilled` ? e.value : [];
}
function Hr(e, t) {
  return e.localeCompare(t);
}
function Ur(e) {
  return e.hostId;
}
function Wr({
  asyncResults: e,
  cloudTasks: t,
  conversationsMeta: n,
  getSearchTitle: r,
  hostIds: i,
  limit: a,
  projectLabelByThreadKey: o,
  query: s,
}) {
  let c = Gt({
    cloudTasks: t,
    conversationsMeta: n,
    getSearchTitle: r,
    hostIds: i,
    projectLabelByThreadKey: o,
  });
  return (
    s.length === 0
      ? [...c].sort((e, t) => t.updatedAt - e.updatedAt).slice(0, a)
      : zt({
          asyncResults: e ?? [],
          loadedChatSearchResults: c,
          limit: a,
          query: s,
        })
  ).flatMap((e) =>
    e.kind === `chatgpt`
      ? []
      : [
          {
            assignment: {
              hostId: e.kind === `local` ? e.hostId : null,
              threadKey: e.threadKey,
              title: e.title?.trim() || e.searchTitle,
            },
            result: e,
          },
        ],
  );
}
var Gr, Kr, qr, Jr;
function Yr() {
  return (Yr = e(() => {
    ((Gr = Ve()),
      Ue(),
      (Kr = t(A(), 1)),
      Se(),
      re(),
      Dt(),
      Lt(),
      wt(),
      en(),
      E(),
      D(),
      lt(),
      Mt(),
      an(),
      y(),
      Tt(),
      (qr = 30),
      (Jr = 150));
  }))();
}
function Xr(e) {
  let t = (0, ti.c)(103),
    { agentKeyId: r, commands: i, skills: a, onOpenChange: s } = e,
    c = Fe(_),
    l = te(),
    u = Je(An) ?? On,
    d = u[r],
    [f, p] = (0, ni.useState)(
      d == null || `threadKey` in d
        ? `chat`
        : d.type === `command`
          ? `shortcut`
          : d.type,
    ),
    [m, g] = (0, ni.useState)(``),
    y;
  t[0] === m ? (y = t[1]) : ((y = m.trim()), (t[0] = m), (t[1] = y));
  let b = y,
    { loading: x, options: S } = Br(f === `chat` ? b : ``),
    C,
    w,
    E,
    D,
    A,
    N,
    P,
    F,
    I,
    L,
    R,
    z,
    B,
    V,
    H,
    U,
    W,
    G;
  if (
    t[2] !== r ||
    t[3] !== f ||
    t[4] !== u ||
    t[5] !== S ||
    t[6] !== i ||
    t[7] !== l ||
    t[8] !== x ||
    t[9] !== s ||
    t[10] !== c ||
    t[11] !== m ||
    t[12] !== d ||
    t[13] !== a ||
    t[14] !== b
  ) {
    let e = [];
    bb0: switch (f) {
      case `chat`:
        break bb0;
      case `shortcut`:
        e = Zn(i, b, l).map(Qr);
        break bb0;
      case `keycap`: {
        let n;
        (t[33] !== l || t[34] !== b
          ? ((n = (e) => {
              if (e.action.type === `custom-shortcut`) return [];
              let t = ei(e, l);
              return b.length > 0 &&
                ![e.id, t, ...gn(e)].some((e) => Vt(e, b) > 0)
                ? []
                : [
                    {
                      assignment: { type: `keycap`, keycapId: e.id },
                      description: t,
                      keycap: e,
                      title: e.id,
                      value: e.id,
                    },
                  ];
            }),
            (t[33] = l),
            (t[34] = b),
            (t[35] = n))
          : (n = t[35]),
          (e = [
            {
              id: f,
              label: l.formatMessage(ii.keycap),
              options: wn.flatMap(n),
            },
          ]));
        break bb0;
      }
      case `skill`: {
        let n = Qn(a),
          r;
        (t[36] === b
          ? (r = t[37])
          : ((r = (e) => {
              let t = o(e),
                n = Oe(e);
              return b.length > 0 && ![e.name, t, n].some((e) => Vt(e, b) > 0)
                ? []
                : [
                    {
                      assignment: {
                        type: `skill`,
                        skillName: e.name,
                        skillPath: e.path,
                      },
                      description: n,
                      title: t,
                      value: e.path,
                    },
                  ];
            }),
            (t[36] = b),
            (t[37] = r)),
          (e = [
            { id: f, label: l.formatMessage(ii.skill), options: n.flatMap(r) },
          ]));
      }
    }
    e = e.filter(Zr);
    let p =
        d == null || !(`type` in d)
          ? null
          : d.type === `command`
            ? d.commandId
            : d.type === `skill`
              ? d.skillPath
              : d.keycapId,
      _;
    t[38] !== f || t[39] !== l
      ? ((_ = l.formatMessage(
          {
            id: `settings.codexMicro.customAgent.search.labelByType`,
            defaultMessage: `Search {type, select, chat {chats} shortcut {shortcuts} keycap {keycaps} skill {skills} other {assignments}} to assign`,
            description: `Accessible label for searching Codex Micro agent-key assignments by assignment type`,
          },
          { type: f },
        )),
        (t[38] = f),
        (t[39] = l),
        (t[40] = _))
      : (_ = t[40]);
    let y = _,
      ee = Be.indexOf(r) + 1,
      te;
    (t[41] !== r || t[42] !== s || t[43] !== c
      ? ((te = function (e) {
          (Tn(c, r, e), s(!1));
        }),
        (t[41] = r),
        (t[42] = s),
        (t[43] = c),
        (t[44] = te))
      : (te = t[44]),
      (N = te),
      (A = ue),
      (F = !0),
      (I = `wide`),
      (L = s),
      (D = ne),
      (G = `max-h-[calc(100vh-4rem)] min-h-0 gap-0 overflow-hidden`));
    let K;
    t[45] === ee
      ? (K = t[46])
      : ((K = (0, Q.jsx)(be, {
          children: (0, Q.jsx)(M, {
            id: `settings.codexMicro.customAgent.title`,
            defaultMessage: `Assign agent key {position}`,
            description: `Title of the dialog for assigning a task to a numbered physical Agent Key on the Codex Micro hardware keypad`,
            values: { position: ee },
          }),
        })),
        (t[45] = ee),
        (t[46] = K));
    let q;
    (t[47] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((q = (0, Q.jsx)(n, {
          children: (0, Q.jsx)(M, {
            id: `settings.codexMicro.customAgent.description`,
            defaultMessage: `Choose a chat, shortcut, keycap, or skill for this key`,
            description: `Description of the Codex Micro custom agent-key assignment dialog`,
          }),
        })),
        (t[47] = q))
      : (q = t[47]),
      t[48] === K
        ? (P = t[49])
        : ((P = (0, Q.jsx)(O, {
            children: (0, Q.jsx)(v, { title: K, subtitle: q }),
          })),
          (t[48] = K),
          (t[49] = P)),
      (E = O),
      (W = `min-h-0 flex-1`),
      (w = Bt),
      (B = !1),
      (V = y),
      (H = `min-h-0 overflow-hidden rounded-lg`));
    let J;
    (t[50] !== f || t[51] !== l
      ? ((J = l.formatMessage(
          {
            id: `settings.codexMicro.customAgent.search.placeholderByType`,
            defaultMessage: `Search {type, select, chat {chats} shortcut {shortcuts} keycap {keycaps} skill {skills} other {assignments}}`,
            description: `Placeholder for searching Codex Micro agent-key assignments by assignment type`,
          },
          { type: f },
        )),
        (t[50] = f),
        (t[51] = l),
        (t[52] = J))
      : (J = t[52]),
      t[53] !== m || t[54] !== y || t[55] !== J
        ? ((U = (0, Q.jsx)(Bt.Input, {
            autoFocus: !0,
            "aria-label": y,
            placeholder: J,
            value: m,
            onValueChange: g,
          })),
          (t[53] = m),
          (t[54] = y),
          (t[55] = J),
          (t[56] = U))
        : (U = t[56]),
      (C = Bt.List),
      (R = `max-h-[min(360px,50vh)]!`),
      (z =
        f === `chat` && x
          ? (0, Q.jsx)(`div`, {
              className: `flex h-24 items-center justify-center text-secondary`,
              children: (0, Q.jsx)(h, { className: `icon-xs` }),
            })
          : f === `chat` && S.length === 0
            ? (0, Q.jsx)(Bt.Empty, {
                children: (0, Q.jsx)(M, {
                  id: `settings.codexMicro.customAgent.search.empty`,
                  defaultMessage: `No active chats found`,
                  description: `Empty state for the Codex Micro custom agent-key task search`,
                }),
              })
            : f === `chat`
              ? (0, Q.jsx)(Bt.Group, {
                  heading: (0, Q.jsx)(`span`, {
                    className: `block px-2 pt-2 text-sm text-codex-description`,
                    children:
                      b.length === 0
                        ? (0, Q.jsx)(M, {
                            id: `settings.codexMicro.customAgent.recent`,
                            defaultMessage: `Recent chats`,
                            description: `Heading for recent tasks in the Codex Micro custom assignment dialog`,
                          })
                        : (0, Q.jsx)(M, {
                            id: `settings.codexMicro.customAgent.results`,
                            defaultMessage: `Search results`,
                            description: `Heading for task search results in the Codex Micro custom assignment dialog`,
                          }),
                  }),
                  children: S.map((e) => {
                    let { assignment: t, result: n } = e,
                      { threadKey: i } = t,
                      a = Ot(n),
                      o = Be.find((e) => {
                        let n = u[e];
                        return (
                          n != null &&
                          `threadKey` in n &&
                          n.threadKey === i &&
                          n.hostId === t.hostId
                        );
                      }),
                      s = o == null ? null : Be.indexOf(o) + 1,
                      c =
                        n.title ??
                        l.formatMessage({
                          id: `settings.codexMicro.customAgent.untitled`,
                          defaultMessage: `Untitled chat`,
                          description: `Fallback title for an untitled task in the Codex Micro custom assignment dialog`,
                        }),
                      d =
                        n.kind === `local`
                          ? (n.projectLabel ?? n.cwd)
                          : (n.projectLabel ?? n.environmentLabel);
                    return (0, Q.jsx)(
                      St,
                      {
                        value: a,
                        title: c,
                        description: d,
                        titleTooltipContent: c,
                        descriptionTooltipContent: d,
                        LeftIcon: It,
                        rightAccessory:
                          o === r
                            ? (0, Q.jsx)(k, {
                                className: `text-default`,
                                "aria-hidden": !1,
                                asset: j,
                              })
                            : s == null
                              ? null
                              : (0, Q.jsx)(`span`, {
                                  className: `text-xs text-secondary`,
                                  children: (0, Q.jsx)(M, {
                                    id: `settings.codexMicro.customAgent.assignedKey`,
                                    defaultMessage: `Key {position}`,
                                    description: `Label identifying the numbered physical Agent Key on the Codex Micro hardware keypad currently assigned to a task`,
                                    values: { position: s },
                                  }),
                                }),
                        onSelect: () => N(t),
                      },
                      a,
                    );
                  }),
                })
              : e.length === 0
                ? (0, Q.jsx)(Bt.Empty, {
                    children: (0, Q.jsx)(M, {
                      id: `settings.codexMicro.customAgent.actions.empty`,
                      defaultMessage: `No matching {type, select, shortcut {shortcuts} keycap {keycaps} skill {skills} other {actions}}`,
                      description: `Empty state when searching actions for a Codex Micro agent key`,
                      values: { type: f },
                    }),
                  })
                : e.map((e) =>
                    (0, Q.jsx)(
                      Bt.Group,
                      {
                        heading: (0, Q.jsx)(`span`, {
                          className: `block px-2 pt-2 text-sm text-codex-description`,
                          children: e.label,
                        }),
                        children: e.options.map((e) =>
                          (0, Q.jsx)(
                            St,
                            {
                              value: e.value,
                              title: e.title,
                              description: e.description,
                              LeftIcon:
                                e.assignment.type === `skill`
                                  ? T
                                  : e.assignment.type === `command`
                                    ? ln
                                    : void 0,
                              leftAccessory:
                                e.keycap == null
                                  ? void 0
                                  : (0, Q.jsx)(Vn, {
                                      keycap: e.keycap,
                                      className: `icon-xs shrink-0`,
                                    }),
                              rightAccessory:
                                d != null &&
                                `type` in d &&
                                d.type === e.assignment.type &&
                                p === e.value
                                  ? (0, Q.jsx)(k, {
                                      className: `text-default`,
                                      "aria-hidden": !1,
                                      asset: j,
                                    })
                                  : null,
                              onSelect: () => N(e.assignment),
                            },
                            e.value,
                          ),
                        ),
                      },
                      e.id,
                    ),
                  )),
      (t[2] = r),
      (t[3] = f),
      (t[4] = u),
      (t[5] = S),
      (t[6] = i),
      (t[7] = l),
      (t[8] = x),
      (t[9] = s),
      (t[10] = c),
      (t[11] = m),
      (t[12] = d),
      (t[13] = a),
      (t[14] = b),
      (t[15] = C),
      (t[16] = w),
      (t[17] = E),
      (t[18] = D),
      (t[19] = A),
      (t[20] = N),
      (t[21] = P),
      (t[22] = F),
      (t[23] = I),
      (t[24] = L),
      (t[25] = R),
      (t[26] = z),
      (t[27] = B),
      (t[28] = V),
      (t[29] = H),
      (t[30] = U),
      (t[31] = W),
      (t[32] = G));
  } else
    ((C = t[15]),
      (w = t[16]),
      (E = t[17]),
      (D = t[18]),
      (A = t[19]),
      (N = t[20]),
      (P = t[21]),
      (F = t[22]),
      (I = t[23]),
      (L = t[24]),
      (R = t[25]),
      (z = t[26]),
      (B = t[27]),
      (V = t[28]),
      (H = t[29]),
      (U = t[30]),
      (W = t[31]),
      (G = t[32]));
  let K;
  t[57] !== C || t[58] !== R || t[59] !== z
    ? ((K = (0, Q.jsx)(C, { className: R, children: z })),
      (t[57] = C),
      (t[58] = R),
      (t[59] = z),
      (t[60] = K))
    : (K = t[60]);
  let q;
  t[61] !== w ||
  t[62] !== K ||
  t[63] !== B ||
  t[64] !== V ||
  t[65] !== H ||
  t[66] !== U
    ? ((q = (0, Q.jsxs)(w, {
        shouldFilter: B,
        label: V,
        className: H,
        children: [U, K],
      })),
      (t[61] = w),
      (t[62] = K),
      (t[63] = B),
      (t[64] = V),
      (t[65] = H),
      (t[66] = U),
      (t[67] = q))
    : (q = t[67]);
  let J;
  t[68] !== E || t[69] !== q || t[70] !== W
    ? ((J = (0, Q.jsx)(E, { className: W, children: q })),
      (t[68] = E),
      (t[69] = q),
      (t[70] = W),
      (t[71] = J))
    : (J = t[71]);
  let re = ii[f],
    ie;
  t[72] === re
    ? (ie = t[73])
    : ((ie = (0, Q.jsx)(tt, {
        className: `w-36`,
        children: (0, Q.jsx)(M, { ...re }),
      })),
      (t[72] = re),
      (t[73] = ie));
  let oe;
  t[74] === f
    ? (oe = t[75])
    : ((oe = ri.map((e) =>
        (0, Q.jsx)(
          me.Item,
          {
            rightIcon:
              f === e
                ? (0, Q.jsx)(k, {
                    className: `text-info`,
                    "aria-hidden": !1,
                    asset: j,
                  })
                : null,
            onSelect: () => {
              (p(e), g(``));
            },
            children: (0, Q.jsx)(M, { ...ii[e] }),
          },
          e,
        ),
      )),
      (t[74] = f),
      (t[75] = oe));
  let se;
  t[76] !== ie || t[77] !== oe
    ? ((se = (0, Q.jsx)(`div`, {
        className: `me-auto`,
        children: (0, Q.jsx)(Re, {
          align: `start`,
          side: `top`,
          triggerButton: ie,
          children: oe,
        }),
      })),
      (t[76] = ie),
      (t[77] = oe),
      (t[78] = se))
    : (se = t[78]);
  let ce;
  t[79] !== N || t[80] !== d
    ? ((ce =
        d == null
          ? null
          : (0, Q.jsx)(ee, {
              color: `secondary`,
              onClick: () => N(null),
              children: (0, Q.jsx)(M, {
                id: `settings.codexMicro.customAgent.remove`,
                defaultMessage: `Remove assignment`,
                description: `Button that removes a custom Codex Micro agent-key assignment`,
              }),
            })),
      (t[79] = N),
      (t[80] = d),
      (t[81] = ce))
    : (ce = t[81]);
  let le;
  t[82] === s ? (le = t[83]) : ((le = () => s(!1)), (t[82] = s), (t[83] = le));
  let de;
  t[84] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((de = (0, Q.jsx)(M, {
        id: `settings.codexMicro.customAgent.cancel`,
        defaultMessage: `Cancel`,
        description: `Button that closes the Codex Micro custom agent-key assignment dialog`,
      })),
      (t[84] = de))
    : (de = t[84]);
  let fe;
  t[85] === le
    ? (fe = t[86])
    : ((fe = (0, Q.jsx)(ee, { color: `ghost`, onClick: le, children: de })),
      (t[85] = le),
      (t[86] = fe));
  let pe;
  t[87] !== se || t[88] !== ce || t[89] !== fe
    ? ((pe = (0, Q.jsx)(O, {
        children: (0, Q.jsxs)(ae, {
          expandSingleButton: !1,
          children: [se, ce, fe],
        }),
      })),
      (t[87] = se),
      (t[88] = ce),
      (t[89] = fe),
      (t[90] = pe))
    : (pe = t[90]);
  let he;
  t[91] !== D || t[92] !== P || t[93] !== J || t[94] !== pe || t[95] !== G
    ? ((he = (0, Q.jsxs)(D, { className: G, children: [P, J, pe] })),
      (t[91] = D),
      (t[92] = P),
      (t[93] = J),
      (t[94] = pe),
      (t[95] = G),
      (t[96] = he))
    : (he = t[96]);
  let ge;
  return (
    t[97] !== A || t[98] !== F || t[99] !== I || t[100] !== L || t[101] !== he
      ? ((ge = (0, Q.jsx)(A, {
          open: F,
          size: I,
          onOpenChange: L,
          children: he,
        })),
        (t[97] = A),
        (t[98] = F),
        (t[99] = I),
        (t[100] = L),
        (t[101] = he),
        (t[102] = ge))
      : (ge = t[102]),
    ge
  );
}
function Zr(e) {
  return e.options.length > 0;
}
function Qr(e) {
  let { id: t, label: n, options: r } = e;
  return { id: t, label: n, options: r.map($r) };
}
function $r(e) {
  let { command: t, description: n, title: r } = e;
  return {
    assignment: { type: `command`, commandId: t.id },
    description: n,
    title: r,
    value: t.id,
  };
}
function ei(e, t) {
  switch (e.action.type) {
    case `command`: {
      let n = pn(e.action.command);
      return n == null ? e.action.command : jn(n, t);
    }
    case `composer-text`:
      return t.formatMessage(
        {
          id: `settings.codexMicro.customAgent.keycaps.composerText`,
          defaultMessage: `Insert {text} into the composer`,
          description: `Description for a Codex Micro keycap that inserts text into the composer`,
        },
        { text: e.action.text },
      );
    case `custom-shortcut`:
      return t.formatMessage({
        id: `settings.codexMicro.customAgent.keycaps.customShortcut`,
        defaultMessage: `Custom shortcut`,
        description: `Description for an unassigned Codex Micro shortcut keycap`,
      });
    case `external-url`:
      return t.formatMessage(
        {
          id: `settings.codexMicro.customAgent.keycaps.externalUrl`,
          defaultMessage: `Open {url}`,
          description: `Description for a Codex Micro keycap that opens an external URL`,
        },
        { url: e.action.url },
      );
    case `named`:
      return t.formatMessage({
        id: `settings.codexMicro.customAgent.keycaps.microphone`,
        defaultMessage: `Microphone`,
        description: `Description for the Codex Micro microphone keycap`,
      });
  }
}
var ti, ni, Q, ri, ii;
function ai() {
  return (ai = e(() => {
    ((ti = Ve()),
      P(),
      Jt(),
      Se(),
      We(),
      (ni = ge()),
      R(),
      Mn(),
      wt(),
      $t(),
      dt(),
      z(),
      He(),
      le(),
      ze(),
      H(),
      C(),
      st(),
      dn(),
      ce(),
      E(),
      $e(),
      N(),
      nr(),
      fn(),
      En(),
      Jn(),
      _n(),
      Yr(),
      (Q = xe()),
      (ri = [`chat`, `shortcut`, `keycap`, `skill`]),
      (ii = d({
        chat: {
          id: `settings.codexMicro.customAgent.assignmentType.chat`,
          defaultMessage: `Chats`,
          description: `Assignment picker option for Codex Micro agent-key chats`,
        },
        shortcut: {
          id: `settings.codexMicro.customAgent.assignmentType.shortcut`,
          defaultMessage: `Shortcuts`,
          description: `Assignment picker option for Codex Micro agent-key shortcuts`,
        },
        keycap: {
          id: `settings.codexMicro.customAgent.assignmentType.keycap`,
          defaultMessage: `Keycaps`,
          description: `Assignment picker option for Codex Micro agent-key keycaps`,
        },
        skill: {
          id: `settings.codexMicro.customAgent.assignmentType.skill`,
          defaultMessage: `Skills`,
          description: `Assignment picker option for Codex Micro agent-key skills`,
        },
      })));
  }))();
}
function oi(e) {
  let t = (0, si.c)(9),
    { mode: n, onChange: r } = e,
    i,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, ci.jsx)(M, { ...X.microphoneKey })),
      (a = (0, ci.jsx)(M, { ...X.microphoneKeyDescription })),
      (t[0] = i),
      (t[1] = a))
    : ((i = t[0]), (a = t[1]));
  let o = li[n],
    s;
  t[2] === o.label
    ? (s = t[3])
    : ((s = (0, ci.jsx)(tt, { children: (0, ci.jsx)(M, { ...o.label }) })),
      (t[2] = o.label),
      (t[3] = s));
  let c;
  t[4] === r
    ? (c = t[5])
    : ((c = je.options.map((e) => {
        let t = li[e];
        return (0, ci.jsx)(
          me.Item,
          {
            allowWrap: !0,
            onSelect: () => r(e),
            children: (0, ci.jsxs)(`div`, {
              className: `flex min-w-0 flex-col gap-0.5`,
              children: [
                (0, ci.jsx)(`span`, {
                  className: `truncate`,
                  children: (0, ci.jsx)(M, { ...t.label }),
                }),
                (0, ci.jsx)(`span`, {
                  className: `text-sm text-secondary`,
                  children: (0, ci.jsx)(M, { ...t.description }),
                }),
              ],
            }),
          },
          e,
        );
      })),
      (t[4] = r),
      (t[5] = c));
  let l;
  return (
    t[6] !== s || t[7] !== c
      ? ((l = (0, ci.jsx)(F, {
          label: i,
          description: a,
          control: (0, ci.jsx)(Re, {
            align: `end`,
            contentWidth: `menuWide`,
            triggerButton: s,
            children: c,
          }),
        })),
        (t[6] = s),
        (t[7] = c),
        (t[8] = l))
      : (l = t[8]),
    l
  );
}
var si, ci, li;
function ui() {
  return (ui = e(() => {
    ((si = Ve()),
      We(),
      R(),
      ze(),
      g(),
      $e(),
      Cr(),
      (ci = xe()),
      (li = {
        "push-to-talk": {
          label: X.microphoneKeyPushToTalk,
          description: X.microphoneKeyPushToTalkDescription,
        },
        realtime: {
          label: X.microphoneKeyVoiceChat,
          description: X.microphoneKeyVoiceChatDescription,
        },
      }));
  }))();
}
function di(e) {
  return Ii.flatMap((t) =>
    t.slotId === `ACT10_ACT11` && e.separateMicrophoneKeys ? Li : t,
  );
}
function fi() {
  let e = (0, Ai.c)(1),
    t = r.codexMicro;
  if (t == null) return null;
  let n;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, $.jsx)(pi, { codexMicro: t })), (e[0] = n))
      : (n = e[0]),
    n
  );
}
function pi(e) {
  let t = (0, Ai.c)(181),
    { codexMicro: n } = e,
    r = Fe(_),
    i = te(),
    a = Je(W),
    o = Je(rt),
    s = Je(Qe),
    c = Je(ot),
    l = Je(Xe),
    u = Je(yt),
    d = Je(Dn),
    f = Je(An) ?? On,
    m = Je(Ft),
    h = Je(qt),
    { platform: g } = I(),
    v = De(Ne.layout),
    y = De(Ne.agentSource),
    b = De(Ne.singleTapAgentKeys),
    x = De(Ne.lightingBrightness),
    S = De(Ne.lightingAutoOff),
    C;
  t[0] === v ? (C = t[1]) : ((C = vn(v)), (t[0] = v), (t[1] = C));
  let w = C,
    T = At(m, `quickChat`) > 0,
    E;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = { name: `automations.local` }), (t[2] = E))
    : (E = t[2]);
  let D = de(J, E).isCapable,
    O;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = { name: `automations.cloud` }), (t[3] = O))
    : (O = t[3]);
  let k = de(J, O).isCapable,
    A = ie(`1372061905`),
    j = ht(),
    N = j ? w.voiceButtonMode : `push-to-talk`,
    P = c === `creator-micro-v2` ? `Creator Micro` : `Codex Micro`,
    L;
  t[4] !== k ||
  t[5] !== a ||
  t[6] !== u ||
  t[7] !== A ||
  t[8] !== T ||
  t[9] !== h ||
  t[10] !== j ||
  t[11] !== D
    ? ((L = mn.filter(
        (e) =>
          (e.requiredAccess == null || a) &&
          (e.id !== `manageTasks` || D || k) &&
          (e.id !== `hotkeyWindow` || A) &&
          (e.id !== `toggleSidebar` || h) &&
          (e.id !== `quickChat` || T) &&
          (e.id !== `composer.captureAppshot` || u) &&
          (!Zt(e.id) || j),
      )),
      (t[4] = k),
      (t[5] = a),
      (t[6] = u),
      (t[7] = A),
      (t[8] = T),
      (t[9] = h),
      (t[10] = j),
      (t[11] = D),
      (t[12] = L))
    : (L = t[12]);
  let R = L,
    { skills: z } = on(),
    [B, V] = (0, ji.useState)(null),
    [H, K] = (0, ji.useState)(null),
    [ne, q] = (0, ji.useState)(!1),
    re = g === `macOS`,
    ae;
  t[13] === n
    ? (ae = t[14])
    : ((ae = () => n.getInputMonitoringPermissionStatus()),
      (t[13] = n),
      (t[14] = ae));
  let se;
  t[15] !== re || t[16] !== ae
    ? ((se = {
        enabled: re,
        queryFn: ae,
        queryKey: Rn,
        refetchInterval: zn,
        refetchIntervalInBackground: !0,
        refetchOnMount: `always`,
        staleTime: oe.FIVE_SECONDS,
      }),
      (t[15] = re),
      (t[16] = ae),
      (t[17] = se))
    : (se = t[17]);
  let { data: ce } = ve(se),
    le;
  t[18] === c
    ? (le = t[19])
    : ((le =
        c === `creator-micro-v2`
          ? (0, $.jsx)(M, { ...Ye.creatorMicro })
          : (0, $.jsx)(M, { ...at(`codex-micro`) })),
      (t[18] = c),
      (t[19] = le));
  let ue;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = (0, $.jsx)(M, { ...X.connection })), (t[20] = ue))
    : (ue = t[20]);
  let he;
  t[21] !== P ||
  t[22] !== o.controlPlaneStatus ||
  t[23] !== o.error ||
  t[24] !== o.status
    ? ((he =
        o.status === `error` || o.controlPlaneStatus === `unavailable`
          ? (0, $.jsx)(vi, {
              controlPlaneStatus: o.controlPlaneStatus,
              deviceName: P,
              error: o.error,
            })
          : void 0),
      (t[21] = P),
      (t[22] = o.controlPlaneStatus),
      (t[23] = o.error),
      (t[24] = o.status),
      (t[25] = he))
    : (he = t[25]);
  let ge;
  t[26] !== o.controlPlaneStatus || t[27] !== o.error || t[28] !== o.status
    ? ((ge = (0, $.jsx)(gi, {
        controlPlaneStatus: o.controlPlaneStatus,
        error: o.error,
        status: o.status,
      })),
      (t[26] = o.controlPlaneStatus),
      (t[27] = o.error),
      (t[28] = o.status),
      (t[29] = ge))
    : (ge = t[29]);
  let _e;
  t[30] !== s || t[31] !== P || t[32] !== r
    ? ((_e = s
        ? (0, $.jsx)(ee, {
            color: `danger`,
            size: `toolbar`,
            onClick: () => {
              U(r, Ir, {
                deviceName: P,
                onConfirm: () => {
                  r.get(Qe) && cn(r);
                },
              });
            },
            children: (0, $.jsx)(M, {
              id: `settings.codexMicro.connection.remove`,
              defaultMessage: `Remove`,
              description: `Button that removes an unavailable Codex Micro or Creator Micro connection from Codex`,
            }),
          })
        : null),
      (t[30] = s),
      (t[31] = P),
      (t[32] = r),
      (t[33] = _e))
    : (_e = t[33]);
  let ye;
  t[34] !== ge || t[35] !== _e
    ? ((ye = (0, $.jsxs)(`div`, {
        className: `flex items-center gap-2`,
        children: [ge, _e],
      })),
      (t[34] = ge),
      (t[35] = _e),
      (t[36] = ye))
    : (ye = t[36]);
  let be;
  t[37] !== he || t[38] !== ye
    ? ((be = (0, $.jsx)(F, { label: ue, description: he, control: ye })),
      (t[37] = he),
      (t[38] = ye),
      (t[39] = be))
    : (be = t[39]);
  let xe;
  t[40] !== o.battery || t[41] !== o.status
    ? ((xe =
        o.status === `connected` && o.battery != null
          ? (0, $.jsx)(F, {
              label: (0, $.jsx)(M, {
                id: `settings.codexMicro.battery`,
                defaultMessage: `Battery`,
                description: `Label for the Codex Micro battery status`,
              }),
              control: (0, $.jsx)(ft, { ...o.battery }),
            })
          : null),
      (t[40] = o.battery),
      (t[41] = o.status),
      (t[42] = xe))
    : (xe = t[42]);
  let Se;
  t[43] !== n || t[44] !== P || t[45] !== ce || t[46] !== g
    ? ((Se =
        g === `macOS`
          ? (0, $.jsx)(F, {
              label: (0, $.jsx)(M, { ...X.inputMonitoring }),
              description: (0, $.jsx)(M, {
                id: `settings.codexMicro.inputMonitoring.descriptionByDevice`,
                defaultMessage: `Required for {deviceName} key presses on macOS`,
                description: `Description for the macOS Input Monitoring permission state for Codex Micro or Creator Micro`,
                values: { deviceName: P },
              }),
              control: (0, $.jsxs)(`div`, {
                className: `flex items-center gap-2`,
                children: [
                  (0, $.jsx)(hi, { status: ce }),
                  ce === `denied`
                    ? (0, $.jsx)(ee, {
                        color: `secondary`,
                        onClick: () => {
                          n.openInputMonitoringSettings();
                        },
                        children: (0, $.jsx)(M, {
                          id: `settings.codexMicro.inputMonitoring.openSettings`,
                          defaultMessage: `Open System Settings`,
                          description: `Button that opens macOS Input Monitoring settings`,
                        }),
                      })
                    : null,
                ],
              }),
            })
          : null),
      (t[43] = n),
      (t[44] = P),
      (t[45] = ce),
      (t[46] = g),
      (t[47] = Se))
    : (Se = t[47]);
  let Ce;
  t[48] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ce = (0, $.jsx)(M, { ...X.lightingBrightness })), (t[48] = Ce))
    : (Ce = t[48]);
  let we;
  t[49] === P
    ? (we = t[50])
    : ((we = (0, $.jsx)(M, {
        ...X.lightingBrightnessDescription,
        values: { deviceName: P },
      })),
      (t[49] = P),
      (t[50] = we));
  let Ee;
  t[51] === r
    ? (Ee = t[52])
    : ((Ee = (e) => {
        p(r, Ne.lightingBrightness, e);
      }),
      (t[51] = r),
      (t[52] = Ee));
  let Oe;
  t[53] !== x || t[54] !== Ee
    ? ((Oe = (0, $.jsx)(mi, { value: x, onChange: Ee })),
      (t[53] = x),
      (t[54] = Ee),
      (t[55] = Oe))
    : (Oe = t[55]);
  let ke;
  t[56] !== we || t[57] !== Oe
    ? ((ke = (0, $.jsx)(F, { label: Ce, description: we, control: Oe })),
      (t[56] = we),
      (t[57] = Oe),
      (t[58] = ke))
    : (ke = t[58]);
  let Ae;
  t[59] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ae = (0, $.jsx)(M, { ...X.lightingAutoOff })), (t[59] = Ae))
    : (Ae = t[59]);
  let je;
  t[60] === P
    ? (je = t[61])
    : ((je = (0, $.jsx)(M, {
        ...X.lightingAutoOffDescription,
        values: { deviceName: P },
      })),
      (t[60] = P),
      (t[61] = je));
  let Me = Ni[S],
    Pe;
  t[62] === Me
    ? (Pe = t[63])
    : ((Pe = (0, $.jsx)(tt, {
        className: `w-42!`,
        children: (0, $.jsx)(M, { ...Me }),
      })),
      (t[62] = Me),
      (t[63] = Pe));
  let ze;
  t[64] === r
    ? (ze = t[65])
    : ((ze = pe.options.map((e) =>
        (0, $.jsx)(
          me.Item,
          {
            onSelect: () => {
              p(r, Ne.lightingAutoOff, e);
            },
            children: (0, $.jsx)(M, { ...Ni[e] }),
          },
          e,
        ),
      )),
      (t[64] = r),
      (t[65] = ze));
  let Be;
  t[66] !== Pe || t[67] !== ze
    ? ((Be = (0, $.jsx)(Re, {
        align: `end`,
        contentWidth: `xs`,
        triggerButton: Pe,
        children: ze,
      })),
      (t[66] = Pe),
      (t[67] = ze),
      (t[68] = Be))
    : (Be = t[68]);
  let Ve;
  t[69] !== je || t[70] !== Be
    ? ((Ve = (0, $.jsx)(F, { label: Ae, description: je, control: Be })),
      (t[69] = je),
      (t[70] = Be),
      (t[71] = Ve))
    : (Ve = t[71]);
  let He;
  t[72] !== be || t[73] !== xe || t[74] !== Se || t[75] !== ke || t[76] !== Ve
    ? ((He = (0, $.jsx)(bt, {
        children: (0, $.jsx)(bt.Content, {
          children: (0, $.jsxs)(G, { children: [be, xe, Se, ke, Ve] }),
        }),
      })),
      (t[72] = be),
      (t[73] = xe),
      (t[74] = Se),
      (t[75] = ke),
      (t[76] = Ve),
      (t[77] = He))
    : (He = t[77]);
  let Ue;
  t[78] === r
    ? (Ue = t[79])
    : ((Ue = () => {
        U(r, Nr, {
          onConfirm: () => {
            p(r, Ne.layout, Te);
          },
        });
      }),
      (t[78] = r),
      (t[79] = Ue));
  let We;
  t[80] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((We = (0, $.jsx)(M, {
        id: `settings.codexMicro.keyboardLayout.reset`,
        defaultMessage: `Reset layout`,
        description: `Button that restores the default Codex Micro action-key layout`,
      })),
      (t[80] = We))
    : (We = t[80]);
  let Ge;
  t[81] === Ue
    ? (Ge = t[82])
    : ((Ge = (0, $.jsx)(ee, {
        color: `ghost`,
        size: `toolbar`,
        onClick: Ue,
        children: We,
      })),
      (t[81] = Ue),
      (t[82] = Ge));
  let Ke;
  t[83] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ke = (0, $.jsx)(M, { ...X.keyboardLayout })), (t[83] = Ke))
    : (Ke = t[83]);
  let qe;
  t[84] === Ge
    ? (qe = t[85])
    : ((qe = (0, $.jsx)(bt.Header, { actions: Ge, title: Ke })),
      (t[84] = Ge),
      (t[85] = qe));
  let Ze = y === `custom` ? f : void 0,
    $e = y === `custom` ? K : void 0,
    et,
    nt;
  t[86] !== w || t[87] !== r
    ? ((et = (e, t) => {
        p(r, Ne.layout, Cn(w, e, t));
      }),
      (nt = (e, t) => {
        p(r, Ne.layout, hn(w, e, t));
      }),
      (t[86] = w),
      (t[87] = r),
      (t[88] = et),
      (t[89] = nt))
    : ((et = t[88]), (nt = t[89]));
  let it, st;
  t[90] === r
    ? ((it = t[91]), (st = t[92]))
    : ((it = (e) => {
        pt(r, e);
      }),
      (st = (e) => {
        _t(r, e);
      }),
      (t[90] = r),
      (t[91] = it),
      (t[92] = st));
  let ct;
  t[93] !== d ||
  t[94] !== R ||
  t[95] !== P ||
  t[96] !== ne ||
  t[97] !== w ||
  t[98] !== l ||
  t[99] !== z ||
  t[100] !== Ze ||
  t[101] !== $e ||
  t[102] !== et ||
  t[103] !== nt ||
  t[104] !== it ||
  t[105] !== st ||
  t[106] !== N
    ? ((ct = (0, $.jsx)(bt.Content, {
        children: (0, $.jsx)(G, {
          children: (0, $.jsx)(Si, {
            agentSlots: d,
            commands: R,
            customAgentAssignments: Ze,
            deviceName: P,
            isEncoderEditorOpen: ne,
            layout: w,
            previewState: l,
            skills: z,
            voiceButtonMode: N,
            onEditSlot: V,
            onEditAgentKey: $e,
            onEncoderEditorOpenChange: q,
            onSetAnalogAction: et,
            onSetEncoderAction: nt,
            onSelectAnalogDirection: it,
            onSetAnalogEditorOpen: st,
          }),
        }),
      })),
      (t[93] = d),
      (t[94] = R),
      (t[95] = P),
      (t[96] = ne),
      (t[97] = w),
      (t[98] = l),
      (t[99] = z),
      (t[100] = Ze),
      (t[101] = $e),
      (t[102] = et),
      (t[103] = nt),
      (t[104] = it),
      (t[105] = st),
      (t[106] = N),
      (t[107] = ct))
    : (ct = t[107]);
  let lt;
  t[108] !== qe || t[109] !== ct
    ? ((lt = (0, $.jsxs)(bt, { children: [qe, ct] })),
      (t[108] = qe),
      (t[109] = ct),
      (t[110] = lt))
    : (lt = t[110]);
  let ut;
  t[111] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ut = (0, $.jsx)(bt.Header, { title: (0, $.jsx)(M, { ...X.options }) })),
      (t[111] = ut))
    : (ut = t[111]);
  let dt, mt;
  t[112] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((dt = (0, $.jsx)(M, { ...X.agentKeys })),
      (mt = (0, $.jsx)(M, {
        id: `settings.codexMicro.agentKeys.description`,
        defaultMessage: `Choose what the six agent keys follow or trigger`,
        description: `Description for the Codex Micro agent-key task source setting`,
      })),
      (t[112] = dt),
      (t[113] = mt))
    : ((dt = t[112]), (mt = t[113]));
  let gt = Mi[y],
    vt;
  t[114] === gt.label
    ? (vt = t[115])
    : ((vt = (0, $.jsx)(tt, { children: (0, $.jsx)(M, { ...gt.label }) })),
      (t[114] = gt.label),
      (t[115] = vt));
  let xt;
  t[116] === r
    ? (xt = t[117])
    : ((xt = fe.options.map((e) => {
        let t = Mi[e];
        return (0, $.jsx)(
          me.Item,
          {
            allowWrap: !0,
            onSelect: () => {
              (K(null), p(r, Ne.agentSource, e));
            },
            children: (0, $.jsxs)(`div`, {
              className: `flex min-w-0 flex-col gap-0.5`,
              children: [
                (0, $.jsx)(`span`, {
                  className: `truncate`,
                  children: (0, $.jsx)(M, { ...t.label }),
                }),
                (0, $.jsx)(`span`, {
                  className: `text-sm text-secondary`,
                  children: (0, $.jsx)(M, { ...t.description }),
                }),
              ],
            }),
          },
          e,
        );
      })),
      (t[116] = r),
      (t[117] = xt));
  let St;
  t[118] !== vt || t[119] !== xt
    ? ((St = (0, $.jsx)(F, {
        label: dt,
        description: mt,
        control: (0, $.jsx)(Re, {
          align: `end`,
          contentWidth: `menuWide`,
          triggerButton: vt,
          children: xt,
        }),
      })),
      (t[118] = vt),
      (t[119] = xt),
      (t[120] = St))
    : (St = t[120]);
  let Ct, wt;
  t[121] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ct = (0, $.jsx)(M, { ...X.knob })),
      (wt = (0, $.jsx)(M, { ...X.knobDescription })),
      (t[121] = Ct),
      (t[122] = wt))
    : ((Ct = t[121]), (wt = t[122]));
  let Tt = Pi[w.encoderMode],
    Dt;
  t[123] === Tt.label
    ? (Dt = t[124])
    : ((Dt = (0, $.jsx)(tt, { children: (0, $.jsx)(M, { ...Tt.label }) })),
      (t[123] = Tt.label),
      (t[124] = Dt));
  let Ot;
  t[125] !== w || t[126] !== r
    ? ((Ot = Le.options.map((e) => {
        let t = Pi[e];
        return (0, $.jsx)(
          me.Item,
          {
            allowWrap: !0,
            onSelect: () => {
              (q(e === `custom`), p(r, Ne.layout, { ...w, encoderMode: e }));
            },
            children: (0, $.jsxs)(`div`, {
              className: `flex min-w-0 flex-col gap-0.5`,
              children: [
                (0, $.jsx)(`span`, {
                  className: `truncate`,
                  children: (0, $.jsx)(M, { ...t.label }),
                }),
                (0, $.jsx)(`span`, {
                  className: `text-sm text-secondary`,
                  children: (0, $.jsx)(M, { ...t.description }),
                }),
              ],
            }),
          },
          e,
        );
      })),
      (t[125] = w),
      (t[126] = r),
      (t[127] = Ot))
    : (Ot = t[127]);
  let kt;
  t[128] !== Dt || t[129] !== Ot
    ? ((kt = (0, $.jsx)(F, {
        label: Ct,
        description: wt,
        control: (0, $.jsx)(Re, {
          align: `end`,
          contentWidth: `menuWide`,
          triggerButton: Dt,
          children: Ot,
        }),
      })),
      (t[128] = Dt),
      (t[129] = Ot),
      (t[130] = kt))
    : (kt = t[130]);
  let jt;
  t[131] !== j || t[132] !== w || t[133] !== r
    ? ((jt = j
        ? (0, $.jsx)(oi, {
            mode: w.voiceButtonMode,
            onChange: (e) => {
              p(r, Ne.layout, { ...w, voiceButtonMode: e });
            },
          })
        : null),
      (t[131] = j),
      (t[132] = w),
      (t[133] = r),
      (t[134] = jt))
    : (jt = t[134]);
  let Mt, Nt;
  t[135] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Mt = (0, $.jsx)(M, { ...X.separateMicrophoneKeys })),
      (Nt = (0, $.jsx)(M, { ...X.separateMicrophoneKeysDescription })),
      (t[135] = Mt),
      (t[136] = Nt))
    : ((Mt = t[135]), (Nt = t[136]));
  let Pt = w.separateMicrophoneKeys,
    It;
  t[137] === i
    ? (It = t[138])
    : ((It = i.formatMessage(X.separateMicrophoneKeys)),
      (t[137] = i),
      (t[138] = It));
  let Lt;
  t[139] !== w || t[140] !== r
    ? ((Lt = (e) => {
        p(r, Ne.layout, { ...w, separateMicrophoneKeys: e });
      }),
      (t[139] = w),
      (t[140] = r),
      (t[141] = Lt))
    : (Lt = t[141]);
  let Rt;
  t[142] !== w.separateMicrophoneKeys || t[143] !== It || t[144] !== Lt
    ? ((Rt = (0, $.jsx)(F, {
        label: Mt,
        description: Nt,
        control: (0, $.jsx)(Ie, { checked: Pt, ariaLabel: It, onChange: Lt }),
      })),
      (t[142] = w.separateMicrophoneKeys),
      (t[143] = It),
      (t[144] = Lt),
      (t[145] = Rt))
    : (Rt = t[145]);
  let zt, Bt;
  t[146] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((zt = (0, $.jsx)(M, { ...X.singleTapAgentKeys })),
      (Bt = (0, $.jsx)(M, { ...X.singleTapAgentKeysDescription })),
      (t[146] = zt),
      (t[147] = Bt))
    : ((zt = t[146]), (Bt = t[147]));
  let Vt;
  t[148] === i
    ? (Vt = t[149])
    : ((Vt = i.formatMessage(X.singleTapAgentKeys)),
      (t[148] = i),
      (t[149] = Vt));
  let Ht;
  t[150] === r
    ? (Ht = t[151])
    : ((Ht = (e) => {
        p(r, Ne.singleTapAgentKeys, e);
      }),
      (t[150] = r),
      (t[151] = Ht));
  let Ut;
  t[152] !== b || t[153] !== Vt || t[154] !== Ht
    ? ((Ut = (0, $.jsx)(F, {
        label: zt,
        description: Bt,
        control: (0, $.jsx)(Ie, { checked: b, ariaLabel: Vt, onChange: Ht }),
      })),
      (t[152] = b),
      (t[153] = Vt),
      (t[154] = Ht),
      (t[155] = Ut))
    : (Ut = t[155]);
  let Wt;
  t[156] !== St ||
  t[157] !== kt ||
  t[158] !== jt ||
  t[159] !== Rt ||
  t[160] !== Ut
    ? ((Wt = (0, $.jsxs)(bt, {
        children: [
          ut,
          (0, $.jsx)(bt.Content, {
            children: (0, $.jsxs)(G, { children: [St, kt, jt, Rt, Ut] }),
          }),
        ],
      })),
      (t[156] = St),
      (t[157] = kt),
      (t[158] = jt),
      (t[159] = Rt),
      (t[160] = Ut),
      (t[161] = Wt))
    : (Wt = t[161]);
  let Gt;
  t[162] !== R ||
  t[163] !== B ||
  t[164] !== w ||
  t[165] !== r ||
  t[166] !== z ||
  t[167] !== N
    ? ((Gt =
        B == null
          ? null
          : (0, $.jsx)(
              xi,
              {
                commands: R,
                layout: w,
                skills: z,
                slotId: B,
                voiceButtonMode: N,
                onOpenChange: (e) => {
                  e || V(null);
                },
                onSave: (e) => {
                  p(r, Ne.layout, yn(w, B, e)).then(() => {
                    V(null);
                  });
                },
              },
              B,
            )),
      (t[162] = R),
      (t[163] = B),
      (t[164] = w),
      (t[165] = r),
      (t[166] = z),
      (t[167] = N),
      (t[168] = Gt))
    : (Gt = t[168]);
  let Kt;
  t[169] !== y || t[170] !== R || t[171] !== H || t[172] !== z
    ? ((Kt =
        y === `custom` && H != null
          ? (0, $.jsx)(
              Xr,
              {
                agentKeyId: H,
                commands: R,
                skills: z,
                onOpenChange: (e) => {
                  e || K(null);
                },
              },
              H,
            )
          : null),
      (t[169] = y),
      (t[170] = R),
      (t[171] = H),
      (t[172] = z),
      (t[173] = Kt))
    : (Kt = t[173]);
  let Jt;
  return (
    t[174] !== He ||
    t[175] !== lt ||
    t[176] !== Wt ||
    t[177] !== Gt ||
    t[178] !== Kt ||
    t[179] !== le
      ? ((Jt = (0, $.jsxs)(Et, { title: le, children: [He, lt, Wt, Gt, Kt] })),
        (t[174] = He),
        (t[175] = lt),
        (t[176] = Wt),
        (t[177] = Gt),
        (t[178] = Kt),
        (t[179] = le),
        (t[180] = Jt))
      : (Jt = t[180]),
    Jt
  );
}
function mi(e) {
  let t = (0, Ai.c)(17),
    { value: n, onChange: r } = e,
    i = te(),
    a;
  t[0] !== i || t[1] !== n
    ? ((a = i.formatNumber(n / 100, { style: `percent` })),
      (t[0] = i),
      (t[1] = n),
      (t[2] = a))
    : (a = t[2]);
  let o = a,
    s;
  t[3] === i
    ? (s = t[4])
    : ((s = i.formatMessage(X.lightingBrightness)), (t[3] = i), (t[4] = s));
  let c;
  t[5] === r
    ? (c = t[6])
    : ((c = (e) => {
        r(Number(e.currentTarget.value));
      }),
      (t[5] = r),
      (t[6] = c));
  let l;
  t[7] !== o || t[8] !== s || t[9] !== c || t[10] !== n
    ? ((l = (0, $.jsx)(`input`, {
        "aria-label": s,
        "aria-valuetext": o,
        className: `h-0.5 flex-1 cursor-interaction appearance-none rounded-full bg-border text-default outline-none focus-visible:ring-2 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-transparent [&::-moz-range-thumb]:bg-current [&::-moz-range-thumb]:shadow-sm [&::-moz-range-track]:h-0.5 [&::-moz-range-track]:rounded-full [&::-webkit-slider-runnable-track]:h-0.5 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-thumb]:mt-[-9px] [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-transparent [&::-webkit-slider-thumb]:bg-current [&::-webkit-slider-thumb]:shadow-sm`,
        max: 100,
        min: 0,
        step: 10,
        type: `range`,
        value: n,
        onChange: c,
      })),
      (t[7] = o),
      (t[8] = s),
      (t[9] = c),
      (t[10] = n),
      (t[11] = l))
    : (l = t[11]);
  let u = n / 100,
    d;
  t[12] === u
    ? (d = t[13])
    : ((d = (0, $.jsx)(`span`, {
        className: `w-12 text-end text-sm text-secondary tabular-nums`,
        children: (0, $.jsx)(qe, { style: `percent`, value: u }),
      })),
      (t[12] = u),
      (t[13] = d));
  let f;
  return (
    t[14] !== l || t[15] !== d
      ? ((f = (0, $.jsxs)(`div`, {
          className: `flex h-9 min-w-48 items-center gap-2.5`,
          children: [l, d],
        })),
        (t[14] = l),
        (t[15] = d),
        (t[16] = f))
      : (f = t[16]),
    f
  );
}
function hi(e) {
  let t = (0, Ai.c)(3),
    { status: n } = e;
  switch (n) {
    case `granted`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(`span`, {
              className: `text-sm text-chart-green`,
              children: (0, $.jsx)(M, {
                id: `settings.codexMicro.inputMonitoring.granted`,
                defaultMessage: `Granted`,
                description: `Granted macOS Input Monitoring permission status`,
              }),
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `denied`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(`span`, {
              className: `text-sm text-danger`,
              children: (0, $.jsx)(M, {
                id: `settings.codexMicro.inputMonitoring.denied`,
                defaultMessage: `Not granted`,
                description: `Denied macOS Input Monitoring permission status`,
              }),
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `unavailable`:
    case void 0: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(`span`, {
              className: `text-sm text-secondary`,
              children: (0, $.jsx)(M, {
                id: `settings.codexMicro.inputMonitoring.unavailable`,
                defaultMessage: `Unavailable`,
                description: `Unavailable macOS Input Monitoring permission status`,
              }),
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
  }
}
function gi(e) {
  let t = (0, Ai.c)(13),
    { controlPlaneStatus: n, error: r, status: i } = e,
    a = i === `connected` && n === `unavailable`,
    o;
  bb0: switch (i) {
    case `connected`: {
      let e;
      (t[0] === a
        ? (e = t[1])
        : ((e = a
            ? (0, $.jsx)(M, { ...X.connectionControlUnavailable })
            : (0, $.jsx)(M, {
                id: `settings.codexMicro.connection.connected`,
                defaultMessage: `Connected`,
                description: `Connected Codex Micro status`,
              })),
          (t[0] = a),
          (t[1] = e)),
        (o = e));
      break bb0;
    }
    case `detected`: {
      let e;
      (t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(M, {
            id: `settings.codexMicro.connection.detected`,
            defaultMessage: `Detected`,
            description: `Detected Codex Micro status while the app connects`,
          })),
          (t[2] = e))
        : (e = t[2]),
        (o = e));
      break bb0;
    }
    case `not-detected`: {
      let e;
      (t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(M, {
            id: `settings.codexMicro.connection.notDetected`,
            defaultMessage: `Not detected`,
            description: `Disconnected Codex Micro status`,
          })),
          (t[3] = e))
        : (e = t[3]),
        (o = e));
      break bb0;
    }
    case `error`: {
      let e;
      (t[4] === r
        ? (e = t[5])
        : ((e = (0, $.jsx)(_i, { error: r })), (t[4] = r), (t[5] = e)),
        (o = e));
    }
  }
  let s = i === `error`,
    c = i !== `error` && !a,
    l;
  t[6] !== a || t[7] !== s || t[8] !== c
    ? ((l = S(`text-sm`, {
        "text-danger": s,
        "text-warning": a,
        "text-secondary": c,
      })),
      (t[6] = a),
      (t[7] = s),
      (t[8] = c),
      (t[9] = l))
    : (l = t[9]);
  let u;
  return (
    t[10] !== o || t[11] !== l
      ? ((u = (0, $.jsx)(`span`, { className: l, children: o })),
        (t[10] = o),
        (t[11] = l),
        (t[12] = u))
      : (u = t[12]),
    u
  );
}
function _i(e) {
  let t = (0, Ai.c)(3),
    { error: n } = e;
  if (n == null) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(M, { ...X.connectionProblem })), (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  let r = Fi[n],
    i;
  return (
    t[1] === r.label
      ? (i = t[2])
      : ((i = (0, $.jsx)(M, { ...r.label })), (t[1] = r.label), (t[2] = i)),
    i
  );
}
function vi(e) {
  let t = (0, Ai.c)(5),
    { controlPlaneStatus: n, deviceName: r, error: i } = e;
  if (n === `unavailable`) {
    let e;
    return (
      t[0] === r
        ? (e = t[1])
        : ((e = (0, $.jsx)(`span`, {
            className: `text-warning`,
            children: (0, $.jsx)(M, {
              ...X.connectionControlUnavailableDescription,
              values: { deviceName: r },
            }),
          })),
          (t[0] = r),
          (t[1] = e)),
      e
    );
  }
  let a;
  return (
    t[2] !== r || t[3] !== i
      ? ((a = (0, $.jsx)(`span`, {
          className: `text-danger`,
          children:
            i == null
              ? (0, $.jsx)(M, {
                  ...X.connectionProblemDescription,
                  values: { deviceName: r },
                })
              : (0, $.jsx)(M, {
                  ...Fi[i].description,
                  values: { deviceName: r },
                }),
        })),
        (t[2] = r),
        (t[3] = i),
        (t[4] = a))
      : (a = t[4]),
    a
  );
}
function yi(e) {
  let t = (0, Ai.c)(34),
    { keycap: n, voiceButtonMode: r } = e;
  switch (n.id) {
    case `FAST`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.fast`,
              defaultMessage: `Cycle speed`,
              description: `Codex Micro action label for the FAST keycap, which cycles through available Standard, Fast, and Ultrafast speeds`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `APPR`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.approve`,
              defaultMessage: `Approve`,
              description: `Codex Micro action label for the APPR keycap`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `REJ`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.reject`,
              defaultMessage: `Reject`,
              description: `Codex Micro action label for the REJ keycap`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `SPLIT`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.split`,
              defaultMessage: `Fork chat`,
              description: `Codex Micro action label for the SPLIT keycap that forks the current chat`,
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
    case `MIC`:
    case `MIC1`: {
      let e;
      return (
        t[4] === r
          ? (e = t[5])
          : ((e =
              r === `realtime`
                ? (0, $.jsx)(M, { ...X.microphoneKeyStartVoiceChat })
                : (0, $.jsx)(M, { ...X.microphoneKeyPushToTalk })),
            (t[4] = r),
            (t[5] = e)),
        e
      );
    }
    case `CODEX`: {
      let e;
      return (
        t[6] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.codex`,
              defaultMessage: `Send message`,
              description: `Codex Micro action label for the CODEX keycap`,
            })),
            (t[6] = e))
          : (e = t[6]),
        e
      );
    }
    case `BUG`: {
      let e;
      return (
        t[7] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.bug`,
              defaultMessage: `Open feedback`,
              description: `Codex Micro action label for the BUG keycap`,
            })),
            (t[7] = e))
          : (e = t[7]),
        e
      );
    }
    case `OAI`: {
      let e;
      return (
        t[8] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.oai`,
              defaultMessage: `Open OpenAI docs`,
              description: `Codex Micro action label for the OAI keycap`,
            })),
            (t[8] = e))
          : (e = t[8]),
        e
      );
    }
    case `TERM`: {
      let e;
      return (
        t[9] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.terminal`,
              defaultMessage: `Toggle terminal`,
              description: `Codex Micro action label for the TERM keycap`,
            })),
            (t[9] = e))
          : (e = t[9]),
        e
      );
    }
    case `DWN`: {
      let e;
      return (
        t[10] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.download`,
              defaultMessage: `Copy chat as Markdown`,
              description: `Codex Micro action label for the DWN keycap`,
            })),
            (t[10] = e))
          : (e = t[10]),
        e
      );
    }
    case `DEL`: {
      let e;
      return (
        t[11] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.delete`,
              defaultMessage: `Archive chat`,
              description: `Codex Micro action label for the DEL keycap`,
            })),
            (t[11] = e))
          : (e = t[11]),
        e
      );
    }
    case `NEW`: {
      let e;
      return (
        t[12] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.new`,
              defaultMessage: `New chat`,
              description: `Codex Micro action label for the NEW keycap`,
            })),
            (t[12] = e))
          : (e = t[12]),
        e
      );
    }
    case `NAV`: {
      let e;
      return (
        t[13] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.navigation`,
              defaultMessage: `Open browser tab`,
              description: `Codex Micro action label for the NAV keycap`,
            })),
            (t[13] = e))
          : (e = t[13]),
        e
      );
    }
    case `MAGIC`: {
      let e;
      return (
        t[14] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.pinThread`,
              defaultMessage: `Pin or unpin chat`,
              description: `Codex Micro action label for the MAGIC keycap`,
            })),
            (t[14] = e))
          : (e = t[14]),
        e
      );
    }
    case `DIFF`: {
      let e;
      return (
        t[15] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.review`,
              defaultMessage: `Toggle Changes`,
              description: `Codex Micro action label for the DIFF keycap, which toggles the Changes tab showing local diffs`,
            })),
            (t[15] = e))
          : (e = t[15]),
        e
      );
    }
    case `BRCH`: {
      let e;
      return (
        t[16] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.draftPullRequest`,
              defaultMessage: `Create draft PR`,
              description: `Codex Micro action label for the draft pull request keycap`,
            })),
            (t[16] = e))
          : (e = t[16]),
        e
      );
    }
    case `BRANCH`: {
      let e;
      return (
        t[17] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.branch`,
              defaultMessage: `Create branch`,
              description: `Codex Micro action label for the branch keycap`,
            })),
            (t[17] = e))
          : (e = t[17]),
        e
      );
    }
    case `MRG`: {
      let e;
      return (
        t[18] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.mergePullRequest`,
              defaultMessage: `Merge PR`,
              description: `Codex Micro action label for the MRG keycap`,
            })),
            (t[18] = e))
          : (e = t[18]),
        e
      );
    }
    case `GIT`: {
      let e;
      return (
        t[19] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.git`,
              defaultMessage: `Commit or push`,
              description: `Codex Micro action label for the GIT keycap`,
            })),
            (t[19] = e))
          : (e = t[19]),
        e
      );
    }
    case `PR`: {
      let e;
      return (
        t[20] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.pullRequest`,
              defaultMessage: `Create PR`,
              description: `Codex Micro action label for the PR keycap`,
            })),
            (t[20] = e))
          : (e = t[20]),
        e
      );
    }
    case `PLAY`: {
      let e;
      return (
        t[21] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.runAction`,
              defaultMessage: `Run primary action`,
              description: `Codex Micro action label for the PLAY keycap`,
            })),
            (t[21] = e))
          : (e = t[21]),
        e
      );
    }
    case `SETUP`:
    case `LAB`: {
      let e;
      return (
        t[22] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.settings`,
              defaultMessage: `Open Settings`,
              description: `Codex Micro action label for settings keycaps`,
            })),
            (t[22] = e))
          : (e = t[22]),
        e
      );
    }
    case `PARTY`: {
      let e;
      return (
        t[23] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.sideChat`,
              defaultMessage: `Open side chat`,
              description: `Codex Micro action label for the PARTY keycap`,
            })),
            (t[23] = e))
          : (e = t[23]),
        e
      );
    }
    case `FOLD`: {
      let e;
      return (
        t[24] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.folder`,
              defaultMessage: `Open folder`,
              description: `Codex Micro action label for the FOLD keycap`,
            })),
            (t[24] = e))
          : (e = t[24]),
        e
      );
    }
    case `UPL`: {
      let e;
      return (
        t[25] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.attachFiles`,
              defaultMessage: `Attach files and folders`,
              description: `Codex Micro action label for the UPL keycap`,
            })),
            (t[25] = e))
          : (e = t[25]),
        e
      );
    }
    case `APPS`: {
      let e;
      return (
        t[26] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.apps`,
              defaultMessage: `Open plugins`,
              description: `Codex Micro action label for the APPS keycap`,
            })),
            (t[26] = e))
          : (e = t[26]),
        e
      );
    }
    case `YEET`: {
      let e;
      return (
        t[27] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.yeet`,
              defaultMessage: `Write :yeet: in the composer`,
              description: `Codex Micro action label for the YEET keycap`,
            })),
            (t[27] = e))
          : (e = t[27]),
        e
      );
    }
    case `YOLO`: {
      let e;
      return (
        t[28] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.yolo`,
              defaultMessage: `Write :yolo: in the composer`,
              description: `Codex Micro action label for the YOLO keycap`,
            })),
            (t[28] = e))
          : (e = t[28]),
        e
      );
    }
    case `EMPT1`:
    case `EMPT2`:
    case `EMPT3`:
    case `EMPT4`:
    case `EMPT5`: {
      let e;
      return (
        t[29] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.custom`,
              defaultMessage: `Assign any shortcut`,
              description: `Codex Micro action label for empty keycaps`,
            })),
            (t[29] = e))
          : (e = t[29]),
        e
      );
    }
    case `PAINT`: {
      let e;
      return (
        t[30] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.addPhotos`,
              defaultMessage: `Add photos`,
              description: `Codex Micro action label for the PAINT keycap`,
            })),
            (t[30] = e))
          : (e = t[30]),
        e
      );
    }
    case `TIME`: {
      let e;
      return (
        t[31] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.automations`,
              defaultMessage: `Open Scheduled`,
              description: `Codex Micro action label for the TIME keycap`,
            })),
            (t[31] = e))
          : (e = t[31]),
        e
      );
    }
    case `MIND+`: {
      let e;
      return (
        t[32] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.increaseReasoningEffort`,
              defaultMessage: `Increase reasoning effort`,
              description: `Codex Micro action label for the filled brain keycap`,
            })),
            (t[32] = e))
          : (e = t[32]),
        e
      );
    }
    case `MIND-`: {
      let e;
      return (
        t[33] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.decreaseReasoningEffort`,
              defaultMessage: `Decrease reasoning effort`,
              description: `Codex Micro action label for the outline brain keycap`,
            })),
            (t[33] = e))
          : (e = t[33]),
        e
      );
    }
  }
}
function bi(e) {
  let t = (0, Ai.c)(37),
    { keycap: n, skills: r, slot: i, voiceButtonMode: a } = e,
    o = te(),
    s = i.action?.type === `skill` ? i.action : null,
    c = i.action?.type === `composer-text` ? i.action : null,
    l = i.action?.type === `command` ? i.action.commandId : i.commandId,
    u,
    d,
    f,
    p;
  if (
    t[0] !== l ||
    t[1] !== c ||
    t[2] !== s ||
    t[3] !== o ||
    t[4] !== n ||
    t[5] !== r ||
    t[6] !== a
  ) {
    p = l == null ? null : pn(l);
    let e = p;
    (e == null && n.action.type === `command` && (e = pn(n.action.command)),
      (f = e == null ? null : Nn(e, o).description));
    bb0: switch (n.action.type) {
      case `command`:
        u = null;
        break bb0;
      case `composer-text`: {
        let e;
        (t[11] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.composerText.description`,
              defaultMessage: `Available when a composer is active`,
              description: `Availability description for Codex Micro composer text keycaps`,
            })),
            (t[11] = e))
          : (e = t[11]),
          (u = e));
        break bb0;
      }
      case `custom-shortcut`: {
        let e;
        (t[12] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.custom.description`,
              defaultMessage: `Choose a shortcut to assign`,
              description: `Description for an unassigned Codex Micro custom keycap`,
            })),
            (t[12] = e))
          : (e = t[12]),
          (u = e));
        break bb0;
      }
      case `external-url`: {
        let e;
        (t[13] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(M, {
              id: `settings.codexMicro.keycaps.externalUrl.description`,
              defaultMessage: `Opens in your preferred browser`,
              description: `Description for a Codex Micro external URL keycap`,
            })),
            (t[13] = e))
          : (e = t[13]),
          (u = e));
        break bb0;
      }
      case `named`: {
        let e;
        (t[14] === a
          ? (e = t[15])
          : ((e =
              a === `realtime`
                ? (0, $.jsx)(M, { ...X.microphoneKeyVoiceChatDescription })
                : (0, $.jsx)(M, { ...X.microphoneKeyPushToTalkDescription })),
            (t[14] = a),
            (t[15] = e)),
          (u = e));
      }
    }
    if (c != null) {
      let e;
      (t[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(M, {
            id: `settings.codexMicro.keycaps.customComposerText`,
            defaultMessage: `Insert text`,
            description: `Codex Micro action label for a keycap assigned custom composer text`,
          })),
          (t[16] = e))
        : (e = t[16]),
        (d = e));
    } else if (s != null) {
      let e;
      (t[17] !== s || t[18] !== o || t[19] !== r
        ? ((e = Fn(s, r, o)),
          (t[17] = s),
          (t[18] = o),
          (t[19] = r),
          (t[20] = e))
        : (e = t[20]),
        (d = e));
    } else if (p != null) d = jn(p, o);
    else {
      let e;
      (t[21] !== n || t[22] !== a
        ? ((e = (0, $.jsx)(yi, { keycap: n, voiceButtonMode: a })),
          (t[21] = n),
          (t[22] = a),
          (t[23] = e))
        : (e = t[23]),
        (d = e));
    }
    ((t[0] = l),
      (t[1] = c),
      (t[2] = s),
      (t[3] = o),
      (t[4] = n),
      (t[5] = r),
      (t[6] = a),
      (t[7] = u),
      (t[8] = d),
      (t[9] = f),
      (t[10] = p));
  } else ((u = t[7]), (d = t[8]), (f = t[9]), (p = t[10]));
  let m;
  if (c != null) {
    let e;
    (t[24] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(M, {
          id: `settings.codexMicro.keycaps.customComposerText.description`,
          defaultMessage: `Adds custom text to the active prompt without sending it`,
          description: `Description for a Codex Micro keycap assigned custom composer text`,
        })),
        (t[24] = e))
      : (e = t[24]),
      (m = e));
  } else m = s == null ? (f ?? (p == null ? u : null)) : null;
  let h;
  t[25] === n ? (h = t[26]) : ((h = ki(n)), (t[25] = n), (t[26] = h));
  let g;
  t[27] === h
    ? (g = t[28])
    : ((g = (0, $.jsx)(`span`, {
        className: `font-mono text-xs font-semibold`,
        children: h,
      })),
      (t[27] = h),
      (t[28] = g));
  let _;
  t[29] === d
    ? (_ = t[30])
    : ((_ = (0, $.jsx)(`span`, { className: `text-xs`, children: d })),
      (t[29] = d),
      (t[30] = _));
  let v;
  t[31] === m
    ? (v = t[32])
    : ((v = (0, $.jsx)(`span`, {
        className: `text-xs opacity-65`,
        children: m,
      })),
      (t[31] = m),
      (t[32] = v));
  let y;
  return (
    t[33] !== g || t[34] !== _ || t[35] !== v
      ? ((y = (0, $.jsxs)(`div`, {
          className: `flex min-w-32 flex-col gap-0.5`,
          children: [g, _, v],
        })),
        (t[33] = g),
        (t[34] = _),
        (t[35] = v),
        (t[36] = y))
      : (y = t[36]),
    y
  );
}
function xi(e) {
  let t = (0, Ai.c)(112),
    {
      commands: r,
      layout: a,
      skills: o,
      slotId: s,
      voiceButtonMode: c,
      onOpenChange: l,
      onSave: u,
    } = e,
    d = te(),
    f = a.slots[s],
    [p, m] = (0, ji.useState)(f.keycapId),
    h;
  t[0] !== f.action || t[1] !== f.commandId
    ? ((h =
        f.action ??
        (f.commandId == null
          ? void 0
          : { type: `command`, commandId: f.commandId })),
      (t[0] = f.action),
      (t[1] = f.commandId),
      (t[2] = h))
    : (h = t[2]);
  let [g, _] = (0, ji.useState)(h),
    [y, b] = (0, ji.useState)(``),
    [x, C] = (0, ji.useState)(null),
    w;
  t[3] === p ? (w = t[4]) : ((w = Sn(p)), (t[3] = p), (t[4] = w));
  let T = w,
    E,
    D,
    k,
    A,
    j,
    N,
    P,
    I,
    L,
    R,
    z,
    B,
    V,
    H,
    U,
    W;
  if (
    t[5] !== d ||
    t[6] !== a ||
    t[7] !== l ||
    t[8] !== u ||
    t[9] !== y ||
    t[10] !== g ||
    t[11] !== T ||
    t[12] !== o ||
    t[13] !== s ||
    t[14] !== c
  ) {
    let e = g?.type === `command` ? pn(g.commandId) : null,
      r;
    (t[31] !== d || t[32] !== T.action.type
      ? ((r =
          T.action.type === `custom-shortcut`
            ? d.formatMessage({
                id: `settings.codexMicro.editor.customShortcut.none`,
                defaultMessage: `Unassigned`,
                description: `Dropdown option that clears a Codex Micro keycap command`,
              })
            : d.formatMessage({
                id: `settings.codexMicro.editor.customShortcut.useDefault`,
                defaultMessage: `Use keycap default`,
                description: `Dropdown option that restores a Codex Micro keycap's predefined action`,
              })),
        (t[31] = d),
        (t[32] = T.action.type),
        (t[33] = r))
      : (r = t[33]),
      (A = r));
    let f = bn(s),
      p;
    t[34] === y
      ? (p = t[35])
      : ((p = (e) => Oi(e, y)), (t[34] = y), (t[35] = p));
    let h = f.filter(p),
      x = di(a);
    if (g?.type === `composer-text`) {
      let e;
      (t[36] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(M, {
            id: `settings.codexMicro.editor.action.insertText.description`,
            defaultMessage: `Add text to the active prompt without sending it`,
            description: `Description of the custom composer text action for a Codex Micro keycap`,
          })),
          (t[36] = e))
        : (e = t[36]),
        (j = e));
    } else if (g?.type === `skill`) {
      let e;
      (t[37] !== d || t[38] !== g || t[39] !== o
        ? ((e = Fn(g, o, d)),
          (t[37] = d),
          (t[38] = g),
          (t[39] = o),
          (t[40] = e))
        : (e = t[40]),
        (j = e));
    } else if (e != null) j = jn(e, d);
    else if (T.action.type === `custom-shortcut`) {
      let e;
      (t[41] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(M, {
            id: `settings.codexMicro.editor.customShortcut.unassigned`,
            defaultMessage: `Unassigned`,
            description: `Label shown when a Codex Micro keycap has no command assigned`,
          })),
          (t[41] = e))
        : (e = t[41]),
        (j = e));
    } else {
      let e;
      (t[42] !== T || t[43] !== c
        ? ((e = (0, $.jsx)(M, {
            id: `settings.codexMicro.editor.customShortcut.defaultAction`,
            defaultMessage: `Keycap default: {action}`,
            description: `Description shown when a Codex Micro keycap uses its predefined action`,
            values: {
              action: (0, $.jsx)(
                yi,
                { keycap: T, voiceButtonMode: c },
                `action`,
              ),
            },
          })),
          (t[42] = T),
          (t[43] = c),
          (t[44] = e))
        : (e = t[44]),
        (j = e));
    }
    ((k = ue),
      (P = !0),
      (I = `wide`),
      (L = l),
      (D = ne),
      (H = `form`),
      (U = `max-h-[calc(100vh-4rem)] min-h-0 gap-0 overflow-hidden`),
      t[45] !== u || t[46] !== g || t[47] !== e?.id || t[48] !== T.id
        ? ((W = (t) => {
            (t.preventDefault(),
              (g?.type !== `composer-text` || g.text.length !== 0) &&
                u({
                  keycapId: T.id,
                  commandId: e?.id,
                  action:
                    g?.type === `skill` || g?.type === `composer-text`
                      ? g
                      : void 0,
                }));
          }),
          (t[45] = u),
          (t[46] = g),
          (t[47] = e?.id),
          (t[48] = T.id),
          (t[49] = W))
        : (W = t[49]));
    let C;
    (t[50] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((C = (0, $.jsx)(be, {
          children: (0, $.jsx)(M, {
            id: `settings.codexMicro.editor.title`,
            defaultMessage: `Edit keycap`,
            description: `Title for the Codex Micro keycap slot editor`,
          }),
        })),
        (t[50] = C))
      : (C = t[50]),
      t[51] === s
        ? (N = t[52])
        : ((N = (0, $.jsx)(O, {
            children: (0, $.jsx)(v, {
              title: C,
              subtitle: (0, $.jsx)(n, {
                children: (0, $.jsx)(M, {
                  id: `settings.codexMicro.editor.subtitle`,
                  defaultMessage: `Choose what appears on {slotId}`,
                  description: `Subtitle for the Codex Micro keycap slot editor`,
                  values: { slotId: s },
                }),
              }),
            }),
          })),
          (t[51] = s),
          (t[52] = N)),
      (E = O),
      (B = `flex min-h-0 flex-1 flex-col gap-3`));
    let w;
    t[53] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((w = (0, $.jsx)(i, { className: `icon-sm shrink-0 text-tertiary` })),
        (t[53] = w))
      : (w = t[53]);
    let ee;
    t[54] === d
      ? (ee = t[55])
      : ((ee = d.formatMessage({
          id: `settings.codexMicro.editor.searchLabel`,
          defaultMessage: `Search keycaps`,
          description: `Accessible label for searching Codex Micro keycaps in the keycap editor`,
        })),
        (t[54] = d),
        (t[55] = ee));
    let F;
    t[56] === d
      ? (F = t[57])
      : ((F = d.formatMessage({
          id: `settings.codexMicro.editor.searchPlaceholder`,
          defaultMessage: `Search keycaps`,
          description: `Placeholder for searching Codex Micro keycaps in the keycap editor`,
        })),
        (t[56] = d),
        (t[57] = F));
    let te;
    (t[58] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((te = (e) => {
          b(e.currentTarget.value);
        }),
        (t[58] = te))
      : (te = t[58]),
      t[59] !== y || t[60] !== ee || t[61] !== F
        ? ((V = (0, $.jsxs)(`div`, {
            className: `flex h-10 shrink-0 items-center gap-2 rounded-lg border border-primary-outline bg-background-primary-soft/75 px-3 text-sm text-default`,
            children: [
              w,
              (0, $.jsx)(`input`, {
                autoFocus: !0,
                className: `min-w-0 flex-1 bg-transparent outline-none placeholder:text-tertiary`,
                "aria-label": ee,
                placeholder: F,
                value: y,
                onChange: te,
              }),
            ],
          })),
          (t[59] = y),
          (t[60] = ee),
          (t[61] = F),
          (t[62] = V))
        : (V = t[62]),
      (R = `vertical-scroll-fade-mask min-h-0 flex-1 overflow-y-auto px-1 pt-1 pb-1 [--edge-fade-distance:1rem]`),
      (z =
        h.length === 0
          ? (0, $.jsx)(`div`, {
              className: `flex min-h-28 items-center justify-center rounded-lg border border-default px-4 text-sm text-codex-description`,
              children: (0, $.jsx)(M, {
                id: `settings.codexMicro.editor.noKeycaps`,
                defaultMessage: `No matching keycaps`,
                description: `Empty state shown when keycap search returns no results`,
              }),
            })
          : (0, $.jsx)(`div`, {
              className: `grid grid-cols-[repeat(auto-fill,minmax(4.75rem,4.75rem))] justify-between gap-2`,
              children: h.map((e) => {
                let t = e.id === T.id,
                  n = x.find((t) => a.slots[t.slotId].keycapId === e.id);
                return (0, $.jsx)(
                  se,
                  {
                    delayOpen: !0,
                    tooltipContent: (0, $.jsx)(bi, {
                      keycap: e,
                      skills: o,
                      slot: n == null ? { keycapId: e.id } : a.slots[n.slotId],
                      voiceButtonMode: c,
                    }),
                    children: (0, $.jsxs)(`button`, {
                      type: `button`,
                      "aria-pressed": t,
                      className: S(
                        `cursor-interaction relative flex aspect-square w-[4.75rem] flex-col items-center justify-center gap-1.5 rounded-[0.8rem] border border-white/[0.86] bg-[#f7f5f1] px-2 py-2 text-[#171717] shadow-[inset_0_0_0_1px_rgba(228,228,228,0.68),0_1px_2px_rgba(79,72,63,0.18)] outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-white/[0.14] dark:bg-[#202127] dark:text-default dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06),0_1px_2px_rgba(0,0,0,0.32)]`,
                        t
                          ? `border-chart-blue/60 bg-chart-blue/10 text-info ring-1 ring-chart-blue/40 dark:border-chart-blue/80 dark:bg-chart-blue/20 dark:ring-chart-blue/60 dark:text-info`
                          : null,
                      ),
                      onClick: () => {
                        if (t) return;
                        m(e.id);
                        let r = n == null ? null : a.slots[n.slotId];
                        _(
                          r?.action ??
                            (r?.commandId == null
                              ? void 0
                              : { type: `command`, commandId: r.commandId }),
                        );
                      },
                      children: [
                        (0, $.jsx)(Vn, { keycap: e, className: `size-4` }),
                        (0, $.jsx)(`span`, {
                          className: `font-mono text-[11px]`,
                          children: ki(e),
                        }),
                      ],
                    }),
                  },
                  e.id,
                );
              }),
            })),
      (t[5] = d),
      (t[6] = a),
      (t[7] = l),
      (t[8] = u),
      (t[9] = y),
      (t[10] = g),
      (t[11] = T),
      (t[12] = o),
      (t[13] = s),
      (t[14] = c),
      (t[15] = E),
      (t[16] = D),
      (t[17] = k),
      (t[18] = A),
      (t[19] = j),
      (t[20] = N),
      (t[21] = P),
      (t[22] = I),
      (t[23] = L),
      (t[24] = R),
      (t[25] = z),
      (t[26] = B),
      (t[27] = V),
      (t[28] = H),
      (t[29] = U),
      (t[30] = W));
  } else
    ((E = t[15]),
      (D = t[16]),
      (k = t[17]),
      (A = t[18]),
      (j = t[19]),
      (N = t[20]),
      (P = t[21]),
      (I = t[22]),
      (L = t[23]),
      (R = t[24]),
      (z = t[25]),
      (B = t[26]),
      (V = t[27]),
      (H = t[28]),
      (U = t[29]),
      (W = t[30]));
  let K;
  t[63] !== R || t[64] !== z
    ? ((K = (0, $.jsx)(`div`, { className: R, children: z })),
      (t[63] = R),
      (t[64] = z),
      (t[65] = K))
    : (K = t[65]);
  let q;
  t[66] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, $.jsx)(M, {
        id: `settings.codexMicro.editor.action.label`,
        defaultMessage: `Assigned action`,
        description: `Label for choosing the action assigned to a Codex Micro keycap`,
      })),
      (t[66] = q))
    : (q = t[66]);
  let J;
  t[67] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((J = (e) => {
        C(e?.closest(`.codex-dialog`) ?? null);
      }),
      (t[67] = J))
    : (J = t[67]);
  let re;
  t[68] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((re = (0, $.jsx)(tt, {
        children: (0, $.jsx)(M, {
          id: `settings.codexMicro.editor.customShortcut.choose`,
          defaultMessage: `Choose`,
          description: `Button label for choosing the action assigned to a Codex Micro keycap`,
        }),
      })),
      (t[68] = re))
    : (re = t[68]);
  let ie;
  t[69] !== r || t[70] !== x || t[71] !== A || t[72] !== g || t[73] !== o
    ? ((ie = (0, $.jsx)(`div`, {
        ref: J,
        children: (0, $.jsx)(vr, {
          commands: r,
          noActionLabel: A,
          portalContainer: x,
          selectedAction: g,
          skills: o,
          triggerButton: re,
          onActionSelect: _,
        }),
      })),
      (t[69] = r),
      (t[70] = x),
      (t[71] = A),
      (t[72] = g),
      (t[73] = o),
      (t[74] = ie))
    : (ie = t[74]);
  let oe;
  t[75] !== j || t[76] !== ie
    ? ((oe = (0, $.jsx)(F, { label: q, description: j, control: ie })),
      (t[75] = j),
      (t[76] = ie),
      (t[77] = oe))
    : (oe = t[77]);
  let ce;
  t[78] !== d || t[79] !== g
    ? ((ce =
        g?.type === `composer-text`
          ? (0, $.jsx)(F, {
              className: `max-sm:flex-col max-sm:items-stretch`,
              label: (0, $.jsx)(M, {
                id: `settings.codexMicro.editor.composerText.label`,
                defaultMessage: `Text to insert`,
                description: `Label for custom text assigned to a Codex Micro keycap`,
              }),
              description: (0, $.jsx)(M, {
                id: `settings.codexMicro.editor.composerText.description`,
                defaultMessage: `Stored in your local Codex settings`,
                description: `Explanation of where custom text assigned to a Codex Micro keycap is stored`,
              }),
              control: (e) =>
                (0, $.jsx)(`div`, {
                  className: `w-72 max-w-full max-sm:w-full`,
                  children: (0, $.jsx)(it, {
                    ...e,
                    autoFocus: !0,
                    required: !0,
                    placeholder: d.formatMessage({
                      id: `settings.codexMicro.editor.composerText.placeholder`,
                      defaultMessage: `Enter text`,
                      description: `Placeholder for custom text assigned to a Codex Micro keycap`,
                    }),
                    rows: 3,
                    value: g.text,
                    variant: `settings`,
                    onChange: (e) => {
                      _({ type: `composer-text`, text: e.currentTarget.value });
                    },
                  }),
                }),
            })
          : null),
      (t[78] = d),
      (t[79] = g),
      (t[80] = ce))
    : (ce = t[80]);
  let le;
  t[81] !== oe || t[82] !== ce
    ? ((le = (0, $.jsxs)(G, { className: `shrink-0`, children: [oe, ce] })),
      (t[81] = oe),
      (t[82] = ce),
      (t[83] = le))
    : (le = t[83]);
  let de;
  t[84] !== E || t[85] !== K || t[86] !== le || t[87] !== B || t[88] !== V
    ? ((de = (0, $.jsxs)(E, { className: B, children: [V, K, le] })),
      (t[84] = E),
      (t[85] = K),
      (t[86] = le),
      (t[87] = B),
      (t[88] = V),
      (t[89] = de))
    : (de = t[89]);
  let fe;
  t[90] === l
    ? (fe = t[91])
    : ((fe = () => {
        l(!1);
      }),
      (t[90] = l),
      (t[91] = fe));
  let pe;
  t[92] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((pe = (0, $.jsx)(M, {
        id: `settings.codexMicro.editor.cancel`,
        defaultMessage: `Cancel`,
        description: `Cancel button label for the Codex Micro keycap slot editor`,
      })),
      (t[92] = pe))
    : (pe = t[92]);
  let me;
  t[93] === fe
    ? (me = t[94])
    : ((me = (0, $.jsx)(ee, {
        type: `button`,
        color: `ghost`,
        onClick: fe,
        children: pe,
      })),
      (t[93] = fe),
      (t[94] = me));
  let he;
  t[95] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((he = (0, $.jsx)(ee, {
        color: `primary`,
        type: `submit`,
        children: (0, $.jsx)(M, {
          id: `settings.codexMicro.editor.save`,
          defaultMessage: `Save`,
          description: `Save button label for the Codex Micro keycap slot editor`,
        }),
      })),
      (t[95] = he))
    : (he = t[95]);
  let ge;
  t[96] === me
    ? (ge = t[97])
    : ((ge = (0, $.jsx)(O, {
        children: (0, $.jsxs)(ae, { children: [me, he] }),
      })),
      (t[96] = me),
      (t[97] = ge));
  let _e;
  t[98] !== D ||
  t[99] !== N ||
  t[100] !== de ||
  t[101] !== ge ||
  t[102] !== H ||
  t[103] !== U ||
  t[104] !== W
    ? ((_e = (0, $.jsxs)(D, {
        as: H,
        className: U,
        onSubmit: W,
        children: [N, de, ge],
      })),
      (t[98] = D),
      (t[99] = N),
      (t[100] = de),
      (t[101] = ge),
      (t[102] = H),
      (t[103] = U),
      (t[104] = W),
      (t[105] = _e))
    : (_e = t[105]);
  let ve;
  return (
    t[106] !== k ||
    t[107] !== P ||
    t[108] !== I ||
    t[109] !== L ||
    t[110] !== _e
      ? ((ve = (0, $.jsx)(k, {
          open: P,
          size: I,
          onOpenChange: L,
          children: _e,
        })),
        (t[106] = k),
        (t[107] = P),
        (t[108] = I),
        (t[109] = L),
        (t[110] = _e),
        (t[111] = ve))
      : (ve = t[111]),
    ve
  );
}
function Si(e) {
  let t = (0, Ai.c)(84),
    {
      agentSlots: n,
      commands: r,
      customAgentAssignments: i,
      deviceName: a,
      isEncoderEditorOpen: o,
      layout: s,
      previewState: c,
      skills: l,
      voiceButtonMode: u,
      onEditAgentKey: d,
      onEditSlot: f,
      onEncoderEditorOpenChange: p,
      onSetAnalogAction: m,
      onSetEncoderAction: h,
      onSelectAnalogDirection: g,
      onSetAnalogEditorOpen: _,
    } = e,
    v = te(),
    [y, b, x, S, C, w] = Ii,
    T;
  t[0] === c.pressedKeys
    ? (T = t[1])
    : ((T = c.pressedKeys.includes(`ENC_PRESS`)),
      (t[0] = c.pressedKeys),
      (t[1] = T));
  let E = T,
    D;
  t[2] !== r ||
  t[3] !== a ||
  t[4] !== o ||
  t[5] !== E ||
  t[6] !== s.encoder ||
  t[7] !== s.encoderMode ||
  t[8] !== p ||
  t[9] !== h ||
  t[10] !== c.knobPulse ||
  t[11] !== l
    ? ((D =
        s.encoderMode === `custom`
          ? (0, $.jsx)(wr, {
              commands: r,
              deviceName: a,
              isPressed: E,
              mapping: s.encoder,
              open: o,
              pulse: c.knobPulse,
              skills: l,
              onActionChange: h,
              onOpenChange: p,
            })
          : (0, $.jsx)(Ti, {
              deviceName: a,
              isPressed: E,
              mode: s.encoderMode,
              pulse: c.knobPulse,
            })),
      (t[2] = r),
      (t[3] = a),
      (t[4] = o),
      (t[5] = E),
      (t[6] = s.encoder),
      (t[7] = s.encoderMode),
      (t[8] = p),
      (t[9] = h),
      (t[10] = c.knobPulse),
      (t[11] = l),
      (t[12] = D))
    : (D = t[12]);
  let O;
  t[13] !== n ||
  t[14] !== r ||
  t[15] !== i ||
  t[16] !== v ||
  t[17] !== s.analogStick ||
  t[18] !== d ||
  t[19] !== g ||
  t[20] !== m ||
  t[21] !== _ ||
  t[22] !== c.joystick ||
  t[23] !== c.pressedKeys ||
  t[24] !== c.selectedAnalogDirection ||
  t[25] !== l
    ? ((O = Be.map((e, t) =>
        (0, $.jsxs)(
          ji.Fragment,
          {
            children: [
              t === 2
                ? (0, $.jsx)(lr, {
                    commands: r,
                    joystick: c.joystick,
                    mapping: s.analogStick,
                    selectedDirection: c.selectedAnalogDirection,
                    skills: l,
                    onActionChange: m,
                    onDirectionSelect: g,
                    onEditorOpenChange: _,
                  })
                : null,
              (0, $.jsx)(Un, {
                surface: `opaque`,
                assignmentTitle: wi(i?.[e], l, v),
                keycap: Ci(i?.[e]),
                position: t + 1,
                isPressed: c.pressedKeys.includes(e),
                slot: n[t],
                onClick: d == null ? void 0 : () => d(e),
              }),
            ],
          },
          e,
        ),
      )),
      (t[13] = n),
      (t[14] = r),
      (t[15] = i),
      (t[16] = v),
      (t[17] = s.analogStick),
      (t[18] = d),
      (t[19] = g),
      (t[20] = m),
      (t[21] = _),
      (t[22] = c.joystick),
      (t[23] = c.pressedKeys),
      (t[24] = c.selectedAnalogDirection),
      (t[25] = l),
      (t[26] = O))
    : (O = t[26]);
  let k = s.slots[y.slotId],
    A = y.slotId,
    ee;
  t[27] === c.pressedKeys
    ? (ee = t[28])
    : ((ee = Di(c.pressedKeys, y.keys)), (t[27] = c.pressedKeys), (t[28] = ee));
  let j;
  t[29] !== f || t[30] !== l || t[31] !== k || t[32] !== ee || t[33] !== u
    ? ((j = (0, $.jsx)(Ei, {
        slot: k,
        slotId: A,
        isPressed: ee,
        skills: l,
        voiceButtonMode: u,
        onEditSlot: f,
      })),
      (t[29] = f),
      (t[30] = l),
      (t[31] = k),
      (t[32] = ee),
      (t[33] = u),
      (t[34] = j))
    : (j = t[34]);
  let M = s.slots[b.slotId],
    N = b.slotId,
    P;
  t[35] === c.pressedKeys
    ? (P = t[36])
    : ((P = Di(c.pressedKeys, b.keys)), (t[35] = c.pressedKeys), (t[36] = P));
  let F;
  t[37] !== f || t[38] !== l || t[39] !== P || t[40] !== M || t[41] !== u
    ? ((F = (0, $.jsx)(Ei, {
        slot: M,
        slotId: N,
        isPressed: P,
        skills: l,
        voiceButtonMode: u,
        onEditSlot: f,
      })),
      (t[37] = f),
      (t[38] = l),
      (t[39] = P),
      (t[40] = M),
      (t[41] = u),
      (t[42] = F))
    : (F = t[42]);
  let I = s.slots[x.slotId],
    L = x.slotId,
    R;
  t[43] === c.pressedKeys
    ? (R = t[44])
    : ((R = Di(c.pressedKeys, x.keys)), (t[43] = c.pressedKeys), (t[44] = R));
  let z;
  t[45] !== f || t[46] !== l || t[47] !== I || t[48] !== R || t[49] !== u
    ? ((z = (0, $.jsx)(Ei, {
        slot: I,
        slotId: L,
        isPressed: R,
        skills: l,
        voiceButtonMode: u,
        onEditSlot: f,
      })),
      (t[45] = f),
      (t[46] = l),
      (t[47] = I),
      (t[48] = R),
      (t[49] = u),
      (t[50] = z))
    : (z = t[50]);
  let B = s.slots[S.slotId],
    V = S.slotId,
    H;
  t[51] === c.pressedKeys
    ? (H = t[52])
    : ((H = Di(c.pressedKeys, S.keys)), (t[51] = c.pressedKeys), (t[52] = H));
  let U;
  t[53] !== f || t[54] !== l || t[55] !== B || t[56] !== H || t[57] !== u
    ? ((U = (0, $.jsx)(Ei, {
        slot: B,
        slotId: V,
        isPressed: H,
        skills: l,
        voiceButtonMode: u,
        onEditSlot: f,
      })),
      (t[53] = f),
      (t[54] = l),
      (t[55] = B),
      (t[56] = H),
      (t[57] = u),
      (t[58] = U))
    : (U = t[58]);
  let W;
  t[59] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, $.jsx)(Gn, {})), (t[59] = W))
    : (W = t[59]);
  let G;
  t[60] !== s.separateMicrophoneKeys ||
  t[61] !== s.slots ||
  t[62] !== f ||
  t[63] !== c.pressedKeys ||
  t[64] !== l ||
  t[65] !== u
    ? ((G = s.separateMicrophoneKeys
        ? Li.map((e) =>
            (0, $.jsx)(
              Ei,
              {
                slot: s.slots[e.slotId],
                slotId: e.slotId,
                isPressed: Di(c.pressedKeys, e.keys),
                skills: l,
                voiceButtonMode: u,
                onEditSlot: f,
              },
              e.slotId,
            ),
          )
        : (0, $.jsx)(Ei, {
            slot: s.slots[C.slotId],
            slotId: C.slotId,
            className: `col-span-2`,
            isPressed: Di(c.pressedKeys, C.keys),
            skills: l,
            voiceButtonMode: u,
            onEditSlot: f,
          })),
      (t[60] = s.separateMicrophoneKeys),
      (t[61] = s.slots),
      (t[62] = f),
      (t[63] = c.pressedKeys),
      (t[64] = l),
      (t[65] = u),
      (t[66] = G))
    : (G = t[66]);
  let K = s.slots[w.slotId],
    ne = w.slotId,
    q;
  t[67] === c.pressedKeys
    ? (q = t[68])
    : ((q = Di(c.pressedKeys, w.keys)), (t[67] = c.pressedKeys), (t[68] = q));
  let J;
  t[69] !== f || t[70] !== l || t[71] !== K || t[72] !== q || t[73] !== u
    ? ((J = (0, $.jsx)(Ei, {
        slot: K,
        slotId: ne,
        isPressed: q,
        skills: l,
        voiceButtonMode: u,
        onEditSlot: f,
      })),
      (t[69] = f),
      (t[70] = l),
      (t[71] = K),
      (t[72] = q),
      (t[73] = u),
      (t[74] = J))
    : (J = t[74]);
  let re;
  return (
    t[75] !== F ||
    t[76] !== z ||
    t[77] !== U ||
    t[78] !== D ||
    t[79] !== G ||
    t[80] !== J ||
    t[81] !== O ||
    t[82] !== j
      ? ((re = (0, $.jsx)(`div`, {
          className: `flex justify-center px-4 py-5`,
          children: (0, $.jsxs)(Bn, { children: [D, O, j, F, z, U, W, G, J] }),
        })),
        (t[75] = F),
        (t[76] = z),
        (t[77] = U),
        (t[78] = D),
        (t[79] = G),
        (t[80] = J),
        (t[81] = O),
        (t[82] = j),
        (t[83] = re))
      : (re = t[83]),
    re
  );
}
function Ci(e) {
  return e != null && `type` in e && e.type === `keycap`
    ? Sn(e.keycapId)
    : void 0;
}
function wi(e, t, n) {
  if (!(e == null || `threadKey` in e))
    return e.type === `keycap`
      ? n.formatMessage(
          {
            id: `settings.codexMicro.agentKeyPreview.keycap`,
            defaultMessage: `{keycapId} keycap`,
            description: `Title for a keycap assigned to a Codex Micro agent key`,
          },
          { keycapId: e.keycapId },
        )
      : Fn(e, t, n);
}
function Ti(e) {
  let t = (0, Ai.c)(33),
    { deviceName: n, isPressed: r, mode: i, pulse: a } = e,
    o = te(),
    s = Pi[i],
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, $.jsx)(`span`, {
        className: `text-xs font-semibold`,
        children: (0, $.jsx)(M, {
          id: `settings.codexMicro.keyboardLayout.knobTooltip.title`,
          defaultMessage: `Knob controls`,
          description: `Title for the tooltip describing Codex Micro encoder knob controls`,
        }),
      })),
      (t[0] = c))
    : (c = t[0]);
  let l;
  t[1] === s.description
    ? (l = t[2])
    : ((l = (0, $.jsx)(`span`, {
        className: `text-xs opacity-65`,
        children: (0, $.jsx)(M, { ...s.description }),
      })),
      (t[1] = s.description),
      (t[2] = l));
  let u;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, $.jsx)(`dt`, {
        className: `font-medium whitespace-nowrap`,
        children: (0, $.jsx)(M, {
          id: `settings.codexMicro.keyboardLayout.knobTooltip.turnRight`,
          defaultMessage: `Turn right`,
          description: `Label for turning the Codex Micro encoder knob clockwise`,
        }),
      })),
      (t[3] = u))
    : (u = t[3]);
  let d;
  t[4] === s.turnRightAction
    ? (d = t[5])
    : ((d = (0, $.jsx)(`dd`, {
        className: `opacity-65`,
        children: (0, $.jsx)(M, { ...s.turnRightAction }),
      })),
      (t[4] = s.turnRightAction),
      (t[5] = d));
  let f;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, $.jsx)(`dt`, {
        className: `font-medium whitespace-nowrap`,
        children: (0, $.jsx)(M, {
          id: `settings.codexMicro.keyboardLayout.knobTooltip.turnLeft`,
          defaultMessage: `Turn left`,
          description: `Label for turning the Codex Micro encoder knob counterclockwise`,
        }),
      })),
      (t[6] = f))
    : (f = t[6]);
  let p;
  t[7] === s.turnLeftAction
    ? (p = t[8])
    : ((p = (0, $.jsx)(`dd`, {
        className: `opacity-65`,
        children: (0, $.jsx)(M, { ...s.turnLeftAction }),
      })),
      (t[7] = s.turnLeftAction),
      (t[8] = p));
  let m;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, $.jsx)(`dt`, {
        className: `font-medium whitespace-nowrap`,
        children: (0, $.jsx)(M, {
          id: `settings.codexMicro.keyboardLayout.knobTooltip.click`,
          defaultMessage: `Click`,
          description: `Label for clicking the Codex Micro encoder knob once`,
        }),
      })),
      (t[9] = m))
    : (m = t[9]);
  let h;
  t[10] === s.clickAction
    ? (h = t[11])
    : ((h = (0, $.jsx)(`dd`, {
        className: `opacity-65`,
        children: (0, $.jsx)(M, { ...s.clickAction }),
      })),
      (t[10] = s.clickAction),
      (t[11] = h));
  let g;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, $.jsx)(`dt`, {
        className: `font-medium whitespace-nowrap`,
        children: (0, $.jsx)(M, {
          id: `settings.codexMicro.keyboardLayout.knobTooltip.pressAndHold`,
          defaultMessage: `Press and hold`,
          description: `Label for pressing and holding the Codex Micro encoder knob`,
        }),
      })),
      (t[12] = g))
    : (g = t[12]);
  let _;
  t[13] === n
    ? (_ = t[14])
    : ((_ = (0, $.jsx)(`dd`, {
        className: `opacity-65`,
        children: (0, $.jsx)(M, {
          id: `settings.codexMicro.keyboardLayout.knobTooltip.pressAndHoldActionByDevice`,
          defaultMessage: `Open {deviceName} settings`,
          description: `Action performed when pressing and holding the Codex Micro or Creator Micro encoder knob`,
          values: { deviceName: n },
        }),
      })),
      (t[13] = n),
      (t[14] = _));
  let v;
  t[15] !== _ || t[16] !== d || t[17] !== p || t[18] !== h
    ? ((v = (0, $.jsxs)(`dl`, {
        className: `grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 text-xs leading-4`,
        children: [u, d, f, p, m, h, g, _],
      })),
      (t[15] = _),
      (t[16] = d),
      (t[17] = p),
      (t[18] = h),
      (t[19] = v))
    : (v = t[19]);
  let y;
  t[20] !== v || t[21] !== l
    ? ((y = (0, $.jsxs)(`div`, {
        className: `flex w-64 flex-col gap-2.5 p-3`,
        children: [c, l, v],
      })),
      (t[20] = v),
      (t[21] = l),
      (t[22] = y))
    : (y = t[22]);
  let b;
  t[23] !== n || t[24] !== o
    ? ((b = o.formatMessage(
        {
          id: `settings.codexMicro.keyboardLayout.knobByDevice`,
          defaultMessage: `{deviceName} knob`,
          description: `Accessible label for the encoder knob in the Codex Micro or Creator Micro keyboard preview`,
        },
        { deviceName: n },
      )),
      (t[23] = n),
      (t[24] = o),
      (t[25] = b))
    : (b = t[25]);
  let x;
  t[26] !== r || t[27] !== a || t[28] !== b
    ? ((x = (0, $.jsx)(Hn, { ariaLabel: b, isPressed: r, pulse: a })),
      (t[26] = r),
      (t[27] = a),
      (t[28] = b),
      (t[29] = x))
    : (x = t[29]);
  let S;
  return (
    t[30] !== y || t[31] !== x
      ? ((S = (0, $.jsx)(se, {
          align: `start`,
          delayOpen: !0,
          disablePadding: !0,
          tooltipMaxWidth: `18rem`,
          tooltipContent: y,
          children: x,
        })),
        (t[30] = y),
        (t[31] = x),
        (t[32] = S))
      : (S = t[32]),
    S
  );
}
function Ei(e) {
  let t = (0, Ai.c)(56),
    {
      slot: n,
      slotId: r,
      className: i,
      isPressed: a,
      skills: o,
      voiceButtonMode: s,
      onEditSlot: c,
    } = e,
    l;
  t[0] === n.keycapId
    ? (l = t[1])
    : ((l = Sn(n.keycapId)), (t[0] = n.keycapId), (t[1] = l));
  let u = l,
    d = te(),
    f = n.action?.type === `skill` ? n.action : null,
    p = n.action?.type === `command` ? n.action.commandId : n.commandId,
    m,
    h,
    g,
    _,
    v,
    y,
    b,
    x,
    C,
    w;
  if (
    t[2] !== i ||
    t[3] !== p ||
    t[4] !== f ||
    t[5] !== d ||
    t[6] !== a ||
    t[7] !== u ||
    t[8] !== c ||
    t[9] !== o ||
    t[10] !== n ||
    t[11] !== r ||
    t[12] !== s
  ) {
    let e = p == null ? null : pn(p);
    ((h = se),
      (C = !0),
      t[23] !== u || t[24] !== o || t[25] !== n || t[26] !== s
        ? ((w = (0, $.jsx)(bi, {
            keycap: u,
            skills: o,
            slot: n,
            voiceButtonMode: s,
          })),
          (t[23] = u),
          (t[24] = o),
          (t[25] = n),
          (t[26] = s),
          (t[27] = w))
        : (w = t[27]),
      (y = `button`));
    let l = a && `translate-y-px scale-[0.985]`;
    (t[28] !== i || t[29] !== l
      ? ((b = S(
          `group relative z-10 cursor-interaction transition-transform duration-basic ease-out`,
          l,
          i,
        )),
        (t[28] = i),
        (t[29] = l),
        (t[30] = b))
      : (b = t[30]),
      t[31] !== c || t[32] !== r
        ? ((x = () => {
            c(r);
          }),
          (t[31] = c),
          (t[32] = r),
          (t[33] = x))
        : (x = t[33]),
      (m = Ln));
    let T =
      a &&
      `bg-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.92),0_0_12px_rgba(141,181,255,0.26)] dark:bg-[#282b34] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14),0_0_14px_rgba(141,181,255,0.28)]`;
    (t[34] === T
      ? (v = t[35])
      : ((v = S(
          `size-full transition-[box-shadow,background-color] duration-basic ease-out group-hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.92),0_0_12px_rgba(141,181,255,0.18)] dark:group-hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12),0_0_12px_rgba(141,181,255,0.24)]`,
          T,
        )),
        (t[34] = T),
        (t[35] = v)),
      (g = `sr-only`),
      (_ =
        f == null
          ? e == null
            ? (0, $.jsx)(yi, { keycap: u, voiceButtonMode: s })
            : jn(e, d)
          : Fn(f, o, d)),
      (t[2] = i),
      (t[3] = p),
      (t[4] = f),
      (t[5] = d),
      (t[6] = a),
      (t[7] = u),
      (t[8] = c),
      (t[9] = o),
      (t[10] = n),
      (t[11] = r),
      (t[12] = s),
      (t[13] = m),
      (t[14] = h),
      (t[15] = g),
      (t[16] = _),
      (t[17] = v),
      (t[18] = y),
      (t[19] = b),
      (t[20] = x),
      (t[21] = C),
      (t[22] = w));
  } else
    ((m = t[13]),
      (h = t[14]),
      (g = t[15]),
      (_ = t[16]),
      (v = t[17]),
      (y = t[18]),
      (b = t[19]),
      (x = t[20]),
      (C = t[21]),
      (w = t[22]));
  let T;
  t[36] !== g || t[37] !== _
    ? ((T = (0, $.jsx)(`span`, { className: g, children: _ })),
      (t[36] = g),
      (t[37] = _),
      (t[38] = T))
    : (T = t[38]);
  let E;
  t[39] === u
    ? (E = t[40])
    : ((E = (0, $.jsx)(Vn, { keycap: u, className: `size-5` })),
      (t[39] = u),
      (t[40] = E));
  let D;
  t[41] !== m || t[42] !== T || t[43] !== E || t[44] !== v
    ? ((D = (0, $.jsxs)(m, { className: v, children: [T, E] })),
      (t[41] = m),
      (t[42] = T),
      (t[43] = E),
      (t[44] = v),
      (t[45] = D))
    : (D = t[45]);
  let O;
  t[46] !== D || t[47] !== y || t[48] !== b || t[49] !== x
    ? ((O = (0, $.jsx)(`button`, {
        type: y,
        className: b,
        onClick: x,
        children: D,
      })),
      (t[46] = D),
      (t[47] = y),
      (t[48] = b),
      (t[49] = x),
      (t[50] = O))
    : (O = t[50]);
  let k;
  return (
    t[51] !== h || t[52] !== O || t[53] !== C || t[54] !== w
      ? ((k = (0, $.jsx)(h, { delayOpen: C, tooltipContent: w, children: O })),
        (t[51] = h),
        (t[52] = O),
        (t[53] = C),
        (t[54] = w),
        (t[55] = k))
      : (k = t[55]),
    k
  );
}
function Di(e, t) {
  return t.some((t) => e.includes(t));
}
function Oi(e, t) {
  let n = t.trim().toLowerCase();
  return (
    n.length === 0 || [e.id, ...gn(e)].some((e) => e.toLowerCase().includes(n))
  );
}
function ki(e) {
  return e.id === `SPLIT` ? `FORK` : e.id === `BRCH` ? `DRAFT` : e.id;
}
var Ai, ji, $, Mi, Ni, Pi, Fi, Ii, Li;
function Ri() {
  return (Ri = e(() => {
    ((Ai = Ve()),
      Ue(),
      q(),
      mt(),
      Se(),
      We(),
      (ji = ge()),
      R(),
      b(),
      Pt(),
      gt(),
      a(),
      fn(),
      _n(),
      xn(),
      et(),
      Ut(),
      Mn(),
      z(),
      He(),
      le(),
      ze(),
      w(),
      xt(),
      Ce(),
      B(),
      u(),
      Ee(),
      nt(),
      ye(),
      E(),
      s(),
      Xt(),
      Ct(),
      Kt(),
      g(),
      $e(),
      m(),
      nn(),
      x(),
      y(),
      Kn(),
      Pn(),
      _r(),
      Ze(),
      Sr(),
      En(),
      kt(),
      Mr(),
      Wn(),
      In(),
      Jn(),
      un(),
      zr(),
      Fr(),
      Cr(),
      kn(),
      ai(),
      ui(),
      ($ = xe()),
      (Mi = {
        pinned: { label: X.pinnedChats, description: X.pinnedChatsDescription },
        recent: { label: X.recentChats, description: X.recentChatsDescription },
        priority: {
          label: X.priorityChats,
          description: X.priorityChatsDescription,
        },
        custom: { label: X.customChats, description: X.customChatsDescription },
      }),
      (Ni = {
        off: X.lightingAutoOffOff,
        "30-seconds": X.lightingAutoOff30Seconds,
        "1-minute": X.lightingAutoOff1Minute,
        "3-minutes": X.lightingAutoOff3Minutes,
        "10-minutes": X.lightingAutoOff10Minutes,
        "30-minutes": X.lightingAutoOff30Minutes,
        "1-hour": X.lightingAutoOff1Hour,
      }),
      (Pi = {
        "composer-navigation": {
          label: X.knobComposerNavigation,
          description: X.knobComposerNavigationDescription,
          turnRightAction: X.knobComposerNavigationTurnRight,
          turnLeftAction: X.knobComposerNavigationTurnLeft,
          clickAction: X.knobComposerNavigationClick,
        },
        reasoning: {
          label: X.knobReasoning,
          description: X.knobReasoningDescription,
          turnRightAction: X.knobReasoningTurnRight,
          turnLeftAction: X.knobReasoningTurnLeft,
          clickAction: X.knobReasoningClick,
        },
        "conversation-scroll": {
          label: X.knobConversationScroll,
          description: X.knobConversationScrollDescription,
          turnRightAction: X.knobConversationScrollTurnRight,
          turnLeftAction: X.knobConversationScrollTurnLeft,
          clickAction: X.knobConversationScrollClick,
        },
        custom: { label: X.knobCustom, description: X.knobCustomDescription },
      }),
      (Fi = {
        "connection-failed": {
          description: X.connectionFailedDescription,
          label: X.connectionFailed,
        },
        "discovery-failed": {
          description: X.discoveryFailedDescription,
          label: X.discoveryFailed,
        },
        "transport-unavailable": {
          description: X.transportUnavailableDescription,
          label: X.transportUnavailable,
        },
      }),
      (Ii = [
        { slotId: `ACT06`, keys: [`ACT06`] },
        { slotId: `ACT07`, keys: [`ACT07`] },
        { slotId: `ACT08`, keys: [`ACT08`] },
        { slotId: `ACT09`, keys: [`ACT09`] },
        { slotId: `ACT10_ACT11`, keys: [`ACT10`, `ACT11`] },
        { slotId: `ACT12`, keys: [`ACT12`] },
      ]),
      (Li = [
        { slotId: `ACT10`, keys: [`ACT10`] },
        { slotId: `ACT11`, keys: [`ACT11`] },
      ]));
  }))();
}
Ri();
export { fi as CodexMicroSettings };
//# sourceMappingURL=codex-micro-settings-9b96a21e1b37.js.map
