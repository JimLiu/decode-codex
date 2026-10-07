import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $z as t,
  Din as n,
  GJt as ee,
  GS as r,
  Hcn as i,
  Igt as a,
  KI as o,
  KJt as s,
  KS as c,
  Kgt as l,
  LE as te,
  ME as u,
  Nin as d,
  Oin as f,
  PE as p,
  Qgt as ne,
  RE as m,
  Rin as re,
  UCt as ie,
  UPt as h,
  US as g,
  Ucn as _,
  VI as ae,
  Vj as oe,
  WCt as se,
  Y5t as v,
  YCt as ce,
  YPt as y,
  YS as b,
  ZA as x,
  ZCt as S,
  ZS as le,
  _7t as C,
  aqt as ue,
  cdn as de,
  cfn as w,
  clt as fe,
  dCt as T,
  eC as pe,
  eln as E,
  ewt as D,
  f7t as O,
  h7 as me,
  ikt as k,
  ldn as A,
  lkt as j,
  llt as M,
  m7t as he,
  mkt as ge,
  n7t as _e,
  nqt as N,
  oj as P,
  pCt as F,
  qS as ve,
  rB as I,
  sfn as ye,
  tB as be,
  tC as xe,
  vtt as L,
  y7t as R,
  zgt as Se,
} from "./app-shared-122c56612a72.js";
import {
  CZt as Ce,
  D2 as we,
  Dhn as Te,
  Drt as Ee,
  Ehn as z,
  Fhn as De,
  Ihn as Oe,
  Jln as ke,
  Jmt as Ae,
  Mhn as je,
  O2 as Me,
  SZt as Ne,
  Yln as B,
  Ymt as Pe,
  _4 as V,
  b4 as Fe,
  g4 as H,
  khn as U,
  qln as Ie,
  qmt as Le,
  v4 as Re,
  wrt as ze,
  x4 as Be,
  y4 as Ve,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as He,
  o as Ue,
  s as We,
  t as Ge,
} from "./editor-placeholder-b954a25ec981.js";
import { n as Ke, t as qe } from "./appearance-picker-button-47dcb5f57f2c.js";
import { n as W, r as Je, t as Ye } from "./editor-lazy-ac493c1b214e.js";
function G(e) {
  let t = (0, $e.c)(91),
    {
      appearance: n,
      name: a,
      identity: o,
      petId: s,
      characterConversationId: l,
      onSave: f,
      variant: p,
      disabled: ne,
      readOnlyName: m,
      onClose: h,
      defaultOpen: _,
      triggerContent: oe,
      onCloseAutoFocus: v,
    } = e,
    y = o === void 0 ? `orbit-draft` : o,
    b = p === void 0 ? `toolbar` : p,
    x = ne !== void 0 && ne,
    S = m !== void 0 && m,
    ue = _ !== void 0 && _,
    de = he(ee),
    w = re(),
    T = (0, K.useId)(),
    E = (0, K.useId)(),
    D = a != null && !Oe(a) ? a : `dot`,
    O;
  t[0] !== n || t[1] !== ue || t[2] !== D || t[3] !== h
    ? ((O = () => (ue || h != null ? { appearance: n, name: D } : null)),
      (t[0] = n),
      (t[1] = ue),
      (t[2] = D),
      (t[3] = h),
      (t[4] = O))
    : (O = t[4]);
  let [k, A] = (0, K.useState)(O),
    j = k?.name ?? D,
    [M, ge] = (0, K.useState)(!1),
    [_e, N] = (0, K.useState)(null),
    [P, F] = (0, K.useState)(!1),
    I = (0, K.useRef)(null),
    ye = (0, K.useRef)(null),
    [be, xe] = (0, K.useState)(!1),
    L = C(y !== `orbit-draft` && Re, y),
    R = l != null && !L,
    Se = C(k?.appearance?.avatar === `pet` && s == null ? Fe : null, l ?? y),
    Te = C(
      n?.avatar === `pet` || k?.appearance?.avatar === `pet` ? Be : null,
      s,
    ),
    Ee = s == null ? Se?.pet : Te,
    z = k?.pet === void 0 ? Ee : k.pet,
    De = n?.avatar === `pet` ? Te : null,
    Ae = n?.avatar === `pet` && s != null ? null : (n?.avatar ?? null),
    je = k?.appearance?.avatar === `pet` ? z : null,
    Me =
      k?.appearance?.avatar === `pet` && s != null
        ? null
        : (k?.appearance?.avatar ?? null),
    Ne =
      k?.pet === void 0 &&
      k?.appearance?.avatar === `pet` &&
      n?.avatar === `pet`,
    B = !R || Ne || (k?.appearance?.avatar === `pet` ? z != null : be),
    V = b === `profile` || b === `hero`,
    H = b === `name` || b === `compact-name`;
  x && k != null && A(null);
  let U;
  t[5] === h
    ? (U = t[6])
    : ((U = function (e) {
        (ge(!0),
          N(null),
          Promise.resolve()
            .then(e)
            .then(
              (e) => {
                e ? (A(null), h?.()) : N(`save`);
              },
              (e) => N(Pe(e) ? `name` : `save`),
            )
            .finally(() => ge(!1)));
      }),
      (t[5] = h),
      (t[6] = U));
  let ze = U,
    Ve;
  t[7] !== l ||
  t[8] !== x ||
  t[9] !== w ||
  t[10] !== M ||
  t[11] !== h ||
  t[12] !== S ||
  t[13] !== de
    ? ((Ve = function () {
        l == null ||
          M ||
          x ||
          S ||
          (A(null),
          h?.(),
          Ce(de, ae(l), {
            prefillPrompt: w.formatMessage({
              id: `restricted.aeonAppearancePicker.createPetPrompt`,
              defaultMessage: `Make a pet avatar for yourself based on something you know about me`,
              description: `Draft message placed in the dot assistant's composer when the user chooses to create a pet avatar in its appearance editor. The user can edit it before sending.`,
            }),
            focusComposerNonce: Date.now(),
          }));
      }),
      (t[7] = l),
      (t[8] = x),
      (t[9] = w),
      (t[10] = M),
      (t[11] = h),
      (t[12] = S),
      (t[13] = de),
      (t[14] = Ve))
    : (Ve = t[14]);
  let He = Ve,
    We = R ? ke : Ie,
    Ke;
  t[15] !== We ||
  t[16] !== k ||
  t[17] !== j ||
  t[18] !== R ||
  t[19] !== w ||
  t[20] !== M ||
  t[21] !== E ||
  t[22] !== T ||
  t[23] !== P ||
  t[24] !== S
    ? ((Ke =
        k == null
          ? null
          : (0, q.jsxs)(ve, {
              children: [
                (0, q.jsx)(`label`, {
                  className: R ? `sr-only` : `text-sm font-medium select-none`,
                  htmlFor: T,
                  children: (0, q.jsx)(d, {
                    id: `restricted.aeonAppearancePicker.name`,
                    defaultMessage: `Nickname`,
                    description: `Label for the assistant's private nickname in the appearance dialog`,
                  }),
                }),
                (0, q.jsx)(We, {
                  id: T,
                  name: `nickname`,
                  variant: R ? `display` : `default`,
                  "aria-describedby": P ? E : void 0,
                  "aria-invalid": P,
                  autoFocus: !0,
                  value: j,
                  placeholder: w.formatMessage({
                    id: `restricted.aeonAppearancePicker.namePlaceholder`,
                    defaultMessage: `Your dot`,
                    description: `Placeholder in the empty nickname field in the dot's appearance editor and character studio. A dot is the user's customizable assistant character. Keep the singular term dot untranslated.`,
                  }),
                  maxLength: 24,
                  rows: R ? 1 : void 0,
                  readOnly: S,
                  disabled: M,
                  onChange: (e) => {
                    (A({ ...k, name: e.target.value.replace(/[\r\n]/g, ``) }),
                      F(!1));
                  },
                  onKeyDown: (e) => {
                    R &&
                      e.key === `Enter` &&
                      !e.nativeEvent.isComposing &&
                      (e.preventDefault(),
                      e.currentTarget.form?.requestSubmit());
                  },
                  onInvalid: (e) => {
                    (e.preventDefault(), F(!0), e.currentTarget.focus());
                  },
                }),
                (0, q.jsx)(`p`, {
                  id: E,
                  className: i(
                    `text-sm text-danger select-none`,
                    !P && (R ? `hidden` : `invisible`),
                  ),
                  role: `alert`,
                  children: (0, q.jsx)(d, {
                    id: `restricted.aeonAppearancePicker.nameFormatError`,
                    defaultMessage: `Use up to 24 characters without backslashes`,
                    description: `Inline error for an invalid assistant nickname. Names can use up to 24 characters but cannot include a backslash.`,
                  }),
                }),
              ],
            })),
      (t[15] = We),
      (t[16] = k),
      (t[17] = j),
      (t[18] = R),
      (t[19] = w),
      (t[20] = M),
      (t[21] = E),
      (t[22] = T),
      (t[23] = P),
      (t[24] = S),
      (t[25] = Ke))
    : (Ke = t[25]);
  let W = Ke,
    G;
  t[26] !== B ||
  t[27] !== k ||
  t[28] !== j ||
  t[29] !== R ||
  t[30] !== M ||
  t[31] !== _e
    ? ((G =
        k == null
          ? null
          : (0, q.jsxs)(q.Fragment, {
              children: [
                _e
                  ? (0, q.jsx)(`p`, {
                      role: `alert`,
                      className: `text-sm text-danger`,
                      children:
                        _e === `name`
                          ? (0, q.jsx)(d, { ...Le.rejected })
                          : (0, q.jsx)(d, {
                              id: `restricted.aeonAppearancePicker.saveFailed`,
                              defaultMessage: `Couldn’t save your changes. Try again.`,
                              description: `Failure message in the appearance dialog when saving the assistant name and avatar fails. The draft is kept for retry.`,
                            }),
                    })
                  : null,
                (0, q.jsx)(u, {
                  className: `justify-center`,
                  type: `submit`,
                  color: `primary`,
                  size: `dialog`,
                  loading: M,
                  disabledAppearance: R ? `unchanged` : `dimmed`,
                  disabled: M || j.trim().length === 0 || !B,
                  children: (0, q.jsx)(d, {
                    id: `restricted.aeonAppearancePicker.save`,
                    defaultMessage: `Save`,
                    description: `Confirm the assistant name and appearance changes`,
                  }),
                }),
                !R &&
                  (0, q.jsxs)(u, {
                    className: `justify-center`,
                    type: `button`,
                    color: `secondary`,
                    size: `dialog`,
                    disabled: M,
                    onClick: () => A({ ...k, appearance: ce(k.appearance) }),
                    children: [
                      (0, q.jsx)(te, { asset: fe }),
                      (0, q.jsx)(d, {
                        id: `restricted.aeonAppearancePicker.randomize`,
                        defaultMessage: `Randomize`,
                        description: `Preview a random assistant appearance without changing its name or saving it`,
                      }),
                    ],
                  }),
              ],
            })),
      (t[26] = B),
      (t[27] = k),
      (t[28] = j),
      (t[29] = R),
      (t[30] = M),
      (t[31] = _e),
      (t[32] = G))
    : (G = t[32]);
  let J = G,
    tt = k != null && !x,
    Y;
  t[33] !== n ||
  t[34] !== x ||
  t[35] !== R ||
  t[36] !== D ||
  t[37] !== M ||
  t[38] !== h
    ? ((Y = (e) => {
        M ||
          (e && R && Je(),
          A(e && !x ? { appearance: n, name: D } : null),
          N(null),
          F(!1),
          xe(!1),
          e || h?.());
      }),
      (t[33] = n),
      (t[34] = x),
      (t[35] = R),
      (t[36] = D),
      (t[37] = M),
      (t[38] = h),
      (t[39] = Y))
    : (Y = t[39]);
  let nt = R ? `scrollable` : `centered`,
    rt = R ? `mediaDetail` : `default`,
    it = !M,
    X;
  t[40] === M
    ? (X = t[41])
    : ((X = (e) => {
        M && e.preventDefault();
      }),
      (t[40] = M),
      (t[41] = X));
  let Z;
  t[42] !== v || t[43] !== X
    ? ((Z = {
        "aria-describedby": void 0,
        onCloseAutoFocus: v,
        onClick: Qe,
        onEscapeKeyDown: X,
      }),
      (t[42] = v),
      (t[43] = X),
      (t[44] = Z))
    : (Z = t[44]);
  let Q;
  t[45] !== x ||
  t[46] !== k ||
  t[47] !== R ||
  t[48] !== y ||
  t[49] !== D ||
  t[50] !== w ||
  t[51] !== H ||
  t[52] !== V ||
  t[53] !== h ||
  t[54] !== Ae ||
  t[55] !== oe ||
  t[56] !== De ||
  t[57] !== b
    ? ((Q =
        oe ??
        (0, q.jsx)(u, {
          ref: ye,
          "aria-label": H
            ? void 0
            : w.formatMessage(
                {
                  id: `restricted.aeonAppearancePicker.trigger.productName.dot`,
                  defaultMessage: `Change your {productName}’s appearance`,
                  description: `Accessible label for changing an assistant's appearance; productName is the untranslated term for the user's agent, not the assistant's custom name`,
                },
                { productName: `dot` },
              ),
          className: i(
            h != null && `hidden`,
            V && `group/avatar relative touch-none`,
            b === `profile` && `-ms-1`,
            H && `max-w-full [text-align:inherit]`,
          ),
          color: V ? `ghostTertiary` : `ghostActive`,
          radius: H ? `small` : `default`,
          size: b === `toolbar` ? `icon` : `inline`,
          disabled: x,
          onPointerEnter: () => {
            R && Je();
          },
          onFocus: () => {
            R && Je();
          },
          onClick: Ze,
          children: H
            ? (0, q.jsx)(`span`, {
                className: i(
                  `px-2.5 py-0.5`,
                  b === `compact-name`
                    ? `truncate`
                    : `line-clamp-3 break-words whitespace-normal`,
                ),
                children: D,
              })
            : (0, q.jsxs)(`span`, {
                className: i(
                  `relative flex items-center justify-center`,
                  b === `hero` && `size-16`,
                  b === `compact` && `size-5`,
                  b === `profile` && `size-12`,
                  b === `toolbar` && `size-full`,
                ),
                children: [
                  De == null
                    ? (0, q.jsx)(we, {
                        className: `size-full`,
                        avatar: Ae,
                        identity: y,
                        active: k == null,
                        interactionTarget: ye,
                      })
                    : (0, q.jsx)(Ue, { pet: De }),
                  V
                    ? (0, q.jsx)(`span`, {
                        className: i(
                          `pointer-events-none absolute flex items-center justify-center rounded-full border border-default bg-surface shadow-sm`,
                          b === `hero`
                            ? `right-0 bottom-0 size-7 text-default`
                            : `-top-1 -right-1 size-5 text-codex-description opacity-0 group-hover/avatar:opacity-100 group-focus-visible/avatar:opacity-100 group-data-[state=open]/avatar:opacity-100`,
                        ),
                        children: (0, q.jsx)(me, {}),
                      })
                    : null,
                ],
              }),
        })),
      (t[45] = x),
      (t[46] = k),
      (t[47] = R),
      (t[48] = y),
      (t[49] = D),
      (t[50] = w),
      (t[51] = H),
      (t[52] = V),
      (t[53] = h),
      (t[54] = Ae),
      (t[55] = oe),
      (t[56] = De),
      (t[57] = b),
      (t[58] = Q))
    : (Q = t[58]);
  let $;
  t[59] !== B ||
  t[60] !== l ||
  t[61] !== He ||
  t[62] !== x ||
  t[63] !== k ||
  t[64] !== j ||
  t[65] !== z ||
  t[66] !== R ||
  t[67] !== y ||
  t[68] !== w ||
  t[69] !== M ||
  t[70] !== a ||
  t[71] !== W ||
  t[72] !== f ||
  t[73] !== Me ||
  t[74] !== je ||
  t[75] !== S ||
  t[76] !== J ||
  t[77] !== ze ||
  t[78] !== Ne ||
  t[79] !== L
    ? (($ =
        k == null
          ? null
          : (0, q.jsxs)(g, {
              as: `form`,
              size: R ? void 0 : `viewport`,
              variant: R ? `chatgpt` : `default`,
              onKeyDown: Xe,
              onSubmit: (e) => {
                if (
                  (e.preventDefault(),
                  j !== a && (j.length > 24 || j.includes(`\\`)))
                ) {
                  F(!0);
                  let t = e.currentTarget.elements.namedItem(`nickname`);
                  t instanceof HTMLElement && t.focus();
                  return;
                }
                M ||
                  x ||
                  j.trim().length === 0 ||
                  !B ||
                  ze(async () =>
                    Ne
                      ? f(k.appearance, j.trim())
                      : R
                        ? k.appearance?.avatar === `pet` && z != null
                          ? (await f(k.appearance, j.trim(), z))
                            ? (I.current?.saveCustom(), !0)
                            : !1
                          : I.current
                            ? (await I.current.save(
                                S || j.trim() === a ? void 0 : j.trim(),
                              ),
                              !0)
                            : !1
                        : k.appearance?.avatar === `pet` && z != null
                          ? f(k.appearance, j.trim(), z)
                          : f(k.appearance, j.trim()),
                  );
              },
              children: [
                (0, q.jsx)(r, {
                  className: R ? `sr-only` : `select-none`,
                  title: (0, q.jsx)(pe, {
                    children: (0, q.jsx)(d, {
                      id: `restricted.aeonAppearancePicker.header.productName.dot`,
                      defaultMessage: `Customize your {productName}`,
                      description: `Heading in the assistant appearance picker; productName is the untranslated term for the user's agent, not the assistant's custom name`,
                      values: {
                        productName: (0, q.jsx)(`strong`, { children: `dot` }),
                      },
                    }),
                  }),
                }),
                R
                  ? (0, q.jsx)(K.Suspense, {
                      fallback: (0, q.jsx)(Ge, {
                        title: W,
                        footer: J,
                        onCreatePet: S ? void 0 : He,
                      }),
                      children: (0, q.jsx)(Ye, {
                        ref: I,
                        conversationId: l,
                        onReady: xe,
                        onCreatePet: S ? void 0 : He,
                        disabled: M,
                        pet: z,
                        onSelectPet: (e) =>
                          A({
                            ...k,
                            pet: e,
                            appearance:
                              e == null
                                ? null
                                : { avatar: `pet`, color: se.pet },
                          }),
                        title: W,
                        footer: J,
                      }),
                    })
                  : (0, q.jsx)(c, {
                      spacing: `large`,
                      children: (0, q.jsxs)(`div`, {
                        className: `grid grid-cols-1 gap-6 sm:grid-cols-2`,
                        children: [
                          (0, q.jsx)(`div`, {
                            className: `sm:col-start-2 sm:row-start-1`,
                            children: W,
                          }),
                          (0, q.jsx)(`div`, {
                            className: `flex items-center justify-center sm:col-start-2 sm:row-start-2`,
                            children:
                              je == null
                                ? (0, q.jsx)(we, {
                                    className: `size-32 sm:size-48`,
                                    avatar: Me,
                                    identity: y,
                                    useSavedAvatar: !1,
                                  })
                                : (0, q.jsx)(`div`, {
                                    className: `size-32 sm:size-48`,
                                    children: (0, q.jsx)(Ue, { pet: je }),
                                  }),
                          }),
                          (0, q.jsx)(qe, {
                            className: `sm:col-start-1 sm:row-span-3 sm:row-start-1`,
                            "aria-label": w.formatMessage(
                              {
                                id: `restricted.aeonAppearancePicker.avatarGroup.productName.dot`,
                                defaultMessage: `Your {productName}’s avatar`,
                                description: `Accessible label for the assistant avatar picker group; productName is the untranslated term for the user's agent, not the assistant's custom name`,
                              },
                              { productName: `dot` },
                            ),
                            variant: `artwork`,
                            disabled: M,
                            options: ie.map((e, t) => ({
                              id: e,
                              icon: (0, q.jsx)(we, {
                                className: `size-full`,
                                avatar: e,
                                identity: y,
                                useSavedAvatar: !1,
                              }),
                              label: L
                                ? w.formatMessage(
                                    {
                                      id: `restricted.aeonAppearancePicker.legacyAvatar`,
                                      defaultMessage: `Use avatar {number}`,
                                      description: `Accessible label for choosing a numbered abstract avatar for a legacy agent`,
                                    },
                                    { number: t + 1 },
                                  )
                                : w.formatMessage(et[e]),
                            })),
                            selectedId: k.appearance?.avatar ?? null,
                            onChange: (e) =>
                              A({
                                ...k,
                                appearance: { color: se[e], avatar: e },
                              }),
                          }),
                          (0, q.jsx)(`div`, {
                            className: `flex flex-col justify-end gap-3 sm:col-start-2 sm:row-start-3`,
                            children: J,
                          }),
                        ],
                      }),
                    }),
              ],
            })),
      (t[59] = B),
      (t[60] = l),
      (t[61] = He),
      (t[62] = x),
      (t[63] = k),
      (t[64] = j),
      (t[65] = z),
      (t[66] = R),
      (t[67] = y),
      (t[68] = w),
      (t[69] = M),
      (t[70] = a),
      (t[71] = W),
      (t[72] = f),
      (t[73] = Me),
      (t[74] = je),
      (t[75] = S),
      (t[76] = J),
      (t[77] = ze),
      (t[78] = Ne),
      (t[79] = L),
      (t[80] = $))
    : ($ = t[80]);
  let at;
  return (
    t[81] !== M ||
    t[82] !== tt ||
    t[83] !== Y ||
    t[84] !== nt ||
    t[85] !== rt ||
    t[86] !== it ||
    t[87] !== Z ||
    t[88] !== Q ||
    t[89] !== $
      ? ((at = (0, q.jsx)(le, {
          open: tt,
          onOpenChange: Y,
          size: `xxwide`,
          contentPosition: nt,
          variant: rt,
          showDialogClose: it,
          shouldIgnoreClickOutside: M,
          contentProps: Z,
          triggerContent: Q,
          children: $,
        })),
        (t[81] = M),
        (t[82] = tt),
        (t[83] = Y),
        (t[84] = nt),
        (t[85] = rt),
        (t[86] = it),
        (t[87] = Z),
        (t[88] = Q),
        (t[89] = $),
        (t[90] = at))
      : (at = t[90]),
    at
  );
}
function Xe(e) {
  e.key === `Enter` && e.nativeEvent.isComposing && e.preventDefault();
}
function Ze(e) {
  return e.stopPropagation();
}
function Qe(e) {
  return e.stopPropagation();
}
var $e, K, q, et;
function J() {
  return (J = e(() => {
    (($e = ye()),
      M(),
      _(),
      O(),
      (K = w()),
      f(),
      p(),
      xe(),
      b(),
      m(),
      L(),
      B(),
      Ke(),
      s(),
      o(),
      W(),
      He(),
      We(),
      S(),
      Me(),
      Ae(),
      Ve(),
      De(),
      V(),
      Ne(),
      (q = E()),
      (et = n({
        sunglasses: {
          id: `restricted.aeonAppearancePicker.avatar.sunglasses`,
          defaultMessage: `Use the sunglasses avatar`,
          description: `Accessible label for selecting the dot avatar with sunglasses`,
        },
        "bow-tie": {
          id: `restricted.aeonAppearancePicker.avatar.bow-tie`,
          defaultMessage: `Use the bow tie avatar`,
          description: `Accessible label for selecting the dot avatar with a bow tie`,
        },
        "balancing-ball": {
          id: `restricted.aeonAppearancePicker.avatar.balancing-ball`,
          defaultMessage: `Use the blossom avatar`,
          description: `Accessible label for selecting the blossom-shaped dot avatar`,
        },
        cowboy: {
          id: `restricted.aeonAppearancePicker.avatar.cowboy`,
          defaultMessage: `Use the cowboy hat avatar`,
          description: `Accessible label for selecting the dot avatar with a cowboy hat`,
        },
        beanie: {
          id: `restricted.aeonAppearancePicker.avatar.beanie`,
          defaultMessage: `Use the beanie avatar`,
          description: `Accessible label for selecting the dot avatar with a beanie`,
        },
        mustache: {
          id: `restricted.aeonAppearancePicker.avatar.mustache`,
          defaultMessage: `Use the red avatar`,
          description: `Accessible label for selecting the red circular dot avatar`,
        },
        pirate: {
          id: `restricted.aeonAppearancePicker.avatar.pirate`,
          defaultMessage: `Use the pirate avatar`,
          description: `Accessible label for selecting the dot avatar with an eye patch`,
        },
        feather: {
          id: `restricted.aeonAppearancePicker.avatar.feather`,
          defaultMessage: `Use the feather avatar`,
          description: `Accessible label for selecting the dot avatar with a feather`,
        },
        monocle: {
          id: `restricted.aeonAppearancePicker.avatar.monocle`,
          defaultMessage: `Use the monocle avatar`,
          description: `Accessible label for selecting the dot avatar with a monocle`,
        },
        "party-hat": {
          id: `restricted.aeonAppearancePicker.avatar.party-hat`,
          defaultMessage: `Use the triangle avatar`,
          description: `Accessible label for selecting the triangular dot avatar`,
        },
        bowler: {
          id: `restricted.aeonAppearancePicker.avatar.bowler`,
          defaultMessage: `Use the bowler hat avatar`,
          description: `Accessible label for selecting the dot avatar with a bowler hat`,
        },
        headphones: {
          id: `restricted.aeonAppearancePicker.avatar.headphones`,
          defaultMessage: `Use the blob avatar`,
          description: `Accessible label for selecting the blob-shaped dot avatar`,
        },
      })));
  }))();
}
function tt(e) {
  let n = (0, Y.c)(26),
    {
      conversationId: r,
      variant: i,
      onClose: o,
      triggerContent: s,
      onCloseAutoFocus: c,
    } = e,
    l = he(ee),
    te = re(),
    { renameThread: u } = Ee(),
    d = _e(),
    f = R(k),
    p = R(j),
    m = C(oe, r),
    ie = C(Te, r),
    h = C(U, r) ?? ie,
    g = C(P, r) || d.state?.archivedConversationPreview === !0,
    _ = C(H, r),
    ae;
  n[0] !== f ||
  n[1] !== r ||
  n[2] !== m ||
  n[3] !== te ||
  n[4] !== g ||
  n[5] !== u ||
  n[6] !== l ||
  n[7] !== p
    ? ((ae = async function (e, n, ee) {
        let i = N(),
          o = () =>
            l.get(k) === f && l.get(j) === p && l.get(oe, r) === m && N() === i;
        if (!o()) return !1;
        let s = l.get(U, r) ?? l.get(Te, r);
        if (!g && n !== s)
          try {
            await u({
              conversationId: r,
              hostId: m,
              previousTitle: s ?? void 0,
              title: n,
            });
          } catch (e) {
            let t = e;
            if (Pe(t)) throw t;
            return !1;
          }
        if (!o()) return !1;
        let c = l.get(H, r);
        if (
          e == null ||
          (ee == null && e.avatar === c?.avatar && e.color === c.color)
        )
          return !0;
        if (T(m) !== `durable`) return (D(r, e), !0);
        let d = l.query.snapshot(a, r),
          re = l.query.snapshot(be);
        try {
          let n = await ne(l, r, e, { pet: ee, onlyIfDefault: !1 });
          if (n != null) {
            if ((await Promise.all([d.cancel(), re.cancel()]), !o())) return !1;
            (t(l, r, n), re.invalidate());
          }
          return o();
        } catch (e) {
          let t = e;
          return o()
            ? (A.warning(`Failed to update an Orbit avatar`, {
                safe: {},
                sensitive: { error: t },
              }),
              l.get(y).danger(
                te.formatMessage({
                  id: `restricted.aeonAppearancePicker.saveError.dot`,
                  defaultMessage: `Unable to save your dot’s avatar`,
                  description: `Error toast when a selected dot avatar could not be saved. Keep the singular term dot untranslated.`,
                }),
                {
                  errorAnalytics: {
                    toastId: `restricted.aeonAppearancePicker.saveError`,
                  },
                },
              ),
              !1)
            : !1;
        }
      }),
      (n[0] = f),
      (n[1] = r),
      (n[2] = m),
      (n[3] = te),
      (n[4] = g),
      (n[5] = u),
      (n[6] = l),
      (n[7] = p),
      (n[8] = ae))
    : (ae = n[8]);
  let se = ae,
    v;
  n[9] !== f || n[10] !== r || n[11] !== m || n[12] !== p
    ? ((v = JSON.stringify([f, p, m, r])),
      (n[9] = f),
      (n[10] = r),
      (n[11] = m),
      (n[12] = p),
      (n[13] = v))
    : (v = n[13]);
  let ce = h ?? null,
    b = T(m) === `durable` ? r : void 0,
    x;
  return (
    n[14] !== _ ||
    n[15] !== r ||
    n[16] !== o ||
    n[17] !== c ||
    n[18] !== g ||
    n[19] !== se ||
    n[20] !== v ||
    n[21] !== ce ||
    n[22] !== b ||
    n[23] !== s ||
    n[24] !== i
      ? ((x = (0, nt.jsx)(
          G,
          {
            appearance: _,
            name: ce,
            identity: r,
            characterConversationId: b,
            variant: i,
            triggerContent: s,
            onCloseAutoFocus: c,
            readOnlyName: g,
            onClose: o,
            onSave: se,
          },
          v,
        )),
        (n[14] = _),
        (n[15] = r),
        (n[16] = o),
        (n[17] = c),
        (n[18] = g),
        (n[19] = se),
        (n[20] = v),
        (n[21] = ce),
        (n[22] = b),
        (n[23] = s),
        (n[24] = i),
        (n[25] = x))
      : (x = n[25]),
    x
  );
}
var Y, nt;
function rt() {
  return (rt = e(() => {
    ((Y = ye()),
      O(),
      f(),
      v(),
      x(),
      ge(),
      h(),
      z(),
      ze(),
      s(),
      de(),
      ue(),
      J(),
      S(),
      Ae(),
      F(),
      l(),
      je(),
      I(),
      Se(),
      V(),
      (nt = E()));
  }))();
}
export { J as i, rt as n, G as r, tt as t };
//# sourceMappingURL=aeon-appearance-picker-30868b213f86.js.map
