import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Ey as n,
  Fy as r,
  GJt as i,
  KJt as a,
  ME as o,
  Nin as s,
  Ny as c,
  Oin as l,
  PE as u,
  QJt as d,
  Rin as f,
  Ry as p,
  Ty as m,
  UPt as h,
  YPt as g,
  ZJt as _,
  _7t as v,
  cfn as y,
  eln as b,
  f7t as x,
  m7t as ee,
  sfn as S,
  y7t as C,
  zy as w,
} from "./app-shared-122c56612a72.js";
import {
  GD as T,
  WD as E,
  XS as D,
  Yln as O,
  ZS as k,
  aO as A,
  qln as j,
  sO as M,
} from "./app-initial-69cd8dbddec5.js";
import { i as N, l as P, o as F, t as I } from "./state-3798730096d5.js";
function L() {
  let e = (0, B.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, H.jsx)(A, {
          title: (0, H.jsx)(E, { slug: `account` }),
          children: (0, H.jsx)(R, {}),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function R() {
  let e = (0, B.c)(2),
    t = C(N),
    n;
  return (
    e[0] === t
      ? (n = e[1])
      : ((n =
          t == null
            ? null
            : (0, H.jsx)(z, { identity: t }, `${t.accountId}:${t.userId}`)),
        (e[0] = t),
        (e[1] = n)),
    n
  );
}
function z(e) {
  let t = (0, B.c)(47),
    { identity: n } = e,
    r = ee(i),
    a = f(),
    { data: l, isPending: u, isError: h, refetch: _ } = v(I, n),
    y = {
      npi: l?.npi ?? ``,
      degree: l?.degree ?? ``,
      medical_license_state: l?.medical_license_state ?? ``,
      medical_license_number: l?.medical_license_number ?? ``,
      physician_eligible_for_cme: l?.physician_eligible_for_cme ?? !1,
    },
    [b, x] = (0, V.useState)(null),
    S = b ?? y,
    C = {
      npi: S.npi.replace(/\D/g, ``),
      degree: S.degree.trim(),
      medical_license_state: S.medical_license_state.trim().toUpperCase(),
      medical_license_number: S.medical_license_number.trim(),
      physician_eligible_for_cme: S.physician_eligible_for_cme,
    },
    w = C.npi.length !== 10,
    T = C.degree.length === 0,
    E;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = /^[A-Z]{2}$/), (t[0] = E))
    : (E = t[0]);
  let O = !E.test(C.medical_license_state),
    k = C.medical_license_number.length === 0,
    A = !C.physician_eligible_for_cme,
    M;
  t[1] !== w || t[2] !== T || t[3] !== O || t[4] !== k || t[5] !== A
    ? ((M = {
        npi: w,
        degree: T,
        medical_license_state: O,
        medical_license_number: k,
        physician_eligible_for_cme: A,
      }),
      (t[1] = w),
      (t[2] = T),
      (t[3] = O),
      (t[4] = k),
      (t[5] = A),
      (t[6] = M))
    : (M = t[6]);
  let F = M,
    L = () => P(r, n, C),
    R;
  t[7] !== a || t[8] !== r || t[9] !== x
    ? ((R = () => {
        (x(null),
          r.get(g).success(
            a.formatMessage({
              id: `cme.profile.saved`,
              defaultMessage: `Medical credentials saved`,
              description: `Toast confirming that the clinician's CME medical profile was saved`,
            }),
          ));
      }),
      (t[7] = a),
      (t[8] = r),
      (t[9] = x),
      (t[10] = R))
    : (R = t[10]);
  let z;
  t[11] !== n || t[12] !== a || t[13] !== r
    ? ((z = () => {
        let e = r.get(N);
        e?.accountId === n.accountId &&
          e.userId === n.userId &&
          r.get(g).danger(
            a.formatMessage({
              id: `cme.profile.saveFailed`,
              defaultMessage: `Unable to save medical credentials. Please try again.`,
              description: `Toast shown when saving the clinician's CME medical profile fails`,
            }),
            { errorAnalytics: { toastId: `cme.profile.saveFailed` } },
          );
      }),
      (t[11] = n),
      (t[12] = a),
      (t[13] = r),
      (t[14] = z))
    : (z = t[14]);
  let W;
  t[15] !== z || t[16] !== L || t[17] !== R
    ? ((W = { mutationFn: L, onSuccess: R, onError: z }),
      (t[15] = z),
      (t[16] = L),
      (t[17] = R),
      (t[18] = W))
    : (W = t[18]);
  let G = d(W),
    K =
      l != null &&
      !Object.values(F).some(te) &&
      (C.npi !== y.npi ||
        C.degree !== y.degree ||
        C.medical_license_state !== y.medical_license_state ||
        C.medical_license_number !== y.medical_license_number ||
        C.physician_eligible_for_cme !== y.physician_eligible_for_cme) &&
      !G.isPending,
    q;
  t[19] !== K || t[20] !== G
    ? ((q = (e) => {
        (e.preventDefault(), K && G.mutate());
      }),
      (t[19] = K),
      (t[20] = G),
      (t[21] = q))
    : (q = t[21]);
  let J;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((J = (0, H.jsx)(D.Header, {
        title: (0, H.jsx)(s, {
          id: `cme.profile.title`,
          defaultMessage: `Medical credentials`,
          description: `Heading for the CME medical credentials form in Account settings`,
        }),
        subtitle: (0, H.jsx)(s, {
          id: `cme.profile.description`,
          defaultMessage: `Used for CME credits and other clinician features. Confirm physician eligibility to claim CME credits.`,
          description: `Explains why medical credentials and physician eligibility are collected in Account settings`,
        }),
      })),
      (t[22] = J))
    : (J = t[22]);
  let Y;
  t[23] === u
    ? (Y = t[24])
    : ((Y = u
        ? (0, H.jsx)(D.Footer, {
            children: (0, H.jsx)(s, {
              id: `cme.profile.loading`,
              defaultMessage: `Loading medical credentials…`,
              description: `Loading state while fetching a clinician's CME medical profile`,
            }),
          })
        : null),
      (t[23] = u),
      (t[24] = Y));
  let X;
  t[25] !== l || t[26] !== h || t[27] !== u || t[28] !== _
    ? ((X =
        !u && h && l == null
          ? (0, H.jsx)(m, {
              children: (0, H.jsx)(c, {
                label: (0, H.jsx)(s, {
                  id: `cme.profile.loadFailed`,
                  defaultMessage: `Unable to load medical credentials`,
                  description: `Error when the CME medical profile could not be loaded`,
                }),
                control: (0, H.jsx)(o, {
                  color: `secondary`,
                  size: `toolbar`,
                  onClick: () => void _(),
                  children: (0, H.jsx)(s, {
                    id: `cme.profile.retry`,
                    defaultMessage: `Try again`,
                    description: `Button to retry loading the CME medical profile`,
                  }),
                }),
              }),
            })
          : null),
      (t[25] = l),
      (t[26] = h),
      (t[27] = u),
      (t[28] = _),
      (t[29] = X))
    : (X = t[29]);
  let Z;
  t[30] !== l ||
  t[31] !== K ||
  t[32] !== b ||
  t[33] !== F ||
  t[34] !== a ||
  t[35] !== u ||
  t[36] !== G ||
  t[37] !== x ||
  t[38] !== S
    ? ((Z =
        !u && l != null
          ? (0, H.jsxs)(H.Fragment, {
              children: [
                (0, H.jsxs)(m, {
                  children: [
                    [
                      {
                        field: `npi`,
                        label: U.npiLabel,
                        placeholder: U.npiPlaceholder,
                        error: U.npiError,
                        maxLength: 20,
                      },
                      {
                        field: `degree`,
                        label: U.degreeLabel,
                        placeholder: U.degreePlaceholder,
                        error: U.degreeError,
                      },
                      {
                        field: `medical_license_state`,
                        label: U.stateLabel,
                        placeholder: U.statePlaceholder,
                        error: U.stateError,
                        maxLength: 2,
                      },
                      {
                        field: `medical_license_number`,
                        label: U.numberLabel,
                        placeholder: U.numberPlaceholder,
                        error: U.numberError,
                      },
                    ].map((e) => {
                      let {
                        field: t,
                        label: n,
                        placeholder: r,
                        error: i,
                        ...o
                      } = e;
                      return (0, H.jsx)(
                        c,
                        {
                          label: (0, H.jsx)(s, { ...n }),
                          description:
                            b != null && F[t] ? (0, H.jsx)(s, { ...i }) : null,
                          variant: `nested`,
                          control: (e) =>
                            (0, H.jsx)(j, {
                              ...e,
                              ...o,
                              "aria-invalid": b != null && F[t],
                              disabled:
                                G.isPending ||
                                (t === `npi` && l?.is_npi_editable === !1),
                              inputMode: t === `npi` ? `numeric` : void 0,
                              placeholder: a.formatMessage(r),
                              value: S[t],
                              onChange: (e) =>
                                x({ ...S, [t]: e.currentTarget.value }),
                            }),
                        },
                        t,
                      );
                    }),
                    (0, H.jsx)(c, {
                      label: (0, H.jsx)(s, { ...U.eligibilityLabel }),
                      description:
                        b != null && F.physician_eligible_for_cme
                          ? (0, H.jsx)(s, { ...U.eligibilityError })
                          : null,
                      control: (e) =>
                        (0, H.jsx)(`div`, {
                          className: `relative`,
                          children: (0, H.jsx)(p, {
                            ...e,
                            checked: S.physician_eligible_for_cme,
                            disabled: G.isPending,
                            onCheckedChange: (e) =>
                              x({ ...S, physician_eligible_for_cme: e }),
                          }),
                        }),
                    }),
                  ],
                }),
                (0, H.jsx)(D.Footer, {
                  children: (0, H.jsx)(`div`, {
                    className: `flex justify-end`,
                    children: (0, H.jsx)(o, {
                      color: `secondary`,
                      size: `toolbar`,
                      type: `submit`,
                      disabled: !K,
                      loading: G.isPending,
                      children: (0, H.jsx)(s, {
                        id: `cme.profile.save`,
                        defaultMessage: `Save`,
                        description: `Button to save the clinician's CME medical profile`,
                      }),
                    }),
                  }),
                }),
              ],
            })
          : null),
      (t[30] = l),
      (t[31] = K),
      (t[32] = b),
      (t[33] = F),
      (t[34] = a),
      (t[35] = u),
      (t[36] = G),
      (t[37] = x),
      (t[38] = S),
      (t[39] = Z))
    : (Z = t[39]);
  let Q;
  t[40] !== Y || t[41] !== X || t[42] !== Z
    ? ((Q = (0, H.jsxs)(D, {
        children: [J, (0, H.jsxs)(D.Content, { children: [Y, X, Z] })],
      })),
      (t[40] = Y),
      (t[41] = X),
      (t[42] = Z),
      (t[43] = Q))
    : (Q = t[43]);
  let $;
  return (
    t[44] !== q || t[45] !== Q
      ? (($ = (0, H.jsx)(`form`, { onSubmit: q, children: Q })),
        (t[44] = q),
        (t[45] = Q),
        (t[46] = $))
      : ($ = t[46]),
    $
  );
}
function te(e) {
  return e;
}
var B, V, H, U;
function W() {
  return (W = e(() => {
    ((B = S()),
      _(),
      x(),
      (V = y()),
      l(),
      u(),
      w(),
      O(),
      h(),
      a(),
      M(),
      k(),
      r(),
      T(),
      n(),
      F(),
      (H = b()),
      (U = t({
        npiLabel: {
          id: `cme.profile.npiLabel`,
          defaultMessage: `National Provider Identifier (NPI)`,
          description: `Label for the clinician's US National Provider Identifier in CME settings`,
        },
        npiPlaceholder: {
          id: `cme.profile.npiPlaceholder`,
          defaultMessage: `Enter your 10-digit NPI`,
          description: `Placeholder for the National Provider Identifier in CME settings`,
        },
        npiError: {
          id: `cme.profile.npiError`,
          defaultMessage: `NPI must be 10 digits`,
          description: `Validation error for the National Provider Identifier in CME settings`,
        },
        degreeLabel: {
          id: `cme.profile.degreeLabel`,
          defaultMessage: `Degree`,
          description: `Label for the clinician's medical degree in CME settings`,
        },
        degreePlaceholder: {
          id: `cme.profile.degreePlaceholder`,
          defaultMessage: `Enter your degree (e.g. MD)`,
          description: `Placeholder for the clinician's medical degree in CME settings`,
        },
        degreeError: {
          id: `cme.profile.degreeError`,
          defaultMessage: `Degree is required`,
          description: `Validation error for a missing medical degree in CME settings`,
        },
        stateLabel: {
          id: `cme.profile.stateLabel`,
          defaultMessage: `Medical license state`,
          description: `Label for the US state that issued the clinician's medical license`,
        },
        statePlaceholder: {
          id: `cme.profile.statePlaceholder`,
          defaultMessage: `Enter a 2-letter state (e.g. DE)`,
          description: `Placeholder for the state abbreviation on the clinician's medical license`,
        },
        stateError: {
          id: `cme.profile.stateError`,
          defaultMessage: `Medical license state must be 2 letters`,
          description: `Validation error for the state abbreviation on the clinician's medical license`,
        },
        numberLabel: {
          id: `cme.profile.numberLabel`,
          defaultMessage: `Medical license number`,
          description: `Label for the clinician's medical license number in CME settings`,
        },
        numberPlaceholder: {
          id: `cme.profile.numberPlaceholder`,
          defaultMessage: `Enter your medical license number`,
          description: `Placeholder for the clinician's medical license number in CME settings`,
        },
        numberError: {
          id: `cme.profile.numberError`,
          defaultMessage: `Medical license number is required`,
          description: `Validation error for a missing medical license number in CME settings`,
        },
        eligibilityLabel: {
          id: `cme.profile.eligibilityLabel`,
          defaultMessage: `I am a physician eligible for CME credits`,
          description: `Checkbox confirming the clinician is a physician eligible to claim continuing medical education credits`,
        },
        eligibilityError: {
          id: `cme.profile.eligibilityError`,
          defaultMessage: `Physician eligibility confirmation is required`,
          description: `Validation error when the clinician has not confirmed physician eligibility for CME credits`,
        },
      })));
  }))();
}
W();
export { L as CmeAccountSettings, R as CmeProfileSettings };
//# sourceMappingURL=profile-settings-6030623fc16e.js.map
