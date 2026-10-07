import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $Rt as n,
  ADt as r,
  Bg as i,
  Din as a,
  FE as ee,
  GJt as o,
  IDt as te,
  IE as s,
  KF as c,
  KJt as ne,
  LE as re,
  ME as ie,
  Ms as ae,
  Nin as l,
  Oin as u,
  PE as oe,
  QMt as se,
  R7t as ce,
  RDt as le,
  RE as d,
  Rin as ue,
  T8 as de,
  UPt as f,
  US as fe,
  UTt as p,
  Uz as pe,
  WF as me,
  Y5t as m,
  YPt as he,
  YS as ge,
  ZMt as _e,
  ZRt as h,
  ZS as ve,
  Zft as ye,
  b5 as be,
  cC as g,
  cfn as xe,
  cft as _,
  eC as Se,
  eln as Ce,
  f7t as v,
  hEt as we,
  i7t as Te,
  js as Ee,
  m7t as De,
  mEt as y,
  mkt as Oe,
  njt as ke,
  o6 as Ae,
  oC as je,
  oV as Me,
  oft as b,
  pC as x,
  pkt as Ne,
  rNt as Pe,
  sfn as S,
  tC as Fe,
  tEt as Ie,
  vtt as Le,
  y7t as Re,
  zg as ze,
} from "./app-shared-122c56612a72.js";
import {
  $Sn as Be,
  AY as Ve,
  BSn as C,
  Cpn as He,
  Jsn as Ue,
  LSn as w,
  MJt as T,
  NJt as We,
  OY as Ge,
  Spn as Ke,
  T4t as E,
  XXt as D,
  XYt as qe,
  YXt as Je,
  ZYt as O,
  b8t as k,
  bpn as Ye,
  eyn as A,
  fXt as Xe,
  h4t as Ze,
  ixt as Qe,
  kY as $e,
  nyn as et,
  qsn as tt,
  rxt as nt,
  v4t as j,
  vP as M,
  x8t as rt,
  xP as N,
  xpn as it,
  ypn as P,
} from "./app-initial-69cd8dbddec5.js";
import { n as at, t as F } from "./enroll-new-project-5c09237a45b5.js";
import {
  n as ot,
  r as st,
  t as ct,
} from "./project-device-picker-7395299b7137.js";
import {
  n as lt,
  t as ut,
} from "./chatgpt-project-appearance-button-eee5cdc8a41c.js";
function dt(e) {
  "use forget";
  let t = (0, mt.c)(119),
    {
      allowLocalProjectCreation: r,
      conversationToMove: a,
      creationSource: s,
      forceGlobalMemory: ne,
      onClose: u,
      onCloseAutoFocus: oe,
      onCreated: se,
    } = e,
    ce = r === void 0 || r,
    d = ne !== void 0 && ne,
    f = De(o),
    p = ue(),
    pe = Te(),
    me = i(),
    [m, ge] = (0, I.useState)(null),
    [h, xe] = (0, I.useState)(!1),
    [_, Ce] = (0, I.useState)(`unset`),
    [v, Ee] = (0, I.useState)(``),
    [y, Oe] = (0, I.useState)(null),
    ke = Re(We),
    b;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = []), (t[0] = b))
    : (b = t[0]);
  let [x, Pe] = (0, I.useState)(b),
    [S, Fe] = (0, I.useState)(null),
    Le = (0, I.useRef)(null),
    ze = Re(te),
    Be = Re(le),
    Ve = Re(c),
    C = Re(ht),
    Ue = Qe(),
    w = ce && Be && !Ue,
    T;
  t[1] === v ? (T = t[2]) : ((T = v.trim()), (t[1] = v), (t[2] = T));
  let E = T,
    D = w && x.length > 0,
    O = !D && v.length > 50,
    k = D || (E.length > 0 && !O),
    A;
  t[3] !== k ||
  t[4] !== a ||
  t[5] !== s ||
  t[6] !== m ||
  t[7] !== d ||
  t[8] !== p ||
  t[9] !== h ||
  t[10] !== D ||
  t[11] !== me ||
  t[12] !== _ ||
  t[13] !== u ||
  t[14] !== se ||
  t[15] !== f ||
  t[16] !== x ||
  t[17] !== S ||
  t[18] !== E
    ? ((A = (e) => {
        if ((e.preventDefault(), !k || h)) return;
        xe(!0);
        let t = f.get(ye),
          r = () => me() && f.get(ye) === t;
        (async () => {
          try {
            if (D) {
              let e = at(f),
                t = await tt().createLocal({
                  appearance: null,
                  initializeDefaultWorkspaceGitRepository: !f.get(we),
                  name: E,
                  sources: x,
                });
              if (t == null) {
                requestAnimationFrame(() => {
                  Le.current?.focus();
                });
                return;
              }
              (rt(f, Me(t.projectId)),
                Ie(f, t.projectId),
                He({ scope: f, projectType: `local`, projectId: t.projectId }),
                e?.(t.projectId),
                u());
              return;
            }
            n(f, Ge, {
              stage: $e.CHATGPT_PROJECT_CREATION_STAGE_SUBMITTED,
              source: `new_project_dialog`,
            });
            let e = await Ze({
              scope: f,
              emoji: m,
              memoryScope: d ? `global` : _,
              name: E,
              theme: S,
            });
            if (!r()) return;
            if (
              (He({ scope: f, projectType: `cloud`, projectId: e.gizmo.id }),
              a != null)
            ) {
              s != null &&
                n(f, Ge, {
                  stage: $e.CHATGPT_PROJECT_CREATION_STAGE_OPENED,
                  source: s,
                });
              let t = await pt({
                scope: f,
                conversation: a,
                project: e,
                isCurrent: r,
              });
              if (!r()) return;
              if (!t) {
                (f.get(he).danger(
                  p.formatMessage({
                    id: `chatgptConversations.projectDrop.createdMoveFailed`,
                    defaultMessage: `Project created, but the conversation could not be moved. Try moving it again from its menu`,
                    description: `Error after dropping a conversation onto New project when creation succeeds but moving the conversation fails or is no longer allowed. The created project remains available and the conversation keeps its current project membership.`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `chatgptConversations.projectDrop.createdMoveFailed`,
                    },
                  },
                ),
                  u());
                return;
              }
            }
            (se?.(e), u());
          } catch (e) {
            let t = e;
            if (!r()) return;
            (it({ scope: f, projectType: D ? `local` : `cloud`, error: t }),
              f.get(he).danger(p.formatMessage(R.createError), {
                errorAnalytics: {
                  toastId: `chatgptProjectCreateDialog.handleSubmit.createError`,
                },
              }));
          }
        })().finally(() => xe(!1));
      }),
      (t[3] = k),
      (t[4] = a),
      (t[5] = s),
      (t[6] = m),
      (t[7] = d),
      (t[8] = p),
      (t[9] = h),
      (t[10] = D),
      (t[11] = me),
      (t[12] = _),
      (t[13] = u),
      (t[14] = se),
      (t[15] = f),
      (t[16] = x),
      (t[17] = S),
      (t[18] = E),
      (t[19] = A))
    : (A = t[19]);
  let Xe = A;
  if (ke != null && y == null) return null;
  if (w && y != null) {
    let e;
    t[20] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = { "aria-describedby": void 0 }), (t[20] = e))
      : (e = t[20]);
    let n;
    t[21] !== u || t[22] !== f
      ? ((n = (e) => {
          e || (Ye({ scope: f }), u());
        }),
        (t[21] = u),
        (t[22] = f),
        (t[23] = n))
      : (n = t[23]);
    let r;
    t[24] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, L.jsx)(Se, {
          children: (0, L.jsx)(l, { ...R.createTitle }),
        })),
        (t[24] = r))
      : (r = t[24]);
    let i;
    t[25] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, L.jsxs)(fe, {
          children: [
            r,
            (0, L.jsxs)(`div`, {
              role: `status`,
              className: `flex items-center gap-2 text-secondary select-none`,
              children: [
                (0, L.jsx)(ee, { className: `icon-sm` }),
                (0, L.jsx)(l, {
                  id: `projectSetup.loadingRemoteForm`,
                  defaultMessage: `Loading…`,
                  description: `Status while loading the remote project creation form`,
                }),
              ],
            }),
          ],
        })),
        (t[25] = i))
      : (i = t[25]);
    let a;
    t[26] === n
      ? (a = t[27])
      : ((a = (0, L.jsx)(ve, {
          open: !0,
          contentProps: e,
          onOpenChange: n,
          children: i,
        })),
        (t[26] = n),
        (t[27] = a));
    let o;
    t[28] === y
      ? (o = t[29])
      : ((o = {
          type: `open-create-remote-project-modal`,
          hostId: y,
          setActive: !0,
        }),
        (t[28] = y),
        (t[29] = o));
    let te;
    t[30] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((te = (e) => {
          (Ee(e), Oe(null));
        }),
        (t[30] = te))
      : (te = t[30]);
    let s;
    t[31] !== v || t[32] !== u || t[33] !== o
      ? ((s = (0, L.jsx)(qe, {
          initialName: v,
          initialRequest: o,
          onClose: u,
          onSelectLocalDevice: te,
        })),
        (t[31] = v),
        (t[32] = u),
        (t[33] = o),
        (t[34] = s))
      : (s = t[34]);
    let c;
    return (
      t[35] !== a || t[36] !== s
        ? ((c = (0, L.jsx)(I.Suspense, { fallback: a, children: s })),
          (t[35] = a),
          (t[36] = s),
          (t[37] = c))
        : (c = t[37]),
      c
    );
  }
  let nt = x.length > 0,
    j;
  t[38] === f
    ? (j = t[39])
    : ((j = (e) => {
        e !== `local` && (Ke({ scope: f, projectType: `remote` }), Oe(e));
      }),
      (t[38] = f),
      (t[39] = j));
  let M;
  t[40] !== h || t[41] !== nt || t[42] !== j
    ? ((M = (0, L.jsx)(ct, {
        disabled: h,
        readOnly: nt,
        selectedHostId: `local`,
        onSelect: j,
      })),
      (t[40] = h),
      (t[41] = nt),
      (t[42] = j),
      (t[43] = M))
    : (M = t[43]);
  let N = M,
    P;
  t[44] === oe
    ? (P = t[45])
    : ((P = { "aria-describedby": void 0, onCloseAutoFocus: oe }),
      (t[44] = oe),
      (t[45] = P));
  let F;
  t[46] !== h || t[47] !== u || t[48] !== f
    ? ((F = (e) => {
        !e && !h && (Ye({ scope: f }), u());
      }),
      (t[46] = h),
      (t[47] = u),
      (t[48] = f),
      (t[49] = F))
    : (F = t[49]);
  let st = !h,
    lt = Ve ? `compact` : void 0,
    dt = Ve ? void 0 : `chatgpt`,
    z;
  t[50] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, L.jsx)(`header`, {
        className: `flex min-h-13 shrink-0 items-center py-2 ps-4 pe-13 select-none pointer-coarse:min-h-14`,
        children: (0, L.jsx)(Se, {
          className: `text-heading-sm leading-7 font-normal text-default`,
          children: (0, L.jsx)(l, { ...R.createTitle }),
        }),
      })),
      (t[50] = z))
    : (z = t[50]);
  let gt;
  t[51] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((gt = (0, L.jsx)(`label`, {
        className: `text-sm leading-5 text-default select-none`,
        htmlFor: `chatgpt-project-name`,
        children: (0, L.jsx)(l, { ...R.createNameLabel }),
      })),
      (t[51] = gt))
    : (gt = t[51]);
  let _t = O ? `chatgpt-project-name-error` : void 0,
    vt = O ? !0 : void 0,
    yt;
  t[52] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((yt = (e) => {
        Ee(e.target.value);
      }),
      (t[52] = yt))
    : (yt = t[52]);
  let B;
  t[53] === p
    ? (B = t[54])
    : ((B = p.formatMessage(R.createNamePlaceholder)),
      (t[53] = p),
      (t[54] = B));
  let V;
  t[55] !== h || t[56] !== v || t[57] !== _t || t[58] !== vt || t[59] !== B
    ? ((V = (0, L.jsx)(`input`, {
        id: `chatgpt-project-name`,
        className: `col-start-1 row-start-1 h-9 w-full min-w-0 rounded-lg border border-primary-outline bg-transparent px-9 py-2 text-sm leading-5 text-default outline-none placeholder:text-tertiary focus:border-ring`,
        "aria-describedby": _t,
        "aria-invalid": vt,
        autoComplete: `off`,
        autoFocus: !0,
        disabled: h,
        name: `project-name`,
        type: `text`,
        value: v,
        onChange: yt,
        placeholder: B,
      })),
      (t[55] = h),
      (t[56] = v),
      (t[57] = _t),
      (t[58] = vt),
      (t[59] = B),
      (t[60] = V))
    : (V = t[60]);
  let H;
  t[61] !== m ||
  t[62] !== p ||
  t[63] !== h ||
  t[64] !== D ||
  t[65] !== S ||
  t[66] !== E
    ? ((H = D
        ? (0, L.jsx)(`div`, {
            className: `col-start-1 row-start-1 flex size-9 items-center justify-center text-codex-description`,
            children: (0, L.jsx)(re, { asset: ae }),
          })
        : (0, L.jsx)(`div`, {
            className: `col-start-1 row-start-1 flex size-9 items-center justify-center`,
            children: (0, L.jsx)(ut, {
              canEditProject: !0,
              defaultIcon: (0, L.jsx)(de, {}),
              emoji: m,
              isSaving: h,
              onEmojiChange: ge,
              onThemeChange: Fe,
              projectName:
                E ||
                p.formatMessage({
                  id: `chatgptConversations.sidebar.project.createAppearanceProjectName`,
                  defaultMessage: `New project`,
                  description: `Fallback project name used in the icon and color picker accessible label before the user names a new ChatGPT project`,
                }),
              theme: S,
              variant: `settings`,
            }),
          })),
      (t[61] = m),
      (t[62] = p),
      (t[63] = h),
      (t[64] = D),
      (t[65] = S),
      (t[66] = E),
      (t[67] = H))
    : (H = t[67]);
  let U;
  t[68] !== V || t[69] !== H
    ? ((U = (0, L.jsxs)(`div`, {
        className: `grid grid-cols-1 grid-rows-1`,
        children: [V, H],
      })),
      (t[68] = V),
      (t[69] = H),
      (t[70] = U))
    : (U = t[70]);
  let W;
  t[71] === O
    ? (W = t[72])
    : ((W = O
        ? (0, L.jsx)(`p`, {
            id: `chatgpt-project-name-error`,
            className: `text-sm text-danger`,
            role: `alert`,
            children: (0, L.jsx)(l, {
              id: `chatgptConversations.sidebar.projectSettings.projectNameTooLong`,
              defaultMessage: `Project name cannot be longer than {length} characters`,
              description: `Validation error when a ChatGPT project name is too long`,
              values: { length: 50 },
            }),
          })
        : null),
      (t[71] = O),
      (t[72] = W));
  let G;
  t[73] !== U || t[74] !== W
    ? ((G = (0, L.jsxs)(`section`, {
        className: `flex flex-col gap-2`,
        children: [gt, U, W],
      })),
      (t[73] = U),
      (t[74] = W),
      (t[75] = G))
    : (G = t[75]);
  let K;
  t[76] !== N || t[77] !== h || t[78] !== w || t[79] !== x
    ? ((K = w
        ? (0, L.jsx)(Je, {
            disabled: h,
            sources: x,
            setSources: Pe,
            deviceLabel: x.length > 0 ? N : void 0,
            renderAddFolder:
              x.length > 0
                ? void 0
                : (e) => (0, L.jsx)(ot, { disabled: h, onAdd: e, children: N }),
          })
        : null),
      (t[76] = N),
      (t[77] = h),
      (t[78] = w),
      (t[79] = x),
      (t[80] = K))
    : (K = t[80]);
  let q;
  t[81] === K
    ? (q = t[82])
    : ((q = (0, L.jsx)(L.Fragment, { children: K })), (t[81] = K), (t[82] = q));
  let J;
  t[83] === D
    ? (J = t[84])
    : ((J = D
        ? null
        : (0, L.jsxs)(`aside`, {
            className: `mt-4 flex items-center gap-2 rounded-xl bg-background-secondary-soft-alpha p-3 select-none`,
            children: [
              (0, L.jsx)(`div`, {
                className: `flex size-6 shrink-0 items-center justify-center text-secondary`,
                children: (0, L.jsx)(be, {}),
              }),
              (0, L.jsx)(`p`, {
                className: `text-xs leading-4 text-pretty text-secondary`,
                children: (0, L.jsx)(l, { ...R.createHelper }),
              }),
            ],
          })),
      (t[83] = D),
      (t[84] = J));
  let Y;
  t[85] !== G || t[86] !== q || t[87] !== J
    ? ((Y = (0, L.jsxs)(`div`, {
        className: `flex min-h-0 flex-col overflow-y-auto px-4 pt-2`,
        children: [G, q, J],
      })),
      (t[85] = G),
      (t[86] = q),
      (t[87] = J),
      (t[88] = Y))
    : (Y = t[88]);
  let X;
  t[89] !== d ||
  t[90] !== p ||
  t[91] !== h ||
  t[92] !== D ||
  t[93] !== _ ||
  t[94] !== C ||
  t[95] !== pe ||
  t[96] !== u ||
  t[97] !== f ||
  t[98] !== ze ||
  t[99] !== Be
    ? ((X =
        !D && C != null && C !== `unavailable`
          ? (0, L.jsxs)(je, {
              align: `start`,
              side: `bottom`,
              sideOffset: 8,
              disabled: h,
              surface: `chatgpt`,
              triggerButton: (0, L.jsxs)(ie, {
                color: `ghostActive`,
                size: `dialogGhost`,
                type: `button`,
                children: [
                  (0, L.jsx)(l, {
                    ...(_ === `project_v2`
                      ? R.createMemoryProjectOnlyLabel
                      : R.createMemoryDefaultLabel),
                  }),
                  (0, L.jsx)(Ae, {}),
                ],
              }),
              children: [
                C === `disabled`
                  ? (0, L.jsx)(g.Item, {
                      subTextAllowWrap: !0,
                      SubText: (0, L.jsx)(l, {
                        id: `chatgptConversations.sidebar.project.createMemoryDisabledDescription`,
                        defaultMessage: `Memory is off. Enable it in <link>Settings</link> to use memory within projects.`,
                        description: `Explanation in the Create project memory menu when the user's account Memory setting is off. The entire menu item opens Personalization settings; the link tag underlines Settings.`,
                        values: { link: ft },
                      }),
                      onSelect: () => {
                        f.get(Ne) && _e(f, `3466753652`)
                          ? (Ye({ scope: f }),
                            u(),
                            pe(`/settings/personalization`))
                          : et({
                              href: `https://chatgpt.com/#settings/Personalization`,
                              initiator: `open_in_browser_bridge`,
                              openTarget: `external-browser`,
                            });
                      },
                      children: (0, L.jsx)(l, {
                        id: `chatgptConversations.sidebar.project.createMemoryDisabledLabel`,
                        defaultMessage: `Memory`,
                        description: `Label for the Create project menu item explaining that account Memory is off and opening Personalization settings`,
                      }),
                    })
                  : (0, L.jsxs)(g.RadioGroup, {
                      "aria-label": p.formatMessage(R.createMemoryLabel),
                      value: _,
                      children: [
                        (0, L.jsx)(g.RadioItem, {
                          value: `unset`,
                          variant: `chatgpt`,
                          SubText: (0, L.jsx)(l, {
                            ...R.createMemoryDefaultDescription,
                          }),
                          onSelect: () => Ce(`unset`),
                          children: (0, L.jsx)(l, {
                            ...R.createMemoryDefaultLabel,
                          }),
                        }),
                        (0, L.jsx)(g.RadioItem, {
                          value: `project_v2`,
                          disabled: d,
                          variant: `chatgpt`,
                          SubText:
                            ze || Be
                              ? (0, L.jsx)(l, {
                                  id: `chatgptConversations.sidebar.project.createMemoryProjectOnlyDescriptionWithWork`,
                                  defaultMessage: `This project can only access its own memory. Its memory is hidden from outside chats. Work in the cloud isn’t available for this type of project.`,
                                  description: `Supporting text below the Project-only memory option in the Create project dialog for users with Work access. It explains that memory stays within this project and that cloud Work cannot be used with this project type. Local Work may remain available.`,
                                })
                              : (0, L.jsx)(l, {
                                  ...R.createMemoryProjectOnlyDescription,
                                }),
                          onSelect: () => Ce(`project_v2`),
                          children: (0, L.jsx)(l, {
                            ...R.createMemoryProjectOnlyLabel,
                          }),
                        }),
                      ],
                    }),
                C === `enabled-sunshine`
                  ? (0, L.jsxs)(L.Fragment, {
                      children: [
                        (0, L.jsx)(g.Separator, { variant: `chatgpt` }),
                        (0, L.jsx)(g.Message, {
                          variant: `chatgpt`,
                          children: (0, L.jsx)(l, { ...R.createMemoryWarning }),
                        }),
                      ],
                    })
                  : null,
              ],
            })
          : null),
      (t[89] = d),
      (t[90] = p),
      (t[91] = h),
      (t[92] = D),
      (t[93] = _),
      (t[94] = C),
      (t[95] = pe),
      (t[96] = u),
      (t[97] = f),
      (t[98] = ze),
      (t[99] = Be),
      (t[100] = X))
    : (X = t[100]);
  let bt = !k,
    xt;
  t[101] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((xt = (0, L.jsx)(l, { ...R.createConfirm })), (t[101] = xt))
    : (xt = t[101]);
  let Z;
  t[102] !== h || t[103] !== bt
    ? ((Z = (0, L.jsx)(ie, {
        ref: Le,
        className: `ms-auto`,
        color: `primary`,
        size: `dialog`,
        type: `submit`,
        disabled: bt,
        loading: h,
        children: xt,
      })),
      (t[102] = h),
      (t[103] = bt),
      (t[104] = Z))
    : (Z = t[104]);
  let Q;
  t[105] !== X || t[106] !== Z
    ? ((Q = (0, L.jsxs)(`footer`, {
        className: `flex shrink-0 flex-wrap items-center justify-between gap-2 p-4 select-none`,
        children: [X, Z],
      })),
      (t[105] = X),
      (t[106] = Z),
      (t[107] = Q))
    : (Q = t[107]);
  let $;
  t[108] !== Xe || t[109] !== Y || t[110] !== Q
    ? (($ = (0, L.jsxs)(fe, {
        as: `form`,
        className: `max-h-[calc(100vh-6rem)] min-h-0 overflow-hidden`,
        variant: `chatgpt`,
        onSubmit: Xe,
        children: [z, Y, Q],
      })),
      (t[108] = Xe),
      (t[109] = Y),
      (t[110] = Q),
      (t[111] = $))
    : ($ = t[111]);
  let St;
  return (
    t[112] !== F ||
    t[113] !== st ||
    t[114] !== lt ||
    t[115] !== dt ||
    t[116] !== $ ||
    t[117] !== P
      ? ((St = (0, L.jsx)(ve, {
          open: !0,
          contentProps: P,
          onOpenChange: F,
          showDialogClose: st,
          size: `large`,
          radius: lt,
          variant: dt,
          children: $,
        })),
        (t[112] = F),
        (t[113] = st),
        (t[114] = lt),
        (t[115] = dt),
        (t[116] = $),
        (t[117] = P),
        (t[118] = St))
      : (St = t[118]),
    St
  );
}
function ft(e) {
  return (0, L.jsx)(`span`, { className: `underline`, children: e });
}
async function pt({ scope: e, conversation: t, project: n, isCurrent: r }) {
  try {
    let i = await M(e, t.id);
    return !r() ||
      i == null ||
      i.isMemoryBlocked ||
      (i.conversation.gizmo_id ?? null) !== (t.gizmo_id ?? null) ||
      (i.isWorkConversation && (w(n) !== `open-default` || !Be(n)))
      ? !1
      : (await E({ scope: e, conversationId: t.id, projectId: n.gizmo.id }),
        !0);
  } catch {
    return !1;
  }
}
var mt, I, L, ht, R;
function z() {
  return (z = e(() => {
    ((mt = S()),
      Ve(),
      Ee(),
      v(),
      (I = xe()),
      u(),
      m(),
      Oe(),
      r(),
      oe(),
      Fe(),
      ge(),
      x(),
      A(),
      d(),
      Le(),
      s(),
      f(),
      nt(),
      h(),
      D(),
      O(),
      st(),
      P(),
      F(),
      Ue(),
      T(),
      ne(),
      p(),
      y(),
      me(),
      k(),
      se(),
      ze(),
      pe(),
      lt(),
      Xe(),
      C(),
      _(),
      N(),
      j(),
      (L = Ce()),
      (ht = ce(o, ({ get: e }) => {
        let n = e(ye);
        if (n == null || e(Pe)) return;
        let { data: r } = e(b);
        if (r == null) return;
        let i = e(t, `1862054621`);
        if (i && r.m3mEnabled === !0) return `enabled-m3m`;
        let { data: a } = e(ke, n);
        if (a != null)
          return a.features?.includes(`sunshine_available`)
            ? !i && r.sunshineEnabled
              ? `enabled-sunshine`
              : `disabled`
            : `unavailable`;
      })),
      (R = a({
        createConfirm: {
          id: `chatgptConversations.sidebar.project.createConfirm`,
          defaultMessage: `Create project`,
          description: `Primary button label for creating a ChatGPT project`,
        },
        createError: {
          id: `chatgptConversations.sidebar.project.createError`,
          defaultMessage: `Failed to create project`,
          description: `Toast shown when creating a ChatGPT project fails`,
        },
        createNameLabel: {
          id: `chatgptConversations.sidebar.project.createNameLabel`,
          defaultMessage: `Project name`,
          description: `Label for the ChatGPT project creation name input`,
        },
        createNamePlaceholder: {
          id: `chatgptConversations.sidebar.project.createNamePlaceholder`,
          defaultMessage: `Copenhagen Trip`,
          description: `Placeholder for the ChatGPT project creation name input`,
        },
        createMemoryDefaultDescription: {
          id: `chatgptConversations.sidebar.project.createMemoryDefaultDescription`,
          defaultMessage: `This project can access memory from outside chats, and vice versa.`,
          description: `Description for the default ChatGPT project memory option`,
        },
        createMemoryDefaultLabel: {
          id: `chatgptConversations.sidebar.project.createMemoryDefaultLabel`,
          defaultMessage: `Default memory`,
          description: `Label for the default ChatGPT project memory option`,
        },
        createMemoryLabel: {
          id: `chatgptConversations.sidebar.project.createMemoryLabel`,
          defaultMessage: `Memory scope`,
          description: `Accessible label for the ChatGPT project memory scope menu option group`,
        },
        createMemoryProjectOnlyDescription: {
          id: `chatgptConversations.sidebar.project.createMemoryProjectOnlyDescription`,
          defaultMessage: `This project can only access its own memory. Its memory is hidden from outside chats.`,
          description: `Description for the project-only ChatGPT project memory option`,
        },
        createMemoryProjectOnlyLabel: {
          id: `chatgptConversations.sidebar.project.createMemoryProjectOnlyLabel`,
          defaultMessage: `Project-only memory`,
          description: `Label for the project-only ChatGPT project memory option`,
        },
        createMemoryWarning: {
          id: `chatgptConversations.sidebar.project.createMemoryWarning`,
          defaultMessage: `This setting can't be changed later.`,
          description: `Warning shown because ChatGPT project memory scope is fixed after creation`,
        },
        createHelper: {
          id: `chatgptConversations.sidebar.project.createHelper`,
          defaultMessage: `Projects keep chats, files, and custom instructions in one place. Use them for ongoing work, or just to keep things tidy.`,
          description: `Helper text for the ChatGPT project creation dialog`,
        },
        createTitle: {
          id: `chatgptConversations.sidebar.project.createTitle`,
          defaultMessage: `Create project`,
          description: `Title for the ChatGPT project creation dialog`,
        },
      })));
  }))();
}
z();
export { dt as ChatGptProjectCreateDialog };
//# sourceMappingURL=chatgpt-project-create-dialog-9e39c53d4adf.js.map
