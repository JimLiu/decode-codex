const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./appgen-change-slug-dialog-93d0b15db468.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./dialog-96061961629e.js",
      "./use-workspace-users-ee9dc4da333e.js",
      "./dialog-utils-21c4d759328d.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  $un as r,
  B2 as i,
  B5t as a,
  BGt as o,
  BS as s,
  Bb as c,
  Bvt as l,
  Ddt as u,
  Din as d,
  Dy as f,
  Edt as p,
  Ey as m,
  FE as h,
  FG as g,
  Fbt as _,
  Fct as v,
  Fy as y,
  GJt as b,
  GS as x,
  Gjt as S,
  Gvt as C,
  HMt as w,
  Hcn as T,
  Hdn as E,
  IE as D,
  IKt as O,
  Jpt as ee,
  KJt as k,
  KS as te,
  LE as A,
  Lbt as j,
  Lg as M,
  ME as N,
  MKt as P,
  Mpt as F,
  Ndt as I,
  Nin as L,
  Ny as R,
  Obt as z,
  Oin as B,
  Oy as ne,
  PE as re,
  PG as ie,
  Pct as ae,
  Pdn as oe,
  Pdt as V,
  Ppt as H,
  QJt as se,
  Qpt as U,
  Qun as W,
  RE as ce,
  RKt as le,
  Rdn as G,
  Rg as ue,
  Rin as de,
  Rrt as K,
  Rtn as fe,
  ST as pe,
  Tdt as me,
  Ty as he,
  UPt as ge,
  US as q,
  Ucn as _e,
  V2 as ve,
  VS as ye,
  WMt as be,
  WS as xe,
  Wjt as Se,
  Wxt as Ce,
  Y5t as we,
  YPt as Te,
  YS as Ee,
  ZJt as De,
  ZRt as Oe,
  ZS as ke,
  _7t as Ae,
  _Yt as je,
  _dt as Me,
  ajt as Ne,
  bbt as Pe,
  bzt as Fe,
  cfn as J,
  cjt as Ie,
  dYt as Le,
  ddt as Re,
  eC as Y,
  edt as ze,
  eln as Be,
  f7t as Ve,
  fdt as He,
  g7t as Ue,
  gC as We,
  gYt as Ge,
  gdt as Ke,
  i7t as qe,
  ikt as Je,
  jjt as Ye,
  kjt as Xe,
  kpt as Ze,
  ky as Qe,
  ldt as $e,
  lkt as et,
  m7t as tt,
  mC as nt,
  mkt as rt,
  n7t as it,
  nMt as at,
  ndt as ot,
  o9t as st,
  pdt as ct,
  qxt as lt,
  rdt as ut,
  s7t as dt,
  sfn as ft,
  tC as pt,
  tdt as mt,
  u9t as ht,
  uYt as gt,
  udn as _t,
  vdt as vt,
  vtt as yt,
  wdt as bt,
  x6 as xt,
  xT as St,
  y7t as Ct,
  ydt as wt,
  zb as Tt,
  zrt as Et,
  ztn as Dt,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as Ot,
  B0t as kt,
  Dht as At,
  JO as jt,
  Mqt as Mt,
  Tht as Nt,
  Uln as Pt,
  Vln as Ft,
  XS as It,
  YO as Lt,
  Yln as Rt,
  ZS as zt,
  aO as Bt,
  jqt as Vt,
  nD as Ht,
  q0t as Ut,
  qO as Wt,
  qln as Gt,
  rIt as Kt,
  sO as qt,
  tD as Jt,
} from "./app-initial-69cd8dbddec5.js";
import { Jm as Yt, qm as Xt } from "./app-primary-1a9a7a89414a.js";
import {
  a as Zt,
  r as Qt,
  t as $t,
} from "./appgen-sites-query-f0db8de26ce5.js";
import {
  d as en,
  f as tn,
  l as nn,
  n as rn,
  t as an,
  u as on,
} from "./appgen-site-detail-layout-6fb37ad74e4a.js";
import {
  a as sn,
  i as cn,
  o as ln,
  t as un,
} from "./appgen-access-state-messages-920398196ae0.js";
import { n as dn, t as fn } from "./open-appgen-share-dialog-176bb438259c.js";
import { r as pn, t as mn } from "./sites-share-query-fa046e369814.js";
function hn(e) {
  let t = (0, _n.c)(21),
    { projectId: n } = e,
    r = it(),
    i = qe(),
    o,
    s;
  if (t[0] !== r || t[1] !== n) {
    s = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = new URLSearchParams(r.search),
        i;
      if (
        (t[4] === r.state
          ? (i = t[5])
          : ((i = yn.safeParse(r.state).data ?? {}),
            (t[4] = r.state),
            (t[5] = i)),
        (o = i),
        e.has(`sites_access_request_token`))
      ) {
        let i = _(e);
        (e.delete(Pe), e.delete(`account_id`));
        let c = { ...r, search: e.toString() },
          l = i == null ? void 0 : { projectId: n, token: i },
          u;
        t[6] !== o || t[7] !== l
          ? ((u = { ...o, sitesAccessRequest: l }),
            (t[6] = o),
            (t[7] = l),
            (t[8] = u))
          : (u = t[8]);
        let d;
        (t[9] !== c || t[10] !== u
          ? ((d = (0, X.jsx)(a, { replace: !0, to: c, state: u })),
            (t[9] = c),
            (t[10] = u),
            (t[11] = d))
          : (d = t[11]),
          (s = d));
        break bb0;
      }
    }
    ((t[0] = r), (t[1] = n), (t[2] = o), (t[3] = s));
  } else ((o = t[2]), (s = t[3]));
  if (s !== Symbol.for(`react.early_return_sentinel`)) return s;
  let c = o.sitesAccessRequest;
  if (c == null || c.projectId !== n) return null;
  let l = `${n}:${c.token}`,
    u;
  t[12] !== r || t[13] !== i || t[14] !== o
    ? ((u = () => {
        let { sitesAccessRequest: e, ...t } = o;
        i(r, { replace: !0, state: t });
      }),
      (t[12] = r),
      (t[13] = i),
      (t[14] = o),
      (t[15] = u))
    : (u = t[15]);
  let d;
  return (
    t[16] !== n || t[17] !== c.token || t[18] !== l || t[19] !== u
      ? ((d = (0, X.jsx)(gn, { projectId: n, token: c.token, onClose: u }, l)),
        (t[16] = n),
        (t[17] = c.token),
        (t[18] = l),
        (t[19] = u),
        (t[20] = d))
      : (d = t[20]),
    d
  );
}
function gn(e) {
  let t = (0, _n.c)(90),
    { projectId: r, token: i, onClose: a } = e,
    s = tt(b),
    c = de(),
    u = je(),
    { accountId: d, userId: f } = g(),
    p;
  t[0] !== d || t[1] !== r || t[2] !== i || t[3] !== f
    ? ((p = [`appgen`, `access-request`, f, d, r, i]),
      (t[0] = d),
      (t[1] = r),
      (t[2] = i),
      (t[3] = f),
      (t[4] = p))
    : (p = t[4]);
  let m;
  t[5] !== r || t[6] !== i
    ? ((m = (e) => {
        let { signal: t } = e;
        return l.safeGet(`/websites/{project_id}/access_request`, {
          parameters: { path: { project_id: r }, query: { token: i } },
          signal: t,
        });
      }),
      (t[5] = r),
      (t[6] = i),
      (t[7] = m))
    : (m = t[7]);
  let h;
  t[8] !== p || t[9] !== m
    ? ((h = {
        queryKey: p,
        queryFn: m,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
      }),
      (t[8] = p),
      (t[9] = m),
      (t[10] = h))
    : (h = t[10]);
  let { data: _, error: v, isError: y, isFetching: S, refetch: C } = Le(h),
    w;
  t[11] === v
    ? (w = t[12])
    : ((w = v instanceof Xe && [400, 403, 404, 410].includes(v.status)),
      (t[11] = v),
      (t[12] = w));
  let T = w,
    E = (0, vn.useRef)(!1),
    D;
  t[13] !== c || t[14] !== a || t[15] !== s
    ? ((D = () => {
        E.current ||
          ((E.current = !0),
          s.get(Te).danger(
            c.formatMessage({
              id: `appgenSettings.accessRequest.unavailable`,
              defaultMessage: `This access request is no longer available`,
              description: `Error toast after opening an expired, invalid, or unavailable Site access-request email link. Do not reveal whether the Site or requester exists.`,
            }),
            {
              errorAnalytics: { toastId: `sites_access_request_unavailable` },
            },
          ),
          a());
      }),
      (t[13] = c),
      (t[14] = a),
      (t[15] = s),
      (t[16] = D))
    : (D = t[16]);
  let O = (0, vn.useEffectEvent)(D),
    ee;
  t[17] !== T || t[18] !== O
    ? ((ee = () => {
        T && O();
      }),
      (t[17] = T),
      (t[18] = O),
      (t[19] = ee))
    : (ee = t[19]);
  let k;
  (t[20] === T ? (k = t[21]) : ((k = [T]), (t[20] = T), (t[21] = k)),
    (0, vn.useEffect)(ee, k));
  let te;
  t[22] !== r || t[23] !== i
    ? ((te = () =>
        l.safePost(`/websites/{project_id}/access_request`, {
          parameters: { path: { project_id: r } },
          requestBody: { token: i },
        })),
      (t[22] = r),
      (t[23] = i),
      (t[24] = te))
    : (te = t[24]);
  let A;
  t[25] !== u || t[26] !== r
    ? ((A = async () => {
        await Promise.all([
          me(u, [r]),
          u.invalidateQueries({ queryKey: [...mn, r] }),
        ]);
      }),
      (t[25] = u),
      (t[26] = r),
      (t[27] = A))
    : (A = t[27]);
  let j;
  t[28] !== te || t[29] !== A
    ? ((j = { mutationFn: te, onSuccess: A, retry: !1 }),
      (t[28] = te),
      (t[29] = A),
      (t[30] = j))
    : (j = t[30]);
  let { mutate: M, isPending: P } = se(j);
  if (y && !T) {
    let e;
    t[31] === a
      ? (e = t[32])
      : ((e = (e) => {
          e || a();
        }),
        (t[31] = a),
        (t[32] = e));
    let n;
    t[33] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, X.jsx)(x, {
          title: (0, X.jsx)(Y, {
            children: (0, X.jsx)(L, {
              id: `appgenSettings.accessRequest.loadError`,
              defaultMessage: `Unable to load access request`,
              description: `Title when loading a Site access request temporarily fails; the owner can retry without reopening the email`,
            }),
          }),
        })),
        (t[33] = n))
      : (n = t[33]);
    let r;
    t[34] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, X.jsx)(L, {
          id: `appgenSettings.accessRequest.notNow`,
          defaultMessage: `Not now`,
          description: `Dismiss a Site access request without approving or rejecting it.`,
        })),
        (t[34] = r))
      : (r = t[34]);
    let i;
    t[35] === a
      ? (i = t[36])
      : ((i = (0, X.jsx)(N, { color: `secondary`, onClick: a, children: r })),
        (t[35] = a),
        (t[36] = i));
    let o;
    t[37] === C
      ? (o = t[38])
      : ((o = () => {
          C();
        }),
        (t[37] = C),
        (t[38] = o));
    let s;
    t[39] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (0, X.jsx)(L, {
          id: `appgenSettings.accessRequest.retry`,
          defaultMessage: `Retry`,
          description: `Retry loading an emailed Site access request after a temporary failure`,
        })),
        (t[39] = s))
      : (s = t[39]);
    let c;
    t[40] !== S || t[41] !== o
      ? ((c = (0, X.jsx)(N, {
          loading: S,
          disabled: S,
          onClick: o,
          children: s,
        })),
        (t[40] = S),
        (t[41] = o),
        (t[42] = c))
      : (c = t[42]);
    let l;
    t[43] !== i || t[44] !== c
      ? ((l = (0, X.jsxs)(q, {
          children: [n, (0, X.jsxs)(xe, { children: [i, c] })],
        })),
        (t[43] = i),
        (t[44] = c),
        (t[45] = l))
      : (l = t[45]);
    let u;
    return (
      t[46] !== e || t[47] !== l
        ? ((u = (0, X.jsx)(ke, {
            open: !0,
            size: `compact`,
            onOpenChange: e,
            children: l,
          })),
          (t[46] = e),
          (t[47] = l),
          (t[48] = u))
        : (u = t[48]),
      u
    );
  }
  if (_ == null || T) return null;
  let F = !P,
    I;
  t[49] !== P || t[50] !== a
    ? ((I = (e) => {
        !e && !P && a();
      }),
      (t[49] = P),
      (t[50] = a),
      (t[51] = I))
    : (I = t[51]);
  let R;
  t[52] !== M ||
  t[53] !== c ||
  t[54] !== P ||
  t[55] !== a ||
  t[56] !== r ||
  t[57] !== s
    ? ((R = (e) => {
        (e.preventDefault(),
          !P &&
            M(void 0, {
              onSuccess: (e) => {
                (a(),
                  dn(s, r, {
                    initialIsOwner: !0,
                    initialProjectTitle: e.project_title,
                    source: o.CODEX_SITES_SHARING_SOURCE_SETTINGS,
                  }),
                  s.get(Te).success(
                    c.formatMessage(
                      {
                        id: `appgenSettings.accessRequest.approved`,
                        defaultMessage: `{requesterName} can now view this site`,
                        description: `Success toast after a Site owner approves an emailed view-access request. requesterName is the requester's display name.`,
                      },
                      { requesterName: e.requester_name },
                    ),
                  ));
              },
              onError: () =>
                s.get(Te).danger(
                  c.formatMessage({
                    id: `appgenSettings.accessRequest.approveError`,
                    defaultMessage: `Unable to allow access`,
                    description: `Error toast when approving a Site view-access request fails. The owner can retry from the open dialog.`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `sites_access_request_approve_error`,
                    },
                  },
                ),
            }));
      }),
      (t[52] = M),
      (t[53] = c),
      (t[54] = P),
      (t[55] = a),
      (t[56] = r),
      (t[57] = s),
      (t[58] = R))
    : (R = t[58]);
  let z;
  t[59] === _.requester_name
    ? (z = t[60])
    : ((z = _.requester_name.trim()), (t[59] = _.requester_name), (t[60] = z));
  let B;
  t[61] === z
    ? (B = t[62])
    : ((B = (0, X.jsx)(Y, {
        children: (0, X.jsx)(L, {
          id: `appgenSettings.accessRequest.title`,
          defaultMessage: `{requesterName} wants to view`,
          description: `Title of the Site access-request review dialog opened from an email. requesterName is the name of the person asking to view the Site.`,
          values: { requesterName: z },
        }),
      })),
      (t[61] = z),
      (t[62] = B));
  let ne = _.requester_email,
    re;
  t[63] === _.project_title
    ? (re = t[64])
    : ((re = _.project_title.trim()), (t[63] = _.project_title), (t[64] = re));
  let ie;
  t[65] !== _.requester_email || t[66] !== re
    ? ((ie = (0, X.jsx)(n, {
        children: (0, X.jsx)(L, {
          id: `appgenSettings.accessRequest.description`,
          defaultMessage: `Allow {requesterEmail} to view {projectTitle}?`,
          description: `Confirmation in the Site access-request dialog. requesterEmail identifies the person asking for viewer access; projectTitle is the Site's title.`,
          values: { requesterEmail: ne, projectTitle: re },
        }),
      })),
      (t[65] = _.requester_email),
      (t[66] = re),
      (t[67] = ie))
    : (ie = t[67]);
  let ae;
  t[68] !== B || t[69] !== ie
    ? ((ae = (0, X.jsx)(x, { title: B, subtitle: ie })),
      (t[68] = B),
      (t[69] = ie),
      (t[70] = ae))
    : (ae = t[70]);
  let oe;
  t[71] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((oe = (0, X.jsx)(L, {
        id: `appgenSettings.accessRequest.notNow`,
        defaultMessage: `Not now`,
        description: `Dismiss a Site access request without approving or rejecting it.`,
      })),
      (t[71] = oe))
    : (oe = t[71]);
  let V;
  t[72] !== P || t[73] !== a
    ? ((V = (0, X.jsx)(N, {
        color: `secondary`,
        type: `button`,
        disabled: P,
        onClick: a,
        children: oe,
      })),
      (t[72] = P),
      (t[73] = a),
      (t[74] = V))
    : (V = t[74]);
  let H;
  t[75] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, X.jsx)(L, {
        id: `appgenSettings.accessRequest.allow`,
        defaultMessage: `Allow access`,
        description: `Approve the pending request to view this Site.`,
      })),
      (t[75] = H))
    : (H = t[75]);
  let U;
  t[76] === P
    ? (U = t[77])
    : ((U = (0, X.jsx)(N, {
        type: `submit`,
        loading: P,
        disabled: P,
        children: H,
      })),
      (t[76] = P),
      (t[77] = U));
  let W;
  t[78] !== V || t[79] !== U
    ? ((W = (0, X.jsxs)(xe, { children: [V, U] })),
      (t[78] = V),
      (t[79] = U),
      (t[80] = W))
    : (W = t[80]);
  let ce;
  t[81] !== R || t[82] !== ae || t[83] !== W
    ? ((ce = (0, X.jsxs)(q, {
        as: `form`,
        className: `gap-4 px-4 py-3`,
        onSubmit: R,
        children: [ae, W],
      })),
      (t[81] = R),
      (t[82] = ae),
      (t[83] = W),
      (t[84] = ce))
    : (ce = t[84]);
  let le;
  return (
    t[85] !== P || t[86] !== F || t[87] !== I || t[88] !== ce
      ? ((le = (0, X.jsx)(ke, {
          open: !0,
          size: `compact`,
          shouldIgnoreClickOutside: P,
          showDialogClose: F,
          onOpenChange: I,
          children: ce,
        })),
        (t[85] = P),
        (t[86] = F),
        (t[87] = I),
        (t[88] = ce),
        (t[89] = le))
      : (le = t[89]),
    le
  );
}
var _n, vn, X, yn;
function bn() {
  return (bn = e(() => {
    ((_n = ft()),
      P(),
      De(),
      gt(),
      Ge(),
      Ve(),
      (vn = J()),
      B(),
      we(),
      _t(),
      ie(),
      C(),
      re(),
      pt(),
      Ee(),
      ge(),
      k(),
      Ye(),
      bt(),
      j(),
      fn(),
      pn(),
      (X = Be()),
      (yn = oe({
        sitesAccessRequest: G({
          projectId: E(),
          token: E().trim().min(1).max(4096),
        }).optional(),
      })));
  }))();
}
var xn, Sn;
function Cn() {
  return (Cn = e(() => {
    ((xn = `_interactive_10sh1_1`), (Sn = { interactive: xn }));
  }))();
}
function wn(e) {
  let t = (0, Tn.c)(6),
    { children: n, dividerInset: r, variant: i } = e,
    a = r === void 0 ? `default` : r,
    o = i === void 0 ? `default` : i,
    s = a === `none` ? ne : f,
    c;
  t[0] !== s || t[1] !== o
    ? ((c = o === `interactive` ? T(`divide-y`, Sn.interactive) : s),
      (t[0] = s),
      (t[1] = o),
      (t[2] = c))
    : (c = t[2]);
  let l;
  return (
    t[3] !== n || t[4] !== c
      ? ((l = (0, En.jsx)(`div`, { className: c, children: n })),
        (t[3] = n),
        (t[4] = c),
        (t[5] = l))
      : (l = t[5]),
    l
  );
}
var Tn, En;
function Dn() {
  return (Dn = e(() => {
    ((Tn = ft()), _e(), Qe(), Cn(), (En = Be()));
  }))();
}
function On(e) {
  let t = (0, zn.c)(27),
    {
      customDomains: n,
      isAvailable: r,
      isError: i,
      isLoading: a,
      onRetry: o,
      projectId: s,
    } = e,
    c = r === void 0 || r,
    l = tt(b),
    u = de(),
    d = (0, Bn.useRef)(null),
    [f, p] = (0, Bn.useState)(null),
    m;
  t[0] === n?.items
    ? (m = t[1])
    : ((m = n?.items ?? []), (t[0] = n?.items), (t[1] = m));
  let g = m,
    _ = n != null && !i && g.length === 0,
    v,
    y;
  (t[2] === f
    ? ((v = t[3]), (y = t[4]))
    : ((v = () => {
        f != null && d.current?.focus();
      }),
      (y = [f]),
      (t[2] = f),
      (t[3] = v),
      (t[4] = y)),
    (0, Bn.useLayoutEffect)(v, y));
  let x;
  t[5] === o
    ? (x = t[6])
    : ((x = async function () {
        p(`pending`);
        try {
          p(await o());
        } catch {
          p(`error`);
        }
      }),
      (t[5] = o),
      (t[6] = x));
  let S = x,
    C = null;
  if (f === `pending`) {
    let e;
    (t[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(L, {
          id: `appgenSettings.customDomains.loading.description`,
          defaultMessage: `Loading custom domains`,
          description: `Loading text for custom domain settings`,
        })),
        (t[7] = e))
      : (e = t[7]),
      (C = e));
  } else if (f === `error`) {
    let e;
    (t[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(L, {
          id: `appgenSettings.customDomains.error.description`,
          defaultMessage: `Unable to load custom domains`,
          description: `Error text when custom domains fail to load`,
        })),
        (t[8] = e))
      : (e = t[8]),
      (C = e));
  } else if (f === `success`) {
    let e;
    (t[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(L, {
          id: `appgenSettings.customDomains.retry.success`,
          defaultMessage: `Custom domains loaded`,
          description: `Screen-reader announcement after custom domains load successfully following a retry`,
        })),
        (t[9] = e))
      : (e = t[9]),
      (C = e));
  } else if (f === `unavailable`) {
    let e;
    (t[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(L, {
          id: `appgenSettings.customDomains.retry.unavailable`,
          defaultMessage: `Custom domains aren’t available`,
          description: `Screen-reader announcement when a retry confirms custom domains are unavailable`,
        })),
        (t[10] = e))
      : (e = t[10]),
      (C = e));
  }
  let w;
  t[11] !== f || t[12] !== C
    ? ((w =
        f == null
          ? null
          : (0, Z.jsx)(`span`, {
              "aria-atomic": `true`,
              "aria-live": `polite`,
              className: `sr-only`,
              role: `status`,
              children: C,
            })),
      (t[11] = f),
      (t[12] = C),
      (t[13] = w))
    : (w = t[13]);
  let T;
  t[14] !== _ ||
  t[15] !== g ||
  t[16] !== S ||
  t[17] !== u ||
  t[18] !== c ||
  t[19] !== i ||
  t[20] !== a ||
  t[21] !== s ||
  t[22] !== l
    ? ((T = c
        ? (0, Z.jsx)(`div`, {
            "aria-label": u.formatMessage({
              id: `appgenSettings.customDomains.row.label`,
              defaultMessage: `Custom domain`,
              description: `Row label for the Site custom-domain control`,
            }),
            ref: d,
            role: `group`,
            tabIndex: -1,
            children: a
              ? (0, Z.jsx)(R, {
                  labelWeight: `normal`,
                  layout: `split`,
                  label: (0, Z.jsx)(L, {
                    id: `appgenSettings.customDomains.row.label`,
                    defaultMessage: `Custom domain`,
                    description: `Row label for the Site custom-domain control`,
                  }),
                  description: (0, Z.jsx)(L, {
                    id: `appgenSettings.customDomains.loading.description`,
                    defaultMessage: `Loading custom domains`,
                    description: `Loading text for custom domain settings`,
                  }),
                  control: (0, Z.jsx)(h, { className: `icon-xs` }),
                })
              : i
                ? (0, Z.jsx)(R, {
                    labelWeight: `normal`,
                    layout: `split`,
                    label: (0, Z.jsx)(L, {
                      id: `appgenSettings.customDomains.row.label`,
                      defaultMessage: `Custom domain`,
                      description: `Row label for the Site custom-domain control`,
                    }),
                    description: (0, Z.jsx)(L, {
                      id: `appgenSettings.customDomains.error.description`,
                      defaultMessage: `Unable to load custom domains`,
                      description: `Error text when custom domains fail to load`,
                    }),
                    control: (0, Z.jsx)(N, {
                      color: `outlineSurface`,
                      size: `toolbar`,
                      type: `button`,
                      onClick: () => void S(),
                      children: (0, Z.jsx)(L, {
                        id: `appgenSettings.customDomains.error.retry`,
                        defaultMessage: `Retry`,
                        description: `Button to retry loading a Site's custom domains after a load failure`,
                      }),
                    }),
                  })
                : g.length === 0
                  ? (0, Z.jsx)(R, {
                      labelWeight: `normal`,
                      layout: `split`,
                      label: (0, Z.jsx)(L, {
                        id: `appgenSettings.customDomains.row.label`,
                        defaultMessage: `Custom domain`,
                        description: `Row label for the Site custom-domain control`,
                      }),
                      control: _
                        ? (0, Z.jsx)(N, {
                            color: `outlineSurface`,
                            size: `toolbar`,
                            onClick: () => {
                              (F(l, s, `add`), le(l, Nn, { projectId: s }));
                            },
                            children: (0, Z.jsx)(L, {
                              id: `appgenSettings.customDomains.add`,
                              defaultMessage: `Add custom domain`,
                              description: `Button label for adding a custom domain to a site`,
                            }),
                          })
                        : null,
                    })
                  : (0, Z.jsx)(wn, {
                      dividerInset: `none`,
                      children: g.map((e) =>
                        (0, Z.jsx)(kn, { customDomain: e, projectId: s }, e.id),
                      ),
                    }),
          })
        : null),
      (t[14] = _),
      (t[15] = g),
      (t[16] = S),
      (t[17] = u),
      (t[18] = c),
      (t[19] = i),
      (t[20] = a),
      (t[21] = s),
      (t[22] = l),
      (t[23] = T))
    : (T = t[23]);
  let E;
  return (
    t[24] !== w || t[25] !== T
      ? ((E = (0, Z.jsxs)(Z.Fragment, { children: [w, T] })),
        (t[24] = w),
        (t[25] = T),
        (t[26] = E))
      : (E = t[26]),
    E
  );
}
function kn(e) {
  let t = (0, zn.c)(41),
    { customDomain: n, projectId: r } = e,
    i = tt(b),
    a = de(),
    o = Ae(Ke, r),
    s = Ae(Me, r),
    c = o.isPending || s.isPending,
    l;
  t[0] !== a || t[1] !== i
    ? ((l = function () {
        i.get(Te).danger(
          a.formatMessage({
            id: `appgenSettings.customDomains.refresh.error`,
            defaultMessage: `Unable to refresh domain status`,
            description: `Error toast shown when custom domain refresh fails`,
          }),
          {
            errorAnalytics: {
              toastId: `sites_settings_custom_domain_refresh_error`,
            },
          },
        );
      }),
      (t[0] = a),
      (t[1] = i),
      (t[2] = l))
    : (l = t[2]);
  let u = l,
    d = n.status === `active`,
    f;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Z.jsx)(L, {
        id: `appgenSettings.customDomains.row.label`,
        defaultMessage: `Custom domain`,
        description: `Row label for the Site custom-domain control`,
      })),
      (t[3] = f))
    : (f = t[3]);
  let p;
  t[4] === n.hostname
    ? (p = t[5])
    : ((p = (0, Z.jsx)(`div`, {
        className: `max-w-60 truncate text-sm text-default`,
        children: n.hostname,
      })),
      (t[4] = n.hostname),
      (t[5] = p));
  let m;
  t[6] === n.status
    ? (m = t[7])
    : ((m =
        n.status === `pending`
          ? (0, Z.jsxs)(`div`, {
              className: `flex min-w-0 items-center gap-1 text-xs text-secondary`,
              children: [
                (0, Z.jsx)(xt, { "aria-hidden": !0 }),
                (0, Z.jsx)(`span`, {
                  className: `truncate`,
                  children: (0, Z.jsx)(L, {
                    id: `appgenSettings.customDomains.pending.description`,
                    defaultMessage: `Pending DNS changes. May take 24h to reflect.`,
                    description: `Status copy for a custom domain waiting on DNS changes`,
                  }),
                }),
              ],
            })
          : n.status === `failed`
            ? (0, Z.jsxs)(`div`, {
                className: `flex items-center gap-1 text-xs text-chart-red`,
                children: [
                  (0, Z.jsx)(A, { className: `shrink-0`, asset: Tt }),
                  (0, Z.jsx)(L, {
                    id: `appgenSettings.customDomains.failed.description`,
                    defaultMessage: `DNS setup failed. Review your records.`,
                    description: `Status copy for a custom domain with failed DNS verification`,
                  }),
                ],
              })
            : null),
      (t[6] = n.status),
      (t[7] = m));
  let g;
  t[8] === n.last_error
    ? (g = t[9])
    : ((g =
        n.last_error == null
          ? null
          : (0, Z.jsx)(`div`, {
              className: `max-w-80 text-xs wrap-anywhere text-chart-red`,
              children: (0, Z.jsx)(L, {
                id: `appgenSettings.customDomains.lastError`,
                defaultMessage: `Last error: {message}`,
                description: `Last provider error shown for a custom domain`,
                values: { message: n.last_error },
              }),
            })),
      (t[8] = n.last_error),
      (t[9] = g));
  let _;
  t[10] !== p || t[11] !== m || t[12] !== g
    ? ((_ = (0, Z.jsxs)(`div`, {
        className: `flex min-w-0 flex-col items-end gap-0.5 text-end`,
        children: [p, m, g],
      })),
      (t[10] = p),
      (t[11] = m),
      (t[12] = g),
      (t[13] = _))
    : (_ = t[13]);
  let v;
  t[14] !== n ||
  t[15] !== a ||
  t[16] !== d ||
  t[17] !== c ||
  t[18] !== r ||
  t[19] !== o ||
  t[20] !== i ||
  t[21] !== u
    ? ((v = d
        ? null
        : (0, Z.jsxs)(Z.Fragment, {
            children: [
              (0, Z.jsx)(N, {
                "aria-label": a.formatMessage(
                  {
                    id: `appgenSettings.customDomains.setup.ariaLabel`,
                    defaultMessage: `View DNS setup for {hostname}`,
                    description: `Accessible label for reopening custom domain DNS setup`,
                  },
                  { hostname: n.hostname },
                ),
                color: `ghost`,
                disabled: c,
                size: `icon`,
                onClick: () => {
                  le(i, An, { customDomain: n });
                },
                children: (0, Z.jsx)(A, { asset: Tt }),
              }),
              (0, Z.jsx)(N, {
                "aria-label": a.formatMessage(
                  {
                    id: `appgenSettings.customDomains.refresh.ariaLabel`,
                    defaultMessage: `Refresh {hostname} status`,
                    description: `Accessible label for refreshing a custom domain status`,
                  },
                  { hostname: n.hostname },
                ),
                color: `ghost`,
                disabled: c,
                size: `icon`,
                onClick: () => {
                  let e = n.status,
                    t = H(
                      i,
                      r,
                      ee.CHATGPT_SITES_OPERATION_TYPE_CUSTOM_DOMAIN_REFRESH,
                      { previousStatus: e },
                    );
                  o.mutateAsync(n.id).then(
                    (n) => {
                      t.succeeded({ previousStatus: e, status: n.status });
                    },
                    () => {
                      (t.failed({ previousStatus: e }), u());
                    },
                  );
                },
                children: o.isPending
                  ? (0, Z.jsx)(h, { className: `icon-xs` })
                  : (0, Z.jsx)(A, { asset: ae }),
              }),
            ],
          })),
      (t[14] = n),
      (t[15] = a),
      (t[16] = d),
      (t[17] = c),
      (t[18] = r),
      (t[19] = o),
      (t[20] = i),
      (t[21] = u),
      (t[22] = v))
    : (v = t[22]);
  let y;
  t[23] !== n.hostname || t[24] !== a
    ? ((y = a.formatMessage(
        {
          id: `appgenSettings.customDomains.remove.ariaLabel`,
          defaultMessage: `Remove {hostname}`,
          description: `Accessible label for removing a custom domain`,
        },
        { hostname: n.hostname },
      )),
      (t[23] = n.hostname),
      (t[24] = a),
      (t[25] = y))
    : (y = t[25]);
  let x;
  t[26] !== n || t[27] !== r || t[28] !== i
    ? ((x = () => {
        (F(i, r, `remove`), le(i, Pn, { customDomain: n, projectId: r }));
      }),
      (t[26] = n),
      (t[27] = r),
      (t[28] = i),
      (t[29] = x))
    : (x = t[29]);
  let S;
  t[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, Z.jsx)(A, { asset: Dt })), (t[30] = S))
    : (S = t[30]);
  let C;
  t[31] !== c || t[32] !== y || t[33] !== x
    ? ((C = (0, Z.jsx)(N, {
        "aria-label": y,
        color: `ghost`,
        disabled: c,
        size: `icon`,
        onClick: x,
        children: S,
      })),
      (t[31] = c),
      (t[32] = y),
      (t[33] = x),
      (t[34] = C))
    : (C = t[34]);
  let w;
  t[35] !== C || t[36] !== v
    ? ((w = (0, Z.jsxs)(`div`, {
        className: `flex shrink-0 items-center gap-1`,
        children: [v, C],
      })),
      (t[35] = C),
      (t[36] = v),
      (t[37] = w))
    : (w = t[37]);
  let T;
  return (
    t[38] !== w || t[39] !== _
      ? ((T = (0, Z.jsx)(R, {
          labelWeight: `normal`,
          layout: `split`,
          label: f,
          control: (0, Z.jsxs)(`div`, {
            className: `flex min-w-0 items-center gap-3`,
            children: [_, w],
          }),
        })),
        (t[38] = w),
        (t[39] = _),
        (t[40] = T))
      : (T = t[40]),
    T
  );
}
function An(e) {
  let t = (0, zn.c)(30),
    { customDomain: r, onClose: i } = e,
    a = de(),
    o = Kt(),
    s,
    c;
  t[0] !== r || t[1] !== a
    ? ((s = Fn(r)),
      (c = Nt({
        defaultPrompt: a.formatMessage(
          {
            id: `appgenSettings.customDomains.setupDialog.askChatGptPrompt`,
            defaultMessage: `Help me register {hostname} as the custom domain for my site by adding these DNS records at my domain provider. Use the in-app browser if needed.
{dnsRecords}`,
            description: `Prefilled prompt for a new Sites thread opened from custom-domain DNS setup. It asks Sites to help finish registration at the user's domain provider, using the in-app browser when useful. {hostname} is the exact custom hostname and {dnsRecords} is a newline-separated list of DNS record type, host name, and value.`,
          },
          { dnsRecords: jn(s), hostname: r.hostname },
        ),
        pluginDisplayName: `Sites`,
        pluginId: Ce,
      })),
      (t[0] = r),
      (t[1] = a),
      (t[2] = s),
      (t[3] = c))
    : ((s = t[2]), (c = t[3]));
  let l = c,
    u;
  t[4] === a
    ? (u = t[5])
    : ((u = a.formatMessage({
        id: `appgenSettings.customDomains.setupDialog.close`,
        defaultMessage: `Close custom domain setup`,
        description: `Accessible label for closing the custom domain DNS setup dialog`,
      })),
      (t[4] = a),
      (t[5] = u));
  let d;
  t[6] === i
    ? (d = t[7])
    : ((d = (e) => {
        e || i();
      }),
      (t[6] = i),
      (t[7] = d));
  let f;
  t[8] === i
    ? (f = t[9])
    : ((f = (e) => {
        (e.preventDefault(), i());
      }),
      (t[8] = i),
      (t[9] = f));
  let p;
  t[10] === r.hostname
    ? (p = t[11])
    : ((p = (0, Z.jsx)(Y, {
        className: `contents`,
        children: (0, Z.jsx)(L, {
          id: `appgenSettings.customDomains.setupDialog.title`,
          defaultMessage: `Complete setup for {hostname}`,
          description: `Title for custom domain DNS setup dialog`,
          values: { hostname: r.hostname },
        }),
      })),
      (t[10] = r.hostname),
      (t[11] = p));
  let m;
  t[12] !== l || t[13] !== i || t[14] !== o
    ? ((m = (0, Z.jsx)(n, {
        className: `contents`,
        children: (0, Z.jsx)(L, {
          id: `appgenSettings.customDomains.setupDialog.description`,
          defaultMessage: `Complete your custom domain by copying these values and paste them into the DNS settings at your domain provider. You can also <chatgptLink>ask ChatGPT</chatgptLink> to do it.`,
          description: `Instructions for completing custom domain DNS setup`,
          values: {
            chatgptLink: (e) =>
              (0, Z.jsx)(
                `button`,
                {
                  className: `cursor-interaction border-0 bg-transparent p-0 underline decoration-dotted underline-offset-2`,
                  type: `button`,
                  onClick: () => {
                    (i(),
                      o({
                        activeProject: null,
                        prefillPrompt: l,
                        startInSidebar: !0,
                      }));
                  },
                  children: e,
                },
                `chatgpt-link`,
              ),
          },
        }),
      })),
      (t[12] = l),
      (t[13] = i),
      (t[14] = o),
      (t[15] = m))
    : (m = t[15]);
  let h;
  t[16] !== p || t[17] !== m
    ? ((h = (0, Z.jsx)(x, {
        title: p,
        titleClassName: `truncate pe-8 font-medium`,
        titleSize: `base`,
        subtitle: m,
        subtitleSize: `base`,
        subtitleTone: `secondary`,
        subtitleClassName: `leading-5`,
      })),
      (t[16] = p),
      (t[17] = m),
      (t[18] = h))
    : (h = t[18]);
  let g;
  t[19] === s
    ? (g = t[20])
    : ((g = (0, Z.jsx)(te, { children: (0, Z.jsx)(Mn, { records: s }) })),
      (t[19] = s),
      (t[20] = g));
  let _;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, Z.jsx)(te, {
        children: (0, Z.jsx)(xe, {
          expandSingleButton: !1,
          children: (0, Z.jsx)(N, {
            type: `submit`,
            children: (0, Z.jsx)(L, {
              id: `appgenSettings.customDomains.setupDialog.complete`,
              defaultMessage: `I have added the records at my provider`,
              description: `Button label for completing custom domain DNS setup`,
            }),
          }),
        }),
      })),
      (t[21] = _))
    : (_ = t[21]);
  let v;
  t[22] !== f || t[23] !== h || t[24] !== g
    ? ((v = (0, Z.jsxs)(q, {
        as: `form`,
        className: `gap-3 px-4 py-4`,
        onSubmit: f,
        children: [h, g, _],
      })),
      (t[22] = f),
      (t[23] = h),
      (t[24] = g),
      (t[25] = v))
    : (v = t[25]);
  let y;
  return (
    t[26] !== v || t[27] !== u || t[28] !== d
      ? ((y = (0, Z.jsx)(ke, {
          dialogCloseLabel: u,
          open: !0,
          size: `default`,
          onOpenChange: d,
          children: v,
        })),
        (t[26] = v),
        (t[27] = u),
        (t[28] = d),
        (t[29] = y))
      : (y = t[29]),
    y
  );
}
function jn(e) {
  return e.map((e) => [e.type, e.name, e.value].join(` `)).join(`
`);
}
function Mn(e) {
  let t = (0, zn.c)(11),
    { records: n } = e,
    r = de();
  if (n.length === 0) return null;
  let i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, Z.jsxs)(`colgroup`, {
        className: `max-sm:hidden`,
        children: [
          (0, Z.jsx)(`col`, { className: `w-[72px]` }),
          (0, Z.jsx)(`col`, { className: `w-[40%]` }),
          (0, Z.jsx)(`col`, {}),
        ],
      })),
      (t[0] = i))
    : (i = t[0]);
  let a;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, Z.jsx)(`th`, {
        className: `px-0 py-1 text-start font-normal`,
        scope: `col`,
        children: (0, Z.jsx)(L, {
          id: `appgenSettings.customDomains.dns.type`,
          defaultMessage: `Type`,
          description: `DNS record table type column`,
        }),
      })),
      (t[1] = a))
    : (a = t[1]);
  let o;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Z.jsx)(`th`, {
        className: `px-0 py-1 text-start font-normal`,
        scope: `col`,
        children: (0, Z.jsx)(L, {
          id: `appgenSettings.customDomains.dns.hostname`,
          defaultMessage: `Host name`,
          description: `DNS record table host name column`,
        }),
      })),
      (t[2] = o))
    : (o = t[2]);
  let c;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, Z.jsx)(`thead`, {
        className: `max-sm:sr-only`,
        children: (0, Z.jsxs)(`tr`, {
          className: `h-7 border-b border-default text-sm font-normal text-tertiary`,
          children: [
            a,
            o,
            (0, Z.jsx)(`th`, {
              className: `px-0 py-1 text-start font-normal`,
              scope: `col`,
              children: (0, Z.jsx)(L, {
                id: `appgenSettings.customDomains.dns.value`,
                defaultMessage: `Value`,
                description: `DNS record table value column`,
              }),
            }),
          ],
        }),
      })),
      (t[3] = c))
    : (c = t[3]);
  let l;
  if (t[4] !== r || t[5] !== n) {
    let e;
    (t[7] === r
      ? (e = t[8])
      : ((e = (e) =>
          (0, Z.jsxs)(
            `tr`,
            {
              className: `h-7 border-b border-default text-sm text-default last:border-b-0 max-sm:block`,
              children: [
                (0, Z.jsx)(`td`, {
                  className: `px-0 py-1 text-secondary max-sm:hidden`,
                  children: e.type,
                }),
                (0, Z.jsx)(`td`, {
                  className: `px-0 py-1 max-sm:block`,
                  children: (0, Z.jsxs)(`div`, {
                    className: `flex min-w-0 items-center justify-between gap-2`,
                    children: [
                      (0, Z.jsx)(`span`, {
                        className: `me-1 hidden text-tertiary max-sm:inline`,
                        children: e.type,
                      }),
                      (0, Z.jsx)(`div`, {
                        className: `min-w-0 truncate`,
                        children: e.name,
                      }),
                      (0, Z.jsx)(M, {
                        ariaLabel: r.formatMessage(
                          {
                            id: `appgenSettings.customDomains.dns.copyHostname`,
                            defaultMessage: `Copy {type} DNS host name for {name}`,
                            description: `Accessible label for copying one DNS record host name. {type} is the DNS record type and {name} is the record host name.`,
                          },
                          { name: e.name, type: e.type },
                        ),
                        buttonText: !0,
                        className: `h-auto shrink-0 rounded-full! border! border-default! px-2 py-0.5 text-sm text-default`,
                        showIcon: !1,
                        onCopy: (t) => s(e.name, t),
                      }),
                    ],
                  }),
                }),
                (0, Z.jsx)(`td`, {
                  className: `px-0 py-1 max-sm:block`,
                  children: (0, Z.jsxs)(`div`, {
                    className: `flex min-w-0 items-center justify-between gap-2`,
                    children: [
                      (0, Z.jsx)(`div`, {
                        className: `min-w-0 truncate`,
                        children: e.value,
                      }),
                      (0, Z.jsx)(M, {
                        ariaLabel: r.formatMessage(
                          {
                            id: `appgenSettings.customDomains.dns.copyValueForRecord`,
                            defaultMessage: `Copy {type} DNS value for {name}`,
                            description: `Accessible label for copying one DNS record value. {type} is the DNS record type and {name} is the record host name.`,
                          },
                          { name: e.name, type: e.type },
                        ),
                        buttonText: !0,
                        className: `h-auto shrink-0 rounded-full! border! border-default! px-2 py-0.5 text-sm text-default`,
                        showIcon: !1,
                        onCopy: (t) => s(e.value, t),
                      }),
                    ],
                  }),
                }),
              ],
            },
            e.id,
          )),
        (t[7] = r),
        (t[8] = e)),
      (l = n.map(e)),
      (t[4] = r),
      (t[5] = n),
      (t[6] = l));
  } else l = t[6];
  let u;
  return (
    t[9] === l
      ? (u = t[10])
      : ((u = (0, Z.jsx)(`div`, {
          className: `overflow-hidden`,
          children: (0, Z.jsxs)(`table`, {
            className: `w-full table-fixed border-collapse`,
            children: [i, c, (0, Z.jsx)(`tbody`, { children: l })],
          }),
        })),
        (t[9] = l),
        (t[10] = u)),
    u
  );
}
function Nn(e) {
  let t = (0, zn.c)(51),
    { onClose: r, projectId: i } = e,
    a = tt(b),
    o = Ae($e, i),
    s = de(),
    [c, l] = (0, Bn.useState)(``),
    [u, d] = (0, Bn.useState)(null),
    f;
  t[0] === c ? (f = t[1]) : ((f = c.trim()), (t[0] = c), (t[1] = f));
  let m = f,
    h = m.length === 0 || o.isPending,
    g;
  t[2] !== s || t[3] !== a
    ? ((g = function (e) {
        a.get(Te).danger(
          s.formatMessage({
            id: `appgenSettings.customDomains.addDialog.error`,
            defaultMessage: `Unable to add domain`,
            description: `Error toast shown when adding a custom domain fails`,
          }),
          {
            description: p(e)
              ? (0, Z.jsx)(L, {
                  id: `appgenSettings.customDomains.addDialog.publishRequired`,
                  defaultMessage: `Publish this site before adding a custom domain`,
                  description: `Guidance shown when adding a custom domain fails because the Site has not been published yet`,
                })
              : void 0,
            errorAnalytics: {
              toastId: `sites_settings_custom_domain_add_error`,
            },
          },
        );
      }),
      (t[2] = s),
      (t[3] = a),
      (t[4] = g))
    : (g = t[4]);
  let _ = g;
  if (u != null) {
    let e;
    return (
      t[5] !== u || t[6] !== r
        ? ((e = (0, Z.jsx)(An, { customDomain: u, onClose: r })),
          (t[5] = u),
          (t[6] = r),
          (t[7] = e))
        : (e = t[7]),
      e
    );
  }
  let v = o.isPending,
    y = !o.isPending,
    S;
  t[8] !== o.isPending || t[9] !== r
    ? ((S = (e) => {
        !e && !o.isPending && r();
      }),
      (t[8] = o.isPending),
      (t[9] = r),
      (t[10] = S))
    : (S = t[10]);
  let C;
  t[11] !== o ||
  t[12] !== h ||
  t[13] !== i ||
  t[14] !== a ||
  t[15] !== _ ||
  t[16] !== m
    ? ((C = (e) => {
        if ((e.preventDefault(), h)) return;
        let t = H(a, i, ee.CHATGPT_SITES_OPERATION_TYPE_CUSTOM_DOMAIN_ADD);
        o.mutateAsync({ hostname: m }).then(
          (e) => {
            (t.succeeded({ status: e.status }), d(e));
          },
          (e) => {
            (t.failed(), _(e));
          },
        );
      }),
      (t[11] = o),
      (t[12] = h),
      (t[13] = i),
      (t[14] = a),
      (t[15] = _),
      (t[16] = m),
      (t[17] = C))
    : (C = t[17]);
  let w;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, Z.jsx)(Y, {
        className: `contents`,
        children: (0, Z.jsx)(L, {
          id: `appgenSettings.customDomains.addDialog.title`,
          defaultMessage: `Add custom domain`,
          description: `Title for custom domain add dialog`,
        }),
      })),
      (t[18] = w))
    : (w = t[18]);
  let T;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, Z.jsx)(x, {
        title: w,
        titleClassName: `truncate pe-8`,
        subtitle: (0, Z.jsx)(n, {
          className: `contents`,
          children: (0, Z.jsx)(L, {
            id: `appgenSettings.customDomains.addDialog.description`,
            defaultMessage: `To use this feature, you need to own a domain and be able to manage its DNS records`,
            description: `Description for custom domain add dialog`,
          }),
        }),
      })),
      (t[19] = T))
    : (T = t[19]);
  let E;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, Z.jsx)(`span`, {
        className: `text-sm font-medium text-default`,
        children: (0, Z.jsx)(L, {
          id: `appgenSettings.customDomains.addDialog.inputLabel`,
          defaultMessage: `Custom domain`,
          description: `Label for custom domain input`,
        }),
      })),
      (t[20] = E))
    : (E = t[20]);
  let D;
  t[21] === s
    ? (D = t[22])
    : ((D = s.formatMessage({
        id: `appgenSettings.customDomains.addDialog.inputAriaLabel`,
        defaultMessage: `Custom domain`,
        description: `Accessible label for custom domain input`,
      })),
      (t[21] = s),
      (t[22] = D));
  let O = o.isPending,
    k;
  t[23] === s
    ? (k = t[24])
    : ((k = s.formatMessage({
        id: `appgenSettings.customDomains.addDialog.placeholder`,
        defaultMessage: `www.example.com`,
        description: `Placeholder for custom domain input`,
      })),
      (t[23] = s),
      (t[24] = k));
  let A;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (e) => {
        l(e.target.value);
      }),
      (t[25] = A))
    : (A = t[25]);
  let j;
  t[26] !== o.isPending || t[27] !== c || t[28] !== D || t[29] !== k
    ? ((j = (0, Z.jsx)(te, {
        children: (0, Z.jsxs)(`label`, {
          className: `flex flex-col gap-1.5`,
          children: [
            E,
            (0, Z.jsx)(Gt, {
              variant: `code`,
              "aria-label": D,
              autoFocus: !0,
              disabled: O,
              placeholder: k,
              spellCheck: !1,
              type: `text`,
              value: c,
              onChange: A,
            }),
          ],
        }),
      })),
      (t[26] = o.isPending),
      (t[27] = c),
      (t[28] = D),
      (t[29] = k),
      (t[30] = j))
    : (j = t[30]);
  let M;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, Z.jsx)(L, {
        id: `appgenSettings.customDomains.addDialog.cancel`,
        defaultMessage: `Cancel`,
        description: `Cancel button label for custom domain add dialog`,
      })),
      (t[31] = M))
    : (M = t[31]);
  let P;
  t[32] !== o.isPending || t[33] !== r
    ? ((P = (0, Z.jsx)(N, {
        color: `ghost`,
        disabled: o.isPending,
        type: `button`,
        onClick: r,
        children: M,
      })),
      (t[32] = o.isPending),
      (t[33] = r),
      (t[34] = P))
    : (P = t[34]);
  let F;
  t[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, Z.jsx)(L, {
        id: `appgenSettings.customDomains.addDialog.submit`,
        defaultMessage: `Add domain`,
        description: `Submit button label for custom domain add dialog`,
      })),
      (t[35] = F))
    : (F = t[35]);
  let I;
  t[36] !== o.isPending || t[37] !== h
    ? ((I = (0, Z.jsx)(N, {
        disabled: h,
        loading: o.isPending,
        type: `submit`,
        children: F,
      })),
      (t[36] = o.isPending),
      (t[37] = h),
      (t[38] = I))
    : (I = t[38]);
  let R;
  t[39] !== P || t[40] !== I
    ? ((R = (0, Z.jsx)(te, {
        children: (0, Z.jsxs)(xe, { children: [P, I] }),
      })),
      (t[39] = P),
      (t[40] = I),
      (t[41] = R))
    : (R = t[41]);
  let z;
  t[42] !== j || t[43] !== R || t[44] !== C
    ? ((z = (0, Z.jsxs)(q, {
        as: `form`,
        className: `gap-4 px-4 py-3`,
        onSubmit: C,
        children: [T, j, R],
      })),
      (t[42] = j),
      (t[43] = R),
      (t[44] = C),
      (t[45] = z))
    : (z = t[45]);
  let B;
  return (
    t[46] !== o.isPending || t[47] !== z || t[48] !== y || t[49] !== S
      ? ((B = (0, Z.jsx)(ke, {
          open: !0,
          shouldIgnoreClickOutside: v,
          showDialogClose: y,
          size: `compact`,
          onOpenChange: S,
          children: z,
        })),
        (t[46] = o.isPending),
        (t[47] = z),
        (t[48] = y),
        (t[49] = S),
        (t[50] = B))
      : (B = t[50]),
    B
  );
}
function Pn(e) {
  let t = (0, zn.c)(38),
    { customDomain: r, onClose: i, projectId: a } = e,
    o = tt(b),
    s = Ae(Me, a),
    c = de(),
    l;
  t[0] !== c || t[1] !== o
    ? ((l = function () {
        o.get(Te).danger(
          c.formatMessage({
            id: `appgenSettings.customDomains.removeDialog.error`,
            defaultMessage: `Unable to remove domain`,
            description: `Error toast shown when removing a custom domain fails`,
          }),
          {
            errorAnalytics: {
              toastId: `sites_settings_custom_domain_remove_error`,
            },
          },
        );
      }),
      (t[0] = c),
      (t[1] = o),
      (t[2] = l))
    : (l = t[2]);
  let u = l,
    d = !s.isPending,
    f;
  t[3] !== i || t[4] !== s.isPending
    ? ((f = (e) => {
        !e && !s.isPending && i();
      }),
      (t[3] = i),
      (t[4] = s.isPending),
      (t[5] = f))
    : (f = t[5]);
  let p;
  t[6] !== r.id ||
  t[7] !== r.status ||
  t[8] !== i ||
  t[9] !== a ||
  t[10] !== s ||
  t[11] !== o ||
  t[12] !== u
    ? ((p = (e) => {
        if ((e.preventDefault(), s.isPending)) return;
        let t = r.status,
          n = H(o, a, ee.CHATGPT_SITES_OPERATION_TYPE_CUSTOM_DOMAIN_REMOVE, {
            previousStatus: t,
          });
        s.mutateAsync(r.id).then(
          (e) => {
            (n.succeeded({ previousStatus: t, status: e.status }), i());
          },
          () => {
            (n.failed({ previousStatus: t }), u());
          },
        );
      }),
      (t[6] = r.id),
      (t[7] = r.status),
      (t[8] = i),
      (t[9] = a),
      (t[10] = s),
      (t[11] = o),
      (t[12] = u),
      (t[13] = p))
    : (p = t[13]);
  let m;
  t[14] === r.hostname
    ? (m = t[15])
    : ((m = (0, Z.jsx)(Y, {
        className: `contents`,
        children: (0, Z.jsx)(L, {
          id: `appgenSettings.customDomains.removeDialog.title`,
          defaultMessage: `Remove {hostname}?`,
          description: `Title for custom domain removal dialog`,
          values: { hostname: r.hostname },
        }),
      })),
      (t[14] = r.hostname),
      (t[15] = m));
  let h;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, Z.jsx)(n, {
        className: `contents`,
        children: (0, Z.jsx)(L, {
          id: `appgenSettings.customDomains.removeDialog.description`,
          defaultMessage: `Visitors will no longer be able to use this domain for the site`,
          description: `Description for custom domain removal dialog`,
        }),
      })),
      (t[16] = h))
    : (h = t[16]);
  let g;
  t[17] === m
    ? (g = t[18])
    : ((g = (0, Z.jsx)(x, {
        title: m,
        titleClassName: `truncate pe-8`,
        subtitle: h,
      })),
      (t[17] = m),
      (t[18] = g));
  let _;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, Z.jsx)(L, {
        id: `appgenSettings.customDomains.removeDialog.cancel`,
        defaultMessage: `Cancel`,
        description: `Cancel button label for custom domain removal dialog`,
      })),
      (t[19] = _))
    : (_ = t[19]);
  let v;
  t[20] !== i || t[21] !== s.isPending
    ? ((v = (0, Z.jsx)(N, {
        color: `ghost`,
        disabled: s.isPending,
        type: `button`,
        onClick: i,
        children: _,
      })),
      (t[20] = i),
      (t[21] = s.isPending),
      (t[22] = v))
    : (v = t[22]);
  let y;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, Z.jsx)(L, {
        id: `appgenSettings.customDomains.removeDialog.submit`,
        defaultMessage: `Remove`,
        description: `Confirm button label for custom domain removal dialog`,
      })),
      (t[23] = y))
    : (y = t[23]);
  let S;
  t[24] === s.isPending
    ? (S = t[25])
    : ((S = (0, Z.jsx)(N, {
        color: `danger`,
        loading: s.isPending,
        type: `submit`,
        children: y,
      })),
      (t[24] = s.isPending),
      (t[25] = S));
  let C;
  t[26] !== S || t[27] !== v
    ? ((C = (0, Z.jsx)(te, {
        children: (0, Z.jsxs)(xe, { children: [v, S] }),
      })),
      (t[26] = S),
      (t[27] = v),
      (t[28] = C))
    : (C = t[28]);
  let w;
  t[29] !== C || t[30] !== p || t[31] !== g
    ? ((w = (0, Z.jsxs)(q, {
        as: `form`,
        className: `gap-4 px-4 py-3`,
        onSubmit: p,
        children: [g, C],
      })),
      (t[29] = C),
      (t[30] = p),
      (t[31] = g),
      (t[32] = w))
    : (w = t[32]);
  let T;
  return (
    t[33] !== s.isPending || t[34] !== w || t[35] !== d || t[36] !== f
      ? ((T = (0, Z.jsx)(ke, {
          open: !0,
          shouldIgnoreClickOutside: s.isPending,
          showDialogClose: d,
          size: `compact`,
          onOpenChange: f,
          children: w,
        })),
        (t[33] = s.isPending),
        (t[34] = w),
        (t[35] = d),
        (t[36] = f),
        (t[37] = T))
      : (T = t[37]),
    T
  );
}
function Fn(e) {
  return [
    ...In(e),
    ...e.validation_records.flatMap((e, t) => {
      let n = Ln(e.record_type),
        r = Ln(e.name),
        i = Ln(e.value);
      return n == null || r == null || i == null
        ? []
        : [{ id: `validation:${t}:${n}:${r}`, name: r, type: n, value: i }];
    }),
  ];
}
function In(e) {
  return Rn(e.hostname) && e.apex_proxy_ipv4_targets.length > 0
    ? e.apex_proxy_ipv4_targets.map((e, t) => ({
        id: `apex:${t}:${e}`,
        name: `@`,
        type: `A`,
        value: e,
      }))
    : e.cname_target == null
      ? e.apex_proxy_ipv4_targets.map((t, n) => ({
          id: `apex:${n}:${t}`,
          name: e.hostname,
          type: `A`,
          value: t,
        }))
      : [
          {
            id: `cname`,
            name: e.hostname,
            type: `CNAME`,
            value: e.cname_target,
          },
        ];
}
function Ln(e) {
  let t = e?.trim();
  return t == null || t.length === 0 ? null : t;
}
function Rn(e) {
  let t = pe(e, { allowPrivateDomains: !0 });
  return t.domain != null && t.domain.toLowerCase() === e.toLowerCase();
}
var zn, Bn, Z;
function Vn() {
  return (Vn = e(() => {
    ((zn = ft()),
      v(),
      c(),
      fe(),
      Ve(),
      (Bn = J()),
      B(),
      St(),
      re(),
      ue(),
      pt(),
      Ee(),
      ce(),
      yt(),
      O(),
      D(),
      Rt(),
      ge(),
      Ot(),
      At(),
      lt(),
      k(),
      y(),
      Dn(),
      ye(),
      Ze(),
      bt(),
      (Z = Be()));
  }))();
}
function Hn(e) {
  return {
    entries: e.entries.map(({ is_secret: e, key: t, value: n }) =>
      e
        ? {
            isSecret: !0,
            key: t,
            keyInputDisabledWhileValue: Jn,
            previousKey: t,
            value: Jn,
          }
        : { isSecret: !1, key: t, previousKey: t, value: n ?? `` },
    ),
  };
}
function Un(e, t) {
  if (Wn(t) != null) return null;
  let n = new Set(t.entries.map((e) => (Kn(e) ? e.previousKey : e.key)));
  return {
    remove: e.entries.filter(({ key: e }) => !n.has(e)).map(({ key: e }) => e),
    set_values: t.entries
      .filter((t) => !Kn(t) && qn(e, t))
      .map((e) => ({
        is_secret: e.isSecret,
        key: e.key,
        type: `envvar`,
        value: e.value,
      })),
  };
}
function Wn(e) {
  let t = e.entries.map(({ key: e }) => e);
  return t.some((e) => e.trim().length === 0)
    ? `missing-key`
    : new Set(t).size === t.length
      ? e.entries.some(
          (e) =>
            !e.isSecret &&
            e.keyInputDisabledWhileValue != null &&
            e.previousKey != null &&
            (e.value === Jn || e.value === ``),
        )
        ? `stored-secret-needs-value`
        : null
      : `duplicate-key`;
}
function Gn(e, t, n, r) {
  let i = Hn(n);
  return {
    entries: [
      ...e.entries.flatMap((e) => {
        let n = t.entries.find((t) =>
            e.previousKey == null
              ? t.key === e.key
              : t.previousKey === e.previousKey,
          ),
          a = i.entries.find(({ key: e }) => e === n?.key);
        return !r?.has(e.previousKey ?? e.key) &&
          e.key === n?.key &&
          e.value === n.value &&
          e.isSecret === n.isSecret
          ? a == null
            ? []
            : [a]
          : [{ ...e, previousKey: a?.key ?? e.previousKey }];
      }),
      ...i.entries.filter(
        ({ key: n }) =>
          !r?.has(n) &&
          !t.entries.some((e) => e.key === n) &&
          !e.entries.some((e) => e.key === n),
      ),
    ],
  };
}
function Kn(e) {
  return (
    e.isSecret &&
    e.keyInputDisabledWhileValue != null &&
    e.previousKey != null &&
    (e.value === Jn || e.value === ``)
  );
}
function qn(e, t) {
  let n = e.entries.find((e) => e.key === (t.previousKey ?? t.key));
  return (
    n == null ||
    n.is_secret !== t.isSecret ||
    n.key !== t.key ||
    n.value !== t.value
  );
}
var Jn;
function Yn() {
  return (Yn = e(() => {
    Jn = `<REDACTED>`;
  }))();
}
function Xn(e, t, n = !1) {
  let r = e ?? t,
    i = r.trim();
  return {
    isInvalid: e != null && i.length === 0,
    title: r,
    update: e != null && i.length > 0 && (i !== t || n) ? { title: i } : null,
  };
}
function Zn(e) {
  let t = (0, Qn.c)(12),
    { liveUrl: n, title: r } = e,
    a;
  t[0] === n ? (a = t[1]) : ((a = jt(n)), (t[0] = n), (t[1] = a));
  let o = a,
    s;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, $n.jsx)(`span`, {
        className: `flex size-10 shrink-0 items-center justify-center`,
        children: (0, $n.jsx)(i, { className: `icon-md` }),
      })),
      (t[2] = s))
    : (s = t[2]);
  let c;
  t[3] === r
    ? (c = t[4])
    : ((c = (0, $n.jsx)(`div`, {
        className: `truncate text-sm font-medium text-default`,
        children: r,
      })),
      (t[3] = r),
      (t[4] = c));
  let l;
  t[5] === o
    ? (l = t[6])
    : ((l =
        o ??
        (0, $n.jsx)(L, {
          id: `appgenShareDialog.site.notPublished`,
          defaultMessage: `Not published yet`,
          description: `Label in a Site card for a site without a published URL`,
        })),
      (t[5] = o),
      (t[6] = l));
  let u;
  t[7] === l
    ? (u = t[8])
    : ((u = (0, $n.jsx)(`div`, {
        className: `truncate text-xs text-tertiary`,
        children: l,
      })),
      (t[7] = l),
      (t[8] = u));
  let d;
  return (
    t[9] !== c || t[10] !== u
      ? ((d = (0, $n.jsxs)(`div`, {
          className: `flex items-center gap-3 rounded-lg bg-secondary-soft p-3`,
          children: [
            s,
            (0, $n.jsxs)(`div`, {
              className: `flex min-w-0 flex-1 flex-col gap-0.5`,
              children: [c, u],
            }),
          ],
        })),
        (t[9] = c),
        (t[10] = u),
        (t[11] = d))
      : (d = t[11]),
    d
  );
}
var Qn, $n;
function er() {
  return (er = e(() => {
    ((Qn = ft()), B(), ve(), Lt(), ($n = Be()));
  }))();
}
function tr(e, t, n) {
  let r = nr(n),
    i = r[0];
  return i == null
    ? null
    : [...e.map((e, n) => (n === t ? { ...e, ...i } : e)), ...r.slice(1)];
}
function nr(e) {
  let t = [];
  for (let n of e.split(/\r?\n/)) {
    let e = n.trim();
    if (e.length === 0 || e.startsWith(`#`) || e.startsWith(`;`)) continue;
    e.startsWith(`export `) && (e = e.slice(7).trim());
    let r = rr(e, `#`, (t) => e[t - 1]?.trim() === ``);
    if ((r !== -1 && (e = e.slice(0, r).trim()), e.length === 0)) continue;
    let i = rr(e, `=`);
    if (i === -1) continue;
    let a = e.slice(0, i).trim();
    a.length !== 0 && t.push({ key: a, value: ir(e.slice(i + 1).trim()) });
  }
  return t;
}
function rr(e, t, n = () => !0) {
  let r = !1,
    i = !1,
    a = !1;
  for (let o = 0; o < e.length; o += 1) {
    let s = e[o];
    if (r) {
      r = !1;
      continue;
    }
    if (s === `\\`) {
      r = !0;
      continue;
    }
    if (s === `'` && !i) {
      a = !a;
      continue;
    }
    if (s === `"` && !a) {
      i = !i;
      continue;
    }
    if (s === t && !a && !i && n(o)) return o;
  }
  return -1;
}
function ir(e) {
  return (e.startsWith(`"`) && e.endsWith(`"`)) ||
    (e.startsWith(`'`) && e.endsWith(`'`))
    ? e.slice(1, -1)
    : e;
}
function ar(e) {
  let t = (0, sr.c)(24),
    {
      disabled: n,
      isSaving: r,
      entries: i,
      onChange: a,
      onAdd: o,
      onCommit: s,
    } = e,
    c = n !== void 0 && n,
    l = r !== void 0 && r,
    u = i.length === 0,
    d = u ? `border-b border-subtle pb-1` : void 0,
    f;
  t[0] !== i || t[1] !== o || t[2] !== a
    ? ((f = () => {
        (a([...i, { isSecret: !1, key: ``, value: `` }]), o?.());
      }),
      (t[0] = i),
      (t[1] = o),
      (t[2] = a),
      (t[3] = f))
    : (f = t[3]);
  let p, m;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, Q.jsx)(A, { "aria-hidden": !1, asset: Et })),
      (m = (0, Q.jsx)(L, {
        id: `appgenSettings.environmentVariables.add`,
        defaultMessage: `Add variable`,
        description: `Button label to add a site environment variable`,
      })),
      (t[4] = p),
      (t[5] = m))
    : ((p = t[4]), (m = t[5]));
  let h;
  t[6] !== c || t[7] !== f
    ? ((h = (0, Q.jsxs)(N, {
        color: `outlineSurface`,
        disabled: c,
        size: `toolbar`,
        onClick: f,
        children: [p, m],
      })),
      (t[6] = c),
      (t[7] = f),
      (t[8] = h))
    : (h = t[8]);
  let g;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, Q.jsx)(L, {
        id: `appgenSettings.environmentVariables.description.v2`,
        defaultMessage: `Add API keys and other environment variables your site needs`,
        description: `Supporting text in a site's Environment variables settings section. Explains that users can add API keys and other environment variables needed by their site.`,
      })),
      (t[9] = g))
    : (g = t[9]);
  let _;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, Q.jsx)(`span`, {
        className: `text-base`,
        children: (0, Q.jsx)(L, {
          id: `appgenSettings.environmentVariables.title`,
          defaultMessage: `Environment variables`,
          description: `Heading for site environment variable settings`,
        }),
      })),
      (t[10] = _))
    : (_ = t[10]);
  let v;
  t[11] === h
    ? (v = t[12])
    : ((v = (0, Q.jsx)(It.Header, { actions: h, subtitle: g, title: _ })),
      (t[11] = h),
      (t[12] = v));
  let y;
  t[13] !== c ||
  t[14] !== i ||
  t[15] !== u ||
  t[16] !== l ||
  t[17] !== a ||
  t[18] !== s
    ? ((y = u
        ? null
        : (0, Q.jsx)(It.Content, {
            children: (0, Q.jsx)(he, {
              variant: `flat`,
              children: (0, Q.jsxs)(`div`, {
                className: `grid grid-cols-12 items-center gap-x-2 gap-y-2 p-4`,
                children: [
                  (0, Q.jsxs)(`div`, {
                    className: `contents text-xs font-medium text-codex-description select-none`,
                    children: [
                      (0, Q.jsx)(`div`, {
                        className: `col-span-5`,
                        children: (0, Q.jsx)(L, {
                          id: `envEntrySettingsGroup.key.label`,
                          defaultMessage: `Key`,
                          description: `Column label for environment variable keys`,
                        }),
                      }),
                      (0, Q.jsx)(`div`, {
                        className: `col-span-5`,
                        children: (0, Q.jsx)(L, {
                          id: `envEntrySettingsGroup.value.label`,
                          defaultMessage: `Value`,
                          description: `Column label for environment variable values`,
                        }),
                      }),
                      (0, Q.jsx)(`div`, {
                        className: `col-span-1`,
                        children: (0, Q.jsx)(L, {
                          id: `envEntrySettingsGroup.secret.label`,
                          defaultMessage: `Secret`,
                          description: `Column label for environment variable secret toggles`,
                        }),
                      }),
                      (0, Q.jsx)(`span`, {
                        "aria-hidden": `true`,
                        className: `col-span-1`,
                      }),
                    ],
                  }),
                  i.map((e, t) =>
                    (0, Q.jsx)(
                      or,
                      {
                        disabled:
                          c || (l && e.keyInputDisabledWhileValue != null),
                        entry: e,
                        rowNumber: t + 1,
                        onCommit: s,
                        onChange: (e, n) => {
                          (a(i.map((n, r) => (r === t ? e : n))), n && s?.());
                        },
                        onKeyPaste: (n) => {
                          let r = tr(
                            i,
                            t,
                            n.clipboardData.getData(`text/plain`),
                          );
                          r != null &&
                            (n.preventDefault(),
                            a(
                              r.map((t, n) => ({
                                ...t,
                                isSecret: i[n]?.isSecret ?? e.isSecret,
                              })),
                            ));
                        },
                        onRemove: () => {
                          (a(i.filter((e, n) => n !== t)), s?.());
                        },
                      },
                      t,
                    ),
                  ),
                ],
              }),
            }),
          })),
      (t[13] = c),
      (t[14] = i),
      (t[15] = u),
      (t[16] = l),
      (t[17] = a),
      (t[18] = s),
      (t[19] = y))
    : (y = t[19]);
  let b;
  return (
    t[20] !== v || t[21] !== y || t[22] !== d
      ? ((b = (0, Q.jsxs)(It, { className: d, children: [v, y] })),
        (t[20] = v),
        (t[21] = y),
        (t[22] = d),
        (t[23] = b))
      : (b = t[23]),
    b
  );
}
function or(e) {
  let t = (0, sr.c)(54),
    {
      disabled: n,
      entry: r,
      onChange: i,
      onKeyPaste: a,
      onCommit: o,
      onRemove: s,
      rowNumber: c,
    } = e,
    l = de(),
    u = (0, cr.useRef)(!1),
    d =
      r.isSecret && r.previousKey != null
        ? r.keyInputDisabledWhileValue
        : void 0,
    f = d != null,
    p;
  t[0] !== r || t[1] !== i || t[2] !== o || t[3] !== d
    ? ((p = (e) => {
        (e.relatedTarget instanceof Node &&
          e.currentTarget.contains(e.relatedTarget)) ||
          (d != null && r.value === `` && i({ ...r, value: d }), o?.());
      }),
      (t[0] = r),
      (t[1] = i),
      (t[2] = o),
      (t[3] = d),
      (t[4] = p))
    : (p = t[4]);
  let m;
  t[5] === o
    ? (m = t[6])
    : ((m = (e) => {
        o != null &&
          e.key === `Enter` &&
          !e.nativeEvent.isComposing &&
          e.nativeEvent.keyCode !== 229 &&
          e.target instanceof HTMLInputElement &&
          (e.preventDefault(), o());
      }),
      (t[5] = o),
      (t[6] = m));
  let h;
  t[7] === l
    ? (h = t[8])
    : ((h = l.formatMessage({
        id: `envEntrySettingsGroup.key.ariaLabel`,
        defaultMessage: `Key`,
        description: `Accessible label for an environment variable or secret key input`,
      })),
      (t[7] = l),
      (t[8] = h));
  let g = n || f,
    _;
  t[9] === l
    ? (_ = t[10])
    : ((_ = l.formatMessage({
        id: `envEntrySettingsGroup.key.placeholder`,
        defaultMessage: `Key`,
        description: `Placeholder for an environment variable or secret key input`,
      })),
      (t[9] = l),
      (t[10] = _));
  let v;
  t[11] !== r || t[12] !== i
    ? ((v = (e) => {
        i({ ...r, key: e.target.value });
      }),
      (t[11] = r),
      (t[12] = i),
      (t[13] = v))
    : (v = t[13]);
  let y;
  t[14] !== r.key ||
  t[15] !== a ||
  t[16] !== h ||
  t[17] !== g ||
  t[18] !== _ ||
  t[19] !== v
    ? ((y = (0, Q.jsx)(`div`, {
        className: `col-span-5`,
        children: (0, Q.jsx)(Gt, {
          variant: `code`,
          "aria-label": h,
          disabled: g,
          placeholder: _,
          value: r.key,
          onPaste: a,
          onChange: v,
        }),
      })),
      (t[14] = r.key),
      (t[15] = a),
      (t[16] = h),
      (t[17] = g),
      (t[18] = _),
      (t[19] = v),
      (t[20] = y))
    : (y = t[20]);
  let b;
  t[21] !== n ||
  t[22] !== r ||
  t[23] !== l ||
  t[24] !== f ||
  t[25] !== i ||
  t[26] !== d
    ? ((b = (0, Q.jsx)(`div`, {
        className: `col-span-5`,
        children:
          d != null && r.value === d
            ? (0, Q.jsx)(N, {
                ref: (e) => {
                  e != null && u.current && ((u.current = !1), e.focus());
                },
                "aria-label": l.formatMessage(
                  {
                    id: `envEntrySettingsGroup.replaceSecret.ariaLabel`,
                    defaultMessage: `Replace secret value for {key}`,
                    description: `Accessible label for the button that opens an empty password input to replace a saved site secret. The key is the environment variable name.`,
                  },
                  { key: r.key },
                ),
                color: `outline`,
                disabled: n,
                size: `toolbar`,
                onClick: () => i({ ...r, value: `` }),
                children: (0, Q.jsx)(L, {
                  id: `envEntrySettingsGroup.replaceSecret`,
                  defaultMessage: `Replace secret`,
                  description: `Button label for replacing a saved site environment variable whose secret value cannot be viewed`,
                }),
              })
            : (0, Q.jsx)(Gt, {
                autoComplete: r.isSecret ? `new-password` : `off`,
                autoFocus: f,
                variant: `code`,
                "aria-label": l.formatMessage({
                  id: `envEntrySettingsGroup.value.ariaLabel`,
                  defaultMessage: `Value`,
                  description: `Accessible label for an environment variable or secret value input`,
                }),
                disabled: n,
                placeholder: l.formatMessage({
                  id: `envEntrySettingsGroup.value.placeholder`,
                  defaultMessage: `Value`,
                  description: `Placeholder for an environment variable or secret value input`,
                }),
                type: r.isSecret ? `password` : `text`,
                value: r.value,
                onChange: (e) => {
                  i({ ...r, value: e.target.value });
                },
                onKeyDown: (e) => {
                  e.key === `Escape` &&
                    d != null &&
                    (e.preventDefault(),
                    e.stopPropagation(),
                    (u.current = !0),
                    i({ ...r, value: d }));
                },
              }),
      })),
      (t[21] = n),
      (t[22] = r),
      (t[23] = l),
      (t[24] = f),
      (t[25] = i),
      (t[26] = d),
      (t[27] = b))
    : (b = t[27]);
  let x;
  t[28] !== r.key || t[29] !== l || t[30] !== c
    ? ((x =
        r.key === ``
          ? l.formatMessage(
              {
                id: `envEntrySettingsGroup.secret.unnamedAriaLabel`,
                defaultMessage: `Treat environment variable {rowNumber} as a secret`,
                description: `Accessible label for marking an unnamed environment variable as secret`,
              },
              { rowNumber: c },
            )
          : l.formatMessage(
              {
                id: `envEntrySettingsGroup.secret.namedAriaLabel`,
                defaultMessage: `Treat {key} as a secret`,
                description: `Accessible label for marking a named environment variable as secret`,
              },
              { key: r.key },
            )),
      (t[28] = r.key),
      (t[29] = l),
      (t[30] = c),
      (t[31] = x))
    : (x = t[31]);
  let S = n || f,
    C;
  t[32] !== r || t[33] !== i
    ? ((C = (e) => {
        i({ ...r, isSecret: e }, !0);
      }),
      (t[32] = r),
      (t[33] = i),
      (t[34] = C))
    : (C = t[34]);
  let w;
  t[35] !== r.isSecret || t[36] !== S || t[37] !== C || t[38] !== x
    ? ((w = (0, Q.jsx)(`div`, {
        className: `col-span-1 flex justify-center`,
        children: (0, Q.jsx)(nt, {
          ariaLabel: x,
          checked: r.isSecret,
          disabled: S,
          size: `sm`,
          onChange: C,
        }),
      })),
      (t[35] = r.isSecret),
      (t[36] = S),
      (t[37] = C),
      (t[38] = x),
      (t[39] = w))
    : (w = t[39]);
  let T;
  t[40] === l
    ? (T = t[41])
    : ((T = l.formatMessage({
        id: `envEntrySettingsGroup.remove.ariaLabel`,
        defaultMessage: `Remove entry`,
        description: `Accessible label for removing an environment variable or secret row`,
      })),
      (t[40] = l),
      (t[41] = T));
  let E;
  t[42] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, Q.jsx)(Xt, { className: `icon-2xs` })), (t[42] = E))
    : (E = t[42]);
  let D;
  t[43] !== n || t[44] !== s || t[45] !== T
    ? ((D = (0, Q.jsx)(`div`, {
        className: `col-span-1 flex justify-end`,
        children: (0, Q.jsx)(N, {
          "aria-label": T,
          color: `ghost`,
          disabled: n,
          size: `icon`,
          onClick: s,
          children: E,
        }),
      })),
      (t[43] = n),
      (t[44] = s),
      (t[45] = T),
      (t[46] = D))
    : (D = t[46]);
  let O;
  return (
    t[47] !== p ||
    t[48] !== w ||
    t[49] !== D ||
    t[50] !== m ||
    t[51] !== y ||
    t[52] !== b
      ? ((O = (0, Q.jsxs)(`div`, {
          className: `contents`,
          role: `group`,
          onBlur: p,
          onKeyDown: m,
          children: [y, b, w, D],
        })),
        (t[47] = p),
        (t[48] = w),
        (t[49] = D),
        (t[50] = m),
        (t[51] = y),
        (t[52] = b),
        (t[53] = O))
      : (O = t[53]),
    O
  );
}
var sr, cr, Q;
function lr() {
  return (lr = e(() => {
    ((sr = ft()),
      K(),
      (cr = J()),
      B(),
      re(),
      ce(),
      Rt(),
      We(),
      Yt(),
      zt(),
      m(),
      (Q = Be()));
  }))();
}
function ur(e, t) {
  W(
    async () => {
      let { AppgenChangeSlugDialog: e } = await import(
        `./appgen-change-slug-dialog-93d0b15db468.js`
      );
      return { AppgenChangeSlugDialog: e };
    },
    __vite__mapDeps([0, 1, 2, 3, 4, 5]),
    import.meta.url,
  ).then(({ AppgenChangeSlugDialog: n }) => {
    le(e, n, t);
  });
}
function dr() {
  return (dr = e(() => {
    (O(), r());
  }))();
}
function fr(e) {
  let t = (0, mr.c)(20),
    { disabled: n, onBeforeTransfer: r, onTransferred: i, project: a } = e,
    o = tt(b),
    { data: s } = Ut(),
    c = be(`476199071`),
    l = be(`1664214667`),
    u =
      c && l && s?.structure === `workspace` && a.current_user_role === `owner`,
    d;
  t[0] === a.id
    ? (d = t[1])
    : ((d = [...ut, a.id, `ownership-transfer`]), (t[0] = a.id), (t[1] = d));
  let f;
  t[2] === a.id
    ? (f = t[3])
    : ((f = async (e) => {
        let { signal: t } = e;
        try {
          return await Ne.safeGet(`/wham/sites/projects/{project_id}/owner`, {
            parameters: { path: { project_id: a.id } },
            expectedErrorStatuses: [404],
            signal: t,
            surface: `appgen`,
          });
        } catch (e) {
          let t = e;
          if (t instanceof Xe && t.status === 404)
            return { can_transfer_ownership: !1 };
          throw t;
        }
      }),
      (t[2] = a.id),
      (t[3] = f));
  let p;
  t[4] !== u || t[5] !== d || t[6] !== f
    ? ((p = {
        queryKey: d,
        enabled: u,
        queryFn: f,
        retry: !1,
        staleTime: Se.THIRTY_SECONDS,
      }),
      (t[4] = u),
      (t[5] = d),
      (t[6] = f),
      (t[7] = p))
    : (p = t[7]);
  let { data: m } = Le(p);
  if (!u || s == null || !m?.can_transfer_ownership) return null;
  let h, g;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, hr.jsx)(L, {
        id: `appgenSettings.transfer.label`,
        defaultMessage: `Transfer ownership`,
        description: `Label for the Site settings action that makes another workspace member the Site owner`,
      })),
      (g = (0, hr.jsx)(L, {
        id: `appgenSettings.transfer.description`,
        defaultMessage: `Make someone else in your workspace the owner of this site`,
        description: `Explanation beside the Site ownership transfer action. Transfers stay within the current workspace.`,
      })),
      (t[8] = h),
      (t[9] = g))
    : ((h = t[8]), (g = t[9]));
  let _;
  t[10] !== s.account_user_id ||
  t[11] !== r ||
  t[12] !== i ||
  t[13] !== a ||
  t[14] !== o
    ? ((_ = () => {
        pr(o, {
          currentAccountUserId: s.account_user_id,
          onBeforeTransfer: r,
          onTransferred: i,
          project: a,
        });
      }),
      (t[10] = s.account_user_id),
      (t[11] = r),
      (t[12] = i),
      (t[13] = a),
      (t[14] = o),
      (t[15] = _))
    : (_ = t[15]);
  let v;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, hr.jsx)(L, {
        id: `appgenSettings.transfer.button`,
        defaultMessage: `Transfer ownership`,
        description: `Button that opens the dialog to choose a new owner for this Site`,
      })),
      (t[16] = v))
    : (v = t[16]);
  let y;
  return (
    t[17] !== n || t[18] !== _
      ? ((y = (0, hr.jsx)(R, {
          label: h,
          description: g,
          control: (0, hr.jsx)(N, {
            color: `secondary`,
            disabled: n,
            size: `toolbar`,
            type: `button`,
            onClick: _,
            children: v,
          }),
        })),
        (t[17] = n),
        (t[18] = _),
        (t[19] = y))
      : (y = t[19]),
    y
  );
}
function pr(e, t) {
  W(
    async () => {
      let { OwnershipTransferDialog: e } = await import(
        `./dialog-96061961629e.js`
      );
      return { OwnershipTransferDialog: e };
    },
    __vite__mapDeps([6, 1, 2, 3, 4, 5, 7, 8]),
    import.meta.url,
  ).then(({ OwnershipTransferDialog: n }) => {
    le(e, n, t);
  });
}
var mr, hr;
function gr() {
  return (gr = e(() => {
    ((mr = ft()),
      gt(),
      Ve(),
      B(),
      kt(),
      re(),
      O(),
      k(),
      y(),
      w(),
      S(),
      Ie(),
      Ye(),
      bt(),
      (hr = Be()),
      r());
  }))();
}
function _r(e) {
  let t = (0, Nr.c)(16),
    { navigation: n, initialEnvironmentDraft: r, initialTitle: i } = e,
    a = dt(),
    o = n?.projectId ?? a.projectId,
    s = qe();
  if (o == null) {
    let e;
    return (
      t[0] === n
        ? (e = t[1])
        : ((e = (0, $.jsx)(nn, { navigation: n, to: z })),
          (t[0] = n),
          (t[1] = e)),
      e
    );
  }
  let c;
  t[2] === o
    ? (c = t[3])
    : ((c = (0, $.jsx)(hn, { projectId: o })), (t[2] = o), (t[3] = c));
  let l;
  t[4] !== s || t[5] !== n?.onNavigate
    ? ((l = () => {
        (n?.onNavigate ?? s)(z);
      }),
      (t[4] = s),
      (t[5] = n?.onNavigate),
      (t[6] = l))
    : (l = t[6]);
  let u;
  t[7] !== r || t[8] !== i || t[9] !== n || t[10] !== o || t[11] !== l
    ? ((u = (0, $.jsx)(vr, {
        navigation: n,
        initialEnvironmentDraft: r,
        initialTitle: i,
        projectId: o,
        onDeleted: l,
      })),
      (t[7] = r),
      (t[8] = i),
      (t[9] = n),
      (t[10] = o),
      (t[11] = l),
      (t[12] = u))
    : (u = t[12]);
  let d;
  return (
    t[13] !== c || t[14] !== u
      ? ((d = (0, $.jsxs)($.Fragment, { children: [c, u] })),
        (t[13] = c),
        (t[14] = u),
        (t[15] = d))
      : (d = t[15]),
    d
  );
}
function vr(e) {
  let t = (0, Nr.c)(14),
    {
      navigation: n,
      initialEnvironmentDraft: r,
      initialTitle: i,
      onDeleted: a,
      projectId: o,
    } = e,
    s;
  t[0] === o ? (s = t[1]) : ((s = $t(o)), (t[0] = o), (t[1] = s));
  let { data: c } = Le(s),
    l = c != null,
    u;
  t[2] === l ? (u = t[3]) : ((u = { enabled: l }), (t[2] = l), (t[3] = u));
  let { data: d, isLoading: f } = Ae(ct, o, u),
    p;
  t[4] !== d || t[5] !== r || t[6] !== i || t[7] !== f || t[8] !== a
    ? ((p = (e) =>
        (0, $.jsx)(br, {
          embedded: !1,
          environment: d,
          initialEnvironmentDraft: r,
          initialTitle: i,
          isEnvironmentLoading: f,
          onDeleted: a,
          site: e,
        })),
      (t[4] = d),
      (t[5] = r),
      (t[6] = i),
      (t[7] = f),
      (t[8] = a),
      (t[9] = p))
    : (p = t[9]);
  let m;
  return (
    t[10] !== n || t[11] !== o || t[12] !== p
      ? ((m = (0, $.jsx)(an, {
          navigation: n,
          projectId: o,
          selectedTab: `settings`,
          children: p,
        })),
        (t[10] = n),
        (t[11] = o),
        (t[12] = p),
        (t[13] = m))
      : (m = t[13]),
    m
  );
}
function yr(e) {
  let t = (0, Nr.c)(17),
    {
      initialEnvironmentDraft: n,
      initialTitle: r,
      onDeleted: i,
      onTransferred: a,
      projectId: o,
    } = e,
    s;
  t[0] === o ? (s = t[1]) : ((s = $t(o)), (t[0] = o), (t[1] = s));
  let { data: c, isError: l, isLoading: u, refetch: d } = Le(s),
    f = c != null,
    p;
  t[2] === f ? (p = t[3]) : ((p = { enabled: f }), (t[2] = f), (t[3] = p));
  let { data: m, isLoading: h } = Ae(ct, o, p),
    g;
  if (u) {
    let e;
    (t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(en, {})), (t[4] = e))
      : (e = t[4]),
      (g = e));
  } else if (l || c == null) {
    let e;
    (t[5] === d
      ? (e = t[6])
      : ((e = (0, $.jsx)(jr, { onRetry: () => void d() })),
        (t[5] = d),
        (t[6] = e)),
      (g = e));
  } else {
    let e;
    (t[7] !== m ||
    t[8] !== n ||
    t[9] !== r ||
    t[10] !== h ||
    t[11] !== i ||
    t[12] !== a ||
    t[13] !== c
      ? ((e = (0, $.jsx)(br, {
          embedded: !0,
          environment: m,
          initialEnvironmentDraft: n,
          initialTitle: r,
          isEnvironmentLoading: h,
          onDeleted: i,
          onTransferred: a,
          site: c,
        })),
        (t[7] = m),
        (t[8] = n),
        (t[9] = r),
        (t[10] = h),
        (t[11] = i),
        (t[12] = a),
        (t[13] = c),
        (t[14] = e))
      : (e = t[14]),
      (g = e));
  }
  let _;
  return (
    t[15] === g
      ? (_ = t[16])
      : ((_ = (0, $.jsx)(`div`, {
          className: `flex min-h-0 flex-1 flex-col`,
          children: (0, $.jsx)(`div`, {
            className: `flex min-h-0 flex-1 scrollbar-stable overflow-y-auto`,
            children: (0, $.jsx)(Bt, {
              className: `w-full px-4 py-3`,
              embedded: !0,
              children: g,
            }),
          }),
        })),
        (t[15] = g),
        (t[16] = _)),
    _
  );
}
function br(e) {
  let t = (0, Nr.c)(19),
    {
      embedded: n,
      environment: r,
      initialEnvironmentDraft: i,
      initialTitle: a,
      isEnvironmentLoading: o,
      onDeleted: s,
      onTransferred: c,
      site: l,
    } = e,
    u = tt(b);
  if (o) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(en, {})), (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (r == null) {
    let e;
    return (
      t[1] !== u || t[2] !== l.id
        ? ((e = (0, $.jsx)(jr, {
            onRetry: () => void u.get(ct, l.id).refetch(),
          })),
          (t[1] = u),
          (t[2] = l.id),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  let d;
  t[4] !== n || t[5] !== l.live_url || t[6] !== l.title
    ? ((d = n ? (0, $.jsx)(Zn, { liveUrl: l.live_url, title: l.title }) : null),
      (t[4] = n),
      (t[5] = l.live_url),
      (t[6] = l.title),
      (t[7] = d))
    : (d = t[7]);
  let f;
  t[8] !== n ||
  t[9] !== r ||
  t[10] !== i ||
  t[11] !== a ||
  t[12] !== s ||
  t[13] !== c ||
  t[14] !== l
    ? ((f = (0, $.jsx)(
        xr,
        {
          embedded: n,
          environment: r,
          initialEnvironmentDraft: i,
          initialTitle: a,
          onDeleted: s,
          onTransferred: c,
          site: l,
        },
        l.id,
      )),
      (t[8] = n),
      (t[9] = r),
      (t[10] = i),
      (t[11] = a),
      (t[12] = s),
      (t[13] = c),
      (t[14] = l),
      (t[15] = f))
    : (f = t[15]);
  let p;
  return (
    t[16] !== d || t[17] !== f
      ? ((p = (0, $.jsxs)($.Fragment, { children: [d, f] })),
        (t[16] = d),
        (t[17] = f),
        (t[18] = p))
      : (p = t[18]),
    p
  );
}
function xr(e) {
  let n = (0, Nr.c)(232),
    {
      embedded: r,
      environment: i,
      initialEnvironmentDraft: a,
      initialTitle: o,
      onDeleted: s,
      onTransferred: c,
      site: l,
    } = e,
    d = tt(b),
    f = je(),
    { live_url: p, hosted_url: m, id: h, slug: g, title: _ } = l,
    v = be(`324493575`),
    { data: y, isError: x, isFetched: S, isFetching: C, refetch: w } = Ct(u),
    T = y?.custom_domains_enabled === !0,
    E = S && C && y == null,
    D;
  n[0] === T ? (D = n[1]) : ((D = { enabled: T }), (n[0] = T), (n[1] = D));
  let { data: O, isError: ee, isLoading: k, refetch: te } = Ae(Re, h, D),
    A = Ae(vt, h),
    j = Ae(wt, h),
    M = de(),
    P = Ct(Je),
    F = Ct(et),
    z;
  n[2] !== P ||
  n[3] !== i ||
  n[4] !== a ||
  n[5] !== o ||
  n[6] !== l ||
  n[7] !== F
    ? ((z = {
        accountId: P,
        userId: F,
        site: l,
        environment: i,
        initialTitle: o,
        initialEnvironmentDraft: a,
      }),
      (n[2] = P),
      (n[3] = i),
      (n[4] = a),
      (n[5] = o),
      (n[6] = l),
      (n[7] = F),
      (n[8] = z))
    : (z = n[8]);
  let B = Ue(Jt, z),
    ne = Ct(B.pendingEdit$),
    re = Ct(B.pendingTitle$),
    ie = m ?? (Wt(p, g) == null ? null : p),
    ae = Ct(B.titleStatus$),
    oe = Ct(B.environmentStatus$),
    {
      setPendingEdit: V,
      setPendingTitle: H,
      setTitleStatus: se,
      setEnvironmentStatus: U,
      titleEditRef: W,
      savedTitleRef: ce,
      environmentEditRef: G,
      environmentUncertainKeysRef: ue,
      titleTimerRef: K,
      titleSavingRef: fe,
      environmentSavingRef: pe,
      titleRequestedRef: me,
      environmentRequestedRef: ge,
      skipFlushRef: q,
      titleFailedRef: _e,
    } = B,
    [ve, ye] = (0, Pr.useState)(ne != null),
    xe;
  n[9] !== i || n[10] !== ne?.draft
    ? ((xe = ne?.draft ?? Hn(i)), (n[9] = i), (n[10] = ne?.draft), (n[11] = xe))
    : (xe = n[11]);
  let Se = xe,
    Ce = ne == null || !ve ? null : Wn(ne.draft),
    we;
  n[12] !== re || n[13] !== _
    ? ((we = Xn(re, _)), (n[12] = re), (n[13] = _), (n[14] = we))
    : (we = n[14]);
  let { isInvalid: Ee, title: De } = we,
    Oe = ae === `saving` || oe === `saving`,
    ke = (0, Pr.useRef)(!1),
    Me,
    Ne;
  (n[15] !== ce || n[16] !== _ || n[17] !== W || n[18] !== _e || n[19] !== fe
    ? ((Me = () => {
        !fe.current && W.current == null && !_e.current && (ce.current = _);
      }),
      (Ne = [_, fe, W, _e, ce]),
      (n[15] = ce),
      (n[16] = _),
      (n[17] = W),
      (n[18] = _e),
      (n[19] = fe),
      (n[20] = Me),
      (n[21] = Ne))
    : ((Me = n[20]), (Ne = n[21])),
    (0, Pr.useEffect)(Me, Ne));
  let Pe;
  n[22] !== B ||
  n[23] !== M ||
  n[24] !== ce ||
  n[25] !== d ||
  n[26] !== H ||
  n[27] !== se ||
  n[28] !== q ||
  n[29] !== W ||
  n[30] !== _e ||
  n[31] !== me ||
  n[32] !== fe ||
  n[33] !== K ||
  n[34] !== j
    ? ((Pe = () => {
        q.current ||
          ke.current ||
          !B.isCurrentIdentity() ||
          (K.current != null && (clearTimeout(K.current), (K.current = null)),
          (me.current = !0),
          !fe.current &&
            ((fe.current = !0),
            (async () => {
              for (; me.current && !ke.current && B.isCurrentIdentity(); ) {
                me.current = !1;
                let e = W.current,
                  { update: t } = Xn(e, ce.current, _e.current);
                if (t == null) {
                  e?.trim() === ce.current &&
                    ((W.current = null), H(null), se(`idle`));
                  break;
                }
                se(`saving`);
                try {
                  (await j.mutateAsync(t),
                    (ce.current = t.title),
                    (_e.current = !1),
                    W.current === e && ((W.current = null), H(null)),
                    se(W.current == null ? `saved` : `idle`));
                } catch {
                  ((_e.current = !0),
                    se(`error`),
                    (me.current = !1),
                    d.get(Te).danger(M.formatMessage(Rr.title), {
                      errorAnalytics: {
                        toastId: `sites_settings_save_error`,
                      },
                    }));
                }
              }
              fe.current = !1;
            })()));
      }),
      (n[22] = B),
      (n[23] = M),
      (n[24] = ce),
      (n[25] = d),
      (n[26] = H),
      (n[27] = se),
      (n[28] = q),
      (n[29] = W),
      (n[30] = _e),
      (n[31] = me),
      (n[32] = fe),
      (n[33] = K),
      (n[34] = j),
      (n[35] = Pe))
    : (Pe = n[35]);
  let J = Pe,
    Ie;
  n[36] !== B ||
  n[37] !== G ||
  n[38] !== ge ||
  n[39] !== pe ||
  n[40] !== ue ||
  n[41] !== M ||
  n[42] !== h ||
  n[43] !== f ||
  n[44] !== d ||
  n[45] !== U ||
  n[46] !== V ||
  n[47] !== q ||
  n[48] !== A
    ? ((Ie = () => {
        if (q.current || !B.isCurrentIdentity()) return;
        let e = G.current,
          n = e != null && Wn(e.draft) != null;
        (ye(n),
          !n &&
            ((ge.current = !0),
            !pe.current &&
              ((pe.current = !0),
              (async () => {
                for (; ge.current && B.isCurrentIdentity(); ) {
                  ge.current = !1;
                  try {
                    if (ue.current != null) {
                      U(`saving`);
                      let e = await f.fetchQuery({
                        ...d.query.getOptions(ct, h),
                        staleTime: 0,
                      });
                      if (q.current || !B.isCurrentIdentity()) {
                        U(`error`);
                        break;
                      }
                      let t = G.current;
                      if (t == null) break;
                      let n = {
                        baseEnvironment: e,
                        draft: Gn(
                          t.draft,
                          Hn(t.baseEnvironment),
                          e,
                          ue.current,
                        ),
                      };
                      ((G.current = n), V(n), (ue.current = null), U(`idle`));
                    }
                    let e = G.current;
                    if (e == null) break;
                    let n = Un(e.baseEnvironment, e.draft);
                    if (n == null) break;
                    if (n.remove.length === 0 && n.set_values.length === 0) {
                      ((G.current = null), V(null), U(`idle`));
                      break;
                    }
                    (U(`saving`),
                      (ue.current = new Set([
                        ...n.remove,
                        ...n.set_values.map(Dr),
                      ])));
                    let r = await A.mutateAsync(n);
                    ue.current = null;
                    let i = G.current,
                      a =
                        i == null || i === e
                          ? null
                          : {
                              baseEnvironment: r,
                              draft: Gn(i.draft, e.draft, r),
                            };
                    ((G.current = a), V(a), U(a == null ? `saved` : `idle`));
                    let o = new Set(
                        e.baseEnvironment.entries.filter(Er).map(Tr),
                      ),
                      s = new Set(e.draft.entries.map(wr)),
                      c = e.draft.entries.filter((e) => {
                        let { isSecret: t, key: n, previousKey: r } = e;
                        return !t && r == null && (!o.has(n) || s.has(n));
                      }).length;
                    if (c > 0)
                      try {
                        t(d, Fe, { addedCount: at(c), projectId: h });
                      } catch {}
                  } catch (e) {
                    let t = e;
                    (U(`error`), (ge.current = !1));
                    let n = Mr(t),
                      r = M.formatMessage(Rr.environment);
                    (n === `environment_requires_secrets`
                      ? (r = M.formatMessage({
                          id: `appgenSettings.save.secretsRequired`,
                          defaultMessage: `Environment variables aren’t supported for this Site due to its geographic restrictions. Enable Secret for each value, then try again.`,
                          description: `Error toast when a Site owner tries to save an ordinary environment variable in a workspace with regional data controls. Secret is the per-value toggle in the form. Enabling it stores the value in the regional Secrets Store.`,
                        }))
                      : n === `invalid_secret_name`
                        ? (r = M.formatMessage({
                            id: `appgenSettings.save.invalidSecretName`,
                            defaultMessage: `Secret names must be 1–100 characters, start with A–Z, a–z, or _, and contain only A–Z, a–z, 0–9, or _. Choose a valid name and update references in your app.`,
                            description: `Error toast in Site settings when an owner saves a secret with an invalid name. Preserve the literal character ranges A–Z, a–z, 0–9, the underscore _, and the 1–100 length limit. The owner must rename the secret and update its uses in app code. Plain text without Markdown.`,
                          }))
                        : n === `regional_environment_unavailable` &&
                          (r = M.formatMessage({
                            id: `appgenSettings.save.regionalEnvironmentUnavailable`,
                            defaultMessage: `Use the Sites agent to add, update, or remove secrets for this Site`,
                            description: `Error toast when the legacy Site settings service cannot edit regional secrets. Direct the owner to the Sites agent, which can use the supported environment tools.`,
                          })),
                      d.get(Te).danger(r, {
                        errorAnalytics: {
                          toastId: `sites_settings_save_error`,
                        },
                      }));
                  }
                }
                pe.current = !1;
              })())));
      }),
      (n[36] = B),
      (n[37] = G),
      (n[38] = ge),
      (n[39] = pe),
      (n[40] = ue),
      (n[41] = M),
      (n[42] = h),
      (n[43] = f),
      (n[44] = d),
      (n[45] = U),
      (n[46] = V),
      (n[47] = q),
      (n[48] = A),
      (n[49] = Ie))
    : (Ie = n[49]);
  let Y = Ie,
    Be;
  n[50] !== B || n[51] !== Y || n[52] !== J || n[53] !== q
    ? ((Be = () => {
        !q.current && B.isCurrentIdentity() && (J(), Y());
      }),
      (n[50] = B),
      (n[51] = Y),
      (n[52] = J),
      (n[53] = q),
      (n[54] = Be))
    : (Be = n[54]);
  let Ve = (0, Pr.useEffectEvent)(Be),
    He;
  n[55] === Ve
    ? (He = n[56])
    : ((He = () => () => Ve()), (n[55] = Ve), (n[56] = He));
  let We;
  (n[57] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((We = []), (n[57] = We))
    : (We = n[57]),
    (0, Pr.useEffect)(He, We));
  let Ge;
  n[58] === h
    ? (Ge = n[59])
    : ((Ge = {
        queryKey: [...mt, h],
        queryFn: ht,
        gcTime: Lr,
        staleTime: 1 / 0,
      }),
      (n[58] = h),
      (n[59] = Ge));
  let { data: Ke } = Le(Ge),
    qe = Ke != null && Ke.requestedSlug !== g,
    Ye;
  n[60] !== Ke || n[61] !== h || n[62] !== f
    ? ((Ye = () => {
        let e = !1;
        return (
          f.setQueryData([...mt, h], (t) =>
            t == null ||
            Ke == null ||
            t.expiresAt !== Ke.expiresAt ||
            t.requestedSlug !== Ke.requestedSlug
              ? t
              : ((e = !0), null),
          ),
          e
        );
      }),
      (n[60] = Ke),
      (n[61] = h),
      (n[62] = f),
      (n[63] = Ye))
    : (Ye = n[63]);
  let Xe = Ye,
    Ze;
  n[64] !== M || n[65] !== h || n[66] !== f || n[67] !== d
    ? ((Ze = () => {
        let e = !1;
        (f.setQueryData([...mt, h], (t) =>
          t == null || Date.now() < t.expiresAt ? t : ((e = !0), null),
        ),
          e &&
            d.get(Te).danger(
              M.formatMessage({
                id: `appgenSettings.general.url.changeTimeout`,
                defaultMessage: `Site URL change is taking longer than expected`,
                description: `Error toast shown when a requested Site URL change does not finish within ten minutes`,
              }),
              {
                errorAnalytics: {
                  toastId: `sites_settings_slug_save_timeout`,
                },
              },
            ));
      }),
      (n[64] = M),
      (n[65] = h),
      (n[66] = f),
      (n[67] = d),
      (n[68] = Ze))
    : (Ze = n[68]);
  let Qe = Ze,
    $e = Ke?.requestedSlug,
    nt;
  n[69] !== h || n[70] !== $e
    ? ((nt = [...mt, h, `poll`, $e]), (n[69] = h), (n[70] = $e), (n[71] = nt))
    : (nt = n[71]);
  let rt;
  n[72] !== Qe ||
  n[73] !== Xe ||
  n[74] !== M ||
  n[75] !== Ke?.requestedSlug ||
  n[76] !== h ||
  n[77] !== f ||
  n[78] !== d
    ? ((rt = async () => {
        let e;
        try {
          e = await Qt(h);
        } catch (e) {
          let t = e;
          throw (
            Xe() &&
              d.get(Te).danger(
                M.formatMessage({
                  id: `appgenSettings.general.url.changePollError`,
                  defaultMessage: `Unable to confirm site URL change`,
                  description: `Error toast shown when checking the status of a requested Site URL change fails`,
                }),
                {
                  errorAnalytics: {
                    toastId: `appgenSettings.general.url.changePollError`,
                  },
                },
              ),
            t
          );
        }
        return (
          e.slug === Ke?.requestedSlug
            ? (f.setQueryData([...ze, h], e),
              await Promise.all([
                f.invalidateQueries({ queryKey: ot }),
                f.invalidateQueries({ queryKey: [...I, h] }),
              ]),
              Xe())
            : Qe(),
          e
        );
      }),
      (n[72] = Qe),
      (n[73] = Xe),
      (n[74] = M),
      (n[75] = Ke?.requestedSlug),
      (n[76] = h),
      (n[77] = f),
      (n[78] = d),
      (n[79] = rt))
    : (rt = n[79]);
  let it;
  (n[80] !== qe || n[81] !== nt || n[82] !== rt
    ? ((it = {
        queryKey: nt,
        queryFn: rt,
        enabled: qe,
        refetchInterval: Ir,
        retry: !1,
        staleTime: 0,
      }),
      (n[80] = qe),
      (n[81] = nt),
      (n[82] = rt),
      (n[83] = it))
    : (it = n[83]),
    Le(it));
  let st =
      v &&
      y?.slug_change_enabled === !0 &&
      l.status === `active` &&
      (l.current_user_role === `owner` || l.current_user_role === void 0),
    lt = null;
  if (Ee) {
    let e;
    (n[84] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(`p`, {
          id: Fr,
          className: `text-sm text-chart-red`,
          role: `alert`,
          children: (0, $.jsx)(L, {
            id: `appgenSettings.general.title.required`,
            defaultMessage: `Site title is required`,
            description: `Inline validation message below the Site settings form when the Site title is empty`,
          }),
        })),
        (n[84] = e))
      : (e = n[84]),
      (lt = e));
  } else if (Ce === `missing-key`) {
    let e;
    (n[85] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(`p`, {
          className: `text-sm text-red`,
          role: `alert`,
          children: (0, $.jsx)(L, {
            id: `appgenSettings.environmentKeys.required`,
            defaultMessage: `Enter a key for every environment variable, or remove the empty row`,
            description: `Inline validation on the settings form on the Site settings page. A Site owner added an environment-variable row with an empty or whitespace-only key. Explain how to fix the draft before saving. No placeholders.`,
          }),
        })),
        (n[85] = e))
      : (e = n[85]),
      (lt = e));
  } else if (Ce === `duplicate-key`) {
    let e;
    (n[86] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(`p`, {
          className: `text-sm text-red`,
          role: `alert`,
          children: (0, $.jsx)(L, {
            id: `appgenSettings.environmentKeys.duplicate`,
            defaultMessage: `Environment variable keys must be unique`,
            description: `Validation shown when environment settings use a duplicate key`,
          }),
        })),
        (n[86] = e))
      : (e = n[86]),
      (lt = e));
  } else if (Ce === `stored-secret-needs-value`) {
    let e;
    (n[87] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(`p`, {
          className: `text-sm text-red`,
          role: `alert`,
          children: (0, $.jsx)(L, {
            id: `appgenSettings.environmentVariables.storedSecretNeedsValue`,
            defaultMessage: `Enter a new value before making a stored secret public`,
            description: `Validation shown when a stored secret is changed to a public environment variable without replacing its hidden value`,
          }),
        })),
        (n[87] = e))
      : (e = n[87]),
      (lt = e));
  }
  let ut = null;
  ae === `error` && oe === `error`
    ? (ut = `both`)
    : ae === `error`
      ? (ut = `title`)
      : oe === `error` && (ut = `environment`);
  let dt = null;
  if (Oe) {
    let e;
    (n[88] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(L, {
          id: `appgenSettings.autosave.saving`,
          defaultMessage: `Saving…`,
          description: `Status on Site settings and the settings dialog while the owner's name or environment changes are being saved automatically`,
        })),
        (n[88] = e))
      : (e = n[88]),
      (dt = e));
  } else if (
    ut == null &&
    !Ee &&
    Ce == null &&
    re == null &&
    ne == null &&
    (ae === `saved` || oe === `saved`)
  ) {
    let e;
    (n[89] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(L, {
          id: `appgenSettings.autosave.saved`,
          defaultMessage: `Saved`,
          description: `Status confirming that the Site owner's latest name and environment edits were saved successfully`,
        })),
        (n[89] = e))
      : (e = n[89]),
      (dt = e));
  }
  let ft;
  n[90] !== Y || n[91] !== J
    ? ((ft = (e) => {
        (e.preventDefault(), J(), Y());
      }),
      (n[90] = Y),
      (n[91] = J),
      (n[92] = ft))
    : (ft = n[92]);
  let pt;
  n[93] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((pt = (0, $.jsx)(It.Header, {
        title: (0, $.jsx)(`span`, {
          className: `text-base`,
          children: (0, $.jsx)(L, {
            id: `appgenSettings.general.title`,
            defaultMessage: `General`,
            description: `Section heading for general Site information on the Site settings page`,
          }),
        }),
      })),
      (n[93] = pt))
    : (pt = n[93]);
  let gt, _t;
  n[94] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((gt = (0, $.jsx)(L, {
        id: `appgenSettings.general.title.label`,
        defaultMessage: `Name`,
        description: `Short label for the editable Site title field on the Site settings page`,
      })),
      (_t = (0, $.jsx)(L, {
        id: `appgenSettings.general.title.description`,
        defaultMessage: `Name for your site`,
        description: `Help text for the editable Site title field on the Site settings page`,
      })),
      (n[94] = gt),
      (n[95] = _t))
    : ((gt = n[94]), (_t = n[95]));
  let yt;
  n[96] === M
    ? (yt = n[97])
    : ((yt = M.formatMessage({
        id: `appgenSettings.general.title.ariaLabel`,
        defaultMessage: `Site title`,
        description: `Accessible label for the Site title text input on the Site settings page`,
      })),
      (n[96] = M),
      (n[97] = yt));
  let bt = Ee ? Fr : void 0,
    xt;
  n[98] !== J || n[99] !== H || n[100] !== se || n[101] !== W || n[102] !== K
    ? ((xt = (e) => {
        let t = e.target.value;
        ((W.current = t),
          H(t),
          se(Cr),
          K.current != null && clearTimeout(K.current),
          ke.current || (K.current = setTimeout(J, 900)));
      }),
      (n[98] = J),
      (n[99] = H),
      (n[100] = se),
      (n[101] = W),
      (n[102] = K),
      (n[103] = xt))
    : (xt = n[103]);
  let St;
  n[104] === K
    ? (St = n[105])
    : ((St = () => {
        ((ke.current = !0), K.current != null && clearTimeout(K.current));
      }),
      (n[104] = K),
      (n[105] = St));
  let Tt;
  n[106] !== J || n[107] !== K
    ? ((Tt = () => {
        ((ke.current = !1),
          K.current != null && clearTimeout(K.current),
          (K.current = setTimeout(J, 900)));
      }),
      (n[106] = J),
      (n[107] = K),
      (n[108] = Tt))
    : (Tt = n[108]);
  let Et;
  n[109] === J
    ? (Et = n[110])
    : ((Et = (e) => {
        e.key === `Enter` &&
          !e.nativeEvent.isComposing &&
          e.nativeEvent.keyCode !== 229 &&
          (e.preventDefault(), J());
      }),
      (n[109] = J),
      (n[110] = Et));
  let Dt;
  n[111] !== Ee ||
  n[112] !== J ||
  n[113] !== yt ||
  n[114] !== bt ||
  n[115] !== xt ||
  n[116] !== St ||
  n[117] !== Tt ||
  n[118] !== Et ||
  n[119] !== De
    ? ((Dt = (0, $.jsx)(R, {
        labelWeight: `normal`,
        layout: `split`,
        label: gt,
        description: _t,
        control: (0, $.jsx)(`div`, {
          className: `w-full max-w-84`,
          children: (0, $.jsx)(Gt, {
            "aria-label": yt,
            "aria-describedby": bt,
            "aria-invalid": Ee,
            maxLength: 100,
            type: `text`,
            value: De,
            onChange: xt,
            onCompositionStart: St,
            onCompositionEnd: Tt,
            onBlur: J,
            onKeyDown: Et,
          }),
        }),
      })),
      (n[111] = Ee),
      (n[112] = J),
      (n[113] = yt),
      (n[114] = bt),
      (n[115] = xt),
      (n[116] = St),
      (n[117] = Tt),
      (n[118] = Et),
      (n[119] = De),
      (n[120] = Dt))
    : (Dt = n[120]);
  let Ot;
  n[121] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ot = (0, $.jsx)(L, {
        id: `appgenSettings.general.url.label`,
        defaultMessage: `URL`,
        description: `Label for the published Site URL on the Site settings page`,
      })),
      (n[121] = Ot))
    : (Ot = n[121]);
  let kt;
  n[122] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((kt = (0, $.jsx)(L, {
        id: `appgenSettings.general.url.description`,
        defaultMessage: `Web address`,
        description: `Description for the published Site URL on the Site settings page`,
      })),
      (n[122] = kt))
    : (kt = n[122]);
  let At;
  n[123] !== r || n[124] !== ie || n[125] !== l.status || n[126] !== g
    ? ((At =
        ie == null || l.status === `suspended`
          ? g
          : (0, $.jsx)(Ft, {
              className: `block max-w-full truncate`,
              appearance: `secondary`,
              underline: `hover`,
              href: ie,
              initiator: `sites_library`,
              openAsWebsite: !0,
              openTarget: r ? `external-browser` : void 0,
              children: jt(ie),
            })),
      (n[123] = r),
      (n[124] = ie),
      (n[125] = l.status),
      (n[126] = g),
      (n[127] = At))
    : (At = n[127]);
  let Mt;
  n[128] === At
    ? (Mt = n[129])
    : ((Mt = (0, $.jsx)(`span`, {
        className: `min-w-0 flex-1 text-end text-sm text-secondary`,
        children: At,
      })),
      (n[128] = At),
      (n[129] = Mt));
  let Nt;
  n[130] !== st ||
  n[131] !== ie ||
  n[132] !== M ||
  n[133] !== qe ||
  n[134] !== h ||
  n[135] !== d ||
  n[136] !== g
    ? ((Nt = st
        ? (0, $.jsx)(N, {
            "aria-label": M.formatMessage({
              id: `appgenSettings.general.url.changeAriaLabel`,
              defaultMessage: `Change hosted site URL`,
              description: `Accessible label for opening the hosted Site URL change dialog`,
            }),
            color: `outlineSurface`,
            loading: qe,
            size: `toolbar`,
            onClick: () => {
              ur(d, {
                currentSlug: g,
                hostedDomainSuffix: Wt(ie, g),
                projectId: h,
              });
            },
            children: (0, $.jsx)(L, {
              id: `appgenSettings.general.url.change`,
              defaultMessage: `Change`,
              description: `Button label for changing a Site's hosted URL`,
            }),
          })
        : null),
      (n[130] = st),
      (n[131] = ie),
      (n[132] = M),
      (n[133] = qe),
      (n[134] = h),
      (n[135] = d),
      (n[136] = g),
      (n[137] = Nt))
    : (Nt = n[137]);
  let Pt;
  n[138] !== Mt || n[139] !== Nt
    ? ((Pt = (0, $.jsx)(R, {
        labelWeight: `normal`,
        layout: `split`,
        label: Ot,
        labelSizing: `content`,
        controlSizing: `grow`,
        description: kt,
        control: (0, $.jsxs)(`div`, {
          className: `flex w-full min-w-0 items-center justify-end gap-2 max-sm:justify-between`,
          children: [Mt, Nt],
        }),
      })),
      (n[138] = Mt),
      (n[139] = Nt),
      (n[140] = Pt))
    : (Pt = n[140]);
  let Lt = x ? void 0 : O,
    Rt = T || x || E,
    zt = !E && (x || ee),
    Bt = E || (!x && k),
    Vt;
  n[141] !== x || n[142] !== te || n[143] !== w
    ? ((Vt = async () => {
        if (x) {
          let e = await w();
          if (e.isError) return `error`;
          if (e.data?.custom_domains_enabled !== !0) return `unavailable`;
        }
        return (await te()).isError ? `error` : `success`;
      }),
      (n[141] = x),
      (n[142] = te),
      (n[143] = w),
      (n[144] = Vt))
    : (Vt = n[144]);
  let Ht;
  n[145] !== h ||
  n[146] !== Lt ||
  n[147] !== Rt ||
  n[148] !== zt ||
  n[149] !== Bt ||
  n[150] !== Vt
    ? ((Ht = (0, $.jsx)(On, {
        customDomains: Lt,
        isAvailable: Rt,
        isError: zt,
        isLoading: Bt,
        onRetry: Vt,
        projectId: h,
      })),
      (n[145] = h),
      (n[146] = Lt),
      (n[147] = Rt),
      (n[148] = zt),
      (n[149] = Bt),
      (n[150] = Vt),
      (n[151] = Ht))
    : (Ht = n[151]);
  let Ut;
  n[152] !== h || n[153] !== l.sharing || n[154] !== _
    ? ((Ut = (0, $.jsx)(Or, {
        accessState: l.sharing,
        projectId: h,
        siteTitle: _,
      })),
      (n[152] = h),
      (n[153] = l.sharing),
      (n[154] = _),
      (n[155] = Ut))
    : (Ut = n[155]);
  let Kt;
  n[156] !== Dt || n[157] !== Pt || n[158] !== Ht || n[159] !== Ut
    ? ((Kt = (0, $.jsxs)(It, {
        children: [
          pt,
          (0, $.jsx)(It.Content, {
            children: (0, $.jsxs)(he, {
              variant: `flat`,
              children: [Dt, Pt, Ht, Ut],
            }),
          }),
        ],
      })),
      (n[156] = Dt),
      (n[157] = Pt),
      (n[158] = Ht),
      (n[159] = Ut),
      (n[160] = Kt))
    : (Kt = n[160]);
  let qt = oe === `saving`,
    Yt;
  n[161] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Yt = () => ye(!1)), (n[161] = Yt))
    : (Yt = n[161]);
  let Xt;
  n[162] !== i || n[163] !== G || n[164] !== U || n[165] !== V
    ? ((Xt = (e) => {
        let t = {
          baseEnvironment: G.current?.baseEnvironment ?? i,
          draft: { entries: e },
        };
        ((G.current = t), V(t), U(Sr));
      }),
      (n[162] = i),
      (n[163] = G),
      (n[164] = U),
      (n[165] = V),
      (n[166] = Xt))
    : (Xt = n[166]);
  let Zt;
  n[167] !== Se.entries || n[168] !== Y || n[169] !== qt || n[170] !== Xt
    ? ((Zt = (0, $.jsx)(ar, {
        entries: Se.entries,
        isSaving: qt,
        onAdd: Yt,
        onChange: Xt,
        onCommit: Y,
      })),
      (n[167] = Se.entries),
      (n[168] = Y),
      (n[169] = qt),
      (n[170] = Xt),
      (n[171] = Zt))
    : (Zt = n[171]);
  let $t;
  n[172] !== oe ||
  n[173] !== Y ||
  n[174] !== J ||
  n[175] !== ut ||
  n[176] !== ae
    ? (($t =
        ut == null
          ? null
          : (0, $.jsxs)(`div`, {
              className: `flex items-center gap-2`,
              children: [
                (0, $.jsx)(`p`, {
                  className: `text-sm text-red`,
                  role: `alert`,
                  children: (0, $.jsx)(L, { ...Rr[ut] }),
                }),
                (0, $.jsx)(N, {
                  size: `toolbar`,
                  type: `button`,
                  onClick: () => {
                    (ae === `error` && J(), oe === `error` && Y());
                  },
                  children: (0, $.jsx)(L, {
                    id: `appgenSettings.autosave.retry`,
                    defaultMessage: `Retry`,
                    description: `Button on Site settings and the settings dialog that retries failed automatic saves, preserving the owner's edits`,
                  }),
                }),
              ],
            })),
      (n[172] = oe),
      (n[173] = Y),
      (n[174] = J),
      (n[175] = ut),
      (n[176] = ae),
      (n[177] = $t))
    : ($t = n[177]);
  let en;
  n[178] === dt
    ? (en = n[179])
    : ((en = (0, $.jsx)(`p`, {
        className: `text-sm text-secondary`,
        role: `status`,
        children: dt,
      })),
      (n[178] = dt),
      (n[179] = en));
  let tn;
  n[180] !== Zt || n[181] !== $t || n[182] !== en || n[183] !== lt
    ? ((tn = (0, $.jsxs)(`div`, {
        className: `flex flex-col gap-3`,
        children: [Zt, lt, $t, en],
      })),
      (n[180] = Zt),
      (n[181] = $t),
      (n[182] = en),
      (n[183] = lt),
      (n[184] = tn))
    : (tn = n[184]);
  let nn;
  n[185] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((nn = (0, $.jsx)(It.Header, {
        title: (0, $.jsx)(L, {
          id: `appgenSettings.danger.title`,
          defaultMessage: `Danger zone`,
          description: `Heading for destructive site actions`,
        }),
      })),
      (n[185] = nn))
    : (nn = n[185]);
  let rn;
  n[186] !== B ||
  n[187] !== G ||
  n[188] !== pe ||
  n[189] !== ue ||
  n[190] !== Y ||
  n[191] !== J ||
  n[192] !== q ||
  n[193] !== W ||
  n[194] !== _e ||
  n[195] !== fe
    ? ((rn = () =>
        q.current || !B.isCurrentIdentity()
          ? !1
          : (J(),
            Y(),
            !ke.current &&
              !fe.current &&
              !pe.current &&
              W.current == null &&
              G.current == null &&
              ue.current == null &&
              !_e.current)),
      (n[186] = B),
      (n[187] = G),
      (n[188] = pe),
      (n[189] = ue),
      (n[190] = Y),
      (n[191] = J),
      (n[192] = q),
      (n[193] = W),
      (n[194] = _e),
      (n[195] = fe),
      (n[196] = rn))
    : (rn = n[196]);
  let an;
  n[197] !== Oe || n[198] !== c || n[199] !== l || n[200] !== rn
    ? ((an = (0, $.jsx)(fr, {
        disabled: Oe,
        onBeforeTransfer: rn,
        onTransferred: c,
        project: l,
      })),
      (n[197] = Oe),
      (n[198] = c),
      (n[199] = l),
      (n[200] = rn),
      (n[201] = an))
    : (an = n[201]);
  let on, sn;
  n[202] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((on = (0, $.jsx)(L, {
        id: `appgenSettings.danger.delete.label`,
        defaultMessage: `Delete site`,
        description: `Label for the delete site action`,
      })),
      (sn = (0, $.jsx)(L, {
        id: `appgenSettings.danger.delete.description`,
        defaultMessage: `Permanently delete this site`,
        description: `Description for the delete site action`,
      })),
      (n[202] = on),
      (n[203] = sn))
    : ((on = n[202]), (sn = n[203]));
  let cn;
  n[204] !== G ||
  n[205] !== pe ||
  n[206] !== s ||
  n[207] !== h ||
  n[208] !== Y ||
  n[209] !== J ||
  n[210] !== d ||
  n[211] !== V ||
  n[212] !== H ||
  n[213] !== g ||
  n[214] !== _ ||
  n[215] !== q ||
  n[216] !== W ||
  n[217] !== fe ||
  n[218] !== K
    ? ((cn = () => {
        le(d, kr, {
          onDeleteStart: () =>
            fe.current || pe.current
              ? !1
              : ((q.current = !0),
                K.current != null && clearTimeout(K.current),
                !0),
          onDeleteError: () => {
            ((q.current = !1), J(), Y());
          },
          onDeleted: () => {
            ((W.current = null), (G.current = null), H(null), V(null), s());
          },
          projectId: h,
          siteSlug: g,
          siteTitle: _,
        });
      }),
      (n[204] = G),
      (n[205] = pe),
      (n[206] = s),
      (n[207] = h),
      (n[208] = Y),
      (n[209] = J),
      (n[210] = d),
      (n[211] = V),
      (n[212] = H),
      (n[213] = g),
      (n[214] = _),
      (n[215] = q),
      (n[216] = W),
      (n[217] = fe),
      (n[218] = K),
      (n[219] = cn))
    : (cn = n[219]);
  let ln;
  n[220] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ln = (0, $.jsx)(L, {
        id: `appgenSettings.danger.delete.button`,
        defaultMessage: `Delete site`,
        description: `Delete site button label`,
      })),
      (n[220] = ln))
    : (ln = n[220]);
  let un;
  n[221] !== Oe || n[222] !== cn
    ? ((un = (0, $.jsx)(R, {
        labelWeight: `normal`,
        layout: `split`,
        label: on,
        description: sn,
        control: (0, $.jsx)(N, {
          color: `dangerOutline`,
          disabled: Oe,
          size: `toolbar`,
          type: `button`,
          onClick: cn,
          children: ln,
        }),
      })),
      (n[221] = Oe),
      (n[222] = cn),
      (n[223] = un))
    : (un = n[223]);
  let dn;
  n[224] !== an || n[225] !== un
    ? ((dn = (0, $.jsxs)(It, {
        children: [
          nn,
          (0, $.jsx)(It.Content, {
            children: (0, $.jsxs)(he, { variant: `flat`, children: [an, un] }),
          }),
        ],
      })),
      (n[224] = an),
      (n[225] = un),
      (n[226] = dn))
    : (dn = n[226]);
  let fn;
  return (
    n[227] !== ft || n[228] !== Kt || n[229] !== tn || n[230] !== dn
      ? ((fn = (0, $.jsxs)(`form`, {
          className: `flex flex-col gap-12`,
          onSubmit: ft,
          children: [Kt, tn, dn],
        })),
        (n[227] = ft),
        (n[228] = Kt),
        (n[229] = tn),
        (n[230] = dn),
        (n[231] = fn))
      : (fn = n[231]),
    fn
  );
}
function Sr(e) {
  return e === `error` || e === `saving` ? e : `idle`;
}
function Cr(e) {
  return e === `error` || e === `saving` ? e : `idle`;
}
function wr(e) {
  let { previousKey: t } = e;
  return t;
}
function Tr(e) {
  let { key: t } = e;
  return t;
}
function Er(e) {
  let { is_secret: t } = e;
  return !t;
}
function Dr(e) {
  let { key: t } = e;
  return t;
}
function Or(e) {
  let t = (0, Nr.c)(25),
    { accessState: n, projectId: r, siteTitle: i } = e,
    a = tt(b),
    s = de(),
    c,
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, $.jsx)(L, {
        id: `appgenSettings.sharing.label`,
        defaultMessage: `Sharing`,
        description: `Label for site sharing settings`,
      })),
      (l = (0, $.jsx)(L, {
        id: `appgenSettings.sharing.description`,
        defaultMessage: `Who can view your site`,
        description: `Description for site sharing settings`,
      })),
      (t[0] = c),
      (t[1] = l))
    : ((c = t[0]), (l = t[1]));
  let u;
  t[2] === n
    ? (u = t[3])
    : ((u = (0, $.jsx)(sn, {
        "aria-hidden": !0,
        accessState: n,
        className: `icon-2xs shrink-0`,
      })),
      (t[2] = n),
      (t[3] = u));
  let d;
  t[4] === n ? (d = t[5]) : ((d = un(n)), (t[4] = n), (t[5] = d));
  let f;
  t[6] !== n || t[7] !== d
    ? ((f = (0, $.jsx)(L, { ...d, values: n })),
      (t[6] = n),
      (t[7] = d),
      (t[8] = f))
    : (f = t[8]);
  let p;
  t[9] !== u || t[10] !== f
    ? ((p = (0, $.jsxs)(`span`, {
        className: `flex items-center gap-1 text-sm text-secondary`,
        children: [u, f],
      })),
      (t[9] = u),
      (t[10] = f),
      (t[11] = p))
    : (p = t[11]);
  let m;
  t[12] === s
    ? (m = t[13])
    : ((m = s.formatMessage({
        id: `appgenSettings.sharing.buttonAriaLabel`,
        defaultMessage: `Manage sharing`,
        description: `Accessible label for managing site sharing`,
      })),
      (t[12] = s),
      (t[13] = m));
  let h;
  t[14] !== r || t[15] !== a || t[16] !== i
    ? ((h = () =>
        dn(a, r, {
          initialProjectTitle: i,
          source: o.CODEX_SITES_SHARING_SOURCE_SETTINGS,
        })),
      (t[14] = r),
      (t[15] = a),
      (t[16] = i),
      (t[17] = h))
    : (h = t[17]);
  let g;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, $.jsx)(L, {
        id: `appgenSettings.sharing.button`,
        defaultMessage: `Manage`,
        description: `Button label for managing site sharing settings`,
      })),
      (t[18] = g))
    : (g = t[18]);
  let _;
  t[19] !== m || t[20] !== h
    ? ((_ = (0, $.jsx)(N, {
        "aria-label": m,
        color: `outlineSurface`,
        size: `toolbar`,
        onClick: h,
        children: g,
      })),
      (t[19] = m),
      (t[20] = h),
      (t[21] = _))
    : (_ = t[21]);
  let v;
  return (
    t[22] !== _ || t[23] !== p
      ? ((v = (0, $.jsx)(R, {
          labelWeight: `normal`,
          layout: `split`,
          label: c,
          description: l,
          control: (0, $.jsxs)(`div`, {
            className: `flex items-center gap-2 max-sm:w-full max-sm:justify-between`,
            children: [p, _],
          }),
        })),
        (t[22] = _),
        (t[23] = p),
        (t[24] = v))
      : (v = t[24]),
    v
  );
}
function kr(e) {
  let t = (0, Nr.c)(51),
    {
      onClose: r,
      onDeleteStart: i,
      onDeleteError: a,
      onDeleted: o,
      projectId: s,
      siteSlug: c,
      siteTitle: l,
    } = e,
    u = tt(b),
    d = Ae(He, s),
    f = de(),
    [p, m] = (0, Pr.useState)(``),
    h;
  t[0] === l
    ? (h = t[1])
    : ((h = (0, $.jsx)(L, {
        id: `appgenSettings.deleteDialog.title`,
        defaultMessage: `Delete {siteTitle}?`,
        description: `Title for dialog confirming deletion of a site`,
        values: { siteTitle: l },
      })),
      (t[0] = l),
      (t[1] = h));
  let g = h,
    _ = d.isPending,
    v = !d.isPending,
    y;
  t[2] !== d.isPending || t[3] !== r
    ? ((y = (e) => {
        !e && !d.isPending && r();
      }),
      (t[2] = d.isPending),
      (t[3] = r),
      (t[4] = y))
    : (y = t[4]);
  let S;
  t[5] !== p ||
  t[6] !== d ||
  t[7] !== f ||
  t[8] !== r ||
  t[9] !== a ||
  t[10] !== i ||
  t[11] !== o ||
  t[12] !== u ||
  t[13] !== c
    ? ((S = (e) => {
        (e.preventDefault(),
          !(p !== c || d.isPending) &&
            i() &&
            d.mutateAsync().then(
              () => {
                (u.get(Te).success(
                  f.formatMessage({
                    id: `appgenSettings.deleteDialog.success`,
                    defaultMessage: `Site deleted`,
                    description: `Success toast shown after deleting a site`,
                  }),
                ),
                  r(),
                  o());
              },
              () => {
                (a(),
                  u.get(Te).danger(
                    f.formatMessage({
                      id: `appgenSettings.deleteDialog.error`,
                      defaultMessage: `Unable to delete site`,
                      description: `Error toast shown when deleting a site fails`,
                    }),
                    {
                      errorAnalytics: {
                        toastId: `sites_settings_delete_error`,
                      },
                    },
                  ));
              },
            ));
      }),
      (t[5] = p),
      (t[6] = d),
      (t[7] = f),
      (t[8] = r),
      (t[9] = a),
      (t[10] = i),
      (t[11] = o),
      (t[12] = u),
      (t[13] = c),
      (t[14] = S))
    : (S = t[14]);
  let C;
  t[15] === g
    ? (C = t[16])
    : ((C = (0, $.jsx)(Y, { className: `contents`, children: g })),
      (t[15] = g),
      (t[16] = C));
  let w;
  t[17] === c
    ? (w = t[18])
    : ((w = (0, $.jsx)(n, {
        className: `contents`,
        children: (0, $.jsx)(L, {
          id: `appgenSettings.deleteDialog.subtitle`,
          defaultMessage: `Deleting your site will take it offline permanently and delete any data users have uploaded. Please type <strong>{siteSlug}</strong> below:`,
          description: `Subtitle for dialog confirming deletion of a site`,
          values: { siteSlug: c, strong: Ar },
        }),
      })),
      (t[17] = c),
      (t[18] = w));
  let T;
  t[19] !== C || t[20] !== w
    ? ((T = (0, $.jsx)(`div`, {
        className: `flex w-full flex-col`,
        children: (0, $.jsx)(x, {
          title: C,
          titleClassName: `truncate pe-8`,
          subtitle: w,
        }),
      })),
      (t[19] = C),
      (t[20] = w),
      (t[21] = T))
    : (T = t[21]);
  let E;
  t[22] === f
    ? (E = t[23])
    : ((E = f.formatMessage({
        id: `appgenSettings.deleteDialog.slugInputLabel`,
        defaultMessage: `Site slug`,
        description: `Accessible label for the site slug input used to confirm site deletion`,
      })),
      (t[22] = f),
      (t[23] = E));
  let D;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (e) => {
        m(e.target.value);
      }),
      (t[24] = D))
    : (D = t[24]);
  let O;
  t[25] !== p || t[26] !== d.isPending || t[27] !== c || t[28] !== E
    ? ((O = (0, $.jsx)(te, {
        children: (0, $.jsx)(Gt, {
          variant: `code`,
          "aria-label": E,
          autoFocus: !0,
          disabled: d.isPending,
          placeholder: c,
          spellCheck: !1,
          type: `text`,
          value: p,
          onChange: D,
        }),
      })),
      (t[25] = p),
      (t[26] = d.isPending),
      (t[27] = c),
      (t[28] = E),
      (t[29] = O))
    : (O = t[29]);
  let ee;
  t[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ee = (0, $.jsx)(L, {
        id: `appgenSettings.deleteDialog.cancel`,
        defaultMessage: `Cancel`,
        description: `Cancel button label for delete site confirmation dialog`,
      })),
      (t[30] = ee))
    : (ee = t[30]);
  let k;
  t[31] !== d.isPending || t[32] !== r
    ? ((k = (0, $.jsx)(N, {
        color: `ghost`,
        disabled: d.isPending,
        type: `button`,
        onClick: r,
        children: ee,
      })),
      (t[31] = d.isPending),
      (t[32] = r),
      (t[33] = k))
    : (k = t[33]);
  let A = p !== c || d.isPending,
    j;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, $.jsx)(L, {
        id: `appgenSettings.deleteDialog.confirm`,
        defaultMessage: `Permanently delete`,
        description: `Confirm button label for delete site confirmation dialog`,
      })),
      (t[34] = j))
    : (j = t[34]);
  let M;
  t[35] !== d.isPending || t[36] !== A
    ? ((M = (0, $.jsx)(N, {
        color: `danger`,
        disabled: A,
        loading: d.isPending,
        type: `submit`,
        children: j,
      })),
      (t[35] = d.isPending),
      (t[36] = A),
      (t[37] = M))
    : (M = t[37]);
  let P;
  t[38] !== k || t[39] !== M
    ? ((P = (0, $.jsx)(te, {
        children: (0, $.jsxs)(xe, { children: [k, M] }),
      })),
      (t[38] = k),
      (t[39] = M),
      (t[40] = P))
    : (P = t[40]);
  let F;
  t[41] !== O || t[42] !== P || t[43] !== S || t[44] !== T
    ? ((F = (0, $.jsxs)(q, {
        as: `form`,
        className: `gap-4 px-4 py-3`,
        onSubmit: S,
        children: [T, O, P],
      })),
      (t[41] = O),
      (t[42] = P),
      (t[43] = S),
      (t[44] = T),
      (t[45] = F))
    : (F = t[45]);
  let I;
  return (
    t[46] !== d.isPending || t[47] !== F || t[48] !== v || t[49] !== y
      ? ((I = (0, $.jsx)(ke, {
          open: !0,
          size: `compact`,
          shouldIgnoreClickOutside: _,
          showDialogClose: v,
          onOpenChange: y,
          children: F,
        })),
        (t[46] = d.isPending),
        (t[47] = F),
        (t[48] = v),
        (t[49] = y),
        (t[50] = I))
      : (I = t[50]),
    I
  );
}
function Ar(e) {
  return (0, $.jsx)(`strong`, { children: e });
}
function jr(e) {
  let t = (0, Nr.c)(6),
    { onRetry: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, $.jsx)(L, {
        id: `appgenSettings.error.retry`,
        defaultMessage: `Retry`,
        description: `Button to retry loading Site settings after a load failure`,
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  t[1] === n
    ? (i = t[2])
    : ((i = (0, $.jsx)(N, { color: `outline`, onClick: n, children: r })),
      (t[1] = n),
      (t[2] = i));
  let a;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, $.jsx)(L, {
        id: `appgenSettings.error.title`,
        defaultMessage: `Unable to load site settings`,
        description: `Error state title for the site settings page`,
      })),
      (t[3] = a))
    : (a = t[3]);
  let o;
  return (
    t[4] === i
      ? (o = t[5])
      : ((o = (0, $.jsx)(Vt, { layout: `page`, actions: i, title: a })),
        (t[4] = i),
        (t[5] = o)),
    o
  );
}
function Mr(e) {
  if (e instanceof Xe)
    try {
      return G({ detail: G({ type: E() }) }).safeParse(JSON.parse(e.message))
        .data?.detail.type;
    } catch {
      return;
    }
}
var Nr, Pr, $, Fr, Ir, Lr, Rr;
function zr() {
  return (zr = e(() => {
    ((Nr = ft()),
      U(),
      P(),
      st(),
      gt(),
      Ge(),
      Ve(),
      (Pr = J()),
      B(),
      we(),
      _t(),
      rt(),
      re(),
      pt(),
      Ee(),
      Pt(),
      Mt(),
      O(),
      Rt(),
      ge(),
      Oe(),
      k(),
      qt(),
      zt(),
      y(),
      m(),
      w(),
      Ye(),
      bn(),
      ln(),
      cn(),
      Vn(),
      Yn(),
      bt(),
      j(),
      Ht(),
      tn(),
      er(),
      rn(),
      on(),
      Zt(),
      Lt(),
      lr(),
      dr(),
      fn(),
      gr(),
      V(),
      ($ = Be()),
      (Fr = `appgen-settings-site-title-error`),
      (Ir = 1e3),
      (Lr = 66e4),
      (Rr = d({
        title: {
          id: `appgenSettings.save.titleError`,
          defaultMessage: `The site name couldn’t be saved. Your edit is still here; select Retry to try again.`,
          description: `Persistent inline error and toast after the Site settings name update fails. The Site owner retains the draft and can retry the automatic save; any environment-variable update succeeded or was unnecessary. No placeholders.`,
        },
        environment: {
          id: `appgenSettings.save.environmentError`,
          defaultMessage: `Environment variables couldn’t be saved. Your edits are still here; select Retry to try again.`,
          description: `Persistent inline error and toast after Site environment variables fail to save. The Site owner retains the draft and can retry the automatic save; any name update succeeded or was unnecessary. No placeholders.`,
        },
        both: {
          id: `appgenSettings.save.allError`,
          defaultMessage: `The site name and environment variables couldn’t be saved. Your edits are still here; select Retry to try again.`,
          description: `Persistent inline error and toast after both Site settings updates fail. Reassure the Site owner that the name and environment-variable drafts remain available and explain the Save retry action. No placeholders.`,
        },
      })));
  }))();
}
export { _r as n, zr as r, yr as t };
//# sourceMappingURL=appgen-settings-page-7d3d62639914.js.map
