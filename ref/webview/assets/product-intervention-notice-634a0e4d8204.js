import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  Nin as r,
  Oin as i,
  Y5t as a,
  cfn as o,
  eln as s,
  f7t as c,
  i7t as l,
  m7t as u,
  sfn as d,
} from "./app-shared-122c56612a72.js";
import {
  Fqt as f,
  Nqt as p,
  e1t as m,
  eyn as h,
  n1t as g,
  nyn as _,
  t1t as v,
} from "./app-initial-69cd8dbddec5.js";
import { Jv as y } from "./app-primary-1a9a7a89414a.js";
import { r as b, t as x } from "./boundary-e24a7f3211de.js";
import {
  i as S,
  n as C,
  r as w,
  t as T,
} from "./trusted-contact-actions-c41332f5c2e5.js";
import { n as E, t as D } from "./es-1b1562505c67.js";
function O(e) {
  let n = (0, A.c)(13),
    { intervention: i } = e,
    a = u(t),
    o = l(),
    [s, c] = (0, j.useState)(!1),
    d = g(v());
  if (s) return null;
  let f;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, M.jsx)(r, {
        id: `chatgpt.productIntervention.renderError`,
        defaultMessage: `Unable to display this notice`,
        description: `Shown when a server-provided conversation notice cannot be rendered`,
      })),
      (n[0] = f))
    : (f = n[0]);
  let m = i.effect.dil,
    h;
  n[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = [`product_intervention`, `open_url`]), (n[1] = h))
    : (h = n[1]);
  let _;
  n[2] !== i.intervention_id || n[3] !== o || n[4] !== a
    ? ((_ = async (e, t) => {
        if (t !== `client` || !e.payload) return;
        let { payload: n } = e;
        if (e.type === `product_intervention`) {
          if (n.type === `action.dismiss.v1`) {
            c(!0);
            return;
          }
          if (
            n.type === `action.open_local_url.v1` &&
            typeof n.web_url == `string`
          ) {
            if (/^mailto:/i.test(n.web_url)) {
              i.intervention_id === `trusted_contact.notify_us5`
                ? C(
                    { type: `personal-note`, href: n.web_url },
                    {
                      scope: a,
                      navigate: (e) => {
                        o(e);
                      },
                    },
                  )
                : S(n.web_url);
              return;
            }
            let e = y(n.web_url);
            if (e != null) {
              C(e, {
                scope: a,
                navigate: (e) => {
                  o(e);
                },
                onDismiss: () => c(!0),
              });
              return;
            }
            k(n.web_url);
          } else
            n.type === `action.open_safe_url.v1` &&
              typeof n.url == `string` &&
              k(n.url);
        } else e.type === `open_url` && typeof n.url == `string` && k(n.url);
      }),
      (n[2] = i.intervention_id),
      (n[3] = o),
      (n[4] = a),
      (n[5] = _))
    : (_ = n[5]);
  let b;
  n[6] !== m || n[7] !== _ || n[8] !== d
    ? ((b = (0, M.jsx)(E, {
        widget: m,
        theme: d,
        errorMode: `throw`,
        supportedClientActions: h,
        onAction: _,
      })),
      (n[6] = m),
      (n[7] = _),
      (n[8] = d),
      (n[9] = b))
    : (b = n[9]);
  let w;
  return (
    n[10] !== b || n[11] !== d
      ? ((w = (0, M.jsx)(p, {
          name: `ProductInterventionDIL`,
          fallback: f,
          children: (0, M.jsx)(x, { theme: d, children: b }),
        })),
        (n[10] = b),
        (n[11] = d),
        (n[12] = w))
      : (w = n[12]),
    w
  );
}
function k(e) {
  let t = URL.parse(e, `https://chatgpt.com`);
  if (t?.protocol === `mailto:` || t?.protocol === `sms:`) {
    S(t.href);
    return;
  }
  (t?.protocol === `https:` || t?.protocol === `http:`) &&
    _({ href: t.href, initiator: `open_in_browser_bridge` });
}
var A, j, M;
function N() {
  return (N = e(() => {
    ((A = d()),
      b(),
      D(),
      c(),
      (j = o()),
      i(),
      a(),
      T(),
      w(),
      f(),
      h(),
      n(),
      m(),
      (M = s()));
  }))();
}
N();
export { O as ProductInterventionNotice };
//# sourceMappingURL=product-intervention-notice-634a0e4d8204.js.map
