import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $x as t,
  D$ as n,
  FE as r,
  Hcn as i,
  IE as a,
  ME as o,
  Nin as s,
  Oin as c,
  P$ as l,
  PE as u,
  Qcn as d,
  Ucn as f,
  Y5t as p,
  _7t as m,
  cE as h,
  cfn as g,
  dE as _,
  eln as v,
  f7t as y,
  fE as b,
  ikt as x,
  lE as S,
  m7t as C,
  mkt as w,
  n7t as ee,
  pE as te,
  sJt as ne,
  sfn as re,
  y7t as T,
} from "./app-shared-122c56612a72.js";
import {
  n as E,
  r as ie,
} from "./thread-scroll-controller-context-value-de2c61d97741.js";
import {
  n as D,
  t as O,
} from "./conversation-navigation-state-acb8ac21749f.js";
import {
  a as ae,
  i as oe,
  n as se,
  o as k,
  r as ce,
  t as le,
} from "./thread-virtualizer-e1964ca5c039.js";
function ue(e) {
  let t = (0, de.c)(15),
    { onNavigate: n } = e,
    r = (0, A.useRef)(null),
    i = (0, A.useRef)(null),
    [a, o] = (0, A.useState)(!1),
    c,
    l;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = () => {
        let e = r.current;
        if (e == null) return;
        let t = e.ownerDocument,
          n = e.closest(`[data-thread-scroll-footer]`) ?? e.parentElement,
          a = () => {
            let n = t.activeElement;
            n != null &&
              e.compareDocumentPosition(n) ===
                Node.DOCUMENT_POSITION_FOLLOWING &&
              (e.tabIndex = 0);
          },
          o = (t) => {
            t.key === `Tab` &&
              !t.shiftKey &&
              !t.defaultPrevented &&
              (e.tabIndex = -1);
          };
        return (
          t.addEventListener(`keydown`, o),
          n?.addEventListener(`focusin`, a),
          () => {
            (t.removeEventListener(`keydown`, o),
              n?.removeEventListener(`focusin`, a),
              i.current?.abort());
          }
        );
      }),
      (l = []),
      (t[0] = c),
      (t[1] = l))
    : ((c = t[0]), (l = t[1])),
    (0, A.useEffect)(c, l));
  let u;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = () => i.current?.abort()), (t[2] = u))
    : (u = t[2]);
  let d;
  t[3] === n
    ? (d = t[4])
    : ((d = (e) => {
        i.current?.abort();
        let t = e.currentTarget;
        t.tabIndex = -1;
        let r = new AbortController();
        ((i.current = r),
          o(!1),
          n(r.signal).then((e) => {
            !r.signal.aborted &&
              t.isConnected &&
              t.ownerDocument.activeElement === t &&
              (e?.isConnected ? e.focus({ preventScroll: !0 }) : o(!0));
          }));
      }),
      (t[3] = n),
      (t[4] = d));
  let f;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, j.jsx)(s, {
        id: `codex.conversation.latestResponse`,
        defaultMessage: `Latest response`,
        description: `Invisible heading before the composer; focusing it moves to the newest assistant response`,
      })),
      (t[5] = f))
    : (f = t[5]);
  let p;
  t[6] === d
    ? (p = t[7])
    : ((p = (0, j.jsx)(`h4`, {
        ref: r,
        className: `sr-only m-0 select-none`,
        tabIndex: 0,
        onBlur: u,
        onFocus: d,
        children: f,
      })),
      (t[6] = d),
      (t[7] = p));
  let m;
  t[8] === a
    ? (m = t[9])
    : ((m = a
        ? (0, j.jsx)(s, {
            id: `codex.conversation.latestResponseUnavailable`,
            defaultMessage: `No response available`,
            description: `Screen-reader announcement when navigation to the latest assistant response finds no response in the conversation`,
          })
        : null),
      (t[8] = a),
      (t[9] = m));
  let h;
  t[10] === m
    ? (h = t[11])
    : ((h = (0, j.jsx)(`span`, {
        className: `sr-only m-0`,
        role: `status`,
        children: m,
      })),
      (t[10] = m),
      (t[11] = h));
  let g;
  return (
    t[12] !== p || t[13] !== h
      ? ((g = (0, j.jsxs)(j.Fragment, { children: [p, h] })),
        (t[12] = p),
        (t[13] = h),
        (t[14] = g))
      : (g = t[14]),
    g
  );
}
var de, A, j;
function M() {
  return (M = e(() => {
    ((de = re()), (A = g()), c(), (j = v()));
  }))();
}
function N(e) {
  let t = (0, fe.c)(18),
    { ready: r, onNavigate: i } = e,
    a = C(n),
    o = T(x),
    s = ee(),
    c = s.state?.sidebarArea === `scheduled`,
    l;
  t[0] !== o || t[1] !== s.key
    ? ((l = { locationKey: s.key, accountId: o }),
      (t[0] = o),
      (t[1] = s.key),
      (t[2] = l))
    : (l = t[2]);
  let u = m(D, l),
    d = (0, P.useEffectEvent)(i),
    f;
  t[3] !== o ||
  t[4] !== u ||
  t[5] !== s.key ||
  t[6] !== d ||
  t[7] !== r ||
  t[8] !== c ||
  t[9] !== a
    ? ((f = () => {
        if (!c || !r || u) return;
        let e = new AbortController();
        return (
          d(e.signal).then(() => {
            e.signal.aborted ||
              a.set(D, { locationKey: s.key, accountId: o }, !0);
          }),
          () => e.abort()
        );
      }),
      (t[3] = o),
      (t[4] = u),
      (t[5] = s.key),
      (t[6] = d),
      (t[7] = r),
      (t[8] = c),
      (t[9] = a),
      (t[10] = f))
    : (f = t[10]);
  let p;
  return (
    t[11] !== o ||
    t[12] !== u ||
    t[13] !== s.key ||
    t[14] !== r ||
    t[15] !== c ||
    t[16] !== a
      ? ((p = [o, u, s.key, r, c, a]),
        (t[11] = o),
        (t[12] = u),
        (t[13] = s.key),
        (t[14] = r),
        (t[15] = c),
        (t[16] = a),
        (t[17] = p))
      : (p = t[17]),
    (0, P.useEffect)(f, p),
    null
  );
}
var fe, P;
function pe() {
  return (pe = e(() => {
    ((fe = re()), y(), (P = g()), p(), w(), O(), l());
  }))();
}
function F(e) {
  let t = (0, me.c)(5),
    { ref: n, onRetry: i } = e,
    a;
  t[0] === i
    ? (a = t[1])
    : ((a =
        i == null
          ? (0, I.jsxs)(`div`, {
              role: `status`,
              children: [
                (0, I.jsx)(r, {}),
                (0, I.jsx)(`span`, {
                  className: `sr-only`,
                  children: (0, I.jsx)(s, {
                    id: `chatgpt.pagination.loading`,
                    defaultMessage: `Loading older messages…`,
                    description: `Accessible status while an older page of conversation messages loads`,
                  }),
                }),
              ],
            })
          : (0, I.jsx)(o, {
              color: `secondary`,
              onClick: i,
              children: (0, I.jsx)(s, {
                id: `chatgpt.pagination.retry`,
                defaultMessage: `Try again`,
                description: `Button to retry loading older conversation messages after a failure`,
              }),
            })),
      (t[0] = i),
      (t[1] = a));
  let c;
  return (
    t[2] !== n || t[3] !== a
      ? ((c = (0, I.jsx)(`div`, {
          ref: n,
          className: `flex justify-center py-4`,
          children: a,
        })),
        (t[2] = n),
        (t[3] = a),
        (t[4] = c))
      : (c = t[4]),
    c
  );
}
var me, I;
function L() {
  return (L = e(() => {
    ((me = re()), c(), u(), a(), (I = v()));
  }))();
}
function he(e) {
  let n = (0, Oe.c)(219),
    {
      collapseEmptyRows: r,
      entries: a,
      RowComponent: o,
      onApiChange: s,
      onVisibleContentReady: c,
      className: l,
      gapPx: u,
      getBottomScrollPaddingPx: d,
      onLatestTurnHeightChange: f,
      preserveMeasuredTurnViewport: p,
      preserveUnderfilledViewport: m,
      getPendingRestoreScrollDistanceFromBottomPx: h,
      restoreScrollDistanceFromBottomPx: g,
      initialRestoreState: _,
      latestTurnFooter: v,
      latestTurnFooterKey: y,
      onRestoreStateChange: x,
      onViewportChange: C,
      latestTurnSynchronousMeasurementKey: w,
      synchronousMeasurementTurnKey: ee,
      retainedTurnKeys: re,
    } = e,
    T = r !== void 0 && r,
    E = u === void 0 ? je : u,
    D = p !== void 0 && p,
    O = m !== void 0 && m,
    [k, ue] = (0, V.useState)(null),
    de;
  n[0] !== k || n[1] !== O || n[2] !== a
    ? ((de = a.map((e) => ({
        turnKey: e.turnKey,
        gapBeforePx: e.gapBeforePx,
        estimatedHeightPx: e.estimatedHeightPx,
        minHeightPx:
          O && k?.turnKey === e.turnKey && e.turnKey === a.at(-1)?.turnKey
            ? Math.max(
                e.minHeightPx ?? 0,
                k.viewportHeightPx - k.heightOutsideTurnPx,
              )
            : e.minHeightPx,
        type: e.type,
      }))),
      (n[0] = k),
      (n[1] = O),
      (n[2] = a),
      (n[3] = de))
    : (de = n[3]);
  let A = de,
    j = ie(),
    M = te(),
    N = M * (globalThis.devicePixelRatio ?? 1),
    fe = _?.turnHeightsByKey ?? Ie,
    [P, pe] = (0, V.useState)(fe),
    [F, me] = (0, V.useState)(null),
    I;
  n[4] !== T ||
  n[5] !== A ||
  n[6] !== E ||
  n[7] !== d ||
  n[8] !== _ ||
  n[9] !== N ||
  n[10] !== j
    ? ((I = () => {
        let e = B(d);
        return ve(A, Se(j.getLastScrollDistanceFromBottomPx(), e), E, T, _, N);
      }),
      (n[4] = T),
      (n[5] = A),
      (n[6] = E),
      (n[7] = d),
      (n[8] = _),
      (n[9] = N),
      (n[10] = j),
      (n[11] = I))
    : (I = n[11]);
  let [L, he] = (0, V.useState)(I),
    [R] = (0, V.useState)(_e),
    z = (0, V.useSyncExternalStore)(R.subscribe, R.getSnapshot, R.getSnapshot),
    Re = (0, V.useRef)(null),
    H = (0, V.useRef)(P),
    U = (0, V.useRef)(L),
    ze = (0, V.useRef)(null),
    Be;
  n[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Be = new Map()), (n[12] = Be))
    : (Be = n[12]);
  let Ve = (0, V.useRef)(Be),
    He;
  n[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((He = new Map()), (n[13] = He))
    : (He = n[13]);
  let W = (0, V.useRef)(He),
    Ue;
  n[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ue = new WeakSet()), (n[14] = Ue))
    : (Ue = n[14]);
  let We = (0, V.useRef)(Ue),
    Ge;
  n[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ge = new Map()), (n[15] = Ge))
    : (Ge = n[15]);
  let Ke = (0, V.useRef)(Ge),
    qe;
  n[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((qe = new Map()), (n[16] = qe))
    : (qe = n[16]);
  let Je = (0, V.useRef)(qe),
    G = (0, V.useRef)(null),
    Ye = (0, V.useRef)(null),
    Xe = (0, V.useRef)(0),
    Ze = (0, V.useRef)(null),
    [Qe, $e] = (0, V.useState)(null),
    et = (0, V.useRef)(!1),
    tt = (0, V.useRef)(null),
    nt;
  n[17] !== T || n[18] !== A || n[19] !== E || n[20] !== N || n[21] !== P
    ? ((nt = le({
        collapseEmptyRows: T,
        entries: A,
        gapPx: E,
        measuredHeightsByKey: P,
        pixelScale: N,
      })),
      (n[17] = T),
      (n[18] = A),
      (n[19] = E),
      (n[20] = N),
      (n[21] = P),
      (n[22] = nt))
    : (nt = n[22]);
  let K = nt,
    rt = (0, V.useRef)(K),
    it = (0, V.useRef)(K),
    at = (0, V.useRef)(K),
    ot = (0, V.useRef)(null),
    st;
  n[23] === P
    ? (st = n[24])
    : ((st = () => {
        P !== H.current && pe(H.current);
      }),
      (n[23] = P),
      (n[24] = st));
  let ct;
  (n[25] !== T || n[26] !== A || n[27] !== E || n[28] !== N || n[29] !== P
    ? ((ct = [T, A, E, N, P]),
      (n[25] = T),
      (n[26] = A),
      (n[27] = E),
      (n[28] = N),
      (n[29] = P),
      (n[30] = ct))
    : (ct = n[30]),
    (0, V.useLayoutEffect)(st, ct));
  let lt;
  n[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((lt = (e) => {
        ((Re.current = e), me(e));
      }),
      (n[31] = lt))
    : (lt = n[31]);
  let ut = S(lt),
    dt;
  n[32] !== T ||
  n[33] !== A ||
  n[34] !== E ||
  n[35] !== K ||
  n[36] !== N ||
  n[37] !== P
    ? ((dt = () => {
        if (it.current !== K) {
          ((it.current = K),
            (rt.current =
              P === H.current
                ? K
                : le({
                    collapseEmptyRows: T,
                    entries: A,
                    gapPx: E,
                    measuredHeightsByKey: H.current,
                    pixelScale: N,
                  })));
          let e = Re.current;
          e != null && (e.style.height = `${rt.current.totalHeightPx}px`);
        }
        return rt.current;
      }),
      (n[32] = T),
      (n[33] = A),
      (n[34] = E),
      (n[35] = K),
      (n[36] = N),
      (n[37] = P),
      (n[38] = dt))
    : (dt = n[38]);
  let q = S(dt),
    ft;
  n[39] !== d || n[40] !== j || n[41] !== M
    ? ((ft = (e) => {
        let t = j.getScrollElement(),
          n = Re.current,
          r = t?.firstElementChild;
        return n == null || r == null
          ? e - B(d)
          : e -
              b(
                r.getBoundingClientRect().bottom -
                  n.getBoundingClientRect().bottom,
                M,
              );
      }),
      (n[39] = d),
      (n[40] = j),
      (n[41] = M),
      (n[42] = ft))
    : (ft = n[42]);
  let pt = S(ft),
    J = L.renderedRange;
  if (z != null) {
    let e = ce({
      layout: K,
      turnKey: z.turnKey,
      viewportHeightPx: L.viewportHeightPx,
    });
    e != null &&
      (J = oe({
        distanceFromBottomPx: e,
        layout: K,
        overscanCount: Pe,
        viewportHeightPx: L.viewportHeightPx,
      }));
  } else if (!xe(L.turnKeys, K.turnKeys)) {
    let e = L.turnKeys[L.renderedRange.startIndex];
    e != null && (J = ae({ anchorKey: e, layout: K, previousRange: J }) ?? J);
  }
  let mt;
  n[43] === g
    ? (mt = n[44])
    : ((mt = () => {
        G.current ?? g?.();
      }),
      (n[43] = g),
      (n[44] = mt));
  let Y = S(mt),
    ht;
  n[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ht = () => {
        tt.current != null &&
          (window.cancelAnimationFrame(tt.current), (tt.current = null));
      }),
      (n[45] = ht))
    : (ht = n[45]);
  let X = S(ht),
    gt;
  n[46] !== A.length || n[47] !== c || n[48] !== Y
    ? ((gt = () => {
        c == null ||
          et.current ||
          tt.current != null ||
          Re.current == null ||
          (A.length > 0 && W.current.size === 0) ||
          (tt.current = window.requestAnimationFrame(() => {
            tt.current = window.requestAnimationFrame(() => {
              ((tt.current = null),
                !(
                  et.current ||
                  Re.current == null ||
                  (A.length > 0 && W.current.size === 0)
                ) && ((et.current = !0), Y(), c()));
            });
          }));
      }),
      (n[46] = A.length),
      (n[47] = c),
      (n[48] = Y),
      (n[49] = gt))
    : (gt = n[49]);
  let _t = S(gt),
    vt;
  n[50] !== d || n[51] !== f || n[52] !== Y || n[53] !== j
    ? ((vt = (e) => {
        let t = B(d);
        (e.latestTurnHeightChange != null && f?.(e.latestTurnHeightChange),
          e.restoreScrollDistanceFromBottom
            ? Y()
            : e.scrollDistanceFromBottomPx != null &&
              j.compensateScrollToDistanceFromBottomPx(
                e.scrollDistanceFromBottomPx + B(d) - t,
              ));
      }),
      (n[50] = d),
      (n[51] = f),
      (n[52] = Y),
      (n[53] = j),
      (n[54] = vt))
    : (vt = n[54]);
  let yt = S(vt),
    bt;
  n[55] === q
    ? (bt = n[56])
    : ((bt = (e, t) => {
        if (G.current != null) return;
        let n = U.current,
          r = ye({
            current: n,
            distanceFromBottomPx: e,
            layout: q(),
            viewportHeightPx: t,
          });
        r !== n &&
          ((U.current = r),
          !(
            r.renderedRange.startIndex === n.renderedRange.startIndex &&
            r.renderedRange.endIndex === n.renderedRange.endIndex &&
            xe(r.turnKeys, n.turnKeys)
          ) && he(r));
      }),
      (n[55] = q),
      (n[56] = bt));
  let Z = S(bt),
    xt;
  n[57] !== q || n[58] !== C
    ? ((xt = (e, t) => {
        if (C == null) return;
        let n = q(),
          r = Math.max(0, Math.min(n.totalHeightPx, n.totalHeightPx - e)),
          i = Math.max(0, r - t);
        C({ viewportEndPx: r, viewportStartPx: i });
      }),
      (n[57] = q),
      (n[58] = C),
      (n[59] = xt))
    : (xt = n[59]);
  let Q = S(xt),
    St;
  n[60] === R
    ? (St = n[61])
    : ((St = (e) => {
        R.getSnapshot() === e && R.replace(null);
      }),
      (n[60] = R),
      (n[61] = St));
  let Ct = S(St),
    wt;
  n[62] === R
    ? (wt = n[63])
    : ((wt = (e, t, n) =>
        n?.signal?.aborted
          ? Promise.resolve()
          : new Promise((r) => {
              let i = () => {
                  R.getSnapshot() === a && R.replace(null);
                },
                a = {
                  align: n?.align ?? `center`,
                  complete: () => {
                    (n?.signal?.removeEventListener(`abort`, i), r());
                  },
                  getTargetElement: t,
                  turnKey: e,
                };
              (he(U.current),
                R.replace(a),
                n?.signal?.addEventListener(`abort`, i, { once: !0 }));
            })),
      (n[62] = R),
      (n[63] = wt));
  let Tt = S(wt),
    Et;
  n[64] === q
    ? (Et = n[65])
    : ((Et = (e) => {
        let t = q(),
          n = t.turnIndexByKey.get(e);
        if (n == null) return null;
        let r = t.topOffsetsPx[n],
          i = t.heightsPx[n];
        return r == null || i == null ? null : { endPx: r + i, startPx: r };
      }),
      (n[64] = q),
      (n[65] = Et));
  let Dt = S(Et),
    Ot;
  n[66] !== f || n[67] !== j || n[68] !== M
    ? ((Ot = () => {
        let e = 0,
          t = null;
        for (let [n, r] of Je.current)
          ((e += r),
            (t == null ||
              t.compareDocumentPosition(n) ===
                Node.DOCUMENT_POSITION_FOLLOWING) &&
              (t = n));
        t != null &&
          f?.({
            heightDeltaPx: null,
            heightPx: null,
            bottomViewportOverflowPx: Te({
              scrollElement: j.getScrollElement(),
              turnElement: t,
              windowZoom: M,
            }),
            turnElement: t,
            followContentHeightPx: e,
          });
      }),
      (n[66] = f),
      (n[67] = j),
      (n[68] = M),
      (n[69] = Ot))
    : (Ot = n[69]);
  let kt = S(Ot),
    At;
  n[70] !== T ||
  n[71] !== yt ||
  n[72] !== A ||
  n[73] !== E ||
  n[74] !== d ||
  n[75] !== q ||
  n[76] !== pt ||
  n[77] !== h ||
  n[78] !== N ||
  n[79] !== D ||
  n[80] !== j ||
  n[81] !== R ||
  n[82] !== M
    ? ((At = (e, t) => {
        let n = t === void 0 || t,
          r = q(),
          i = G.current,
          a = H.current,
          o = a,
          s = 0,
          c = !1,
          l = null,
          u = 0,
          f = !1,
          p = !1,
          m = j.getLastScrollDistanceFromBottomPx(),
          g = B(d),
          _ = Se(m, g),
          v = D ? null : (h?.() ?? null),
          y = i == null ? _ : U.current.distanceFromBottomPx,
          b = y;
        if (D && R.getSnapshot() == null && h?.() == null) {
          let e = xe(at.current.turnKeys, r.turnKeys) ? r : at.current,
            t = e === r ? (i?.scrollDistanceFromBottomPx ?? m) : m,
            n = be({
              distanceFromBottomPx: pt(t),
              preferLatestVisibleRow: t < g,
              layout: e,
              measuredHeightsByKey: a,
              nextLayout: r,
              viewportHeightPx: U.current.viewportHeightPx,
            }),
            o = n == null ? null : r.turnIndexByKey.get(n);
          o != null && (b = r.bottomOffsetsPx[o] ?? y);
        }
        for (let [t, n] of e) {
          let { element: e, heightPx: i } = n,
            d = W.current.get(t);
          if (d !== e) continue;
          let m = Math.max(+!T, i),
            g = a[t];
          if (g === m) continue;
          (o === a && (o = { ...a }), (o[t] = m));
          let _ = r.turnIndexByKey.get(t);
          if (_ == null) continue;
          let v = _ === r.turnKeys.length - 1,
            y = Math.round(Math.max(A[_]?.minHeightPx ?? 0, m) * N) / N,
            x = y - (r.heightsPx[_] ?? y);
          ((p = p || g == null || x !== 0),
            v && ((c = !0), (s += g == null ? 0 : x), (l = d)),
            (f ||= T && (y === 0 || r.heightsPx[_] === 0)));
          let S = r.bottomOffsetsPx[_] ?? 0;
          x !== 0 && S <= b && (D || (h != null && !v)) && (u += x);
        }
        if (o === a) return !1;
        if (!p) return ((H.current = o), !1);
        let x = le({
          collapseEmptyRows: T,
          entries: A,
          gapPx: E,
          measuredHeightsByKey: o,
          pixelScale: N,
        });
        if (f)
          for (let [e, t] of x.gapsBeforePx.entries()) {
            let n = t - (r.gapsBeforePx[e] ?? 0);
            n !== 0 &&
              (r.bottomOffsetsPx[e] ?? 0) + (r.heightsPx[e] ?? 0) <= b &&
              (D || (h != null && e !== r.turnKeys.length - 1)) &&
              (u += n);
          }
        let S =
            D &&
            j.shouldFollowContentGrowth() &&
            Ce(m, g) &&
            l?.querySelector(`[data-preserve-turn-viewport]`) == null,
          C = i?.restoreScrollDistanceFromBottom || v != null,
          w = j.getScrollElement(),
          ee = w != null && ne(w),
          te = null;
        C ||
          (te = S
            ? 0
            : u === 0
              ? (i?.scrollDistanceFromBottomPx ?? (ee && (D || !c) ? m : null))
              : (i?.scrollDistanceFromBottomPx ??
                  j.getUnroundedScrollDistanceFromBottomPx(m)) + u);
        let re = U.current.distanceFromBottomPx;
        C ? (re = v ?? re) : te != null && (re = Se(te, g));
        let ie = ye({
            current: U.current,
            distanceFromBottomPx: re,
            layout: x,
            viewportHeightPx: U.current.viewportHeightPx,
          }),
          O = i?.latestTurnHeightChange,
          ae = l ?? O?.turnElement ?? null,
          oe = {
            latestTurnHeightChange:
              c || O != null
                ? {
                    heightDeltaPx: (O?.heightDeltaPx ?? 0) + s,
                    heightPx: x.heightsPx.at(-1) ?? null,
                    bottomViewportOverflowPx: Te({
                      scrollElement: j.getScrollElement(),
                      turnElement: ae,
                      windowZoom: M,
                    }),
                    turnElement: ae,
                    followContentHeightPx: null,
                  }
                : null,
            restoreScrollDistanceFromBottom: C,
            scrollDistanceFromBottomPx: te,
            turnHeightsByKey: o,
          },
          se = Re.current;
        if (
          c &&
          e.size === 1 &&
          i == null &&
          ie === U.current &&
          x.gapsBeforePx.at(-1) === r.gapsBeforePx.at(-1) &&
          se != null
        )
          return (
            (H.current = o),
            (rt.current = x),
            (at.current = x),
            l?.parentElement != null &&
              ((l.parentElement.style.height = `${x.heightsPx.at(-1)}px`),
              (l.parentElement.style.minHeight = ``)),
            (se.style.height = `${x.totalHeightPx}px`),
            yt(oe),
            !0
          );
        ot.current ??= r;
        let k = () => {
          ((H.current = o),
            (rt.current = x),
            pe(o),
            ie !== U.current && ((U.current = ie), he(ie)));
        };
        return ((G.current = oe), n ? (0, ke.flushSync)(k) : k(), !0);
      }),
      (n[70] = T),
      (n[71] = yt),
      (n[72] = A),
      (n[73] = E),
      (n[74] = d),
      (n[75] = q),
      (n[76] = pt),
      (n[77] = h),
      (n[78] = N),
      (n[79] = D),
      (n[80] = j),
      (n[81] = R),
      (n[82] = M),
      (n[83] = At))
    : (At = n[83]);
  let $ = S(At),
    jt;
  n[84] !== $ || n[85] !== kt
    ? ((jt = () => {
        if (Ye.current != null) return Ye.current;
        let e = new ResizeObserver((e) => {
          let n = new Map(),
            r = !1;
          for (let i of e) {
            let e = Ve.current.get(i.target);
            if (e == null) continue;
            let { height: a } = t(i);
            bb611: switch (e.kind) {
              case `turn`:
                n.set(e.turnKey, { element: i.target, heightPx: a });
                break bb611;
              case `latest-turn-follow-content`:
                (Je.current.set(e.element, a), (r = !0));
            }
          }
          ($(n), r && kt());
        });
        return ((Ye.current = e), e);
      }),
      (n[84] = $),
      (n[85] = kt),
      (n[86] = jt))
    : (jt = n[86]);
  let Mt = S(jt),
    Nt;
  n[87] !== Mt || n[88] !== _t
    ? ((Nt = (e, t) => {
        if (t == null) return;
        (Ve.current.set(t, { kind: `turn`, turnKey: e }),
          W.current.set(e, t),
          We.current.has(t) || Ke.current.set(e, t));
        let n = Mt();
        return (
          n.observe(t),
          _t(),
          () => {
            (n.unobserve(t),
              Ve.current.delete(t),
              Ke.current.get(e) === t && Ke.current.delete(e),
              W.current.get(e) === t && W.current.delete(e));
          }
        );
      }),
      (n[87] = Mt),
      (n[88] = _t),
      (n[89] = Nt))
    : (Nt = n[89]);
  let Pt = S(Nt),
    Ft;
  n[90] !== $ || n[91] !== A || n[92] !== ee || n[93] !== M
    ? ((Ft = () => {
        let e = ee ?? A.at(-1)?.turnKey;
        if (e == null) return;
        let t = W.current.get(e);
        if (t == null) return;
        let n = b(t.getBoundingClientRect().height, M);
        n <= 0 || $(new Map([[e, { element: t, heightPx: n }]]), !1);
      }),
      (n[90] = $),
      (n[91] = A),
      (n[92] = ee),
      (n[93] = M),
      (n[94] = Ft))
    : (Ft = n[94]);
  let It = S(Ft),
    Lt;
  n[95] === Mt
    ? (Lt = n[96])
    : ((Lt = (e) => {
        if (e == null) return;
        (Ve.current.set(e, { element: e, kind: `latest-turn-follow-content` }),
          Je.current.set(e, 0));
        let t = Mt();
        return (
          t.observe(e),
          () => {
            (t.unobserve(e), Ve.current.delete(e), Je.current.delete(e));
          }
        );
      }),
      (n[95] = Mt),
      (n[96] = Lt));
  let Rt = S(Lt),
    zt;
  (n[97] !== $ || n[98] !== M
    ? ((zt = () => {
        let e = Ke.current;
        if (e.size === 0) {
          Xe.current = 0;
          return;
        }
        if (Ze.current != null) return;
        if (Xe.current >= Ne) {
          Ze.current = requestAnimationFrame((e) => {
            ((Ze.current = null), (Xe.current = 0), $e(e));
          });
          return;
        }
        ((Xe.current += 1), (Ke.current = new Map()));
        let t = new Map();
        for (let [n, r] of e) {
          if (W.current.get(n) !== r) continue;
          let e = b(r.getBoundingClientRect().height, M);
          e > 0 && (We.current.add(r), t.set(n, { element: r, heightPx: e }));
        }
        if (t.size > 0) {
          if ($(t, !1))
            for (let [t, n] of e)
              W.current.get(t) === n && Ke.current.set(t, n);
          else Xe.current = 0;
        }
      }),
      (n[97] = $),
      (n[98] = M),
      (n[99] = zt))
    : (zt = n[99]),
    (0, V.useLayoutEffect)(zt));
  let Bt, Vt;
  (n[100] !== w || n[101] !== It
    ? ((Bt = () => {
        w != null && It();
      }),
      (Vt = [w, It]),
      (n[100] = w),
      (n[101] = It),
      (n[102] = Bt),
      (n[103] = Vt))
    : ((Bt = n[102]), (Vt = n[103])),
    (0, V.useLayoutEffect)(Bt, Vt));
  let Ht, Ut;
  (n[104] !== yt || n[105] !== P
    ? ((Ht = () => {
        let e = G.current;
        e != null && e.turnHeightsByKey === P && ((G.current = null), yt(e));
      }),
      (Ut = [yt, P]),
      (n[104] = yt),
      (n[105] = P),
      (n[106] = Ht),
      (n[107] = Ut))
    : ((Ht = n[106]), (Ut = n[107])),
    (0, V.useLayoutEffect)(Ht, Ut));
  let Wt;
  n[108] !== A ||
  n[109] !== k ||
  n[110] !== K.heightsPx ||
  n[111] !== O ||
  n[112] !== P ||
  n[113] !== F ||
  n[114] !== M
    ? ((Wt = (e) => {
        if (!O || k?.viewportHeightPx === e) return;
        if (k != null) {
          (0, ke.flushSync)(() => {
            ue({ ...k, viewportHeightPx: e });
          });
          return;
        }
        let t = F?.closest(`[data-thread-user-message-navigation-content]`),
          n = t?.lastElementChild,
          r = A.at(-1)?.turnKey;
        if (
          t == null ||
          n == null ||
          r == null ||
          A.some((e) => P[e.turnKey] == null)
        )
          return;
        let i =
          b(
            t.getBoundingClientRect().bottom - n.getBoundingClientRect().bottom,
            M,
          ) - parseFloat(getComputedStyle(t).paddingBottom);
        i <= 24 ||
          (0, ke.flushSync)(() => {
            ue({
              turnKey: r,
              heightOutsideTurnPx: e - (K.heightsPx.at(-1) ?? 0) - i,
              viewportHeightPx: e,
            });
          });
      }),
      (n[108] = A),
      (n[109] = k),
      (n[110] = K.heightsPx),
      (n[111] = O),
      (n[112] = P),
      (n[113] = F),
      (n[114] = M),
      (n[115] = Wt))
    : (Wt = n[115]);
  let Gt = S(Wt),
    Kt,
    qt;
  (n[116] !== Dt || n[117] !== s || n[118] !== Tt
    ? ((Kt = () => {
        if (s != null)
          return (
            s({ getEntryGeometry: Dt, scrollToKey: Tt }),
            () => {
              s(null);
            }
          );
      }),
      (qt = [Dt, s, Tt]),
      (n[116] = Dt),
      (n[117] = s),
      (n[118] = Tt),
      (n[119] = Kt),
      (n[120] = qt))
    : ((Kt = n[119]), (qt = n[120])),
    (0, V.useEffect)(Kt, qt));
  let Jt, Yt;
  (n[121] === X
    ? ((Jt = n[122]), (Yt = n[123]))
    : ((Jt = () => () => {
        ((et.current = !1), X());
      }),
      (Yt = [X]),
      (n[121] = X),
      (n[122] = Jt),
      (n[123] = Yt)),
    (0, V.useLayoutEffect)(Jt, Yt));
  let Xt;
  n[124] !== X || n[125] !== _t
    ? ((Xt = () => (_t(), X)), (n[124] = X), (n[125] = _t), (n[126] = Xt))
    : (Xt = n[126]);
  let Zt;
  (n[127] !== X ||
  n[128] !== A.length ||
  n[129] !== c ||
  n[130] !== _t ||
  n[131] !== F
    ? ((Zt = [X, A.length, c, _t, F]),
      (n[127] = X),
      (n[128] = A.length),
      (n[129] = c),
      (n[130] = _t),
      (n[131] = F),
      (n[132] = Zt))
    : (Zt = n[132]),
    (0, V.useEffect)(Xt, Zt));
  let Qt, $t;
  (n[133] === R
    ? ((Qt = n[134]), ($t = n[135]))
    : ((Qt = () => {
        let e = Ve.current,
          t = W.current,
          n = Je.current;
        return () => {
          (Ze.current != null &&
            (cancelAnimationFrame(Ze.current), (Ze.current = null)),
            Ye.current?.disconnect(),
            (Ye.current = null),
            e.clear(),
            t.clear(),
            Ke.current.clear(),
            n.clear(),
            (G.current = null),
            R.replace(null));
        };
      }),
      ($t = [R]),
      (n[133] = R),
      (n[134] = Qt),
      (n[135] = $t)),
    (0, V.useEffect)(Qt, $t));
  let en, tn;
  (n[136] === x
    ? ((en = n[137]), (tn = n[138]))
    : ((en = () => {
        if (x != null)
          return () => {
            x(we(H.current, U.current.turnKeys, U.current.renderedRange));
          };
      }),
      (tn = [x]),
      (n[136] = x),
      (n[137] = en),
      (n[138] = tn)),
    (0, V.useLayoutEffect)(en, tn));
  let {
      addScrollListener: nn,
      addUserScrollListener: rn,
      getScrollElement: an,
    } = j,
    on,
    sn;
  (n[139] !== nn ||
  n[140] !== rn ||
  n[141] !== d ||
  n[142] !== an ||
  n[143] !== Gt ||
  n[144] !== O ||
  n[145] !== Q ||
  n[146] !== Y ||
  n[147] !== F ||
  n[148] !== Z
    ? ((on = () => {
        let e = an();
        if (e == null) return;
        let n = () => (
            (ze.current ??= e.clientHeight),
            ze.current || U.current.viewportHeightPx || Me
          ),
          r = nn((e) => {
            let t = Se(e, B(d));
            Z(t, n());
          }),
          i = rn((e) => {
            Q(Se(e, B(d)), n());
          }),
          a = new ResizeObserver((r) => {
            let i = r.find((t) => t.target === e);
            if (i != null) {
              let { height: e } = t(i);
              ((ze.current = e), Z(U.current.distanceFromBottomPx, e), Y());
            }
            Gt(n());
          });
        return (
          a.observe(e),
          O && F != null && a.observe(F),
          () => {
            (r(), i(), a.disconnect());
          }
        );
      }),
      (sn = [nn, rn, d, an, Gt, O, Q, Y, F, Z]),
      (n[139] = nn),
      (n[140] = rn),
      (n[141] = d),
      (n[142] = an),
      (n[143] = Gt),
      (n[144] = O),
      (n[145] = Q),
      (n[146] = Y),
      (n[147] = F),
      (n[148] = Z),
      (n[149] = on),
      (n[150] = sn))
    : ((on = n[149]), (sn = n[150])),
    (0, V.useLayoutEffect)(on, sn));
  let cn;
  n[151] !== $ ||
  n[152] !== d ||
  n[153] !== K ||
  n[154] !== z ||
  n[155] !== j ||
  n[156] !== R ||
  n[157] !== Ct ||
  n[158] !== Z ||
  n[159] !== M
    ? ((cn = () => {
        if (z == null || R.getSnapshot() !== z || Ze.current != null) return;
        let e = j.getScrollElement();
        if (e == null) return;
        let t = new Map();
        for (let [e, n] of W.current) {
          let r = b(n.getBoundingClientRect().height, M);
          r > 0 && t.set(e, { element: n, heightPx: r });
        }
        if ($(t, !1) || G.current != null) return;
        let n = W.current.get(z.turnKey),
          r = n == null ? null : (z.getTargetElement?.(n) ?? n),
          i =
            n == null || r == null
              ? Ee({
                  align: z.align,
                  layout: K,
                  turnKey: z.turnKey,
                  viewportHeightPx: e.clientHeight,
                })
              : De({
                  align: z.align,
                  layout: K,
                  targetElement: r,
                  turnElement: n,
                  turnKey: z.turnKey,
                  viewportHeightPx: e.clientHeight,
                  windowZoom: M,
                });
        if (i == null) {
          queueMicrotask(() => Ct(z));
          return;
        }
        let a =
          z.align === `top` && r != null
            ? Math.max(
                0,
                j.getLastScrollDistanceFromBottomPx() -
                  b(
                    r.getBoundingClientRect().top -
                      e.getBoundingClientRect().top,
                    M,
                  ) +
                  Fe,
              )
            : i + B(d);
        (j.scrollToDistanceFromBottomPx(a, `instant`, `user`),
          Z(Math.max(0, a - B(d)), e.clientHeight),
          queueMicrotask(() => Ct(z)));
      }),
      (n[151] = $),
      (n[152] = d),
      (n[153] = K),
      (n[154] = z),
      (n[155] = j),
      (n[156] = R),
      (n[157] = Ct),
      (n[158] = Z),
      (n[159] = M),
      (n[160] = cn))
    : (cn = n[160]);
  let ln;
  (n[161] !== $ ||
  n[162] !== d ||
  n[163] !== K ||
  n[164] !== Qe ||
  n[165] !== z ||
  n[166] !== j ||
  n[167] !== R ||
  n[168] !== Ct ||
  n[169] !== Z ||
  n[170] !== M
    ? ((ln = [$, K, Qe, z, j, R, Ct, d, Z, M]),
      (n[161] = $),
      (n[162] = d),
      (n[163] = K),
      (n[164] = Qe),
      (n[165] = z),
      (n[166] = j),
      (n[167] = R),
      (n[168] = Ct),
      (n[169] = Z),
      (n[170] = M),
      (n[171] = ln))
    : (ln = n[171]),
    (0, V.useLayoutEffect)(cn, ln));
  let un;
  n[172] !== d ||
  n[173] !== q ||
  n[174] !== pt ||
  n[175] !== h ||
  n[176] !== z ||
  n[177] !== D ||
  n[178] !== j ||
  n[179] !== Z
    ? ((un = () => {
        if (G.current != null) return;
        let e = at.current,
          t = q(),
          n = ot.current ?? t;
        ((ot.current = null), (at.current = t));
        let r = j.getScrollElement(),
          i = r != null && ne(r);
        if (
          z != null ||
          (!i && !D) ||
          (i && !D && e.turnKeys.at(-1) !== n.turnKeys.at(-1)) ||
          e === n
        )
          return;
        let a = B(d),
          o = j.getLastScrollDistanceFromBottomPx(),
          s = Se(o, a);
        if ((h?.() ?? null) != null) return;
        if (j.shouldFollowContentGrowth() && Ce(o, a)) {
          i && j.compensateScrollToDistanceFromBottomPx(0);
          return;
        }
        let c = be({
          distanceFromBottomPx: pt(o),
          preferLatestVisibleRow: o < a,
          layout: e,
          measuredHeightsByKey: H.current,
          nextLayout: n,
          viewportHeightPx: U.current.viewportHeightPx,
        });
        if (c == null) return;
        let l = se({
          anchorKey: c,
          distanceFromBottomPx: s,
          nextLayout: n,
          previousLayout: e,
        });
        l == null ||
          (!i && l === s) ||
          (Z(l, U.current.viewportHeightPx),
          j.compensateScrollToDistanceFromBottomPx(
            j.getUnroundedScrollDistanceFromBottomPx(o) + l - s,
          ));
      }),
      (n[172] = d),
      (n[173] = q),
      (n[174] = pt),
      (n[175] = h),
      (n[176] = z),
      (n[177] = D),
      (n[178] = j),
      (n[179] = Z),
      (n[180] = un))
    : (un = n[180]);
  let dn;
  (n[181] !== d ||
  n[182] !== q ||
  n[183] !== pt ||
  n[184] !== h ||
  n[185] !== K ||
  n[186] !== z ||
  n[187] !== D ||
  n[188] !== j ||
  n[189] !== Z
    ? ((dn = [d, q, pt, h, K, z, D, j, Z]),
      (n[181] = d),
      (n[182] = q),
      (n[183] = pt),
      (n[184] = h),
      (n[185] = K),
      (n[186] = z),
      (n[187] = D),
      (n[188] = j),
      (n[189] = Z),
      (n[190] = dn))
    : (dn = n[190]),
    (0, V.useLayoutEffect)(un, dn));
  let fn;
  n[191] !== z || n[192] !== Q || n[193] !== Y || n[194] !== Z
    ? ((fn = () => {
        z == null &&
          G.current == null &&
          (Z(U.current.distanceFromBottomPx, U.current.viewportHeightPx),
          Y(),
          Q(U.current.distanceFromBottomPx, U.current.viewportHeightPx));
      }),
      (n[191] = z),
      (n[192] = Q),
      (n[193] = Y),
      (n[194] = Z),
      (n[195] = fn))
    : (fn = n[195]);
  let pn;
  (n[196] !== K || n[197] !== z || n[198] !== Q || n[199] !== Y || n[200] !== Z
    ? ((pn = [K, z, Q, Y, Z]),
      (n[196] = K),
      (n[197] = z),
      (n[198] = Q),
      (n[199] = Y),
      (n[200] = Z),
      (n[201] = pn))
    : (pn = n[201]),
    (0, V.useLayoutEffect)(fn, pn));
  let mn;
  n[202] !== A || n[203] !== y
    ? ((mn = y ?? A.at(-1)?.turnKey), (n[202] = A), (n[203] = y), (n[204] = mn))
    : (mn = n[204]);
  let hn = mn,
    gn = a
      .slice(J.startIndex, J.endIndex)
      .map((e, t) => ({ entry: e, turnIndex: J.startIndex + t }));
  for (let e of new Set(re)) {
    let t = K.turnIndexByKey.get(e);
    if (t == null || (t >= J.startIndex && t < J.endIndex)) continue;
    let n = a[t];
    n != null && gn.push({ entry: n, turnIndex: t });
  }
  gn.sort(ge);
  let _n;
  n[205] === l
    ? (_n = n[206])
    : ((_n = i(`relative shrink-0`, l)), (n[205] = l), (n[206] = _n));
  let vn;
  n[207] === K.totalHeightPx
    ? (vn = n[208])
    : ((vn = { height: K.totalHeightPx }),
      (n[207] = K.totalHeightPx),
      (n[208] = vn));
  let yn = `${K.topOffsetsPx[J.startIndex] ?? 0}px`,
    bn;
  n[209] === yn
    ? (bn = n[210])
    : ((bn = { marginTop: yn }), (n[209] = yn), (n[210] = bn));
  let xn = gn.map((e) => {
      let { entry: t, turnIndex: n } = e;
      return (0, Ae.jsx)(
        Le,
        {
          entry: t,
          gapBeforePx: n === J.startIndex ? 0 : (K.gapsBeforePx[n] ?? 0),
          retainedTopPx:
            n < J.startIndex || n >= J.endIndex ? K.topOffsetsPx[n] : void 0,
          latestTurnFollowContentRef:
            n === A.length - 1 && f != null ? Rt : void 0,
          latestTurnFooter: t.turnKey === hn ? v : void 0,
          RowComponent: o,
          measuredHeightPx: P[t.turnKey] == null ? void 0 : K.heightsPx[n],
          constrainedHeightPx:
            n !== A.length - 1 &&
            z?.turnKey !== t.turnKey &&
            P[t.turnKey] == null
              ? K.heightsPx[n]
              : void 0,
          observeTurnElement: Pt,
        },
        t.turnKey,
      );
    }),
    Sn;
  n[211] !== bn || n[212] !== xn
    ? ((Sn = (0, Ae.jsx)(`div`, {
        className: `flex flex-col`,
        style: bn,
        children: xn,
      })),
      (n[211] = bn),
      (n[212] = xn),
      (n[213] = Sn))
    : (Sn = n[213]);
  let Cn;
  return (
    n[214] !== ut || n[215] !== _n || n[216] !== vn || n[217] !== Sn
      ? ((Cn = (0, Ae.jsx)(`div`, {
          ref: ut,
          className: _n,
          style: vn,
          children: Sn,
        })),
        (n[214] = ut),
        (n[215] = _n),
        (n[216] = vn),
        (n[217] = Sn),
        (n[218] = Cn))
      : (Cn = n[218]),
    Cn
  );
}
function ge(e, t) {
  return e.turnIndex - t.turnIndex;
}
function _e() {
  return new Re();
}
function R(e) {
  let t = (0, Oe.c)(24),
    {
      entry: n,
      gapBeforePx: r,
      latestTurnFollowContentRef: a,
      latestTurnFooter: o,
      RowComponent: s,
      constrainedHeightPx: c,
      measuredHeightPx: l,
      retainedTopPx: u,
      observeTurnElement: d,
    } = e,
    { turnKey: f } = n,
    p;
  t[0] !== d || t[1] !== f
    ? ((p = (e) => d(f, e)), (t[0] = d), (t[1] = f), (t[2] = p))
    : (p = t[2]);
  let m = S(p),
    h = u != null && `absolute inset-x-0`,
    g = c != null && `overflow-hidden`,
    _;
  t[3] !== h || t[4] !== g
    ? ((_ = i(h, g)), (t[3] = h), (t[4] = g), (t[5] = _))
    : (_ = t[5]);
  let v = l ?? c,
    y = u == null ? r : 0,
    b = l == null ? n.minHeightPx : void 0,
    x;
  t[6] !== u || t[7] !== v || t[8] !== y || t[9] !== b
    ? ((x = { height: v, marginTop: y, minHeight: b, top: u }),
      (t[6] = u),
      (t[7] = v),
      (t[8] = y),
      (t[9] = b),
      (t[10] = x))
    : (x = t[10]);
  let C;
  t[11] !== s || t[12] !== n || t[13] !== a || t[14] !== o
    ? ((C = (0, Ae.jsx)(s, {
        entry: n,
        latestTurnFooter: o,
        latestTurnFollowContentRef: a,
      })),
      (t[11] = s),
      (t[12] = n),
      (t[13] = a),
      (t[14] = o),
      (t[15] = C))
    : (C = t[15]);
  let w;
  t[16] !== m || t[17] !== C || t[18] !== f
    ? ((w = (0, Ae.jsx)(`div`, {
        ref: m,
        className: `[&_[data-virtualized-turn-content]]:[content-visibility:visible]`,
        "data-turn-key": f,
        children: C,
      })),
      (t[16] = m),
      (t[17] = C),
      (t[18] = f),
      (t[19] = w))
    : (w = t[19]);
  let ee;
  return (
    t[20] !== w || t[21] !== _ || t[22] !== x
      ? ((ee = (0, Ae.jsx)(`div`, { className: _, style: x, children: w })),
        (t[20] = w),
        (t[21] = _),
        (t[22] = x),
        (t[23] = ee))
      : (ee = t[23]),
    ee
  );
}
function ve(e, t, n, r, i, a) {
  let o = le({
      collapseEmptyRows: r,
      entries: e,
      gapPx: n,
      measuredHeightsByKey: i?.turnHeightsByKey ?? Ie,
      pixelScale: a,
    }),
    s = Me,
    c = Math.min(t, o.totalHeightPx),
    l = oe({
      distanceFromBottomPx: c,
      layout: o,
      overscanCount: Pe,
      viewportHeightPx: s,
    });
  return {
    distanceFromBottomPx: c,
    renderedRange:
      (i?.renderedWindow == null
        ? null
        : ae({
            anchorKey: i.renderedWindow.anchorKey,
            layout: o,
            previousRange: {
              startIndex: 0,
              endIndex: Math.min(
                i.renderedWindow.count,
                l.endIndex - l.startIndex,
              ),
            },
          })) ?? l,
    turnKeys: o.turnKeys,
    viewportHeightPx: s,
  };
}
function ye({
  current: e,
  distanceFromBottomPx: t,
  layout: n,
  viewportHeightPx: r,
}) {
  let i = Math.min(t, n.totalHeightPx),
    a = oe({
      distanceFromBottomPx: i,
      layout: n,
      overscanCount: Pe,
      viewportHeightPx: r,
    }),
    o = z(e.renderedRange, a) ? e.renderedRange : a;
  return e.distanceFromBottomPx === i &&
    e.viewportHeightPx === r &&
    e.renderedRange.startIndex === o.startIndex &&
    e.renderedRange.endIndex === o.endIndex &&
    xe(e.turnKeys, n.turnKeys)
    ? e
    : {
        distanceFromBottomPx: i,
        renderedRange: o,
        turnKeys: n.turnKeys,
        viewportHeightPx: r,
      };
}
function z(e, t) {
  return e.startIndex <= t.startIndex && e.endIndex >= t.endIndex;
}
function be({
  distanceFromBottomPx: e,
  preferLatestVisibleRow: t,
  layout: n,
  measuredHeightsByKey: r,
  nextLayout: i,
  viewportHeightPx: a,
}) {
  let o = oe({
      distanceFromBottomPx: e,
      layout: n,
      overscanCount: 0,
      viewportHeightPx: Math.max(0, a + Math.min(0, e)),
    }),
    s = null;
  for (let c = o.startIndex; c < o.endIndex; c += 1) {
    let o = n.turnKeys[c];
    if (
      o != null &&
      !n.gapKeys.has(o) &&
      (!n.collapseEmptyRows || (n.heightsPx[c] ?? 0) > 0) &&
      r[o] != null &&
      i.turnIndexByKey.has(o) &&
      (n.bottomOffsetsPx[c] ?? 0) < e + a &&
      (n.bottomOffsetsPx[c] ?? 0) + (n.heightsPx[c] ?? 0) > e
    ) {
      if (t) s = o;
      else if (
        ((s ??= o),
        (n.bottomOffsetsPx[c] ?? 0) + (n.heightsPx[c] ?? 0) <= e + a)
      )
        return o;
    }
  }
  return s;
}
function xe(e, t) {
  return e === t || (e.length === t.length && e.every((e, n) => e === t[n]));
}
function B(e) {
  return Math.max(0, e?.() ?? 0);
}
function Se(e, t) {
  return Math.max(0, e - t);
}
function Ce(e, t) {
  return t === 0 && e <= 24;
}
function we(e, t, n) {
  let r = {};
  for (let n of t) {
    let t = e[n];
    t != null && (r[n] = t);
  }
  let i = t[n.startIndex];
  return Object.keys(r).length === 0 || i == null
    ? null
    : {
        renderedWindow: { anchorKey: i, count: n.endIndex - n.startIndex },
        turnHeightsByKey: r,
      };
}
function Te({ scrollElement: e, turnElement: t, windowZoom: n }) {
  return e == null || t == null
    ? 0
    : b(t.getBoundingClientRect().bottom - e.getBoundingClientRect().bottom, n);
}
function Ee({ align: e, layout: t, turnKey: n, viewportHeightPx: r }) {
  if (e === `center`) return ce({ layout: t, turnKey: n, viewportHeightPx: r });
  let i = t.turnIndexByKey.get(n);
  return i == null
    ? null
    : Math.max(0, (t.bottomOffsetsPx[i] ?? 0) + (t.heightsPx[i] ?? 0) - r + Fe);
}
function De({
  align: e,
  layout: t,
  targetElement: n,
  turnElement: r,
  turnKey: i,
  windowZoom: a,
  viewportHeightPx: o,
}) {
  let s = t.turnIndexByKey.get(i);
  if (s == null) return null;
  let c = r.getBoundingClientRect(),
    l = n.getBoundingClientRect(),
    u = b(l.top - c.top, a),
    d = b(l.height, a),
    f = (t.bottomOffsetsPx[s] ?? 0) + (t.heightsPx[s] ?? 0) - u;
  return e === `top` ? Math.max(0, f - o + Fe) : Math.max(0, f - d / 2 - o / 2);
}
var Oe, V, ke, Ae, je, Me, Ne, Pe, Fe, Ie, Le, Re;
function H() {
  return (H = e(() => {
    ((Oe = re()),
      f(),
      (V = g()),
      (ke = d()),
      _(),
      E(),
      h(),
      k(),
      (Ae = v()),
      (je = 12),
      (Me = 800),
      (Ne = 8),
      (Pe = 2),
      (Fe = 10),
      (Ie = {}),
      (Le = (0, V.memo)(R)),
      (Re = class {
        request = null;
        listeners = new Set();
        getSnapshot = () => this.request;
        subscribe = (e) => (
          this.listeners.add(e),
          () => {
            this.listeners.delete(e);
          }
        );
        replace(e) {
          if (this.request === e) return;
          let t = this.request;
          ((this.request = e), t?.complete());
          for (let e of this.listeners) e();
        }
      }));
  }))();
}
export { N as a, M as c, L as i, H as n, pe as o, F as r, ue as s, he as t };
//# sourceMappingURL=virtualized-turn-list-453843716210.js.map
