import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hdn as t,
  Nin as n,
  Oin as r,
  Rdn as i,
  _dn as a,
  cNt as o,
  cfn as s,
  eln as c,
  sNt as l,
  sfn as u,
  udn as d,
} from "./app-shared-122c56612a72.js";
import { n as f, t as p } from "./page-layout-6151cc34cfc5.js";
var m;
function h() {
  return (h = e(() => {
    m = [`openai_llc`, `openai_ie`];
  }))();
}
function g(e) {
  return e === `checkout` || e === `students_2026`;
}
function _(e, t) {
  if (
    !g(e) ||
    typeof t != `string` ||
    !t.startsWith(`/`) ||
    t.startsWith(`//`) ||
    t.includes(`\\`) ||
    /[\p{Cc} ]/u.test(t)
  )
    return !1;
  try {
    let n = new URL(t, `https://chatgpt.invalid`);
    if (n.origin !== `https://chatgpt.invalid` || t.includes(`#`)) return !1;
    if (e === `checkout`) {
      let [, e] =
        n.pathname.match(/^\/checkout\/([^/]+)\/[A-Za-z0-9_-]+$/) ?? [];
      return n.pathname === t && m.some((t) => t === e);
    }
    if (
      encodeURIComponent(t).length > y ||
      t.split(`?`, 1)[0] !== `/students/2026` ||
      n.pathname !== `/students/2026` ||
      /\p{Cc}/u.test(decodeURIComponent(n.search))
    )
      return !1;
    let r = new Set();
    for (let [e, t] of n.searchParams) {
      if (!v.has(e) || r.has(e) || t.length === 0) return !1;
      r.add(e);
    }
    return !0;
  } catch {
    return !1;
  }
}
var v, y;
function b() {
  return (b = e(() => {
    (h(),
      (v = new Set([
        `utm_source`,
        `utm_medium`,
        `utm_campaign`,
        `utm_content`,
        `entry_id`,
      ])),
      (y = 2048));
  }))();
}
function x() {
  let e = window.__oaiMobileWebHandoffInspection;
  return (delete window.__oaiMobileWebHandoffInspection, e ?? null);
}
var S, C;
function w() {
  return (w = e(() => {
    ((S = 2e4), (C = 1024), `${C}${S}`);
  }))();
}
function T(e) {
  let t = (0, E.c)(12),
    { status: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, D.jsx)(n, {
        id: `auth.mobile_web_handoff.accessible_title`,
        defaultMessage: `Mobile sign-in`,
        description: `Title of the browser page that verifies a one-time sign-in link from the mobile app before continuing to checkout`,
      })),
      (t[0] = i))
    : (i = t[0]);
  let a = r === `loading` ? `self-center text-secondary` : void 0,
    o;
  t[1] === r
    ? (o = t[2])
    : ((o =
        r === `account_changed`
          ? (0, D.jsx)(n, {
              id: `auth.mobile_web_handoff.error.session_changed`,
              defaultMessage: `This browser account changed. Return to the app and try again`,
              description: `Error on the mobile-to-Web checkout handoff entry page when the signed-in browser account or workspace changed before Identity confirmation. It explains that the handoff cannot continue and instructs the user to restart from the mobile app.`,
            })
          : null),
      (t[1] = r),
      (t[2] = o));
  let s;
  t[3] === r
    ? (s = t[4])
    : ((s =
        r === `unavailable`
          ? (0, D.jsx)(n, {
              id: `auth.mobile_web_handoff.error.unavailable`,
              defaultMessage: `This sign-in link is no longer available. Return to the app and try again`,
              description: `Error on the mobile-to-Web checkout handoff entry page when a sign-in link is missing, expired, already used, rejected, or temporarily unavailable. It instructs the user to restart in the mobile app without exposing account or credential details.`,
            })
          : null),
      (t[3] = r),
      (t[4] = s));
  let c;
  t[5] === r
    ? (c = t[6])
    : ((c =
        r === `loading`
          ? (0, D.jsx)(n, {
              id: `auth.mobile_web_handoff.loading.label`,
              defaultMessage: `Loading…`,
              description: `Short, reassuring status shown below a centered spinner on the mobile-to-Web checkout handoff entry page while Identity verifies the one-time transaction and associated account. Keep this loading label concise.`,
            })
          : null),
      (t[5] = r),
      (t[6] = c));
  let l;
  return (
    t[7] !== a || t[8] !== o || t[9] !== s || t[10] !== c
      ? ((l = (0, D.jsx)(p, {
          title: i,
          children: (0, D.jsxs)(`p`, {
            "aria-live": `polite`,
            className: a,
            children: [o, s, c],
          }),
        })),
        (t[7] = a),
        (t[8] = o),
        (t[9] = s),
        (t[10] = c),
        (t[11] = l))
      : (l = t[11]),
    l
  );
}
var E, D;
function O() {
  return (O = e(() => {
    ((E = u()), r(), f(), (D = c()));
  }))();
}
function k() {
  let e = (0, j.c)(3),
    t = (0, M.useRef)(null),
    [n, r] = (0, M.useState)(`loading`),
    i;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = () => {
        let e = !0;
        return (
          (t.current ??= A()),
          t.current.then((t) => {
            e && r(t);
          }),
          () => {
            e = !1;
          }
        );
      }),
      (e[0] = i))
    : (i = e[0]);
  let a;
  return (
    e[1] === n
      ? (a = e[2])
      : ((a = (0, N.jsx)(`div`, {
          ref: i,
          className: `h-full`,
          children: (0, N.jsx)(T, { status: n }),
        })),
        (e[1] = n),
        (e[2] = a)),
    a
  );
}
async function A() {
  try {
    let e = x();
    if (!e) return `unavailable`;
    let n = await e;
    if (n.status === 409) return `account_changed`;
    if (
      window.location.pathname.toLowerCase().replace(/\/$/, ``) !==
      `/auth/handoff`
    )
      return `unavailable`;
    let r = () =>
        n.recoveryPurpose === `students_2026`
          ? (window.location.replace(`/students/2026`), `loading`)
          : `unavailable`,
      a = P.safeParse(n.payload);
    if (
      n.status < 200 ||
      n.status >= 300 ||
      !a.success ||
      !_(
        a.data.purpose ??
          (a.data.operation === `reuse_existing` ? `checkout` : void 0),
        a.data.redirect_to,
      )
    )
      return r();
    if (a.data.operation === `reuse_existing`)
      return (window.location.replace(a.data.redirect_to), `loading`);
    if (!a.data.account_id || !n.submitSignIn) return r();
    let o = await fetch(`/api/auth/csrf`, {
      credentials: `same-origin`,
      cache: `no-store`,
      signal: AbortSignal.timeout(15e3),
    });
    if (!o.ok) return `unavailable`;
    let s = i({ csrfToken: t().min(1) }).safeParse(await o.json());
    return !s.success ||
      window.location.pathname.toLowerCase().replace(/\/$/, ``) !==
        `/auth/handoff`
      ? `unavailable`
      : (await n.submitSignIn(l().auth.provider, s.data.csrfToken)).ok
        ? `loading`
        : `unavailable`;
  } catch {
    return `unavailable`;
  }
}
var j, M, N, P;
function F() {
  return (F = e(() => {
    ((j = u()),
      (M = s()),
      d(),
      o(),
      b(),
      w(),
      O(),
      (N = c()),
      (P = i({
        operation: a([`reuse_existing`, `sign_in`, `switch_account`]),
        redirect_to: t(),
        purpose: a([`checkout`, `students_2026`]).optional(),
        account_id: t().min(1).optional(),
      })));
  }))();
}
F();
export { k as BrowserMobileHandoffPage };
//# sourceMappingURL=page-4a9ae86f17e8.js.map
