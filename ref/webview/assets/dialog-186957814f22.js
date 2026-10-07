import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Bg as n,
  FG as r,
  GJt as i,
  GS as a,
  KJt as o,
  KS as ee,
  LE as te,
  ME as s,
  Mt as c,
  N4 as l,
  Nin as u,
  Oin as d,
  PE as f,
  PG as p,
  RE as m,
  Rin as ne,
  UPt as re,
  US as ie,
  WS as ae,
  YPt as oe,
  YS as h,
  _7t as g,
  cC as se,
  cfn as _,
  eC as ce,
  eln as v,
  f7t as le,
  i6 as ue,
  ikt as de,
  jt as fe,
  lkt as pe,
  m7t as me,
  mkt as y,
  oC as he,
  pC as ge,
  sfn as _e,
  tC as b,
  vtt as x,
  zg as S,
} from "./app-shared-122c56612a72.js";
import { Fhn as ve, Yln as C, qln as w } from "./app-initial-69cd8dbddec5.js";
import { n as T, t as E } from "./contact-ready-1b6ba91cfc3b.js";
import {
  a as D,
  i as O,
  o as k,
  s as A,
} from "./text-message-instructions-8432c08d3ac5.js";
import {
  a as j,
  c as ye,
  l as be,
  n as xe,
  r as Se,
  t as Ce,
} from "./state-fa2d5afea299.js";
function we(e) {
  let t = (0, Ae.c)(42),
    {
      aeonId: r,
      threadId: a,
      initialMode: o,
      initialHandle: ee,
      embedded: te,
      onLinked: s,
      onClaimResult: c,
    } = e,
    l = te !== void 0 && te,
    d = me(i),
    [f, p] = (0, M.useState)(o),
    m = n(),
    {
      data: ne,
      isPending: re,
      isFetching: ie,
      error: ae,
      refetch: h,
    } = g(Ce, r),
    {
      data: se,
      isPending: _,
      isFetching: ce,
      error: v,
      refetch: le,
    } = g(xe, r),
    { mutate: ue, isPending: fe } = g(j, r),
    [y, he] = (0, M.useState)(null),
    ge = y?.error ?? null,
    _e;
  t[0] !== r ||
  t[1] !== l ||
  t[2] !== m ||
  t[3] !== ue ||
  t[4] !== c ||
  t[5] !== s ||
  t[6] !== d
    ? ((_e = (e) => {
        if (d.get(j, r).isPending) return;
        he(null);
        let t = performance.now(),
          n = d.get(de),
          i = d.get(pe),
          a = () => {
            l &&
              d.get(de) === n &&
              d.get(pe) === i &&
              d.get(oe).success(
                (0, N.jsx)(u, {
                  id: `restricted.aeon.email.connected`,
                  defaultMessage: `Email connected`,
                  description: `Confirmation after connecting a dot's email address`,
                }),
              );
          };
        ue(e, {
          onError: (n) => {
            let i = d.get(Ce, r),
              o =
                i.isSuccess &&
                i.data.status === `linked` &&
                i.data.narrow_email_consent_version === 1,
              ee = ye(n);
            if (
              (e.type === `claim` && c?.(t, o ? `success` : ee.code),
              e.type !== `unlink` && o && a(),
              m() &&
                !(
                  e.type === `unlink` &&
                  i.isSuccess &&
                  i.data.status === `unlinked`
                ))
            ) {
              if (e.type !== `unlink` && o) {
                s?.();
                return;
              }
              he({ operation: e.type, error: ee });
            }
          },
          onSuccess: () => {
            (e.type === `claim` && c?.(t, `success`),
              e.type !== `unlink` && a(),
              m() && e.type !== `unlink` && s?.());
          },
        });
      }),
      (t[0] = r),
      (t[1] = l),
      (t[2] = m),
      (t[3] = ue),
      (t[4] = c),
      (t[5] = s),
      (t[6] = d),
      (t[7] = _e))
    : (_e = t[7]);
  let b = _e,
    x = ae == null ? ne : void 0,
    S = _ || ce,
    ve = ie || ce,
    C;
  t[8] !== ae || t[9] !== y?.operation
    ? ((C = ae == null || y?.operation === `claim` ? null : ye(ae)),
      (t[8] = ae),
      (t[9] = y?.operation),
      (t[10] = C))
    : (C = t[10]);
  let w;
  t[11] === v
    ? (w = t[12])
    : ((w = v == null ? null : ye(v)), (t[11] = v), (t[12] = w));
  let T = y?.operation === `unlink`,
    E,
    D,
    O;
  t[13] === b
    ? ((E = t[14]), (D = t[15]), (O = t[16]))
    : ((O = (e) => b({ type: `claim`, body: e })),
      (E = (e) => b({ type: `link`, body: e })),
      (D = () => b({ type: `unlink` })),
      (t[13] = b),
      (t[14] = E),
      (t[15] = D),
      (t[16] = O));
  let k;
  t[17] !== y?.operation ||
  t[18] !== m ||
  t[19] !== s ||
  t[20] !== h ||
  t[21] !== le
    ? ((k = () => {
        (le(),
          h().then((e) => {
            m() &&
              (e.isError ||
                (he((t) =>
                  t?.operation === `unlink` && e.data?.status !== `unlinked`
                    ? t
                    : null,
                ),
                y?.operation !== `unlink` &&
                  e.data?.status === `linked` &&
                  e.data.narrow_email_consent_version === 1 &&
                  s?.()));
          }));
      }),
      (t[17] = y?.operation),
      (t[18] = m),
      (t[19] = s),
      (t[20] = h),
      (t[21] = le),
      (t[22] = k))
    : (k = t[22]);
  let A;
  return (
    t[23] !== l ||
    t[24] !== ee ||
    t[25] !== re ||
    t[26] !== fe ||
    t[27] !== f ||
    t[28] !== se ||
    t[29] !== ge ||
    t[30] !== E ||
    t[31] !== D ||
    t[32] !== k ||
    t[33] !== x ||
    t[34] !== S ||
    t[35] !== ve ||
    t[36] !== C ||
    t[37] !== w ||
    t[38] !== T ||
    t[39] !== O ||
    t[40] !== a
      ? ((A = (0, N.jsx)(Te, {
          initialHandle: ee,
          embedded: l,
          mode: f,
          onModeChange: p,
          email: x,
          options: se,
          isLoading: re,
          isLoadingOptions: S,
          isRefreshing: ve,
          loadError: C,
          optionsError: w,
          isUpdating: fe,
          requestError: ge,
          retryingUnlink: T,
          threadId: a,
          onClaim: O,
          onLink: E,
          onUnlink: D,
          onRefresh: k,
        })),
        (t[23] = l),
        (t[24] = ee),
        (t[25] = re),
        (t[26] = fe),
        (t[27] = f),
        (t[28] = se),
        (t[29] = ge),
        (t[30] = E),
        (t[31] = D),
        (t[32] = k),
        (t[33] = x),
        (t[34] = S),
        (t[35] = ve),
        (t[36] = C),
        (t[37] = w),
        (t[38] = T),
        (t[39] = O),
        (t[40] = a),
        (t[41] = A))
      : (A = t[41]),
    A
  );
}
function Te(e) {
  let n = (0, Ae.c)(155),
    {
      initialHandle: i,
      embedded: o,
      mode: c,
      onModeChange: d,
      email: f,
      options: p,
      isLoading: m,
      isLoadingOptions: re,
      isRefreshing: oe,
      loadError: h,
      optionsError: g,
      isUpdating: _,
      requestError: v,
      retryingUnlink: le,
      threadId: de,
      onClaim: pe,
      onLink: me,
      onUnlink: y,
      onRefresh: ge,
    } = e,
    _e = i === void 0 ? `` : i,
    b = o !== void 0 && o,
    x = le !== void 0 && le,
    S = ne(),
    { email: ve } = r(),
    C = (0, M.useId)(),
    T = b ? `h3` : ce,
    A = b ? `p` : t,
    [j, ye] = (0, M.useState)(_e),
    [be, xe] = (0, M.useState)(!1),
    [Se, Ce] = (0, M.useState)(!1),
    [we, Te] = (0, M.useState)(null),
    [je, Me] = (0, M.useState)(null),
    P = p?.current_claim?.email_address,
    F =
      p?.default_domain != null &&
      p.available_domains.includes(p.default_domain)
        ? p.default_domain
        : null,
    I = P == null && p?.auto_allocate_work_address === !0,
    L = P ?? (I ? p?.suggested_email_address : null),
    Ne;
  n[0] !== L || n[1] !== F
    ? ((Ne = L?.split(`@`)[1] ?? F), (n[0] = L), (n[1] = F), (n[2] = Ne))
    : (Ne = n[2]);
  let Pe = Ne,
    Fe;
  n[3] !== Pe || n[4] !== I
    ? ((Fe =
        I ||
        (Pe != null &&
          /^[^.]+\.chatgpt(?:-staging|-testing)?\.email$/.test(Pe))),
      (n[3] = Pe),
      (n[4] = I),
      (n[5] = Fe))
    : (Fe = n[5]);
  let R = Fe,
    z = L != null || R,
    B;
  n[6] !== I || n[7] !== ve
    ? ((B = ve?.split(`@`)[0].toLowerCase() ?? null),
      I && B != null && (B = B.replaceAll(`-`, ``)),
      (n[6] = I),
      (n[7] = ve),
      (n[8] = B))
    : (B = n[8]);
  let V = L ?? (R && B && F ? `${B}-dot@${F}` : null),
    Ie;
  n[9] !== je || n[10] !== p?.inboxes
    ? ((Ie = p?.inboxes.find((e) => e.inbox_id === je)),
      (n[9] = je),
      (n[10] = p?.inboxes),
      (n[11] = Ie))
    : (Ie = n[11]);
  let H = Ie,
    U = f?.status === `linked`,
    W = m || (!U && h == null && p == null && re),
    Le = p?.narrow_email_enabled === !0,
    Re = U && Le && f.narrow_email_consent_version !== 1,
    ze = h ?? g ?? (v === we ? null : v),
    Be = p != null && !Le,
    Ve = !m && c === `debug` && (U || h != null),
    G = !m && h == null && Le,
    K = G && !U,
    q = K && c === `claim` && L == null && R && !B,
    He = K && c === `claim` && p != null && L == null && F == null,
    J = !m && (h != null || g != null || He),
    Y = re || (J && oe),
    Ue =
      K &&
      c === `claim` &&
      (Se ||
        ze?.code === `invalid_address` ||
        ze?.code === `disallowed_address` ||
        ze?.code === `address_unavailable`),
    X = J || x || ze != null,
    We;
  n[12] !== P || n[13] !== ze || n[14] !== Se || n[15] !== c || n[16] !== K
    ? ((We =
        K && c === `claim` && P == null && Se
          ? { code: `invalid_address` }
          : ze),
      (n[12] = P),
      (n[13] = ze),
      (n[14] = Se),
      (n[15] = c),
      (n[16] = K),
      (n[17] = We))
    : (We = n[17]);
  let Z = We,
    Ge =
      b &&
      !W &&
      (h != null || (!U && (Be || He || q || (g != null && p == null))));
  if (b && W && !_) {
    let e;
    return (
      n[18] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, N.jsx)(D, {})), (n[18] = e))
        : (e = n[18]),
      e
    );
  }
  if (
    b &&
    c === `claim` &&
    U &&
    f.email_address != null &&
    !Re &&
    h == null &&
    p != null
  ) {
    let e;
    return (
      n[19] !== f.email_address || n[20] !== de
        ? ((e = (0, N.jsx)(E, {
            conversationId: de,
            method: `email`,
            destination: f.email_address,
          })),
          (n[19] = f.email_address),
          (n[20] = de),
          (n[21] = e))
        : (e = n[21]),
      e
    );
  }
  let Q = Z != null || He || q,
    Ke = `${C}-description`,
    qe = Q && !Ge ? `text-danger` : void 0,
    Je = Q && !Ge ? `alert` : void 0,
    Ye;
  n[22] !== z || n[23] !== Z || n[24] !== c || n[25] !== K
    ? ((Ye =
        Z == null
          ? null
          : (0, N.jsx)(ke, {
              error: Z,
              editingHandle: K && c === `claim`,
              fixedHandle: z,
            })),
      (n[22] = z),
      (n[23] = Z),
      (n[24] = c),
      (n[25] = K),
      (n[26] = Ye))
    : (Ye = n[26]);
  let Xe;
  n[27] !== Z || n[28] !== He
    ? ((Xe =
        Z == null && He
          ? (0, N.jsx)(u, {
              id: `restricted.aeon.email.settings.domain.unavailable.helpText`,
              defaultMessage: `No email domain is available for this workspace. Try again`,
              description: `Error in email setup when the server has not supplied an available default domain for this account`,
            })
          : null),
      (n[27] = Z),
      (n[28] = He),
      (n[29] = Xe))
    : (Xe = n[29]);
  let Ze;
  n[30] !== Z || n[31] !== q
    ? ((Ze =
        Z == null && q
          ? (0, N.jsx)(u, {
              id: `restricted.aeon.email.dialog.employeeAlias.unavailable`,
              defaultMessage: `Email setup is unavailable for your work email address`,
              description: `Shown when the signed-in employee email is missing, so the required workspace email address cannot be determined`,
            })
          : null),
      (n[30] = Z),
      (n[31] = q),
      (n[32] = Ze))
    : (Ze = n[32]);
  let Qe;
  n[33] !== P || n[34] !== Q || n[35] !== c || n[36] !== Be
    ? ((Qe = Q
        ? null
        : (0, N.jsxs)(N.Fragment, {
            children: [
              Be
                ? (0, N.jsx)(u, {
                    id: `restricted.aeon.email.settings.previewUnavailable.productName`,
                    defaultMessage: `Email is unavailable for your {dot}`,
                    description: `Message in email settings when the account cannot set up or refresh email access. {dot} is the untranslated term for the user's agent.`,
                    values: { dot: `dot` },
                  })
                : null,
              !Be && c === `claim` && P != null
                ? (0, N.jsx)(u, {
                    id: `restricted.aeon.email.dialog.fixedAddress.description.productName`,
                    defaultMessage: `Connect this address to keep emailing your {dot}`,
                    description: `Guidance for reconnecting an email address already owned by the user. {dot} is the untranslated term for the user's agent.`,
                    values: { dot: `dot` },
                  })
                : null,
              !Be && c === `claim` && P == null
                ? (0, N.jsx)(u, {
                    id: `restricted.aeon.email.dialog.claim.description.productName`,
                    defaultMessage: `Claim an email address to email your {dot}`,
                    description: `Instruction below the new email address field. {dot} is the untranslated term for the user's agent.`,
                    values: { dot: `dot` },
                  })
                : null,
              !Be && c === `debug`
                ? (0, N.jsx)(u, {
                    id: `restricted.aeon.email.dialog.debug.description`,
                    defaultMessage: `Link an existing address or manage email setup`,
                    description: `Short description of the dot email debug controls`,
                  })
                : null,
            ],
          })),
      (n[33] = P),
      (n[34] = Q),
      (n[35] = c),
      (n[36] = Be),
      (n[37] = Qe))
    : (Qe = n[37]);
  let $e;
  n[38] !== Je ||
  n[39] !== Ye ||
  n[40] !== Xe ||
  n[41] !== Ze ||
  n[42] !== Qe ||
  n[43] !== Ke ||
  n[44] !== qe
    ? (($e = (0, N.jsxs)(`span`, {
        id: Ke,
        className: qe,
        role: Je,
        children: [Ye, Xe, Ze, Qe],
      })),
      (n[38] = Je),
      (n[39] = Ye),
      (n[40] = Xe),
      (n[41] = Ze),
      (n[42] = Qe),
      (n[43] = Ke),
      (n[44] = qe),
      (n[45] = $e))
    : ($e = n[45]);
  let $ = $e,
    et;
  n[46] !== A ||
  n[47] !== $ ||
  n[48] !== b ||
  n[49] !== W ||
  n[50] !== c ||
  n[51] !== C ||
  n[52] !== R ||
  n[53] !== K
    ? ((et = W
        ? null
        : (0, N.jsxs)(A, {
            className: b
              ? `flex flex-col gap-3 text-sm text-secondary select-none`
              : `text-sm text-secondary select-none`,
            children: [
              $,
              K && c === `claim` && R
                ? (0, N.jsx)(`span`, {
                    id: `${C}-work-account`,
                    className: `block`,
                    children: (0, N.jsx)(u, {
                      id: `restricted.aeon.email.dialog.employeeAlias.fixed`,
                      defaultMessage: `Email addresses can’t be customized for work accounts`,
                      description: `Helper text explaining that the displayed email handle is read-only because this work account requires the signed-in employee's email alias`,
                    }),
                  })
                : null,
            ],
          })),
      (n[46] = A),
      (n[47] = $),
      (n[48] = b),
      (n[49] = W),
      (n[50] = c),
      (n[51] = C),
      (n[52] = R),
      (n[53] = K),
      (n[54] = et))
    : (et = n[54]);
  let tt = et,
    nt;
  n[55] !== b || n[56] !== z || n[57] !== c || n[58] !== C || n[59] !== K
    ? ((nt =
        !b && K && c === `claim` && !z
          ? (0, N.jsx)(`p`, {
              id: `${C}-permanent`,
              className: `text-sm text-secondary select-none`,
              children: (0, N.jsx)(u, {
                id: `restricted.aeon.email.dialog.claim.permanent`,
                defaultMessage: `This email is permanent and cannot be edited`,
                description: `Explains that a Personal dot email address cannot be changed after the user claims it`,
              }),
            })
          : null),
      (n[55] = b),
      (n[56] = z),
      (n[57] = c),
      (n[58] = C),
      (n[59] = K),
      (n[60] = nt))
    : (nt = n[60]);
  let rt = nt;
  if (b && c === `claim` && K && !Ge && Z == null && P == null && !be) {
    let e;
    n[61] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (e) => {
          (e.preventDefault(), xe(!0));
        }),
        (n[61] = e))
      : (e = n[61]);
    let t, r;
    n[62] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, N.jsx)(te, { asset: fe, className: `text-secondary` })),
        (r = (0, N.jsx)(u, {
          id: `restricted.aeon.email.setup.connect`,
          defaultMessage: `Connect Email`,
          description: `Title and action for starting the dot email connection flow`,
        })),
        (n[62] = t),
        (n[63] = r))
      : ((t = n[62]), (r = n[63]));
    let i;
    n[64] === $
      ? (i = n[65])
      : ((i = (0, N.jsx)(O, { icon: t, title: r, description: $ })),
        (n[64] = $),
        (n[65] = i));
    let a;
    n[66] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, N.jsx)(ae, {
          children: (0, N.jsx)(s, {
            color: `primary`,
            size: `detailAction`,
            type: `submit`,
            children: (0, N.jsx)(u, {
              id: `restricted.aeon.email.setup.connect`,
              defaultMessage: `Connect Email`,
              description: `Title and action for starting the dot email connection flow`,
            }),
          }),
        })),
        (n[66] = a))
      : (a = n[66]);
    let o;
    return (
      n[67] === i
        ? (o = n[68])
        : ((o = (0, N.jsxs)(`form`, {
            className: `flex flex-col gap-6`,
            onSubmit: e,
            children: [i, a],
          })),
          (n[67] = i),
          (n[68] = o)),
      o
    );
  }
  let it = b ? void 0 : `viewport`,
    at = b ? `chatgpt` : `default`,
    ot;
  n[69] !== f ||
  n[70] !== B ||
  n[71] !== L ||
  n[72] !== _ ||
  n[73] !== U ||
  n[74] !== j ||
  n[75] !== q ||
  n[76] !== c ||
  n[77] !== J ||
  n[78] !== pe ||
  n[79] !== me ||
  n[80] !== ge ||
  n[81] !== y ||
  n[82] !== p ||
  n[83] !== Y ||
  n[84] !== R ||
  n[85] !== x ||
  n[86] !== F ||
  n[87] !== H ||
  n[88] !== G
    ? ((ot = (e) => {
        if ((e.preventDefault(), _ || Y)) return;
        if (J) {
          ge();
          return;
        }
        if (x) {
          y();
          return;
        }
        if (!G) return;
        let t = U ? f.inbox_id : null;
        if (t != null) me({ inbox_id: t, narrow_email_consent_version: 1 });
        else if (p != null) {
          if (c === `debug` && H != null)
            me({ inbox_id: H.inbox_id, narrow_email_consent_version: 1 });
          else if (c === `claim` && L != null) {
            let e = L.lastIndexOf(`@`);
            pe({
              local_part: L.slice(0, e),
              domain: L.slice(e + 1),
              narrow_email_consent_version: 1,
            });
          } else if (c === `claim` && F != null) {
            if (q) return;
            let e = j.trim().toLowerCase();
            if (
              !R &&
              (ye(e), !/^(?=.{1,30}$)[a-z0-9-]+(?:\.[a-z0-9-]+)*$/.test(e))
            ) {
              Ce(!0);
              return;
            }
            pe({
              local_part: R ? `${B}-dot` : e,
              domain: F,
              narrow_email_consent_version: 1,
            });
          }
        }
      }),
      (n[69] = f),
      (n[70] = B),
      (n[71] = L),
      (n[72] = _),
      (n[73] = U),
      (n[74] = j),
      (n[75] = q),
      (n[76] = c),
      (n[77] = J),
      (n[78] = pe),
      (n[79] = me),
      (n[80] = ge),
      (n[81] = y),
      (n[82] = p),
      (n[83] = Y),
      (n[84] = R),
      (n[85] = x),
      (n[86] = F),
      (n[87] = H),
      (n[88] = G),
      (n[89] = ot))
    : (ot = n[89]);
  let st;
  n[90] !== T ||
  n[91] !== b ||
  n[92] !== z ||
  n[93] !== _ ||
  n[94] !== U ||
  n[95] !== c ||
  n[96] !== d
    ? ((st =
        !b || c === `debug`
          ? (0, N.jsxs)(`div`, {
              className: `flex min-h-6 items-center justify-between gap-2 pe-8`,
              children: [
                (0, N.jsx)(a, {
                  title: (0, N.jsxs)(T, {
                    children: [
                      c === `debug`
                        ? (0, N.jsx)(u, {
                            id: `restricted.aeon.email.dialog.debug.title`,
                            defaultMessage: `Email debug`,
                            description: `Accessible title of the dot email debug dialog for linking an existing address, repairing setup, or removing a link`,
                          })
                        : null,
                      c === `claim` && z
                        ? (0, N.jsx)(u, {
                            id: `restricted.aeon.email.dialog.title.work`,
                            defaultMessage: `Activate email`,
                            description: `Accessible title of the email setup dialog when activating an already claimed address or a fixed work address`,
                          })
                        : null,
                      c === `claim` && !z
                        ? (0, N.jsx)(u, {
                            id: `restricted.aeon.email.dialog.title.claim`,
                            defaultMessage: `Claim an email address`,
                            description: `Accessible title of the dialog for choosing a new email address for a dot`,
                          })
                        : null,
                    ],
                  }),
                }),
                c === `debug` && !U
                  ? (0, N.jsxs)(s, {
                      color: `ghost`,
                      size: `compact`,
                      type: `button`,
                      disabled: _,
                      onClick: () => d(`claim`),
                      children: [
                        (0, N.jsx)(l, {}),
                        (0, N.jsx)(u, {
                          id: `restricted.aeon.email.dialog.back`,
                          defaultMessage: `Back`,
                          description: `Returns from the dot email debug controls to the new email handle form`,
                        }),
                      ],
                    })
                  : (0, N.jsx)(`span`, {}),
                c === `claim`
                  ? (0, N.jsx)(s, {
                      color: `ghost`,
                      size: `compact`,
                      type: `button`,
                      disabled: _,
                      onClick: () => d(`debug`),
                      children: (0, N.jsx)(u, {
                        id: `restricted.aeon.email.dialog.debug`,
                        defaultMessage: `Debug`,
                        description: `Opens dot email debug controls for linking an existing address or repairing setup`,
                      }),
                    })
                  : null,
              ],
            })
          : null),
      (n[90] = T),
      (n[91] = b),
      (n[92] = z),
      (n[93] = _),
      (n[94] = U),
      (n[95] = c),
      (n[96] = d),
      (n[97] = st))
    : (st = n[97]);
  let ct = b ? `flex-1` : void 0,
    lt;
  n[98] !== V ||
  n[99] !== $ ||
  n[100] !== f ||
  n[101] !== b ||
  n[102] !== z ||
  n[103] !== Ue ||
  n[104] !== Q ||
  n[105] !== S ||
  n[106] !== m ||
  n[107] !== _ ||
  n[108] !== U ||
  n[109] !== h ||
  n[110] !== W ||
  n[111] !== j ||
  n[112] !== c ||
  n[113] !== C ||
  n[114] !== p ||
  n[115] !== g ||
  n[116] !== tt ||
  n[117] !== rt ||
  n[118] !== v ||
  n[119] !== R ||
  n[120] !== F ||
  n[121] !== H?.email_address ||
  n[122] !== H?.inbox_id ||
  n[123] !== Ge ||
  n[124] !== K
    ? ((lt = Ge
        ? (0, N.jsx)(O, {
            role: Q ? `alert` : `status`,
            title:
              h != null || g != null
                ? (0, N.jsx)(u, {
                    id: `restricted.aeon.email.dialog.loadErrorTitle`,
                    defaultMessage: `Couldn’t set up Email`,
                    description: `Heading in the contact card when loading email settings fails`,
                  })
                : (0, N.jsx)(u, {
                    id: `restricted.aeon.email.dialog.unavailableTitle`,
                    defaultMessage: `Email unavailable`,
                    description: `Heading when this account has no available email setup`,
                  }),
            description: $,
          })
        : (0, N.jsxs)(k, {
            description: tt,
            children: [
              W ? (0, N.jsx)(Oe, {}) : null,
              !m && h == null && U
                ? (0, N.jsx)(`p`, {
                    className: `text-base font-semibold break-all text-default select-text`,
                    role: `status`,
                    children: f.email_address,
                  })
                : null,
              K &&
                c === `claim` &&
                V != null &&
                (b
                  ? (0, N.jsxs)(`div`, {
                      className: `flex w-full min-w-0 flex-col items-center justify-center gap-1`,
                      children: [
                        (0, N.jsx)(w, {
                          id: C,
                          variant: `inline`,
                          autoSize: !0,
                          readOnly: !0,
                          value: V.slice(0, V.lastIndexOf(`@`)),
                          "aria-label": S.formatMessage({
                            id: `restricted.aeon.email.settings.fixedHandle.label`,
                            defaultMessage: `Email handle`,
                            description: `Accessible label for the read-only dot email handle, the part before the at sign in an existing or work account address`,
                          }),
                          "aria-describedby": `${C}-description ${C}-domain${R ? ` ${C}-work-account` : ``}`,
                        }),
                        (0, N.jsx)(`span`, {
                          id: `${C}-domain`,
                          className: `min-w-0 text-heading-lg leading-snug font-medium text-balance wrap-anywhere text-tertiary select-text`,
                          children: V.slice(V.lastIndexOf(`@`)),
                        }),
                      ],
                    })
                  : (0, N.jsxs)(`p`, {
                      className: `max-w-full text-heading-lg leading-7 font-medium wrap-anywhere text-default select-text`,
                      children: [
                        V.slice(0, V.lastIndexOf(`@`)),
                        (0, N.jsx)(`br`, {}),
                        V.slice(V.lastIndexOf(`@`)),
                      ],
                    })),
              K && p != null && c === `claim` && !z
                ? (0, N.jsxs)(`div`, {
                    className: b
                      ? `flex w-full min-w-0 flex-col items-center justify-center gap-1`
                      : `flex w-full min-w-0 flex-wrap items-center justify-center gap-1`,
                    children: [
                      (0, N.jsx)(`div`, {
                        className: b
                          ? `flex max-w-full min-w-0 items-center gap-1`
                          : `flex w-36 max-w-full items-center`,
                        children: (0, N.jsx)(w, {
                          id: C,
                          variant: b ? `inline` : `rounded`,
                          autoSize: b,
                          autoFocus: !0,
                          autoComplete: `off`,
                          "data-1p-ignore": !0,
                          autoCapitalize: `none`,
                          spellCheck: !1,
                          required: !0,
                          minLength: 1,
                          name: `local_part`,
                          pattern: `[a-z0-9\\-]+(?:\\.[a-z0-9\\-]+)*`,
                          "aria-label": S.formatMessage({
                            id: `restricted.aeon.email.settings.handle.label.handle`,
                            defaultMessage: `Handle`,
                            description: `Accessible label for the Personal email handle, the part before the at sign in a dot email address`,
                          }),
                          "aria-invalid": Ue || void 0,
                          "aria-describedby": `${C}-description${b ? `` : ` ${C}-permanent`}${F == null ? `` : ` ${C}-domain`}`,
                          placeholder: S.formatMessage({
                            id: `restricted.aeon.email.settings.handle.placeholder.handle`,
                            defaultMessage: `Handle`,
                            description: `Placeholder in the empty Personal email handle field, the part before the at sign in a dot email address`,
                          }),
                          title: S.formatMessage({
                            id: `restricted.aeon.email.settings.name.helpText.completeAddress`,
                            defaultMessage: `Use 1–30 letters (a–z), numbers, hyphens, or dots. Don’t start or end with a dot or use two in a row`,
                            description: `Guidance for choosing a Personal dot email handle, the part before the at sign; lowercase ASCII letters, digits, hyphens, and single interior dots are supported, but leading, trailing, and consecutive dots are not. No suffix is added.`,
                          }),
                          value: j,
                          disabled: _ || F == null,
                          onChange: (e) => {
                            (ye(e.target.value),
                              Ce(!1),
                              (v?.code === `invalid_address` ||
                                v?.code === `disallowed_address` ||
                                v?.code === `address_unavailable`) &&
                                Te(v));
                          },
                        }),
                      }),
                      F == null
                        ? null
                        : (0, N.jsx)(`span`, {
                            id: `${C}-domain`,
                            className: b
                              ? `min-w-0 text-heading-lg leading-snug font-medium text-balance wrap-anywhere text-tertiary select-text`
                              : `min-w-0 text-base break-all text-secondary select-text`,
                            children: `@${F}`.split(`.`).map(De),
                          }),
                    ],
                  })
                : null,
              rt,
              K && p != null && c === `debug` && p.inboxes.length === 0
                ? (0, N.jsx)(`p`, {
                    className: `text-sm text-secondary select-none`,
                    children: (0, N.jsx)(u, {
                      id: `restricted.aeon.email.settings.existing.empty`,
                      defaultMessage: `No existing unlinked addresses`,
                      description: `Empty state in dot email debug controls when the user has no owned, unlinked email addresses available`,
                    }),
                  })
                : null,
              K && p != null && c === `debug` && p.inboxes.length > 0
                ? (0, N.jsx)(he, {
                    align: `start`,
                    contentWidth: `menu`,
                    triggerButton: (0, N.jsxs)(s, {
                      className: `w-full`,
                      allowShrink: !0,
                      color: `outlineSurface`,
                      size: `dialogAction`,
                      disabled: _,
                      type: `button`,
                      "aria-label": S.formatMessage({
                        id: `restricted.aeon.email.settings.existing.label`,
                        defaultMessage: `Existing address`,
                        description: `Accessible label for choosing an existing owned email address that is not already linked to a dot`,
                      }),
                      children: [
                        (0, N.jsx)(`span`, {
                          className: `flex min-w-0 flex-1 items-center gap-2`,
                          children: (0, N.jsx)(`span`, {
                            className: `truncate`,
                            children:
                              H?.email_address ??
                              (0, N.jsx)(u, {
                                id: `restricted.aeon.email.settings.existing.placeholder`,
                                defaultMessage: `Choose an existing address`,
                                description: `Placeholder in dot email debug controls for the dropdown of owned addresses that can be linked`,
                              }),
                          }),
                        }),
                        (0, N.jsx)(ue, {}),
                      ],
                    }),
                    children: (0, N.jsx)(se.RadioGroup, {
                      value: H?.inbox_id ?? ``,
                      onValueChange: Me,
                      children: p.inboxes.map(Ee),
                    }),
                  })
                : null,
            ],
          })),
      (n[98] = V),
      (n[99] = $),
      (n[100] = f),
      (n[101] = b),
      (n[102] = z),
      (n[103] = Ue),
      (n[104] = Q),
      (n[105] = S),
      (n[106] = m),
      (n[107] = _),
      (n[108] = U),
      (n[109] = h),
      (n[110] = W),
      (n[111] = j),
      (n[112] = c),
      (n[113] = C),
      (n[114] = p),
      (n[115] = g),
      (n[116] = tt),
      (n[117] = rt),
      (n[118] = v),
      (n[119] = R),
      (n[120] = F),
      (n[121] = H?.email_address),
      (n[122] = H?.inbox_id),
      (n[123] = Ge),
      (n[124] = K),
      (n[125] = lt))
    : (lt = n[125]);
  let ut;
  n[126] !== ct || n[127] !== lt
    ? ((ut = (0, N.jsx)(ee, { className: ct, children: lt })),
      (n[126] = ct),
      (n[127] = lt),
      (n[128] = ut))
    : (ut = n[128]);
  let dt;
  n[129] !== P ||
  n[130] !== b ||
  n[131] !== z ||
  n[132] !== m ||
  n[133] !== _ ||
  n[134] !== U ||
  n[135] !== q ||
  n[136] !== c ||
  n[137] !== Re ||
  n[138] !== J ||
  n[139] !== y ||
  n[140] !== Y ||
  n[141] !== R ||
  n[142] !== X ||
  n[143] !== x ||
  n[144] !== H ||
  n[145] !== G ||
  n[146] !== Ve
    ? ((dt =
        b || Ve || G || J
          ? (0, N.jsx)(`div`, {
              className: b ? `mt-6` : `mt-3`,
              children: (0, N.jsxs)(ae, {
                children: [
                  b || G || J
                    ? (0, N.jsx)(s, {
                        autoFocus: b && c === `claim` && z,
                        color: b ? `primary` : `accent`,
                        size: b ? `detailAction` : void 0,
                        disabled:
                          m ||
                          (!G && !J) ||
                          _ ||
                          Y ||
                          q ||
                          (!J && !U && c === `debug` && H == null),
                        loading: _ || Y,
                        type: `submit`,
                        children:
                          b && c === `claim` && !x && (_ || !X)
                            ? (0, N.jsx)(u, {
                                id: `restricted.aeon.email.setup.connectAction`,
                                defaultMessage: `{pending, select, true {Connecting…} other {Connect Email}}`,
                                description: `Connects the dot's email address, or shows progress while connecting`,
                                values: { pending: _ },
                              })
                            : (0, N.jsxs)(N.Fragment, {
                                children: [
                                  Re && !X
                                    ? (0, N.jsx)(u, {
                                        id: `restricted.aeon.email.settings.enableSending`,
                                        defaultMessage: `Enable email sending`,
                                        description: `Saves the email permission for an address already linked to this dot`,
                                      })
                                    : null,
                                  U && !Re && !X
                                    ? (0, N.jsx)(u, {
                                        id: `restricted.aeon.email.settings.refreshSetup.label`,
                                        defaultMessage: `Refresh email setup`,
                                        description: `Repeats setup for the linked dot address to repair an interrupted setup without claiming another address`,
                                      })
                                    : null,
                                  X
                                    ? (0, N.jsx)(u, {
                                        id: `restricted.aeon.email.dialog.recovery.retry.label`,
                                        defaultMessage: `Try again`,
                                        description: `Retries email setup using the current form, or refreshes settings when required information could not be loaded`,
                                      })
                                    : null,
                                  !X && !U && c === `claim` && z
                                    ? (0, N.jsx)(u, {
                                        id: `restricted.aeon.email.settings.employeeAlias.activate.label`,
                                        defaultMessage: `Activate email`,
                                        description: `Activates an already claimed address or a fixed work address, links it to this dot, and enables email under the dot's normal permissions`,
                                      })
                                    : null,
                                  !X && !U && c === `claim` && P == null && !R
                                    ? (0, N.jsx)(u, {
                                        id: `restricted.aeon.email.settings.claim.label`,
                                        defaultMessage: `Claim email address`,
                                        description: `Claims the chosen email address, links it to this dot, and enables email under the dot's normal permissions`,
                                      })
                                    : null,
                                  !X && !U && c === `debug`
                                    ? (0, N.jsx)(u, {
                                        id: `restricted.aeon.email.settings.link.label`,
                                        defaultMessage: `Link address`,
                                        description: `Links the selected existing address to this dot and enables email under its normal permissions`,
                                      })
                                    : null,
                                ],
                              }),
                      })
                    : null,
                  Ve
                    ? (0, N.jsx)(s, {
                        color: `ghost`,
                        disabled: _ || Y,
                        type: `button`,
                        onClick: y,
                        children: (0, N.jsx)(u, {
                          id: `restricted.aeon.email.settings.unlink.label`,
                          defaultMessage: `Remove email`,
                          description: `Removes the address's link to this dot while keeping the address owned by the user; available in email debug controls`,
                        }),
                      })
                    : null,
                ],
              }),
            })
          : null),
      (n[129] = P),
      (n[130] = b),
      (n[131] = z),
      (n[132] = m),
      (n[133] = _),
      (n[134] = U),
      (n[135] = q),
      (n[136] = c),
      (n[137] = Re),
      (n[138] = J),
      (n[139] = y),
      (n[140] = Y),
      (n[141] = R),
      (n[142] = X),
      (n[143] = x),
      (n[144] = H),
      (n[145] = G),
      (n[146] = Ve),
      (n[147] = dt))
    : (dt = n[147]);
  let ft;
  return (
    n[148] !== it ||
    n[149] !== at ||
    n[150] !== ot ||
    n[151] !== st ||
    n[152] !== ut ||
    n[153] !== dt
      ? ((ft = (0, N.jsxs)(ie, {
          as: `form`,
          size: it,
          variant: at,
          noValidate: !0,
          onSubmit: ot,
          children: [st, ut, dt],
        })),
        (n[148] = it),
        (n[149] = at),
        (n[150] = ot),
        (n[151] = st),
        (n[152] = ut),
        (n[153] = dt),
        (n[154] = ft))
      : (ft = n[154]),
    ft
  );
}
function Ee(e) {
  return (0, N.jsx)(
    se.RadioItem,
    { value: e.inbox_id, children: e.email_address },
    e.inbox_id,
  );
}
function De(e, t, n) {
  let r = t < n.length - 1 ? `${e}.` : e;
  return (0, N.jsxs)(
    M.Fragment,
    { children: [r, t < n.length - 1 ? (0, N.jsx)(`wbr`, {}) : null] },
    `${t}-${e}`,
  );
}
function Oe() {
  let e = (0, Ae.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, N.jsx)(`p`, {
          className: `text-sm text-secondary select-none`,
          role: `status`,
          children: (0, N.jsx)(u, {
            id: `restricted.aeon.email.settings.loading`,
            defaultMessage: `Loading email settings…`,
            description: `Loading indicator while reading the selected dot's email binding or available addresses`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function ke(e) {
  let t = (0, Ae.c)(5),
    { error: n, editingHandle: r, fixedHandle: i } = e;
  if (
    i &&
    (n.code === `invalid_address` ||
      n.code === `disallowed_address` ||
      n.code === `address_unavailable`)
  ) {
    let e;
    return (
      t[0] === n.code
        ? (e = t[1])
        : ((e = (0, N.jsx)(u, {
            id: `restricted.aeon.email.dialog.fixedAddress.error`,
            defaultMessage: `{code, select, address_unavailable {This email address is already taken} disallowed_address {This email address isn’t allowed} other {Email setup is unavailable for this address}}`,
            description: `Explains a setup failure for a fixed email address, either previously claimed or derived from an employee login; the user cannot choose a different handle`,
            values: { code: n.code },
          })),
          (t[0] = n.code),
          (t[1] = e)),
      e
    );
  }
  let a;
  return (
    t[2] !== r || t[3] !== n.code
      ? ((a =
          r &&
          (n.code === `invalid_address` ||
            n.code === `disallowed_address` ||
            n.code === `address_unavailable`)
            ? (0, N.jsx)(u, {
                id: `restricted.aeon.email.dialog.handleError.dot`,
                defaultMessage: `{code, select, address_unavailable {This email address is already taken. Try another} disallowed_address {This email address isn’t allowed. Try another} other {Use 1–30 letters (a–z), numbers, hyphens, or dots. Don’t start or end with a dot or use two in a row}}`,
                description: `Inline feedback after submitting a new email handle, explaining whether its name is taken, rejected by name policy, or incorrectly formatted`,
                values: { code: n.code },
              })
            : (0, N.jsx)(u, {
                id: `restricted.aeon.email.dialog.operationError.productName`,
                defaultMessage: `{code, select, ineligible {Email isn’t available in this workspace} workspace_disabled {Email is disabled by your workspace admin} invalid_address {This email address has an invalid format} disallowed_address {This email address isn’t allowed. Try another} address_unavailable {This email address is already taken. Try another} quota_exceeded {You’ve reached the email address limit for this account} workspace_setup {Email setup isn’t ready for this workspace. Try again} permission_required {Your {dot}’s email needs permission to send messages. Update its app permissions, then retry.} conflict {This address couldn’t be linked to this {dot}} access_denied {Email settings are unavailable. Check your access to this {dot} and workspace.} other {Email setup failed. Try again}}`,
                description: `Email error messages for workspace eligibility, access, address validation, account quota, workspace setup, send permissions, concurrent link changes, or provider failure. {dot} is the untranslated term for the user's agent.`,
                values: { code: n.code, dot: `dot` },
              })),
        (t[2] = r),
        (t[3] = n.code),
        (t[4] = a))
      : (a = t[4]),
    a
  );
}
var Ae, M, N;
function je() {
  return (je = e(() => {
    ((Ae = _e()),
      c(),
      le(),
      (M = _()),
      d(),
      y(),
      p(),
      f(),
      b(),
      h(),
      ge(),
      m(),
      x(),
      C(),
      re(),
      o(),
      S(),
      ve(),
      T(),
      A(),
      be(),
      Se(),
      (N = v()));
  }))();
}
je();
export { we as EmailSettingsDialogBody };
//# sourceMappingURL=dialog-186957814f22.js.map
