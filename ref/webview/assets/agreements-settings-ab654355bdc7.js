import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Din as n,
  Ey as r,
  Fy as i,
  GJt as a,
  Gvt as o,
  Hz as s,
  KJt as c,
  ME as l,
  Nin as u,
  Ny as d,
  Oin as f,
  PE as p,
  QJt as m,
  S0t as h,
  Ty as g,
  Uz as _,
  ZJt as v,
  _Yt as y,
  dYt as b,
  eln as x,
  f7t as S,
  gYt as C,
  m7t as w,
  sfn as T,
  uYt as E,
  vYt as D,
  y7t as O,
} from "./app-shared-122c56612a72.js";
import {
  GD as k,
  Uln as A,
  Vln as j,
  WD as M,
  XS as N,
  ZS as P,
  aO as F,
  iO as I,
  rO as L,
  sO as R,
} from "./app-initial-69cd8dbddec5.js";
import { n as z, t as B } from "./agreements-access-d27c2a6788cb.js";
function V() {
  let e = (0, K.c)(10),
    t = w(a),
    n = O(B),
    r = null;
  if (n.status === `loading`) {
    let t;
    (e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, q.jsx)(L, {})), (e[0] = t))
      : (t = e[0]),
      (r = t));
  } else if (n.status === `error`) {
    let i;
    (e[1] !== n.accountId || e[2] !== t
      ? ((i = (0, q.jsx)(G, {
          onRetry: () => void t.get(s, n.accountId).refetch(),
        })),
        (e[1] = n.accountId),
        (e[2] = t),
        (e[3] = i))
      : (i = e[3]),
      (r = i));
  } else if (n.status === `allowed`) {
    let t;
    (e[4] !== n.accountId || e[5] !== n.isHipaaWorkspace
      ? ((t = (0, q.jsx)(
          H,
          { workspaceId: n.accountId, isHipaaWorkspace: n.isHipaaWorkspace },
          n.accountId,
        )),
        (e[4] = n.accountId),
        (e[5] = n.isHipaaWorkspace),
        (e[6] = t))
      : (t = e[6]),
      (r = t));
  }
  let i;
  e[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, q.jsx)(M, { slug: `agreements` })), (e[7] = i))
    : (i = e[7]);
  let o;
  return (
    e[8] === r
      ? (o = e[9])
      : ((o = (0, q.jsx)(F, { title: i, children: r })),
        (e[8] = r),
        (e[9] = o)),
    o
  );
}
function H(e) {
  let n = (0, K.c)(36),
    { workspaceId: r, isHipaaWorkspace: i } = e,
    a = y(),
    o;
  n[0] === r
    ? (o = n[1])
    : ((o = [`account-agreements-metadata`, r]), (n[0] = r), (n[1] = o));
  let s = o,
    c;
  n[2] === r
    ? (c = n[3])
    : ((c = (e) => {
        let { signal: n } = e;
        return t.safeGet(`/accounts/{account_id}/metadata`, {
          parameters: { path: { account_id: r } },
          additionalHeaders: { "ChatGPT-Account-ID": r, [h]: r },
          signal: n,
        });
      }),
      (n[2] = r),
      (n[3] = c));
  let f;
  n[4] !== s || n[5] !== c
    ? ((f = { queryKey: s, queryFn: c, staleTime: 0 }),
      (n[4] = s),
      (n[5] = c),
      (n[6] = f))
    : (f = n[6]);
  let { data: p, isPending: _, isError: v, refetch: x } = b(f),
    S;
  n[7] === r
    ? (S = n[8])
    : ((S = () =>
        t.safePost(`/quorum/workspace/{account_id}/sign_baa`, {
          parameters: { path: { account_id: r } },
          additionalHeaders: { "ChatGPT-Account-ID": r, [h]: r },
        })),
      (n[7] = r),
      (n[8] = S));
  let C;
  n[9] !== a || n[10] !== s
    ? ((C = async (e) => {
        let { timestamp: t } = e;
        (a.setQueryData(s, (e) => ({
          ...e,
          workspace_baa_metadata: { signed: !0, timestamp: t },
        })),
          await a.invalidateQueries({ queryKey: s }));
      }),
      (n[9] = a),
      (n[10] = s),
      (n[11] = C))
    : (C = n[11]);
  let w;
  n[12] !== S || n[13] !== C
    ? ((w = { mutationFn: S, onSuccess: C }),
      (n[12] = S),
      (n[13] = C),
      (n[14] = w))
    : (w = n[14]);
  let { mutate: T, isPending: E, isError: D } = m(w);
  if (_) {
    let e;
    return (
      n[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, q.jsx)(L, {})), (n[15] = e))
        : (e = n[15]),
      e
    );
  }
  if (v && p == null) {
    let e;
    return (
      n[16] === x
        ? (e = n[17])
        : ((e = (0, q.jsx)(G, { onRetry: () => void x() })),
          (n[16] = x),
          (n[17] = e)),
      e
    );
  }
  let O = p?.workspace_baa_metadata?.timestamp,
    k = p?.workspace_baa_metadata?.signed ?? !!O,
    A;
  if (O) {
    let e;
    if (n[18] !== O) {
      let t = new Date(O);
      ((e = Number.isNaN(t.getTime()) ? O : t.toLocaleString()),
        (n[18] = O),
        (n[19] = e));
    } else e = n[19];
    A = e;
  }
  let M = W,
    P;
  n[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, q.jsx)(N.Header, {
        size: `large`,
        title: (0, q.jsx)(`h2`, {
          children: (0, q.jsx)(u, { ...Z.serviceAgreementTitle }),
        }),
      })),
      (n[20] = P))
    : (P = n[20]);
  let F;
  n[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, q.jsx)(u, { ...Z.serviceAgreementDescription })), (n[21] = F))
    : (F = n[21]);
  let I;
  n[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, q.jsxs)(N, {
        children: [
          P,
          (0, q.jsx)(g, {
            children: (0, q.jsx)(d, {
              label: F,
              control: (0, q.jsx)(j, {
                href: J,
                initiator: `open_in_browser_bridge`,
                underline: `always`,
                children: (0, q.jsx)(u, { ...Z.viewLink }),
              }),
            }),
          }),
        ],
      })),
      (n[22] = I))
    : (I = n[22]);
  let R;
  n[23] !== k ||
  n[24] !== A ||
  n[25] !== i ||
  n[26] !== E ||
  n[27] !== T ||
  n[28] !== D
    ? ((R =
        i &&
        (0, q.jsxs)(N, {
          children: [
            (0, q.jsx)(N.Header, {
              title: (0, q.jsx)(`h2`, {
                children: (0, q.jsx)(u, { ...Z.baaTitle }),
              }),
              subtitle: (0, q.jsx)(u, { ...Z.baaDescription }),
            }),
            (0, q.jsxs)(g, {
              children: [
                (0, q.jsx)(d, {
                  label: (0, q.jsx)(u, {
                    ...(k ? Z.baaSignedDisclaimer : Z.baaUnsignedDisclaimer),
                    values: { baaLink: M },
                  }),
                  description: (0, q.jsx)(u, {
                    ...Z.baaHipaaEligibleFeaturesHelp,
                    values: { helpCenterLink: U },
                  }),
                  control: k
                    ? M((0, q.jsx)(u, { ...Z.viewLink }))
                    : (0, q.jsx)(l, {
                        color: `secondary`,
                        size: `toolbar`,
                        disabled: E,
                        loading: E,
                        onClick: () => T(),
                        children: (0, q.jsx)(u, { ...Z.agreeButton }),
                      }),
                }),
                k &&
                  (0, q.jsx)(d, {
                    label: (0, q.jsx)(u, { ...Z.timestampLabel }),
                    control: A ?? (0, q.jsx)(u, { ...Z.notAvailable }),
                  }),
              ],
            }),
            D &&
              (0, q.jsx)(N.Footer, {
                children: (0, q.jsx)(`p`, {
                  role: `alert`,
                  children: (0, q.jsx)(u, {
                    id: `workspaceAgreements.signError`,
                    defaultMessage: `Couldn't agree to the BAA. Please try again.`,
                    description: `Error after a workspace BAA signature request fails. The clinician can retry by clicking Agree again.`,
                  }),
                }),
              }),
          ],
        })),
      (n[23] = k),
      (n[24] = A),
      (n[25] = i),
      (n[26] = E),
      (n[27] = T),
      (n[28] = D),
      (n[29] = R))
    : (R = n[29]);
  let z;
  n[30] !== v || n[31] !== x
    ? ((z = v && (0, q.jsx)(G, { onRetry: () => void x() })),
      (n[30] = v),
      (n[31] = x),
      (n[32] = z))
    : (z = n[32]);
  let B;
  return (
    n[33] !== R || n[34] !== z
      ? ((B = (0, q.jsxs)(q.Fragment, { children: [I, R, z] })),
        (n[33] = R),
        (n[34] = z),
        (n[35] = B))
      : (B = n[35]),
    B
  );
}
function U(e) {
  return (0, q.jsx)(j, {
    href: X,
    initiator: `open_in_browser_bridge`,
    underline: `always`,
    children: e,
  });
}
function W(e) {
  return (0, q.jsx)(j, {
    href: Y,
    initiator: `open_in_browser_bridge`,
    underline: `always`,
    children: e,
  });
}
function G(e) {
  let t = (0, K.c)(4),
    { onRetry: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, q.jsx)(`p`, {
        role: `alert`,
        children: (0, q.jsx)(u, {
          id: `workspaceAgreements.loadError`,
          defaultMessage: `Couldn't load agreements`,
          description: `Error shown when workspace eligibility or agreement details could not be loaded in Agreements settings.`,
        }),
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, q.jsx)(u, {
        id: `workspaceAgreements.retry`,
        defaultMessage: `Retry`,
        description: `Button to retry loading the current workspace's Agreements settings after a request fails.`,
      })),
      (t[1] = i))
    : (i = t[1]);
  let a;
  return (
    t[2] === n
      ? (a = t[3])
      : ((a = (0, q.jsxs)(`div`, {
          className: `flex flex-col items-center gap-3 py-4 text-center`,
          children: [
            r,
            (0, q.jsx)(l, { color: `secondary`, onClick: n, children: i }),
          ],
        })),
        (t[2] = n),
        (t[3] = a)),
    a
  );
}
var K, q, J, Y, X, Z;
function Q() {
  return (Q = e(() => {
    ((K = T()),
      v(),
      E(),
      C(),
      S(),
      D(),
      f(),
      _(),
      o(),
      p(),
      A(),
      c(),
      R(),
      P(),
      I(),
      i(),
      k(),
      r(),
      z(),
      (q = x()),
      (J = `https://openai.com/policies/services-agreement/`),
      (Y = `https://cdn.openai.com/osa/baa.pdf`),
      (X = `https://help.openai.com/en/articles/20001069-chatgpt-healthcare-and-regulated-workspace-functionality`),
      (Z = n({
        serviceAgreementTitle: {
          id: `workspaceAgreements.serviceAgreementTitle`,
          defaultMessage: `OpenAI Services Agreement`,
          description: `Header for the Services Agreement section`,
        },
        serviceAgreementDescription: {
          id: `workspaceAgreements.serviceAgreementDescription`,
          defaultMessage: `Review the current Services Agreement.`,
          description: `Helper text for Services Agreement section`,
        },
        baaTitle: {
          id: `workspaceAgreements.baaTitle`,
          defaultMessage: `Business Associate Agreement (BAA)`,
          description: `Header for the BAA section`,
        },
        baaDescription: {
          id: `workspaceAgreements.baaDescription`,
          defaultMessage: `Available for HIPAA-eligible workspaces.`,
          description: `Helper text for the BAA section`,
        },
        viewLink: {
          id: `workspaceAgreements.viewLink`,
          defaultMessage: `View`,
          description: `Label for link button to view agreement`,
        },
        agreeButton: {
          id: `workspaceAgreements.agreeButton`,
          defaultMessage: `Agree`,
          description: `Label for button to agree to the BAA`,
        },
        timestampLabel: {
          id: `workspaceAgreements.timestampLabel`,
          defaultMessage: `BAA was agreed on`,
          description: `Label for BAA agreement timestamp field`,
        },
        notAvailable: {
          id: `workspaceAgreements.notAvailable`,
          defaultMessage: `Not available`,
          description: `Placeholder text when a detail is missing`,
        },
        baaUnsignedDisclaimer: {
          id: `workspaceAgreements.baaUnsignedDisclaimer`,
          defaultMessage: `By clicking Agree, you agree to the <baaLink>Business Associate and Healthcare Addendum</baaLink>. You represent that you are a Covered Entity or Business Associate under HIPAA and have authority to enter into this agreement.`,
          description: `Disclaimer shown before agreeing to the BAA`,
        },
        baaSignedDisclaimer: {
          id: `workspaceAgreements.baaSignedDisclaimer`,
          defaultMessage: `You agreed to the <baaLink>Business Associate and Healthcare Addendum</baaLink>. You represent that you are a Covered Entity or Business Associate under HIPAA and have authority to enter into this agreement.`,
          description: `Disclaimer shown after agreeing to the BAA`,
        },
        baaHipaaEligibleFeaturesHelp: {
          id: `workspaceAgreements.baaHipaaEligibleFeaturesHelp`,
          defaultMessage: `For a list of HIPAA eligible products and functionality, refer to <helpCenterLink>this help center article</helpCenterLink>.`,
          description: `Help center link for HIPAA eligible products and functionality`,
        },
      })));
  }))();
}
Q();
export { V as AgreementsSettings };
//# sourceMappingURL=agreements-settings-ab654355bdc7.js.map
