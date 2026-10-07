import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hdn as t,
  Ndn as n,
  Pdn as r,
  Rdn as i,
  ajt as a,
  cjt as o,
  jjt as s,
  kjt as c,
  udn as l,
} from "./app-shared-122c56612a72.js";
async function u({ country: e, currency: t, isPricingEnabled: n, signal: r }) {
  let i = e?.trim().toUpperCase(),
    a = t?.trim().toUpperCase(),
    o = i && p.has(i) ? `EU` : `US`,
    s = i ? await d(i, r) : null;
  if (
    (a && s?.currency_config.symbol_code !== a && (s = await f(a, r)),
    s == null)
  )
    return f(o, r);
  let c = s.currency_config.pricing_rollout_gate;
  return c && !n(c) ? f(o, r) : s;
}
async function d(e, t) {
  try {
    return await f(e, t);
  } catch (e) {
    if (e instanceof c && e.status === 404)
      try {
        if (h.safeParse(JSON.parse(e.message)).success) return null;
      } catch {}
    throw e;
  }
}
async function f(e, t) {
  return m.parse(
    await a.safeGet(`/checkout_pricing_config/configs/{country_code}`, {
      parameters: { path: { country_code: e } },
      signal: t,
    }),
  );
}
var p, m, h;
function g() {
  return (g = e(() => {
    (l(),
      o(),
      s(),
      (p = new Set(
        `AD.AT.AX.BE.BG.CH.CY.CZ.DE.DK.EE.ES.FI.FR.GB.GF.GP.GR.HR.HU.IE.IS.IT.LI.LT.LU.LV.MC.ME.MF.MQ.MT.NL.NO.PF.PL.PT.RE.RO.RS.SE.SI.SK.SM.VA.XK.YT`.split(
          `.`,
        ),
      )),
      (m = r({
        country_code: t(),
        currency_config: r({
          symbol_code: t().nullish(),
          pricing_rollout_gate: t().nullish(),
        }),
      })),
      (h = i({ detail: n(`Country config not found`) })));
  }))();
}
export { g as n, u as t };
//# sourceMappingURL=billing-pricing-3e016ebd634c.js.map
