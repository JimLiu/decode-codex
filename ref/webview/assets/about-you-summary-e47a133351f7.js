import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Jt as t,
  $S as n,
  BT as r,
  Bpt as i,
  Bvt as a,
  D$ as o,
  DT as s,
  Dqt as c,
  Dtn as l,
  ET as u,
  GJt as d,
  GS as f,
  Gdn as p,
  Gjt as m,
  Gvt as h,
  Gx as g,
  HMt as _,
  Hcn as ee,
  Hdn as v,
  Hpt as y,
  IT as te,
  KJt as b,
  KNt as x,
  KS as S,
  LE as C,
  Ldn as w,
  M as T,
  ME as E,
  Ndn as D,
  Nin as O,
  Odn as k,
  Oin as A,
  Otn as j,
  P$ as ne,
  PE as M,
  QJt as N,
  QT as P,
  RE as re,
  Rdn as F,
  Rin as ie,
  S3 as ae,
  Sdn as I,
  Stn as oe,
  TT as se,
  Tdn as ce,
  UPt as L,
  US as le,
  Ucn as R,
  Ux as z,
  WMt as ue,
  WS as de,
  Wjt as fe,
  XT as B,
  YPt as pe,
  YS as me,
  ZJt as V,
  ZS as he,
  _7t as ge,
  _Yt as _e,
  _dn as H,
  _tt as ve,
  cC as ye,
  cfn as be,
  cft as xe,
  dDt as U,
  dYt as Se,
  eC as Ce,
  eYt as we,
  eln as Te,
  f7t as Ee,
  gYt as De,
  i3 as Oe,
  i6 as W,
  j as ke,
  lDt as Ae,
  m7t as je,
  nS as Me,
  ntt as Ne,
  o5 as Pe,
  oC as Fe,
  oS as Ie,
  oft as Le,
  pC as Re,
  pDt as G,
  rS as ze,
  sfn as K,
  t8 as Be,
  tC as Ve,
  tS as He,
  uYt as Ue,
  udn as We,
  vtt as Ge,
  wE as Ke,
  x4 as qe,
  xtn as Je,
  y7t as Ye,
  zT as Xe,
} from "./app-shared-122c56612a72.js";
import {
  Gln as Ze,
  Ir as q,
  Is as Qe,
  Kln as $e,
  Ls as et,
  NCn as tt,
  QN as nt,
  Uln as rt,
  Vln as it,
  Wln as at,
  ZN as ot,
  avn as st,
  iIn as ct,
  ivn as lt,
  jCn as ut,
  na as dt,
  oIn as ft,
  ra as pt,
  tvn as mt,
  zr as ht,
} from "./app-initial-69cd8dbddec5.js";
import {
  h_ as gt,
  is as _t,
  m_ as vt,
  rs as yt,
} from "./app-primary-1a9a7a89414a.js";
import {
  n as bt,
  t as xt,
} from "./chatgpt-assistant-message-content-f85537112985.js";
import {
  n as St,
  t as Ct,
} from "./open-chatgpt-entity-side-panel-21a2942d0fff.js";
import { n as wt, t as Tt } from "./animated-icon-bca0b8875037.js";
function Et(e, t) {
  if (e === void 0) return [];
  let n = I(Ot).safeParse(e);
  if (!n.success) throw Error(`Invalid About You section changes`);
  let r = new Set();
  return n.data.map((e) => {
    let n = e.sectionId ?? e.section_id,
      i = t.find((e) => e.id === n);
    if (i == null || r.has(i.id))
      throw Error(`Invalid About You section changes`);
    return (
      r.add(i.id),
      {
        sectionId: i.id,
        titleRanges: Dt(
          e.titleRanges ?? e.title_ranges,
          i.title,
          `title ranges`,
        ),
        descriptionRanges: Dt(
          e.descriptionRanges ?? e.description_ranges,
          i.description,
          `description ranges`,
        ),
      }
    );
  });
}
function Dt(e, t, n) {
  let r = kt.safeParse(e);
  if (!r.success) throw Error(`Invalid About You ${n}`);
  let i = 0;
  return r.data.map((e) => {
    let r = e.startUtf16 ?? e.start_utf16,
      a = e.endUtf16 ?? e.end_utf16;
    if (
      r == null ||
      a == null ||
      !Number.isSafeInteger(r) ||
      !Number.isSafeInteger(a) ||
      r < i ||
      r >= a ||
      a > t.length
    )
      throw Error(`Invalid About You ${n}`);
    return ((i = a), { startUtf16: r, endUtf16: a });
  });
}
var Ot, kt;
function J() {
  return (J = e(() => {
    (We(),
      (Ot = F({
        sectionId: v().optional(),
        section_id: v().optional(),
        titleRanges: p().optional(),
        title_ranges: p().optional(),
        descriptionRanges: p().optional(),
        description_ranges: p().optional(),
      })),
      (kt = I(
        F({
          startUtf16: w().optional(),
          start_utf16: w().optional(),
          endUtf16: w().optional(),
          end_utf16: w().optional(),
        }),
      )));
  }))();
}
function At(e) {
  return !!e.description.trim() || !!e.followUps?.length;
}
function jt(e, t) {
  let n = new Set(e.filter((e) => !At(e)).map((e) => e.id));
  return {
    sections: e.filter(At),
    sectionChanges: Array.isArray(t)
      ? t.filter((e) => {
          let t = Pt.safeParse(e),
            r = t.success ? (t.data.sectionId ?? t.data.section_id) : void 0;
          return r == null || !n.has(r);
        })
      : t,
  };
}
var Mt, Nt, Pt, Ft, It, Lt, Rt, zt, Bt, Vt, Ht, Ut, Wt;
function Gt() {
  return (Gt = e(() => {
    (We(),
      (Mt = F({
        action: H([`auto_send`, `targeted_reply`, `fill_composer`]),
        preview: v(),
        prompt: v(),
      })),
      (Nt = F({
        description: v().default(``),
        followUps: I(Mt).optional(),
        follow_ups: I(Mt).optional(),
        id: v(),
        title: v(),
      }).transform(({ followUps: e, follow_ups: t, ...n }) => ({
        ...n,
        followUps: e ?? t,
      }))),
      (Pt = F({ sectionId: v().optional(), section_id: v().optional() })),
      (Ft = F({
        sectionChanges: p().optional(),
        section_changes: p().optional(),
        debugConversationId: v().nullable().optional(),
        debug_conversation_id: v().nullable().optional(),
        emptyStateMessage: v().optional(),
        empty_state_message: v().optional(),
        generatedAtIso: v().optional(),
        generated_at_iso: v().optional(),
        sections: I(Nt),
        sourceChecksum: v().nullable().optional(),
        source_checksum: v().nullable().optional(),
      }).transform(
        ({
          sectionChanges: e,
          section_changes: t,
          debugConversationId: n,
          debug_conversation_id: r,
          emptyStateMessage: i,
          empty_state_message: a,
          generatedAtIso: o,
          generated_at_iso: s,
          sections: c,
          sourceChecksum: l,
          source_checksum: u,
        }) => ({
          ...jt(c, e ?? t),
          debugConversationId: n ?? r ?? null,
          emptyStateMessage: i ?? a ?? ``,
          generatedAtIso: o ?? s ?? ``,
          sourceChecksum: l ?? u ?? null,
        }),
      )),
      (It = F({
        cachedGeneratedAtIso: v().nullable().optional(),
        cachedSourceChecksum: v().nullable().optional(),
        cached_generated_at_iso: v().nullable().optional(),
        cached_source_checksum: v().nullable().optional(),
        isStale: ce().optional(),
        is_stale: ce().optional(),
        sourceChecksum: v().nullable().optional(),
        source_checksum: v().nullable().optional(),
      }).transform(
        ({
          cachedGeneratedAtIso: e,
          cachedSourceChecksum: t,
          cached_generated_at_iso: n,
          cached_source_checksum: r,
          isStale: i,
          is_stale: a,
          sourceChecksum: o,
          source_checksum: s,
        }) => ({
          cachedGeneratedAtIso: e ?? n ?? null,
          cachedSourceChecksum: t ?? r ?? null,
          isStale: i === !0 || a === !0,
          sourceChecksum: o ?? s ?? null,
        }),
      )),
      (Lt = F({
        sectionChanges: p().optional(),
        section_changes: p().optional(),
        assistantResponse: v().nullable().optional(),
        assistant_response: v().nullable().optional(),
        conversationId: v().nullable().optional(),
        conversation_id: v().nullable().optional(),
        deletedSectionIds: I(v()).optional(),
        deleted_section_ids: I(v()).optional(),
        ok: ce(),
        summaryChecksum: It.nullable().optional(),
        summary_checksum: It.nullable().optional(),
        updatedSection: Nt.nullable().optional(),
        updatedSections: I(Nt).optional(),
        updated_section: Nt.nullable().optional(),
        updated_sections: I(Nt).optional(),
      }).transform(
        ({
          sectionChanges: e,
          section_changes: t,
          assistantResponse: n,
          assistant_response: r,
          conversationId: i,
          conversation_id: a,
          deletedSectionIds: o,
          deleted_section_ids: s,
          ok: c,
          summaryChecksum: l,
          summary_checksum: u,
          updatedSection: d,
          updatedSections: f,
          updated_section: p,
          updated_sections: m,
        }) => {
          let h = d ?? p,
            g = jt(f ?? m ?? (h == null ? [] : [h]), e ?? t);
          return {
            sectionChanges: g.sectionChanges,
            assistantResponse: n ?? r ?? null,
            conversationId: i ?? a ?? null,
            deletedSectionIds: o ?? s ?? [],
            ok: c,
            summaryChecksum: l ?? u ?? null,
            updatedSections: g.sections,
          };
        },
      )),
      (Rt = F({
        didUpdateSummary: ce().optional(),
        did_update_summary: ce().optional(),
        response: v(),
      }).transform(
        ({ didUpdateSummary: e, did_update_summary: t, response: n }) => ({
          didUpdateSummary: e === !0 || t === !0,
          response: n,
        }),
      )),
      (zt = F({
        changes: p().optional(),
        section: Nt.transform((e) => (At(e) ? e : null)),
      })),
      (Bt = F({
        sectionId: v().optional(),
        section_id: v().optional(),
      }).transform(({ sectionId: e, section_id: t }) => ({
        sectionId: e ?? t,
      }))),
      (Vt = F({ id: v(), title: v() })),
      (Ht = F({
        sections: I(Vt).default([]),
        createNewSection: ce().optional(),
        create_new_section: ce().optional(),
        newSection: Vt.nullable().optional(),
        new_section: Vt.nullable().optional(),
      }).transform((e) => ({
        sections: e.sections,
        createNewSection:
          e.createNewSection === !0 || e.create_new_section === !0,
        newSection: e.newSection ?? e.new_section ?? null,
      }))),
      (Ut = F({
        id: H([`make_correction`, `dont_mention_again`]),
        label: v().trim().min(1),
        action: F({
          type: H([`open_correction_composer`, `submit_correction`]),
          targetAction: H([`correct`, `forget`]).optional(),
          target_action: H([`correct`, `forget`]).optional(),
          submissionText: v().optional(),
          submission_text: v().optional(),
        }).transform((e) => ({
          type: e.type,
          targetAction: e.targetAction ?? e.target_action,
          submissionText: e.submissionText ?? e.submission_text,
        })),
      }).transform((e) => {
        let t = k(`id`, [
          F({
            id: D(`make_correction`),
            label: v(),
            action: F({
              type: D(`open_correction_composer`),
              targetAction: D(`correct`),
              submissionText: v().optional(),
            }),
          }),
          F({
            id: D(`dont_mention_again`),
            label: v(),
            action: F({
              type: D(`submit_correction`),
              targetAction: D(`forget`),
              submissionText: v().trim().min(1),
            }),
          }),
        ]).safeParse(e);
        return t.success ? t.data : null;
      })),
      (Wt = F({
        schemaVersion: w().optional(),
        schema_version: w().optional(),
        actions: I(Ut.nullable().catch(null)),
      })
        .refine((e) => (e.schemaVersion ?? e.schema_version) === 1)
        .transform((e) => ({
          actions: e.actions
            .filter(
              (e, t, n) =>
                e != null && n.findIndex((t) => t?.id === e.id) === t,
            )
            .filter((e) => e != null),
        }))));
  }))();
}
function Kt(e) {
  let t = (0, Jt.c)(61),
    {
      draft: n,
      targetSection: i,
      targetText: a,
      disabled: o,
      canAsk: c,
      inputRef: d,
      response: f,
      onDraftChange: p,
      onClearTarget: m,
      onSubmit: h,
    } = e,
    _ = ie(),
    v = r(),
    [y, te] = (0, Yt.useState)(null),
    b =
      n.length > 0 &&
      (y === n ||
        n.includes(`
`))
        ? `multiline`
        : `single-line`,
    x;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (e, t) => {
        let n = getComputedStyle(t),
          r =
            parseFloat(n.lineHeight) +
            parseFloat(n.paddingTop) +
            parseFloat(n.paddingBottom);
        t.value.length > 0 && t.scrollHeight > r && te(t.value);
      }),
      (t[0] = x))
    : (x = t[0]);
  let S = g(x),
    w;
  if (i != null) {
    let e;
    (t[1] === _
      ? (e = t[2])
      : ((e = _.formatMessage({
          id: `chatgpt.settings.about_you.correction.input.placeholder.targeted`,
          defaultMessage: `Make a correction`,
          description: `Placeholder in the Memory summary composer when a section is targeted`,
        })),
        (t[1] = _),
        (t[2] = e)),
      (w = e));
  } else if (c) {
    let e;
    (t[3] === _
      ? (e = t[4])
      : ((e = _.formatMessage({
          id: `chatgpt.settings.about_you.correction.input.placeholder.untargeted`,
          defaultMessage: `Ask or update`,
          description: `Placeholder in the Memory summary composer when no section is targeted and questions are enabled`,
        })),
        (t[3] = _),
        (t[4] = e)),
      (w = e));
  } else {
    let e;
    (t[5] === _
      ? (e = t[6])
      : ((e = _.formatMessage({
          id: `chatgpt.settings.about_you.correction.input.placeholder.untargeted.update_only`,
          defaultMessage: `Ask or update`,
          description: `Placeholder in the Memory summary composer when no section is targeted and questions are disabled`,
        })),
        (t[5] = _),
        (t[6] = e)),
      (w = e));
  }
  let T;
  t[7] === f
    ? (T = t[8])
    : ((T = (0, Y.jsx)(`div`, { className: `relative`, children: f })),
      (t[7] = f),
      (t[8] = T));
  let D;
  t[9] !== _ || t[10] !== m || t[11] !== v || t[12] !== i || t[13] !== a
    ? ((D =
        i == null
          ? null
          : (0, Y.jsx)(
              oe.div,
              {
                className: `-mx-2.5 grid overflow-hidden`,
                initial: { gridTemplateRows: `0fr`, marginTop: 0, opacity: 0 },
                animate: {
                  gridTemplateRows: `1fr`,
                  marginTop: -10,
                  opacity: 1,
                },
                exit: { gridTemplateRows: `0fr`, marginTop: 0, opacity: 0 },
                transition: v ? { duration: 0 } : s,
                children: (0, Y.jsx)(`div`, {
                  className: `min-h-0 overflow-hidden`,
                  children: (0, Y.jsx)(`div`, {
                    className: `px-1 pt-1 pb-2.5`,
                    children: (0, Y.jsxs)(`div`, {
                      className: `flex items-center gap-1.5 rounded-t-3xl rounded-b-lg bg-secondary-soft px-1.5 py-2 text-sm leading-5 text-secondary`,
                      children: [
                        (0, Y.jsx)(`span`, {
                          className: `flex size-8 shrink-0 items-center justify-center`,
                          children: (0, Y.jsx)(qe, {}),
                        }),
                        (0, Y.jsx)(`span`, {
                          className: `min-w-0 flex-1 truncate`,
                          children: a
                            ? (0, Y.jsx)(O, {
                                id: `settings.chatGpt.personalization.memory.summary.targetPrompt`,
                                defaultMessage: `“{prompt}”`,
                                description: `Selected memory text or targeted follow-up prompt quoted above the Memory summary composer`,
                                values: { prompt: a },
                              })
                            : i.title,
                        }),
                        (0, Y.jsx)(E, {
                          "aria-label": _.formatMessage({
                            id: `settings.chatGpt.personalization.memory.summary.clearTarget`,
                            defaultMessage: `Clear correction target`,
                            description: `Accessible label for removing the targeted Memory summary section from the composer`,
                          }),
                          className: `size-8`,
                          color: `ghostSecondary`,
                          radius: `full`,
                          size: `inline`,
                          uniform: !0,
                          onClick: m,
                          children: (0, Y.jsx)(ve, {}),
                        }),
                      ],
                    }),
                  }),
                }),
              },
              `correction-target`,
            )),
      (t[9] = _),
      (t[10] = m),
      (t[11] = v),
      (t[12] = i),
      (t[13] = a),
      (t[14] = D))
    : (D = t[14]);
  let k;
  t[15] === D
    ? (k = t[16])
    : ((k = (0, Y.jsx)(l, { initial: !1, children: D })),
      (t[15] = D),
      (t[16] = k));
  let A = b === `multiline` && `mb-0 gap-y-2 ps-0`,
    j;
  t[17] === A
    ? (j = t[18])
    : ((j = ee(
        `-my-2.5 grid min-h-14 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-1.5 ps-1.5`,
        A,
      )),
      (t[17] = A),
      (t[18] = j));
  let ne = b === `multiline` ? `col-span-full min-h-9` : `min-h-14`,
    M;
  t[19] === ne
    ? (M = t[20])
    : ((M = ee(`flex min-w-0 items-center`, ne)), (t[19] = ne), (t[20] = M));
  let N;
  t[21] !== d || t[22] !== S
    ? ((N = u(d, S)), (t[21] = d), (t[22] = S), (t[23] = N))
    : (N = t[23]);
  let P;
  t[24] === _
    ? (P = t[25])
    : ((P = _.formatMessage({
        id: `settings.chatGpt.personalization.memory.summary.correctionInput`,
        defaultMessage: `About You correction`,
        description: `Accessible label for the Memory summary Ask or update input`,
      })),
      (t[24] = _),
      (t[25] = P));
  let re;
  t[26] === p
    ? (re = t[27])
    : ((re = (e) => p(e.currentTarget.value)), (t[26] = p), (t[27] = re));
  let F;
  t[28] !== o ||
  t[29] !== n ||
  t[30] !== w ||
  t[31] !== P ||
  t[32] !== re ||
  t[33] !== N
    ? ((F = (0, Y.jsx)(`textarea`, {
        ref: N,
        "aria-label": P,
        className: `block field-sizing-content max-h-28 min-h-9 w-full min-w-0 resize-none overflow-y-auto bg-transparent px-3 py-2 text-base leading-5 text-default outline-none placeholder:text-tertiary`,
        disabled: o,
        maxLength: 5e3,
        name: `memory-correction`,
        placeholder: w,
        rows: 1,
        value: n,
        onChange: re,
        onKeyDown: qt,
      })),
      (t[28] = o),
      (t[29] = n),
      (t[30] = w),
      (t[31] = P),
      (t[32] = re),
      (t[33] = N),
      (t[34] = F))
    : (F = t[34]);
  let ae;
  t[35] !== F || t[36] !== M
    ? ((ae = (0, Y.jsx)(`div`, { className: M, children: F })),
      (t[35] = F),
      (t[36] = M),
      (t[37] = ae))
    : (ae = t[37]);
  let I;
  t[38] === _
    ? (I = t[39])
    : ((I = _.formatMessage({
        id: `settings.chatGpt.personalization.memory.summary.submitCorrection`,
        defaultMessage: `Submit About You correction`,
        description: `Accessible label for submitting an Ask or update request in the Memory summary dialog`,
      })),
      (t[38] = _),
      (t[39] = I));
  let se;
  t[40] !== o || t[41] !== n
    ? ((se = !n.trim() || o), (t[40] = o), (t[41] = n), (t[42] = se))
    : (se = t[42]);
  let ce;
  t[43] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ce = (0, Y.jsx)(C, { asset: ke })), (t[43] = ce))
    : (ce = t[43]);
  let L;
  t[44] !== I || t[45] !== se
    ? ((L = (0, Y.jsx)(E, {
        "aria-label": I,
        color: `primary`,
        className: `col-start-2 size-9 justify-self-end disabled:opacity-50`,
        disabled: se,
        radius: `full`,
        size: `inline`,
        type: `submit`,
        uniform: !0,
        children: ce,
      })),
      (t[44] = I),
      (t[45] = se),
      (t[46] = L))
    : (L = t[46]);
  let le;
  t[47] !== ae || t[48] !== L || t[49] !== j
    ? ((le = (0, Y.jsxs)(`div`, { className: j, children: [ae, L] })),
      (t[47] = ae),
      (t[48] = L),
      (t[49] = j),
      (t[50] = le))
    : (le = t[50]);
  let R;
  t[51] !== b || t[52] !== le || t[53] !== k
    ? ((R = (0, Y.jsxs)(ct, {
        layout: b,
        paddingVariant: `inset`,
        radiusVariant: `large`,
        surfaceVariant: `opaque`,
        children: [k, le],
      })),
      (t[51] = b),
      (t[52] = le),
      (t[53] = k),
      (t[54] = R))
    : (R = t[54]);
  let z;
  t[55] !== h || t[56] !== R
    ? ((z = (0, Y.jsx)(`form`, { onSubmit: h, children: R })),
      (t[55] = h),
      (t[56] = R),
      (t[57] = z))
    : (z = t[57]);
  let ue;
  return (
    t[58] !== T || t[59] !== z
      ? ((ue = (0, Y.jsxs)(`div`, {
          className: `relative min-w-0`,
          children: [T, z],
        })),
        (t[58] = T),
        (t[59] = z),
        (t[60] = ue))
      : (ue = t[60]),
    ue
  );
}
function qt(e) {
  e.nativeEvent.isComposing ||
    e.key !== `Enter` ||
    e.shiftKey ||
    (e.preventDefault(), e.currentTarget.form?.requestSubmit());
}
var Jt, Yt, Y;
function Xt() {
  return (Xt = e(() => {
    ((Jt = K()),
      T(),
      R(),
      j(),
      Je(),
      (Yt = be()),
      A(),
      ft(),
      M(),
      re(),
      Ge(),
      Xe(),
      z(),
      te(),
      se(),
      (Y = Te()));
  }))();
}
var Zt, Qt, $t, en;
function tn() {
  return (tn = e(() => {
    ((Zt = `_shimmer_18iay_10`),
      (Qt = `_book_18iay_34`),
      ($t = `_label_18iay_48`),
      (en = { shimmer: Zt, book: Qt, label: $t }));
  }))();
}
function nn() {
  let e = (0, rn.c)(11),
    t = ie(),
    n = r(),
    i;
  e[0] === t
    ? (i = e[1])
    : ((i = t.formatMessage({
        id: `settings.about_you.summary.loading_sections_aria_label`,
        defaultMessage: `Loading About You summary…`,
        description: `Accessible status label for the Memory summary modal while ChatGPT generates the user's initial summary.`,
      })),
      (e[0] = t),
      (e[1] = i));
  let a = !n && en.shimmer,
    o;
  e[2] === a
    ? (o = e[3])
    : ((o = ee(`flex flex-col items-center text-secondary opacity-50`, a)),
      (e[2] = a),
      (e[3] = o));
  let s, c;
  e[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, an.jsx)(`div`, {
        className: en.book,
        "aria-hidden": !0,
        children: (0, an.jsx)(Tt, {
          animation: `memory`,
          loop: !0,
          fallbackIcon: (0, an.jsx)(ae, {}),
        }),
      })),
      (c = (0, an.jsx)(`div`, {
        className: ee(`mt-2 text-lg font-normal`, en.label),
        children: (0, an.jsx)(O, {
          id: `settings.about_you.summary.generating`,
          defaultMessage: `Generating`,
          description: `Status displayed while ChatGPT generates the Memory summary`,
        }),
      })),
      (e[4] = s),
      (e[5] = c))
    : ((s = e[4]), (c = e[5]));
  let l;
  e[6] === o
    ? (l = e[7])
    : ((l = (0, an.jsxs)(`div`, { className: o, children: [s, c] })),
      (e[6] = o),
      (e[7] = l));
  let u;
  return (
    e[8] !== i || e[9] !== l
      ? ((u = (0, an.jsx)(`div`, {
          className: `flex min-h-80 flex-1 items-center justify-center pb-16 select-none`,
          role: `status`,
          "aria-busy": !0,
          "aria-label": i,
          children: l,
        })),
        (e[8] = i),
        (e[9] = l),
        (e[10] = u))
      : (u = e[10]),
    u
  );
}
var rn, an;
function on() {
  return (on = e(() => {
    ((rn = K()), R(), A(), wt(), Ge(), Xe(), tn(), (an = Te()));
  }))();
}
function sn(e) {
  let t = (0, dn.c)(43),
    {
      accountId: n,
      conversationId: r,
      response: s,
      version: l,
      onOpenConversation: u,
    } = e,
    d = je(o),
    f = ie(),
    p;
  t[0] === f
    ? (p = t[1])
    : ((p = f.formatMessage({
        id: `settings.memory_summary.response.show`,
        defaultMessage: `Show conversation`,
        description: `Restores the latest Memory summary answer preview above the composer`,
      })),
      (t[0] = f),
      (t[1] = p));
  let m = p,
    h = Ye(mt),
    g = ge(r == null ? null : lt, r ?? ``),
    _ = (0, fn.useContext)(Qe),
    ee = (g ?? h !== `disabled`) ? `restricted` : _,
    [v, y] = (0, fn.useState)(!1),
    te;
  t[2] !== n || t[3] !== r || t[4] !== l
    ? ((te = [`chatgpt-about-you-conversation`, n, r, l]),
      (t[2] = n),
      (t[3] = r),
      (t[4] = l),
      (t[5] = te))
    : (te = t[5]);
  let b;
  t[6] !== n || t[7] !== r
    ? ((b = (e) => {
        let { signal: t } = e;
        return r == null
          ? null
          : a.safeGet(`/conversation/{conversation_id}`, {
              additionalHeaders: { "ChatGPT-Account-ID": n },
              parameters: { path: { conversation_id: r } },
              signal: t,
            });
      }),
      (t[6] = n),
      (t[7] = r),
      (t[8] = b))
    : (b = t[8]);
  let x = r != null,
    S;
  t[9] !== te || t[10] !== b || t[11] !== x
    ? ((S = {
        queryKey: te,
        queryFn: b,
        enabled: x,
        staleTime: fe.INFINITE,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
      }),
      (t[9] = te),
      (t[10] = b),
      (t[11] = x),
      (t[12] = S))
    : (S = t[12]);
  let { data: C } = Se(S),
    w,
    T;
  t[13] === C
    ? ((w = t[14]), (T = t[15]))
    : ((w = (C == null ? null : ut(C))?.findLast(ln)),
      (T = w?.turn.items.findLast(cn)),
      (t[13] = C),
      (t[14] = w),
      (t[15] = T));
  let D = T,
    O = D?.content,
    k;
  t[16] !== O || t[17] !== s
    ? ((k = s
        ? null
        : (0, X.jsx)(`div`, {
            role: `status`,
            "aria-atomic": `true`,
            className: `sr-only`,
            children: O,
          })),
      (t[16] = O),
      (t[17] = s),
      (t[18] = k))
    : (k = t[18]);
  let A;
  t[19] !== u || t[20] !== d
    ? ((A = {
        externalLinkTarget: `external-browser`,
        openEntity: (e, t) => {
          (u(), St(d, e, t));
        },
      }),
      (t[19] = u),
      (t[20] = d),
      (t[21] = A))
    : (A = t[21]);
  let j;
  t[22] !== v || t[23] !== m
    ? ((j = v
        ? (0, X.jsx)(`div`, {
            className: `absolute inset-x-0 bottom-full z-10 flex justify-center pb-2`,
            children: (0, X.jsx)(B, {
              cloneCustomTrigger: !0,
              tooltipContent: m,
              children: (0, X.jsx)(E, {
                className: `size-6 border border-primary-outline bg-surface/50`,
                "aria-label": m,
                color: `ghostSecondary`,
                radius: `full`,
                size: `inline`,
                uniform: !0,
                onClick: () => y(!1),
                children: (0, X.jsx)(W, { className: `rotate-180` }),
              }),
            }),
          })
        : null),
      (t[22] = v),
      (t[23] = m),
      (t[24] = j))
    : (j = t[24]);
  let ne;
  t[25] !== r ||
  t[26] !== v ||
  t[27] !== ee ||
  t[28] !== f ||
  t[29] !== D ||
  t[30] !== w?.id ||
  t[31] !== s
    ? ((ne =
        !v && (s || D != null)
          ? (0, X.jsxs)(`div`, {
              className: `absolute inset-x-0 bottom-full z-10 mb-2 h-32 rounded-3xl bg-surface py-3 ps-5 pe-12 text-default shadow-lg select-text`,
              children: [
                (0, X.jsx)(E, {
                  "aria-label": f.formatMessage({
                    id: `settings.memory_summary.response.dismiss`,
                    defaultMessage: `Dismiss`,
                    description: `Hides the latest Memory summary answer preview while keeping the answer available to restore`,
                  }),
                  className: `absolute end-2 top-2 size-8`,
                  color: `ghostSecondary`,
                  radius: `full`,
                  size: `inline`,
                  uniform: !0,
                  onClick: () => y(!0),
                  children: (0, X.jsx)(ve, {}),
                }),
                (0, X.jsx)(`div`, {
                  className: `h-full min-w-0 overflow-y-auto`,
                  children:
                    r != null && D != null
                      ? (0, X.jsx)(ot, {
                          route: {
                            conversationId: r,
                            pathname: U(r),
                            routeKind: `chatgpt-thread`,
                            routeTemplate: Ae,
                          },
                          children: (0, X.jsx)(xt, {
                            item: D,
                            conversationId: i(r),
                            cwd: null,
                            hostId: c,
                            trackShownImpressions: !1,
                            turnId: w?.id,
                          }),
                        })
                      : (0, X.jsx)(ht, {
                          components: {
                            a: dt({
                              conversationId: null,
                              externalResourcePolicy: ee,
                              isBrowserEnabled: !1,
                              openFileLinksInSidePanel: !1,
                              openTarget: `external-browser`,
                            }),
                          },
                          externalResourcePolicy: ee,
                          textStyle: { kind: `assistant-message` },
                          children: s,
                        }),
                }),
              ],
            })
          : null),
      (t[25] = r),
      (t[26] = v),
      (t[27] = ee),
      (t[28] = f),
      (t[29] = D),
      (t[30] = w?.id),
      (t[31] = s),
      (t[32] = ne))
    : (ne = t[32]);
  let M;
  t[33] !== ne || t[34] !== A || t[35] !== j
    ? ((M = (0, X.jsxs)(yt, { value: A, children: [j, ne] })),
      (t[33] = ne),
      (t[34] = A),
      (t[35] = j),
      (t[36] = M))
    : (M = t[36]);
  let N;
  t[37] !== ee || t[38] !== M
    ? ((N = (0, X.jsx)(Qe, { value: ee, children: M })),
      (t[37] = ee),
      (t[38] = M),
      (t[39] = N))
    : (N = t[39]);
  let P;
  return (
    t[40] !== N || t[41] !== k
      ? ((P = (0, X.jsxs)(X.Fragment, { children: [k, N] })),
        (t[40] = N),
        (t[41] = k),
        (t[42] = P))
      : (P = t[42]),
    P
  );
}
function cn(e) {
  return e.type === `assistant-message`;
}
function ln(e) {
  let { turn: t } = e;
  return t.items.some(un);
}
function un(e) {
  return e.type === `assistant-message`;
}
var dn, fn, X;
function pn() {
  return (pn = e(() => {
    ((dn = K()),
      Ue(),
      Ee(),
      (fn = be()),
      A(),
      bt(),
      tt(),
      _t(),
      h(),
      y(),
      st(),
      Ct(),
      G(),
      M(),
      Ge(),
      P(),
      q(),
      pt(),
      et(),
      ne(),
      nt(),
      x(),
      m(),
      (X = Te()));
  }))();
}
var mn, hn;
function gn() {
  return (gn = e(() => {
    ((mn = `_changed_1wjrg_2`),
      (hn = {
        changed: mn,
        "changed-text": `_changed-text_1wjrg_2`,
        "changed-text-reduced": `_changed-text-reduced_1wjrg_2`,
      }));
  }))();
}
function _n(e) {
  let t = (0, vn.c)(9),
    { text: n, ranges: r } = e,
    [i, a] = (0, yn.useState)(!1);
  if (i || !r?.length) return n;
  let o;
  t[0] !== r || t[1] !== n
    ? ((o = r.map((e, t) =>
        (0, bn.jsxs)(
          yn.Fragment,
          {
            children: [
              n.slice(t === 0 ? 0 : r[t - 1].endUtf16, e.startUtf16),
              (0, bn.jsx)(`mark`, {
                className: hn.changed,
                onAnimationEnd: () => a(!0),
                children: n.slice(e.startUtf16, e.endUtf16),
              }),
            ],
          },
          e.startUtf16,
        ),
      )),
      (t[0] = r),
      (t[1] = n),
      (t[2] = o))
    : (o = t[2]);
  let s;
  t[3] !== r || t[4] !== n
    ? ((s = n.slice(r[r.length - 1].endUtf16)),
      (t[3] = r),
      (t[4] = n),
      (t[5] = s))
    : (s = t[5]);
  let c;
  return (
    t[6] !== o || t[7] !== s
      ? ((c = (0, bn.jsxs)(bn.Fragment, { children: [o, s] })),
        (t[6] = o),
        (t[7] = s),
        (t[8] = c))
      : (c = t[8]),
    c
  );
}
var vn, yn, bn;
function xn() {
  return (xn = e(() => {
    ((vn = K()), (yn = be()), gn(), (bn = Te()));
  }))();
}
function Sn(e) {
  let t = (0, On.c)(49),
    {
      section: n,
      changes: r,
      highlightRevision: i,
      isUpdating: a,
      disabled: o,
      onEdit: s,
      onFollowUp: c,
      onSelectText: l,
    } = e,
    u = (0, kn.useRef)(null),
    d;
  t[0] === n.title
    ? (d = t[1])
    : ((d = Dn(n.title)), (t[0] = n.title), (t[1] = d));
  let f = d,
    p = n.title.length,
    m;
  t[2] === n.title
    ? (m = t[3])
    : ((m = n.title.trimStart()), (t[2] = n.title), (t[3] = m));
  let h = p - m.length,
    g;
  t[4] !== r?.titleRanges || t[5] !== f || t[6] !== h
    ? ((g = r?.titleRanges.flatMap((e) => {
        let t = Math.max(0, e.startUtf16 - h),
          n = Math.min(f.length, e.endUtf16 - h);
        return t < n ? [{ startUtf16: t, endUtf16: n }] : [];
      })),
      (t[4] = r?.titleRanges),
      (t[5] = f),
      (t[6] = h),
      (t[7] = g))
    : (g = t[7]);
  let _ = g,
    v;
  t[8] !== o || t[9] !== l || t[10] !== n
    ? ((v = function () {
        let e = window.getSelection(),
          t = u.current;
        if (o || !t || !e || e.isCollapsed || !e.rangeCount) {
          l(null);
          return;
        }
        let r = e.getRangeAt(0).cloneRange();
        if (!r.intersectsNode(t)) {
          l(null);
          return;
        }
        let i = document.createRange();
        (i.selectNodeContents(t),
          r.compareBoundaryPoints(Range.START_TO_START, i) < 0 &&
            r.setStart(i.startContainer, i.startOffset),
          r.compareBoundaryPoints(Range.END_TO_END, i) > 0 &&
            r.setEnd(i.endContainer, i.endOffset));
        let a = r.toString().replace(/\s+/g, ` `).trim();
        if (!a) {
          l(null);
          return;
        }
        l({
          section: n,
          text: a.length > 500 ? `${a.slice(0, 497).trimEnd()}...` : a,
          range: r,
          element: t,
        });
      }),
      (t[8] = o),
      (t[9] = l),
      (t[10] = n),
      (t[11] = v))
    : (v = t[11]);
  let y = v,
    te = n.id,
    b = o || !n.description,
    x;
  t[12] !== s || t[13] !== n
    ? ((x = () => s(n)), (t[12] = s), (t[13] = n), (t[14] = x))
    : (x = t[14]);
  let S = a && `loading-shimmer`,
    C;
  t[15] === S ? (C = t[16]) : ((C = ee(S)), (t[15] = S), (t[16] = C));
  let w;
  t[17] !== i || t[18] !== f || t[19] !== _
    ? ((w = (0, Z.jsx)(_n, { text: f, ranges: _ }, i)),
      (t[17] = i),
      (t[18] = f),
      (t[19] = _),
      (t[20] = w))
    : (w = t[20]);
  let T;
  t[21] !== C || t[22] !== w
    ? ((T = (0, Z.jsx)(`span`, { className: C, children: w })),
      (t[21] = C),
      (t[22] = w),
      (t[23] = T))
    : (T = t[23]);
  let E;
  t[24] !== T || t[25] !== b || t[26] !== x
    ? ((E = (0, Z.jsx)(`h3`, {
        className: `text-heading-sm leading-6.5 font-semibold text-default`,
        children: (0, Z.jsx)(`button`, {
          type: `button`,
          className: `max-w-full cursor-interaction rounded text-start focus-visible:outline-ring`,
          disabled: b,
          onClick: x,
          children: T,
        }),
      })),
      (t[24] = T),
      (t[25] = b),
      (t[26] = x),
      (t[27] = E))
    : (E = t[27]);
  let D;
  t[28] !== r?.descriptionRanges ||
  t[29] !== i ||
  t[30] !== a ||
  t[31] !== n.description
    ? ((D = n.description.trim()
        ? (0, Z.jsx)(`p`, {
            ref: u,
            className: ee(
              `mt-1 text-base leading-6 font-normal whitespace-pre-wrap text-default select-text`,
              a && `loading-shimmer`,
            ),
            children: (0, Z.jsx)(
              _n,
              { text: n.description, ranges: r?.descriptionRanges },
              i,
            ),
          })
        : null),
      (t[28] = r?.descriptionRanges),
      (t[29] = i),
      (t[30] = a),
      (t[31] = n.description),
      (t[32] = D))
    : (D = t[32]);
  let O;
  t[33] !== a || t[34] !== n.description
    ? ((O =
        !n.description.trim() && a
          ? (0, Z.jsx)(`div`, {
              className: `my-2 h-6 rounded bg-text/10 motion-safe:animate-pulse`,
            })
          : null),
      (t[33] = a),
      (t[34] = n.description),
      (t[35] = O))
    : (O = t[35]);
  let k;
  t[36] !== o || t[37] !== c || t[38] !== n
    ? ((k = n.followUps?.length
        ? (0, Z.jsx)(`div`, {
            className: `mt-2 flex max-w-full flex-col items-start gap-1.5`,
            children: n.followUps.map((e) =>
              (0, Z.jsxs)(
                `button`,
                {
                  type: `button`,
                  className: `group flex max-w-full cursor-interaction items-start gap-2 rounded-md text-start select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default disabled:opacity-50`,
                  disabled: o,
                  onClick: () => c(e, n),
                  children: [
                    (0, Z.jsx)(qe, {
                      className: `mt-0.5 text-tertiary transition-transform duration-basic ease-enter-snappy group-hover:translate-x-1.5 group-hover:text-info`,
                    }),
                    (0, Z.jsx)(`span`, {
                      className: `text-base leading-6 font-normal text-default underline decoration-text-tertiary decoration-dotted underline-offset-2 group-hover:text-info group-hover:decoration-inherit`,
                      children: e.preview,
                    }),
                  ],
                },
                `${e.action}:${e.prompt}`,
              ),
            ),
          })
        : null),
      (t[36] = o),
      (t[37] = c),
      (t[38] = n),
      (t[39] = k))
    : (k = t[39]);
  let A;
  return (
    t[40] !== a ||
    t[41] !== n.id ||
    t[42] !== y ||
    t[43] !== E ||
    t[44] !== D ||
    t[45] !== O ||
    t[46] !== k ||
    t[47] !== f
      ? ((A = (0, Z.jsxs)(`section`, {
          "aria-label": f,
          "aria-busy": a,
          className: `py-2`,
          "data-memory-section-id": te,
          onKeyUp: y,
          onMouseUp: y,
          children: [E, D, O, k],
        })),
        (t[40] = a),
        (t[41] = n.id),
        (t[42] = y),
        (t[43] = E),
        (t[44] = D),
        (t[45] = O),
        (t[46] = k),
        (t[47] = f),
        (t[48] = A))
      : (A = t[48]),
    A
  );
}
function Cn(e) {
  let t = (0, On.c)(27),
    { selection: n, actions: r, onAction: i, onDismiss: a } = e,
    o;
  t[0] === a
    ? (o = t[1])
    : ((o = () => {
        window.getSelection()?.isCollapsed && a();
      }),
      (t[0] = a),
      (t[1] = o));
  let s = (0, kn.useEffectEvent)(o),
    c;
  t[2] === s
    ? (c = t[3])
    : ((c = () => (
        document.addEventListener(`selectionchange`, s),
        () => document.removeEventListener(`selectionchange`, s)
      )),
      (t[2] = s),
      (t[3] = c));
  let l;
  (t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = []), (t[4] = l))
    : (l = t[4]),
    (0, kn.useEffect)(c, l));
  let u;
  t[5] === n.range
    ? (u = t[6])
    : ((u = () =>
        n.range.getClientRects()[0] ?? n.range.getBoundingClientRect()),
      (t[5] = n.range),
      (t[6] = u));
  let d;
  t[7] !== n.element || t[8] !== u
    ? ((d = { getBoundingClientRect: u, contextElement: n.element }),
      (t[7] = n.element),
      (t[8] = u),
      (t[9] = d))
    : (d = t[9]);
  let f = d,
    p;
  t[10] === a
    ? (p = t[11])
    : ((p = (e) => {
        e || a();
      }),
      (t[10] = a),
      (t[11] = p));
  let m;
  t[12] === f
    ? (m = t[13])
    : ((m = (0, Z.jsx)(Me, { virtualRef: { current: f } })),
      (t[12] = f),
      (t[13] = m));
  let h;
  if (t[14] !== r || t[15] !== i || t[16] !== n) {
    let e;
    (t[18] !== i || t[19] !== n
      ? ((e = (e) =>
          (0, Z.jsx)(Ze, { onClick: () => i(e, n), children: e.label }, e.id)),
        (t[18] = i),
        (t[19] = n),
        (t[20] = e))
      : (e = t[20]),
      (h = r.map(e)),
      (t[14] = r),
      (t[15] = i),
      (t[16] = n),
      (t[17] = h));
  } else h = t[17];
  let g;
  t[21] === h
    ? (g = t[22])
    : ((g = (0, Z.jsx)(ze, {
        className: `z-50 outline-hidden`,
        unstyled: !0,
        size: `content`,
        side: `top`,
        align: `start`,
        onOpenAutoFocus: En,
        onCloseAutoFocus: Tn,
        onEscapeKeyDown: wn,
        children: (0, Z.jsx)(at, { children: h }),
      })),
      (t[21] = h),
      (t[22] = g));
  let _;
  return (
    t[23] !== p || t[24] !== m || t[25] !== g
      ? ((_ = (0, Z.jsxs)(He, { open: !0, onOpenChange: p, children: [m, g] })),
        (t[23] = p),
        (t[24] = m),
        (t[25] = g),
        (t[26] = _))
      : (_ = t[26]),
    _
  );
}
function wn(e) {
  return e.stopPropagation();
}
function Tn(e) {
  return e.preventDefault();
}
function En(e) {
  return e.preventDefault();
}
function Dn(e) {
  let t = e.trim().split(/(\s+)/);
  return t
    .map((e, n) =>
      n > 0 &&
      n < t.length - 1 &&
      /^(a|an|and|as|at|but|by|for|from|in|nor|of|on|or|per|the|to|vs|via|with)$/i.test(
        e,
      )
        ? e.toLowerCase()
        : e,
    )
    .join(``);
}
var On, kn, Z;
function An() {
  return (An = e(() => {
    ((On = K()), R(), (kn = be()), $e(), Ge(), Ie(), xn(), (Z = Te()));
  }))();
}
function jn(e) {
  let t = (0, Gn.c)(11),
    {
      accountId: n,
      forceRefresh: r,
      contextualHint: i,
      source: o,
      onClose: s,
    } = e,
    c = je(d),
    { data: l } = Ye(Le),
    u;
  t[0] !== n || t[1] !== c || t[2] !== l?.memoryInSearchEnabled
    ? ((u = async function () {
        (await gt(c, n, `m3m`, !1),
          l?.memoryInSearchEnabled === !0 &&
            (await gt(c, n, `memory_in_search`, !1)),
          await a.safePost(`/memories/about_you/summary/cache/delete`, {
            additionalHeaders: { "ChatGPT-Account-ID": n },
            requestBody: { disableMemory: !0 },
          }));
      }),
      (t[0] = n),
      (t[1] = c),
      (t[2] = l?.memoryInSearchEnabled),
      (t[3] = u))
    : (u = t[3]);
  let f = u,
    p;
  return (
    t[4] !== n ||
    t[5] !== i ||
    t[6] !== f ||
    t[7] !== r ||
    t[8] !== s ||
    t[9] !== o
      ? ((p = (0, $.jsx)(
          Mn,
          {
            accountId: n,
            forceRefresh: r,
            contextualHint: i,
            source: o,
            onClose: s,
            onDeleteAndTurnOffMemory: f,
          },
          n,
        )),
        (t[4] = n),
        (t[5] = i),
        (t[6] = f),
        (t[7] = r),
        (t[8] = s),
        (t[9] = o),
        (t[10] = p))
      : (p = t[10]),
    p
  );
}
function Mn(e) {
  let t = (0, Gn.c)(304),
    {
      accountId: r,
      forceRefresh: i,
      contextualHint: o,
      source: s,
      onClose: c,
      onDeleteAndTurnOffMemory: l,
    } = e,
    u = i !== void 0 && i,
    p = s === void 0 ? `personalization-setting` : s,
    m = je(d),
    h = ie(),
    g = _e(),
    _ = ue(`820196652`),
    v;
  t[0] === r
    ? (v = t[1])
    : ((v = [`chatgpt-about-you-summary`, r]), (t[0] = r), (t[1] = v));
  let y = v,
    te;
  t[2] !== y || t[3] !== o
    ? ((te = o == null ? y : [...y, o]), (t[2] = y), (t[3] = o), (t[4] = te))
    : (te = t[4]);
  let b = te,
    x;
  t[5] === r
    ? (x = t[6])
    : ((x = [`chatgpt-about-you-summary-checksum`, r]), (t[5] = r), (t[6] = x));
  let C = x,
    [w, T] = (0, Q.useState)(!1),
    {
      data: D,
      isError: k,
      isLoading: A,
      isFetching: j,
      refetch: ne,
    } = Se({
      queryKey: b,
      queryFn: async (e) => {
        let { signal: t } = e;
        T(!1);
        let n = {
          contextualHint: o,
          source: p,
          signal: t,
          onStarted: (e) => {
            (g.setQueryData(b, e), T(!0));
          },
          onSectionTypes: Ye,
          onUpdatedSection: at,
        };
        if (
          u &&
          o == null &&
          (
            await g.fetchQuery({
              queryKey: C,
              queryFn: () =>
                a.safeGet(`/memories/about_you/summary/checksum`, {
                  additionalHeaders: { "ChatGPT-Account-ID": r },
                  parameters: { query: { source: p } },
                }),
              staleTime: 0,
            })
          ).isStale
        ) {
          let e = await Hn({ accountId: r, ...n });
          return (
            await Promise.all([
              g.invalidateQueries({ queryKey: C }),
              g.invalidateQueries({ queryKey: y, refetchType: `none` }),
            ]),
            e
          );
        }
        let i = await Wn(r, n);
        return (
          o != null &&
            (await Promise.all([
              g.invalidateQueries({ queryKey: C }),
              g.invalidateQueries({ queryKey: y, refetchType: `none` }),
            ]),
            rt(i.sections, i.sectionChanges ?? [])),
          i
        );
      },
      refetchOnMount: u || o != null ? `always` : !0,
      staleTime: fe.ONE_MINUTE,
    }),
    M = A || ((u || o != null) && j && !w),
    P;
  t[7] !== r || t[8] !== p
    ? ((P = () =>
        a.safeGet(`/memories/about_you/summary/checksum`, {
          additionalHeaders: { "ChatGPT-Account-ID": r },
          parameters: { query: { source: p } },
        })),
      (t[7] = r),
      (t[8] = p),
      (t[9] = P))
    : (P = t[9]);
  let re;
  t[10] !== C || t[11] !== P
    ? ((re = { queryKey: C, queryFn: P, staleTime: fe.ONE_MINUTE }),
      (t[10] = C),
      (t[11] = P),
      (t[12] = re))
    : (re = t[12]);
  let { data: F } = Se(re),
    I;
  t[13] !== r || t[14] !== h.locale
    ? ((I = [`chatgpt-about-you-selection-actions`, r, h.locale]),
      (t[13] = r),
      (t[14] = h.locale),
      (t[15] = I))
    : (I = t[15]);
  let oe;
  t[16] === r
    ? (oe = t[17])
    : ((oe = async () => {
        let e = await a.safeGet(
          `/memories/about_you/selection_correction_actions`,
          { additionalHeaders: { "ChatGPT-Account-ID": r } },
        );
        return Wt.parse(e).actions;
      }),
      (t[16] = r),
      (t[17] = oe));
  let se;
  t[18] !== oe || t[19] !== I
    ? ((se = {
        queryKey: I,
        queryFn: oe,
        staleTime: fe.ONE_MINUTE,
        retry: !1,
        refetchOnMount: `always`,
      }),
      (t[18] = oe),
      (t[19] = I),
      (t[20] = se))
    : (se = t[20]);
  let { data: ce } = Se(se),
    [L, R] = (0, Q.useState)(``),
    [z, B] = (0, Q.useState)(null),
    [me, V] = (0, Q.useState)(null),
    [ge, H] = (0, Q.useState)(`correct`),
    [ve, be] = (0, Q.useState)(null),
    [xe, U] = (0, Q.useState)(null),
    [Te, Ee] = (0, Q.useState)(0),
    [De, W] = (0, Q.useState)(null),
    [ke, Ae] = (0, Q.useState)(null),
    Me = (0, Q.useRef)(null),
    Ie = (0, Q.useRef)(null),
    Le = (0, Q.useRef)(null),
    [Re, G] = (0, Q.useState)(null),
    [ze, K] = (0, Q.useState)(null),
    Ve =
      ze?.sections[0]?.id ??
      (ze?.createNewSection
        ? (ze.newSection?.id ?? `pending-memory-section`)
        : null),
    He,
    Ue;
  (t[21] === Ve
    ? ((He = t[22]), (Ue = t[23]))
    : ((He = () => {
        Ve != null &&
          Array.from(
            Le.current?.querySelectorAll(`[data-memory-section-id]`) ?? [],
          )
            .find((e) => e.dataset.memorySectionId === Ve)
            ?.scrollIntoView({ block: `center`, behavior: `instant` });
      }),
      (Ue = [Ve]),
      (t[21] = Ve),
      (t[22] = He),
      (t[23] = Ue)),
    (0, Q.useEffect)(He, Ue));
  let We;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((We = new Set()), (t[24] = We))
    : (We = t[24]);
  let Ge = (0, Q.useRef)(We),
    Ke = (0, Q.useRef)(null),
    qe,
    Je;
  (t[25] !== r || t[26] !== g
    ? ((qe = () => () => {
        Ke.current != null &&
          (Ke.current.abort(),
          g.invalidateQueries({
            queryKey: [`chatgpt-about-you-summary`, r],
            refetchType: `none`,
          }),
          g.invalidateQueries({
            queryKey: [`chatgpt-about-you-summary-checksum`, r],
            refetchType: `none`,
          }));
      }),
      (Je = [r, g]),
      (t[25] = r),
      (t[26] = g),
      (t[27] = qe),
      (t[28] = Je))
    : ((qe = t[27]), (Je = t[28])),
    (0, Q.useEffect)(qe, Je));
  function Ye(e) {
    g.setQueryData(b, (t) => (t == null ? t : { ...t, sections: e.map(Rn) }));
  }
  let Xe;
  t[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Xe = {}), (t[29] = Xe))
    : (Xe = t[29]);
  let [Ze, q] = (0, Q.useState)(Xe),
    Qe = (0, Q.useRef)(0),
    $e;
  t[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? (($e = new Map()), (t[30] = $e))
    : ($e = t[30]);
  let et = (0, Q.useRef)($e),
    tt;
  t[31] === q
    ? (tt = t[32])
    : ((tt = (e, t) => {
        let n = (Qe.current += 1);
        q((r) => ({
          ...r,
          [e.id]: t == null ? void 0 : { section: e, changes: t, revision: n },
        }));
      }),
      (t[31] = q),
      (t[32] = tt));
  let nt = tt,
    rt = (e, t) => {
      for (let n of e) {
        let e = et.current.get(n.id);
        (e?.title !== n.title || e.description !== n.description) &&
          nt(n, t.find((e) => e.sectionId === n.id) ?? null);
      }
    };
  function at(e, t) {
    (t == null ? et.current.delete(e.id) : et.current.set(e.id, e),
      nt(e, t),
      g.setQueryData(b, (t) => {
        if (t == null) return t;
        let n = t.sections.findIndex((t) => t.id === e.id),
          r = [...t.sections];
        return (n === -1 ? r.push(e) : (r[n] = e), { ...t, sections: r });
      }));
  }
  let ot;
  t[33] !== g || t[34] !== q || t[35] !== b
    ? ((ot = (e) => {
        (et.current.delete(e),
          q((t) => ({ ...t, [e]: void 0 })),
          g.setQueryData(b, (t) =>
            t == null
              ? t
              : { ...t, sections: t.sections.filter((t) => t.id !== e) },
          ));
      }),
      (t[33] = g),
      (t[34] = q),
      (t[35] = b),
      (t[36] = ot))
    : (ot = t[36]);
  let st = ot,
    ct;
  t[37] !== g || t[38] !== b
    ? ((ct = (e) => {
        g.setQueryData(b, (t) => {
          if (t == null) return t;
          let n = new Set(e.deletedSectionIds),
            r = new Map(e.updatedSections.map(Ln)),
            i = t.sections
              .filter((e) => !n.has(e.id))
              .map((e) => r.get(e.id) ?? e),
            a = new Set(i.map(In));
          for (let t of e.updatedSections) a.has(t.id) || i.push(t);
          return {
            ...t,
            generatedAtIso:
              e.summaryChecksum?.cachedGeneratedAtIso ?? t.generatedAtIso,
            sections: i,
            sourceChecksum:
              e.summaryChecksum?.cachedSourceChecksum ?? t.sourceChecksum,
          };
        });
      }),
      (t[37] = g),
      (t[38] = b),
      (t[39] = ct))
    : (ct = t[39]);
  let lt = ct,
    ut;
  t[40] !== r ||
  t[41] !== _ ||
  t[42] !== ve ||
  t[43] !== st ||
  t[44] !== g ||
  t[45] !== U ||
  t[46] !== K ||
  t[47] !== at ||
  t[48] !== b
    ? ((ut = (e) => {
        Ke.current = new AbortController();
        let t = g.getQueryData(b);
        if (t == null) throw Error(`Memory summary is unavailable`);
        let n = t.sections.filter(Fn).map(zn),
          i = e.targetSection == null ? null : zn(e.targetSection);
        return Vn(
          {
            conversationId: ve,
            correction: e.correction,
            currentSections: n,
            targetAction: e.targetAction,
            targetSection: i,
            targetSectionId: i?.id ?? null,
            targetText: i == null ? null : e.targetText,
          },
          {
            accountId: r,
            signal: Ke.current.signal,
            onAssistantResponse: (e) => {
              let { didUpdateSummary: t, text: n } = e;
              _ && !t && U(n);
            },
            onCorrectionTargets: K,
            onDeletedSection: (e) => {
              (Ge.current.add(e), st(e));
            },
            onUpdatedSection: (e, t) => {
              let n = !g.getQueryData(b)?.sections.some((t) => t.id === e.id);
              (K((t) =>
                t == null
                  ? t
                  : {
                      ...t,
                      createNewSection:
                        t.createNewSection &&
                        (!n ||
                          (t.newSection != null && t.newSection.id !== e.id)),
                      sections: t.sections.filter((t) => t.id !== e.id),
                    },
              ),
                Ge.current.add(e.id),
                at(e, t));
            },
          },
        );
      }),
      (t[40] = r),
      (t[41] = _),
      (t[42] = ve),
      (t[43] = st),
      (t[44] = g),
      (t[45] = U),
      (t[46] = K),
      (t[47] = at),
      (t[48] = b),
      (t[49] = ut))
    : (ut = t[49]);
  let dt;
  t[50] !== y || t[51] !== g || t[52] !== q || t[53] !== b
    ? ((dt = async () => (
        await g.cancelQueries({ queryKey: y }),
        q({}),
        et.current.clear(),
        g.getQueryData(b)
      )),
      (t[50] = y),
      (t[51] = g),
      (t[52] = q),
      (t[53] = b),
      (t[54] = dt))
    : (dt = t[54]);
  let ft;
  t[55] !== y ||
  t[56] !== lt ||
  t[57] !== _ ||
  t[58] !== C ||
  t[59] !== rt ||
  t[60] !== h ||
  t[61] !== g ||
  t[62] !== m ||
  t[63] !== U ||
  t[64] !== be ||
  t[65] !== K ||
  t[66] !== Ee
    ? ((ft = async (e) => {
        (await g.invalidateQueries({ queryKey: y, refetchType: `none` }),
          lt(e),
          rt(e.updatedSections, e.sectionChanges));
        let t =
            Ge.current.size > 0 ||
            e.updatedSections.length > 0 ||
            e.deletedSectionIds.length > 0,
          n = _ && !t ? e.assistantResponse?.trim() : null;
        (_ && !t && (n || e.conversationId != null)
          ? (U(n ?? ``), Ee(Pn))
          : U(null),
          K(null),
          be(e.conversationId),
          g.invalidateQueries({ queryKey: C }),
          e.ok &&
            !n &&
            !t &&
            (!_ || e.conversationId == null) &&
            m.get(pe).info(
              h.formatMessage({
                id: `chatgpt.settings.about_you.correction.toast.noop`,
                defaultMessage: `No memory changes were made`,
                description: `Toast shown when an About You request does not change any memory summary information`,
              }),
              { id: `about_you_memory_correction_noop` },
            ));
      }),
      (t[55] = y),
      (t[56] = lt),
      (t[57] = _),
      (t[58] = C),
      (t[59] = rt),
      (t[60] = h),
      (t[61] = g),
      (t[62] = m),
      (t[63] = U),
      (t[64] = be),
      (t[65] = K),
      (t[66] = Ee),
      (t[67] = ft))
    : (ft = t[67]);
  let pt;
  t[68] !== h ||
  t[69] !== g ||
  t[70] !== m ||
  t[71] !== U ||
  t[72] !== K ||
  t[73] !== R ||
  t[74] !== q ||
  t[75] !== H ||
  t[76] !== B ||
  t[77] !== V ||
  t[78] !== b
    ? ((pt = (e, t, n) => {
        Ke.current?.signal.aborted ||
          (q({}),
          U(null),
          K(null),
          R(t.correction),
          B(t.targetSection),
          V(t.targetText),
          H(t.targetAction),
          n != null && g.setQueryData(b, n),
          g.refetchQueries({ queryKey: b }),
          m.get(pe).danger(
            h.formatMessage({
              id: `settings.chatGpt.personalization.memory.summary.correction.error`,
              defaultMessage: `Could not update your memory summary. Please try again.`,
              description: `Error toast after an Ask or update request in the Memory summary dialog fails`,
            }),
            {
              errorAnalytics: {
                toastId: `about_you_memory_correction_failed`,
              },
            },
          ));
      }),
      (t[68] = h),
      (t[69] = g),
      (t[70] = m),
      (t[71] = U),
      (t[72] = K),
      (t[73] = R),
      (t[74] = q),
      (t[75] = H),
      (t[76] = B),
      (t[77] = V),
      (t[78] = b),
      (t[79] = pt))
    : (pt = t[79]);
  let mt;
  t[80] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((mt = () => {
        Ke.current = null;
      }),
      (t[80] = mt))
    : (mt = t[80]);
  let ht;
  t[81] !== ut || t[82] !== dt || t[83] !== ft || t[84] !== pt
    ? ((ht = {
        mutationFn: ut,
        onMutate: dt,
        onSuccess: ft,
        onError: pt,
        onSettled: mt,
      }),
      (t[81] = ut),
      (t[82] = dt),
      (t[83] = ft),
      (t[84] = pt),
      (t[85] = ht))
    : (ht = t[85]);
  let gt = N(ht),
    _t;
  t[86] !== r ||
  t[87] !== o ||
  t[88] !== g ||
  t[89] !== at ||
  t[90] !== Ye ||
  t[91] !== p ||
  t[92] !== b
    ? ((_t = () => (
        (Ke.current = new AbortController()),
        Hn({
          accountId: r,
          contextualHint: o,
          source: p,
          signal: Ke.current.signal,
          onStarted: (e) => g.setQueryData(b, e),
          onSectionTypes: Ye,
          onUpdatedSection: at,
        })
      )),
      (t[86] = r),
      (t[87] = o),
      (t[88] = g),
      (t[89] = at),
      (t[90] = Ye),
      (t[91] = p),
      (t[92] = b),
      (t[93] = _t))
    : (_t = t[93]);
  let vt;
  t[94] !== y ||
  t[95] !== g ||
  t[96] !== q ||
  t[97] !== H ||
  t[98] !== B ||
  t[99] !== V ||
  t[100] !== G ||
  t[101] !== b ||
  t[102] !== ge ||
  t[103] !== z ||
  t[104] !== me
    ? ((vt = async () => {
        await g.cancelQueries({ queryKey: y });
        let e = {
          summary: g.getQueryData(b),
          targetSection: z,
          targetText: me,
          targetAction: ge,
        };
        return (
          e.summary != null &&
            g.setQueryData(b, { ...e.summary, sections: [] }),
          q({}),
          et.current.clear(),
          B(null),
          V(null),
          H(`correct`),
          G(null),
          e
        );
      }),
      (t[94] = y),
      (t[95] = g),
      (t[96] = q),
      (t[97] = H),
      (t[98] = B),
      (t[99] = V),
      (t[100] = G),
      (t[101] = b),
      (t[102] = ge),
      (t[103] = z),
      (t[104] = me),
      (t[105] = vt))
    : (vt = t[105]);
  let yt;
  t[106] !== y ||
  t[107] !== C ||
  t[108] !== rt ||
  t[109] !== g ||
  t[110] !== U ||
  t[111] !== be ||
  t[112] !== b
    ? ((yt = async (e) => {
        let { sectionChanges: t, ...n } = e;
        (await g.invalidateQueries({ queryKey: y, refetchType: `none` }),
          g.setQueryData(b, n),
          rt(n.sections, t),
          U(null),
          be(null),
          g.invalidateQueries({ queryKey: C }));
      }),
      (t[106] = y),
      (t[107] = C),
      (t[108] = rt),
      (t[109] = g),
      (t[110] = U),
      (t[111] = be),
      (t[112] = b),
      (t[113] = yt))
    : (yt = t[113]);
  let bt;
  t[114] !== h ||
  t[115] !== g ||
  t[116] !== m ||
  t[117] !== q ||
  t[118] !== H ||
  t[119] !== B ||
  t[120] !== V ||
  t[121] !== b
    ? ((bt = (e, t, n) => {
        Ke.current?.signal.aborted ||
          (q({}),
          n != null &&
            (g.setQueryData(b, n.summary),
            B(n.targetSection),
            V(n.targetText),
            H(n.targetAction)),
          m.get(pe).danger(
            h.formatMessage({
              id: `settings.chatGpt.personalization.memory.summary.refresh.error`,
              defaultMessage: `Could not refresh your memory summary. Please try again.`,
              description: `Error toast after refreshing the Memory summary fails`,
            }),
            {
              errorAnalytics: {
                toastId: `about_you_summary_regenerate_failed`,
              },
            },
          ));
      }),
      (t[114] = h),
      (t[115] = g),
      (t[116] = m),
      (t[117] = q),
      (t[118] = H),
      (t[119] = B),
      (t[120] = V),
      (t[121] = b),
      (t[122] = bt))
    : (bt = t[122]);
  let xt;
  t[123] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((xt = () => {
        Ke.current = null;
      }),
      (t[123] = xt))
    : (xt = t[123]);
  let St;
  t[124] !== _t || t[125] !== vt || t[126] !== yt || t[127] !== bt
    ? ((St = {
        mutationFn: _t,
        onMutate: vt,
        onSuccess: yt,
        onError: bt,
        onSettled: xt,
      }),
      (t[124] = _t),
      (t[125] = vt),
      (t[126] = yt),
      (t[127] = bt),
      (t[128] = St))
    : (St = t[128]);
  let Ct = N(St),
    wt;
  t[129] !== y || t[130] !== C || t[131] !== c || t[132] !== g || t[133] !== W
    ? ((wt = async () => {
        (await g.cancelQueries({ queryKey: y }),
          g.removeQueries({ queryKey: y }),
          g.removeQueries({ queryKey: C }),
          W(null),
          c());
      }),
      (t[129] = y),
      (t[130] = C),
      (t[131] = c),
      (t[132] = g),
      (t[133] = W),
      (t[134] = wt))
    : (wt = t[134]);
  let Tt;
  t[135] !== h || t[136] !== m
    ? ((Tt = () => {
        m.get(pe).danger(
          h.formatMessage({
            id: `settings.memory_summary.delete_and_turn_off.error_toast`,
            defaultMessage: `Could not delete and turn off memory. Please try again.`,
            description: `Error toast shown when deleting improved memory and turning Memory off fails`,
          }),
          { errorAnalytics: { toastId: `memory_summary_turn_off_failed` } },
        );
      }),
      (t[135] = h),
      (t[136] = m),
      (t[137] = Tt))
    : (Tt = t[137]);
  let Et;
  t[138] !== l || t[139] !== wt || t[140] !== Tt
    ? ((Et = { mutationFn: l, onSuccess: wt, onError: Tt }),
      (t[138] = l),
      (t[139] = wt),
      (t[140] = Tt),
      (t[141] = Et))
    : (Et = t[141]);
  let Dt = N(Et),
    Ot;
  t[142] === y
    ? (Ot = t[143])
    : ((Ot = { mutationKey: y }), (t[142] = y), (t[143] = Ot));
  let kt = we(Ot),
    J = j || gt.isPending || kt > 0 || Ct.isPending || Dt.isPending,
    At = M || ((j || Ct.isPending) && (k || D?.sections.length === 0)),
    jt = D != null && D.sections.length > 0 && !k,
    Mt = F?.isStale === !0 && F.sourceChecksum != null,
    Nt;
  t[144] !== r ||
  t[145] !== h ||
  t[146] !== J ||
  t[147] !== c ||
  t[148] !== Ct ||
  t[149] !== W ||
  t[150] !== Mt ||
  t[151] !== jt ||
  t[152] !== D?.debugConversationId
    ? ((Nt = jt
        ? (0, $.jsxs)(Fe, {
            align: `end`,
            contentWidth: `menu`,
            side: `bottom`,
            sideOffset: 4,
            triggerButton: (0, $.jsx)(E, {
              "aria-label": h.formatMessage({
                id: `settings.chatGpt.personalization.memory.summary.menu`,
                defaultMessage: `About You menu`,
                description: `Accessible label for the Memory summary overflow menu`,
              }),
              className: `size-8`,
              color: `ghostActive`,
              radius: `full`,
              size: `icon`,
              uniform: !0,
              children: (0, $.jsx)(Be, {}),
            }),
            children: [
              (0, $.jsx)(ye.Item, {
                leftIcon: (0, $.jsx)(Pe, {}),
                onSelect: () => W(`about`),
                children: (0, $.jsx)(O, {
                  id: `settings.memory_summary.actions.about_memory`,
                  defaultMessage: `About memory`,
                  description: `Overflow menu item that explains the Memory summary`,
                }),
              }),
              Mt
                ? (0, $.jsx)(ye.Item, {
                    disabled: J,
                    leftIcon: (0, $.jsx)(Oe, {}),
                    onSelect: () => Ct.mutate(),
                    children: (0, $.jsx)(O, {
                      id: `settings.chatGpt.personalization.memory.summary.refresh`,
                      defaultMessage: `Refresh summary`,
                      description: `Overflow menu item that refreshes the Memory summary`,
                    }),
                  })
                : null,
              null,
              (0, $.jsx)(ye.Group, {
                children: (0, $.jsx)(ye.Item, {
                  disabled: J,
                  leftIcon: (0, $.jsx)(Ne, {}),
                  onSelect: () => W(`delete-and-turn-off`),
                  tone: `danger`,
                  children: (0, $.jsx)(O, {
                    id: `settings.memory_summary.actions.delete_and_turn_off`,
                    defaultMessage: `Delete and turn off memory`,
                    description: `Destructive overflow menu item that deletes improved memory and turns Memory off`,
                  }),
                }),
              }),
            ],
          })
        : null),
      (t[144] = r),
      (t[145] = h),
      (t[146] = J),
      (t[147] = c),
      (t[148] = Ct),
      (t[149] = W),
      (t[150] = Mt),
      (t[151] = jt),
      (t[152] = D?.debugConversationId),
      (t[153] = Nt))
    : (Nt = t[153]);
  let Pt = Nt,
    Ft;
  t[154] !== gt ||
  t[155] !== J ||
  t[156] !== U ||
  t[157] !== K ||
  t[158] !== R ||
  t[159] !== q ||
  t[160] !== H ||
  t[161] !== B ||
  t[162] !== V ||
  t[163] !== G
    ? ((Ft = (e) => {
        J ||
          (U(null),
          G(null),
          K(null),
          q({}),
          Ge.current.clear(),
          R(``),
          B(null),
          V(null),
          H(`correct`),
          (Me.current = null),
          gt.mutate(e));
      }),
      (t[154] = gt),
      (t[155] = J),
      (t[156] = U),
      (t[157] = K),
      (t[158] = R),
      (t[159] = q),
      (t[160] = H),
      (t[161] = B),
      (t[162] = V),
      (t[163] = G),
      (t[164] = Ft))
    : (Ft = t[164]);
  let It = Ft,
    Lt;
  t[165] !== U ||
  t[166] !== R ||
  t[167] !== H ||
  t[168] !== B ||
  t[169] !== V ||
  t[170] !== It
    ? ((Lt = (e) => {
        let { followUp: t, section: n } = e;
        if (t.action === `auto_send`) {
          It({
            correction: t.prompt,
            targetAction: `correct`,
            targetSection: n,
            targetText: null,
          });
          return;
        }
        ((Me.current = e),
          U(null),
          H(`correct`),
          t.action === `targeted_reply`
            ? (R(``), B(n), V(t.prompt))
            : (R(t.prompt), B(null), V(null)),
          Ie.current?.focus());
      }),
      (t[165] = U),
      (t[166] = R),
      (t[167] = H),
      (t[168] = B),
      (t[169] = V),
      (t[170] = It),
      (t[171] = Lt))
    : (Lt = t[171]);
  let Rt = Lt,
    zt;
  t[172] !== Rt || t[173] !== L.length || t[174] !== J || t[175] !== Ae
    ? ((zt = (e, t) => {
        if (J) return;
        let n = Me.current;
        if (
          L.length > 0 &&
          n?.section.id === t.id &&
          n.followUp.action === e.action &&
          n.followUp.prompt === e.prompt
        )
          return;
        let r = { followUp: e, section: t };
        L.length > 0 ? Ae(r) : Rt(r);
      }),
      (t[172] = Rt),
      (t[173] = L.length),
      (t[174] = J),
      (t[175] = Ae),
      (t[176] = zt))
    : (zt = t[176]);
  let Bt = zt,
    Vt;
  t[177] !== L ||
  t[178] !== J ||
  t[179] !== It ||
  t[180] !== ge ||
  t[181] !== z ||
  t[182] !== me
    ? ((Vt = (e) => {
        e.preventDefault();
        let t = L.trim();
        t &&
          !J &&
          It({
            correction: t,
            targetAction: ge,
            targetSection: z,
            targetText: me,
          });
      }),
      (t[177] = L),
      (t[178] = J),
      (t[179] = It),
      (t[180] = ge),
      (t[181] = z),
      (t[182] = me),
      (t[183] = Vt))
    : (Vt = t[183]);
  let Ht = Vt,
    Ut;
  t[184] !== H || t[185] !== B || t[186] !== V || t[187] !== G
    ? ((Ut = function (e, t) {
        (B(e),
          V(t),
          H(`correct`),
          G(null),
          (Me.current = null),
          window.getSelection()?.removeAllRanges(),
          Ie.current?.focus());
      }),
      (t[184] = H),
      (t[185] = B),
      (t[186] = V),
      (t[187] = G),
      (t[188] = Ut))
    : (Ut = t[188]);
  let Gt = Ut,
    qt;
  t[189] !== L.length ||
  t[190] !== J ||
  t[191] !== Gt ||
  t[192] !== Ae ||
  t[193] !== It
    ? ((qt = function (e, t) {
        if (!J) {
          if (e.action.type === `open_correction_composer`)
            Gt(t.section, t.text);
          else {
            window.getSelection()?.removeAllRanges();
            let n = {
              correction: e.action.submissionText,
              targetAction: e.action.targetAction,
              targetSection: t.section,
              targetText: t.text,
            };
            L.length > 0 ? Ae(n) : It(n);
          }
        }
      }),
      (t[189] = L.length),
      (t[190] = J),
      (t[191] = Gt),
      (t[192] = Ae),
      (t[193] = It),
      (t[194] = qt))
    : (qt = t[194]);
  let Jt = qt,
    Yt;
  t[195] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Yt = { "aria-describedby": void 0 }), (t[195] = Yt))
    : (Yt = t[195]);
  let Y;
  t[196] === c
    ? (Y = t[197])
    : ((Y = (e) => {
        e || c();
      }),
      (t[196] = c),
      (t[197] = Y));
  let Xt;
  t[198] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Xt = (0, $.jsx)(Ce, {
        className: `min-w-0 truncate text-heading-sm leading-5 font-normal text-default`,
        children: (0, $.jsx)(O, {
          id: `settings.chatGpt.personalization.memory.summary`,
          defaultMessage: `Memory summary`,
          description: `Title for the ChatGPT memory summary dialog`,
        }),
      })),
      (t[198] = Xt))
    : (Xt = t[198]);
  let Zt;
  t[199] !== h || t[200] !== J || t[201] !== jt || t[202] !== Pt || t[203] !== D
    ? ((Zt =
        jt && D != null
          ? (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(`span`, {
                  className: `min-w-0 flex-1 truncate text-sm leading-5 font-normal text-secondary max-sm:hidden`,
                  children: Bn(h, J ? void 0 : D.generatedAtIso),
                }),
                (0, $.jsx)(`div`, {
                  className: `ms-auto shrink-0`,
                  children: Pt,
                }),
              ],
            })
          : null),
      (t[199] = h),
      (t[200] = J),
      (t[201] = jt),
      (t[202] = Pt),
      (t[203] = D),
      (t[204] = Zt))
    : (Zt = t[204]);
  let Qt;
  t[205] === Zt
    ? (Qt = t[206])
    : ((Qt = (0, $.jsx)(S, {
        className: `shrink-0 border-b border-default px-6 pe-14 pt-3 pb-3 first:pt-3`,
        children: (0, $.jsxs)(`div`, {
          className: `flex min-h-8 min-w-0 items-center gap-3`,
          children: [Xt, Zt],
        }),
      })),
      (t[205] = Zt),
      (t[206] = Qt));
  let $t = At
      ? `flex flex-col overflow-hidden`
      : `overflow-y-auto px-6 pt-2 pb-4`,
    en;
  t[207] === $t
    ? (en = t[208])
    : ((en = ee(`min-h-0 flex-1 overscroll-contain`, $t)),
      (t[207] = $t),
      (t[208] = en));
  let tn;
  t[209] === h
    ? (tn = t[210])
    : ((tn = h.formatMessage({
        id: `settings.chatGpt.personalization.memory.summary.sections`,
        defaultMessage: `About You summary sections`,
        description: `Accessible label for the scrollable Memory summary sections`,
      })),
      (t[209] = h),
      (t[210] = tn));
  let rn;
  t[211] === G
    ? (rn = t[212])
    : ((rn = () => G(null)), (t[211] = G), (t[212] = rn));
  let an;
  t[213] === At
    ? (an = t[214])
    : ((an = At ? (0, $.jsx)(nn, {}) : null), (t[213] = At), (t[214] = an));
  let on;
  t[215] !== k || t[216] !== At || t[217] !== ne
    ? ((on =
        !At && k
          ? (0, $.jsxs)(`div`, {
              className: `flex h-full flex-col items-center justify-center gap-3 py-6 text-center`,
              children: [
                (0, $.jsx)(ae, { className: `text-tertiary` }),
                (0, $.jsx)(`p`, {
                  className: `text-sm text-danger`,
                  children: (0, $.jsx)(O, {
                    id: `settings.chatGpt.personalization.memory.summary.error`,
                    defaultMessage: `There was a problem generating this memory summary`,
                    description: `Error in the ChatGPT memory summary dialog`,
                  }),
                }),
                (0, $.jsx)(E, {
                  color: `secondary`,
                  onClick: () => void ne(),
                  children: (0, $.jsx)(O, {
                    id: `settings.chatGpt.personalization.memory.summary.retry`,
                    defaultMessage: `Try again`,
                    description: `Button to retry loading the Memory summary`,
                  }),
                }),
              ],
            })
          : null),
      (t[215] = k),
      (t[216] = At),
      (t[217] = ne),
      (t[218] = on))
    : (on = t[218]);
  let cn;
  t[219] !== k || t[220] !== At || t[221] !== D
    ? ((cn =
        !At && !k && D?.sections.length === 0
          ? (0, $.jsxs)(`div`, {
              className: `flex h-full flex-col items-center justify-center gap-3 px-6 text-center text-secondary`,
              children: [
                (0, $.jsx)(ae, {}),
                (0, $.jsx)(`p`, {
                  className: `max-w-md text-base leading-6`,
                  children:
                    D.emptyStateMessage ||
                    (0, $.jsx)(O, {
                      id: `settings.chatGpt.personalization.memory.summary.empty`,
                      defaultMessage: `ChatGPT doesn’t know much about you yet. As you chat, you’ll see what it’s learned here.`,
                      description: `Empty Memory summary explaining that information will appear as the user chats`,
                    }),
                }),
              ],
            })
          : null),
      (t[219] = k),
      (t[220] = At),
      (t[221] = D),
      (t[222] = cn))
    : (cn = t[222]);
  let ln;
  t[223] !== xe ||
  t[224] !== gt ||
  t[225] !== ze ||
  t[226] !== Bt ||
  t[227] !== Ze ||
  t[228] !== h ||
  t[229] !== k ||
  t[230] !== j ||
  t[231] !== M ||
  t[232] !== J ||
  t[233] !== Ct ||
  t[234] !== Gt ||
  t[235] !== G ||
  t[236] !== D
    ? ((ln =
        !M && !k && D != null
          ? (0, $.jsxs)(`div`, {
              ref: Le,
              className: `flex flex-col`,
              children: [
                D.sections.map((e) => {
                  let t = Ze[e.id],
                    n =
                      t?.section.title === e.title &&
                      t.section.description === e.description;
                  return (0, $.jsx)(
                    Sn,
                    {
                      section: e,
                      changes: n ? t.changes : void 0,
                      highlightRevision: t?.revision,
                      disabled: J,
                      isUpdating:
                        ((j || Ct.isPending) && !e.description) ||
                        (gt.isPending &&
                          xe == null &&
                          (ze == null ||
                            ze.sections.some((t) => t.id === e.id))),
                      onEdit: (e) => Gt(e, null),
                      onFollowUp: Bt,
                      onSelectText: G,
                    },
                    e.id,
                  );
                }),
                gt.isPending &&
                ze?.createNewSection &&
                !D.sections.some((e) => e.id === ze.newSection?.id)
                  ? (0, $.jsx)(Sn, {
                      section: {
                        id: ze.newSection?.id ?? `pending-memory-section`,
                        title:
                          ze.newSection?.title ??
                          h.formatMessage({
                            id: `settings.chatGpt.personalization.memory.summary.newSection`,
                            defaultMessage: `New section`,
                            description: `Temporary heading while a new memory summary section is being generated`,
                          }),
                        description: ``,
                      },
                      changes: void 0,
                      highlightRevision: void 0,
                      disabled: !0,
                      isUpdating: !0,
                      onEdit: Nn,
                      onFollowUp: Bt,
                      onSelectText: G,
                    })
                  : null,
              ],
            })
          : null),
      (t[223] = xe),
      (t[224] = gt),
      (t[225] = ze),
      (t[226] = Bt),
      (t[227] = Ze),
      (t[228] = h),
      (t[229] = k),
      (t[230] = j),
      (t[231] = M),
      (t[232] = J),
      (t[233] = Ct),
      (t[234] = Gt),
      (t[235] = G),
      (t[236] = D),
      (t[237] = ln))
    : (ln = t[237]);
  let un;
  t[238] !== en ||
  t[239] !== tn ||
  t[240] !== rn ||
  t[241] !== an ||
  t[242] !== on ||
  t[243] !== cn ||
  t[244] !== ln
    ? ((un = (0, $.jsxs)(`div`, {
        className: en,
        role: `region`,
        "aria-label": tn,
        onScroll: rn,
        children: [an, on, cn, ln],
      })),
      (t[238] = en),
      (t[239] = tn),
      (t[240] = rn),
      (t[241] = an),
      (t[242] = on),
      (t[243] = cn),
      (t[244] = ln),
      (t[245] = un))
    : (un = t[245]);
  let dn;
  t[246] !== Jt ||
  t[247] !== J ||
  t[248] !== ce ||
  t[249] !== G ||
  t[250] !== Re
    ? ((dn =
        Re != null && ce?.length && !J
          ? (0, $.jsx)(Cn, {
              selection: Re,
              actions: ce,
              onAction: Jt,
              onDismiss: () => G(null),
            })
          : null),
      (t[246] = Jt),
      (t[247] = J),
      (t[248] = ce),
      (t[249] = G),
      (t[250] = Re),
      (t[251] = dn))
    : (dn = t[251]);
  let fn = _ && !J ? xe : null,
    X;
  t[252] === fn
    ? (X = t[253])
    : ((X = (0, $.jsx)(`div`, {
        role: `status`,
        "aria-atomic": `true`,
        className: `sr-only`,
        children: fn,
      })),
      (t[252] = fn),
      (t[253] = X));
  let pn;
  t[254] !== r ||
  t[255] !== xe ||
  t[256] !== _ ||
  t[257] !== ve ||
  t[258] !== L ||
  t[259] !== Ht ||
  t[260] !== k ||
  t[261] !== M ||
  t[262] !== J ||
  t[263] !== c ||
  t[264] !== Te ||
  t[265] !== R ||
  t[266] !== H ||
  t[267] !== B ||
  t[268] !== V ||
  t[269] !== D?.sections ||
  t[270] !== z ||
  t[271] !== me
    ? ((pn =
        !M && !k && D?.sections.length
          ? (0, $.jsx)(S, {
              className: `shrink-0 px-6 pt-2 pb-6`,
              children: (0, $.jsx)(Kt, {
                draft: L,
                targetSection: z,
                targetText: me,
                disabled: J,
                canAsk: _,
                inputRef: Ie,
                onDraftChange: R,
                onClearTarget: () => {
                  (B(null),
                    V(null),
                    H(`correct`),
                    (Me.current = null),
                    Ie.current?.focus());
                },
                onSubmit: Ht,
                response:
                  _ && xe != null && !J
                    ? (0, $.jsx)(
                        sn,
                        {
                          accountId: r,
                          conversationId: ve,
                          response: xe,
                          version: Te,
                          onOpenConversation: c,
                        },
                        Te,
                      )
                    : null,
              }),
            })
          : null),
      (t[254] = r),
      (t[255] = xe),
      (t[256] = _),
      (t[257] = ve),
      (t[258] = L),
      (t[259] = Ht),
      (t[260] = k),
      (t[261] = M),
      (t[262] = J),
      (t[263] = c),
      (t[264] = Te),
      (t[265] = R),
      (t[266] = H),
      (t[267] = B),
      (t[268] = V),
      (t[269] = D?.sections),
      (t[270] = z),
      (t[271] = me),
      (t[272] = pn))
    : (pn = t[272]);
  let mn;
  t[273] !== Qt ||
  t[274] !== un ||
  t[275] !== dn ||
  t[276] !== X ||
  t[277] !== pn
    ? ((mn = (0, $.jsxs)(le, {
        className: `overflow-hidden`,
        size: `full`,
        variant: `chatgpt`,
        children: [Qt, un, dn, X, pn],
      })),
      (t[273] = Qt),
      (t[274] = un),
      (t[275] = dn),
      (t[276] = X),
      (t[277] = pn),
      (t[278] = mn))
    : (mn = t[278]);
  let hn;
  t[279] !== Y || t[280] !== mn
    ? ((hn = (0, $.jsx)(he, {
        open: !0,
        contentProps: Yt,
        size: `xwideTall`,
        variant: `chatgpt`,
        onOpenChange: Y,
        children: mn,
      })),
      (t[279] = Y),
      (t[280] = mn),
      (t[281] = hn))
    : (hn = t[281]);
  let gn;
  t[282] !== De || t[283] !== W
    ? ((gn =
        De === `about`
          ? (0, $.jsx)(he, {
              open: !0,
              size: `compact`,
              variant: `chatgpt`,
              onOpenChange: (e) => {
                e || W(null);
              },
              children: (0, $.jsxs)(le, {
                children: [
                  (0, $.jsx)(S, {
                    children: (0, $.jsx)(f, {
                      title: (0, $.jsx)(Ce, {
                        children: (0, $.jsx)(O, {
                          id: `settings.memory_summary.about_memory_dialog.title`,
                          defaultMessage: `About memory`,
                          description: `Title of the informational Memory summary dialog`,
                        }),
                      }),
                      subtitle: (0, $.jsx)(n, {
                        children: (0, $.jsx)(O, {
                          id: `settings.memory_summary.about_memory_dialog.description`,
                          defaultMessage: `ChatGPT automatically remembers important information about you, and keeps it up to date. This summary page is a brief overview of what’s been remembered — not a complete list.`,
                          description: `Explanation of what the Memory summary represents`,
                        }),
                      }),
                    }),
                  }),
                  (0, $.jsx)(S, {
                    children: (0, $.jsx)(it, {
                      className: `text-info`,
                      href: Kn,
                      initiator: `external_link`,
                      openTarget: `external-browser`,
                      children: (0, $.jsx)(O, {
                        id: `settings.memory_summary.about_memory_dialog.learn_more_button`,
                        defaultMessage: `Learn more`,
                        description: `Link to the ChatGPT Memory Help Center collection`,
                      }),
                    }),
                  }),
                  (0, $.jsx)(S, {
                    children: (0, $.jsx)(de, {
                      children: (0, $.jsx)(E, {
                        onClick: () => W(null),
                        children: (0, $.jsx)(O, {
                          id: `settings.memory_summary.about_memory_dialog.dismiss_button`,
                          defaultMessage: `Got it`,
                          description: `Button that closes the About memory dialog`,
                        }),
                      }),
                    }),
                  }),
                ],
              }),
            })
          : null),
      (t[282] = De),
      (t[283] = W),
      (t[284] = gn))
    : (gn = t[284]);
  let _n;
  t[285] !== r || t[286] !== De || t[287] !== W
    ? ((_n = null), (t[285] = r), (t[286] = De), (t[287] = W), (t[288] = _n))
    : (_n = t[288]);
  let vn;
  t[289] !== Dt || t[290] !== De || t[291] !== W
    ? ((vn =
        De === `delete-and-turn-off`
          ? (0, $.jsx)(he, {
              open: !0,
              showDialogClose: !Dt.isPending,
              shouldIgnoreClickOutside: Dt.isPending,
              size: `compact`,
              variant: `chatgpt`,
              onOpenChange: (e) => {
                !e && !Dt.isPending && W(null);
              },
              children: (0, $.jsxs)(le, {
                as: `form`,
                onSubmit: (e) => {
                  (e.preventDefault(), Dt.mutate());
                },
                children: [
                  (0, $.jsx)(S, {
                    children: (0, $.jsx)(f, {
                      title: (0, $.jsx)(Ce, {
                        children: (0, $.jsx)(O, {
                          id: `settings.memory_summary.delete_and_turn_off_dialog.title`,
                          defaultMessage: `Delete and turn off memory?`,
                          description: `Confirmation title before deleting improved memory and turning Memory off`,
                        }),
                      }),
                      subtitle: (0, $.jsx)(n, {
                        children: (0, $.jsx)(O, {
                          id: `settings.memory_summary.delete_and_turn_off_dialog.description`,
                          defaultMessage: `ChatGPT will no longer remember important information about you, so your experience will be less personalized`,
                          description: `Warning shown before deleting improved memory and turning Memory off`,
                        }),
                      }),
                    }),
                  }),
                  (0, $.jsx)(S, {
                    children: (0, $.jsxs)(de, {
                      expandSingleButton: !1,
                      children: [
                        (0, $.jsx)(E, {
                          color: `secondary`,
                          disabled: Dt.isPending,
                          onClick: () => W(null),
                          children: (0, $.jsx)(O, {
                            id: `settings.memory_summary.delete_and_turn_off_dialog.cancel_button`,
                            defaultMessage: `Cancel`,
                            description: `Button cancelling deletion and leaving Memory on`,
                          }),
                        }),
                        (0, $.jsx)(E, {
                          color: `danger`,
                          loading: Dt.isPending,
                          type: `submit`,
                          children: (0, $.jsx)(O, {
                            id: `settings.memory_summary.delete_and_turn_off_dialog.confirm_button`,
                            defaultMessage: `Delete and turn off memory`,
                            description: `Button deleting improved memory and turning Memory off`,
                          }),
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            })
          : null),
      (t[289] = Dt),
      (t[290] = De),
      (t[291] = W),
      (t[292] = vn))
    : (vn = t[292]);
  let yn;
  t[293] !== Rt || t[294] !== ke || t[295] !== Ae || t[296] !== It
    ? ((yn =
        ke == null
          ? null
          : (0, $.jsx)(he, {
              open: !0,
              size: `compact`,
              variant: `chatgpt`,
              contentProps: {
                onCloseAutoFocus: (e) => {
                  (e.preventDefault(), Ie.current?.focus());
                },
              },
              onOpenChange: (e) => {
                e || Ae(null);
              },
              children: (0, $.jsxs)(le, {
                as: `form`,
                onSubmit: (e) => {
                  e.preventDefault();
                  let t = ke;
                  (Ae(null), `followUp` in t ? Rt(t) : It(t));
                },
                children: [
                  (0, $.jsx)(S, {
                    children: (0, $.jsx)(f, {
                      title: (0, $.jsx)(Ce, {
                        children: (0, $.jsx)(O, {
                          id: `chatgpt.settings.about_you.follow_up.replace_draft.dialog.title`,
                          defaultMessage: `Replace your drafted response?`,
                          description: `Title warning that a memory action will replace the current draft`,
                        }),
                      }),
                      subtitle: (0, $.jsx)(n, {
                        children: (0, $.jsx)(O, {
                          id: `chatgpt.settings.about_you.follow_up.replace_draft.dialog.description`,
                          defaultMessage: `The text you’ve entered won’t be saved`,
                          description: `Warning that replacing the Memory summary composer draft discards it`,
                        }),
                      }),
                    }),
                  }),
                  (0, $.jsx)(S, {
                    children: (0, $.jsxs)(de, {
                      expandSingleButton: !1,
                      children: [
                        (0, $.jsx)(E, {
                          color: `secondary`,
                          onClick: () => Ae(null),
                          children: (0, $.jsx)(O, {
                            id: `chatgpt.settings.about_you.follow_up.replace_draft.dialog.button.cancel`,
                            defaultMessage: `Cancel`,
                            description: `Button keeping the current Memory summary composer draft`,
                          }),
                        }),
                        (0, $.jsx)(E, {
                          type: `submit`,
                          children: (0, $.jsx)(O, {
                            id: `chatgpt.settings.about_you.follow_up.replace_draft.dialog.button.confirm`,
                            defaultMessage: `Replace`,
                            description: `Button replacing the current draft with a memory action`,
                          }),
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            })),
      (t[293] = Rt),
      (t[294] = ke),
      (t[295] = Ae),
      (t[296] = It),
      (t[297] = yn))
    : (yn = t[297]);
  let bn;
  return (
    t[298] !== hn ||
    t[299] !== gn ||
    t[300] !== _n ||
    t[301] !== vn ||
    t[302] !== yn
      ? ((bn = (0, $.jsxs)($.Fragment, { children: [hn, gn, _n, vn, yn] })),
        (t[298] = hn),
        (t[299] = gn),
        (t[300] = _n),
        (t[301] = vn),
        (t[302] = yn),
        (t[303] = bn))
      : (bn = t[303]),
    bn
  );
}
function Nn() {}
function Pn(e) {
  return e + 1;
}
function Fn(e) {
  return e.description.trim().length > 0;
}
function In(e) {
  return e.id;
}
function Ln(e) {
  return [e.id, e];
}
function Rn(e) {
  return { ...e, description: `` };
}
function zn(e) {
  return { description: e.description, id: e.id, title: e.title };
}
function Bn(e, t) {
  if (t == null)
    return e.formatMessage({
      id: `settings.chatGpt.personalization.memory.summary.updating`,
      defaultMessage: `Updating`,
      description: `Status shown while the Memory summary is updating`,
    });
  let n = Date.parse(t);
  if (!Number.isFinite(n))
    return e.formatMessage({
      id: `settings.chatGpt.personalization.memory.summary.updatedJustNow`,
      defaultMessage: `Updated just now`,
      description: `Memory summary timestamp when its exact age is unavailable`,
    });
  let r = Math.max(0, Math.floor((Date.now() - n) / 1e3));
  if (r < 60)
    return e.formatMessage({
      id: `settings.chatGpt.personalization.memory.summary.updatedJustNow`,
      defaultMessage: `Updated just now`,
      description: `Memory summary timestamp for a very recent update`,
    });
  let i = Math.floor(r / 60);
  if (i < 60)
    return e.formatMessage(
      {
        id: `settings.chatGpt.personalization.memory.summary.updatedMinutesAgo`,
        defaultMessage: `Updated {count, plural, one {# minute ago} other {# minutes ago}}`,
        description: `Memory summary timestamp in minutes`,
      },
      { count: i },
    );
  let a = Math.floor(i / 60);
  if (a < 24)
    return e.formatMessage(
      {
        id: `settings.chatGpt.personalization.memory.summary.updatedHoursAgo`,
        defaultMessage: `Updated {count, plural, one {# hour ago} other {# hours ago}}`,
        description: `Memory summary timestamp in hours`,
      },
      { count: a },
    );
  let o = Math.floor(a / 24);
  return e.formatMessage(
    {
      id: `settings.chatGpt.personalization.memory.summary.updatedDaysAgo`,
      defaultMessage: `Updated {count, plural, one {# day ago} other {# days ago}}`,
      description: `Memory summary timestamp in days`,
    },
    { count: o },
  );
}
function Vn(e, t) {
  return new Promise((n, r) => {
    let i = null,
      o = !1,
      s = null,
      c = () => {
        o ||
          ((o = !0),
          s != null && a.cancelStream(s),
          r(new DOMException(`Memory correction cancelled`, `AbortError`)));
      },
      l = (e) => {
        o || ((o = !0), t.signal?.removeEventListener(`abort`, c), r(Error(e)));
      };
    if (t.signal?.aborted) {
      c();
      return;
    }
    ((s = a.streamPost(`/memories/about_you/correction`, {
      additionalHeaders: { "ChatGPT-Account-ID": t.accountId },
      body: JSON.stringify(e),
      onComplete: () => {
        l(`About You correction stream ended without a result`);
      },
      onError: (e) => {
        l(e.error);
      },
      onEvent: (e) => {
        if (!o) {
          if (e.event === `correction_targets`) {
            let n = Ht.safeParse(e.data);
            n.success && t.onCorrectionTargets?.(n.data);
            return;
          }
          if (e.event === `assistant_response`) {
            let n = Rt.safeParse(e.data);
            n.success &&
              n.data.response.trim() &&
              ((i = n.data.response.trim()),
              t.onAssistantResponse?.({
                didUpdateSummary: n.data.didUpdateSummary,
                text: i,
              }));
            return;
          }
          if (e.event === `section`) {
            let n = zt.safeParse(e.data);
            if (n.success && n.data.section != null)
              try {
                let e = Et(
                  n.data.changes === void 0 ? void 0 : [n.data.changes],
                  [n.data.section],
                );
                t.onUpdatedSection?.(n.data.section, e[0] ?? null);
              } catch (e) {
                l(
                  e instanceof Error
                    ? e.message
                    : `Invalid About You section changes`,
                );
              }
            return;
          }
          if (e.event === `section_deleted`) {
            let n = Bt.safeParse(e.data);
            n.success &&
              n.data.sectionId != null &&
              t.onDeletedSection?.(n.data.sectionId);
            return;
          }
          if (e.event === `error`) {
            l(`About You correction stream failed`);
            return;
          }
          if (!(e.event !== `done` || o))
            try {
              let r = Un(e.data, i);
              if (!r.ok) {
                l(`About You correction failed`);
                return;
              }
              ((o = !0), t.signal?.removeEventListener(`abort`, c), n(r));
            } catch (e) {
              l(
                e instanceof Error
                  ? e.message
                  : `Invalid About You correction response`,
              );
            }
        }
      },
    })),
      o || t.signal?.addEventListener(`abort`, c, { once: !0 }));
  });
}
function Hn(e, t = `/memories/about_you/summary/regenerate`) {
  return new Promise((n, r) => {
    let i = !1,
      o = null,
      s = () => {
        i ||
          ((i = !0),
          o != null && a.cancelStream(o),
          r(new DOMException(`Memory summary cancelled`, `AbortError`)));
      },
      c = (t) => {
        i || ((i = !0), e.signal?.removeEventListener(`abort`, s), r(Error(t)));
      };
    if (e.signal?.aborted) {
      s();
      return;
    }
    ((o = a.streamPost(t, {
      additionalHeaders: { "ChatGPT-Account-ID": e.accountId },
      body: JSON.stringify({
        contextual_hint: e.contextualHint,
        force_regenerate: e.contextualHint != null || void 0,
      }),
      onComplete: () => {
        c(`About You regeneration stream ended without a result`);
      },
      onError: (e) => {
        c(e.error);
      },
      onEvent: (t) => {
        if (i) return;
        if (
          t.event === `started` &&
          t.data != null &&
          typeof t.data == `object`
        ) {
          let n = Ft.safeParse({ ...t.data, sections: [] });
          n.success && e.onStarted?.({ ...n.data, sectionChanges: [] });
          return;
        }
        if (t.event === `section_types`) {
          let n = Ht.safeParse(t.data);
          n.success && e.onSectionTypes?.(n.data.sections);
          return;
        }
        if (t.event === `section`) {
          let n = zt.safeParse(t.data);
          if (n.success && n.data.section != null)
            try {
              let t = Et(
                n.data.changes === void 0 ? void 0 : [n.data.changes],
                [n.data.section],
              );
              e.onUpdatedSection?.(n.data.section, t[0] ?? null);
            } catch (e) {
              c(
                e instanceof Error
                  ? e.message
                  : `Invalid About You section changes`,
              );
            }
          return;
        }
        if (t.event === `error`) {
          c(`About You regeneration stream failed`);
          return;
        }
        if (t.event !== `done` || i) return;
        let r = Ft.safeParse(t.data);
        if (!r.success || !r.data.generatedAtIso) {
          c(`Invalid About You regeneration response`);
          return;
        }
        try {
          let t = Et(r.data.sectionChanges, r.data.sections);
          ((i = !0),
            e.signal?.removeEventListener(`abort`, s),
            n({ ...r.data, sectionChanges: t }));
        } catch (e) {
          c(
            e instanceof Error
              ? e.message
              : `Invalid About You section changes`,
          );
        }
      },
      parameters: { query: { source: e.source ?? `personalization-setting` } },
    })),
      i || e.signal?.addEventListener(`abort`, s, { once: !0 }));
  });
}
function Un(e, t) {
  let n = Lt.parse(e);
  return {
    ...n,
    sectionChanges: Et(n.sectionChanges, n.updatedSections),
    assistantResponse: n.assistantResponse ?? t,
  };
}
async function Wn(e, t) {
  if (t != null && e != null)
    try {
      return await Hn(
        { ...t, accountId: e },
        `/memories/about_you/summary/stream`,
      );
    } catch (e) {
      if (t.signal?.aborted) throw e;
    }
  let n = await a.safePost(`/memories/about_you/summary`, {
      signal: t?.signal,
      additionalHeaders: e == null ? void 0 : { "ChatGPT-Account-ID": e },
      parameters: { query: { source: t?.source ?? `personalization-setting` } },
      requestBody:
        t?.contextualHint == null
          ? void 0
          : { contextual_hint: t.contextualHint, force_regenerate: !0 },
    }),
    r = Ft.parse(n);
  return { ...r, sectionChanges: Et(r.sectionChanges, r.sections) };
}
var Gn, Q, $, Kn;
function qn() {
  return (qn = e(() => {
    ((Gn = K()),
      t(),
      V(),
      Ue(),
      De(),
      R(),
      Ee(),
      (Q = be()),
      A(),
      J(),
      Gt(),
      h(),
      xe(),
      M(),
      Ve(),
      me(),
      Re(),
      rt(),
      Ge(),
      Ke(),
      L(),
      b(),
      _(),
      m(),
      Xt(),
      on(),
      pn(),
      An(),
      vt(),
      ($ = Te()),
      (Kn = `https://help.openai.com/en/collections/8471548-memory`));
  }))();
}
export { Hn as a, qn as i, jn as n, Vn as o, Wn as r, Mn as t };
//# sourceMappingURL=about-you-summary-e47a133351f7.js.map
