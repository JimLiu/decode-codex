import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t() {
  let e = !1,
    t;
  return {
    async redeem({ availableCount: n, consume: r, creditId: i }) {
      if (e) return { status: `in_flight` };
      t ??= {
        availableCount: n,
        creditId: i,
        hasTransportFailure: !1,
        redeemRequestId: crypto.randomUUID(),
      };
      let a = t;
      e = !0;
      try {
        let e = await r({
          creditId: a.creditId,
          redeemRequestId: a.redeemRequestId,
        });
        return (
          (t = void 0),
          e.code === `reset` ||
          (a.hasTransportFailure && e.code === `already_redeemed`)
            ? {
                availableCountBefore: a.availableCount,
                creditId: a.creditId,
                resetType: e.credit?.reset_type ?? null,
                status: `reset`,
              }
            : { code: e.code, status: `rejected` }
        );
      } catch {
        return (
          (a.hasTransportFailure = !0),
          { creditId: a.creditId, status: `transport_error` }
        );
      } finally {
        e = !1;
      }
    },
  };
}
function n(e, t) {
  switch (e) {
    case `already_redeemed`:
      return t.formatMessage({
        id: `codex.rateLimitResetModal.alreadyRedeemed`,
        defaultMessage: `This reset was already used`,
        description: `Error shown when a Codex rate limit reset request was already redeemed`,
      });
    case `no_credit`:
      return t.formatMessage({
        id: `codex.rateLimitResetModal.noCredit`,
        defaultMessage: `No resets are available`,
        description: `Error shown when the user has no Codex rate limit resets available`,
      });
    case `nothing_to_reset`:
      return t.formatMessage({
        id: `codex.rateLimitResetModal.nothingToReset`,
        defaultMessage: `Your usage does not need a reset right now`,
        description: `Error shown when the user's Codex usage does not need a rate limit reset`,
      });
  }
}
function r() {
  return (r = e(() => {}))();
}
export { n, r, t };
//# sourceMappingURL=redemption-656a3e1c2834.js.map
