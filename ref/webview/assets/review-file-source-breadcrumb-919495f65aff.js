import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $k as n,
  $p as r,
  AJt as i,
  B7t as a,
  Bht as o,
  D$ as s,
  Din as c,
  EJt as l,
  Ev as u,
  FE as d,
  Fh as f,
  Gjt as p,
  Hcn as m,
  IE as h,
  Ix as g,
  Jp as _,
  L7t as v,
  LE as y,
  Lx as b,
  ME as x,
  Nin as S,
  Oin as C,
  Ott as w,
  P$ as T,
  PE as E,
  Ph as D,
  QMt as O,
  QT as k,
  RC as A,
  RE as j,
  Rin as M,
  Ucn as N,
  Wjt as P,
  XT as F,
  Yp as ee,
  _4t as I,
  _7t as te,
  _E as L,
  aC as ne,
  aS as re,
  cC as ie,
  cE as ae,
  cfn as R,
  eA as oe,
  eln as z,
  em as se,
  f7t as B,
  g7t as ce,
  iC as V,
  k7t as le,
  kJt as ue,
  ktt as de,
  l0t as H,
  lE as U,
  m0 as fe,
  m7t as pe,
  mE as me,
  nS as he,
  ny as ge,
  oS as _e,
  p0 as ve,
  pC as ye,
  qp as be,
  rS as xe,
  sfn as W,
  tS as Se,
  tm as Ce,
  tx as we,
  vYt as Te,
  y7t as G,
  zC as Ee,
} from "./app-shared-122c56612a72.js";
import {
  Ir as De,
  KAn as Oe,
  Llt as ke,
  RCn as Ae,
  Xlt as je,
  aut as Me,
  cct as Ne,
  dct as Pe,
  fct as Fe,
  lct as Ie,
  qAn as Le,
  qlt as Re,
  vut as ze,
  zlt as Be,
  zr as Ve,
} from "./app-initial-69cd8dbddec5.js";
import { $s as He, Qs as Ue } from "./app-primary-1a9a7a89414a.js";
import {
  r as We,
  t as Ge,
} from "./workspace-directory-entries-query-61cd589fb547.js";
import { n as Ke } from "./gate-c0654fbd7860.js";
import { n as qe, t as Je } from "./base-file-tree-596f105cb90d.js";
import {
  n as Ye,
  t as Xe,
} from "./workspace-file-context-menu-trigger-683ec5f8507c.js";
function Ze(e, t) {
  let n = e.trim();
  if (!et.test(n)) return null;
  let r = Number(n);
  return !Number.isSafeInteger(r) || r === 0 ? null : t == null ? r : Qe(r, t);
}
function Qe(e, t) {
  let n = Math.max(1, t),
    r = e < 0 ? n + 1 + e : e;
  return Math.min(Math.max(1, r), n);
}
function $e(e) {
  return e === `` ? 1 : e.split(/\r\n|\r|\n/).length;
}
var et;
function tt() {
  return (tt = e(() => {
    et = /^-?\d+$/;
  }))();
}
function nt(e) {
  let t = (0, st.c)(117),
    {
      alignWithPaddedPierreFile: n,
      appearance: r,
      getKeyboardOwner: i,
      getLineCount: a,
      inputRef: o,
      onCancelPreview: c,
      onGoToLine: l,
      onOpen: u,
      onPreviewLine: d,
      pierreThemeKey: f,
      restoreFocus: p,
    } = e,
    h = n !== void 0 && n,
    g = pe(s),
    _ = M(),
    v = (0, K.useRef)(null),
    y = o ?? v,
    b = (0, K.useRef)(!1),
    x = (0, K.useRef)(!1),
    C = (0, K.useRef)(!1),
    w = (0, K.useRef)(null),
    T = (0, K.useRef)(c),
    E = (0, K.useRef)(0),
    D = (0, K.useRef)(null),
    O = (0, K.useId)(),
    k = (0, K.useId)(),
    A = (0, K.useId)(),
    [j, N] = (0, K.useState)(!1),
    [P, F] = (0, K.useState)(!1),
    [I, te] = (0, K.useState)(ct),
    [L, ne] = (0, K.useState)(``),
    re;
  t[0] !== a || t[1] !== j
    ? ((re = j ? a() : null), (t[0] = a), (t[1] = j), (t[2] = re))
    : (re = t[2]);
  let ie = re,
    ae;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = () => {
        let e = rt(D.current);
        return (
          e != null &&
          (te((t) =>
            t.background === e.background &&
            t.foreground === e.foreground &&
            t.modified === e.modified
              ? t
              : e,
          ),
          !0)
        );
      }),
      (t[3] = ae))
    : (ae = t[3]);
  let R = ae,
    oe;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((oe = () => {
        ((E.current += 1), (C.current = !1));
      }),
      (t[4] = oe))
    : (oe = t[4]);
  let z = oe,
    se,
    B;
  (t[5] === c
    ? ((se = t[6]), (B = t[7]))
    : ((se = () => {
        T.current = c;
      }),
      (B = [c]),
      (t[5] = c),
      (t[6] = se),
      (t[7] = B)),
    (0, K.useEffect)(se, B));
  let ce;
  t[8] !== c || t[9] !== p
    ? ((ce = (e, t) => {
        let n = t === void 0 || t;
        b.current ||
          ((b.current = !0),
          (x.current = !1),
          z(),
          N(!1),
          n && c?.(),
          e && p());
      }),
      (t[8] = c),
      (t[9] = p),
      (t[10] = ce))
    : (ce = t[10]);
  let V = ce,
    le,
    ue;
  (t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((le = () => () => {
        (J === w.current && (J = null),
          (w.current = null),
          x.current && (z(), T.current?.()));
      }),
      (ue = [z]),
      (t[11] = le),
      (t[12] = ue))
    : ((le = t[11]), (ue = t[12])),
    (0, K.useEffect)(le, ue));
  let de;
  t[13] !== V || t[14] !== a || t[15] !== l || t[16] !== L
    ? ((de = () => {
        let e = Ze(L, a());
        if (e == null) {
          F(!0);
          return;
        }
        (l(e), V(!0, !1));
      }),
      (t[13] = V),
      (t[14] = a),
      (t[15] = l),
      (t[16] = L),
      (t[17] = de))
    : (de = t[17]);
  let H = de,
    U;
  if (t[18] !== a || t[19] !== y || t[20] !== d) {
    U = (t, r, i) => {
      let o = a();
      if (o == null) return;
      let s = Ze(t, o);
      if (s == null || d == null) return;
      let c = E.current + 1;
      ((E.current = c), (C.current = !0), d(s), n(r, i), e(r, i, c));
    };
    let e = (t, r, i, a) => {
        let o = a === void 0 ? 0 : a;
        window.requestAnimationFrame(() => {
          if (E.current === i) {
            if ((n(t, r), o < 4)) {
              e(t, r, i, o + 1);
              return;
            }
            C.current = !1;
          }
        });
      },
      n = (e, t) => {
        let n = y.current;
        n != null &&
          document.activeElement !== n &&
          (n.focus({ preventScroll: !0 }),
          e != null && t != null && n.setSelectionRange(e, t));
      };
    ((t[18] = a), (t[19] = y), (t[20] = d), (t[21] = U));
  } else U = t[21];
  let fe, me;
  (t[22] === i
    ? ((fe = t[23]), (me = t[24]))
    : ((fe = () => {
        let e = i();
        if (e == null) return;
        w.current = e;
        let t = () => {
          J = e;
        };
        return (
          e.addEventListener(`focusin`, t),
          () => {
            e.removeEventListener(`focusin`, t);
          }
        );
      }),
      (me = [i]),
      (t[22] = i),
      (t[23] = fe),
      (t[24] = me)),
    (0, K.useEffect)(fe, me));
  let he, ge;
  (t[25] !== V || t[26] !== j
    ? ((he = () => {
        if (!j) return;
        let e = (e) => {
          let t = D.current;
          t != null &&
            e.target instanceof Node &&
            !t.contains(e.target) &&
            V(!1, !1);
        };
        return (
          document.addEventListener(`pointerdown`, e, !0),
          () => {
            document.removeEventListener(`pointerdown`, e, !0);
          }
        );
      }),
      (ge = [V, j]),
      (t[25] = V),
      (t[26] = j),
      (t[27] = he),
      (t[28] = ge))
    : ((he = t[27]), (ge = t[28])),
    (0, K.useEffect)(he, ge));
  let _e, ve;
  (t[29] !== r || t[30] !== j
    ? ((_e = () => {
        j && r === `pierre` && R();
      }),
      (ve = [r, j, R]),
      (t[29] = r),
      (t[30] = j),
      (t[31] = _e),
      (t[32] = ve))
    : ((_e = t[31]), (ve = t[32])),
    (0, K.useLayoutEffect)(_e, ve));
  let ye, xe;
  (t[33] !== r || t[34] !== j || t[35] !== f
    ? ((ye = () => {
        if (!j || r !== `pierre` || f == null) return;
        let e = D.current?.parentElement?.parentElement;
        if (e == null) return;
        let t = [],
          n = null,
          i = null,
          a = () => {
            let n = e.querySelector(`diffs-container`);
            if (n == null) return !1;
            if (n === i) return !0;
            for (let e of t) e.disconnect();
            ((t.length = 0), (i = n), R());
            let r = new MutationObserver(R);
            (r.observe(n, {
              attributes: !0,
              attributeFilter: [`data-theme`, `style`],
            }),
              t.push(r));
            for (let r = n.parentElement; r != null; r = r.parentElement) {
              let i = new MutationObserver(() => {
                e.querySelector(`diffs-container`) !== n && o();
              });
              if ((i.observe(r, { childList: !0 }), t.push(i), r === e)) break;
            }
            let a = n.shadowRoot;
            if (a == null) return !0;
            let s = null,
              c = null,
              l = () => {
                let e = a.querySelector(`style[data-theme-css]`);
                e !== s &&
                  (c?.disconnect(),
                  (s = e),
                  e != null &&
                    ((c = new MutationObserver(R)),
                    c.observe(e, {
                      characterData: !0,
                      childList: !0,
                      subtree: !0,
                    }),
                    t.push(c)),
                  R());
              },
              u = new MutationObserver(l);
            return (u.observe(a, { childList: !0 }), t.push(u), l(), !0);
          },
          o = () => {
            if (a()) {
              (n?.disconnect(), (n = null));
              return;
            }
            n ??
              ((n = new MutationObserver(o)),
              n.observe(e, { childList: !0, subtree: !0 }));
          };
        return (
          o(),
          () => {
            n?.disconnect();
            for (let e of t) e.disconnect();
          }
        );
      }),
      (xe = [r, j, f, R]),
      (t[33] = r),
      (t[34] = j),
      (t[35] = f),
      (t[36] = ye),
      (t[37] = xe))
    : ((ye = t[36]), (xe = t[37])),
    (0, K.useEffect)(ye, xe));
  let W;
  t[38] !== y || t[39] !== j || t[40] !== u || t[41] !== g
    ? ((W = () => {
        if (g.get(je) === `browser`) {
          let e = g.get(Re);
          (e != null && Ce({ ...e, command: { type: `close-find` } }, He),
            ze(g, ke));
        }
        if ((Be(g), j)) {
          (y.current?.focus(), y.current?.select());
          return;
        }
        (F(!1), ne(``), (b.current = !1), (x.current = !0), u?.(), N(!0));
      }),
      (t[38] = y),
      (t[39] = j),
      (t[40] = u),
      (t[41] = g),
      (t[42] = W))
    : (W = t[42]);
  let Se;
  if (
    (t[43] === i
      ? (Se = t[44])
      : ((Se = {
          isActive: (e) => ot(e?.originPanel, i(), D.current),
          keyboardHandler: (e) => {
            if (!at(e, i(), D.current)) return !1;
          },
        }),
        (t[43] = i),
        (t[44] = Se)),
    Le(`goToLine`, W, Se),
    !j)
  )
    return null;
  let we;
  t[45] !== I.background || t[46] !== I.foreground || t[47] !== I.modified
    ? ((we = {
        "--go-to-line-bg": I.background,
        "--go-to-line-fg": I.foreground,
        "--go-to-line-modified-base": I.modified,
      }),
      (t[45] = I.background),
      (t[46] = I.foreground),
      (t[47] = I.modified),
      (t[48] = we))
    : (we = t[48]);
  let Te = we,
    G = r === `pierre`,
    Ee;
  t[49] === _
    ? (Ee = t[50])
    : ((Ee = _.formatMessage({
        id: `codex.goToLine.close`,
        defaultMessage: `Close go to line`,
        description: `Button label to close the go to line input`,
      })),
      (t[49] = _),
      (t[50] = Ee));
  let De = Ee,
    Oe;
  t[51] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Oe = (0, q.jsx)(S, {
        id: `codex.goToLine.label`,
        defaultMessage: `Go to line`,
        description: `Accessible label for the go to line input`,
      })),
      (t[51] = Oe))
    : (Oe = t[51]);
  let Ae;
  t[52] === O
    ? (Ae = t[53])
    : ((Ae = (0, q.jsx)(`label`, {
        className: `sr-only`,
        htmlFor: O,
        children: Oe,
      })),
      (t[52] = O),
      (t[53] = Ae));
  let Me = ie == null ? void 0 : k,
    Ne = P ? A : void 0,
    Pe = P || void 0,
    Fe;
  t[54] !== _ || t[55] !== G
    ? ((Fe = G
        ? _.formatMessage({
            id: `codex.goToLine.fieldLabel`,
            defaultMessage: `Line`,
            description: `Visual label shown before the go to line input`,
          })
        : void 0),
      (t[54] = _),
      (t[55] = G),
      (t[56] = Fe))
    : (Fe = t[56]);
  let Ie = G
      ? `h-7 w-full min-w-0 grow rounded-[6px] border border-[color-mix(in_lab,var(--go-to-line-fg)_12%,var(--go-to-line-bg))] bg-[var(--go-to-line-bg)] px-[6px] py-px text-[13px] leading-6 text-[var(--go-to-line-fg)] outline-none placeholder:text-tertiary selection:bg-[color-mix(in_lab,var(--go-to-line-fg)_8%,var(--go-to-line-bg))] focus-visible:outline-2 focus-visible:outline-[var(--go-to-line-modified-base)] focus-visible:outline-solid`
      : `h-6 w-24 min-w-0 bg-transparent text-base leading-6 text-default outline-none focus:!outline-none`,
    Ve = P ? (G ? `border-text-danger text-danger` : `text-danger`) : null,
    Ue;
  t[57] !== Ie || t[58] !== Ve
    ? ((Ue = m(Ie, Ve)), (t[57] = Ie), (t[58] = Ve), (t[59] = Ue))
    : (Ue = t[59]);
  let We;
  t[60] === U
    ? (We = t[61])
    : ((We = (e) => {
        let t = e.target.value;
        (ne(t), F(!1), U(t, e.target.selectionStart, e.target.selectionEnd));
      }),
      (t[60] = U),
      (t[61] = We));
  let Ge;
  t[62] === i
    ? (Ge = t[63])
    : ((Ge = () => {
        let e = i();
        e != null && (J = e);
      }),
      (t[62] = i),
      (t[63] = Ge));
  let Ke;
  t[64] === H
    ? (Ke = t[65])
    : ((Ke = (e) => {
        if (e.key === `Tab`) {
          z();
          return;
        }
        e.key === `Enter` && (e.preventDefault(), H());
      }),
      (t[64] = H),
      (t[65] = Ke));
  let qe;
  t[66] !== O ||
  t[67] !== y ||
  t[68] !== Me ||
  t[69] !== Ne ||
  t[70] !== Pe ||
  t[71] !== Fe ||
  t[72] !== Ue ||
  t[73] !== We ||
  t[74] !== Ge ||
  t[75] !== Ke ||
  t[76] !== L
    ? ((qe = (0, q.jsx)(`input`, {
        id: O,
        ref: y,
        type: `text`,
        inputMode: `numeric`,
        autoComplete: `off`,
        autoFocus: !0,
        "aria-describedby": Me,
        "aria-errormessage": Ne,
        "aria-invalid": Pe,
        placeholder: Fe,
        className: Ue,
        value: L,
        onChange: We,
        onFocus: Ge,
        onKeyDown: Ke,
      })),
      (t[66] = O),
      (t[67] = y),
      (t[68] = Me),
      (t[69] = Ne),
      (t[70] = Pe),
      (t[71] = Fe),
      (t[72] = Ue),
      (t[73] = We),
      (t[74] = Ge),
      (t[75] = Ke),
      (t[76] = L),
      (t[77] = qe))
    : (qe = t[77]);
  let Je;
  t[78] !== Ae || t[79] !== qe
    ? ((Je = (0, q.jsxs)(q.Fragment, { children: [Ae, qe] })),
      (t[78] = Ae),
      (t[79] = qe),
      (t[80] = Je))
    : (Je = t[80]);
  let Ye = Je,
    Xe;
  t[81] !== G || t[82] !== ie || t[83] !== k || t[84] !== L
    ? ((Xe =
        ie == null
          ? null
          : (0, q.jsx)(`span`, {
              id: k,
              className: m(
                G
                  ? `flex min-w-[50px] shrink-0 items-center text-[12px] leading-5 font-medium whitespace-nowrap`
                  : `col-[2/3] row-[1] flex h-[44px] items-center px-2 text-base leading-6 text-codex-description`,
                G &&
                  (L.trim().length === 0
                    ? `text-[color-mix(in_lab,var(--go-to-line-fg)_35%,var(--go-to-line-bg))]`
                    : `text-[color-mix(in_lab,var(--go-to-line-fg)_50%,var(--go-to-line-bg))]`),
              ),
              children: (0, q.jsx)(S, {
                id: `codex.goToLine.range`,
                defaultMessage: `1–{lineCount}`,
                description: `Current valid line range shown in the go to line input`,
                values: { lineCount: ie },
              }),
            })),
      (t[81] = G),
      (t[82] = ie),
      (t[83] = k),
      (t[84] = L),
      (t[85] = Xe))
    : (Xe = t[85]);
  let Qe = Xe,
    $e;
  t[86] === Symbol.for(`react.memo_cache_sentinel`)
    ? (($e = (0, q.jsx)(S, {
        id: `codex.goToLine.error`,
        defaultMessage: `Enter a valid whole line number`,
        description: `Accessible error for an invalid go to line value`,
      })),
      (t[86] = $e))
    : ($e = t[86]);
  let et;
  t[87] === A
    ? (et = t[88])
    : ((et = (0, q.jsx)(`span`, { id: A, className: `sr-only`, children: $e })),
      (t[87] = A),
      (t[88] = et));
  let tt = et,
    nt;
  t[89] !== h || t[90] !== G
    ? ((nt = m(
        `pointer-events-none sticky z-[55] flex justify-end`,
        G ? [`top-4 h-0 w-full`, h ? `pe-8` : `pe-4`] : `top-3 mb-[-44px] pe-3`,
      )),
      (t[89] = h),
      (t[90] = G),
      (t[91] = nt))
    : (nt = t[91]);
  let lt =
      G && `relative max-w-full font-sans text-[14px] leading-5 font-normal`,
    ut;
  t[92] === lt
    ? (ut = t[93])
    : ((ut = m(`pointer-events-auto`, lt)), (t[92] = lt), (t[93] = ut));
  let dt = G ? Te : void 0,
    ft;
  t[94] === V
    ? (ft = t[95])
    : ((ft = (e) => {
        let t = e.currentTarget;
        C.current ||
          (e.relatedTarget instanceof Node && t.contains(e.relatedTarget)) ||
          window.requestAnimationFrame(() => {
            if (C.current) return;
            let e = document.activeElement;
            (e instanceof Node && t.contains(e)) || V(!1, !1);
          });
      }),
      (t[94] = V),
      (t[95] = ft));
  let Y;
  t[96] === H
    ? (Y = t[97])
    : ((Y = (e) => {
        (e.preventDefault(), H());
      }),
      (t[96] = H),
      (t[97] = Y));
  let pt;
  t[98] === V
    ? (pt = t[99])
    : ((pt = (e) => {
        e.key === `Escape` && (e.preventDefault(), V(!0));
      }),
      (t[98] = V),
      (t[99] = pt));
  let mt;
  t[100] !== V ||
  t[101] !== De ||
  t[102] !== G ||
  t[103] !== tt ||
  t[104] !== Ye ||
  t[105] !== Qe
    ? ((mt = G
        ? (0, q.jsxs)(q.Fragment, {
            children: [
              (0, q.jsxs)(`div`, {
                className: `relative flex w-fit max-w-full min-w-0 items-center gap-[6px] rounded-[9px] border border-[color-mix(in_lab,var(--go-to-line-fg)_20%,transparent)] bg-[color-mix(in_lab,var(--go-to-line-fg)_4%,var(--go-to-line-bg))] p-1 shadow-[inset_0_0_0_1px_var(--go-to-line-bg),0_4px_8px_rgba(0,0,0,0.075),0_6px_18px_rgba(0,0,0,0.075)]`,
                children: [
                  (0, q.jsx)(`div`, {
                    className: `flex w-[200px] min-w-0 items-center`,
                    children: Ye,
                  }),
                  Qe,
                  tt,
                ],
              }),
              (0, q.jsx)(`button`, {
                type: `button`,
                "aria-label": De,
                className: `absolute end-0 top-0 flex size-5 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[50%] border-0 bg-[color-mix(in_lab,var(--go-to-line-fg)_50%,var(--go-to-line-bg))] p-0 text-[color-mix(in_lab,var(--go-to-line-fg)_4%,var(--go-to-line-bg))] transition-colors outline-none hover:bg-[var(--go-to-line-fg)] focus-visible:outline-2 focus-visible:outline-[var(--go-to-line-modified-base)] focus-visible:outline-solid rtl:-translate-x-1/2`,
                onClick: () => {
                  V(!0);
                },
                children: (0, q.jsx)(it, {}),
              }),
            ],
          })
        : (0, q.jsxs)(be, {
            children: [
              (0, q.jsxs)(`div`, {
                className: `col-[1/2] row-[1] flex h-[44px] min-w-0 items-center gap-2 ps-4`,
                children: [
                  (0, q.jsx)(`span`, {
                    "aria-hidden": !0,
                    className: `shrink-0 text-base leading-6 text-codex-description`,
                    children: (0, q.jsx)(S, {
                      id: `codex.goToLine.fieldLabel`,
                      defaultMessage: `Line`,
                      description: `Visual label shown before the go to line input`,
                    }),
                  }),
                  Ye,
                ],
              }),
              Qe,
              tt,
              (0, q.jsx)(ee, {
                label: De,
                onClose: () => {
                  V(!0);
                },
              }),
            ],
          })),
      (t[100] = V),
      (t[101] = De),
      (t[102] = G),
      (t[103] = tt),
      (t[104] = Ye),
      (t[105] = Qe),
      (t[106] = mt))
    : (mt = t[106]);
  let ht;
  t[107] !== ut ||
  t[108] !== dt ||
  t[109] !== ft ||
  t[110] !== Y ||
  t[111] !== pt ||
  t[112] !== mt
    ? ((ht = (0, q.jsx)(`form`, {
        ref: D,
        autoComplete: `off`,
        className: ut,
        style: dt,
        onBlurCapture: ft,
        onSubmit: Y,
        onKeyDown: pt,
        children: mt,
      })),
      (t[107] = ut),
      (t[108] = dt),
      (t[109] = ft),
      (t[110] = Y),
      (t[111] = pt),
      (t[112] = mt),
      (t[113] = ht))
    : (ht = t[113]);
  let X;
  return (
    t[114] !== nt || t[115] !== ht
      ? ((X = (0, q.jsx)(`div`, { className: nt, children: ht })),
        (t[114] = nt),
        (t[115] = ht),
        (t[116] = X))
      : (X = t[116]),
    X
  );
}
function rt(e) {
  let t = e?.parentElement?.parentElement?.querySelector(`diffs-container`);
  if (t == null) return null;
  let n = window.getComputedStyle(t);
  return {
    background: n.getPropertyValue(`--diffs-bg`).trim() || n.backgroundColor,
    foreground: n.getPropertyValue(`--diffs-fg`).trim() || n.color,
    modified: n.getPropertyValue(`--diffs-modified-base`).trim() || ct.modified,
  };
}
function it() {
  let e = (0, st.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, q.jsx)(`svg`, {
          "aria-hidden": `true`,
          className: `size-3`,
          focusable: `false`,
          viewBox: `0 0 16 16`,
          children: (0, q.jsx)(`path`, {
            d: `M3.21967 3.21967C3.51256 2.92678 3.98744 2.92678 4.28033 3.21967L8 6.93934L11.7197 3.21967C12.0126 2.92678 12.4874 2.92678 12.7803 3.21967C13.0732 3.51256 13.0732 3.98744 12.7803 4.28033L9.06066 8L12.7803 11.7197C13.0732 12.0126 13.0732 12.4874 12.7803 12.7803C12.4874 13.0732 12.0126 13.0732 11.7197 12.7803L8 9.06066L4.28033 12.7803C3.98744 13.0732 3.51256 13.0732 3.21967 12.7803C2.92678 12.4874 2.92678 12.0126 3.21967 11.7197L6.93934 8L3.21967 4.28033C2.92678 3.98744 2.92678 3.51256 3.21967 3.21967Z`,
            fill: `currentColor`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function at(e, t, n) {
  return e.defaultPrevented || t == null
    ? !1
    : e
        .composedPath()
        .some(
          (e) => e instanceof Node && (t.contains(e) || n?.contains(e) === !0),
        );
}
function ot(e, t, n) {
  if (t == null) return !1;
  if (e != null) return t.dataset.appShellTabPanelController === e;
  let r = document.activeElement;
  return r instanceof Node
    ? t.contains(r) || n?.contains(r) === !0
      ? ((J = t), !0)
      : r instanceof Element && r.closest(`[role="tabpanel"]`) != null
        ? !1
        : (J?.isConnected === !1 && (J = null), J == null || J === t)
    : !0;
}
var st, K, q, J, ct;
function lt() {
  return (lt = e(() => {
    ((st = W()),
      N(),
      B(),
      (K = R()),
      C(),
      se(),
      Oe(),
      Ue(),
      r(),
      _(),
      Me(),
      T(),
      tt(),
      (q = z()),
      (J = null),
      (ct = {
        background: `var(--color-surface)`,
        foreground: `var(--color-text)`,
        modified: `light-dark(#009fff, #69b1ff)`,
      }));
  }))();
}
function ut(e, t, n) {
  let r = e.shadowRoot?.querySelector(`[data-line="${t}"]`),
    i = Array.from(r?.querySelectorAll(`[data-char]`) ?? []),
    a = Math.max(0, n - 1),
    o =
      i.find((e, t) => {
        let n = Number.parseInt(e.dataset.char ?? ``, 10),
          r = Number.parseInt(i[t + 1]?.dataset.char ?? ``, 10);
        return Number.isInteger(n) && n <= a && (!Number.isInteger(r) || a < r);
      }) ?? i.at(-1),
    s = o?.firstChild,
    c = Number.parseInt(o?.dataset.char ?? ``, 10);
  if (!(s instanceof Text) || !Number.isInteger(c)) return !1;
  let l = dt(e);
  if (l == null) return !1;
  let u = e.ownerDocument.createRange();
  return (
    u.setStart(s, Math.min(Math.max(0, a - c), s.length)),
    u.collapse(!0),
    l.removeAllRanges(),
    l.addRange(u),
    !0
  );
}
function dt(e) {
  if (!(e instanceof Node)) return document.getSelection();
  let t =
    e instanceof HTMLElement && e.shadowRoot != null
      ? e.shadowRoot
      : e.getRootNode();
  return t instanceof ShadowRoot && ft(t)
    ? t.getSelection()
    : (e.ownerDocument?.getSelection() ?? null);
}
function ft(e) {
  return `getSelection` in e && typeof e.getSelection == `function`;
}
function Y() {
  return (Y = e(() => {}))();
}
function pt(e, t, n) {
  let r = e.entries.slice(0, e.index + 1);
  return (
    ht(r.at(-1), t) || r.push(t),
    ht(r.at(-1), n) || r.push(n),
    { entries: r, index: r.length - 1 }
  );
}
function mt(e, t) {
  let n = e.index + t,
    r = e.entries[n];
  return r == null
    ? null
    : { history: { entries: e.entries, index: n }, location: r };
}
function ht(e, t) {
  return (
    e?.path === t.path &&
    e.position.line === t.position.line &&
    e.position.character === t.position.character
  );
}
var X;
function gt() {
  return (gt = e(() => {
    (B(),
      T(),
      (X = v(s, (e) => ({ entries: [], index: -1 }), void 0, {
        excludeFieldsFromKey: [`contents`, `languageId`, `path`],
      })));
  }))();
}
function _t(e, t) {
  let n = Number.parseInt(e.dataset.char ?? ``, 10),
    r = Number.parseInt(t.dataset.line ?? ``, 10) - 1;
  return Number.isInteger(n) && Number.isInteger(r) && r >= 0
    ? { element: e, position: { character: n, line: r } }
    : null;
}
function vt(e, t, n, r, i = 0) {
  (bt(t), Dt(t));
  let a = e.get(t.hoverTarget$);
  (a != null && delete a.element.dataset.languageSymbolHighlight,
    e.set(t.hoverTarget$, null));
  let { contents: o } = n;
  t.hoverRequestVersion += 1;
  let { hoverRequestVersion: s } = t;
  t.hoverTimeout = {
    element: r.element,
    timeout: setTimeout(() => {
      ((t.hoverTimeout = null),
        e.set(t.hoverTarget$, {
          ...r,
          contents: o,
          requestVersion: s,
          retryCount: i,
        }));
    }, Ot),
  };
}
function yt(e, t, n) {
  (bt(t),
    (t.hoverCloseTimeout = setTimeout(() => {
      ((t.hoverCloseTimeout = null), n.isConnected && Ct(e, t, n));
    }, 100)));
}
function bt(e) {
  e.hoverCloseTimeout != null &&
    (clearTimeout(e.hoverCloseTimeout), (e.hoverCloseTimeout = null));
}
function xt(e, t) {
  (bt(t), Dt(t));
  let n = e.get(t.hoverTarget$);
  n != null &&
    (delete n.element.dataset.languageSymbolHighlight,
    e.set(t.hoverTarget$, null));
}
function St(e, t) {
  t
    ? (e.dataset.languageSymbolHighlight = ``)
    : delete e.dataset.languageSymbolHighlight;
}
function Ct(e, t, n) {
  (delete n.dataset.languageSymbolHighlight,
    t.hoverTimeout?.element === n &&
      (clearTimeout(t.hoverTimeout.timeout), (t.hoverTimeout = null)),
    e.get(t.hoverTarget$)?.element === n && e.set(t.hoverTarget$, null));
}
async function wt(e, t, r, i, a, o) {
  let s = Symbol();
  ((t.locationRequest = s), e.set(t.locationList$, null));
  let c =
    (await n.lsp?.locations({ ...r, kind: i, position: a.position })) ?? [];
  t.locationRequest === s &&
    ((t.locationRequest = null),
    c.length === 1 && c[0] != null
      ? Tt(e, r, a, c[0], o)
      : c.length > 1 &&
        e.set(t.locationList$, { kind: i, locations: c, target: a }));
}
function Tt(e, t, n, r, i) {
  (e.set(X, t, (e) =>
    pt(
      e,
      { path: t.path, position: n.position },
      { path: r.path, position: r.range.start },
    ),
  ),
    i(r));
}
function Et(e, t) {
  ((t.locationRequest = null), e.set(t.locationList$, null));
}
function Dt(e) {
  e.hoverTimeout != null &&
    (clearTimeout(e.hoverTimeout.timeout),
    delete e.hoverTimeout.element.dataset.languageSymbolHighlight,
    (e.hoverTimeout = null));
}
var Ot, kt, At, jt;
function Mt() {
  return (Mt = e(() => {
    (B(),
      oe(),
      T(),
      p(),
      gt(),
      (Ot = 300),
      (kt = a(s, (e, { signal: t }) => ({
        contextTarget$: t(null),
        hoverCloseTimeout: null,
        hoverRequestVersion: 0,
        hoverTarget$: t(null),
        hoverTimeout: null,
        locationList$: t(null),
        locationRequest: null,
      }))),
      (At = le(
        s,
        (e) => ({
          enabled: n?.lsp != null,
          queryFn: async () =>
            (await n?.lsp?.capabilities({
              hostId: e.hostId,
              languageId: e.languageId,
              path: e.path,
              workspaceRoot: e.workspaceRoot,
            })) ?? null,
          queryKey: [
            `review-file-language-capabilities`,
            e.hostId,
            e.languageId,
            e.workspaceRoot ?? e.path,
          ],
          staleTime: P.FIVE_SECONDS,
        }),
        { excludeFieldsFromKey: [`contents`] },
      )),
      (jt = le(
        s,
        ({ contentsHash: e, languageFile: t, surfaceId: r }, { get: i }) => {
          let a = i(i(kt, r).hoverTarget$);
          return {
            enabled: n?.lsp != null && a != null && a.contents === t.contents,
            queryFn: async () =>
              a == null || n?.lsp == null
                ? null
                : n.lsp.hover({ ...t, position: a.position }),
            queryKey: [
              `review-file-language-hover`,
              t.hostId,
              t.languageId,
              t.path,
              t.workspaceRoot,
              e,
              a?.requestVersion,
              a?.position.line,
              a?.position.character,
            ],
            staleTime: P.FIVE_SECONDS,
          };
        },
        { key: ({ contentsHash: e, surfaceId: t }) => `${t}\0${e}` },
      )));
  }))();
}
function Nt({
  scope: e,
  surface: t,
  languageFile: n,
  locationKinds: r,
  onOpenLocation: i,
}) {
  let a = e.get(t.contextTarget$);
  return a == null
    ? []
    : Ft.filter(({ kind: e }) => r.includes(e)).map(
        ({ kind: r, message: o }) => ({
          id: r,
          message: o,
          onSelect: () => {
            (e.set(t.contextTarget$, null),
              Ct(e, t, a.element),
              wt(e, t, n, r, a, i).catch(() => {}));
          },
        }),
      );
}
var Pt, Ft;
function It() {
  return (It = e(() => {
    (C(),
      Mt(),
      (Pt = c({
        goToDefinition: {
          id: `review.fileLanguage.contextMenu.goToDefinition`,
          defaultMessage: `Go to Definition`,
          description: `Context menu action for opening a symbol definition in the file viewer`,
        },
        goToImplementations: {
          id: `review.fileLanguage.contextMenu.goToImplementations`,
          defaultMessage: `Go to Implementations`,
          description: `Context menu action for opening symbol implementations in the file viewer`,
        },
        goToReferences: {
          id: `review.fileLanguage.contextMenu.goToReferences`,
          defaultMessage: `Go to References`,
          description: `Context menu action for opening symbol references in the file viewer`,
        },
        goToTypeDefinition: {
          id: `review.fileLanguage.contextMenu.goToTypeDefinition`,
          defaultMessage: `Go to Type Definition`,
          description: `Context menu action for opening a symbol type definition in the file viewer`,
        },
      })),
      (Ft = [
        { kind: `definition`, message: Pt.goToDefinition },
        { kind: `typeDefinition`, message: Pt.goToTypeDefinition },
        { kind: `implementation`, message: Pt.goToImplementations },
        { kind: `references`, message: Pt.goToReferences },
      ]));
  }))();
}
function Lt(e) {
  let t = (0, Rt.c)(10),
    {
      children: n,
      getFallbackItems: r,
      languageFile: i,
      locationKinds: a,
      onOpenLocation: o,
      surface: c,
    } = e,
    l = pe(s),
    u;
  t[0] !== r ||
  t[1] !== i ||
  t[2] !== a ||
  t[3] !== o ||
  t[4] !== l ||
  t[5] !== c
    ? ((u = () => {
        let e = Nt({
          scope: l,
          surface: c,
          languageFile: i,
          locationKinds: a,
          onOpenLocation: o,
        });
        return e.length > 0 ? e : (r?.() ?? []);
      }),
      (t[0] = r),
      (t[1] = i),
      (t[2] = a),
      (t[3] = o),
      (t[4] = l),
      (t[5] = c),
      (t[6] = u))
    : (u = t[6]);
  let d;
  return (
    t[7] !== n || t[8] !== u
      ? ((d = (0, zt.jsx)(V, { getItems: u, children: n })),
        (t[7] = n),
        (t[8] = u),
        (t[9] = d))
      : (d = t[9]),
    d
  );
}
var Rt, zt;
function Bt() {
  return (Bt = e(() => {
    ((Rt = W()), B(), ne(), T(), It(), (zt = z()));
  }))();
}
function Vt(e) {
  let t = (0, Ht.c)(8),
    { hover: n, language: r } = e,
    i;
  t[0] !== n.signature || t[1] !== r
    ? ((i = (0, Ut.jsx)(D, {
        content: n.signature,
        language: r,
        shouldWrapCode: !0,
        showActionBar: !1,
        variant: `hover`,
      })),
      (t[0] = n.signature),
      (t[1] = r),
      (t[2] = i))
    : (i = t[2]);
  let a;
  t[3] === n.documentation
    ? (a = t[4])
    : ((a =
        n.documentation == null
          ? null
          : (0, Ut.jsx)(Ve, {
              className: `text-secondary`,
              externalResourcePolicy: `restricted`,
              textStyle: { kind: `small` },
              children: n.documentation,
            })),
      (t[3] = n.documentation),
      (t[4] = a));
  let o;
  return (
    t[5] !== i || t[6] !== a
      ? ((o = (0, Ut.jsxs)(`div`, {
          className: `flex flex-col gap-2 select-text`,
          children: [i, a],
        })),
        (t[5] = i),
        (t[6] = a),
        (t[7] = o))
      : (o = t[7]),
    o
  );
}
var Ht, Ut;
function Wt() {
  return (Wt = e(() => {
    ((Ht = W()), f(), De(), (Ut = z()));
  }))();
}
function Gt(e) {
  let t = (0, Yt.c)(6),
    { languageFile: n, onOpenLocation: r, surface: i } = e,
    a = G(i.locationList$);
  if (a == null) return null;
  let o = `${a.kind}:${a.target.position.line}:${a.target.position.character}`,
    s;
  return (
    t[0] !== n || t[1] !== a || t[2] !== r || t[3] !== i || t[4] !== o
      ? ((s = (0, Z.jsx)(
          Kt,
          { languageFile: n, locationList: a, onOpenLocation: r, surface: i },
          o,
        )),
        (t[0] = n),
        (t[1] = a),
        (t[2] = r),
        (t[3] = i),
        (t[4] = o),
        (t[5] = s))
      : (s = t[5]),
    s
  );
}
function Kt(e) {
  let t = (0, Yt.c)(71),
    { languageFile: n, locationList: r, onOpenLocation: i, surface: a } = e,
    o = pe(s),
    c = M(),
    [l, u] = (0, Xt.useState)(100),
    d,
    f,
    p,
    m,
    h,
    g,
    _,
    v,
    b;
  t[0] !== c ||
  t[1] !== n.workspaceRoot ||
  t[2] !== r.kind ||
  t[3] !== r.locations.length ||
  t[4] !== r.target.element ||
  t[5] !== o ||
  t[6] !== a
    ? ((_ = Jt(r.kind)),
      (v = { count: r.locations.length }),
      (b = n.workspaceRoot ?? void 0),
      (f = Se),
      (m = !0),
      t[16] !== o || t[17] !== a
        ? ((h = (e) => {
            e || Et(o, a);
          }),
          (t[16] = o),
          (t[17] = a),
          (t[18] = h))
        : (h = t[18]),
      t[19] === r.target.element
        ? (g = t[20])
        : ((g = (0, Z.jsx)(he, { virtualRef: { current: r.target.element } })),
          (t[19] = r.target.element),
          (t[20] = g)),
      (d = xe),
      (p = c.formatMessage(_, v)),
      (t[0] = c),
      (t[1] = n.workspaceRoot),
      (t[2] = r.kind),
      (t[3] = r.locations.length),
      (t[4] = r.target.element),
      (t[5] = o),
      (t[6] = a),
      (t[7] = d),
      (t[8] = f),
      (t[9] = p),
      (t[10] = m),
      (t[11] = h),
      (t[12] = g),
      (t[13] = _),
      (t[14] = v),
      (t[15] = b))
    : ((d = t[7]),
      (f = t[8]),
      (p = t[9]),
      (m = t[10]),
      (h = t[11]),
      (g = t[12]),
      (_ = t[13]),
      (v = t[14]),
      (b = t[15]));
  let C;
  t[21] !== _ || t[22] !== v
    ? ((C = (0, Z.jsx)(`span`, {
        className: `text-sm font-medium text-default`,
        children: (0, Z.jsx)(S, { ..._, values: v }),
      })),
      (t[21] = _),
      (t[22] = v),
      (t[23] = C))
    : (C = t[23]);
  let w;
  t[24] === c
    ? (w = t[25])
    : ((w = c.formatMessage({
        id: `review.fileLanguage.locations.close`,
        defaultMessage: `Close locations`,
        description: `Accessible label for closing the file viewer symbol locations card`,
      })),
      (t[24] = c),
      (t[25] = w));
  let T;
  t[26] !== o || t[27] !== a
    ? ((T = () => {
        Et(o, a);
      }),
      (t[26] = o),
      (t[27] = a),
      (t[28] = T))
    : (T = t[28]);
  let E;
  t[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, Z.jsx)(y, { asset: de })), (t[29] = E))
    : (E = t[29]);
  let D;
  t[30] !== w || t[31] !== T
    ? ((D = (0, Z.jsx)(x, {
        "aria-label": w,
        color: `ghostSecondary`,
        onClick: T,
        size: `icon`,
        children: E,
      })),
      (t[30] = w),
      (t[31] = T),
      (t[32] = D))
    : (D = t[32]);
  let O;
  t[33] !== C || t[34] !== D
    ? ((O = (0, Z.jsxs)(`div`, {
        className: `flex items-center justify-between border-b border-default px-3 py-2`,
        children: [C, D],
      })),
      (t[33] = C),
      (t[34] = D),
      (t[35] = O))
    : (O = t[35]);
  let k;
  if (
    t[36] !== c ||
    t[37] !== n ||
    t[38] !== r.locations ||
    t[39] !== r.target ||
    t[40] !== i ||
    t[41] !== o ||
    t[42] !== a ||
    t[43] !== l ||
    t[44] !== b
  ) {
    let e;
    (t[46] !== c ||
    t[47] !== n ||
    t[48] !== r.target ||
    t[49] !== i ||
    t[50] !== o ||
    t[51] !== a ||
    t[52] !== b
      ? ((e = (e) => {
          let t = ve(e.path, b),
            s = e.range.start.line + 1,
            l = e.range.start.character + 1;
          return (0, Z.jsxs)(
            `button`,
            {
              "aria-label": c.formatMessage(
                {
                  id: `review.fileLanguage.locations.open`,
                  defaultMessage: `Open {path}, line {line}, column {column}`,
                  description: `Accessible label for a location in the file viewer symbol locations card`,
                },
                { column: l, line: s, path: t },
              ),
              className: `flex cursor-interaction items-center gap-3 rounded-lg px-2 py-1.5 text-start text-sm hover:bg-primary-ghost-hover focus:bg-primary-ghost-hover focus:outline-none`,
              onClick: () => {
                (Et(o, a), Tt(o, n, r.target, e, i));
              },
              type: `button`,
              children: [
                (0, Z.jsx)(`span`, {
                  className: `min-w-0 flex-1 truncate font-mono text-default`,
                  children: t,
                }),
                (0, Z.jsx)(`span`, {
                  className: `shrink-0 font-mono text-xs text-secondary`,
                  children: (0, Z.jsx)(S, {
                    id: `review.fileLanguage.locations.lineAndColumn`,
                    defaultMessage: `{line}:{column}`,
                    description: `Line and column shown for a symbol location in the file viewer`,
                    values: { column: l, line: s },
                  }),
                }),
              ],
            },
            `${e.path}:${s}:${l}`,
          );
        }),
        (t[46] = c),
        (t[47] = n),
        (t[48] = r.target),
        (t[49] = i),
        (t[50] = o),
        (t[51] = a),
        (t[52] = b),
        (t[53] = e))
      : (e = t[53]),
      (k = r.locations.slice(0, l).map(e)),
      (t[36] = c),
      (t[37] = n),
      (t[38] = r.locations),
      (t[39] = r.target),
      (t[40] = i),
      (t[41] = o),
      (t[42] = a),
      (t[43] = l),
      (t[44] = b),
      (t[45] = k));
  } else k = t[45];
  let A;
  t[54] !== r.locations.length || t[55] !== l
    ? ((A =
        l < r.locations.length
          ? (0, Z.jsx)(x, {
              color: `ghostSecondary`,
              onClick: () => {
                u(qt);
              },
              children: (0, Z.jsx)(S, {
                id: `review.fileLanguage.locations.loadMore`,
                defaultMessage: `Load more locations`,
                description: `Button to reveal the next page of symbol references or definitions in the file viewer`,
              }),
            })
          : null),
      (t[54] = r.locations.length),
      (t[55] = l),
      (t[56] = A))
    : (A = t[56]);
  let j;
  t[57] !== k || t[58] !== A
    ? ((j = (0, Z.jsxs)(`div`, {
        className: `flex max-h-72 flex-col overflow-y-auto p-1`,
        children: [k, A],
      })),
      (t[57] = k),
      (t[58] = A),
      (t[59] = j))
    : (j = t[59]);
  let N;
  t[60] !== d || t[61] !== p || t[62] !== O || t[63] !== j
    ? ((N = (0, Z.jsxs)(d, {
        "aria-label": p,
        align: `start`,
        className: `overflow-hidden`,
        disablePadding: !0,
        side: `top`,
        size: `large`,
        children: [O, j],
      })),
      (t[60] = d),
      (t[61] = p),
      (t[62] = O),
      (t[63] = j),
      (t[64] = N))
    : (N = t[64]);
  let P;
  return (
    t[65] !== f || t[66] !== N || t[67] !== m || t[68] !== h || t[69] !== g
      ? ((P = (0, Z.jsxs)(f, { open: m, onOpenChange: h, children: [g, N] })),
        (t[65] = f),
        (t[66] = N),
        (t[67] = m),
        (t[68] = h),
        (t[69] = g),
        (t[70] = P))
      : (P = t[70]),
    P
  );
}
function qt(e) {
  return e + 100;
}
function Jt(e) {
  switch (e) {
    case `definition`:
      return Zt.definitions;
    case `implementation`:
      return Zt.implementations;
    case `references`:
      return Zt.references;
    case `typeDefinition`:
      return Zt.typeDefinitions;
  }
}
var Yt, Xt, Z, Zt;
function Qt() {
  return (Qt = e(() => {
    ((Yt = W()),
      w(),
      B(),
      (Xt = R()),
      C(),
      E(),
      j(),
      _e(),
      fe(),
      T(),
      Mt(),
      (Z = z()),
      (Zt = c({
        definitions: {
          id: `review.fileLanguage.locations.definitions`,
          defaultMessage: `{count, plural, one {# definition} other {# definitions}}`,
          description: `Title for the file viewer card listing symbol definitions`,
        },
        implementations: {
          id: `review.fileLanguage.locations.implementations`,
          defaultMessage: `{count, plural, one {# implementation} other {# implementations}}`,
          description: `Title for the file viewer card listing symbol implementations`,
        },
        references: {
          id: `review.fileLanguage.locations.references`,
          defaultMessage: `{count, plural, one {# reference} other {# references}}`,
          description: `Title for the file viewer card listing symbol references`,
        },
        typeDefinitions: {
          id: `review.fileLanguage.locations.typeDefinitions`,
          defaultMessage: `{count, plural, one {# type definition} other {# type definitions}}`,
          description: `Title for the file viewer card listing symbol type definitions`,
        },
      })));
  }))();
}
function $t(e) {
  let t = (0, nn.c)(42),
    {
      definitionNavigationEnabled: n,
      enabled: r,
      isActive: i,
      languageFile: a,
      onOpenLocation: o,
      panelId: c,
      surface: l,
      surfaceRef: u,
    } = e,
    d = pe(s),
    f = te(X, a),
    p;
  t[0] !== n ||
  t[1] !== a ||
  t[2] !== o ||
  t[3] !== d ||
  t[4] !== l ||
  t[5] !== u
    ? ((p = function (e) {
        if (!n || o == null || u.current == null) return !1;
        let t = dt(e),
          r =
            t?.focusNode instanceof HTMLElement
              ? t.focusNode
              : (t?.focusNode?.parentElement ?? null),
          i = r?.closest(`[data-char]`),
          s = r?.closest(`[data-line]`);
        if (i == null || s == null || !tn(i, u.current)) return !1;
        let c = _t(i, s);
        return (
          c != null &&
          (Ct(d, l, c.element), wt(d, l, a, `definition`, c, o).catch(en), !0)
        );
      }),
      (t[0] = n),
      (t[1] = a),
      (t[2] = o),
      (t[3] = d),
      (t[4] = l),
      (t[5] = u),
      (t[6] = p))
    : (p = t[6]);
  let m = p,
    h;
  t[7] !== a || t[8] !== o || t[9] !== d
    ? ((h = function (e) {
        if (o == null) return;
        let t = mt(d.get(X, a), e);
        t != null &&
          (d.set(X, a, t.history),
          o({
            path: t.location.path,
            range: { end: t.location.position, start: t.location.position },
          }));
      }),
      (t[7] = a),
      (t[8] = o),
      (t[9] = d),
      (t[10] = h))
    : (h = t[10]);
  let g = h,
    _;
  t[11] !== i || t[12] !== c || t[13] !== u
    ? ((_ = function (e) {
        if (!i) return !1;
        if (e?.originPanel != null) return c == null || e.originPanel === c;
        if (c == null) return !0;
        let t = u.current;
        return (
          t != null &&
          (tn(document.activeElement, t) ||
            tn(dt(document.activeElement)?.focusNode ?? null, t))
        );
      }),
      (t[11] = i),
      (t[12] = c),
      (t[13] = u),
      (t[14] = _))
    : (_ = t[14]);
  let v = _,
    y;
  t[15] !== c || t[16] !== u
    ? ((y = function (e, t) {
        if (t?.originPanel != null || c == null) return !0;
        let n = u.current;
        if (n == null) return !1;
        let r = e.composedPath()[0] ?? e.target ?? document.activeElement;
        return (
          (r instanceof Node && tn(r, n)) || tn(dt(r)?.focusNode ?? null, n)
        );
      }),
      (t[15] = c),
      (t[16] = u),
      (t[17] = y))
    : (y = t[17]);
  let b = y,
    x;
  t[18] === m
    ? (x = t[19])
    : ((x = () => {
        m(document.activeElement);
      }),
      (t[18] = m),
      (t[19] = x));
  let S;
  t[20] === m
    ? (S = t[21])
    : ((S = (e) => {
        let t = m(e.composedPath()[0] ?? e.target ?? document.activeElement);
        return (t && e.stopPropagation(), t);
      }),
      (t[20] = m),
      (t[21] = S));
  let C;
  (t[22] !== n || t[23] !== v || t[24] !== S
    ? ((C = { enabled: n, isActive: v, keyboardHandler: S }),
      (t[22] = n),
      (t[23] = v),
      (t[24] = S),
      (t[25] = C))
    : (C = t[25]),
    Le(`file.goToDefinition`, x, C));
  let w;
  t[26] === g
    ? (w = t[27])
    : ((w = () => {
        g(-1);
      }),
      (t[26] = g),
      (t[27] = w));
  let T = r && o != null && f.index > 0,
    E;
  t[28] === b
    ? (E = t[29])
    : ((E = (e, t) => (b(e, t) ? void 0 : !1)), (t[28] = b), (t[29] = E));
  let D;
  (t[30] !== v || t[31] !== E || t[32] !== T
    ? ((D = { enabled: T, isActive: v, keyboardHandler: E }),
      (t[30] = v),
      (t[31] = E),
      (t[32] = T),
      (t[33] = D))
    : (D = t[33]),
    Le(`file.navigateBack`, w, D));
  let O;
  t[34] === g
    ? (O = t[35])
    : ((O = () => {
        g(1);
      }),
      (t[34] = g),
      (t[35] = O));
  let k = r && o != null && f.index < f.entries.length - 1,
    A;
  t[36] === b
    ? (A = t[37])
    : ((A = (e, t) => (b(e, t) ? void 0 : !1)), (t[36] = b), (t[37] = A));
  let j;
  return (
    t[38] !== v || t[39] !== k || t[40] !== A
      ? ((j = { enabled: k, isActive: v, keyboardHandler: A }),
        (t[38] = v),
        (t[39] = k),
        (t[40] = A),
        (t[41] = j))
      : (j = t[41]),
    Le(`file.navigateForward`, O, j),
    null
  );
}
function en() {}
function tn(e, t) {
  let n = e;
  for (; n != null; ) {
    if (t.contains(n)) return !0;
    let e = n.getRootNode();
    n = e instanceof ShadowRoot ? e.host : null;
  }
  return !1;
}
var nn;
function rn() {
  return (rn = e(() => {
    ((nn = W()), B(), Oe(), T(), Mt(), gt());
  }))();
}
function an(e) {
  let n = (0, fn.c)(10),
    {
      children: r,
      getFallbackContextMenuItems: i,
      isActive: a,
      languageFile: o,
      onOpenLocation: s,
      panelId: c,
      withContextMenu: l,
    } = e,
    u = a === void 0 || a,
    d = l !== void 0 && l,
    f = (0, pn.useId)(),
    p = te(t, `1932174607`) && u,
    m;
  return (
    n[0] !== r ||
    n[1] !== i ||
    n[2] !== u ||
    n[3] !== o ||
    n[4] !== s ||
    n[5] !== c ||
    n[6] !== f ||
    n[7] !== p ||
    n[8] !== d
      ? ((m = (0, Q.jsx)(on, {
          enabled: p,
          getFallbackContextMenuItems: i,
          isActive: u,
          languageFile: o,
          onOpenLocation: s,
          panelId: c,
          surfaceId: f,
          withContextMenu: d,
          children: r,
        })),
        (n[0] = r),
        (n[1] = i),
        (n[2] = u),
        (n[3] = o),
        (n[4] = s),
        (n[5] = c),
        (n[6] = f),
        (n[7] = p),
        (n[8] = d),
        (n[9] = m))
      : (m = n[9]),
    m
  );
}
function on(e) {
  let t = (0, fn.c)(75),
    {
      children: n,
      enabled: r,
      getFallbackContextMenuItems: i,
      isActive: a,
      languageFile: o,
      onOpenLocation: c,
      panelId: l,
      surfaceId: u,
      withContextMenu: d,
    } = e,
    f = pe(s),
    p = ce(kt, u),
    m = (0, pn.useRef)(null),
    h;
  t[0] !== f || t[1] !== p
    ? ((h = () => () => {
        (xt(f, p), Et(f, p));
      }),
      (t[0] = f),
      (t[1] = p),
      (t[2] = h))
    : (h = t[2]);
  let g;
  (t[3] !== o.contents || t[4] !== f || t[5] !== p
    ? ((g = [f, p, o.contents]),
      (t[3] = o.contents),
      (t[4] = f),
      (t[5] = p),
      (t[6] = g))
    : (g = t[6]),
    (0, pn.useEffect)(h, g));
  let _;
  t[7] === r ? (_ = t[8]) : ((_ = { enabled: r }), (t[7] = r), (t[8] = _));
  let { data: v } = te(At, o, _),
    y = r && v?.hover === !0,
    b = r && (v === void 0 || y),
    x,
    S,
    C,
    w,
    T;
  if (
    t[9] !== v?.locationKinds ||
    t[10] !== n ||
    t[11] !== r ||
    t[12] !== b ||
    t[13] !== o ||
    t[14] !== c ||
    t[15] !== f ||
    t[16] !== p
  ) {
    ((w = r ? (v?.locationKinds ?? []) : []),
      (S = c != null && w.includes(`definition`)),
      (x = c != null && w.length > 0));
    let e;
    t[22] !== o || t[23] !== c || t[24] !== f || t[25] !== p
      ? ((e = function (e, t) {
          c != null && (Ct(f, p, t.element), wt(f, p, o, e, t, c).catch(sn));
        }),
        (t[22] = o),
        (t[23] = c),
        (t[24] = f),
        (t[25] = p),
        (t[26] = e))
      : (e = t[26]);
    let i = e,
      a = function (e, t) {
        S &&
          (t.metaKey || t.ctrlKey) &&
          (t.preventDefault(),
          i(`definition`, { element: e.tokenElement, position: cn(e) }));
      },
      s;
    t[27] !== o || t[28] !== f || t[29] !== p
      ? ((s = function (e) {
          vt(f, p, o, { element: e.tokenElement, position: cn(e) });
        }),
        (t[27] = o),
        (t[28] = f),
        (t[29] = p),
        (t[30] = s))
      : (s = t[30]);
    let l = s,
      u;
    t[31] !== f || t[32] !== p
      ? ((u = function (e) {
          yt(f, p, e.tokenElement);
        }),
        (t[31] = f),
        (t[32] = p),
        (t[33] = u))
      : (u = t[33]);
    let d = u,
      m;
    (t[34] !== x || t[35] !== f || t[36] !== p
      ? ((m = function (e) {
          let t = x ? ln(e.nativeEvent.composedPath()) : null;
          f.set(p.contextTarget$, t);
        }),
        (t[34] = x),
        (t[35] = f),
        (t[36] = p),
        (t[37] = m))
      : (m = t[37]),
      (C = m),
      (T = n({
        definitionNavigationEnabled: S,
        fileOptions: {
          onTokenClick: S ? a : void 0,
          onTokenEnter: b ? l : void 0,
          onTokenLeave: b ? d : void 0,
        },
        getContextMenuItems: () =>
          c == null
            ? []
            : Nt({
                scope: f,
                surface: p,
                languageFile: o,
                locationKinds: w,
                onOpenLocation: c,
              }),
        onContextMenu: C,
      })),
      (t[9] = v?.locationKinds),
      (t[10] = n),
      (t[11] = r),
      (t[12] = b),
      (t[13] = o),
      (t[14] = c),
      (t[15] = f),
      (t[16] = p),
      (t[17] = x),
      (t[18] = S),
      (t[19] = C),
      (t[20] = w),
      (t[21] = T));
  } else ((x = t[17]), (S = t[18]), (C = t[19]), (w = t[20]), (T = t[21]));
  let E = T,
    D = d ? `h-full` : `contents`,
    O = d && x ? C : void 0,
    k;
  t[38] !== E || t[39] !== D || t[40] !== O
    ? ((k = (0, Q.jsx)(`div`, {
        ref: m,
        className: D,
        onContextMenu: O,
        children: E,
      })),
      (t[38] = E),
      (t[39] = D),
      (t[40] = O),
      (t[41] = k))
    : (k = t[41]);
  let A = k,
    j;
  t[42] !== x ||
  t[43] !== i ||
  t[44] !== o ||
  t[45] !== w ||
  t[46] !== c ||
  t[47] !== p ||
  t[48] !== A ||
  t[49] !== d
    ? ((j =
        d && x
          ? (0, Q.jsx)(Lt, {
              getFallbackItems: i,
              languageFile: o,
              locationKinds: w,
              onOpenLocation: c,
              surface: p,
              children: A,
            })
          : A),
      (t[42] = x),
      (t[43] = i),
      (t[44] = o),
      (t[45] = w),
      (t[46] = c),
      (t[47] = p),
      (t[48] = A),
      (t[49] = d),
      (t[50] = j))
    : (j = t[50]);
  let M;
  t[51] !== S ||
  t[52] !== r ||
  t[53] !== a ||
  t[54] !== o ||
  t[55] !== c ||
  t[56] !== l ||
  t[57] !== p
    ? ((M = (0, Q.jsx)($t, {
        definitionNavigationEnabled: S,
        enabled: r,
        isActive: a,
        languageFile: o,
        onOpenLocation: c,
        panelId: l,
        surface: p,
        surfaceRef: m,
      })),
      (t[51] = S),
      (t[52] = r),
      (t[53] = a),
      (t[54] = o),
      (t[55] = c),
      (t[56] = l),
      (t[57] = p),
      (t[58] = M))
    : (M = t[58]);
  let N;
  t[59] !== r || t[60] !== y || t[61] !== o || t[62] !== p || t[63] !== u
    ? ((N = r
        ? (0, Q.jsx)(dn, {
            languageFile: o,
            retryEnabled: y,
            surface: p,
            surfaceId: u,
            surfaceRef: m,
          })
        : null),
      (t[59] = r),
      (t[60] = y),
      (t[61] = o),
      (t[62] = p),
      (t[63] = u),
      (t[64] = N))
    : (N = t[64]);
  let P;
  t[65] !== r || t[66] !== o || t[67] !== c || t[68] !== p
    ? ((P =
        !r || c == null
          ? null
          : (0, Q.jsx)(Gt, { languageFile: o, onOpenLocation: c, surface: p })),
      (t[65] = r),
      (t[66] = o),
      (t[67] = c),
      (t[68] = p),
      (t[69] = P))
    : (P = t[69]);
  let F;
  return (
    t[70] !== N || t[71] !== P || t[72] !== j || t[73] !== M
      ? ((F = (0, Q.jsxs)(Q.Fragment, { children: [j, M, N, P] })),
        (t[70] = N),
        (t[71] = P),
        (t[72] = j),
        (t[73] = M),
        (t[74] = F))
      : (F = t[74]),
    F
  );
}
function sn() {}
function cn(e) {
  return { character: e.lineCharStart, line: e.lineNumber - 1 };
}
function ln(e) {
  let t = e.find((e) => e instanceof HTMLElement && e.dataset.char != null),
    n = e.find((e) => e instanceof HTMLElement && e.dataset.line != null);
  return t == null || n == null ? null : _t(t, n);
}
function un(e) {
  if (e == null) return null;
  let t = [e];
  for (let e = 0; e < t.length; e += 1) {
    let n = t[e],
      r = n?.querySelector(`[data-char]:hover`),
      i = r?.closest(`[data-line]`);
    if (r != null && i != null) return _t(r, i);
    for (let e of n?.querySelectorAll(`*`) ?? [])
      e.shadowRoot != null && t.push(e.shadowRoot);
  }
  return null;
}
function dn(e) {
  let t = (0, fn.c)(61),
    {
      languageFile: n,
      retryEnabled: r,
      surface: i,
      surfaceId: a,
      surfaceRef: c,
    } = e,
    l = pe(s),
    u = G(i.hoverTarget$),
    f;
  t[0] === n.contents
    ? (f = t[1])
    : ((f = o(n.contents)), (t[0] = n.contents), (t[1] = f));
  let p = f,
    m;
  t[2] !== p || t[3] !== n || t[4] !== a
    ? ((m = { contentsHash: p, languageFile: n, surfaceId: a }),
      (t[2] = p),
      (t[3] = n),
      (t[4] = a),
      (t[5] = m))
    : (m = t[5]);
  let { data: h, isLoading: g } = te(jt, m),
    _;
  t[6] === n.path
    ? (_ = t[7])
    : ((_ = Ae(n.path)), (t[6] = n.path), (t[7] = _));
  let v = _,
    y = h == null && !g && r && u != null && u.retryCount < 2,
    b,
    x;
  (t[8] !== h ||
  t[9] !== u ||
  t[10] !== n ||
  t[11] !== r ||
  t[12] !== l ||
  t[13] !== i ||
  t[14] !== c
    ? ((b = () => {
        if (h === void 0 || h != null || !r || u == null || u.retryCount >= 2)
          return;
        let e = setTimeout(() => {
          if (l.get(i.hoverTarget$) !== u) return;
          let e = un(c.current) ?? (u.element.isConnected ? u : null);
          e?.position.line === u.position.line &&
            e.position.character === u.position.character &&
            vt(l, i, n, e, u.retryCount + 1);
        }, mn);
        return () => clearTimeout(e);
      }),
      (x = [h, u, n, r, l, i, c]),
      (t[8] = h),
      (t[9] = u),
      (t[10] = n),
      (t[11] = r),
      (t[12] = l),
      (t[13] = i),
      (t[14] = c),
      (t[15] = b),
      (t[16] = x))
    : ((b = t[15]), (x = t[16])),
    (0, pn.useEffect)(b, x));
  let C;
  t[17] !== h ||
  t[18] !== u ||
  t[19] !== g ||
  t[20] !== y ||
  t[21] !== l ||
  t[22] !== i.hoverTarget$ ||
  t[23] !== c
    ? ((C = () => {
        if ((h == null && !g && !y) || u == null || u.element.isConnected)
          return;
        let e = un(c.current);
        e?.position.line === u.position.line &&
          e.position.character === u.position.character &&
          l.set(i.hoverTarget$, { ...u, element: e.element });
      }),
      (t[17] = h),
      (t[18] = u),
      (t[19] = g),
      (t[20] = y),
      (t[21] = l),
      (t[22] = i.hoverTarget$),
      (t[23] = c),
      (t[24] = C))
    : (C = t[24]);
  let w;
  (t[25] !== h ||
  t[26] !== u ||
  t[27] !== g ||
  t[28] !== y ||
  t[29] !== l ||
  t[30] !== i ||
  t[31] !== c
    ? ((w = [h, u, g, y, l, i, c]),
      (t[25] = h),
      (t[26] = u),
      (t[27] = g),
      (t[28] = y),
      (t[29] = l),
      (t[30] = i),
      (t[31] = c),
      (t[32] = w))
    : (w = t[32]),
    (0, pn.useEffect)(C, w));
  let T, E;
  if (
    (t[33] !== h ||
    t[34] !== u ||
    t[35] !== g ||
    t[36] !== y ||
    t[37] !== n.contents
      ? ((T = () => {
          if ((h == null && !g && !y) || u == null || u.contents !== n.contents)
            return;
          let e = u.element;
          return (
            St(e, !0),
            () => {
              St(e, !1);
            }
          );
        }),
        (E = [h, u, g, y, n.contents]),
        (t[33] = h),
        (t[34] = u),
        (t[35] = g),
        (t[36] = y),
        (t[37] = n.contents),
        (t[38] = T),
        (t[39] = E))
      : ((T = t[38]), (E = t[39])),
    (0, pn.useEffect)(T, E),
    (h == null && !g && !y) || u == null || u.contents !== n.contents)
  )
    return null;
  let D;
  t[40] !== l || t[41] !== i
    ? ((D = (e) => {
        e || xt(l, i);
      }),
      (t[40] = l),
      (t[41] = i),
      (t[42] = D))
    : (D = t[42]);
  let O;
  t[43] === i ? (O = t[44]) : ((O = () => bt(i)), (t[43] = i), (t[44] = O));
  let k;
  t[45] !== u.element || t[46] !== l || t[47] !== i
    ? ((k = () => yt(l, i, u.element)),
      (t[45] = u.element),
      (t[46] = l),
      (t[47] = i),
      (t[48] = k))
    : (k = t[48]);
  let A;
  t[49] !== h || t[50] !== v
    ? ((A =
        h == null
          ? (0, Q.jsxs)(`div`, {
              className: `flex items-center gap-2 text-sm text-secondary select-none`,
              role: `status`,
              children: [
                (0, Q.jsx)(d, { as: `span`, className: `icon-xxs` }),
                (0, Q.jsx)(S, {
                  id: `review.fileLanguage.hover.loading`,
                  defaultMessage: `Loading type information…`,
                  description: `Status shown in a code hover while type information is loading from a language server`,
                }),
              ],
            })
          : (0, Q.jsx)(Vt, {
              hover: h,
              language: v === `tsx` ? `typescript` : v,
            })),
      (t[49] = h),
      (t[50] = v),
      (t[51] = A))
    : (A = t[51]);
  let j;
  t[52] !== O || t[53] !== k || t[54] !== A
    ? ((j = (0, Q.jsx)(`div`, {
        onPointerEnter: O,
        onPointerLeave: k,
        children: A,
      })),
      (t[52] = O),
      (t[53] = k),
      (t[54] = A),
      (t[55] = j))
    : (j = t[55]);
  let M;
  t[56] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, Q.jsx)(`span`, { "aria-hidden": !0 })), (t[56] = M))
    : (M = t[56]);
  let N;
  return (
    t[57] !== u.element || t[58] !== D || t[59] !== j
      ? ((N = (0, Q.jsx)(F, {
          disableHoverOpen: !0,
          forceMount: !0,
          interactive: !0,
          open: !0,
          onOpenChange: D,
          positioningElement: u.element,
          side: `top`,
          tooltipContent: j,
          variant: `rich`,
          children: M,
        })),
        (t[57] = u.element),
        (t[58] = D),
        (t[59] = j),
        (t[60] = N))
      : (N = t[60]),
    N
  );
}
var fn, pn, Q, mn;
function hn() {
  return (hn = e(() => {
    ((fn = W()),
      B(),
      (pn = R()),
      C(),
      h(),
      k(),
      T(),
      O(),
      Bt(),
      It(),
      Mt(),
      Ke(),
      Wt(),
      Qt(),
      rn(),
      (Q = z()),
      (mn = 500));
  }))();
}
function gn(e) {
  let t = (0, wn.c)(56),
    {
      cwd: n,
      hostId: r,
      onSelectFile: i,
      path: a,
      pathActions: o,
      trailingContent: s,
      workspaceRoot: c,
    } = e,
    l = M(),
    u,
    d,
    f,
    p,
    h,
    _,
    v,
    y,
    b,
    x,
    S,
    C,
    w,
    T;
  if (
    t[0] !== n ||
    t[1] !== r ||
    t[2] !== l ||
    t[3] !== i ||
    t[4] !== a ||
    t[5] !== c
  ) {
    _ = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e =
        a == null ? [xn(c ?? n)] : Ne({ cwd: n, path: a, workspaceRoot: c });
      if (e.length === 0) {
        _ = null;
        break bb0;
      }
      let o = e.join(`/`),
        s = a == null ? o : ue(Pe({ cwd: n, path: a, workspaceRoot: c })),
        E;
      t[20] !== n || t[21] !== a || t[22] !== c
        ? ((E =
            a == null || c == null
              ? null
              : Ie({ cwd: n, path: a, workspaceRoot: c })),
          (t[20] = n),
          (t[21] = a),
          (t[22] = c),
          (t[23] = E))
        : (E = t[23]);
      let D = E;
      ((d = ge),
        (p = `group`),
        (h = `compact`),
        (C = `file-path`),
        (w = !0),
        (T = !0),
        (u = we),
        (S = `flex min-w-0 items-center`),
        t[24] === l
          ? (b = t[25])
          : ((b = l.formatMessage({
              id: `review.fileSource.breadcrumb.ariaLabel`,
              defaultMessage: `File path`,
              description: `Accessible label for breadcrumbs above a workspace file preview`,
            })),
            (t[24] = l),
            (t[25] = b)),
        (x = `hide-scrollbar flex h-full min-w-0 flex-row-reverse items-center overflow-x-auto px-2`),
        (f = `flex flex-1 items-center gap-1 text-sm text-secondary select-text`),
        (v = (e) => {
          let t = Cn(e.currentTarget);
          t != null &&
            (e.preventDefault(),
            e.clipboardData.setData(`text/plain`, t === o ? s : t));
        }),
        (y = e.map((t, n) => {
          let a = n === e.length - 1,
            o = D?.[n],
            s = m(`whitespace-nowrap`, a && `font-medium text-default`);
          return (0, $.jsxs)(
            `li`,
            {
              className: `flex shrink-0 items-center gap-1`,
              children: [
                o == null || r == null || i == null || c == null
                  ? (0, $.jsx)(`span`, { className: s, children: t })
                  : (0, $.jsx)(_n, {
                      activePath: o.activePath,
                      directoryPath: o.directoryPath,
                      hostId: r,
                      shouldExpandActivePath: !a,
                      label: t,
                      labelClassName: s,
                      onSelectFile: i,
                      root: c,
                    }),
                a
                  ? null
                  : (0, $.jsx)(me, {
                      className: `shrink-0 text-tertiary`,
                      legacyIcon: A,
                      asset16: g,
                      legacyClassName: `icon-2xs`,
                      "aria-hidden": !0,
                    }),
              ],
            },
            `${n}:${t}`,
          );
        })));
    }
    ((t[0] = n),
      (t[1] = r),
      (t[2] = l),
      (t[3] = i),
      (t[4] = a),
      (t[5] = c),
      (t[6] = u),
      (t[7] = d),
      (t[8] = f),
      (t[9] = p),
      (t[10] = h),
      (t[11] = _),
      (t[12] = v),
      (t[13] = y),
      (t[14] = b),
      (t[15] = x),
      (t[16] = S),
      (t[17] = C),
      (t[18] = w),
      (t[19] = T));
  } else
    ((u = t[6]),
      (d = t[7]),
      (f = t[8]),
      (p = t[9]),
      (h = t[10]),
      (_ = t[11]),
      (v = t[12]),
      (y = t[13]),
      (b = t[14]),
      (x = t[15]),
      (S = t[16]),
      (C = t[17]),
      (w = t[18]),
      (T = t[19]));
  if (_ !== Symbol.for(`react.early_return_sentinel`)) return _;
  let E;
  t[26] !== f || t[27] !== v || t[28] !== y
    ? ((E = (0, $.jsx)(`ol`, { className: f, onCopy: v, children: y })),
      (t[26] = f),
      (t[27] = v),
      (t[28] = y),
      (t[29] = E))
    : (E = t[29]);
  let D;
  t[30] !== E || t[31] !== b || t[32] !== x
    ? ((D = (0, $.jsx)(`nav`, { "aria-label": b, className: x, children: E })),
      (t[30] = E),
      (t[31] = b),
      (t[32] = x),
      (t[33] = D))
    : (D = t[33]);
  let O;
  t[34] !== u || t[35] !== D || t[36] !== S
    ? ((O = (0, $.jsx)(u, { className: S, children: D })),
      (t[34] = u),
      (t[35] = D),
      (t[36] = S),
      (t[37] = O))
    : (O = t[37]);
  let k;
  t[38] !== O || t[39] !== C || t[40] !== w || t[41] !== T
    ? ((k = { id: C, allowShrink: w, grow: T, content: O }),
      (t[38] = O),
      (t[39] = C),
      (t[40] = w),
      (t[41] = T),
      (t[42] = k))
    : (k = t[42]);
  let j;
  t[43] === o
    ? (j = t[44])
    : ((j = { id: `path-actions`, content: o }), (t[43] = o), (t[44] = j));
  let N;
  t[45] === s
    ? (N = t[46])
    : ((N = { id: `file-actions`, content: s }), (t[45] = s), (t[46] = N));
  let P;
  t[47] !== k || t[48] !== j || t[49] !== N
    ? ((P = [k, j, N]), (t[47] = k), (t[48] = j), (t[49] = N), (t[50] = P))
    : (P = t[50]);
  let F;
  return (
    t[51] !== d || t[52] !== p || t[53] !== h || t[54] !== P
      ? ((F = (0, $.jsx)(d, { className: p, density: h, leading: P })),
        (t[51] = d),
        (t[52] = p),
        (t[53] = h),
        (t[54] = P),
        (t[55] = F))
      : (F = t[55]),
    F
  );
}
function _n(e) {
  let t = (0, wn.c)(29),
    {
      activePath: n,
      directoryPath: r,
      hostId: i,
      shouldExpandActivePath: a,
      label: o,
      labelClassName: s,
      onSelectFile: c,
      root: l,
    } = e,
    [u, d] = (0, Tn.useState)(!1),
    f;
  t[0] === l ? (f = t[1]) : ((f = H(l)), (t[0] = l), (t[1] = f));
  let p = a ? `workspace` : `file`,
    h;
  t[2] !== n || t[3] !== l
    ? ((h = n == null ? l : I(l, ...n.split(`/`))),
      (t[2] = n),
      (t[3] = l),
      (t[4] = h))
    : (h = t[4]);
  let g;
  t[5] === s
    ? (g = t[6])
    : ((g = m(
        s,
        `cursor-interaction outline-none hover:text-default focus-visible:ring-2 focus-visible:ring-ring`,
      )),
      (t[5] = s),
      (t[6] = g));
  let _;
  t[7] !== o || t[8] !== g
    ? ((_ = (0, $.jsx)(re, {
        asChild: !0,
        children: (0, $.jsx)(`button`, {
          type: `button`,
          className: g,
          children: o,
        }),
      })),
      (t[7] = o),
      (t[8] = g),
      (t[9] = _))
    : (_ = t[9]);
  let v;
  t[10] !== i || t[11] !== f || t[12] !== p || t[13] !== h || t[14] !== _
    ? ((v = (0, $.jsx)(Xe, {
        cwd: f,
        hostId: i,
        openMode: p,
        path: h,
        children: _,
      })),
      (t[10] = i),
      (t[11] = f),
      (t[12] = p),
      (t[13] = h),
      (t[14] = _),
      (t[15] = v))
    : (v = t[15]);
  let y;
  t[16] === c
    ? (y = t[17])
    : ((y = (e, t) => {
        (d(!1), c(e, t));
      }),
      (t[16] = c),
      (t[17] = y));
  let b;
  t[18] !== n ||
  t[19] !== r ||
  t[20] !== i ||
  t[21] !== l ||
  t[22] !== a ||
  t[23] !== y
    ? ((b = (0, $.jsx)(xe, {
        className: `h-80`,
        opaque: !0,
        sideOffset: 1,
        size: `large`,
        children: (0, $.jsx)(vn, {
          activePath: n,
          directoryPath: r,
          hostId: i,
          shouldExpandActivePath: a,
          onSelectFile: y,
          root: l,
        }),
      })),
      (t[18] = n),
      (t[19] = r),
      (t[20] = i),
      (t[21] = l),
      (t[22] = a),
      (t[23] = y),
      (t[24] = b))
    : (b = t[24]);
  let x;
  return (
    t[25] !== u || t[26] !== v || t[27] !== b
      ? ((x = (0, $.jsxs)(Se, { open: u, onOpenChange: d, children: [v, b] })),
        (t[25] = u),
        (t[26] = v),
        (t[27] = b),
        (t[28] = x))
      : (x = t[28]),
    x
  );
}
function vn(e) {
  let t = (0, wn.c)(39),
    {
      activePath: n,
      directoryPath: r,
      hostId: a,
      shouldExpandActivePath: o,
      onSelectFile: s,
      root: c,
    } = e,
    l;
  t[0] !== n || t[1] !== r
    ? ((l = n == null ? null : yn(n, r)), (t[0] = n), (t[1] = r), (t[2] = l))
    : (l = t[2]);
  let u = l,
    d;
  t[3] !== u || t[4] !== o
    ? ((d = () => (o && u != null ? [u] : [])),
      (t[3] = u),
      (t[4] = o),
      (t[5] = d))
    : (d = t[5]);
  let [f, p] = (0, Tn.useState)(d),
    m;
  if (t[6] !== r || t[7] !== f) {
    let e;
    (t[9] === r
      ? (e = t[10])
      : ((e = (e) => bn(e, r)), (t[9] = r), (t[10] = e)),
      (m = f.map(e)),
      (t[6] = r),
      (t[7] = f),
      (t[8] = m));
  } else m = t[8];
  let h;
  t[11] !== r || t[12] !== a || t[13] !== c || t[14] !== m
    ? ((h = {
        directoryPath: r,
        expandedPaths: m,
        hostId: a,
        includeHidden: !0,
        refreshKey: void 0,
        workspaceRoot: c,
      }),
      (t[11] = r),
      (t[12] = a),
      (t[13] = c),
      (t[14] = m),
      (t[15] = h))
    : (h = t[15]);
  let { error: g, files: _, isLoading: v } = te(We, h),
    y;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (e) => {
        p((t) => (Sn(t, e) ? t : e));
      }),
      (t[16] = y))
    : (y = t[16]);
  let b = U(y),
    x;
  t[17] !== r || t[18] !== s || t[19] !== c
    ? ((x = (e) => {
        let t = e[0];
        t == null || t.endsWith(`/`) || s(i(c, bn(t, r)), { isPreview: !0 });
      }),
      (t[17] = r),
      (t[18] = s),
      (t[19] = c),
      (t[20] = x))
    : (x = t[20]);
  let C = U(x);
  if (g != null) {
    let e;
    return (
      t[21] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(ie.Message, {
            role: `alert`,
            tone: `error`,
            children: (0, $.jsx)(S, {
              id: `review.fileSource.breadcrumb.directoryError`,
              defaultMessage: `Couldn't load folder contents`,
              description: `Error shown when a file path breadcrumb tree cannot load`,
            }),
          })),
          (t[21] = e))
        : (e = t[21]),
      e
    );
  }
  if (v) {
    let e;
    return (
      t[22] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(ie.Message, {
            role: `status`,
            children: (0, $.jsx)(S, {
              id: `review.fileSource.breadcrumb.loadingDirectory`,
              defaultMessage: `Loading…`,
              description: `Loading state in a file path breadcrumb tree`,
            }),
          })),
          (t[22] = e))
        : (e = t[22]),
      e
    );
  }
  if (_.length === 0) {
    let e;
    return (
      t[23] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(ie.Message, {
            children: (0, $.jsx)(S, {
              id: `review.fileSource.breadcrumb.emptyDirectory`,
              defaultMessage: `This folder is empty`,
              description: `Empty state in a file path breadcrumb tree`,
            }),
          })),
          (t[23] = e))
        : (e = t[23]),
      e
    );
  }
  let w;
  t[24] === c ? (w = t[25]) : ((w = H(c)), (t[24] = c), (t[25] = w));
  let T;
  if (t[26] !== r || t[27] !== _) {
    let e;
    (t[29] === r
      ? (e = t[30])
      : ((e = (e) => ({
          displayPath: yn(e, r),
          path: e.endsWith(`/`) ? e.slice(0, -1) : e,
        })),
        (t[29] = r),
        (t[30] = e)),
      (T = _.map(e)),
      (t[26] = r),
      (t[27] = _),
      (t[28] = T));
  } else T = t[28];
  let E;
  return (
    t[31] !== u ||
    t[32] !== f ||
    t[33] !== b ||
    t[34] !== C ||
    t[35] !== a ||
    t[36] !== w ||
    t[37] !== T
      ? ((E = (0, $.jsx)(`div`, {
          className: `h-full min-h-0 w-full`,
          children: (0, $.jsx)(Je, {
            cwd: w,
            hostId: a,
            initialExpandedPaths: f,
            onExpandedPathsChange: b,
            onSelectionChange: C,
            paths: T,
            revealSelectedPath: !0,
            revealSelectedPathScrollOffset: `center`,
            selectedPath: u,
            surface: `dropdown`,
          }),
        })),
        (t[31] = u),
        (t[32] = f),
        (t[33] = b),
        (t[34] = C),
        (t[35] = a),
        (t[36] = w),
        (t[37] = T),
        (t[38] = E))
      : (E = t[38]),
    E
  );
}
function yn(e, t) {
  let n = t == null ? `` : `${t}/`;
  return e.slice(n.length);
}
function bn(e, t) {
  let n = e.endsWith(`/`) ? e.slice(0, -1) : e;
  return t == null ? n : `${t}/${n}`;
}
function xn(e) {
  return ue(e ?? ``).match(/^\/?([a-z]:)(?:\/|$)/i)?.[1] ?? `/`;
}
function Sn(e, t) {
  return e.length === t.length && e.every((e, n) => e === t[n]);
}
function Cn(e) {
  let t = e.ownerDocument.getSelection();
  if (t == null || t.rangeCount === 0) return null;
  let n = t.getRangeAt(0);
  if (n.collapsed || !e.contains(n.commonAncestorContainer)) return null;
  let r = n.cloneContents().querySelectorAll(`li`);
  return (
    (r.length === 0
      ? n.toString()
      : Array.from(r, (e) => e.textContent ?? ``)
          .filter((e) => e.length > 0)
          .join(`/`)) || null
  );
}
var wn, Tn, $;
function En() {
  return (En = e(() => {
    ((wn = W()),
      b(),
      N(),
      B(),
      Te(),
      (Tn = R()),
      C(),
      ye(),
      _e(),
      L(),
      qe(),
      Ge(),
      Ye(),
      Ee(),
      l(),
      ae(),
      u(),
      Fe(),
      ($ = z()));
  }))();
}
export {
  Y as a,
  lt as c,
  Qe as d,
  hn as i,
  $e as l,
  En as n,
  ut as o,
  an as r,
  nt as s,
  gn as t,
  tt as u,
};
//# sourceMappingURL=review-file-source-breadcrumb-919495f65aff.js.map
