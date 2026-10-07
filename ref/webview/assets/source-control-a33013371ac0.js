import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $4t as t,
  $ft as n,
  BH as r,
  Bc as i,
  D_ as a,
  GJt as o,
  Gjt as s,
  HNt as c,
  KJt as l,
  LE as u,
  Nin as d,
  O_ as f,
  Oin as p,
  PH as m,
  RE as h,
  Rin as g,
  Sa as _,
  UNt as v,
  Wjt as y,
  XH as b,
  YH as x,
  ZH as S,
  Zft as C,
  _7t as w,
  _a as ee,
  aa as te,
  ba as T,
  cC as E,
  ca as ne,
  cfn as re,
  da as ie,
  eU as D,
  eln as O,
  f7t as k,
  fa as ae,
  ga as oe,
  ha as se,
  ia as ce,
  k7t as le,
  la as ue,
  m7t as de,
  ma as fe,
  oa as pe,
  pC as me,
  pa as he,
  ra as ge,
  sa as A,
  sfn as j,
  ua as M,
  vYt as N,
  va as P,
  xa as F,
  y7t as I,
  ya as L,
  zc as _e,
} from "./app-shared-122c56612a72.js";
import {
  $In as ve,
  HIn as ye,
  J6 as be,
  OLt as xe,
  TZ as Se,
  d0t as R,
  kLt as Ce,
  p0t as we,
  q6 as Te,
  wZ as z,
} from "./app-initial-69cd8dbddec5.js";
import { Bl as Ee, Vl as De } from "./app-primary-1a9a7a89414a.js";
var B;
function V() {
  return (V = e(() => {
    (k(),
      n(),
      be(),
      r(),
      x(),
      l(),
      s(),
      (B = le(o, ({ cwd: e, hostId: t }, { get: n, queryClient: r }) => {
        let i = n(C),
          { data: a } = n(b, {
            accountId: S(t) ? i : null,
            hostId: t,
            roots: e == null ? [] : [e],
            productContext: `tpp`,
          }),
          o =
            a?.find(
              ({ plugin: e }) =>
                e.installed && e.name === `chatgpt-for-finance`,
            )?.plugin.remotePluginId ?? null;
        return {
          queryKey: [`plugins`, `financial-services-providers`, i, o],
          enabled: a != null && (o == null || i != null),
          queryFn: async ({ signal: e }) => {
            if (o == null) return [];
            let { plugin: t } = await r.fetchQuery(m(i, o, e, `tpp`));
            return t.dependencies == null
              ? (
                  await Promise.all(
                    (t.release.app_ids ?? []).map((e) =>
                      r.fetchQuery(Te(e, i, `tpp`)),
                    ),
                  )
                ).flatMap(({ plugin_id: e }) => (e == null ? [] : [e]))
              : t.dependencies.map(({ plugin_id: e }) => e);
          },
          retry: !1,
          staleTime: y.ONE_MINUTE,
        };
      })));
  }))();
}
function Oe(e) {
  let t = (0, U.c)(39),
    { cwd: n, hostId: r, disabledPluginIds: i, supported: a, onChange: o } = e,
    s = g(),
    c;
  t[0] === n
    ? (c = t[1])
    : ((c = n == null ? [] : [n]), (t[0] = n), (t[1] = c));
  let l;
  t[2] !== r || t[3] !== c
    ? ((l = { hostId: r, roots: c, productContext: `tpp` }),
      (t[2] = r),
      (t[3] = c),
      (t[4] = l))
    : (l = t[4]);
  let { data: u, isError: f, refetch: p } = D(l),
    m;
  t[5] !== n || t[6] !== r
    ? ((m = { cwd: n, hostId: r }), (t[5] = n), (t[6] = r), (t[7] = m))
    : (m = t[7]);
  let { data: h, isError: _, refetch: v } = w(B, m),
    y = f || _;
  if (u == null || h == null) {
    let e = y ? `error` : void 0,
      n;
    t[8] === y
      ? (n = t[9])
      : ((n = y
          ? (0, W.jsx)(d, {
              id: `composer.financialServices.loadError`,
              defaultMessage: `Couldn't load financial data providers`,
              description: `Error when the financial data picker cannot load installed plugins`,
            })
          : (0, W.jsx)(d, {
              id: `composer.financialServices.loading`,
              defaultMessage: `Loading financial data providers…`,
              description: `Loading status in the financial data picker`,
            })),
        (t[8] = y),
        (t[9] = n));
    let r;
    t[10] !== e || t[11] !== n
      ? ((r = (0, W.jsx)(E.Message, {
          compact: !0,
          role: `status`,
          tone: e,
          children: n,
        })),
        (t[10] = e),
        (t[11] = n),
        (t[12] = r))
      : (r = t[12]);
    let i;
    t[13] !== y || t[14] !== p || t[15] !== v
      ? ((i =
          y &&
          (0, W.jsx)(E.Item, {
            onSelect: (e) => {
              (e.preventDefault(), Promise.all([p(), v()]));
            },
            children: (0, W.jsx)(d, {
              id: `composer.financialServices.retry`,
              defaultMessage: `Try again`,
              description: `Retry loading installed financial data plugins`,
            }),
          })),
        (t[13] = y),
        (t[14] = p),
        (t[15] = v),
        (t[16] = i))
      : (i = t[16]);
    let a;
    return (
      t[17] !== r || t[18] !== i
        ? ((a = (0, W.jsxs)(W.Fragment, { children: [r, i] })),
          (t[17] = r),
          (t[18] = i),
          (t[19] = a))
        : (a = t[19]),
      a
    );
  }
  let b, x, S;
  if (
    t[20] !== i ||
    t[21] !== s ||
    t[22] !== o ||
    t[23] !== u ||
    t[24] !== h ||
    t[25] !== a
  ) {
    S = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let { builtIn: e, connected: n } = Ae(u, h);
      if (n.length === 0 && e.length === 0) {
        let e;
        (t[29] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, W.jsx)(E.Message, {
              compact: !0,
              role: `status`,
              children: (0, W.jsx)(d, {
                id: `composer.financialServices.noAvailableProviders`,
                defaultMessage: `No financial data providers available`,
                description: `Empty state when no financial data provider plugins are installed`,
              }),
            })),
            (t[29] = e))
          : (e = t[29]),
          (S = e));
        break bb0;
      }
      let r;
      t[30] === s
        ? (r = t[31])
        : ((r = s.formatMessage({
            id: `composer.financialServices.builtInData`,
            defaultMessage: `Built-in financial data`,
            description: `Label for the first-party financial data plugin switch and its included sources`,
          })),
          (t[30] = s),
          (t[31] = r));
      let c = r,
        l;
      (t[32] !== i || t[33] !== o || t[34] !== a
        ? ((l = (e) =>
            (0, W.jsx)(
              H,
              { provider: e, disabledPluginIds: i, supported: a, onChange: o },
              e.plugin.id,
            )),
          (t[32] = i),
          (t[33] = o),
          (t[34] = a),
          (t[35] = l))
        : (l = t[35]),
        (b = n.map(l)),
        (x =
          e.length > 0 &&
          (0, W.jsxs)(W.Fragment, {
            children: [
              n.length > 0 && (0, W.jsx)(E.Separator, {}),
              e.map((e) =>
                (0, W.jsx)(
                  H,
                  {
                    provider: e,
                    builtInLabel: c,
                    disabledPluginIds: i,
                    supported: a,
                    onChange: o,
                  },
                  e.plugin.id,
                ),
              ),
              (0, W.jsx)(`ul`, {
                "aria-label": c,
                className: `flex flex-col`,
                children: G.map(ke),
              }),
            ],
          })));
    }
    ((t[20] = i),
      (t[21] = s),
      (t[22] = o),
      (t[23] = u),
      (t[24] = h),
      (t[25] = a),
      (t[26] = b),
      (t[27] = x),
      (t[28] = S));
  } else ((b = t[26]), (x = t[27]), (S = t[28]));
  if (S !== Symbol.for(`react.early_return_sentinel`)) return S;
  let C;
  return (
    t[36] !== b || t[37] !== x
      ? ((C = (0, W.jsxs)(W.Fragment, { children: [b, x] })),
        (t[36] = b),
        (t[37] = x),
        (t[38] = C))
      : (C = t[38]),
    C
  );
}
function ke(e) {
  let { icon: t, label: n } = e;
  return (0, W.jsxs)(
    `li`,
    {
      className: `flex items-center gap-1.5 px-2 py-1 text-xs leading-4 text-secondary`,
      children: [(0, W.jsx)(u, { asset: t, className: `shrink-0` }), n],
    },
    n.props.id,
  );
}
function H(e) {
  let t = (0, U.c)(20),
    {
      provider: n,
      builtInLabel: r,
      disabledPluginIds: i,
      supported: a,
      onChange: o,
    } = e,
    { plugin: s, displayName: c, logoPath: l, logoDarkPath: d } = n,
    f;
  t[0] === s ? (f = t[1]) : ((f = s.enabled && !Se(s)), (t[0] = s), (t[1] = f));
  let p = f,
    m;
  t[2] !== i || t[3] !== p || t[4] !== s.id
    ? ((m = p && !i.includes(s.id)),
      (t[2] = i),
      (t[3] = p),
      (t[4] = s.id),
      (t[5] = m))
    : (m = t[5]);
  let h = m,
    g = r ?? c ?? s.name,
    _ = !a || !p,
    v;
  t[6] !== o || t[7] !== s.id
    ? ((v = (e) => o(s.id, e)), (t[6] = o), (t[7] = s.id), (t[8] = v))
    : (v = t[8]);
  let y;
  t[9] !== r || t[10] !== d || t[11] !== l || t[12] !== s.name
    ? ((y =
        r == null &&
        (0, W.jsx)(E.ItemIcon, {
          size: `xs`,
          children: (0, W.jsx)(xe, {
            alt: ``,
            className: `size-full object-contain`,
            knownAppId: s.name,
            logoUrl: l,
            logoDarkUrl: d,
            fallback: (0, W.jsx)(u, { asset: F }),
          }),
        })),
      (t[9] = r),
      (t[10] = d),
      (t[11] = l),
      (t[12] = s.name),
      (t[13] = y))
    : (y = t[13]);
  let b;
  return (
    t[14] !== h || t[15] !== g || t[16] !== _ || t[17] !== v || t[18] !== y
      ? ((b = (0, W.jsxs)(E.CheckboxItem, {
          checked: h,
          disabled: _,
          indicator: `switch`,
          onCheckedChange: v,
          children: [y, g],
        })),
        (t[14] = h),
        (t[15] = g),
        (t[16] = _),
        (t[17] = v),
        (t[18] = y),
        (t[19] = b))
      : (b = t[19]),
    b
  );
}
function Ae(e, t) {
  let n = [],
    r = [];
  for (let i of e)
    i.plugin.installed &&
      (i.plugin.name === `findata`
        ? r.push(i)
        : i.plugin.remotePluginId != null &&
          t.includes(i.plugin.remotePluginId) &&
          i.plugin.name !== `google-drive` &&
          i.plugin.name !== `sharepoint` &&
          n.push(i));
  return { connected: n, builtIn: r };
}
var U, W, G;
function K() {
  return (K = e(() => {
    ((U = j()),
      _(),
      T(),
      i(),
      P(),
      se(),
      he(),
      a(),
      ie(),
      ue(),
      A(),
      k(),
      p(),
      Ce(),
      me(),
      h(),
      z(),
      x(),
      V(),
      (W = O()),
      (G = [
        {
          icon: f,
          label: (0, W.jsx)(d, {
            id: `composer.financialServices.category.filings`,
            defaultMessage: `Company Filings`,
            description: `Informational source category included in built-in financial data`,
          }),
        },
        {
          icon: _e,
          label: (0, W.jsx)(d, {
            id: `composer.financialServices.category.financials`,
            defaultMessage: `Financials & KPIs`,
            description: `Informational source category included in built-in financial data`,
          }),
        },
        {
          icon: M,
          label: (0, W.jsx)(d, {
            id: `composer.financialServices.category.earnings`,
            defaultMessage: `Earnings Calls & Events`,
            description: `Informational source category included in built-in financial data`,
          }),
        },
        {
          icon: ne,
          label: (0, W.jsx)(d, {
            id: `composer.financialServices.category.presentations`,
            defaultMessage: `Investor Presentations`,
            description: `Informational source category included in built-in financial data`,
          }),
        },
        {
          icon: oe,
          label: (0, W.jsx)(d, {
            id: `composer.financialServices.category.prices`,
            defaultMessage: `Market Prices & Trading`,
            description: `Informational source category included in built-in financial data`,
          }),
        },
        {
          icon: L,
          label: (0, W.jsx)(d, {
            id: `composer.financialServices.category.estimates`,
            defaultMessage: `Analyst Estimates & Ratings`,
            description: `Informational source category included in built-in financial data`,
          }),
        },
        {
          icon: fe,
          label: (0, W.jsx)(d, {
            id: `composer.financialServices.category.news`,
            defaultMessage: `Company News`,
            description: `Informational source category included in built-in financial data`,
          }),
        },
        {
          icon: ae,
          label: (0, W.jsx)(d, {
            id: `composer.financialServices.category.ownership`,
            defaultMessage: `Ownership & Holdings`,
            description: `Informational source category included in built-in financial data`,
          }),
        },
        {
          icon: ee,
          label: (0, W.jsx)(d, {
            id: `composer.financialServices.category.letters`,
            defaultMessage: `Fund Letters`,
            description: `Informational source category included in built-in financial data`,
          }),
        },
      ]));
  }))();
}
function je(e) {
  let t = (0, q.c)(7),
    { providers: n, defaultOpen: r } = e,
    i = r !== void 0 && r,
    a = g(),
    [o, s] = (0, J.useState)(i),
    c;
  t[0] === a
    ? (c = t[1])
    : ((c = a.formatMessage({
        id: `composer.financialServices.financialData`,
        defaultMessage: `Financial data`,
        description: `Label for the financial data source picker in the task composer`,
      })),
      (t[0] = a),
      (t[1] = c));
  let l = c,
    u;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = { assets: { 16: pe, 20: ce } }), (t[2] = u))
    : (u = t[2]);
  let d;
  return (
    t[3] !== o || t[4] !== n || t[5] !== l
      ? ((d = (0, Y.jsx)(Ee, {
          "aria-label": l,
          contentMaxHeight: `available`,
          contentSurface: `opaque`,
          contentWidth: `menuWide`,
          foreground: `secondary`,
          iconSource: u,
          menuOpen: o,
          onOpenChange: s,
          tooltipContent: l,
          value: l,
          children: n,
        })),
        (t[3] = o),
        (t[4] = n),
        (t[5] = l),
        (t[6] = d))
      : (d = t[6]),
    d
  );
}
var q, J, Y;
function X() {
  return (X = e(() => {
    ((q = j()), te(), ge(), (J = re()), p(), De(), (Y = O()));
  }))();
}
function Me(e) {
  let n = (0, Z.c)(18),
    { cwd: r, hostId: i } = e,
    a = de(ye),
    o = w(c, i),
    s;
  n[0] !== i || n[1] !== o
    ? ((s = S(i) || t(o, `threadPluginSelection`)),
      (n[0] = i),
      (n[1] = o),
      (n[2] = s))
    : (s = n[2]);
  let l = s,
    u = I(R),
    d;
  n[3] === r
    ? (d = n[4])
    : ((d = r == null ? [] : [r]), (n[3] = r), (n[4] = d));
  let f;
  n[5] !== i || n[6] !== d
    ? ((f = { hostId: i, roots: d, productContext: `tpp` }),
      (n[5] = i),
      (n[6] = d),
      (n[7] = f))
    : (f = n[7]);
  let { data: p, isPending: m, isSuccess: h } = D(f);
  if (m || (h && !p?.some(Ne))) return null;
  let g;
  n[8] === u ? (g = n[9]) : ((g = u ?? []), (n[8] = u), (n[9] = g));
  let _;
  n[10] === a
    ? (_ = n[11])
    : ((_ = (e, t) => {
        a.set(R, (n) => {
          let r = n === void 0 ? [] : n;
          return t ? r.filter((t) => t !== e) : [...new Set([...r, e])];
        });
      }),
      (n[10] = a),
      (n[11] = _));
  let v;
  return (
    n[12] !== r || n[13] !== i || n[14] !== l || n[15] !== g || n[16] !== _
      ? ((v = (0, Q.jsx)(je, {
          providers: (0, Q.jsx)(Oe, {
            cwd: r,
            hostId: i,
            disabledPluginIds: g,
            supported: l,
            onChange: _,
          }),
        })),
        (n[12] = r),
        (n[13] = i),
        (n[14] = l),
        (n[15] = g),
        (n[16] = _),
        (n[17] = v))
      : (v = n[17]),
    v
  );
}
function Ne(e) {
  let { plugin: t } = e;
  return t.installed && t.name === `chatgpt-for-finance`;
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = j()), k(), N(), v(), we(), x(), ve(), K(), X(), (Q = O()));
  }))();
}
$();
export { Me as FinanceSourceControl };
//# sourceMappingURL=source-control-a33013371ac0.js.map
