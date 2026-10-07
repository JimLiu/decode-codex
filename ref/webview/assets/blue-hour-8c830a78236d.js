import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B7t as t,
  Bvt as n,
  Ejt as r,
  GJt as i,
  Gvt as a,
  Igt as o,
  KJt as s,
  L7t as c,
  f7t as l,
  ikt as u,
  k7t as d,
  kjt as f,
  lkt as p,
  mkt as m,
  zdt as h,
  zgt as g,
} from "./app-shared-122c56612a72.js";
var _;
function v() {
  return (v = e(() => {
    (l(),
      m(),
      a(),
      g(),
      s(),
      r(),
      (_ = d(i, (e, { get: t, scope: r }) => {
        let i = t(u),
          a = t(p);
        return {
          enabled: i != null && a != null,
          queryKey: [`cloud-aeon-environment-status`, i, a, e],
          queryFn: async ({ signal: t }) => {
            if (i == null || a == null)
              throw Error(`Your dot’s computer status requires an account`);
            let s = await r.query.getOrFetch(o, e);
            if ((t.throwIfAborted(), s == null))
              return {
                environmentId: null,
                status: `unknown`,
                capabilities: [],
              };
            try {
              return await n.safeGet(`/tbo/{tbo_id}/environment/status`, {
                additionalHeaders: { "ChatGPT-Account-ID": i },
                parameters: { path: { tbo_id: s.id }, query: { thread_id: e } },
                signal: t,
              });
            } catch (e) {
              if (e instanceof f && e.status === 404)
                return {
                  environmentId: null,
                  status: `unknown`,
                  capabilities: [],
                };
              throw e;
            }
          },
          gcTime: 0,
          retry: !1,
          staleTime: 0,
          refetchInterval: (e) =>
            e.state.data?.capabilities.some(
              (e) => e.type === `remote_desktop` && e.status === `starting`,
            )
              ? 1e3
              : 5e3,
        };
      })));
  }))();
}
async function y(e, t, n, r) {
  let { videoWidth: i, videoHeight: a } = r;
  if (r.readyState < 2 || i === 0 || a === 0) return;
  let o = r.ownerDocument.createElement(`canvas`),
    s = Math.min(1, 1280 / Math.max(i, a));
  ((o.width = Math.max(1, Math.round(i * s))),
    (o.height = Math.max(1, Math.round(a * s))));
  let c = o.getContext(`2d`);
  if (c != null)
    try {
      c.drawImage(r, 0, 0, o.width, o.height);
      let s = e.get(x, t),
        l = ++s.version,
        u = await new Promise((e) => {
          o.toBlob(e, `image/jpeg`, 0.85);
        });
      if (u == null) return;
      let d = await h(u);
      s.version === l &&
        e.set(b, t, { environmentId: n, dataUrl: d, aspectRatio: i / a });
    } catch {}
}
var b, x;
function S() {
  return (S = e(() => {
    (l(), s(), (b = c(i, (e) => null)), (x = t(i, (e) => ({ version: 0 }))));
  }))();
}
var C;
function w() {
  return (w = e(() => {
    (l(), s(), (C = c(i, (e) => null, void 0, { autoDispose: !0 })));
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T = `data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='3840'%20height='2160'%20viewBox='0%200%203840%202160'%3e%3ctitle%3eBlue%20Hour%3c/title%3e%3cdesc%3eAn%20original%20vector%20atmosphere:%20midnight%20indigo,%20a%20broad%20cobalt%20current,%20and%20an%20off-center%20lavender%20dawn.%20Hand-authored%20gradients;%20no%20embedded%20raster,%20external%20assets,%20filters,%20or%20traced%20pixels.%3c/desc%3e%3cdefs%3e%3clinearGradient%20id='atmosphere'%20x1='0.1'%20y1='0'%20x2='0.8'%20y2='1'%3e%3cstop%20stop-color='%23181d51'/%3e%3cstop%20offset='0.36'%20stop-color='%23124ba4'/%3e%3cstop%20offset='0.7'%20stop-color='%231681e9'/%3e%3cstop%20offset='1'%20stop-color='%238cacf5'/%3e%3c/linearGradient%3e%3cradialGradient%20id='cobalt'%20gradientUnits='userSpaceOnUse'%20cx='0'%20cy='0'%20r='1'%20gradientTransform='translate(2650%20890)%20rotate(-18)%20scale(2670%201390)'%3e%3cstop%20stop-color='%23087bfa'%20stop-opacity='0.86'/%3e%3cstop%20offset='0.48'%20stop-color='%230869e8'%20stop-opacity='0.56'/%3e%3cstop%20offset='1'%20stop-color='%230869e8'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='azure'%20gradientUnits='userSpaceOnUse'%20cx='0'%20cy='0'%20r='1'%20gradientTransform='translate(500%201570)%20rotate(-22)%20scale(2400%201080)'%3e%3cstop%20stop-color='%2325a7fa'%20stop-opacity='0.72'/%3e%3cstop%20offset='0.55'%20stop-color='%233696fb'%20stop-opacity='0.36'/%3e%3cstop%20offset='1'%20stop-color='%233696fb'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='lavender'%20gradientUnits='userSpaceOnUse'%20cx='0'%20cy='0'%20r='1'%20gradientTransform='translate(1520%202570)%20rotate(8)%20scale(2660%201630)'%3e%3cstop%20stop-color='%23f1d8ff'/%3e%3cstop%20offset='0.28'%20stop-color='%23d9c7ff'%20stop-opacity='0.98'/%3e%3cstop%20offset='0.58'%20stop-color='%23b9b9ff'%20stop-opacity='0.72'/%3e%3cstop%20offset='0.81'%20stop-color='%2391afff'%20stop-opacity='0.24'/%3e%3cstop%20offset='1'%20stop-color='%2391afff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='indigo'%20gradientUnits='userSpaceOnUse'%20cx='0'%20cy='0'%20r='1'%20gradientTransform='translate(-240%20-210)%20rotate(22)%20scale(2100%201680)'%3e%3cstop%20stop-color='%2324173e'%20stop-opacity='0.60'/%3e%3cstop%20offset='1'%20stop-color='%2324173e'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cpath%20fill='url(%23atmosphere)'%20d='M0%200h3840v2160H0z'/%3e%3cpath%20fill='url(%23cobalt)'%20d='M0%200h3840v2160H0z'/%3e%3cpath%20fill='url(%23azure)'%20d='M0%200h3840v2160H0z'/%3e%3cpath%20fill='url(%23lavender)'%20d='M0%200h3840v2160H0z'/%3e%3cpath%20fill='url(%23indigo)'%20d='M0%200h3840v2160H0z'/%3e%3c/svg%3e`;
  }))();
}
export {
  y as a,
  _ as c,
  w as i,
  v as l,
  E as n,
  b as o,
  C as r,
  S as s,
  T as t,
};
//# sourceMappingURL=blue-hour-8c830a78236d.js.map
