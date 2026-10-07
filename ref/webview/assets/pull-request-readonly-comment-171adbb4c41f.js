import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Am as n,
  BC as r,
  Dit as i,
  Eit as a,
  Hcn as o,
  LE as s,
  ME as c,
  MS as l,
  NS as u,
  Nin as d,
  Oin as f,
  Ott as p,
  PE as m,
  QT as h,
  RC as g,
  RE as _,
  Rin as v,
  Rtn as y,
  Tlt as b,
  Tx as x,
  Ucn as S,
  VC as C,
  XT as ee,
  cC as w,
  cfn as T,
  d0 as E,
  eln as D,
  f0 as O,
  jm as k,
  ktt as te,
  l$t as ne,
  m0 as A,
  oC as j,
  pC as M,
  sfn as N,
  wlt as re,
  wx as P,
  zC as F,
  ztn as ie,
} from "./app-shared-122c56612a72.js";
import {
  Ir as I,
  Xln as ae,
  Zln as L,
  eyn as R,
  fX as oe,
  nYt as se,
  tYt as ce,
  tyn as le,
  uX as ue,
  zr as de,
} from "./app-initial-69cd8dbddec5.js";
import { Cp as fe, Sp as pe } from "./app-primary-1a9a7a89414a.js";
import { n as z, t as me } from "./file-diff-e453bdb9267b.js";
import { r as he, t as ge } from "./diff-comment-card-a726a989d0e5.js";
function B(e) {
  let t = (0, V.c)(42),
    { className: n, defaultValue: i, onRemove: a, onSubmit: l } = e,
    u = v(),
    [d, f] = (0, H.useState)(i),
    p;
  t[0] === d ? (p = t[1]) : ((p = d.trim()), (t[0] = d), (t[1] = p));
  let m = p,
    h;
  t[2] === i ? (h = t[3]) : ((h = i.trim()), (t[2] = i), (t[3] = h));
  let g = m !== h,
    _;
  t[4] === u
    ? (_ = t[5])
    : ((_ = u.formatMessage({
        id: `pullRequest.commentGuidance.remove`,
        defaultMessage: `Remove`,
        description: `Accessible label for removing an attached pull request review comment`,
      })),
      (t[4] = u),
      (t[5] = _));
  let y = _,
    b;
  t[6] === u
    ? (b = t[7])
    : ((b = u.formatMessage({
        id: `pullRequest.commentGuidance.save`,
        defaultMessage: `Save guidance`,
        description: `Accessible label for saving optional guidance on an attached pull request comment`,
      })),
      (t[6] = u),
      (t[7] = b));
  let x = b,
    S;
  t[8] === n
    ? (S = t[9])
    : ((S = o(
        `flex w-full items-center gap-2 border-t border-default pt-2`,
        n,
      )),
      (t[8] = n),
      (t[9] = S));
  let C;
  t[10] === i
    ? (C = t[11])
    : ((C = (e) => {
        e.key === `Escape` && (e.preventDefault(), e.stopPropagation(), f(i));
      }),
      (t[10] = i),
      (t[11] = C));
  let w;
  t[12] !== g || t[13] !== l || t[14] !== m
    ? ((w = (e) => {
        (e.preventDefault(), g && l(m));
      }),
      (t[12] = g),
      (t[13] = l),
      (t[14] = m),
      (t[15] = w))
    : (w = t[15]);
  let T;
  t[16] === u
    ? (T = t[17])
    : ((T = u.formatMessage({
        id: `pullRequest.commentGuidance.label`,
        defaultMessage: `Optional guidance`,
        description: `Accessible label for optional guidance added to an attached pull request comment`,
      })),
      (t[16] = u),
      (t[17] = T));
  let E;
  t[18] === u
    ? (E = t[19])
    : ((E = u.formatMessage({
        id: `pullRequest.commentGuidance.placeholder`,
        defaultMessage: `Add optional guidance…`,
        description: `Placeholder for optional guidance added to an attached pull request comment`,
      })),
      (t[18] = u),
      (t[19] = E));
  let D;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (e) => {
        f(e.target.value);
      }),
      (t[20] = D))
    : (D = t[20]);
  let O;
  t[21] !== d || t[22] !== T || t[23] !== E
    ? ((O = (0, U.jsx)(`input`, {
        "aria-label": T,
        autoComplete: `off`,
        className: `min-w-0 flex-1 bg-transparent text-base text-default outline-none placeholder:text-codex-description`,
        placeholder: E,
        value: d,
        onChange: D,
      })),
      (t[21] = d),
      (t[22] = T),
      (t[23] = E),
      (t[24] = O))
    : (O = t[24]);
  let k;
  t[25] !== a || t[26] !== y
    ? ((k =
        a == null
          ? null
          : (0, U.jsx)(ee, {
              cloneCustomTrigger: !0,
              tooltipContent: y,
              children: (0, U.jsx)(c, {
                "aria-label": y,
                color: `ghost`,
                size: `composerSm`,
                type: `button`,
                uniform: !0,
                onClick: a,
                children: (0, U.jsx)(s, { "aria-hidden": !1, asset: te }),
              }),
            })),
      (t[25] = a),
      (t[26] = y),
      (t[27] = k))
    : (k = t[27]);
  let ne = !g,
    A;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, U.jsx)(r, { className: `icon-sm` })), (t[28] = A))
    : (A = t[28]);
  let j;
  t[29] !== x || t[30] !== ne
    ? ((j = (0, U.jsx)(c, {
        "aria-label": x,
        color: `primary`,
        disabled: ne,
        size: `composer`,
        type: `submit`,
        uniform: !0,
        children: A,
      })),
      (t[29] = x),
      (t[30] = ne),
      (t[31] = j))
    : (j = t[31]);
  let M;
  t[32] !== x || t[33] !== j
    ? ((M = (0, U.jsx)(ee, {
        cloneCustomTrigger: !0,
        tooltipContent: x,
        children: j,
      })),
      (t[32] = x),
      (t[33] = j),
      (t[34] = M))
    : (M = t[34]);
  let N;
  return (
    t[35] !== O ||
    t[36] !== k ||
    t[37] !== M ||
    t[38] !== S ||
    t[39] !== C ||
    t[40] !== w
      ? ((N = (0, U.jsxs)(`form`, {
          className: S,
          onKeyDown: C,
          onSubmit: w,
          children: [O, k, M],
        })),
        (t[35] = O),
        (t[36] = k),
        (t[37] = M),
        (t[38] = S),
        (t[39] = C),
        (t[40] = w),
        (t[41] = N))
      : (N = t[41]),
    N
  );
}
var V, H, U;
function _e() {
  return (_e = e(() => {
    ((V = N()), p(), S(), (H = T()), f(), m(), _(), h(), C(), (U = D()));
  }))();
}
function ve(e, t, n = `github.com`) {
  let r = e?.trim();
  return r == null || r.length === 0 || /\s/.test(r)
    ? null
    : `https://${n}/${encodeURIComponent(r)}.png?size=${t}`;
}
function ye() {
  return (ye = e(() => {}))();
}
function be(e) {
  let t = (0, xe.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Se.jsx)(`span`, { className: `shrink-0`, children: n })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var xe, Se;
function W() {
  return (W = e(() => {
    ((xe = N()), (Se = D()));
  }))();
}
function Ce(e) {
  let t = (0, we.c)(29),
    { actions: n, children: r, provider: i, reply: a } = e,
    o = i === void 0 ? `github` : i,
    s = v(),
    [c, l] = (0, Te.useState)(null),
    u,
    d,
    f;
  if (
    t[0] !== c ||
    t[1] !== s ||
    t[2] !== o ||
    t[3] !== a.authorAvatarUrl ||
    t[4] !== a.authorLogin
  ) {
    u =
      a.authorLogin ??
      s.formatMessage({
        id: `pullRequestsPage.detail.commentUnknownAuthor`,
        defaultMessage: `Unknown author`,
        description: `Fallback author label for PR timeline comments on the detail page`,
      });
    let e;
    t[8] !== o || t[9] !== a.authorAvatarUrl || t[10] !== a.authorLogin
      ? ((e =
          a.authorAvatarUrl ?? (o === `github` ? ve(a.authorLogin, 48) : null)),
        (t[8] = o),
        (t[9] = a.authorAvatarUrl),
        (t[10] = a.authorLogin),
        (t[11] = e))
      : (e = t[11]);
    let n = e,
      r = n != null && n !== c;
    ((d = `flex min-w-0 items-center gap-2.5 px-3 pt-1.5`),
      (f = r
        ? (0, G.jsx)(be, {
            children: (0, G.jsx)(`img`, {
              alt: s.formatMessage(
                {
                  id: `pullRequestsPage.detail.commentAuthorAvatarAlt`,
                  defaultMessage: `{author} avatar`,
                  description: `Alt text for a pull request comment author's avatar on the detail page`,
                },
                { author: u },
              ),
              className: `size-6 rounded-full bg-white object-cover`,
              src: n,
              onError: () => {
                l(n);
              },
            }),
          })
        : (0, G.jsx)(be, {
            children: (0, G.jsx)(`span`, {
              className: `flex size-6 items-center justify-center rounded-full bg-surface text-xs font-semibold text-default`,
              children: u.slice(0, 1).toUpperCase(),
            }),
          })),
      (t[0] = c),
      (t[1] = s),
      (t[2] = o),
      (t[3] = a.authorAvatarUrl),
      (t[4] = a.authorLogin),
      (t[5] = u),
      (t[6] = d),
      (t[7] = f));
  } else ((u = t[5]), (d = t[6]), (f = t[7]));
  let p;
  t[12] === u
    ? (p = t[13])
    : ((p = (0, G.jsx)(`span`, {
        className: `min-w-0 truncate text-base leading-5 font-medium text-default`,
        children: u,
      })),
      (t[12] = u),
      (t[13] = p));
  let m;
  t[14] === a.createdAt
    ? (m = t[15])
    : ((m =
        a.createdAt == null
          ? null
          : (0, G.jsx)(`span`, {
              className: `shrink-0 text-sm text-tertiary`,
              children: (0, G.jsx)(ue, { dateString: a.createdAt }),
            })),
      (t[14] = a.createdAt),
      (t[15] = m));
  let h;
  t[16] === n
    ? (h = t[17])
    : ((h =
        n == null
          ? null
          : (0, G.jsx)(`div`, { className: `ms-auto`, children: n })),
      (t[16] = n),
      (t[17] = h));
  let g;
  t[18] !== d || t[19] !== f || t[20] !== p || t[21] !== m || t[22] !== h
    ? ((g = (0, G.jsxs)(`div`, { className: d, children: [f, p, m, h] })),
      (t[18] = d),
      (t[19] = f),
      (t[20] = p),
      (t[21] = m),
      (t[22] = h),
      (t[23] = g))
    : (g = t[23]);
  let _ = r ?? a.text,
    y;
  t[24] === _
    ? (y = t[25])
    : ((y = (0, G.jsx)(`div`, {
        className: `ps-11.5 pe-3 pb-1.5 text-size-chat break-words text-default`,
        children: _,
      })),
      (t[24] = _),
      (t[25] = y));
  let b;
  return (
    t[26] !== g || t[27] !== y
      ? ((b = (0, G.jsxs)(`div`, { children: [g, y] })),
        (t[26] = g),
        (t[27] = y),
        (t[28] = b))
      : (b = t[28]),
    b
  );
}
var we, Te, G;
function K() {
  return (K = e(() => {
    ((we = N()), (Te = T()), f(), oe(), W(), (G = D()));
  }))();
}
function q(e) {
  let t = (0, Fe.c)(3),
    { children: n } = e,
    [r] = (0, Y.useState)(Ee),
    i;
  return (
    t[0] !== n || t[1] !== r
      ? ((i = (0, X.jsx)(Le, { value: r, children: n })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function Ee() {
  return new Set();
}
function De(e) {
  let t = (0, Fe.c)(80),
    {
      authorLogin: n,
      authorAvatarUrl: r,
      avatarSize: i,
      body: a,
      bodyPreview: s,
      comment: l,
      className: u,
      createdAt: f,
      defaultCollapsed: p,
      diffHunk: m,
      diffHunkPosition: h,
      fileName: _,
      headerAccessory: y,
      metadataAccessory: b,
      onDelete: x,
      onDeleteReply: S,
      onEdit: C,
      onEditReply: w,
      onOpenFile: T,
      onOpenInReview: D,
      onQuoteReply: k,
      position: te,
      preventCollapse: ne,
      provider: A,
      replies: j,
      renderBody: M,
      showDiffLocation: N,
      surfaceVariant: re,
      url: P,
    } = e,
    F = i === void 0 ? `default` : i,
    ie = s !== void 0 && s,
    I = p !== void 0 && p,
    L = ne !== void 0 && ne,
    R = A === void 0 ? `github` : A,
    oe = j === void 0 ? [] : j,
    ce = N !== void 0 && N,
    pe = re === void 0 ? `default` : re,
    z = v(),
    he = (0, Y.useId)(),
    B = (0, Y.useContext)(Le),
    [V, H] = (0, Y.useState)(I),
    [U, _e] = (0, Y.useState)(I),
    [ye, xe] = (0, Y.useState)(null);
  I !== U && (_e(I), H(I && !L));
  let Se;
  t[0] !== B || t[1] !== L || t[2] !== H
    ? ((Se = () => {
        if (B == null) return;
        let e = (e) => {
          (e && L) || H(e);
        };
        return (
          B.add(e),
          () => {
            B.delete(e);
          }
        );
      }),
      (t[0] = B),
      (t[1] = L),
      (t[2] = H),
      (t[3] = Se))
    : (Se = t[3]);
  let W;
  (t[4] !== B || t[5] !== L
    ? ((W = [B, L]), (t[4] = B), (t[5] = L), (t[6] = W))
    : (W = t[6]),
    (0, Y.useEffect)(Se, W));
  let { authorLogin: we, text: Te } =
      l == null ? { authorLogin: null, text: a ?? `` } : E(l),
    G = n ?? l?.authorLogin ?? we,
    K = a ?? Te,
    q =
      G ??
      z.formatMessage({
        id: `pullRequestsPage.detail.commentUnknownAuthor`,
        defaultMessage: `Unknown author`,
        description: `Fallback author label for PR timeline comments on the detail page`,
      }),
    Ee =
      r ??
      l?.authorAvatarUrl ??
      (R === `github` && G != null ? ve(G, 48) : null),
    De = Ee != null && Ee !== ye,
    je;
  t[7] !== z || t[8] !== R
    ? ((je =
        R === `gitlab`
          ? z.formatMessage({
              id: `gitlabMergeRequest.discussions.openComment`,
              defaultMessage: `Open comment on GitLab`,
              description: `Accessible label for opening a merge request comment on GitLab`,
            })
          : z.formatMessage({
              id: `pullRequestsPage.detail.openCommentOnGitHub`,
              defaultMessage: `Open comment on GitHub`,
              description: `Accessible label for a link that opens a pull request comment on GitHub`,
            })),
      (t[7] = z),
      (t[8] = R),
      (t[9] = je))
    : (je = t[9]);
  let J = je,
    Me = z.formatMessage(
      {
        id: `pullRequestsPage.detail.commentAuthorAvatarAlt`,
        defaultMessage: `{author} avatar`,
        description: `Alt text for a pull request comment author's avatar on the detail page`,
      },
      { author: q },
    ),
    Z = De
      ? (0, X.jsx)(`img`, {
          alt: Me,
          className: o(
            `rounded-full bg-white object-cover`,
            F === `compact` ? `icon-xs` : `size-6`,
          ),
          src: Ee,
          onError: () => {
            xe(Ee);
          },
        })
      : (0, X.jsx)(`span`, {
          className: o(
            `flex items-center justify-center rounded-full bg-surface text-xs font-semibold text-default`,
            F === `compact` ? `icon-xs` : `size-6`,
          ),
          children: q.slice(0, 1).toUpperCase(),
        });
  if (ie) {
    let e;
    t[10] === l
      ? (e = t[11])
      : ((e = l == null ? null : Ie.default.posix.basename(l.position.path)),
        (t[10] = l),
        (t[11] = e));
    let n = e,
      r = D != null || P != null,
      i;
    t[12] !== f || t[13] !== n || t[14] !== r
      ? ((i =
          n != null || f != null
            ? (0, X.jsxs)(X.Fragment, {
                children: [
                  (0, X.jsx)(`span`, {
                    className: o(
                      `min-w-0 truncate text-tertiary`,
                      r && `group-hover:text-default`,
                    ),
                    children: n,
                  }),
                  f == null
                    ? null
                    : (0, X.jsx)(`span`, {
                        className: o(
                          `shrink-0 text-tertiary`,
                          r && `group-hover:text-default`,
                        ),
                        children: (0, X.jsx)(ue, { dateString: f }),
                      }),
                ],
              })
            : null),
        (t[12] = f),
        (t[13] = n),
        (t[14] = r),
        (t[15] = i))
      : (i = t[15]);
    let a = i,
      s = null;
    if (a != null) {
      if (D != null) {
        let e;
        t[16] === z
          ? (e = t[17])
          : ((e = z.formatMessage({
              id: `pullRequestsPage.detail.openCommentInReview`,
              defaultMessage: `Open comment in review`,
              description: `Accessible label for a button that opens a pull request comment in the app review view`,
            })),
            (t[16] = z),
            (t[17] = e));
        let n;
        (t[18] !== D || t[19] !== a || t[20] !== e
          ? ((n = (0, X.jsx)(`button`, {
              "aria-label": e,
              className: `group flex min-w-0 cursor-interaction items-center justify-between gap-2 text-base`,
              type: `button`,
              onClick: D,
              children: a,
            })),
            (t[18] = D),
            (t[19] = a),
            (t[20] = e),
            (t[21] = n))
          : (n = t[21]),
          (s = n));
      } else if (P == null) {
        let e;
        (t[22] === a
          ? (e = t[23])
          : ((e = (0, X.jsx)(`div`, {
              className: `flex min-w-0 items-center justify-between gap-2 text-base`,
              children: a,
            })),
            (t[22] = a),
            (t[23] = e)),
          (s = e));
      } else {
        let e;
        (t[24] !== J || t[25] !== a || t[26] !== P
          ? ((e = (0, X.jsx)(`a`, {
              "aria-label": J,
              className: `group flex min-w-0 cursor-interaction items-center justify-between gap-2 text-base`,
              href: P,
              rel: `noreferrer`,
              target: `_blank`,
              children: a,
            })),
            (t[24] = J),
            (t[25] = a),
            (t[26] = P),
            (t[27] = e))
          : (e = t[27]),
          (s = e));
      }
    }
    let c = F === `compact` ? `gap-3.5` : `gap-2`,
      d;
    t[28] !== u || t[29] !== c
      ? ((d = o(`flex min-w-0 py-1`, c, u)),
        (t[28] = u),
        (t[29] = c),
        (t[30] = d))
      : (d = t[30]);
    let p = F === `compact` && `mt-1`,
      m;
    t[31] === p
      ? (m = t[32])
      : ((m = o(`shrink-0`, p)), (t[31] = p), (t[32] = m));
    let h;
    t[33] !== Z || t[34] !== m
      ? ((h = (0, X.jsx)(`span`, { className: m, children: Z })),
        (t[33] = Z),
        (t[34] = m),
        (t[35] = h))
      : (h = t[35]);
    let g;
    return (
      t[36] !== F || t[37] !== b || t[38] !== s
        ? ((g =
            s != null || b != null
              ? (0, X.jsxs)(`div`, {
                  className: `flex min-w-0 items-center justify-between gap-2`,
                  children: [
                    s,
                    b == null
                      ? null
                      : (0, X.jsx)(`span`, {
                          className: o(
                            `inline-flex shrink-0`,
                            F === `compact` && `-me-0.5`,
                          ),
                          children: b,
                        }),
                  ],
                })
              : null),
          (t[36] = F),
          (t[37] = b),
          (t[38] = s),
          (t[39] = g))
        : (g = t[39]),
      (0, X.jsxs)(`div`, {
        className: d,
        children: [
          h,
          (0, X.jsxs)(`div`, {
            className: `flex min-w-0 flex-1 flex-col gap-0.5`,
            children: [(0, X.jsx)(Ne, { body: K }), g],
          }),
        ],
      })
    );
  }
  let Q = [
      ...(l == null || a != null || oe.length > 0 ? [] : O(l).slice(1)).map(ke),
      ...oe.map(Oe),
    ],
    $ = te ?? l?.position,
    Re = h ?? $,
    ze;
  t[40] !== $ || t[41] !== ce
    ? ((ze = ce && $ != null ? Pe($) : null),
      (t[40] = $),
      (t[41] = ce),
      (t[42] = ze))
    : (ze = t[42]);
  let Be = ze,
    Ve;
  t[43] !== m || t[44] !== $
    ? ((Ve =
        m == null || $ == null
          ? null
          : (se(
              `diff --git a/${$.path} b/${$.path}\n--- a/${$.path}\n+++ b/${$.path}\n${m}\n`,
              { maxFiles: 1 },
            )[0]?.metadata ?? null)),
      (t[43] = m),
      (t[44] = $),
      (t[45] = Ve))
    : (Ve = t[45]);
  let He = Ve,
    Ue = G != null || f != null,
    We;
  t[46] === Z
    ? (We = t[47])
    : ((We = (0, X.jsx)(be, { children: Z })), (t[46] = Z), (t[47] = We));
  let Ge = We,
    Ke;
  t[48] !== _ || t[49] !== z || t[50] !== V || t[51] !== T || t[52] !== H
    ? ((Ke =
        _ == null
          ? null
          : T == null && !V
            ? (0, X.jsx)(`span`, {
                className: `min-w-0 truncate text-sm leading-5`,
                children: _,
              })
            : (0, X.jsx)(`button`, {
                className: o(
                  `min-w-0 cursor-interaction truncate text-sm leading-5 focus-visible:text-default`,
                  !V && `hover:text-default`,
                ),
                "aria-expanded": !V && void 0,
                "aria-label": V
                  ? void 0
                  : z.formatMessage(
                      {
                        id: `pullRequestsPage.detail.openFileInCode`,
                        defaultMessage: `Open {fileName} in Code`,
                        description: `Accessible label for a pull request comment file link that opens the file in the Code tab`,
                      },
                      { fileName: _ },
                    ),
                type: `button`,
                onClick: V ? () => H(!1) : T,
                children: _,
              })),
      (t[48] = _),
      (t[49] = z),
      (t[50] = V),
      (t[51] = T),
      (t[52] = H),
      (t[53] = Ke))
    : (Ke = t[53]);
  let qe = Ke,
    Je = null;
  V ||
    (Je = (0, X.jsxs)(`div`, {
      className: `min-w-0`,
      children: [
        (0, X.jsx)(`div`, {
          className: `px-3 pt-1 pb-2`,
          children: (0, X.jsx)(Ne, {
            body: K,
            truncate: !L,
            children:
              M == null
                ? (0, X.jsx)(de, {
                    textStyle: { kind: `small` },
                    allowBasicHtml: !0,
                    className: `[&_details]:mt-3 [&_details]:rounded-[14px] [&_details]:border [&_details]:border-border/16 [&_details]:bg-surface-secondary/40 [&_details]:px-3.5 [&_details]:py-3 [&_summary]:cursor-interaction [&_summary]:font-medium [&_summary]:text-default`,
                    cwd: null,
                    children: fe(K),
                  })
                : M(K, !1),
          }),
        }),
        Q.length > 0 &&
          (0, X.jsx)(`div`, {
            className: `flex flex-col`,
            children: Q.map((e, t) => {
              let { replyData: n } = e;
              return (0, X.jsx)(
                Ce,
                {
                  provider: R,
                  actions:
                    n?.nodeId == null
                      ? null
                      : (0, X.jsx)(Ae, {
                          onDelete:
                            n.viewerCanDelete === !0 && S != null
                              ? () => S(n)
                              : void 0,
                          onEdit:
                            n.viewerCanUpdate === !0 && w != null
                              ? () => w(n)
                              : void 0,
                        }),
                  reply: e,
                  children:
                    M == null
                      ? (0, X.jsx)(de, {
                          allowBasicHtml: !0,
                          cwd: null,
                          children: fe(e.text),
                        })
                      : M(e.text, !0, n),
                },
                n?.nodeId ?? n?.id ?? t,
              );
            }),
          }),
      ],
    }));
  let Ye = V
      ? z.formatMessage(
          {
            id: `pullRequestsPage.detail.expandCommentByAuthor`,
            defaultMessage: `Expand comment by {author}`,
            description: `Accessible label for the button that expands a collapsed pull request comment and identifies its author`,
          },
          { author: q },
        )
      : z.formatMessage(
          {
            id: `pullRequestsPage.detail.collapseCommentByAuthor`,
            defaultMessage: `Collapse comment by {author}`,
            description: `Accessible label for the button that collapses an expanded pull request comment and identifies its author`,
          },
          { author: q },
        ),
    Xe;
  t[54] !== z || t[55] !== J || t[56] !== R || t[57] !== P
    ? ((Xe =
        P == null
          ? null
          : (0, X.jsx)(ee, {
              delayDuration: 250,
              tooltipContent:
                R === `gitlab`
                  ? J
                  : z.formatMessage({
                      id: `pullRequestsPage.detail.viewCommentOnGitHub`,
                      defaultMessage: `View comment on GitHub`,
                      description: `Tooltip for the external link that opens a pull request comment on GitHub`,
                    }),
              children: (0, X.jsx)(`a`, {
                "aria-label": J,
                className: `inline-flex shrink-0 text-codex-description opacity-0 transition-colors group-focus-within/comment:opacity-100 group-hover/comment:opacity-100 hover:text-default`,
                href: P,
                rel: `noreferrer`,
                target: `_blank`,
                onClick: (e) => {
                  (e.stopPropagation(),
                    le({ event: e, href: P, initiator: `pull_request_link` }));
                },
                children: (0, X.jsx)(ae, { href: P, className: `icon-xs` }),
              }),
            })),
      (t[54] = z),
      (t[55] = J),
      (t[56] = R),
      (t[57] = P),
      (t[58] = Xe))
    : (Xe = t[58]);
  let Ze = Xe,
    Qe;
  t[59] !== B || t[60] !== V || t[61] !== L || t[62] !== H
    ? ((Qe = (e) => {
        (e.preventDefault(), e.stopPropagation());
        let t = !V;
        if (!(t && L)) {
          if (e.altKey && B != null) {
            for (let e of B) e(t);
            return;
          }
          H(t);
        }
      }),
      (t[59] = B),
      (t[60] = V),
      (t[61] = L),
      (t[62] = H),
      (t[63] = Qe))
    : (Qe = t[63]);
  let $e = Qe,
    et;
  t[64] === f
    ? (et = t[65])
    : ((et =
        f == null
          ? null
          : (0, X.jsx)(`span`, {
              className: `shrink-0 text-sm text-tertiary`,
              children: (0, X.jsx)(ue, { dateString: f }),
            })),
      (t[64] = f),
      (t[65] = et));
  let tt;
  t[66] !== C || t[67] !== H
    ? ((tt =
        C == null
          ? void 0
          : () => {
              (H(!1), C());
            }),
      (t[66] = C),
      (t[67] = H),
      (t[68] = tt))
    : (tt = t[68]);
  let nt;
  t[69] !== k || t[70] !== H
    ? ((nt =
        k == null
          ? void 0
          : () => {
              (H(!1), k());
            }),
      (t[69] = k),
      (t[70] = H),
      (t[71] = nt))
    : (nt = t[71]);
  let rt;
  t[72] !== x || t[73] !== tt || t[74] !== nt
    ? ((rt = (0, X.jsx)(Ae, { onDelete: x, onEdit: tt, onQuoteReply: nt })),
      (t[72] = x),
      (t[73] = tt),
      (t[74] = nt),
      (t[75] = rt))
    : (rt = t[75]);
  let it;
  t[76] !== Ze || t[77] !== et || t[78] !== rt
    ? ((it = (0, X.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-2`,
        children: [Ze, et, rt],
      })),
      (t[76] = Ze),
      (t[77] = et),
      (t[78] = rt),
      (t[79] = it))
    : (it = t[79]);
  let at = it;
  return Ue
    ? (0, X.jsx)(ge, {
        authorAvatar: Ge,
        authorLabel: (0, X.jsxs)(c, {
          className: `min-w-0 gap-1.5 text-start`,
          "aria-describedby": y != null || Q.length > 0 ? he : void 0,
          "aria-expanded": !V,
          "aria-label": Ye,
          color: `ghostMuted`,
          focusRing: `inset`,
          onClick: $e,
          size: `inline`,
          children: [
            (0, X.jsx)(`span`, { className: `truncate`, children: q }),
            y == null && Q.length === 0
              ? null
              : (0, X.jsxs)(`span`, {
                  id: he,
                  className: `inline-flex shrink-0 items-center gap-1.5 text-sm leading-5 font-normal text-codex-description`,
                  children: [
                    y == null ? null : (0, X.jsx)(`span`, { children: y }),
                    Q.length === 0
                      ? null
                      : (0, X.jsx)(`span`, {
                          className: `ps-1`,
                          children:
                            y == null
                              ? (0, X.jsx)(d, {
                                  id: `pullRequestsPage.detail.commentReplyCount`,
                                  defaultMessage: `{count, plural, one {# reply} other {# replies}}`,
                                  description: `Reply count shown after the author in a pull request comment header`,
                                  values: { count: Q.length },
                                })
                              : (0, X.jsx)(d, {
                                  id: `pullRequestsPage.detail.resolvedCommentReplyCount`,
                                  defaultMessage: `· {count, plural, one {# reply} other {# replies}}`,
                                  description: `Reply count with a dot separator shown after the resolved status in a pull request comment header`,
                                  values: { count: Q.length },
                                }),
                        }),
                  ],
                }),
            (0, X.jsx)(g, {
              "aria-hidden": !0,
              className: o(
                `icon-2xs shrink-0 text-tertiary opacity-0 transition-transform duration-basic group-focus-within/comment:opacity-100 group-hover/comment:opacity-100`,
                !V && `rotate-90`,
              ),
            }),
          ],
        }),
        body: Je,
        className: u,
        footer: V ? null : b,
        headerAccessory: at,
        onHeaderClick: $e,
        headerSuffix:
          qe == null
            ? null
            : (0, X.jsx)(`div`, {
                className: o(
                  He == null || V
                    ? `flex min-w-0 items-center gap-2 ps-11.5 pe-3 text-tertiary`
                    : `mt-2 border-y border-default bg-surface`,
                  (He == null || V) && (V ? `pb-2.5` : `pb-1`),
                ),
                children:
                  He == null || V
                    ? (0, X.jsxs)(X.Fragment, {
                        children: [
                          qe,
                          Be == null || He != null
                            ? null
                            : (0, X.jsx)(`span`, {
                                className: `shrink-0 text-sm leading-5`,
                                children: Be,
                              }),
                        ],
                      })
                    : (0, X.jsxs)(X.Fragment, {
                        children: [
                          (0, X.jsx)(`div`, {
                            className: `flex min-w-0 items-center py-2 ps-11.5 pe-3 text-tertiary`,
                            children: qe,
                          }),
                          (0, X.jsx)(me, {
                            alignCommentGutter: !0,
                            fileDiff: He,
                            diffStyle: `unified`,
                            hunkSeparators: `simple`,
                            selectedLines:
                              Re == null
                                ? void 0
                                : {
                                    start: Re.start_line ?? Re.line,
                                    end: Re.line,
                                    side:
                                      Re.side === `left`
                                        ? `deletions`
                                        : `additions`,
                                  },
                          }),
                        ],
                      }),
              }),
        surfaceVariant: pe,
      })
    : M == null
      ? (0, X.jsx)(de, {
          textStyle: { kind: `small` },
          allowBasicHtml: !0,
          className: `[&_details]:mt-3 [&_details]:rounded-[14px] [&_details]:border [&_details]:border-border/16 [&_details]:bg-surface-secondary/40 [&_details]:px-3.5 [&_details]:py-3 [&_summary]:cursor-interaction [&_summary]:font-medium [&_summary]:text-default`,
          cwd: null,
          children: fe(K),
        })
      : M(K, !1);
}
function Oe(e) {
  return { ...e, replyData: e, text: e.body };
}
function ke(e) {
  return { ...e, replyData: void 0 };
}
function Ae(e) {
  let t = (0, Fe.c)(15),
    { onDelete: r, onEdit: a, onQuoteReply: o } = e,
    s = v();
  if (r == null && a == null && o == null) return null;
  let c;
  t[0] === s
    ? (c = t[1])
    : ((c = s.formatMessage({
        id: `pullRequestDetail.comment.actions`,
        defaultMessage: `Comment actions`,
        description: `Accessible label for opening a pull request comment's action menu`,
      })),
      (t[0] = s),
      (t[1] = c));
  let l;
  t[2] === c
    ? (l = t[3])
    : ((l = (0, X.jsx)(n, { label: c, size: `xs` })), (t[2] = c), (t[3] = l));
  let u;
  t[4] === a
    ? (u = t[5])
    : ((u =
        a == null
          ? null
          : (0, X.jsx)(w.Item, {
              leftIconAsset: i,
              onClick: Me,
              onSelect: a,
              children: (0, X.jsx)(d, {
                id: `pullRequestDetail.comment.edit`,
                defaultMessage: `Edit`,
                description: `Menu item to edit a pull request comment or review`,
              }),
            })),
      (t[4] = a),
      (t[5] = u));
  let f;
  t[6] === o
    ? (f = t[7])
    : ((f =
        o == null
          ? null
          : (0, X.jsx)(w.Item, {
              leftIconAsset: re,
              onClick: J,
              onSelect: o,
              children: (0, X.jsx)(d, {
                id: `pullRequestDetail.comment.quoteReply`,
                defaultMessage: `Quote reply`,
                description: `Menu item to reply to a pull request comment with its text quoted in Markdown`,
              }),
            })),
      (t[6] = o),
      (t[7] = f));
  let p;
  t[8] === r
    ? (p = t[9])
    : ((p =
        r == null
          ? null
          : (0, X.jsx)(w.Item, {
              leftIconAsset: ie,
              tone: `danger`,
              onClick: je,
              onSelect: r,
              children: (0, X.jsx)(d, {
                id: `pullRequestDetail.comment.delete`,
                defaultMessage: `Delete`,
                description: `Menu item to delete a pull request comment`,
              }),
            })),
      (t[8] = r),
      (t[9] = p));
  let m;
  return (
    t[10] !== l || t[11] !== u || t[12] !== f || t[13] !== p
      ? ((m = (0, X.jsxs)(j, {
          align: `end`,
          contentWidth: `xs`,
          triggerButton: l,
          children: [u, f, p],
        })),
        (t[10] = l),
        (t[11] = u),
        (t[12] = f),
        (t[13] = p),
        (t[14] = m))
      : (m = t[14]),
    m
  );
}
function je(e) {
  return e.stopPropagation();
}
function J(e) {
  return e.stopPropagation();
}
function Me(e) {
  return e.stopPropagation();
}
function Ne(e) {
  let t = (0, Fe.c)(19),
    { body: n, children: r, truncate: i } = e,
    a = i === void 0 || i,
    s = r == null ? 3 : 6,
    c;
  t[0] !== n || t[1] !== s
    ? ((c = { text: n, collapsedLineCount: s, fallbackFontSizePx: 13 }),
      (t[0] = n),
      (t[1] = s),
      (t[2] = c))
    : (c = t[2]);
  let {
      setTextContentMeasurementRef: u,
      collapseState: f,
      handleToggleExpansion: p,
    } = x(c),
    m = a && f === `collapsed` && (r == null ? `line-clamp-3` : `line-clamp-6`),
    h;
  t[3] === m ? (h = t[4]) : ((h = o(m)), (t[3] = m), (t[4] = h));
  let g;
  t[5] !== n || t[6] !== r
    ? ((g =
        r ??
        (0, X.jsx)(de, {
          textStyle: { kind: `small` },
          allowBasicHtml: !0,
          components: {
            img() {
              return null;
            },
            p(e) {
              let { children: t } = e;
              return (0, X.jsx)(`span`, {
                className: `block leading-5`,
                children: t,
              });
            },
            strong(e) {
              let { children: t } = e;
              return (0, X.jsx)(X.Fragment, { children: t });
            },
          },
          cwd: null,
          children: fe(n),
        })),
      (t[5] = n),
      (t[6] = r),
      (t[7] = g))
    : (g = t[7]);
  let _;
  t[8] !== u || t[9] !== h || t[10] !== g
    ? ((_ = (0, X.jsx)(`div`, { ref: u, className: h, children: g })),
      (t[8] = u),
      (t[9] = h),
      (t[10] = g),
      (t[11] = _))
    : (_ = t[11]);
  let v;
  t[12] !== f || t[13] !== p || t[14] !== a
    ? ((v =
        !a || f === `uncollapsible`
          ? null
          : (0, X.jsxs)(`button`, {
              type: `button`,
              "aria-expanded": f === `expanded`,
              className: `mt-1.5 inline-flex cursor-interaction items-center gap-1 self-start text-base text-codex-description hover:text-default`,
              onClick: p,
              children: [
                (0, X.jsx)(`span`, {
                  children:
                    f === `expanded`
                      ? (0, X.jsx)(d, {
                          id: `pullRequestsPage.detail.commentShowLess`,
                          defaultMessage: `Show less`,
                          description: `Button label for collapsing a pull request comment preview`,
                        })
                      : (0, X.jsx)(d, {
                          id: `pullRequestsPage.detail.commentShowMore`,
                          defaultMessage: `Show more`,
                          description: `Button label for expanding a truncated pull request comment preview`,
                        }),
                }),
                (0, X.jsx)(l, {
                  className:
                    f === `expanded` ? `icon-2xs rotate-180` : `icon-2xs`,
                }),
              ],
            })),
      (t[12] = f),
      (t[13] = p),
      (t[14] = a),
      (t[15] = v))
    : (v = t[15]);
  let y;
  return (
    t[16] !== _ || t[17] !== v
      ? ((y = (0, X.jsxs)(X.Fragment, { children: [_, v] })),
        (t[16] = _),
        (t[17] = v),
        (t[18] = y))
      : (y = t[18]),
    y
  );
}
function Pe(e) {
  let t = e.line,
    n = e.side === `left` ? `L` : `R`,
    r = e.start_line ?? t,
    i = (e.start_side ?? e.side) === `left` ? `L` : `R`;
  return r === t && i === n
    ? (0, X.jsx)(d, {
        id: `pullRequestsPage.detail.line`,
        defaultMessage: `Line {side}{line}`,
        description: `Single-line location label shown beside a pull request comment file name`,
        values: { line: t, side: n },
      })
    : (0, X.jsx)(d, {
        id: `pullRequestsPage.detail.lines`,
        defaultMessage: `{startSide}{startLine}–{endSide}{endLine}`,
        description: `Line-range location label shown beside a pull request comment file name`,
        values: { endLine: t, endSide: n, startLine: r, startSide: i },
      });
}
var Fe, Ie, Y, X, Le;
function Z() {
  return (Z = e(() => {
    ((Fe = N()),
      b(),
      a(),
      y(),
      S(),
      (Ie = t(ne(), 1)),
      (Y = T()),
      f(),
      m(),
      M(),
      R(),
      L(),
      oe(),
      k(),
      h(),
      P(),
      he(),
      A(),
      z(),
      ce(),
      F(),
      u(),
      I(),
      pe(),
      W(),
      K(),
      (X = D()),
      (Le = (0, Y.createContext)(null)));
  }))();
}
export {
  W as a,
  B as c,
  be as i,
  _e as l,
  De as n,
  ve as o,
  Z as r,
  ye as s,
  q as t,
};
//# sourceMappingURL=pull-request-readonly-comment-171adbb4c41f.js.map
