const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./plugin-pull-request-tab-c34bd6b56934.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./plugin-view-frame-e1f4c44dd011.js",
      "./view-frame-2842518d8813.js",
      "./resource-27ea7383abad.js",
      "./view-queries-c99382c515df.js",
      "./widget-94a87e9874c1.js",
      "./mcp-app-host-styles-c4dc136c9e91.js",
      "./mcp-sandbox-rpc-19a7a68f39a9.js",
      "./sandbox-origin-9d63362e01e9.js",
      "./mcp-sandbox-element-c1a8ef489f77.js",
      "./mcp-app-follow-up-confirmation-dialog-e1b5ad0e23a5.js",
      "./observe-layout-motion-676fc3410cc0.js",
      "./back-forward-navigation-buttons-6ab07ab47367.js",
      "./inline-height-de22080375ee.js",
      "./widget-e4bfe9e3f201.css",
      "./plugin-pull-request-tab-820a535772f6.css",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as n,
  BS as r,
  CTt as i,
  D$ as a,
  Dit as o,
  Eit as s,
  F5 as c,
  GJt as l,
  Gjt as u,
  Hdn as d,
  KJt as f,
  KNt as p,
  L7t as m,
  LE as h,
  Ldn as g,
  Lg as _,
  ME as v,
  Nin as y,
  Oin as b,
  Oyt as x,
  P$ as S,
  P7t as C,
  PE as w,
  QT as T,
  Qun as E,
  RE as D,
  Rdn as O,
  Rg as k,
  Rin as ee,
  Sdn as A,
  T7t as j,
  TE as M,
  Tdn as N,
  UPt as P,
  VS as F,
  Wjt as I,
  XT as te,
  YPt as ne,
  _7t as L,
  _dn as R,
  aS as re,
  b7 as z,
  byt as B,
  cfn as V,
  d6 as H,
  e8 as ie,
  eln as U,
  f7t as W,
  gyt as G,
  iS as ae,
  j3 as oe,
  k7t as K,
  kAt as q,
  m7t as se,
  oS as ce,
  q7 as le,
  rS as ue,
  sfn as J,
  tS as de,
  udn as Y,
  vtt as fe,
  vyt as pe,
  wE as me,
  wH as he,
  y7t as ge,
  yTt as _e,
} from "./app-shared-122c56612a72.js";
import {
  Avn as ve,
  DK as ye,
  GR as be,
  Hj as xe,
  IK as Se,
  Ir as Ce,
  Ivn as we,
  LJt as Te,
  Lvn as Ee,
  MPn as De,
  Mt as Oe,
  NPn as ke,
  PJt as Ae,
  PK as je,
  RJt as Me,
  Uln as Ne,
  Vj as Pe,
  Vln as Fe,
  WR as Ie,
  a2t as Le,
  aq as Re,
  cq as ze,
  dO as Be,
  dq as Ve,
  fq as He,
  gq as Ue,
  hq as We,
  jPn as Ge,
  jt as Ke,
  kvn as qe,
  mq as Je,
  nq as Ye,
  o2t as Xe,
  pq as Ze,
  rq as Qe,
  sq as $e,
  tq as et,
  uO as tt,
  zr as nt,
} from "./app-initial-69cd8dbddec5.js";
import { Cp as rt, Sp as it } from "./app-primary-1a9a7a89414a.js";
import {
  n as at,
  r as ot,
} from "./pull-request-readonly-comment-171adbb4c41f.js";
import { o as st, s as ct } from "./pull-request-comment-61ee9eebcae7.js";
import { n as lt, t as ut } from "./pull-request-status-label-dc742d3ef8f6.js";
import {
  n as dt,
  r as ft,
} from "./pull-request-checks-summary-76b4694f0fd8.js";
import {
  C as pt,
  S as mt,
  _ as ht,
  a as gt,
  b as _t,
  c as vt,
  d as yt,
  f as bt,
  g as xt,
  h as St,
  i as Ct,
  l as wt,
  m as Tt,
  n as Et,
  o as Dt,
  p as Ot,
  r as kt,
  s as At,
  t as jt,
  u as Mt,
  v as Nt,
  x as Pt,
  y as Ft,
} from "./pull-request-detail-query-dadace047359.js";
var It;
function Lt() {
  return (Lt = e(() => {
    (W(),
      De(),
      Ve(),
      We(),
      _e(),
      f(),
      u(),
      Ye(),
      (It = K(l, (e, { get: t, scope: n }) => {
        let r = t(Ge),
          a = t(et, e).data,
          o =
            a?.status === `open` || a?.status === `draft`
              ? a.headPipeline
              : null,
          s = r ? t(i, e.account.hostId) : null,
          c = s?.data == null ? null : Je(s.data.data, `checks`);
        return {
          enabled: r && a != null && !s?.isPending,
          queryKey: [
            `gitlab-merge-request-checks`,
            e.account,
            e.pullRequest,
            c?.accountLinkId,
            o,
          ],
          queryFn: async ({ signal: t }) => {
            if (!ke(n))
              throw Error(`Native GitLab merge requests are unavailable`);
            if (o == null)
              return {
                status: `success`,
                checks: [],
                checksComplete: !0,
                ciStatus: `none`,
              };
            if (c == null || c.accountLinkId !== e.account.accountLinkId)
              throw Error(`The selected GitLab account is unavailable`);
            await Ue(n, c);
            let { checks: r, checksComplete: i } = await He(
                n,
                e.account.hostId,
                c,
                o,
                t,
              ),
              a = `pending`;
            return (
              o.status === `failed` ||
              o.status === `canceled` ||
              r.some((e) => e.status === `failing`)
                ? (a = `failing`)
                : i && o.status === `success`
                  ? (a = `passing`)
                  : i && o.status === `skipped` && (a = `none`),
              { status: `success`, checks: r, checksComplete: i, ciStatus: a }
            );
          },
          retry: !1,
          refetchOnWindowFocus: !0,
          refetchInterval: (e) =>
            e.state.error != null ||
            a?.status === `open` ||
            a?.status === `draft`
              ? I.ONE_MINUTE
              : !1,
          refetchIntervalInBackground: !1,
          staleTime: I.ONE_MINUTE,
          gcTime: I.TEN_MINUTES,
        };
      })));
  }))();
}
function Rt(e) {
  let t = (0, Vt.c)(20),
    n = ee(),
    { data: r, error: i, isPending: a, isFetching: o, refetch: s } = L(It, e),
    c;
  t[0] !== i || t[1] !== n
    ? ((c =
        i == null
          ? void 0
          : n.formatMessage({
              id: `gitlabMergeRequest.checks.failed`,
              defaultMessage: `Couldn’t load merge request checks`,
              description: `Error shown when reading GitLab pipeline jobs fails`,
            })),
      (t[0] = i),
      (t[1] = n),
      (t[2] = c))
    : (c = t[2]);
  let l = c,
    u;
  if (l != null && r != null) {
    let e;
    (t[3] === l
      ? (e = t[4])
      : ((e = (0, Ht.jsx)(_t, { description: l })), (t[3] = l), (t[4] = e)),
      (u = e));
  } else if (r?.checksComplete === !1) {
    let e;
    (t[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Ht.jsx)(xt, { type: `checks` })), (t[5] = e))
      : (e = t[5]),
      (u = e));
  }
  let d;
  t[6] !== r?.checksComplete || t[7] !== i || t[8] !== o || t[9] !== s
    ? ((d =
        i == null && r?.checksComplete !== !1
          ? void 0
          : (0, Ht.jsx)(v, {
              color: `secondary`,
              loading: o,
              onClick: () => {
                s();
              },
              children: (0, Ht.jsx)(y, {
                id: `gitlabMergeRequest.checks.retry`,
                defaultMessage: `Try again`,
                description: `Retry loading GitLab merge request checks`,
              }),
            })),
      (t[6] = r?.checksComplete),
      (t[7] = i),
      (t[8] = o),
      (t[9] = s),
      (t[10] = d))
    : (d = t[10]);
  let f = r?.checks ?? null,
    p;
  t[11] === r
    ? (p = t[12])
    : ((p = r == null ? void 0 : dt(r.ciStatus)), (t[11] = r), (t[12] = p));
  let m = r == null ? l : void 0,
    h;
  return (
    t[13] !== a ||
    t[14] !== u ||
    t[15] !== d ||
    t[16] !== f ||
    t[17] !== p ||
    t[18] !== m
      ? ((h = (0, Ht.jsx)(Tt, {
          actions: d,
          checks: f,
          empty: p,
          error: m,
          loading: a,
          notice: u,
          renderChecks: zt,
        })),
        (t[13] = a),
        (t[14] = u),
        (t[15] = d),
        (t[16] = f),
        (t[17] = p),
        (t[18] = m),
        (t[19] = h))
      : (h = t[19]),
    h
  );
}
function zt(e) {
  return (0, Ht.jsx)(mt, {
    checks: e,
    labelTone: `primary`,
    renderStatusLabel: Bt,
    wrapLabels: !0,
  });
}
function Bt(e) {
  return e.state === `manual`
    ? (0, Ht.jsx)(y, {
        id: `gitlabMergeRequest.checks.manual`,
        defaultMessage: `Manual`,
        description: `Status of a GitLab pipeline job waiting for someone to start it`,
      })
    : null;
}
var Vt, Ht;
function Ut() {
  return (Ut = e(() => {
    ((Vt = J()), W(), b(), w(), ft(), pt(), Lt(), Pt(), Nt(), (Ht = U()));
  }))();
}
async function Wt(e, t, n, r, i) {
  let a = [],
    o = 1;
  do {
    i.throwIfAborted();
    let { data: s, pagination: c } = Jt.parse(
      await Ze(e, t, n, `list_merge_request_discussions`, {
        project_id: `${r.owner}/${r.repository}`,
        merge_request_iid: r.number,
        page: o,
        per_page: 100,
      }),
    );
    if ((i.throwIfAborted(), c.next_page != null && c.next_page <= o))
      throw Error(`GitLab returned a repeated discussion page`);
    (a.push(...s), (o = c.next_page));
  } while (o != null);
  return a;
}
var Gt, Kt, qt, Jt;
function Yt() {
  return (Yt = e(() => {
    (Y(),
      We(),
      (Gt = O({
        type: R([`old`, `new`]),
        old_line: g().int().nullish(),
        new_line: g().int().nullish(),
      })),
      (Kt = O({
        id: g().int(),
        body: d(),
        author: O({ username: d(), avatar_url: d().nullable() }),
        created_at: d(),
        system: N(),
        resolvable: N(),
        resolved: N().optional(),
        position: O({
          position_type: R([`text`, `image`, `file`]),
          old_path: d(),
          new_path: d(),
          old_line: g().int().nullish(),
          new_line: g().int().nullish(),
          line_range: O({ start: Gt, end: Gt }).nullish(),
        }).nullish(),
      })),
      (qt = O({ id: d(), notes: A(Kt) })),
      (Jt = O({
        data: A(qt),
        pagination: O({
          next_page: d()
            .transform(Number)
            .pipe(g().int().positive())
            .nullable(),
        }),
      })));
  }))();
}
var Xt;
function Zt() {
  return (Zt = e(() => {
    (W(),
      De(),
      We(),
      Yt(),
      _e(),
      f(),
      u(),
      Ye(),
      (Xt = K(l, (e, { get: t, scope: n }) => {
        let r = t(Ge),
          a = r ? t(i, e.account.hostId) : null,
          o = a?.data == null ? null : Je(a.data.data, `comments`);
        return {
          enabled: r && !a?.isPending,
          queryKey: [
            `gitlab-merge-request-discussions`,
            e.account,
            e.pullRequest,
            o?.accountLinkId,
          ],
          queryFn: async ({ signal: t }) => {
            if (
              !ke(n) ||
              o == null ||
              o.accountLinkId !== e.account.accountLinkId
            )
              throw Error(`The selected GitLab account is unavailable`);
            return (
              await Ue(n, o),
              Wt(n, e.account.hostId, o, e.pullRequest, t)
            );
          },
          retry: !1,
          refetchOnWindowFocus: !0,
          refetchInterval: (t) => {
            let r = n.query.getData(et, e);
            return t.state.error != null ||
              r?.status === `open` ||
              r?.status === `draft`
              ? I.ONE_MINUTE
              : !1;
          },
          refetchIntervalInBackground: !1,
          staleTime: I.ONE_MINUTE,
          gcTime: I.TEN_MINUTES,
        };
      })));
  }))();
}
var Qt;
function $t() {
  return ($t = e(() => {
    (W(),
      Y(),
      De(),
      We(),
      Yt(),
      _e(),
      f(),
      Zt(),
      $e(),
      (Qt = j(l, (e, { scope: t }) => ({
        mutationFn: async (n) => {
          if (!ke(t))
            throw Error(`Native GitLab merge requests are unavailable`);
          let r = t.get(i, e.account.hostId),
            a = Je(r.data?.data ?? [], `post-comment`);
          if (a?.accountLinkId !== e.account.accountLinkId)
            throw Error(`The selected GitLab account cannot post comments`);
          await Ue(t, a);
          let o = t.query.snapshot(Xt, e),
            s = () =>
              Ze(t, e.account.hostId, a, `create_merge_request_note`, {
                project_id: `${e.pullRequest.owner}/${e.pullRequest.repository}`,
                merge_request_iid: e.pullRequest.number,
                body: n,
              }),
            c = await ze(
              t,
              {
                account: {
                  ...e.account,
                  provider: `gitlab-connector`,
                  connectorId: a.connectorId,
                  hostname: `gitlab.com`,
                },
                pullRequest: e.pullRequest,
              },
              s,
            ),
            l = O({ data: Kt }).safeParse(c);
          if (l.success) {
            let e = l.data.data;
            (await o.cancel(),
              o.setData((t) =>
                t?.some(({ notes: t }) => t.some(({ id: t }) => t === e.id))
                  ? t
                  : [...(t ?? []), { id: `note_${e.id}`, notes: [e] }],
              ));
          }
          o.invalidate();
        },
        retry: !1,
      }))));
  }))();
}
function en(e) {
  let t = (0, tn.c)(3),
    { mutateAsync: n, isPending: r } = L(Qt, e),
    i;
  return (
    t[0] !== r || t[1] !== n
      ? ((i = (0, nn.jsx)(st, {
          authorAvatar: null,
          isPending: r,
          provider: `gitlab`,
          source: `pull_request_board`,
          onSubmit: n,
        })),
        (t[0] = r),
        (t[1] = n),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
var tn, nn;
function rn() {
  return (rn = e(() => {
    ((tn = J()), W(), $t(), ct(), (nn = U()));
  }))();
}
function an(e) {
  let t = (0, pn.c)(27),
    n = ee(),
    { data: r, error: i, isPending: a, isFetching: o, refetch: s } = L(Xt, e),
    c;
  t[0] === r
    ? (c = t[1])
    : ((c = r?.filter(dn).map(un)), (t[0] = r), (t[1] = c));
  let l = c,
    u;
  t[2] !== i || t[3] !== n
    ? ((u =
        i == null
          ? void 0
          : n.formatMessage({
              id: `gitlabMergeRequest.discussions.failed`,
              defaultMessage: `Couldn’t load merge request comments`,
              description: `Error shown when reading GitLab merge request discussions fails`,
            })),
      (t[2] = i),
      (t[3] = n),
      (t[4] = u))
    : (u = t[4]);
  let d = u,
    f = l ?? null,
    p = r == null ? d : void 0,
    m;
  t[5] !== r || t[6] !== d
    ? ((m =
        r == null || d == null ? void 0 : (0, X.jsx)(_t, { description: d })),
      (t[5] = r),
      (t[6] = d),
      (t[7] = m))
    : (m = t[7]);
  let h;
  t[8] !== i || t[9] !== o || t[10] !== s
    ? ((h =
        i == null
          ? null
          : (0, X.jsx)(v, {
              color: `secondary`,
              loading: o,
              onClick: () => {
                s();
              },
              children: (0, X.jsx)(y, {
                id: `gitlabMergeRequest.discussions.retry`,
                defaultMessage: `Try again`,
                description: `Retry loading GitLab merge request discussions`,
              }),
            })),
      (t[8] = i),
      (t[9] = o),
      (t[10] = s),
      (t[11] = h))
    : (h = t[11]);
  let g;
  t[12] !== e.account || t[13] !== e.pullRequest
    ? ((g = (0, X.jsx)(en, { account: e.account, pullRequest: e.pullRequest })),
      (t[12] = e.account),
      (t[13] = e.pullRequest),
      (t[14] = g))
    : (g = t[14]);
  let _;
  t[15] !== h || t[16] !== g
    ? ((_ = (0, X.jsxs)(X.Fragment, { children: [h, g] })),
      (t[15] = h),
      (t[16] = g),
      (t[17] = _))
    : (_ = t[17]);
  let b;
  t[18] === e.pullRequest
    ? (b = t[19])
    : ((b = (t) => {
        let { notes: n } = t,
          [r, ...i] = n,
          a = fn(r),
          o = n.filter(ln),
          s = o.length > 0 && o.every(cn),
          c;
        return (
          r.system
            ? (c = (0, X.jsx)(y, {
                id: `gitlabMergeRequest.discussions.system`,
                defaultMessage: `System note`,
                description: `Label for an automatically generated GitLab activity note`,
              }))
            : o.length > 0 &&
              (c = (0, X.jsx)(y, {
                id: `gitlabMergeRequest.discussions.resolution`,
                defaultMessage: `{resolved, select, true {Resolved} other {Unresolved}}`,
                description: `Whether a GitLab discussion is resolved`,
                values: { resolved: s },
              })),
          (0, X.jsx)(at, {
            authorAvatarUrl: r.author.avatar_url,
            authorLogin: r.author.username,
            body: r.body,
            createdAt: r.created_at,
            defaultCollapsed: s,
            fileName: a?.path ?? r.position?.new_path,
            position: a,
            showDiffLocation: !0,
            provider: `gitlab`,
            url: `${B(e.pullRequest)}#note_${r.id}`,
            headerAccessory: c,
            replies: i.map(sn),
            renderBody: on,
          })
        );
      }),
      (t[18] = e.pullRequest),
      (t[19] = b));
  let x;
  return (
    t[20] !== a ||
    t[21] !== f ||
    t[22] !== p ||
    t[23] !== m ||
    t[24] !== _ ||
    t[25] !== b
      ? ((x = (0, X.jsx)(St, {
          items: f,
          loading: a,
          error: p,
          notice: m,
          footer: _,
          renderItem: b,
        })),
        (t[20] = a),
        (t[21] = f),
        (t[22] = p),
        (t[23] = m),
        (t[24] = _),
        (t[25] = b),
        (t[26] = x))
      : (x = t[26]),
    x
  );
}
function on(e, t) {
  return (0, X.jsx)(nt, {
    allowBasicHtml: !0,
    className: t ? void 0 : `ps-11.5 pe-3 pt-2 pb-2.5`,
    cwd: null,
    children: rt(e),
  });
}
function sn(e) {
  return {
    id: String(e.id),
    authorAvatarUrl: e.author.avatar_url,
    authorLogin: e.author.username,
    body: e.body,
    createdAt: e.created_at,
  };
}
function cn(e) {
  let { resolved: t } = e;
  return t === !0;
}
function ln(e) {
  let { resolvable: t } = e;
  return t;
}
function un(e) {
  return { ...e, type: `discussion` };
}
function dn(e) {
  let { notes: t } = e;
  return t.length > 0;
}
function fn(e) {
  let t = e.position;
  if (t?.position_type !== `text`) return;
  let n = t.line_range?.end,
    r =
      n?.type === `old` || (n == null && t.new_line == null) ? `left` : `right`,
    i =
      r === `left` ? (n?.old_line ?? t.old_line) : (n?.new_line ?? t.new_line);
  if (i == null) return;
  let a = t.line_range?.start,
    o = a?.type === `old` ? `left` : `right`;
  return {
    path: r === `left` ? t.old_path : t.new_path,
    line: i,
    side: r,
    start_line: (a?.type === `old` ? a.old_line : a?.new_line) ?? void 0,
    start_side: a == null ? void 0 : o,
  };
}
var pn, X;
function mn() {
  return (mn = e(() => {
    ((pn = J()),
      W(),
      b(),
      w(),
      Ce(),
      it(),
      ot(),
      Zt(),
      pe(),
      rn(),
      Pt(),
      Nt(),
      (X = U()));
  }))();
}
async function hn(e, t, n, r, i) {
  let [a, o] = await Promise.all([
    gn(e, t, n, r, i),
    Ze(e, t, n, `get_merge_request_approvals`, {
      project_id: `${r.owner}/${r.repository}`,
      merge_request_iid: r.number,
    }),
  ]);
  i.throwIfAborted();
  let s = xn.parse(o).data.approved_by,
    c = new Set(s.map(({ user: e }) => e.id)),
    l = new Map(a.map(({ user: e, state: t }) => [e.id, t]));
  return (0, _n.default)([...a, ...s], ({ user: e }) => e.id).map(
    ({ user: e }) => {
      let t = l.get(e.id),
        n = `waiting`;
      return (
        t === `requested_changes`
          ? (n = `changes_requested`)
          : (t === `approved` || c.has(e.id)) && (n = `approved`),
        {
          userId: e.id,
          isReviewRequested:
            !c.has(e.id) &&
            (t === `unreviewed` ||
              t === `unapproved` ||
              t === `review_started`),
          kind: `user`,
          label: e.username,
          avatarUrl: e.avatar_url,
          status: n,
        }
      );
    },
  );
}
async function gn(e, t, n, r, i) {
  let a = [],
    o = 1;
  do {
    i.throwIfAborted();
    let { data: s, pagination: c } = bn.parse(
      await Ze(e, t, n, `list_merge_request_reviewers`, {
        project_id: `${r.owner}/${r.repository}`,
        merge_request_iid: String(r.number),
        page: o,
        per_page: 100,
      }),
    );
    if ((i.throwIfAborted(), c.next_page != null && c.next_page <= o))
      throw Error(`GitLab returned a repeated reviewer page`);
    (a.push(...s), (o = c.next_page));
  } while (o != null);
  return a;
}
var _n, vn, yn, bn, xn;
function Sn() {
  return (Sn = e(() => {
    ((_n = t(q(), 1)),
      Y(),
      We(),
      (vn = O({ id: g().int(), username: d(), avatar_url: d().nullable() })),
      (yn = O({
        user: vn,
        state: R([
          `unreviewed`,
          `reviewed`,
          `requested_changes`,
          `approved`,
          `unapproved`,
          `review_started`,
        ]),
      })),
      (bn = O({
        data: A(yn),
        pagination: O({
          next_page: d()
            .transform(Number)
            .pipe(g().int().positive())
            .nullable(),
        }),
      })),
      (xn = O({ data: O({ approved_by: A(O({ user: vn })) }) })));
  }))();
}
var Cn;
function wn() {
  return (wn = e(() => {
    (W(),
      De(),
      We(),
      Sn(),
      _e(),
      f(),
      u(),
      Ye(),
      $e(),
      (Cn = K(l, (e, { get: t, scope: n }) => {
        let r = t(Ge),
          a = r ? t(i, e.account.hostId) : null,
          o = a?.data == null ? null : Je(a.data.data, `reviewers`);
        return {
          enabled: r && !a?.isPending,
          queryKey: [Re, e.account, e.pullRequest, o?.accountLinkId],
          queryFn: async ({ signal: t }) => {
            if (
              !ke(n) ||
              o == null ||
              o.accountLinkId !== e.account.accountLinkId
            )
              throw Error(`The selected GitLab account is unavailable`);
            return (
              await Ue(n, o),
              hn(n, e.account.hostId, o, e.pullRequest, t)
            );
          },
          retry: !1,
          refetchOnWindowFocus: !0,
          refetchInterval: (t) => {
            let r = n.query.getData(et, e);
            return t.state.error != null ||
              r?.status === `open` ||
              r?.status === `draft`
              ? I.ONE_MINUTE
              : !1;
          },
          refetchIntervalInBackground: !1,
          staleTime: I.ONE_MINUTE,
          gcTime: I.TEN_MINUTES,
        };
      })));
  }))();
}
async function Tn(e, t, n) {
  if (!ke(e)) throw Error(`Native GitLab merge requests are unavailable`);
  let r = e.get(i, t.hostId),
    a = Je(r.data?.data ?? [], n);
  if (a?.accountLinkId !== t.accountLinkId)
    throw Error(`The selected GitLab account is unavailable`);
  return (await Ue(e, a), a);
}
var En, Dn, On, kn, An, jn, Mn;
function Nn() {
  return (Nn = e(() => {
    ((En = t(he(), 1)),
      W(),
      Y(),
      De(),
      We(),
      _e(),
      f(),
      u(),
      wn(),
      $e(),
      pe(),
      (Dn = O({ data: O({ id: g().int() }) })),
      (On = O({
        data: A(
          O({ id: g().int(), username: d(), avatar_url: d().nullable() }),
        ),
      })),
      (kn = O({
        data: O({
          author: O({ id: g().int() }),
          state: d(),
          reviewers: A(O({ id: g().int() })),
        }),
      })),
      (An = K(l, (e, { get: t, scope: n }) => ({
        enabled: t(Ge),
        queryKey: [`gitlab-current-user`, e],
        queryFn: async () => {
          let t = await Tn(n, e, `current-user`),
            r = await Ze(n, e.hostId, t, `get_current_user`, {});
          return Dn.parse(r).data.id;
        },
        retry: !1,
        staleTime: I.ONE_MINUTE,
      }))),
      (jn = K(l, ({ request: e, query: t }, { get: n, scope: r }) => ({
        enabled: n(Ge) && t.length > 0,
        queryKey: [`gitlab-reviewer-search`, e, t],
        queryFn: async () => {
          let n = await Tn(r, e.account, `reviewer-search`),
            i = await Ze(
              r,
              e.account.hostId,
              n,
              `list_project_inherited_members`,
              {
                project_id: `${e.pullRequest.owner}/${e.pullRequest.repository}`,
                query: t,
                state: `active`,
                page: 1,
                per_page: 100,
              },
            );
          return On.parse(i).data.map(
            ({ id: e, username: t, avatar_url: n }) => ({
              userId: e,
              login: t,
              avatarUrl: n,
            }),
          );
        },
        retry: !1,
        staleTime: I.ONE_MINUTE,
      }))),
      (Mn = j(l, (e, { scope: t }) => ({
        scope: {
          id: `gitlab-reviewers:${e.account.hostId}:${e.account.accountLinkId}:${G(e.pullRequest)}`,
        },
        mutationFn: async ({ action: n, userIds: r }) => {
          let i = await Tn(t, e.account, `manage-reviewers`),
            a = await t.query.getOrFetch(An, e.account),
            o = await Ze(t, e.account.hostId, i, `get_merge_request`, {
              project_id: `${e.pullRequest.owner}/${e.pullRequest.repository}`,
              merge_request_iid: e.pullRequest.number,
            }),
            { data: s } = kn.parse(o);
          if (s.author.id !== a || s.state !== `opened`)
            throw Error(
              `Only the author of an open merge request can manage reviewers`,
            );
          let c = s.reviewers.map(({ id: e }) => e),
            l = (0, En.default)([...c, ...r]);
          if (n === `remove`) {
            let n = await t.queryClient.fetchQuery({
                ...t.query.getOptions(Cn, e),
                staleTime: 0,
              }),
              i = new Set(
                n.filter((e) => e.isReviewRequested).map((e) => e.userId),
              );
            l = c.filter((e) => !r.includes(e) || !i.has(e));
          }
          let u = () =>
            Ze(t, e.account.hostId, i, `update_merge_request`, {
              project_id: `${e.pullRequest.owner}/${e.pullRequest.repository}`,
              merge_request_iid: e.pullRequest.number,
              reviewer_ids: l,
            });
          await ze(
            t,
            {
              account: {
                ...e.account,
                provider: `gitlab-connector`,
                connectorId: i.connectorId,
                hostname: `gitlab.com`,
              },
              pullRequest: e.pullRequest,
            },
            u,
          );
        },
        retry: !1,
      }))));
  }))();
}
var Pn, Fn;
function In() {
  return (In = e(() => {
    (W(),
      Y(),
      De(),
      We(),
      _e(),
      f(),
      Ye(),
      $e(),
      Nn(),
      (Pn = O({
        data: O({
          author: O({ id: g().int() }),
          title: d(),
          state: R([`opened`, `closed`, `merged`, `locked`]),
          draft: N(),
        }),
      })),
      (Fn = j(l, (e, { scope: t }) => ({
        mutationFn: async (n) => {
          let r = t.get(i, e.account.hostId),
            a = Je(r.data?.data ?? [], `update-title`);
          if (!ke(t) || a?.accountLinkId !== e.account.accountLinkId)
            throw Error(`The selected GitLab account is unavailable`);
          await Ue(t, a);
          let o = await t.query.getOrFetch(An, e.account),
            { data: s } = Pn.parse(
              await Ze(t, e.account.hostId, a, `get_merge_request`, {
                project_id: `${e.pullRequest.owner}/${e.pullRequest.repository}`,
                merge_request_iid: e.pullRequest.number,
              }),
            );
          if (s.author.id !== o || s.state !== `opened`)
            throw Error(
              `Only the author of an open merge request can edit its title`,
            );
          let c = t.query.snapshot(et, e),
            l = async () => {
              let { data: r } = Pn.parse(
                await Ze(t, e.account.hostId, a, `update_merge_request`, {
                  project_id: `${e.pullRequest.owner}/${e.pullRequest.repository}`,
                  merge_request_iid: e.pullRequest.number,
                  title: n,
                }),
              );
              await c.cancel();
              let i = r.draft ? `draft` : `open`;
              c.setData((e) =>
                e == null
                  ? e
                  : {
                      ...e,
                      title: r.title,
                      state: r.state,
                      status:
                        r.state === `opened` || r.state === `locked`
                          ? i
                          : r.state,
                    },
              );
            };
          await ze(
            t,
            {
              account: {
                ...e.account,
                provider: `gitlab-connector`,
                connectorId: a.connectorId,
                hostname: `gitlab.com`,
              },
              pullRequest: e.pullRequest,
            },
            l,
          );
        },
        retry: !1,
      }))));
  }))();
}
function Ln(e) {
  let t = (0, Rn.c)(72),
    n = se(a),
    s = ee(),
    c = ge(Ge),
    { data: l } = L(et, e),
    { data: u } = L(An, e.account),
    { data: d } = L(i, e.account.hostId),
    f;
  t[0] === d?.data
    ? (f = t[1])
    : ((f = d?.data ?? []), (t[0] = d?.data), (t[1] = f));
  let p;
  t[2] === f
    ? (p = t[3])
    : ((p = Je(f, `update-title`)), (t[2] = f), (t[3] = p));
  let m = p,
    { isPending: g, mutateAsync: b } = L(Fn, e),
    x = L(Bn, e),
    [S, C] = (0, zn.useState)(!1),
    w =
      m?.accountLinkId === e.account.accountLinkId &&
      u != null &&
      l?.authorId === u &&
      l.state === `opened`,
    T = w && x != null,
    E;
  t[4] === x?.draft
    ? (E = t[5])
    : ((E = x?.draft.trim() ?? ``), (t[4] = x?.draft), (t[5] = E));
  let D = E,
    O;
  t[6] !== l?.title || t[7] !== g || t[8] !== D
    ? ((O = g || D.length === 0 || D === l?.title.trim()),
      (t[6] = l?.title),
      (t[7] = g),
      (t[8] = D),
      (t[9] = O))
    : (O = t[9]);
  let k = O,
    A;
  t[10] === e.pullRequest
    ? (A = t[11])
    : ((A = B(e.pullRequest)), (t[10] = e.pullRequest), (t[11] = A));
  let j = A,
    M;
  t[12] === s
    ? (M = t[13])
    : ((M = s.formatMessage({
        id: `pullRequestDetail.title.edit`,
        defaultMessage: `Edit title`,
        description: `Button to edit a pull request title`,
      })),
      (t[12] = s),
      (t[13] = M));
  let N = M,
    P;
  t[14] !== e || t[15] !== n
    ? ((P = () => {
        (n.set(Bn, e, null), C(!0));
      }),
      (t[14] = e),
      (t[15] = n),
      (t[16] = P))
    : (P = t[16]);
  let F = P,
    I;
  t[17] !== F ||
  t[18] !== x ||
  t[19] !== s ||
  t[20] !== T ||
  t[21] !== b ||
  t[22] !== e ||
  t[23] !== k ||
  t[24] !== n ||
  t[25] !== D
    ? ((I = async () => {
        if (T && !k) {
          n.set(Bn, e, { ...x, error: null });
          try {
            (await b(D), F());
          } catch {
            n.set(Bn, e, {
              draft: x.draft,
              error: s.formatMessage({
                id: `gitlabMergeRequest.title.updateError`,
                defaultMessage: `GitLab could not update this merge request`,
                description: `Fallback error when updating a GitLab merge request title`,
              }),
            });
          }
        }
      }),
      (t[17] = F),
      (t[18] = x),
      (t[19] = s),
      (t[20] = T),
      (t[21] = b),
      (t[22] = e),
      (t[23] = k),
      (t[24] = n),
      (t[25] = D),
      (t[26] = I))
    : (I = t[26]);
  let ne = I;
  if (!c || l == null) return null;
  if (T) {
    let r;
    t[27] === s
      ? (r = t[28])
      : ((r = s.formatMessage({
          id: `gitlabMergeRequest.title.label`,
          defaultMessage: `Merge request title`,
          description: `Accessible label for the GitLab merge request title input`,
        })),
        (t[27] = s),
        (t[28] = r));
    let i;
    t[29] !== e || t[30] !== n
      ? ((i = (t) => {
          n.set(Bn, e, { draft: t, error: null });
        }),
        (t[29] = e),
        (t[30] = n),
        (t[31] = i))
      : (i = t[31]);
    let a;
    t[32] === ne
      ? (a = t[33])
      : ((a = () => void ne()), (t[32] = ne), (t[33] = a));
    let o;
    t[34] !== F ||
    t[35] !== x.draft ||
    t[36] !== x.error ||
    t[37] !== k ||
    t[38] !== a ||
    t[39] !== i
      ? ((o = {
          draft: x.draft,
          error: x.error,
          saveDisabled: k,
          onCancel: F,
          onChange: i,
          onSubmit: a,
        }),
        (t[34] = F),
        (t[35] = x.draft),
        (t[36] = x.error),
        (t[37] = k),
        (t[38] = a),
        (t[39] = i),
        (t[40] = o))
      : (o = t[40]);
    let c;
    return (
      t[41] !== g || t[42] !== o || t[43] !== r
        ? ((c = (0, Z.jsx)(bt, {
            inputLabel: r,
            isPending: g,
            titleEdit: o,
            variant: `default`,
          })),
          (t[41] = g),
          (t[42] = o),
          (t[43] = r),
          (t[44] = c))
        : (c = t[44]),
      c
    );
  }
  let R;
  t[45] === l.title
    ? (R = t[46])
    : ((R = (0, Z.jsx)(`span`, {
        className: `select-text`,
        children: l.title,
      })),
      (t[45] = l.title),
      (t[46] = R));
  let re;
  t[47] === s
    ? (re = t[48])
    : ((re = s.formatMessage({
        id: `pullRequestSidePanel.copyLink`,
        defaultMessage: `Copy link`,
        description: `Button label and tooltip for copying a pull request link from the side panel`,
      })),
      (t[47] = s),
      (t[48] = re));
  let z;
  t[49] === j ? (z = t[50]) : ((z = () => r(j)), (t[49] = j), (t[50] = z));
  let V;
  t[51] !== z || t[52] !== re
    ? ((V = (0, Z.jsx)(_, {
        iconOnly: !0,
        variant: `toolbar`,
        ariaLabel: re,
        onCopy: z,
      })),
      (t[51] = z),
      (t[52] = re),
      (t[53] = V))
    : (V = t[53]);
  let H;
  t[54] !== S ||
  t[55] !== w ||
  t[56] !== l.title ||
  t[57] !== N ||
  t[58] !== g ||
  t[59] !== e ||
  t[60] !== n
    ? ((H = w
        ? (0, Z.jsx)(te, {
            side: `left`,
            tooltipContent: N,
            children: (0, Z.jsx)(v, {
              "aria-label": N,
              autoFocus: S,
              className: `h-7 w-7`,
              color: `ghost`,
              disabled: g,
              size: `icon`,
              onClick: () => n.set(Bn, e, { draft: l.title, error: null }),
              children: (0, Z.jsx)(h, { asset: o }),
            }),
          })
        : null),
      (t[54] = S),
      (t[55] = w),
      (t[56] = l.title),
      (t[57] = N),
      (t[58] = g),
      (t[59] = e),
      (t[60] = n),
      (t[61] = H))
    : (H = t[61]);
  let ie;
  t[62] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ie = (0, Z.jsx)(y, {
        id: `gitlabMergeRequest.open`,
        defaultMessage: `Open merge request on GitLab`,
        description: `Link to open the merge request on GitLab`,
      })),
      (t[62] = ie))
    : (ie = t[62]);
  let U;
  t[63] === j
    ? (U = t[64])
    : ((U = (0, Z.jsx)(Fe, {
        href: j,
        initiator: `pull_request_link`,
        children: ie,
      })),
      (t[63] = j),
      (t[64] = U));
  let W;
  t[65] !== V || t[66] !== H || t[67] !== U
    ? ((W = (0, Z.jsxs)(Z.Fragment, { children: [V, H, U] })),
      (t[65] = V),
      (t[66] = H),
      (t[67] = U),
      (t[68] = W))
    : (W = t[68]);
  let G;
  return (
    t[69] !== W || t[70] !== R
      ? ((G = (0, Z.jsx)(tt, { title: R, actions: W })),
        (t[69] = W),
        (t[70] = R),
        (t[71] = G))
      : (G = t[71]),
    G
  );
}
var Rn, zn, Z, Bn;
function Vn() {
  return (Vn = e(() => {
    ((Rn = J()),
      s(),
      W(),
      (zn = V()),
      b(),
      w(),
      k(),
      Ne(),
      D(),
      Be(),
      T(),
      De(),
      We(),
      _e(),
      S(),
      F(),
      Ye(),
      In(),
      Nn(),
      pe(),
      Ot(),
      (Z = U()),
      (Bn = m(a, (e) => null)));
  }))();
}
function Hn(e) {
  let t = (0, Jn.c)(110),
    { request: n, reviewers: r, viewerId: i } = e,
    a = se(l),
    o = ee(),
    [s, u] = (0, Xn.useState)(!1),
    [d, f] = (0, Xn.useState)(``),
    p;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = []), (t[0] = p))
    : (p = t[0]);
  let [m, h] = (0, Xn.useState)(p),
    g;
  t[1] === d ? (g = t[2]) : ((g = d.trim()), (t[1] = d), (t[2] = g));
  let _ = g,
    b = Xe(_, 250),
    x;
  t[3] !== b || t[4] !== n
    ? ((x = { request: n, query: b }), (t[3] = b), (t[4] = n), (t[5] = x))
    : (x = t[5]);
  let { data: S, isError: C, refetch: w } = L(jn, x),
    { mutateAsync: T, isPending: E } = L(Mn, n),
    D,
    O,
    k,
    A,
    j,
    M,
    N,
    P,
    F,
    I,
    te,
    R,
    z,
    B,
    V,
    H,
    U,
    W,
    G,
    oe;
  if (
    t[6] !== b ||
    t[7] !== o ||
    t[8] !== C ||
    t[9] !== E ||
    t[10] !== T ||
    t[11] !== s ||
    t[12] !== d ||
    t[13] !== w ||
    t[14] !== S ||
    t[15] !== r ||
    t[16] !== a ||
    t[17] !== m ||
    t[18] !== _ ||
    t[19] !== i
  ) {
    let e = new Map(r.map(qn)),
      n = r.map(Kn),
      c = b === _,
      l = S?.filter((e) => {
        let { userId: t } = e;
        return t !== i;
      }).slice(0, 10),
      p;
    if (C && c) {
      let e;
      (t[40] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = []), (t[40] = e))
        : (e = t[40]),
        (p = e));
    } else if (_.length === 0 || (c && S != null)) {
      let r;
      (t[41] === i
        ? (r = t[42])
        : ((r = (e) => {
            let { userId: t } = e;
            return t !== i;
          }),
          (t[41] = i),
          (t[42] = r)),
        (p = (0, Yn.default)([...n, ...m, ...(l ?? [])], Gn)
          .filter(r)
          .map((t) => {
            let n = e.get(t.userId);
            return {
              ...t,
              existing: n,
              id: String(t.userId),
              label: t.login,
              imageUrl: t.avatarUrl ?? void 0,
              secondaryLabel:
                n != null && !n.isReviewRequested
                  ? o.formatMessage({
                      id: `pullRequestSidePanel.approvals.submittedReview`,
                      defaultMessage: `Review submitted`,
                      description: `Label for an existing pull request reviewer who has already submitted a review`,
                    })
                  : void 0,
            };
          })));
    }
    let g;
    (t[43] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((g = () => {
          (f(``), h([]));
        }),
        (t[43] = g))
      : (g = t[43]),
      (A = g));
    let x;
    (t[44] !== o || t[45] !== T || t[46] !== a
      ? ((x = (e, t) => {
          T({ action: e, userIds: t }).catch(() => {
            a.get(ne).danger(
              o.formatMessage({
                id: `gitlabMergeRequest.reviewers.updateError`,
                defaultMessage: `GitLab could not update reviewers`,
                description: `Error shown when requesting or removing GitLab merge request reviewers fails`,
              }),
              {
                errorAnalytics: {
                  toastId: `gitlabMergeRequest.reviewers.updateError`,
                },
              },
            );
          });
        }),
        (t[44] = o),
        (t[45] = T),
        (t[46] = a),
        (t[47] = x))
      : (x = t[47]),
      (oe = x));
    let ee;
    t[48] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((ee = (0, Q.jsx)(y, {
          id: `pullRequestSidePanel.approvals.search.empty`,
          defaultMessage: `No users found`,
          description: `Empty state for pull request reviewer search`,
        })),
        (t[48] = ee))
      : (ee = t[48]);
    let L = ee;
    if (_.length === 0) {
      let e;
      (t[49] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(y, {
            id: `gitlabMergeRequest.reviewers.searchPrompt`,
            defaultMessage: `Search by name or GitLab username`,
            description: `Prompt before searching for a GitLab merge request reviewer`,
          })),
          (t[49] = e))
        : (e = t[49]),
        (L = e));
    } else if (C && c) {
      let e;
      t[50] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(y, {
            id: `gitlabMergeRequest.reviewers.searchError`,
            defaultMessage: `Couldn’t search GitLab users`,
            description: `Error shown when GitLab reviewer search fails`,
          })),
          (t[50] = e))
        : (e = t[50]);
      let n;
      t[51] === w
        ? (n = t[52])
        : ((n = () => void w()), (t[51] = w), (t[52] = n));
      let r;
      t[53] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((r = (0, Q.jsx)(y, {
            id: `pullRequestSidePanel.approvals.search.retry`,
            defaultMessage: `Retry`,
            description: `Retry button for pull request reviewer search`,
          })),
          (t[53] = r))
        : (r = t[53]);
      let i;
      (t[54] === n
        ? (i = t[55])
        : ((i = (0, Q.jsxs)(`span`, {
            className: `flex items-center justify-between gap-3 text-base text-danger`,
            children: [
              e,
              (0, Q.jsx)(v, {
                color: `outline`,
                size: `default`,
                type: `button`,
                onClick: n,
                children: r,
              }),
            ],
          })),
          (t[54] = n),
          (t[55] = i)),
        (L = i));
    }
    ((k = de),
      (I = s),
      t[56] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((te = (e) => {
            (u(e), e || A());
          }),
          (t[56] = te))
        : (te = t[56]));
    let K;
    t[57] !== o || t[58] !== r.length
      ? ((K =
          r.length === 0
            ? o.formatMessage({
                id: `pullRequestSidePanel.approvals.open`,
                defaultMessage: `Request reviewers`,
                description: `Accessible label for opening the pull request reviewer picker`,
              })
            : o.formatMessage({
                id: `pullRequestSidePanel.approvals.manage`,
                defaultMessage: `Manage reviewers`,
                description: `Accessible label for opening the existing pull request reviewer menu`,
              })),
        (t[57] = o),
        (t[58] = r.length),
        (t[59] = K))
      : (K = t[59]);
    let q;
    (t[60] === r.length
      ? (q = t[61])
      : ((q =
          r.length === 0
            ? (0, Q.jsxs)(Q.Fragment, {
                children: [
                  (0, Q.jsx)(le, {}),
                  (0, Q.jsx)(`span`, {
                    className: `pe-1`,
                    children: (0, Q.jsx)(y, {
                      id: `pullRequestSidePanel.approvals.requestButton`,
                      defaultMessage: `Request`,
                      description: `Button label for requesting another pull request reviewer`,
                    }),
                  }),
                ],
              })
            : (0, Q.jsx)(ie, {})),
        (t[60] = r.length),
        (t[61] = q)),
      t[62] !== K || t[63] !== q
        ? ((R = (0, Q.jsx)(re, {
            asChild: !0,
            children: (0, Q.jsx)(v, {
              "aria-label": K,
              color: `ghostActive`,
              size: `default`,
              children: q,
            }),
          })),
          (t[62] = K),
          (t[63] = q),
          (t[64] = R))
        : (R = t[64]),
      (O = ue),
      (N = Pe.reviewerPicker),
      (P = `end`),
      t[65] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((F = (0, Q.jsx)(ae, {
            className: `sr-only`,
            children: (0, Q.jsx)(y, {
              id: `pullRequestSidePanel.approvals.dialog.title`,
              defaultMessage: `Request approvals`,
              description: `Title for the dialog used to request pull request approvals`,
            }),
          })),
          (t[65] = F))
        : (F = t[65]),
      (D = Ie),
      t[66] === o
        ? (B = t[67])
        : ((B = o.formatMessage({
            id: `gitlabMergeRequest.reviewers.searchLabel`,
            defaultMessage: `Search GitLab users`,
            description: `Accessible label for searching GitLab merge request reviewers`,
          })),
          (t[66] = o),
          (t[67] = B)),
      (V = E),
      t[68] === L
        ? (H = t[69])
        : ((H = (0, Q.jsx)(`span`, { className: `text-base`, children: L })),
          (t[68] = L),
          (t[69] = H)),
      t[70] === o
        ? (U = t[71])
        : ((U = o.formatMessage({
            id: `pullRequestSidePanel.approvals.search.loading`,
            defaultMessage: `Searching…`,
            description: `Loading message while searching pull request reviewers`,
          })),
          (t[70] = o),
          (t[71] = U)),
      (W = p),
      (G = `compact`),
      t[72] === o
        ? (j = t[73])
        : ((j = o.formatMessage({
            id: `pullRequestSidePanel.approvals.search.placeholder`,
            defaultMessage: `Request review from…`,
            description: `Placeholder for searching pull request reviewers`,
          })),
          (t[72] = o),
          (t[73] = j)),
      (M = d),
      (z = new Set([...n, ...m].map(Wn))),
      (t[6] = b),
      (t[7] = o),
      (t[8] = C),
      (t[9] = E),
      (t[10] = T),
      (t[11] = s),
      (t[12] = d),
      (t[13] = w),
      (t[14] = S),
      (t[15] = r),
      (t[16] = a),
      (t[17] = m),
      (t[18] = _),
      (t[19] = i),
      (t[20] = D),
      (t[21] = O),
      (t[22] = k),
      (t[23] = A),
      (t[24] = j),
      (t[25] = M),
      (t[26] = N),
      (t[27] = P),
      (t[28] = F),
      (t[29] = I),
      (t[30] = te),
      (t[31] = R),
      (t[32] = z),
      (t[33] = B),
      (t[34] = V),
      (t[35] = H),
      (t[36] = U),
      (t[37] = W),
      (t[38] = G),
      (t[39] = oe));
  } else
    ((D = t[20]),
      (O = t[21]),
      (k = t[22]),
      (A = t[23]),
      (j = t[24]),
      (M = t[25]),
      (N = t[26]),
      (P = t[27]),
      (F = t[28]),
      (I = t[29]),
      (te = t[30]),
      (R = t[31]),
      (z = t[32]),
      (B = t[33]),
      (V = t[34]),
      (H = t[35]),
      (U = t[36]),
      (W = t[37]),
      (G = t[38]),
      (oe = t[39]));
  let K;
  t[74] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = (0, Q.jsx)(c, { className: `text-tertiary` })), (t[74] = K))
    : (K = t[74]);
  let q;
  t[75] === A
    ? (q = t[76])
    : ((q = () => {
        (u(!1), A());
      }),
      (t[75] = A),
      (t[76] = q));
  let ce;
  t[77] === oe
    ? (ce = t[78])
    : ((ce = (e) => {
        if (e.existing != null) {
          e.existing.isReviewRequested && oe(`remove`, [e.userId]);
          return;
        }
        h((t) =>
          t.some((t) => {
            let { userId: n } = t;
            return n === e.userId;
          })
            ? t.filter((t) => {
                let { userId: n } = t;
                return n !== e.userId;
              })
            : [...t, e],
        );
      }),
      (t[77] = oe),
      (t[78] = ce));
  let J;
  t[79] !== D ||
  t[80] !== j ||
  t[81] !== M ||
  t[82] !== z ||
  t[83] !== q ||
  t[84] !== ce ||
  t[85] !== B ||
  t[86] !== V ||
  t[87] !== H ||
  t[88] !== U ||
  t[89] !== W ||
  t[90] !== G
    ? ((J = (0, Q.jsx)(D, {
        ariaLabel: B,
        disabled: V,
        emptyMessage: H,
        loadingLabel: U,
        options: W,
        loadingSize: G,
        placeholder: j,
        query: M,
        selectedOptionIds: z,
        variant: `menu`,
        leadingContent: K,
        onEscape: q,
        onQueryChange: f,
        onSelectOption: ce,
      })),
      (t[79] = D),
      (t[80] = j),
      (t[81] = M),
      (t[82] = z),
      (t[83] = q),
      (t[84] = ce),
      (t[85] = B),
      (t[86] = V),
      (t[87] = H),
      (t[88] = U),
      (t[89] = W),
      (t[90] = G),
      (t[91] = J))
    : (J = t[91]);
  let Y;
  t[92] !== E || t[93] !== A || t[94] !== m || t[95] !== oe
    ? ((Y =
        m.length > 0
          ? (0, Q.jsx)(`div`, {
              className: `grid pt-1`,
              children: (0, Q.jsx)(v, {
                color: `secondary`,
                disabled: E,
                size: `toolbar`,
                onClick: () => {
                  (oe(`add`, m.map(Un)), u(!1), A());
                },
                children: (0, Q.jsx)(`span`, {
                  className: `mx-auto`,
                  children: (0, Q.jsx)(y, {
                    id: `pullRequestSidePanel.approvals.request`,
                    defaultMessage: `Request`,
                    description: `Button label for requesting pull request approval`,
                  }),
                }),
              }),
            })
          : null),
      (t[92] = E),
      (t[93] = A),
      (t[94] = m),
      (t[95] = oe),
      (t[96] = Y))
    : (Y = t[96]);
  let fe;
  t[97] !== O ||
  t[98] !== N ||
  t[99] !== P ||
  t[100] !== F ||
  t[101] !== J ||
  t[102] !== Y
    ? ((fe = (0, Q.jsxs)(O, { className: N, align: P, children: [F, J, Y] })),
      (t[97] = O),
      (t[98] = N),
      (t[99] = P),
      (t[100] = F),
      (t[101] = J),
      (t[102] = Y),
      (t[103] = fe))
    : (fe = t[103]);
  let pe;
  return (
    t[104] !== k ||
    t[105] !== I ||
    t[106] !== te ||
    t[107] !== R ||
    t[108] !== fe
      ? ((pe = (0, Q.jsxs)(k, {
          open: I,
          onOpenChange: te,
          children: [R, fe],
        })),
        (t[104] = k),
        (t[105] = I),
        (t[106] = te),
        (t[107] = R),
        (t[108] = fe),
        (t[109] = pe))
      : (pe = t[109]),
    pe
  );
}
function Un(e) {
  let { userId: t } = e;
  return t;
}
function Wn(e) {
  let { userId: t } = e;
  return String(t);
}
function Gn(e) {
  let { userId: t } = e;
  return t;
}
function Kn(e) {
  return { userId: e.userId, login: e.label, avatarUrl: e.avatarUrl ?? null };
}
function qn(e) {
  return [e.userId, e];
}
var Jn, Yn, Xn, Q;
function Zn() {
  return (Zn = e(() => {
    ((Jn = J()),
      (Yn = t(q(), 1)),
      W(),
      (Xn = V()),
      b(),
      w(),
      fe(),
      ce(),
      P(),
      f(),
      be(),
      Le(),
      Nn(),
      xe(),
      (Q = U()));
  }))();
}
function Qn(e) {
  let t = (0, $n.c)(21),
    n = ge(Ge),
    { data: r } = L(et, e),
    { data: a } = L(i, e.account.hostId),
    o;
  t[0] === a?.data
    ? (o = t[1])
    : ((o = a?.data ?? []), (t[0] = a?.data), (t[1] = o));
  let s;
  t[2] === o
    ? (s = t[3])
    : ((s = Je(o, `manage-reviewers`)), (t[2] = o), (t[3] = s));
  let c = s,
    { data: l } = L(An, e.account),
    { data: u, error: d } = L(Cn, e),
    f =
      c?.accountLinkId === e.account.accountLinkId &&
      l != null &&
      r?.authorId === l &&
      r.state === `opened`,
    p;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, er.jsx)(Ft, {})), (t[4] = p))
    : (p = t[4]);
  let m = p;
  if (!n) return null;
  if (u != null) {
    let n;
    t[5] !== f || t[6] !== u
      ? ((n =
          u.length === 0 && f
            ? null
            : (0, er.jsx)(Mt, { provider: `gitlab`, reviewers: u })),
        (t[5] = f),
        (t[6] = u),
        (t[7] = n))
      : (n = t[7]);
    let r;
    t[8] !== f || t[9] !== u || t[10] !== e || t[11] !== l
      ? ((r = f
          ? (0, er.jsx)(`span`, {
              className: u.length === 0 ? `-ms-2 shrink-0` : `-ms-1 shrink-0`,
              children: (0, er.jsx)(Hn, {
                request: e,
                reviewers: u,
                viewerId: l,
              }),
            })
          : null),
        (t[8] = f),
        (t[9] = u),
        (t[10] = e),
        (t[11] = l),
        (t[12] = r))
      : (r = t[12]);
    let i;
    (t[13] !== n || t[14] !== r
      ? ((i = (0, er.jsxs)(`span`, {
          className: `flex min-w-0 flex-1 items-center gap-2`,
          children: [n, r],
        })),
        (t[13] = n),
        (t[14] = r),
        (t[15] = i))
      : (i = t[15]),
      (m = i));
  } else if (d != null) {
    let e;
    (t[16] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, er.jsx)(y, {
          id: `pullRequestOverview.reviewers.error`,
          defaultMessage: `Couldn’t load reviewers`,
          description: `Reviewers error label in the pull request overview`,
        })),
        (t[16] = e))
      : (e = t[16]),
      (m = e));
  }
  let h, g;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, er.jsx)(z, { className: `text-tertiary` })),
      (g = (0, er.jsx)(y, {
        id: `pullRequestOverview.reviewers`,
        defaultMessage: `Reviewers`,
        description: `Reviewer field label in the pull request overview`,
      })),
      (t[17] = h),
      (t[18] = g))
    : ((h = t[17]), (g = t[18]));
  let _;
  return (
    t[19] === m
      ? (_ = t[20])
      : ((_ = (0, er.jsx)(Ke, {
          hideLabelWhenNarrow: !0,
          icon: h,
          label: g,
          children: m,
        })),
        (t[19] = m),
        (t[20] = _)),
    _
  );
}
var $n, er;
function tr() {
  return (tr = e(() => {
    (($n = J()),
      W(),
      b(),
      Oe(),
      fe(),
      De(),
      We(),
      _e(),
      Ye(),
      wn(),
      Nn(),
      Zn(),
      yt(),
      Pt(),
      (er = U()));
  }))();
}
function nr(e) {
  let t = (0, ir.c)(6),
    { account: n, pullRequest: r, renderSlots: i } = e;
  if (!ge(Ge)) {
    let e;
    return (
      t[0] === i
        ? (e = t[1])
        : ((e = i?.({ headerRows: [], content: null }) ?? null),
          (t[0] = i),
          (t[1] = e)),
      e
    );
  }
  let a;
  return (
    t[2] !== n || t[3] !== r || t[4] !== i
      ? ((a = (0, $.jsx)(rr, { account: n, pullRequest: r, renderSlots: i })),
        (t[2] = n),
        (t[3] = r),
        (t[4] = i),
        (t[5] = a))
      : (a = t[5]),
    a
  );
}
function rr(e) {
  let t = (0, ir.c)(55),
    { account: n, pullRequest: r, renderSlots: i } = e,
    a = se(l),
    o;
  t[0] !== n || t[1] !== r
    ? ((o = { account: n, pullRequest: r }), (t[0] = n), (t[1] = r), (t[2] = o))
    : (o = t[2]);
  let { data: s, isPending: c } = L(et, o);
  if (s == null) {
    let e;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(y, {
          id: `gitlabMergeRequest.unavailable`,
          defaultMessage: `This merge request could not be loaded from your selected GitLab account`,
          description: `Error description when the selected GitLab connection cannot load the requested merge request`,
        })),
        (t[3] = e))
      : (e = t[3]);
    let o;
    t[4] !== n || t[5] !== r || t[6] !== a
      ? ((o = () => {
          Qe(a, { account: n, pullRequest: r });
        }),
        (t[4] = n),
        (t[5] = r),
        (t[6] = a),
        (t[7] = o))
      : (o = t[7]);
    let s;
    return (
      t[8] !== c || t[9] !== i || t[10] !== o
        ? ((s = (0, $.jsx)(jt, {
            error: e,
            isLoading: c,
            renderSlots: i,
            onRetry: o,
          })),
          (t[8] = c),
          (t[9] = i),
          (t[10] = o),
          (t[11] = s))
        : (s = t[11]),
      s
    );
  }
  let u;
  t[12] !== n || t[13] !== r
    ? ((u = (0, $.jsx)(Ln, { account: n, pullRequest: r })),
      (t[12] = n),
      (t[13] = r),
      (t[14] = u))
    : (u = t[14]);
  let d, f;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, $.jsx)(oe, { className: `text-tertiary` })),
      (f = (0, $.jsx)(y, {
        id: `pullRequestOverview.branch`,
        defaultMessage: `Branch`,
        description: `Branch field label in the pull request overview`,
      })),
      (t[15] = d),
      (t[16] = f))
    : ((d = t[15]), (f = t[16]));
  let p;
  t[17] === s.headBranch
    ? (p = t[18])
    : ((p = (0, $.jsx)(`span`, {
        className: `truncate`,
        children: s.headBranch,
      })),
      (t[17] = s.headBranch),
      (t[18] = p));
  let m;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, $.jsx)(H, { className: `text-tertiary` })), (t[19] = m))
    : (m = t[19]);
  let h;
  t[20] === s.baseBranch
    ? (h = t[21])
    : ((h = (0, $.jsx)(`span`, {
        className: `truncate`,
        children: s.baseBranch,
      })),
      (t[20] = s.baseBranch),
      (t[21] = h));
  let g;
  t[22] !== p || t[23] !== h
    ? ((g = (0, $.jsx)(Ke, {
        hideLabelWhenNarrow: !0,
        icon: d,
        label: f,
        children: (0, $.jsxs)(`span`, {
          className: `flex min-w-0 items-center gap-2`,
          children: [p, m, h],
        }),
      })),
      (t[22] = p),
      (t[23] = h),
      (t[24] = g))
    : (g = t[24]);
  let _;
  t[25] !== n || t[26] !== r
    ? ((_ = (0, $.jsx)(Qn, { account: n, pullRequest: r })),
      (t[25] = n),
      (t[26] = r),
      (t[27] = _))
    : (_ = t[27]);
  let v;
  t[28] === s.status
    ? (v = t[29])
    : ((v = (0, $.jsx)(je, {
        className: `icon-sm shrink-0`,
        status: s.status,
      })),
      (t[28] = s.status),
      (t[29] = v));
  let b;
  t[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, $.jsx)(y, {
        id: `pullRequestOverview.status`,
        defaultMessage: `Status`,
        description: `Pull request status field label in the pull request overview`,
      })),
      (t[30] = b))
    : (b = t[30]);
  let x;
  t[31] === s.status
    ? (x = t[32])
    : ((x = (0, $.jsx)(ut, { status: s.status })),
      (t[31] = s.status),
      (t[32] = x));
  let S;
  t[33] !== v || t[34] !== x
    ? ((S = (0, $.jsx)(Ke, {
        hideLabelWhenNarrow: !0,
        icon: v,
        label: b,
        children: x,
      })),
      (t[33] = v),
      (t[34] = x),
      (t[35] = S))
    : (S = t[35]);
  let C;
  t[36] !== S || t[37] !== g || t[38] !== _
    ? ((C = (0, $.jsxs)(`dl`, {
        className: `flex flex-col px-[var(--detail-page-inline-inset,0px)] pb-2 select-none`,
        children: [g, _, S],
      })),
      (t[36] = S),
      (t[37] = g),
      (t[38] = _),
      (t[39] = C))
    : (C = t[39]);
  let w;
  t[40] === s.body
    ? (w = t[41])
    : ((w = (0, $.jsx)(ht, { request: null, body: s.body, loading: !1 })),
      (t[40] = s.body),
      (t[41] = w));
  let T, E;
  t[42] !== n || t[43] !== r
    ? ((T = (0, $.jsx)(Rt, { account: n, pullRequest: r })),
      (E = (0, $.jsx)(an, { account: n, pullRequest: r })),
      (t[42] = n),
      (t[43] = r),
      (t[44] = T),
      (t[45] = E))
    : ((T = t[44]), (E = t[45]));
  let D;
  t[46] !== C || t[47] !== w || t[48] !== T || t[49] !== E || t[50] !== u
    ? ((D = (0, $.jsx)(vt, {
        header: u,
        overview: C,
        description: w,
        checks: T,
        comments: E,
      })),
      (t[46] = C),
      (t[47] = w),
      (t[48] = T),
      (t[49] = E),
      (t[50] = u),
      (t[51] = D))
    : (D = t[51]);
  let O = D,
    k;
  return (
    t[52] !== O || t[53] !== i
      ? ((k = i?.({ headerRows: [], content: O }) ?? O),
        (t[52] = O),
        (t[53] = i),
        (t[54] = k))
      : (k = t[54]),
    k
  );
}
var ir, $;
function ar() {
  return (ar = e(() => {
    ((ir = J()),
      W(),
      b(),
      Oe(),
      fe(),
      De(),
      Se(),
      f(),
      Ye(),
      Ut(),
      mn(),
      Vn(),
      tr(),
      kt(),
      Nt(),
      lt(),
      wt(),
      ($ = U()));
  }))();
}
function or(e) {
  let t = (0, cr.c)(31),
    {
      defaultMergeMenuOpen: n,
      item: r,
      pullRequest: i,
      target: a,
      workspaceRequest: o,
    } = e,
    s = o.hostId ?? `local`,
    c;
  t[0] !== i || t[1] !== s
    ? ((c = { hostId: s, pullRequest: i }), (t[0] = i), (t[1] = s), (t[2] = c))
    : (c = t[2]);
  let { detail: l, error: u, isLoading: d, request: f } = L(ur, c),
    p;
  t[3] === d
    ? (p = t[4])
    : ((p =
        d &&
        (0, lr.jsx)(y, {
          id: `pullRequestDetail.loading`,
          defaultMessage: `Loading pull request details`,
          description: `Accessible status while pull request details load`,
        })),
      (t[3] = d),
      (t[4] = p));
  let m;
  t[5] !== l || t[6] !== d
    ? ((m =
        !d &&
        l != null &&
        (0, lr.jsx)(y, {
          id: `pullRequestDetail.loaded`,
          defaultMessage: `Pull request details loaded`,
          description: `Screen reader announcement after pull request details finish loading`,
        })),
      (t[5] = l),
      (t[6] = d),
      (t[7] = m))
    : (m = t[7]);
  let h;
  t[8] !== l || t[9] !== u || t[10] !== d
    ? ((h =
        !d &&
        l == null &&
        u != null &&
        (0, lr.jsx)(y, {
          id: `pullRequestDetail.unavailable`,
          defaultMessage: `Pull request details are unavailable`,
          description: `Error title when pull request details are unavailable`,
        })),
      (t[8] = l),
      (t[9] = u),
      (t[10] = d),
      (t[11] = h))
    : (h = t[11]);
  let g;
  t[12] !== p || t[13] !== m || t[14] !== h
    ? ((g = (0, lr.jsxs)(`div`, {
        className: `sr-only`,
        role: `status`,
        children: [p, m, h],
      })),
      (t[12] = p),
      (t[13] = m),
      (t[14] = h),
      (t[15] = g))
    : (g = t[15]);
  let _;
  t[16] !== l || t[17] !== r
    ? ((_ = l == null ? r : sr(r, l)), (t[16] = l), (t[17] = r), (t[18] = _))
    : (_ = t[18]);
  let v;
  t[19] !== n ||
  t[20] !== l ||
  t[21] !== u ||
  t[22] !== d ||
  t[23] !== f ||
  t[24] !== _ ||
  t[25] !== a ||
  t[26] !== o
    ? ((v = (0, lr.jsx)(Ct, {
        detail: l,
        defaultMergeMenuOpen: n,
        error: u,
        item: _,
        loading: d,
        request: f,
        target: a,
        workspaceRequest: o,
      })),
      (t[19] = n),
      (t[20] = l),
      (t[21] = u),
      (t[22] = d),
      (t[23] = f),
      (t[24] = _),
      (t[25] = a),
      (t[26] = o),
      (t[27] = v))
    : (v = t[27]);
  let b;
  return (
    t[28] !== g || t[29] !== v
      ? ((b = (0, lr.jsxs)(lr.Fragment, { children: [g, v] })),
        (t[28] = g),
        (t[29] = v),
        (t[30] = b))
      : (b = t[30]),
    b
  );
}
function sr(e, t) {
  let n = ye({
    canMerge: t.canMerge,
    ciStatus: t.ciStatus,
    hasMergeConflicts: t.mergeBlocker === `conflicts`,
    status: t.state === `open` ? (t.isDraft ? `draft` : `open`) : t.state,
  });
  return {
    ...e,
    additions: t.additions ?? e.additions,
    baseBranch: t.baseBranch ?? e.baseBranch,
    canMerge: t.canMerge,
    ciStatus: t.ciStatus,
    deletions: t.deletions ?? e.deletions,
    headBranch: t.headBranch ?? e.headBranch,
    isAuthor: t.isAuthor,
    mergeBlocker: t.mergeBlocker,
    number: t.number ?? e.number,
    repo: t.repo ?? e.repo,
    state: n === `successful` ? `in_progress` : n,
    title: t.title ?? e.title,
    url: t.url ?? e.url,
  };
}
var cr, lr, ur, dr;
function fr() {
  return (fr = e(() => {
    ((cr = J()),
      W(),
      b(),
      pe(),
      Te(),
      f(),
      p(),
      gt(),
      (lr = U()),
      (ur = C(l, ({ hostId: e, pullRequest: t }, { get: n }) => {
        let r = n(Ae, {
          hostId: e,
          hostname: t.hostname,
          source: `pull_request_board`,
        });
        if (r.data?.status !== `success`)
          return {
            detail: null,
            error: r.error?.message,
            isLoading: r.isLoading,
            request: null,
          };
        let i = { account: r.data.account, pullRequest: t },
          a = n(Me, { request: i, source: `pull_request_board` });
        return {
          detail: a.data ?? null,
          error: a.error?.message,
          isLoading: a.isLoading,
          request: i,
        };
      })),
      (dr = function (e) {
        let t = (0, cr.c)(23),
          {
            hostId: n,
            item: r,
            renderSlots: i,
            repo: a,
            target: o,
            defaultMergeMenuOpen: s,
          } = e,
          c = ee(),
          l;
        t[0] === r.url
          ? (l = t[1])
          : ((l = x(r.url)), (t[0] = r.url), (t[1] = l));
        let u = l,
          d = n ?? o.hostId,
          f;
        t[2] !== r.headBranch ||
        t[3] !== r.number ||
        t[4] !== a ||
        t[5] !== d ||
        t[6] !== o.cwd
          ? ((f = {
              cwd: o.cwd,
              headBranch: r.headBranch,
              hostId: d,
              number: r.number,
              repo: a,
            }),
            (t[2] = r.headBranch),
            (t[3] = r.number),
            (t[4] = a),
            (t[5] = d),
            (t[6] = o.cwd),
            (t[7] = f))
          : (f = t[7]);
        let p = f,
          m;
        if (
          t[8] !== s ||
          t[9] !== c ||
          t[10] !== r ||
          t[11] !== u ||
          t[12] !== i ||
          t[13] !== o ||
          t[14] !== p
        ) {
          let e;
          (t[16] !== s ||
          t[17] !== c ||
          t[18] !== r ||
          t[19] !== u ||
          t[20] !== o ||
          t[21] !== p
            ? ((e =
                u == null
                  ? (0, lr.jsx)(Ct, {
                      detail: null,
                      error: c.formatMessage({
                        id: `pullRequestSidePanel.invalidPullRequestUrl`,
                        defaultMessage: `Couldn’t load this pull request URL`,
                        description: `Error shown when a pull request side panel URL is malformed`,
                      }),
                      defaultMergeMenuOpen: s,
                      item: r,
                      request: null,
                      target: o,
                      workspaceRequest: p,
                    })
                  : (0, lr.jsx)(or, {
                      item: r,
                      defaultMergeMenuOpen: s,
                      pullRequest: u,
                      target: o,
                      workspaceRequest: p,
                    })),
              (t[16] = s),
              (t[17] = c),
              (t[18] = r),
              (t[19] = u),
              (t[20] = o),
              (t[21] = p),
              (t[22] = e))
            : (e = t[22]),
            (m = i({ headerRows: [], content: e })),
            (t[8] = s),
            (t[9] = c),
            (t[10] = r),
            (t[11] = u),
            (t[12] = i),
            (t[13] = o),
            (t[14] = p),
            (t[15] = m));
        } else m = t[15];
        return m;
      }));
  }))();
}
function pr(e) {
  return `item` in e
    ? (0, hr.createElement)(dr, e)
    : e.request.provider === `gitlab`
      ? (0, hr.createElement)(nr, { ...e.request, renderSlots: e.renderSlots })
      : (0, hr.createElement)(Et, {
          request: {
            account: e.request.account,
            pullRequest: e.request.pullRequest,
          },
          repositoryTarget: e.repositoryTarget,
          renderSlots: e.renderSlots,
          summaryOnly: e.summaryOnly,
        });
}
var mr, hr, gr, _r;
function vr() {
  return (vr = e(() => {
    ((mr = J()),
      W(),
      (hr = V()),
      Ee(),
      me(),
      qe(),
      ar(),
      kt(),
      Dt(),
      fr(),
      n(),
      (gr = M(
        async () => {
          let { CodeReviewPluginPullRequestTab: e } = await E(
            async () => {
              let { CodeReviewPluginPullRequestTab: e } = await import(
                `./plugin-pull-request-tab-c34bd6b56934.js`
              );
              return { CodeReviewPluginPullRequestTab: e };
            },
            __vite__mapDeps([
              0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
              19, 20,
            ]),
            import.meta.url,
          );
          return e;
        },
        { suspendToParent: !0, errorFallback: ({ fallback: e }) => e },
      )),
      (_r = function (e) {
        let t = (0, mr.c)(7),
          n = ge(we),
          r =
            `request` in e && e.request.provider === `github`
              ? e.request
              : void 0,
          i =
            `repositoryTarget` in e && e.summaryOnly
              ? e.repositoryTarget
              : void 0,
          a;
        t[0] !== r || t[1] !== i
          ? ((a = { request: r, target: i }),
            (t[0] = r),
            (t[1] = i),
            (t[2] = a))
          : (a = t[2]);
        let o = L(At, a),
          s;
        if (t[3] !== n || t[4] !== e || t[5] !== o) {
          let r = (0, hr.createElement)(pr, e);
          ((s =
            n && ve()
              ? (0, hr.createElement)(gr, {
                  tab: e,
                  fallback: r,
                  useNativeView: `item` in e || o !== !1,
                })
              : r),
            (t[3] = n),
            (t[4] = e),
            (t[5] = o),
            (t[6] = s));
        } else s = t[6];
        return s;
      }));
  }))();
}
vr();
export { _r as PullRequestWorkspaceTab };
//# sourceMappingURL=pull-request-tab-content-eaecfcb95ada.js.map
