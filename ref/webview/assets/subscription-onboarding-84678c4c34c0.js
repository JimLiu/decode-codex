import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  cfn as o,
  eln as s,
  sfn as c,
} from "./app-shared-122c56612a72.js";
import { M9 as l, O9 as u, k9 as d } from "./app-initial-69cd8dbddec5.js";
var f, p, m, h, g;
function _() {
  return (_ = e(() => {
    ((f = `_button_1024h_2`),
      (p = `_primary_1024h_5`),
      (m = `_secondary_1024h_13`),
      (h = `_ghost_1024h_19`),
      (g = { button: f, primary: p, secondary: m, ghost: h }));
  }))();
}
function v(e, t) {
  return Math.max(0, Math.min(t, e - 1));
}
function ee(e, t) {
  let n = e.findIndex((e) => e.id === t);
  return n === -1 ? 0 : n;
}
function y(e, t) {
  return t != null && e.some((e) => e.id === t) ? t : e[0].id;
}
function b(e, t) {
  return e === `ArrowRight`
    ? t
      ? -1
      : 1
    : e === `ArrowLeft`
      ? t
        ? 1
        : -1
      : 0;
}
function x(e, t) {
  return `carousel-modal-description-${e}-${t}`;
}
function S() {
  return document.activeElement instanceof HTMLElement
    ? document.activeElement
    : null;
}
function C(e) {
  let n = (0, E.c)(10),
    r,
    i,
    a;
  n[0] === e
    ? ((r = n[1]), (i = n[2]), (a = n[3]))
    : (({ color: i, className: r, ...a } = e),
      (n[0] = e),
      (n[1] = r),
      (n[2] = i),
      (n[3] = a));
  let o = g[i],
    s;
  n[4] !== r || n[5] !== o
    ? ((s = t(
        g.button,
        `inline-flex min-h-11 items-center justify-center rounded-full border px-5 py-2.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2`,
        o,
        r,
      )),
      (n[4] = r),
      (n[5] = o),
      (n[6] = s))
    : (s = n[6]);
  let c;
  return (
    n[7] !== a || n[8] !== s
      ? ((c = (0, O.jsx)(`button`, { ...a, className: s })),
        (n[7] = a),
        (n[8] = s),
        (n[9] = c))
      : (c = n[9]),
    c
  );
}
function w(e) {
  return e.allowMediaOverflow === !0;
}
function T(e) {
  return e.secondaryAction != null;
}
var E, D, O, k, te, ne, re, ie, ae, oe, A;
function j() {
  return (j = e(() => {
    ((E = c()),
      a(),
      (D = o()),
      r(),
      _(),
      (O = s()),
      (k = 500),
      (te = 48),
      (ne = 1.25),
      (re = `text-token-text-primary m-0 w-full min-w-0 overflow-visible text-balance text-2xl leading-8 font-semibold whitespace-normal focus-visible:outline-none [text-box-trim:trim-both]`),
      (ie = (e) => {
        "use forget";
        let n = (0, E.c)(140),
          {
            Frame: r,
            isScreenAtLeastSm: a,
            direction: o,
            closeButtonClassName: s,
            contentClassName: c,
            compactTitle: l,
            delayInitialPrimaryAction: u,
            initialPageId: d,
            open: f,
            pages: p,
            onPageShown: m,
            onPrimaryAction: h,
            onDismiss: g,
            onOpenChange: _,
            onCloseComplete: b,
            onSecondaryAction: C,
          } = e,
          ie = l !== void 0 && l,
          j = u !== void 0 && u,
          se = i(),
          ce = a,
          M = (0, D.useId)(),
          N = (0, D.useRef)(null),
          le = (0, D.useRef)(null),
          ue = (0, D.useRef)(null),
          P = (0, D.useRef)(null),
          F = (0, D.useRef)(null),
          I = (0, D.useRef)(null),
          [L, R] = (0, D.useState)(!j),
          z;
        n[0] !== d || n[1] !== p
          ? ((z = y(p, d)), (n[0] = d), (n[1] = p), (n[2] = z))
          : (z = n[2]);
        let B = z,
          V;
        n[3] !== f || n[4] !== B
          ? ((V = () =>
              f ? { pageId: B, navigationMethod: `initial` } : null),
            (n[3] = f),
            (n[4] = B),
            (n[5] = V))
          : (V = n[5]);
        let [H, U] = (0, D.useState)(V),
          W = H != null && p.some((e) => e.id === H.pageId),
          G = W ? H.pageId : B,
          K = W ? H.navigationMethod : `initial`,
          q = ee(p, G),
          J = p[q] ?? p[0],
          de = p.some(w),
          Y,
          fe;
        (n[6] === f
          ? ((Y = n[7]), (fe = n[8]))
          : ((Y = () => {
              f ? (P.current = null) : (F.current = null);
            }),
            (fe = [f]),
            (n[6] = f),
            (n[7] = Y),
            (n[8] = fe)),
          (0, D.useEffect)(Y, fe));
        let pe, me;
        (n[9] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((pe = () => () => {
              I.current != null &&
                (clearTimeout(I.current), (I.current = null));
            }),
            (me = []),
            (n[9] = pe),
            (n[10] = me))
          : ((pe = n[9]), (me = n[10])),
          (0, D.useEffect)(pe, me));
        let he, ge;
        (n[11] !== J || n[12] !== K || n[13] !== m || n[14] !== f || n[15] !== q
          ? ((ge = () => {
              f &&
                F.current != null &&
                F.current !== J.id &&
                ((F.current = J.id),
                m?.({ page: J, pageIndex: q, navigationMethod: K }));
            }),
            (he = [J, K, m, f, q]),
            (n[11] = J),
            (n[12] = K),
            (n[13] = m),
            (n[14] = f),
            (n[15] = q),
            (n[16] = he),
            (n[17] = ge))
          : ((he = n[16]), (ge = n[17])),
          (0, D.useEffect)(ge, he));
        let _e;
        n[18] !== J || n[19] !== K || n[20] !== m || n[21] !== f || n[22] !== q
          ? ((_e = () => {
              f &&
                F.current !== J.id &&
                ((F.current = J.id),
                m?.({ page: J, pageIndex: q, navigationMethod: K }));
            }),
            (n[18] = J),
            (n[19] = K),
            (n[20] = m),
            (n[21] = f),
            (n[22] = q),
            (n[23] = _e))
          : (_e = n[23]);
        let ve = _e,
          ye = q === p.length - 1,
          be = `carousel-modal-title-${M}`,
          xe;
        n[24] !== M || n[25] !== q
          ? ((xe = x(M, q)), (n[24] = M), (n[25] = q), (n[26] = xe))
          : (xe = n[26]);
        let Se = xe,
          Ce;
        n[27] !== J || n[28] !== g || n[29] !== _ || n[30] !== q || n[31] !== ve
          ? ((Ce = (e) => {
              if (e) return;
              (I.current != null &&
                (clearTimeout(I.current), (I.current = null)),
                R(!1));
              let t = P.current == null;
              t && (P.current = `dismiss`);
              try {
                t && (ve(), g?.({ pageIndex: q, page: J }));
              } catch (e) {
                let t = e;
                throw (_(!1), t);
              }
              _(!1);
            }),
            (n[27] = J),
            (n[28] = g),
            (n[29] = _),
            (n[30] = q),
            (n[31] = ve),
            (n[32] = Ce))
          : (Ce = n[32]);
        let we = Ce,
          Te;
        n[33] === _
          ? (Te = n[34])
          : ((Te = (e) => {
              if (P.current == null) {
                P.current = `action`;
                try {
                  if (e() === !1) {
                    P.current = null;
                    return;
                  }
                } catch (e) {
                  let t = e;
                  throw (_(!1), t);
                }
                _(!1);
              }
            }),
            (n[33] = _),
            (n[34] = Te));
        let Ee = Te,
          De;
        n[35] !== b || n[36] !== f
          ? ((De = () => {
              f ||
                (I.current != null &&
                  (clearTimeout(I.current), (I.current = null)),
                R(!1),
                U(null),
                b?.());
            }),
            (n[35] = b),
            (n[36] = f),
            (n[37] = De))
          : (De = n[37]);
        let Oe = De,
          ke;
        n[38] !== f || n[39] !== q || n[40] !== p || n[41] !== ve
          ? ((ke = (e, t) => {
              if (!f || P.current != null) return !1;
              ve();
              let n = v(p.length, e);
              if (n === q) return !1;
              let r = p[n];
              return (
                r != null &&
                (r.secondaryAction == null &&
                  S() === ue.current &&
                  le.current?.focus({ preventScroll: !0 }),
                U({ pageId: r.id, navigationMethod: t }),
                !0)
              );
            }),
            (n[38] = f),
            (n[39] = q),
            (n[40] = p),
            (n[41] = ve),
            (n[42] = ke))
          : (ke = n[42]);
        let Ae = ke,
          je;
        n[43] !== J ||
        n[44] !== ye ||
        n[45] !== Ae ||
        n[46] !== h ||
        n[47] !== q ||
        n[48] !== ve ||
        n[49] !== Ee
          ? ((je = () => {
              if (!ye) {
                Ae(q + 1, `primary_action`) && h?.({ pageIndex: q, page: J });
                return;
              }
              (ve(),
                Ee(() => {
                  h?.({ pageIndex: q, page: J });
                }));
            }),
            (n[43] = J),
            (n[44] = ye),
            (n[45] = Ae),
            (n[46] = h),
            (n[47] = q),
            (n[48] = ve),
            (n[49] = Ee),
            (n[50] = je))
          : (je = n[50]);
        let Me = je,
          X;
        n[51] !== J ||
        n[52] !== C ||
        n[53] !== q ||
        n[54] !== ve ||
        n[55] !== Ee
          ? ((X = () => {
              J.secondaryAction != null &&
                C != null &&
                (ve(), Ee(() => C({ pageIndex: q, page: J })));
            }),
            (n[51] = J),
            (n[52] = C),
            (n[53] = q),
            (n[54] = ve),
            (n[55] = Ee),
            (n[56] = X))
          : (X = n[56]);
        let Ne = X,
          Pe;
        n[57] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Pe = (e) => {
              !e.isPrimary ||
                e.pointerType !== `touch` ||
                (e.target instanceof Element &&
                  e.target.closest(`a, button, input, select, textarea`)) ||
                (N.current = {
                  pointerId: e.pointerId,
                  startX: e.clientX,
                  startY: e.clientY,
                });
            }),
            (n[57] = Pe))
          : (Pe = n[57]);
        let Fe = Pe,
          Ie;
        n[58] !== o || n[59] !== Ae || n[60] !== q
          ? ((Ie = (e) => {
              let t = N.current;
              if (
                ((N.current = null), t == null || t.pointerId !== e.pointerId)
              )
                return;
              let n = e.clientX - t.startX,
                r = e.clientY - t.startY,
                i = Math.abs(n);
              i < te ||
                i <= Math.abs(r) * ne ||
                (e.preventDefault(),
                Ae(q + ((o === `rtl` ? n > 0 : n < 0) ? 1 : -1), `swipe`));
            }),
            (n[58] = o),
            (n[59] = Ae),
            (n[60] = q),
            (n[61] = Ie))
          : (Ie = n[61]);
        let Z = Ie,
          Le;
        n[62] !== J.accessibleTitle ||
        n[63] !== se ||
        n[64] !== q ||
        n[65] !== p.length
          ? ((Le = se.formatMessage(A.pageChangeAnnouncement, {
              pageNumber: q + 1,
              pageCount: p.length,
              title: J.accessibleTitle,
            })),
            (n[62] = J.accessibleTitle),
            (n[63] = se),
            (n[64] = q),
            (n[65] = p.length),
            (n[66] = Le))
          : (Le = n[66]);
        let Re = Le,
          ze;
        n[67] !== J.id || n[68] !== j || n[69] !== f || n[70] !== ve
          ? ((ze = () => {
              f &&
                F.current == null &&
                (U((e) => e ?? { pageId: J.id, navigationMethod: `initial` }),
                j &&
                  (I.current = setTimeout(() => {
                    ((I.current = null), R(!0));
                  }, k)),
                ve());
            }),
            (n[67] = J.id),
            (n[68] = j),
            (n[69] = f),
            (n[70] = ve),
            (n[71] = ze))
          : (ze = n[71]);
        let Be;
        n[72] === Re
          ? (Be = n[73])
          : ((Be = (0, O.jsx)(`div`, {
              "aria-atomic": `true`,
              "aria-live": `polite`,
              className: `sr-only`,
              role: `status`,
              children: Re,
            })),
            (n[72] = Re),
            (n[73] = Be));
        let Ve;
        n[74] === ce
          ? (Ve = n[75])
          : ((Ve = ce
              ? void 0
              : () => {
                  N.current = null;
                }),
            (n[74] = ce),
            (n[75] = Ve));
        let He = ce ? void 0 : Fe,
          Ue = ce ? void 0 : Z,
          We = de ? `overflow-visible` : `overflow-hidden`,
          Ge;
        n[76] === We
          ? (Ge = n[77])
          : ((Ge = t(
              `grid aspect-[480/214] w-full shrink-0 max-sm:aspect-[377/182]`,
              We,
            )),
            (n[76] = We),
            (n[77] = Ge));
        let Ke;
        if (n[78] !== q || n[79] !== p) {
          let e;
          (n[81] === q
            ? (e = n[82])
            : ((e = (e, n) => {
                let r = n === q;
                return (0, O.jsx)(
                  `div`,
                  {
                    inert: !0,
                    className: t(
                      `relative col-start-1 row-start-1 flex size-full items-center justify-center transition-opacity duration-200 ease-out motion-reduce:transition-none`,
                      e.allowMediaOverflow
                        ? `overflow-visible`
                        : `overflow-hidden`,
                      r ? `opacity-100` : `pointer-events-none opacity-0`,
                    ),
                    "aria-hidden": `true`,
                    "data-testid": `carousel-media-page-${e.id}`,
                    children: e.media,
                  },
                  e.id,
                );
              }),
              (n[81] = q),
              (n[82] = e)),
            (Ke = p.map(e)),
            (n[78] = q),
            (n[79] = p),
            (n[80] = Ke));
        } else Ke = n[80];
        let qe;
        n[83] !== Ge || n[84] !== Ke
          ? ((qe = (0, O.jsx)(`div`, {
              className: Ge,
              "data-testid": `carousel-media`,
              children: Ke,
            })),
            (n[83] = Ge),
            (n[84] = Ke),
            (n[85] = qe))
          : (qe = n[85]);
        let Je;
        n[86] === c
          ? (Je = n[87])
          : ((Je = t(
              `flex flex-col items-center px-8 pt-10 pb-10 text-center max-sm:pt-6 max-sm:pb-8 sm:min-h-68`,
              c,
            )),
            (n[86] = c),
            (n[87] = Je));
        let Ye;
        if (
          n[88] !== ie ||
          n[89] !== M ||
          n[90] !== q ||
          n[91] !== p ||
          n[92] !== be
        ) {
          let e;
          (n[94] !== ie || n[95] !== M || n[96] !== q || n[97] !== be
            ? ((e = (e, n) => {
                let r = n === q;
                return (0, O.jsxs)(
                  `div`,
                  {
                    "aria-hidden": !r,
                    inert: !r,
                    className: t(
                      `col-start-1 row-start-1 flex w-full flex-col items-center gap-2 transition-opacity duration-200 ease-out motion-reduce:transition-none`,
                      r ? `opacity-100` : `pointer-events-none opacity-0`,
                    ),
                    children: [
                      (0, O.jsx)(`h2`, {
                        id: r ? be : void 0,
                        className: t(
                          re,
                          ie &&
                            `text-title-3-emphasized! text-pretty font-medium!`,
                        ),
                        tabIndex: r ? -1 : void 0,
                        children: e.title,
                      }),
                      (0, O.jsx)(`div`, {
                        id: x(M, n),
                        className: `w-full text-base leading-6 text-token-text-secondary`,
                        children: e.description,
                      }),
                    ],
                  },
                  e.id,
                );
              }),
              (n[94] = ie),
              (n[95] = M),
              (n[96] = q),
              (n[97] = be),
              (n[98] = e))
            : (e = n[98]),
            (Ye = p.map(e)),
            (n[88] = ie),
            (n[89] = M),
            (n[90] = q),
            (n[91] = p),
            (n[92] = be),
            (n[93] = Ye));
        } else Ye = n[93];
        let Xe;
        n[99] === Ye
          ? (Xe = n[100])
          : ((Xe = (0, O.jsx)(`div`, {
              className: `grid w-full`,
              children: Ye,
            })),
            (n[99] = Ye),
            (n[100] = Xe));
        let Ze;
        n[101] !== o || n[102] !== Ae || n[103] !== q || n[104] !== p
          ? ((Ze =
              p.length > 1
                ? (0, O.jsx)(oe, {
                    direction: o,
                    activePageIndex: q,
                    onSelectPage: (e, t) => {
                      Ae(e, t);
                    },
                    pages: p,
                  })
                : null),
            (n[101] = o),
            (n[102] = Ae),
            (n[103] = q),
            (n[104] = p),
            (n[105] = Ze))
          : (Ze = n[105]);
        let Qe = ce ? `centered` : `bottom_sheet`,
          $e = !j || K !== `initial` || L,
          et;
        n[106] !== C || n[107] !== p
          ? ((et = C != null && p.some(T)),
            (n[106] = C),
            (n[107] = p),
            (n[108] = et))
          : (et = n[108]);
        let tt = C == null ? void 0 : Ne,
          nt;
        n[109] !== J ||
        n[110] !== Me ||
        n[111] !== Qe ||
        n[112] !== $e ||
        n[113] !== et ||
        n[114] !== tt
          ? ((nt = (0, O.jsx)(ae, {
              activePage: J,
              layout: Qe,
              primaryActionRef: le,
              primaryActionVisible: $e,
              reserveSecondaryActionSpace: et,
              secondaryActionRef: ue,
              onPrimaryAction: Me,
              onSecondaryAction: tt,
            })),
            (n[109] = J),
            (n[110] = Me),
            (n[111] = Qe),
            (n[112] = $e),
            (n[113] = et),
            (n[114] = tt),
            (n[115] = nt))
          : (nt = n[115]);
        let rt;
        n[116] !== Je || n[117] !== Xe || n[118] !== Ze || n[119] !== nt
          ? ((rt = (0, O.jsxs)(`div`, {
              className: Je,
              children: [Xe, Ze, nt],
            })),
            (n[116] = Je),
            (n[117] = Xe),
            (n[118] = Ze),
            (n[119] = nt),
            (n[120] = rt))
          : (rt = n[120]);
        let it;
        n[121] !== Ve ||
        n[122] !== He ||
        n[123] !== Ue ||
        n[124] !== qe ||
        n[125] !== rt
          ? ((it = (0, O.jsxs)(`div`, {
              className: `flex flex-col max-sm:touch-pan-y`,
              "data-testid": `carousel-page`,
              onPointerCancel: Ve,
              onPointerDown: He,
              onPointerUp: Ue,
              children: [qe, rt],
            })),
            (n[121] = Ve),
            (n[122] = He),
            (n[123] = Ue),
            (n[124] = qe),
            (n[125] = rt),
            (n[126] = it))
          : (it = n[126]);
        let at;
        n[127] !== Be || n[128] !== it
          ? ((at = (0, O.jsxs)(`div`, {
              className: `relative flex w-full flex-col`,
              children: [Be, it],
            })),
            (n[127] = Be),
            (n[128] = it),
            (n[129] = at))
          : (at = n[129]);
        let ot;
        return (
          n[130] !== r ||
          n[131] !== s ||
          n[132] !== Se ||
          n[133] !== Oe ||
          n[134] !== we ||
          n[135] !== f ||
          n[136] !== ze ||
          n[137] !== at ||
          n[138] !== be
            ? ((ot = (0, O.jsx)(r, {
                open: f,
                onOpenChange: we,
                onCloseComplete: Oe,
                titleId: be,
                descriptionId: Se,
                closeButtonClassName: s,
                onPresented: ze,
                children: at,
              })),
              (n[130] = r),
              (n[131] = s),
              (n[132] = Se),
              (n[133] = Oe),
              (n[134] = we),
              (n[135] = f),
              (n[136] = ze),
              (n[137] = at),
              (n[138] = be),
              (n[139] = ot))
            : (ot = n[139]),
          ot
        );
      }),
      (ae = (e) => {
        "use forget";
        let n = (0, E.c)(29),
          {
            activePage: r,
            layout: i,
            primaryActionRef: a,
            primaryActionVisible: o,
            reserveSecondaryActionSpace: s,
            secondaryActionRef: c,
            onPrimaryAction: l,
            onSecondaryAction: u,
          } = e,
          d = i === `bottom_sheet` && `w-full flex-col`,
          f;
        n[0] === d
          ? (f = n[1])
          : ((f = t(
              `mt-6 flex max-w-full flex-wrap items-center justify-center gap-3`,
              d,
            )),
            (n[0] = d),
            (n[1] = f));
        let p =
            i === `centered`
              ? `carousel-actions-centered`
              : `carousel-actions-bottom-sheet`,
          m =
            i === `bottom_sheet`
              ? `order-2 w-full`
              : `order-1 max-w-full min-w-0`,
          h = i === `bottom_sheet` && s && `min-h-11`,
          g;
        n[2] !== m || n[3] !== h
          ? ((g = t(m, h)), (n[2] = m), (n[3] = h), (n[4] = g))
          : (g = n[4]);
        let _;
        n[5] !== r.secondaryAction || n[6] !== i || n[7] !== u || n[8] !== c
          ? ((_ =
              r.secondaryAction != null && u != null
                ? (0, O.jsx)(C, {
                    ref: c,
                    type: `button`,
                    color: i === `centered` ? `secondary` : `ghost`,
                    className: t(
                      i === `bottom_sheet`
                        ? `text-token-text-primary w-full`
                        : `min-h-[42px]! max-w-full whitespace-normal!`,
                    ),
                    onClick: u,
                    children: r.secondaryAction.label,
                  })
                : null),
            (n[5] = r.secondaryAction),
            (n[6] = i),
            (n[7] = u),
            (n[8] = c),
            (n[9] = _))
          : (_ = n[9]);
        let v;
        n[10] !== g || n[11] !== _
          ? ((v = (0, O.jsx)(`div`, { className: g, children: _ })),
            (n[10] = g),
            (n[11] = _),
            (n[12] = v))
          : (v = n[12]);
        let ee = !o && `pointer-events-none opacity-0`,
          y =
            i === `bottom_sheet`
              ? `order-1 min-h-[50px]! w-full`
              : `order-2 min-h-[42px]! max-w-full whitespace-normal!`,
          b;
        n[13] !== y || n[14] !== ee
          ? ((b = t(
              `text-body-emphasized!`,
              `transition-opacity duration-200 ease-out motion-reduce:transition-none`,
              ee,
              y,
            )),
            (n[13] = y),
            (n[14] = ee),
            (n[15] = b))
          : (b = n[15]);
        let x = !o,
          S = !o,
          w = o ? void 0 : -1,
          T;
        n[16] !== r.primaryActionLabel ||
        n[17] !== l ||
        n[18] !== a ||
        n[19] !== b ||
        n[20] !== x ||
        n[21] !== S ||
        n[22] !== w
          ? ((T = (0, O.jsx)(C, {
              ref: a,
              "data-testid": `carousel-primary-action`,
              type: `button`,
              color: `primary`,
              className: b,
              "aria-hidden": x,
              inert: S,
              tabIndex: w,
              onClick: l,
              children: r.primaryActionLabel,
            })),
            (n[16] = r.primaryActionLabel),
            (n[17] = l),
            (n[18] = a),
            (n[19] = b),
            (n[20] = x),
            (n[21] = S),
            (n[22] = w),
            (n[23] = T))
          : (T = n[23]);
        let D;
        return (
          n[24] !== T || n[25] !== f || n[26] !== p || n[27] !== v
            ? ((D = (0, O.jsxs)(`div`, {
                className: f,
                "data-testid": p,
                children: [v, T],
              })),
              (n[24] = T),
              (n[25] = f),
              (n[26] = p),
              (n[27] = v),
              (n[28] = D))
            : (D = n[28]),
          D
        );
      }),
      (oe = (e) => {
        "use forget";
        let n = (0, E.c)(17),
          { direction: r, activePageIndex: a, onSelectPage: o, pages: s } = e,
          c = i(),
          l;
        n[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((l = []), (n[0] = l))
          : (l = n[0]);
        let u = (0, D.useRef)(l),
          d;
        n[1] !== a || n[2] !== r || n[3] !== o || n[4] !== s.length
          ? ((d = (e) => {
              if (
                e.defaultPrevented ||
                e.altKey ||
                e.ctrlKey ||
                e.metaKey ||
                e.shiftKey
              )
                return;
              let t = b(e.key, r === `rtl`),
                n = v(s.length, a + t);
              t !== 0 &&
                n !== a &&
                (e.preventDefault(),
                u.current[n]?.focus({ preventScroll: !0 }),
                o(n, `keyboard`));
            }),
            (n[1] = a),
            (n[2] = r),
            (n[3] = o),
            (n[4] = s.length),
            (n[5] = d))
          : (d = n[5]);
        let f = d,
          p;
        n[6] === c
          ? (p = n[7])
          : ((p = c.formatMessage(A.pagePickerGroupLabel)),
            (n[6] = c),
            (n[7] = p));
        let m;
        n[8] !== a || n[9] !== c || n[10] !== o || n[11] !== s
          ? ((m = s.map((e, n) => {
              let r = n === a;
              return (0, O.jsx)(
                `button`,
                {
                  ref: (e) => {
                    u.current[n] = e;
                  },
                  type: `button`,
                  "aria-current": r ? `page` : void 0,
                  "aria-label": c.formatMessage(
                    r ? A.currentPageLabel : A.pageButtonLabel,
                    { pageNumber: n + 1, pageTitle: e.accessibleTitle },
                  ),
                  className: `interactive-button relative flex h-6 w-[11px] shrink-0 items-center justify-center rounded-full border-0`,
                  onClick: () => {
                    o(n, `page_picker`);
                  },
                  tabIndex: r ? 0 : -1,
                  children: (0, O.jsx)(`span`, {
                    className: t(
                      `size-1.5 rounded-full`,
                      r ? `bg-token-text-primary` : `bg-token-text-tertiary/40`,
                    ),
                  }),
                },
                e.id,
              );
            })),
            (n[8] = a),
            (n[9] = c),
            (n[10] = o),
            (n[11] = s),
            (n[12] = m))
          : (m = n[12]);
        let h;
        return (
          n[13] !== f || n[14] !== p || n[15] !== m
            ? ((h = (0, O.jsx)(`div`, {
                role: `group`,
                className: `mt-6 flex h-1.5 items-center justify-center`,
                "aria-label": p,
                onKeyDown: f,
                children: m,
              })),
              (n[13] = f),
              (n[14] = p),
              (n[15] = m),
              (n[16] = h))
            : (h = n[16]),
          h
        );
      }),
      (A = l({
        pageChangeAnnouncement: {
          id: `chatgpt.carousel_modal.page_change.announcement`,
          defaultMessage: `Page {pageNumber} of {pageCount}. {title}`,
          description: `Status announcement after a ChatGPT user changes the visible page in a carousel modal. Placeholder {pageNumber} is the current one-based page number, {pageCount} is the total number of pages, and {title} is the localized title of the newly visible page. This message is only read by assistive technology.`,
        },
        pagePickerGroupLabel: {
          id: `chatgpt.carousel_modal.page_picker.group.aria_label`,
          defaultMessage: `Choose a carousel page`,
          description: `Accessible label for the page-picker dots in a carousel modal. The group appears below the current page's description and lets ChatGPT users jump to another page in the same modal. This label is only read by assistive technology.`,
        },
        currentPageLabel: {
          id: `chatgpt.carousel_modal.page_picker.current_page.aria_label`,
          defaultMessage: `Current page {pageNumber}: {pageTitle}`,
          description: `Accessible label for the active page-picker dot in a carousel modal. Placeholder {pageNumber} is the one-based number of the visible modal page, and {pageTitle} is that page's localized title. This label is only read by assistive technology.`,
        },
        pageButtonLabel: {
          id: `chatgpt.carousel_modal.page_picker.page_button.aria_label`,
          defaultMessage: `Go to page {pageNumber}: {pageTitle}`,
          description: `Accessible label for an inactive page-picker dot in a carousel modal. Activating the dot changes the visible modal page. Placeholder {pageNumber} is the one-based destination page number, and {pageTitle} is that page's localized title. This label is only read by assistive technology.`,
        },
      })));
  }))();
}
function se(e) {
  return P.has(e);
}
function ce({
  featurePageIds: e = le,
  media: t,
  intl: n,
  trialDurationDays: r,
  trialDaysRemaining: i,
  trialExtensionAvailable: a = !1,
  trialPluginsAvailable: o = !1,
  trialWorkAvailable: s = !1,
  welcomeVariant: c,
}) {
  let l = c === `no_payment_trial`,
    u = l && typeof r == `number` && Number.isSafeInteger(r) && r > 0,
    d =
      i != null && i > 0
        ? n.formatMessage(F.noPaymentTrialExtensionExpiryTitle, {
            daysRemaining: i,
          })
        : n.formatMessage(F.noPaymentTrialExtensionTitle),
    f = n.formatMessage(F.nextButtonLabel),
    p = n.formatMessage(F.tryItButtonLabel),
    m = n.formatMessage(F.finishButtonLabel),
    h = {
      welcome: {
        id: `welcome`,
        accessibleTitle: u
          ? n.formatMessage(F.noPaymentTrialWelcomeDurationAccessibleTitle, {
              durationDays: r,
            })
          : n.formatMessage(
              l
                ? F.noPaymentTrialWelcomeAccessibleTitle
                : F.welcomeAccessibleTitle,
            ),
        title: u
          ? n.formatMessage(F.noPaymentTrialWelcomeDurationTitle, {
              durationDays: r,
              duration: (e) =>
                (0, M.jsx)(`span`, {
                  className: `text-token-text-accent`,
                  children: e,
                }),
            })
          : l
            ? n.formatMessage(F.noPaymentTrialWelcomeTitle)
            : n.formatMessage(F.welcomeTitle, {
                plus: (e) =>
                  (0, M.jsx)(`span`, {
                    className: `text-token-theme-blue-text`,
                    children: e,
                  }),
              }),
        description: n.formatMessage(
          l ? F.noPaymentTrialWelcomeDescription : F.welcomeDescription,
        ),
        media: t.welcome,
        primaryActionLabel: l ? f : n.formatMessage(F.getStartedButtonLabel),
      },
      intelligence: {
        id: `intelligence`,
        accessibleTitle: n.formatMessage(F.intelligenceTitle),
        title: n.formatMessage(F.intelligenceTitle),
        description: l
          ? n.formatMessage(F.noPaymentTrialIntelligenceDescription)
          : (0, M.jsxs)(M.Fragment, {
              children: [
                (0, M.jsx)(`span`, {
                  className: `max-sm:hidden`,
                  children: n.formatMessage(F.intelligenceDescription),
                }),
                (0, M.jsx)(`span`, {
                  className: `sm:hidden`,
                  children: n.formatMessage(F.mobileIntelligenceDescription),
                }),
              ],
            }),
        media: t.intelligence,
        primaryActionLabel: f,
        secondaryAction: { label: p },
      },
      images: {
        id: `images`,
        accessibleTitle: n.formatMessage(F.imagesAccessibleTitle),
        title: (0, M.jsxs)(M.Fragment, {
          children: [
            (0, M.jsx)(`span`, {
              className: `max-sm:hidden`,
              children: n.formatMessage(F.imagesTitle),
            }),
            (0, M.jsx)(`span`, {
              className: `sm:hidden`,
              children: n.formatMessage(F.mobileImagesTitle),
            }),
          ],
        }),
        description: n.formatMessage(F.imagesDescription),
        media: t.images,
        allowMediaOverflow: !0,
        primaryActionLabel: f,
        secondaryAction: { label: p },
      },
      personalization: {
        id: `personalization`,
        accessibleTitle: n.formatMessage(
          l && s ? F.noPaymentTrialWorkTitle : F.personalizationTitle,
        ),
        title: n.formatMessage(
          l && s ? F.noPaymentTrialWorkTitle : F.personalizationTitle,
        ),
        description: n.formatMessage(
          l && s
            ? F.noPaymentTrialWorkPersonalizationDescription
            : F.personalizationDescription,
        ),
        media: t.personalization,
        primaryActionLabel: f,
        secondaryAction: !l || s || o ? { label: p } : void 0,
      },
      trial_extension: {
        id: `trial_extension`,
        accessibleTitle: d,
        title: d,
        description: n.formatMessage(
          a
            ? F.noPaymentTrialApprovedExtensionDescription
            : F.noPaymentTrialUnavailableExtensionDescription,
        ),
        media: t.trial_extension,
        primaryActionLabel: n.formatMessage(F.noPaymentTrialGotItButtonLabel),
        secondaryAction: a
          ? { label: n.formatMessage(F.noPaymentTrialExtendNowButtonLabel) }
          : void 0,
      },
    };
  return [
    h.welcome,
    ...e.map((t, n) => {
      let r = h[t];
      return !l && n === e.length - 1 ? { ...r, primaryActionLabel: m } : r;
    }),
    ...(l ? [h.trial_extension] : []),
  ];
}
var M, N, le, ue, P, F;
function I() {
  return (I = e(() => {
    ((M = s()),
      (N = [`intelligence`, `images`, `personalization`]),
      (le = [`intelligence`, `images`, `personalization`]),
      (ue = [`personalization`, `images`, `intelligence`]),
      (P = new Set(N)),
      (F = l({
        welcomeTitle: {
          id: `chatgpt.plus_onboarding.carousel.page.welcome.title`,
          defaultMessage: `Welcome to ChatGPT <plus>Plus</plus>`,
          description: `Celebratory title on the first page of the carousel shown to a personal user immediately after upgrading to ChatGPT Plus. The <plus> tag styles the plan name Plus with an accent color. It introduces a short product tour and should fit on one or two lines.`,
        },
        welcomeAccessibleTitle: {
          id: `chatgpt.plus_onboarding.carousel.page.welcome.accessible_title`,
          defaultMessage: `Welcome to ChatGPT Plus`,
          description: `Plain-text accessible title for the first page of the carousel shown to a personal user immediately after upgrading to ChatGPT Plus. It must convey the same meaning as the visually styled title without markup.`,
        },
        welcomeDescription: {
          id: `chatgpt.plus_onboarding.carousel.page.welcome.description`,
          defaultMessage: `Meet your premium AI assistant, with advanced intelligence and personalized tools for big projects and everyday tasks.`,
          description: `Body copy on the first page of the carousel shown to a personal user immediately after upgrading to ChatGPT Plus. It introduces Plus as a premium assistant for complex projects and everyday work. Multiline body copy without Markdown.`,
        },
        noPaymentTrialWelcomeTitle: {
          id: `chatgpt.plus.no_payment_trial.onboarding.welcome.title`,
          defaultMessage: `You’ve unlocked Plus`,
          description: `Celebratory heading on the first page of the existing ChatGPT Plus onboarding carousel, shown only after a signed-in personal account has received and confirmed a nonrenewing ChatGPT Plus trial that did not require a payment method. The heading deliberately does not claim a trial duration because the server supplies only its exact expiration.`,
        },
        noPaymentTrialWelcomeAccessibleTitle: {
          id: `chatgpt.plus.no_payment_trial.onboarding.welcome.accessible_title`,
          defaultMessage: `You’ve unlocked Plus`,
          description: `Plain-text accessible title for the existing Plus onboarding carousel after a signed-in personal account has received and confirmed a nonrenewing ChatGPT Plus trial without a payment method. It conveys the same meaning as the visually accented welcome heading without markup or an unsupported duration claim.`,
        },
        noPaymentTrialWelcomeDescription: {
          id: `chatgpt.plus.no_payment_trial.onboarding.welcome.advanced_ai.description`,
          defaultMessage: `Explore advanced AI at no charge.`,
          description: `Body copy below the welcome heading in the ChatGPT Plus onboarding carousel after a signed-in personal user receives a nonrenewing trial without providing a payment method. Invites the user to explore advanced AI at no charge.`,
        },
        noPaymentTrialWelcomeDurationTitle: {
          id: `chatgpt.plus.no_payment_trial.onboarding.welcome.free_days_title`,
          defaultMessage: `You’ve unlocked <duration>{durationDays, plural, one {# free day} other {# free days}}</duration> of Plus`,
          description: `Welcome heading after a confirmed no-payment Plus trial starts. durationDays is the original positive whole-day duration supplied by the authenticated offer for this exact account and trial, not time remaining. The duration tag accents the free-day count. Keep the celebratory heading short.`,
        },
        noPaymentTrialWelcomeDurationAccessibleTitle: {
          id: `chatgpt.plus.no_payment_trial.onboarding.welcome.duration_accessible_title`,
          defaultMessage: `You’ve unlocked {durationDays, plural, one {# free day} other {# free days}} of Plus`,
          description: `Plain-text accessible equivalent of the trial welcome heading. durationDays is the original authenticated offer duration in whole days, not remaining time. Plus is the subscription plan name.`,
        },
        intelligenceTitle: {
          id: `chatgpt.plus_onboarding.carousel.page.intelligence.title`,
          defaultMessage: `Add more power`,
          description: `Title of the intelligence feature page in the post-upgrade ChatGPT Plus carousel. It tells a recently upgraded personal user that Plus provides access to more capable reasoning. Short headline that should fit on one or two lines.`,
        },
        intelligenceDescription: {
          id: `chatgpt.plus_onboarding.carousel.page.intelligence.description`,
          defaultMessage: `Choose a higher effort level for deeper reasoning on complex work, like building a plan, analyzing data, or writing code.`,
          description: `Body copy on the intelligence feature page in the post-upgrade ChatGPT Plus carousel. It explains that higher effort provides deeper reasoning and gives examples of complex work. Multiline body copy without Markdown.`,
        },
        noPaymentTrialIntelligenceDescription: {
          id: `chatgpt.plus.no_payment_trial.onboarding.intelligence.accuracy.description`,
          defaultMessage: `Choose higher intelligence when accuracy matters most, like building complex plans or analyzing data.`,
          description: `Intelligence slide body for the no-payment Plus trial tour. Describes tasks that benefit from higher intelligence.`,
        },
        mobileIntelligenceDescription: {
          id: `chatgpt.plus_onboarding.carousel.page.intelligence.mobile_description`,
          defaultMessage: `Choose higher intelligence for deeper reasoning on complex work, like building a plan, analyzing data, or writing code.`,
          description: `Mobile-web body copy on the intelligence feature page in the post-upgrade ChatGPT Plus carousel. It explains that a user can choose higher intelligence and gives examples of complex work. Multiline body copy without Markdown.`,
        },
        imagesTitle: {
          id: `chatgpt.plus_onboarding.carousel.page.images.title`,
          defaultMessage: `Create advanced images`,
          description: `Title of the image-creation feature page in the post-upgrade ChatGPT Plus carousel. It tells a recently upgraded personal user that Plus supports more capable image creation. Short headline that should fit on one line where possible.`,
        },
        imagesAccessibleTitle: {
          id: `chatgpt.plus_onboarding.carousel.page.images.accessible_title`,
          defaultMessage: `Create images`,
          description: `Plain-text accessible name for the image-creation feature page in the post-upgrade ChatGPT Plus carousel. It labels page-picker controls and page-change announcements for recently upgraded personal users. This neutral wording must describe both the desktop headline about advanced images and the mobile-web headline about complex, polished images.`,
        },
        mobileImagesTitle: {
          id: `chatgpt.plus_onboarding.carousel.page.images.mobile_title`,
          defaultMessage: `Create complex, polished images`,
          description: `Mobile-web title of the image-creation feature page in the post-upgrade ChatGPT Plus carousel. It tells a recently upgraded personal user that Plus can create complex, polished images. Short headline that intentionally wraps to two lines on a narrow phone.`,
        },
        imagesDescription: {
          id: `chatgpt.plus_onboarding.carousel.page.images.description`,
          defaultMessage: `Make stunning visuals — like rich infographics, storybooks, and multi-image outputs.`,
          description: `Body copy on the image-creation feature page in the post-upgrade ChatGPT Plus carousel. It gives examples of advanced visual outputs available to a recently upgraded personal user. Multiline body copy without Markdown.`,
        },
        personalizationTitle: {
          id: `chatgpt.plus_onboarding.carousel.page.personalization.connected_apps.title`,
          defaultMessage: `Connect the apps you use`,
          description: `Title of the connected-apps feature page in the post-upgrade ChatGPT Plus carousel. It invites a recently upgraded personal user to connect the apps they already use so ChatGPT can personalize responses and help with everyday tasks. Short headline that should fit on one line where possible.`,
        },
        personalizationDescription: {
          id: `chatgpt.plus_onboarding.carousel.page.personalization.connected_apps.description`,
          defaultMessage: `Add plugins for your email, calendar, and other apps so ChatGPT can personalize responses and get everyday tasks done.`,
          description: `Body copy on the connected-apps feature page in the post-upgrade ChatGPT Plus carousel. It tells a recently upgraded personal user that plugins can connect email, calendar, and other apps so ChatGPT can personalize responses and complete everyday tasks. Multiline body copy without Markdown.`,
        },
        noPaymentTrialWorkTitle: {
          id: `chatgpt.plus.no_payment_trial.onboarding.work.task_automation.title`,
          defaultMessage: `Hand off tasks to ChatGPT Work`,
          description: `Heading on the Work feature page of the no-payment Plus trial onboarding carousel, shown only to accounts with confirmed Work access. Invites the user to hand off tasks to ChatGPT Work. Work is the product name. Short headline.`,
        },
        noPaymentTrialWorkPersonalizationDescription: {
          id: `chatgpt.plus.no_payment_trial.onboarding.work.task_automation.description`,
          defaultMessage: `Ask it to book a reservation, manage your schedule, organize your inbox, and get real work done.`,
          description: `Body copy on the Work feature page of the no-payment Plus trial onboarding carousel. Gives examples of booking reservations, managing schedules, and organizing an inbox. ChatGPT Work is the product name. Shown only to accounts with confirmed Work access; other accounts receive generic connected-apps copy.`,
        },
        noPaymentTrialExtensionTitle: {
          id: `chatgpt.plus.no_payment_trial.onboarding.extension.title`,
          defaultMessage: `Extend your trial anytime`,
          description: `Title of the final page of the no-payment ChatGPT Plus trial onboarding carousel. A separate owner-approved payment offer is required before its extension action becomes available.`,
        },
        noPaymentTrialExtensionExpiryTitle: {
          id: `chatgpt.plus.no_payment_trial.onboarding.extension.expiry_title`,
          defaultMessage: `Trial ends in {daysRemaining, plural, one {# day} other {# days}}`,
          description: `Heading on the final no-payment Plus trial carousel page. daysRemaining is the positive remaining time until the authenticated trial's exact expiry, rounded up to whole days. It is not the original trial duration and does not promise an extension.`,
        },
        noPaymentTrialApprovedExtensionDescription: {
          id: `chatgpt.plus.no_payment_trial.onboarding.extension.approved_description`,
          defaultMessage: `Need more time? Add a payment method to extend to 30 full days for free.`,
          description: `Marketing body copy on the final ChatGPT Plus trial onboarding page for an approved account-bound offer. Keep the approved 30-day wording. Payment, exact billing dates, renewal terms, and versioned legal consent are handled by the existing Payments checkout; this presentation does not change those terms.`,
        },
        noPaymentTrialUnavailableExtensionDescription: {
          id: `chatgpt.plus.no_payment_trial.onboarding.extension.unavailable_description`,
          defaultMessage: `Upgrade to Plus anytime to keep your premium features after your trial.`,
          description: `Neutral body copy on the final ChatGPT Plus trial onboarding page when no owner-approved, account-bound extension offer is available. It deliberately does not promise any extension duration, price, eligibility, or payment outcome.`,
        },
        getStartedButtonLabel: {
          id: `chatgpt.plus_onboarding.carousel.page.welcome.primary_button.label`,
          defaultMessage: `Get started`,
          description: `Primary button on the welcome page of the post-upgrade ChatGPT Plus carousel. Activating it advances a recently upgraded personal user to the first feature page. Short button label.`,
        },
        tryItButtonLabel: {
          id: `chatgpt.plus_onboarding.carousel.feature_page.secondary_button.label`,
          defaultMessage: `Try it`,
          description: `Secondary button shared by actionable feature pages in the post-upgrade ChatGPT Plus carousel. Activating it closes the tour and asks the consumer to start the feature shown on the current page. Short button label; the sibling primary action is Next or Finish on the final page.`,
        },
        noPaymentTrialGotItButtonLabel: {
          id: `chatgpt.plus.no_payment_trial.onboarding.extension.got_it_button.label`,
          defaultMessage: `Got it`,
          description: `Primary button on the final page of the no-payment ChatGPT Plus trial onboarding carousel. It dismisses the onboarding without opening checkout, changing the trial, or starting a payment.`,
        },
        noPaymentTrialExtendNowButtonLabel: {
          id: `chatgpt.plus.no_payment_trial.onboarding.extension.extend_now_button.label`,
          defaultMessage: `Extend trial`,
          description: `Secondary button on the final page of the no-payment ChatGPT Plus trial onboarding carousel. It opens the existing Payments checkout only when an owner-approved offer, accurate quote, and account-bound checkout session confirm thirty additional days. Otherwise it is not shown.`,
        },
        nextButtonLabel: {
          id: `chatgpt.plus_onboarding.carousel.feature_page.primary_button.label`,
          defaultMessage: `Next`,
          description: `Primary button shared by feature pages in the post-upgrade ChatGPT Plus carousel. Activating it advances a recently upgraded personal user to the next tour page. Short button label; the sibling secondary action is Try it.`,
        },
        finishButtonLabel: {
          id: `chatgpt.plus_onboarding.carousel.feature_page.final.primary_button.label`,
          defaultMessage: `Finish`,
          description: `Primary button on the final selected feature page of the post-upgrade ChatGPT Plus carousel. Activating it finishes the tour, closes the modal, and asks the consumer to continue the post-upgrade flow. Short button label; it replaces Next on the final content page.`,
        },
      })));
  }))();
}
var L, R;
function z() {
  return (z = e(() => {
    (o(),
      (L = s()),
      (R = (e) =>
        (0, L.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, L.jsx)(`path`, {
            d: `M15.8938 3.76175C16.1024 3.45946 16.5173 3.38422 16.8196 3.59281C17.1214 3.80153 17.197 4.21553 16.9886 4.51761L9.00711 16.085C8.72796 16.4912 8.14868 16.545 7.7991 16.1973L3.06863 11.5049C2.80796 11.2463 2.8071 10.8252 3.0657 10.5645C3.32438 10.3038 3.74542 10.3019 4.00613 10.5606L8.27761 14.7998L15.8938 3.76175Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
function B(e) {
  return (0, U.jsx)(ge, { spec: e }, `${e.theme}-${e.geometry}`);
}
function V(e, t) {
  return (0, U.jsx)(me, { spec: e }, t);
}
var H, U, W, G, K, q, J, de, Y, fe, pe, me, he, ge, _e, ve;
function ye() {
  return (ye = e(() => {
    ((H = c()),
      r(),
      z(),
      (U = s()),
      (W = `https://cdn.openai.com/chatgpt/clients/onboarding/plus-onboarding`),
      (G = (e, t) => ({
        kind: `image`,
        layout: `centered`,
        visibility: `all`,
        className: t,
        desktopSrc: `${W}/foreground/${e}.webp`,
      })),
      (K = (e, t = {}) => ({
        kind: `gradient`,
        gradient: e,
        crop: t.crop ?? `full`,
        blendMode: t.blendMode,
        opacity: t.opacity,
        layer: `dark-background`,
        testId: `plus-onboarding-dark-background`,
      })),
      (q = {
        welcome: {
          backgrounds: {
            light: {
              kind: `image`,
              src: `${W}/background/welcome.webp`,
              crop: `texture`,
              fetchPriority: `high`,
              loading: `eager`,
            },
            dark: {
              kind: `image`,
              src: `${W}/background/welcome-background-dark.webp`,
              crop: `full`,
              fetchPriority: `high`,
            },
          },
          foregrounds: [
            G(
              `welcome-sparkles`,
              `top-[22.98px] w-[192px] max-sm:top-[23px] max-sm:w-[148px]`,
            ),
          ],
        },
        intelligence: {
          backgrounds: {
            light: {
              kind: `image`,
              src: `${W}/background/intelligence.webp`,
              crop: `texture`,
            },
            dark: K(
              `linear-gradient(180deg, rgb(109 91 204) 0%, rgb(255 255 255 / 0%) 100%)`,
              { crop: `texture`, blendMode: `multiply` },
            ),
          },
          foregrounds: [{ kind: `intelligence-picker` }],
          fades: [
            {
              theme: `light`,
              placement: `above-foreground`,
              geometry: `intelligence-light`,
            },
            {
              theme: `dark`,
              placement: `above-foreground`,
              geometry: `intelligence-dark`,
            },
          ],
        },
        images: {
          backgrounds: {
            light: {
              kind: `image`,
              src: `${W}/background/images.svg`,
              crop: `texture`,
            },
            dark: K(
              `linear-gradient(180deg, rgb(241 77 66 / 70%) 0%, rgb(248 242 231 / 0%) 100%)`,
              { blendMode: `multiply`, opacity: 0.5 },
            ),
          },
          foregrounds: [
            G(
              `image-generation-collage`,
              `top-[29.5px] w-[183px] max-sm:top-[23px] max-sm:w-[148.5px]`,
            ),
          ],
          fades: [
            {
              theme: `dark`,
              placement: `below-foreground`,
              geometry: `standard-dark`,
            },
          ],
        },
        personalization: {
          backgrounds: {
            light: {
              kind: `gradient`,
              gradient: `linear-gradient(180deg, rgb(127 133 255 / 50%) 0%, rgb(255 255 255 / 10%) 100%)`,
              crop: `texture`,
              mobileLayout: `fill-media`,
              blendMode: `multiply`,
              desktopFilter: `blur(2.072px)`,
              testId: `plus-onboarding-personalization-light-background`,
            },
            dark: K(
              `linear-gradient(180deg, rgb(127 133 255) 0%, rgb(255 255 255 / 20%) 100%)`,
              { blendMode: `multiply`, opacity: 0.8 },
            ),
          },
          foregrounds: [
            {
              kind: `image`,
              layout: `centered`,
              visibility: `light`,
              className: `top-[79px] w-[135px] max-sm:top-[46px]`,
              desktopSrc: `${W}/foreground/connected-apps-light.svg`,
              containerTestId: `plus-onboarding-personalization-light-foreground`,
              imageTestId: `plus-onboarding-personalization-light-image`,
            },
            {
              kind: `image`,
              layout: `centered`,
              visibility: `dark`,
              className: `top-[49px] w-[135px] max-sm:top-[33px]`,
              desktopSrc: `${W}/foreground/connected-apps-dark.svg`,
              containerTestId: `plus-onboarding-personalization-dark-foreground`,
              imageTestId: `plus-onboarding-personalization-dark-image`,
            },
          ],
          fades: [
            {
              theme: `light`,
              placement: `above-foreground`,
              geometry: `personalization-light`,
            },
            {
              theme: `dark`,
              placement: `below-foreground`,
              geometry: `standard-dark`,
            },
          ],
        },
      }),
      (J = (e) => {
        "use forget";
        let t = (0, H.c)(7),
          { children: n, selected: r } = e,
          i = r !== void 0 && r,
          a;
        t[0] === n
          ? (a = t[1])
          : ((a = (0, U.jsx)(`span`, { children: n })), (t[0] = n), (t[1] = a));
        let o;
        t[2] === i
          ? (o = t[3])
          : ((o = i
              ? (0, U.jsx)(R, {
                  "aria-hidden": `true`,
                  className: `size-5`,
                  "data-testid": `plus-onboarding-intelligence-selection`,
                })
              : null),
            (t[2] = i),
            (t[3] = o));
        let s;
        return (
          t[4] !== a || t[5] !== o
            ? ((s = (0, U.jsxs)(`div`, {
                className: `flex h-9 items-center justify-between px-2 text-[13px] leading-[18px]`,
                children: [a, o],
              })),
              (t[4] = a),
              (t[5] = o),
              (t[6] = s))
            : (s = t[6]),
          s
        );
      }),
      (de = () => {
        "use forget";
        let e = (0, H.c)(5),
          t;
        e[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((t = (0, U.jsx)(`div`, {
              className: `h-6 px-2 py-1 text-xs leading-4 text-[#8f8f8f]`,
              children: (0, U.jsx)(n, {
                id: `chatgpt.plus_onboarding.carousel.page.intelligence.preview.section.label`,
                defaultMessage: `Intelligence`,
                description: `Section label inside the non-interactive picker preview on the intelligence page of the Plus onboarding carousel. It introduces response-level options such as Instant, Medium, and High. Short standalone noun with no punctuation; not related to government or spy intelligence.`,
              }),
            })),
            (e[0] = t))
          : (t = e[0]);
        let r;
        e[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((r = (0, U.jsx)(J, {
              children: (0, U.jsx)(n, {
                id: `chatgpt.plus_onboarding.carousel.page.intelligence.preview.option.instant`,
                defaultMessage: `Instant`,
                description: `Fastest response-level option inside the non-interactive picker preview on the intelligence page of the Plus onboarding carousel. Sibling options are Medium, High, and Extra High. Short option label.`,
              }),
            })),
            (e[1] = r))
          : (r = e[1]);
        let i;
        e[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((i = (0, U.jsx)(J, {
              children: (0, U.jsx)(n, {
                id: `chatgpt.plus_onboarding.carousel.page.intelligence.preview.option.medium`,
                defaultMessage: `Medium`,
                description: `Moderate response-level option inside the non-interactive picker preview on the intelligence page of the Plus onboarding carousel. Sibling options are Instant, High, and Extra High. Short option label.`,
              }),
            })),
            (e[2] = i))
          : (i = e[2]);
        let a;
        e[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((a = (0, U.jsx)(J, {
              selected: !0,
              children: (0, U.jsx)(n, {
                id: `chatgpt.plus_onboarding.carousel.page.intelligence.preview.option.high`,
                defaultMessage: `High`,
                description: `Selected higher-reasoning response-level option inside the non-interactive picker preview on the intelligence page of the Plus onboarding carousel. Sibling options are Instant, Medium, and Extra High. Short option label.`,
              }),
            })),
            (e[3] = a))
          : (a = e[3]);
        let o;
        return (
          e[4] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((o = (0, U.jsxs)(`div`, {
                "aria-hidden": `true`,
                className: `absolute start-1/2 top-[35px] z-10 h-[146px] w-[200px] -translate-x-1/2 overflow-hidden rounded-2xl bg-white/70 p-3 text-[#0d0d0d] shadow-[0_15px_42px_rgb(0_0_0/0.08)] backdrop-blur-[60px] max-sm:top-[27px] rtl:translate-x-1/2 dark:top-[68px] dark:max-sm:top-[27px]`,
                "data-artwork-layer": `foreground`,
                "data-testid": `plus-onboarding-intelligence-picker`,
                children: [
                  t,
                  r,
                  i,
                  a,
                  (0, U.jsx)(J, {
                    children: (0, U.jsx)(n, {
                      id: `chatgpt.plus_onboarding.carousel.page.intelligence.preview.option.extra_high`,
                      defaultMessage: `Extra High`,
                      description: `Highest reasoning-effort option inside the non-interactive picker preview on the intelligence page of the Plus onboarding carousel. It is intentionally clipped by the preview's lower fade. Sibling options are Instant, Medium, and High. Short option label.`,
                    }),
                  }),
                ],
              })),
              (e[4] = o))
            : (o = e[4]),
          o
        );
      }),
      (Y = { light: `dark:hidden`, dark: `hidden dark:block` }),
      (fe = (e) => {
        "use forget";
        let t = (0, H.c)(17),
          { spec: n, theme: r } = e,
          i = Y[r],
          a = n.layer ?? `background`;
        if (n.kind === `image`) {
          let e =
              n.crop === `full`
                ? `absolute inset-0 block size-full object-cover select-none ${i}`
                : `absolute start-0 top-[-187.65px] block h-auto w-full select-none max-sm:top-[-147.39px] ${i}`,
            r;
          return (
            t[0] !== a ||
            t[1] !== n.fetchPriority ||
            t[2] !== n.loading ||
            t[3] !== n.src ||
            t[4] !== n.testId ||
            t[5] !== e
              ? ((r = (0, U.jsx)(`img`, {
                  src: n.src,
                  alt: ``,
                  "aria-hidden": `true`,
                  decoding: `async`,
                  draggable: !1,
                  fetchPriority: n.fetchPriority,
                  loading: n.loading,
                  className: e,
                  "data-artwork-layer": a,
                  "data-testid": n.testId,
                })),
                (t[0] = a),
                (t[1] = n.fetchPriority),
                (t[2] = n.loading),
                (t[3] = n.src),
                (t[4] = n.testId),
                (t[5] = e),
                (t[6] = r))
              : (r = t[6]),
            r
          );
        }
        let o;
        t[7] !== n.blendMode ||
        t[8] !== n.desktopFilter ||
        t[9] !== n.gradient ||
        t[10] !== n.opacity
          ? ((o = {
              aspectRatio: `480 / 475.83`,
              background: n.gradient,
              mixBlendMode: n.blendMode,
              opacity: n.opacity,
              "--plus-onboarding-background-filter": n.desktopFilter,
            }),
            (t[7] = n.blendMode),
            (t[8] = n.desktopFilter),
            (t[9] = n.gradient),
            (t[10] = n.opacity),
            (t[11] = o))
          : (o = t[11]);
        let s = o,
          c = `absolute start-0 w-full ${n.crop === `full` ? `top-[-0.5px] max-sm:top-[-0.39px]` : n.mobileLayout === `fill-media` ? `top-[-187.65px]` : `top-[-187.65px] max-sm:top-[-147.39px]`} ${n.mobileLayout === `fill-media` ? `max-sm:inset-0 max-sm:size-full` : ``} ${n.desktopFilter == null ? `` : `[filter:var(--plus-onboarding-background-filter)] max-sm:[filter:none]`} ${i}`,
          l;
        return (
          t[12] !== a || t[13] !== n.testId || t[14] !== s || t[15] !== c
            ? ((l = (0, U.jsx)(`div`, {
                className: c,
                style: s,
                "data-artwork-layer": a,
                "data-testid": n.testId,
              })),
              (t[12] = a),
              (t[13] = n.testId),
              (t[14] = s),
              (t[15] = c),
              (t[16] = l))
            : (l = t[16]),
          l
        );
      }),
      (pe = (e) => {
        "use forget";
        let t = (0, H.c)(13),
          { spec: n } = e,
          r = n.visibility === `all` ? `` : Y[n.visibility],
          i = `${n.layout === `fill` ? `absolute z-10 block` : `absolute left-1/2 z-10 block -translate-x-1/2`} ${n.className} ${r}`,
          a = n.layer ?? `foreground`,
          o = n.containerTestId ?? `plus-onboarding-foreground-container`,
          s;
        t[0] !== n.mobileSourceTestId || t[1] !== n.mobileSrc
          ? ((s =
              n.mobileSrc == null
                ? null
                : (0, U.jsx)(`source`, {
                    media: `(max-width: 639px)`,
                    srcSet: n.mobileSrc,
                    "data-testid":
                      n.mobileSourceTestId ??
                      `plus-onboarding-mobile-foreground`,
                  })),
            (t[0] = n.mobileSourceTestId),
            (t[1] = n.mobileSrc),
            (t[2] = s))
          : (s = t[2]);
        let c =
            n.layout === `fill`
              ? `block size-full select-none`
              : `block h-auto w-full select-none`,
          l = n.imageTestId ?? `plus-onboarding-foreground`,
          u;
        t[3] !== n.desktopSrc || t[4] !== c || t[5] !== l
          ? ((u = (0, U.jsx)(`img`, {
              src: n.desktopSrc,
              alt: ``,
              "aria-hidden": `true`,
              decoding: `async`,
              draggable: !1,
              loading: `eager`,
              className: c,
              "data-testid": l,
            })),
            (t[3] = n.desktopSrc),
            (t[4] = c),
            (t[5] = l),
            (t[6] = u))
          : (u = t[6]);
        let d;
        return (
          t[7] !== i || t[8] !== a || t[9] !== o || t[10] !== s || t[11] !== u
            ? ((d = (0, U.jsxs)(`picture`, {
                className: i,
                "data-artwork-layer": a,
                "data-testid": o,
                children: [s, u],
              })),
              (t[7] = i),
              (t[8] = a),
              (t[9] = o),
              (t[10] = s),
              (t[11] = u),
              (t[12] = d))
            : (d = t[12]),
          d
        );
      }),
      (me = (e) => {
        "use forget";
        let t = (0, H.c)(2),
          { spec: n } = e,
          r;
        return (
          t[0] === n
            ? (r = t[1])
            : ((r =
                n.kind === `intelligence-picker`
                  ? (0, U.jsx)(de, {})
                  : (0, U.jsx)(pe, { spec: n })),
              (t[0] = n),
              (t[1] = r)),
          r
        );
      }),
      (he = {
        "standard-dark": `top-[38.32%] h-[62.62%]`,
        "intelligence-dark": `top-[65.42%] h-[35.05%]`,
        "intelligence-light": `top-[76.17%] h-[25.7%] max-sm:top-[85.16%] max-sm:h-[30.22%]`,
        "personalization-light": `top-[75%] h-[42.99%] max-sm:inset-x-[2px] max-sm:top-[73.63%] max-sm:h-[35.71%]`,
      }),
      (ge = (e) => {
        "use forget";
        let t = (0, H.c)(7),
          { spec: n } = e,
          r = `pointer-events-none absolute inset-x-0 ${n.placement === `above-foreground` ? `z-20` : `z-[5]`} ${he[n.geometry]} ${Y[n.theme]}`,
          i =
            n.theme === `dark`
              ? `linear-gradient(180deg, rgb(33 33 33 / 0%) 0%, rgb(33 33 33) 100%)`
              : n.geometry === `personalization-light`
                ? `linear-gradient(180deg, rgb(255 255 255 / 0%) 0%, rgb(255 255 255) 49.231%)`
                : `linear-gradient(180deg, rgb(255 255 255 / 0%) 0%, rgb(255 255 255) 100%)`,
          a;
        t[0] === i
          ? (a = t[1])
          : ((a = { background: i }), (t[0] = i), (t[1] = a));
        let o =
            n.theme === `dark`
              ? `plus-onboarding-theme-fade`
              : `plus-onboarding-light-theme-fade`,
          s;
        return (
          t[2] !== n.placement || t[3] !== r || t[4] !== a || t[5] !== o
            ? ((s = (0, U.jsx)(`div`, {
                className: r,
                style: a,
                "data-artwork-layer": `theme-fade`,
                "data-fade-placement": n.placement,
                "data-testid": o,
              })),
              (t[2] = n.placement),
              (t[3] = r),
              (t[4] = a),
              (t[5] = o),
              (t[6] = s))
            : (s = t[6]),
          s
        );
      }),
      (_e = (e) => {
        "use forget";
        let t = (0, H.c)(26),
          { pageId: n } = e,
          r = q[n],
          i,
          a,
          o,
          s,
          c,
          l,
          u;
        if (t[0] !== n || t[1] !== r.backgrounds || t[2] !== r.fades) {
          let e = r.fades ?? [];
          ((c = `pointer-events-none relative isolate size-full bg-token-bg-primary ${n === `images` ? `overflow-visible` : `overflow-hidden`}`),
            (l = n),
            (u = `plus-onboarding-artwork`),
            (i = `absolute inset-0 overflow-hidden`),
            (a = `plus-onboarding-clipped-artwork-layers`));
          let d;
          (t[10] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((d = [`light`, `dark`]), (t[10] = d))
            : (d = t[10]),
            t[11] === r.backgrounds
              ? (o = t[12])
              : ((o = d.map((e) =>
                  (0, U.jsx)(fe, { spec: r.backgrounds[e], theme: e }, e),
                )),
                (t[11] = r.backgrounds),
                (t[12] = o)),
            (s = e.map(B)),
            (t[0] = n),
            (t[1] = r.backgrounds),
            (t[2] = r.fades),
            (t[3] = i),
            (t[4] = a),
            (t[5] = o),
            (t[6] = s),
            (t[7] = c),
            (t[8] = l),
            (t[9] = u));
        } else
          ((i = t[3]),
            (a = t[4]),
            (o = t[5]),
            (s = t[6]),
            (c = t[7]),
            (l = t[8]),
            (u = t[9]));
        let d;
        t[13] !== i || t[14] !== a || t[15] !== o || t[16] !== s
          ? ((d = (0, U.jsxs)(`div`, {
              className: i,
              "data-testid": a,
              children: [o, s],
            })),
            (t[13] = i),
            (t[14] = a),
            (t[15] = o),
            (t[16] = s),
            (t[17] = d))
          : (d = t[17]);
        let f;
        t[18] === r.foregrounds
          ? (f = t[19])
          : ((f = r.foregrounds.map(V)), (t[18] = r.foregrounds), (t[19] = f));
        let p;
        return (
          t[20] !== c ||
          t[21] !== l ||
          t[22] !== u ||
          t[23] !== d ||
          t[24] !== f
            ? ((p = (0, U.jsxs)(`div`, {
                className: c,
                "data-plus-onboarding-artwork": l,
                "data-testid": u,
                children: [d, f],
              })),
              (t[20] = c),
              (t[21] = l),
              (t[22] = u),
              (t[23] = d),
              (t[24] = f),
              (t[25] = p))
            : (p = t[25]),
          p
        );
      }),
      (ve = {
        welcome: (0, U.jsx)(_e, { pageId: `welcome` }),
        intelligence: (0, U.jsx)(_e, { pageId: `intelligence` }),
        images: (0, U.jsx)(_e, { pageId: `images` }),
        personalization: (0, U.jsx)(_e, { pageId: `personalization` }),
      }));
  }))();
}
function be() {
  return Date.now();
}
var xe, Se, Ce, we;
function Te() {
  return (Te = e(() => {
    ((xe = c()),
      (Se = o()),
      r(),
      j(),
      I(),
      ye(),
      (Ce = s()),
      (we = (e) => {
        "use forget";
        let t = (0, xe.c)(75),
          {
            Frame: n,
            direction: r,
            isScreenAtLeastSm: a,
            trialMedia: o,
            isDarkMode: s,
            reducedMotion: c,
            featurePageIds: l,
            initialPageId: u,
            open: d,
            welcomeVariant: f,
            onOpenChange: p,
            onCloseComplete: m,
            onAction: h,
            onInteraction: g,
            onTrialExtension: _,
            onPresented: v,
            onWelcomePrimaryAction: ee,
            trialDurationDays: y,
            trialExpiresAtMs: b,
            trialPluginsAvailable: x,
            trialWorkAvailable: S,
          } = e,
          C = s !== void 0 && s,
          w = c !== void 0 && c,
          T = i(),
          E = f === `no_payment_trial`,
          [D, O] = (0, Se.useState)(u ?? `welcome`),
          [k, te] = (0, Se.useState)(be),
          [ne, re] = (0, Se.useState)(!1),
          ae,
          oe;
        (t[0] !== E || t[1] !== b
          ? ((ae = () => {
              if (!E || b == null) return;
              let e = window.setInterval(() => te(Date.now()), 6e4);
              return () => window.clearInterval(e);
            }),
            (oe = [E, b]),
            (t[0] = E),
            (t[1] = b),
            (t[2] = ae),
            (t[3] = oe))
          : ((ae = t[2]), (oe = t[3])),
          (0, Se.useEffect)(ae, oe));
        let A = l ?? (E ? ue : le),
          j;
        t[4] === E
          ? (j = t[5])
          : ((j = E ? [`trial_extension`] : []), (t[4] = E), (t[5] = j));
        let M;
        t[6] !== A || t[7] !== j
          ? ((M = [`welcome`, ...A, ...j]), (t[6] = A), (t[7] = j), (t[8] = M))
          : (M = t[8]);
        let N = M,
          P = N[N.indexOf(D) + 1],
          F,
          I;
        (t[9] !== C ||
        t[10] !== E ||
        t[11] !== P ||
        t[12] !== d ||
        t[13] !== w ||
        t[14] !== o ||
        t[15] !== S
          ? ((F = () => {
              d && E && o?.prefetch(P, S, !1, C, w);
            }),
            (I = [d, E, P, S, o, C, w]),
            (t[9] = C),
            (t[10] = E),
            (t[11] = P),
            (t[12] = d),
            (t[13] = w),
            (t[14] = o),
            (t[15] = S),
            (t[16] = F),
            (t[17] = I))
          : ((F = t[16]), (I = t[17])),
          (0, Se.useEffect)(F, I));
        let L;
        if (
          t[18] !== D ||
          t[19] !== ne ||
          t[20] !== T ||
          t[21] !== C ||
          t[22] !== E ||
          t[23] !== k ||
          t[24] !== _ ||
          t[25] !== w ||
          t[26] !== A ||
          t[27] !== y ||
          t[28] !== b ||
          t[29] !== o ||
          t[30] !== x ||
          t[31] !== S ||
          t[32] !== f
        ) {
          let e;
          (t[34] !== E || t[35] !== k || t[36] !== b
            ? ((e =
                E && b != null && Number.isFinite(b)
                  ? Math.ceil((b - k) / 864e5)
                  : void 0),
              (t[34] = E),
              (t[35] = k),
              (t[36] = b),
              (t[37] = e))
            : (e = t[37]),
            (L = ce({
              featurePageIds: A,
              intl: T,
              media: E && o != null ? o.getMedia(D, S, C, w) : ve,
              trialDurationDays: y,
              trialDaysRemaining: e,
              trialExtensionAvailable: E && _ != null && !ne,
              trialPluginsAvailable: x,
              trialWorkAvailable: S,
              welcomeVariant: f,
            })),
            (t[18] = D),
            (t[19] = ne),
            (t[20] = T),
            (t[21] = C),
            (t[22] = E),
            (t[23] = k),
            (t[24] = _),
            (t[25] = w),
            (t[26] = A),
            (t[27] = y),
            (t[28] = b),
            (t[29] = o),
            (t[30] = x),
            (t[31] = S),
            (t[32] = f),
            (t[33] = L));
        } else L = t[33];
        let R = L,
          z;
        t[38] !== g || t[39] !== N
          ? ((z = (e, t) => {
              let { page: n, pageIndex: r } = t,
                i = N[r];
              i === n.id &&
                g?.({
                  action: e,
                  pageId: i,
                  pageIndex: r,
                  presentedPageIds: N,
                });
            }),
            (t[38] = g),
            (t[39] = N),
            (t[40] = z))
          : (z = t[40]);
        let B = z,
          V;
        t[41] === h
          ? (V = t[42])
          : ((V = (e, t) => {
              let { page: n } = t;
              se(n.id) && h({ action: e, pageId: n.id });
            }),
            (t[41] = h),
            (t[42] = V));
        let H = V,
          U;
        t[43] !== H || t[44] !== B || t[45] !== ee || t[46] !== R.length
          ? ((U = (e) => {
              (e.page.id === `welcome` && ee?.(),
                e.pageIndex === R.length - 1
                  ? (e.page.id !== `trial_extension` && H(`finish`, e),
                    B(`completed`, e))
                  : B(`continue_tapped`, e));
            }),
            (t[43] = H),
            (t[44] = B),
            (t[45] = ee),
            (t[46] = R.length),
            (t[47] = U))
          : (U = t[47]);
        let W = U,
          G = E ? `py-10! sm:min-h-0!` : void 0,
          K = E && (u == null || u === `welcome`),
          q = E
            ? `bg-token-bg-primary! text-token-text-primary shadow-xs hover:bg-token-bg-primary/80! keyboard-focused:bg-token-bg-primary/80! focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-token-text-primary`
            : void 0,
          J;
        t[48] !== B || t[49] !== v || t[50] !== N
          ? ((J = (e) => {
              (O(N[e.pageIndex]),
                e.navigationMethod === `initial` && v?.(),
                B(`step_viewed`, e));
            }),
            (t[48] = B),
            (t[49] = v),
            (t[50] = N),
            (t[51] = J))
          : (J = t[51]);
        let de;
        t[52] === B
          ? (de = t[53])
          : ((de = (e) => B(`close_tapped`, e)), (t[52] = B), (t[53] = de));
        let Y;
        t[54] !== H || t[55] !== B || t[56] !== _
          ? ((Y = (e) => {
              if (e.page.id === `trial_extension`) {
                if (_ == null || _() === !1) return (re(!0), !1);
                B(`completed`, e);
                return;
              }
              (H(`try_feature`, e), B(`try_feature_tapped`, e));
            }),
            (t[54] = H),
            (t[55] = B),
            (t[56] = _),
            (t[57] = Y))
          : (Y = t[57]);
        let fe;
        return (
          t[58] !== n ||
          t[59] !== r ||
          t[60] !== W ||
          t[61] !== u ||
          t[62] !== E ||
          t[63] !== a ||
          t[64] !== m ||
          t[65] !== p ||
          t[66] !== d ||
          t[67] !== R ||
          t[68] !== G ||
          t[69] !== K ||
          t[70] !== q ||
          t[71] !== J ||
          t[72] !== de ||
          t[73] !== Y
            ? ((fe = (0, Ce.jsx)(ie, {
                Frame: n,
                isScreenAtLeastSm: a,
                direction: r,
                contentClassName: G,
                compactTitle: E,
                delayInitialPrimaryAction: K,
                closeButtonClassName: q,
                initialPageId: u,
                open: d,
                pages: R,
                onPageShown: J,
                onOpenChange: p,
                onCloseComplete: m,
                onDismiss: de,
                onPrimaryAction: W,
                onSecondaryAction: Y,
              })),
              (t[58] = n),
              (t[59] = r),
              (t[60] = W),
              (t[61] = u),
              (t[62] = E),
              (t[63] = a),
              (t[64] = m),
              (t[65] = p),
              (t[66] = d),
              (t[67] = R),
              (t[68] = G),
              (t[69] = K),
              (t[70] = q),
              (t[71] = J),
              (t[72] = de),
              (t[73] = Y),
              (t[74] = fe))
            : (fe = t[74]),
          fe
        );
      }));
  }))();
}
function Ee(e) {
  return Me.has(e);
}
function De({
  canStartVoice: e = !0,
  canStartWork: t = !0,
  codexActionLabel: n,
  featurePageIds: r = Ae,
  media: i,
  intl: a,
}) {
  let o = a.formatMessage(X.nextButtonLabel),
    s = a.formatMessage(X.tryItButtonLabel),
    c = a.formatMessage(X.finishButtonLabel),
    l = {
      welcome: {
        id: `welcome`,
        accessibleTitle: a.formatMessage(X.welcomeAccessibleTitle),
        title: a.formatMessage(X.welcomeTitle, {
          pro: (e) =>
            (0, Oe.jsx)(`span`, {
              className: `text-token-theme-blue-text`,
              children: e,
            }),
        }),
        description: a.formatMessage(X.welcomeDescription),
        media: i.welcome,
        primaryActionLabel: a.formatMessage(X.getStartedButtonLabel),
      },
      intelligence: {
        id: `intelligence`,
        accessibleTitle: a.formatMessage(X.intelligenceTitle),
        title: a.formatMessage(X.intelligenceTitle),
        description: a.formatMessage(X.intelligenceDescription),
        media: i.intelligence,
        primaryActionLabel: o,
        secondaryAction: { label: s },
      },
      work: {
        id: `work`,
        accessibleTitle: a.formatMessage(X.workTitle),
        title: a.formatMessage(X.workTitle),
        description: a.formatMessage(X.workDescription),
        media: i.work,
        primaryActionLabel: o,
        ...(t ? { secondaryAction: { label: s } } : {}),
      },
      codex: {
        id: `codex`,
        accessibleTitle: a.formatMessage(X.codexTitle),
        title: a.formatMessage(X.codexTitle),
        description: a.formatMessage(X.codexDescription),
        media: i.codex,
        primaryActionLabel: o,
        secondaryAction: { label: n ?? a.formatMessage(X.downloadButtonLabel) },
      },
      voice: {
        id: `voice`,
        accessibleTitle: a.formatMessage(X.voiceTitle),
        title: a.formatMessage(X.voiceTitle),
        description: a.formatMessage(X.voiceDescription),
        media: i.voice,
        primaryActionLabel: o,
        ...(e ? { secondaryAction: { label: s } } : {}),
      },
    };
  return [
    l.welcome,
    ...r.map((e, t) => {
      let n = l[e];
      return t === r.length - 1 ? { ...n, primaryActionLabel: c } : n;
    }),
  ];
}
var Oe, ke, Ae, je, Me, X;
function Ne() {
  return (Ne = e(() => {
    ((Oe = s()),
      (ke = [`intelligence`, `work`, `codex`, `voice`]),
      (Ae = [`intelligence`, `work`, `codex`]),
      (je = [`intelligence`, `work`, `voice`]),
      (Me = new Set(ke)),
      (X = l({
        welcomeTitle: {
          id: `chatgpt.pro_onboarding.carousel.page.welcome.title`,
          defaultMessage: `Welcome to ChatGPT <pro>Pro</pro>`,
          description: `Celebratory headline on the first page of the onboarding carousel for personal ChatGPT Pro subscribers. The <pro> tag applies the product accent color to the Pro plan name. Short headline that should fit on one or two lines.`,
        },
        welcomeAccessibleTitle: {
          id: `chatgpt.pro_onboarding.carousel.page.welcome.accessible_title`,
          defaultMessage: `Welcome to ChatGPT Pro`,
          description: `Plain-text accessible title for the first page of the onboarding carousel for personal ChatGPT Pro subscribers. It conveys the same meaning as the visually styled welcome headline without markup.`,
        },
        welcomeDescription: {
          id: `chatgpt.pro_onboarding.carousel.page.welcome.description`,
          defaultMessage: `You’ve upgraded to our most powerful intelligence, with faster agents to tackle your most challenging tasks.`,
          description: `Celebratory body copy on the welcome page of the onboarding carousel for personal ChatGPT Pro subscribers. It introduces stronger AI reasoning and faster AI agents. Multiline body copy without Markdown.`,
        },
        intelligenceTitle: {
          id: `chatgpt.pro_onboarding.carousel.page.intelligence.title`,
          defaultMessage: `Solve your hardest problems`,
          description: `Headline of the Pro reasoning feature page in the onboarding carousel for personal ChatGPT Pro subscribers. It describes using stronger AI reasoning to solve difficult problems. Short headline that should fit on one or two lines.`,
        },
        intelligenceDescription: {
          id: `chatgpt.pro_onboarding.carousel.page.intelligence.description`,
          defaultMessage: `Select Pro reasoning for frontier intelligence.`,
          description: `Body copy on the reasoning feature page of the onboarding carousel for personal ChatGPT Pro subscribers. Pro refers to the product’s strongest reasoning mode, and frontier intelligence means its most advanced AI capabilities. One short sentence.`,
        },
        workTitle: {
          id: `chatgpt.pro_onboarding.carousel.page.work.title`,
          defaultMessage: `Keep ambitious work moving`,
          description: `Headline of the parallel-work feature page in the onboarding carousel for personal ChatGPT Pro subscribers. It emphasizes keeping complex projects progressing through faster AI agents and connected applications. Short headline that should fit on one or two lines.`,
        },
        workDescription: {
          id: `chatgpt.pro_onboarding.carousel.page.work.description`,
          defaultMessage: `Work on tasks in parallel with more speed across your favorite apps.`,
          description: `Body copy on the parallel-work feature page of the onboarding carousel for personal ChatGPT Pro subscribers. It describes faster AI agents handling several tasks at once across applications the user already uses. One short sentence.`,
        },
        codexTitle: {
          id: `chatgpt.pro_onboarding.carousel.page.codex.title`,
          defaultMessage: `Build with Codex`,
          description: `Headline of the coding-agent feature page in the onboarding carousel for personal ChatGPT Pro subscribers. Codex is the product name of OpenAI’s coding agent and must remain unchanged. Short headline that should fit on one line where possible.`,
        },
        codexDescription: {
          id: `chatgpt.pro_onboarding.carousel.page.codex.description`,
          defaultMessage: `Complete weeks of coding work in days with built-in work trees and cloud environments.`,
          description: `Body copy on the Codex coding-agent feature page of the onboarding carousel for personal ChatGPT Pro subscribers. Work trees are isolated Git working directories, and cloud environments are remote development environments. Multiline body copy without Markdown.`,
        },
        voiceTitle: {
          id: `chatgpt.pro_onboarding.carousel.page.voice.title`,
          defaultMessage: `Chat hands-free`,
          description: `Headline of the mobile-web voice feature page in the onboarding carousel for ChatGPT Pro subscribers. It describes talking with ChatGPT without typing. Short headline that should fit on one line where possible.`,
        },
        voiceDescription: {
          id: `chatgpt.pro_onboarding.carousel.page.voice.description`,
          defaultMessage: `Have natural voice conversations to brainstorm, practice a language, or work through a problem hands-free.`,
          description: `Body copy on the mobile-web voice feature page of the onboarding carousel for ChatGPT Pro subscribers. It describes speaking naturally with ChatGPT to brainstorm, learn a language, or solve a problem without typing.`,
        },
        getStartedButtonLabel: {
          id: `chatgpt.pro_onboarding.carousel.page.welcome.primary_button.label`,
          defaultMessage: `Get started`,
          description: `Primary button on the welcome page of the onboarding carousel for personal ChatGPT Pro subscribers. Activating it advances to the first Pro feature page. Short button label.`,
        },
        tryItButtonLabel: {
          id: `chatgpt.pro_onboarding.carousel.feature_page.secondary_button.label`,
          defaultMessage: `Try it`,
          description: `Secondary button on the reasoning, parallel-work, and voice feature pages of the onboarding carousel for personal ChatGPT Pro subscribers. Activating it closes the tour and starts the feature shown on the current page. Short button label; the sibling primary action is Next or Finish.`,
        },
        downloadButtonLabel: {
          id: `chatgpt.pro_onboarding.carousel.page.codex.secondary_button.label`,
          defaultMessage: `Download`,
          description: `Secondary button on the Codex coding-agent feature page of the onboarding carousel for personal ChatGPT Pro subscribers. Activating it closes the tour and opens the Codex download destination. Short button label; the sibling primary action is Finish when Codex is the final page.`,
        },
        nextButtonLabel: {
          id: `chatgpt.pro_onboarding.carousel.feature_page.primary_button.label`,
          defaultMessage: `Next`,
          description: `Primary button on a non-final feature page of the onboarding carousel for personal ChatGPT Pro subscribers. Activating it advances to the next selected Pro feature page. Short button label.`,
        },
        finishButtonLabel: {
          id: `chatgpt.pro_onboarding.carousel.feature_page.final.primary_button.label`,
          defaultMessage: `Finish`,
          description: `Primary button on the final selected feature page of the onboarding carousel for personal ChatGPT Pro subscribers. Activating it closes the tour and completes the onboarding experience. Short button label that replaces Next on the final feature page.`,
        },
      })));
  }))();
}
function Pe(e) {
  return (0, Z.jsx)(`span`, { className: `text-blue-200`, children: e });
}
function Fe(e, t) {
  let { name: n, src: r } = e;
  return (0, Z.jsx)(
    Be,
    {
      src: `${Le}/foreground/${r}`,
      className: `block size-32 shrink-0 select-none max-sm:size-28 ${t === 0 ? `` : `-ms-[52px] max-sm:-ms-10`}`,
      testId: `pro-onboarding-connected-app-${n}`,
    },
    n,
  );
}
var Ie, Z, Le, Re, ze, Be, Ve, He, Ue, We, Ge, Ke, qe, Je, Ye, Xe;
function Ze() {
  return (Ze = e(() => {
    ((Ie = c()),
      r(),
      (Z = s()),
      (Le = `https://cdn.openai.com/chatgpt/clients/onboarding/pro-onboarding`),
      (Re = `https://cdn.openai.com/chatgpt/clients/onboarding/assets`),
      (ze = {
        intelligence: { accent: `#9011f7`, glow: `#9011f7`, opacity: 0.72 },
        work: { accent: `#f14d42`, glow: `#f14d42`, opacity: 0.5 },
        codex: { accent: `#8087ff`, glow: `#7f85ff`, opacity: 0.5 },
        voice: { accent: `#8087ff`, glow: `#7f85ff`, opacity: 0.5 },
      }),
      (Be = (e) => {
        "use forget";
        let t = (0, Ie.c)(6),
          { src: n, className: r, eager: i, testId: a } = e,
          o = i !== void 0 && i,
          s = o ? `high` : void 0,
          c = o ? `eager` : void 0,
          l;
        return (
          t[0] !== r || t[1] !== n || t[2] !== s || t[3] !== c || t[4] !== a
            ? ((l = (0, Z.jsx)(`img`, {
                src: n,
                alt: ``,
                "aria-hidden": `true`,
                decoding: `async`,
                draggable: !1,
                fetchPriority: s,
                loading: c,
                className: r,
                "data-testid": a,
              })),
              (t[0] = r),
              (t[1] = n),
              (t[2] = s),
              (t[3] = c),
              (t[4] = a),
              (t[5] = l))
            : (l = t[5]),
          l
        );
      }),
      (Ve = (e) => {
        "use forget";
        let t = (0, Ie.c)(9),
          { pageId: n } = e;
        if (n === `welcome`) {
          let e;
          return (
            t[0] === Symbol.for(`react.memo_cache_sentinel`)
              ? ((e = (0, Z.jsx)(Be, {
                  src: `${Le}/background/welcome.webp`,
                  eager: !0,
                  className: `absolute start-0 top-[-187.65px] block aspect-[480/475.83] w-full object-cover object-center select-none max-sm:top-[-147.39px]`,
                  testId: `pro-onboarding-background`,
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          );
        }
        let { accent: r, glow: i, opacity: a } = ze[n],
          o = `linear-gradient(180deg, ${r} 59.24%, rgb(255 255 255 / 0) 102.47%)`,
          s;
        t[1] === o
          ? (s = t[2])
          : ((s = (0, Z.jsx)(`div`, {
              className: `absolute inset-0 mix-blend-multiply`,
              style: { backgroundImage: o },
            })),
            (t[1] = o),
            (t[2] = s));
        let c;
        t[3] !== i || t[4] !== a
          ? ((c = (0, Z.jsx)(`div`, {
              className: `absolute start-[50.2%] top-1/3 aspect-[341/268.908] w-[87%] -translate-x-1/2 -translate-y-1/2 rotate-[12.32deg] rounded-full mix-blend-screen blur-[100px] rtl:translate-x-1/2`,
              style: { backgroundColor: i, opacity: a },
            })),
            (t[3] = i),
            (t[4] = a),
            (t[5] = c))
          : (c = t[5]);
        let l;
        return (
          t[6] !== s || t[7] !== c
            ? ((l = (0, Z.jsxs)(`div`, {
                className: `absolute inset-0 isolate overflow-hidden bg-gray-800`,
                "data-testid": `pro-onboarding-background`,
                children: [s, c],
              })),
              (t[6] = s),
              (t[7] = c),
              (t[8] = l))
            : (l = t[8]),
          l
        );
      }),
      (He = () => {
        "use forget";
        let e = (0, Ie.c)(1),
          t;
        return (
          e[0] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((t = (0, Z.jsx)(Be, {
                src: `${Le}/foreground/diamond.svg`,
                eager: !0,
                className: `absolute start-1/2 top-4 z-10 block w-52 -translate-x-1/2 select-none max-sm:w-48 rtl:translate-x-1/2`,
                testId: `pro-onboarding-diamond`,
              })),
              (e[0] = t))
            : (t = e[0]),
          t
        );
      }),
      (Ue = () => {
        "use forget";
        let e = (0, Ie.c)(2),
          t;
        e[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((t = (0, Z.jsx)(`div`, {
              className: `text-token-text-inverted-static absolute inset-x-0 top-0 text-center text-base leading-6 font-semibold`,
              children: (0, Z.jsx)(n, {
                id: `chatgpt.pro_onboarding.carousel.page.intelligence.preview.label`,
                defaultMessage: `<pro>Pro</pro> intelligence`,
                description: `Localized decorative label above the non-interactive reasoning-level slider on the Pro reasoning feature page of the onboarding carousel for personal ChatGPT Pro subscribers. Pro is the product’s strongest reasoning mode and the <pro> tag applies its accent color. Short label that should fit on one line.`,
                values: { pro: Pe },
              }),
            })),
            (e[0] = t))
          : (t = e[0]);
        let r;
        return (
          e[1] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((r = (0, Z.jsx)(`div`, {
                "aria-hidden": `true`,
                className: `absolute inset-0 z-10 flex items-center justify-center px-8 max-sm:px-6`,
                "data-testid": `pro-onboarding-intelligence-picker`,
                children: (0, Z.jsxs)(`div`, {
                  className: `relative h-24 w-full max-w-[349px] max-sm:max-w-80`,
                  children: [
                    t,
                    (0, Z.jsx)(`div`, {
                      className: `absolute inset-x-0 top-6 h-24 overflow-hidden`,
                      children: (0, Z.jsx)(Be, {
                        src: `${Le}/foreground/pro-meter.svg`,
                        className: `block h-auto w-full -translate-y-6 select-none`,
                        testId: `pro-onboarding-intelligence-meter`,
                      }),
                    }),
                  ],
                }),
              })),
              (e[1] = r))
            : (r = e[1]),
          r
        );
      }),
      (We = [
        { name: `notion`, src: `notion.svg` },
        { name: `mail`, src: `mail.svg` },
        { name: `drive`, src: `drive.svg` },
      ]),
      (Ge = () => {
        "use forget";
        let e = (0, Ie.c)(3),
          t;
        e[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((t = (0, Z.jsx)(`span`, {
              className: `flex-1 px-3 py-1 text-center text-sm text-black/35`,
              children: (0, Z.jsx)(n, {
                id: `chatgpt.pro_onboarding.carousel.page.work.preview.mode.chat`,
                defaultMessage: `Chat`,
                description: `Inactive Chat mode label in the decorative, non-interactive Chat-versus-Work switch on the parallel-work feature page of the onboarding carousel for personal ChatGPT Pro subscribers. Chat names the standard conversational mode. Short label; the adjacent selected mode is Work.`,
              }),
            })),
            (e[0] = t))
          : (t = e[0]);
        let r;
        e[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((r = (0, Z.jsxs)(`div`, {
              className: `flex h-10 w-44 items-center rounded-full bg-white/70 p-1 font-medium shadow-[0_15px_42px_rgb(0_0_0/0.08)] ring-1 ring-white/55 backdrop-blur-[30px] ring-inset`,
              children: [
                t,
                (0, Z.jsx)(`span`, {
                  className: `flex-1 rounded-full bg-white px-3 py-1 text-center text-sm text-black/85`,
                  children: (0, Z.jsx)(n, {
                    id: `chatgpt.pro_onboarding.carousel.page.work.preview.mode.work`,
                    defaultMessage: `Work`,
                    description: `Selected Work mode label in the decorative, non-interactive Chat-versus-Work switch on the parallel-work feature page of the onboarding carousel for personal ChatGPT Pro subscribers. Work names the mode for faster AI agents and parallel tasks. Short label; the adjacent inactive mode is Chat.`,
                  }),
                }),
              ],
            })),
            (e[1] = r))
          : (r = e[1]);
        let i;
        return (
          e[2] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((i = (0, Z.jsxs)(`div`, {
                "aria-hidden": `true`,
                className: `absolute inset-0 z-10 flex translate-y-9 flex-col items-center justify-center max-sm:translate-y-5 dark:translate-y-7 max-sm:dark:translate-y-4`,
                "data-testid": `pro-onboarding-connected-apps`,
                children: [
                  r,
                  (0, Z.jsx)(`div`, {
                    className: `flex items-center justify-center`,
                    children: We.map(Fe),
                  }),
                ],
              })),
              (e[2] = i))
            : (i = e[2]),
          i
        );
      }),
      (Ke = () => {
        "use forget";
        let e = (0, Ie.c)(1),
          t;
        return (
          e[0] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((t = (0, Z.jsx)(Be, {
                src: `${Le}/foreground/codex-illustration.webp`,
                className: `absolute start-1/2 top-[30px] z-10 block w-[292px] max-w-[76%] -translate-x-1/2 select-none max-sm:w-60 rtl:translate-x-1/2`,
                testId: `pro-onboarding-codex-illustration`,
              })),
              (e[0] = t))
            : (t = e[0]),
          t
        );
      }),
      (qe = () => {
        "use forget";
        let e = (0, Ie.c)(1),
          t;
        return (
          e[0] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((t = (0, Z.jsx)(Be, {
                src: `${Re}/students-2026-voice-orb-v2.webp`,
                className: `absolute start-1/2 top-1/2 z-10 block size-36 -translate-x-1/2 -translate-y-1/2 select-none max-sm:size-32 rtl:translate-x-1/2`,
                testId: `pro-onboarding-voice-orb`,
              })),
              (e[0] = t))
            : (t = e[0]),
          t
        );
      }),
      (Je = (e) => {
        "use forget";
        let t = (0, Ie.c)(5),
          { pageId: n } = e;
        switch (n) {
          case `welcome`: {
            let e;
            return (
              t[0] === Symbol.for(`react.memo_cache_sentinel`)
                ? ((e = (0, Z.jsx)(He, {})), (t[0] = e))
                : (e = t[0]),
              e
            );
          }
          case `intelligence`: {
            let e;
            return (
              t[1] === Symbol.for(`react.memo_cache_sentinel`)
                ? ((e = (0, Z.jsx)(Ue, {})), (t[1] = e))
                : (e = t[1]),
              e
            );
          }
          case `work`: {
            let e;
            return (
              t[2] === Symbol.for(`react.memo_cache_sentinel`)
                ? ((e = (0, Z.jsx)(Ge, {})), (t[2] = e))
                : (e = t[2]),
              e
            );
          }
          case `codex`: {
            let e;
            return (
              t[3] === Symbol.for(`react.memo_cache_sentinel`)
                ? ((e = (0, Z.jsx)(Ke, {})), (t[3] = e))
                : (e = t[3]),
              e
            );
          }
          case `voice`: {
            let e;
            return (
              t[4] === Symbol.for(`react.memo_cache_sentinel`)
                ? ((e = (0, Z.jsx)(qe, {})), (t[4] = e))
                : (e = t[4]),
              e
            );
          }
        }
      }),
      (Ye = (e) => {
        "use forget";
        let t = (0, Ie.c)(7),
          { pageId: n } = e,
          r,
          i;
        t[0] === n
          ? ((r = t[1]), (i = t[2]))
          : ((r = (0, Z.jsx)(Ve, { pageId: n })),
            (i = (0, Z.jsx)(Je, { pageId: n })),
            (t[0] = n),
            (t[1] = r),
            (t[2] = i));
        let a;
        return (
          t[3] !== n || t[4] !== r || t[5] !== i
            ? ((a = (0, Z.jsxs)(`div`, {
                className: `pointer-events-none relative isolate size-full overflow-hidden bg-token-bg-primary`,
                "data-pro-onboarding-artwork": n,
                "data-testid": `pro-onboarding-artwork`,
                children: [r, i],
              })),
              (t[3] = n),
              (t[4] = r),
              (t[5] = i),
              (t[6] = a))
            : (a = t[6]),
          a
        );
      }),
      (Xe = {
        welcome: (0, Z.jsx)(Ye, { pageId: `welcome` }),
        intelligence: (0, Z.jsx)(Ye, { pageId: `intelligence` }),
        work: (0, Z.jsx)(Ye, { pageId: `work` }),
        codex: (0, Z.jsx)(Ye, { pageId: `codex` }),
        voice: (0, Z.jsx)(Ye, { pageId: `voice` }),
      }));
  }))();
}
var Qe, $e, et;
function tt() {
  return (tt = e(() => {
    ((Qe = c()),
      r(),
      j(),
      Ne(),
      Ze(),
      ($e = s()),
      (et = (e) => {
        "use forget";
        let t = (0, Qe.c)(37),
          {
            canStartVoice: n,
            canStartWork: r,
            codexActionLabel: a,
            Frame: o,
            isScreenAtLeastSm: s,
            direction: c,
            featurePageIds: l,
            initialPageId: u,
            open: d,
            onOpenChange: f,
            onCloseComplete: p,
            onAction: m,
            onInteraction: h,
          } = e,
          g = i(),
          _ = l ?? Ae,
          v;
        t[0] === _
          ? (v = t[1])
          : ((v = [`welcome`, ..._]), (t[0] = _), (t[1] = v));
        let ee = v,
          y;
        t[2] !== n || t[3] !== r || t[4] !== a || t[5] !== g || t[6] !== _
          ? ((y = De({
              canStartVoice: n,
              canStartWork: r,
              codexActionLabel: a,
              featurePageIds: _,
              intl: g,
              media: Xe,
            })),
            (t[2] = n),
            (t[3] = r),
            (t[4] = a),
            (t[5] = g),
            (t[6] = _),
            (t[7] = y))
          : (y = t[7]);
        let b = y,
          x;
        t[8] !== h || t[9] !== ee
          ? ((x = (e, t) => {
              let { page: n, pageIndex: r } = t,
                i = ee[r];
              i === n.id &&
                h?.({
                  action: e,
                  pageId: i,
                  pageIndex: r,
                  presentedPageIds: ee,
                });
            }),
            (t[8] = h),
            (t[9] = ee),
            (t[10] = x))
          : (x = t[10]);
        let S = x,
          C;
        t[11] === m
          ? (C = t[12])
          : ((C = (e, t) => {
              let { page: n } = t;
              Ee(n.id) && m({ action: e, pageId: n.id });
            }),
            (t[11] = m),
            (t[12] = C));
        let w = C,
          T;
        t[13] !== w || t[14] !== S || t[15] !== b.length
          ? ((T = (e) => {
              e.pageIndex === b.length - 1
                ? (w(`finish`, e), S(`completed`, e))
                : S(`continue_tapped`, e);
            }),
            (t[13] = w),
            (t[14] = S),
            (t[15] = b.length),
            (t[16] = T))
          : (T = t[16]);
        let E = T,
          D;
        t[17] === S
          ? (D = t[18])
          : ((D = (e) => S(`step_viewed`, e)), (t[17] = S), (t[18] = D));
        let O;
        t[19] === S
          ? (O = t[20])
          : ((O = (e) => S(`close_tapped`, e)), (t[19] = S), (t[20] = O));
        let k;
        t[21] !== w || t[22] !== S
          ? ((k = (e) => {
              (w(`try_feature`, e), S(`try_feature_tapped`, e));
            }),
            (t[21] = w),
            (t[22] = S),
            (t[23] = k))
          : (k = t[23]);
        let te;
        return (
          t[24] !== o ||
          t[25] !== c ||
          t[26] !== E ||
          t[27] !== u ||
          t[28] !== s ||
          t[29] !== p ||
          t[30] !== f ||
          t[31] !== d ||
          t[32] !== b ||
          t[33] !== D ||
          t[34] !== O ||
          t[35] !== k
            ? ((te = (0, $e.jsx)(ie, {
                Frame: o,
                isScreenAtLeastSm: s,
                direction: c,
                closeButtonClassName: `sm:text-white! max-sm:bg-white/50! max-sm:text-black! max-sm:ring-1 max-sm:ring-white/55 max-sm:ring-inset max-sm:backdrop-blur-lg max-sm:hover:bg-white/70!`,
                initialPageId: u,
                open: d,
                pages: b,
                onPageShown: D,
                onOpenChange: f,
                onCloseComplete: p,
                onDismiss: O,
                onPrimaryAction: E,
                onSecondaryAction: k,
              })),
              (t[24] = o),
              (t[25] = c),
              (t[26] = E),
              (t[27] = u),
              (t[28] = s),
              (t[29] = p),
              (t[30] = f),
              (t[31] = d),
              (t[32] = b),
              (t[33] = D),
              (t[34] = O),
              (t[35] = k),
              (t[36] = te))
            : (te = t[36]),
          te
        );
      }));
  }))();
}
function nt(e) {
  let t = (0, rt.c)(9),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ isDarkMode: r, className: n, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i));
  let a = r ? `dark` : `light`,
    o = r ? `dark` : `light`,
    s = `${d.root} relative w-full overflow-hidden bg-[var(--checkout-bg-primary)] ${n ?? ``}`,
    c;
  return (
    t[4] !== i || t[5] !== a || t[6] !== o || t[7] !== s
      ? ((c = (0, it.jsx)(`div`, {
          ...i,
          "data-checkout-theme": a,
          "data-theme": o,
          className: s,
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o),
        (t[7] = s),
        (t[8] = c))
      : (c = t[8]),
    c
  );
}
var rt, it;
function at() {
  return (at = e(() => {
    ((rt = c()), u(), (it = s()));
  }))();
}
function ot(e) {
  return (0, ct.jsx)(`span`, {
    className: `text-token-theme-blue-text`,
    children: e,
  });
}
var st, ct, lt, ut, dt, ft, pt, Q;
function mt() {
  return (mt = e(() => {
    ((st = c()),
      j(),
      r(),
      (ct = s()),
      (lt = `https://cdn.openai.com/chatgpt/clients/onboarding/assets`),
      (ut = [`welcome`, `plugins`, `work`, `sites`, `voice`]),
      (dt = {
        welcome: {
          desktop: `students-2026-carousel-welcome-desktop-v1-d904b3c7ca24`,
          mobile: `students-2026-carousel-welcome-mobile-v1-004ae4c9df69`,
          mobileObjectPosition: `center 55%`,
        },
        plugins: {
          desktop: `students-2026-carousel-plugins-desktop-v1-dace8bc308c3`,
          mobile: `students-2026-carousel-plugins-mobile-v1-3b4181feb08e`,
          mobileObjectPosition: `center 65%`,
        },
        work: {
          desktop: `students-2026-carousel-work-desktop-v1-6e41f21d8c70`,
          mobile: `students-2026-carousel-work-mobile-v1-0a4845a5b016`,
          mobileObjectPosition: `center 68%`,
        },
        sites: {
          desktop: `students-2026-carousel-sites-desktop-v1-c10ba60b5a1f`,
          mobile: `students-2026-carousel-sites-mobile-v1-b4a9a8e8dcfd`,
          mobileObjectPosition: `center 82%`,
        },
        voice: {
          desktop: `students-2026-carousel-voice-desktop-v1-4b7d0f71cd4d`,
          mobile: `students-2026-carousel-voice-mobile-v1-b05d5f64d8e7`,
          mobileObjectPosition: `center 52%`,
        },
      }),
      (ft = (e) => {
        "use forget";
        let t = (0, st.c)(16),
          { pageId: n } = e,
          r = dt[n],
          i = `${lt}/${r.mobile}.webp`,
          a;
        t[0] === i
          ? (a = t[1])
          : ((a = (0, ct.jsx)(`source`, {
              media: `(max-width: 639px)`,
              srcSet: i,
            })),
            (t[0] = i),
            (t[1] = a));
        let o = n === `welcome` ? `high` : void 0,
          s = n === `welcome` ? `eager` : void 0,
          c = `${lt}/${r.desktop}.webp`,
          l;
        t[2] === r.mobileObjectPosition
          ? (l = t[3])
          : ((l = { objectPosition: r.mobileObjectPosition }),
            (t[2] = r.mobileObjectPosition),
            (t[3] = l));
        let u;
        t[4] !== o || t[5] !== s || t[6] !== c || t[7] !== l
          ? ((u = (0, ct.jsx)(`img`, {
              alt: ``,
              className: `size-full object-cover`,
              fetchPriority: o,
              loading: s,
              src: c,
              style: l,
            })),
            (t[4] = o),
            (t[5] = s),
            (t[6] = c),
            (t[7] = l),
            (t[8] = u))
          : (u = t[8]);
        let d;
        t[9] !== a || t[10] !== u
          ? ((d = (0, ct.jsxs)(`picture`, {
              className: `absolute inset-0 block size-full`,
              children: [a, u],
            })),
            (t[9] = a),
            (t[10] = u),
            (t[11] = d))
          : (d = t[11]);
        let f, p;
        t[12] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((p = (0, ct.jsx)(`div`, {
              className: `absolute inset-0 hidden bg-black/35 dark:block`,
            })),
            (f = (0, ct.jsx)(`div`, {
              className: `from-token-bg-primary absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t to-transparent`,
            })),
            (t[12] = f),
            (t[13] = p))
          : ((f = t[12]), (p = t[13]));
        let m;
        return (
          t[14] === d
            ? (m = t[15])
            : ((m = (0, ct.jsx)(`div`, {
                "aria-hidden": `true`,
                className: `bg-token-bg-primary pointer-events-none relative isolate size-full overflow-hidden`,
                children: (0, ct.jsxs)(`div`, {
                  className: `absolute inset-0 overflow-hidden`,
                  children: [d, p, f],
                }),
              })),
              (t[14] = d),
              (t[15] = m)),
          m
        );
      }),
      (pt = (e) => {
        "use forget";
        let t = (0, st.c)(113),
          {
            Frame: n,
            isScreenAtLeastSm: r,
            direction: a,
            initialPageId: o,
            open: s,
            showPluginsAction: c,
            showWorkAction: l,
            showSitesAction: u,
            showVoiceAction: d,
            onOpenChange: f,
            onCloseComplete: p,
            onAction: m,
            onInteraction: h,
          } = e,
          g = c === void 0 || c,
          _ = l === void 0 || l,
          v = u === void 0 || u,
          ee = d === void 0 || d,
          y = i(),
          b;
        t[0] === y
          ? (b = t[1])
          : ((b = y.formatMessage(Q.nextButton)), (t[0] = y), (t[1] = b));
        let x = b,
          S;
        t[2] === y
          ? (S = t[3])
          : ((S = y.formatMessage(Q.welcomeAccessibleTitle)),
            (t[2] = y),
            (t[3] = S));
        let C;
        t[4] === y
          ? (C = t[5])
          : ((C = y.formatMessage(Q.welcomeTitle, { plus: ot })),
            (t[4] = y),
            (t[5] = C));
        let w;
        t[6] === y
          ? (w = t[7])
          : ((w = y.formatMessage(Q.welcomeDescription)),
            (t[6] = y),
            (t[7] = w));
        let T;
        t[8] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((T = (0, ct.jsx)(ft, { pageId: `welcome` })), (t[8] = T))
          : (T = t[8]);
        let E;
        t[9] === y
          ? (E = t[10])
          : ((E = y.formatMessage(Q.welcomeButton)), (t[9] = y), (t[10] = E));
        let D;
        t[11] !== E || t[12] !== S || t[13] !== C || t[14] !== w
          ? ((D = {
              id: `welcome`,
              accessibleTitle: S,
              title: C,
              description: w,
              media: T,
              primaryActionLabel: E,
            }),
            (t[11] = E),
            (t[12] = S),
            (t[13] = C),
            (t[14] = w),
            (t[15] = D))
          : (D = t[15]);
        let O;
        t[16] === y
          ? (O = t[17])
          : ((O = y.formatMessage(Q.pluginsTitle)), (t[16] = y), (t[17] = O));
        let k;
        t[18] === y
          ? (k = t[19])
          : ((k = y.formatMessage(Q.pluginsTitle)), (t[18] = y), (t[19] = k));
        let te;
        t[20] === y
          ? (te = t[21])
          : ((te = y.formatMessage(Q.pluginsDescription)),
            (t[20] = y),
            (t[21] = te));
        let ne;
        t[22] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ne = (0, ct.jsx)(ft, { pageId: `plugins` })), (t[22] = ne))
          : (ne = t[22]);
        let re;
        t[23] !== y || t[24] !== g
          ? ((re = g
              ? { secondaryAction: { label: y.formatMessage(Q.pluginsButton) } }
              : {}),
            (t[23] = y),
            (t[24] = g),
            (t[25] = re))
          : (re = t[25]);
        let ae;
        t[26] !== x ||
        t[27] !== O ||
        t[28] !== k ||
        t[29] !== te ||
        t[30] !== re
          ? ((ae = {
              id: `plugins`,
              accessibleTitle: O,
              title: k,
              description: te,
              media: ne,
              primaryActionLabel: x,
              ...re,
            }),
            (t[26] = x),
            (t[27] = O),
            (t[28] = k),
            (t[29] = te),
            (t[30] = re),
            (t[31] = ae))
          : (ae = t[31]);
        let oe;
        t[32] === y
          ? (oe = t[33])
          : ((oe = y.formatMessage(Q.workTitle)), (t[32] = y), (t[33] = oe));
        let A;
        t[34] === y
          ? (A = t[35])
          : ((A = y.formatMessage(Q.workTitle)), (t[34] = y), (t[35] = A));
        let j;
        t[36] === y
          ? (j = t[37])
          : ((j = y.formatMessage(Q.workDescription)),
            (t[36] = y),
            (t[37] = j));
        let se;
        t[38] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((se = (0, ct.jsx)(ft, { pageId: `work` })), (t[38] = se))
          : (se = t[38]);
        let ce;
        t[39] !== y || t[40] !== _
          ? ((ce = _
              ? { secondaryAction: { label: y.formatMessage(Q.workButton) } }
              : {}),
            (t[39] = y),
            (t[40] = _),
            (t[41] = ce))
          : (ce = t[41]);
        let M;
        t[42] !== x ||
        t[43] !== oe ||
        t[44] !== A ||
        t[45] !== j ||
        t[46] !== ce
          ? ((M = {
              id: `work`,
              accessibleTitle: oe,
              title: A,
              description: j,
              media: se,
              primaryActionLabel: x,
              ...ce,
            }),
            (t[42] = x),
            (t[43] = oe),
            (t[44] = A),
            (t[45] = j),
            (t[46] = ce),
            (t[47] = M))
          : (M = t[47]);
        let N;
        t[48] === y
          ? (N = t[49])
          : ((N = y.formatMessage(Q.sitesTitle)), (t[48] = y), (t[49] = N));
        let le;
        t[50] === y
          ? (le = t[51])
          : ((le = y.formatMessage(Q.sitesTitle)), (t[50] = y), (t[51] = le));
        let ue;
        t[52] === y
          ? (ue = t[53])
          : ((ue = y.formatMessage(Q.sitesDescription)),
            (t[52] = y),
            (t[53] = ue));
        let P;
        t[54] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((P = (0, ct.jsx)(ft, { pageId: `sites` })), (t[54] = P))
          : (P = t[54]);
        let F;
        t[55] !== y || t[56] !== v
          ? ((F = v
              ? { secondaryAction: { label: y.formatMessage(Q.sitesButton) } }
              : {}),
            (t[55] = y),
            (t[56] = v),
            (t[57] = F))
          : (F = t[57]);
        let I;
        t[58] !== x ||
        t[59] !== N ||
        t[60] !== le ||
        t[61] !== ue ||
        t[62] !== F
          ? ((I = {
              id: `sites`,
              accessibleTitle: N,
              title: le,
              description: ue,
              media: P,
              primaryActionLabel: x,
              ...F,
            }),
            (t[58] = x),
            (t[59] = N),
            (t[60] = le),
            (t[61] = ue),
            (t[62] = F),
            (t[63] = I))
          : (I = t[63]);
        let L;
        t[64] === y
          ? (L = t[65])
          : ((L = y.formatMessage(Q.voiceTitle)), (t[64] = y), (t[65] = L));
        let R;
        t[66] === y
          ? (R = t[67])
          : ((R = y.formatMessage(Q.voiceTitle)), (t[66] = y), (t[67] = R));
        let z;
        t[68] === y
          ? (z = t[69])
          : ((z = y.formatMessage(Q.voiceDescription)),
            (t[68] = y),
            (t[69] = z));
        let B;
        t[70] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((B = (0, ct.jsx)(ft, { pageId: `voice` })), (t[70] = B))
          : (B = t[70]);
        let V;
        t[71] === y
          ? (V = t[72])
          : ((V = y.formatMessage(Q.doneButton)), (t[71] = y), (t[72] = V));
        let H;
        t[73] !== y || t[74] !== ee
          ? ((H = ee
              ? { secondaryAction: { label: y.formatMessage(Q.voiceButton) } }
              : {}),
            (t[73] = y),
            (t[74] = ee),
            (t[75] = H))
          : (H = t[75]);
        let U;
        t[76] !== L || t[77] !== R || t[78] !== z || t[79] !== V || t[80] !== H
          ? ((U = {
              id: `voice`,
              accessibleTitle: L,
              title: R,
              description: z,
              media: B,
              primaryActionLabel: V,
              ...H,
            }),
            (t[76] = L),
            (t[77] = R),
            (t[78] = z),
            (t[79] = V),
            (t[80] = H),
            (t[81] = U))
          : (U = t[81]);
        let W;
        t[82] !== D || t[83] !== ae || t[84] !== M || t[85] !== I || t[86] !== U
          ? ((W = [D, ae, M, I, U]),
            (t[82] = D),
            (t[83] = ae),
            (t[84] = M),
            (t[85] = I),
            (t[86] = U),
            (t[87] = W))
          : (W = t[87]);
        let G = W,
          K;
        t[88] === h
          ? (K = t[89])
          : ((K = function (e, t) {
              let { page: n, pageIndex: r } = t,
                i = ut[r];
              i === n.id &&
                h?.({
                  action: e,
                  pageId: i,
                  pageIndex: r,
                  presentedPageIds: ut,
                });
            }),
            (t[88] = h),
            (t[89] = K));
        let q = K,
          J;
        t[90] !== q || t[91] !== G.length
          ? ((J = function (e) {
              q(
                e.pageIndex === G.length - 1 ? `completed` : `continue_tapped`,
                e,
              );
            }),
            (t[90] = q),
            (t[91] = G.length),
            (t[92] = J))
          : (J = t[92]);
        let de = J,
          Y;
        t[93] !== q || t[94] !== m
          ? ((Y = function (e) {
              let { page: t } = e;
              switch (t.id) {
                case `plugins`:
                case `work`:
                case `sites`:
                case `voice`:
                  m(t.id);
              }
              q(`try_feature_tapped`, e);
            }),
            (t[93] = q),
            (t[94] = m),
            (t[95] = Y))
          : (Y = t[95]);
        let fe = Y,
          pe;
        t[96] === q
          ? (pe = t[97])
          : ((pe = (e) => q(`step_viewed`, e)), (t[96] = q), (t[97] = pe));
        let me;
        t[98] === q
          ? (me = t[99])
          : ((me = (e) => q(`close_tapped`, e)), (t[98] = q), (t[99] = me));
        let he;
        return (
          t[100] !== n ||
          t[101] !== a ||
          t[102] !== de ||
          t[103] !== fe ||
          t[104] !== o ||
          t[105] !== r ||
          t[106] !== p ||
          t[107] !== f ||
          t[108] !== s ||
          t[109] !== G ||
          t[110] !== pe ||
          t[111] !== me
            ? ((he = (0, ct.jsx)(ie, {
                Frame: n,
                isScreenAtLeastSm: r,
                direction: a,
                initialPageId: o,
                open: s,
                pages: G,
                onPageShown: pe,
                onOpenChange: f,
                onCloseComplete: p,
                onDismiss: me,
                onPrimaryAction: de,
                onSecondaryAction: fe,
              })),
              (t[100] = n),
              (t[101] = a),
              (t[102] = de),
              (t[103] = fe),
              (t[104] = o),
              (t[105] = r),
              (t[106] = p),
              (t[107] = f),
              (t[108] = s),
              (t[109] = G),
              (t[110] = pe),
              (t[111] = me),
              (t[112] = he))
            : (he = t[112]),
          he
        );
      }),
      (Q = l({
        welcomeTitle: {
          id: `chatgpt.students.back_to_school_2026.onboarding.welcome.discover.title`,
          defaultMessage: `Discover ChatGPT <plus>Plus</plus>`,
          description: `Celebratory headline on the first page of the onboarding carousel shown after an eligible college student activates the 2026 four-month ChatGPT Plus offer. The <plus> tag applies an accent color to the plan name Plus. Short headline.`,
        },
        welcomeAccessibleTitle: {
          id: `chatgpt.students.back_to_school_2026.onboarding.welcome.discover.accessible_title`,
          defaultMessage: `Discover ChatGPT Plus`,
          description: `Plain-text accessible title for the first page of the onboarding carousel shown after an eligible college student activates the 2026 four-month ChatGPT Plus offer. Screen readers announce this celebratory headline without the visual styling around the plan name Plus.`,
        },
        welcomeDescription: {
          id: `chatgpt.students.back_to_school_2026.onboarding.welcome.put_chatgpt_to_work.description`,
          defaultMessage: `Put ChatGPT to work to help you study, create, plan, and tackle whatever the school year has in store.`,
          description: `Welcoming body copy on the first page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. It introduces premium tools for studying, creating, and planning throughout the school year. Multiline body text.`,
        },
        welcomeButton: {
          id: `chatgpt.students.back_to_school_2026.onboarding.welcome.explore_features.primary_button.label`,
          defaultMessage: `Explore features`,
          description: `Primary button on the welcome page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. Selecting it advances to the connected-tools plugins feature page. Keep the button label short.`,
        },
        pluginsTitle: {
          id: `chatgpt.students.back_to_school_2026.onboarding.plugins.title`,
          defaultMessage: `Connect the tools you use every day`,
          description: `Headline on the plugins page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. It encourages students to connect everyday tools, including email, file storage, and calendars, to ChatGPT. Short headline.`,
        },
        pluginsDescription: {
          id: `chatgpt.students.back_to_school_2026.onboarding.plugins.description`,
          defaultMessage: `Connect your email, files, and calendar so ChatGPT can find your course materials and help you get things done.`,
          description: `Body copy on the plugins page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. It explains that connecting email, files, and calendars helps ChatGPT find school materials and assist with tasks. Multiline body text.`,
        },
        pluginsButton: {
          id: `chatgpt.students.back_to_school_2026.onboarding.plugins.secondary_button.label`,
          defaultMessage: `Install plugins`,
          description: `Secondary action on the plugins page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. Selecting it closes the carousel and opens the interface for installing plugins that connect tools such as email, files, and calendars. Short button label.`,
        },
        workTitle: {
          id: `chatgpt.students.back_to_school_2026.onboarding.work.documents_and_presentations.title`,
          defaultMessage: `Create polished docs and presentations`,
          description: `Headline on the ChatGPT Work page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. It encourages students to create polished documents and presentations with ChatGPT Work. Docs is an informal abbreviation for documents. Short headline.`,
        },
        workDescription: {
          id: `chatgpt.students.back_to_school_2026.onboarding.work.documents_and_presentations.description`,
          defaultMessage: `Upload notes, readings, and data to create presentations, build apps, and take on complex projects in ChatGPT Work.`,
          description: `Body copy on the ChatGPT Work page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. It explains that students can upload course notes, reading materials, and data to create presentations, build applications, and complete complex projects in the ChatGPT Work product. Multiline body text.`,
        },
        workButton: {
          id: `chatgpt.students.back_to_school_2026.onboarding.work.secondary_button.label`,
          defaultMessage: `Try ChatGPT Work`,
          description: `Secondary action on the ChatGPT Work page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. Selecting it closes the carousel and opens ChatGPT Work. ChatGPT Work is a product name. Short button label.`,
        },
        sitesTitle: {
          id: `chatgpt.students.back_to_school_2026.onboarding.sites.title`,
          defaultMessage: `Turn ideas into websites`,
          description: `Headline on the website-building page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. It encourages students to turn their ideas into websites using the ChatGPT Sites product. Short headline.`,
        },
        sitesDescription: {
          id: `chatgpt.students.back_to_school_2026.onboarding.sites.description`,
          defaultMessage: `Whether you’re starting a club, designing a portfolio, or launching a startup, ChatGPT Sites can build it with you in minutes.`,
          description: `Body copy on the website-building page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. It explains that the ChatGPT Sites product can quickly help build a website for a student club, a personal portfolio, or a startup. Multiline body text.`,
        },
        sitesButton: {
          id: `chatgpt.students.back_to_school_2026.onboarding.sites.secondary_button.label`,
          defaultMessage: `Build a site`,
          description: `Secondary action on the website-building page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. Selecting it closes the carousel and starts the ChatGPT Sites website-building experience. Site means a website. Short button label.`,
        },
        voiceTitle: {
          id: `chatgpt.students.back_to_school_2026.onboarding.voice.title`,
          defaultMessage: `Talk it through, hands-free`,
          description: `Headline on the voice-conversation page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. It encourages students to talk through schoolwork using hands-free ChatGPT voice conversations. Short headline.`,
        },
        voiceDescription: {
          id: `chatgpt.students.back_to_school_2026.onboarding.voice.interviews_and_presentations.description`,
          defaultMessage: `Practice for an interview, rehearse a presentation, or brainstorm ideas in a real-time voice conversation.`,
          description: `Body copy on the voice-conversation page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. It explains that students can practice interviewing, rehearse a presentation, or brainstorm by speaking aloud with ChatGPT in real time. Multiline body text.`,
        },
        voiceButton: {
          id: `chatgpt.students.back_to_school_2026.onboarding.voice.secondary_button.label`,
          defaultMessage: `Start a voice chat`,
          description: `Secondary action on the voice-conversation page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. Selecting it closes the carousel and starts a ChatGPT voice conversation. Short button label.`,
        },
        nextButton: {
          id: `chatgpt.students.back_to_school_2026.onboarding.feature.primary_button.label`,
          defaultMessage: `Next`,
          description: `Primary button on each non-final feature page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. Selecting it advances to the next student-focused Plus feature. Short button label.`,
        },
        doneButton: {
          id: `chatgpt.students.back_to_school_2026.onboarding.final.primary_button.label`,
          defaultMessage: `Done`,
          description: `Primary button on the final voice-conversation page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. Selecting it finishes the student product tour and closes the carousel without starting voice chat. Short button label.`,
        },
      })));
  }))();
}
function ht(e) {
  return (0, vt.jsx)(
    `img`,
    {
      alt: ``,
      className: `absolute start-1/2 z-10 max-w-none -translate-x-1/2 object-contain rtl:translate-x-1/2 ${e.className}`,
      src: `${yt}/assets/${e.asset}.webp`,
    },
    e.asset,
  );
}
function gt(e) {
  return (0, vt.jsx)(`span`, {
    className: `text-token-theme-blue-text`,
    children: e,
  });
}
var _t, vt, yt, bt, xt, St, Ct, $;
function wt() {
  return (wt = e(() => {
    ((_t = c()),
      j(),
      r(),
      (vt = s()),
      (yt = `https://cdn.openai.com/chatgpt/clients/onboarding`),
      (bt = [`welcome`, `work`, `files`, `images`, `voice`]),
      (xt = {
        welcome: {
          background: `welcome-plus`,
          foregrounds: [
            {
              asset: `plus`,
              className: `top-1/2 size-24 -translate-y-1/2 max-sm:size-20`,
            },
          ],
        },
        work: {
          background: `students-2026-work`,
          foregrounds: [
            {
              asset: `students-2026-work-mode`,
              className: `top-8 w-40 max-sm:top-7 max-sm:w-32`,
            },
            {
              asset: `students-2026-work-flyout`,
              className: `top-24 w-80 max-sm:top-20 max-sm:w-64`,
            },
          ],
        },
        files: {
          background: `students-2026-files`,
          foregrounds: [
            {
              asset: `students-2026-files-slides`,
              className: `top-10 w-64 max-sm:top-8 max-sm:w-56`,
            },
            {
              asset: `students-2026-files-document`,
              className: `top-28 w-64 max-sm:top-24 max-sm:w-56`,
            },
          ],
        },
        images: {
          background: `image-gen-opaque`,
          foregrounds: [
            {
              asset: `image-gen-foreground-v2`,
              className: `top-1/2 size-44 -translate-y-1/2 max-sm:size-36`,
            },
          ],
        },
        voice: {
          background: `voice-mode-opaque`,
          foregrounds: [
            {
              asset: `voice-orb`,
              className: `top-1/2 size-28 -translate-y-1/2 max-sm:size-24`,
            },
          ],
        },
      }),
      (St = (e) => {
        "use forget";
        let t = (0, _t.c)(13),
          { pageId: n } = e,
          r = xt[n],
          i = n === `welcome` ? `high` : void 0,
          a = n === `welcome` ? `eager` : void 0,
          o = `${yt}/background/${r.background}.webp`,
          s;
        t[0] !== i || t[1] !== a || t[2] !== o
          ? ((s = (0, vt.jsx)(`img`, {
              alt: ``,
              className: `absolute inset-0 size-full object-cover`,
              fetchPriority: i,
              loading: a,
              src: o,
            })),
            (t[0] = i),
            (t[1] = a),
            (t[2] = o),
            (t[3] = s))
          : (s = t[3]);
        let c, l;
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((c = (0, vt.jsx)(`div`, {
              className: `absolute inset-0 hidden bg-black/35 dark:block`,
            })),
            (l = (0, vt.jsx)(`div`, {
              className: `from-token-bg-primary absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t to-transparent`,
            })),
            (t[4] = c),
            (t[5] = l))
          : ((c = t[4]), (l = t[5]));
        let u;
        t[6] === s
          ? (u = t[7])
          : ((u = (0, vt.jsxs)(`div`, {
              className: `absolute inset-0 overflow-hidden`,
              children: [s, c, l],
            })),
            (t[6] = s),
            (t[7] = u));
        let d;
        t[8] === r.foregrounds
          ? (d = t[9])
          : ((d = r.foregrounds.map(ht)), (t[8] = r.foregrounds), (t[9] = d));
        let f;
        return (
          t[10] !== u || t[11] !== d
            ? ((f = (0, vt.jsxs)(`div`, {
                "aria-hidden": `true`,
                className: `bg-token-bg-primary pointer-events-none relative isolate size-full overflow-hidden`,
                children: [u, d],
              })),
              (t[10] = u),
              (t[11] = d),
              (t[12] = f))
            : (f = t[12]),
          f
        );
      }),
      (Ct = (e) => {
        "use forget";
        let t = (0, _t.c)(113),
          {
            Frame: n,
            isScreenAtLeastSm: r,
            direction: a,
            initialPageId: o,
            open: s,
            showWorkAction: c,
            showFilesAction: l,
            showImagesAction: u,
            showVoiceAction: d,
            onOpenChange: f,
            onCloseComplete: p,
            onAction: m,
            onInteraction: h,
          } = e,
          g = c === void 0 || c,
          _ = l === void 0 || l,
          v = u === void 0 || u,
          ee = d === void 0 || d,
          y = i(),
          b;
        t[0] === y
          ? (b = t[1])
          : ((b = y.formatMessage($.nextButton)), (t[0] = y), (t[1] = b));
        let x = b,
          S;
        t[2] === y
          ? (S = t[3])
          : ((S = y.formatMessage($.welcomeAccessibleTitle)),
            (t[2] = y),
            (t[3] = S));
        let C;
        t[4] === y
          ? (C = t[5])
          : ((C = y.formatMessage($.welcomeTitle, { plus: gt })),
            (t[4] = y),
            (t[5] = C));
        let w;
        t[6] === y
          ? (w = t[7])
          : ((w = y.formatMessage($.welcomeDescription)),
            (t[6] = y),
            (t[7] = w));
        let T;
        t[8] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((T = (0, vt.jsx)(St, { pageId: `welcome` })), (t[8] = T))
          : (T = t[8]);
        let E;
        t[9] === y
          ? (E = t[10])
          : ((E = y.formatMessage($.welcomeButton)), (t[9] = y), (t[10] = E));
        let D;
        t[11] !== E || t[12] !== S || t[13] !== C || t[14] !== w
          ? ((D = {
              id: `welcome`,
              accessibleTitle: S,
              title: C,
              description: w,
              media: T,
              primaryActionLabel: E,
            }),
            (t[11] = E),
            (t[12] = S),
            (t[13] = C),
            (t[14] = w),
            (t[15] = D))
          : (D = t[15]);
        let O;
        t[16] === y
          ? (O = t[17])
          : ((O = y.formatMessage($.workTitle)), (t[16] = y), (t[17] = O));
        let k;
        t[18] === y
          ? (k = t[19])
          : ((k = y.formatMessage($.workTitle)), (t[18] = y), (t[19] = k));
        let te;
        t[20] === y
          ? (te = t[21])
          : ((te = y.formatMessage($.workDescription)),
            (t[20] = y),
            (t[21] = te));
        let ne;
        t[22] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ne = (0, vt.jsx)(St, { pageId: `work` })), (t[22] = ne))
          : (ne = t[22]);
        let re;
        t[23] !== y || t[24] !== g
          ? ((re = g
              ? { secondaryAction: { label: y.formatMessage($.workButton) } }
              : {}),
            (t[23] = y),
            (t[24] = g),
            (t[25] = re))
          : (re = t[25]);
        let ae;
        t[26] !== x ||
        t[27] !== O ||
        t[28] !== k ||
        t[29] !== te ||
        t[30] !== re
          ? ((ae = {
              id: `work`,
              accessibleTitle: O,
              title: k,
              description: te,
              media: ne,
              primaryActionLabel: x,
              ...re,
            }),
            (t[26] = x),
            (t[27] = O),
            (t[28] = k),
            (t[29] = te),
            (t[30] = re),
            (t[31] = ae))
          : (ae = t[31]);
        let oe;
        t[32] === y
          ? (oe = t[33])
          : ((oe = y.formatMessage($.filesTitle)), (t[32] = y), (t[33] = oe));
        let A;
        t[34] === y
          ? (A = t[35])
          : ((A = y.formatMessage($.filesTitle)), (t[34] = y), (t[35] = A));
        let j;
        t[36] === y
          ? (j = t[37])
          : ((j = y.formatMessage($.filesDescription)),
            (t[36] = y),
            (t[37] = j));
        let se;
        t[38] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((se = (0, vt.jsx)(St, { pageId: `files` })), (t[38] = se))
          : (se = t[38]);
        let ce;
        t[39] !== y || t[40] !== _
          ? ((ce = _
              ? { secondaryAction: { label: y.formatMessage($.filesButton) } }
              : {}),
            (t[39] = y),
            (t[40] = _),
            (t[41] = ce))
          : (ce = t[41]);
        let M;
        t[42] !== x ||
        t[43] !== oe ||
        t[44] !== A ||
        t[45] !== j ||
        t[46] !== ce
          ? ((M = {
              id: `files`,
              accessibleTitle: oe,
              title: A,
              description: j,
              media: se,
              primaryActionLabel: x,
              ...ce,
            }),
            (t[42] = x),
            (t[43] = oe),
            (t[44] = A),
            (t[45] = j),
            (t[46] = ce),
            (t[47] = M))
          : (M = t[47]);
        let N;
        t[48] === y
          ? (N = t[49])
          : ((N = y.formatMessage($.imagesTitle)), (t[48] = y), (t[49] = N));
        let le;
        t[50] === y
          ? (le = t[51])
          : ((le = y.formatMessage($.imagesTitle)), (t[50] = y), (t[51] = le));
        let ue;
        t[52] === y
          ? (ue = t[53])
          : ((ue = y.formatMessage($.imagesDescription)),
            (t[52] = y),
            (t[53] = ue));
        let P;
        t[54] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((P = (0, vt.jsx)(St, { pageId: `images` })), (t[54] = P))
          : (P = t[54]);
        let F;
        t[55] !== y || t[56] !== v
          ? ((F = v
              ? { secondaryAction: { label: y.formatMessage($.imagesButton) } }
              : {}),
            (t[55] = y),
            (t[56] = v),
            (t[57] = F))
          : (F = t[57]);
        let I;
        t[58] !== x ||
        t[59] !== N ||
        t[60] !== le ||
        t[61] !== ue ||
        t[62] !== F
          ? ((I = {
              id: `images`,
              accessibleTitle: N,
              title: le,
              description: ue,
              media: P,
              primaryActionLabel: x,
              ...F,
            }),
            (t[58] = x),
            (t[59] = N),
            (t[60] = le),
            (t[61] = ue),
            (t[62] = F),
            (t[63] = I))
          : (I = t[63]);
        let L;
        t[64] === y
          ? (L = t[65])
          : ((L = y.formatMessage($.voiceTitle)), (t[64] = y), (t[65] = L));
        let R;
        t[66] === y
          ? (R = t[67])
          : ((R = y.formatMessage($.voiceTitle)), (t[66] = y), (t[67] = R));
        let z;
        t[68] === y
          ? (z = t[69])
          : ((z = y.formatMessage($.voiceDescription)),
            (t[68] = y),
            (t[69] = z));
        let B;
        t[70] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((B = (0, vt.jsx)(St, { pageId: `voice` })), (t[70] = B))
          : (B = t[70]);
        let V;
        t[71] === y
          ? (V = t[72])
          : ((V = y.formatMessage($.doneButton)), (t[71] = y), (t[72] = V));
        let H;
        t[73] !== y || t[74] !== ee
          ? ((H = ee
              ? { secondaryAction: { label: y.formatMessage($.voiceButton) } }
              : {}),
            (t[73] = y),
            (t[74] = ee),
            (t[75] = H))
          : (H = t[75]);
        let U;
        t[76] !== L || t[77] !== R || t[78] !== z || t[79] !== V || t[80] !== H
          ? ((U = {
              id: `voice`,
              accessibleTitle: L,
              title: R,
              description: z,
              media: B,
              primaryActionLabel: V,
              ...H,
            }),
            (t[76] = L),
            (t[77] = R),
            (t[78] = z),
            (t[79] = V),
            (t[80] = H),
            (t[81] = U))
          : (U = t[81]);
        let W;
        t[82] !== D || t[83] !== ae || t[84] !== M || t[85] !== I || t[86] !== U
          ? ((W = [D, ae, M, I, U]),
            (t[82] = D),
            (t[83] = ae),
            (t[84] = M),
            (t[85] = I),
            (t[86] = U),
            (t[87] = W))
          : (W = t[87]);
        let G = W,
          K;
        t[88] === h
          ? (K = t[89])
          : ((K = function (e, t) {
              let { page: n, pageIndex: r } = t,
                i = bt[r];
              i === n.id &&
                h?.({
                  action: e,
                  pageId: i,
                  pageIndex: r,
                  presentedPageIds: bt,
                });
            }),
            (t[88] = h),
            (t[89] = K));
        let q = K,
          J;
        t[90] !== q || t[91] !== G.length
          ? ((J = function (e) {
              q(
                e.pageIndex === G.length - 1 ? `completed` : `continue_tapped`,
                e,
              );
            }),
            (t[90] = q),
            (t[91] = G.length),
            (t[92] = J))
          : (J = t[92]);
        let de = J,
          Y;
        t[93] !== q || t[94] !== m
          ? ((Y = function (e) {
              let { page: t } = e;
              switch (t.id) {
                case `work`:
                case `files`:
                case `images`:
                case `voice`:
                  m(t.id);
              }
              q(`try_feature_tapped`, e);
            }),
            (t[93] = q),
            (t[94] = m),
            (t[95] = Y))
          : (Y = t[95]);
        let fe = Y,
          pe;
        t[96] === q
          ? (pe = t[97])
          : ((pe = (e) => q(`step_viewed`, e)), (t[96] = q), (t[97] = pe));
        let me;
        t[98] === q
          ? (me = t[99])
          : ((me = (e) => q(`close_tapped`, e)), (t[98] = q), (t[99] = me));
        let he;
        return (
          t[100] !== n ||
          t[101] !== a ||
          t[102] !== de ||
          t[103] !== fe ||
          t[104] !== o ||
          t[105] !== r ||
          t[106] !== p ||
          t[107] !== f ||
          t[108] !== s ||
          t[109] !== G ||
          t[110] !== pe ||
          t[111] !== me
            ? ((he = (0, vt.jsx)(ie, {
                Frame: n,
                isScreenAtLeastSm: r,
                direction: a,
                initialPageId: o,
                open: s,
                pages: G,
                onPageShown: pe,
                onOpenChange: f,
                onCloseComplete: p,
                onDismiss: me,
                onPrimaryAction: de,
                onSecondaryAction: fe,
              })),
              (t[100] = n),
              (t[101] = a),
              (t[102] = de),
              (t[103] = fe),
              (t[104] = o),
              (t[105] = r),
              (t[106] = p),
              (t[107] = f),
              (t[108] = s),
              (t[109] = G),
              (t[110] = pe),
              (t[111] = me),
              (t[112] = he))
            : (he = t[112]),
          he
        );
      }),
      ($ = l({
        welcomeTitle: {
          id: `chatgpt.students.back_to_school_2026.onboarding.welcome.title`,
          defaultMessage: `Explore ChatGPT <plus>Plus</plus>`,
          description: `Celebratory headline on the first page of the onboarding carousel shown after an eligible college student activates the 2026 four-month ChatGPT Plus offer. The <plus> tag applies an accent color to the plan name Plus. Short headline.`,
        },
        welcomeAccessibleTitle: {
          id: `chatgpt.students.back_to_school_2026.onboarding.welcome.accessible_title`,
          defaultMessage: `Explore ChatGPT Plus`,
          description: `Plain-text accessible title for the first page of the onboarding carousel shown after an eligible college student activates the 2026 four-month ChatGPT Plus offer. Screen readers announce this celebratory headline without the visual styling around the plan name Plus.`,
        },
        welcomeDescription: {
          id: `chatgpt.students.back_to_school_2026.onboarding.welcome.description`,
          defaultMessage: `Find premium tools to help you study, create, plan, and tackle whatever the school year has in store.`,
          description: `Welcoming body copy on the first page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. It introduces premium tools for studying, creating, and planning throughout the school year. Multiline body text.`,
        },
        welcomeButton: {
          id: `chatgpt.students.back_to_school_2026.onboarding.welcome.primary_button.label`,
          defaultMessage: `Take a look`,
          description: `Primary button on the welcome page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. Selecting it advances to the ChatGPT Work feature page. Short button label.`,
        },
        workTitle: {
          id: `chatgpt.students.back_to_school_2026.onboarding.work.title`,
          defaultMessage: `Take on your toughest assignments`,
          description: `Headline on the ChatGPT Work page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. It encourages students to tackle challenging school assignments with ChatGPT Work. Short headline.`,
        },
        workDescription: {
          id: `chatgpt.students.back_to_school_2026.onboarding.work.description`,
          defaultMessage: `Draft presentations, build apps and sites, compile research, and handle multi-step tasks in ChatGPT Work.`,
          description: `Body copy on the ChatGPT Work page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. It lists student tasks supported by the ChatGPT Work product, including presentations, apps, websites, research, and multi-step work. Multiline body text.`,
        },
        workButton: {
          id: `chatgpt.students.back_to_school_2026.onboarding.work.secondary_button.label`,
          defaultMessage: `Try ChatGPT Work`,
          description: `Secondary action on the ChatGPT Work page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. Selecting it closes the carousel and opens ChatGPT Work. ChatGPT Work is a product name. Short button label.`,
        },
        filesTitle: {
          id: `chatgpt.students.back_to_school_2026.onboarding.files.title`,
          defaultMessage: `Add files to study smarter`,
          description: `Headline on the file-upload page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. It encourages students to add their own course files to study more effectively. Short headline.`,
        },
        filesDescription: {
          id: `chatgpt.students.back_to_school_2026.onboarding.files.description`,
          defaultMessage: `Upload lecture slides, readings, and notes to summarize key ideas, find answers, and create study guides.`,
          description: `Body copy on the file-upload page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. It explains that lecture slides, readings, and notes can be uploaded to summarize material, answer questions, and create study guides. Multiline body text.`,
        },
        filesButton: {
          id: `chatgpt.students.back_to_school_2026.onboarding.files.secondary_button.label`,
          defaultMessage: `Add files`,
          description: `Secondary action on the file-upload page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. Selecting it closes the carousel and opens the file picker for uploading study materials. Short button label.`,
        },
        imagesTitle: {
          id: `chatgpt.students.back_to_school_2026.onboarding.images.title`,
          defaultMessage: `Create polished visuals`,
          description: `Headline on the image-generation page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. It introduces creating polished visual materials for school or extracurricular projects. Short headline.`,
        },
        imagesDescription: {
          id: `chatgpt.students.back_to_school_2026.onboarding.images.description`,
          defaultMessage: `Design diagrams, charts, and illustrations for your next presentation, club flyer, or side project.`,
          description: `Body copy on the image-generation page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. It describes generating diagrams, charts, and illustrations for presentations, student-club flyers, or side projects. Multiline body text.`,
        },
        imagesButton: {
          id: `chatgpt.students.back_to_school_2026.onboarding.images.secondary_button.label`,
          defaultMessage: `Create images`,
          description: `Secondary action on the image-generation page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. Selecting it closes the carousel and opens ChatGPT image generation. Short button label.`,
        },
        voiceTitle: {
          id: `chatgpt.students.back_to_school_2026.onboarding.voice.title`,
          defaultMessage: `Talk it through, hands-free`,
          description: `Headline on the voice-conversation page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. It encourages students to talk through schoolwork using hands-free ChatGPT voice conversations. Short headline.`,
        },
        voiceDescription: {
          id: `chatgpt.students.back_to_school_2026.onboarding.voice.description`,
          defaultMessage: `Show ChatGPT a diagram, lab setup, textbook page, or something you’re working on and discuss it in real time.`,
          description: `Body copy on the voice-conversation page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. It explains that students can show ChatGPT school materials or a project and discuss them aloud in real time. Multiline body text.`,
        },
        voiceButton: {
          id: `chatgpt.students.back_to_school_2026.onboarding.voice.secondary_button.label`,
          defaultMessage: `Start a voice chat`,
          description: `Secondary action on the voice-conversation page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. Selecting it closes the carousel and starts a ChatGPT voice conversation. Short button label.`,
        },
        nextButton: {
          id: `chatgpt.students.back_to_school_2026.onboarding.feature.primary_button.label`,
          defaultMessage: `Next`,
          description: `Primary button on each non-final feature page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. Selecting it advances to the next student-focused Plus feature. Short button label.`,
        },
        doneButton: {
          id: `chatgpt.students.back_to_school_2026.onboarding.final.primary_button.label`,
          defaultMessage: `Done`,
          description: `Primary button on the final voice-conversation page of the onboarding carousel shown after a college student activates the 2026 four-month ChatGPT Plus offer. Selecting it finishes the student product tour and closes the carousel without starting voice chat. Short button label.`,
        },
      })));
  }))();
}
function Tt(e) {
  return e.isPaidPlus;
}
function Et(e) {
  return `${Mt}/${e.accountUserId}/${e.id}`;
}
function Dt(e) {
  if (
    typeof window > `u` ||
    e == null ||
    !Tt(e) ||
    !e.id ||
    !e.accountUserId ||
    e.discount?.promo_campaign_id !== `students-2026-four-month-free`
  )
    return !1;
  let t = e.discount?.discount_expires_at;
  if (t != null && !(Date.parse(t) > Date.now())) return !1;
  try {
    return window.localStorage.getItem(Et(e)) !== `true`;
  } catch {
    return !1;
  }
}
function Ot(e) {
  if (!(typeof window > `u` || !Tt(e) || !e.id || !e.accountUserId))
    try {
      window.localStorage.setItem(Et(e), `true`);
    } catch {
      return;
    }
}
function kt(e) {
  if (typeof window > `u` || !Tt(e) || !e.id || !e.accountUserId) return !1;
  try {
    return (
      window.sessionStorage.setItem(
        jt,
        JSON.stringify({
          accountId: e.id,
          accountUserId: e.accountUserId,
          createdAtMs: Date.now(),
        }),
      ),
      !0
    );
  } catch {
    return !1;
  }
}
function At(e) {
  if (typeof window > `u`) return !1;
  try {
    let t = window.sessionStorage.getItem(jt);
    if ((window.sessionStorage.removeItem(jt), t == null || !Tt(e))) return !1;
    let n = JSON.parse(t);
    if (
      typeof n != `object` ||
      !n ||
      !(`accountId` in n) ||
      !(`accountUserId` in n) ||
      !(`createdAtMs` in n) ||
      n.accountId !== e.id ||
      n.accountUserId !== e.accountUserId ||
      typeof n.createdAtMs != `number`
    )
      return !1;
    let r = Date.now() - n.createdAtMs;
    return Number.isFinite(r) && r >= 0 && r <= Nt;
  } catch {
    return !1;
  }
}
var jt, Mt, Nt;
function Pt() {
  return (Pt = e(() => {
    ((jt = `oai/apps/students2026/pendingOnboarding.v1`),
      (Mt = `oai/apps/students2026/onboardingShown.v1`),
      (Nt = 18e5));
  }))();
}
function Ft() {
  return (Ft = e(() => {
    (c(), o(), ye(), s());
  }))();
}
function It() {
  return (It = e(() => {
    (Te(), tt(), I(), Ne(), ye(), Ze(), at(), mt(), wt(), Pt(), Ft());
  }))();
}
export {
  Ne as _,
  Ot as a,
  wt as c,
  nt as d,
  at as f,
  je as g,
  Ae as h,
  Pt as i,
  pt as l,
  tt as m,
  Dt as n,
  kt as o,
  et as p,
  At as r,
  Ct as s,
  It as t,
  mt as u,
  we as v,
  Te as y,
};
//# sourceMappingURL=subscription-onboarding-84678c4c34c0.js.map
