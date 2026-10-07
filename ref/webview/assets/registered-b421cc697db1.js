import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  L7t as n,
  Nin as r,
  Oin as i,
  Oyt as a,
  QMt as o,
  _7t as s,
  eln as c,
  f7t as l,
  i9 as u,
  q3 as d,
  sfn as f,
  vtt as p,
  vyt as m,
  x6 as h,
  z3 as g,
} from "./app-shared-122c56612a72.js";
import {
  $Jt as _,
  AK as v,
  EK as y,
  Fj as b,
  HJt as x,
  IK as S,
  Ij as C,
  JJt as w,
  LJt as T,
  PJt as E,
  PK as D,
  QJt as O,
  WJt as k,
  XJt as A,
  YJt as j,
  iKt as M,
  rKt as N,
} from "./app-initial-69cd8dbddec5.js";
import { n as P, t as F } from "./pull-request-status-label-dc742d3ef8f6.js";
import {
  n as I,
  r as L,
  t as R,
} from "./pull-request-checks-summary-76b4694f0fd8.js";
function z(e) {
  let t = (0, V.c)(23),
    {
      title: n,
      repo: i,
      number: a,
      status: o,
      ciStatus: s,
      reviewStatus: c,
    } = e,
    l;
  if (t[0] !== s || t[1] !== c || t[2] !== o) {
    if (((l = []), o != null)) {
      let e;
      (t[4] === o
        ? (e = t[5])
        : ((e = (0, H.jsxs)(H.Fragment, {
            children: [
              (0, H.jsx)(D, { className: `icon-sm shrink-0`, status: o }),
              (0, H.jsx)(F, { status: o }),
            ],
          })),
          (t[4] = o),
          (t[5] = e)),
        l.push(e));
    }
    if (s != null && s !== `none`) {
      let e;
      t[6] === s
        ? (e = t[7])
        : ((e = R({ checks: [], ciStatus: s })), (t[6] = s), (t[7] = e));
      let n;
      t[8] === s ? (n = t[9]) : ((n = I(s)), (t[8] = s), (t[9] = n));
      let r;
      (t[10] !== e || t[11] !== n
        ? ((r = (0, H.jsxs)(H.Fragment, { children: [e, n] })),
          (t[10] = e),
          (t[11] = n),
          (t[12] = r))
        : (r = t[12]),
        l.push(r));
    }
    (c != null && c !== `none` && l.push(U[c]),
      (t[0] = s),
      (t[1] = c),
      (t[2] = o),
      (t[3] = l));
  } else l = t[3];
  let d;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, H.jsx)(u, {})), (t[13] = d))
    : (d = t[13]);
  let f = i ?? ``,
    p;
  t[14] !== a || t[15] !== f
    ? ((p = (0, H.jsx)(r, {
        id: `tabThumbnail.pullRequest.identity`,
        defaultMessage: `{repo} #{number}`,
        description: `Repository and pull request number in a tab thumbnail; repository may be empty`,
        values: { repo: f, number: a },
      })),
      (t[14] = a),
      (t[15] = f),
      (t[16] = p))
    : (p = t[16]);
  let m;
  t[17] === l ? (m = t[18]) : ((m = l.map(B)), (t[17] = l), (t[18] = m));
  let h;
  return (
    t[19] !== p || t[20] !== m || t[21] !== n
      ? ((h = (0, H.jsx)(b, { icon: d, title: n, subtitle: p, sections: m })),
        (t[19] = p),
        (t[20] = m),
        (t[21] = n),
        (t[22] = h))
      : (h = t[22]),
    h
  );
}
function B(e) {
  return {
    kind: `block`,
    content: (0, H.jsx)(`div`, {
      className: `flex items-center gap-2 text-xs text-secondary`,
      children: e,
    }),
  };
}
var V, H, U;
function W() {
  return (W = e(() => {
    ((V = f()),
      i(),
      C(),
      p(),
      L(),
      P(),
      S(),
      (H = c()),
      (U = {
        approved: (0, H.jsxs)(H.Fragment, {
          children: [
            (0, H.jsx)(d, { className: `text-chart-green` }),
            (0, H.jsx)(r, {
              id: `tabThumbnail.pullRequest.reviews.approved`,
              defaultMessage: `Approved`,
              description: `Review status in a pull request thumbnail when the pull request is approved`,
            }),
          ],
        }),
        changes_requested: (0, H.jsxs)(H.Fragment, {
          children: [
            (0, H.jsx)(g, { className: `text-chart-red` }),
            (0, H.jsx)(r, {
              id: `tabThumbnail.pullRequest.reviews.changesRequested`,
              defaultMessage: `Changes requested`,
              description: `Review status in a pull request thumbnail when a reviewer has requested changes`,
            }),
          ],
        }),
        review_required: (0, H.jsxs)(H.Fragment, {
          children: [
            (0, H.jsx)(h, { className: `text-chart-yellow` }),
            (0, H.jsx)(r, {
              id: `tabThumbnail.pullRequest.reviews.required`,
              defaultMessage: `Review required`,
              description: `Review status in a pull request thumbnail when a review is still required`,
            }),
          ],
        }),
      }));
  }))();
}
function G(e) {
  let t = (0, K.c)(5),
    { props: n, title: r } = e,
    i;
  t[0] !== n || t[1] !== r
    ? ((i = { props: n, title: r }), (t[0] = n), (t[1] = r), (t[2] = i))
    : (i = t[2]);
  let a = s(J, i),
    o;
  return (
    t[3] === a
      ? (o = t[4])
      : ((o = (0, q.jsx)(z, { ...a })), (t[3] = a), (t[4] = o)),
    o
  );
}
var K, q, J;
function Y() {
  return (Y = e(() => {
    ((K = f()),
      l(),
      M(),
      x(),
      O(),
      w(),
      o(),
      W(),
      m(),
      T(),
      (q = c()),
      (J = n(N, ({ props: e, title: n }, { scope: r }) => {
        let i, o;
        if (`item` in e) {
          o = {
            title: e.item.title,
            repo: e.item.repo ?? e.repo,
            number: e.item.number,
            status: v(e.item.state),
            ciStatus: e.item.ciStatus,
            reviewStatus: null,
          };
          let t = a(e.item.url);
          if (t == null) return o;
          let n = r.query.getData(E, {
            hostId: e.hostId ?? e.target.hostId,
            hostname: t.hostname,
            source: `pull_request_board`,
          });
          if (n?.status !== `success`) return o;
          i = { account: n.account, pullRequest: t };
        } else {
          let { pullRequest: t } = e.request;
          if (
            ((o = {
              title: n,
              repo: `${t.owner}/${t.repository}`,
              number: t.number,
              status: null,
              ciStatus: null,
              reviewStatus: null,
            }),
            e.request.provider === `gitlab`)
          )
            return o;
          i = {
            account: e.request.account,
            pullRequest: e.request.pullRequest,
          };
        }
        let s = r.get(t, `1892621033`)
          ? r.get(_, A(i, `detail`)).source
          : `github-cli`;
        if (s !== `github-cli` && s !== `github-connector`) return o;
        let c = { request: i, provider: s, source: `pull_requests_page` },
          l = r.query.getData(j, c);
        if (l?.status === `not-found`)
          return { ...o, status: null, ciStatus: null };
        let u = r.query.getData(k, c),
          d = u?.status === `success` && !u.isPartial ? u.reviewStatus : null;
        return l?.status === `success`
          ? {
              ...o,
              title: l.title ?? o.title,
              status: y(l),
              ciStatus: l.ciStatus,
              reviewStatus: d,
            }
          : { ...o, reviewStatus: d };
      })));
  }))();
}
Y();
export { G as RegisteredPullRequestThumbnail };
//# sourceMappingURL=registered-b421cc697db1.js.map
