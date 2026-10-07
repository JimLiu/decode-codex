import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B8t as n,
  BT as r,
  CE as i,
  DOt as a,
  DT as o,
  Dqt as s,
  EOt as c,
  GJt as l,
  Gp as u,
  H9t as d,
  HMt as f,
  Hcn as p,
  I9t as m,
  IT as h,
  IVt as g,
  Iet as _,
  J8t as v,
  KJt as y,
  KNt as b,
  Kp as x,
  L8t as S,
  LE as C,
  Lun as w,
  MC as T,
  ME as E,
  MKt as D,
  Mst as O,
  Nin as k,
  Nst as A,
  O2 as j,
  Oin as M,
  PC as N,
  PE as P,
  Q3 as F,
  Q8t as ee,
  QT as I,
  Qcn as te,
  R1 as ne,
  R8t as L,
  R9t as re,
  RC as R,
  RE as ie,
  Rin as ae,
  SE as oe,
  Stn as z,
  Tet as se,
  UPt as ce,
  Ucn as B,
  Up as le,
  W4 as ue,
  W9t as de,
  WMt as fe,
  Wp as pe,
  X6 as me,
  XT as he,
  YPt as ge,
  Z8t as _e,
  ZG as V,
  ZRt as ve,
  _en as ye,
  c4t as be,
  cC as xe,
  cfn as Se,
  eln as H,
  f7t as Ce,
  gIt as we,
  hEt as Te,
  hIt as Ee,
  i4t as De,
  i6 as Oe,
  jT as ke,
  m7t as Ae,
  mEt as U,
  nC as W,
  nE as je,
  nzt as Me,
  oC as Ne,
  pC as Pe,
  q8t as Fe,
  r6 as Ie,
  rC as G,
  rE as Le,
  rdn as Re,
  sfn as ze,
  tdn as Be,
  uen as Ve,
  vEt as He,
  vYt as Ue,
  vtt as We,
  xtn as Ge,
  y7t as Ke,
  z8t as qe,
  z9t as Je,
  zC as Ye,
  zT as Xe,
} from "./app-shared-122c56612a72.js";
import {
  AO as Ze,
  CKt as Qe,
  Cc as $e,
  Ec as et,
  Gc as tt,
  Jit as nt,
  Kit as rt,
  Mr as it,
  Nr as at,
  Oc as ot,
  P2t as st,
  Qc as ct,
  Sc as lt,
  TKt as ut,
  Uc as dt,
  Wc as ft,
  Wit as pt,
  Wl as mt,
  Xl as ht,
  Yit as K,
  Zl as gt,
  al as _t,
  au as vt,
  cl as yt,
  cu as bt,
  eMn as xt,
  el as St,
  iX as Ct,
  il as wt,
  jO as Tt,
  kc as Et,
  oMn as Dt,
  rX as Ot,
  rl as kt,
  sl as At,
  su as jt,
  vbn as Mt,
  wc as Nt,
  ybn as Pt,
} from "./app-initial-69cd8dbddec5.js";
import {
  Bu as Ft,
  Fu as It,
  Gu as Lt,
  Iu as Rt,
  Jm as zt,
  Ku as Bt,
  Lu as Vt,
  Pu as Ht,
  Ru as Ut,
  Sd as Wt,
  Td as Gt,
  _p as Kt,
  gp as qt,
  qm as Jt,
  wd as Yt,
  zu as Xt,
} from "./app-primary-1a9a7a89414a.js";
import { n as Zt, t as Qt } from "./arrow-rotate-ccw-cd80242ce931.js";
import {
  a as $t,
  c as en,
  i as tn,
  n as nn,
  o as rn,
  r as an,
  s as on,
  t as sn,
} from "./design-editor-state-b0f945784883.js";
import { n as cn, t as ln } from "./wheel-swipe-gesture-a0588361c8c1.js";
var un, dn, fn, pn, mn, hn;
function gn() {
  return (gn = e(() => {
    (Gt(),
      Fe(),
      h(),
      (un = `#000000`),
      (dn = `#0069FB`),
      (fn = {
        ...S,
        fill: Wt,
        hotspotByMode: {
          add: { x: S.width / 2, y: S.height / 2 },
          comment: S.hotspot,
          text: { x: 7, y: 13.5 },
        },
        path: Yt({ width: S.width, height: S.height, strokeWidth: 1.65 }),
        stroke: `white`,
        strokeWidth: 1.65,
      }),
      (pn = (fn.hotspotByMode.comment.x / fn.width) * 100),
      (mn =
        ((fn.hotspotByMode.comment.y + (fn.width - fn.height) / 2) / fn.width) *
        100),
      (hn = `translate(-${pn}%,-${mn}%)`),
      `${dn}${dn}${un}${fn.stroke}${ke.join(`,`)}${ke.join(`,`)}${12 + fn.hotspotByMode.comment.x - fn.hotspotByMode.text.x}${-2 + fn.hotspotByMode.comment.y - fn.hotspotByMode.text.y}${dn}${dn}${dn}${hn}${pn}${mn}${fn.stroke}${ke.join(`,`)}${L}`);
  }))();
}
var _n, vn, yn;
function bn() {
  return (bn = e(() => {
    ((_n = `_selectionChip_1ppdg_1`),
      (vn = `_regionSelectionLabel_1ppdg_14`),
      (yn = { selectionChip: _n, regionSelectionLabel: vn }));
  }))();
}
function xn(e) {
  let t = (0, wn.c)(10),
    { anchors: n, onSelectionHoverChange: r, onRemove: i } = e,
    a = ae(),
    o;
  t[0] === a
    ? (o = t[1])
    : ((o = a.formatMessage({
        id: `browserSidebarCommentOverlay.selectedItems`,
        defaultMessage: `Selected items`,
        description: `Accessible label for the elements and areas included in a browser annotation`,
      })),
      (t[0] = a),
      (t[1] = o));
  let s;
  t[2] !== n || t[3] !== a || t[4] !== i || t[5] !== r
    ? ((s = n.map((e, t) => {
        let o = e.kind === `element` ? ne(e.role, e.elementPath) : null,
          s =
            e.kind === `region`
              ? a.formatMessage(
                  {
                    id: `browserSidebarCommentOverlay.selectedAreaLabel`,
                    defaultMessage: `Area {number}`,
                    description: `Short label for a selected rectangular page area in a browser annotation`,
                  },
                  { number: n.slice(0, t + 1).filter(Cn).length },
                )
              : e.immediateText?.trim() || e.title;
        return (0, q.jsxs)(
          `span`,
          {
            className: p(
              yn.selectionChip,
              `composer-attachment-surface flex h-6 min-w-0 shrink-0 items-center gap-1 rounded-lg border py-0.5 pe-0.5 text-xs text-default select-none`,
              n.length > 1 ? `max-w-[calc(100%_-_3rem)]` : `max-w-full`,
              e.kind === `region` || o != null ? `ps-0.5` : `ps-1`,
            ),
            "data-browser-comment-annotation-selection": !0,
            role: `listitem`,
            title: s,
            onMouseEnter: () => {
              r?.(t);
            },
            onMouseLeave: () => {
              r?.(null);
            },
            children: [
              e.kind === `region`
                ? (0, q.jsx)(`span`, {
                    className: p(
                      yn.regionSelectionLabel,
                      `min-w-0 truncate rounded-md border border-dotted px-1.5 py-px text-[11px] leading-[14px] font-medium text-secondary`,
                    ),
                    children: s,
                  })
                : o == null
                  ? null
                  : (0, q.jsx)(`span`, {
                      className: `inline-flex shrink-0 items-center rounded-md border border-default bg-text/5 px-1.5 py-px font-mono text-[11px] leading-[14px] font-medium text-secondary`,
                      children: o,
                    }),
              e.kind === `region` || s === o
                ? null
                : (0, q.jsx)(`span`, {
                    className: `min-w-0 truncate text-secondary`,
                    children: s,
                  }),
              i == null
                ? null
                : (0, q.jsx)(`button`, {
                    "aria-label": a.formatMessage(
                      {
                        id: `browserSidebarCommentOverlay.removeAnnotationSelection`,
                        defaultMessage: `Remove {label} from annotation`,
                        description: `Accessible label for removing an element or area from a browser annotation`,
                      },
                      { label: s },
                    ),
                    className: `flex size-5 shrink-0 cursor-interaction items-center justify-center rounded-md text-tertiary outline-none hover:bg-primary-ghost-hover hover:text-default focus-visible:ring-2 focus-visible:ring-ring`,
                    type: `button`,
                    onMouseDown: Sn,
                    onClick: () => {
                      i(t);
                    },
                    children: (0, q.jsx)(W, {
                      "aria-hidden": !0,
                      className: `icon-2xs`,
                    }),
                  }),
            ],
          },
          `${e.kind}:${e.selector ?? e.elementPath}:${e.rect.x}:${e.rect.y}:${t}`,
        );
      })),
      (t[2] = n),
      (t[3] = a),
      (t[4] = i),
      (t[5] = r),
      (t[6] = s))
    : (s = t[6]);
  let c;
  return (
    t[7] !== o || t[8] !== s
      ? ((c = (0, q.jsx)(`div`, {
          "aria-label": o,
          className: `horizontal-scroll-fade-mask hide-scrollbar flex min-w-0 flex-nowrap gap-1.5 overflow-x-auto overflow-y-hidden overscroll-x-contain pe-1 pb-1 [--edge-fade-distance:2rem]`,
          "data-browser-comment-annotation-selections": !0,
          role: `list`,
          style: Tn,
          children: s,
        })),
        (t[7] = o),
        (t[8] = s),
        (t[9] = c))
      : (c = t[9]),
    c
  );
}
function Sn(e) {
  e.preventDefault();
}
function Cn(e) {
  return e.kind === `region`;
}
var wn, q, Tn;
function En() {
  return (En = e(() => {
    ((wn = ze()),
      B(),
      M(),
      gn(),
      G(),
      bn(),
      (q = H()),
      (Tn = { "--browser-sidebar-annotation-selection-color": dn }));
  }))();
}
function Dn({ canEditDesign: e, showAdjustEntry: t }) {
  return t && e;
}
function On(e, t) {
  return t.property === `font-family`
    ? An([t.value, t.previousValue], jn)
    : t.property === `font-weight`
      ? An(
          [t.value],
          Mn.map((e) => ({ value: e })),
        )
      : t.property === `flex-direction`
        ? An(
            [t.value],
            [
              {
                label: e.formatMessage({
                  id: `browserSidebarDesignEditor.horizontalFlexDirection`,
                  defaultMessage: `Horizontal`,
                  description: `Dropdown label for a horizontal browser tweak editor flex direction`,
                }),
                value: `row`,
              },
              {
                label: e.formatMessage({
                  id: `browserSidebarDesignEditor.horizontalReverseFlexDirection`,
                  defaultMessage: `Horizontal reverse`,
                  description: `Dropdown label for a reversed horizontal browser tweak editor flex direction`,
                }),
                value: `row-reverse`,
              },
              {
                label: e.formatMessage({
                  id: `browserSidebarDesignEditor.verticalFlexDirection`,
                  defaultMessage: `Vertical`,
                  description: `Dropdown label for a vertical browser tweak editor flex direction`,
                }),
                value: `column`,
              },
              {
                label: e.formatMessage({
                  id: `browserSidebarDesignEditor.verticalReverseFlexDirection`,
                  defaultMessage: `Vertical reverse`,
                  description: `Dropdown label for a reversed vertical browser tweak editor flex direction`,
                }),
                value: `column-reverse`,
              },
            ],
          )
        : t.property === `justify-content`
          ? An(
              [t.value],
              kn(t.value, `flex-start`, [
                {
                  label: e.formatMessage({
                    id: `browserSidebarDesignEditor.startDistribution`,
                    defaultMessage: `Start`,
                    description: `Dropdown label for start distribution in the browser tweak editor`,
                  }),
                  value: `flex-start`,
                },
                {
                  label: e.formatMessage({
                    id: `browserSidebarDesignEditor.centerDistribution`,
                    defaultMessage: `Center`,
                    description: `Dropdown label for centered distribution in the browser tweak editor`,
                  }),
                  value: `center`,
                },
                {
                  label: e.formatMessage({
                    id: `browserSidebarDesignEditor.endDistribution`,
                    defaultMessage: `End`,
                    description: `Dropdown label for end distribution in the browser tweak editor`,
                  }),
                  value: `flex-end`,
                },
                {
                  label: e.formatMessage({
                    id: `browserSidebarDesignEditor.spaceBetweenDistribution`,
                    defaultMessage: `Space between`,
                    description: `Dropdown label for space-between distribution in the browser tweak editor`,
                  }),
                  value: `space-between`,
                },
                {
                  label: e.formatMessage({
                    id: `browserSidebarDesignEditor.spaceAroundDistribution`,
                    defaultMessage: `Space around`,
                    description: `Dropdown label for space-around distribution in the browser tweak editor`,
                  }),
                  value: `space-around`,
                },
                {
                  label: e.formatMessage({
                    id: `browserSidebarDesignEditor.spaceEvenlyDistribution`,
                    defaultMessage: `Space evenly`,
                    description: `Dropdown label for space-evenly distribution in the browser tweak editor`,
                  }),
                  value: `space-evenly`,
                },
              ]),
            )
          : t.property === `align-items`
            ? An(
                [t.value],
                kn(t.value, `stretch`, [
                  {
                    label: e.formatMessage({
                      id: `browserSidebarDesignEditor.startAlignment`,
                      defaultMessage: `Start`,
                      description: `Dropdown label for start alignment in the browser tweak editor`,
                    }),
                    value: `flex-start`,
                  },
                  {
                    label: e.formatMessage({
                      id: `browserSidebarDesignEditor.centerAlignment`,
                      defaultMessage: `Center`,
                      description: `Dropdown label for centered alignment in the browser tweak editor`,
                    }),
                    value: `center`,
                  },
                  {
                    label: e.formatMessage({
                      id: `browserSidebarDesignEditor.endAlignment`,
                      defaultMessage: `End`,
                      description: `Dropdown label for end alignment in the browser tweak editor`,
                    }),
                    value: `flex-end`,
                  },
                  {
                    label: e.formatMessage({
                      id: `browserSidebarDesignEditor.stretchAlignment`,
                      defaultMessage: `Stretch`,
                      description: `Dropdown label for stretched alignment in the browser tweak editor`,
                    }),
                    value: `stretch`,
                  },
                  {
                    label: e.formatMessage({
                      id: `browserSidebarDesignEditor.baselineAlignment`,
                      defaultMessage: `Baseline`,
                      description: `Dropdown label for baseline alignment in the browser tweak editor`,
                    }),
                    value: `baseline`,
                  },
                ]),
              )
            : [];
}
function kn(e, t, n) {
  return e === `normal`
    ? n.map((n) => (n.value === t ? { ...n, value: e } : n))
    : n;
}
function An(e, t) {
  let n = new Set(t.map((e) => e.value)),
    r = e.flatMap((e) =>
      e.trim().length === 0 || n.has(e) ? [] : (n.add(e), [{ value: e }]),
    );
  return r.length === 0 ? t : [...r, ...t];
}
var jn, Mn;
function Nn() {
  return (Nn = e(() => {
    ((jn = [
      { label: `Inter`, value: `"Inter Variable", Arial, sans-serif` },
      { label: `System`, value: `system-ui, sans-serif` },
      { label: `Arial`, value: `Arial, sans-serif` },
      { label: `Serif`, value: `Georgia, "Times New Roman", serif` },
      {
        label: `Mono`,
        value: `ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace`,
      },
    ]),
      (Mn = [`100`, `200`, `300`, `400`, `500`, `600`, `700`, `800`, `900`]));
  }))();
}
function Pn(e) {
  let t = (0, Y.c)(124),
    {
      canEditAnnotationControls: n,
      dropdownPortalContainer: r,
      editorState: i,
      defaultExpandedSpacingGroups: a,
      isEditable: o,
      onScrubActiveChange: s,
      onUpdate: c,
    } = e,
    l = ae(),
    u = Ke(Me),
    d;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = new Set()), (t[0] = d))
    : (d = t[0]);
  let f;
  t[1] === i.id
    ? (f = t[2])
    : ((f = { editorId: i.id, callbacks: d }), (t[1] = i.id), (t[2] = f));
  let m = (0, Wr.useRef)(f),
    h;
  t[3] === l
    ? (h = t[4])
    : ((h = l.formatMessage({
        id: `browserSidebarDesignEditor.dragStylingControls`,
        defaultMessage: `Move styling controls`,
        description: `Accessible label for the browser design styling controls drag handle`,
      })),
      (t[3] = l),
      (t[4] = h));
  let _ = h,
    v;
  t[5] === i.annotationControls?.controlsHeading
    ? (v = t[6])
    : ((v =
        i.annotationControls?.controlsHeading ??
        (0, X.jsx)(k, {
          id: `browserSidebarDesignEditor.annotationControls.heading`,
          defaultMessage: `Webpage controls`,
          description: `Fallback heading for annotation controls supplied by the webpage, shown in the grip bar when replacing built-in controls or above the webpage section when extending them`,
        })),
      (t[5] = i.annotationControls?.controlsHeading),
      (t[6] = v));
  let y = v,
    b = (0, Wr.useId)(),
    x;
  t[7] === i.anchor.frameUrl
    ? (x = t[8])
    : ((x = URL.parse(i.anchor.frameUrl ?? ``)),
      (t[7] = i.anchor.frameUrl),
      (t[8] = x));
  let S = x,
    w;
  t[9] !== i.anchor.pageUrl || t[10] !== S
    ? ((w = S?.hostname ? S : URL.parse(i.anchor.pageUrl)),
      (t[9] = i.anchor.pageUrl),
      (t[10] = S),
      (t[11] = w))
    : (w = t[11]);
  let T = w,
    D = T?.hostname === `localhost` ? T.host : T?.hostname || i.anchor.pageUrl,
    O;
  t[12] !== i.anchor.kind ||
  t[13] !== i.elementTagName ||
  t[14] !== i.targetLabel
    ? ((O =
        i.elementTagName ??
        (i.anchor.kind === `element`
          ? i.targetLabel.split(`:`, 1)[0]?.trim()
          : void 0)),
      (t[12] = i.anchor.kind),
      (t[13] = i.elementTagName),
      (t[14] = i.targetLabel),
      (t[15] = O))
    : (O = t[15]);
  let A = O,
    j;
  t[16] !== a?.margin || t[17] !== a?.padding
    ? ((j = () => ({ margin: a?.margin === !0, padding: a?.padding === !0 })),
      (t[16] = a?.margin),
      (t[17] = a?.padding),
      (t[18] = j))
    : (j = t[18]);
  let [M, N] = (0, Wr.useState)(j),
    [P, F] = (0, Wr.useState)(!1),
    ee;
  t[19] === i ? (ee = t[20]) : ((ee = () => wr(i)), (t[19] = i), (t[20] = ee));
  let [I, te] = (0, Wr.useState)(ee),
    ne;
  t[21] !== i.annotationControlChanges ||
  t[22] !== i.annotationControls ||
  t[23] !== i.id ||
  t[24] !== i.targetLabel
    ? ((ne =
        i.annotationControls == null
          ? null
          : {
              id: i.id,
              targetLabel: i.targetLabel,
              annotationControls: i.annotationControls,
              annotationControlChanges: i.annotationControlChanges,
            }),
      (t[21] = i.annotationControlChanges),
      (t[22] = i.annotationControls),
      (t[23] = i.id),
      (t[24] = i.targetLabel),
      (t[25] = ne))
    : (ne = t[25]);
  let L = ne,
    re = L != null && L.annotationControls.controls.length > 0,
    R = re && i.annotationControls?.controlsMode === `replace`,
    ie = i.anchor.kind !== `virtual` && !R,
    oe;
  t[26] !== i || t[27] !== ie
    ? ((oe = ie ? pr(i) : null), (t[26] = i), (t[27] = ie), (t[28] = oe))
    : (oe = t[28]);
  let z = oe,
    se,
    ce,
    B,
    ue,
    de,
    fe,
    pe,
    ge,
    _e;
  if (
    t[29] !== L ||
    t[30] !== n ||
    t[31] !== y ||
    t[32] !== b ||
    t[33] !== _ ||
    t[34] !== r ||
    t[35] !== i ||
    t[36] !== A ||
    t[37] !== M ||
    t[38] !== re ||
    t[39] !== l ||
    t[40] !== o ||
    t[41] !== P ||
    t[42] !== I ||
    t[43] !== s ||
    t[44] !== c ||
    t[45] !== u ||
    t[46] !== R ||
    t[47] !== ie ||
    t[48] !== z ||
    t[49] !== D
  ) {
    let e = _r(mr(ie ? i.declarations : [])),
      a;
    t[59] !== i || t[60] !== c
      ? ((a = (e) => {
          c(e(i));
        }),
        (t[59] = i),
        (t[60] = c),
        (t[61] = a))
      : (a = t[61]);
    let d = a,
      f;
    t[62] !== L ||
    t[63] !== n ||
    t[64] !== i ||
    t[65] !== o ||
    t[66] !== c ||
    t[67] !== u
      ? ((f = (e, t) => {
          if (!o || !n || L == null) return;
          let r = nn(L, e, t);
          c({ ...i, annotationControlChanges: r.annotationControlChanges });
          let a = L.annotationControls.controls.find((t) => t.callback === e),
            s =
              L.annotationControlChanges?.find((t) => t.callback === e)
                ?.value ?? (a == null ? void 0 : (a.currentValue ?? Ee(a))),
            l = r.annotationControlChanges?.find(
              (t) => t.callback === e,
            )?.value;
          (m.current.editorId !== i.id &&
            (m.current = { editorId: i.id, callbacks: new Set() }),
            a != null &&
              l !== s &&
              !m.current.callbacks.has(e) &&
              (m.current.callbacks.add(e),
              u.logProductEvent(g, {
                feature: `custom-controls`,
                interactionType: `edited`,
                controlType: a.type,
              })));
        }),
        (t[62] = L),
        (t[63] = n),
        (t[64] = i),
        (t[65] = o),
        (t[66] = c),
        (t[67] = u),
        (t[68] = f))
      : (f = t[68]);
    let h = f;
    ge = `-mx-4 flex min-w-0 flex-col`;
    let v = R ? b : void 0,
      x;
    t[69] !== y || t[70] !== A || t[71] !== R
      ? ((x = R
          ? y
          : A != null &&
            (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.targetTag`,
              defaultMessage: `<{tag}>`,
              description: `The annotated element's HTML tag name enclosed in angle brackets, shown in the annotation editor's drag bar`,
              values: { tag: A },
            })),
        (t[69] = y),
        (t[70] = A),
        (t[71] = R),
        (t[72] = x))
      : (x = t[72]);
    let S;
    t[73] === x
      ? (S = t[74])
      : ((S = (0, X.jsx)(`bdi`, { children: x })), (t[73] = x), (t[74] = S));
    let w;
    t[75] !== v || t[76] !== S
      ? ((w = (0, X.jsx)(Ot, {
          id: v,
          className: `font-medium text-secondary`,
          animateOnGroupHover: !0,
          children: S,
        })),
        (t[75] = v),
        (t[76] = S),
        (t[77] = w))
      : (w = t[77]);
    let T;
    (t[78] === _
      ? (T = t[79])
      : ((T = (0, X.jsx)(me, {
          "aria-label": _,
          className: `rotate-90 text-tertiary`,
        })),
        (t[78] = _),
        (t[79] = T)),
      t[80] !== _ || t[81] !== w || t[82] !== T
        ? ((_e = (0, X.jsxs)(`div`, {
            className: `group flex min-w-0 cursor-grab touch-none items-center justify-between gap-3 bg-text/5 px-4 py-1.5 text-xs select-none active:cursor-grabbing`,
            "data-browser-sidebar-design-drag-handle": !0,
            title: _,
            children: [w, T],
          })),
          (t[80] = _),
          (t[81] = w),
          (t[82] = T),
          (t[83] = _e))
        : (_e = t[83]),
      (fe = `max-h-[216px] min-w-0 overflow-y-auto`),
      (pe = !0),
      (se = on),
      t[84] !== L ||
      t[85] !== n ||
      t[86] !== y ||
      t[87] !== b ||
      t[88] !== r ||
      t[89] !== h ||
      t[90] !== re ||
      t[91] !== l ||
      t[92] !== o ||
      t[93] !== R ||
      t[94] !== D
        ? ((ce = re
            ? (0, X.jsxs)(`section`, {
                className: `col-span-2 grid min-w-0 grid-cols-subgrid gap-x-3 gap-y-1.5`,
                "aria-labelledby": b,
                children: [
                  (0, X.jsxs)(`div`, {
                    className: p(
                      `col-span-2 flex min-w-0 flex-col gap-1 pt-0.5 select-none`,
                      R ? `pb-1.5` : `pb-1`,
                    ),
                    children: [
                      R
                        ? null
                        : (0, X.jsx)(`h3`, {
                            id: b,
                            className: `text-sm font-medium wrap-anywhere text-default`,
                            children: (0, X.jsx)(`bdi`, { children: y }),
                          }),
                      (0, X.jsxs)(`div`, {
                        className: `flex min-w-0 items-center gap-1 text-xs text-secondary`,
                        children: [
                          (0, X.jsx)(`p`, {
                            children: (0, X.jsx)(k, {
                              id: `browserSidebarDesignEditor.annotationControls.websiteDomainAttribution`,
                              defaultMessage: `Controls provided by {websiteDomain}`,
                              description: `Disclosure above annotation controls supplied by a website. websiteDomain is the domain of the website providing these controls, such as example.com, or the host including the port for localhost, such as localhost:3000`,
                              values: { websiteDomain: D },
                            }),
                          }),
                          (0, X.jsx)(he, {
                            cloneCustomTrigger: !0,
                            portalContainer: r,
                            side: `top`,
                            variant: `rich`,
                            tooltipContent: (0, X.jsx)(`p`, {
                              className: `p-3 text-xs`,
                              children: (0, X.jsx)(k, {
                                id: `browserSidebarDesignEditor.annotationControls.previewSharingWithWebsiteDomain`,
                                defaultMessage: `Your selections are shared with {websiteDomain} as you adjust these controls, before you send.`,
                                description: `Tooltip explaining that the website receives annotation control selections as the user adjusts them, before sending the annotation to ChatGPT. websiteDomain is the receiving website's domain, such as example.com, or the host including the port for localhost, such as localhost:3000. This refers only to control values, not annotation text or attachments`,
                                values: { websiteDomain: D },
                              }),
                            }),
                            children: (0, X.jsx)(E, {
                              "aria-label": l.formatMessage({
                                id: `browserSidebarDesignEditor.annotationControls.previewSharingLabel`,
                                defaultMessage: `How control values are shared`,
                                description: `Accessible label for the info icon showing a tooltip about sharing webpage annotation control values during preview`,
                              }),
                              color: `ghostTertiary`,
                              size: `inline`,
                              children: (0, X.jsx)(`span`, {
                                className: `inline-flex`,
                                children: (0, X.jsx)(C, { asset: le }),
                              }),
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, X.jsx)(an, {
                    dropdownPortalContainer: r,
                    editorState: L,
                    isEditable: o && n,
                    onReset: h,
                    onValueChange: h,
                  }),
                ],
              })
            : null),
          (t[84] = L),
          (t[85] = n),
          (t[86] = y),
          (t[87] = b),
          (t[88] = r),
          (t[89] = h),
          (t[90] = re),
          (t[91] = l),
          (t[92] = o),
          (t[93] = R),
          (t[94] = D),
          (t[95] = ce))
        : (ce = t[95]),
      (B =
        re && (z != null || e.length > 0)
          ? (0, X.jsx)(zn, { variant: `section` })
          : null),
      t[96] !== r || t[97] !== o || t[98] !== z || t[99] !== d
        ? ((ue =
            z == null
              ? null
              : (0, X.jsx)(Ln, {
                  dropdownPortalContainer: r,
                  isEditable: o,
                  isEdited: z.value !== z.previousValue,
                  value: z.value,
                  onReset: () => {
                    d(ur);
                  },
                  onValueChange: (e) => {
                    d((t) => lr(t, e));
                  },
                })),
          (t[96] = r),
          (t[97] = o),
          (t[98] = z),
          (t[99] = d),
          (t[100] = ue))
        : (ue = t[100]));
    let O;
    (t[101] !== r ||
    t[102] !== M ||
    t[103] !== o ||
    t[104] !== P ||
    t[105] !== I ||
    t[106] !== s ||
    t[107] !== z ||
    t[108] !== d
      ? ((O = (e, t) =>
          (0, X.jsx)(
            Rn,
            {
              dropdownPortalContainer: r,
              expandedSpacingGroups: M,
              isFlexSpacingExpanded: P,
              isEditable: o,
              lockedRelationships: I,
              sectionGroup: e,
              showDivider: t > 0 || z != null,
              onDimensionLockToggle: () => {
                te(In);
              },
              onDimensionValueChange: (e, t) => {
                d((n) => (I.dimensions ? cr(n, e, t) : ir(n, e, { value: t })));
              },
              onSpacingExpandToggle: (e) => {
                N((t) => ({ ...t, [e]: !t[e] }));
              },
              onFlexSpacingExpandToggle: () => {
                F(Fn);
              },
              onSpacingLockToggle: (e, t) => {
                let n = Cr(e, t),
                  r = !I[n];
                (te((e) => ({ ...e, [n]: r })), r && d((n) => or(n, e, t)));
              },
              onSpacingValueChange: (e, t, n) => {
                d((r) =>
                  Dr(I, e, t) ? sr(r, e, t, n) : ir(r, t, { value: n }),
                );
              },
              onDeclarationValueChange: (e, t) => {
                d((n) => ir(n, e, { value: t }));
              },
              onScrubActiveChange: s,
              onDeclarationReset: (e) => {
                let t = xr(e);
                d((n) => (t != null && Dr(I, t, e) ? fr(n, t, e) : dr(n, e)));
              },
            },
            e.id,
          )),
        (t[101] = r),
        (t[102] = M),
        (t[103] = o),
        (t[104] = P),
        (t[105] = I),
        (t[106] = s),
        (t[107] = z),
        (t[108] = d),
        (t[109] = O))
      : (O = t[109]),
      (de = e.map(O)),
      (t[29] = L),
      (t[30] = n),
      (t[31] = y),
      (t[32] = b),
      (t[33] = _),
      (t[34] = r),
      (t[35] = i),
      (t[36] = A),
      (t[37] = M),
      (t[38] = re),
      (t[39] = l),
      (t[40] = o),
      (t[41] = P),
      (t[42] = I),
      (t[43] = s),
      (t[44] = c),
      (t[45] = u),
      (t[46] = R),
      (t[47] = ie),
      (t[48] = z),
      (t[49] = D),
      (t[50] = se),
      (t[51] = ce),
      (t[52] = B),
      (t[53] = ue),
      (t[54] = de),
      (t[55] = fe),
      (t[56] = pe),
      (t[57] = ge),
      (t[58] = _e));
  } else
    ((se = t[50]),
      (ce = t[51]),
      (B = t[52]),
      (ue = t[53]),
      (de = t[54]),
      (fe = t[55]),
      (pe = t[56]),
      (ge = t[57]),
      (_e = t[58]));
  let V;
  t[110] !== se ||
  t[111] !== ce ||
  t[112] !== B ||
  t[113] !== ue ||
  t[114] !== de
    ? ((V = (0, X.jsxs)(se, { children: [ce, B, ue, de] })),
      (t[110] = se),
      (t[111] = ce),
      (t[112] = B),
      (t[113] = ue),
      (t[114] = de),
      (t[115] = V))
    : (V = t[115]);
  let ve;
  t[116] !== fe || t[117] !== pe || t[118] !== V
    ? ((ve = (0, X.jsx)(`div`, {
        className: fe,
        "data-browser-sidebar-design-scroll-container": pe,
        children: V,
      })),
      (t[116] = fe),
      (t[117] = pe),
      (t[118] = V),
      (t[119] = ve))
    : (ve = t[119]);
  let ye;
  return (
    t[120] !== ge || t[121] !== _e || t[122] !== ve
      ? ((ye = (0, X.jsxs)(`div`, { className: ge, children: [_e, ve] })),
        (t[120] = ge),
        (t[121] = _e),
        (t[122] = ve),
        (t[123] = ye))
      : (ye = t[123]),
    ye
  );
}
function Fn(e) {
  return !e;
}
function In(e) {
  return { ...e, dimensions: !e.dimensions };
}
function Ln(e) {
  let t = (0, Y.c)(14),
    {
      dropdownPortalContainer: n,
      isEditable: r,
      isEdited: i,
      value: a,
      onReset: o,
      onValueChange: s,
    } = e,
    c = ae(),
    l;
  t[0] === c
    ? (l = t[1])
    : ((l = c.formatMessage(
        {
          id: `browserSidebarDesignEditor.resetProperty`,
          defaultMessage: `Reset {property}`,
          description: `Accessible label for resetting a design tweak property in the in-app browser design edit card`,
        },
        {
          property: c.formatMessage({
            id: `browserSidebarDesignEditor.textProperty`,
            defaultMessage: `Text`,
            description: `Property label for editable text in the in-app browser design edit card`,
          }),
        },
      )),
      (t[0] = c),
      (t[1] = l));
  let u = l,
    d;
  t[2] !== c || t[3] !== r || t[4] !== s || t[5] !== a
    ? ((d = r
        ? (0, X.jsx)(`span`, {
            className: p(Jr, Zr, `flex min-h-7 min-w-0 items-center px-3`),
            children: (0, X.jsx)(`input`, {
              "aria-label": c.formatMessage({
                id: `browserSidebarDesignEditor.textProperty`,
                defaultMessage: `Text`,
                description: `Property label for editable text in the in-app browser design edit card`,
              }),
              className: p(Yr, `h-7 w-full text-start text-xs`),
              "data-browser-sidebar-design-content-input": !0,
              value: a,
              onChange: (e) => {
                s(e.target.value);
              },
            }),
          })
        : (0, X.jsx)(`span`, {
            className: p(
              Jr,
              Zr,
              `block min-h-7 truncate px-3 py-1 text-end font-mono text-xs text-default`,
            ),
            title: a,
            children: a,
          })),
      (t[2] = c),
      (t[3] = r),
      (t[4] = s),
      (t[5] = a),
      (t[6] = d))
    : (d = t[6]);
  let f = d,
    m;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, X.jsx)(`span`, {
        className: `flex min-h-7 min-w-0 items-center truncate overflow-hidden text-sm text-secondary`,
        children: (0, X.jsx)(k, {
          id: `browserSidebarDesignEditor.textProperty`,
          defaultMessage: `Text`,
          description: `Property label for editable text in the in-app browser design edit card`,
        }),
      })),
      (t[7] = m))
    : (m = t[7]);
  let h = r && i,
    g;
  return (
    t[8] !== n || t[9] !== o || t[10] !== u || t[11] !== h || t[12] !== f
      ? ((g = (0, X.jsxs)(`div`, {
          className: `contents`,
          children: [
            m,
            (0, X.jsx)(Bn, {
              dropdownPortalContainer: n,
              showReset: h,
              resetLabel: u,
              onReset: o,
              children: f,
            }),
          ],
        })),
        (t[8] = n),
        (t[9] = o),
        (t[10] = u),
        (t[11] = h),
        (t[12] = f),
        (t[13] = g))
      : (g = t[13]),
    g
  );
}
function Rn(e) {
  let t = (0, Y.c)(21),
    {
      dropdownPortalContainer: n,
      expandedSpacingGroups: r,
      isFlexSpacingExpanded: i,
      isEditable: a,
      lockedRelationships: o,
      sectionGroup: s,
      showDivider: c,
      onDeclarationValueChange: l,
      onDeclarationReset: u,
      onDimensionLockToggle: d,
      onDimensionValueChange: f,
      onFlexSpacingExpandToggle: p,
      onScrubActiveChange: m,
      onSpacingExpandToggle: h,
      onSpacingLockToggle: g,
      onSpacingValueChange: _,
    } = e,
    v;
  t[0] === c
    ? (v = t[1])
    : ((v = c ? (0, X.jsx)(zn, {}) : null), (t[0] = c), (t[1] = v));
  let y;
  t[2] !== n ||
  t[3] !== r ||
  t[4] !== a ||
  t[5] !== i ||
  t[6] !== o ||
  t[7] !== u ||
  t[8] !== l ||
  t[9] !== d ||
  t[10] !== f ||
  t[11] !== p ||
  t[12] !== m ||
  t[13] !== h ||
  t[14] !== g ||
  t[15] !== _ ||
  t[16] !== s.sections
    ? ((y = s.sections.map((e, t) => {
        let c = (() => {
          switch (e.kind) {
            case `declaration`:
              return (0, X.jsx)(Vn, {
                declaration: e.declaration,
                dropdownPortalContainer: n,
                isEditable: a,
                onReset: () => {
                  u(e.declaration.property);
                },
                onScrubActiveChange: m,
                onValueChange: (t) => {
                  l(e.declaration.property, t);
                },
              });
            case `dimensions`:
              return (0, X.jsx)(Kn, {
                dropdownPortalContainer: n,
                height: e.height,
                isEditable: a,
                isLocked: o.dimensions,
                width: e.width,
                onLockToggle: d,
                onReset: u,
                onValueChange: f,
                onScrubActiveChange: m,
              });
            case `spacing`:
              return (0, X.jsx)(Un, {
                declarations: e.declarations,
                dropdownPortalContainer: n,
                isEditable: a,
                isExpanded: r[e.property],
                lockedRelationships: o,
                property: e.property,
                onDeclarationReset: u,
                onExpandToggle: () => {
                  h(e.property);
                },
                onLockToggle: (t) => {
                  g(e.property, t);
                },
                onValueChange: (t, n) => {
                  _(e.property, t, n);
                },
                onScrubActiveChange: m,
              });
            case `flex-spacing`:
              return (0, X.jsx)(Gn, {
                columnGap: e.columnGap,
                dropdownPortalContainer: n,
                isEditable: a,
                isExpanded: i,
                rowGap: e.rowGap,
                onDeclarationReset: u,
                onExpandToggle: p,
                onScrubActiveChange: m,
                onValueChange: l,
              });
          }
        })();
        return (0, X.jsxs)(
          `div`,
          {
            className: `contents`,
            children: [
              t > 0 && gr(e) && !gr(s.sections[t - 1])
                ? (0, X.jsx)(zn, {})
                : null,
              c,
            ],
          },
          hr(e),
        );
      })),
      (t[2] = n),
      (t[3] = r),
      (t[4] = a),
      (t[5] = i),
      (t[6] = o),
      (t[7] = u),
      (t[8] = l),
      (t[9] = d),
      (t[10] = f),
      (t[11] = p),
      (t[12] = m),
      (t[13] = h),
      (t[14] = g),
      (t[15] = _),
      (t[16] = s.sections),
      (t[17] = y))
    : (y = t[17]);
  let b;
  return (
    t[18] !== v || t[19] !== y
      ? ((b = (0, X.jsxs)(X.Fragment, { children: [v, y] })),
        (t[18] = v),
        (t[19] = y),
        (t[20] = b))
      : (b = t[20]),
    b
  );
}
function zn(e) {
  let t = (0, Y.c)(4),
    { variant: n } = e,
    r =
      (n === void 0 ? `row` : n) === `section`
        ? `-mx-4 my-1 border-default`
        : `my-0.5 border-subtle`,
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = p(`col-span-2 border-t`, r)), (t[0] = r), (t[1] = i));
  let a;
  return (
    t[2] === i
      ? (a = t[3])
      : ((a = (0, X.jsx)(`span`, { "aria-hidden": `true`, className: i })),
        (t[2] = i),
        (t[3] = a)),
    a
  );
}
function Bn(e) {
  let t = (0, Y.c)(15),
    {
      children: n,
      dropdownPortalContainer: r,
      isScrubbable: i,
      scrubPeerProperty: a,
      scrubProperty: o,
      showReset: s,
      resetLabel: c,
      onReset: l,
    } = e,
    d = i !== void 0 && i ? `` : void 0,
    f;
  t[0] !== r || t[1] !== l || t[2] !== c || t[3] !== s
    ? ((f = s
        ? (0, X.jsx)(he, {
            cloneCustomTrigger: !0,
            portalContainer: r,
            tooltipContent: c,
            children: (0, X.jsx)(E, {
              "aria-label": c,
              className: `absolute end-full top-1/2 me-1 h-5 w-5 shrink-0 -translate-y-1/2`,
              color: `ghost`,
              size: `iconSm`,
              type: `button`,
              uniform: !0,
              onClick: l,
              children: (0, X.jsx)(`span`, {
                className: `inline-flex`,
                children: (0, X.jsx)(C, { asset: u }),
              }),
            }),
          })
        : null),
      (t[0] = r),
      (t[1] = l),
      (t[2] = c),
      (t[3] = s),
      (t[4] = f))
    : (f = t[4]);
  let p;
  t[5] === n
    ? (p = t[6])
    : ((p = (0, X.jsx)(`span`, {
        className: `flex max-w-full min-w-0 justify-end`,
        children: n,
      })),
      (t[5] = n),
      (t[6] = p));
  let m;
  t[7] !== f || t[8] !== p
    ? ((m = (0, X.jsxs)(`span`, {
        className: `relative inline-flex max-w-full justify-end`,
        children: [f, p],
      })),
      (t[7] = f),
      (t[8] = p),
      (t[9] = m))
    : (m = t[9]);
  let h;
  return (
    t[10] !== a || t[11] !== o || t[12] !== d || t[13] !== m
      ? ((h = (0, X.jsx)(`span`, {
          className: `flex min-w-0 justify-end ps-6`,
          "data-browser-sidebar-design-scrub-value-cell": d,
          "data-browser-sidebar-design-scrub-peer-property": a,
          "data-browser-sidebar-design-scrub-property": o,
          children: m,
        })),
        (t[10] = a),
        (t[11] = o),
        (t[12] = d),
        (t[13] = m),
        (t[14] = h))
      : (h = t[14]),
    h
  );
}
function Vn(e) {
  let t = (0, Y.c)(31),
    {
      connector: n,
      declaration: r,
      dropdownPortalContainer: i,
      isNested: a,
      isEditable: o,
      onReset: s,
      scrubPeerProperty: c,
      onScrubActiveChange: l,
      showsRelationshipConnector: u,
      onValueChange: d,
    } = e,
    f = a !== void 0 && a,
    m = u !== void 0 && u,
    h = ae(),
    g = m ? `w-full pe-9` : f && `ms-1 ps-3`,
    _;
  t[0] === g
    ? (_ = t[1])
    : ((_ = p(
        `relative flex min-h-7 min-w-0 items-center text-sm text-secondary`,
        g,
      )),
      (t[0] = g),
      (t[1] = _));
  let v;
  t[2] !== r.property || t[3] !== h
    ? ((v = Ur(h, r.property)), (t[2] = r.property), (t[3] = h), (t[4] = v))
    : (v = t[4]);
  let y;
  t[5] !== r.property || t[6] !== h
    ? ((y = Ur(h, r.property)), (t[5] = r.property), (t[6] = h), (t[7] = y))
    : (y = t[7]);
  let b;
  t[8] !== r.property || t[9] !== f
    ? ((b = (0, X.jsx)(`span`, {
        className: `block truncate`,
        children: (0, X.jsx)(nr, { property: r.property, spacingAxisOnly: f }),
      })),
      (t[8] = r.property),
      (t[9] = f),
      (t[10] = b))
    : (b = t[10]);
  let x;
  t[11] !== i || t[12] !== y || t[13] !== b
    ? ((x = (0, X.jsx)(he, {
        delayOpen: !0,
        openWhen: `trigger-overflows`,
        portalContainer: i,
        tooltipContent: y,
        children: b,
      })),
      (t[11] = i),
      (t[12] = y),
      (t[13] = b),
      (t[14] = x))
    : (x = t[14]);
  let S;
  t[15] !== n || t[16] !== _ || t[17] !== v || t[18] !== x
    ? ((S = (0, X.jsxs)(`span`, {
        className: _,
        "data-browser-sidebar-design-scrub-label": !0,
        "data-browser-sidebar-design-scrub-clone-label": v,
        children: [n, x],
      })),
      (t[15] = n),
      (t[16] = _),
      (t[17] = v),
      (t[18] = x),
      (t[19] = S))
    : (S = t[19]);
  let C;
  t[20] !== r ||
  t[21] !== i ||
  t[22] !== o ||
  t[23] !== s ||
  t[24] !== l ||
  t[25] !== d ||
  t[26] !== c
    ? ((C = (0, X.jsx)(Hn, {
        declaration: r,
        dropdownPortalContainer: i,
        isEditable: o,
        onReset: s,
        onScrubActiveChange: l,
        scrubPeerProperty: c,
        onValueChange: d,
      })),
      (t[20] = r),
      (t[21] = i),
      (t[22] = o),
      (t[23] = s),
      (t[24] = l),
      (t[25] = d),
      (t[26] = c),
      (t[27] = C))
    : (C = t[27]);
  let w;
  return (
    t[28] !== C || t[29] !== S
      ? ((w = (0, X.jsxs)(`div`, { className: `contents`, children: [S, C] })),
        (t[28] = C),
        (t[29] = S),
        (t[30] = w))
      : (w = t[30]),
    w
  );
}
function Hn(e) {
  let t = (0, Y.c)(18),
    {
      declaration: n,
      dropdownPortalContainer: r,
      isEditable: i,
      onReset: a,
      onScrubActiveChange: o,
      scrubPeerProperty: s,
      onValueChange: c,
    } = e,
    l = ae(),
    u;
  t[0] !== n.property || t[1] !== l
    ? ((u = l.formatMessage(
        {
          id: `browserSidebarDesignEditor.resetProperty`,
          defaultMessage: `Reset {property}`,
          description: `Accessible label for resetting a design tweak property in the in-app browser design edit card`,
        },
        { property: Ur(l, n.property) },
      )),
      (t[0] = n.property),
      (t[1] = l),
      (t[2] = u))
    : (u = t[2]);
  let d = u,
    f = i && n.value !== n.previousValue,
    m;
  t[3] !== n || t[4] !== r || t[5] !== i || t[6] !== o || t[7] !== c
    ? ((m = i
        ? (0, X.jsx)(Yn, {
            declaration: n,
            dropdownPortalContainer: r,
            isEdited: n.value !== n.previousValue,
            onScrubActiveChange: o,
            onValueChange: c,
          })
        : (0, X.jsx)(`span`, {
            className: p(
              Jr,
              `block min-h-7 w-full truncate px-3 py-1 text-end font-mono text-xs text-default`,
            ),
            dir: `ltr`,
            title: n.value,
            children: n.value,
          })),
      (t[3] = n),
      (t[4] = r),
      (t[5] = i),
      (t[6] = o),
      (t[7] = c),
      (t[8] = m))
    : (m = t[8]);
  let h;
  return (
    t[9] !== n.property ||
    t[10] !== r ||
    t[11] !== i ||
    t[12] !== a ||
    t[13] !== d ||
    t[14] !== s ||
    t[15] !== f ||
    t[16] !== m
      ? ((h = (0, X.jsx)(Bn, {
          dropdownPortalContainer: r,
          isScrubbable: i,
          scrubPeerProperty: s,
          scrubProperty: n.property,
          showReset: f,
          resetLabel: d,
          onReset: a,
          children: m,
        })),
        (t[9] = n.property),
        (t[10] = r),
        (t[11] = i),
        (t[12] = a),
        (t[13] = d),
        (t[14] = s),
        (t[15] = f),
        (t[16] = m),
        (t[17] = h))
      : (h = t[17]),
    h
  );
}
function Un(e) {
  let t = (0, Y.c)(67),
    {
      declarations: n,
      dropdownPortalContainer: r,
      isEditable: i,
      isExpanded: a,
      lockedRelationships: o,
      property: s,
      onDeclarationReset: c,
      onExpandToggle: l,
      onLockToggle: u,
      onScrubActiveChange: d,
      onValueChange: f,
    } = e,
    m = ae(),
    h,
    g,
    _,
    v,
    y,
    b,
    x;
  if (
    t[0] !== n ||
    t[1] !== m ||
    t[2] !== i ||
    t[3] !== a ||
    t[4] !== o ||
    t[5] !== l ||
    t[6] !== d ||
    t[7] !== f ||
    t[8] !== s
  ) {
    let e = n.map(Wn),
      r = e.length > 0 && e.every((t) => t === e[0]) ? e[0] : null,
      c;
    t[16] !== m || t[17] !== a || t[18] !== s
      ? ((c = a
          ? m.formatMessage(
              {
                id: `browserSidebarDesignEditor.collapseSpacing`,
                defaultMessage: `Collapse {property}`,
                description: `Accessible label for collapsing margin or padding rows in the design edit card`,
              },
              { property: s },
            )
          : m.formatMessage(
              {
                id: `browserSidebarDesignEditor.expandSpacing`,
                defaultMessage: `Expand {property}`,
                description: `Accessible label for expanding margin or padding rows in the design edit card`,
              },
              { property: s },
            )),
        (t[16] = m),
        (t[17] = a),
        (t[18] = s),
        (t[19] = c))
      : (c = t[19]);
    let u = c,
      S;
    (t[20] === s
      ? (S = t[21])
      : ((S = Cr(s, `vertical`)), (t[20] = s), (t[21] = S)),
      (b = S));
    let C;
    (t[22] === s
      ? (C = t[23])
      : ((C = Cr(s, `horizontal`)), (t[22] = s), (t[23] = C)),
      (h = C));
    let w;
    (t[24] !== m || t[25] !== o || t[26] !== s || t[27] !== b
      ? ((w = o[b]
          ? m.formatMessage(
              {
                id: `browserSidebarDesignEditor.unlockSpacingVertical`,
                defaultMessage: `Unlock {property} vertical values`,
                description: `Accessible label for unlinking top and bottom spacing values in the design edit card`,
              },
              { property: s },
            )
          : m.formatMessage(
              {
                id: `browserSidebarDesignEditor.lockSpacingVertical`,
                defaultMessage: `Lock {property} vertical values`,
                description: `Accessible label for linking top and bottom spacing values in the design edit card`,
              },
              { property: s },
            )),
        (t[24] = m),
        (t[25] = o),
        (t[26] = s),
        (t[27] = b),
        (t[28] = w))
      : (w = t[28]),
      (x = w));
    let T;
    (t[29] !== h || t[30] !== m || t[31] !== o || t[32] !== s
      ? ((T = o[h]
          ? m.formatMessage(
              {
                id: `browserSidebarDesignEditor.unlockSpacingHorizontal`,
                defaultMessage: `Unlock {property} horizontal values`,
                description: `Accessible label for unlinking left and right spacing values in the design edit card`,
              },
              { property: s },
            )
          : m.formatMessage(
              {
                id: `browserSidebarDesignEditor.lockSpacingHorizontal`,
                defaultMessage: `Lock {property} horizontal values`,
                description: `Accessible label for linking left and right spacing values in the design edit card`,
              },
              { property: s },
            )),
        (t[29] = h),
        (t[30] = m),
        (t[31] = o),
        (t[32] = s),
        (t[33] = T))
      : (T = t[33]),
      (g = T),
      (_ = `contents`));
    let E;
    t[34] === s
      ? (E = t[35])
      : ((E = (0, X.jsx)(`span`, {
          className: `truncate`,
          children: (0, X.jsx)(nr, { property: s }),
        })),
        (t[34] = s),
        (t[35] = E));
    let D = a && `rotate-90`,
      O;
    t[36] === D
      ? (O = t[37])
      : ((O = p(`icon-2xs shrink-0 text-tertiary transition-transform`, D)),
        (t[36] = D),
        (t[37] = O));
    let k;
    (t[38] === O
      ? (k = t[39])
      : ((k = (0, X.jsx)(R, { className: O })), (t[38] = O), (t[39] = k)),
      t[40] !== u || t[41] !== l || t[42] !== k || t[43] !== E
        ? ((v = (0, X.jsx)(`span`, {
            className: `flex min-h-7 min-w-0 items-center pe-2`,
            "data-browser-sidebar-design-scrub-label": !0,
            children: (0, X.jsxs)(`button`, {
              "aria-label": u,
              className: `-ms-1 inline-flex min-w-0 cursor-interaction items-center gap-1 rounded px-1 py-0.5 text-start text-sm text-secondary hover:bg-primary-ghost-hover`,
              type: `button`,
              onClick: l,
              children: [E, k],
            }),
          })),
          (t[40] = u),
          (t[41] = l),
          (t[42] = k),
          (t[43] = E),
          (t[44] = v))
        : (v = t[44]),
      (y = a
        ? (0, X.jsx)(`span`, { "aria-hidden": `true` })
        : i
          ? (0, X.jsx)($n, {
              declarations: n,
              property: s,
              onScrubActiveChange: d,
              onValueChange: f,
            })
          : (0, X.jsx)(`span`, {
              className: p(
                Jr,
                `block min-h-7 w-full truncate px-3 py-1 text-end font-mono text-xs text-default`,
              ),
              dir: `ltr`,
              title: r ?? e.join(` `),
              children: r ?? e.join(` `),
            })),
      (t[0] = n),
      (t[1] = m),
      (t[2] = i),
      (t[3] = a),
      (t[4] = o),
      (t[5] = l),
      (t[6] = d),
      (t[7] = f),
      (t[8] = s),
      (t[9] = h),
      (t[10] = g),
      (t[11] = _),
      (t[12] = v),
      (t[13] = y),
      (t[14] = b),
      (t[15] = x));
  } else
    ((h = t[9]),
      (g = t[10]),
      (_ = t[11]),
      (v = t[12]),
      (y = t[13]),
      (b = t[14]),
      (x = t[15]));
  let S;
  t[45] !== _ || t[46] !== v || t[47] !== y
    ? ((S = (0, X.jsxs)(`div`, { className: _, children: [v, y] })),
      (t[45] = _),
      (t[46] = v),
      (t[47] = y),
      (t[48] = S))
    : (S = t[48]);
  let C;
  t[49] !== n ||
  t[50] !== r ||
  t[51] !== h ||
  t[52] !== g ||
  t[53] !== i ||
  t[54] !== a ||
  t[55] !== o ||
  t[56] !== c ||
  t[57] !== u ||
  t[58] !== d ||
  t[59] !== f ||
  t[60] !== s ||
  t[61] !== b ||
  t[62] !== x
    ? ((C = a
        ? (0, X.jsxs)(X.Fragment, {
            children: [
              (0, X.jsx)(qn, {
                dropdownPortalContainer: r,
                first: Sr(n, s, `top`),
                isEditable: i,
                isLocked: o[b],
                isNested: !0,
                second: Sr(n, s, `bottom`),
                lockLabel: x,
                onLockToggle: () => {
                  u(`vertical`);
                },
                onReset: (e) => {
                  c(e);
                },
                onValueChange: f,
                onScrubActiveChange: d,
              }),
              (0, X.jsx)(qn, {
                dropdownPortalContainer: r,
                first: Sr(n, s, `left`),
                isEditable: i,
                isLocked: o[h],
                isNested: !0,
                second: Sr(n, s, `right`),
                lockLabel: g,
                onLockToggle: () => {
                  u(`horizontal`);
                },
                onReset: (e) => {
                  c(e);
                },
                onValueChange: f,
                onScrubActiveChange: d,
              }),
            ],
          })
        : null),
      (t[49] = n),
      (t[50] = r),
      (t[51] = h),
      (t[52] = g),
      (t[53] = i),
      (t[54] = a),
      (t[55] = o),
      (t[56] = c),
      (t[57] = u),
      (t[58] = d),
      (t[59] = f),
      (t[60] = s),
      (t[61] = b),
      (t[62] = x),
      (t[63] = C))
    : (C = t[63]);
  let w;
  return (
    t[64] !== S || t[65] !== C
      ? ((w = (0, X.jsxs)(X.Fragment, { children: [S, C] })),
        (t[64] = S),
        (t[65] = C),
        (t[66] = w))
      : (w = t[66]),
    w
  );
}
function Wn(e) {
  return e.value;
}
function Gn(e) {
  let t = (0, Y.c)(34),
    {
      columnGap: n,
      dropdownPortalContainer: r,
      isEditable: i,
      isExpanded: a,
      rowGap: o,
      onDeclarationReset: s,
      onExpandToggle: c,
      onScrubActiveChange: l,
      onValueChange: u,
    } = e,
    d = ae(),
    f;
  t[0] !== d || t[1] !== a
    ? ((f = a
        ? d.formatMessage({
            id: `browserSidebarDesignEditor.collapseFlexSpacing`,
            defaultMessage: `Collapse spacing`,
            description: `Accessible label for collapsing flex spacing controls in the design edit card`,
          })
        : d.formatMessage({
            id: `browserSidebarDesignEditor.expandFlexSpacing`,
            defaultMessage: `Expand spacing`,
            description: `Accessible label for expanding flex spacing controls in the design edit card`,
          })),
      (t[0] = d),
      (t[1] = a),
      (t[2] = f))
    : (f = t[2]);
  let m = f,
    h;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, X.jsx)(`span`, {
        className: `truncate`,
        children: (0, X.jsx)(nr, { property: `gap` }),
      })),
      (t[3] = h))
    : (h = t[3]);
  let g = a && `rotate-90`,
    _;
  t[4] === g
    ? (_ = t[5])
    : ((_ = p(`icon-2xs shrink-0 text-tertiary transition-transform`, g)),
      (t[4] = g),
      (t[5] = _));
  let v;
  t[6] === _
    ? (v = t[7])
    : ((v = (0, X.jsx)(R, { className: _ })), (t[6] = _), (t[7] = v));
  let y;
  t[8] !== m || t[9] !== c || t[10] !== v
    ? ((y = (0, X.jsx)(`span`, {
        className: `flex min-h-7 min-w-0 items-center pe-2`,
        "data-browser-sidebar-design-scrub-label": !0,
        children: (0, X.jsxs)(`button`, {
          "aria-label": m,
          className: `-ms-1 inline-flex min-w-0 cursor-interaction items-center gap-1 rounded px-1 py-0.5 text-start text-sm text-secondary hover:bg-primary-ghost-hover`,
          type: `button`,
          onClick: c,
          children: [h, v],
        }),
      })),
      (t[8] = m),
      (t[9] = c),
      (t[10] = v),
      (t[11] = y))
    : (y = t[11]);
  let b;
  t[12] !== n ||
  t[13] !== i ||
  t[14] !== a ||
  t[15] !== l ||
  t[16] !== u ||
  t[17] !== o
    ? ((b = a
        ? (0, X.jsx)(`span`, { "aria-hidden": `true` })
        : i
          ? (0, X.jsx)(er, {
              columnGap: n,
              rowGap: o,
              onScrubActiveChange: l,
              onValueChange: u,
            })
          : (0, X.jsxs)(`span`, {
              className: p(
                Jr,
                `block min-h-7 w-full truncate px-3 py-1 text-end font-mono text-xs text-default`,
              ),
              dir: `ltr`,
              children: [n.value, ` `, o.value],
            })),
      (t[12] = n),
      (t[13] = i),
      (t[14] = a),
      (t[15] = l),
      (t[16] = u),
      (t[17] = o),
      (t[18] = b))
    : (b = t[18]);
  let x;
  t[19] !== y || t[20] !== b
    ? ((x = (0, X.jsxs)(`div`, { className: `contents`, children: [y, b] })),
      (t[19] = y),
      (t[20] = b),
      (t[21] = x))
    : (x = t[21]);
  let S;
  t[22] !== n ||
  t[23] !== r ||
  t[24] !== i ||
  t[25] !== a ||
  t[26] !== s ||
  t[27] !== l ||
  t[28] !== u ||
  t[29] !== o
    ? ((S = a
        ? (0, X.jsxs)(X.Fragment, {
            children: [
              (0, X.jsx)(Vn, {
                declaration: n,
                dropdownPortalContainer: r,
                isEditable: i,
                onReset: () => {
                  s(n.property);
                },
                onScrubActiveChange: l,
                onValueChange: (e) => {
                  u(n.property, e);
                },
              }),
              (0, X.jsx)(Vn, {
                declaration: o,
                dropdownPortalContainer: r,
                isEditable: i,
                onReset: () => {
                  s(o.property);
                },
                onScrubActiveChange: l,
                onValueChange: (e) => {
                  u(o.property, e);
                },
              }),
            ],
          })
        : null),
      (t[22] = n),
      (t[23] = r),
      (t[24] = i),
      (t[25] = a),
      (t[26] = s),
      (t[27] = l),
      (t[28] = u),
      (t[29] = o),
      (t[30] = S))
    : (S = t[30]);
  let C;
  return (
    t[31] !== x || t[32] !== S
      ? ((C = (0, X.jsxs)(X.Fragment, { children: [x, S] })),
        (t[31] = x),
        (t[32] = S),
        (t[33] = C))
      : (C = t[33]),
    C
  );
}
function Kn(e) {
  let t = (0, Y.c)(14),
    {
      dropdownPortalContainer: n,
      height: r,
      isEditable: i,
      isLocked: a,
      width: o,
      onLockToggle: s,
      onReset: c,
      onScrubActiveChange: l,
      onValueChange: u,
    } = e,
    d = ae(),
    f;
  t[0] !== d || t[1] !== a
    ? ((f = a
        ? d.formatMessage({
            id: `browserSidebarDesignEditor.unlockDimensionRatio`,
            defaultMessage: `Unlock width and height ratio`,
            description: `Accessible label for unlinking width and height controls in the design edit card`,
          })
        : d.formatMessage({
            id: `browserSidebarDesignEditor.lockDimensionRatio`,
            defaultMessage: `Lock width and height ratio`,
            description: `Accessible label for linking width and height controls in the design edit card`,
          })),
      (t[0] = d),
      (t[1] = a),
      (t[2] = f))
    : (f = t[2]);
  let p = f,
    m;
  return (
    t[3] !== n ||
    t[4] !== r ||
    t[5] !== i ||
    t[6] !== a ||
    t[7] !== p ||
    t[8] !== s ||
    t[9] !== c ||
    t[10] !== l ||
    t[11] !== u ||
    t[12] !== o
      ? ((m = (0, X.jsx)(qn, {
          dropdownPortalContainer: n,
          first: o,
          isEditable: i,
          isLocked: a,
          second: r,
          lockLabel: p,
          onLockToggle: s,
          onReset: c,
          onScrubActiveChange: l,
          onValueChange: u,
        })),
        (t[3] = n),
        (t[4] = r),
        (t[5] = i),
        (t[6] = a),
        (t[7] = p),
        (t[8] = s),
        (t[9] = c),
        (t[10] = l),
        (t[11] = u),
        (t[12] = o),
        (t[13] = m))
      : (m = t[13]),
    m
  );
}
function qn(e) {
  let t = (0, Y.c)(39),
    {
      dropdownPortalContainer: n,
      first: r,
      isEditable: i,
      isLocked: a,
      isNested: o,
      lockLabel: s,
      second: c,
      onLockToggle: l,
      onReset: u,
      onScrubActiveChange: d,
      onValueChange: f,
    } = e,
    p = o !== void 0 && o;
  if (r == null || c == null) return null;
  let m;
  t[0] !== n || t[1] !== a || t[2] !== s || t[3] !== l
    ? ((m = (0, X.jsx)(Jn, {
        dropdownPortalContainer: n,
        isLocked: a,
        label: s,
        onClick: l,
      })),
      (t[0] = n),
      (t[1] = a),
      (t[2] = s),
      (t[3] = l),
      (t[4] = m))
    : (m = t[4]);
  let h;
  t[5] !== r.property || t[6] !== u
    ? ((h = () => {
        u(r.property);
      }),
      (t[5] = r.property),
      (t[6] = u),
      (t[7] = h))
    : (h = t[7]);
  let g = a && p ? c.property : void 0,
    _;
  t[8] !== r.property || t[9] !== f
    ? ((_ = (e) => {
        f(r.property, e);
      }),
      (t[8] = r.property),
      (t[9] = f),
      (t[10] = _))
    : (_ = t[10]);
  let v;
  t[11] !== n ||
  t[12] !== r ||
  t[13] !== i ||
  t[14] !== p ||
  t[15] !== d ||
  t[16] !== m ||
  t[17] !== h ||
  t[18] !== g ||
  t[19] !== _
    ? ((v = (0, X.jsx)(Vn, {
        connector: m,
        declaration: r,
        dropdownPortalContainer: n,
        isEditable: i,
        isNested: p,
        onReset: h,
        onScrubActiveChange: d,
        scrubPeerProperty: g,
        showsRelationshipConnector: !0,
        onValueChange: _,
      })),
      (t[11] = n),
      (t[12] = r),
      (t[13] = i),
      (t[14] = p),
      (t[15] = d),
      (t[16] = m),
      (t[17] = h),
      (t[18] = g),
      (t[19] = _),
      (t[20] = v))
    : (v = t[20]);
  let y;
  t[21] !== u || t[22] !== c.property
    ? ((y = () => {
        u(c.property);
      }),
      (t[21] = u),
      (t[22] = c.property),
      (t[23] = y))
    : (y = t[23]);
  let b = a && p ? r.property : void 0,
    x;
  t[24] !== f || t[25] !== c.property
    ? ((x = (e) => {
        f(c.property, e);
      }),
      (t[24] = f),
      (t[25] = c.property),
      (t[26] = x))
    : (x = t[26]);
  let S;
  t[27] !== n ||
  t[28] !== i ||
  t[29] !== p ||
  t[30] !== d ||
  t[31] !== c ||
  t[32] !== y ||
  t[33] !== b ||
  t[34] !== x
    ? ((S = (0, X.jsx)(Vn, {
        declaration: c,
        dropdownPortalContainer: n,
        isEditable: i,
        isNested: p,
        onReset: y,
        onScrubActiveChange: d,
        scrubPeerProperty: b,
        showsRelationshipConnector: !0,
        onValueChange: x,
      })),
      (t[27] = n),
      (t[28] = i),
      (t[29] = p),
      (t[30] = d),
      (t[31] = c),
      (t[32] = y),
      (t[33] = b),
      (t[34] = x),
      (t[35] = S))
    : (S = t[35]);
  let C;
  return (
    t[36] !== S || t[37] !== v
      ? ((C = (0, X.jsxs)(X.Fragment, { children: [v, S] })),
        (t[36] = S),
        (t[37] = v),
        (t[38] = C))
      : (C = t[38]),
    C
  );
}
function Jn(e) {
  let t = (0, Y.c)(12),
    { dropdownPortalContainer: n, isLocked: r, label: i, onClick: a } = e,
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, X.jsx)(`svg`, {
        "aria-hidden": `true`,
        className: `pointer-events-none absolute inset-0 h-full w-full text-tertiary`,
        fill: `none`,
        viewBox: `0 0 36 62`,
        children: (0, X.jsx)(`path`, {
          d: `M28 14H2M28 14V48M28 48H2`,
          stroke: `currentColor`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          strokeWidth: `1.2`,
        }),
      })),
      (t[0] = o))
    : (o = t[0]);
  let s = r
      ? `!border-transparent !bg-[color-mix(in_srgb,var(--color-surface)_86%,var(--color-text-info)_14%)] !text-info shadow-sm enabled:hover:!bg-[color-mix(in_srgb,var(--color-surface)_80%,var(--color-text-info)_20%)] enabled:active:!bg-[color-mix(in_srgb,var(--color-surface)_76%,var(--color-text-info)_24%)] data-[state=open]:!bg-[color-mix(in_srgb,var(--color-surface)_80%,var(--color-text-info)_20%)] [&_svg]:!text-info`
      : `!border-transparent !bg-surface !text-secondary shadow-sm enabled:hover:!bg-[color-mix(in_srgb,var(--color-surface)_92%,var(--color-text))] enabled:hover:!text-default enabled:active:!bg-[color-mix(in_srgb,var(--color-surface)_88%,var(--color-text)_12%)] enabled:active:!text-default data-[state=open]:!bg-[color-mix(in_srgb,var(--color-surface)_92%,var(--color-text))] data-[state=open]:!text-default`,
    c;
  t[1] === s
    ? (c = t[2])
    : ((c = p(
        `absolute top-1/2 right-0 z-10 h-3.5 w-3.5 -translate-y-1/2 !rounded-full p-0`,
        s,
      )),
      (t[1] = s),
      (t[2] = c));
  let l;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, X.jsx)(Ze, { className: `icon-3xs` })), (t[3] = l))
    : (l = t[3]);
  let u;
  t[4] !== i || t[5] !== a || t[6] !== c
    ? ((u = (0, X.jsx)(E, {
        "aria-label": i,
        className: c,
        color: `ghost`,
        size: `iconSm`,
        uniform: !0,
        onClick: a,
        children: l,
      })),
      (t[4] = i),
      (t[5] = a),
      (t[6] = c),
      (t[7] = u))
    : (u = t[7]);
  let d;
  return (
    t[8] !== n || t[9] !== i || t[10] !== u
      ? ((d = (0, X.jsxs)(`span`, {
          className: `absolute top-0 -right-1.5 z-10 h-[62px] w-9`,
          children: [
            o,
            (0, X.jsx)(he, {
              cloneCustomTrigger: !0,
              portalContainer: n,
              tooltipContent: i,
              children: u,
            }),
          ],
        })),
        (t[8] = n),
        (t[9] = i),
        (t[10] = u),
        (t[11] = d))
      : (d = t[11]),
    d
  );
}
function Yn(e) {
  let t = (0, Y.c)(48),
    {
      declaration: n,
      dropdownPortalContainer: r,
      isEdited: i,
      onScrubActiveChange: a,
      onValueChange: o,
    } = e,
    s = ae(),
    c;
  t[0] === n ? (c = t[1]) : ((c = jr(n)), (t[0] = n), (t[1] = c));
  let l = c;
  if (Ir(n.property)) {
    let e;
    t[2] !== n.property || t[3] !== s
      ? ((e = Ur(s, n.property)), (t[2] = n.property), (t[3] = s), (t[4] = e))
      : (e = t[4]);
    let r;
    return (
      t[5] !== n.value || t[6] !== i || t[7] !== o || t[8] !== l || t[9] !== e
        ? ((r = (0, X.jsx)(rr, {
            ariaLabel: e,
            isEdited: i,
            placeholderValue: l,
            value: n.value,
            onValueChange: o,
          })),
          (t[5] = n.value),
          (t[6] = i),
          (t[7] = o),
          (t[8] = l),
          (t[9] = e),
          (t[10] = r))
        : (r = t[10]),
      r
    );
  }
  if (n.property === `opacity`) {
    let e;
    t[11] !== n.property || t[12] !== s
      ? ((e = Ur(s, n.property)),
        (t[11] = n.property),
        (t[12] = s),
        (t[13] = e))
      : (e = t[13]);
    let r;
    return (
      t[14] !== n.property ||
      t[15] !== n.value ||
      t[16] !== i ||
      t[17] !== a ||
      t[18] !== o ||
      t[19] !== l ||
      t[20] !== e
        ? ((r = (0, X.jsx)(Xn, {
            ariaLabel: e,
            isEdited: i,
            placeholderValue: l,
            property: n.property,
            value: n.value,
            onScrubActiveChange: a,
            onValueChange: o,
          })),
          (t[14] = n.property),
          (t[15] = n.value),
          (t[16] = i),
          (t[17] = a),
          (t[18] = o),
          (t[19] = l),
          (t[20] = e),
          (t[21] = r))
        : (r = t[21]),
      r
    );
  }
  if (Lr(n)) {
    let e;
    t[22] !== n.property || t[23] !== s
      ? ((e = Ur(s, n.property)),
        (t[22] = n.property),
        (t[23] = s),
        (t[24] = e))
      : (e = t[24]);
    let r;
    return (
      t[25] !== n.property ||
      t[26] !== n.value ||
      t[27] !== i ||
      t[28] !== a ||
      t[29] !== o ||
      t[30] !== l ||
      t[31] !== e
        ? ((r = (0, X.jsx)(Zn, {
            ariaLabel: e,
            isEdited: i,
            placeholderValue: l,
            property: n.property,
            value: n.value,
            onScrubActiveChange: a,
            onValueChange: o,
          })),
          (t[25] = n.property),
          (t[26] = n.value),
          (t[27] = i),
          (t[28] = a),
          (t[29] = o),
          (t[30] = l),
          (t[31] = e),
          (t[32] = r))
        : (r = t[32]),
      r
    );
  }
  let u;
  t[33] !== n.property || t[34] !== s
    ? ((u = Ur(s, n.property)), (t[33] = n.property), (t[34] = s), (t[35] = u))
    : (u = t[35]);
  let d = n.property,
    f;
  t[36] !== n || t[37] !== s
    ? ((f = On(s, n)), (t[36] = n), (t[37] = s), (t[38] = f))
    : (f = t[38]);
  let p;
  return (
    t[39] !== n.property ||
    t[40] !== n.value ||
    t[41] !== r ||
    t[42] !== i ||
    t[43] !== o ||
    t[44] !== l ||
    t[45] !== u ||
    t[46] !== f
      ? ((p = (0, X.jsx)(Qn, {
          ariaLabel: u,
          portalContainer: r,
          property: d,
          suggestions: f,
          isEdited: i,
          placeholderValue: l,
          value: n.value,
          onValueChange: o,
        })),
        (t[39] = n.property),
        (t[40] = n.value),
        (t[41] = r),
        (t[42] = i),
        (t[43] = o),
        (t[44] = l),
        (t[45] = u),
        (t[46] = f),
        (t[47] = p))
      : (p = t[47]),
    p
  );
}
function Xn(e) {
  let t = (0, Y.c)(15),
    {
      ariaLabel: n,
      isEdited: r,
      placeholderValue: i,
      property: a,
      value: o,
      onScrubActiveChange: s,
      onValueChange: c,
    } = e,
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = p(Jr, Qr, `flex min-h-7 min-w-0 items-center px-3`)), (t[0] = l))
    : (l = t[0]);
  let u = !r && `text-tertiary`,
    d;
  t[1] === u
    ? (d = t[2])
    : ((d = p(Yr, $r, `h-7 w-full truncate text-start text-xs`, u)),
      (t[1] = u),
      (t[2] = d));
  let f;
  t[3] !== i || t[4] !== o
    ? ((f = Br(o, i)), (t[3] = i), (t[4] = o), (t[5] = f))
    : (f = t[5]);
  let m;
  return (
    t[6] !== n ||
    t[7] !== s ||
    t[8] !== c ||
    t[9] !== i ||
    t[10] !== a ||
    t[11] !== d ||
    t[12] !== f ||
    t[13] !== o
      ? ((m = (0, X.jsx)(`span`, {
          className: l,
          children: (0, X.jsx)(tr, {
            ariaLabel: n,
            className: d,
            inputMode: `decimal`,
            max: `1`,
            min: `0`,
            property: a,
            step: `0.01`,
            title: o,
            type: `number`,
            placeholder: i,
            value: o,
            scrubMax: 1,
            scrubMin: 0,
            scrubStep: 0.01,
            scrubValue: f,
            formatScrubValue: Pr,
            onScrubActiveChange: s,
            onValueChange: c,
          }),
        })),
        (t[6] = n),
        (t[7] = s),
        (t[8] = c),
        (t[9] = i),
        (t[10] = a),
        (t[11] = d),
        (t[12] = f),
        (t[13] = o),
        (t[14] = m))
      : (m = t[14]),
    m
  );
}
function Zn(e) {
  let t = (0, Y.c)(27),
    {
      ariaLabel: n,
      isEdited: r,
      placeholderValue: i,
      property: a,
      value: o,
      onScrubActiveChange: s,
      onValueChange: c,
    } = e,
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = p(Jr, Qr, `flex min-h-7 min-w-0 items-center gap-1 px-3`)),
      (t[0] = l))
    : (l = t[0]);
  let u = !r && `text-tertiary`,
    d;
  t[1] === u
    ? (d = t[2])
    : ((d = p(Yr, $r, `h-7 w-full truncate text-start text-xs`, u)),
      (t[1] = u),
      (t[2] = d));
  let f;
  t[3] === o ? (f = t[4]) : ((f = Nr(o) ?? ``), (t[3] = o), (t[4] = f));
  let m;
  t[5] !== i || t[6] !== a || t[7] !== o
    ? ((m = Nr(i ?? ``) ?? Ar(a, i ?? o) ?? void 0),
      (t[5] = i),
      (t[6] = a),
      (t[7] = o),
      (t[8] = m))
    : (m = t[8]);
  let h;
  t[9] !== i || t[10] !== o
    ? ((h = J(o) ?? J(i ?? ``) ?? 0), (t[9] = i), (t[10] = o), (t[11] = h))
    : (h = t[11]);
  let g;
  t[12] === c
    ? (g = t[13])
    : ((g = (e) => {
        c(e.length === 0 ? `` : `${e}px`);
      }),
      (t[12] = c),
      (t[13] = g));
  let _;
  t[14] !== n ||
  t[15] !== s ||
  t[16] !== a ||
  t[17] !== d ||
  t[18] !== f ||
  t[19] !== m ||
  t[20] !== h ||
  t[21] !== g ||
  t[22] !== o
    ? ((_ = (0, X.jsx)(tr, {
        ariaLabel: n,
        className: d,
        inputMode: `decimal`,
        property: a,
        step: `any`,
        title: o,
        type: `number`,
        value: f,
        placeholder: m,
        scrubStep: 1,
        scrubValue: h,
        formatScrubValue: Pr,
        onScrubActiveChange: s,
        onValueChange: g,
      })),
      (t[14] = n),
      (t[15] = s),
      (t[16] = a),
      (t[17] = d),
      (t[18] = f),
      (t[19] = m),
      (t[20] = h),
      (t[21] = g),
      (t[22] = o),
      (t[23] = _))
    : (_ = t[23]);
  let v;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, X.jsx)(`span`, {
        className: `shrink-0 font-mono text-xs text-tertiary`,
        children: (0, X.jsx)(k, {
          id: `browserSidebarDesignEditor.pixelUnit`,
          defaultMessage: `px`,
          description: `Pixel unit label shown beside numeric design edit fields`,
        }),
      })),
      (t[24] = v))
    : (v = t[24]);
  let y;
  return (
    t[25] === _
      ? (y = t[26])
      : ((y = (0, X.jsxs)(`span`, { className: l, children: [_, v] })),
        (t[25] = _),
        (t[26] = y)),
    y
  );
}
function Qn(e) {
  let t = (0, Y.c)(70),
    {
      ariaLabel: n,
      isEdited: r,
      placeholderValue: i,
      portalContainer: a,
      property: o,
      suggestions: s,
      value: c,
      onValueChange: l,
    } = e,
    u;
  if (t[0] !== s || t[1] !== c) {
    let e;
    (t[3] === c
      ? (e = t[4])
      : ((e = (e) => e.value === c), (t[3] = c), (t[4] = e)),
      (u = s.find(e)),
      (t[0] = s),
      (t[1] = c),
      (t[2] = u));
  } else u = t[2];
  let d = u;
  if (o === `font-family`) {
    let e;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = p(Jr, Zr, `flex min-h-7 min-w-0 items-center overflow-hidden`)),
        (t[5] = e))
      : (e = t[5]);
    let o = !r && `text-tertiary`,
      u;
    t[6] === o
      ? (u = t[7])
      : ((u = p(Yr, `h-7 min-w-0 flex-1 truncate px-3 text-start text-xs`, o)),
        (t[6] = o),
        (t[7] = u));
    let d;
    t[8] === l
      ? (d = t[9])
      : ((d = (e) => {
          l(e.target.value);
        }),
        (t[8] = l),
        (t[9] = d));
    let f;
    t[10] !== n || t[11] !== i || t[12] !== u || t[13] !== d || t[14] !== c
      ? ((f = (0, X.jsx)(`input`, {
          "aria-label": n,
          className: u,
          dir: `ltr`,
          value: c,
          placeholder: i,
          title: c,
          onChange: d,
        })),
        (t[10] = n),
        (t[11] = i),
        (t[12] = u),
        (t[13] = d),
        (t[14] = c),
        (t[15] = f))
      : (f = t[15]);
    let m;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((m = (0, X.jsx)(R, { className: `icon-2xs rotate-90` })), (t[16] = m))
      : (m = t[16]);
    let h;
    t[17] === n
      ? (h = t[18])
      : ((h = (0, X.jsx)(`button`, {
          "aria-label": n,
          className: `flex h-7 w-7 shrink-0 cursor-interaction items-center justify-center border-l border-subtle text-tertiary hover:bg-primary-ghost-hover`,
          "data-browser-sidebar-design-no-drag": !0,
          type: `button`,
          children: m,
        })),
        (t[17] = n),
        (t[18] = h));
    let g;
    if (t[19] !== l || t[20] !== s || t[21] !== c) {
      let e;
      (t[23] !== l || t[24] !== c
        ? ((e = (e) =>
            (0, X.jsx)(
              xe.Item,
              {
                rightIconAsset: e.value === c ? O : void 0,
                onSelect: () => {
                  l(e.value);
                },
                children: e.label ?? e.value,
              },
              `${e.label ?? e.value}-${e.value}`,
            )),
          (t[23] = l),
          (t[24] = c),
          (t[25] = e))
        : (e = t[25]),
        (g = s.map(e)),
        (t[19] = l),
        (t[20] = s),
        (t[21] = c),
        (t[22] = g));
    } else g = t[22];
    let _;
    t[26] === g
      ? (_ = t[27])
      : ((_ = (0, X.jsx)(xe.Section, {
          className: `flex max-h-[220px] flex-col overflow-y-auto`,
          children: g,
        })),
        (t[26] = g),
        (t[27] = _));
    let v;
    t[28] !== a || t[29] !== _ || t[30] !== h
      ? ((v = (0, X.jsx)(Ne, {
          align: `end`,
          contentWidth: `sm`,
          portalContainer: a,
          triggerButton: h,
          children: _,
        })),
        (t[28] = a),
        (t[29] = _),
        (t[30] = h),
        (t[31] = v))
      : (v = t[31]);
    let y;
    return (
      t[32] !== v || t[33] !== f
        ? ((y = (0, X.jsxs)(`span`, { className: e, children: [f, v] })),
          (t[32] = v),
          (t[33] = f),
          (t[34] = y))
        : (y = t[34]),
      y
    );
  }
  if (s.length === 0) {
    let e;
    t[35] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = p(Jr, `flex min-h-7 w-full min-w-0 items-center px-3`)),
        (t[35] = e))
      : (e = t[35]);
    let a = !r && `text-tertiary`,
      o;
    t[36] === a
      ? (o = t[37])
      : ((o = p(Yr, `h-7 w-full truncate text-start text-xs`, a)),
        (t[36] = a),
        (t[37] = o));
    let s;
    t[38] === l
      ? (s = t[39])
      : ((s = (e) => {
          l(e.target.value);
        }),
        (t[38] = l),
        (t[39] = s));
    let u;
    return (
      t[40] !== n || t[41] !== i || t[42] !== o || t[43] !== s || t[44] !== c
        ? ((u = (0, X.jsx)(`span`, {
            className: e,
            children: (0, X.jsx)(`input`, {
              "aria-label": n,
              className: o,
              dir: `ltr`,
              value: c,
              placeholder: i,
              title: c,
              onChange: s,
            }),
          })),
          (t[40] = n),
          (t[41] = i),
          (t[42] = o),
          (t[43] = s),
          (t[44] = c),
          (t[45] = u))
        : (u = t[45]),
      u
    );
  }
  let f;
  t[46] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = p(
        Jr,
        Zr,
        `flex min-h-7 min-w-0 cursor-interaction items-center gap-2 overflow-hidden px-3 text-start`,
      )),
      (t[46] = f))
    : (f = t[46]);
  let m = d?.label ?? (c.length === 0 ? i : c),
    h = r ? `text-default` : `text-tertiary`,
    g;
  t[47] === h
    ? (g = t[48])
    : ((g = p(`min-w-0 flex-1 truncate font-mono text-xs`, h)),
      (t[47] = h),
      (t[48] = g));
  let _ = d?.label ?? (c || i),
    v;
  t[49] !== g || t[50] !== _
    ? ((v = (0, X.jsx)(`span`, { className: g, children: _ })),
      (t[49] = g),
      (t[50] = _),
      (t[51] = v))
    : (v = t[51]);
  let y;
  t[52] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, X.jsx)(R, {
        className: `icon-2xs shrink-0 rotate-90 text-tertiary`,
      })),
      (t[52] = y))
    : (y = t[52]);
  let b;
  t[53] !== n || t[54] !== m || t[55] !== v
    ? ((b = (0, X.jsxs)(`button`, {
        "aria-label": n,
        className: f,
        title: m,
        type: `button`,
        children: [v, y],
      })),
      (t[53] = n),
      (t[54] = m),
      (t[55] = v),
      (t[56] = b))
    : (b = t[56]);
  let x;
  if (t[57] !== l || t[58] !== s || t[59] !== c) {
    let e;
    (t[61] !== l || t[62] !== c
      ? ((e = (e) =>
          (0, X.jsx)(
            xe.Item,
            {
              rightIconAsset: e.value === c ? O : void 0,
              onSelect: () => {
                l(e.value);
              },
              children: e.label ?? e.value,
            },
            `${e.label ?? e.value}-${e.value}`,
          )),
        (t[61] = l),
        (t[62] = c),
        (t[63] = e))
      : (e = t[63]),
      (x = s.map(e)),
      (t[57] = l),
      (t[58] = s),
      (t[59] = c),
      (t[60] = x));
  } else x = t[60];
  let S;
  t[64] === x
    ? (S = t[65])
    : ((S = (0, X.jsx)(xe.Section, {
        className: `flex max-h-[220px] flex-col overflow-y-auto`,
        children: x,
      })),
      (t[64] = x),
      (t[65] = S));
  let C;
  return (
    t[66] !== a || t[67] !== S || t[68] !== b
      ? ((C = (0, X.jsx)(Ne, {
          align: `end`,
          contentWidth: `sm`,
          portalContainer: a,
          triggerButton: b,
          children: S,
        })),
        (t[66] = a),
        (t[67] = S),
        (t[68] = b),
        (t[69] = C))
      : (C = t[69]),
    C
  );
}
function $n(e) {
  let t = (0, Y.c)(9),
    {
      declarations: n,
      property: r,
      onScrubActiveChange: i,
      onValueChange: a,
    } = e,
    o = ae(),
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = p(
        Jr,
        `-ms-6 grid min-h-7 w-[calc(100%+1.5rem)] grid-cols-4 overflow-hidden`,
      )),
      (t[0] = s))
    : (s = t[0]);
  let c;
  t[1] !== n || t[2] !== o || t[3] !== i || t[4] !== a || t[5] !== r
    ? ((c = Kr.map((e, t) => {
        let s = Sr(n, r, e);
        if (s == null)
          return (0, X.jsx)(
            `span`,
            {
              className: p(
                `flex min-h-7 items-center justify-center font-mono text-xs text-tertiary`,
                t > 0 && `border-l border-subtle`,
              ),
            },
            `${r}-${e}`,
          );
        let c = Nr(s.value),
          l = s.value.length === 0 || c != null;
        return (0, X.jsx)(
          tr,
          {
            ariaLabel: Ur(o, s.property),
            className: p(
              Yr,
              l && $r,
              `min-h-7 w-full px-1 text-center text-xs`,
              t > 0 && `border-l border-subtle`,
              s.value === s.previousValue && `text-tertiary`,
            ),
            inputMode: l ? `decimal` : void 0,
            property: s.property,
            formatScrubValue: Pr,
            scrubStep: l ? 1 : void 0,
            scrubValue: l
              ? (J(s.value) ?? J(s.placeholderValue ?? ``) ?? 0)
              : null,
            step: l ? `any` : void 0,
            title: s.value,
            type: l ? `number` : void 0,
            placeholder:
              Nr(s.placeholderValue ?? ``) ??
              Ar(s.property, s.placeholderValue ?? s.value) ??
              void 0,
            value: l ? (c ?? ``) : s.value,
            onScrubActiveChange: i,
            onValueChange: (e) => {
              a(s.property, l && e.length > 0 ? `${e}px` : e);
            },
          },
          s.property,
        );
      })),
      (t[1] = n),
      (t[2] = o),
      (t[3] = i),
      (t[4] = a),
      (t[5] = r),
      (t[6] = c))
    : (c = t[6]);
  let l;
  return (
    t[7] === c
      ? (l = t[8])
      : ((l = (0, X.jsx)(`span`, {
          className: s,
          "data-browser-sidebar-design-scrub-value-cell": !0,
          children: c,
        })),
        (t[7] = c),
        (t[8] = l)),
    l
  );
}
function er(e) {
  let t = (0, Y.c)(7),
    { columnGap: n, rowGap: r, onScrubActiveChange: i, onValueChange: a } = e,
    o = ae(),
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = p(Jr, `grid min-h-7 w-full grid-cols-2 overflow-hidden`)),
      (t[0] = s))
    : (s = t[0]);
  let c;
  return (
    t[1] !== n || t[2] !== o || t[3] !== i || t[4] !== a || t[5] !== r
      ? ((c = (0, X.jsx)(`span`, {
          className: s,
          "data-browser-sidebar-design-scrub-value-cell": !0,
          children: [n, r].map((e, t) => {
            let n = Nr(e.value),
              r =
                e.value.length === 0 ||
                n != null ||
                Ar(e.property, e.value) != null;
            return (0, X.jsx)(
              tr,
              {
                ariaLabel: Ur(o, e.property),
                className: p(
                  Yr,
                  r && $r,
                  `min-h-7 w-full px-1 text-center text-xs`,
                  t > 0 && `border-l border-subtle`,
                  e.value === e.previousValue && `text-tertiary`,
                ),
                formatScrubValue: Pr,
                inputMode: r ? `decimal` : void 0,
                property: e.property,
                scrubStep: r ? 1 : void 0,
                scrubValue: r
                  ? (J(e.value) ??
                    J(e.placeholderValue ?? ``) ??
                    Number(
                      Ar(e.property, e.placeholderValue ?? e.value) ?? `0`,
                    ))
                  : null,
                step: r ? `any` : void 0,
                title: e.value,
                type: r ? `number` : void 0,
                placeholder:
                  Nr(e.placeholderValue ?? ``) ??
                  Ar(e.property, e.placeholderValue ?? e.value) ??
                  void 0,
                value: r ? (n ?? ``) : e.value,
                onScrubActiveChange: i,
                onValueChange: (t) => {
                  a(e.property, r && t.length > 0 ? `${t}px` : t);
                },
              },
              e.property,
            );
          }),
        })),
        (t[1] = n),
        (t[2] = o),
        (t[3] = i),
        (t[4] = a),
        (t[5] = r),
        (t[6] = c))
      : (c = t[6]),
    c
  );
}
function tr(e) {
  let t = (0, Y.c)(42),
    {
      ariaLabel: n,
      className: r,
      formatScrubValue: i,
      inputMode: a,
      max: o,
      min: s,
      property: c,
      scrubMax: l,
      scrubMin: u,
      scrubStep: d,
      scrubValue: f,
      step: m,
      title: h,
      type: g,
      placeholder: _,
      value: v,
      onScrubActiveChange: y,
      onValueChange: b,
    } = e,
    x = (0, Wr.useRef)(null),
    S = (0, Wr.useRef)(!1),
    C;
  t[0] !== d || t[1] !== f || t[2] !== g
    ? ((C = (e) => {
        if (
          g !== `number` ||
          d == null ||
          f == null ||
          !Number.isFinite(f) ||
          e.button !== 0 ||
          !e.isPrimary ||
          e.pointerType === `touch`
        )
          return;
        let { body: t, documentElement: n } = e.currentTarget.ownerDocument,
          r = t.style,
          i = n.style,
          a = e.currentTarget.closest(
            `[data-browser-sidebar-design-scroll-container]`,
          ),
          o = e.currentTarget.style.cursor,
          s = r.cursor,
          c = r.overscrollBehavior,
          l = i.overscrollBehavior,
          u = a?.style.overflowY ?? ``,
          p = a?.style.overscrollBehavior ?? ``;
        (e.preventDefault(),
          e.currentTarget.focus(),
          e.currentTarget.setPointerCapture?.(e.pointerId),
          (e.currentTarget.dataset.scrubbing = `true`),
          (e.currentTarget.style.cursor = ei),
          (r.cursor = ei),
          (r.overscrollBehavior = `none`),
          (i.overscrollBehavior = `none`),
          a != null &&
            ((a.style.overflowY = `hidden`),
            (a.style.overscrollBehavior = `none`)),
          (x.current = {
            hasScrubbed: !1,
            lastValue: f,
            pointerId: e.pointerId,
            previousBodyCursor: s,
            previousBodyOverscrollBehavior: c,
            previousBodyUserSelect: r.userSelect,
            previousDocumentOverscrollBehavior: l,
            previousScrollContainerOverflowY: u,
            previousScrollContainerOverscrollBehavior: p,
            previousTargetCursor: o,
            scrollContainer: a,
            startClientY: e.clientY,
            startValue: f,
          }));
      }),
      (t[0] = d),
      (t[1] = f),
      (t[2] = g),
      (t[3] = C))
    : (C = t[3]);
  let w = C,
    T;
  t[4] !== i ||
  t[5] !== y ||
  t[6] !== b ||
  t[7] !== c ||
  t[8] !== l ||
  t[9] !== u ||
  t[10] !== d
    ? ((T = (e) => {
        let t = x.current;
        if (t == null || t.pointerId !== e.pointerId || d == null || i == null)
          return;
        let n = t.startClientY - e.clientY;
        if ((e.preventDefault(), !t.hasScrubbed && Math.abs(n) < ni)) return;
        if (!t.hasScrubbed) {
          let n = e.currentTarget.ownerDocument.body.style;
          ((n.cursor = ei),
            (n.userSelect = `none`),
            (t.hasScrubbed = !0),
            y?.(c, e.currentTarget));
        }
        let r = Math.trunc(n / ti),
          a = Fr(t.startValue + r * d, u, l);
        if (a === t.lastValue) {
          e.preventDefault();
          return;
        }
        ((t.lastValue = a), e.preventDefault(), b(i(a)));
      }),
      (t[4] = i),
      (t[5] = y),
      (t[6] = b),
      (t[7] = c),
      (t[8] = l),
      (t[9] = u),
      (t[10] = d),
      (t[11] = T))
    : (T = t[11]);
  let E = T,
    D;
  t[12] === y
    ? (D = t[13])
    : ((D = (e) => {
        let t = x.current;
        if (t != null) {
          if (e != null) {
            let n = e.ownerDocument.body.style,
              r = e.ownerDocument.documentElement.style;
            ((n.cursor = t.previousBodyCursor),
              (n.overscrollBehavior = t.previousBodyOverscrollBehavior),
              (n.userSelect = t.previousBodyUserSelect),
              (r.overscrollBehavior = t.previousDocumentOverscrollBehavior),
              (e.style.cursor = t.previousTargetCursor),
              delete e.dataset.scrubbing);
          }
          (t.scrollContainer != null &&
            ((t.scrollContainer.style.overflowY =
              t.previousScrollContainerOverflowY),
            (t.scrollContainer.style.overscrollBehavior =
              t.previousScrollContainerOverscrollBehavior)),
            t.hasScrubbed && ((S.current = !0), y?.(null, e)),
            (x.current = null));
        }
      }),
      (t[12] = y),
      (t[13] = D));
  let O = D,
    k;
  t[14] === O
    ? (k = t[15])
    : ((k = (e) => {
        let t = x.current;
        t != null &&
          t.pointerId === e.pointerId &&
          (e.currentTarget.hasPointerCapture?.(e.pointerId) === !0 &&
            e.currentTarget.releasePointerCapture(e.pointerId),
          t.hasScrubbed && e.preventDefault(),
          O(e.currentTarget));
      }),
      (t[14] = O),
      (t[15] = k));
  let A = k,
    j;
  t[16] === O
    ? (j = t[17])
    : ((j = (e) => {
        O(e.currentTarget);
      }),
      (t[16] = O),
      (t[17] = j));
  let M = j,
    N;
  t[18] === g
    ? (N = t[19])
    : ((N = (e) => {
        g === `number` &&
          e.currentTarget.ownerDocument.activeElement === e.currentTarget &&
          e.currentTarget.blur();
      }),
      (t[18] = g),
      (t[19] = N));
  let P = N,
    F;
  t[20] === r
    ? (F = t[21])
    : ((F = p(
        r,
        `touch-none cursor-text hover:cursor-ns-resize active:cursor-ns-resize`,
      )),
      (t[20] = r),
      (t[21] = F));
  let ee;
  t[22] === b
    ? (ee = t[23])
    : ((ee = (e) => {
        b(e.target.value);
      }),
      (t[22] = b),
      (t[23] = ee));
  let I;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (e) => {
        S.current && ((S.current = !1), e.preventDefault());
      }),
      (t[24] = I))
    : (I = t[24]);
  let te;
  return (
    t[25] !== n ||
    t[26] !== M ||
    t[27] !== w ||
    t[28] !== A ||
    t[29] !== E ||
    t[30] !== P ||
    t[31] !== a ||
    t[32] !== o ||
    t[33] !== s ||
    t[34] !== _ ||
    t[35] !== m ||
    t[36] !== F ||
    t[37] !== ee ||
    t[38] !== h ||
    t[39] !== g ||
    t[40] !== v
      ? ((te = (0, X.jsx)(`input`, {
          "aria-label": n,
          className: F,
          dir: `ltr`,
          inputMode: a,
          max: o,
          min: s,
          step: m,
          title: h,
          type: g,
          placeholder: _,
          value: v,
          onChange: ee,
          onClick: I,
          onLostPointerCapture: M,
          onPointerCancel: A,
          onPointerDown: w,
          onPointerMove: E,
          onPointerUp: A,
          onWheel: P,
        })),
        (t[25] = n),
        (t[26] = M),
        (t[27] = w),
        (t[28] = A),
        (t[29] = E),
        (t[30] = P),
        (t[31] = a),
        (t[32] = o),
        (t[33] = s),
        (t[34] = _),
        (t[35] = m),
        (t[36] = F),
        (t[37] = ee),
        (t[38] = h),
        (t[39] = g),
        (t[40] = v),
        (t[41] = te))
      : (te = t[41]),
    te
  );
}
function nr(e) {
  let t = (0, Y.c)(26),
    { property: n, spacingAxisOnly: r } = e;
  if (r !== void 0 && r) {
    if (n === `margin-top` || n === `padding-top`) {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.topSpacingProperty`,
              defaultMessage: `Top`,
              description: `Compact property label for top margin or padding in the in-app browser design edit card`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    if (n === `margin-bottom` || n === `padding-bottom`) {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.bottomSpacingProperty`,
              defaultMessage: `Bottom`,
              description: `Compact property label for bottom margin or padding in the in-app browser design edit card`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    if (n === `margin-left` || n === `padding-left`) {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.leftSpacingProperty`,
              defaultMessage: `Left`,
              description: `Compact property label for left margin or padding in the in-app browser design edit card`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    if (n === `margin-right` || n === `padding-right`) {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.rightSpacingProperty`,
              defaultMessage: `Right`,
              description: `Compact property label for right margin or padding in the in-app browser design edit card`,
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
  }
  switch (n) {
    case `color`: {
      let e;
      return (
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.textColorProperty`,
              defaultMessage: `Text color`,
              description: `Property label for text color in the in-app browser design edit card`,
            })),
            (t[4] = e))
          : (e = t[4]),
        e
      );
    }
    case `background-color`: {
      let e;
      return (
        t[5] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.backgroundProperty`,
              defaultMessage: `Background`,
              description: `Property label for background color in the in-app browser design edit card`,
            })),
            (t[5] = e))
          : (e = t[5]),
        e
      );
    }
    case `font-family`: {
      let e;
      return (
        t[6] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.fontProperty`,
              defaultMessage: `Font`,
              description: `Property label for font family in the in-app browser design edit card`,
            })),
            (t[6] = e))
          : (e = t[6]),
        e
      );
    }
    case `font-size`: {
      let e;
      return (
        t[7] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.fontSizeProperty`,
              defaultMessage: `Font size`,
              description: `Property label for font size in the in-app browser design edit card`,
            })),
            (t[7] = e))
          : (e = t[7]),
        e
      );
    }
    case `font-weight`: {
      let e;
      return (
        t[8] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.fontWeightProperty`,
              defaultMessage: `Font weight`,
              description: `Property label for font weight in the in-app browser design edit card`,
            })),
            (t[8] = e))
          : (e = t[8]),
        e
      );
    }
    case `border-radius`: {
      let e;
      return (
        t[9] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.borderRadiusProperty`,
              defaultMessage: `Border radius`,
              description: `Property label for border radius in the in-app browser design edit card`,
            })),
            (t[9] = e))
          : (e = t[9]),
        e
      );
    }
    case `border-color`: {
      let e;
      return (
        t[10] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.borderColorProperty`,
              defaultMessage: `Border color`,
              description: `Property label for border color in the in-app browser design edit card`,
            })),
            (t[10] = e))
          : (e = t[10]),
        e
      );
    }
    case `border-width`: {
      let e;
      return (
        t[11] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.borderWidthProperty`,
              defaultMessage: `Border width`,
              description: `Property label for border width in the in-app browser design edit card`,
            })),
            (t[11] = e))
          : (e = t[11]),
        e
      );
    }
    case `width`: {
      let e;
      return (
        t[12] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.widthProperty`,
              defaultMessage: `Width`,
              description: `Property label for width in the in-app browser design edit card`,
            })),
            (t[12] = e))
          : (e = t[12]),
        e
      );
    }
    case `height`: {
      let e;
      return (
        t[13] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.heightProperty`,
              defaultMessage: `Height`,
              description: `Property label for height in the in-app browser design edit card`,
            })),
            (t[13] = e))
          : (e = t[13]),
        e
      );
    }
    case `flex-direction`: {
      let e;
      return (
        t[14] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.flexDirectionProperty`,
              defaultMessage: `Layout direction`,
              description: `Property label for flex direction in the in-app browser design edit card`,
            })),
            (t[14] = e))
          : (e = t[14]),
        e
      );
    }
    case `justify-content`: {
      let e;
      return (
        t[15] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.justifyContentProperty`,
              defaultMessage: `Distribution`,
              description: `Property label for justify-content in the in-app browser design edit card`,
            })),
            (t[15] = e))
          : (e = t[15]),
        e
      );
    }
    case `align-items`: {
      let e;
      return (
        t[16] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.alignItemsProperty`,
              defaultMessage: `Alignment`,
              description: `Property label for align-items in the in-app browser design edit card`,
            })),
            (t[16] = e))
          : (e = t[16]),
        e
      );
    }
    case `gap`: {
      let e;
      return (
        t[17] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.gapProperty`,
              defaultMessage: `Spacing`,
              description: `Property label for flex gap in the in-app browser design edit card`,
            })),
            (t[17] = e))
          : (e = t[17]),
        e
      );
    }
    case `row-gap`: {
      let e;
      return (
        t[18] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.rowGapProperty`,
              defaultMessage: `Vertical`,
              description: `Property label for row gap in the in-app browser design edit card`,
            })),
            (t[18] = e))
          : (e = t[18]),
        e
      );
    }
    case `column-gap`: {
      let e;
      return (
        t[19] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.columnGapProperty`,
              defaultMessage: `Horizontal`,
              description: `Property label for column gap in the in-app browser design edit card`,
            })),
            (t[19] = e))
          : (e = t[19]),
        e
      );
    }
    case `padding`: {
      let e;
      return (
        t[20] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.paddingProperty`,
              defaultMessage: `Padding`,
              description: `Property label for padding in the in-app browser design edit card`,
            })),
            (t[20] = e))
          : (e = t[20]),
        e
      );
    }
    case `margin`: {
      let e;
      return (
        t[21] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(k, {
              id: `browserSidebarDesignEditor.marginProperty`,
              defaultMessage: `Margin`,
              description: `Property label for margin in the in-app browser design edit card`,
            })),
            (t[21] = e))
          : (e = t[21]),
        e
      );
    }
    default: {
      let e;
      t[22] === n ? (e = t[23]) : ((e = Hr(n)), (t[22] = n), (t[23] = e));
      let r;
      return (
        t[24] === e
          ? (r = t[25])
          : ((r = (0, X.jsx)(X.Fragment, { children: e })),
            (t[24] = e),
            (t[25] = r)),
        r
      );
    }
  }
}
function rr(e) {
  let t = (0, Y.c)(23),
    {
      ariaLabel: n,
      isEdited: r,
      placeholderValue: i,
      value: a,
      onValueChange: o,
    } = e,
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = p(Jr, Zr, `flex min-h-7 min-w-0 items-center gap-2 px-2`)),
      (t[0] = s))
    : (s = t[0]);
  let c;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = p(
        Xr,
        `h-5 w-5 shrink-0 cursor-interaction overflow-hidden rounded-md border border-default bg-transparent p-0`,
      )),
      (t[1] = c))
    : (c = t[1]);
  let l = a || i,
    u;
  t[2] === l ? (u = t[3]) : ((u = Vr(l)), (t[2] = l), (t[3] = u));
  let d;
  t[4] === o
    ? (d = t[5])
    : ((d = (e) => {
        o(e.target.value);
      }),
      (t[4] = o),
      (t[5] = d));
  let f;
  t[6] !== n || t[7] !== u || t[8] !== d
    ? ((f = (0, X.jsx)(`input`, {
        "aria-label": n,
        className: c,
        type: `color`,
        value: u,
        onChange: d,
      })),
      (t[6] = n),
      (t[7] = u),
      (t[8] = d),
      (t[9] = f))
    : (f = t[9]);
  let m = !r && `text-tertiary`,
    h;
  t[10] === m
    ? (h = t[11])
    : ((h = p(Yr, `h-7 w-full truncate text-start text-xs`, m)),
      (t[10] = m),
      (t[11] = h));
  let g;
  t[12] === o
    ? (g = t[13])
    : ((g = (e) => {
        o(e.target.value);
      }),
      (t[12] = o),
      (t[13] = g));
  let _;
  t[14] !== n || t[15] !== i || t[16] !== h || t[17] !== g || t[18] !== a
    ? ((_ = (0, X.jsx)(`input`, {
        "aria-label": n,
        className: h,
        dir: `ltr`,
        value: a,
        placeholder: i,
        title: a,
        onChange: g,
      })),
      (t[14] = n),
      (t[15] = i),
      (t[16] = h),
      (t[17] = g),
      (t[18] = a),
      (t[19] = _))
    : (_ = t[19]);
  let v;
  return (
    t[20] !== _ || t[21] !== f
      ? ((v = (0, X.jsxs)(`span`, { className: s, children: [f, _] })),
        (t[20] = _),
        (t[21] = f),
        (t[22] = v))
      : (v = t[22]),
    v
  );
}
function ir(e, t, n) {
  return {
    ...e,
    declarations: e.declarations.map((e) =>
      e.property === t ? { ...e, ...n } : e,
    ),
  };
}
function ar(e, t) {
  return {
    ...e,
    declarations: e.declarations.map((e) => {
      let n = t.find((t) => t.property === e.property);
      return n == null ? e : { ...e, value: n.value };
    }),
  };
}
function or(e, t, n) {
  let [r, i] = Or(t, n),
    a = e.declarations.find((e) => e.property === r);
  return a == null
    ? e
    : ar(e, [
        { property: r, value: a.value },
        { property: i, value: a.value },
      ]);
}
function sr(e, t, n, r) {
  let i = kr(t, n);
  return i == null
    ? ir(e, n, { value: r })
    : ar(e, [
        { property: n, value: r },
        { property: i, value: r },
      ]);
}
function cr(e, t, n) {
  let r = e.declarations.find((e) => e.property === t),
    i = t === `width` ? `height` : `width`,
    a = e.declarations.find((e) => e.property === i),
    o = r == null ? null : J(r.value),
    s = a == null ? null : J(a.value),
    c = J(n);
  return o == null || s == null || c == null || o === 0
    ? ir(e, t, { value: n })
    : ar(e, [
        { property: t, value: n },
        { property: i, value: `${Pr((s / o) * c)}px` },
      ]);
}
function lr(e, t) {
  let n = pr(e);
  return n == null
    ? e
    : { ...e, text: { previousValue: n.previousValue, value: t } };
}
function ur(e) {
  let t = pr(e);
  return t == null ? e : lr(e, t.previousValue);
}
function dr(e, t) {
  let n = e.declarations.find((e) => e.property === t);
  return n == null ? e : ir(e, t, { value: n.previousValue });
}
function fr(e, t, n) {
  let r = e.declarations.find((e) => e.property === n),
    i = kr(t, n);
  return r == null || i == null
    ? dr(e, n)
    : ar(e, [
        { property: n, value: r.previousValue },
        { property: i, value: r.previousValue },
      ]);
}
function pr(e) {
  return e.text ?? null;
}
function mr(e) {
  let t = new Map(e.map((e) => [e.property, e])),
    n = [],
    r = new Set();
  for (let i of e) {
    if (r.has(i.property)) continue;
    if (zr(i.property)) {
      let e = t.get(`row-gap`),
        i = t.get(`column-gap`);
      if (e != null && i != null) {
        (r.add(`gap`),
          r.add(e.property),
          r.add(i.property),
          n.push({ kind: `flex-spacing`, columnGap: i, rowGap: e }));
        continue;
      }
    }
    let e = xr(i.property);
    if (e != null) {
      let i = [];
      for (let n of Gr) {
        let a = t.get(`${e}-${n}`);
        a != null && (i.push(a), r.add(a.property));
      }
      n.push({ kind: `spacing`, declarations: i, property: e });
      continue;
    }
    if (i.property === `width` || i.property === `height`) {
      let e = t.get(`width`),
        i = t.get(`height`);
      if (e != null && i != null) {
        (r.add(e.property),
          r.add(i.property),
          n.push({ kind: `dimensions`, height: i, width: e }));
        continue;
      }
    }
    (r.add(i.property), n.push({ kind: `declaration`, declaration: i }));
  }
  return n;
}
function hr(e) {
  switch (e.kind) {
    case `declaration`:
      return e.declaration.property;
    case `dimensions`:
      return `dimensions`;
    case `spacing`:
      return e.property;
    case `flex-spacing`:
      return `flex-spacing`;
  }
}
function gr(e) {
  return (
    e?.kind === `flex-spacing` ||
    (e?.kind === `declaration` &&
      (e.declaration.property === `align-items` ||
        e.declaration.property === `flex-direction` ||
        e.declaration.property === `justify-content`))
  );
}
function _r(e) {
  let t = [];
  for (let n of [`color`, `font`, `border`, `layout`, `other`]) {
    let r = e.filter((e) => vr(e) === n).sort(yr);
    r.length > 0 && t.push({ id: n, sections: r });
  }
  return t;
}
function vr(e) {
  return e.kind === `dimensions` ||
    e.kind === `flex-spacing` ||
    e.kind === `spacing`
    ? `layout`
    : e.declaration.property === `color` ||
        e.declaration.property === `background-color` ||
        e.declaration.property === `opacity`
      ? `color`
      : e.declaration.property.startsWith(`font-`)
        ? `font`
        : e.declaration.property.startsWith(`border-`)
          ? `border`
          : e.declaration.property === `align-items` ||
              e.declaration.property === `flex-direction` ||
              e.declaration.property === `justify-content`
            ? `layout`
            : `other`;
}
function yr(e, t) {
  return br(e) - br(t);
}
function br(e) {
  if (e.kind === `dimensions`) return 0;
  if (e.kind === `spacing`) return e.property === `padding` ? 1 : 2;
  if (e.kind === `flex-spacing`) return qr.indexOf(`gap`);
  let t = qr.indexOf(e.declaration.property);
  return t < 0 ? qr.length : t;
}
function xr(e) {
  return e.startsWith(`padding-`)
    ? `padding`
    : e.startsWith(`margin-`)
      ? `margin`
      : null;
}
function Sr(e, t, n) {
  return e.find((e) => e.property === `${t}-${n}`) ?? null;
}
function Cr(e, t) {
  return `${e}-${t}`;
}
function wr(e) {
  return {
    dimensions: !1,
    "margin-horizontal": Tr(e.declarations, `margin`, `horizontal`),
    "margin-vertical": Tr(e.declarations, `margin`, `vertical`),
    "padding-horizontal": Tr(e.declarations, `padding`, `horizontal`),
    "padding-vertical": Tr(e.declarations, `padding`, `vertical`),
  };
}
function Tr(e, t, n) {
  let [r, i] = Or(t, n),
    a = e.find((e) => e.property === r),
    o = e.find((e) => e.property === i);
  return (
    a != null &&
    o != null &&
    a.value.trim() !== `0` &&
    J(a.value) !== 0 &&
    Er(a.value, o.value)
  );
}
function Er(e, t) {
  if (e.trim() === t.trim()) return !0;
  let n = J(e),
    r = J(t);
  return n != null && r != null && n === r;
}
function Dr(e, t, n) {
  return n === `${t}-top` || n === `${t}-bottom`
    ? e[Cr(t, `vertical`)]
    : n === `${t}-left` || n === `${t}-right`
      ? e[Cr(t, `horizontal`)]
      : !1;
}
function Or(e, t) {
  return t === `vertical`
    ? [`${e}-top`, `${e}-bottom`]
    : [`${e}-left`, `${e}-right`];
}
function kr(e, t) {
  return t === `${e}-top`
    ? `${e}-bottom`
    : t === `${e}-bottom`
      ? `${e}-top`
      : t === `${e}-left`
        ? `${e}-right`
        : t === `${e}-right`
          ? `${e}-left`
          : null;
}
function J(e) {
  let t = Nr(e);
  return t == null ? null : Number(t);
}
function Ar(e, t) {
  return zr(e) && t.trim() === `normal` ? `0` : null;
}
function jr(e) {
  return (
    e.placeholderValue ??
    (e.value.length === 0 && e.previousValue.length > 0
      ? e.previousValue
      : void 0)
  );
}
function Mr(e) {
  if (e.trim().length === 0) return 0;
  let t = Number(e);
  return Number.isFinite(t) ? t : null;
}
function Nr(e) {
  return e.trim().match(/^(-?\d+(?:\.\d+)?)px$/)?.[1] ?? null;
}
function Pr(e) {
  return String(Number.isInteger(e) ? e : Number(e.toFixed(2)));
}
function Fr(e, t, n) {
  return t != null && e < t ? t : n != null && e > n ? n : e;
}
function Ir(e) {
  return e === `color` || e.endsWith(`-color`);
}
function Lr(e) {
  return (
    Rr(e.property) &&
    (e.value.length === 0 ||
      Nr(e.placeholderValue ?? ``) != null ||
      Nr(e.value) != null ||
      Ar(e.property, e.value) != null ||
      Ar(e.property, e.placeholderValue ?? ``) != null)
  );
}
function Rr(e) {
  return (
    e === `font-size` ||
    e === `border-radius` ||
    e === `border-width` ||
    e === `column-gap` ||
    e === `gap` ||
    e === `height` ||
    e === `row-gap` ||
    e === `width` ||
    e.startsWith(`margin-`) ||
    e.startsWith(`padding-`)
  );
}
function zr(e) {
  return e === `column-gap` || e === `gap` || e === `row-gap`;
}
function Br(e, t) {
  return e.trim().length === 0 && t != null ? Mr(t) : Mr(e);
}
function Vr(e) {
  let t = e?.trim() ?? ``,
    n = t.match(/^#([\da-f]{3}|[\da-f]{6})$/i);
  if (n != null) {
    let e = n[1];
    return e.length === 3
      ? `#${e
          .split(``)
          .map((e) => `${e}${e}`)
          .join(``)}`
      : `#${e}`;
  }
  let r = t.match(/^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/i);
  return r == null
    ? `#000000`
    : `#${r
        .slice(1, 4)
        .map((e) => Math.min(255, Number(e)).toString(16).padStart(2, `0`))
        .join(``)}`;
}
function Hr(e) {
  let t = e.replaceAll(`-`, ` `);
  return `${t.charAt(0).toUpperCase()}${t.slice(1)}`;
}
function Ur(e, t) {
  switch (t) {
    case `color`:
      return e.formatMessage({
        id: `browserSidebarDesignEditor.textColorProperty`,
        defaultMessage: `Text color`,
        description: `Property label for text color in the in-app browser design edit card`,
      });
    case `background-color`:
      return e.formatMessage({
        id: `browserSidebarDesignEditor.backgroundProperty`,
        defaultMessage: `Background`,
        description: `Property label for background color in the in-app browser design edit card`,
      });
    case `font-family`:
      return e.formatMessage({
        id: `browserSidebarDesignEditor.fontProperty`,
        defaultMessage: `Font`,
        description: `Property label for font family in the in-app browser design edit card`,
      });
    case `font-size`:
      return e.formatMessage({
        id: `browserSidebarDesignEditor.fontSizeProperty`,
        defaultMessage: `Font size`,
        description: `Property label for font size in the in-app browser design edit card`,
      });
    case `font-weight`:
      return e.formatMessage({
        id: `browserSidebarDesignEditor.fontWeightProperty`,
        defaultMessage: `Font weight`,
        description: `Property label for font weight in the in-app browser design edit card`,
      });
    case `border-radius`:
      return e.formatMessage({
        id: `browserSidebarDesignEditor.borderRadiusProperty`,
        defaultMessage: `Border radius`,
        description: `Property label for border radius in the in-app browser design edit card`,
      });
    case `border-color`:
      return e.formatMessage({
        id: `browserSidebarDesignEditor.borderColorProperty`,
        defaultMessage: `Border color`,
        description: `Property label for border color in the in-app browser design edit card`,
      });
    case `border-width`:
      return e.formatMessage({
        id: `browserSidebarDesignEditor.borderWidthProperty`,
        defaultMessage: `Border width`,
        description: `Property label for border width in the in-app browser design edit card`,
      });
    case `width`:
      return e.formatMessage({
        id: `browserSidebarDesignEditor.widthProperty`,
        defaultMessage: `Width`,
        description: `Property label for width in the in-app browser design edit card`,
      });
    case `height`:
      return e.formatMessage({
        id: `browserSidebarDesignEditor.heightProperty`,
        defaultMessage: `Height`,
        description: `Property label for height in the in-app browser design edit card`,
      });
    case `flex-direction`:
      return e.formatMessage({
        id: `browserSidebarDesignEditor.flexDirectionProperty`,
        defaultMessage: `Layout direction`,
        description: `Property label for flex direction in the in-app browser design edit card`,
      });
    case `justify-content`:
      return e.formatMessage({
        id: `browserSidebarDesignEditor.justifyContentProperty`,
        defaultMessage: `Distribution`,
        description: `Property label for justify-content in the in-app browser design edit card`,
      });
    case `align-items`:
      return e.formatMessage({
        id: `browserSidebarDesignEditor.alignItemsProperty`,
        defaultMessage: `Alignment`,
        description: `Property label for align-items in the in-app browser design edit card`,
      });
    case `gap`:
      return e.formatMessage({
        id: `browserSidebarDesignEditor.gapProperty`,
        defaultMessage: `Spacing`,
        description: `Property label for flex gap in the in-app browser design edit card`,
      });
    case `row-gap`:
      return e.formatMessage({
        id: `browserSidebarDesignEditor.rowGapProperty`,
        defaultMessage: `Vertical`,
        description: `Property label for row gap in the in-app browser design edit card`,
      });
    case `column-gap`:
      return e.formatMessage({
        id: `browserSidebarDesignEditor.columnGapProperty`,
        defaultMessage: `Horizontal`,
        description: `Property label for column gap in the in-app browser design edit card`,
      });
    case `padding`:
      return e.formatMessage({
        id: `browserSidebarDesignEditor.paddingProperty`,
        defaultMessage: `Padding`,
        description: `Property label for padding in the in-app browser design edit card`,
      });
    case `margin`:
      return e.formatMessage({
        id: `browserSidebarDesignEditor.marginProperty`,
        defaultMessage: `Margin`,
        description: `Property label for margin in the in-app browser design edit card`,
      });
    default:
      return Hr(t);
  }
}
var Y, Wr, X, Gr, Kr, qr, Jr, Yr, Xr, Zr, Qr, $r, ei, ti, ni;
function ri() {
  return (ri = e(() => {
    ((Y = ze()),
      D(),
      x(),
      A(),
      pe(),
      B(),
      Ce(),
      we(),
      (Wr = Se()),
      M(),
      Nn(),
      en(),
      P(),
      Pe(),
      ie(),
      We(),
      Ct(),
      I(),
      Ye(),
      Tt(),
      ve(),
      tn(),
      sn(),
      rn(),
      (X = H()),
      (Gr = [`top`, `bottom`, `left`, `right`]),
      (Kr = [`top`, `right`, `bottom`, `left`]),
      (qr = [
        `color`,
        `background-color`,
        `opacity`,
        `font-family`,
        `font-size`,
        `font-weight`,
        `border-radius`,
        `border-color`,
        `border-width`,
        `flex-direction`,
        `justify-content`,
        `align-items`,
        `gap`,
        `column-gap`,
        `row-gap`,
      ]),
      (Jr = `min-w-0 rounded-lg border border-primary-outline bg-primary-soft text-default shadow-sm outline-none transition-colors focus-within:border-ring focus-within:ring-1 focus-within:ring-ring`),
      (Yr = `min-w-0 appearance-none border-0 bg-transparent font-mono text-default outline-none ring-0 placeholder:text-tertiary focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0`),
      (Xr = $t.colorInput),
      (Zr = `w-48 max-w-full`),
      (Qr = `w-[112px]`),
      ($r = $t.numericInput),
      (ei = `url("${j(`<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16' fill='none'><path d='M8 1 11 4H9v4H7V4H5l3-3Z' fill='#475569'/><path d='M8 15 5 12h2V8h2v4h2l-3 3Z' fill='#475569'/></svg>`)}") 8 8, ns-resize`),
      (ti = 4),
      (ni = ti));
  }))();
}
function ii({
  baselineDesignGroup: e,
  commentText: t,
  designEditorState: n,
  isDesignSubmissionMode: r,
}) {
  let i = t.trim();
  return {
    designDraft: !r || n == null ? null : ai(n, e, i),
    hasCommentText: i.length > 0,
    trimmedCommentText: i,
  };
}
function ai(e, t, n) {
  let r = new Map((t?.declarations ?? []).map((e) => [e.property, e])),
    i = e.declarations.flatMap((e) => {
      let t = r.get(e.property);
      return t == null
        ? e.value === e.previousValue
          ? []
          : [e]
        : e.value === t.previousValue
          ? []
          : [{ ...t, value: e.value }];
    }),
    a = new Map(
      (t?.annotationControlChanges ?? []).map((e) => [e.callback, e]),
    ),
    o = (e.annotationControlChanges ?? []).flatMap((e) => {
      let t = a.get(e.callback),
        n = t == null ? e.previousValue : t.previousValue;
      return e.value === n
        ? []
        : [{ callback: e.callback, previousValue: n, value: e.value }];
    }),
    s = ci(e.text, t?.text);
  if (i.length === 0 && o.length === 0 && s == null) return null;
  let c = new Date().toISOString(),
    l = { ...e.anchor };
  return (
    t?.annotationControls != null &&
      t.anchor.kind === `element` &&
      l.kind === `element` &&
      (l.runtimeElementId = t.anchor.runtimeElementId),
    {
      id: e.id,
      anchor: l,
      annotationControls: e.annotationControls,
      annotationControlChanges: o.length === 0 ? void 0 : o,
      ...(n.length === 0 ? {} : { comment: n }),
      text: s,
      declarations: i,
      draftAttribute: e.draftAttribute,
      markerViewportPoint: e.markerViewportPoint,
      provenance: li(i, e.provenance, t?.provenance ?? []),
      selector: e.selector,
      targetLabel: e.targetLabel,
      elementTagName: e.elementTagName,
      themeVariant: e.themeVariant,
      viewportSize: e.viewportSize,
      createdAt: t?.createdAt ?? c,
      updatedAt: c,
      status: t?.status ?? `current`,
    }
  );
}
function oi(e, t) {
  return e == null || t == null
    ? e === t
    : (e.comment ?? ``) !== (t.comment ?? ``) ||
        !si(e.text, t.text) ||
        e.declarations.length !== t.declarations.length ||
        e.annotationControlChanges?.length !==
          t.annotationControlChanges?.length
      ? !1
      : e.declarations.every((e, n) => {
          let r = t.declarations[n];
          return (
            r != null &&
            e.property === r.property &&
            e.previousValue === r.previousValue &&
            e.value === r.value
          );
        }) &&
        (e.annotationControlChanges?.every((e, n) => {
          let r = t.annotationControlChanges?.[n];
          return (
            r != null &&
            e.callback === r.callback &&
            e.previousValue === r.previousValue &&
            e.value === r.value
          );
        }) ??
          !0);
}
function si(e, t) {
  return e == null || t == null
    ? e === t
    : e.previousValue === t.previousValue && e.value === t.value;
}
function ci(e, t) {
  return e == null
    ? t
    : t == null
      ? e.value === e.previousValue
        ? void 0
        : e
      : e.value === t.previousValue
        ? void 0
        : { ...t, value: e.value };
}
function li(e, t, n) {
  let r = new Map(n.map((e) => [e.property, e]));
  for (let e of t) r.set(e.property, e);
  return e.flatMap((e) => {
    let t = r.get(e.property);
    return t == null ? [] : [t];
  });
}
function ui(e) {
  return [e.anchor, ...(e.additionalAnchors ?? [])].flatMap((e) => {
    if (e.kind !== `element` && e.kind !== `virtual`) return [];
    let t = ee(e.elementName),
      n = _e(e.elementMetadata);
    return t == null && (n == null || Object.keys(n).length === 0)
      ? []
      : [{ elementName: t, elementMetadata: n }];
  });
}
function di() {
  return (di = e(() => {
    Ue();
  }))();
}
function fi(e, t, n) {
  let r = e.parentElement;
  if (r == null) return;
  let i = () => {
      e.isConnected &&
        r.clientHeight !== 0 &&
        r.clientWidth !== 0 &&
        ((n == null
          ? r.scrollHeight - r.clientHeight - r.scrollTop
          : n.getBoundingClientRect().bottom -
            r.getBoundingClientRect().bottom) <= 1
          ? (o(), t(`complete`))
          : t(`required`));
    },
    a = new (e.ownerDocument.defaultView?.ResizeObserver ?? ResizeObserver)(i),
    o = () => {
      (a.disconnect(), r.removeEventListener(`scroll`, i));
    };
  return (
    r.addEventListener(`scroll`, i, { passive: !0 }),
    a.observe(r),
    a.observe(n ?? e),
    i(),
    o
  );
}
function pi(e) {
  let t = (0, yi.c)(9),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ metadataGroups: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n ? (i = t[4]) : ((i = JSON.stringify(n)), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== n || t[6] !== r || t[7] !== i
      ? ((a = (0, Z.jsx)(mi, { metadataGroups: n, ...r }, i)),
        (t[5] = n),
        (t[6] = r),
        (t[7] = i),
        (t[8] = a))
      : (a = t[8]),
    a
  );
}
function mi(e) {
  let t = (0, yi.c)(91),
    {
      isSurfaceOverflowing: n,
      isVisible: i,
      maxHeight: a,
      metadataGroups: s,
      onExpandedSizeChange: c,
      onScrollReviewStateChange: l,
      onToggle: u,
      scrollReviewState: d,
      tooltipPortalContainer: f,
      viewportRef: m,
      windowWidth: h,
    } = e,
    g = ae(),
    _ = (0, bi.useId)(),
    v = r(),
    y = (0, bi.useRef)(null),
    b = (0, bi.useRef)(null),
    x = (0, bi.useRef)(null),
    S = (0, bi.useRef)(!1),
    C = a == null ? void 0 : Math.min(wi, Math.max(Ci, a)),
    [w, T] = (0, bi.useState)(),
    [D, O] = (0, bi.useState)(!1),
    A;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = { isCollapsed: !1, toggleSource: null }), (t[0] = A))
    : (A = t[0]);
  let [j, M] = (0, bi.useState)(A),
    { isCollapsed: N, toggleSource: P } = j,
    F = s.reduce(hi, 0) >= 3,
    ee = F && (N || (d === `complete` && !n && !D)),
    I;
  t[1] !== N || t[2] !== c || t[3] !== C || t[4] !== m
    ? ((I = () => {
        if (N) return;
        let e = y.current,
          t = b.current,
          n = m.current;
        if (e == null || t == null || n == null) return;
        let r,
          i = () => {
            O(C != null && n.scrollHeight > n.clientHeight + 1);
            let i = C == null ? t.offsetHeight : Math.min(t.offsetHeight, C);
            if (i > 0) {
              let t = {
                width:
                  C == null
                    ? Math.ceil(e.getBoundingClientRect().width)
                    : e.offsetWidth,
                height: i + e.offsetHeight - e.clientHeight,
              };
              (t.width !== r?.width || t.height !== r?.height) &&
                ((r = t), T(t.height), c?.(t));
            }
          };
        i();
        let a = new (t.ownerDocument.defaultView?.ResizeObserver ??
          ResizeObserver)(i);
        return (a.observe(t), C != null && a.observe(n), () => a.disconnect());
      }),
      (t[1] = N),
      (t[2] = c),
      (t[3] = C),
      (t[4] = m),
      (t[5] = I))
    : (I = t[5]);
  let te;
  (t[6] !== N ||
  t[7] !== n ||
  t[8] !== c ||
  t[9] !== C ||
  t[10] !== m ||
  t[11] !== h
    ? ((te = [N, n, c, C, m, h]),
      (t[6] = N),
      (t[7] = n),
      (t[8] = c),
      (t[9] = C),
      (t[10] = m),
      (t[11] = h),
      (t[12] = te))
    : (te = t[12]),
    (0, bi.useLayoutEffect)(I, te));
  let ne = (0, bi.useEffectEvent)(l),
    L;
  t[13] !== N || t[14] !== i || t[15] !== ne || t[16] !== d
    ? ((L = () => {
        let e = b.current,
          t = x.current;
        if (i && !N && d !== `complete` && e != null && t != null)
          return fi(e, ne, t);
      }),
      (t[13] = N),
      (t[14] = i),
      (t[15] = ne),
      (t[16] = d),
      (t[17] = L))
    : (L = t[17]);
  let re;
  (t[18] !== N || t[19] !== i || t[20] !== d
    ? ((re = [N, i, d]), (t[18] = N), (t[19] = i), (t[20] = d), (t[21] = re))
    : (re = t[21]),
    (0, bi.useEffect)(L, re));
  let R;
  t[22] !== N || t[23] !== u || t[24] !== m
    ? ((R = (e, t) => {
        if (N === e) return !1;
        let n = m.current;
        return (
          e && n != null && (n.scrollTop = 0),
          M({ isCollapsed: e, toggleSource: t }),
          u(),
          !0
        );
      }),
      (t[22] = N),
      (t[23] = u),
      (t[24] = m),
      (t[25] = R))
    : (R = t[25]);
  let ie = R,
    oe;
  t[26] !== ee || t[27] !== ie
    ? ((oe = (e) => ee && ie(e, `pointer`)),
      (t[26] = ee),
      (t[27] = ie),
      (t[28] = oe))
    : (oe = t[28]);
  let ce = (0, bi.useEffectEvent)(oe),
    B;
  t[29] !== F || t[30] !== ce
    ? ((B = () => {
        let e = y.current;
        if (!F || e == null) return;
        let t = null,
          n = !1,
          r = new ln(),
          i = (e) => {
            if (
              !(
                e.ctrlKey ||
                e.shiftKey ||
                Math.abs(e.deltaY) <= Math.abs(e.deltaX)
              )
            ) {
              if (!r.isContinuation(e)) {
                if (!ce(e.deltaY < 0)) return;
                r.begin(e, Si);
              }
              (e.preventDefault(), e.stopPropagation());
            }
          },
          a = (e) => {
            ((t = e.touches.length === 1 ? (e.touches[0] ?? null) : null),
              (n = !1));
          },
          o = (e) => {
            let r = e.touches[0];
            if (
              t == null ||
              e.touches.length !== 1 ||
              r == null ||
              r.identifier !== t.identifier
            ) {
              t = null;
              return;
            }
            if (!n) {
              let e = r.clientX - t.clientX,
                i = r.clientY - t.clientY;
              if (Math.abs(i) < xi || Math.abs(i) <= Math.abs(e) || !ce(i > 0))
                return;
              ((n = !0), (S.current = !0));
            }
            (e.preventDefault(), e.stopPropagation());
          },
          s = () => {
            t = null;
          };
        return (
          e.addEventListener(`wheel`, i, { passive: !1 }),
          e.addEventListener(`touchstart`, a, { passive: !0 }),
          e.addEventListener(`touchmove`, o, { passive: !1 }),
          e.addEventListener(`touchend`, s),
          e.addEventListener(`touchcancel`, s),
          () => {
            (e.removeEventListener(`wheel`, i),
              e.removeEventListener(`touchstart`, a),
              e.removeEventListener(`touchmove`, o),
              e.removeEventListener(`touchend`, s),
              e.removeEventListener(`touchcancel`, s));
          }
        );
      }),
      (t[29] = F),
      (t[30] = ce),
      (t[31] = B))
    : (B = t[31]);
  let le;
  (t[32] === F ? (le = t[33]) : ((le = [F]), (t[32] = F), (t[33] = le)),
    (0, bi.useEffect)(B, le));
  let ue = ee && `touch-pan-x touch-pinch-zoom`,
    de;
  t[34] === ue
    ? (de = t[35])
    : ((de = p(`relative overflow-clip bg-surface-secondary select-none`, ue)),
      (t[34] = ue),
      (t[35] = de));
  let fe;
  t[36] !== w || t[37] !== N || t[38] !== P
    ? ((fe = P == null ? {} : { height: N ? 50 : (w ?? `auto`) }),
      (t[36] = w),
      (t[37] = N),
      (t[38] = P),
      (t[39] = fe))
    : (fe = t[39]);
  let pe, me;
  t[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((pe = (e) => {
        S.current &&
          e.detail > 0 &&
          ((S.current = !1), e.preventDefault(), e.stopPropagation());
      }),
      (me = () => {
        S.current = !1;
      }),
      (t[40] = pe),
      (t[41] = me))
    : ((pe = t[40]), (me = t[41]));
  let ge = P == null ? `auto` : (w ?? `auto`),
    _e;
  t[42] === ge
    ? (_e = t[43])
    : ((_e = { height: ge }), (t[42] = ge), (t[43] = _e));
  let V;
  t[44] !== v || t[45] !== P
    ? ((V = v || P !== `pointer` ? { duration: 0 } : o),
      (t[44] = v),
      (t[45] = P),
      (t[46] = V))
    : (V = t[46]);
  let ve;
  t[47] !== N || t[48] !== P || t[49] !== C
    ? ((ve = p(
        C == null
          ? `contents`
          : [P != null && `h-full`, N ? `overflow-hidden` : `overflow-y-auto`],
      )),
      (t[47] = N),
      (t[48] = P),
      (t[49] = C),
      (t[50] = ve))
    : (ve = t[50]);
  let ye;
  t[51] === g
    ? (ye = t[52])
    : ((ye = g.formatMessage({
        id: `annotationCommentEditor.metadata.label`,
        defaultMessage: `Annotation metadata`,
        description: `Accessible label for the read-only metadata included with the selected browser element's annotation`,
      })),
      (t[51] = g),
      (t[52] = ye));
  let be;
  t[53] === C
    ? (be = t[54])
    : ((be = C == null ? void 0 : { maxHeight: C }), (t[53] = C), (t[54] = be));
  let xe;
  t[55] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((xe = (0, Z.jsx)(k, {
        id: `annotationCommentEditor.metadata.sourceTooltip`,
        defaultMessage: `This metadata is provided by the webpage and included with your annotation`,
        description: `Tooltip on the tag icon explaining where an annotation's extra metadata comes from and that it is included when the annotation is submitted`,
      })),
      (t[55] = xe))
    : (xe = t[55]);
  let Se;
  t[56] === g
    ? (Se = t[57])
    : ((Se = g.formatMessage({
        id: `annotationCommentEditor.metadata.sourceLabel`,
        defaultMessage: `About annotation metadata`,
        description: `Accessible label for the tag icon that shows a tooltip about the source of an annotation's metadata`,
      })),
      (t[56] = g),
      (t[57] = Se));
  let H;
  t[58] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, Z.jsx)(se, {})), (t[58] = H))
    : (H = t[58]);
  let Ce;
  t[59] === Se
    ? (Ce = t[60])
    : ((Ce = (0, Z.jsx)(E, {
        className: `relative z-10 mt-0.5 shrink-0`,
        "aria-label": Se,
        color: `ghostTertiary`,
        size: `inline`,
        children: H,
      })),
      (t[59] = Se),
      (t[60] = Ce));
  let we;
  t[61] !== Ce || t[62] !== f
    ? ((we = (0, Z.jsx)(he, {
        align: `start`,
        cloneCustomTrigger: !0,
        portalContainer: f,
        side: `top`,
        tooltipContent: xe,
        children: Ce,
      })),
      (t[61] = Ce),
      (t[62] = f),
      (t[63] = we))
    : (we = t[63]);
  let Te;
  t[64] !== s || t[65] !== _
    ? ((Te = (0, Z.jsx)(gi, { id: _, ref: x, metadataGroups: s })),
      (t[64] = s),
      (t[65] = _),
      (t[66] = Te))
    : (Te = t[66]);
  let Ee;
  t[67] !== F || t[68] !== N || t[69] !== _ || t[70] !== d || t[71] !== ie
    ? ((Ee = F
        ? (0, Z.jsxs)(E, {
            className: p(`text-xs`, N ? `absolute inset-0` : `mt-3`),
            "aria-controls": _,
            "aria-expanded": !N,
            "data-browser-sidebar-design-drag-handle": N ? `` : void 0,
            color: `ghostTertiary`,
            disabled: !N && d !== `complete`,
            focusRing: N ? `inset` : `default`,
            size: `inline`,
            onClick: (e) => {
              ie(!N, e.detail === 0 ? `keyboard` : `pointer`);
            },
            children: [
              (0, Z.jsx)(`span`, {
                className: N ? `sr-only` : void 0,
                children: N
                  ? (0, Z.jsx)(k, {
                      id: `annotationCommentEditor.metadata.showMore`,
                      defaultMessage: `Show more`,
                      description: `Button label for expanding the annotation metadata list to show all fields`,
                    })
                  : (0, Z.jsx)(k, {
                      id: `annotationCommentEditor.metadata.showLess`,
                      defaultMessage: `Show less`,
                      description: `Button label for collapsing the annotation metadata list to a compact preview`,
                    }),
              }),
              N ? null : (0, Z.jsx)(Ie, { className: `rotate-180` }),
            ],
          })
        : null),
      (t[67] = F),
      (t[68] = N),
      (t[69] = _),
      (t[70] = d),
      (t[71] = ie),
      (t[72] = Ee))
    : (Ee = t[72]);
  let De;
  t[73] !== Te || t[74] !== Ee
    ? ((De = (0, Z.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 flex-col items-start`,
        children: [Te, Ee],
      })),
      (t[73] = Te),
      (t[74] = Ee),
      (t[75] = De))
    : (De = t[75]);
  let Oe;
  t[76] !== we || t[77] !== De
    ? ((Oe = (0, Z.jsxs)(`div`, {
        ref: b,
        className: `relative flex items-start gap-3 px-4 py-2.5`,
        children: [we, De],
      })),
      (t[76] = we),
      (t[77] = De),
      (t[78] = Oe))
    : (Oe = t[78]);
  let ke;
  t[79] !== ve || t[80] !== ye || t[81] !== be || t[82] !== Oe || t[83] !== m
    ? ((ke = (0, Z.jsx)(`div`, {
        ref: m,
        className: ve,
        role: `region`,
        "aria-label": ye,
        style: be,
        children: Oe,
      })),
      (t[79] = ve),
      (t[80] = ye),
      (t[81] = be),
      (t[82] = Oe),
      (t[83] = m),
      (t[84] = ke))
    : (ke = t[84]);
  let Ae;
  return (
    t[85] !== de || t[86] !== fe || t[87] !== _e || t[88] !== V || t[89] !== ke
      ? ((Ae = (0, Z.jsx)(z.section, {
          ref: y,
          className: de,
          animate: fe,
          "data-browser-comment-metadata": !0,
          initial: !1,
          onClickCapture: pe,
          onPointerDownCapture: me,
          style: _e,
          transition: V,
          children: ke,
        })),
        (t[85] = de),
        (t[86] = fe),
        (t[87] = _e),
        (t[88] = V),
        (t[89] = ke),
        (t[90] = Ae))
      : (Ae = t[90]),
    Ae
  );
}
function hi(e, t) {
  let { elementName: n, elementMetadata: r } = t;
  return e + (n == null ? 0 : 1) + (r == null ? 0 : Object.keys(r).length);
}
function gi(e) {
  let t = (0, yi.c)(6),
    { id: n, ref: r, metadataGroups: i } = e,
    a;
  t[0] === i ? (a = t[1]) : ((a = i.map(_i)), (t[0] = i), (t[1] = a));
  let o;
  return (
    t[2] !== n || t[3] !== r || t[4] !== a
      ? ((o = (0, Z.jsx)(`div`, {
          id: n,
          ref: r,
          className: `flex w-full min-w-0 flex-col gap-2`,
          children: a,
        })),
        (t[2] = n),
        (t[3] = r),
        (t[4] = a),
        (t[5] = o))
      : (o = t[5]),
    o
  );
}
function _i(e, t) {
  let { elementName: n, elementMetadata: r } = e;
  return (0, Z.jsxs)(
    `div`,
    {
      className: `flex min-w-0 flex-col gap-2 text-sm leading-5`,
      children: [
        n == null
          ? null
          : (0, Z.jsx)(`h3`, {
              className: `min-w-0 font-medium wrap-anywhere whitespace-pre-wrap text-default`,
              children: (0, Z.jsx)(`bdi`, {
                className: `select-text`,
                "data-browser-sidebar-design-no-drag": !0,
                children: n,
              }),
            }),
        r != null && Object.keys(r).length > 0
          ? (0, Z.jsx)(`dl`, {
              className: `grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-2`,
              children: Object.entries(r).map(vi),
            })
          : null,
      ],
    },
    t,
  );
}
function vi(e) {
  let [t, n] = e;
  return (0, Z.jsxs)(
    `div`,
    {
      className: `contents`,
      children: [
        (0, Z.jsx)(`dt`, {
          className: `max-w-28 min-w-0 wrap-anywhere whitespace-pre-wrap text-secondary`,
          children: (0, Z.jsx)(`bdi`, {
            className: `select-text`,
            "data-browser-sidebar-design-no-drag": !0,
            children: t,
          }),
        }),
        (0, Z.jsx)(`dd`, {
          className: `min-w-0 font-medium wrap-anywhere whitespace-pre-wrap text-default`,
          children: (0, Z.jsx)(`bdi`, {
            className: `select-text`,
            "data-browser-sidebar-design-no-drag": !0,
            children: n === `` ? JSON.stringify(n) : String(n),
          }),
        }),
      ],
    },
    t,
  );
}
var yi, bi, Z, xi, Si, Ci, wi;
function Ti() {
  return (Ti = e(() => {
    ((yi = ze()),
      B(),
      Ge(),
      (bi = Se()),
      M(),
      P(),
      We(),
      I(),
      Xe(),
      h(),
      cn(),
      (Z = H()),
      (xi = 8),
      (Si = 400),
      (Ci = 68),
      (wi = 240));
  }))();
}
function Ei(e) {
  let t = (0, Di.c)(35),
    n,
    r,
    i,
    a,
    o,
    s,
    c,
    l;
  t[0] === e
    ? ((n = t[1]),
      (r = t[2]),
      (i = t[3]),
      (a = t[4]),
      (o = t[5]),
      (s = t[6]),
      (c = t[7]),
      (l = t[8]))
    : (({
        bodyRef: r,
        bodyHeight: n,
        children: i,
        metadataHeader: a,
        viewportRef: c,
        viewportMaxHeight: s,
        viewportTransform: l,
        ...o
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l));
  let u =
      s == null ? `overflow-visible` : `pointer-events-auto overflow-y-auto`,
    d;
  t[9] === u
    ? (d = t[10])
    : ((d = p(`w-fit max-w-full shrink-0`, u)), (t[9] = u), (t[10] = d));
  let f;
  t[11] !== s || t[12] !== l
    ? ((f = { maxHeight: s, transform: l }),
      (t[11] = s),
      (t[12] = l),
      (t[13] = f))
    : (f = t[13]);
  let m;
  t[14] === a
    ? (m = t[15])
    : ((m =
        a == null
          ? null
          : (0, Oi.jsx)(`div`, {
              className: `pointer-events-none absolute inset-0 bg-surface-secondary`,
              "aria-hidden": !0,
            })),
      (t[14] = a),
      (t[15] = m));
  let h = a != null && `overflow-hidden rounded-[inherit] bg-inherit shadow-md`,
    g;
  t[16] === h
    ? (g = t[17])
    : ((g = p(`relative`, h)), (t[16] = h), (t[17] = g));
  let _;
  t[18] === n ? (_ = t[19]) : ((_ = { height: n }), (t[18] = n), (t[19] = _));
  let v;
  t[20] !== r || t[21] !== i || t[22] !== g || t[23] !== _
    ? ((v = (0, Oi.jsx)(`div`, {
        ref: r,
        className: g,
        style: _,
        children: i,
      })),
      (t[20] = r),
      (t[21] = i),
      (t[22] = g),
      (t[23] = _),
      (t[24] = v))
    : (v = t[24]);
  let y;
  t[25] !== a || t[26] !== o || t[27] !== m || t[28] !== v
    ? ((y = (0, Oi.jsxs)(Ht, { ...o, children: [m, a, v] })),
      (t[25] = a),
      (t[26] = o),
      (t[27] = m),
      (t[28] = v),
      (t[29] = y))
    : (y = t[29]);
  let b;
  return (
    t[30] !== d || t[31] !== f || t[32] !== y || t[33] !== c
      ? ((b = (0, Oi.jsx)(`div`, {
          ref: c,
          className: d,
          "data-browser-comment-editor-surface": !0,
          style: f,
          children: y,
        })),
        (t[30] = d),
        (t[31] = f),
        (t[32] = y),
        (t[33] = c),
        (t[34] = b))
      : (b = t[34]),
    b
  );
}
var Di, Oi;
function ki() {
  return (ki = e(() => {
    ((Di = ze()), B(), It(), (Oi = H()));
  }))();
}
var Ai, ji;
function Mi() {
  return (Mi = e(() => {
    ((Ai = `_SizingText_iroz8_1`), (ji = { SizingText: Ai }));
  }))();
}
function Ni(e) {
  let t = (0, Pi.c)(24),
    {
      composerController: n,
      handoff: r,
      isRevealing: i,
      isVisible: a,
      scrollReviewState: o,
      onScrollReviewStateChange: s,
      ...c
    } = e,
    l = (0, Fi.useEffectEvent)(s),
    u;
  t[0] !== n || t[1] !== i || t[2] !== a || t[3] !== l || t[4] !== o
    ? ((u = () => {
        if (a && !i && o !== `complete`) return fi(n.view.dom, l);
      }),
      (t[0] = n),
      (t[1] = i),
      (t[2] = a),
      (t[3] = l),
      (t[4] = o),
      (t[5] = u))
    : (u = t[5]);
  let d;
  if (
    (t[6] !== n || t[7] !== i || t[8] !== a || t[9] !== o
      ? ((d = [n, i, a, o]),
        (t[6] = n),
        (t[7] = i),
        (t[8] = a),
        (t[9] = o),
        (t[10] = d))
      : (d = t[10]),
    (0, Fi.useEffect)(u, d),
    r == null)
  )
    return (0, Ii.jsx)(yt, { ...c, composerController: n });
  let f, m;
  t[11] === i
    ? ((f = t[12]), (m = t[13]))
    : ((f = (e) => {
        i && (e.preventDefault(), e.stopPropagation());
      }),
      (m = (e) => {
        i &&
          (e.key === `Enter` || e.key === ` `) &&
          (e.preventDefault(), e.stopPropagation());
      }),
      (t[11] = i),
      (t[12] = f),
      (t[13] = m));
  let h = i
      ? (0, Ii.jsx)(`div`, {
          className: p(`invisible col-start-1 row-start-1`, c.className),
          "aria-hidden": !0,
          inert: !0,
          children: (0, Ii.jsx)(`div`, {
            ref: (e) => {
              if (e != null) {
                e.replaceChildren(
                  Ve.fromSchema(
                    r.originalDocument.type.schema,
                  ).serializeFragment(r.originalDocument.content, {
                    document: e.ownerDocument,
                  }),
                );
                for (let t of e.querySelectorAll(`p:empty`))
                  t.appendChild(e.ownerDocument.createElement(`br`));
              }
            },
            className: p(`ProseMirror`, ji.SizingText),
          }),
        })
      : null,
    g = c.ariaLabel ?? c.placeholder,
    _ = i ? `` : c.placeholder,
    v;
  t[14] !== n || t[15] !== c || t[16] !== g || t[17] !== _
    ? ((v = (0, Ii.jsx)(`div`, {
        className: `col-start-1 row-start-1 min-w-0`,
        children: (0, Ii.jsx)(yt, {
          ...c,
          composerController: n,
          ariaLabel: g,
          placeholder: _,
        }),
      })),
      (t[14] = n),
      (t[15] = c),
      (t[16] = g),
      (t[17] = _),
      (t[18] = v))
    : (v = t[18]);
  let y;
  return (
    t[19] !== f || t[20] !== m || t[21] !== h || t[22] !== v
      ? ((y = (0, Ii.jsxs)(`div`, {
          className: `grid min-w-0 grid-cols-1`,
          onClickCapture: f,
          onKeyDownCapture: m,
          children: [h, v],
        })),
        (t[19] = f),
        (t[20] = m),
        (t[21] = h),
        (t[22] = v),
        (t[23] = y))
      : (y = t[23]),
    y
  );
}
var Pi, Fi, Ii;
function Li() {
  return (Li = e(() => {
    ((Pi = ze()), B(), ye(), (Fi = Se()), ct(), Mi(), (Ii = H()));
  }))();
}
function Ri(e, t) {
  let n = e.state.doc,
    r = n.content.size - 1,
    i = [];
  (n.descendants((e, t) => {
    if (e.text != null)
      for (let { index: n, segment: r } of Ui?.segment(e.text) ?? [
        { index: 0, segment: e.text },
      ])
        i.push(t + n + r.length);
    else e.isInline && i.push(t + e.nodeSize);
  }),
    i.at(-1) !== r && i.push(r));
  let a = Math.min((i.length / Vi) * 1e3, 1450),
    o = (0, zi.default)(i, 4).map((e) => e[e.length - 1]),
    s = (t) => {
      let i = e.state.tr,
        a = i.doc.content.size - 1;
      (i.replaceRange(a, a, n.slice(a, t)),
        i.setSelection(d.atEnd(i.doc)),
        i.setMeta(`addToHistory`, !1),
        t === r && i.setMeta(Hi, `ready`),
        e.dispatch(i));
    },
    c = new re({
      key: Hi,
      state: {
        init: () => `pending`,
        apply: (e, t) => {
          let n = e.getMeta(Hi);
          return n === `revealing` ? `revealing` : n === `ready` ? `ready` : t;
        },
      },
      props: {
        editable: (e) => Hi.getState(e) === `ready`,
        attributes: (e) => ({
          tabindex: `0`,
          "aria-readonly": Hi.getState(e) === `ready` ? `false` : `true`,
        }),
      },
      view: () => {
        let e = null,
          n = () => {
            (e?.(), (e = null));
          };
        return {
          update: (i, c) => {
            let l = Hi.getState(i.state);
            if (l !== Hi.getState(c)) {
              if (l === `revealing`) {
                let t = i.dom.ownerDocument.defaultView;
                if (t == null) {
                  s(r);
                  return;
                }
                let n = t.performance.now(),
                  c = 0,
                  l = (r) => {
                    if (e == null) return;
                    let i = Bi + (c / Math.max(1, o.length - 1)) ** 0.8 * a;
                    (r - n >= i && (s(o[c]), (c += 1)),
                      e != null && (u = t.requestAnimationFrame(l)));
                  },
                  u = t.requestAnimationFrame(l);
                e = () => t.cancelAnimationFrame(u);
              } else l === `ready` && (n(), t());
            }
          },
          destroy: n,
        };
      },
    });
  return (
    e.updateState(
      m.create({ schema: e.state.schema, plugins: [...e.state.plugins, c] }),
    ),
    {
      originalDocument: n,
      isComplete: () => Hi.getState(e.state) === `ready`,
      start: () => {
        Hi.getState(e.state) === `pending` &&
          e.dispatch(e.state.tr.setMeta(Hi, `revealing`));
      },
      finish: () => {
        !e.isDestroyed && Hi.getState(e.state) !== `ready` && s(r);
      },
    }
  );
}
var zi, Bi, Vi, Hi, Ui;
function Wi() {
  return (Wi = e(() => {
    ((zi = t(V(), 1)),
      de(),
      (Bi = 50),
      (Vi = 150),
      (Hi = new Je(`page-comment-handoff`)),
      (Ui = mt(`grapheme`)));
  }))();
}
function Gi(e) {
  let t = (0, Ki.c)(10),
    { originalText: n, isRevealing: r, tooltipPortalContainer: i } = e,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, qi.jsx)(`p`, {
        children: (0, qi.jsx)(k, {
          id: `browserSidebarCommentOverlay.pagePromptExplanation`,
          defaultMessage: `The webpage suggested the following prompt. ChatGPT will receive only the text you submit.`,
          description: `Explanation above the original webpage-provided suggestion in an annotation tooltip, clarifying that the user controls the submitted prompt even after editing the suggestion`,
        }),
      })),
      (t[0] = a))
    : (a = t[0]);
  let o;
  t[1] === n
    ? (o = t[2])
    : ((o = (0, qi.jsxs)(`div`, {
        className: `flex flex-col gap-2 p-3`,
        children: [
          a,
          (0, qi.jsx)(`blockquote`, {
            className: `border-s-2 border-border ps-3 break-words whitespace-pre-wrap text-secondary`,
            children: n,
          }),
        ],
      })),
      (t[1] = n),
      (t[2] = o));
  let s;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, qi.jsx)(_, {})), (t[3] = s))
    : (s = t[3]);
  let c;
  t[4] === r
    ? (c = t[5])
    : ((c = (0, qi.jsxs)(E, {
        className: `max-w-full`,
        color: `ghostTertiary`,
        size: `compact`,
        type: `button`,
        children: [
          s,
          (0, qi.jsx)(`span`, {
            className: `truncate`,
            children: r
              ? (0, qi.jsx)(k, {
                  id: `browserSidebarCommentOverlay.fromThisPageInProgress`,
                  defaultMessage: `From the webpage…`,
                  description: `Visible footer attribution while a webpage-provided annotation prompt is being inserted; the ellipsis indicates that the handoff is still in progress`,
                })
              : (0, qi.jsx)(k, {
                  id: `browserSidebarCommentOverlay.fromThisPage`,
                  defaultMessage: `From the webpage`,
                  description: `Footer attribution for a draft or saved annotation whose initial text was supplied by the webpage; its tooltip shows the original page-provided text even after the user edits the annotation`,
                }),
          }),
        ],
      })),
      (t[4] = r),
      (t[5] = c));
  let l;
  return (
    t[6] !== o || t[7] !== c || t[8] !== i
      ? ((l = (0, qi.jsx)(`div`, {
          className: `min-w-0`,
          children: (0, qi.jsx)(he, {
            cloneCustomTrigger: !0,
            align: `end`,
            closeOnTriggerBlur: !1,
            color: `default`,
            delayOpen: !0,
            disablePadding: !0,
            portalContainer: i,
            selectable: !0,
            side: `left`,
            sideOffset: 16,
            tooltipClassName: `overflow-y-auto`,
            tooltipMaxWidth: `min(20rem, var(--radix-tooltip-content-available-width, 100vw), calc(100vw - 16px))`,
            tooltipContent: o,
            children: c,
          }),
        })),
        (t[6] = o),
        (t[7] = c),
        (t[8] = i),
        (t[9] = l))
      : (l = t[9]),
    l
  );
}
var Ki, qi;
function Ji() {
  return (Ji = e(() => {
    ((Ki = ze()), M(), P(), We(), I(), (qi = H()));
  }))();
}
var Yi, Xi, Zi;
function Qi() {
  return (Qi = e(() => {
    ((Yi = `_DesignEditorEntry_1qftj_1`),
      (Xi = `_designEditorEntry_1qftj_51`),
      (Zi = { DesignEditorEntry: Yi, designEditorEntry: Xi }));
  }))();
}
function $i(e) {
  let t = (0, Sa.c)(49),
    {
      enableRichText: n,
      enableSuggestions: r,
      dictationProductSurface: i,
      autoFocus: a,
      allowImageAttachments: o,
      allowDirectSubmit: s,
      allowDirectSubmitOnEdit: c,
      allowEmptySubmit: l,
      defaultCreateSubmitMode: u,
      createSubmitButtonSize: d,
      defaultDesignEditorOpen: f,
      isVisible: p,
      defaultExpandedSpacingGroups: m,
      inputAriaLabel: h,
      placeholder: g,
      session: _,
      browserTabId: v,
      annotationSelectionAnchors: y,
      showAdjustEntry: b,
      windowHeight: x,
      windowWidth: S,
      maxSurfaceHeight: C,
      maxSurfaceWidth: w,
      metadataAnchor: T,
      reservedTrayHeight: E,
      keyboardEventTarget: D,
      onSubmit: O,
      onDirectSubmit: k,
      onDesignChangeDelete: A,
      onDesignChangeUpdate: j,
      onDesignScrubPropertyChange: M,
      onAnnotationSelectionHoverChange: N,
      onAnnotationSelectionRemove: P,
      onTweaksEditorOpenChange: F,
      onDelete: ee,
      onCancel: I,
      onEscape: te,
      onMounted: ne,
      onBodyChange: L,
      onAttachmentPreviewOpenChange: re,
      onDictationBusyChange: R,
      onLightDismissibilityChange: ie,
      onRepositionInteractionChange: ae,
    } = e,
    oe = n !== void 0 && n,
    z = r === void 0 || r,
    se = a === void 0 || a,
    ce = o === void 0 || o,
    B = s === void 0 || s,
    le = c !== void 0 && c,
    ue = l !== void 0 && l,
    de = u === void 0 ? `saved` : u,
    fe = d === void 0 ? `composer` : d,
    pe = f !== void 0 && f,
    me = p === void 0 || p,
    he = b === void 0 || b;
  if (_.surfaceMode === `preview`) {
    let e;
    return (
      t[0] !== ne || t[1] !== _ || t[2] !== he || t[3] !== x
        ? ((e = (0, $.jsx)(ea, {
            session: _,
            showAdjustEntry: he,
            windowHeight: x,
            onMounted: ne,
          })),
          (t[0] = ne),
          (t[1] = _),
          (t[2] = he),
          (t[3] = x),
          (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  let ge;
  return (
    t[5] !== B ||
    t[6] !== le ||
    t[7] !== ue ||
    t[8] !== ce ||
    t[9] !== y ||
    t[10] !== se ||
    t[11] !== v ||
    t[12] !== fe ||
    t[13] !== de ||
    t[14] !== pe ||
    t[15] !== m ||
    t[16] !== i ||
    t[17] !== oe ||
    t[18] !== z ||
    t[19] !== h ||
    t[20] !== me ||
    t[21] !== D ||
    t[22] !== C ||
    t[23] !== w ||
    t[24] !== T ||
    t[25] !== N ||
    t[26] !== P ||
    t[27] !== re ||
    t[28] !== L ||
    t[29] !== I ||
    t[30] !== ee ||
    t[31] !== A ||
    t[32] !== j ||
    t[33] !== M ||
    t[34] !== R ||
    t[35] !== k ||
    t[36] !== te ||
    t[37] !== ie ||
    t[38] !== ne ||
    t[39] !== ae ||
    t[40] !== O ||
    t[41] !== F ||
    t[42] !== g ||
    t[43] !== E ||
    t[44] !== _ ||
    t[45] !== he ||
    t[46] !== x ||
    t[47] !== S
      ? ((ge = (0, $.jsx)(
          ta,
          {
            enableRichText: oe,
            enableSuggestions: z,
            dictationProductSurface: i,
            autoFocus: se,
            session: _,
            isVisible: me,
            browserTabId: v,
            annotationSelectionAnchors: y,
            defaultDesignEditorOpen: pe,
            defaultExpandedSpacingGroups: m,
            showAdjustEntry: he,
            windowHeight: x,
            windowWidth: S,
            maxSurfaceHeight: C,
            maxSurfaceWidth: w,
            metadataAnchor: T,
            reservedTrayHeight: E,
            keyboardEventTarget: D,
            onSubmit: O,
            onDirectSubmit: k,
            onDesignChangeDelete: A,
            onDesignChangeUpdate: j,
            onDesignScrubPropertyChange: M,
            onAnnotationSelectionHoverChange: N,
            onAnnotationSelectionRemove: P,
            onTweaksEditorOpenChange: F,
            onDelete: ee,
            onCancel: I,
            onEscape: te,
            onMounted: ne,
            onBodyChange: L,
            onAttachmentPreviewOpenChange: re,
            onDictationBusyChange: R,
            onLightDismissibilityChange: ie,
            onRepositionInteractionChange: ae,
            allowImageAttachments: ce,
            allowDirectSubmit: B,
            allowDirectSubmitOnEdit: le,
            allowEmptySubmit: ue,
            defaultCreateSubmitMode: de,
            createSubmitButtonSize: fe,
            inputAriaLabel: h,
            placeholder: g,
          },
          _.sessionId,
        )),
        (t[5] = B),
        (t[6] = le),
        (t[7] = ue),
        (t[8] = ce),
        (t[9] = y),
        (t[10] = se),
        (t[11] = v),
        (t[12] = fe),
        (t[13] = de),
        (t[14] = pe),
        (t[15] = m),
        (t[16] = i),
        (t[17] = oe),
        (t[18] = z),
        (t[19] = h),
        (t[20] = me),
        (t[21] = D),
        (t[22] = C),
        (t[23] = w),
        (t[24] = T),
        (t[25] = N),
        (t[26] = P),
        (t[27] = re),
        (t[28] = L),
        (t[29] = I),
        (t[30] = ee),
        (t[31] = A),
        (t[32] = j),
        (t[33] = M),
        (t[34] = R),
        (t[35] = k),
        (t[36] = te),
        (t[37] = ie),
        (t[38] = ne),
        (t[39] = ae),
        (t[40] = O),
        (t[41] = F),
        (t[42] = g),
        (t[43] = E),
        (t[44] = _),
        (t[45] = he),
        (t[46] = x),
        (t[47] = S),
        (t[48] = ge))
      : (ge = t[48]),
    ge
  );
}
function ea(e) {
  let t = (0, Sa.c)(34),
    { session: n, showAdjustEntry: r, windowHeight: i, onMounted: a } = e,
    o = ae(),
    s = sa(n),
    c = r ? n.designChange : null,
    l = c != null,
    u =
      s.length > 0
        ? s
        : l
          ? o.formatMessage(
              {
                id: `browserSidebarCommentOverlay.previewTweaksCount`,
                defaultMessage: `{count, plural, one {# adjustment} other {# adjustments}}`,
                description: `Fallback preview text for a browser sidebar annotation that only includes design adjustments`,
              },
              { count: ua(c) },
            )
          : ``,
    d = /\r?\n/.test(u),
    f = (0, Q.useRef)(null),
    m = (0, Q.useRef)(null),
    h;
  (t[0] !== a || t[1] !== n.sessionId
    ? ((h = () => {
        let e = f.current;
        if (e == null) return;
        let t = e.getBoundingClientRect(),
          r = { width: Math.ceil(t.width), height: Math.ceil(t.height) },
          i = m.current;
        (i?.width !== r.width || i?.height !== r.height) &&
          ((m.current = r), a(n.sessionId, r));
      }),
      (t[0] = a),
      (t[1] = n.sessionId),
      (t[2] = h))
    : (h = t[2]),
    (0, Q.useLayoutEffect)(h, [a, u, n.sessionId, l, i]));
  let g = Xt,
    _;
  t[3] === n.previewAlignment
    ? (_ = t[4])
    : ((_ = p(`flex h-full w-full`, fa(n.previewAlignment))),
      (t[3] = n.previewAlignment),
      (t[4] = _));
  let v = d ? `items-start py-2` : `items-center`,
    y;
  t[5] === v ? (y = t[6]) : ((y = p(Oa, v)), (t[5] = v), (t[6] = y));
  let b;
  t[7] === i ? (b = t[8]) : ((b = { height: i }), (t[7] = i), (t[8] = b));
  let x = d ? `items-start` : `items-center`,
    S;
  t[9] === x
    ? (S = t[10])
    : ((S = p(`flex min-w-0 gap-2`, x)), (t[9] = x), (t[10] = S));
  let C;
  t[11] === l
    ? (C = t[12])
    : ((C = l
        ? (0, $.jsx)(`span`, {
            "aria-hidden": `true`,
            "data-testid": `annotation-comment-preview-tweak-icon`,
            className: `flex shrink-0 items-center justify-center pt-0.5 text-codex-description`,
            children: (0, $.jsx)(qt, { className: `icon-sm` }),
          })
        : null),
      (t[11] = l),
      (t[12] = C));
  let w = d
      ? `overflow-hidden whitespace-pre-wrap break-words`
      : `overflow-hidden text-ellipsis whitespace-nowrap`,
    T;
  t[13] === w ? (T = t[14]) : ((T = p(ka, w)), (t[13] = w), (t[14] = T));
  let E;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = { fontSize: `var(--codex-chat-font-size)` }), (t[15] = E))
    : (E = t[15]);
  let D = s.length > 0 ? da(s) : u,
    O;
  t[16] !== T || t[17] !== E || t[18] !== D
    ? ((O = (0, $.jsx)(`div`, { className: T, style: E, children: D })),
      (t[16] = T),
      (t[17] = E),
      (t[18] = D),
      (t[19] = O))
    : (O = t[19]);
  let k;
  t[20] !== C || t[21] !== O || t[22] !== S
    ? ((k = (0, $.jsxs)(`div`, { className: S, children: [C, O] })),
      (t[20] = C),
      (t[21] = O),
      (t[22] = S),
      (t[23] = k))
    : (k = t[23]);
  let A;
  t[24] !== k || t[25] !== y || t[26] !== b
    ? ((A = (0, $.jsx)(`div`, { ref: f, className: y, style: b, children: k })),
      (t[24] = k),
      (t[25] = y),
      (t[26] = b),
      (t[27] = A))
    : (A = t[27]);
  let j;
  t[28] !== A || t[29] !== _
    ? ((j = (0, $.jsx)(`div`, { className: _, children: A })),
      (t[28] = A),
      (t[29] = _),
      (t[30] = j))
    : (j = t[30]);
  let M;
  return (
    t[31] !== j || t[32] !== g
      ? ((M = (0, $.jsx)(`div`, {
          className: `pointer-events-none flex h-full w-full overflow-visible bg-transparent text-default`,
          style: g,
          children: j,
        })),
        (t[31] = j),
        (t[32] = g),
        (t[33] = M))
      : (M = t[33]),
    M
  );
}
function ta({
  enableRichText: e,
  enableSuggestions: t,
  dictationProductSurface: i,
  autoFocus: o,
  session: c,
  isVisible: u,
  browserTabId: d,
  annotationSelectionAnchors: f,
  windowHeight: m,
  windowWidth: h,
  maxSurfaceHeight: g,
  maxSurfaceWidth: _,
  metadataAnchor: v,
  reservedTrayHeight: y,
  defaultDesignEditorOpen: b = !1,
  defaultExpandedSpacingGroups: x,
  showAdjustEntry: S = !0,
  keyboardEventTarget: C,
  onSubmit: w,
  onDirectSubmit: D,
  onDesignChangeDelete: O,
  onDesignChangeUpdate: A,
  onDesignScrubPropertyChange: j,
  onAnnotationSelectionHoverChange: M,
  onAnnotationSelectionRemove: N,
  onTweaksEditorOpenChange: P,
  onDelete: ee,
  onCancel: I,
  onEscape: te,
  onMounted: ne,
  onBodyChange: L,
  onAttachmentPreviewOpenChange: re,
  onDictationBusyChange: R,
  onLightDismissibilityChange: ie,
  onRepositionInteractionChange: oe,
  allowImageAttachments: z = !0,
  allowDirectSubmit: se,
  allowDirectSubmitOnEdit: ce,
  allowEmptySubmit: B,
  defaultCreateSubmitMode: le,
  createSubmitButtonSize: de,
  inputAriaLabel: pe,
  placeholder: me,
}) {
  let _e = Ae(l),
    V = ae(),
    ve = r(),
    ye = fe(`2460218704`),
    xe = Ke(Te),
    Se = Ke(He),
    H = c.siteAnnotationFeaturesEnabled !== !1,
    Ce = sa(c),
    we = c.draftBody ?? Ce,
    Ee =
      H && d != null && c.pageInitialComment?.text.length
        ? c.pageInitialComment
        : void 0,
    [De, ke] = (0, Q.useState)(
      () => c.target.mode !== `create` || Ee?.shouldReveal !== !0 || ve,
    ),
    U = Ee != null && !De,
    W = c.target.mode === `create` && Ee != null,
    [Me, Ne] = (0, Q.useState)(() => (W ? `pending` : `complete`)),
    Pe = f != null && f.length > 1,
    Fe = S && !Pe,
    Ie = S ? la(c) : null,
    [{ commentEditor: G, pageCommentHandoff: Le }] = (0, Q.useState)(() => {
      let n = _t({ enableRichText: e, enableSuggestions: t });
      return U
        ? (n.setText(Ce),
          { commentEditor: n, pageCommentHandoff: Ri(n.view, () => ke(!0)) })
        : { commentEditor: n, pageCommentHandoff: null };
    }),
    ze = (0, Q.useCallback)(() => {
      G.view.isDestroyed || G.destroy();
    }, [G]);
  At(ze, G);
  let [Be, Ve] = (0, Q.useState)(we),
    [Ue, We] = (0, Q.useState)(() => c.attachedImages ?? []),
    [Ge, Je] = (0, Q.useState)(() =>
      S ? (c.designEditorState ?? Ie ?? null) : null,
    ),
    [Ye] = (0, Q.useState)(() => ({
      withSiteControls: Ie,
      withoutSiteControls:
        Ie == null
          ? null
          : {
              ...Ie,
              annotationControls: void 0,
              annotationControlChanges: void 0,
            },
    })),
    Xe = H ? Ye.withSiteControls : Ye.withoutSiteControls,
    [Ze, Qe] = (0, Q.useState)(
      () => Ge != null && (b || c.target.mode === `design` || Ie != null),
    ),
    tt = f?.[0],
    at = Ge?.anchor,
    ot =
      f == null ||
      (tt?.kind === `virtual` && at?.kind === `virtual` && n(tt, at)) ||
      (tt?.kind === `element` &&
        at?.kind === `element` &&
        tt.pageUrl === at.pageUrl &&
        tt.frameUrl === at.frameUrl &&
        tt.framePath.length === at.framePath.length &&
        tt.framePath.every((e, t) => e === at.framePath[t]) &&
        (tt.runtimeElementId != null || at.runtimeElementId != null
          ? tt.runtimeElementId === at.runtimeElementId
          : (tt.selector ?? tt.elementPath) ===
            (at.selector ?? at.elementPath)) &&
        (tt.documentContext?.documentId ?? null) ===
          (at.documentContext?.documentId ?? null) &&
        (tt.documentContext?.tabId ?? null) ===
          (at.documentContext?.tabId ?? null)),
    ct = Fe && Ge != null && ot ? Ge : null,
    lt = ca(ct, H),
    mt = (!Se && !xe) || (at != null && be(at.pageUrl)),
    ht = Dn({ canEditDesign: lt != null, showAdjustEntry: Fe && mt }),
    K =
      lt != null &&
      ((mt && Ze) ||
        (!mt &&
          ((c.target.mode === `edit` && Ie != null) ||
            (H && c.pageRequestedDesignEditor === !0) ||
            lt.annotationControls?.controlsMode === `extend` ||
            (lt.annotationControls?.controls.length ?? 0) > 0))),
    yt =
      H && (ye || Ee != null) && c.anchorState != null
        ? ui(c.anchorState)
        : void 0,
    xt = yt != null && yt.length > 0,
    Ct = (0, Q.useRef)(null),
    [wt, Tt] = (0, Q.useState)(() => (W ? `pending` : `complete`)),
    Ot = W && Me === `required`,
    jt = W && xt && wt === `required`,
    Mt = Ot || jt,
    Nt = W && (Me === `pending` || (xt && wt === `pending`)),
    Ft = U || Nt || Mt,
    [It, Lt] = (0, Q.useState)(),
    [zt, Bt] = (0, Q.useState)(!1),
    [Ht, Wt] = (0, Q.useState)(),
    [Gt, Kt] = (0, Q.useState)(),
    [Yt, Zt] = (0, Q.useState)(!1),
    [$t, en] = (0, Q.useState)(!1),
    [tn, nn] = (0, Q.useState)(!1),
    [rn, an] = (0, Q.useState)(!1),
    [on, sn] = (0, Q.useState)(null),
    [cn, ln] = (0, Q.useState)(null),
    [un, dn] = (0, Q.useState)(!1),
    [fn, pn] = (0, Q.useState)(!1),
    [mn, hn] = (0, Q.useState)({ x: 0, y: 0 }),
    gn = (e) => {
      (pn(e), re?.(e));
    },
    _n = (e) => {
      (e.preventDefault(), G.focus());
    },
    [vn, yn] = (0, Q.useState)(!1),
    [bn, Sn] = (0, Q.useState)(!1),
    Cn = Ke(ut),
    wn = (0, Q.useRef)(we),
    q = (0, Q.useRef)(c.attachedImages ?? []),
    Tn = (0, Q.useRef)(null),
    En = (0, Q.useRef)(null),
    On = (0, Q.useRef)(ct);
  On.current = ct;
  let kn = (0, Q.useRef)(null),
    An = (0, Q.useRef)(null),
    jn = (0, Q.useRef)(null),
    Mn = (0, Q.useRef)(null),
    Nn = (0, Q.useRef)(null),
    Fn = (0, Q.useRef)(null),
    In = (0, Q.useRef)(null),
    Ln = (0, Q.useRef)(null),
    Rn = (0, Q.useRef)(0),
    zn = (0, Q.useRef)(null),
    Bn = (0, Q.useRef)(null),
    Vn = (0, Q.useRef)(!1),
    Hn = (0, Q.useRef)(null),
    { data: Un } = a(`workspace-root-options`, { params: { hostId: s } }),
    Wn = (0, Q.useMemo)(() => {
      if (Un?.roots.length) return Un.roots;
      if (c.cwd != null) return [c.cwd];
    }, [c.cwd, Un?.roots]),
    Gn = gt(G),
    Kn = St(G),
    qn = null;
  !U && Gn.ui?.active === !0
    ? (qn = `at`)
    : !U && Kn.ui?.active === !0 && (qn = `skill`);
  let Jn = K,
    Yn = (W && tn) || (c.target.mode === `edit` && Ee != null),
    Xn = K || xt || Yn,
    Zn = Ee != null || c.target.mode === `edit` || tn || K,
    Qn =
      Pe &&
      (c.target.mode === `edit` || (c.target.mode === `create` && N != null)),
    { hasCommentText: $n } = ii({
      baselineDesignGroup: Xe,
      commentText: Be,
      designEditorState: lt,
      isDesignSubmissionMode: Jn,
    }),
    { designDraft: er } = ii({
      baselineDesignGroup: Xe,
      commentText: Be,
      designEditorState: lt,
      isDesignSubmissionMode: lt != null,
    }),
    tr = ha({
      baselineDesignGroup: Xe,
      designDraft: er,
      designEditorState: lt,
      isDesignEditorOpen: K,
    }),
    nr = $e(),
    rr = nr === !0,
    {
      getIsDictationStarting: ir,
      isDictationStarting: ar,
      isDictating: or,
      isTranscribing: sr,
      canRetryDictation: cr,
      retryDictation: lr,
      waveformCanvasRef: ur,
      startDictation: dr,
      stopDictation: fr,
      transcriptionAction: pr,
    } = Et({
      productSurface: i,
      enabled: rr && !U,
      getSurroundingText: () => G.getText(),
      onTranscriptInsert: (e) => {
        G.view.isDestroyed || G.appendText(e);
      },
      onTranscriptSend: (e) => {
        if (G.view.isDestroyed) return;
        G.appendText(e);
        let t = G.getText().trim();
        if (t.length === 0 || Ft) return;
        let n = {
          body: t,
          submitSource: `dictation`,
          ...(q.current.length === 0 ? {} : { attachedImages: q.current }),
        };
        if (c.target.mode === `create` && le === `direct`) {
          D(n);
          return;
        }
        fi(`dictation`);
      },
      onStartError: () => {
        _e.get(ge).danger(
          V.formatMessage({
            id: `composer.dictation.startError`,
            defaultMessage: `Unable to start dictation`,
            description: `Toast text shown when dictation could not be started`,
          }),
          { errorAnalytics: { toastId: `composer.dictation.startError` } },
        );
      },
      onTranscribeError: () => {
        _e.get(ge).danger(
          V.formatMessage({
            id: `composer.dictation.transcribeError`,
            defaultMessage: `Unable to transcribe audio`,
            description: `Toast text shown when dictation audio transcription fails`,
          }),
          { errorAnalytics: { toastId: `composer.dictation.transcribeError` } },
        );
      },
      onUnsupported: () => {
        _e.get(ge).danger(
          V.formatMessage({
            id: `composer.dictation.unsupported`,
            defaultMessage: `Dictation is not available on this device`,
            description: `Toast text shown when dictation is not supported on the current device`,
          }),
          { errorAnalytics: { toastId: `composer.dictation.unsupported` } },
        );
      },
    }),
    mr = or || sr,
    hr = z && Ue.length > 0,
    gr = Zn || hr,
    _r = Ee == null && c.target.mode !== `edit` && !tn && !hr,
    vr = !K && (gr || Qn),
    yr = vr && !Zn,
    br = gr && !mr ? 120 : 44,
    xr = y ?? Math.min(Math.max(m - 120, 0), 88),
    Sr = xt ? v : void 0,
    Cr = g ?? Math.max(1, m - xr),
    wr;
  mr ? (wr = Gt) : Sr == null && !K && !vr && (wr = 120);
  let Tr;
  Sr != null &&
    ((Cr = Math.min(Cr, Math.max(1, Sr.maxBottom - Sr.minTop))),
    (Tr = Math.min(Cr, Math.max(0, Sr.bodyTop - Sr.minTop + (Ht ?? br)))));
  let Er = W ? Math.ceil(Cr) : Cr,
    Dr = (xt || W || g != null) && on != null && on > Er,
    Or = Dt(),
    { skills: kr } = Pt(Wn),
    J = (0, Q.useCallback)(
      (e, t, n = On.current) => {
        (R?.(ar || or || sr),
          ie(
            !ar &&
              !or &&
              !sr &&
              pa(
                c.target.mode,
                Ce,
                e,
                Ee?.text,
                c.attachedImages ?? [],
                t,
                Xe,
                ca(n, H),
              ),
          ));
      },
      [H, Xe, R, ie, ar, or, sr, Ee?.text, c.attachedImages, Ce, c.target.mode],
    );
  (0, Q.useEffect)(() => {
    J(wn.current, q.current);
  }, [J]);
  let Ar = (0, Q.useCallback)(
      (e, t = Mn.current) => {
        let n = K && va(e, Nn.current, t, W);
        an((e) => (e === n ? e : n));
      },
      [W, K],
    ),
    jr = (0, Q.useCallback)(
      (e) => {
        if (((Mn.current = e), e == null)) {
          an(!1);
          return;
        }
        Ar(wn.current, e);
      },
      [Ar],
    ),
    Mr = (0, Q.useCallback)(() => {
      let e = G.getText();
      if (wn.current === e) return;
      ((wn.current = e),
        Ve(e),
        L?.(e),
        nn(
          c.target.mode !== `edit` &&
            _a(e, G.view.state.doc.childCount > 1, Nn.current, kn.current, W),
        ),
        Ar(e),
        J(e, q.current));
      let t = ca(On.current, H);
      Jn && t != null && A?.(ai(t, Xe, e.trim()));
    }, [H, Xe, G, W, Jn, L, A, c.target.mode, Ar, J]);
  ((0, Q.useEffect)(
    () =>
      W
        ? st(G.view, (e) => {
            e &&
              (Le == null || Le.isComplete()) &&
              queueMicrotask(() => {
                G.view.dom.isConnected && (0, wa.flushSync)(Mr);
              });
          })
        : st(G.view, Mr),
    [G, Mr, W, Le],
  ),
    (0, Q.useEffect)(() => {
      G.syncMentionMetadata({ skills: kr, apps: Or });
    }, [Or, kr, G]),
    (0, Q.useLayoutEffect)(() => {
      if (Fn.current === c.sessionId) return;
      Fn.current = c.sessionId;
      let e = c.attachedImages ?? [];
      ((Le == null || Le.isComplete()) &&
        (W ? G.setText(we) : G.setPromptText(we)),
        (wn.current = we),
        (q.current = e),
        L?.(we),
        Ve(we),
        We(e),
        en(!1),
        Zt(!1),
        (Ln.current = null),
        nn(
          c.target.mode !== `edit` &&
            _a(
              we,
              (Le?.originalDocument ?? G.view.state.doc).childCount > 1,
              Nn.current,
              kn.current,
              W,
            ),
        ),
        J(we, e));
    }, [G, W, Le, c.attachedImages, we, c.sessionId, c.target.mode, L, J]),
    Re(
      `browser-sidebar-comment-overlay-insert-text`,
      (e) => {
        if (
          d == null ||
          c.conversationId == null ||
          e.browserTabId !== d ||
          e.conversationId !== c.conversationId ||
          e.sessionId !== c.sessionId
        )
          return;
        let t = In.current;
        (t?.sessionId === e.sessionId && t.sequence >= e.sequence) ||
          ((In.current = { sequence: e.sequence, sessionId: e.sessionId }),
          Le?.finish(),
          G.focus(),
          G.insertTextAtSelection(e.text));
      },
      [d, G, Le, c.conversationId, c.sessionId],
    ),
    (0, Q.useEffect)(() => {
      !W || ve ? Le?.finish() : u && Le?.start();
    }, [W, u, Le, ve]),
    (0, Q.useLayoutEffect)(() => {
      if (mr) return;
      let e = kn.current,
        t = An.current,
        n = jn.current,
        r = Tn.current;
      if (e == null || t == null || n == null || r == null) return;
      let i = () => {
        if (W && !e.contains(G.view.dom)) return;
        let i = e.getBoundingClientRect(),
          a = n.getBoundingClientRect(),
          o = t.getBoundingClientRect(),
          s = i.bottom - o.top;
        (Wt(s), Kt(n.offsetHeight));
        let l =
            It != null &&
            (W
              ? Math.abs(It.width - i.width) <= 1
              : It.width === Math.ceil(i.width)),
          u = xt && It != null && (zt || l) ? It.height + o.height : i.height,
          d = Math.max(0, u - s),
          f = { width: Math.ceil(a.width), height: Math.ceil(u) };
        sn(f.height);
        let p = _ ?? r.getBoundingClientRect().width,
          m = Math.ceil(
            Math.max(
              1,
              Math.min(qe.width, p) - (n.offsetWidth - n.clientWidth),
            ),
          ),
          h =
            !xt ||
            zt ||
            (W
              ? i.width > 0 &&
                Math.abs(i.width - m) <= 1 &&
                It != null &&
                Math.abs(It.width - m) <= 1 &&
                Math.abs(i.height - u) <= 1 &&
                Dr === f.height > Er
              : Math.ceil(i.width) === m &&
                It?.width === m &&
                Math.ceil(i.height) === f.height &&
                Dr === f.height > Er);
        xt && h && Bt(!0);
        let g = [
          c.sessionId,
          f,
          Xn
            ? {
                width: qe.width,
                height: K ? Math.max(qe.height, f.height) : f.height,
              }
            : void 0,
          d,
          h,
        ];
        (0, Ca.default)(Ln.current, g) || ((Ln.current = g), ne(...g));
      };
      i();
      let a = new (e.ownerDocument.defaultView?.ResizeObserver ??
        ResizeObserver)(() => {
        xt || W ? (0, wa.flushSync)(i) : i();
      });
      return (a.observe(e), a.observe(t), a.observe(n), () => a.disconnect());
    }, [G, It, W, xt, zt, K, mr, Dr, Xn, _, ne, c.sessionId, Er, h]),
    (0, Q.useEffect)(() => {
      if (!un) return;
      let e = jn.current;
      if (e == null) return;
      let t = (e) => {
        e.preventDefault();
      };
      return (
        e.addEventListener(`wheel`, t, { capture: !0, passive: !1 }),
        () => {
          e.removeEventListener(`wheel`, t, !0);
        }
      );
    }, [un]),
    (0, Q.useEffect)(
      () => () => {
        (zn.current != null && globalThis.clearTimeout(zn.current),
          Bn.current != null && globalThis.clearTimeout(Bn.current));
      },
      [],
    ));
  let Nr = (0, Q.useEffectEvent)((e) => {
    if (fn) return;
    let t = G.view.dom,
      n = t.ownerDocument.activeElement;
    (!e || n == null || En.current !== n || t.contains(n)) &&
      (U ? t.focus({ preventScroll: !0 }) : G.focus());
  });
  (0, Q.useEffect)(() => {
    let e = C ?? G.view.dom.ownerDocument.defaultView;
    if (!o || e == null) return;
    let t = (t) => {
        e.requestAnimationFrame(() => {
          Nr(t);
        });
      },
      n = e.document.hasFocus(),
      r = () => {
        (t(n), (n = !0));
      };
    return (
      C?.addEventListener(`focus`, r),
      t(!1),
      () => {
        C?.removeEventListener(`focus`, r);
      }
    );
  }, [o, G, C]);
  let Pr = V.formatMessage({
      id: `browserSidebarCommentOverlay.comment`,
      defaultMessage: `Comment`,
      description: `Primary action for creating a new browser comment`,
    }),
    Fr = V.formatMessage({
      id: `browserSidebarCommentOverlay.scrollToBottom`,
      defaultMessage: `Scroll to bottom`,
      description: `Action replacing submit until the user has scrolled to the bottom of the initial annotation prompt provided by a webpage`,
    }),
    Ir = V.formatMessage({
      id: `browserSidebarCommentOverlay.addTweaks`,
      defaultMessage: `Add`,
      description: `Primary action for adding browser tweaks`,
    }),
    Lr = V.formatMessage({
      id: `browserSidebarCommentOverlay.send.tooltip`,
      defaultMessage: `Send`,
      description: `Action label shown in the browser comment submit tooltip for sending a comment`,
    }),
    Rr = V.formatMessage({
      id: `browserSidebarCommentOverlay.delete`,
      defaultMessage: `Delete`,
      description: `Delete action for the browser comment overlay`,
    }),
    zr = V.formatMessage({
      id: `browserSidebarCommentOverlay.tweak`,
      defaultMessage: `Adjust`,
      description: `Accessible label for opening browser design adjustment controls from the comment editor`,
    }),
    Br =
      me ??
      (Jn &&
      (lt?.annotationControls?.controlsMode !== `replace` ||
        lt.annotationControls.controls.length === 0)
        ? V.formatMessage({
            id: `browserSidebarCommentOverlay.tweaksPlaceholder`,
            defaultMessage: `Describe these changes...`,
            description: `Placeholder text for the browser tweaks editor comment field`,
          })
        : V.formatMessage({
            id: `browserSidebarCommentOverlay.placeholder`,
            defaultMessage: `Add a comment…`,
            description: `Placeholder text for the browser comment editor`,
          })),
    Vr = c.target.mode === `edit` ? c.target.commentId : null,
    Hr = nr == null || nr,
    Ur = Vr == null && !Zn && !$n && !Mt && nr == null,
    Y = !or && Hr && (ar || Zn || (!$n && !Mt)),
    Wr = !Ur && !ar && !or && (Mt || Zn || $n || !rr),
    X = tr ? (Xe == null ? er != null || $n : !oi(er, Xe)) : B || $n,
    Gr = U || Nt || (!Mt && !X),
    Kr = T(),
    qr = C?.document.body === document.body ? null : (C?.document.body ?? null),
    Jr = Vr == null && se && bn && Cn,
    Yr = Kr ? `⏎` : `Enter`,
    Xr = Kr ? `⌘⏎` : `Ctrl+Enter`,
    Zr = se ? le : `saved`,
    Qr = Zr === `direct` ? !Jr : Jr,
    $r = Qr ? (0, $.jsx)(ue, {}) : (0, $.jsx)(F, {});
  (Jn && (Pr = Qr ? Lr : Ir), Mt && ((Pr = Fr), ($r = (0, $.jsx)(Oe, {}))));
  let ei;
  Ot && jt
    ? (ei = (0, $.jsx)(k, {
        id: `browserSidebarCommentOverlay.reviewPromptAndMetadataBeforeSubmitting`,
        defaultMessage: `Review the full prompt and metadata before submitting`,
        description: `Tooltip for the scroll-to-bottom action when both the webpage-supplied annotation prompt and metadata still need review`,
      }))
    : jt
      ? (ei = (0, $.jsx)(k, {
          id: `browserSidebarCommentOverlay.reviewMetadataBeforeSubmitting`,
          defaultMessage: `Review all metadata before submitting`,
          description: `Tooltip for the scroll-to-bottom action when only the webpage-supplied annotation metadata still needs review`,
        }))
      : Ot &&
        (ei = (0, $.jsx)(k, {
          id: `browserSidebarCommentOverlay.reviewPromptBeforeSubmitting`,
          defaultMessage: `Review the full prompt before submitting`,
          description: `Tooltip for the scroll-to-bottom action when only the webpage-supplied annotation prompt still needs review`,
        }));
  let ti = Xe?.status === `queued` ? Xe : null,
    ni = Vr != null || K || ti != null,
    ri = Zn && !or && (ni || Ee != null),
    si = ni
      ? (0, $.jsx)(E, {
          color: `outline`,
          size: `composer`,
          tabIndex: ri ? void 0 : -1,
          onClick: () => {
            I();
          },
          children: (0, $.jsx)(k, {
            id: `browserSidebarCommentOverlay.cancel`,
            defaultMessage: `Cancel`,
            description: `Cancel action for the browser comment overlay`,
          }),
        })
      : null,
    ci =
      cn == null || Ge == null
        ? null
        : cn.rows.flatMap((e) => {
            let t = na(Ge.declarations, e.property);
            return t == null ? [] : [{ row: e, value: t }];
          }),
    li = (0, Q.useCallback)(
      (e) =>
        new Promise((t) => {
          let n = new FileReader(),
            r = e.name.trim().length > 0 ? e.name : void 0,
            i = nt(e, window.electronBridge?.getPathForFile) ?? void 0;
          ((n.onload = (e) => {
            let n = e.target?.result;
            if (typeof n != `string`) {
              t(null);
              return;
            }
            t({ dataUrl: n, filename: r, localPath: i });
          }),
            (n.onerror = () => {
              t(null);
            }),
            n.readAsDataURL(e));
        }),
      [],
    ),
    di = (0, Q.useCallback)(
      (e) => {
        z &&
          !U &&
          Promise.all(e.map((e) => li(e))).then((e) => {
            let t = e.filter((e) => e != null);
            if (t.length === 0) return;
            let n = [...q.current, ...t];
            ((q.current = n), We(n), J(wn.current, n));
          });
      },
      [z, U, li, J],
    );
  function fi(e = `button`) {
    if (Ft) return;
    let t = ca(On.current, H),
      n = ii({
        baselineDesignGroup: Xe,
        commentText: G.getText(),
        designEditorState: t,
        isDesignSubmissionMode: t != null,
      }),
      r = ha({
        baselineDesignGroup: Xe,
        designDraft: n.designDraft,
        designEditorState: t,
        isDesignEditorOpen: K,
      });
    if (!B && n.designDraft == null && !n.hasCommentText) {
      r && Xe != null && O?.(Xe.id);
      return;
    }
    w({
      body: n.trimmedCommentText,
      submitSource: e,
      ...(!z || q.current.length === 0 ? {} : { attachedImages: q.current }),
      ...(r ? { designChange: n.designDraft } : {}),
    });
  }
  let mi = (e = `button`) => {
      if (Ft) return;
      let t = G.getText(),
        n = ca(On.current, H),
        r = ii({
          baselineDesignGroup: Xe,
          commentText: t,
          designEditorState: n,
          isDesignSubmissionMode: n != null,
        }),
        i = ha({
          baselineDesignGroup: Xe,
          designDraft: r.designDraft,
          designEditorState: n,
          isDesignEditorOpen: K,
        });
      (r.hasCommentText || (i && r.designDraft != null)) &&
        D({
          body: r.trimmedCommentText,
          submitSource: e,
          ...(!z || q.current.length === 0
            ? {}
            : { attachedImages: q.current }),
          ...(i ? { designChange: r.designDraft } : {}),
        });
    },
    hi = Zr === `direct` ? mi : fi,
    gi = Zr === `direct` ? fi : mi,
    _i = () => {
      if (Mt) {
        for (let e of [
          Ot ? G.view.dom.parentElement : null,
          jt ? Ct.current : null,
        ])
          e?.scrollTo({
            top: e.scrollHeight,
            behavior: ve ? `instant` : `smooth`,
          });
        return;
      }
      Jr ? gi(`button`) : hi(`button`);
    };
  ((0, Q.useEffect)(() => {
    if (!z) return;
    let e = (e) => {
      di(e);
    };
    return (
      G.addPastedImagesHandler(e),
      () => {
        G.removePastedImagesHandler(e);
      }
    );
  }, [di, z, G]),
    et({
      enabled: rr && !U,
      getIsDictationStarting: ir,
      isDictating: or,
      isTranscribing: sr,
      startDictation: dr,
      stopDictation: fr,
      keyboardEventTarget: C,
      shouldHandleDictation: () =>
        G.view.dom.contains(G.view.dom.ownerDocument.activeElement),
    }),
    (0, Q.useEffect)(() => {
      if (C == null || Vr != null) return;
      let e = () => {
          let e = C.document.activeElement;
          Sn(e != null && G.view.dom.contains(e));
        },
        t = () => {
          C.requestAnimationFrame(e);
        },
        n = () => {
          Sn(!1);
        };
      return (
        e(),
        C.document.addEventListener(`focusin`, t),
        C.document.addEventListener(`focusout`, t),
        C.addEventListener(`blur`, n),
        () => {
          (C.document.removeEventListener(`focusin`, t),
            C.document.removeEventListener(`focusout`, t),
            C.removeEventListener(`blur`, n));
        }
      );
    }, [G, Vr, C]));
  let vi = (e) => {
      if (e.defaultPrevented || e.nativeEvent.isComposing) return;
      let t = e.currentTarget.ownerDocument.defaultView,
        n =
          t != null &&
          (e.target instanceof t.HTMLInputElement ||
            e.target instanceof t.HTMLTextAreaElement) &&
          e.target.dataset.browserSidebarDesignContentInput === `true`
            ? e.target
            : null;
      if (e.key === `Escape`) {
        if (
          t != null &&
          e.target instanceof t.Node &&
          !e.currentTarget.contains(e.target)
        )
          return;
        if (
          Array.from(
            e.currentTarget.querySelectorAll(`[aria-describedby]`),
          ).some((t) =>
            t
              .getAttribute(`aria-describedby`)
              ?.split(/\s+/)
              .some(
                (t) =>
                  e.currentTarget.ownerDocument
                    .getElementById(t)
                    ?.getAttribute(`role`) === `tooltip`,
              ),
          )
        ) {
          t != null && t !== window && je();
          return;
        }
        if (
          e.nativeEvent.composedPath().includes(G.view.dom) &&
          G.view.someProp(`handleKeyDown`, (t) => t(G.view, e.nativeEvent))
        ) {
          (e.preventDefault(), e.stopPropagation());
          return;
        }
        if ((e.preventDefault(), e.stopPropagation(), n)) {
          n.blur();
          return;
        }
        te();
        return;
      }
      let r = e.nativeEvent.composedPath();
      if (
        e.key === `Enter` &&
        !e.altKey &&
        !e.shiftKey &&
        (e.metaKey || e.ctrlKey) &&
        r.includes(e.currentTarget) &&
        (Jn || bn || r.includes(G.view.dom))
      ) {
        if ((e.preventDefault(), e.stopPropagation(), e.repeat)) return;
        Vr != null && se && ce
          ? mi(`keyboard`)
          : Vr != null || !se
            ? fi(`keyboard`)
            : gi(`keyboard`);
        return;
      }
      if (
        Jn &&
        e.key === `Enter` &&
        t != null &&
        e.target instanceof t.HTMLInputElement &&
        e.target.type === `text` &&
        e.currentTarget.contains(e.target)
      ) {
        e.preventDefault();
        return;
      }
    },
    yi = (e) => {
      if (U) return;
      let t = G.view.dom,
        n = t.ownerDocument.defaultView;
      n != null &&
        e.target instanceof n.Node &&
        (t.contains(e.target) || (e.preventDefault(), t.focus()));
    },
    bi = () => {
      ((Rn.current = 0), yn(!1));
    },
    Z = () => {
      zn.current != null &&
        (globalThis.clearTimeout(zn.current), (zn.current = null));
    },
    xi = () => {
      Bn.current != null &&
        (globalThis.clearTimeout(Bn.current), (Bn.current = null));
    },
    Si = () => {
      lt != null && (Z(), en(!1), hn({ x: 0, y: 0 }), Qe(!0), P?.(!0));
    },
    Ci = () => {
      if ((Z(), Qe(!1), an(!1), P?.(!1), Zt(!1), !_r)) {
        en(!1);
        return;
      }
      (en(!0),
        (zn.current = globalThis.setTimeout(() => {
          (en(!1), (zn.current = null));
        }, Ya)));
    },
    wi = (e) => {
      if (K) {
        Ci();
        return;
      }
      if (Yt || $t) return;
      (Z(), en(!1));
      let t = e.currentTarget.ownerDocument.defaultView;
      if (
        typeof t?.matchMedia == `function` &&
        t.matchMedia(`(prefers-reduced-motion: reduce)`).matches
      ) {
        Si();
        return;
      }
      (Zt(!0),
        Si(),
        globalThis.setTimeout(() => {
          Zt(!1);
        }, Ya));
    },
    Ti = (e) => {
      let t = ai(e, Xe, wn.current.trim());
      ((On.current = e), Je(e), J(wn.current, q.current, e), A?.(t));
    },
    Di = (e, t) => {
      j?.(e);
      let n = Tn.current?.getBoundingClientRect();
      if (e == null) {
        (xi(),
          dn(!1),
          (Bn.current = globalThis.setTimeout(() => {
            (ln(null), (Bn.current = null));
          }, Xa)));
        return;
      }
      if ((xi(), t == null || n == null)) {
        (dn(!1), ln(null));
        return;
      }
      let r = t.closest(`[data-browser-sidebar-design-scrub-value-cell]`);
      if (r == null) {
        (dn(!1), ln(null));
        return;
      }
      let i = r.dataset.browserSidebarDesignScrubPeerProperty,
        a =
          i == null
            ? null
            : (Array.from(
                kn.current?.querySelectorAll(
                  `[data-browser-sidebar-design-scrub-property]`,
                ) ?? [],
              ).find(
                (e) => e.dataset.browserSidebarDesignScrubProperty === i,
              ) ?? null),
        o = a == null || a === r ? [r] : [r, a],
        s = o.flatMap((n) => {
          let i =
              n.parentElement?.querySelector(
                `[data-browser-sidebar-design-scrub-label]`,
              ) ?? null,
            a = n.querySelector(`input`)?.parentElement ?? null,
            o = n.querySelector(`button`),
            s = n.dataset.browserSidebarDesignScrubProperty ?? e,
            c = i?.getBoundingClientRect(),
            l = a?.getBoundingClientRect(),
            u = o?.getBoundingClientRect(),
            d = n.getBoundingClientRect(),
            f =
              (n === r ? t.getAttribute(`aria-label`)?.trim() : null) ??
              i?.dataset.browserSidebarDesignScrubCloneLabel ??
              i?.textContent?.trim();
          return c == null || l == null || f == null || f.length === 0
            ? []
            : [
                {
                  controlRect: l,
                  label: f,
                  labelRect: c,
                  property: s,
                  resetRect: u,
                  rowBottom: Math.max(c.bottom, d.bottom, u?.bottom ?? -1 / 0),
                  rowLeft: Math.min(c.left, d.left, u?.left ?? 1 / 0),
                  rowRight: Math.max(c.right, d.right, u?.right ?? -1 / 0),
                  rowTop: Math.min(c.top, d.top, u?.top ?? 1 / 0),
                },
              ];
        });
      if (s.length !== o.length) {
        (dn(!1), ln(null));
        return;
      }
      let c = Math.min(...s.map((e) => e.rowLeft)),
        l = Math.max(...s.map((e) => e.rowRight)),
        u = Math.min(...s.map((e) => e.rowTop)),
        d = Math.max(...s.map((e) => e.rowBottom));
      (dn(!0),
        ln({
          rect: {
            height: d - u,
            left: c - n.left,
            top: u - n.top,
            width: l - c,
          },
          rows: s.map((e) => ({
            controlRect: {
              height: e.controlRect.height,
              left: e.controlRect.left - c,
              top: e.controlRect.top - u,
              width: e.controlRect.width,
            },
            label: e.label,
            labelRect: {
              height: e.labelRect.height,
              left: e.labelRect.left - c,
              top: e.labelRect.top - u,
              width: e.labelRect.width,
            },
            property: e.property,
            resetRect:
              e.resetRect == null
                ? void 0
                : {
                    height: e.resetRect.height,
                    left: e.resetRect.left - c,
                    top: e.resetRect.top - u,
                    width: e.resetRect.width,
                  },
          })),
        }));
    },
    Oi = ht,
    ki = (e) => {
      vt(e, {
        onAtMention: Gn.handleMentionEvent,
        onSkillMention: Kn.handleMentionEvent,
      });
    },
    Ai = d != null && !K,
    ji = (e) => {
      Vn.current = !1;
      let t = ra(e);
      if (
        (!K && !Ai) ||
        !e.isPrimary ||
        e.button !== 0 ||
        jn.current == null ||
        t == null
      )
        return;
      let n = jn.current.getBoundingClientRect(),
        r = mr
          ? (Tn.current?.getBoundingClientRect().height ?? n.height)
          : n.height,
        i = e.currentTarget.ownerDocument.defaultView,
        a = K ? 0 : xr;
      ((Hn.current = {
        baseLeft: n.left - mn.x,
        baseTop: n.bottom - r - a - mn.y,
        captureTarget: t,
        cardHeight: r + a,
        cardWidth: n.width,
        dragged: !1,
        offsetX: mn.x,
        offsetY: mn.y,
        pointerId: e.pointerId,
        reportsRepositionInteraction: d != null,
        startClientX: e.clientX,
        startClientY: e.clientY,
        viewportHeight: i?.innerHeight ?? 1 / 0,
        viewportWidth: i?.innerWidth ?? 1 / 0,
      }),
        d != null && oe?.(!0),
        t.setPointerCapture(e.pointerId));
    },
    Mi = (e) => {
      let t = Hn.current;
      if (t == null || t.pointerId !== e.pointerId) return;
      let n = e.clientX - t.startClientX,
        r = e.clientY - t.startClientY;
      if (!t.dragged && Math.hypot(n, r) <= Ja) return;
      ((t.dragged = !0), (Vn.current = !0));
      let i = t.offsetX + n,
        a = t.offsetY + r,
        o = qa - t.baseLeft,
        s = t.viewportWidth - t.cardWidth - qa - t.baseLeft,
        c = qa - t.baseTop,
        l = t.viewportHeight - t.cardHeight - qa - t.baseTop;
      (e.preventDefault(),
        hn({
          x: s < o ? i : Math.min(Math.max(i, o), s),
          y: l < c ? a : Math.min(Math.max(a, c), l),
        }));
    },
    Pi = (e) => {
      let t = Hn.current;
      t?.pointerId === e.pointerId &&
        ((Hn.current = null),
        t.reportsRepositionInteraction && oe?.(!1),
        t.captureTarget.hasPointerCapture(e.pointerId) &&
          t.captureTarget.releasePointerCapture(e.pointerId));
    },
    Fi = `translate3d(${mn.x}px, ${mn.y}px, 0px)`;
  return (0, $.jsx)(`form`, {
    className: `pointer-events-none relative flex h-full w-full flex-col overflow-visible bg-transparent text-default`,
    "aria-busy": U,
    style: { ...Xt, transform: K ? void 0 : Fi, top: Sr?.minTop, height: Tr },
    onFocusCapture: (e) => {
      En.current = e.target;
    },
    onKeyDownCapture: vi,
    onSubmit: (e) => {
      if ((e.preventDefault(), Vr == null)) {
        hi(`button`);
        return;
      }
      fi(`button`);
    },
    children: (0, $.jsxs)(`div`, {
      ref: Tn,
      className: p(
        Ea,
        Sr == null ? `absolute` : `relative mt-auto shrink-0`,
        mr && `justify-end`,
      ),
      style: { top: Sr == null ? xr : void 0, height: wr },
      children: [
        (0, $.jsx)(`div`, {
          className: Ta,
          style: { height: xr },
          children:
            qn != null && xr > 0
              ? (0, $.jsxs)(`div`, {
                  "data-browser-comment-editor-tray-surface": !0,
                  className: `pointer-events-auto max-h-full w-full`,
                  children: [
                    qn === `at`
                      ? (0, $.jsx)(bt, {
                          className: `max-h-full w-full`,
                          chromeVariant: `default`,
                          hostId: s,
                          keyboardEventTarget: C,
                          onAddContext: Gn.addMention,
                          onRequestClose: Gn.closeAutocomplete,
                          onUpdateSelectedMention: Gn.setSelectedMention,
                          query: Gn.ui?.query ?? ``,
                          fileSearchRootPaths: Wn ?? [],
                          skillRoots: Wn,
                          source: Gn.ui?.source ?? null,
                        })
                      : null,
                    qn === `skill`
                      ? (0, $.jsx)(kt, {
                          className: `max-h-full w-full`,
                          query: Kn.ui?.query ?? ``,
                          keyboardEventTarget: C,
                          onUpdateSelectedMention: Kn.setSelectedMention,
                          onAddMention: Kn.addMention,
                          onRequestClose: Kn.closeAutocomplete,
                          cwd: c.cwd ?? void 0,
                          roots: Wn,
                          chromeVariant: `default`,
                        })
                      : null,
                  ],
                })
              : null,
        }),
        (0, $.jsxs)(Ei, {
          ref: kn,
          className: p(
            `relative max-w-full shrink-0`,
            { "w-[344px]": Xn, "w-[294px]": !Xn },
            vn && `bg-surface-elevated ring-ring`,
            un ? `opacity-0 duration-relaxed` : `duration-basic`,
          ),
          bodyRef: An,
          bodyHeight: mr || (!K && !vr) ? br : void 0,
          metadataHeader: xt
            ? (0, $.jsx)(
                pi,
                {
                  isSurfaceOverflowing: Dr,
                  isVisible: u && !U && zt,
                  maxHeight: W ? (Tr ?? Cr) - (Ht ?? br) : void 0,
                  metadataGroups: yt,
                  onExpandedSizeChange: Lt,
                  onScrollReviewStateChange: Tt,
                  onToggle: () => G.focus(),
                  scrollReviewState: W ? wt : `complete`,
                  tooltipPortalContainer: qr,
                  viewportRef: Ct,
                  windowWidth: h,
                },
                c.sessionId,
              )
            : null,
          viewportRef: jn,
          viewportMaxHeight: Dr ? Cr : void 0,
          viewportTransform: K ? Fi : void 0,
          isRevealingPageComment: U,
          style: { transition: ve || (xt && !zt) ? `none` : void 0 },
          onDragEnter: (e) => {
            z &&
              pt(e.dataTransfer) &&
              (e.preventDefault(),
              e.stopPropagation(),
              (e.dataTransfer.dropEffect = `copy`),
              (Rn.current += 1),
              yn(!0));
          },
          onDragOver: (e) => {
            z &&
              pt(e.dataTransfer) &&
              (e.preventDefault(),
              e.stopPropagation(),
              (e.dataTransfer.dropEffect = `copy`),
              vn || yn(!0));
          },
          onDragLeave: (e) => {
            z &&
              pt(e.dataTransfer) &&
              (e.preventDefault(),
              e.stopPropagation(),
              (Rn.current = Math.max(0, Rn.current - 1)),
              Rn.current === 0 && yn(!1));
          },
          onDrop: (e) => {
            if (!z || !pt(e.dataTransfer)) return;
            (e.preventDefault(), e.stopPropagation());
            let t = rt(e.dataTransfer);
            (t.length > 0 && di(t), bi());
          },
          onClickCapture: (e) => {
            Vn.current &&
              e.detail > 0 &&
              ((Vn.current = !1), e.preventDefault(), e.stopPropagation());
          },
          onLostPointerCapture: Pi,
          onPointerCancel: Pi,
          onPointerDown: ji,
          onPointerMove: Mi,
          onPointerUp: Pi,
          children: [
            Oi
              ? (0, $.jsx)(E, {
                  "aria-label": zr,
                  "data-browser-sidebar-design-editor-toggle": !0,
                  className: `absolute top-2 left-3 z-10`,
                  color: K ? `secondary` : `ghost`,
                  size: `composer`,
                  disabled: U,
                  title: zr,
                  type: `button`,
                  uniform: !0,
                  onClick: wi,
                  children: (0, $.jsx)(`span`, {
                    className: Zi.DesignEditorEntry,
                    "data-animation-state": K
                      ? void 0
                      : $t
                        ? `entering`
                        : Yt
                          ? `exiting`
                          : `visible`,
                    "data-browser-sidebar-design-editor-entry-enter":
                      !K && $t ? `` : void 0,
                    children: (0, $.jsx)(qt, {
                      className: `icon-sm origin-center`,
                    }),
                  }),
                })
              : null,
            hr
              ? (0, $.jsx)(`div`, {
                  "data-browser-comment-editor-attachment-row": !0,
                  className: p(
                    `absolute right-3 flex gap-1.5 overflow-x-auto pb-1`,
                    Ba,
                    ht ? `left-12` : `left-3`,
                  ),
                  children: Ue.map((e, t) =>
                    (0, $.jsx)(
                      it,
                      {
                        src: e.dataUrl,
                        filename: e.filename,
                        previewPortalContainer: C?.document.body ?? null,
                        onPreviewCloseAutoFocus: _n,
                        onPreviewOpenChange: gn,
                        onRemove: () => {
                          let e = q.current.filter((e, n) => n !== t);
                          ((q.current = e), We(e), J(wn.current, e));
                        },
                      },
                      `${e.filename ?? `image`}-${t}`,
                    ),
                  ),
                })
              : null,
            Qn
              ? (0, $.jsx)(`div`, {
                  className: p(
                    `min-w-0 pe-3`,
                    ht ? `ps-12` : `ps-3`,
                    hr ? `pt-24` : `pt-2`,
                  ),
                  children: (0, $.jsx)(xn, {
                    anchors: f,
                    onSelectionHoverChange: M,
                    onRemove: c.target.mode === `create` ? N : void 0,
                  }),
                })
              : null,
            K && lt != null
              ? (0, $.jsxs)(`div`, {
                  "data-browser-comment-design-editor-stack": !0,
                  className: p(Ka, hr ? Ha : `pt-2`, rn ? `gap-0` : `gap-2`),
                  children: [
                    (0, $.jsx)(`div`, {
                      ref: jr,
                      "data-browser-comment-design-prompt-shell": !0,
                      className: p(
                        `translate-y-0.5 transition-[height,min-height,max-height] duration-[140ms] ease-enter-snappy motion-reduce:transition-none`,
                        U && `transition-none`,
                        Oi && `ms-8`,
                        rn
                          ? p(Wa, !ye && `max-h-[84px]`)
                          : `h-7 min-h-0 overflow-hidden`,
                      ),
                      children: (0, $.jsx)(`div`, {
                        className: p(`min-h-0`, !rn && `h-full`),
                        children: (0, $.jsx)(Ni, {
                          className: p(
                            Vt,
                            rn &&
                              (ye
                                ? Ga
                                : `!h-auto !max-h-[84px] overflow-y-auto pb-2`),
                            !rn &&
                              `!overflow-hidden [&_.ProseMirror]:h-6 [&_.ProseMirror]:!overflow-hidden [&_.ProseMirror]:whitespace-nowrap`,
                          ),
                          composerController: G,
                          handoff: Le,
                          isRevealing: U,
                          isVisible: u,
                          scrollReviewState: W ? Me : `complete`,
                          onScrollReviewStateChange: Ne,
                          disableAutoFocus: !o,
                          ariaLabel: pe,
                          minHeight: `1.5rem`,
                          placeholder: Br,
                          onSuggestionHandler: ki,
                          onSubmit: () => hi(`keyboard`),
                        }),
                      }),
                    }),
                    (0, $.jsx)(`div`, {
                      className: `contents`,
                      inert: U,
                      children: (0, $.jsx)(
                        Pn,
                        {
                          canEditAnnotationControls: ye && H,
                          defaultExpandedSpacingGroups: x,
                          dropdownPortalContainer: C?.document.body ?? null,
                          editorState: lt,
                          isEditable: !0,
                          onScrubActiveChange: Di,
                          onUpdate: Ti,
                        },
                        lt.id,
                      ),
                    }),
                  ],
                })
              : (0, $.jsx)($.Fragment, {
                  children: (0, $.jsx)(`div`, {
                    "data-browser-comment-editor-input-shell": !0,
                    inert: or || sr,
                    role: `presentation`,
                    className: p(
                      (or || sr) && `invisible`,
                      vr
                        ? p(
                            `min-w-0`,
                            Zn ? `pb-[52px]` : `pb-2`,
                            ht && !Yt
                              ? yr
                                ? p(`ps-12`, Ua)
                                : `ps-12 pe-4`
                              : yr
                                ? p(`ps-4`, Ua)
                                : `px-4`,
                            hr && !Qn ? Ha : `pt-2`,
                          )
                        : p(
                            Ut,
                            U && `transition-none`,
                            ht && !Yt ? `left-12` : `left-4`,
                            hr ? Va : `top-2`,
                            gr
                              ? ht && !Yt
                                ? `bottom-[52px] w-[calc(100%-64px)]`
                                : `bottom-[52px] w-[calc(100%-32px)]`
                              : ht && !Yt
                                ? `bottom-2 w-[calc(100%-92px)]`
                                : `bottom-2 w-[calc(100%-60px)]`,
                          ),
                    ),
                    onMouseDown: yi,
                    children: (0, $.jsx)(`div`, {
                      className: p(
                        vr
                          ? p(
                              `min-h-0`,
                              Qn && yr ? `-translate-y-0.5` : `translate-y-0.5`,
                            )
                          : `h-full min-h-0 translate-y-0.5`,
                      ),
                      children: (0, $.jsx)(Ni, {
                        className: p(
                          Vt,
                          vr && (ye ? za : `!max-h-[180px] overflow-y-auto`),
                          !Zn &&
                            !hr &&
                            `!overflow-hidden [&_.ProseMirror]:h-6 [&_.ProseMirror]:!overflow-hidden [&_.ProseMirror]:whitespace-nowrap`,
                        ),
                        composerController: G,
                        handoff: Le,
                        isRevealing: U,
                        isVisible: u,
                        scrollReviewState: W ? Me : `complete`,
                        onScrollReviewStateChange: Ne,
                        disableAutoFocus: !o,
                        ariaLabel: pe,
                        minHeight: `1.5rem`,
                        placeholder: Br,
                        onSuggestionHandler: ki,
                        onSubmit:
                          Vr == null
                            ? () => hi(`keyboard`)
                            : () => fi(`keyboard`),
                      }),
                    }),
                  }),
                }),
            (0, $.jsx)(`span`, {
              ref: (e) => {
                ((Nn.current = e), e != null && W && Ar(wn.current));
              },
              "aria-hidden": `true`,
              className: Da,
              style: { fontSize: `var(--codex-chat-font-size)` },
              children: Be,
            }),
            K
              ? (0, $.jsx)(`div`, {
                  "data-browser-sidebar-design-footer-divider": !0,
                  className: `pointer-events-none absolute inset-x-0 bottom-12 border-t border-border/60`,
                })
              : null,
            (0, $.jsxs)(`div`, {
              "data-browser-comment-editor-footer-actions": !0,
              "aria-hidden": !ri,
              className: p(
                Rt,
                `justify-between gap-1.5`,
                ri
                  ? `scale-100 opacity-100`
                  : `invisible pointer-events-none scale-95 opacity-0`,
              ),
              children: [
                (0, $.jsxs)(`div`, {
                  className: p(
                    `flex min-w-0 items-center gap-1.5`,
                    Vr == null && (Y ? `me-16` : `me-7`),
                  ),
                  children: [
                    Vr != null && ee != null
                      ? (0, $.jsx)(E, {
                          "aria-label": Rr,
                          color: `ghostMuted`,
                          size: `composer`,
                          onClick: () => {
                            ee(Vr);
                          },
                          uniform: !0,
                          children: (0, $.jsx)(Jt, { className: `icon-sm` }),
                        })
                      : Vr == null && ti != null && O != null
                        ? (0, $.jsx)(E, {
                            "aria-label": Rr,
                            color: `ghostMuted`,
                            size: `composer`,
                            onClick: () => {
                              O(ti.id);
                            },
                            uniform: !0,
                            children: (0, $.jsx)(Jt, { className: `icon-sm` }),
                          })
                        : null,
                    Vr == null ? si : null,
                    Ee == null
                      ? null
                      : (0, $.jsx)(Gi, {
                          originalText: Ee.text,
                          isRevealing: U,
                          tooltipPortalContainer: qr,
                        }),
                  ],
                }),
                Vr == null
                  ? null
                  : (0, $.jsxs)(`div`, {
                      className: `flex shrink-0 items-center gap-1.5`,
                      children: [
                        Y
                          ? (0, $.jsx)(dt, {
                              isVisible: Hr,
                              isStarting: ar,
                              isTranscribing: sr,
                              canRetryDictation: cr,
                              disabled: nr == null,
                              retryDictation: lr,
                              startDictation: dr,
                              stopDictation: fr,
                              tooltipPortalContainer: qr,
                            })
                          : null,
                        si,
                        (0, $.jsx)(E, {
                          color: `primary`,
                          disabled: Ft || !X,
                          size: `composer`,
                          type: `submit`,
                          children: (0, $.jsx)(k, {
                            id: `browserSidebarCommentOverlay.save`,
                            defaultMessage: `Save`,
                            description: `Primary action for editing an existing browser comment`,
                          }),
                        }),
                      ],
                    }),
              ],
            }),
            mr
              ? (0, $.jsx)(`div`, {
                  "data-browser-comment-editor-dictation-overlay": !0,
                  className: `absolute inset-0 z-20 flex flex-col justify-center bg-surface-elevated-secondary`,
                  children: (0, $.jsx)(ft, {
                    transcriptionAction: pr,
                    waveformCanvasRef: ur,
                    stopDictation: fr,
                    noBottomMargin: !0,
                    tooltipPortalContainer: qr,
                  }),
                })
              : null,
            Vr == null
              ? (0, $.jsxs)(`div`, {
                  className: `absolute right-2 bottom-2 flex items-center gap-2`,
                  children: [
                    Y
                      ? (0, $.jsx)(dt, {
                          isVisible: Hr,
                          isStarting: ar,
                          isTranscribing: sr,
                          canRetryDictation: cr,
                          disabled: U || Ur,
                          retryDictation: lr,
                          startDictation: dr,
                          stopDictation: fr,
                          tooltipPortalContainer: qr,
                        })
                      : null,
                    Wr
                      ? (0, $.jsx)(he, {
                          cloneCustomTrigger: W,
                          delayOpen: Mt,
                          side: W ? `right` : `top`,
                          sideOffset: 4,
                          portalContainer: qr,
                          open: Jn && !Mt ? !1 : void 0,
                          tooltipContent:
                            ei ??
                            (0, $.jsxs)(`div`, {
                              className: `space-y-1`,
                              children: [
                                (0, $.jsx)(oa, {
                                  keysLabel: Yr,
                                  children:
                                    Zr === `direct`
                                      ? (0, $.jsx)(aa, {})
                                      : (0, $.jsx)(ia, {}),
                                }),
                                se
                                  ? (0, $.jsx)(oa, {
                                      keysLabel: Xr,
                                      children:
                                        Zr === `direct`
                                          ? (0, $.jsx)(ia, {})
                                          : (0, $.jsx)(aa, {}),
                                    })
                                  : null,
                              ],
                            }),
                          children: (0, $.jsx)(E, {
                            "aria-label": Pr,
                            color: Mt ? `secondary` : `primary`,
                            "data-browser-comment-submit": !0,
                            radius: `full`,
                            size: de,
                            disabled: Gr,
                            type: `button`,
                            uniform: !0,
                            onMouseDown: (e) => {
                              e.preventDefault();
                            },
                            onClick: _i,
                            children: $r,
                          }),
                        })
                      : null,
                  ],
                })
              : null,
          ],
        }),
        cn != null && ci != null && ci.length === cn.rows.length
          ? (0, $.jsxs)(`div`, {
              "aria-hidden": `true`,
              className: `pointer-events-none absolute z-20`,
              "data-browser-comment-design-scrub-clone": !0,
              style: {
                height: cn.rect.height,
                left: cn.rect.left,
                top: cn.rect.top,
                width: cn.rect.width,
              },
              children: [
                (0, $.jsx)(`span`, {
                  className: `absolute -top-2 -right-3 -bottom-2 -left-3 rounded-xl bg-surface-elevated-secondary shadow-md ring-1 ring-border-subtle`,
                }),
                ci.map(({ row: e, value: t }) =>
                  (0, $.jsxs)(
                    Q.Fragment,
                    {
                      children: [
                        (0, $.jsx)(`span`, {
                          className: `absolute flex min-w-0 items-center text-sm text-secondary`,
                          style: {
                            height: e.labelRect.height,
                            left: e.labelRect.left,
                            top: e.labelRect.top,
                            width: e.labelRect.width,
                          },
                          children: (0, $.jsx)(`span`, {
                            className: `min-w-0 truncate`,
                            children: e.label,
                          }),
                        }),
                        e.resetRect == null
                          ? null
                          : (0, $.jsx)(`span`, {
                              className: `absolute flex items-center justify-center text-secondary`,
                              style: {
                                height: e.resetRect.height,
                                left: e.resetRect.left,
                                top: e.resetRect.top,
                                width: e.resetRect.width,
                              },
                              children: (0, $.jsx)(Qt, {
                                className: `icon-2xs`,
                              }),
                            }),
                        (0, $.jsxs)(`span`, {
                          className: `absolute flex min-w-0 items-center gap-1 rounded-lg border border-ring bg-primary-soft px-3 text-default shadow-sm ring-1 ring-ring`,
                          style: {
                            height: e.controlRect.height,
                            left: e.controlRect.left,
                            top: e.controlRect.top,
                            width: e.controlRect.width,
                          },
                          children: [
                            (0, $.jsx)(`span`, {
                              className: `min-w-0 flex-1 truncate text-start font-mono text-xs text-default`,
                              dir: `ltr`,
                              children: t.value,
                            }),
                            t.unit == null
                              ? null
                              : (0, $.jsx)(`span`, {
                                  className: `shrink-0 font-mono text-xs text-tertiary`,
                                  children: t.unit,
                                }),
                          ],
                        }),
                      ],
                    },
                    e.property,
                  ),
                ),
              ],
            })
          : null,
      ],
    }),
  });
}
function na(e, t) {
  let n = e.find((e) => e.property === t);
  if (n == null) return null;
  let r = /^(-?\d+(?:\.\d+)?)px$/.exec(n.value.trim());
  return r == null ? { value: n.value } : { unit: `px`, value: r[1] };
}
function ra(e) {
  let t = e.target,
    n = e.currentTarget.ownerDocument.defaultView;
  return e.defaultPrevented ||
    n == null ||
    !(t instanceof n.Element) ||
    !e.currentTarget.contains(t) ||
    (e.pointerType === `touch` &&
      t.closest(
        `[data-browser-comment-metadata], [data-browser-sidebar-design-scroll-container], [data-browser-comment-annotation-selections], [data-browser-comment-editor-attachment-row]`,
      ) != null) ||
    t.closest(
      [
        `a`,
        `button:not([data-browser-sidebar-design-drag-handle])`,
        `input`,
        `select`,
        `textarea`,
        `[contenteditable='true']`,
        `[data-browser-comment-annotation-selection]`,
        `[data-browser-sidebar-design-no-drag]`,
        `[role='button']`,
        `[role='combobox']`,
        `[role='menuitem']`,
      ].join(`,`),
    ) != null
    ? null
    : (t.closest(`button[data-browser-sidebar-design-drag-handle]`) ??
        e.currentTarget);
}
function ia() {
  let e = (0, Sa.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(k, {
          id: `browserSidebarCommentOverlay.add.tooltip`,
          defaultMessage: `Add`,
          description: `Action label shown in the browser comment submit tooltip for saving a pending comment`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function aa() {
  let e = (0, Sa.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(k, {
          id: `browserSidebarCommentOverlay.send.tooltip`,
          defaultMessage: `Send`,
          description: `Action label shown in the browser comment submit tooltip for sending a comment`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function oa(e) {
  let t = (0, Sa.c)(7),
    { children: n, keysLabel: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = (0, $.jsx)(`span`, { children: n })), (t[0] = n), (t[1] = i));
  let a;
  t[2] === r
    ? (a = t[3])
    : ((a = (0, $.jsx)(oe, { keysLabel: r })), (t[2] = r), (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, $.jsxs)(`div`, {
          className: `flex items-center justify-between gap-2`,
          children: [i, a],
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
function sa(e) {
  return e.body.length > 0 ? e.body : (e.designChange?.comment ?? ``);
}
function ca(e, t) {
  return e == null || t
    ? e
    : { ...e, annotationControls: void 0, annotationControlChanges: void 0 };
}
function la(e) {
  return e.designChange == null
    ? null
    : e.designChange.comment != null || e.body.trim().length === 0
      ? e.designChange
      : { ...e.designChange, comment: e.body };
}
function ua(e) {
  return Math.max(e.declarations.length + (e.text == null ? 0 : 1), 1);
}
function da(e) {
  return Bt(e).map((e, t) => {
    switch (e.type) {
      case `text`:
        return e.text;
      case `mention`:
        return (0, $.jsx)(
          `strong`,
          { className: Aa, children: e.label },
          `comment-preview-mention-${t}`,
        );
    }
  });
}
function fa(e) {
  switch (e) {
    case `start`:
      return `justify-start`;
    case `end`:
      return `justify-end`;
    case `center`:
      return `justify-center`;
  }
}
function pa(e, t, n, r, i, a, o, s) {
  let c = n.trim(),
    l = ma(c, o, s);
  switch (e) {
    case `create`:
      return v(n, r) && a.length === 0 && l;
    case `edit`:
      return c === t.trim() && ga(i, a) && l;
    case `design`:
      return o == null ? c.length === 0 && l : l;
  }
}
function ma(e, t, n) {
  if (n == null) return t == null;
  let r = ai(n, t, e);
  return t == null
    ? r == null ||
        (r.declarations.length === 0 &&
          r.text == null &&
          r.annotationControlChanges?.every((e) => {
            let t = n.annotationControls?.controls.find(
              (t) => t.callback === e.callback,
            );
            return e.previousValue == null && t != null && e.value === Ee(t);
          }) === !0)
    : oi(r, t);
}
function ha({
  baselineDesignGroup: e,
  designDraft: t,
  designEditorState: n,
  isDesignEditorOpen: r,
}) {
  return n != null && (r || t != null || e != null);
}
function ga(e, t) {
  return (
    e.length === t.length &&
    e.every((e, n) => {
      let r = t[n];
      return (
        r != null &&
        e.dataUrl === r.dataUrl &&
        e.filename === r.filename &&
        e.localPath === r.localPath
      );
    })
  );
}
function _a(e, t, n, r, i) {
  let a = e.trim();
  if (a.length === 0) return !1;
  if (t) return !0;
  let o = xa(e, n, i),
    s = ya(r, i);
  return s == null || o == null ? a.length >= La : o + Ia > s;
}
function va(e, t, n, r) {
  if (e.trim().length === 0) return !1;
  if (/\r?\n/.test(e)) return !0;
  let i = xa(e, t, r),
    a = ba(n, r);
  return a == null || i == null ? !1 : i + Ra > a;
}
function ya(e, t) {
  if (e == null) return null;
  let n = t ? Math.min(e.offsetWidth, 294) : e.getBoundingClientRect().width;
  if (n === 0) return null;
  let r = e.querySelector(`[data-browser-comment-submit]`),
    i = (t ? r?.offsetWidth : r?.getBoundingClientRect().width) ?? ja,
    a =
      e.querySelector(`[data-browser-sidebar-design-editor-toggle]`) == null
        ? 0
        : Na;
  return n - Pa - Fa - a - i - Ma;
}
function ba(e, t) {
  if (e == null) return null;
  let n = t ? e.offsetWidth : e.getBoundingClientRect().width;
  return n === 0 ? null : n;
}
function xa(e, t, n) {
  return t == null
    ? null
    : (t.textContent !== e && (t.textContent = e),
      n ? t.offsetWidth : t.getBoundingClientRect().width);
}
var Sa,
  Ca,
  Q,
  wa,
  $,
  Ta,
  Ea,
  Da,
  Oa,
  ka,
  Aa,
  ja,
  Ma,
  Na,
  Pa,
  Fa,
  Ia,
  La,
  Ra,
  za,
  Ba,
  Va,
  Ha,
  Ua,
  Wa,
  Ga,
  Ka,
  qa,
  Ja,
  Ya,
  Xa;
function Za() {
  return (Za = e(() => {
    ((Sa = ze()),
      B(),
      (Ca = t(w(), 1)),
      Ce(),
      Ue(),
      we(),
      De(),
      (Q = Se()),
      (wa = te()),
      M(),
      xt(),
      En(),
      Lt(),
      ri(),
      Ft(),
      di(),
      Ti(),
      ki(),
      Li(),
      Wi(),
      Ji(),
      jt(),
      at(),
      tt(),
      K(),
      wt(),
      ht(),
      ot(),
      Nt(),
      lt(),
      P(),
      We(),
      i(),
      ce(),
      I(),
      Le(),
      Xe(),
      Zt(),
      Kt(),
      zt(),
      N(),
      Qe(),
      Be(),
      ct(),
      y(),
      U(),
      b(),
      Mt(),
      f(),
      c(),
      Qi(),
      ($ = H()),
      (Ta = `pointer-events-none absolute inset-x-0 bottom-full flex flex-col justify-end pb-2`),
      (Ea = `pointer-events-none inset-x-0 flex flex-col overflow-visible bg-transparent`),
      (Da = `pointer-events-none absolute top-0 left-0 whitespace-pre text-base leading-normal font-sans opacity-0`),
      (Oa = `box-border flex h-full w-fit max-w-full overflow-hidden rounded-[22px] bg-surface-elevated-secondary px-4 shadow-md ring-1 ring-border-subtle`),
      (ka = `min-w-0 max-w-full text-base leading-6 font-sans text-default`),
      (Aa = `font-semibold`),
      (ja = 28),
      (Ma = 8),
      (Na = 32),
      (Pa = 16),
      (Fa = 8),
      (Ia = 12),
      (La = 40),
      (Ra = 4),
      (za = `!max-h-42 overflow-y-auto`),
      (Ba = `top-3`),
      (Va = `top-24`),
      (Ha = `pt-24`),
      (Ua = `pe-[52px]`),
      (Wa = `min-h-[48px] overflow-hidden`),
      (Ga = `!h-auto !max-h-44 overflow-y-auto pb-2`),
      (Ka = `flex min-h-0 flex-col px-4 pb-12`),
      (qa = 8),
      (Ja = 4),
      (Ya = 90),
      (Xa = 150));
  }))();
}
export { Za as n, $i as t };
//# sourceMappingURL=annotation-comment-editor-card-258540fbd451.js.map
