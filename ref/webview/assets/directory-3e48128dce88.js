import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  Din as n,
  FE as r,
  GJt as i,
  GS as a,
  Hcn as o,
  IE as s,
  J7 as c,
  KF as l,
  KJt as u,
  KS as d,
  LE as f,
  ME as p,
  NE as m,
  Nin as h,
  Oin as g,
  PE as _,
  Q9 as v,
  RE as y,
  Rin as b,
  UPt as x,
  US as S,
  Ucn as C,
  Ur as w,
  WF as T,
  WS as E,
  Wr as D,
  Y5t as O,
  YPt as k,
  YS as A,
  ZS as j,
  _7t as M,
  cC as N,
  cfn as P,
  d6 as F,
  d7t as I,
  eC as ee,
  eln as L,
  f7t as R,
  g7 as z,
  i6 as B,
  i7t as te,
  m7t as ne,
  n7t as V,
  oC as H,
  pC as U,
  r7t as re,
  sfn as W,
  tC as ie,
  vtt as G,
  y7t as K,
} from "./app-shared-122c56612a72.js";
import {
  B0t as q,
  Di as ae,
  Mqt as oe,
  Oi as se,
  Uz as ce,
  Wz as J,
  XFt as le,
  YFt as Y,
  a9 as ue,
  bHt as de,
  i9 as fe,
  jqt as pe,
  nbn as me,
  obn as he,
  q0t as ge,
  s9 as _e,
  xHt as ve,
} from "./app-initial-69cd8dbddec5.js";
import { r as ye, t as be } from "./document-title-bf42f134362c.js";
import { n as xe, t as Se } from "./toolbar-breadcrumb-fa1d5e0274d8.js";
import { n as Ce, r as we, t as Te } from "./skills-page-grid-df9fa3ff862f.js";
import { n as Ee, t as De } from "./card-tile-51d14c645725.js";
import { a as Oe, i as ke, n as Ae, o as je } from "./policy-7a95f76d2f92.js";
import {
  a as Me,
  c as Ne,
  d as Pe,
  f as Fe,
  l as Ie,
  n as Le,
  r as Re,
  s as ze,
  u as Be,
} from "./state-e2a682c3e7b0.js";
import {
  n as Ve,
  o as He,
  s as Ue,
  t as We,
} from "./skill-icon-7e9e3531369e.js";
import { a as Ge, o as Ke, s as qe } from "./files-a18daeb5122b.js";
import { i as Je, n as Ye, r as Xe, t as Ze } from "./details-24845910ebd1.js";
import { i as Qe, r as $e } from "./plugin-listings-pagination-3fdd2869b535.js";
import {
  a as et,
  i as tt,
  n as nt,
  o as rt,
  r as it,
  s as at,
} from "./plugins-skills-tabs-56420942aa73.js";
import { n as ot, t as st } from "./duplicate-confirmation-6eb1e19b44e8.js";
function ct(e) {
  let t = (0, dt.c)(43),
    { onClose: n } = e,
    r = ne(i),
    o = b(),
    s = te(),
    c = K(Pe),
    l = K(Ie),
    u = (0, ft.useRef)(null),
    m;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = []), (t[0] = m))
    : (m = t[0]);
  let [g, _] = (0, ft.useState)(m),
    v;
  t[1] === r
    ? (v = t[2])
    : ((v = async (e, t, n) => {
        let i = n !== void 0 && n;
        _((n) => n.map((n, r) => (r === t ? { file: e, result: null } : n)));
        let a = await qe(r, e, i);
        _((n) => n.map((n, r) => (r === t ? { file: e, result: a } : n)));
      }),
      (t[1] = r),
      (t[2] = v));
  let y = v,
    x;
  t[3] !== l || t[4] !== y || t[5] !== g.length
    ? ((x = (e) => {
        if (!l) return;
        let t = g.length;
        (_((t) => [...t, ...e.map(ut)]), e.forEach((e, n) => void y(e, t + n)));
      }),
      (t[3] = l),
      (t[4] = y),
      (t[5] = g.length),
      (t[6] = x))
    : (x = t[6]);
  let C = x,
    T;
  t[7] === n
    ? (T = t[8])
    : ((T = (e) => {
        e || n();
      }),
      (t[7] = n),
      (t[8] = T));
  let D;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, X.jsx)(d, {
        children: (0, X.jsx)(a, {
          title: (0, X.jsx)(ee, {
            children: (0, X.jsx)(h, {
              id: `browserSkills.uploadTitle`,
              defaultMessage: `Upload a skill`,
              description: `Title of the Skills directory file-import dialog shown to end users after selecting Upload from your computer. Short heading; no placeholders.`,
            }),
          }),
        }),
      })),
      (t[9] = D))
    : (D = t[9]);
  let O;
  t[10] === o
    ? (O = t[11])
    : ((O = o.formatMessage(pt.chooseFiles)), (t[10] = o), (t[11] = O));
  let k;
  t[12] === C
    ? (k = t[13])
    : ((k = (e) => {
        (C(Array.from(e.target.files ?? [])), (e.target.value = ``));
      }),
      (t[12] = C),
      (t[13] = k));
  let A;
  t[14] !== O || t[15] !== k
    ? ((A = (0, X.jsx)(`input`, {
        ref: u,
        hidden: !0,
        type: `file`,
        multiple: !0,
        accept: `.zip,.skill,.md`,
        "aria-label": O,
        onChange: k,
      })),
      (t[14] = O),
      (t[15] = k),
      (t[16] = A))
    : (A = t[16]);
  let M = !l,
    N;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = () => u.current?.click()), (t[17] = N))
    : (N = t[17]);
  let P;
  t[18] === C
    ? (P = t[19])
    : ((P = (e) => {
        (e.preventDefault(), C(Array.from(e.dataTransfer.files)));
      }),
      (t[18] = C),
      (t[19] = P));
  let F, I, L;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, X.jsx)(f, { asset: w })),
      (I = (0, X.jsx)(`span`, {
        children: (0, X.jsx)(h, {
          id: `browserSkills.uploadDropPrompt`,
          defaultMessage: `Drag and drop a .zip/.skill file or SKILL.md to upload, or click to choose files`,
          description: `Prompt on the clickable file drop area in the skill-upload dialog. Preserve the literal filename SKILL.md and extensions .zip and .skill. Clicking opens the computer's file picker.`,
        }),
      })),
      (L = (0, X.jsx)(`span`, {
        children: (0, X.jsx)(h, {
          id: `browserSkills.uploadSizeLimit`,
          defaultMessage: `Maximum size: 25 MB per file`,
          description: `File size limit shown inside the skill-upload drop area; the limit applies separately to each uploaded file`,
        }),
      })),
      (t[20] = F),
      (t[21] = I),
      (t[22] = L))
    : ((F = t[20]), (I = t[21]), (L = t[22]));
  let R;
  t[23] !== P || t[24] !== M
    ? ((R = (0, X.jsxs)(`button`, {
        className: `flex min-h-32 w-full cursor-interaction flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-primary-outline p-4 text-center text-sm text-secondary outline-none select-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed`,
        type: `button`,
        disabled: M,
        onClick: N,
        onDragOver: lt,
        onDrop: P,
        children: [F, I, L],
      })),
      (t[23] = P),
      (t[24] = M),
      (t[25] = R))
    : (R = t[25]);
  let z;
  t[26] !== R || t[27] !== A
    ? ((z = (0, X.jsxs)(d, { spacing: `large`, children: [A, R] })),
      (t[26] = R),
      (t[27] = A),
      (t[28] = z))
    : (z = t[28]);
  let B;
  t[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, X.jsx)(d, {
        spacing: `large`,
        children: (0, X.jsx)(`p`, {
          className: `text-sm text-secondary`,
          children: (0, X.jsx)(h, {
            id: `browserSkills.uploadTrust`,
            defaultMessage: `Third-party skills pose elevated risks and may try to access your data. Only upload skills from trusted sources and review them before use.`,
            description: `Warning in the skill-upload dialog before the user imports a third-party skill. Explain the potential data-access risk and urge review; keep both sentences together. No placeholders.`,
          }),
        }),
      })),
      (t[29] = B))
    : (B = t[29]);
  let V;
  t[30] !== l ||
  t[31] !== c?.userId ||
  t[32] !== s ||
  t[33] !== n ||
  t[34] !== y ||
  t[35] !== g
    ? ((V =
        g.length > 0
          ? (0, X.jsxs)(d, {
              className: `gap-4`,
              spacing: `large`,
              children: [
                g.map((e, t) => {
                  let { file: r, result: i } = e;
                  return (0, X.jsxs)(
                    `div`,
                    {
                      className: `flex flex-col gap-2`,
                      children: [
                        (0, X.jsx)(`p`, {
                          className: `break-all select-text`,
                          children: r.name,
                        }),
                        (0, X.jsxs)(`div`, {
                          role:
                            i?.status === `error` || i?.status === `conflict`
                              ? `alert`
                              : `status`,
                          children: [
                            i == null
                              ? (0, X.jsx)(h, {
                                  id: `browserSkills.uploading`,
                                  defaultMessage: `Uploading…`,
                                  description: `Live status beside a filename while the skill-upload dialog imports it. Short progress label for end users; no placeholders.`,
                                })
                              : null,
                            i?.status === `cancelled`
                              ? (0, X.jsx)(h, {
                                  id: `browserSkills.uploadCancelled`,
                                  defaultMessage: `Upload cancelled`,
                                  description: `Status in the skill-upload dialog after the user declines a duplicate-name confirmation. The existing skill was left unchanged; short label without placeholders.`,
                                })
                              : null,
                            i?.status === `complete`
                              ? (0, X.jsx)(h, {
                                  id: `browserSkills.uploadComplete`,
                                  defaultMessage: `Skill uploaded`,
                                  description: `Success status beside a filename in the skill-upload dialog after the server imports the skill. Short reassuring label; no placeholders.`,
                                })
                              : null,
                            i?.status === `error`
                              ? (0, X.jsx)(h, { ...pt[i.reason] })
                              : null,
                            i?.status === `conflict`
                              ? (0, X.jsx)(st, {
                                  resolution: i.resolution,
                                  disabled: !l,
                                  onConfirm: () => void y(r, t, !0),
                                  onCancel: () =>
                                    _((e) =>
                                      e.map((e, n) =>
                                        n === t
                                          ? {
                                              ...e,
                                              result: { status: `cancelled` },
                                            }
                                          : e,
                                      ),
                                    ),
                                })
                              : null,
                          ],
                        }),
                        i?.status === `complete`
                          ? i.skills
                              .filter((e) => Ae(e, c?.userId))
                              .map((e) =>
                                (0, X.jsx)(
                                  p,
                                  {
                                    onClick: () => {
                                      (n(),
                                        s(
                                          `/skills/editor/${encodeURIComponent(e.id)}`,
                                          { state: { initialTab: `skills` } },
                                        ));
                                    },
                                    children: (0, X.jsx)(h, {
                                      id: `browserSkills.uploadOpenEditor`,
                                      defaultMessage: `Edit {skillName}`,
                                      description: `Button opening an uploaded skill in the browser editor; skillName is its name`,
                                      values: {
                                        skillName: e.display_name || e.name,
                                      },
                                    }),
                                  },
                                  e.id,
                                ),
                              )
                          : null,
                        i?.status === `error` && i.reason === `failed`
                          ? (0, X.jsx)(p, {
                              disabled: !l,
                              onClick: () => void y(r, t),
                              children: (0, X.jsx)(h, {
                                id: `browserSkills.uploadRetry`,
                                defaultMessage: `Retry upload`,
                                description: `Button retrying a failed file import in the skill-upload dialog. Short action label for end users; no placeholders.`,
                              }),
                            })
                          : null,
                      ],
                    },
                    t,
                  );
                }),
                (0, X.jsx)(E, {
                  expandSingleButton: !1,
                  children: (0, X.jsx)(p, {
                    color: `outline`,
                    onClick: n,
                    children: (0, X.jsx)(h, {
                      id: `browserSkills.uploadDone`,
                      defaultMessage: `Done`,
                      description: `Button closing the skill-upload dialog after reviewing upload results. Short action label for end users; no placeholders.`,
                    }),
                  }),
                }),
              ],
            })
          : null),
      (t[30] = l),
      (t[31] = c?.userId),
      (t[32] = s),
      (t[33] = n),
      (t[34] = y),
      (t[35] = g),
      (t[36] = V))
    : (V = t[36]);
  let H;
  t[37] !== z || t[38] !== V
    ? ((H = (0, X.jsxs)(S, { size: `viewport`, children: [D, z, B, V] })),
      (t[37] = z),
      (t[38] = V),
      (t[39] = H))
    : (H = t[39]);
  let U;
  return (
    t[40] !== H || t[41] !== T
      ? ((U = (0, X.jsx)(j, {
          open: !0,
          variant: `chatgpt`,
          onOpenChange: T,
          children: H,
        })),
        (t[40] = H),
        (t[41] = T),
        (t[42] = U))
      : (U = t[42]),
    U
  );
}
function lt(e) {
  return e.preventDefault();
}
function ut(e) {
  return { file: e, result: null };
}
var dt, ft, X, pt;
function mt() {
  return (mt = e(() => {
    ((dt = W()),
      D(),
      R(),
      (ft = P()),
      g(),
      O(),
      _(),
      ie(),
      A(),
      y(),
      u(),
      Ge(),
      ot(),
      je(),
      Le(),
      (X = L()),
      (pt = n({
        chooseFiles: {
          id: `browserSkills.chooseFiles`,
          defaultMessage: `Choose files`,
          description: `Button and accessible file-input label in the skill-upload dialog. Opens the computer's file picker and allows multiple skill files; short label without placeholders.`,
        },
        type: {
          id: `browserSkills.uploadTypeError`,
          defaultMessage: `Choose a .zip, .skill, or SKILL.md file`,
          description: `Validation error beside a rejected file in the skill-upload dialog. Preserve literal extensions and filename; tells the end user which files can be imported. No placeholders.`,
        },
        size: {
          id: `browserSkills.uploadSizeError`,
          defaultMessage: `This file exceeds the 25 MB limit`,
          description: `Validation error beside an oversized file in the skill-upload dialog. The limit is per file; concise corrective message for end users, without placeholders.`,
        },
        permission: {
          id: `browserSkills.uploadPermissionError`,
          defaultMessage: `You don't have permission to upload skills in this workspace`,
          description: `Error in the skill-upload dialog when the user's current workspace disallows uploads. Explains why the action cannot proceed; no placeholders.`,
        },
        empty: {
          id: `browserSkills.uploadEmptyError`,
          defaultMessage: `No skills found. Include a SKILL.md file in the archive.`,
          description: `Error in the skill-upload dialog when an imported archive contains no skills. Preserve the literal filename SKILL.md; gives end users a correction. No placeholders.`,
        },
        failed: {
          id: `browserSkills.uploadFailed`,
          defaultMessage: `Couldn't upload this skill. Check the file and try again.`,
          description: `Error beside a filename after a failed import in the skill-upload dialog. For end users; avoid exposing raw backend errors and suggest checking the archive and retrying. No placeholders.`,
        },
      })));
  }))();
}
function ht() {
  let e = (0, _t.c)(40),
    t = ne(i),
    n = b(),
    r = te(),
    a = K(Ne),
    o = K(Ie),
    s = K(l),
    [u, d] = (0, vt.useState)(!1),
    [f, m] = (0, vt.useState)(!1);
  if (!a && !o) return null;
  let g;
  e[0] !== n || e[1] !== t
    ? ((g = async () => {
        m(!0);
        let e = await Ke(t).catch(gt);
        (m(!1),
          !e &&
            t.get(k).danger(
              n.formatMessage({
                id: `browserSkills.createChatError`,
                defaultMessage: `Couldn't start skill creation. Please try again.`,
                description: `Error toast after a user selects Create with chat in the Skills directory and the skill creator cannot be loaded or used. Brief retry guidance; no placeholders.`,
              }),
              {
                errorAnalytics: { toastId: `browserSkills.createChatError` },
              },
            ));
      }),
      (e[0] = n),
      (e[1] = t),
      (e[2] = g))
    : (g = e[2]);
  let _ = g,
    y;
  e[3] === n
    ? (y = e[4])
    : ((y = n.formatMessage({
        id: `browserSkills.addMenu`,
        defaultMessage: `Add skill`,
        description: `Accessible label for the Add menu in the browser Skills header. Opens skill creation and file upload options.`,
      })),
      (e[3] = n),
      (e[4] = y));
  let x = s ? `browser:max-md:hidden` : void 0,
    S;
  e[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, Z.jsx)(h, {
        id: `browserSkills.add`,
        defaultMessage: `Add`,
        description: `Button label for the skill creation and file upload menu in the browser Skills header`,
      })),
      (e[5] = S))
    : (S = e[5]);
  let C;
  e[6] === x
    ? (C = e[7])
    : ((C = (0, Z.jsx)(`span`, { className: x, children: S })),
      (e[6] = x),
      (e[7] = C));
  let T = s ? `browser:max-md:hidden` : void 0,
    E;
  e[8] === T
    ? (E = e[9])
    : ((E = (0, Z.jsx)(B, { className: T })), (e[8] = T), (e[9] = E));
  let D;
  e[10] !== s || e[11] !== f
    ? ((D =
        s && !f
          ? (0, Z.jsx)(c, { className: `hidden browser:max-md:block` })
          : null),
      (e[10] = s),
      (e[11] = f),
      (e[12] = D))
    : (D = e[12]);
  let O;
  e[13] !== s ||
  e[14] !== f ||
  e[15] !== y ||
  e[16] !== C ||
  e[17] !== E ||
  e[18] !== D
    ? ((O = (0, Z.jsxs)(p, {
        radius: `full`,
        color: `primary`,
        size: `toolbar`,
        uniformAtMobile: s,
        loading: f,
        "aria-label": y,
        children: [C, E, D],
      })),
      (e[13] = s),
      (e[14] = f),
      (e[15] = y),
      (e[16] = C),
      (e[17] = E),
      (e[18] = D),
      (e[19] = O))
    : (O = e[19]);
  let A;
  e[20] !== a || e[21] !== _
    ? ((A = a
        ? (0, Z.jsx)(N.Item, {
            leftIcon: (0, Z.jsx)(v, {}),
            onSelect: () => void _(),
            children: (0, Z.jsx)(h, {
              id: `browserSkills.createWithChat`,
              defaultMessage: `Create with chat`,
              description: `Short menu action in the Skills directory that starts a conversation with the skill creator for end users. No placeholders.`,
            }),
          })
        : null),
      (e[20] = a),
      (e[21] = _),
      (e[22] = A))
    : (A = e[22]);
  let j;
  e[23] !== a || e[24] !== r
    ? ((j = a
        ? (0, Z.jsx)(N.Item, {
            leftIcon: (0, Z.jsx)(z, {}),
            onSelect: () =>
              void r(`/skills/editor`, { state: { initialTab: `skills` } }),
            children: (0, Z.jsx)(h, {
              id: `browserSkills.createWithEditor`,
              defaultMessage: `Create with editor`,
              description: `Menu action opening the manual skill editor inside the browser Skills directory`,
            }),
          })
        : null),
      (e[23] = a),
      (e[24] = r),
      (e[25] = j))
    : (j = e[25]);
  let M;
  e[26] === o
    ? (M = e[27])
    : ((M = o
        ? (0, Z.jsx)(N.Item, {
            leftIconAsset: w,
            onSelect: () => d(!0),
            children: (0, Z.jsx)(h, {
              id: `browserSkills.uploadFromComputer`,
              defaultMessage: `Upload from your computer`,
              description: `Menu action in the Skills directory that opens a dialog for importing a skill file from the user's computer. Short label; no placeholders.`,
            }),
          })
        : null),
      (e[26] = o),
      (e[27] = M));
  let P;
  e[28] !== f || e[29] !== j || e[30] !== M || e[31] !== O || e[32] !== A
    ? ((P = (0, Z.jsxs)(H, {
        disabled: f,
        align: `end`,
        contentWidth: `menu`,
        triggerButton: O,
        children: [A, j, M],
      })),
      (e[28] = f),
      (e[29] = j),
      (e[30] = M),
      (e[31] = O),
      (e[32] = A),
      (e[33] = P))
    : (P = e[33]);
  let F;
  e[34] !== o || e[35] !== u
    ? ((F = u && o ? (0, Z.jsx)(ct, { onClose: () => d(!1) }) : null),
      (e[34] = o),
      (e[35] = u),
      (e[36] = F))
    : (F = e[36]);
  let I;
  return (
    e[37] !== P || e[38] !== F
      ? ((I = (0, Z.jsxs)(Z.Fragment, { children: [P, F] })),
        (e[37] = P),
        (e[38] = F),
        (e[39] = I))
      : (I = e[39]),
    I
  );
}
function gt() {
  return !1;
}
var _t, vt, Z;
function yt() {
  return (yt = e(() => {
    ((_t = W()),
      D(),
      R(),
      (vt = P()),
      g(),
      O(),
      _(),
      U(),
      G(),
      x(),
      u(),
      T(),
      Ge(),
      Le(),
      mt(),
      (Z = L()));
  }))();
}
function bt(e) {
  let t = (0, Ct.c)(69),
    { skill: n, onSelect: r } = e,
    a = ne(i),
    o = b(),
    s = K(Me),
    { data: l } = M(Be, `installed`),
    [u, d] = (0, wt.useState)(!1),
    f;
  t[0] !== l || t[1] !== n.enabled || t[2] !== n.id
    ? ((f = n.enabled || l?.some((e) => e.id === n.id) === !0),
      (t[0] = l),
      (t[1] = n.enabled),
      (t[2] = n.id),
      (t[3] = f))
    : (f = t[3]);
  let m = f,
    g,
    _,
    v,
    y,
    x,
    S,
    C,
    w,
    T,
    E,
    D,
    O,
    A,
    j,
    N,
    P;
  if (
    t[4] !== m ||
    t[5] !== o ||
    t[6] !== r ||
    t[7] !== u ||
    t[8] !== s ||
    t[9] !== a ||
    t[10] !== n
  ) {
    let e = ke(n),
      i;
    t[27] !== s || t[28] !== n
      ? ((i = Oe(n, s)), (t[27] = s), (t[28] = n), (t[29] = i))
      : (i = t[29]);
    let l = i,
      f;
    t[30] !== o || t[31] !== u || t[32] !== a
      ? ((f = async (e) => {
          if (!u) {
            d(!0);
            try {
              await e();
            } catch {
              a.get(k).danger(
                o.formatMessage({
                  id: `browserSkills.actionError`,
                  defaultMessage: `The skill couldn't be updated. Please try again.`,
                  description: `An install, approval, or try-in-chat action failed`,
                }),
                { errorAnalytics: { toastId: `browserSkills.actionError` } },
              );
            }
            d(!1);
          }
        }),
        (t[30] = o),
        (t[31] = u),
        (t[32] = a),
        (t[33] = f))
      : (f = t[33]);
    let b = f,
      M;
    t[34] !== b || t[35] !== r || t[36] !== s || t[37] !== a || t[38] !== n
      ? ((M = (e) => {
          if (e && Oe(n, s) != null) {
            r(n.id);
            return;
          }
          b(async () => {
            await Re(a, n, e);
          });
        }),
        (t[34] = b),
        (t[35] = r),
        (t[36] = s),
        (t[37] = a),
        (t[38] = n),
        (t[39] = M))
      : (M = t[39]);
    let F = M;
    ((g = De),
      (A = `select-none`),
      (j = `directory-row`),
      (N = `center`),
      (P = u),
      (_ = `outline`),
      t[40] === n
        ? (v = t[41])
        : ((v = (0, Q.jsx)(We, { skill: n })), (t[40] = n), (t[41] = v)),
      (y = e),
      t[42] === l
        ? (x = t[43])
        : ((x =
            l == null
              ? void 0
              : [
                  l === `blocked`
                    ? (0, Q.jsx)(
                        Y,
                        {
                          variant: `danger`,
                          children: (0, Q.jsx)(h, {
                            id: `browserSkills.directory.blocked`,
                            defaultMessage: `Blocked`,
                            description: `Safety status beside a skill name in the Skills directory when the skill cannot be used`,
                          }),
                        },
                        `blocked`,
                      )
                    : (0, Q.jsx)(
                        Y,
                        {
                          variant: `warning`,
                          children: (0, Q.jsx)(h, {
                            id: `browserSkills.directory.needsReview`,
                            defaultMessage: `Needs review`,
                            description: `Safety status beside a skill name in the Skills directory when it requires approval before use`,
                          }),
                        },
                        `needsReview`,
                      ),
                ]),
          (t[42] = l),
          (t[43] = x)),
      t[44] !== n.description || t[45] !== n.short_description
        ? ((S = n.short_description?.trim() || n.description),
          (t[44] = n.description),
          (t[45] = n.short_description),
          (t[46] = S))
        : (S = t[46]),
      (C = `line-clamp-1`),
      t[47] !== r || t[48] !== n.id
        ? ((w = () => r(n.id)), (t[47] = r), (t[48] = n.id), (t[49] = w))
        : (w = t[49]),
      (T = `presentation`),
      (E = St),
      (D = xt),
      (O = m
        ? (0, Q.jsx)(Xe, {
            skill: n,
            pending: u,
            setPending: d,
            onReview: () => r(n.id),
          })
        : (0, Q.jsx)(p, {
            color: `toolbar`,
            radius: `full`,
            size: `toolbar`,
            uniform: !0,
            loading: u,
            disabled: u,
            "aria-label": o.formatMessage(
              {
                id: `browserSkills.addNamed`,
                defaultMessage: `Add {name}`,
                description: `Accessible label for installing a skill from its Skills directory row; name is the skill name.`,
              },
              { name: e },
            ),
            onClick: (e) => {
              (e.stopPropagation(), F(!0));
            },
            children: (0, Q.jsx)(c, {}),
          })),
      (t[4] = m),
      (t[5] = o),
      (t[6] = r),
      (t[7] = u),
      (t[8] = s),
      (t[9] = a),
      (t[10] = n),
      (t[11] = g),
      (t[12] = _),
      (t[13] = v),
      (t[14] = y),
      (t[15] = x),
      (t[16] = S),
      (t[17] = C),
      (t[18] = w),
      (t[19] = T),
      (t[20] = E),
      (t[21] = D),
      (t[22] = O),
      (t[23] = A),
      (t[24] = j),
      (t[25] = N),
      (t[26] = P));
  } else
    ((g = t[11]),
      (_ = t[12]),
      (v = t[13]),
      (y = t[14]),
      (x = t[15]),
      (S = t[16]),
      (C = t[17]),
      (w = t[18]),
      (T = t[19]),
      (E = t[20]),
      (D = t[21]),
      (O = t[22]),
      (A = t[23]),
      (j = t[24]),
      (N = t[25]),
      (P = t[26]));
  let F;
  t[50] !== T || t[51] !== E || t[52] !== D || t[53] !== O
    ? ((F = (0, Q.jsx)(`div`, {
        role: T,
        onClick: E,
        onKeyDown: D,
        children: O,
      })),
      (t[50] = T),
      (t[51] = E),
      (t[52] = D),
      (t[53] = O),
      (t[54] = F))
    : (F = t[54]);
  let I;
  return (
    t[55] !== g ||
    t[56] !== _ ||
    t[57] !== v ||
    t[58] !== y ||
    t[59] !== x ||
    t[60] !== S ||
    t[61] !== C ||
    t[62] !== w ||
    t[63] !== F ||
    t[64] !== A ||
    t[65] !== j ||
    t[66] !== N ||
    t[67] !== P
      ? ((I = (0, Q.jsx)(g, {
          className: A,
          presentation: j,
          actionsPlacement: N,
          disabled: P,
          iconContainerVariant: _,
          icon: v,
          title: y,
          badges: x,
          description: S,
          descriptionClassName: C,
          onClick: w,
          actions: F,
        })),
        (t[55] = g),
        (t[56] = _),
        (t[57] = v),
        (t[58] = y),
        (t[59] = x),
        (t[60] = S),
        (t[61] = C),
        (t[62] = w),
        (t[63] = F),
        (t[64] = A),
        (t[65] = j),
        (t[66] = N),
        (t[67] = P),
        (t[68] = I))
      : (I = t[68]),
    I
  );
}
function xt(e) {
  return e.stopPropagation();
}
function St(e) {
  return e.stopPropagation();
}
var Ct, wt, Q;
function Tt() {
  return (Tt = e(() => {
    ((Ct = W()),
      R(),
      (wt = P()),
      g(),
      le(),
      _(),
      G(),
      x(),
      Ee(),
      u(),
      Je(),
      je(),
      Ve(),
      Le(),
      (Q = L()));
  }))();
}
function Et() {
  let e = (0, Mt.c)(12),
    n = K(l),
    r = V(),
    [i] = I(),
    a = re(`/skills`) != null;
  if (!a && (me(r.state).initialTab === `skills` || i.has(`skill_id`))) {
    let n;
    e[0] !== r.hash || e[1] !== r.search
      ? ((n = { pathname: `/skills`, search: r.search, hash: r.hash }),
        (e[0] = r.hash),
        (e[1] = r.search),
        (e[2] = n))
      : (n = e[2]);
    let i;
    return (
      e[3] !== r.state || e[4] !== n
        ? ((i = (0, $.jsx)(t, { replace: !0, to: n, state: r.state })),
          (e[3] = r.state),
          (e[4] = n),
          (e[5] = i))
        : (i = e[5]),
      i
    );
  }
  let o;
  e[6] !== n || e[7] !== a
    ? ((o = n
        ? void 0
        : (0, $.jsx)(de.HeaderAction, {
            actionId: `plugins-skills-navigation`,
            align: `center`,
            children: (0, $.jsx)(nt, {
              currentBrowseTab: a ? `skills` : `plugins`,
              browseTabRoutes: { plugins: `/plugins`, skills: `/skills` },
            }),
          })),
      (e[6] = n),
      (e[7] = a),
      (e[8] = o))
    : (o = e[8]);
  let s = o,
    c;
  return (
    e[9] !== a || e[10] !== s
      ? ((c = a
          ? (0, $.jsx)(Ot, { navigation: s })
          : (0, $.jsx)(Dt, { navigation: s })),
        (e[9] = a),
        (e[10] = s),
        (e[11] = c))
      : (c = e[11]),
    c
  );
}
function Dt(e) {
  let t = (0, Mt.c)(4),
    { navigation: n } = e,
    r = K(l),
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, $.jsx)(tt, {})), (t[0] = i))
    : (i = t[0]);
  let a = i,
    o;
  return (
    t[1] !== r || t[2] !== n
      ? ((o = (0, $.jsx)(`div`, {
          className: `flex h-full min-h-0 flex-col`,
          children: r
            ? a
            : (0, $.jsx)(rt, {
                browseTab: `plugins`,
                navigation: n,
                children: a,
              }),
        })),
        (t[1] = r),
        (t[2] = n),
        (t[3] = o))
      : (o = t[3]),
    o
  );
}
function Ot(e) {
  let t = (0, Mt.c)(3),
    { navigation: n } = e,
    r = K(Pe),
    i = `${r?.accountId}:${r?.userId}`,
    a;
  return (
    t[0] !== n || t[1] !== i
      ? ((a = (0, $.jsx)(`div`, {
          className: `flex h-full min-h-0 flex-col`,
          children: (0, $.jsx)(kt, { navigation: n }, i),
        })),
        (t[0] = n),
        (t[1] = i),
        (t[2] = a))
      : (a = t[2]),
    a
  );
}
function kt(e) {
  let t = (0, Mt.c)(34),
    { navigation: n } = e,
    a = ne(i),
    s = K(l),
    c = b(),
    u = K(ze),
    d = K(Pe),
    f = K(Fe),
    m = V(),
    g = te(),
    [_, v] = I(),
    { data: y, isError: x } = M(Be, `installed`),
    { data: S, isError: C } = M(Be, `created`),
    { data: w, isError: T } = M(Be, `shared-personal`),
    { data: E, isError: D } = M(Be, `workspace-shared`),
    O = _.get(`q`) ?? ``,
    { data: k } = ge(),
    A;
  t[0] !== k?.id || t[1] !== k?.name || t[2] !== d?.accountId
    ? ((A = k?.id === d?.accountId ? k?.name?.trim() : null),
      (t[0] = k?.id),
      (t[1] = k?.name),
      (t[2] = d?.accountId),
      (t[3] = A))
    : (A = t[3]);
  let j = A,
    N = d?.isWorkspace && (E == null || E.length > 0 || D),
    P =
      S == null || S.length > 0 || C || (f && (w == null || w.length > 0 || T)),
    F = (_.get(`view`) === `personal` && P) || !N ? `personal` : `workspace`,
    ee;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ee = (0, $.jsx)(h, {
        id: `browserSkills.added`,
        defaultMessage: `Installed`,
        description: `Heading for installed skills`,
      })),
      (t[4] = ee))
    : (ee = t[4]);
  let L;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, $.jsx)(h, {
        id: `browserSkills.created`,
        defaultMessage: `Created by me`,
        description: `Heading for skills created by the current user`,
      })),
      (t[5] = L))
    : (L = t[5]);
  let R;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, $.jsx)(h, {
        id: `browserSkills.shared`,
        defaultMessage: `Shared with me`,
        description: `Heading for personally shared skills`,
      })),
      (t[6] = R))
    : (R = t[6]);
  let z;
  t[7] === j
    ? (z = t[8])
    : ((z = j
        ? (0, $.jsx)(h, {
            id: `browserSkills.workspaceSharedNamed`,
            defaultMessage: `Shared by {workspaceName}`,
            description: `Heading for skills shared by the current workspace in the Skills directory; workspaceName is the workspace's display name.`,
            values: { workspaceName: j },
          })
        : (0, $.jsx)(h, {
            id: `browserSkills.workspaceShared`,
            defaultMessage: `Shared with workspace`,
            description: `Heading for workspace shared skills`,
          })),
      (t[7] = j),
      (t[8] = z));
  let B = [
      { id: `installed`, title: ee, skills: y, isError: x },
      { id: `created`, title: L, skills: S, isError: C },
      { id: `shared-personal`, title: R, skills: w, isError: T },
      { id: `workspace-shared`, title: z, skills: E, isError: D },
    ],
    H = B.find((e) => {
      let { id: t } = e;
      return (
        t === _.get(`collection`) &&
        (t !== `workspace-shared` || d?.isWorkspace) &&
        (t !== `shared-personal` || f)
      );
    }),
    U = new URLSearchParams(_);
  (U.delete(`collection`), U.delete(`q`), U.delete(`skill_id`));
  let re =
      H == null
        ? void 0
        : (0, $.jsx)(Se, {
            textSm: !0,
            ancestors: [
              {
                id: `skills`,
                label: (0, $.jsx)(h, {
                  id: `browserSkills.title`,
                  defaultMessage: `Skills`,
                  description: `Skills directory title`,
                }),
                to: {
                  pathname: m.pathname,
                  search: U.toString(),
                  hash: m.hash,
                },
                state: { ...m.state, initialTab: `skills` },
              },
            ],
            current: H.title,
          }),
    W;
  t[9] === _ ? (W = t[10]) : ((W = _.get(`skill_id`)), (t[9] = _), (t[10] = W));
  let ie = W,
    G;
  t[11] !== m.state || t[12] !== v
    ? ((G = (e, t) => {
        v(
          (n) => {
            let r = new URLSearchParams(n);
            return (t ? r.set(e, t) : r.delete(e), r);
          },
          { replace: e === `q`, state: { ...m.state, initialTab: `skills` } },
        );
      }),
      (t[11] = m.state),
      (t[12] = v),
      (t[13] = G))
    : (G = t[13]);
  let q = G,
    ae = [
      ...new Map(
        [...(y ?? []), ...(S ?? []), ...(w ?? []), ...(E ?? [])].map(At),
      ).values(),
    ].filter((e) => He(e, O)),
    oe = H?.isError ?? (x || C || T || D),
    se =
      u === !0 && !O.trim() && H == null && N && P
        ? (0, $.jsx)(ce, {
            className: s ? void 0 : `mb-2`,
            variant: `browse`,
            scrollable: !0,
            ariaLabel: c.formatMessage({
              id: `browserSkills.scopeTabs`,
              defaultMessage: `Skill directory`,
              description: `Accessible label for switching between personal and workspace skills`,
            }),
            selectedKey: F,
            tabs: [
              {
                key: `workspace`,
                name:
                  j ||
                  (0, $.jsx)(h, {
                    id: `browserSkills.workspace`,
                    defaultMessage: `Workspace`,
                    description: `Workspace skills directory tab`,
                  }),
              },
              {
                key: `personal`,
                name: (0, $.jsx)(h, {
                  id: `browserSkills.personal`,
                  defaultMessage: `Personal`,
                  description: `Personal skills directory tab`,
                }),
              },
            ],
            onSelect: (e) => {
              let t = new URLSearchParams(_);
              (t.set(`view`, e),
                g(
                  {
                    pathname: m.pathname,
                    search: `?${t.toString()}`,
                    hash: m.hash,
                  },
                  { state: { ...m.state, initialTab: `skills` } },
                ));
            },
          })
        : void 0,
    J;
  t[14] === c
    ? (J = t[15])
    : ((J = c.formatMessage({
        id: `browserSkills.documentTitle`,
        defaultMessage: `Skills | ChatGPT`,
        description: `Browser tab title for the skills directory in ChatGPT`,
      })),
      (t[14] = c),
      (t[15] = J));
  let le;
  t[16] === J
    ? (le = t[17])
    : ((le = (0, $.jsx)(be, { title: J })), (t[16] = J), (t[17] = le));
  let Y;
  t[18] !== re ||
  t[19] !== s ||
  t[20] !== d?.accountId ||
  t[21] !== d?.userId ||
  t[22] !== n
    ? ((Y = s
        ? null
        : (0, $.jsx)(de.Header, {
            children: (0, $.jsxs)(de.HeaderToolbar, {
              children: [
                re ?? n,
                (0, $.jsx)(de.HeaderToolbar.Actions, {
                  children: (0, $.jsx)(ht, {}, `${d?.accountId}:${d?.userId}`),
                }),
              ],
            }),
          })),
      (t[18] = re),
      (t[19] = s),
      (t[20] = d?.accountId),
      (t[21] = d?.userId),
      (t[22] = n),
      (t[23] = Y))
    : (Y = t[23]);
  let me;
  t[24] !== s || t[25] !== d?.accountId || t[26] !== d?.userId
    ? ((me = s
        ? (0, $.jsx)(de.Header, {
            inline: !0,
            children: (0, $.jsx)(ht, {}, `${d?.accountId}:${d?.userId}`),
          })
        : void 0),
      (t[24] = s),
      (t[25] = d?.accountId),
      (t[26] = d?.userId),
      (t[27] = me))
    : (me = t[27]);
  let he;
  t[28] === q
    ? (he = t[29])
    : ((he = (e) => q(`q`, e)), (t[28] = q), (t[29] = he));
  let _e;
  t[30] === u
    ? (_e = t[31])
    : ((_e = u == null ? (0, $.jsx)(r, {}) : null), (t[30] = u), (t[31] = _e));
  let ve;
  return (
    t[32] === u
      ? (ve = t[33])
      : ((ve =
          u === !1
            ? (0, $.jsx)(pe, {
                title: (0, $.jsx)(h, {
                  id: `browserSkills.unavailable`,
                  defaultMessage: `Skills aren't available for this account`,
                  description: `Skills access denied message`,
                }),
              })
            : null),
        (t[32] = u),
        (t[33] = ve)),
    (0, $.jsxs)(Te, {
      className: `flex min-h-0 flex-1 flex-col`,
      children: [
        le,
        Y,
        (0, $.jsxs)(
          ue,
          {
            navigation: s ? re : void 0,
            animateContentLayout: !1,
            contentClassName: s ? `pt-2` : void 0,
            headerVariant: s ? `compact` : `inset`,
            headerPlacement: s ? `sticky` : `page`,
            collapseHeaderOnScroll: s,
            expandSearchWhenWrapped: s,
            contentWidth: `medium`,
            headerAction: me,
            title:
              H?.title ??
              (0, $.jsx)(h, {
                id: `browserSkills.title`,
                defaultMessage: `Skills`,
                description: `Skills directory title`,
              }),
            subtitle:
              H == null
                ? (0, $.jsx)(h, {
                    id: `browserSkills.subtitle`,
                    defaultMessage: `Instructions that extend ChatGPT's capabilities`,
                    description: `Skills directory description`,
                  })
                : void 0,
            search: {
              variant: s ? `toolbar-compact` : `default`,
              id: `browser-skills-search`,
              autoFocus: !1,
              placeholder: c.formatMessage({
                id: `browserSkills.searchPlaceholder`,
                defaultMessage: `Search skills`,
                description: `Skills search placeholder`,
              }),
              label: c.formatMessage({
                id: `browserSkills.search`,
                defaultMessage: `Search skills`,
                description: `Skills search input label`,
              }),
              searchQuery: O,
              onSearchQueryChange: he,
            },
            children: [
              _e,
              ve,
              u === !0
                ? (0, $.jsxs)($.Fragment, {
                    children: [
                      oe
                        ? (0, $.jsxs)(`div`, {
                            role: `alert`,
                            className: `flex items-center gap-2`,
                            children: [
                              (0, $.jsx)(h, {
                                id: `browserSkills.loadError`,
                                defaultMessage: `Some skills couldn't be loaded`,
                                description: `Skills list request failure`,
                              }),
                              (0, $.jsx)(p, {
                                radius: `full`,
                                onClick: () => {
                                  a.queryClient.invalidateQueries({
                                    queryKey: [
                                      `browser-skills`,
                                      d?.accountId,
                                      d?.userId,
                                    ],
                                  });
                                },
                                children: (0, $.jsx)(h, {
                                  id: `browserSkills.retry`,
                                  defaultMessage: `Retry`,
                                  description: `Retry a failed skills request`,
                                }),
                              }),
                            ],
                          })
                        : null,
                      H == null &&
                      !oe &&
                      y?.length === 0 &&
                      S?.length === 0 &&
                      (!d?.isWorkspace || E?.length === 0) &&
                      (!f || w?.length === 0) &&
                      !O.trim()
                        ? (0, $.jsx)(pe, {
                            title: (0, $.jsx)(h, {
                              id: `browserSkills.empty`,
                              defaultMessage: `No skills found`,
                              description: `Empty skills collection`,
                            }),
                          })
                        : null,
                      H == null
                        ? null
                        : (0, $.jsx)(jt, {
                            title: null,
                            skills: H.skills?.filter((e) => He(e, O)),
                            preview: !1,
                            isError: H.isError,
                            onSelect: (e) => q(`skill_id`, e),
                          }),
                      H == null &&
                        (O.trim()
                          ? (0, $.jsx)(jt, {
                              title: null,
                              skills:
                                (y == null && !x) ||
                                (S == null && !C) ||
                                (d?.isWorkspace && E == null && !D) ||
                                (f && w == null && !T)
                                  ? void 0
                                  : ae,
                              preview: !1,
                              isError: oe && ae.length === 0,
                              onSelect: (e) => q(`skill_id`, e),
                            })
                          : (0, $.jsxs)(`div`, {
                              className: o(`flex flex-col gap-8`, s && `-mx-2`),
                              children: [
                                (0, $.jsx)(jt, {
                                  ...B[0],
                                  collectionId: `installed`,
                                  onSelect: (e) => q(`skill_id`, e),
                                }),
                                se == null
                                  ? void 0
                                  : (0, $.jsx)(fe, { children: se }),
                                B.filter((e) => {
                                  let { id: t } = e;
                                  return F === `workspace` && N
                                    ? t === `workspace-shared`
                                    : t === `created` ||
                                        (t === `shared-personal` && f);
                                }).map((e) =>
                                  (0, $.jsx)(
                                    jt,
                                    {
                                      ...e,
                                      collectionId: e.id,
                                      onSelect: (e) => q(`skill_id`, e),
                                    },
                                    e.id,
                                  ),
                                ),
                              ],
                            })),
                      ie
                        ? (0, $.jsx)(
                            Ze,
                            {
                              skillId: ie,
                              presentation: `directory`,
                              onClose: () => q(`skill_id`, null),
                            },
                            `${d?.accountId}:${d?.userId}:${ie}`,
                          )
                        : null,
                    ],
                  })
                : null,
            ],
          },
          H?.id ?? `directory`,
        ),
      ],
    })
  );
}
function At(e) {
  return [e.id, e];
}
function jt(e) {
  let t = (0, Mt.c)(28),
    {
      collectionId: n,
      title: r,
      skills: i,
      isError: a,
      onSelect: o,
      preview: s,
    } = e,
    c = s === void 0 || s,
    l = V(),
    u,
    d,
    f;
  if (
    t[0] !== n ||
    t[1] !== a ||
    t[2] !== l.hash ||
    t[3] !== l.pathname ||
    t[4] !== l.search ||
    t[5] !== l.state ||
    t[6] !== c ||
    t[7] !== i?.length ||
    t[8] !== r
  ) {
    f = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = new URLSearchParams(l.search);
      if (
        (n != null &&
          (e.set(`collection`, n), e.delete(`q`), e.delete(`skill_id`)),
        c && i?.length === 0 && !a)
      ) {
        f = null;
        break bb0;
      }
      ((u = `flex flex-col gap-4`),
        (d =
          r == null
            ? null
            : (0, $.jsx)(ae, {
                showDivider: !1,
                title:
                  n == null
                    ? r
                    : (0, $.jsxs)(m, {
                        radius: `full`,
                        className: `hover:underline`,
                        color: `ghostMuted`,
                        size: `inline`,
                        to: {
                          pathname: l.pathname,
                          search: e.toString(),
                          hash: l.hash,
                        },
                        state: { ...l.state, initialTab: `skills` },
                        children: [r, (0, $.jsx)(F, {})],
                      }),
              })));
    }
    ((t[0] = n),
      (t[1] = a),
      (t[2] = l.hash),
      (t[3] = l.pathname),
      (t[4] = l.search),
      (t[5] = l.state),
      (t[6] = c),
      (t[7] = i?.length),
      (t[8] = r),
      (t[9] = u),
      (t[10] = d),
      (t[11] = f));
  } else ((u = t[9]), (d = t[10]), (f = t[11]));
  if (f !== Symbol.for(`react.early_return_sentinel`)) return f;
  let p;
  t[12] !== a || t[13] !== i
    ? ((p =
        i == null && !a
          ? (0, $.jsx)($e, {
              loadingLabel: (0, $.jsx)(h, {
                id: `browserSkills.loading`,
                defaultMessage: `Loading skills`,
                description: `Accessible status while the Skills directory loads its skill rows`,
              }),
            })
          : null),
      (t[12] = a),
      (t[13] = i),
      (t[14] = p))
    : (p = t[14]);
  let g;
  t[15] !== a || t[16] !== i?.length
    ? ((g =
        i?.length === 0 && !a
          ? (0, $.jsx)(`p`, {
              className: `text-secondary`,
              children: (0, $.jsx)(h, {
                id: `browserSkills.empty`,
                defaultMessage: `No skills found`,
                description: `Empty skills collection`,
              }),
            })
          : null),
      (t[15] = a),
      (t[16] = i?.length),
      (t[17] = g))
    : (g = t[17]);
  let _;
  t[18] !== o || t[19] !== c || t[20] !== i
    ? ((_ =
        i != null && i.length > 0
          ? (0, $.jsx)(Ce, {
              gap: `catalog`,
              children: Ue(i)
                .slice(0, c ? 6 : i.length)
                .map((e) => (0, $.jsx)(bt, { skill: e, onSelect: o }, e.id)),
            })
          : null),
      (t[18] = o),
      (t[19] = c),
      (t[20] = i),
      (t[21] = _))
    : (_ = t[21]);
  let v;
  return (
    t[22] !== u || t[23] !== d || t[24] !== p || t[25] !== g || t[26] !== _
      ? ((v = (0, $.jsxs)(`section`, { className: u, children: [d, p, g, _] })),
        (t[22] = u),
        (t[23] = d),
        (t[24] = p),
        (t[25] = g),
        (t[26] = _),
        (t[27] = v))
      : (v = t[27]),
    v
  );
}
var Mt, $;
function Nt() {
  return (Nt = e(() => {
    ((Mt = W()),
      C(),
      R(),
      g(),
      O(),
      ve(),
      q(),
      _(),
      G(),
      oe(),
      _e(),
      se(),
      s(),
      J(),
      xe(),
      ye(),
      Qe(),
      at(),
      et(),
      u(),
      T(),
      he(),
      it(),
      we(),
      yt(),
      Ye(),
      Tt(),
      Le(),
      ($ = L()));
  }))();
}
Nt();
export { Et as BrowserSkillsDirectory };
//# sourceMappingURL=directory-3e48128dce88.js.map
