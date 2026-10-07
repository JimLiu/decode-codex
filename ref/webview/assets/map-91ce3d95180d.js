const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./mapbox-canvas-afe5cab91d81.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./mapbox-gl-ddd5adc04d14.js",
      "./mapbox-gl-7b551759f7b8.js",
      "./mapbox-gl-c0657c087127.css",
      "./mapbox-canvas-e7f16ca8ef74.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./map.module-83918237c343.js",
      "./map-3fd5c9f71d81.css",
      "./business-4a38bd94ca2b.js",
      "./fallback-2805016279aa.js",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./citation-pill-1ed11914aefb.js",
      "./emoji-regex-xs-ae6eb0becbe3.js",
      "./chatgpt-mapbox-4c824a19657c.js",
      "./mapbox-canvas-c4f60c3835e8.css",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  $St as r,
  $un as i,
  Atn as a,
  BT as o,
  D$ as s,
  Dtn as c,
  ET as l,
  GJt as u,
  Gat as d,
  HMt as f,
  Hcn as p,
  IT as m,
  J4 as h,
  KJt as g,
  LE as _,
  ME as v,
  Nin as y,
  Oin as b,
  Otn as x,
  P$ as S,
  PE as ee,
  QT as C,
  Qcn as w,
  Qun as T,
  RE as E,
  Rin as te,
  Stn as D,
  TE as O,
  TT as k,
  UT as A,
  Ucn as j,
  WMt as ne,
  WSt as M,
  WT as re,
  Wat as ie,
  XT as ae,
  YSt as oe,
  ZRt as N,
  _7t as se,
  cfn as ce,
  eln as P,
  f7t as le,
  gtt as ue,
  kAt as de,
  kQt as fe,
  ktn as pe,
  m7t as me,
  nMt as he,
  oMt as ge,
  sfn as _e,
  vtt as ve,
  wE as ye,
  xtn as be,
  y7t as xe,
  zT as Se,
} from "./app-shared-122c56612a72.js";
import {
  Akn as Ce,
  Ckn as F,
  Dg as I,
  Dkn as L,
  Eg as we,
  GFn as R,
  Gat as z,
  H8 as B,
  JOn as V,
  JTn as H,
  KFn as Te,
  Kkn as Ee,
  Og as De,
  Qat as Oe,
  Tg as ke,
  Tkn as Ae,
  Wxn as U,
  XOn as je,
  YTn as Me,
  Zat as W,
  d8 as Ne,
  f8 as Pe,
  fAn as G,
  fkn as Fe,
  i8 as Ie,
  kg as Le,
  lkn as Re,
  mAn as ze,
  mo as Be,
  o8 as Ve,
  pAn as He,
  po as K,
  qFn as Ue,
  v8 as We,
  wkn as Ge,
} from "./app-initial-69cd8dbddec5.js";
import { ns as Ke, ts as qe } from "./app-primary-1a9a7a89414a.js";
import {
  f as q,
  i as Je,
  n as Ye,
  t as Xe,
} from "./chatgpt_engagement-c4bdc2e975a1.js";
import { a as Ze, r as Qe } from "./fallback-2805016279aa.js";
import { n as $e, t as et } from "./map.module-83918237c343.js";
import { n as tt, r as nt } from "./engagement-54cf2eb47ec4.js";
import {
  a as rt,
  c as it,
  d as at,
  f as J,
  g as ot,
  h as st,
  l as ct,
  m as lt,
  n as ut,
  o as dt,
  p as ft,
  s as pt,
  t as mt,
  u as Y,
  v as ht,
} from "./business-4a38bd94ca2b.js";
function gt(e) {
  let t = (0, vt.c)(20),
    { isFullscreen: n } = e,
    [r, i] = (0, yt.useState)(!1),
    a = te(),
    o = n ? `absolute start-3 bottom-3` : `me-3 mb-3 self-end`,
    s;
  t[0] === o
    ? (s = t[1])
    : ((s = p(
        $e.attribution,
        `pointer-events-auto z-20 flex items-center overflow-hidden rounded-full bg-surface text-[10px] font-light whitespace-nowrap text-default`,
        o,
      )),
      (t[0] = o),
      (t[1] = s));
  let c;
  t[2] === a
    ? (c = t[3])
    : ((c = a.formatMessage({
        id: `chatgpt.contentReferences.map.attribution.toggle`,
        defaultMessage: `Map attribution`,
        description: `Accessible label of the map information button that shows or hides attribution links`,
      })),
      (t[2] = a),
      (t[3] = c));
  let l = n ? `ghostActive` : `mapSurface`,
    u;
  t[4] === r ? (u = t[5]) : ((u = () => i(!r)), (t[4] = r), (t[5] = u));
  let d;
  t[6] === r
    ? (d = t[7])
    : ((d = r ? (0, X.jsx)(ue, {}) : (0, X.jsx)(_, { asset: ie })),
      (t[6] = r),
      (t[7] = d));
  let f;
  t[8] !== r || t[9] !== c || t[10] !== l || t[11] !== u || t[12] !== d
    ? ((f = (0, X.jsx)(v, {
        "aria-label": c,
        "aria-expanded": r,
        color: l,
        onClick: u,
        radius: `full`,
        size: `iconCircleSm`,
        children: d,
      })),
      (t[8] = r),
      (t[9] = c),
      (t[10] = l),
      (t[11] = u),
      (t[12] = d),
      (t[13] = f))
    : (f = t[13]);
  let m;
  t[14] === r
    ? (m = t[15])
    : ((m = r
        ? (0, X.jsxs)(`div`, {
            className: `pe-2`,
            children: [
              (0, X.jsx)(`span`, { "aria-hidden": !0, children: bt }),
              (0, X.jsx)(_t, {
                href: `https://www.mapbox.com/about/maps`,
                children: Ct,
              }),
              (0, X.jsx)(`span`, { "aria-hidden": !0, children: xt }),
              (0, X.jsx)(_t, {
                href: `https://www.mapbox.com/legal/end-user-terms`,
                children: (0, X.jsx)(y, {
                  id: `chatgpt.contentReferences.map.attribution.terms`,
                  defaultMessage: `Terms`,
                  description: `Link to Mapbox's terms of service in map attribution`,
                }),
              }),
              (0, X.jsx)(`span`, { "aria-hidden": !0, children: St }),
              (0, X.jsx)(_t, {
                href: `http://www.openstreetmap.org/about`,
                children: wt,
              }),
            ],
          })
        : null),
      (t[14] = r),
      (t[15] = m));
  let h;
  return (
    t[16] !== s || t[17] !== f || t[18] !== m
      ? ((h = (0, X.jsxs)(`div`, { className: s, children: [f, m] })),
        (t[16] = s),
        (t[17] = f),
        (t[18] = m),
        (t[19] = h))
      : (h = t[19]),
    h
  );
}
function _t(e) {
  let t = (0, vt.c)(3),
    { children: n, href: r } = e,
    i;
  return (
    t[0] !== n || t[1] !== r
      ? ((i = (0, X.jsx)(qe, {
          className: `cursor-interaction underline decoration-current underline-offset-2 hover:text-default`,
          href: r,
          initiator: `markdown_link_click`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
var vt, yt, X, bt, xt, St, Ct, wt;
function Tt() {
  return (Tt = e(() => {
    ((vt = _e()),
      d(),
      j(),
      (yt = ce()),
      b(),
      ee(),
      E(),
      ve(),
      Ke(),
      et(),
      (X = P()),
      (bt = `© `),
      (xt = ` `),
      (St = ` © `),
      (Ct = `Mapbox`),
      (wt = `OpenStreetMap`));
  }))();
}
function Et(e, t, n = t?.contentReferences.indexOf(e) ?? -1) {
  let r = t?.contentReferenceMessageIds?.[n] ?? t?.messageId,
    i = t?.contentReferenceMessageStatuses?.[n],
    a =
      t?.contentReferenceMessageIds == null
        ? n
        : t.contentReferenceMessageIds.slice(0, n).filter((e) => e === r)
            .length;
  return Ge(
    e,
    r == null || n < 0 || t == null
      ? void 0
      : {
          messageId: r,
          referenceIndex: a,
          widgets: t.dilViewState?.widgets,
          preferResolvedData:
            i == null ? !t.isStreaming : i === `finished_successfully`,
        },
  );
}
function Dt() {
  return (Dt = e(() => {
    L();
  }))();
}
function Ot(e, t, n, i, a) {
  let { turnContext: o } = t,
    s = M(n.id) ?? void 0,
    c = t.reference;
  if (s != null) {
    let e = (e) => [...Fe(e, Et(e, o)), ...ct(e)].some((e) => e.id === s);
    c =
      (c != null && e(c) ? c : void 0) ??
      o.contentReferences.find(e) ??
      o.contentReferences.find(
        (e) => e.type === `entity` && r(e.entity_data)?.id === s,
      ) ??
      t.reference;
  }
  let l = c == null ? -1 : o.contentReferences.indexOf(c),
    u =
      o.contentReferenceMessageIds?.[l] ??
      (c === t.reference ? t.mapMessageId : void 0) ??
      o.messageId,
    d =
      u == null ? void 0 : e.get(Ee, o.conversationId)?.[u]?.message?.metadata;
  nt(e, {
    actionType: Xe.CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED,
    entityAffordance:
      i === `marker`
        ? Je.CHATGPT_ENTITY_AFFORDANCE_MAP_MARKER
        : Je.CHATGPT_ENTITY_AFFORDANCE_MAP_LIST,
    entityId: s,
    entityCategory: M(n.category) ?? `local_business`,
    conversationId: o.browserConversationId ?? o.conversationId,
    messageId: u,
    assistantMessageId: o.messageId ?? u,
    contentReferenceStartIndex:
      typeof c?.start_idx == `number` ? he(c.start_idx) : void 0,
    contentReferenceType:
      c?.type === `client_defined_widget` ? `map` : (M(c?.type) ?? void 0),
    surfaceLocation: a,
    isGenui:
      (c?.type === `client_defined_widget` && c.category === `map`) ||
      r(r(d?.model_dil)?.dil)?.type != null ||
      d?.model_dil_v2 != null ||
      d?.genui_refresh != null,
  });
}
function kt() {
  return (kt = e(() => {
    (q(), ge(), F(), U(), tt(), ht(), Dt());
  }))();
}
var At, jt;
function Mt() {
  return (Mt = e(() => {
    ((At = `_transition_esjpm_1`), (jt = { transition: At }));
  }))();
}
function Nt({
  triggerId: e,
  conversationId: t,
  reducedMotion: n,
  update: r,
  onSuperseded: i,
}) {
  if (
    (Ft?.transition.skipTransition(),
    Ft?.cleanup(),
    (Ft = null),
    n || typeof document.startViewTransition != `function`)
  ) {
    r();
    return;
  }
  let a =
      document.getElementById(e)?.closest(`[data-immersive-map-inline]`) ??
      null,
    o = [],
    s = () => {
      let e = document.querySelector(`[data-immersive-map-fullscreen]`),
        n = e ?? a,
        r =
          e?.querySelector(`[data-map-transition="composer"]`) ??
          Array.from(
            document.querySelectorAll(`[data-map-composer-conversation]`),
          ).find((e) => e.dataset.mapComposerConversation === t),
        i = {
          "immersive-map-canvas": n?.querySelector(
            `[data-map-transition="map"]`,
          ),
          "immersive-map-results": n?.querySelector(
            `[data-map-transition="results"], [role="list"]`,
          ),
          "immersive-map-composer": r?.querySelector(`[data-composer-body]`),
          "immersive-map-composer-input": r?.querySelector(
            `[contenteditable="true"]`,
          ),
          "immersive-map-composer-controls": r?.querySelector(
            `[data-composer-footer-responsive]`,
          ),
        };
      for (let [e, t] of Object.entries(i))
        if (t != null) {
          let n = t.style.viewTransitionName;
          ((t.style.viewTransitionName = e),
            o.push(() => {
              t.style.viewTransitionName = n;
            }));
        }
    },
    c = () => {
      o.splice(0).forEach((e) => e());
    },
    l = () => {
      (c(), document.documentElement.classList.remove(jt.transition));
    },
    u = !1,
    d = !1,
    f = () => {
      !u && !d && ((u = !0), (0, Pt.flushSync)(r));
    };
  (document.documentElement.classList.add(jt.transition), s());
  try {
    let e = document.startViewTransition(() => {
        d || (c(), f(), s());
      }),
      t = {
        transition: e,
        cleanup: () => {
          ((d = !0), u || i?.(), l());
        },
      };
    ((Ft = t), e.ready.catch(() => {}));
    let n = () => {
      Ft === t && (l(), (Ft = null));
    };
    e.finished.then(n, n);
  } catch (e) {
    if ((l(), u)) throw e;
    f();
  }
}
var Pt, Ft;
function It() {
  return (It = e(() => {
    ((Pt = w()), Mt(), (Ft = null));
  }))();
}
function Lt(e, { fastPathEnabled: t }) {
  let { reference: n, turnContext: r } = e,
    i = n == null ? [] : Fe(n, Et(n, r)),
    a = n == null ? [] : ct(n),
    o = t ? (r.contentReferences.map(ct).find((e) => e.length > 0) ?? []) : [],
    s = r.contentReferences.flatMap((e, t) => {
      let n = r.contentReferenceMessageIds?.[t];
      if (
        e.type !== `entity` ||
        (n != null && n !== r.messageId) ||
        typeof e.category != `string` ||
        !Oe(e.category)
      )
        return [];
      let i = z.safeParse(e.entity_data);
      return i.success
        ? Fe({
            type: `map`,
            entities: [
              {
                entity: i.data,
                category: e.category,
                extra_params: e.extra_params,
                notes: e.notes,
              },
            ],
          })
        : [];
    }),
    c = new Map([...o, ...a, ...(0, zt.default)(i, Y)].map((e) => [Y(e), e])),
    l = new Set(i.map(Y)),
    u = new Map(s.map((e) => [Y(e), e])),
    d = (0, zt.default)([...s.filter((e) => !l.has(Y(e))), ...i], J).map(
      (e) => {
        let t = Y(e),
          n = u.get(t) ?? e,
          r = typeof e.mapEntityId == `string` ? e : c.get(t);
        return r == null || r === n
          ? e
          : {
              ...r,
              ...n,
              latitude: n.latitude ?? r.latitude,
              longitude: n.longitude ?? r.longitude,
              mapEntityId: r.mapEntityId ?? n.mapEntityId,
              mapIcon: r.mapIcon ?? n.mapIcon,
              mapLabel: r.mapLabel ?? n.mapLabel,
              mapCarouselCard: r.mapCarouselCard ?? n.mapCarouselCard,
              notes: Rt(r) ? r.notes : n.notes,
              extra_params:
                n.extra_params == null
                  ? r.extra_params
                  : { ...r.extra_params, ...n.extra_params },
            };
      },
    ),
    f = new Set(d.map(Y)),
    p = (0, zt.default)([...a, ...o], Y).filter((e) => !f.has(Y(e)));
  return {
    preferred: d.sort((e, t) => Number(Rt(t)) - Number(Rt(e))),
    additional: p.sort((e, t) => Number(Rt(t)) - Number(Rt(e))),
  };
}
function Rt(e) {
  return typeof e.notes == `string` && e.notes.trim().length > 0;
}
var zt;
function Bt() {
  return (Bt = e(() => {
    ((zt = t(de(), 1)), F(), W(), ht(), Dt());
  }))();
}
function Vt(e, t) {
  let n = [],
    r = [];
  function i() {
    let e =
      (0, Gt.default)(r, (e) => e.author.role === `assistant` && !oe(e)) ??
      r.at(-1);
    if (e?.id == null) return;
    let i = e.id,
      a = r.flatMap((e) =>
        Re(e.metadata).map((t) => ({
          messageId: e.id ?? i,
          message: e,
          reference: t,
        })),
      ),
      o = (0, Gt.default)(
        a,
        ({ reference: e }) =>
          e.type === `map` ||
          e.type === `businesses_map` ||
          (e.type === `client_defined_widget` && e.category === `map`),
      ),
      s =
        e.author.role === `assistant` &&
        e.recipient === `all` &&
        e.content.content_type === `text` &&
        e.status === `finished_successfully`;
    n.push({
      isComplete: s,
      mapMessageId: o?.messageId,
      responseMessageId: r[0]?.id ?? i,
      reference: o?.reference ?? null,
      turnContext: {
        ...t,
        isStreaming: !s,
        dilViewState: H(o?.message.metadata) ?? H(e.metadata),
        contentReferences: a.map(({ reference: e }) => e),
        contentReferenceMessageIds: a.map(({ messageId: e }) => e),
        contentReferenceMessageStatuses: a.map(({ message: e }) => e.status),
        messageId: i,
        turnId: G(e) ?? void 0,
      },
    });
  }
  for (let t of e)
    ze(t)
      ? (i(), (r = []))
      : (t.author.role === `assistant` || t.author.role === `tool`) &&
        r.push(t);
  return (
    i(),
    {
      history: n.filter(
        (e) =>
          e.reference != null ||
          Lt(e, { fastPathEnabled: !1 }).preferred.length > 0,
      ),
      latest: n.at(-1),
    }
  );
}
function Ht(e, t, n, { fastPathEnabled: r } = { fastPathEnabled: !1 }) {
  if (t == null) return e;
  let i = Lt(t, { fastPathEnabled: r });
  return i.preferred.length > 0 ||
    (r && i.additional.length > 0) ||
    (!n && t.isComplete === !0)
    ? t
    : e;
}
function Ut(e, { followResponse: t } = { followResponse: !1 }) {
  return t
    ? `response:${e.responseMessageId ?? e.turnContext.messageId}`
    : [
        e.mapMessageId ??
          e.turnContext.contentReferenceMessageIds?.[
            e.reference == null
              ? -1
              : e.turnContext.contentReferences.indexOf(e.reference)
          ] ??
          e.turnContext.messageId,
        e.reference?.type,
        e.reference?.start_idx,
      ].join(`:`);
}
function Wt(e, t) {
  if (e.reference == null)
    return (
      t.find((t) => t.turnContext.messageId === e.turnContext.messageId) ?? e
    );
  for (let n of t) {
    let t = n.turnContext.contentReferences.findIndex(
      (t, r) =>
        n.turnContext.contentReferenceMessageIds?.[r] ===
          (e.mapMessageId ?? e.turnContext.messageId) &&
        t.type === e.reference?.type &&
        t.start_idx === e.reference?.start_idx,
    );
    if (t >= 0)
      return {
        ...n,
        mapMessageId: n.turnContext.contentReferenceMessageIds?.[t],
        reference: n.turnContext.contentReferences[t] ?? null,
      };
  }
  return e;
}
var Gt;
function Kt() {
  return (Kt = e(() => {
    ((Gt = t(fe(), 1)), F(), Me(), He(), Bt());
  }))();
}
function qt(e, t) {
  if (t == null) return null;
  let n = Math.max(1, Math.round(t / 60));
  if (n <= 60)
    return e.formatNumber(n, {
      style: `unit`,
      unit: `minute`,
      unitDisplay: `short`,
    });
  let r = [];
  for (let [t, i] of [
    [`week`, 10080],
    [`day`, 1440],
    [`hour`, 60],
    [`minute`, 1],
  ]) {
    let a = Math.floor(n / i);
    if (
      a !== 0 &&
      (r.push(
        e.formatNumber(a, {
          style: `unit`,
          unit: t,
          unitDisplay: t === `minute` ? `short` : `long`,
        }),
      ),
      (n %= i),
      r.length === 2)
    )
      break;
  }
  return e.formatList(r, { type: `unit`, style: `short` });
}
function Jt() {
  return (Jt = e(() => {}))();
}
var Yt, Xt, Zt, Qt;
function $t() {
  return ($t = e(() => {
    ((Yt = `_results_4ip5y_2`),
      (Xt = `_card_4ip5y_28`),
      (Zt = `_fullscreen_4ip5y_38`),
      (Qt = { results: Yt, card: Xt, fullscreen: Zt }));
  }))();
}
function en(e) {
  let t = (0, nn.c)(13),
    { as: n, ref: r, children: i, isFullscreen: a, label: o } = e,
    s = (0, rn.useRef)(null),
    c = a && Qt.fullscreen,
    l;
  t[0] === c
    ? (l = t[1])
    : ((l = p(Qt.results, c, `m-0 min-h-0 list-none`)), (t[0] = c), (t[1] = l));
  let u;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (e) => {
        s.current?.didDrag &&
          (e.preventDefault(), e.stopPropagation(), (s.current = null));
      }),
      (t[2] = u))
    : (u = t[2]);
  let d, f, m, h;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (e) => {
        e.pointerType === `mouse` &&
          e.button === 0 &&
          e.currentTarget.scrollWidth > e.currentTarget.clientWidth &&
          (s.current = {
            pointerId: e.pointerId,
            startX: e.clientX,
            scrollLeft: e.currentTarget.scrollLeft,
            didDrag: !1,
          });
      }),
      (f = (e) => {
        if (e.buttons !== 1) {
          s.current = null;
          return;
        }
        let t = s.current;
        if (t == null || t.pointerId !== e.pointerId) return;
        let n = e.clientX - t.startX;
        (!t.didDrag && Math.abs(n) < 4) ||
          (t.didDrag ||
            ((t.didDrag = !0), e.currentTarget.setPointerCapture(e.pointerId)),
          e.preventDefault(),
          (e.currentTarget.scrollLeft = t.scrollLeft - n));
      }),
      (m = (e) => {
        let t = s.current;
        t != null &&
          t.pointerId === e.pointerId &&
          (t.didDrag && e.currentTarget.releasePointerCapture(e.pointerId),
          (t.pointerId = null));
      }),
      (h = () => {
        s.current = null;
      }),
      (t[3] = d),
      (t[4] = f),
      (t[5] = m),
      (t[6] = h))
    : ((d = t[3]), (f = t[4]), (m = t[5]), (h = t[6]));
  let g;
  return (
    t[7] !== n || t[8] !== i || t[9] !== o || t[10] !== r || t[11] !== l
      ? ((g = (0, an.jsx)(n, {
          ref: r,
          className: l,
          "aria-label": o,
          role: `list`,
          onClickCapture: u,
          onDragStart: tn,
          onPointerDown: d,
          onPointerMove: f,
          onPointerUp: m,
          onPointerCancel: h,
          children: i,
        })),
        (t[7] = n),
        (t[8] = i),
        (t[9] = o),
        (t[10] = r),
        (t[11] = l),
        (t[12] = g))
      : (g = t[12]),
    g
  );
}
function tn(e) {
  return e.preventDefault();
}
var nn, rn, an;
function on() {
  return (on = e(() => {
    ((nn = _e()), j(), (rn = ce()), $t(), (an = P()));
  }))();
}
function sn(e) {
  let t = (0, fn.c)(21),
    {
      contentReferenceIndex: r,
      isFullscreen: i,
      isLoading: a,
      onOpenEntity: s,
      onHoverBusiness: l,
      places: d,
      onPlacesShown: f,
      route: m,
      selectedBusinessKey: h,
      selectedCardKey: g,
    } = e,
    _ = a !== void 0 && a,
    v = me(u),
    b = te(),
    x = Be(),
    S = o(),
    ee = (0, pn.useRef)(null),
    C = st(m, d.map(J)),
    w;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = () => {
        ee.current?.scrollIntoView({ block: `nearest`, inline: `nearest` });
      }),
      (t[0] = w))
    : (w = t[0]);
  let T;
  (t[1] !== h || t[2] !== g
    ? ((T = [h, g]), (t[1] = h), (t[2] = g), (t[3] = T))
    : (T = t[3]),
    (0, pn.useEffect)(w, T));
  let E = en,
    D;
  t[4] === b
    ? (D = t[5])
    : ((D = b.formatMessage({
        id: `chatgpt.contentReferences.map.results`,
        defaultMessage: `Map places`,
        description: `Accessible name of the scrollable business cards displayed on the places map`,
      })),
      (t[4] = b),
      (t[5] = D));
  let O = c,
    k = d.map((e, t) => {
      let a = J(e),
        o = ot(d, t, C),
        c = m?.legs[o - 1],
        u = m == null ? a : `${a}:${o}`,
        _ =
          g == null ? h === a && d.findIndex((e) => J(e) === a) === t : g === u,
        y = dn({
          duration: qt(b, c?.duration_seconds),
          index: t,
          route: m,
          total: d.length,
        });
      return (0, Z.jsx)(
        ln,
        {
          ref: _ ? ee : void 0,
          className: p(
            Qt.card,
            i ? `w-4/5 max-w-80 md:w-full md:max-w-none` : `w-80 max-w-full`,
          ),
          onMouseEnter: () => l?.(a),
          onMouseLeave: () => l?.(null),
          onFocus: () => l?.(a, !1),
          onBlur: () => l?.(null, !1),
          role: `listitem`,
          place: e,
          onShown: f == null ? void 0 : (e) => f([e]),
          initial: S || !i ? !1 : { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 },
          transition: { duration: S ? 0 : 150 / 1e3 },
          children: (0, Z.jsx)(mt, {
            contentReferenceIndex: r,
            isSelected: _,
            mapContextLabel: y,
            onOpenEntity: () => {
              if (!i && x != null) {
                let i = v.get(Ce, x.conversationId) ?? void 0;
                (n(v, Ie, {
                  conversationId: i,
                  entityId: typeof e.id == `string` ? e.id : void 0,
                  entityName: e.name,
                  entityIndex: he(t),
                }),
                  n(v, Ve, {
                    conversationId: i,
                    messageId: x.contentReferenceMessageIds?.[r] ?? x.messageId,
                    entityId: typeof e.id == `string` ? e.id : void 0,
                    source:
                      Ne.CHATGPT_PLACES_ENTITY_DETAILS_SOURCE_BUSINESS_LIST,
                  }));
              }
              s(e, u);
            },
            place: e,
            presentation: `card`,
          }),
        },
        u,
      );
    }),
    A;
  t[6] !== O || t[7] !== k
    ? ((A = (0, Z.jsx)(O, { initial: !1, children: k })),
      (t[6] = O),
      (t[7] = k),
      (t[8] = A))
    : (A = t[8]);
  let j;
  t[9] === _
    ? (j = t[10])
    : ((j =
        _ &&
        (0, Z.jsx)(`div`, {
          className: `sr-only`,
          role: `status`,
          children: (0, Z.jsx)(y, {
            id: `chatgpt.map.loadingPlaces`,
            defaultMessage: `Searching for places…`,
            description: `Screen reader status while a search for businesses in the fullscreen map is still generating results`,
          }),
        })),
      (t[9] = _),
      (t[10] = j));
  let ne;
  t[11] !== _ || t[12] !== d.length
    ? ((ne = _ && Array.from({ length: d.length === 0 ? 4 : 2 }, cn)),
      (t[11] = _),
      (t[12] = d.length),
      (t[13] = ne))
    : (ne = t[13]);
  let M;
  return (
    t[14] !== E ||
    t[15] !== i ||
    t[16] !== ne ||
    t[17] !== D ||
    t[18] !== A ||
    t[19] !== j
      ? ((M = (0, Z.jsxs)(E, {
          as: `div`,
          isFullscreen: i,
          label: D,
          children: [A, j, ne],
        })),
        (t[14] = E),
        (t[15] = i),
        (t[16] = ne),
        (t[17] = D),
        (t[18] = A),
        (t[19] = j),
        (t[20] = M))
      : (M = t[20]),
    M
  );
}
function cn(e, t) {
  return (0, Z.jsxs)(
    `div`,
    {
      className: p(
        Qt.card,
        `flex w-4/5 max-w-80 items-center gap-3 p-4 md:w-full md:max-w-none`,
      ),
      "aria-hidden": !0,
      children: [
        (0, Z.jsx)(R, { size: `thumbnail`, variant: `chatgpt` }),
        (0, Z.jsx)(Te, { lines: 3, variant: `chatgpt` }),
      ],
    },
    `loading-${t}`,
  );
}
function ln(e) {
  let t = (0, fn.c)(23),
    n,
    r,
    i,
    o;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (o = t[4]))
    : (({ onShown: n, place: r, ref: o, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = o));
  let s = a(),
    c = (0, pn.useRef)(null),
    u;
  t[5] !== n || t[6] !== r
    ? ((u = (e) => {
        e.some(un) && n?.(r);
      }),
      (t[5] = n),
      (t[6] = r),
      (t[7] = u))
    : (u = t[7]);
  let d = (0, pn.useEffectEvent)(u),
    f = n != null,
    p;
  t[8] !== s || t[9] !== d || t[10] !== f
    ? ((p = () => {
        if (!s || !f || c.current == null) return;
        let e = new IntersectionObserver((e) => d(e), { threshold: 0 });
        return (e.observe(c.current), () => e.disconnect());
      }),
      (t[8] = s),
      (t[9] = d),
      (t[10] = f),
      (t[11] = p))
    : (p = t[11]);
  let m;
  (t[12] !== s || t[13] !== r || t[14] !== f
    ? ((m = [s, r, f]), (t[12] = s), (t[13] = r), (t[14] = f), (t[15] = m))
    : (m = t[15]),
    (0, pn.useEffect)(p, m));
  let h;
  t[16] === o ? (h = t[17]) : ((h = l(c, o)), (t[16] = o), (t[17] = h));
  let g = !s,
    _ = !s || void 0,
    v;
  return (
    t[18] !== i || t[19] !== h || t[20] !== g || t[21] !== _
      ? ((v = (0, Z.jsx)(D.div, { ...i, ref: h, inert: g, "aria-hidden": _ })),
        (t[18] = i),
        (t[19] = h),
        (t[20] = g),
        (t[21] = _),
        (t[22] = v))
      : (v = t[22]),
    v
  );
}
function un(e) {
  return e.isIntersecting;
}
function dn({ duration: e, index: t, route: n, total: r }) {
  return n == null
    ? null
    : e == null
      ? t === 0
        ? (0, Z.jsx)(y, {
            id: `chatgpt.places.route_stops.card.role.start`,
            defaultMessage: `Start here`,
            description: `Role label on the first place in the ordered route`,
          })
        : t === r - 1
          ? (0, Z.jsx)(y, {
              id: `chatgpt.places.route_stops.card.role.destination`,
              defaultMessage: `Destination`,
              description: `Role label on the final place in the ordered route`,
            })
          : (0, Z.jsx)(y, {
              id: `chatgpt.places.route_stops.card.role.intermediate`,
              defaultMessage: `Stop {stopNumber}`,
              description: `Role label on an intermediate route stop; stopNumber is its one-based route position`,
              values: { stopNumber: t + 1 },
            })
      : (0, Z.jsx)(y, {
          id: `chatgpt.places.route_stops.card.incoming_leg_duration`,
          defaultMessage: `{routeMode, select, walking {Walk} cycling {Bike} transit {Transit} other {Drive}} ~{duration}`,
          description: `Travel mode and approximate time from the preceding stop to this destination card in the map carousel; duration is localized`,
          values: { routeMode: n.route_mode, duration: e },
        });
}
var fn, pn, Z;
function mn() {
  return (mn = e(() => {
    ((fn = _e()),
      B(),
      ge(),
      j(),
      x(),
      be(),
      pe(),
      le(),
      (pn = ce()),
      b(),
      Ue(),
      Se(),
      N(),
      g(),
      m(),
      k(),
      U(),
      K(),
      ut(),
      ht(),
      on(),
      $t(),
      (Z = P()));
  }))();
}
function hn(e) {
  let t = (0, jn.c)(17),
    {
      contentReferenceIndex: n,
      enableFullscreen: r,
      showEmptyMap: i,
      ignoreCoordinateOutliers: a,
      fallbackCenter: o,
      isStreaming: s,
      reference: c,
      events: l,
    } = e,
    u = r === void 0 || r,
    d = i !== void 0 && i,
    f = a !== void 0 && a;
  switch (Cn(c)) {
    case `map`:
    case `businesses_map`: {
      let e;
      return (
        t[0] !== n ||
        t[1] !== u ||
        t[2] !== l ||
        t[3] !== o ||
        t[4] !== f ||
        t[5] !== c ||
        t[6] !== d
          ? ((e = (0, $.jsx)(gn, {
              contentReferenceIndex: n,
              enableFullscreen: u,
              showEmptyMap: d,
              ignoreCoordinateOutliers: f,
              fallbackCenter: o,
              reference: c,
              events: l,
            })),
            (t[0] = n),
            (t[1] = u),
            (t[2] = l),
            (t[3] = o),
            (t[4] = f),
            (t[5] = c),
            (t[6] = d),
            (t[7] = e))
          : (e = t[7]),
        e
      );
    }
    case `client_defined_widget`: {
      let e;
      return (
        t[8] !== n ||
        t[9] !== u ||
        t[10] !== l ||
        t[11] !== o ||
        t[12] !== f ||
        t[13] !== s ||
        t[14] !== c ||
        t[15] !== d
          ? ((e =
              c.category === `map`
                ? (0, $.jsx)(gn, {
                    contentReferenceIndex: n,
                    enableFullscreen: u,
                    showEmptyMap: d,
                    ignoreCoordinateOutliers: f,
                    fallbackCenter: o,
                    isStreaming: s,
                    reference: c,
                    events: l,
                  })
                : null),
            (t[8] = n),
            (t[9] = u),
            (t[10] = l),
            (t[11] = o),
            (t[12] = f),
            (t[13] = s),
            (t[14] = c),
            (t[15] = d),
            (t[16] = e))
          : (e = t[16]),
        e
      );
    }
    case null:
      return null;
    default:
      return null;
  }
}
function gn(e) {
  let t = (0, jn.c)(118),
    {
      contentReferenceIndex: r,
      enableFullscreen: i,
      showEmptyMap: a,
      ignoreCoordinateOutliers: o,
      fallbackCenter: c,
      isStreaming: l,
      reference: u,
      events: d,
    } = e,
    f = l !== void 0 && l,
    m = me(s),
    g = (0, Q.useRef)(null),
    _ = te(),
    y;
  t[0] === _
    ? (y = t[1])
    : ((y = _.formatMessage({
        id: `chatgpt.contentReferences.map.expand`,
        defaultMessage: `Expand map`,
        description: `Button that opens the places map fullscreen`,
      })),
      (t[0] = _),
      (t[1] = y));
  let b = y,
    x = Be(),
    S = ne(`3194776735`),
    ee = xe(ke),
    C = (0, Q.useId)(),
    w;
  t[2] !== u || t[3] !== x
    ? ((w = x == null ? `` : Ut({ reference: u, turnContext: x })),
      (t[2] = u),
      (t[3] = x),
      (t[4] = w))
    : (w = t[4]);
  let T = w,
    E;
  t[5] !== ee || t[6] !== T
    ? ((E = ee != null && Ut(ee.source) === T),
      (t[5] = ee),
      (t[6] = T),
      (t[7] = E))
    : (E = t[7]);
  let D = E,
    O = se(we, T),
    [k, A] = (0, Q.useState)(null),
    [j, M] = (0, Q.useState)(!1),
    [ie, oe] = (0, Q.useState)(0),
    [N, ce] = (0, Q.useState)(null),
    [P, le] = (0, Q.useState)(null),
    [ue, de] = (0, Q.useState)(null),
    [fe, pe] = (0, Q.useState)(null),
    he = (0, Q.useRef)(O),
    ge = (0, Q.useRef)(null),
    _e,
    ve;
  (t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_e = () => () => ge.current?.abort()),
      (ve = []),
      (t[8] = _e),
      (t[9] = ve))
    : ((_e = t[8]), (ve = t[9])),
    (0, Q.useEffect)(_e, ve));
  let ye, be;
  (t[10] === O
    ? ((ye = t[11]), (be = t[12]))
    : ((ye = () => {
        he.current = O;
      }),
      (be = [O]),
      (t[10] = O),
      (t[11] = ye),
      (t[12] = be)),
    (0, Q.useLayoutEffect)(ye, be));
  let Se, F, I, L, R, z, B, V, H, Te, Ee, De, Oe, U, je, Me, W, Ne, G;
  if (
    t[13] !== r ||
    t[14] !== i ||
    t[15] !== d ||
    t[16] !== c ||
    t[17] !== fe ||
    t[18] !== o ||
    t[19] !== D ||
    t[20] !== f ||
    t[21] !== S ||
    t[22] !== u ||
    t[23] !== ie ||
    t[24] !== m ||
    t[25] !== N ||
    t[26] !== P ||
    t[27] !== k ||
    t[28] !== ue ||
    t[29] !== a ||
    t[30] !== C ||
    t[31] !== x
  ) {
    W = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      ((I = async () => {
        if (!S || x == null || D) return;
        ge.current?.abort();
        let e = new AbortController();
        ge.current = e;
        let t = !0;
        try {
          await Le();
        } catch {
          t = !1;
        }
        if (e.signal.aborted) return;
        pe(null);
        let i = x.contentReferenceMessageIds?.[r] ?? x.messageId,
          a = V != null || B.length === 1;
        Nt({
          triggerId: C,
          conversationId: x.conversationId,
          reducedMotion: !t || m.get(re),
          onSuperseded: () => e.abort(),
          update: () => {
            if (e.signal.aborted) return;
            ((ge.current = null),
              m.set(ke, {
                source: { reference: u, turnContext: x, mapMessageId: i },
                view: he.current,
                triggerId: C,
                ...(ue == null ? {} : { selectedPlace: ue }),
                ...(V == null ? {} : { selectedGroupKey: V.key }),
                ...(a && P != null ? { selectedCardKey: P } : {}),
              }));
            let t = m.get(Ce, x.conversationId) ?? void 0;
            n(m, We, {
              conversationId: t,
              messageId: i,
              entryPoint: Pe.CHATGPT_PLACES_ENTRY_POINT_MAP_WIDGET,
            });
          },
        });
      }),
        (G = Et(u, x, r)),
        (B = lt(u, G)));
      let e;
      (t[51] === k
        ? (e = t[52])
        : ((e = (e) => e.key === k), (t[51] = k), (t[52] = e)),
        (V = B.find(e)),
        (F = V == null ? B : [V]));
      let s = Fe(u, G);
      if (((z = ft(s, V)), !a && z.length === 0 && G == null)) {
        let e;
        (t[53] === u
          ? (e = t[54])
          : ((e = (0, $.jsx)(Qe, { reference: u })), (t[53] = u), (t[54] = e)),
          (W = e));
        break bb0;
      }
      ((H = !f && G?.carousel?.visibility !== `hidden`),
        (R = Ae(u) ?? Math.max(Dn(u, H), G?.min_height ?? 0)));
      let l = (0, Mn.default)(z.filter(kn), J);
      if (
        (!a && l.length === 0 && G == null) ||
        x?.shouldBlockExternalEgress === !0
      ) {
        W = (0, $.jsx)(`div`, {
          className: `my-3`,
          children: (0, $.jsx)(vn, { places: z }),
        });
        break bb0;
      }
      let h;
      (t[55] !== r || t[56] !== u || t[57] !== m || t[58] !== x
        ? ((h = (e, t, n) => {
            (x != null &&
              Ot(
                m,
                {
                  reference: u,
                  turnContext: x,
                  mapMessageId:
                    x.contentReferenceMessageIds?.[r] ?? x.messageId,
                },
                e,
                t,
                Ye.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_RESPONSE,
              ),
              ce(J(e)),
              le(n ?? null),
              de(e));
          }),
          (t[55] = r),
          (t[56] = u),
          (t[57] = m),
          (t[58] = x),
          (t[59] = h))
        : (h = t[59]),
        (L = h));
      let _ = c == null ? 1 : 10,
        v;
      t[60] !== c || t[61] !== a
        ? ((v = a ? (c ?? { lat: 0, lng: 0 }) : void 0),
          (t[60] = c),
          (t[61] = a),
          (t[62] = v))
        : (v = t[62]);
      let y;
      t[63] !== d || t[64] !== L
        ? ((y = (e) => {
            (d?.onPinClick?.(), L(e, `marker`));
          }),
          (t[63] = d),
          (t[64] = L),
          (t[65] = y))
        : (y = t[65]);
      let b;
      (t[66] === H
        ? (b = t[67])
        : ((b = H ? void 0 : { bottom: 20 }), (t[66] = H), (t[67] = b)),
        (Se = (0, $.jsx)(Bn, {
          contentReferenceIndex: r,
          conversationId: x?.conversationId,
          hoveredBusinessKey:
            V == null
              ? at(
                  l,
                  s.find((e) => J(e) === fe),
                )
              : fe,
          isFullscreen: !1,
          ignoreCoordinateOutliers: o,
          fallbackCenter: v,
          initialZoom: a && l.length === 0 ? _ : void 0,
          messageId: x?.contentReferenceMessageIds?.[r] ?? x?.messageId,
          onReady: d?.onReady,
          onUserMovementChange: M,
          onExpand: () => {
            (d?.onMapClick?.(), i && I());
          },
          onOpenEntity: y,
          places: l,
          resetViewKey: ie,
          routeGroups: F,
          selectedBusinessKey:
            V == null
              ? at(
                  l,
                  s.find((e) => J(e) === N),
                )
              : N,
          viewRef: he,
          viewportPadding: b,
        })),
        (Oe = p(
          $e.widget,
          `not-prose w-full`,
          G?.fill && `flex h-full min-h-0 flex-col`,
        )),
        (U = g),
        (je = `businesses-map-widget`),
        (Me = C),
        (De = p(On(u) && `pb-2`, G?.fill && `min-h-0 flex-1`)),
        (Te = p(In, $e.frame, G?.fill && `h-full`)),
        (Ee = G?.fill ? void 0 : { maxHeight: R }),
        (Ne = p($e.frame, `bg-surface-secondary`, G?.fill && `h-full`)));
    }
    ((t[13] = r),
      (t[14] = i),
      (t[15] = d),
      (t[16] = c),
      (t[17] = fe),
      (t[18] = o),
      (t[19] = D),
      (t[20] = f),
      (t[21] = S),
      (t[22] = u),
      (t[23] = ie),
      (t[24] = m),
      (t[25] = N),
      (t[26] = P),
      (t[27] = k),
      (t[28] = ue),
      (t[29] = a),
      (t[30] = C),
      (t[31] = x),
      (t[32] = Se),
      (t[33] = F),
      (t[34] = I),
      (t[35] = L),
      (t[36] = R),
      (t[37] = z),
      (t[38] = B),
      (t[39] = V),
      (t[40] = H),
      (t[41] = Te),
      (t[42] = Ee),
      (t[43] = De),
      (t[44] = Oe),
      (t[45] = U),
      (t[46] = je),
      (t[47] = Me),
      (t[48] = W),
      (t[49] = Ne),
      (t[50] = G));
  } else
    ((Se = t[32]),
      (F = t[33]),
      (I = t[34]),
      (L = t[35]),
      (R = t[36]),
      (z = t[37]),
      (B = t[38]),
      (V = t[39]),
      (H = t[40]),
      (Te = t[41]),
      (Ee = t[42]),
      (De = t[43]),
      (Oe = t[44]),
      (U = t[45]),
      (je = t[46]),
      (Me = t[47]),
      (W = t[48]),
      (Ne = t[49]),
      (G = t[50]));
  if (W !== Symbol.for(`react.early_return_sentinel`)) return W;
  let Ie;
  t[68] !== R || t[69] !== G?.fill
    ? ((Ie = G?.fill ? void 0 : { height: R }),
      (t[68] = R),
      (t[69] = G?.fill),
      (t[70] = Ie))
    : (Ie = t[70]);
  let Re;
  t[71] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Re = p(
        $e.frame,
        $e.viewport,
        `relative isolate h-full overflow-hidden`,
      )),
      (t[71] = Re))
    : (Re = t[71]);
  let ze = D ? null : Se,
    Ve;
  t[72] !== F ||
  t[73] !== D ||
  t[74] !== B ||
  t[75] !== V ||
  t[76] !== j ||
  t[77] !== G?.groups_title
    ? ((Ve =
        !D &&
        (0, $.jsxs)(`div`, {
          className: `absolute start-3 top-3 z-20 flex items-center gap-2`,
          children: [
            (0, $.jsx)(rt, {
              groups: B,
              groupsTitle: G?.groups_title,
              selectedGroupKey: V?.key ?? null,
              onSelectGroup: (e) => {
                (A(e), M(!1), ce(null), le(null), de(null), pe(null));
              },
            }),
            F.length === 1 && (0, $.jsx)(pt, { route: F[0].route }),
            j &&
              (0, $.jsx)(dt, {
                onClick: () => {
                  (ce(null), pe(null), M(!1), oe(_n));
                },
              }),
          ],
        })),
      (t[72] = F),
      (t[73] = D),
      (t[74] = B),
      (t[75] = V),
      (t[76] = j),
      (t[77] = G?.groups_title),
      (t[78] = Ve))
    : (Ve = t[78]);
  let He;
  t[79] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((He = (0, $.jsx)(`div`, {
        className: p(
          $e.frame,
          `pointer-events-none absolute inset-0 z-2 ring-1 ring-border/50 ring-inset`,
        ),
      })),
      (t[79] = He))
    : (He = t[79]);
  let K;
  t[80] !== r ||
  t[81] !== F ||
  t[82] !== d ||
  t[83] !== L ||
  t[84] !== D ||
  t[85] !== z ||
  t[86] !== N ||
  t[87] !== P ||
  t[88] !== H
    ? ((K =
        !D &&
        (0, $.jsxs)(`div`, {
          className: `pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col`,
          children: [
            (0, $.jsx)(gt, { isFullscreen: !1 }),
            H &&
              (0, $.jsx)(sn, {
                contentReferenceIndex: r,
                isFullscreen: !1,
                onHoverBusiness: pe,
                onPlacesShown: d?.onCardsShown,
                onOpenEntity: (e, t) => {
                  (d?.onCardClick?.(), L(e, `list`, t));
                },
                places: z,
                selectedBusinessKey: N,
                selectedCardKey: P,
                route: F.length === 1 ? F[0].route : null,
              }),
          ],
        })),
      (t[80] = r),
      (t[81] = F),
      (t[82] = d),
      (t[83] = L),
      (t[84] = D),
      (t[85] = z),
      (t[86] = N),
      (t[87] = P),
      (t[88] = H),
      (t[89] = K))
    : (K = t[89]);
  let Ue;
  t[90] !== i || t[91] !== b || t[92] !== I || t[93] !== S || t[94] !== C
    ? ((Ue =
        S &&
        i &&
        (0, $.jsx)(`div`, {
          className: `absolute end-3 top-3 z-20`,
          children: (0, $.jsx)(ae, {
            tooltipContent: b,
            children: (0, $.jsx)(v, {
              id: C,
              "aria-label": b,
              color: `mapSurface`,
              radius: `full`,
              size: `inputIcon`,
              onClick: () => void I(),
              children: (0, $.jsx)(h, {}),
            }),
          }),
        })),
      (t[90] = i),
      (t[91] = b),
      (t[92] = I),
      (t[93] = S),
      (t[94] = C),
      (t[95] = Ue))
    : (Ue = t[95]);
  let Ge;
  t[96] !== ze || t[97] !== Ve || t[98] !== K || t[99] !== Ue
    ? ((Ge = (0, $.jsxs)(`div`, {
        className: Re,
        children: [ze, Ve, He, K, Ue],
      })),
      (t[96] = ze),
      (t[97] = Ve),
      (t[98] = K),
      (t[99] = Ue),
      (t[100] = Ge))
    : (Ge = t[100]);
  let Ke;
  t[101] !== Ie || t[102] !== Ge || t[103] !== Ne
    ? ((Ke = (0, $.jsx)(`div`, { className: Ne, style: Ie, children: Ge })),
      (t[101] = Ie),
      (t[102] = Ge),
      (t[103] = Ne),
      (t[104] = Ke))
    : (Ke = t[104]);
  let qe;
  t[105] !== Te || t[106] !== Ee || t[107] !== Ke
    ? ((qe = (0, $.jsx)(`div`, { className: Te, style: Ee, children: Ke })),
      (t[105] = Te),
      (t[106] = Ee),
      (t[107] = Ke),
      (t[108] = qe))
    : (qe = t[108]);
  let q;
  t[109] !== De || t[110] !== qe
    ? ((q = (0, $.jsx)(`div`, { className: De, children: qe })),
      (t[109] = De),
      (t[110] = qe),
      (t[111] = q))
    : (q = t[111]);
  let Je;
  return (
    t[112] !== Oe ||
    t[113] !== U ||
    t[114] !== je ||
    t[115] !== Me ||
    t[116] !== q
      ? ((Je = (0, $.jsx)(`div`, {
          className: Oe,
          ref: U,
          "data-testid": je,
          "data-immersive-map-inline": Me,
          children: q,
        })),
        (t[112] = Oe),
        (t[113] = U),
        (t[114] = je),
        (t[115] = Me),
        (t[116] = q),
        (t[117] = Je))
      : (Je = t[117]),
    Je
  );
}
function _n(e) {
  return e + 1;
}
function vn(e) {
  let t = (0, jn.c)(5),
    { places: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, $.jsx)(`div`, {
        className: `font-medium text-default`,
        children: (0, $.jsx)(y, {
          id: `chatgpt.contentReferences.localResults.title`,
          defaultMessage: `Local results`,
          description: `Title for a local business map content reference card`,
        }),
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  t[1] === n
    ? (i = t[2])
    : ((i = n.slice(0, 5).map(yn)), (t[1] = n), (t[2] = i));
  let a;
  return (
    t[3] === i
      ? (a = t[4])
      : ((a = (0, $.jsxs)(`div`, {
          className: `rounded-lg border border-subtle bg-surface-secondary/92 px-3 py-2 text-sm text-default`,
          "data-testid": `chatgpt-content-reference-card`,
          children: [
            r,
            (0, $.jsx)(`div`, {
              className: `mt-3 flex flex-col gap-2`,
              children: i,
            }),
          ],
        })),
        (t[3] = i),
        (t[4] = a)),
    a
  );
}
function yn(e, t) {
  return (0, $.jsx)(bn, { place: e }, `${e.name}-${String(t)}`);
}
function bn(e) {
  let t = (0, jn.c)(27),
    { place: n } = e,
    r;
  t[0] === n ? (r = t[1]) : ((r = wn(n)), (t[0] = n), (t[1] = r));
  let i = r,
    a;
  t[2] === n ? (a = t[3]) : ((a = Tn(n)), (t[2] = n), (t[3] = a));
  let o = a,
    s;
  t[4] === n.address
    ? (s = t[5])
    : ((s = An(n.address)), (t[4] = n.address), (t[5] = s));
  let c;
  t[6] === n.price_str
    ? (c = t[7])
    : ((c = An(n.price_str)), (t[6] = n.price_str), (t[7] = c));
  let l;
  t[8] !== o || t[9] !== s || t[10] !== c
    ? ((l = [s, o, c].filter(Sn)),
      (t[8] = o),
      (t[9] = s),
      (t[10] = c),
      (t[11] = l))
    : (l = t[11]);
  let u = l,
    d;
  t[12] === n ? (d = t[13]) : ((d = En(n)), (t[12] = n), (t[13] = d));
  let f = d,
    p;
  t[14] !== i || t[15] !== n.name
    ? ((p = i == null ? n.name : (0, $.jsx)(_t, { href: i, children: n.name })),
      (t[14] = i),
      (t[15] = n.name),
      (t[16] = p))
    : (p = t[16]);
  let m;
  t[17] === p
    ? (m = t[18])
    : ((m = (0, $.jsx)(`div`, {
        className: `font-medium text-default`,
        children: p,
      })),
      (t[17] = p),
      (t[18] = m));
  let h;
  t[19] === u
    ? (h = t[20])
    : ((h =
        u.length === 0
          ? null
          : (0, $.jsx)(`div`, {
              className: `mt-1 flex flex-wrap gap-x-1 text-secondary`,
              children: u.map(xn),
            })),
      (t[19] = u),
      (t[20] = h));
  let g;
  t[21] === f
    ? (g = t[22])
    : ((g =
        f == null
          ? null
          : (0, $.jsx)(`div`, {
              className: `mt-1 text-secondary`,
              children: f,
            })),
      (t[21] = f),
      (t[22] = g));
  let _;
  return (
    t[23] !== g || t[24] !== m || t[25] !== h
      ? ((_ = (0, $.jsxs)(`div`, {
          className: `rounded-md border border-subtle p-2`,
          children: [m, h, g],
        })),
        (t[23] = g),
        (t[24] = m),
        (t[25] = h),
        (t[26] = _))
      : (_ = t[26]),
    _
  );
}
function xn(e, t) {
  return (0, $.jsxs)(
    `span`,
    {
      children: [
        t === 0
          ? null
          : (0, $.jsx)(`span`, { "aria-hidden": !0, children: zn }),
        e,
      ],
    },
    e,
  );
}
function Sn(e) {
  return e != null;
}
function Cn(e) {
  return typeof e.type == `string` && e.type.length > 0 ? e.type : null;
}
function wn(e) {
  let t = An(e.provider_url) ?? An(e.website_url);
  return t == null ? null : (V(t) ?? null);
}
function Tn(e) {
  return e.rating == null
    ? null
    : e.review_count == null
      ? Ln.format(e.rating)
      : `${Ln.format(e.rating)} (${Rn.format(e.review_count)})`;
}
function En(e) {
  let t = e.categories?.map(An).filter((e) => e != null);
  return t == null || t.length === 0 ? null : t.join(`, `);
}
function Dn(e, t) {
  return On(e) ? Pn + (t ? Fn : 0) : Nn;
}
function On(e) {
  return typeof e.start_idx == `number` && e.start_idx < 4;
}
function kn(e) {
  return e.latitude != null && e.longitude != null;
}
function An(e) {
  return typeof e == `string` && e.trim().length > 0 ? e : null;
}
var jn, Mn, Q, $, Nn, Pn, Fn, In, Ln, Rn, zn, Bn;
function Vn() {
  return (Vn = e(() => {
    ((jn = _e()),
      q(),
      B(),
      j(),
      (Mn = t(de(), 1)),
      le(),
      F(),
      L(),
      (Q = ce()),
      b(),
      ee(),
      ve(),
      ye(),
      C(),
      je(),
      N(),
      S(),
      A(),
      f(),
      Ze(),
      U(),
      K(),
      Tt(),
      kt(),
      ht(),
      It(),
      it(),
      Kt(),
      De(),
      I(),
      Dt(),
      mn(),
      et(),
      ($ = P()),
      i(),
      (Nn = 400),
      (Pn = 300),
      (Fn = 144),
      (In = `relative isolate overflow-hidden motion-safe:transition-[max-height,opacity] motion-safe:duration-relaxed motion-safe:ease-out`),
      (Ln = new Intl.NumberFormat(void 0, {
        maximumFractionDigits: 1,
        minimumFractionDigits: 1,
      })),
      (Rn = new Intl.NumberFormat(void 0)),
      (zn = `· `),
      (Bn = O(
        async () =>
          (
            await T(
              async () => {
                let { ChatGptMapboxCanvas: e } = await import(
                  `./mapbox-canvas-afe5cab91d81.js`
                );
                return { ChatGptMapboxCanvas: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                18, 19,
              ]),
              import.meta.url,
            )
          ).ChatGptMapboxCanvas,
        { propagateLoadError: !0 },
      )));
  }))();
}
export {
  Dt as C,
  Et as S,
  Tt as T,
  Bt as _,
  en as a,
  kt as b,
  Qt as c,
  Vt as d,
  Ut as f,
  Lt as g,
  Kt as h,
  mn as i,
  qt as l,
  Wt as m,
  Vn as n,
  on as o,
  Ht as p,
  sn as r,
  $t as s,
  hn as t,
  Jt as u,
  It as v,
  gt as w,
  Ot as x,
  Nt as y,
};
//# sourceMappingURL=map-91ce3d95180d.js.map
