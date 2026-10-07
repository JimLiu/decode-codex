import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bjt as t,
  ME as n,
  Nin as r,
  Oin as i,
  PE as a,
  VAt as o,
  Vjt as s,
  Y5t as c,
  cNt as l,
  dYt as u,
  eln as d,
  i7t as f,
  n7t as p,
  sNt as m,
  sfn as h,
  uYt as g,
} from "./app-shared-122c56612a72.js";
import { FD as _ } from "./app-initial-69cd8dbddec5.js";
import { n as v, t as y } from "./session-e9f705bab8a2.js";
import { n as b, t as x } from "./page-layout-6151cc34cfc5.js";
function S(e) {
  let i = (0, C.c)(25),
    a = p(),
    o = f(),
    s;
  if (i[0] !== a.search) {
    let e = new URLSearchParams(a.search);
    ((s = _(e.get(`callback_path`) ?? e.get(`next`))),
      (i[0] = a.search),
      (i[1] = s));
  } else s = i[1];
  let c = s,
    l;
  i[2] !== a.key || i[3] !== a.search
    ? ((l = [`browser-magic-link`, a.key, a.search]),
      (i[2] = a.key),
      (i[3] = a.search),
      (i[4] = l))
    : (l = i[4]);
  let d;
  i[5] === c
    ? (d = i[6])
    : ((d = (e) => {
        let { signal: n } = e;
        if (m().authStatus === `logged_in`) return { ok: !0, url: c };
        let r = crypto.randomUUID();
        return (
          (0, w.setCookie)(`oai-asli`, r, { path: `/`, sameSite: `lax` }),
          v(
            c,
            {
              standalone_magic_link: `true`,
              "ext-oai-did": t(),
              auth_session_logging_id: r,
            },
            n,
          )
        );
      }),
      (i[5] = c),
      (i[6] = d));
  let h;
  i[7] !== l || i[8] !== d
    ? ((h = {
        queryKey: l,
        queryFn: d,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (i[7] = l),
      (i[8] = d),
      (i[9] = h))
    : (h = i[9]);
  let { data: g, isError: y, isFetching: b } = u(h),
    S = b || (g == null && !y),
    E;
  i[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, T.jsx)(r, {
        id: `browser.auth.magicLink.title`,
        defaultMessage: `Checking your link`,
        description: `Neutral heading while continuing an emailed login or signup link; the app does not yet know which action the user will complete`,
      })),
      (i[10] = E))
    : (E = i[10]);
  let D;
  i[11] === g
    ? (D = i[12])
    : ((D =
        g?.ok &&
        (0, T.jsx)(`a`, {
          ref: (e) => {
            e && window.location.replace(g.url);
          },
          href: g.url,
          children: (0, T.jsx)(r, {
            id: `browser.auth.magicLink.continue`,
            defaultMessage: `Continue`,
            description: `Fallback link to continue an email authentication flow if automatic navigation did not occur`,
          }),
        })),
      (i[11] = g),
      (i[12] = D));
  let O;
  i[13] !== g?.ok || i[14] !== S
    ? ((O =
        !g?.ok &&
        S &&
        (0, T.jsx)(`p`, {
          role: `status`,
          children: (0, T.jsx)(r, {
            id: `browser.auth.magicLink.pending`,
            defaultMessage: `This should only take a moment`,
            description: `Supporting text while an emailed login or signup link is handed to the authentication service`,
          }),
        })),
      (i[13] = g?.ok),
      (i[14] = S),
      (i[15] = O))
    : (O = i[15]);
  let k;
  i[16] !== c || i[17] !== g?.ok || i[18] !== o || i[19] !== S
    ? ((k =
        !g?.ok &&
        !S &&
        (0, T.jsxs)(T.Fragment, {
          children: [
            (0, T.jsx)(`p`, {
              role: `alert`,
              className: `text-sm text-danger`,
              children: (0, T.jsx)(r, {
                id: `browser.auth.magicLink.failed`,
                defaultMessage: `We couldn’t check your link. Start again to get another link.`,
                description: `Error when the app cannot continue an emailed login or signup link, including network or authentication failures; directs the user to restart without assuming the link expired`,
              }),
            }),
            (0, T.jsx)(n, {
              type: `button`,
              color: `primary`,
              size: `auth`,
              onClick: () => {
                let e = new URL(c),
                  t = new URLSearchParams({
                    next: `${e.pathname}${e.search}${e.hash}`,
                  });
                o(`/auth/login?${t}`, { replace: !0 });
              },
              children: (0, T.jsx)(r, {
                id: `browser.auth.magicLink.restart`,
                defaultMessage: `Go back`,
                description: `Return to login or signup to request a new email link after magic-link handoff fails`,
              }),
            }),
          ],
        })),
      (i[16] = c),
      (i[17] = g?.ok),
      (i[18] = o),
      (i[19] = S),
      (i[20] = k))
    : (k = i[20]);
  let A;
  return (
    i[21] !== D || i[22] !== O || i[23] !== k
      ? ((A = (0, T.jsxs)(x, { title: E, children: [D, O, k] })),
        (i[21] = D),
        (i[22] = O),
        (i[23] = k),
        (i[24] = A))
      : (A = i[24]),
    A
  );
}
var C, w, T;
function E() {
  return (E = e(() => {
    ((C = h()), g(), (w = o()), i(), c(), l(), a(), s(), b(), y(), (T = d()));
  }))();
}
E();
export { S as BrowserMagicLinkPage };
//# sourceMappingURL=magic-link-page-5ea917ef255b.js.map
