const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./personalization-entry-85c342416a75.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  $un as r,
  Cft as i,
  Din as ee,
  GJt as te,
  HMt as a,
  KJt as o,
  KMt as ne,
  ME as s,
  Nin as c,
  Oin as l,
  PE as u,
  Qun as d,
  Rin as re,
  Sft as f,
  US as ie,
  VMt as p,
  Y5t as m,
  YS as ae,
  ZRt as h,
  ZS as oe,
  Zft as g,
  cC as _,
  cfn as v,
  cft as se,
  eC as ce,
  eln as y,
  f7t as b,
  i7t as le,
  m7t as ue,
  oC as de,
  oft as fe,
  pC as x,
  sfn as S,
  tC as C,
  vtt as w,
  w9 as T,
  y7t as pe,
} from "./app-shared-122c56612a72.js";
import {
  Gft as me,
  Kft as E,
  e1t as D,
  eyn as O,
  n1t as he,
  nw as ge,
  nyn as _e,
  t1t as ve,
  tw as k,
} from "./app-initial-69cd8dbddec5.js";
import { n as A, t as j } from "./persona-7c9307bbd718.js";
import {
  a as M,
  c as N,
  i as ye,
  o as P,
  r as F,
  s as be,
} from "./chatgpt_family-e849ec087b1a.js";
import { n as I, t as L } from "./chatgpt-accent-messages-d36665195d56.js";
function xe(e) {
  let n = (0, Ce.c)(54),
    { accountId: r, onClose: i, onComplete: ee } = e,
    a = ue(te),
    o = re(),
    ne = pe(g),
    { data: l, isError: u, refetch: d } = pe(fe),
    p = he(ve()),
    { setAccountAccent: m } = ge(p),
    [ae, h] = (0, R.useState)(null),
    [v, se] = (0, R.useState)(!1),
    [y, b] = (0, R.useState)(!1),
    [le, x] = (0, R.useState)(null),
    S = ae ?? l?.chatTheme;
  if (ne !== r) return null;
  if (le != null) {
    let e;
    n[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = () => x(null)), (n[0] = e))
      : (e = n[0]);
    let t;
    return (
      n[1] !== le || n[2] !== r || n[3] !== i || n[4] !== ee
        ? ((t = (0, z.jsx)(le, {
            accountId: r,
            onBack: e,
            onClose: i,
            onComplete: ee,
          })),
          (n[1] = le),
          (n[2] = r),
          (n[3] = i),
          (n[4] = ee),
          (n[5] = t))
        : (t = n[5]),
      t
    );
  }
  let C;
  n[6] !== r ||
  n[7] !== u ||
  n[8] !== v ||
  n[9] !== a ||
  n[10] !== S ||
  n[11] !== m ||
  n[12] !== l
    ? ((C = async () => {
        if (!(v || u || S == null || l == null || a.get(g) !== r)) {
          (se(!0), b(!1), S !== l.chatTheme && t(a, be, { accentColor: S }));
          try {
            if ((await m(S), a.get(g) === r)) {
              let e = await Se();
              a.get(g) === r && x(() => e);
            }
          } catch {
            a.get(g) === r && b(!0);
          }
          se(!1);
        }
      }),
      (n[6] = r),
      (n[7] = u),
      (n[8] = v),
      (n[9] = a),
      (n[10] = S),
      (n[11] = m),
      (n[12] = l),
      (n[13] = C))
    : (C = n[13]);
  let w = C,
    T;
  n[14] !== i || n[15] !== v
    ? ((T = (e) => {
        !e && !v && i();
      }),
      (n[14] = i),
      (n[15] = v),
      (n[16] = T))
    : (T = n[16]);
  let E = !v,
    D;
  n[17] === o
    ? (D = n[18])
    : ((D = o.formatMessage({
        id: `chatgpt.pepper.personalization.accent_color.close.button.label`,
        defaultMessage: `Close theme color selection`,
        description: `Accessible label for closing teen theme selection without saving an unconfirmed color`,
      })),
      (n[17] = o),
      (n[18] = D));
  let O;
  n[19] === w
    ? (O = n[20])
    : ((O = (e) => {
        (e.preventDefault(), w());
      }),
      (n[19] = w),
      (n[20] = O));
  let _e;
  n[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_e = (0, z.jsx)(ce, {
        className: `heading-dialog`,
        children: (0, z.jsx)(c, {
          id: `chatgpt.pepper.personalization.accent_color.title`,
          defaultMessage: `Choose a theme color`,
          description: `Heading in teen onboarding where the user chooses an account accent color`,
        }),
      })),
      (n[21] = _e))
    : (_e = n[21]);
  let k;
  n[22] !== u || n[23] !== d
    ? ((k =
        u &&
        (0, z.jsx)(s, {
          type: `button`,
          color: `secondary`,
          onClick: () => void d(),
          children: (0, z.jsx)(c, {
            id: `chatgpt.pepper.personalization.accent_color.retry`,
            defaultMessage: `Couldn’t load your color. Try again`,
            description: `Button that retries loading saved account accent settings in teen onboarding`,
          }),
        })),
      (n[22] = u),
      (n[23] = d),
      (n[24] = k))
    : (k = n[24]);
  let A;
  n[25] !== u || n[26] !== S
    ? ((A =
        !u &&
        S == null &&
        (0, z.jsx)(`p`, {
          role: `status`,
          className: `text-sm text-secondary`,
          children: (0, z.jsx)(c, {
            id: `chatgpt.pepper.personalization.accent_color.loading`,
            defaultMessage: `Loading your color…`,
            description: `Loading state while the saved account accent is fetched for teen onboarding`,
          }),
        })),
      (n[25] = u),
      (n[26] = S),
      (n[27] = A))
    : (A = n[27]);
  let j;
  n[28] !== o || n[29] !== u || n[30] !== v || n[31] !== S || n[32] !== p
    ? ((j =
        !u &&
        S != null &&
        (0, z.jsx)(de, {
          triggerButton: (0, z.jsx)(s, {
            type: `button`,
            color: `secondary`,
            disabled: v,
            "aria-label": o.formatMessage({
              id: `chatgpt.pepper.personalization.accent_color.options.group.label`,
              defaultMessage: `Theme color options`,
              description: `Accessible label for the existing account accent choices in teen onboarding`,
            }),
            children: (0, z.jsx)(c, {
              ...I[S === `black` && p === `dark` ? `white` : S],
            }),
          }),
          children: f.options.map((e) =>
            (0, z.jsx)(
              _.Item,
              {
                onSelect: () => {
                  (h(e), b(!1));
                },
                children: (0, z.jsxs)(`span`, {
                  className: `flex items-center gap-2`,
                  children: [
                    (0, z.jsx)(`span`, {
                      "aria-hidden": !0,
                      className: `size-3 shrink-0 rounded-full border border-default`,
                      style: { backgroundColor: me(e, p) },
                    }),
                    (0, z.jsx)(c, {
                      ...I[e === `black` && p === `dark` ? `white` : e],
                    }),
                  ],
                }),
              },
              e,
            ),
          ),
        })),
      (n[28] = o),
      (n[29] = u),
      (n[30] = v),
      (n[31] = S),
      (n[32] = p),
      (n[33] = j))
    : (j = n[33]);
  let M;
  n[34] === y
    ? (M = n[35])
    : ((M =
        y &&
        (0, z.jsx)(`p`, {
          role: `alert`,
          className: `text-sm text-secondary`,
          children: (0, z.jsx)(c, {
            id: `chatgpt.pepper.personalization.accent_color.continue.error`,
            defaultMessage: `We couldn’t continue. Try again`,
            description: `Error when saving an account color or loading the next voice selection step fails; the user can retry Continue`,
          }),
        })),
      (n[34] = y),
      (n[35] = M));
  let N = u || S == null,
    ye;
  n[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ye = (0, z.jsx)(c, {
        id: `chatgpt.pepper.personalization.accent_color.continue.button.label`,
        defaultMessage: `Continue`,
        description: `Saves the selected account accent color and advances to voice selection in teen onboarding`,
      })),
      (n[36] = ye))
    : (ye = n[36]);
  let P;
  n[37] !== v || n[38] !== N
    ? ((P = (0, z.jsx)(s, {
        type: `submit`,
        color: `primary`,
        disabled: N,
        loading: v,
        children: ye,
      })),
      (n[37] = v),
      (n[38] = N),
      (n[39] = P))
    : (P = n[39]);
  let F;
  n[40] !== M || n[41] !== P || n[42] !== k || n[43] !== A || n[44] !== j
    ? ((F = (0, z.jsxs)(`div`, {
        className: `flex flex-col gap-6 p-6`,
        children: [_e, k, A, j, M, P],
      })),
      (n[40] = M),
      (n[41] = P),
      (n[42] = k),
      (n[43] = A),
      (n[44] = j),
      (n[45] = F))
    : (F = n[45]);
  let L;
  n[46] !== F || n[47] !== O
    ? ((L = (0, z.jsx)(ie, {
        className: `select-none`,
        as: `form`,
        variant: `chatgpt`,
        onSubmit: O,
        children: F,
      })),
      (n[46] = F),
      (n[47] = O),
      (n[48] = L))
    : (L = n[48]);
  let xe;
  return (
    n[49] !== L || n[50] !== T || n[51] !== E || n[52] !== D
      ? ((xe = (0, z.jsx)(oe, {
          open: !0,
          onOpenChange: T,
          size: `beacon`,
          variant: `chatgpt`,
          shouldIgnoreClickOutside: !0,
          showDialogClose: E,
          dialogCloseLabel: D,
          children: L,
        })),
        (n[49] = L),
        (n[50] = T),
        (n[51] = E),
        (n[52] = D),
        (n[53] = xe))
      : (xe = n[53]),
    xe
  );
}
async function Se() {
  let { loadVoicePersonalizationDialog: e } = await d(
    async () => {
      let { loadVoicePersonalizationDialog: e } = await import(
        `./personalization-entry-85c342416a75.js`
      );
      return { loadVoicePersonalizationDialog: e };
    },
    __vite__mapDeps([0, 1, 2, 3]),
    import.meta.url,
  );
  return e();
}
var Ce, R, z;
function we() {
  return (we = e(() => {
    ((Ce = S()),
      N(),
      b(),
      (R = v()),
      l(),
      i(),
      se(),
      u(),
      C(),
      ae(),
      x(),
      h(),
      o(),
      k(),
      L(),
      E(),
      D(),
      (z = y()),
      r());
  }))();
}
function Te(e) {
  let t = (0, De.c)(2),
    { isLoading: n } = ne(),
    r = pe(g);
  if (n || r !== e.accountId) return null;
  let i;
  return (
    t[0] === e
      ? (i = t[1])
      : ((i = (0, V.jsx)(Ee, { ...e }, e.accountId)), (t[0] = e), (t[1] = i)),
    i
  );
}
function Ee(e) {
  let r = (0, De.c)(77),
    {
      accountId: i,
      illustrationSrc: ee,
      includeIntro: a,
      onClose: o,
      onComplete: l,
    } = e,
    u = a !== void 0 && a,
    d = ue(te),
    f = pe(g),
    m = re(),
    ae = le(),
    { client: h } = ne(),
    [_, v] = (0, B.useState)(0),
    [se, y] = (0, B.useState)(!1),
    [b, de] = (0, B.useState)(!1),
    [fe, x] = (0, B.useState)(!1),
    S = (0, B.useRef)(null),
    C = (0, B.useRef)(!1),
    w;
  r[0] === h
    ? (w = r[1])
    : ((w = () =>
        p(h, `67629032`).get(`disable_homework_helper_onboarding`, !1)),
      (r[0] = h),
      (r[1] = w));
  let [me] = (0, B.useState)(w),
    E;
  r[2] !== me || r[3] !== u
    ? ((E = (e) => (u || e.id !== `intro`) && (!me || e.id !== `learn`)),
      (r[2] = me),
      (r[3] = u),
      (r[4] = E))
    : (E = r[4]);
  let D = Oe.filter(E),
    O = D[_] ?? D[0],
    he,
    ge;
  (r[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((he = () => () => {
        S.current?.();
      }),
      (ge = []),
      (r[5] = he),
      (r[6] = ge))
    : ((he = r[5]), (ge = r[6])),
    (0, B.useEffect)(he, ge));
  let ve, k;
  if (
    (r[7] !== i || r[8] !== f
      ? ((ve = () => {
          f !== i && (S.current?.(), (S.current = null));
        }),
        (k = [i, f]),
        (r[7] = i),
        (r[8] = f),
        (r[9] = ve),
        (r[10] = k))
      : ((ve = r[9]), (k = r[10])),
    (0, B.useEffect)(ve, k),
    (0, B.useEffect)(() => {
      O != null && f === i && t(d, P, { step: O.step });
    }, [i, f, O, d]),
    O == null || f !== i)
  )
    return null;
  let j = (e) => {
      t(d, ye, { step: O.step, action: e });
    },
    M;
  r[11] !== o || r[12] !== l
    ? ((M = () => {
        (l?.(), o());
      }),
      (r[11] = o),
      (r[12] = l),
      (r[13] = M))
    : (M = r[13]);
  let N = M,
    be = () => {
      O.id === `learn`
        ? (j(F.CHATGPT_FAMILY_TEEN_ONBOARDING_ACTION_GET_HOMEWORK_HELP_CLICKED),
          N(),
          ae(`/`, {
            state: {
              prefillPrompt: m.formatMessage({
                id: `chatgpt.pepper.onboarding.learn.prompt`,
                defaultMessage: `Help me solve 3(2x-5)=4x+8?`,
                description: `Draft chat prompt inserted into the composer when a teen selects Get homework help in ChatGPT onboarding. Preserve the sample algebra equation; the user can edit the prompt before sending it.`,
              }),
            },
          }))
        : O.id === `create`
          ? (j(F.CHATGPT_FAMILY_TEEN_ONBOARDING_ACTION_CREATE_IMAGE_CLICKED),
            N(),
            ae(`/images`))
          : O.id === `personalize`
            ? (j(
                F.CHATGPT_FAMILY_TEEN_ONBOARDING_ACTION_ADD_PERSONALIZATION_CLICKED,
              ),
              y(!0))
            : O.id === `wellbeing`
              ? (j(F.CHATGPT_FAMILY_TEEN_ONBOARDING_ACTION_LEARN_MORE_CLICKED),
                _e({
                  href: `https://chatgpt.com/parent-resources/safety-protections/`,
                  initiator: `open_in_browser_bridge`,
                  openTarget: `external-browser`,
                }))
              : O.id === `intro` &&
                (j(F.CHATGPT_FAMILY_TEEN_ONBOARDING_ACTION_VERIFY_AGE_CLICKED),
                x(!0),
                (S.current = A({
                  accountId: i,
                  onLoad: () => {
                    (x(!1), (C.current = !0), de(!0));
                  },
                  onComplete: N,
                  onCancel: () => {
                    ((C.current = !1), x(!1), de(!1));
                  },
                  onError: () => {
                    ((C.current = !1), x(!1), de(!1));
                  },
                })));
    };
  if (se) {
    let e;
    return (
      r[14] !== i || r[15] !== N
        ? ((e = (0, V.jsx)(xe, { accountId: i, onClose: N, onComplete: N })),
          (r[14] = i),
          (r[15] = N),
          (r[16] = e))
        : (e = r[16]),
      e
    );
  }
  let I = H.next;
  O.id === `intro`
    ? (I = H.explore)
    : O.id === `wellbeing` && (I = u ? H.done : H.returnToChat);
  let L = H.learnMore;
  O.id === `intro`
    ? (L = H.verifyAge)
    : O.id === `learn`
      ? (L = H.getHomeworkHelp)
      : O.id === `create`
        ? (L = H.createImage)
        : O.id === `personalize` && (L = H.addPersonalization);
  let Se = oe,
    Ce = !b,
    R;
  r[17] !== N || r[18] !== j
    ? ((R = (e) => {
        !e &&
          !C.current &&
          (j(F.CHATGPT_FAMILY_TEEN_ONBOARDING_ACTION_CLOSE_CLICKED), N());
      }),
      (r[17] = N),
      (r[18] = j),
      (r[19] = R))
    : (R = r[19]);
  let z;
  r[20] === m
    ? (z = r[21])
    : ((z = m.formatMessage(H.close)), (r[20] = m), (r[21] = z));
  let we = ie,
    Te = ee ?? O.image,
    Ee = m.formatMessage(O.imageAlt),
    U;
  r[22] !== Te || r[23] !== Ee
    ? ((U = (0, V.jsx)(`img`, {
        src: Te,
        alt: Ee,
        className: `w-full object-cover`,
        draggable: !1,
      })),
      (r[22] = Te),
      (r[23] = Ee),
      (r[24] = U))
    : (U = r[24]);
  let ke =
      O.id === `wellbeing` &&
      (0, V.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none absolute inset-0 flex items-center justify-center`,
        children: (0, V.jsx)(T, { className: `text-default` }),
      }),
    W;
  r[25] !== U || r[26] !== ke
    ? ((W = (0, V.jsxs)(`div`, {
        className: `relative w-full`,
        children: [U, ke],
      })),
      (r[25] = U),
      (r[26] = ke),
      (r[27] = W))
    : (W = r[27]);
  let G;
  r[28] === O.title
    ? (G = r[29])
    : ((G = (0, V.jsx)(`span`, {
        role: `status`,
        "aria-live": `polite`,
        className: `sr-only`,
        children: (0, V.jsx)(c, { ...O.title }),
      })),
      (r[28] = O.title),
      (r[29] = G));
  let K;
  r[30] === O.title
    ? (K = r[31])
    : ((K = (0, V.jsx)(ce, {
        className: `heading-dialog`,
        children: (0, V.jsx)(c, { ...O.title }),
      })),
      (r[30] = O.title),
      (r[31] = K));
  let q;
  r[32] === O.description
    ? (q = r[33])
    : ((q = (0, V.jsx)(n, {
        className: `text-base text-secondary`,
        children: (0, V.jsx)(c, { ...O.description }),
      })),
      (r[32] = O.description),
      (r[33] = q));
  let J;
  r[34] !== G || r[35] !== K || r[36] !== q
    ? ((J = (0, V.jsxs)(`div`, {
        className: `flex flex-col gap-2 px-8 pt-10 pb-6 text-center select-none`,
        children: [G, K, q],
      })),
      (r[34] = G),
      (r[35] = K),
      (r[36] = q),
      (r[37] = J))
    : (J = r[37]);
  let Y;
  r[38] === m
    ? (Y = r[39])
    : ((Y = m.formatMessage(H.progress)), (r[38] = m), (r[39] = Y));
  let Ae;
  r[40] !== m || r[41] !== _
    ? ((Ae = (e, t) =>
        (0, V.jsx)(
          s,
          {
            color: `ghost`,
            size: `paginationDot`,
            type: `button`,
            "aria-current": t === _ ? `page` : void 0,
            "aria-label": m.formatMessage(H.progressPage, {
              pageNumber: t + 1,
            }),
            onClick: () => v(t),
            children: (0, V.jsx)(`span`, {
              "aria-hidden": `true`,
              className: `size-1.5 rounded-full ${t === _ ? `bg-text` : `bg-text/30`}`,
            }),
          },
          e.id,
        )),
      (r[40] = m),
      (r[41] = _),
      (r[42] = Ae))
    : (Ae = r[42]);
  let je = D.map(Ae),
    X;
  r[43] !== Y || r[44] !== je
    ? ((X = (0, V.jsx)(`div`, {
        role: `group`,
        "aria-label": Y,
        className: `flex items-center justify-center pb-6`,
        children: je,
      })),
      (r[43] = Y),
      (r[44] = je),
      (r[45] = X))
    : (X = r[45]);
  let Z;
  r[46] !== N || r[47] !== j || r[48] !== _ || r[49] !== O.id
    ? ((Z = () => {
        O.id === `wellbeing`
          ? (j(F.CHATGPT_FAMILY_TEEN_ONBOARDING_ACTION_RETURN_TO_CHAT_CLICKED),
            N())
          : (j(
              O.id === `intro`
                ? F.CHATGPT_FAMILY_TEEN_ONBOARDING_ACTION_EXPLORE_CLICKED
                : F.CHATGPT_FAMILY_TEEN_ONBOARDING_ACTION_NEXT_CLICKED,
            ),
            v(_ + 1));
      }),
      (r[46] = N),
      (r[47] = j),
      (r[48] = _),
      (r[49] = O.id),
      (r[50] = Z))
    : (Z = r[50]);
  let Q;
  r[51] === I
    ? (Q = r[52])
    : ((Q = (0, V.jsx)(c, { ...I })), (r[51] = I), (r[52] = Q));
  let $;
  r[53] !== Z || r[54] !== Q
    ? (($ = (0, V.jsx)(s, {
        color: `primary`,
        size: `beaconCarousel`,
        radius: `full`,
        className: `sm:order-2`,
        onClick: Z,
        children: Q,
      })),
      (r[53] = Z),
      (r[54] = Q),
      (r[55] = $))
    : ($ = r[55]);
  let Me = O.id === `intro` && fe,
    Ne;
  r[56] === L
    ? (Ne = r[57])
    : ((Ne = (0, V.jsx)(c, { ...L })), (r[56] = L), (r[57] = Ne));
  let Pe;
  r[58] !== be || r[59] !== Me || r[60] !== Ne
    ? ((Pe = (0, V.jsx)(s, {
        color: `secondary`,
        size: `beaconCarousel`,
        radius: `full`,
        loading: Me,
        className: `sm:order-1`,
        onClick: be,
        children: Ne,
      })),
      (r[58] = be),
      (r[59] = Me),
      (r[60] = Ne),
      (r[61] = Pe))
    : (Pe = r[61]);
  let Fe;
  r[62] !== $ || r[63] !== Pe
    ? ((Fe = (0, V.jsxs)(`div`, {
        className: `flex flex-col items-stretch justify-center gap-3 px-6 pb-8 sm:flex-row sm:flex-wrap sm:items-center`,
        children: [$, Pe],
      })),
      (r[62] = $),
      (r[63] = Pe),
      (r[64] = Fe))
    : (Fe = r[64]);
  let Ie;
  r[65] !== we || r[66] !== W || r[67] !== J || r[68] !== X || r[69] !== Fe
    ? ((Ie = (0, V.jsxs)(we, {
        variant: `chatgpt`,
        size: `viewport`,
        children: [W, J, X, Fe],
      })),
      (r[65] = we),
      (r[66] = W),
      (r[67] = J),
      (r[68] = X),
      (r[69] = Fe),
      (r[70] = Ie))
    : (Ie = r[70]);
  let Le;
  return (
    r[71] !== Se || r[72] !== R || r[73] !== z || r[74] !== Ie || r[75] !== Ce
      ? ((Le = (0, V.jsx)(Se, {
          open: Ce,
          onOpenChange: R,
          size: `beacon`,
          variant: `beacon`,
          dialogCloseLabel: z,
          children: Ie,
        })),
        (r[71] = Se),
        (r[72] = R),
        (r[73] = z),
        (r[74] = Ie),
        (r[75] = Ce),
        (r[76] = Le))
      : (Le = r[76]),
    Le
  );
}
var De, B, V, H, Oe;
function U() {
  return (U = e(() => {
    ((De = S()),
      N(),
      b(),
      (B = v()),
      l(),
      m(),
      se(),
      u(),
      C(),
      ae(),
      O(),
      w(),
      h(),
      o(),
      j(),
      a(),
      we(),
      (V = y()),
      (H = ee({
        introTitle: {
          id: `chatgpt.pepper.onboarding.intro.title`,
          defaultMessage: `About your ChatGPT experience`,
          description: `Heading in the first page of a teen's ChatGPT onboarding dialog, introducing the experience after sign-up.`,
        },
        introDescription: {
          id: `chatgpt.pepper.onboarding.intro.description`,
          defaultMessage: `Your experience includes extra tools and settings for teens that support learning, creativity, and everyday life.`,
          description: `Description on the first page of ChatGPT for Teens onboarding, explaining which areas of life the new tools support.`,
        },
        introImageAlt: {
          id: `chatgpt.pepper.onboarding.intro.image.alt`,
          defaultMessage: `A collage of ChatGPT features available to teens`,
          description: `Alternative text for the illustration on the first page of ChatGPT for Teens onboarding, showing several learning and creative features.`,
        },
        learnTitle: {
          id: `chatgpt.pepper.onboarding.learn.title`,
          defaultMessage: `Learn it your way`,
          description: `Heading on the learning page of ChatGPT for Teens onboarding, introducing guided homework help.`,
        },
        learnDescription: {
          id: `chatgpt.pepper.onboarding.learn.description`,
          defaultMessage: `When you want to figure it out yourself, ChatGPT can guide you with questions and steps along the way.`,
          description: `Description on the learning page of ChatGPT for Teens onboarding, explaining step-by-step support rather than a direct answer.`,
        },
        learnImageAlt: {
          id: `chatgpt.pepper.onboarding.learn.image.alt`,
          defaultMessage: `ChatGPT offering step-by-step help with learning`,
          description: `Alternative text for the illustration on the learning page of ChatGPT for Teens onboarding.`,
        },
        createTitle: {
          id: `chatgpt.pepper.onboarding.create.title`,
          defaultMessage: `Create images worth sharing`,
          description: `Heading on the image creation page of ChatGPT for Teens onboarding.`,
        },
        createDescription: {
          id: `chatgpt.pepper.onboarding.create.description`,
          defaultMessage: `Design a custom emoji, explore a new style, or refresh your room in seconds.`,
          description: `Description on the image creation page of ChatGPT for Teens onboarding, listing examples of creative image ideas.`,
        },
        createImageAlt: {
          id: `chatgpt.pepper.onboarding.create.image.alt`,
          defaultMessage: `A collage of images created with ChatGPT`,
          description: `Alternative text for the illustration on the image creation page of ChatGPT for Teens onboarding.`,
        },
        personalizeTitle: {
          id: `chatgpt.pepper.onboarding.personalize.title`,
          defaultMessage: `Personalize ChatGPT`,
          description: `Heading on the personalization page of ChatGPT for Teens onboarding.`,
        },
        personalizeDescription: {
          id: `chatgpt.pepper.onboarding.personalize.description`,
          defaultMessage: `Choose a color and voice that matches your vibe.`,
          description: `Description on the personalization page of ChatGPT for Teens onboarding, encouraging a teen to change ChatGPT's color and voice.`,
        },
        personalizeImageAlt: {
          id: `chatgpt.pepper.onboarding.personalize.image.alt`,
          defaultMessage: `Three colorful ChatGPT themes on a pastel background`,
          description: `Alternative text for the illustration on the personalization page of ChatGPT for Teens onboarding.`,
        },
        wellbeingTitle: {
          id: `chatgpt.pepper.onboarding.wellbeing.title`,
          defaultMessage: `Supporting your wellbeing`,
          description: `Heading on the final page of ChatGPT for Teens onboarding, introducing safety and wellbeing features.`,
        },
        wellbeingDescription: {
          id: `chatgpt.pepper.onboarding.wellbeing.description`,
          defaultMessage: `ChatGPT takes extra care with sensitive topics, especially for teens, and may remind you to take a break when helpful.`,
          description: `Description on the final page of ChatGPT for Teens onboarding, explaining sensitive-topic care and occasional break reminders.`,
        },
        wellbeingImageAlt: {
          id: `chatgpt.pepper.onboarding.wellbeing.image.alt`,
          defaultMessage: `A shield representing ChatGPT safety protections`,
          description: `Alternative text for the safety illustration on the final wellbeing page of ChatGPT for Teens onboarding.`,
        },
        close: {
          id: `chatgpt.pepper.onboarding.close.button.label`,
          defaultMessage: `Close teen onboarding`,
          description: `Accessible label for closing the ChatGPT for Teens onboarding dialog and acknowledging it as completed.`,
        },
        progress: {
          id: `chatgpt.pepper.onboarding.progress.group.label`,
          defaultMessage: `Onboarding progress`,
          description: `Accessible label for the group of page-navigation controls in the ChatGPT for Teens onboarding dialog.`,
        },
        progressPage: {
          id: `chatgpt.pepper.onboarding.progress.page.button.label`,
          defaultMessage: `Go to page {pageNumber}`,
          description: `Accessible label for a page-navigation button in ChatGPT for Teens onboarding. {pageNumber} is the one-based page number.`,
        },
        explore: {
          id: `chatgpt.pepper.onboarding.explore.button.label`,
          defaultMessage: `Explore`,
          description: `Primary button on the first page of ChatGPT for Teens onboarding; advances to the first feature page.`,
        },
        getHomeworkHelp: {
          id: `chatgpt.pepper.onboarding.learn.action.button.label`,
          defaultMessage: `Get homework help`,
          description: `Secondary button on the learning page of ChatGPT for Teens onboarding; starts a draft chat with a sample math problem.`,
        },
        createImage: {
          id: `chatgpt.pepper.onboarding.create.action.button.label`,
          defaultMessage: `Create an image`,
          description: `Secondary button on the image creation page of ChatGPT for Teens onboarding; opens the Images page.`,
        },
        addPersonalization: {
          id: `chatgpt.pepper.onboarding.personalize.action.button.label`,
          defaultMessage: `Add personalization`,
          description: `Secondary button on the personalization page of ChatGPT for Teens onboarding; opens the guided color and voice selection steps.`,
        },
        learnMore: {
          id: `chatgpt.pepper.onboarding.learn_more.button.label`,
          defaultMessage: `Learn more`,
          description: `Secondary button on the wellbeing page of ChatGPT for Teens onboarding; opens the teen safety protections resource in a browser.`,
        },
        next: {
          id: `chatgpt.pepper.onboarding.next.button.label`,
          defaultMessage: `Next`,
          description: `Primary button on a feature page of ChatGPT for Teens onboarding; advances to the next page.`,
        },
        done: {
          id: `chatgpt.pepper.onboarding.done.button.label`,
          defaultMessage: `Done`,
          description: `Primary button on the final page of new-teen ChatGPT onboarding; completes and closes the dialog.`,
        },
        returnToChat: {
          id: `chatgpt.pepper.onboarding.return_to_chat.button.label`,
          defaultMessage: `Return to Chat`,
          description: `Primary button on the final page of existing-teen ChatGPT onboarding; closes the dialog and returns to chat.`,
        },
        verifyAge: {
          id: `chatgpt.pepper.onboarding.verify_age.button.label`,
          defaultMessage: `I’m 18 or older`,
          description: `Secondary button on the first page of ChatGPT for Teens onboarding for existing users; opens age verification.`,
        },
      })),
      (Oe = [
        {
          id: `intro`,
          step: M.CHATGPT_FAMILY_TEEN_ONBOARDING_STEP_SIGNUP_INTRO,
          title: H.introTitle,
          description: H.introDescription,
          image: `https://cdn.openai.com/chatgpt/client/onboarding/pepper_2x.png`,
          imageAlt: H.introImageAlt,
        },
        {
          id: `learn`,
          step: M.CHATGPT_FAMILY_TEEN_ONBOARDING_STEP_GUIDED_LEARNING,
          title: H.learnTitle,
          description: H.learnDescription,
          image: `https://cdn.openai.com/chatgpt/client/onboarding/pepper_2_2x.png`,
          imageAlt: H.learnImageAlt,
        },
        {
          id: `create`,
          step: M.CHATGPT_FAMILY_TEEN_ONBOARDING_STEP_IMAGE_CREATION,
          title: H.createTitle,
          description: H.createDescription,
          image: `https://cdn.openai.com/chatgpt/client/onboarding/pepper_3_2x.png`,
          imageAlt: H.createImageAlt,
        },
        {
          id: `personalize`,
          step: M.CHATGPT_FAMILY_TEEN_ONBOARDING_STEP_PERSONALIZATION,
          title: H.personalizeTitle,
          description: H.personalizeDescription,
          image: `https://cdn.openai.com/chatgpt/client/onboarding/pepper_4_2x.png`,
          imageAlt: H.personalizeImageAlt,
        },
        {
          id: `wellbeing`,
          step: M.CHATGPT_FAMILY_TEEN_ONBOARDING_STEP_WELLBEING,
          title: H.wellbeingTitle,
          description: H.wellbeingDescription,
          image: `https://cdn.openai.com/chatgpt/client/onboarding/pepper_5_2x.png`,
          imageAlt: H.wellbeingImageAlt,
        },
      ]));
  }))();
}
U();
export { Te as PepperOnboardingModal };
//# sourceMappingURL=modal-2fc94bb3fac4.js.map
