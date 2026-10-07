import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  $X as r,
  Da as i,
  Eg as a,
  FE as o,
  GJt as s,
  Hcn as c,
  IE as l,
  KJt as u,
  LE as d,
  ME as f,
  MKt as p,
  Nin as m,
  Oa as h,
  Oin as g,
  PE as _,
  QX as v,
  RE as y,
  Rin as b,
  Tg as x,
  UJt as S,
  US as C,
  Ucn as w,
  WJt as T,
  Y5t as E,
  YS as D,
  ZA as O,
  ZRt as k,
  ZS as A,
  _7t as j,
  _C as M,
  _Yt as ee,
  cdn as N,
  cfn as P,
  dUt as F,
  dZ as I,
  dj as te,
  eC as L,
  eZ as ne,
  eln as R,
  f7t as z,
  gYt as B,
  i7t as re,
  ldn as V,
  m7t as ie,
  oUt as ae,
  sfn as H,
  tC as U,
  uTt as oe,
  vC as W,
  y7t as G,
  yTt as K,
} from "./app-shared-122c56612a72.js";
import {
  A$t as q,
  CB as J,
  E3 as se,
  Gjn as ce,
  KS as le,
  T3 as Y,
  Trn as ue,
  Uz as de,
  Wz as X,
  cmt as Z,
  eMn as fe,
  eyn as pe,
  k$t as me,
  lmt as he,
  nyn as ge,
  qS as _e,
  wB as ve,
  yrn as ye,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as be,
  t as xe,
} from "./first-app-connect-ambient-suggestions-6cea5830a4bb.js";
import { r as Se, t as Ce } from "./hooks-settings-route-8191acda142e.js";
import { n as we, t as Te } from "./app-card-ca8ce62b82f2.js";
function Ee(e) {
  let t = (0, Q.c)(37),
    {
      appsRequiringConnection: r,
      connectedApps: i,
      hasImportedHooks: a,
      importedPlugins: o,
      isAppConnectPending: s,
      mcpServerNamesRequiringAuthentication: c,
      open: l,
      selectedTab: u,
      tabStatus: d,
      onConnectApp: f,
      onInstallPlugin: p,
      onOpenChange: h,
      onOpenHooksSettings: g,
      onAuthenticateMcp: _,
      onOpenSettings: v,
      onRetry: y,
      onSelectTab: b,
      onShown: x,
    } = e,
    S;
  t[0] === x
    ? (S = t[1])
    : ((S = {
        onOpenAutoFocus: (e) => {
          (e.preventDefault(),
            e.currentTarget instanceof HTMLElement &&
              e.currentTarget.querySelector(`h2`)?.focus(),
            x?.());
        },
      }),
      (t[0] = x),
      (t[1] = S));
  let w;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, $.jsx)(m, {
        id: `externalAgentImport.setupDialog.close`,
        defaultMessage: `Close imported setup`,
        description: `Accessible label for closing the imported setup dialog`,
      })),
      (t[2] = w))
    : (w = t[2]);
  let T;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = { maxHeight: Re, minHeight: ze }), (t[3] = T))
    : (T = t[3]);
  let E;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, $.jsx)(`div`, {
        className: `flex justify-center`,
        children: (0, $.jsx)(Z, { sourceIconVariant: `neutral` }),
      })),
      (t[4] = E))
    : (E = t[4]);
  let D;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, $.jsx)(L, {
        className: `heading-xl mt-8 block text-default outline-none`,
        tabIndex: -1,
        children: (0, $.jsx)(m, {
          id: `externalAgentImport.setupDialog.title`,
          defaultMessage: `Continue with your existing setup`,
          description: `Title for the imported setup follow-up dialog`,
        }),
      })),
      (t[5] = D))
    : (D = t[5]);
  let O;
  t[6] !== r ||
  t[7] !== i ||
  t[8] !== a ||
  t[9] !== o ||
  t[10] !== c ||
  t[11] !== v ||
  t[12] !== d
    ? ((O = (0, $.jsxs)(`div`, {
        className: `shrink-0 px-5 pt-5`,
        children: [
          E,
          D,
          (0, $.jsx)(n, {
            className: `mt-2 text-base leading-6 text-codex-description`,
            children: (0, $.jsx)(De, {
              appsRequiringConnection: r,
              connectedApps: i,
              hasImportedHooks: a,
              importedPlugins: o,
              mcpServerNamesRequiringAuthentication: c,
              tabStatus: d,
              onOpenSettings: v,
            }),
          }),
        ],
      })),
      (t[6] = r),
      (t[7] = i),
      (t[8] = a),
      (t[9] = o),
      (t[10] = c),
      (t[11] = v),
      (t[12] = d),
      (t[13] = O))
    : (O = t[13]);
  let k;
  t[14] !== r ||
  t[15] !== i ||
  t[16] !== a ||
  t[17] !== o ||
  t[18] !== s ||
  t[19] !== c ||
  t[20] !== _ ||
  t[21] !== f ||
  t[22] !== p ||
  t[23] !== g ||
  t[24] !== y ||
  t[25] !== b ||
  t[26] !== u ||
  t[27] !== d
    ? ((k = (0, $.jsx)(ke, {
        appsRequiringConnection: r,
        connectedApps: i,
        hasImportedHooks: a,
        importedPlugins: o,
        isAppConnectPending: s,
        mcpServerNamesRequiringAuthentication: c,
        selectedTab: u,
        tabStatus: d,
        onConnectApp: f,
        onInstallPlugin: p,
        onOpenHooksSettings: g,
        onAuthenticateMcp: _,
        onRetry: y,
        onSelectTab: b,
      })),
      (t[14] = r),
      (t[15] = i),
      (t[16] = a),
      (t[17] = o),
      (t[18] = s),
      (t[19] = c),
      (t[20] = _),
      (t[21] = f),
      (t[22] = p),
      (t[23] = g),
      (t[24] = y),
      (t[25] = b),
      (t[26] = u),
      (t[27] = d),
      (t[28] = k))
    : (k = t[28]);
  let j;
  t[29] !== O || t[30] !== k
    ? ((j = (0, $.jsxs)(C, {
        className: `overflow-hidden select-none`,
        style: T,
        children: [O, k],
      })),
      (t[29] = O),
      (t[30] = k),
      (t[31] = j))
    : (j = t[31]);
  let M;
  return (
    t[32] !== h || t[33] !== l || t[34] !== S || t[35] !== j
      ? ((M = (0, $.jsx)(A, {
          contentProps: S,
          dialogCloseLabel: w,
          open: l,
          size: `wide`,
          onOpenChange: h,
          children: j,
        })),
        (t[32] = h),
        (t[33] = l),
        (t[34] = S),
        (t[35] = j),
        (t[36] = M))
      : (M = t[36]),
    M
  );
}
function De(e) {
  let t = (0, Q.c)(29),
    {
      appsRequiringConnection: n,
      connectedApps: r,
      hasImportedHooks: i,
      importedPlugins: a,
      mcpServerNamesRequiringAuthentication: o,
      tabStatus: s,
      variant: c,
      onOpenSettings: l,
    } = e,
    u = c === void 0 ? `dialog` : c,
    d = u === `onboarding` || u === `conversational` ? He : Ve,
    f;
  t[0] === r ? (f = t[1]) : ((f = new Set(r.map(Oe))), (t[0] = r), (t[1] = f));
  let p = f,
    h;
  if (t[2] !== p || t[3] !== a) {
    let e;
    (t[5] === p
      ? (e = t[6])
      : ((e = (e) => {
          let { app: t } = e;
          return !p.has(t.id);
        }),
        (t[5] = p),
        (t[6] = e)),
      (h = a.filter(e)),
      (t[2] = p),
      (t[3] = a),
      (t[4] = h));
  } else h = t[4];
  let g = h.length,
    _;
  if (t[7] !== n || t[8] !== p) {
    let e;
    (t[10] === p
      ? (e = t[11])
      : ((e = (e) => {
          let { id: t } = e;
          return !p.has(t);
        }),
        (t[10] = p),
        (t[11] = e)),
      (_ = n.filter(e)),
      (t[7] = n),
      (t[8] = p),
      (t[9] = _));
  } else _ = t[9];
  let v = g + _.length + r.length,
    y = +!!i,
    b;
  t[12] !== o.length || t[13] !== v || t[14] !== y
    ? ((b = { apps: v, hooks: y, mcps: o.length }),
      (t[12] = o.length),
      (t[13] = v),
      (t[14] = y),
      (t[15] = b))
    : (b = t[15]);
  let x = b,
    S;
  if (t[16] !== x || t[17] !== d || t[18] !== s) {
    let e;
    (t[20] !== x || t[21] !== s
      ? ((e = (e) => (e === `mcps` ? x[e] > 0 : x[e] > 0 || s[e] !== `ready`)),
        (t[20] = x),
        (t[21] = s),
        (t[22] = e))
      : (e = t[22]),
      (S = d.filter(e).join(`_`)),
      (t[16] = x),
      (t[17] = d),
      (t[18] = s),
      (t[19] = S));
  } else S = t[19];
  let C = S,
    w = l == null ? `false` : `true`,
    T;
  t[23] === l
    ? (T = t[24])
    : ((T = (e) =>
        (0, $.jsx)(
          `button`,
          {
            className: `cursor-interaction rounded-sm border-0 bg-transparent p-0 text-inherit underline decoration-current underline-offset-2 hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring`,
            type: `button`,
            onClick: l,
            children: e,
          },
          `settings`,
        )),
      (t[23] = l),
      (t[24] = T));
  let E;
  return (
    t[25] !== C || t[26] !== w || t[27] !== T
      ? ((E = (0, $.jsx)(m, {
          id: `externalAgentImport.setup.subtitle.v3`,
          defaultMessage: `Finish setting up the {categories, select, apps {plugins} mcps {MCPs} hooks {hooks} apps_mcps {plugins and MCPs} apps_hooks {plugins and hooks} mcps_hooks {MCPs and hooks} apps_mcps_hooks {plugins, MCPs, and hooks} other {tools}} you imported{settingsAvailable, select, true {. You can do this now or later in <settings>Settings</settings>} other {}}`,
          description: `Description for imported plugin, MCP, and hook categories that still need setup. When available, the settings element opens Import settings.`,
          values: { categories: C, settingsAvailable: w, settings: T },
        })),
        (t[25] = C),
        (t[26] = w),
        (t[27] = T),
        (t[28] = E))
      : (E = t[28]),
    E
  );
}
function Oe(e) {
  let { id: t } = e;
  return t;
}
function ke(e) {
  let t = (0, Q.c)(110),
    {
      appsRequiringConnection: n,
      connectedApps: r,
      hasImportedHooks: i,
      importedPlugins: a,
      isAppConnectPending: o,
      mcpServerNamesRequiringAuthentication: s,
      selectedTab: l,
      tabStatus: u,
      variant: d,
      onAllItemsComplete: f,
      onConnectApp: p,
      onInstallPlugin: h,
      onOpenHooksSettings: g,
      onAuthenticateMcp: _,
      onRetry: v,
      onSelectTab: y,
    } = e,
    x = d === void 0 ? `dialog` : d,
    S = b(),
    C = x === `dialog` || x === `settings`,
    w = C ? Ve : He,
    T;
  t[0] === r ? (T = t[1]) : ((T = new Set(r.map(Ae))), (t[0] = r), (t[1] = T));
  let E = T,
    D;
  if (t[2] !== n || t[3] !== E) {
    let e;
    (t[5] === E
      ? (e = t[6])
      : ((e = (e) => {
          let { id: t } = e;
          return !E.has(t);
        }),
        (t[5] = E),
        (t[6] = e)),
      (D = n.filter(e)),
      (t[2] = n),
      (t[3] = E),
      (t[4] = D));
  } else D = t[4];
  let O = D,
    k;
  if (t[7] !== E || t[8] !== a) {
    let e;
    (t[10] === E
      ? (e = t[11])
      : ((e = (e) => {
          let { app: t } = e;
          return !E.has(t.id);
        }),
        (t[10] = E),
        (t[11] = e)),
      (k = a.filter(e)),
      (t[7] = E),
      (t[8] = a),
      (t[9] = k));
  } else k = t[9];
  let A = k,
    j;
  t[12] !== r ||
  t[13] !== i ||
  t[14] !== o ||
  t[15] !== s.length ||
  t[16] !== f ||
  t[17] !== O.length ||
  t[18] !== A.length ||
  t[19] !== C ||
  t[20] !== w ||
  t[21] !== u
    ? ((j =
        f != null &&
        (!C || !i) &&
        O.length === 0 &&
        A.length === 0 &&
        s.length === 0 &&
        r.every((e) => e.isAccessible && e.isEnabled && !o(e.id)) &&
        w.every((e) => u[e] === `ready`)),
      (t[12] = r),
      (t[13] = i),
      (t[14] = o),
      (t[15] = s.length),
      (t[16] = f),
      (t[17] = O.length),
      (t[18] = A.length),
      (t[19] = C),
      (t[20] = w),
      (t[21] = u),
      (t[22] = j))
    : (j = t[22]);
  let ee = j,
    N;
  t[23] === f ? (N = t[24]) : ((N = () => f?.()), (t[23] = f), (t[24] = N));
  let P = (0, Le.useEffectEvent)(N),
    F;
  t[25] !== ee || t[26] !== P
    ? ((F = () => {
        ee && P();
      }),
      (t[25] = ee),
      (t[26] = P),
      (t[27] = F))
    : (F = t[27]);
  let I;
  (t[28] === ee ? (I = t[29]) : ((I = [ee]), (t[28] = ee), (t[29] = I)),
    (0, Le.useEffect)(F, I));
  let te = A.length + O.length + r.length,
    L = +!!i,
    ne;
  t[30] !== s.length || t[31] !== L || t[32] !== te
    ? ((ne = { apps: te, hooks: L, mcps: s.length }),
      (t[30] = s.length),
      (t[31] = L),
      (t[32] = te),
      (t[33] = ne))
    : (ne = t[33]);
  let R = ne,
    z,
    B,
    re,
    V;
  if (
    t[34] !== R ||
    t[35] !== s.length ||
    t[36] !== l ||
    t[37] !== w ||
    t[38] !== u
  ) {
    re = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e;
      if (
        (t[43] !== R || t[44] !== u
          ? ((e = (e) =>
              e === `mcps` ? R[e] > 0 : R[e] > 0 || u[e] !== `ready`),
            (t[43] = R),
            (t[44] = u),
            (t[45] = e))
          : (e = t[45]),
        (V = w.filter(e)),
        (z = V.includes(l) ? l : V[0]),
        z == null)
      ) {
        re = null;
        break bb0;
      }
      B = [
        {
          key: `apps`,
          name: (0, $.jsx)(m, {
            id: `externalAgentImport.setupDialog.tabs.plugins`,
            defaultMessage: `{status, select, ready {Plugins ({count})} other {Plugins}}`,
            description: `Plugins tab label with imported plugin setup count when available`,
            values: { count: R.apps, status: u.apps },
          }),
          panelId: Be.apps,
        },
        {
          key: `mcps`,
          name: (0, $.jsx)(m, {
            id: `externalAgentImport.setupDialog.tabs.mcps.v3`,
            defaultMessage: `{status, select, ready {MCPs ({count})} other {MCPs}}`,
            description: `MCPs tab label with authentication-required count when available`,
            values: { count: s.length, status: u.mcps },
          }),
          panelId: Be.mcps,
        },
        {
          key: `hooks`,
          name: (0, $.jsx)(m, {
            id: `externalAgentImport.setupDialog.tabs.hooks`,
            defaultMessage: `Hooks`,
            description: `Hooks tab label in the imported setup dialog`,
          }),
          panelId: Be.hooks,
        },
      ].filter((e) => V.includes(e.key));
    }
    ((t[34] = R),
      (t[35] = s.length),
      (t[36] = l),
      (t[37] = w),
      (t[38] = u),
      (t[39] = z),
      (t[40] = B),
      (t[41] = re),
      (t[42] = V));
  } else ((z = t[39]), (B = t[40]), (re = t[41]), (V = t[42]));
  if (re !== Symbol.for(`react.early_return_sentinel`)) return re;
  let ie = B,
    ae;
  t[46] !== y || t[47] !== V
    ? ((ae = (e) => {
        let t = V.findIndex(
          (t) =>
            e.currentTarget.querySelector(`[aria-controls="${Be[t]}"]`) ===
            document.activeElement,
        );
        if (t === -1) return;
        let n;
        bb97: switch (e.key) {
          case `Home`:
            n = 0;
            break bb97;
          case `End`:
            n = V.length - 1;
            break bb97;
          case `ArrowRight`:
            n = (t + 1) % V.length;
            break bb97;
          case `ArrowLeft`:
            n = (t - 1 + V.length) % V.length;
            break bb97;
          default:
            return;
        }
        e.preventDefault();
        let r = V[n];
        r != null &&
          (y(r),
          e.currentTarget.querySelector(`[aria-controls="${Be[r]}"]`)?.focus());
      }),
      (t[46] = y),
      (t[47] = V),
      (t[48] = ae))
    : (ae = t[48]);
  let H = ae,
    U = x !== `conversational` && `px-5`,
    oe = (x === `settings` || x === `onboarding`) && `pt-4`,
    W;
  t[49] !== U || t[50] !== oe
    ? ((W = c(U, oe)), (t[49] = U), (t[50] = oe), (t[51] = W))
    : (W = t[51]);
  let G;
  t[52] === S
    ? (G = t[53])
    : ((G = S.formatMessage({
        id: `externalAgentImport.setupDialog.tabs.ariaLabel`,
        defaultMessage: `Imported setup categories`,
        description: `Accessible label for tabs in the imported setup dialog`,
      })),
      (t[52] = S),
      (t[53] = G));
  let K = x === `dialog` ? `mt-8` : void 0,
    q;
  t[54] !== z || t[55] !== y || t[56] !== G || t[57] !== K || t[58] !== ie
    ? ((q = (0, $.jsx)(de, {
        ariaLabel: G,
        className: K,
        selectedKey: z,
        tabs: ie,
        variant: `toolbar`,
        onSelect: y,
      })),
      (t[54] = z),
      (t[55] = y),
      (t[56] = G),
      (t[57] = K),
      (t[58] = ie),
      (t[59] = q))
    : (q = t[59]);
  let J;
  t[60] !== H || t[61] !== W || t[62] !== q
    ? ((J = (0, $.jsx)(`div`, {
        className: W,
        role: `presentation`,
        onKeyDown: H,
        children: q,
      })),
      (t[60] = H),
      (t[61] = W),
      (t[62] = q),
      (t[63] = J))
    : (J = t[63]);
  let se =
      x === `dialog`
        ? `mt-5 grid min-h-0 flex-1 grid-cols-1`
        : `flex min-h-0 flex-1 flex-col pt-3`,
    ce = (x === `settings` || x === `onboarding`) && `px-5 pb-3`,
    le;
  t[64] !== se || t[65] !== ce
    ? ((le = c(se, ce)), (t[64] = se), (t[65] = ce), (t[66] = le))
    : (le = t[66]);
  let Y;
  t[67] !== z || t[68] !== x || t[69] !== V
    ? ((Y = x === `dialog` ? V : [z]),
      (t[67] = z),
      (t[68] = x),
      (t[69] = V),
      (t[70] = Y))
    : (Y = t[70]);
  let ue;
  if (
    t[71] !== z ||
    t[72] !== r ||
    t[73] !== S ||
    t[74] !== o ||
    t[75] !== R ||
    t[76] !== s ||
    t[77] !== _ ||
    t[78] !== p ||
    t[79] !== h ||
    t[80] !== g ||
    t[81] !== v ||
    t[82] !== O ||
    t[83] !== A ||
    t[84] !== Y ||
    t[85] !== u ||
    t[86] !== x
  ) {
    let e;
    (t[88] !== z ||
    t[89] !== r ||
    t[90] !== S ||
    t[91] !== o ||
    t[92] !== R ||
    t[93] !== s ||
    t[94] !== _ ||
    t[95] !== p ||
    t[96] !== h ||
    t[97] !== g ||
    t[98] !== v ||
    t[99] !== O ||
    t[100] !== A ||
    t[101] !== u ||
    t[102] !== x
      ? ((e = (e) => {
          let t = e === z,
            n = R[e],
            i = u[e],
            a = (0, $.jsxs)($.Fragment, {
              children: [
                e === `apps` &&
                  (0, $.jsx)(je, {
                    appsRequiringConnection: O,
                    connectedApps: r,
                    importedPlugins: A,
                    isAppConnectPending: o,
                    onConnectApp: p,
                    onInstallPlugin: h,
                  }),
                e === `mcps` &&
                  (0, $.jsx)(Ne, { mcps: s, onAuthenticateMcp: _ }),
                e === `hooks` && (0, $.jsx)(Pe, { onOpenHooksSettings: g }),
              ],
            });
          return (0, $.jsx)(
            `div`,
            {
              id: Be[e],
              "aria-hidden": x === `dialog` ? !t : void 0,
              "aria-label": S.formatMessage(
                {
                  id: `externalAgentImport.setupDialog.panelAriaLabel.v3`,
                  defaultMessage: `{tab, select, apps {Imported plugins requiring setup} mcps {Imported MCPs requiring authentication} other {Imported hooks requiring review}}`,
                  description: `Accessible label for the selected imported setup panel`,
                },
                { tab: e },
              ),
              className: c(
                `flex min-h-0 flex-1 flex-col`,
                x === `dialog` && `col-start-1 row-start-1`,
                x === `dialog` && !t && `invisible`,
              ),
              inert: x === `dialog` ? !t : void 0,
              role: `tabpanel`,
              tabIndex: t ? 0 : -1,
              children:
                n === 0
                  ? (0, $.jsx)(Ie, {
                      status: i === `ready` ? `empty` : i,
                      tab: e,
                      onRetry: v,
                    })
                  : x === `dialog`
                    ? (0, $.jsx)(M, {
                        className: `relative min-h-0 flex-1`,
                        fadeClassName: `inset-x-5`,
                        scrollClassName: `h-full overflow-y-auto px-5 pb-1`,
                        children: a,
                      })
                    : a,
            },
            e,
          );
        }),
        (t[88] = z),
        (t[89] = r),
        (t[90] = S),
        (t[91] = o),
        (t[92] = R),
        (t[93] = s),
        (t[94] = _),
        (t[95] = p),
        (t[96] = h),
        (t[97] = g),
        (t[98] = v),
        (t[99] = O),
        (t[100] = A),
        (t[101] = u),
        (t[102] = x),
        (t[103] = e))
      : (e = t[103]),
      (ue = Y.map(e)),
      (t[71] = z),
      (t[72] = r),
      (t[73] = S),
      (t[74] = o),
      (t[75] = R),
      (t[76] = s),
      (t[77] = _),
      (t[78] = p),
      (t[79] = h),
      (t[80] = g),
      (t[81] = v),
      (t[82] = O),
      (t[83] = A),
      (t[84] = Y),
      (t[85] = u),
      (t[86] = x),
      (t[87] = ue));
  } else ue = t[87];
  let X;
  t[104] !== le || t[105] !== ue
    ? ((X = (0, $.jsx)(`div`, { className: le, children: ue })),
      (t[104] = le),
      (t[105] = ue),
      (t[106] = X))
    : (X = t[106]);
  let Z;
  return (
    t[107] !== J || t[108] !== X
      ? ((Z = (0, $.jsxs)($.Fragment, { children: [J, X] })),
        (t[107] = J),
        (t[108] = X),
        (t[109] = Z))
      : (Z = t[109]),
    Z
  );
}
function Ae(e) {
  let { id: t } = e;
  return t;
}
function je(e) {
  let t = (0, Q.c)(8),
    {
      appsRequiringConnection: n,
      connectedApps: r,
      importedPlugins: i,
      isAppConnectPending: a,
      onConnectApp: o,
      onInstallPlugin: s,
    } = e,
    c = b(),
    l;
  if (
    t[0] !== n ||
    t[1] !== r ||
    t[2] !== i ||
    t[3] !== c ||
    t[4] !== a ||
    t[5] !== o ||
    t[6] !== s
  ) {
    let e = [
      ...i.map((e) => {
        let { app: t, plugin: n } = e;
        return {
          action: `install`,
          app: t,
          key: `plugin:${n.plugin.id}`,
          onInstallApp: async () => {
            s(n, t);
          },
        };
      }),
      ...[...n.map(Me), ...r].map((e) => ({
        action: `connect`,
        app: e,
        key: `app:${e.id}`,
        onInstallApp: async () => {
          await o(e);
        },
      })),
    ];
    ((l = (0, $.jsx)($.Fragment, {
      children: e.map((e) => {
        let { action: t, app: n, key: r, onInstallApp: i } = e,
          o = a(n.id),
          s = t === `install` ? { ...n, isAccessible: !1 } : n;
        return (0, $.jsx)(
          Te,
          {
            app:
              s.description == null
                ? {
                    ...s,
                    description: c.formatMessage({
                      id: `externalAgentImport.setupDialog.apps.fallbackDescription`,
                      defaultMessage: `Imported from another AI app`,
                      description: `Fallback description for an app imported from another AI app`,
                    }),
                  }
                : s,
            cardIconContainerVariant: `outline`,
            installActionDisabled: t === `install` && o,
            installActionType: t,
            installActionLabel:
              t === `install`
                ? c.formatMessage({
                    id: `externalAgentImport.setupDialog.installPluginAction`,
                    defaultMessage: `Install`,
                    description: `Button label for installing a plugin matched to an imported app`,
                  })
                : void 0,
            installedStateAction: `toggle`,
            isConnectingApp: o,
            manageAction: `menu`,
            presentation: `row`,
            updatingAppId: null,
            onInstallApp: i,
          },
          r,
        );
      }),
    })),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = c),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = l));
  } else l = t[7];
  return l;
}
function Me(e) {
  return { ...e, isAccessible: !1 };
}
function Ne(e) {
  let t = (0, Q.c)(7),
    { mcps: n, onAuthenticateMcp: r } = e,
    i;
  if (t[0] !== n || t[1] !== r) {
    let e;
    (t[3] === r
      ? (e = t[4])
      : ((e = (e) =>
          (0, $.jsx)(
            Fe,
            {
              action: `authenticate`,
              description: (0, $.jsx)(m, {
                id: `externalAgentImport.setupDialog.mcps.description`,
                defaultMessage: `Authentication is required before this MCP server can be used`,
                description: `Description for an imported MCP server that requires authentication`,
              }),
              icon: (0, $.jsx)(me, {
                "aria-hidden": `true`,
                className: `icon-base text-secondary`,
              }),
              label: e,
              onAction: () => {
                r(e);
              },
            },
            e,
          )),
        (t[3] = r),
        (t[4] = e)),
      (i = n.map(e)),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i));
  } else i = t[2];
  let a;
  return (
    t[5] === i
      ? (a = t[6])
      : ((a = (0, $.jsx)($.Fragment, { children: i })), (t[5] = i), (t[6] = a)),
    a
  );
}
function Pe(e) {
  let t = (0, Q.c)(7),
    { onOpenHooksSettings: n } = e,
    r = b(),
    i,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, $.jsx)(m, {
        id: `externalAgentImport.setupDialog.hooks.description.v3`,
        defaultMessage: `Review imported hooks before allowing them to run`,
        description: `Description for the imported hooks review action`,
      })),
      (a = (0, $.jsx)(d, {
        className: `text-secondary`,
        asset: x,
        "aria-hidden": `true`,
      })),
      (t[0] = i),
      (t[1] = a))
    : ((i = t[0]), (a = t[1]));
  let o;
  t[2] === r
    ? (o = t[3])
    : ((o = r.formatMessage({
        id: `externalAgentImport.setupDialog.hooks.label`,
        defaultMessage: `Imported hooks`,
        description: `Label for the imported hooks review action`,
      })),
      (t[2] = r),
      (t[3] = o));
  let s;
  return (
    t[4] !== n || t[5] !== o
      ? ((s = (0, $.jsx)(Fe, {
          action: `openSettings`,
          description: i,
          icon: a,
          label: o,
          onAction: n,
        })),
        (t[4] = n),
        (t[5] = o),
        (t[6] = s))
      : (s = t[6]),
    s
  );
}
function Fe(e) {
  let t = (0, Q.c)(23),
    { action: n, description: r, icon: i, label: a, onAction: o } = e,
    s = b(),
    c;
  t[0] === i
    ? (c = t[1])
    : ((c = (0, $.jsx)(`span`, {
        className: `flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-default bg-surface`,
        children: i,
      })),
      (t[0] = i),
      (t[1] = c));
  let l;
  t[2] === a
    ? (l = t[3])
    : ((l = (0, $.jsx)(`div`, {
        className: `truncate text-sm font-medium text-default`,
        children: a,
      })),
      (t[2] = a),
      (t[3] = l));
  let u;
  t[4] === r
    ? (u = t[5])
    : ((u = (0, $.jsx)(`div`, {
        className: `truncate text-xs leading-4 text-secondary`,
        children: r,
      })),
      (t[4] = r),
      (t[5] = u));
  let d;
  t[6] !== l || t[7] !== u
    ? ((d = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 flex-col gap-0.5`,
        children: [l, u],
      })),
      (t[6] = l),
      (t[7] = u),
      (t[8] = d))
    : (d = t[8]);
  let p;
  t[9] !== n || t[10] !== s || t[11] !== a
    ? ((p = s.formatMessage(
        {
          id: `externalAgentImport.setupDialog.actionAriaLabel.v3`,
          defaultMessage: `{action, select, authenticate {Authenticate {name}} connect {Connect {name}} other {Open settings for {name}}}`,
          description: `Accessible label for an action on a named imported app, MCP server, or hook group`,
        },
        { action: n, name: a },
      )),
      (t[9] = n),
      (t[10] = s),
      (t[11] = a),
      (t[12] = p))
    : (p = t[12]);
  let h;
  t[13] === n
    ? (h = t[14])
    : ((h = (0, $.jsx)(m, {
        id: `externalAgentImport.setupDialog.action.v3`,
        defaultMessage: `{action, select, authenticate {Authenticate} connect {Connect} other {Open settings}}`,
        description: `Button label for an imported app, MCP server, or hook group action`,
        values: { action: n },
      })),
      (t[13] = n),
      (t[14] = h));
  let g;
  t[15] !== o || t[16] !== p || t[17] !== h
    ? ((g = (0, $.jsx)(f, {
        "aria-label": p,
        className: `shrink-0`,
        color: `outline`,
        size: `medium`,
        onClick: o,
        children: h,
      })),
      (t[15] = o),
      (t[16] = p),
      (t[17] = h),
      (t[18] = g))
    : (g = t[18]);
  let _;
  return (
    t[19] !== c || t[20] !== d || t[21] !== g
      ? ((_ = (0, $.jsxs)(`div`, {
          className: `flex items-center gap-3 py-2`,
          children: [c, d, g],
        })),
        (t[19] = c),
        (t[20] = d),
        (t[21] = g),
        (t[22] = _))
      : (_ = t[22]),
    _
  );
}
function Ie(e) {
  let t = (0, Q.c)(18),
    { status: n, tab: r, onRetry: i } = e,
    a = n === `loading` ? `polite` : void 0,
    s = n === `error` ? `alert` : void 0,
    c;
  t[0] === n
    ? (c = t[1])
    : ((c = n === `loading` && (0, $.jsx)(o, { className: `icon-sm` })),
      (t[0] = n),
      (t[1] = c));
  let l;
  t[2] === n
    ? (l = t[3])
    : ((l =
        n === `error` &&
        (0, $.jsx)(d, {
          className: `text-secondary`,
          asset: h,
          "aria-hidden": `true`,
        })),
      (t[2] = n),
      (t[3] = l));
  let u;
  t[4] !== n || t[5] !== r
    ? ((u = (0, $.jsx)(m, {
        id: `externalAgentImport.setupDialog.status.v3`,
        defaultMessage: `{status, select, loading {{tab, select, apps {Loading imported plugins…} mcps {Loading imported MCPs…} other {Loading imported hooks…}}} error {{tab, select, apps {Imported plugins couldn't be fully checked} mcps {Imported MCPs couldn't be fully checked} other {Imported hooks couldn't be fully checked}}} other {{tab, select, apps {No imported plugins need setup} mcps {No imported MCPs need authentication} other {No imported hooks need review}}}}`,
        description: `Status message for the selected imported setup category`,
        values: { status: n, tab: r },
      })),
      (t[4] = n),
      (t[5] = r),
      (t[6] = u))
    : (u = t[6]);
  let p;
  t[7] !== i || t[8] !== n || t[9] !== r
    ? ((p =
        n === `error` &&
        (0, $.jsx)(f, {
          color: `outline`,
          size: `medium`,
          onClick: () => i(r),
          children: (0, $.jsx)(m, {
            id: `externalAgentImport.setupDialog.retry`,
            defaultMessage: `Retry`,
            description: `Button to retry loading imported setup items`,
          }),
        })),
      (t[7] = i),
      (t[8] = n),
      (t[9] = r),
      (t[10] = p))
    : (p = t[10]);
  let g;
  return (
    t[11] !== a ||
    t[12] !== s ||
    t[13] !== c ||
    t[14] !== l ||
    t[15] !== u ||
    t[16] !== p
      ? ((g = (0, $.jsxs)(`div`, {
          "aria-live": a,
          className: `flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-5 pb-5 text-center text-sm text-secondary`,
          role: s,
          children: [c, l, u, p],
        })),
        (t[11] = a),
        (t[12] = s),
        (t[13] = c),
        (t[14] = l),
        (t[15] = u),
        (t[16] = p),
        (t[17] = g))
      : (g = t[17]),
    g
  );
}
var Q, Le, $, Re, ze, Be, Ve, He;
function Ue() {
  return (Ue = e(() => {
    ((Q = H()),
      a(),
      i(),
      w(),
      (Le = P()),
      g(),
      _(),
      U(),
      D(),
      y(),
      W(),
      l(),
      X(),
      q(),
      we(),
      he(),
      ($ = R()),
      (Re = `min(720px, calc(100dvh / var(--codex-window-zoom) - 64px))`),
      (ze = `min(480px, calc(100dvh / var(--codex-window-zoom) - 64px))`),
      (Be = {
        apps: `external-agent-import-setup-apps-panel`,
        hooks: `external-agent-import-setup-hooks-panel`,
        mcps: `external-agent-import-setup-mcps-panel`,
      }),
      (Ve = [`apps`, `mcps`, `hooks`]),
      (He = [`apps`, `mcps`]));
  }))();
}
function We(e) {
  let n = (0, Ge.c)(71),
    {
      hardRefetchAppsList: i,
      hasImportedMcpServers: a,
      hostId: o,
      onBeforeNavigate: c,
      retryImportHistories: l,
      retryImportedApps: u,
      retryMcpServerStatuses: d,
      surface: f,
    } = e,
    p = f === void 0 ? ae.CODEX_PLUGIN_MARKETPLACE_SURFACE_CONNECTOR_SETUP : f,
    m = ie(s),
    h = re(),
    g = ee(),
    { installPlugin: _, status: y } = ue(),
    b = G(te),
    x;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = { enabled: !1 }), (n[0] = x))
    : (x = n[0]);
  let { data: C } = j(ce, o, x),
    w;
  n[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = new Map()), (n[1] = w))
    : (w = n[1]);
  let T = (0, Ke.useRef)(w),
    E = (0, Ke.useRef)(!0),
    D;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = []), (n[2] = D))
    : (D = n[2]);
  let [O, k] = (0, Ke.useState)(D),
    A;
  n[3] !== m || n[4] !== p
    ? ((A = (e) => {
        (k((t) =>
          t.some((t) => {
            let { app: n } = t;
            return n.id === e.id;
          })
            ? t
            : [...t, { app: e, installed: !1, pluginId: null }],
        ),
          t(m, v, {
            action: ne.CODEX_PLUGIN_ACTION_TYPE_OPEN_CONNECTOR_SETUP,
            connectorId: e.id,
            result: r.CODEX_PLUGIN_ACTION_RESULT_INITIATED,
            source: F.CODEX_PLUGIN_SOURCE_EXTERNAL_AGENT_IMPORT,
            surface: p,
          }));
      }),
      (n[3] = m),
      (n[4] = p),
      (n[5] = A))
    : (A = n[5]);
  let M;
  n[6] !== o || n[7] !== A
    ? ((M = { hostId: o, onConnectStarted: A }),
      (n[6] = o),
      (n[7] = A),
      (n[8] = M))
    : (M = n[8]);
  let {
      clearConnectingApp: N,
      connectingApp: P,
      handleAppConnectOAuthStarted: I,
      handleConnectApp: L,
      isAppConnectPending: R,
    } = ve(M),
    z;
  n[9] !== a || n[10] !== l || n[11] !== u || n[12] !== d
    ? ((z = (e) => {
        switch (e) {
          case `apps`:
            u();
            return;
          case `mcps`:
            (l(), a && d());
            return;
          case `hooks`:
            l();
            return;
        }
      }),
      (n[9] = a),
      (n[10] = l),
      (n[11] = u),
      (n[12] = d),
      (n[13] = z))
    : (z = n[13]);
  let B = z,
    H;
  n[14] !== o || n[15] !== h || n[16] !== c || n[17] !== m
    ? ((H = (e) => {
        (se(m, o), c?.(), h(e));
      }),
      (n[14] = o),
      (n[15] = h),
      (n[16] = c),
      (n[17] = m),
      (n[18] = H))
    : (H = n[18]);
  let U = H,
    W;
  n[19] !== o || n[20] !== m
    ? ((W = async (e) => {
        let t = T.current.get(e);
        if (t !== void 0) {
          t != null &&
            ge({
              href: t,
              initiator: `open_in_browser_bridge`,
              openTarget: `external-browser`,
            });
          return;
        }
        T.current.set(e, null);
        try {
          let { authorizationUrl: t } = await S(m, o).sendRequest(
            `mcpServer/oauth/login`,
            { name: e },
          );
          t != null &&
            (T.current.set(e, t),
            ge({
              href: t,
              initiator: `open_in_browser_bridge`,
              openTarget: `external-browser`,
            }));
        } catch (t) {
          let n = t;
          (T.current.delete(e),
            V.error(`Failed to start login for imported MCP server`, {
              safe: { hostId: o },
              sensitive: { error: n, serverName: e },
            }));
        }
      }),
      (n[19] = o),
      (n[20] = m),
      (n[21] = W))
    : (W = n[21]);
  let K = W,
    q;
  n[22] !== o || n[23] !== b || n[24] !== g
    ? ((q = () => {
        if (b == null || !T.current.has(b.name)) return;
        let e = T.current.get(b.name);
        ((b.success || e == null) && T.current.delete(b.name),
          b.success && g.invalidateQueries({ queryKey: [...oe, o] }));
      }),
      (n[22] = o),
      (n[23] = b),
      (n[24] = g),
      (n[25] = q))
    : (q = n[25]);
  let J = (0, Ke.useEffectEvent)(q),
    Y;
  n[26] !== J || n[27] !== o || n[28] !== b?.hostId
    ? ((Y = () => {
        if (E.current) {
          E.current = !1;
          return;
        }
        b?.hostId === o && J();
      }),
      (n[26] = J),
      (n[27] = o),
      (n[28] = b?.hostId),
      (n[29] = Y))
    : (Y = n[29]);
  let de;
  (n[30] !== o || n[31] !== b
    ? ((de = [o, b]), (n[30] = o), (n[31] = b), (n[32] = de))
    : (de = n[32]),
    (0, Ke.useEffect)(Y, de));
  let X;
  if (n[33] !== O || n[34] !== C) {
    let e;
    (n[36] === C
      ? (e = n[37])
      : ((e = (e) => {
          let { app: t, installed: n, pluginId: r } = e;
          if (r != null && !n) return [];
          let i = C?.find((e) => {
            let { id: n, isAccessible: r } = e;
            return n === t.id && r;
          });
          return i == null ? [] : [i];
        }),
        (n[36] = C),
        (n[37] = e)),
      (X = O.flatMap(e)),
      (n[33] = O),
      (n[34] = C),
      (n[35] = X));
  } else X = n[35];
  let Z;
  n[38] !== i || n[39] !== o || n[40] !== g
    ? ((Z = async () => {
        try {
          await be({ hostId: o, queryClient: g, refreshAppsList: i });
        } catch {}
      }),
      (n[38] = i),
      (n[39] = o),
      (n[40] = g),
      (n[41] = Z))
    : (Z = n[41]);
  let fe;
  n[42] !== o || n[43] !== _ || n[44] !== y || n[45] !== p
    ? ((fe = (e, t) => {
        (y?.hostId !== o || y.pluginId !== e.plugin.id) &&
          (k((n) =>
            n.some((e) => {
              let { app: n } = e;
              return n.id === t.id;
            })
              ? n
              : [...n, { app: t, installed: !1, pluginId: e.plugin.id }],
          ),
          _(e, {
            hostId: o,
            marketplaceAnalytics: {
              source: F.CODEX_PLUGIN_SOURCE_EXTERNAL_AGENT_IMPORT,
              surface: p,
            },
            onSuccess: () => {
              k((n) =>
                n.map((n) =>
                  n.app.id === t.id && n.pluginId === e.plugin.id
                    ? { ...n, installed: !0 }
                    : n,
                ),
              );
            },
            source: F.CODEX_PLUGIN_SOURCE_EXTERNAL_AGENT_IMPORT,
          }) ||
            k((e) =>
              e.filter((e) => {
                let { app: n } = e;
                return n.id !== t.id;
              }),
            ));
      }),
      (n[42] = o),
      (n[43] = _),
      (n[44] = y),
      (n[45] = p),
      (n[46] = fe))
    : (fe = n[46]);
  let pe;
  n[47] !== o || n[48] !== U
    ? ((pe = () => {
        U(Ce({ hostId: o }));
      }),
      (n[47] = o),
      (n[48] = U),
      (n[49] = pe))
    : (pe = n[49]);
  let me;
  n[50] === U
    ? (me = n[51])
    : ((me = () => {
        U(le);
      }),
      (n[50] = U),
      (n[51] = me));
  let he;
  n[52] !== O ||
  n[53] !== o ||
  n[54] !== R ||
  n[55] !== y?.hostId ||
  n[56] !== y?.pluginId
    ? ((he = (e) =>
        R(e) ||
        O.some((t) => {
          let { app: n, pluginId: r } = t;
          return (
            n.id === e && r != null && y?.hostId === o && y?.pluginId === r
          );
        })),
      (n[52] = O),
      (n[53] = o),
      (n[54] = R),
      (n[55] = y?.hostId),
      (n[56] = y?.pluginId),
      (n[57] = he))
    : (he = n[57]);
  let _e;
  return (
    n[58] !== N ||
    n[59] !== P ||
    n[60] !== I ||
    n[61] !== K ||
    n[62] !== L ||
    n[63] !== B ||
    n[64] !== X ||
    n[65] !== Z ||
    n[66] !== fe ||
    n[67] !== pe ||
    n[68] !== me ||
    n[69] !== he
      ? ((_e = {
          clearConnectingApp: N,
          connectedApps: X,
          connectingApp: P,
          handleAppConnectOAuthStarted: I,
          handleAppConnected: Z,
          handleAuthenticateMcp: K,
          handleConnectApp: L,
          handleInstallPlugin: fe,
          handleOpenHooksSettings: pe,
          handleOpenImportSettings: me,
          handleRetry: B,
          isAppConnectPending: he,
        }),
        (n[58] = N),
        (n[59] = P),
        (n[60] = I),
        (n[61] = K),
        (n[62] = L),
        (n[63] = B),
        (n[64] = X),
        (n[65] = Z),
        (n[66] = fe),
        (n[67] = pe),
        (n[68] = me),
        (n[69] = he),
        (n[70] = _e))
      : (_e = n[70]),
    _e
  );
}
var Ge, Ke;
function qe() {
  return (qe = e(() => {
    ((Ge = H()),
      p(),
      I(),
      B(),
      z(),
      (Ke = P()),
      E(),
      T(),
      O(),
      xe(),
      fe(),
      J(),
      pe(),
      ye(),
      k(),
      K(),
      u(),
      Se(),
      Y(),
      N(),
      _e());
  }))();
}
export { De as a, Ee as i, We as n, Ue as o, ke as r, qe as t };
//# sourceMappingURL=use-external-agent-import-setup-actions-a851b347b5fc.js.map
