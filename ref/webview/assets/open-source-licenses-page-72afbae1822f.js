import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  EOt as t,
  Ey as n,
  GJt as r,
  Gjt as i,
  KJt as a,
  LE as o,
  ME as s,
  Nin as c,
  Oin as l,
  PE as u,
  RE as d,
  TOt as f,
  Ty as p,
  Wjt as m,
  Y5t as h,
  eln as g,
  f7t as _,
  hlt as v,
  i7t as y,
  mlt as b,
  n7t as x,
  sfn as S,
  y7t as C,
} from "./app-shared-122c56612a72.js";
import {
  $d as w,
  XS as T,
  ZS as E,
  aO as D,
  ef as O,
  iO as k,
  rO as A,
  sO as j,
} from "./app-initial-69cd8dbddec5.js";
function M() {
  let e = (0, P.c)(18),
    t = y(),
    n = x(),
    r;
  e[0] === n.state
    ? (r = e[1])
    : ((r = N(n.state)), (e[0] = n.state), (e[1] = r));
  let i = r,
    a =
      n.state != null && typeof n.state == `object` && !Array.isArray(n.state)
        ? n.state
        : null,
    { data: l, isLoading: u } = C(I),
    d;
  e[2] !== i || e[3] !== a || e[4] !== t
    ? ((d = () => {
        t(i, { replace: !0, state: a });
      }),
      (e[2] = i),
      (e[3] = a),
      (e[4] = t),
      (e[5] = d))
    : (d = e[5]);
  let f, m;
  e[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, F.jsx)(o, { "aria-hidden": !1, asset: b })),
      (m = (0, F.jsx)(c, {
        id: `settings.openSourceLicenses.back`,
        defaultMessage: `Back`,
        description: `Button label to go back to the main settings page`,
      })),
      (e[6] = f),
      (e[7] = m))
    : ((f = e[6]), (m = e[7]));
  let h;
  e[8] === d
    ? (h = e[9])
    : ((h = (0, F.jsxs)(s, {
        color: `ghost`,
        size: `toolbar`,
        onClick: d,
        children: [f, m],
      })),
      (e[8] = d),
      (e[9] = h));
  let g, _;
  e[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, F.jsx)(c, {
        id: `settings.openSourceLicenses.title`,
        defaultMessage: `Open source licenses`,
        description: `Title for the open source licenses settings page`,
      })),
      (_ = (0, F.jsx)(c, {
        id: `settings.openSourceLicenses.subtitle`,
        defaultMessage: `Third-party notices for dependencies included in this app`,
        description: `Subtitle for the open source licenses settings page`,
      })),
      (e[10] = g),
      (e[11] = _))
    : ((g = e[10]), (_ = e[11]));
  let v;
  e[12] !== l || e[13] !== u
    ? ((v = u
        ? (0, F.jsx)(A, {
            children: (0, F.jsx)(c, {
              id: `settings.openSourceLicenses.loading`,
              defaultMessage: `Loading…`,
              description: `Loading label while fetching third-party notices`,
            }),
          })
        : (0, F.jsx)(T, {
            children: (0, F.jsx)(T.Content, {
              children: (0, F.jsx)(p, {
                children: l?.text
                  ? (0, F.jsx)(`pre`, {
                      className: `rounded p-3 text-xs leading-relaxed break-words whitespace-pre-wrap text-default`,
                      children: l.text,
                    })
                  : (0, F.jsx)(w, {
                      layout: `settings-row`,
                      children: (0, F.jsx)(c, {
                        id: `settings.openSourceLicenses.missing`,
                        defaultMessage: `No third-party notices were found.`,
                        description: `Message shown when the third-party notices file is missing`,
                      }),
                    }),
              }),
            }),
          })),
      (e[12] = l),
      (e[13] = u),
      (e[14] = v))
    : (v = e[14]);
  let S;
  return (
    e[15] !== h || e[16] !== v
      ? ((S = (0, F.jsx)(D, {
          backSlot: h,
          title: g,
          subtitle: _,
          children: v,
        })),
        (e[15] = h),
        (e[16] = v),
        (e[17] = S))
      : (S = e[17]),
    S
  );
}
function N(e) {
  if (
    typeof e == `object` &&
    e &&
    !Array.isArray(e) &&
    `licensesBackPath` in e
  ) {
    let t = e.licensesBackPath;
    if (typeof t == `string` && t.startsWith(`/settings/`)) return t;
  }
  return `/settings/general`;
}
var P, F, I;
function L() {
  return (L = e(() => {
    ((P = S()),
      v(),
      _(),
      l(),
      h(),
      u(),
      d(),
      O(),
      a(),
      j(),
      E(),
      k(),
      n(),
      i(),
      t(),
      (F = g()),
      (I = f(r, `third-party-notices`, {
        enabled: !0,
        staleTime: m.ONE_MINUTE,
      })));
  }))();
}
L();
export { M as OpenSourceLicensesPage };
//# sourceMappingURL=open-source-licenses-page-72afbae1822f.js.map
