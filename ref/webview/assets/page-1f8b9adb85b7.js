const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = ["./persona-dcd82a18594e.js", "./rolldown-runtime-2d059c5e81f4.js"]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as n,
  Bvt as r,
  Gvt as i,
  Mkt as a,
  Pkt as o,
  Qun as s,
  S0t as c,
  Tkt as l,
  Y5t as u,
  eln as d,
  jkt as f,
  l7t as p,
  sfn as m,
  vYt as h,
} from "./app-shared-122c56612a72.js";
import { r as g } from "./datadog-rum.browser-cfc6ec0948ab.js";
import { $qt as _, Qqt as v } from "./app-initial-69cd8dbddec5.js";
var y;
function b() {
  return (b = e(() => {
    y = `mobile-age-verification`;
  }))();
}
function x(e) {
  let n = new AbortController(),
    i = !1,
    o = null,
    u,
    d = () => {
      i || ((i = !0), n.abort(), u?.(), o?.destroy(), (o = null));
    },
    p = (t, n) => {
      if (i) return;
      let r = new URL(
        `/mobile/age-verification/result`,
        window.location.origin,
      );
      if (
        (r.searchParams.set(`status`, t),
        r.searchParams.set(`inquiry_id`, e),
        n != null)
      ) {
        let e = S(n.code),
          t = S(n.status);
        (e && r.searchParams.set(`error_code`, e),
          t && r.searchParams.set(`error_status`, t));
      }
      (d(), window.location.replace(r.toString()));
    };
  return (
    (async () => {
      try {
        let d = a(),
          m = () => {
            let e = f();
            return (
              e?.accountId === d?.accountId &&
              e?.userId === d?.userId &&
              (d?.userId != null || e?.accessToken === d?.accessToken)
            );
          },
          h = () => {
            m() || p(`error`);
          };
        if (
          (window.addEventListener(l, h),
          (u = () => {
            window.removeEventListener(l, h);
          }),
          !m())
        ) {
          p(`error`);
          return;
        }
        let g = {};
        d?.accountId != null &&
          ((g[`ChatGPT-Account-ID`] = d.accountId), (g[c] = d.accountId));
        let [{ default: _ }] = await Promise.all([
          s(
            () =>
              import(`./persona-dcd82a18594e.js`).then((e) => t(e.default, 1)),
            __vite__mapDeps([0, 1]),
            import.meta.url,
          ),
          r.safeGet(
            `/compliance/age_verification/persona/inquiries/{inquiry_id}/status`,
            {
              additionalHeaders: g,
              parameters: { path: { inquiry_id: encodeURIComponent(e) } },
              signal: n.signal,
            },
          ),
        ]);
        if (i) return;
        if (!m()) {
          p(`error`);
          return;
        }
        let v = new _.Client({
          environmentId: C,
          inquiryId: e,
          messageTargetOrigin: window.location.origin,
          frameAncestors: [window.location.origin],
          onComplete: ({ status: e }) => {
            if (!i) {
              if (!m()) {
                p(`error`);
                return;
              }
              p(`success`);
            }
          },
          onCancel: () => {
            if (!i) {
              if (!m()) {
                p(`error`);
                return;
              }
              p(`cancelled`);
            }
          },
          onError: (e) => {
            if (!i) {
              if (!m()) {
                p(`error`);
                return;
              }
              p(`error`, e);
            }
          },
        });
        if (i) {
          v.destroy();
          return;
        }
        if (((o = v), v.open(), !i && `containerElement` in v)) {
          let e = v.containerElement;
          e instanceof HTMLElement &&
            ((e.style.pointerEvents = `auto`), e.focus());
        }
      } catch (e) {
        if (i) return;
        (e instanceof Error, p(`error`));
      }
    })(),
    d
  );
}
function S(e) {
  if (e != null) return String(e).trim() || void 0;
}
var C;
function w() {
  return (w = e(() => {
    (h(), o(), i(), g(), n(), (C = `env_zetVzkozoWTNEz2HmxyPjJ1AH85w`));
  }))();
}
function T(e) {
  let t = (0, E.c)(5),
    n = p(y);
  if (n == null) throw Error(`Mobile age verification input loader is missing`);
  let { inquiryId: r } = n,
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = (e) => {
        if (e != null) return x(r);
      }),
      (t[0] = r),
      (t[1] = i));
  let a;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, D.jsx)(v, { fillParent: !0 })), (t[2] = a))
    : (a = t[2]);
  let o;
  return (
    t[3] === i
      ? (o = t[4])
      : ((o = (0, D.jsx)(`main`, { ref: i, children: a })),
        (t[3] = i),
        (t[4] = o)),
    o
  );
}
var E, D;
function O() {
  return (O = e(() => {
    ((E = m()), u(), _(), b(), w(), (D = d()));
  }))();
}
O();
export { T as MobileAgeVerificationPage };
//# sourceMappingURL=page-1f8b9adb85b7.js.map
