import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $5t as t,
  $Mt as n,
  Bg as r,
  Bvt as i,
  Cen as a,
  Dqt as o,
  EAt as s,
  Ey as c,
  FE as l,
  Fy as u,
  G4 as d,
  GJt as f,
  Gjt as p,
  Gvt as m,
  Gx as h,
  Hcn as g,
  Hdn as _,
  Hy as v,
  IE as y,
  KJt as b,
  KNt as ee,
  ME as x,
  Mw as S,
  N4 as C,
  Nin as w,
  Ny as T,
  OAt as E,
  Oin as D,
  PE as O,
  QMt as k,
  RSt as A,
  Rdn as j,
  Rin as te,
  Ry as M,
  S0t as N,
  SAt as ne,
  Sdn as P,
  Sen as F,
  Ty as I,
  Ucn as L,
  Ux as R,
  Uy as re,
  V0t as z,
  Wjt as B,
  Y5t as V,
  Y7t as H,
  _7t as ie,
  _B as ae,
  _E as oe,
  aat as se,
  b7t as ce,
  cC as le,
  cE as ue,
  cfn as U,
  d7t as de,
  eln as W,
  f1 as fe,
  f7t as G,
  fXt as K,
  hE as pe,
  i7t as me,
  iat as q,
  ikt as J,
  k7t as Y,
  lE as he,
  m1 as ge,
  m7t as _e,
  mkt as ve,
  ntt as ye,
  oC as be,
  oft as xe,
  pC as Se,
  sfn as Ce,
  udn as we,
  vAt as Te,
  vB as Ee,
  vYt as De,
  vtt as Oe,
  y7t as ke,
  yet as Ae,
  zg as je,
  zy as Me,
} from "./app-shared-122c56612a72.js";
import {
  $In as Ne,
  $pn as Pe,
  $qt as Fe,
  Akn as Ie,
  BEn as Le,
  FEn as Re,
  FEt as ze,
  Gc as Be,
  HIn as Ve,
  Jkt as He,
  Jln as Ue,
  Jpn as We,
  Kkn as Ge,
  LEn as Ke,
  LIn as qe,
  MEt as Je,
  Mqt as Ye,
  Mr as Xe,
  Nn as Ze,
  Nr as Qe,
  Nt as $e,
  PEn as et,
  Pbn as tt,
  Pt as nt,
  Q_t as rt,
  Qpn as it,
  Qqt as at,
  RTn as ot,
  Ubn as st,
  Uc as ct,
  Uz as lt,
  VTn as ut,
  Wc as dt,
  Wxn as ft,
  Wz as pt,
  XFn as mt,
  XOt as ht,
  XS as gt,
  X_t as _t,
  Yln as vt,
  ZFn as yt,
  ZOt as bt,
  ZS as xt,
  Zpn as St,
  _dn as Ct,
  aO as wt,
  akt as Tt,
  bHt as Et,
  bM as Dt,
  bdn as Ot,
  bln as kt,
  bt as At,
  emn as jt,
  fHt as Mt,
  gdn as Nt,
  htt as Pt,
  iIn as Ft,
  jn as It,
  jqt as Lt,
  lfn as Rt,
  mtt as zt,
  nIn as Bt,
  nSn as Vt,
  nZt as Ht,
  ngn as Ut,
  oIn as Wt,
  okt as Gt,
  pHt as Kt,
  qln as qt,
  rIn as Jt,
  sO as Yt,
  sfn as Xt,
  tZt as Zt,
  tgn as Qt,
  tmn as $t,
  xHt as en,
  xM as tn,
  xln as nn,
  xt as rn,
  ydn as an,
  zIn as on,
  zkn as sn,
} from "./app-initial-69cd8dbddec5.js";
import { _r as cn, gr as ln } from "./app-primary-1a9a7a89414a.js";
import { n as un, t as dn } from "./thread-scroll-layout-a27e9b1586cc.js";
import {
  n as fn,
  t as pn,
} from "./chatgpt-conversation-transcript-bc27a3ace85b.js";
import {
  i as mn,
  n as hn,
  r as gn,
  t as _n,
} from "./gpt-management-access-f0378b9dcda7.js";
function vn(e) {
  let t = {},
    n;
  for (let r of e) {
    if (
      r.author.role === `assistant` &&
      r.recipient === `gizmo_editor.update_behavior`
    ) {
      let e = r.content,
        n = [];
      e.content_type === `text`
        ? (n = e.parts.filter((e) => typeof e == `string`))
        : e.content_type === `code` && (n = [e.text]);
      for (let e of n)
        try {
          let n = Sn.safeParse(JSON.parse(e));
          n.success &&
            (t = {
              name: n.data.name ?? t.name,
              description: n.data.description ?? t.description,
              context: n.data.context ?? t.context,
              prompt_starters: n.data.prompt_starters ?? t.prompt_starters,
              profile_pic_file_id:
                n.data.profile_pic_file_id ?? t.profile_pic_file_id,
            });
        } catch {}
    }
    if (
      r.author.role === `tool` &&
      r.author.name === `gizmo_editor.generate_profile_pic`
    ) {
      let e = et(r).at(-1);
      e != null && (n = Ke(e.src) ?? void 0);
    }
  }
  return (
    (t.profile_pic_file_id = t.profile_pic_file_id ?? n),
    Object.values(t).some((e) => e !== void 0) ? t : void 0
  );
}
function yn(e, t) {
  return {
    ...e,
    instructions: t.context ?? e.instructions,
    display: {
      ...e.display,
      name: t.name ?? e.display.name,
      description: t.description ?? e.display.description,
      prompt_starters: t.prompt_starters ?? e.display.prompt_starters,
      profile_pic_id: t.profile_pic_file_id ?? e.display.profile_pic_id,
      profile_picture_url:
        t.profile_pic_file_id == null ? e.display.profile_picture_url : void 0,
    },
  };
}
function bn(e) {
  return `This is the GPT's current set of fields:\n\n${JSON.stringify({ name: e.display.name, description: e.display.description, context: e.instructions, prompt_starters: e.display.prompt_starters, abilities: e.tools?.map((e) => e.type), file_ids: e.files.map((e) => e.file_id) }, null, 2)}\n\n${e.display.profile_pic_id || e.display.profile_picture_url ? `The GPT has a profile picture.` : `This GPT does not have a profile picture. You must generate a profile picture when you next update your behavior.`}`;
}
function xn(e, t, n) {
  let r = bn(e),
    i = bn(t);
  if (r === i) return [];
  let o = new Set(e.files.map((e) => e.file_id));
  return [
    {
      id: a(),
      author: { role: `system` },
      content: {
        content_type: `text`,
        parts: [
          `${i}\n\nThe user changed these settings directly. Treat these fields, abilities, and files as the current GPT configuration. Do not call update_behavior yet; incorporate these changes in your next update_behavior call. Files absent from file_ids are no longer available to the GPT.`,
        ],
      },
      status: `finished_successfully`,
      metadata: {
        is_visually_hidden_from_conversation: !0,
        attachments: t.files
          .filter((e) => !o.has(e.file_id))
          .slice(0, n)
          .map((e) => ({ id: e.file_id, name: e.name, size: e.size })),
      },
    },
  ];
}
var Sn;
function Cn() {
  return (Cn = e(() => {
    (Le(),
      Re(),
      F(),
      we(),
      (Sn = j({
        name: _()
          .optional()
          .catch(void 0),
        description: _()
          .optional()
          .catch(void 0),
        context: _()
          .optional()
          .catch(void 0),
        prompt_starters: P(_())
          .optional()
          .catch(void 0),
        profile_pic_file_id: _()
          .trim()
          .min(1)
          .optional()
          .catch(void 0),
      })));
  }))();
}
function wn(e) {
  let t = [];
  return (
    e.display.name.length > Tn.name && t.push(`name`),
    e.display.description.length > Tn.description && t.push(`description`),
    e.instructions.length > Tn.instructions && t.push(`instructions`),
    t
  );
}
var Tn;
function En() {
  return (En = e(() => {
    Tn = { name: 50, description: 300, instructions: 8e3 };
  }))();
}
function Dn(e) {
  let t = (0, kn.c)(223),
    {
      draft: n,
      onChange: r,
      conversation: i,
      preview: a,
      onPublish: o,
      isBusy: s,
      saveState: c,
      onRetrySave: l,
      magicCreateDisabled: u,
      title: d,
      avatarUrl: f,
      isPublished: p,
      hasSavedDraft: m,
      browsingAllowed: _,
      onBack: v,
      onUploadFiles: y,
      onCancelUploadFiles: b,
      isUploadingFiles: ee,
      maxKnowledgeFiles: S,
      defaultTab: E,
    } = e,
    D = p !== void 0 && p,
    O = m === void 0 || m,
    k = _ === void 0 || _,
    A = ee !== void 0 && ee,
    j = E === void 0 ? `create` : E,
    M = te(),
    N = (0, An.useId)(),
    ne = (0, An.useRef)(null),
    P = wn(n),
    F = P.length > 0,
    L = S != null && n.files.length >= S,
    [R, re] = (0, An.useState)(u || j === `configure` ? `configure` : `create`),
    [z, B] = (0, An.useState)(j === `preview`),
    V;
  t[0] !== u || t[1] !== z
    ? ((V = (e) => {
        e.contentRect.width > 0 && z && (B(!1), re(u ? `configure` : `create`));
      }),
      (t[0] = u),
      (t[1] = z),
      (t[2] = V))
    : (V = t[2]);
  let H = h(V),
    ie = u ? `configure` : R,
    ae = d ?? n.display.name,
    oe;
  t[3] === u
    ? (oe = t[4])
    : ((oe = u
        ? []
        : [
            {
              key: `create`,
              name: (0, X.jsx)(w, {
                id: `gptBuilder.createTab`,
                defaultMessage: `Create`,
                description: `Tab for creating a GPT through a conversation with the GPT Builder`,
              }),
            },
          ]),
      (t[3] = u),
      (t[4] = oe));
  let se;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((se = {
        key: `configure`,
        name: (0, X.jsx)(w, {
          id: `gptBuilder.configureTab`,
          defaultMessage: `Configure`,
          description: `Tab for editing the GPT's name, instructions, and capabilities directly`,
        }),
      }),
      (t[5] = se))
    : (se = t[5]);
  let ce;
  t[6] === oe ? (ce = t[7]) : ((ce = [...oe, se]), (t[6] = oe), (t[7] = ce));
  let le = ce,
    ue;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = (0, X.jsx)(w, {
        id: `gptBuilder.preview`,
        defaultMessage: `Preview`,
        description: `Heading and tab for trying the draft GPT before publishing it`,
      })),
      (t[8] = ue))
    : (ue = t[8]);
  let U = ue,
    de;
  t[9] === M
    ? (de = t[10])
    : ((de = M.formatMessage({
        id: `gptBuilder.tabsLabel`,
        defaultMessage: `GPT editor`,
        description: `Accessible label for the GPT editor's Create, Configure, and Preview tabs`,
      })),
      (t[9] = M),
      (t[10] = de));
  let W = de,
    fe;
  t[11] !== M || t[12] !== v
    ? ((fe =
        v != null &&
        (0, X.jsx)(x, {
          color: `ghost`,
          size: `toolbar`,
          uniform: !0,
          onClick: v,
          "aria-label": M.formatMessage({
            id: `gptBuilder.back`,
            defaultMessage: `Back to GPTs`,
            description: `Accessible label for leaving the GPT editor and returning to GPT discovery`,
          }),
          children: (0, X.jsx)(C, {}),
        })),
      (t[11] = M),
      (t[12] = v),
      (t[13] = fe))
    : (fe = t[13]);
  let G = f ?? n.display.profile_picture_url ?? null,
    K;
  t[14] !== ae || t[15] !== G
    ? ((K = (0, X.jsx)(Dt, {
        presentation: `list-avatar`,
        customGpt: { id: `draft`, name: ae, iconUrl: G },
      })),
      (t[14] = ae),
      (t[15] = G),
      (t[16] = K))
    : (K = t[16]);
  let pe;
  t[17] === ae
    ? (pe = t[18])
    : ((pe =
        ae ||
        (0, X.jsx)(w, {
          id: `gptBuilder.newGpt`,
          defaultMessage: `New GPT`,
          description: `Title of a GPT draft before it has a name`,
        })),
      (t[17] = ae),
      (t[18] = pe));
  let me;
  t[19] === pe
    ? (me = t[20])
    : ((me = (0, X.jsx)(`span`, {
        className: `truncate text-sm font-medium`,
        children: pe,
      })),
      (t[19] = pe),
      (t[20] = me));
  let q;
  t[21] !== O || t[22] !== F || t[23] !== c
    ? ((q =
        c === `saved` &&
        O &&
        !F &&
        (0, X.jsx)(w, {
          id: `gptBuilder.draftSaved`,
          defaultMessage: `Draft saved`,
          description: `Status confirming that the GPT draft has been saved`,
        })),
      (t[21] = O),
      (t[22] = F),
      (t[23] = c),
      (t[24] = q))
    : (q = t[24]);
  let J;
  t[25] !== O || t[26] !== F || t[27] !== c
    ? ((J =
        c === `saved` &&
        !O &&
        !F &&
        (0, X.jsx)(w, {
          id: `gptBuilder.draft`,
          defaultMessage: `Draft`,
          description: `Status of a new GPT draft that has not been saved yet`,
        })),
      (t[25] = O),
      (t[26] = F),
      (t[27] = c),
      (t[28] = J))
    : (J = t[28]);
  let Y;
  t[29] !== F || t[30] !== c
    ? ((Y =
        c === `saving` &&
        !F &&
        (0, X.jsx)(w, {
          id: `gptBuilder.saving`,
          defaultMessage: `Saving…`,
          description: `Status while changes to a GPT draft are being saved`,
        })),
      (t[29] = F),
      (t[30] = c),
      (t[31] = Y))
    : (Y = t[31]);
  let he;
  t[32] !== F || t[33] !== c
    ? ((he =
        (c === `error` || F) &&
        (0, X.jsx)(w, {
          id: `gptBuilder.unsaved`,
          defaultMessage: `Unsaved changes`,
          description: `Status when saving the GPT draft failed`,
        })),
      (t[32] = F),
      (t[33] = c),
      (t[34] = he))
    : (he = t[34]);
  let ge;
  t[35] !== q || t[36] !== J || t[37] !== Y || t[38] !== he
    ? ((ge = (0, X.jsxs)(`span`, {
        className: `text-xs text-secondary select-none`,
        role: `status`,
        children: [q, J, Y, he],
      })),
      (t[35] = q),
      (t[36] = J),
      (t[37] = Y),
      (t[38] = he),
      (t[39] = ge))
    : (ge = t[39]);
  let _e;
  t[40] !== me || t[41] !== ge
    ? ((_e = (0, X.jsxs)(`div`, {
        className: `flex min-w-0 flex-col`,
        children: [me, ge],
      })),
      (t[40] = me),
      (t[41] = ge),
      (t[42] = _e))
    : (_e = t[42]);
  let ve;
  t[43] !== fe || t[44] !== K || t[45] !== _e
    ? ((ve = (0, X.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-2`,
        children: [fe, K, _e],
      })),
      (t[43] = fe),
      (t[44] = K),
      (t[45] = _e),
      (t[46] = ve))
    : (ve = t[46]);
  let be;
  t[47] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((be = (0, X.jsx)(`span`, {
        className: `text-sm text-secondary select-none`,
        children: (0, X.jsx)(w, {
          id: `gptBuilder.privateVisibility`,
          defaultMessage: `Only you`,
          description: `Visibility of the GPT being created; only its creator can use it until sharing is changed`,
        }),
      })),
      (t[47] = be))
    : (be = t[47]);
  let xe;
  t[48] !== n.display.name || t[49] !== F || t[50] !== s || t[51] !== c
    ? ((xe = s || c !== `saved` || F || !n.display.name.trim()),
      (t[48] = n.display.name),
      (t[49] = F),
      (t[50] = s),
      (t[51] = c),
      (t[52] = xe))
    : (xe = t[52]);
  let Se;
  t[53] === D
    ? (Se = t[54])
    : ((Se = D
        ? (0, X.jsx)(w, {
            id: `gptBuilder.update`,
            defaultMessage: `Update`,
            description: `Button that publishes edits to an existing GPT`,
          })
        : (0, X.jsx)(w, {
            id: `gptBuilder.publish`,
            defaultMessage: `Create`,
            description: `Button that saves a completed GPT draft as a private GPT`,
          })),
      (t[53] = D),
      (t[54] = Se));
  let Ce;
  t[55] !== s || t[56] !== o || t[57] !== xe || t[58] !== Se
    ? ((Ce = (0, X.jsxs)(Et.HeaderToolbar.Actions, {
        children: [
          be,
          (0, X.jsx)(x, { disabled: xe, loading: s, onClick: o, children: Se }),
        ],
      })),
      (t[55] = s),
      (t[56] = o),
      (t[57] = xe),
      (t[58] = Se),
      (t[59] = Ce))
    : (Ce = t[59]);
  let we;
  t[60] !== ve || t[61] !== Ce
    ? ((we = (0, X.jsx)(Et.Header, {
        children: (0, X.jsxs)(Et.HeaderToolbar, { children: [ve, Ce] }),
      })),
      (t[60] = ve),
      (t[61] = Ce),
      (t[62] = we))
    : (we = t[62]);
  let Te;
  t[63] !== F || t[64] !== l || t[65] !== c
    ? ((Te =
        (c === `error` || F) &&
        (0, X.jsx)(`div`, {
          className: `p-panel`,
          children: (0, X.jsx)(Zt, {
            type: `error`,
            role: `alert`,
            content: F
              ? (0, X.jsx)(w, {
                  id: `gptBuilder.invalidFields`,
                  defaultMessage: `Shorten the highlighted fields in Configure before saving`,
                  description: `Guidance when a GPT draft exceeds a name, description, or instructions character limit; the original text is retained for editing`,
                })
              : (0, X.jsx)(w, {
                  id: `gptBuilder.saveError`,
                  defaultMessage: `Your changes could not be saved`,
                  description: `Error displayed when saving edits to a GPT draft fails`,
                }),
            primaryCtaText: (0, X.jsx)(w, {
              id: `gptBuilder.retrySave`,
              defaultMessage: `Retry`,
              description: `Button to retry saving a GPT draft after an error`,
            }),
            isPrimaryCtaDisabled: F,
            onPrimaryCtaClick: l,
          }),
        })),
      (t[63] = F),
      (t[64] = l),
      (t[65] = c),
      (t[66] = Te))
    : (Te = t[66]);
  let Ee;
  t[67] !== N || t[68] !== le
    ? ((Ee = le.map((e) => ({ ...e, panelId: `${N}-${e.key}` }))),
      (t[67] = N),
      (t[68] = le),
      (t[69] = Ee))
    : (Ee = t[69]);
  let De = `${N}-preview`,
    Oe;
  t[70] !== U || t[71] !== De
    ? ((Oe = { key: `preview`, name: U, panelId: De }),
      (t[70] = U),
      (t[71] = De),
      (t[72] = Oe))
    : (Oe = t[72]);
  let ke;
  t[73] !== Ee || t[74] !== Oe
    ? ((ke = [...Ee, Oe]), (t[73] = Ee), (t[74] = Oe), (t[75] = ke))
    : (ke = t[75]);
  let Ae = z ? `preview` : ie,
    je;
  t[76] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((je = (e) => {
        (B(e === `preview`), e !== `preview` && re(e));
      }),
      (t[76] = je))
    : (je = t[76]);
  let Me;
  t[77] !== ke || t[78] !== Ae || t[79] !== W
    ? ((Me = (0, X.jsx)(`div`, {
        className: `shrink-0 p-2 @3xl/gpt-builder:hidden`,
        children: (0, X.jsx)(lt, {
          fill: !0,
          tabs: ke,
          selectedKey: Ae,
          onSelect: je,
          variant: `inset`,
          ariaLabel: W,
        }),
      })),
      (t[77] = ke),
      (t[78] = Ae),
      (t[79] = W),
      (t[80] = Me))
    : (Me = t[80]);
  let Ne = z ? `hidden` : `flex`,
    Pe;
  t[81] === Ne
    ? (Pe = t[82])
    : ((Pe = g(`min-h-0 min-w-0 flex-1 flex-col @3xl/gpt-builder:flex`, Ne)),
      (t[81] = Ne),
      (t[82] = Pe));
  let Fe;
  t[83] !== ie || t[84] !== W || t[85] !== le
    ? ((Fe = (0, X.jsx)(`div`, {
        className: `hidden h-14 shrink-0 items-center justify-center px-4 @3xl/gpt-builder:flex`,
        children: (0, X.jsx)(lt, {
          className: `w-full max-w-md`,
          fill: !0,
          tabs: le,
          selectedKey: ie,
          onSelect: re,
          variant: `inset`,
          ariaLabel: W,
        }),
      })),
      (t[83] = ie),
      (t[84] = W),
      (t[85] = le),
      (t[86] = Fe))
    : (Fe = t[86]);
  let Ie = ie === `create` ? `flex` : `hidden`,
    Le;
  t[87] === Ie
    ? (Le = t[88])
    : ((Le = g(`min-h-0 flex-1 flex-col`, Ie)), (t[87] = Ie), (t[88] = Le));
  let Re = `${N}-create`,
    ze;
  t[89] === M
    ? (ze = t[90])
    : ((ze = M.formatMessage({
        id: `gptBuilder.createPanel`,
        defaultMessage: `Create your GPT`,
        description: `Accessible name of the conversational GPT creation panel`,
      })),
      (t[89] = M),
      (t[90] = ze));
  let Be;
  t[91] !== i || t[92] !== Le || t[93] !== Re || t[94] !== ze
    ? ((Be = (0, X.jsx)(`div`, {
        className: Le,
        id: Re,
        role: `tabpanel`,
        "aria-label": ze,
        children: i,
      })),
      (t[91] = i),
      (t[92] = Le),
      (t[93] = Re),
      (t[94] = ze),
      (t[95] = Be))
    : (Be = t[95]);
  let Ve = ie === `configure` ? `block` : `hidden`,
    He;
  t[96] === Ve
    ? (He = t[97])
    : ((He = g(`min-h-0 flex-1 overflow-y-auto p-panel`, Ve)),
      (t[96] = Ve),
      (t[97] = He));
  let We = `${N}-configure`,
    Ge;
  t[98] === M
    ? (Ge = t[99])
    : ((Ge = M.formatMessage({
        id: `gptBuilder.configurePanel`,
        defaultMessage: `Configure your GPT`,
        description: `Accessible name of the panel containing the GPT draft's editable fields`,
      })),
      (t[98] = M),
      (t[99] = Ge));
  let Ke = wt,
    qe = gt,
    Je = I,
    Ye = T,
    Xe;
  t[100] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Xe = (0, X.jsx)(w, {
        id: `gptBuilder.name`,
        defaultMessage: `Name`,
        description: `Label for the name of a custom GPT`,
      })),
      (t[100] = Xe))
    : (Xe = t[100]);
  let Ze =
      P.includes(`name`) &&
      (0, X.jsx)(`span`, {
        className: `text-danger`,
        role: `alert`,
        children: (0, X.jsx)(w, {
          id: `gptBuilder.nameTooLong`,
          defaultMessage: `Name must be {limit} characters or fewer`,
          description: `Validation error for a GPT name that exceeds its character limit`,
          values: { limit: Tn.name },
        }),
      }),
    Qe;
  t[101] !== n || t[102] !== s || t[103] !== r || t[104] !== P
    ? ((Qe = (e) =>
        (0, X.jsx)(qt, {
          ...e,
          value: n.display.name,
          disabled: s,
          "aria-invalid": P.includes(`name`),
          onChange: (e) =>
            r({ ...n, display: { ...n.display, name: e.target.value } }),
        })),
      (t[101] = n),
      (t[102] = s),
      (t[103] = r),
      (t[104] = P),
      (t[105] = Qe))
    : (Qe = t[105]);
  let $e;
  t[106] !== Ye || t[107] !== Xe || t[108] !== Ze || t[109] !== Qe
    ? (($e = (0, X.jsx)(Ye, {
        variant: `stacked`,
        label: Xe,
        description: Ze,
        control: Qe,
      })),
      (t[106] = Ye),
      (t[107] = Xe),
      (t[108] = Ze),
      (t[109] = Qe),
      (t[110] = $e))
    : ($e = t[110]);
  let et;
  t[111] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((et = (0, X.jsx)(w, {
        id: `gptBuilder.description`,
        defaultMessage: `Description`,
        description: `Label for the short public description of a custom GPT`,
      })),
      (t[111] = et))
    : (et = t[111]);
  let tt;
  t[112] === P
    ? (tt = t[113])
    : ((tt =
        P.includes(`description`) &&
        (0, X.jsx)(`span`, {
          className: `text-danger`,
          role: `alert`,
          children: (0, X.jsx)(w, {
            id: `gptBuilder.descriptionTooLong`,
            defaultMessage: `Description must be {limit} characters or fewer`,
            description: `Validation error for a GPT description that exceeds its character limit`,
            values: { limit: Tn.description },
          }),
        })),
      (t[112] = P),
      (t[113] = tt));
  let nt;
  t[114] !== n || t[115] !== s || t[116] !== r || t[117] !== P
    ? ((nt = (e) =>
        (0, X.jsx)(Ue, {
          ...e,
          rows: 2,
          value: n.display.description,
          disabled: s,
          "aria-invalid": P.includes(`description`),
          onChange: (e) =>
            r({ ...n, display: { ...n.display, description: e.target.value } }),
        })),
      (t[114] = n),
      (t[115] = s),
      (t[116] = r),
      (t[117] = P),
      (t[118] = nt))
    : (nt = t[118]);
  let rt;
  t[119] !== tt || t[120] !== nt
    ? ((rt = (0, X.jsx)(T, {
        variant: `stacked`,
        label: et,
        description: tt,
        control: nt,
      })),
      (t[119] = tt),
      (t[120] = nt),
      (t[121] = rt))
    : (rt = t[121]);
  let it;
  t[122] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((it = (0, X.jsx)(w, {
        id: `gptBuilder.instructions`,
        defaultMessage: `Instructions`,
        description: `Label for the instructions defining how a custom GPT should behave`,
      })),
      (t[122] = it))
    : (it = t[122]);
  let at;
  t[123] === P
    ? (at = t[124])
    : ((at =
        P.includes(`instructions`) &&
        (0, X.jsx)(`span`, {
          className: `text-danger`,
          role: `alert`,
          children: (0, X.jsx)(w, {
            id: `gptBuilder.instructionsTooLong`,
            defaultMessage: `Instructions must be {limit} characters or fewer`,
            description: `Validation error for GPT instructions that exceed their character limit`,
            values: { limit: Tn.instructions },
          }),
        })),
      (t[123] = P),
      (t[124] = at));
  let ot;
  t[125] !== n || t[126] !== s || t[127] !== r || t[128] !== P
    ? ((ot = (e) =>
        (0, X.jsx)(Ue, {
          ...e,
          rows: 8,
          value: n.instructions,
          disabled: s,
          "aria-invalid": P.includes(`instructions`),
          onChange: (e) => r({ ...n, instructions: e.target.value }),
        })),
      (t[125] = n),
      (t[126] = s),
      (t[127] = r),
      (t[128] = P),
      (t[129] = ot))
    : (ot = t[129]);
  let st;
  t[130] !== at || t[131] !== ot
    ? ((st = (0, X.jsx)(T, {
        variant: `stacked`,
        label: it,
        description: at,
        control: ot,
      })),
      (t[130] = at),
      (t[131] = ot),
      (t[132] = st))
    : (st = t[132]);
  let ct, ut;
  t[133] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ct = (0, X.jsx)(w, {
        id: `gptBuilder.starters`,
        defaultMessage: `Conversation starters`,
        description: `Label for example prompts people can use to start a conversation with the GPT`,
      })),
      (ut = (0, X.jsx)(w, {
        id: `gptBuilder.startersDescription`,
        defaultMessage: `Enter one suggestion per line`,
        description: `Help text for editing example GPT conversation prompts in a multiline field`,
      })),
      (t[133] = ct),
      (t[134] = ut))
    : ((ct = t[133]), (ut = t[134]));
  let dt;
  t[135] !== n || t[136] !== s || t[137] !== r
    ? ((dt = (0, X.jsx)(T, {
        variant: `stacked`,
        label: ct,
        description: ut,
        control: (e) =>
          (0, X.jsx)(Ue, {
            ...e,
            rows: 4,
            value:
              n.display.prompt_starters?.join(`
`) ?? ``,
            disabled: s,
            onChange: (e) =>
              r({
                ...n,
                display: {
                  ...n.display,
                  prompt_starters: e.target.value.split(`
`),
                },
              }),
          }),
      })),
      (t[135] = n),
      (t[136] = s),
      (t[137] = r),
      (t[138] = dt))
    : (dt = t[138]);
  let ft;
  t[139] !== Je ||
  t[140] !== $e ||
  t[141] !== rt ||
  t[142] !== st ||
  t[143] !== dt
    ? ((ft = (0, X.jsxs)(Je, { children: [$e, rt, st, dt] })),
      (t[139] = Je),
      (t[140] = $e),
      (t[141] = rt),
      (t[142] = st),
      (t[143] = dt),
      (t[144] = ft))
    : (ft = t[144]);
  let pt;
  t[145] !== qe || t[146] !== ft
    ? ((pt = (0, X.jsx)(qe, { children: ft })),
      (t[145] = qe),
      (t[146] = ft),
      (t[147] = pt))
    : (pt = t[147]);
  let mt;
  t[148] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((mt = (0, X.jsx)(gt.Header, {
        title: (0, X.jsx)(w, {
          id: `gptBuilder.knowledge`,
          defaultMessage: `Knowledge`,
          description: `Heading for reference files used as knowledge by a GPT`,
        }),
        subtitle: (0, X.jsx)(w, {
          id: `gptBuilder.knowledgeDescription`,
          defaultMessage: `Conversations with your GPT can reveal part or all of the files uploaded`,
          description: `Notice that people chatting with a GPT may receive content from its knowledge files`,
        }),
      })),
      (t[148] = mt))
    : (mt = t[148]);
  let ht;
  t[149] !== n || t[150] !== M || t[151] !== s || t[152] !== r
    ? ((ht =
        n.files.length > 0 &&
        (0, X.jsx)(I, {
          children: n.files.map((e) =>
            (0, X.jsx)(
              T,
              {
                label: e.name,
                control: (0, X.jsx)(x, {
                  color: `ghost`,
                  size: `compact`,
                  uniform: !0,
                  disabled: s,
                  "aria-label": M.formatMessage(
                    {
                      id: `gptBuilder.removeFile`,
                      defaultMessage: `Remove {name}`,
                      description: `Accessible label for removing a named file from the GPT's knowledge`,
                    },
                    { name: e.name },
                  ),
                  onClick: () =>
                    r({
                      ...n,
                      files: n.files.filter((t) => t.file_id !== e.file_id),
                    }),
                  children: (0, X.jsx)(ye, {}),
                }),
              },
              e.file_id,
            ),
          ),
        })),
      (t[149] = n),
      (t[150] = M),
      (t[151] = s),
      (t[152] = r),
      (t[153] = ht))
    : (ht = t[153]);
  let _t;
  t[154] !== L ||
  t[155] !== F ||
  t[156] !== s ||
  t[157] !== A ||
  t[158] !== S ||
  t[159] !== b ||
  t[160] !== y
    ? ((_t =
        y != null &&
        (0, X.jsxs)(`div`, {
          className: `flex flex-col items-start gap-2`,
          children: [
            (0, X.jsx)(`input`, {
              ref: ne,
              className: `hidden`,
              type: `file`,
              multiple: !0,
              onChange: (e) => {
                let t = Array.from(e.currentTarget.files ?? []);
                ((e.currentTarget.value = ``), t.length > 0 && y(t));
              },
            }),
            (0, X.jsx)(x, {
              color: `secondary`,
              disabled: s || A || L || F,
              loading: A,
              onClick: () => ne.current?.click(),
              children: (0, X.jsx)(w, {
                id: `gptBuilder.uploadFiles`,
                defaultMessage: `Upload files`,
                description: `Button that opens a file chooser for adding knowledge files to the GPT`,
              }),
            }),
            A &&
              b != null &&
              (0, X.jsx)(x, {
                color: `secondary`,
                onClick: b,
                children: (0, X.jsx)(w, {
                  id: `gptBuilder.cancelUploadFiles`,
                  defaultMessage: `Cancel uploads`,
                  description: `Button that cancels the active knowledge file upload and skips the remaining selected files; files already saved stay attached`,
                }),
              }),
            L &&
              (0, X.jsx)(`p`, {
                className: `text-sm text-secondary`,
                children: (0, X.jsx)(w, {
                  id: `gptBuilder.knowledgeLimitReached`,
                  defaultMessage: `You’ve reached the {limit} file limit. Remove a file to upload another`,
                  description: `Explanation beside a disabled Upload files button when a GPT has reached the account's knowledge file limit`,
                  values: { limit: S },
                }),
              }),
          ],
        })),
      (t[154] = L),
      (t[155] = F),
      (t[156] = s),
      (t[157] = A),
      (t[158] = S),
      (t[159] = b),
      (t[160] = y),
      (t[161] = _t))
    : (_t = t[161]);
  let vt;
  t[162] !== ht || t[163] !== _t
    ? ((vt = (0, X.jsxs)(gt, {
        children: [mt, (0, X.jsxs)(gt.Content, { children: [ht, _t] })],
      })),
      (t[162] = ht),
      (t[163] = _t),
      (t[164] = vt))
    : (vt = t[164]);
  let yt;
  t[165] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((yt = (0, X.jsx)(gt.Header, {
        title: (0, X.jsx)(w, {
          id: `gptBuilder.capabilities`,
          defaultMessage: `Capabilities`,
          description: `Heading for the built-in tools that the GPT is allowed to use`,
        }),
      })),
      (t[165] = yt))
    : (yt = t[165]);
  let bt = s || !k,
    xt;
  t[166] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((xt = (0, X.jsx)(w, {
        id: `gptBuilder.webSearch`,
        defaultMessage: `Web search`,
        description: `Capability allowing the custom GPT to search the web`,
      })),
      (t[166] = xt))
    : (xt = t[166]);
  let St;
  t[167] !== n || t[168] !== r || t[169] !== bt
    ? ((St = (0, X.jsx)(On, {
        draft: n,
        onChange: r,
        type: `browser`,
        disabled: bt,
        label: xt,
      })),
      (t[167] = n),
      (t[168] = r),
      (t[169] = bt),
      (t[170] = St))
    : (St = t[170]);
  let Ct;
  t[171] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ct = (0, X.jsx)(w, {
        id: `gptBuilder.imageGeneration`,
        defaultMessage: `Image generation`,
        description: `Capability allowing the custom GPT to generate images`,
      })),
      (t[171] = Ct))
    : (Ct = t[171]);
  let Tt;
  t[172] !== n || t[173] !== s || t[174] !== r
    ? ((Tt = (0, X.jsx)(On, {
        draft: n,
        onChange: r,
        type: `image_gen`,
        disabled: s,
        label: Ct,
      })),
      (t[172] = n),
      (t[173] = s),
      (t[174] = r),
      (t[175] = Tt))
    : (Tt = t[175]);
  let Ot;
  t[176] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ot = (0, X.jsx)(w, {
        id: `gptBuilder.codeInterpreter`,
        defaultMessage: `Code interpreter and data analysis`,
        description: `Capability allowing the custom GPT to run code and analyze uploaded data`,
      })),
      (t[176] = Ot))
    : (Ot = t[176]);
  let kt;
  t[177] !== n || t[178] !== s || t[179] !== r
    ? ((kt = (0, X.jsx)(On, {
        draft: n,
        onChange: r,
        type: `python`,
        disabled: s,
        label: Ot,
      })),
      (t[177] = n),
      (t[178] = s),
      (t[179] = r),
      (t[180] = kt))
    : (kt = t[180]);
  let At;
  t[181] !== St || t[182] !== Tt || t[183] !== kt
    ? ((At = (0, X.jsxs)(gt, {
        children: [yt, (0, X.jsxs)(I, { children: [St, Tt, kt] })],
      })),
      (t[181] = St),
      (t[182] = Tt),
      (t[183] = kt),
      (t[184] = At))
    : (At = t[184]);
  let jt;
  t[185] !== Ke || t[186] !== pt || t[187] !== vt || t[188] !== At
    ? ((jt = (0, X.jsxs)(Ke, {
        embedded: !0,
        fullWidth: !0,
        children: [pt, vt, At],
      })),
      (t[185] = Ke),
      (t[186] = pt),
      (t[187] = vt),
      (t[188] = At),
      (t[189] = jt))
    : (jt = t[189]);
  let Mt;
  t[190] !== He || t[191] !== We || t[192] !== Ge || t[193] !== jt
    ? ((Mt = (0, X.jsx)(`div`, {
        className: He,
        id: We,
        role: `tabpanel`,
        "aria-label": Ge,
        children: jt,
      })),
      (t[190] = He),
      (t[191] = We),
      (t[192] = Ge),
      (t[193] = jt),
      (t[194] = Mt))
    : (Mt = t[194]);
  let Nt;
  t[195] !== Pe || t[196] !== Fe || t[197] !== Be || t[198] !== Mt
    ? ((Nt = (0, X.jsxs)(`div`, { className: Pe, children: [Fe, Be, Mt] })),
      (t[195] = Pe),
      (t[196] = Fe),
      (t[197] = Be),
      (t[198] = Mt),
      (t[199] = Nt))
    : (Nt = t[199]);
  let Pt = z ? `flex` : `hidden`,
    Ft;
  t[200] === Pt
    ? (Ft = t[201])
    : ((Ft = g(
        `min-h-0 min-w-0 flex-1 flex-col @3xl/gpt-builder:flex @3xl/gpt-builder:border-s @3xl/gpt-builder:border-primary-outline`,
        Pt,
      )),
      (t[200] = Pt),
      (t[201] = Ft));
  let It = `${N}-preview`,
    Lt;
  t[202] === M
    ? (Lt = t[203])
    : ((Lt = M.formatMessage({
        id: `gptBuilder.previewPanel`,
        defaultMessage: `Preview your GPT`,
        description: `Accessible name of the panel for testing the draft GPT`,
      })),
      (t[202] = M),
      (t[203] = Lt));
  let Rt;
  t[204] !== H || t[205] !== U
    ? ((Rt = (0, X.jsx)(`div`, {
        ref: H,
        className: `hidden h-14 shrink-0 items-center justify-center px-4 text-sm font-medium select-none @3xl/gpt-builder:flex`,
        children: U,
      })),
      (t[204] = H),
      (t[205] = U),
      (t[206] = Rt))
    : (Rt = t[206]);
  let zt;
  t[207] === a
    ? (zt = t[208])
    : ((zt = (0, X.jsx)(`div`, {
        className: `flex min-h-0 flex-1 flex-col`,
        children: a,
      })),
      (t[207] = a),
      (t[208] = zt));
  let Bt;
  t[209] !== Ft ||
  t[210] !== It ||
  t[211] !== Lt ||
  t[212] !== Rt ||
  t[213] !== zt
    ? ((Bt = (0, X.jsxs)(`div`, {
        className: Ft,
        id: It,
        role: `tabpanel`,
        "aria-label": Lt,
        children: [Rt, zt],
      })),
      (t[209] = Ft),
      (t[210] = It),
      (t[211] = Lt),
      (t[212] = Rt),
      (t[213] = zt),
      (t[214] = Bt))
    : (Bt = t[214]);
  let Vt;
  t[215] !== Nt || t[216] !== Bt
    ? ((Vt = (0, X.jsxs)(`div`, {
        className: `flex min-h-0 flex-1`,
        children: [Nt, Bt],
      })),
      (t[215] = Nt),
      (t[216] = Bt),
      (t[217] = Vt))
    : (Vt = t[217]);
  let Ht;
  return (
    t[218] !== we || t[219] !== Te || t[220] !== Me || t[221] !== Vt
      ? ((Ht = (0, X.jsxs)(`div`, {
          className: `@container/gpt-builder flex h-full min-h-0 flex-col bg-surface text-default`,
          children: [we, Te, Me, Vt],
        })),
        (t[218] = we),
        (t[219] = Te),
        (t[220] = Me),
        (t[221] = Vt),
        (t[222] = Ht))
      : (Ht = t[222]),
    Ht
  );
}
function On(e) {
  let t = (0, kn.c)(21),
    { draft: n, onChange: r, type: i, disabled: a, label: o } = e,
    s = (0, An.useId)(),
    c;
  t[0] === i
    ? (c = t[1])
    : ((c = (e) => e.type === i || (i === `image_gen` && e.type === `dalle`)),
      (t[0] = i),
      (t[1] = c));
  let l = c,
    u;
  t[2] !== s || t[3] !== o
    ? ((u = (0, X.jsx)(`label`, {
        className: `cursor-interaction select-none`,
        htmlFor: s,
        children: o,
      })),
      (t[2] = s),
      (t[3] = o),
      (t[4] = u))
    : (u = t[4]);
  let d;
  t[5] !== n.tools || t[6] !== l
    ? ((d = n.tools?.some(l) ?? !1), (t[5] = n.tools), (t[6] = l), (t[7] = d))
    : (d = t[7]);
  let f;
  t[8] !== n || t[9] !== l || t[10] !== r || t[11] !== i
    ? ((f = (e) =>
        r({
          ...n,
          tools: e
            ? [...(n.tools ?? []), { type: i }]
            : n.tools?.filter((e) => !l(e)),
        })),
      (t[8] = n),
      (t[9] = l),
      (t[10] = r),
      (t[11] = i),
      (t[12] = f))
    : (f = t[12]);
  let p;
  t[13] !== a || t[14] !== s || t[15] !== d || t[16] !== f
    ? ((p = (0, X.jsx)(`div`, {
        className: `relative`,
        children: (0, X.jsx)(M, {
          id: s,
          checked: d,
          disabled: a,
          onCheckedChange: f,
        }),
      })),
      (t[13] = a),
      (t[14] = s),
      (t[15] = d),
      (t[16] = f),
      (t[17] = p))
    : (p = t[17]);
  let m;
  return (
    t[18] !== u || t[19] !== p
      ? ((m = (0, X.jsx)(T, { label: u, control: p })),
        (t[18] = u),
        (t[19] = p),
        (t[20] = m))
      : (m = t[20]),
    m
  );
}
var kn, An, X;
function jn() {
  return (jn = e(() => {
    ((kn = Ce()),
      L(),
      (An = U()),
      D(),
      en(),
      tn(),
      Ht(),
      O(),
      Me(),
      Oe(),
      pt(),
      vt(),
      R(),
      Yt(),
      xt(),
      u(),
      c(),
      En(),
      (X = W()));
  }))();
}
async function Mn(
  e,
  {
    conversationId: t,
    prompt: n,
    attachments: r,
    model: i,
    mode: o,
    contextMessages: s = [],
    initialAssistantMessage: c,
    isSubmissionCurrent: l,
    startupSignal: u,
    onAccepted: d,
  },
) {
  let f = z(),
    p = [];
  (c != null &&
    !e.get(Qt, t)?.length &&
    (o.kind === `gizmo_magic_create` &&
      p.push({
        id: a(),
        author: { role: `system` },
        content: {
          content_type: `text`,
          parts: [
            `Remember, you should be calling either update_behavior or generate_profile_pic after most messages from the user. Your personality should be neutral and separate from the GPT you are creating.`,
          ],
        },
        status: `finished_successfully`,
        metadata: { is_visually_hidden_from_conversation: !0 },
      }),
    p.push({
      id: a(),
      author: { role: `assistant` },
      content: { content_type: `text`, parts: [c] },
      status: `finished_successfully`,
      end_turn: !0,
      metadata: { is_visually_hidden_from_conversation: !0 },
    })),
    p.push(...s),
    o.kind === `gizmo_magic_create` &&
      r?.length &&
      p.push({
        id: a(),
        author: { role: `system` },
        content: {
          content_type: `text`,
          parts: [
            `The user uploaded these files to the GPT: ${r.map(({ id: e }) => e).join(`, `)}. Incorporate them in your next update_behavior call.`,
          ],
        },
        status: `finished_successfully`,
        metadata: { is_visually_hidden_from_conversation: !0 },
      }));
  let m = () => He(e, t);
  (u?.throwIfAborted(), u?.addEventListener(`abort`, m, { once: !0 }));
  try {
    return (await ze(e, {
      conversationId: t,
      gizmoEditor: o,
      projectId: o.gizmo_id,
      model: i.slug,
      thinkingEffort: i.thinkingEffort,
      prompt: n,
      attachments: r,
      prependMessages: p,
      startupSignal: u,
      requireDispatchAcceptance: !0,
      isSubmissionCurrent: l,
      onCompletion: (n) => {
        let r = e.get(Ge, t);
        f.resolve({
          status: n,
          messages:
            r == null ? [] : A({ mapping: r, current_node: e.get(sn, t) }),
        });
      },
    })) == null
      ? null
      : (d?.(), await f.promise);
  } finally {
    u?.removeEventListener(`abort`, m);
  }
}
function Nn(e, t) {
  let n = e.get(Ie, t);
  (He(e, t),
    ht(e, t),
    Tt(e, t),
    H(e, t),
    n != null && n !== t && (ht(e, n), H(e, n)));
}
function Pn() {
  return (Pn = e(() => {
    (G(), De(), F(), Ut(), bt(), ft(), Gt(), Je());
  }))();
}
function Fn(e) {
  let t = (0, In.c)(7),
    { attachments: n, onRemove: r } = e,
    i;
  if (t[0] !== n || t[1] !== r) {
    let e;
    (t[3] === r
      ? (e = t[4])
      : ((e = (e) => {
          let t = r == null ? void 0 : () => r(e.uploadId);
          if (e.status === `ready` && e.attachment.previewSrc != null)
            return (0, Ln.jsx)(
              Xe,
              {
                src: e.attachment.previewSrc,
                filename: e.name,
                alt: e.name,
                variant: `composer`,
                onRemove: t,
              },
              e.uploadId,
            );
          let n;
          return (
            e.status === `uploading`
              ? (n = (0, Ln.jsxs)(`span`, {
                  className: `flex shrink-0 items-center gap-1 text-tertiary`,
                  role: `status`,
                  children: [
                    (0, Ln.jsx)(l, { className: `icon-2xs` }),
                    (0, Ln.jsx)(w, {
                      id: `gptBuilder.uploadingAttachment`,
                      defaultMessage: `Uploading`,
                      description: `Status shown while a GPT Builder or preview message attachment is uploading`,
                    }),
                  ],
                }))
              : e.status === `error` &&
                (n = (0, Ln.jsx)(`span`, {
                  role: `alert`,
                  children: (0, Ln.jsx)(w, {
                    id: `gptBuilder.attachmentUploadFailed`,
                    defaultMessage: `Upload failed. Remove the file and try again.`,
                    description: `Error shown on a failed GPT Builder or preview message attachment, explaining how to retry`,
                  }),
                })),
            (0, Ln.jsx)(
              kt,
              { filename: e.name, layout: `tile`, onRemove: t, subtitle: n },
              e.uploadId,
            )
          );
        }),
        (t[3] = r),
        (t[4] = e)),
      (i = n.map(e)),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i));
  } else i = t[2];
  let a;
  return (
    t[5] === i
      ? (a = t[6])
      : ((a = (0, Ln.jsx)(`div`, {
          className: `flex flex-wrap items-end gap-3 p-1`,
          children: i,
        })),
        (t[5] = i),
        (t[6] = a)),
    a
  );
}
var In, Ln;
function Rn() {
  return (Rn = e(() => {
    ((In = Ce()), D(), nn(), Qe(), y(), (Ln = W()));
  }))();
}
function zn(e) {
  let t = (0, Bn.c)(59),
    {
      children: n,
      defaultModelSlug: i,
      disabled: a,
      prompt: s,
      onPromptChange: c,
      onSubmit: l,
    } = e,
    u = _e(Ve),
    { data: d, isLoading: f, isError: p } = ke(tt),
    [m, h] = (0, Vn.useState)(null),
    g;
  t[0] !== i || t[1] !== d
    ? ((g =
        i != null && Te(d, { slug: i, thinkingEffort: null }) != null
          ? i
          : (d?.defaultModelSlug ?? `auto`)),
      (t[0] = i),
      (t[1] = d),
      (t[2] = g))
    : (g = t[2]);
  let _ = g,
    v;
  t[3] !== _ || t[4] !== d || t[5] !== m
    ? ((v = m ?? {
        slug: _,
        thinkingEffort: d?.defaultThinkingEffortByModelSlug?.[_] ?? null,
        versionId: ne(d, _),
      }),
      (t[3] = _),
      (t[4] = d),
      (t[5] = m),
      (t[6] = v))
    : (v = t[6]);
  let y = v,
    b = r(),
    ee = (0, Vn.useRef)(null),
    x = !a,
    S;
  t[7] === s ? (S = t[8]) : ((S = () => s), (t[7] = s), (t[8] = S));
  let C = he(S),
    w;
  t[9] === u
    ? (w = t[10])
    : ((w = async () => (await u.query.fetch(xe)).voiceMainLanguage),
      (t[9] = u),
      (t[10] = w));
  let T;
  t[11] !== b || t[12] !== c || t[13] !== s
    ? ((T = (e) => {
        b() && c(_t(s, e));
      }),
      (t[11] = b),
      (t[12] = c),
      (t[13] = s),
      (t[14] = T))
    : (T = t[14]);
  let E = he(T),
    D;
  t[15] !== a ||
  t[16] !== b ||
  t[17] !== y ||
  t[18] !== c ||
  t[19] !== l ||
  t[20] !== s
    ? ((D = (e) => {
        if (!b()) return;
        let t = _t(s, e);
        (c(t), a || l(t, y));
      }),
      (t[15] = a),
      (t[16] = b),
      (t[17] = y),
      (t[18] = c),
      (t[19] = l),
      (t[20] = s),
      (t[21] = D))
    : (D = t[21]);
  let O = he(D),
    k;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = () => ee.current?.contains(document.activeElement) === !0),
      (t[22] = k))
    : (k = t[22]);
  let A;
  t[23] !== O || t[24] !== x || t[25] !== C || t[26] !== w || t[27] !== E
    ? ((A = {
        productSurface: `chatgpt`,
        conversationId: null,
        executionTargetHostId: o,
        isComposerInputVisible: !0,
        isDictationEnabled: x,
        getDictationSurroundingText: C,
        getDictationLanguage: w,
        onDictationTranscriptInsert: E,
        onDictationTranscriptSend: O,
        shouldHandleDictation: k,
        onStartRealtimeSession: void 0,
      }),
      (t[23] = O),
      (t[24] = x),
      (t[25] = C),
      (t[26] = w),
      (t[27] = E),
      (t[28] = A))
    : (A = t[28]);
  let j = nt(A),
    {
      abortDictation: te,
      isDictationStarting: M,
      isDictating: N,
      isTranscribing: P,
    } = j,
    F,
    I;
  (t[29] === te
    ? ((F = t[30]), (I = t[31]))
    : ((F = () => () => te()),
      (I = [te]),
      (t[29] = te),
      (t[30] = F),
      (t[31] = I)),
    (0, Vn.useEffect)(F, I));
  let L = M || N || P,
    R;
  t[32] !== a ||
  t[33] !== L ||
  t[34] !== y ||
  t[35] !== l ||
  t[36] !== s ||
  t[37] !== j
    ? ((R = (e) => {
        (e.preventDefault(), L ? j.stopDictation(`send`) : a || l(s, y));
      }),
      (t[32] = a),
      (t[33] = L),
      (t[34] = y),
      (t[35] = l),
      (t[36] = s),
      (t[37] = j),
      (t[38] = R))
    : (R = t[38]);
  let re;
  t[39] !== te || t[40] !== L
    ? ((re = (e) => {
        e.key === `Escape` &&
          L &&
          (e.preventDefault(), e.stopPropagation(), te());
      }),
      (t[39] = te),
      (t[40] = L),
      (t[41] = re))
    : (re = t[41]);
  let z;
  t[42] === j
    ? (z = t[43])
    : ((z = (0, Hn.jsx)(At, { voiceControls: j })), (t[42] = j), (t[43] = z));
  let B = a || L,
    V;
  t[44] !== p || t[45] !== f || t[46] !== y || t[47] !== d || t[48] !== B
    ? ((V = (0, Hn.jsx)(ln, {
        disabled: B,
        isError: p,
        isLoading: f,
        models: d,
        selectedModel: y,
        onModelChange: h,
      })),
      (t[44] = p),
      (t[45] = f),
      (t[46] = y),
      (t[47] = d),
      (t[48] = B),
      (t[49] = V))
    : (V = t[49]);
  let H;
  t[50] !== n || t[51] !== V || t[52] !== j
    ? ((H = n(j, V)), (t[50] = n), (t[51] = V), (t[52] = j), (t[53] = H))
    : (H = t[53]);
  let ie;
  return (
    t[54] !== R || t[55] !== re || t[56] !== z || t[57] !== H
      ? ((ie = (0, Hn.jsxs)(`form`, {
          ref: ee,
          className: `mx-auto w-full max-w-2xl shrink-0 p-4`,
          onSubmit: R,
          onKeyDownCapture: re,
          children: [z, H],
        })),
        (t[54] = R),
        (t[55] = re),
        (t[56] = z),
        (t[57] = H),
        (t[58] = ie))
      : (ie = t[58]),
    ie
  );
}
var Bn, Vn, Hn;
function Un() {
  return (Un = e(() => {
    ((Bn = Ce()),
      G(),
      (Vn = U()),
      st(),
      cn(),
      s(),
      rt(),
      $e(),
      rn(),
      Ne(),
      ee(),
      je(),
      ue(),
      (Hn = W()));
  }))();
}
function Wn(e) {
  let t = (0, $n.c)(66),
    {
      conversationId: n,
      emptyState: r,
      centeredEmptyState: i,
      placeholder: a,
      defaultModelSlug: o,
      disabled: s,
      isSending: c,
      onUploadFiles: l,
      onSend: u,
      onCancel: p,
    } = e,
    m = i !== void 0 && i,
    h = _e(f),
    _ = te(),
    v = ke(Kt),
    y = s || v,
    b = (0, er.useId)(),
    ee = ie(sn, n),
    x = m && ee == null && !c,
    [S, C] = (0, er.useState)(``),
    T;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = []), (t[0] = T))
    : (T = t[0]);
  let [E, D] = (0, er.useState)(T),
    [O, k] = (0, er.useState)(!1),
    A = (0, er.useRef)(null),
    j = (0, er.useRef)(null),
    M,
    N;
  (t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = () => () => j.current?.controller.abort()),
      (N = []),
      (t[1] = M),
      (t[2] = N))
    : ((M = t[1]), (N = t[2])),
    (0, er.useEffect)(M, N));
  let ne;
  t[3] === E ? (ne = t[4]) : ((ne = E.flatMap(Qn)), (t[3] = E), (t[4] = ne));
  let P = ne,
    F;
  t[5] === E ? (F = t[6]) : ((F = E.some(Zn)), (t[5] = E), (t[6] = F));
  let I = F,
    L = E.length > 0 ? `multiline` : `single-line`,
    R;
  t[7] !== E || t[8] !== y || t[9] !== c
    ? ((R = y || c || E.some(Xn)),
      (t[7] = E),
      (t[8] = y),
      (t[9] = c),
      (t[10] = R))
    : (R = t[10]);
  let z = R,
    B;
  t[11] !== S || t[12] !== P || t[13] !== z
    ? ((B = !z && (!!S.trim() || P.length > 0)),
      (t[11] = S),
      (t[12] = P),
      (t[13] = z),
      (t[14] = B))
    : (B = t[14]);
  let V = B,
    H;
  t[15] !== y || t[16] !== c || t[17] !== l || t[18] !== P || t[19] !== h
    ? ((H = async (e) => {
        if (y || h.get(Kt) || c || j.current != null || !e.length) return;
        let t = e.map(Yn),
          n = {
            controller: new AbortController(),
            uploadIds: new Set(t.map(Jn)),
          };
        ((j.current = n), D((e) => [...e, ...t]));
        try {
          let r = await l(e, n.controller.signal, P);
          n.controller.signal.aborted ||
            D((e) =>
              e.map((e) => {
                let n = t.findIndex((t) => t.uploadId === e.uploadId);
                if (n === -1) return e;
                let i = r[n];
                return i == null
                  ? { ...e, status: `error` }
                  : { ...e, status: `ready`, attachment: i };
              }),
            );
        } catch {
          n.controller.signal.aborted ||
            (n.controller.abort(),
            D((e) =>
              e.map((e) =>
                n.uploadIds.has(e.uploadId) ? { ...e, status: `error` } : e,
              ),
            ));
        }
        j.current === n && (j.current = null);
      }),
      (t[15] = y),
      (t[16] = c),
      (t[17] = l),
      (t[18] = P),
      (t[19] = h),
      (t[20] = H))
    : (H = t[20]);
  let ae = H,
    oe;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((oe = (e) => {
        let t = j.current;
        (t?.uploadIds.delete(e) &&
          t.uploadIds.size === 0 &&
          (t.controller.abort(), (j.current = null)),
          D((t) => t.filter((t) => t.uploadId !== e)));
      }),
      (t[21] = oe))
    : (oe = t[21]);
  let ue = oe,
    U;
  t[22] !== E || t[23] !== u || t[24] !== P || t[25] !== h || t[26] !== z
    ? ((U = async (e, t) => {
        if (h.get(Kt) || z || (!e.trim() && !P.length)) return;
        let n = new Set(E.map(qn));
        await u(
          e,
          P,
          () => {
            (C((t) => (t === e ? `` : t)),
              D((e) => e.filter((e) => !n.has(e.uploadId))));
          },
          t,
        );
      }),
      (t[22] = E),
      (t[23] = u),
      (t[24] = P),
      (t[25] = h),
      (t[26] = z),
      (t[27] = U))
    : (U = t[27]);
  let de = U,
    W = x && `justify-center`,
    fe;
  t[28] === W
    ? (fe = t[29])
    : ((fe = g(`flex h-full min-h-0 flex-col`, W)), (t[28] = W), (t[29] = fe));
  let G;
  t[30] !== n || t[31] !== r || t[32] !== c || t[33] !== x
    ? ((G = x
        ? (0, Z.jsx)(`div`, {
            className: `mx-auto w-full max-w-2xl px-4`,
            children: r,
          })
        : (0, Z.jsx)(dn, {
            presentation: `compact`,
            children: (0, Z.jsx)(`div`, {
              className: `mx-auto w-full max-w-2xl px-4 py-4`,
              children: (0, Z.jsx)(pn, {
                conversationId: n,
                emptyState: c ? null : r,
                paragenEnabled: !1,
                renderMode: `conversation`,
              }),
            }),
          })),
      (t[30] = n),
      (t[31] = r),
      (t[32] = c),
      (t[33] = x),
      (t[34] = G))
    : (G = t[34]);
  let K;
  t[35] === n
    ? (K = t[36])
    : ((K = {
        kind: `chatgpt`,
        conversationId: n,
        routeConversationId: null,
        browserTabMentionConversationId: null,
      }),
      (t[35] = n),
      (t[36] = K));
  let me;
  t[37] !== E ||
  t[38] !== V ||
  t[39] !== y ||
  t[40] !== b ||
  t[41] !== _ ||
  t[42] !== c ||
  t[43] !== v ||
  t[44] !== L ||
  t[45] !== O ||
  t[46] !== p ||
  t[47] !== a ||
  t[48] !== S ||
  t[49] !== z ||
  t[50] !== ae ||
  t[51] !== I
    ? ((me = (e, t) => {
        let n = e.isDictating || e.isTranscribing,
          r = n ? `multiline` : L;
        return (0, Z.jsxs)(Z.Fragment, {
          children: [
            v && (0, Z.jsx)(It, {}),
            (0, Z.jsx)(`label`, {
              className: `sr-only`,
              htmlFor: b,
              children: (0, Z.jsx)(w, {
                id: `gptBuilder.messageLabel`,
                defaultMessage: `Message`,
                description: `Accessible label of the message input in GPT Builder and draft preview conversations`,
              }),
            }),
            (0, Z.jsx)(`input`, {
              ref: A,
              className: `hidden`,
              "aria-label": _.formatMessage({
                id: `gptBuilder.attachFiles`,
                defaultMessage: `Attach files`,
                description: `Accessible label for selecting GPT Builder or preview message attachments`,
              }),
              disabled: y || c || I || n,
              multiple: !0,
              type: `file`,
              onChange: (e) => {
                let t = Array.from(e.currentTarget.files ?? []);
                ((e.currentTarget.value = ``), ae(t));
              },
            }),
            (0, Z.jsx)(Ft, {
              layout: r,
              radiusVariant: r === `multiline` ? `default` : `single-line`,
              children: (0, Z.jsxs)(Ft.Body, {
                layout: r,
                children: [
                  E.length > 0 &&
                    (0, Z.jsx)(Ft.Attachments, {
                      hasVisibleAttachments: !0,
                      children: (0, Z.jsx)(Fn, {
                        attachments: E,
                        onRemove: c ? void 0 : ue,
                      }),
                    }),
                  (0, Z.jsx)(Ft.AdaptiveFooter, {
                    layout: r,
                    isVoiceLayout: n,
                    leadingControls: n
                      ? null
                      : (0, Z.jsx)(Ft.FooterControls, {
                          layout: r,
                          children: (0, Z.jsx)(be, {
                            align: `start`,
                            side: `top`,
                            contentWidth: `menu`,
                            open: O,
                            onOpenChange: k,
                            disabled: y || c || I,
                            triggerButton: (0, Z.jsx)(qe, {
                              active: O,
                              disabled: y || c || I,
                              onOpen: () => k(Kn),
                            }),
                            children: (0, Z.jsx)(le.Item, {
                              onSelect: () => A.current?.click(),
                              children: (0, Z.jsx)(w, {
                                id: `gptBuilder.addPhotosAndFiles`,
                                defaultMessage: `Add photos & files`,
                                description: `Menu action to select images and files to attach to a GPT Builder or preview message`,
                              }),
                            }),
                          }),
                        }),
                    input: (0, Z.jsx)(Ft.Input, {
                      layout: r,
                      children: (0, Z.jsx)(Bt, {
                        minHeight: `1lh`,
                        children: (0, Z.jsx)(`textarea`, {
                          id: b,
                          className: `block field-sizing-content max-h-[inherit] w-full resize-none overflow-y-auto border-0 bg-transparent text-default outline-none placeholder:text-tertiary`,
                          name: `gpt-builder-message`,
                          rows: 1,
                          value: S,
                          disabled: y || c,
                          placeholder:
                            a ??
                            _.formatMessage({
                              id: `gptBuilder.askChatGptPlaceholder`,
                              defaultMessage: `Ask ChatGPT`,
                              description: `Placeholder for the message input in the GPT Builder or draft preview conversation`,
                            }),
                          onChange: (e) => C(e.target.value),
                          onKeyDown: Gn,
                        }),
                      }),
                    }),
                    trailingControls: n
                      ? null
                      : (0, Z.jsxs)(Ft.FooterControls, {
                          layout: r,
                          children: [
                            t,
                            (0, Z.jsx)(ct, {
                              idleIcon: (0, Z.jsx)(pe, {
                                className: `text-default`,
                                icon: { assets: { 16: re, 20: se } },
                              }),
                              isVisible: e.isDictationButtonVisible,
                              isStarting: e.isDictationStarting,
                              isTranscribing: e.isTranscribing,
                              canRetryDictation: e.canRetryDictation,
                              disabled:
                                z ||
                                !e.isDictationSupported ||
                                e.isMicrophoneBusy,
                              retryDictation: e.retryDictation,
                              startDictation: e.startDictation,
                              stopDictation: e.stopDictation,
                            }),
                            (0, Z.jsx)(
                              mt,
                              {
                                ariaLabel: c
                                  ? _.formatMessage({
                                      id: `gptBuilder.stop`,
                                      defaultMessage: `Stop`,
                                      description: `Button that stops the current GPT Builder or preview response`,
                                    })
                                  : _.formatMessage({
                                      id: `gptBuilder.send`,
                                      defaultMessage: `Send`,
                                      description: `Button that sends the message entered in GPT Builder or preview`,
                                    }),
                                disabled: !c && !V,
                                type: c ? `button` : `submit`,
                                Icon: c ? Ae : d,
                                onClick: c ? p : void 0,
                              },
                              c ? `stop` : `send`,
                            ),
                          ],
                        }),
                  }),
                  n &&
                    (0, Z.jsx)(dt, {
                      transcriptionAction: e.transcriptionAction,
                      waveformCanvasRef: e.waveformCanvasRef,
                      stopDictation: e.stopDictation,
                    }),
                ],
              }),
            }),
          ],
        });
      }),
      (t[37] = E),
      (t[38] = V),
      (t[39] = y),
      (t[40] = b),
      (t[41] = _),
      (t[42] = c),
      (t[43] = v),
      (t[44] = L),
      (t[45] = O),
      (t[46] = p),
      (t[47] = a),
      (t[48] = S),
      (t[49] = z),
      (t[50] = ae),
      (t[51] = I),
      (t[52] = me))
    : (me = t[52]);
  let q;
  t[53] !== o || t[54] !== S || t[55] !== de || t[56] !== z || t[57] !== me
    ? ((q = (0, Z.jsx)(zn, {
        defaultModelSlug: o,
        disabled: z,
        prompt: S,
        onPromptChange: C,
        onSubmit: de,
        children: me,
      })),
      (t[53] = o),
      (t[54] = S),
      (t[55] = de),
      (t[56] = z),
      (t[57] = me),
      (t[58] = q))
    : (q = t[58]);
  let J;
  t[59] !== K || t[60] !== q
    ? ((J = (0, Z.jsx)(ce, { scope: Ve, value: K, children: q })),
      (t[59] = K),
      (t[60] = q),
      (t[61] = J))
    : (J = t[61]);
  let Y;
  return (
    t[62] !== fe || t[63] !== G || t[64] !== J
      ? ((Y = (0, Z.jsxs)(`div`, { className: fe, children: [G, J] })),
        (t[62] = fe),
        (t[63] = G),
        (t[64] = J),
        (t[65] = Y))
      : (Y = t[65]),
    Y
  );
}
function Gn(e) {
  e.key === `Enter` &&
    !e.shiftKey &&
    !e.nativeEvent.isComposing &&
    (e.preventDefault(), e.currentTarget.form?.requestSubmit());
}
function Kn(e) {
  return !e;
}
function qn(e) {
  return e.uploadId;
}
function Jn(e) {
  return e.uploadId;
}
function Yn(e) {
  return { uploadId: crypto.randomUUID(), name: e.name, status: `uploading` };
}
function Xn(e) {
  return e.status !== `ready`;
}
function Zn(e) {
  return e.status === `uploading`;
}
function Qn(e) {
  return e.status === `ready` ? [e.attachment] : [];
}
var $n, er, Z;
function tr() {
  return (tr = e(() => {
    (($n = Ce()),
      v(),
      q(),
      L(),
      G(),
      (er = U()),
      D(),
      Mt(),
      fn(),
      ft(),
      on(),
      Be(),
      Jt(),
      Wt(),
      Ze(),
      yt(),
      Se(),
      Oe(),
      oe(),
      b(),
      Ne(),
      un(),
      Rn(),
      Un(),
      (Z = W()));
  }))();
}
function nr(e) {
  return {
    instructions: ``,
    display: { name: ``, description: ``, prompt_starters: [] },
    tools: e
      ? [{ type: `browser` }, { type: `image_gen` }]
      : [{ type: `image_gen` }],
    files: [],
    training_disabled: !1,
  };
}
function rr(e) {
  cr(e);
  let t = [];
  for (let n of e.tools)
    switch (n.type) {
      case `python`:
      case `retrieval`:
      case `browser`:
      case `canvas`:
      case `memory`:
        t.push({ type: n.type });
        break;
      case `dalle`:
      case `image_gen`:
        t.some((e) => e.type === `image_gen`) || t.push({ type: `image_gen` });
        break;
      case `connector`:
        t.push({
          type: `connector`,
          settings: n.settings == null ? null : ur.parse(n.settings),
        });
        break;
      case `context_connector`:
      case `function`:
      case `gizmo_contacts`:
      case `intent`:
      case `parallel_browse`:
      case `plugin`:
      case `plugins_prototype`:
        throw Error(`gpt_builder_tools_unsupported`);
    }
  return {
    instructions: e.gizmo.instructions ?? ``,
    display: {
      name: e.gizmo.display.name,
      description: e.gizmo.display.description ?? ``,
      profile_pic_id: e.gizmo.display.profile_pic_id,
      profile_picture_url: e.gizmo.display.profile_picture_url,
      prompt_starters: e.gizmo.display.prompt_starters,
      emoji: e.gizmo.display.emoji,
      theme: e.gizmo.display.theme,
    },
    tools: t,
    files: e.files.flatMap((e) =>
      e.file_response_type === `full_file_response` && e.file_id
        ? [
            {
              file_id: e.file_id,
              name: e.name ?? e.file_id,
              location: e.location,
              size: e.size,
              type: e.type,
              last_modified: e.last_modified,
              library_file_id: e.library_file_id,
              file_size_tokens: e.file_size_tokens,
            },
          ]
        : [],
    ),
    training_disabled: e.gizmo.training_disabled,
    default_model: e.gizmo.default_model,
  };
}
async function ir(e, t, n, r) {
  if ((lr(e, t, n), wn(r).length > 0)) throw Error(`gpt_builder_invalid_draft`);
  let a = await i.safePost(`/gizmos`, {
    parameters: { query: { gizmo_id: n } },
    requestBody: {
      ...r,
      display: {
        ...r.display,
        prompt_starters:
          r.display.prompt_starters?.filter((e) => e.trim().length > 0) ??
          r.display.prompt_starters,
      },
    },
    additionalHeaders: { [N]: t },
    expectedErrorStatuses: [400, 401, 403, 404, 409],
  });
  return (
    sr(e, t),
    e.query.setData(pr, { accountId: t, gizmoId: a.gizmo.id }, a),
    a
  );
}
async function ar(e, t, n) {
  lr(e, t, n);
  let r = await i.safePost(`/gizmos/{gizmo_id}/promote`, {
    parameters: { path: { gizmo_id: n } },
    requestBody: { sharing: [{ type: `private` }] },
    additionalHeaders: { [N]: t },
    expectedErrorStatuses: [400, 401, 403, 404, 409],
  });
  if ((sr(e, t), r.error != null || r.resource == null))
    throw Error(r.error ?? `gpt_promotion_failed`);
  return (
    await e.queryClient.invalidateQueries({
      queryKey: [`chatgpt-gizmos`],
      predicate: ({ queryKey: e }) => e[1] !== `builder-draft`,
    }),
    r.resource
  );
}
async function or(e, t, n, r) {
  for (let a = 0; ; a++) {
    sr(e, t);
    let o = await i.safeGet(`/files/download/{file_id}`, {
      parameters: {
        path: { file_id: r },
        query: { gizmo_id: n, download_intent: !1 },
      },
      additionalHeaders: { [N]: t },
      expectedErrorStatuses: [401, 403, 404],
    });
    if ((sr(e, t), `download_url` in o && o.download_url !== ``))
      return o.download_url;
    let s = dr[a];
    if (o.status !== `retry` || s == null)
      throw Error(`gpt_profile_picture_unavailable`);
    await new Promise((e) => setTimeout(e, s));
  }
}
function sr(e, t) {
  if (e.get(J) !== t) throw Error(`gpt_builder_account_changed`);
}
function cr(e) {
  if (e.tools.some((e) => !fr.has(e.type)))
    throw Error(`gpt_builder_tools_unsupported`);
}
function lr(e, t, r) {
  sr(e, t);
  let i = e.get(Ee, `2513446768`),
    a = r == null ? `disable_gpt_creation` : `disable_gpt_updates`;
  if (i == null || i.value[a] === !0) throw Error(a);
  if (r != null) {
    let i = e.query.getData(pr, { accountId: t, gizmoId: r });
    if (
      (i != null && cr(i),
      i?.gizmo.migrated_plugin_id && e.get(n, `2160578039`))
    )
      throw Error(`gpt_migrated_to_plugin`);
  }
}
var ur, dr, fr, pr;
function mr() {
  return (mr = e(() => {
    (G(),
      De(),
      we(),
      ve(),
      m(),
      b(),
      ae(),
      k(),
      En(),
      (ur = j({ action_ids: P(_()).nullish() })),
      (dr = [250, 500, 1e3, 2e3, 4e3]),
      (fr = new Set([
        `python`,
        `retrieval`,
        `browser`,
        `canvas`,
        `memory`,
        `dalle`,
        `image_gen`,
        `connector`,
      ])),
      (pr = Y(f, ({ accountId: e, gizmoId: t }, { scope: n }) => ({
        queryKey: [`chatgpt-gizmos`, `builder-draft`, e, t],
        staleTime: 0,
        refetchOnWindowFocus: !1,
        queryFn: async ({ signal: r }) => {
          sr(n, e);
          let a = await i.safeGet(`/gizmos/{gizmo_id_or_short_url}`, {
            parameters: {
              path: { gizmo_id_or_short_url: t },
              query: { draft: !0 },
            },
            additionalHeaders: { [N]: e },
            expectedErrorStatuses: [401, 403, 404],
            signal: r,
          });
          return (sr(n, e), cr(a), a);
        },
      }))));
  }))();
}
async function hr(e, t, n, r, i) {
  Sr(e, t, i);
  let a = await e.query.fetch(wr, t);
  Sr(e, t, i);
  let o = r.some((e) => br(a, e.name ?? ``, e.type) === `code_interpreter`);
  return {
    ...n,
    files: [...n.files, ...r],
    tools:
      o && !n.tools?.some((e) => e.type === `python`)
        ? [...(n.tools ?? []), { type: `python` }]
        : n.tools,
  };
}
function gr(e, t, n, r, i) {
  return yr(e, t, r, i, n);
}
function _r(e, t, n, r) {
  return yr(e, t, n, r);
}
async function vr(e, t, n, r, i) {
  return (
    Sr(e, t, i),
    xr(e, t, n, r, i, {
      entrySurface: `gizmo_editor`,
      indexForRetrieval:
        br(await e.query.fetch(wr, t), r.name, r.type) === `retrieval`,
    })
  );
}
async function yr(e, t, n, r, i) {
  let a = () => Sr(e, t, r);
  a();
  let o = i == null ? null : await e.query.fetch(wr, t);
  a();
  for (let e of n) if (e.size > We) throw Error(`gpt_builder_file_too_large`);
  let s = [];
  for (let c = 0; c < n.length; c += 5) {
    let l = await Promise.all(
      n.slice(c, c + 5).map(async (n) => {
        a();
        let s = await Ot(e, n, r);
        a();
        let c = K(s) ? await Ct(s, r) : { file: s };
        a();
        let [l, u] = await Promise.all([
          i == null
            ? jt(e, c.file, { beforeRequest: a, signal: r, storeInLibrary: !1 })
            : xr(e, t, i, c.file, r, {
                entrySurface: `chat_composer`,
                indexForRetrieval:
                  o != null && br(o, c.file.name, c.file.type) === `retrieval`,
              }).then((e) => ({
                id: e.file_id,
                libraryFileId: e.library_file_id ?? void 0,
                mimeType: c.file.type || null,
                name: e.name ?? c.file.name,
                size: c.file.size,
              })),
          ut(c.file),
        ]);
        return (
          a(),
          {
            ...l,
            height: c.height ?? u?.height,
            previewSrc: u?.previewSrc,
            width: c.width ?? u?.width,
          }
        );
      }),
    );
    s.push(...l);
  }
  return s;
}
function br(e, t, n) {
  let r = (0, Cr.lookup)(t) || n || ``;
  return e.accepted_mime_types?.includes(r)
    ? e.type
    : e.image_mime_types?.includes(r)
      ? `multimodal`
      : `code_interpreter`;
}
async function xr(e, t, n, r, i, { entrySurface: a, indexForRetrieval: o }) {
  let s = () => {
    Sr(e, t, i);
  };
  if ((s(), r.size > We)) throw Error(`gpt_builder_file_too_large`);
  let c = r.type || null,
    { file_id: l, upload_url: u } = await St(
      {
        entry_surface: a,
        file_name: r.name,
        file_size: r.size,
        mime_type: c,
        use_case: `gizmo`,
        gizmo_id: n,
        reset_rate_limits: !1,
        timezone_offset_min: new Date().getTimezoneOffset(),
      },
      i,
    );
  (s(),
    await $t(e, {
      file: r,
      fileId: l,
      fileName: r.name,
      contentType: c,
      uploadUrl: u,
      signal: i,
    }),
    s());
  let d = await Pe(
    {
      entry_surface: a,
      file_id: l,
      file_name: r.name,
      mime_type: c,
      use_case: `gizmo`,
      gizmo_id: n,
      index_for_retrieval: o,
    },
    { unhandledMimeTypePolicy: `reject`, signal: i },
  );
  return (
    s(),
    {
      file_id: l,
      name: d.libraryFileName ?? r.name,
      library_file_id: d.libraryFileId,
      location: `fs`,
      size: r.size,
      type: c,
      last_modified: r.lastModified,
    }
  );
}
function Sr(e, t, n) {
  if ((n.throwIfAborted(), e.get(J) !== t))
    throw Error(`gpt_builder_account_changed`);
}
var Cr, wr;
function Tr() {
  return (Tr = e(() => {
    (G(),
      (Cr = S()),
      De(),
      ve(),
      ot(),
      it(),
      s(),
      m(),
      an(),
      Nt(),
      b(),
      p(),
      (wr = Y(f, (e) => ({
        queryKey: [`chatgpt-gizmos`, `upload-model`, e],
        staleTime: B.FIVE_MINUTES,
        queryFn: async ({ signal: t }) => {
          let n = E(
              await i.safeGet(`/models`, {
                parameters: {
                  query: { is_gizmo: !0, iim: !1, include_icons: !1 },
                },
                additionalHeaders: { [N]: e },
                signal: t,
              }),
            ),
            r =
              n.modelConfigBySlug?.[`gpt-4o`] ??
              n.modelConfigBySlug?.[n.defaultModelSlug];
          if (r?.attachments == null)
            throw Error(`gpt_builder_upload_model_unavailable`);
          return r.attachments;
        },
      }))));
  }))();
}
function Er(e) {
  let t = (0, Dr.c)(46),
    {
      gizmoId: n,
      accountId: i,
      defaultModelSlug: a,
      disabled: o,
      name: s,
      description: c,
      avatarUrl: l,
    } = e,
    u = _e(f),
    d = te(),
    p = r(),
    m;
  t[0] === u ? (m = t[1]) : ((m = () => Vt(u)), (t[0] = u), (t[1] = m));
  let [h] = (0, Or.useState)(m),
    [g, _] = (0, Or.useState)(!1),
    [v, y] = (0, Or.useState)(!1),
    b = (0, Or.useRef)(null),
    ee = (0, Or.useRef)(null),
    x,
    S;
  (t[2] !== h || t[3] !== p || t[4] !== u
    ? ((x = () => () => {
        (b.current?.abort(),
          queueMicrotask(() => {
            if (p()) return;
            let e = () => Nn(u, h);
            ee.current == null ? e() : ee.current.then(e, e);
          }));
      }),
      (S = [u, h, p]),
      (t[2] = h),
      (t[3] = p),
      (t[4] = u),
      (t[5] = x),
      (t[6] = S))
    : ((x = t[5]), (S = t[6])),
    (0, Or.useEffect)(x, S));
  let C;
  t[7] === v
    ? (C = t[8])
    : ((C =
        v &&
        (0, kr.jsx)(Zt, {
          type: `error`,
          role: `alert`,
          content: (0, kr.jsx)(w, {
            id: `gptBuilder.previewError`,
            defaultMessage: `The preview could not respond. Try sending your message again.`,
            description: `Error when a draft GPT preview request fails, asking the user to send their message again`,
          }),
        })),
      (t[7] = v),
      (t[8] = C));
  let T = n ?? `new`,
    E = l ?? null,
    D;
  t[9] !== s || t[10] !== T || t[11] !== E
    ? ((D = (0, kr.jsx)(Dt, {
        className: `size-12`,
        customGpt: { id: T, name: s, iconUrl: E },
        presentation: `avatar`,
      })),
      (t[9] = s),
      (t[10] = T),
      (t[11] = E),
      (t[12] = D))
    : (D = t[12]);
  let O;
  t[13] === s
    ? (O = t[14])
    : ((O =
        s &&
        (0, kr.jsx)(`h2`, { className: `text-xl font-semibold`, children: s })),
      (t[13] = s),
      (t[14] = O));
  let k;
  t[15] === c
    ? (k = t[16])
    : ((k =
        c && (0, kr.jsx)(`p`, { className: `text-secondary`, children: c })),
      (t[15] = c),
      (t[16] = k));
  let A;
  t[17] !== D || t[18] !== O || t[19] !== k
    ? ((A = (0, kr.jsxs)(`div`, {
        className: `flex flex-col items-center gap-2 text-center`,
        children: [D, O, k],
      })),
      (t[17] = D),
      (t[18] = O),
      (t[19] = k),
      (t[20] = A))
    : (A = t[20]);
  let j;
  t[21] !== n || t[22] !== d
    ? ((j =
        n == null
          ? d.formatMessage({
              id: `gptBuilder.previewStartDefining`,
              defaultMessage: `Start by defining your GPT`,
              description: `Disabled preview message input placeholder before a GPT draft has been created`,
            })
          : void 0),
      (t[21] = n),
      (t[22] = d),
      (t[23] = j))
    : (j = t[23]);
  let M = o || n == null,
    N;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = () => b.current?.abort()), (t[24] = N))
    : (N = t[24]);
  let ne;
  t[25] !== i || t[26] !== u
    ? ((ne = async (e, t, n) => {
        if (e.length + n.length > Xt(u)) throw Error(`gpt_builder_file_limit`);
        return _r(u, i, e, t);
      }),
      (t[25] = i),
      (t[26] = u),
      (t[27] = ne))
    : (ne = t[27]);
  let P;
  t[28] !== h || t[29] !== o || t[30] !== n || t[31] !== p || t[32] !== u
    ? ((P = async (e, t, r, i) => {
        if (n == null || b.current != null || o) return;
        let a = new AbortController();
        return (
          (b.current = a),
          _(!0),
          y(!1),
          (async () => {
            try {
              ee.current = Mn(u, {
                conversationId: h,
                prompt: e,
                attachments: t,
                model: i,
                onAccepted: r,
                mode: { kind: `gizmo_test`, gizmo_id: n },
                startupSignal: a.signal,
                isSubmissionCurrent: p,
              });
              let o = await ee.current;
              p() && !a.signal.aborted && y(o?.status === `failed`);
            } catch {
              p() && !a.signal.aborted && y(!0);
            }
          })().finally(() => {
            ((b.current = null), (ee.current = null), p() && _(!1));
          })
        );
      }),
      (t[28] = h),
      (t[29] = o),
      (t[30] = n),
      (t[31] = p),
      (t[32] = u),
      (t[33] = P))
    : (P = t[33]);
  let F;
  t[34] !== h ||
  t[35] !== a ||
  t[36] !== g ||
  t[37] !== A ||
  t[38] !== j ||
  t[39] !== M ||
  t[40] !== ne ||
  t[41] !== P
    ? ((F = (0, kr.jsx)(`div`, {
        className: `min-h-0 flex-1`,
        children: (0, kr.jsx)(Wn, {
          conversationId: h,
          defaultModelSlug: a,
          centeredEmptyState: !0,
          emptyState: A,
          placeholder: j,
          disabled: M,
          isSending: g,
          onCancel: N,
          onUploadFiles: ne,
          onSend: P,
        }),
      })),
      (t[34] = h),
      (t[35] = a),
      (t[36] = g),
      (t[37] = A),
      (t[38] = j),
      (t[39] = M),
      (t[40] = ne),
      (t[41] = P),
      (t[42] = F))
    : (F = t[42]);
  let I;
  return (
    t[43] !== F || t[44] !== C
      ? ((I = (0, kr.jsxs)(`div`, {
          className: `flex h-full min-h-0 flex-col`,
          children: [C, F],
        })),
        (t[43] = F),
        (t[44] = C),
        (t[45] = I))
      : (I = t[45]),
    I
  );
}
var Dr, Or, kr;
function Ar() {
  return (Ar = e(() => {
    ((Dr = Ce()),
      G(),
      (Or = U()),
      D(),
      Rt(),
      ft(),
      tn(),
      Ht(),
      b(),
      je(),
      Pn(),
      tr(),
      Tr(),
      (kr = W()));
  }))();
}
function jr(e, t, n) {
  let r = { draft: e, resource: t, saveState: `saved` },
    i = t == null ? null : e,
    a = null,
    o,
    s = new Set(),
    c = () => s.forEach((e) => e()),
    l = () => (
      clearTimeout(o),
      (o = void 0),
      a ??
        (r.draft === i && r.resource != null
          ? Promise.resolve(r.resource)
          : ((r = { ...r, saveState: `saving` }),
            c(),
            (a = (async () => {
              try {
                for (;;) {
                  let e =
                      r.resource == null &&
                      r.draft.display.profile_pic_id != null
                        ? {
                            ...r.draft,
                            display: {
                              ...r.draft.display,
                              profile_pic_id: void 0,
                              profile_picture_url: void 0,
                            },
                          }
                        : r.draft,
                    t = await n(e, r.resource?.gizmo.id);
                  if (((i = e), (r = { ...r, resource: t }), i === r.draft))
                    return ((r = { ...r, saveState: `saved` }), t);
                  c();
                }
              } catch (e) {
                throw ((r = { ...r, saveState: `error` }), e);
              } finally {
                ((a = null), c());
              }
            })()),
            a))
    );
  return {
    getSnapshot: () => r,
    subscribe: (e) => (s.add(e), () => s.delete(e)),
    change: (e) => {
      ((r = { ...r, draft: e, saveState: `saving` }),
        c(),
        clearTimeout(o),
        (o = setTimeout(() => {
          l().catch(() => {});
        }, 750)));
    },
    flush: l,
    cancelScheduledSave: () => clearTimeout(o),
  };
}
function Mr() {
  let e = (0, Vr.c)(2),
    t = ke(J),
    n;
  return (
    e[0] === t
      ? (n = e[1])
      : ((n =
          t == null
            ? (0, $.jsx)(at, { debugName: `GptBuilderAccount` })
            : (0, $.jsx)(_n, {
                loadingFallback: (0, $.jsx)(at, {
                  debugName: `GptBuilderAccess`,
                }),
                unavailableFallback: (0, $.jsx)(Lt, {
                  layout: `page`,
                  title: (0, $.jsx)(w, {
                    id: `gptBuilder.accessUnavailable`,
                    defaultMessage: `GPT creation is unavailable for this account`,
                    description: `Message shown when GPT creation eligibility cannot be verified or the current account does not have access`,
                  }),
                }),
                children: (0, $.jsx)(Nr, { accountId: t }, t),
              })),
        (e[0] = t),
        (e[1] = n)),
    n
  );
}
function Nr(e) {
  let t = (0, Vr.c)(22),
    { accountId: n } = e,
    [r] = de(),
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = () => r.get(`gizmo`)), (t[0] = r), (t[1] = i));
  let [a] = (0, Q.useState)(i),
    { data: o } = ie(gn, n),
    s = a ?? ``,
    c;
  t[2] !== n || t[3] !== s
    ? ((c = { accountId: n, gizmoId: s }), (t[2] = n), (t[3] = s), (t[4] = c))
    : (c = t[4]);
  let l = a != null,
    u;
  t[5] === l ? (u = t[6]) : ((u = { enabled: l }), (t[5] = l), (t[6] = u));
  let { data: d, isPending: f, error: p, refetch: m } = ie(pr, c, u);
  if (o == null || (a != null && f)) {
    let e;
    return (
      t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(at, { debugName: `GptBuilderDraft` })), (t[7] = e))
        : (e = t[7]),
      e
    );
  }
  if (a != null && (p != null || d == null)) {
    let e;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(w, {
          id: `gptBuilder.loadError`,
          defaultMessage: `Couldn't load this GPT draft`,
          description: `Error shown when reopening a GPT creation draft fails or access is denied`,
        })),
        (t[8] = e))
      : (e = t[8]);
    let n;
    t[9] === m ? (n = t[10]) : ((n = () => void m()), (t[9] = m), (t[10] = n));
    let r;
    t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, $.jsx)(w, {
          id: `gptBuilder.reload`,
          defaultMessage: `Try again`,
          description: `Button that retries loading a GPT creation draft`,
        })),
        (t[11] = r))
      : (r = t[11]);
    let i;
    return (
      t[12] === n
        ? (i = t[13])
        : ((i = (0, $.jsx)(Lt, {
            layout: `page`,
            title: e,
            actions: (0, $.jsx)(x, { onClick: n, children: r }),
          })),
          (t[12] = n),
          (t[13] = i)),
      i
    );
  }
  if (d != null && (d.gizmo.live_version ?? 0) > 0) {
    let e;
    return (
      t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(Lt, {
            layout: `page`,
            title: (0, $.jsx)(w, {
              id: `gptBuilder.alreadyPublished`,
              defaultMessage: `This GPT is already published`,
              description: `Message when a user opens the creation-only GPT builder with an already-published GPT`,
            }),
          })),
          (t[14] = e))
        : (e = t[14]),
      e
    );
  }
  let h = d ?? null,
    g;
  t[15] !== o.account.structure || t[16] !== o.features
    ? ((g =
        o.account.structure !== `workspace` ||
        o.features?.includes(`browsing_available`) === !0),
      (t[15] = o.account.structure),
      (t[16] = o.features),
      (t[17] = g))
    : (g = t[17]);
  let _;
  return (
    t[18] !== n || t[19] !== h || t[20] !== g
      ? ((_ = (0, $.jsx)(Pr, {
          accountId: n,
          initialResource: h,
          browsingAllowed: g,
        })),
        (t[18] = n),
        (t[19] = h),
        (t[20] = g),
        (t[21] = _))
      : (_ = t[21]),
    _
  );
}
function Pr(e) {
  let n = (0, Vr.c)(113),
    { accountId: i, initialResource: a, browsingAllowed: o } = e,
    s = _e(f),
    c = te(),
    l = me(),
    u = r(),
    d = ie(Ee, `2513446768`),
    p;
  n[0] !== i ||
  n[1] !== o ||
  n[2] !== a ||
  n[3] !== u ||
  n[4] !== l ||
  n[5] !== s
    ? ((p = () =>
        jr(a == null ? nr(o) : rr(a), a, async (e, t) => {
          let n = await ir(s, i, t, e);
          return (
            t == null &&
              u() &&
              l(
                {
                  pathname: zt,
                  search: new URLSearchParams({ gizmo: n.gizmo.id }).toString(),
                },
                { replace: !0 },
              ),
            n
          );
        })),
      (n[0] = i),
      (n[1] = o),
      (n[2] = a),
      (n[3] = u),
      (n[4] = l),
      (n[5] = s),
      (n[6] = p))
    : (p = n[6]);
  let [m] = (0, Q.useState)(p),
    {
      draft: h,
      resource: g,
      saveState: _,
    } = (0, Q.useSyncExternalStore)(m.subscribe, m.getSnapshot, m.getSnapshot),
    v;
  n[7] === s ? (v = n[8]) : ((v = () => Vt(s)), (n[7] = s), (n[8] = v));
  let [y] = (0, Q.useState)(v),
    b;
  n[9] !== a || n[10] !== m
    ? ((b = () => ({
        context_message: bn(m.getSnapshot().draft),
        model_slug: `gpt-4o`,
        enabled_tools: [
          { tool_id: a == null ? `gizmo_creator` : `gizmo_editor` },
        ],
      })),
      (n[9] = a),
      (n[10] = m),
      (n[11] = b))
    : (b = n[11]);
  let [ee] = (0, Q.useState)(b),
    x = (0, Q.useRef)(h),
    S = (0, Q.useRef)(null),
    C = (0, Q.useRef)(null),
    T = (0, Q.useRef)(null),
    [E, D] = (0, Q.useState)(!1),
    [O, k] = (0, Q.useState)(!1),
    [A, j] = (0, Q.useState)(!1),
    [M, N] = (0, Q.useState)(null),
    [ne, P] = (0, Q.useState)(a?.gizmo.display.profile_picture_url ?? void 0),
    F =
      ne ??
      (g?.gizmo.display.profile_pic_id === h.display.profile_pic_id
        ? (g?.gizmo.display.profile_picture_url ?? void 0)
        : void 0),
    I = d?.value.disable_gizmo_magic_create === !0,
    L =
      d == null ||
      (g == null
        ? d.value.disable_gpt_creation === !0
        : d.value.disable_gpt_updates === !0),
    R = E || O || A,
    re;
  n[12] === h ? (re = n[13]) : ((re = wn(h)), (n[12] = h), (n[13] = re));
  let z = re.length > 0,
    B = g?.project_file_limits?.max_file_limit,
    V;
  n[14] !== a || n[15] !== c
    ? ((V = () => {
        if (a == null)
          return c.formatMessage(
            {
              id: `gptBuilder.welcomeParagraphs`,
              defaultMessage: `Hi! I'll help you build a new GPT. You can say something like, "make a creative who helps generate visuals for new products" or "make a software engineer who helps format my code."{paragraphBreak}What would you like to make?`,
              description: `GPT Builder's introductory message asking the user to describe the new GPT they want to create; quoted phrases are example requests. The paragraphBreak separates the introduction from the final question.`,
            },
            {
              paragraphBreak: `

`,
            },
          );
        let { gizmo: e } = a;
        return e.display.name !== `` &&
          e.display.description != null &&
          (e.instructions ?? ``) !== `` &&
          e.display.profile_picture_url != null
          ? c.formatMessage(
              {
                id: `gptBuilder.welcomeBackCompleted`,
                defaultMessage: `Welcome back! Is there anything {name} should be doing better? Anything you'd like to change?`,
                description: `GPT Builder's greeting when the creator reopens a saved draft with a name, description, instructions, and profile picture. It invites further improvements. The name placeholder is the GPT's saved name.`,
              },
              { name: e.display.name },
            )
          : c.formatMessage({
              id: `gptBuilder.welcomeBackUnfinished`,
              defaultMessage: `You're back! Let's continue where we left off…`,
              description: `GPT Builder's greeting when the creator reopens a saved draft that still lacks a name, description, instructions, or profile picture. It invites the creator to continue configuring the GPT.`,
            });
      }),
      (n[14] = a),
      (n[15] = c),
      (n[16] = V))
    : (V = n[16]);
  let [H] = (0, Q.useState)(V),
    ae;
  (n[17] === m
    ? (ae = n[18])
    : ((ae = (e) => {
        m.getSnapshot().saveState !== `saved` && e.preventDefault();
      }),
      (n[17] = m),
      (n[18] = ae)),
    t(ae));
  let oe, se;
  (n[19] !== y || n[20] !== u || n[21] !== m || n[22] !== s
    ? ((oe = () => () => {
        (S.current?.abort(),
          T.current?.abort(),
          m.cancelScheduledSave(),
          m.getSnapshot().saveState === `saving` && m.flush().catch(Br),
          queueMicrotask(() => {
            if (u()) return;
            let e = () => Nn(s, y);
            C.current == null ? e() : C.current.then(e, e);
          }));
      }),
      (se = [m, s, y, u]),
      (n[19] = y),
      (n[20] = u),
      (n[21] = m),
      (n[22] = s),
      (n[23] = oe),
      (n[24] = se))
    : ((oe = n[23]), (se = n[24])),
    (0, Q.useEffect)(oe, se));
  let ce;
  n[25] === L
    ? (ce = n[26])
    : ((ce =
        L &&
        (0, $.jsx)(Zt, {
          type: `warning`,
          content: (0, $.jsx)(w, {
            id: `gptBuilder.unavailable`,
            defaultMessage: `GPT creation and editing are currently unavailable`,
            description: `Notice that retirement settings prevent changes to the GPT draft`,
          }),
        })),
      (n[25] = L),
      (n[26] = ce));
  let le;
  n[27] !== M || n[28] !== B
    ? ((le =
        M != null &&
        (0, $.jsx)(Zt, {
          type: `error`,
          role: `alert`,
          content: (0, $.jsxs)($.Fragment, {
            children: [
              M === `picture` &&
                (0, $.jsx)(w, {
                  id: `gptBuilder.pictureError`,
                  defaultMessage: `Your changes were saved, but the profile picture preview could not load`,
                  description: `Nonfatal error when a generated GPT profile picture was saved but its preview could not be downloaded`,
                }),
              M === `publish` &&
                (0, $.jsx)(w, {
                  id: `gptBuilder.publishError`,
                  defaultMessage: `Your GPT could not be published. Your draft is still saved.`,
                  description: `Error when publishing a GPT fails; the saved draft is retained so publishing can be retried`,
                }),
              M === `upload` &&
                (0, $.jsx)(w, {
                  id: `gptBuilder.uploadError`,
                  defaultMessage: `A file could not be added. Try uploading it again.`,
                  description: `Error when uploading or attaching a knowledge file to the GPT draft fails`,
                }),
              M === `uploadLimit` &&
                B != null &&
                (0, $.jsx)(w, {
                  id: `gptBuilder.uploadLimitError`,
                  defaultMessage: `This GPT can have up to {limit, plural, one {# knowledge file} other {# knowledge files}}. Remove a file or choose fewer files`,
                  description: `Error when a selected batch of knowledge files exceeds the GPT's total file limit; limit is the maximum total number of attached files`,
                  values: { limit: B },
                }),
              M === `conversation` &&
                (0, $.jsx)(w, {
                  id: `gptBuilder.conversationError`,
                  defaultMessage: `The builder could not respond. Try sending your message again.`,
                  description: `Error when GPT Builder fails to respond, asking the user to send their message again`,
                }),
            ],
          }),
        })),
      (n[27] = M),
      (n[28] = B),
      (n[29] = le))
    : (le = n[29]);
  let ue = m.change,
    U = g != null,
    de = R || L,
    W;
  n[30] === m
    ? (W = n[31])
    : ((W = () => void m.flush().catch(zr)), (n[30] = m), (n[31] = W));
  let G;
  n[32] !== l || n[33] !== m
    ? ((G = () => {
        m.getSnapshot().saveState === `saved`
          ? l(`/gpts`)
          : m
              .flush()
              .then(() => l(`/gpts`))
              .catch(Rr);
      }),
      (n[32] = l),
      (n[33] = m),
      (n[34] = G))
    : (G = n[34]);
  let K;
  n[35] !== i ||
  n[36] !== L ||
  n[37] !== R ||
  n[38] !== u ||
  n[39] !== l ||
  n[40] !== m ||
  n[41] !== s
    ? ((K = () => {
        R ||
          L ||
          (k(!0),
          N(null),
          m
            .flush()
            .then((e) => ar(s, i, e.gizmo.id))
            .then((e) => {
              u() && l(fe(e.gizmo.short_url ?? e.gizmo.id));
            })
            .catch(() => {
              u() && N(`publish`);
            })
            .finally(() => {
              u() && k(!1);
            }));
      }),
      (n[35] = i),
      (n[36] = L),
      (n[37] = R),
      (n[38] = u),
      (n[39] = l),
      (n[40] = m),
      (n[41] = s),
      (n[42] = K))
    : (K = n[42]);
  let pe;
  n[43] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((pe = () => T.current?.abort()), (n[43] = pe))
    : (pe = n[43]);
  let q;
  n[44] !== i ||
  n[45] !== L ||
  n[46] !== z ||
  n[47] !== R ||
  n[48] !== u ||
  n[49] !== m ||
  n[50] !== s
    ? ((q = (e) => {
        if (R || L || z || T.current != null) return;
        let t = new AbortController();
        ((T.current = t),
          j(!0),
          N(null),
          (async () => {
            let n = await m.flush();
            t.signal.throwIfAborted();
            let r = n.project_file_limits?.max_file_limit;
            if (
              r != null &&
              m.getSnapshot().draft.files.length + e.length > r
            ) {
              N(`uploadLimit`);
              return;
            }
            for (let r of e) {
              t.signal.throwIfAborted();
              let e = await vr(s, i, n.gizmo.id, r, t.signal),
                a = m.getSnapshot().draft;
              (m.change(await hr(s, i, a, [e], t.signal)), await m.flush());
            }
          })()
            .catch(() => {
              u() && !t.signal.aborted && N(`upload`);
            })
            .finally(() => {
              ((T.current = null), u() && j(!1));
            }));
      }),
      (n[44] = i),
      (n[45] = L),
      (n[46] = z),
      (n[47] = R),
      (n[48] = u),
      (n[49] = m),
      (n[50] = s),
      (n[51] = q))
    : (q = n[51]);
  let Y;
  n[52] === H
    ? (Y = n[53])
    : ((Y = (0, $.jsx)(`p`, {
        className: `whitespace-pre-line text-default`,
        children: H,
      })),
      (n[52] = H),
      (n[53] = Y));
  let he = L || I || O || A || z,
    ge;
  n[54] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ge = () => S.current?.abort()), (n[54] = ge))
    : (ge = n[54]);
  let ve;
  n[55] !== i || n[56] !== m || n[57] !== s
    ? ((ve = async (e, t, n) => {
        N(null);
        let r = await m.flush();
        t.throwIfAborted();
        let a = m.getSnapshot().draft.files,
          o = n.filter((e) => !a.some((t) => t.file_id === e.id)),
          c = r.project_file_limits?.max_file_limit;
        if (
          e.length + n.length > Xt(s) ||
          (c != null && a.length + o.length + e.length > c)
        )
          throw (N(`uploadLimit`), Error(`gpt_builder_file_limit`));
        return gr(s, i, r.gizmo.id, e, t);
      }),
      (n[55] = i),
      (n[56] = m),
      (n[57] = s),
      (n[58] = ve))
    : (ve = n[58]);
  let ye;
  n[59] !== i ||
  n[60] !== ee ||
  n[61] !== y ||
  n[62] !== L ||
  n[63] !== z ||
  n[64] !== u ||
  n[65] !== I ||
  n[66] !== m ||
  n[67] !== s ||
  n[68] !== H
    ? ((ye = async (e, t, n, r) => {
        if (S.current != null || L || z || I) return;
        let a = new AbortController();
        return (
          (S.current = a),
          D(!0),
          N(null),
          (async () => {
            try {
              let o = m.getSnapshot().draft,
                c = t
                  .filter((e) => !o.files.some((t) => t.file_id === e.id))
                  .map(Lr);
              if (c.length > 0) {
                let e =
                  m.getSnapshot().resource?.project_file_limits?.max_file_limit;
                if (e != null && o.files.length + c.length > e) {
                  N(`uploadLimit`);
                  return;
                }
                m.change(await hr(s, i, o, c, a.signal));
              }
              await m.flush();
              let l = m.getSnapshot();
              C.current = Mn(s, {
                conversationId: y,
                prompt: e,
                attachments: t,
                model: r,
                onAccepted: () => {
                  ((x.current = l.draft), n());
                },
                mode: {
                  kind: `gizmo_magic_create`,
                  gizmo_id: l.resource?.gizmo.id,
                  behavior_overrides: ee,
                },
                contextMessages: xn(
                  { ...x.current, files: [...x.current.files, ...c] },
                  l.draft,
                  Xt(s),
                ),
                initialAssistantMessage: H,
                startupSignal: a.signal,
                isSubmissionCurrent: () => u() && s.get(J) === i,
              });
              let d = await C.current;
              if (!u() || a.signal.aborted) return;
              if (d?.status !== `completed`) {
                N(`conversation`);
                return;
              }
              let f = vn(d.messages),
                p = f == null ? l.draft : yn(m.getSnapshot().draft, f);
              if (((x.current = p), f != null)) {
                (f.profile_pic_file_id != null && P(void 0), m.change(p));
                let e;
                try {
                  e = await m.flush();
                } catch {
                  return;
                }
                if (f.profile_pic_file_id != null)
                  try {
                    let t = await or(s, i, e.gizmo.id, f.profile_pic_file_id);
                    u() &&
                      m.getSnapshot().draft.display.profile_pic_id ===
                        f.profile_pic_file_id &&
                      P(t);
                  } catch {
                    u() && N(`picture`);
                  }
              }
            } catch {
              u() && !a.signal.aborted && N(`conversation`);
            }
          })().finally(() => {
            ((S.current = null), (C.current = null), u() && D(!1));
          })
        );
      }),
      (n[59] = i),
      (n[60] = ee),
      (n[61] = y),
      (n[62] = L),
      (n[63] = z),
      (n[64] = u),
      (n[65] = I),
      (n[66] = m),
      (n[67] = s),
      (n[68] = H),
      (n[69] = ye))
    : (ye = n[69]);
  let be;
  n[70] !== y ||
  n[71] !== E ||
  n[72] !== Y ||
  n[73] !== he ||
  n[74] !== ve ||
  n[75] !== ye
    ? ((be = (0, $.jsx)(Wn, {
        conversationId: y,
        emptyState: Y,
        disabled: he,
        isSending: E,
        onCancel: ge,
        onUploadFiles: ve,
        onSend: ye,
      })),
      (n[70] = y),
      (n[71] = E),
      (n[72] = Y),
      (n[73] = he),
      (n[74] = ve),
      (n[75] = ye),
      (n[76] = be))
    : (be = n[76]);
  let xe;
  n[77] !== g?.files ||
  n[78] !== g?.gizmo.default_model ||
  n[79] !== g?.gizmo.id ||
  n[80] !== g?.gizmo.instructions ||
  n[81] !== g?.tools
    ? ((xe = JSON.stringify({
        id: g?.gizmo.id,
        instructions: g?.gizmo.instructions,
        tools: g?.tools.map(Ir),
        files: g?.files.map(Fr),
        model: g?.gizmo.default_model,
      })),
      (n[77] = g?.files),
      (n[78] = g?.gizmo.default_model),
      (n[79] = g?.gizmo.id),
      (n[80] = g?.gizmo.instructions),
      (n[81] = g?.tools),
      (n[82] = xe))
    : (xe = n[82]);
  let Se = g?.gizmo.id,
    Ce = g?.gizmo.default_model ?? void 0,
    we = L || R || _ !== `saved`,
    Te;
  n[83] !== i ||
  n[84] !== h.display.description ||
  n[85] !== h.display.name ||
  n[86] !== F ||
  n[87] !== xe ||
  n[88] !== Se ||
  n[89] !== Ce ||
  n[90] !== we
    ? ((Te = (0, $.jsx)(
        Er,
        {
          gizmoId: Se,
          accountId: i,
          defaultModelSlug: Ce,
          disabled: we,
          name: h.display.name,
          description: h.display.description,
          avatarUrl: F,
        },
        xe,
      )),
      (n[83] = i),
      (n[84] = h.display.description),
      (n[85] = h.display.name),
      (n[86] = F),
      (n[87] = xe),
      (n[88] = Se),
      (n[89] = Ce),
      (n[90] = we),
      (n[91] = Te))
    : (Te = n[91]);
  let De;
  n[92] !== o ||
  n[93] !== h ||
  n[94] !== A ||
  n[95] !== I ||
  n[96] !== B ||
  n[97] !== F ||
  n[98] !== m.change ||
  n[99] !== _ ||
  n[100] !== U ||
  n[101] !== de ||
  n[102] !== W ||
  n[103] !== G ||
  n[104] !== K ||
  n[105] !== q ||
  n[106] !== be ||
  n[107] !== Te
    ? ((De = (0, $.jsx)(`div`, {
        className: `min-h-0 flex-1`,
        children: (0, $.jsx)(Dn, {
          draft: h,
          onChange: ue,
          hasSavedDraft: U,
          browsingAllowed: o,
          isBusy: de,
          saveState: _,
          onRetrySave: W,
          magicCreateDisabled: I,
          avatarUrl: F,
          onBack: G,
          onPublish: K,
          isUploadingFiles: A,
          onCancelUploadFiles: pe,
          maxKnowledgeFiles: B,
          onUploadFiles: q,
          conversation: be,
          preview: Te,
        }),
      })),
      (n[92] = o),
      (n[93] = h),
      (n[94] = A),
      (n[95] = I),
      (n[96] = B),
      (n[97] = F),
      (n[98] = m.change),
      (n[99] = _),
      (n[100] = U),
      (n[101] = de),
      (n[102] = W),
      (n[103] = G),
      (n[104] = K),
      (n[105] = q),
      (n[106] = be),
      (n[107] = Te),
      (n[108] = De))
    : (De = n[108]);
  let Oe;
  return (
    n[109] !== le || n[110] !== De || n[111] !== ce
      ? ((Oe = (0, $.jsxs)(`div`, {
          className: `flex h-full min-h-0 flex-col`,
          children: [ce, le, De],
        })),
        (n[109] = le),
        (n[110] = De),
        (n[111] = ce),
        (n[112] = Oe))
      : (Oe = n[112]),
    Oe
  );
}
function Fr(e) {
  let { file_id: t } = e;
  return t;
}
function Ir(e) {
  let { type: t, settings: n } = e;
  return { type: t, settings: n };
}
function Lr(e) {
  return {
    file_id: e.id,
    name: e.name,
    size: e.size,
    type: e.mimeType,
    location: `fs`,
  };
}
function Rr() {}
function zr() {}
function Br() {}
var Vr, Q, $;
function Hr() {
  return (Hr = e(() => {
    ((Vr = Ce()),
      G(),
      (Q = U()),
      D(),
      V(),
      ve(),
      Rt(),
      ft(),
      hn(),
      mn(),
      ge(),
      Ht(),
      O(),
      Ye(),
      Fe(),
      b(),
      ae(),
      je(),
      Pt(),
      Cn(),
      jn(),
      Pn(),
      tr(),
      mr(),
      En(),
      Ar(),
      Tr(),
      ($ = W()));
  }))();
}
Hr();
export { Mr as GptBuilderPage };
//# sourceMappingURL=page-801911cadc33.js.map
