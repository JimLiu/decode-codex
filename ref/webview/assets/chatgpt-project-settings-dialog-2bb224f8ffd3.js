import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bg as t,
  Bvt as n,
  FE as r,
  GJt as i,
  GS as a,
  Gjt as o,
  Gvt as s,
  IE as c,
  J2 as l,
  K2 as u,
  KJt as d,
  KS as f,
  LE as p,
  ME as m,
  Nin as h,
  Oin as g,
  PE as _,
  QT as v,
  R2 as y,
  RE as b,
  Rdn as x,
  Rin as ee,
  UPt as S,
  US as C,
  WS as w,
  Wjt as te,
  XT as ne,
  Y2 as T,
  YPt as E,
  YS as D,
  ZS as O,
  _7t as re,
  _Yt as ie,
  cfn as ae,
  cot as oe,
  dYt as se,
  eC as ce,
  eln as k,
  f7t as le,
  gYt as ue,
  lot as de,
  m7t as fe,
  ow as pe,
  q2 as me,
  sfn as he,
  sw as ge,
  tC as _e,
  uYt as A,
  udn as ve,
  y7t as ye,
  z2 as be,
  zg as xe,
} from "./app-shared-122c56612a72.js";
import {
  AAn as Se,
  AO as Ce,
  BSn as j,
  Fpn as we,
  HSn as M,
  Jln as Te,
  KSn as Ee,
  LM as N,
  Lpn as De,
  M$t as Oe,
  Ppn as ke,
  QJ as Ae,
  Rpn as je,
  Wit as Me,
  YSn as Ne,
  Yit as P,
  Yln as Pe,
  ZJ as Fe,
  bmn as F,
  eyn as Ie,
  fP as Le,
  fXt as Re,
  j$t as ze,
  jAn as Be,
  jO as Ve,
  mln as I,
  pP as L,
  qSn as He,
  tyn as Ue,
  vln as We,
  ymn as Ge,
} from "./app-initial-69cd8dbddec5.js";
import { Jm as Ke, qm as R } from "./app-primary-1a9a7a89414a.js";
import { i as qe, n as Je, t as Ye } from "./data-d2f59844a463.js";
import {
  i as Xe,
  n as z,
  r as Ze,
  t as Qe,
} from "./chatgpt-project-sources-62bd00777b24.js";
import {
  n as $e,
  t as et,
} from "./chatgpt-project-appearance-button-eee5cdc8a41c.js";
import {
  a as tt,
  i as B,
  n as V,
  o as H,
  r as nt,
  t as rt,
} from "./file-attachment-status-78e72d4de95d.js";
import {
  i as it,
  n as U,
  r as at,
  t as ot,
} from "./local-folders-section-549fb9129ef5.js";
function st(e) {
  let t = (0, lt.c)(60),
    {
      canEditProject: n,
      didLoadInstructionsFail: r,
      instructions: i,
      instructionsInputId: o,
      isLoadingInstructions: s,
      isSaving: c,
      libraryAccess: l,
      memoryAccess: u,
      maxInstructionsLength: d,
      onBack: p,
      onInstructionsChange: g,
    } = e,
    _ = We(),
    v = ee(),
    y = d - i.length,
    b,
    x,
    S,
    C,
    te,
    ne,
    T;
  if (
    t[0] !== n ||
    t[1] !== r ||
    t[2] !== i ||
    t[3] !== o ||
    t[4] !== v ||
    t[5] !== s ||
    t[6] !== c ||
    t[7] !== _ ||
    t[8] !== l ||
    t[9] !== d ||
    t[10] !== u ||
    t[11] !== g ||
    t[12] !== y
  ) {
    let e = null;
    u === `project-only`
      ? (e = v.formatMessage({
          id: `chatgptConversations.sidebar.projectSettings.memoryProjectOnly`,
          defaultMessage: `Project-only`,
          description: `Selected value for project-only ChatGPT project memory access`,
        }))
      : u === `open-default` &&
        (e = v.formatMessage({
          id: `chatgptConversations.sidebar.projectSettings.memoryOpen`,
          defaultMessage: `Open`,
          description: `Open value for ChatGPT project memory access`,
        }));
    let p = null;
    (l === `enabled-default`
      ? (p = v.formatMessage({
          id: `chatgptConversations.sidebar.projectSettings.libraryAccessEnabled`,
          defaultMessage: `Enabled`,
          description: `Enabled value for ChatGPT project library access`,
        }))
      : l === `disabled` &&
        (p = v.formatMessage({
          id: `chatgptConversations.sidebar.projectSettings.libraryAccessDisabled`,
          defaultMessage: `Disabled`,
          description: `Selected value for disabled ChatGPT project library access`,
        })),
      (ne = `flex min-h-0 flex-col`),
      t[20] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((T = (0, W.jsx)(f, {
            children: (0, W.jsx)(a, {
              title: (0, W.jsx)(ce, {
                asChild: !0,
                children: (0, W.jsx)(`span`, {
                  children: (0, W.jsx)(h, {
                    id: `chatgptConversations.sidebar.projectSettings.advancedTitle`,
                    defaultMessage: `Advanced settings`,
                    description: `Title for advanced ChatGPT project settings`,
                  }),
                }),
              }),
            }),
          })),
          (t[20] = T))
        : (T = t[20]),
      (b = f),
      (x = `min-h-0 gap-8 overflow-y-auto`));
    let m = s ? void 0 : o,
      ee;
    t[21] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((ee = (0, W.jsx)(h, {
          id: `chatgptConversations.sidebar.projectSettings.instructionsLabel`,
          defaultMessage: `Custom instructions`,
          description: `Label for ChatGPT project instructions`,
        })),
        (t[21] = ee))
      : (ee = t[21]);
    let w;
    t[22] === m
      ? (w = t[23])
      : ((w = (0, W.jsx)(`label`, {
          className: `flex flex-col gap-1 text-sm text-default`,
          htmlFor: m,
          children: ee,
        })),
        (t[22] = m),
        (t[23] = w));
    let E;
    t[24] !== n ||
    t[25] !== r ||
    t[26] !== i ||
    t[27] !== o ||
    t[28] !== v ||
    t[29] !== s ||
    t[30] !== c ||
    t[31] !== d ||
    t[32] !== g
      ? ((E = s
          ? (0, W.jsx)(`p`, {
              className: `text-sm`,
              role: `status`,
              children: (0, W.jsx)(h, {
                id: `chatgptConversations.sidebar.projectSettings.loadingInstructions`,
                defaultMessage: `Loading custom instructions…`,
                description: `Loading state while fetching ChatGPT project instructions for editing`,
              }),
            })
          : (0, W.jsx)(Te, {
              id: o,
              rows: 7,
              placeholder: v.formatMessage({
                id: `chatgptConversations.sidebar.projectSettings.instructionsPlaceholder`,
                defaultMessage: `e.g. “Respond in Spanish. Reference the latest JavaScript documentation. Keep answers short and focused.”`,
                description: `Placeholder for ChatGPT project instructions`,
              }),
              value: i,
              disabled: !n || c || r,
              onChange: (e) => {
                g(e.target.value.slice(0, d));
              },
              onKeyDown: ct,
            })),
        (t[24] = n),
        (t[25] = r),
        (t[26] = i),
        (t[27] = o),
        (t[28] = v),
        (t[29] = s),
        (t[30] = c),
        (t[31] = d),
        (t[32] = g),
        (t[33] = E))
      : (E = t[33]);
    let D;
    t[34] !== s || t[35] !== d || t[36] !== y
      ? ((D = s
          ? null
          : (0, W.jsx)(`span`, {
              className: `text-sm text-codex-description`,
              children: (0, W.jsx)(h, {
                id: `chatgptConversations.sidebar.projectSettings.instructionsRemaining`,
                defaultMessage: `{remaining, number}/{length, number} left`,
                description: `Character countdown for ChatGPT project custom instructions`,
                values: { length: d, remaining: y },
              }),
            })),
        (t[34] = s),
        (t[35] = d),
        (t[36] = y),
        (t[37] = D))
      : (D = t[37]);
    let O;
    (t[38] === r
      ? (O = t[39])
      : ((O = r
          ? (0, W.jsx)(`p`, {
              className: `text-sm text-danger`,
              role: `alert`,
              children: (0, W.jsx)(h, {
                id: `chatgptConversations.sidebar.projectSettings.loadInstructionsError`,
                defaultMessage: `Could not load custom instructions`,
                description: `Error message when loading ChatGPT project instructions for editing fails`,
              }),
            })
          : null),
        (t[38] = r),
        (t[39] = O)),
      t[40] !== E || t[41] !== D || t[42] !== O || t[43] !== w
        ? ((S = (0, W.jsxs)(`div`, {
            className: `flex flex-col gap-2`,
            children: [w, E, D, O],
          })),
          (t[40] = E),
          (t[41] = D),
          (t[42] = O),
          (t[43] = w),
          (t[44] = S))
        : (S = t[44]),
      (C =
        e == null
          ? null
          : (0, W.jsxs)(`div`, {
              className: `flex flex-col gap-2`,
              children: [
                (0, W.jsxs)(`div`, {
                  className: `flex flex-col gap-1`,
                  children: [
                    (0, W.jsx)(`span`, {
                      className: `text-sm text-default`,
                      children: (0, W.jsx)(h, {
                        id: `chatgptConversations.sidebar.projectSettings.memoryLabel`,
                        defaultMessage: `Memory`,
                        description: `Label for ChatGPT project memory access`,
                      }),
                    }),
                    (0, W.jsx)(`span`, {
                      className: `text-sm text-codex-description`,
                      children:
                        u === `project-only`
                          ? (0, W.jsx)(h, {
                              id: `chatgptConversations.projectSettings.memoryProjectOnlyImmutable`,
                              defaultMessage: `Project can only access its own memories. Its memories are hidden from outside chats. This cannot be changed.`,
                              description: `Help text below the read-only Project-only memory value in ChatGPT project settings, explaining memory isolation and that this setting is not editable`,
                            })
                          : (0, W.jsx)(h, {
                              id: `chatgptConversations.sidebar.projectSettings.memoryDescription`,
                              defaultMessage: `Project can access memories from outside chats, and vice versa. This cannot be changed.`,
                              description: `Description for the read-only ChatGPT project memory access control`,
                            }),
                    }),
                  ],
                }),
                (0, W.jsx)(`div`, {
                  "aria-label": v.formatMessage(
                    {
                      id: `chatgptConversations.sidebar.projectSettings.memoryControlLabel`,
                      defaultMessage: `Memory: {value}`,
                      description: `Accessible label for the read-only ChatGPT project memory access value`,
                    },
                    { value: e },
                  ),
                  className: `flex h-9 w-[234px] items-center rounded-lg border border-primary-outline bg-primary-soft px-3 text-sm text-default opacity-60`,
                  children: e,
                }),
              ],
            })),
      (te =
        p == null
          ? null
          : (0, W.jsxs)(`div`, {
              className: `flex flex-col gap-2`,
              children: [
                (0, W.jsxs)(`div`, {
                  className: `flex flex-col gap-1`,
                  children: [
                    (0, W.jsx)(`span`, {
                      className: `text-sm text-default`,
                      children: _
                        ? (0, W.jsx)(h, {
                            id: `chatgptConversations.sidebar.projectSettings.libraryAccessLabel.space`,
                            defaultMessage: `Space access`,
                            description: `Label for ChatGPT project space access. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                          })
                        : (0, W.jsx)(h, {
                            id: `chatgptConversations.sidebar.projectSettings.libraryAccessLabel`,
                            defaultMessage: `Library access`,
                            description: `Label for ChatGPT project library access`,
                          }),
                    }),
                    (0, W.jsx)(`span`, {
                      className: `text-sm text-codex-description`,
                      children: _
                        ? (0, W.jsx)(h, {
                            id: `chatgptConversations.sidebar.projectSettings.libraryAccessDescription.space`,
                            defaultMessage: `This project can access your file Space while it remains private. Sharing this project disables Space access.`,
                            description: `Description for the read-only ChatGPT project space access control. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                          })
                        : (0, W.jsx)(h, {
                            id: `chatgptConversations.sidebar.projectSettings.libraryAccessDescription`,
                            defaultMessage: `This project can access your file Library while it remains private. Sharing this project disables Library access.`,
                            description: `Description for the read-only ChatGPT project library access control`,
                          }),
                    }),
                  ],
                }),
                (0, W.jsx)(`div`, {
                  "aria-label": _
                    ? v.formatMessage(
                        {
                          id: `chatgptConversations.sidebar.projectSettings.libraryAccessControlLabel.space`,
                          defaultMessage: `Space access: {value}`,
                          description: `Accessible label for the read-only ChatGPT project space access value. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                        },
                        { value: p },
                      )
                    : v.formatMessage(
                        {
                          id: `chatgptConversations.sidebar.projectSettings.libraryAccessControlLabel`,
                          defaultMessage: `Library access: {value}`,
                          description: `Accessible label for the read-only ChatGPT project library access value`,
                        },
                        { value: p },
                      ),
                  className: `flex h-9 w-[234px] items-center rounded-lg border border-primary-outline bg-primary-soft px-3 text-sm text-default opacity-60`,
                  children: p,
                }),
              ],
            })),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = o),
      (t[4] = v),
      (t[5] = s),
      (t[6] = c),
      (t[7] = _),
      (t[8] = l),
      (t[9] = d),
      (t[10] = u),
      (t[11] = g),
      (t[12] = y),
      (t[13] = b),
      (t[14] = x),
      (t[15] = S),
      (t[16] = C),
      (t[17] = te),
      (t[18] = ne),
      (t[19] = T));
  } else
    ((b = t[13]),
      (x = t[14]),
      (S = t[15]),
      (C = t[16]),
      (te = t[17]),
      (ne = t[18]),
      (T = t[19]));
  let E;
  t[45] !== b || t[46] !== x || t[47] !== S || t[48] !== C || t[49] !== te
    ? ((E = (0, W.jsxs)(b, { className: x, children: [S, C, te] })),
      (t[45] = b),
      (t[46] = x),
      (t[47] = S),
      (t[48] = C),
      (t[49] = te),
      (t[50] = E))
    : (E = t[50]);
  let D;
  t[51] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, W.jsx)(h, {
        id: `chatgptConversations.sidebar.projectSettings.back`,
        defaultMessage: `Back`,
        description: `Button label for returning to the main ChatGPT project settings screen`,
      })),
      (t[51] = D))
    : (D = t[51]);
  let O;
  t[52] !== c || t[53] !== p
    ? ((O = (0, W.jsx)(f, {
        children: (0, W.jsx)(w, {
          expandSingleButton: !1,
          children: (0, W.jsx)(m, {
            color: `secondary`,
            disabled: c,
            onClick: p,
            type: `button`,
            children: D,
          }),
        }),
      })),
      (t[52] = c),
      (t[53] = p),
      (t[54] = O))
    : (O = t[54]);
  let re;
  return (
    t[55] !== ne || t[56] !== T || t[57] !== E || t[58] !== O
      ? ((re = (0, W.jsxs)(`div`, { className: ne, children: [T, E, O] })),
        (t[55] = ne),
        (t[56] = T),
        (t[57] = E),
        (t[58] = O),
        (t[59] = re))
      : (re = t[59]),
    re
  );
}
function ct(e) {
  e.stopPropagation();
}
var lt, W;
function G() {
  return (G = e(() => {
    ((lt = he()), g(), _(), _e(), D(), Pe(), I(), (W = k()));
  }))();
}
function ut(e) {
  let t = (0, At.c)(139),
    {
      editDisabledStatus: n,
      canAddSources: r,
      canDeleteFileSources: i,
      canEditProject: o,
      canOpenAdvanced: s,
      canSave: c,
      connectorScopes: l,
      didSaveFail: u,
      emoji: d,
      fileInputRef: g,
      hasNameError: _,
      isAddingSources: v,
      isError: y,
      isLoading: b,
      isNameEmpty: x,
      isNameTooLong: S,
      isSaving: C,
      isSourceDragActive: te,
      localFolders: T,
      maxNameLength: E,
      name: D,
      nameErrorId: O,
      nameInputId: re,
      onAddSourceClick: ie,
      onAdvanced: ae,
      onDeleteFileSource: se,
      onEmojiChange: k,
      onFileInputChange: le,
      onNameChange: ue,
      onOpenSavedResponse: de,
      onSourcesDragEnter: fe,
      onSourcesDragLeave: pe,
      onSourcesDragOver: me,
      onSourcesDrop: he,
      onThemeChange: ge,
      optimisticallyDeletedFileIds: _e,
      pendingSourceFiles: A,
      projectId: ve,
      projectFiles: ye,
      projectShortUrl: be,
      projectSaves: xe,
      sourceAttachmentStatus: Se,
      theme: Ce,
    } = e,
    j = ee(),
    we;
  t[0] === n
    ? (we = t[1])
    : ((we = n == null ? void 0 : Le({ action: `edit`, projectCrudStatus: n })),
      (t[0] = n),
      (t[1] = we));
  let M = we,
    Te;
  t[2] === xe
    ? (Te = t[3])
    : ((Te = new Set(xe.map(dt))), (t[2] = xe), (t[3] = Te));
  let Ee = Te,
    N;
  if (
    t[4] !== i ||
    t[5] !== l ||
    t[6] !== Ee ||
    t[7] !== j ||
    t[8] !== _e ||
    t[9] !== ye ||
    t[10] !== xe
  ) {
    let e = Ct(ye, j);
    N = [];
    let n = 0;
    for (let e of l) N.push(vt(e, j, n++));
    for (let e of ye) {
      let t = Et(e);
      if (t != null && _e.has(t)) continue;
      let r = Qe(e);
      if (r == null) {
        N.push(gt(e, j, n++, i));
        continue;
      }
      let a = r.save_id?.trim();
      (!a || !Ee.has(a)) && N.push(bt(e, r, j, n++));
    }
    for (let t of xe) N.push(yt(t, e.get(t.id), j, n++));
    (N.sort(kt),
      (t[4] = i),
      (t[5] = l),
      (t[6] = Ee),
      (t[7] = j),
      (t[8] = _e),
      (t[9] = ye),
      (t[10] = xe),
      (t[11] = N));
  } else N = t[11];
  let De;
  if (t[12] !== j || t[13] !== A || t[14] !== N) {
    let e;
    (t[16] === j
      ? (e = t[17])
      : ((e = (e, t) => ht(e, t, j)), (t[16] = j), (t[17] = e)),
      (De = [...A.map(e), ...N]),
      (t[12] = j),
      (t[13] = A),
      (t[14] = N),
      (t[15] = De));
  } else De = t[15];
  let Oe = De,
    ke;
  t[18] !== o || t[19] !== y || t[20] !== b || t[21] !== Oe
    ? ((ke = o && !b && !y && Oe.some(K)),
      (t[18] = o),
      (t[19] = y),
      (t[20] = b),
      (t[21] = Oe),
      (t[22] = ke))
    : (ke = t[22]);
  let Ae = ke,
    je;
  t[23] !== ve || t[24] !== be
    ? ((je = ft(ve, be)), (t[23] = ve), (t[24] = be), (t[25] = je))
    : (je = t[25]);
  let Me = je,
    Ne;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ne = (0, Z.jsx)(f, {
        children: (0, Z.jsx)(a, {
          title: (0, Z.jsx)(ce, {
            asChild: !0,
            children: (0, Z.jsx)(`span`, {
              children: (0, Z.jsx)(h, {
                id: `chatgptConversations.sidebar.projectSettings.title`,
                defaultMessage: `Project settings`,
                description: `Title for ChatGPT project settings`,
              }),
            }),
          }),
        }),
      })),
      (t[26] = Ne))
    : (Ne = t[26]);
  let P = T == null ? `contents` : `flex min-h-0 flex-col overflow-y-auto`,
    Pe;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Pe = (0, Z.jsx)(h, {
        id: `chatgptConversations.sidebar.projectSettings.projectNameLabel`,
        defaultMessage: `Project name`,
        description: `Label for the ChatGPT project name field`,
      })),
      (t[27] = Pe))
    : (Pe = t[27]);
  let F;
  t[28] === re
    ? (F = t[29])
    : ((F = (0, Z.jsx)(`label`, {
        className: `text-sm text-default`,
        htmlFor: re,
        children: Pe,
      })),
      (t[28] = re),
      (t[29] = F));
  let Ie;
  t[30] !== o ||
  t[31] !== d ||
  t[32] !== C ||
  t[33] !== D ||
  t[34] !== k ||
  t[35] !== ge ||
  t[36] !== Ce
    ? ((Ie = (0, Z.jsx)(et, {
        canEditProject: o,
        emoji: d,
        isSaving: C,
        onEmojiChange: k,
        onThemeChange: ge,
        projectName: D,
        theme: Ce,
      })),
      (t[30] = o),
      (t[31] = d),
      (t[32] = C),
      (t[33] = D),
      (t[34] = k),
      (t[35] = ge),
      (t[36] = Ce),
      (t[37] = Ie))
    : (Ie = t[37]);
  let Re;
  t[38] === j
    ? (Re = t[39])
    : ((Re = j.formatMessage({
        id: `chatgptConversations.sidebar.projectSettings.projectNamePlaceholder`,
        defaultMessage: `Name this project`,
        description: `Placeholder for the ChatGPT project name field`,
      })),
      (t[38] = j),
      (t[39] = Re));
  let ze = _ ? O : void 0,
    Be = _ ? !0 : void 0,
    Ve = !o || C,
    I;
  t[40] !== D ||
  t[41] !== re ||
  t[42] !== ue ||
  t[43] !== Re ||
  t[44] !== ze ||
  t[45] !== Be ||
  t[46] !== Ve
    ? ((I = (0, Z.jsx)(`input`, {
        id: re,
        autoComplete: `off`,
        autoFocus: !0,
        className: `min-w-0 flex-1 bg-transparent text-base text-default placeholder:text-codex-description focus:!outline-none`,
        value: D,
        placeholder: Re,
        "aria-describedby": ze,
        "aria-invalid": Be,
        disabled: Ve,
        onChange: ue,
      })),
      (t[40] = D),
      (t[41] = re),
      (t[42] = ue),
      (t[43] = Re),
      (t[44] = ze),
      (t[45] = Be),
      (t[46] = Ve),
      (t[47] = I))
    : (I = t[47]);
  let L;
  t[48] !== Ie || t[49] !== I
    ? ((L = (0, Z.jsxs)(`div`, {
        className: `flex h-10 items-center gap-2 overflow-hidden rounded-xl border border-default bg-primary-soft pe-3 shadow-sm focus-within:border-ring`,
        children: [Ie, I],
      })),
      (t[48] = Ie),
      (t[49] = I),
      (t[50] = L))
    : (L = t[50]);
  let He;
  t[51] !== _ || t[52] !== x || t[53] !== S || t[54] !== E || t[55] !== O
    ? ((He = _
        ? (0, Z.jsxs)(`p`, {
            id: O,
            className: `text-sm text-danger`,
            children: [
              x
                ? (0, Z.jsx)(h, {
                    id: `chatgptConversations.sidebar.projectSettings.projectNameRequired`,
                    defaultMessage: `Project name is required`,
                    description: `Validation error when a ChatGPT project name is empty`,
                  })
                : null,
              S
                ? (0, Z.jsx)(h, {
                    id: `chatgptConversations.sidebar.projectSettings.projectNameTooLong`,
                    defaultMessage: `Project name cannot be longer than {length} characters`,
                    description: `Validation error when a ChatGPT project name is too long`,
                    values: { length: E },
                  })
                : null,
            ],
          })
        : null),
      (t[51] = _),
      (t[52] = x),
      (t[53] = S),
      (t[54] = E),
      (t[55] = O),
      (t[56] = He))
    : (He = t[56]);
  let We;
  t[57] !== L || t[58] !== He || t[59] !== F
    ? ((We = (0, Z.jsxs)(f, { className: `gap-3`, children: [F, L, He] })),
      (t[57] = L),
      (t[58] = He),
      (t[59] = F),
      (t[60] = We))
    : (We = t[60]);
  let Ge;
  t[61] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ge = (0, Z.jsx)(`h2`, {
        className: `text-base font-semibold`,
        children: (0, Z.jsx)(h, {
          id: `chatgptConversations.sidebar.projectSettings.sourcesTitle`,
          defaultMessage: `Available sources`,
          description: `Section title for ChatGPT project sources`,
        }),
      })),
      (t[61] = Ge))
    : (Ge = t[61]);
  let Ke = M == null,
    R;
  t[62] === M
    ? (R = t[63])
    : ((R = M ? (0, Z.jsx)(h, { ...M }) : null), (t[62] = M), (t[63] = R));
  let qe;
  t[64] === j
    ? (qe = t[65])
    : ((qe = j.formatMessage({
        id: `chatgptConversations.sidebar.projectSettings.addSourceAccessibleLabel`,
        defaultMessage: `Add source`,
        description: `Accessible label for adding a source to a ChatGPT project`,
      })),
      (t[64] = j),
      (t[65] = qe));
  let Je = !r,
    Ye,
    Xe;
  t[66] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ye = (0, Z.jsx)(Fe, { className: `icon-sm` })),
      (Xe = (0, Z.jsx)(h, {
        id: `chatgptConversations.sidebar.projectSettings.addSource`,
        defaultMessage: `Add`,
        description: `Button label for adding a source to a ChatGPT project`,
      })),
      (t[66] = Ye),
      (t[67] = Xe))
    : ((Ye = t[66]), (Xe = t[67]));
  let z;
  t[68] !== v || t[69] !== ie || t[70] !== qe || t[71] !== Je
    ? ((z = (0, Z.jsx)(`span`, {
        children: (0, Z.jsxs)(m, {
          "aria-label": qe,
          color: `ghostActive`,
          disabled: Je,
          loading: v,
          onClick: ie,
          size: `toolbar`,
          type: `button`,
          children: [Ye, Xe],
        }),
      })),
      (t[68] = v),
      (t[69] = ie),
      (t[70] = qe),
      (t[71] = Je),
      (t[72] = z))
    : (z = t[72]);
  let Ze;
  t[73] !== Ke || t[74] !== R || t[75] !== z
    ? ((Ze = (0, Z.jsxs)(`div`, {
        className: `flex items-center justify-between gap-3`,
        children: [
          Ge,
          (0, Z.jsx)(ne, { disabled: Ke, tooltipContent: R, children: z }),
        ],
      })),
      (t[73] = Ke),
      (t[74] = R),
      (t[75] = z),
      (t[76] = Ze))
    : (Ze = t[76]);
  let $e;
  t[77] !== Me || t[78] !== Ae
    ? (($e = Ae
        ? (0, Z.jsx)(`p`, {
            className: `text-sm text-codex-description`,
            children: (0, Z.jsx)(h, {
              id: `chatgptConversations.sidebar.projectSettings.nonFileSourcesBrowserHint`,
              defaultMessage: `Some sources are not editable in the ChatGPT Desktop app. Use <chatGPTWebLink>ChatGPT web</chatGPTWebLink> to make edits.`,
              description: `Helper text shown below ChatGPT project sources when some sources must be edited in ChatGPT.`,
              values: {
                chatGPTWebLink: (e) =>
                  (0, Z.jsx)(
                    `a`,
                    {
                      className: `cursor-interaction text-info underline underline-offset-2`,
                      href: Me,
                      rel: `noreferrer`,
                      target: `_blank`,
                      onClick: (e) => {
                        Ue({
                          event: e,
                          href: Me,
                          initiator: `open_in_browser_bridge`,
                          openTarget: `external-browser`,
                        });
                      },
                      children: e,
                    },
                    `chatgpt-web-link`,
                  ),
              },
            }),
          })
        : null),
      (t[77] = Me),
      (t[78] = Ae),
      (t[79] = $e))
    : ($e = t[79]);
  let tt = !r,
    B;
  t[80] !== g || t[81] !== le || t[82] !== tt
    ? ((B = (0, Z.jsx)(`input`, {
        ref: g,
        disabled: tt,
        hidden: !0,
        multiple: !0,
        onChange: le,
        tabIndex: -1,
        type: `file`,
      })),
      (t[80] = g),
      (t[81] = le),
      (t[82] = tt),
      (t[83] = B))
    : (B = t[83]);
  let V;
  t[84] !== r ||
  t[85] !== y ||
  t[86] !== b ||
  t[87] !== ie ||
  t[88] !== se ||
  t[89] !== de ||
  t[90] !== ve ||
  t[91] !== Oe
    ? ((V = (0, Z.jsx)(pt, {
        canAddSources: r,
        isError: y,
        isLoading: b,
        onAddSourceClick: ie,
        onDeleteFileSource: se,
        onOpenSavedResponse: de,
        projectId: ve,
        rows: Oe,
      })),
      (t[84] = r),
      (t[85] = y),
      (t[86] = b),
      (t[87] = ie),
      (t[88] = se),
      (t[89] = de),
      (t[90] = ve),
      (t[91] = Oe),
      (t[92] = V))
    : (V = t[92]);
  let H;
  t[93] === te
    ? (H = t[94])
    : ((H = te
        ? (0, Z.jsx)(`div`, {
            className: `pointer-events-none absolute inset-0 z-10 rounded-lg border border-dashed border-ring bg-codex-drop-overlay/80`,
          })
        : null),
      (t[93] = te),
      (t[94] = H));
  let nt;
  t[95] !== fe ||
  t[96] !== pe ||
  t[97] !== me ||
  t[98] !== he ||
  t[99] !== Se ||
  t[100] !== V ||
  t[101] !== H
    ? ((nt = (0, Z.jsxs)(`div`, {
        className: `relative flex min-h-0 flex-1 flex-col overflow-hidden`,
        onDragEnter: fe,
        onDragLeave: pe,
        onDragOver: me,
        onDrop: he,
        children: [Se, V, H],
      })),
      (t[95] = fe),
      (t[96] = pe),
      (t[97] = me),
      (t[98] = he),
      (t[99] = Se),
      (t[100] = V),
      (t[101] = H),
      (t[102] = nt))
    : (nt = t[102]);
  let rt;
  t[103] !== Ze || t[104] !== $e || t[105] !== B || t[106] !== nt
    ? ((rt = (0, Z.jsxs)(f, {
        className: `min-h-0 flex-1 gap-3 overflow-hidden`,
        children: [Ze, $e, B, nt],
      })),
      (t[103] = Ze),
      (t[104] = $e),
      (t[105] = B),
      (t[106] = nt),
      (t[107] = rt))
    : (rt = t[107]);
  let it;
  t[108] === T
    ? (it = t[109])
    : ((it = T == null ? null : (0, Z.jsx)(f, { children: T })),
      (t[108] = T),
      (t[109] = it));
  let U;
  t[110] === u
    ? (U = t[111])
    : ((U = u
        ? (0, Z.jsx)(f, {
            children: (0, Z.jsx)(`p`, {
              className: `rounded-lg border border-text-danger/20 bg-text-danger/4 px-3 py-2 text-sm text-danger`,
              role: `alert`,
              children: (0, Z.jsx)(h, {
                id: `chatgptConversations.sidebar.projectSettings.saveError`,
                defaultMessage: `Could not save project settings`,
                description: `Error message when saving ChatGPT project settings fails`,
              }),
            }),
          })
        : null),
      (t[110] = u),
      (t[111] = U));
  let at;
  t[112] !== We ||
  t[113] !== rt ||
  t[114] !== it ||
  t[115] !== U ||
  t[116] !== P
    ? ((at = (0, Z.jsxs)(`div`, { className: P, children: [We, rt, it, U] })),
      (t[112] = We),
      (t[113] = rt),
      (t[114] = it),
      (t[115] = U),
      (t[116] = P),
      (t[117] = at))
    : (at = t[117]);
  let ot = !s,
    st,
    ct;
  t[118] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((st = (0, Z.jsx)(p, { "aria-hidden": !1, asset: oe })),
      (ct = (0, Z.jsx)(h, {
        id: `chatgptConversations.sidebar.projectSettings.advanced`,
        defaultMessage: `Advanced`,
        description: `Button label for opening advanced ChatGPT project settings`,
      })),
      (t[118] = st),
      (t[119] = ct))
    : ((st = t[118]), (ct = t[119]));
  let lt;
  t[120] !== ae || t[121] !== ot
    ? ((lt = (0, Z.jsxs)(m, {
        className: `me-auto`,
        color: `secondary`,
        disabled: ot,
        onClick: ae,
        type: `button`,
        children: [st, ct],
      })),
      (t[120] = ae),
      (t[121] = ot),
      (t[122] = lt))
    : (lt = t[122]);
  let W = M == null,
    G;
  t[123] === M
    ? (G = t[124])
    : ((G = M ? (0, Z.jsx)(h, { ...M }) : null), (t[123] = M), (t[124] = G));
  let ut = !c,
    mt;
  t[125] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((mt = (0, Z.jsx)(h, {
        id: `chatgptConversations.sidebar.projectSettings.saveSettings`,
        defaultMessage: `Save`,
        description: `Button label for saving ChatGPT project settings`,
      })),
      (t[125] = mt))
    : (mt = t[125]);
  let q;
  t[126] !== C || t[127] !== ut
    ? ((q = (0, Z.jsx)(`span`, {
        className: `inline-flex`,
        children: (0, Z.jsx)(m, {
          className: `extension:h-token-button-composer extension:px-2 extension:py-0`,
          color: `primary`,
          disabled: ut,
          loading: C,
          size: `medium`,
          type: `submit`,
          children: mt,
        }),
      })),
      (t[126] = C),
      (t[127] = ut),
      (t[128] = q))
    : (q = t[128]);
  let J;
  t[129] !== W || t[130] !== G || t[131] !== q
    ? ((J = (0, Z.jsx)(ne, { disabled: W, tooltipContent: G, children: q })),
      (t[129] = W),
      (t[130] = G),
      (t[131] = q),
      (t[132] = J))
    : (J = t[132]);
  let Y;
  t[133] !== lt || t[134] !== J
    ? ((Y = (0, Z.jsx)(f, {
        children: (0, Z.jsxs)(w, { expandSingleButton: !1, children: [lt, J] }),
      })),
      (t[133] = lt),
      (t[134] = J),
      (t[135] = Y))
    : (Y = t[135]);
  let X;
  return (
    t[136] !== at || t[137] !== Y
      ? ((X = (0, Z.jsxs)(`div`, {
          className: `flex h-full min-h-0 flex-col`,
          children: [Ne, at, Y],
        })),
        (t[136] = at),
        (t[137] = Y),
        (t[138] = X))
      : (X = t[138]),
    X
  );
}
function K(e) {
  return e.sourceKind === `connector`;
}
function dt(e) {
  return e.id;
}
function ft(e, t) {
  let n = new URL(`/g/${t || e}/project`, jt);
  return (n.searchParams.set(`tab`, `sources`), n.toString());
}
function pt(e) {
  let t = (0, At.c)(25),
    {
      canAddSources: n,
      isError: r,
      isLoading: i,
      onAddSourceClick: a,
      onDeleteFileSource: o,
      onOpenSavedResponse: s,
      projectId: c,
      rows: l,
    } = e;
  if (l.length === 0) {
    if (r) {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(mt, {
              children: (0, Z.jsx)(h, {
                id: `chatgptConversations.sidebar.projectSettings.error`,
                defaultMessage: `Could not load sources`,
                description: `Error state for ChatGPT project sources`,
              }),
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    if (i) {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(q, {})), (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    let e = !n,
      o;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((o = (0, Z.jsx)(h, {
          id: `chatgptConversations.sidebar.projectSettings.addFiles`,
          defaultMessage: `Add files for ChatGPT to work with`,
          description: `Text in the empty ChatGPT project source upload area`,
        })),
        (t[2] = o))
      : (o = t[2]);
    let s;
    return (
      t[3] !== a || t[4] !== e
        ? ((s = (0, Z.jsx)(`button`, {
            className: `flex h-[320px] max-h-full w-full cursor-interaction items-center justify-center rounded-2xl border border-dashed border-default px-6 text-center text-base text-codex-description outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed`,
            disabled: e,
            onClick: a,
            type: `button`,
            children: o,
          })),
          (t[3] = a),
          (t[4] = e),
          (t[5] = s))
        : (s = t[5]),
      s
    );
  }
  let u;
  t[6] === i
    ? (u = t[7])
    : ((u = i ? (0, Z.jsx)(q, {}) : null), (t[6] = i), (t[7] = u));
  let d;
  t[8] === r
    ? (d = t[9])
    : ((d = r
        ? (0, Z.jsx)(mt, {
            children: (0, Z.jsx)(h, {
              id: `chatgptConversations.sidebar.projectSettings.partialError`,
              defaultMessage: `Some sources could not load`,
              description: `Partial error state for ChatGPT project sources`,
            }),
          })
        : null),
      (t[8] = r),
      (t[9] = d));
  let f;
  if (t[10] !== o || t[11] !== s || t[12] !== c || t[13] !== l) {
    let e;
    (t[15] !== o || t[16] !== s || t[17] !== c
      ? ((e = (e) =>
          (0, Z.jsx)(
            J,
            {
              onDeleteFileSource: o,
              onOpenSavedResponse: s,
              projectId: c,
              row: e,
            },
            e.id,
          )),
        (t[15] = o),
        (t[16] = s),
        (t[17] = c),
        (t[18] = e))
      : (e = t[18]),
      (f = l.map(e)),
      (t[10] = o),
      (t[11] = s),
      (t[12] = c),
      (t[13] = l),
      (t[14] = f));
  } else f = t[14];
  let p;
  t[19] === f
    ? (p = t[20])
    : ((p = (0, Z.jsx)(`ul`, {
        className: `vertical-scroll-fade-mask flex max-h-[320px] min-h-0 flex-col overflow-x-hidden overflow-y-auto rounded-lg border border-border/60`,
        children: f,
      })),
      (t[19] = f),
      (t[20] = p));
  let m;
  return (
    t[21] !== u || t[22] !== d || t[23] !== p
      ? ((m = (0, Z.jsxs)(`div`, {
          className: `flex min-h-0 flex-col gap-2`,
          children: [u, d, p],
        })),
        (t[21] = u),
        (t[22] = d),
        (t[23] = p),
        (t[24] = m))
      : (m = t[24]),
    m
  );
}
function mt(e) {
  let t = (0, At.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Z.jsx)(`div`, {
          className: `rounded-lg border border-border/60 px-3 py-2 text-base text-codex-description`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function q() {
  let e = (0, At.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Z.jsx)(mt, {
          children: (0, Z.jsx)(h, {
            id: `chatgptConversations.sidebar.projectSettings.loading`,
            defaultMessage: `Loading sources…`,
            description: `Loading state for ChatGPT project sources`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function J(e) {
  let t = (0, At.c)(27),
    { onDeleteFileSource: n, onOpenSavedResponse: r, projectId: i, row: a } = e,
    o = ee(),
    { deleteFileId: s } = a,
    c;
  t[0] === a.title
    ? (c = t[1])
    : ((c = (0, Z.jsx)(`span`, {
        className: `truncate text-base text-default`,
        children: a.title,
      })),
      (t[0] = a.title),
      (t[1] = c));
  let l;
  t[2] !== i ||
  t[3] !== a.description ||
  t[4] !== a.saveMetadata ||
  t[5] !== a.sortTimestamp
    ? ((l =
        a.saveMetadata == null
          ? a.description
          : (0, Z.jsx)(nt, {
              metadata: a.saveMetadata,
              projectId: i,
              timestamp: a.sortTimestamp,
            })),
      (t[2] = i),
      (t[3] = a.description),
      (t[4] = a.saveMetadata),
      (t[5] = a.sortTimestamp),
      (t[6] = l))
    : (l = t[6]);
  let u;
  t[7] === l
    ? (u = t[8])
    : ((u = (0, Z.jsx)(`span`, {
        className: `truncate text-sm text-codex-description`,
        children: l,
      })),
      (t[7] = l),
      (t[8] = u));
  let d;
  t[9] !== c || t[10] !== u
    ? ((d = (0, Z.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 flex-col gap-0.5`,
        children: [c, u],
      })),
      (t[9] = c),
      (t[10] = u),
      (t[11] = d))
    : (d = t[11]);
  let f;
  t[12] !== r || t[13] !== i || t[14] !== a.saveMetadata || t[15] !== a.title
    ? ((f =
        a.saveMetadata == null
          ? null
          : (0, Z.jsx)(tt, {
              metadata: a.saveMetadata,
              onOpenOriginal: r,
              projectId: i,
              title: a.title,
            })),
      (t[12] = r),
      (t[13] = i),
      (t[14] = a.saveMetadata),
      (t[15] = a.title),
      (t[16] = f))
    : (f = t[16]);
  let p;
  t[17] !== s || t[18] !== o || t[19] !== n || t[20] !== a.title
    ? ((p =
        s == null
          ? null
          : (0, Z.jsx)(m, {
              "aria-label": o.formatMessage(
                {
                  id: `chatgptConversations.sidebar.projectSettings.deleteSource`,
                  defaultMessage: `Delete {sourceTitle}`,
                  description: `Accessible label for deleting a ChatGPT project source`,
                },
                { sourceTitle: a.title },
              ),
              className: `shrink-0`,
              color: `ghost`,
              onClick: () => n(s),
              size: `icon`,
              uniform: !0,
              children: (0, Z.jsx)(R, { className: `icon-sm` }),
            })),
      (t[17] = s),
      (t[18] = o),
      (t[19] = n),
      (t[20] = a.title),
      (t[21] = p))
    : (p = t[21]);
  let h;
  return (
    t[22] !== a.icon || t[23] !== d || t[24] !== f || t[25] !== p
      ? ((h = (0, Z.jsxs)(`li`, {
          className: `relative flex min-w-0 items-center gap-3 border-b border-border/60 px-3 py-3 last:border-b-0`,
          children: [a.icon, d, f, p],
        })),
        (t[22] = a.icon),
        (t[23] = d),
        (t[24] = f),
        (t[25] = p),
        (t[26] = h))
      : (h = t[26]),
    h
  );
}
function Y(e) {
  return e.formatMessage({
    id: `chatgptConversations.sidebar.projectSettings.fileSourceFallback`,
    defaultMessage: `File source`,
    description: `Fallback label for a ChatGPT project file source`,
  });
}
function X(e) {
  return e.formatMessage({
    id: `chatgptConversations.sidebar.projectSettings.saveSource`,
    defaultMessage: `Project save`,
    description: `Source type label for a ChatGPT project save`,
  });
}
function ht(e, t, n) {
  return {
    description: n.formatMessage(Xe.file),
    icon: (0, Z.jsx)(`span`, {
      "aria-label": n.formatMessage({
        id: `chatgptConversations.sidebar.projectSettings.uploadingFile`,
        defaultMessage: `Uploading file…`,
        description: `Accessible status label for a pending ChatGPT project file upload`,
      }),
      role: `status`,
      children: (0, Z.jsx)(r, { className: Q }),
    }),
    id: `pending-file:${e.name}:${e.size}:${e.lastModified}:${t}`,
    sourceKind: `file`,
    sortIndex: t,
    sortTimestamp: 2 ** 53 - 1,
    title: e.name.trim() || Y(n),
  };
}
function gt(e, t, n, r) {
  let i = Et(e),
    a = Tt(e, t);
  return {
    deleteFileId: r && !_t(e) ? (i ?? void 0) : void 0,
    description: t.formatMessage(Xe.file),
    icon: (0, Z.jsx)(pe, { className: Q }),
    id: `file:${i ?? a}`,
    sourceKind: `file`,
    sortIndex: n,
    sortTimestamp: Dt(e),
    title: a,
  };
}
function _t(e) {
  return `metadata` in e && Mt.safeParse(e.metadata).success;
}
function vt(e, t, n) {
  let r = t.formatMessage(Xe[e.scope_type]),
    i = e.scope_type === `slack_channel` ? void 0 : St(e, t);
  return {
    description:
      i == null
        ? r
        : (0, Z.jsx)(h, {
            id: `chatgptConversations.sidebar.projectSettings.connectorSourceWithStatus`,
            defaultMessage: `{sourceType} - {status}`,
            description: `Source type and sync status for a ChatGPT project connector source`,
            values: { sourceType: r, status: i },
          }),
    icon: xt(e),
    id: `connector:${e.scope_id}`,
    sourceKind: `connector`,
    sortIndex: n,
    sortTimestamp: z(e.created_at),
    title:
      e.display_name?.trim() ||
      e.canonical_handle?.trim() ||
      e.original_url?.trim() ||
      t.formatMessage({
        id: `chatgptConversations.sidebar.projectSettings.connectorSourceFallback`,
        defaultMessage: `Connector source`,
        description: `Fallback label for a ChatGPT project connector source`,
      }),
  };
}
function yt(e, t, n, r) {
  let i = Ot(e),
    a = {
      ...t?.metadata,
      save_id: e.id,
      conversation_id: e.conversation_id,
      message_id: e.message_id,
      creator_id: e.owner_id,
      title: e.title,
    };
  return {
    description: X(n),
    icon: (0, Z.jsx)(ze, { className: Q }),
    id: `save:${e.id}`,
    sourceKind: `save`,
    sortIndex: r,
    sortTimestamp: i || t?.sortTimestamp || 0,
    saveMetadata: a,
    title:
      wt(a, n) ??
      t?.title ??
      n.formatMessage({
        id: `chatgptConversations.sidebar.projectSettings.saveSourceFallback`,
        defaultMessage: `Saved response`,
        description: `Fallback row title for a ChatGPT project save when no generated title is available.`,
      }),
  };
}
function bt(e, t, n, r) {
  let i = t.save_id?.trim();
  return {
    description: X(n),
    icon: (0, Z.jsx)(ze, { className: Q }),
    id: `save-file:${i || e.file_id || e.id}`,
    sourceKind: `save`,
    sortIndex: r,
    sortTimestamp: Dt(e),
    saveMetadata: t,
    title: wt(t, n) ?? Tt(e, n),
  };
}
function xt(e) {
  return e.connector_type === `slack`
    ? (0, Z.jsx)(y, { className: `icon-sm shrink-0` })
    : e.connector_type === `linear`
      ? (0, Z.jsx)(u, { className: Q })
      : e.connector_type === `google_drive`
        ? (0, Z.jsx)(l, { className: Q })
        : (0, Z.jsx)(Ce, { className: Q });
}
function St(e, t) {
  switch (e.last_sync_status) {
    case `completed`:
      return t.formatMessage({
        id: `chatgptConversations.sidebar.projectSettings.connectorStatusCompleted`,
        defaultMessage: `Synced`,
        description: `Status label for a synced ChatGPT project connector source`,
      });
    case `failed`:
      return t.formatMessage({
        id: `chatgptConversations.sidebar.projectSettings.connectorStatusFailed`,
        defaultMessage: `Sync failed`,
        description: `Status label for a failed ChatGPT project connector source`,
      });
    case `not_synced`:
      return t.formatMessage({
        id: `chatgptConversations.sidebar.projectSettings.connectorStatusNotSynced`,
        defaultMessage: `Not synced`,
        description: `Status label for an unsynced ChatGPT project connector source`,
      });
    case `running`:
      return t.formatMessage({
        id: `chatgptConversations.sidebar.projectSettings.connectorStatusRunning`,
        defaultMessage: `Syncing`,
        description: `Status label for a syncing ChatGPT project connector source`,
      });
    case null:
    case void 0:
      return;
  }
}
function Ct(e, t) {
  let n = new Map();
  for (let r of e) {
    let e = Qe(r);
    if (e == null) continue;
    let i = e.save_id?.trim();
    i && n.set(i, { metadata: e, sortTimestamp: Dt(r), title: Tt(r, t) });
  }
  return n;
}
function wt(e, t) {
  let n = e.title,
    r = n?.trim();
  if (r) return r;
  if (n != null) return null;
  let i = e.conversation_title?.trim();
  return i
    ? t.formatMessage(
        {
          id: `chatgptConversations.sidebar.projectSettings.saveSourceFromConversationTitle`,
          defaultMessage: `Response: {conversationTitle}`,
          description: `File-row title shown when rendering a saved response and backend metadata includes a conversation title.`,
        },
        { conversationTitle: i },
      )
    : null;
}
function Tt(e, t) {
  return `name` in e && typeof e.name == `string` && e.name.trim()
    ? e.name.trim()
    : (e.file_id ?? e.id ?? Y(t));
}
function Et(e) {
  return e.file_id ?? e.id ?? null;
}
function Dt(e) {
  let t = `created_at` in e ? e.created_at : void 0,
    n = `last_modified` in e ? e.last_modified : void 0;
  return z(t ?? n);
}
function Ot(e) {
  return z(e.created_at ?? e.create_time ?? e.update_time);
}
function kt(e, t) {
  return e.sortTimestamp === t.sortTimestamp
    ? e.sortIndex - t.sortIndex
    : t.sortTimestamp - e.sortTimestamp;
}
var At, Z, jt, Q, Mt;
function Nt() {
  return (Nt = e(() => {
    ((At = he()),
      de(),
      g(),
      ve(),
      _(),
      _e(),
      D(),
      Ie(),
      b(),
      c(),
      v(),
      Oe(),
      ge(),
      T(),
      me(),
      Ve(),
      Ae(),
      be(),
      Ke(),
      L(),
      $e(),
      Ze(),
      H(),
      B(),
      (Z = k()),
      (jt = `https://chatgpt.com`),
      (Q = `icon-sm shrink-0 text-codex-description`),
      (Mt = x({ project_save: x({}).loose() }).loose()));
  }))();
}
function Pt(e) {
  let r = (0, Rt.c)(123),
    { onOpenChange: a, project: o, projectCrudStatus: s } = e,
    c = fe(i),
    l = ye(it),
    u = ee(),
    d = ie(),
    f = (0, $.useRef)(null),
    p = t(),
    m = (0, $.useId)(),
    h = (0, $.useId)(),
    g = (0, $.useId)(),
    [_, v] = (0, $.useState)(`main`),
    [y, b] = (0, $.useState)(!1),
    [x, S] = (0, $.useState)(``),
    w = o.gizmo.id,
    ne = o.gizmo.display.emoji ?? null,
    T = o.gizmo.display.name,
    D = o.gizmo.display.theme ?? null,
    ae = o.gizmo.instructions ?? null,
    oe = `memory_scope` in o.gizmo ? o.gizmo.memory_scope : void 0,
    ce = _ === `advanced` && (ae == null || oe == null),
    k,
    le;
  r[0] === w
    ? ((k = r[1]), (le = r[2]))
    : ((k = [`chatgpt-project-details`, w]),
      (le = () =>
        n.safeGet(`/gizmos/{gizmo_id_or_short_url}`, {
          parameters: { path: { gizmo_id_or_short_url: w } },
        })),
      (r[0] = w),
      (r[1] = k),
      (r[2] = le));
  let ue;
  r[3] !== ce || r[4] !== k || r[5] !== le
    ? ((ue = {
        queryKey: k,
        queryFn: le,
        enabled: ce,
        staleTime: te.ONE_MINUTE,
      }),
      (r[3] = ce),
      (r[4] = k),
      (r[5] = le),
      (r[6] = ue))
    : (ue = r[6]);
  let de = se(ue),
    pe = ae ?? de.data?.gizmo.instructions ?? ``,
    me;
  r[7] === pe
    ? (me = r[8])
    : ((me = pe.slice(0, Vt)), (r[7] = pe), (r[8] = me));
  let he = me,
    [ge, _e] = (0, $.useState)(ne),
    [A, ve] = (0, $.useState)(T),
    [be, xe] = (0, $.useState)(D),
    [Ce, j] = (0, $.useState)(null),
    [Te, Oe] = (0, $.useState)(!1),
    [ke, Ae] = (0, $.useState)(0),
    P = Te || ke > 0,
    [Pe, Fe] = (0, $.useState)(!1),
    F;
  r[9] === A ? (F = r[10]) : ((F = A.trim()), (r[9] = A), (r[10] = F));
  let Ie = F,
    Le = Ie.length === 0,
    Re = Ie.length > 50,
    ze = Le || Re,
    Be = o.gizmo.current_user_permission?.can_write,
    Ve;
  r[11] !== s || r[12] !== Be
    ? ((Ve = Ee(Be, s)), (r[11] = s), (r[12] = Be), (r[13] = Ve))
    : (Ve = r[13]);
  let I = Ve,
    L = I,
    Ue;
  r[14] === T ? (Ue = r[15]) : ((Ue = T.trim()), (r[14] = T), (r[15] = Ue));
  let We = Ie !== Ue,
    Ke = ge !== ne || be !== D,
    R = Ce ?? he,
    Ye = R !== he,
    Xe = ae == null && de.isPending,
    z = ae == null && de.isError,
    Ze =
      oe ??
      (de.data != null && `memory_scope` in de.data.gizmo
        ? de.data.gizmo.memory_scope
        : void 0),
    Qe,
    $e;
  r[16] !== Ze || r[17] !== o.gizmo.gizmo_snorlax_type
    ? ((Qe = Ze == null ? null : Ne(Ze)),
      ($e = Qe == null ? null : He(Qe, o.gizmo.gizmo_snorlax_type)),
      (r[16] = Ze),
      (r[17] = o.gizmo.gizmo_snorlax_type),
      (r[18] = Qe),
      (r[19] = $e))
    : ((Qe = r[18]), ($e = r[19]));
  let et = $e,
    tt;
  r[20] === o ? (tt = r[21]) : ((tt = Lt(o)), (r[20] = o), (r[21] = tt));
  let B = tt,
    V,
    H;
  r[22] === w
    ? ((V = r[23]), (H = r[24]))
    : ((V = [`chatgpt-project-connector-scopes`, w]),
      (H = () =>
        n.safeGet(`/projects/{project_id}/connector_scopes`, {
          parameters: {
            path: { project_id: w },
            query: { cursor: null, limit: Bt },
          },
        })),
      (r[22] = w),
      (r[23] = V),
      (r[24] = H));
  let nt;
  r[25] !== B || r[26] !== V || r[27] !== H
    ? ((nt = { queryKey: V, queryFn: H, enabled: B, staleTime: te.ONE_MINUTE }),
      (r[25] = B),
      (r[26] = V),
      (r[27] = H),
      (r[28] = nt))
    : (nt = r[28]);
  let U = se(nt),
    { data: at, isLoading: ct, isError: lt } = re(qe, w),
    W = ye(Je),
    G;
  r[29] === w
    ? (G = r[30])
    : ((G = { projectId: w }), (r[29] = w), (r[30] = G));
  let K = De(G),
    dt;
  r[31] === w
    ? (dt = r[32])
    : ((dt = { projectId: w }), (r[31] = w), (r[32] = dt));
  let ft = je(dt),
    pt = (B && U.isPending) || ct || W === `loading`,
    mt = (B && U.isError) || lt || W === `unavailable`,
    q = L && !K.isPending,
    J = I && !P && !ze && (We || Ke || Ye),
    Y;
  r[33] !== p || r[34] !== c
    ? ((Y = (e, t, n) => {
        let r = Se(e)?.trim() || n;
        (c.get(E).danger(t, {
          errorAnalytics: {
            toastId: `chatgptProjectSettingsDialog.showProjectSourceError`,
          },
          description: r,
        }),
          p() && S(`${t}: ${r}`));
      }),
      (r[33] = p),
      (r[34] = c),
      (r[35] = Y))
    : (Y = r[35]);
  let X = Y,
    ht;
  r[36] !== K || r[37] !== L || r[38] !== u || r[39] !== X
    ? ((ht = (e) => {
        e.length !== 0 &&
          L &&
          !K.isPending &&
          (S(``),
          K.mutateAsync(e).catch((e) => {
            let { title: t, description: n } = Ge(e, u);
            X(e, t, n);
          }));
      }),
      (r[36] = K),
      (r[37] = L),
      (r[38] = u),
      (r[39] = X),
      (r[40] = ht))
    : (ht = r[40]);
  let gt = ht,
    _t;
  r[41] !== ft || r[42] !== u || r[43] !== X
    ? ((_t = (e) => {
        (S(``),
          ft.mutateAsync(e).catch((e) => {
            X(
              e,
              u.formatMessage({
                id: `chatgptConversations.sidebar.projectSettings.deleteSourceError`,
                defaultMessage: `Could not delete source`,
                description: `Error state for deleting a source from a ChatGPT project`,
              }),
              u.formatMessage({
                id: `chatgptConversations.sidebar.projectSettings.deleteSourceErrorDescription`,
                defaultMessage: `Try again`,
                description: `Fallback toast description when deleting a source from a ChatGPT project fails without a user-facing server message`,
              }),
            );
          }));
      }),
      (r[41] = ft),
      (r[42] = u),
      (r[43] = X),
      (r[44] = _t))
    : (_t = r[44]);
  let vt = _t,
    yt;
  r[45] === gt
    ? (yt = r[46])
    : ((yt = (e) => {
        let t = Array.from(e.currentTarget.files ?? []);
        ((e.currentTarget.value = ``), gt(t));
      }),
      (r[45] = gt),
      (r[46] = yt));
  let bt = yt,
    xt;
  r[47] === q
    ? (xt = r[48])
    : ((xt = (e) => {
        Me(e.dataTransfer) && (It(e, q), q && b(!0));
      }),
      (r[47] = q),
      (r[48] = xt));
  let St = xt,
    Ct;
  r[49] === q
    ? (Ct = r[50])
    : ((Ct = (e) => {
        Me(e.dataTransfer) && (It(e, q), q && b(!0));
      }),
      (r[49] = q),
      (r[50] = Ct));
  let wt = Ct,
    Tt;
  r[51] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Tt = (e) => {
        (e.relatedTarget instanceof Node &&
          e.currentTarget.contains(e.relatedTarget)) ||
          b(!1);
      }),
      (r[51] = Tt))
    : (Tt = r[51]);
  let Et = Tt,
    Dt;
  r[52] !== gt || r[53] !== q
    ? ((Dt = (e) => {
        Me(e.dataTransfer) && (It(e, q), b(!1), q && gt(N(e.dataTransfer)));
      }),
      (r[52] = gt),
      (r[53] = q),
      (r[54] = Dt))
    : (Dt = r[54]);
  let Ot = Dt,
    kt;
  r[55] !== ge ||
  r[56] !== R ||
  r[57] !== Ye ||
  r[58] !== A ||
  r[59] !== a ||
  r[60] !== o ||
  r[61] !== d ||
  r[62] !== c ||
  r[63] !== be
    ? ((kt = async () => {
        (Fe(!1), Oe(!0));
        try {
          (await we({
            scope: c,
            emoji: ge,
            instructions: Ye ? R : null,
            name: A,
            project: o,
            queryClient: d,
            theme: be,
          }),
            Oe(!1),
            a(!1));
        } catch {
          (Fe(!0), Oe(!1));
        }
      }),
      (r[55] = ge),
      (r[56] = R),
      (r[57] = Ye),
      (r[58] = A),
      (r[59] = a),
      (r[60] = o),
      (r[61] = d),
      (r[62] = c),
      (r[63] = be),
      (r[64] = kt))
    : (kt = r[64]);
  let At = kt,
    Z;
  r[65] !== J || r[66] !== At || r[67] !== _
    ? ((Z = (e) => {
        (e.preventDefault(), _ !== `advanced` && J && At());
      }),
      (r[65] = J),
      (r[66] = At),
      (r[67] = _),
      (r[68] = Z))
    : (Z = r[68]);
  let jt = Z,
    Q;
  r[69] !== P || r[70] !== a
    ? ((Q = (e) => {
        (e || !P) && a(e);
      }),
      (r[69] = P),
      (r[70] = a),
      (r[71] = Q))
    : (Q = r[71]);
  let Mt = Q,
    Nt;
  r[72] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Nt = { "aria-describedby": void 0 }), (r[72] = Nt))
    : (Nt = r[72]);
  let Pt;
  r[73] === x
    ? (Pt = r[74])
    : ((Pt = (0, zt.jsx)(`span`, {
        "aria-atomic": `true`,
        "aria-live": `assertive`,
        className: `sr-only`,
        children: x,
      })),
      (r[73] = x),
      (r[74] = Pt));
  let Ht;
  r[75] !== K ||
  r[76] !== L ||
  r[77] !== I ||
  r[78] !== B ||
  r[79] !== J ||
  r[80] !== U ||
  r[81] !== vt ||
  r[82] !== ft.optimisticallyDeletedFileIds ||
  r[83] !== z ||
  r[84] !== Pe ||
  r[85] !== ge ||
  r[86] !== bt ||
  r[87] !== St ||
  r[88] !== wt ||
  r[89] !== Ot ||
  r[90] !== ze ||
  r[91] !== R ||
  r[92] !== g ||
  r[93] !== P ||
  r[94] !== mt ||
  r[95] !== pt ||
  r[96] !== Xe ||
  r[97] !== Le ||
  r[98] !== Re ||
  r[99] !== Te ||
  r[100] !== y ||
  r[101] !== et ||
  r[102] !== l ||
  r[103] !== Qe ||
  r[104] !== A ||
  r[105] !== h ||
  r[106] !== m ||
  r[107] !== a ||
  r[108] !== T ||
  r[109] !== o ||
  r[110] !== s ||
  r[111] !== w ||
  r[112] !== at ||
  r[113] !== _ ||
  r[114] !== be
    ? ((Ht =
        _ === `advanced`
          ? (0, zt.jsx)(st, {
              canEditProject: I,
              didLoadInstructionsFail: z,
              instructions: R,
              instructionsInputId: g,
              isLoadingInstructions: Xe,
              isSaving: P,
              libraryAccess: et,
              memoryAccess: Qe,
              maxInstructionsLength: Vt,
              onBack: () => {
                v(`main`);
              },
              onInstructionsChange: (e) => {
                (j(e), Fe(!1));
              },
            })
          : (0, zt.jsx)(ut, {
              canAddSources: L,
              canDeleteFileSources: L,
              canEditProject: I,
              canOpenAdvanced: !ze && !P,
              canSave: J,
              connectorScopes: B ? (U.data?.items ?? []) : [],
              didSaveFail: Pe,
              editDisabledStatus: I ? void 0 : s,
              emoji: ge,
              fileInputRef: f,
              hasNameError: ze,
              isAddingSources: K.isPending,
              isError: mt,
              isLoading: pt,
              isNameEmpty: Le,
              isNameTooLong: Re,
              isSaving: P,
              isSourceDragActive: y,
              localFolders:
                l && I && M(o)
                  ? (0, zt.jsx)(ot, {
                      disabled: Te,
                      onSavingChange: (e) => {
                        Ae((t) => t + (e ? 1 : -1));
                      },
                      projectId: w,
                      projectName: T,
                    })
                  : null,
              maxNameLength: 50,
              name: A,
              nameErrorId: h,
              nameInputId: m,
              optimisticallyDeletedFileIds: ft.optimisticallyDeletedFileIds,
              pendingSourceFiles: K.pendingUploads.flatMap(Ft),
              projectId: w,
              projectFiles: o.files ?? [],
              projectShortUrl: o.gizmo.short_url,
              projectSaves: at ?? [],
              sourceAttachmentStatus: (0, zt.jsx)(rt, {
                attachments: K.attachments,
                canRetry: L,
                onRetry: (e) => {
                  L && K.retryAttachment(e);
                },
              }),
              theme: be,
              onAddSourceClick: () => f.current?.click(),
              onAdvanced: () => {
                v(`advanced`);
              },
              onDeleteFileSource: vt,
              onEmojiChange: (e) => {
                (_e(e), Fe(!1));
              },
              onFileInputChange: bt,
              onNameChange: (e) => {
                (ve(e.target.value), Fe(!1));
              },
              onOpenSavedResponse: () => a(!1),
              onSourcesDragEnter: St,
              onSourcesDragLeave: Et,
              onSourcesDragOver: wt,
              onSourcesDrop: Ot,
              onThemeChange: (e) => {
                (xe(e), Fe(!1));
              },
            })),
      (r[75] = K),
      (r[76] = L),
      (r[77] = I),
      (r[78] = B),
      (r[79] = J),
      (r[80] = U),
      (r[81] = vt),
      (r[82] = ft.optimisticallyDeletedFileIds),
      (r[83] = z),
      (r[84] = Pe),
      (r[85] = ge),
      (r[86] = bt),
      (r[87] = St),
      (r[88] = wt),
      (r[89] = Ot),
      (r[90] = ze),
      (r[91] = R),
      (r[92] = g),
      (r[93] = P),
      (r[94] = mt),
      (r[95] = pt),
      (r[96] = Xe),
      (r[97] = Le),
      (r[98] = Re),
      (r[99] = Te),
      (r[100] = y),
      (r[101] = et),
      (r[102] = l),
      (r[103] = Qe),
      (r[104] = A),
      (r[105] = h),
      (r[106] = m),
      (r[107] = a),
      (r[108] = T),
      (r[109] = o),
      (r[110] = s),
      (r[111] = w),
      (r[112] = at),
      (r[113] = _),
      (r[114] = be),
      (r[115] = Ht))
    : (Ht = r[115]);
  let Ut;
  r[116] !== jt || r[117] !== Pt || r[118] !== Ht
    ? ((Ut = (0, zt.jsxs)(C, {
        as: `form`,
        className: `max-h-[calc(100vh-6rem)] min-h-0 gap-4 overflow-hidden`,
        onSubmit: jt,
        children: [Pt, Ht],
      })),
      (r[116] = jt),
      (r[117] = Pt),
      (r[118] = Ht),
      (r[119] = Ut))
    : (Ut = r[119]);
  let Wt;
  return (
    r[120] !== Mt || r[121] !== Ut
      ? ((Wt = (0, zt.jsx)(O, {
          open: !0,
          contentProps: Nt,
          onOpenChange: Mt,
          size: `default`,
          children: Ut,
        })),
        (r[120] = Mt),
        (r[121] = Ut),
        (r[122] = Wt))
      : (Wt = r[122]),
    Wt
  );
}
function Ft(e) {
  return e.variables ?? [];
}
function It(e, t) {
  (e.preventDefault(),
    e.stopPropagation(),
    (e.dataTransfer.dropEffect = t ? `copy` : `none`));
}
function Lt(e) {
  return e.gizmo.gizmo_snorlax_type == null;
}
var Rt, $, zt, Bt, Vt;
function Ht() {
  return (Ht = e(() => {
    ((Rt = he()),
      A(),
      ue(),
      le(),
      ($ = ae()),
      g(),
      s(),
      P(),
      _e(),
      D(),
      S(),
      d(),
      o(),
      xe(),
      Be(),
      Re(),
      F(),
      ke(),
      j(),
      G(),
      Nt(),
      V(),
      Ye(),
      at(),
      U(),
      (zt = k()),
      (Bt = 100),
      (Vt = 8e3));
  }))();
}
Ht();
export { Pt as ChatGptProjectSettingsDialog };
//# sourceMappingURL=chatgpt-project-settings-dialog-2bb224f8ffd3.js.map
