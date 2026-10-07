import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as t,
  FG as n,
  HMt as r,
  Iy as i,
  LE as a,
  Ly as o,
  ME as s,
  Nin as c,
  Oin as l,
  PE as u,
  PG as d,
  QT as f,
  RE as p,
  Rin as m,
  UMt as h,
  WMt as g,
  XT as _,
  _7t as v,
  eln as y,
  f7t as b,
  gtt as x,
  kDt as S,
  sfn as C,
  vtt as w,
} from "./app-shared-122c56612a72.js";
import {
  B0t as T,
  eyn as E,
  nZt as D,
  q0t as O,
  tZt as k,
  tyn as A,
} from "./app-initial-69cd8dbddec5.js";
import { n as j, r as M, t as N } from "./retirement-99ada51d59c3.js";
import { r as P, t as F } from "./workspace-plugin-permissions-e9e7b942befd.js";
import {
  c as I,
  l as L,
  n as R,
  t as z,
} from "./permission-explanation-26db71b03c08.js";
function B(e) {
  let t = (0, U.c)(24),
    { surface: r, onMigrate: i, onDismiss: l } = e,
    u = m(),
    d = h(`2562735250`),
    f;
  t[0] === d
    ? (f = t[1])
    : ((f = d.get(`enabled`, !1)), (t[0] = d), (t[1] = f));
  let p = f,
    y = h(`2513446768`),
    b;
  t[2] !== y || t[3] !== u
    ? ((b = u.formatDate(N(y.get(`retirement_date`, ``)), {
        month: `long`,
        day: `numeric`,
        timeZone: `UTC`,
      })),
      (t[2] = y),
      (t[3] = u),
      (t[4] = b))
    : (b = t[4]);
  let C = b,
    { accountId: w } = n(),
    T;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = { preview: !1 }), (t[5] = T))
    : (T = t[5]);
  let { data: E } = O(void 0, T),
    D = P(E, g(`1355972088`)),
    A = h(`2826703856`).get(`enable_gpt_fe_controls`, !1),
    {
      data: j,
      isPending: M,
      isError: L,
    } = v(S, w ?? ``, {
      enabled:
        w != null && E?.id === w && E.structure === `workspace` && (D || A),
    }),
    R = I({
      account: E,
      rbacEnabled: A,
      permissions: j?.permissions,
      isPending: M,
      isError: L,
    }),
    B = p && E?.id === w && F(E, D, j?.permissions),
    V;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, W.jsx)(a, { asset: o, className: `text-secondary` })),
      (t[6] = V))
    : (V = t[6]);
  let H;
  t[7] === C
    ? (H = t[8])
    : ((H = (0, W.jsx)(c, {
        id: `chatgptConversations.gpts.notices.migrateTitle`,
        defaultMessage: `Migrate your GPTs to plugins by {deadline}`,
        description: `Heading of the migration notice in GPT lists or above a GPT chat composer, asking eligible creators to migrate their GPTs to plugins; deadline is a localized month and day`,
        values: { deadline: C },
      })),
      (t[7] = C),
      (t[8] = H));
  let G;
  t[9] === C
    ? (G = t[10])
    : ((G = (0, W.jsx)(c, {
        id: `chatgptConversations.gpts.notices.directoryMigration`,
        defaultMessage: `GPTs that aren’t migrated won’t be available after {deadline}. Migrate yours so people can keep using them as plugins.`,
        description: `Migration notice in the GPT directory or above a GPT chat composer for creators who can migrate GPTs; deadline is a localized month and day after which unmigrated GPTs retire`,
        values: { deadline: C },
      })),
      (t[9] = C),
      (t[10] = G));
  let K;
  t[11] !== B || t[12] !== R || t[13] !== i || t[14] !== r
    ? ((K =
        i == null
          ? void 0
          : (0, W.jsx)(_, {
              tooltipContent:
                R === `allowed`
                  ? !B &&
                    (0, W.jsx)(c, {
                      id: `chatgptConversations.gpts.migration.permissionRequired`,
                      defaultMessage: `Your workspace must allow you to use plugins to migrate this GPT`,
                      description: `Tooltip on a disabled GPT migration button for workspace users without permission to use plugins, or while that permission is loading`,
                    })
                  : (0, W.jsx)(z, { permission: R }),
              children: (0, W.jsx)(s, {
                color: `primary`,
                size: `dialog`,
                disabled: !B || R !== `allowed`,
                onClick: (e) => {
                  B && R === `allowed` && i(e);
                },
                children:
                  r === `chat`
                    ? (0, W.jsx)(c, {
                        id: `chatgptConversations.gpts.notices.migrateCurrent`,
                        defaultMessage: `Migrate to plugin`,
                        description: `Button in a GPT chat migration notice opening migration confirmation for the current GPT`,
                      })
                    : (0, W.jsx)(c, {
                        id: `chatgptConversations.gpts.notices.migrateGpts`,
                        defaultMessage: `Migrate GPTs`,
                        description: `Button in a migration notice that opens My GPTs so the creator can choose GPTs to migrate`,
                      }),
              }),
            })),
      (t[11] = B),
      (t[12] = R),
      (t[13] = i),
      (t[14] = r),
      (t[15] = K))
    : (K = t[15]);
  let q;
  t[16] !== u || t[17] !== l
    ? ((q =
        l == null
          ? void 0
          : (0, W.jsx)(s, {
              "aria-label": u.formatMessage({
                id: `chatgptConversations.gpts.notices.dismiss`,
                defaultMessage: `Dismiss migration notice`,
                description: `Accessible label for the close button on a GPT chat migration notice; hides the notice for this page session without migrating anything`,
              }),
              color: `ghost`,
              size: `icon`,
              uniform: !0,
              onClick: l,
              children: (0, W.jsx)(x, {}),
            })),
      (t[16] = u),
      (t[17] = l),
      (t[18] = q))
    : (q = t[18]);
  let J;
  return (
    t[19] !== H || t[20] !== G || t[21] !== K || t[22] !== q
      ? ((J = (0, W.jsx)(k, {
          variant: `announcement`,
          icon: V,
          stackOnNarrow: !0,
          wrapCtas: !0,
          title: H,
          content: G,
          customCtas: K,
          trailingAction: q,
        })),
        (t[19] = H),
        (t[20] = G),
        (t[21] = K),
        (t[22] = q),
        (t[23] = J))
      : (J = t[23]),
    J
  );
}
function V(e) {
  let t = (0, U.c)(20),
    { surface: n, onKeepUsingGpt: r, deadline: i } = e,
    l = m(),
    u = h(`2513446768`),
    d;
  if (t[0] !== u || t[1] !== i || t[2] !== l) {
    let e = i ?? N(u.get(`retirement_date`, ``));
    ((d = l.formatDate(e, { month: `long`, day: `numeric`, timeZone: `UTC` })),
      (t[0] = u),
      (t[1] = i),
      (t[2] = l),
      (t[3] = d));
  } else d = t[3];
  let f = d,
    p;
  if (n === `directory`) {
    let e;
    (t[4] === f
      ? (e = t[5])
      : ((e = (0, W.jsx)(c, {
          id: `chatgptConversations.gpts.blocked.directory.description`,
          defaultMessage: `GPTs can continue as plugins, but your workspace admins have disabled plugins. Your GPTs can’t be migrated and won’t be available after {deadline}.`,
          description: `Notice on GPT lists for creators whose Use plugins permission is disabled by workspace policy. Explains why their GPTs cannot migrate. The deadline is the localized UTC retirement month and day. Keep the complete two-sentence message together.`,
          values: { deadline: f },
        })),
        (t[4] = f),
        (t[5] = e)),
      (p = e));
  } else if (n === `migrated`) {
    let e;
    (t[6] === f
      ? (e = t[7])
      : ((e = (0, W.jsx)(c, {
          id: `chatgptConversations.gpts.blocked.migrated.description`,
          defaultMessage: `This GPT is now a plugin, but the plugin isn’t available with your current workspace settings. You can keep using this GPT until {deadline}.`,
          description: `Notice before and after continuing a migrated GPT chat, shown to its creator whose Use plugins permission is disabled. The original GPT remains usable until the localized UTC retirement month and day in deadline. Migration has already completed.`,
          values: { deadline: f },
        })),
        (t[6] = f),
        (t[7] = e)),
      (p = e));
  } else {
    let e;
    (t[8] === f
      ? (e = t[9])
      : ((e = (0, W.jsx)(c, {
          id: `chatgptConversations.gpts.blocked.gpt.description`,
          defaultMessage: `This GPT can continue as a plugin, but your workspace admins have disabled plugins. It can’t be migrated and won’t be available after {deadline}.`,
          description: `Notice in an unmigrated GPT's details or chat, shown to its creator whose Use plugins permission is disabled by workspace policy. The deadline is the localized UTC retirement month and day. The creator can still chat with the GPT until retirement.`,
          values: { deadline: f },
        })),
        (t[8] = f),
        (t[9] = e)),
      (p = e));
  }
  let g;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, W.jsx)(a, { asset: o, className: `text-secondary` })),
      (t[10] = g))
    : (g = t[10]);
  let _;
  t[11] !== f || t[12] !== n
    ? ((_ =
        n === `directory`
          ? (0, W.jsx)(c, {
              id: `chatgptConversations.gpts.blocked.directory.title`,
              defaultMessage: `GPTs will be retired on {deadline}`,
              description: `Heading on GPT lists for creators whose workspace Use plugins permission is disabled. The deadline is the localized UTC retirement month and day, without a year.`,
              values: { deadline: f },
            })
          : (0, W.jsx)(c, {
              id: `chatgptConversations.gpts.blocked.gpt.title`,
              defaultMessage: `This GPT will be retired on {deadline}`,
              description: `Heading in a GPT's details or chat for its creator whose workspace Use plugins permission is disabled. The deadline is the localized UTC retirement month and day, without a year.`,
              values: { deadline: f },
            })),
      (t[11] = f),
      (t[12] = n),
      (t[13] = _))
    : (_ = t[13]);
  let v;
  t[14] === r
    ? (v = t[15])
    : ((v =
        r == null
          ? void 0
          : (0, W.jsx)(s, {
              type: `button`,
              color: `primary`,
              size: `dialog`,
              onClick: r,
              children: (0, W.jsx)(c, {
                id: `chatgptConversations.gpts.blocked.keep_using_gpt.label`,
                defaultMessage: `Keep using GPT`,
                description: `Only action in the migrated GPT chat notice when its creator cannot use plugins. Reveals the existing composer with its draft preserved for this visit.`,
              }),
            })),
      (t[14] = r),
      (t[15] = v));
  let y;
  return (
    t[16] !== p || t[17] !== _ || t[18] !== v
      ? ((y = (0, W.jsx)(k, {
          variant: `announcement`,
          icon: g,
          stackOnNarrow: !0,
          wrapCtas: !0,
          title: _,
          content: p,
          customCtas: v,
        })),
        (t[16] = p),
        (t[17] = _),
        (t[18] = v),
        (t[19] = y))
      : (y = t[19]),
    y
  );
}
function H(e) {
  let t = (0, U.c)(35),
    { actionPlacement: r, currentGpt: i, onExplore: l } = e,
    u = r === void 0 ? `inline` : r,
    d = i !== void 0 && i,
    f = m(),
    p = h(`2513446768`),
    _ = h(`2562735250`),
    y;
  t[0] === _
    ? (y = t[1])
    : ((y = _.get(`enabled`, !1)), (t[0] = _), (t[1] = y));
  let b = y,
    { accountId: x } = n(),
    C;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = { preview: !1 }), (t[2] = C))
    : (C = t[2]);
  let { data: w } = O(void 0, C),
    T = P(w, g(`1355972088`)),
    { data: E } = v(S, x ?? ``, {
      enabled:
        b && x != null && w?.id === x && w.structure === `workspace` && T,
    }),
    D = b && w?.id === x && F(w, T, E?.permissions),
    M;
  t[3] !== p || t[4] !== f
    ? ((M = f.formatDate(N(p.get(`retirement_date`, ``)), {
        month: `long`,
        day: `numeric`,
        timeZone: `UTC`,
      })),
      (t[3] = p),
      (t[4] = f),
      (t[5] = M))
    : (M = t[5]);
  let I = M,
    L = u === `below` ? `w-full` : void 0,
    R = u === `below` ? `detailAction` : `dialog`,
    z;
  t[6] !== u || t[7] !== D || t[8] !== p || t[9] !== f.locale || t[10] !== l
    ? ((z = D
        ? l
        : (e) => {
            A({
              disposition: `new-tab`,
              event: e,
              href: j(f.locale, p.get(`learn_more_url`, ``)),
              initiator: `open_in_browser_bridge`,
              openTarget: u === `below` ? `external-browser` : void 0,
            });
          }),
      (t[6] = u),
      (t[7] = D),
      (t[8] = p),
      (t[9] = f.locale),
      (t[10] = l),
      (t[11] = z))
    : (z = t[11]);
  let B;
  t[12] === D
    ? (B = t[13])
    : ((B = D
        ? (0, W.jsx)(c, {
            id: `chatgptConversations.gpts.notices.explorePlugins`,
            defaultMessage: `Explore plugins`,
            description: `Button in the GPT retirement notice opening the Plugins directory`,
          })
        : (0, W.jsx)(c, {
            id: `chatgptConversations.gpts.notices.learnMore`,
            defaultMessage: `Learn more`,
            description: `Button in a GPT retirement notice for people who cannot use plugins. Opens the localized Knowledge Center article about GPT retirement in a new browser tab. Keep this label short.`,
          })),
      (t[12] = D),
      (t[13] = B));
  let V;
  t[14] !== B || t[15] !== L || t[16] !== R || t[17] !== z
    ? ((V = (0, W.jsx)(s, {
        className: L,
        color: `primary`,
        size: R,
        onClick: z,
        children: B,
      })),
      (t[14] = B),
      (t[15] = L),
      (t[16] = R),
      (t[17] = z),
      (t[18] = V))
    : (V = t[18]);
  let H = V,
    G;
  if (!D) {
    let e;
    (t[19] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, W.jsx)(c, {
          id: `chatgptConversations.gpts.notices.retirementLearnMore`,
          defaultMessage: `Learn more about the retirement of GPTs in the Knowledge Center.`,
          description: `Body of the GPT retirement notice on a GPT list, chat, or details dialog when the viewer cannot use plugins. Directs them to the Knowledge Center for retirement information; the adjacent Learn more button opens it in a new browser tab.`,
        })),
        (t[19] = e))
      : (e = t[19]),
      (G = e));
  } else if (d) {
    let e;
    (t[20] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, W.jsx)(c, {
          id: `chatgptConversations.gpts.notices.currentRetirement`,
          defaultMessage: `This GPT will only remain available if its creator migrates it to a plugin. Explore plugins, the new home for custom tools.`,
          description: `Retirement notice above an unmigrated GPT chat composer for a viewer who cannot migrate it but can use plugins. Explains that the creator must migrate this GPT for it to remain available, and directs the viewer to the Plugins directory.`,
        })),
        (t[20] = e))
      : (e = t[20]),
      (G = e));
  } else {
    let e;
    (t[21] === I
      ? (e = t[22])
      : ((e = (0, W.jsx)(c, {
          id: `chatgptConversations.gpts.notices.directoryRetirement`,
          defaultMessage: `GPTs migrated by their creators will remain available as plugins after {deadline}`,
          description: `Retirement notice in the GPT directory for users who can use plugins but have no eligible GPTs to migrate. Explains that GPTs migrated by their creators continue as plugins; deadline is the localized month and day when GPTs retire.`,
          values: { deadline: I },
        })),
        (t[21] = I),
        (t[22] = e)),
      (G = e));
  }
  let K = u === `below` ? `announcementInset` : `announcement`,
    q;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, W.jsx)(a, { asset: o, className: `text-secondary` })),
      (t[23] = q))
    : (q = t[23]);
  let J;
  t[24] === I
    ? (J = t[25])
    : ((J = (0, W.jsx)(c, {
        id: `chatgptConversations.gpts.notices.retirementTitle`,
        defaultMessage: `GPTs will be retired on {deadline}`,
        description: `Heading of the retirement notice in the GPT directory or a GPT chat for users who cannot migrate the GPT; deadline is a localized month and day`,
        values: { deadline: I },
      })),
      (t[24] = I),
      (t[25] = J));
  let Y = u === `inline` ? H : void 0,
    X;
  t[26] !== G || t[27] !== K || t[28] !== J || t[29] !== Y
    ? ((X = (0, W.jsx)(k, {
        variant: K,
        icon: q,
        stackOnNarrow: !0,
        wrapCtas: !0,
        title: J,
        content: G,
        customCtas: Y,
      })),
      (t[26] = G),
      (t[27] = K),
      (t[28] = J),
      (t[29] = Y),
      (t[30] = X))
    : (X = t[30]);
  let Z = X,
    Q;
  return (
    t[31] !== H || t[32] !== u || t[33] !== Z
      ? ((Q =
          u === `below`
            ? (0, W.jsxs)(`div`, {
                className: `flex w-full flex-col gap-2`,
                children: [Z, H],
              })
            : Z),
        (t[31] = H),
        (t[32] = u),
        (t[33] = Z),
        (t[34] = Q))
      : (Q = t[34]),
    Q
  );
}
var U, W;
function G() {
  return (G = e(() => {
    ((U = C()),
      i(),
      b(),
      l(),
      t(),
      d(),
      T(),
      D(),
      u(),
      E(),
      p(),
      w(),
      f(),
      r(),
      L(),
      R(),
      M(),
      (W = y()));
  }))();
}
export { G as i, B as n, H as r, V as t };
//# sourceMappingURL=notices-2d8418c32a64.js.map
