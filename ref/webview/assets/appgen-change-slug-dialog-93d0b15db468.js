import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Din as n,
  GJt as r,
  GS as i,
  Hcn as a,
  KJt as o,
  KS as s,
  ME as c,
  Nin as l,
  Oin as u,
  PE as d,
  Rin as f,
  UPt as p,
  US as m,
  Ucn as h,
  WS as g,
  YPt as _,
  YS as v,
  ZS as y,
  _7t as ee,
  cfn as b,
  dYt as te,
  eC as ne,
  eln as re,
  f7t as x,
  m7t as ie,
  odt as ae,
  sfn as S,
  tC as C,
  uYt as w,
  udt as oe,
  wdt as T,
  xdt as se,
} from "./app-shared-122c56612a72.js";
import { a2t as ce, o2t as le } from "./app-initial-69cd8dbddec5.js";
function E(e) {
  let n = (0, D.c)(67),
    { currentSlug: a, hostedDomainSuffix: o, onClose: u, projectId: d } = e,
    p = ie(r),
    h = f(),
    v = ee(oe, d),
    [b, re] = (0, pe.useState)(a),
    x;
  n[0] === b
    ? (x = n[1])
    : ((x = b.trim().toLowerCase()), (n[0] = b), (n[1] = x));
  let S = x,
    C = le(S, 400),
    w = S === a,
    T;
  n[2] === S
    ? (T = n[3])
    : ((T = S.length > 0 && !me.test(S)), (n[2] = S), (n[3] = T));
  let ce = T,
    E;
  n[4] !== w || n[5] !== S
    ? ((E = !w && me.test(S)), (n[4] = w), (n[5] = S), (n[6] = E))
    : (E = n[6]);
  let A = E,
    j,
    M;
  n[7] !== C || n[8] !== d
    ? ((j = [...ae, d, C]),
      (M = () => se(d, C)),
      (n[7] = C),
      (n[8] = d),
      (n[9] = j),
      (n[10] = M))
    : ((j = n[9]), (M = n[10]));
  let N = A && C === S,
    P;
  n[11] !== j || n[12] !== M || n[13] !== N
    ? ((P = { queryKey: j, queryFn: M, enabled: N, retry: !1, staleTime: 0 }),
      (n[11] = j),
      (n[12] = M),
      (n[13] = N),
      (n[14] = P))
    : (P = n[14]);
  let { data: ge, isError: _e, isFetching: ve, refetch: ye } = te(P),
    be = A && C === S && !ve && !_e && ge?.slug === S ? ge : void 0,
    F = be?.available === !0,
    xe = be?.available === !1,
    Se = ce || xe,
    I = `requirements`;
  w
    ? (I = null)
    : ce
      ? (I = `invalid-format`)
      : A && (C !== S || ve)
        ? (I = `checking`)
        : A && _e
          ? (I = `error`)
          : F
            ? (I = `available`)
            : xe && (I = `unavailable`);
  let Ce = o == null ? null : he,
    we = I == null ? null : k,
    L;
  n[15] !== Ce || n[16] !== we
    ? ((L = [Ce, we].filter(ue)), (n[15] = Ce), (n[16] = we), (n[17] = L))
    : (L = n[17]);
  let Te = L.join(` `),
    Ee = v.isPending,
    De = !v.isPending,
    R;
  n[18] !== v.isPending || n[19] !== u
    ? ((R = (e) => {
        !e && !v.isPending && u();
      }),
      (n[18] = v.isPending),
      (n[19] = u),
      (n[20] = R))
    : (R = n[20]);
  let z;
  n[21] !== v ||
  n[22] !== h ||
  n[23] !== F ||
  n[24] !== u ||
  n[25] !== p ||
  n[26] !== S
    ? ((z = (e) => {
        (e.preventDefault(),
          F &&
            !v.isPending &&
            v.mutateAsync(S).then(
              () => u(),
              () => {
                p.get(_).danger(
                  h.formatMessage({
                    id: `appgenSettings.general.url.changeDialog.submitError`,
                    defaultMessage: `Unable to change site URL`,
                    description: `Error toast shown when a request to change a Site's hosted URL fails`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `sites_settings_slug_save_error`,
                    },
                  },
                );
              },
            ));
      }),
      (n[21] = v),
      (n[22] = h),
      (n[23] = F),
      (n[24] = u),
      (n[25] = p),
      (n[26] = S),
      (n[27] = z))
    : (z = n[27]);
  let B;
  n[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, O.jsx)(ne, {
        children: (0, O.jsx)(l, {
          id: `appgenSettings.general.url.changeDialog.title`,
          defaultMessage: `Change URL`,
          description: `Title of the dialog for changing a Site's hosted URL`,
        }),
      })),
      (n[28] = B))
    : (B = n[28]);
  let V;
  n[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, O.jsx)(i, {
        title: B,
        subtitle: (0, O.jsx)(t, {
          children: (0, O.jsx)(l, {
            id: `appgenSettings.general.url.changeDialog.description`,
            defaultMessage: `Enter a new web address for your site`,
            description: `Short explanation in the dialog for changing a Site's hosted URL`,
          }),
        }),
      })),
      (n[29] = V))
    : (V = n[29]);
  let Oe = v.isPending,
    H;
  n[30] === h
    ? (H = n[31])
    : ((H = h.formatMessage({
        id: `appgenSettings.general.url.changeDialog.inputLabel`,
        defaultMessage: `Site URL name`,
        description: `Label for the editable portion of a Site's hosted URL`,
      })),
      (n[30] = h),
      (n[31] = H));
  let U;
  n[32] !== v.isPending ||
  n[33] !== Te ||
  n[34] !== Se ||
  n[35] !== o ||
  n[36] !== b ||
  n[37] !== H
    ? ((U = (0, O.jsx)(de, {
        describedBy: Te,
        disabled: Oe,
        hasValidationError: Se,
        hostedDomainSuffix: o,
        label: H,
        value: b,
        onChange: re,
      })),
      (n[32] = v.isPending),
      (n[33] = Te),
      (n[34] = Se),
      (n[35] = o),
      (n[36] = b),
      (n[37] = H),
      (n[38] = U))
    : (U = n[38]);
  let W;
  n[39] === ye
    ? (W = n[40])
    : ((W = () => void ye()), (n[39] = ye), (n[40] = W));
  let G;
  n[41] !== I || n[42] !== W
    ? ((G = (0, O.jsx)(fe, { state: I, onRetry: W })),
      (n[41] = I),
      (n[42] = W),
      (n[43] = G))
    : (G = n[43]);
  let K;
  n[44] !== U || n[45] !== G
    ? ((K = (0, O.jsxs)(s, { className: `gap-2`, children: [U, G] })),
      (n[44] = U),
      (n[45] = G),
      (n[46] = K))
    : (K = n[46]);
  let q;
  n[47] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, O.jsx)(l, {
        id: `appgenSettings.general.url.changeDialog.cancel`,
        defaultMessage: `Cancel`,
        description: `Button that closes the Site URL change dialog without saving`,
      })),
      (n[47] = q))
    : (q = n[47]);
  let J;
  n[48] !== v.isPending || n[49] !== u
    ? ((J = (0, O.jsx)(c, {
        color: `ghostSecondary`,
        disabled: v.isPending,
        onClick: u,
        children: q,
      })),
      (n[48] = v.isPending),
      (n[49] = u),
      (n[50] = J))
    : (J = n[50]);
  let ke = !F,
    Y;
  n[51] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Y = (0, O.jsx)(l, {
        id: `appgenSettings.general.url.changeDialog.submit`,
        defaultMessage: `Change URL`,
        description: `Button that submits a new hosted URL name for a Site`,
      })),
      (n[51] = Y))
    : (Y = n[51]);
  let X;
  n[52] !== v.isPending || n[53] !== ke
    ? ((X = (0, O.jsx)(c, {
        disabled: ke,
        loading: v.isPending,
        type: `submit`,
        children: Y,
      })),
      (n[52] = v.isPending),
      (n[53] = ke),
      (n[54] = X))
    : (X = n[54]);
  let Z;
  n[55] !== J || n[56] !== X
    ? ((Z = (0, O.jsxs)(g, { className: `mt-10`, children: [J, X] })),
      (n[55] = J),
      (n[56] = X),
      (n[57] = Z))
    : (Z = n[57]);
  let Q;
  n[58] !== z || n[59] !== K || n[60] !== Z
    ? ((Q = (0, O.jsxs)(m, {
        as: `form`,
        className: `gap-0 px-4 pt-3.5 pb-4`,
        onSubmit: z,
        children: [V, K, Z],
      })),
      (n[58] = z),
      (n[59] = K),
      (n[60] = Z),
      (n[61] = Q))
    : (Q = n[61]);
  let $;
  return (
    n[62] !== v.isPending || n[63] !== De || n[64] !== R || n[65] !== Q
      ? (($ = (0, O.jsx)(y, {
          open: !0,
          size: `compact`,
          shouldIgnoreClickOutside: Ee,
          showDialogClose: De,
          onOpenChange: R,
          children: Q,
        })),
        (n[62] = v.isPending),
        (n[63] = De),
        (n[64] = R),
        (n[65] = Q),
        (n[66] = $))
      : ($ = n[66]),
    $
  );
}
function ue(e) {
  return e != null;
}
function de(e) {
  let t = (0, D.c)(19),
    {
      describedBy: n,
      disabled: r,
      hasValidationError: i,
      hostedDomainSuffix: o,
      label: s,
      onChange: c,
      value: l,
    } = e,
    u = !i && `focus-within:border-chart-blue`,
    d = i && `border-text-danger ring-2 ring-text-danger/20`,
    f = r && `cursor-not-allowed bg-text/5 text-secondary`,
    p;
  t[0] !== u || t[1] !== d || t[2] !== f
    ? ((p = a(
        `flex h-9 w-full min-w-0 items-center overflow-hidden rounded-md border border-primary-outline bg-primary-soft text-sm text-default`,
        u,
        d,
        f,
      )),
      (t[0] = u),
      (t[1] = d),
      (t[2] = f),
      (t[3] = p))
    : (p = t[3]);
  let m = n || void 0,
    h = i || void 0,
    g;
  t[4] === c
    ? (g = t[5])
    : ((g = (e) => c(e.target.value)), (t[4] = c), (t[5] = g));
  let _;
  t[6] !== r ||
  t[7] !== s ||
  t[8] !== m ||
  t[9] !== h ||
  t[10] !== g ||
  t[11] !== l
    ? ((_ = (0, O.jsx)(`input`, {
        autoComplete: `off`,
        autoFocus: !0,
        "aria-describedby": m,
        "aria-invalid": h,
        "aria-label": s,
        className: `h-full min-w-0 flex-1 bg-transparent ps-2.5 outline-none disabled:cursor-not-allowed disabled:text-secondary`,
        disabled: r,
        id: `appgen-site-slug`,
        name: `slug`,
        spellCheck: !1,
        type: `text`,
        value: l,
        onChange: g,
      })),
      (t[6] = r),
      (t[7] = s),
      (t[8] = m),
      (t[9] = h),
      (t[10] = g),
      (t[11] = l),
      (t[12] = _))
    : (_ = t[12]);
  let v;
  t[13] === o
    ? (v = t[14])
    : ((v =
        o == null
          ? null
          : (0, O.jsx)(`span`, {
              id: he,
              className: `max-w-1/2 min-w-0 shrink truncate ps-1 pe-2.5 text-tertiary`,
              children: o,
            })),
      (t[13] = o),
      (t[14] = v));
  let y;
  return (
    t[15] !== p || t[16] !== _ || t[17] !== v
      ? ((y = (0, O.jsxs)(`div`, { className: p, children: [_, v] })),
        (t[15] = p),
        (t[16] = _),
        (t[17] = v),
        (t[18] = y))
      : (y = t[18]),
    y
  );
}
function fe(e) {
  let t = (0, D.c)(10),
    { onRetry: n, state: r } = e;
  if (r == null) return null;
  let i = r === `error` || r === `invalid-format` || r === `unavailable`,
    a = `text-secondary`;
  r === `available` ? (a = `text-chart-green`) : i && (a = `text-danger`);
  let o = `flex min-h-6 items-center gap-1 text-xs ${a}`,
    s = i ? `alert` : `status`,
    u = A[r],
    d;
  t[0] === u
    ? (d = t[1])
    : ((d = (0, O.jsx)(l, { ...u })), (t[0] = u), (t[1] = d));
  let f;
  t[2] !== n || t[3] !== r
    ? ((f =
        r === `error`
          ? (0, O.jsx)(c, {
              color: `ghost`,
              size: `compact`,
              onClick: n,
              children: (0, O.jsx)(l, {
                id: `appgenSettings.general.url.changeDialog.retry`,
                defaultMessage: `Retry`,
                description: `Button that retries a failed hosted Site URL availability check`,
              }),
            })
          : null),
      (t[2] = n),
      (t[3] = r),
      (t[4] = f))
    : (f = t[4]);
  let p;
  return (
    t[5] !== o || t[6] !== s || t[7] !== d || t[8] !== f
      ? ((p = (0, O.jsxs)(`div`, {
          id: k,
          className: o,
          role: s,
          children: [d, f],
        })),
        (t[5] = o),
        (t[6] = s),
        (t[7] = d),
        (t[8] = f),
        (t[9] = p))
      : (p = t[9]),
    p
  );
}
var D, pe, O, me, he, k, A;
function j() {
  return (j = e(() => {
    ((D = S()),
      w(),
      h(),
      x(),
      (pe = b()),
      u(),
      d(),
      C(),
      v(),
      p(),
      o(),
      ce(),
      T(),
      (O = re()),
      (me = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/u),
      (he = `appgen-site-slug-domain`),
      (k = `appgen-site-slug-status`),
      (A = n({
        available: {
          id: `appgenSettings.general.url.changeDialog.available`,
          defaultMessage: `URL is available`,
          description: `Confirmation shown when a hosted Site URL name is available`,
        },
        checking: {
          id: `appgenSettings.general.url.changeDialog.checking`,
          defaultMessage: `Checking availability…`,
          description: `Status shown while checking whether a hosted Site URL name is available`,
        },
        error: {
          id: `appgenSettings.general.url.changeDialog.checkError`,
          defaultMessage: `Unable to check availability`,
          description: `Error shown when the hosted Site URL availability check fails`,
        },
        "invalid-format": {
          id: `appgenSettings.general.url.changeDialog.invalidFormat`,
          defaultMessage: `Start with a letter and use lowercase letters, numbers, or single hyphens`,
          description: `Validation shown when a hosted Site URL name has an unsupported format`,
        },
        requirements: {
          id: `appgenSettings.general.url.changeDialog.requirements`,
          defaultMessage: `Use lowercase letters, numbers, or single hyphens, starting with a letter`,
          description: `Slug format guidance shown below the hosted Site URL input.`,
        },
        unavailable: {
          id: `appgenSettings.general.url.changeDialog.unavailable`,
          defaultMessage: `This URL is not available`,
          description: `Validation shown when a hosted Site URL name is invalid or already in use`,
        },
      })));
  }))();
}
j();
export { E as AppgenChangeSlugDialog };
//# sourceMappingURL=appgen-change-slug-dialog-93d0b15db468.js.map
