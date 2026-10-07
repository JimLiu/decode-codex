import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  cdn as r,
  cfn as i,
  eln as a,
  ldn as o,
  s9 as s,
  sYt as c,
  sfn as l,
  vtt as u,
} from "./app-shared-122c56612a72.js";
import { n as d, t as f } from "./cookies-72d859a9b6a0.js";
import { n as p, t as m } from "./history-3171c6670b68.js";
import { n as h, t as g } from "./google-chrome-db1295c9d0b1.js";
var _, v;
function y() {
  return (y = e(() => {
    (i(),
      (_ = a()),
      (v = (e) =>
        (0, _.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, _.jsx)(`path`, {
              d: `M8.75 9.55V15.75L6.5 18.25L4.25 15.75V9.55C2.886 8.748 2 7.267 2 5.625C2 3.14 4.015 1.125 6.5 1.125C8.985 1.125 11 3.14 11 5.625C11 7.267 10.114 8.748 8.75 9.55Z`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, _.jsx)(`circle`, {
              cx: 6.5,
              cy: 5.5,
              r: 0.75,
              fill: `currentColor`,
            }),
            (0, _.jsx)(`path`, {
              d: `M11.45 2.775C12.078 2.362 12.83 2.125 13.625 2.125C16.11 2.125 18.125 4.14 18.125 6.625C18.125 8.267 17.239 9.748 15.875 10.55V15.75L13.625 18.25L11.375 15.75V10.55C10.818 10.223 10.342 9.783 9.977 9.263`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
          ],
        })));
  }))();
}
function b(e) {
  let t = (0, x.c)(9),
    { className: n, kind: r } = e;
  switch (r) {
    case `cookies`: {
      let e;
      return (
        t[0] === n
          ? (e = t[1])
          : ((e = (0, S.jsx)(f, { className: n })), (t[0] = n), (t[1] = e)),
        e
      );
    }
    case `history`: {
      let e;
      return (
        t[2] === n
          ? (e = t[3])
          : ((e = (0, S.jsx)(m, { className: n })), (t[2] = n), (t[3] = e)),
        e
      );
    }
    case `passwords`: {
      let e;
      return (
        t[4] === n
          ? (e = t[5])
          : ((e = (0, S.jsx)(v, { className: n })), (t[4] = n), (t[5] = e)),
        e
      );
    }
    case `extensions`: {
      let e;
      t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, S.jsx)(s, {})), (t[6] = e))
        : (e = t[6]);
      let r;
      return (
        t[7] === n
          ? (r = t[8])
          : ((r = (0, S.jsx)(`span`, { className: n, children: e })),
            (t[7] = n),
            (t[8] = r)),
        r
      );
    }
  }
}
var x, S;
function C() {
  return (C = e(() => {
    ((x = l()), u(), d(), p(), y(), (S = a()));
  }))();
}
var w;
function T() {
  return (T = e(() => {
    (n(),
      (w = t({
        cookies: {
          id: `settings.browserUse.profileImport.cookies`,
          defaultMessage: `Cookies`,
          description: `Label for importing cookies from a browser profile`,
        },
        passwords: {
          id: `settings.browserUse.profileImport.passwords`,
          defaultMessage: `Saved passwords`,
          description: `Label for importing passwords from a browser profile`,
        },
        history: {
          id: `settings.browserUse.profileImport.history`,
          defaultMessage: `Browsing history`,
          description: `Label for importing browsing history from a Chrome profile`,
        },
        title: {
          id: `settings.browserUse.profileImport.title`,
          defaultMessage: `Import from your browser`,
          description: `Title for the browser profile import dialog`,
        },
        extensions: {
          id: `settings.browserUse.profileImport.extensions`,
          defaultMessage: `Extensions`,
          description: `Label for importing Chrome extensions, toolbar pins, and permission choices`,
        },
      })));
  }))();
}
var E;
function D() {
  return (D = e(() => {
    E = `` + new URL(`atlas-app-5b67bfaeebb3.png`, import.meta.url).href;
  }))();
}
function O(e) {
  let t = (0, A.c)(3),
    { sources: n } = e;
  if (n.length === 1) {
    let e;
    return (
      t[0] === n[0]
        ? (e = t[1])
        : ((e = (0, j.jsx)(k, {
            source: n[0],
            className: `h-6 w-6 shrink-0 rounded-[22%]`,
          })),
          (t[0] = n[0]),
          (t[1] = e)),
      e
    );
  }
  let r;
  return (
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, j.jsxs)(`div`, {
          className: `relative h-7 w-9 shrink-0`,
          "aria-hidden": !0,
          children: [
            (0, j.jsx)(k, {
              className: `absolute top-0 left-0 h-6 w-6 rounded-[22%]`,
              source: `atlas`,
            }),
            (0, j.jsx)(k, {
              className: `absolute right-0 bottom-0 h-6 w-6 rounded-full ring-2 ring-surface`,
              source: `chrome`,
            }),
          ],
        })),
        (t[2] = r))
      : (r = t[2]),
    r
  );
}
function k(e) {
  let t = (0, A.c)(4),
    { className: n, source: r } = e;
  switch (r) {
    case `atlas`: {
      let e;
      return (
        t[0] === n
          ? (e = t[1])
          : ((e = (0, j.jsx)(`img`, {
              "aria-hidden": !0,
              alt: ``,
              className: n,
              src: E,
            })),
            (t[0] = n),
            (t[1] = e)),
        e
      );
    }
    case `chrome`: {
      let e;
      return (
        t[2] === n
          ? (e = t[3])
          : ((e = (0, j.jsx)(g, { "aria-hidden": !0, className: n })),
            (t[2] = n),
            (t[3] = e)),
        e
      );
    }
  }
}
var A, j;
function M() {
  return (M = e(() => {
    ((A = l()), D(), h(), (j = a()));
  }))();
}
function N(e) {
  return Array.from(new Set(e.map((e) => e.source)));
}
function P(e, t) {
  return c({
    enabled: t,
    queryKey: [`browser-profile-import-profiles`],
    queryFn: async () => {
      if (e == null) throw Error(`Browser profile import is unavailable`);
      try {
        return await e.listImportableBrowserProfiles();
      } catch (e) {
        throw (
          o.error(`Failed to list importable browser profiles`, { safe: {} }),
          e
        );
      }
    },
    retry: !1,
    staleTime: I,
  });
}
function F(e, t) {
  return c({
    enabled: t,
    queryKey: [`browser-profile-import-signals`],
    queryFn: async () => {
      if (e == null) throw Error(`Browser profile import is unavailable`);
      return e.getImportSignals();
    },
    retry: !1,
    staleTime: I,
  });
}
var I;
function L() {
  return (L = e(() => {
    (r(), (I = 3e4));
  }))();
}
export {
  k as a,
  w as c,
  C as d,
  L as i,
  T as l,
  F as n,
  O as o,
  N as r,
  M as s,
  P as t,
  b as u,
};
//# sourceMappingURL=query-f7649e237e10.js.map
