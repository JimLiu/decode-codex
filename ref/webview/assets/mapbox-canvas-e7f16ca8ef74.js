import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  Atn as r,
  BT as i,
  Dtn as a,
  GJt as o,
  H7t as s,
  HMt as c,
  Hcn as l,
  Hft as u,
  IT as d,
  J7 as f,
  KJt as p,
  KMt as m,
  Kft as h,
  ME as ee,
  MT as te,
  Nin as ne,
  Oin as g,
  Otn as _,
  PE as re,
  Qcn as v,
  Qpt as y,
  R7t as b,
  Rin as ie,
  Stn as ae,
  Ucn as oe,
  Vft as se,
  W7t as x,
  ZRt as S,
  bE as ce,
  cfn as le,
  eln as ue,
  f7t as de,
  jT as fe,
  ktn as pe,
  m7t as me,
  nMt as he,
  qft as C,
  rMt as ge,
  sfn as _e,
  vtt as ve,
  xE as ye,
  xtn as w,
  y7t as be,
  z5 as xe,
  zT as T,
} from "./app-shared-122c56612a72.js";
import {
  A8 as Se,
  Akn as Ce,
  H8 as we,
  M8 as Te,
  UDn as Ee,
  UEt as De,
  V8 as E,
  VEt as Oe,
  WDn as D,
  Wxn as O,
  iE as k,
  k8 as ke,
  rE as A,
} from "./app-initial-69cd8dbddec5.js";
import { t as Ae } from "./mapbox-gl-ddd5adc04d14.js";
import { n as je, t as j } from "./map.module-83918237c343.js";
import {
  _ as Me,
  c as M,
  f as Ne,
  n as Pe,
  o as Fe,
  t as Ie,
  v as Le,
} from "./business-4a38bd94ca2b.js";
import { n as Re, t as ze } from "./chatgpt-mapbox-4c824a19657c.js";
import "./mapbox-gl-7b551759f7b8.js";
var Be;
function N() {
  return (N = e(() => {
    Be =
      `` +
      new URL(`mapbox-gl-csp-worker-138bf24e7cdb.js`, import.meta.url).href;
  }))();
}
var P, Ve;
function F() {
  return (F = e(() => {
    (de(),
      se(),
      h(),
      p(),
      A(),
      (P = s(
        o,
        () => u(),
        ({ set: e }) => {
          let t = C(e),
            n = () => {
              e(u());
            };
          return (
            n(),
            window.addEventListener(`storage`, n),
            window.addEventListener(`focus`, n),
            () => {
              (t(),
                window.removeEventListener(`storage`, n),
                window.removeEventListener(`focus`, n));
            }
          );
        },
      )),
      (Ve = b(o, ({ get: e }) => (e(k).enabled ? e(P) : null))));
  }))();
}
function He(e, t, r) {
  if (t == null || r == null) return;
  let i = Oe(e, t),
    a = e.get(Ue);
  i == null ||
    a.has(r) ||
    (e.set(Ue, new Set([...a, r])),
    n(e, E, {
      conversationId: i.conversationId,
      messageId: r,
      timeToFirstPinMs: ge(Math.round(Ee() - i.promptSentAtMs)),
      submitSurface: i.submitSurface,
    }));
}
var Ue;
function I() {
  return (I = e(() => {
    (y(), we(), de(), S(), p(), D(), De(), (Ue = x(o, () => new Set())));
  }))();
}
function We(e) {
  let t = e.getContainer(),
    n = new Set(),
    r = ``,
    i,
    a = !1,
    o = () => {
      if (((i = void 0), a || !e.isStyleLoaded())) return;
      let o = e.getCanvas(),
        s = o.getBoundingClientRect();
      if (!o.clientWidth || !s.width) return;
      let c = s.width / o.clientWidth,
        l = { type: `FeatureCollection`, features: [] };
      for (let r of t.querySelectorAll(`[data-map-marker-longitude]`)) {
        let t = r.closest(`.mapboxgl-marker`);
        if (!t || Number(getComputedStyle(r).opacity) === 0) continue;
        let i = t.getBoundingClientRect(),
          a = Number(r.dataset.mapMarkerLongitude),
          o = Number(r.dataset.mapMarkerLatitude);
        if (Number.isFinite(a) && Number.isFinite(o))
          for (let t of [
            r,
            ...r.querySelectorAll(`[data-map-label-blocker]`),
          ]) {
            let r = getComputedStyle(t),
              s = t.getBoundingClientRect();
            if (
              r.visibility === `hidden` ||
              Number(r.opacity) === 0 ||
              !s.width ||
              !s.height
            )
              continue;
            let u = Math.ceil((s.width / c + 8) / 4) * 4,
              d = Math.ceil((s.height / c + 8) / 4) * 4,
              f = `${L}-${u}-${d}`;
            (e.hasImage(f) ||
              (e.addImage(f, {
                width: u,
                height: d,
                data: new Uint8Array(u * d * 4),
              }),
              n.add(f)),
              l.features.push({
                type: `Feature`,
                properties: {
                  image: f,
                  offset: [
                    Math.round(
                      (s.left + s.width / 2 - i.left - i.width / 2) / c,
                    ),
                    Math.round((s.top + s.height / 2 - i.bottom) / c),
                  ],
                },
                geometry: { type: `Point`, coordinates: [a, o] },
              }));
          }
      }
      let u = JSON.stringify(l),
        d = e.getSource(L);
      (d || l.features.length !== 0) &&
        (d
          ? u !== r && d.setData(l)
          : e.addSource(L, { type: `geojson`, data: l }),
        (r = u),
        e.getLayer(R) ||
          e.addLayer({
            id: R,
            type: `symbol`,
            source: L,
            layout: {
              "icon-image": [`get`, `image`],
              "icon-offset": [`get`, `offset`],
              "icon-padding": 0,
              "icon-allow-overlap": !0,
              "icon-ignore-placement": !1,
              "icon-rotation-alignment": `viewport`,
              "icon-pitch-alignment": `viewport`,
            },
          }));
    },
    s = () => {
      !a && i === void 0 && (i = requestAnimationFrame(o));
    },
    c = new ResizeObserver(s),
    l = new Set(),
    u = () => {
      let n = new Set([
        e.getCanvas(),
        ...t.querySelectorAll(
          `[data-map-marker-longitude], [data-map-label-blocker]`,
        ),
      ]);
      for (let e of l) n.has(e) || (c.unobserve(e), l.delete(e));
      for (let e of n) l.has(e) || (c.observe(e), l.add(e));
    },
    d = new MutationObserver((e) => {
      e.some((e) => e.type === `childList`)
        ? (u(), s())
        : e.some(
            (e) =>
              (e.target instanceof Element
                ? e.target
                : e.target.parentElement
              )?.closest(`[data-map-marker-longitude]`) != null,
          ) && s();
    });
  (d.observe(t, {
    subtree: !0,
    childList: !0,
    characterData: !0,
    attributes: !0,
    attributeFilter: [
      `style`,
      `class`,
      `data-label-hidden`,
      `data-selected`,
      `data-hovered`,
      `data-map-marker-longitude`,
      `data-map-marker-latitude`,
    ],
  }),
    u());
  let f = new MutationObserver(s);
  for (let e = t; e; e = e.parentElement)
    f.observe(e, { attributes: !0, attributeFilter: [`style`, `class`] });
  return (
    window.addEventListener(`resize`, s),
    e.on(`style.load`, s),
    t.addEventListener(`transitionend`, s),
    t.addEventListener(`pointerover`, s),
    t.addEventListener(`pointerout`, s),
    t.addEventListener(`focusin`, s),
    t.addEventListener(`focusout`, s),
    document.fonts?.addEventListener(`loadingdone`, s),
    s(),
    () => {
      ((a = !0),
        i !== void 0 && cancelAnimationFrame(i),
        d.disconnect(),
        c.disconnect(),
        f.disconnect(),
        window.removeEventListener(`resize`, s),
        e.off(`style.load`, s),
        t.removeEventListener(`transitionend`, s),
        t.removeEventListener(`pointerover`, s),
        t.removeEventListener(`pointerout`, s),
        t.removeEventListener(`focusin`, s),
        t.removeEventListener(`focusout`, s),
        document.fonts?.removeEventListener(`loadingdone`, s),
        e.getLayer(R) && e.removeLayer(R),
        e.getSource(L) && e.removeSource(L));
      for (let t of n) e.hasImage(t) && e.removeImage(t);
    }
  );
}
var L, R;
function z() {
  return (z = e(() => {
    ((L = `local-search-label-blockers`), (R = `local-search-label-blockers`));
  }))();
}
function Ge(e) {
  if (e.length < qe) return e;
  let t = Ke(e.map(({ lng: e }) => e)),
    n = Ke(e.map(({ lat: e }) => e)),
    r = Math.cos((n * Math.PI) / 180),
    i = e.map(({ lng: e, lat: i }) => Math.hypot((e - t) * r, i - n) * Je),
    a = Math.max(B, Ke(i) * V),
    o = e.filter((e, t) => i[t] <= a);
  return o.length > e.length / 2 ? o : e;
}
function Ke(e) {
  let t = [...e].sort((e, t) => e - t),
    n = Math.floor(t.length / 2);
  return t.length % 2 == 0 ? (t[n - 1] + t[n]) / 2 : t[n];
}
var B, qe, V, Je;
function Ye() {
  return (Ye = e(() => {
    ((B = 250), (qe = 5), (V = 4), (Je = 111.32));
  }))();
}
function Xe(e, t, n, r) {
  let i = new Set(),
    a = getComputedStyle(e.getContainer()).color;
  t.forEach((e, t) => {
    let n = e.route;
    if (n == null || n.geometry.coordinates.length < 2) return;
    let r =
        n.segments?.filter(
          (e) => e.geometry != null && e.geometry.coordinates.length >= 2,
        ) ?? [],
      i = `chatgpt-map-route-${t}-0`;
    (r.length > 0
      ? r.forEach((e, n) => {
          if (e.geometry == null) return;
          let r = e.line?.color?.trim(),
            i = null;
          (r != null &&
            /^#?[0-9a-f]{6}$/i.test(r) &&
            (i = r.startsWith(`#`) ? r : `#${r}`),
            o(
              `chatgpt-map-route-${t}-${n}`,
              e.geometry,
              e.mode === `walking`,
              i,
              !1,
            ));
        })
      : o(i, n.geometry, n.route_mode === `walking`, null, !1),
      e.alternativeRoutes?.forEach((e, n) => {
        e.geometry.coordinates.length < 2 ||
          o(
            `chatgpt-map-route-${t}-alternative-${n}`,
            e.geometry,
            e.route_mode === `walking`,
            null,
            !0,
            i,
          );
      }));
  });
  for (let t of r)
    i.has(t) ||
      (e.getLayer(t) != null && e.removeLayer(t),
      e.getSource(t) != null && e.removeSource(t));
  return i;
  function o(t, r, o, s, c, l) {
    i.add(t);
    let u = { type: `Feature`, properties: {}, geometry: r },
      d = e.getSource(t);
    d == null ? e.addSource(t, { type: `geojson`, data: u }) : d.setData(u);
    let f = {
      "line-color": s ?? a,
      "line-color-use-theme": s != null || n ? `none` : `default`,
      "line-emissive-strength": +!!n,
      "line-opacity": c ? 0.45 : n ? 1 : 0.9,
      "line-occlusion-opacity": 1,
      "line-width": c ? 2 : 3,
      ...(o ? { "line-dasharray": [0.1, 1.2] } : {}),
    };
    if (e.getLayer(t) == null)
      e.addLayer(
        {
          id: t,
          source: t,
          type: `line`,
          slot: `top`,
          layout: { "line-cap": `round`, "line-join": `round` },
          paint: f,
        },
        l,
      );
    else
      for (let n of [
        `line-color`,
        `line-color-use-theme`,
        `line-emissive-strength`,
        `line-opacity`,
        `line-occlusion-opacity`,
        `line-width`,
        `line-dasharray`,
      ])
        e.setPaintProperty(t, n, f[n]);
  }
}
function Ze() {
  return (Ze = e(() => {}))();
}
function Qe(e) {
  let t = (0, ht.c)(102),
    {
      contentReferenceIndex: r,
      conversationId: s,
      hoveredBusinessKey: c,
      isFullscreen: u,
      initialZoom: d,
      ignoreCoordinateOutliers: p,
      fallbackCenter: h,
      messageId: g,
      onBackgroundClick: _,
      onBoundsChange: re,
      onExpand: v,
      onReady: y,
      onHoverBusiness: b,
      onOpenEntity: ae,
      onResetView: oe,
      onUserMovementChange: se,
      places: x,
      provisionalBusinessKeys: S,
      resetViewKey: ce,
      requestSource: le,
      readOnly: ue,
      searchNearbyKey: de,
      route: fe,
      routeGroups: pe,
      selectedBusinessKey: C,
      searchPhase: _e,
      viewRef: ve,
      viewportPadding: w,
    } = e,
    T = c === void 0 ? null : c,
    we = d === void 0 ? 12 : d,
    De = p !== void 0 && p,
    E = ce === void 0 ? 0 : ce,
    Oe = le === void 0 ? null : le,
    D = ue !== void 0 && ue,
    O = de === void 0 ? 0 : de,
    k = _e === void 0 ? `idle` : _e,
    A = me(o),
    Ae = ie(),
    j = be(Ve),
    M = (0, W.useRef)(null),
    { checkGate: Pe, getLayer: Le } = m(),
    Re;
  t[0] !== Pe || t[1] !== Le
    ? ((Re = Pe(`3413445247`) || Le(`4107938382`).get(`enable-3d-maps`, !1)),
      (t[0] = Pe),
      (t[1] = Le),
      (t[2] = Re))
    : (Re = t[2]);
  let N = Re,
    P = (0, W.useRef)(!1),
    F = (0, W.useRef)(!1),
    [Ue, I] = (0, W.useState)(!1),
    [L, R] = (0, W.useState)(!1),
    z = (0, W.useRef)(null),
    Ke = (0, W.useRef)(null),
    B = (0, W.useRef)(null),
    qe = (0, W.useRef)(null),
    V = (0, W.useRef)(null),
    Je = i(),
    Ye = (0, W.useRef)(null),
    Ze = (0, W.useRef)(null),
    Qe = (0, W.useRef)(null),
    dt = (0, W.useRef)(null),
    gt;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((gt = []), (t[3] = gt))
    : (gt = t[3]);
  let K = (0, W.useRef)(gt),
    St;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((St = new Set()), (t[4] = St))
    : (St = t[4]);
  let Ct = (0, W.useRef)(St),
    wt = (0, W.useRef)(!1),
    q = (0, W.useRef)(null),
    Tt = ye(),
    J = Tt ? vt : _t,
    Et;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Et = []), (t[5] = Et))
    : (Et = t[5]);
  let [Y, Dt] = (0, W.useState)(Et),
    [Ot, kt] = (0, W.useState)(null),
    At;
  t[6] === x
    ? (At = t[7])
    : ((At = new Map(x.map(lt))), (t[6] = x), (t[7] = At));
  let jt = At,
    Mt = JSON.stringify(x.map(ct)),
    Nt = u ? `immersive_fullscreen` : `inline_map_card`,
    Pt;
  t[8] !== Nt || t[9] !== g || t[10] !== x
    ? ((Pt = JSON.stringify([g, Nt, x.map(Ne).sort()])),
      (t[8] = Nt),
      (t[9] = g),
      (t[10] = x),
      (t[11] = Pt))
    : (Pt = t[11]);
  let X = Pt,
    Ft = pe ?? (fe == null ? [] : [{ key: `route`, pointIds: [], route: fe }]),
    It = Me(Ft),
    Lt = JSON.stringify(Ft),
    Z = JSON.stringify([Mt, Ft.map(st), h, De]),
    Rt;
  if (t[12] !== x || t[13] !== S) {
    let e;
    (t[15] === S
      ? (e = t[16])
      : ((e = (e) => [e.rating, e.is_open, S?.has(Ne(e))]),
        (t[15] = S),
        (t[16] = e)),
      (Rt = JSON.stringify(x.map(e))),
      (t[12] = x),
      (t[13] = S),
      (t[14] = Rt));
  } else Rt = t[14];
  let zt = Rt,
    Q = {
      top: w?.top ?? 50,
      right: w?.right ?? 20,
      bottom: w?.bottom ?? (u ? 20 : 164),
      left: w?.left ?? 20,
    },
    Bt = JSON.stringify(Q),
    Vt;
  t[17] !== s ||
  t[18] !== Nt ||
  t[19] !== Y ||
  t[20] !== g ||
  t[21] !== x.length ||
  t[22] !== X ||
  t[23] !== A
    ? ((Vt = () => {
        let e = dt.current,
          t = Qe.current;
        e != null &&
          e.key === X &&
          !e.logged &&
          t != null &&
          x.length !== 0 &&
          Y.some((e) => {
            let { element: t, readinessKey: n } = e;
            return n === X && t.isConnected && t.childElementCount > 0;
          }) &&
          ((e.logged = !0),
          He(A, s, g),
          n(A, ke, {
            conversationId: s,
            messageId: g,
            mapSurface: Nt,
            webviewLoadTimeMs: ge(Math.max(0, Math.round(t - e.startedAtMs))),
            initialContentsLoadTimeMs: ge(0),
            mapReadyTimeMs: ge(Math.max(0, Math.round(Ee() - e.startedAtMs))),
            entityCount: he(x.length),
          }));
      }),
      (t[17] = s),
      (t[18] = Nt),
      (t[19] = Y),
      (t[20] = g),
      (t[21] = x.length),
      (t[22] = X),
      (t[23] = A),
      (t[24] = Vt))
    : (Vt = t[24]);
  let Ht = (0, W.useEffectEvent)(Vt),
    Ut,
    Wt;
  (t[25] === X
    ? ((Ut = t[26]), (Wt = t[27]))
    : ((Ut = () => {
        dt.current = { key: X, startedAtMs: Ee(), logged: !1 };
      }),
      (Wt = [X]),
      (t[25] = X),
      (t[26] = Ut),
      (t[27] = Wt)),
    (0, W.useEffect)(Ut, Wt));
  let Gt;
  t[28] === Ht
    ? (Gt = t[29])
    : ((Gt = () => {
        Ht();
      }),
      (t[28] = Ht),
      (t[29] = Gt));
  let Kt;
  (t[30] !== Y || t[31] !== X
    ? ((Kt = [Y, X]), (t[30] = Y), (t[31] = X), (t[32] = Kt))
    : (Kt = t[32]),
    (0, W.useEffect)(Gt, Kt));
  let qt = (0, W.useEffectEvent)((e) => {
      let t = B.current,
        n = z.current;
      if (
        t == null ||
        n == null ||
        re == null ||
        n.clientWidth === 0 ||
        n.clientHeight === 0
      )
        return;
      let r = mt(n, Q),
        i = n.clientWidth - r.right,
        a = n.clientHeight - r.bottom,
        o = [
          t.unproject([r.left, r.top]),
          t.unproject([i, r.top]),
          t.unproject([i, a]),
          t.unproject([r.left, a]),
        ],
        s = Math.max(...o.map(ot)),
        c = Math.min(...o.map(at)),
        l = Math.max(...o.map(it)),
        u = Math.min(...o.map(rt));
      re(
        {
          latitude: (s + c) / 2,
          longitude: (l + u) / 2,
          latSpan: s - c,
          longSpan: l - u,
        },
        e,
      );
    }),
    Jt;
  t[33] === se
    ? (Jt = t[34])
    : ((Jt = (e) => {
        let t = Ze.current;
        t != null && se?.(pt(t, e));
      }),
      (t[33] = se),
      (t[34] = Jt));
  let Yt = (0, W.useEffectEvent)(Jt),
    $ = (0, W.useEffectEvent)(() => {
      let e = B.current;
      if (e == null) return;
      let t = [],
        n = (e) => Number(e === C) * 2 + Number(e === T),
        r = [...K.current].sort((e, t) => {
          let r = jt.get(e.key),
            i = jt.get(t.key);
          return (
            n(t.key) - n(e.key) ||
            Number(i?.is_open === !0) - Number(r?.is_open === !0) ||
            (i?.rating ?? 0) - (r?.rating ?? 0)
          );
        });
      for (let { element: i, key: a } of r) {
        let r = jt.get(a),
          o = r == null ? null : H(r);
        if (o == null) continue;
        if (((i.dataset.hovered = String(a === T)), S?.has(a) && n(a) === 0)) {
          i.dataset.labelHidden = `true`;
          continue;
        }
        let s = e.project(o),
          c = t.some(
            (e) => Math.abs(s.x - e.x) < 60 && Math.abs(s.y - e.y) < 30,
          );
        ((i.dataset.labelHidden = String(c && n(a) === 0)),
          (!c || n(a) > 0) && t.push(s));
      }
    }),
    Xt = (0, W.useEffectEvent)(() => {
      let e = B.current,
        t = z.current,
        n = q.current;
      if (
        e == null ||
        t == null ||
        n == null ||
        t.clientWidth === 0 ||
        t.clientHeight === 0
      )
        return;
      let r = mt(t, Q);
      if (n.searchNearbyKey !== O) {
        ((q.current = { ...n, searchNearbyKey: O }),
          e.easeTo({
            zoom: Math.max(0, e.getZoom() - 0.7),
            ...(Je ? { duration: 0 } : {}),
          }));
        return;
      }
      let i = C == null ? null : jt.get(C),
        a = i == null ? null : H(i),
        o = n.resetViewKey !== E;
      if (
        (o &&
          ((P.current = !1),
          I(!1),
          e.setMaxPitch(0),
          e.touchPitch.disable(),
          F.current && e.setConfigProperty(`basemap`, `show3dObjects`, !1)),
        k === `waiting` && n.hasFitted && !o)
      )
        return;
      if (
        !n.hasFitted ||
        n.coordinatesKey !== Z ||
        (!u && n.paddingKey !== Bt) ||
        o
      ) {
        let t = ft({
          isFullscreen: u,
          hasFitted: n.hasFitted,
          resetRequested: o,
          hasSelectedBusiness: C != null,
          requestSource: Oe,
          lastFitAt: Ye.current,
          now: Ee(),
        });
        if (t != null && t > 0) return t;
        if (t == null)
          q.current = {
            ...n,
            coordinatesKey: Z,
            paddingKey: Bt,
            resetViewKey: E,
          };
        else {
          let t = x.flatMap(nt),
            i = De ? Ge(t) : t;
          for (let e of Ft)
            for (let t of e.route?.geometry.coordinates ?? []) i.push(t);
          let a = i.length > 0;
          if ((!a && h != null && i.push(h), i.length === 0)) {
            o &&
              (e.easeTo({ pitch: 0, bearing: 0 }),
              (q.current = { ...n, resetViewKey: E }));
            return;
          }
          let s = new U.default.LngLatBounds();
          (i.forEach((e) => s.extend(e)),
            (q.current = {
              coordinatesKey: Z,
              hasFitted: !0,
              paddingKey: Bt,
              resetViewKey: E,
              searchNearbyKey: O,
            }));
          let c = {};
          (o
            ? (c = { bearing: 0, pitch: 0 })
            : n.hasFitted &&
              (c = { bearing: e.getBearing(), pitch: e.getPitch() }),
            e.fitBounds(s, {
              ...c,
              duration: Je || !n.hasFitted ? 0 : te,
              maxZoom: a ? yt : we,
              padding: r,
              retainPadding: !1,
            }),
            (Ye.current = Ee()));
          return;
        }
      }
      if (a == null) return;
      let s = e.project(a);
      ((P.current && e.getZoom() < bt) ||
        s.x < r.left ||
        s.x > t.clientWidth - r.right ||
        s.y < r.top ||
        s.y > t.clientHeight - r.bottom) &&
        e.flyTo({
          center: a,
          zoom: P.current ? Math.max(e.getZoom(), bt) : e.getZoom(),
          padding: r,
          retainPadding: !1,
          ...(Je ? { duration: 0 } : {}),
        });
    }),
    Zt = (0, W.useEffectEvent)(() => {
      let e = B.current;
      e != null &&
        ((wt.current = !e.isStyleLoaded()),
        !wt.current && (Ct.current = Xe(e, Ft, Tt === !0, Ct.current)));
    }),
    Qt;
  t[35] !== u || t[36] !== _ || t[37] !== v || t[38] !== D
    ? ((Qt = (e) => {
        if (D) return;
        let t = e.originalEvent.target;
        e.originalEvent.defaultPrevented ||
          (t instanceof Element &&
            t.closest(`.mapboxgl-marker, .mapboxgl-ctrl`) != null) ||
          (u ? _?.() : v());
      }),
      (t[35] = u),
      (t[36] = _),
      (t[37] = v),
      (t[38] = D),
      (t[39] = Qt))
    : (Qt = t[39]);
  let $t = (0, W.useEffectEvent)(Qt),
    en = (0, W.useEffectEvent)(() => {
      let e = B.current;
      if (e == null || j == null || D) {
        (M.current?.remove(), (M.current = null));
        return;
      }
      if (M.current == null) {
        let e = document.createElement(`div`);
        ((e.className = `mapboxgl-user-location-dot`),
          e.setAttribute(`role`, `img`),
          e.setAttribute(
            `aria-label`,
            Ae.formatMessage({
              id: `chatgpt.map.yourLocation`,
              defaultMessage: `Your location`,
              description: `Accessible label for the marker showing the user's shared location on the map`,
            }),
          ),
          (M.current = new U.default.Marker({ element: e })));
      }
      M.current.setLngLat([j.longitude, j.latitude]).addTo(e);
    }),
    tn;
  t[40] === en
    ? (tn = t[41])
    : ((tn = () => {
        en();
      }),
      (t[40] = en),
      (t[41] = tn));
  let nn;
  (t[42] !== D || t[43] !== j
    ? ((nn = [j, D]), (t[42] = D), (t[43] = j), (t[44] = nn))
    : (nn = t[44]),
    (0, W.useEffect)(tn, nn));
  let rn = (e) => {
      let t = B.current,
        r = z.current;
      if (!N || t == null || r == null || !L) return;
      let i = !P.current,
        a = C == null ? null : jt.get(C),
        o = a == null ? null : H(a),
        c = t.getCenter(),
        l = {
          bearing: i ? t.getBearing() : 0,
          center: i && o != null ? o : { lat: c.lat, lng: c.lng },
          pitch: i ? xt : 0,
          zoom: i && o != null ? Math.max(t.getZoom(), bt) : t.getZoom(),
        };
      ((P.current = i),
        I(i),
        (ve.current = {
          camera: l,
          coordinatesKey: q.current?.coordinatesKey ?? Z,
          is3d: i,
        }),
        t.setMaxPitch(i ? 60 : 0),
        i ? t.touchPitch.enable() : t.touchPitch.disable(),
        t.setConfigProperty(`basemap`, `show3dObjects`, i),
        t.easeTo(
          {
            ...l,
            ...(i && o != null ? { padding: mt(r, Q), retainPadding: !1 } : {}),
          },
          { originalEvent: e.nativeEvent },
        ),
        n(A, Se, {
          conversationId: s == null ? void 0 : (A.get(Ce, s) ?? void 0),
          messageId: g,
          is3d: i,
        }));
    },
    an = (0, W.useEffectEvent)(() => {
      let e = B.current,
        t = z.current;
      if (
        e != null &&
        t != null &&
        qe.current !== N &&
        (N
          ? e.dragRotate.enable()
          : (e.dragRotate.disable(),
            e.touchPitch.disable(),
            e.setMaxPitch(0),
            (P.current = !1),
            F.current && e.setConfigProperty(`basemap`, `show3dObjects`, !1),
            qe.current === !0 && e.jumpTo({ pitch: 0, bearing: 0 })),
        (qe.current = N),
        u)
      ) {
        V.current != null && e.removeControl(V.current);
        let n = new U.default.NavigationControl({
          showCompass: N,
          visualizePitch: N,
        });
        ((V.current = n), e.addControl(n));
        let r = t.querySelector(`.mapboxgl-ctrl-group`);
        r != null &&
          (Ke.current?.appendChild(r),
          r
            .querySelector(`.mapboxgl-ctrl-zoom-in .mapboxgl-ctrl-icon`)
            ?.replaceChildren(f.createElement(t.ownerDocument)),
          r
            .querySelector(`.mapboxgl-ctrl-zoom-out .mapboxgl-ctrl-icon`)
            ?.replaceChildren(xe.createElement(t.ownerDocument)));
      }
    }),
    on;
  t[45] === y ? (on = t[46]) : ((on = () => y?.()), (t[45] = y), (t[46] = on));
  let sn = (0, W.useEffectEvent)(on),
    cn = (0, W.useEffectEvent)(() => {
      let e = z.current;
      if (e == null || B.current != null || !U.default.supported()) return;
      ((U.default.accessToken = ze),
        (U.default.workerUrl = Be),
        (U.default.workerParams = { type: `module` }));
      let t = ve.current?.coordinatesKey === Z ? ve.current.camera : null,
        n = x.flatMap(tt)[0] ?? h ?? { lat: 0, lng: 0 };
      ((P.current = N && u && ve.current?.is3d === !0),
        I(P.current),
        (F.current = !1),
        R(!1));
      let r;
      try {
        r = new U.default.Map({
          attributionControl: !1,
          center: n,
          container: e,
          cooperativeGestures: !u,
          interactive: !D,
          renderWorldCopies: !1,
          style: J,
          zoom: we,
          ...t,
          pitch: P.current ? (t?.pitch ?? xt) : 0,
          bearing: u ? (t?.bearing ?? 0) : 0,
          maxPitch: P.current ? 60 : 0,
          pitchWithRotate: u,
          dragRotate: N,
          touchPitch: P.current,
          config: {
            basemap: {
              show3dObjects: P.current,
              show3dBuildings: !0,
              show3dFacades: !0,
              show3dLandmarks: !0,
              show3dTrees: !1,
            },
          },
          locale: {
            "NavigationControl.ResetBearing": Ae.formatMessage({
              id: `chatgpt.maps.resetOrientation`,
              defaultMessage: `Reset map orientation`,
              description: `Accessible label for the map compass button that resets the bearing and tilt`,
            }),
          },
        });
      } catch {
        return;
      }
      ((B.current = r), en());
      let i = We(r);
      ((q.current = {
        coordinatesKey: Z,
        hasFitted: t != null,
        paddingKey: Bt,
        resetViewKey: E,
        searchNearbyKey: O,
      }),
        an());
      let a = () => {
        ve.current = {
          camera: {
            bearing: r.getBearing(),
            center: { lat: r.getCenter().lat, lng: r.getCenter().lng },
            pitch: r.getPitch(),
            zoom: r.getZoom(),
          },
          coordinatesKey: q.current?.coordinatesKey ?? Z,
          is3d: P.current,
        };
      };
      a();
      let o = !1,
        s = () => ({
          latitude: r.getCenter().lat,
          longitude: r.getCenter().lng,
          zoom: r.getZoom(),
        });
      ((Ze.current = s()),
        r.on(`movestart`, (e) => {
          o = e.originalEvent != null;
        }),
        r.on(`move`, (e) => {
          ((o || e.originalEvent != null) && Yt(s()), $());
        }),
        r.on(`moveend`, (e) => {
          (a(), I(P.current));
          let t = o || e.originalEvent != null,
            n = s();
          (t || (Ze.current = n), Yt(n), qt(t), (o = !1), $());
        }),
        r.on(`click`, (e) => $t(e)),
        r.on(`resize`, $),
        r.on(`style.load`, () => {
          ((F.current = !0),
            R(!0),
            r.setConfigProperty(`basemap`, `show3dObjects`, P.current),
            Zt());
        }),
        r.on(`webglcontextlost`, () => {
          ((F.current = !1), (P.current = !1), I(!1), R(!1));
        }),
        r.on(`webglcontextrestored`, () => {
          (r.setMaxPitch(0),
            r.touchPitch.disable(),
            r.setConfigProperty(`basemap`, `show3dObjects`, !1),
            r.jumpTo({ pitch: 0, bearing: 0 }),
            (F.current = !0),
            R(!0));
        }));
      let c = () => {
        wt.current && Zt();
      };
      (r.on(`idle`, c),
        r.on(`load`, () => {
          ((F.current = !0),
            R(!0),
            (Qe.current = Ee()),
            Ht(),
            sn(),
            a(),
            qt(!1));
        }));
      let l = new ResizeObserver(() => {
        (r.resize(), Xt(), qt(!1));
      });
      return (
        l.observe(e),
        () => {
          (a(),
            l.disconnect(),
            i(),
            r.off(`idle`, c),
            (wt.current = !1),
            K.current.forEach(et),
            (K.current = []),
            M.current?.remove(),
            (M.current = null),
            (B.current = null),
            (qe.current = null),
            (V.current = null),
            (Qe.current = null),
            (q.current = null),
            R(!1),
            r.remove());
        }
      );
    }),
    ln = (0, W.useEffectEvent)(() => {
      let e = B.current;
      if (e == null) return;
      let t = new Map(K.current.map($e)),
        n = x.flatMap((n) => {
          let r = H(n);
          if (r == null) return [];
          let i = Ne(n),
            a = t.get(i);
          if (a != null)
            return (a.marker.setLngLat(r), (a.readinessKey = X), [a]);
          let o = document.createElement(`div`);
          o.className = je.markerContainer;
          let s = new U.default.Marker({
            element: o,
            anchor: `bottom`,
            pitchAlignment: `viewport`,
            rotationAlignment: `viewport`,
            occludedOpacity: 1,
          }).setLngLat(r);
          return (
            o.removeAttribute(`role`),
            o.removeAttribute(`aria-label`),
            [{ element: o, key: i, marker: s, map: e, readinessKey: X }]
          );
        });
      ((K.current = [...n, ...K.current.filter((e) => !n.includes(e))]),
        Dt(n),
        $());
    }),
    un;
  t[47] === cn ? (un = t[48]) : ((un = () => cn()), (t[47] = cn), (t[48] = un));
  let dn;
  (t[49] !== u || t[50] !== J || t[51] !== D
    ? ((dn = [u, J, D]), (t[49] = u), (t[50] = J), (t[51] = D), (t[52] = dn))
    : (dn = t[52]),
    (0, W.useEffect)(un, dn));
  let fn;
  t[53] === an ? (fn = t[54]) : ((fn = () => an()), (t[53] = an), (t[54] = fn));
  let pn;
  (t[55] === N ? (pn = t[56]) : ((pn = [N]), (t[55] = N), (t[56] = pn)),
    (0, W.useEffect)(fn, pn));
  let mn;
  (t[57] === ln
    ? (mn = t[58])
    : ((mn = () => {
        ln();
      }),
      (t[57] = ln),
      (t[58] = mn)),
    (0, W.useEffect)(mn, [Mt, X, u, J, D]));
  let hn;
  (t[59] === k ? (hn = t[60]) : ((hn = [k]), (t[59] = k), (t[60] = hn)),
    (0, W.useEffect)(() => {
      if (
        (k === `waiting` && (Ye.current = null),
        k === `complete` && B.current != null)
      ) {
        let e = B.current;
        Ze.current = {
          latitude: e.getCenter().lat,
          longitude: e.getCenter().lng,
          zoom: e.getZoom(),
        };
      }
    }, hn));
  let gn;
  (t[61] !== qt || t[62] !== Xt
    ? ((gn = () => {
        let e = Xt(),
          t = e == null ? void 0 : setTimeout(() => Xt(), Math.ceil(e));
        return (
          qt(!1),
          () => {
            clearTimeout(t);
          }
        );
      }),
      (t[61] = qt),
      (t[62] = Xt),
      (t[63] = gn))
    : (gn = t[63]),
    (0, W.useEffect)(gn, [
      Z,
      E,
      O,
      C,
      Q.top,
      Q.right,
      Q.bottom,
      Q.left,
      u,
      J,
      Oe,
      k,
      Je,
    ]));
  let _n;
  t[64] === $ ? (_n = t[65]) : ((_n = () => $()), (t[64] = $), (t[65] = _n));
  let vn;
  (t[66] !== T || t[67] !== zt || t[68] !== C
    ? ((vn = [C, T, zt]), (t[66] = T), (t[67] = zt), (t[68] = C), (t[69] = vn))
    : (vn = t[69]),
    (0, W.useEffect)(_n, vn));
  let yn;
  (t[70] === Zt
    ? (yn = t[71])
    : ((yn = () => Zt()), (t[70] = Zt), (t[71] = yn)),
    (0, W.useEffect)(yn, [Lt, J]));
  let bn;
  t[72] === oe
    ? (bn = t[73])
    : ((bn = (0, G.jsx)(Fe, { onClick: oe })), (t[72] = oe), (t[73] = bn));
  let xn;
  t[74] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((xn = (0, G.jsx)(`div`, { ref: Ke, className: `chatgpt-mapbox` })),
      (t[74] = xn))
    : (xn = t[74]);
  let Sn;
  t[75] !== L || t[76] !== rn || t[77] !== Ae || t[78] !== Ue || t[79] !== N
    ? ((Sn =
        N &&
        (0, G.jsx)(ee, {
          "aria-label": Ae.formatMessage({
            id: `chatgpt.maps.3d`,
            defaultMessage: `3D map`,
            description: `Accessible label for the toggle that enables or disables three-dimensional buildings and map tilt`,
          }),
          "aria-pressed": Ue,
          color: `mapSurface`,
          disabled: !L,
          radius: `full`,
          size: `inputIcon`,
          onClick: rn,
          children: (0, G.jsx)(ne, {
            id: `chatgpt.maps.3d.short`,
            defaultMessage: `3D`,
            description: `Short label on the button that toggles the three-dimensional map view`,
          }),
        })),
      (t[75] = L),
      (t[76] = rn),
      (t[77] = Ae),
      (t[78] = Ue),
      (t[79] = N),
      (t[80] = Sn))
    : (Sn = t[80]);
  let Cn;
  t[81] !== bn || t[82] !== Sn
    ? ((Cn = (0, G.jsxs)(G.Fragment, { children: [bn, xn, Sn] })),
      (t[81] = bn),
      (t[82] = Sn),
      (t[83] = Cn))
    : (Cn = t[83]);
  let wn = Cn,
    Tn = u ? `chatgpt-mapbox-fullscreen` : `chatgpt-mapbox-inline`,
    En;
  t[84] === Tn
    ? (En = t[85])
    : ((En = l(`chatgpt-mapbox h-full w-full`, Tn)),
      (t[84] = Tn),
      (t[85] = En));
  let Dn;
  t[86] !== z || t[87] !== En
    ? ((Dn = (0, G.jsx)(`div`, {
        ref: z,
        className: En,
        "data-testid": `chatgpt-map-canvas`,
        "data-map-transition": `map`,
      })),
      (t[86] = z),
      (t[87] = En),
      (t[88] = Dn))
    : (Dn = t[88]);
  let On;
  t[89] !== wn || t[90] !== u || t[91] !== w?.bottom || t[92] !== w?.right
    ? ((On =
        u &&
        (0, G.jsxs)(G.Fragment, {
          children: [
            (0, G.jsx)(G.Fragment, {
              children: (0, G.jsx)(`div`, {
                className: `absolute right-4 bottom-4 z-20 flex flex-col items-center gap-2`,
                style: { right: w?.right, bottom: w?.bottom },
                children: wn,
              }),
            }),
            null,
          ],
        })),
      (t[89] = wn),
      (t[90] = u),
      (t[91] = w?.bottom),
      (t[92] = w?.right),
      (t[93] = On))
    : (On = t[93]);
  let kn = a,
    An = Y.map((e) => {
      let { key: t } = e,
        i = jt.get(t);
      return i == null
        ? null
        : (0, G.jsx)(
            ut,
            {
              animate: u,
              mapRef: B,
              portal: e,
              registeredMarkersRef: K,
              children: (0, G.jsx)(`div`, {
                onMouseEnter: () => {
                  !u &&
                    s != null &&
                    n(A, Te, {
                      conversationId: A.get(Ce, s) ?? void 0,
                      entityId: typeof i.id == `string` ? i.id : void 0,
                      entityName: i.name,
                    });
                },
                onPointerEnter: (e) => b?.(t, e.pointerType === `mouse`),
                onPointerLeave: () => b?.(null),
                onFocusCapture: () => b?.(t, !1),
                onBlurCapture: () => b?.(null, !1),
                children: (0, G.jsx)(Ie, {
                  contentReferenceIndex: r,
                  isProvisional: u ? S?.has(t) === !0 && T !== t : void 0,
                  isSelected: C === t,
                  onOpenEntity: () => ae(i),
                  place: i,
                  presentation: `marker`,
                  stopNumber:
                    typeof i.mapEntityId == `string`
                      ? It.get(i.mapEntityId)
                      : void 0,
                  previewPortalContainer: u ? Ot : void 0,
                }),
              }),
            },
            t,
          );
    }),
    jn;
  t[94] !== kn || t[95] !== An
    ? ((jn = (0, G.jsx)(kn, { children: An })),
      (t[94] = kn),
      (t[95] = An),
      (t[96] = jn))
    : (jn = t[96]);
  let Mn;
  return (
    t[97] !== kt || t[98] !== Dn || t[99] !== On || t[100] !== jn
      ? ((Mn = (0, G.jsxs)(`div`, {
          ref: kt,
          className: `absolute inset-0`,
          children: [Dn, On, jn],
        })),
        (t[97] = kt),
        (t[98] = Dn),
        (t[99] = On),
        (t[100] = jn),
        (t[101] = Mn))
      : (Mn = t[101]),
    Mn
  );
}
function $e(e) {
  return [e.key, e];
}
function et(e) {
  let { marker: t } = e;
  return t.remove();
}
function tt(e) {
  let t = H(e);
  return t == null ? [] : [t];
}
function nt(e) {
  let t = H(e);
  return t == null ? [] : [t];
}
function rt(e) {
  return e.lng;
}
function it(e) {
  return e.lng;
}
function at(e) {
  return e.lat;
}
function ot(e) {
  return e.lat;
}
function st(e) {
  return e.route?.geometry.coordinates;
}
function ct(e) {
  return [Ne(e), e.longitude, e.latitude];
}
function lt(e) {
  return [Ne(e), e];
}
function ut(e) {
  let t = (0, ht.c)(29),
    {
      animate: n,
      children: a,
      mapRef: o,
      portal: s,
      registeredMarkersRef: c,
    } = e,
    l = r(),
    u = i(),
    d = n && !u,
    f = d ? 150 / 1e3 : 0,
    p;
  t[0] === f
    ? (p = t[1])
    : ((p = { duration: f, ease: fe }), (t[0] = f), (t[1] = p));
  let m = p,
    h,
    ee;
  (t[2] !== o || t[3] !== s || t[4] !== c
    ? ((h = () => {
        if (s.map === o.current)
          return (
            s.marker.addTo(s.map),
            c.current.includes(s) || c.current.push(s),
            () => {
              (s.marker.remove(),
                (c.current = c.current.filter((e) => e !== s)));
            }
          );
      }),
      (ee = [o, s, c]),
      (t[2] = o),
      (t[3] = s),
      (t[4] = c),
      (t[5] = h),
      (t[6] = ee))
    : ((h = t[5]), (ee = t[6])),
    (0, W.useLayoutEffect)(h, ee));
  let te;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = { opacity: 1, y: `0%`, scale: 1 }), (t[7] = te))
    : (te = t[7]);
  let ne = !l || void 0,
    g;
  t[8] === m
    ? (g = t[9])
    : ((g = { opacity: 0, scale: 0, transition: m }), (t[8] = m), (t[9] = g));
  let _;
  t[10] === d
    ? (_ = t[11])
    : ((_ = d ? { opacity: 0, y: `-100%`, scale: 0 } : !1),
      (t[10] = d),
      (t[11] = _));
  let re = !l,
    v;
  t[12] !== s.key || t[13] !== d
    ? ((v = d
        ? ((Array.from(s.key).reduce(dt, 0) % 100) / 100) * (150 / 1e3)
        : 0),
      (t[12] = s.key),
      (t[13] = d),
      (t[14] = v))
    : (v = t[14]);
  let y;
  t[15] !== v || t[16] !== m
    ? ((y = { ...m, delay: v }), (t[15] = v), (t[16] = m), (t[17] = y))
    : (y = t[17]);
  let b;
  t[18] !== a ||
  t[19] !== u ||
  t[20] !== y ||
  t[21] !== ne ||
  t[22] !== g ||
  t[23] !== _ ||
  t[24] !== re
    ? ((b = (0, G.jsx)(ae.div, {
        animate: te,
        "aria-hidden": ne,
        "data-reduced-motion": u,
        exit: g,
        initial: _,
        inert: re,
        transition: y,
        children: a,
      })),
      (t[18] = a),
      (t[19] = u),
      (t[20] = y),
      (t[21] = ne),
      (t[22] = g),
      (t[23] = _),
      (t[24] = re),
      (t[25] = b))
    : (b = t[25]);
  let ie;
  return (
    t[26] !== s.element || t[27] !== b
      ? ((ie = (0, gt.createPortal)(b, s.element)),
        (t[26] = s.element),
        (t[27] = b),
        (t[28] = ie))
      : (ie = t[28]),
    ie
  );
}
function dt(e, t) {
  return e + t.charCodeAt(0);
}
function ft({
  isFullscreen: e,
  hasFitted: t,
  resetRequested: n,
  hasSelectedBusiness: r,
  requestSource: i,
  lastFitAt: a,
  now: o,
}) {
  return !t || n || !e
    ? 0
    : r || i === `search-here` || i === `search-nearby`
      ? null
      : i === `composer` && a != null
        ? Math.max(0, 2e3 - (o - a))
        : 0;
}
function pt(e, t) {
  return (
    Math.abs(t.zoom - e.zoom) > 0.05 ||
    Math.abs(t.latitude - e.latitude) > 5e-4 ||
    Math.abs(t.longitude - e.longitude) > 5e-4
  );
}
function H(e) {
  return e.latitude == null || e.longitude == null
    ? null
    : { lat: e.latitude, lng: e.longitude };
}
function mt(e, t) {
  let n = Math.min(
      1,
      Math.max(0, e.clientWidth - 1) / Math.max(1, t.left + t.right),
    ),
    r = Math.min(
      1,
      Math.max(0, e.clientHeight - 1) / Math.max(1, t.top + t.bottom),
    );
  return {
    top: t.top * r,
    right: t.right * n,
    bottom: t.bottom * r,
    left: t.left * n,
  };
}
var ht, U, W, gt, G, _t, vt, yt, bt, xt;
function K() {
  return (K = e(() => {
    ((ht = _e()),
      y(),
      we(),
      oe(),
      _(),
      w(),
      pe(),
      de(),
      (U = t(Ae(), 1)),
      N(),
      (W = le()),
      (gt = v()),
      g(),
      re(),
      ve(),
      T(),
      S(),
      p(),
      c(),
      d(),
      ce(),
      D(),
      Re(),
      O(),
      F(),
      Pe(),
      I(),
      z(),
      Le(),
      M(),
      Ye(),
      j(),
      (G = ue()),
      (_t = `mapbox://styles/oai-data/cmk79jyx4003001r05n5kfi00`),
      (vt = `mapbox://styles/oai-data/cmkycbw49005e01skfrn19pqb`),
      (yt = 13.5),
      (bt = 16),
      (xt = 45));
  }))();
}
export { K as n, Ze as r, Qe as t };
//# sourceMappingURL=mapbox-canvas-e7f16ca8ef74.js.map
