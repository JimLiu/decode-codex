const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./pdf-preview-diff-db1ad075c380.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./pdf-7c8c1d6ef3dd.js",
      "./tiny-invariant-b34bc475860a.js",
      "./use-binary-preview-source-2470e488a4ae.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  BS as n,
  DOt as r,
  EOt as i,
  Ein as a,
  GJt as o,
  Hcn as s,
  I1t as c,
  KJt as l,
  L7t as u,
  Nin as d,
  Oin as f,
  Qun as p,
  RM as m,
  Rin as h,
  TE as g,
  Ucn as _,
  VS as v,
  _7t as y,
  aC as b,
  cfn as x,
  eln as S,
  f7t as C,
  iC as w,
  m0 as T,
  m7t as E,
  sfn as D,
  vYt as O,
  wE as k,
  y7t as A,
  zM as j,
} from "./app-shared-122c56612a72.js";
import {
  $ct as ee,
  $d as te,
  Azt as ne,
  DBt as re,
  EBt as ie,
  Fqt as ae,
  Nqt as oe,
  Qct as se,
  Xct as ce,
  Yct as le,
  Zct as ue,
  _Ln as de,
  ef as fe,
  elt as M,
  eyn as pe,
  ilt as me,
  jzt as he,
  nyn as ge,
  olt as _e,
  pa as ve,
  ua as ye,
  vLn as be,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as N,
  i as xe,
  n as P,
  o as Se,
  r as F,
  s as Ce,
  t as we,
} from "./use-binary-preview-source-2470e488a4ae.js";
import { i as Te, n as Ee, r as De } from "./surface-741f49179d52.js";
function Oe(e) {
  let t = (0, L.c)(15),
    {
      imagePreview: n,
      panelId: r,
      className: i,
      fallback: a,
      showMissingPreview: o,
    } = e,
    s = h(),
    c = P(n?.before ?? null),
    l = P(n?.after ?? null),
    u = c.dataUrl != null || l.dataUrl != null || c.isLoading || l.isLoading;
  if (!n || (!o && !u)) return a;
  let d;
  t[0] === s
    ? (d = t[1])
    : ((d = s.formatMessage({
        id: `codex.diffView.imagePreviewAlt`,
        defaultMessage: `Image preview`,
        description: `Alt text for image previews in the diff view`,
      })),
      (t[0] = s),
      (t[1] = d));
  let f = d,
    p = n.before == null && n.after != null,
    m;
  t[2] !== c || t[3] !== r || t[4] !== f
    ? ((m = (0, R.jsx)(I, { preview: c, alt: f, panelId: r })),
      (t[2] = c),
      (t[3] = r),
      (t[4] = f),
      (t[5] = m))
    : (m = t[5]);
  let g;
  t[6] !== l || t[7] !== r || t[8] !== f
    ? ((g = (0, R.jsx)(I, { preview: l, alt: f, panelId: r })),
      (t[6] = l),
      (t[7] = r),
      (t[8] = f),
      (t[9] = g))
    : (g = t[9]);
  let _;
  return (
    t[10] !== i || t[11] !== p || t[12] !== m || t[13] !== g
      ? ((_ = (0, R.jsx)(Se, {
          className: i,
          showAfterOnly: p,
          before: m,
          after: g,
        })),
        (t[10] = i),
        (t[11] = p),
        (t[12] = m),
        (t[13] = g),
        (t[14] = _))
      : (_ = t[14]),
    _
  );
}
function I(e) {
  let t = (0, L.c)(6),
    { preview: n, alt: r, panelId: i } = e,
    a = A(i === `right` && be),
    o;
  if (
    t[0] !== r ||
    t[1] !== a ||
    t[2] !== n.dataUrl ||
    t[3] !== n.isError ||
    t[4] !== n.isLoading
  ) {
    let e = n.dataUrl?.startsWith(`data:image/svg+xml;`);
    ((o = (0, R.jsx)(xe, {
      children: n.isLoading
        ? (0, R.jsx)(F, { className: `text-xs` })
        : n.dataUrl != null && !n.isError
          ? (0, R.jsx)(`img`, {
              className: s(
                `max-h-full max-w-full object-contain shadow-sm`,
                !a && `rounded-sm`,
                e && `h-full w-full bg-white p-3`,
              ),
              src: n.dataUrl,
              alt: r,
            })
          : (0, R.jsx)(te, {
              children: (0, R.jsx)(d, {
                id: `codex.diffView.imagePreviewEmpty`,
                defaultMessage: `No image`,
                description: `Placeholder text when an image preview is unavailable`,
              }),
            }),
    })),
      (t[0] = r),
      (t[1] = a),
      (t[2] = n.dataUrl),
      (t[3] = n.isError),
      (t[4] = n.isLoading),
      (t[5] = o));
  } else o = t[5];
  return o;
}
var L, R;
function z() {
  return (z = e(() => {
    ((L = D()), _(), C(), f(), de(), fe(), Ce(), N(), we(), (R = S()));
  }))();
}
function ke(e) {
  let t = (0, B.c)(30),
    {
      path: n,
      className: i,
      fallback: a,
      hostId: o,
      environmentId: l,
      scrollable: u,
    } = e,
    d = u !== void 0 && u,
    f = n != null && n.length > 0 && n !== `/dev/null`,
    p = o === c,
    m;
  t[0] !== l || t[1] !== n || t[2] !== f
    ? ((m = l == null || !f ? null : { environmentId: l, path: n }),
      (t[0] = l),
      (t[1] = n),
      (t[2] = f),
      (t[3] = m))
    : (m = t[3]);
  let h = y(p ? le : null, m),
    g = n ?? ``,
    _;
  t[4] !== o || t[5] !== g
    ? ((_ = { path: g, hostId: o }), (t[4] = o), (t[5] = g), (t[6] = _))
    : (_ = t[6]);
  let v = f && !p,
    b;
  t[7] === v ? (b = t[8]) : ((b = { enabled: v }), (t[7] = v), (t[8] = b));
  let x;
  t[9] !== _ || t[10] !== b
    ? ((x = { params: _, queryConfig: b }),
      (t[9] = _),
      (t[10] = b),
      (t[11] = x))
    : (x = t[11]);
  let S = r(`read-file`, x),
    { data: C, isLoading: w, isError: T } = h ?? S,
    E = C?.contents ?? null;
  if (!f) return a;
  if (w) {
    let e = d ? `overflow-auto` : `overflow-clip`,
      n;
    t[12] !== i || t[13] !== e
      ? ((n = s(`relative`, e, i)), (t[12] = i), (t[13] = e), (t[14] = n))
      : (n = t[14]);
    let r;
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, V.jsx)(F, { className: `justify-center py-6 text-sm` })),
        (t[15] = r))
      : (r = t[15]);
    let a;
    return (
      t[16] === n
        ? (a = t[17])
        : ((a = (0, V.jsx)(`div`, { className: n, children: r })),
          (t[16] = n),
          (t[17] = a)),
      a
    );
  }
  if (E == null || E.length === 0 || T) return a;
  let D = d ? `normal` : `subtle`,
    O = d ? `auto` : `clip`,
    k;
  t[18] === E
    ? (k = t[19])
    : ((k = (0, V.jsx)(De, { enableMetadataPreview: !0, markdown: E })),
      (t[18] = E),
      (t[19] = k));
  let A;
  t[20] !== l || t[21] !== o || t[22] !== n || t[23] !== k
    ? ((A = (0, V.jsx)(ye, {
        currentFilePath: n,
        hostId: o,
        environmentId: l,
        children: k,
      })),
      (t[20] = l),
      (t[21] = o),
      (t[22] = n),
      (t[23] = k),
      (t[24] = A))
    : (A = t[24]);
  let j;
  return (
    t[25] !== i || t[26] !== A || t[27] !== D || t[28] !== O
      ? ((j = (0, V.jsx)(Ee, {
          background: D,
          className: i,
          overflow: O,
          children: A,
        })),
        (t[25] = i),
        (t[26] = A),
        (t[27] = D),
        (t[28] = O),
        (t[29] = j))
      : (j = t[29]),
    j
  );
}
var B, V;
function H() {
  return (H = e(() => {
    ((B = D()), _(), C(), O(), ce(), ve(), Te(), i(), T(), N(), (V = S()));
  }))();
}
function Ae(e) {
  let t = (0, U.c)(11),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ loadingFallback: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i = n ?? r.fallback,
    a;
  t[3] === r
    ? (a = t[4])
    : ((a = (0, G.jsx)(K, { ...r })), (t[3] = r), (t[4] = a));
  let o;
  t[5] !== i || t[6] !== a
    ? ((o = (0, G.jsx)(W.Suspense, { fallback: i, children: a })),
      (t[5] = i),
      (t[6] = a),
      (t[7] = o))
    : (o = t[7]);
  let s;
  return (
    t[8] !== r.fallback || t[9] !== o
      ? ((s = (0, G.jsx)(oe, {
          name: `LazyPdfPreviewDiff`,
          fallback: r.fallback,
          children: o,
        })),
        (t[8] = r.fallback),
        (t[9] = o),
        (t[10] = s))
      : (s = t[10]),
    s
  );
}
var U, W, G, K;
function q() {
  return (q = e(() => {
    ((U = D()),
      (W = x()),
      ae(),
      k(),
      (G = S()),
      t(),
      (K = g(
        async () =>
          (
            await p(
              async () => {
                let { PdfPreviewDiff: e } = await import(
                  `./pdf-preview-diff-db1ad075c380.js`
                );
                return { PdfPreviewDiff: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8]),
              import.meta.url,
            )
          ).PdfPreviewDiff,
        { suspendToParent: !0, propagateLoadError: !0 },
      )));
  }))();
}
function J({ data: e, preferredTargetOverride: t }) {
  let n = t ?? e?.preferredTarget,
    r = e?.availableTargets ?? [],
    i =
      t == null
        ? (e?.targets ?? [])
        : (e?.targets ?? []).map((e) => ({
            ...e,
            default: e.target === t || void 0,
          }));
  return {
    visibleTargets: se({
      targets: i,
      availableTargets: r,
      includeHiddenTargets: !0,
      mode: e?.mode,
    }),
    primaryTarget: ee({
      preferredTarget: n ?? null,
      targets: i,
      availableTargets: r,
      mode: e?.mode,
    }),
  };
}
async function Y(e, t) {
  he({ ...t, scope: e });
}
async function je(e, { cwd: t, hostId: n, openPath: r }) {
  return (t ?? r) ? e.query.fetch(re, { cwd: t, hostId: n, path: r }) : null;
}
async function Me(e, t) {
  let n = t.openPath ?? t.cwd;
  n &&
    (t.persistPreferred &&
      e.set(
        X,
        { cwd: t.cwd, hostId: t.hostId, openPath: t.openPath },
        t.target,
      ),
    await Y(e, {
      column: t.column,
      cwd: t.cwd,
      hostId: t.hostId,
      line: t.line,
      path: n,
      appPath: t.appPath,
      persistPreferredTargetPath:
        t.persistPreferred && t.cwd != null ? t.cwd : void 0,
      target: t.target,
    }));
}
var X;
function Z() {
  return (Z = e(() => {
    (C(),
      ie(),
      ne(),
      M(),
      l(),
      (X = u(o, (e) => void 0, void 0, {
        key: ({ cwd: e, hostId: t, openPath: n }) =>
          `${t ?? ``}:${e ?? ``}:${n ?? ``}`,
      })));
  }))();
}
function Ne(e) {
  let t = (0, Q.c)(16),
    {
      canOpenFile: r,
      githubFileLookup: i,
      loadOpenTargets: s,
      preferredTargetOverride: c,
      onRequestChanges: l,
      onCopyPath: u,
      onCopyRelativePath: d,
      onToggleWrap: f,
      getOpenInNewTab: p,
      handleOpenInTarget: h,
    } = e,
    g = E(o),
    _;
  t[0] !== r ||
  t[1] !== p ||
  t[2] !== i ||
  t[3] !== h ||
  t[4] !== s ||
  t[5] !== u ||
  t[6] !== d ||
  t[7] !== l ||
  t[8] !== f ||
  t[9] !== c ||
  t[10] !== g
    ? ((_ = async () => {
        let e = p?.(),
          [t, n, o] = await Promise.all([
            s?.() ?? null,
            i == null
              ? null
              : me({ ...i, operationSource: `diff_context_menu` }).catch(Fe),
            e == null ? null : g.query.fetch(m).catch(Pe),
          ]),
          { primaryTarget: _, visibleTargets: v } = J({
            data: t,
            preferredTargetOverride: c,
          }),
          y = [
            {
              id: `request-changes`,
              message: a({
                id: `wham.diff.contextMenu.requestChanges`,
                defaultMessage: `Request changes`,
                description: `Context menu option for requesting changes on a diff file`,
              }),
              onSelect: l,
            },
          ];
        if (
          (_ &&
            y.push({
              id: `open-primary`,
              message: a({
                id: `wham.diff.contextMenu.openInTarget`,
                defaultMessage: `Open in {target}`,
                description: `Context menu option to open a file in the primary target`,
              }),
              messageValues: { target: _.label },
              icon: _.icon,
              onSelect: () => h(_.target, !1, _.appPath),
            }),
          _ != null || e != null)
        ) {
          let t = [];
          (e != null &&
            t.push({
              id: `open-in-new-tab`,
              message: a({
                id: `wham.diff.contextMenu.newTab`,
                defaultMessage: `New tab`,
                description: `Open the diff file in a new editor tab within the current app`,
              }),
              icon: o?.appIconMedium ?? void 0,
              onSelect: e,
            }),
            t.push(
              ...v.map((e) => ({
                id: e.id,
                message: a({
                  id: `wham.diff.contextMenu.openInTargetSubmenu`,
                  defaultMessage: `{target}`,
                  description: `Context menu option to open a file in the target app`,
                }),
                messageValues: { target: e.label },
                icon: e.icon,
                onSelect: () => h(e.target, ue(e), e.appPath),
              })),
            ),
            y.push({
              id: `open-with`,
              message: a({
                id: `wham.diff.contextMenu.openWith`,
                defaultMessage: `Open with`,
                description: `Context menu option to select an alternate open target`,
              }),
              submenu: t,
            }));
        }
        return (
          n != null &&
            y.push({
              id: `open-in-github`,
              message: a({
                id: `wham.diff.contextMenu.openInGitHub`,
                defaultMessage: `Open in GitHub`,
                description: `Context menu option to open a diff file on GitHub`,
              }),
              onSelect: () => {
                ge({
                  href: n,
                  initiator: `side_panel_menu`,
                  originHostId: i?.hostConfig.id,
                });
              },
            }),
          (_ || e != null || n != null) &&
            y.push({ id: `section-separator-1`, type: `separator` }),
          y.push(
            {
              id: `copy-selection`,
              message: a({
                id: `wham.diff.contextMenu.copySelection`,
                defaultMessage: `Copy selection`,
                description: `Context menu option to copy selected text`,
              }),
              enabled: !1,
            },
            {
              id: `copy-path`,
              message: a({
                id: `wham.diff.contextMenu.copyPath`,
                defaultMessage: `Copy path`,
                description: `Context menu option to copy the file path`,
              }),
              enabled: r,
              onSelect: u,
            },
          ),
          d != null &&
            y.push({
              id: `copy-relative-path`,
              message: a({
                id: `wham.diff.contextMenu.copyRelativePath`,
                defaultMessage: `Copy relative path`,
                description: `Context menu option to copy the relative file path`,
              }),
              onSelect: d,
            }),
          y.push({
            id: `toggle-wrap`,
            message: a({
              id: `wham.diff.contextMenu.toggleWrap`,
              defaultMessage: `Toggle line wrap`,
              description: `Context menu option to toggle line wrapping in the diff view`,
            }),
            onSelect: f,
          }),
          y
        );
      }),
      (t[0] = r),
      (t[1] = p),
      (t[2] = i),
      (t[3] = h),
      (t[4] = s),
      (t[5] = u),
      (t[6] = d),
      (t[7] = l),
      (t[8] = f),
      (t[9] = c),
      (t[10] = g),
      (t[11] = _))
    : (_ = t[11]);
  let v = _,
    y;
  t[12] === v
    ? (y = t[13])
    : ((y = async () => {
        let e = window.getSelection()?.toString()?.trim() ?? ``,
          t = !!e,
          r = () => {
            t && n(e);
          };
        return (await v()).map((e) =>
          e.id === `copy-selection` ? { ...e, enabled: t, onSelect: r } : e,
        );
      }),
      (t[12] = v),
      (t[13] = y));
  let b = y,
    x;
  return (
    t[14] === b
      ? (x = t[15])
      : ((x = { getItems: b }), (t[14] = b), (t[15] = x)),
    x
  );
}
function Pe() {
  return null;
}
function Fe() {
  return null;
}
function Ie(e) {
  let t = (0, Q.c)(12),
    n,
    r,
    i,
    a;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]))
    : (({ children: n, disableNative: r, getPriorityItems: i, ...a } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a));
  let { getItems: o } = Ne(a),
    s;
  t[5] !== o || t[6] !== i
    ? ((s = () => {
        let e = i?.();
        return e != null && e.length > 0 ? e : o();
      }),
      (t[5] = o),
      (t[6] = i),
      (t[7] = s))
    : (s = t[7]);
  let c;
  return (
    t[8] !== n || t[9] !== r || t[10] !== s
      ? ((c = (0, Le.jsx)(w, { getItems: s, disableNative: r, children: n })),
        (t[8] = n),
        (t[9] = r),
        (t[10] = s),
        (t[11] = c))
      : (c = t[11]),
    c
  );
}
var Q, Le;
function $() {
  return ($ = e(() => {
    ((Q = D()), C(), f(), b(), pe(), Z(), _e(), j(), M(), l(), v(), (Le = S()));
  }))();
}
export {
  J as a,
  Me as c,
  ke as d,
  H as f,
  je as i,
  Ae as l,
  z as m,
  $ as n,
  Z as o,
  Oe as p,
  X as r,
  Y as s,
  Ie as t,
  q as u,
};
//# sourceMappingURL=use-code-diff-context-menu-5d7079078956.js.map
