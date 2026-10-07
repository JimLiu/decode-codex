import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  BS as n,
  Ey as r,
  Fy as i,
  GG as a,
  GJt as o,
  Hb as s,
  Hcn as c,
  KG as l,
  KJt as u,
  LE as d,
  ME as f,
  Nin as p,
  Ny as m,
  Oin as h,
  PE as g,
  R7t as _,
  RE as v,
  Ty as y,
  UPt as b,
  Ucn as x,
  VS as S,
  Vb as C,
  YPt as ee,
  aw as w,
  cfn as T,
  d_ as te,
  eA as E,
  eln as D,
  f7t as O,
  f_ as k,
  iw as A,
  j7t as j,
  jJt as M,
  m7t as ne,
  sfn as N,
  y7t as P,
} from "./app-shared-122c56612a72.js";
import {
  IO as re,
  LO as F,
  XS as I,
  ZS as L,
  aO as R,
  eyn as z,
  sO as B,
  tyn as ie,
} from "./app-initial-69cd8dbddec5.js";
import { n as V, t as ae } from "./shield-check-bbabe850bc96.js";
import { n as oe, t as H } from "./actions-c618220fda8b.js";
function U() {
  let e = (0, W.c)(48),
    r = ne(o),
    i = (0, G.useContext)(a),
    s = P(J),
    l = P(Y),
    u;
  e[0] === i?.email
    ? (u = e[1])
    : ((u = i?.email?.split(`@`)[0]), (e[0] = i?.email), (e[1] = u));
  let d = u,
    h = d == null ? null : `${d}+demo@dogfoodit.com`,
    g,
    _;
  e[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, K.jsx)(p, {
        id: `demoBuild.setup.title`,
        defaultMessage: `Set up a demo install`,
        description: `Page title for employee-only instructions to install the internal production track and launch it with a clean profile`,
      })),
      (_ = (0, K.jsx)(p, {
        id: `demoBuild.setup.subtitle`,
        defaultMessage: `Follow four steps to show the real customer experience`,
        description: `Introduction explaining that employees can prepare an external demonstration that matches the customer experience in four guided steps`,
      })),
      (e[2] = g),
      (e[3] = _))
    : ((g = e[2]), (_ = e[3]));
  let v;
  e[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, K.jsx)(I.Header, {
        size: `compact`,
        title: (0, K.jsx)(p, {
          id: `demoBuild.setup.install.title`,
          defaultMessage: `Get the right build`,
          description: `Heading above employee instructions for downloading and installing the internal production desktop app`,
        }),
        subtitle: (0, K.jsx)(p, {
          id: `demoBuild.setup.install.subtitle`,
          defaultMessage: `Internal production follows Alpha and updates automatically`,
          description: `Explanation that the internal production desktop app follows the Alpha release track and receives automatic updates`,
        }),
      })),
      (e[4] = v))
    : (v = e[4]);
  let b, x, S;
  e[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, K.jsx)(te, { className: `icon-sm text-secondary` })),
      (x = (0, K.jsx)(p, {
        id: `demoBuild.setup.download.title`,
        defaultMessage: `1. Download internal production`,
        description: `First step telling an employee to download the internal production desktop app`,
      })),
      (S = (0, K.jsx)(p, {
        id: `demoBuild.setup.vpn.description`,
        defaultMessage: `Connect to the OpenAI VPN first`,
        description: `Instruction telling employees to connect to the OpenAI VPN before downloading the internal production desktop app`,
      })),
      (e[5] = b),
      (e[6] = x),
      (e[7] = S))
    : ((b = e[5]), (x = e[6]), (S = e[7]));
  let C;
  e[8] === l
    ? (C = e[9])
    : ((C = (e) => {
        let n = (t) => {
          ie({ event: e, href: t, initiator: `open_in_browser_bridge` });
        };
        if (l != null) {
          n(l);
          return;
        }
        t?.demoTools?.getSetup().then((e) => {
          e != null && n(e.downloadUrl);
        });
      }),
      (e[8] = l),
      (e[9] = C));
  let w;
  e[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, K.jsx)(p, {
        id: `demoBuild.setup.download.action`,
        defaultMessage: `Download`,
        description: `Button that downloads the architecture-appropriate internal production desktop app disk image`,
      })),
      (e[10] = w))
    : (w = e[10]);
  let T;
  e[11] === C
    ? (T = e[12])
    : ((T = (0, K.jsx)(m, {
        icon: b,
        label: x,
        description: S,
        control: (0, K.jsx)(f, { color: `secondary`, onClick: C, children: w }),
      })),
      (e[11] = C),
      (e[12] = T));
  let E;
  e[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, K.jsx)(se, {})), (e[13] = E))
    : (E = e[13]);
  let D;
  e[14] === T
    ? (D = e[15])
    : ((D = (0, K.jsxs)(I, {
        children: [
          v,
          (0, K.jsx)(I.Content, {
            children: (0, K.jsxs)(y, { children: [T, E] }),
          }),
        ],
      })),
      (e[14] = T),
      (e[15] = D));
  let O = !s && `opacity-40`,
    k;
  e[16] === O
    ? (k = e[17])
    : ((k = c(`transition-opacity`, O)), (e[16] = O), (e[17] = k));
  let A;
  e[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, K.jsx)(I.Header, {
        size: `compact`,
        title: (0, K.jsx)(p, {
          id: `demoBuild.setup.profile.title`,
          defaultMessage: `Start a clean demo`,
          description: `Heading for the steps to launch the installed internal production desktop app with a clean profile and sign in with a customer-like test account`,
        }),
        subtitle: (0, K.jsx)(p, {
          id: `demoBuild.setup.profile.subtitle`,
          defaultMessage: `Your work account, history, and settings stay separate`,
          description: `Explanation that launching with a separate demo profile excludes the employee's normal account, conversation history, and settings`,
        }),
      })),
      (e[18] = A))
    : (A = e[18]);
  let j, M, N;
  e[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, K.jsx)(ae, { className: `icon-sm text-secondary` })),
      (M = (0, K.jsx)(p, {
        id: `demoBuild.setup.profile.clean.title`,
        defaultMessage: `3. Open a clean profile`,
        description: `Third onboarding step for opening the isolated ChatGPT profile used for employee demonstrations`,
      })),
      (N = (0, K.jsx)(p, {
        id: `demoBuild.setup.profile.clean.description`,
        defaultMessage: `Use this button whenever you start a demo`,
        description: `Instruction to use the clean-profile launch button each time an employee starts a demonstration`,
      })),
      (e[19] = j),
      (e[20] = M),
      (e[21] = N))
    : ((j = e[19]), (M = e[20]), (N = e[21]));
  let F = !s,
    L;
  e[22] === r
    ? (L = e[23])
    : ((L = () => {
        oe(r);
      }),
      (e[22] = r),
      (e[23] = L));
  let z;
  e[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, K.jsx)(p, {
        id: `demoBuild.setup.profile.launchAction`,
        defaultMessage: `Launch with a clean profile`,
        description: `Primary button launching the installed internal production desktop app with a separate demo profile that excludes the employee's normal profile`,
      })),
      (e[24] = z))
    : (z = e[24]);
  let B;
  e[25] !== F || e[26] !== L
    ? ((B = (0, K.jsx)(m, {
        icon: j,
        label: M,
        description: N,
        control: (0, K.jsx)(f, { disabled: F, onClick: L, children: z }),
      })),
      (e[25] = F),
      (e[26] = L),
      (e[27] = B))
    : (B = e[27]);
  let V;
  e[28] !== h || e[29] !== s || e[30] !== r
    ? ((V =
        h == null
          ? void 0
          : (0, K.jsx)(f, {
              color: `secondary`,
              disabled: !s,
              onClick: (e) => {
                n(h, e).then((e) => {
                  e &&
                    r.get(ee).success(
                      (0, K.jsx)(p, {
                        id: `demoBuild.setup.account.copySuccess`,
                        defaultMessage: `Demo email copied`,
                        description: `Success notification shown after copying the personalized dogfoodit.com demonstration account email address`,
                      }),
                    );
                });
              },
              children: (0, K.jsx)(p, {
                id: `demoBuild.setup.account.copyAction`,
                defaultMessage: `Copy`,
                description: `Button that copies the personalized dogfoodit.com demonstration account email address to the clipboard`,
              }),
            })),
      (e[28] = h),
      (e[29] = s),
      (e[30] = r),
      (e[31] = V))
    : (V = e[31]);
  let H, U;
  e[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, K.jsx)(re, { className: `icon-sm text-secondary` })),
      (U = (0, K.jsx)(p, {
        id: `demoBuild.setup.account.title`,
        defaultMessage: `4. Sign in with your personal account`,
        description: `Fourth onboarding step telling an employee to sign into the demo app with a personal ChatGPT account instead of their employee account`,
      })),
      (e[32] = H),
      (e[33] = U))
    : ((H = e[32]), (U = e[33]));
  let q;
  e[34] === h
    ? (q = e[35])
    : ((q =
        h == null
          ? (0, K.jsx)(p, {
              id: `demoBuild.setup.account.personalDescription`,
              defaultMessage: `Use a personal ChatGPT account in the demo app`,
              description: `Guidance for signing into the separate demo app when no personalized demonstration account email is available`,
            })
          : (0, K.jsx)(p, {
              id: `demoBuild.setup.account.description`,
              defaultMessage: `Optional: use {email} if you need a demo account`,
              description: `Optional alternative showing a personalized dogfoodit.com email address for employees who need a separate demonstration account instead of using a personal ChatGPT account`,
              values: { email: h },
            })),
      (e[34] = h),
      (e[35] = q));
  let X;
  e[36] !== V || e[37] !== q
    ? ((X = (0, K.jsx)(m, { control: V, icon: H, label: U, description: q })),
      (e[36] = V),
      (e[37] = q),
      (e[38] = X))
    : (X = e[38]);
  let Z;
  e[39] !== B || e[40] !== X
    ? ((Z = (0, K.jsx)(I.Content, {
        children: (0, K.jsxs)(y, { children: [B, X] }),
      })),
      (e[39] = B),
      (e[40] = X),
      (e[41] = Z))
    : (Z = e[41]);
  let Q;
  e[42] !== k || e[43] !== Z
    ? ((Q = (0, K.jsxs)(I, { className: k, children: [A, Z] })),
      (e[42] = k),
      (e[43] = Z),
      (e[44] = Q))
    : (Q = e[44]);
  let $;
  return (
    e[45] !== D || e[46] !== Q
      ? (($ = (0, K.jsxs)(R, {
          className: `flex-1 scrollbar-stable overflow-y-auto p-panel`,
          embedded: !0,
          title: g,
          subtitle: _,
          children: [D, Q],
        })),
        (e[45] = D),
        (e[46] = Q),
        (e[47] = $))
      : ($ = e[47]),
    $
  );
}
function se() {
  let e = (0, W.c)(16),
    { data: t } = P(q),
    n = t?.installStatus,
    r;
  bb0: switch (n) {
    case `installed`: {
      let t;
      (e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, K.jsx)(p, {
            id: `demoBuild.setup.applications.installed`,
            defaultMessage: `Internal production is installed and ready`,
            description: `Confirmation that the employee has installed the internal production desktop app in the macOS Applications folder`,
          })),
          (e[0] = t))
        : (t = e[0]),
        (r = t));
      break bb0;
    }
    case `regular-production`: {
      let t;
      (e[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, K.jsx)(p, {
            id: `demoBuild.setup.applications.regularProduction`,
            defaultMessage: `Regular production found — replace it with the internal build`,
            description: `Warning that the existing ChatGPT app is on the regular production track rather than the internal production track required for demos`,
          })),
          (e[1] = t))
        : (t = e[1]),
        (r = t));
      break bb0;
    }
    case `wrong-track`: {
      let t;
      (e[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, K.jsx)(p, {
            id: `demoBuild.setup.applications.wrongTrack`,
            defaultMessage: `Another build is installed — replace it with the internal build`,
            description: `Warning that the installed ChatGPT app is not the internal production desktop build required for demos`,
          })),
          (e[2] = t))
        : (t = e[2]),
        (r = t));
      break bb0;
    }
    case `not-installed`:
    case void 0: {
      let t;
      (e[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, K.jsx)(p, {
            id: `demoBuild.setup.applications.description`,
            defaultMessage: `Drag ChatGPT.app into Applications and replace the current app`,
            description: `Instructions to install ChatGPT.app in the macOS Applications folder and replace the existing production app when macOS asks`,
          })),
          (e[3] = t))
        : (t = e[3]),
        (r = t));
    }
  }
  let i =
      n === `installed`
        ? `text-chart-green`
        : `text-codex-description motion-safe:animate-pulse`,
    a;
  e[4] === i
    ? (a = e[5])
    : ((a = c(`flex items-center gap-1 text-xs`, i)), (e[4] = i), (e[5] = a));
  let o;
  e[6] === n
    ? (o = e[7])
    : ((o =
        n === `installed`
          ? (0, K.jsxs)(K.Fragment, {
              children: [
                (0, K.jsx)(d, { asset: C }),
                (0, K.jsx)(p, {
                  id: `demoBuild.setup.applications.installedStatus`,
                  defaultMessage: `Done`,
                  description: `Completion status shown alongside a green outlined checkmark when the internal production desktop app has been installed`,
                }),
              ],
            })
          : (0, K.jsx)(p, {
              id: `demoBuild.setup.applications.notInstalledStatus`,
              defaultMessage: `Waiting for install…`,
              description: `Quiet status shown while waiting for an employee to install the internal production desktop app`,
            })),
      (e[6] = n),
      (e[7] = o));
  let s;
  e[8] !== a || e[9] !== o
    ? ((s = (0, K.jsx)(`span`, {
        "aria-live": `polite`,
        className: a,
        role: `status`,
        children: o,
      })),
      (e[8] = a),
      (e[9] = o),
      (e[10] = s))
    : (s = e[10]);
  let l, u;
  e[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, K.jsx)(A, { className: `icon-sm text-secondary` })),
      (u = (0, K.jsx)(p, {
        id: `demoBuild.setup.applications.title`,
        defaultMessage: `2. Install in Applications`,
        description: `Second step telling an employee to install the internal production ChatGPT app into the standard macOS Applications folder`,
      })),
      (e[11] = l),
      (e[12] = u))
    : ((l = e[11]), (u = e[12]));
  let f;
  return (
    e[13] !== r || e[14] !== s
      ? ((f = (0, K.jsx)(m, { control: s, icon: l, label: u, description: r })),
        (e[13] = r),
        (e[14] = s),
        (e[15] = f))
      : (f = e[15]),
    f
  );
}
var W, G, K, q, J, Y;
function X() {
  return (X = e(() => {
    ((W = N()),
      s(),
      x(),
      O(),
      (G = T()),
      h(),
      l(),
      g(),
      z(),
      v(),
      b(),
      k(),
      w(),
      F(),
      V(),
      E(),
      u(),
      B(),
      L(),
      i(),
      r(),
      S(),
      H(),
      (K = D()),
      (q = j(o, () => ({
        enabled: t?.demoTools != null,
        queryFn: async ({ signal: e }) => {
          let n = t?.demoTools;
          return n == null ? null : M(n.getSetup(), e);
        },
        queryKey: [`demo-tools-setup`],
        refetchInterval: 2e3,
        refetchIntervalInBackground: !1,
        retry: !1,
        staleTime: 0,
      }))),
      (J = _(o, ({ get: e }) => e(q).data?.installStatus === `installed`)),
      (Y = _(o, ({ get: e }) => e(q).data?.downloadUrl)));
  }))();
}
X();
export { U as DemoToolsSetupPage };
//# sourceMappingURL=setup-page-e8286b811075.js.map
