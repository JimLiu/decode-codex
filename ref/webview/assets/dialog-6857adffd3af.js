import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Jt as t,
  $S as n,
  Bvt as r,
  FE as i,
  GJt as a,
  GS as o,
  Gjt as s,
  Gvt as c,
  IE as l,
  KJt as u,
  ME as ee,
  N5t as d,
  Nin as f,
  Oin as p,
  PE as m,
  QJt as te,
  Rin as ne,
  Sin as h,
  UPt as g,
  US as _,
  WS as v,
  Wjt as y,
  YPt as re,
  YS as b,
  ZJt as x,
  ZS as S,
  _Yt as ie,
  cfn as C,
  dYt as w,
  eC as T,
  eYt as ae,
  eln as E,
  f7t as D,
  gYt as O,
  ikt as k,
  m7t as oe,
  mkt as A,
  ntt as se,
  sfn as j,
  tC as M,
  uYt as N,
  vYt as P,
  vtt as ce,
  y7t as F,
} from "./app-shared-122c56612a72.js";
import {
  Uln as I,
  Vln as L,
  Xin as R,
  ran as z,
} from "./app-initial-69cd8dbddec5.js";
function B(e) {
  let t = (0, W.c)(9),
    { accountId: n, onClose: r } = e,
    i = F(k) === n,
    a;
  t[0] === i
    ? (a = t[1])
    : ((a = (e) => {
        (e.preventDefault(),
          i && document.activeElement === document.body && R());
      }),
      (t[0] = i),
      (t[1] = a));
  let o;
  t[2] === r
    ? (o = t[3])
    : ((o = (e) => {
        e || r();
      }),
      (t[2] = r),
      (t[3] = o));
  let s;
  return (
    t[4] !== n || t[5] !== i || t[6] !== a || t[7] !== o
      ? ((s = (0, G.jsx)(V, {
          accountId: n,
          open: i,
          onCloseAutoFocus: a,
          onOpenChange: o,
        })),
        (t[4] = n),
        (t[5] = i),
        (t[6] = a),
        (t[7] = o),
        (t[8] = s))
      : (s = t[8]),
    s
  );
}
function V(e) {
  let t = (0, W.c)(92),
    {
      accountId: r,
      open: i,
      onCloseAutoFocus: s,
      onOpenChange: c,
      triggerContent: l,
    } = e,
    u = oe(a),
    d = ne(),
    p = ie(),
    [m, h] = (0, ge.useState)(!1),
    g = (0, ge.useRef)(null),
    b;
  t[0] === r
    ? (b = t[1])
    : ((b = [`chatgpt-shared-links`, r]), (t[0] = r), (t[1] = b));
  let x = b,
    C;
  t[2] === x
    ? (C = t[3])
    : ((C = [...x, `conversations`]), (t[2] = x), (t[3] = C));
  let ae;
  t[4] !== i || t[5] !== C
    ? ((ae = { enabled: i, queryKey: C, queryFn: fe, staleTime: y.ONE_MINUTE }),
      (t[4] = i),
      (t[5] = C),
      (t[6] = ae))
    : (ae = t[6]);
  let E = w(ae),
    D;
  t[7] === x ? (D = t[8]) : ((D = [...x, `textdocs`]), (t[7] = x), (t[8] = D));
  let O;
  t[9] !== i || t[10] !== D
    ? ((O = { enabled: i, queryKey: D, queryFn: de, staleTime: y.ONE_MINUTE }),
      (t[9] = i),
      (t[10] = D),
      (t[11] = O))
    : (O = t[11]);
  let k = w(O),
    A;
  t[12] === x ? (A = t[13]) : ((A = [...x, `posts`]), (t[12] = x), (t[13] = A));
  let se;
  t[14] !== i || t[15] !== A
    ? ((se = { enabled: i, queryKey: A, queryFn: ue, staleTime: y.ONE_MINUTE }),
      (t[14] = i),
      (t[15] = A),
      (t[16] = se))
    : (se = t[16]);
  let j = w(se),
    M;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = () => {
        h(!1);
      }),
      (t[17] = M))
    : (M = t[17]);
  let N;
  t[18] !== d || t[19] !== u
    ? ((N = () => {
        u.get(re).danger(
          d.formatMessage({
            id: `settings.chatGpt.sharedLinks.deleteAllError`,
            defaultMessage: `Could not delete shared links`,
            description: `Error toast shown when a user cannot revoke all shared ChatGPT links from the Shared links management dialog`,
          }),
          { errorAnalytics: { toastId: `delete_all_shared_links_failed` } },
        );
      }),
      (t[18] = d),
      (t[19] = u),
      (t[20] = N))
    : (N = t[20]);
  let P;
  t[21] !== p || t[22] !== x
    ? ((P = () => p.invalidateQueries({ queryKey: x })),
      (t[21] = p),
      (t[22] = x),
      (t[23] = P))
    : (P = t[23]);
  let ce;
  t[24] !== P || t[25] !== N
    ? ((ce = { mutationFn: he, onSuccess: M, onError: N, onSettled: P }),
      (t[24] = P),
      (t[25] = N),
      (t[26] = ce))
    : (ce = t[26]);
  let F = te(ce),
    I,
    L,
    R,
    z;
  if (t[27] !== r || t[28] !== E || t[29] !== j || t[30] !== k) {
    if (
      ((z = me({
        conversations: E.data?.items ?? [],
        posts: j.data?.items ?? [],
        textdocs: k.data?.shared_textdocs ?? [],
      })),
      (R = E.isLoading || k.isLoading || j.isLoading),
      (L = E.isError || k.isError || j.isError),
      R)
    ) {
      let e;
      (t[35] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, G.jsx)(`p`, {
            className: `py-8 text-center text-sm text-secondary`,
            role: `status`,
            children: (0, G.jsx)(f, {
              id: `settings.chatGpt.sharedLinks.loading`,
              defaultMessage: `Loading shared links…`,
              description: `Loading status in the ChatGPT Shared links management dialog`,
            }),
          })),
          (t[35] = e))
        : (e = t[35]),
        (I = e));
    } else if (L) {
      let e;
      t[36] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, G.jsx)(`p`, {
            className: `text-sm text-secondary`,
            role: `alert`,
            children: (0, G.jsx)(f, {
              id: `settings.chatGpt.sharedLinks.loadError`,
              defaultMessage: `Could not load shared links`,
              description: `Error message shown when ChatGPT shared links cannot be loaded`,
            }),
          })),
          (t[36] = e))
        : (e = t[36]);
      let n;
      t[37] !== E || t[38] !== j || t[39] !== k
        ? ((n = () => {
            Promise.all([E.refetch(), k.refetch(), j.refetch()]);
          }),
          (t[37] = E),
          (t[38] = j),
          (t[39] = k),
          (t[40] = n))
        : (n = t[40]);
      let r;
      t[41] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((r = (0, G.jsx)(f, {
            id: `common.retry`,
            defaultMessage: `Retry`,
            description: `Button to retry an operation after an error`,
          })),
          (t[41] = r))
        : (r = t[41]);
      let i;
      (t[42] === n
        ? (i = t[43])
        : ((i = (0, G.jsxs)(`div`, {
            className: `flex flex-col items-center gap-3 py-8 text-center`,
            children: [
              e,
              (0, G.jsx)(ee, { color: `secondary`, onClick: n, children: r }),
            ],
          })),
          (t[42] = n),
          (t[43] = i)),
        (I = i));
    } else if (z.length === 0) {
      let e;
      (t[44] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, G.jsx)(`p`, {
            className: `py-8 text-center text-sm text-secondary`,
            children: (0, G.jsx)(f, {
              id: `settings.chatGpt.sharedLinks.empty`,
              defaultMessage: `You have no shared links`,
              description: `Empty state in the ChatGPT Shared links management dialog`,
            }),
          })),
          (t[44] = e))
        : (e = t[44]),
        (I = e));
    } else {
      let e;
      t[45] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, G.jsx)(`th`, {
            className: `px-3 py-2 text-start font-medium`,
            scope: `col`,
            children: (0, G.jsx)(f, {
              id: `settings.chatGpt.sharedLinks.name`,
              defaultMessage: `Name`,
              description: `Name column heading in the ChatGPT Shared links management table`,
            }),
          })),
          (t[45] = e))
        : (e = t[45]);
      let n;
      t[46] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, G.jsx)(`th`, {
            className: `px-3 py-2 text-start font-medium`,
            scope: `col`,
            children: (0, G.jsx)(f, {
              id: `settings.chatGpt.sharedLinks.type`,
              defaultMessage: `Type`,
              description: `Content type column heading in the ChatGPT Shared links management table`,
            }),
          })),
          (t[46] = n))
        : (n = t[46]);
      let i;
      t[47] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((i = (0, G.jsx)(`th`, {
            className: `px-3 py-2 text-start font-medium`,
            scope: `col`,
            children: (0, G.jsx)(f, {
              id: `settings.chatGpt.sharedLinks.dateShared`,
              defaultMessage: `Date shared`,
              description: `Date column heading in the ChatGPT Shared links management table`,
            }),
          })),
          (t[47] = i))
        : (i = t[47]);
      let a;
      t[48] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((a = (0, G.jsx)(`thead`, {
            className: `sticky top-0 border-b border-default bg-surface text-codex-description select-none`,
            children: (0, G.jsxs)(`tr`, {
              children: [
                e,
                n,
                i,
                (0, G.jsx)(`th`, {
                  className: `w-px px-3 py-2`,
                  scope: `col`,
                  children: (0, G.jsx)(`span`, {
                    className: `sr-only`,
                    children: (0, G.jsx)(f, {
                      id: `settings.chatGpt.sharedLinks.actions`,
                      defaultMessage: `Actions`,
                      description: `Accessible heading for actions in the ChatGPT Shared links management table`,
                    }),
                  }),
                }),
              ],
            }),
          })),
          (t[48] = a))
        : (a = t[48]);
      let o;
      t[49] === r
        ? (o = t[50])
        : ((o = (e) =>
            (0, G.jsx)(
              pe,
              { accountId: r, sharedLink: e },
              `${r}:${e.kind}:${e.id}`,
            )),
          (t[49] = r),
          (t[50] = o));
      let s = (0, G.jsx)(`tbody`, { children: z.map(o) }),
        c;
      (t[51] === s
        ? (c = t[52])
        : ((c = (0, G.jsx)(`div`, {
            className: `min-h-0 overflow-auto rounded-xl border border-default`,
            children: (0, G.jsxs)(`table`, {
              className: `w-full border-collapse text-start text-sm`,
              children: [a, s],
            }),
          })),
          (t[51] = s),
          (t[52] = c)),
        (I = c));
    }
    ((t[27] = r),
      (t[28] = E),
      (t[29] = j),
      (t[30] = k),
      (t[31] = I),
      (t[32] = L),
      (t[33] = R),
      (t[34] = z));
  } else ((I = t[31]), (L = t[32]), (R = t[33]), (z = t[34]));
  let B;
  t[53] === s
    ? (B = t[54])
    : ((B = { onCloseAutoFocus: s }), (t[53] = s), (t[54] = B));
  let V;
  t[55] === c
    ? (V = t[56])
    : ((V = (e) => {
        (e || h(!1), c(e));
      }),
      (t[55] = c),
      (t[56] = V));
  let H;
  t[57] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, G.jsx)(T, {
        children: (0, G.jsx)(f, {
          id: `settings.chatGpt.sharedLinks.title`,
          defaultMessage: `Shared links`,
          description: `Title of the ChatGPT Shared links management dialog`,
        }),
      })),
      (t[57] = H))
    : (H = t[57]);
  let U;
  t[58] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, G.jsx)(o, {
        className: `px-5 pt-5`,
        title: H,
        subtitle: (0, G.jsx)(n, {
          children: (0, G.jsx)(f, {
            id: `settings.chatGpt.sharedLinks.description`,
            defaultMessage: `Anyone with a shared link can view the shared image, message, chat, or scheduled task. Deleting a shared link stops others from viewing that shared content. It does not delete your original content. <link>Learn more</link>`,
            description: `Explanation in the ChatGPT Shared links management dialog. It tells users that link recipients can view shared content, removing a link revokes access, and original content remains. The link tag opens a help article.`,
            values: { link: le },
          }),
        }),
      })),
      (t[58] = U))
    : (U = t[58]);
  let K;
  t[59] === I
    ? (K = t[60])
    : ((K = (0, G.jsx)(`div`, {
        className: `flex min-h-0 flex-1 flex-col px-5`,
        children: I,
      })),
      (t[59] = I),
      (t[60] = K));
  let q;
  t[61] !== L || t[62] !== R || t[63] !== z
    ? ((q =
        !R && !L && z.length > 0
          ? (0, G.jsx)(v, {
              className: `px-5 pb-5`,
              expandSingleButton: !1,
              children: (0, G.jsx)(ee, {
                ref: g,
                color: `danger`,
                onClick: () => h(!0),
                children: (0, G.jsx)(f, {
                  id: `settings.chatGpt.sharedLinks.deleteAll`,
                  defaultMessage: `Delete all shared links`,
                  description: `Destructive button in the ChatGPT Shared links management dialog that starts confirmation to revoke every shared link`,
                }),
              }),
            })
          : null),
      (t[61] = L),
      (t[62] = R),
      (t[63] = z),
      (t[64] = q))
    : (q = t[64]);
  let J;
  t[65] !== K || t[66] !== q
    ? ((J = (0, G.jsxs)(_, {
        className: `gap-4`,
        size: `full`,
        variant: `chatgpt`,
        children: [U, K, q],
      })),
      (t[65] = K),
      (t[66] = q),
      (t[67] = J))
    : (J = t[67]);
  let Y;
  t[68] !== i || t[69] !== B || t[70] !== V || t[71] !== J || t[72] !== l
    ? ((Y = (0, G.jsx)(S, {
        open: i,
        triggerContent: l,
        contentProps: B,
        onOpenChange: V,
        size: `xwideTall`,
        variant: `chatgpt`,
        children: J,
      })),
      (t[68] = i),
      (t[69] = B),
      (t[70] = V),
      (t[71] = J),
      (t[72] = l),
      (t[73] = Y))
    : (Y = t[73]);
  let _e;
  t[74] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_e = {
        onCloseAutoFocus: (e) => {
          (e.preventDefault(),
            document.activeElement === document.body && g.current?.focus());
        },
      }),
      (t[74] = _e))
    : (_e = t[74]);
  let X;
  t[75] === F
    ? (X = t[76])
    : ((X = (e) => {
        (e.preventDefault(), F.mutate());
      }),
      (t[75] = F),
      (t[76] = X));
  let ve;
  t[77] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ve = (0, G.jsx)(o, {
        title: (0, G.jsx)(T, {
          children: (0, G.jsx)(f, {
            id: `settings.chatGpt.sharedLinks.deleteAllConfirmTitle`,
            defaultMessage: `Delete all shared links?`,
            description: `Title of the confirmation dialog before revoking every shared ChatGPT link`,
          }),
        }),
      })),
      (t[77] = ve))
    : (ve = t[77]);
  let ye;
  t[78] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ye = (0, G.jsx)(n, {
        asChild: !0,
        children: (0, G.jsx)(`p`, {
          className: `text-sm text-secondary`,
          children: (0, G.jsx)(f, {
            id: `settings.chatGpt.sharedLinks.deleteAllConfirmDescription`,
            defaultMessage: `People with these links will no longer be able to view the shared content. Your original content will not be deleted.`,
            description: `Warning in the confirmation dialog before revoking every shared ChatGPT link; it clarifies that original content remains`,
          }),
        }),
      })),
      (t[78] = ye))
    : (ye = t[78]);
  let be;
  t[79] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((be = (0, G.jsx)(ee, {
        color: `secondary`,
        type: `button`,
        onClick: () => h(!1),
        children: (0, G.jsx)(f, {
          id: `common.cancel`,
          defaultMessage: `Cancel`,
          description: `Cancel button`,
        }),
      })),
      (t[79] = be))
    : (be = t[79]);
  let xe;
  t[80] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((xe = (0, G.jsx)(f, {
        id: `settings.chatGpt.sharedLinks.deleteAllConfirm`,
        defaultMessage: `Delete all`,
        description: `Button confirming revocation of every shared ChatGPT link`,
      })),
      (t[80] = xe))
    : (xe = t[80]);
  let Z;
  t[81] === F.isPending
    ? (Z = t[82])
    : ((Z = (0, G.jsxs)(v, {
        children: [
          be,
          (0, G.jsx)(ee, {
            color: `dangerSolid`,
            loading: F.isPending,
            type: `submit`,
            children: xe,
          }),
        ],
      })),
      (t[81] = F.isPending),
      (t[82] = Z));
  let Q;
  t[83] !== X || t[84] !== Z
    ? ((Q = (0, G.jsxs)(_, { as: `form`, onSubmit: X, children: [ve, ye, Z] })),
      (t[83] = X),
      (t[84] = Z),
      (t[85] = Q))
    : (Q = t[85]);
  let $;
  t[86] !== m || t[87] !== Q
    ? (($ = (0, G.jsx)(S, {
        open: m,
        onOpenChange: h,
        contentProps: _e,
        children: Q,
      })),
      (t[86] = m),
      (t[87] = Q),
      (t[88] = $))
    : ($ = t[88]);
  let Se;
  return (
    t[89] !== Y || t[90] !== $
      ? ((Se = (0, G.jsxs)(G.Fragment, { children: [Y, $] })),
        (t[89] = Y),
        (t[90] = $),
        (t[91] = Se))
      : (Se = t[91]),
    Se
  );
}
function le(e) {
  return (0, G.jsx)(
    L,
    {
      appearance: `secondary`,
      href: q,
      initiator: `open_in_browser_bridge`,
      isBrowserEnabled: !1,
      openTarget: `external-browser`,
      children: e,
    },
    `learn-more`,
  );
}
function ue() {
  return r.safeGet(`/share/posts/mine`, {
    parameters: { query: { limit: 1e4 } },
  });
}
function de() {
  return r.safeGet(`/shared_textdocs`);
}
function fe() {
  return r.safeGet(`/shared_conversations`, {
    parameters: { query: { order: `created` } },
  });
}
function pe(e) {
  let t = (0, W.c)(49),
    { accountId: n, sharedLink: o } = e,
    s = oe(a),
    c = ne(),
    l = ie(),
    u;
  t[0] !== n || t[1] !== o.id || t[2] !== o.kind
    ? ((u = [`chatgpt-shared-links`, n, `delete`, o.kind, o.id]),
      (t[0] = n),
      (t[1] = o.id),
      (t[2] = o.kind),
      (t[3] = u))
    : (u = t[3]);
  let d = u,
    p;
  t[4] === d
    ? (p = t[5])
    : ((p = { mutationKey: d, exact: !0 }), (t[4] = d), (t[5] = p));
  let m = ae(p) > 0,
    g;
  t[6] !== o.id || t[7] !== o.kind
    ? ((g = async () => {
        bb2: switch (o.kind) {
          case `conversation`:
            await r.safeDelete(`/share/{shared_conversation_id}`, {
              parameters: { path: { shared_conversation_id: o.id } },
            });
            break bb2;
          case `textdoc`:
            await r.safeDelete(`/textdoc/shared/{shared_textdoc_id}`, {
              parameters: { path: { shared_textdoc_id: o.id } },
            });
            break bb2;
          case `post`:
            await r.safeDelete(`/share/post/{post_id}`, {
              parameters: { path: { post_id: o.id } },
            });
        }
      }),
      (t[6] = o.id),
      (t[7] = o.kind),
      (t[8] = g))
    : (g = t[8]);
  let _;
  t[9] !== n || t[10] !== l
    ? ((_ = () =>
        l.invalidateQueries({ queryKey: [`chatgpt-shared-links`, n] })),
      (t[9] = n),
      (t[10] = l),
      (t[11] = _))
    : (_ = t[11]);
  let v;
  t[12] !== c || t[13] !== s || t[14] !== o.kind
    ? ((v = () => {
        s.get(re).danger(
          c.formatMessage({
            id: `settings.chatGpt.sharedLinks.deleteError`,
            defaultMessage: `Could not delete shared link`,
            description: `Error toast shown when a user cannot revoke one shared ChatGPT link from the Shared links management dialog`,
          }),
          {
            errorAnalytics: {
              toastId:
                o.kind === `post`
                  ? `delete_shared_post_failed`
                  : `delete_shared_link_failed`,
            },
          },
        );
      }),
      (t[12] = c),
      (t[13] = s),
      (t[14] = o.kind),
      (t[15] = v))
    : (v = t[15]);
  let y;
  t[16] !== d || t[17] !== g || t[18] !== _ || t[19] !== v
    ? ((y = { mutationKey: d, mutationFn: g, onSuccess: _, onError: v }),
      (t[16] = d),
      (t[17] = g),
      (t[18] = _),
      (t[19] = v),
      (t[20] = y))
    : (y = t[20]);
  let { mutate: b } = te(y),
    x = o.title ?? o.href,
    S;
  t[21] === o.title
    ? (S = t[22])
    : ((S =
        o.title ??
        (0, G.jsx)(f, {
          id: `settings.chatGpt.sharedLinks.fallbackName`,
          defaultMessage: `Shared link`,
          description: `Fallback name for shared ChatGPT content without a title in the Shared links management table`,
        })),
      (t[21] = o.title),
      (t[22] = S));
  let C;
  t[23] !== o.href || t[24] !== x || t[25] !== S
    ? ((C = (0, G.jsx)(`td`, {
        className: `max-w-0 px-3 py-2`,
        children: (0, G.jsx)(L, {
          className: `block truncate underline`,
          href: o.href,
          initiator: `open_in_browser_bridge`,
          isBrowserEnabled: !1,
          openTarget: `external-browser`,
          title: x,
          children: S,
        }),
      })),
      (t[23] = o.href),
      (t[24] = x),
      (t[25] = S),
      (t[26] = C))
    : (C = t[26]);
  let w;
  t[27] === o.type
    ? (w = t[28])
    : ((w = (0, G.jsx)(`td`, {
        className: `px-3 py-2 text-secondary`,
        children: (0, G.jsx)(H, { type: o.type }),
      })),
      (t[27] = o.type),
      (t[28] = w));
  let T;
  t[29] === o.sharedAt
    ? (T = t[30])
    : ((T =
        o.sharedAt > 0
          ? (0, G.jsx)(h, {
              value: o.sharedAt,
              day: `numeric`,
              month: `long`,
              year: `numeric`,
            })
          : null),
      (t[29] = o.sharedAt),
      (t[30] = T));
  let E;
  t[31] === T
    ? (E = t[32])
    : ((E = (0, G.jsx)(`td`, {
        className: `px-3 py-2 whitespace-nowrap text-secondary`,
        children: T,
      })),
      (t[31] = T),
      (t[32] = E));
  let D;
  t[33] === c
    ? (D = t[34])
    : ((D = c.formatMessage({
        id: `settings.chatGpt.sharedLinks.delete`,
        defaultMessage: `Delete shared link`,
        description: `Accessible label for the icon button that revokes one link in the ChatGPT Shared links management table`,
      })),
      (t[33] = c),
      (t[34] = D));
  let O;
  t[35] === b ? (O = t[36]) : ((O = () => b()), (t[35] = b), (t[36] = O));
  let k;
  t[37] === m
    ? (k = t[38])
    : ((k = m ? (0, G.jsx)(i, { className: `size-4` }) : (0, G.jsx)(se, {})),
      (t[37] = m),
      (t[38] = k));
  let A;
  t[39] !== m || t[40] !== D || t[41] !== O || t[42] !== k
    ? ((A = (0, G.jsx)(`td`, {
        className: `px-3 py-2 text-end`,
        children: (0, G.jsx)(ee, {
          "aria-busy": m,
          "aria-label": D,
          color: `ghost`,
          disabled: m,
          onClick: O,
          size: `icon`,
          children: k,
        }),
      })),
      (t[39] = m),
      (t[40] = D),
      (t[41] = O),
      (t[42] = k),
      (t[43] = A))
    : (A = t[43]);
  let j;
  return (
    t[44] !== w || t[45] !== E || t[46] !== A || t[47] !== C
      ? ((j = (0, G.jsxs)(`tr`, {
          className: `border-b border-default last:border-b-0`,
          children: [C, w, E, A],
        })),
        (t[44] = w),
        (t[45] = E),
        (t[46] = A),
        (t[47] = C),
        (t[48] = j))
      : (j = t[48]),
    j
  );
}
function H(e) {
  let t = (0, W.c)(5),
    { type: n } = e;
  switch (n) {
    case `canvas`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, G.jsx)(f, {
              id: `settings.chatGpt.sharedLinks.type.canvas`,
              defaultMessage: `Canvas`,
              description: `Content type for a shared ChatGPT canvas in the Shared links management table`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `chat`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, G.jsx)(f, {
              id: `settings.chatGpt.sharedLinks.type.chat`,
              defaultMessage: `Chat`,
              description: `Content type for a shared ChatGPT chat in the Shared links management table`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `image`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, G.jsx)(f, {
              id: `settings.chatGpt.sharedLinks.type.image`,
              defaultMessage: `Image`,
              description: `Content type for a shared generated image in the ChatGPT Shared links management table`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `post`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, G.jsx)(f, {
              id: `settings.chatGpt.sharedLinks.type.post`,
              defaultMessage: `Post`,
              description: `Content type for a shared ChatGPT post in the Shared links management table`,
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
    case `task`: {
      let e;
      return (
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, G.jsx)(f, {
              id: `settings.chatGpt.sharedLinks.type.task`,
              defaultMessage: `Scheduled task`,
              description: `Content type for a shared ChatGPT scheduled task in the Shared links management table`,
            })),
            (t[4] = e))
          : (e = t[4]),
        e
      );
    }
  }
}
function me({ conversations: e, posts: t, textdocs: n }) {
  return [
    ...e.map((e) => ({
      href: `${K}/share/${e.workspace_id == null ? `` : `e/`}${encodeURIComponent(e.id)}`,
      id: e.id,
      kind: `conversation`,
      sharedAt: e.create_time == null ? 0 : Date.parse(e.create_time),
      title: e.title ?? null,
      type: `chat`,
    })),
    ...n.map((e) => ({
      href: `${K}/canvas/shared/${encodeURIComponent(e.shared_textdoc_id)}`,
      id: e.shared_textdoc_id,
      kind: `textdoc`,
      sharedAt: Date.parse(e.created_at),
      title: e.name,
      type: `canvas`,
    })),
    ...t.map((e) => ({
      href: e.permalink ?? `${K}/s/${encodeURIComponent(e.id)}`,
      id: e.id,
      kind: `post`,
      sharedAt: e.posted_at * 1e3,
      title: e.text,
      type: U(e),
    })),
  ].sort((e, t) => t.sharedAt - e.sharedAt);
}
function U(e) {
  return e.id.startsWith(`task_`) || e.id.startsWith(`shareauto_`)
    ? `task`
    : e.attachments.some((e) => e.kind === `media_generation`)
      ? `image`
      : `post`;
}
async function he() {
  await Promise.all([
    r.safeDelete(`/share/all`, { requestBody: { confirm: !0 } }),
    r.safeDelete(`/shared_textdocs`, {}),
    r.safeDelete(`/share/posts/mine`, {}),
  ]);
}
var W, ge, G, K, q;
function J() {
  return (J = e(() => {
    ((W = j()),
      t(),
      x(),
      N(),
      O(),
      D(),
      P(),
      (ge = C()),
      p(),
      A(),
      c(),
      z(),
      m(),
      M(),
      b(),
      I(),
      ce(),
      l(),
      g(),
      u(),
      s(),
      (G = E()),
      (K = new URL(d).origin),
      (q = `https://help.openai.com/en/articles/7925741-chatgpt-shared-links-faq`));
  }))();
}
J();
export { B as SharedLinksModal };
//# sourceMappingURL=dialog-6857adffd3af.js.map
