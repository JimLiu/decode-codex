import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Ejt as n,
  GDt as r,
  Gvt as i,
  S0t as a,
  UDt as o,
  kjt as s,
  vYt as c,
} from "./app-shared-122c56612a72.js";
import {
  ECt as l,
  Gxt as u,
  Jxt as d,
  Kxt as f,
  SCt as p,
  TCt as m,
  eyn as h,
  nyn as g,
  qxt as _,
} from "./app-initial-69cd8dbddec5.js";
async function v(e, n) {
  let r = await e.queryClient.ensureQueryData({
    queryKey: [`accounts`, `check`],
    queryFn: ({ signal: t }) => o(e, t),
    staleTime: 0,
  });
  n.signal.throwIfAborted();
  let i = r.accounts?.find((e) => e.id === n.expectedIdentity.accountId);
  if (i?.structure !== `workspace`) return null;
  let s = await t.safeGet(`/pageConfigs/billing`, {
    ...n,
    additionalHeaders: { [a]: n.expectedIdentity.accountId },
  });
  n.signal.throwIfAborted();
  let c = s.credits.credit_policy;
  if (s.credits.eligible && c?.kind === `business` && c.can_purchase_credits)
    return `add`;
  if (i.account_user_role === `account-owner`) return null;
  let l = u({ ...n.expectedIdentity, creditType: `credits` });
  return e.get(d, l) === !0 ? `requested` : `request`;
}
async function y(e, t) {
  let n = await v(e, t);
  if ((t.signal.throwIfAborted(), n === `add`)) {
    let e = new URL(`https://chatgpt.com/pricing/credits`);
    return (
      e.searchParams.set(`audience`, `workspace`),
      e.searchParams.set(`account_id`, t.expectedIdentity.accountId),
      e.searchParams.set(`return_to`, `/admin/billing`),
      g({ href: e.href, initiator: `open_in_browser_bridge` }),
      `opened`
    );
  }
  if (n === `requested`) return `requested`;
  if (n !== `request`) throw Error(`Workspace credits are unavailable`);
  if (e.queryClient.isMutating({ mutationKey: p }) > 0)
    throw Error(`A credit request is already in progress`);
  return e.queryClient
    .getMutationCache()
    .build(e.queryClient, {
      mutationKey: p,
      mutationFn: async () => {
        try {
          await l({ credit_type: `credits` }, t);
        } catch (e) {
          if (e instanceof s && e.status === 429) return `cooldown`;
          throw e;
        }
        let n = u({ ...t.expectedIdentity, creditType: `credits` });
        return (_(e, n), `requested`);
      },
    })
    .execute(void 0);
}
function b() {
  return (b = e(() => {
    (c(), r(), i(), h(), m(), f(), n());
  }))();
}
b();
export { v as getWorkspaceCreditAction, y as manageWorkspaceCredits };
//# sourceMappingURL=workspace-credits-2248825c6201.js.map
