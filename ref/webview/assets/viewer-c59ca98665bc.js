import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  GJt as n,
  Hcn as r,
  IE as i,
  KJt as a,
  KT as o,
  ME as s,
  Nin as c,
  O6 as l,
  Oin as u,
  PE as d,
  Rin as f,
  Ucn as p,
  ZS as m,
  _7t as h,
  cfn as g,
  dE as _,
  eC as v,
  eln as y,
  f7t as b,
  m7t as x,
  pE as S,
  qT as C,
  sfn as w,
  tC as T,
  vtt as E,
  y7t as ee,
} from "./app-shared-122c56612a72.js";
import {
  Akn as te,
  Nkn as ne,
  Wxn as re,
  Ykn as ie,
  dDt as D,
  fDt as ae,
  iAn as oe,
  uDt as se,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as ce,
  t as le,
} from "./thread-scroll-controller-context-value-de2c61d97741.js";
import {
  a as ue,
  i as de,
  n as fe,
  o as O,
  r as pe,
  s as me,
  t as he,
} from "./chatgpt-conversation-turn-content-89b0b01b4e85.js";
var k, A, j, M, N, ge, _e, P;
function F() {
  return (F = e(() => {
    ((k = `_wide_iza75_3`),
      (A = `_cards_iza75_8`),
      (j = `_card_iza75_8`),
      (M = `_single_iza75_18`),
      (N = `_generatingRail_iza75_26`),
      (ge = `_mobile_iza75_30`),
      (_e = `_mobileFooter_iza75_34`),
      (P = {
        wide: k,
        cards: A,
        card: j,
        single: M,
        generatingRail: N,
        mobile: ge,
        mobileFooter: _e,
      }));
  }))();
}
function ve(e) {
  let t = (0, ye.c)(18),
    { children: n, hasVisibleResponse: i, isGenerationActive: a } = e,
    o = (0, I.useRef)(null),
    s = S(),
    [c, l] = (0, I.useState)(null),
    u,
    d;
  (t[0] === s
    ? ((u = t[1]), (d = t[2]))
    : ((u = () => {
        let e = o.current,
          t = e?.ownerDocument.defaultView;
        if (e == null || t == null) return;
        let n = de(e),
          r = () => {
            let r = e.offsetHeight,
              i = n?.clientHeight ?? t.innerHeight / s,
              a = n == null ? 0 : ue(n, null, s),
              o =
                n == null
                  ? 0
                  : Number.parseFloat(
                      t.getComputedStyle(n).scrollPaddingBottom,
                    ) || 0,
              c = a + (i - a - o - r) / 2;
            l((e) =>
              e?.top === c && e.height === r ? e : { top: c, height: r },
            );
          },
          i = new ResizeObserver(r);
        (i.observe(e), n != null && i.observe(n));
        let a = new MutationObserver(r);
        return (
          n != null &&
            a.observe(n, { attributes: !0, attributeFilter: [`style`] }),
          t.addEventListener(`resize`, r),
          r(),
          () => {
            (i.disconnect(),
              a.disconnect(),
              t.removeEventListener(`resize`, r));
          }
        );
      }),
      (d = [s]),
      (t[0] = s),
      (t[1] = u),
      (t[2] = d)),
    (0, I.useEffect)(u, d));
  let f = i && c != null && c.height > 0,
    p = a && P.generatingRail,
    m;
  t[3] === p
    ? (m = t[4])
    : ((m = r(`relative min-w-0`, p)), (t[3] = p), (t[4] = m));
  let h = !f && `pointer-events-none invisible`,
    g;
  t[5] === h
    ? (g = t[6])
    : ((g = r(
        `sticky mx-auto w-full max-w-68 overflow-hidden rounded-3xl border border-default bg-surface shadow-sm`,
        h,
      )),
      (t[5] = h),
      (t[6] = g));
  let _ = !f,
    v = !f,
    y = c?.top ?? 0,
    b;
  t[7] === y ? (b = t[8]) : ((b = { top: y }), (t[7] = y), (t[8] = b));
  let x;
  t[9] !== n || t[10] !== b || t[11] !== g || t[12] !== _ || t[13] !== v
    ? ((x = (0, L.jsx)(`div`, {
        ref: o,
        className: g,
        "aria-hidden": _,
        inert: v,
        style: b,
        children: n,
      })),
      (t[9] = n),
      (t[10] = b),
      (t[11] = g),
      (t[12] = _),
      (t[13] = v),
      (t[14] = x))
    : (x = t[14]);
  let C;
  return (
    t[15] !== x || t[16] !== m
      ? ((C = (0, L.jsx)(`div`, { className: m, children: x })),
        (t[15] = x),
        (t[16] = m),
        (t[17] = C))
      : (C = t[17]),
    C
  );
}
var ye, I, L;
function be() {
  return (be = e(() => {
    ((ye = w()), p(), (I = g()), _(), O(), F(), (L = y()));
  }))();
}
function xe(e) {
  let t = (0, R.c)(24),
    { activeId: n, comparison: i, groupId: a, isDesktop: o, onChange: l } = e,
    u = f(),
    d = o
      ? `h-9 w-fit gap-1`
      : `h-11 w-54 rounded-full bg-surface-secondary p-1`,
    p;
  t[0] === d
    ? (p = t[1])
    : ((p = r(`flex items-stretch`, d)), (t[0] = d), (t[1] = p));
  let m;
  t[2] === u
    ? (m = t[3])
    : ((m = u.formatMessage({
        id: `chatgptConversations.paragen.chooseResponse`,
        defaultMessage: `Choose a response to review`,
        description: `Accessible label of the control that switches which ChatGPT answer is displayed without submitting a preference`,
      })),
      (t[2] = u),
      (t[3] = m));
  let h;
  t[4] !== n || t[5] !== i.variants || t[6] !== l
    ? ((h = (e) => {
        if (
          ![
            `ArrowLeft`,
            `ArrowRight`,
            `ArrowUp`,
            `ArrowDown`,
            `Home`,
            `End`,
          ].includes(e.key)
        )
          return;
        e.preventDefault();
        let t = +(i.variants[0].id === n);
        (e.key === `Home` && (t = 0),
          e.key === `End` && (t = 1),
          l(i.variants[t].id),
          e.currentTarget.querySelectorAll(`[role="radio"]`)[t]?.focus());
      }),
      (t[4] = n),
      (t[5] = i.variants),
      (t[6] = l),
      (t[7] = h))
    : (h = t[7]);
  let g;
  if (
    t[8] !== n ||
    t[9] !== i.variants ||
    t[10] !== a ||
    t[11] !== o ||
    t[12] !== l
  ) {
    let e;
    (t[14] !== n || t[15] !== a || t[16] !== o || t[17] !== l
      ? ((e = (e, t) =>
          (0, z.jsx)(
            s,
            {
              id: `${a}-option-${t + 1}`,
              className: r(!o && `min-w-0 flex-1 justify-center`),
              color: e.id === n ? `segmentedInsetSelected` : `ghostActive`,
              size: `dialog`,
              role: `radio`,
              "aria-checked": e.id === n,
              "aria-controls": `${a}-panel-${t + 1}`,
              tabIndex: e.id === n ? 0 : -1,
              onClick: () => l(e.id),
              children: (0, z.jsx)(c, {
                id: `chatgptConversations.paragen.optionNumber`,
                defaultMessage: `Option {number, number}`,
                description: `Short label for one of two generated ChatGPT answers; number is 1 or 2`,
                values: { number: t + 1 },
              }),
            },
            e.id,
          )),
        (t[14] = n),
        (t[15] = a),
        (t[16] = o),
        (t[17] = l),
        (t[18] = e))
      : (e = t[18]),
      (g = i.variants.map(e)),
      (t[8] = n),
      (t[9] = i.variants),
      (t[10] = a),
      (t[11] = o),
      (t[12] = l),
      (t[13] = g));
  } else g = t[13];
  let _;
  return (
    t[19] !== p || t[20] !== m || t[21] !== h || t[22] !== g
      ? ((_ = (0, z.jsx)(`div`, {
          className: p,
          role: `radiogroup`,
          tabIndex: -1,
          "aria-label": m,
          onKeyDown: h,
          children: g,
        })),
        (t[19] = p),
        (t[20] = m),
        (t[21] = h),
        (t[22] = g),
        (t[23] = _))
      : (_ = t[23]),
    _
  );
}
var R, z;
function B() {
  return (B = e(() => {
    ((R = w()), p(), u(), d(), (z = y()));
  }))();
}
function Se(e) {
  let t = (0, De.c)(163),
    {
      comparison: n,
      error: i,
      isGenerationActive: a,
      isSubmitting: o,
      compact: u,
      portalContainer: d,
      onPrefer: p,
      onSkip: h,
      renderResponse: g,
    } = e,
    _ = u !== void 0 && u,
    y = f(),
    b = S(),
    x = (0, V.use)(le),
    w = C(`(min-width: 1280px)`) && !_,
    T = (0, V.useId)(),
    E = (0, V.useId)(),
    [ee, te] = (0, V.useState)(n.variants[0].id),
    ne = (0, V.useRef)(null),
    re = (0, V.useRef)(null),
    ie = (0, V.useRef)(null),
    D = (0, V.useRef)(null),
    ae;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = new Map()), (t[0] = ae))
    : (ae = t[0]);
  let oe = (0, V.useRef)(ae),
    se,
    ce;
  (t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((se = () => () => {
        D.current != null &&
          D.current.window.cancelAnimationFrame(D.current.id);
      }),
      (ce = []),
      (t[1] = se),
      (t[2] = ce))
    : ((se = t[1]), (ce = t[2])),
    (0, V.useEffect)(se, ce));
  let fe;
  t[3] !== ee || t[4] !== n.variants
    ? ((fe = n.variants.find((e) => e.id === ee) ?? n.variants[0]),
      (t[3] = ee),
      (t[4] = n.variants),
      (t[5] = fe))
    : (fe = t[5]);
  let O = fe,
    he;
  t[6] === n.variants
    ? (he = t[7])
    : ((he = n.variants.every(we)), (t[6] = n.variants), (t[7] = he));
  let k = he,
    A = k && O.isComplete && !O.isImageGenerationInProgress && !o,
    j;
  t[8] === i
    ? (j = t[9])
    : ((j = i
        ? (0, H.jsx)(`p`, {
            className: `text-sm text-danger`,
            role: `alert`,
            children: (0, H.jsx)(c, {
              id: `chatgptConversations.paragen.submitFailed`,
              defaultMessage: `Could not save your choice. Please try again.`,
              description: `Inline error in the two-response ChatGPT comparison when saving a preference fails; asks the user to retry`,
            }),
          })
        : null),
      (t[8] = i),
      (t[9] = j));
  let M = j,
    N;
  t[10] !== O.id || t[11] !== w || t[12] !== x || t[13] !== b
    ? ((N = (e) => {
        if (e === O.id) return;
        let t = ne.current,
          n = de(t),
          r = w ? null : re.current;
        (n != null &&
          t != null &&
          oe.current.set(O.id, pe(n, t, ue(n, r, b), b)),
          te(e));
        let i = t?.ownerDocument.defaultView;
        n != null &&
          t != null &&
          i != null &&
          (D.current != null &&
            D.current.window.cancelAnimationFrame(D.current.id),
          (D.current = {
            window: i,
            id: i.requestAnimationFrame(() => {
              ((D.current = null),
                t.isConnected &&
                  me(n, t, oe.current.get(e) ?? 0, ue(n, r, b), b, x));
            }),
          }));
      }),
      (t[10] = O.id),
      (t[11] = w),
      (t[12] = x),
      (t[13] = b),
      (t[14] = N))
    : (N = t[14]);
  let ge = N;
  if (n.treatment !== `mobile_full_width_v1`) {
    let e;
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = r(P.wide, `relative flex flex-col`)), (t[15] = e))
      : (e = t[15]);
    let i;
    t[16] === y
      ? (i = t[17])
      : ((i = y.formatMessage({
          id: `chatgptConversations.paragen.compareLabel`,
          defaultMessage: `Compare responses`,
          description: `Accessible name of the ChatGPT section for comparing two generated answers`,
        })),
        (t[16] = y),
        (t[17] = i));
    let l;
    t[18] === n.treatment
      ? (l = t[19])
      : ((l = (0, H.jsx)(`div`, {
          className: `sticky z-10 bg-surface px-4 text-center text-lg text-pretty select-none max-md:top-(--thread-content-top-inset)`,
          children:
            n.treatment === `personalization`
              ? (0, H.jsx)(c, {
                  id: `chatgptConversations.paragen.personalizationTitle`,
                  defaultMessage: `You're giving feedback on a personalized version of ChatGPT`,
                  description: `Heading above two ChatGPT answers tailored to the individual user; explains why the comparison is shown`,
                })
              : (0, H.jsx)(c, {
                  id: `chatgptConversations.paragen.title`,
                  defaultMessage: `You're giving feedback on a new version of ChatGPT`,
                  description: `Heading above two generated ChatGPT answers; explains that the user is evaluating a new version`,
                }),
        })),
        (t[18] = n.treatment),
        (t[19] = l));
    let u;
    t[20] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((u = (0, H.jsx)(`p`, {
          className: `px-4 pt-1 pb-5 text-center text-sm text-pretty text-secondary select-none`,
          children: (0, H.jsx)(c, {
            id: `chatgptConversations.paragen.subtitle`,
            defaultMessage: `Which response do you prefer? Responses may take a moment to load.`,
            description: `Text under the ChatGPT comparison heading asking the user to choose an answer and explaining that the two responses may still be loading`,
          }),
        })),
        (t[20] = u))
      : (u = t[20]);
    let d;
    t[21] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((d = r(
          P.cards,
          `mx-auto box-content flex min-w-min items-start gap-4 px-4 sm:gap-6`,
        )),
        (t[21] = d))
      : (d = t[21]);
    let f;
    t[22] !== n ||
    t[23] !== a ||
    t[24] !== o ||
    t[25] !== p ||
    t[26] !== k ||
    t[27] !== g
      ? ((f = n.variants.map((e, t) =>
          (0, H.jsxs)(
            `article`,
            {
              "data-paragen-root": !0,
              className: r(
                P.card,
                `@container relative flex min-w-0 flex-1 snap-center flex-col gap-1 rounded-xl border border-default p-4 text-start shadow-sm`,
              ),
              children: [
                (0, H.jsx)(`div`, {
                  className: `mb-1 text-sm font-semibold text-secondary select-none`,
                  children: (0, H.jsx)(Ee, {
                    comparison: n,
                    variant: e,
                    index: t,
                  }),
                }),
                g(e, !0),
                !a && !n.variants[0].isImageGenerationInProgress && k
                  ? (0, H.jsx)(s, {
                      className: `mt-4 self-start`,
                      size: `dialog`,
                      color: `secondary`,
                      disabled: o,
                      onClick: () => p(e.id),
                      children: (0, H.jsx)(Te, {
                        personalized: n.treatment === `personalization`,
                      }),
                    })
                  : null,
              ],
            },
            e.id,
          ),
        )),
        (t[22] = n),
        (t[23] = a),
        (t[24] = o),
        (t[25] = p),
        (t[26] = k),
        (t[27] = g),
        (t[28] = f))
      : (f = t[28]);
    let m;
    t[29] === f
      ? (m = t[30])
      : ((m = (0, H.jsx)(`div`, {
          className: `relative -mb-2 snap-x snap-mandatory overflow-x-auto overflow-y-clip pb-4`,
          "data-paragen-comparison-scroll-root": !0,
          children: (0, H.jsx)(`div`, { className: d, children: f }),
        })),
        (t[29] = f),
        (t[30] = m));
    let h;
    t[31] === M
      ? (h = t[32])
      : ((h =
          M == null
            ? null
            : (0, H.jsx)(`div`, {
                className: `px-4 text-center`,
                children: M,
              })),
        (t[31] = M),
        (t[32] = h));
    let _;
    return (
      t[33] !== i || t[34] !== l || t[35] !== m || t[36] !== h
        ? ((_ = (0, H.jsxs)(`section`, {
            className: e,
            "aria-label": i,
            children: [l, u, m, h],
          })),
          (t[33] = i),
          (t[34] = l),
          (t[35] = m),
          (t[36] = h),
          (t[37] = _))
        : (_ = t[37]),
      _
    );
  }
  let _e = w ? `text-lg leading-6` : `text-xl outline-none`,
    F;
  t[38] === _e
    ? (F = t[39])
    : ((F = r(`font-medium text-pretty`, _e)), (t[38] = _e), (t[39] = F));
  let ye = w ? void 0 : -1,
    I;
  t[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, H.jsx)(c, {
        id: `chatgptConversations.paragen.optionTitle`,
        defaultMessage: `Which option do you prefer?`,
        description: `Heading in the single-answer ChatGPT comparison asking which of two options the user prefers`,
      })),
      (t[40] = I))
    : (I = t[40]);
  let L;
  t[41] !== F || t[42] !== ye
    ? ((L = (0, H.jsx)(`h2`, {
        ref: ie,
        className: F,
        tabIndex: ye,
        children: I,
      })),
      (t[41] = F),
      (t[42] = ye),
      (t[43] = L))
    : (L = t[43]);
  let be = w ? `mt-2` : `mt-1 max-w-sm`,
    R;
  t[44] === be
    ? (R = t[45])
    : ((R = r(`text-sm text-pretty text-secondary`, be)),
      (t[44] = be),
      (t[45] = R));
  let z;
  t[46] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, H.jsx)(c, {
        id: `chatgptConversations.paragen.optionSubtitle`,
        defaultMessage: `Improve your experience by letting us know which option is better.`,
        description: `Supporting text in the ChatGPT response comparison explaining why choosing an option helps`,
      })),
      (t[46] = z))
    : (z = t[46]);
  let B;
  t[47] === R
    ? (B = t[48])
    : ((B = (0, H.jsx)(`p`, { className: R, children: z })),
      (t[47] = R),
      (t[48] = B));
  let Se;
  t[49] !== L || t[50] !== B
    ? ((Se = (0, H.jsxs)(H.Fragment, { children: [L, B] })),
      (t[49] = L),
      (t[50] = B),
      (t[51] = Se))
    : (Se = t[51]);
  let U = Se,
    Oe;
  t[52] !== O.id || t[53] !== ge || t[54] !== n || t[55] !== T || t[56] !== w
    ? ((Oe = (0, H.jsx)(xe, {
        activeId: O.id,
        comparison: n,
        groupId: T,
        isDesktop: w,
        onChange: ge,
      })),
      (t[52] = O.id),
      (t[53] = ge),
      (t[54] = n),
      (t[55] = T),
      (t[56] = w),
      (t[57] = Oe))
    : (Oe = t[57]);
  let W = Oe,
    ke = !w && `flex-1`,
    G;
  t[58] === ke
    ? (G = t[59])
    : ((G = r(`justify-center`, ke)), (t[58] = ke), (t[59] = G));
  let K = w ? `dialog` : `large`,
    q = !A,
    J = !A,
    Ae = A ? void 0 : E,
    Y;
  t[60] !== O.id || t[61] !== p
    ? ((Y = () => p(O.id)), (t[60] = O.id), (t[61] = p), (t[62] = Y))
    : (Y = t[62]);
  let je;
  t[63] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((je = (0, H.jsx)(c, {
        id: `chatgptConversations.paragen.preferOption`,
        defaultMessage: `I prefer this option`,
        description: `Button that submits the currently displayed ChatGPT comparison answer as the user's preference`,
      })),
      (t[63] = je))
    : (je = t[63]);
  let Me;
  t[64] !== G ||
  t[65] !== K ||
  t[66] !== q ||
  t[67] !== J ||
  t[68] !== Ae ||
  t[69] !== Y
    ? ((Me = (0, H.jsx)(s, {
        className: G,
        size: K,
        disabled: q,
        "aria-disabled": J,
        "aria-describedby": Ae,
        onClick: Y,
        children: je,
      })),
      (t[64] = G),
      (t[65] = K),
      (t[66] = q),
      (t[67] = J),
      (t[68] = Ae),
      (t[69] = Y),
      (t[70] = Me))
    : (Me = t[70]);
  let X = Me,
    Ne = !w && `flex-1`,
    Z;
  t[71] === Ne
    ? (Z = t[72])
    : ((Z = r(`justify-center`, Ne)), (t[71] = Ne), (t[72] = Z));
  let Pe = w ? `dialog` : `large`,
    Fe = w ? `ghostSecondary` : `secondary`,
    Ie = !k || o,
    Q;
  t[73] !== O.id || t[74] !== h
    ? ((Q = () => h(O.id)), (t[73] = O.id), (t[74] = h), (t[75] = Q))
    : (Q = t[75]);
  let Le;
  t[76] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Le = (0, H.jsx)(c, {
        id: `chatgptConversations.paragen.skip`,
        defaultMessage: `Skip`,
        description: `Button that dismisses a ChatGPT two-answer comparison without voting and continues with the displayed answer`,
      })),
      (t[76] = Le))
    : (Le = t[76]);
  let Re;
  t[77] !== Z || t[78] !== Pe || t[79] !== Fe || t[80] !== Ie || t[81] !== Q
    ? ((Re = (0, H.jsx)(s, {
        className: Z,
        size: Pe,
        color: Fe,
        disabled: Ie,
        onClick: Q,
        children: Le,
      })),
      (t[77] = Z),
      (t[78] = Pe),
      (t[79] = Fe),
      (t[80] = Ie),
      (t[81] = Q),
      (t[82] = Re))
    : (Re = t[82]);
  let ze = Re,
    Be;
  if (
    t[83] !== O.id ||
    t[84] !== n.variants ||
    t[85] !== T ||
    t[86] !== w ||
    t[87] !== g
  ) {
    let e;
    (t[89] !== O.id ||
    t[90] !== n.variants[0].hasVisibleResponse ||
    t[91] !== T ||
    t[92] !== w ||
    t[93] !== g
      ? ((e = (e, t) =>
          (0, H.jsxs)(
            `div`,
            {
              id: `${T}-panel-${t + 1}`,
              "aria-hidden": e.id !== O.id || void 0,
              "aria-labelledby": `${T}-option-${t + 1}`,
              role: `region`,
              inert: e.id !== O.id,
              className: r(
                e.id !== O.id &&
                  `pointer-events-none invisible absolute inset-x-0 top-0`,
              ),
              children: [
                w && n.variants[0].hasVisibleResponse
                  ? (0, H.jsx)(`div`, {
                      className: `mb-4 text-sm font-semibold text-secondary select-none`,
                      children: (0, H.jsx)(c, {
                        id: `chatgptConversations.paragen.optionNumber`,
                        defaultMessage: `Option {number, number}`,
                        description: `Short label for one of two generated ChatGPT answers; number is 1 or 2`,
                        values: { number: t + 1 },
                      }),
                    })
                  : null,
                g(e, e.id === O.id),
              ],
            },
            e.id,
          )),
        (t[89] = O.id),
        (t[90] = n.variants[0].hasVisibleResponse),
        (t[91] = T),
        (t[92] = w),
        (t[93] = g),
        (t[94] = e))
      : (e = t[94]),
      (Be = n.variants.map(e)),
      (t[83] = O.id),
      (t[84] = n.variants),
      (t[85] = T),
      (t[86] = w),
      (t[87] = g),
      (t[88] = Be));
  } else Be = t[88];
  let Ve;
  t[95] === Be
    ? (Ve = t[96])
    : ((Ve = (0, H.jsx)(`div`, {
        ref: ne,
        className: `relative min-w-0`,
        "data-paragen-response-start": !0,
        children: Be,
      })),
      (t[95] = Be),
      (t[96] = Ve));
  let He = Ve,
    Ue;
  t[97] !== A || t[98] !== E || t[99] !== k
    ? ((Ue = A
        ? null
        : (0, H.jsx)(`span`, {
            id: E,
            className: `sr-only`,
            "aria-live": `polite`,
            children: k
              ? (0, H.jsx)(c, {
                  id: `chatgptConversations.paragen.waitForResponse`,
                  defaultMessage: `Wait for this response to finish before choosing a preference.`,
                  description: `Screen-reader explanation for the disabled preference button while the visible ChatGPT comparison answer is still generating`,
                })
              : (0, H.jsx)(c, {
                  id: `chatgptConversations.paragen.waitForBoth`,
                  defaultMessage: `Wait for both responses to start before choosing a preference.`,
                  description: `Screen-reader explanation for the disabled preference button before both ChatGPT comparison answers have started`,
                }),
          })),
      (t[97] = A),
      (t[98] = E),
      (t[99] = k),
      (t[100] = Ue))
    : (Ue = t[100]);
  let We = Ue;
  if (!w) {
    let e = d == null,
      n;
    t[101] !== O.id || t[102] !== o || t[103] !== h || t[104] !== k
      ? ((n = (e) => {
          !e && k && !o && h(O.id);
        }),
        (t[101] = O.id),
        (t[102] = o),
        (t[103] = h),
        (t[104] = k),
        (t[105] = n))
      : (n = t[105]);
    let i = d != null && `h-full w-full`,
      a;
    t[106] === i
      ? (a = t[107])
      : ((a = r(P.mobile, `flex flex-col bg-surface text-default`, i)),
        (t[106] = i),
        (t[107] = a));
    let s = d == null ? void 0 : Ce,
      u;
    t[108] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((u = (e) => {
          (e.preventDefault(), ie.current?.focus({ preventScroll: !0 }));
        }),
        (t[108] = u))
      : (u = t[108]);
    let f;
    t[109] === s
      ? (f = t[110])
      : ((f = {
          "aria-describedby": void 0,
          onInteractOutside: s,
          onOpenAutoFocus: u,
        }),
        (t[109] = s),
        (t[110] = f));
    let p;
    t[111] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((p = (0, H.jsx)(v, {
          className: `sr-only`,
          children: (0, H.jsx)(c, {
            id: `chatgptConversations.paragen.dialogTitle`,
            defaultMessage: `Compare responses`,
            description: `Screen-reader title for the full-screen ChatGPT response comparison`,
          }),
        })),
        (t[111] = p))
      : (p = t[111]);
    let g;
    t[112] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((g = (0, H.jsx)(l, { className: `mb-5` })), (t[112] = g))
      : (g = t[112]);
    let _;
    t[113] === U
      ? (_ = t[114])
      : ((_ = (0, H.jsxs)(`div`, {
          className: `flex flex-col items-center px-6 pt-8 pb-3 text-center select-none`,
          children: [g, U],
        })),
        (t[113] = U),
        (t[114] = _));
    let y;
    t[115] === W
      ? (y = t[116])
      : ((y = (0, H.jsx)(`div`, {
          ref: re,
          className: `sticky top-0 z-10 flex justify-center bg-surface px-4 py-3`,
          children: W,
        })),
        (t[115] = W),
        (t[116] = y));
    let b;
    t[117] === He
      ? (b = t[118])
      : ((b = (0, H.jsx)(`div`, {
          className: `flex-1 px-4 pt-2 pb-6`,
          children: He,
        })),
        (t[117] = He),
        (t[118] = b));
    let x;
    t[119] !== _ || t[120] !== y || t[121] !== b
      ? ((x = (0, H.jsx)(`div`, {
          className: `min-h-0 flex-1 overflow-y-auto`,
          "data-paragen-scroll-root": !0,
          children: (0, H.jsxs)(`div`, {
            className: `mx-auto flex min-h-full w-full max-w-2xl flex-col`,
            children: [_, y, b],
          }),
        })),
        (t[119] = _),
        (t[120] = y),
        (t[121] = b),
        (t[122] = x))
      : (x = t[122]);
    let S;
    t[123] === M
      ? (S = t[124])
      : ((S =
          M == null
            ? null
            : (0, H.jsx)(`div`, { className: `px-8 pt-3`, children: M })),
        (t[123] = M),
        (t[124] = S));
    let C;
    t[125] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((C = r(P.mobileFooter, `flex px-8`)), (t[125] = C))
      : (C = t[125]);
    let w;
    t[126] !== We || t[127] !== X || t[128] !== ze
      ? ((w = (0, H.jsxs)(`div`, { className: C, children: [ze, X, We] })),
        (t[126] = We),
        (t[127] = X),
        (t[128] = ze),
        (t[129] = w))
      : (w = t[129]);
    let T;
    t[130] !== S || t[131] !== w
      ? ((T = (0, H.jsxs)(`div`, {
          className: `shrink-0 border-t border-transparent`,
          children: [S, w],
        })),
        (t[130] = S),
        (t[131] = w),
        (t[132] = T))
      : (T = t[132]);
    let E;
    return (
      t[133] !== d ||
      t[134] !== e ||
      t[135] !== n ||
      t[136] !== a ||
      t[137] !== f ||
      t[138] !== x ||
      t[139] !== T
        ? ((E = (0, H.jsxs)(m, {
            modal: e,
            open: !0,
            onOpenChange: n,
            unstyledContent: !0,
            viewportSized: !0,
            portalContainer: d,
            showDialogClose: !1,
            contentClassName: a,
            contentProps: f,
            children: [p, x, T],
          })),
          (t[133] = d),
          (t[134] = e),
          (t[135] = n),
          (t[136] = a),
          (t[137] = f),
          (t[138] = x),
          (t[139] = T),
          (t[140] = E))
        : (E = t[140]),
      E
    );
  }
  let Ge;
  t[141] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ge = r(P.wide, P.single, `gap-6 px-4`)), (t[141] = Ge))
    : (Ge = t[141]);
  let Ke;
  t[142] === W
    ? (Ke = t[143])
    : ((Ke = (0, H.jsx)(`div`, {
        className: `mt-3 flex justify-center`,
        children: W,
      })),
      (t[142] = W),
      (t[143] = Ke));
  let qe;
  t[144] !== U || t[145] !== Ke
    ? ((qe = (0, H.jsxs)(`div`, {
        className: `px-4 pt-6 pb-3 text-center select-none`,
        children: [U, Ke],
      })),
      (t[144] = U),
      (t[145] = Ke),
      (t[146] = qe))
    : (qe = t[146]);
  let Je;
  t[147] !== We || t[148] !== M || t[149] !== X || t[150] !== ze
    ? ((Je = (0, H.jsxs)(`div`, {
        className: `flex flex-col items-center gap-2 border-t border-default px-5 pt-5 pb-3`,
        children: [M, X, ze, We],
      })),
      (t[147] = We),
      (t[148] = M),
      (t[149] = X),
      (t[150] = ze),
      (t[151] = Je))
    : (Je = t[151]);
  let Ye;
  t[152] !== n.variants[0].hasVisibleResponse ||
  t[153] !== a ||
  t[154] !== qe ||
  t[155] !== Je
    ? ((Ye = (0, H.jsxs)(ve, {
        hasVisibleResponse: n.variants[0].hasVisibleResponse,
        isGenerationActive: a,
        children: [qe, Je],
      })),
      (t[152] = n.variants[0].hasVisibleResponse),
      (t[153] = a),
      (t[154] = qe),
      (t[155] = Je),
      (t[156] = Ye))
    : (Ye = t[156]);
  let $;
  t[157] === He
    ? ($ = t[158])
    : (($ = (0, H.jsx)(`div`, { className: `relative min-w-0`, children: He })),
      (t[157] = He),
      (t[158] = $));
  let Xe;
  t[159] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Xe = (0, H.jsx)(`div`, { "aria-hidden": !0 })), (t[159] = Xe))
    : (Xe = t[159]);
  let Ze;
  return (
    t[160] !== Ye || t[161] !== $
      ? ((Ze = (0, H.jsxs)(`section`, {
          className: Ge,
          children: [Ye, $, Xe],
        })),
        (t[160] = Ye),
        (t[161] = $),
        (t[162] = Ze))
      : (Ze = t[162]),
    Ze
  );
}
function Ce(e) {
  return e.preventDefault();
}
function we(e) {
  return e.messageId != null;
}
function Te(e) {
  let t = (0, De.c)(2),
    { personalized: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = n
          ? (0, H.jsx)(c, {
              id: `chatgptConversations.paragen.continueResponse`,
              defaultMessage: `Continue with this response`,
              description: `Button in a personalized ChatGPT comparison that selects an answer and continues the conversation from it`,
            })
          : (0, H.jsx)(c, {
              id: `chatgptConversations.paragen.preferResponse`,
              defaultMessage: `I prefer this response`,
              description: `Button beneath one of two ChatGPT answers that submits it as the preferred response`,
            })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function Ee(e) {
  let t = (0, De.c)(7),
    { comparison: n, variant: r, index: i } = e;
  if (r.isPcaDisabled != null) {
    let e;
    return (
      t[0] === r.isPcaDisabled
        ? (e = t[1])
        : ((e = r.isPcaDisabled
            ? (0, H.jsx)(c, {
                id: `chatgptConversations.paragen.lessPersonalized`,
                defaultMessage: `Less personalized`,
                description: `Label above the ChatGPT comparison answer with personalization disabled`,
              })
            : (0, H.jsx)(c, {
                id: `chatgptConversations.paragen.morePersonalized`,
                defaultMessage: `More personalized`,
                description: `Label above the ChatGPT comparison answer using personalization`,
              })),
          (t[0] = r.isPcaDisabled),
          (t[1] = e)),
      e
    );
  }
  if (n.treatment === `personalization`) {
    let e;
    return (
      t[2] === r.isOriginal
        ? (e = t[3])
        : ((e = r.isOriginal
            ? (0, H.jsx)(c, {
                id: `chatgptConversations.paragen.originalResponse`,
                defaultMessage: `Original response`,
                description: `Label above the original answer in a personalized ChatGPT comparison`,
              })
            : (0, H.jsx)(c, {
                id: `chatgptConversations.paragen.withoutMemory`,
                defaultMessage: `Without memory`,
                description: `Label above the ChatGPT comparison answer generated without saved memories`,
              })),
          (t[2] = r.isOriginal),
          (t[3] = e)),
      e
    );
  }
  let a = i + 1,
    o = r.displayLabel ? ` ${r.displayLabel}` : ``,
    s;
  return (
    t[4] !== a || t[5] !== o
      ? ((s = (0, H.jsx)(c, {
          id: `chatgptConversations.paragen.responseNumber`,
          defaultMessage: `Response {number, number}{label}`,
          description: `Label above one of two ChatGPT answers; number is 1 or 2, and label is an optional server-provided description including its leading space`,
          values: { number: a, label: o },
        })),
        (t[4] = a),
        (t[5] = o),
        (t[6] = s))
      : (s = t[6]),
    s
  );
}
var De, V, H;
function U() {
  return (U = e(() => {
    ((De = w()),
      p(),
      (V = g()),
      u(),
      _(),
      d(),
      T(),
      E(),
      o(),
      ce(),
      be(),
      B(),
      O(),
      F(),
      (H = y()));
  }))();
}
function Oe(e) {
  let t = (0, K.c)(26),
    {
      comparison: r,
      conversationId: i,
      hostId: a,
      isTemporaryChat: o,
      isWorkConversation: s,
      compact: c,
      portalContainer: l,
      trackTaskViews: u,
    } = e,
    d = u === void 0 || u,
    f = x(n),
    p = h(te, i),
    m = h(ne, i),
    g = h(oe, i),
    _ = h(ie, i);
  if (p == null) return null;
  let v;
  t[0] !== r || t[1] !== i || t[2] !== m || t[3] !== f
    ? ((v = (e, t) => {
        m || ae(f, i, r, t, e).catch(W);
      }),
      (t[0] = r),
      (t[1] = i),
      (t[2] = m),
      (t[3] = f),
      (t[4] = v))
    : (v = t[4]);
  let y = v,
    b = _?.submissionFailed === !0,
    S = g === `streaming`,
    C,
    w;
  t[5] === y
    ? ((C = t[6]), (w = t[7]))
    : ((C = (e) => y(e, `selected`)),
      (w = (e) => y(e, `explicit_skipped`)),
      (t[5] = y),
      (t[6] = C),
      (t[7] = w));
  let T;
  t[8] !== r ||
  t[9] !== i ||
  t[10] !== a ||
  t[11] !== o ||
  t[12] !== s ||
  t[13] !== p ||
  t[14] !== d
    ? ((T = (e, t) =>
        (0, J.jsx)(ke, {
          comparison: r,
          conversationId: i,
          hostId: a,
          isTemporaryChat: o,
          isWorkConversation: s,
          serverId: p,
          trackTaskViews: d && t,
          variant: e,
          visible: t,
        })),
      (t[8] = r),
      (t[9] = i),
      (t[10] = a),
      (t[11] = o),
      (t[12] = s),
      (t[13] = p),
      (t[14] = d),
      (t[15] = T))
    : (T = t[15]);
  let E;
  return (
    t[16] !== c ||
    t[17] !== r ||
    t[18] !== m ||
    t[19] !== l ||
    t[20] !== b ||
    t[21] !== S ||
    t[22] !== C ||
    t[23] !== w ||
    t[24] !== T
      ? ((E = (0, J.jsx)(Se, {
          comparison: r,
          compact: c,
          error: b,
          isGenerationActive: S,
          isSubmitting: m,
          portalContainer: l,
          onPrefer: C,
          onSkip: w,
          renderResponse: T,
        })),
        (t[16] = c),
        (t[17] = r),
        (t[18] = m),
        (t[19] = l),
        (t[20] = b),
        (t[21] = S),
        (t[22] = C),
        (t[23] = w),
        (t[24] = T),
        (t[25] = E))
      : (E = t[25]),
    E
  );
}
function W() {}
function ke(e) {
  let r = (0, K.c)(25),
    {
      comparison: i,
      conversationId: a,
      hostId: o,
      isTemporaryChat: s,
      isWorkConversation: c,
      serverId: l,
      trackTaskViews: u,
      variant: d,
      visible: f,
    } = e,
    p = x(n),
    m = (0, q.useRef)(null);
  ee(null);
  let [h] = (0, q.useState)(Date.now),
    g;
  r[0] !== i || r[1] !== h || r[2] !== p || r[3] !== l
    ? ((g = (e, t, n, r) => {
        D(p, l, i, e, n, r, t, h);
      }),
      (r[0] = i),
      (r[1] = h),
      (r[2] = p),
      (r[3] = l),
      (r[4] = g))
    : (g = r[4]);
  let _ = (0, q.useEffectEvent)(g),
    v;
  r[5] !== _ || r[6] !== d.isComplete || r[7] !== d.messageId || r[8] !== f
    ? ((v = () => {
        let e = m.current,
          t = d.messageId,
          n = d.isComplete;
        if (e == null || t == null) return;
        let r = e.closest(`[data-paragen-root]`) ?? e,
          i = e.ownerDocument,
          a = 0,
          o = () =>
            _(t, n, f && !i.hidden ? a : 0, r.getBoundingClientRect().height),
          s = new IntersectionObserver(
            (e) => {
              let [t] = e;
              ((a = t.isIntersecting ? t.intersectionRatio : 0), o());
            },
            { root: de(e), threshold: Array.from({ length: 11 }, G) },
          ),
          c = new ResizeObserver(o);
        return (
          s.observe(r),
          c.observe(r),
          i.addEventListener(`visibilitychange`, o),
          o(),
          () => {
            (s.disconnect(),
              c.disconnect(),
              i.removeEventListener(`visibilitychange`, o),
              _(t, n, 0, r.getBoundingClientRect().height));
          }
        );
      }),
      (r[5] = _),
      (r[6] = d.isComplete),
      (r[7] = d.messageId),
      (r[8] = f),
      (r[9] = v))
    : (v = r[9]);
  let y;
  (r[10] !== d.isComplete || r[11] !== d.messageId || r[12] !== f
    ? ((y = [d.messageId, d.isComplete, f]),
      (r[10] = d.isComplete),
      (r[11] = d.messageId),
      (r[12] = f),
      (r[13] = y))
    : (y = r[13]),
    (0, q.useEffect)(v, y));
  let b;
  r[14] !== a ||
  r[15] !== o ||
  r[16] !== s ||
  r[17] !== c ||
  r[18] !== u ||
  r[19] !== d.id ||
  r[20] !== d.turns
    ? ((b =
        d.turns.length === 0
          ? (0, J.jsx)(`div`, {
              className: `flex min-h-12 items-center`,
              children: (0, J.jsx)(t, {}),
            })
          : d.turns.map((e) => {
              let { id: t, turn: n } = e;
              return (0, J.jsx)(
                he,
                {
                  conversationId: a,
                  hostId: o,
                  isMostRecentTurn: !1,
                  isTemporaryChat: s,
                  isParagen: !0,
                  isWorkConversation: c,
                  trackTaskViews: u,
                  turn: n,
                  turnId: `${d.id}:${t}`,
                },
                t,
              );
            })),
      (r[14] = a),
      (r[15] = o),
      (r[16] = s),
      (r[17] = c),
      (r[18] = u),
      (r[19] = d.id),
      (r[20] = d.turns),
      (r[21] = b))
    : (b = r[21]);
  let S;
  r[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = null), (r[22] = S))
    : (S = r[22]);
  let C;
  return (
    r[23] === b
      ? (C = r[24])
      : ((C = (0, J.jsxs)(`div`, {
          ref: m,
          className: `min-w-0`,
          children: [b, S],
        })),
        (r[23] = b),
        (r[24] = C)),
    C
  );
}
function G(e, t) {
  return t / 10;
}
var K, q, J;
function Ae() {
  return (Ae = e(() => {
    ((K = w()),
      b(),
      (q = g()),
      i(),
      a(),
      fe(),
      re(),
      O(),
      se(),
      U(),
      (J = y()));
  }))();
}
Ae();
export { Oe as ChatGptParagenViewer };
//# sourceMappingURL=viewer-c59ca98665bc.js.map
