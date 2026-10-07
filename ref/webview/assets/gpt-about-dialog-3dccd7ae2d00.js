const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./dialog-94696624e2ef.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./workspace-plugin-permissions-e9e7b942befd.js",
      "./permission-explanation-26db71b03c08.js",
      "./gpt-management-url-e06e14b9dc20.js",
      "./migrated-plugin-59f547c210e5.js",
      "./chat-choice-view-8ab8444dfcc1.js",
      "./retirement-99ada51d59c3.js",
      "./skipped-files-8a1f0d447043.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $3 as n,
  $S as r,
  $un as i,
  ADt as a,
  B3 as o,
  BS as s,
  Bvt as c,
  C5 as l,
  Din as u,
  F7 as d,
  FE as f,
  FG as p,
  GJt as m,
  Gjt as h,
  Gvt as g,
  HMt as _,
  IE as v,
  IKt as y,
  Iy as b,
  KJt as x,
  LE as ee,
  Ly as S,
  ME as te,
  Nin as C,
  Oin as w,
  PE as T,
  PG as E,
  QT as D,
  Qun as O,
  RE as k,
  RKt as A,
  Rin as ne,
  TE as j,
  UMt as M,
  UPt as N,
  VS as P,
  W8 as re,
  WMt as ie,
  Wjt as ae,
  XT as oe,
  Y5t as F,
  YPt as se,
  ZS as ce,
  _7t as I,
  _B as L,
  cC as le,
  cfn as R,
  dYt as ue,
  eC as de,
  eln as z,
  f7t as B,
  i7t as fe,
  j7 as pe,
  kAt as me,
  kDt as he,
  m7t as ge,
  ms as _e,
  oC as ve,
  pC as V,
  ps as H,
  sfn as U,
  t8 as ye,
  tC as W,
  uYt as G,
  uet as K,
  vB as q,
  vtt as J,
  wE as Y,
  y7t as be,
} from "./app-shared-122c56612a72.js";
import {
  B0t as xe,
  Byt as Se,
  Hyt as Ce,
  Uyt as we,
  bM as Te,
  nZt as Ee,
  q0t as De,
  tZt as Oe,
  xM as ke,
  zyt as Ae,
} from "./app-initial-69cd8dbddec5.js";
import { r as je, t as Me } from "./retirement-99ada51d59c3.js";
import { n as Ne, t as Pe } from "./gpt-report-menu-item-95aa93aab684.js";
import {
  r as Fe,
  t as Ie,
} from "./workspace-plugin-permissions-e9e7b942befd.js";
import { n as Le, t as Re } from "./card-tile-51d14c645725.js";
import { t as ze } from "./compact-4efb136e1be9.js";
import {
  a as Be,
  c as Ve,
  i as He,
  l as Ue,
  n as We,
  o as Ge,
  r as Ke,
  s as qe,
  t as Je,
  u as Ye,
} from "./permission-explanation-26db71b03c08.js";
import { i as Xe, r as Ze, t as Qe } from "./notices-2d8418c32a64.js";
function $e(e) {
  let t = (0, rt.c)(10),
    { resource: n, onClose: r, onStartChat: i } = e,
    a = ie(`2160578039`),
    o = a && n.gizmo.gizmo_type === `gpt` ? n.gizmo.migrated_plugin_id : null;
  if (o != null) {
    let e;
    return (
      t[0] !== r || t[1] !== i || t[2] !== o || t[3] !== n
        ? ((e = (0, X.jsx)(et, {
            resource: n,
            pluginId: o,
            onClose: r,
            onStartChat: i,
          })),
          (t[0] = r),
          (t[1] = i),
          (t[2] = o),
          (t[3] = n),
          (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  if (n.gizmo.live_version === 0) return null;
  let s;
  return (
    t[5] !== a || t[6] !== r || t[7] !== i || t[8] !== n
      ? ((s = a
          ? (0, X.jsx)(tt, { resource: n, onClose: r, onStartChat: i })
          : (0, X.jsx)(nt, { onClick: () => i(n) })),
        (t[5] = a),
        (t[6] = r),
        (t[7] = i),
        (t[8] = n),
        (t[9] = s))
      : (s = t[9]),
    s
  );
}
function et(e) {
  let t = (0, rt.c)(40),
    { resource: n, pluginId: r, onClose: i, onStartChat: a } = e,
    o = fe(),
    { data: s, isPending: c, isFetching: l, isError: u, refetch: d } = I(He, r),
    f = c || l,
    p = s != null && !f && !u,
    m;
  t[0] === n.gizmo.display.name
    ? (m = t[1])
    : ((m = n.gizmo.display.name.trim()),
      (t[0] = n.gizmo.display.name),
      (t[1] = m));
  let h = m,
    g;
  if (u && !f) {
    let e;
    (t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(C, {
          id: `chatgptConversations.gpts.about.retryPluginAccess`,
          defaultMessage: `Try again`,
          description: `Retry checking the current viewer’s access to the migrated plugin`,
        })),
        (t[2] = e))
      : (e = t[2]),
      (g = e));
  } else if (s?.type === `admin`) {
    let e;
    (t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(C, {
          id: `chatgptConversations.gpts.migration.viewPlugin`,
          defaultMessage: `View Plugin`,
          description: `Button that opens a migrated plugin in workspace admin settings for an administrator who cannot open its ordinary plugin details; does not start a chat`,
        })),
        (t[3] = e))
      : (e = t[3]),
      (g = e));
  } else if (f || p) {
    let e;
    (t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(C, {
          id: `chatgptConversations.gpts.about.usePlugin`,
          defaultMessage: `Use plugin`,
          description: `Primary button in a migrated GPT's directory details dialog; closes the dialog and opens the migrated plugin's details without installing or running it`,
        })),
        (t[4] = e))
      : (e = t[4]),
      (g = e));
  } else {
    let e;
    (t[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(C, {
          id: `chatgptConversations.gpts.about.explorePlugins`,
          defaultMessage: `Explore plugins`,
          description: `Button in a migrated GPT's directory details dialog when its plugin is inaccessible; closes the dialog and opens the Plugins directory`,
        })),
        (t[5] = e))
      : (e = t[5]),
      (g = e));
  }
  let _;
  if (u) {
    let e;
    (t[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(C, {
          id: `chatgptConversations.gpts.about.pluginAccessError`,
          defaultMessage: `We couldn’t check your access to this plugin. Try again.`,
          description: `A failed access lookup for a migrated GPT plugin; retry does not migrate again`,
        })),
        (t[6] = e))
      : (e = t[6]),
      (_ = e));
  } else if (!f && !p) {
    let e;
    (t[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(C, {
          id: `chatgptConversations.gpts.about.pluginAccessDenied`,
          defaultMessage: `This plugin isn’t available to you`,
          description: `Migrated GPT details when the plugin is inaccessible to this viewer`,
        })),
        (t[7] = e))
      : (e = t[7]),
      (_ = e));
  } else if (s?.type === `admin`) {
    let e;
    (t[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(C, {
          id: `chatgptConversations.gpts.about.migratedAdminDescription`,
          defaultMessage: `This GPT has been migrated. You can view the plugin in workspace admin settings`,
          description: `Notice in migrated GPT details for an administrator whose access opens the admin page, which does not offer starting a plugin chat`,
        })),
        (t[8] = e))
      : (e = t[8]),
      (_ = e));
  } else if (h) {
    let e;
    (t[9] === h
      ? (e = t[10])
      : ((e = (0, X.jsx)(C, {
          id: `chatgptConversations.gpts.about.migratedDescriptionNamed`,
          defaultMessage: `This GPT has been migrated. Use the plugin to continue using {gptName}.`,
          description: `Notice in a migrated GPT details dialog directing users to its plugin. gptName is the GPT display name.`,
          values: { gptName: h },
        })),
        (t[9] = h),
        (t[10] = e)),
      (_ = e));
  } else {
    let e;
    (t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(C, {
          id: `chatgptConversations.gpts.about.migratedDescription`,
          defaultMessage: `This GPT has been migrated. Use the plugin to continue using it.`,
          description: `Notice in a migrated GPT details dialog directing users to its plugin when the GPT name is empty.`,
        })),
        (t[11] = e))
      : (e = t[11]),
      (_ = e));
  }
  let v;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, X.jsx)(ee, { asset: S, className: `text-secondary` })),
      (t[12] = v))
    : (v = t[12]);
  let y;
  t[13] === h
    ? (y = t[14])
    : ((y = h
        ? (0, X.jsx)(C, {
            id: `chatgptConversations.gpts.about.migratedNamedTitle`,
            defaultMessage: `{gptName} is now a plugin`,
            description: `Heading in a GPT directory details dialog when it has been migrated to a plugin; gptName is the GPT's nonempty display name and may be long`,
            values: { gptName: h },
          })
        : (0, X.jsx)(C, {
            id: `chatgptConversations.gpts.about.migratedTitle`,
            defaultMessage: `This GPT is now a plugin`,
            description: `Fallback heading in a GPT directory details dialog when it has been migrated to a plugin but has no display name`,
          })),
      (t[13] = h),
      (t[14] = y));
  let b;
  t[15] !== _ || t[16] !== y
    ? ((b = (0, X.jsx)(Oe, {
        variant: `catalog`,
        icon: v,
        title: y,
        content: _,
      })),
      (t[15] = _),
      (t[16] = y),
      (t[17] = b))
    : (b = t[17]);
  let x;
  t[18] !== p ||
  t[19] !== s ||
  t[20] !== u ||
  t[21] !== o ||
  t[22] !== i ||
  t[23] !== r ||
  t[24] !== d
    ? ((x = () => {
        if (u) {
          d();
          return;
        }
        (i(), p ? Be(r, s, o) : o(`/plugins`));
      }),
      (t[18] = p),
      (t[19] = s),
      (t[20] = u),
      (t[21] = o),
      (t[22] = i),
      (t[23] = r),
      (t[24] = d),
      (t[25] = x))
    : (x = t[25]);
  let w;
  t[26] !== f || t[27] !== g || t[28] !== x
    ? ((w = (0, X.jsx)(te, {
        className: `w-full`,
        color: `primary`,
        loading: f,
        size: `promotionalAction`,
        onClick: x,
        children: g,
      })),
      (t[26] = f),
      (t[27] = g),
      (t[28] = x),
      (t[29] = w))
    : (w = t[29]);
  let T;
  t[30] !== a || t[31] !== n
    ? ((T = () => a(n)), (t[30] = a), (t[31] = n), (t[32] = T))
    : (T = t[32]);
  let E;
  t[33] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, X.jsx)(C, {
        id: `chatgptConversations.gpts.about.keepUsingGpt`,
        defaultMessage: `Keep using GPT`,
        description: `Secondary action in a migrated GPT details dialog that opens a chat with the original GPT instead of its plugin`,
      })),
      (t[33] = E))
    : (E = t[33]);
  let D;
  t[34] === T
    ? (D = t[35])
    : ((D = (0, X.jsx)(te, {
        className: `w-full`,
        color: `ghostSecondary`,
        size: `promotionalLink`,
        onClick: T,
        children: E,
      })),
      (t[34] = T),
      (t[35] = D));
  let O;
  return (
    t[36] !== b || t[37] !== w || t[38] !== D
      ? ((O = (0, X.jsxs)(`div`, {
          className: `flex flex-col gap-2`,
          children: [b, w, D],
        })),
        (t[36] = b),
        (t[37] = w),
        (t[38] = D),
        (t[39] = O))
      : (O = t[39]),
    O
  );
}
function tt(e) {
  let t = (0, rt.c)(48),
    { resource: n, onClose: r, onStartChat: i } = e,
    a = ge(m),
    o = fe(),
    s = ne(),
    c = M(`2513446768`),
    l;
  t[0] !== c || t[1] !== s
    ? ((l = s.formatDate(Me(c.get(`retirement_date`, ``)), {
        month: `long`,
        day: `numeric`,
        timeZone: `UTC`,
      })),
      (t[0] = c),
      (t[1] = s),
      (t[2] = l))
    : (l = t[2]);
  let u = l,
    { accountId: d, userId: f } = p(),
    h;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = { preview: !1 }), (t[3] = h))
    : (h = t[3]);
  let { data: g } = De(void 0, h),
    _ = I(q, `2562735250`)?.get(`enabled`, !1) === !0,
    v = Fe(g, ie(`1355972088`)),
    y = M(`2826703856`).get(`enable_gpt_fe_controls`, !1),
    {
      data: b,
      isPending: x,
      isError: w,
    } = I(he, d ?? ``, {
      enabled:
        d != null && g?.id === d && g.structure === `workspace` && (v || y),
    });
  if (
    _ &&
    v &&
    !w &&
    Ye({
      resource: n,
      account: g,
      accountId: d,
      permissions: b?.permissions,
      rbacEnabled: v,
    })
  ) {
    let e;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(Qe, { surface: `gpt` })), (t[4] = e))
      : (e = t[4]);
    let r;
    return (
      t[5] !== i || t[6] !== n
        ? ((r = (0, X.jsxs)(`div`, {
            className: `flex flex-col gap-2`,
            children: [e, (0, X.jsx)(nt, { onClick: () => i(n) })],
          })),
          (t[5] = i),
          (t[6] = n),
          (t[7] = r))
        : (r = t[7]),
      r
    );
  }
  if (
    !_ ||
    !qe({ resource: n, account: g, accountId: d, userId: f, enabled: !0 })
  ) {
    let e;
    t[8] !== o || t[9] !== r
      ? ((e = (0, X.jsx)(Ze, {
          currentGpt: !0,
          onExplore: () => {
            (r(), o(`/plugins`));
          },
        })),
        (t[8] = o),
        (t[9] = r),
        (t[10] = e))
      : (e = t[10]);
    let a;
    t[11] !== i || t[12] !== n
      ? ((a = (0, X.jsx)(nt, { onClick: () => i(n) })),
        (t[11] = i),
        (t[12] = n),
        (t[13] = a))
      : (a = t[13]);
    let s;
    return (
      t[14] !== e || t[15] !== a
        ? ((s = (0, X.jsxs)(`div`, {
            className: `flex flex-col gap-2`,
            children: [e, a],
          })),
          (t[14] = e),
          (t[15] = a),
          (t[16] = s))
        : (s = t[16]),
      s
    );
  }
  let T = Ve({
      account: g,
      rbacEnabled: y,
      permissions: b?.permissions,
      isPending: x,
      isError: w,
    }),
    E = Ge({
      resource: n,
      account: g,
      accountId: d,
      userId: f,
      enabled: !0,
      gptPermission: T,
    }),
    D = Ie(g, v, b?.permissions),
    O;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, X.jsx)(ee, { asset: S, className: `text-secondary` })),
      (t[17] = O))
    : (O = t[17]);
  let k;
  t[18] === u
    ? (k = t[19])
    : ((k = (0, X.jsx)(C, {
        id: `chatgptConversations.gpts.about.migrateTitle`,
        defaultMessage: `Migrate this GPT to a plugin by {deadline}`,
        description: `Banner in a GPT details dialog for its eligible creator or administrator; deadline is the localized month and day when unmigrated GPTs retire.`,
        values: { deadline: u },
      })),
      (t[18] = u),
      (t[19] = k));
  let j;
  t[20] === u
    ? (j = t[21])
    : ((j = (0, X.jsx)(C, {
        id: `chatgptConversations.gpts.about.migrateDescription.editingLocked`,
        defaultMessage: `Migrate to a plugin so people can keep using it after {deadline}. Once migrated, the original GPT can no longer be edited. You can make future updates to the plugin.`,
        description: `Body of the migration notice in a GPT details dialog, shown to the GPT creator or an eligible workspace administrator or owner before migration. Explains that migration preserves access through a plugin after GPT retirement, prevents further edits to the original GPT, and allows future updates to the plugin. Placeholder {deadline} is a nonempty, localized UTC month and day with no year, such as December 11. The Migrate to plugin button below opens confirmation; the separate Start chat button keeps using the original GPT. These three complete sentences can wrap onto multiple lines.`,
        values: { deadline: u },
      })),
      (t[20] = u),
      (t[21] = j));
  let N;
  t[22] !== k || t[23] !== j
    ? ((N = (0, X.jsx)(Oe, {
        variant: `announcement`,
        icon: O,
        title: k,
        content: j,
      })),
      (t[22] = k),
      (t[23] = j),
      (t[24] = N))
    : (N = t[24]);
  let P;
  t[25] !== D || t[26] !== T
    ? ((P =
        T === `allowed`
          ? !D &&
            (0, X.jsx)(C, {
              id: `chatgptConversations.gpts.migration.permissionRequired`,
              defaultMessage: `Your workspace must allow you to use plugins to migrate this GPT`,
              description: `Tooltip on a disabled GPT migration button for workspace users without permission to use plugins, or while that permission is loading`,
            })
          : (0, X.jsx)(Je, { permission: T })),
      (t[25] = D),
      (t[26] = T),
      (t[27] = P))
    : (P = t[27]);
  let re = !D || !E,
    ae;
  t[28] !== E || t[29] !== D || t[30] !== r || t[31] !== n || t[32] !== a
    ? ((ae = () => {
        E && D && (r(), A(a, it, { resource: n }));
      }),
      (t[28] = E),
      (t[29] = D),
      (t[30] = r),
      (t[31] = n),
      (t[32] = a),
      (t[33] = ae))
    : (ae = t[33]);
  let F;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, X.jsx)(C, {
        id: `chatgptConversations.gpts.migration.migrate`,
        defaultMessage: `Migrate to plugin`,
        description: `Button in GPT details shown to its eligible owner or workspace administrator; opens a confirmation dialog to create a private plugin from the published GPT`,
      })),
      (t[34] = F))
    : (F = t[34]);
  let se;
  t[35] !== re || t[36] !== ae
    ? ((se = (0, X.jsx)(te, {
        className: `w-full`,
        color: `primary`,
        disabled: re,
        size: `detailAction`,
        onClick: ae,
        children: F,
      })),
      (t[35] = re),
      (t[36] = ae),
      (t[37] = se))
    : (se = t[37]);
  let ce;
  t[38] !== se || t[39] !== P
    ? ((ce = (0, X.jsx)(oe, { tooltipContent: P, children: se })),
      (t[38] = se),
      (t[39] = P),
      (t[40] = ce))
    : (ce = t[40]);
  let L;
  t[41] !== i || t[42] !== n
    ? ((L = (0, X.jsx)(nt, { secondary: !0, onClick: () => i(n) })),
      (t[41] = i),
      (t[42] = n),
      (t[43] = L))
    : (L = t[43]);
  let le;
  return (
    t[44] !== ce || t[45] !== L || t[46] !== N
      ? ((le = (0, X.jsxs)(`div`, {
          className: `flex flex-col gap-2`,
          children: [N, ce, L],
        })),
        (t[44] = ce),
        (t[45] = L),
        (t[46] = N),
        (t[47] = le))
      : (le = t[47]),
    le
  );
}
function nt(e) {
  let t = (0, rt.c)(8),
    { secondary: n, onClick: r } = e,
    i = n !== void 0 && n,
    a = i ? `self-center` : `h-12 w-full justify-center`,
    s = i ? `ghostSecondary` : `primary`,
    c = i ? `dialogGhost` : `large`,
    l;
  t[0] === i
    ? (l = t[1])
    : ((l = i
        ? (0, X.jsx)(`span`, {
            className: `underline decoration-from-font underline-offset-2`,
            children: (0, X.jsx)(C, {
              id: `chatgptConversations.gpts.about.startChatLink`,
              defaultMessage: `Start chat`,
              description: `Secondary text action below the migration notice in a GPT details dialog; starts a new chat with the original GPT.`,
            }),
          })
        : (0, X.jsxs)(X.Fragment, {
            children: [
              (0, X.jsx)(o, {}),
              (0, X.jsx)(C, {
                id: `chatgptConversations.gpts.about.startChat`,
                defaultMessage: `Start Chat`,
                description: `Button in the GPT store detail dialog that starts a new chat with the selected GPT; appears below migration when that action is available`,
              }),
            ],
          })),
      (t[0] = i),
      (t[1] = l));
  let u;
  return (
    t[2] !== r || t[3] !== a || t[4] !== s || t[5] !== c || t[6] !== l
      ? ((u = (0, X.jsx)(te, {
          className: a,
          color: s,
          radius: `full`,
          size: c,
          onClick: r,
          children: l,
        })),
        (t[2] = r),
        (t[3] = a),
        (t[4] = s),
        (t[5] = c),
        (t[6] = l),
        (t[7] = u))
      : (u = t[7]),
    u
  );
}
var rt, X, it;
function at() {
  return (at = e(() => {
    ((rt = U()),
      b(),
      B(),
      w(),
      F(),
      a(),
      E(),
      xe(),
      Ee(),
      T(),
      k(),
      J(),
      Y(),
      y(),
      D(),
      x(),
      _(),
      L(),
      Ue(),
      Ke(),
      Xe(),
      We(),
      je(),
      (X = z()),
      i(),
      (it = j(
        async () =>
          (
            await O(
              async () => {
                let { GptPluginMigrationDialog: e } = await import(
                  `./dialog-94696624e2ef.js`
                );
                return { GptPluginMigrationDialog: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
              import.meta.url,
            )
          ).GptPluginMigrationDialog,
      )));
  }))();
}
function ot(e) {
  let t = (0, lt.c)(12),
    { accountId: n, gizmoId: r } = e,
    i;
  t[0] !== n || t[1] !== r
    ? ((i = [`chatgpt-gizmos`, `about`, n, r]),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i))
    : (i = t[2]);
  let a;
  t[3] === r
    ? (a = t[4])
    : ((a = (e) => {
        let { signal: t } = e;
        return c.safeGet(`/gizmos/{gizmo_id}/about`, {
          parameters: { path: { gizmo_id: r } },
          signal: t,
        });
      }),
      (t[3] = r),
      (t[4] = a));
  let o;
  t[5] !== i || t[6] !== a
    ? ((o = { queryKey: i, queryFn: a, staleTime: ae.ONE_MINUTE }),
      (t[5] = i),
      (t[6] = a),
      (t[7] = o))
    : (o = t[7]);
  let { data: s } = ue(o);
  if (s == null || s.about_blocks.length === 0) return null;
  let l;
  t[8] === s.about_blocks
    ? (l = t[9])
    : ((l = s.about_blocks.map(st)), (t[8] = s.about_blocks), (t[9] = l));
  let u;
  return (
    t[10] === l
      ? (u = t[11])
      : ((u = (0, Z.jsx)(`div`, {
          className: `mt-4 flex flex-wrap justify-center gap-6`,
          children: l,
        })),
        (t[10] = l),
        (t[11] = u)),
    u
  );
}
function st(e) {
  return (0, Z.jsx)(ct, { block: e }, e.type);
}
function ct(e) {
  let t = (0, lt.c)(17),
    { block: n } = e,
    r,
    i;
  bb0: switch (n.type) {
    case `generic_title_subtitle`:
      ((r = n.title), (i = n.subtitle));
      break bb0;
    case `rating`: {
      let e;
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(K, {})), (t[0] = e))
        : (e = t[0]);
      let a;
      (t[1] === n.avg
        ? (a = t[2])
        : ((a = (0, Z.jsxs)(Z.Fragment, { children: [e, n.avg] })),
          (t[1] = n.avg),
          (t[2] = a)),
        (r = a),
        (i = n.count_str));
      break bb0;
    }
    case `category`: {
      let e;
      (t[3] !== n.category_ranking || t[4] !== n.category_str
        ? ((e =
            n.category_ranking == null
              ? n.category_str
              : (0, Z.jsx)(C, {
                  id: `chatgptConversations.gpts.about.categoryRank`,
                  defaultMessage: `#{rank}`,
                  description: `Trending rank displayed in the GPT directory About modal`,
                  values: { rank: n.category_ranking },
                })),
          (t[3] = n.category_ranking),
          (t[4] = n.category_str),
          (t[5] = e))
        : (e = t[5]),
        (r = e));
      let a;
      (t[6] !== n.category_locale_str ||
      t[7] !== n.category_ranking ||
      t[8] !== n.category_str
        ? ((a =
            n.category_ranking == null
              ? (0, Z.jsx)(C, {
                  id: `chatgptConversations.gpts.about.category`,
                  defaultMessage: `Category`,
                  description: `Caption below the GPT category in the directory About modal`,
                })
              : (0, Z.jsx)(C, {
                  id: `chatgptConversations.gpts.about.rankedCategory`,
                  defaultMessage: `in {category} {locale}`,
                  description: `Caption below a GPT's trending rank, identifying its category and locale`,
                  values: {
                    category: n.category_str,
                    locale: n.category_locale_str ?? ``,
                  },
                })),
          (t[6] = n.category_locale_str),
          (t[7] = n.category_ranking),
          (t[8] = n.category_str),
          (t[9] = a))
        : (a = t[9]),
        (i = a));
      break bb0;
    }
    case void 0:
      return null;
  }
  let a;
  t[10] === r
    ? (a = t[11])
    : ((a = (0, Z.jsx)(`div`, {
        className: `flex items-center gap-2 heading-md text-default`,
        children: r,
      })),
      (t[10] = r),
      (t[11] = a));
  let o;
  t[12] === i
    ? (o = t[13])
    : ((o = (0, Z.jsx)(`div`, {
        className: `text-xs text-secondary`,
        children: i,
      })),
      (t[12] = i),
      (t[13] = o));
  let s;
  return (
    t[14] !== a || t[15] !== o
      ? ((s = (0, Z.jsxs)(`div`, {
          className: `flex flex-col items-center gap-2 text-center`,
          children: [a, o],
        })),
        (t[14] = a),
        (t[15] = o),
        (t[16] = s))
      : (s = t[16]),
    s
  );
}
var lt, Z;
function ut() {
  return (ut = e(() => {
    ((lt = U()), G(), w(), g(), J(), h(), (Z = z()));
  }))();
}
function dt(e, t, n) {
  return t != null && t !== `no_constraint` && t !== `us`
    ? `residency`
    : n === `allow_none` || n === `allow_specific`
      ? n
      : e.plan_type === `quorum`
        ? `quorum`
        : null;
}
function ft(e, t) {
  return e.includes(`interactions_disabled`)
    ? `interactions_disabled`
    : e.includes(`fedramp_incompatible`)
      ? `fedramp_incompatible`
      : e.includes(`openai_gpt_workspace_disabled`)
        ? `openai_gpt_workspace_disabled`
        : e.includes(`workspace_disabled`) && !t
          ? `workspace_disabled`
          : null;
}
function pt() {
  return (pt = e(() => {}))();
}
function mt(e) {
  return [`chatgpt-gizmos`, e, `discovery`];
}
function ht(e, t, n) {
  return [`chatgpt-gizmos`, e, `discovery-cut`, t, n];
}
function gt(e, t, n) {
  return [`chatgpt-gizmos`, e, `search`, t, n];
}
function _t(e, t) {
  return [`chatgpt-gizmos`, e, `creator`, t];
}
function vt() {
  return (vt = e(() => {}))();
}
function yt(e) {
  let t = (0, Tt.c)(14),
    {
      accountId: n,
      gizmo: i,
      isOwnerAndWorkspaceAllowsSpecific: a,
      onClose: o,
      onStartChat: s,
    } = e,
    c = ie(`2160578039`),
    l = null;
  typeof i == `string` ? (l = i) : c && (l = i.gizmo.id);
  let { data: u, isError: d, refetch: p } = I(Ae, l),
    m = u ?? (typeof i == `string` ? void 0 : i);
  if (m == null) {
    let e;
    t[0] === o
      ? (e = t[1])
      : ((e = (e) => {
          e || o();
        }),
        (t[0] = o),
        (t[1] = e));
    let n;
    t[2] !== d || t[3] !== p
      ? ((n = (0, Q.jsx)(`div`, {
          className: `flex h-full min-h-80 flex-col items-center justify-center gap-4 bg-surface-secondary p-8 text-center`,
          children: d
            ? (0, Q.jsxs)(Q.Fragment, {
                children: [
                  (0, Q.jsx)(de, {
                    className: `heading-lg font-semibold text-default`,
                    children: (0, Q.jsx)(C, {
                      id: `chatgptConversations.gpts.about.loadError`,
                      defaultMessage: `Couldn't load this GPT`,
                      description: `Error title shown when a GPT store detail dialog cannot load its GPT`,
                    }),
                  }),
                  (0, Q.jsx)(r, {
                    className: `text-secondary`,
                    children: (0, Q.jsx)(C, {
                      id: `chatgptConversations.gpts.about.loadErrorDescription`,
                      defaultMessage: `Check your connection and try again.`,
                      description: `Error description shown when a GPT store detail dialog cannot load its GPT`,
                    }),
                  }),
                  (0, Q.jsx)(te, {
                    color: `secondary`,
                    onClick: () => {
                      p();
                    },
                    children: (0, Q.jsx)(C, {
                      id: `chatgptConversations.gpts.about.retry`,
                      defaultMessage: `Try again`,
                      description: `Button label for retrying a failed GPT store detail request`,
                    }),
                  }),
                ],
              })
            : (0, Q.jsxs)(Q.Fragment, {
                children: [
                  (0, Q.jsx)(de, {
                    className: `sr-only`,
                    children: (0, Q.jsx)(C, {
                      id: `chatgptConversations.gpts.about.loading`,
                      defaultMessage: `Loading GPT details`,
                      description: `Accessible title while a GPT store detail dialog is loading`,
                    }),
                  }),
                  (0, Q.jsx)(r, {
                    className: `sr-only`,
                    children: (0, Q.jsx)(C, {
                      id: `chatgptConversations.gpts.about.loadingDescription`,
                      defaultMessage: `Loading information about this GPT`,
                      description: `Accessible description while a GPT store detail dialog is loading`,
                    }),
                  }),
                  (0, Q.jsx)(f, {}),
                ],
              }),
        })),
        (t[2] = d),
        (t[3] = p),
        (t[4] = n))
      : (n = t[4]);
    let i;
    return (
      t[5] !== e || t[6] !== n
        ? ((i = (0, Q.jsx)(ce, {
            open: !0,
            contentClassName: `flex flex-col`,
            size: `editor`,
            variant: `chatgpt`,
            onOpenChange: e,
            children: n,
          })),
          (t[5] = e),
          (t[6] = n),
          (t[7] = i))
        : (i = t[7]),
      i
    );
  }
  let h;
  return (
    t[8] !== n || t[9] !== a || t[10] !== o || t[11] !== s || t[12] !== m
      ? ((h = (0, Q.jsx)(bt, {
          accountId: n,
          isOwnerAndWorkspaceAllowsSpecific: a,
          resource: m,
          onClose: o,
          onStartChat: s,
        })),
        (t[8] = n),
        (t[9] = a),
        (t[10] = o),
        (t[11] = s),
        (t[12] = m),
        (t[13] = h))
      : (h = t[13]),
    h
  );
}
function bt(e) {
  let t = (0, Tt.c)(141),
    {
      accountId: n,
      isOwnerAndWorkspaceAllowsSpecific: i,
      resource: a,
      onClose: o,
      onStartChat: u,
    } = e,
    f = ge(m),
    p = ne(),
    h = ie(`1825130190`),
    g =
      ie(`2160578039`) &&
      a.gizmo.gizmo_type === `gpt` &&
      a.gizmo.migrated_plugin_id != null,
    [_, v] = (0, Ot.useState)(!1),
    [y, b] = (0, Ot.useState)(!1),
    { data: x } = be(Se),
    S = !g,
    w;
  t[0] === a.gizmo.author.user_id
    ? (w = t[1])
    : ((w = () =>
        c.safeGet(`/gizmo_creators/{uid}/gizmos`, {
          parameters: { path: { uid: a.gizmo.author.user_id } },
        })),
      (t[0] = a.gizmo.author.user_id),
      (t[1] = w));
  let T;
  t[2] !== n || t[3] !== a.gizmo.author.user_id
    ? ((T = _t(n, a.gizmo.author.user_id)),
      (t[2] = n),
      (t[3] = a.gizmo.author.user_id),
      (t[4] = T))
    : (T = t[4]);
  let E;
  t[5] !== S || t[6] !== w || t[7] !== T
    ? ((E = { enabled: S, queryFn: w, queryKey: T, staleTime: ae.ONE_MINUTE }),
      (t[5] = S),
      (t[6] = w),
      (t[7] = T),
      (t[8] = E))
    : (E = t[8]);
  let { data: D, isPending: O } = ue(E),
    k;
  t[9] === p
    ? (k = t[10])
    : ((k = p.formatMessage({
        id: `chatgptConversations.gpts.about.actions`,
        defaultMessage: `GPT actions`,
        description: `Accessible label for the overflow menu in the GPT store detail dialog`,
      })),
      (t[9] = p),
      (t[10] = k));
  let A = k,
    j;
  t[11] !== a.gizmo.display.name || t[12] !== a.gizmo.id
    ? ((j = a.gizmo.display.name.trim() || a.gizmo.id),
      (t[11] = a.gizmo.display.name),
      (t[12] = a.gizmo.id),
      (t[13] = j))
    : (j = t[13]);
  let M = j,
    N;
  t[14] === a.gizmo.author.display_name
    ? (N = t[15])
    : ((N = a.gizmo.author.display_name?.trim() || void 0),
      (t[14] = a.gizmo.author.display_name),
      (t[15] = N));
  let P = N,
    F;
  t[16] !== x || t[17] !== a.gizmo.id
    ? ((F = x?.some((e) => {
        let { item: t } = e;
        return t.gizmo.id === a.gizmo.id;
      })),
      (t[16] = x),
      (t[17] = a.gizmo.id),
      (t[18] = F))
    : (F = t[18]);
  let I = F,
    L,
    R,
    z,
    B,
    fe,
    me,
    he,
    V,
    H,
    U,
    W,
    G,
    K,
    q,
    J,
    Y;
  if (
    t[19] !== n ||
    t[20] !== A ||
    t[21] !== _ ||
    t[22] !== P ||
    t[23] !== D?.items ||
    t[24] !== p ||
    t[25] !== O ||
    t[26] !== g ||
    t[27] !== i ||
    t[28] !== I ||
    t[29] !== y ||
    t[30] !== M ||
    t[31] !== o ||
    t[32] !== u ||
    t[33] !== a ||
    t[34] !== h ||
    t[35] !== f
  ) {
    let e = (0, Dt.default)((0, Et.default)(a.tools.map(wt)), St),
      c = D?.items.filter((e) => {
        let { gizmo: t } = e;
        return t.gizmo_type !== `snorlax` && ft(t.tags, i) == null;
      }),
      m = c?.[0]?.gizmo.author.display_name?.trim() || P;
    if (
      t[52] !== n ||
      t[53] !== A ||
      t[54] !== _ ||
      t[55] !== P ||
      t[56] !== p ||
      t[57] !== g ||
      t[58] !== I ||
      t[59] !== y ||
      t[60] !== M ||
      t[61] !== o ||
      t[62] !== u ||
      t[63] !== a ||
      t[64] !== h ||
      t[65] !== f
    ) {
      let e = a.gizmo.display.prompt_starters?.slice(0, 4);
      ((L = ce),
        (H = !0),
        (U = `flex max-h-full flex-col`),
        t[79] !== A ||
        t[80] !== _ ||
        t[81] !== p ||
        t[82] !== I ||
        t[83] !== y ||
        t[84] !== o ||
        t[85] !== a ||
        t[86] !== f
          ? ((W =
              a.gizmo.live_version === 0
                ? null
                : (0, Q.jsxs)(ve, {
                    align: `end`,
                    contentWidth: `menu`,
                    open: _,
                    onOpenChange: v,
                    side: `bottom`,
                    sideOffset: 4,
                    triggerButton: (0, Q.jsx)(oe, {
                      cloneCustomTrigger: !0,
                      tooltipContent: A,
                      triggerPopupOpen: _,
                      children: (0, Q.jsx)(te, {
                        "aria-label": A,
                        color: `ghostActive`,
                        size: `icon`,
                        uniform: !0,
                        children: (0, Q.jsx)(ye, {}),
                      }),
                    }),
                    children: [
                      (0, Q.jsxs)(le.Item, {
                        disabled: I == null,
                        onSelect: () => {
                          I != null &&
                            we(f, a, !I).catch(() => {
                              f.get(se).danger(
                                p.formatMessage({
                                  id: `chatgptConversations.gpts.about.pinFailed`,
                                  defaultMessage: `Couldn't update pinned GPT`,
                                  description: `Error toast shown when pinning or unpinning a GPT from its store detail dialog fails`,
                                }),
                                {
                                  errorAnalytics: {
                                    toastId: `chatgptConversations.gpts.about.pinFailed`,
                                  },
                                },
                              );
                            });
                        },
                        children: [
                          (0, Q.jsx)(le.ItemIcon, {
                            children: I
                              ? (0, Q.jsx)(d, {})
                              : (0, Q.jsx)(pe, {}),
                          }),
                          I
                            ? (0, Q.jsx)(C, {
                                id: `chatgptConversations.gpts.about.unpin`,
                                defaultMessage: `Remove from sidebar`,
                                description: `Overflow menu action in the GPT store detail dialog that removes the GPT from the sidebar`,
                              })
                            : (0, Q.jsx)(C, {
                                id: `chatgptConversations.gpts.about.pin`,
                                defaultMessage: `Keep in sidebar`,
                                description: `Overflow menu action in the GPT store detail dialog that pins the GPT in the sidebar`,
                              }),
                        ],
                      }),
                      a.gizmo.share_recipient === `private`
                        ? null
                        : (0, Q.jsxs)(le.Item, {
                            onSelect: () => {
                              let e = a.gizmo.short_url?.trim() || a.gizmo.id;
                              s(
                                `https://chatgpt.com/g/${encodeURIComponent(e)}`,
                              ).then(b);
                            },
                            children: [
                              (0, Q.jsx)(le.ItemIcon, {
                                children: (0, Q.jsx)(l, {}),
                              }),
                              y
                                ? (0, Q.jsx)(C, {
                                    id: `chatgptConversations.gpts.about.copiedLink`,
                                    defaultMessage: `Copied link`,
                                    description: `Temporary confirmation in the GPT store detail dialog overflow menu after its public link was copied`,
                                  })
                                : (0, Q.jsx)(C, {
                                    id: `chatgptConversations.gpts.about.copyLink`,
                                    defaultMessage: `Copy link`,
                                    description: `Overflow menu action in the GPT store detail dialog that copies the GPT's public ChatGPT link`,
                                  }),
                            ],
                          }),
                      (0, Q.jsx)(Pe, { resource: a, onSelect: o }),
                    ],
                  })),
            (t[79] = A),
            (t[80] = _),
            (t[81] = p),
            (t[82] = I),
            (t[83] = y),
            (t[84] = o),
            (t[85] = a),
            (t[86] = f),
            (t[87] = W))
          : (W = t[87]),
        (G = g ? `catalogDetail` : `wide`),
        (K = g ? `compact` : `default`),
        (q = g ? `catalog` : `promotional`),
        t[88] === o
          ? (J = t[89])
          : ((J = (e) => {
              e || o();
            }),
            (t[88] = o),
            (t[89] = J)),
        (V = `flex min-h-0 flex-col`),
        (Y = `min-h-0 flex-1 overflow-y-auto px-5 pt-20 pb-4 sm:px-10`));
      let i;
      t[90] === a.gizmo.display.profile_picture_url
        ? (i = t[91])
        : ((i = a.gizmo.display.profile_picture_url?.trim() || null),
          (t[90] = a.gizmo.display.profile_picture_url),
          (t[91] = i));
      let c;
      t[92] !== M || t[93] !== a.gizmo.id || t[94] !== i
        ? ((c = (0, Q.jsx)(Te, {
            className: `mb-1 size-20`,
            customGpt: { iconUrl: i, id: a.gizmo.id, name: M },
            presentation: `avatar`,
          })),
          (t[92] = M),
          (t[93] = a.gizmo.id),
          (t[94] = i),
          (t[95] = c))
        : (c = t[95]);
      let m;
      t[96] === M
        ? (m = t[97])
        : ((m = (0, Q.jsx)(de, {
            className: `text-heading-lg leading-7 font-semibold wrap-anywhere text-default`,
            children: M,
          })),
          (t[96] = M),
          (t[97] = m));
      let x;
      t[98] !== P || t[99] !== a.gizmo.author.link_to
        ? ((x =
            P == null
              ? null
              : (0, Q.jsxs)(`div`, {
                  className: `flex items-center gap-1 text-base text-secondary select-none`,
                  children: [
                    (0, Q.jsx)(C, {
                      id: `chatgptConversations.gpts.about.byAuthor`,
                      defaultMessage: `By {author}`,
                      description: `Byline in the GPT store detail dialog naming the GPT's creator; author is the creator's display name`,
                      values: { author: P },
                    }),
                    a.gizmo.author.link_to
                      ? (0, Q.jsx)(re, {})
                      : (0, Q.jsx)(ee, { asset: _e }),
                  ],
                })),
          (t[98] = P),
          (t[99] = a.gizmo.author.link_to),
          (t[100] = x))
        : (x = t[100]);
      let S;
      (t[101] !== M || t[102] !== a.gizmo.display.description
        ? ((S =
            a.gizmo.display.description == null
              ? (0, Q.jsx)(r, {
                  className: `sr-only`,
                  children: (0, Q.jsx)(C, {
                    id: `chatgptConversations.gpts.about.descriptionFallback`,
                    defaultMessage: `Details for {name}`,
                    description: `Accessible fallback description for a GPT store detail dialog when the GPT has no description; name is the GPT's name`,
                    values: { name: M },
                  }),
                })
              : (0, Q.jsx)(r, {
                  className: `max-w-md text-base text-pretty text-default`,
                  children: a.gizmo.display.description,
                })),
          (t[101] = M),
          (t[102] = a.gizmo.display.description),
          (t[103] = S))
        : (S = t[103]),
        t[104] !== c || t[105] !== m || t[106] !== x || t[107] !== S
          ? ((R = (0, Q.jsxs)(`div`, {
              className: `flex flex-col items-center gap-2 text-center`,
              children: [c, m, x, S],
            })),
            (t[104] = c),
            (t[105] = m),
            (t[106] = x),
            (t[107] = S),
            (t[108] = R))
          : (R = t[108]),
        t[109] !== n || t[110] !== a.gizmo.id
          ? ((z = (0, Q.jsx)(ot, { accountId: n, gizmoId: a.gizmo.id })),
            (t[109] = n),
            (t[110] = a.gizmo.id),
            (t[111] = z))
          : (z = t[111]),
        (B =
          !g && h && a.gizmo.live_version !== 0 && e != null && e.length > 0
            ? (0, Q.jsxs)(`section`, {
                className: `mt-10`,
                children: [
                  (0, Q.jsx)(`h2`, {
                    className: `heading-xl mb-3 font-semibold text-default select-none`,
                    children: (0, Q.jsx)(C, {
                      id: `chatgptConversations.gpts.about.conversationStarters`,
                      defaultMessage: `Conversation Starters`,
                      description: `Section heading in a GPT's details dialog for end users. The section contains suggested first messages; selecting one opens that GPT's chat and puts the message in the composer for review before sending. Keep this heading short.`,
                    }),
                  }),
                  (0, Q.jsx)(`div`, {
                    className: `flex flex-wrap gap-2`,
                    children: e.map((e) =>
                      (0, Q.jsx)(
                        te,
                        {
                          allowShrink: !0,
                          color: `secondary`,
                          size: `medium`,
                          onClick: () => u(a, e),
                          children: (0, Q.jsx)(`span`, {
                            className: `whitespace-normal`,
                            children: e,
                          }),
                        },
                        e,
                      ),
                    ),
                  }),
                ],
              })
            : null),
        (t[52] = n),
        (t[53] = A),
        (t[54] = _),
        (t[55] = P),
        (t[56] = p),
        (t[57] = g),
        (t[58] = I),
        (t[59] = y),
        (t[60] = M),
        (t[61] = o),
        (t[62] = u),
        (t[63] = a),
        (t[64] = h),
        (t[65] = f),
        (t[66] = L),
        (t[67] = R),
        (t[68] = z),
        (t[69] = B),
        (t[70] = V),
        (t[71] = H),
        (t[72] = U),
        (t[73] = W),
        (t[74] = G),
        (t[75] = K),
        (t[76] = q),
        (t[77] = J),
        (t[78] = Y));
    } else
      ((L = t[66]),
        (R = t[67]),
        (z = t[68]),
        (B = t[69]),
        (V = t[70]),
        (H = t[71]),
        (U = t[72]),
        (W = t[73]),
        (G = t[74]),
        (K = t[75]),
        (q = t[76]),
        (J = t[77]),
        (Y = t[78]));
    ((fe =
      g || e.length === 0
        ? null
        : (0, Q.jsxs)(`section`, {
            className: `mt-10`,
            children: [
              (0, Q.jsx)(`h2`, {
                className: `heading-xl mb-3 font-semibold text-default select-none`,
                children: (0, Q.jsx)(C, {
                  id: `chatgptConversations.gpts.about.capabilities`,
                  defaultMessage: `Capabilities`,
                  description: `Heading above the tools available to a GPT in its store detail dialog`,
                }),
              }),
              (0, Q.jsx)(`div`, {
                className: `flex flex-col gap-2`,
                children: e.map(xt),
              }),
            ],
          })),
      (me =
        !g && c == null && O
          ? (0, Q.jsx)(`div`, {
              "aria-hidden": !0,
              className: `mt-10 h-24 animate-pulse rounded-xl bg-surface`,
            })
          : null),
      (he =
        !g && c != null && c.length > 0
          ? (0, Q.jsxs)(`section`, {
              className: `mt-10`,
              children: [
                (0, Q.jsx)(`h2`, {
                  className: `heading-xl mb-3 font-semibold text-default select-none`,
                  children:
                    m == null
                      ? (0, Q.jsx)(C, {
                          id: `chatgptConversations.gpts.about.moreByCreatorFallback`,
                          defaultMessage: `More from this creator`,
                          description: `Heading above more GPTs from the same creator when the creator has no display name`,
                        })
                      : (0, Q.jsx)(C, {
                          id: `chatgptConversations.gpts.about.moreByCreator`,
                          defaultMessage: `More by {creatorName}`,
                          description: `Heading above more GPTs from the same creator in the GPT store detail dialog; creatorName is the creator's display name`,
                          values: { creatorName: m },
                        }),
                }),
                (0, Q.jsx)(`div`, {
                  className: `flex gap-2 overflow-x-auto pb-1`,
                  children: c.map((e) =>
                    (0, Q.jsx)(Ct, { resource: e, onStartChat: u }, e.gizmo.id),
                  ),
                }),
              ],
            })
          : null),
      (t[19] = n),
      (t[20] = A),
      (t[21] = _),
      (t[22] = P),
      (t[23] = D?.items),
      (t[24] = p),
      (t[25] = O),
      (t[26] = g),
      (t[27] = i),
      (t[28] = I),
      (t[29] = y),
      (t[30] = M),
      (t[31] = o),
      (t[32] = u),
      (t[33] = a),
      (t[34] = h),
      (t[35] = f),
      (t[36] = L),
      (t[37] = R),
      (t[38] = z),
      (t[39] = B),
      (t[40] = fe),
      (t[41] = me),
      (t[42] = he),
      (t[43] = V),
      (t[44] = H),
      (t[45] = U),
      (t[46] = W),
      (t[47] = G),
      (t[48] = K),
      (t[49] = q),
      (t[50] = J),
      (t[51] = Y));
  } else
    ((L = t[36]),
      (R = t[37]),
      (z = t[38]),
      (B = t[39]),
      (fe = t[40]),
      (me = t[41]),
      (he = t[42]),
      (V = t[43]),
      (H = t[44]),
      (U = t[45]),
      (W = t[46]),
      (G = t[47]),
      (K = t[48]),
      (q = t[49]),
      (J = t[50]),
      (Y = t[51]));
  let xe;
  t[112] !== R ||
  t[113] !== z ||
  t[114] !== B ||
  t[115] !== fe ||
  t[116] !== me ||
  t[117] !== he ||
  t[118] !== Y
    ? ((xe = (0, Q.jsxs)(`div`, {
        className: Y,
        children: [R, z, B, fe, me, he],
      })),
      (t[112] = R),
      (t[113] = z),
      (t[114] = B),
      (t[115] = fe),
      (t[116] = me),
      (t[117] = he),
      (t[118] = Y),
      (t[119] = xe))
    : (xe = t[119]);
  let Ce = g ? `shrink-0 px-6 pb-8 sm:px-10` : `shrink-0 px-6 pt-2 pb-8`,
    Ee;
  t[120] !== o || t[121] !== u || t[122] !== a
    ? ((Ee = (0, Q.jsx)($e, { resource: a, onClose: o, onStartChat: u })),
      (t[120] = o),
      (t[121] = u),
      (t[122] = a),
      (t[123] = Ee))
    : (Ee = t[123]);
  let De;
  t[124] !== Ce || t[125] !== Ee
    ? ((De = (0, Q.jsx)(`div`, { className: Ce, children: Ee })),
      (t[124] = Ce),
      (t[125] = Ee),
      (t[126] = De))
    : (De = t[126]);
  let Oe;
  t[127] !== V || t[128] !== xe || t[129] !== De
    ? ((Oe = (0, Q.jsxs)(`div`, { className: V, children: [xe, De] })),
      (t[127] = V),
      (t[128] = xe),
      (t[129] = De),
      (t[130] = Oe))
    : (Oe = t[130]);
  let ke;
  return (
    t[131] !== L ||
    t[132] !== H ||
    t[133] !== U ||
    t[134] !== W ||
    t[135] !== G ||
    t[136] !== K ||
    t[137] !== q ||
    t[138] !== J ||
    t[139] !== Oe
      ? ((ke = (0, Q.jsx)(L, {
          open: H,
          contentClassName: U,
          headerActions: W,
          size: G,
          radius: K,
          variant: q,
          onOpenChange: J,
          children: Oe,
        })),
        (t[131] = L),
        (t[132] = H),
        (t[133] = U),
        (t[134] = W),
        (t[135] = G),
        (t[136] = K),
        (t[137] = q),
        (t[138] = J),
        (t[139] = Oe),
        (t[140] = ke))
      : (ke = t[140]),
    ke
  );
}
function xt(e) {
  return (0, Q.jsxs)(
    `div`,
    {
      className: `flex items-start gap-2`,
      children: [
        (0, Q.jsx)(n, { className: `mt-0.5 text-chart-green` }),
        (0, Q.jsxs)(`div`, {
          className: `flex min-w-0 flex-col`,
          children: [
            (0, Q.jsx)(C, { ...e.title }),
            e.description == null
              ? null
              : (0, Q.jsx)(`span`, {
                  className: `text-xs text-secondary`,
                  children: (0, Q.jsx)(C, { ...e.description }),
                }),
          ],
        }),
      ],
    },
    e.title.id,
  );
}
function St(e) {
  let { title: t } = e;
  return t.id;
}
function Ct(e) {
  let t = (0, Tt.c)(28),
    { resource: n, onStartChat: r } = e,
    i;
  t[0] !== n.gizmo.display.name || t[1] !== n.gizmo.id
    ? ((i = n.gizmo.display.name.trim() || n.gizmo.id),
      (t[0] = n.gizmo.display.name),
      (t[1] = n.gizmo.id),
      (t[2] = i))
    : (i = t[2]);
  let a = i,
    o;
  t[3] === n.gizmo.author.display_name
    ? (o = t[4])
    : ((o = n.gizmo.author.display_name?.trim()),
      (t[3] = n.gizmo.author.display_name),
      (t[4] = o));
  let s = o,
    c;
  t[5] === n.gizmo.display.description
    ? (c = t[6])
    : ((c =
        n.gizmo.display.description == null
          ? null
          : (0, Q.jsx)(`span`, {
              className: `line-clamp-2`,
              children: n.gizmo.display.description,
            })),
      (t[5] = n.gizmo.display.description),
      (t[6] = c));
  let l;
  t[7] === s
    ? (l = t[8])
    : ((l =
        s == null
          ? null
          : (0, Q.jsx)(`span`, {
              className: `text-xs text-secondary`,
              children: (0, Q.jsx)(C, {
                id: `chatgptConversations.gpts.about.creatorCardByline`,
                defaultMessage: `By {author}`,
                description: `Byline on a related GPT card in the GPT store detail dialog; author is the GPT creator's display name`,
                values: { author: s },
              }),
            })),
      (t[7] = s),
      (t[8] = l));
  let u;
  t[9] !== c || t[10] !== l
    ? ((u = (0, Q.jsxs)(`div`, {
        className: `flex flex-col gap-1`,
        children: [c, l],
      })),
      (t[9] = c),
      (t[10] = l),
      (t[11] = u))
    : (u = t[11]);
  let d;
  t[12] === n.gizmo.display.profile_picture_url
    ? (d = t[13])
    : ((d = n.gizmo.display.profile_picture_url?.trim() || null),
      (t[12] = n.gizmo.display.profile_picture_url),
      (t[13] = d));
  let f;
  t[14] !== a || t[15] !== n.gizmo.id || t[16] !== d
    ? ((f = (0, Q.jsx)(`span`, {
        className: `flex size-12 items-center justify-center overflow-hidden rounded-full`,
        children: (0, Q.jsx)(Te, {
          className: `h-full w-full`,
          customGpt: { iconUrl: d, id: n.gizmo.id, name: a },
          presentation: `avatar`,
        }),
      })),
      (t[14] = a),
      (t[15] = n.gizmo.id),
      (t[16] = d),
      (t[17] = f))
    : (f = t[17]);
  let p;
  t[18] === a
    ? (p = t[19])
    : ((p = (0, Q.jsx)(`span`, { className: `font-semibold`, children: a })),
      (t[18] = a),
      (t[19] = p));
  let m;
  t[20] !== r || t[21] !== n
    ? ((m = () => r(n)), (t[20] = r), (t[21] = n), (t[22] = m))
    : (m = t[22]);
  let h;
  return (
    t[23] !== u || t[24] !== f || t[25] !== p || t[26] !== m
      ? ((h = (0, Q.jsx)(Re, {
          className: `w-full min-w-72`,
          description: u,
          icon: f,
          iconContainer: !1,
          presentation: `related`,
          title: p,
          onClick: m,
        })),
        (t[23] = u),
        (t[24] = f),
        (t[25] = p),
        (t[26] = m),
        (t[27] = h))
      : (h = t[27]),
    h
  );
}
function wt(e) {
  switch (e.type) {
    case `browser`:
      return { title: $.webSearch };
    case `canvas`:
      return { title: $.canvas };
    case `python`:
      return { title: $.dataAnalysis };
    case `dalle`:
    case `image_gen`:
      return { title: $.imageGeneration };
    case `memory`:
      return { description: $.memoryDescription, title: $.memory };
    case `plugin`:
      return { description: $.actionsDescription, title: $.actions };
    case `connector`:
      return { title: $.apps };
    case `context_connector`:
    case `function`:
    case `gizmo_contacts`:
    case `intent`:
    case `parallel_browse`:
    case `plugins_prototype`:
    case `retrieval`:
      return null;
  }
}
var Tt, Et, Dt, Ot, Q, $;
function kt() {
  return (kt = e(() => {
    ((Tt = U()),
      H(),
      G(),
      (Et = t(ze(), 1)),
      (Dt = t(me(), 1)),
      B(),
      (Ot = R()),
      w(),
      g(),
      T(),
      W(),
      V(),
      k(),
      J(),
      v(),
      N(),
      D(),
      Le(),
      x(),
      _(),
      P(),
      h(),
      Ce(),
      ke(),
      at(),
      ut(),
      Ne(),
      (Q = z()),
      ($ = u({
        webSearch: {
          id: `chatgptConversations.gpts.about.tools.webSearch`,
          defaultMessage: `Web Search`,
          description: `Name of the web search capability in the GPT store detail dialog`,
        },
        canvas: {
          id: `chatgptConversations.gpts.about.tools.canvas`,
          defaultMessage: `Canvas`,
          description: `Name of the canvas capability in the GPT store detail dialog`,
        },
        dataAnalysis: {
          id: `chatgptConversations.gpts.about.tools.dataAnalysis`,
          defaultMessage: `Code Interpreter & Data Analysis`,
          description: `Name of the code interpreter and data analysis capability in the GPT store detail dialog`,
        },
        imageGeneration: {
          id: `chatgptConversations.gpts.about.tools.genericImageGeneration`,
          defaultMessage: `Image Generation`,
          description: `Name of the image generation capability in the GPT store detail dialog, covering current and legacy image tools`,
        },
        memory: {
          id: `chatgptConversations.gpts.about.tools.memory`,
          defaultMessage: `Memory`,
          description: `Name of the memory capability in the GPT store detail dialog`,
        },
        memoryDescription: {
          id: `chatgptConversations.gpts.about.tools.memoryDescription`,
          defaultMessage: `Learns from previous chats to improve future conversations`,
          description: `Description of the memory capability in the GPT store detail dialog`,
        },
        actions: {
          id: `chatgptConversations.gpts.about.tools.actions`,
          defaultMessage: `Actions`,
          description: `Name of the actions capability in the GPT store detail dialog`,
        },
        actionsDescription: {
          id: `chatgptConversations.gpts.about.tools.actionsDescription`,
          defaultMessage: `Retrieves or takes actions outside of ChatGPT`,
          description: `Description of the actions capability in the GPT store detail dialog`,
        },
        apps: {
          id: `chatgptConversations.gpts.about.tools.apps`,
          defaultMessage: `Apps`,
          description: `Name of the apps capability in the GPT store detail dialog`,
        },
      })));
  }))();
}
export {
  gt as a,
  ft as c,
  mt as i,
  pt as l,
  kt as n,
  vt as o,
  ht as r,
  dt as s,
  yt as t,
};
//# sourceMappingURL=gpt-about-dialog-3dccd7ae2d00.js.map
