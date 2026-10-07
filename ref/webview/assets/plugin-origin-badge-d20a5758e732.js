import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Aq as n,
  BTt as r,
  DCt as i,
  DZ as a,
  EJt as o,
  EU as s,
  EZ as c,
  G8 as l,
  GJt as u,
  HTt as d,
  Hcn as f,
  Hdn as p,
  KJt as m,
  KNt as h,
  KTt as g,
  M3 as _,
  ME as v,
  MKt as y,
  N3 as b,
  Nin as x,
  Nq as ee,
  OCt as S,
  OU as C,
  Oin as w,
  P3 as T,
  P7t as E,
  PE as D,
  QT as O,
  R7t as k,
  Rin as A,
  SH as j,
  SZ as M,
  Sdn as te,
  T8 as N,
  UTt as P,
  Ucn as F,
  W8 as I,
  XT as L,
  _7t as R,
  b7 as z,
  bH as B,
  bJt as V,
  cfn as H,
  dYt as U,
  eln as W,
  f7t as G,
  g5 as K,
  gH as q,
  gtt as ne,
  h5 as J,
  j3 as Y,
  jR as X,
  jTt as re,
  kJt as ie,
  m7t as ae,
  mH as oe,
  oUt as se,
  pH as ce,
  qG as le,
  sfn as ue,
  uYt as de,
  udn as fe,
  v4t as pe,
  vH as me,
  vtt as he,
  w8 as ge,
  x7 as _e,
  xH as ve,
  xZ as ye,
  y7t as be,
  yH as xe,
  yTt as Se,
} from "./app-shared-122c56612a72.js";
import {
  B0t as Ce,
  Di as we,
  Oi as Te,
  SMn as Ee,
  _Mn as De,
  abn as Oe,
  bZ as ke,
  fZ as Ae,
  gMn as je,
  mNn as Me,
  nZ as Ne,
  obn as Pe,
  pZ as Fe,
  q0t as Ie,
  tZ as Le,
  tbn as Re,
  wMn as ze,
} from "./app-initial-69cd8dbddec5.js";
import { i as Be, r as Ve } from "./plugin-disabled-reason-5d537fdb666d.js";
function He(e) {
  let t = (0, Ge.c)(8),
    { container: n, sectionIds: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = {}), (t[0] = i))
    : (i = t[0]);
  let a = (0, Ke.useRef)(i),
    o;
  t[1] !== n || t[2] !== r
    ? ((o = { container: n, sectionElementsRef: a, sectionIds: r }),
      (t[1] = n),
      (t[2] = r),
      (t[3] = o))
    : (o = t[3]);
  let s = Ue(o),
    c;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (e, t) => {
        if (t == null) {
          delete a.current[e];
          return;
        }
        a.current[e] = t;
      }),
      (t[4] = c))
    : (c = t[4]);
  let l = c,
    u;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (e) => {
        a.current[e]?.scrollIntoView({ behavior: `smooth`, block: `start` });
      }),
      (t[5] = u))
    : (u = t[5]);
  let d = u,
    f;
  return (
    t[6] === s
      ? (f = t[7])
      : ((f = { activeSectionId: s, scrollToSection: d, setSectionElement: l }),
        (t[6] = s),
        (t[7] = f)),
    f
  );
}
function Ue(e) {
  let t = (0, Ge.c)(8),
    { container: n, sectionElementsRef: r, sectionIds: i } = e,
    a;
  t[0] !== n || t[1] !== r || t[2] !== i
    ? ((a = (e) => {
        if (n == null) return We;
        let t = () => {
          e();
        };
        n.addEventListener(`scroll`, t, { passive: !0 });
        let a = typeof ResizeObserver > `u` ? null : new ResizeObserver(t);
        if (a != null) {
          a.observe(n);
          for (let e of i) {
            let t = r.current[e];
            t != null && a.observe(t);
          }
        }
        return () => {
          (n.removeEventListener(`scroll`, t), a?.disconnect());
        };
      }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a))
    : (a = t[3]);
  let o = a,
    s;
  t[4] !== n || t[5] !== r || t[6] !== i
    ? ((s = () => {
        if (i.length === 0) return null;
        if (n == null) return i[0];
        let e = n.getBoundingClientRect().top + qe,
          t = i[0];
        for (let n of i) {
          let i = r.current[n];
          if (i != null) {
            if (i.getBoundingClientRect().top <= e) t = n;
            else break;
          }
        }
        return t;
      }),
      (t[4] = n),
      (t[5] = r),
      (t[6] = i),
      (t[7] = s))
    : (s = t[7]);
  let c = s;
  return (0, Ke.useSyncExternalStore)(o, c, c);
}
function We() {}
var Ge, Ke, qe;
function Je() {
  return (Je = e(() => {
    ((Ge = ue()), (Ke = H()), (qe = 96));
  }))();
}
function Ye(e) {
  let t = (0, et.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Z.jsx)(`div`, {
          className: `mx-auto flex w-full max-w-[var(--thread-content-max-width)] flex-col gap-1 px-panel pt-panel`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function Xe(e) {
  let t = (0, et.c)(46),
    {
      ariaLabel: n,
      sections: r,
      children: i,
      className: a,
      contentInnerClassName: o,
      scrollContainerClassName: s,
      disableScrollFade: c,
      header: l,
      navOrientation: u,
      navAccessory: d,
      navFooter: p,
      navSections: m,
      onSelectNavSection: h,
      showNav: g,
    } = e,
    _ = c !== void 0 && c,
    v = u === void 0 ? `vertical` : u,
    y = g === void 0 || g,
    b = (0, tt.useRef)(null),
    [x, ee] = (0, tt.useState)(null),
    S;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (e) => {
        b.current !== e && ((b.current = e), ee(e));
      }),
      (t[0] = S))
    : (S = t[0]);
  let C = S,
    w;
  t[1] === r ? (w = t[2]) : ((w = r.map(Ze)), (t[1] = r), (t[2] = w));
  let T;
  t[3] !== x || t[4] !== w
    ? ((T = { container: x, sectionIds: w }),
      (t[3] = x),
      (t[4] = w),
      (t[5] = T))
    : (T = t[5]);
  let { activeSectionId: E, scrollToSection: D, setSectionElement: O } = He(T),
    k = m ?? r,
    A = y && k.length > 0,
    j;
  t[6] === a
    ? (j = t[7])
    : ((j = f(
        `flex min-h-0 w-full flex-1 flex-col gap-8 [--sectioned-page-leading-inset:0.5rem]`,
        a,
      )),
      (t[6] = a),
      (t[7] = j));
  let M;
  t[8] === l
    ? (M = t[9])
    : ((M = l == null ? null : (0, Z.jsx)(Ye, { children: l })),
      (t[8] = l),
      (t[9] = M));
  let te = A
      ? v === `vertical`
        ? `flex min-h-0 w-full flex-1 flex-col gap-8 lg:grid lg:grid-cols-[theme(spacing.32)_minmax(0,1fr)] lg:items-start lg:gap-10`
        : `flex min-h-0 w-full flex-1 flex-col gap-8`
      : `flex min-h-0 w-full flex-1 flex-col`,
    N;
  t[10] === te ? (N = t[11]) : ((N = f(te)), (t[10] = te), (t[11] = N));
  let P;
  t[12] !== E ||
  t[13] !== n ||
  t[14] !== d ||
  t[15] !== p ||
  t[16] !== v ||
  t[17] !== h ||
  t[18] !== D ||
  t[19] !== A ||
  t[20] !== k
    ? ((P = A
        ? (0, Z.jsx)($e, {
            activeSectionId: E,
            accessory: d,
            ariaLabel: n,
            footer: p,
            orientation: v,
            onSelectSection: h ?? D,
            sections: k,
          })
        : null),
      (t[12] = E),
      (t[13] = n),
      (t[14] = d),
      (t[15] = p),
      (t[16] = v),
      (t[17] = h),
      (t[18] = D),
      (t[19] = A),
      (t[20] = k),
      (t[21] = P))
    : (P = t[21]);
  let F;
  t[22] === O
    ? (F = t[23])
    : ((F = { setSectionElement: O }), (t[22] = O), (t[23] = F));
  let I = !_ && `vertical-scroll-fade-mask [--edge-fade-distance:1rem]`,
    L;
  t[24] !== s || t[25] !== I
    ? ((L = f(
        `relative min-h-0 w-full flex-1 overflow-y-auto [scrollbar-gutter:stable] lg:h-full`,
        I,
        s,
      )),
      (t[24] = s),
      (t[25] = I),
      (t[26] = L))
    : (L = t[26]);
  let R;
  t[27] === o
    ? (R = t[28])
    : ((R = f(`mx-auto w-full max-w-[var(--thread-content-max-width)]`, o)),
      (t[27] = o),
      (t[28] = R));
  let z;
  t[29] !== i || t[30] !== R
    ? ((z = (0, Z.jsx)(`div`, { className: R, children: i })),
      (t[29] = i),
      (t[30] = R),
      (t[31] = z))
    : (z = t[31]);
  let B;
  t[32] !== L || t[33] !== z
    ? ((B = (0, Z.jsx)(`div`, { className: L, ref: C, children: z })),
      (t[32] = L),
      (t[33] = z),
      (t[34] = B))
    : (B = t[34]);
  let V;
  t[35] !== F || t[36] !== B
    ? ((V = (0, Z.jsx)(nt.Provider, { value: F, children: B })),
      (t[35] = F),
      (t[36] = B),
      (t[37] = V))
    : (V = t[37]);
  let H;
  t[38] !== N || t[39] !== P || t[40] !== V
    ? ((H = (0, Z.jsxs)(`div`, { className: N, children: [P, V] })),
      (t[38] = N),
      (t[39] = P),
      (t[40] = V),
      (t[41] = H))
    : (H = t[41]);
  let U;
  return (
    t[42] !== H || t[43] !== j || t[44] !== M
      ? ((U = (0, Z.jsxs)(`div`, { className: j, children: [M, H] })),
        (t[42] = H),
        (t[43] = j),
        (t[44] = M),
        (t[45] = U))
      : (U = t[45]),
    U
  );
}
function Ze(e) {
  return e.id;
}
function Qe(e) {
  let t = (0, et.c)(14),
    {
      id: n,
      title: r,
      action: i,
      count: a,
      stickyHeader: o,
      showDivider: s,
      children: c,
    } = e,
    l = o !== void 0 && o,
    u = s === void 0 || s,
    d = (0, tt.useContext)(nt),
    f;
  t[0] !== n || t[1] !== d
    ? ((f = (e) => {
        d?.setSectionElement(n, e);
      }),
      (t[0] = n),
      (t[1] = d),
      (t[2] = f))
    : (f = t[2]);
  let p;
  t[3] !== i || t[4] !== a || t[5] !== u || t[6] !== l || t[7] !== r
    ? ((p =
        r == null && i == null && a == null
          ? null
          : (0, Z.jsx)(we, {
              action: i,
              count: a,
              showDivider: u,
              sticky: l,
              title: r,
            })),
      (t[3] = i),
      (t[4] = a),
      (t[5] = u),
      (t[6] = l),
      (t[7] = r),
      (t[8] = p))
    : (p = t[8]);
  let m;
  return (
    t[9] !== c || t[10] !== n || t[11] !== f || t[12] !== p
      ? ((m = (0, Z.jsxs)(`section`, {
          className: `flex flex-col gap-4`,
          id: n,
          ref: f,
          children: [p, c],
        })),
        (t[9] = c),
        (t[10] = n),
        (t[11] = f),
        (t[12] = p),
        (t[13] = m))
      : (m = t[13]),
    m
  );
}
function $e(e) {
  let t = (0, et.c)(11),
    {
      activeSectionId: n,
      accessory: r,
      ariaLabel: i,
      footer: a,
      orientation: o,
      onSelectSection: s,
      sections: c,
    } = e,
    l = o === `vertical` ? `hidden lg:block lg:self-start` : `w-full`,
    u;
  t[0] !== r ||
  t[1] !== n ||
  t[2] !== a ||
  t[3] !== s ||
  t[4] !== o ||
  t[5] !== c
    ? ((u =
        o === `vertical`
          ? (0, Z.jsx)(`div`, {
              className: `flex flex-col gap-1`,
              children: c.map((e) =>
                (0, Z.jsx)(
                  `a`,
                  {
                    href: `#${e.id}`,
                    className: f(
                      `text-start text-lg leading-6 transition-colors`,
                      n === e.id
                        ? `text-default`
                        : `text-secondary hover:text-default`,
                    ),
                    onClick: (t) => {
                      (t.preventDefault(), s(e.id));
                    },
                    children: e.title,
                  },
                  e.id,
                ),
              ),
            })
          : (0, Z.jsx)(`div`, {
              className: `flex w-full flex-col gap-8`,
              children: (0, Z.jsxs)(`div`, {
                className: `mx-auto flex w-full flex-col gap-8 px-panel lg:max-w-none`,
                children: [
                  a,
                  (0, Z.jsxs)(`div`, {
                    className: `flex w-full min-w-0 flex-wrap items-center justify-center gap-3`,
                    children: [
                      c.map((e) =>
                        (0, Z.jsx)(
                          v,
                          {
                            color: n === e.id ? `secondary` : `ghost`,
                            size: `toolbar`,
                            onClick: () => {
                              s(e.id);
                            },
                            "aria-pressed": n === e.id,
                            children: e.title,
                          },
                          e.id,
                        ),
                      ),
                      r == null
                        ? null
                        : (0, Z.jsxs)(`div`, {
                            className: `flex items-center gap-3`,
                            children: [
                              (0, Z.jsx)(`div`, {
                                className: `h-6 w-px bg-border-subtle`,
                              }),
                              r,
                            ],
                          }),
                    ],
                  }),
                ],
              }),
            })),
      (t[0] = r),
      (t[1] = n),
      (t[2] = a),
      (t[3] = s),
      (t[4] = o),
      (t[5] = c),
      (t[6] = u))
    : (u = t[6]);
  let d;
  return (
    t[7] !== i || t[8] !== l || t[9] !== u
      ? ((d = (0, Z.jsx)(`nav`, {
          "aria-label": i,
          className: l,
          children: u,
        })),
        (t[7] = i),
        (t[8] = l),
        (t[9] = u),
        (t[10] = d))
      : (d = t[10]),
    d
  );
}
var et, tt, Z, nt;
function rt() {
  return (rt = e(() => {
    ((et = ue()),
      F(),
      (tt = H()),
      D(),
      Te(),
      Je(),
      (Z = W()),
      (nt = (0, tt.createContext)(null)));
  }))();
}
function it(e) {
  let t = (0, st.c)(11),
    {
      hostId: n,
      pluginIds: r,
      pluginName: i,
      surface: a,
      isConnectionReady: o,
      children: s,
    } = e,
    c = o !== void 0 && o,
    l = be(oe),
    u = be(q),
    d;
  if (
    t[0] !== l ||
    t[1] !== s ||
    t[2] !== n ||
    t[3] !== u ||
    t[4] !== c ||
    t[5] !== r ||
    t[6] !== i ||
    t[7] !== a
  ) {
    let e;
    t[9] === r
      ? (e = t[10])
      : ((e = (e) => r.includes(e.plugin_id)), (t[9] = r), (t[10] = e));
    let o = l.find(e);
    ((d =
      o == null || u == null
        ? s
        : (0, Q.jsx)(
            at,
            {
              campaignId: o.campaign_id,
              hostId: n,
              identity: u,
              pluginName: i,
              surface: a,
              isConnectionReady: c,
              children: s,
            },
            JSON.stringify([u.userId, u.accountId, o.campaign_id, n, a]),
          )),
      (t[0] = l),
      (t[1] = s),
      (t[2] = n),
      (t[3] = u),
      (t[4] = c),
      (t[5] = r),
      (t[6] = i),
      (t[7] = a),
      (t[8] = d));
  } else d = t[8];
  return d;
}
function at(e) {
  let t = (0, st.c)(67),
    {
      campaignId: n,
      hostId: r,
      identity: i,
      pluginName: a,
      surface: o,
      isConnectionReady: s,
      children: c,
    } = e,
    l = ae(u),
    d = A(),
    f;
  t[0] !== r || t[1] !== n
    ? ((f = { campaignId: n, hostId: r }), (t[0] = r), (t[1] = n), (t[2] = f))
    : (f = t[2]);
  let { data: p, isError: m } = R(j, f),
    h = be(me),
    g =
      p?.kind === `offer` &&
      (!m || p.offer.claim_status != null || p.offer.reward_granted_at != null)
        ? p.offer
        : null,
    _ = g?.campaign_id ?? n,
    y;
  t[3] !== h || t[4] !== g
    ? ((y = g == null ? null : ce(g, h)), (t[3] = h), (t[4] = g), (t[5] = y))
    : (y = t[5]);
  let b = y,
    ee = i?.accountId,
    S = i?.userId,
    C;
  t[6] !== ee || t[7] !== S
    ? ((C = Ee({ accountId: ee, userId: S })),
      (t[6] = ee),
      (t[7] = S),
      (t[8] = C))
    : (C = t[8]);
  let w = C,
    T = c != null && b === `pending` && s && i != null,
    E;
  t[9] !== w || t[10] !== T
    ? ((E = { ...w, staleTime: w.staleTime, enabled: T }),
      (t[9] = w),
      (t[10] = T),
      (t[11] = E))
    : (E = t[11]);
  let { data: D, isError: O, isFetching: k } = U(E),
    M;
  t[12] !== D || t[13] !== O || t[14] !== k || t[15] !== g
    ? ((M =
        g != null &&
        !O &&
        !k &&
        D?.some(
          (e) =>
            le(e.connector_id) === le(g.connector_id) &&
            e.auth_status === `ACTIVE` &&
            e.visibility !== `HIDDEN`,
        )),
      (t[12] = D),
      (t[13] = O),
      (t[14] = k),
      (t[15] = g),
      (t[16] = M))
    : (M = t[16]);
  let te = M,
    N;
  t[17] !== _ ||
  t[18] !== i?.accountId ||
  t[19] !== i?.userId ||
  t[20] !== g?.claim_expires_at
    ? ((N = JSON.stringify([i?.userId, i?.accountId, _, g?.claim_expires_at])),
      (t[17] = _),
      (t[18] = i?.accountId),
      (t[19] = i?.userId),
      (t[20] = g?.claim_expires_at),
      (t[21] = N))
    : (N = t[21]);
  let P = N,
    F = R(ft, P),
    I = (0, ct.useRef)(null),
    z = (0, ct.useRef)(null),
    V = c == null && b === `available`,
    H;
  t[22] !== _ ||
  t[23] !== i ||
  t[24] !== g ||
  t[25] !== l ||
  t[26] !== b ||
  t[27] !== o
    ? ((H = () =>
        g == null || b !== `available` || !B(l, i)
          ? !1
          : (ve(l, _, i, `impression`, { surface: pt[o] }), !0)),
      (t[22] = _),
      (t[23] = i),
      (t[24] = g),
      (t[25] = l),
      (t[26] = b),
      (t[27] = o),
      (t[28] = H))
    : (H = t[28]);
  let W = (0, ct.useEffectEvent)(H),
    G;
  t[29] !== _ || t[30] !== V || t[31] !== W
    ? ((G = () => {
        let e = I.current;
        if (!V || e == null || typeof IntersectionObserver > `u`) return;
        let t = !1,
          n = !0,
          r = () => {
            n &&
              t &&
              document.visibilityState === `visible` &&
              z.current !== _ &&
              W() &&
              (z.current = _);
          },
          i = new IntersectionObserver(
            (e) => {
              ((t = e.some(ot)), r());
            },
            { threshold: 0.5 },
          );
        return (
          i.observe(e),
          document.addEventListener(`visibilitychange`, r),
          () => {
            ((n = !1),
              i.disconnect(),
              document.removeEventListener(`visibilitychange`, r));
          }
        );
      }),
      (t[29] = _),
      (t[30] = V),
      (t[31] = W),
      (t[32] = G))
    : (G = t[32]);
  let K;
  if (
    (t[33] !== _ || t[34] !== V
      ? ((K = [V, _]), (t[33] = _), (t[34] = V), (t[35] = K))
      : (K = t[35]),
    (0, ct.useEffect)(G, K),
    c != null)
  ) {
    let e = b === `pending` && s && !!te && F === !1,
      n;
    t[36] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, Q.jsx)(`span`, {
          className: `min-w-0 flex-1 text-base font-semibold`,
          children: (0, Q.jsx)(x, {
            id: `plugins.incentive.almostThere`,
            defaultMessage: `Almost there!`,
            description: `Heading of the credit reminder after installing a promotional plugin`,
          }),
        })),
        (t[36] = n))
      : (n = t[36]);
    let r;
    t[37] === d
      ? (r = t[38])
      : ((r = d.formatMessage({
          id: `plugins.incentive.dismissCreditTip`,
          defaultMessage: `Dismiss credit tip`,
          description: `Accessible label for the close button on the promotional plugin credit reminder`,
        })),
        (t[37] = d),
        (t[38] = r));
    let i;
    t[39] !== P || t[40] !== l
      ? ((i = () => {
          let e = l.get(dt);
          e != null && l.set(lt, [...e.slice(-99), P]);
        }),
        (t[39] = P),
        (t[40] = l),
        (t[41] = i))
      : (i = t[41]);
    let a;
    t[42] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, Q.jsx)(ne, {})), (t[42] = a))
      : (a = t[42]);
    let o;
    t[43] !== r || t[44] !== i
      ? ((o = (0, Q.jsxs)(`div`, {
          className: `flex items-start gap-3`,
          children: [
            n,
            (0, Q.jsx)(v, {
              color: `ghostMuted`,
              size: `iconCircleSm`,
              "aria-label": r,
              onClick: i,
              children: a,
            }),
          ],
        })),
        (t[43] = r),
        (t[44] = i),
        (t[45] = o))
      : (o = t[45]);
    let u;
    t[46] !== _ || t[47] !== g?.reward_credits
      ? ((u =
          _ === `hubspot-2026-09`
            ? (0, Q.jsx)(x, {
                id: `plugins.incentive.hubspot.tryForWorkspaceCredits`,
                defaultMessage: `Try this plugin to earn {credits, plural, one {# credit} other {# credits}} for your workspace`,
                description: `Reminder for the independent HubSpot promotion, where successful use in Chat, Work, or Codex qualifies. credits is the server-provided reward amount.`,
                values: { credits: g?.reward_credits },
              })
            : (0, Q.jsx)(x, {
                id: `plugins.incentive.tryPluginForWorkspaceCredits`,
                defaultMessage: `Try this plugin in Work or Codex to earn {credits, plural, one {# credit} other {# credits}} for your workspace.`,
                description: `Post-install reminder to try the installed plugin in Work or Codex to earn credits for the workspace. Work and Codex are mode names; ordinary ChatGPT chats do not qualify. credits is the server-provided reward amount.`,
                values: { credits: g?.reward_credits },
              })),
        (t[46] = _),
        (t[47] = g?.reward_credits),
        (t[48] = u))
      : (u = t[48]);
    let f;
    t[49] !== o || t[50] !== u
      ? ((f = (0, Q.jsxs)(`div`, {
          className: `flex w-full min-w-0 flex-col gap-1 text-sm`,
          children: [o, u],
        })),
        (t[49] = o),
        (t[50] = u),
        (t[51] = f))
      : (f = t[51]);
    let p;
    return (
      t[52] !== c || t[53] !== e || t[54] !== f
        ? ((p = (0, Q.jsx)(L, {
            open: e,
            side: `top`,
            sideOffset: 20,
            align: `center`,
            variant: `coachmark`,
            tooltipMaxWidth: `min(16rem, var(--radix-tooltip-content-available-width), calc(100vw - 16px))`,
            interactive: !0,
            disableHoverOpen: !0,
            closeOnTriggerBlur: !1,
            tooltipContent: f,
            children: c,
          })),
          (t[52] = c),
          (t[53] = e),
          (t[54] = f),
          (t[55] = p))
        : (p = t[55]),
      p
    );
  }
  let q;
  t[56] !== g || t[57] !== b || t[58] !== o
    ? ((q =
        g != null && b === `available`
          ? (0, Q.jsx)(Ve, {
              ref: I,
              credits: g.reward_credits,
              showRequirements: o === `detail`,
            })
          : null),
      (t[56] = g),
      (t[57] = b),
      (t[58] = o),
      (t[59] = q))
    : (q = t[59]);
  let J = q;
  if (o !== `detail` || J == null) return J;
  let Y;
  t[60] === a
    ? (Y = t[61])
    : ((Y = (0, Q.jsx)(x, {
        id: `plugins.incentive.rewardRequirements`,
        defaultMessage: `Earn workspace credits by installing and successfully using the {pluginName} plugin`,
        description: `Requirements shown on hover or focus of the promotional credit badge on plugin details; pluginName is the plugin's display name. Installation and successful use are both required.`,
        values: { pluginName: a },
      })),
      (t[60] = a),
      (t[61] = Y));
  let X;
  t[62] === J
    ? (X = t[63])
    : ((X = (0, Q.jsx)(`span`, { className: `inline-flex`, children: J })),
      (t[62] = J),
      (t[63] = X));
  let re;
  return (
    t[64] !== Y || t[65] !== X
      ? ((re = (0, Q.jsx)(`div`, {
          className: `flex max-w-sm flex-col items-start gap-2 select-none`,
          children: (0, Q.jsx)(L, {
            tabIndex: 0,
            tooltipContent: Y,
            children: X,
          }),
        })),
        (t[64] = Y),
        (t[65] = X),
        (t[66] = re))
      : (re = t[66]),
    re
  );
}
function ot(e) {
  return e.isIntersecting && e.intersectionRatio >= 0.5;
}
var st, ct, Q, lt, ut, dt, ft, pt;
function mt() {
  return (mt = e(() => {
    ((st = ue()),
      y(),
      de(),
      G(),
      (ct = H()),
      w(),
      fe(),
      ze(),
      D(),
      he(),
      O(),
      m(),
      i(),
      Be(),
      xe(),
      (Q = W()),
      (lt = S(`plugin-credit-coachmark-dismissals-v1`, [])),
      (ut = te(p()).max(100).catch([]).optional()),
      (dt = k(u, ({ get: e }) => ut.parse(e(lt)))),
      (ft = E(u, (e, { get: t }) => t(dt)?.includes(e))),
      (pt = {
        directory: se.CODEX_PLUGIN_MARKETPLACE_SURFACE_DIRECTORY,
        search: se.CODEX_PLUGIN_MARKETPLACE_SURFACE_DIRECTORY_SEARCH,
        detail: se.CODEX_PLUGIN_MARKETPLACE_SURFACE_DETAILS,
      }));
  }))();
}
var ht, gt, _t;
function vt() {
  return (vt = e(() => {
    ((ht = [`Imagegen`, `Sora`, `PDF`, `Doc`, `Spreadsheet`, `Playwright`]),
      (gt = new Set(ht.map((e) => e.toLowerCase()))),
      (_t = new Map(ht.map((e, t) => [e.toLowerCase(), t]))));
  }))();
}
function yt({
  currentTab: e,
  isCurrentTabLoading: t,
  isManagePage: n,
  isPluginsEnabled: r,
  tabCounts: i,
}) {
  return n
    ? r
      ? e === `mcps` || t || i[e] > 0
        ? e
        : (qt.find((e) => i[e] > 0) ?? `mcps`)
      : `mcps`
    : e;
}
function bt(e) {
  return e.trim().toLowerCase();
}
function xt(e) {
  let t = bt(e);
  if (t.length === 0) return [];
  let n = t.replace(/[^a-z0-9]+/g, ``);
  return n === t ? [t] : [t, n];
}
function St(e) {
  let t = new Set();
  for (let n of e) if (n != null) for (let e of xt(n)) t.add(e);
  return t;
}
function Ct(e) {
  return St([Oe(e.path), e.name, c(e.name), n(e)]);
}
function wt(e) {
  return St([e.id, e.name, c(e.name)]);
}
function Tt(e) {
  let t = new Set();
  for (let { skill: n } of e) for (let e of Ct(n)) t.add(e);
  return t;
}
function Et({ installedSkillMatchKeys: e, skill: t }) {
  for (let n of wt(t)) if (e.has(n)) return !0;
  return !1;
}
function Dt({ installedSkills: e, skill: t }) {
  let n = wt(t);
  for (let { skill: t } of e) for (let e of Ct(t)) if (n.has(e)) return t;
  return null;
}
function Ot({
  installedRecommendedSkillIds: e,
  installedSkillMatchKeys: t,
  skills: n,
}) {
  return n.filter(
    (n) => e.has(n.id) || !Et({ installedSkillMatchKeys: t, skill: n }),
  );
}
function kt({ installedSkills: e, recommendedSkills: t }) {
  let n = new Set();
  for (let e of t) for (let t of wt(e)) n.add(t);
  return e.filter(({ skill: e }) => {
    for (let t of Ct(e)) if (n.has(t)) return !1;
    return !0;
  });
}
function At(e, t) {
  return e.length === 0 || t.join(` `).toLowerCase().includes(e);
}
function jt(e) {
  return Re(e.filter((e) => ye(e.path)?.pluginId == null));
}
function Mt({ recommendedSkills: e, skills: t }) {
  return e == null
    ? []
    : kt({
        installedSkills: jt(t.filter((e) => e.scope === `user`)),
        recommendedSkills: e,
      });
}
function Nt({ skills: e, query: t }) {
  return e.filter(({ skill: e }) => At(t, [e.name, n(e), X(e)]));
}
function Pt({ query: e, suggestions: t }) {
  return (t ?? []).filter(
    (t) => t.type === `skill` && At(e, [t.name, t.description]),
  );
}
function Ft({ skills: e, query: t }) {
  return e.filter((e) =>
    At(t, [e.name, e.description, e.shortDescription ?? ``]),
  );
}
function It(e) {
  return [
    ...e.filter((e) => {
      let t = bt(e.name),
        n = bt(c(e.name));
      return gt.has(t) || gt.has(n);
    }),
  ].sort(
    (e, t) =>
      (_t.get(bt(c(e.name))) ?? 2 ** 53 - 1) -
      (_t.get(bt(c(t.name))) ?? 2 ** 53 - 1),
  );
}
function Lt({ apps: e, query: t }) {
  return e.filter((e) => At(t, [e.name, e.description ?? ``]));
}
function Rt(e) {
  let t = e.displayName?.trim();
  return t != null && t.length > 0 ? Ae(t) : Ae(e.name);
}
function zt(e) {
  let t = e?.marketplaces;
  if (!Wt(t)) return new Set();
  let n = new Set();
  for (let [e, r] of Object.entries(t))
    Wt(r) &&
      r.source_type === `git` &&
      typeof r.source == `string` &&
      r.source.length > 0 &&
      n.add(e);
  return n;
}
function Bt(e) {
  let t = e?.marketplaces;
  return Wt(t) ? new Set(Object.keys(t)) : new Set();
}
function Vt(e, t) {
  return !e.isBuiltIn && t.has(e.name);
}
function Ht(e, t) {
  return !e.isBuiltIn && t.has(e.name);
}
function Ut({ configuredMarketplaceNames: e, marketplaces: t, query: n }) {
  return t.filter((t) =>
    Vt(t, e) ? At(n, [Rt(t), t.name, t.path ?? ``]) : !1,
  );
}
function Wt(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
function Gt(e) {
  let [t, n] = (0, Kt.default)(e, (e) => e.isAccessible);
  return { installedApps: t, discoverApps: n };
}
var Kt, qt;
function Jt() {
  return (Jt = e(() => {
    ((Kt = t(Me(), 1)),
      a(),
      M(),
      Fe(),
      Pe(),
      vt(),
      ee(),
      (qt = [`plugins`, `apps`, `mcps`, `skills`, `marketplace`]));
  }))();
}
function Yt(e) {
  let t = (0, en.c)(42),
    { hostId: n, plugin: r, size: i } = e,
    a = i === void 0 ? `default` : i,
    o = A(),
    s = r.origin == null ? r.marketplaceName : null,
    c;
  t[0] !== n ||
  t[1] !== r.marketplacePath ||
  t[2] !== r.pluginSourceType ||
  t[3] !== s
    ? ((c = {
        hostId: n,
        marketplaceName: s,
        marketplacePath: r.marketplacePath,
        sourceType: r.pluginSourceType,
      }),
      (t[0] = n),
      (t[1] = r.marketplacePath),
      (t[2] = r.pluginSourceType),
      (t[3] = s),
      (t[4] = c))
    : (c = t[4]);
  let u = R(tn, c),
    d = r.origin;
  if (
    ((d ??=
      r.scope === `WORKSPACE` || r.marketplaceName?.startsWith(`workspace-`)
        ? `workspace`
        : r.scope === `USER` || r.marketplaceName === `created-by-me-remote`
          ? `user-cloud`
          : u),
    d == null)
  )
    return null;
  let f, p, m;
  bb0: switch (d) {
    case `workspace`: {
      let e;
      (t[5] === o
        ? (e = t[6])
        : ((e = o.formatMessage({
            id: `plugins.card.workspacePlugin`,
            defaultMessage: `Workspace plugin`,
            description: `Accessible label for the building icon identifying a plugin provided by the user's workspace`,
          })),
          (t[5] = o),
          (t[6] = e)),
        (f = e),
        (p = a === `large` ? T : b));
      let n;
      (t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, $.jsx)($t, {})), (t[7] = n))
        : (n = t[7]),
        (m = n));
      break bb0;
    }
    case `git-marketplace`: {
      let e;
      (t[8] === o
        ? (e = t[9])
        : ((e = o.formatMessage({
            id: `plugins.card.gitMarketplacePlugin`,
            defaultMessage: `Git marketplace plugin`,
            description: `Accessible label for the branch icon identifying a plugin provided by a Git-backed marketplace`,
          })),
          (t[8] = o),
          (t[9] = e)),
        (f = e),
        (p = a === `large` ? _ : Y));
      let i;
      (t[10] !== n || t[11] !== d || t[12] !== r
        ? ((i = (0, $.jsx)(Qt, { hostId: n, origin: d, plugin: r })),
          (t[10] = n),
          (t[11] = d),
          (t[12] = r),
          (t[13] = i))
        : (i = t[13]),
        (m = i));
      break bb0;
    }
    case `folder-marketplace`: {
      let e;
      (t[14] === o
        ? (e = t[15])
        : ((e = o.formatMessage({
            id: `plugins.card.folderMarketplacePlugin`,
            defaultMessage: `Folder marketplace plugin`,
            description: `Accessible label for the folder icon identifying a plugin provided by a marketplace discovered from a local project directory`,
          })),
          (t[14] = o),
          (t[15] = e)),
        (f = e),
        (p = a === `large` ? N : ge));
      let i;
      (t[16] !== n || t[17] !== d || t[18] !== r
        ? ((i = (0, $.jsx)(Qt, { hostId: n, origin: d, plugin: r })),
          (t[16] = n),
          (t[17] = d),
          (t[18] = r),
          (t[19] = i))
        : (i = t[19]),
        (m = i));
      break bb0;
    }
    case `local`:
      if (n === `local`) {
        let e;
        (t[20] === o
          ? (e = t[21])
          : ((e = o.formatMessage({
              id: `plugins.card.localPlugin`,
              defaultMessage: `Local plugin`,
              description: `Accessible label for the laptop icon identifying a plugin stored locally on the user's machine`,
            })),
            (t[20] = o),
            (t[21] = e)),
          (f = e),
          (p = a === `large` ? K : J));
        let n;
        (t[22] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((n = (0, $.jsx)(x, {
              id: `plugins.card.localPluginTooltip`,
              defaultMessage: `From your personal marketplace on this machine`,
              description: `Tooltip identifying a plugin from the user's personal marketplace on their local machine`,
            })),
            (t[22] = n))
          : (n = t[22]),
          (m = n));
      } else {
        let e;
        (t[23] === o
          ? (e = t[24])
          : ((e = o.formatMessage({
              id: `plugins.card.remoteHostPlugin`,
              defaultMessage: `Remote host plugin`,
              description: `Accessible label for the globe icon identifying a plugin stored on the selected remote development host`,
            })),
            (t[23] = o),
            (t[24] = e)),
          (f = e),
          (p = a === `large` ? l : I));
        let n;
        (t[25] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((n = (0, $.jsx)(x, {
              id: `plugins.card.remoteHostPluginTooltip`,
              defaultMessage: `From your remote host`,
              description: `Tooltip identifying a plugin stored on the user's selected remote development host`,
            })),
            (t[25] = n))
          : (n = t[25]),
          (m = n));
      }
      break bb0;
    case `user-cloud`: {
      let e;
      (t[26] === o
        ? (e = t[27])
        : ((e = o.formatMessage({
            id: `plugins.card.userCloudPlugin`,
            defaultMessage: `Your cloud plugin`,
            description: `Accessible label for the person icon identifying a cloud-based plugin created by the current user`,
          })),
          (t[26] = o),
          (t[27] = e)),
        (f = e),
        (p = a === `large` ? _e : z));
      let n;
      (t[28] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, $.jsx)(x, {
            id: `plugins.card.userCloudPluginTooltip`,
            defaultMessage: `Created by you in the cloud`,
            description: `Tooltip identifying a cloud-based plugin created by the current user`,
          })),
          (t[28] = n))
        : (n = t[28]),
        (m = n));
    }
  }
  let h;
  t[29] !== n || t[30] !== d || t[31] !== r.marketplacePath || t[32] !== m
    ? ((h =
        (d === `folder-marketplace` || (d === `local` && n === `local`)) &&
        r.marketplacePath != null
          ? (0, $.jsxs)(`div`, {
              className: `flex flex-col gap-1`,
              children: [
                m,
                (0, $.jsx)(Zt, {
                  hostId: n,
                  marketplacePath: r.marketplacePath,
                }),
              ],
            })
          : m),
      (t[29] = n),
      (t[30] = d),
      (t[31] = r.marketplacePath),
      (t[32] = m),
      (t[33] = h))
    : (h = t[33]);
  let g;
  t[34] === p
    ? (g = t[35])
    : ((g = (0, $.jsx)(p, { className: `text-secondary` })),
      (t[34] = p),
      (t[35] = g));
  let v;
  t[36] !== f || t[37] !== g
    ? ((v = (0, $.jsx)(`button`, {
        type: `button`,
        onClick: Xt,
        children: (0, $.jsx)(`span`, {
          "aria-label": f,
          role: `img`,
          children: g,
        }),
      })),
      (t[36] = f),
      (t[37] = g),
      (t[38] = v))
    : (v = t[38]);
  let y;
  return (
    t[39] !== h || t[40] !== v
      ? ((y = (0, $.jsx)(L, { tooltipContent: h, children: v })),
        (t[39] = h),
        (t[40] = v),
        (t[41] = y))
      : (y = t[41]),
    y
  );
}
function Xt(e) {
  return e.stopPropagation();
}
function Zt(e) {
  let t = (0, en.c)(5),
    { hostId: n, marketplacePath: r } = e,
    i = R(d, { hostId: n }).data?.homeDirectory,
    a;
  t[0] !== i || t[1] !== r
    ? ((a =
        i != null && V([i], r) === 0 ? pe(`~`, ie(r).slice(ie(i).length)) : r),
      (t[0] = i),
      (t[1] = r),
      (t[2] = a))
    : (a = t[2]);
  let o;
  return (
    t[3] === a
      ? (o = t[4])
      : ((o = (0, $.jsx)(`span`, { className: `opacity-70`, children: a })),
        (t[3] = a),
        (t[4] = o)),
    o
  );
}
function Qt(e) {
  let t = (0, en.c)(11),
    { hostId: n, origin: r, plugin: i } = e,
    a;
  t[0] !== n || t[1] !== i.marketplacePath
    ? ((a = { hostId: n, marketplacePath: i.marketplacePath }),
      (t[0] = n),
      (t[1] = i.marketplacePath),
      (t[2] = a))
    : (a = t[2]);
  let o = R(nn, a),
    s;
  t[3] !== o || t[4] !== i.marketplaceDisplayName || t[5] !== i.marketplaceName
    ? ((s = o || i.marketplaceDisplayName?.trim() || i.marketplaceName),
      (t[3] = o),
      (t[4] = i.marketplaceDisplayName),
      (t[5] = i.marketplaceName),
      (t[6] = s))
    : (s = t[6]);
  let c = s;
  if (r === `git-marketplace`) {
    let e;
    return (
      t[7] === c
        ? (e = t[8])
        : ((e =
            c == null
              ? (0, $.jsx)(x, {
                  id: `plugins.card.gitMarketplacePluginTooltip`,
                  defaultMessage: `From a Git marketplace`,
                  description: `Tooltip identifying a plugin provided by a Git-backed plugin marketplace`,
                })
              : (0, $.jsx)(x, {
                  id: `plugins.card.namedGitMarketplacePluginTooltip`,
                  defaultMessage: `From the {marketplaceName} Git marketplace`,
                  description: `Tooltip identifying a plugin provided by a Git-backed marketplace; {marketplaceName} is the name of that marketplace`,
                  values: { marketplaceName: c },
                })),
          (t[7] = c),
          (t[8] = e)),
      e
    );
  }
  let l;
  return (
    t[9] === c
      ? (l = t[10])
      : ((l =
          c == null
            ? (0, $.jsx)(x, {
                id: `plugins.card.folderMarketplacePluginTooltip`,
                defaultMessage: `From a folder marketplace`,
                description: `Tooltip identifying a plugin provided by a folder-backed plugin marketplace when the marketplace name is unavailable`,
              })
            : (0, $.jsx)(x, {
                id: `plugins.card.namedFolderMarketplacePluginTooltip`,
                defaultMessage: `From {marketplaceName}`,
                description: `Tooltip identifying a plugin provided by a folder-backed plugin marketplace; {marketplaceName} is the name of that marketplace`,
                values: { marketplaceName: c },
              })),
        (t[9] = c),
        (t[10] = l)),
    l
  );
}
function $t() {
  let e = (0, en.c)(4),
    { data: t } = Ie(),
    n;
  e[0] === t?.name
    ? (n = e[1])
    : ((n = t?.name?.trim() || null), (e[0] = t?.name), (e[1] = n));
  let r = n,
    i;
  return (
    e[2] === r
      ? (i = e[3])
      : ((i =
          r == null
            ? (0, $.jsx)(x, {
                id: `plugins.card.workspacePluginTooltip`,
                defaultMessage: `From your workspace`,
                description: `Tooltip identifying a plugin provided by the user's workspace when the workspace name is unavailable`,
              })
            : (0, $.jsx)(x, {
                id: `plugins.card.namedWorkspacePluginTooltip`,
                defaultMessage: `From your {workspaceName} workspace`,
                description: `Tooltip identifying a plugin provided by the user's workspace; {workspaceName} is the name of the current workspace`,
                values: { workspaceName: r },
              })),
        (e[2] = r),
        (e[3] = i)),
    i
  );
}
var en, $, tn, nn;
function rn() {
  return (rn = e(() => {
    ((en = ue()),
      G(),
      w(),
      Ce(),
      he(),
      O(),
      je(),
      Fe(),
      s(),
      Se(),
      m(),
      P(),
      h(),
      Jt(),
      o(),
      Le(),
      ($ = W()),
      (tn = E(
        u,
        (
          { hostId: e, marketplaceName: t, marketplacePath: n, sourceType: i },
          { get: a },
        ) => {
          if (t == null || n == null || i == null || i === `remote` || C(t))
            return;
          let o = a(re, e).data;
          if (o == null || !o.configReadSucceeded) return;
          let s = a(d, { hostId: e }).data;
          if (s != null) {
            if (zt(o.config).has(t)) {
              let t = a(r, { hostId: e }).data,
                i = a(g, { hostId: e }).data;
              if (
                t == null ||
                i == null ||
                (t.codexHome == null && s.homeDirectory == null)
              )
                return;
              if (
                V(
                  [t.codexHome ?? pe(s.homeDirectory, `.codex`), ...i.roots],
                  n,
                ) === 0
              )
                return `git-marketplace`;
            }
            return De(s.homeDirectory, n) ? `local` : `folder-marketplace`;
          }
        },
      )),
      (nn = E(u, ({ hostId: e, marketplacePath: t }, { get: n }) => {
        if (t == null) return null;
        let r = n(Ne, e).data?.plugins;
        if (r == null) return null;
        let i = ke(r).find(({ value: e }) => e === t);
        return i == null
          ? null
          : i.subLabel == null
            ? i.label
            : `${i.label} · ${i.subLabel}`;
      })));
  }))();
}
export {
  jt as C,
  Qe as D,
  Xe as E,
  rt as O,
  Ot as S,
  mt as T,
  Ut as _,
  Bt as a,
  It as b,
  Jt as c,
  Et as d,
  Gt as f,
  Nt as g,
  Lt as h,
  zt as i,
  Vt as l,
  Pt as m,
  rn as n,
  Dt as o,
  yt as p,
  Tt as r,
  Rt as s,
  Yt as t,
  Ht as u,
  Ft as v,
  it as w,
  Mt as x,
  kt as y,
};
//# sourceMappingURL=plugin-origin-badge-d20a5758e732.js.map
