import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $5 as t,
  $Rt as n,
  Ay as r,
  CEt as i,
  Dqt as a,
  EEt as o,
  Ejt as s,
  Ey as c,
  FG as l,
  Fy as u,
  GJt as d,
  Gjt as f,
  HMt as p,
  KJt as m,
  ME as h,
  MEt as g,
  NE as _,
  Nin as v,
  Ny as y,
  Oin as b,
  PE as x,
  PG as S,
  R5t as C,
  Rin as w,
  Sin as T,
  T7t as E,
  Ty as D,
  UMt as O,
  UPt as k,
  W6 as A,
  WMt as j,
  Wjt as M,
  Y5t as N,
  YPt as P,
  ZRt as F,
  _7t as ee,
  ajt as I,
  c6 as L,
  cC as R,
  cfn as z,
  cjt as te,
  d6 as ne,
  d7t as re,
  dQ as ie,
  dYt as ae,
  eln as B,
  f7t as V,
  fZt as oe,
  gC as se,
  i7t as ce,
  ikt as le,
  jEt as ue,
  k7t as de,
  kjt as fe,
  kqt as pe,
  m7t as me,
  mC as he,
  mkt as ge,
  n7t as _e,
  oC as ve,
  pC as ye,
  pQ as be,
  pZt as xe,
  s7t as Se,
  sfn as H,
  uYt as Ce,
  vtt as we,
  y7t as Te,
} from "./app-shared-122c56612a72.js";
import {
  $d as Ee,
  B0t as De,
  CNn as Oe,
  CPn as ke,
  Dx as Ae,
  GD as je,
  HD as Me,
  ONn as Ne,
  Ox as Pe,
  SPn as Fe,
  TPn as Ie,
  Uln as Le,
  Uz as Re,
  V0t as ze,
  Vln as Be,
  WD as Ve,
  Wz as He,
  XS as U,
  Xln as Ue,
  Xvn as We,
  Yln as Ge,
  Yvn as Ke,
  ZS as qe,
  Zln as Je,
  a2t as Ye,
  aO as Xe,
  bPn as Ze,
  cNn as Qe,
  d9 as $e,
  ef as et,
  eyn as tt,
  f9 as nt,
  iO as rt,
  nZt as it,
  o2t as at,
  q0t as ot,
  qln as st,
  rO as ct,
  sO as lt,
  tNn as ut,
  tZt as dt,
  tyn as ft,
  wPn as pt,
  xPn as mt,
} from "./app-initial-69cd8dbddec5.js";
import { Xl as ht, Yl as gt } from "./app-primary-1a9a7a89414a.js";
import { i as _t, n as vt } from "./view-page-f83503e2d20c.js";
import { n as yt, t as bt } from "./code-review-access-1d600d7192e8.js";
import {
  a as xt,
  i as St,
  o as Ct,
  r as wt,
} from "./cloud-preferences-4c392290418b.js";
function W(e) {
  let t = (0, jt.c)(10),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ label: r, description: n, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i));
  let a;
  t[4] === i
    ? (a = t[5])
    : ((a = (e) => (0, G.jsx)(Tt, { ...i, ...e })), (t[4] = i), (t[5] = a));
  let o;
  return (
    t[6] !== n || t[7] !== r || t[8] !== a
      ? ((o = (0, G.jsx)(y, { label: r, description: n, control: a })),
        (t[6] = n),
        (t[7] = r),
        (t[8] = a),
        (t[9] = o))
      : (o = t[9]),
    o
  );
}
function Tt(e) {
  let t = (0, jt.c)(40),
    n,
    r,
    i,
    a,
    o,
    s,
    c;
  t[0] === e
    ? ((n = t[1]),
      (r = t[2]),
      (i = t[3]),
      (a = t[4]),
      (o = t[5]),
      (s = t[6]),
      (c = t[7]))
    : (({
        value: c,
        options: a,
        disabled: r,
        onChange: i,
        renderLabel: s,
        renderDescription: o,
        ...n
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c));
  let l = (0, Mt.useId)(),
    u = o == null ? void 0 : `panelWide`,
    d = n[`aria-labelledby`] == null ? void 0 : `${n[`aria-labelledby`]} ${l}`,
    f;
  t[8] !== n || t[9] !== l
    ? ((f =
        n[`aria-label`] == null
          ? n[`aria-describedby`]
          : [n[`aria-describedby`], l].filter(Et).join(` `)),
      (t[8] = n),
      (t[9] = l),
      (t[10] = f))
    : (f = t[10]);
  let p;
  t[11] !== s || t[12] !== c
    ? ((p = s(c)), (t[11] = s), (t[12] = c), (t[13] = p))
    : (p = t[13]);
  let m;
  t[14] !== p || t[15] !== l
    ? ((m = (0, G.jsx)(`span`, { id: l, children: p })),
      (t[14] = p),
      (t[15] = l),
      (t[16] = m))
    : (m = t[16]);
  let h;
  t[17] !== n || t[18] !== r || t[19] !== d || t[20] !== f || t[21] !== m
    ? ((h = (0, G.jsx)(Me, {
        ...n,
        "aria-labelledby": d,
        "aria-describedby": f,
        disabled: r,
        children: m,
      })),
      (t[17] = n),
      (t[18] = r),
      (t[19] = d),
      (t[20] = f),
      (t[21] = m),
      (t[22] = h))
    : (h = t[22]);
  let g;
  if (t[23] !== i || t[24] !== a || t[25] !== o || t[26] !== s) {
    let e;
    (t[28] !== i || t[29] !== o || t[30] !== s
      ? ((e = (e) =>
          (0, G.jsx)(
            R.RadioItem,
            { value: e, onSelect: () => i(e), SubText: o?.(e), children: s(e) },
            e,
          )),
        (t[28] = i),
        (t[29] = o),
        (t[30] = s),
        (t[31] = e))
      : (e = t[31]),
      (g = a.map(e)),
      (t[23] = i),
      (t[24] = a),
      (t[25] = o),
      (t[26] = s),
      (t[27] = g));
  } else g = t[27];
  let _;
  t[32] !== g || t[33] !== c
    ? ((_ = (0, G.jsx)(R.RadioGroup, { value: c, children: g })),
      (t[32] = g),
      (t[33] = c),
      (t[34] = _))
    : (_ = t[34]);
  let v;
  return (
    t[35] !== r || t[36] !== u || t[37] !== h || t[38] !== _
      ? ((v = (0, G.jsx)(ve, {
          contentWidth: u,
          disabled: r,
          triggerButton: h,
          children: _,
        })),
        (t[35] = r),
        (t[36] = u),
        (t[37] = h),
        (t[38] = _),
        (t[39] = v))
      : (v = t[39]),
    v
  );
}
function Et(e) {
  return e != null;
}
function Dt(e) {
  let t = (0, jt.c)(26),
    {
      title: n,
      children: r,
      security: i,
      preferences: a,
      disabled: o,
      onUpdate: s,
    } = e,
    c = i !== void 0 && i,
    l = a.global_review_preference !== `never_review`,
    u = a.review_preference === `team` ? `team` : `personal`;
  a.global_review_preference === `review_everyone` && (u = `everyone`);
  let d;
  t[0] === n
    ? (d = t[1])
    : ((d = (0, G.jsx)(U.Header, { title: n })), (t[0] = n), (t[1] = d));
  let f = String(c),
    p;
  t[2] === f
    ? (p = t[3])
    : ((p = (0, G.jsx)(v, {
        id: `settings.codeReview.repository.automatic`,
        defaultMessage: `{security, select, true {Auto security review} other {Automatic review}}`,
        description: `Label for the repository setting that enables automatic reviews. Security reviews look for vulnerabilities; the other option reviews code.`,
        values: { security: f },
      })),
      (t[2] = f),
      (t[3] = p));
  let m;
  t[4] === l
    ? (m = t[5])
    : ((m = l
        ? void 0
        : (0, G.jsx)(v, {
            id: `settings.codeReview.repository.manualReviewNotice`,
            defaultMessage: `You can still request a review with @codex`,
            description: `Notice shown while automatic repository reviews are disabled. Signed-in Codex users can request a manual review by mentioning @codex.`,
          })),
      (t[4] = l),
      (t[5] = m));
  let h;
  t[6] !== o || t[7] !== l || t[8] !== s
    ? ((h = (e) =>
        (0, G.jsx)(he, {
          ...e,
          checked: l,
          disabled: o,
          onChange: (e) =>
            s({
              global_review_preference: e
                ? `review_if_enabled`
                : `never_review`,
            }),
        })),
      (t[6] = o),
      (t[7] = l),
      (t[8] = s),
      (t[9] = h))
    : (h = t[9]);
  let g;
  t[10] !== p || t[11] !== m || t[12] !== h
    ? ((g = (0, G.jsx)(y, { label: p, description: m, control: h })),
      (t[10] = p),
      (t[11] = m),
      (t[12] = h),
      (t[13] = g))
    : (g = t[13]);
  let _;
  t[14] !== o || t[15] !== l || t[16] !== s || t[17] !== u
    ? ((_ = l
        ? (0, G.jsx)(W, {
            label: (0, G.jsx)(v, {
              id: `settings.codeReview.repository.scope`,
              defaultMessage: `Review`,
              description: `Label for selecting whose pull requests receive automatic reviews in repository settings.`,
            }),
            value: u,
            options: [`everyone`, `team`, `personal`],
            disabled: o,
            onChange: (e) =>
              s({
                global_review_preference:
                  e === `everyone` ? `review_everyone` : `review_if_enabled`,
                review_preference: e === `personal` ? `never` : `team`,
              }),
            renderLabel: Ot,
          })
        : null),
      (t[14] = o),
      (t[15] = l),
      (t[16] = s),
      (t[17] = u),
      (t[18] = _))
    : (_ = t[18]);
  let b = l ? r : null,
    x;
  t[19] !== g || t[20] !== _ || t[21] !== b
    ? ((x = (0, G.jsx)(U.Content, {
        children: (0, G.jsxs)(D, { children: [g, _, b] }),
      })),
      (t[19] = g),
      (t[20] = _),
      (t[21] = b),
      (t[22] = x))
    : (x = t[22]);
  let S;
  return (
    t[23] !== x || t[24] !== d
      ? ((S = (0, G.jsxs)(U, { children: [d, x] })),
        (t[23] = x),
        (t[24] = d),
        (t[25] = S))
      : (S = t[25]),
    S
  );
}
function Ot(e) {
  return (0, G.jsx)(v, {
    id: `settings.codeReview.repository.scope.option`,
    defaultMessage: `{scope, select, everyone {All PRs} team {Team PRs} other {Follow personal preferences}}`,
    description: `Automatic review scope in repository settings. All PRs includes every contributor, Team PRs preserves an existing workspace setting, and Follow personal preferences lets each contributor opt in. PR means pull request.`,
    values: { scope: e },
  });
}
function kt(e) {
  let t = (0, jt.c)(2),
    { value: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, G.jsx)(v, {
          id: `settings.codeReview.repository.trigger.option`,
          defaultMessage: `{value, select, personal {Follow personal preferences} pr_open {On PR open} every_push {On every push} smart_detect {Smart detect (Experimental)} code_review {Whenever code review runs} other {Unknown}}`,
          description: `Options for when automatic repository reviews run. PR means pull request. Smart detect lets Codex decide whether changed code needs another review.`,
          values: { value: n },
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function At(e) {
  let t = (0, jt.c)(2),
    { value: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, G.jsx)(v, {
          id: `settings.codeReview.repository.severity.option.v2`,
          defaultMessage: `{value, select, critical {Critical} high {High} medium {Medium} low {Low} inherit {Use repository setting} other {Unknown}}`,
          description: `Minimum severity of vulnerability findings reported or blocked by repository security review. The inherit option uses the corresponding automatic or manual repository setting for a path override.`,
          values: { value: n },
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var jt, Mt, G;
function Nt() {
  return (Nt = e(() => {
    ((jt = H()), (Mt = z()), b(), ye(), se(), qe(), u(), je(), c(), (G = B()));
  }))();
}
function Pt(e, t) {
  let n = e,
    r = /^https?:\/\//i.test(n),
    i = n.replace(/^www\./i, ``),
    a = t === `gitlab` ? `gitlab.com/` : `github.com/`;
  if (r || i.toLowerCase().startsWith(a)) {
    let e = URL.parse(r ? n : `https://${i}`);
    if (e == null) return null;
    n = e.pathname;
  }
  (t === `github` && (n = n.toLowerCase()), (n = n.replace(/\.git$/, ``)));
  let o = n.split(`/`).filter(Boolean);
  if (t === `gitlab`) {
    let e = o.findIndex((e, t) => t >= 2 && e === `-`);
    e !== -1 && (o = o.slice(0, e));
  }
  return o.length < 2
    ? null
    : t === `gitlab`
      ? o.join(`/`)
      : o.slice(0, 2).join(`/`);
}
var Ft, It, Lt, Rt, zt;
function Bt() {
  return (Bt = e(() => {
    (V(),
      Ze(),
      ge(),
      m(),
      f(),
      te(),
      s(),
      (Ft = 8),
      1e3 / Ft,
      (It = de(d, (e, { get: t }) => ({
        queryKey: [`repository-review-connectors`, t(le), e],
        queryFn: () =>
          mt({ provider: e, applyEligibilityFilter: !0, connectedOnly: !0 }),
        retry: !1,
        refetchOnMount: !0,
        refetchOnWindowFocus: !0,
        staleTime: M.FIVE_MINUTES,
      }))),
      (Lt = de(d, (e, { get: t }) => ({
        queryKey: [`repository-review-settings`, t(le), `list`, e],
        queryFn: async () => {
          let t = e.search.trim();
          if (t.length === 0 && e.provider === `gitlab`)
            return I.safeGet(`/wham/settings/code_review`, {
              parameters: {
                query: {
                  provider: e.provider,
                  next_token: e.nextToken,
                  connector_id: e.connectorId,
                  per_page: Ft,
                },
              },
            });
          let n = Number(e.nextToken ?? 1),
            r = Pt(t, e.provider);
          if (n === 1 && r != null)
            try {
              let t = await I.safeGet(`/wham/settings/code_review/{repo_id}`, {
                expectedErrorStatuses: [400, 403, 404],
                parameters: {
                  path: { repo_id: `${e.provider}-${r}` },
                  query: { connector_id: e.connectorId },
                },
              });
              return {
                repo_review_settings: t.repository.archived ? [] : [t],
                next_token: null,
              };
            } catch (e) {
              if (!(e instanceof fe) || ![400, 403, 404].includes(e.status))
                throw e;
            }
          let i = await I.safeGet(`/wham/settings/code_review_search`, {
            parameters: {
              query: {
                query:
                  e.provider === `github` ? `${t} archived:false`.trim() : t,
                limit: Ft,
                page: n,
                provider: e.provider,
                connector_id: e.connectorId,
              },
            },
          });
          return {
            ...i,
            next_token:
              i.repo_review_settings.length < Ft ||
              (e.provider === `github` && n >= 125)
                ? null
                : String(n + 1),
          };
        },
        retry: !1,
        refetchOnMount: !0,
        staleTime: M.FIVE_MINUTES,
      }))),
      (Rt = de(d, (e, { get: t }) => ({
        queryKey: [`repository-review-settings`, t(le), `detail`, e],
        queryFn: () =>
          I.safeGet(`/wham/settings/code_review/{repo_id}`, {
            parameters: { path: { repo_id: e } },
          }),
        retry: !1,
        refetchOnMount: !0,
        staleTime: M.FIVE_MINUTES,
      }))),
      (zt = E(d, (e, { scope: t }) => ({
        mutationFn: (e) =>
          I.safePatch(`/wham/settings/code_review`, {
            expectedErrorStatuses: [400, 403, 409],
            requestBody: { repo_review_settings: [e] },
          }),
        onSuccess: async () => {
          await t.queryClient.invalidateQueries({
            queryKey: [`repository-review-settings`],
          });
        },
        onError: async (n) => {
          n instanceof fe &&
            n.status === 409 &&
            (await t.query.invalidate(Rt, e));
        },
      }))));
  }))();
}
function Vt(e) {
  let t = (0, qt.c)(59),
    { provider: n, onProviderChange: r, onSelectRepository: i } = e,
    a = w(),
    [o, s] = (0, Jt.useState)(``),
    c;
  t[0] === o ? (c = t[1]) : ((c = o.trim()), (t[0] = o), (t[1] = c));
  let l = at(c, 200),
    { data: u, isPending: d, isError: f, refetch: p } = xt(),
    { data: m, isPending: g, isError: _, refetch: b } = ee(It, n),
    [x, S] = (0, Jt.useState)(null),
    C =
      n === `github`
        ? u?.preferred_github_connector_id
        : u?.preferred_gitlab_connector_id,
    T = n === `github` ? `GitHub` : `GitLab`,
    E;
  t[2] !== m || t[3] !== C || t[4] !== x
    ? ((E = m?.find((e) => e.id === x) ?? m?.find((e) => e.id === C) ?? m?.[0]),
      (t[2] = m),
      (t[3] = C),
      (t[4] = x),
      (t[5] = E))
    : (E = t[5]);
  let O = E,
    k;
  if (g || d) {
    let e;
    (t[6] === T
      ? (e = t[7])
      : ((e = (0, K.jsx)(ct, {
          children: (0, K.jsx)(v, {
            id: `settings.codeReview.repositories.connections.loading.v2`,
            defaultMessage: `Loading {provider} connections…`,
            description: `Loading state while selecting the user's saved or connected account for repository review settings. The provider is GitHub or GitLab.`,
            values: { provider: T },
          }),
        })),
        (t[6] = T),
        (t[7] = e)),
      (k = e));
  } else if (_ || f) {
    let e;
    t[8] === T
      ? (e = t[9])
      : ((e = (0, K.jsx)(v, {
          id: `settings.codeReview.repositories.connections.error.v2`,
          defaultMessage: `Unable to load {provider} connections`,
          description: `Error shown when available accounts or the preferred account cannot be loaded for repository review settings. The provider is GitHub or GitLab.`,
          values: { provider: T },
        })),
        (t[8] = T),
        (t[9] = e));
    let n;
    t[10] !== b || t[11] !== p
      ? ((n = () => {
          (b(), p());
        }),
        (t[10] = b),
        (t[11] = p),
        (t[12] = n))
      : (n = t[12]);
    let r;
    t[13] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, K.jsx)(v, {
          id: `settings.codeReview.repositories.connections.retry`,
          defaultMessage: `Retry`,
          description: `Retry loading available connections and the preferred account for repository review settings.`,
        })),
        (t[13] = r))
      : (r = t[13]);
    let i;
    t[14] === n
      ? (i = t[15])
      : ((i = (0, K.jsx)(h, {
          color: `secondary`,
          size: `toolbar`,
          onClick: n,
          children: r,
        })),
        (t[14] = n),
        (t[15] = i));
    let a;
    (t[16] !== e || t[17] !== i
      ? ((a = (0, K.jsx)(D, {
          children: (0, K.jsx)(y, { label: e, control: i }),
        })),
        (t[16] = e),
        (t[17] = i),
        (t[18] = a))
      : (a = t[18]),
      (k = a));
  } else if (O == null) {
    let e;
    (t[19] === T
      ? (e = t[20])
      : ((e = (0, K.jsx)(Ee, {
          layout: `settings-row`,
          children: (0, K.jsx)(v, {
            id: `settings.codeReview.repositories.connections.empty.v2`,
            defaultMessage: `Connect a {provider} account to configure repository reviews`,
            description: `Empty state when the user has no linked account available for repository review settings. The provider is GitHub or GitLab.`,
            values: { provider: T },
          }),
        })),
        (t[19] = T),
        (t[20] = e)),
      (k = e));
  } else {
    let e;
    t[21] !== O.id || t[22] !== m || t[23] !== T
      ? ((e =
          m != null && m.length > 1
            ? (0, K.jsx)(D, {
                children: (0, K.jsx)(W, {
                  label: (0, K.jsx)(v, {
                    id: `settings.codeReview.repositories.connection.v2`,
                    defaultMessage: `{provider} connection`,
                    description: `Label for selecting which connected account supplies repositories in review settings, including private server instances. The provider is GitHub or GitLab.`,
                    values: { provider: T },
                  }),
                  value: O.id,
                  options: m.map(Ut),
                  disabled: !1,
                  onChange: S,
                  renderLabel: (e) => m.find((t) => t.id === e)?.name,
                }),
              })
            : null),
        (t[21] = O.id),
        (t[22] = m),
        (t[23] = T),
        (t[24] = e))
      : (e = t[24]);
    let r = `${O.id}:${l}`,
      a;
    t[25] !== O.id || t[26] !== l || t[27] !== i || t[28] !== n || t[29] !== r
      ? ((a = (0, K.jsx)(
          Wt,
          { provider: n, connectorId: O.id, search: l, onSelectRepository: i },
          r,
        )),
        (t[25] = O.id),
        (t[26] = l),
        (t[27] = i),
        (t[28] = n),
        (t[29] = r),
        (t[30] = a))
      : (a = t[30]);
    let o;
    (t[31] !== e || t[32] !== a
      ? ((o = (0, K.jsxs)(K.Fragment, { children: [e, a] })),
        (t[31] = e),
        (t[32] = a),
        (t[33] = o))
      : (o = t[33]),
      (k = o));
  }
  let A;
  t[34] === a
    ? (A = t[35])
    : ((A = a.formatMessage({
        id: `settings.codeReview.repositories.provider`,
        defaultMessage: `Git provider`,
        description: `Accessible label for choosing GitHub or GitLab repositories in cloud review settings`,
      })),
      (t[34] = a),
      (t[35] = A));
  let j;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = [`github`, `gitlab`]), (t[36] = j))
    : (j = t[36]);
  let M;
  t[37] !== r || t[38] !== n || t[39] !== A
    ? ((M = (0, K.jsx)(Tt, {
        "aria-label": A,
        value: n,
        options: j,
        disabled: !1,
        onChange: r,
        renderLabel: Ht,
      })),
      (t[37] = r),
      (t[38] = n),
      (t[39] = A),
      (t[40] = M))
    : (M = t[40]);
  let N, P;
  t[41] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, K.jsx)(v, {
        id: `settings.codeReview.repositories.title`,
        defaultMessage: `Repositories`,
        description: `Heading for repositories with configurable code and security reviews`,
      })),
      (P = (0, K.jsx)(v, {
        id: `settings.codeReview.repositories.description`,
        defaultMessage: `Choose a repository to configure its automatic reviews`,
        description: `Description of the repository list in Code Review settings`,
      })),
      (t[41] = N),
      (t[42] = P))
    : ((N = t[41]), (P = t[42]));
  let F;
  t[43] === M
    ? (F = t[44])
    : ((F = (0, K.jsx)(U.Header, { actions: M, title: N, subtitle: P })),
      (t[43] = M),
      (t[44] = F));
  let I;
  t[45] === a
    ? (I = t[46])
    : ((I = a.formatMessage({
        id: `settings.codeReview.repositories.search.label`,
        defaultMessage: `Search repositories`,
        description: `Accessible label for the repository search in Code Review settings`,
      })),
      (t[45] = a),
      (t[46] = I));
  let L;
  t[47] === a
    ? (L = t[48])
    : ((L = a.formatMessage({
        id: `settings.codeReview.repositories.search.placeholder`,
        defaultMessage: `Search repositories`,
        description: `Placeholder for the repository search in Code Review settings`,
      })),
      (t[47] = a),
      (t[48] = L));
  let R;
  t[49] !== o || t[50] !== L || t[51] !== I
    ? ((R = (0, K.jsx)($e, {
        id: `code-review-repository-search`,
        inputRole: `searchbox`,
        label: I,
        placeholder: L,
        maxLength: 256,
        searchQuery: o,
        onSearchQueryChange: s,
      })),
      (t[49] = o),
      (t[50] = L),
      (t[51] = I),
      (t[52] = R))
    : (R = t[52]);
  let z;
  t[53] !== k || t[54] !== R
    ? ((z = (0, K.jsxs)(U.Content, { children: [R, k] })),
      (t[53] = k),
      (t[54] = R),
      (t[55] = z))
    : (z = t[55]);
  let te;
  return (
    t[56] !== z || t[57] !== F
      ? ((te = (0, K.jsxs)(U, { children: [F, z] })),
        (t[56] = z),
        (t[57] = F),
        (t[58] = te))
      : (te = t[58]),
    te
  );
}
function Ht(e) {
  return e === `github` ? `GitHub` : `GitLab`;
}
function Ut(e) {
  return e.id;
}
function Wt(e) {
  let t = (0, qt.c)(33),
    { provider: n, connectorId: i, search: a, onSelectRepository: o } = e,
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = [null]), (t[0] = s))
    : (s = t[0]);
  let [c, l] = (0, Jt.useState)(s),
    u;
  t[1] === c ? (u = t[2]) : ((u = c.at(-1)), (t[1] = c), (t[2] = u));
  let d;
  t[3] !== i || t[4] !== n || t[5] !== a || t[6] !== u
    ? ((d = { provider: n, connectorId: i, search: a, nextToken: u }),
      (t[3] = i),
      (t[4] = n),
      (t[5] = a),
      (t[6] = u),
      (t[7] = d))
    : (d = t[7]);
  let {
      data: f,
      isError: p,
      isPending: m,
      isFetching: g,
      refetch: _,
    } = ee(Lt, d),
    b;
  if (m) {
    let e;
    (t[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, K.jsx)(ct, {
          children: (0, K.jsx)(v, {
            id: `settings.codeReview.repositories.loading`,
            defaultMessage: `Loading repositories…`,
            description: `Loading state for the repository list in Code Review settings`,
          }),
        })),
        (t[8] = e))
      : (e = t[8]),
      (b = e));
  } else if (p || f == null) {
    let e;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, K.jsx)(v, {
          id: `settings.codeReview.repositories.error`,
          defaultMessage: `Unable to load repositories`,
          description: `Error shown when Code Review cannot load the user's repositories`,
        })),
        (t[9] = e))
      : (e = t[9]);
    let n;
    t[10] === _
      ? (n = t[11])
      : ((n = () => void _()), (t[10] = _), (t[11] = n));
    let r;
    t[12] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, K.jsx)(v, {
          id: `settings.codeReview.repositories.retry`,
          defaultMessage: `Retry`,
          description: `Button to retry loading repositories in Code Review settings`,
        })),
        (t[12] = r))
      : (r = t[12]);
    let i;
    (t[13] === n
      ? (i = t[14])
      : ((i = (0, K.jsx)(D, {
          children: (0, K.jsx)(y, {
            label: e,
            control: (0, K.jsx)(h, {
              color: `secondary`,
              size: `toolbar`,
              onClick: n,
              children: r,
            }),
          }),
        })),
        (t[13] = n),
        (t[14] = i)),
      (b = i));
  } else {
    let e;
    t[15] !== f.repo_review_settings || t[16] !== o
      ? ((e =
          f.repo_review_settings.length === 0
            ? (0, K.jsx)(Ee, {
                layout: `settings-row`,
                children: (0, K.jsx)(v, {
                  id: `settings.codeReview.repositories.empty`,
                  defaultMessage: `No repositories found`,
                  description: `Empty state for the repository list or search in Code Review settings`,
                }),
              })
            : f.repo_review_settings.map((e) =>
                (0, K.jsx)(
                  r,
                  {
                    label: e.repository.repository_full_name,
                    description: (0, K.jsx)(v, {
                      id: `settings.codeReview.repositories.status`,
                      defaultMessage: `Automatic code review: {policy, select, off {Off} all {All PRs} team {Team PRs} other {Follow personal preferences}}`,
                      description: `Summary of which pull requests are automatically reviewed in a repository`,
                      values: { policy: Kt(e) },
                    }),
                    edgeRounding: `surface`,
                    trailing: (0, K.jsx)(ne, { className: `text-secondary` }),
                    onClick: () => o(e.repository.id),
                  },
                  e.repository.id,
                ),
              )),
        (t[15] = f.repo_review_settings),
        (t[16] = o),
        (t[17] = e))
      : (e = t[17]);
    let n;
    (t[18] === e
      ? (n = t[19])
      : ((n = (0, K.jsx)(D, { children: e })), (t[18] = e), (t[19] = n)),
      (b = n));
  }
  let x;
  t[20] !== p || t[21] !== m || t[22] !== c || t[23] !== n
    ? ((x =
        !p && !m && n === `github` && Number(c.at(-1)) === 125
          ? (0, K.jsx)(Ee, {
              layout: `settings-row`,
              children: (0, K.jsx)(v, {
                id: `settings.codeReview.repositories.searchLimit`,
                defaultMessage: `Search by repository name to narrow these results`,
                description: `Guidance after reaching GitHub's repository search pagination limit. Users can change the search to find additional repositories.`,
              }),
            })
          : null),
      (t[20] = p),
      (t[21] = m),
      (t[22] = c),
      (t[23] = n),
      (t[24] = x))
    : (x = t[24]);
  let S;
  t[25] !== f?.next_token || t[26] !== g || t[27] !== c.length
    ? ((S =
        c.length > 1 || f?.next_token != null
          ? (0, K.jsxs)(`div`, {
              className: `flex items-center justify-end gap-2`,
              children: [
                (0, K.jsx)(h, {
                  color: `secondary`,
                  size: `toolbar`,
                  disabled: c.length === 1 || g,
                  onClick: () => l(Gt),
                  children: (0, K.jsx)(v, {
                    id: `settings.codeReview.repositories.previous`,
                    defaultMessage: `Previous`,
                    description: `Button to show the previous page of Code Review repositories`,
                  }),
                }),
                (0, K.jsx)(h, {
                  color: `secondary`,
                  size: `toolbar`,
                  disabled: f?.next_token == null || g,
                  onClick: () => {
                    let e = f?.next_token;
                    e != null && l((t) => [...t, e]);
                  },
                  children: (0, K.jsx)(v, {
                    id: `settings.codeReview.repositories.next`,
                    defaultMessage: `Next`,
                    description: `Button to show the next page of Code Review repositories`,
                  }),
                }),
              ],
            })
          : null),
      (t[25] = f?.next_token),
      (t[26] = g),
      (t[27] = c.length),
      (t[28] = S))
    : (S = t[28]);
  let C;
  return (
    t[29] !== b || t[30] !== x || t[31] !== S
      ? ((C = (0, K.jsxs)(K.Fragment, { children: [b, x, S] })),
        (t[29] = b),
        (t[30] = x),
        (t[31] = S),
        (t[32] = C))
      : (C = t[32]),
    C
  );
}
function Gt(e) {
  return e.slice(0, -1);
}
function Kt(e) {
  return e.global_review_preference === `never_review`
    ? `off`
    : e.global_review_preference === `review_everyone`
      ? `all`
      : e.review_preference === `team`
        ? `team`
        : `personal`;
}
var qt, Jt, K;
function Yt() {
  return (Yt = e(() => {
    ((qt = H()),
      V(),
      (Jt = z()),
      b(),
      x(),
      we(),
      et(),
      nt(),
      qe(),
      rt(),
      u(),
      c(),
      Ye(),
      wt(),
      Nt(),
      Bt(),
      (K = B()));
  }))();
}
function Xt() {
  let e = (0, Zt.c)(28),
    t = me(d),
    { accountId: r } = l(),
    { data: i } = ze(),
    a;
  e[0] !== r || e[1] !== i?.accounts
    ? ((a = i?.accounts?.find((e) => e.id === r)),
      (e[0] = r),
      (e[1] = i?.accounts),
      (e[2] = a))
    : (a = e[2]);
  let o = a,
    s = o != null,
    c;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = new Set()), (e[3] = c))
    : (c = e[3]);
  let u = (0, Qt.useRef)(c),
    f = O(`3012059064`),
    p,
    m;
  e[4] === f
    ? ((p = e[5]), (m = e[6]))
    : ((p = Date.parse(f.get(`billing_starts_at`, ``))),
      (m = f.get(`show_notice`, !1) && Number.isFinite(p)),
      (e[4] = f),
      (e[5] = p),
      (e[6] = m));
  let h = m,
    g;
  e[7] !== o || e[8] !== p || e[9] !== t
    ? ((g = () => {
        n(t, Ae, {
          billingStartsAtUtcDate: new Date(p).toISOString(),
          workspaceRole:
            o?.structure === `workspace` ? o.account_user_role : void 0,
        });
      }),
      (e[7] = o),
      (e[8] = p),
      (e[9] = t),
      (e[10] = g))
    : (g = e[10]);
  let _ = (0, Qt.useEffectEvent)(g),
    y;
  e[11] !== r || e[12] !== s || e[13] !== p || e[14] !== _ || e[15] !== h
    ? ((y = () => {
        if (!h || !r || !s) return;
        let e = `${r}:${p}`;
        u.current.has(e) || (_(), u.current.add(e));
      }),
      (e[11] = r),
      (e[12] = s),
      (e[13] = p),
      (e[14] = _),
      (e[15] = h),
      (e[16] = y))
    : (y = e[16]);
  let b;
  if (
    (e[17] !== r || e[18] !== s || e[19] !== p || e[20] !== h
      ? ((b = [r, s, p, h]),
        (e[17] = r),
        (e[18] = s),
        (e[19] = p),
        (e[20] = h),
        (e[21] = b))
      : (b = e[21]),
    (0, Qt.useEffect)(y, b),
    !h)
  )
    return null;
  let x;
  e[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, $t.jsx)(v, {
        id: `settings.codeReview.security.billingNotice.title`,
        defaultMessage: `Security Review billing is changing`,
        description: `Title of a notice to existing Security Review customers before their free preview ends`,
      })),
      (e[22] = x))
    : (x = e[22]);
  let S;
  e[23] === p
    ? (S = e[24])
    : ((S = (0, $t.jsx)(v, {
        id: `settings.codeReview.security.billingNotice.body`,
        defaultMessage: `Your Security Review preview continues until {billingStartsAt}. After that, Security Reviews automatically use your Codex allowance and credits according to your billing settings.`,
        description: `Billing transition notice for existing Security Review customers. The date and time are the end of their free preview. Existing billing settings still control credit use.`,
        values: {
          billingStartsAt: (0, $t.jsx)(T, {
            value: p,
            year: `numeric`,
            month: `long`,
            day: `numeric`,
            hour: `numeric`,
            minute: `2-digit`,
            timeZone: `UTC`,
            timeZoneName: `short`,
          }),
        },
      })),
      (e[23] = p),
      (e[24] = S));
  let C;
  e[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, $t.jsx)(Be, {
        href: `https://developers.openai.com/codex/pricing`,
        initiator: `external_link`,
        underline: `always`,
        children: (0, $t.jsx)(v, {
          id: `settings.codeReview.security.billingNotice.pricing`,
          defaultMessage: `View pricing`,
          description: `Link from the Security Review billing transition notice to Codex pricing`,
        }),
      })),
      (e[25] = C))
    : (C = e[25]);
  let w;
  return (
    e[26] === S
      ? (w = e[27])
      : ((w = (0, $t.jsx)(dt, {
          variant: `settings`,
          layout: `vertical`,
          title: x,
          content: S,
          customCtas: C,
        })),
        (e[26] = S),
        (e[27] = w)),
    w
  );
}
var Zt, Qt, $t;
function en() {
  return (en = e(() => {
    ((Zt = H()),
      Pe(),
      V(),
      (Qt = z()),
      b(),
      S(),
      De(),
      it(),
      Le(),
      F(),
      m(),
      p(),
      ($t = B()));
  }))();
}
function tn(e) {
  let t = (0, rn.c)(10),
    { repository: n } = e,
    r;
  t[0] === n ? (r = t[1]) : ((r = nn(n)), (t[0] = n), (t[1] = r));
  let i = r,
    a;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, q.jsx)(U.Header, {
        title: (0, q.jsx)(v, {
          id: `settings.codeReview.repository.instructions.title`,
          defaultMessage: `Review instructions`,
          description: `Heading for the repository file that provides instructions for code review.`,
        }),
      })),
      (t[2] = a))
    : (a = t[2]);
  let o, s, c;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, q.jsx)(A, {})),
      (s = (0, q.jsx)(v, {
        id: `settings.codeReview.repository.instructions.fileName`,
        defaultMessage: `AGENTS.md`,
        description: `Name of the repository instruction file. Keep the exact filename AGENTS.md; do not translate it.`,
      })),
      (c = (0, q.jsx)(v, {
        id: `settings.codeReview.repository.instructions.description`,
        defaultMessage: `Add review guidelines to AGENTS.md in this repository`,
        description: `Explanation that users can customize code reviews by adding guidelines to the repository's AGENTS.md file. AGENTS.md is a filename and must not be translated.`,
      })),
      (t[3] = o),
      (t[4] = s),
      (t[5] = c))
    : ((o = t[3]), (s = t[4]), (c = t[5]));
  let l;
  t[6] === i
    ? (l = t[7])
    : ((l =
        i == null
          ? null
          : (0, q.jsx)(Be, {
              href: i,
              initiator: `external_link`,
              children: (0, q.jsx)(v, {
                id: `settings.codeReview.repository.instructions.open`,
                defaultMessage: `Open file`,
                description: `Link to the repository's AGENTS.md file on its default branch in the Git provider.`,
              }),
            })),
      (t[6] = i),
      (t[7] = l));
  let u;
  return (
    t[8] === l
      ? (u = t[9])
      : ((u = (0, q.jsxs)(U, {
          children: [
            a,
            (0, q.jsx)(U.Content, {
              children: (0, q.jsx)(D, {
                children: (0, q.jsx)(y, {
                  icon: o,
                  label: s,
                  description: c,
                  control: l,
                }),
              }),
            }),
          ],
        })),
        (t[8] = l),
        (t[9] = u)),
    u
  );
}
function nn(e) {
  let t = URL.parse(e.clone_url);
  if (
    t == null ||
    ![`https:`, `http:`].includes(t.protocol) ||
    !e.default_branch
  )
    return null;
  let n = new URL(t.origin),
    r = e.id.startsWith(`gitlab-`) ? `-/blob` : `blob`;
  return (
    (n.pathname = `${t.pathname.replace(/\.git$/, ``)}/${r}/${encodeURIComponent(e.default_branch)}/AGENTS.md`),
    n.href
  );
}
var rn, q;
function an() {
  return (an = e(() => {
    ((rn = H()), b(), Le(), we(), qe(), u(), c(), (q = B()));
  }))();
}
function on(e) {
  let t = (0, hn.c)(82),
    { repository: n, preferences: r, disabled: i, onUpdate: a } = e,
    o = j(`579168209`),
    s = j(`1394080568`),
    [c, l] = (0, gn.useState)(!1),
    u = r.trigger_policy ?? `code_review`,
    d = r.threat_model_source ?? `repository_file`,
    f = r.severity_threshold ?? `high`,
    p = r.blocking_severity_threshold ?? `critical`,
    m = Y.indexOf(f) >= Y.indexOf(p),
    g = !i && !!n.permissions?.admin,
    _;
  t[0] !== s || t[1] !== n
    ? ((_ = s && !n.id.startsWith(`gitlab-`)),
      (t[0] = s),
      (t[1] = n),
      (t[2] = _))
    : (_ = t[2]);
  let b = _,
    x;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, J.jsx)(v, {
        id: `settings.codeReview.repository.securityTitle`,
        defaultMessage: `Review security vulnerabilities`,
        description: `Heading for a repository's security review settings.`,
      })),
      (t[3] = x))
    : (x = t[3]);
  let S;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, J.jsx)(v, {
        id: `settings.codeReview.repository.securityTrigger`,
        defaultMessage: `Trigger`,
        description: `Label for when automatic repository security reviews run.`,
      })),
      (t[4] = S))
    : (S = t[4]);
  let C;
  t[5] !== o || t[6] !== u
    ? ((C =
        o || u === `smart_detect`
          ? [`pr_open`, `every_push`, `smart_detect`, `code_review`]
          : [`pr_open`, `every_push`, `code_review`]),
      (t[5] = o),
      (t[6] = u),
      (t[7] = C))
    : (C = t[7]);
  let w;
  t[8] === a
    ? (w = t[9])
    : ((w = (e) => a({ trigger_policy: e })), (t[8] = a), (t[9] = w));
  let T;
  t[10] !== i || t[11] !== C || t[12] !== w || t[13] !== u
    ? ((T = (0, J.jsx)(W, {
        label: S,
        value: u,
        options: C,
        disabled: i,
        renderLabel: dn,
        onChange: w,
      })),
      (t[10] = i),
      (t[11] = C),
      (t[12] = w),
      (t[13] = u),
      (t[14] = T))
    : (T = t[14]);
  let E;
  t[15] !== i ||
  t[16] !== a ||
  t[17] !== r.codex_security_scan_configuration_id ||
  t[18] !== r.threat_model_source ||
  t[19] !== d
    ? ((E =
        r.codex_security_scan_configuration_id ||
        r.threat_model_source === `codex_security`
          ? (0, J.jsx)(W, {
              label: (0, J.jsx)(v, {
                id: `settings.codeReview.repository.threatSource`,
                defaultMessage: `Threat model source`,
                description: `Choose whether repository security reviews use the connected Codex Security threat model or a repository file.`,
              }),
              value: d,
              options: r.codex_security_scan_configuration_id
                ? [`codex_security`, `repository_file`]
                : [`repository_file`],
              disabled: i,
              onChange: (e) => a({ threat_model_source: e }),
              renderLabel: un,
            })
          : null),
      (t[15] = i),
      (t[16] = a),
      (t[17] = r.codex_security_scan_configuration_id),
      (t[18] = r.threat_model_source),
      (t[19] = d),
      (t[20] = E))
    : (E = t[20]);
  let D;
  t[21] !== i ||
  t[22] !== a ||
  t[23] !== r.threat_model_file_path ||
  t[24] !== d
    ? ((D =
        d === `repository_file`
          ? (0, J.jsx)(y, {
              variant: `stacked`,
              label: (0, J.jsx)(v, {
                id: `settings.codeReview.repository.threatPath`,
                defaultMessage: `Path to threat model file in this repository`,
                description: `Label for the repository-relative path to a security threat model file.`,
              }),
              description: (0, J.jsx)(v, {
                id: `settings.codeReview.repository.threatPath.description`,
                defaultMessage: `File path is relative to the repository root. If not specified, Codex generates a threat model for every review.`,
                description: `Help text for a security review threat model path. Leaving the path empty uses a newly generated threat model for each review.`,
              }),
              control: (e) =>
                (0, J.jsx)(
                  mn,
                  {
                    ...e,
                    kind: `threat-model`,
                    savedPath: r.threat_model_file_path ?? ``,
                    disabled: i,
                    onSave: (e) =>
                      a({
                        threat_model_source: `repository_file`,
                        threat_model_file_path: e || null,
                      }),
                  },
                  r.threat_model_file_path ?? ``,
                ),
            })
          : null),
      (t[21] = i),
      (t[22] = a),
      (t[23] = r.threat_model_file_path),
      (t[24] = d),
      (t[25] = D))
    : (D = t[25]);
  let O, k;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, J.jsx)(v, {
        id: `settings.codeReview.repository.autoSeverity`,
        defaultMessage: `Minimum auto review reporting severity`,
        description: `Minimum vulnerability severity reported by automatic repository security reviews.`,
      })),
      (O = (0, J.jsx)(v, {
        id: `settings.codeReview.repository.autoSeverity.description`,
        defaultMessage: `Choose the lowest severity Codex should report for automated reviews`,
        description: `Help text for automatic security review severity.`,
      })),
      (t[26] = O),
      (t[27] = k))
    : ((O = t[26]), (k = t[27]));
  let A;
  t[28] !== p || t[29] !== r.merge_gate_enabled
    ? ((A = r.merge_gate_enabled ? Y.slice(Y.indexOf(p)) : Y),
      (t[28] = p),
      (t[29] = r.merge_gate_enabled),
      (t[30] = A))
    : (A = t[30]);
  let M;
  t[31] === a
    ? (M = t[32])
    : ((M = (e) => a({ severity_threshold: e })), (t[31] = a), (t[32] = M));
  let N;
  t[33] !== i || t[34] !== f || t[35] !== A || t[36] !== M
    ? ((N = (0, J.jsx)(W, {
        label: k,
        description: O,
        value: f,
        options: A,
        disabled: i,
        renderLabel: ln,
        onChange: M,
      })),
      (t[33] = i),
      (t[34] = f),
      (t[35] = A),
      (t[36] = M),
      (t[37] = N))
    : (N = t[37]);
  let P, F;
  t[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, J.jsx)(v, {
        id: `settings.codeReview.repository.manualSeverity`,
        defaultMessage: `Minimum manual review reporting severity`,
        description: `Minimum vulnerability severity reported by manually requested repository security reviews.`,
      })),
      (F = (0, J.jsx)(v, {
        id: `settings.codeReview.repository.manualSeverity.description`,
        defaultMessage: `Choose the lowest severity Codex should report for reviews requested with @codex`,
        description: `Help text for manually requested security review severity. Preserve the @codex mention.`,
      })),
      (t[38] = P),
      (t[39] = F))
    : ((P = t[38]), (F = t[39]));
  let ee = r.manual_severity_threshold ?? `medium`,
    I;
  t[40] === a
    ? (I = t[41])
    : ((I = (e) => a({ manual_severity_threshold: e })),
      (t[40] = a),
      (t[41] = I));
  let L;
  t[42] !== i || t[43] !== ee || t[44] !== I
    ? ((L = (0, J.jsx)(W, {
        label: P,
        description: F,
        value: ee,
        options: Y,
        disabled: i,
        renderLabel: cn,
        onChange: I,
      })),
      (t[42] = i),
      (t[43] = ee),
      (t[44] = I),
      (t[45] = L))
    : (L = t[45]);
  let R;
  t[46] !== p ||
  t[47] !== g ||
  t[48] !== m ||
  t[49] !== a ||
  t[50] !== r.merge_gate_enabled ||
  t[51] !== f ||
  t[52] !== b
    ? ((R = b
        ? (0, J.jsxs)(J.Fragment, {
            children: [
              (0, J.jsx)(dt, {
                variant: `settings`,
                content: (0, J.jsx)(v, {
                  id: `settings.codeReview.repository.mergeAdmin`,
                  defaultMessage: `Only GitHub repository admins can change merge protection and blocking severity`,
                  description: `Permission notice for security review merge protection controls.`,
                }),
              }),
              (0, J.jsx)(y, {
                label: (0, J.jsx)(v, {
                  id: `settings.codeReview.repository.mergeProtection`,
                  defaultMessage: `Merge protection`,
                  description: `Setting to publish a failing GitHub check when security findings exceed the repository's blocking threshold.`,
                }),
                description: m
                  ? (0, J.jsx)(v, {
                      id: `settings.codeReview.repository.mergeProtection.description`,
                      defaultMessage: `Publish a GitHub check that fails when Security Review reports a finding at or above the blocking severity. To block merges, also require this check in GitHub.`,
                      description: `Help text explaining security review merge protection requires configuring the corresponding required check in GitHub.`,
                    })
                  : (0, J.jsx)(v, {
                      id: `settings.codeReview.repository.mergeProtection.reportingRequired`,
                      defaultMessage: `Choose a blocking severity at least as high as the automatic reporting severity to enable merge protection`,
                      description: `Explains how to repair a blocking threshold whose findings would be excluded by the repository's automatic reporting threshold.`,
                    }),
                control: (e) =>
                  (0, J.jsx)(he, {
                    ...e,
                    checked: r.merge_gate_enabled ?? !1,
                    disabled: !g || (!r.merge_gate_enabled && !m),
                    onChange: (e) => a({ merge_gate_enabled: e }),
                  }),
              }),
              (0, J.jsx)(W, {
                label: (0, J.jsx)(v, {
                  id: `settings.codeReview.repository.blockingSeverity`,
                  defaultMessage: `Blocking severity`,
                  description: `Minimum finding severity that fails the security review GitHub check.`,
                }),
                description: (0, J.jsx)(v, {
                  id: `settings.codeReview.repository.blockingSeverity.description`,
                  defaultMessage: `Choose the lowest finding severity that should fail the Security Review GitHub check`,
                  description: `Help text for the security review blocking severity setting.`,
                }),
                value: p,
                options: Y.slice(0, Y.indexOf(f) + 1),
                disabled: !g,
                renderLabel: sn,
                onChange: (e) => a({ blocking_severity_threshold: e }),
              }),
            ],
          })
        : null),
      (t[46] = p),
      (t[47] = g),
      (t[48] = m),
      (t[49] = a),
      (t[50] = r.merge_gate_enabled),
      (t[51] = f),
      (t[52] = b),
      (t[53] = R))
    : (R = t[53]);
  let z, te;
  t[54] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, J.jsx)(v, {
        id: `settings.codeReview.repository.pathRules`,
        defaultMessage: `Path-based reporting severity override`,
        description: `Heading for security reporting severity overrides for repository paths.`,
      })),
      (te = (0, J.jsx)(v, {
        id: `settings.codeReview.repository.pathRules.description`,
        defaultMessage: `Override reporting severity for specific repository paths`,
        description: `Help text for repository path-specific security severity rules.`,
      })),
      (t[54] = z),
      (t[55] = te))
    : ((z = t[54]), (te = t[55]));
  let ne = i || c,
    re,
    ie;
  t[56] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((re = () => l(!0)),
      (ie = (0, J.jsx)(v, {
        id: `settings.codeReview.repository.addPath`,
        defaultMessage: `Add path override`,
        description: `Button to add a path-specific security reporting severity rule.`,
      })),
      (t[56] = re),
      (t[57] = ie))
    : ((re = t[56]), (ie = t[57]));
  let ae;
  t[58] === ne
    ? (ae = t[59])
    : ((ae = (0, J.jsx)(y, {
        label: z,
        description: te,
        control: (0, J.jsx)(h, {
          color: `secondary`,
          size: `toolbar`,
          disabled: ne,
          onClick: re,
          children: ie,
        }),
      })),
      (t[58] = ne),
      (t[59] = ae));
  let B;
  t[60] !== i || t[61] !== a || t[62] !== r.path_rules
    ? ((B = r.path_rules?.map((e, t) =>
        (0, J.jsx)(
          fn,
          {
            rule: e,
            disabled: i,
            onUpdate: (e) =>
              a({ path_rules: r.path_rules?.map((n, r) => (r === t ? e : n)) }),
            onRemove: () =>
              a({ path_rules: r.path_rules?.filter((e, n) => n !== t) }),
          },
          `${t}-${e.path_prefix}`,
        ),
      )),
      (t[60] = i),
      (t[61] = a),
      (t[62] = r.path_rules),
      (t[63] = B))
    : (B = t[63]);
  let V;
  t[64] !== c || t[65] !== i || t[66] !== a || t[67] !== r.path_rules
    ? ((V = c
        ? (0, J.jsx)(y, {
            variant: `stacked`,
            label: (0, J.jsx)(v, {
              id: `settings.codeReview.repository.newPath`,
              defaultMessage: `Repository path prefix`,
              description: `Label for the path prefix of a new security review severity override.`,
            }),
            control: (e) =>
              (0, J.jsx)(mn, {
                ...e,
                kind: `override`,
                savedPath: ``,
                disabled: i,
                onCancel: () => l(!1),
                onSave: (e) =>
                  a(
                    {
                      path_rules: [
                        ...(r.path_rules ?? []),
                        {
                          path_prefix: e,
                          auto_severity_threshold: null,
                          manual_severity_threshold: null,
                        },
                      ],
                    },
                    () => l(!1),
                  ),
              }),
          })
        : null),
      (t[64] = c),
      (t[65] = i),
      (t[66] = a),
      (t[67] = r.path_rules),
      (t[68] = V))
    : (V = t[68]);
  let oe;
  return (
    t[69] !== i ||
    t[70] !== a ||
    t[71] !== r ||
    t[72] !== N ||
    t[73] !== L ||
    t[74] !== R ||
    t[75] !== ae ||
    t[76] !== B ||
    t[77] !== V ||
    t[78] !== T ||
    t[79] !== E ||
    t[80] !== D
      ? ((oe = (0, J.jsxs)(Dt, {
          security: !0,
          preferences: r,
          disabled: i,
          onUpdate: a,
          title: x,
          children: [T, E, D, N, L, R, ae, B, V],
        })),
        (t[69] = i),
        (t[70] = a),
        (t[71] = r),
        (t[72] = N),
        (t[73] = L),
        (t[74] = R),
        (t[75] = ae),
        (t[76] = B),
        (t[77] = V),
        (t[78] = T),
        (t[79] = E),
        (t[80] = D),
        (t[81] = oe))
      : (oe = t[81]),
    oe
  );
}
function sn(e) {
  return (0, J.jsx)(At, { value: e });
}
function cn(e) {
  return (0, J.jsx)(At, { value: e });
}
function ln(e) {
  return (0, J.jsx)(At, { value: e });
}
function un(e) {
  return (0, J.jsx)(v, {
    id: `settings.codeReview.repository.threatSource.option`,
    defaultMessage: `{value, select, codex_security {Codex Security} other {Repository file}}`,
    description: `Options for a repository security review threat model: Codex Security or a file in the repository.`,
    values: { value: e },
  });
}
function dn(e) {
  return (0, J.jsx)(kt, { value: e });
}
function fn(e) {
  let t = (0, hn.c)(17),
    { rule: n, disabled: r, onUpdate: i, onRemove: a } = e,
    o = w(),
    s;
  t[0] === n.path_prefix
    ? (s = t[1])
    : ((s = (0, J.jsx)(`span`, {
        className: `font-mono select-text`,
        children: n.path_prefix,
      })),
      (t[0] = n.path_prefix),
      (t[1] = s));
  let c;
  t[2] !== r || t[3] !== o || t[4] !== i || t[5] !== n
    ? ((c = [`auto_severity_threshold`, `manual_severity_threshold`].map((e) =>
        (0, J.jsxs)(
          gn.Fragment,
          {
            children: [
              (0, J.jsx)(`span`, {
                className: `text-sm text-secondary`,
                children: (0, J.jsx)(v, {
                  id: `settings.codeReview.repository.pathRule.label`,
                  defaultMessage: `{field, select, auto_severity_threshold {Automatic} other {Manual}}`,
                  description: `Label for the automatic or manual security review severity of a repository path override.`,
                  values: { field: e },
                }),
              }),
              (0, J.jsx)(Tt, {
                "aria-label": o.formatMessage(
                  {
                    id: `settings.codeReview.repository.pathRule.severity`,
                    defaultMessage: `{field, select, auto_severity_threshold {Automatic} other {Manual}} review severity for {path}`,
                    description: `Accessible label for a path override's automatic or manual security reporting severity. Path is the configured repository path.`,
                  },
                  { field: e, path: n.path_prefix },
                ),
                value: n[e] ?? `inherit`,
                options: _n,
                disabled: r,
                renderLabel: pn,
                onChange: (t) => i({ ...n, [e]: t === `inherit` ? null : t }),
              }),
            ],
          },
          e,
        ),
      )),
      (t[2] = r),
      (t[3] = o),
      (t[4] = i),
      (t[5] = n),
      (t[6] = c))
    : (c = t[6]);
  let l;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, J.jsx)(v, {
        id: `settings.codeReview.repository.removePath`,
        defaultMessage: `Remove`,
        description: `Remove this repository path's security reporting severity override.`,
      })),
      (t[7] = l))
    : (l = t[7]);
  let u;
  t[8] !== r || t[9] !== a
    ? ((u = (0, J.jsx)(h, {
        color: `ghost`,
        size: `toolbar`,
        disabled: r,
        onClick: a,
        children: l,
      })),
      (t[8] = r),
      (t[9] = a),
      (t[10] = u))
    : (u = t[10]);
  let d;
  t[11] !== c || t[12] !== u
    ? ((d = (0, J.jsxs)(`div`, {
        className: `flex flex-wrap items-center gap-2`,
        children: [c, u],
      })),
      (t[11] = c),
      (t[12] = u),
      (t[13] = d))
    : (d = t[13]);
  let f;
  return (
    t[14] !== s || t[15] !== d
      ? ((f = (0, J.jsx)(y, { label: s, variant: `stacked`, control: d })),
        (t[14] = s),
        (t[15] = d),
        (t[16] = f))
      : (f = t[16]),
    f
  );
}
function pn(e) {
  return (0, J.jsx)(At, { value: e });
}
function mn(e) {
  let t = (0, hn.c)(35),
    n,
    r,
    i,
    a,
    o,
    s;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]), (s = t[6]))
    : (({
        kind: i,
        savedPath: s,
        disabled: r,
        onSave: o,
        onCancel: a,
        ...n
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s));
  let c = w(),
    [l, u] = (0, gn.useState)(s),
    d = i === `override`,
    f;
  t[7] === l ? (f = t[8]) : ((f = l.trim()), (t[7] = l), (t[8] = f));
  let p = f !== s,
    m;
  t[9] !== p || t[10] !== r || t[11] !== o || t[12] !== l
    ? ((m = (e) => {
        (e.preventDefault(), !r && p && o(l.trim()));
      }),
      (t[9] = p),
      (t[10] = r),
      (t[11] = o),
      (t[12] = l),
      (t[13] = m))
    : (m = t[13]);
  let g;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (e) => u(e.currentTarget.value)), (t[14] = g))
    : (g = t[14]);
  let _;
  t[15] !== d || t[16] !== c
    ? ((_ = d
        ? c.formatMessage({
            id: `settings.codeReview.repository.newPath.placeholder`,
            defaultMessage: `src/`,
            description: `Example directory prefix for a repository security review override; preserve path syntax.`,
          })
        : c.formatMessage({
            id: `settings.codeReview.repository.threatPath.placeholder`,
            defaultMessage: `docs/threat-model.md`,
            description: `Example repository-relative Markdown path for a threat model file; preserve the file path syntax.`,
          })),
      (t[15] = d),
      (t[16] = c),
      (t[17] = _))
    : (_ = t[17]);
  let y;
  t[18] !== d ||
  t[19] !== n ||
  t[20] !== r ||
  t[21] !== i ||
  t[22] !== l ||
  t[23] !== _
    ? ((y = (0, J.jsx)(st, {
        ...n,
        name: i,
        value: l,
        onChange: g,
        disabled: r,
        autoFocus: d,
        placeholder: _,
      })),
      (t[18] = d),
      (t[19] = n),
      (t[20] = r),
      (t[21] = i),
      (t[22] = l),
      (t[23] = _),
      (t[24] = y))
    : (y = t[24]);
  let b;
  t[25] !== d || t[26] !== p || t[27] !== r || t[28] !== a || t[29] !== s
    ? ((b =
        d || p
          ? (0, J.jsxs)(J.Fragment, {
              children: [
                (0, J.jsx)(h, {
                  type: `submit`,
                  color: `primary`,
                  size: `toolbar`,
                  disabled: r || !p,
                  children: (0, J.jsx)(v, {
                    id: `settings.codeReview.repository.savePathEdit`,
                    defaultMessage: `{adding, select, true {Add} other {Save}}`,
                    description: `Submit a new path override or save an edited threat model file path.`,
                    values: { adding: String(d) },
                  }),
                }),
                (0, J.jsx)(h, {
                  color: `ghost`,
                  size: `toolbar`,
                  disabled: r,
                  onClick: () => {
                    (u(s), a?.());
                  },
                  children: (0, J.jsx)(v, {
                    id: `settings.codeReview.repository.cancelPathEdit`,
                    defaultMessage: `Cancel`,
                    description: `Discard an unsaved repository path override or threat model file path edit.`,
                  }),
                }),
              ],
            })
          : null),
      (t[25] = d),
      (t[26] = p),
      (t[27] = r),
      (t[28] = a),
      (t[29] = s),
      (t[30] = b))
    : (b = t[30]);
  let x;
  return (
    t[31] !== m || t[32] !== y || t[33] !== b
      ? ((x = (0, J.jsxs)(`form`, {
          className: `flex items-center gap-2`,
          onSubmit: m,
          children: [y, b],
        })),
        (t[31] = m),
        (t[32] = y),
        (t[33] = b),
        (t[34] = x))
      : (x = t[34]),
    x
  );
}
var hn, gn, J, Y, _n;
function vn() {
  return (vn = e(() => {
    ((hn = H()),
      (gn = z()),
      b(),
      it(),
      x(),
      Ge(),
      se(),
      u(),
      p(),
      Nt(),
      (J = B()),
      (Y = [`critical`, `high`, `medium`, `low`]),
      (_n = [`inherit`, ...Y]));
  }))();
}
function yn(e) {
  let t = (0, wn.c)(30),
    { repositoryId: n, onBack: r } = e,
    { data: i, isError: a, isFetching: o, refetch: s } = ee(Rt, n),
    { isPending: c, error: l, mutate: u } = ee(zt, n),
    d = !!(i?.repository.permissions?.admin || i?.repository.permissions?.push),
    f = c || o || a || !d,
    p = l instanceof fe ? String(l.status) : `save`;
  (p === `409` && i?.funding_authorization_required && (p = `funding`),
    a && (p = `load`));
  let m;
  t[0] !== u || t[1] !== i || t[2] !== n
    ? ((m = (e, t) => {
        i != null &&
          u(
            {
              repository: n,
              review_preference: i.review_preference,
              funding_generation: i.funding_generation,
              ...e,
            },
            { onSuccess: t },
          );
      }),
      (t[0] = u),
      (t[1] = i),
      (t[2] = n),
      (t[3] = m))
    : (m = t[3]);
  let g = m,
    _ = i?.repository.repository_full_name,
    y,
    b;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, X.jsx)(L, {})),
      (b = (0, X.jsx)(v, {
        id: `settings.codeReview.repository.back`,
        defaultMessage: `Code review`,
        description: `Back button from repository review settings to the code review settings overview.`,
      })),
      (t[4] = y),
      (t[5] = b))
    : ((y = t[4]), (b = t[5]));
  let x;
  t[6] === r
    ? (x = t[7])
    : ((x = (0, X.jsxs)(h, {
        color: `ghost`,
        size: `toolbar`,
        onClick: r,
        children: [y, b],
      })),
      (t[6] = r),
      (t[7] = x));
  let S, C;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, X.jsx)(v, {
        id: `settings.codeReview.repository.subtitle`,
        defaultMessage: `Manage how Codex reviews this repository`,
        description: `Subtitle of the repository code and security review settings page.`,
      })),
      (C = (0, X.jsx)(Xt, {})),
      (t[8] = S),
      (t[9] = C))
    : ((S = t[8]), (C = t[9]));
  let w;
  t[10] !== l || t[11] !== p || t[12] !== a || t[13] !== s
    ? ((w =
        a || l != null
          ? (0, X.jsx)(dt, {
              type: `error`,
              variant: `settings`,
              role: `alert`,
              content: (0, X.jsx)(v, {
                id: `settings.codeReview.repository.error`,
                defaultMessage: `{kind, select, load {Unable to load repository settings} funding {Workspace funding was removed. Reviews for all PRs require it to be reconnected.} 403 {You do not have permission to change these repository settings} 409 {Repository settings changed. Review the current settings and try again.} other {Unable to save repository settings. Try again.}}`,
                description: `Repository settings error. Funding requires explicit reconnection; a conflict requires reviewing refreshed settings. PR means pull request.`,
                values: { kind: p },
              }),
              primaryCtaText:
                p === `funding`
                  ? void 0
                  : (0, X.jsx)(v, {
                      id: `settings.codeReview.repository.retryAction`,
                      defaultMessage: `{kind, select, load {Retry} other {Refresh}}`,
                      description: `Reload repository settings after a failed read or save. This does not retry a save or reconnect funding.`,
                      values: { kind: p },
                    }),
              onPrimaryCtaClick: () => void s(),
            })
          : null),
      (t[10] = l),
      (t[11] = p),
      (t[12] = a),
      (t[13] = s),
      (t[14] = w))
    : (w = t[14]);
  let T;
  t[15] !== a || t[16] !== i
    ? ((T =
        i == null && !a
          ? (0, X.jsx)(ct, {
              children: (0, X.jsx)(v, {
                id: `settings.codeReview.repository.loading`,
                defaultMessage: `Loading repository settings…`,
                description: `Status while fetching repository review settings.`,
              }),
            })
          : null),
      (t[15] = a),
      (t[16] = i),
      (t[17] = T))
    : (T = t[17]);
  let E;
  t[18] !== d || t[19] !== f || t[20] !== i || t[21] !== g
    ? ((E =
        i == null
          ? null
          : (0, X.jsxs)(X.Fragment, {
              children: [
                d
                  ? null
                  : (0, X.jsx)(dt, {
                      variant: `settings`,
                      content: (0, X.jsx)(v, {
                        id: `settings.codeReview.repository.permissions`,
                        defaultMessage: `You need repository admin or push access to change these settings`,
                        description: `Read-only notice on repository review settings for users without write access.`,
                      }),
                    }),
                i.funding_authorization_required
                  ? (0, X.jsx)(bn, {
                      disabled: f,
                      onAllow: () => g({ authorize_funding: !0 }),
                    })
                  : null,
                (0, X.jsx)(xn, { repository: i, disabled: f, onUpdate: g }),
                i.security_review == null
                  ? null
                  : (0, X.jsx)(on, {
                      repository: i.repository,
                      preferences: i.security_review,
                      disabled: f,
                      onUpdate: (e, t) => g({ security_review: e }, t),
                    }),
                (0, X.jsx)(tn, { repository: i.repository }),
              ],
            })),
      (t[18] = d),
      (t[19] = f),
      (t[20] = i),
      (t[21] = g),
      (t[22] = E))
    : (E = t[22]);
  let D;
  return (
    t[23] !== c ||
    t[24] !== E ||
    t[25] !== _ ||
    t[26] !== x ||
    t[27] !== w ||
    t[28] !== T
      ? ((D = (0, X.jsxs)(Xe, {
          className: `select-none`,
          "aria-busy": c,
          title: _,
          backSlot: x,
          subtitle: S,
          children: [C, w, T, E],
        })),
        (t[23] = c),
        (t[24] = E),
        (t[25] = _),
        (t[26] = x),
        (t[27] = w),
        (t[28] = T),
        (t[29] = D))
      : (D = t[29]),
    D
  );
}
function bn(e) {
  let t = (0, wn.c)(8),
    { disabled: n, onAllow: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = { preview: !1 }), (t[0] = i))
    : (i = t[0]);
  let { data: a } = ot(void 0, i),
    o;
  t[1] === a
    ? (o = t[2])
    : ((o =
        a == null
          ? (0, X.jsx)(v, {
              id: `settings.codeReview.repository.funding`,
              defaultMessage: `Workspace funding was removed from this repository. Reconnect funding to run automatic reviews.`,
              description: `Notice when repository review funding was revoked and must be explicitly reauthorized before reviews run.`,
            })
          : (0, X.jsx)(v, {
              id: `settings.codeReview.repository.allowFunding`,
              defaultMessage: `Allow {account} to fund automatic reviews for this repository? Review preferences will stay the same.`,
              description: `Explicit consent to reconnect repository funding to the selected account. The account value is the current account name.`,
              values: { account: a.name },
            })),
      (t[1] = a),
      (t[2] = o));
  let s;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, X.jsx)(v, {
        id: `settings.codeReview.repository.allowFundingAction`,
        defaultMessage: `Allow funding`,
        description: `Explicitly authorize the selected account to pay for automatic repository reviews after funding was removed.`,
      })),
      (t[3] = s))
    : (s = t[3]);
  let c = n || a == null,
    l;
  return (
    t[4] !== r || t[5] !== o || t[6] !== c
      ? ((l = (0, X.jsx)(dt, {
          variant: `settings`,
          content: o,
          primaryCtaText: s,
          isPrimaryCtaDisabled: c,
          onPrimaryCtaClick: r,
        })),
        (t[4] = r),
        (t[5] = o),
        (t[6] = c),
        (t[7] = l))
      : (l = t[7]),
    l
  );
}
function xn(e) {
  let t = (0, wn.c)(23),
    { repository: n, disabled: r, onUpdate: i } = e,
    a = n.exhaustive_code_review == null ? `personal` : `off`;
  n.exhaustive_code_review === !0 && (a = `on`);
  let o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, X.jsx)(v, {
        id: `settings.codeReview.repository.codeTitle`,
        defaultMessage: `Review code`,
        description: `Heading for repository automatic code review settings.`,
      })),
      (t[0] = o))
    : (o = t[0]);
  let s;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, X.jsx)(v, {
        id: `settings.codeReview.repository.codeTrigger`,
        defaultMessage: `Trigger`,
        description: `Label for when repository code reviews are triggered.`,
      })),
      (t[1] = s))
    : (s = t[1]);
  let c = n.code_review_trigger_policy ?? `personal`,
    l;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = [`personal`, `pr_open`, `every_push`, `smart_detect`]), (t[2] = l))
    : (l = t[2]);
  let u;
  t[3] === i
    ? (u = t[4])
    : ((u = (e) =>
        i({ code_review_trigger_policy: e === `personal` ? null : e })),
      (t[3] = i),
      (t[4] = u));
  let d;
  t[5] !== r || t[6] !== c || t[7] !== u
    ? ((d = (0, X.jsx)(W, {
        label: s,
        value: c,
        options: l,
        renderLabel: Cn,
        disabled: r,
        onChange: u,
      })),
      (t[5] = r),
      (t[6] = c),
      (t[7] = u),
      (t[8] = d))
    : (d = t[8]);
  let f;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, X.jsx)(v, {
        id: `settings.codeReview.repository.exhaustive`,
        defaultMessage: `Exhaustive review`,
        description: `Label for repository exhaustive code review, which continues searching for new findings.`,
      })),
      (t[9] = f))
    : (f = t[9]);
  let p;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = [`personal`, `on`, `off`]), (t[10] = p))
    : (p = t[10]);
  let m;
  t[11] === i
    ? (m = t[12])
    : ((m = (e) =>
        i({ exhaustive_code_review: e === `personal` ? null : e === `on` })),
      (t[11] = i),
      (t[12] = m));
  let h;
  t[13] !== r || t[14] !== a || t[15] !== m
    ? ((h = (0, X.jsx)(W, {
        label: f,
        value: a,
        options: p,
        disabled: r,
        onChange: m,
        renderLabel: Sn,
      })),
      (t[13] = r),
      (t[14] = a),
      (t[15] = m),
      (t[16] = h))
    : (h = t[16]);
  let g;
  return (
    t[17] !== r || t[18] !== i || t[19] !== n || t[20] !== h || t[21] !== d
      ? ((g = (0, X.jsxs)(Dt, {
          preferences: n,
          disabled: r,
          onUpdate: i,
          title: o,
          children: [d, h],
        })),
        (t[17] = r),
        (t[18] = i),
        (t[19] = n),
        (t[20] = h),
        (t[21] = d),
        (t[22] = g))
      : (g = t[22]),
    g
  );
}
function Sn(e) {
  return (0, X.jsx)(v, {
    id: `settings.codeReview.repository.exhaustive.option`,
    defaultMessage: `{value, select, personal {Follow personal preferences} on {On} other {Off}}`,
    description: `Choices for exhaustive repository code reviews: inherit the contributor's preference, enable, or disable.`,
    values: { value: e },
  });
}
function Cn(e) {
  return (0, X.jsx)(kt, { value: e });
}
var wn, X;
function Tn() {
  return (Tn = e(() => {
    ((wn = H()),
      V(),
      b(),
      De(),
      it(),
      x(),
      we(),
      lt(),
      rt(),
      s(),
      en(),
      Nt(),
      an(),
      Bt(),
      vn(),
      (X = B()));
  }))();
}
function En(e) {
  let t = (0, Mn.c)(47),
    {
      disabled: n,
      preferences: r,
      allowCreditsForSecurityReviews: i,
      onUpdate: a,
    } = e,
    o = j(`579168209`),
    { data: s } = St(),
    { canManageCreditSettings: c } = ht(),
    l = r.trigger_policy ?? `code_review`,
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, Z.jsx)(U.Header, {
        title: (0, Z.jsx)(v, {
          id: `settings.codeReview.security.title`,
          defaultMessage: `Personal security review preferences`,
          description: `Title for personal security review preferences`,
        }),
        subtitle: (0, Z.jsx)(v, {
          id: `settings.codeReview.security.subtitle`,
          defaultMessage: `Control how Codex reviews your pull requests for security by default`,
          description: `Description for personal security review preferences`,
        }),
      })),
      (t[0] = u))
    : (u = t[0]);
  let d, f;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, Z.jsx)(v, {
        id: `settings.codeReview.security.autoReview.label`,
        defaultMessage: `Automatic security review`,
        description: `Label for automatic security review preference`,
      })),
      (f = (0, Z.jsx)(v, {
        id: `settings.codeReview.security.autoReview.description`,
        defaultMessage: `Automatically review your pull requests in enabled repositories for security`,
        description: `Description for automatic security review preference`,
      })),
      (t[1] = d),
      (t[2] = f))
    : ((d = t[1]), (f = t[2]));
  let p;
  t[3] !== n || t[4] !== a || t[5] !== r.preference
    ? ((p = (0, Z.jsx)(y, {
        label: d,
        description: f,
        control: (e) =>
          (0, Z.jsx)(he, {
            ...e,
            checked: r.preference === `always`,
            disabled: n,
            onChange: (e) => {
              a({
                security_review: { preference: e ? `always` : `repo_default` },
              });
            },
          }),
      })),
      (t[3] = n),
      (t[4] = a),
      (t[5] = r.preference),
      (t[6] = p))
    : (p = t[6]);
  let m, h;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, Z.jsx)(v, {
        id: `settings.codeReview.security.trigger.label`,
        defaultMessage: `Security review trigger`,
        description: `Label for security review trigger preference`,
      })),
      (h = (0, Z.jsx)(v, {
        id: `settings.codeReview.security.trigger.description`,
        defaultMessage: `Choose when Codex should review your pull requests for security`,
        description: `Description for security review trigger preference`,
      })),
      (t[7] = m),
      (t[8] = h))
    : ((m = t[7]), (h = t[8]));
  let g;
  t[9] !== o || t[10] !== l
    ? ((g =
        o || l === `smart_detect`
          ? [`pr_open`, `every_push`, `smart_detect`, `code_review`]
          : [`pr_open`, `every_push`, `code_review`]),
      (t[9] = o),
      (t[10] = l),
      (t[11] = g))
    : (g = t[11]);
  let _;
  t[12] === a
    ? (_ = t[13])
    : ((_ = (e) => a({ security_review: { trigger_policy: e } })),
      (t[12] = a),
      (t[13] = _));
  let b;
  t[14] !== n || t[15] !== g || t[16] !== _ || t[17] !== l
    ? ((b = (0, Z.jsx)(W, {
        label: m,
        description: h,
        value: l,
        options: g,
        disabled: n,
        onChange: _,
        renderLabel: jn,
        renderDescription: An,
      })),
      (t[14] = n),
      (t[15] = g),
      (t[16] = _),
      (t[17] = l),
      (t[18] = b))
    : (b = t[18]);
  let x, S;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, Z.jsx)(v, {
        id: `settings.codeReview.security.autoSeverity.label`,
        defaultMessage: `Minimum automatic review reporting severity`,
        description: `Label for the minimum automatic security review severity`,
      })),
      (S = (0, Z.jsx)(v, {
        id: `settings.codeReview.security.autoSeverity.description`,
        defaultMessage: `Choose the lowest severity reported for automated reviews`,
        description: `Description for the minimum automatic security review severity`,
      })),
      (t[19] = x),
      (t[20] = S))
    : ((x = t[19]), (S = t[20]));
  let C = r.severity_threshold ?? `high`,
    w;
  t[21] === a
    ? (w = t[22])
    : ((w = (e) => a({ security_review: { severity_threshold: e } })),
      (t[21] = a),
      (t[22] = w));
  let T;
  t[23] !== n || t[24] !== C || t[25] !== w
    ? ((T = (0, Z.jsx)(W, {
        label: x,
        description: S,
        disabled: n,
        value: C,
        options: Nn,
        onChange: w,
        renderLabel: kn,
      })),
      (t[23] = n),
      (t[24] = C),
      (t[25] = w),
      (t[26] = T))
    : (T = t[26]);
  let E, O;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, Z.jsx)(v, {
        id: `settings.codeReview.security.manualSeverity.label`,
        defaultMessage: `Minimum manual review reporting severity`,
        description: `Label for the minimum manual security review severity`,
      })),
      (O = (0, Z.jsx)(v, {
        id: `settings.codeReview.security.manualSeverity.description`,
        defaultMessage: `Choose the lowest severity reported for reviews requested with @codex`,
        description: `Description for the minimum manual security review severity`,
      })),
      (t[27] = E),
      (t[28] = O))
    : ((E = t[27]), (O = t[28]));
  let k = r.manual_severity_threshold ?? `medium`,
    A;
  t[29] === a
    ? (A = t[30])
    : ((A = (e) => a({ security_review: { manual_severity_threshold: e } })),
      (t[29] = a),
      (t[30] = A));
  let M;
  t[31] !== n || t[32] !== k || t[33] !== A
    ? ((M = (0, Z.jsx)(W, {
        label: E,
        description: O,
        disabled: n,
        value: k,
        options: Nn,
        onChange: A,
        renderLabel: On,
      })),
      (t[31] = n),
      (t[32] = k),
      (t[33] = A),
      (t[34] = M))
    : (M = t[34]);
  let N;
  t[35] !== i ||
  t[36] !== c ||
  t[37] !== n ||
  t[38] !== a ||
  t[39] !== s?.security_review_credits_available
    ? ((N =
        c &&
        (s?.security_review_credits_available === !0 || i === !0) &&
        i != null
          ? (0, Z.jsx)(y, {
              label: (0, Z.jsx)(v, {
                id: `settings.codeReview.security.credits.label`,
                defaultMessage: `Use credits for security reviews`,
                description: `Independent opt-in allowing personal credits to fund security reviews after the shared Codex allowance is exhausted`,
              }),
              description: (0, Z.jsx)(v, {
                id: `settings.codeReview.security.credits.description`,
                defaultMessage: `Security reviews use this account's shared Codex allowance. Turn this on to use credits after that allowance runs out. This also applies to 'Review Everyone' security reviews you've enabled. <link>View usage</link>.`,
                description: `Security review credit consent also covers the user's Review Everyone automation. The link opens this account's usage settings.`,
                values: { link: Dn },
              }),
              control: (e) =>
                (0, Z.jsx)(he, {
                  ...e,
                  checked: i,
                  disabled: n,
                  onChange: (e) => a({ allow_credits_for_security_reviews: e }),
                }),
            })
          : null),
      (t[35] = i),
      (t[36] = c),
      (t[37] = n),
      (t[38] = a),
      (t[39] = s?.security_review_credits_available),
      (t[40] = N))
    : (N = t[40]);
  let P;
  return (
    t[41] !== T || t[42] !== M || t[43] !== N || t[44] !== p || t[45] !== b
      ? ((P = (0, Z.jsxs)(U, {
          children: [
            u,
            (0, Z.jsx)(U.Content, {
              children: (0, Z.jsxs)(D, { children: [p, b, T, M, N] }),
            }),
          ],
        })),
        (t[41] = T),
        (t[42] = M),
        (t[43] = N),
        (t[44] = p),
        (t[45] = b),
        (t[46] = P))
      : (P = t[46]),
    P
  );
}
function Dn(e) {
  return (0, Z.jsx)(C, {
    className: `cursor-interaction text-info hover:underline`,
    to: `/settings/usage`,
    children: e,
  });
}
function On(e) {
  return (0, Z.jsx)(At, { value: e });
}
function kn(e) {
  return (0, Z.jsx)(At, { value: e });
}
function An(e) {
  return (0, Z.jsx)(v, {
    id: `settings.codeReview.security.trigger.option.description`,
    defaultMessage: `{policy, select, pr_open {Review when a pull request is opened.} every_push {Review again whenever new commits are pushed after the initial review.} smart_detect {Codex decides whether to review again based on changes since the last completed security review. Experimental and may change.} code_review {Review whenever Codex runs a code review.} other {}}`,
    description: `Explanation for each security review trigger option`,
    values: { policy: e },
  });
}
function jn(e) {
  return (0, Z.jsx)(kt, { value: e });
}
var Mn, Z, Nn;
function Pn() {
  return (Pn = e(() => {
    ((Mn = H()),
      b(),
      N(),
      se(),
      gt(),
      qe(),
      u(),
      c(),
      p(),
      wt(),
      Nt(),
      (Z = B()),
      (Nn = [`critical`, `high`, `medium`, `low`]));
  }))();
}
function Fn(e) {
  let t = (0, Rn.c)(34),
    { appPreferences: n, provider: r } = e,
    i = r === void 0 ? `github` : r,
    { repositoryId: a } = Se(),
    o = ce(),
    { search: s } = _e(),
    [c, l] = re(),
    u;
  t[0] === c ? (u = t[1]) : ((u = c.get(`provider`)), (t[0] = c), (t[1] = u));
  let d = u,
    f = d === `github` || d === `gitlab` ? d : i,
    p = Te(bt),
    m;
  t[2] !== p.app.visible || t[3] !== p.cloud.visible || t[4] !== c
    ? ((m = p.app.visible && (!p.cloud.visible || c.get(`tab`) === `app`)),
      (t[2] = p.app.visible),
      (t[3] = p.cloud.visible),
      (t[4] = c),
      (t[5] = m))
    : (m = t[5]);
  let h = m,
    g = p.cloud.visible && p.app.visible;
  if (a != null && p.cloud.visible) {
    let e;
    t[6] !== o || t[7] !== s
      ? ((e = () => void o({ pathname: `/settings/code-review`, search: s })),
        (t[6] = o),
        (t[7] = s),
        (t[8] = e))
      : (e = t[8]);
    let n;
    return (
      t[9] !== a || t[10] !== e
        ? ((n = (0, Q.jsx)(yn, { repositoryId: a, onBack: e }, a)),
          (t[9] = a),
          (t[10] = e),
          (t[11] = n))
        : (n = t[11]),
      n
    );
  }
  let _;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, Q.jsx)(Ve, { slug: `code-review` })), (t[12] = _))
    : (_ = t[12]);
  let y;
  t[13] !== l || t[14] !== h || t[15] !== g
    ? ((y = g
        ? (0, Q.jsx)(Re, {
            variant: `underline`,
            scrollable: !0,
            ariaLabel: `Code Review`,
            selectedKey: h ? `app` : `cloud`,
            onSelect: (e) => {
              l((t) => (t.set(`tab`, e), t));
            },
            tabs: [
              {
                key: `app`,
                name: (0, Q.jsx)(v, {
                  id: `settings.codeReview.privateTab`,
                  defaultMessage: `Preferences`,
                  description: `Tab for Code Review behavior and review instructions in the desktop app`,
                }),
              },
              {
                key: `cloud`,
                name: (0, Q.jsx)(v, {
                  id: `settings.codeReview.cloudTab`,
                  defaultMessage: `Review agent`,
                  description: `Tab for configuring the agent that runs cloud code and security reviews`,
                }),
              },
            ],
          })
        : void 0),
      (t[13] = l),
      (t[14] = h),
      (t[15] = g),
      (t[16] = y))
    : (y = t[16]);
  let b;
  t[17] !== p.app.error ||
  t[18] !== p.app.visible ||
  t[19] !== p.cloud.error ||
  t[20] !== p.cloud.visible
    ? ((b =
        !p.app.visible && !p.cloud.visible && (p.app.error || p.cloud.error)
          ? (0, Q.jsx)(Ee, {
              layout: `settings-row`,
              children: (0, Q.jsx)(v, {
                id: `settings.codeReview.access.error`,
                defaultMessage: `Unable to load review access. Try again in a moment.`,
                description: `Error when checking whether code review settings are available`,
              }),
            })
          : null),
      (t[17] = p.app.error),
      (t[18] = p.app.visible),
      (t[19] = p.cloud.error),
      (t[20] = p.cloud.visible),
      (t[21] = b))
    : (b = t[21]);
  let x = h ? n : null,
    S;
  t[22] !== p.cloud.visible ||
  t[23] !== o ||
  t[24] !== f ||
  t[25] !== s ||
  t[26] !== l ||
  t[27] !== h
    ? ((S =
        !h && p.cloud.visible
          ? (0, Q.jsxs)(Q.Fragment, {
              children: [
                (0, Q.jsx)(Xt, {}),
                (0, Q.jsx)(
                  Vt,
                  {
                    provider: f,
                    onProviderChange: (e) => {
                      l((t) => (t.set(`provider`, e), t));
                    },
                    onSelectRepository: (e) =>
                      void o({
                        pathname: `/settings/code-review/repositories/${encodeURIComponent(e)}`,
                        search: s,
                      }),
                  },
                  f,
                ),
                (0, Q.jsx)(In, {}),
              ],
            })
          : null),
      (t[22] = p.cloud.visible),
      (t[23] = o),
      (t[24] = f),
      (t[25] = s),
      (t[26] = l),
      (t[27] = h),
      (t[28] = S))
    : (S = t[28]);
  let C;
  return (
    t[29] !== y || t[30] !== b || t[31] !== x || t[32] !== S
      ? ((C = (0, Q.jsxs)(Xe, {
          className: `select-none`,
          title: _,
          stickyControls: y,
          children: [b, x, S],
        })),
        (t[29] = y),
        (t[30] = b),
        (t[31] = x),
        (t[32] = S),
        (t[33] = C))
      : (C = t[33]),
    C
  );
}
function In() {
  let e = (0, Rn.c)(51),
    t = me(d),
    n = w(),
    { data: r, isError: i, refetch: a } = xt(),
    { mutate: o, isPending: s } = Ct(),
    { canManageCreditSettings: c } = ht(),
    l;
  e[0] !== n || e[1] !== o || e[2] !== t
    ? ((l = (e) => {
        o(e, {
          onError: () => {
            t.get(P).danger(
              n.formatMessage({
                id: `settings.codeReview.save.error`,
                defaultMessage: `Unable to save code review settings`,
                description: `Toast shown when saving code review settings fails`,
              }),
              { errorAnalytics: { toastId: `settings.codeReview.save.error` } },
            );
          },
        });
      }),
      (e[0] = n),
      (e[1] = o),
      (e[2] = t),
      (e[3] = l))
    : (l = e[3]);
  let u = l;
  if (r == null) {
    if (i) {
      let t;
      e[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Q.jsx)(v, {
            id: `settings.codeReview.error`,
            defaultMessage: `Unable to load code review settings`,
            description: `Error state for code review settings`,
          })),
          (e[4] = t))
        : (t = e[4]);
      let n;
      e[5] === a ? (n = e[6]) : ((n = () => void a()), (e[5] = a), (e[6] = n));
      let r;
      e[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((r = (0, Q.jsx)(v, {
            id: `settings.codeReview.retry`,
            defaultMessage: `Retry`,
            description: `Button to retry loading code review settings`,
          })),
          (e[7] = r))
        : (r = e[7]);
      let i;
      return (
        e[8] === n
          ? (i = e[9])
          : ((i = (0, Q.jsx)(U, {
              children: (0, Q.jsx)(U.Content, {
                children: (0, Q.jsx)(D, {
                  children: (0, Q.jsx)(y, {
                    label: t,
                    control: (0, Q.jsx)(h, {
                      color: `secondary`,
                      size: `toolbar`,
                      onClick: n,
                      children: r,
                    }),
                  }),
                }),
              }),
            })),
            (e[8] = n),
            (e[9] = i)),
        i
      );
    }
    let t;
    return (
      e[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Q.jsx)(ct, {
            children: (0, Q.jsx)(v, {
              id: `settings.codeReview.loading`,
              defaultMessage: `Loading code review settings…`,
              description: `Loading state for code review settings`,
            }),
          })),
          (e[10] = t))
        : (t = e[10]),
      t
    );
  }
  let f = r.code_review_trigger_policy ?? `pr_open`,
    p;
  e[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, Q.jsx)(U.Header, {
        title: (0, Q.jsx)(v, {
          id: `settings.codeReview.personal.title`,
          defaultMessage: `Personal preferences`,
          description: `Title for personal code review preferences`,
        }),
      })),
      (e[11] = p))
    : (p = e[11]);
  let m, g;
  e[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, Q.jsx)(v, {
        id: `settings.codeReview.personal.autoReview.label`,
        defaultMessage: `Automatic review`,
        description: `Label for automatic code review preference`,
      })),
      (g = (0, Q.jsx)(v, {
        id: `settings.codeReview.personal.autoReview.description`,
        defaultMessage: `Automatically review pull requests in repositories with code review enabled`,
        description: `Description for automatic code review preference`,
      })),
      (e[12] = m),
      (e[13] = g))
    : ((m = e[12]), (g = e[13]));
  let _;
  e[14] !== u || e[15] !== s || e[16] !== r.code_review_preference
    ? ((_ = (0, Q.jsx)(y, {
        label: m,
        description: g,
        control: (e) =>
          (0, Q.jsx)(he, {
            ...e,
            checked: r.code_review_preference === `always`,
            disabled: s,
            onChange: (e) => {
              u({ code_review_preference: e ? `always` : `repo_default` });
            },
          }),
      })),
      (e[14] = u),
      (e[15] = s),
      (e[16] = r.code_review_preference),
      (e[17] = _))
    : (_ = e[17]);
  let b, x;
  e[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, Q.jsx)(v, {
        id: `settings.codeReview.personal.trigger.label`,
        defaultMessage: `Review trigger`,
        description: `Label for review trigger preference`,
      })),
      (x = (0, Q.jsx)(v, {
        id: `settings.codeReview.personal.trigger.description`,
        defaultMessage: `Choose when ChatGPT should review your pull requests`,
        description: `Description for review trigger preference`,
      })),
      (e[18] = b),
      (e[19] = x))
    : ((b = e[18]), (x = e[19]));
  let S;
  e[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = [`pr_open`, `every_push`, `smart_detect`]), (e[20] = S))
    : (S = e[20]);
  let C;
  e[21] === u
    ? (C = e[22])
    : ((C = (e) => u({ code_review_trigger_policy: e })),
      (e[21] = u),
      (e[22] = C));
  let T;
  e[23] !== s || e[24] !== C || e[25] !== f
    ? ((T = (0, Q.jsx)(W, {
        label: b,
        description: x,
        value: f,
        options: S,
        disabled: s,
        onChange: C,
        renderLabel: Ln,
      })),
      (e[23] = s),
      (e[24] = C),
      (e[25] = f),
      (e[26] = T))
    : (T = e[26]);
  let E, O;
  e[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, Q.jsx)(v, {
        id: `settings.codeReview.personal.exhaustive.label`,
        defaultMessage: `Exhaustive code review`,
        description: `Label for exhaustive code review preference`,
      })),
      (O = (0, Q.jsx)(v, {
        id: `settings.codeReview.personal.exhaustive.description`,
        defaultMessage: `Keep looking for findings until ChatGPT stops finding new issues`,
        description: `Description for exhaustive code review preference`,
      })),
      (e[27] = E),
      (e[28] = O))
    : ((E = e[27]), (O = e[28]));
  let k;
  e[29] !== u || e[30] !== s || e[31] !== r.exhaustive_code_review
    ? ((k = (0, Q.jsx)(y, {
        label: E,
        description: O,
        control: (e) =>
          (0, Q.jsx)(he, {
            ...e,
            checked: r.exhaustive_code_review,
            disabled: s,
            onChange: (e) => {
              u({ exhaustive_code_review: e });
            },
          }),
      })),
      (e[29] = u),
      (e[30] = s),
      (e[31] = r.exhaustive_code_review),
      (e[32] = k))
    : (k = e[32]);
  let A;
  e[33] !== c ||
  e[34] !== u ||
  e[35] !== s ||
  e[36] !== r.allow_credits_for_code_reviews
    ? ((A = c
        ? (0, Q.jsx)(y, {
            label: (0, Q.jsx)(v, {
              id: `settings.codeReview.personal.credits.label`,
              defaultMessage: `Use credits for reviews`,
              description: `Label for code review credits preference`,
            }),
            description: (0, Q.jsx)(v, {
              id: `settings.codeReview.personal.credits.description`,
              defaultMessage: `Allow credits to be consumed for reviews after rate limits`,
              description: `Description for code review credits preference`,
            }),
            control: (e) =>
              (0, Q.jsx)(he, {
                ...e,
                checked: r.allow_credits_for_code_reviews,
                disabled: s,
                onChange: (e) => {
                  u({ allow_credits_for_code_reviews: e });
                },
              }),
          })
        : null),
      (e[33] = c),
      (e[34] = u),
      (e[35] = s),
      (e[36] = r.allow_credits_for_code_reviews),
      (e[37] = A))
    : (A = e[37]);
  let j;
  e[38] !== k || e[39] !== A || e[40] !== _ || e[41] !== T
    ? ((j = (0, Q.jsxs)(U, {
        children: [
          p,
          (0, Q.jsx)(U.Content, {
            children: (0, Q.jsxs)(D, { children: [_, T, k, A] }),
          }),
        ],
      })),
      (e[38] = k),
      (e[39] = A),
      (e[40] = _),
      (e[41] = T),
      (e[42] = j))
    : (j = e[42]);
  let M;
  e[43] !== u ||
  e[44] !== s ||
  e[45] !== r.allow_credits_for_security_reviews ||
  e[46] !== r.security_review
    ? ((M =
        r.security_review == null
          ? null
          : (0, Q.jsx)(En, {
              disabled: s,
              preferences: r.security_review,
              allowCreditsForSecurityReviews:
                r.allow_credits_for_security_reviews,
              onUpdate: u,
            })),
      (e[43] = u),
      (e[44] = s),
      (e[45] = r.allow_credits_for_security_reviews),
      (e[46] = r.security_review),
      (e[47] = M))
    : (M = e[47]);
  let N;
  return (
    e[48] !== j || e[49] !== M
      ? ((N = (0, Q.jsxs)(Q.Fragment, { children: [j, M] })),
        (e[48] = j),
        (e[49] = M),
        (e[50] = N))
      : (N = e[50]),
    N
  );
}
function Ln(e) {
  return (0, Q.jsx)(kt, { value: e });
}
var Rn, Q;
function zn() {
  return (zn = e(() => {
    ((Rn = H()),
      V(),
      b(),
      N(),
      x(),
      et(),
      He(),
      k(),
      se(),
      gt(),
      m(),
      yt(),
      lt(),
      qe(),
      rt(),
      u(),
      je(),
      c(),
      wt(),
      Nt(),
      Yt(),
      Tn(),
      en(),
      Pn(),
      (Q = B()));
  }))();
}
function Bn() {
  let e = (0, Vn.c)(17),
    n;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = oe()), (e[0] = n))
    : (n = e[0]);
  let r = ue(n.githubConnection),
    i =
      r == null ||
      r.connectorId === `connector_76869538009648d5b282a4bb21c3d157`,
    a = r?.connectorId ?? `connector_76869538009648d5b282a4bb21c3d157`,
    o = r?.accountLinkId,
    s;
  e[1] !== a || e[2] !== o
    ? ((s = { connectorId: a, linkId: o }), (e[1] = a), (e[2] = o), (e[3] = s))
    : (s = e[3]);
  let c = !i,
    l;
  e[4] === c ? (l = e[5]) : ((l = { enabled: c }), (e[4] = c), (e[5] = l));
  let { data: u, isPending: d, isFetching: f, refetch: p } = ee(Oe, s, l),
    m = i ? ie : u?.app_installation_url,
    g;
  e[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, Hn.jsx)(v, {
        id: `settings.codeReviewPlugin.githubRepositoryAccess.label`,
        defaultMessage: `Repository access`,
        description: `Setting for the repositories the GitHub app can access`,
      })),
      (e[6] = g))
    : (g = e[6]);
  let b;
  e[7] !== m || e[8] !== d
    ? ((b =
        m == null && !d
          ? (0, Hn.jsx)(v, {
              id: `settings.codeReviewPlugin.githubRepositoryAccess.error`,
              defaultMessage: `Unable to load GitHub repository settings`,
              description: `Error loading the selected GitHub instance's repository access settings link`,
            })
          : void 0),
      (e[7] = m),
      (e[8] = d),
      (e[9] = b))
    : (b = e[9]);
  let x;
  e[10] !== m || e[11] !== f || e[12] !== p
    ? ((x =
        m == null
          ? (0, Hn.jsx)(h, {
              color: `outline`,
              loading: f,
              onClick: () => void p(),
              children: (0, Hn.jsx)(v, {
                id: `settings.codeReviewPlugin.githubRepositoryAccess.retry`,
                defaultMessage: `Try again`,
                description: `Retry loading the selected GitHub instance's repository access settings link`,
              }),
            })
          : (0, Hn.jsxs)(_, {
              color: `outline`,
              href: m,
              target: `_blank`,
              rel: `noreferrer`,
              onClick: (e) => {
                ft({
                  event: e,
                  href: m,
                  initiator: `open_in_browser_bridge`,
                  openTarget: `external-browser`,
                });
              },
              children: [
                (0, Hn.jsx)(v, {
                  id: `settings.codeReviewPlugin.githubRepositoryAccess.manage`,
                  defaultMessage: `Manage on GitHub`,
                  description: `Link to GitHub to install or configure the app's repository access`,
                }),
                (0, Hn.jsx)(Ue, {
                  ExternalIcon: t,
                  href: m,
                  openTarget: `external-browser`,
                }),
              ],
            })),
      (e[10] = m),
      (e[11] = f),
      (e[12] = p),
      (e[13] = x))
    : (x = e[13]);
  let S;
  return (
    e[14] !== b || e[15] !== x
      ? ((S = (0, Hn.jsx)(y, {
          className: `select-none`,
          label: g,
          description: b,
          control: x,
        })),
        (e[14] = b),
        (e[15] = x),
        (e[16] = S))
      : (S = e[16]),
    S
  );
}
var Vn, Hn;
function Un() {
  return (Un = e(() => {
    ((Vn = H()),
      V(),
      xe(),
      b(),
      be(),
      x(),
      tt(),
      Je(),
      we(),
      i(),
      Ne(),
      u(),
      (Hn = B()));
  }))();
}
function Wn(e) {
  let t = (0, Kn.c)(23),
    {
      provider: n,
      defaultHostname: r,
      options: i,
      selectedKey: a,
      isLoading: o,
      isError: s,
      onSelect: c,
    } = e,
    l = me(d),
    u = w(),
    [f, p] = (0, qn.useState)(!1),
    m;
  if (t[0] !== i || t[1] !== a) {
    let e;
    (t[3] === a
      ? (e = t[4])
      : ((e = (e) => e.key === a), (t[3] = a), (t[4] = e)),
      (m = i.find(e)),
      (t[0] = i),
      (t[1] = a),
      (t[2] = m));
  } else m = t[2];
  let h = m,
    g = o || f,
    _;
  t[5] === n
    ? (_ = t[6])
    : ((_ = (0, $.jsx)(v, {
        id: `settings.codeReviewPlugin.instance.label`,
        defaultMessage: `{provider} instance`,
        description: `Label for the named code hosting provider's selected server`,
        values: { provider: n },
      })),
      (t[5] = n),
      (t[6] = _));
  let b;
  t[7] !== r || t[8] !== s || t[9] !== n
    ? ((b = s
        ? (0, $.jsx)(v, {
            id: `settings.codeReviewPlugin.instance.loadError`,
            defaultMessage: `Unable to load connected {provider} instances`,
            description: `Error loading the named code hosting provider's connections`,
            values: { provider: n },
          })
        : (0, $.jsx)(v, {
            id: `settings.codeReviewPlugin.instance.description`,
            defaultMessage: `Choose {hostname} or a connected instance`,
            description: `Explains choosing the default code hosting server or a connected enterprise instance`,
            values: { hostname: r },
          })),
      (t[7] = r),
      (t[8] = s),
      (t[9] = n),
      (t[10] = b))
    : (b = t[10]);
  let x;
  t[11] !== g ||
  t[12] !== u ||
  t[13] !== c ||
  t[14] !== i ||
  t[15] !== n ||
  t[16] !== l ||
  t[17] !== h
    ? ((x = (e) =>
        (0, $.jsx)(ve, {
          disabled: g,
          triggerButton: (0, $.jsx)(Me, {
            ...e,
            disabled: g,
            children:
              h == null
                ? (0, $.jsx)(v, {
                    id: `settings.codeReviewPlugin.instance.unavailable`,
                    defaultMessage: `Selected connection unavailable`,
                    description: `The saved code hosting connection is no longer available`,
                  })
                : (0, $.jsx)(Gn, { hostname: h.hostname, name: h.name }),
          }),
          children: i.map((e) =>
            (0, $.jsx)(
              R.Item,
              {
                onSelect: () => {
                  (p(!0),
                    c(e.value)
                      .catch(() => {
                        l.get(P).danger(
                          u.formatMessage(
                            {
                              id: `settings.codeReviewPlugin.instance.saveError`,
                              defaultMessage: `Unable to save {provider} instance`,
                              description: `Error saving the named code hosting provider's connection`,
                            },
                            { provider: n },
                          ),
                          {
                            errorAnalytics: {
                              toastId: `settings.codeReviewPlugin.instance.saveError`,
                            },
                          },
                        );
                      })
                      .finally(() => p(!1)));
                },
                children: (0, $.jsx)(Gn, {
                  hostname: e.hostname,
                  name: e.name,
                }),
              },
              e.key,
            ),
          ),
        })),
      (t[11] = g),
      (t[12] = u),
      (t[13] = c),
      (t[14] = i),
      (t[15] = n),
      (t[16] = l),
      (t[17] = h),
      (t[18] = x))
    : (x = t[18]);
  let S;
  return (
    t[19] !== _ || t[20] !== b || t[21] !== x
      ? ((S = (0, $.jsx)(y, { label: _, description: b, control: x })),
        (t[19] = _),
        (t[20] = b),
        (t[21] = x),
        (t[22] = S))
      : (S = t[22]),
    S
  );
}
function Gn(e) {
  let t = (0, Kn.c)(3),
    { hostname: n, name: r } = e,
    i;
  return (
    t[0] !== n || t[1] !== r
      ? ((i = r
          ? (0, $.jsx)(v, {
              id: `settings.codeReviewPlugin.instance.option`,
              defaultMessage: `{hostname} — {name}`,
              description: `Code hosting server hostname and connection name`,
              values: { hostname: n, name: r },
            })
          : (0, $.jsx)($.Fragment, { children: n })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
var Kn, qn, $;
function Jn() {
  return (Jn = e(() => {
    ((Kn = H()), V(), (qn = z()), b(), ye(), k(), m(), u(), je(), ($ = B()));
  }))();
}
function Yn() {
  let e = (0, $n.c)(2),
    t = j(`223049465`),
    n;
  return (
    e[0] === t
      ? (n = e[1])
      : ((n = t
          ? (0, er.jsxs)(er.Fragment, {
              children: [(0, er.jsx)(Xn, {}), (0, er.jsx)(Bn, {})],
            })
          : null),
        (e[0] = t),
        (e[1] = n)),
    n
  );
}
function Xn() {
  let e = (0, $n.c)(14),
    t = me(d),
    n;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = oe()), (e[0] = n))
    : (n = e[0]);
  let r = n.githubConnection,
    i = ue(r),
    a = g(),
    { data: s, isPending: c, isError: l } = Te(ut),
    u;
  e[1] === i ? (u = e[2]) : ((u = Qn(i)), (e[1] = i), (e[2] = u));
  let f = a || c,
    p;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = {
        key: `github.com`,
        hostname: `github.com`,
        name: ``,
        value: null,
      }),
      (e[3] = p))
    : (p = e[3]);
  let m;
  e[4] === s
    ? (m = e[5])
    : ((m = [p, ...(s ?? []).map(Zn)]), (e[4] = s), (e[5] = m));
  let h;
  e[6] === t ? (h = e[7]) : ((h = (e) => o(t, r, e)), (e[6] = t), (e[7] = h));
  let _;
  return (
    e[8] !== l || e[9] !== u || e[10] !== f || e[11] !== m || e[12] !== h
      ? ((_ = (0, er.jsx)(Wn, {
          provider: `GitHub`,
          defaultHostname: `github.com`,
          selectedKey: u,
          isLoading: f,
          isError: l,
          options: m,
          onSelect: h,
        })),
        (e[8] = l),
        (e[9] = u),
        (e[10] = f),
        (e[11] = m),
        (e[12] = h),
        (e[13] = _))
      : (_ = e[13]),
    _
  );
}
function Zn(e) {
  let t = { hostname: e.hostname, ...e.connection };
  return { key: Qn(t), hostname: e.hostname, name: e.name, value: t };
}
function Qn(e) {
  return e == null
    ? `github.com`
    : JSON.stringify([e.hostname, e.connectorId, e.accountLinkId]);
}
var $n, er;
function tr() {
  return (tr = e(() => {
    (($n = H()), V(), xe(), m(), i(), p(), Qe(), Un(), Jn(), (er = B()));
  }))();
}
function nr() {
  let e = (0, ir.c)(15),
    t = me(d),
    { accountId: n, userId: r } = l(),
    i;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = oe()), (e[0] = i))
    : (i = e[0]);
  let a = i.gitlabConnectorId,
    s = ue(a) ?? `connector_0c9786b2f41f41558056126bdb46c9bd`,
    c = g(),
    u;
  e[1] !== n || e[2] !== r
    ? ((u = Ke({ accountId: n, userId: r })),
      (e[1] = n),
      (e[2] = r),
      (e[3] = u))
    : (u = e[3]);
  let { data: f, isPending: p, isError: m } = ae(u),
    h = c || p,
    _;
  e[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = { key: Fe, hostname: `gitlab.com`, name: ``, value: null }),
      (e[4] = _))
    : (_ = e[4]);
  let v;
  e[5] === f
    ? (v = e[6])
    : ((v = [_, ...(f ?? []).map(rr)]), (e[5] = f), (e[6] = v));
  let y;
  e[7] === t ? (y = e[8]) : ((y = (e) => o(t, a, e)), (e[7] = t), (e[8] = y));
  let b;
  return (
    e[9] !== m || e[10] !== s || e[11] !== h || e[12] !== v || e[13] !== y
      ? ((b = (0, ar.jsx)(Wn, {
          provider: `GitLab`,
          defaultHostname: `gitlab.com`,
          selectedKey: s,
          isLoading: h,
          isError: m,
          options: v,
          onSelect: y,
        })),
        (e[9] = m),
        (e[10] = s),
        (e[11] = h),
        (e[12] = v),
        (e[13] = y),
        (e[14] = b))
      : (b = e[14]),
    b
  );
}
function rr(e) {
  return {
    key: e.connectorId,
    hostname: e.hostname,
    name: e.name,
    value: e.connectorId,
  };
}
var ir, ar;
function or() {
  return (or = e(() => {
    ((ir = H()), Ce(), V(), xe(), ke(), S(), We(), m(), i(), Jn(), (ar = B()));
  }))();
}
function sr() {
  let e = (0, cr.c)(2),
    t = Te(pt),
    n = ur[t],
    r;
  return (
    e[0] === n
      ? (r = e[1])
      : ((r = n == null ? null : (0, lr.jsx)(n, {})), (e[0] = n), (e[1] = r)),
    r
  );
}
var cr, lr, ur;
function dr() {
  return (dr = e(() => {
    ((cr = H()),
      V(),
      Ie(),
      tr(),
      or(),
      (lr = B()),
      (ur = { github: Yn, gitlab: nr }));
  }))();
}
function fr() {
  let e = (0, pr.c)(10),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = oe()), (e[0] = t))
    : (t = e[0]);
  let n = ue(t.gitHostingProvider),
    r = w(),
    i;
  e[1] === r
    ? (i = e[2])
    : ((i = r.formatMessage({
        id: `settings.codeReviewPlugin.appPreferences`,
        defaultMessage: `App preferences`,
        description: `Code Review app preferences section`,
      })),
      (e[1] = r),
      (e[2] = i));
  let o;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, mr.jsx)(mr.Fragment, {
        children: (0, mr.jsx)(vt, {
          embedded: !0,
          inheritHostBackground: !0,
          hostId: a,
          lifetime: `app`,
          selection: {
            server: `code-review`,
            toolName: `pull_requests.settings`,
          },
        }),
      })),
      (e[3] = o))
    : (o = e[3]);
  let s;
  e[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, mr.jsxs)(D, { children: [null, (0, mr.jsx)(sr, {}), null] })),
      (e[4] = s))
    : (s = e[4]);
  let c;
  e[5] === i
    ? (c = e[6])
    : ((c = (0, mr.jsxs)(`section`, { "aria-label": i, children: [o, s] })),
      (e[5] = i),
      (e[6] = c));
  let l;
  return (
    e[7] !== n || e[8] !== c
      ? ((l = (0, mr.jsx)(Fn, { provider: n, appPreferences: c })),
        (e[7] = n),
        (e[8] = c),
        (e[9] = l))
      : (l = e[9]),
    l
  );
}
var pr, mr;
function hr() {
  return (hr = e(() => {
    ((pr = H()), xe(), b(), _t(), i(), zn(), c(), pe(), dr(), (mr = B()));
  }))();
}
hr();
export { fr as CodeReviewPluginSettings };
//# sourceMappingURL=settings-c61e92ef8006.js.map
