const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./library-create-dialog-b4fb5fc76384.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Hcn as n,
  LE as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  Q3 as c,
  QT as l,
  Qun as u,
  RE as d,
  Rin as f,
  Rrt as p,
  T8 as m,
  TE as h,
  Ucn as g,
  XT as ee,
  _g as te,
  bg as _,
  cC as v,
  cfn as y,
  eln as b,
  f7t as x,
  m7t as ne,
  oC as re,
  pC as S,
  sfn as C,
  vg as ie,
  vtt as w,
  wE as T,
  y7t as ae,
  yg as oe,
  zrt as se,
} from "./app-shared-122c56612a72.js";
import {
  fSt as ce,
  lot as le,
  pSt as E,
  tot as ue,
} from "./app-initial-69cd8dbddec5.js";
import { n as D, t as de } from "./favorite-folders-e097d21259fe.js";
function fe(e) {
  let t = (0, k.c)(3),
    [n, r] = (0, A.useState)(!!e.open);
  e.open && !n && r(!0);
  let i;
  return (
    t[0] !== n || t[1] !== e
      ? ((i = n
          ? (0, j.jsx)(A.Suspense, {
              fallback: (0, j.jsx)(O, { ...e }),
              children: (0, j.jsx)(M, { ...e }),
            })
          : null),
        (t[0] = n),
        (t[1] = e),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function O(e) {
  let t = (0, k.c)(10),
    { open: n, onOpenChange: r, onCloseAutoFocus: i, failed: o } = e,
    s = o !== void 0 && o,
    c = !!n,
    l;
  t[0] === r ? (l = t[1]) : ((l = (e) => r?.(e)), (t[0] = r), (t[1] = l));
  let u;
  t[2] === s
    ? (u = t[3])
    : ((u = s
        ? (0, j.jsx)(a, {
            id: `library.favoriteFolder.createLoadError`,
            defaultMessage: `Couldn’t open New folder`,
            description: `Title when downloading the Favorites folder creation dialog failed after retrying`,
          })
        : (0, j.jsx)(a, {
            id: `library.favoriteFolder.createLoading`,
            defaultMessage: `Loading New folder…`,
            description: `Title while downloading the dismissible Favorites folder creation dialog`,
          })),
      (t[2] = s),
      (t[3] = u));
  let d;
  return (
    t[4] !== s || t[5] !== i || t[6] !== c || t[7] !== l || t[8] !== u
      ? ((d = (0, j.jsx)(ce, {
          open: c,
          onOpenChange: l,
          onCloseAutoFocus: i,
          failed: s,
          title: u,
        })),
        (t[4] = s),
        (t[5] = i),
        (t[6] = c),
        (t[7] = l),
        (t[8] = u),
        (t[9] = d))
      : (d = t[9]),
    d
  );
}
var k, A, j, M;
function N() {
  return (N = e(() => {
    ((k = C()),
      (A = y()),
      o(),
      E(),
      T(),
      (j = b()),
      t(),
      (M = h(
        async () =>
          (
            await u(
              async () => {
                let { CreateLibraryFolderDialog: e } = await import(
                  `./library-create-dialog-b4fb5fc76384.js`
                );
                return { CreateLibraryFolderDialog: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5]),
              import.meta.url,
            )
          ).CreateLibraryFolderDialog,
        {
          suspendToParent: !0,
          errorFallback: (e) => (0, j.jsx)(O, { ...e, failed: !0 }),
        },
      )));
  }))();
}
function pe(e) {
  let t = (0, F.c)(89),
    {
      className: o,
      appearance: s,
      visibility: c,
      isSaved: l,
      isBusy: u,
      isCheckingStatus: d,
      selectedFolderId: p,
      onToggleFavorite: m,
      onSelectFolder: h,
    } = e,
    g = s === void 0 ? `media-overlay` : s,
    _ = ne(ue),
    y = f(),
    [b, x] = (0, I.useState)(!1),
    [S, C] = (0, I.useState)(!1),
    [ie, w] = (0, I.useState)(!1),
    [T, ae] = (0, I.useState)(null),
    ce = (0, I.useRef)(null),
    le = (0, I.useRef)(null),
    E = u || d,
    D;
  t[0] === y
    ? (D = t[1])
    : ((D = y.formatMessage({
        id: `library.favoriteFolder.create`,
        defaultMessage: `Create folder`,
        description: `Button that opens the Library folder creation dialog for a saved item`,
      })),
      (t[0] = y),
      (t[1] = D));
  let O = D,
    k;
  if (d) {
    let e;
    (t[2] === y
      ? (e = t[3])
      : ((e = y.formatMessage({
          id: `library.favoriteFolder.checking`,
          defaultMessage: `Checking Favorites status`,
          description: `Accessible status for a bookmark while checking whether the item is already saved`,
        })),
        (t[2] = y),
        (t[3] = e)),
      (k = e));
  } else if (l) {
    let e;
    (t[4] === y
      ? (e = t[5])
      : ((e = y.formatMessage({
          id: `library.favoriteFolder.remove`,
          defaultMessage: `Remove from Favorites`,
          description: `Accessible label and tooltip for removing an item from Favorites`,
        })),
        (t[4] = y),
        (t[5] = e)),
      (k = e));
  } else {
    let e;
    (t[6] === y
      ? (e = t[7])
      : ((e = y.formatMessage({
          id: `library.favoriteFolder.add`,
          defaultMessage: `Add to Favorites`,
          description: `Accessible label for saving an item to Favorites and opening optional folder selection`,
        })),
        (t[6] = y),
        (t[7] = e)),
      (k = e));
  }
  let A;
  t[8] !== E || t[9] !== l || t[10] !== m
    ? ((A = () => {
        if (E) {
          x(!1);
          return;
        }
        (w(!0), x(!l), m());
      }),
      (t[8] = E),
      (t[9] = l),
      (t[10] = m),
      (t[11] = A))
    : (A = t[11]);
  let j = A,
    M;
  t[12] !== g || t[13] !== o || t[14] !== l || t[15] !== b || t[16] !== c
    ? ((M = n(
        `select-none`,
        c !== `always` && g !== `entity-header` && g !== `map-card` && !l && !b
          ? [
              `pointer-events-none opacity-0 pointer-coarse:pointer-events-auto pointer-coarse:opacity-100`,
              g === `product-card`
                ? `group-hover/product-card:pointer-events-auto group-hover/product-card:opacity-100 group-has-focus-visible/product-card:pointer-events-auto group-has-focus-visible/product-card:opacity-100`
                : `group-hover/generated-image-preview:pointer-events-auto group-hover/generated-image-preview:opacity-100 group-has-focus-visible/generated-image-preview:pointer-events-auto group-has-focus-visible/generated-image-preview:opacity-100`,
            ]
          : `pointer-events-auto`,
        o,
      )),
      (t[12] = g),
      (t[13] = o),
      (t[14] = l),
      (t[15] = b),
      (t[16] = c),
      (t[17] = M))
    : (M = t[17]);
  let N = b ? `open` : `closed`,
    pe = !l || b || ie ? !1 : void 0,
    P;
  t[18] === S
    ? (P = t[19])
    : ((P = (e) => {
        S && e.preventDefault();
      }),
      (t[18] = S),
      (t[19] = P));
  let R;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (e) => {
        e || (x(!1), w(!0));
      }),
      (t[20] = R))
    : (R = t[20]);
  let z;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (e) => {
        ((ce.current = e), ae(e?.closest(`.codex-dialog`) ?? null));
      }),
      (t[21] = z))
    : (z = t[21]);
  let ve = E || void 0,
    ye = (E && !b) || void 0,
    be = !l || b ? `menu` : void 0,
    xe = !l || b ? b : void 0,
    Se = _e[g],
    Ce,
    we,
    Te;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ce = () => w(!1)),
      (we = () => w(!1)),
      (Te = () => w(!1)),
      (t[22] = Ce),
      (t[23] = we),
      (t[24] = Te))
    : ((Ce = t[22]), (we = t[23]), (Te = t[24]));
  let B;
  t[25] === j
    ? (B = t[26])
    : ((B = (e) => {
        (e.preventDefault(), e.stopPropagation(), j());
      }),
      (t[25] = j),
      (t[26] = B));
  let V;
  t[27] !== E || t[28] !== l || t[29] !== j
    ? ((V = (e) => {
        e.nativeEvent.isComposing ||
          ([`Enter`, ` `, `ArrowDown`].includes(e.key) &&
            (e.preventDefault(),
            e.stopPropagation(),
            e.key === `ArrowDown` ? !E && !l && x(!0) : j()));
      }),
      (t[27] = E),
      (t[28] = l),
      (t[29] = j),
      (t[30] = V))
    : (V = t[30]);
  let Ee = l ? oe : te,
    H;
  t[31] === Ee
    ? (H = t[32])
    : ((H = (0, L.jsx)(r, { asset: Ee })), (t[31] = Ee), (t[32] = H));
  let U;
  t[33] !== l ||
  t[34] !== k ||
  t[35] !== ve ||
  t[36] !== ye ||
  t[37] !== be ||
  t[38] !== xe ||
  t[39] !== Se ||
  t[40] !== B ||
  t[41] !== V ||
  t[42] !== H
    ? ((U = (0, L.jsx)(i, {
        ref: z,
        "aria-label": k,
        "aria-busy": ve,
        "aria-disabled": ye,
        "aria-haspopup": be,
        "aria-expanded": xe,
        "aria-pressed": l,
        ...Se,
        onPointerEnter: Ce,
        onPointerLeave: we,
        onBlur: Te,
        onPointerDown: he,
        onClick: B,
        onKeyDown: V,
        children: H,
      })),
      (t[33] = l),
      (t[34] = k),
      (t[35] = ve),
      (t[36] = ye),
      (t[37] = be),
      (t[38] = xe),
      (t[39] = Se),
      (t[40] = B),
      (t[41] = V),
      (t[42] = H),
      (t[43] = U))
    : (U = t[43]);
  let De;
  t[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((De = (0, L.jsx)(`span`, {
        className: `text-sm font-semibold`,
        children: (0, L.jsx)(a, {
          id: `library.favoriteFolder.title`,
          defaultMessage: `Add to folder`,
          description: `Heading in the optional Library folder menu after saving an item to Favorites`,
        }),
      })),
      (t[44] = De))
    : (De = t[44]);
  let Oe, ke;
  t[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Oe = () => {
        (x(!1), C(!0));
      }),
      (ke = (0, L.jsx)(r, { asset: se })),
      (t[45] = Oe),
      (t[46] = ke))
    : ((Oe = t[45]), (ke = t[46]));
  let W;
  t[47] !== E || t[48] !== O
    ? ((W = (0, L.jsx)(i, {
        ref: le,
        "aria-label": O,
        color: `ghostActive`,
        size: `menuRow`,
        uniform: !0,
        disabled: E,
        onClick: Oe,
        children: ke,
      })),
      (t[47] = E),
      (t[48] = O),
      (t[49] = W))
    : (W = t[49]);
  let G;
  t[50] !== E || t[51] !== W
    ? ((G = (0, L.jsx)(v.ItemSlot, { asChild: !0, disabled: E, children: W })),
      (t[50] = E),
      (t[51] = W),
      (t[52] = G))
    : (G = t[52]);
  let K;
  t[53] !== O || t[54] !== G
    ? ((K = (0, L.jsxs)(`div`, {
        className: `flex h-9 shrink-0 items-center justify-between gap-2 px-3`,
        children: [
          De,
          (0, L.jsx)(ee, {
            cloneCustomTrigger: !0,
            tooltipContent: O,
            children: G,
          }),
        ],
      })),
      (t[53] = O),
      (t[54] = G),
      (t[55] = K))
    : (K = t[55]);
  let Ae;
  t[56] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ae = () => le.current?.focus()), (t[56] = Ae))
    : (Ae = t[56]);
  let q;
  t[57] !== E || t[58] !== h || t[59] !== p
    ? ((q = (0, L.jsx)(`div`, {
        className: `min-h-0 overflow-y-auto overscroll-contain pb-2`,
        children: (0, L.jsx)(ge, {
          isBusy: E,
          selectedFolderId: p,
          onSelectFolder: h,
          focusCreateFolder: Ae,
        }),
      })),
      (t[57] = E),
      (t[58] = h),
      (t[59] = p),
      (t[60] = q))
    : (q = t[60]);
  let J;
  t[61] !== b ||
  t[62] !== T ||
  t[63] !== U ||
  t[64] !== K ||
  t[65] !== q ||
  t[66] !== P
    ? ((J = (0, L.jsxs)(re, {
        align: `end`,
        contentClassName: `pointer-events-auto`,
        contentWidth: `menuWide`,
        contentMaxHeight: `tall`,
        size: `select`,
        portalContainer: T,
        open: b,
        onCloseAutoFocus: P,
        onOpenChange: R,
        triggerButton: U,
        children: [K, q],
      })),
      (t[61] = b),
      (t[62] = T),
      (t[63] = U),
      (t[64] = K),
      (t[65] = q),
      (t[66] = P),
      (t[67] = J))
    : (J = t[67]);
  let Y;
  t[68] !== k || t[69] !== J || t[70] !== pe
    ? ((Y = (0, L.jsx)(ee, {
        tooltipContent: k,
        open: pe,
        closeOnTriggerClick: !0,
        children: J,
      })),
      (t[68] = k),
      (t[69] = J),
      (t[70] = pe),
      (t[71] = Y))
    : (Y = t[71]);
  let X;
  t[72] !== l || t[73] !== Y || t[74] !== M || t[75] !== N
    ? ((X = (0, L.jsx)(`div`, {
        className: M,
        "data-saved": l,
        "data-state": N,
        children: Y,
      })),
      (t[72] = l),
      (t[73] = Y),
      (t[74] = M),
      (t[75] = N),
      (t[76] = X))
    : (X = t[76]);
  let je;
  t[77] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((je = (e) => {
        (e.preventDefault(), ce.current?.focus());
      }),
      (t[77] = je))
    : (je = t[77]);
  let Z;
  t[78] !== h || t[79] !== _.query
    ? ((Z = async (e) => {
        await _.query.cancel(de);
        let t = !1;
        (_.query.setData(
          de,
          (n) => (
            (t = n == null),
            [
              ...(n ?? []).filter((t) => t.id !== e.id),
              { ...e, kind: `directory` },
            ].sort(me)
          ),
        ),
          t && _.query.invalidate(de),
          await h(e, !0));
      }),
      (t[78] = h),
      (t[79] = _.query),
      (t[80] = Z))
    : (Z = t[80]);
  let Q;
  t[81] !== S ||
  t[82] !== _.value.accountId ||
  t[83] !== _.value.userId ||
  t[84] !== Z
    ? ((Q = (0, L.jsx)(fe, {
        open: S,
        accountId: _.value.accountId,
        userId: _.value.userId,
        directoryId: null,
        onOpenChange: C,
        onCloseAutoFocus: je,
        onCreated: Z,
      })),
      (t[81] = S),
      (t[82] = _.value.accountId),
      (t[83] = _.value.userId),
      (t[84] = Z),
      (t[85] = Q))
    : (Q = t[85]);
  let $;
  return (
    t[86] !== X || t[87] !== Q
      ? (($ = (0, L.jsxs)(L.Fragment, { children: [X, Q] })),
        (t[86] = X),
        (t[87] = Q),
        (t[88] = $))
      : ($ = t[88]),
    $
  );
}
function me(e, t) {
  return e.name.localeCompare(t.name);
}
function he(e) {
  e.preventDefault();
}
function ge(e) {
  let t = (0, F.c)(16),
    {
      focusCreateFolder: n,
      isBusy: r,
      selectedFolderId: i,
      onSelectFolder: o,
    } = e,
    { data: s, isPending: l, isError: u, refetch: d } = ae(de);
  if (l) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, L.jsx)(v.Message, {
            role: `status`,
            children: (0, L.jsx)(a, {
              id: `library.favoriteFolder.loading`,
              defaultMessage: `Loading folders…`,
              description: `Status in the favorite folder menu while personal Library folders load`,
            }),
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (u && s == null) {
    let e;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, L.jsx)(v.Message, {
          role: `alert`,
          tone: `error`,
          children: (0, L.jsx)(a, {
            id: `library.favoriteFolder.failed`,
            defaultMessage: `Could not load folders`,
            description: `Error in the favorite folder menu; the user can retry loading folders`,
          }),
        })),
        (t[1] = e))
      : (e = t[1]);
    let r;
    t[2] !== n || t[3] !== d
      ? ((r = (e) => {
          (e.preventDefault(), n(), d());
        }),
        (t[2] = n),
        (t[3] = d),
        (t[4] = r))
      : (r = t[4]);
    let i;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, L.jsx)(a, {
          id: `library.favoriteFolder.retry`,
          defaultMessage: `Try again`,
          description: `Action that retries loading Library folders while keeping the favorite folder menu open`,
        })),
        (t[5] = i))
      : (i = t[5]);
    let o;
    return (
      t[6] === r
        ? (o = t[7])
        : ((o = (0, L.jsxs)(L.Fragment, {
            children: [e, (0, L.jsx)(v.Item, { onSelect: r, children: i })],
          })),
          (t[6] = r),
          (t[7] = o)),
      o
    );
  }
  if (s?.length === 0) {
    let e;
    return (
      t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, L.jsx)(v.Message, {
            role: `status`,
            children: (0, L.jsx)(a, {
              id: `library.favoriteFolder.empty`,
              defaultMessage: `No folders created yet`,
              description: `Empty state in the favorite folder menu; Create folder is still available`,
            }),
          })),
          (t[8] = e))
        : (e = t[8]),
      e
    );
  }
  let f;
  t[9] !== s || t[10] !== r || t[11] !== o || t[12] !== i
    ? ((f = s?.map((e) =>
        (0, L.jsx)(
          v.Item,
          {
            role: `menuitemcheckbox`,
            "aria-checked": i === e.id,
            isActive: i === e.id,
            disabled: r,
            onSelect: () =>
              void o(
                {
                  id: e.id,
                  name: e.name,
                  parent_directory_id: e.parent_directory_id,
                },
                !1,
              ),
            children: (0, L.jsxs)(`span`, {
              className: `flex min-w-0 items-center gap-2`,
              children: [
                (0, L.jsx)(P, { imageUrl: e.thumbnail_url ?? null }),
                (0, L.jsx)(`span`, {
                  className: `line-clamp-2 min-w-0 flex-1 whitespace-normal`,
                  children: e.name,
                }),
                (0, L.jsx)(c, { className: i === e.id ? void 0 : `invisible` }),
              ],
            }),
          },
          e.id,
        ),
      )),
      (t[9] = s),
      (t[10] = r),
      (t[11] = o),
      (t[12] = i),
      (t[13] = f))
    : (f = t[13]);
  let p;
  return (
    t[14] === f
      ? (p = t[15])
      : ((p = (0, L.jsx)(L.Fragment, { children: f })),
        (t[14] = f),
        (t[15] = p)),
    p
  );
}
function P(e) {
  let t = (0, F.c)(8),
    { imageUrl: r } = e,
    [i, a] = (0, I.useState)(null),
    o = r != null && r !== i,
    s = !o && `border border-default bg-surface`,
    c;
  t[0] === s
    ? (c = t[1])
    : ((c = n(
        `flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-lg`,
        s,
      )),
      (t[0] = s),
      (t[1] = c));
  let l;
  t[2] !== r || t[3] !== o
    ? ((l = o
        ? (0, L.jsx)(`img`, {
            alt: ``,
            className: `size-full object-cover`,
            loading: `lazy`,
            src: r,
            onError: () => a(r),
          })
        : (0, L.jsx)(m, {})),
      (t[2] = r),
      (t[3] = o),
      (t[4] = l))
    : (l = t[4]);
  let u;
  return (
    t[5] !== c || t[6] !== l
      ? ((u = (0, L.jsx)(`span`, {
          "aria-hidden": `true`,
          className: c,
          children: l,
        })),
        (t[5] = c),
        (t[6] = l),
        (t[7] = u))
      : (u = t[7]),
    u
  );
}
var F, I, L, _e;
function R() {
  return (R = e(() => {
    ((F = C()),
      _(),
      ie(),
      p(),
      g(),
      x(),
      (I = y()),
      o(),
      s(),
      S(),
      d(),
      w(),
      l(),
      le(),
      N(),
      D(),
      (L = b()),
      (_e = {
        "entity-header": {
          color: `ghostActive`,
          radius: `default`,
          size: `entityHeader`,
        },
        "media-overlay": {
          color: `mediaOverlay`,
          radius: `full`,
          size: `inputIcon`,
        },
        "product-card": {
          color: `outlineSurface`,
          radius: `full`,
          size: `menuRow`,
          uniform: !0,
        },
        "map-card": { color: `mapSurface`, radius: `full`, size: `inputIcon` },
      }));
  }))();
}
export { R as n, pe as t };
//# sourceMappingURL=favorite-folder-menu-fa34ac8b7c74.js.map
