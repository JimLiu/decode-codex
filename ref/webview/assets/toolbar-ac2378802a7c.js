import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  Din as n,
  Hcn as r,
  LE as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  QT as l,
  RE as u,
  Rin as d,
  Rrt as f,
  Ucn as p,
  XT as m,
  Y5t as h,
  cC as g,
  eA as _,
  eln as v,
  i6 as y,
  i7t as b,
  oC as x,
  pC as S,
  sfn as C,
  vtt as w,
  zrt as T,
} from "./app-shared-122c56612a72.js";
import {
  GD as E,
  Uz as D,
  WD as O,
  Wz as k,
  aO as A,
  sO as j,
} from "./app-initial-69cd8dbddec5.js";
import { n as M, t as N } from "./cloud-settings-toolbar-b30e7b31d1b6.js";
function P(e) {
  let t = (0, F.c)(22),
    n,
    i;
  t[0] === e
    ? ((n = t[1]), (i = t[2]))
    : (({ selectedTab: i, ...n } = e), (t[0] = e), (t[1] = n), (t[2] = i));
  let a;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, I.jsx)(O, { slug: `codex-cloud` })), (t[3] = a))
    : (a = t[3]);
  let s = i !== `environments` && `invisible`,
    c;
  t[4] === s
    ? (c = t[5])
    : ((c = r(`col-start-1 row-start-1`, s)), (t[4] = s), (t[5] = c));
  let l = i !== `environments`,
    u;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, I.jsx)(o, {
        id: `settings.codexCloud.description`,
        defaultMessage: `Set up cloud environments with the repositories, tools, and settings Codex needs to work on your projects`,
        description: `Purpose of Codex Cloud environments, which configure the repositories, tools, and settings available to Codex`,
      })),
      (t[6] = u))
    : (u = t[6]);
  let d;
  t[7] !== c || t[8] !== l
    ? ((d = (0, I.jsx)(`div`, { className: c, "aria-hidden": l, children: u })),
      (t[7] = c),
      (t[8] = l),
      (t[9] = d))
    : (d = t[9]);
  let f = i !== `personal-vault` && `invisible`,
    p;
  t[10] === f
    ? (p = t[11])
    : ((p = r(`col-start-1 row-start-1`, f)), (t[10] = f), (t[11] = p));
  let m = i !== `personal-vault`,
    h;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, I.jsx)(o, {
        id: `personalVault.description`,
        defaultMessage: `Save your own environment variables and network secrets for cloud environments in this workspace`,
        description: `Purpose of the personal vault, whose entries belong to the signed-in user in the current workspace`,
      })),
      (t[12] = h))
    : (h = t[12]);
  let g;
  t[13] !== p || t[14] !== m
    ? ((g = (0, I.jsx)(`div`, { className: p, "aria-hidden": m, children: h })),
      (t[13] = p),
      (t[14] = m),
      (t[15] = g))
    : (g = t[15]);
  let _;
  t[16] !== g || t[17] !== d
    ? ((_ = (0, I.jsxs)(`div`, { className: `grid`, children: [d, g] })),
      (t[16] = g),
      (t[17] = d),
      (t[18] = _))
    : (_ = t[18]);
  let v;
  return (
    t[19] !== n || t[20] !== _
      ? ((v = (0, I.jsx)(A, { ...n, title: a, subtitle: _ })),
        (t[19] = n),
        (t[20] = _),
        (t[21] = v))
      : (v = t[21]),
    v
  );
}
var F, I;
function L() {
  return (L = e(() => {
    ((F = C()), p(), s(), j(), E(), (I = v()));
  }))();
}
function R(e) {
  let t = (0, B.c)(13),
    { items: n, moreLabel: r } = e;
  if (n.length === 0) return null;
  let i;
  t[0] === n ? (i = t[1]) : ((i = n.map(z)), (t[0] = n), (t[1] = i));
  let a;
  t[2] === i
    ? (a = t[3])
    : ((a = (0, V.jsx)(`ul`, {
        className: `flex flex-col gap-1`,
        tabIndex: 0,
        children: i,
      })),
      (t[2] = i),
      (t[3] = a));
  let o;
  t[4] === n[0].name
    ? (o = t[5])
    : ((o = (0, V.jsx)(`span`, { className: `truncate`, children: n[0].name })),
      (t[4] = n[0].name),
      (t[5] = o));
  let s;
  t[6] !== n.length || t[7] !== r
    ? ((s =
        n.length > 1
          ? (0, V.jsx)(`span`, { className: `shrink-0`, children: r })
          : null),
      (t[6] = n.length),
      (t[7] = r),
      (t[8] = s))
    : (s = t[8]);
  let c;
  return (
    t[9] !== a || t[10] !== o || t[11] !== s
      ? ((c = (0, V.jsxs)(m, {
          className: `flex max-w-full min-w-0 items-center gap-2 text-xs font-normal text-secondary select-none`,
          triggerAsChild: !1,
          closeOnTriggerClick: !1,
          interactive: !0,
          keyboardNavigation: !0,
          scaleAvailableSizeWithZoom: !0,
          scrollable: !0,
          tooltipContent: a,
          children: [o, s],
        })),
        (t[9] = a),
        (t[10] = o),
        (t[11] = s),
        (t[12] = c))
      : (c = t[12]),
    c
  );
}
function z(e) {
  let { id: t, name: n } = e;
  return (0, V.jsx)(`li`, { children: n }, t);
}
var B, V;
function H() {
  return (H = e(() => {
    ((B = C()), l(), (V = v()));
  }))();
}
function U(e) {
  let t = (0, W.c)(14),
    { children: n, search: r, selectedTab: i } = e,
    a = d(),
    s = b(),
    c;
  t[0] === a
    ? (c = t[1])
    : ((c = a.formatMessage({
        id: `settings.codexCloud.tabs`,
        defaultMessage: `Codex Cloud settings`,
        description: `Accessible label for the Codex Cloud settings tabs`,
      })),
      (t[0] = a),
      (t[1] = c));
  let l;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = {
        key: `environments`,
        name: (0, G.jsx)(o, {
          id: `settings.codexCloud.environments`,
          defaultMessage: `Environments`,
          description: `Tab showing Codex Cloud environments`,
        }),
      }),
      (t[2] = l))
    : (l = t[2]);
  let u;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = [
        l,
        {
          key: `personal-vault`,
          name: (0, G.jsx)(o, {
            id: `personalVault.title`,
            defaultMessage: `Personal vault`,
            description: `Settings destination for the signed-in user's cloud environment secrets`,
          }),
        },
      ]),
      (t[3] = u))
    : (u = t[3]);
  let f;
  t[4] === s
    ? (f = t[5])
    : ((f = (e) =>
        void s(
          e === `environments`
            ? `/settings/codex-cloud`
            : `/settings/codex-cloud?tab=personal-vault`,
        )),
      (t[4] = s),
      (t[5] = f));
  let p;
  t[6] !== i || t[7] !== c || t[8] !== f
    ? ((p = (0, G.jsx)(D, {
        ariaLabel: c,
        selectedKey: i,
        tabs: u,
        variant: `toolbar`,
        onSelect: f,
      })),
      (t[6] = i),
      (t[7] = c),
      (t[8] = f),
      (t[9] = p))
    : (p = t[9]);
  let m = r == null ? null : n,
    h;
  return (
    t[10] !== r || t[11] !== p || t[12] !== m
      ? ((h = (0, G.jsx)(N, {
          layout: `tabs`,
          search: r,
          navigation: p,
          children: m,
        })),
        (t[10] = r),
        (t[11] = p),
        (t[12] = m),
        (t[13] = h))
      : (h = t[13]),
    h
  );
}
var W, G;
function K() {
  return (K = e(() => {
    ((W = C()), s(), h(), k(), M(), (G = v()));
  }))();
}
function q(e) {
  let n = (0, J.c)(36),
    {
      signedIn: r,
      filter: s,
      searchQuery: c,
      importDisabled: l,
      onSearchQueryChange: u,
      onFilterChange: f,
      onImport: p,
      onAdd: m,
    } = e,
    h = s === void 0 ? `all` : s,
    _ = c === void 0 ? `` : c,
    v = l === void 0 || l,
    b = d(),
    S;
  n[0] !== b || n[1] !== u || n[2] !== _ || n[3] !== r
    ? ((S = r
        ? {
            id: `personal-vault-search`,
            inputRole: `searchbox`,
            label: b.formatMessage({
              id: `personalVault.search`,
              defaultMessage: `Search personal vault`,
              description: `Search personal vault entries by key`,
            }),
            placeholder: b.formatMessage({
              id: `personalVault.searchPlaceholder`,
              defaultMessage: `Search`,
              description: `Placeholder for searching personal vault keys`,
            }),
            searchQuery: _,
            onSearchQueryChange: (e) => u?.(e),
            disabled: u == null,
          }
        : null),
      (n[0] = b),
      (n[1] = u),
      (n[2] = _),
      (n[3] = r),
      (n[4] = S))
    : (S = n[4]);
  let C;
  n[5] === b
    ? (C = n[6])
    : ((C = b.formatMessage({
        id: `personalVault.filters`,
        defaultMessage: `Vault entry type`,
        description: `Accessible label for filters in the personal vault`,
      })),
      (n[5] = b),
      (n[6] = C));
  let w = f == null,
    E = X[h],
    D;
  n[7] === E
    ? (D = n[8])
    : ((D = (0, Y.jsx)(o, { ...E })), (n[7] = E), (n[8] = D));
  let O;
  n[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, Y.jsx)(y, {})), (n[9] = O))
    : (O = n[9]);
  let k;
  n[10] !== C || n[11] !== w || n[12] !== D
    ? ((k = (0, Y.jsxs)(a, {
        "aria-label": C,
        disabled: w,
        color: `outline`,
        size: `toolbar`,
        children: [D, O],
      })),
      (n[10] = C),
      (n[11] = w),
      (n[12] = D),
      (n[13] = k))
    : (k = n[13]);
  let A;
  n[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = [`all`, `not_sensitive`, `sensitive`]), (n[14] = A))
    : (A = n[14]);
  let j;
  n[15] === f
    ? (j = n[16])
    : ((j = A.map((e) =>
        (0, Y.jsx)(
          g.RadioItem,
          {
            value: e,
            onSelect: () => f?.(e),
            children: (0, Y.jsx)(o, { ...X[e] }),
          },
          e,
        ),
      )),
      (n[15] = f),
      (n[16] = j));
  let M;
  n[17] !== h || n[18] !== j
    ? ((M = (0, Y.jsx)(g.RadioGroup, { value: h, children: j })),
      (n[17] = h),
      (n[18] = j),
      (n[19] = M))
    : (M = n[19]);
  let N;
  n[20] !== k || n[21] !== M
    ? ((N = (0, Y.jsx)(x, { triggerButton: k, children: M })),
      (n[20] = k),
      (n[21] = M),
      (n[22] = N))
    : (N = n[22]);
  let P;
  n[23] !== v || n[24] !== p
    ? ((P =
        t?.localPersonalSecrets == null
          ? null
          : (0, Y.jsx)(a, {
              color: `secondary`,
              size: `toolbar`,
              disabled: v || p == null,
              onClick: p,
              children: (0, Y.jsx)(o, {
                id: `personalVault.importAction`,
                defaultMessage: `Import`,
                description: `Open the dialog for importing local environment variables into the personal vault`,
              }),
            })),
      (n[23] = v),
      (n[24] = p),
      (n[25] = P))
    : (P = n[25]);
  let F = m == null,
    I,
    L;
  n[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, Y.jsx)(i, { asset: T })),
      (L = (0, Y.jsx)(o, {
        id: `personalVault.addEntry`,
        defaultMessage: `Add`,
        description: `Open the form for adding a personal vault entry`,
      })),
      (n[26] = I),
      (n[27] = L))
    : ((I = n[26]), (L = n[27]));
  let R;
  n[28] !== m || n[29] !== F
    ? ((R = (0, Y.jsxs)(a, {
        color: `primary`,
        disabled: F,
        size: `toolbar`,
        onClick: m,
        children: [I, L],
      })),
      (n[28] = m),
      (n[29] = F),
      (n[30] = R))
    : (R = n[30]);
  let z;
  return (
    n[31] !== N || n[32] !== P || n[33] !== R || n[34] !== S
      ? ((z = (0, Y.jsxs)(U, {
          selectedTab: `personal-vault`,
          search: S,
          children: [N, P, R],
        })),
        (n[31] = N),
        (n[32] = P),
        (n[33] = R),
        (n[34] = S),
        (n[35] = z))
      : (z = n[35]),
    z
  );
}
var J, Y, X;
function Z() {
  return (Z = e(() => {
    ((J = C()),
      f(),
      s(),
      c(),
      S(),
      u(),
      w(),
      _(),
      K(),
      (Y = v()),
      (X = n({
        all: {
          id: `personalVault.filterAll`,
          defaultMessage: `All types`,
          description: `Show all personal vault entries`,
        },
        not_sensitive: {
          id: `personalVault.filterVariables`,
          defaultMessage: `Environment Variables`,
          description: `Show only ordinary environment variables in the personal vault`,
        },
        sensitive: {
          id: `personalVault.networkSecrets`,
          defaultMessage: `Network secrets`,
          description: `Personal vault entries substituted by the network proxy`,
        },
      })));
  }))();
}
export { R as a, L as c, K as i, Z as n, H as o, U as r, P as s, q as t };
//# sourceMappingURL=toolbar-ac2378802a7c.js.map
