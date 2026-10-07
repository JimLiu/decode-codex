const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = ["./sync-151b5413030c.js", "./rolldown-runtime-2d059c5e81f4.js"]),
) => i.map((i) => d[i]);
import { n as e, r as t, t as n } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as r,
  $un as i,
  BS as a,
  Bdn as o,
  Bvt as s,
  Can as c,
  Din as l,
  F5 as u,
  FE as d,
  FG as f,
  Gdn as p,
  Gvt as m,
  Hcn as h,
  Hdn as g,
  IE as _,
  Lg as v,
  ME as y,
  Nin as b,
  Oin as x,
  PE as S,
  PG as C,
  QJt as w,
  QMt as T,
  Qun as E,
  Rg as D,
  Rin as ee,
  Ry as O,
  San as k,
  Sdn as A,
  Ucn as j,
  VS as M,
  Y5t as N,
  ZJt as P,
  _7t as F,
  _Yt as te,
  b6 as ne,
  ban as I,
  cC as L,
  cfn as R,
  d7t as z,
  dYt as re,
  eln as B,
  f7t as ie,
  gYt as ae,
  i6 as oe,
  i7t as se,
  jin as ce,
  jjt as le,
  kjt as ue,
  o9t as de,
  oC as fe,
  pC as pe,
  sfn as me,
  u9t as he,
  uYt as ge,
  udn as _e,
  vtt as ve,
  wan as ye,
  xan as be,
  zy as xe,
} from "./app-shared-122c56612a72.js";
import {
  G2t as Se,
  Jln as Ce,
  Ju as we,
  Uln as Te,
  Uz as Ee,
  Vln as De,
  Wz as Oe,
  XS as ke,
  Yln as Ae,
  ZS as je,
  dtt as Me,
  q2t as Ne,
  qln as Pe,
  qu as Fe,
} from "./app-initial-69cd8dbddec5.js";
function Ie(e) {
  let t = (0, ze.c)(17),
    { submitting: n, onSubmit: r, onBack: i } = e,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = {}), (t[0] = a))
    : (a = t[0]);
  let o;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Be.jsx)(`p`, {
        id: `merchant-acceptance-notice`,
        children: (0, Be.jsx)(b, {
          id: `merchantSettings.agreement.nextAcceptanceStatement`,
          defaultMessage: `By clicking Next, you electronically accept the <terms>OpenAI Merchant Feed Terms of Service</terms> on behalf of your organization, represent that you have the authority to bind your organization to those terms, and agree that this acceptance is legally binding.`,
          description: `First paragraph on the merchant settings agreement form. Clicking Next records acceptance for the representative's verified email domain and opens merchant access for eligible users with that domain. There is no checkbox. The accepting representative asserts authority to bind their organization. The terms tag is a conspicuous link to the Merchant Feed Terms. Next is the button label.`,
          values: { terms: Re },
        }),
      })),
      (t[1] = o))
    : (o = t[1]);
  let s;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, Be.jsx)(`p`, {
        children: (0, Be.jsx)(b, {
          id: `merchantSettings.agreement.privacyStatement`,
          defaultMessage: `You further acknowledge OpenAI’s <privacy>Privacy Policy</privacy> and consent to receive OpenAI Merchant Program updates. You may unsubscribe at any time.`,
          description: `Privacy and program-update notice on the merchant settings agreement form before Next. The privacy tag links to OpenAI's Privacy Policy. OpenAI Merchant Program is the program name.`,
          values: { privacy: Le },
        }),
      })),
      (t[2] = s))
    : (s = t[2]);
  let c;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, Be.jsx)(b, {
        id: `merchantSettings.agreement.back`,
        defaultMessage: `Back`,
        description: `Secondary button below the merchant agreement form. Returns the merchant representative to ChatGPT without submitting an agreement acceptance. Short button label.`,
      })),
      (t[3] = c))
    : (c = t[3]);
  let l;
  t[4] === i
    ? (l = t[5])
    : ((l = (0, Be.jsx)(y, {
        type: `button`,
        color: `secondary`,
        size: `large`,
        radius: `full`,
        onClick: i,
        children: c,
      })),
      (t[4] = i),
      (t[5] = l));
  let u;
  t[6] === n
    ? (u = t[7])
    : ((u = n
        ? (0, Be.jsx)(b, {
            id: `merchantSettings.agreement.submitting`,
            defaultMessage: `Submitting…`,
            description: `Pending button label while merchant settings saves the representative's acceptance of the terms. The button cannot be clicked again while this request is in progress.`,
          })
        : (0, Be.jsx)(b, {
            id: `merchantSettings.agreement.next`,
            defaultMessage: `Next`,
            description: `Primary button on the merchant settings agreement form. Clicking it accepts the Merchant Feed Terms on behalf of the representative's organization, records acceptance for their verified email domain, and opens feed setup after the backend confirms access. Short label referenced by the legal notice immediately above.`,
          })),
      (t[6] = n),
      (t[7] = u));
  let d;
  t[8] !== n || t[9] !== u
    ? ((d = (0, Be.jsx)(y, {
        type: `submit`,
        color: `primary`,
        size: `large`,
        radius: `full`,
        disabled: n,
        "aria-describedby": `merchant-acceptance-notice`,
        children: u,
      })),
      (t[8] = n),
      (t[9] = u),
      (t[10] = d))
    : (d = t[10]);
  let f;
  t[11] !== l || t[12] !== d
    ? ((f = (0, Be.jsxs)(`div`, { className: `flex gap-4`, children: [l, d] })),
      (t[11] = l),
      (t[12] = d),
      (t[13] = f))
    : (f = t[13]);
  let p;
  return (
    t[14] !== r || t[15] !== f
      ? ((p = (0, Be.jsx)(ce, {
          locale: `en-US`,
          defaultLocale: `en-US`,
          messages: a,
          children: (0, Be.jsxs)(`form`, {
            onSubmit: r,
            className: `flex flex-col gap-8 text-base leading-relaxed text-default`,
            lang: `en-US`,
            children: [o, s, f],
          }),
        })),
        (t[14] = r),
        (t[15] = f),
        (t[16] = p))
      : (p = t[16]),
    p
  );
}
function Le(e) {
  return (0, Be.jsx)(De, {
    className: `font-semibold`,
    href: `https://openai.com/policies/privacy-policy/`,
    initiator: `open_in_browser_bridge`,
    underline: `always`,
    children: e,
  });
}
function Re(e) {
  return (0, Be.jsx)(De, {
    className: `font-semibold`,
    href: `https://openai.com/policies/merchant-feed-terms-of-service/`,
    initiator: `open_in_browser_bridge`,
    underline: `always`,
    children: e,
  });
}
var ze, Be;
function Ve() {
  return (Ve = e(() => {
    ((ze = me()), x(), S(), Te(), (Be = B()));
  }))();
}
function He(e) {
  let t = (0, Ue.c)(47),
    { accountId: n, userId: r, children: i } = e,
    a = se(),
    o = (0, We.useRef)(null),
    c,
    l;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = () => () => o.current?.abort()), (l = []), (t[0] = c), (t[1] = l))
    : ((c = t[0]), (l = t[1])),
    (0, We.useEffect)(c, l));
  let u;
  t[2] !== n || t[3] !== r
    ? ((u = [`merchant-agreement`, r, n]), (t[2] = n), (t[3] = r), (t[4] = u))
    : (u = t[4]);
  let f = r != null && n != null,
    p;
  t[5] !== n || t[6] !== r
    ? ((p = async (e) => {
        let { signal: t } = e;
        if (n == null || r == null)
          throw Error(`Merchant identity unavailable`);
        let i = await s.safeGet(`/shopping/merchant-agreement/status`, {
          expectedIdentity: { accountId: n, userId: r },
          signal: t,
          retry: !1,
          expectedErrorStatuses: [403, 503],
        });
        if (
          i.user_id !== r ||
          (i.account_id ?? i.workspace_id) !== n ||
          (i.workspace_id != null && i.workspace_id !== n)
        )
          throw Error(`Merchant access identity changed`);
        return i;
      }),
      (t[5] = n),
      (t[6] = r),
      (t[7] = p))
    : (p = t[7]);
  let m;
  t[8] !== u || t[9] !== f || t[10] !== p
    ? ((m = {
        queryKey: u,
        enabled: f,
        queryFn: p,
        staleTime: 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: `always`,
      }),
      (t[8] = u),
      (t[9] = f),
      (t[10] = p),
      (t[11] = m))
    : (m = t[11]);
  let { data: h, isPending: g, isError: _, refetch: v } = re(m),
    x =
      h?.access === `agreement_required` &&
      (h.account_id ?? h.workspace_id) === n &&
      h.agreement_version === `2026-06-15` &&
      h.consent_version === `2026-09-24-next-streamlined`,
    S;
  t[12] !== n || t[13] !== x || t[14] !== v || t[15] !== r
    ? ((S = {
        mutationFn: async () => {
          if (n == null || r == null || !x || o.current) return;
          let e = new AbortController();
          return (
            (o.current = e),
            s
              .safePost(`/shopping/merchant-agreement/domain/accept`, {
                expectedIdentity: { accountId: n, userId: r },
                signal: e.signal,
                retry: `never`,
                expectedErrorStatuses: [403, 409, 422, 503],
                requestBody: {
                  agreement_version: `2026-06-15`,
                  consent_version: `2026-09-24-next-streamlined`,
                  accepted_terms: !0,
                },
              })
              .then(async (t) => {
                if (
                  (e.signal.throwIfAborted(),
                  (t.account_id ?? t.workspace_id) !== n ||
                    (t.workspace_id != null && t.workspace_id !== n) ||
                    t.user_id !== r)
                )
                  throw Error(`Merchant acceptance identity changed`);
                await v();
              })
              .finally(() => {
                o.current === e && (o.current = null);
              })
          );
        },
        retry: !1,
        gcTime: 0,
      }),
      (t[12] = n),
      (t[13] = x),
      (t[14] = v),
      (t[15] = r),
      (t[16] = S))
    : (S = t[16]);
  let { mutate: C, isPending: T, isError: E } = w(S);
  if (g) {
    let e;
    return (
      t[17] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Ge.jsx)(d, {})), (t[17] = e))
        : (e = t[17]),
      e
    );
  }
  if (!_ && h?.access === `allowed`) {
    let e;
    return (
      t[18] === i
        ? (e = t[19])
        : ((e = (0, Ge.jsx)(Ge.Fragment, { children: i })),
          (t[18] = i),
          (t[19] = e)),
      e
    );
  }
  let D;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, Ge.jsx)(`h1`, {
        className: `text-2xl font-semibold`,
        children: (0, Ge.jsx)(b, {
          id: `merchantSettings.agreement.title`,
          defaultMessage: `Set up merchant access`,
          description: `Title on merchant settings before a representative accepts the terms for the selected workspace`,
        }),
      })),
      (t[20] = D))
    : (D = t[20]);
  let ee;
  t[21] !== _ || t[22] !== E
    ? ((ee =
        (_ || E) &&
        (0, Ge.jsx)(`p`, {
          role: `alert`,
          children: (0, Ge.jsx)(b, {
            id: `merchantSettings.agreement.error`,
            defaultMessage: `We couldn’t complete that request. Please try again.`,
            description: `Error on merchant settings when checking workspace access or recording agreement acceptance fails. The user can retry without creating a duplicate acceptance.`,
          }),
        })),
      (t[21] = _),
      (t[22] = E),
      (t[23] = ee))
    : (ee = t[23]);
  let O;
  t[24] !== h?.access || t[25] !== _
    ? ((O =
        !_ &&
        h?.access === `denied` &&
        (0, Ge.jsx)(`p`, {
          children: (0, Ge.jsx)(b, {
            id: `merchantSettings.agreement.accountDenied`,
            defaultMessage: `Merchant settings aren’t available for this account`,
            description: `Message on merchant settings when the current user or workspace does not qualify for merchant self-serve access. No agreement can be submitted.`,
          }),
        })),
      (t[24] = h?.access),
      (t[25] = _),
      (t[26] = O))
    : (O = t[26]);
  let k;
  t[27] !== x || t[28] !== h?.access || t[29] !== _
    ? ((k =
        !_ &&
        h?.access === `agreement_required` &&
        !x &&
        (0, Ge.jsx)(`p`, {
          children: (0, Ge.jsx)(b, {
            id: `merchantSettings.agreement.unavailable`,
            defaultMessage: `Agreement acceptance isn’t available right now. Please refresh or contact support.`,
            description: `Message on merchant settings when acceptance is disabled or newer consent wording is required before the representative can accept`,
          }),
        })),
      (t[27] = x),
      (t[28] = h?.access),
      (t[29] = _),
      (t[30] = k))
    : (k = t[30]);
  let A;
  t[31] !== x || t[32] !== _ || t[33] !== C || t[34] !== a || t[35] !== T
    ? ((A =
        !_ &&
        x &&
        (0, Ge.jsx)(Ie, {
          submitting: T,
          onSubmit: (e) => {
            (e.preventDefault(), !T && !o.current && C());
          },
          onBack: () => void a(`/`),
        })),
      (t[31] = x),
      (t[32] = _),
      (t[33] = C),
      (t[34] = a),
      (t[35] = T),
      (t[36] = A))
    : (A = t[36]);
  let j;
  t[37] !== x || t[38] !== _ || t[39] !== v
    ? ((j =
        (_ || !x) &&
        (0, Ge.jsx)(y, {
          className: `self-start`,
          color: `secondary`,
          onClick: () => void v(),
          children: (0, Ge.jsx)(b, {
            id: `merchantSettings.agreement.refresh`,
            defaultMessage: `Refresh status`,
            description: `Button on merchant settings to retry loading access or check whether another workspace member has accepted the merchant agreement`,
          }),
        })),
      (t[37] = x),
      (t[38] = _),
      (t[39] = v),
      (t[40] = j))
    : (j = t[40]);
  let M;
  return (
    t[41] !== O || t[42] !== k || t[43] !== A || t[44] !== j || t[45] !== ee
      ? ((M = (0, Ge.jsx)(`main`, {
          className: `h-full overflow-y-auto bg-surface px-6 py-8 text-default`,
          children: (0, Ge.jsxs)(`div`, {
            className: `mx-auto flex min-h-full w-full max-w-3xl flex-col justify-center gap-8`,
            children: [D, ee, O, k, A, j],
          }),
        })),
        (t[41] = O),
        (t[42] = k),
        (t[43] = A),
        (t[44] = j),
        (t[45] = ee),
        (t[46] = M))
      : (M = t[46]),
    M
  );
}
var Ue, We, Ge;
function Ke() {
  return (Ke = e(() => {
    ((Ue = me()),
      P(),
      ge(),
      (We = R()),
      x(),
      N(),
      m(),
      S(),
      _(),
      Ve(),
      (Ge = B()));
  }))();
}
function qe(e) {
  let t = (0, Je.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = h(
        `bg-black! text-white! disabled:opacity-100! aria-disabled:opacity-100!`,
        n,
      )),
      (t[3] = n),
      (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, Ye.jsx)(y, { ...r, className: i, color: `primary` })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
var Je, Ye;
function Xe() {
  return (Xe = e(() => {
    ((Je = me()), j(), S(), (Ye = B()));
  }))();
}
function Ze(e) {
  let t = (0, Qe.c)(32),
    {
      label: n,
      value: r,
      options: i,
      onChange: a,
      disabled: o,
      showLabel: s,
      size: c,
    } = e,
    l = s !== void 0 && s,
    u = c === void 0 ? `compact` : c,
    d = u === `field` ? `gap-1.5` : `gap-1`,
    f;
  t[0] === d
    ? (f = t[1])
    : ((f = h(`flex min-w-0 flex-col`, d)), (t[0] = d), (t[1] = f));
  let p;
  t[2] !== n || t[3] !== l || t[4] !== u
    ? ((p =
        l &&
        (0, $e.jsx)(`span`, {
          className: h(
            `font-medium`,
            u === `field` ? `text-sm text-secondary` : `text-xs`,
          ),
          children: n,
        })),
      (t[2] = n),
      (t[3] = l),
      (t[4] = u),
      (t[5] = p))
    : (p = t[5]);
  let m = u === `field` ? `inputControl` : `settingsSelect`,
    g;
  t[6] !== i || t[7] !== r
    ? ((g = i.find((e) => e.value === r)?.label),
      (t[6] = i),
      (t[7] = r),
      (t[8] = g))
    : (g = t[8]);
  let _;
  t[9] === g
    ? (_ = t[10])
    : ((_ = (0, $e.jsx)(`span`, { className: `truncate`, children: g })),
      (t[9] = g),
      (t[10] = _));
  let v;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, $e.jsx)(oe, { className: `text-tertiary` })), (t[11] = v))
    : (v = t[11]);
  let b;
  t[12] !== o || t[13] !== n || t[14] !== m || t[15] !== _
    ? ((b = (0, $e.jsxs)(y, {
        className: `w-full min-w-0 justify-between`,
        "aria-label": n,
        color: `outlineCard`,
        size: m,
        radius: `small`,
        disabled: o,
        children: [_, v],
      })),
      (t[12] = o),
      (t[13] = n),
      (t[14] = m),
      (t[15] = _),
      (t[16] = b))
    : (b = t[16]);
  let x = String(r),
    S;
  if (t[17] !== a || t[18] !== i) {
    let e;
    (t[20] === a
      ? (e = t[21])
      : ((e = (e) =>
          (0, $e.jsx)(
            L.RadioItem,
            {
              value: String(e.value),
              onSelect: () => a(e.value),
              children: e.label,
            },
            String(e.value),
          )),
        (t[20] = a),
        (t[21] = e)),
      (S = i.map(e)),
      (t[17] = a),
      (t[18] = i),
      (t[19] = S));
  } else S = t[19];
  let C;
  t[22] !== x || t[23] !== S
    ? ((C = (0, $e.jsx)(L.RadioGroup, { value: x, children: S })),
      (t[22] = x),
      (t[23] = S),
      (t[24] = C))
    : (C = t[24]);
  let w;
  t[25] !== b || t[26] !== C
    ? ((w = (0, $e.jsx)(fe, {
        contentWidth: `menuWide`,
        triggerButton: b,
        children: C,
      })),
      (t[25] = b),
      (t[26] = C),
      (t[27] = w))
    : (w = t[27]);
  let T;
  return (
    t[28] !== w || t[29] !== f || t[30] !== p
      ? ((T = (0, $e.jsxs)(`div`, { className: f, children: [p, w] })),
        (t[28] = w),
        (t[29] = f),
        (t[30] = p),
        (t[31] = T))
      : (T = t[31]),
    T
  );
}
var Qe, $e;
function et() {
  return (et = e(() => {
    ((Qe = me()), j(), S(), pe(), ve(), ($e = B()));
  }))();
}
function tt(e) {
  let t = (0, rt.c)(94),
    { feedId: n } = e,
    r = ee(),
    { userId: i, accountId: a } = f(),
    [o, c] = (0, it.useState)(7),
    [l, u] = (0, it.useState)(`all`),
    [d, p] = (0, it.useState)(`newest`),
    m;
  t[0] !== a || t[1] !== o || t[2] !== n || t[3] !== i
    ? ((m = [`merchant-issues`, i, a, n, o]),
      (t[0] = a),
      (t[1] = o),
      (t[2] = n),
      (t[3] = i),
      (t[4] = m))
    : (m = t[4]);
  let h;
  t[5] !== o || t[6] !== n
    ? ((h =
        n == null
          ? he
          : (e) => {
              let { signal: t } = e;
              return s.safeGet(`/shopping/feeds/{feed_id}/uploads`, {
                parameters: {
                  path: { feed_id: n },
                  query: { lookback_days: o ?? void 0, errors_only: !0 },
                },
                signal: t,
              });
            }),
      (t[5] = o),
      (t[6] = n),
      (t[7] = h))
    : (h = t[7]);
  let g;
  t[8] !== m || t[9] !== h
    ? ((g = { queryKey: m, queryFn: h, staleTime: 3e4 }),
      (t[8] = m),
      (t[9] = h),
      (t[10] = g))
    : (g = t[10]);
  let { data: _, isPending: v, isError: y, refetch: x } = re(g),
    S,
    C,
    w,
    T,
    E,
    D,
    O,
    k,
    A,
    j,
    M;
  if (
    t[11] !== _?.truncated ||
    t[12] !== _?.uploads ||
    t[13] !== o ||
    t[14] !== n ||
    t[15] !== r ||
    t[16] !== y ||
    t[17] !== v ||
    t[18] !== l ||
    t[19] !== d ||
    t[20] !== x
  ) {
    let e = _?.uploads
      .filter(
        (e) =>
          (e.status === `failed` || e.status === `completed_with_errors`) &&
          (l === `all` ||
            (l === `unclassified`
              ? !e.diagnostics?.length
              : e.diagnostics?.some((e) => e.code === l))),
      )
      .sort(
        (e, t) =>
          (Date.parse(e.uploaded_at) - Date.parse(t.uploaded_at)) *
          (d === `oldest` ? 1 : -1),
      );
    ((C = ke), (S = ke.Content), (D = `gap-4`));
    let i;
    t[32] === r
      ? (i = t[33])
      : ((i = r.formatMessage({
          id: `merchantSettings.issueRange`,
          defaultMessage: `Time range`,
          description: `Lookback period for feed errors`,
        })),
        (t[32] = r),
        (t[33] = i));
    let a;
    t[34] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = [1, 3, 7, 30, 90]), (t[34] = a))
      : (a = t[34]);
    let s;
    t[35] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = a.map(nt)), (t[35] = s))
      : (s = t[35]);
    let f;
    t[36] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((f = [
          ...s,
          {
            value: null,
            label: (0, V.jsx)(b, {
              id: `merchantSettings.allTime`,
              defaultMessage: `All time (up to 100 runs)`,
              description: `Shows all available upload history`,
            }),
          },
        ]),
        (t[36] = f))
      : (f = t[36]);
    let m;
    t[37] !== o || t[38] !== i
      ? ((m = (0, V.jsx)(Ze, {
          size: `field`,
          showLabel: !0,
          label: i,
          value: o,
          onChange: c,
          options: f,
        })),
        (t[37] = o),
        (t[38] = i),
        (t[39] = m))
      : (m = t[39]);
    let h;
    t[40] === r
      ? (h = t[41])
      : ((h = r.formatMessage({
          id: `merchantSettings.issueType`,
          defaultMessage: `Issue type`,
          description: `Filters upload history by diagnostic type`,
        })),
        (t[40] = r),
        (t[41] = h));
    let g;
    t[42] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((g = {
          value: `all`,
          label: (0, V.jsx)(b, {
            id: `merchantSettings.allIssues`,
            defaultMessage: `All issue types`,
            description: `Do not filter upload diagnostic types`,
          }),
        }),
        (t[42] = g))
      : (g = t[42]);
    let ee;
    t[43] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((ee = {
          value: `missing_required_column`,
          label: (0, V.jsx)(b, {
            id: `merchantSettings.missingColumn`,
            defaultMessage: `Missing required column`,
            description: `Feed is missing a required column`,
          }),
        }),
        (t[43] = ee))
      : (ee = t[43]);
    let N;
    t[44] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((N = {
          value: `invalid_value`,
          label: (0, V.jsx)(b, {
            id: `merchantSettings.invalidValue`,
            defaultMessage: `Invalid value`,
            description: `Feed contains invalid field values`,
          }),
        }),
        (t[44] = N))
      : (N = t[44]);
    let P;
    t[45] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((P = {
          value: `invalid_gzip`,
          label: (0, V.jsx)(b, {
            id: `merchantSettings.invalidGzip`,
            defaultMessage: `Invalid gzip file`,
            description: `Upload could not be decompressed as gzip`,
          }),
        }),
        (t[45] = P))
      : (P = t[45]);
    let F;
    t[46] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((F = {
          value: `unsupported_file_type`,
          label: (0, V.jsx)(b, {
            id: `merchantSettings.unsupportedType`,
            defaultMessage: `Unsupported file type`,
            description: `Upload uses an unsupported file format`,
          }),
        }),
        (t[46] = F))
      : (F = t[46]);
    let te;
    t[47] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((te = {
          value: `invalid_sftp_directory_layout`,
          label: (0, V.jsx)(b, {
            id: `merchantSettings.invalidLayout`,
            defaultMessage: `SFTP directory layout`,
            description: `Uploaded files are in unsupported SFTP subdirectories`,
          }),
        }),
        (t[47] = te))
      : (te = t[47]);
    let ne;
    t[48] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((ne = [
          g,
          ee,
          N,
          P,
          F,
          te,
          {
            value: `unclassified`,
            label: (0, V.jsx)(b, {
              id: `merchantSettings.unclassified`,
              defaultMessage: `Unclassified`,
              description: `Failed upload with no structured diagnostics`,
            }),
          },
        ]),
        (t[48] = ne))
      : (ne = t[48]);
    let I;
    t[49] !== l || t[50] !== h
      ? ((I = (0, V.jsx)(Ze, {
          size: `field`,
          showLabel: !0,
          label: h,
          value: l,
          onChange: u,
          options: ne,
        })),
        (t[49] = l),
        (t[50] = h),
        (t[51] = I))
      : (I = t[51]);
    let L;
    t[52] === r
      ? (L = t[53])
      : ((L = r.formatMessage({
          id: `merchantSettings.issueOrder`,
          defaultMessage: `Sort by`,
          description: `Sort order of feed upload errors`,
        })),
        (t[52] = r),
        (t[53] = L));
    let R;
    t[54] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((R = {
          value: `newest`,
          label: (0, V.jsx)(b, {
            id: `merchantSettings.latestFirst`,
            defaultMessage: `Most recent`,
            description: `Sort uploads newest first`,
          }),
        }),
        (t[54] = R))
      : (R = t[54]);
    let z;
    t[55] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((z = [
          R,
          {
            value: `oldest`,
            label: (0, V.jsx)(b, {
              id: `merchantSettings.earliestFirst`,
              defaultMessage: `Oldest`,
              description: `Sort uploads oldest first`,
            }),
          },
        ]),
        (t[55] = z))
      : (z = t[55]);
    let re;
    t[56] !== d || t[57] !== L
      ? ((re = (0, V.jsx)(Ze, {
          size: `field`,
          showLabel: !0,
          label: L,
          value: d,
          onChange: p,
          options: z,
        })),
        (t[56] = d),
        (t[57] = L),
        (t[58] = re))
      : (re = t[58]);
    let B = n == null || v,
      ie;
    t[59] === x
      ? (ie = t[60])
      : ((ie = () => void x()), (t[59] = x), (t[60] = ie));
    let ae;
    t[61] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((ae = (0, V.jsx)(b, {
          id: `merchantSettings.refreshIssues`,
          defaultMessage: `Refresh`,
          description: `Reloads upload errors`,
        })),
        (t[61] = ae))
      : (ae = t[61]);
    let oe;
    (t[62] !== B || t[63] !== ie
      ? ((oe = (0, V.jsx)(qe, {
          className: `self-end justify-self-end`,
          size: `dialog`,
          disabled: B,
          onClick: ie,
          children: ae,
        })),
        (t[62] = B),
        (t[63] = ie),
        (t[64] = oe))
      : (oe = t[64]),
      t[65] !== m || t[66] !== I || t[67] !== re || t[68] !== oe
        ? ((O = (0, V.jsxs)(`div`, {
            className: `grid grid-cols-1 items-end gap-3 sm:grid-cols-2 xl:grid-cols-[1fr_1.3fr_1fr_auto]`,
            children: [m, I, re, oe],
          })),
          (t[65] = m),
          (t[66] = I),
          (t[67] = re),
          (t[68] = oe),
          (t[69] = O))
        : (O = t[69]),
      t[70] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = (0, V.jsx)(`p`, {
            className: `text-xs text-secondary`,
            children: (0, V.jsx)(b, {
              id: `merchantSettings.issueLimit`,
              defaultMessage: `Checks up to the latest 100 runs in the selected time range. Older retained history may not be shown.`,
              description: `Scope of feed issue history results`,
            }),
          })),
          (t[70] = k))
        : (k = t[70]),
      t[71] === n
        ? (A = t[72])
        : ((A =
            n == null &&
            (0, V.jsx)(`p`, {
              className: `rounded-lg bg-(--color-background-secondary-soft)/60 p-4 text-sm text-secondary dark:bg-(--color-background-secondary-soft)/30`,
              children: (0, V.jsx)(b, {
                id: `merchantSettings.selectForIssues`,
                defaultMessage: `Select a merchant above to check for issues.`,
                description: `No merchant selected for issue history`,
              }),
            })),
          (t[71] = n),
          (t[72] = A)),
      t[73] !== n || t[74] !== v
        ? ((j =
            n != null &&
            v &&
            (0, V.jsx)(`p`, {
              role: `status`,
              children: (0, V.jsx)(b, {
                id: `merchantSettings.issuesLoading`,
                defaultMessage: `Loading feed issues…`,
                description: `Upload history loading`,
              }),
            })),
          (t[73] = n),
          (t[74] = v),
          (t[75] = j))
        : (j = t[75]),
      t[76] === y
        ? (M = t[77])
        : ((M =
            y &&
            (0, V.jsx)(`p`, {
              role: `alert`,
              children: (0, V.jsx)(b, {
                id: `merchantSettings.issuesError`,
                defaultMessage: `Couldn’t load feed issues. Try refreshing.`,
                description: `Upload error history request failed`,
              }),
            })),
          (t[76] = y),
          (t[77] = M)),
      t[78] === _?.truncated
        ? (w = t[79])
        : ((w =
            _?.truncated &&
            (0, V.jsx)(`p`, {
              children: (0, V.jsx)(b, {
                id: `merchantSettings.truncated`,
                defaultMessage: `Showing partial results. Select a shorter time range to see all matching issues.`,
                description: `Backend capped upload error history results`,
              }),
            })),
          (t[78] = _?.truncated),
          (t[79] = w)),
      (T =
        e?.length === 0 &&
        (0, V.jsx)(`p`, {
          children: (0, V.jsx)(b, {
            id: `merchantSettings.noIssues`,
            defaultMessage: `No matching feed issues`,
            description: `No failed uploads match the current filters`,
          }),
        })),
      (E = e?.map((e) =>
        (0, V.jsxs)(
          `details`,
          {
            children: [
              (0, V.jsx)(`summary`, {
                children: (0, V.jsx)(b, {
                  id: `merchantSettings.uploadIssue`,
                  defaultMessage: `{date} · {source} · {status}`,
                  description: `Upload time, source and failure status`,
                  values: {
                    date: r.formatDate(e.uploaded_at, {
                      dateStyle: `medium`,
                      timeStyle: `short`,
                    }),
                    source: e.source,
                    status: e.status,
                  },
                }),
              }),
              (0, V.jsxs)(`div`, {
                className: `flex flex-col gap-3`,
                children: [
                  (0, V.jsx)(`code`, {
                    className: `break-all select-text`,
                    children: e.upload_id,
                  }),
                  (0, V.jsx)(`p`, {
                    children: (0, V.jsx)(b, {
                      id: `merchantSettings.uploadRows`,
                      defaultMessage: `Accepted rows: {accepted}. Rejected rows: {rejected}.`,
                      description: `Known row counts for an upload; unavailable counts are shown as a dash`,
                      values: {
                        accepted:
                          e.rows_accepted == null
                            ? `—`
                            : r.formatNumber(e.rows_accepted),
                        rejected:
                          e.rows_rejected == null
                            ? `—`
                            : r.formatNumber(e.rows_rejected),
                      },
                    }),
                  }),
                  e.diagnostics?.map((e, t) =>
                    (0, V.jsx)(
                      `p`,
                      {
                        children: (0, V.jsx)(b, {
                          id: `merchantSettings.uploadDiagnostic`,
                          defaultMessage: `{code} · {field} · Affected rows: {rows}`,
                          description: `Upload diagnostic code, optional field, and affected row count`,
                          values: {
                            code: e.code,
                            field: e.field ?? `—`,
                            rows:
                              e.rows_affected == null
                                ? `—`
                                : r.formatNumber(e.rows_affected),
                          },
                        }),
                      },
                      t,
                    ),
                  ),
                ],
              }),
            ],
          },
          e.upload_id,
        ),
      )),
      (t[11] = _?.truncated),
      (t[12] = _?.uploads),
      (t[13] = o),
      (t[14] = n),
      (t[15] = r),
      (t[16] = y),
      (t[17] = v),
      (t[18] = l),
      (t[19] = d),
      (t[20] = x),
      (t[21] = S),
      (t[22] = C),
      (t[23] = w),
      (t[24] = T),
      (t[25] = E),
      (t[26] = D),
      (t[27] = O),
      (t[28] = k),
      (t[29] = A),
      (t[30] = j),
      (t[31] = M));
  } else
    ((S = t[21]),
      (C = t[22]),
      (w = t[23]),
      (T = t[24]),
      (E = t[25]),
      (D = t[26]),
      (O = t[27]),
      (k = t[28]),
      (A = t[29]),
      (j = t[30]),
      (M = t[31]));
  let N;
  t[80] !== S ||
  t[81] !== w ||
  t[82] !== T ||
  t[83] !== E ||
  t[84] !== D ||
  t[85] !== O ||
  t[86] !== k ||
  t[87] !== A ||
  t[88] !== j ||
  t[89] !== M
    ? ((N = (0, V.jsxs)(S, {
        className: D,
        children: [O, k, A, j, M, w, T, E],
      })),
      (t[80] = S),
      (t[81] = w),
      (t[82] = T),
      (t[83] = E),
      (t[84] = D),
      (t[85] = O),
      (t[86] = k),
      (t[87] = A),
      (t[88] = j),
      (t[89] = M),
      (t[90] = N))
    : (N = t[90]);
  let P;
  return (
    t[91] !== C || t[92] !== N
      ? ((P = (0, V.jsx)(C, { children: N })),
        (t[91] = C),
        (t[92] = N),
        (t[93] = P))
      : (P = t[93]),
    P
  );
}
function nt(e) {
  return {
    value: e,
    label:
      e === 90
        ? (0, V.jsx)(b, {
            id: `merchantSettings.threeMonths`,
            defaultMessage: `3 months`,
            description: `Merchant feed issue history lookback option for the past 90 days`,
          })
        : (0, V.jsx)(b, {
            id: `merchantSettings.lastDays`,
            defaultMessage: `{days, plural, one {# day} other {# days}}`,
            description: `Upload history lookback period`,
            values: { days: e },
          }),
  };
}
var rt, it, V;
function at() {
  return (at = e(() => {
    ((rt = me()),
      de(),
      ge(),
      (it = R()),
      x(),
      C(),
      m(),
      je(),
      Xe(),
      et(),
      (V = B()));
  }))();
}
function ot(e) {
  let t = e.trim();
  if (!/^\d{4}-\d{2}-\d{2}T/.test(t)) return t;
  let n = Date.parse(t);
  return Number.isNaN(n) ? t : new Date(n).toISOString().replace(/[-:.]/g, ``);
}
function st(e) {
  if (!e) return null;
  let t = e.replace(
      /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(\d{3,6})Z$/,
      (e, t, n, r, i, a, o, s) =>
        `${t}-${n}-${r}T${i}:${a}:${o}.${s.slice(0, 3)}Z`,
    ),
    n = Date.parse(t);
  return Number.isFinite(n) ? n : null;
}
function ct(e) {
  let t = (0, St.c)(55),
    { feedId: n } = e,
    r = ee(),
    { userId: i, accountId: a } = f(),
    [o, c] = (0, Ct.useState)(null),
    [l, u] = (0, Ct.useState)(`all`),
    d;
  t[0] !== a || t[1] !== n || t[2] !== i
    ? ((d = [`merchant-runs`, i, a, n]),
      (t[0] = a),
      (t[1] = n),
      (t[2] = i),
      (t[3] = d))
    : (d = t[3]);
  let p;
  t[4] === n
    ? (p = t[5])
    : ((p =
        n == null
          ? he
          : (e) => {
              let { signal: t } = e;
              return s.safeGet(`/shopping/feeds/{feed_id}/runs`, {
                parameters: { path: { feed_id: n } },
                signal: t,
              });
            }),
      (t[4] = n),
      (t[5] = p));
  let m;
  t[6] !== d || t[7] !== p
    ? ((m = { queryKey: d, queryFn: p, staleTime: 1e4, refetchInterval: 15e3 }),
      (t[6] = d),
      (t[7] = p),
      (t[8] = m))
    : (m = t[8]);
  let { data: h, isPending: g, isError: _, refetch: v } = re(m),
    x,
    S,
    C,
    w,
    T;
  if (t[9] !== h?.runs || t[10] !== r || t[11] !== o || t[12] !== l) {
    w = h?.runs.toSorted(dt);
    let e = w?.filter((e) => l === `all` || (e.source ?? `unknown`) === l);
    ((C = e?.find((e) => e.run_id === o) ?? e?.[0]),
      (S = w?.find(ut)),
      (x =
        C?.feed_type === `snapshot` || C?.feed_type === `incremental`
          ? C.feed_type
          : null),
      (T =
        w != null &&
        w.length > 0 &&
        (0, H.jsxs)(`div`, {
          className: `flex flex-col gap-3 rounded-lg border border-subtle p-4`,
          children: [
            (0, H.jsx)(`h3`, {
              className: `text-sm font-semibold`,
              children: (0, H.jsx)(b, {
                id: `merchantSettings.runHistory`,
                defaultMessage: `Recent runs`,
                description: `Recent feed ingestion history heading`,
              }),
            }),
            (0, H.jsx)(Ze, {
              label: r.formatMessage({
                id: `merchantSettings.sourceFilter`,
                defaultMessage: `Filter by source`,
                description: `Accessible label for filtering a merchant's ingestion history by upload source`,
              }),
              value: l,
              onChange: (e) => {
                (u(e), c(null));
              },
              options: [
                `all`,
                `file_upload`,
                `hosted_url`,
                `sftp`,
                `unknown`,
              ].map(lt),
            }),
            e?.length === 0 &&
              (0, H.jsx)(`p`, {
                children: (0, H.jsx)(b, {
                  id: `merchantSettings.noSourceRuns`,
                  defaultMessage: `No ingestion runs for this source`,
                  description: `Empty state when a merchant's ingestion source filter has no matching runs`,
                }),
              }),
            (0, H.jsx)(`ol`, {
              className: `flex flex-col gap-3`,
              children: e?.map((e) => {
                let t = st(e.timestamp);
                return (0, H.jsxs)(
                  `li`,
                  {
                    className: `flex flex-wrap items-center justify-between gap-3 border-t border-subtle pt-3 text-sm`,
                    children: [
                      (0, H.jsxs)(`div`, {
                        className: `flex min-w-0 flex-col gap-1`,
                        children: [
                          (0, H.jsx)(`p`, {
                            className: `font-medium`,
                            children: (0, H.jsx)(b, { ...wt[e.status] }),
                          }),
                          (0, H.jsx)(`p`, {
                            className: `text-xs text-secondary`,
                            children: (0, H.jsx)(b, {
                              ...wt[e.source ?? `unknown`],
                            }),
                          }),
                          (0, H.jsx)(`p`, {
                            className: `text-xs text-secondary`,
                            children:
                              t == null
                                ? (0, H.jsx)(b, { ...wt.unavailable })
                                : r.formatDate(t, {
                                    dateStyle: `medium`,
                                    timeStyle: `short`,
                                  }),
                          }),
                          e.status_message &&
                            (0, H.jsx)(`p`, {
                              className: `text-xs text-secondary`,
                              children: e.status_message,
                            }),
                        ],
                      }),
                      (0, H.jsx)(y, {
                        color: `ghostActive`,
                        size: `actionSm`,
                        "aria-pressed": e.run_id === C?.run_id,
                        onClick: () => c(e.run_id),
                        children: (0, H.jsx)(b, {
                          id: `merchantSettings.viewRun`,
                          defaultMessage: `View details`,
                          description: `Selects a historical feed run for metrics and diagnostics`,
                        }),
                      }),
                    ],
                  },
                  e.run_id,
                );
              }),
            }),
          ],
        })),
      (t[9] = h?.runs),
      (t[10] = r),
      (t[11] = o),
      (t[12] = l),
      (t[13] = x),
      (t[14] = S),
      (t[15] = C),
      (t[16] = w),
      (t[17] = T));
  } else ((x = t[13]), (S = t[14]), (C = t[15]), (w = t[16]), (T = t[17]));
  let E;
  t[18] === T
    ? (E = t[19])
    : ((E = (0, H.jsx)(H.Fragment, { children: T })), (t[18] = T), (t[19] = E));
  let D = E,
    O;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, H.jsx)(`h3`, {
        className: `sr-only`,
        children: (0, H.jsx)(b, {
          id: `merchantSettings.runs`,
          defaultMessage: `Ingestion metrics`,
          description: `Merchant feed processing runs and their outcomes`,
        }),
      })),
      (t[20] = O))
    : (O = t[20]);
  let k = n == null,
    A;
  t[21] === v ? (A = t[22]) : ((A = () => void v()), (t[21] = v), (t[22] = A));
  let j;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, H.jsx)(b, {
        id: `merchantSettings.refresh`,
        defaultMessage: `Refresh runs`,
        description: `Refreshes merchant feed run history`,
      })),
      (t[23] = j))
    : (j = t[23]);
  let M;
  t[24] !== k || t[25] !== A
    ? ((M = (0, H.jsxs)(`div`, {
        className: `mb-4 flex justify-end`,
        children: [
          O,
          (0, H.jsx)(qe, {
            size: `dialog`,
            disabled: k,
            onClick: A,
            children: j,
          }),
        ],
      })),
      (t[24] = k),
      (t[25] = A),
      (t[26] = M))
    : (M = t[26]);
  let N;
  t[27] === n
    ? (N = t[28])
    : ((N =
        n == null &&
        (0, H.jsx)(`p`, {
          className: `rounded-lg border border-subtle bg-(--color-background-secondary-soft)/60 p-4 text-sm text-secondary dark:bg-(--color-background-secondary-soft)/30`,
          children: (0, H.jsx)(b, {
            id: `merchantSettings.selectForRuns`,
            defaultMessage: `Enter a merchant name above to view ingestion metrics.`,
            description: `No merchant selected for run history`,
          }),
        })),
      (t[27] = n),
      (t[28] = N));
  let P;
  t[29] !== n || t[30] !== g
    ? ((P =
        n != null &&
        g &&
        (0, H.jsx)(`p`, {
          role: `status`,
          children: (0, H.jsx)(b, {
            id: `merchantSettings.runsLoading`,
            defaultMessage: `Loading ingestion runs…`,
            description: `Feed run history loading status`,
          }),
        })),
      (t[29] = n),
      (t[30] = g),
      (t[31] = P))
    : (P = t[31]);
  let F;
  t[32] === _
    ? (F = t[33])
    : ((F =
        _ &&
        (0, H.jsx)(`p`, {
          role: `alert`,
          children: (0, H.jsx)(b, {
            id: `merchantSettings.runsError`,
            defaultMessage: `Couldn’t load recent ingestion runs. Try refreshing.`,
            description: `Failure loading feed run history; refresh retries the request`,
          }),
        })),
      (t[32] = _),
      (t[33] = F));
  let te;
  t[34] === w?.length
    ? (te = t[35])
    : ((te =
        w?.length === 0 &&
        (0, H.jsx)(`p`, {
          className: `rounded-lg border border-subtle bg-(--color-background-secondary-soft)/60 p-4 text-sm text-secondary dark:bg-(--color-background-secondary-soft)/30`,
          children: (0, H.jsx)(b, {
            id: `merchantSettings.noRuns`,
            defaultMessage: `No ingestion runs yet. Submit a file or hosted URL to populate this section.`,
            description: `The selected merchant has not submitted a feed`,
          }),
        })),
      (t[34] = w?.length),
      (t[35] = te));
  let ne;
  t[36] !== x || t[37] !== D || t[38] !== S?.completed_at || t[39] !== C
    ? ((ne =
        C &&
        x &&
        (0, H.jsx)(
          ft,
          { run: C, feedType: x, lastSuccessAt: S?.completed_at, history: D },
          C.run_id,
        )),
      (t[36] = x),
      (t[37] = D),
      (t[38] = S?.completed_at),
      (t[39] = C),
      (t[40] = ne))
    : (ne = t[40]);
  let I = !C && D,
    L;
  t[41] !== x || t[42] !== C
    ? ((L =
        C &&
        !x &&
        (0, H.jsx)(`p`, {
          role: `alert`,
          children: (0, H.jsx)(b, {
            id: `merchantSettings.unsupportedRun`,
            defaultMessage: `Details are unavailable for this feed type`,
            description: `The run has a feed type this client cannot request`,
          }),
        })),
      (t[41] = x),
      (t[42] = C),
      (t[43] = L))
    : (L = t[43]);
  let R;
  t[44] !== N ||
  t[45] !== P ||
  t[46] !== F ||
  t[47] !== te ||
  t[48] !== ne ||
  t[49] !== I ||
  t[50] !== L
    ? ((R = (0, H.jsxs)(ke.Content, { children: [N, P, F, te, ne, I, L] })),
      (t[44] = N),
      (t[45] = P),
      (t[46] = F),
      (t[47] = te),
      (t[48] = ne),
      (t[49] = I),
      (t[50] = L),
      (t[51] = R))
    : (R = t[51]);
  let z;
  return (
    t[52] !== M || t[53] !== R
      ? ((z = (0, H.jsxs)(ke, { children: [M, R] })),
        (t[52] = M),
        (t[53] = R),
        (t[54] = z))
      : (z = t[54]),
    z
  );
}
function lt(e) {
  return { value: e, label: (0, H.jsx)(b, { ...wt[e] }) };
}
function ut(e) {
  return (
    (e.status === `completed` || e.status === `completed_with_errors`) &&
    e.completed_at
  );
}
function dt(e, t) {
  return (st(t.timestamp) ?? 0) - (st(e.timestamp) ?? 0);
}
function ft(e) {
  let t = (0, St.c)(169),
    { run: n, feedType: r, lastSuccessAt: i, history: a } = e,
    o = ee(),
    c = Ne(),
    { userId: l, accountId: u } = f(),
    [d, p] = (0, Ct.useState)(`stages`),
    m;
  t[0] === n.run_id
    ? (m = t[1])
    : ((m = ot(n.run_id)), (t[0] = n.run_id), (t[1] = m));
  let h = m,
    g;
  t[2] !== u ||
  t[3] !== n.feed_id ||
  t[4] !== n.feed_type ||
  t[5] !== n.run_id ||
  t[6] !== l
    ? ((g = [`merchant-run-status`, l, u, n.feed_id, n.run_id, n.feed_type]),
      (t[2] = u),
      (t[3] = n.feed_id),
      (t[4] = n.feed_type),
      (t[5] = n.run_id),
      (t[6] = l),
      (t[7] = g))
    : (g = t[7]);
  let _;
  t[8] !== r || t[9] !== n.feed_id || t[10] !== h
    ? ((_ = (e) => {
        let { signal: t } = e;
        return s.safeGet(`/shopping/feeds/{feed_id}/runs/{run_id}`, {
          parameters: {
            path: { feed_id: n.feed_id, run_id: h },
            query: { feed_type: r },
          },
          signal: t,
        });
      }),
      (t[8] = r),
      (t[9] = n.feed_id),
      (t[10] = h),
      (t[11] = _))
    : (_ = t[11]);
  let v;
  t[12] === n.status
    ? (v = t[13])
    : ((v = (e) => {
        let t = e.state.data?.status ?? n.status;
        return t === `received` || t === `processing` ? 15e3 : !1;
      }),
      (t[12] = n.status),
      (t[13] = v));
  let x;
  t[14] !== g || t[15] !== _ || t[16] !== v
    ? ((x = { queryKey: g, queryFn: _, staleTime: 1e4, refetchInterval: v }),
      (t[14] = g),
      (t[15] = _),
      (t[16] = v),
      (t[17] = x))
    : (x = t[17]);
  let { data: S, isError: C, refetch: T } = re(x),
    E;
  t[18] !== u ||
  t[19] !== n.feed_id ||
  t[20] !== n.feed_type ||
  t[21] !== n.run_id ||
  t[22] !== l
    ? ((E = [
        `merchant-diagnostics`,
        l,
        u,
        n.feed_id,
        n.run_id,
        n.feed_type,
        !1,
      ]),
      (t[18] = u),
      (t[19] = n.feed_id),
      (t[20] = n.feed_type),
      (t[21] = n.run_id),
      (t[22] = l),
      (t[23] = E))
    : (E = t[23]);
  let D;
  t[24] !== r || t[25] !== n.feed_id || t[26] !== h
    ? ((D = (e) => {
        let { signal: t } = e;
        return s.safeGet(
          `/shopping/feeds/{feed_id}/runs/{run_id}/diagnostics`,
          {
            parameters: {
              path: { feed_id: n.feed_id, run_id: h },
              query: { feed_type: r, include_internal_details: !1 },
            },
            signal: t,
            expectedErrorStatuses: [403],
          },
        );
      }),
      (t[24] = r),
      (t[25] = n.feed_id),
      (t[26] = h),
      (t[27] = D))
    : (D = t[27]);
  let O;
  t[28] !== E || t[29] !== D
    ? ((O = { queryKey: E, queryFn: D, staleTime: 3e4, retry: !1 }),
      (t[28] = E),
      (t[29] = D),
      (t[30] = O))
    : (O = t[30]);
  let { data: k, isPending: A, error: j, refetch: M } = re(O),
    N;
  t[31] !== r || t[32] !== n.feed_id || t[33] !== h
    ? ((N = {
        mutationFn: () =>
          s.safeGet(`/shopping/feeds/{feed_id}/runs/{run_id}/diagnostics`, {
            parameters: {
              path: { feed_id: n.feed_id, run_id: h },
              query: { feed_type: r, include_internal_details: !0 },
            },
            expectedErrorStatuses: [403],
          }),
        gcTime: 0,
      }),
      (t[31] = r),
      (t[32] = n.feed_id),
      (t[33] = h),
      (t[34] = N))
    : (N = t[34]);
  let P = w(N),
    F = P.data ?? k,
    te;
  t[35] !== r || t[36] !== n.feed_id || t[37] !== h
    ? ((te = {
        mutationFn: () =>
          s.safePost(
            `/shopping/feeds/{feed_id}/runs/{run_id}/diagnostics/probes`,
            {
              parameters: {
                path: { feed_id: n.feed_id, run_id: h },
                query: { feed_type: r },
              },
              requestBody: {
                sample_size: 3,
                providers: [`rockset`, `maraschino`, `labrador`],
              },
              expectedErrorStatuses: [403],
            },
          ),
      }),
      (t[35] = r),
      (t[36] = n.feed_id),
      (t[37] = h),
      (t[38] = te))
    : (te = t[38]);
  let ne = w(te),
    I = S?.metrics ?? n.metrics,
    L = S?.status_phase ?? n.status_phase ?? `unknown`,
    R = ne.data ?? F?.probe_summary,
    z,
    B,
    ie,
    ae,
    oe,
    se,
    ce,
    le,
    de,
    fe,
    pe;
  if (
    t[39] !== o ||
    t[40] !== i ||
    t[41] !== c ||
    t[42] !== L ||
    t[43] !== n.completed_at ||
    t[44] !== n.source ||
    t[45] !== n.started_at ||
    t[46] !== n.status ||
    t[47] !== n.timestamp ||
    t[48] !== S?.completed_at ||
    t[49] !== S?.status
  ) {
    let e = st(n.started_at ?? n.timestamp),
      r = st(S?.completed_at ?? n.completed_at),
      a = st(i);
    ((B = e != null && r != null && r >= e ? r - e : null),
      (z = a != null && c.getTime() >= a ? c.getTime() - a : null),
      (pe = `flex flex-col gap-3`),
      (de = `rounded-lg border border-subtle p-4`),
      t[61] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((fe = (0, H.jsx)(`h3`, {
            className: `text-sm font-semibold`,
            children: (0, H.jsx)(b, {
              id: `merchantSettings.identityTiming`,
              defaultMessage: `Run identity & timing`,
              description: `Feed run identity and timing metrics heading`,
            }),
          })),
          (t[61] = fe))
        : (fe = t[61]),
      (ie = `mt-3 grid gap-3 text-sm sm:grid-cols-2`));
    let s;
    t[62] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (0, H.jsx)(`dt`, {
          children: (0, H.jsx)(b, {
            id: `merchantSettings.status`,
            defaultMessage: `Status`,
            description: `Current ingestion run status`,
          }),
        })),
        (t[62] = s))
      : (s = t[62]);
    let l = wt[S?.status ?? n.status];
    t[63] === l
      ? (ae = t[64])
      : ((ae = (0, H.jsxs)(`div`, {
          children: [
            s,
            (0, H.jsx)(`dd`, { children: (0, H.jsx)(b, { ...l }) }),
          ],
        })),
        (t[63] = l),
        (t[64] = ae));
    let u;
    t[65] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((u = (0, H.jsx)(`dt`, {
          children: (0, H.jsx)(b, {
            id: `merchantSettings.phase`,
            defaultMessage: `Phase`,
            description: `Current ingestion processing phase`,
          }),
        })),
        (t[65] = u))
      : (u = t[65]);
    let d = wt[L === `unknown` ? `unavailable` : L];
    t[66] === d
      ? (oe = t[67])
      : ((oe = (0, H.jsxs)(`div`, {
          children: [
            u,
            (0, H.jsx)(`dd`, { children: (0, H.jsx)(b, { ...d }) }),
          ],
        })),
        (t[66] = d),
        (t[67] = oe));
    let f;
    t[68] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((f = (0, H.jsx)(`dt`, {
          children: (0, H.jsx)(b, {
            id: `merchantSettings.source`,
            defaultMessage: `Source`,
            description: `How the feed was submitted`,
          }),
        })),
        (t[68] = f))
      : (f = t[68]);
    let p = wt[n.source ?? `unknown`];
    t[69] === p
      ? (se = t[70])
      : ((se = (0, H.jsxs)(`div`, {
          children: [
            f,
            (0, H.jsx)(`dd`, { children: (0, H.jsx)(b, { ...p }) }),
          ],
        })),
        (t[69] = p),
        (t[70] = se));
    let m;
    t[71] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((m = (0, H.jsx)(`dt`, {
          children: (0, H.jsx)(b, {
            id: `merchantSettings.started`,
            defaultMessage: `Started`,
            description: `When the ingestion run began`,
          }),
        })),
        (t[71] = m))
      : (m = t[71]);
    let h =
      e == null
        ? (0, H.jsx)(b, { ...wt.unavailable })
        : o.formatDate(e, { dateStyle: `medium`, timeStyle: `short` });
    (t[72] === h
      ? (ce = t[73])
      : ((ce = (0, H.jsxs)(`div`, {
          children: [m, (0, H.jsx)(`dd`, { children: h })],
        })),
        (t[72] = h),
        (t[73] = ce)),
      (le =
        r != null &&
        (0, H.jsxs)(`div`, {
          children: [
            (0, H.jsx)(`dt`, {
              children: (0, H.jsx)(b, {
                id: `merchantSettings.completed`,
                defaultMessage: `Completed`,
                description: `When the ingestion run completed`,
              }),
            }),
            (0, H.jsx)(`dd`, {
              children: o.formatDate(r, {
                dateStyle: `medium`,
                timeStyle: `short`,
              }),
            }),
          ],
        })),
      (t[39] = o),
      (t[40] = i),
      (t[41] = c),
      (t[42] = L),
      (t[43] = n.completed_at),
      (t[44] = n.source),
      (t[45] = n.started_at),
      (t[46] = n.status),
      (t[47] = n.timestamp),
      (t[48] = S?.completed_at),
      (t[49] = S?.status),
      (t[50] = z),
      (t[51] = B),
      (t[52] = ie),
      (t[53] = ae),
      (t[54] = oe),
      (t[55] = se),
      (t[56] = ce),
      (t[57] = le),
      (t[58] = de),
      (t[59] = fe),
      (t[60] = pe));
  } else
    ((z = t[50]),
      (B = t[51]),
      (ie = t[52]),
      (ae = t[53]),
      (oe = t[54]),
      (se = t[55]),
      (ce = t[56]),
      (le = t[57]),
      (de = t[58]),
      (fe = t[59]),
      (pe = t[60]));
  let me;
  t[74] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((me = (0, H.jsx)(`dt`, {
        children: (0, H.jsx)(b, {
          id: `merchantSettings.latency`,
          defaultMessage: `End-to-end latency`,
          description: `Elapsed time between the selected merchant ingestion run starting and completing`,
        }),
      })),
      (t[74] = me))
    : (me = t[74]);
  let he;
  t[75] !== o || t[76] !== B
    ? ((he =
        B == null
          ? (0, H.jsx)(b, { ...wt.unavailable })
          : o.formatNumber(B / 1e3, {
              style: `unit`,
              unit: `second`,
              maximumFractionDigits: 1,
            })),
      (t[75] = o),
      (t[76] = B),
      (t[77] = he))
    : (he = t[77]);
  let ge;
  t[78] === he
    ? (ge = t[79])
    : ((ge = (0, H.jsxs)(`div`, {
        children: [me, (0, H.jsx)(`dd`, { children: he })],
      })),
      (t[78] = he),
      (t[79] = ge));
  let _e;
  t[80] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_e = (0, H.jsx)(`dt`, {
        children: (0, H.jsx)(b, {
          id: `merchantSettings.freshness`,
          defaultMessage: `Freshness since last success`,
          description: `Time since the most recent completed or completed-with-errors ingestion for this merchant, across all sources`,
        }),
      })),
      (t[80] = _e))
    : (_e = t[80]);
  let ve;
  t[81] !== z || t[82] !== o
    ? ((ve =
        z == null
          ? (0, H.jsx)(b, { ...wt.unavailable })
          : o.formatNumber(z / 1e3, {
              style: `unit`,
              unit: `second`,
              maximumFractionDigits: 0,
            })),
      (t[81] = z),
      (t[82] = o),
      (t[83] = ve))
    : (ve = t[83]);
  let ye;
  t[84] === ve
    ? (ye = t[85])
    : ((ye = (0, H.jsxs)(`div`, {
        children: [_e, (0, H.jsx)(`dd`, { children: ve })],
      })),
      (t[84] = ve),
      (t[85] = ye));
  let be;
  t[86] !== ie ||
  t[87] !== ae ||
  t[88] !== oe ||
  t[89] !== se ||
  t[90] !== ce ||
  t[91] !== le ||
  t[92] !== ge ||
  t[93] !== ye
    ? ((be = (0, H.jsxs)(`dl`, {
        className: ie,
        children: [ae, oe, se, ce, le, ge, ye],
      })),
      (t[86] = ie),
      (t[87] = ae),
      (t[88] = oe),
      (t[89] = se),
      (t[90] = ce),
      (t[91] = le),
      (t[92] = ge),
      (t[93] = ye),
      (t[94] = be))
    : (be = t[94]);
  let xe;
  t[95] !== de || t[96] !== fe || t[97] !== be
    ? ((xe = (0, H.jsxs)(`div`, { className: de, children: [fe, be] })),
      (t[95] = de),
      (t[96] = fe),
      (t[97] = be),
      (t[98] = xe))
    : (xe = t[98]);
  let Se = S?.status_message ?? n.status_message ?? n.message ?? n.detail,
    Ce;
  t[99] === Se
    ? (Ce = t[100])
    : ((Ce = (0, H.jsx)(`p`, {
        className: `text-sm text-secondary`,
        children: Se,
      })),
      (t[99] = Se),
      (t[100] = Ce));
  let we;
  t[101] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((we = (0, H.jsx)(`summary`, {
        className: `cursor-interaction text-sm font-semibold`,
        children: (0, H.jsx)(b, {
          id: `merchantSettings.runDetails`,
          defaultMessage: `Run details`,
          description: `Expands feed identifiers and processing details`,
        }),
      })),
      (t[101] = we))
    : (we = t[101]);
  let Te;
  t[102] !== n.detail ||
  t[103] !== n.dimensions ||
  t[104] !== n.feed_id ||
  t[105] !== n.feed_key ||
  t[106] !== n.run_id ||
  t[107] !== n.temporal ||
  t[108] !== S?.detail ||
  t[109] !== S?.temporal
    ? ((Te = JSON.stringify(
        {
          feed_id: n.feed_id,
          run_id: n.run_id,
          feed_key: n.feed_key,
          dimensions: n.dimensions,
          temporal: S?.temporal ?? n.temporal,
          detail: S?.detail ?? n.detail,
        },
        null,
        2,
      )),
      (t[102] = n.detail),
      (t[103] = n.dimensions),
      (t[104] = n.feed_id),
      (t[105] = n.feed_key),
      (t[106] = n.run_id),
      (t[107] = n.temporal),
      (t[108] = S?.detail),
      (t[109] = S?.temporal),
      (t[110] = Te))
    : (Te = t[110]);
  let De;
  t[111] === Te
    ? (De = t[112])
    : ((De = (0, H.jsxs)(`details`, {
        className: `rounded-lg border border-subtle p-4`,
        children: [
          we,
          (0, H.jsx)(`pre`, {
            className: `overflow-x-auto text-sm`,
            children: Te,
          }),
        ],
      })),
      (t[111] = Te),
      (t[112] = De));
  let Oe;
  t[113] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Oe = (0, H.jsx)(`h3`, {
        className: `text-sm font-semibold`,
        children: (0, H.jsx)(b, {
          id: `merchantSettings.volumeOutcome`,
          defaultMessage: `Volume & outcome`,
          description: `Feed record processing metrics heading`,
        }),
      })),
      (t[113] = Oe))
    : (Oe = t[113]);
  let ke;
  t[114] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ke = [
        `records_received`,
        `records_processed`,
        `records_succeeded`,
        `records_failed`,
        `error_rate`,
        `retry_count`,
      ]),
      (t[114] = ke))
    : (ke = t[114]);
  let Ae;
  t[115] !== o || t[116] !== I
    ? ((Ae = (0, H.jsxs)(`div`, {
        className: `rounded-lg border border-subtle p-4`,
        children: [
          Oe,
          (0, H.jsx)(`dl`, {
            className: `mt-3 grid gap-3 text-sm sm:grid-cols-2`,
            children: ke.map((e) => {
              let t = wt[e],
                n = I?.[e];
              if (e === `error_rate` && n == null) {
                let e = I?.records_processed ?? I?.records_received;
                n =
                  e && e > 0 && I?.records_failed != null
                    ? I.records_failed / e
                    : null;
              }
              return (0, H.jsxs)(
                `div`,
                {
                  children: [
                    (0, H.jsx)(`dt`, { children: (0, H.jsx)(b, { ...t }) }),
                    (0, H.jsx)(`dd`, {
                      children:
                        n == null || !Number.isFinite(n)
                          ? (0, H.jsx)(b, {
                              id: `merchantSettings.unavailable`,
                              defaultMessage: `Unavailable`,
                              description: `An ingestion metric is not available`,
                            })
                          : o.formatNumber(
                              n,
                              e === `error_rate`
                                ? { style: `percent`, maximumFractionDigits: 1 }
                                : void 0,
                            ),
                    }),
                  ],
                },
                e,
              );
            }),
          }),
        ],
      })),
      (t[115] = o),
      (t[116] = I),
      (t[117] = Ae))
    : (Ae = t[117]);
  let je;
  t[118] !== T || t[119] !== C
    ? ((je =
        C &&
        (0, H.jsxs)(`div`, {
          role: `alert`,
          children: [
            (0, H.jsx)(b, {
              id: `merchantSettings.statusError`,
              defaultMessage: `Couldn’t refresh ingestion status`,
              description: `Latest run status request failed`,
            }),
            (0, H.jsx)(qe, {
              onClick: () => void T(),
              children: (0, H.jsx)(b, {
                id: `merchantSettings.retryRunStatus`,
                defaultMessage: `Try again`,
                description: `Retries the failed status refresh`,
              }),
            }),
          ],
        })),
      (t[118] = T),
      (t[119] = C),
      (t[120] = je))
    : (je = t[120]);
  let Me;
  t[121] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Me = (0, H.jsx)(`h3`, {
        className: `text-sm font-semibold`,
        children: (0, H.jsx)(b, {
          id: `merchantSettings.diagnostics`,
          defaultMessage: `Feed diagnostics`,
          description: `Stages, samples and detailed feed troubleshooting`,
        }),
      })),
      (t[121] = Me))
    : (Me = t[121]);
  let Pe;
  t[122] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Pe = (0, H.jsx)(`p`, {
        className: `text-xs text-secondary`,
        children: (0, H.jsx)(b, {
          id: `merchantSettings.diagnosticsDescription`,
          defaultMessage: `Trace the latest run across ingestion, processing, serving artifacts, and search recall`,
          description: `Description of the feed diagnostics panel`,
        }),
      })),
      (t[122] = Pe))
    : (Pe = t[122]);
  let Fe;
  t[123] !== P || t[124] !== M
    ? ((Fe = () => {
        P.data == null ? M() : P.mutate();
      }),
      (t[123] = P),
      (t[124] = M),
      (t[125] = Fe))
    : (Fe = t[125]);
  let Ie;
  t[126] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ie = (0, H.jsx)(b, {
        id: `merchantSettings.refreshDiagnostics`,
        defaultMessage: `Refresh diagnostics`,
        description: `Refreshes diagnostics for the selected ingestion run`,
      })),
      (t[126] = Ie))
    : (Ie = t[126]);
  let Le;
  t[127] === Fe
    ? (Le = t[128])
    : ((Le = (0, H.jsx)(y, {
        color: `outlineCard`,
        size: `actionSm`,
        onClick: Fe,
        children: Ie,
      })),
      (t[127] = Fe),
      (t[128] = Le));
  let Re;
  t[129] === P
    ? (Re = t[130])
    : ((Re = () =>
        P.mutate(void 0, {
          onSuccess: (e) => {
            e.visibility === `internal` && p(`artifacts`);
          },
        })),
      (t[129] = P),
      (t[130] = Re));
  let ze;
  t[131] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ze = (0, H.jsx)(b, {
        id: `merchantSettings.internals`,
        defaultMessage: `Internal details`,
        description: `Loads permission-gated internal feed diagnostics`,
      })),
      (t[131] = ze))
    : (ze = t[131]);
  let Be;
  t[132] !== P.isPending || t[133] !== Re
    ? ((Be = (0, H.jsx)(y, {
        color: `outlineCard`,
        size: `actionSm`,
        loading: P.isPending,
        onClick: Re,
        children: ze,
      })),
      (t[132] = P.isPending),
      (t[133] = Re),
      (t[134] = Be))
    : (Be = t[134]);
  let Ve;
  t[135] !== F?.visibility || t[136] !== ne
    ? ((Ve =
        F?.visibility === `internal` &&
        (0, H.jsx)(y, {
          color: `outlineCard`,
          size: `actionSm`,
          loading: ne.isPending,
          onClick: () => ne.mutate(void 0, { onSuccess: () => p(`probes`) }),
          children: (0, H.jsx)(b, {
            id: `merchantSettings.probes`,
            defaultMessage: `Run live probes`,
            description: `Runs backend-authorized search and publication probes for sample feed items`,
          }),
        })),
      (t[135] = F?.visibility),
      (t[136] = ne),
      (t[137] = Ve))
    : (Ve = t[137]);
  let He;
  t[138] !== Le || t[139] !== Be || t[140] !== Ve
    ? ((He = (0, H.jsxs)(`div`, {
        className: `flex flex-wrap gap-3`,
        children: [Le, Be, Ve],
      })),
      (t[138] = Le),
      (t[139] = Be),
      (t[140] = Ve),
      (t[141] = He))
    : (He = t[141]);
  let Ue;
  t[142] === A
    ? (Ue = t[143])
    : ((Ue =
        A &&
        (0, H.jsx)(`p`, {
          role: `status`,
          children: (0, H.jsx)(b, {
            id: `merchantSettings.diagnosticsLoading`,
            defaultMessage: `Loading diagnostics…`,
            description: `Feed diagnostics loading status`,
          }),
        })),
      (t[142] = A),
      (t[143] = Ue));
  let We;
  t[144] !== j || t[145] !== P.error
    ? ((We =
        (j ?? P.error) &&
        (0, H.jsx)(`p`, {
          role: `alert`,
          children:
            P.error instanceof ue && P.error.status === 403
              ? (0, H.jsx)(b, {
                  id: `merchantSettings.internalDenied`,
                  defaultMessage: `Internal diagnostics are not enabled for this account`,
                  description: `Backend denied access to internal diagnostics`,
                })
              : (0, H.jsx)(b, {
                  id: `merchantSettings.diagnosticsError`,
                  defaultMessage: `Couldn’t load diagnostics. Try refreshing.`,
                  description: `Feed diagnostics failed to load`,
                }),
        })),
      (t[144] = j),
      (t[145] = P.error),
      (t[146] = We))
    : (We = t[146]);
  let Ge;
  t[147] !== d || t[148] !== F || t[149] !== o || t[150] !== R
    ? ((Ge =
        F &&
        (0, H.jsxs)(H.Fragment, {
          children: [
            (0, H.jsx)(`p`, {
              children: (0, H.jsx)(b, {
                id: `merchantSettings.overall`,
                defaultMessage: `Overall: {status}`,
                description: `Overall diagnostic status reported by the backend`,
                values: { status: F.overall_status },
              }),
            }),
            (0, H.jsx)(Ee, {
              variant: `toolbar`,
              selectedKey: d,
              onSelect: p,
              ariaLabel: o.formatMessage({
                id: `merchantSettings.diagnosticsNavigation`,
                defaultMessage: `Feed diagnostics`,
                description: `Feed diagnostic tabs`,
              }),
              tabs: [
                {
                  key: `stages`,
                  panelId: `diagnostic-stages`,
                  name: (0, H.jsx)(b, { ...wt.stages }),
                },
                {
                  key: `samples`,
                  panelId: `diagnostic-samples`,
                  name: (0, H.jsx)(b, { ...wt.samples }),
                },
                ...(F.visibility === `internal`
                  ? [
                      {
                        key: `probes`,
                        panelId: `diagnostic-probes`,
                        name: (0, H.jsx)(b, { ...wt.probeTab }),
                      },
                      {
                        key: `artifacts`,
                        panelId: `diagnostic-artifacts`,
                        name: (0, H.jsx)(b, { ...wt.artifacts }),
                      },
                    ]
                  : []),
              ],
            }),
            (0, H.jsxs)(`div`, {
              id: `diagnostic-${d}`,
              role: `tabpanel`,
              "aria-labelledby": `diagnostic-${d}-tab`,
              children: [
                d === `stages` &&
                  (0, H.jsx)(`ul`, {
                    className: `flex flex-col gap-3`,
                    children: F.stages.map(yt),
                  }),
                d === `samples` &&
                  (0, H.jsxs)(`div`, {
                    className: `flex flex-col gap-3`,
                    children: [
                      !F.samples?.length &&
                        (0, H.jsx)(`p`, {
                          className: `text-sm text-secondary`,
                          children: (0, H.jsx)(b, {
                            id: `merchantSettings.noSamples`,
                            defaultMessage: `Processed samples are not available yet`,
                            description: `Empty diagnostic samples state`,
                          }),
                        }),
                      F.samples?.map(vt),
                    ],
                  }),
                d === `artifacts` &&
                  F.visibility === `internal` &&
                  F.internal_details &&
                  (0, H.jsxs)(`div`, {
                    className: `flex flex-col gap-3`,
                    children: [
                      (0, H.jsx)(`h4`, {
                        className: `text-sm font-semibold`,
                        children: (0, H.jsx)(b, { ...wt.artifacts }),
                      }),
                      (0, H.jsx)(`dl`, {
                        className: `flex flex-col gap-2 text-sm`,
                        children: Object.entries(
                          F.internal_details.artifact_paths ?? {},
                        ).map(_t),
                      }),
                      (0, H.jsxs)(`details`, {
                        children: [
                          (0, H.jsx)(`summary`, {
                            className: `cursor-interaction text-sm`,
                            children: (0, H.jsx)(b, { ...wt.internalMetadata }),
                          }),
                          (0, H.jsx)(`pre`, {
                            className: `overflow-x-auto text-xs`,
                            children: JSON.stringify(
                              F.internal_details,
                              null,
                              2,
                            ),
                          }),
                        ],
                      }),
                    ],
                  }),
                d === `probes` &&
                  F.visibility === `internal` &&
                  (0, H.jsxs)(`div`, {
                    className: `flex flex-col gap-3`,
                    children: [
                      R == null &&
                        (0, H.jsx)(`p`, {
                          className: `text-sm text-secondary`,
                          children: (0, H.jsx)(b, {
                            id: `merchantSettings.noProbes`,
                            defaultMessage: `Run live probes to check sampled products`,
                            description: `No diagnostic probes have run yet`,
                          }),
                        }),
                      R?.results.map(ht),
                      R?.errors?.map(mt),
                    ],
                  }),
              ],
            }),
            F.errors?.map(pt),
          ],
        })),
      (t[147] = d),
      (t[148] = F),
      (t[149] = o),
      (t[150] = R),
      (t[151] = Ge))
    : (Ge = t[151]);
  let Ke;
  t[152] === ne.isError
    ? (Ke = t[153])
    : ((Ke =
        ne.isError &&
        (0, H.jsx)(`p`, {
          role: `alert`,
          children: (0, H.jsx)(b, {
            id: `merchantSettings.probeError`,
            defaultMessage: `Live probes could not run`,
            description: `Probe request failed or the account was denied access`,
          }),
        })),
      (t[152] = ne.isError),
      (t[153] = Ke));
  let Je;
  t[154] !== He ||
  t[155] !== Ue ||
  t[156] !== We ||
  t[157] !== Ge ||
  t[158] !== Ke
    ? ((Je = (0, H.jsxs)(`section`, {
        className: `flex flex-col gap-3 rounded-lg border border-subtle p-4`,
        children: [Me, Pe, He, Ue, We, Ge, Ke],
      })),
      (t[154] = He),
      (t[155] = Ue),
      (t[156] = We),
      (t[157] = Ge),
      (t[158] = Ke),
      (t[159] = Je))
    : (Je = t[159]);
  let Ye;
  return (
    t[160] !== a ||
    t[161] !== pe ||
    t[162] !== xe ||
    t[163] !== Ce ||
    t[164] !== De ||
    t[165] !== Ae ||
    t[166] !== je ||
    t[167] !== Je
      ? ((Ye = (0, H.jsxs)(`div`, {
          className: pe,
          children: [xe, Ce, De, Ae, a, je, Je],
        })),
        (t[160] = a),
        (t[161] = pe),
        (t[162] = xe),
        (t[163] = Ce),
        (t[164] = De),
        (t[165] = Ae),
        (t[166] = je),
        (t[167] = Je),
        (t[168] = Ye))
      : (Ye = t[168]),
    Ye
  );
}
function pt(e, t) {
  return (0, H.jsx)(`p`, { role: `alert`, children: e }, t);
}
function mt(e, t) {
  return (0, H.jsx)(
    `p`,
    { role: `alert`, className: `text-sm`, children: e },
    t,
  );
}
function ht(e, t) {
  return (0, H.jsxs)(
    `div`,
    {
      className: `flex flex-col gap-3 rounded-lg border border-subtle p-4 text-sm`,
      children: [
        (0, H.jsx)(`h4`, {
          className: `font-semibold`,
          children:
            e.sample.title ??
            e.sample.item_id ??
            (0, H.jsx)(b, { ...wt.unavailable }),
        }),
        e.results.map(gt),
      ],
    },
    t,
  );
}
function gt(e) {
  return (0, H.jsxs)(
    `div`,
    {
      children: [
        (0, H.jsx)(`p`, { className: `font-medium`, children: e.provider }),
        (0, H.jsx)(`p`, { children: e.status }),
        (0, H.jsx)(`p`, { className: `text-secondary`, children: e.message }),
      ],
    },
    e.provider,
  );
}
function _t(e) {
  let [t, n] = e;
  return (0, H.jsxs)(
    `div`,
    {
      children: [
        (0, H.jsx)(`dt`, { className: `text-xs text-secondary`, children: t }),
        (0, H.jsx)(`dd`, {
          className: `font-mono break-all select-text`,
          children: n,
        }),
      ],
    },
    t,
  );
}
function vt(e, t) {
  return (0, H.jsxs)(
    `div`,
    {
      className: `rounded-lg border border-subtle p-4`,
      children: [
        (0, H.jsx)(`h4`, {
          className: `text-sm font-semibold`,
          children:
            e.title ??
            e.url_domain ??
            e.item_id ??
            (0, H.jsx)(b, { ...wt.unavailable }),
        }),
        (0, H.jsx)(`dl`, {
          className: `mt-3 grid gap-3 text-sm sm:grid-cols-2`,
          children: [
            `url_domain`,
            `availability`,
            `price`,
            `is_eligible_search`,
            `is_eligible_checkout`,
            `item_id`,
            `caravan_offer_id`,
          ].map((t) => {
            let n = e[t];
            return (
              n == null
                ? (n = (0, H.jsx)(b, { ...wt.unavailable }))
                : typeof n == `boolean` &&
                  (n = (0, H.jsx)(b, { ...(n ? wt.yes : wt.no) })),
              (0, H.jsxs)(
                `div`,
                {
                  children: [
                    (0, H.jsx)(`dt`, {
                      className: `text-xs text-secondary`,
                      children: (0, H.jsx)(b, { ...wt[t] }),
                    }),
                    (0, H.jsx)(`dd`, {
                      className: `break-all select-text`,
                      children: n,
                    }),
                  ],
                },
                t,
              )
            );
          }),
        }),
      ],
    },
    e.item_id ?? t,
  );
}
function yt(e) {
  return (0, H.jsxs)(
    `li`,
    {
      className: `flex flex-col gap-2 rounded-lg border border-subtle p-4 text-sm`,
      children: [
        (0, H.jsx)(`h4`, {
          className: `font-semibold`,
          children: (0, H.jsx)(b, {
            id: `merchantSettings.stageStatus`,
            defaultMessage: `{label} · {status}`,
            description: `Diagnostic stage label and status supplied by the server`,
            values: { label: e.label, status: e.status },
          }),
        }),
        (0, H.jsx)(`p`, { children: e.message }),
        (0, H.jsx)(`p`, { children: e.merchant_action }),
        e.counts &&
          (0, H.jsx)(`dl`, { children: Object.entries(e.counts).map(xt) }),
        e.evidence?.map(bt),
      ],
    },
    e.id,
  );
}
function bt(e, t) {
  return (0, H.jsxs)(
    `dl`,
    {
      children: [
        (0, H.jsx)(`dt`, { children: e.label }),
        (0, H.jsx)(`dd`, { children: String(e.value ?? e.path ?? ``) }),
      ],
    },
    t,
  );
}
function xt(e) {
  let [t, n] = e;
  return (0, H.jsxs)(
    `div`,
    {
      children: [
        (0, H.jsx)(`dt`, { children: t }),
        (0, H.jsx)(`dd`, { children: n }),
      ],
    },
    t,
  );
}
var St, Ct, H, wt;
function Tt() {
  return (Tt = e(() => {
    ((St = me()),
      de(),
      P(),
      ge(),
      (Ct = R()),
      x(),
      C(),
      m(),
      S(),
      Oe(),
      Se(),
      je(),
      le(),
      Xe(),
      et(),
      (H = B()),
      (wt = l({
        received: {
          id: `merchantSettings.runReceived`,
          defaultMessage: `Received`,
          description: `Feed run status when a submission has been received but processing has not started`,
        },
        processing: {
          id: `merchantSettings.runProcessing`,
          defaultMessage: `Processing`,
          description: `Feed run status or phase while products are being processed`,
        },
        completed: {
          id: `merchantSettings.runCompleted`,
          defaultMessage: `Completed`,
          description: `Feed run status after processing completed successfully`,
        },
        completed_with_errors: {
          id: `merchantSettings.runCompletedWithErrors`,
          defaultMessage: `Completed with errors`,
          description: `Feed run status when processing finished but some records failed`,
        },
        skipped: {
          id: `merchantSettings.runSkipped`,
          defaultMessage: `Skipped`,
          description: `Feed run status when the submission was skipped`,
        },
        failed: {
          id: `merchantSettings.runFailed`,
          defaultMessage: `Failed`,
          description: `Feed run status when ingestion or processing failed`,
        },
        ingesting: {
          id: `merchantSettings.runIngesting`,
          defaultMessage: `Ingesting`,
          description: `Feed run phase while the submitted feed is being ingested`,
        },
        ingestion_error: {
          id: `merchantSettings.runIngestionError`,
          defaultMessage: `Ingestion error`,
          description: `Feed run phase indicating an error ingesting the submitted feed`,
        },
        processing_error: {
          id: `merchantSettings.runProcessingError`,
          defaultMessage: `Processing error`,
          description: `Feed run phase indicating an error processing the ingested products`,
        },
        success: {
          id: `merchantSettings.runSuccess`,
          defaultMessage: `Success`,
          description: `Feed run phase after ingestion and processing finish successfully`,
        },
        stages: {
          id: `merchantSettings.stagesTab`,
          defaultMessage: `Stages`,
          description: `Diagnostic stages tab`,
        },
        samples: {
          id: `merchantSettings.samplesTab`,
          defaultMessage: `Samples`,
          description: `Diagnostic product samples tab`,
        },
        probeTab: {
          id: `merchantSettings.probesTab`,
          defaultMessage: `Probes`,
          description: `Internal diagnostic probes tab`,
        },
        artifacts: {
          id: `merchantSettings.artifactsTab`,
          defaultMessage: `Artifacts`,
          description: `Internal diagnostic artifacts tab`,
        },
        internalMetadata: {
          id: `merchantSettings.internalMetadata`,
          defaultMessage: `Internal metadata`,
          description: `Expands raw backend diagnostic metadata`,
        },
        url_domain: {
          id: `merchantSettings.sampleDomain`,
          defaultMessage: `Domain`,
          description: `Sample product domain`,
        },
        availability: {
          id: `merchantSettings.sampleAvailability`,
          defaultMessage: `Availability`,
          description: `Sample product availability`,
        },
        price: {
          id: `merchantSettings.samplePrice`,
          defaultMessage: `Price`,
          description: `Sample product price`,
        },
        is_eligible_search: {
          id: `merchantSettings.sampleSearch`,
          defaultMessage: `Search eligibility`,
          description: `Sample product search eligibility`,
        },
        is_eligible_checkout: {
          id: `merchantSettings.sampleCheckout`,
          defaultMessage: `Checkout eligibility`,
          description: `Sample product checkout eligibility`,
        },
        item_id: {
          id: `merchantSettings.sampleItem`,
          defaultMessage: `Item ID`,
          description: `Sample product identifier`,
        },
        caravan_offer_id: {
          id: `merchantSettings.sampleOffer`,
          defaultMessage: `Offer ID`,
          description: `Sample product offer identifier`,
        },
        yes: {
          id: `merchantSettings.yes`,
          defaultMessage: `Yes`,
          description: `True sample eligibility value`,
        },
        no: {
          id: `merchantSettings.no`,
          defaultMessage: `No`,
          description: `False sample eligibility value`,
        },
        records_received: {
          id: `merchantSettings.receivedRows`,
          defaultMessage: `Records received`,
          description: `Number of feed records received`,
        },
        records_processed: {
          id: `merchantSettings.processedRows`,
          defaultMessage: `Records processed`,
          description: `Number of feed records processed`,
        },
        records_succeeded: {
          id: `merchantSettings.succeededRows`,
          defaultMessage: `Records succeeded`,
          description: `Number of successfully processed feed records`,
        },
        records_failed: {
          id: `merchantSettings.failedRows`,
          defaultMessage: `Records failed`,
          description: `Number of feed records that failed processing`,
        },
        error_rate: {
          id: `merchantSettings.errorRate`,
          defaultMessage: `Error rate`,
          description: `Fraction of feed records that failed processing`,
        },
        retry_count: {
          id: `merchantSettings.retryCount`,
          defaultMessage: `Retry count`,
          description: `Number of ingestion retries`,
        },
        all: {
          id: `merchantSettings.allSources`,
          defaultMessage: `All sources`,
          description: `Ingestion history filter showing every submission source`,
        },
        file_upload: {
          id: `merchantSettings.fileSource`,
          defaultMessage: `Uploaded file`,
          description: `Ingestion history source for files uploaded through merchant settings`,
        },
        hosted_url: {
          id: `merchantSettings.urlSource`,
          defaultMessage: `Hosted URL`,
          description: `Ingestion history source for feeds fetched from a hosted URL`,
        },
        sftp: {
          id: `merchantSettings.sftpSource`,
          defaultMessage: `SFTP`,
          description: `Ingestion history source for feeds uploaded over SFTP`,
        },
        unknown: {
          id: `merchantSettings.unknownSource`,
          defaultMessage: `Unknown source`,
          description: `Ingestion history source when the server does not provide one`,
        },
        unavailable: {
          id: `merchantSettings.unavailable`,
          defaultMessage: `Unavailable`,
          description: `An ingestion metric is not available`,
        },
      })));
  }))();
}
function Et(e) {
  let t = (0, Dt.c)(18),
    { title: n, description: r, children: i, compact: a, activity: o } = e,
    s = a !== void 0 && a,
    c = o !== void 0 && o,
    l = r == null && `mb-6`,
    u = r != null && (s ? `mb-3` : `mb-4`),
    d;
  t[0] !== l || t[1] !== u
    ? ((d = h(l, u)), (t[0] = l), (t[1] = u), (t[2] = d))
    : (d = t[2]);
  let f;
  t[3] === n
    ? (f = t[4])
    : ((f = (0, Ot.jsx)(`h2`, {
        className: `text-lg font-semibold`,
        children: n,
      })),
      (t[3] = n),
      (t[4] = f));
  let p;
  t[5] !== c || t[6] !== r
    ? ((p =
        r != null &&
        (0, Ot.jsx)(`p`, {
          className: c
            ? `mt-1 text-sm text-secondary`
            : `mt-2 text-sm text-secondary`,
          children: r,
        })),
      (t[5] = c),
      (t[6] = r),
      (t[7] = p))
    : (p = t[7]);
  let m;
  t[8] !== d || t[9] !== f || t[10] !== p
    ? ((m = (0, Ot.jsxs)(`div`, { className: d, children: [f, p] })),
      (t[8] = d),
      (t[9] = f),
      (t[10] = p),
      (t[11] = m))
    : (m = t[11]);
  let g = s ? `flex flex-col gap-3` : `flex flex-col gap-4`,
    _;
  t[12] !== i || t[13] !== g
    ? ((_ = (0, Ot.jsx)(`div`, { className: g, children: i })),
      (t[12] = i),
      (t[13] = g),
      (t[14] = _))
    : (_ = t[14]);
  let v;
  return (
    t[15] !== _ || t[16] !== m
      ? ((v = (0, Ot.jsxs)(`section`, {
          className: `min-w-0 rounded-lg border border-subtle bg-surface-card p-5 shadow-sm`,
          children: [m, _],
        })),
        (t[15] = _),
        (t[16] = m),
        (t[17] = v))
      : (v = t[17]),
    v
  );
}
var Dt, Ot;
function kt() {
  return (kt = e(() => {
    ((Dt = me()), j(), (Ot = B()));
  }))();
}
function At(e) {
  let t = (0, jt.c)(104),
    { feedId: n } = e,
    r = ee(),
    { accountId: i, userId: o } = f(),
    [c, l] = (0, Mt.useState)(``),
    [u, d] = (0, Mt.useState)(null),
    [p, m] = (0, Mt.useState)(`idle`),
    h;
  t[0] !== i || t[1] !== n || t[2] !== o
    ? ((h = [`merchant-sftp`, o, i, n]),
      (t[0] = i),
      (t[1] = n),
      (t[2] = o),
      (t[3] = h))
    : (h = t[3]);
  let g;
  t[4] === n
    ? (g = t[5])
    : ((g =
        n == null
          ? he
          : (e) => {
              let { signal: t } = e;
              return s.safeGet(`/shopping/feeds/{feed_id}/sftp-access`, {
                parameters: { path: { feed_id: n } },
                signal: t,
                expectedErrorStatuses: [403],
              });
            }),
      (t[4] = n),
      (t[5] = g));
  let _;
  t[6] !== h || t[7] !== g
    ? ((_ = { queryKey: h, queryFn: g, staleTime: 3e4, gcTime: 0, retry: !1 }),
      (t[6] = h),
      (t[7] = g),
      (t[8] = _))
    : (_ = t[8]);
  let { data: x, isPending: S, error: C, refetch: T } = re(_),
    E;
  t[9] === n
    ? (E = t[10])
    : ((E = {
        mutationFn: () => {
          if (n == null) throw Error(`No merchant selected`);
          return s.safePost(
            `/shopping/feeds/{feed_id}/sftp-access/password-reset`,
            { parameters: { path: { feed_id: n } } },
          );
        },
        gcTime: 0,
      }),
      (t[9] = n),
      (t[10] = E));
  let D = w(E),
    O;
  t[11] !== n || t[12] !== c
    ? ((O = {
        mutationFn: () => {
          if (n == null) throw Error(`No merchant selected`);
          return s.safePost(`/shopping/feeds/{feed_id}/sftp-access/ssh-key`, {
            parameters: { path: { feed_id: n } },
            requestBody: { ssh_public_key: c.trim() },
          });
        },
      }),
      (t[11] = n),
      (t[12] = c),
      (t[13] = O))
    : (O = t[13]);
  let k = w(O),
    A = C instanceof ue && C.status === 403,
    j;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = async function (e) {
        let t = await a(e);
        return (m(t ? `copied` : `failed`), t);
      }),
      (t[14] = j))
    : (j = t[14]);
  let M = j,
    N,
    P;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, U.jsx)(b, {
        id: `merchantSettings.sftp`,
        defaultMessage: `SFTP`,
        description: `Merchant SFTP section heading`,
      })),
      (P = (0, U.jsx)(b, {
        id: `merchantSettings.sftpDescription`,
        defaultMessage: `Use SFTP for large or sharded uploads. Connection details appear once access is enabled.`,
        description: `SFTP upload instructions`,
      })),
      (t[15] = N),
      (t[16] = P))
    : ((N = t[15]), (P = t[16]));
  let F;
  t[17] === n
    ? (F = t[18])
    : ((F =
        n == null &&
        (0, U.jsx)(`p`, {
          className: `py-3 text-secondary`,
          children: (0, U.jsx)(b, {
            id: `merchantSettings.sftpSelection`,
            defaultMessage: `Select a merchant above to load SFTP details.`,
            description: `No merchant selected for SFTP`,
          }),
        })),
      (t[17] = n),
      (t[18] = F));
  let te;
  t[19] !== n || t[20] !== S
    ? ((te =
        n != null &&
        S &&
        (0, U.jsx)(`p`, {
          className: `py-3 text-secondary`,
          role: `status`,
          children: (0, U.jsx)(b, {
            id: `merchantSettings.sftpLoading`,
            defaultMessage: `Loading SFTP details…`,
            description: `SFTP details loading status`,
          }),
        })),
      (t[19] = n),
      (t[20] = S),
      (t[21] = te))
    : (te = t[21]);
  let I;
  t[22] !== A || t[23] !== C || t[24] !== T
    ? ((I =
        C != null &&
        (0, U.jsxs)(`div`, {
          role: `alert`,
          children: [
            A
              ? (0, U.jsx)(b, {
                  id: `merchantSettings.sftpDenied`,
                  defaultMessage: `A workspace owner or admin must manage SFTP access`,
                  description: `Explains why a non-admin cannot see or change SFTP credentials`,
                })
              : (0, U.jsx)(b, {
                  id: `merchantSettings.sftpError`,
                  defaultMessage: `Couldn’t load SFTP details`,
                  description: `SFTP connection details request failed`,
                }),
            !A &&
              (0, U.jsx)(qe, {
                onClick: () => void T(),
                children: (0, U.jsx)(b, {
                  id: `merchantSettings.retrySftpDetails`,
                  defaultMessage: `Try again`,
                  description: `Retries loading SFTP details`,
                }),
              }),
          ],
        })),
      (t[22] = A),
      (t[23] = C),
      (t[24] = T),
      (t[25] = I))
    : (I = t[25]);
  let L;
  t[26] !== x || t[27] !== C || t[28] !== r
    ? ((L =
        x != null &&
        C == null &&
        (0, U.jsx)(`dl`, {
          className: `divide-y divide-border-subtle`,
          children: [`host`, `username`, `root_path`, `port`].map((e) =>
            (0, U.jsxs)(
              `div`,
              {
                className: `flex items-center justify-between gap-4 py-3`,
                children: [
                  (0, U.jsx)(`dt`, {
                    className: `text-secondary`,
                    children: (0, U.jsx)(b, { ...Nt[e] }),
                  }),
                  (0, U.jsxs)(`dd`, {
                    className: `flex min-w-0 items-center gap-3`,
                    children: [
                      (0, U.jsx)(`span`, {
                        className: `font-medium break-all select-text`,
                        children: x[e],
                      }),
                      e !== `port` &&
                        (0, U.jsx)(y, {
                          color: `ghostActive`,
                          size: `iconCircleSm`,
                          "aria-label": r.formatMessage({
                            id: `merchantSettings.copy`,
                            defaultMessage: `Copy`,
                            description: `Copies the adjacent SFTP connection value`,
                          }),
                          onClick: () => void M(x[e]),
                          children: (0, U.jsx)(ne, {}),
                        }),
                    ],
                  }),
                ],
              },
              e,
            ),
          ),
        })),
      (t[26] = x),
      (t[27] = C),
      (t[28] = r),
      (t[29] = L))
    : (L = t[29]);
  let R;
  t[30] !== te || t[31] !== I || t[32] !== L || t[33] !== F
    ? ((R = (0, U.jsxs)(`div`, {
        className: `rounded-lg border border-subtle px-4 py-2 text-sm`,
        children: [F, te, I, L],
      })),
      (t[30] = te),
      (t[31] = I),
      (t[32] = L),
      (t[33] = F),
      (t[34] = R))
    : (R = t[34]);
  let z;
  t[35] !== x || t[36] !== C
    ? ((z =
        x != null &&
        C == null &&
        (0, U.jsxs)(U.Fragment, {
          children: [
            (0, U.jsx)(`p`, {
              className: `text-xs text-secondary`,
              children: (0, U.jsx)(b, {
                id: `merchantSettings.sftpIsolation`,
                defaultMessage: `Access is scoped to your dedicated SFTP container. You can only read or write files within it.`,
                description: `SFTP directory isolation guidance`,
              }),
            }),
            (0, U.jsx)(`p`, {
              className: `text-xs text-secondary`,
              children: (0, U.jsx)(b, {
                id: `merchantSettings.sftpGuidance`,
                defaultMessage: `Large and sharded uploads are supported. Upload directly to the container root and keep files in a flat hierarchy (no subfolders).`,
                description: `SFTP ingestion instructions`,
              }),
            }),
            (0, U.jsxs)(`div`, {
              className: `flex flex-col gap-2 rounded-lg border border-subtle bg-(--color-background-secondary-soft)/40 px-3 py-2 text-xs`,
              children: [
                (0, U.jsx)(`h3`, {
                  className: `font-semibold`,
                  children: (0, U.jsx)(b, {
                    id: `merchantSettings.sftpSteps`,
                    defaultMessage: `Connect in three steps`,
                    description: `SFTP connection instructions heading`,
                  }),
                }),
                (0, U.jsxs)(`ol`, {
                  className: `flex list-decimal flex-col gap-1 ps-4 text-secondary`,
                  children: [
                    (0, U.jsx)(`li`, {
                      children: (0, U.jsx)(b, {
                        id: `merchantSettings.sftpStep1`,
                        defaultMessage: `Copy the host, username, and root path shown here`,
                        description: `First SFTP setup step`,
                      }),
                    }),
                    (0, U.jsx)(`li`, {
                      children: (0, U.jsx)(b, {
                        id: `merchantSettings.sftpStep2`,
                        defaultMessage: `Generate a password here, then save it in your SFTP client`,
                        description: `Second SFTP setup step`,
                      }),
                    }),
                    (0, U.jsx)(`li`, {
                      children: (0, U.jsx)(b, {
                        id: `merchantSettings.sftpStep3`,
                        defaultMessage: `Connect and upload to the root path using a flat folder structure`,
                        description: `Third SFTP setup step`,
                      }),
                    }),
                  ],
                }),
              ],
            }),
          ],
        })),
      (t[35] = x),
      (t[36] = C),
      (t[37] = z))
    : (z = t[37]);
  let B;
  t[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, U.jsx)(`p`, {
        className: `text-xs text-secondary`,
        children: (0, U.jsx)(b, {
          id: `merchantSettings.sftpPasswordNote`,
          defaultMessage: `Passwords are shown once when generated. Copy them immediately.`,
          description: `SFTP password visibility guidance`,
        }),
      })),
      (t[38] = B))
    : (B = t[38]);
  let ie;
  t[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ie = (0, U.jsx)(`h3`, {
        className: `text-sm font-semibold`,
        children: (0, U.jsx)(b, {
          id: `merchantSettings.passwordTitle`,
          defaultMessage: `Generate password`,
          description: `Password generation heading`,
        }),
      })),
      (t[39] = ie))
    : (ie = t[39]);
  let ae;
  t[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = (0, U.jsxs)(`div`, {
        className: `flex flex-col gap-1`,
        children: [
          ie,
          (0, U.jsx)(`p`, {
            className: `text-xs text-secondary`,
            children: (0, U.jsx)(b, {
              id: `merchantSettings.passwordDescription`,
              defaultMessage: `Generate a password for SFTP access. You will only see it once.`,
              description: `Effect of switching SFTP to password authentication`,
            }),
          }),
        ],
      })),
      (t[40] = ae))
    : (ae = t[40]);
  let oe = n == null || S || C != null || k.isPending,
    se;
  t[41] !== D || t[42] !== k
    ? ((se = () => {
        (d(null),
          m(`idle`),
          k.reset(),
          D.mutate(void 0, { onSuccess: (e) => d(e.password) }));
      }),
      (t[41] = D),
      (t[42] = k),
      (t[43] = se))
    : (se = t[43]);
  let ce;
  t[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ce = (0, U.jsx)(b, {
        id: `merchantSettings.resetPassword`,
        defaultMessage: `Generate password`,
        description: `Replaces the current SFTP password and displays the new one once`,
      })),
      (t[44] = ce))
    : (ce = t[44]);
  let le;
  t[45] !== D.isPending || t[46] !== oe || t[47] !== se
    ? ((le = (0, U.jsx)(qe, {
        size: `dialog`,
        loading: D.isPending,
        disabled: oe,
        onClick: se,
        children: ce,
      })),
      (t[45] = D.isPending),
      (t[46] = oe),
      (t[47] = se),
      (t[48] = le))
    : (le = t[48]);
  let de;
  t[49] !== r || t[50] !== u
    ? ((de =
        u != null &&
        (0, U.jsxs)(`div`, {
          className: `flex flex-col gap-2`,
          children: [
            (0, U.jsx)(`code`, {
              className: `break-all select-text`,
              children: u,
            }),
            (0, U.jsx)(v, {
              variant: `secondaryAction`,
              ariaLabel: r.formatMessage(Nt.copyPassword),
              buttonText: r.formatMessage(Nt.copyPassword),
              onCopy: () => M(u),
            }),
          ],
        })),
      (t[49] = r),
      (t[50] = u),
      (t[51] = de))
    : (de = t[51]);
  let fe;
  t[52] !== le || t[53] !== de
    ? ((fe = (0, U.jsxs)(`div`, {
        className: `mt-1 flex flex-col items-start gap-4 border-t border-subtle pt-4`,
        children: [ae, le, de],
      })),
      (t[52] = le),
      (t[53] = de),
      (t[54] = fe))
    : (fe = t[54]);
  let pe;
  t[55] === k
    ? (pe = t[56])
    : ((pe = (e) => {
        (e.preventDefault(),
          k.mutate(void 0, {
            onSuccess: () => {
              (d(null), l(``));
            },
          }));
      }),
      (t[55] = k),
      (t[56] = pe));
  let me;
  t[57] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((me = (0, U.jsx)(`h3`, {
        className: `text-sm font-semibold`,
        children: (0, U.jsx)(b, {
          id: `merchantSettings.sshTitle`,
          defaultMessage: `Switch to SSH key`,
          description: `SSH authentication section heading`,
        }),
      })),
      (t[57] = me))
    : (me = t[57]);
  let ge;
  t[58] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ge = (0, U.jsxs)(`div`, {
        className: `flex flex-col gap-1`,
        children: [
          me,
          (0, U.jsx)(`p`, {
            className: `text-xs text-secondary`,
            children: (0, U.jsx)(b, {
              id: `merchantSettings.sshDescription`,
              defaultMessage: `Paste an OpenSSH public key to disable password authentication for this SFTP user.`,
              description: `Effect of switching SFTP to SSH authentication`,
            }),
          }),
        ],
      })),
      (t[58] = ge))
    : (ge = t[58]);
  let _e;
  t[59] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_e = (0, U.jsx)(b, {
        id: `merchantSettings.sshKey`,
        defaultMessage: `SSH public key`,
        description: `Public key for SFTP authentication`,
      })),
      (t[59] = _e))
    : (_e = t[59]);
  let ve = n == null || S || C != null || k.isPending || D.isPending,
    ye;
  t[60] === r
    ? (ye = t[61])
    : ((ye = r.formatMessage({
        id: `merchantSettings.sshKeyPlaceholder`,
        defaultMessage: `ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQ...`,
        description: `Example OpenSSH public key in the empty SSH key input; preserve the ssh-rsa key type and the example base64 prefix`,
      })),
      (t[60] = r),
      (t[61] = ye));
  let be;
  t[62] === k
    ? (be = t[63])
    : ((be = (e) => {
        (l(e.target.value), k.reset());
      }),
      (t[62] = k),
      (t[63] = be));
  let xe;
  t[64] !== c || t[65] !== ve || t[66] !== ye || t[67] !== be
    ? ((xe = (0, U.jsx)(Ce, {
        variant: `code`,
        name: `sftp-public-key`,
        disabled: ve,
        placeholder: ye,
        value: c,
        required: !0,
        onChange: be,
      })),
      (t[64] = c),
      (t[65] = ve),
      (t[66] = ye),
      (t[67] = be),
      (t[68] = xe))
    : (xe = t[68]);
  let Se;
  t[69] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Se = (0, U.jsx)(`p`, {
        className: `mt-1.5 text-xs font-normal text-secondary`,
        children: (0, U.jsx)(b, {
          id: `merchantSettings.sshWarning`,
          defaultMessage: `Only paste the public key. Keep the matching private key in your SFTP client.`,
          description: `Explains how switching to SSH affects SFTP authentication`,
        }),
      })),
      (t[69] = Se))
    : (Se = t[69]);
  let we;
  t[70] === xe
    ? (we = t[71])
    : ((we = (0, U.jsxs)(`label`, {
        className: `flex w-full flex-col gap-1 text-sm font-medium`,
        children: [_e, xe, Se],
      })),
      (t[70] = xe),
      (t[71] = we));
  let Te;
  t[72] !== C ||
  t[73] !== n ||
  t[74] !== S ||
  t[75] !== c ||
  t[76] !== D.isPending
    ? ((Te = n == null || S || C != null || !c.trim() || D.isPending),
      (t[72] = C),
      (t[73] = n),
      (t[74] = S),
      (t[75] = c),
      (t[76] = D.isPending),
      (t[77] = Te))
    : (Te = t[77]);
  let Ee;
  t[78] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ee = (0, U.jsx)(b, {
        id: `merchantSettings.saveKey`,
        defaultMessage: `Save SSH key`,
        description: `Switches SFTP authentication to the supplied public key`,
      })),
      (t[78] = Ee))
    : (Ee = t[78]);
  let De;
  t[79] !== Te || t[80] !== k.isPending
    ? ((De = (0, U.jsx)(qe, {
        type: `submit`,
        size: `dialog`,
        loading: k.isPending,
        disabled: Te,
        children: Ee,
      })),
      (t[79] = Te),
      (t[80] = k.isPending),
      (t[81] = De))
    : (De = t[81]);
  let Oe;
  t[82] !== pe || t[83] !== we || t[84] !== De
    ? ((Oe = (0, U.jsxs)(`form`, {
        className: `mt-1 flex flex-col items-start gap-3 border-t border-subtle pt-4`,
        onSubmit: pe,
        children: [ge, we, De],
      })),
      (t[82] = pe),
      (t[83] = we),
      (t[84] = De),
      (t[85] = Oe))
    : (Oe = t[85]);
  let ke;
  t[86] === k.isSuccess
    ? (ke = t[87])
    : ((ke =
        k.isSuccess &&
        (0, U.jsx)(`p`, {
          role: `status`,
          children: (0, U.jsx)(b, {
            id: `merchantSettings.keySaved`,
            defaultMessage: `SSH public key saved`,
            description: `Successful SFTP key update`,
          }),
        })),
      (t[86] = k.isSuccess),
      (t[87] = ke));
  let Ae;
  t[88] !== D.isError || t[89] !== k.isError
    ? ((Ae =
        (k.isError || D.isError) &&
        (0, U.jsx)(`p`, {
          role: `alert`,
          children: (0, U.jsx)(b, {
            id: `merchantSettings.credentialError`,
            defaultMessage: `Couldn’t update SFTP credentials. Try again.`,
            description: `Credential update failed; the user can retry the action`,
          }),
        })),
      (t[88] = D.isError),
      (t[89] = k.isError),
      (t[90] = Ae))
    : (Ae = t[90]);
  let je;
  t[91] === p
    ? (je = t[92])
    : ((je =
        p === `copied` &&
        (0, U.jsx)(`p`, {
          role: `status`,
          children: (0, U.jsx)(b, {
            id: `merchantSettings.copied`,
            defaultMessage: `Copied`,
            description: `Clipboard copy succeeded`,
          }),
        })),
      (t[91] = p),
      (t[92] = je));
  let Me;
  t[93] === p
    ? (Me = t[94])
    : ((Me =
        p === `failed` &&
        (0, U.jsx)(`p`, {
          role: `alert`,
          children: (0, U.jsx)(b, {
            id: `merchantSettings.copyError`,
            defaultMessage: `Couldn’t copy. Select and copy the value manually.`,
            description: `Clipboard access failed`,
          }),
        })),
      (t[93] = p),
      (t[94] = Me));
  let Ne;
  return (
    t[95] !== R ||
    t[96] !== z ||
    t[97] !== fe ||
    t[98] !== Oe ||
    t[99] !== ke ||
    t[100] !== Ae ||
    t[101] !== je ||
    t[102] !== Me
      ? ((Ne = (0, U.jsxs)(Et, {
          compact: !0,
          title: N,
          description: P,
          children: [R, z, B, fe, Oe, ke, Ae, je, Me],
        })),
        (t[95] = R),
        (t[96] = z),
        (t[97] = fe),
        (t[98] = Oe),
        (t[99] = ke),
        (t[100] = Ae),
        (t[101] = je),
        (t[102] = Me),
        (t[103] = Ne))
      : (Ne = t[103]),
    Ne
  );
}
var jt, Mt, U, Nt;
function Pt() {
  return (Pt = e(() => {
    ((jt = me()),
      de(),
      P(),
      ge(),
      (Mt = R()),
      x(),
      C(),
      m(),
      S(),
      D(),
      ve(),
      Ae(),
      M(),
      le(),
      Xe(),
      kt(),
      (U = B()),
      (Nt = l({
        copyPassword: {
          id: `merchantSettings.copyPassword`,
          defaultMessage: `Copy password`,
          description: `Copies the newly generated SFTP password`,
        },
        host: {
          id: `merchantSettings.host`,
          defaultMessage: `Host`,
          description: `SFTP server hostname`,
        },
        username: {
          id: `merchantSettings.username`,
          defaultMessage: `Username`,
          description: `SFTP login username`,
        },
        root_path: {
          id: `merchantSettings.root`,
          defaultMessage: `Upload path`,
          description: `SFTP upload directory`,
        },
        port: {
          id: `merchantSettings.port`,
          defaultMessage: `Port`,
          description: `SFTP connection port`,
        },
      })));
  }))();
}
var Ft;
function It() {
  return (It = e(() => {
    Ft = class extends Error {
      constructor(e) {
        (super(e), (this.name = `AbortError`));
      }
    };
  }))();
}
function Lt(...e) {
  if (e.length > 0) {
    let t = String(e[0]);
    t.includes(`:error`)
      ? console.error(...e)
      : t.includes(`:warning`)
        ? console.warn(...e)
        : t.includes(`:info`)
          ? console.info(...e)
          : (t.includes(`:verbose`), console.debug(...e));
  }
}
function Rt(e) {
  ((Kt = e), (qt = []), (Jt = []));
  let t = e.split(`,`).map((e) => e.trim());
  for (let e of t) e.startsWith(`-`) ? Jt.push(e.substring(1)) : qt.push(e);
  for (let e of Yt) e.enabled = zt(e.namespace);
}
function zt(e) {
  if (e.endsWith(`*`)) return !0;
  for (let t of Jt) if (Bt(e, t)) return !1;
  for (let t of qt) if (Bt(e, t)) return !0;
  return !1;
}
function Bt(e, t) {
  if (t.indexOf(`*`) === -1) return e === t;
  let n = t;
  if (t.indexOf(`**`) !== -1) {
    let e = [],
      r = ``;
    for (let n of t)
      if (n === `*` && r === `*`) continue;
      else ((r = n), e.push(n));
    n = e.join(``);
  }
  let r = 0,
    i = 0,
    a = n.length,
    o = e.length,
    s = -1,
    c = -1;
  for (; r < o && i < a; )
    if (n[i] === `*`) {
      if (((s = i), i++, i === a)) return !0;
      for (; e[r] !== n[i]; ) if ((r++, r === o)) return !1;
      ((c = r), r++, i++);
      continue;
    } else if (n[i] === e[r]) (i++, r++);
    else if (s >= 0) {
      if (((i = s + 1), (r = c + 1), r === o)) return !1;
      for (; e[r] !== n[i]; ) if ((r++, r === o)) return !1;
      ((c = r), r++, i++);
      continue;
    } else return !1;
  let l = r === e.length,
    u = i === n.length,
    d = i === n.length - 1 && n[i] === `*`;
  return l && (u || d);
}
function Vt() {
  let e = Kt || ``;
  return (Rt(``), e);
}
function Ht(e) {
  let t = Object.assign(n, {
    enabled: zt(e),
    destroy: Ut,
    log: Xt.log,
    namespace: e,
    extend: Wt,
  });
  function n(...n) {
    t.enabled && (n.length > 0 && (n[0] = `${e} ${n[0]}`), t.log(...n));
  }
  return (Yt.push(t), t);
}
function Ut() {
  let e = Yt.indexOf(this);
  return e >= 0 && (Yt.splice(e, 1), !0);
}
function Wt(e) {
  let t = Ht(`${this.namespace}:${e}`);
  return ((t.log = this.log), t);
}
var Gt, Kt, qt, Jt, Yt, Xt;
function Zt() {
  return (Zt = e(() => {
    ((Gt = (typeof process < `u` && {}.DEBUG) || void 0),
      (qt = []),
      (Jt = []),
      (Yt = []),
      Gt && Rt(Gt),
      (Xt = Object.assign((e) => Ht(e), {
        enable: Rt,
        enabled: zt,
        disable: Vt,
        log: Lt,
      })));
  }))();
}
function Qt(e, t) {
  t.log = (...t) => {
    e.log(...t);
  };
}
function $t(e) {
  return nn.includes(e);
}
function en(e) {
  let t = new Set(),
    n = (typeof process < `u` && {}[e.logLevelEnvVarName]) || void 0,
    r,
    i = Xt(e.namespace);
  i.log = (...e) => {
    Xt.log(...e);
  };
  function a(e) {
    if (e && !$t(e))
      throw Error(
        `Unknown log level '${e}'. Acceptable values: ${nn.join(`,`)}`,
      );
    r = e;
    let n = [];
    for (let e of t) o(e) && n.push(e.namespace);
    Xt.enable(n.join(`,`));
  }
  n &&
    ($t(n)
      ? a(n)
      : console.error(
          `${e.logLevelEnvVarName} set to unknown log level '${n}'; logging is not enabled. Acceptable values: ${nn.join(`, `)}.`,
        ));
  function o(e) {
    return !!(r && rn[e.level] <= rn[r]);
  }
  function s(e, n) {
    let r = Object.assign(e.extend(n), { level: n });
    if ((Qt(e, r), o(r))) {
      let e = Xt.disable();
      Xt.enable(e + `,` + r.namespace);
    }
    return (t.add(r), r);
  }
  function c() {
    return r;
  }
  function l(e) {
    let t = i.extend(e);
    return (
      Qt(i, t),
      {
        error: s(t, `error`),
        warning: s(t, `warning`),
        info: s(t, `info`),
        verbose: s(t, `verbose`),
      }
    );
  }
  return { setLogLevel: a, getLogLevel: c, createClientLogger: l, logger: i };
}
function tn(e) {
  return an.createClientLogger(e);
}
var nn, rn, an;
function on() {
  return (on = e(() => {
    (Zt(),
      (nn = [`verbose`, `info`, `warning`, `error`]),
      (rn = { verbose: 400, info: 300, warning: 200, error: 100 }),
      (an = en({
        logLevelEnvVarName: `TYPESPEC_RUNTIME_LOG_LEVEL`,
        namespace: `typeSpecRuntime`,
      })),
      an.logger);
  }))();
}
function sn(e) {
  return e.toLowerCase();
}
function* cn(e) {
  for (let t of e.values()) yield [t.name, t.value];
}
function ln(e) {
  return new un(e);
}
var un;
function dn() {
  return (dn = e(() => {
    un = class {
      _headersMap;
      constructor(e) {
        if (((this._headersMap = new Map()), e))
          for (let t of Object.keys(e)) this.set(t, e[t]);
      }
      set(e, t) {
        this._headersMap.set(sn(e), { name: e, value: String(t).trim() });
      }
      get(e) {
        return this._headersMap.get(sn(e))?.value;
      }
      has(e) {
        return this._headersMap.has(sn(e));
      }
      delete(e) {
        this._headersMap.delete(sn(e));
      }
      toJSON(e = {}) {
        let t = {};
        if (e.preserveCase)
          for (let e of this._headersMap.values()) t[e.name] = e.value;
        else for (let [e, n] of this._headersMap) t[e] = n.value;
        return t;
      }
      toString() {
        return JSON.stringify(this.toJSON({ preserveCase: !0 }));
      }
      [Symbol.iterator]() {
        return cn(this._headersMap);
      }
    };
  }))();
}
function fn() {
  let e = ``;
  for (let t = 0; t < 32; t++) {
    let n = Math.floor(Math.random() * 16);
    ((e +=
      t === 12 ? `4` : t === 16 ? ((n & 3) | 8).toString(16) : n.toString(16)),
      (t === 7 || t === 11 || t === 15 || t === 19) && (e += `-`));
  }
  return e;
}
function pn() {
  return mn();
}
var mn;
function hn() {
  return (hn = e(() => {
    mn =
      typeof globalThis?.crypto?.randomUUID == `function`
        ? globalThis.crypto.randomUUID.bind(globalThis.crypto)
        : fn;
  }))();
}
function gn(e) {
  return new _n(e);
}
var _n;
function vn() {
  return (vn = e(() => {
    (dn(),
      hn(),
      (_n = class {
        url;
        method;
        headers;
        timeout;
        withCredentials;
        body;
        multipartBody;
        formData;
        streamResponseStatusCodes;
        enableBrowserStreams;
        proxySettings;
        disableKeepAlive;
        abortSignal;
        requestId;
        allowInsecureConnection;
        onUploadProgress;
        onDownloadProgress;
        requestOverrides;
        authSchemes;
        constructor(e) {
          ((this.url = e.url),
            (this.body = e.body),
            (this.headers = e.headers ?? ln()),
            (this.method = e.method ?? `GET`),
            (this.timeout = e.timeout ?? 0),
            (this.multipartBody = e.multipartBody),
            (this.formData = e.formData),
            (this.disableKeepAlive = e.disableKeepAlive ?? !1),
            (this.proxySettings = e.proxySettings),
            (this.streamResponseStatusCodes = e.streamResponseStatusCodes),
            (this.withCredentials = e.withCredentials ?? !1),
            (this.abortSignal = e.abortSignal),
            (this.onUploadProgress = e.onUploadProgress),
            (this.onDownloadProgress = e.onDownloadProgress),
            (this.requestId = e.requestId || pn()),
            (this.allowInsecureConnection = e.allowInsecureConnection ?? !1),
            (this.enableBrowserStreams = e.enableBrowserStreams ?? !1),
            (this.requestOverrides = e.requestOverrides),
            (this.authSchemes = e.authSchemes));
        }
      }));
  }))();
}
function yn() {
  return xn.create();
}
var bn, xn;
function Sn() {
  return (Sn = e(() => {
    ((bn = new Set([`Deserialize`, `Serialize`, `Retry`, `Sign`])),
      (xn = class e {
        _policies = [];
        _orderedPolicies;
        constructor(e) {
          ((this._policies = e?.slice(0) ?? []),
            (this._orderedPolicies = void 0));
        }
        addPolicy(e, t = {}) {
          if (t.phase && t.afterPhase)
            throw Error(`Policies inside a phase cannot specify afterPhase.`);
          if (t.phase && !bn.has(t.phase))
            throw Error(`Invalid phase name: ${t.phase}`);
          if (t.afterPhase && !bn.has(t.afterPhase))
            throw Error(`Invalid afterPhase name: ${t.afterPhase}`);
          (this._policies.push({ policy: e, options: t }),
            (this._orderedPolicies = void 0));
        }
        removePolicy(e) {
          let t = [];
          return (
            (this._policies = this._policies.filter((n) =>
              (e.name && n.policy.name === e.name) ||
              (e.phase && n.options.phase === e.phase)
                ? (t.push(n.policy), !1)
                : !0,
            )),
            (this._orderedPolicies = void 0),
            t
          );
        }
        sendRequest(e, t) {
          return this.getOrderedPolicies().reduceRight(
            (e, t) => (n) => t.sendRequest(n, e),
            (t) => e.sendRequest(t),
          )(t);
        }
        getOrderedPolicies() {
          return (
            (this._orderedPolicies ||= this.orderPolicies()),
            this._orderedPolicies
          );
        }
        clone() {
          return new e(this._policies);
        }
        static create() {
          return new e();
        }
        orderPolicies() {
          let e = [],
            t = new Map();
          function n(e) {
            return {
              name: e,
              policies: new Set(),
              hasRun: !1,
              hasAfterPolicies: !1,
            };
          }
          let r = n(`Serialize`),
            i = n(`None`),
            a = n(`Deserialize`),
            o = n(`Retry`),
            s = n(`Sign`),
            c = [r, i, a, o, s];
          function l(e) {
            return e === `Retry`
              ? o
              : e === `Serialize`
                ? r
                : e === `Deserialize`
                  ? a
                  : e === `Sign`
                    ? s
                    : i;
          }
          for (let e of this._policies) {
            let n = e.policy,
              r = e.options,
              i = n.name;
            if (t.has(i))
              throw Error(`Duplicate policy names not allowed in pipeline`);
            let a = { policy: n, dependsOn: new Set(), dependants: new Set() };
            (r.afterPhase &&
              ((a.afterPhase = l(r.afterPhase)),
              (a.afterPhase.hasAfterPolicies = !0)),
              t.set(i, a),
              l(r.phase).policies.add(a));
          }
          for (let e of this._policies) {
            let { policy: n, options: r } = e,
              i = n.name,
              a = t.get(i);
            if (!a) throw Error(`Missing node for policy ${i}`);
            if (r.afterPolicies)
              for (let e of r.afterPolicies) {
                let n = t.get(e);
                n && (a.dependsOn.add(n), n.dependants.add(a));
              }
            if (r.beforePolicies)
              for (let e of r.beforePolicies) {
                let n = t.get(e);
                n && (n.dependsOn.add(a), a.dependants.add(n));
              }
          }
          function u(n) {
            n.hasRun = !0;
            for (let r of n.policies)
              if (
                (!r.afterPhase ||
                  (r.afterPhase.hasRun && !r.afterPhase.policies.size)) &&
                r.dependsOn.size === 0
              ) {
                e.push(r.policy);
                for (let e of r.dependants) e.dependsOn.delete(r);
                (t.delete(r.policy.name), n.policies.delete(r));
              }
          }
          function d() {
            for (let e of c) {
              if ((u(e), e.policies.size > 0 && e !== i)) {
                i.hasRun || u(i);
                return;
              }
              e.hasAfterPolicies && u(i);
            }
          }
          let f = 0;
          for (; t.size > 0; ) {
            f++;
            let t = e.length;
            if ((d(), e.length <= t && f > 1))
              throw Error(
                `Cannot satisfy policy dependencies due to requirements cycle.`,
              );
          }
          return e;
        }
      }));
  }))();
}
function Cn(e) {
  return (
    typeof e == `object` &&
    !!e &&
    !Array.isArray(e) &&
    !(e instanceof RegExp) &&
    !(e instanceof Date)
  );
}
function wn(e) {
  if (Cn(e)) {
    let t = typeof e.name == `string`,
      n = typeof e.message == `string`;
    return t && n;
  }
  return !1;
}
function Tn() {
  return (Tn = e(() => {}))();
}
var En;
function Dn() {
  return (Dn = e(() => {
    En = Symbol();
  }))();
}
var On, kn, An, jn;
function Mn() {
  return (Mn = e(() => {
    ((On = `REDACTED`),
      (kn =
        `x-ms-client-request-id.x-ms-return-client-request-id.x-ms-useragent.x-ms-correlation-request-id.x-ms-request-id.client-request-id.ms-cv.return-client-request-id.traceparent.Access-Control-Allow-Credentials.Access-Control-Allow-Headers.Access-Control-Allow-Methods.Access-Control-Allow-Origin.Access-Control-Expose-Headers.Access-Control-Max-Age.Access-Control-Request-Headers.Access-Control-Request-Method.Origin.Accept.Accept-Encoding.Cache-Control.Connection.Content-Length.Content-Type.Date.ETag.Expires.If-Match.If-Modified-Since.If-None-Match.If-Unmodified-Since.Last-Modified.Pragma.Request-Id.Retry-After.Server.Transfer-Encoding.User-Agent.WWW-Authenticate`.split(
          `.`,
        )),
      (An = [`api-version`]),
      (jn = class {
        allowedHeaderNames;
        allowedQueryParameters;
        constructor({
          additionalAllowedHeaderNames: e = [],
          additionalAllowedQueryParameters: t = [],
        } = {}) {
          ((e = kn.concat(e)),
            (t = An.concat(t)),
            (this.allowedHeaderNames = new Set(e.map((e) => e.toLowerCase()))),
            (this.allowedQueryParameters = new Set(
              t.map((e) => e.toLowerCase()),
            )));
        }
        sanitize(e) {
          let t = new Set();
          return JSON.stringify(
            e,
            (e, n) => {
              if (n instanceof Error)
                return { ...n, name: n.name, message: n.message };
              if (e === `headers` && Cn(n)) return this.sanitizeHeaders(n);
              if (e === `url` && typeof n == `string`)
                return this.sanitizeUrl(n);
              if (e === `query` && Cn(n)) return this.sanitizeQuery(n);
              if (e !== `body` && e !== `response` && e !== `operationSpec`) {
                if (Array.isArray(n) || Cn(n)) {
                  if (t.has(n)) return `[Circular]`;
                  t.add(n);
                }
                return n;
              }
            },
            2,
          );
        }
        sanitizeUrl(e) {
          if (typeof e != `string` || e === null || e === ``) return e;
          let t = new URL(e);
          if (!t.search) return e;
          for (let [e] of t.searchParams)
            this.allowedQueryParameters.has(e.toLowerCase()) ||
              t.searchParams.set(e, On);
          return t.toString();
        }
        sanitizeHeaders(e) {
          let t = {};
          for (let n of Object.keys(e))
            t[n] = this.allowedHeaderNames.has(n.toLowerCase()) ? e[n] : On;
          return t;
        }
        sanitizeQuery(e) {
          if (typeof e != `object` || !e) return e;
          let t = {};
          for (let n of Object.keys(e))
            t[n] = this.allowedQueryParameters.has(n.toLowerCase()) ? e[n] : On;
          return t;
        }
      }));
  }))();
}
function Nn(e) {
  return e instanceof Fn || (wn(e) && e.name === `RestError`);
}
var Pn, Fn;
function In() {
  return (In = e(() => {
    (Tn(),
      Dn(),
      Mn(),
      (Pn = new jn()),
      (Fn = class e extends Error {
        static REQUEST_SEND_ERROR = `REQUEST_SEND_ERROR`;
        static PARSE_ERROR = `PARSE_ERROR`;
        code;
        statusCode;
        request;
        response;
        details;
        constructor(t, n = {}) {
          (super(t),
            (this.name = `RestError`),
            (this.code = n.code),
            (this.statusCode = n.statusCode),
            Object.defineProperty(this, "request", {
              value: n.request,
              enumerable: !1,
            }),
            Object.defineProperty(this, "response", {
              value: n.response,
              enumerable: !1,
            }));
          let r = this.request?.agent
            ? {
                maxFreeSockets: this.request.agent.maxFreeSockets,
                maxSockets: this.request.agent.maxSockets,
              }
            : void 0;
          (Object.defineProperty(this, En, {
            value: () =>
              `RestError: ${this.message} \n ${Pn.sanitize({ ...this, request: { ...this.request, agent: r }, response: this.response })}`,
            enumerable: !1,
          }),
            Object.setPrototypeOf(this, e.prototype));
        }
      }));
  }))();
}
function Ln(e, t) {
  switch (t) {
    case `utf-8`:
      return Rn(e);
    case `base64`:
      return zn(e);
    case `base64url`:
      return Bn(e);
    case `hex`:
      return Vn(e);
  }
}
function Rn(e) {
  return new TextEncoder().encode(e);
}
function zn(e) {
  return new Uint8Array([...atob(e)].map((e) => e.charCodeAt(0)));
}
function Bn(e) {
  return zn(e.replace(/-/g, `+`).replace(/_/g, `/`));
}
function Vn(e) {
  let t = new Uint8Array(e.length / 2);
  for (let n = 0; n < e.length / 2; ++n) {
    let r = e[2 * n],
      i = e[2 * n + 1];
    if (!Hn.has(r) || !Hn.has(i)) return t.slice(0, n);
    t[n] = parseInt(`${r}${i}`, 16);
  }
  return t;
}
var Hn;
function Un() {
  return (Un = e(() => {
    Hn = new Set(`0123456789abcdefABCDEF`);
  }))();
}
function Wn(e) {
  return !!(e && typeof e.pipe == `function`);
}
function Gn(e) {
  return !!(
    e &&
    typeof e.getReader == `function` &&
    typeof e.tee == `function`
  );
}
function Kn(e) {
  return typeof Blob < `u` && e instanceof Blob;
}
function qn(e) {
  if (
    e.buffer instanceof ArrayBuffer &&
    e.byteOffset === 0 &&
    e.byteLength === e.buffer.byteLength
  )
    return e.buffer;
  let t = new ArrayBuffer(e.byteLength),
    n = new Uint8Array(t),
    r = new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
  return (n.set(r), n.buffer);
}
function Jn(e) {
  return (
    (typeof Blob == `function` || typeof Blob == `object`) && e instanceof Blob
  );
}
async function Yn(e) {
  let { abortController: t, abortControllerCleanup: n } = Zn(e);
  try {
    let r = $n(e.headers),
      { streaming: i, body: a } = tr(e),
      o = {
        body: a,
        method: e.method,
        headers: r,
        signal: t.signal,
        ...(`credentials` in Request.prototype
          ? { credentials: e.withCredentials ? `include` : `same-origin` }
          : {}),
        ...(`cache` in Request.prototype ? { cache: `no-store` } : {}),
      };
    i && (o.duplex = `half`);
    let s = await fetch(e.url, { ...o, ...e.requestOverrides });
    return (
      Jn(e.body) &&
        e.onUploadProgress &&
        e.onUploadProgress({ loadedBytes: e.body.size }),
      Xn(s, e, n)
    );
  } catch (e) {
    throw (n?.(), e);
  }
}
async function Xn(e, t, n) {
  let r = { request: t, headers: er(e), status: e.status },
    i = Gn(e.body)
      ? nr(e.body, { onProgress: t.onDownloadProgress, onEnd: n })
      : e.body;
  return (
    t.streamResponseStatusCodes?.has(1 / 0) ||
    t.streamResponseStatusCodes?.has(r.status)
      ? t.enableBrowserStreams
        ? (r.browserStreamBody = i ?? void 0)
        : ((r.blobBody = new Response(i).blob()), n?.())
      : ((r.bodyAsText = await new Response(i).text()), n?.()),
    r
  );
}
function Zn(e) {
  let t = new AbortController(),
    n,
    r;
  if (e.abortSignal) {
    if (e.abortSignal.aborted)
      throw new Ft(
        `The operation was aborted. Request has already been canceled.`,
      );
    ((r = (e) => {
      e.type === `abort` && t.abort();
    }),
      e.abortSignal.addEventListener(`abort`, r),
      (n = () => {
        r && e.abortSignal?.removeEventListener(`abort`, r);
      }));
  }
  return (
    e.timeout > 0 &&
      setTimeout(() => {
        t.abort();
      }, e.timeout),
    { abortController: t, abortControllerCleanup: n }
  );
}
function Qn(e, t) {
  return e && e?.name === `AbortError`
    ? e
    : new Fn(`Error sending request: ${e.message}`, {
        code: e?.code ?? Fn.REQUEST_SEND_ERROR,
        request: t,
      });
}
function $n(e) {
  let t = new Headers();
  for (let [n, r] of e) t.append(n, r);
  return t;
}
function er(e) {
  let t = ln();
  for (let [n, r] of e.headers) t.set(n, r);
  return t;
}
function tr(e) {
  let t = typeof e.body == `function` ? e.body() : e.body;
  if (Wn(t))
    throw Error(`Node streams are not supported in browser environment.`);
  return Gn(t)
    ? { streaming: !0, body: nr(t, { onProgress: e.onUploadProgress }) }
    : typeof t == `object` && t && `buffer` in t
      ? { streaming: !1, body: qn(t) }
      : t === void 0
        ? { streaming: !1 }
        : { streaming: !1, body: t };
}
function nr(e, t = {}) {
  let n = 0,
    { onProgress: r, onEnd: i } = t;
  if (ir(e))
    return e.pipeThrough(
      new TransformStream({
        transform(e, t) {
          if (e === null) {
            t.terminate();
            return;
          }
          (t.enqueue(e), (n += e.length), r && r({ loadedBytes: n }));
        },
        flush() {
          i?.();
        },
      }),
    );
  {
    let t = e.getReader();
    return new ReadableStream({
      async pull(e) {
        let { done: a, value: o } = await t.read();
        if (a || !o) {
          (i?.(), e.close(), t.releaseLock());
          return;
        }
        ((n += o?.length ?? 0), e.enqueue(o), r && r({ loadedBytes: n }));
      },
      cancel(e) {
        return (i?.(), t.cancel(e));
      },
    });
  }
}
function rr() {
  return new ar();
}
function ir(e) {
  return e.pipeThrough !== void 0 && self.TransformStream !== void 0;
}
var ar;
function or() {
  return (or = e(() => {
    (It(),
      In(),
      dn(),
      (ar = class {
        async sendRequest(e) {
          if (
            new URL(e.url).protocol !== `https:` &&
            !e.allowInsecureConnection
          )
            throw Error(
              `Cannot connect to ${e.url} while allowInsecureConnection is false.`,
            );
          if (e.proxySettings)
            throw Error(`HTTP proxy is not supported in browser environment`);
          try {
            return await Yn(e);
          } catch (t) {
            throw Qn(t, e);
          }
        }
      }));
  }))();
}
function sr() {
  return rr();
}
function cr() {
  return (cr = e(() => {
    or();
  }))();
}
var lr;
function ur() {
  return (ur = e(() => {
    (on(), (lr = tn(`ts-http-runtime`)));
  }))();
}
function dr(e = {}) {
  let t = e.logger ?? lr.info,
    n = new jn({
      additionalAllowedHeaderNames: e.additionalAllowedHeaderNames,
      additionalAllowedQueryParameters: e.additionalAllowedQueryParameters,
    });
  return {
    name: fr,
    async sendRequest(e, r) {
      if (!t.enabled) return r(e);
      t(`Request: ${n.sanitize(e)}`);
      let i = await r(e);
      return (
        t(`Response status code: ${i.status}`),
        t(`Headers: ${n.sanitize(i.headers)}`),
        i
      );
    },
  };
}
var fr;
function pr() {
  return (pr = e(() => {
    (ur(), Mn(), (fr = `logPolicy`));
  }))();
}
function mr(e = {}) {
  let { maxRetries: t = 20, allowCrossOriginRedirects: n = !1 } = e;
  return {
    name: gr,
    async sendRequest(e, r) {
      return hr(r, await r(e), t, n);
    },
  };
}
async function hr(e, t, n, r, i = 0) {
  let { request: a, status: o, headers: s } = t,
    c = s.get(`location`);
  if (
    c &&
    (o === 300 ||
      (o === 301 && _r.includes(a.method)) ||
      (o === 302 && _r.includes(a.method)) ||
      (o === 303 && a.method === `POST`) ||
      o === 307) &&
    i < n
  ) {
    let s = new URL(c, a.url);
    if (!r) {
      let e = new URL(a.url);
      if (s.origin !== e.origin)
        return (
          lr.verbose(
            `Skipping cross-origin redirect from ${e.origin} to ${s.origin}.`,
          ),
          t
        );
    }
    return (
      (a.url = s.toString()),
      o === 303 &&
        ((a.method = `GET`), a.headers.delete(`Content-Length`), delete a.body),
      a.headers.delete(`Authorization`),
      hr(e, await e(a), n, r, i + 1)
    );
  }
  return t;
}
var gr, _r;
function vr() {
  return (vr = e(() => {
    (ur(), (gr = `redirectPolicy`), (_r = [`GET`, `HEAD`]));
  }))();
}
function yr() {
  throw Error(
    `decompressResponsePolicy is not supported in browser environment`,
  );
}
var br;
function xr() {
  return (xr = e(() => {
    br = `decompressResponsePolicy`;
  }))();
}
function Sr(e, t) {
  return (
    (e = Math.ceil(e)),
    (t = Math.floor(t)),
    Math.floor(Math.random() * (t - e + 1)) + e
  );
}
function Cr(e, t) {
  let n = t.retryDelayInMs * 2 ** e,
    r = Math.min(t.maxRetryDelayInMs, n);
  return { retryAfterInMs: r / 2 + Sr(0, r / 2) };
}
function wr() {
  return (wr = e(() => {}))();
}
function Tr(e, t, n) {
  return new Promise((r, i) => {
    let a,
      o,
      s = () => i(new Ft(n?.abortErrorMsg ? n?.abortErrorMsg : Dr)),
      c = () => {
        n?.abortSignal && o && n.abortSignal.removeEventListener(`abort`, o);
      };
    if (
      ((o = () => (a && clearTimeout(a), c(), s())),
      n?.abortSignal && n.abortSignal.aborted)
    )
      return s();
    ((a = setTimeout(() => {
      (c(), r(t));
    }, e)),
      n?.abortSignal && n.abortSignal.addEventListener(`abort`, o));
  });
}
function Er(e, t) {
  let n = e.headers.get(t);
  if (!n) return;
  let r = Number(n);
  if (!Number.isNaN(r)) return r;
}
var Dr;
function Or() {
  return (Or = e(() => {
    (It(), (Dr = `The operation was aborted.`));
  }))();
}
function kr(e) {
  if (e && [429, 503].includes(e.status))
    try {
      for (let t of Nr) {
        let n = Er(e, t);
        if (n === 0 || n) return n * (t === Mr ? 1e3 : 1);
      }
      let t = e.headers.get(Mr);
      if (!t) return;
      let n = Date.parse(t) - Date.now();
      return Number.isFinite(n) ? Math.max(0, n) : void 0;
    } catch {
      return;
    }
}
function Ar(e) {
  return Number.isFinite(kr(e));
}
function jr() {
  return {
    name: `throttlingRetryStrategy`,
    retry({ response: e }) {
      let t = kr(e);
      return Number.isFinite(t) ? { retryAfterInMs: t } : { skipStrategy: !0 };
    },
  };
}
var Mr, Nr;
function Pr() {
  return (Pr = e(() => {
    (Or(),
      (Mr = `Retry-After`),
      (Nr = [`retry-after-ms`, `x-ms-retry-after-ms`, Mr]));
  }))();
}
function Fr(e = {}) {
  let t = e.retryDelayInMs ?? Rr,
    n = e.maxRetryDelayInMs ?? zr;
  return {
    name: `exponentialRetryStrategy`,
    retry({ retryCount: r, response: i, responseError: a }) {
      let o = Lr(a),
        s = o && e.ignoreSystemErrors,
        c = Ir(i),
        l = c && e.ignoreHttpStatusCodes;
      return (i && (Ar(i) || !c)) || l || s
        ? { skipStrategy: !0 }
        : a && !o && !c
          ? { errorToThrow: a }
          : Cr(r, { retryDelayInMs: t, maxRetryDelayInMs: n });
    },
  };
}
function Ir(e) {
  return !!(
    e &&
    e.status !== void 0 &&
    (e.status >= 500 || e.status === 408) &&
    e.status !== 501 &&
    e.status !== 505
  );
}
function Lr(e) {
  return e
    ? e.code === `ETIMEDOUT` ||
        e.code === `ESOCKETTIMEDOUT` ||
        e.code === `ECONNREFUSED` ||
        e.code === `ECONNRESET` ||
        e.code === `ENOENT` ||
        e.code === `ENOTFOUND`
    : !1;
}
var Rr, zr;
function Br() {
  return (Br = e(() => {
    (wr(), Pr(), (Rr = 1e3), (zr = 64e3));
  }))();
}
function Vr(e, t = { maxRetries: 3 }) {
  let n = t.logger || Hr;
  return {
    name: Ur,
    async sendRequest(r, i) {
      let a,
        o,
        s = -1;
      retryRequest: for (;;) {
        ((s += 1), (a = void 0), (o = void 0));
        try {
          (n.info(`Retry ${s}: Attempting to send request`, r.requestId),
            (a = await i(r)),
            n.info(
              `Retry ${s}: Received a response from request`,
              r.requestId,
            ));
        } catch (e) {
          if (
            (n.error(`Retry ${s}: Received an error from request`, r.requestId),
            !Nn(e))
          )
            throw e;
          ((o = e), (a = e.response));
        }
        if (r.abortSignal?.aborted)
          throw (n.error(`Retry ${s}: Request aborted.`), new Ft());
        if (s >= (t.maxRetries ?? 3)) {
          if (
            (n.info(
              `Retry ${s}: Maximum retries reached. Returning the last received response, or throwing the last received error.`,
            ),
            o)
          )
            throw o;
          if (a) return a;
          throw Error(
            `Maximum retries reached with no response or error to throw`,
          );
        }
        n.info(`Retry ${s}: Processing ${e.length} retry strategies.`);
        strategiesLoop: for (let t of e) {
          let e = t.logger || n;
          e.info(`Retry ${s}: Processing retry strategy ${t.name}.`);
          let i = t.retry({ retryCount: s, response: a, responseError: o });
          if (i.skipStrategy) {
            e.info(`Retry ${s}: Skipped.`);
            continue strategiesLoop;
          }
          let { errorToThrow: c, retryAfterInMs: l, redirectTo: u } = i;
          if (c)
            throw (
              e.error(`Retry ${s}: Retry strategy ${t.name} throws error:`, c),
              c
            );
          if (l || l === 0) {
            (e.info(`Retry ${s}: Retry strategy ${t.name} retries after ${l}`),
              await Tr(l, void 0, { abortSignal: r.abortSignal }));
            continue retryRequest;
          }
          if (u) {
            (e.info(`Retry ${s}: Retry strategy ${t.name} redirects to ${u}`),
              (r.url = u));
            continue retryRequest;
          }
        }
        if (o)
          throw (
            n.info(
              `None of the retry strategies could work with the received error. Throwing it.`,
            ),
            o
          );
        if (a)
          return (
            n.info(
              `None of the retry strategies could work with the received response. Returning it.`,
            ),
            a
          );
      }
    },
  };
}
var Hr, Ur;
function Wr() {
  return (Wr = e(() => {
    (Or(),
      In(),
      It(),
      on(),
      (Hr = tn(`ts-http-runtime retryPolicy`)),
      (Ur = `retryPolicy`));
  }))();
}
function Gr(e = {}) {
  return {
    name: Kr,
    sendRequest: Vr([jr(), Fr(e)], { maxRetries: e.maxRetries ?? 3 })
      .sendRequest,
  };
}
var Kr;
function qr() {
  return (qr = e(() => {
    (Br(), Pr(), Wr(), (Kr = `defaultRetryPolicy`));
  }))();
}
var Jr;
function Yr() {
  return (Yr = e(() => {
    (typeof window < `u` && window.document,
      typeof self == `object` &&
        typeof self?.importScripts == `function` &&
        (self.constructor?.name === `DedicatedWorkerGlobalScope` ||
          self.constructor?.name === `ServiceWorkerGlobalScope` ||
          self.constructor?.name),
      typeof Deno < `u` && Deno.version !== void 0 && Deno.version.deno,
      typeof Bun < `u` && Bun.version,
      (Jr =
        globalThis.process !== void 0 &&
        !!globalThis.process.version &&
        !!globalThis.process.versions?.node),
      typeof navigator < `u` && navigator?.product);
  }))();
}
function Xr(e) {
  let t = {};
  for (let [n, r] of e.entries()) ((t[n] ??= []), t[n].push(r));
  return t;
}
function Zr() {
  return {
    name: ei,
    async sendRequest(e, t) {
      if (
        (Jr &&
          typeof FormData < `u` &&
          e.body instanceof FormData &&
          ((e.formData = Xr(e.body)), (e.body = void 0)),
        e.formData)
      ) {
        let t = e.headers.get(`Content-Type`);
        (t && t.indexOf(`application/x-www-form-urlencoded`) !== -1
          ? (e.body = Qr(e.formData))
          : await $r(e.formData, e),
          (e.formData = void 0));
      }
      return t(e);
    },
  };
}
function Qr(e) {
  let t = new URLSearchParams();
  for (let [n, r] of Object.entries(e))
    if (Array.isArray(r)) for (let e of r) t.append(n, e.toString());
    else t.append(n, r.toString());
  return t.toString();
}
async function $r(e, t) {
  let n = t.headers.get(`Content-Type`);
  if (n && !n.startsWith(`multipart/form-data`)) return;
  t.headers.set(`Content-Type`, n ?? `multipart/form-data`);
  let r = [];
  for (let [t, n] of Object.entries(e))
    for (let e of Array.isArray(n) ? n : [n])
      if (typeof e == `string`)
        r.push({
          headers: ln({ "Content-Disposition": `form-data; name="${t}"` }),
          body: Ln(e, `utf-8`),
        });
      else if (typeof e != `object` || !e)
        throw Error(
          `Unexpected value for key ${t}: ${e}. Value should be serialized to string first.`,
        );
      else {
        let n = e.name || `blob`,
          i = ln();
        (i.set(
          `Content-Disposition`,
          `form-data; name="${t}"; filename="${n}"`,
        ),
          i.set(`Content-Type`, e.type || `application/octet-stream`),
          r.push({ headers: i, body: e }));
      }
  t.multipartBody = { parts: r };
}
var ei;
function ti() {
  return (ti = e(() => {
    (Un(), Yr(), dn(), (ei = `formDataPolicy`));
  }))();
}
function ni(e) {
  throw Error(ii);
}
function ri(e, t) {
  throw Error(ii);
}
var ii;
function ai() {
  return (ai = e(() => {
    ii = `proxyPolicy is not supported in browser environment`;
  }))();
}
function oi(e) {
  return { name: si, sendRequest: async (t, n) => ((t.agent ||= e), n(t)) };
}
var si;
function ci() {
  return (ci = e(() => {
    si = `agentPolicy`;
  }))();
}
function li(e) {
  return {
    name: ui,
    sendRequest: async (t, n) => ((t.tlsSettings ||= e), n(t)),
  };
}
var ui;
function di() {
  return (di = e(() => {
    ui = `tlsPolicy`;
  }))();
}
function fi(e) {
  return new Response(e).blob();
}
async function pi(e) {
  if (e instanceof Blob || e instanceof Uint8Array) return e;
  if (Gn(e)) return fi(e);
  throw Error(
    `Unsupported source type. Only Blob, Uint8Array, and ReadableStream are supported in browser.`,
  );
}
function mi(e) {
  return `resize` in e.buffer ? e : e.map((e) => e);
}
async function hi(e) {
  let t = [];
  for (let n of e) {
    let e = await pi(typeof n == `function` ? n() : n);
    e instanceof Blob ? t.push(e) : t.push(new Blob([mi(e)]));
  }
  return new Blob(t);
}
function gi() {
  return (gi = e(() => {}))();
}
function _i() {
  return `----AzSDKFormBoundary${pn()}`;
}
function vi(e) {
  let t = ``;
  for (let [n, r] of e) t += `${n}: ${r}\r\n`;
  return t;
}
function yi(e) {
  if (e instanceof Uint8Array) return e.byteLength;
  if (Kn(e)) return e.size === -1 ? void 0 : e.size;
}
function bi(e) {
  let t = 0;
  for (let n of e) {
    let e = yi(n);
    if (e === void 0) return;
    t += e;
  }
  return t;
}
async function xi(e, t, n) {
  let r = [
      Ln(`--${n}`, `utf-8`),
      ...t.flatMap((e) => [
        Ln(
          `\r
`,
          `utf-8`,
        ),
        Ln(vi(e.headers), `utf-8`),
        Ln(
          `\r
`,
          `utf-8`,
        ),
        e.body,
        Ln(`\r\n--${n}`, `utf-8`),
      ]),
      Ln(
        `--\r
\r
`,
        `utf-8`,
      ),
    ],
    i = bi(r);
  (i && e.headers.set(`Content-Length`, i), (e.body = await hi(r)));
}
function Si(e) {
  if (e.length > Ti)
    throw Error(
      `Multipart boundary "${e}" exceeds maximum length of 70 characters`,
    );
  if (Array.from(e).some((e) => !Ei.has(e)))
    throw Error(`Multipart boundary "${e}" contains invalid characters`);
}
function Ci() {
  return {
    name: wi,
    async sendRequest(e, t) {
      if (!e.multipartBody) return t(e);
      if (e.body)
        throw Error(
          `multipartBody and regular body cannot be set at the same time`,
        );
      let n = e.multipartBody.boundary,
        r = e.headers.get(`Content-Type`) ?? `multipart/mixed`,
        i = r.match(/^(multipart\/[^ ;]+)(?:; *boundary=(.+))?$/);
      if (!i)
        throw Error(
          `Got multipart request body, but content-type header was not multipart: ${r}`,
        );
      let [, a, o] = i;
      if (o && n && o !== n)
        throw Error(
          `Multipart boundary was specified as ${o} in the header, but got ${n} in the request body`,
        );
      return (
        (n ??= o),
        n ? Si(n) : (n = _i()),
        e.headers.set(`Content-Type`, `${a}; boundary=${n}`),
        await xi(e, e.multipartBody.parts, n),
        (e.multipartBody = void 0),
        t(e)
      );
    },
  };
}
var wi, Ti, Ei;
function Di() {
  return (Di = e(() => {
    (Un(),
      hn(),
      gi(),
      (wi = `multipartPolicy`),
      (Ti = 70),
      (Ei = new Set(
        `abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'()+,-./:=?`,
      )));
  }))();
}
function Oi() {
  return yn();
}
function ki() {
  return (ki = e(() => {
    Sn();
  }))();
}
function Ai(...e) {
  if (e.length > 0) {
    let t = String(e[0]);
    t.includes(`:error`)
      ? console.error(...e)
      : t.includes(`:warning`)
        ? console.warn(...e)
        : t.includes(`:info`)
          ? console.info(...e)
          : (t.includes(`:verbose`), console.debug(...e));
  }
}
function ji(e) {
  return {}[e];
}
function Mi() {
  return (Mi = e(() => {
    (typeof window < `u` && window.document,
      typeof self == `object` &&
        `importScripts` in self &&
        typeof self.importScripts == `function` &&
        (self.constructor?.name === `DedicatedWorkerGlobalScope` ||
          self.constructor?.name === `ServiceWorkerGlobalScope` ||
          self.constructor?.name));
  }))();
}
function Ni(e) {
  ((Vi = e), (Hi = []), (Ui = []));
  let t = e.split(`,`).map((e) => e.trim());
  for (let e of t) e.startsWith(`-`) ? Ui.push(e.substring(1)) : Hi.push(e);
  for (let e of Wi) e.enabled = Pi(e.namespace);
}
function Pi(e) {
  if (e.endsWith(`*`)) return !0;
  for (let t of Ui) if (Fi(e, t)) return !1;
  for (let t of Hi) if (Fi(e, t)) return !0;
  return !1;
}
function Fi(e, t) {
  if (t.indexOf(`*`) === -1) return e === t;
  let n = t;
  if (t.indexOf(`**`) !== -1) {
    let e = [],
      r = ``;
    for (let n of t)
      if (n === `*` && r === `*`) continue;
      else ((r = n), e.push(n));
    n = e.join(``);
  }
  let r = 0,
    i = 0,
    a = n.length,
    o = e.length,
    s = -1,
    c = -1;
  for (; r < o && i < a; )
    if (n[i] === `*`) {
      if (((s = i), i++, i === a)) return !0;
      for (; e[r] !== n[i]; ) if ((r++, r === o)) return !1;
      ((c = r), r++, i++);
      continue;
    } else if (n[i] === e[r]) (i++, r++);
    else if (s >= 0) {
      if (((i = s + 1), (r = c + 1), r === o)) return !1;
      for (; e[r] !== n[i]; ) if ((r++, r === o)) return !1;
      ((c = r), r++, i++);
      continue;
    } else return !1;
  let l = r === e.length,
    u = i === n.length,
    d = i === n.length - 1 && n[i] === `*`;
  return l && (u || d);
}
function Ii() {
  let e = Vi || ``;
  return (Ni(``), e);
}
function Li(e) {
  let t = Object.assign(n, {
    enabled: Pi(e),
    destroy: Ri,
    log: Gi.log,
    namespace: e,
    extend: zi,
  });
  function n(...n) {
    t.enabled && (n.length > 0 && (n[0] = `${e} ${n[0]}`), t.log(...n));
  }
  return (Wi.push(t), t);
}
function Ri() {
  let e = Wi.indexOf(this);
  return e >= 0 && (Wi.splice(e, 1), !0);
}
function zi(e) {
  let t = Li(`${this.namespace}:${e}`);
  return ((t.log = this.log), t);
}
var Bi, Vi, Hi, Ui, Wi, Gi;
function Ki() {
  return (Ki = e(() => {
    (Mi(),
      (Bi = ji(`DEBUG`)),
      (Hi = []),
      (Ui = []),
      (Wi = []),
      Bi && Ni(Bi),
      (Gi = Object.assign((e) => Li(e), {
        enable: Ni,
        enabled: Pi,
        disable: Ii,
        log: Ai,
      })));
  }))();
}
function qi(e, t) {
  t.log = (...t) => {
    e.log(...t);
  };
}
function Ji(e) {
  return Xi.includes(e);
}
function Yi(e) {
  let t = new Set(),
    n = ji(e.logLevelEnvVarName),
    r,
    i = Gi(e.namespace);
  i.log = (...e) => {
    Gi.log(...e);
  };
  function a(e) {
    if (e && !Ji(e))
      throw Error(
        `Unknown log level '${e}'. Acceptable values: ${Xi.join(`,`)}`,
      );
    r = e;
    let n = [];
    for (let e of t) o(e) && n.push(e.namespace);
    Gi.enable(n.join(`,`));
  }
  n &&
    (Ji(n)
      ? a(n)
      : console.error(
          `${e.logLevelEnvVarName} set to unknown log level '${n}'; logging is not enabled. Acceptable values: ${Xi.join(`, `)}.`,
        ));
  function o(e) {
    return !!(r && Zi[e.level] <= Zi[r]);
  }
  function s(e, n) {
    let r = Object.assign(e.extend(n), { level: n });
    if ((qi(e, r), o(r))) {
      let e = Gi.disable();
      Gi.enable(e + `,` + r.namespace);
    }
    return (t.add(r), r);
  }
  function c() {
    return r;
  }
  function l(e) {
    let t = i.extend(e);
    return (
      qi(i, t),
      {
        error: s(t, `error`),
        warning: s(t, `warning`),
        info: s(t, `info`),
        verbose: s(t, `verbose`),
      }
    );
  }
  return { setLogLevel: a, getLogLevel: c, createClientLogger: l, logger: i };
}
var Xi, Zi, Qi;
function $i() {
  return ($i = e(() => {
    (Ki(),
      Mi(),
      (Xi = [`verbose`, `info`, `warning`, `error`]),
      (Zi = { verbose: 400, info: 300, warning: 200, error: 100 }),
      (Qi = Yi({
        logLevelEnvVarName: `TYPESPEC_RUNTIME_LOG_LEVEL`,
        namespace: `typeSpecRuntime`,
      })),
      Qi.logger);
  }))();
}
function ea(e) {
  return ta.createClientLogger(e);
}
var ta;
function na() {
  return (na = e(() => {
    ($i(),
      (ta = Yi({ logLevelEnvVarName: `AZURE_LOG_LEVEL`, namespace: `azure` })),
      ta.logger);
  }))();
}
var ra;
function ia() {
  return (ia = e(() => {
    (na(), (ra = ea(`core-rest-pipeline`)));
  }))();
}
function aa(e = {}) {
  return dr({ logger: ra.info, ...e });
}
function oa() {
  return (oa = e(() => {
    (ia(), pr());
  }))();
}
function sa(e = {}) {
  return mr(e);
}
var ca;
function la() {
  return (la = e(() => {
    (vr(), (ca = gr));
  }))();
}
function ua() {
  return `x-ms-useragent`;
}
function da(e) {
  for (let t of [
    { name: `Firefox`, regex: /Firefox\/([\d.]+)/ },
    { name: `Safari`, regex: /Version\/([\d.]+).*Safari/ },
  ]) {
    let n = e.match(t.regex);
    if (n) return { brand: t.name, version: n[1] };
  }
}
function fa(e) {
  for (let t of [
    `Google Chrome`,
    `Microsoft Edge`,
    `Opera`,
    `Brave`,
    `Chromium`,
  ]) {
    let n = e.find((e) => e.brand === t);
    if (n) return n;
  }
}
async function pa(e) {
  let t = globalThis.navigator,
    n = `unknown`;
  if (t?.userAgentData) {
    let r = await t.userAgentData.getHighEntropyValues([
      `architecture`,
      `platformVersion`,
    ]);
    n = `${r.platform} ${r.platformVersion}; ${r.architecture}`;
    let i = fa(t.userAgentData.brands);
    i && e.set(i.brand, `${i.version} (${n})`);
  } else if (t?.platform) {
    n = t.platform;
    let r = da(t.userAgent);
    r && e.set(r.brand, `${r.version} (${n})`);
  } else
    typeof globalThis.EdgeRuntime == `string` &&
      e.set(`EdgeRuntime`, `${globalThis.EdgeRuntime} (${n})`);
}
var ma;
function ha() {
  return (ha = e(() => {
    ma = `1.22.3`;
  }))();
}
function ga(e) {
  let t = [];
  for (let [n, r] of e) {
    let e = r ? `${n}/${r}` : n;
    t.push(e);
  }
  return t.join(` `);
}
function _a() {
  return ua();
}
async function va(e) {
  let t = new Map();
  (t.set(`core-rest-pipeline`, ma), await pa(t));
  let n = ga(t);
  return e ? `${e} ${n}` : n;
}
function ya() {
  return (ya = e(() => {
    ha();
  }))();
}
function ba(e = {}) {
  let t = va(e.userAgentPrefix);
  return {
    name: Sa,
    async sendRequest(e, n) {
      return (e.headers.has(xa) || e.headers.set(xa, await t), n(e));
    },
  };
}
var xa, Sa;
function Ca() {
  return (Ca = e(() => {
    (ya(), (xa = _a()), (Sa = `userAgentPolicy`));
  }))();
}
function wa(e) {
  return (
    typeof e == `object` &&
    !!e &&
    !Array.isArray(e) &&
    !(e instanceof RegExp) &&
    !(e instanceof Date)
  );
}
function Ta(e) {
  if (wa(e)) {
    let t = typeof e.name == `string`,
      n = typeof e.message == `string`;
    return t && n;
  }
  return !1;
}
function Ea() {
  return (Ea = e(() => {}))();
}
function Da() {
  return globalThis.crypto.randomUUID();
}
var Oa;
function ka() {
  return (ka = e(() => {
    Oa = class extends Error {
      constructor(e) {
        (super(e), (this.name = `AbortError`));
      }
    };
  }))();
}
function Aa(e, t) {
  let { cleanupBeforeAbort: n, abortSignal: r, abortErrorMsg: i } = t ?? {};
  return new Promise((t, a) => {
    function o() {
      a(new Oa(i ?? `The operation was aborted.`));
    }
    function s() {
      r?.removeEventListener(`abort`, c);
    }
    function c() {
      (n?.(), s(), o());
    }
    if (r?.aborted) return o();
    try {
      e(
        (e) => {
          (s(), t(e));
        },
        (e) => {
          (s(), a(e));
        },
      );
    } catch (e) {
      a(e);
    }
    r?.addEventListener(`abort`, c);
  });
}
function ja() {
  return (ja = e(() => {
    ka();
  }))();
}
function Ma(e, t) {
  let n,
    { abortSignal: r, abortErrorMsg: i } = t ?? {};
  return Aa(
    (t) => {
      n = setTimeout(t, e);
    },
    {
      cleanupBeforeAbort: () => clearTimeout(n),
      abortSignal: r,
      abortErrorMsg: i ?? Na,
    },
  );
}
var Na;
function Pa() {
  return (Pa = e(() => {
    (ja(), (Na = `The delay was aborted.`));
  }))();
}
function Fa(e) {
  if (Ta(e)) return e.message;
  {
    let t;
    try {
      t = typeof e == `object` && e ? JSON.stringify(e) : String(e);
    } catch {
      t = `[unable to stringify input]`;
    }
    return `Unknown error ${t}`;
  }
}
function Ia() {
  return (Ia = e(() => {
    Ea();
  }))();
}
function La(e) {
  return Ta(e);
}
function Ra() {
  return Da();
}
var za;
function Ba() {
  return (Ba = e(() => {
    (Ea(), Pa(), Ia(), (za = !1));
  }))();
}
function Va(e) {
  return typeof e[Ua] == `function`;
}
function Ha(e) {
  return Va(e) ? e[Ua]() : e;
}
var Ua;
function Wa() {
  return (Wa = e(() => {
    Ua = Symbol(`rawContent`);
  }))();
}
function Ga() {
  let e = Ci();
  return {
    name: Ka,
    sendRequest: async (t, n) => {
      if (t.multipartBody)
        for (let e of t.multipartBody.parts)
          Va(e.body) && (e.body = Ha(e.body));
      return e.sendRequest(t, n);
    },
  };
}
var Ka;
function qa() {
  return (qa = e(() => {
    (Di(), Wa(), (Ka = wi));
  }))();
}
function Ja() {
  return yr();
}
var Ya;
function Xa() {
  return (Xa = e(() => {
    (xr(), (Ya = br));
  }))();
}
function Za(e = {}) {
  return Gr(e);
}
function Qa() {
  return (Qa = e(() => {
    qr();
  }))();
}
function $a() {
  return Zr();
}
function eo() {
  return (eo = e(() => {
    ti();
  }))();
}
function to(e) {
  return ni(e);
}
function no(e, t) {
  return ri(e, t);
}
function ro() {
  return (ro = e(() => {
    ai();
  }))();
}
function io(e = `x-ms-client-request-id`) {
  return {
    name: ao,
    async sendRequest(t, n) {
      return (t.headers.has(e) || t.headers.set(e, t.requestId), n(t));
    },
  };
}
var ao;
function oo() {
  return (oo = e(() => {
    ao = `setClientRequestIdPolicy`;
  }))();
}
function so(e) {
  return oi(e);
}
function co() {
  return (co = e(() => {
    ci();
  }))();
}
function lo(e) {
  return li(e);
}
function uo() {
  return (uo = e(() => {
    di();
  }))();
}
function fo(e = {}) {
  let t = new mo(e.parentContext);
  return (
    e.span && (t = t.setValue(po.span, e.span)),
    e.namespace && (t = t.setValue(po.namespace, e.namespace)),
    t
  );
}
var po, mo;
function ho() {
  return (ho = e(() => {
    ((po = {
      span: Symbol.for(`@azure/core-tracing span`),
      namespace: Symbol.for(`@azure/core-tracing namespace`),
    }),
      (mo = class e {
        _contextMap;
        constructor(t) {
          this._contextMap =
            t instanceof e ? new Map(t._contextMap) : new Map();
        }
        setValue(t, n) {
          let r = new e(this);
          return (r._contextMap.set(t, n), r);
        }
        getValue(e) {
          return this._contextMap.get(e);
        }
        deleteValue(t) {
          let n = new e(this);
          return (n._contextMap.delete(t), n);
        }
      }));
  }))();
}
var go;
function _o() {
  return (_o = e(() => {
    go = { instrumenterImplementation: void 0 };
  }))();
}
function vo() {
  return {
    end: () => {},
    isRecording: () => !1,
    recordException: () => {},
    setAttribute: () => {},
    setStatus: () => {},
    addEvent: () => {},
  };
}
function yo() {
  return {
    createRequestHeaders: () => ({}),
    parseTraceparentHeader: () => {},
    startSpan: (e, t) => ({
      span: vo(),
      tracingContext: fo({ parentContext: t.tracingContext }),
    }),
    withContext(e, t, ...n) {
      return t(...n);
    },
  };
}
function bo() {
  return (
    go.instrumenterImplementation || (go.instrumenterImplementation = yo()),
    go.instrumenterImplementation
  );
}
function xo() {
  return (xo = e(() => {
    (ho(), _o());
  }))();
}
function So(e) {
  let { namespace: t, packageName: n, packageVersion: r } = e;
  function i(e, i, a) {
    let o = bo().startSpan(e, {
        ...a,
        packageName: n,
        packageVersion: r,
        tracingContext: i?.tracingOptions?.tracingContext,
      }),
      s = o.tracingContext,
      c = o.span;
    return (
      s.getValue(po.namespace) || (s = s.setValue(po.namespace, t)),
      c.setAttribute(`az.namespace`, s.getValue(po.namespace)),
      {
        span: c,
        updatedOptions: Object.assign({}, i, {
          tracingOptions: { ...i?.tracingOptions, tracingContext: s },
        }),
      }
    );
  }
  async function a(e, t, n, r) {
    let { span: a, updatedOptions: s } = i(e, t, r);
    try {
      let e = await o(s.tracingOptions.tracingContext, () =>
        Promise.resolve(n(s, a)),
      );
      return (a.setStatus({ status: `success` }), e);
    } catch (e) {
      throw (a.setStatus({ status: `error`, error: e }), e);
    } finally {
      a.end();
    }
  }
  function o(e, t, ...n) {
    return bo().withContext(e, t, ...n);
  }
  function s(e) {
    return bo().parseTraceparentHeader(e);
  }
  function c(e) {
    return bo().createRequestHeaders(e);
  }
  return {
    startSpan: i,
    withSpan: a,
    withContext: o,
    parseTraceparentHeader: s,
    createRequestHeaders: c,
  };
}
function Co() {
  return (Co = e(() => {
    (xo(), ho());
  }))();
}
function wo(e) {
  return Nn(e);
}
var To;
function Eo() {
  return (Eo = e(() => {
    (In(), (To = Fn));
  }))();
}
function Do(e = {}) {
  let t = va(e.userAgentPrefix),
    n = new jn({
      additionalAllowedQueryParameters: e.additionalAllowedQueryParameters,
    }),
    r = Oo();
  return {
    name: Mo,
    async sendRequest(e, i) {
      if (!r) return i(e);
      let a = await t,
        o = {
          "http.url": n.sanitizeUrl(e.url),
          "http.method": e.method,
          "http.user_agent": a,
          requestId: e.requestId,
        };
      a && (o[`http.user_agent`] = a);
      let { span: s, tracingContext: c } = ko(r, e, o) ?? {};
      if (!s || !c) return i(e);
      try {
        let t = await r.withContext(c, i, e);
        return (jo(s, t), t);
      } catch (e) {
        throw (Ao(s, e), e);
      }
    },
  };
}
function Oo() {
  try {
    return So({
      namespace: ``,
      packageName: `@azure/core-rest-pipeline`,
      packageVersion: ma,
    });
  } catch (e) {
    ra.warning(`Error when creating the TracingClient: ${Fa(e)}`);
    return;
  }
}
function ko(e, t, n) {
  try {
    let { span: r, updatedOptions: i } = e.startSpan(
      `HTTP ${t.method}`,
      { tracingOptions: t.tracingOptions },
      { spanKind: `client`, spanAttributes: n },
    );
    if (!r.isRecording()) {
      r.end();
      return;
    }
    let a = e.createRequestHeaders(i.tracingOptions.tracingContext);
    for (let [e, n] of Object.entries(a)) t.headers.set(e, n);
    return { span: r, tracingContext: i.tracingOptions.tracingContext };
  } catch (e) {
    ra.warning(`Skipping creating a tracing span due to an error: ${Fa(e)}`);
    return;
  }
}
function Ao(e, t) {
  try {
    (e.setStatus({ status: `error`, error: La(t) ? t : void 0 }),
      wo(t) && t.statusCode && e.setAttribute(`http.status_code`, t.statusCode),
      e.end());
  } catch (e) {
    ra.warning(`Skipping tracing span processing due to an error: ${Fa(e)}`);
  }
}
function jo(e, t) {
  try {
    e.setAttribute(`http.status_code`, t.status);
    let n = t.headers.get(`x-ms-request-id`);
    (n && e.setAttribute(`serviceRequestId`, n),
      t.status >= 400 && e.setStatus({ status: `error` }),
      e.end());
  } catch (e) {
    ra.warning(`Skipping tracing span processing due to an error: ${Fa(e)}`);
  }
}
var Mo;
function No() {
  return (No = e(() => {
    (Co(), ha(), ya(), ia(), Ba(), Eo(), Mn(), (Mo = `tracingPolicy`));
  }))();
}
function Po(e) {
  if (e instanceof AbortSignal) return { abortSignal: e };
  if (e.aborted) return { abortSignal: AbortSignal.abort(e.reason) };
  let t = new AbortController(),
    n = !0;
  function r() {
    n &&= (e.removeEventListener(`abort`, i), !1);
  }
  function i() {
    (t.abort(e.reason), r());
  }
  return (
    e.addEventListener(`abort`, i),
    { abortSignal: t.signal, cleanup: r }
  );
}
function Fo() {
  return {
    name: Io,
    sendRequest: async (e, t) => {
      if (!e.abortSignal) return t(e);
      let { abortSignal: n, cleanup: r } = Po(e.abortSignal);
      e.abortSignal = n;
      try {
        return await t(e);
      } finally {
        r?.();
      }
    },
  };
}
var Io;
function Lo() {
  return (Lo = e(() => {
    Io = `wrapAbortSignalLikePolicy`;
  }))();
}
function Ro(e) {
  let t = Oi();
  return (
    za &&
      (e.agent && t.addPolicy(so(e.agent)),
      e.tlsOptions && t.addPolicy(lo(e.tlsOptions)),
      t.addPolicy(no(e.proxyOptions)),
      t.addPolicy(Ja())),
    t.addPolicy(Fo()),
    t.addPolicy($a(), { beforePolicies: [Ka] }),
    t.addPolicy(ba(e.userAgentOptions)),
    t.addPolicy(io(e.telemetryOptions?.clientRequestIdHeaderName)),
    t.addPolicy(Ga(), { afterPhase: `Deserialize` }),
    t.addPolicy(Za(e.retryOptions), { phase: `Retry` }),
    t.addPolicy(Do({ ...e.userAgentOptions, ...e.loggingOptions }), {
      afterPhase: `Retry`,
    }),
    za && t.addPolicy(sa(e.redirectOptions), { afterPhase: `Retry` }),
    t.addPolicy(aa(e.loggingOptions), { afterPhase: `Sign` }),
    t
  );
}
function zo() {
  return (zo = e(() => {
    (oa(),
      ki(),
      la(),
      Ca(),
      qa(),
      Xa(),
      Qa(),
      eo(),
      Ba(),
      ro(),
      oo(),
      co(),
      uo(),
      No(),
      Lo());
  }))();
}
function Bo() {
  let e = sr();
  return {
    async sendRequest(t) {
      let { abortSignal: n, cleanup: r } = t.abortSignal
        ? Po(t.abortSignal)
        : {};
      try {
        return ((t.abortSignal = n), await e.sendRequest(t));
      } finally {
        r?.();
      }
    },
  };
}
function Vo() {
  return (Vo = e(() => {
    cr();
  }))();
}
function Ho(e) {
  return ln(e);
}
function Uo() {
  return (Uo = e(() => {
    dn();
  }))();
}
function Wo(e) {
  return gn(e);
}
function Go() {
  return (Go = e(() => {
    vn();
  }))();
}
async function Ko(e, t, n) {
  async function r() {
    if (Date.now() < n)
      try {
        return await e();
      } catch {
        return null;
      }
    {
      let t = await e();
      if (t === null) throw Error(`Failed to refresh access token.`);
      return t;
    }
  }
  let i = await r();
  for (; i === null; ) (await Ma(t), (i = await r()));
  return i;
}
function qo(e, t) {
  let n = null,
    r = null,
    i,
    a = { ...Jo, ...t },
    o = {
      get isRefreshing() {
        return n !== null;
      },
      get shouldRefresh() {
        return o.isRefreshing
          ? !1
          : r?.refreshAfterTimestamp && r.refreshAfterTimestamp < Date.now()
            ? !0
            : (r?.expiresOnTimestamp ?? 0) - a.refreshWindowInMs < Date.now();
      },
      get mustRefresh() {
        return (
          r === null ||
          r.expiresOnTimestamp - a.forcedRefreshWindowInMs < Date.now()
        );
      },
    };
  function s(t, s) {
    return (
      o.isRefreshing ||
        (n = Ko(
          () => e.getToken(t, s),
          a.retryIntervalInMs,
          r?.expiresOnTimestamp ?? Date.now(),
        )
          .then((e) => ((n = null), (r = e), (i = s.tenantId), r))
          .catch((e) => {
            throw ((n = null), (r = null), (i = void 0), e);
          })),
      n
    );
  }
  return async (e, t) => {
    let n = !!t.claims,
      a = i !== t.tenantId;
    return (
      n && (r = null),
      a || n || o.mustRefresh ? s(e, t) : (o.shouldRefresh && s(e, t), r)
    );
  };
}
var Jo;
function Yo() {
  return (Yo = e(() => {
    (Ba(),
      (Jo = {
        forcedRefreshWindowInMs: 1e3,
        retryIntervalInMs: 3e3,
        refreshWindowInMs: 12e4,
      }));
  }))();
}
async function Xo(e, t) {
  try {
    return [await t(e), void 0];
  } catch (e) {
    if (wo(e) && e.response) return [e.response, e];
    throw e;
  }
}
async function Zo(e) {
  let { scopes: t, getAccessToken: n, request: r } = e,
    i = await n(t, {
      abortSignal: r.abortSignal,
      tracingOptions: r.tracingOptions,
      enableCae: !0,
    });
  i && e.request.headers.set(`Authorization`, `Bearer ${i.token}`);
}
function Qo(e) {
  return e.status === 401 && e.headers.has(`WWW-Authenticate`);
}
async function $o(e, t) {
  let { scopes: n } = e,
    r = await e.getAccessToken(n, { enableCae: !0, claims: t });
  return r
    ? (e.request.headers.set(
        `Authorization`,
        `${r.tokenType ?? `Bearer`} ${r.token}`,
      ),
      !0)
    : !1;
}
function es(e) {
  let { credential: t, scopes: n, challengeCallbacks: r } = e,
    i = e.logger || ra,
    a = {
      authorizeRequest: r?.authorizeRequest?.bind(r) ?? Zo,
      authorizeRequestOnChallenge: r?.authorizeRequestOnChallenge?.bind(r),
    },
    o = t ? qo(t) : () => Promise.resolve(null);
  return {
    name: rs,
    async sendRequest(e, t) {
      if (!e.url.toLowerCase().startsWith(`https://`))
        throw Error(
          `Bearer token authentication is not permitted for non-TLS protected (non-https) URLs.`,
        );
      await a.authorizeRequest({
        scopes: Array.isArray(n) ? n : [n],
        request: e,
        getAccessToken: o,
        logger: i,
      });
      let r, s, c;
      if ((([r, s] = await Xo(e, t)), Qo(r))) {
        let l = ns(r.headers.get(`WWW-Authenticate`));
        if (l) {
          let a;
          try {
            a = atob(l);
          } catch {
            return (
              i.warning(
                `The WWW-Authenticate header contains "claims" that cannot be parsed. Unable to perform the Continuous Access Evaluation authentication flow. Unparsable claims: ${l}`,
              ),
              r
            );
          }
          ((c = await $o(
            {
              scopes: Array.isArray(n) ? n : [n],
              response: r,
              request: e,
              getAccessToken: o,
              logger: i,
            },
            a,
          )),
            c && ([r, s] = await Xo(e, t)));
        } else if (
          a.authorizeRequestOnChallenge &&
          ((c = await a.authorizeRequestOnChallenge({
            scopes: Array.isArray(n) ? n : [n],
            request: e,
            response: r,
            getAccessToken: o,
            logger: i,
          })),
          c && ([r, s] = await Xo(e, t)),
          Qo(r) && ((l = ns(r.headers.get(`WWW-Authenticate`))), l))
        ) {
          let a;
          try {
            a = atob(l);
          } catch {
            return (
              i.warning(
                `The WWW-Authenticate header contains "claims" that cannot be parsed. Unable to perform the Continuous Access Evaluation authentication flow. Unparsable claims: ${l}`,
              ),
              r
            );
          }
          ((c = await $o(
            {
              scopes: Array.isArray(n) ? n : [n],
              response: r,
              request: e,
              getAccessToken: o,
              logger: i,
            },
            a,
          )),
            c && ([r, s] = await Xo(e, t)));
        }
      }
      if (s) throw s;
      return r;
    },
  };
}
function ts(e) {
  let t = /(\w+)\s+((?:\w+=(?:"[^"]*"|[^,]*),?\s*)+)/g,
    n = /(\w+)="([^"]*)"/g,
    r = [],
    i;
  for (; (i = t.exec(e)) !== null; ) {
    let e = i[1],
      t = i[2],
      a = {},
      o;
    for (; (o = n.exec(t)) !== null; ) a[o[1]] = o[2];
    r.push({ scheme: e, params: a });
  }
  return r;
}
function ns(e) {
  if (e)
    return ts(e).find(
      (e) =>
        e.scheme === `Bearer` &&
        e.params.claims &&
        e.params.error === `insufficient_claims`,
    )?.params.claims;
}
var rs;
function is() {
  return (is = e(() => {
    (Yo(), ia(), Eo(), (rs = `bearerTokenAuthenticationPolicy`));
  }))();
}
function as(e) {
  let t = e;
  return (
    t &&
    typeof t.getToken == `function` &&
    (t.signRequest === void 0 || t.getToken.length > 0)
  );
}
function os() {
  return {
    name: cs,
    async sendRequest(e, t) {
      return ((e.disableKeepAlive = !0), t(e));
    },
  };
}
function ss(e) {
  return e.getOrderedPolicies().some((e) => e.name === cs);
}
var cs;
function ls() {
  return (ls = e(() => {
    cs = `DisableKeepAlivePolicy`;
  }))();
}
function us(e) {
  let t = ``;
  for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
  return btoa(t);
}
function ds(e) {
  let t = atob(e),
    n = new Uint8Array(t.length);
  for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
  return n;
}
function fs(e, t) {
  return (
    t !== `Composite` &&
    t !== `Dictionary` &&
    (typeof e == `string` ||
      typeof e == `number` ||
      typeof e == `boolean` ||
      t?.match(
        /^(Date|DateTime|DateTimeRfc1123|UnixTime|ByteArray|Base64Url)$/i,
      ) !== null ||
      e == null)
  );
}
function ps(e) {
  return _s.test(e);
}
function ms(e) {
  return vs.test(e);
}
function hs(e) {
  let t = { ...e.headers, ...e.body };
  return e.hasNullableType && Object.getOwnPropertyNames(t).length === 0
    ? e.shouldWrapBody
      ? { body: null }
      : null
    : e.shouldWrapBody
      ? { ...e.headers, body: e.body }
      : t;
}
function gs(e, t) {
  let n = e.parsedHeaders;
  if (e.request.method === `HEAD`) return { ...n, body: e.parsedBody };
  let r = t && t.bodyMapper,
    i = !!r?.nullable,
    a = r?.type.name;
  if (a === `Stream`)
    return {
      ...n,
      blobBody: e.blobBody,
      readableStreamBody: e.readableStreamBody,
    };
  let o = (a === `Composite` && r.type.modelProperties) || {},
    s = Object.keys(o).some((e) => o[e].serializedName === ``);
  if (a === `Sequence` || s) {
    let t = e.parsedBody ?? [];
    for (let n of Object.keys(o))
      o[n].serializedName && (t[n] = e.parsedBody?.[n]);
    if (n) for (let e of Object.keys(n)) t[e] = n[e];
    return i &&
      !e.parsedBody &&
      !n &&
      Object.getOwnPropertyNames(o).length === 0
      ? null
      : t;
  }
  return hs({
    body: e.parsedBody,
    headers: n,
    hasNullableType: i,
    shouldWrapBody: fs(e.parsedBody, a),
  });
}
var _s, vs;
function ys() {
  return (ys = e(() => {
    ((_s =
      /^(-|\+)?P(?:([-+]?[0-9,.]*)Y)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)W)?(?:([-+]?[0-9,.]*)D)?(?:T(?:([-+]?[0-9,.]*)H)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)S)?)?$/),
      (vs =
        /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/i));
  }))();
}
function bs(e = {}, t = !1) {
  return new qs(e, t);
}
function xs(e, t) {
  let n = e.length;
  for (; n - 1 >= 0 && e[n - 1] === t; ) --n;
  return e.substr(0, n);
}
function Ss(e) {
  if (e) {
    if (!(e instanceof Uint8Array))
      throw Error(
        `Please provide an input of type Uint8Array for converting to Base64Url.`,
      );
    return xs(us(e), `=`).replace(/\+/g, `-`).replace(/\//g, `_`);
  }
}
function Cs(e) {
  if (e) {
    if (e && typeof e.valueOf() != `string`)
      throw Error(
        `Please provide an input of type string for converting to Uint8Array`,
      );
    return ((e = e.replace(/-/g, `+`).replace(/_/g, `/`)), ds(e));
  }
}
function ws(e) {
  let t = [],
    n = ``;
  if (e) {
    let r = e.split(`.`);
    for (let e of r)
      e.charAt(e.length - 1) === `\\`
        ? (n += e.substr(0, e.length - 1) + `.`)
        : ((n += e), t.push(n), (n = ``));
  }
  return t;
}
function Ts(e) {
  if (e)
    return (
      typeof e.valueOf() == `string` && (e = new Date(e)),
      Math.floor(e.getTime() / 1e3)
    );
}
function Es(e) {
  if (e) return new Date(e * 1e3);
}
function Ds(e, t, n) {
  if (n != null) {
    if (e.match(/^Number$/i) !== null) {
      if (typeof n != `number`)
        throw Error(`${t} with value ${n} must be of type number.`);
    } else if (e.match(/^String$/i) !== null) {
      if (typeof n.valueOf() != `string`)
        throw Error(`${t} with value "${n}" must be of type string.`);
    } else if (e.match(/^Uuid$/i) !== null) {
      if (!(typeof n.valueOf() == `string` && ms(n)))
        throw Error(
          `${t} with value "${n}" must be of type string and a valid uuid.`,
        );
    } else if (e.match(/^Boolean$/i) !== null) {
      if (typeof n != `boolean`)
        throw Error(`${t} with value ${n} must be of type boolean.`);
    } else if (e.match(/^Stream$/i) !== null) {
      let e = typeof n;
      if (
        e !== `string` &&
        typeof n.pipe != `function` &&
        typeof n.tee != `function` &&
        !(n instanceof ArrayBuffer) &&
        !ArrayBuffer.isView(n) &&
        !(
          (typeof Blob == `function` || typeof Blob == `object`) &&
          n instanceof Blob
        ) &&
        e !== `function`
      )
        throw Error(
          `${t} must be a string, Blob, ArrayBuffer, ArrayBufferView, ReadableStream, or () => ReadableStream.`,
        );
    }
  }
  return n;
}
function Os(e, t, n) {
  if (!t)
    throw Error(
      `Please provide a set of allowedValues to validate ${e} as an Enum Type.`,
    );
  if (
    !t.some((e) =>
      typeof e.valueOf() == `string`
        ? e.toLowerCase() === n.toLowerCase()
        : e === n,
    )
  )
    throw Error(
      `${n} is not a valid value for ${e}. The valid values are: ${JSON.stringify(t)}.`,
    );
  return n;
}
function ks(e, t) {
  if (t != null) {
    if (!(t instanceof Uint8Array))
      throw Error(`${e} must be of type Uint8Array.`);
    t = us(t);
  }
  return t;
}
function As(e, t) {
  if (t != null) {
    if (!(t instanceof Uint8Array))
      throw Error(`${e} must be of type Uint8Array.`);
    t = Ss(t);
  }
  return t;
}
function js(e, t, n) {
  if (t != null) {
    if (e.match(/^Date$/i) !== null) {
      if (
        !(
          t instanceof Date ||
          (typeof t.valueOf() == `string` && !isNaN(Date.parse(t)))
        )
      )
        throw Error(
          `${n} must be an instanceof Date or a string in ISO8601 format.`,
        );
      t =
        t instanceof Date
          ? t.toISOString().substring(0, 10)
          : new Date(t).toISOString().substring(0, 10);
    } else if (e.match(/^DateTime$/i) !== null) {
      if (
        !(
          t instanceof Date ||
          (typeof t.valueOf() == `string` && !isNaN(Date.parse(t)))
        )
      )
        throw Error(
          `${n} must be an instanceof Date or a string in ISO8601 format.`,
        );
      t = t instanceof Date ? t.toISOString() : new Date(t).toISOString();
    } else if (e.match(/^DateTimeRfc1123$/i) !== null) {
      if (
        !(
          t instanceof Date ||
          (typeof t.valueOf() == `string` && !isNaN(Date.parse(t)))
        )
      )
        throw Error(
          `${n} must be an instanceof Date or a string in RFC-1123 format.`,
        );
      t = t instanceof Date ? t.toUTCString() : new Date(t).toUTCString();
    } else if (e.match(/^UnixTime$/i) !== null) {
      if (
        !(
          t instanceof Date ||
          (typeof t.valueOf() == `string` && !isNaN(Date.parse(t)))
        )
      )
        throw Error(
          `${n} must be an instanceof Date or a string in RFC-1123/ISO8601 format for it to be serialized in UnixTime/Epoch format.`,
        );
      t = Ts(t);
    } else if (e.match(/^TimeSpan$/i) !== null && !ps(t))
      throw Error(
        `${n} must be a string in ISO 8601 format. Instead was "${t}".`,
      );
  }
  return t;
}
function Ms(e, t, n, r, i, a) {
  if (!Array.isArray(n)) throw Error(`${r} must be of type Array.`);
  let o = t.type.element;
  if (!o || typeof o != `object`)
    throw Error(
      `element" metadata for an Array must be defined in the mapper and it must of type "object" in ${r}.`,
    );
  o.type.name === `Composite` &&
    o.type.className &&
    (o = e.modelMappers[o.type.className] ?? o);
  let s = [];
  for (let t = 0; t < n.length; t++) {
    let c = e.serialize(o, n[t], r, a);
    if (i && o.xmlNamespace) {
      let e = o.xmlNamespacePrefix ? `xmlns:${o.xmlNamespacePrefix}` : `xmlns`;
      o.type.name === `Composite`
        ? ((s[t] = { ...c }), (s[t].$ = { [e]: o.xmlNamespace }))
        : ((s[t] = {}),
          (s[t][a.xml.xmlCharKey] = c),
          (s[t].$ = { [e]: o.xmlNamespace }));
    } else s[t] = c;
  }
  return s;
}
function Ns(e, t, n, r, i, a) {
  if (typeof n != `object`) throw Error(`${r} must be of type object.`);
  let o = t.type.value;
  if (!o || typeof o != `object`)
    throw Error(
      `"value" metadata for a Dictionary must be defined in the mapper and it must of type "object" in ${r}.`,
    );
  let s = {};
  for (let t of Object.keys(n)) s[t] = Rs(o, e.serialize(o, n[t], r, a), i, a);
  if (i && t.xmlNamespace) {
    let e = t.xmlNamespacePrefix ? `xmlns:${t.xmlNamespacePrefix}` : `xmlns`,
      n = s;
    return ((n.$ = { [e]: t.xmlNamespace }), n);
  }
  return s;
}
function Ps(e, t, n) {
  let r = t.type.additionalProperties;
  return !r && t.type.className ? Fs(e, t, n)?.type.additionalProperties : r;
}
function Fs(e, t, n) {
  let r = t.type.className;
  if (!r)
    throw Error(
      `Class name for model "${n}" is not provided in the mapper "${JSON.stringify(t, void 0, 2)}".`,
    );
  return e.modelMappers[r];
}
function Is(e, t, n) {
  let r = t.type.modelProperties;
  if (!r) {
    let i = Fs(e, t, n);
    if (!i)
      throw Error(
        `mapper() cannot be null or undefined for model "${t.type.className}".`,
      );
    if (((r = i?.type.modelProperties), !r))
      throw Error(
        `modelProperties cannot be null or undefined in the mapper "${JSON.stringify(i)}" of type "${t.type.className}" for object "${n}".`,
      );
  }
  return r;
}
function Ls(e, t, n, r, i, a) {
  if ((Gs(e, t) && (t = Ws(e, t, n, `clientName`)), n != null)) {
    let o = {},
      s = Is(e, t, r);
    for (let c of Object.keys(s)) {
      let l = s[c];
      if (l.readOnly) continue;
      let u,
        d = o;
      if (e.isXML)
        u = l.xmlIsWrapped ? l.xmlName : l.xmlElementName || l.xmlName;
      else {
        let e = ws(l.serializedName);
        u = e.pop();
        for (let t of e)
          (d[t] == null &&
            ((n[c] !== void 0 && n[c] !== null) || l.defaultValue !== void 0) &&
            (d[t] = {}),
            (d = d[t]));
      }
      if (d != null) {
        if (i && t.xmlNamespace) {
          let e = t.xmlNamespacePrefix
            ? `xmlns:${t.xmlNamespacePrefix}`
            : `xmlns`;
          d.$ = { ...d.$, [e]: t.xmlNamespace };
        }
        let o = l.serializedName === `` ? r : r + `.` + l.serializedName,
          s = n[c],
          f = Gs(e, t);
        f && f.clientName === c && s == null && (s = t.serializedName);
        let p = e.serialize(l, s, o, a);
        if (p !== void 0 && u != null) {
          let e = Rs(l, p, i, a);
          i && l.xmlIsAttribute
            ? ((d.$ = d.$ || {}), (d.$[u] = p))
            : i && l.xmlIsWrapped
              ? (d[u] = { [l.xmlElementName]: e })
              : (d[u] = e);
        }
      }
    }
    let c = Ps(e, t, r);
    if (c) {
      let t = Object.keys(s);
      for (let i in n)
        t.every((e) => e !== i) &&
          (o[i] = e.serialize(c, n[i], r + `["` + i + `"]`, a));
    }
    return o;
  }
  return n;
}
function Rs(e, t, n, r) {
  if (!n || !e.xmlNamespace) return t;
  let i = {
    [e.xmlNamespacePrefix ? `xmlns:${e.xmlNamespacePrefix}` : `xmlns`]:
      e.xmlNamespace,
  };
  if ([`Composite`].includes(e.type.name)) {
    if (t.$) return t;
    {
      let e = { ...t };
      return ((e.$ = i), e);
    }
  }
  let a = {};
  return ((a[r.xml.xmlCharKey] = t), (a.$ = i), a);
}
function zs(e, t) {
  return [`$`, t.xml.xmlCharKey].includes(e);
}
function Bs(e, t, n, r, i) {
  let a = i.xml.xmlCharKey ?? `_`;
  Gs(e, t) && (t = Ws(e, t, n, `serializedName`));
  let o = Is(e, t, r),
    s = {},
    c = [];
  for (let l of Object.keys(o)) {
    let u = o[l],
      d = ws(o[l].serializedName);
    c.push(d[0]);
    let { serializedName: f, xmlName: p, xmlElementName: m } = u,
      h = r;
    f !== `` && f !== void 0 && (h = r + `.` + f);
    let g = u.headerCollectionPrefix;
    if (g) {
      let t = {};
      for (let r of Object.keys(n))
        (r.startsWith(g) &&
          (t[r.substring(g.length)] = e.deserialize(u.type.value, n[r], h, i)),
          c.push(r));
      s[l] = t;
    } else if (e.isXML) {
      if (u.xmlIsAttribute && n.$) s[l] = e.deserialize(u, n.$[p], h, i);
      else if (u.xmlIsMsText)
        n[a] === void 0 ? typeof n == `string` && (s[l] = n) : (s[l] = n[a]);
      else {
        let t = m || p || f;
        if (u.xmlIsWrapped) {
          let t = n[p]?.[m] ?? [];
          ((s[l] = e.deserialize(u, t, h, i)), c.push(p));
        } else {
          let r = n[t];
          ((s[l] = e.deserialize(u, r, h, i)), c.push(t));
        }
      }
    } else {
      let r,
        a = n,
        c = 0;
      for (let e of d) {
        if (!a) break;
        (c++, (a = a[e]));
      }
      (a === null && c < d.length && (a = void 0), (r = a));
      let f = t.type.polymorphicDiscriminator;
      f && l === f.clientName && r == null && (r = t.serializedName);
      let p;
      if (Array.isArray(n[l]) && o[l].serializedName === ``) {
        r = n[l];
        let t = e.deserialize(u, r, h, i);
        for (let [e, n] of Object.entries(s))
          Object.prototype.hasOwnProperty.call(t, e) || (t[e] = n);
        s = t;
      } else
        (r !== void 0 || u.defaultValue !== void 0) &&
          ((p = e.deserialize(u, r, h, i)), (s[l] = p));
    }
  }
  let l = t.type.additionalProperties;
  if (l) {
    let t = (e) => {
      for (let t in o) if (ws(o[t].serializedName)[0] === e) return !1;
      return !0;
    };
    for (let a in n)
      t(a) && (s[a] = e.deserialize(l, n[a], r + `["` + a + `"]`, i));
  } else if (n && !i.ignoreUnknownProperties)
    for (let e of Object.keys(n))
      s[e] === void 0 && !c.includes(e) && !zs(e, i) && (s[e] = n[e]);
  return s;
}
function Vs(e, t, n, r, i) {
  let a = t.type.value;
  if (!a || typeof a != `object`)
    throw Error(
      `"value" metadata for a Dictionary must be defined in the mapper and it must of type "object" in ${r}`,
    );
  if (n) {
    let t = {};
    for (let o of Object.keys(n)) t[o] = e.deserialize(a, n[o], r, i);
    return t;
  }
  return n;
}
function Hs(e, t, n, r, i) {
  let a = t.type.element;
  if (!a || typeof a != `object`)
    throw Error(
      `element" metadata for an Array must be defined in the mapper and it must of type "object" in ${r}`,
    );
  if (n) {
    (Array.isArray(n) || (n = [n]),
      a.type.name === `Composite` &&
        a.type.className &&
        (a = e.modelMappers[a.type.className] ?? a));
    let t = [];
    for (let o = 0; o < n.length; o++)
      t[o] = e.deserialize(a, n[o], `${r}[${o}]`, i);
    return t;
  }
  return n;
}
function Us(e, t, n) {
  let r = [n];
  for (; r.length; ) {
    let n = r.shift(),
      i = t === n ? t : n + `.` + t;
    if (Object.prototype.hasOwnProperty.call(e, i)) return e[i];
    for (let [t, i] of Object.entries(e))
      t.startsWith(n + `.`) &&
        i.type.uberParent === n &&
        i.type.className &&
        r.push(i.type.className);
  }
}
function Ws(e, t, n, r) {
  let i = Gs(e, t);
  if (i) {
    let a = i[r];
    if (a) {
      r === `serializedName` && (a = a.replace(/\\/gi, ``));
      let i = n[a],
        o = t.type.uberParent ?? t.type.className;
      if (typeof i == `string` && o) {
        let n = Us(e.modelMappers.discriminators, i, o);
        n && (t = n);
      }
    }
  }
  return t;
}
function Gs(e, t) {
  return (
    t.type.polymorphicDiscriminator ||
    Ks(e, t.type.uberParent) ||
    Ks(e, t.type.className)
  );
}
function Ks(e, t) {
  return (
    t && e.modelMappers[t] && e.modelMappers[t].type.polymorphicDiscriminator
  );
}
var qs, Js;
function Ys() {
  return (Ys = e(() => {
    (ys(),
      (qs = class {
        modelMappers;
        isXML;
        constructor(e = {}, t = !1) {
          ((this.modelMappers = e), (this.isXML = t));
        }
        validateConstraints(e, t, n) {
          let r = (e, r) => {
            throw Error(
              `"${n}" with value "${t}" should satisfy the constraint "${e}": ${r}.`,
            );
          };
          if (e.constraints && t != null) {
            let {
              ExclusiveMaximum: n,
              ExclusiveMinimum: i,
              InclusiveMaximum: a,
              InclusiveMinimum: o,
              MaxItems: s,
              MaxLength: c,
              MinItems: l,
              MinLength: u,
              MultipleOf: d,
              Pattern: f,
              UniqueItems: p,
            } = e.constraints;
            if (
              (n !== void 0 && t >= n && r(`ExclusiveMaximum`, n),
              i !== void 0 && t <= i && r(`ExclusiveMinimum`, i),
              a !== void 0 && t > a && r(`InclusiveMaximum`, a),
              o !== void 0 && t < o && r(`InclusiveMinimum`, o),
              s !== void 0 && t.length > s && r(`MaxItems`, s),
              c !== void 0 && t.length > c && r(`MaxLength`, c),
              l !== void 0 && t.length < l && r(`MinItems`, l),
              u !== void 0 && t.length < u && r(`MinLength`, u),
              d !== void 0 && t % d !== 0 && r(`MultipleOf`, d),
              f)
            ) {
              let e = typeof f == `string` ? new RegExp(f) : f;
              (typeof t != `string` || t.match(e) === null) && r(`Pattern`, f);
            }
            p && t.some((e, t, n) => n.indexOf(e) !== t) && r(`UniqueItems`, p);
          }
        }
        serialize(e, t, n, r = { xml: {} }) {
          let i = {
              xml: {
                rootName: r.xml.rootName ?? ``,
                includeRoot: r.xml.includeRoot ?? !1,
                xmlCharKey: r.xml.xmlCharKey ?? `_`,
              },
            },
            a = {},
            o = e.type.name;
          ((n ||= e.serializedName),
            o.match(/^Sequence$/i) !== null && (a = []),
            e.isConstant && (t = e.defaultValue));
          let { required: s, nullable: c } = e;
          if (s && c && t === void 0) throw Error(`${n} cannot be undefined.`);
          if (s && !c && t == null)
            throw Error(`${n} cannot be null or undefined.`);
          if (!s && c === !1 && t === null) throw Error(`${n} cannot be null.`);
          return (
            t == null
              ? (a = t)
              : o.match(/^any$/i) === null
                ? o.match(/^(Number|String|Boolean|Object|Stream|Uuid)$/i) ===
                  null
                  ? o.match(/^Enum$/i) === null
                    ? o.match(
                        /^(Date|DateTime|TimeSpan|DateTimeRfc1123|UnixTime)$/i,
                      ) === null
                      ? o.match(/^ByteArray$/i) === null
                        ? o.match(/^Base64Url$/i) === null
                          ? o.match(/^Sequence$/i) === null
                            ? o.match(/^Dictionary$/i) === null
                              ? o.match(/^Composite$/i) !== null &&
                                (a = Ls(this, e, t, n, !!this.isXML, i))
                              : (a = Ns(this, e, t, n, !!this.isXML, i))
                            : (a = Ms(this, e, t, n, !!this.isXML, i))
                          : (a = As(n, t))
                        : (a = ks(n, t))
                      : (a = js(o, t, n))
                    : (a = Os(n, e.type.allowedValues, t))
                  : (a = Ds(o, n, t))
                : (a = t),
            a
          );
        }
        deserialize(e, t, n, r = { xml: {} }) {
          let i = {
            xml: {
              rootName: r.xml.rootName ?? ``,
              includeRoot: r.xml.includeRoot ?? !1,
              xmlCharKey: r.xml.xmlCharKey ?? `_`,
            },
            ignoreUnknownProperties: r.ignoreUnknownProperties ?? !1,
          };
          if (t == null)
            return (
              this.isXML &&
                e.type.name === `Sequence` &&
                !e.xmlIsWrapped &&
                (t = []),
              e.defaultValue !== void 0 && (t = e.defaultValue),
              t
            );
          let a,
            o = e.type.name;
          if (((n ||= e.serializedName), o.match(/^Composite$/i) !== null))
            a = Bs(this, e, t, n, i);
          else {
            if (this.isXML) {
              let e = i.xml.xmlCharKey;
              t.$ !== void 0 && t[e] !== void 0 && (t = t[e]);
            }
            o.match(/^Number$/i) === null
              ? o.match(/^Boolean$/i) === null
                ? o.match(
                    /^(String|Enum|Object|Stream|Uuid|TimeSpan|any)$/i,
                  ) === null
                  ? o.match(/^(Date|DateTime|DateTimeRfc1123)$/i) === null
                    ? o.match(/^UnixTime$/i) === null
                      ? o.match(/^ByteArray$/i) === null
                        ? o.match(/^Base64Url$/i) === null
                          ? o.match(/^Sequence$/i) === null
                            ? o.match(/^Dictionary$/i) !== null &&
                              (a = Vs(this, e, t, n, i))
                            : (a = Hs(this, e, t, n, i))
                          : (a = Cs(t))
                        : (a = ds(t))
                      : (a = Es(t))
                    : (a = new Date(t))
                  : (a = t)
                : (a = t === `true` || (t !== `false` && t))
              : ((a = parseFloat(t)), isNaN(a) && (a = t));
          }
          return (e.isConstant && (a = e.defaultValue), a);
        }
      }),
      (Js = {
        Base64Url: `Base64Url`,
        Boolean: `Boolean`,
        ByteArray: `ByteArray`,
        Composite: `Composite`,
        Date: `Date`,
        DateTime: `DateTime`,
        DateTimeRfc1123: `DateTimeRfc1123`,
        Dictionary: `Dictionary`,
        Enum: `Enum`,
        Number: `Number`,
        Object: `Object`,
        Sequence: `Sequence`,
        String: `String`,
        Stream: `Stream`,
        TimeSpan: `TimeSpan`,
        UnixTime: `UnixTime`,
      }));
  }))();
}
var Xs;
function Zs() {
  return (Zs = e(() => {
    Xs = { operationRequestMap: new WeakMap() };
  }))();
}
function Qs(e, t, n) {
  let r = t.parameterPath,
    i = t.mapper,
    a;
  if ((typeof r == `string` && (r = [r]), Array.isArray(r))) {
    if (r.length > 0) {
      if (i.isConstant) a = i.defaultValue;
      else {
        let t = $s(e, r);
        !t.propertyFound && n && (t = $s(n, r));
        let o = !1;
        (t.propertyFound ||
          (o = i.required || (r[0] === `options` && r.length === 2)),
          (a = o ? i.defaultValue : t.propertyValue));
      }
    }
  } else {
    i.required && (a = {});
    for (let t in r) {
      let o = i.type.modelProperties[t],
        s = r[t],
        c = Qs(e, { parameterPath: s, mapper: o }, n);
      c !== void 0 && ((a ||= {}), (a[t] = c));
    }
  }
  return a;
}
function $s(e, t) {
  let n = { propertyFound: !1 },
    r = 0;
  for (; r < t.length; ++r) {
    let n = t[r];
    if (e && n in e) e = e[n];
    else break;
  }
  return (r === t.length && ((n.propertyValue = e), (n.propertyFound = !0)), n);
}
function ec(e) {
  return nc in e;
}
function tc(e) {
  if (ec(e)) return tc(e[nc]);
  let t = Xs.operationRequestMap.get(e);
  return (t || ((t = {}), Xs.operationRequestMap.set(e, t)), t);
}
var nc;
function rc() {
  return (rc = e(() => {
    (Zs(), (nc = Symbol.for(`@azure/core-client original request`)));
  }))();
}
function ic(e = {}) {
  let t = e.expectedContentTypes?.json ?? dc,
    n = e.expectedContentTypes?.xml ?? fc,
    r = e.parseXML,
    i = e.serializerOptions,
    a = {
      xml: {
        rootName: i?.xml.rootName ?? ``,
        includeRoot: i?.xml.includeRoot ?? !1,
        xmlCharKey: i?.xml.xmlCharKey ?? `_`,
      },
    };
  return {
    name: pc,
    async sendRequest(e, i) {
      let o = await i(e);
      return sc(t, n, o, a, r);
    },
  };
}
function ac(e) {
  let t,
    n = e.request,
    r = tc(n),
    i = r?.operationSpec;
  return (
    i &&
      (t = r?.operationResponseGetter
        ? r?.operationResponseGetter(i, e)
        : i.responses[e.status]),
    t
  );
}
function oc(e) {
  let t = e.request,
    n = tc(t)?.shouldDeserialize,
    r;
  return ((r = n === void 0 ? !0 : typeof n == `boolean` ? n : n(e)), r);
}
async function sc(e, t, n, r, i) {
  let a = await uc(e, t, n, r, i);
  if (!oc(a)) return a;
  let o = tc(a.request)?.operationSpec;
  if (!o || !o.responses) return a;
  let s = ac(a),
    { error: c, shouldReturnResponse: l } = lc(a, o, s, r);
  if (c) throw c;
  if (l) return a;
  if (s) {
    if (s.bodyMapper) {
      let e = a.parsedBody;
      o.isXML &&
        s.bodyMapper.type.name === Js.Sequence &&
        (e = typeof e == `object` ? e[s.bodyMapper.xmlElementName] : []);
      try {
        a.parsedBody = o.serializer.deserialize(
          s.bodyMapper,
          e,
          `operationRes.parsedBody`,
          r,
        );
      } catch (e) {
        throw new To(
          `Error ${e} occurred in deserializing the responseBody - ${a.bodyAsText}`,
          { statusCode: a.status, request: a.request, response: a },
        );
      }
    } else
      o.httpMethod === `HEAD` &&
        (a.parsedBody = n.status >= 200 && n.status < 300);
    s.headersMapper &&
      (a.parsedHeaders = o.serializer.deserialize(
        s.headersMapper,
        a.headers.toJSON(),
        `operationRes.parsedHeaders`,
        { xml: {}, ignoreUnknownProperties: !0 },
      ));
  }
  return a;
}
function cc(e) {
  let t = Object.keys(e.responses);
  return t.length === 0 || (t.length === 1 && t[0] === "default");
}
function lc(e, t, n, r) {
  let i = 200 <= e.status && e.status < 300;
  if (cc(t) ? i : n) {
    if (n) {
      if (!n.isError) return { error: null, shouldReturnResponse: !1 };
    } else return { error: null, shouldReturnResponse: !1 };
  }
  let a = n ?? t.responses.default,
    o = e.request.streamResponseStatusCodes?.has(e.status)
      ? `Unexpected status code: ${e.status}`
      : e.bodyAsText,
    s = new To(o, { statusCode: e.status, request: e.request, response: e });
  if (!a && !(e.parsedBody?.error?.code && e.parsedBody?.error?.message))
    throw s;
  let c = a?.bodyMapper,
    l = a?.headersMapper;
  try {
    if (e.parsedBody) {
      let n = e.parsedBody,
        i;
      if (c) {
        let e = n;
        if (t.isXML && c.type.name === Js.Sequence) {
          e = [];
          let t = c.xmlElementName;
          typeof n == `object` && t && (e = n[t]);
        }
        i = t.serializer.deserialize(c, e, `error.response.parsedBody`, r);
      }
      let a = n.error || i || n;
      ((s.code = a.code),
        a.message && (s.message = a.message),
        c && (s.response.parsedBody = i));
    }
    e.headers &&
      l &&
      (s.response.parsedHeaders = t.serializer.deserialize(
        l,
        e.headers.toJSON(),
        `operationRes.parsedHeaders`,
      ));
  } catch (t) {
    s.message = `Error "${t.message}" occurred in deserializing the responseBody - "${e.bodyAsText}" for the default response.`;
  }
  return { error: s, shouldReturnResponse: !1 };
}
async function uc(e, t, n, r, i) {
  if (!n.request.streamResponseStatusCodes?.has(n.status) && n.bodyAsText) {
    let a = n.bodyAsText,
      o = n.headers.get(`Content-Type`) || ``,
      s = o ? o.split(`;`).map((e) => e.toLowerCase()) : [];
    try {
      if (s.length === 0 || s.some((t) => e.indexOf(t) !== -1))
        return ((n.parsedBody = JSON.parse(a)), n);
      if (s.some((e) => t.indexOf(e) !== -1)) {
        if (!i) throw Error(`Parsing XML not supported.`);
        return ((n.parsedBody = await i(a, r.xml)), n);
      }
    } catch (e) {
      let t = `Error "${e}" occurred while parsing the response body - ${n.bodyAsText}.`,
        r = e.code || To.PARSE_ERROR;
      throw new To(t, {
        code: r,
        statusCode: n.status,
        request: n.request,
        response: n,
      });
    }
  }
  return n;
}
var dc, fc, pc;
function mc() {
  return (mc = e(() => {
    (Eo(),
      Ys(),
      rc(),
      (dc = [`application/json`, `text/json`]),
      (fc = [`application/xml`, `application/atom+xml`]),
      (pc = `deserializationPolicy`));
  }))();
}
function hc(e) {
  let t = new Set();
  for (let n in e.responses) {
    let r = e.responses[n];
    r.bodyMapper && r.bodyMapper.type.name === Js.Stream && t.add(Number(n));
  }
  return t;
}
function gc(e) {
  let { parameterPath: t, mapper: n } = e,
    r;
  return (
    (r =
      typeof t == `string`
        ? t
        : Array.isArray(t)
          ? t.join(`.`)
          : n.serializedName),
    r
  );
}
function _c() {
  return (_c = e(() => {
    Ys();
  }))();
}
function vc(e = {}) {
  let t = e.stringifyXML;
  return {
    name: Cc,
    async sendRequest(e, n) {
      let r = tc(e),
        i = r?.operationSpec,
        a = r?.operationArguments;
      return (i && a && (yc(e, a, i), bc(e, a, i, t)), n(e));
    },
  };
}
function yc(e, t, n) {
  if (n.headerParameters)
    for (let r of n.headerParameters) {
      let i = Qs(t, r);
      if (i != null || r.mapper.required) {
        i = n.serializer.serialize(r.mapper, i, gc(r));
        let t = r.mapper.headerCollectionPrefix;
        if (t) for (let n of Object.keys(i)) e.headers.set(t + n, i[n]);
        else e.headers.set(r.mapper.serializedName || gc(r), i);
      }
    }
  let r = t.options?.requestOptions?.customHeaders;
  if (r) for (let t of Object.keys(r)) e.headers.set(t, r[t]);
}
function bc(
  e,
  t,
  n,
  r = function () {
    throw Error(`XML serialization unsupported!`);
  },
) {
  let i = t.options?.serializerOptions,
    a = {
      xml: {
        rootName: i?.xml.rootName ?? ``,
        includeRoot: i?.xml.includeRoot ?? !1,
        xmlCharKey: i?.xml.xmlCharKey ?? `_`,
      },
    },
    o = a.xml.xmlCharKey;
  if (n.requestBody && n.requestBody.mapper) {
    e.body = Qs(t, n.requestBody);
    let i = n.requestBody.mapper,
      {
        required: s,
        serializedName: c,
        xmlName: l,
        xmlElementName: u,
        xmlNamespace: d,
        xmlNamespacePrefix: f,
        nullable: p,
      } = i,
      m = i.type.name;
    try {
      if (
        (e.body !== void 0 && e.body !== null) ||
        (p && e.body === null) ||
        s
      ) {
        let t = gc(n.requestBody);
        e.body = n.serializer.serialize(i, e.body, t, a);
        let s = m === Js.Stream;
        if (n.isXML) {
          let t = f ? `xmlns:${f}` : `xmlns`,
            n = xc(d, t, m, e.body, a);
          m === Js.Sequence
            ? (e.body = r(Sc(n, u || l || c, t, d), {
                rootName: l || c,
                xmlCharKey: o,
              }))
            : s || (e.body = r(n, { rootName: l || c, xmlCharKey: o }));
        } else if (
          m === Js.String &&
          (n.contentType?.match(`text/plain`) || n.mediaType === `text`)
        )
          return;
        else s || (e.body = JSON.stringify(e.body));
      }
    } catch (e) {
      throw Error(
        `Error "${e.message}" occurred in serializing the payload - ${JSON.stringify(c, void 0, `  `)}.`,
      );
    }
  } else if (n.formDataParameters && n.formDataParameters.length > 0) {
    e.formData = {};
    for (let r of n.formDataParameters) {
      let i = Qs(t, r);
      if (i != null) {
        let t = r.mapper.serializedName || gc(r);
        e.formData[t] = n.serializer.serialize(r.mapper, i, gc(r), a);
      }
    }
  }
}
function xc(e, t, n, r, i) {
  if (e && ![`Composite`, `Sequence`, `Dictionary`].includes(n)) {
    let n = {};
    return ((n[i.xml.xmlCharKey] = r), (n.$ = { [t]: e }), n);
  }
  return r;
}
function Sc(e, t, n, r) {
  if ((Array.isArray(e) || (e = [e]), !n || !r)) return { [t]: e };
  let i = { [t]: e };
  return ((i.$ = { [n]: r }), i);
}
var Cc;
function wc() {
  return (wc = e(() => {
    (rc(), Ys(), _c(), (Cc = `serializationPolicy`));
  }))();
}
function Tc(e = {}) {
  let t = Ro(e ?? {});
  return (
    e.credentialOptions &&
      t.addPolicy(
        es({
          credential: e.credentialOptions.credential,
          scopes: e.credentialOptions.credentialScopes,
        }),
      ),
    t.addPolicy(vc(e.serializationOptions), { phase: `Serialize` }),
    t.addPolicy(ic(e.deserializationOptions), { phase: `Deserialize` }),
    t
  );
}
function Ec() {
  return (Ec = e(() => {
    (mc(), is(), zo(), wc());
  }))();
}
function Dc() {
  return ((Oc ||= Bo()), Oc);
}
var Oc;
function kc() {
  return (kc = e(() => {
    Vo();
  }))();
}
function Ac(e, t, n, r) {
  let i = Mc(t, n, r),
    a = !1,
    o = jc(e, i);
  if (t.path) {
    let e = jc(t.path, i);
    (t.path === `/{nextLink}` && e.startsWith(`/`) && (e = e.substring(1)),
      Nc(e) ? ((o = e), (a = !0)) : (o = Pc(o, e)));
  }
  let { queryParams: s, sequenceParams: c } = Fc(t, n, r);
  return ((o = Lc(o, s, c, a)), o);
}
function jc(e, t) {
  let n = e;
  for (let [e, r] of t) n = n.split(e).join(r);
  return n;
}
function Mc(e, t, n) {
  let r = new Map();
  if (e.urlParameters?.length)
    for (let i of e.urlParameters) {
      let a = Qs(t, i, n),
        o = gc(i);
      ((a = e.serializer.serialize(i.mapper, a, o)),
        i.skipEncoding || (a = encodeURIComponent(a)),
        r.set(`{${i.mapper.serializedName || o}}`, a));
    }
  return r;
}
function Nc(e) {
  return e.includes(`://`);
}
function Pc(e, t) {
  if (!t) return e;
  let n = new URL(e),
    r = n.pathname;
  (r.endsWith(`/`) || (r = `${r}/`), t.startsWith(`/`) && (t = t.substring(1)));
  let i = t.indexOf(`?`);
  if (i !== -1) {
    let e = t.substring(0, i),
      a = t.substring(i + 1);
    ((r += e), a && (n.search = n.search ? `${n.search}&${a}` : a));
  } else r += t;
  return ((n.pathname = r), n.toString());
}
function Fc(e, t, n) {
  let r = new Map(),
    i = new Set();
  if (e.queryParameters?.length)
    for (let a of e.queryParameters) {
      a.mapper.type.name === `Sequence` &&
        a.mapper.serializedName &&
        i.add(a.mapper.serializedName);
      let o = Qs(t, a, n);
      if (o != null || a.mapper.required) {
        o = e.serializer.serialize(a.mapper, o, gc(a));
        let t = a.collectionFormat ? Rc[a.collectionFormat] : ``;
        if (
          (Array.isArray(o) && (o = o.map((e) => e ?? ``)),
          a.collectionFormat === `Multi` && o.length === 0)
        )
          continue;
        (Array.isArray(o) &&
          (a.collectionFormat === `SSV` || a.collectionFormat === `TSV`) &&
          (o = o.join(t)),
          a.skipEncoding ||
            (o = Array.isArray(o)
              ? o.map((e) => encodeURIComponent(e))
              : encodeURIComponent(o)),
          Array.isArray(o) &&
            (a.collectionFormat === `CSV` || a.collectionFormat === `Pipes`) &&
            (o = o.join(t)),
          r.set(a.mapper.serializedName || gc(a), o));
      }
    }
  return { queryParams: r, sequenceParams: i };
}
function Ic(e) {
  let t = new Map();
  if (!e || e[0] !== `?`) return t;
  e = e.slice(1);
  let n = e.split(`&`);
  for (let e of n) {
    let [n, r] = e.split(`=`, 2),
      i = t.get(n);
    i ? (Array.isArray(i) ? i.push(r) : t.set(n, [i, r])) : t.set(n, r);
  }
  return t;
}
function Lc(e, t, n, r = !1) {
  if (t.size === 0) return e;
  let i = new URL(e),
    a = Ic(i.search);
  for (let [e, i] of t) {
    let t = a.get(e);
    if (Array.isArray(t)) {
      if (Array.isArray(i)) {
        t.push(...i);
        let n = new Set(t);
        a.set(e, Array.from(n));
      } else t.push(i);
    } else
      t
        ? (Array.isArray(i) ? i.unshift(t) : n.has(e) && a.set(e, [t, i]),
          r || a.set(e, i))
        : a.set(e, i);
  }
  let o = [];
  for (let [e, t] of a)
    if (typeof t == `string`) o.push(`${e}=${t}`);
    else if (Array.isArray(t)) for (let n of t) o.push(`${e}=${n}`);
    else o.push(`${e}=${t}`);
  return ((i.search = o.length ? `?${o.join(`&`)}` : ``), i.toString());
}
var Rc;
function zc() {
  return (zc = e(() => {
    (rc(),
      _c(),
      (Rc = { CSV: `,`, SSV: ` `, Multi: `Multi`, TSV: `	`, Pipes: `|` }));
  }))();
}
var Bc;
function Vc() {
  return (Vc = e(() => {
    (na(), (Bc = ea(`core-client`)));
  }))();
}
function Hc(e) {
  let t = Uc(e),
    n =
      e.credential && t
        ? { credentialScopes: t, credential: e.credential }
        : void 0;
  return Tc({ ...e, credentialOptions: n });
}
function Uc(e) {
  if (e.credentialScopes) return e.credentialScopes;
  if (e.endpoint) return `${e.endpoint}/.default`;
  if (e.baseUri) return `${e.baseUri}/.default`;
  if (e.credential && !e.credentialScopes)
    throw Error(
      `When using credentials, the ServiceClientOptions must contain either a endpoint or a credentialScopes. Unable to create a bearerTokenAuthenticationPolicy`,
    );
}
var Wc;
function Gc() {
  return (Gc = e(() => {
    (Go(),
      Ec(),
      ys(),
      kc(),
      rc(),
      zc(),
      _c(),
      Vc(),
      (Wc = class {
        _endpoint;
        _requestContentType;
        _allowInsecureConnection;
        _httpClient;
        pipeline;
        constructor(e = {}) {
          if (
            ((this._requestContentType = e.requestContentType),
            (this._endpoint = e.endpoint ?? e.baseUri),
            e.baseUri &&
              Bc.warning(
                `The baseUri option for SDK Clients has been deprecated, please use endpoint instead.`,
              ),
            (this._allowInsecureConnection = e.allowInsecureConnection),
            (this._httpClient = e.httpClient || Dc()),
            (this.pipeline = e.pipeline || Hc(e)),
            e.additionalPolicies?.length)
          )
            for (let { policy: t, position: n } of e.additionalPolicies) {
              let e = n === `perRetry` ? `Sign` : void 0;
              this.pipeline.addPolicy(t, { afterPhase: e });
            }
        }
        async sendRequest(e) {
          return this.pipeline.sendRequest(this._httpClient, e);
        }
        async sendOperationRequest(e, t) {
          let n = t.baseUrl || this._endpoint;
          if (!n)
            throw Error(
              `If operationSpec.baseUrl is not specified, then the ServiceClient must have a endpoint string property that contains the base URL to use.`,
            );
          let r = Wo({ url: Ac(n, t, e, this) });
          r.method = t.httpMethod;
          let i = tc(r);
          ((i.operationSpec = t), (i.operationArguments = e));
          let a = t.contentType || this._requestContentType;
          a && t.requestBody && r.headers.set(`Content-Type`, a);
          let o = e.options;
          if (o) {
            let e = o.requestOptions;
            (e &&
              (e.timeout && (r.timeout = e.timeout),
              e.onUploadProgress && (r.onUploadProgress = e.onUploadProgress),
              e.onDownloadProgress &&
                (r.onDownloadProgress = e.onDownloadProgress),
              e.shouldDeserialize !== void 0 &&
                (i.shouldDeserialize = e.shouldDeserialize),
              e.allowInsecureConnection && (r.allowInsecureConnection = !0)),
              o.abortSignal && (r.abortSignal = o.abortSignal),
              o.tracingOptions && (r.tracingOptions = o.tracingOptions));
          }
          (this._allowInsecureConnection && (r.allowInsecureConnection = !0),
            r.streamResponseStatusCodes === void 0 &&
              (r.streamResponseStatusCodes = hc(t)));
          try {
            let e = await this.sendRequest(r),
              n = gs(e, t.responses[e.status]);
            return (o?.onResponse && o.onResponse(e, n), n);
          } catch (e) {
            if (typeof e == `object` && e?.response) {
              let n = e.response,
                r = gs(n, t.responses[e.statusCode] || t.responses.default);
              ((e.details = r), o?.onResponse && o.onResponse(n, r, e));
            }
            throw e;
          }
        }
      }));
  }))();
}
function Kc(e) {
  return /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/.test(
    e,
  );
}
function qc(e) {
  let t = new URL(e.authorization_uri).pathname.split(`/`)[1];
  if (t && Kc(t)) return t;
}
function Jc(e, t) {
  if (!t.resource_id) return e.scopes;
  let n = new URL(t.resource_id);
  n.pathname = Qc.DefaultScope;
  let r = n.toString();
  return (
    r === `https://disk.azure.com/.default` &&
      (r = `https://disk.azure.com//.default`),
    [r]
  );
}
function Yc(e) {
  let t = e.headers.get(`WWW-Authenticate`);
  if (e.status === 401 && t) return t;
}
function Xc(e) {
  return `${e.slice(7).trim()} `
    .split(` `)
    .filter((e) => e)
    .map((e) => (([e, t]) => ({ [e]: t }))(e.trim().split(`=`)))
    .reduce((e, t) => ({ ...e, ...t }), {});
}
function Zc(e) {
  return {
    abortSignal: e.abortSignal,
    requestOptions: { timeout: e.timeout },
    tracingOptions: e.tracingOptions,
  };
}
var Qc, $c;
function el() {
  return (el = e(() => {
    ((Qc = {
      DefaultScope: `/.default`,
      HeaderConstants: { AUTHORIZATION: `authorization` },
    }),
      ($c = async (e) => {
        let t = Zc(e.request),
          n = Yc(e.response);
        if (n) {
          let r = Xc(n),
            i = Jc(e, r),
            a = qc(r);
          if (!a) return !1;
          let o = await e.getAccessToken(i, { ...t, tenantId: a });
          return o
            ? (e.request.headers.set(
                Qc.HeaderConstants.AUTHORIZATION,
                `${o.tokenType ?? `Bearer`} ${o.token}`,
              ),
              !0)
            : !1;
        }
        return !1;
      }));
  }))();
}
function tl(e, t = {}) {
  let n = e[al],
    r = Ho(e.headers.toJson({ preserveCase: !0 }));
  if (n) return ((n.headers = r), n);
  {
    let n = Wo({
      url: e.url,
      method: e.method,
      headers: r,
      withCredentials: e.withCredentials,
      timeout: e.timeout,
      requestId: e.requestId,
      abortSignal: e.abortSignal,
      body: e.body,
      formData: e.formData,
      disableKeepAlive: !!e.keepAlive,
      onDownloadProgress: e.onDownloadProgress,
      onUploadProgress: e.onUploadProgress,
      proxySettings: e.proxySettings,
      streamResponseStatusCodes: e.streamResponseStatusCodes,
      agent: e.agent,
      requestOverrides: e.requestOverrides,
    });
    return (t.originalRequest && (n[ol] = t.originalRequest), n);
  }
}
function nl(e, t) {
  let n = t?.originalRequest ?? e,
    r = {
      url: e.url,
      method: e.method,
      headers: rl(e.headers),
      withCredentials: e.withCredentials,
      timeout: e.timeout,
      requestId: e.headers.get(`x-ms-client-request-id`) || e.requestId,
      abortSignal: e.abortSignal,
      body: e.body,
      formData: e.formData,
      keepAlive: !!e.disableKeepAlive,
      onDownloadProgress: e.onDownloadProgress,
      onUploadProgress: e.onUploadProgress,
      proxySettings: e.proxySettings,
      streamResponseStatusCodes: e.streamResponseStatusCodes,
      agent: e.agent,
      requestOverrides: e.requestOverrides,
      clone() {
        throw Error(`Cannot clone a non-proxied WebResourceLike`);
      },
      prepare() {
        throw Error(
          `WebResourceLike.prepare() is not supported by @azure/core-http-compat`,
        );
      },
      validateRequestProperties() {},
    };
  return t?.createProxy
    ? new Proxy(r, {
        get(t, i, a) {
          return i === al
            ? e
            : i === `clone`
              ? () =>
                  nl(tl(r, { originalRequest: n }), {
                    createProxy: !0,
                    originalRequest: n,
                  })
              : Reflect.get(t, i, a);
        },
        set(t, n, r, i) {
          return (
            n === `keepAlive` && (e.disableKeepAlive = !r),
            typeof n == `string` &&
              [
                `url`,
                `method`,
                `withCredentials`,
                `timeout`,
                `requestId`,
                `abortSignal`,
                `body`,
                `formData`,
                `onDownloadProgress`,
                `onUploadProgress`,
                `proxySettings`,
                `streamResponseStatusCodes`,
                `agent`,
                `requestOverrides`,
              ].includes(n) &&
              (e[n] = r),
            Reflect.set(t, n, r, i)
          );
        },
      })
    : r;
}
function rl(e) {
  return new sl(e.toJSON({ preserveCase: !0 }));
}
function il(e) {
  return e.toLowerCase();
}
var al, ol, sl;
function cl() {
  return (cl = e(() => {
    (Uo(),
      Go(),
      (al = Symbol(`Original PipelineRequest`)),
      (ol = Symbol.for(`@azure/core-client original request`)),
      (sl = class e {
        _headersMap;
        constructor(e) {
          if (((this._headersMap = {}), e)) for (let t in e) this.set(t, e[t]);
        }
        set(e, t) {
          this._headersMap[il(e)] = { name: e, value: t.toString() };
        }
        get(e) {
          let t = this._headersMap[il(e)];
          return t ? t.value : void 0;
        }
        contains(e) {
          return !!this._headersMap[il(e)];
        }
        remove(e) {
          let t = this.contains(e);
          return (delete this._headersMap[il(e)], t);
        }
        rawHeaders() {
          return this.toJson({ preserveCase: !0 });
        }
        headersArray() {
          let e = [];
          for (let t in this._headersMap) e.push(this._headersMap[t]);
          return e;
        }
        headerNames() {
          let e = [],
            t = this.headersArray();
          for (let n = 0; n < t.length; ++n) e.push(t[n].name);
          return e;
        }
        headerValues() {
          let e = [],
            t = this.headersArray();
          for (let n = 0; n < t.length; ++n) e.push(t[n].value);
          return e;
        }
        toJson(e = {}) {
          let t = {};
          if (e.preserveCase)
            for (let e in this._headersMap) {
              let n = this._headersMap[e];
              t[n.name] = n.value;
            }
          else
            for (let e in this._headersMap) {
              let n = this._headersMap[e];
              t[il(n.name)] = n.value;
            }
          return t;
        }
        toString() {
          return JSON.stringify(this.toJson({ preserveCase: !0 }));
        }
        clone() {
          let t = {};
          for (let e in this._headersMap) {
            let n = this._headersMap[e];
            t[n.name] = n.value;
          }
          return new e(t);
        }
      }));
  }))();
}
function ll(e, t) {
  let n = nl(e.request),
    r = rl(e.headers);
  return t?.createProxy
    ? new Proxy(e, {
        get(t, i, a) {
          return i === `headers`
            ? r
            : i === `request`
              ? n
              : i === dl
                ? e
                : Reflect.get(t, i, a);
        },
        set(e, t, i, a) {
          return (
            t === `headers` ? (r = i) : t === `request` && (n = i),
            Reflect.set(e, t, i, a)
          );
        },
      })
    : { ...e, request: n, headers: r };
}
function ul(e) {
  let t = e[dl],
    n = Ho(e.headers.toJson({ preserveCase: !0 }));
  return t
    ? ((t.headers = n), t)
    : { ...e, headers: n, request: tl(e.request) };
}
var dl;
function fl() {
  return (fl = e(() => {
    (Uo(), cl(), (dl = Symbol(`Original FullOperationResponse`)));
  }))();
}
var pl;
function ml() {
  return (ml = e(() => {
    (ls(),
      la(),
      Gc(),
      fl(),
      (pl = class extends Wc {
        constructor(e) {
          (super(e),
            e.keepAliveOptions?.enable === !1 &&
              !ss(this.pipeline) &&
              this.pipeline.addPolicy(os()),
            e.redirectOptions?.handleRedirects === !1 &&
              this.pipeline.removePolicy({ name: ca }));
        }
        async sendOperationRequest(e, t) {
          let n = e?.options?.onResponse,
            r;
          function i(e, t, i) {
            ((r = e), n && n(e, t, i));
          }
          e.options = { ...e.options, onResponse: i };
          let a = await super.sendOperationRequest(e, t);
          return (
            r && Object.defineProperty(a, "_response", { value: ll(r) }),
            a
          );
        }
      }));
  }))();
}
function hl(e) {
  let t = e.slice().reverse();
  return {
    name: vl,
    async sendRequest(e, n) {
      let r = {
        async sendRequest(e) {
          return ll(await n(tl(e)), { createProxy: !0 });
        },
      };
      for (let e of t) r = e.create(r, _l);
      let i = nl(e, { createProxy: !0 });
      return ul(await r.sendRequest(i));
    },
  };
}
var gl, _l, vl;
function yl() {
  return (yl = e(() => {
    (cl(),
      fl(),
      (function (e) {
        ((e[(e.ERROR = 1)] = `ERROR`),
          (e[(e.INFO = 3)] = `INFO`),
          (e[(e.OFF = 0)] = `OFF`),
          (e[(e.WARNING = 2)] = `WARNING`));
      })((gl ||= {})),
      (_l = {
        log(e, t) {},
        shouldLog(e) {
          return !1;
        },
      }),
      (vl = `RequestPolicyFactoryPolicy`));
  }))();
}
function bl(e) {
  return {
    sendRequest: async (t) =>
      ul(await e.sendRequest(nl(t, { createProxy: !0 }))),
  };
}
function xl() {
  return (xl = e(() => {
    (fl(), cl());
  }))();
}
function Sl(e, t = {}) {
  try {
    let n = {
        rootName: t.rootName ?? ``,
        includeRoot: t.includeRoot ?? !1,
        xmlCharKey: t.xmlCharKey ?? `_`,
        cdataPropName: t.cdataPropName ?? `__cdata`,
        stopNodes: t.stopNodes ?? [],
      },
      r = Nl.parseFromString(jl?.createHTML(e) ?? e, `application/xml`);
    wl(r);
    let i;
    return (
      (i = n.includeRoot ? Dl(r, n) : Dl(r.childNodes[0], n)),
      Promise.resolve(i)
    );
  } catch (e) {
    return Promise.reject(e);
  }
}
function Cl() {
  if (Pl === void 0)
    try {
      let e = jl?.createHTML(`INVALID`) ?? `INVALID`;
      Pl =
        Nl.parseFromString(e, `text/xml`).getElementsByTagName(`parsererror`)[0]
          .namespaceURI ?? ``;
    } catch {
      Pl = ``;
    }
  return Pl;
}
function wl(e) {
  let t = e.getElementsByTagName(`parsererror`);
  if (t.length > 0 && Cl()) {
    for (let e = 0; e < t.length; e++)
      if (t[e].namespaceURI === Pl) throw Error(t[e].innerHTML);
  }
}
function Tl(e) {
  return !!e.attributes;
}
function El(e) {
  return Tl(e) && e.hasAttributes() ? e : void 0;
}
function Dl(e, t) {
  let n = {},
    r = e.childNodes.length,
    i = e.childNodes[0],
    a =
      (i && r === 1 && i.nodeType === Node.TEXT_NODE && i.nodeValue) || void 0,
    o = El(e);
  if (o) {
    n.$ = {};
    for (let e = 0; e < o.attributes.length; e++) {
      let t = o.attributes[e];
      n.$[t.nodeName] = t.nodeValue;
    }
    a && (n[t.xmlCharKey] = a);
  } else r === 0 ? (n = ``) : a && (n = a);
  if (!a)
    for (let i = 0; i < r; i++) {
      let r = e.childNodes[i];
      if (r?.nodeType === Node.CDATA_SECTION_NODE) n = r.textContent;
      else if (r?.firstChild?.nodeType === Node.CDATA_SECTION_NODE)
        n[r.nodeName] = r.textContent;
      else if (r.nodeType !== Node.TEXT_NODE) {
        let e = Dl(r, t);
        n[r.nodeName]
          ? Array.isArray(n[r.nodeName])
            ? n[r.nodeName].push(e)
            : (n[r.nodeName] = [n[r.nodeName], e])
          : (n[r.nodeName] = e);
      }
    }
  return n;
}
function Ol(e, t = {}) {
  let n = {
      rootName: t.rootName ?? `root`,
      includeRoot: t.includeRoot ?? !1,
      xmlCharKey: t.xmlCharKey ?? `_`,
      cdataPropName: t.cdataPropName ?? `__cdata`,
      stopNodes: t.stopNodes ?? [],
    },
    r = Al(e, n.rootName, n)[0];
  return (
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    Fl.serializeToString(r).replace(/ xmlns=""/g, ``)
  );
}
function kl(e) {
  let t = [];
  for (let n of Object.keys(e)) {
    let r = Ml.createAttribute(n);
    ((r.value = e[n].toString()), t.push(r));
  }
  return t;
}
function Al(e, t, n) {
  if (
    e == null ||
    typeof e == `string` ||
    typeof e == `number` ||
    typeof e == `boolean`
  ) {
    let n = Ml.createElement(t);
    return ((n.textContent = e == null ? `` : e.toString()), [n]);
  }
  if (Array.isArray(e)) {
    let r = [];
    for (let i of e) for (let e of Al(i, t, n)) r.push(e);
    return r;
  }
  if (typeof e == `object`) {
    let r;
    r = e.$?.xmlns ? Ml.createElementNS(e.$.xmlns, t) : Ml.createElement(t);
    for (let t of Object.keys(e))
      if (t === `$`) for (let n of kl(e[t])) r.attributes.setNamedItem(n);
      else if (t === n.xmlCharKey) r.textContent = e[t].toString();
      else if (t === n.cdataPropName) {
        let n = Ml.createCDATASection(e[t].toString());
        r.appendChild(n);
      } else for (let i of Al(e[t], t, n)) r.appendChild(i);
    return [r];
  }
  throw Error(`Illegal value passed to buildObject: ${e}`);
}
var jl, Ml, Nl, Pl, Fl;
function Il() {
  return (Il = e(() => {
    if (!document || !DOMParser || !Node || !XMLSerializer)
      throw Error(
        `This library depends on the following DOM objects: ["document", "DOMParser", "Node", "XMLSerializer"] to parse XML, but some of these are undefined. You may provide a polyfill to make these globally available in order to support your environment. For more information, please refer to https://aka.ms/azsdk/js/web-workers. `,
      );
    try {
      self.trustedTypes !== void 0 &&
        (jl = self.trustedTypes.createPolicy(`@azure/core-xml#xml.browser`, {
          createHTML: (e) => e,
        }));
    } catch {
      console.warn(
        `Could not create trusted types policy "@azure/core-xml#xml.browser"`,
      );
    }
    ((Ml = document.implementation.createDocument(null, null, null)),
      (Nl = new DOMParser()),
      (Fl = new XMLSerializer()));
  }))();
}
var Ll;
function Rl() {
  return (Rl = e(() => {
    (na(), (Ll = ea(`storage-blob`)));
  }))();
}
var zl;
function Bl() {
  return (Bl = e(() => {
    zl = class {};
  }))();
}
function Vl() {
  return ((Hl ||= Bo()), Hl);
}
var Hl;
function Ul() {
  return (Ul = e(() => {
    Vo();
  }))();
}
var Wl;
function Gl() {
  return (Gl = e(() => {
    Wl = class {
      _nextPolicy;
      _options;
      constructor(e, t) {
        ((this._nextPolicy = e), (this._options = t));
      }
      shouldLog(e) {
        return this._options.shouldLog(e);
      }
      log(e, t) {
        this._options.log(e, t);
      }
    };
  }))();
}
var Kl, ql;
function Jl() {
  return (Jl = e(() => {
    ((Kl = {
      Parameters: {
        FORCE_BROWSER_NO_CACHE: `_`,
        SIGNATURE: `sig`,
        SNAPSHOT: `snapshot`,
        VERSIONID: `versionid`,
        TIMEOUT: `timeout`,
      },
    }),
      (ql = {
        AUTHORIZATION: `Authorization`,
        AUTHORIZATION_SCHEME: `Bearer`,
        CONTENT_ENCODING: `Content-Encoding`,
        CONTENT_ID: `Content-ID`,
        CONTENT_LANGUAGE: `Content-Language`,
        CONTENT_LENGTH: `Content-Length`,
        CONTENT_MD5: `Content-Md5`,
        CONTENT_TRANSFER_ENCODING: `Content-Transfer-Encoding`,
        CONTENT_TYPE: `Content-Type`,
        COOKIE: `Cookie`,
        DATE: `date`,
        IF_MATCH: `if-match`,
        IF_MODIFIED_SINCE: `if-modified-since`,
        IF_NONE_MATCH: `if-none-match`,
        IF_UNMODIFIED_SINCE: `if-unmodified-since`,
        PREFIX_FOR_STORAGE: `x-ms-`,
        RANGE: `Range`,
        USER_AGENT: `User-Agent`,
        X_MS_CLIENT_REQUEST_ID: `x-ms-client-request-id`,
        X_MS_COPY_SOURCE: `x-ms-copy-source`,
        X_MS_DATE: `x-ms-date`,
        X_MS_ERROR_CODE: `x-ms-error-code`,
        X_MS_VERSION: `x-ms-version`,
        X_MS_CopySourceErrorCode: `x-ms-copy-source-error-code`,
      }));
  }))();
}
function Yl(e, t, n) {
  let r = new URL(e),
    i = encodeURIComponent(t),
    a = n ? encodeURIComponent(n) : void 0,
    o = r.search === `` ? `?` : r.search,
    s = [];
  for (let e of o.slice(1).split(`&`))
    if (e) {
      let [t] = e.split(`=`, 2);
      t !== i && s.push(e);
    }
  return (
    a && s.push(`${i}=${a}`),
    (r.search = s.length ? `?${s.join(`&`)}` : ``),
    r.toString()
  );
}
function Xl(e, t) {
  let n = new URL(e);
  return ((n.hostname = t), n.toString());
}
async function Zl(e, t, n) {
  return new Promise((r, i) => {
    let a,
      o = () => {
        (a !== void 0 && clearTimeout(a), i(n));
      };
    ((a = setTimeout(() => {
      (t !== void 0 && t.removeEventListener(`abort`, o), r());
    }, e)),
      t !== void 0 && t.addEventListener(`abort`, o));
  });
}
var Ql;
function $l() {
  return ($l = e(() => {
    (Gl(),
      Ba(),
      Jl(),
      (Ql = class extends Wl {
        constructor(e, t) {
          super(e, t);
        }
        async sendRequest(e) {
          return za
            ? this._nextPolicy.sendRequest(e)
            : ((e.method.toUpperCase() === `GET` ||
                e.method.toUpperCase() === `HEAD`) &&
                (e.url = Yl(
                  e.url,
                  Kl.Parameters.FORCE_BROWSER_NO_CACHE,
                  new Date().getTime().toString(),
                )),
              e.headers.remove(ql.COOKIE),
              e.headers.remove(ql.CONTENT_LENGTH),
              this._nextPolicy.sendRequest(e));
        }
      }));
  }))();
}
var eu;
function tu() {
  return (tu = e(() => {
    ($l(),
      (eu = class {
        create(e, t) {
          return new Ql(e, t);
        }
      }));
  }))();
}
var nu;
function ru() {
  return (ru = e(() => {
    (Gl(),
      (nu = class extends Wl {
        sendRequest(e) {
          return this._nextPolicy.sendRequest(this.signRequest(e));
        }
        signRequest(e) {
          return e;
        }
      }));
  }))();
}
var iu;
function au() {
  return (au = e(() => {
    (ru(),
      (iu = class extends nu {
        constructor(e, t) {
          super(e, t);
        }
      }));
  }))();
}
var ou;
function su() {
  return (su = e(() => {
    ou = class {
      create(e, t) {
        throw Error(`Method should be implemented in children classes.`);
      }
    };
  }))();
}
var cu;
function lu() {
  return (lu = e(() => {
    (au(),
      su(),
      (cu = class extends ou {
        create(e, t) {
          return new iu(e, t);
        }
      }));
  }))();
}
var uu;
function du() {
  return (du = e(() => {
    uu = class {};
  }))();
}
var fu;
function pu() {
  return (pu = e(() => {
    (na(), (fu = ea(`storage-common`)));
  }))();
}
var mu;
function hu() {
  return (hu = e(() => {
    (function (e) {
      ((e[(e.EXPONENTIAL = 0)] = `EXPONENTIAL`), (e[(e.FIXED = 1)] = `FIXED`));
    })((mu ||= {}));
  }))();
}
var gu, _u, vu;
function yu() {
  return (yu = e(() => {
    (ka(),
      Gl(),
      Jl(),
      pu(),
      hu(),
      (gu = {
        maxRetryDelayInMs: 12e4,
        maxTries: 4,
        retryDelayInMs: 4e3,
        retryPolicyType: mu.EXPONENTIAL,
        secondaryHost: ``,
        tryTimeoutInMs: void 0,
      }),
      (_u = new Oa(`The operation was aborted.`)),
      (vu = class extends Wl {
        retryOptions;
        constructor(e, t, n = gu) {
          (super(e, t),
            (this.retryOptions = {
              retryPolicyType: n.retryPolicyType
                ? n.retryPolicyType
                : gu.retryPolicyType,
              maxTries:
                n.maxTries && n.maxTries >= 1
                  ? Math.floor(n.maxTries)
                  : gu.maxTries,
              tryTimeoutInMs:
                n.tryTimeoutInMs && n.tryTimeoutInMs >= 0
                  ? n.tryTimeoutInMs
                  : gu.tryTimeoutInMs,
              retryDelayInMs:
                n.retryDelayInMs && n.retryDelayInMs >= 0
                  ? Math.min(
                      n.retryDelayInMs,
                      n.maxRetryDelayInMs
                        ? n.maxRetryDelayInMs
                        : gu.maxRetryDelayInMs,
                    )
                  : gu.retryDelayInMs,
              maxRetryDelayInMs:
                n.maxRetryDelayInMs && n.maxRetryDelayInMs >= 0
                  ? n.maxRetryDelayInMs
                  : gu.maxRetryDelayInMs,
              secondaryHost: n.secondaryHost
                ? n.secondaryHost
                : gu.secondaryHost,
            }));
        }
        async sendRequest(e) {
          return this.attemptSendRequest(e, !1, 1);
        }
        async attemptSendRequest(e, t, n) {
          let r = e.clone(),
            i =
              t ||
              !this.retryOptions.secondaryHost ||
              (e.method !== `GET` &&
                e.method !== `HEAD` &&
                e.method !== `OPTIONS`) ||
              n % 2 == 1;
          (i || (r.url = Xl(r.url, this.retryOptions.secondaryHost)),
            this.retryOptions.tryTimeoutInMs &&
              (r.url = Yl(
                r.url,
                Kl.Parameters.TIMEOUT,
                Math.floor(this.retryOptions.tryTimeoutInMs / 1e3).toString(),
              )));
          let a;
          try {
            if (
              (fu.info(
                `RetryPolicy: =====> Try=${n} ${i ? `Primary` : `Secondary`}`,
              ),
              (a = await this._nextPolicy.sendRequest(r)),
              !this.shouldRetry(i, n, a))
            )
              return a;
            t ||= !i && a.status === 404;
          } catch (e) {
            if (
              (fu.error(
                `RetryPolicy: Caught error, message: ${e.message}, code: ${e.code}`,
              ),
              !this.shouldRetry(i, n, a, e))
            )
              throw e;
          }
          return (
            await this.delay(i, n, e.abortSignal),
            this.attemptSendRequest(e, t, ++n)
          );
        }
        shouldRetry(e, t, n, r) {
          if (t >= this.retryOptions.maxTries)
            return (
              fu.info(
                `RetryPolicy: Attempt(s) ${t} >= maxTries ${this.retryOptions.maxTries}, no further try.`,
              ),
              !1
            );
          let i = [
            `ETIMEDOUT`,
            `ESOCKETTIMEDOUT`,
            `ECONNREFUSED`,
            `ECONNRESET`,
            `ENOENT`,
            `ENOTFOUND`,
            `TIMEOUT`,
            `EPIPE`,
            `REQUEST_SEND_ERROR`,
          ];
          if (r) {
            for (let e of i)
              if (
                r.name.toUpperCase().includes(e) ||
                r.message.toUpperCase().includes(e) ||
                (r.code && r.code.toString().toUpperCase() === e)
              )
                return (
                  fu.info(`RetryPolicy: Network error ${e} found, will retry.`),
                  !0
                );
          }
          if (n || r) {
            let t = n ? n.status : r ? r.statusCode : 0;
            if (!e && t === 404)
              return (
                fu.info(`RetryPolicy: Secondary access with 404, will retry.`),
                !0
              );
            if (t === 503 || t === 500)
              return (
                fu.info(`RetryPolicy: Will retry for status code ${t}.`),
                !0
              );
          }
          if (n && n?.status >= 400) {
            let e = n.headers.get(ql.X_MS_CopySourceErrorCode);
            if (e !== void 0)
              switch (e) {
                case `InternalError`:
                case `OperationTimedOut`:
                case `ServerBusy`:
                  return !0;
              }
          }
          return r?.code === `PARSE_ERROR` &&
            r?.message.startsWith(`Error "Error: Unclosed root tag`)
            ? (fu.info(
                `RetryPolicy: Incomplete XML response likely due to service timeout, will retry.`,
              ),
              !0)
            : !1;
        }
        async delay(e, t, n) {
          let r = 0;
          if (e)
            switch (this.retryOptions.retryPolicyType) {
              case mu.EXPONENTIAL:
                r = Math.min(
                  (2 ** (t - 1) - 1) * this.retryOptions.retryDelayInMs,
                  this.retryOptions.maxRetryDelayInMs,
                );
                break;
              case mu.FIXED:
                r = this.retryOptions.retryDelayInMs;
            }
          else r = Math.random() * 1e3;
          return (fu.info(`RetryPolicy: Delay for ${r}ms`), Zl(r, n, _u));
        }
      }));
  }))();
}
var bu;
function xu() {
  return (xu = e(() => {
    (yu(),
      hu(),
      (bu = class {
        retryOptions;
        constructor(e) {
          this.retryOptions = e;
        }
        create(e, t) {
          return new vu(e, t, this.retryOptions);
        }
      }));
  }))();
}
function Su() {
  return {
    name: Cu,
    async sendRequest(e, t) {
      return za
        ? t(e)
        : ((e.method === `GET` || e.method === `HEAD`) &&
            (e.url = Yl(
              e.url,
              Kl.Parameters.FORCE_BROWSER_NO_CACHE,
              new Date().getTime().toString(),
            )),
          e.headers.delete(ql.COOKIE),
          e.headers.delete(ql.CONTENT_LENGTH),
          t(e));
    },
  };
}
var Cu;
function wu() {
  return (wu = e(() => {
    (Ba(), Jl(), (Cu = `storageBrowserPolicy`));
  }))();
}
function Tu() {
  return {
    name: Eu,
    async sendRequest(e, t) {
      return t(e);
    },
  };
}
var Eu;
function Du() {
  return (Du = e(() => {
    Eu = `StorageCorrectContentLengthPolicy`;
  }))();
}
function Ou(e = {}) {
  let t = e.retryPolicyType ?? Au.retryPolicyType,
    n = e.maxTries ?? Au.maxTries,
    r = e.retryDelayInMs ?? Au.retryDelayInMs,
    i = e.maxRetryDelayInMs ?? Au.maxRetryDelayInMs,
    a = e.secondaryHost ?? Au.secondaryHost,
    o = e.tryTimeoutInMs ?? Au.tryTimeoutInMs;
  function s({ isPrimaryRetry: e, attempt: t, response: r, error: i }) {
    if (t >= n)
      return (
        fu.info(
          `RetryPolicy: Attempt(s) ${t} >= maxTries ${n}, no further try.`,
        ),
        !1
      );
    if (i) {
      for (let e of ju)
        if (
          i.name.toUpperCase().includes(e) ||
          i.message.toUpperCase().includes(e) ||
          (i.code && i.code.toString().toUpperCase() === e)
        )
          return (
            fu.info(`RetryPolicy: Network error ${e} found, will retry.`),
            !0
          );
      if (
        i?.code === `PARSE_ERROR` &&
        i?.message.startsWith(`Error "Error: Unclosed root tag`)
      )
        return (
          fu.info(
            `RetryPolicy: Incomplete XML response likely due to service timeout, will retry.`,
          ),
          !0
        );
    }
    if (r || i) {
      let t = r?.status ?? i?.statusCode ?? 0;
      if (!e && t === 404)
        return (
          fu.info(`RetryPolicy: Secondary access with 404, will retry.`),
          !0
        );
      if (t === 503 || t === 500)
        return (fu.info(`RetryPolicy: Will retry for status code ${t}.`), !0);
    }
    if (r && r?.status >= 400) {
      let e = r.headers.get(ql.X_MS_CopySourceErrorCode);
      if (e !== void 0)
        switch (e) {
          case `InternalError`:
          case `OperationTimedOut`:
          case `ServerBusy`:
            return !0;
        }
    }
    return !1;
  }
  function c(e, n) {
    let a = 0;
    if (e)
      switch (t) {
        case mu.EXPONENTIAL:
          a = Math.min((2 ** (n - 1) - 1) * r, i);
          break;
        case mu.FIXED:
          a = r;
      }
    else a = Math.random() * 1e3;
    return (fu.info(`RetryPolicy: Delay for ${a}ms`), a);
  }
  return {
    name: ku,
    async sendRequest(e, t) {
      o &&
        (e.url = Yl(e.url, Kl.Parameters.TIMEOUT, String(Math.floor(o / 1e3))));
      let n = e.url,
        r = a ? Xl(e.url, a) : void 0,
        i = !1,
        l = 1,
        u = !0,
        d,
        f;
      for (; u; ) {
        let a =
          i ||
          !r ||
          ![`GET`, `HEAD`, `OPTIONS`].includes(e.method) ||
          l % 2 == 1;
        ((e.url = a ? n : r), (d = void 0), (f = void 0));
        try {
          (fu.info(
            `RetryPolicy: =====> Try=${l} ${a ? `Primary` : `Secondary`}`,
          ),
            (d = await t(e)),
            (i ||= !a && d.status === 404));
        } catch (e) {
          if (wo(e))
            (fu.error(
              `RetryPolicy: Caught error, message: ${e.message}, code: ${e.code}`,
            ),
              (f = e));
          else
            throw (fu.error(`RetryPolicy: Caught error, message: ${Fa(e)}`), e);
        }
        ((u = s({ isPrimaryRetry: a, attempt: l, response: d, error: f })),
          u && (await Zl(c(a, l), e.abortSignal, Mu)),
          l++);
      }
      if (d) return d;
      throw f ?? new To(`RetryPolicy failed without known error.`);
    },
  };
}
var ku, Au, ju, Mu;
function Nu() {
  return (Nu = e(() => {
    (ka(),
      Eo(),
      Ba(),
      xu(),
      Jl(),
      pu(),
      (ku = `storageRetryPolicy`),
      (Au = {
        maxRetryDelayInMs: 12e4,
        maxTries: 4,
        retryDelayInMs: 4e3,
        retryPolicyType: mu.EXPONENTIAL,
        secondaryHost: ``,
        tryTimeoutInMs: void 0,
      }),
      (ju = [
        `ETIMEDOUT`,
        `ESOCKETTIMEDOUT`,
        `ECONNREFUSED`,
        `ECONNRESET`,
        `ENOENT`,
        `ENOTFOUND`,
        `TIMEOUT`,
        `EPIPE`,
        `REQUEST_SEND_ERROR`,
      ]),
      (Mu = new Oa(`The operation was aborted.`)));
  }))();
}
function Pu(e) {
  return {
    name: Fu,
    async sendRequest(e, t) {
      return t(e);
    },
  };
}
var Fu;
function Iu() {
  return (Iu = e(() => {
    Fu = `storageSharedKeyCredentialPolicy`;
  }))();
}
function Lu() {
  return {
    name: Ru,
    async sendRequest(e, t) {
      try {
        return await t(e);
      } catch (e) {
        throw (
          typeof e == `object` &&
            e &&
            e.response &&
            e.response.parsedBody &&
            e.response.parsedBody.code === `InvalidHeaderValue` &&
            e.response.parsedBody.HeaderName === `x-ms-version` &&
            (e.message = `The provided service version is not enabled on this storage account. Please see https://learn.microsoft.com/rest/api/storageservices/versioning-for-the-azure-storage-services for additional information.
`),
          e
        );
      }
    },
  };
}
var Ru;
function zu() {
  return (zu = e(() => {
    Ru = `storageRequestFailureDetailsParserPolicy`;
  }))();
}
var Bu;
function Vu() {
  return (Vu = e(() => {
    Bu = class {};
  }))();
}
var Hu, Uu, Wu, Gu, Ku, qu, Ju, Yu, Xu, Zu, Qu, $u, ed, td;
function nd() {
  return (nd = e(() => {
    ((Hu = `12.30.0`),
      (Uu = `2026-02-06`),
      (Wu = 268435456),
      (Gu = 4194304e3),
      (Ku = 5e4),
      (qu = 8388608),
      (Ju = 4194304),
      (Yu = {
        Parameters: {
          FORCE_BROWSER_NO_CACHE: `_`,
          SIGNATURE: `sig`,
          SNAPSHOT: `snapshot`,
          VERSIONID: `versionid`,
          TIMEOUT: `timeout`,
        },
      }),
      (Xu = 1048576),
      4 * Xu,
      (Zu = `AES256`),
      (Qu = `DefaultEndpointsProtocol=http;AccountName=devstoreaccount1;AccountKey=Eby8vdM02xNOcqFlqUwJPLlmEtlCDXJ1OUzFT50uSRZ6IFsuFq2UVErCz4I6tq/K1SZFPTOtr/KBHBeksoGMGw==;BlobEndpoint=http://127.0.0.1:10000/devstoreaccount1;`),
      ($u =
        `Access-Control-Allow-Origin.Cache-Control.Content-Length.Content-Type.Date.Request-Id.traceparent.Transfer-Encoding.User-Agent.x-ms-client-request-id.x-ms-date.x-ms-error-code.x-ms-request-id.x-ms-return-client-request-id.x-ms-version.Accept-Ranges.Content-Disposition.Content-Encoding.Content-Language.Content-MD5.Content-Range.ETag.Last-Modified.Server.Vary.x-ms-content-crc64.x-ms-copy-action.x-ms-copy-completion-time.x-ms-copy-id.x-ms-copy-progress.x-ms-copy-status.x-ms-has-immutability-policy.x-ms-has-legal-hold.x-ms-lease-state.x-ms-lease-status.x-ms-range.x-ms-request-server-encrypted.x-ms-server-encrypted.x-ms-snapshot.x-ms-source-range.If-Match.If-Modified-Since.If-None-Match.If-Unmodified-Since.x-ms-access-tier.x-ms-access-tier-change-time.x-ms-access-tier-inferred.x-ms-account-kind.x-ms-archive-status.x-ms-blob-append-offset.x-ms-blob-cache-control.x-ms-blob-committed-block-count.x-ms-blob-condition-appendpos.x-ms-blob-condition-maxsize.x-ms-blob-content-disposition.x-ms-blob-content-encoding.x-ms-blob-content-language.x-ms-blob-content-length.x-ms-blob-content-md5.x-ms-blob-content-type.x-ms-blob-public-access.x-ms-blob-sequence-number.x-ms-blob-type.x-ms-copy-destination-snapshot.x-ms-creation-time.x-ms-default-encryption-scope.x-ms-delete-snapshots.x-ms-delete-type-permanent.x-ms-deny-encryption-scope-override.x-ms-encryption-algorithm.x-ms-if-sequence-number-eq.x-ms-if-sequence-number-le.x-ms-if-sequence-number-lt.x-ms-incremental-copy.x-ms-lease-action.x-ms-lease-break-period.x-ms-lease-duration.x-ms-lease-id.x-ms-lease-time.x-ms-page-write.x-ms-proposed-lease-id.x-ms-range-get-content-md5.x-ms-rehydrate-priority.x-ms-sequence-number-action.x-ms-sku-name.x-ms-source-content-md5.x-ms-source-if-match.x-ms-source-if-modified-since.x-ms-source-if-none-match.x-ms-source-if-unmodified-since.x-ms-tag-count.x-ms-encryption-key-sha256.x-ms-copy-source-error-code.x-ms-copy-source-status-code.x-ms-if-tags.x-ms-source-if-tags`.split(
          `.`,
        )),
      (ed =
        `comp.maxresults.rscc.rscd.rsce.rscl.rsct.se.si.sip.sp.spr.sr.srt.ss.st.sv.include.marker.prefix.copyid.restype.blockid.blocklisttype.delimiter.prevsnapshot.ske.skoid.sks.skt.sktid.skv.snapshot`.split(
          `.`,
        )),
      (td = [
        `10000`,
        `10001`,
        `10002`,
        `10003`,
        `10004`,
        `10100`,
        `10101`,
        `10102`,
        `10103`,
        `10104`,
        `11000`,
        `11001`,
        `11002`,
        `11003`,
        `11004`,
        `11100`,
        `11101`,
        `11102`,
        `11103`,
        `11104`,
      ]));
  }))();
}
function rd(e) {
  if (!e || typeof e != `object`) return !1;
  let t = e;
  return (
    Array.isArray(t.factories) &&
    typeof t.options == `object` &&
    typeof t.toServiceClientOptions == `function`
  );
}
function id(e, t = {}) {
  e ||= new cu();
  let n = new gd([], t);
  return ((n._credential = e), n);
}
function ad(e) {
  let t = [ld, cd, ud, dd, fd, pd, hd];
  if (e.factories.length) {
    let n = e.factories.filter((e) => !t.some((t) => t(e)));
    if (n.length) {
      let e = n.some((e) => md(e));
      return { wrappedPolicies: hl(n), afterRetry: e };
    }
  }
}
function od(e) {
  let { httpClient: t, ...n } = e.options,
    r = e._coreHttpClient;
  r || ((r = t ? bl(t) : Vl()), (e._coreHttpClient = r));
  let i = e._corePipeline;
  if (!i) {
    let t = `azsdk-js-azure-storage-blob/${Hu}`,
      r =
        n.userAgentOptions && n.userAgentOptions.userAgentPrefix
          ? `${n.userAgentOptions.userAgentPrefix} ${t}`
          : `${t}`;
    ((i = Tc({
      ...n,
      loggingOptions: {
        additionalAllowedHeaderNames: $u,
        additionalAllowedQueryParameters: ed,
        logger: Ll.info,
      },
      userAgentOptions: { userAgentPrefix: r },
      serializationOptions: {
        stringifyXML: Ol,
        serializerOptions: { xml: { xmlCharKey: `#` } },
      },
      deserializationOptions: {
        parseXML: Sl,
        serializerOptions: { xml: { xmlCharKey: `#` } },
      },
    })),
      i.removePolicy({ phase: `Retry` }),
      i.removePolicy({ name: Ya }),
      i.addPolicy(Tu()),
      i.addPolicy(Ou(n.retryOptions), { phase: `Retry` }),
      i.addPolicy(Lu()),
      i.addPolicy(Su()));
    let a = ad(e);
    a &&
      i.addPolicy(
        a.wrappedPolicies,
        a.afterRetry ? { afterPhase: `Retry` } : void 0,
      );
    let o = sd(e);
    (as(o)
      ? i.addPolicy(
          es({
            credential: o,
            scopes: n.audience ?? `https://storage.azure.com/.default`,
            challengeCallbacks: { authorizeRequestOnChallenge: $c },
          }),
          { phase: `Sign` },
        )
      : o instanceof uu &&
        i.addPolicy(
          Pu({ accountName: o.accountName, accountKey: o.accountKey }),
          { phase: `Sign` },
        ),
      (e._corePipeline = i));
  }
  return { ...n, allowInsecureConnection: !0, httpClient: r, pipeline: i };
}
function sd(e) {
  if (e._credential) return e._credential;
  let t = new cu();
  for (let n of e.factories)
    if (as(n.credential)) t = n.credential;
    else if (cd(n)) return n;
  return t;
}
function cd(e) {
  return e instanceof uu || e.constructor.name === `StorageSharedKeyCredential`;
}
function ld(e) {
  return e instanceof cu || e.constructor.name === `AnonymousCredential`;
}
function ud(e) {
  return as(e.credential);
}
function dd(e) {
  return (
    e instanceof eu || e.constructor.name === `StorageBrowserPolicyFactory`
  );
}
function fd(e) {
  return e instanceof bu || e.constructor.name === `StorageRetryPolicyFactory`;
}
function pd(e) {
  return e.constructor.name === `TelemetryPolicyFactory`;
}
function md(e) {
  return e.constructor.name === `InjectorPolicyFactory`;
}
function hd(e) {
  let t = [
      `GenerateClientRequestIdPolicy`,
      `TracingPolicy`,
      `LogPolicy`,
      `ProxyPolicy`,
      `DisableResponseDecompressionPolicy`,
      `KeepAlivePolicy`,
      `DeserializationPolicy`,
    ],
    n = e.create(
      {
        sendRequest: async (e) => ({
          request: e,
          headers: e.headers.clone(),
          status: 500,
        }),
      },
      {
        log(e, t) {},
        shouldLog(e) {
          return !1;
        },
      },
    ).constructor.name;
  return t.some((e) => n.startsWith(e));
}
var gd;
function _d() {
  return (_d = e(() => {
    (xl(),
      yl(),
      is(),
      Xa(),
      el(),
      Ec(),
      Il(),
      Rl(),
      xu(),
      lu(),
      du(),
      Ul(),
      zu(),
      wu(),
      Nu(),
      Iu(),
      tu(),
      Du(),
      nd(),
      (gd = class {
        factories;
        options;
        constructor(e, t = {}) {
          ((this.factories = e), (this.options = t));
        }
        toServiceClientOptions() {
          return {
            httpClient: this.options.httpClient,
            requestPolicyFactories: this.factories,
          };
        }
      }));
  }))();
}
var vd = t({
    AccessPolicy: () => Ld,
    AppendBlobAppendBlockExceptionHeaders: () => ym,
    AppendBlobAppendBlockFromUrlExceptionHeaders: () => xm,
    AppendBlobAppendBlockFromUrlHeaders: () => bm,
    AppendBlobAppendBlockHeaders: () => vm,
    AppendBlobCreateExceptionHeaders: () => _m,
    AppendBlobCreateHeaders: () => gm,
    AppendBlobSealExceptionHeaders: () => Cm,
    AppendBlobSealHeaders: () => Sm,
    ArrowConfiguration: () => rf,
    ArrowField: () => af,
    BlobAbortCopyFromURLExceptionHeaders: () => Vp,
    BlobAbortCopyFromURLHeaders: () => Bp,
    BlobAcquireLeaseExceptionHeaders: () => Tp,
    BlobAcquireLeaseHeaders: () => wp,
    BlobBreakLeaseExceptionHeaders: () => Np,
    BlobBreakLeaseHeaders: () => Mp,
    BlobChangeLeaseExceptionHeaders: () => jp,
    BlobChangeLeaseHeaders: () => Ap,
    BlobCopyFromURLExceptionHeaders: () => zp,
    BlobCopyFromURLHeaders: () => Rp,
    BlobCreateSnapshotExceptionHeaders: () => Fp,
    BlobCreateSnapshotHeaders: () => Pp,
    BlobDeleteExceptionHeaders: () => lp,
    BlobDeleteHeaders: () => cp,
    BlobDeleteImmutabilityPolicyExceptionHeaders: () => yp,
    BlobDeleteImmutabilityPolicyHeaders: () => vp,
    BlobDownloadExceptionHeaders: () => ap,
    BlobDownloadHeaders: () => ip,
    BlobFlatListSegment: () => zd,
    BlobGetAccountInfoExceptionHeaders: () => Gp,
    BlobGetAccountInfoHeaders: () => Wp,
    BlobGetPropertiesExceptionHeaders: () => sp,
    BlobGetPropertiesHeaders: () => op,
    BlobGetTagsExceptionHeaders: () => Yp,
    BlobGetTagsHeaders: () => Jp,
    BlobHierarchyListSegment: () => Wd,
    BlobItemInternal: () => Bd,
    BlobName: () => Vd,
    BlobPrefix: () => Gd,
    BlobPropertiesInternal: () => Hd,
    BlobQueryExceptionHeaders: () => qp,
    BlobQueryHeaders: () => Kp,
    BlobReleaseLeaseExceptionHeaders: () => Dp,
    BlobReleaseLeaseHeaders: () => Ep,
    BlobRenewLeaseExceptionHeaders: () => kp,
    BlobRenewLeaseHeaders: () => Op,
    BlobServiceProperties: () => yd,
    BlobServiceStatistics: () => Td,
    BlobSetExpiryExceptionHeaders: () => pp,
    BlobSetExpiryHeaders: () => fp,
    BlobSetHttpHeadersExceptionHeaders: () => hp,
    BlobSetHttpHeadersHeaders: () => mp,
    BlobSetImmutabilityPolicyExceptionHeaders: () => _p,
    BlobSetImmutabilityPolicyHeaders: () => gp,
    BlobSetLegalHoldExceptionHeaders: () => xp,
    BlobSetLegalHoldHeaders: () => bp,
    BlobSetMetadataExceptionHeaders: () => Cp,
    BlobSetMetadataHeaders: () => Sp,
    BlobSetTagsExceptionHeaders: () => Zp,
    BlobSetTagsHeaders: () => Xp,
    BlobSetTierExceptionHeaders: () => Up,
    BlobSetTierHeaders: () => Hp,
    BlobStartCopyFromURLExceptionHeaders: () => Lp,
    BlobStartCopyFromURLHeaders: () => Ip,
    BlobTag: () => Fd,
    BlobTags: () => Pd,
    BlobUndeleteExceptionHeaders: () => dp,
    BlobUndeleteHeaders: () => up,
    Block: () => Jd,
    BlockBlobCommitBlockListExceptionHeaders: () => Nm,
    BlockBlobCommitBlockListHeaders: () => Mm,
    BlockBlobGetBlockListExceptionHeaders: () => Fm,
    BlockBlobGetBlockListHeaders: () => Pm,
    BlockBlobPutBlobFromUrlExceptionHeaders: () => Dm,
    BlockBlobPutBlobFromUrlHeaders: () => Em,
    BlockBlobStageBlockExceptionHeaders: () => km,
    BlockBlobStageBlockFromURLExceptionHeaders: () => jm,
    BlockBlobStageBlockFromURLHeaders: () => Am,
    BlockBlobStageBlockHeaders: () => Om,
    BlockBlobUploadExceptionHeaders: () => Tm,
    BlockBlobUploadHeaders: () => wm,
    BlockList: () => qd,
    BlockLookupList: () => Kd,
    ClearRange: () => Zd,
    ContainerAcquireLeaseExceptionHeaders: () => Uf,
    ContainerAcquireLeaseHeaders: () => Hf,
    ContainerBreakLeaseExceptionHeaders: () => Yf,
    ContainerBreakLeaseHeaders: () => Jf,
    ContainerChangeLeaseExceptionHeaders: () => Zf,
    ContainerChangeLeaseHeaders: () => Xf,
    ContainerCreateExceptionHeaders: () => Cf,
    ContainerCreateHeaders: () => Sf,
    ContainerDeleteExceptionHeaders: () => Df,
    ContainerDeleteHeaders: () => Ef,
    ContainerFilterBlobsExceptionHeaders: () => Vf,
    ContainerFilterBlobsHeaders: () => Bf,
    ContainerGetAccessPolicyExceptionHeaders: () => jf,
    ContainerGetAccessPolicyHeaders: () => Af,
    ContainerGetAccountInfoExceptionHeaders: () => rp,
    ContainerGetAccountInfoHeaders: () => np,
    ContainerGetPropertiesExceptionHeaders: () => Tf,
    ContainerGetPropertiesHeaders: () => wf,
    ContainerItem: () => Od,
    ContainerListBlobFlatSegmentExceptionHeaders: () => $f,
    ContainerListBlobFlatSegmentHeaders: () => Qf,
    ContainerListBlobHierarchySegmentExceptionHeaders: () => tp,
    ContainerListBlobHierarchySegmentHeaders: () => ep,
    ContainerProperties: () => kd,
    ContainerReleaseLeaseExceptionHeaders: () => Gf,
    ContainerReleaseLeaseHeaders: () => Wf,
    ContainerRenameExceptionHeaders: () => Lf,
    ContainerRenameHeaders: () => If,
    ContainerRenewLeaseExceptionHeaders: () => qf,
    ContainerRenewLeaseHeaders: () => Kf,
    ContainerRestoreExceptionHeaders: () => Ff,
    ContainerRestoreHeaders: () => Pf,
    ContainerSetAccessPolicyExceptionHeaders: () => Nf,
    ContainerSetAccessPolicyHeaders: () => Mf,
    ContainerSetMetadataExceptionHeaders: () => kf,
    ContainerSetMetadataHeaders: () => Of,
    ContainerSubmitBatchExceptionHeaders: () => zf,
    ContainerSubmitBatchHeaders: () => Rf,
    CorsRule: () => Cd,
    DelimitedTextConfiguration: () => tf,
    FilterBlobItem: () => Nd,
    FilterBlobSegment: () => Md,
    GeoReplication: () => Ed,
    JsonTextConfiguration: () => nf,
    KeyInfo: () => Ad,
    ListBlobsFlatSegmentResponse: () => Rd,
    ListBlobsHierarchySegmentResponse: () => Ud,
    ListContainersSegmentResponse: () => Dd,
    Logging: () => bd,
    Metrics: () => Sd,
    PageBlobClearPagesExceptionHeaders: () => rm,
    PageBlobClearPagesHeaders: () => nm,
    PageBlobCopyIncrementalExceptionHeaders: () => hm,
    PageBlobCopyIncrementalHeaders: () => mm,
    PageBlobCreateExceptionHeaders: () => $p,
    PageBlobCreateHeaders: () => Qp,
    PageBlobGetPageRangesDiffExceptionHeaders: () => lm,
    PageBlobGetPageRangesDiffHeaders: () => cm,
    PageBlobGetPageRangesExceptionHeaders: () => sm,
    PageBlobGetPageRangesHeaders: () => om,
    PageBlobResizeExceptionHeaders: () => dm,
    PageBlobResizeHeaders: () => um,
    PageBlobUpdateSequenceNumberExceptionHeaders: () => pm,
    PageBlobUpdateSequenceNumberHeaders: () => fm,
    PageBlobUploadPagesExceptionHeaders: () => tm,
    PageBlobUploadPagesFromURLExceptionHeaders: () => am,
    PageBlobUploadPagesFromURLHeaders: () => im,
    PageBlobUploadPagesHeaders: () => em,
    PageList: () => Yd,
    PageRange: () => Xd,
    QueryFormat: () => ef,
    QueryRequest: () => Qd,
    QuerySerialization: () => $d,
    RetentionPolicy: () => xd,
    ServiceFilterBlobsExceptionHeaders: () => xf,
    ServiceFilterBlobsHeaders: () => bf,
    ServiceGetAccountInfoExceptionHeaders: () => _f,
    ServiceGetAccountInfoHeaders: () => gf,
    ServiceGetPropertiesExceptionHeaders: () => lf,
    ServiceGetPropertiesHeaders: () => cf,
    ServiceGetStatisticsExceptionHeaders: () => df,
    ServiceGetStatisticsHeaders: () => uf,
    ServiceGetUserDelegationKeyExceptionHeaders: () => hf,
    ServiceGetUserDelegationKeyHeaders: () => mf,
    ServiceListContainersSegmentExceptionHeaders: () => pf,
    ServiceListContainersSegmentHeaders: () => ff,
    ServiceSetPropertiesExceptionHeaders: () => sf,
    ServiceSetPropertiesHeaders: () => of,
    ServiceSubmitBatchExceptionHeaders: () => yf,
    ServiceSubmitBatchHeaders: () => vf,
    SignedIdentifier: () => Id,
    StaticWebsite: () => wd,
    StorageError: () => W,
    UserDelegationKey: () => jd,
  }),
  yd,
  bd,
  xd,
  Sd,
  Cd,
  wd,
  W,
  Td,
  Ed,
  Dd,
  Od,
  kd,
  Ad,
  jd,
  Md,
  Nd,
  Pd,
  Fd,
  Id,
  Ld,
  Rd,
  zd,
  Bd,
  Vd,
  Hd,
  Ud,
  Wd,
  Gd,
  Kd,
  qd,
  Jd,
  Yd,
  Xd,
  Zd,
  Qd,
  $d,
  ef,
  tf,
  nf,
  rf,
  af,
  of,
  sf,
  cf,
  lf,
  uf,
  df,
  ff,
  pf,
  mf,
  hf,
  gf,
  _f,
  vf,
  yf,
  bf,
  xf,
  Sf,
  Cf,
  wf,
  Tf,
  Ef,
  Df,
  Of,
  kf,
  Af,
  jf,
  Mf,
  Nf,
  Pf,
  Ff,
  If,
  Lf,
  Rf,
  zf,
  Bf,
  Vf,
  Hf,
  Uf,
  Wf,
  Gf,
  Kf,
  qf,
  Jf,
  Yf,
  Xf,
  Zf,
  Qf,
  $f,
  ep,
  tp,
  np,
  rp,
  ip,
  ap,
  op,
  sp,
  cp,
  lp,
  up,
  dp,
  fp,
  pp,
  mp,
  hp,
  gp,
  _p,
  vp,
  yp,
  bp,
  xp,
  Sp,
  Cp,
  wp,
  Tp,
  Ep,
  Dp,
  Op,
  kp,
  Ap,
  jp,
  Mp,
  Np,
  Pp,
  Fp,
  Ip,
  Lp,
  Rp,
  zp,
  Bp,
  Vp,
  Hp,
  Up,
  Wp,
  Gp,
  Kp,
  qp,
  Jp,
  Yp,
  Xp,
  Zp,
  Qp,
  $p,
  em,
  tm,
  nm,
  rm,
  im,
  am,
  om,
  sm,
  cm,
  lm,
  um,
  dm,
  fm,
  pm,
  mm,
  hm,
  gm,
  _m,
  vm,
  ym,
  bm,
  xm,
  Sm,
  Cm,
  wm,
  Tm,
  Em,
  Dm,
  Om,
  km,
  Am,
  jm,
  Mm,
  Nm,
  Pm,
  Fm;
function Im() {
  return (Im = e(() => {
    ((yd = {
      serializedName: `BlobServiceProperties`,
      xmlName: `StorageServiceProperties`,
      type: {
        name: `Composite`,
        className: `BlobServiceProperties`,
        modelProperties: {
          blobAnalyticsLogging: {
            serializedName: `Logging`,
            xmlName: `Logging`,
            type: { name: `Composite`, className: `Logging` },
          },
          hourMetrics: {
            serializedName: `HourMetrics`,
            xmlName: `HourMetrics`,
            type: { name: `Composite`, className: `Metrics` },
          },
          minuteMetrics: {
            serializedName: `MinuteMetrics`,
            xmlName: `MinuteMetrics`,
            type: { name: `Composite`, className: `Metrics` },
          },
          cors: {
            serializedName: `Cors`,
            xmlName: `Cors`,
            xmlIsWrapped: !0,
            xmlElementName: `CorsRule`,
            type: {
              name: `Sequence`,
              element: { type: { name: `Composite`, className: `CorsRule` } },
            },
          },
          defaultServiceVersion: {
            serializedName: `DefaultServiceVersion`,
            xmlName: `DefaultServiceVersion`,
            type: { name: `String` },
          },
          deleteRetentionPolicy: {
            serializedName: `DeleteRetentionPolicy`,
            xmlName: `DeleteRetentionPolicy`,
            type: { name: `Composite`, className: `RetentionPolicy` },
          },
          staticWebsite: {
            serializedName: `StaticWebsite`,
            xmlName: `StaticWebsite`,
            type: { name: `Composite`, className: `StaticWebsite` },
          },
        },
      },
    }),
      (bd = {
        serializedName: `Logging`,
        type: {
          name: `Composite`,
          className: `Logging`,
          modelProperties: {
            version: {
              serializedName: `Version`,
              required: !0,
              xmlName: `Version`,
              type: { name: `String` },
            },
            deleteProperty: {
              serializedName: `Delete`,
              required: !0,
              xmlName: `Delete`,
              type: { name: `Boolean` },
            },
            read: {
              serializedName: `Read`,
              required: !0,
              xmlName: `Read`,
              type: { name: `Boolean` },
            },
            write: {
              serializedName: `Write`,
              required: !0,
              xmlName: `Write`,
              type: { name: `Boolean` },
            },
            retentionPolicy: {
              serializedName: `RetentionPolicy`,
              xmlName: `RetentionPolicy`,
              type: { name: `Composite`, className: `RetentionPolicy` },
            },
          },
        },
      }),
      (xd = {
        serializedName: `RetentionPolicy`,
        type: {
          name: `Composite`,
          className: `RetentionPolicy`,
          modelProperties: {
            enabled: {
              serializedName: `Enabled`,
              required: !0,
              xmlName: `Enabled`,
              type: { name: `Boolean` },
            },
            days: {
              constraints: { InclusiveMinimum: 1 },
              serializedName: `Days`,
              xmlName: `Days`,
              type: { name: `Number` },
            },
          },
        },
      }),
      (Sd = {
        serializedName: `Metrics`,
        type: {
          name: `Composite`,
          className: `Metrics`,
          modelProperties: {
            version: {
              serializedName: `Version`,
              xmlName: `Version`,
              type: { name: `String` },
            },
            enabled: {
              serializedName: `Enabled`,
              required: !0,
              xmlName: `Enabled`,
              type: { name: `Boolean` },
            },
            includeAPIs: {
              serializedName: `IncludeAPIs`,
              xmlName: `IncludeAPIs`,
              type: { name: `Boolean` },
            },
            retentionPolicy: {
              serializedName: `RetentionPolicy`,
              xmlName: `RetentionPolicy`,
              type: { name: `Composite`, className: `RetentionPolicy` },
            },
          },
        },
      }),
      (Cd = {
        serializedName: `CorsRule`,
        type: {
          name: `Composite`,
          className: `CorsRule`,
          modelProperties: {
            allowedOrigins: {
              serializedName: `AllowedOrigins`,
              required: !0,
              xmlName: `AllowedOrigins`,
              type: { name: `String` },
            },
            allowedMethods: {
              serializedName: `AllowedMethods`,
              required: !0,
              xmlName: `AllowedMethods`,
              type: { name: `String` },
            },
            allowedHeaders: {
              serializedName: `AllowedHeaders`,
              required: !0,
              xmlName: `AllowedHeaders`,
              type: { name: `String` },
            },
            exposedHeaders: {
              serializedName: `ExposedHeaders`,
              required: !0,
              xmlName: `ExposedHeaders`,
              type: { name: `String` },
            },
            maxAgeInSeconds: {
              constraints: { InclusiveMinimum: 0 },
              serializedName: `MaxAgeInSeconds`,
              required: !0,
              xmlName: `MaxAgeInSeconds`,
              type: { name: `Number` },
            },
          },
        },
      }),
      (wd = {
        serializedName: `StaticWebsite`,
        type: {
          name: `Composite`,
          className: `StaticWebsite`,
          modelProperties: {
            enabled: {
              serializedName: `Enabled`,
              required: !0,
              xmlName: `Enabled`,
              type: { name: `Boolean` },
            },
            indexDocument: {
              serializedName: `IndexDocument`,
              xmlName: `IndexDocument`,
              type: { name: `String` },
            },
            errorDocument404Path: {
              serializedName: `ErrorDocument404Path`,
              xmlName: `ErrorDocument404Path`,
              type: { name: `String` },
            },
            defaultIndexDocumentPath: {
              serializedName: `DefaultIndexDocumentPath`,
              xmlName: `DefaultIndexDocumentPath`,
              type: { name: `String` },
            },
          },
        },
      }),
      (W = {
        serializedName: `StorageError`,
        type: {
          name: `Composite`,
          className: `StorageError`,
          modelProperties: {
            message: {
              serializedName: `Message`,
              xmlName: `Message`,
              type: { name: `String` },
            },
            copySourceStatusCode: {
              serializedName: `CopySourceStatusCode`,
              xmlName: `CopySourceStatusCode`,
              type: { name: `Number` },
            },
            copySourceErrorCode: {
              serializedName: `CopySourceErrorCode`,
              xmlName: `CopySourceErrorCode`,
              type: { name: `String` },
            },
            copySourceErrorMessage: {
              serializedName: `CopySourceErrorMessage`,
              xmlName: `CopySourceErrorMessage`,
              type: { name: `String` },
            },
            code: {
              serializedName: `Code`,
              xmlName: `Code`,
              type: { name: `String` },
            },
            authenticationErrorDetail: {
              serializedName: `AuthenticationErrorDetail`,
              xmlName: `AuthenticationErrorDetail`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Td = {
        serializedName: `BlobServiceStatistics`,
        xmlName: `StorageServiceStats`,
        type: {
          name: `Composite`,
          className: `BlobServiceStatistics`,
          modelProperties: {
            geoReplication: {
              serializedName: `GeoReplication`,
              xmlName: `GeoReplication`,
              type: { name: `Composite`, className: `GeoReplication` },
            },
          },
        },
      }),
      (Ed = {
        serializedName: `GeoReplication`,
        type: {
          name: `Composite`,
          className: `GeoReplication`,
          modelProperties: {
            status: {
              serializedName: `Status`,
              required: !0,
              xmlName: `Status`,
              type: {
                name: `Enum`,
                allowedValues: [`live`, `bootstrap`, `unavailable`],
              },
            },
            lastSyncOn: {
              serializedName: `LastSyncTime`,
              required: !0,
              xmlName: `LastSyncTime`,
              type: { name: `DateTimeRfc1123` },
            },
          },
        },
      }),
      (Dd = {
        serializedName: `ListContainersSegmentResponse`,
        xmlName: `EnumerationResults`,
        type: {
          name: `Composite`,
          className: `ListContainersSegmentResponse`,
          modelProperties: {
            serviceEndpoint: {
              serializedName: `ServiceEndpoint`,
              required: !0,
              xmlName: `ServiceEndpoint`,
              xmlIsAttribute: !0,
              type: { name: `String` },
            },
            prefix: {
              serializedName: `Prefix`,
              xmlName: `Prefix`,
              type: { name: `String` },
            },
            marker: {
              serializedName: `Marker`,
              xmlName: `Marker`,
              type: { name: `String` },
            },
            maxPageSize: {
              serializedName: `MaxResults`,
              xmlName: `MaxResults`,
              type: { name: `Number` },
            },
            containerItems: {
              serializedName: `ContainerItems`,
              required: !0,
              xmlName: `Containers`,
              xmlIsWrapped: !0,
              xmlElementName: `Container`,
              type: {
                name: `Sequence`,
                element: {
                  type: { name: `Composite`, className: `ContainerItem` },
                },
              },
            },
            continuationToken: {
              serializedName: `NextMarker`,
              xmlName: `NextMarker`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Od = {
        serializedName: `ContainerItem`,
        xmlName: `Container`,
        type: {
          name: `Composite`,
          className: `ContainerItem`,
          modelProperties: {
            name: {
              serializedName: `Name`,
              required: !0,
              xmlName: `Name`,
              type: { name: `String` },
            },
            deleted: {
              serializedName: `Deleted`,
              xmlName: `Deleted`,
              type: { name: `Boolean` },
            },
            version: {
              serializedName: `Version`,
              xmlName: `Version`,
              type: { name: `String` },
            },
            properties: {
              serializedName: `Properties`,
              xmlName: `Properties`,
              type: { name: `Composite`, className: `ContainerProperties` },
            },
            metadata: {
              serializedName: `Metadata`,
              xmlName: `Metadata`,
              type: { name: `Dictionary`, value: { type: { name: `String` } } },
            },
          },
        },
      }),
      (kd = {
        serializedName: `ContainerProperties`,
        type: {
          name: `Composite`,
          className: `ContainerProperties`,
          modelProperties: {
            lastModified: {
              serializedName: `Last-Modified`,
              required: !0,
              xmlName: `Last-Modified`,
              type: { name: `DateTimeRfc1123` },
            },
            etag: {
              serializedName: `Etag`,
              required: !0,
              xmlName: `Etag`,
              type: { name: `String` },
            },
            leaseStatus: {
              serializedName: `LeaseStatus`,
              xmlName: `LeaseStatus`,
              type: { name: `Enum`, allowedValues: [`locked`, `unlocked`] },
            },
            leaseState: {
              serializedName: `LeaseState`,
              xmlName: `LeaseState`,
              type: {
                name: `Enum`,
                allowedValues: [
                  `available`,
                  `leased`,
                  `expired`,
                  `breaking`,
                  `broken`,
                ],
              },
            },
            leaseDuration: {
              serializedName: `LeaseDuration`,
              xmlName: `LeaseDuration`,
              type: { name: `Enum`, allowedValues: [`infinite`, `fixed`] },
            },
            publicAccess: {
              serializedName: `PublicAccess`,
              xmlName: `PublicAccess`,
              type: { name: `Enum`, allowedValues: [`container`, `blob`] },
            },
            hasImmutabilityPolicy: {
              serializedName: `HasImmutabilityPolicy`,
              xmlName: `HasImmutabilityPolicy`,
              type: { name: `Boolean` },
            },
            hasLegalHold: {
              serializedName: `HasLegalHold`,
              xmlName: `HasLegalHold`,
              type: { name: `Boolean` },
            },
            defaultEncryptionScope: {
              serializedName: `DefaultEncryptionScope`,
              xmlName: `DefaultEncryptionScope`,
              type: { name: `String` },
            },
            preventEncryptionScopeOverride: {
              serializedName: `DenyEncryptionScopeOverride`,
              xmlName: `DenyEncryptionScopeOverride`,
              type: { name: `Boolean` },
            },
            deletedOn: {
              serializedName: `DeletedTime`,
              xmlName: `DeletedTime`,
              type: { name: `DateTimeRfc1123` },
            },
            remainingRetentionDays: {
              serializedName: `RemainingRetentionDays`,
              xmlName: `RemainingRetentionDays`,
              type: { name: `Number` },
            },
            isImmutableStorageWithVersioningEnabled: {
              serializedName: `ImmutableStorageWithVersioningEnabled`,
              xmlName: `ImmutableStorageWithVersioningEnabled`,
              type: { name: `Boolean` },
            },
          },
        },
      }),
      (Ad = {
        serializedName: `KeyInfo`,
        type: {
          name: `Composite`,
          className: `KeyInfo`,
          modelProperties: {
            startsOn: {
              serializedName: `Start`,
              required: !0,
              xmlName: `Start`,
              type: { name: `String` },
            },
            expiresOn: {
              serializedName: `Expiry`,
              required: !0,
              xmlName: `Expiry`,
              type: { name: `String` },
            },
          },
        },
      }),
      (jd = {
        serializedName: `UserDelegationKey`,
        type: {
          name: `Composite`,
          className: `UserDelegationKey`,
          modelProperties: {
            signedObjectId: {
              serializedName: `SignedOid`,
              required: !0,
              xmlName: `SignedOid`,
              type: { name: `String` },
            },
            signedTenantId: {
              serializedName: `SignedTid`,
              required: !0,
              xmlName: `SignedTid`,
              type: { name: `String` },
            },
            signedStartsOn: {
              serializedName: `SignedStart`,
              required: !0,
              xmlName: `SignedStart`,
              type: { name: `String` },
            },
            signedExpiresOn: {
              serializedName: `SignedExpiry`,
              required: !0,
              xmlName: `SignedExpiry`,
              type: { name: `String` },
            },
            signedService: {
              serializedName: `SignedService`,
              required: !0,
              xmlName: `SignedService`,
              type: { name: `String` },
            },
            signedVersion: {
              serializedName: `SignedVersion`,
              required: !0,
              xmlName: `SignedVersion`,
              type: { name: `String` },
            },
            value: {
              serializedName: `Value`,
              required: !0,
              xmlName: `Value`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Md = {
        serializedName: `FilterBlobSegment`,
        xmlName: `EnumerationResults`,
        type: {
          name: `Composite`,
          className: `FilterBlobSegment`,
          modelProperties: {
            serviceEndpoint: {
              serializedName: `ServiceEndpoint`,
              required: !0,
              xmlName: `ServiceEndpoint`,
              xmlIsAttribute: !0,
              type: { name: `String` },
            },
            where: {
              serializedName: `Where`,
              required: !0,
              xmlName: `Where`,
              type: { name: `String` },
            },
            blobs: {
              serializedName: `Blobs`,
              required: !0,
              xmlName: `Blobs`,
              xmlIsWrapped: !0,
              xmlElementName: `Blob`,
              type: {
                name: `Sequence`,
                element: {
                  type: { name: `Composite`, className: `FilterBlobItem` },
                },
              },
            },
            continuationToken: {
              serializedName: `NextMarker`,
              xmlName: `NextMarker`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Nd = {
        serializedName: `FilterBlobItem`,
        xmlName: `Blob`,
        type: {
          name: `Composite`,
          className: `FilterBlobItem`,
          modelProperties: {
            name: {
              serializedName: `Name`,
              required: !0,
              xmlName: `Name`,
              type: { name: `String` },
            },
            containerName: {
              serializedName: `ContainerName`,
              required: !0,
              xmlName: `ContainerName`,
              type: { name: `String` },
            },
            tags: {
              serializedName: `Tags`,
              xmlName: `Tags`,
              type: { name: `Composite`, className: `BlobTags` },
            },
          },
        },
      }),
      (Pd = {
        serializedName: `BlobTags`,
        xmlName: `Tags`,
        type: {
          name: `Composite`,
          className: `BlobTags`,
          modelProperties: {
            blobTagSet: {
              serializedName: `BlobTagSet`,
              required: !0,
              xmlName: `TagSet`,
              xmlIsWrapped: !0,
              xmlElementName: `Tag`,
              type: {
                name: `Sequence`,
                element: { type: { name: `Composite`, className: `BlobTag` } },
              },
            },
          },
        },
      }),
      (Fd = {
        serializedName: `BlobTag`,
        xmlName: `Tag`,
        type: {
          name: `Composite`,
          className: `BlobTag`,
          modelProperties: {
            key: {
              serializedName: `Key`,
              required: !0,
              xmlName: `Key`,
              type: { name: `String` },
            },
            value: {
              serializedName: `Value`,
              required: !0,
              xmlName: `Value`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Id = {
        serializedName: `SignedIdentifier`,
        xmlName: `SignedIdentifier`,
        type: {
          name: `Composite`,
          className: `SignedIdentifier`,
          modelProperties: {
            id: {
              serializedName: `Id`,
              required: !0,
              xmlName: `Id`,
              type: { name: `String` },
            },
            accessPolicy: {
              serializedName: `AccessPolicy`,
              xmlName: `AccessPolicy`,
              type: { name: `Composite`, className: `AccessPolicy` },
            },
          },
        },
      }),
      (Ld = {
        serializedName: `AccessPolicy`,
        type: {
          name: `Composite`,
          className: `AccessPolicy`,
          modelProperties: {
            startsOn: {
              serializedName: `Start`,
              xmlName: `Start`,
              type: { name: `String` },
            },
            expiresOn: {
              serializedName: `Expiry`,
              xmlName: `Expiry`,
              type: { name: `String` },
            },
            permissions: {
              serializedName: `Permission`,
              xmlName: `Permission`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Rd = {
        serializedName: `ListBlobsFlatSegmentResponse`,
        xmlName: `EnumerationResults`,
        type: {
          name: `Composite`,
          className: `ListBlobsFlatSegmentResponse`,
          modelProperties: {
            serviceEndpoint: {
              serializedName: `ServiceEndpoint`,
              required: !0,
              xmlName: `ServiceEndpoint`,
              xmlIsAttribute: !0,
              type: { name: `String` },
            },
            containerName: {
              serializedName: `ContainerName`,
              required: !0,
              xmlName: `ContainerName`,
              xmlIsAttribute: !0,
              type: { name: `String` },
            },
            prefix: {
              serializedName: `Prefix`,
              xmlName: `Prefix`,
              type: { name: `String` },
            },
            marker: {
              serializedName: `Marker`,
              xmlName: `Marker`,
              type: { name: `String` },
            },
            maxPageSize: {
              serializedName: `MaxResults`,
              xmlName: `MaxResults`,
              type: { name: `Number` },
            },
            segment: {
              serializedName: `Segment`,
              xmlName: `Blobs`,
              type: { name: `Composite`, className: `BlobFlatListSegment` },
            },
            continuationToken: {
              serializedName: `NextMarker`,
              xmlName: `NextMarker`,
              type: { name: `String` },
            },
          },
        },
      }),
      (zd = {
        serializedName: `BlobFlatListSegment`,
        xmlName: `Blobs`,
        type: {
          name: `Composite`,
          className: `BlobFlatListSegment`,
          modelProperties: {
            blobItems: {
              serializedName: `BlobItems`,
              required: !0,
              xmlName: `BlobItems`,
              xmlElementName: `Blob`,
              type: {
                name: `Sequence`,
                element: {
                  type: { name: `Composite`, className: `BlobItemInternal` },
                },
              },
            },
          },
        },
      }),
      (Bd = {
        serializedName: `BlobItemInternal`,
        xmlName: `Blob`,
        type: {
          name: `Composite`,
          className: `BlobItemInternal`,
          modelProperties: {
            name: {
              serializedName: `Name`,
              xmlName: `Name`,
              type: { name: `Composite`, className: `BlobName` },
            },
            deleted: {
              serializedName: `Deleted`,
              required: !0,
              xmlName: `Deleted`,
              type: { name: `Boolean` },
            },
            snapshot: {
              serializedName: `Snapshot`,
              required: !0,
              xmlName: `Snapshot`,
              type: { name: `String` },
            },
            versionId: {
              serializedName: `VersionId`,
              xmlName: `VersionId`,
              type: { name: `String` },
            },
            isCurrentVersion: {
              serializedName: `IsCurrentVersion`,
              xmlName: `IsCurrentVersion`,
              type: { name: `Boolean` },
            },
            properties: {
              serializedName: `Properties`,
              xmlName: `Properties`,
              type: { name: `Composite`, className: `BlobPropertiesInternal` },
            },
            metadata: {
              serializedName: `Metadata`,
              xmlName: `Metadata`,
              type: { name: `Dictionary`, value: { type: { name: `String` } } },
            },
            blobTags: {
              serializedName: `BlobTags`,
              xmlName: `Tags`,
              type: { name: `Composite`, className: `BlobTags` },
            },
            objectReplicationMetadata: {
              serializedName: `ObjectReplicationMetadata`,
              xmlName: `OrMetadata`,
              type: { name: `Dictionary`, value: { type: { name: `String` } } },
            },
            hasVersionsOnly: {
              serializedName: `HasVersionsOnly`,
              xmlName: `HasVersionsOnly`,
              type: { name: `Boolean` },
            },
          },
        },
      }),
      (Vd = {
        serializedName: `BlobName`,
        type: {
          name: `Composite`,
          className: `BlobName`,
          modelProperties: {
            encoded: {
              serializedName: `Encoded`,
              xmlName: `Encoded`,
              xmlIsAttribute: !0,
              type: { name: `Boolean` },
            },
            content: {
              serializedName: `content`,
              xmlName: `content`,
              xmlIsMsText: !0,
              type: { name: `String` },
            },
          },
        },
      }),
      (Hd = {
        serializedName: `BlobPropertiesInternal`,
        xmlName: `Properties`,
        type: {
          name: `Composite`,
          className: `BlobPropertiesInternal`,
          modelProperties: {
            createdOn: {
              serializedName: `Creation-Time`,
              xmlName: `Creation-Time`,
              type: { name: `DateTimeRfc1123` },
            },
            lastModified: {
              serializedName: `Last-Modified`,
              required: !0,
              xmlName: `Last-Modified`,
              type: { name: `DateTimeRfc1123` },
            },
            etag: {
              serializedName: `Etag`,
              required: !0,
              xmlName: `Etag`,
              type: { name: `String` },
            },
            contentLength: {
              serializedName: `Content-Length`,
              xmlName: `Content-Length`,
              type: { name: `Number` },
            },
            contentType: {
              serializedName: `Content-Type`,
              xmlName: `Content-Type`,
              type: { name: `String` },
            },
            contentEncoding: {
              serializedName: `Content-Encoding`,
              xmlName: `Content-Encoding`,
              type: { name: `String` },
            },
            contentLanguage: {
              serializedName: `Content-Language`,
              xmlName: `Content-Language`,
              type: { name: `String` },
            },
            contentMD5: {
              serializedName: `Content-MD5`,
              xmlName: `Content-MD5`,
              type: { name: `ByteArray` },
            },
            contentDisposition: {
              serializedName: `Content-Disposition`,
              xmlName: `Content-Disposition`,
              type: { name: `String` },
            },
            cacheControl: {
              serializedName: `Cache-Control`,
              xmlName: `Cache-Control`,
              type: { name: `String` },
            },
            blobSequenceNumber: {
              serializedName: `x-ms-blob-sequence-number`,
              xmlName: `x-ms-blob-sequence-number`,
              type: { name: `Number` },
            },
            blobType: {
              serializedName: `BlobType`,
              xmlName: `BlobType`,
              type: {
                name: `Enum`,
                allowedValues: [`BlockBlob`, `PageBlob`, `AppendBlob`],
              },
            },
            leaseStatus: {
              serializedName: `LeaseStatus`,
              xmlName: `LeaseStatus`,
              type: { name: `Enum`, allowedValues: [`locked`, `unlocked`] },
            },
            leaseState: {
              serializedName: `LeaseState`,
              xmlName: `LeaseState`,
              type: {
                name: `Enum`,
                allowedValues: [
                  `available`,
                  `leased`,
                  `expired`,
                  `breaking`,
                  `broken`,
                ],
              },
            },
            leaseDuration: {
              serializedName: `LeaseDuration`,
              xmlName: `LeaseDuration`,
              type: { name: `Enum`, allowedValues: [`infinite`, `fixed`] },
            },
            copyId: {
              serializedName: `CopyId`,
              xmlName: `CopyId`,
              type: { name: `String` },
            },
            copyStatus: {
              serializedName: `CopyStatus`,
              xmlName: `CopyStatus`,
              type: {
                name: `Enum`,
                allowedValues: [`pending`, `success`, `aborted`, `failed`],
              },
            },
            copySource: {
              serializedName: `CopySource`,
              xmlName: `CopySource`,
              type: { name: `String` },
            },
            copyProgress: {
              serializedName: `CopyProgress`,
              xmlName: `CopyProgress`,
              type: { name: `String` },
            },
            copyCompletedOn: {
              serializedName: `CopyCompletionTime`,
              xmlName: `CopyCompletionTime`,
              type: { name: `DateTimeRfc1123` },
            },
            copyStatusDescription: {
              serializedName: `CopyStatusDescription`,
              xmlName: `CopyStatusDescription`,
              type: { name: `String` },
            },
            serverEncrypted: {
              serializedName: `ServerEncrypted`,
              xmlName: `ServerEncrypted`,
              type: { name: `Boolean` },
            },
            incrementalCopy: {
              serializedName: `IncrementalCopy`,
              xmlName: `IncrementalCopy`,
              type: { name: `Boolean` },
            },
            destinationSnapshot: {
              serializedName: `DestinationSnapshot`,
              xmlName: `DestinationSnapshot`,
              type: { name: `String` },
            },
            deletedOn: {
              serializedName: `DeletedTime`,
              xmlName: `DeletedTime`,
              type: { name: `DateTimeRfc1123` },
            },
            remainingRetentionDays: {
              serializedName: `RemainingRetentionDays`,
              xmlName: `RemainingRetentionDays`,
              type: { name: `Number` },
            },
            accessTier: {
              serializedName: `AccessTier`,
              xmlName: `AccessTier`,
              type: {
                name: `Enum`,
                allowedValues: [
                  `P4`,
                  `P6`,
                  `P10`,
                  `P15`,
                  `P20`,
                  `P30`,
                  `P40`,
                  `P50`,
                  `P60`,
                  `P70`,
                  `P80`,
                  `Hot`,
                  `Cool`,
                  `Archive`,
                  `Cold`,
                ],
              },
            },
            accessTierInferred: {
              serializedName: `AccessTierInferred`,
              xmlName: `AccessTierInferred`,
              type: { name: `Boolean` },
            },
            archiveStatus: {
              serializedName: `ArchiveStatus`,
              xmlName: `ArchiveStatus`,
              type: {
                name: `Enum`,
                allowedValues: [
                  `rehydrate-pending-to-hot`,
                  `rehydrate-pending-to-cool`,
                  `rehydrate-pending-to-cold`,
                ],
              },
            },
            customerProvidedKeySha256: {
              serializedName: `CustomerProvidedKeySha256`,
              xmlName: `CustomerProvidedKeySha256`,
              type: { name: `String` },
            },
            encryptionScope: {
              serializedName: `EncryptionScope`,
              xmlName: `EncryptionScope`,
              type: { name: `String` },
            },
            accessTierChangedOn: {
              serializedName: `AccessTierChangeTime`,
              xmlName: `AccessTierChangeTime`,
              type: { name: `DateTimeRfc1123` },
            },
            tagCount: {
              serializedName: `TagCount`,
              xmlName: `TagCount`,
              type: { name: `Number` },
            },
            expiresOn: {
              serializedName: `Expiry-Time`,
              xmlName: `Expiry-Time`,
              type: { name: `DateTimeRfc1123` },
            },
            isSealed: {
              serializedName: `Sealed`,
              xmlName: `Sealed`,
              type: { name: `Boolean` },
            },
            rehydratePriority: {
              serializedName: `RehydratePriority`,
              xmlName: `RehydratePriority`,
              type: { name: `Enum`, allowedValues: [`High`, `Standard`] },
            },
            lastAccessedOn: {
              serializedName: `LastAccessTime`,
              xmlName: `LastAccessTime`,
              type: { name: `DateTimeRfc1123` },
            },
            immutabilityPolicyExpiresOn: {
              serializedName: `ImmutabilityPolicyUntilDate`,
              xmlName: `ImmutabilityPolicyUntilDate`,
              type: { name: `DateTimeRfc1123` },
            },
            immutabilityPolicyMode: {
              serializedName: `ImmutabilityPolicyMode`,
              xmlName: `ImmutabilityPolicyMode`,
              type: {
                name: `Enum`,
                allowedValues: [`Mutable`, `Unlocked`, `Locked`],
              },
            },
            legalHold: {
              serializedName: `LegalHold`,
              xmlName: `LegalHold`,
              type: { name: `Boolean` },
            },
          },
        },
      }),
      (Ud = {
        serializedName: `ListBlobsHierarchySegmentResponse`,
        xmlName: `EnumerationResults`,
        type: {
          name: `Composite`,
          className: `ListBlobsHierarchySegmentResponse`,
          modelProperties: {
            serviceEndpoint: {
              serializedName: `ServiceEndpoint`,
              required: !0,
              xmlName: `ServiceEndpoint`,
              xmlIsAttribute: !0,
              type: { name: `String` },
            },
            containerName: {
              serializedName: `ContainerName`,
              required: !0,
              xmlName: `ContainerName`,
              xmlIsAttribute: !0,
              type: { name: `String` },
            },
            prefix: {
              serializedName: `Prefix`,
              xmlName: `Prefix`,
              type: { name: `String` },
            },
            marker: {
              serializedName: `Marker`,
              xmlName: `Marker`,
              type: { name: `String` },
            },
            maxPageSize: {
              serializedName: `MaxResults`,
              xmlName: `MaxResults`,
              type: { name: `Number` },
            },
            delimiter: {
              serializedName: `Delimiter`,
              xmlName: `Delimiter`,
              type: { name: `String` },
            },
            segment: {
              serializedName: `Segment`,
              xmlName: `Blobs`,
              type: {
                name: `Composite`,
                className: `BlobHierarchyListSegment`,
              },
            },
            continuationToken: {
              serializedName: `NextMarker`,
              xmlName: `NextMarker`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Wd = {
        serializedName: `BlobHierarchyListSegment`,
        xmlName: `Blobs`,
        type: {
          name: `Composite`,
          className: `BlobHierarchyListSegment`,
          modelProperties: {
            blobPrefixes: {
              serializedName: `BlobPrefixes`,
              xmlName: `BlobPrefixes`,
              xmlElementName: `BlobPrefix`,
              type: {
                name: `Sequence`,
                element: {
                  type: { name: `Composite`, className: `BlobPrefix` },
                },
              },
            },
            blobItems: {
              serializedName: `BlobItems`,
              required: !0,
              xmlName: `BlobItems`,
              xmlElementName: `Blob`,
              type: {
                name: `Sequence`,
                element: {
                  type: { name: `Composite`, className: `BlobItemInternal` },
                },
              },
            },
          },
        },
      }),
      (Gd = {
        serializedName: `BlobPrefix`,
        type: {
          name: `Composite`,
          className: `BlobPrefix`,
          modelProperties: {
            name: {
              serializedName: `Name`,
              xmlName: `Name`,
              type: { name: `Composite`, className: `BlobName` },
            },
          },
        },
      }),
      (Kd = {
        serializedName: `BlockLookupList`,
        xmlName: `BlockList`,
        type: {
          name: `Composite`,
          className: `BlockLookupList`,
          modelProperties: {
            committed: {
              serializedName: `Committed`,
              xmlName: `Committed`,
              xmlElementName: `Committed`,
              type: { name: `Sequence`, element: { type: { name: `String` } } },
            },
            uncommitted: {
              serializedName: `Uncommitted`,
              xmlName: `Uncommitted`,
              xmlElementName: `Uncommitted`,
              type: { name: `Sequence`, element: { type: { name: `String` } } },
            },
            latest: {
              serializedName: `Latest`,
              xmlName: `Latest`,
              xmlElementName: `Latest`,
              type: { name: `Sequence`, element: { type: { name: `String` } } },
            },
          },
        },
      }),
      (qd = {
        serializedName: `BlockList`,
        type: {
          name: `Composite`,
          className: `BlockList`,
          modelProperties: {
            committedBlocks: {
              serializedName: `CommittedBlocks`,
              xmlName: `CommittedBlocks`,
              xmlIsWrapped: !0,
              xmlElementName: `Block`,
              type: {
                name: `Sequence`,
                element: { type: { name: `Composite`, className: `Block` } },
              },
            },
            uncommittedBlocks: {
              serializedName: `UncommittedBlocks`,
              xmlName: `UncommittedBlocks`,
              xmlIsWrapped: !0,
              xmlElementName: `Block`,
              type: {
                name: `Sequence`,
                element: { type: { name: `Composite`, className: `Block` } },
              },
            },
          },
        },
      }),
      (Jd = {
        serializedName: `Block`,
        type: {
          name: `Composite`,
          className: `Block`,
          modelProperties: {
            name: {
              serializedName: `Name`,
              required: !0,
              xmlName: `Name`,
              type: { name: `String` },
            },
            size: {
              serializedName: `Size`,
              required: !0,
              xmlName: `Size`,
              type: { name: `Number` },
            },
          },
        },
      }),
      (Yd = {
        serializedName: `PageList`,
        type: {
          name: `Composite`,
          className: `PageList`,
          modelProperties: {
            pageRange: {
              serializedName: `PageRange`,
              xmlName: `PageRange`,
              xmlElementName: `PageRange`,
              type: {
                name: `Sequence`,
                element: {
                  type: { name: `Composite`, className: `PageRange` },
                },
              },
            },
            clearRange: {
              serializedName: `ClearRange`,
              xmlName: `ClearRange`,
              xmlElementName: `ClearRange`,
              type: {
                name: `Sequence`,
                element: {
                  type: { name: `Composite`, className: `ClearRange` },
                },
              },
            },
            continuationToken: {
              serializedName: `NextMarker`,
              xmlName: `NextMarker`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Xd = {
        serializedName: `PageRange`,
        xmlName: `PageRange`,
        type: {
          name: `Composite`,
          className: `PageRange`,
          modelProperties: {
            start: {
              serializedName: `Start`,
              required: !0,
              xmlName: `Start`,
              type: { name: `Number` },
            },
            end: {
              serializedName: `End`,
              required: !0,
              xmlName: `End`,
              type: { name: `Number` },
            },
          },
        },
      }),
      (Zd = {
        serializedName: `ClearRange`,
        xmlName: `ClearRange`,
        type: {
          name: `Composite`,
          className: `ClearRange`,
          modelProperties: {
            start: {
              serializedName: `Start`,
              required: !0,
              xmlName: `Start`,
              type: { name: `Number` },
            },
            end: {
              serializedName: `End`,
              required: !0,
              xmlName: `End`,
              type: { name: `Number` },
            },
          },
        },
      }),
      (Qd = {
        serializedName: `QueryRequest`,
        xmlName: `QueryRequest`,
        type: {
          name: `Composite`,
          className: `QueryRequest`,
          modelProperties: {
            queryType: {
              serializedName: `QueryType`,
              required: !0,
              xmlName: `QueryType`,
              type: { name: `String` },
            },
            expression: {
              serializedName: `Expression`,
              required: !0,
              xmlName: `Expression`,
              type: { name: `String` },
            },
            inputSerialization: {
              serializedName: `InputSerialization`,
              xmlName: `InputSerialization`,
              type: { name: `Composite`, className: `QuerySerialization` },
            },
            outputSerialization: {
              serializedName: `OutputSerialization`,
              xmlName: `OutputSerialization`,
              type: { name: `Composite`, className: `QuerySerialization` },
            },
          },
        },
      }),
      ($d = {
        serializedName: `QuerySerialization`,
        type: {
          name: `Composite`,
          className: `QuerySerialization`,
          modelProperties: {
            format: {
              serializedName: `Format`,
              xmlName: `Format`,
              type: { name: `Composite`, className: `QueryFormat` },
            },
          },
        },
      }),
      (ef = {
        serializedName: `QueryFormat`,
        type: {
          name: `Composite`,
          className: `QueryFormat`,
          modelProperties: {
            type: {
              serializedName: `Type`,
              required: !0,
              xmlName: `Type`,
              type: {
                name: `Enum`,
                allowedValues: [`delimited`, `json`, `arrow`, `parquet`],
              },
            },
            delimitedTextConfiguration: {
              serializedName: `DelimitedTextConfiguration`,
              xmlName: `DelimitedTextConfiguration`,
              type: {
                name: `Composite`,
                className: `DelimitedTextConfiguration`,
              },
            },
            jsonTextConfiguration: {
              serializedName: `JsonTextConfiguration`,
              xmlName: `JsonTextConfiguration`,
              type: { name: `Composite`, className: `JsonTextConfiguration` },
            },
            arrowConfiguration: {
              serializedName: `ArrowConfiguration`,
              xmlName: `ArrowConfiguration`,
              type: { name: `Composite`, className: `ArrowConfiguration` },
            },
            parquetTextConfiguration: {
              serializedName: `ParquetTextConfiguration`,
              xmlName: `ParquetTextConfiguration`,
              type: { name: `Dictionary`, value: { type: { name: `any` } } },
            },
          },
        },
      }),
      (tf = {
        serializedName: `DelimitedTextConfiguration`,
        xmlName: `DelimitedTextConfiguration`,
        type: {
          name: `Composite`,
          className: `DelimitedTextConfiguration`,
          modelProperties: {
            columnSeparator: {
              serializedName: `ColumnSeparator`,
              xmlName: `ColumnSeparator`,
              type: { name: `String` },
            },
            fieldQuote: {
              serializedName: `FieldQuote`,
              xmlName: `FieldQuote`,
              type: { name: `String` },
            },
            recordSeparator: {
              serializedName: `RecordSeparator`,
              xmlName: `RecordSeparator`,
              type: { name: `String` },
            },
            escapeChar: {
              serializedName: `EscapeChar`,
              xmlName: `EscapeChar`,
              type: { name: `String` },
            },
            headersPresent: {
              serializedName: `HeadersPresent`,
              xmlName: `HasHeaders`,
              type: { name: `Boolean` },
            },
          },
        },
      }),
      (nf = {
        serializedName: `JsonTextConfiguration`,
        xmlName: `JsonTextConfiguration`,
        type: {
          name: `Composite`,
          className: `JsonTextConfiguration`,
          modelProperties: {
            recordSeparator: {
              serializedName: `RecordSeparator`,
              xmlName: `RecordSeparator`,
              type: { name: `String` },
            },
          },
        },
      }),
      (rf = {
        serializedName: `ArrowConfiguration`,
        xmlName: `ArrowConfiguration`,
        type: {
          name: `Composite`,
          className: `ArrowConfiguration`,
          modelProperties: {
            schema: {
              serializedName: `Schema`,
              required: !0,
              xmlName: `Schema`,
              xmlIsWrapped: !0,
              xmlElementName: `Field`,
              type: {
                name: `Sequence`,
                element: {
                  type: { name: `Composite`, className: `ArrowField` },
                },
              },
            },
          },
        },
      }),
      (af = {
        serializedName: `ArrowField`,
        xmlName: `Field`,
        type: {
          name: `Composite`,
          className: `ArrowField`,
          modelProperties: {
            type: {
              serializedName: `Type`,
              required: !0,
              xmlName: `Type`,
              type: { name: `String` },
            },
            name: {
              serializedName: `Name`,
              xmlName: `Name`,
              type: { name: `String` },
            },
            precision: {
              serializedName: `Precision`,
              xmlName: `Precision`,
              type: { name: `Number` },
            },
            scale: {
              serializedName: `Scale`,
              xmlName: `Scale`,
              type: { name: `Number` },
            },
          },
        },
      }),
      (of = {
        serializedName: `Service_setPropertiesHeaders`,
        type: {
          name: `Composite`,
          className: `ServiceSetPropertiesHeaders`,
          modelProperties: {
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (sf = {
        serializedName: `Service_setPropertiesExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ServiceSetPropertiesExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (cf = {
        serializedName: `Service_getPropertiesHeaders`,
        type: {
          name: `Composite`,
          className: `ServiceGetPropertiesHeaders`,
          modelProperties: {
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (lf = {
        serializedName: `Service_getPropertiesExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ServiceGetPropertiesExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (uf = {
        serializedName: `Service_getStatisticsHeaders`,
        type: {
          name: `Composite`,
          className: `ServiceGetStatisticsHeaders`,
          modelProperties: {
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (df = {
        serializedName: `Service_getStatisticsExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ServiceGetStatisticsExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (ff = {
        serializedName: `Service_listContainersSegmentHeaders`,
        type: {
          name: `Composite`,
          className: `ServiceListContainersSegmentHeaders`,
          modelProperties: {
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (pf = {
        serializedName: `Service_listContainersSegmentExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ServiceListContainersSegmentExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (mf = {
        serializedName: `Service_getUserDelegationKeyHeaders`,
        type: {
          name: `Composite`,
          className: `ServiceGetUserDelegationKeyHeaders`,
          modelProperties: {
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (hf = {
        serializedName: `Service_getUserDelegationKeyExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ServiceGetUserDelegationKeyExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (gf = {
        serializedName: `Service_getAccountInfoHeaders`,
        type: {
          name: `Composite`,
          className: `ServiceGetAccountInfoHeaders`,
          modelProperties: {
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            skuName: {
              serializedName: `x-ms-sku-name`,
              xmlName: `x-ms-sku-name`,
              type: {
                name: `Enum`,
                allowedValues: [
                  `Standard_LRS`,
                  `Standard_GRS`,
                  `Standard_RAGRS`,
                  `Standard_ZRS`,
                  `Premium_LRS`,
                ],
              },
            },
            accountKind: {
              serializedName: `x-ms-account-kind`,
              xmlName: `x-ms-account-kind`,
              type: {
                name: `Enum`,
                allowedValues: [
                  `Storage`,
                  `BlobStorage`,
                  `StorageV2`,
                  `FileStorage`,
                  `BlockBlobStorage`,
                ],
              },
            },
            isHierarchicalNamespaceEnabled: {
              serializedName: `x-ms-is-hns-enabled`,
              xmlName: `x-ms-is-hns-enabled`,
              type: { name: `Boolean` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (_f = {
        serializedName: `Service_getAccountInfoExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ServiceGetAccountInfoExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (vf = {
        serializedName: `Service_submitBatchHeaders`,
        type: {
          name: `Composite`,
          className: `ServiceSubmitBatchHeaders`,
          modelProperties: {
            contentType: {
              serializedName: `content-type`,
              xmlName: `content-type`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (yf = {
        serializedName: `Service_submitBatchExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ServiceSubmitBatchExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (bf = {
        serializedName: `Service_filterBlobsHeaders`,
        type: {
          name: `Composite`,
          className: `ServiceFilterBlobsHeaders`,
          modelProperties: {
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (xf = {
        serializedName: `Service_filterBlobsExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ServiceFilterBlobsExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Sf = {
        serializedName: `Container_createHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerCreateHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Cf = {
        serializedName: `Container_createExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerCreateExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (wf = {
        serializedName: `Container_getPropertiesHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerGetPropertiesHeaders`,
          modelProperties: {
            metadata: {
              serializedName: `x-ms-meta`,
              headerCollectionPrefix: `x-ms-meta-`,
              xmlName: `x-ms-meta`,
              type: { name: `Dictionary`, value: { type: { name: `String` } } },
            },
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            leaseDuration: {
              serializedName: `x-ms-lease-duration`,
              xmlName: `x-ms-lease-duration`,
              type: { name: `Enum`, allowedValues: [`infinite`, `fixed`] },
            },
            leaseState: {
              serializedName: `x-ms-lease-state`,
              xmlName: `x-ms-lease-state`,
              type: {
                name: `Enum`,
                allowedValues: [
                  `available`,
                  `leased`,
                  `expired`,
                  `breaking`,
                  `broken`,
                ],
              },
            },
            leaseStatus: {
              serializedName: `x-ms-lease-status`,
              xmlName: `x-ms-lease-status`,
              type: { name: `Enum`, allowedValues: [`locked`, `unlocked`] },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            blobPublicAccess: {
              serializedName: `x-ms-blob-public-access`,
              xmlName: `x-ms-blob-public-access`,
              type: { name: `Enum`, allowedValues: [`container`, `blob`] },
            },
            hasImmutabilityPolicy: {
              serializedName: `x-ms-has-immutability-policy`,
              xmlName: `x-ms-has-immutability-policy`,
              type: { name: `Boolean` },
            },
            hasLegalHold: {
              serializedName: `x-ms-has-legal-hold`,
              xmlName: `x-ms-has-legal-hold`,
              type: { name: `Boolean` },
            },
            defaultEncryptionScope: {
              serializedName: `x-ms-default-encryption-scope`,
              xmlName: `x-ms-default-encryption-scope`,
              type: { name: `String` },
            },
            denyEncryptionScopeOverride: {
              serializedName: `x-ms-deny-encryption-scope-override`,
              xmlName: `x-ms-deny-encryption-scope-override`,
              type: { name: `Boolean` },
            },
            isImmutableStorageWithVersioningEnabled: {
              serializedName: `x-ms-immutable-storage-with-versioning-enabled`,
              xmlName: `x-ms-immutable-storage-with-versioning-enabled`,
              type: { name: `Boolean` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Tf = {
        serializedName: `Container_getPropertiesExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerGetPropertiesExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Ef = {
        serializedName: `Container_deleteHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerDeleteHeaders`,
          modelProperties: {
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Df = {
        serializedName: `Container_deleteExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerDeleteExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Of = {
        serializedName: `Container_setMetadataHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerSetMetadataHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (kf = {
        serializedName: `Container_setMetadataExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerSetMetadataExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Af = {
        serializedName: `Container_getAccessPolicyHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerGetAccessPolicyHeaders`,
          modelProperties: {
            blobPublicAccess: {
              serializedName: `x-ms-blob-public-access`,
              xmlName: `x-ms-blob-public-access`,
              type: { name: `Enum`, allowedValues: [`container`, `blob`] },
            },
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (jf = {
        serializedName: `Container_getAccessPolicyExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerGetAccessPolicyExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Mf = {
        serializedName: `Container_setAccessPolicyHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerSetAccessPolicyHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Nf = {
        serializedName: `Container_setAccessPolicyExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerSetAccessPolicyExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Pf = {
        serializedName: `Container_restoreHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerRestoreHeaders`,
          modelProperties: {
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Ff = {
        serializedName: `Container_restoreExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerRestoreExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (If = {
        serializedName: `Container_renameHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerRenameHeaders`,
          modelProperties: {
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Lf = {
        serializedName: `Container_renameExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerRenameExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Rf = {
        serializedName: `Container_submitBatchHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerSubmitBatchHeaders`,
          modelProperties: {
            contentType: {
              serializedName: `content-type`,
              xmlName: `content-type`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
          },
        },
      }),
      (zf = {
        serializedName: `Container_submitBatchExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerSubmitBatchExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Bf = {
        serializedName: `Container_filterBlobsHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerFilterBlobsHeaders`,
          modelProperties: {
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
          },
        },
      }),
      (Vf = {
        serializedName: `Container_filterBlobsExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerFilterBlobsExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Hf = {
        serializedName: `Container_acquireLeaseHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerAcquireLeaseHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            leaseId: {
              serializedName: `x-ms-lease-id`,
              xmlName: `x-ms-lease-id`,
              type: { name: `String` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
          },
        },
      }),
      (Uf = {
        serializedName: `Container_acquireLeaseExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerAcquireLeaseExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Wf = {
        serializedName: `Container_releaseLeaseHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerReleaseLeaseHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
          },
        },
      }),
      (Gf = {
        serializedName: `Container_releaseLeaseExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerReleaseLeaseExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Kf = {
        serializedName: `Container_renewLeaseHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerRenewLeaseHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            leaseId: {
              serializedName: `x-ms-lease-id`,
              xmlName: `x-ms-lease-id`,
              type: { name: `String` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
          },
        },
      }),
      (qf = {
        serializedName: `Container_renewLeaseExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerRenewLeaseExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Jf = {
        serializedName: `Container_breakLeaseHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerBreakLeaseHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            leaseTime: {
              serializedName: `x-ms-lease-time`,
              xmlName: `x-ms-lease-time`,
              type: { name: `Number` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
          },
        },
      }),
      (Yf = {
        serializedName: `Container_breakLeaseExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerBreakLeaseExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Xf = {
        serializedName: `Container_changeLeaseHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerChangeLeaseHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            leaseId: {
              serializedName: `x-ms-lease-id`,
              xmlName: `x-ms-lease-id`,
              type: { name: `String` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
          },
        },
      }),
      (Zf = {
        serializedName: `Container_changeLeaseExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerChangeLeaseExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Qf = {
        serializedName: `Container_listBlobFlatSegmentHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerListBlobFlatSegmentHeaders`,
          modelProperties: {
            contentType: {
              serializedName: `content-type`,
              xmlName: `content-type`,
              type: { name: `String` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      ($f = {
        serializedName: `Container_listBlobFlatSegmentExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerListBlobFlatSegmentExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (ep = {
        serializedName: `Container_listBlobHierarchySegmentHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerListBlobHierarchySegmentHeaders`,
          modelProperties: {
            contentType: {
              serializedName: `content-type`,
              xmlName: `content-type`,
              type: { name: `String` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (tp = {
        serializedName: `Container_listBlobHierarchySegmentExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerListBlobHierarchySegmentExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (np = {
        serializedName: `Container_getAccountInfoHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerGetAccountInfoHeaders`,
          modelProperties: {
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            skuName: {
              serializedName: `x-ms-sku-name`,
              xmlName: `x-ms-sku-name`,
              type: {
                name: `Enum`,
                allowedValues: [
                  `Standard_LRS`,
                  `Standard_GRS`,
                  `Standard_RAGRS`,
                  `Standard_ZRS`,
                  `Premium_LRS`,
                ],
              },
            },
            accountKind: {
              serializedName: `x-ms-account-kind`,
              xmlName: `x-ms-account-kind`,
              type: {
                name: `Enum`,
                allowedValues: [
                  `Storage`,
                  `BlobStorage`,
                  `StorageV2`,
                  `FileStorage`,
                  `BlockBlobStorage`,
                ],
              },
            },
            isHierarchicalNamespaceEnabled: {
              serializedName: `x-ms-is-hns-enabled`,
              xmlName: `x-ms-is-hns-enabled`,
              type: { name: `Boolean` },
            },
          },
        },
      }),
      (rp = {
        serializedName: `Container_getAccountInfoExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `ContainerGetAccountInfoExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (ip = {
        serializedName: `Blob_downloadHeaders`,
        type: {
          name: `Composite`,
          className: `BlobDownloadHeaders`,
          modelProperties: {
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            createdOn: {
              serializedName: `x-ms-creation-time`,
              xmlName: `x-ms-creation-time`,
              type: { name: `DateTimeRfc1123` },
            },
            metadata: {
              serializedName: `x-ms-meta`,
              headerCollectionPrefix: `x-ms-meta-`,
              xmlName: `x-ms-meta`,
              type: { name: `Dictionary`, value: { type: { name: `String` } } },
            },
            objectReplicationPolicyId: {
              serializedName: `x-ms-or-policy-id`,
              xmlName: `x-ms-or-policy-id`,
              type: { name: `String` },
            },
            objectReplicationRules: {
              serializedName: `x-ms-or`,
              headerCollectionPrefix: `x-ms-or-`,
              xmlName: `x-ms-or`,
              type: { name: `Dictionary`, value: { type: { name: `String` } } },
            },
            contentLength: {
              serializedName: `content-length`,
              xmlName: `content-length`,
              type: { name: `Number` },
            },
            contentType: {
              serializedName: `content-type`,
              xmlName: `content-type`,
              type: { name: `String` },
            },
            contentRange: {
              serializedName: `content-range`,
              xmlName: `content-range`,
              type: { name: `String` },
            },
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            contentMD5: {
              serializedName: `content-md5`,
              xmlName: `content-md5`,
              type: { name: `ByteArray` },
            },
            contentEncoding: {
              serializedName: `content-encoding`,
              xmlName: `content-encoding`,
              type: { name: `String` },
            },
            cacheControl: {
              serializedName: `cache-control`,
              xmlName: `cache-control`,
              type: { name: `String` },
            },
            contentDisposition: {
              serializedName: `content-disposition`,
              xmlName: `content-disposition`,
              type: { name: `String` },
            },
            contentLanguage: {
              serializedName: `content-language`,
              xmlName: `content-language`,
              type: { name: `String` },
            },
            blobSequenceNumber: {
              serializedName: `x-ms-blob-sequence-number`,
              xmlName: `x-ms-blob-sequence-number`,
              type: { name: `Number` },
            },
            blobType: {
              serializedName: `x-ms-blob-type`,
              xmlName: `x-ms-blob-type`,
              type: {
                name: `Enum`,
                allowedValues: [`BlockBlob`, `PageBlob`, `AppendBlob`],
              },
            },
            copyCompletedOn: {
              serializedName: `x-ms-copy-completion-time`,
              xmlName: `x-ms-copy-completion-time`,
              type: { name: `DateTimeRfc1123` },
            },
            copyStatusDescription: {
              serializedName: `x-ms-copy-status-description`,
              xmlName: `x-ms-copy-status-description`,
              type: { name: `String` },
            },
            copyId: {
              serializedName: `x-ms-copy-id`,
              xmlName: `x-ms-copy-id`,
              type: { name: `String` },
            },
            copyProgress: {
              serializedName: `x-ms-copy-progress`,
              xmlName: `x-ms-copy-progress`,
              type: { name: `String` },
            },
            copySource: {
              serializedName: `x-ms-copy-source`,
              xmlName: `x-ms-copy-source`,
              type: { name: `String` },
            },
            copyStatus: {
              serializedName: `x-ms-copy-status`,
              xmlName: `x-ms-copy-status`,
              type: {
                name: `Enum`,
                allowedValues: [`pending`, `success`, `aborted`, `failed`],
              },
            },
            leaseDuration: {
              serializedName: `x-ms-lease-duration`,
              xmlName: `x-ms-lease-duration`,
              type: { name: `Enum`, allowedValues: [`infinite`, `fixed`] },
            },
            leaseState: {
              serializedName: `x-ms-lease-state`,
              xmlName: `x-ms-lease-state`,
              type: {
                name: `Enum`,
                allowedValues: [
                  `available`,
                  `leased`,
                  `expired`,
                  `breaking`,
                  `broken`,
                ],
              },
            },
            leaseStatus: {
              serializedName: `x-ms-lease-status`,
              xmlName: `x-ms-lease-status`,
              type: { name: `Enum`, allowedValues: [`locked`, `unlocked`] },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            versionId: {
              serializedName: `x-ms-version-id`,
              xmlName: `x-ms-version-id`,
              type: { name: `String` },
            },
            isCurrentVersion: {
              serializedName: `x-ms-is-current-version`,
              xmlName: `x-ms-is-current-version`,
              type: { name: `Boolean` },
            },
            acceptRanges: {
              serializedName: `accept-ranges`,
              xmlName: `accept-ranges`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            blobCommittedBlockCount: {
              serializedName: `x-ms-blob-committed-block-count`,
              xmlName: `x-ms-blob-committed-block-count`,
              type: { name: `Number` },
            },
            isServerEncrypted: {
              serializedName: `x-ms-server-encrypted`,
              xmlName: `x-ms-server-encrypted`,
              type: { name: `Boolean` },
            },
            encryptionKeySha256: {
              serializedName: `x-ms-encryption-key-sha256`,
              xmlName: `x-ms-encryption-key-sha256`,
              type: { name: `String` },
            },
            encryptionScope: {
              serializedName: `x-ms-encryption-scope`,
              xmlName: `x-ms-encryption-scope`,
              type: { name: `String` },
            },
            blobContentMD5: {
              serializedName: `x-ms-blob-content-md5`,
              xmlName: `x-ms-blob-content-md5`,
              type: { name: `ByteArray` },
            },
            tagCount: {
              serializedName: `x-ms-tag-count`,
              xmlName: `x-ms-tag-count`,
              type: { name: `Number` },
            },
            isSealed: {
              serializedName: `x-ms-blob-sealed`,
              xmlName: `x-ms-blob-sealed`,
              type: { name: `Boolean` },
            },
            lastAccessed: {
              serializedName: `x-ms-last-access-time`,
              xmlName: `x-ms-last-access-time`,
              type: { name: `DateTimeRfc1123` },
            },
            immutabilityPolicyExpiresOn: {
              serializedName: `x-ms-immutability-policy-until-date`,
              xmlName: `x-ms-immutability-policy-until-date`,
              type: { name: `DateTimeRfc1123` },
            },
            immutabilityPolicyMode: {
              serializedName: `x-ms-immutability-policy-mode`,
              xmlName: `x-ms-immutability-policy-mode`,
              type: {
                name: `Enum`,
                allowedValues: [`Mutable`, `Unlocked`, `Locked`],
              },
            },
            legalHold: {
              serializedName: `x-ms-legal-hold`,
              xmlName: `x-ms-legal-hold`,
              type: { name: `Boolean` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
            contentCrc64: {
              serializedName: `x-ms-content-crc64`,
              xmlName: `x-ms-content-crc64`,
              type: { name: `ByteArray` },
            },
          },
        },
      }),
      (ap = {
        serializedName: `Blob_downloadExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobDownloadExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (op = {
        serializedName: `Blob_getPropertiesHeaders`,
        type: {
          name: `Composite`,
          className: `BlobGetPropertiesHeaders`,
          modelProperties: {
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            createdOn: {
              serializedName: `x-ms-creation-time`,
              xmlName: `x-ms-creation-time`,
              type: { name: `DateTimeRfc1123` },
            },
            metadata: {
              serializedName: `x-ms-meta`,
              headerCollectionPrefix: `x-ms-meta-`,
              xmlName: `x-ms-meta`,
              type: { name: `Dictionary`, value: { type: { name: `String` } } },
            },
            objectReplicationPolicyId: {
              serializedName: `x-ms-or-policy-id`,
              xmlName: `x-ms-or-policy-id`,
              type: { name: `String` },
            },
            objectReplicationRules: {
              serializedName: `x-ms-or`,
              headerCollectionPrefix: `x-ms-or-`,
              xmlName: `x-ms-or`,
              type: { name: `Dictionary`, value: { type: { name: `String` } } },
            },
            blobType: {
              serializedName: `x-ms-blob-type`,
              xmlName: `x-ms-blob-type`,
              type: {
                name: `Enum`,
                allowedValues: [`BlockBlob`, `PageBlob`, `AppendBlob`],
              },
            },
            copyCompletedOn: {
              serializedName: `x-ms-copy-completion-time`,
              xmlName: `x-ms-copy-completion-time`,
              type: { name: `DateTimeRfc1123` },
            },
            copyStatusDescription: {
              serializedName: `x-ms-copy-status-description`,
              xmlName: `x-ms-copy-status-description`,
              type: { name: `String` },
            },
            copyId: {
              serializedName: `x-ms-copy-id`,
              xmlName: `x-ms-copy-id`,
              type: { name: `String` },
            },
            copyProgress: {
              serializedName: `x-ms-copy-progress`,
              xmlName: `x-ms-copy-progress`,
              type: { name: `String` },
            },
            copySource: {
              serializedName: `x-ms-copy-source`,
              xmlName: `x-ms-copy-source`,
              type: { name: `String` },
            },
            copyStatus: {
              serializedName: `x-ms-copy-status`,
              xmlName: `x-ms-copy-status`,
              type: {
                name: `Enum`,
                allowedValues: [`pending`, `success`, `aborted`, `failed`],
              },
            },
            isIncrementalCopy: {
              serializedName: `x-ms-incremental-copy`,
              xmlName: `x-ms-incremental-copy`,
              type: { name: `Boolean` },
            },
            destinationSnapshot: {
              serializedName: `x-ms-copy-destination-snapshot`,
              xmlName: `x-ms-copy-destination-snapshot`,
              type: { name: `String` },
            },
            leaseDuration: {
              serializedName: `x-ms-lease-duration`,
              xmlName: `x-ms-lease-duration`,
              type: { name: `Enum`, allowedValues: [`infinite`, `fixed`] },
            },
            leaseState: {
              serializedName: `x-ms-lease-state`,
              xmlName: `x-ms-lease-state`,
              type: {
                name: `Enum`,
                allowedValues: [
                  `available`,
                  `leased`,
                  `expired`,
                  `breaking`,
                  `broken`,
                ],
              },
            },
            leaseStatus: {
              serializedName: `x-ms-lease-status`,
              xmlName: `x-ms-lease-status`,
              type: { name: `Enum`, allowedValues: [`locked`, `unlocked`] },
            },
            contentLength: {
              serializedName: `content-length`,
              xmlName: `content-length`,
              type: { name: `Number` },
            },
            contentType: {
              serializedName: `content-type`,
              xmlName: `content-type`,
              type: { name: `String` },
            },
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            contentMD5: {
              serializedName: `content-md5`,
              xmlName: `content-md5`,
              type: { name: `ByteArray` },
            },
            contentEncoding: {
              serializedName: `content-encoding`,
              xmlName: `content-encoding`,
              type: { name: `String` },
            },
            contentDisposition: {
              serializedName: `content-disposition`,
              xmlName: `content-disposition`,
              type: { name: `String` },
            },
            contentLanguage: {
              serializedName: `content-language`,
              xmlName: `content-language`,
              type: { name: `String` },
            },
            cacheControl: {
              serializedName: `cache-control`,
              xmlName: `cache-control`,
              type: { name: `String` },
            },
            blobSequenceNumber: {
              serializedName: `x-ms-blob-sequence-number`,
              xmlName: `x-ms-blob-sequence-number`,
              type: { name: `Number` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            acceptRanges: {
              serializedName: `accept-ranges`,
              xmlName: `accept-ranges`,
              type: { name: `String` },
            },
            blobCommittedBlockCount: {
              serializedName: `x-ms-blob-committed-block-count`,
              xmlName: `x-ms-blob-committed-block-count`,
              type: { name: `Number` },
            },
            isServerEncrypted: {
              serializedName: `x-ms-server-encrypted`,
              xmlName: `x-ms-server-encrypted`,
              type: { name: `Boolean` },
            },
            encryptionKeySha256: {
              serializedName: `x-ms-encryption-key-sha256`,
              xmlName: `x-ms-encryption-key-sha256`,
              type: { name: `String` },
            },
            encryptionScope: {
              serializedName: `x-ms-encryption-scope`,
              xmlName: `x-ms-encryption-scope`,
              type: { name: `String` },
            },
            accessTier: {
              serializedName: `x-ms-access-tier`,
              xmlName: `x-ms-access-tier`,
              type: { name: `String` },
            },
            accessTierInferred: {
              serializedName: `x-ms-access-tier-inferred`,
              xmlName: `x-ms-access-tier-inferred`,
              type: { name: `Boolean` },
            },
            archiveStatus: {
              serializedName: `x-ms-archive-status`,
              xmlName: `x-ms-archive-status`,
              type: { name: `String` },
            },
            accessTierChangedOn: {
              serializedName: `x-ms-access-tier-change-time`,
              xmlName: `x-ms-access-tier-change-time`,
              type: { name: `DateTimeRfc1123` },
            },
            versionId: {
              serializedName: `x-ms-version-id`,
              xmlName: `x-ms-version-id`,
              type: { name: `String` },
            },
            isCurrentVersion: {
              serializedName: `x-ms-is-current-version`,
              xmlName: `x-ms-is-current-version`,
              type: { name: `Boolean` },
            },
            tagCount: {
              serializedName: `x-ms-tag-count`,
              xmlName: `x-ms-tag-count`,
              type: { name: `Number` },
            },
            expiresOn: {
              serializedName: `x-ms-expiry-time`,
              xmlName: `x-ms-expiry-time`,
              type: { name: `DateTimeRfc1123` },
            },
            isSealed: {
              serializedName: `x-ms-blob-sealed`,
              xmlName: `x-ms-blob-sealed`,
              type: { name: `Boolean` },
            },
            rehydratePriority: {
              serializedName: `x-ms-rehydrate-priority`,
              xmlName: `x-ms-rehydrate-priority`,
              type: { name: `Enum`, allowedValues: [`High`, `Standard`] },
            },
            lastAccessed: {
              serializedName: `x-ms-last-access-time`,
              xmlName: `x-ms-last-access-time`,
              type: { name: `DateTimeRfc1123` },
            },
            immutabilityPolicyExpiresOn: {
              serializedName: `x-ms-immutability-policy-until-date`,
              xmlName: `x-ms-immutability-policy-until-date`,
              type: { name: `DateTimeRfc1123` },
            },
            immutabilityPolicyMode: {
              serializedName: `x-ms-immutability-policy-mode`,
              xmlName: `x-ms-immutability-policy-mode`,
              type: {
                name: `Enum`,
                allowedValues: [`Mutable`, `Unlocked`, `Locked`],
              },
            },
            legalHold: {
              serializedName: `x-ms-legal-hold`,
              xmlName: `x-ms-legal-hold`,
              type: { name: `Boolean` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (sp = {
        serializedName: `Blob_getPropertiesExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobGetPropertiesExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (cp = {
        serializedName: `Blob_deleteHeaders`,
        type: {
          name: `Composite`,
          className: `BlobDeleteHeaders`,
          modelProperties: {
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (lp = {
        serializedName: `Blob_deleteExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobDeleteExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (up = {
        serializedName: `Blob_undeleteHeaders`,
        type: {
          name: `Composite`,
          className: `BlobUndeleteHeaders`,
          modelProperties: {
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (dp = {
        serializedName: `Blob_undeleteExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobUndeleteExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (fp = {
        serializedName: `Blob_setExpiryHeaders`,
        type: {
          name: `Composite`,
          className: `BlobSetExpiryHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
          },
        },
      }),
      (pp = {
        serializedName: `Blob_setExpiryExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobSetExpiryExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (mp = {
        serializedName: `Blob_setHttpHeadersHeaders`,
        type: {
          name: `Composite`,
          className: `BlobSetHttpHeadersHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            blobSequenceNumber: {
              serializedName: `x-ms-blob-sequence-number`,
              xmlName: `x-ms-blob-sequence-number`,
              type: { name: `Number` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (hp = {
        serializedName: `Blob_setHttpHeadersExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobSetHttpHeadersExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (gp = {
        serializedName: `Blob_setImmutabilityPolicyHeaders`,
        type: {
          name: `Composite`,
          className: `BlobSetImmutabilityPolicyHeaders`,
          modelProperties: {
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            immutabilityPolicyExpiry: {
              serializedName: `x-ms-immutability-policy-until-date`,
              xmlName: `x-ms-immutability-policy-until-date`,
              type: { name: `DateTimeRfc1123` },
            },
            immutabilityPolicyMode: {
              serializedName: `x-ms-immutability-policy-mode`,
              xmlName: `x-ms-immutability-policy-mode`,
              type: {
                name: `Enum`,
                allowedValues: [`Mutable`, `Unlocked`, `Locked`],
              },
            },
          },
        },
      }),
      (_p = {
        serializedName: `Blob_setImmutabilityPolicyExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobSetImmutabilityPolicyExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (vp = {
        serializedName: `Blob_deleteImmutabilityPolicyHeaders`,
        type: {
          name: `Composite`,
          className: `BlobDeleteImmutabilityPolicyHeaders`,
          modelProperties: {
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
          },
        },
      }),
      (yp = {
        serializedName: `Blob_deleteImmutabilityPolicyExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobDeleteImmutabilityPolicyExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (bp = {
        serializedName: `Blob_setLegalHoldHeaders`,
        type: {
          name: `Composite`,
          className: `BlobSetLegalHoldHeaders`,
          modelProperties: {
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            legalHold: {
              serializedName: `x-ms-legal-hold`,
              xmlName: `x-ms-legal-hold`,
              type: { name: `Boolean` },
            },
          },
        },
      }),
      (xp = {
        serializedName: `Blob_setLegalHoldExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobSetLegalHoldExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Sp = {
        serializedName: `Blob_setMetadataHeaders`,
        type: {
          name: `Composite`,
          className: `BlobSetMetadataHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            versionId: {
              serializedName: `x-ms-version-id`,
              xmlName: `x-ms-version-id`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            isServerEncrypted: {
              serializedName: `x-ms-request-server-encrypted`,
              xmlName: `x-ms-request-server-encrypted`,
              type: { name: `Boolean` },
            },
            encryptionKeySha256: {
              serializedName: `x-ms-encryption-key-sha256`,
              xmlName: `x-ms-encryption-key-sha256`,
              type: { name: `String` },
            },
            encryptionScope: {
              serializedName: `x-ms-encryption-scope`,
              xmlName: `x-ms-encryption-scope`,
              type: { name: `String` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Cp = {
        serializedName: `Blob_setMetadataExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobSetMetadataExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (wp = {
        serializedName: `Blob_acquireLeaseHeaders`,
        type: {
          name: `Composite`,
          className: `BlobAcquireLeaseHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            leaseId: {
              serializedName: `x-ms-lease-id`,
              xmlName: `x-ms-lease-id`,
              type: { name: `String` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
          },
        },
      }),
      (Tp = {
        serializedName: `Blob_acquireLeaseExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobAcquireLeaseExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Ep = {
        serializedName: `Blob_releaseLeaseHeaders`,
        type: {
          name: `Composite`,
          className: `BlobReleaseLeaseHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
          },
        },
      }),
      (Dp = {
        serializedName: `Blob_releaseLeaseExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobReleaseLeaseExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Op = {
        serializedName: `Blob_renewLeaseHeaders`,
        type: {
          name: `Composite`,
          className: `BlobRenewLeaseHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            leaseId: {
              serializedName: `x-ms-lease-id`,
              xmlName: `x-ms-lease-id`,
              type: { name: `String` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
          },
        },
      }),
      (kp = {
        serializedName: `Blob_renewLeaseExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobRenewLeaseExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Ap = {
        serializedName: `Blob_changeLeaseHeaders`,
        type: {
          name: `Composite`,
          className: `BlobChangeLeaseHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            leaseId: {
              serializedName: `x-ms-lease-id`,
              xmlName: `x-ms-lease-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
          },
        },
      }),
      (jp = {
        serializedName: `Blob_changeLeaseExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobChangeLeaseExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Mp = {
        serializedName: `Blob_breakLeaseHeaders`,
        type: {
          name: `Composite`,
          className: `BlobBreakLeaseHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            leaseTime: {
              serializedName: `x-ms-lease-time`,
              xmlName: `x-ms-lease-time`,
              type: { name: `Number` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
          },
        },
      }),
      (Np = {
        serializedName: `Blob_breakLeaseExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobBreakLeaseExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Pp = {
        serializedName: `Blob_createSnapshotHeaders`,
        type: {
          name: `Composite`,
          className: `BlobCreateSnapshotHeaders`,
          modelProperties: {
            snapshot: {
              serializedName: `x-ms-snapshot`,
              xmlName: `x-ms-snapshot`,
              type: { name: `String` },
            },
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            versionId: {
              serializedName: `x-ms-version-id`,
              xmlName: `x-ms-version-id`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            isServerEncrypted: {
              serializedName: `x-ms-request-server-encrypted`,
              xmlName: `x-ms-request-server-encrypted`,
              type: { name: `Boolean` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Fp = {
        serializedName: `Blob_createSnapshotExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobCreateSnapshotExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Ip = {
        serializedName: `Blob_startCopyFromURLHeaders`,
        type: {
          name: `Composite`,
          className: `BlobStartCopyFromURLHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            versionId: {
              serializedName: `x-ms-version-id`,
              xmlName: `x-ms-version-id`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            copyId: {
              serializedName: `x-ms-copy-id`,
              xmlName: `x-ms-copy-id`,
              type: { name: `String` },
            },
            copyStatus: {
              serializedName: `x-ms-copy-status`,
              xmlName: `x-ms-copy-status`,
              type: {
                name: `Enum`,
                allowedValues: [`pending`, `success`, `aborted`, `failed`],
              },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Lp = {
        serializedName: `Blob_startCopyFromURLExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobStartCopyFromURLExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
            copySourceErrorCode: {
              serializedName: `x-ms-copy-source-error-code`,
              xmlName: `x-ms-copy-source-error-code`,
              type: { name: `String` },
            },
            copySourceStatusCode: {
              serializedName: `x-ms-copy-source-status-code`,
              xmlName: `x-ms-copy-source-status-code`,
              type: { name: `Number` },
            },
          },
        },
      }),
      (Rp = {
        serializedName: `Blob_copyFromURLHeaders`,
        type: {
          name: `Composite`,
          className: `BlobCopyFromURLHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            versionId: {
              serializedName: `x-ms-version-id`,
              xmlName: `x-ms-version-id`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            copyId: {
              serializedName: `x-ms-copy-id`,
              xmlName: `x-ms-copy-id`,
              type: { name: `String` },
            },
            copyStatus: {
              defaultValue: `success`,
              isConstant: !0,
              serializedName: `x-ms-copy-status`,
              type: { name: `String` },
            },
            contentMD5: {
              serializedName: `content-md5`,
              xmlName: `content-md5`,
              type: { name: `ByteArray` },
            },
            xMsContentCrc64: {
              serializedName: `x-ms-content-crc64`,
              xmlName: `x-ms-content-crc64`,
              type: { name: `ByteArray` },
            },
            encryptionScope: {
              serializedName: `x-ms-encryption-scope`,
              xmlName: `x-ms-encryption-scope`,
              type: { name: `String` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (zp = {
        serializedName: `Blob_copyFromURLExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobCopyFromURLExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
            copySourceErrorCode: {
              serializedName: `x-ms-copy-source-error-code`,
              xmlName: `x-ms-copy-source-error-code`,
              type: { name: `String` },
            },
            copySourceStatusCode: {
              serializedName: `x-ms-copy-source-status-code`,
              xmlName: `x-ms-copy-source-status-code`,
              type: { name: `Number` },
            },
          },
        },
      }),
      (Bp = {
        serializedName: `Blob_abortCopyFromURLHeaders`,
        type: {
          name: `Composite`,
          className: `BlobAbortCopyFromURLHeaders`,
          modelProperties: {
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Vp = {
        serializedName: `Blob_abortCopyFromURLExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobAbortCopyFromURLExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Hp = {
        serializedName: `Blob_setTierHeaders`,
        type: {
          name: `Composite`,
          className: `BlobSetTierHeaders`,
          modelProperties: {
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Up = {
        serializedName: `Blob_setTierExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobSetTierExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Wp = {
        serializedName: `Blob_getAccountInfoHeaders`,
        type: {
          name: `Composite`,
          className: `BlobGetAccountInfoHeaders`,
          modelProperties: {
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            skuName: {
              serializedName: `x-ms-sku-name`,
              xmlName: `x-ms-sku-name`,
              type: {
                name: `Enum`,
                allowedValues: [
                  `Standard_LRS`,
                  `Standard_GRS`,
                  `Standard_RAGRS`,
                  `Standard_ZRS`,
                  `Premium_LRS`,
                ],
              },
            },
            accountKind: {
              serializedName: `x-ms-account-kind`,
              xmlName: `x-ms-account-kind`,
              type: {
                name: `Enum`,
                allowedValues: [
                  `Storage`,
                  `BlobStorage`,
                  `StorageV2`,
                  `FileStorage`,
                  `BlockBlobStorage`,
                ],
              },
            },
            isHierarchicalNamespaceEnabled: {
              serializedName: `x-ms-is-hns-enabled`,
              xmlName: `x-ms-is-hns-enabled`,
              type: { name: `Boolean` },
            },
          },
        },
      }),
      (Gp = {
        serializedName: `Blob_getAccountInfoExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobGetAccountInfoExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Kp = {
        serializedName: `Blob_queryHeaders`,
        type: {
          name: `Composite`,
          className: `BlobQueryHeaders`,
          modelProperties: {
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            metadata: {
              serializedName: `x-ms-meta`,
              headerCollectionPrefix: `x-ms-meta-`,
              xmlName: `x-ms-meta`,
              type: { name: `Dictionary`, value: { type: { name: `String` } } },
            },
            contentLength: {
              serializedName: `content-length`,
              xmlName: `content-length`,
              type: { name: `Number` },
            },
            contentType: {
              serializedName: `content-type`,
              xmlName: `content-type`,
              type: { name: `String` },
            },
            contentRange: {
              serializedName: `content-range`,
              xmlName: `content-range`,
              type: { name: `String` },
            },
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            contentMD5: {
              serializedName: `content-md5`,
              xmlName: `content-md5`,
              type: { name: `ByteArray` },
            },
            contentEncoding: {
              serializedName: `content-encoding`,
              xmlName: `content-encoding`,
              type: { name: `String` },
            },
            cacheControl: {
              serializedName: `cache-control`,
              xmlName: `cache-control`,
              type: { name: `String` },
            },
            contentDisposition: {
              serializedName: `content-disposition`,
              xmlName: `content-disposition`,
              type: { name: `String` },
            },
            contentLanguage: {
              serializedName: `content-language`,
              xmlName: `content-language`,
              type: { name: `String` },
            },
            blobSequenceNumber: {
              serializedName: `x-ms-blob-sequence-number`,
              xmlName: `x-ms-blob-sequence-number`,
              type: { name: `Number` },
            },
            blobType: {
              serializedName: `x-ms-blob-type`,
              xmlName: `x-ms-blob-type`,
              type: {
                name: `Enum`,
                allowedValues: [`BlockBlob`, `PageBlob`, `AppendBlob`],
              },
            },
            copyCompletionTime: {
              serializedName: `x-ms-copy-completion-time`,
              xmlName: `x-ms-copy-completion-time`,
              type: { name: `DateTimeRfc1123` },
            },
            copyStatusDescription: {
              serializedName: `x-ms-copy-status-description`,
              xmlName: `x-ms-copy-status-description`,
              type: { name: `String` },
            },
            copyId: {
              serializedName: `x-ms-copy-id`,
              xmlName: `x-ms-copy-id`,
              type: { name: `String` },
            },
            copyProgress: {
              serializedName: `x-ms-copy-progress`,
              xmlName: `x-ms-copy-progress`,
              type: { name: `String` },
            },
            copySource: {
              serializedName: `x-ms-copy-source`,
              xmlName: `x-ms-copy-source`,
              type: { name: `String` },
            },
            copyStatus: {
              serializedName: `x-ms-copy-status`,
              xmlName: `x-ms-copy-status`,
              type: {
                name: `Enum`,
                allowedValues: [`pending`, `success`, `aborted`, `failed`],
              },
            },
            leaseDuration: {
              serializedName: `x-ms-lease-duration`,
              xmlName: `x-ms-lease-duration`,
              type: { name: `Enum`, allowedValues: [`infinite`, `fixed`] },
            },
            leaseState: {
              serializedName: `x-ms-lease-state`,
              xmlName: `x-ms-lease-state`,
              type: {
                name: `Enum`,
                allowedValues: [
                  `available`,
                  `leased`,
                  `expired`,
                  `breaking`,
                  `broken`,
                ],
              },
            },
            leaseStatus: {
              serializedName: `x-ms-lease-status`,
              xmlName: `x-ms-lease-status`,
              type: { name: `Enum`, allowedValues: [`locked`, `unlocked`] },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            acceptRanges: {
              serializedName: `accept-ranges`,
              xmlName: `accept-ranges`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            blobCommittedBlockCount: {
              serializedName: `x-ms-blob-committed-block-count`,
              xmlName: `x-ms-blob-committed-block-count`,
              type: { name: `Number` },
            },
            isServerEncrypted: {
              serializedName: `x-ms-server-encrypted`,
              xmlName: `x-ms-server-encrypted`,
              type: { name: `Boolean` },
            },
            encryptionKeySha256: {
              serializedName: `x-ms-encryption-key-sha256`,
              xmlName: `x-ms-encryption-key-sha256`,
              type: { name: `String` },
            },
            encryptionScope: {
              serializedName: `x-ms-encryption-scope`,
              xmlName: `x-ms-encryption-scope`,
              type: { name: `String` },
            },
            blobContentMD5: {
              serializedName: `x-ms-blob-content-md5`,
              xmlName: `x-ms-blob-content-md5`,
              type: { name: `ByteArray` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
            contentCrc64: {
              serializedName: `x-ms-content-crc64`,
              xmlName: `x-ms-content-crc64`,
              type: { name: `ByteArray` },
            },
          },
        },
      }),
      (qp = {
        serializedName: `Blob_queryExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobQueryExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Jp = {
        serializedName: `Blob_getTagsHeaders`,
        type: {
          name: `Composite`,
          className: `BlobGetTagsHeaders`,
          modelProperties: {
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Yp = {
        serializedName: `Blob_getTagsExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobGetTagsExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Xp = {
        serializedName: `Blob_setTagsHeaders`,
        type: {
          name: `Composite`,
          className: `BlobSetTagsHeaders`,
          modelProperties: {
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Zp = {
        serializedName: `Blob_setTagsExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlobSetTagsExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Qp = {
        serializedName: `PageBlob_createHeaders`,
        type: {
          name: `Composite`,
          className: `PageBlobCreateHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            contentMD5: {
              serializedName: `content-md5`,
              xmlName: `content-md5`,
              type: { name: `ByteArray` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            versionId: {
              serializedName: `x-ms-version-id`,
              xmlName: `x-ms-version-id`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            isServerEncrypted: {
              serializedName: `x-ms-request-server-encrypted`,
              xmlName: `x-ms-request-server-encrypted`,
              type: { name: `Boolean` },
            },
            encryptionKeySha256: {
              serializedName: `x-ms-encryption-key-sha256`,
              xmlName: `x-ms-encryption-key-sha256`,
              type: { name: `String` },
            },
            encryptionScope: {
              serializedName: `x-ms-encryption-scope`,
              xmlName: `x-ms-encryption-scope`,
              type: { name: `String` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      ($p = {
        serializedName: `PageBlob_createExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `PageBlobCreateExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (em = {
        serializedName: `PageBlob_uploadPagesHeaders`,
        type: {
          name: `Composite`,
          className: `PageBlobUploadPagesHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            contentMD5: {
              serializedName: `content-md5`,
              xmlName: `content-md5`,
              type: { name: `ByteArray` },
            },
            xMsContentCrc64: {
              serializedName: `x-ms-content-crc64`,
              xmlName: `x-ms-content-crc64`,
              type: { name: `ByteArray` },
            },
            blobSequenceNumber: {
              serializedName: `x-ms-blob-sequence-number`,
              xmlName: `x-ms-blob-sequence-number`,
              type: { name: `Number` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            isServerEncrypted: {
              serializedName: `x-ms-request-server-encrypted`,
              xmlName: `x-ms-request-server-encrypted`,
              type: { name: `Boolean` },
            },
            encryptionKeySha256: {
              serializedName: `x-ms-encryption-key-sha256`,
              xmlName: `x-ms-encryption-key-sha256`,
              type: { name: `String` },
            },
            encryptionScope: {
              serializedName: `x-ms-encryption-scope`,
              xmlName: `x-ms-encryption-scope`,
              type: { name: `String` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (tm = {
        serializedName: `PageBlob_uploadPagesExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `PageBlobUploadPagesExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (nm = {
        serializedName: `PageBlob_clearPagesHeaders`,
        type: {
          name: `Composite`,
          className: `PageBlobClearPagesHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            contentMD5: {
              serializedName: `content-md5`,
              xmlName: `content-md5`,
              type: { name: `ByteArray` },
            },
            xMsContentCrc64: {
              serializedName: `x-ms-content-crc64`,
              xmlName: `x-ms-content-crc64`,
              type: { name: `ByteArray` },
            },
            blobSequenceNumber: {
              serializedName: `x-ms-blob-sequence-number`,
              xmlName: `x-ms-blob-sequence-number`,
              type: { name: `Number` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (rm = {
        serializedName: `PageBlob_clearPagesExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `PageBlobClearPagesExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (im = {
        serializedName: `PageBlob_uploadPagesFromURLHeaders`,
        type: {
          name: `Composite`,
          className: `PageBlobUploadPagesFromURLHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            contentMD5: {
              serializedName: `content-md5`,
              xmlName: `content-md5`,
              type: { name: `ByteArray` },
            },
            xMsContentCrc64: {
              serializedName: `x-ms-content-crc64`,
              xmlName: `x-ms-content-crc64`,
              type: { name: `ByteArray` },
            },
            blobSequenceNumber: {
              serializedName: `x-ms-blob-sequence-number`,
              xmlName: `x-ms-blob-sequence-number`,
              type: { name: `Number` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            isServerEncrypted: {
              serializedName: `x-ms-request-server-encrypted`,
              xmlName: `x-ms-request-server-encrypted`,
              type: { name: `Boolean` },
            },
            encryptionKeySha256: {
              serializedName: `x-ms-encryption-key-sha256`,
              xmlName: `x-ms-encryption-key-sha256`,
              type: { name: `String` },
            },
            encryptionScope: {
              serializedName: `x-ms-encryption-scope`,
              xmlName: `x-ms-encryption-scope`,
              type: { name: `String` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (am = {
        serializedName: `PageBlob_uploadPagesFromURLExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `PageBlobUploadPagesFromURLExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
            copySourceErrorCode: {
              serializedName: `x-ms-copy-source-error-code`,
              xmlName: `x-ms-copy-source-error-code`,
              type: { name: `String` },
            },
            copySourceStatusCode: {
              serializedName: `x-ms-copy-source-status-code`,
              xmlName: `x-ms-copy-source-status-code`,
              type: { name: `Number` },
            },
          },
        },
      }),
      (om = {
        serializedName: `PageBlob_getPageRangesHeaders`,
        type: {
          name: `Composite`,
          className: `PageBlobGetPageRangesHeaders`,
          modelProperties: {
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            blobContentLength: {
              serializedName: `x-ms-blob-content-length`,
              xmlName: `x-ms-blob-content-length`,
              type: { name: `Number` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (sm = {
        serializedName: `PageBlob_getPageRangesExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `PageBlobGetPageRangesExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (cm = {
        serializedName: `PageBlob_getPageRangesDiffHeaders`,
        type: {
          name: `Composite`,
          className: `PageBlobGetPageRangesDiffHeaders`,
          modelProperties: {
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            blobContentLength: {
              serializedName: `x-ms-blob-content-length`,
              xmlName: `x-ms-blob-content-length`,
              type: { name: `Number` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (lm = {
        serializedName: `PageBlob_getPageRangesDiffExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `PageBlobGetPageRangesDiffExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (um = {
        serializedName: `PageBlob_resizeHeaders`,
        type: {
          name: `Composite`,
          className: `PageBlobResizeHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            blobSequenceNumber: {
              serializedName: `x-ms-blob-sequence-number`,
              xmlName: `x-ms-blob-sequence-number`,
              type: { name: `Number` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (dm = {
        serializedName: `PageBlob_resizeExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `PageBlobResizeExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (fm = {
        serializedName: `PageBlob_updateSequenceNumberHeaders`,
        type: {
          name: `Composite`,
          className: `PageBlobUpdateSequenceNumberHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            blobSequenceNumber: {
              serializedName: `x-ms-blob-sequence-number`,
              xmlName: `x-ms-blob-sequence-number`,
              type: { name: `Number` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (pm = {
        serializedName: `PageBlob_updateSequenceNumberExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `PageBlobUpdateSequenceNumberExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (mm = {
        serializedName: `PageBlob_copyIncrementalHeaders`,
        type: {
          name: `Composite`,
          className: `PageBlobCopyIncrementalHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            copyId: {
              serializedName: `x-ms-copy-id`,
              xmlName: `x-ms-copy-id`,
              type: { name: `String` },
            },
            copyStatus: {
              serializedName: `x-ms-copy-status`,
              xmlName: `x-ms-copy-status`,
              type: {
                name: `Enum`,
                allowedValues: [`pending`, `success`, `aborted`, `failed`],
              },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (hm = {
        serializedName: `PageBlob_copyIncrementalExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `PageBlobCopyIncrementalExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (gm = {
        serializedName: `AppendBlob_createHeaders`,
        type: {
          name: `Composite`,
          className: `AppendBlobCreateHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            contentMD5: {
              serializedName: `content-md5`,
              xmlName: `content-md5`,
              type: { name: `ByteArray` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            versionId: {
              serializedName: `x-ms-version-id`,
              xmlName: `x-ms-version-id`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            isServerEncrypted: {
              serializedName: `x-ms-request-server-encrypted`,
              xmlName: `x-ms-request-server-encrypted`,
              type: { name: `Boolean` },
            },
            encryptionKeySha256: {
              serializedName: `x-ms-encryption-key-sha256`,
              xmlName: `x-ms-encryption-key-sha256`,
              type: { name: `String` },
            },
            encryptionScope: {
              serializedName: `x-ms-encryption-scope`,
              xmlName: `x-ms-encryption-scope`,
              type: { name: `String` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (_m = {
        serializedName: `AppendBlob_createExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `AppendBlobCreateExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (vm = {
        serializedName: `AppendBlob_appendBlockHeaders`,
        type: {
          name: `Composite`,
          className: `AppendBlobAppendBlockHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            contentMD5: {
              serializedName: `content-md5`,
              xmlName: `content-md5`,
              type: { name: `ByteArray` },
            },
            xMsContentCrc64: {
              serializedName: `x-ms-content-crc64`,
              xmlName: `x-ms-content-crc64`,
              type: { name: `ByteArray` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            blobAppendOffset: {
              serializedName: `x-ms-blob-append-offset`,
              xmlName: `x-ms-blob-append-offset`,
              type: { name: `String` },
            },
            blobCommittedBlockCount: {
              serializedName: `x-ms-blob-committed-block-count`,
              xmlName: `x-ms-blob-committed-block-count`,
              type: { name: `Number` },
            },
            isServerEncrypted: {
              serializedName: `x-ms-request-server-encrypted`,
              xmlName: `x-ms-request-server-encrypted`,
              type: { name: `Boolean` },
            },
            encryptionKeySha256: {
              serializedName: `x-ms-encryption-key-sha256`,
              xmlName: `x-ms-encryption-key-sha256`,
              type: { name: `String` },
            },
            encryptionScope: {
              serializedName: `x-ms-encryption-scope`,
              xmlName: `x-ms-encryption-scope`,
              type: { name: `String` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (ym = {
        serializedName: `AppendBlob_appendBlockExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `AppendBlobAppendBlockExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (bm = {
        serializedName: `AppendBlob_appendBlockFromUrlHeaders`,
        type: {
          name: `Composite`,
          className: `AppendBlobAppendBlockFromUrlHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            contentMD5: {
              serializedName: `content-md5`,
              xmlName: `content-md5`,
              type: { name: `ByteArray` },
            },
            xMsContentCrc64: {
              serializedName: `x-ms-content-crc64`,
              xmlName: `x-ms-content-crc64`,
              type: { name: `ByteArray` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            blobAppendOffset: {
              serializedName: `x-ms-blob-append-offset`,
              xmlName: `x-ms-blob-append-offset`,
              type: { name: `String` },
            },
            blobCommittedBlockCount: {
              serializedName: `x-ms-blob-committed-block-count`,
              xmlName: `x-ms-blob-committed-block-count`,
              type: { name: `Number` },
            },
            encryptionKeySha256: {
              serializedName: `x-ms-encryption-key-sha256`,
              xmlName: `x-ms-encryption-key-sha256`,
              type: { name: `String` },
            },
            encryptionScope: {
              serializedName: `x-ms-encryption-scope`,
              xmlName: `x-ms-encryption-scope`,
              type: { name: `String` },
            },
            isServerEncrypted: {
              serializedName: `x-ms-request-server-encrypted`,
              xmlName: `x-ms-request-server-encrypted`,
              type: { name: `Boolean` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (xm = {
        serializedName: `AppendBlob_appendBlockFromUrlExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `AppendBlobAppendBlockFromUrlExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
            copySourceErrorCode: {
              serializedName: `x-ms-copy-source-error-code`,
              xmlName: `x-ms-copy-source-error-code`,
              type: { name: `String` },
            },
            copySourceStatusCode: {
              serializedName: `x-ms-copy-source-status-code`,
              xmlName: `x-ms-copy-source-status-code`,
              type: { name: `Number` },
            },
          },
        },
      }),
      (Sm = {
        serializedName: `AppendBlob_sealHeaders`,
        type: {
          name: `Composite`,
          className: `AppendBlobSealHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            isSealed: {
              serializedName: `x-ms-blob-sealed`,
              xmlName: `x-ms-blob-sealed`,
              type: { name: `Boolean` },
            },
          },
        },
      }),
      (Cm = {
        serializedName: `AppendBlob_sealExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `AppendBlobSealExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (wm = {
        serializedName: `BlockBlob_uploadHeaders`,
        type: {
          name: `Composite`,
          className: `BlockBlobUploadHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            contentMD5: {
              serializedName: `content-md5`,
              xmlName: `content-md5`,
              type: { name: `ByteArray` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            versionId: {
              serializedName: `x-ms-version-id`,
              xmlName: `x-ms-version-id`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            isServerEncrypted: {
              serializedName: `x-ms-request-server-encrypted`,
              xmlName: `x-ms-request-server-encrypted`,
              type: { name: `Boolean` },
            },
            encryptionKeySha256: {
              serializedName: `x-ms-encryption-key-sha256`,
              xmlName: `x-ms-encryption-key-sha256`,
              type: { name: `String` },
            },
            encryptionScope: {
              serializedName: `x-ms-encryption-scope`,
              xmlName: `x-ms-encryption-scope`,
              type: { name: `String` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Tm = {
        serializedName: `BlockBlob_uploadExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlockBlobUploadExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Em = {
        serializedName: `BlockBlob_putBlobFromUrlHeaders`,
        type: {
          name: `Composite`,
          className: `BlockBlobPutBlobFromUrlHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            contentMD5: {
              serializedName: `content-md5`,
              xmlName: `content-md5`,
              type: { name: `ByteArray` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            versionId: {
              serializedName: `x-ms-version-id`,
              xmlName: `x-ms-version-id`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            isServerEncrypted: {
              serializedName: `x-ms-request-server-encrypted`,
              xmlName: `x-ms-request-server-encrypted`,
              type: { name: `Boolean` },
            },
            encryptionKeySha256: {
              serializedName: `x-ms-encryption-key-sha256`,
              xmlName: `x-ms-encryption-key-sha256`,
              type: { name: `String` },
            },
            encryptionScope: {
              serializedName: `x-ms-encryption-scope`,
              xmlName: `x-ms-encryption-scope`,
              type: { name: `String` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Dm = {
        serializedName: `BlockBlob_putBlobFromUrlExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlockBlobPutBlobFromUrlExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
            copySourceErrorCode: {
              serializedName: `x-ms-copy-source-error-code`,
              xmlName: `x-ms-copy-source-error-code`,
              type: { name: `String` },
            },
            copySourceStatusCode: {
              serializedName: `x-ms-copy-source-status-code`,
              xmlName: `x-ms-copy-source-status-code`,
              type: { name: `Number` },
            },
          },
        },
      }),
      (Om = {
        serializedName: `BlockBlob_stageBlockHeaders`,
        type: {
          name: `Composite`,
          className: `BlockBlobStageBlockHeaders`,
          modelProperties: {
            contentMD5: {
              serializedName: `content-md5`,
              xmlName: `content-md5`,
              type: { name: `ByteArray` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            xMsContentCrc64: {
              serializedName: `x-ms-content-crc64`,
              xmlName: `x-ms-content-crc64`,
              type: { name: `ByteArray` },
            },
            isServerEncrypted: {
              serializedName: `x-ms-request-server-encrypted`,
              xmlName: `x-ms-request-server-encrypted`,
              type: { name: `Boolean` },
            },
            encryptionKeySha256: {
              serializedName: `x-ms-encryption-key-sha256`,
              xmlName: `x-ms-encryption-key-sha256`,
              type: { name: `String` },
            },
            encryptionScope: {
              serializedName: `x-ms-encryption-scope`,
              xmlName: `x-ms-encryption-scope`,
              type: { name: `String` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (km = {
        serializedName: `BlockBlob_stageBlockExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlockBlobStageBlockExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Am = {
        serializedName: `BlockBlob_stageBlockFromURLHeaders`,
        type: {
          name: `Composite`,
          className: `BlockBlobStageBlockFromURLHeaders`,
          modelProperties: {
            contentMD5: {
              serializedName: `content-md5`,
              xmlName: `content-md5`,
              type: { name: `ByteArray` },
            },
            xMsContentCrc64: {
              serializedName: `x-ms-content-crc64`,
              xmlName: `x-ms-content-crc64`,
              type: { name: `ByteArray` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            isServerEncrypted: {
              serializedName: `x-ms-request-server-encrypted`,
              xmlName: `x-ms-request-server-encrypted`,
              type: { name: `Boolean` },
            },
            encryptionKeySha256: {
              serializedName: `x-ms-encryption-key-sha256`,
              xmlName: `x-ms-encryption-key-sha256`,
              type: { name: `String` },
            },
            encryptionScope: {
              serializedName: `x-ms-encryption-scope`,
              xmlName: `x-ms-encryption-scope`,
              type: { name: `String` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (jm = {
        serializedName: `BlockBlob_stageBlockFromURLExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlockBlobStageBlockFromURLExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
            copySourceErrorCode: {
              serializedName: `x-ms-copy-source-error-code`,
              xmlName: `x-ms-copy-source-error-code`,
              type: { name: `String` },
            },
            copySourceStatusCode: {
              serializedName: `x-ms-copy-source-status-code`,
              xmlName: `x-ms-copy-source-status-code`,
              type: { name: `Number` },
            },
          },
        },
      }),
      (Mm = {
        serializedName: `BlockBlob_commitBlockListHeaders`,
        type: {
          name: `Composite`,
          className: `BlockBlobCommitBlockListHeaders`,
          modelProperties: {
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            contentMD5: {
              serializedName: `content-md5`,
              xmlName: `content-md5`,
              type: { name: `ByteArray` },
            },
            xMsContentCrc64: {
              serializedName: `x-ms-content-crc64`,
              xmlName: `x-ms-content-crc64`,
              type: { name: `ByteArray` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            versionId: {
              serializedName: `x-ms-version-id`,
              xmlName: `x-ms-version-id`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            isServerEncrypted: {
              serializedName: `x-ms-request-server-encrypted`,
              xmlName: `x-ms-request-server-encrypted`,
              type: { name: `Boolean` },
            },
            encryptionKeySha256: {
              serializedName: `x-ms-encryption-key-sha256`,
              xmlName: `x-ms-encryption-key-sha256`,
              type: { name: `String` },
            },
            encryptionScope: {
              serializedName: `x-ms-encryption-scope`,
              xmlName: `x-ms-encryption-scope`,
              type: { name: `String` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Nm = {
        serializedName: `BlockBlob_commitBlockListExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlockBlobCommitBlockListExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Pm = {
        serializedName: `BlockBlob_getBlockListHeaders`,
        type: {
          name: `Composite`,
          className: `BlockBlobGetBlockListHeaders`,
          modelProperties: {
            lastModified: {
              serializedName: `last-modified`,
              xmlName: `last-modified`,
              type: { name: `DateTimeRfc1123` },
            },
            etag: {
              serializedName: `etag`,
              xmlName: `etag`,
              type: { name: `String` },
            },
            contentType: {
              serializedName: `content-type`,
              xmlName: `content-type`,
              type: { name: `String` },
            },
            blobContentLength: {
              serializedName: `x-ms-blob-content-length`,
              xmlName: `x-ms-blob-content-length`,
              type: { name: `Number` },
            },
            clientRequestId: {
              serializedName: `x-ms-client-request-id`,
              xmlName: `x-ms-client-request-id`,
              type: { name: `String` },
            },
            requestId: {
              serializedName: `x-ms-request-id`,
              xmlName: `x-ms-request-id`,
              type: { name: `String` },
            },
            version: {
              serializedName: `x-ms-version`,
              xmlName: `x-ms-version`,
              type: { name: `String` },
            },
            date: {
              serializedName: `date`,
              xmlName: `date`,
              type: { name: `DateTimeRfc1123` },
            },
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }),
      (Fm = {
        serializedName: `BlockBlob_getBlockListExceptionHeaders`,
        type: {
          name: `Composite`,
          className: `BlockBlobGetBlockListExceptionHeaders`,
          modelProperties: {
            errorCode: {
              serializedName: `x-ms-error-code`,
              xmlName: `x-ms-error-code`,
              type: { name: `String` },
            },
          },
        },
      }));
  }))();
}
var Lm,
  Rm,
  zm,
  G,
  Bm,
  Vm,
  K,
  q,
  J,
  Y,
  Hm,
  Um,
  Wm,
  Gm,
  Km,
  qm,
  Jm,
  Ym,
  Xm,
  Zm,
  Qm,
  $m,
  eh,
  th,
  nh,
  rh,
  ih,
  ah,
  oh,
  sh,
  ch,
  lh,
  uh,
  dh,
  fh,
  ph,
  mh,
  hh,
  gh,
  _h,
  vh,
  yh,
  bh,
  xh,
  Sh,
  Ch,
  wh,
  Th,
  Eh,
  Dh,
  Oh,
  kh,
  Ah,
  jh,
  Mh,
  Nh,
  Ph,
  Fh,
  Ih,
  Lh,
  Rh,
  zh,
  Bh,
  Vh,
  Hh,
  Uh,
  Wh,
  Gh,
  Kh,
  qh,
  Jh,
  Yh,
  Xh,
  Zh,
  Qh,
  $h,
  eg,
  tg,
  ng,
  rg,
  ig,
  ag,
  og,
  sg,
  cg,
  lg,
  ug,
  dg,
  fg,
  pg,
  mg,
  hg,
  gg,
  _g,
  vg,
  yg,
  bg,
  xg,
  Sg,
  Cg,
  wg,
  Tg,
  Eg,
  Dg,
  Og,
  kg,
  Ag,
  jg,
  Mg,
  Ng,
  Pg,
  Fg,
  Ig,
  Lg,
  Rg,
  zg,
  Bg,
  Vg,
  Hg,
  Ug,
  Wg,
  Gg,
  Kg,
  qg,
  Jg,
  Yg,
  Xg,
  Zg,
  Qg,
  $g,
  e_,
  t_,
  n_,
  r_,
  i_,
  a_,
  o_,
  s_,
  c_,
  l_,
  u_,
  d_,
  f_,
  p_,
  m_,
  h_,
  g_,
  __,
  v_,
  y_;
function b_() {
  return (b_ = e(() => {
    (Im(),
      (Lm = {
        parameterPath: [`options`, `contentType`],
        mapper: {
          defaultValue: `application/xml`,
          isConstant: !0,
          serializedName: `Content-Type`,
          type: { name: `String` },
        },
      }),
      (Rm = { parameterPath: `blobServiceProperties`, mapper: yd }),
      (zm = {
        parameterPath: `accept`,
        mapper: {
          defaultValue: `application/xml`,
          isConstant: !0,
          serializedName: `Accept`,
          type: { name: `String` },
        },
      }),
      (G = {
        parameterPath: `url`,
        mapper: {
          serializedName: `url`,
          required: !0,
          xmlName: `url`,
          type: { name: `String` },
        },
        skipEncoding: !0,
      }),
      (Bm = {
        parameterPath: `restype`,
        mapper: {
          defaultValue: `service`,
          isConstant: !0,
          serializedName: `restype`,
          type: { name: `String` },
        },
      }),
      (Vm = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `properties`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (K = {
        parameterPath: [`options`, `timeoutInSeconds`],
        mapper: {
          constraints: { InclusiveMinimum: 0 },
          serializedName: `timeout`,
          xmlName: `timeout`,
          type: { name: `Number` },
        },
      }),
      (q = {
        parameterPath: `version`,
        mapper: {
          defaultValue: `2026-02-06`,
          isConstant: !0,
          serializedName: `x-ms-version`,
          type: { name: `String` },
        },
      }),
      (J = {
        parameterPath: [`options`, `requestId`],
        mapper: {
          serializedName: `x-ms-client-request-id`,
          xmlName: `x-ms-client-request-id`,
          type: { name: `String` },
        },
      }),
      (Y = {
        parameterPath: `accept`,
        mapper: {
          defaultValue: `application/xml`,
          isConstant: !0,
          serializedName: `Accept`,
          type: { name: `String` },
        },
      }),
      (Hm = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `stats`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (Um = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `list`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (Wm = {
        parameterPath: [`options`, `prefix`],
        mapper: {
          serializedName: `prefix`,
          xmlName: `prefix`,
          type: { name: `String` },
        },
      }),
      (Gm = {
        parameterPath: [`options`, `marker`],
        mapper: {
          serializedName: `marker`,
          xmlName: `marker`,
          type: { name: `String` },
        },
      }),
      (Km = {
        parameterPath: [`options`, `maxPageSize`],
        mapper: {
          constraints: { InclusiveMinimum: 1 },
          serializedName: `maxresults`,
          xmlName: `maxresults`,
          type: { name: `Number` },
        },
      }),
      (qm = {
        parameterPath: [`options`, `include`],
        mapper: {
          serializedName: `include`,
          xmlName: `include`,
          xmlElementName: `ListContainersIncludeType`,
          type: {
            name: `Sequence`,
            element: {
              type: {
                name: `Enum`,
                allowedValues: [`metadata`, `deleted`, `system`],
              },
            },
          },
        },
        collectionFormat: `CSV`,
      }),
      (Jm = { parameterPath: `keyInfo`, mapper: Ad }),
      (Ym = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `userdelegationkey`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (Xm = {
        parameterPath: `restype`,
        mapper: {
          defaultValue: `account`,
          isConstant: !0,
          serializedName: `restype`,
          type: { name: `String` },
        },
      }),
      (Zm = {
        parameterPath: `body`,
        mapper: {
          serializedName: `body`,
          required: !0,
          xmlName: `body`,
          type: { name: `Stream` },
        },
      }),
      (Qm = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `batch`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      ($m = {
        parameterPath: `contentLength`,
        mapper: {
          serializedName: `Content-Length`,
          required: !0,
          xmlName: `Content-Length`,
          type: { name: `Number` },
        },
      }),
      (eh = {
        parameterPath: `multipartContentType`,
        mapper: {
          serializedName: `Content-Type`,
          required: !0,
          xmlName: `Content-Type`,
          type: { name: `String` },
        },
      }),
      (th = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `blobs`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (nh = {
        parameterPath: [`options`, `where`],
        mapper: {
          serializedName: `where`,
          xmlName: `where`,
          type: { name: `String` },
        },
      }),
      (rh = {
        parameterPath: `restype`,
        mapper: {
          defaultValue: `container`,
          isConstant: !0,
          serializedName: `restype`,
          type: { name: `String` },
        },
      }),
      (ih = {
        parameterPath: [`options`, `metadata`],
        mapper: {
          serializedName: `x-ms-meta`,
          xmlName: `x-ms-meta`,
          headerCollectionPrefix: `x-ms-meta-`,
          type: { name: `Dictionary`, value: { type: { name: `String` } } },
        },
      }),
      (ah = {
        parameterPath: [`options`, `access`],
        mapper: {
          serializedName: `x-ms-blob-public-access`,
          xmlName: `x-ms-blob-public-access`,
          type: { name: `Enum`, allowedValues: [`container`, `blob`] },
        },
      }),
      (oh = {
        parameterPath: [
          `options`,
          `containerEncryptionScope`,
          `defaultEncryptionScope`,
        ],
        mapper: {
          serializedName: `x-ms-default-encryption-scope`,
          xmlName: `x-ms-default-encryption-scope`,
          type: { name: `String` },
        },
      }),
      (sh = {
        parameterPath: [
          `options`,
          `containerEncryptionScope`,
          `preventEncryptionScopeOverride`,
        ],
        mapper: {
          serializedName: `x-ms-deny-encryption-scope-override`,
          xmlName: `x-ms-deny-encryption-scope-override`,
          type: { name: `Boolean` },
        },
      }),
      (ch = {
        parameterPath: [`options`, `leaseAccessConditions`, `leaseId`],
        mapper: {
          serializedName: `x-ms-lease-id`,
          xmlName: `x-ms-lease-id`,
          type: { name: `String` },
        },
      }),
      (lh = {
        parameterPath: [
          `options`,
          `modifiedAccessConditions`,
          `ifModifiedSince`,
        ],
        mapper: {
          serializedName: `If-Modified-Since`,
          xmlName: `If-Modified-Since`,
          type: { name: `DateTimeRfc1123` },
        },
      }),
      (uh = {
        parameterPath: [
          `options`,
          `modifiedAccessConditions`,
          `ifUnmodifiedSince`,
        ],
        mapper: {
          serializedName: `If-Unmodified-Since`,
          xmlName: `If-Unmodified-Since`,
          type: { name: `DateTimeRfc1123` },
        },
      }),
      (dh = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `metadata`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (fh = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `acl`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (ph = {
        parameterPath: [`options`, `containerAcl`],
        mapper: {
          serializedName: `containerAcl`,
          xmlName: `SignedIdentifiers`,
          xmlIsWrapped: !0,
          xmlElementName: `SignedIdentifier`,
          type: {
            name: `Sequence`,
            element: {
              type: { name: `Composite`, className: `SignedIdentifier` },
            },
          },
        },
      }),
      (mh = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `undelete`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (hh = {
        parameterPath: [`options`, `deletedContainerName`],
        mapper: {
          serializedName: `x-ms-deleted-container-name`,
          xmlName: `x-ms-deleted-container-name`,
          type: { name: `String` },
        },
      }),
      (gh = {
        parameterPath: [`options`, `deletedContainerVersion`],
        mapper: {
          serializedName: `x-ms-deleted-container-version`,
          xmlName: `x-ms-deleted-container-version`,
          type: { name: `String` },
        },
      }),
      (_h = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `rename`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (vh = {
        parameterPath: `sourceContainerName`,
        mapper: {
          serializedName: `x-ms-source-container-name`,
          required: !0,
          xmlName: `x-ms-source-container-name`,
          type: { name: `String` },
        },
      }),
      (yh = {
        parameterPath: [`options`, `sourceLeaseId`],
        mapper: {
          serializedName: `x-ms-source-lease-id`,
          xmlName: `x-ms-source-lease-id`,
          type: { name: `String` },
        },
      }),
      (bh = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `lease`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (xh = {
        parameterPath: `action`,
        mapper: {
          defaultValue: `acquire`,
          isConstant: !0,
          serializedName: `x-ms-lease-action`,
          type: { name: `String` },
        },
      }),
      (Sh = {
        parameterPath: [`options`, `duration`],
        mapper: {
          serializedName: `x-ms-lease-duration`,
          xmlName: `x-ms-lease-duration`,
          type: { name: `Number` },
        },
      }),
      (Ch = {
        parameterPath: [`options`, `proposedLeaseId`],
        mapper: {
          serializedName: `x-ms-proposed-lease-id`,
          xmlName: `x-ms-proposed-lease-id`,
          type: { name: `String` },
        },
      }),
      (wh = {
        parameterPath: `action`,
        mapper: {
          defaultValue: `release`,
          isConstant: !0,
          serializedName: `x-ms-lease-action`,
          type: { name: `String` },
        },
      }),
      (Th = {
        parameterPath: `leaseId`,
        mapper: {
          serializedName: `x-ms-lease-id`,
          required: !0,
          xmlName: `x-ms-lease-id`,
          type: { name: `String` },
        },
      }),
      (Eh = {
        parameterPath: `action`,
        mapper: {
          defaultValue: `renew`,
          isConstant: !0,
          serializedName: `x-ms-lease-action`,
          type: { name: `String` },
        },
      }),
      (Dh = {
        parameterPath: `action`,
        mapper: {
          defaultValue: `break`,
          isConstant: !0,
          serializedName: `x-ms-lease-action`,
          type: { name: `String` },
        },
      }),
      (Oh = {
        parameterPath: [`options`, `breakPeriod`],
        mapper: {
          serializedName: `x-ms-lease-break-period`,
          xmlName: `x-ms-lease-break-period`,
          type: { name: `Number` },
        },
      }),
      (kh = {
        parameterPath: `action`,
        mapper: {
          defaultValue: `change`,
          isConstant: !0,
          serializedName: `x-ms-lease-action`,
          type: { name: `String` },
        },
      }),
      (Ah = {
        parameterPath: `proposedLeaseId`,
        mapper: {
          serializedName: `x-ms-proposed-lease-id`,
          required: !0,
          xmlName: `x-ms-proposed-lease-id`,
          type: { name: `String` },
        },
      }),
      (jh = {
        parameterPath: [`options`, `include`],
        mapper: {
          serializedName: `include`,
          xmlName: `include`,
          xmlElementName: `ListBlobsIncludeItem`,
          type: {
            name: `Sequence`,
            element: {
              type: {
                name: `Enum`,
                allowedValues: [
                  `copy`,
                  `deleted`,
                  `metadata`,
                  `snapshots`,
                  `uncommittedblobs`,
                  `versions`,
                  `tags`,
                  `immutabilitypolicy`,
                  `legalhold`,
                  `deletedwithversions`,
                ],
              },
            },
          },
        },
        collectionFormat: `CSV`,
      }),
      (Mh = {
        parameterPath: [`options`, `startFrom`],
        mapper: {
          serializedName: `startFrom`,
          xmlName: `startFrom`,
          type: { name: `String` },
        },
      }),
      (Nh = {
        parameterPath: `delimiter`,
        mapper: {
          serializedName: `delimiter`,
          required: !0,
          xmlName: `delimiter`,
          type: { name: `String` },
        },
      }),
      (Ph = {
        parameterPath: [`options`, `snapshot`],
        mapper: {
          serializedName: `snapshot`,
          xmlName: `snapshot`,
          type: { name: `String` },
        },
      }),
      (Fh = {
        parameterPath: [`options`, `versionId`],
        mapper: {
          serializedName: `versionid`,
          xmlName: `versionid`,
          type: { name: `String` },
        },
      }),
      (Ih = {
        parameterPath: [`options`, `range`],
        mapper: {
          serializedName: `x-ms-range`,
          xmlName: `x-ms-range`,
          type: { name: `String` },
        },
      }),
      (Lh = {
        parameterPath: [`options`, `rangeGetContentMD5`],
        mapper: {
          serializedName: `x-ms-range-get-content-md5`,
          xmlName: `x-ms-range-get-content-md5`,
          type: { name: `Boolean` },
        },
      }),
      (Rh = {
        parameterPath: [`options`, `rangeGetContentCRC64`],
        mapper: {
          serializedName: `x-ms-range-get-content-crc64`,
          xmlName: `x-ms-range-get-content-crc64`,
          type: { name: `Boolean` },
        },
      }),
      (zh = {
        parameterPath: [`options`, `cpkInfo`, `encryptionKey`],
        mapper: {
          serializedName: `x-ms-encryption-key`,
          xmlName: `x-ms-encryption-key`,
          type: { name: `String` },
        },
      }),
      (Bh = {
        parameterPath: [`options`, `cpkInfo`, `encryptionKeySha256`],
        mapper: {
          serializedName: `x-ms-encryption-key-sha256`,
          xmlName: `x-ms-encryption-key-sha256`,
          type: { name: `String` },
        },
      }),
      (Vh = {
        parameterPath: [`options`, `cpkInfo`, `encryptionAlgorithm`],
        mapper: {
          serializedName: `x-ms-encryption-algorithm`,
          xmlName: `x-ms-encryption-algorithm`,
          type: { name: `String` },
        },
      }),
      (Hh = {
        parameterPath: [`options`, `modifiedAccessConditions`, `ifMatch`],
        mapper: {
          serializedName: `If-Match`,
          xmlName: `If-Match`,
          type: { name: `String` },
        },
      }),
      (Uh = {
        parameterPath: [`options`, `modifiedAccessConditions`, `ifNoneMatch`],
        mapper: {
          serializedName: `If-None-Match`,
          xmlName: `If-None-Match`,
          type: { name: `String` },
        },
      }),
      (Wh = {
        parameterPath: [`options`, `modifiedAccessConditions`, `ifTags`],
        mapper: {
          serializedName: `x-ms-if-tags`,
          xmlName: `x-ms-if-tags`,
          type: { name: `String` },
        },
      }),
      (Gh = {
        parameterPath: [`options`, `deleteSnapshots`],
        mapper: {
          serializedName: `x-ms-delete-snapshots`,
          xmlName: `x-ms-delete-snapshots`,
          type: { name: `Enum`, allowedValues: [`include`, `only`] },
        },
      }),
      (Kh = {
        parameterPath: [`options`, `blobDeleteType`],
        mapper: {
          serializedName: `deletetype`,
          xmlName: `deletetype`,
          type: { name: `String` },
        },
      }),
      (qh = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `expiry`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (Jh = {
        parameterPath: `expiryOptions`,
        mapper: {
          serializedName: `x-ms-expiry-option`,
          required: !0,
          xmlName: `x-ms-expiry-option`,
          type: { name: `String` },
        },
      }),
      (Yh = {
        parameterPath: [`options`, `expiresOn`],
        mapper: {
          serializedName: `x-ms-expiry-time`,
          xmlName: `x-ms-expiry-time`,
          type: { name: `String` },
        },
      }),
      (Xh = {
        parameterPath: [`options`, `blobHttpHeaders`, `blobCacheControl`],
        mapper: {
          serializedName: `x-ms-blob-cache-control`,
          xmlName: `x-ms-blob-cache-control`,
          type: { name: `String` },
        },
      }),
      (Zh = {
        parameterPath: [`options`, `blobHttpHeaders`, `blobContentType`],
        mapper: {
          serializedName: `x-ms-blob-content-type`,
          xmlName: `x-ms-blob-content-type`,
          type: { name: `String` },
        },
      }),
      (Qh = {
        parameterPath: [`options`, `blobHttpHeaders`, `blobContentMD5`],
        mapper: {
          serializedName: `x-ms-blob-content-md5`,
          xmlName: `x-ms-blob-content-md5`,
          type: { name: `ByteArray` },
        },
      }),
      ($h = {
        parameterPath: [`options`, `blobHttpHeaders`, `blobContentEncoding`],
        mapper: {
          serializedName: `x-ms-blob-content-encoding`,
          xmlName: `x-ms-blob-content-encoding`,
          type: { name: `String` },
        },
      }),
      (eg = {
        parameterPath: [`options`, `blobHttpHeaders`, `blobContentLanguage`],
        mapper: {
          serializedName: `x-ms-blob-content-language`,
          xmlName: `x-ms-blob-content-language`,
          type: { name: `String` },
        },
      }),
      (tg = {
        parameterPath: [`options`, `blobHttpHeaders`, `blobContentDisposition`],
        mapper: {
          serializedName: `x-ms-blob-content-disposition`,
          xmlName: `x-ms-blob-content-disposition`,
          type: { name: `String` },
        },
      }),
      (ng = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `immutabilityPolicies`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (rg = {
        parameterPath: [`options`, `immutabilityPolicyExpiry`],
        mapper: {
          serializedName: `x-ms-immutability-policy-until-date`,
          xmlName: `x-ms-immutability-policy-until-date`,
          type: { name: `DateTimeRfc1123` },
        },
      }),
      (ig = {
        parameterPath: [`options`, `immutabilityPolicyMode`],
        mapper: {
          serializedName: `x-ms-immutability-policy-mode`,
          xmlName: `x-ms-immutability-policy-mode`,
          type: {
            name: `Enum`,
            allowedValues: [`Mutable`, `Unlocked`, `Locked`],
          },
        },
      }),
      (ag = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `legalhold`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (og = {
        parameterPath: `legalHold`,
        mapper: {
          serializedName: `x-ms-legal-hold`,
          required: !0,
          xmlName: `x-ms-legal-hold`,
          type: { name: `Boolean` },
        },
      }),
      (sg = {
        parameterPath: [`options`, `encryptionScope`],
        mapper: {
          serializedName: `x-ms-encryption-scope`,
          xmlName: `x-ms-encryption-scope`,
          type: { name: `String` },
        },
      }),
      (cg = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `snapshot`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (lg = {
        parameterPath: [`options`, `tier`],
        mapper: {
          serializedName: `x-ms-access-tier`,
          xmlName: `x-ms-access-tier`,
          type: {
            name: `Enum`,
            allowedValues: [
              `P4`,
              `P6`,
              `P10`,
              `P15`,
              `P20`,
              `P30`,
              `P40`,
              `P50`,
              `P60`,
              `P70`,
              `P80`,
              `Hot`,
              `Cool`,
              `Archive`,
              `Cold`,
            ],
          },
        },
      }),
      (ug = {
        parameterPath: [`options`, `rehydratePriority`],
        mapper: {
          serializedName: `x-ms-rehydrate-priority`,
          xmlName: `x-ms-rehydrate-priority`,
          type: { name: `Enum`, allowedValues: [`High`, `Standard`] },
        },
      }),
      (dg = {
        parameterPath: [
          `options`,
          `sourceModifiedAccessConditions`,
          `sourceIfModifiedSince`,
        ],
        mapper: {
          serializedName: `x-ms-source-if-modified-since`,
          xmlName: `x-ms-source-if-modified-since`,
          type: { name: `DateTimeRfc1123` },
        },
      }),
      (fg = {
        parameterPath: [
          `options`,
          `sourceModifiedAccessConditions`,
          `sourceIfUnmodifiedSince`,
        ],
        mapper: {
          serializedName: `x-ms-source-if-unmodified-since`,
          xmlName: `x-ms-source-if-unmodified-since`,
          type: { name: `DateTimeRfc1123` },
        },
      }),
      (pg = {
        parameterPath: [
          `options`,
          `sourceModifiedAccessConditions`,
          `sourceIfMatch`,
        ],
        mapper: {
          serializedName: `x-ms-source-if-match`,
          xmlName: `x-ms-source-if-match`,
          type: { name: `String` },
        },
      }),
      (mg = {
        parameterPath: [
          `options`,
          `sourceModifiedAccessConditions`,
          `sourceIfNoneMatch`,
        ],
        mapper: {
          serializedName: `x-ms-source-if-none-match`,
          xmlName: `x-ms-source-if-none-match`,
          type: { name: `String` },
        },
      }),
      (hg = {
        parameterPath: [
          `options`,
          `sourceModifiedAccessConditions`,
          `sourceIfTags`,
        ],
        mapper: {
          serializedName: `x-ms-source-if-tags`,
          xmlName: `x-ms-source-if-tags`,
          type: { name: `String` },
        },
      }),
      (gg = {
        parameterPath: `copySource`,
        mapper: {
          serializedName: `x-ms-copy-source`,
          required: !0,
          xmlName: `x-ms-copy-source`,
          type: { name: `String` },
        },
      }),
      (_g = {
        parameterPath: [`options`, `blobTagsString`],
        mapper: {
          serializedName: `x-ms-tags`,
          xmlName: `x-ms-tags`,
          type: { name: `String` },
        },
      }),
      (vg = {
        parameterPath: [`options`, `sealBlob`],
        mapper: {
          serializedName: `x-ms-seal-blob`,
          xmlName: `x-ms-seal-blob`,
          type: { name: `Boolean` },
        },
      }),
      (yg = {
        parameterPath: [`options`, `legalHold`],
        mapper: {
          serializedName: `x-ms-legal-hold`,
          xmlName: `x-ms-legal-hold`,
          type: { name: `Boolean` },
        },
      }),
      (bg = {
        parameterPath: `xMsRequiresSync`,
        mapper: {
          defaultValue: `true`,
          isConstant: !0,
          serializedName: `x-ms-requires-sync`,
          type: { name: `String` },
        },
      }),
      (xg = {
        parameterPath: [`options`, `sourceContentMD5`],
        mapper: {
          serializedName: `x-ms-source-content-md5`,
          xmlName: `x-ms-source-content-md5`,
          type: { name: `ByteArray` },
        },
      }),
      (Sg = {
        parameterPath: [`options`, `copySourceAuthorization`],
        mapper: {
          serializedName: `x-ms-copy-source-authorization`,
          xmlName: `x-ms-copy-source-authorization`,
          type: { name: `String` },
        },
      }),
      (Cg = {
        parameterPath: [`options`, `copySourceTags`],
        mapper: {
          serializedName: `x-ms-copy-source-tag-option`,
          xmlName: `x-ms-copy-source-tag-option`,
          type: { name: `Enum`, allowedValues: [`REPLACE`, `COPY`] },
        },
      }),
      (wg = {
        parameterPath: [`options`, `fileRequestIntent`],
        mapper: {
          serializedName: `x-ms-file-request-intent`,
          xmlName: `x-ms-file-request-intent`,
          type: { name: `String` },
        },
      }),
      (Tg = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `copy`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (Eg = {
        parameterPath: `copyActionAbortConstant`,
        mapper: {
          defaultValue: `abort`,
          isConstant: !0,
          serializedName: `x-ms-copy-action`,
          type: { name: `String` },
        },
      }),
      (Dg = {
        parameterPath: `copyId`,
        mapper: {
          serializedName: `copyid`,
          required: !0,
          xmlName: `copyid`,
          type: { name: `String` },
        },
      }),
      (Og = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `tier`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (kg = {
        parameterPath: `tier`,
        mapper: {
          serializedName: `x-ms-access-tier`,
          required: !0,
          xmlName: `x-ms-access-tier`,
          type: {
            name: `Enum`,
            allowedValues: [
              `P4`,
              `P6`,
              `P10`,
              `P15`,
              `P20`,
              `P30`,
              `P40`,
              `P50`,
              `P60`,
              `P70`,
              `P80`,
              `Hot`,
              `Cool`,
              `Archive`,
              `Cold`,
            ],
          },
        },
      }),
      (Ag = { parameterPath: [`options`, `queryRequest`], mapper: Qd }),
      (jg = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `query`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (Mg = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `tags`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (Ng = {
        parameterPath: [
          `options`,
          `blobModifiedAccessConditions`,
          `ifModifiedSince`,
        ],
        mapper: {
          serializedName: `x-ms-blob-if-modified-since`,
          xmlName: `x-ms-blob-if-modified-since`,
          type: { name: `DateTimeRfc1123` },
        },
      }),
      (Pg = {
        parameterPath: [
          `options`,
          `blobModifiedAccessConditions`,
          `ifUnmodifiedSince`,
        ],
        mapper: {
          serializedName: `x-ms-blob-if-unmodified-since`,
          xmlName: `x-ms-blob-if-unmodified-since`,
          type: { name: `DateTimeRfc1123` },
        },
      }),
      (Fg = {
        parameterPath: [`options`, `blobModifiedAccessConditions`, `ifMatch`],
        mapper: {
          serializedName: `x-ms-blob-if-match`,
          xmlName: `x-ms-blob-if-match`,
          type: { name: `String` },
        },
      }),
      (Ig = {
        parameterPath: [
          `options`,
          `blobModifiedAccessConditions`,
          `ifNoneMatch`,
        ],
        mapper: {
          serializedName: `x-ms-blob-if-none-match`,
          xmlName: `x-ms-blob-if-none-match`,
          type: { name: `String` },
        },
      }),
      (Lg = { parameterPath: [`options`, `tags`], mapper: Pd }),
      (Rg = {
        parameterPath: [`options`, `transactionalContentMD5`],
        mapper: {
          serializedName: `Content-MD5`,
          xmlName: `Content-MD5`,
          type: { name: `ByteArray` },
        },
      }),
      (zg = {
        parameterPath: [`options`, `transactionalContentCrc64`],
        mapper: {
          serializedName: `x-ms-content-crc64`,
          xmlName: `x-ms-content-crc64`,
          type: { name: `ByteArray` },
        },
      }),
      (Bg = {
        parameterPath: `blobType`,
        mapper: {
          defaultValue: `PageBlob`,
          isConstant: !0,
          serializedName: `x-ms-blob-type`,
          type: { name: `String` },
        },
      }),
      (Vg = {
        parameterPath: `blobContentLength`,
        mapper: {
          serializedName: `x-ms-blob-content-length`,
          required: !0,
          xmlName: `x-ms-blob-content-length`,
          type: { name: `Number` },
        },
      }),
      (Hg = {
        parameterPath: [`options`, `blobSequenceNumber`],
        mapper: {
          defaultValue: 0,
          serializedName: `x-ms-blob-sequence-number`,
          xmlName: `x-ms-blob-sequence-number`,
          type: { name: `Number` },
        },
      }),
      (Ug = {
        parameterPath: [`options`, `contentType`],
        mapper: {
          defaultValue: `application/octet-stream`,
          isConstant: !0,
          serializedName: `Content-Type`,
          type: { name: `String` },
        },
      }),
      (Wg = {
        parameterPath: `body`,
        mapper: {
          serializedName: `body`,
          required: !0,
          xmlName: `body`,
          type: { name: `Stream` },
        },
      }),
      (Gg = {
        parameterPath: `accept`,
        mapper: {
          defaultValue: `application/xml`,
          isConstant: !0,
          serializedName: `Accept`,
          type: { name: `String` },
        },
      }),
      (Kg = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `page`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (qg = {
        parameterPath: `pageWrite`,
        mapper: {
          defaultValue: `update`,
          isConstant: !0,
          serializedName: `x-ms-page-write`,
          type: { name: `String` },
        },
      }),
      (Jg = {
        parameterPath: [
          `options`,
          `sequenceNumberAccessConditions`,
          `ifSequenceNumberLessThanOrEqualTo`,
        ],
        mapper: {
          serializedName: `x-ms-if-sequence-number-le`,
          xmlName: `x-ms-if-sequence-number-le`,
          type: { name: `Number` },
        },
      }),
      (Yg = {
        parameterPath: [
          `options`,
          `sequenceNumberAccessConditions`,
          `ifSequenceNumberLessThan`,
        ],
        mapper: {
          serializedName: `x-ms-if-sequence-number-lt`,
          xmlName: `x-ms-if-sequence-number-lt`,
          type: { name: `Number` },
        },
      }),
      (Xg = {
        parameterPath: [
          `options`,
          `sequenceNumberAccessConditions`,
          `ifSequenceNumberEqualTo`,
        ],
        mapper: {
          serializedName: `x-ms-if-sequence-number-eq`,
          xmlName: `x-ms-if-sequence-number-eq`,
          type: { name: `Number` },
        },
      }),
      (Zg = {
        parameterPath: `pageWrite`,
        mapper: {
          defaultValue: `clear`,
          isConstant: !0,
          serializedName: `x-ms-page-write`,
          type: { name: `String` },
        },
      }),
      (Qg = {
        parameterPath: `sourceUrl`,
        mapper: {
          serializedName: `x-ms-copy-source`,
          required: !0,
          xmlName: `x-ms-copy-source`,
          type: { name: `String` },
        },
      }),
      ($g = {
        parameterPath: `sourceRange`,
        mapper: {
          serializedName: `x-ms-source-range`,
          required: !0,
          xmlName: `x-ms-source-range`,
          type: { name: `String` },
        },
      }),
      (e_ = {
        parameterPath: [`options`, `sourceContentCrc64`],
        mapper: {
          serializedName: `x-ms-source-content-crc64`,
          xmlName: `x-ms-source-content-crc64`,
          type: { name: `ByteArray` },
        },
      }),
      (t_ = {
        parameterPath: `range`,
        mapper: {
          serializedName: `x-ms-range`,
          required: !0,
          xmlName: `x-ms-range`,
          type: { name: `String` },
        },
      }),
      (n_ = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `pagelist`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (r_ = {
        parameterPath: [`options`, `prevsnapshot`],
        mapper: {
          serializedName: `prevsnapshot`,
          xmlName: `prevsnapshot`,
          type: { name: `String` },
        },
      }),
      (i_ = {
        parameterPath: [`options`, `prevSnapshotUrl`],
        mapper: {
          serializedName: `x-ms-previous-snapshot-url`,
          xmlName: `x-ms-previous-snapshot-url`,
          type: { name: `String` },
        },
      }),
      (a_ = {
        parameterPath: `sequenceNumberAction`,
        mapper: {
          serializedName: `x-ms-sequence-number-action`,
          required: !0,
          xmlName: `x-ms-sequence-number-action`,
          type: { name: `Enum`, allowedValues: [`max`, `update`, `increment`] },
        },
      }),
      (o_ = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `incrementalcopy`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (s_ = {
        parameterPath: `blobType`,
        mapper: {
          defaultValue: `AppendBlob`,
          isConstant: !0,
          serializedName: `x-ms-blob-type`,
          type: { name: `String` },
        },
      }),
      (c_ = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `appendblock`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (l_ = {
        parameterPath: [`options`, `appendPositionAccessConditions`, `maxSize`],
        mapper: {
          serializedName: `x-ms-blob-condition-maxsize`,
          xmlName: `x-ms-blob-condition-maxsize`,
          type: { name: `Number` },
        },
      }),
      (u_ = {
        parameterPath: [
          `options`,
          `appendPositionAccessConditions`,
          `appendPosition`,
        ],
        mapper: {
          serializedName: `x-ms-blob-condition-appendpos`,
          xmlName: `x-ms-blob-condition-appendpos`,
          type: { name: `Number` },
        },
      }),
      (d_ = {
        parameterPath: [`options`, `sourceRange`],
        mapper: {
          serializedName: `x-ms-source-range`,
          xmlName: `x-ms-source-range`,
          type: { name: `String` },
        },
      }),
      (f_ = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `seal`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (p_ = {
        parameterPath: `blobType`,
        mapper: {
          defaultValue: `BlockBlob`,
          isConstant: !0,
          serializedName: `x-ms-blob-type`,
          type: { name: `String` },
        },
      }),
      (m_ = {
        parameterPath: [`options`, `copySourceBlobProperties`],
        mapper: {
          serializedName: `x-ms-copy-source-blob-properties`,
          xmlName: `x-ms-copy-source-blob-properties`,
          type: { name: `Boolean` },
        },
      }),
      (h_ = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `block`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (g_ = {
        parameterPath: `blockId`,
        mapper: {
          serializedName: `blockid`,
          required: !0,
          xmlName: `blockid`,
          type: { name: `String` },
        },
      }),
      (__ = { parameterPath: `blocks`, mapper: Kd }),
      (v_ = {
        parameterPath: `comp`,
        mapper: {
          defaultValue: `blocklist`,
          isConstant: !0,
          serializedName: `comp`,
          type: { name: `String` },
        },
      }),
      (y_ = {
        parameterPath: `listType`,
        mapper: {
          defaultValue: `committed`,
          serializedName: `blocklisttype`,
          required: !0,
          xmlName: `blocklisttype`,
          type: {
            name: `Enum`,
            allowedValues: [`committed`, `uncommitted`, `all`],
          },
        },
      }));
  }))();
}
var x_, S_, C_, w_, T_, E_, D_, O_, k_, A_;
function j_() {
  return (j_ = e(() => {
    (Ys(),
      Im(),
      b_(),
      (x_ = class {
        client;
        constructor(e) {
          this.client = e;
        }
        setProperties(e, t) {
          return this.client.sendOperationRequest(
            { blobServiceProperties: e, options: t },
            C_,
          );
        }
        getProperties(e) {
          return this.client.sendOperationRequest({ options: e }, w_);
        }
        getStatistics(e) {
          return this.client.sendOperationRequest({ options: e }, T_);
        }
        listContainersSegment(e) {
          return this.client.sendOperationRequest({ options: e }, E_);
        }
        getUserDelegationKey(e, t) {
          return this.client.sendOperationRequest(
            { keyInfo: e, options: t },
            D_,
          );
        }
        getAccountInfo(e) {
          return this.client.sendOperationRequest({ options: e }, O_);
        }
        submitBatch(e, t, n, r) {
          return this.client.sendOperationRequest(
            { contentLength: e, multipartContentType: t, body: n, options: r },
            k_,
          );
        }
        filterBlobs(e) {
          return this.client.sendOperationRequest({ options: e }, A_);
        }
      }),
      (S_ = bs(vd, !0)),
      (C_ = {
        path: `/`,
        httpMethod: `PUT`,
        responses: {
          202: { headersMapper: of },
          default: { bodyMapper: W, headersMapper: sf },
        },
        requestBody: Rm,
        queryParameters: [Bm, Vm, K],
        urlParameters: [G],
        headerParameters: [Lm, zm, q, J],
        isXML: !0,
        contentType: `application/xml; charset=utf-8`,
        mediaType: `xml`,
        serializer: S_,
      }),
      (w_ = {
        path: `/`,
        httpMethod: `GET`,
        responses: {
          200: { bodyMapper: yd, headersMapper: cf },
          default: { bodyMapper: W, headersMapper: lf },
        },
        queryParameters: [Bm, Vm, K],
        urlParameters: [G],
        headerParameters: [q, J, Y],
        isXML: !0,
        serializer: S_,
      }),
      (T_ = {
        path: `/`,
        httpMethod: `GET`,
        responses: {
          200: { bodyMapper: Td, headersMapper: uf },
          default: { bodyMapper: W, headersMapper: df },
        },
        queryParameters: [Bm, K, Hm],
        urlParameters: [G],
        headerParameters: [q, J, Y],
        isXML: !0,
        serializer: S_,
      }),
      (E_ = {
        path: `/`,
        httpMethod: `GET`,
        responses: {
          200: { bodyMapper: Dd, headersMapper: ff },
          default: { bodyMapper: W, headersMapper: pf },
        },
        queryParameters: [K, Um, Wm, Gm, Km, qm],
        urlParameters: [G],
        headerParameters: [q, J, Y],
        isXML: !0,
        serializer: S_,
      }),
      (D_ = {
        path: `/`,
        httpMethod: `POST`,
        responses: {
          200: { bodyMapper: jd, headersMapper: mf },
          default: { bodyMapper: W, headersMapper: hf },
        },
        requestBody: Jm,
        queryParameters: [Bm, K, Ym],
        urlParameters: [G],
        headerParameters: [Lm, zm, q, J],
        isXML: !0,
        contentType: `application/xml; charset=utf-8`,
        mediaType: `xml`,
        serializer: S_,
      }),
      (O_ = {
        path: `/`,
        httpMethod: `GET`,
        responses: {
          200: { headersMapper: gf },
          default: { bodyMapper: W, headersMapper: _f },
        },
        queryParameters: [Vm, K, Xm],
        urlParameters: [G],
        headerParameters: [q, J, Y],
        isXML: !0,
        serializer: S_,
      }),
      (k_ = {
        path: `/`,
        httpMethod: `POST`,
        responses: {
          202: {
            bodyMapper: {
              type: { name: `Stream` },
              serializedName: `parsedResponse`,
            },
            headersMapper: vf,
          },
          default: { bodyMapper: W, headersMapper: yf },
        },
        requestBody: Zm,
        queryParameters: [K, Qm],
        urlParameters: [G],
        headerParameters: [zm, q, J, $m, eh],
        isXML: !0,
        contentType: `application/xml; charset=utf-8`,
        mediaType: `xml`,
        serializer: S_,
      }),
      (A_ = {
        path: `/`,
        httpMethod: `GET`,
        responses: {
          200: { bodyMapper: Md, headersMapper: bf },
          default: { bodyMapper: W, headersMapper: xf },
        },
        queryParameters: [K, Gm, Km, th, nh],
        urlParameters: [G],
        headerParameters: [q, J, Y],
        isXML: !0,
        serializer: S_,
      }));
  }))();
}
var M_,
  N_,
  P_,
  F_,
  I_,
  L_,
  R_,
  z_,
  B_,
  V_,
  H_,
  U_,
  W_,
  G_,
  K_,
  q_,
  J_,
  Y_,
  X_,
  Z_;
function Q_() {
  return (Q_ = e(() => {
    (Ys(),
      Im(),
      b_(),
      (M_ = class {
        client;
        constructor(e) {
          this.client = e;
        }
        create(e) {
          return this.client.sendOperationRequest({ options: e }, P_);
        }
        getProperties(e) {
          return this.client.sendOperationRequest({ options: e }, F_);
        }
        delete(e) {
          return this.client.sendOperationRequest({ options: e }, I_);
        }
        setMetadata(e) {
          return this.client.sendOperationRequest({ options: e }, L_);
        }
        getAccessPolicy(e) {
          return this.client.sendOperationRequest({ options: e }, R_);
        }
        setAccessPolicy(e) {
          return this.client.sendOperationRequest({ options: e }, z_);
        }
        restore(e) {
          return this.client.sendOperationRequest({ options: e }, B_);
        }
        rename(e, t) {
          return this.client.sendOperationRequest(
            { sourceContainerName: e, options: t },
            V_,
          );
        }
        submitBatch(e, t, n, r) {
          return this.client.sendOperationRequest(
            { contentLength: e, multipartContentType: t, body: n, options: r },
            H_,
          );
        }
        filterBlobs(e) {
          return this.client.sendOperationRequest({ options: e }, U_);
        }
        acquireLease(e) {
          return this.client.sendOperationRequest({ options: e }, W_);
        }
        releaseLease(e, t) {
          return this.client.sendOperationRequest(
            { leaseId: e, options: t },
            G_,
          );
        }
        renewLease(e, t) {
          return this.client.sendOperationRequest(
            { leaseId: e, options: t },
            K_,
          );
        }
        breakLease(e) {
          return this.client.sendOperationRequest({ options: e }, q_);
        }
        changeLease(e, t, n) {
          return this.client.sendOperationRequest(
            { leaseId: e, proposedLeaseId: t, options: n },
            J_,
          );
        }
        listBlobFlatSegment(e) {
          return this.client.sendOperationRequest({ options: e }, Y_);
        }
        listBlobHierarchySegment(e, t) {
          return this.client.sendOperationRequest(
            { delimiter: e, options: t },
            X_,
          );
        }
        getAccountInfo(e) {
          return this.client.sendOperationRequest({ options: e }, Z_);
        }
      }),
      (N_ = bs(vd, !0)),
      (P_ = {
        path: `/{containerName}`,
        httpMethod: `PUT`,
        responses: {
          201: { headersMapper: Sf },
          default: { bodyMapper: W, headersMapper: Cf },
        },
        queryParameters: [K, rh],
        urlParameters: [G],
        headerParameters: [q, J, Y, ih, ah, oh, sh],
        isXML: !0,
        serializer: N_,
      }),
      (F_ = {
        path: `/{containerName}`,
        httpMethod: `GET`,
        responses: {
          200: { headersMapper: wf },
          default: { bodyMapper: W, headersMapper: Tf },
        },
        queryParameters: [K, rh],
        urlParameters: [G],
        headerParameters: [q, J, Y, ch],
        isXML: !0,
        serializer: N_,
      }),
      (I_ = {
        path: `/{containerName}`,
        httpMethod: `DELETE`,
        responses: {
          202: { headersMapper: Ef },
          default: { bodyMapper: W, headersMapper: Df },
        },
        queryParameters: [K, rh],
        urlParameters: [G],
        headerParameters: [q, J, Y, ch, lh, uh],
        isXML: !0,
        serializer: N_,
      }),
      (L_ = {
        path: `/{containerName}`,
        httpMethod: `PUT`,
        responses: {
          200: { headersMapper: Of },
          default: { bodyMapper: W, headersMapper: kf },
        },
        queryParameters: [K, rh, dh],
        urlParameters: [G],
        headerParameters: [q, J, Y, ih, ch, lh],
        isXML: !0,
        serializer: N_,
      }),
      (R_ = {
        path: `/{containerName}`,
        httpMethod: `GET`,
        responses: {
          200: {
            bodyMapper: {
              type: {
                name: `Sequence`,
                element: {
                  type: { name: `Composite`, className: `SignedIdentifier` },
                },
              },
              serializedName: `SignedIdentifiers`,
              xmlName: `SignedIdentifiers`,
              xmlIsWrapped: !0,
              xmlElementName: `SignedIdentifier`,
            },
            headersMapper: Af,
          },
          default: { bodyMapper: W, headersMapper: jf },
        },
        queryParameters: [K, rh, fh],
        urlParameters: [G],
        headerParameters: [q, J, Y, ch],
        isXML: !0,
        serializer: N_,
      }),
      (z_ = {
        path: `/{containerName}`,
        httpMethod: `PUT`,
        responses: {
          200: { headersMapper: Mf },
          default: { bodyMapper: W, headersMapper: Nf },
        },
        requestBody: ph,
        queryParameters: [K, rh, fh],
        urlParameters: [G],
        headerParameters: [Lm, zm, q, J, ah, ch, lh, uh],
        isXML: !0,
        contentType: `application/xml; charset=utf-8`,
        mediaType: `xml`,
        serializer: N_,
      }),
      (B_ = {
        path: `/{containerName}`,
        httpMethod: `PUT`,
        responses: {
          201: { headersMapper: Pf },
          default: { bodyMapper: W, headersMapper: Ff },
        },
        queryParameters: [K, rh, mh],
        urlParameters: [G],
        headerParameters: [q, J, Y, hh, gh],
        isXML: !0,
        serializer: N_,
      }),
      (V_ = {
        path: `/{containerName}`,
        httpMethod: `PUT`,
        responses: {
          200: { headersMapper: If },
          default: { bodyMapper: W, headersMapper: Lf },
        },
        queryParameters: [K, rh, _h],
        urlParameters: [G],
        headerParameters: [q, J, Y, vh, yh],
        isXML: !0,
        serializer: N_,
      }),
      (H_ = {
        path: `/{containerName}`,
        httpMethod: `POST`,
        responses: {
          202: {
            bodyMapper: {
              type: { name: `Stream` },
              serializedName: `parsedResponse`,
            },
            headersMapper: Rf,
          },
          default: { bodyMapper: W, headersMapper: zf },
        },
        requestBody: Zm,
        queryParameters: [K, Qm, rh],
        urlParameters: [G],
        headerParameters: [zm, q, J, $m, eh],
        isXML: !0,
        contentType: `application/xml; charset=utf-8`,
        mediaType: `xml`,
        serializer: N_,
      }),
      (U_ = {
        path: `/{containerName}`,
        httpMethod: `GET`,
        responses: {
          200: { bodyMapper: Md, headersMapper: Bf },
          default: { bodyMapper: W, headersMapper: Vf },
        },
        queryParameters: [K, Gm, Km, th, nh, rh],
        urlParameters: [G],
        headerParameters: [q, J, Y],
        isXML: !0,
        serializer: N_,
      }),
      (W_ = {
        path: `/{containerName}`,
        httpMethod: `PUT`,
        responses: {
          201: { headersMapper: Hf },
          default: { bodyMapper: W, headersMapper: Uf },
        },
        queryParameters: [K, rh, bh],
        urlParameters: [G],
        headerParameters: [q, J, Y, lh, uh, xh, Sh, Ch],
        isXML: !0,
        serializer: N_,
      }),
      (G_ = {
        path: `/{containerName}`,
        httpMethod: `PUT`,
        responses: {
          200: { headersMapper: Wf },
          default: { bodyMapper: W, headersMapper: Gf },
        },
        queryParameters: [K, rh, bh],
        urlParameters: [G],
        headerParameters: [q, J, Y, lh, uh, wh, Th],
        isXML: !0,
        serializer: N_,
      }),
      (K_ = {
        path: `/{containerName}`,
        httpMethod: `PUT`,
        responses: {
          200: { headersMapper: Kf },
          default: { bodyMapper: W, headersMapper: qf },
        },
        queryParameters: [K, rh, bh],
        urlParameters: [G],
        headerParameters: [q, J, Y, lh, uh, Th, Eh],
        isXML: !0,
        serializer: N_,
      }),
      (q_ = {
        path: `/{containerName}`,
        httpMethod: `PUT`,
        responses: {
          202: { headersMapper: Jf },
          default: { bodyMapper: W, headersMapper: Yf },
        },
        queryParameters: [K, rh, bh],
        urlParameters: [G],
        headerParameters: [q, J, Y, lh, uh, Dh, Oh],
        isXML: !0,
        serializer: N_,
      }),
      (J_ = {
        path: `/{containerName}`,
        httpMethod: `PUT`,
        responses: {
          200: { headersMapper: Xf },
          default: { bodyMapper: W, headersMapper: Zf },
        },
        queryParameters: [K, rh, bh],
        urlParameters: [G],
        headerParameters: [q, J, Y, lh, uh, Th, kh, Ah],
        isXML: !0,
        serializer: N_,
      }),
      (Y_ = {
        path: `/{containerName}`,
        httpMethod: `GET`,
        responses: {
          200: { bodyMapper: Rd, headersMapper: Qf },
          default: { bodyMapper: W, headersMapper: $f },
        },
        queryParameters: [K, Um, Wm, Gm, Km, rh, jh, Mh],
        urlParameters: [G],
        headerParameters: [q, J, Y],
        isXML: !0,
        serializer: N_,
      }),
      (X_ = {
        path: `/{containerName}`,
        httpMethod: `GET`,
        responses: {
          200: { bodyMapper: Ud, headersMapper: ep },
          default: { bodyMapper: W, headersMapper: tp },
        },
        queryParameters: [K, Um, Wm, Gm, Km, rh, jh, Mh, Nh],
        urlParameters: [G],
        headerParameters: [q, J, Y],
        isXML: !0,
        serializer: N_,
      }),
      (Z_ = {
        path: `/{containerName}`,
        httpMethod: `GET`,
        responses: {
          200: { headersMapper: np },
          default: { bodyMapper: W, headersMapper: rp },
        },
        queryParameters: [Vm, K, Xm],
        urlParameters: [G],
        headerParameters: [q, J, Y],
        isXML: !0,
        serializer: N_,
      }));
  }))();
}
var $_,
  ev,
  tv,
  nv,
  rv,
  iv,
  av,
  ov,
  sv,
  cv,
  lv,
  uv,
  dv,
  fv,
  pv,
  mv,
  hv,
  gv,
  _v,
  vv,
  yv,
  bv,
  xv,
  Sv,
  Cv,
  wv;
function Tv() {
  return (Tv = e(() => {
    (Ys(),
      Im(),
      b_(),
      ($_ = class {
        client;
        constructor(e) {
          this.client = e;
        }
        download(e) {
          return this.client.sendOperationRequest({ options: e }, tv);
        }
        getProperties(e) {
          return this.client.sendOperationRequest({ options: e }, nv);
        }
        delete(e) {
          return this.client.sendOperationRequest({ options: e }, rv);
        }
        undelete(e) {
          return this.client.sendOperationRequest({ options: e }, iv);
        }
        setExpiry(e, t) {
          return this.client.sendOperationRequest(
            { expiryOptions: e, options: t },
            av,
          );
        }
        setHttpHeaders(e) {
          return this.client.sendOperationRequest({ options: e }, ov);
        }
        setImmutabilityPolicy(e) {
          return this.client.sendOperationRequest({ options: e }, sv);
        }
        deleteImmutabilityPolicy(e) {
          return this.client.sendOperationRequest({ options: e }, cv);
        }
        setLegalHold(e, t) {
          return this.client.sendOperationRequest(
            { legalHold: e, options: t },
            lv,
          );
        }
        setMetadata(e) {
          return this.client.sendOperationRequest({ options: e }, uv);
        }
        acquireLease(e) {
          return this.client.sendOperationRequest({ options: e }, dv);
        }
        releaseLease(e, t) {
          return this.client.sendOperationRequest(
            { leaseId: e, options: t },
            fv,
          );
        }
        renewLease(e, t) {
          return this.client.sendOperationRequest(
            { leaseId: e, options: t },
            pv,
          );
        }
        changeLease(e, t, n) {
          return this.client.sendOperationRequest(
            { leaseId: e, proposedLeaseId: t, options: n },
            mv,
          );
        }
        breakLease(e) {
          return this.client.sendOperationRequest({ options: e }, hv);
        }
        createSnapshot(e) {
          return this.client.sendOperationRequest({ options: e }, gv);
        }
        startCopyFromURL(e, t) {
          return this.client.sendOperationRequest(
            { copySource: e, options: t },
            _v,
          );
        }
        copyFromURL(e, t) {
          return this.client.sendOperationRequest(
            { copySource: e, options: t },
            vv,
          );
        }
        abortCopyFromURL(e, t) {
          return this.client.sendOperationRequest(
            { copyId: e, options: t },
            yv,
          );
        }
        setTier(e, t) {
          return this.client.sendOperationRequest({ tier: e, options: t }, bv);
        }
        getAccountInfo(e) {
          return this.client.sendOperationRequest({ options: e }, xv);
        }
        query(e) {
          return this.client.sendOperationRequest({ options: e }, Sv);
        }
        getTags(e) {
          return this.client.sendOperationRequest({ options: e }, Cv);
        }
        setTags(e) {
          return this.client.sendOperationRequest({ options: e }, wv);
        }
      }),
      (ev = bs(vd, !0)),
      (tv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `GET`,
        responses: {
          200: {
            bodyMapper: {
              type: { name: `Stream` },
              serializedName: `parsedResponse`,
            },
            headersMapper: ip,
          },
          206: {
            bodyMapper: {
              type: { name: `Stream` },
              serializedName: `parsedResponse`,
            },
            headersMapper: ip,
          },
          default: { bodyMapper: W, headersMapper: ap },
        },
        queryParameters: [K, Ph, Fh],
        urlParameters: [G],
        headerParameters: [
          q,
          J,
          Y,
          ch,
          lh,
          uh,
          Ih,
          Lh,
          Rh,
          zh,
          Bh,
          Vh,
          Hh,
          Uh,
          Wh,
        ],
        isXML: !0,
        serializer: ev,
      }),
      (nv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `HEAD`,
        responses: {
          200: { headersMapper: op },
          default: { bodyMapper: W, headersMapper: sp },
        },
        queryParameters: [K, Ph, Fh],
        urlParameters: [G],
        headerParameters: [q, J, Y, ch, lh, uh, zh, Bh, Vh, Hh, Uh, Wh],
        isXML: !0,
        serializer: ev,
      }),
      (rv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `DELETE`,
        responses: {
          202: { headersMapper: cp },
          default: { bodyMapper: W, headersMapper: lp },
        },
        queryParameters: [K, Ph, Fh, Kh],
        urlParameters: [G],
        headerParameters: [q, J, Y, ch, lh, uh, Hh, Uh, Wh, Gh],
        isXML: !0,
        serializer: ev,
      }),
      (iv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          200: { headersMapper: up },
          default: { bodyMapper: W, headersMapper: dp },
        },
        queryParameters: [K, mh],
        urlParameters: [G],
        headerParameters: [q, J, Y],
        isXML: !0,
        serializer: ev,
      }),
      (av = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          200: { headersMapper: fp },
          default: { bodyMapper: W, headersMapper: pp },
        },
        queryParameters: [K, qh],
        urlParameters: [G],
        headerParameters: [q, J, Y, Jh, Yh],
        isXML: !0,
        serializer: ev,
      }),
      (ov = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          200: { headersMapper: mp },
          default: { bodyMapper: W, headersMapper: hp },
        },
        queryParameters: [Vm, K],
        urlParameters: [G],
        headerParameters: [
          q,
          J,
          Y,
          ch,
          lh,
          uh,
          Hh,
          Uh,
          Wh,
          Xh,
          Zh,
          Qh,
          $h,
          eg,
          tg,
        ],
        isXML: !0,
        serializer: ev,
      }),
      (sv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          200: { headersMapper: gp },
          default: { bodyMapper: W, headersMapper: _p },
        },
        queryParameters: [K, Ph, Fh, ng],
        urlParameters: [G],
        headerParameters: [q, J, Y, uh, rg, ig],
        isXML: !0,
        serializer: ev,
      }),
      (cv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `DELETE`,
        responses: {
          200: { headersMapper: vp },
          default: { bodyMapper: W, headersMapper: yp },
        },
        queryParameters: [K, Ph, Fh, ng],
        urlParameters: [G],
        headerParameters: [q, J, Y],
        isXML: !0,
        serializer: ev,
      }),
      (lv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          200: { headersMapper: bp },
          default: { bodyMapper: W, headersMapper: xp },
        },
        queryParameters: [K, Ph, Fh, ag],
        urlParameters: [G],
        headerParameters: [q, J, Y, og],
        isXML: !0,
        serializer: ev,
      }),
      (uv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          200: { headersMapper: Sp },
          default: { bodyMapper: W, headersMapper: Cp },
        },
        queryParameters: [K, dh],
        urlParameters: [G],
        headerParameters: [q, J, Y, ih, ch, lh, uh, zh, Bh, Vh, Hh, Uh, Wh, sg],
        isXML: !0,
        serializer: ev,
      }),
      (dv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          201: { headersMapper: wp },
          default: { bodyMapper: W, headersMapper: Tp },
        },
        queryParameters: [K, bh],
        urlParameters: [G],
        headerParameters: [q, J, Y, lh, uh, xh, Sh, Ch, Hh, Uh, Wh],
        isXML: !0,
        serializer: ev,
      }),
      (fv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          200: { headersMapper: Ep },
          default: { bodyMapper: W, headersMapper: Dp },
        },
        queryParameters: [K, bh],
        urlParameters: [G],
        headerParameters: [q, J, Y, lh, uh, wh, Th, Hh, Uh, Wh],
        isXML: !0,
        serializer: ev,
      }),
      (pv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          200: { headersMapper: Op },
          default: { bodyMapper: W, headersMapper: kp },
        },
        queryParameters: [K, bh],
        urlParameters: [G],
        headerParameters: [q, J, Y, lh, uh, Th, Eh, Hh, Uh, Wh],
        isXML: !0,
        serializer: ev,
      }),
      (mv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          200: { headersMapper: Ap },
          default: { bodyMapper: W, headersMapper: jp },
        },
        queryParameters: [K, bh],
        urlParameters: [G],
        headerParameters: [q, J, Y, lh, uh, Th, kh, Ah, Hh, Uh, Wh],
        isXML: !0,
        serializer: ev,
      }),
      (hv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          202: { headersMapper: Mp },
          default: { bodyMapper: W, headersMapper: Np },
        },
        queryParameters: [K, bh],
        urlParameters: [G],
        headerParameters: [q, J, Y, lh, uh, Dh, Oh, Hh, Uh, Wh],
        isXML: !0,
        serializer: ev,
      }),
      (gv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          201: { headersMapper: Pp },
          default: { bodyMapper: W, headersMapper: Fp },
        },
        queryParameters: [K, cg],
        urlParameters: [G],
        headerParameters: [q, J, Y, ih, ch, lh, uh, zh, Bh, Vh, Hh, Uh, Wh, sg],
        isXML: !0,
        serializer: ev,
      }),
      (_v = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          202: { headersMapper: Ip },
          default: { bodyMapper: W, headersMapper: Lp },
        },
        queryParameters: [K],
        urlParameters: [G],
        headerParameters: [
          q,
          J,
          Y,
          ih,
          ch,
          lh,
          uh,
          Hh,
          Uh,
          Wh,
          rg,
          ig,
          lg,
          ug,
          dg,
          fg,
          pg,
          mg,
          hg,
          gg,
          _g,
          vg,
          yg,
        ],
        isXML: !0,
        serializer: ev,
      }),
      (vv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          202: { headersMapper: Rp },
          default: { bodyMapper: W, headersMapper: zp },
        },
        queryParameters: [K],
        urlParameters: [G],
        headerParameters: [
          q,
          J,
          Y,
          ih,
          ch,
          lh,
          uh,
          Hh,
          Uh,
          Wh,
          rg,
          ig,
          sg,
          lg,
          dg,
          fg,
          pg,
          mg,
          gg,
          _g,
          yg,
          bg,
          xg,
          Sg,
          Cg,
          wg,
        ],
        isXML: !0,
        serializer: ev,
      }),
      (yv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          204: { headersMapper: Bp },
          default: { bodyMapper: W, headersMapper: Vp },
        },
        queryParameters: [K, Tg, Dg],
        urlParameters: [G],
        headerParameters: [q, J, Y, ch, Eg],
        isXML: !0,
        serializer: ev,
      }),
      (bv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          200: { headersMapper: Hp },
          202: { headersMapper: Hp },
          default: { bodyMapper: W, headersMapper: Up },
        },
        queryParameters: [K, Ph, Fh, Og],
        urlParameters: [G],
        headerParameters: [q, J, Y, ch, Wh, ug, kg],
        isXML: !0,
        serializer: ev,
      }),
      (xv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `GET`,
        responses: {
          200: { headersMapper: Wp },
          default: { bodyMapper: W, headersMapper: Gp },
        },
        queryParameters: [Vm, K, Xm],
        urlParameters: [G],
        headerParameters: [q, J, Y],
        isXML: !0,
        serializer: ev,
      }),
      (Sv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `POST`,
        responses: {
          200: {
            bodyMapper: {
              type: { name: `Stream` },
              serializedName: `parsedResponse`,
            },
            headersMapper: Kp,
          },
          206: {
            bodyMapper: {
              type: { name: `Stream` },
              serializedName: `parsedResponse`,
            },
            headersMapper: Kp,
          },
          default: { bodyMapper: W, headersMapper: qp },
        },
        requestBody: Ag,
        queryParameters: [K, Ph, jg],
        urlParameters: [G],
        headerParameters: [Lm, zm, q, J, ch, lh, uh, zh, Bh, Vh, Hh, Uh, Wh],
        isXML: !0,
        contentType: `application/xml; charset=utf-8`,
        mediaType: `xml`,
        serializer: ev,
      }),
      (Cv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `GET`,
        responses: {
          200: { bodyMapper: Pd, headersMapper: Jp },
          default: { bodyMapper: W, headersMapper: Yp },
        },
        queryParameters: [K, Ph, Fh, Mg],
        urlParameters: [G],
        headerParameters: [q, J, Y, ch, Wh, Ng, Pg, Fg, Ig],
        isXML: !0,
        serializer: ev,
      }),
      (wv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          204: { headersMapper: Xp },
          default: { bodyMapper: W, headersMapper: Zp },
        },
        requestBody: Lg,
        queryParameters: [K, Fh, Mg],
        urlParameters: [G],
        headerParameters: [Lm, zm, q, J, ch, Wh, Ng, Pg, Fg, Ig, Rg, zg],
        isXML: !0,
        contentType: `application/xml; charset=utf-8`,
        mediaType: `xml`,
        serializer: ev,
      }));
  }))();
}
var Ev, Dv, Ov, kv, Av, jv, Mv, Nv, Pv, Fv, Iv;
function Lv() {
  return (Lv = e(() => {
    (Ys(),
      Im(),
      b_(),
      (Ev = class {
        client;
        constructor(e) {
          this.client = e;
        }
        create(e, t, n) {
          return this.client.sendOperationRequest(
            { contentLength: e, blobContentLength: t, options: n },
            Ov,
          );
        }
        uploadPages(e, t, n) {
          return this.client.sendOperationRequest(
            { contentLength: e, body: t, options: n },
            kv,
          );
        }
        clearPages(e, t) {
          return this.client.sendOperationRequest(
            { contentLength: e, options: t },
            Av,
          );
        }
        uploadPagesFromURL(e, t, n, r, i) {
          return this.client.sendOperationRequest(
            {
              sourceUrl: e,
              sourceRange: t,
              contentLength: n,
              range: r,
              options: i,
            },
            jv,
          );
        }
        getPageRanges(e) {
          return this.client.sendOperationRequest({ options: e }, Mv);
        }
        getPageRangesDiff(e) {
          return this.client.sendOperationRequest({ options: e }, Nv);
        }
        resize(e, t) {
          return this.client.sendOperationRequest(
            { blobContentLength: e, options: t },
            Pv,
          );
        }
        updateSequenceNumber(e, t) {
          return this.client.sendOperationRequest(
            { sequenceNumberAction: e, options: t },
            Fv,
          );
        }
        copyIncremental(e, t) {
          return this.client.sendOperationRequest(
            { copySource: e, options: t },
            Iv,
          );
        }
      }),
      (Dv = bs(vd, !0)),
      (Ov = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          201: { headersMapper: Qp },
          default: { bodyMapper: W, headersMapper: $p },
        },
        queryParameters: [K],
        urlParameters: [G],
        headerParameters: [
          q,
          J,
          Y,
          $m,
          ih,
          ch,
          lh,
          uh,
          zh,
          Bh,
          Vh,
          Hh,
          Uh,
          Wh,
          Xh,
          Zh,
          Qh,
          $h,
          eg,
          tg,
          rg,
          ig,
          sg,
          lg,
          _g,
          yg,
          Bg,
          Vg,
          Hg,
        ],
        isXML: !0,
        serializer: Dv,
      }),
      (kv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          201: { headersMapper: em },
          default: { bodyMapper: W, headersMapper: tm },
        },
        requestBody: Wg,
        queryParameters: [K, Kg],
        urlParameters: [G],
        headerParameters: [
          q,
          J,
          $m,
          ch,
          lh,
          uh,
          Ih,
          zh,
          Bh,
          Vh,
          Hh,
          Uh,
          Wh,
          sg,
          Rg,
          zg,
          Ug,
          Gg,
          qg,
          Jg,
          Yg,
          Xg,
        ],
        isXML: !0,
        contentType: `application/xml; charset=utf-8`,
        mediaType: `binary`,
        serializer: Dv,
      }),
      (Av = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          201: { headersMapper: nm },
          default: { bodyMapper: W, headersMapper: rm },
        },
        queryParameters: [K, Kg],
        urlParameters: [G],
        headerParameters: [
          q,
          J,
          Y,
          $m,
          ch,
          lh,
          uh,
          Ih,
          zh,
          Bh,
          Vh,
          Hh,
          Uh,
          Wh,
          sg,
          Jg,
          Yg,
          Xg,
          Zg,
        ],
        isXML: !0,
        serializer: Dv,
      }),
      (jv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          201: { headersMapper: im },
          default: { bodyMapper: W, headersMapper: am },
        },
        queryParameters: [K, Kg],
        urlParameters: [G],
        headerParameters: [
          q,
          J,
          Y,
          $m,
          ch,
          lh,
          uh,
          zh,
          Bh,
          Vh,
          Hh,
          Uh,
          Wh,
          sg,
          dg,
          fg,
          pg,
          mg,
          xg,
          Sg,
          wg,
          qg,
          Jg,
          Yg,
          Xg,
          Qg,
          $g,
          e_,
          t_,
        ],
        isXML: !0,
        serializer: Dv,
      }),
      (Mv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `GET`,
        responses: {
          200: { bodyMapper: Yd, headersMapper: om },
          default: { bodyMapper: W, headersMapper: sm },
        },
        queryParameters: [K, Gm, Km, Ph, n_],
        urlParameters: [G],
        headerParameters: [q, J, Y, ch, lh, uh, Ih, Hh, Uh, Wh],
        isXML: !0,
        serializer: Dv,
      }),
      (Nv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `GET`,
        responses: {
          200: { bodyMapper: Yd, headersMapper: cm },
          default: { bodyMapper: W, headersMapper: lm },
        },
        queryParameters: [K, Gm, Km, Ph, n_, r_],
        urlParameters: [G],
        headerParameters: [q, J, Y, ch, lh, uh, Ih, Hh, Uh, Wh, i_],
        isXML: !0,
        serializer: Dv,
      }),
      (Pv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          200: { headersMapper: um },
          default: { bodyMapper: W, headersMapper: dm },
        },
        queryParameters: [Vm, K],
        urlParameters: [G],
        headerParameters: [q, J, Y, ch, lh, uh, zh, Bh, Vh, Hh, Uh, Wh, sg, Vg],
        isXML: !0,
        serializer: Dv,
      }),
      (Fv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          200: { headersMapper: fm },
          default: { bodyMapper: W, headersMapper: pm },
        },
        queryParameters: [Vm, K],
        urlParameters: [G],
        headerParameters: [q, J, Y, ch, lh, uh, Hh, Uh, Wh, Hg, a_],
        isXML: !0,
        serializer: Dv,
      }),
      (Iv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          202: { headersMapper: mm },
          default: { bodyMapper: W, headersMapper: hm },
        },
        queryParameters: [K, o_],
        urlParameters: [G],
        headerParameters: [q, J, Y, lh, uh, Hh, Uh, Wh, gg],
        isXML: !0,
        serializer: Dv,
      }));
  }))();
}
var Rv, zv, Bv, Vv, Hv, Uv;
function Wv() {
  return (Wv = e(() => {
    (Ys(),
      Im(),
      b_(),
      (Rv = class {
        client;
        constructor(e) {
          this.client = e;
        }
        create(e, t) {
          return this.client.sendOperationRequest(
            { contentLength: e, options: t },
            Bv,
          );
        }
        appendBlock(e, t, n) {
          return this.client.sendOperationRequest(
            { contentLength: e, body: t, options: n },
            Vv,
          );
        }
        appendBlockFromUrl(e, t, n) {
          return this.client.sendOperationRequest(
            { sourceUrl: e, contentLength: t, options: n },
            Hv,
          );
        }
        seal(e) {
          return this.client.sendOperationRequest({ options: e }, Uv);
        }
      }),
      (zv = bs(vd, !0)),
      (Bv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          201: { headersMapper: gm },
          default: { bodyMapper: W, headersMapper: _m },
        },
        queryParameters: [K],
        urlParameters: [G],
        headerParameters: [
          q,
          J,
          Y,
          $m,
          ih,
          ch,
          lh,
          uh,
          zh,
          Bh,
          Vh,
          Hh,
          Uh,
          Wh,
          Xh,
          Zh,
          Qh,
          $h,
          eg,
          tg,
          rg,
          ig,
          sg,
          _g,
          yg,
          s_,
        ],
        isXML: !0,
        serializer: zv,
      }),
      (Vv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          201: { headersMapper: vm },
          default: { bodyMapper: W, headersMapper: ym },
        },
        requestBody: Wg,
        queryParameters: [K, c_],
        urlParameters: [G],
        headerParameters: [
          q,
          J,
          $m,
          ch,
          lh,
          uh,
          zh,
          Bh,
          Vh,
          Hh,
          Uh,
          Wh,
          sg,
          Rg,
          zg,
          Ug,
          Gg,
          l_,
          u_,
        ],
        isXML: !0,
        contentType: `application/xml; charset=utf-8`,
        mediaType: `binary`,
        serializer: zv,
      }),
      (Hv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          201: { headersMapper: bm },
          default: { bodyMapper: W, headersMapper: xm },
        },
        queryParameters: [K, c_],
        urlParameters: [G],
        headerParameters: [
          q,
          J,
          Y,
          $m,
          ch,
          lh,
          uh,
          zh,
          Bh,
          Vh,
          Hh,
          Uh,
          Wh,
          sg,
          dg,
          fg,
          pg,
          mg,
          xg,
          Sg,
          wg,
          Rg,
          Qg,
          e_,
          l_,
          u_,
          d_,
        ],
        isXML: !0,
        serializer: zv,
      }),
      (Uv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          200: { headersMapper: Sm },
          default: { bodyMapper: W, headersMapper: Cm },
        },
        queryParameters: [K, f_],
        urlParameters: [G],
        headerParameters: [q, J, Y, ch, lh, uh, Hh, Uh, u_],
        isXML: !0,
        serializer: zv,
      }));
  }))();
}
var Gv, Kv, qv, Jv, Yv, Xv, Zv, Qv;
function $v() {
  return ($v = e(() => {
    (Ys(),
      Im(),
      b_(),
      (Gv = class {
        client;
        constructor(e) {
          this.client = e;
        }
        upload(e, t, n) {
          return this.client.sendOperationRequest(
            { contentLength: e, body: t, options: n },
            qv,
          );
        }
        putBlobFromUrl(e, t, n) {
          return this.client.sendOperationRequest(
            { contentLength: e, copySource: t, options: n },
            Jv,
          );
        }
        stageBlock(e, t, n, r) {
          return this.client.sendOperationRequest(
            { blockId: e, contentLength: t, body: n, options: r },
            Yv,
          );
        }
        stageBlockFromURL(e, t, n, r) {
          return this.client.sendOperationRequest(
            { blockId: e, contentLength: t, sourceUrl: n, options: r },
            Xv,
          );
        }
        commitBlockList(e, t) {
          return this.client.sendOperationRequest(
            { blocks: e, options: t },
            Zv,
          );
        }
        getBlockList(e, t) {
          return this.client.sendOperationRequest(
            { listType: e, options: t },
            Qv,
          );
        }
      }),
      (Kv = bs(vd, !0)),
      (qv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          201: { headersMapper: wm },
          default: { bodyMapper: W, headersMapper: Tm },
        },
        requestBody: Wg,
        queryParameters: [K],
        urlParameters: [G],
        headerParameters: [
          q,
          J,
          $m,
          ih,
          ch,
          lh,
          uh,
          zh,
          Bh,
          Vh,
          Hh,
          Uh,
          Wh,
          Xh,
          Zh,
          Qh,
          $h,
          eg,
          tg,
          rg,
          ig,
          sg,
          lg,
          _g,
          yg,
          Rg,
          zg,
          Ug,
          Gg,
          p_,
        ],
        isXML: !0,
        contentType: `application/xml; charset=utf-8`,
        mediaType: `binary`,
        serializer: Kv,
      }),
      (Jv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          201: { headersMapper: Em },
          default: { bodyMapper: W, headersMapper: Dm },
        },
        queryParameters: [K],
        urlParameters: [G],
        headerParameters: [
          q,
          J,
          Y,
          $m,
          ih,
          ch,
          lh,
          uh,
          zh,
          Bh,
          Vh,
          Hh,
          Uh,
          Wh,
          Xh,
          Zh,
          Qh,
          $h,
          eg,
          tg,
          sg,
          lg,
          dg,
          fg,
          pg,
          mg,
          hg,
          gg,
          _g,
          xg,
          Sg,
          Cg,
          wg,
          Rg,
          p_,
          m_,
        ],
        isXML: !0,
        serializer: Kv,
      }),
      (Yv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          201: { headersMapper: Om },
          default: { bodyMapper: W, headersMapper: km },
        },
        requestBody: Wg,
        queryParameters: [K, h_, g_],
        urlParameters: [G],
        headerParameters: [q, J, $m, ch, zh, Bh, Vh, sg, Rg, zg, Ug, Gg],
        isXML: !0,
        contentType: `application/xml; charset=utf-8`,
        mediaType: `binary`,
        serializer: Kv,
      }),
      (Xv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          201: { headersMapper: Am },
          default: { bodyMapper: W, headersMapper: jm },
        },
        queryParameters: [K, h_, g_],
        urlParameters: [G],
        headerParameters: [
          q,
          J,
          Y,
          $m,
          ch,
          zh,
          Bh,
          Vh,
          sg,
          dg,
          fg,
          pg,
          mg,
          xg,
          Sg,
          wg,
          Qg,
          e_,
          d_,
        ],
        isXML: !0,
        serializer: Kv,
      }),
      (Zv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `PUT`,
        responses: {
          201: { headersMapper: Mm },
          default: { bodyMapper: W, headersMapper: Nm },
        },
        requestBody: __,
        queryParameters: [K, v_],
        urlParameters: [G],
        headerParameters: [
          Lm,
          zm,
          q,
          J,
          ih,
          ch,
          lh,
          uh,
          zh,
          Bh,
          Vh,
          Hh,
          Uh,
          Wh,
          Xh,
          Zh,
          Qh,
          $h,
          eg,
          tg,
          rg,
          ig,
          sg,
          lg,
          _g,
          yg,
          Rg,
          zg,
        ],
        isXML: !0,
        contentType: `application/xml; charset=utf-8`,
        mediaType: `xml`,
        serializer: Kv,
      }),
      (Qv = {
        path: `/{containerName}/{blob}`,
        httpMethod: `GET`,
        responses: {
          200: { bodyMapper: qd, headersMapper: Pm },
          default: { bodyMapper: W, headersMapper: Fm },
        },
        queryParameters: [K, Ph, v_, y_],
        urlParameters: [G],
        headerParameters: [q, J, Y, ch, Wh],
        isXML: !0,
        serializer: Kv,
      }));
  }))();
}
var ey;
function ty() {
  return (ty = e(() => {
    (ml(),
      j_(),
      Q_(),
      Tv(),
      Lv(),
      Wv(),
      $v(),
      (ey = class extends pl {
        url;
        version;
        constructor(e, t) {
          if (e === void 0) throw Error(`'url' cannot be null`);
          t ||= {};
          let n = { requestContentType: `application/json; charset=utf-8` },
            r = `azsdk-js-azure-storage-blob/12.30.0`,
            i =
              t.userAgentOptions && t.userAgentOptions.userAgentPrefix
                ? `${t.userAgentOptions.userAgentPrefix} ${r}`
                : `${r}`,
            a = {
              ...n,
              ...t,
              userAgentOptions: { userAgentPrefix: i },
              endpoint: t.endpoint ?? t.baseUri ?? `{url}`,
            };
          (super(a),
            (this.url = e),
            (this.version = t.version || `2026-02-06`),
            (this.service = new x_(this)),
            (this.container = new M_(this)),
            (this.blob = new $_(this)),
            (this.pageBlob = new Ev(this)),
            (this.appendBlob = new Rv(this)),
            (this.blockBlob = new Gv(this)));
        }
        service;
        container;
        blob;
        pageBlob;
        appendBlob;
        blockBlob;
      }));
  }))();
}
var ny;
function ry() {
  return (ry = e(() => {
    (ty(),
      (ny = class extends ey {
        async sendOperationRequest(e, t) {
          let n = { ...t };
          return (
            (n.path === `/{containerName}` ||
              n.path === `/{containerName}/{blob}`) &&
              (n.path = ``),
            super.sendOperationRequest(e, n)
          );
        }
      }));
  }))();
}
function iy(e) {
  let t = new URL(e),
    n = t.pathname;
  return ((n ||= `/`), (n = cy(n)), (t.pathname = n), t.toString());
}
function ay(e) {
  let t = ``;
  if (e.search(`DevelopmentStorageProxyUri=`) !== -1) {
    let n = e.split(`;`);
    for (let e of n)
      e.trim().startsWith(`DevelopmentStorageProxyUri=`) &&
        (t = e.trim().match(`DevelopmentStorageProxyUri=(.*)`)[1]);
  }
  return t;
}
function oy(e, t) {
  let n = e.split(`;`);
  for (let e of n)
    if (e.trim().startsWith(t)) return e.trim().match(t + `=(.*)`)[1];
  return ``;
}
function sy(e) {
  let t = ``;
  e.startsWith(`UseDevelopmentStorage=true`) && ((t = ay(e)), (e = Qu));
  let n = oy(e, `BlobEndpoint`);
  if (
    ((n = n.endsWith(`/`) ? n.slice(0, -1) : n),
    e.search(`DefaultEndpointsProtocol=`) !== -1 &&
      e.search(`AccountKey=`) !== -1)
  ) {
    let r = ``,
      i = ``,
      a = Buffer.from(`accountKey`, `base64`),
      o = ``;
    if (
      ((i = oy(e, `AccountName`)),
      (a = Buffer.from(oy(e, `AccountKey`), `base64`)),
      !n)
    ) {
      r = oy(e, `DefaultEndpointsProtocol`);
      let t = r.toLowerCase();
      if (t !== `https` && t !== `http`)
        throw Error(
          `Invalid DefaultEndpointsProtocol in the provided Connection String. Expecting 'https' or 'http'`,
        );
      if (((o = oy(e, `EndpointSuffix`)), !o))
        throw Error(`Invalid EndpointSuffix in the provided Connection String`);
      n = `${r}://${i}.blob.${o}`;
    }
    if (!i)
      throw Error(`Invalid AccountName in the provided Connection String`);
    if (a.length === 0)
      throw Error(`Invalid AccountKey in the provided Connection String`);
    return {
      kind: `AccountConnString`,
      url: n,
      accountName: i,
      accountKey: a,
      proxyUri: t,
    };
  }
  {
    let t = oy(e, `SharedAccessSignature`),
      r = oy(e, `AccountName`);
    if (((r ||= yy(n)), !n))
      throw Error(`Invalid BlobEndpoint in the provided SAS Connection String`);
    if (!t)
      throw Error(
        `Invalid SharedAccessSignature in the provided SAS Connection String`,
      );
    return (
      t.startsWith(`?`) && (t = t.substring(1)),
      { kind: `SASConnString`, url: n, accountName: r, accountSas: t }
    );
  }
}
function cy(e) {
  return encodeURIComponent(e)
    .replace(/%2F/g, `/`)
    .replace(/'/g, `%27`)
    .replace(/\+/g, `%20`)
    .replace(/%25/g, `%`);
}
function ly(e, t) {
  let n = new URL(e),
    r = n.pathname;
  return (
    (r = r ? (r.endsWith(`/`) ? `${r}${t}` : `${r}/${t}`) : t),
    (n.pathname = r),
    n.toString()
  );
}
function uy(e, t, n) {
  let r = new URL(e),
    i = encodeURIComponent(t),
    a = n ? encodeURIComponent(n) : void 0,
    o = r.search === `` ? `?` : r.search,
    s = [];
  for (let e of o.slice(1).split(`&`))
    if (e) {
      let [t] = e.split(`=`, 2);
      t !== i && s.push(e);
    }
  return (
    a && s.push(`${i}=${a}`),
    (r.search = s.length ? `?${s.join(`&`)}` : ``),
    r.toString()
  );
}
function dy(e, t) {
  return new URL(e).searchParams.get(t) ?? void 0;
}
function fy(e) {
  try {
    let t = new URL(e);
    return t.protocol.endsWith(`:`) ? t.protocol.slice(0, -1) : t.protocol;
  } catch {
    return;
  }
}
function py(e, t) {
  let n = new URL(e),
    r = n.search;
  return (r ? (r += `&` + t) : (r = t), (n.search = r), n.toString());
}
function my(e, t = !0) {
  let n = e.toISOString();
  return t
    ? n.substring(0, n.length - 1) + `0000Z`
    : n.substring(0, n.length - 5) + `Z`;
}
function hy(e) {
  return za ? Buffer.from(e).toString(`base64`) : btoa(e);
}
function gy(e, t) {
  return (
    e.length > 42 && (e = e.slice(0, 42)),
    hy(e + _y(t.toString(), 48 - e.length, `0`))
  );
}
function _y(e, t, n = ` `) {
  return String.prototype.padStart
    ? e.padStart(t, n)
    : ((n ||= ` `),
      e.length > t
        ? e
        : ((t -= e.length),
          t > n.length && (n += n.repeat(t / n.length)),
          n.slice(0, t) + e));
}
function vy(e, t) {
  return e.toLocaleLowerCase() === t.toLocaleLowerCase();
}
function yy(e) {
  let t = new URL(e),
    n;
  try {
    return (
      (n =
        t.hostname.split(`.`)[1] === `blob`
          ? t.hostname.split(`.`)[0]
          : by(t)
            ? t.pathname.split(`/`)[1]
            : ``),
      n
    );
  } catch {
    throw Error(`Unable to extract accountName with provided information.`);
  }
}
function by(e) {
  let t = e.host;
  return (
    /^.*:.*:.*$|^(localhost|host.docker.internal)(:[0-9]+)?$|^(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])(\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])){3}(:[0-9]+)?$/.test(
      t,
    ) ||
    (!!e.port && td.includes(e.port))
  );
}
function xy(e) {
  if (e === void 0) return;
  let t = [];
  for (let n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      let r = e[n];
      t.push(`${encodeURIComponent(n)}=${encodeURIComponent(r)}`);
    }
  return t.join(`&`);
}
function Sy(e) {
  if (e === void 0) return;
  let t = { blobTagSet: [] };
  for (let n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      let r = e[n];
      t.blobTagSet.push({ key: n, value: r });
    }
  return t;
}
function Cy(e) {
  if (e === void 0) return;
  let t = {};
  for (let n of e.blobTagSet) t[n.key] = n.value;
  return t;
}
function wy(e) {
  if (e !== void 0)
    switch (e.kind) {
      case `csv`:
        return {
          format: {
            type: `delimited`,
            delimitedTextConfiguration: {
              columnSeparator: e.columnSeparator || `,`,
              fieldQuote: e.fieldQuote || ``,
              recordSeparator: e.recordSeparator,
              escapeChar: e.escapeCharacter || ``,
              headersPresent: e.hasHeaders || !1,
            },
          },
        };
      case `json`:
        return {
          format: {
            type: `json`,
            jsonTextConfiguration: { recordSeparator: e.recordSeparator },
          },
        };
      case `arrow`:
        return {
          format: { type: `arrow`, arrowConfiguration: { schema: e.schema } },
        };
      case `parquet`:
        return { format: { type: `parquet` } };
      default:
        throw Error(`Invalid BlobQueryTextConfiguration.`);
    }
}
function Ty(e) {
  if (!e || `policy-id` in e) return;
  let t = [];
  for (let n in e) {
    let r = n.split(`_`);
    r[0].startsWith(`or-`) && (r[0] = r[0].substring(3));
    let i = { ruleId: r[1], replicationStatus: e[n] },
      a = t.findIndex((e) => e.policyId === r[0]);
    a > -1 ? t[a].rules.push(i) : t.push({ policyId: r[0], rules: [i] });
  }
  return t;
}
function Ey(e) {
  return e ? e.scheme + ` ` + e.value : void 0;
}
function* Dy(e) {
  let t = [],
    n = [];
  (e.pageRange && (t = e.pageRange), e.clearRange && (n = e.clearRange));
  let r = 0,
    i = 0;
  for (; r < t.length && i < n.length; )
    t[r].start < n[i].start
      ? (yield { start: t[r].start, end: t[r].end, isClear: !1 }, ++r)
      : (yield { start: n[i].start, end: n[i].end, isClear: !0 }, ++i);
  for (; r < t.length; ++r)
    yield { start: t[r].start, end: t[r].end, isClear: !1 };
  for (; i < n.length; ++i)
    yield { start: n[i].start, end: n[i].end, isClear: !0 };
}
function X(e) {
  if (`_response` in e) return e;
  throw TypeError(`Unexpected response object ${e}`);
}
function Oy() {
  return (Oy = e(() => {
    (Ba(), nd());
  }))();
}
var ky;
function Ay() {
  return (Ay = e(() => {
    (ry(),
      _d(),
      Oy(),
      (ky = class {
        url;
        accountName;
        pipeline;
        credential;
        storageClientContext;
        isHttps;
        constructor(e, t) {
          ((this.url = iy(e)),
            (this.accountName = yy(e)),
            (this.pipeline = t),
            (this.storageClientContext = new ny(this.url, od(t))),
            (this.isHttps = vy(fy(this.url) || ``, `https`)),
            (this.credential = sd(t)));
          let n = this.storageClientContext;
          n.requestContentType = void 0;
        }
      }));
  }))();
}
var Z;
function jy() {
  return (jy = e(() => {
    (Co(),
      nd(),
      (Z = So({
        packageName: `@azure/storage-blob`,
        packageVersion: Hu,
        namespace: `Microsoft.Storage`,
      })));
  }))();
}
var My;
function Ny() {
  return (Ny = e(() => {
    My = class e {
      static parse(t) {
        let n = new e();
        for (let e of t)
          switch (e) {
            case `r`:
              n.read = !0;
              break;
            case `a`:
              n.add = !0;
              break;
            case `c`:
              n.create = !0;
              break;
            case `w`:
              n.write = !0;
              break;
            case `d`:
              n.delete = !0;
              break;
            case `x`:
              n.deleteVersion = !0;
              break;
            case `t`:
              n.tag = !0;
              break;
            case `m`:
              n.move = !0;
              break;
            case `e`:
              n.execute = !0;
              break;
            case `i`:
              n.setImmutabilityPolicy = !0;
              break;
            case `y`:
              n.permanentDelete = !0;
              break;
            default:
              throw RangeError(`Invalid permission: ${e}`);
          }
        return n;
      }
      static from(t) {
        let n = new e();
        return (
          t.read && (n.read = !0),
          t.add && (n.add = !0),
          t.create && (n.create = !0),
          t.write && (n.write = !0),
          t.delete && (n.delete = !0),
          t.deleteVersion && (n.deleteVersion = !0),
          t.tag && (n.tag = !0),
          t.move && (n.move = !0),
          t.execute && (n.execute = !0),
          t.setImmutabilityPolicy && (n.setImmutabilityPolicy = !0),
          t.permanentDelete && (n.permanentDelete = !0),
          n
        );
      }
      read = !1;
      add = !1;
      create = !1;
      write = !1;
      delete = !1;
      deleteVersion = !1;
      tag = !1;
      move = !1;
      execute = !1;
      setImmutabilityPolicy = !1;
      permanentDelete = !1;
      toString() {
        let e = [];
        return (
          this.read && e.push(`r`),
          this.add && e.push(`a`),
          this.create && e.push(`c`),
          this.write && e.push(`w`),
          this.delete && e.push(`d`),
          this.deleteVersion && e.push(`x`),
          this.tag && e.push(`t`),
          this.move && e.push(`m`),
          this.execute && e.push(`e`),
          this.setImmutabilityPolicy && e.push(`i`),
          this.permanentDelete && e.push(`y`),
          e.join(``)
        );
      }
    };
  }))();
}
var Py;
function Fy() {
  return (Fy = e(() => {
    Py = class e {
      static parse(t) {
        let n = new e();
        for (let e of t)
          switch (e) {
            case `r`:
              n.read = !0;
              break;
            case `a`:
              n.add = !0;
              break;
            case `c`:
              n.create = !0;
              break;
            case `w`:
              n.write = !0;
              break;
            case `d`:
              n.delete = !0;
              break;
            case `l`:
              n.list = !0;
              break;
            case `t`:
              n.tag = !0;
              break;
            case `x`:
              n.deleteVersion = !0;
              break;
            case `m`:
              n.move = !0;
              break;
            case `e`:
              n.execute = !0;
              break;
            case `i`:
              n.setImmutabilityPolicy = !0;
              break;
            case `y`:
              n.permanentDelete = !0;
              break;
            case `f`:
              n.filterByTags = !0;
              break;
            default:
              throw RangeError(`Invalid permission ${e}`);
          }
        return n;
      }
      static from(t) {
        let n = new e();
        return (
          t.read && (n.read = !0),
          t.add && (n.add = !0),
          t.create && (n.create = !0),
          t.write && (n.write = !0),
          t.delete && (n.delete = !0),
          t.list && (n.list = !0),
          t.deleteVersion && (n.deleteVersion = !0),
          t.tag && (n.tag = !0),
          t.move && (n.move = !0),
          t.execute && (n.execute = !0),
          t.setImmutabilityPolicy && (n.setImmutabilityPolicy = !0),
          t.permanentDelete && (n.permanentDelete = !0),
          t.filterByTags && (n.filterByTags = !0),
          n
        );
      }
      read = !1;
      add = !1;
      create = !1;
      write = !1;
      delete = !1;
      deleteVersion = !1;
      list = !1;
      tag = !1;
      move = !1;
      execute = !1;
      setImmutabilityPolicy = !1;
      permanentDelete = !1;
      filterByTags = !1;
      toString() {
        let e = [];
        return (
          this.read && e.push(`r`),
          this.add && e.push(`a`),
          this.create && e.push(`c`),
          this.write && e.push(`w`),
          this.delete && e.push(`d`),
          this.deleteVersion && e.push(`x`),
          this.list && e.push(`l`),
          this.tag && e.push(`t`),
          this.move && e.push(`m`),
          this.execute && e.push(`e`),
          this.setImmutabilityPolicy && e.push(`i`),
          this.permanentDelete && e.push(`y`),
          this.filterByTags && e.push(`f`),
          e.join(``)
        );
      }
    };
  }))();
}
function Iy(e) {
  return e.end ? `${e.start}-${e.end}` : e.start;
}
var Ly, Ry;
function zy() {
  return (zy = e(() => {
    (Oy(),
      (function (e) {
        ((e.Https = `https`), (e.HttpsAndHttp = `https,http`));
      })((Ly ||= {})),
      (Ry = class {
        version;
        protocol;
        startsOn;
        expiresOn;
        permissions;
        services;
        resourceTypes;
        identifier;
        delegatedUserObjectId;
        encryptionScope;
        resource;
        signature;
        cacheControl;
        contentDisposition;
        contentEncoding;
        contentLanguage;
        contentType;
        ipRangeInner;
        signedOid;
        signedTenantId;
        signedStartsOn;
        signedExpiresOn;
        signedService;
        signedVersion;
        preauthorizedAgentObjectId;
        correlationId;
        get ipRange() {
          if (this.ipRangeInner)
            return {
              end: this.ipRangeInner.end,
              start: this.ipRangeInner.start,
            };
        }
        constructor(
          e,
          t,
          n,
          r,
          i,
          a,
          o,
          s,
          c,
          l,
          u,
          d,
          f,
          p,
          m,
          h,
          g,
          _,
          v,
          y,
          b,
        ) {
          ((this.version = e),
            (this.signature = t),
            n !== void 0 && typeof n != `string`
              ? ((this.permissions = n.permissions),
                (this.services = n.services),
                (this.resourceTypes = n.resourceTypes),
                (this.protocol = n.protocol),
                (this.startsOn = n.startsOn),
                (this.expiresOn = n.expiresOn),
                (this.ipRangeInner = n.ipRange),
                (this.identifier = n.identifier),
                (this.delegatedUserObjectId = n.delegatedUserObjectId),
                (this.encryptionScope = n.encryptionScope),
                (this.resource = n.resource),
                (this.cacheControl = n.cacheControl),
                (this.contentDisposition = n.contentDisposition),
                (this.contentEncoding = n.contentEncoding),
                (this.contentLanguage = n.contentLanguage),
                (this.contentType = n.contentType),
                n.userDelegationKey &&
                  ((this.signedOid = n.userDelegationKey.signedObjectId),
                  (this.signedTenantId = n.userDelegationKey.signedTenantId),
                  (this.signedStartsOn = n.userDelegationKey.signedStartsOn),
                  (this.signedExpiresOn = n.userDelegationKey.signedExpiresOn),
                  (this.signedService = n.userDelegationKey.signedService),
                  (this.signedVersion = n.userDelegationKey.signedVersion),
                  (this.preauthorizedAgentObjectId =
                    n.preauthorizedAgentObjectId),
                  (this.correlationId = n.correlationId)))
              : ((this.services = r),
                (this.resourceTypes = i),
                (this.expiresOn = s),
                (this.permissions = n),
                (this.protocol = a),
                (this.startsOn = o),
                (this.ipRangeInner = c),
                (this.delegatedUserObjectId = b),
                (this.encryptionScope = y),
                (this.identifier = l),
                (this.resource = u),
                (this.cacheControl = d),
                (this.contentDisposition = f),
                (this.contentEncoding = p),
                (this.contentLanguage = m),
                (this.contentType = h),
                g &&
                  ((this.signedOid = g.signedObjectId),
                  (this.signedTenantId = g.signedTenantId),
                  (this.signedStartsOn = g.signedStartsOn),
                  (this.signedExpiresOn = g.signedExpiresOn),
                  (this.signedService = g.signedService),
                  (this.signedVersion = g.signedVersion),
                  (this.preauthorizedAgentObjectId = _),
                  (this.correlationId = v))));
        }
        toString() {
          let e =
              `sv.ss.srt.spr.st.se.sip.si.ses.skoid.sktid.skt.ske.sks.skv.sr.sp.sig.rscc.rscd.rsce.rscl.rsct.saoid.scid.sduoid`.split(
                `.`,
              ),
            t = [];
          for (let n of e)
            switch (n) {
              case `sv`:
                this.tryAppendQueryParameter(t, n, this.version);
                break;
              case `ss`:
                this.tryAppendQueryParameter(t, n, this.services);
                break;
              case `srt`:
                this.tryAppendQueryParameter(t, n, this.resourceTypes);
                break;
              case `spr`:
                this.tryAppendQueryParameter(t, n, this.protocol);
                break;
              case `st`:
                this.tryAppendQueryParameter(
                  t,
                  n,
                  this.startsOn ? my(this.startsOn, !1) : void 0,
                );
                break;
              case `se`:
                this.tryAppendQueryParameter(
                  t,
                  n,
                  this.expiresOn ? my(this.expiresOn, !1) : void 0,
                );
                break;
              case `sip`:
                this.tryAppendQueryParameter(
                  t,
                  n,
                  this.ipRange ? Iy(this.ipRange) : void 0,
                );
                break;
              case `si`:
                this.tryAppendQueryParameter(t, n, this.identifier);
                break;
              case `ses`:
                this.tryAppendQueryParameter(t, n, this.encryptionScope);
                break;
              case `skoid`:
                this.tryAppendQueryParameter(t, n, this.signedOid);
                break;
              case `sktid`:
                this.tryAppendQueryParameter(t, n, this.signedTenantId);
                break;
              case `skt`:
                this.tryAppendQueryParameter(
                  t,
                  n,
                  this.signedStartsOn ? my(this.signedStartsOn, !1) : void 0,
                );
                break;
              case `ske`:
                this.tryAppendQueryParameter(
                  t,
                  n,
                  this.signedExpiresOn ? my(this.signedExpiresOn, !1) : void 0,
                );
                break;
              case `sks`:
                this.tryAppendQueryParameter(t, n, this.signedService);
                break;
              case `skv`:
                this.tryAppendQueryParameter(t, n, this.signedVersion);
                break;
              case `sr`:
                this.tryAppendQueryParameter(t, n, this.resource);
                break;
              case `sp`:
                this.tryAppendQueryParameter(t, n, this.permissions);
                break;
              case `sig`:
                this.tryAppendQueryParameter(t, n, this.signature);
                break;
              case `rscc`:
                this.tryAppendQueryParameter(t, n, this.cacheControl);
                break;
              case `rscd`:
                this.tryAppendQueryParameter(t, n, this.contentDisposition);
                break;
              case `rsce`:
                this.tryAppendQueryParameter(t, n, this.contentEncoding);
                break;
              case `rscl`:
                this.tryAppendQueryParameter(t, n, this.contentLanguage);
                break;
              case `rsct`:
                this.tryAppendQueryParameter(t, n, this.contentType);
                break;
              case `saoid`:
                this.tryAppendQueryParameter(
                  t,
                  n,
                  this.preauthorizedAgentObjectId,
                );
                break;
              case `scid`:
                this.tryAppendQueryParameter(t, n, this.correlationId);
                break;
              case `sduoid`:
                this.tryAppendQueryParameter(t, n, this.delegatedUserObjectId);
            }
          return t.join(`&`);
        }
        tryAppendQueryParameter(e, t, n) {
          n &&
            ((t = encodeURIComponent(t)),
            (n = encodeURIComponent(n)),
            t.length > 0 && n.length > 0 && e.push(`${t}=${n}`));
        }
      }));
  }))();
}
function By(e, t, n) {
  return Vy(e, t, n).sasQueryParameters;
}
function Vy(e, t, n) {
  let r = e.version ? e.version : Uu,
    i = t instanceof uu ? t : void 0,
    a;
  if (
    (i === void 0 && n !== void 0 && (a = new Bu(n, t)),
    i === void 0 && a === void 0)
  )
    throw TypeError(
      `Invalid sharedKeyCredential, userDelegationKey or accountName.`,
    );
  if (r >= `2020-12-06`)
    return i === void 0 ? (r >= `2025-07-05` ? Jy(e, a) : qy(e, a)) : Wy(e, i);
  if (r >= `2018-11-09`)
    return i === void 0 ? (r >= `2020-02-10` ? Ky(e, a) : Gy(e, a)) : Uy(e, i);
  if (r >= `2015-04-05`) {
    if (i !== void 0) return Hy(e, i);
    throw RangeError(
      `'version' must be >= '2018-11-09' when generating user delegation SAS using user delegation key.`,
    );
  }
  throw RangeError(`'version' must be >= '2015-04-05'.`);
}
function Hy(e, t) {
  if (((e = Xy(e)), !e.identifier && !(e.permissions && e.expiresOn)))
    throw RangeError(
      `Must provide 'permissions' and 'expiresOn' for Blob SAS generation when 'identifier' is not provided.`,
    );
  let n = `c`;
  e.blobName && (n = `b`);
  let r;
  e.permissions &&
    (r = e.blobName
      ? My.parse(e.permissions.toString()).toString()
      : Py.parse(e.permissions.toString()).toString());
  let i = [
      r || ``,
      e.startsOn ? my(e.startsOn, !1) : ``,
      e.expiresOn ? my(e.expiresOn, !1) : ``,
      Yy(t.accountName, e.containerName, e.blobName),
      e.identifier,
      e.ipRange ? Iy(e.ipRange) : ``,
      e.protocol ? e.protocol : ``,
      e.version,
      e.cacheControl ? e.cacheControl : ``,
      e.contentDisposition ? e.contentDisposition : ``,
      e.contentEncoding ? e.contentEncoding : ``,
      e.contentLanguage ? e.contentLanguage : ``,
      e.contentType ? e.contentType : ``,
    ].join(`
`),
    a = t.computeHMACSHA256(i);
  return {
    sasQueryParameters: new Ry(
      e.version,
      a,
      r,
      void 0,
      void 0,
      e.protocol,
      e.startsOn,
      e.expiresOn,
      e.ipRange,
      e.identifier,
      n,
      e.cacheControl,
      e.contentDisposition,
      e.contentEncoding,
      e.contentLanguage,
      e.contentType,
    ),
    stringToSign: i,
  };
}
function Uy(e, t) {
  if (((e = Xy(e)), !e.identifier && !(e.permissions && e.expiresOn)))
    throw RangeError(
      `Must provide 'permissions' and 'expiresOn' for Blob SAS generation when 'identifier' is not provided.`,
    );
  let n = `c`,
    r = e.snapshotTime;
  e.blobName &&
    ((n = `b`),
    e.snapshotTime
      ? (n = `bs`)
      : e.versionId && ((n = `bv`), (r = e.versionId)));
  let i;
  e.permissions &&
    (i = e.blobName
      ? My.parse(e.permissions.toString()).toString()
      : Py.parse(e.permissions.toString()).toString());
  let a = [
      i || ``,
      e.startsOn ? my(e.startsOn, !1) : ``,
      e.expiresOn ? my(e.expiresOn, !1) : ``,
      Yy(t.accountName, e.containerName, e.blobName),
      e.identifier,
      e.ipRange ? Iy(e.ipRange) : ``,
      e.protocol ? e.protocol : ``,
      e.version,
      n,
      r,
      e.cacheControl ? e.cacheControl : ``,
      e.contentDisposition ? e.contentDisposition : ``,
      e.contentEncoding ? e.contentEncoding : ``,
      e.contentLanguage ? e.contentLanguage : ``,
      e.contentType ? e.contentType : ``,
    ].join(`
`),
    o = t.computeHMACSHA256(a);
  return {
    sasQueryParameters: new Ry(
      e.version,
      o,
      i,
      void 0,
      void 0,
      e.protocol,
      e.startsOn,
      e.expiresOn,
      e.ipRange,
      e.identifier,
      n,
      e.cacheControl,
      e.contentDisposition,
      e.contentEncoding,
      e.contentLanguage,
      e.contentType,
    ),
    stringToSign: a,
  };
}
function Wy(e, t) {
  if (((e = Xy(e)), !e.identifier && !(e.permissions && e.expiresOn)))
    throw RangeError(
      `Must provide 'permissions' and 'expiresOn' for Blob SAS generation when 'identifier' is not provided.`,
    );
  let n = `c`,
    r = e.snapshotTime;
  e.blobName &&
    ((n = `b`),
    e.snapshotTime
      ? (n = `bs`)
      : e.versionId && ((n = `bv`), (r = e.versionId)));
  let i;
  e.permissions &&
    (i = e.blobName
      ? My.parse(e.permissions.toString()).toString()
      : Py.parse(e.permissions.toString()).toString());
  let a = [
      i || ``,
      e.startsOn ? my(e.startsOn, !1) : ``,
      e.expiresOn ? my(e.expiresOn, !1) : ``,
      Yy(t.accountName, e.containerName, e.blobName),
      e.identifier,
      e.ipRange ? Iy(e.ipRange) : ``,
      e.protocol ? e.protocol : ``,
      e.version,
      n,
      r,
      e.encryptionScope,
      e.cacheControl ? e.cacheControl : ``,
      e.contentDisposition ? e.contentDisposition : ``,
      e.contentEncoding ? e.contentEncoding : ``,
      e.contentLanguage ? e.contentLanguage : ``,
      e.contentType ? e.contentType : ``,
    ].join(`
`),
    o = t.computeHMACSHA256(a);
  return {
    sasQueryParameters: new Ry(
      e.version,
      o,
      i,
      void 0,
      void 0,
      e.protocol,
      e.startsOn,
      e.expiresOn,
      e.ipRange,
      e.identifier,
      n,
      e.cacheControl,
      e.contentDisposition,
      e.contentEncoding,
      e.contentLanguage,
      e.contentType,
      void 0,
      void 0,
      void 0,
      e.encryptionScope,
    ),
    stringToSign: a,
  };
}
function Gy(e, t) {
  if (((e = Xy(e)), !e.permissions || !e.expiresOn))
    throw RangeError(
      `Must provide 'permissions' and 'expiresOn' for Blob SAS generation when generating user delegation SAS.`,
    );
  let n = `c`,
    r = e.snapshotTime;
  e.blobName &&
    ((n = `b`),
    e.snapshotTime
      ? (n = `bs`)
      : e.versionId && ((n = `bv`), (r = e.versionId)));
  let i;
  e.permissions &&
    (i = e.blobName
      ? My.parse(e.permissions.toString()).toString()
      : Py.parse(e.permissions.toString()).toString());
  let a = [
      i || ``,
      e.startsOn ? my(e.startsOn, !1) : ``,
      e.expiresOn ? my(e.expiresOn, !1) : ``,
      Yy(t.accountName, e.containerName, e.blobName),
      t.userDelegationKey.signedObjectId,
      t.userDelegationKey.signedTenantId,
      t.userDelegationKey.signedStartsOn
        ? my(t.userDelegationKey.signedStartsOn, !1)
        : ``,
      t.userDelegationKey.signedExpiresOn
        ? my(t.userDelegationKey.signedExpiresOn, !1)
        : ``,
      t.userDelegationKey.signedService,
      t.userDelegationKey.signedVersion,
      e.ipRange ? Iy(e.ipRange) : ``,
      e.protocol ? e.protocol : ``,
      e.version,
      n,
      r,
      e.cacheControl,
      e.contentDisposition,
      e.contentEncoding,
      e.contentLanguage,
      e.contentType,
    ].join(`
`),
    o = t.computeHMACSHA256(a);
  return {
    sasQueryParameters: new Ry(
      e.version,
      o,
      i,
      void 0,
      void 0,
      e.protocol,
      e.startsOn,
      e.expiresOn,
      e.ipRange,
      e.identifier,
      n,
      e.cacheControl,
      e.contentDisposition,
      e.contentEncoding,
      e.contentLanguage,
      e.contentType,
      t.userDelegationKey,
    ),
    stringToSign: a,
  };
}
function Ky(e, t) {
  if (((e = Xy(e)), !e.permissions || !e.expiresOn))
    throw RangeError(
      `Must provide 'permissions' and 'expiresOn' for Blob SAS generation when generating user delegation SAS.`,
    );
  let n = `c`,
    r = e.snapshotTime;
  e.blobName &&
    ((n = `b`),
    e.snapshotTime
      ? (n = `bs`)
      : e.versionId && ((n = `bv`), (r = e.versionId)));
  let i;
  e.permissions &&
    (i = e.blobName
      ? My.parse(e.permissions.toString()).toString()
      : Py.parse(e.permissions.toString()).toString());
  let a = [
      i || ``,
      e.startsOn ? my(e.startsOn, !1) : ``,
      e.expiresOn ? my(e.expiresOn, !1) : ``,
      Yy(t.accountName, e.containerName, e.blobName),
      t.userDelegationKey.signedObjectId,
      t.userDelegationKey.signedTenantId,
      t.userDelegationKey.signedStartsOn
        ? my(t.userDelegationKey.signedStartsOn, !1)
        : ``,
      t.userDelegationKey.signedExpiresOn
        ? my(t.userDelegationKey.signedExpiresOn, !1)
        : ``,
      t.userDelegationKey.signedService,
      t.userDelegationKey.signedVersion,
      e.preauthorizedAgentObjectId,
      void 0,
      e.correlationId,
      e.ipRange ? Iy(e.ipRange) : ``,
      e.protocol ? e.protocol : ``,
      e.version,
      n,
      r,
      e.cacheControl,
      e.contentDisposition,
      e.contentEncoding,
      e.contentLanguage,
      e.contentType,
    ].join(`
`),
    o = t.computeHMACSHA256(a);
  return {
    sasQueryParameters: new Ry(
      e.version,
      o,
      i,
      void 0,
      void 0,
      e.protocol,
      e.startsOn,
      e.expiresOn,
      e.ipRange,
      e.identifier,
      n,
      e.cacheControl,
      e.contentDisposition,
      e.contentEncoding,
      e.contentLanguage,
      e.contentType,
      t.userDelegationKey,
      e.preauthorizedAgentObjectId,
      e.correlationId,
    ),
    stringToSign: a,
  };
}
function qy(e, t) {
  if (((e = Xy(e)), !e.permissions || !e.expiresOn))
    throw RangeError(
      `Must provide 'permissions' and 'expiresOn' for Blob SAS generation when generating user delegation SAS.`,
    );
  let n = `c`,
    r = e.snapshotTime;
  e.blobName &&
    ((n = `b`),
    e.snapshotTime
      ? (n = `bs`)
      : e.versionId && ((n = `bv`), (r = e.versionId)));
  let i;
  e.permissions &&
    (i = e.blobName
      ? My.parse(e.permissions.toString()).toString()
      : Py.parse(e.permissions.toString()).toString());
  let a = [
      i || ``,
      e.startsOn ? my(e.startsOn, !1) : ``,
      e.expiresOn ? my(e.expiresOn, !1) : ``,
      Yy(t.accountName, e.containerName, e.blobName),
      t.userDelegationKey.signedObjectId,
      t.userDelegationKey.signedTenantId,
      t.userDelegationKey.signedStartsOn
        ? my(t.userDelegationKey.signedStartsOn, !1)
        : ``,
      t.userDelegationKey.signedExpiresOn
        ? my(t.userDelegationKey.signedExpiresOn, !1)
        : ``,
      t.userDelegationKey.signedService,
      t.userDelegationKey.signedVersion,
      e.preauthorizedAgentObjectId,
      void 0,
      e.correlationId,
      e.ipRange ? Iy(e.ipRange) : ``,
      e.protocol ? e.protocol : ``,
      e.version,
      n,
      r,
      e.encryptionScope,
      e.cacheControl,
      e.contentDisposition,
      e.contentEncoding,
      e.contentLanguage,
      e.contentType,
    ].join(`
`),
    o = t.computeHMACSHA256(a);
  return {
    sasQueryParameters: new Ry(
      e.version,
      o,
      i,
      void 0,
      void 0,
      e.protocol,
      e.startsOn,
      e.expiresOn,
      e.ipRange,
      e.identifier,
      n,
      e.cacheControl,
      e.contentDisposition,
      e.contentEncoding,
      e.contentLanguage,
      e.contentType,
      t.userDelegationKey,
      e.preauthorizedAgentObjectId,
      e.correlationId,
      e.encryptionScope,
    ),
    stringToSign: a,
  };
}
function Jy(e, t) {
  if (((e = Xy(e)), !e.permissions || !e.expiresOn))
    throw RangeError(
      `Must provide 'permissions' and 'expiresOn' for Blob SAS generation when generating user delegation SAS.`,
    );
  let n = `c`,
    r = e.snapshotTime;
  e.blobName &&
    ((n = `b`),
    e.snapshotTime
      ? (n = `bs`)
      : e.versionId && ((n = `bv`), (r = e.versionId)));
  let i;
  e.permissions &&
    (i = e.blobName
      ? My.parse(e.permissions.toString()).toString()
      : Py.parse(e.permissions.toString()).toString());
  let a = [
      i || ``,
      e.startsOn ? my(e.startsOn, !1) : ``,
      e.expiresOn ? my(e.expiresOn, !1) : ``,
      Yy(t.accountName, e.containerName, e.blobName),
      t.userDelegationKey.signedObjectId,
      t.userDelegationKey.signedTenantId,
      t.userDelegationKey.signedStartsOn
        ? my(t.userDelegationKey.signedStartsOn, !1)
        : ``,
      t.userDelegationKey.signedExpiresOn
        ? my(t.userDelegationKey.signedExpiresOn, !1)
        : ``,
      t.userDelegationKey.signedService,
      t.userDelegationKey.signedVersion,
      e.preauthorizedAgentObjectId,
      void 0,
      e.correlationId,
      void 0,
      e.delegatedUserObjectId,
      e.ipRange ? Iy(e.ipRange) : ``,
      e.protocol ? e.protocol : ``,
      e.version,
      n,
      r,
      e.encryptionScope,
      e.cacheControl,
      e.contentDisposition,
      e.contentEncoding,
      e.contentLanguage,
      e.contentType,
    ].join(`
`),
    o = t.computeHMACSHA256(a);
  return {
    sasQueryParameters: new Ry(
      e.version,
      o,
      i,
      void 0,
      void 0,
      e.protocol,
      e.startsOn,
      e.expiresOn,
      e.ipRange,
      e.identifier,
      n,
      e.cacheControl,
      e.contentDisposition,
      e.contentEncoding,
      e.contentLanguage,
      e.contentType,
      t.userDelegationKey,
      e.preauthorizedAgentObjectId,
      e.correlationId,
      e.encryptionScope,
      e.delegatedUserObjectId,
    ),
    stringToSign: a,
  };
}
function Yy(e, t, n) {
  let r = [`/blob/${e}/${t}`];
  return (n && r.push(`/${n}`), r.join(``));
}
function Xy(e) {
  let t = e.version ? e.version : Uu;
  if (e.snapshotTime && t < `2018-11-09`)
    throw RangeError(
      `'version' must be >= '2018-11-09' when providing 'snapshotTime'.`,
    );
  if (e.blobName === void 0 && e.snapshotTime)
    throw RangeError(`Must provide 'blobName' when providing 'snapshotTime'.`);
  if (e.versionId && t < `2019-10-10`)
    throw RangeError(
      `'version' must be >= '2019-10-10' when providing 'versionId'.`,
    );
  if (e.blobName === void 0 && e.versionId)
    throw RangeError(`Must provide 'blobName' when providing 'versionId'.`);
  if (e.permissions && e.permissions.setImmutabilityPolicy && t < `2020-08-04`)
    throw RangeError(
      `'version' must be >= '2020-08-04' when provided 'i' permission.`,
    );
  if (e.permissions && e.permissions.deleteVersion && t < `2019-10-10`)
    throw RangeError(
      `'version' must be >= '2019-10-10' when providing 'x' permission.`,
    );
  if (e.permissions && e.permissions.permanentDelete && t < `2019-10-10`)
    throw RangeError(
      `'version' must be >= '2019-10-10' when providing 'y' permission.`,
    );
  if (e.permissions && e.permissions.tag && t < `2019-12-12`)
    throw RangeError(
      `'version' must be >= '2019-12-12' when providing 't' permission.`,
    );
  if (
    t < `2020-02-10` &&
    e.permissions &&
    (e.permissions.move || e.permissions.execute)
  )
    throw RangeError(
      `'version' must be >= '2020-02-10' when providing the 'm' or 'e' permission.`,
    );
  if (t < `2021-04-10` && e.permissions && e.permissions.filterByTags)
    throw RangeError(
      `'version' must be >= '2021-04-10' when providing the 'f' permission.`,
    );
  if (t < `2020-02-10` && (e.preauthorizedAgentObjectId || e.correlationId))
    throw RangeError(
      `'version' must be >= '2020-02-10' when providing 'preauthorizedAgentObjectId' or 'correlationId'.`,
    );
  if (e.encryptionScope && t < `2020-12-06`)
    throw RangeError(
      `'version' must be >= '2020-12-06' when provided 'encryptionScope' in SAS.`,
    );
  return ((e.version = t), e);
}
function Zy() {
  return (Zy = e(() => {
    (Ny(), Fy(), du(), zy(), nd(), Oy(), Vu());
  }))();
}
var Qy;
function $y() {
  return ($y = e(() => {
    (Ba(),
      nd(),
      jy(),
      Oy(),
      (Qy = class {
        _leaseId;
        _url;
        _containerOrBlobOperation;
        _isContainer;
        get leaseId() {
          return this._leaseId;
        }
        get url() {
          return this._url;
        }
        constructor(e, t) {
          let n = e.storageClientContext;
          ((this._url = e.url),
            e.name === void 0
              ? ((this._isContainer = !0),
                (this._containerOrBlobOperation = n.container))
              : ((this._isContainer = !1),
                (this._containerOrBlobOperation = n.blob)),
            (t ||= Ra()),
            (this._leaseId = t));
        }
        async acquireLease(e, t = {}) {
          if (
            this._isContainer &&
            ((t.conditions?.ifMatch && t.conditions?.ifMatch !== ``) ||
              (t.conditions?.ifNoneMatch && t.conditions?.ifNoneMatch !== ``) ||
              t.conditions?.tagConditions)
          )
            throw RangeError(
              `The IfMatch, IfNoneMatch and tags access conditions are ignored by the service. Values other than undefined or their default values are not acceptable.`,
            );
          return Z.withSpan(`BlobLeaseClient-acquireLease`, t, async (n) =>
            X(
              await this._containerOrBlobOperation.acquireLease({
                abortSignal: t.abortSignal,
                duration: e,
                modifiedAccessConditions: {
                  ...t.conditions,
                  ifTags: t.conditions?.tagConditions,
                },
                proposedLeaseId: this._leaseId,
                tracingOptions: n.tracingOptions,
              }),
            ),
          );
        }
        async changeLease(e, t = {}) {
          if (
            this._isContainer &&
            ((t.conditions?.ifMatch && t.conditions?.ifMatch !== ``) ||
              (t.conditions?.ifNoneMatch && t.conditions?.ifNoneMatch !== ``) ||
              t.conditions?.tagConditions)
          )
            throw RangeError(
              `The IfMatch, IfNoneMatch and tags access conditions are ignored by the service. Values other than undefined or their default values are not acceptable.`,
            );
          return Z.withSpan(`BlobLeaseClient-changeLease`, t, async (n) => {
            let r = X(
              await this._containerOrBlobOperation.changeLease(
                this._leaseId,
                e,
                {
                  abortSignal: t.abortSignal,
                  modifiedAccessConditions: {
                    ...t.conditions,
                    ifTags: t.conditions?.tagConditions,
                  },
                  tracingOptions: n.tracingOptions,
                },
              ),
            );
            return ((this._leaseId = e), r);
          });
        }
        async releaseLease(e = {}) {
          if (
            this._isContainer &&
            ((e.conditions?.ifMatch && e.conditions?.ifMatch !== ``) ||
              (e.conditions?.ifNoneMatch && e.conditions?.ifNoneMatch !== ``) ||
              e.conditions?.tagConditions)
          )
            throw RangeError(
              `The IfMatch, IfNoneMatch and tags access conditions are ignored by the service. Values other than undefined or their default values are not acceptable.`,
            );
          return Z.withSpan(`BlobLeaseClient-releaseLease`, e, async (t) =>
            X(
              await this._containerOrBlobOperation.releaseLease(this._leaseId, {
                abortSignal: e.abortSignal,
                modifiedAccessConditions: {
                  ...e.conditions,
                  ifTags: e.conditions?.tagConditions,
                },
                tracingOptions: t.tracingOptions,
              }),
            ),
          );
        }
        async renewLease(e = {}) {
          if (
            this._isContainer &&
            ((e.conditions?.ifMatch && e.conditions?.ifMatch !== ``) ||
              (e.conditions?.ifNoneMatch && e.conditions?.ifNoneMatch !== ``) ||
              e.conditions?.tagConditions)
          )
            throw RangeError(
              `The IfMatch, IfNoneMatch and tags access conditions are ignored by the service. Values other than undefined or their default values are not acceptable.`,
            );
          return Z.withSpan(`BlobLeaseClient-renewLease`, e, async (t) =>
            this._containerOrBlobOperation.renewLease(this._leaseId, {
              abortSignal: e.abortSignal,
              modifiedAccessConditions: {
                ...e.conditions,
                ifTags: e.conditions?.tagConditions,
              },
              tracingOptions: t.tracingOptions,
            }),
          );
        }
        async breakLease(e, t = {}) {
          if (
            this._isContainer &&
            ((t.conditions?.ifMatch && t.conditions?.ifMatch !== ``) ||
              (t.conditions?.ifNoneMatch && t.conditions?.ifNoneMatch !== ``) ||
              t.conditions?.tagConditions)
          )
            throw RangeError(
              `The IfMatch, IfNoneMatch and tags access conditions are ignored by the service. Values other than undefined or their default values are not acceptable.`,
            );
          return Z.withSpan(`BlobLeaseClient-breakLease`, t, async (n) => {
            let r = {
              abortSignal: t.abortSignal,
              breakPeriod: e,
              modifiedAccessConditions: {
                ...t.conditions,
                ifTags: t.conditions?.tagConditions,
              },
              tracingOptions: n.tracingOptions,
            };
            return X(await this._containerOrBlobOperation.breakLease(r));
          });
        }
      }));
  }))();
}
var eb;
function tb() {
  return (tb = e(() => {
    eb = class {
      get acceptRanges() {
        return this.originalResponse.acceptRanges;
      }
      get cacheControl() {
        return this.originalResponse.cacheControl;
      }
      get contentDisposition() {
        return this.originalResponse.contentDisposition;
      }
      get contentEncoding() {
        return this.originalResponse.contentEncoding;
      }
      get contentLanguage() {
        return this.originalResponse.contentLanguage;
      }
      get blobSequenceNumber() {
        return this.originalResponse.blobSequenceNumber;
      }
      get blobType() {
        return this.originalResponse.blobType;
      }
      get contentLength() {
        return this.originalResponse.contentLength;
      }
      get contentMD5() {
        return this.originalResponse.contentMD5;
      }
      get contentRange() {
        return this.originalResponse.contentRange;
      }
      get contentType() {
        return this.originalResponse.contentType;
      }
      get copyCompletedOn() {}
      get copyId() {
        return this.originalResponse.copyId;
      }
      get copyProgress() {
        return this.originalResponse.copyProgress;
      }
      get copySource() {
        return this.originalResponse.copySource;
      }
      get copyStatus() {
        return this.originalResponse.copyStatus;
      }
      get copyStatusDescription() {
        return this.originalResponse.copyStatusDescription;
      }
      get leaseDuration() {
        return this.originalResponse.leaseDuration;
      }
      get leaseState() {
        return this.originalResponse.leaseState;
      }
      get leaseStatus() {
        return this.originalResponse.leaseStatus;
      }
      get date() {
        return this.originalResponse.date;
      }
      get blobCommittedBlockCount() {
        return this.originalResponse.blobCommittedBlockCount;
      }
      get etag() {
        return this.originalResponse.etag;
      }
      get errorCode() {
        return this.originalResponse.errorCode;
      }
      get isServerEncrypted() {
        return this.originalResponse.isServerEncrypted;
      }
      get blobContentMD5() {
        return this.originalResponse.blobContentMD5;
      }
      get lastModified() {
        return this.originalResponse.lastModified;
      }
      get metadata() {
        return this.originalResponse.metadata;
      }
      get requestId() {
        return this.originalResponse.requestId;
      }
      get clientRequestId() {
        return this.originalResponse.clientRequestId;
      }
      get version() {
        return this.originalResponse.version;
      }
      get encryptionKeySha256() {
        return this.originalResponse.encryptionKeySha256;
      }
      get contentCrc64() {
        return this.originalResponse.contentCrc64;
      }
      get blobBody() {
        throw Error(`Quick query in browser is not supported yet.`);
      }
      get readableStreamBody() {}
      get _response() {
        return this.originalResponse._response;
      }
      originalResponse;
      constructor(e, t = {}) {
        this.originalResponse = e;
      }
    };
  }))();
}
function nb(e) {
  if (e !== void 0) return e;
}
function rb(e, t) {
  if (e && !t)
    throw RangeError(
      `Customer-provided encryption key must be used over HTTPS.`,
    );
  e && !e.encryptionAlgorithm && (e.encryptionAlgorithm = Zu);
}
var ib, ab, ob;
function sb() {
  return (sb = e(() => {
    (nd(),
      (function (e) {
        ((e.Hot = `Hot`),
          (e.Cool = `Cool`),
          (e.Cold = `Cold`),
          (e.Archive = `Archive`));
      })((ib ||= {})),
      (function (e) {
        ((e.P4 = `P4`),
          (e.P6 = `P6`),
          (e.P10 = `P10`),
          (e.P15 = `P15`),
          (e.P20 = `P20`),
          (e.P30 = `P30`),
          (e.P40 = `P40`),
          (e.P50 = `P50`),
          (e.P60 = `P60`),
          (e.P70 = `P70`),
          (e.P80 = `P80`));
      })((ab ||= {})),
      (function (e) {
        ((e.StorageOAuthScopes = `https://storage.azure.com/.default`),
          (e.DiskComputeOAuthScopes = `https://disk.compute.azure.com/.default`));
      })((ob ||= {})));
  }))();
}
function cb(e) {
  let t = (e._response.parsedBody.pageRange || []).map((e) => ({
      offset: e.start,
      count: e.end - e.start,
    })),
    n = (e._response.parsedBody.clearRange || []).map((e) => ({
      offset: e.start,
      count: e.end - e.start,
    }));
  return {
    ...e,
    pageRange: t,
    clearRange: n,
    _response: { ...e._response, parsedBody: { pageRange: t, clearRange: n } },
  };
}
var lb, ub, db;
function fb() {
  return (fb = e(() => {
    ((lb = class e extends Error {
      constructor(t) {
        (super(t),
          (this.name = `PollerStoppedError`),
          Object.setPrototypeOf(this, e.prototype));
      }
    }),
      (ub = class e extends Error {
        constructor(t) {
          (super(t),
            (this.name = `PollerCancelledError`),
            Object.setPrototypeOf(this, e.prototype));
        }
      }),
      (db = class {
        constructor(e) {
          ((this.resolveOnUnsuccessful = !1),
            (this.stopped = !0),
            (this.pollProgressCallbacks = []),
            (this.operation = e),
            (this.promise = new Promise((e, t) => {
              ((this.resolve = e), (this.reject = t));
            })),
            this.promise.catch(() => {}));
        }
        async startPolling(e = {}) {
          for (this.stopped &&= !1; !this.isStopped() && !this.isDone(); )
            (await this.poll(e), await this.delay());
        }
        async pollOnce(e = {}) {
          (this.isDone() ||
            (this.operation = await this.operation.update({
              abortSignal: e.abortSignal,
              fireProgress: this.fireProgress.bind(this),
            })),
            this.processUpdatedState());
        }
        fireProgress(e) {
          for (let t of this.pollProgressCallbacks) t(e);
        }
        async cancelOnce(e = {}) {
          this.operation = await this.operation.cancel(e);
        }
        poll(e = {}) {
          if (!this.pollOncePromise) {
            this.pollOncePromise = this.pollOnce(e);
            let t = () => {
              this.pollOncePromise = void 0;
            };
            this.pollOncePromise.then(t, t).catch(this.reject);
          }
          return this.pollOncePromise;
        }
        processUpdatedState() {
          if (
            this.operation.state.error &&
            ((this.stopped = !0), !this.resolveOnUnsuccessful)
          )
            throw (
              this.reject(this.operation.state.error),
              this.operation.state.error
            );
          if (
            this.operation.state.isCancelled &&
            ((this.stopped = !0), !this.resolveOnUnsuccessful)
          ) {
            let e = new ub(`Operation was canceled`);
            throw (this.reject(e), e);
          }
          this.isDone() && this.resolve && this.resolve(this.getResult());
        }
        async pollUntilDone(e = {}) {
          return (
            this.stopped && this.startPolling(e).catch(this.reject),
            this.processUpdatedState(),
            this.promise
          );
        }
        onProgress(e) {
          return (
            this.pollProgressCallbacks.push(e),
            () => {
              this.pollProgressCallbacks = this.pollProgressCallbacks.filter(
                (t) => t !== e,
              );
            }
          );
        }
        isDone() {
          let e = this.operation.state;
          return !!(e.isCompleted || e.isCancelled || e.error);
        }
        stopPolling() {
          this.stopped ||
            ((this.stopped = !0),
            this.reject &&
              this.reject(new lb(`This poller is already stopped`)));
        }
        isStopped() {
          return this.stopped;
        }
        cancelOperation(e = {}) {
          if (!this.cancelPromise) this.cancelPromise = this.cancelOnce(e);
          else if (e.abortSignal)
            throw Error(`A cancel request is currently pending`);
          return this.cancelPromise;
        }
        getOperationState() {
          return this.operation.state;
        }
        getResult() {
          return this.operation.state.result;
        }
        toString() {
          return this.operation.toString();
        }
      }));
  }))();
}
function pb(e) {
  return { state: { ...e }, cancel: hb, toString: _b, update: gb };
}
var mb, hb, gb, _b;
function vb() {
  return (vb = e(() => {
    (Ba(),
      fb(),
      (mb = class extends db {
        intervalInMs;
        constructor(e) {
          let {
              blobClient: t,
              copySource: n,
              intervalInMs: r = 15e3,
              onProgress: i,
              resumeFrom: a,
              startCopyFromURLOptions: o,
            } = e,
            s;
          a && (s = JSON.parse(a).state);
          let c = pb({
            ...s,
            blobClient: t,
            copySource: n,
            startCopyFromURLOptions: o,
          });
          (super(c),
            typeof i == `function` && this.onProgress(i),
            (this.intervalInMs = r));
        }
        delay() {
          return Ma(this.intervalInMs);
        }
      }),
      (hb = async function (e = {}) {
        let t = this.state,
          { copyId: n } = t;
        return t.isCompleted
          ? pb(t)
          : n
            ? (await t.blobClient.abortCopyFromURL(n, {
                abortSignal: e.abortSignal,
              }),
              (t.isCancelled = !0),
              pb(t))
            : ((t.isCancelled = !0), pb(t));
      }),
      (gb = async function (e = {}) {
        let t = this.state,
          { blobClient: n, copySource: r, startCopyFromURLOptions: i } = t;
        if (!t.isStarted) {
          t.isStarted = !0;
          let e = await n.startCopyFromURL(r, i);
          ((t.copyId = e.copyId),
            e.copyStatus === `success` &&
              ((t.result = e), (t.isCompleted = !0)));
        } else if (!t.isCompleted)
          try {
            let n = await t.blobClient.getProperties({
                abortSignal: e.abortSignal,
              }),
              { copyStatus: r, copyProgress: i } = n,
              a = t.copyProgress;
            (i && (t.copyProgress = i),
              r === `pending` && i !== a && typeof e.fireProgress == `function`
                ? e.fireProgress(t)
                : r === `success`
                  ? ((t.result = n), (t.isCompleted = !0))
                  : r === `failed` &&
                    ((t.error = Error(
                      `Blob copy failed with reason: "${n.copyStatusDescription || `unknown`}"`,
                    )),
                    (t.isCompleted = !0)));
          } catch (e) {
            ((t.error = e), (t.isCompleted = !0));
          }
        return pb(t);
      }),
      (_b = function () {
        return JSON.stringify({ state: this.state }, (e, t) => {
          if (e !== `blobClient`) return t;
        });
      }));
  }))();
}
function yb(e) {
  if (e.offset < 0) throw RangeError(`Range.offset cannot be smaller than 0.`);
  if (e.count && e.count <= 0)
    throw RangeError(
      `Range.count must be larger than 0. Leave it undefined if you want a range from offset to the end.`,
    );
  return e.count
    ? `bytes=${e.offset}-${e.offset + e.count - 1}`
    : `bytes=${e.offset}-`;
}
var bb = n((e, t) => {
    var n = typeof Reflect == `object` ? Reflect : null,
      r =
        n && typeof n.apply == `function`
          ? n.apply
          : function (e, t, n) {
              return Function.prototype.apply.call(e, t, n);
            },
      i =
        n && typeof n.ownKeys == `function`
          ? n.ownKeys
          : Object.getOwnPropertySymbols
            ? function (e) {
                return Object.getOwnPropertyNames(e).concat(
                  Object.getOwnPropertySymbols(e),
                );
              }
            : function (e) {
                return Object.getOwnPropertyNames(e);
              };
    function a(e) {
      console && console.warn && console.warn(e);
    }
    var o =
      Number.isNaN ||
      function (e) {
        return e !== e;
      };
    function s() {
      s.init.call(this);
    }
    ((t.exports = s),
      (t.exports.once = y),
      (s.EventEmitter = s),
      (s.prototype._events = void 0),
      (s.prototype._eventsCount = 0),
      (s.prototype._maxListeners = void 0));
    var c = 10;
    function l(e) {
      if (typeof e != `function`)
        throw TypeError(
          `The "listener" argument must be of type Function. Received type ` +
            typeof e,
        );
    }
    (Object.defineProperty(s, "defaultMaxListeners", {
      enumerable: !0,
      get: function () {
        return c;
      },
      set: function (e) {
        if (typeof e != `number` || e < 0 || o(e))
          throw RangeError(
            `The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ` +
              e +
              `.`,
          );
        c = e;
      },
    }),
      (s.init = function () {
        ((this._events === void 0 ||
          this._events === Object.getPrototypeOf(this)._events) &&
          ((this._events = Object.create(null)), (this._eventsCount = 0)),
          (this._maxListeners = this._maxListeners || void 0));
      }),
      (s.prototype.setMaxListeners = function (e) {
        if (typeof e != `number` || e < 0 || o(e))
          throw RangeError(
            `The value of "n" is out of range. It must be a non-negative number. Received ` +
              e +
              `.`,
          );
        return ((this._maxListeners = e), this);
      }));
    function u(e) {
      return e._maxListeners === void 0
        ? s.defaultMaxListeners
        : e._maxListeners;
    }
    ((s.prototype.getMaxListeners = function () {
      return u(this);
    }),
      (s.prototype.emit = function (e) {
        for (var t = [], n = 1; n < arguments.length; n++) t.push(arguments[n]);
        var i = e === `error`,
          a = this._events;
        if (a !== void 0) i &&= a.error === void 0;
        else if (!i) return !1;
        if (i) {
          var o;
          if ((t.length > 0 && (o = t[0]), o instanceof Error)) throw o;
          var s = Error(`Unhandled error.` + (o ? ` (` + o.message + `)` : ``));
          throw ((s.context = o), s);
        }
        var c = a[e];
        if (c === void 0) return !1;
        if (typeof c == `function`) r(c, this, t);
        else
          for (var l = c.length, u = g(c, l), n = 0; n < l; ++n)
            r(u[n], this, t);
        return !0;
      }));
    function d(e, t, n, r) {
      var i, o, s;
      if (
        (l(n),
        (o = e._events),
        o === void 0
          ? ((o = e._events = Object.create(null)), (e._eventsCount = 0))
          : (o.newListener !== void 0 &&
              (e.emit(`newListener`, t, n.listener ? n.listener : n),
              (o = e._events)),
            (s = o[t])),
        s === void 0)
      )
        ((s = o[t] = n), ++e._eventsCount);
      else if (
        (typeof s == `function`
          ? (s = o[t] = r ? [n, s] : [s, n])
          : r
            ? s.unshift(n)
            : s.push(n),
        (i = u(e)),
        i > 0 && s.length > i && !s.warned)
      ) {
        s.warned = !0;
        var c = Error(
          `Possible EventEmitter memory leak detected. ` +
            s.length +
            ` ` +
            String(t) +
            ` listeners added. Use emitter.setMaxListeners() to increase limit`,
        );
        ((c.name = `MaxListenersExceededWarning`),
          (c.emitter = e),
          (c.type = t),
          (c.count = s.length),
          a(c));
      }
      return e;
    }
    ((s.prototype.addListener = function (e, t) {
      return d(this, e, t, !1);
    }),
      (s.prototype.on = s.prototype.addListener),
      (s.prototype.prependListener = function (e, t) {
        return d(this, e, t, !0);
      }));
    function f() {
      if (!this.fired)
        return (
          this.target.removeListener(this.type, this.wrapFn),
          (this.fired = !0),
          arguments.length === 0
            ? this.listener.call(this.target)
            : this.listener.apply(this.target, arguments)
        );
    }
    function p(e, t, n) {
      var r = { fired: !1, wrapFn: void 0, target: e, type: t, listener: n },
        i = f.bind(r);
      return ((i.listener = n), (r.wrapFn = i), i);
    }
    ((s.prototype.once = function (e, t) {
      return (l(t), this.on(e, p(this, e, t)), this);
    }),
      (s.prototype.prependOnceListener = function (e, t) {
        return (l(t), this.prependListener(e, p(this, e, t)), this);
      }),
      (s.prototype.removeListener = function (e, t) {
        var n, r, i, a, o;
        if (
          (l(t), (r = this._events), r === void 0 || ((n = r[e]), n === void 0))
        )
          return this;
        if (n === t || n.listener === t)
          --this._eventsCount === 0
            ? (this._events = Object.create(null))
            : (delete r[e],
              r.removeListener &&
                this.emit(`removeListener`, e, n.listener || t));
        else if (typeof n != `function`) {
          for (i = -1, a = n.length - 1; a >= 0; a--)
            if (n[a] === t || n[a].listener === t) {
              ((o = n[a].listener), (i = a));
              break;
            }
          if (i < 0) return this;
          (i === 0 ? n.shift() : _(n, i),
            n.length === 1 && (r[e] = n[0]),
            r.removeListener !== void 0 &&
              this.emit(`removeListener`, e, o || t));
        }
        return this;
      }),
      (s.prototype.off = s.prototype.removeListener),
      (s.prototype.removeAllListeners = function (e) {
        var t,
          n = this._events,
          r;
        if (n === void 0) return this;
        if (n.removeListener === void 0)
          return (
            arguments.length === 0
              ? ((this._events = Object.create(null)), (this._eventsCount = 0))
              : n[e] !== void 0 &&
                (--this._eventsCount === 0
                  ? (this._events = Object.create(null))
                  : delete n[e]),
            this
          );
        if (arguments.length === 0) {
          var i = Object.keys(n),
            a;
          for (r = 0; r < i.length; ++r)
            ((a = i[r]), a !== `removeListener` && this.removeAllListeners(a));
          return (
            this.removeAllListeners(`removeListener`),
            (this._events = Object.create(null)),
            (this._eventsCount = 0),
            this
          );
        }
        if (((t = n[e]), typeof t == `function`)) this.removeListener(e, t);
        else if (t !== void 0)
          for (r = t.length - 1; r >= 0; r--) this.removeListener(e, t[r]);
        return this;
      }));
    function m(e, t, n) {
      var r = e._events;
      if (r === void 0) return [];
      var i = r[t];
      return i === void 0
        ? []
        : typeof i == `function`
          ? n
            ? [i.listener || i]
            : [i]
          : n
            ? v(i)
            : g(i, i.length);
    }
    ((s.prototype.listeners = function (e) {
      return m(this, e, !0);
    }),
      (s.prototype.rawListeners = function (e) {
        return m(this, e, !1);
      }),
      (s.listenerCount = function (e, t) {
        return typeof e.listenerCount == `function`
          ? e.listenerCount(t)
          : h.call(e, t);
      }),
      (s.prototype.listenerCount = h));
    function h(e) {
      var t = this._events;
      if (t !== void 0) {
        var n = t[e];
        if (typeof n == `function`) return 1;
        if (n !== void 0) return n.length;
      }
      return 0;
    }
    s.prototype.eventNames = function () {
      return this._eventsCount > 0 ? i(this._events) : [];
    };
    function g(e, t) {
      for (var n = Array(t), r = 0; r < t; ++r) n[r] = e[r];
      return n;
    }
    function _(e, t) {
      for (; t + 1 < e.length; t++) e[t] = e[t + 1];
      e.pop();
    }
    function v(e) {
      for (var t = Array(e.length), n = 0; n < t.length; ++n)
        t[n] = e[n].listener || e[n];
      return t;
    }
    function y(e, t) {
      return new Promise(function (n, r) {
        function i(n) {
          (e.removeListener(t, a), r(n));
        }
        function a() {
          (typeof e.removeListener == `function` &&
            e.removeListener(`error`, i),
            n([].slice.call(arguments)));
        }
        (x(e, t, a, { once: !0 }), t !== `error` && b(e, i, { once: !0 }));
      });
    }
    function b(e, t, n) {
      typeof e.on == `function` && x(e, `error`, t, n);
    }
    function x(e, t, n, r) {
      if (typeof e.on == `function`) r.once ? e.once(t, n) : e.on(t, n);
      else if (typeof e.addEventListener == `function`)
        e.addEventListener(t, function i(a) {
          (r.once && e.removeEventListener(t, i), n(a));
        });
      else
        throw TypeError(
          `The "emitter" argument must be of type EventEmitter. Received type ` +
            typeof e,
        );
    }
  }),
  xb,
  Sb,
  Cb;
function wb() {
  return (wb = e(() => {
    ((xb = bb()),
      (function (e) {
        ((e[(e.Good = 0)] = `Good`), (e[(e.Error = 1)] = `Error`));
      })((Sb ||= {})),
      (Cb = class {
        concurrency;
        actives = 0;
        completed = 0;
        offset = 0;
        operations = [];
        state = Sb.Good;
        emitter;
        constructor(e = 5) {
          if (e < 1) throw RangeError(`concurrency must be larger than 0`);
          ((this.concurrency = e), (this.emitter = new xb.EventEmitter()));
        }
        addOperation(e) {
          this.operations.push(async () => {
            try {
              (this.actives++,
                await e(),
                this.actives--,
                this.completed++,
                this.parallelExecute());
            } catch (e) {
              this.emitter.emit(`error`, e);
            }
          });
        }
        async do() {
          return this.operations.length === 0
            ? Promise.resolve()
            : (this.parallelExecute(),
              new Promise((e, t) => {
                (this.emitter.on(`finish`, e),
                  this.emitter.on(`error`, (e) => {
                    ((this.state = Sb.Error), t(e));
                  }));
              }));
        }
        nextOperation() {
          return this.offset < this.operations.length
            ? this.operations[this.offset++]
            : null;
        }
        parallelExecute() {
          if (this.state !== Sb.Error) {
            if (this.completed >= this.operations.length) {
              this.emitter.emit(`finish`);
              return;
            }
            for (; this.actives < this.concurrency; ) {
              let e = this.nextOperation();
              if (e) e();
              else return;
            }
          }
        }
      }));
  }))();
}
var Tb, Eb;
function Db() {
  return (Db = e(() => {
    ((Tb = function () {}), (Eb = function () {}));
  }))();
}
var Ob, kb, Ab, jb;
function Mb() {
  return (Mb = e(() => {
    (ro(),
      Ba(),
      tb(),
      lu(),
      du(),
      sb(),
      _d(),
      vb(),
      Ay(),
      wb(),
      Bl(),
      nd(),
      jy(),
      Oy(),
      Db(),
      Zy(),
      $y(),
      (Ob = class e extends ky {
        blobContext;
        _name;
        _containerName;
        _versionId;
        _snapshot;
        get name() {
          return this._name;
        }
        get containerName() {
          return this._containerName;
        }
        constructor(e, t, n, r) {
          r ||= {};
          let i, a;
          if (rd(t)) ((a = e), (i = t));
          else if ((za && t instanceof uu) || t instanceof cu || as(t))
            ((a = e), (r = n), (i = id(t, r)));
          else if (!t && typeof t != `string`)
            ((a = e),
              n && typeof n != `string` && (r = n),
              (i = id(new cu(), r)));
          else if (t && typeof t == `string` && n && typeof n == `string`) {
            let o = t,
              s = n,
              c = sy(e);
            if (c.kind === `AccountConnString`) {
              if (za) {
                let e = new uu(c.accountName, c.accountKey);
                ((a = ly(
                  ly(c.url, encodeURIComponent(o)),
                  encodeURIComponent(s),
                )),
                  r.proxyOptions || (r.proxyOptions = to(c.proxyUri)),
                  (i = id(e, r)));
              } else
                throw Error(
                  `Account connection string is only supported in Node.js environment`,
                );
            } else if (c.kind === `SASConnString`)
              ((a =
                ly(ly(c.url, encodeURIComponent(o)), encodeURIComponent(s)) +
                `?` +
                c.accountSas),
                (i = id(new cu(), r)));
            else
              throw Error(
                `Connection string must be either an Account connection string or a SAS connection string`,
              );
          } else
            throw Error(
              `Expecting non-empty strings for containerName and blobName parameters`,
            );
          (super(a, i),
            ({ blobName: this._name, containerName: this._containerName } =
              this.getBlobAndContainerNamesFromUrl()),
            (this.blobContext = this.storageClientContext.blob),
            (this._snapshot = dy(this.url, Yu.Parameters.SNAPSHOT)),
            (this._versionId = dy(this.url, Yu.Parameters.VERSIONID)));
        }
        withSnapshot(t) {
          return new e(
            uy(this.url, Yu.Parameters.SNAPSHOT, t.length === 0 ? void 0 : t),
            this.pipeline,
          );
        }
        withVersion(t) {
          return new e(
            uy(this.url, Yu.Parameters.VERSIONID, t.length === 0 ? void 0 : t),
            this.pipeline,
          );
        }
        getAppendBlobClient() {
          return new kb(this.url, this.pipeline);
        }
        getBlockBlobClient() {
          return new Ab(this.url, this.pipeline);
        }
        getPageBlobClient() {
          return new jb(this.url, this.pipeline);
        }
        async download(e = 0, t, n = {}) {
          return (
            (n.conditions = n.conditions || {}),
            (n.conditions = n.conditions || {}),
            rb(n.customerProvidedKey, this.isHttps),
            Z.withSpan(`BlobClient-download`, n, async (r) => {
              let i = X(
                  await this.blobContext.download({
                    abortSignal: n.abortSignal,
                    leaseAccessConditions: n.conditions,
                    modifiedAccessConditions: {
                      ...n.conditions,
                      ifTags: n.conditions?.tagConditions,
                    },
                    requestOptions: {
                      onDownloadProgress: za ? void 0 : n.onProgress,
                    },
                    range: e === 0 && !t ? void 0 : yb({ offset: e, count: t }),
                    rangeGetContentMD5: n.rangeGetContentMD5,
                    rangeGetContentCRC64: n.rangeGetContentCrc64,
                    snapshot: n.snapshot,
                    cpkInfo: n.customerProvidedKey,
                    tracingOptions: r.tracingOptions,
                  }),
                ),
                a = {
                  ...i,
                  _response: i._response,
                  objectReplicationDestinationPolicyId:
                    i.objectReplicationPolicyId,
                  objectReplicationSourceProperties: Ty(
                    i.objectReplicationRules,
                  ),
                };
              if (!za) return a;
              if (
                ((n.maxRetryRequests === void 0 || n.maxRetryRequests < 0) &&
                  (n.maxRetryRequests = 5),
                i.contentLength === void 0)
              )
                throw RangeError(
                  `File download response doesn't contain valid content length header`,
                );
              if (!i.etag)
                throw RangeError(
                  `File download response doesn't contain valid etag header`,
                );
              return new 1(
                a,
                async (t) => {
                  let r = {
                    leaseAccessConditions: n.conditions,
                    modifiedAccessConditions: {
                      ifMatch: n.conditions.ifMatch || i.etag,
                      ifModifiedSince: n.conditions.ifModifiedSince,
                      ifNoneMatch: n.conditions.ifNoneMatch,
                      ifUnmodifiedSince: n.conditions.ifUnmodifiedSince,
                      ifTags: n.conditions?.tagConditions,
                    },
                    range: yb({ count: e + i.contentLength - t, offset: t }),
                    rangeGetContentMD5: n.rangeGetContentMD5,
                    rangeGetContentCRC64: n.rangeGetContentCrc64,
                    snapshot: n.snapshot,
                    cpkInfo: n.customerProvidedKey,
                  };
                  return (
                    await this.blobContext.download({
                      abortSignal: n.abortSignal,
                      ...r,
                    })
                  ).readableStreamBody;
                },
                e,
                i.contentLength,
                {
                  maxRetryRequests: n.maxRetryRequests,
                  onProgress: n.onProgress,
                },
              );
            })
          );
        }
        async exists(e = {}) {
          return Z.withSpan(`BlobClient-exists`, e, async (t) => {
            try {
              return (
                rb(e.customerProvidedKey, this.isHttps),
                await this.getProperties({
                  abortSignal: e.abortSignal,
                  customerProvidedKey: e.customerProvidedKey,
                  conditions: e.conditions,
                  tracingOptions: t.tracingOptions,
                }),
                !0
              );
            } catch (e) {
              if (e.statusCode === 404) return !1;
              if (
                e.statusCode === 409 &&
                (e.details.errorCode ===
                  `BlobUsesCustomerSpecifiedEncryption` ||
                  e.details.errorCode ===
                    `BlobDoesNotUseCustomerSpecifiedEncryption`)
              )
                return !0;
              throw e;
            }
          });
        }
        async getProperties(e = {}) {
          return (
            (e.conditions = e.conditions || {}),
            rb(e.customerProvidedKey, this.isHttps),
            Z.withSpan(`BlobClient-getProperties`, e, async (t) => {
              let n = X(
                await this.blobContext.getProperties({
                  abortSignal: e.abortSignal,
                  leaseAccessConditions: e.conditions,
                  modifiedAccessConditions: {
                    ...e.conditions,
                    ifTags: e.conditions?.tagConditions,
                  },
                  cpkInfo: e.customerProvidedKey,
                  tracingOptions: t.tracingOptions,
                }),
              );
              return {
                ...n,
                _response: n._response,
                objectReplicationDestinationPolicyId:
                  n.objectReplicationPolicyId,
                objectReplicationSourceProperties: Ty(n.objectReplicationRules),
              };
            })
          );
        }
        async delete(e = {}) {
          return (
            (e.conditions = e.conditions || {}),
            Z.withSpan(`BlobClient-delete`, e, async (t) =>
              X(
                await this.blobContext.delete({
                  abortSignal: e.abortSignal,
                  deleteSnapshots: e.deleteSnapshots,
                  leaseAccessConditions: e.conditions,
                  modifiedAccessConditions: {
                    ...e.conditions,
                    ifTags: e.conditions?.tagConditions,
                  },
                  tracingOptions: t.tracingOptions,
                }),
              ),
            )
          );
        }
        async deleteIfExists(e = {}) {
          return Z.withSpan(`BlobClient-deleteIfExists`, e, async (e) => {
            try {
              let t = X(await this.delete(e));
              return { succeeded: !0, ...t, _response: t._response };
            } catch (e) {
              if (e.details?.errorCode === `BlobNotFound`)
                return {
                  succeeded: !1,
                  ...e.response?.parsedHeaders,
                  _response: e.response,
                };
              throw e;
            }
          });
        }
        async undelete(e = {}) {
          return Z.withSpan(`BlobClient-undelete`, e, async (t) =>
            X(
              await this.blobContext.undelete({
                abortSignal: e.abortSignal,
                tracingOptions: t.tracingOptions,
              }),
            ),
          );
        }
        async setHTTPHeaders(e, t = {}) {
          return (
            (t.conditions = t.conditions || {}),
            rb(t.customerProvidedKey, this.isHttps),
            Z.withSpan(`BlobClient-setHTTPHeaders`, t, async (n) =>
              X(
                await this.blobContext.setHttpHeaders({
                  abortSignal: t.abortSignal,
                  blobHttpHeaders: e,
                  leaseAccessConditions: t.conditions,
                  modifiedAccessConditions: {
                    ...t.conditions,
                    ifTags: t.conditions?.tagConditions,
                  },
                  tracingOptions: n.tracingOptions,
                }),
              ),
            )
          );
        }
        async setMetadata(e, t = {}) {
          return (
            (t.conditions = t.conditions || {}),
            rb(t.customerProvidedKey, this.isHttps),
            Z.withSpan(`BlobClient-setMetadata`, t, async (n) =>
              X(
                await this.blobContext.setMetadata({
                  abortSignal: t.abortSignal,
                  leaseAccessConditions: t.conditions,
                  metadata: e,
                  modifiedAccessConditions: {
                    ...t.conditions,
                    ifTags: t.conditions?.tagConditions,
                  },
                  cpkInfo: t.customerProvidedKey,
                  encryptionScope: t.encryptionScope,
                  tracingOptions: n.tracingOptions,
                }),
              ),
            )
          );
        }
        async setTags(e, t = {}) {
          return Z.withSpan(`BlobClient-setTags`, t, async (n) =>
            X(
              await this.blobContext.setTags({
                abortSignal: t.abortSignal,
                leaseAccessConditions: t.conditions,
                modifiedAccessConditions: {
                  ...t.conditions,
                  ifTags: t.conditions?.tagConditions,
                },
                blobModifiedAccessConditions: t.conditions,
                tracingOptions: n.tracingOptions,
                tags: Sy(e),
              }),
            ),
          );
        }
        async getTags(e = {}) {
          return Z.withSpan(`BlobClient-getTags`, e, async (t) => {
            let n = X(
              await this.blobContext.getTags({
                abortSignal: e.abortSignal,
                leaseAccessConditions: e.conditions,
                modifiedAccessConditions: {
                  ...e.conditions,
                  ifTags: e.conditions?.tagConditions,
                },
                blobModifiedAccessConditions: e.conditions,
                tracingOptions: t.tracingOptions,
              }),
            );
            return {
              ...n,
              _response: n._response,
              tags: Cy({ blobTagSet: n.blobTagSet }) || {},
            };
          });
        }
        getBlobLeaseClient(e) {
          return new Qy(this, e);
        }
        async createSnapshot(e = {}) {
          return (
            (e.conditions = e.conditions || {}),
            rb(e.customerProvidedKey, this.isHttps),
            Z.withSpan(`BlobClient-createSnapshot`, e, async (t) =>
              X(
                await this.blobContext.createSnapshot({
                  abortSignal: e.abortSignal,
                  leaseAccessConditions: e.conditions,
                  metadata: e.metadata,
                  modifiedAccessConditions: {
                    ...e.conditions,
                    ifTags: e.conditions?.tagConditions,
                  },
                  cpkInfo: e.customerProvidedKey,
                  encryptionScope: e.encryptionScope,
                  tracingOptions: t.tracingOptions,
                }),
              ),
            )
          );
        }
        async beginCopyFromURL(e, t = {}) {
          let n = new mb({
            blobClient: {
              abortCopyFromURL: (...e) => this.abortCopyFromURL(...e),
              getProperties: (...e) => this.getProperties(...e),
              startCopyFromURL: (...e) => this.startCopyFromURL(...e),
            },
            copySource: e,
            intervalInMs: t.intervalInMs,
            onProgress: t.onProgress,
            resumeFrom: t.resumeFrom,
            startCopyFromURLOptions: t,
          });
          return (await n.poll(), n);
        }
        async abortCopyFromURL(e, t = {}) {
          return Z.withSpan(`BlobClient-abortCopyFromURL`, t, async (n) =>
            X(
              await this.blobContext.abortCopyFromURL(e, {
                abortSignal: t.abortSignal,
                leaseAccessConditions: t.conditions,
                tracingOptions: n.tracingOptions,
              }),
            ),
          );
        }
        async syncCopyFromURL(e, t = {}) {
          return (
            (t.conditions = t.conditions || {}),
            (t.sourceConditions = t.sourceConditions || {}),
            Z.withSpan(`BlobClient-syncCopyFromURL`, t, async (n) =>
              X(
                await this.blobContext.copyFromURL(e, {
                  abortSignal: t.abortSignal,
                  metadata: t.metadata,
                  leaseAccessConditions: t.conditions,
                  modifiedAccessConditions: {
                    ...t.conditions,
                    ifTags: t.conditions?.tagConditions,
                  },
                  sourceModifiedAccessConditions: {
                    sourceIfMatch: t.sourceConditions?.ifMatch,
                    sourceIfModifiedSince: t.sourceConditions?.ifModifiedSince,
                    sourceIfNoneMatch: t.sourceConditions?.ifNoneMatch,
                    sourceIfUnmodifiedSince:
                      t.sourceConditions?.ifUnmodifiedSince,
                  },
                  sourceContentMD5: t.sourceContentMD5,
                  copySourceAuthorization: Ey(t.sourceAuthorization),
                  tier: nb(t.tier),
                  blobTagsString: xy(t.tags),
                  immutabilityPolicyExpiry: t.immutabilityPolicy?.expiriesOn,
                  immutabilityPolicyMode: t.immutabilityPolicy?.policyMode,
                  legalHold: t.legalHold,
                  encryptionScope: t.encryptionScope,
                  copySourceTags: t.copySourceTags,
                  fileRequestIntent: t.sourceShareTokenIntent,
                  tracingOptions: n.tracingOptions,
                }),
              ),
            )
          );
        }
        async setAccessTier(e, t = {}) {
          return Z.withSpan(`BlobClient-setAccessTier`, t, async (n) =>
            X(
              await this.blobContext.setTier(nb(e), {
                abortSignal: t.abortSignal,
                leaseAccessConditions: t.conditions,
                modifiedAccessConditions: {
                  ...t.conditions,
                  ifTags: t.conditions?.tagConditions,
                },
                rehydratePriority: t.rehydratePriority,
                tracingOptions: n.tracingOptions,
              }),
            ),
          );
        }
        async downloadToBuffer(e, t, n, r = {}) {
          let i,
            a = 0,
            o = 0,
            s = r;
          e instanceof Buffer
            ? ((i = e), (a = t || 0), (o = typeof n == `number` ? n : 0))
            : ((a = typeof e == `number` ? e : 0),
              (o = typeof t == `number` ? t : 0),
              (s = n || {}));
          let c = s.blockSize ?? 0;
          if (c < 0) throw RangeError(`blockSize option must be >= 0`);
          if ((c === 0 && (c = Ju), a < 0))
            throw RangeError(`offset option must be >= 0`);
          if (o && o <= 0)
            throw RangeError(`count option must be greater than 0`);
          return (
            s.conditions || (s.conditions = {}),
            Z.withSpan(`BlobClient-downloadToBuffer`, s, async (e) => {
              if (!o) {
                let t = await this.getProperties({
                  ...s,
                  tracingOptions: e.tracingOptions,
                });
                if (((o = t.contentLength - a), o < 0))
                  throw RangeError(
                    `offset ${a} shouldn't be larger than blob size ${t.contentLength}`,
                  );
              }
              if (!i)
                try {
                  i = Buffer.alloc(o);
                } catch (e) {
                  throw Error(
                    `Unable to allocate the buffer of size: ${o}(in bytes). Please try passing your own buffer to the "downloadToBuffer" method or try using other methods like "download" or "downloadToFile".\t ${e.message}`,
                  );
                }
              if (i.length < o)
                throw RangeError(
                  `The buffer's size should be equal to or larger than the request count of bytes: ${o}`,
                );
              let t = 0,
                n = new Cb(s.concurrency);
              for (let r = a; r < a + o; r += c)
                n.addOperation(async () => {
                  let n = a + o;
                  (r + c < n && (n = r + c),
                    (
                      await this.download(r, n - r, {
                        abortSignal: s.abortSignal,
                        conditions: s.conditions,
                        maxRetryRequests: s.maxRetryRequestsPerBlock,
                        customerProvidedKey: s.customerProvidedKey,
                        tracingOptions: e.tracingOptions,
                      })
                    ).readableStreamBody,
                    r - a,
                    n - a,
                    await void 0,
                    (t += n - r),
                    s.onProgress && s.onProgress({ loadedBytes: t }));
                });
              return (await n.do(), i);
            })
          );
        }
        async downloadToFile(e, t = 0, n, r = {}) {
          return Z.withSpan(`BlobClient-downloadToFile`, r, async (e) => {
            let i = await this.download(t, n, {
              ...r,
              tracingOptions: e.tracingOptions,
            });
            return (
              i.readableStreamBody && (i.readableStreamBody, await void 0),
              (i.blobDownloadStream = void 0),
              i
            );
          });
        }
        getBlobAndContainerNamesFromUrl() {
          let e, t;
          try {
            let n = new URL(this.url);
            if (n.host.split(`.`)[1] === `blob`) {
              let r = n.pathname.match(`/([^/]*)(/(.*))?`);
              ((e = r[1]), (t = r[3]));
            } else if (by(n)) {
              let r = n.pathname.match(`/([^/]*)/([^/]*)(/(.*))?`);
              ((e = r[2]), (t = r[4]));
            } else {
              let r = n.pathname.match(`/([^/]*)(/(.*))?`);
              ((e = r[1]), (t = r[3]));
            }
            if (
              ((e = decodeURIComponent(e)),
              (t = decodeURIComponent(t)),
              (t = t.replace(/\\/g, `/`)),
              !e)
            )
              throw Error(`Provided containerName is invalid.`);
            return { blobName: t, containerName: e };
          } catch {
            throw Error(
              `Unable to extract blobName and containerName with provided information.`,
            );
          }
        }
        async startCopyFromURL(e, t = {}) {
          return Z.withSpan(
            `BlobClient-startCopyFromURL`,
            t,
            async (n) => (
              (t.conditions = t.conditions || {}),
              (t.sourceConditions = t.sourceConditions || {}),
              X(
                await this.blobContext.startCopyFromURL(e, {
                  abortSignal: t.abortSignal,
                  leaseAccessConditions: t.conditions,
                  metadata: t.metadata,
                  modifiedAccessConditions: {
                    ...t.conditions,
                    ifTags: t.conditions?.tagConditions,
                  },
                  sourceModifiedAccessConditions: {
                    sourceIfMatch: t.sourceConditions.ifMatch,
                    sourceIfModifiedSince: t.sourceConditions.ifModifiedSince,
                    sourceIfNoneMatch: t.sourceConditions.ifNoneMatch,
                    sourceIfUnmodifiedSince:
                      t.sourceConditions.ifUnmodifiedSince,
                    sourceIfTags: t.sourceConditions.tagConditions,
                  },
                  immutabilityPolicyExpiry: t.immutabilityPolicy?.expiriesOn,
                  immutabilityPolicyMode: t.immutabilityPolicy?.policyMode,
                  legalHold: t.legalHold,
                  rehydratePriority: t.rehydratePriority,
                  tier: nb(t.tier),
                  blobTagsString: xy(t.tags),
                  sealBlob: t.sealBlob,
                  tracingOptions: n.tracingOptions,
                }),
              )
            ),
          );
        }
        generateSasUrl(e) {
          return new Promise((t) => {
            if (!(this.credential instanceof uu))
              throw RangeError(
                `Can only generate the SAS when the client is initialized with a shared key credential`,
              );
            let n = By(
              {
                containerName: this._containerName,
                blobName: this._name,
                snapshotTime: this._snapshot,
                versionId: this._versionId,
                ...e,
              },
              this.credential,
            ).toString();
            t(py(this.url, n));
          });
        }
        generateSasStringToSign(e) {
          if (!(this.credential instanceof uu))
            throw RangeError(
              `Can only generate the SAS when the client is initialized with a shared key credential`,
            );
          return Vy(
            {
              containerName: this._containerName,
              blobName: this._name,
              snapshotTime: this._snapshot,
              versionId: this._versionId,
              ...e,
            },
            this.credential,
          ).stringToSign;
        }
        generateUserDelegationSasUrl(e, t) {
          return new Promise((n) => {
            let r = By(
              {
                containerName: this._containerName,
                blobName: this._name,
                snapshotTime: this._snapshot,
                versionId: this._versionId,
                ...e,
              },
              t,
              this.accountName,
            ).toString();
            n(py(this.url, r));
          });
        }
        generateUserDelegationSasStringToSign(e, t) {
          return Vy(
            {
              containerName: this._containerName,
              blobName: this._name,
              snapshotTime: this._snapshot,
              versionId: this._versionId,
              ...e,
            },
            t,
            this.accountName,
          ).stringToSign;
        }
        async deleteImmutabilityPolicy(e = {}) {
          return Z.withSpan(
            `BlobClient-deleteImmutabilityPolicy`,
            e,
            async (e) =>
              X(
                await this.blobContext.deleteImmutabilityPolicy({
                  tracingOptions: e.tracingOptions,
                }),
              ),
          );
        }
        async setImmutabilityPolicy(e, t = {}) {
          return Z.withSpan(`BlobClient-setImmutabilityPolicy`, t, async (t) =>
            X(
              await this.blobContext.setImmutabilityPolicy({
                immutabilityPolicyExpiry: e.expiriesOn,
                immutabilityPolicyMode: e.policyMode,
                tracingOptions: t.tracingOptions,
              }),
            ),
          );
        }
        async setLegalHold(e, t = {}) {
          return Z.withSpan(`BlobClient-setLegalHold`, t, async (t) =>
            X(
              await this.blobContext.setLegalHold(e, {
                tracingOptions: t.tracingOptions,
              }),
            ),
          );
        }
        async getAccountInfo(e = {}) {
          return Z.withSpan(`BlobClient-getAccountInfo`, e, async (t) =>
            X(
              await this.blobContext.getAccountInfo({
                abortSignal: e.abortSignal,
                tracingOptions: t.tracingOptions,
              }),
            ),
          );
        }
      }),
      (kb = class e extends Ob {
        appendBlobContext;
        constructor(e, t, n, r) {
          let i, a;
          if (((r ||= {}), rd(t))) ((a = e), (i = t));
          else if ((za && t instanceof uu) || t instanceof cu || as(t))
            ((a = e), (r = n), (i = id(t, r)));
          else if (!t && typeof t != `string`) ((a = e), (i = id(new cu(), r)));
          else if (t && typeof t == `string` && n && typeof n == `string`) {
            let o = t,
              s = n,
              c = sy(e);
            if (c.kind === `AccountConnString`) {
              if (za) {
                let e = new uu(c.accountName, c.accountKey);
                ((a = ly(
                  ly(c.url, encodeURIComponent(o)),
                  encodeURIComponent(s),
                )),
                  r.proxyOptions || (r.proxyOptions = to(c.proxyUri)),
                  (i = id(e, r)));
              } else
                throw Error(
                  `Account connection string is only supported in Node.js environment`,
                );
            } else if (c.kind === `SASConnString`)
              ((a =
                ly(ly(c.url, encodeURIComponent(o)), encodeURIComponent(s)) +
                `?` +
                c.accountSas),
                (i = id(new cu(), r)));
            else
              throw Error(
                `Connection string must be either an Account connection string or a SAS connection string`,
              );
          } else
            throw Error(
              `Expecting non-empty strings for containerName and blobName parameters`,
            );
          (super(a, i),
            (this.appendBlobContext = this.storageClientContext.appendBlob));
        }
        withSnapshot(t) {
          return new e(
            uy(this.url, Yu.Parameters.SNAPSHOT, t.length === 0 ? void 0 : t),
            this.pipeline,
          );
        }
        async create(e = {}) {
          return (
            (e.conditions = e.conditions || {}),
            rb(e.customerProvidedKey, this.isHttps),
            Z.withSpan(`AppendBlobClient-create`, e, async (t) =>
              X(
                await this.appendBlobContext.create(0, {
                  abortSignal: e.abortSignal,
                  blobHttpHeaders: e.blobHTTPHeaders,
                  leaseAccessConditions: e.conditions,
                  metadata: e.metadata,
                  modifiedAccessConditions: {
                    ...e.conditions,
                    ifTags: e.conditions?.tagConditions,
                  },
                  cpkInfo: e.customerProvidedKey,
                  encryptionScope: e.encryptionScope,
                  immutabilityPolicyExpiry: e.immutabilityPolicy?.expiriesOn,
                  immutabilityPolicyMode: e.immutabilityPolicy?.policyMode,
                  legalHold: e.legalHold,
                  blobTagsString: xy(e.tags),
                  tracingOptions: t.tracingOptions,
                }),
              ),
            )
          );
        }
        async createIfNotExists(e = {}) {
          let t = { ifNoneMatch: `*` };
          return Z.withSpan(
            `AppendBlobClient-createIfNotExists`,
            e,
            async (e) => {
              try {
                let n = X(await this.create({ ...e, conditions: t }));
                return { succeeded: !0, ...n, _response: n._response };
              } catch (e) {
                if (e.details?.errorCode === `BlobAlreadyExists`)
                  return {
                    succeeded: !1,
                    ...e.response?.parsedHeaders,
                    _response: e.response,
                  };
                throw e;
              }
            },
          );
        }
        async seal(e = {}) {
          return (
            (e.conditions = e.conditions || {}),
            Z.withSpan(`AppendBlobClient-seal`, e, async (t) =>
              X(
                await this.appendBlobContext.seal({
                  abortSignal: e.abortSignal,
                  appendPositionAccessConditions: e.conditions,
                  leaseAccessConditions: e.conditions,
                  modifiedAccessConditions: {
                    ...e.conditions,
                    ifTags: e.conditions?.tagConditions,
                  },
                  tracingOptions: t.tracingOptions,
                }),
              ),
            )
          );
        }
        async appendBlock(e, t, n = {}) {
          return (
            (n.conditions = n.conditions || {}),
            rb(n.customerProvidedKey, this.isHttps),
            Z.withSpan(`AppendBlobClient-appendBlock`, n, async (r) =>
              X(
                await this.appendBlobContext.appendBlock(t, e, {
                  abortSignal: n.abortSignal,
                  appendPositionAccessConditions: n.conditions,
                  leaseAccessConditions: n.conditions,
                  modifiedAccessConditions: {
                    ...n.conditions,
                    ifTags: n.conditions?.tagConditions,
                  },
                  requestOptions: { onUploadProgress: n.onProgress },
                  transactionalContentMD5: n.transactionalContentMD5,
                  transactionalContentCrc64: n.transactionalContentCrc64,
                  cpkInfo: n.customerProvidedKey,
                  encryptionScope: n.encryptionScope,
                  tracingOptions: r.tracingOptions,
                }),
              ),
            )
          );
        }
        async appendBlockFromURL(e, t, n, r = {}) {
          return (
            (r.conditions = r.conditions || {}),
            (r.sourceConditions = r.sourceConditions || {}),
            rb(r.customerProvidedKey, this.isHttps),
            Z.withSpan(`AppendBlobClient-appendBlockFromURL`, r, async (i) =>
              X(
                await this.appendBlobContext.appendBlockFromUrl(e, 0, {
                  abortSignal: r.abortSignal,
                  sourceRange: yb({ offset: t, count: n }),
                  sourceContentMD5: r.sourceContentMD5,
                  sourceContentCrc64: r.sourceContentCrc64,
                  leaseAccessConditions: r.conditions,
                  appendPositionAccessConditions: r.conditions,
                  modifiedAccessConditions: {
                    ...r.conditions,
                    ifTags: r.conditions?.tagConditions,
                  },
                  sourceModifiedAccessConditions: {
                    sourceIfMatch: r.sourceConditions?.ifMatch,
                    sourceIfModifiedSince: r.sourceConditions?.ifModifiedSince,
                    sourceIfNoneMatch: r.sourceConditions?.ifNoneMatch,
                    sourceIfUnmodifiedSince:
                      r.sourceConditions?.ifUnmodifiedSince,
                  },
                  copySourceAuthorization: Ey(r.sourceAuthorization),
                  cpkInfo: r.customerProvidedKey,
                  encryptionScope: r.encryptionScope,
                  fileRequestIntent: r.sourceShareTokenIntent,
                  tracingOptions: i.tracingOptions,
                }),
              ),
            )
          );
        }
      }),
      (Ab = class e extends Ob {
        _blobContext;
        blockBlobContext;
        constructor(e, t, n, r) {
          let i, a;
          if (((r ||= {}), rd(t))) ((a = e), (i = t));
          else if ((za && t instanceof uu) || t instanceof cu || as(t))
            ((a = e), (r = n), (i = id(t, r)));
          else if (!t && typeof t != `string`)
            ((a = e),
              n && typeof n != `string` && (r = n),
              (i = id(new cu(), r)));
          else if (t && typeof t == `string` && n && typeof n == `string`) {
            let o = t,
              s = n,
              c = sy(e);
            if (c.kind === `AccountConnString`) {
              if (za) {
                let e = new uu(c.accountName, c.accountKey);
                ((a = ly(
                  ly(c.url, encodeURIComponent(o)),
                  encodeURIComponent(s),
                )),
                  r.proxyOptions || (r.proxyOptions = to(c.proxyUri)),
                  (i = id(e, r)));
              } else
                throw Error(
                  `Account connection string is only supported in Node.js environment`,
                );
            } else if (c.kind === `SASConnString`)
              ((a =
                ly(ly(c.url, encodeURIComponent(o)), encodeURIComponent(s)) +
                `?` +
                c.accountSas),
                (i = id(new cu(), r)));
            else
              throw Error(
                `Connection string must be either an Account connection string or a SAS connection string`,
              );
          } else
            throw Error(
              `Expecting non-empty strings for containerName and blobName parameters`,
            );
          (super(a, i),
            (this.blockBlobContext = this.storageClientContext.blockBlob),
            (this._blobContext = this.storageClientContext.blob));
        }
        withSnapshot(t) {
          return new e(
            uy(this.url, Yu.Parameters.SNAPSHOT, t.length === 0 ? void 0 : t),
            this.pipeline,
          );
        }
        async query(e, t = {}) {
          if ((rb(t.customerProvidedKey, this.isHttps), !za))
            throw Error(
              `This operation currently is only supported in Node.js.`,
            );
          return Z.withSpan(`BlockBlobClient-query`, t, async (n) => {
            let r = X(
              await this._blobContext.query({
                abortSignal: t.abortSignal,
                queryRequest: {
                  queryType: `SQL`,
                  expression: e,
                  inputSerialization: wy(t.inputTextConfiguration),
                  outputSerialization: wy(t.outputTextConfiguration),
                },
                leaseAccessConditions: t.conditions,
                modifiedAccessConditions: {
                  ...t.conditions,
                  ifTags: t.conditions?.tagConditions,
                },
                cpkInfo: t.customerProvidedKey,
                tracingOptions: n.tracingOptions,
              }),
            );
            return new eb(r, {
              abortSignal: t.abortSignal,
              onProgress: t.onProgress,
              onError: t.onError,
            });
          });
        }
        async upload(e, t, n = {}) {
          return (
            (n.conditions = n.conditions || {}),
            rb(n.customerProvidedKey, this.isHttps),
            Z.withSpan(`BlockBlobClient-upload`, n, async (r) =>
              X(
                await this.blockBlobContext.upload(t, e, {
                  abortSignal: n.abortSignal,
                  blobHttpHeaders: n.blobHTTPHeaders,
                  leaseAccessConditions: n.conditions,
                  metadata: n.metadata,
                  modifiedAccessConditions: {
                    ...n.conditions,
                    ifTags: n.conditions?.tagConditions,
                  },
                  requestOptions: { onUploadProgress: n.onProgress },
                  cpkInfo: n.customerProvidedKey,
                  encryptionScope: n.encryptionScope,
                  immutabilityPolicyExpiry: n.immutabilityPolicy?.expiriesOn,
                  immutabilityPolicyMode: n.immutabilityPolicy?.policyMode,
                  legalHold: n.legalHold,
                  tier: nb(n.tier),
                  blobTagsString: xy(n.tags),
                  tracingOptions: r.tracingOptions,
                }),
              ),
            )
          );
        }
        async syncUploadFromURL(e, t = {}) {
          return (
            (t.conditions = t.conditions || {}),
            rb(t.customerProvidedKey, this.isHttps),
            Z.withSpan(`BlockBlobClient-syncUploadFromURL`, t, async (n) =>
              X(
                await this.blockBlobContext.putBlobFromUrl(0, e, {
                  ...t,
                  blobHttpHeaders: t.blobHTTPHeaders,
                  leaseAccessConditions: t.conditions,
                  modifiedAccessConditions: {
                    ...t.conditions,
                    ifTags: t.conditions?.tagConditions,
                  },
                  sourceModifiedAccessConditions: {
                    sourceIfMatch: t.sourceConditions?.ifMatch,
                    sourceIfModifiedSince: t.sourceConditions?.ifModifiedSince,
                    sourceIfNoneMatch: t.sourceConditions?.ifNoneMatch,
                    sourceIfUnmodifiedSince:
                      t.sourceConditions?.ifUnmodifiedSince,
                    sourceIfTags: t.sourceConditions?.tagConditions,
                  },
                  cpkInfo: t.customerProvidedKey,
                  copySourceAuthorization: Ey(t.sourceAuthorization),
                  tier: nb(t.tier),
                  blobTagsString: xy(t.tags),
                  copySourceTags: t.copySourceTags,
                  fileRequestIntent: t.sourceShareTokenIntent,
                  tracingOptions: n.tracingOptions,
                }),
              ),
            )
          );
        }
        async stageBlock(e, t, n, r = {}) {
          return (
            rb(r.customerProvidedKey, this.isHttps),
            Z.withSpan(`BlockBlobClient-stageBlock`, r, async (i) =>
              X(
                await this.blockBlobContext.stageBlock(e, n, t, {
                  abortSignal: r.abortSignal,
                  leaseAccessConditions: r.conditions,
                  requestOptions: { onUploadProgress: r.onProgress },
                  transactionalContentMD5: r.transactionalContentMD5,
                  transactionalContentCrc64: r.transactionalContentCrc64,
                  cpkInfo: r.customerProvidedKey,
                  encryptionScope: r.encryptionScope,
                  tracingOptions: i.tracingOptions,
                }),
              ),
            )
          );
        }
        async stageBlockFromURL(e, t, n = 0, r, i = {}) {
          return (
            rb(i.customerProvidedKey, this.isHttps),
            Z.withSpan(`BlockBlobClient-stageBlockFromURL`, i, async (a) =>
              X(
                await this.blockBlobContext.stageBlockFromURL(e, 0, t, {
                  abortSignal: i.abortSignal,
                  leaseAccessConditions: i.conditions,
                  sourceContentMD5: i.sourceContentMD5,
                  sourceContentCrc64: i.sourceContentCrc64,
                  sourceRange:
                    n === 0 && !r ? void 0 : yb({ offset: n, count: r }),
                  cpkInfo: i.customerProvidedKey,
                  encryptionScope: i.encryptionScope,
                  copySourceAuthorization: Ey(i.sourceAuthorization),
                  fileRequestIntent: i.sourceShareTokenIntent,
                  tracingOptions: a.tracingOptions,
                }),
              ),
            )
          );
        }
        async commitBlockList(e, t = {}) {
          return (
            (t.conditions = t.conditions || {}),
            rb(t.customerProvidedKey, this.isHttps),
            Z.withSpan(`BlockBlobClient-commitBlockList`, t, async (n) =>
              X(
                await this.blockBlobContext.commitBlockList(
                  { latest: e },
                  {
                    abortSignal: t.abortSignal,
                    blobHttpHeaders: t.blobHTTPHeaders,
                    leaseAccessConditions: t.conditions,
                    metadata: t.metadata,
                    modifiedAccessConditions: {
                      ...t.conditions,
                      ifTags: t.conditions?.tagConditions,
                    },
                    cpkInfo: t.customerProvidedKey,
                    encryptionScope: t.encryptionScope,
                    immutabilityPolicyExpiry: t.immutabilityPolicy?.expiriesOn,
                    immutabilityPolicyMode: t.immutabilityPolicy?.policyMode,
                    legalHold: t.legalHold,
                    tier: nb(t.tier),
                    blobTagsString: xy(t.tags),
                    tracingOptions: n.tracingOptions,
                  },
                ),
              ),
            )
          );
        }
        async getBlockList(e, t = {}) {
          return Z.withSpan(`BlockBlobClient-getBlockList`, t, async (n) => {
            let r = X(
              await this.blockBlobContext.getBlockList(e, {
                abortSignal: t.abortSignal,
                leaseAccessConditions: t.conditions,
                modifiedAccessConditions: {
                  ...t.conditions,
                  ifTags: t.conditions?.tagConditions,
                },
                tracingOptions: n.tracingOptions,
              }),
            );
            return (
              (r.committedBlocks ||= []),
              (r.uncommittedBlocks ||= []),
              r
            );
          });
        }
        async uploadData(e, t = {}) {
          return Z.withSpan(`BlockBlobClient-uploadData`, t, async (t) => {
            if (za) {
              let n;
              return (
                e instanceof Buffer
                  ? (n = e)
                  : e instanceof ArrayBuffer
                    ? (n = Buffer.from(e))
                    : ((e = e),
                      (n = Buffer.from(e.buffer, e.byteOffset, e.byteLength))),
                this.uploadSeekableInternal(
                  (e, t) => n.slice(e, e + t),
                  n.byteLength,
                  t,
                )
              );
            }
            {
              let n = new Blob([e]);
              return this.uploadSeekableInternal(
                (e, t) => n.slice(e, e + t),
                n.size,
                t,
              );
            }
          });
        }
        async uploadBrowserData(e, t = {}) {
          return Z.withSpan(
            `BlockBlobClient-uploadBrowserData`,
            t,
            async (t) => {
              let n = new Blob([e]);
              return this.uploadSeekableInternal(
                (e, t) => n.slice(e, e + t),
                n.size,
                t,
              );
            },
          );
        }
        async uploadSeekableInternal(e, t, n = {}) {
          let r = n.blockSize ?? 0;
          if (r < 0 || r > 4194304e3)
            throw RangeError(`blockSize option must be >= 0 and <= ${Gu}`);
          let i = n.maxSingleShotSize ?? 268435456;
          if (i < 0 || i > 268435456)
            throw RangeError(
              `maxSingleShotSize option must be >= 0 and <= ${Wu}`,
            );
          if (r === 0) {
            if (t > 4194304e3 * 5e4)
              throw RangeError(`${t} is too larger to upload to a block blob.`);
            t > i && ((r = Math.ceil(t / Ku)), r < 4194304 && (r = Ju));
          }
          return (
            (n.blobHTTPHeaders ||= {}),
            (n.conditions ||= {}),
            Z.withSpan(
              `BlockBlobClient-uploadSeekableInternal`,
              n,
              async (a) => {
                if (t <= i) return X(await this.upload(e(0, t), t, a));
                let o = Math.floor((t - 1) / r) + 1;
                if (o > 5e4)
                  throw RangeError(
                    `The buffer's size is too big or the BlockSize is too small;the number of blocks must be <= ${Ku}`,
                  );
                let s = [],
                  c = Ra(),
                  l = 0,
                  u = new Cb(n.concurrency);
                for (let i = 0; i < o; i++)
                  u.addOperation(async () => {
                    let u = gy(c, i),
                      d = r * i,
                      f = (i === o - 1 ? t : d + r) - d;
                    (s.push(u),
                      await this.stageBlock(u, e(d, f), f, {
                        abortSignal: n.abortSignal,
                        conditions: n.conditions,
                        encryptionScope: n.encryptionScope,
                        tracingOptions: a.tracingOptions,
                      }),
                      (l += f),
                      n.onProgress && n.onProgress({ loadedBytes: l }));
                  });
                return (await u.do(), this.commitBlockList(s, a));
              },
            )
          );
        }
        async uploadFile(e, t = {}) {
          return Z.withSpan(`BlockBlobClient-uploadFile`, t, async (n) => {
            let r = (await Tb(e)).size;
            return this.uploadSeekableInternal(
              (t, n) => () =>
                Eb(e, { autoClose: !0, end: n ? t + n - 1 : 1 / 0, start: t }),
              r,
              { ...t, tracingOptions: n.tracingOptions },
            );
          });
        }
        async uploadStream(e, t = qu, n = 5, r = {}) {
          return (
            (r.blobHTTPHeaders ||= {}),
            (r.conditions ||= {}),
            Z.withSpan(`BlockBlobClient-uploadStream`, r, async (i) => {
              let a = 0,
                o = Ra(),
                s = 0,
                c = [];
              return (
                await new zl(
                  e,
                  t,
                  n,
                  async (e, t) => {
                    let n = gy(o, a);
                    (c.push(n),
                      a++,
                      await this.stageBlock(n, e, t, {
                        customerProvidedKey: r.customerProvidedKey,
                        conditions: r.conditions,
                        encryptionScope: r.encryptionScope,
                        tracingOptions: i.tracingOptions,
                      }),
                      (s += t),
                      r.onProgress && r.onProgress({ loadedBytes: s }));
                  },
                  Math.ceil((n / 4) * 3),
                ).do(),
                X(
                  await this.commitBlockList(c, {
                    ...r,
                    tracingOptions: i.tracingOptions,
                  }),
                )
              );
            })
          );
        }
      }),
      (jb = class e extends Ob {
        pageBlobContext;
        constructor(e, t, n, r) {
          let i, a;
          if (((r ||= {}), rd(t))) ((a = e), (i = t));
          else if ((za && t instanceof uu) || t instanceof cu || as(t))
            ((a = e), (r = n), (i = id(t, r)));
          else if (!t && typeof t != `string`) ((a = e), (i = id(new cu(), r)));
          else if (t && typeof t == `string` && n && typeof n == `string`) {
            let o = t,
              s = n,
              c = sy(e);
            if (c.kind === `AccountConnString`) {
              if (za) {
                let e = new uu(c.accountName, c.accountKey);
                ((a = ly(
                  ly(c.url, encodeURIComponent(o)),
                  encodeURIComponent(s),
                )),
                  r.proxyOptions || (r.proxyOptions = to(c.proxyUri)),
                  (i = id(e, r)));
              } else
                throw Error(
                  `Account connection string is only supported in Node.js environment`,
                );
            } else if (c.kind === `SASConnString`)
              ((a =
                ly(ly(c.url, encodeURIComponent(o)), encodeURIComponent(s)) +
                `?` +
                c.accountSas),
                (i = id(new cu(), r)));
            else
              throw Error(
                `Connection string must be either an Account connection string or a SAS connection string`,
              );
          } else
            throw Error(
              `Expecting non-empty strings for containerName and blobName parameters`,
            );
          (super(a, i),
            (this.pageBlobContext = this.storageClientContext.pageBlob));
        }
        withSnapshot(t) {
          return new e(
            uy(this.url, Yu.Parameters.SNAPSHOT, t.length === 0 ? void 0 : t),
            this.pipeline,
          );
        }
        async create(e, t = {}) {
          return (
            (t.conditions = t.conditions || {}),
            rb(t.customerProvidedKey, this.isHttps),
            Z.withSpan(`PageBlobClient-create`, t, async (n) =>
              X(
                await this.pageBlobContext.create(0, e, {
                  abortSignal: t.abortSignal,
                  blobHttpHeaders: t.blobHTTPHeaders,
                  blobSequenceNumber: t.blobSequenceNumber,
                  leaseAccessConditions: t.conditions,
                  metadata: t.metadata,
                  modifiedAccessConditions: {
                    ...t.conditions,
                    ifTags: t.conditions?.tagConditions,
                  },
                  cpkInfo: t.customerProvidedKey,
                  encryptionScope: t.encryptionScope,
                  immutabilityPolicyExpiry: t.immutabilityPolicy?.expiriesOn,
                  immutabilityPolicyMode: t.immutabilityPolicy?.policyMode,
                  legalHold: t.legalHold,
                  tier: nb(t.tier),
                  blobTagsString: xy(t.tags),
                  tracingOptions: n.tracingOptions,
                }),
              ),
            )
          );
        }
        async createIfNotExists(e, t = {}) {
          return Z.withSpan(
            `PageBlobClient-createIfNotExists`,
            t,
            async (n) => {
              try {
                let r = { ifNoneMatch: `*` },
                  i = X(
                    await this.create(e, {
                      ...t,
                      conditions: r,
                      tracingOptions: n.tracingOptions,
                    }),
                  );
                return { succeeded: !0, ...i, _response: i._response };
              } catch (e) {
                if (e.details?.errorCode === `BlobAlreadyExists`)
                  return {
                    succeeded: !1,
                    ...e.response?.parsedHeaders,
                    _response: e.response,
                  };
                throw e;
              }
            },
          );
        }
        async uploadPages(e, t, n, r = {}) {
          return (
            (r.conditions = r.conditions || {}),
            rb(r.customerProvidedKey, this.isHttps),
            Z.withSpan(`PageBlobClient-uploadPages`, r, async (i) =>
              X(
                await this.pageBlobContext.uploadPages(n, e, {
                  abortSignal: r.abortSignal,
                  leaseAccessConditions: r.conditions,
                  modifiedAccessConditions: {
                    ...r.conditions,
                    ifTags: r.conditions?.tagConditions,
                  },
                  requestOptions: { onUploadProgress: r.onProgress },
                  range: yb({ offset: t, count: n }),
                  sequenceNumberAccessConditions: r.conditions,
                  transactionalContentMD5: r.transactionalContentMD5,
                  transactionalContentCrc64: r.transactionalContentCrc64,
                  cpkInfo: r.customerProvidedKey,
                  encryptionScope: r.encryptionScope,
                  tracingOptions: i.tracingOptions,
                }),
              ),
            )
          );
        }
        async uploadPagesFromURL(e, t, n, r, i = {}) {
          return (
            (i.conditions = i.conditions || {}),
            (i.sourceConditions = i.sourceConditions || {}),
            rb(i.customerProvidedKey, this.isHttps),
            Z.withSpan(`PageBlobClient-uploadPagesFromURL`, i, async (a) =>
              X(
                await this.pageBlobContext.uploadPagesFromURL(
                  e,
                  yb({ offset: t, count: r }),
                  0,
                  yb({ offset: n, count: r }),
                  {
                    abortSignal: i.abortSignal,
                    sourceContentMD5: i.sourceContentMD5,
                    sourceContentCrc64: i.sourceContentCrc64,
                    leaseAccessConditions: i.conditions,
                    sequenceNumberAccessConditions: i.conditions,
                    modifiedAccessConditions: {
                      ...i.conditions,
                      ifTags: i.conditions?.tagConditions,
                    },
                    sourceModifiedAccessConditions: {
                      sourceIfMatch: i.sourceConditions?.ifMatch,
                      sourceIfModifiedSince:
                        i.sourceConditions?.ifModifiedSince,
                      sourceIfNoneMatch: i.sourceConditions?.ifNoneMatch,
                      sourceIfUnmodifiedSince:
                        i.sourceConditions?.ifUnmodifiedSince,
                    },
                    cpkInfo: i.customerProvidedKey,
                    encryptionScope: i.encryptionScope,
                    copySourceAuthorization: Ey(i.sourceAuthorization),
                    fileRequestIntent: i.sourceShareTokenIntent,
                    tracingOptions: a.tracingOptions,
                  },
                ),
              ),
            )
          );
        }
        async clearPages(e = 0, t, n = {}) {
          return (
            (n.conditions = n.conditions || {}),
            Z.withSpan(`PageBlobClient-clearPages`, n, async (r) =>
              X(
                await this.pageBlobContext.clearPages(0, {
                  abortSignal: n.abortSignal,
                  leaseAccessConditions: n.conditions,
                  modifiedAccessConditions: {
                    ...n.conditions,
                    ifTags: n.conditions?.tagConditions,
                  },
                  range: yb({ offset: e, count: t }),
                  sequenceNumberAccessConditions: n.conditions,
                  cpkInfo: n.customerProvidedKey,
                  encryptionScope: n.encryptionScope,
                  tracingOptions: r.tracingOptions,
                }),
              ),
            )
          );
        }
        async getPageRanges(e = 0, t, n = {}) {
          return (
            (n.conditions = n.conditions || {}),
            Z.withSpan(`PageBlobClient-getPageRanges`, n, async (r) =>
              cb(
                X(
                  await this.pageBlobContext.getPageRanges({
                    abortSignal: n.abortSignal,
                    leaseAccessConditions: n.conditions,
                    modifiedAccessConditions: {
                      ...n.conditions,
                      ifTags: n.conditions?.tagConditions,
                    },
                    range: yb({ offset: e, count: t }),
                    tracingOptions: r.tracingOptions,
                  }),
                ),
              ),
            )
          );
        }
        async listPageRangesSegment(e = 0, t, n, r = {}) {
          return Z.withSpan(
            `PageBlobClient-getPageRangesSegment`,
            r,
            async (i) =>
              X(
                await this.pageBlobContext.getPageRanges({
                  abortSignal: r.abortSignal,
                  leaseAccessConditions: r.conditions,
                  modifiedAccessConditions: {
                    ...r.conditions,
                    ifTags: r.conditions?.tagConditions,
                  },
                  range: yb({ offset: e, count: t }),
                  marker: n,
                  maxPageSize: r.maxPageSize,
                  tracingOptions: i.tracingOptions,
                }),
              ),
          );
        }
        async *listPageRangeItemSegments(e = 0, t, n, r = {}) {
          let i;
          if (n || n === void 0)
            do
              ((i = await this.listPageRangesSegment(e, t, n, r)),
                (n = i.continuationToken),
                yield await i);
            while (n);
        }
        async *listPageRangeItems(e = 0, t, n = {}) {
          let r;
          for await (let i of this.listPageRangeItemSegments(e, t, r, n))
            yield* Dy(i);
        }
        listPageRanges(e = 0, t, n = {}) {
          n.conditions = n.conditions || {};
          let r = this.listPageRangeItems(e, t, n);
          return {
            next() {
              return r.next();
            },
            [Symbol.asyncIterator]() {
              return this;
            },
            byPage: (r = {}) =>
              this.listPageRangeItemSegments(e, t, r.continuationToken, {
                maxPageSize: r.maxPageSize,
                ...n,
              }),
          };
        }
        async getPageRangesDiff(e, t, n, r = {}) {
          return (
            (r.conditions = r.conditions || {}),
            Z.withSpan(`PageBlobClient-getPageRangesDiff`, r, async (i) =>
              cb(
                X(
                  await this.pageBlobContext.getPageRangesDiff({
                    abortSignal: r.abortSignal,
                    leaseAccessConditions: r.conditions,
                    modifiedAccessConditions: {
                      ...r.conditions,
                      ifTags: r.conditions?.tagConditions,
                    },
                    prevsnapshot: n,
                    range: yb({ offset: e, count: t }),
                    tracingOptions: i.tracingOptions,
                  }),
                ),
              ),
            )
          );
        }
        async listPageRangesDiffSegment(e, t, n, r, i = {}) {
          return Z.withSpan(
            `PageBlobClient-getPageRangesDiffSegment`,
            i,
            async (a) =>
              X(
                await this.pageBlobContext.getPageRangesDiff({
                  abortSignal: i?.abortSignal,
                  leaseAccessConditions: i?.conditions,
                  modifiedAccessConditions: {
                    ...i?.conditions,
                    ifTags: i?.conditions?.tagConditions,
                  },
                  prevsnapshot: n,
                  range: yb({ offset: e, count: t }),
                  marker: r,
                  maxPageSize: i?.maxPageSize,
                  tracingOptions: a.tracingOptions,
                }),
              ),
          );
        }
        async *listPageRangeDiffItemSegments(e, t, n, r, i) {
          let a;
          if (r || r === void 0)
            do
              ((a = await this.listPageRangesDiffSegment(e, t, n, r, i)),
                (r = a.continuationToken),
                yield await a);
            while (r);
        }
        async *listPageRangeDiffItems(e, t, n, r) {
          let i;
          for await (let a of this.listPageRangeDiffItemSegments(e, t, n, i, r))
            yield* Dy(a);
        }
        listPageRangesDiff(e, t, n, r = {}) {
          r.conditions = r.conditions || {};
          let i = this.listPageRangeDiffItems(e, t, n, { ...r });
          return {
            next() {
              return i.next();
            },
            [Symbol.asyncIterator]() {
              return this;
            },
            byPage: (i = {}) =>
              this.listPageRangeDiffItemSegments(e, t, n, i.continuationToken, {
                maxPageSize: i.maxPageSize,
                ...r,
              }),
          };
        }
        async getPageRangesDiffForManagedDisks(e, t, n, r = {}) {
          return (
            (r.conditions = r.conditions || {}),
            Z.withSpan(
              `PageBlobClient-GetPageRangesDiffForManagedDisks`,
              r,
              async (i) =>
                cb(
                  X(
                    await this.pageBlobContext.getPageRangesDiff({
                      abortSignal: r.abortSignal,
                      leaseAccessConditions: r.conditions,
                      modifiedAccessConditions: {
                        ...r.conditions,
                        ifTags: r.conditions?.tagConditions,
                      },
                      prevSnapshotUrl: n,
                      range: yb({ offset: e, count: t }),
                      tracingOptions: i.tracingOptions,
                    }),
                  ),
                ),
            )
          );
        }
        async resize(e, t = {}) {
          return (
            (t.conditions = t.conditions || {}),
            Z.withSpan(`PageBlobClient-resize`, t, async (n) =>
              X(
                await this.pageBlobContext.resize(e, {
                  abortSignal: t.abortSignal,
                  leaseAccessConditions: t.conditions,
                  modifiedAccessConditions: {
                    ...t.conditions,
                    ifTags: t.conditions?.tagConditions,
                  },
                  encryptionScope: t.encryptionScope,
                  tracingOptions: n.tracingOptions,
                }),
              ),
            )
          );
        }
        async updateSequenceNumber(e, t, n = {}) {
          return (
            (n.conditions = n.conditions || {}),
            Z.withSpan(`PageBlobClient-updateSequenceNumber`, n, async (r) =>
              X(
                await this.pageBlobContext.updateSequenceNumber(e, {
                  abortSignal: n.abortSignal,
                  blobSequenceNumber: t,
                  leaseAccessConditions: n.conditions,
                  modifiedAccessConditions: {
                    ...n.conditions,
                    ifTags: n.conditions?.tagConditions,
                  },
                  tracingOptions: r.tracingOptions,
                }),
              ),
            )
          );
        }
        async startCopyIncremental(e, t = {}) {
          return Z.withSpan(
            `PageBlobClient-startCopyIncremental`,
            t,
            async (n) =>
              X(
                await this.pageBlobContext.copyIncremental(e, {
                  abortSignal: t.abortSignal,
                  modifiedAccessConditions: {
                    ...t.conditions,
                    ifTags: t.conditions?.tagConditions,
                  },
                  tracingOptions: n.tracingOptions,
                }),
              ),
          );
        }
      }));
  }))();
}
function Nb(e) {
  let t = e.length;
  for (; --t >= 0; ) e[t] = 0;
}
function Pb(e, t, n, r, i) {
  ((this.static_tree = e),
    (this.extra_bits = t),
    (this.extra_base = n),
    (this.elems = r),
    (this.max_length = i),
    (this.has_stree = e && e.length));
}
function Fb(e, t) {
  ((this.dyn_tree = e), (this.max_code = 0), (this.stat_desc = t));
}
function Ib(e, t, n, r, i) {
  ((this.good_length = e),
    (this.max_lazy = t),
    (this.nice_length = n),
    (this.max_chain = r),
    (this.func = i));
}
function Lb() {
  ((this.strm = null),
    (this.status = 0),
    (this.pending_buf = null),
    (this.pending_buf_size = 0),
    (this.pending_out = 0),
    (this.pending = 0),
    (this.wrap = 0),
    (this.gzhead = null),
    (this.gzindex = 0),
    (this.method = OS),
    (this.last_flush = -1),
    (this.w_size = 0),
    (this.w_bits = 0),
    (this.w_mask = 0),
    (this.window = null),
    (this.window_size = 0),
    (this.prev = null),
    (this.head = null),
    (this.ins_h = 0),
    (this.hash_size = 0),
    (this.hash_bits = 0),
    (this.hash_mask = 0),
    (this.hash_shift = 0),
    (this.block_start = 0),
    (this.match_length = 0),
    (this.prev_match = 0),
    (this.match_available = 0),
    (this.strstart = 0),
    (this.match_start = 0),
    (this.lookahead = 0),
    (this.prev_length = 0),
    (this.max_chain_length = 0),
    (this.max_lazy_match = 0),
    (this.level = 0),
    (this.strategy = 0),
    (this.good_match = 0),
    (this.nice_match = 0),
    (this.dyn_ltree = new Uint16Array(MS * 2)),
    (this.dyn_dtree = new Uint16Array(122)),
    (this.bl_tree = new Uint16Array(78)),
    QS(this.dyn_ltree),
    QS(this.dyn_dtree),
    QS(this.bl_tree),
    (this.l_desc = null),
    (this.d_desc = null),
    (this.bl_desc = null),
    (this.bl_count = new Uint16Array(16)),
    (this.heap = new Uint16Array(573)),
    QS(this.heap),
    (this.heap_len = 0),
    (this.heap_max = 0),
    (this.depth = new Uint16Array(573)),
    QS(this.depth),
    (this.sym_buf = 0),
    (this.lit_bufsize = 0),
    (this.sym_next = 0),
    (this.sym_end = 0),
    (this.opt_len = 0),
    (this.static_len = 0),
    (this.matches = 0),
    (this.insert = 0),
    (this.bi_buf = 0),
    (this.bi_valid = 0));
}
function Rb() {
  ((this.input = null),
    (this.next_in = 0),
    (this.avail_in = 0),
    (this.total_in = 0),
    (this.output = null),
    (this.next_out = 0),
    (this.avail_out = 0),
    (this.total_out = 0),
    (this.msg = ``),
    (this.state = null),
    (this.data_type = 2),
    (this.adler = 0));
}
function zb(e) {
  this.options = kC.assign(
    {
      level: GC,
      method: qC,
      chunkSize: 16384,
      windowBits: 15,
      memLevel: 8,
      strategy: KC,
    },
    e || {},
  );
  let t = this.options;
  (t.raw && t.windowBits > 0
    ? (t.windowBits = -t.windowBits)
    : t.gzip && t.windowBits > 0 && t.windowBits < 16 && (t.windowBits += 16),
    (this.err = 0),
    (this.msg = ``),
    (this.ended = !1),
    (this.chunks = []),
    (this.strm = new LC()),
    (this.strm.avail_out = 0));
  let n = TC.deflateInit2(
    this.strm,
    t.level,
    t.method,
    t.windowBits,
    t.memLevel,
    t.strategy,
  );
  if (n !== UC) throw Error(iS[n]);
  if ((t.header && TC.deflateSetHeader(this.strm, t.header), t.dictionary)) {
    let e;
    if (
      ((e =
        typeof t.dictionary == `string`
          ? IC.string2buf(t.dictionary)
          : RC.call(t.dictionary) === `[object ArrayBuffer]`
            ? new Uint8Array(t.dictionary)
            : t.dictionary),
      (n = TC.deflateSetDictionary(this.strm, e)),
      n !== UC)
    )
      throw Error(iS[n]);
    this._dict_set = !0;
  }
}
function Bb(e, t) {
  let n = new zb(t);
  if ((n.push(e, !0), n.err)) throw n.msg || iS[n.err];
  return n.result;
}
function Vb(e, t) {
  return ((t ||= {}), (t.raw = !0), Bb(e, t));
}
function Hb(e, t) {
  return ((t ||= {}), (t.gzip = !0), Bb(e, t));
}
function Ub() {
  ((this.strm = null),
    (this.mode = 0),
    (this.last = !1),
    (this.wrap = 0),
    (this.havedict = !1),
    (this.flags = 0),
    (this.dmax = 0),
    (this.check = 0),
    (this.total = 0),
    (this.head = null),
    (this.wbits = 0),
    (this.wsize = 0),
    (this.whave = 0),
    (this.wnext = 0),
    (this.window = null),
    (this.hold = 0),
    (this.bits = 0),
    (this.length = 0),
    (this.offset = 0),
    (this.extra = 0),
    (this.lencode = null),
    (this.distcode = null),
    (this.lenbits = 0),
    (this.distbits = 0),
    (this.ncode = 0),
    (this.nlen = 0),
    (this.ndist = 0),
    (this.have = 0),
    (this.next = null),
    (this.lens = new Uint16Array(320)),
    (this.work = new Uint16Array(288)),
    (this.lendyn = null),
    (this.distdyn = null),
    (this.sane = 0),
    (this.back = 0),
    (this.was = 0));
}
function Wb() {
  ((this.text = 0),
    (this.time = 0),
    (this.xflags = 0),
    (this.os = 0),
    (this.extra = null),
    (this.extra_len = 0),
    (this.name = ``),
    (this.comment = ``),
    (this.hcrc = 0),
    (this.done = !1));
}
function Gb(e) {
  this.options = kC.assign(
    { chunkSize: 65536, windowBits: 15, to: `` },
    e || {},
  );
  let t = this.options;
  (t.raw &&
    t.windowBits >= 0 &&
    t.windowBits < 16 &&
    ((t.windowBits = -t.windowBits),
    t.windowBits === 0 && (t.windowBits = -15)),
    t.windowBits >= 0 &&
      t.windowBits < 16 &&
      !(e && e.windowBits) &&
      (t.windowBits += 32),
    t.windowBits > 15 &&
      t.windowBits < 48 &&
      (t.windowBits & 15 || (t.windowBits |= 15)),
    (this.err = 0),
    (this.msg = ``),
    (this.ended = !1),
    (this.chunks = []),
    (this.strm = new LC()),
    (this.strm.avail_out = 0));
  let n = xT.inflateInit2(this.strm, t.windowBits);
  if (
    n !== ET ||
    ((this.header = new ST()),
    xT.inflateGetHeader(this.strm, this.header),
    t.dictionary &&
      (typeof t.dictionary == `string`
        ? (t.dictionary = IC.string2buf(t.dictionary))
        : CT.call(t.dictionary) === `[object ArrayBuffer]` &&
          (t.dictionary = new Uint8Array(t.dictionary)),
      t.raw &&
        ((n = xT.inflateSetDictionary(this.strm, t.dictionary)), n !== ET)))
  )
    throw Error(iS[n]);
}
function Kb(e, t) {
  let n = new Gb(t);
  if ((n.push(e), n.err)) throw n.msg || iS[n.err];
  return n.result;
}
function qb(e, t) {
  return ((t ||= {}), (t.raw = !0), Kb(e, t));
}
var Jb,
  Yb,
  Xb,
  Zb,
  Qb,
  $b,
  ex,
  tx,
  nx,
  rx,
  ix,
  ax,
  ox,
  sx,
  cx,
  lx,
  ux,
  dx,
  fx,
  px,
  mx,
  hx,
  gx,
  _x,
  vx,
  yx,
  bx,
  xx,
  Sx,
  Cx,
  wx,
  Tx,
  Ex,
  Dx,
  Ox,
  kx,
  Ax,
  jx,
  Mx,
  Nx,
  Px,
  Fx,
  Ix,
  Lx,
  Rx,
  zx,
  Bx,
  Vx,
  Hx,
  Ux,
  Wx,
  Gx,
  Kx,
  qx,
  Jx,
  Yx,
  Xx,
  Zx,
  Qx,
  $x,
  eS,
  tS,
  nS,
  rS,
  iS,
  aS,
  oS,
  sS,
  cS,
  lS,
  uS,
  dS,
  fS,
  pS,
  mS,
  hS,
  gS,
  _S,
  vS,
  yS,
  bS,
  xS,
  SS,
  CS,
  wS,
  TS,
  ES,
  DS,
  OS,
  kS,
  AS,
  jS,
  MS,
  NS,
  PS,
  FS,
  IS,
  LS,
  RS,
  zS,
  BS,
  VS,
  HS,
  US,
  WS,
  GS,
  KS,
  qS,
  JS,
  YS,
  XS,
  ZS,
  QS,
  $S,
  eC,
  tC,
  nC,
  rC,
  iC,
  aC,
  oC,
  sC,
  cC,
  lC,
  uC,
  dC,
  fC,
  pC,
  mC,
  hC,
  gC,
  _C,
  vC,
  yC,
  bC,
  xC,
  SC,
  CC,
  wC,
  TC,
  EC,
  DC,
  OC,
  kC,
  AC,
  jC,
  MC,
  NC,
  PC,
  FC,
  IC,
  LC,
  RC,
  zC,
  BC,
  VC,
  HC,
  UC,
  WC,
  GC,
  KC,
  qC,
  JC,
  YC,
  XC,
  ZC,
  QC,
  $C,
  ew,
  tw,
  nw,
  rw,
  iw,
  aw,
  ow,
  sw,
  cw,
  lw,
  uw,
  dw,
  fw,
  pw,
  mw,
  hw,
  gw,
  _w,
  vw,
  yw,
  bw,
  xw,
  Sw,
  Cw,
  ww,
  Tw,
  Ew,
  Dw,
  Ow,
  kw,
  Aw,
  jw,
  Mw,
  Nw,
  Pw,
  Fw,
  Iw,
  Lw,
  Rw,
  zw,
  Bw,
  Vw,
  Hw,
  Uw,
  Ww,
  Gw,
  Kw,
  qw,
  Jw,
  Yw,
  Xw,
  Zw,
  Qw,
  $w,
  eT,
  tT,
  nT,
  rT,
  iT,
  aT,
  oT,
  sT,
  cT,
  lT,
  uT,
  dT,
  fT,
  pT,
  mT,
  hT,
  gT,
  _T,
  vT,
  yT,
  bT,
  xT,
  ST,
  CT,
  wT,
  TT,
  ET,
  DT,
  OT,
  kT,
  AT,
  jT,
  MT,
  NT,
  PT,
  FT,
  IT,
  LT,
  RT,
  zT,
  BT,
  VT;
function HT() {
  return (HT = e(() => {
    ((Jb = 4),
      (Yb = 0),
      (Xb = 1),
      (Zb = 2),
      (Qb = 29),
      ($b = 256),
      (ex = 286),
      (tx = 30),
      (nx = 19),
      (rx = 573),
      (ix = 15),
      (ax = 16),
      (ox = 7),
      (sx = 256),
      (cx = 16),
      (lx = 17),
      (ux = 18),
      (dx = new Uint8Array([
        0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4,
        5, 5, 5, 5, 0,
      ])),
      (fx = new Uint8Array([
        0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10,
        10, 11, 11, 12, 12, 13, 13,
      ])),
      (px = new Uint8Array([
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7,
      ])),
      (mx = new Uint8Array([
        16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
      ])),
      (hx = 512),
      (gx = Array(576)),
      Nb(gx),
      (_x = Array(60)),
      Nb(_x),
      (vx = Array(hx)),
      Nb(vx),
      (yx = Array(256)),
      Nb(yx),
      (bx = Array(Qb)),
      Nb(bx),
      (xx = Array(tx)),
      Nb(xx),
      (Tx = (e) => (e < 256 ? vx[e] : vx[256 + (e >>> 7)])),
      (Ex = (e, t) => {
        ((e.pending_buf[e.pending++] = t & 255),
          (e.pending_buf[e.pending++] = (t >>> 8) & 255));
      }),
      (Dx = (e, t, n) => {
        e.bi_valid > ax - n
          ? ((e.bi_buf |= (t << e.bi_valid) & 65535),
            Ex(e, e.bi_buf),
            (e.bi_buf = t >> (ax - e.bi_valid)),
            (e.bi_valid += n - ax))
          : ((e.bi_buf |= (t << e.bi_valid) & 65535), (e.bi_valid += n));
      }),
      (Ox = (e, t, n) => {
        Dx(e, n[t * 2], n[t * 2 + 1]);
      }),
      (kx = (e, t) => {
        let n = 0;
        do ((n |= e & 1), (e >>>= 1), (n <<= 1));
        while (--t > 0);
        return n >>> 1;
      }),
      (Ax = (e) => {
        e.bi_valid === 16
          ? (Ex(e, e.bi_buf), (e.bi_buf = 0), (e.bi_valid = 0))
          : e.bi_valid >= 8 &&
            ((e.pending_buf[e.pending++] = e.bi_buf & 255),
            (e.bi_buf >>= 8),
            (e.bi_valid -= 8));
      }),
      (jx = (e, t) => {
        let n = t.dyn_tree,
          r = t.max_code,
          i = t.stat_desc.static_tree,
          a = t.stat_desc.has_stree,
          o = t.stat_desc.extra_bits,
          s = t.stat_desc.extra_base,
          c = t.stat_desc.max_length,
          l,
          u,
          d,
          f,
          p,
          m,
          h = 0;
        for (f = 0; f <= ix; f++) e.bl_count[f] = 0;
        for (n[e.heap[e.heap_max] * 2 + 1] = 0, l = e.heap_max + 1; l < rx; l++)
          ((u = e.heap[l]),
            (f = n[n[u * 2 + 1] * 2 + 1] + 1),
            f > c && ((f = c), h++),
            (n[u * 2 + 1] = f),
            !(u > r) &&
              (e.bl_count[f]++,
              (p = 0),
              u >= s && (p = o[u - s]),
              (m = n[u * 2]),
              (e.opt_len += m * (f + p)),
              a && (e.static_len += m * (i[u * 2 + 1] + p))));
        if (h !== 0) {
          do {
            for (f = c - 1; e.bl_count[f] === 0; ) f--;
            (e.bl_count[f]--,
              (e.bl_count[f + 1] += 2),
              e.bl_count[c]--,
              (h -= 2));
          } while (h > 0);
          for (f = c; f !== 0; f--)
            for (u = e.bl_count[f]; u !== 0; )
              ((d = e.heap[--l]),
                !(d > r) &&
                  (n[d * 2 + 1] !== f &&
                    ((e.opt_len += (f - n[d * 2 + 1]) * n[d * 2]),
                    (n[d * 2 + 1] = f)),
                  u--));
        }
      }),
      (Mx = (e, t, n) => {
        let r = Array(16),
          i = 0,
          a,
          o;
        for (a = 1; a <= ix; a++) ((i = (i + n[a - 1]) << 1), (r[a] = i));
        for (o = 0; o <= t; o++) {
          let t = e[o * 2 + 1];
          t !== 0 && (e[o * 2] = kx(r[t]++, t));
        }
      }),
      (Nx = () => {
        let e,
          t,
          n,
          r,
          i,
          a = Array(16);
        for (n = 0, r = 0; r < 28; r++)
          for (bx[r] = n, e = 0; e < 1 << dx[r]; e++) yx[n++] = r;
        for (yx[n - 1] = r, i = 0, r = 0; r < 16; r++)
          for (xx[r] = i, e = 0; e < 1 << fx[r]; e++) vx[i++] = r;
        for (i >>= 7; r < tx; r++)
          for (xx[r] = i << 7, e = 0; e < 1 << (fx[r] - 7); e++)
            vx[256 + i++] = r;
        for (t = 0; t <= ix; t++) a[t] = 0;
        for (e = 0; e <= 143; ) ((gx[e * 2 + 1] = 8), e++, a[8]++);
        for (; e <= 255; ) ((gx[e * 2 + 1] = 9), e++, a[9]++);
        for (; e <= 279; ) ((gx[e * 2 + 1] = 7), e++, a[7]++);
        for (; e <= 287; ) ((gx[e * 2 + 1] = 8), e++, a[8]++);
        for (Mx(gx, 287, a), e = 0; e < tx; e++)
          ((_x[e * 2 + 1] = 5), (_x[e * 2] = kx(e, 5)));
        ((Sx = new Pb(gx, dx, 257, ex, ix)),
          (Cx = new Pb(_x, fx, 0, tx, ix)),
          (wx = new Pb([], px, 0, nx, ox)));
      }),
      (Px = (e) => {
        let t = 0;
        for (; t < ex; t++) e.dyn_ltree[t * 2] = 0;
        for (t = 0; t < tx; t++) e.dyn_dtree[t * 2] = 0;
        for (t = 0; t < nx; t++) e.bl_tree[t * 2] = 0;
        ((e.dyn_ltree[sx * 2] = 1),
          (e.opt_len = e.static_len = 0),
          (e.sym_next = e.matches = 0));
      }),
      (Fx = (e) => {
        (e.bi_valid > 8
          ? Ex(e, e.bi_buf)
          : e.bi_valid > 0 && (e.pending_buf[e.pending++] = e.bi_buf),
          (e.bi_buf = 0),
          (e.bi_valid = 0));
      }),
      (Ix = (e, t, n, r) => {
        let i = t * 2,
          a = n * 2;
        return e[i] < e[a] || (e[i] === e[a] && r[t] <= r[n]);
      }),
      (Lx = (e, t, n) => {
        let r = e.heap[n],
          i = n << 1;
        for (
          ;
          i <= e.heap_len &&
          (i < e.heap_len && Ix(t, e.heap[i + 1], e.heap[i], e.depth) && i++,
          !Ix(t, r, e.heap[i], e.depth));

        )
          ((e.heap[n] = e.heap[i]), (n = i), (i <<= 1));
        e.heap[n] = r;
      }),
      (Rx = (e, t, n) => {
        let r,
          i,
          a = 0,
          o,
          s;
        if (e.sym_next !== 0)
          do
            ((r = e.pending_buf[e.sym_buf + a++] & 255),
              (r += (e.pending_buf[e.sym_buf + a++] & 255) << 8),
              (i = e.pending_buf[e.sym_buf + a++]),
              r === 0
                ? Ox(e, i, t)
                : ((o = yx[i]),
                  Ox(e, o + $b + 1, t),
                  (s = dx[o]),
                  s !== 0 && ((i -= bx[o]), Dx(e, i, s)),
                  r--,
                  (o = Tx(r)),
                  Ox(e, o, n),
                  (s = fx[o]),
                  s !== 0 && ((r -= xx[o]), Dx(e, r, s))));
          while (a < e.sym_next);
        Ox(e, sx, t);
      }),
      (zx = (e, t) => {
        let n = t.dyn_tree,
          r = t.stat_desc.static_tree,
          i = t.stat_desc.has_stree,
          a = t.stat_desc.elems,
          o,
          s,
          c = -1,
          l;
        for (e.heap_len = 0, e.heap_max = rx, o = 0; o < a; o++)
          n[o * 2] === 0
            ? (n[o * 2 + 1] = 0)
            : ((e.heap[++e.heap_len] = c = o), (e.depth[o] = 0));
        for (; e.heap_len < 2; )
          ((l = e.heap[++e.heap_len] = c < 2 ? ++c : 0),
            (n[l * 2] = 1),
            (e.depth[l] = 0),
            e.opt_len--,
            i && (e.static_len -= r[l * 2 + 1]));
        for (t.max_code = c, o = e.heap_len >> 1; o >= 1; o--) Lx(e, n, o);
        l = a;
        do
          ((o = e.heap[1]),
            (e.heap[1] = e.heap[e.heap_len--]),
            Lx(e, n, 1),
            (s = e.heap[1]),
            (e.heap[--e.heap_max] = o),
            (e.heap[--e.heap_max] = s),
            (n[l * 2] = n[o * 2] + n[s * 2]),
            (e.depth[l] =
              (e.depth[o] >= e.depth[s] ? e.depth[o] : e.depth[s]) + 1),
            (n[o * 2 + 1] = n[s * 2 + 1] = l),
            (e.heap[1] = l++),
            Lx(e, n, 1));
        while (e.heap_len >= 2);
        ((e.heap[--e.heap_max] = e.heap[1]), jx(e, t), Mx(n, c, e.bl_count));
      }),
      (Bx = (e, t, n) => {
        let r,
          i = -1,
          a,
          o = t[1],
          s = 0,
          c = 7,
          l = 4;
        for (
          o === 0 && ((c = 138), (l = 3)), t[(n + 1) * 2 + 1] = 65535, r = 0;
          r <= n;
          r++
        )
          ((a = o),
            (o = t[(r + 1) * 2 + 1]),
            !(++s < c && a === o) &&
              (s < l
                ? (e.bl_tree[a * 2] += s)
                : a === 0
                  ? s <= 10
                    ? e.bl_tree[34]++
                    : e.bl_tree[36]++
                  : (a !== i && e.bl_tree[a * 2]++, e.bl_tree[32]++),
              (s = 0),
              (i = a),
              o === 0
                ? ((c = 138), (l = 3))
                : a === o
                  ? ((c = 6), (l = 3))
                  : ((c = 7), (l = 4))));
      }),
      (Vx = (e, t, n) => {
        let r,
          i = -1,
          a,
          o = t[1],
          s = 0,
          c = 7,
          l = 4;
        for (o === 0 && ((c = 138), (l = 3)), r = 0; r <= n; r++)
          if (((a = o), (o = t[(r + 1) * 2 + 1]), !(++s < c && a === o))) {
            if (s < l)
              do Ox(e, a, e.bl_tree);
              while (--s !== 0);
            else
              a === 0
                ? s <= 10
                  ? (Ox(e, lx, e.bl_tree), Dx(e, s - 3, 3))
                  : (Ox(e, ux, e.bl_tree), Dx(e, s - 11, 7))
                : (a !== i && (Ox(e, a, e.bl_tree), s--),
                  Ox(e, cx, e.bl_tree),
                  Dx(e, s - 3, 2));
            ((s = 0),
              (i = a),
              o === 0
                ? ((c = 138), (l = 3))
                : a === o
                  ? ((c = 6), (l = 3))
                  : ((c = 7), (l = 4)));
          }
      }),
      (Hx = (e) => {
        let t;
        for (
          Bx(e, e.dyn_ltree, e.l_desc.max_code),
            Bx(e, e.dyn_dtree, e.d_desc.max_code),
            zx(e, e.bl_desc),
            t = 18;
          t >= 3 && e.bl_tree[mx[t] * 2 + 1] === 0;
          t--
        );
        return ((e.opt_len += 3 * (t + 1) + 5 + 5 + 4), t);
      }),
      (Ux = (e, t, n, r) => {
        let i;
        for (
          Dx(e, t - 257, 5), Dx(e, n - 1, 5), Dx(e, r - 4, 4), i = 0;
          i < r;
          i++
        )
          Dx(e, e.bl_tree[mx[i] * 2 + 1], 3);
        (Vx(e, e.dyn_ltree, t - 1), Vx(e, e.dyn_dtree, n - 1));
      }),
      (Wx = (e) => {
        let t = 4093624447,
          n = 0;
        for (; n <= 31; n++, t >>>= 1)
          if (t & 1 && e.dyn_ltree[n * 2] !== 0) return Yb;
        if (
          e.dyn_ltree[18] !== 0 ||
          e.dyn_ltree[20] !== 0 ||
          e.dyn_ltree[26] !== 0
        )
          return Xb;
        for (n = 32; n < $b; n++) if (e.dyn_ltree[n * 2] !== 0) return Xb;
        return Yb;
      }),
      (Gx = !1),
      (Kx = (e) => {
        ((Gx ||= (Nx(), !0)),
          (e.l_desc = new Fb(e.dyn_ltree, Sx)),
          (e.d_desc = new Fb(e.dyn_dtree, Cx)),
          (e.bl_desc = new Fb(e.bl_tree, wx)),
          (e.bi_buf = 0),
          (e.bi_valid = 0),
          Px(e));
      }),
      (qx = (e, t, n, r) => {
        (Dx(e, 0 + +!!r, 3),
          Fx(e),
          Ex(e, n),
          Ex(e, ~n),
          n && e.pending_buf.set(e.window.subarray(t, t + n), e.pending),
          (e.pending += n));
      }),
      (Jx = (e) => {
        (Dx(e, 2, 3), Ox(e, sx, gx), Ax(e));
      }),
      (Yx = (e, t, n, r) => {
        let i,
          a,
          o = 0;
        (e.level > 0
          ? (e.strm.data_type === Zb && (e.strm.data_type = Wx(e)),
            zx(e, e.l_desc),
            zx(e, e.d_desc),
            (o = Hx(e)),
            (i = (e.opt_len + 3 + 7) >>> 3),
            (a = (e.static_len + 3 + 7) >>> 3),
            a <= i && (i = a))
          : (i = a = n + 5),
          n + 4 <= i && t !== -1
            ? qx(e, t, n, r)
            : e.strategy === Jb || a === i
              ? (Dx(e, 2 + +!!r, 3), Rx(e, gx, _x))
              : (Dx(e, 4 + +!!r, 3),
                Ux(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, o + 1),
                Rx(e, e.dyn_ltree, e.dyn_dtree)),
          Px(e),
          r && Fx(e));
      }),
      (Xx = (e, t, n) => (
        (e.pending_buf[e.sym_buf + e.sym_next++] = t),
        (e.pending_buf[e.sym_buf + e.sym_next++] = t >> 8),
        (e.pending_buf[e.sym_buf + e.sym_next++] = n),
        t === 0
          ? e.dyn_ltree[n * 2]++
          : (e.matches++,
            t--,
            e.dyn_ltree[(yx[n] + $b + 1) * 2]++,
            e.dyn_dtree[Tx(t) * 2]++),
        e.sym_next === e.sym_end
      )),
      (Zx = {
        _tr_init: Kx,
        _tr_stored_block: qx,
        _tr_flush_block: Yx,
        _tr_tally: Xx,
        _tr_align: Jx,
      }),
      (Qx = (e, t, n, r) => {
        let i = (e & 65535) | 0,
          a = ((e >>> 16) & 65535) | 0,
          o = 0;
        for (; n !== 0; ) {
          ((o = n > 2e3 ? 2e3 : n), (n -= o));
          do ((i = (i + t[r++]) | 0), (a = (a + i) | 0));
          while (--o);
          ((i %= 65521), (a %= 65521));
        }
        return i | (a << 16) | 0;
      }),
      ($x = Qx),
      (eS = () => {
        let e,
          t = [];
        for (var n = 0; n < 256; n++) {
          e = n;
          for (var r = 0; r < 8; r++)
            e = e & 1 ? 3988292384 ^ (e >>> 1) : e >>> 1;
          t[n] = e;
        }
        return t;
      }),
      (tS = new Uint32Array(eS())),
      (nS = (e, t, n, r) => {
        let i = tS,
          a = r + n;
        e ^= -1;
        for (let n = r; n < a; n++) e = (e >>> 8) ^ i[(e ^ t[n]) & 255];
        return e ^ -1;
      }),
      (rS = nS),
      (iS = {
        2: `need dictionary`,
        1: `stream end`,
        0: ``,
        "-1": `file error`,
        "-2": `stream error`,
        "-3": `data error`,
        "-4": `insufficient memory`,
        "-5": `buffer error`,
        "-6": `incompatible version`,
      }),
      (aS = {
        Z_NO_FLUSH: 0,
        Z_PARTIAL_FLUSH: 1,
        Z_SYNC_FLUSH: 2,
        Z_FULL_FLUSH: 3,
        Z_FINISH: 4,
        Z_BLOCK: 5,
        Z_TREES: 6,
        Z_OK: 0,
        Z_STREAM_END: 1,
        Z_NEED_DICT: 2,
        Z_ERRNO: -1,
        Z_STREAM_ERROR: -2,
        Z_DATA_ERROR: -3,
        Z_MEM_ERROR: -4,
        Z_BUF_ERROR: -5,
        Z_NO_COMPRESSION: 0,
        Z_BEST_SPEED: 1,
        Z_BEST_COMPRESSION: 9,
        Z_DEFAULT_COMPRESSION: -1,
        Z_FILTERED: 1,
        Z_HUFFMAN_ONLY: 2,
        Z_RLE: 3,
        Z_FIXED: 4,
        Z_DEFAULT_STRATEGY: 0,
        Z_BINARY: 0,
        Z_TEXT: 1,
        Z_UNKNOWN: 2,
        Z_DEFLATED: 8,
      }),
      ({
        _tr_init: oS,
        _tr_stored_block: sS,
        _tr_flush_block: cS,
        _tr_tally: lS,
        _tr_align: uS,
      } = Zx),
      ({
        Z_NO_FLUSH: dS,
        Z_PARTIAL_FLUSH: fS,
        Z_FULL_FLUSH: pS,
        Z_FINISH: mS,
        Z_BLOCK: hS,
        Z_OK: gS,
        Z_STREAM_END: _S,
        Z_STREAM_ERROR: vS,
        Z_DATA_ERROR: yS,
        Z_BUF_ERROR: bS,
        Z_DEFAULT_COMPRESSION: xS,
        Z_FILTERED: SS,
        Z_HUFFMAN_ONLY: CS,
        Z_RLE: wS,
        Z_FIXED: TS,
        Z_DEFAULT_STRATEGY: ES,
        Z_UNKNOWN: DS,
        Z_DEFLATED: OS,
      } = aS),
      (kS = 9),
      (AS = 15),
      (jS = 8),
      (MS = 573),
      (NS = 3),
      (PS = 258),
      (FS = 262),
      (IS = 32),
      (LS = 42),
      (RS = 57),
      (zS = 69),
      (BS = 73),
      (VS = 91),
      (HS = 103),
      (US = 113),
      (WS = 666),
      (GS = 1),
      (KS = 2),
      (qS = 3),
      (JS = 4),
      (YS = 3),
      (XS = (e, t) => ((e.msg = iS[t]), t)),
      (ZS = (e) => e * 2 - (e > 4 ? 9 : 0)),
      (QS = (e) => {
        let t = e.length;
        for (; --t >= 0; ) e[t] = 0;
      }),
      ($S = (e) => {
        let t,
          n,
          r,
          i = e.w_size;
        ((t = e.hash_size), (r = t));
        do ((n = e.head[--r]), (e.head[r] = n >= i ? n - i : 0));
        while (--t);
        ((t = i), (r = t));
        do ((n = e.prev[--r]), (e.prev[r] = n >= i ? n - i : 0));
        while (--t);
      }),
      (eC = (e, t, n) => ((t << e.hash_shift) ^ n) & e.hash_mask),
      (tC = eC),
      (nC = (e) => {
        let t = e.state,
          n = t.pending;
        (n > e.avail_out && (n = e.avail_out),
          n !== 0 &&
            (e.output.set(
              t.pending_buf.subarray(t.pending_out, t.pending_out + n),
              e.next_out,
            ),
            (e.next_out += n),
            (t.pending_out += n),
            (e.total_out += n),
            (e.avail_out -= n),
            (t.pending -= n),
            t.pending === 0 && (t.pending_out = 0)));
      }),
      (rC = (e, t) => {
        (cS(
          e,
          e.block_start >= 0 ? e.block_start : -1,
          e.strstart - e.block_start,
          t,
        ),
          (e.block_start = e.strstart),
          nC(e.strm));
      }),
      (iC = (e, t) => {
        e.pending_buf[e.pending++] = t;
      }),
      (aC = (e, t) => {
        ((e.pending_buf[e.pending++] = (t >>> 8) & 255),
          (e.pending_buf[e.pending++] = t & 255));
      }),
      (oC = (e, t, n, r) => {
        let i = e.avail_in;
        return (
          i > r && (i = r),
          i === 0
            ? 0
            : ((e.avail_in -= i),
              t.set(e.input.subarray(e.next_in, e.next_in + i), n),
              e.state.wrap === 1
                ? (e.adler = $x(e.adler, t, i, n))
                : e.state.wrap === 2 && (e.adler = rS(e.adler, t, i, n)),
              (e.next_in += i),
              (e.total_in += i),
              i)
        );
      }),
      (sC = (e, t) => {
        let n = e.max_chain_length,
          r = e.strstart,
          i,
          a,
          o = e.prev_length,
          s = e.nice_match,
          c = e.strstart > e.w_size - FS ? e.strstart - (e.w_size - FS) : 0,
          l = e.window,
          u = e.w_mask,
          d = e.prev,
          f = e.strstart + PS,
          p = l[r + o - 1],
          m = l[r + o];
        (e.prev_length >= e.good_match && (n >>= 2),
          s > e.lookahead && (s = e.lookahead));
        do
          if (
            ((i = t),
            l[i + o] === m &&
              l[i + o - 1] === p &&
              l[i] === l[r] &&
              l[++i] === l[r + 1])
          ) {
            ((r += 2), i++);
            do;
            while (
              l[++r] === l[++i] &&
              l[++r] === l[++i] &&
              l[++r] === l[++i] &&
              l[++r] === l[++i] &&
              l[++r] === l[++i] &&
              l[++r] === l[++i] &&
              l[++r] === l[++i] &&
              l[++r] === l[++i] &&
              r < f
            );
            if (((a = PS - (f - r)), (r = f - PS), a > o)) {
              if (((e.match_start = t), (o = a), a >= s)) break;
              ((p = l[r + o - 1]), (m = l[r + o]));
            }
          }
        while ((t = d[t & u]) > c && --n !== 0);
        return o <= e.lookahead ? o : e.lookahead;
      }),
      (cC = (e) => {
        let t = e.w_size,
          n,
          r,
          i;
        do {
          if (
            ((r = e.window_size - e.lookahead - e.strstart),
            e.strstart >= t + (t - FS) &&
              (e.window.set(e.window.subarray(t, t + t - r), 0),
              (e.match_start -= t),
              (e.strstart -= t),
              (e.block_start -= t),
              e.insert > e.strstart && (e.insert = e.strstart),
              $S(e),
              (r += t)),
            e.strm.avail_in === 0)
          )
            break;
          if (
            ((n = oC(e.strm, e.window, e.strstart + e.lookahead, r)),
            (e.lookahead += n),
            e.lookahead + e.insert >= NS)
          )
            for (
              i = e.strstart - e.insert,
                e.ins_h = e.window[i],
                e.ins_h = tC(e, e.ins_h, e.window[i + 1]);
              e.insert &&
              ((e.ins_h = tC(e, e.ins_h, e.window[i + NS - 1])),
              (e.prev[i & e.w_mask] = e.head[e.ins_h]),
              (e.head[e.ins_h] = i),
              i++,
              e.insert--,
              !(e.lookahead + e.insert < NS));

            );
        } while (e.lookahead < FS && e.strm.avail_in !== 0);
      }),
      (lC = (e, t) => {
        let n =
            e.pending_buf_size - 5 > e.w_size
              ? e.w_size
              : e.pending_buf_size - 5,
          r,
          i,
          a,
          o = 0,
          s = e.strm.avail_in;
        do {
          if (
            ((r = 65535),
            (a = (e.bi_valid + 42) >> 3),
            e.strm.avail_out < a ||
              ((a = e.strm.avail_out - a),
              (i = e.strstart - e.block_start),
              r > i + e.strm.avail_in && (r = i + e.strm.avail_in),
              r > a && (r = a),
              r < n &&
                ((r === 0 && t !== mS) ||
                  t === dS ||
                  r !== i + e.strm.avail_in)))
          )
            break;
          ((o = +(t === mS && r === i + e.strm.avail_in)),
            sS(e, 0, 0, o),
            (e.pending_buf[e.pending - 4] = r),
            (e.pending_buf[e.pending - 3] = r >> 8),
            (e.pending_buf[e.pending - 2] = ~r),
            (e.pending_buf[e.pending - 1] = ~r >> 8),
            nC(e.strm),
            i &&
              (i > r && (i = r),
              e.strm.output.set(
                e.window.subarray(e.block_start, e.block_start + i),
                e.strm.next_out,
              ),
              (e.strm.next_out += i),
              (e.strm.avail_out -= i),
              (e.strm.total_out += i),
              (e.block_start += i),
              (r -= i)),
            r &&
              (oC(e.strm, e.strm.output, e.strm.next_out, r),
              (e.strm.next_out += r),
              (e.strm.avail_out -= r),
              (e.strm.total_out += r)));
        } while (o === 0);
        return (
          (s -= e.strm.avail_in),
          s &&
            (s >= e.w_size
              ? ((e.matches = 2),
                e.window.set(
                  e.strm.input.subarray(
                    e.strm.next_in - e.w_size,
                    e.strm.next_in,
                  ),
                  0,
                ),
                (e.strstart = e.w_size),
                (e.insert = e.strstart))
              : (e.window_size - e.strstart <= s &&
                  ((e.strstart -= e.w_size),
                  e.window.set(
                    e.window.subarray(e.w_size, e.w_size + e.strstart),
                    0,
                  ),
                  e.matches < 2 && e.matches++,
                  e.insert > e.strstart && (e.insert = e.strstart)),
                e.window.set(
                  e.strm.input.subarray(e.strm.next_in - s, e.strm.next_in),
                  e.strstart,
                ),
                (e.strstart += s),
                (e.insert +=
                  s > e.w_size - e.insert ? e.w_size - e.insert : s)),
            (e.block_start = e.strstart)),
          e.high_water < e.strstart && (e.high_water = e.strstart),
          o
            ? JS
            : t !== dS &&
                t !== mS &&
                e.strm.avail_in === 0 &&
                e.strstart === e.block_start
              ? KS
              : ((a = e.window_size - e.strstart),
                e.strm.avail_in > a &&
                  e.block_start >= e.w_size &&
                  ((e.block_start -= e.w_size),
                  (e.strstart -= e.w_size),
                  e.window.set(
                    e.window.subarray(e.w_size, e.w_size + e.strstart),
                    0,
                  ),
                  e.matches < 2 && e.matches++,
                  (a += e.w_size),
                  e.insert > e.strstart && (e.insert = e.strstart)),
                a > e.strm.avail_in && (a = e.strm.avail_in),
                a &&
                  (oC(e.strm, e.window, e.strstart, a),
                  (e.strstart += a),
                  (e.insert +=
                    a > e.w_size - e.insert ? e.w_size - e.insert : a)),
                e.high_water < e.strstart && (e.high_water = e.strstart),
                (a = (e.bi_valid + 42) >> 3),
                (a =
                  e.pending_buf_size - a > 65535
                    ? 65535
                    : e.pending_buf_size - a),
                (n = a > e.w_size ? e.w_size : a),
                (i = e.strstart - e.block_start),
                (i >= n ||
                  ((i || t === mS) &&
                    t !== dS &&
                    e.strm.avail_in === 0 &&
                    i <= a)) &&
                  ((r = i > a ? a : i),
                  (o = +(t === mS && e.strm.avail_in === 0 && r === i)),
                  sS(e, e.block_start, r, o),
                  (e.block_start += r),
                  nC(e.strm)),
                o ? qS : GS)
        );
      }),
      (uC = (e, t) => {
        let n, r;
        for (;;) {
          if (e.lookahead < FS) {
            if ((cC(e), e.lookahead < FS && t === dS)) return GS;
            if (e.lookahead === 0) break;
          }
          if (
            ((n = 0),
            e.lookahead >= NS &&
              ((e.ins_h = tC(e, e.ins_h, e.window[e.strstart + NS - 1])),
              (n = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h]),
              (e.head[e.ins_h] = e.strstart)),
            n !== 0 &&
              e.strstart - n <= e.w_size - FS &&
              (e.match_length = sC(e, n)),
            e.match_length >= NS)
          ) {
            if (
              ((r = lS(e, e.strstart - e.match_start, e.match_length - NS)),
              (e.lookahead -= e.match_length),
              e.match_length <= e.max_lazy_match && e.lookahead >= NS)
            ) {
              e.match_length--;
              do
                (e.strstart++,
                  (e.ins_h = tC(e, e.ins_h, e.window[e.strstart + NS - 1])),
                  (n = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h]),
                  (e.head[e.ins_h] = e.strstart));
              while (--e.match_length !== 0);
              e.strstart++;
            } else
              ((e.strstart += e.match_length),
                (e.match_length = 0),
                (e.ins_h = e.window[e.strstart]),
                (e.ins_h = tC(e, e.ins_h, e.window[e.strstart + 1])));
          } else
            ((r = lS(e, 0, e.window[e.strstart])), e.lookahead--, e.strstart++);
          if (r && (rC(e, !1), e.strm.avail_out === 0)) return GS;
        }
        return (
          (e.insert = e.strstart < 2 ? e.strstart : 2),
          t === mS
            ? (rC(e, !0), e.strm.avail_out === 0 ? qS : JS)
            : e.sym_next && (rC(e, !1), e.strm.avail_out === 0)
              ? GS
              : KS
        );
      }),
      (dC = (e, t) => {
        let n, r, i;
        for (;;) {
          if (e.lookahead < FS) {
            if ((cC(e), e.lookahead < FS && t === dS)) return GS;
            if (e.lookahead === 0) break;
          }
          if (
            ((n = 0),
            e.lookahead >= NS &&
              ((e.ins_h = tC(e, e.ins_h, e.window[e.strstart + NS - 1])),
              (n = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h]),
              (e.head[e.ins_h] = e.strstart)),
            (e.prev_length = e.match_length),
            (e.prev_match = e.match_start),
            (e.match_length = 2),
            n !== 0 &&
              e.prev_length < e.max_lazy_match &&
              e.strstart - n <= e.w_size - FS &&
              ((e.match_length = sC(e, n)),
              e.match_length <= 5 &&
                (e.strategy === SS ||
                  (e.match_length === NS &&
                    e.strstart - e.match_start > 4096)) &&
                (e.match_length = 2)),
            e.prev_length >= NS && e.match_length <= e.prev_length)
          ) {
            ((i = e.strstart + e.lookahead - NS),
              (r = lS(e, e.strstart - 1 - e.prev_match, e.prev_length - NS)),
              (e.lookahead -= e.prev_length - 1),
              (e.prev_length -= 2));
            do
              ++e.strstart <= i &&
                ((e.ins_h = tC(e, e.ins_h, e.window[e.strstart + NS - 1])),
                (n = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h]),
                (e.head[e.ins_h] = e.strstart));
            while (--e.prev_length !== 0);
            if (
              ((e.match_available = 0),
              (e.match_length = 2),
              e.strstart++,
              r && (rC(e, !1), e.strm.avail_out === 0))
            )
              return GS;
          } else if (e.match_available) {
            if (
              ((r = lS(e, 0, e.window[e.strstart - 1])),
              r && rC(e, !1),
              e.strstart++,
              e.lookahead--,
              e.strm.avail_out === 0)
            )
              return GS;
          } else ((e.match_available = 1), e.strstart++, e.lookahead--);
        }
        return (
          (e.match_available &&= ((r = lS(e, 0, e.window[e.strstart - 1])), 0)),
          (e.insert = e.strstart < 2 ? e.strstart : 2),
          t === mS
            ? (rC(e, !0), e.strm.avail_out === 0 ? qS : JS)
            : e.sym_next && (rC(e, !1), e.strm.avail_out === 0)
              ? GS
              : KS
        );
      }),
      (fC = (e, t) => {
        let n,
          r,
          i,
          a,
          o = e.window;
        for (;;) {
          if (e.lookahead <= PS) {
            if ((cC(e), e.lookahead <= PS && t === dS)) return GS;
            if (e.lookahead === 0) break;
          }
          if (
            ((e.match_length = 0),
            e.lookahead >= NS &&
              e.strstart > 0 &&
              ((i = e.strstart - 1),
              (r = o[i]),
              r === o[++i] && r === o[++i] && r === o[++i]))
          ) {
            a = e.strstart + PS;
            do;
            while (
              r === o[++i] &&
              r === o[++i] &&
              r === o[++i] &&
              r === o[++i] &&
              r === o[++i] &&
              r === o[++i] &&
              r === o[++i] &&
              r === o[++i] &&
              i < a
            );
            ((e.match_length = PS - (a - i)),
              e.match_length > e.lookahead && (e.match_length = e.lookahead));
          }
          if (
            (e.match_length >= NS
              ? ((n = lS(e, 1, e.match_length - NS)),
                (e.lookahead -= e.match_length),
                (e.strstart += e.match_length),
                (e.match_length = 0))
              : ((n = lS(e, 0, e.window[e.strstart])),
                e.lookahead--,
                e.strstart++),
            n && (rC(e, !1), e.strm.avail_out === 0))
          )
            return GS;
        }
        return (
          (e.insert = 0),
          t === mS
            ? (rC(e, !0), e.strm.avail_out === 0 ? qS : JS)
            : e.sym_next && (rC(e, !1), e.strm.avail_out === 0)
              ? GS
              : KS
        );
      }),
      (pC = (e, t) => {
        let n;
        for (;;) {
          if (e.lookahead === 0 && (cC(e), e.lookahead === 0)) {
            if (t === dS) return GS;
            break;
          }
          if (
            ((e.match_length = 0),
            (n = lS(e, 0, e.window[e.strstart])),
            e.lookahead--,
            e.strstart++,
            n && (rC(e, !1), e.strm.avail_out === 0))
          )
            return GS;
        }
        return (
          (e.insert = 0),
          t === mS
            ? (rC(e, !0), e.strm.avail_out === 0 ? qS : JS)
            : e.sym_next && (rC(e, !1), e.strm.avail_out === 0)
              ? GS
              : KS
        );
      }),
      (mC = [
        new Ib(0, 0, 0, 0, lC),
        new Ib(4, 4, 8, 4, uC),
        new Ib(4, 5, 16, 8, uC),
        new Ib(4, 6, 32, 32, uC),
        new Ib(4, 4, 16, 16, dC),
        new Ib(8, 16, 32, 32, dC),
        new Ib(8, 16, 128, 128, dC),
        new Ib(8, 32, 128, 256, dC),
        new Ib(32, 128, 258, 1024, dC),
        new Ib(32, 258, 258, 4096, dC),
      ]),
      (hC = (e) => {
        ((e.window_size = 2 * e.w_size),
          QS(e.head),
          (e.max_lazy_match = mC[e.level].max_lazy),
          (e.good_match = mC[e.level].good_length),
          (e.nice_match = mC[e.level].nice_length),
          (e.max_chain_length = mC[e.level].max_chain),
          (e.strstart = 0),
          (e.block_start = 0),
          (e.lookahead = 0),
          (e.insert = 0),
          (e.match_length = e.prev_length = 2),
          (e.match_available = 0),
          (e.ins_h = 0));
      }),
      (gC = (e) => {
        if (!e) return 1;
        let t = e.state;
        return +(
          !t ||
          t.strm !== e ||
          (t.status !== LS &&
            t.status !== RS &&
            t.status !== zS &&
            t.status !== BS &&
            t.status !== VS &&
            t.status !== HS &&
            t.status !== US &&
            t.status !== WS)
        );
      }),
      (_C = (e) => {
        if (gC(e)) return XS(e, vS);
        ((e.total_in = e.total_out = 0), (e.data_type = DS));
        let t = e.state;
        return (
          (t.pending = 0),
          (t.pending_out = 0),
          t.wrap < 0 && (t.wrap = -t.wrap),
          (t.status = t.wrap === 2 ? RS : t.wrap ? LS : US),
          (e.adler = t.wrap === 2 ? 0 : 1),
          (t.last_flush = -2),
          oS(t),
          gS
        );
      }),
      (vC = (e) => {
        let t = _C(e);
        return (t === gS && hC(e.state), t);
      }),
      (yC = (e, t) =>
        gC(e) || e.state.wrap !== 2 ? vS : ((e.state.gzhead = t), gS)),
      (bC = (e, t, n, r, i, a) => {
        if (!e) return vS;
        let o = 1;
        if (
          (t === xS && (t = 6),
          r < 0 ? ((o = 0), (r = -r)) : r > 15 && ((o = 2), (r -= 16)),
          i < 1 ||
            i > kS ||
            n !== OS ||
            r < 8 ||
            r > 15 ||
            t < 0 ||
            t > 9 ||
            a < 0 ||
            a > TS ||
            (r === 8 && o !== 1))
        )
          return XS(e, vS);
        r === 8 && (r = 9);
        let s = new Lb();
        return (
          (e.state = s),
          (s.strm = e),
          (s.status = LS),
          (s.wrap = o),
          (s.gzhead = null),
          (s.w_bits = r),
          (s.w_size = 1 << s.w_bits),
          (s.w_mask = s.w_size - 1),
          (s.hash_bits = i + 7),
          (s.hash_size = 1 << s.hash_bits),
          (s.hash_mask = s.hash_size - 1),
          (s.hash_shift = ~~((s.hash_bits + NS - 1) / NS)),
          (s.window = new Uint8Array(s.w_size * 2)),
          (s.head = new Uint16Array(s.hash_size)),
          (s.prev = new Uint16Array(s.w_size)),
          (s.lit_bufsize = 1 << (i + 6)),
          (s.pending_buf_size = s.lit_bufsize * 4),
          (s.pending_buf = new Uint8Array(s.pending_buf_size)),
          (s.sym_buf = s.lit_bufsize),
          (s.sym_end = (s.lit_bufsize - 1) * 3),
          (s.level = t),
          (s.strategy = a),
          (s.method = n),
          vC(e)
        );
      }),
      (xC = (e, t) => bC(e, t, OS, AS, jS, ES)),
      (SC = (e, t) => {
        if (gC(e) || t > hS || t < 0) return e ? XS(e, vS) : vS;
        let n = e.state;
        if (
          !e.output ||
          (e.avail_in !== 0 && !e.input) ||
          (n.status === WS && t !== mS)
        )
          return XS(e, e.avail_out === 0 ? bS : vS);
        let r = n.last_flush;
        if (((n.last_flush = t), n.pending !== 0)) {
          if ((nC(e), e.avail_out === 0)) return ((n.last_flush = -1), gS);
        } else if (e.avail_in === 0 && ZS(t) <= ZS(r) && t !== mS)
          return XS(e, bS);
        if (n.status === WS && e.avail_in !== 0) return XS(e, bS);
        if (
          (n.status === LS && n.wrap === 0 && (n.status = US), n.status === LS)
        ) {
          let t = (OS + ((n.w_bits - 8) << 4)) << 8,
            r = -1;
          if (
            ((r =
              n.strategy >= CS || n.level < 2
                ? 0
                : n.level < 6
                  ? 1
                  : n.level === 6
                    ? 2
                    : 3),
            (t |= r << 6),
            n.strstart !== 0 && (t |= IS),
            (t += 31 - (t % 31)),
            aC(n, t),
            n.strstart !== 0 && (aC(n, e.adler >>> 16), aC(n, e.adler & 65535)),
            (e.adler = 1),
            (n.status = US),
            nC(e),
            n.pending !== 0)
          )
            return ((n.last_flush = -1), gS);
        }
        if (n.status === RS) {
          if (((e.adler = 0), iC(n, 31), iC(n, 139), iC(n, 8), n.gzhead))
            (iC(
              n,
              +!!n.gzhead.text +
                (n.gzhead.hcrc ? 2 : 0) +
                (n.gzhead.extra ? 4 : 0) +
                (n.gzhead.name ? 8 : 0) +
                (n.gzhead.comment ? 16 : 0),
            ),
              iC(n, n.gzhead.time & 255),
              iC(n, (n.gzhead.time >> 8) & 255),
              iC(n, (n.gzhead.time >> 16) & 255),
              iC(n, (n.gzhead.time >> 24) & 255),
              iC(
                n,
                n.level === 9 ? 2 : n.strategy >= CS || n.level < 2 ? 4 : 0,
              ),
              iC(n, n.gzhead.os & 255),
              n.gzhead.extra &&
                n.gzhead.extra.length &&
                (iC(n, n.gzhead.extra.length & 255),
                iC(n, (n.gzhead.extra.length >> 8) & 255)),
              n.gzhead.hcrc &&
                (e.adler = rS(e.adler, n.pending_buf, n.pending, 0)),
              (n.gzindex = 0),
              (n.status = zS));
          else if (
            (iC(n, 0),
            iC(n, 0),
            iC(n, 0),
            iC(n, 0),
            iC(n, 0),
            iC(n, n.level === 9 ? 2 : n.strategy >= CS || n.level < 2 ? 4 : 0),
            iC(n, YS),
            (n.status = US),
            nC(e),
            n.pending !== 0)
          )
            return ((n.last_flush = -1), gS);
        }
        if (n.status === zS) {
          if (n.gzhead.extra) {
            let t = n.pending,
              r = (n.gzhead.extra.length & 65535) - n.gzindex;
            for (; n.pending + r > n.pending_buf_size; ) {
              let i = n.pending_buf_size - n.pending;
              if (
                (n.pending_buf.set(
                  n.gzhead.extra.subarray(n.gzindex, n.gzindex + i),
                  n.pending,
                ),
                (n.pending = n.pending_buf_size),
                n.gzhead.hcrc &&
                  n.pending > t &&
                  (e.adler = rS(e.adler, n.pending_buf, n.pending - t, t)),
                (n.gzindex += i),
                nC(e),
                n.pending !== 0)
              )
                return ((n.last_flush = -1), gS);
              ((t = 0), (r -= i));
            }
            let i = new Uint8Array(n.gzhead.extra);
            (n.pending_buf.set(i.subarray(n.gzindex, n.gzindex + r), n.pending),
              (n.pending += r),
              n.gzhead.hcrc &&
                n.pending > t &&
                (e.adler = rS(e.adler, n.pending_buf, n.pending - t, t)),
              (n.gzindex = 0));
          }
          n.status = BS;
        }
        if (n.status === BS) {
          if (n.gzhead.name) {
            let t = n.pending,
              r;
            do {
              if (n.pending === n.pending_buf_size) {
                if (
                  (n.gzhead.hcrc &&
                    n.pending > t &&
                    (e.adler = rS(e.adler, n.pending_buf, n.pending - t, t)),
                  nC(e),
                  n.pending !== 0)
                )
                  return ((n.last_flush = -1), gS);
                t = 0;
              }
              ((r =
                n.gzindex < n.gzhead.name.length
                  ? n.gzhead.name.charCodeAt(n.gzindex++) & 255
                  : 0),
                iC(n, r));
            } while (r !== 0);
            (n.gzhead.hcrc &&
              n.pending > t &&
              (e.adler = rS(e.adler, n.pending_buf, n.pending - t, t)),
              (n.gzindex = 0));
          }
          n.status = VS;
        }
        if (n.status === VS) {
          if (n.gzhead.comment) {
            let t = n.pending,
              r;
            do {
              if (n.pending === n.pending_buf_size) {
                if (
                  (n.gzhead.hcrc &&
                    n.pending > t &&
                    (e.adler = rS(e.adler, n.pending_buf, n.pending - t, t)),
                  nC(e),
                  n.pending !== 0)
                )
                  return ((n.last_flush = -1), gS);
                t = 0;
              }
              ((r =
                n.gzindex < n.gzhead.comment.length
                  ? n.gzhead.comment.charCodeAt(n.gzindex++) & 255
                  : 0),
                iC(n, r));
            } while (r !== 0);
            n.gzhead.hcrc &&
              n.pending > t &&
              (e.adler = rS(e.adler, n.pending_buf, n.pending - t, t));
          }
          n.status = HS;
        }
        if (n.status === HS) {
          if (n.gzhead.hcrc) {
            if (n.pending + 2 > n.pending_buf_size && (nC(e), n.pending !== 0))
              return ((n.last_flush = -1), gS);
            (iC(n, e.adler & 255), iC(n, (e.adler >> 8) & 255), (e.adler = 0));
          }
          if (((n.status = US), nC(e), n.pending !== 0))
            return ((n.last_flush = -1), gS);
        }
        if (
          e.avail_in !== 0 ||
          n.lookahead !== 0 ||
          (t !== dS && n.status !== WS)
        ) {
          let r =
            n.level === 0
              ? lC(n, t)
              : n.strategy === CS
                ? pC(n, t)
                : n.strategy === wS
                  ? fC(n, t)
                  : mC[n.level].func(n, t);
          if (((r === qS || r === JS) && (n.status = WS), r === GS || r === qS))
            return (e.avail_out === 0 && (n.last_flush = -1), gS);
          if (
            r === KS &&
            (t === fS
              ? uS(n)
              : t !== hS &&
                (sS(n, 0, 0, !1),
                t === pS &&
                  (QS(n.head),
                  n.lookahead === 0 &&
                    ((n.strstart = 0), (n.block_start = 0), (n.insert = 0)))),
            nC(e),
            e.avail_out === 0)
          )
            return ((n.last_flush = -1), gS);
        }
        return t === mS
          ? n.wrap <= 0
            ? _S
            : (n.wrap === 2
                ? (iC(n, e.adler & 255),
                  iC(n, (e.adler >> 8) & 255),
                  iC(n, (e.adler >> 16) & 255),
                  iC(n, (e.adler >> 24) & 255),
                  iC(n, e.total_in & 255),
                  iC(n, (e.total_in >> 8) & 255),
                  iC(n, (e.total_in >> 16) & 255),
                  iC(n, (e.total_in >> 24) & 255))
                : (aC(n, e.adler >>> 16), aC(n, e.adler & 65535)),
              nC(e),
              n.wrap > 0 && (n.wrap = -n.wrap),
              n.pending === 0 ? _S : gS)
          : gS;
      }),
      (CC = (e) => {
        if (gC(e)) return vS;
        let t = e.state.status;
        return ((e.state = null), t === US ? XS(e, yS) : gS);
      }),
      (wC = (e, t) => {
        let n = t.length;
        if (gC(e)) return vS;
        let r = e.state,
          i = r.wrap;
        if (i === 2 || (i === 1 && r.status !== LS) || r.lookahead) return vS;
        if (
          (i === 1 && (e.adler = $x(e.adler, t, n, 0)),
          (r.wrap = 0),
          n >= r.w_size)
        ) {
          i === 0 &&
            (QS(r.head), (r.strstart = 0), (r.block_start = 0), (r.insert = 0));
          let e = new Uint8Array(r.w_size);
          (e.set(t.subarray(n - r.w_size, n), 0), (t = e), (n = r.w_size));
        }
        let a = e.avail_in,
          o = e.next_in,
          s = e.input;
        for (
          e.avail_in = n, e.next_in = 0, e.input = t, cC(r);
          r.lookahead >= NS;

        ) {
          let e = r.strstart,
            t = r.lookahead - 2;
          do
            ((r.ins_h = tC(r, r.ins_h, r.window[e + NS - 1])),
              (r.prev[e & r.w_mask] = r.head[r.ins_h]),
              (r.head[r.ins_h] = e),
              e++);
          while (--t);
          ((r.strstart = e), (r.lookahead = 2), cC(r));
        }
        return (
          (r.strstart += r.lookahead),
          (r.block_start = r.strstart),
          (r.insert = r.lookahead),
          (r.lookahead = 0),
          (r.match_length = r.prev_length = 2),
          (r.match_available = 0),
          (e.next_in = o),
          (e.input = s),
          (e.avail_in = a),
          (r.wrap = i),
          gS
        );
      }),
      (TC = {
        deflateInit: xC,
        deflateInit2: bC,
        deflateReset: vC,
        deflateResetKeep: _C,
        deflateSetHeader: yC,
        deflate: SC,
        deflateEnd: CC,
        deflateSetDictionary: wC,
        deflateInfo: `pako deflate (from Nodeca project)`,
      }),
      (EC = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
      (DC = function (e) {
        let t = Array.prototype.slice.call(arguments, 1);
        for (; t.length; ) {
          let n = t.shift();
          if (n) {
            if (typeof n != `object`) throw TypeError(n + `must be non-object`);
            for (let t in n) EC(n, t) && (e[t] = n[t]);
          }
        }
        return e;
      }),
      (OC = (e) => {
        let t = 0;
        for (let n = 0, r = e.length; n < r; n++) t += e[n].length;
        let n = new Uint8Array(t);
        for (let t = 0, r = 0, i = e.length; t < i; t++) {
          let i = e[t];
          (n.set(i, r), (r += i.length));
        }
        return n;
      }),
      (kC = { assign: DC, flattenChunks: OC }),
      (AC = !0));
    try {
      String.fromCharCode.apply(null, new Uint8Array(1));
    } catch {
      AC = !1;
    }
    jC = new Uint8Array(256);
    for (let e = 0; e < 256; e++)
      jC[e] =
        e >= 252
          ? 6
          : e >= 248
            ? 5
            : e >= 240
              ? 4
              : e >= 224
                ? 3
                : e >= 192
                  ? 2
                  : 1;
    ((jC[254] = jC[254] = 1),
      (MC = (e) => {
        if (typeof TextEncoder == `function` && TextEncoder.prototype.encode)
          return new TextEncoder().encode(e);
        let t,
          n,
          r,
          i,
          a,
          o = e.length,
          s = 0;
        for (i = 0; i < o; i++)
          ((n = e.charCodeAt(i)),
            (n & 64512) == 55296 &&
              i + 1 < o &&
              ((r = e.charCodeAt(i + 1)),
              (r & 64512) == 56320 &&
                ((n = 65536 + ((n - 55296) << 10) + (r - 56320)), i++)),
            (s += n < 128 ? 1 : n < 2048 ? 2 : n < 65536 ? 3 : 4));
        for (t = new Uint8Array(s), a = 0, i = 0; a < s; i++)
          ((n = e.charCodeAt(i)),
            (n & 64512) == 55296 &&
              i + 1 < o &&
              ((r = e.charCodeAt(i + 1)),
              (r & 64512) == 56320 &&
                ((n = 65536 + ((n - 55296) << 10) + (r - 56320)), i++)),
            n < 128
              ? (t[a++] = n)
              : n < 2048
                ? ((t[a++] = 192 | (n >>> 6)), (t[a++] = 128 | (n & 63)))
                : n < 65536
                  ? ((t[a++] = 224 | (n >>> 12)),
                    (t[a++] = 128 | ((n >>> 6) & 63)),
                    (t[a++] = 128 | (n & 63)))
                  : ((t[a++] = 240 | (n >>> 18)),
                    (t[a++] = 128 | ((n >>> 12) & 63)),
                    (t[a++] = 128 | ((n >>> 6) & 63)),
                    (t[a++] = 128 | (n & 63))));
        return t;
      }),
      (NC = (e, t) => {
        if (t < 65534 && e.subarray && AC)
          return String.fromCharCode.apply(
            null,
            e.length === t ? e : e.subarray(0, t),
          );
        let n = ``;
        for (let r = 0; r < t; r++) n += String.fromCharCode(e[r]);
        return n;
      }),
      (PC = (e, t) => {
        let n = t || e.length;
        if (typeof TextDecoder == `function` && TextDecoder.prototype.decode)
          return new TextDecoder().decode(e.subarray(0, t));
        let r,
          i,
          a = Array(n * 2);
        for (i = 0, r = 0; r < n; ) {
          let t = e[r++];
          if (t < 128) {
            a[i++] = t;
            continue;
          }
          let o = jC[t];
          if (o > 4) {
            ((a[i++] = 65533), (r += o - 1));
            continue;
          }
          for (t &= o === 2 ? 31 : o === 3 ? 15 : 7; o > 1 && r < n; )
            ((t = (t << 6) | (e[r++] & 63)), o--);
          if (o > 1) {
            a[i++] = 65533;
            continue;
          }
          t < 65536
            ? (a[i++] = t)
            : ((t -= 65536),
              (a[i++] = 55296 | ((t >> 10) & 1023)),
              (a[i++] = 56320 | (t & 1023)));
        }
        return NC(a, i);
      }),
      (FC = (e, t) => {
        ((t ||= e.length), t > e.length && (t = e.length));
        let n = t - 1;
        for (; n >= 0 && (e[n] & 192) == 128; ) n--;
        return n < 0 || n === 0 ? t : n + jC[e[n]] > t ? n : t;
      }),
      (IC = { string2buf: MC, buf2string: PC, utf8border: FC }),
      (LC = Rb),
      (RC = Object.prototype.toString),
      ({
        Z_NO_FLUSH: zC,
        Z_SYNC_FLUSH: BC,
        Z_FULL_FLUSH: VC,
        Z_FINISH: HC,
        Z_OK: UC,
        Z_STREAM_END: WC,
        Z_DEFAULT_COMPRESSION: GC,
        Z_DEFAULT_STRATEGY: KC,
        Z_DEFLATED: qC,
      } = aS),
      (zb.prototype.push = function (e, t) {
        let n = this.strm,
          r = this.options.chunkSize,
          i,
          a;
        if (this.ended) return !1;
        for (
          a = t === ~~t ? t : t === !0 ? HC : zC,
            n.input =
              typeof e == `string`
                ? IC.string2buf(e)
                : RC.call(e) === `[object ArrayBuffer]`
                  ? new Uint8Array(e)
                  : e,
            n.next_in = 0,
            n.avail_in = n.input.length;
          ;

        ) {
          if (
            (n.avail_out === 0 &&
              ((n.output = new Uint8Array(r)),
              (n.next_out = 0),
              (n.avail_out = r)),
            (a === BC || a === VC) && n.avail_out <= 6)
          ) {
            (this.onData(n.output.subarray(0, n.next_out)), (n.avail_out = 0));
            continue;
          }
          if (((i = TC.deflate(n, a)), i === WC))
            return (
              n.next_out > 0 && this.onData(n.output.subarray(0, n.next_out)),
              (i = TC.deflateEnd(this.strm)),
              this.onEnd(i),
              (this.ended = !0),
              i === UC
            );
          if (n.avail_out === 0) {
            this.onData(n.output);
            continue;
          }
          if (a > 0 && n.next_out > 0) {
            (this.onData(n.output.subarray(0, n.next_out)), (n.avail_out = 0));
            continue;
          }
          if (n.avail_in === 0) break;
        }
        return !0;
      }),
      (zb.prototype.onData = function (e) {
        this.chunks.push(e);
      }),
      (zb.prototype.onEnd = function (e) {
        (e === UC && (this.result = kC.flattenChunks(this.chunks)),
          (this.chunks = []),
          (this.err = e),
          (this.msg = this.strm.msg));
      }),
      (JC = {
        Deflate: zb,
        deflate: Bb,
        deflateRaw: Vb,
        gzip: Hb,
        constants: aS,
      }),
      (YC = 16209),
      (XC = 16191),
      (ZC = function (e, t) {
        let n,
          r,
          i,
          a,
          o,
          s,
          c,
          l,
          u,
          d,
          f,
          p,
          m,
          h,
          g,
          _,
          v,
          y,
          b,
          x,
          S,
          C,
          w,
          T,
          E = e.state;
        ((n = e.next_in),
          (w = e.input),
          (r = n + (e.avail_in - 5)),
          (i = e.next_out),
          (T = e.output),
          (a = i - (t - e.avail_out)),
          (o = i + (e.avail_out - 257)),
          (s = E.dmax),
          (c = E.wsize),
          (l = E.whave),
          (u = E.wnext),
          (d = E.window),
          (f = E.hold),
          (p = E.bits),
          (m = E.lencode),
          (h = E.distcode),
          (g = (1 << E.lenbits) - 1),
          (_ = (1 << E.distbits) - 1));
        top: do {
          (p < 15 &&
            ((f += w[n++] << p), (p += 8), (f += w[n++] << p), (p += 8)),
            (v = m[f & g]));
          dolen: for (;;) {
            if (
              ((y = v >>> 24),
              (f >>>= y),
              (p -= y),
              (y = (v >>> 16) & 255),
              y === 0)
            )
              T[i++] = v & 65535;
            else if (y & 16) {
              ((b = v & 65535),
                (y &= 15),
                y &&
                  (p < y && ((f += w[n++] << p), (p += 8)),
                  (b += f & ((1 << y) - 1)),
                  (f >>>= y),
                  (p -= y)),
                p < 15 &&
                  ((f += w[n++] << p), (p += 8), (f += w[n++] << p), (p += 8)),
                (v = h[f & _]));
              dodist: for (;;) {
                if (
                  ((y = v >>> 24),
                  (f >>>= y),
                  (p -= y),
                  (y = (v >>> 16) & 255),
                  y & 16)
                ) {
                  if (
                    ((x = v & 65535),
                    (y &= 15),
                    p < y &&
                      ((f += w[n++] << p),
                      (p += 8),
                      p < y && ((f += w[n++] << p), (p += 8))),
                    (x += f & ((1 << y) - 1)),
                    x > s)
                  ) {
                    ((e.msg = `invalid distance too far back`), (E.mode = YC));
                    break top;
                  }
                  if (((f >>>= y), (p -= y), (y = i - a), x > y)) {
                    if (((y = x - y), y > l && E.sane)) {
                      ((e.msg = `invalid distance too far back`),
                        (E.mode = YC));
                      break top;
                    }
                    if (((S = 0), (C = d), u === 0)) {
                      if (((S += c - y), y < b)) {
                        b -= y;
                        do T[i++] = d[S++];
                        while (--y);
                        ((S = i - x), (C = T));
                      }
                    } else if (u < y) {
                      if (((S += c + u - y), (y -= u), y < b)) {
                        b -= y;
                        do T[i++] = d[S++];
                        while (--y);
                        if (((S = 0), u < b)) {
                          ((y = u), (b -= y));
                          do T[i++] = d[S++];
                          while (--y);
                          ((S = i - x), (C = T));
                        }
                      }
                    } else if (((S += u - y), y < b)) {
                      b -= y;
                      do T[i++] = d[S++];
                      while (--y);
                      ((S = i - x), (C = T));
                    }
                    for (; b > 2; )
                      ((T[i++] = C[S++]),
                        (T[i++] = C[S++]),
                        (T[i++] = C[S++]),
                        (b -= 3));
                    b && ((T[i++] = C[S++]), b > 1 && (T[i++] = C[S++]));
                  } else {
                    S = i - x;
                    do
                      ((T[i++] = T[S++]),
                        (T[i++] = T[S++]),
                        (T[i++] = T[S++]),
                        (b -= 3));
                    while (b > 2);
                    b && ((T[i++] = T[S++]), b > 1 && (T[i++] = T[S++]));
                  }
                } else if (y & 64) {
                  ((e.msg = `invalid distance code`), (E.mode = YC));
                  break top;
                } else {
                  v = h[(v & 65535) + (f & ((1 << y) - 1))];
                  continue dodist;
                }
                break;
              }
            } else if (!(y & 64)) {
              v = m[(v & 65535) + (f & ((1 << y) - 1))];
              continue dolen;
            } else if (y & 32) {
              E.mode = XC;
              break top;
            } else {
              ((e.msg = `invalid literal/length code`), (E.mode = YC));
              break top;
            }
            break;
          }
        } while (n < r && i < o);
        ((b = p >> 3),
          (n -= b),
          (p -= b << 3),
          (f &= (1 << p) - 1),
          (e.next_in = n),
          (e.next_out = i),
          (e.avail_in = n < r ? 5 + (r - n) : 5 - (n - r)),
          (e.avail_out = i < o ? 257 + (o - i) : 257 - (i - o)),
          (E.hold = f),
          (E.bits = p));
      }),
      (QC = 15),
      ($C = 852),
      (ew = 592),
      (tw = 0),
      (nw = 1),
      (rw = 2),
      (iw = new Uint16Array([
        3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59,
        67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0,
      ])),
      (aw = new Uint8Array([
        16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19,
        19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78,
      ])),
      (ow = new Uint16Array([
        1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385,
        513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577,
        0, 0,
      ])),
      (sw = new Uint8Array([
        16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23,
        24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64,
      ])),
      (cw = (e, t, n, r, i, a, o, s) => {
        let c = s.bits,
          l = 0,
          u = 0,
          d = 0,
          f = 0,
          p = 0,
          m = 0,
          h = 0,
          g = 0,
          _ = 0,
          v = 0,
          y,
          b,
          x,
          S,
          C,
          w = null,
          T,
          E = new Uint16Array(16),
          D = new Uint16Array(16),
          ee = null,
          O,
          k,
          A;
        for (l = 0; l <= QC; l++) E[l] = 0;
        for (u = 0; u < r; u++) E[t[n + u]]++;
        for (p = c, f = QC; f >= 1 && E[f] === 0; f--);
        if ((p > f && (p = f), f === 0))
          return ((i[a++] = 20971520), (i[a++] = 20971520), (s.bits = 1), 0);
        for (d = 1; d < f && E[d] === 0; d++);
        for (p < d && (p = d), g = 1, l = 1; l <= QC; l++)
          if (((g <<= 1), (g -= E[l]), g < 0)) return -1;
        if (g > 0 && (e === tw || f !== 1)) return -1;
        for (D[1] = 0, l = 1; l < QC; l++) D[l + 1] = D[l] + E[l];
        for (u = 0; u < r; u++) t[n + u] !== 0 && (o[D[t[n + u]]++] = u);
        if (
          (e === tw
            ? ((w = ee = o), (T = 20))
            : e === nw
              ? ((w = iw), (ee = aw), (T = 257))
              : ((w = ow), (ee = sw), (T = 0)),
          (v = 0),
          (u = 0),
          (l = d),
          (C = a),
          (m = p),
          (h = 0),
          (x = -1),
          (_ = 1 << p),
          (S = _ - 1),
          (e === nw && _ > $C) || (e === rw && _ > ew))
        )
          return 1;
        for (;;) {
          ((O = l - h),
            o[u] + 1 < T
              ? ((k = 0), (A = o[u]))
              : o[u] >= T
                ? ((k = ee[o[u] - T]), (A = w[o[u] - T]))
                : ((k = 96), (A = 0)),
            (y = 1 << (l - h)),
            (b = 1 << m),
            (d = b));
          do ((b -= y), (i[C + (v >> h) + b] = (O << 24) | (k << 16) | A | 0));
          while (b !== 0);
          for (y = 1 << (l - 1); v & y; ) y >>= 1;
          if (
            (y === 0 ? (v = 0) : ((v &= y - 1), (v += y)), u++, --E[l] === 0)
          ) {
            if (l === f) break;
            l = t[n + o[u]];
          }
          if (l > p && (v & S) !== x) {
            for (
              h === 0 && (h = p), C += d, m = l - h, g = 1 << m;
              m + h < f && ((g -= E[m + h]), !(g <= 0));

            )
              (m++, (g <<= 1));
            if (((_ += 1 << m), (e === nw && _ > $C) || (e === rw && _ > ew)))
              return 1;
            ((x = v & S), (i[x] = (p << 24) | (m << 16) | (C - a) | 0));
          }
        }
        return (
          v !== 0 && (i[C + v] = ((l - h) << 24) | 4194304),
          (s.bits = p),
          0
        );
      }),
      (lw = cw),
      (uw = 0),
      (dw = 1),
      (fw = 2),
      ({
        Z_FINISH: pw,
        Z_BLOCK: mw,
        Z_TREES: hw,
        Z_OK: gw,
        Z_STREAM_END: _w,
        Z_NEED_DICT: vw,
        Z_STREAM_ERROR: yw,
        Z_DATA_ERROR: bw,
        Z_MEM_ERROR: xw,
        Z_BUF_ERROR: Sw,
        Z_DEFLATED: Cw,
      } = aS),
      (ww = 16180),
      (Tw = 16181),
      (Ew = 16182),
      (Dw = 16183),
      (Ow = 16184),
      (kw = 16185),
      (Aw = 16186),
      (jw = 16187),
      (Mw = 16188),
      (Nw = 16189),
      (Pw = 16190),
      (Fw = 16191),
      (Iw = 16192),
      (Lw = 16193),
      (Rw = 16194),
      (zw = 16195),
      (Bw = 16196),
      (Vw = 16197),
      (Hw = 16198),
      (Uw = 16199),
      (Ww = 16200),
      (Gw = 16201),
      (Kw = 16202),
      (qw = 16203),
      (Jw = 16204),
      (Yw = 16205),
      (Xw = 16206),
      (Zw = 16207),
      (Qw = 16208),
      ($w = 16209),
      (eT = 16210),
      (tT = 16211),
      (nT = 852),
      (rT = 592),
      (iT = 15),
      (aT = (e) =>
        ((e >>> 24) & 255) +
        ((e >>> 8) & 65280) +
        ((e & 65280) << 8) +
        ((e & 255) << 24)),
      (oT = (e) => {
        if (!e) return 1;
        let t = e.state;
        return +(!t || t.strm !== e || t.mode < ww || t.mode > tT);
      }),
      (sT = (e) => {
        if (oT(e)) return yw;
        let t = e.state;
        return (
          (e.total_in = e.total_out = t.total = 0),
          (e.msg = ``),
          t.wrap && (e.adler = t.wrap & 1),
          (t.mode = ww),
          (t.last = 0),
          (t.havedict = 0),
          (t.flags = -1),
          (t.dmax = 32768),
          (t.head = null),
          (t.hold = 0),
          (t.bits = 0),
          (t.lencode = t.lendyn = new Int32Array(nT)),
          (t.distcode = t.distdyn = new Int32Array(rT)),
          (t.sane = 1),
          (t.back = -1),
          gw
        );
      }),
      (cT = (e) => {
        if (oT(e)) return yw;
        let t = e.state;
        return ((t.wsize = 0), (t.whave = 0), (t.wnext = 0), sT(e));
      }),
      (lT = (e, t) => {
        let n;
        if (oT(e)) return yw;
        let r = e.state;
        return (
          t < 0
            ? ((n = 0), (t = -t))
            : ((n = (t >> 4) + 5), t < 48 && (t &= 15)),
          t && (t < 8 || t > 15)
            ? yw
            : (r.window !== null && r.wbits !== t && (r.window = null),
              (r.wrap = n),
              (r.wbits = t),
              cT(e))
        );
      }),
      (uT = (e, t) => {
        if (!e) return yw;
        let n = new Ub();
        ((e.state = n), (n.strm = e), (n.window = null), (n.mode = ww));
        let r = lT(e, t);
        return (r !== gw && (e.state = null), r);
      }),
      (dT = (e) => uT(e, iT)),
      (fT = !0),
      (hT = (e) => {
        if (fT) {
          ((pT = new Int32Array(512)), (mT = new Int32Array(32)));
          let t = 0;
          for (; t < 144; ) e.lens[t++] = 8;
          for (; t < 256; ) e.lens[t++] = 9;
          for (; t < 280; ) e.lens[t++] = 7;
          for (; t < 288; ) e.lens[t++] = 8;
          for (
            lw(dw, e.lens, 0, 288, pT, 0, e.work, { bits: 9 }), t = 0;
            t < 32;

          )
            e.lens[t++] = 5;
          (lw(fw, e.lens, 0, 32, mT, 0, e.work, { bits: 5 }), (fT = !1));
        }
        ((e.lencode = pT),
          (e.lenbits = 9),
          (e.distcode = mT),
          (e.distbits = 5));
      }),
      (gT = (e, t, n, r) => {
        let i,
          a = e.state;
        return (
          a.window === null &&
            ((a.wsize = 1 << a.wbits),
            (a.wnext = 0),
            (a.whave = 0),
            (a.window = new Uint8Array(a.wsize))),
          r >= a.wsize
            ? (a.window.set(t.subarray(n - a.wsize, n), 0),
              (a.wnext = 0),
              (a.whave = a.wsize))
            : ((i = a.wsize - a.wnext),
              i > r && (i = r),
              a.window.set(t.subarray(n - r, n - r + i), a.wnext),
              (r -= i),
              r
                ? (a.window.set(t.subarray(n - r, n), 0),
                  (a.wnext = r),
                  (a.whave = a.wsize))
                : ((a.wnext += i),
                  a.wnext === a.wsize && (a.wnext = 0),
                  a.whave < a.wsize && (a.whave += i))),
          0
        );
      }),
      (_T = (e, t) => {
        let n,
          r,
          i,
          a,
          o,
          s,
          c,
          l,
          u,
          d,
          f,
          p,
          m,
          h,
          g = 0,
          _,
          v,
          y,
          b,
          x,
          S,
          C,
          w,
          T = new Uint8Array(4),
          E,
          D,
          ee = new Uint8Array([
            16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
          ]);
        if (oT(e) || !e.output || (!e.input && e.avail_in !== 0)) return yw;
        ((n = e.state),
          n.mode === Fw && (n.mode = Iw),
          (o = e.next_out),
          (i = e.output),
          (c = e.avail_out),
          (a = e.next_in),
          (r = e.input),
          (s = e.avail_in),
          (l = n.hold),
          (u = n.bits),
          (d = s),
          (f = c),
          (w = gw));
        inf_leave: for (;;)
          switch (n.mode) {
            case ww:
              if (n.wrap === 0) {
                n.mode = Iw;
                break;
              }
              for (; u < 16; ) {
                if (s === 0) break inf_leave;
                (s--, (l += r[a++] << u), (u += 8));
              }
              if (n.wrap & 2 && l === 35615) {
                (n.wbits === 0 && (n.wbits = 15),
                  (n.check = 0),
                  (T[0] = l & 255),
                  (T[1] = (l >>> 8) & 255),
                  (n.check = rS(n.check, T, 2, 0)),
                  (l = 0),
                  (u = 0),
                  (n.mode = Tw));
                break;
              }
              if (
                (n.head && (n.head.done = !1),
                !(n.wrap & 1) || (((l & 255) << 8) + (l >> 8)) % 31)
              ) {
                ((e.msg = `incorrect header check`), (n.mode = $w));
                break;
              }
              if ((l & 15) !== Cw) {
                ((e.msg = `unknown compression method`), (n.mode = $w));
                break;
              }
              if (
                ((l >>>= 4),
                (u -= 4),
                (C = (l & 15) + 8),
                n.wbits === 0 && (n.wbits = C),
                C > 15 || C > n.wbits)
              ) {
                ((e.msg = `invalid window size`), (n.mode = $w));
                break;
              }
              ((n.dmax = 1 << n.wbits),
                (n.flags = 0),
                (e.adler = n.check = 1),
                (n.mode = l & 512 ? Nw : Fw),
                (l = 0),
                (u = 0));
              break;
            case Tw:
              for (; u < 16; ) {
                if (s === 0) break inf_leave;
                (s--, (l += r[a++] << u), (u += 8));
              }
              if (((n.flags = l), (n.flags & 255) !== Cw)) {
                ((e.msg = `unknown compression method`), (n.mode = $w));
                break;
              }
              if (n.flags & 57344) {
                ((e.msg = `unknown header flags set`), (n.mode = $w));
                break;
              }
              (n.head && (n.head.text = (l >> 8) & 1),
                n.flags & 512 &&
                  n.wrap & 4 &&
                  ((T[0] = l & 255),
                  (T[1] = (l >>> 8) & 255),
                  (n.check = rS(n.check, T, 2, 0))),
                (l = 0),
                (u = 0),
                (n.mode = Ew));
            case Ew:
              for (; u < 32; ) {
                if (s === 0) break inf_leave;
                (s--, (l += r[a++] << u), (u += 8));
              }
              (n.head && (n.head.time = l),
                n.flags & 512 &&
                  n.wrap & 4 &&
                  ((T[0] = l & 255),
                  (T[1] = (l >>> 8) & 255),
                  (T[2] = (l >>> 16) & 255),
                  (T[3] = (l >>> 24) & 255),
                  (n.check = rS(n.check, T, 4, 0))),
                (l = 0),
                (u = 0),
                (n.mode = Dw));
            case Dw:
              for (; u < 16; ) {
                if (s === 0) break inf_leave;
                (s--, (l += r[a++] << u), (u += 8));
              }
              (n.head && ((n.head.xflags = l & 255), (n.head.os = l >> 8)),
                n.flags & 512 &&
                  n.wrap & 4 &&
                  ((T[0] = l & 255),
                  (T[1] = (l >>> 8) & 255),
                  (n.check = rS(n.check, T, 2, 0))),
                (l = 0),
                (u = 0),
                (n.mode = Ow));
            case Ow:
              if (n.flags & 1024) {
                for (; u < 16; ) {
                  if (s === 0) break inf_leave;
                  (s--, (l += r[a++] << u), (u += 8));
                }
                ((n.length = l),
                  n.head && (n.head.extra_len = l),
                  n.flags & 512 &&
                    n.wrap & 4 &&
                    ((T[0] = l & 255),
                    (T[1] = (l >>> 8) & 255),
                    (n.check = rS(n.check, T, 2, 0))),
                  (l = 0),
                  (u = 0));
              } else n.head && (n.head.extra = null);
              n.mode = kw;
            case kw:
              if (
                n.flags & 1024 &&
                ((p = n.length),
                p > s && (p = s),
                p &&
                  (n.head &&
                    ((C = n.head.extra_len - n.length),
                    n.head.extra ||
                      (n.head.extra = new Uint8Array(n.head.extra_len)),
                    n.head.extra.set(r.subarray(a, a + p), C)),
                  n.flags & 512 &&
                    n.wrap & 4 &&
                    (n.check = rS(n.check, r, p, a)),
                  (s -= p),
                  (a += p),
                  (n.length -= p)),
                n.length)
              )
                break inf_leave;
              ((n.length = 0), (n.mode = Aw));
            case Aw:
              if (n.flags & 2048) {
                if (s === 0) break inf_leave;
                p = 0;
                do
                  ((C = r[a + p++]),
                    n.head &&
                      C &&
                      n.length < 65536 &&
                      (n.head.name += String.fromCharCode(C)));
                while (C && p < s);
                if (
                  (n.flags & 512 &&
                    n.wrap & 4 &&
                    (n.check = rS(n.check, r, p, a)),
                  (s -= p),
                  (a += p),
                  C)
                )
                  break inf_leave;
              } else n.head && (n.head.name = null);
              ((n.length = 0), (n.mode = jw));
            case jw:
              if (n.flags & 4096) {
                if (s === 0) break inf_leave;
                p = 0;
                do
                  ((C = r[a + p++]),
                    n.head &&
                      C &&
                      n.length < 65536 &&
                      (n.head.comment += String.fromCharCode(C)));
                while (C && p < s);
                if (
                  (n.flags & 512 &&
                    n.wrap & 4 &&
                    (n.check = rS(n.check, r, p, a)),
                  (s -= p),
                  (a += p),
                  C)
                )
                  break inf_leave;
              } else n.head && (n.head.comment = null);
              n.mode = Mw;
            case Mw:
              if (n.flags & 512) {
                for (; u < 16; ) {
                  if (s === 0) break inf_leave;
                  (s--, (l += r[a++] << u), (u += 8));
                }
                if (n.wrap & 4 && l !== (n.check & 65535)) {
                  ((e.msg = `header crc mismatch`), (n.mode = $w));
                  break;
                }
                ((l = 0), (u = 0));
              }
              (n.head &&
                ((n.head.hcrc = (n.flags >> 9) & 1), (n.head.done = !0)),
                (e.adler = n.check = 0),
                (n.mode = Fw));
              break;
            case Nw:
              for (; u < 32; ) {
                if (s === 0) break inf_leave;
                (s--, (l += r[a++] << u), (u += 8));
              }
              ((e.adler = n.check = aT(l)), (l = 0), (u = 0), (n.mode = Pw));
            case Pw:
              if (n.havedict === 0)
                return (
                  (e.next_out = o),
                  (e.avail_out = c),
                  (e.next_in = a),
                  (e.avail_in = s),
                  (n.hold = l),
                  (n.bits = u),
                  vw
                );
              ((e.adler = n.check = 1), (n.mode = Fw));
            case Fw:
              if (t === mw || t === hw) break inf_leave;
            case Iw:
              if (n.last) {
                ((l >>>= u & 7), (u -= u & 7), (n.mode = Xw));
                break;
              }
              for (; u < 3; ) {
                if (s === 0) break inf_leave;
                (s--, (l += r[a++] << u), (u += 8));
              }
              switch (((n.last = l & 1), (l >>>= 1), --u, l & 3)) {
                case 0:
                  n.mode = Lw;
                  break;
                case 1:
                  if ((hT(n), (n.mode = Uw), t === hw)) {
                    ((l >>>= 2), (u -= 2));
                    break inf_leave;
                  }
                  break;
                case 2:
                  n.mode = Bw;
                  break;
                case 3:
                  ((e.msg = `invalid block type`), (n.mode = $w));
              }
              ((l >>>= 2), (u -= 2));
              break;
            case Lw:
              for (l >>>= u & 7, u -= u & 7; u < 32; ) {
                if (s === 0) break inf_leave;
                (s--, (l += r[a++] << u), (u += 8));
              }
              if ((l & 65535) != ((l >>> 16) ^ 65535)) {
                ((e.msg = `invalid stored block lengths`), (n.mode = $w));
                break;
              }
              if (
                ((n.length = l & 65535),
                (l = 0),
                (u = 0),
                (n.mode = Rw),
                t === hw)
              )
                break inf_leave;
            case Rw:
              n.mode = zw;
            case zw:
              if (((p = n.length), p)) {
                if ((p > s && (p = s), p > c && (p = c), p === 0))
                  break inf_leave;
                (i.set(r.subarray(a, a + p), o),
                  (s -= p),
                  (a += p),
                  (c -= p),
                  (o += p),
                  (n.length -= p));
                break;
              }
              n.mode = Fw;
              break;
            case Bw:
              for (; u < 14; ) {
                if (s === 0) break inf_leave;
                (s--, (l += r[a++] << u), (u += 8));
              }
              if (
                ((n.nlen = (l & 31) + 257),
                (l >>>= 5),
                (u -= 5),
                (n.ndist = (l & 31) + 1),
                (l >>>= 5),
                (u -= 5),
                (n.ncode = (l & 15) + 4),
                (l >>>= 4),
                (u -= 4),
                n.nlen > 286 || n.ndist > 30)
              ) {
                ((e.msg = `too many length or distance symbols`),
                  (n.mode = $w));
                break;
              }
              ((n.have = 0), (n.mode = Vw));
            case Vw:
              for (; n.have < n.ncode; ) {
                for (; u < 3; ) {
                  if (s === 0) break inf_leave;
                  (s--, (l += r[a++] << u), (u += 8));
                }
                ((n.lens[ee[n.have++]] = l & 7), (l >>>= 3), (u -= 3));
              }
              for (; n.have < 19; ) n.lens[ee[n.have++]] = 0;
              if (
                ((n.lencode = n.lendyn),
                (n.lenbits = 7),
                (E = { bits: n.lenbits }),
                (w = lw(uw, n.lens, 0, 19, n.lencode, 0, n.work, E)),
                (n.lenbits = E.bits),
                w)
              ) {
                ((e.msg = `invalid code lengths set`), (n.mode = $w));
                break;
              }
              ((n.have = 0), (n.mode = Hw));
            case Hw:
              for (; n.have < n.nlen + n.ndist; ) {
                for (
                  ;
                  (g = n.lencode[l & ((1 << n.lenbits) - 1)]),
                    (_ = g >>> 24),
                    (v = (g >>> 16) & 255),
                    (y = g & 65535),
                    !(_ <= u);

                ) {
                  if (s === 0) break inf_leave;
                  (s--, (l += r[a++] << u), (u += 8));
                }
                if (y < 16) ((l >>>= _), (u -= _), (n.lens[n.have++] = y));
                else {
                  if (y === 16) {
                    for (D = _ + 2; u < D; ) {
                      if (s === 0) break inf_leave;
                      (s--, (l += r[a++] << u), (u += 8));
                    }
                    if (((l >>>= _), (u -= _), n.have === 0)) {
                      ((e.msg = `invalid bit length repeat`), (n.mode = $w));
                      break;
                    }
                    ((C = n.lens[n.have - 1]),
                      (p = 3 + (l & 3)),
                      (l >>>= 2),
                      (u -= 2));
                  } else if (y === 17) {
                    for (D = _ + 3; u < D; ) {
                      if (s === 0) break inf_leave;
                      (s--, (l += r[a++] << u), (u += 8));
                    }
                    ((l >>>= _),
                      (u -= _),
                      (C = 0),
                      (p = 3 + (l & 7)),
                      (l >>>= 3),
                      (u -= 3));
                  } else {
                    for (D = _ + 7; u < D; ) {
                      if (s === 0) break inf_leave;
                      (s--, (l += r[a++] << u), (u += 8));
                    }
                    ((l >>>= _),
                      (u -= _),
                      (C = 0),
                      (p = 11 + (l & 127)),
                      (l >>>= 7),
                      (u -= 7));
                  }
                  if (n.have + p > n.nlen + n.ndist) {
                    ((e.msg = `invalid bit length repeat`), (n.mode = $w));
                    break;
                  }
                  for (; p--; ) n.lens[n.have++] = C;
                }
              }
              if (n.mode === $w) break;
              if (n.lens[256] === 0) {
                ((e.msg = `invalid code -- missing end-of-block`),
                  (n.mode = $w));
                break;
              }
              if (
                ((n.lenbits = 9),
                (E = { bits: n.lenbits }),
                (w = lw(dw, n.lens, 0, n.nlen, n.lencode, 0, n.work, E)),
                (n.lenbits = E.bits),
                w)
              ) {
                ((e.msg = `invalid literal/lengths set`), (n.mode = $w));
                break;
              }
              if (
                ((n.distbits = 6),
                (n.distcode = n.distdyn),
                (E = { bits: n.distbits }),
                (w = lw(fw, n.lens, n.nlen, n.ndist, n.distcode, 0, n.work, E)),
                (n.distbits = E.bits),
                w)
              ) {
                ((e.msg = `invalid distances set`), (n.mode = $w));
                break;
              }
              if (((n.mode = Uw), t === hw)) break inf_leave;
            case Uw:
              n.mode = Ww;
            case Ww:
              if (s >= 6 && c >= 258) {
                ((e.next_out = o),
                  (e.avail_out = c),
                  (e.next_in = a),
                  (e.avail_in = s),
                  (n.hold = l),
                  (n.bits = u),
                  ZC(e, f),
                  (o = e.next_out),
                  (i = e.output),
                  (c = e.avail_out),
                  (a = e.next_in),
                  (r = e.input),
                  (s = e.avail_in),
                  (l = n.hold),
                  (u = n.bits),
                  n.mode === Fw && (n.back = -1));
                break;
              }
              for (
                n.back = 0;
                (g = n.lencode[l & ((1 << n.lenbits) - 1)]),
                  (_ = g >>> 24),
                  (v = (g >>> 16) & 255),
                  (y = g & 65535),
                  !(_ <= u);

              ) {
                if (s === 0) break inf_leave;
                (s--, (l += r[a++] << u), (u += 8));
              }
              if (v && !(v & 240)) {
                for (
                  b = _, x = v, S = y;
                  (g = n.lencode[S + ((l & ((1 << (b + x)) - 1)) >> b)]),
                    (_ = g >>> 24),
                    (v = (g >>> 16) & 255),
                    (y = g & 65535),
                    !(b + _ <= u);

                ) {
                  if (s === 0) break inf_leave;
                  (s--, (l += r[a++] << u), (u += 8));
                }
                ((l >>>= b), (u -= b), (n.back += b));
              }
              if (
                ((l >>>= _), (u -= _), (n.back += _), (n.length = y), v === 0)
              ) {
                n.mode = Yw;
                break;
              }
              if (v & 32) {
                ((n.back = -1), (n.mode = Fw));
                break;
              }
              if (v & 64) {
                ((e.msg = `invalid literal/length code`), (n.mode = $w));
                break;
              }
              ((n.extra = v & 15), (n.mode = Gw));
            case Gw:
              if (n.extra) {
                for (D = n.extra; u < D; ) {
                  if (s === 0) break inf_leave;
                  (s--, (l += r[a++] << u), (u += 8));
                }
                ((n.length += l & ((1 << n.extra) - 1)),
                  (l >>>= n.extra),
                  (u -= n.extra),
                  (n.back += n.extra));
              }
              ((n.was = n.length), (n.mode = Kw));
            case Kw:
              for (
                ;
                (g = n.distcode[l & ((1 << n.distbits) - 1)]),
                  (_ = g >>> 24),
                  (v = (g >>> 16) & 255),
                  (y = g & 65535),
                  !(_ <= u);

              ) {
                if (s === 0) break inf_leave;
                (s--, (l += r[a++] << u), (u += 8));
              }
              if (!(v & 240)) {
                for (
                  b = _, x = v, S = y;
                  (g = n.distcode[S + ((l & ((1 << (b + x)) - 1)) >> b)]),
                    (_ = g >>> 24),
                    (v = (g >>> 16) & 255),
                    (y = g & 65535),
                    !(b + _ <= u);

                ) {
                  if (s === 0) break inf_leave;
                  (s--, (l += r[a++] << u), (u += 8));
                }
                ((l >>>= b), (u -= b), (n.back += b));
              }
              if (((l >>>= _), (u -= _), (n.back += _), v & 64)) {
                ((e.msg = `invalid distance code`), (n.mode = $w));
                break;
              }
              ((n.offset = y), (n.extra = v & 15), (n.mode = qw));
            case qw:
              if (n.extra) {
                for (D = n.extra; u < D; ) {
                  if (s === 0) break inf_leave;
                  (s--, (l += r[a++] << u), (u += 8));
                }
                ((n.offset += l & ((1 << n.extra) - 1)),
                  (l >>>= n.extra),
                  (u -= n.extra),
                  (n.back += n.extra));
              }
              if (n.offset > n.dmax) {
                ((e.msg = `invalid distance too far back`), (n.mode = $w));
                break;
              }
              n.mode = Jw;
            case Jw:
              if (c === 0) break inf_leave;
              if (((p = f - c), n.offset > p)) {
                if (((p = n.offset - p), p > n.whave && n.sane)) {
                  ((e.msg = `invalid distance too far back`), (n.mode = $w));
                  break;
                }
                (p > n.wnext
                  ? ((p -= n.wnext), (m = n.wsize - p))
                  : (m = n.wnext - p),
                  p > n.length && (p = n.length),
                  (h = n.window));
              } else ((h = i), (m = o - n.offset), (p = n.length));
              (p > c && (p = c), (c -= p), (n.length -= p));
              do i[o++] = h[m++];
              while (--p);
              n.length === 0 && (n.mode = Ww);
              break;
            case Yw:
              if (c === 0) break inf_leave;
              ((i[o++] = n.length), c--, (n.mode = Ww));
              break;
            case Xw:
              if (n.wrap) {
                for (; u < 32; ) {
                  if (s === 0) break inf_leave;
                  (s--, (l |= r[a++] << u), (u += 8));
                }
                if (
                  ((f -= c),
                  (e.total_out += f),
                  (n.total += f),
                  n.wrap & 4 &&
                    f &&
                    (e.adler = n.check =
                      n.flags
                        ? rS(n.check, i, f, o - f)
                        : $x(n.check, i, f, o - f)),
                  (f = c),
                  n.wrap & 4 && (n.flags ? l : aT(l)) !== n.check)
                ) {
                  ((e.msg = `incorrect data check`), (n.mode = $w));
                  break;
                }
                ((l = 0), (u = 0));
              }
              n.mode = Zw;
            case Zw:
              if (n.wrap && n.flags) {
                for (; u < 32; ) {
                  if (s === 0) break inf_leave;
                  (s--, (l += r[a++] << u), (u += 8));
                }
                if (n.wrap & 4 && l !== (n.total & 4294967295)) {
                  ((e.msg = `incorrect length check`), (n.mode = $w));
                  break;
                }
                ((l = 0), (u = 0));
              }
              n.mode = Qw;
            case Qw:
              w = _w;
              break inf_leave;
            case $w:
              w = bw;
              break inf_leave;
            case eT:
              return xw;
            case tT:
            default:
              return yw;
          }
        return (
          (e.next_out = o),
          (e.avail_out = c),
          (e.next_in = a),
          (e.avail_in = s),
          (n.hold = l),
          (n.bits = u),
          (n.wsize ||
            (f !== e.avail_out && n.mode < $w && (n.mode < Xw || t !== pw))) &&
            gT(e, e.output, e.next_out, f - e.avail_out),
          (d -= e.avail_in),
          (f -= e.avail_out),
          (e.total_in += d),
          (e.total_out += f),
          (n.total += f),
          n.wrap & 4 &&
            f &&
            (e.adler = n.check =
              n.flags
                ? rS(n.check, i, f, e.next_out - f)
                : $x(n.check, i, f, e.next_out - f)),
          (e.data_type =
            n.bits +
            (n.last ? 64 : 0) +
            (n.mode === Fw ? 128 : 0) +
            (n.mode === Uw || n.mode === Rw ? 256 : 0)),
          ((d === 0 && f === 0) || t === pw) && w === gw && (w = Sw),
          w
        );
      }),
      (vT = (e) => {
        if (oT(e)) return yw;
        let t = e.state;
        return ((t.window &&= null), (e.state = null), gw);
      }),
      (yT = (e, t) => {
        if (oT(e)) return yw;
        let n = e.state;
        return n.wrap & 2 ? ((n.head = t), (t.done = !1), gw) : yw;
      }),
      (bT = (e, t) => {
        let n = t.length,
          r,
          i,
          a;
        return oT(e) || ((r = e.state), r.wrap !== 0 && r.mode !== Pw)
          ? yw
          : r.mode === Pw && ((i = 1), (i = $x(i, t, n, 0)), i !== r.check)
            ? bw
            : ((a = gT(e, t, n, n)),
              a ? ((r.mode = eT), xw) : ((r.havedict = 1), gw));
      }),
      (xT = {
        inflateReset: cT,
        inflateReset2: lT,
        inflateResetKeep: sT,
        inflateInit: dT,
        inflateInit2: uT,
        inflate: _T,
        inflateEnd: vT,
        inflateGetHeader: yT,
        inflateSetDictionary: bT,
        inflateInfo: `pako inflate (from Nodeca project)`,
      }),
      (ST = Wb),
      (CT = Object.prototype.toString),
      ({
        Z_NO_FLUSH: wT,
        Z_FINISH: TT,
        Z_OK: ET,
        Z_STREAM_END: DT,
        Z_NEED_DICT: OT,
        Z_STREAM_ERROR: kT,
        Z_DATA_ERROR: AT,
        Z_MEM_ERROR: jT,
      } = aS),
      (Gb.prototype.push = function (e, t) {
        let n = this.strm,
          r = this.options.chunkSize,
          i = this.options.dictionary,
          a,
          o,
          s;
        if (this.ended) return !1;
        for (
          o = t === ~~t ? t : t === !0 ? TT : wT,
            n.input =
              CT.call(e) === `[object ArrayBuffer]` ? new Uint8Array(e) : e,
            n.next_in = 0,
            n.avail_in = n.input.length;
          ;

        ) {
          for (
            n.avail_out === 0 &&
              ((n.output = new Uint8Array(r)),
              (n.next_out = 0),
              (n.avail_out = r)),
              a = xT.inflate(n, o),
              a === OT &&
                i &&
                ((a = xT.inflateSetDictionary(n, i)),
                a === ET ? (a = xT.inflate(n, o)) : a === AT && (a = OT));
            n.avail_in > 0 &&
            a === DT &&
            n.state.wrap > 0 &&
            e[n.next_in] !== 0;

          )
            (xT.inflateReset(n), (a = xT.inflate(n, o)));
          switch (a) {
            case kT:
            case AT:
            case OT:
            case jT:
              return (this.onEnd(a), (this.ended = !0), !1);
          }
          if (
            ((s = n.avail_out), n.next_out && (n.avail_out === 0 || a === DT))
          ) {
            if (this.options.to === `string`) {
              let e = IC.utf8border(n.output, n.next_out),
                t = n.next_out - e,
                i = IC.buf2string(n.output, e);
              ((n.next_out = t),
                (n.avail_out = r - t),
                t && n.output.set(n.output.subarray(e, e + t), 0),
                this.onData(i));
            } else
              this.onData(
                n.output.length === n.next_out
                  ? n.output
                  : n.output.subarray(0, n.next_out),
              );
          }
          if (a !== ET || s !== 0) {
            if (a === DT)
              return (
                (a = xT.inflateEnd(this.strm)),
                this.onEnd(a),
                (this.ended = !0),
                !0
              );
            if (n.avail_in === 0) break;
          }
        }
        return !0;
      }),
      (Gb.prototype.onData = function (e) {
        this.chunks.push(e);
      }),
      (Gb.prototype.onEnd = function (e) {
        (e === ET &&
          (this.result =
            this.options.to === `string`
              ? this.chunks.join(``)
              : kC.flattenChunks(this.chunks)),
          (this.chunks = []),
          (this.err = e),
          (this.msg = this.strm.msg));
      }),
      (MT = {
        Inflate: Gb,
        inflate: Kb,
        inflateRaw: qb,
        ungzip: Kb,
        constants: aS,
      }),
      ({ Deflate: NT, deflate: PT, deflateRaw: FT, gzip: IT } = JC),
      ({ Inflate: LT, inflate: RT, inflateRaw: zT, ungzip: BT } = MT),
      (VT = BT));
  }))();
}
function UT(e) {
  return e.length >= 2 && e[0] === 31 && e[1] === 139;
}
function WT(e) {
  return new TextDecoder(`utf-8`).decode(e);
}
function GT(e) {
  return e.toLowerCase().endsWith(`.jsonl.gz`) ? `jsonl` : `csv`;
}
function KT(e) {
  let t = [],
    n = new Set();
  return (
    e.forEach((e, r) => {
      let i = e.trim() || `column_${r}`,
        a = i,
        o = 1;
      for (; n.has(a); ) ((a = `${i}_${o}`), (o += 1));
      (n.add(a), t.push(a));
    }),
    t
  );
}
function qT(e, t, n, r, i) {
  if (r <= t) {
    e.push(n);
    return;
  }
  let a = Math.floor(i() * r);
  a < t && (e[a] = n);
}
async function JT(e) {
  if (typeof e.arrayBuffer == `function`) {
    let t = await e.arrayBuffer();
    return new Uint8Array(t);
  }
  if (typeof FileReader < `u`)
    return new Promise((t, n) => {
      let r = new FileReader();
      ((r.onerror = () => {
        n(Error(`Unable to read the selected file.`));
      }),
        (r.onload = () => {
          let { result: e } = r;
          if (e instanceof ArrayBuffer) {
            t(new Uint8Array(e));
            return;
          }
          if (typeof e == `string`) {
            t(new TextEncoder().encode(e));
            return;
          }
          n(Error(`Unable to read the selected file.`));
        }),
        r.readAsArrayBuffer(e));
    });
  if (typeof e.text == `function`) {
    let t = await e.text();
    return new TextEncoder().encode(t);
  }
  throw Error(`Unable to read the selected file in this browser.`);
}
async function YT(e) {
  let t = await JT(e);
  return UT(t) ? WT(VT(t)) : WT(t);
}
async function XT(e) {
  let t = e.slice(0, 2);
  return UT(new Uint8Array(await t.arrayBuffer()));
}
async function ZT(e, t) {
  if (typeof e.stream != `function`)
    throw Error(`Streaming is not supported in this browser.`);
  let n = e.stream();
  return (
    (await XT(e)) &&
      (n = n.pipeThrough(new DecompressionStream(`gzip`), { signal: t })),
    n.pipeThrough(new TextDecoderStream(), { signal: t })
  );
}
async function QT(e, t, n) {
  let r = e.getReader(),
    i = [],
    a = ``,
    o = 0,
    s = 0;
  for (;;) {
    let { value: e, done: c } = await r.read();
    if (c) break;
    a += e;
    let l = a.split(/\r?\n/);
    a = l.pop() ?? ``;
    for (let e of l) {
      let a = e.trim();
      if (a)
        try {
          let e = iE.safeParse(JSON.parse(a));
          if (
            e.success &&
            ((o += 1), (s += 1), qT(i, t, e.data, o, n), s >= oE)
          ) {
            await r.cancel();
            break;
          }
        } catch {}
    }
    if (s >= oE) break;
  }
  let c = a.trim();
  if (c && s < oE)
    try {
      let e = iE.safeParse(JSON.parse(c));
      e.success && ((o += 1), (s += 1), qT(i, t, e.data, o, n));
    } catch {}
  if (i.length === 0)
    throw Error(`Unable to parse any JSONL records from the selected file.`);
  return i;
}
async function $T(e, t, n) {
  let r = e.getReader(),
    i = [],
    a = 0,
    o = 0,
    s = null,
    c = [],
    l = ``,
    u = !1,
    d = !1,
    f = !1,
    p = () => {
      let e = [...c, l];
      if (((c = []), (l = ``), e.every((e) => e === ``))) return;
      if (!s) {
        s = KT(e);
        return;
      }
      let r = {};
      (s.forEach((t, n) => {
        r[t] = e[n] ?? ``;
      }),
        (a += 1),
        (o += 1),
        qT(i, t, r, a, n));
    },
    m = (e) => {
      for (let t = 0; t < e.length; t += 1) {
        let n = e[t];
        if (d) {
          if (((d = !1), n === `"`)) {
            l += `"`;
            continue;
          }
          u = !1;
        }
        if (
          !(
            f &&
            ((f = !1),
            n ===
              `
`)
          )
        ) {
          if (u) {
            if (n === `"`) {
              d = !0;
              continue;
            }
            l += n;
            continue;
          }
          if (n === `"`) {
            u = !0;
            continue;
          }
          if (n === `,`) {
            (c.push(l), (l = ``));
            continue;
          }
          if (
            n ===
              `
` ||
            n === `\r`
          ) {
            if (
              (n === `\r` &&
              e[t + 1] ===
                `
`
                ? (t += 1)
                : n === `\r` && t === e.length - 1 && (f = !0),
              p(),
              o >= oE)
            )
              return;
            continue;
          }
          l += n;
        }
      }
    };
  for (;;) {
    let { value: e, done: t } = await r.read();
    if (t) break;
    if ((m(e), o >= oE)) {
      await r.cancel();
      break;
    }
  }
  if ((o < oE && (l || c.length > 0) && p(), !s || i.length === 0))
    throw Error(`Unable to parse any CSV records from the selected file.`);
  return i;
}
function eE(e) {
  let t = [],
    n = e.split(/\r?\n/);
  for (let e of n) {
    let n = e.trim();
    if (n)
      try {
        let e = iE.safeParse(JSON.parse(n));
        e.success && t.push(e.data);
      } catch {}
  }
  if (t.length === 0)
    throw Error(`Unable to parse any JSONL records from the selected file.`);
  return t;
}
async function tE(e) {
  let { parse: t } = await E(
      async () => {
        let { parse: e } = await import(`./sync-151b5413030c.js`);
        return { parse: e };
      },
      __vite__mapDeps([0, 1]),
      import.meta.url,
    ),
    n = t(e, {
      columns: KT,
      skip_empty_lines: !0,
      relax_column_count: !0,
      bom: !0,
      trim: !0,
    });
  if (!Array.isArray(n) || n.length === 0)
    throw Error(`Unable to parse any CSV records from the selected file.`);
  return A(iE).parse(n);
}
function nE(e, t, n) {
  if (e.length <= t) return e.slice();
  let r = e.slice(0, t);
  for (let i = t; i < e.length; i += 1) {
    let a = Math.floor(n() * (i + 1));
    a < t && (r[a] = e[i]);
  }
  return r;
}
async function rE(e, t = aE, n = Math.random, r) {
  let i = GT(e.name),
    a;
  try {
    r?.throwIfAborted();
    let o = await ZT(e, r);
    a = i === `jsonl` ? await QT(o, t, n) : await $T(o, t, n);
  } catch {
    r?.throwIfAborted();
    let o = await YT(e);
    (r?.throwIfAborted(), (a = nE(i === `jsonl` ? eE(o) : await tE(o), t, n)));
  }
  return { sampleRows: a, fileFormatHint: i };
}
var iE, aE, oE;
function sE() {
  return (sE = e(() => {
    (HT(), _e(), i(), (iE = o(g(), p())), (aE = 100), (oE = 1e3));
  }))();
}
function cE(e) {
  let t = (0, pE.c)(139),
    { feedId: n } = e,
    r = ee(),
    { accountId: i, userId: a } = f(),
    o = te(),
    [c, l] = (0, mE.useState)(null),
    [u, d] = (0, mE.useState)(``),
    [p, m] = (0, mE.useState)(`once`),
    h;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = []), (t[0] = h))
    : (h = t[0]);
  let [g, _] = (0, mE.useState)(h),
    [v, x] = (0, mE.useState)(!1),
    [S, C] = (0, mE.useState)(!1),
    T = (0, mE.useRef)(null),
    E = (0, mE.useRef)(null),
    D,
    k;
  (t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = () => () => E.current?.abort()), (k = []), (t[1] = D), (t[2] = k))
    : ((D = t[1]), (k = t[2])),
    (0, mE.useEffect)(D, k));
  let A, j;
  t[3] === u
    ? ((A = t[4]), (j = t[5]))
    : ((j = u.trim()),
      (A = URL.canParse(j) && new URL(j).protocol === `https:`),
      (t[3] = u),
      (t[4] = A),
      (t[5] = j));
  let M = A,
    N = c != null || M,
    P;
  t[6] === g
    ? (P = t[7])
    : ((P = Object.fromEntries(g.filter(fE).map(dE))), (t[6] = g), (t[7] = P));
  let F = P,
    ne;
  t[8] !== n || t[9] !== c || t[10] !== F || t[11] !== j
    ? ((ne = {
        mutationFn: async () => {
          if (n == null) throw Error(`No merchant selected`);
          E.current = new AbortController();
          let e = E.current.signal,
            t = c == null ? null : await rE(c, void 0, void 0, e);
          return (
            e.throwIfAborted(),
            s.safePost(`/shopping/feeds/{feed_id}/validate`, {
              parameters: { path: { feed_id: n } },
              signal: e,
              requestBody: {
                source: c == null ? `hosted_url` : `file_upload`,
                source_url: c == null ? j : void 0,
                file_name: c?.name,
                sample_rows: t?.sampleRows,
                file_format_hint: t?.fileFormatHint,
                sample_limit: 100,
                headers: c == null ? F : void 0,
              },
            })
          );
        },
        gcTime: 0,
      }),
      (t[8] = n),
      (t[9] = c),
      (t[10] = F),
      (t[11] = j),
      (t[12] = ne))
    : (ne = t[12]);
  let I = w(ne),
    L;
  t[13] !== i ||
  t[14] !== v ||
  t[15] !== n ||
  t[16] !== c ||
  t[17] !== p ||
  t[18] !== o ||
  t[19] !== F ||
  t[20] !== j ||
  t[21] !== a
    ? ((L = {
        mutationFn: async () => {
          if (n == null) throw Error(`No merchant selected`);
          E.current = new AbortController();
          let e = E.current.signal;
          if (c == null && p !== `once`)
            return (
              await s.safePost(`/shopping/feeds/{feed_id}/schedule`, {
                parameters: { path: { feed_id: n } },
                requestBody: {
                  frequency: p,
                  feed_type: `snapshot`,
                  source_url: j,
                  headers: F,
                  enabled: !0,
                },
                signal: e,
              }),
              `scheduled`
            );
          let t = await s.safePost(`/shopping/feeds/{feed_id}/runs`, {
            parameters: { path: { feed_id: n } },
            requestBody: {
              source: c == null ? `hosted_url` : `file_upload`,
              feed_type: `snapshot`,
              file_name: c?.name,
              source_url: c == null ? j : void 0,
              headers: c == null ? F : void 0,
              require_supported_filename: c != null || !v,
            },
            signal: e,
          });
          if (c != null) {
            if (!t.upload_url) throw Error(`Missing feed upload URL`);
            let n = c.size >= 1073741824 ? 33554432 : 8388608;
            await new Ab(t.upload_url).uploadData(c, {
              blockSize: n,
              maxSingleShotSize: n,
              concurrency: 4,
              abortSignal: e,
              blobHTTPHeaders: c.type ? { blobContentType: c.type } : void 0,
            });
          }
          return (
            e.throwIfAborted(),
            await s.safePost(`/shopping/feeds/{feed_id}/runs/{run_id}/submit`, {
              parameters: {
                path: { feed_id: n, run_id: ot(t.run_id) },
                query: { feed_type: `snapshot` },
              },
              signal: e,
            }),
            await o.invalidateQueries({ queryKey: [`merchant-runs`, a, i, n] }),
            `submitted`
          );
        },
        gcTime: 0,
      }),
      (t[13] = i),
      (t[14] = v),
      (t[15] = n),
      (t[16] = c),
      (t[17] = p),
      (t[18] = o),
      (t[19] = F),
      (t[20] = j),
      (t[21] = a),
      (t[22] = L))
    : (L = t[22]);
  let R = w(L),
    z = R.isPending || I.isPending,
    re;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((re = (0, Q.jsx)(b, {
        id: `merchantSettings.submitTitle`,
        defaultMessage: `Manual upload`,
        description: `Section for manually submitting a feed`,
      })),
      (t[23] = re))
    : (re = t[23]);
  let B;
  t[24] !== R || t[25] !== I
    ? ((B = () => {
        (I.reset(), R.reset());
      }),
      (t[24] = R),
      (t[25] = I),
      (t[26] = B))
    : (B = t[26]);
  let ie;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ie = (0, Q.jsx)(b, {
        id: `merchantSettings.file`,
        defaultMessage: `Upload a file`,
        description: `Compressed CSV or JSONL product feed file input`,
      })),
      (t[27] = ie))
    : (ie = t[27]);
  let ae;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = (0, Q.jsxs)(`span`, {
        className: `flex flex-col gap-1`,
        children: [
          ie,
          (0, Q.jsx)(`span`, {
            className: `text-xs font-normal text-secondary`,
            children: (0, Q.jsx)(b, {
              id: `merchantSettings.fileHelp`,
              defaultMessage: `Upload a compressed feed file from your device.`,
              description: `File upload instructions`,
            }),
          }),
        ],
      })),
      (t[28] = ae))
    : (ae = t[28]);
  let oe;
  t[29] === r
    ? (oe = t[30])
    : ((oe = r.formatMessage({
        id: `merchantSettings.file`,
        defaultMessage: `Upload a file`,
        description: `Compressed CSV or JSONL product feed file input`,
      })),
      (t[29] = r),
      (t[30] = oe));
  let se;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((se = (e) => {
        let t = e.target.files?.[0] ?? null,
          n =
            t != null &&
            (!/\.(csv|jsonl)\.gz$/i.test(t.name) || t.size > 8589934592);
        (C(n), l(n ? null : t), n ? (e.target.value = ``) : t != null && d(``));
      }),
      (t[31] = se))
    : (se = t[31]);
  let ce;
  t[32] === oe
    ? (ce = t[33])
    : ((ce = (0, Q.jsxs)(`label`, {
        className: `flex flex-col gap-6 text-sm font-semibold`,
        children: [
          ae,
          (0, Q.jsx)(`input`, {
            ref: T,
            className: `w-full rounded-md border border-subtle bg-surface-card px-3 py-2 text-sm font-normal file:me-4 file:rounded-md file:border-0 file:bg-secondary-soft file:px-3 file:py-2 file:text-sm file:font-medium file:text-default`,
            name: `feed-file`,
            "aria-label": oe,
            type: `file`,
            accept: `.csv.gz,.jsonl.gz`,
            onChange: se,
          }),
        ],
      })),
      (t[32] = oe),
      (t[33] = ce));
  let le;
  t[34] === S
    ? (le = t[35])
    : ((le =
        S &&
        (0, Q.jsx)(`p`, {
          role: `alert`,
          children: (0, Q.jsx)(b, {
            id: `merchantSettings.fileError`,
            defaultMessage: `Choose a supported compressed feed file no larger than 8 GB`,
            description: `Invalid file format or size`,
          }),
        })),
      (t[34] = S),
      (t[35] = le));
  let ue;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = (0, Q.jsx)(b, {
        id: `merchantSettings.url`,
        defaultMessage: `Provide a hosted URL`,
        description: `HTTPS URL from which to fetch the merchant feed`,
      })),
      (t[36] = ue))
    : (ue = t[36]);
  let de;
  t[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((de = (0, Q.jsxs)(`span`, {
        className: `flex flex-col gap-1`,
        children: [
          ue,
          (0, Q.jsx)(`span`, {
            className: `text-xs font-normal text-secondary`,
            children: (0, Q.jsx)(b, {
              id: `merchantSettings.urlHelp`,
              defaultMessage: `Use this if your feed is already hosted online.`,
              description: `Hosted URL instructions`,
            }),
          }),
        ],
      })),
      (t[37] = de))
    : (de = t[37]);
  let fe;
  t[38] === r
    ? (fe = t[39])
    : ((fe = r.formatMessage({
        id: `merchantSettings.hostedUrlLabel`,
        defaultMessage: `Hosted URL`,
        description: `Hosted feed URL input label`,
      })),
      (t[38] = r),
      (t[39] = fe));
  let pe;
  t[40] === r
    ? (pe = t[41])
    : ((pe = r.formatMessage({
        id: `merchantSettings.urlPlaceholder`,
        defaultMessage: `https://example.com/catalog.jsonl.gz`,
        description: `Example HTTPS product feed URL shown in the empty hosted URL input; preserve the HTTPS scheme and .jsonl.gz file extension`,
      })),
      (t[40] = r),
      (t[41] = pe));
  let me;
  t[42] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((me = (e) => {
        (d(e.target.value),
          l(null),
          T.current && (T.current.value = ``),
          C(!1));
      }),
      (t[42] = me))
    : (me = t[42]);
  let he;
  t[43] !== fe || t[44] !== pe || t[45] !== u
    ? ((he = (0, Q.jsxs)(`label`, {
        className: `mt-2 flex flex-col gap-6 border-t border-subtle pt-6 text-sm font-semibold`,
        children: [
          de,
          (0, Q.jsx)(Pe, {
            variant: `default`,
            name: `feed-url`,
            "aria-label": fe,
            placeholder: pe,
            type: `url`,
            value: u,
            onChange: me,
          }),
        ],
      })),
      (t[43] = fe),
      (t[44] = pe),
      (t[45] = u),
      (t[46] = he))
    : (he = t[46]);
  let ge;
  t[47] !== j || t[48] !== M
    ? ((ge =
        j &&
        !M &&
        (0, Q.jsx)(`p`, {
          role: `alert`,
          children: (0, Q.jsx)(b, {
            id: `merchantSettings.https`,
            defaultMessage: `Hosted URL must use HTTPS`,
            description: `Rejects an invalid or non-HTTPS hosted feed URL`,
          }),
        })),
      (t[47] = j),
      (t[48] = M),
      (t[49] = ge))
    : (ge = t[49]);
  let _e;
  t[50] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_e = (0, Q.jsx)(`h4`, {
        className: `text-xs font-semibold uppercase`,
        children: (0, Q.jsx)(b, {
          id: `merchantSettings.frequency`,
          defaultMessage: `Run frequency`,
          description: `Frequency for fetching a hosted product feed`,
        }),
      })),
      (t[50] = _e))
    : (_e = t[50]);
  let ve;
  t[51] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ve = (0, Q.jsx)(`p`, {
        className: `text-xs text-secondary`,
        children: (0, Q.jsx)(b, {
          id: `merchantSettings.frequencyHelp`,
          defaultMessage: `Choose whether this hosted URL should run once or on a recurring schedule.`,
          description: `Hosted URL scheduling instructions`,
        }),
      })),
      (t[51] = ve))
    : (ve = t[51]);
  let ye;
  t[52] === r
    ? (ye = t[53])
    : ((ye = r.formatMessage({
        id: `merchantSettings.frequency`,
        defaultMessage: `Run frequency`,
        description: `Frequency for fetching a hosted product feed`,
      })),
      (t[52] = r),
      (t[53] = ye));
  let be;
  t[54] === R
    ? (be = t[55])
    : ((be = (e) => {
        (m(e), R.reset());
      }),
      (t[54] = R),
      (t[55] = be));
  let xe = z || c != null,
    Se;
  t[56] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Se = (0, Q.jsx)(b, {
        id: `merchantSettings.once`,
        defaultMessage: `Once`,
        description: `Submit the hosted feed immediately once`,
      })),
      (t[56] = Se))
    : (Se = t[56]);
  let Ce;
  t[57] === xe
    ? (Ce = t[58])
    : ((Ce = { id: `once`, disabled: xe, label: Se }),
      (t[57] = xe),
      (t[58] = Ce));
  let we = z || c != null,
    Te;
  t[59] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Te = (0, Q.jsx)(b, {
        id: `merchantSettings.hourly`,
        defaultMessage: `Hourly`,
        description: `Schedule an hourly hosted feed fetch`,
      })),
      (t[59] = Te))
    : (Te = t[59]);
  let Ee;
  t[60] === we
    ? (Ee = t[61])
    : ((Ee = { id: `hourly`, disabled: we, label: Te }),
      (t[60] = we),
      (t[61] = Ee));
  let De = z || c != null,
    Oe;
  t[62] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Oe = (0, Q.jsx)(b, {
        id: `merchantSettings.daily`,
        defaultMessage: `Daily`,
        description: `Schedule a daily hosted feed fetch`,
      })),
      (t[62] = Oe))
    : (Oe = t[62]);
  let ke;
  t[63] === De
    ? (ke = t[64])
    : ((ke = { id: `daily`, disabled: De, label: Oe }),
      (t[63] = De),
      (t[64] = ke));
  let Ae;
  t[65] !== Ce || t[66] !== Ee || t[67] !== ke
    ? ((Ae = [Ce, Ee, ke]),
      (t[65] = Ce),
      (t[66] = Ee),
      (t[67] = ke),
      (t[68] = Ae))
    : (Ae = t[68]);
  let je;
  t[69] !== p || t[70] !== ye || t[71] !== be || t[72] !== Ae
    ? ((je = (0, Q.jsxs)(`div`, {
        className: `flex flex-col gap-2`,
        children: [
          _e,
          ve,
          (0, Q.jsx)(Fe, {
            className: `gap-2`,
            size: `actionSm`,
            selectedColor: `segmentedSelected`,
            unselectedColor: `outlineCard`,
            ariaLabel: ye,
            selectedId: p,
            onSelect: be,
            options: Ae,
          }),
        ],
      })),
      (t[69] = p),
      (t[70] = ye),
      (t[71] = be),
      (t[72] = Ae),
      (t[73] = je))
    : (je = t[73]);
  let Me;
  t[74] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Me = (0, Q.jsx)(`h4`, {
        className: `text-xs font-semibold uppercase`,
        children: (0, Q.jsx)(b, {
          id: `merchantSettings.headersTitle`,
          defaultMessage: `Headers`,
          description: `Optional hosted URL request headers section`,
        }),
      })),
      (t[74] = Me))
    : (Me = t[74]);
  let Ne;
  t[75] === g
    ? (Ne = t[76])
    : ((Ne = () => _([...g, { id: crypto.randomUUID(), name: ``, value: `` }])),
      (t[75] = g),
      (t[76] = Ne));
  let Ie;
  t[77] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ie = (0, Q.jsx)(b, {
        id: `merchantSettings.addHeader`,
        defaultMessage: `Add header`,
        description: `Adds an optional HTTP header for fetching a hosted feed`,
      })),
      (t[77] = Ie))
    : (Ie = t[77]);
  let Le;
  t[78] === Ne
    ? (Le = t[79])
    : ((Le = (0, Q.jsxs)(`div`, {
        className: `flex items-center justify-between gap-2`,
        children: [
          Me,
          (0, Q.jsx)(y, {
            color: `outlineCard`,
            size: `actionSm`,
            onClick: Ne,
            children: Ie,
          }),
        ],
      })),
      (t[78] = Ne),
      (t[79] = Le));
  let Re;
  t[80] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Re = (0, Q.jsx)(`p`, {
        className: `text-xs text-secondary`,
        children: (0, Q.jsx)(b, {
          id: `merchantSettings.headersHelp`,
          defaultMessage: `Optional headers included when fetching your hosted feed.`,
          description: `Hosted URL header instructions`,
        }),
      })),
      (t[80] = Re))
    : (Re = t[80]);
  let ze;
  t[81] !== g || t[82] !== R || t[83] !== I
    ? ((ze = g.map((e) =>
        (0, Q.jsxs)(
          `div`,
          {
            className: `flex items-end gap-2`,
            children: [
              (0, Q.jsxs)(`label`, {
                children: [
                  (0, Q.jsx)(b, {
                    id: `merchantSettings.header`,
                    defaultMessage: `Header`,
                    description: `HTTP header name for fetching a hosted feed`,
                  }),
                  (0, Q.jsx)(Pe, {
                    variant: `default`,
                    name: `header-${e.id}`,
                    value: e.name,
                    onChange: (t) =>
                      _(
                        g.map((n) =>
                          n.id === e.id ? { ...n, name: t.target.value } : n,
                        ),
                      ),
                  }),
                ],
              }),
              (0, Q.jsxs)(`label`, {
                children: [
                  (0, Q.jsx)(b, {
                    id: `merchantSettings.headerValue`,
                    defaultMessage: `Value`,
                    description: `HTTP header value, potentially a secret, for fetching a hosted feed`,
                  }),
                  (0, Q.jsx)(Pe, {
                    variant: `default`,
                    name: `value-${e.id}`,
                    type: `password`,
                    value: e.value,
                    onChange: (t) =>
                      _(
                        g.map((n) =>
                          n.id === e.id ? { ...n, value: t.target.value } : n,
                        ),
                      ),
                  }),
                ],
              }),
              (0, Q.jsx)(y, {
                color: `outlineCard`,
                size: `actionSm`,
                onClick: () => {
                  (_(g.filter((t) => t.id !== e.id)), I.reset(), R.reset());
                },
                children: (0, Q.jsx)(b, {
                  id: `merchantSettings.remove`,
                  defaultMessage: `Remove`,
                  description: `Removes a hosted feed HTTP header`,
                }),
              }),
            ],
          },
          e.id,
        ),
      )),
      (t[81] = g),
      (t[82] = R),
      (t[83] = I),
      (t[84] = ze))
    : (ze = t[84]);
  let Be;
  t[85] !== Le || t[86] !== ze
    ? ((Be = (0, Q.jsxs)(`div`, {
        className: `flex flex-col gap-2`,
        children: [Le, Re, ze],
      })),
      (t[85] = Le),
      (t[86] = ze),
      (t[87] = Be))
    : (Be = t[87]);
  let Ve;
  t[88] !== v || t[89] !== z || t[90] !== p
    ? ((Ve =
        p === `once` &&
        (0, Q.jsxs)(`div`, {
          className: `flex flex-col gap-1`,
          children: [
            (0, Q.jsxs)(`div`, {
              className: `relative flex items-center gap-2 text-sm`,
              children: [
                (0, Q.jsx)(O, {
                  id: `allow-without-filename`,
                  checked: v,
                  onCheckedChange: x,
                  disabled: z,
                }),
                (0, Q.jsx)(`label`, {
                  htmlFor: `allow-without-filename`,
                  children: (0, Q.jsx)(b, {
                    id: `merchantSettings.allowFilename`,
                    defaultMessage: `Allow URL without supported filename`,
                    description: `Allows hosted URLs whose path does not end in a supported compressed feed extension`,
                  }),
                }),
              ],
            }),
            (0, Q.jsx)(`p`, {
              className: `text-xs text-secondary`,
              children: (0, Q.jsx)(b, {
                id: `merchantSettings.allowFilenameHelp`,
                defaultMessage: `Only applies to one-time runs and allows URLs without a supported file extension.`,
                description: `Explains when to allow a URL without a supported filename`,
              }),
            }),
          ],
        })),
      (t[88] = v),
      (t[89] = z),
      (t[90] = p),
      (t[91] = Ve))
    : (Ve = t[91]);
  let He;
  t[92] !== je || t[93] !== Be || t[94] !== Ve
    ? ((He = (0, Q.jsxs)(`div`, {
        className: `flex flex-col gap-3`,
        children: [je, Be, Ve],
      })),
      (t[92] = je),
      (t[93] = Be),
      (t[94] = Ve),
      (t[95] = He))
    : (He = t[95]);
  let Ue;
  t[96] !== z ||
  t[97] !== ce ||
  t[98] !== le ||
  t[99] !== he ||
  t[100] !== ge ||
  t[101] !== He ||
  t[102] !== B
    ? ((Ue = (0, Q.jsxs)(`fieldset`, {
        disabled: z,
        className: `flex flex-col gap-4`,
        onChange: B,
        children: [ce, le, he, ge, He],
      })),
      (t[96] = z),
      (t[97] = ce),
      (t[98] = le),
      (t[99] = he),
      (t[100] = ge),
      (t[101] = He),
      (t[102] = B),
      (t[103] = Ue))
    : (Ue = t[103]);
  let We;
  t[104] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((We = (0, Q.jsx)(`h3`, {
        id: `merchant-feed-actions`,
        className: `sr-only`,
        children: (0, Q.jsx)(b, {
          id: `merchantSettings.actions`,
          defaultMessage: `Feed actions`,
          description: `Feed submission and validation actions heading`,
        }),
      })),
      (t[104] = We))
    : (We = t[104]);
  let Ge = n == null || !N || z,
    Ke;
  t[105] === R
    ? (Ke = t[106])
    : ((Ke = () => R.mutate()), (t[105] = R), (t[106] = Ke));
  let Je;
  t[107] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Je = (0, Q.jsx)(b, {
        id: `merchantSettings.submit`,
        defaultMessage: `Submit feed`,
        description: `Uploads and submits a feed or creates its hosted URL schedule`,
      })),
      (t[107] = Je))
    : (Je = t[107]);
  let Ye;
  t[108] !== R.isPending || t[109] !== Ge || t[110] !== Ke
    ? ((Ye = (0, Q.jsx)(qe, {
        size: `dialog`,
        loading: R.isPending,
        disabled: Ge,
        onClick: Ke,
        children: Je,
      })),
      (t[108] = R.isPending),
      (t[109] = Ge),
      (t[110] = Ke),
      (t[111] = Ye))
    : (Ye = t[111]);
  let Xe = n == null || !N || z,
    Ze;
  t[112] === I
    ? (Ze = t[113])
    : ((Ze = () => I.mutate()), (t[112] = I), (t[113] = Ze));
  let Qe;
  t[114] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Qe = (0, Q.jsx)(b, {
        id: `merchantSettings.validate`,
        defaultMessage: `Validate`,
        description: `Samples and validates the selected feed without submitting it`,
      })),
      (t[114] = Qe))
    : (Qe = t[114]);
  let $e;
  t[115] !== Xe || t[116] !== Ze || t[117] !== I.isPending
    ? (($e = (0, Q.jsx)(y, {
        color: `outlineCard`,
        size: `dialog`,
        loading: I.isPending,
        disabled: Xe,
        onClick: Ze,
        children: Qe,
      })),
      (t[115] = Xe),
      (t[116] = Ze),
      (t[117] = I.isPending),
      (t[118] = $e))
    : ($e = t[118]);
  let et;
  t[119] === z
    ? (et = t[120])
    : ((et =
        z &&
        (0, Q.jsx)(y, {
          color: `outlineCard`,
          size: `actionSm`,
          onClick: () => E.current?.abort(),
          children: (0, Q.jsx)(b, {
            id: `merchantSettings.cancel`,
            defaultMessage: `Cancel`,
            description: `Cancels the in-flight feed submission request`,
          }),
        })),
      (t[119] = z),
      (t[120] = et));
  let tt;
  t[121] !== Ye || t[122] !== $e || t[123] !== et
    ? ((tt = (0, Q.jsxs)(`div`, {
        className: `flex flex-wrap gap-3`,
        role: `group`,
        "aria-labelledby": `merchant-feed-actions`,
        children: [Ye, $e, et],
      })),
      (t[121] = Ye),
      (t[122] = $e),
      (t[123] = et),
      (t[124] = tt))
    : (tt = t[124]);
  let nt;
  t[125] !== R.data || t[126] !== R.isSuccess
    ? ((nt =
        R.isSuccess &&
        (0, Q.jsx)(`p`, {
          role: `status`,
          children:
            R.data === `scheduled`
              ? (0, Q.jsx)(b, {
                  id: `merchantSettings.scheduled`,
                  defaultMessage: `Feed schedule saved`,
                  description: `Hosted feed schedule was saved successfully`,
                })
              : (0, Q.jsx)(b, {
                  id: `merchantSettings.submitted`,
                  defaultMessage: `Submission received. Processing will begin shortly.`,
                  description: `Feed was submitted successfully; ingestion is asynchronous`,
                }),
        })),
      (t[125] = R.data),
      (t[126] = R.isSuccess),
      (t[127] = nt))
    : (nt = t[127]);
  let rt;
  t[128] !== R.isError || t[129] !== I.isError
    ? ((rt =
        (R.isError || I.isError) &&
        (0, Q.jsx)(`p`, {
          role: `alert`,
          children: (0, Q.jsx)(b, {
            id: `merchantSettings.submissionError`,
            defaultMessage: `The feed request did not complete. Check your input and try again.`,
            description: `Validation, upload, submission or schedule request failed or was canceled`,
          }),
        })),
      (t[128] = R.isError),
      (t[129] = I.isError),
      (t[130] = rt))
    : (rt = t[130]);
  let it;
  t[131] === I.data
    ? (it = t[132])
    : ((it =
        I.data &&
        (0, Q.jsxs)(`section`, {
          className: `flex flex-col gap-3`,
          children: [
            (0, Q.jsx)(`h4`, {
              children: (0, Q.jsx)(b, {
                id: `merchantSettings.validation`,
                defaultMessage: `Validation results`,
                description: `Results of validating a feed sample`,
              }),
            }),
            (0, Q.jsx)(`p`, {
              children: (0, Q.jsx)(b, {
                id: `merchantSettings.validationSummary`,
                defaultMessage: `Sampled {sampled} rows: {valid} valid, {invalid} invalid`,
                description: `Sample validation counts, not totals for the entire feed`,
                values: {
                  sampled: I.data.sampled_count,
                  valid: I.data.valid_count,
                  invalid: I.data.invalid_count,
                },
              }),
            }),
            (0, Q.jsx)(`ul`, {
              children: Object.entries(I.data.error_counts).map(uE),
            }),
            (0, Q.jsx)(`ul`, {
              className: `flex flex-col gap-3`,
              children: I.data.error_samples.map(lE),
            }),
          ],
        })),
      (t[131] = I.data),
      (t[132] = it));
  let V;
  return (
    t[133] !== Ue ||
    t[134] !== tt ||
    t[135] !== nt ||
    t[136] !== rt ||
    t[137] !== it
      ? ((V = (0, Q.jsxs)(Et, {
          title: re,
          children: [Ue, We, tt, nt, rt, it],
        })),
        (t[133] = Ue),
        (t[134] = tt),
        (t[135] = nt),
        (t[136] = rt),
        (t[137] = it),
        (t[138] = V))
      : (V = t[138]),
    V
  );
}
function lE(e, t) {
  return (0, Q.jsxs)(
    `li`,
    {
      children: [
        (0, Q.jsx)(`p`, {
          children: (0, Q.jsx)(b, {
            id: `merchantSettings.row`,
            defaultMessage: `Row {row}: {message}`,
            description: `A validation error with its sample row index and backend explanation`,
            values: { row: e.row_index, message: e.message },
          }),
        }),
        e.details &&
          (0, Q.jsx)(`pre`, {
            className: `overflow-x-auto text-sm`,
            children: JSON.stringify(e.details, null, 2),
          }),
      ],
    },
    `${e.row_index}:${t}`,
  );
}
function uE(e) {
  let [t, n] = e;
  return (0, Q.jsx)(
    `li`,
    {
      children: (0, Q.jsx)(b, {
        id: `merchantSettings.errorCount`,
        defaultMessage: `{type}: {count}`,
        description: `Validation error category and number of sampled rows affected`,
        values: { type: t, count: n },
      }),
    },
    t,
  );
}
function dE(e) {
  return [e.name.trim(), e.value];
}
function fE(e) {
  return e.name.trim();
}
var pE, mE, Q;
function hE() {
  return (hE = e(() => {
    ((pE = me()),
      Mb(),
      P(),
      ae(),
      (mE = R()),
      x(),
      C(),
      m(),
      S(),
      xe(),
      we(),
      Ae(),
      Xe(),
      kt(),
      sE(),
      (Q = B()));
  }))();
}
function gE() {
  let e = (0, CE.c)(12),
    { accountId: t, userId: n } = f();
  if (F(r, `4201948282`)) {
    let r = `${n}:${t}`,
      i;
    return (
      e[0] !== t || e[1] !== r || e[2] !== n
        ? ((i = (0, $.jsx)(_E, { accountId: t, userId: n }, r)),
          (e[0] = t),
          (e[1] = r),
          (e[2] = n),
          (e[3] = i))
        : (i = e[3]),
      i
    );
  }
  let i = `${n}:${t}`,
    a;
  e[4] !== t || e[5] !== n
    ? ((a = (0, $.jsx)(_E, { accountId: t, userId: n })),
      (e[4] = t),
      (e[5] = n),
      (e[6] = a))
    : (a = e[6]);
  let o;
  return (
    e[7] !== t || e[8] !== i || e[9] !== a || e[10] !== n
      ? ((o = (0, $.jsx)(He, { accountId: t, userId: n, children: a }, i)),
        (e[7] = t),
        (e[8] = i),
        (e[9] = a),
        (e[10] = n),
        (e[11] = o))
      : (o = e[11]),
    o
  );
}
function _E(e) {
  let t = (0, CE.c)(102),
    { accountId: n, userId: r } = e,
    i = ee(),
    [a, o] = z(),
    [s, l] = (0, wE.useState)(``),
    [d, f] = (0, wE.useState)(`newest`),
    [p, m] = (0, wE.useState)(0),
    [h, g] = (0, wE.useState)(!1),
    _ = te(),
    v;
  t[0] !== n || t[1] !== r
    ? ((v = [`merchant-feeds`, r, n]), (t[0] = n), (t[1] = r), (t[2] = v))
    : (v = t[2]);
  let x = v,
    S;
  t[3] === x
    ? (S = t[4])
    : ((S = { queryKey: x, queryFn: yE, staleTime: 3e4 }),
      (t[3] = x),
      (t[4] = S));
  let { data: C, isPending: w, isError: T, error: E, refetch: D } = re(S),
    O;
  t[5] !== C?.feeds || t[6] !== a
    ? ((O = C?.feeds.find((e) => e.feed_id === a.get(`feed_id`))),
      (t[5] = C?.feeds),
      (t[6] = a),
      (t[7] = O))
    : (O = t[7]);
  let A = O,
    j,
    M,
    N,
    P,
    F,
    ne,
    L,
    R,
    B,
    ie,
    ae;
  if (
    t[8] !== C ||
    t[9] !== E ||
    t[10] !== i ||
    t[11] !== T ||
    t[12] !== w ||
    t[13] !== p ||
    t[14] !== D ||
    t[15] !== s ||
    t[16] !== A?.feed_id ||
    t[17] !== o ||
    t[18] !== d
  ) {
    let e = C?.feeds
        .filter((e) =>
          [e.merchant_name, e.merchant_slug, e.feed_id].some((e) =>
            e.toLowerCase().includes(s.trim().toLowerCase()),
          ),
        )
        .sort((e, t) =>
          d === `name` || d === `name-desc`
            ? e.merchant_name.localeCompare(t.merchant_name) *
              (d === `name` ? 1 : -1)
            : d === `id` || d === `id-desc`
              ? e.feed_id.localeCompare(t.feed_id) * (d === `id` ? 1 : -1)
              : (Date.parse(e.created_at) - Date.parse(t.created_at)) *
                (d === `oldest` ? 1 : -1),
        ),
      n = Math.max(1, Math.ceil((e?.length ?? 0) / 10)),
      r = Math.min(p, n - 1),
      a;
    (t[30] === o
      ? (a = t[31])
      : ((a = function (e) {
          o((t) => {
            let n = new URLSearchParams(t);
            return (e == null ? n.delete(`feed_id`) : n.set(`feed_id`, e), n);
          });
        }),
        (t[30] = o),
        (t[31] = a)),
      (M = a),
      (F = `h-full overflow-y-auto bg-surface px-6 py-8 text-default`),
      (ae = `mx-auto flex w-full max-w-5xl flex-col gap-5`));
    let c;
    (t[32] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((c = (0, $.jsx)(`h1`, {
          className: `text-2xl font-semibold select-none`,
          children: (0, $.jsx)(b, {
            id: `merchantSettings.title`,
            defaultMessage: `Product feed`,
            description: `Page title for merchant product feed settings`,
          }),
        })),
        (t[32] = c))
      : (c = t[32]),
      t[33] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((N = (0, $.jsxs)(`header`, {
            className: `flex flex-col gap-2`,
            children: [
              c,
              (0, $.jsx)(`p`, {
                className: `text-sm text-secondary`,
                children: (0, $.jsx)(b, {
                  id: `merchantSettings.subtitle`,
                  defaultMessage: `Submit a compressed product feed to keep your catalog up to date.`,
                  description: `Description of product feed settings`,
                }),
              }),
            ],
          })),
          (t[33] = N))
        : (N = t[33]));
    let h;
    (t[34] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((h = (0, $.jsx)(`span`, {
          className: `mt-0.5 shrink-0`,
          "aria-hidden": `true`,
          children: (0, $.jsx)(b, {
            id: `merchantSettings.infoIcon`,
            defaultMessage: `ℹ️`,
            description: `Decorative information icon beside the product feed format instructions`,
          }),
        })),
        (t[34] = h))
      : (h = t[34]),
      t[35] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((P = (0, $.jsxs)(`div`, {
            className: `flex items-start gap-3 rounded-lg border border-subtle bg-(--color-background-secondary-soft)/95 px-3 py-2 text-sm text-secondary dark:bg-(--color-background-secondary-soft)/40`,
            children: [
              h,
              (0, $.jsx)(`p`, {
                children: (0, $.jsx)(b, {
                  id: `merchantSettings.feedSpec`,
                  defaultMessage: `Accepted feed formats: .jsonl.gz or .csv.gz. For best results, shard files to ~500 MB or ~500K records each. See the feed spec at <spec>https://developers.openai.com/commerce/specs/file-upload/products</spec>.`,
                  description: `Supported compressed product feed formats, recommended shard size and specification link`,
                  values: { spec: vE },
                }),
              }),
            ],
          })),
          (t[35] = P))
        : (P = t[35]),
      (j = Et),
      t[36] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ne = (0, $.jsx)(b, {
            id: `merchantSettings.merchants`,
            defaultMessage: `Merchants`,
            description: `Merchant list section heading`,
          })),
          (L = (0, $.jsx)(b, {
            id: `merchantSettings.merchantsDescription`,
            defaultMessage: `Add a merchant, then select it to configure SFTP access and feed uploads below.`,
            description: `Instructions for choosing a merchant`,
          })),
          (t[36] = ne),
          (t[37] = L))
        : ((ne = t[36]), (L = t[37])),
      t[38] === w
        ? (R = t[39])
        : ((R =
            w &&
            (0, $.jsx)(`p`, {
              role: `status`,
              children: (0, $.jsx)(b, {
                id: `merchantSettings.loading`,
                defaultMessage: `Loading merchants…`,
                description: `Merchant list loading status`,
              }),
            })),
          (t[38] = w),
          (t[39] = R)),
      t[40] !== E || t[41] !== T || t[42] !== D
        ? ((B =
            T &&
            (0, $.jsxs)(`div`, {
              className: `flex flex-col items-start gap-3 text-sm text-danger`,
              role: `alert`,
              children: [
                E instanceof ue && E.status === 403
                  ? (0, $.jsx)(b, {
                      id: `merchantSettings.workspaceAccessError`,
                      defaultMessage: `Merchant settings are unavailable in this workspace. Switch to an eligible workspace using your profile menu, then try again.`,
                      description: `Shown when the merchant list API denies workspace access; directs the user to the existing workspace switcher without changing eligibility`,
                    })
                  : (0, $.jsx)(b, {
                      id: `merchantSettings.loadError`,
                      defaultMessage: `Couldn’t load merchants`,
                      description: `Error loading the merchant list`,
                    }),
                (0, $.jsx)(y, {
                  color: `outlineCard`,
                  size: `actionSm`,
                  onClick: () => void D(),
                  children: (0, $.jsx)(b, {
                    id: `merchantSettings.retry`,
                    defaultMessage: `Try again`,
                    description: `Retries a failed merchant request`,
                  }),
                }),
              ],
            })),
          (t[40] = E),
          (t[41] = T),
          (t[42] = D),
          (t[43] = B))
        : (B = t[43]),
      (ie =
        !w &&
        !T &&
        (0, $.jsxs)($.Fragment, {
          children: [
            (0, $.jsxs)(`div`, {
              className: `flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between`,
              children: [
                (0, $.jsxs)(`div`, {
                  className: `min-w-0 flex-1`,
                  children: [
                    (0, $.jsx)(`h3`, {
                      className: `text-sm font-medium`,
                      children: (0, $.jsx)(b, {
                        id: `merchantSettings.saved`,
                        defaultMessage: `Saved merchants`,
                        description: `Saved merchant list heading`,
                      }),
                    }),
                    e != null &&
                      e.length > 0 &&
                      (0, $.jsx)(`p`, {
                        className: `mt-1 text-xs text-secondary`,
                        children: (0, $.jsx)(b, {
                          id: `merchantSettings.resultRange`,
                          defaultMessage: `Showing {first}-{last} of {count, plural, one {# merchant} other {# merchants}}`,
                          description: `Visible range of filtered merchants`,
                          values: {
                            first: r * 10 + 1,
                            last: Math.min((r + 1) * 10, e.length),
                            count: e.length,
                          },
                        }),
                      }),
                  ],
                }),
                C != null &&
                  C.feeds.length > 0 &&
                  (0, $.jsxs)(`div`, {
                    className: `grid min-w-0 gap-2 sm:w-2/3 sm:grid-cols-[minmax(0,1fr)_12rem]`,
                    children: [
                      (0, $.jsxs)(`label`, {
                        className: `flex min-w-0 flex-col gap-1`,
                        children: [
                          (0, $.jsx)(`span`, {
                            className: `text-xs font-medium`,
                            children: (0, $.jsx)(b, {
                              id: `merchantSettings.searchLabel`,
                              defaultMessage: `Search merchants`,
                              description: `Merchant search label`,
                            }),
                          }),
                          (0, $.jsx)(Pe, {
                            variant: `default`,
                            leadingControl: (0, $.jsx)(u, {
                              className: `text-tertiary`,
                            }),
                            type: `search`,
                            name: `merchant-search`,
                            value: s,
                            onChange: (e) => {
                              (l(e.target.value), m(0));
                            },
                            placeholder: i.formatMessage({
                              id: `merchantSettings.search`,
                              defaultMessage: `Search by merchant or feed ID`,
                              description: `Search field for saved merchants`,
                            }),
                          }),
                        ],
                      }),
                      (0, $.jsxs)(`div`, {
                        className: `flex flex-col gap-1`,
                        children: [
                          (0, $.jsx)(`span`, {
                            className: `text-xs font-medium`,
                            children: (0, $.jsx)(b, {
                              id: `merchantSettings.sort`,
                              defaultMessage: `Sort`,
                              description: `Sort order for saved merchants`,
                            }),
                          }),
                          (0, $.jsx)(Ze, {
                            label: i.formatMessage({
                              id: `merchantSettings.sort`,
                              defaultMessage: `Sort`,
                              description: `Sort order for saved merchants`,
                            }),
                            value: d,
                            onChange: (e) => {
                              (f(e), m(0));
                            },
                            options: [
                              {
                                value: `newest`,
                                label: (0, $.jsx)(b, {
                                  id: `merchantSettings.newest`,
                                  defaultMessage: `Newest created`,
                                  description: `Sort newest merchants first`,
                                }),
                              },
                              {
                                value: `oldest`,
                                label: (0, $.jsx)(b, {
                                  id: `merchantSettings.oldest`,
                                  defaultMessage: `Oldest created`,
                                  description: `Sort oldest merchants first`,
                                }),
                              },
                              {
                                value: `name`,
                                label: (0, $.jsx)(b, {
                                  id: `merchantSettings.nameAsc`,
                                  defaultMessage: `Merchant A–Z`,
                                  description: `Sort merchants by name ascending`,
                                }),
                              },
                              {
                                value: `name-desc`,
                                label: (0, $.jsx)(b, {
                                  id: `merchantSettings.nameDesc`,
                                  defaultMessage: `Merchant Z–A`,
                                  description: `Sort merchants by name descending`,
                                }),
                              },
                              {
                                value: `id`,
                                label: (0, $.jsx)(b, {
                                  id: `merchantSettings.idAsc`,
                                  defaultMessage: `Feed ID A–Z`,
                                  description: `Sort feed IDs ascending`,
                                }),
                              },
                              {
                                value: `id-desc`,
                                label: (0, $.jsx)(b, {
                                  id: `merchantSettings.idDesc`,
                                  defaultMessage: `Feed ID Z–A`,
                                  description: `Sort feed IDs descending`,
                                }),
                              },
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
              ],
            }),
            e?.length === 0 &&
              (0, $.jsxs)(`div`, {
                className: `flex flex-col gap-1 rounded-md border border-subtle bg-(--color-background-secondary-soft)/40 px-3 py-3 text-sm`,
                children: [
                  (0, $.jsx)(`p`, {
                    className: `font-medium`,
                    children:
                      C?.feeds.length === 0
                        ? (0, $.jsx)(b, {
                            id: `merchantSettings.noMerchants`,
                            defaultMessage: `No merchants yet`,
                            description: `Empty merchant list heading`,
                          })
                        : (0, $.jsx)(b, {
                            id: `merchantSettings.noSearchResults`,
                            defaultMessage: `No merchants match your search`,
                            description: `No saved merchants match the search`,
                          }),
                  }),
                  (0, $.jsx)(`p`, {
                    className: `text-xs text-secondary`,
                    children:
                      C?.feeds.length === 0
                        ? (0, $.jsx)(b, {
                            id: `merchantSettings.noMerchantsHelp`,
                            defaultMessage: `Add your first merchant. We’ll create its feed ID and provision SFTP on save.`,
                            description: `Explains how to create the first merchant`,
                          })
                        : (0, $.jsx)(b, {
                            id: `merchantSettings.noSearchResultsHelp`,
                            defaultMessage: `Try a merchant name or feed ID`,
                            description: `Suggestion when merchant search returns no results`,
                          }),
                  }),
                ],
              }),
            e != null &&
              e.length > 0 &&
              (0, $.jsxs)(`div`, {
                className: `overflow-hidden rounded-lg border border-subtle`,
                children: [
                  (0, $.jsxs)(`div`, {
                    className: `hidden grid-cols-[minmax(0,1.1fr)_minmax(0,1.3fr)_10rem_auto] gap-3 bg-(--color-background-secondary-soft)/40 px-3 py-2 text-xs font-medium text-secondary sm:grid`,
                    children: [
                      (0, $.jsx)(`span`, {
                        children: (0, $.jsx)(b, {
                          id: `merchantSettings.merchantColumn`,
                          defaultMessage: `Merchant`,
                          description: `Merchant table name column`,
                        }),
                      }),
                      (0, $.jsx)(`span`, {
                        children: (0, $.jsx)(b, {
                          id: `merchantSettings.feedColumn`,
                          defaultMessage: `Feed ID`,
                          description: `Merchant table feed identifier column`,
                        }),
                      }),
                      (0, $.jsx)(`span`, {
                        children: (0, $.jsx)(b, {
                          id: `merchantSettings.createdColumn`,
                          defaultMessage: `Created`,
                          description: `Merchant table creation date column`,
                        }),
                      }),
                      (0, $.jsx)(`span`, {
                        className: `text-end`,
                        children: (0, $.jsx)(b, {
                          id: `merchantSettings.actionColumn`,
                          defaultMessage: `Action`,
                          description: `Merchant table action column`,
                        }),
                      }),
                    ],
                  }),
                  (0, $.jsx)(`ul`, {
                    className: `divide-y divide-border-subtle`,
                    children: e?.slice(r * 10, (r + 1) * 10).map((e) =>
                      (0, $.jsxs)(
                        `li`,
                        {
                          className: `grid gap-3 px-3 py-3 text-sm sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1.3fr)_10rem_auto] sm:items-center`,
                          children: [
                            (0, $.jsx)(`div`, {
                              className: `min-w-0`,
                              children: (0, $.jsx)(`p`, {
                                className: `truncate font-medium`,
                                children: e.merchant_name,
                              }),
                            }),
                            (0, $.jsx)(`p`, {
                              className: `font-mono text-xs break-all text-secondary`,
                              children: e.feed_id,
                            }),
                            (0, $.jsx)(`p`, {
                              className: `text-xs text-secondary`,
                              children: i.formatDate(e.created_at, {
                                dateStyle: `medium`,
                                timeStyle: `short`,
                              }),
                            }),
                            (0, $.jsx)(`div`, {
                              className: `flex sm:justify-end`,
                              children: (0, $.jsx)(y, {
                                size: `actionSm`,
                                color: `ghostActive`,
                                "aria-pressed": A?.feed_id === e.feed_id,
                                onClick: () =>
                                  M(
                                    A?.feed_id === e.feed_id ? null : e.feed_id,
                                  ),
                                children:
                                  A?.feed_id === e.feed_id
                                    ? (0, $.jsx)(b, {
                                        id: `merchantSettings.selected`,
                                        defaultMessage: `Selected`,
                                        description: `Selected merchant; click to clear selection`,
                                      })
                                    : (0, $.jsx)(b, {
                                        id: `merchantSettings.select`,
                                        defaultMessage: `Select`,
                                        description: `Selects a merchant to manage its feed`,
                                      }),
                              }),
                            }),
                          ],
                        },
                        e.feed_id,
                      ),
                    ),
                  }),
                ],
              }),
            n > 1 &&
              (0, $.jsxs)(`div`, {
                className: `flex flex-wrap items-center justify-end gap-3 text-xs`,
                children: [
                  (0, $.jsx)(y, {
                    color: `outlineCard`,
                    size: `actionSm`,
                    disabled: r === 0,
                    onClick: () => m(r - 1),
                    children: (0, $.jsx)(b, {
                      id: `merchantSettings.previous`,
                      defaultMessage: `Previous`,
                      description: `Previous merchant results page`,
                    }),
                  }),
                  (0, $.jsx)(b, {
                    id: `merchantSettings.page`,
                    defaultMessage: `Page {page} of {count}`,
                    description: `Merchant pagination status`,
                    values: { page: r + 1, count: n },
                  }),
                  (0, $.jsx)(y, {
                    color: `outlineCard`,
                    size: `actionSm`,
                    disabled: r + 1 >= n,
                    onClick: () => m(r + 1),
                    children: (0, $.jsx)(b, {
                      id: `merchantSettings.next`,
                      defaultMessage: `Next`,
                      description: `Next merchant results page`,
                    }),
                  }),
                ],
              }),
          ],
        })),
      (t[8] = C),
      (t[9] = E),
      (t[10] = i),
      (t[11] = T),
      (t[12] = w),
      (t[13] = p),
      (t[14] = D),
      (t[15] = s),
      (t[16] = A?.feed_id),
      (t[17] = o),
      (t[18] = d),
      (t[19] = j),
      (t[20] = M),
      (t[21] = N),
      (t[22] = P),
      (t[23] = F),
      (t[24] = ne),
      (t[25] = L),
      (t[26] = R),
      (t[27] = B),
      (t[28] = ie),
      (t[29] = ae));
  } else
    ((j = t[19]),
      (M = t[20]),
      (N = t[21]),
      (P = t[22]),
      (F = t[23]),
      (ne = t[24]),
      (L = t[25]),
      (R = t[26]),
      (B = t[27]),
      (ie = t[28]),
      (ae = t[29]));
  let oe;
  t[44] !== h || t[45] !== x || t[46] !== _ || t[47] !== M
    ? ((oe =
        h &&
        (0, $.jsx)(bE, {
          onClose: () => g(!1),
          onCreated: async (e) => {
            (_.setQueryData(x, (t) => ({ feeds: [...(t?.feeds ?? []), e] })),
              M(e.feed_id),
              g(!1),
              await _.invalidateQueries({ queryKey: x }));
          },
        })),
      (t[44] = h),
      (t[45] = x),
      (t[46] = _),
      (t[47] = M),
      (t[48] = oe))
    : (oe = t[48]);
  let se;
  t[49] === h
    ? (se = t[50])
    : ((se =
        !h &&
        (0, $.jsx)(`div`, {
          children: (0, $.jsx)(qe, {
            size: `dialog`,
            onClick: () => g(!0),
            children: (0, $.jsx)(b, {
              id: `merchantSettings.add`,
              defaultMessage: `Add merchant`,
              description: `Opens the merchant creation form`,
            }),
          }),
        })),
      (t[49] = h),
      (t[50] = se));
  let ce;
  t[51] !== j ||
  t[52] !== oe ||
  t[53] !== se ||
  t[54] !== ne ||
  t[55] !== L ||
  t[56] !== R ||
  t[57] !== B ||
  t[58] !== ie
    ? ((ce = (0, $.jsxs)(j, {
        title: ne,
        description: L,
        children: [R, B, ie, oe, se],
      })),
      (t[51] = j),
      (t[52] = oe),
      (t[53] = se),
      (t[54] = ne),
      (t[55] = L),
      (t[56] = R),
      (t[57] = B),
      (t[58] = ie),
      (t[59] = ce))
    : (ce = t[59]);
  let le;
  t[60] !== T || t[61] !== w || t[62] !== a || t[63] !== A
    ? ((le =
        !w &&
        !T &&
        a.has(`feed_id`) &&
        !A &&
        (0, $.jsx)(`p`, {
          role: `alert`,
          children: (0, $.jsx)(b, {
            id: `merchantSettings.unavailableMerchant`,
            defaultMessage: `This merchant is unavailable in the current workspace. Select a merchant from the list.`,
            description: `A bookmarked feed is not in the current workspace's merchant list`,
          }),
        })),
      (t[60] = T),
      (t[61] = w),
      (t[62] = a),
      (t[63] = A),
      (t[64] = le))
    : (le = t[64]);
  let de = A?.feed_id ?? `unselected`,
    fe = A?.feed_id ?? null,
    pe;
  t[65] === fe
    ? (pe = t[66])
    : ((pe = (0, $.jsx)(At, { feedId: fe })), (t[65] = fe), (t[66] = pe));
  let me = A?.feed_id ?? null,
    he;
  t[67] === me
    ? (he = t[68])
    : ((he = (0, $.jsx)(cE, { feedId: me })), (t[67] = me), (t[68] = he));
  let ge;
  t[69] !== de || t[70] !== pe || t[71] !== he
    ? ((ge = (0, $.jsxs)(
        `div`,
        {
          className: `grid gap-5 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start`,
          children: [pe, he],
        },
        de,
      )),
      (t[69] = de),
      (t[70] = pe),
      (t[71] = he),
      (t[72] = ge))
    : (ge = t[72]);
  let _e, ve;
  t[73] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_e = (0, $.jsx)(b, {
        id: `merchantSettings.activity`,
        defaultMessage: `Feed activity`,
        description: `Feed processing and issues section heading`,
      })),
      (ve = (0, $.jsx)(b, {
        id: `merchantSettings.activityDescription`,
        defaultMessage: `Track processing progress, review results, and resolve feed issues.`,
        description: `Description of feed activity`,
      })),
      (t[73] = _e),
      (t[74] = ve))
    : ((_e = t[73]), (ve = t[74]));
  let ye;
  t[75] === i
    ? (ye = t[76])
    : ((ye = i.formatMessage({
        id: `merchantSettings.activityNavigation`,
        defaultMessage: `Feed activity`,
        description: `Feed activity navigation`,
      })),
      (t[75] = i),
      (t[76] = ye));
  let xe;
  t[77] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((xe = (0, $.jsx)(c, {
        className: `cursor-interaction border-b-2 border-transparent px-1 py-2 text-sm font-medium text-default hover:bg-primary-ghost-hover focus-visible:outline-2 focus-visible:outline-ring data-[state=active]:border-text`,
        value: `runs`,
        children: (0, $.jsx)(b, {
          id: `merchantSettings.recentRuns`,
          defaultMessage: `Recent runs`,
          description: `Tab for recent feed runs`,
        }),
      })),
      (t[77] = xe))
    : (xe = t[77]);
  let Se;
  t[78] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Se = (0, $.jsx)(c, {
        className: `cursor-interaction border-b-2 border-transparent px-1 py-2 text-sm font-medium text-default hover:bg-primary-ghost-hover focus-visible:outline-2 focus-visible:outline-ring data-[state=active]:border-text`,
        value: `issues`,
        children: (0, $.jsx)(b, {
          id: `merchantSettings.issuesTab`,
          defaultMessage: `Issues`,
          description: `Tab for feed issues`,
        }),
      })),
      (t[78] = Se))
    : (Se = t[78]);
  let Ce;
  t[79] === ye
    ? (Ce = t[80])
    : ((Ce = (0, $.jsxs)(be, {
        className: `flex gap-4 border-b border-subtle`,
        "aria-label": ye,
        children: [xe, Se],
      })),
      (t[79] = ye),
      (t[80] = Ce));
  let we = A?.feed_id ?? `unselected`,
    Te = A?.feed_id ?? null,
    Ee;
  t[81] !== we || t[82] !== Te
    ? ((Ee = (0, $.jsx)(I, {
        className: `pt-4`,
        value: `runs`,
        children: (0, $.jsx)(ct, { feedId: Te }, we),
      })),
      (t[81] = we),
      (t[82] = Te),
      (t[83] = Ee))
    : (Ee = t[83]);
  let De = A?.feed_id ?? `unselected`,
    Oe = A?.feed_id ?? null,
    ke;
  t[84] !== De || t[85] !== Oe
    ? ((ke = (0, $.jsx)(I, {
        className: `pt-4`,
        value: `issues`,
        children: (0, $.jsx)(tt, { feedId: Oe }, De),
      })),
      (t[84] = De),
      (t[85] = Oe),
      (t[86] = ke))
    : (ke = t[86]);
  let Ae;
  t[87] !== Ce || t[88] !== Ee || t[89] !== ke
    ? ((Ae = (0, $.jsx)(Et, {
        activity: !0,
        title: _e,
        description: ve,
        children: (0, $.jsxs)(k, {
          defaultValue: `runs`,
          children: [Ce, Ee, ke],
        }),
      })),
      (t[87] = Ce),
      (t[88] = Ee),
      (t[89] = ke),
      (t[90] = Ae))
    : (Ae = t[90]);
  let je;
  t[91] !== N ||
  t[92] !== P ||
  t[93] !== ce ||
  t[94] !== le ||
  t[95] !== ge ||
  t[96] !== Ae ||
  t[97] !== ae
    ? ((je = (0, $.jsxs)(`div`, {
        className: ae,
        children: [N, P, ce, le, ge, Ae],
      })),
      (t[91] = N),
      (t[92] = P),
      (t[93] = ce),
      (t[94] = le),
      (t[95] = ge),
      (t[96] = Ae),
      (t[97] = ae),
      (t[98] = je))
    : (je = t[98]);
  let Me;
  return (
    t[99] !== F || t[100] !== je
      ? ((Me = (0, $.jsx)(`div`, { className: F, children: je })),
        (t[99] = F),
        (t[100] = je),
        (t[101] = Me))
      : (Me = t[101]),
    Me
  );
}
function vE(e) {
  return (0, $.jsx)(
    De,
    {
      className: `font-medium underline-offset-2`,
      href: `https://developers.openai.com/commerce/specs/file-upload/products`,
      initiator: `open_in_browser_bridge`,
      underline: `always`,
      children: e,
    },
    `spec`,
  );
}
function yE(e) {
  let { signal: t } = e;
  return s.safeGet(`/shopping/feeds`, {
    signal: t,
    expectedErrorStatuses: [403],
  });
}
function bE(e) {
  let t = (0, CE.c)(105),
    { onCreated: n, onClose: r } = e,
    i = ee(),
    [a, o] = (0, wE.useState)(``),
    [c, l] = (0, wE.useState)(!1),
    [u, d] = (0, wE.useState)(``),
    [f, p] = (0, wE.useState)(`us`),
    [m, h] = (0, wE.useState)(`US`),
    [g, _] = (0, wE.useState)(``),
    v;
  t[0] !== m ||
  t[1] !== g ||
  t[2] !== u ||
  t[3] !== a ||
  t[4] !== f ||
  t[5] !== c
    ? ((v = {
        mutationFn: () =>
          s.safePost(`/shopping/feeds`, {
            requestBody: {
              merchant_name: a.trim(),
              sftp_authentication_method: c ? `ssh_key` : `password`,
              sftp_ssh_public_key: c ? u.trim() : void 0,
              storage_residency: f,
              supported_countries: m
                .split(/[\s,]+/)
                .filter(Boolean)
                .map(SE),
              supported_currencies: g
                .split(/[\s,]+/)
                .filter(Boolean)
                .map(xE),
            },
          }),
      }),
      (t[0] = m),
      (t[1] = g),
      (t[2] = u),
      (t[3] = a),
      (t[4] = f),
      (t[5] = c),
      (t[6] = v))
    : (v = t[6]);
  let { mutate: x, isPending: S, isError: C } = w(v),
    T;
  t[7] !== x || t[8] !== n
    ? ((T = (e) => {
        (e.preventDefault(), x(void 0, { onSuccess: (e) => void n(e) }));
      }),
      (t[7] = x),
      (t[8] = n),
      (t[9] = T))
    : (T = t[9]);
  let E;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, $.jsx)(`h3`, {
        className: `text-sm font-medium`,
        children: (0, $.jsx)(b, {
          id: `merchantSettings.newMerchant`,
          defaultMessage: `Add merchant`,
          description: `New merchant form heading`,
        }),
      })),
      (t[10] = E))
    : (E = t[10]);
  let D;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, $.jsx)(b, {
        id: `merchantSettings.hideAdd`,
        defaultMessage: `Hide`,
        description: `Closes the merchant creation form`,
      })),
      (t[11] = D))
    : (D = t[11]);
  let O;
  t[12] !== S || t[13] !== r
    ? ((O = (0, $.jsxs)(`div`, {
        className: `flex items-center justify-between gap-3`,
        children: [
          E,
          (0, $.jsx)(y, {
            color: `ghostActive`,
            size: `actionSm`,
            disabled: S,
            onClick: r,
            children: D,
          }),
        ],
      })),
      (t[12] = S),
      (t[13] = r),
      (t[14] = O))
    : (O = t[14]);
  let k;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, $.jsx)(b, {
        id: `merchantSettings.requiredName`,
        defaultMessage: `Merchant name *`,
        description: `Name input for a new merchant; the asterisk indicates a required field`,
      })),
      (t[15] = k))
    : (k = t[15]);
  let A;
  t[16] === i
    ? (A = t[17])
    : ((A = i.formatMessage({
        id: `merchantSettings.namePlaceholder`,
        defaultMessage: `Acme Hardware`,
        description: `Example merchant name`,
      })),
      (t[16] = i),
      (t[17] = A));
  let j;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (e) => o(e.target.value)), (t[18] = j))
    : (j = t[18]);
  let M;
  t[19] !== a || t[20] !== A
    ? ((M = (0, $.jsxs)(`label`, {
        className: `flex flex-col gap-3 text-sm font-medium`,
        children: [
          k,
          (0, $.jsx)(Pe, {
            variant: `default`,
            name: `merchant-name`,
            placeholder: A,
            required: !0,
            value: a,
            onChange: j,
          }),
        ],
      })),
      (t[19] = a),
      (t[20] = A),
      (t[21] = M))
    : (M = t[21]);
  let N;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, $.jsx)(`h4`, {
        className: `text-sm font-medium`,
        children: (0, $.jsx)(b, {
          id: `merchantSettings.authentication`,
          defaultMessage: `SFTP login method`,
          description: `New merchant SFTP authentication selection`,
        }),
      })),
      (t[22] = N))
    : (N = t[22]);
  let P;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, $.jsx)(`p`, {
        className: `text-xs text-secondary`,
        children: (0, $.jsx)(b, {
          id: `merchantSettings.authenticationHelp`,
          defaultMessage: `Choose how this merchant will authenticate when uploading feed files`,
          description: `Explains new merchant authentication choice`,
        }),
      })),
      (t[23] = P))
    : (P = t[23]);
  let F = c ? `ssh` : `password`,
    te;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = (e) => l(e === `ssh`)), (t[24] = te))
    : (te = t[24]);
  let ne;
  t[25] === i
    ? (ne = t[26])
    : ((ne = i.formatMessage({
        id: `merchantSettings.authenticationChoice`,
        defaultMessage: `SFTP login method`,
        description: `SFTP authentication method choice`,
      })),
      (t[25] = i),
      (t[26] = ne));
  let I;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, $.jsx)(b, {
        id: `merchantSettings.passwordMethod`,
        defaultMessage: `Username/password`,
        description: `Password authentication choice`,
      })),
      (t[27] = I))
    : (I = t[27]);
  let L;
  t[28] === S
    ? (L = t[29])
    : ((L = { id: `password`, disabled: S, label: I }),
      (t[28] = S),
      (t[29] = L));
  let R;
  t[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, $.jsx)(b, {
        id: `merchantSettings.sshMethod`,
        defaultMessage: `SSH key`,
        description: `SSH authentication choice`,
      })),
      (t[30] = R))
    : (R = t[30]);
  let z;
  t[31] === S
    ? (z = t[32])
    : ((z = { id: `ssh`, disabled: S, label: R }), (t[31] = S), (t[32] = z));
  let re;
  t[33] !== L || t[34] !== z
    ? ((re = [L, z]), (t[33] = L), (t[34] = z), (t[35] = re))
    : (re = t[35]);
  let B;
  t[36] !== F || t[37] !== ne || t[38] !== re
    ? ((B = (0, $.jsx)(Fe, {
        size: `dialog`,
        selectedColor: `primary`,
        unselectedColor: `ghostActive`,
        selectedId: F,
        onSelect: te,
        ariaLabel: ne,
        options: re,
      })),
      (t[36] = F),
      (t[37] = ne),
      (t[38] = re),
      (t[39] = B))
    : (B = t[39]);
  let ie;
  t[40] === c
    ? (ie = t[41])
    : ((ie =
        !c &&
        (0, $.jsx)(`p`, {
          className: `text-xs text-secondary`,
          children: (0, $.jsx)(b, {
            id: `merchantSettings.passwordMethodHelp`,
            defaultMessage: `Generate a password in the SFTP section after adding your merchant`,
            description: `Explains how to obtain a merchant password after creation`,
          }),
        })),
      (t[40] = c),
      (t[41] = ie));
  let ae;
  t[42] !== i || t[43] !== u || t[44] !== c
    ? ((ae =
        c &&
        (0, $.jsxs)(`label`, {
          className: `flex flex-col gap-1 text-sm font-medium`,
          children: [
            (0, $.jsx)(b, {
              id: `merchantSettings.sshKey`,
              defaultMessage: `SSH public key`,
              description: `Public key for SFTP authentication`,
            }),
            (0, $.jsx)(Ce, {
              variant: `code`,
              name: `ssh-public-key`,
              placeholder: i.formatMessage({
                id: `merchantSettings.newMerchantSshKeyPlaceholder`,
                defaultMessage: `ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQ…`,
                description: `Example OpenSSH public key format`,
              }),
              required: !0,
              value: u,
              onChange: (e) => d(e.target.value),
            }),
            (0, $.jsx)(`span`, {
              className: `text-xs font-normal text-secondary`,
              children: (0, $.jsx)(b, {
                id: `merchantSettings.newMerchantSshHelp`,
                defaultMessage: `Only paste the public key. Keep the matching private key in your SFTP client.`,
                description: `Instructions for the new merchant's SSH public key`,
              }),
            }),
          ],
        })),
      (t[42] = i),
      (t[43] = u),
      (t[44] = c),
      (t[45] = ae))
    : (ae = t[45]);
  let oe;
  t[46] !== B || t[47] !== ie || t[48] !== ae
    ? ((oe = (0, $.jsxs)(`div`, {
        className: `flex flex-col gap-2`,
        children: [N, P, B, ie, ae],
      })),
      (t[46] = B),
      (t[47] = ie),
      (t[48] = ae),
      (t[49] = oe))
    : (oe = t[49]);
  let se;
  t[50] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((se = (0, $.jsx)(`h4`, {
        className: `text-sm font-semibold`,
        children: (0, $.jsx)(b, {
          id: `merchantSettings.feedTargets`,
          defaultMessage: `Feed targets`,
          description: `Feed storage and supported markets section heading`,
        }),
      })),
      (t[50] = se))
    : (se = t[50]);
  let ce;
  t[51] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ce = (0, $.jsx)(`p`, {
        className: `text-xs text-secondary`,
        children: (0, $.jsx)(b, {
          id: `merchantSettings.feedTargetsHelp`,
          defaultMessage: `Set the storage residency plus the countries and currencies this feed can publish`,
          description: `Feed target configuration instructions`,
        }),
      })),
      (t[51] = ce))
    : (ce = t[51]);
  let le;
  t[52] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((le = (0, $.jsx)(b, {
        id: `merchantSettings.residency`,
        defaultMessage: `Storage residency`,
        description: `Region where a merchant feed is stored`,
      })),
      (t[52] = le))
    : (le = t[52]);
  let ue;
  t[53] === i
    ? (ue = t[54])
    : ((ue = i.formatMessage({
        id: `merchantSettings.residency`,
        defaultMessage: `Storage residency`,
        description: `Region where a merchant feed is stored`,
      })),
      (t[53] = i),
      (t[54] = ue));
  let de;
  t[55] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((de = {
        value: `us`,
        label: (0, $.jsx)(b, {
          id: `merchantSettings.us`,
          defaultMessage: `US`,
          description: `US feed storage region`,
        }),
      }),
      (t[55] = de))
    : (de = t[55]);
  let fe;
  t[56] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((fe = [
        de,
        {
          value: `eu`,
          label: (0, $.jsx)(b, {
            id: `merchantSettings.eu`,
            defaultMessage: `EU`,
            description: `EU feed storage region`,
          }),
        },
      ]),
      (t[56] = fe))
    : (fe = t[56]);
  let pe;
  t[57] !== f || t[58] !== ue
    ? ((pe = (0, $.jsxs)(`div`, {
        className: `flex flex-col gap-1 text-sm font-medium`,
        children: [
          le,
          (0, $.jsx)(Ze, { label: ue, value: f, onChange: p, options: fe }),
        ],
      })),
      (t[57] = f),
      (t[58] = ue),
      (t[59] = pe))
    : (pe = t[59]);
  let me;
  t[60] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((me = (0, $.jsx)(b, {
        id: `merchantSettings.countries`,
        defaultMessage: `Target countries`,
        description: `Comma-separated country codes for a feed`,
      })),
      (t[60] = me))
    : (me = t[60]);
  let he;
  t[61] === i
    ? (he = t[62])
    : ((he = i.formatMessage({
        id: `merchantSettings.countriesPlaceholder`,
        defaultMessage: `US, CA, MX`,
        description: `Example target country codes`,
      })),
      (t[61] = i),
      (t[62] = he));
  let ge;
  t[63] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ge = (e) => h(e.target.value)), (t[63] = ge))
    : (ge = t[63]);
  let _e;
  t[64] !== m || t[65] !== he
    ? ((_e = (0, $.jsx)(Pe, {
        variant: `default`,
        name: `countries`,
        placeholder: he,
        required: !0,
        value: m,
        onChange: ge,
      })),
      (t[64] = m),
      (t[65] = he),
      (t[66] = _e))
    : (_e = t[66]);
  let ve;
  t[67] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ve = (0, $.jsx)(`span`, {
        className: `text-xs font-normal text-secondary`,
        children: (0, $.jsx)(b, {
          id: `merchantSettings.countriesHelp`,
          defaultMessage: `Use comma-separated two-letter country codes`,
          description: `Target country input format`,
        }),
      })),
      (t[67] = ve))
    : (ve = t[67]);
  let ye;
  t[68] === _e
    ? (ye = t[69])
    : ((ye = (0, $.jsxs)(`label`, {
        className: `flex flex-col gap-1 text-sm font-medium`,
        children: [me, _e, ve],
      })),
      (t[68] = _e),
      (t[69] = ye));
  let be;
  t[70] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((be = (0, $.jsx)(b, {
        id: `merchantSettings.currencies`,
        defaultMessage: `Supported currencies`,
        description: `Optional comma-separated currency codes for a feed`,
      })),
      (t[70] = be))
    : (be = t[70]);
  let xe;
  t[71] === i
    ? (xe = t[72])
    : ((xe = i.formatMessage({
        id: `merchantSettings.currenciesPlaceholder`,
        defaultMessage: `USD, CAD, MXN`,
        description: `Example supported currency codes`,
      })),
      (t[71] = i),
      (t[72] = xe));
  let Se;
  t[73] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Se = (e) => _(e.target.value)), (t[73] = Se))
    : (Se = t[73]);
  let we;
  t[74] !== g || t[75] !== xe
    ? ((we = (0, $.jsx)(Pe, {
        variant: `default`,
        name: `currencies`,
        placeholder: xe,
        value: g,
        onChange: Se,
      })),
      (t[74] = g),
      (t[75] = xe),
      (t[76] = we))
    : (we = t[76]);
  let Te;
  t[77] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Te = (0, $.jsx)(`span`, {
        className: `text-xs font-normal text-secondary`,
        children: (0, $.jsx)(b, {
          id: `merchantSettings.currenciesHelp`,
          defaultMessage: `Use comma-separated three-letter currency codes`,
          description: `Supported currency input format`,
        }),
      })),
      (t[77] = Te))
    : (Te = t[77]);
  let Ee;
  t[78] === we
    ? (Ee = t[79])
    : ((Ee = (0, $.jsxs)(`label`, {
        className: `flex flex-col gap-1 text-sm font-medium sm:col-span-2`,
        children: [be, we, Te],
      })),
      (t[78] = we),
      (t[79] = Ee));
  let De;
  t[80] !== pe || t[81] !== ye || t[82] !== Ee
    ? ((De = (0, $.jsxs)(`div`, {
        className: `flex flex-col gap-3 border-t border-subtle pt-4`,
        children: [
          se,
          ce,
          (0, $.jsxs)(`div`, {
            className: `grid gap-3 sm:grid-cols-2`,
            children: [pe, ye, Ee],
          }),
        ],
      })),
      (t[80] = pe),
      (t[81] = ye),
      (t[82] = Ee),
      (t[83] = De))
    : (De = t[83]);
  let Oe;
  t[84] === C
    ? (Oe = t[85])
    : ((Oe =
        C &&
        (0, $.jsx)(`p`, {
          role: `alert`,
          children: (0, $.jsx)(b, {
            id: `merchantSettings.createError`,
            defaultMessage: `Couldn’t add the merchant. Check the details and try again.`,
            description: `Merchant creation failed; the form remains editable for retry`,
          }),
        })),
      (t[84] = C),
      (t[85] = Oe));
  let ke;
  t[86] !== u || t[87] !== a || t[88] !== c
    ? ((ke = !a.trim() || (c && !u.trim())),
      (t[86] = u),
      (t[87] = a),
      (t[88] = c),
      (t[89] = ke))
    : (ke = t[89]);
  let Ae;
  t[90] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ae = (0, $.jsx)(b, {
        id: `merchantSettings.createMerchant`,
        defaultMessage: `Add merchant`,
        description: `Saves a merchant and provisions its SFTP account`,
      })),
      (t[90] = Ae))
    : (Ae = t[90]);
  let je;
  t[91] !== S || t[92] !== ke
    ? ((je = (0, $.jsx)(qe, {
        className: `self-start`,
        type: `submit`,
        size: `dialog`,
        loading: S,
        disabled: ke,
        children: Ae,
      })),
      (t[91] = S),
      (t[92] = ke),
      (t[93] = je))
    : (je = t[93]);
  let Me;
  t[94] !== S ||
  t[95] !== oe ||
  t[96] !== De ||
  t[97] !== Oe ||
  t[98] !== je ||
  t[99] !== M
    ? ((Me = (0, $.jsxs)(`fieldset`, {
        className: `flex min-w-0 flex-col gap-3`,
        disabled: S,
        children: [M, oe, De, Oe, je],
      })),
      (t[94] = S),
      (t[95] = oe),
      (t[96] = De),
      (t[97] = Oe),
      (t[98] = je),
      (t[99] = M),
      (t[100] = Me))
    : (Me = t[100]);
  let Ne;
  return (
    t[101] !== T || t[102] !== Me || t[103] !== O
      ? ((Ne = (0, $.jsxs)(`form`, {
          className: `flex flex-col gap-3 rounded-md border border-subtle p-3`,
          onSubmit: T,
          children: [O, Me],
        })),
        (t[101] = T),
        (t[102] = Me),
        (t[103] = O),
        (t[104] = Ne))
      : (Ne = t[104]),
    Ne
  );
}
function xE(e) {
  return e.toUpperCase();
}
function SE(e) {
  return e.toUpperCase();
}
var CE, wE, $;
function TE() {
  return (TE = e(() => {
    ((CE = me()),
      ye(),
      P(),
      ge(),
      ae(),
      ie(),
      (wE = R()),
      x(),
      N(),
      C(),
      m(),
      S(),
      Te(),
      ve(),
      we(),
      Ae(),
      T(),
      le(),
      Me(),
      Ke(),
      Xe(),
      at(),
      Tt(),
      et(),
      Pt(),
      hE(),
      kt(),
      ($ = B()));
  }))();
}
TE();
export { gE as MerchantSettingsPage };
//# sourceMappingURL=page-2c6525a98cb9.js.map
