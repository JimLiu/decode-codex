import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $k as n,
  GJt as r,
  KJt as i,
  QMt as a,
  W7t as o,
  eA as s,
  f7t as c,
  lkt as l,
  mkt as u,
  ukt as d,
} from "./app-shared-122c56612a72.js";
import {
  I4 as f,
  L4 as p,
  M4 as m,
  R4 as h,
} from "./app-initial-69cd8dbddec5.js";
async function g(
  e,
  t,
  r = async (e) => {
    if (n.customAvatars.previewPetInstall == null)
      throw Error(`Pet installation is unavailable on this host`);
    return n.customAvatars.previewPetInstall(e);
  },
) {
  if (e.get(b)?.status === `installing`) return;
  let i = { ...t, status: `loading` };
  e.set(b, i);
  try {
    let n = await r(t);
    if (e.get(b) !== i) return;
    e.set(b, { ...t, status: `ready`, preview: n });
  } catch {
    if (e.get(b) !== i) return;
    e.set(b, { ...t, status: `previewError` });
  }
}
async function _(
  e,
  r,
  i = async (e) => {
    if (n.customAvatars.installPet == null)
      throw Error(`Pet installation is unavailable on this host`);
    return n.customAvatars.installPet(e);
  },
) {
  let a = e.get(b);
  if (a?.status !== `ready` && a?.status !== `installError`) return;
  let o = { ...a, status: `installing` };
  e.set(b, o);
  let s;
  try {
    if (e.get(t, `1655510532`)) {
      let t = e.get(d),
        n = e.get(l);
      if (t.status !== `allowed` || !(`accountId` in t) || n == null)
        throw Error(`Cloud pet installation requires a ChatGPT account`);
      let r = p(t.accountId, n),
        i = y(a.imageUrl),
        o =
          i == null
            ? await f(t.accountId, a.preview)
            : (e.queryClient
                .getQueryData(r)
                ?.find((e) => e.sharedPetId === i) ??
              (await m(t.accountId, i, a.preview.spriteVersionNumber)));
      (e.queryClient.setQueryData(r, (e) =>
        e?.some((e) => e.id === o.id) ? e : [...(e ?? []), o],
      ),
        (s = { id: o.id }));
    } else
      s = await i({
        name: a.name,
        description: a.description,
        imageUrl: a.imageUrl,
        spriteVersionNumber: a.preview.spriteVersionNumber,
      });
  } catch {
    if (e.get(b) !== o) return;
    e.set(b, { ...a, status: `installError` });
    return;
  }
  e.get(b) === o &&
    (e.set(b, { ...a, status: `installed`, installedAvatarId: s.id }),
    await r().catch(() => void 0));
}
function v(e) {
  e.set(b, null);
}
function y(e) {
  let t = new URL(e);
  return t.origin !== `https://chatgpt.com` &&
    t.origin !== `https://chatgpt-staging.com`
    ? null
    : (/^\/pets\/share\/(sharepet_[A-Za-z0-9_-]+)\/sprite$/.exec(
        t.pathname,
      )?.[1] ?? null);
}
var b;
function x() {
  return (x = e(() => {
    (c(), u(), h(), s(), i(), a(), (b = o(r, null)));
  }))();
}
export { g as a, b as i, x as n, _ as r, v as t };
//# sourceMappingURL=pet-install-state-1dca904f2e0d.js.map
