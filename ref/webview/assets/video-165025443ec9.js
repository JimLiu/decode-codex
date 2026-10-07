import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hdn as t,
  Rdn as n,
  cfn as r,
  eln as i,
  sfn as a,
  udn as o,
} from "./app-shared-122c56612a72.js";
import {
  Ckn as s,
  Gwn as c,
  Is as l,
  Kwn as u,
  Ls as d,
  ckn as f,
  mo as p,
  po as m,
  skn as h,
} from "./app-initial-69cd8dbddec5.js";
import { r as g, t as _ } from "./linked-reference-f733e8253aae.js";
function v(e) {
  let t = (0, b.c)(30),
    { reference: n } = e,
    r = p(),
    i = (0, x.useContext)(l),
    a;
  t[0] === n ? (a = t[1]) : ((a = h(n)), (t[0] = n), (t[1] = a));
  let o = a,
    s,
    d,
    m,
    g,
    v,
    C,
    w;
  if (t[2] !== n || t[3] !== o) {
    v = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      if (((C = f(n)), o == null && C == null)) {
        v = null;
        break bb0;
      }
      ((w = C?.match(
        /^https?:\/\/(?:www\.)?(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/|v\/|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})(?:[?&#/]|$)/,
      )?.[1]),
        (g = `my-3 text-sm`),
        (s = _),
        (d = `aspect-video`),
        (m = c(C)));
    }
    ((t[2] = n),
      (t[3] = o),
      (t[4] = s),
      (t[5] = d),
      (t[6] = m),
      (t[7] = g),
      (t[8] = v),
      (t[9] = C),
      (t[10] = w));
  } else
    ((s = t[4]),
      (d = t[5]),
      (m = t[6]),
      (g = t[7]),
      (v = t[8]),
      (C = t[9]),
      (w = t[10]));
  if (v !== Symbol.for(`react.early_return_sentinel`)) return v;
  let T;
  t[11] === n.thumbnail_url
    ? (T = t[12])
    : ((T = u(n.thumbnail_url)), (t[11] = n.thumbnail_url), (t[12] = T));
  let E = o ?? C ?? ``,
    D;
  t[13] !== s ||
  t[14] !== d ||
  t[15] !== m ||
  t[16] !== T ||
  t[17] !== E ||
  t[18] !== C
    ? ((D = (0, S.jsx)(s, {
        imageAspectClassName: d,
        subtitle: m,
        thumbnailUrl: T,
        title: E,
        url: C,
      })),
      (t[13] = s),
      (t[14] = d),
      (t[15] = m),
      (t[16] = T),
      (t[17] = E),
      (t[18] = C),
      (t[19] = D))
    : (D = t[19]);
  let O;
  t[20] !== g || t[21] !== D
    ? ((O = (0, S.jsx)(`div`, { className: g, children: D })),
      (t[20] = g),
      (t[21] = D),
      (t[22] = O))
    : (O = t[22]);
  let k = O,
    A;
  return (
    t[23] !== i ||
    t[24] !== k ||
    t[25] !== o ||
    t[26] !== r?.shouldBlockExternalEgress ||
    t[27] !== C ||
    t[28] !== w
      ? ((A =
          w != null && !r?.shouldBlockExternalEgress && i !== `restricted`
            ? (0, S.jsx)(y, { fallback: k, title: o ?? C ?? ``, videoId: w }, w)
            : k),
        (t[23] = i),
        (t[24] = k),
        (t[25] = o),
        (t[26] = r?.shouldBlockExternalEgress),
        (t[27] = C),
        (t[28] = w),
        (t[29] = A))
      : (A = t[29]),
    A
  );
}
function y(e) {
  let t = (0, b.c)(9),
    { fallback: n, title: r, videoId: i } = e,
    a = (0, x.useId)(),
    [o, s] = (0, x.useState)(!1);
  if (o) return n;
  let c;
  t[0] === a
    ? (c = t[1])
    : ((c = (e) => {
        if (e == null) return;
        let t = !1,
          n = (t) =>
            e.contentWindow?.postMessage(
              JSON.stringify({ ...t, id: a, channel: `widget` }),
              C,
            ),
          r = () => n({ event: `listening` }),
          i = window.setInterval(r, 250),
          o = window.setTimeout(() => s(!0), 5e3),
          c = (r) => {
            if (
              r.source !== e.contentWindow ||
              r.origin !== C ||
              typeof r.data != `string`
            )
              return;
            let a;
            try {
              let e = w.safeParse(JSON.parse(r.data));
              if (!e.success) return;
              a = e.data;
            } catch {
              return;
            }
            if (!t) {
              t = !0;
              for (let e of [`onReady`, `onError`])
                n({ event: `command`, func: `addEventListener`, args: [e] });
            }
            (a.event === `onReady` || a.event === `onError`) &&
              (window.clearInterval(i),
              window.clearTimeout(o),
              a.event === `onError` && s(!0));
          };
        return (
          window.addEventListener(`message`, c),
          r(),
          () => {
            (window.removeEventListener(`message`, c),
              window.clearInterval(i),
              window.clearTimeout(o));
          }
        );
      }),
      (t[0] = a),
      (t[1] = c));
  let l;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = () => s(!0)), (t[2] = l))
    : (l = t[2]);
  let u;
  t[3] === a
    ? (u = t[4])
    : ((u = new URLSearchParams({
        enablejsapi: `1`,
        playsinline: `1`,
        rel: `0`,
        widgetid: a,
      })),
      (t[3] = a),
      (t[4] = u));
  let d = `${C}/embed/${i}?${u}`,
    f;
  return (
    t[5] !== c || t[6] !== d || t[7] !== r
      ? ((f = (0, S.jsx)(`iframe`, {
          ref: c,
          className: `my-3 aspect-video w-full rounded-lg border-0`,
          allow: `accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share`,
          allowFullScreen: !0,
          onError: l,
          referrerPolicy: `strict-origin-when-cross-origin`,
          src: d,
          title: r,
        })),
        (t[5] = c),
        (t[6] = d),
        (t[7] = r),
        (t[8] = f))
      : (f = t[8]),
    f
  );
}
var b, x, S, C, w;
function T() {
  return (T = e(() => {
    ((b = a()),
      s(),
      (x = r()),
      o(),
      d(),
      m(),
      g(),
      (S = i()),
      (C = `https://www.youtube.com`),
      (w = n({ event: t() })));
  }))();
}
T();
export { v as ChatGptVideoReference };
//# sourceMappingURL=video-165025443ec9.js.map
