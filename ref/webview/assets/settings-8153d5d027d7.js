import { n as e, r as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ay as n,
  B5t as r,
  Bvt as i,
  Din as a,
  Ejt as o,
  Ey as s,
  Fy as c,
  GJt as l,
  Gjt as u,
  Gvt as d,
  Hdn as f,
  KJt as p,
  ME as m,
  Nin as h,
  Ny as g,
  Oin as _,
  PE as v,
  Q3 as y,
  QJt as b,
  Rdn as x,
  Rin as S,
  Sdn as C,
  Tdn as w,
  Ty as T,
  Wjt as E,
  Y5t as D,
  ZJt as O,
  _Yt as ee,
  _dn as k,
  cfn as A,
  d6 as te,
  d7t as j,
  dYt as M,
  eln as N,
  f7t as P,
  gC as F,
  gYt as I,
  gtt as L,
  i7t as R,
  kjt as z,
  lC as B,
  m7t as ne,
  mC as re,
  oC as V,
  pC as H,
  q7 as ie,
  sfn as U,
  uYt as W,
  udn as ae,
  vtt as G,
  y7t as oe,
} from "./app-shared-122c56612a72.js";
import {
  GD as se,
  Uln as ce,
  Vln as K,
  WD as le,
  XS as q,
  Yln as ue,
  ZS as de,
  aO as fe,
  bX as pe,
  iO as me,
  lp as he,
  nZt as ge,
  qln as _e,
  rO as J,
  sO as ve,
  tZt as ye,
  up as be,
  yX as xe,
} from "./app-initial-69cd8dbddec5.js";
import {
  c as Se,
  d as Ce,
  f as we,
  i as Te,
  l as Ee,
  m as De,
  n as Oe,
  p as ke,
  r as Ae,
  s as je,
  u as Me,
} from "./invitations-1bc197facdea.js";
import { n as Ne, t as Pe } from "./settings-loading-row-6008cab4f8c4.js";
import {
  a as Fe,
  c as Ie,
  d as Le,
  f as Re,
  o as ze,
  p as Be,
  u as Ve,
} from "./presentation-5073f6eacd6f.js";
import {
  n as He,
  r as Ue,
  t as We,
} from "./legacy-study-hours-schedule-eb5b695d8330.js";
function Ge(e) {
  let t = (0, Ke.c)(8),
    { isRefresh: n, onRetry: r } = e,
    i = n !== void 0 && n,
    a;
  t[0] === i
    ? (a = t[1])
    : ((a = (0, qe.jsx)(`span`, {
        role: `alert`,
        children: i
          ? (0, qe.jsx)(h, {
              id: `settings.chatGpt.parentalControls.refreshError`,
              defaultMessage: `Your family information couldn’t be refreshed`,
              description: `Nonblocking error in Parental controls when a background read fails; previously loaded family information and unsaved edits remain visible, and Retry refreshes them`,
            })
          : (0, qe.jsx)(h, {
              id: `settings.chatGpt.parentalControls.loadError`,
              defaultMessage: `Your family information couldn’t be loaded`,
              description: `Recoverable error in Parental controls settings when account eligibility, family membership, or the member list cannot be loaded; Retry repeats the failed read`,
            }),
      })),
      (t[0] = i),
      (t[1] = a));
  let o;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, qe.jsx)(h, {
        id: `settings.chatGpt.parentalControls.retry`,
        defaultMessage: `Retry`,
        description: `Button in Parental controls settings that retries loading the failed account or family information`,
      })),
      (t[2] = o))
    : (o = t[2]);
  let s;
  t[3] === r
    ? (s = t[4])
    : ((s = (0, qe.jsx)(m, {
        color: `secondary`,
        size: `toolbar`,
        onClick: r,
        children: o,
      })),
      (t[3] = r),
      (t[4] = s));
  let c;
  return (
    t[5] !== a || t[6] !== s
      ? ((c = (0, qe.jsx)(g, { label: a, control: s })),
        (t[5] = a),
        (t[6] = s),
        (t[7] = c))
      : (c = t[7]),
    c
  );
}
var Ke, qe;
function Je() {
  return (Je = e(() => {
    ((Ke = U()), _(), v(), c(), (qe = N()));
  }))();
}
function Ye(e) {
  let t = (0, Xe.c)(4),
    { status: n, onRetry: r } = e;
  if (n === `loading`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Ze.jsx)(g, { label: (0, Ze.jsx)(J, {}), control: null })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (n === `error`) {
    let e;
    return (
      t[1] === r
        ? (e = t[2])
        : ((e = (0, Ze.jsx)(Ge, { onRetry: r })), (t[1] = r), (t[2] = e)),
      e
    );
  }
  let i;
  return (
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, Ze.jsx)(g, {
          label: (0, Ze.jsx)(h, {
            id: `settings.chatGpt.parentalControls.personalAccountRequired`,
            defaultMessage: `Parental controls are available in your personal ChatGPT account`,
            description: `Message shown when Parental controls settings is opened outside an authenticated personal ChatGPT account, such as a business workspace`,
          }),
          control: null,
        })),
        (t[3] = i))
      : (i = t[3]),
    i
  );
}
var Xe, Ze;
function Qe() {
  return (Qe = e(() => {
    ((Xe = U()), _(), me(), c(), Je(), (Ze = N()));
  }))();
}
function $e(e) {
  let t = (0, rt.c)(39),
    { account: n } = e,
    r = ne(l),
    { userId: a, accountId: o } = n,
    s = ee(),
    c;
  t[0] !== o || t[1] !== a
    ? ((c = [`chatgpt-parental-controls`, a, o, `graduation-notices`]),
      (t[0] = o),
      (t[1] = a),
      (t[2] = c))
    : (c = t[2]);
  let u = c,
    d;
  t[3] === o
    ? (d = t[4])
    : ((d = (e) => {
        let { signal: t } = e;
        return i.safeGet(`/amphora/u18_graduation_unlink_setting_notices`, {
          additionalHeaders: { "ChatGPT-Account-ID": o },
          signal: t,
        });
      }),
      (t[3] = o),
      (t[4] = d));
  let f;
  t[5] !== u || t[6] !== d
    ? ((f = { queryKey: u, queryFn: d, staleTime: E.ONE_MINUTE, retry: !1 }),
      (t[5] = u),
      (t[6] = d),
      (t[7] = f))
    : (f = t[7]);
  let { data: p, isPending: _, isError: v, isFetching: y, refetch: b } = M(f),
    [x, S] = (0, it.useState)(null),
    [C, w] = (0, it.useState)(null),
    T = (0, it.useRef)(null),
    D,
    O;
  (t[8] !== o || t[9] !== s || t[10] !== a
    ? ((D = () => {
        let e = [`chatgpt-parental-controls`, a, o, `graduation-notices`];
        return () => {
          T.current != null &&
            (T.current.abort(),
            s.invalidateQueries({
              queryKey: e,
              exact: !0,
              refetchType: `none`,
            }));
        };
      }),
      (O = [o, s, a]),
      (t[8] = o),
      (t[9] = s),
      (t[10] = a),
      (t[11] = D),
      (t[12] = O))
    : ((D = t[11]), (O = t[12])),
    (0, it.useEffect)(D, O));
  let k;
  t[13] !== n || t[14] !== o || t[15] !== s || t[16] !== u || t[17] !== r
    ? ((k = function (e) {
        if (T.current != null || !Be(r, n)) return;
        let t = new AbortController();
        ((T.current = t),
          S(e),
          w(null),
          s
            .cancelQueries({ queryKey: u, exact: !0 })
            .then(async () => {
              if ((t.signal.throwIfAborted(), !Be(r, n))) {
                t.abort();
                return;
              }
              (await i.safePost(
                `/amphora/u18_graduation_unlink_setting_notices/dismiss`,
                {
                  additionalHeaders: { "ChatGPT-Account-ID": o },
                  requestBody: { notice_ids: e },
                  signal: t.signal,
                },
              ),
                t.signal.throwIfAborted(),
                await s.cancelQueries({ queryKey: u, exact: !0 }),
                t.signal.throwIfAborted(),
                s.setQueryData(u, (t) =>
                  t == null
                    ? t
                    : {
                        ...t,
                        notices: t.notices.filter((t) => !e.includes(t.id)),
                      },
                ));
            })
            .catch(() => {
              t.signal.aborted || w(e);
            })
            .finally(() => {
              (T.current === t && ((T.current = null), S(null)),
                s.invalidateQueries({
                  queryKey: u,
                  exact: !0,
                  refetchType:
                    !t.signal.aborted && Be(r, n) ? `active` : `none`,
                }));
            }));
      }),
      (t[13] = n),
      (t[14] = o),
      (t[15] = s),
      (t[16] = u),
      (t[17] = r),
      (t[18] = k))
    : (k = t[18]);
  let A = k,
    te;
  t[19] !== _ || t[20] !== x
    ? ((te =
        _ || x != null
          ? (0, Y.jsx)(Pe, {
              children: (0, Y.jsx)(h, {
                id: `settings.chatGpt.familyUnlink.notices.pending`,
                defaultMessage: `{action, select, dismiss {Dismissing account-linking updates…} other {Loading account-linking updates…}}`,
                description: `Loading state in Parental controls. action dismiss means an explicit request to dismiss graduation notices is pending; otherwise notices are being loaded.`,
                values: { action: x == null ? `load` : `dismiss` },
              }),
            })
          : null),
      (t[19] = _),
      (t[20] = x),
      (t[21] = te))
    : (te = t[21]);
  let j;
  t[22] !== v || t[23] !== y || t[24] !== b
    ? ((j = v
        ? (0, Y.jsx)(g, {
            label: (0, Y.jsx)(`span`, {
              role: `alert`,
              children: (0, Y.jsx)(h, {
                id: `settings.chatGpt.familyUnlink.notices.loadError`,
                defaultMessage: `Updates about parental controls couldn’t be loaded`,
                description: `Recoverable error loading graduation and account-unlink notices in Parental controls; it does not mean family membership is unavailable`,
              }),
            }),
            control: (0, Y.jsx)(m, {
              color: `secondary`,
              size: `toolbar`,
              type: `button`,
              loading: y,
              onClick: () => void b(),
              children: (0, Y.jsx)(h, {
                id: `common.retry`,
                defaultMessage: `Retry`,
                description: `Button to retry an operation after an error`,
              }),
            }),
          })
        : null),
      (t[22] = v),
      (t[23] = y),
      (t[24] = b),
      (t[25] = j))
    : (j = t[25]);
  let N;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = [`teen`, `parent`]), (t[26] = N))
    : (N = t[26]);
  let P;
  t[27] !== p?.notices || t[28] !== A || t[29] !== x
    ? ((P = N.map((e) => {
        let t = p?.notices?.filter(
          (t) => t.recipient_type === e && !x?.includes(t.id),
        );
        return t == null
          ? null
          : (0, Y.jsx)(
              et,
              { notices: t, isPending: x != null, onDismiss: A },
              e,
            );
      })),
      (t[27] = p?.notices),
      (t[28] = A),
      (t[29] = x),
      (t[30] = P))
    : (P = t[30]);
  let F;
  t[31] !== A || t[32] !== C
    ? ((F =
        C == null
          ? null
          : (0, Y.jsx)(g, {
              label: (0, Y.jsx)(`span`, {
                role: `alert`,
                children: (0, Y.jsx)(h, {
                  id: `settings.chatGpt.familyUnlink.notices.dismissError`,
                  defaultMessage: `These updates couldn’t be dismissed. Please try again.`,
                  description: `Error after dismissing a captured group of graduation notices fails; Retry repeats only that group, preserving any newer notice`,
                }),
              }),
              control: (0, Y.jsx)(m, {
                color: `secondary`,
                size: `toolbar`,
                type: `button`,
                onClick: () => A(C),
                children: (0, Y.jsx)(h, {
                  id: `common.retry`,
                  defaultMessage: `Retry`,
                  description: `Button to retry an operation after an error`,
                }),
              }),
            })),
      (t[31] = A),
      (t[32] = C),
      (t[33] = F))
    : (F = t[33]);
  let I;
  return (
    t[34] !== P || t[35] !== F || t[36] !== te || t[37] !== j
      ? ((I = (0, Y.jsxs)(Y.Fragment, { children: [te, j, P, F] })),
        (t[34] = P),
        (t[35] = F),
        (t[36] = te),
        (t[37] = j),
        (t[38] = I))
      : (I = t[38]),
    I
  );
}
function et(e) {
  let t = (0, rt.c)(24),
    { notices: n, isPending: r, onDismiss: i } = e,
    a = S(),
    o = n[0];
  if (!o) return null;
  let s = o.learn_more_url,
    c;
  t[0] !== a || t[1] !== n
    ? ((c = a.formatList(n.map(nt))), (t[0] = a), (t[1] = n), (t[2] = c))
    : (c = t[2]);
  let l = c,
    u;
  if (o.recipient_type === `teen`) {
    let e;
    (t[3] === s
      ? (e = t[4])
      : ((e = s
          ? (0, Y.jsx)(h, {
              id: `amphora.settings.u18GraduationUnlinkNotice.teen.description`,
              defaultMessage: `Parental controls have been removed because you’re no longer using ChatGPT’s teen experience. <learnMoreLink>Learn more</learnMoreLink>`,
              description: `Description for a parental controls settings callout shown to a teen after age verification removes family account linking. <learnMoreLink> wraps the linked text.`,
              values: {
                learnMoreLink: (e) =>
                  (0, Y.jsx)(K, {
                    appearance: `secondary`,
                    href: s,
                    initiator: `open_in_browser_bridge`,
                    children: e,
                  }),
              },
            })
          : (0, Y.jsx)(h, {
              id: `amphora.settings.u18GraduationUnlinkNotice.teen.descriptionWithoutLearnMore`,
              defaultMessage: `Parental controls have been removed because you’re no longer using ChatGPT’s teen experience`,
              description: `Description for a parental controls settings callout shown to a teen after age verification removes family account linking when no Help Center URL is available.`,
            })),
        (t[3] = s),
        (t[4] = e)),
      (u = e));
  } else {
    let e;
    (t[5] !== s || t[6] !== n.length || t[7] !== l
      ? ((e = s
          ? (0, Y.jsx)(h, {
              id: `amphora.settings.u18GraduationUnlinkNotice.parent.description`,
              defaultMessage: `{teenCount, plural, one {You’re no longer listed as {teenDisplayNames}’s parent or guardian. Their account has been updated based on their age.} other {You’re no longer listed as the parent or guardian for {teenDisplayNames}. Their accounts have been updated based on their ages.}} <learnMoreLink>Learn more</learnMoreLink>`,
              description: `Description for a parental controls settings callout shown to a parent after one or more teens' age verification removes family account linking. {teenDisplayNames} is the formatted list of teen display names. <learnMoreLink> wraps the linked text.`,
              values: {
                teenCount: n.length,
                teenDisplayNames: l,
                learnMoreLink: (e) =>
                  (0, Y.jsx)(K, {
                    appearance: `secondary`,
                    href: s,
                    initiator: `open_in_browser_bridge`,
                    children: e,
                  }),
              },
            })
          : (0, Y.jsx)(h, {
              id: `amphora.settings.u18GraduationUnlinkNotice.parent.descriptionWithoutLearnMore`,
              defaultMessage: `{teenCount, plural, one {You’re no longer listed as {teenDisplayNames}’s parent or guardian. Their account has been updated based on their age.} other {You’re no longer listed as the parent or guardian for {teenDisplayNames}. Their accounts have been updated based on their ages.}}`,
              description: `Description for a parental controls settings callout shown to a parent after one or more teens' age verification removes family account linking when no Help Center URL is available. {teenDisplayNames} is the formatted list of teen display names.`,
              values: { teenCount: n.length, teenDisplayNames: l },
            })),
        (t[5] = s),
        (t[6] = n.length),
        (t[7] = l),
        (t[8] = e))
      : (e = t[8]),
      (u = e));
  }
  let d;
  t[9] === u
    ? (d = t[10])
    : ((d = (0, Y.jsx)(`span`, {
        className: `break-words select-text`,
        children: u,
      })),
      (t[9] = u),
      (t[10] = d));
  let f;
  t[11] === a
    ? (f = t[12])
    : ((f = a.formatMessage({
        id: `settings.chatGpt.parentalControls.closeGraduationNotice`,
        defaultMessage: `Close`,
        description: `Closes the parental controls notice about account linking being removed after age verification`,
      })),
      (t[11] = a),
      (t[12] = f));
  let p;
  t[13] !== n || t[14] !== i
    ? ((p = () => i(n.map(tt))), (t[13] = n), (t[14] = i), (t[15] = p))
    : (p = t[15]);
  let g;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, Y.jsx)(L, {})), (t[16] = g))
    : (g = t[16]);
  let _;
  t[17] !== r || t[18] !== f || t[19] !== p
    ? ((_ = (0, Y.jsx)(m, {
        color: `ghost`,
        size: `iconCircle`,
        "aria-label": f,
        disabled: r,
        onClick: p,
        children: g,
      })),
      (t[17] = r),
      (t[18] = f),
      (t[19] = p),
      (t[20] = _))
    : (_ = t[20]);
  let v;
  return (
    t[21] !== d || t[22] !== _
      ? ((v = (0, Y.jsx)(ye, {
          variant: `callout`,
          content: d,
          trailingAction: _,
        })),
        (t[21] = d),
        (t[22] = _),
        (t[23] = v))
      : (v = t[23]),
    v
  );
}
function tt(e) {
  return e.id;
}
function nt(e) {
  return e.teen_display_name;
}
var rt, it, Y;
function at() {
  return (at = e(() => {
    ((rt = U()),
      W(),
      I(),
      P(),
      (it = A()),
      _(),
      d(),
      ge(),
      v(),
      ce(),
      G(),
      p(),
      Ne(),
      c(),
      u(),
      Re(),
      (Y = N()));
  }))();
}
function ot(e) {
  return ft.safeParse(e).success;
}
function st(e) {
  return { ...e, blocks: e.blocks.map((e) => ({ ...e, days: [...e.days] })) };
}
function ct(e, t) {
  switch (t.type) {
    case `set_enabled`:
      return {
        ...e,
        enabled: t.enabled,
        blocks:
          t.enabled && e.blocks.length === 0 && t.initialBlock != null
            ? [t.initialBlock]
            : e.blocks,
      };
    case `update_block`:
      return {
        ...e,
        blocks: e.blocks.map((e) =>
          e.id === t.blockId ? { ...e, ...t.update } : e,
        ),
      };
    case `add_block`:
      return { ...e, blocks: [...e.blocks, t.block] };
    case `remove_block`:
      return { ...e, blocks: e.blocks.filter((e) => e.id !== t.blockId) };
  }
}
function lt(e) {
  if (e.enabled && e.blocks.length === 0) return `missing_blocks`;
  if (e.blocks.length > ut) return `too_many_blocks`;
  let t = new Set();
  for (let n of e.blocks) {
    if (n.id.trim().length === 0) return `invalid_block_id`;
    if (t.has(n.id)) return `duplicate_block_id`;
    if ((t.add(n.id), n.days.length === 0)) return `missing_days`;
    if (
      n.days.length > X.length ||
      new Set(n.days).size !== n.days.length ||
      n.days.some((e) => !X.includes(e))
    )
      return `invalid_days`;
    if (!dt.test(n.start_time) || !dt.test(n.end_time)) return `invalid_time`;
    if (n.start_time === n.end_time) return `same_time`;
  }
}
var X, ut, dt, ft;
function pt() {
  return (pt = e(() => {
    (ae(),
      (X = [
        `monday`,
        `tuesday`,
        `wednesday`,
        `thursday`,
        `friday`,
        `saturday`,
        `sunday`,
      ]),
      (ut = 12),
      (dt = /^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/),
      (ft = x({
        enabled: w(),
        blocks: C(
          x({ id: f(), days: C(k(X)), start_time: f(), end_time: f() }),
        ),
      })));
  }))();
}
function mt(e) {
  let t = e?.quiet_hours_schedule;
  if (t != null) return ot(t) ? t : void 0;
  let n = xt.safeParse(e?.[vt]),
    r = n.success ? n.data : void 0;
  if (r?.enabled !== !0)
    return r == null ? void 0 : { enabled: !1, blocks: [] };
  if (
    typeof r.start_time == `string` &&
    typeof r.end_time == `string` &&
    r.start_time !== r.end_time
  )
    return {
      enabled: !0,
      blocks: [
        {
          id: `web-legacy-quiet-hours`,
          days: [...X],
          start_time: r.start_time,
          end_time: r.end_time,
        },
      ],
    };
}
function ht(e) {
  let t = e?.study_hours_schedule;
  return ot(t) ? t : void 0;
}
function gt(e) {
  let t = lt(e);
  if (t != null) return t;
  let n = new Map(X.map((e) => [e, []]));
  for (let t of e.blocks) {
    let e = _t(t.start_time),
      r = _t(t.end_time);
    for (let i of t.days)
      if ((n.get(i)?.push([e, e < r ? r : yt]), e > r)) {
        let e = X[(X.indexOf(i) + 1) % X.length];
        e != null && n.get(e)?.push([0, r]);
      }
  }
  if (e.enabled)
    for (let e of n.values()) {
      let t = 0,
        n,
        r;
      for (let [i, a] of e.sort(([e], [t]) => e - t))
        n == null || r == null
          ? ((n = i), (r = a))
          : i > r
            ? ((t += r - n), (n = i), (r = a))
            : (r = Math.max(r, a));
      if ((n != null && r != null && (t += r - n), yt - t < bt))
        return `insufficient_break`;
    }
}
function _t(e) {
  let [t, n] = e.split(`:`).map(Number);
  return (t ?? 0) * 60 + (n ?? 0);
}
var vt, yt, bt, xt;
function St() {
  return (St = e(() => {
    (ae(),
      pt(),
      (vt = `rKAMeJfyrM_settings`),
      (yt = 1440),
      (bt = 5),
      (xt = x({
        enabled: w().optional(),
        start_time: f().nullable().optional(),
        end_time: f().nullable().optional(),
      })));
  }))();
}
var Ct, wt;
function Tt() {
  return (Tt = e(() => {
    (_(),
      (Ct = a({
        missing_blocks: {
          id: `chatgpt.parental_controls.quiet_hours.error.missing_blocks`,
          defaultMessage: `Add at least one quiet hours block`,
          description: `Validation error in web parental controls when an enabled Quiet Hours schedule contains no recurring blocks.`,
        },
        too_many_blocks: {
          id: `chatgpt.parental_controls.quiet_hours.error.too_many_blocks`,
          defaultMessage: `Quiet hours can have at most 12 blocks`,
          description: `Validation error in web parental controls when a recurring Quiet Hours schedule exceeds the backend's twelve-block maximum.`,
        },
        invalid_block_id: {
          id: `chatgpt.parental_controls.quiet_hours.error.invalid_block_id`,
          defaultMessage: `Each quiet hours block needs a valid identifier`,
          description: `Validation error in web parental controls when a recurring Quiet Hours block has an empty or whitespace-only identifier.`,
        },
        duplicate_block_id: {
          id: `chatgpt.parental_controls.quiet_hours.error.duplicate_block_id`,
          defaultMessage: `Each quiet hours block needs a unique identifier`,
          description: `Validation error in web parental controls when multiple recurring Quiet Hours blocks share the same identifier.`,
        },
        missing_days: {
          id: `chatgpt.parental_controls.quiet_hours.error.missing_days`,
          defaultMessage: `Select at least one day for each block`,
          description: `Validation error in web parental controls when a recurring Quiet Hours block has no selected local weekday.`,
        },
        invalid_days: {
          id: `chatgpt.parental_controls.quiet_hours.error.invalid_days`,
          defaultMessage: `Each block needs valid, non-repeating days`,
          description: `Validation error in web parental controls when a recurring Quiet Hours block includes an invalid or duplicate local weekday.`,
        },
        invalid_time: {
          id: `chatgpt.parental_controls.quiet_hours.error.invalid_time`,
          defaultMessage: `Enter a valid start and end time for each block`,
          description: `Validation error in web parental controls when a recurring Quiet Hours block has a missing or invalid local start or end time.`,
        },
        same_time: {
          id: `chatgpt.parental_controls.quiet_hours.error.same_time`,
          defaultMessage: `Start and end times must be different for each block`,
          description: `Validation error in web parental controls when a recurring Quiet Hours block starts and ends at the same local time.`,
        },
        insufficient_break: {
          id: `chatgpt.parental_controls.quiet_hours.error.insufficient_break`,
          defaultMessage: `Quiet hours must leave at least five minutes available each day`,
          description: `Validation error in web parental controls when the combined recurring Quiet Hours blocks, including overlapping and overnight blocks, leave fewer than five unblocked minutes on a local weekday.`,
        },
      })),
      (wt = a({
        missing_blocks: {
          id: `chatgpt.parental_controls.study_hours.error.missing_blocks`,
          defaultMessage: `Add at least one study hours block`,
          description: `Validation error in web parental controls when a parent enables Study Hours without configuring a recurring schedule block.`,
        },
        too_many_blocks: {
          id: `chatgpt.parental_controls.study_hours.error.too_many_blocks`,
          defaultMessage: `Study hours can have at most 12 blocks`,
          description: `Validation error in web parental controls when a parent configures more than the twelve Study Hours blocks accepted by the backend.`,
        },
        invalid_block_id: {
          id: `chatgpt.parental_controls.study_hours.error.invalid_block_id`,
          defaultMessage: `Each study hours block needs a valid identifier`,
          description: `Validation error in web parental controls when a recurring Study Hours block has an empty or whitespace-only identifier.`,
        },
        duplicate_block_id: {
          id: `chatgpt.parental_controls.study_hours.error.duplicate_block_id`,
          defaultMessage: `Each study hours block needs a unique identifier`,
          description: `Validation error in web parental controls when multiple recurring Study Hours blocks share the same identifier.`,
        },
      })));
  }))();
}
function Et(e, t) {
  let n = e.amphora_locks;
  return n == null
    ? !1
    : typeof n != `object` ||
        Array.isArray(n) ||
        Object.values(n).some((e) => typeof e != `boolean`)
      ? !0
      : t.some((e) => n[e] === !0);
}
function Dt(e) {
  let t = (0, At.c)(61),
    {
      item: n,
      description: r,
      settings: i,
      isSelf: a,
      pending: o,
      editing: s,
      onEditingChange: c,
      onSave: l,
    } = e,
    u = (0, jt.useId)(),
    d;
  t[0] === n.settings
    ? (d = t[1])
    : ((d = n.settings?.includes(`study_hours_schedule`) ?? !1),
      (t[0] = n.settings),
      (t[1] = d));
  let f = d,
    p = f ? `study_hours_schedule` : `quiet_hours_schedule`,
    _,
    v,
    y,
    b;
  if (
    t[2] !== p ||
    t[3] !== a ||
    t[4] !== n.settings ||
    t[5] !== i ||
    t[6] !== f
  ) {
    y = f ? ht(i) : mt(i);
    let e;
    t[11] !== p || t[12] !== n.settings
      ? ((e = n.settings ?? [p]),
        (t[11] = p),
        (t[12] = n.settings),
        (t[13] = e))
      : (e = t[13]);
    let r = e;
    if (f) {
      let e;
      (t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = [`study_hours_schedule`, `default_to_study_mode`]), (t[14] = e))
        : (e = t[14]),
        (r = e));
    } else if (i.quiet_hours_schedule != null) {
      let e;
      (t[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = [`quiet_hours_schedule`]), (t[15] = e))
        : (e = t[15]),
        (r = e));
    }
    let o;
    (t[16] !== a || t[17] !== r || t[18] !== i
      ? ((o = a && Et(i, r)),
        (t[16] = a),
        (t[17] = r),
        (t[18] = i),
        (t[19] = o))
      : (o = t[19]),
      (v = o),
      (_ =
        f && i.default_to_study_mode === !0 && i.study_hours_schedule == null),
      (b =
        ((i[p] != null || (!f && i.rKAMeJfyrM_settings != null)) &&
          y == null) ||
        (y != null && (f ? lt(y) : gt(y)) != null)),
      (t[2] = p),
      (t[3] = a),
      (t[4] = n.settings),
      (t[5] = i),
      (t[6] = f),
      (t[7] = _),
      (t[8] = v),
      (t[9] = y),
      (t[10] = b));
  } else ((_ = t[7]), (v = t[8]), (y = t[9]), (b = t[10]));
  let x = b,
    S;
  t[20] === y
    ? (S = t[21])
    : ((S = () => st(y ?? { enabled: !1, blocks: [] })),
      (t[20] = y),
      (t[21] = S));
  let [C, w] = (0, jt.useState)(S),
    [T, E] = (0, jt.useState)(_);
  if (s && C) {
    let e;
    t[22] !== C || t[23] !== T
      ? ((e = (e) => {
          (w(T ? We(C, e) : ct(C, e)), E(!1));
        }),
        (t[22] = C),
        (t[23] = T),
        (t[24] = e))
      : (e = t[24]);
    let i;
    t[25] !== C || t[26] !== p || t[27] !== c || t[28] !== l
      ? ((i = async () => {
          try {
            (await l({ feature: p, value: C }), c(!1));
          } catch (e) {
            let t = e;
            if (
              t instanceof z &&
              t.status === 403 &&
              t.errorCode === `feature-locked-by-owner`
            )
              c(!1);
            else throw t;
          }
        }),
        (t[25] = C),
        (t[26] = p),
        (t[27] = c),
        (t[28] = l),
        (t[29] = i))
      : (i = t[29]);
    let a;
    t[30] === c ? (a = t[31]) : ((a = () => c(!1)), (t[30] = c), (t[31] = a));
    let s;
    return (
      t[32] !== r ||
      t[33] !== C ||
      t[34] !== n.label ||
      t[35] !== T ||
      t[36] !== _ ||
      t[37] !== v ||
      t[38] !== o ||
      t[39] !== y ||
      t[40] !== f ||
      t[41] !== e ||
      t[42] !== i ||
      t[43] !== a ||
      t[44] !== x
        ? ((s = (0, Z.jsx)(Ot, {
            label: n.label,
            description: r,
            draft: C,
            current: y,
            legacyStudy: _,
            legacyDisplay: T,
            study: f,
            locked: v,
            unsupported: x,
            pending: o,
            onChange: e,
            onSave: i,
            onCancel: a,
          })),
          (t[32] = r),
          (t[33] = C),
          (t[34] = n.label),
          (t[35] = T),
          (t[36] = _),
          (t[37] = v),
          (t[38] = o),
          (t[39] = y),
          (t[40] = f),
          (t[41] = e),
          (t[42] = i),
          (t[43] = a),
          (t[44] = x),
          (t[45] = s))
        : (s = t[45]),
      s
    );
  }
  let D;
  t[46] !== _ || t[47] !== y?.enabled || t[48] !== x
    ? ((D = x
        ? (0, Z.jsx)(h, {
            id: `chatgpt.parental_controls.quiet_hours.status.unsupported`,
            defaultMessage: `Unsupported schedule`,
            description: `Status for a saved Quiet Hours or Study Hours schedule that cannot be edited without risking its existing data`,
          })
        : y?.enabled || _
          ? (0, Z.jsx)(h, {
              id: `chatgpt.recurring_schedule.status.scheduled`,
              defaultMessage: `Scheduled`,
              description: `Status when Quiet Hours or Study Hours is enabled`,
            })
          : (0, Z.jsx)(h, {
              id: `settings.chatGpt.parentalControls.notScheduled`,
              defaultMessage: `Not scheduled`,
              description: `Status when Quiet Hours or Study Hours is disabled`,
            })),
      (t[46] = _),
      (t[47] = y?.enabled),
      (t[48] = x),
      (t[49] = D))
    : (D = t[49]);
  let O;
  t[50] !== _ ||
  t[51] !== c ||
  t[52] !== o ||
  t[53] !== y ||
  t[54] !== D ||
  t[55] !== u
    ? ((O = (e) =>
        (0, Z.jsxs)(m, {
          ...e,
          "aria-labelledby": `${e[`aria-labelledby`]} ${u}`,
          color: `ghostSecondary`,
          size: `compact`,
          disabled: o,
          onClick: () => {
            (w(st(y ?? { enabled: !1, blocks: [] })), E(_), c(!0));
          },
          children: [
            (0, Z.jsx)(`span`, { id: u, children: D }),
            (0, Z.jsx)(te, {}),
          ],
        })),
      (t[50] = _),
      (t[51] = c),
      (t[52] = o),
      (t[53] = y),
      (t[54] = D),
      (t[55] = u),
      (t[56] = O))
    : (O = t[56]);
  let ee;
  return (
    t[57] !== r || t[58] !== n.label || t[59] !== O
      ? ((ee = (0, Z.jsx)(g, { label: n.label, description: r, control: O })),
        (t[57] = r),
        (t[58] = n.label),
        (t[59] = O),
        (t[60] = ee))
      : (ee = t[60]),
    ee
  );
}
function Ot(e) {
  let t = (0, At.c)(87),
    {
      label: r,
      description: i,
      draft: a,
      current: o,
      legacyStudy: s,
      legacyDisplay: c,
      study: l,
      locked: u,
      unsupported: d,
      pending: f,
      onChange: p,
      onSave: _,
      onCancel: v,
    } = e,
    b = u !== void 0 && u,
    x = d !== void 0 && d,
    C = S(),
    w = b || x,
    [E, D] = (0, jt.useState)(),
    [O, ee] = (0, jt.useState)(),
    [k, A] = (0, jt.useState)(!1),
    [j, M] = (0, jt.useState)(!1),
    N = w || f || k,
    P;
  t[0] !== a || t[1] !== c
    ? ((P = c ? He() : a), (t[0] = a), (t[1] = c), (t[2] = P))
    : (P = t[2]);
  let F = P,
    I;
  t[3] !== a || t[4] !== l
    ? ((I = l ? lt(a) : gt(a)), (t[3] = a), (t[4] = l), (t[5] = I))
    : (I = t[5]);
  let L = I,
    R;
  t[6] !== o || t[7] !== a || t[8] !== c || t[9] !== s
    ? ((R =
        JSON.stringify(a) !==
          JSON.stringify(o ?? { enabled: !1, blocks: [] }) ||
        (s && !c)),
      (t[6] = o),
      (t[7] = a),
      (t[8] = c),
      (t[9] = s),
      (t[10] = R))
    : (R = t[10]);
  let z = R,
    B = L == null ? void 0 : Ct[L];
  l &&
    (L === `missing_blocks` ||
      L === `too_many_blocks` ||
      L === `invalid_block_id` ||
      L === `duplicate_block_id`) &&
    (B = wt[L]);
  let ne;
  t[11] === l
    ? (ne = t[12])
    : ((ne = () => ({
        id: crypto.randomUUID(),
        days: X.slice(0, 5),
        start_time: l ? `16:00` : `22:00`,
        end_time: l ? `20:00` : `07:00`,
      })),
      (t[11] = l),
      (t[12] = ne));
  let V = ne,
    H;
  t[13] === C
    ? (H = t[14])
    : ((H = (e) =>
        C.formatDate(new Date(Date.UTC(2026, 0, 5 + e)), {
          weekday: `long`,
          timeZone: `UTC`,
        })),
      (t[13] = C),
      (t[14] = H));
  let ie = H,
    U;
  t[15] !== N || t[16] !== z || t[17] !== C || t[18] !== L || t[19] !== _
    ? ((U = (e) => {
        (e.preventDefault(),
          !N &&
            z &&
            (ee(void 0),
            M(!0),
            !L &&
              (A(!0),
              _()
                .catch((e) => {
                  ee(
                    e instanceof Error && e.message.length > 0
                      ? e.message
                      : C.formatMessage({
                          id: `chatgpt.parental_controls.quiet_hours.error.save`,
                          defaultMessage: `Couldn't update this schedule. Try again.`,
                          description: `Fallback inline error when saving a Quiet Hours or Study Hours schedule fails; the draft remains available for retry`,
                        }),
                  );
                })
                .finally(() => A(!1)))));
      }),
      (t[15] = N),
      (t[16] = z),
      (t[17] = C),
      (t[18] = L),
      (t[19] = _),
      (t[20] = U))
    : (U = t[20]);
  let W;
  t[21] === r
    ? (W = t[22])
    : ((W = (0, Z.jsx)(`h3`, {
        className: `text-base font-medium`,
        children: r,
      })),
      (t[21] = r),
      (t[22] = W));
  let ae;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = (0, Z.jsx)(h, {
        id: `chatgpt.recurring_schedule.status.scheduled`,
        defaultMessage: `Scheduled`,
        description: `Status when Quiet Hours or Study Hours is enabled`,
      })),
      (t[23] = ae))
    : (ae = t[23]);
  let G;
  t[24] !== N ||
  t[25] !== V ||
  t[26] !== a ||
  t[27] !== p ||
  t[28] !== F.enabled
    ? ((G = (e) =>
        (0, Z.jsx)(re, {
          ...e,
          checked: F.enabled,
          disabled: N,
          onChange: (e) =>
            p({
              type: `set_enabled`,
              enabled: e,
              initialBlock: e && !a.blocks.length ? V() : void 0,
            }),
        })),
      (t[24] = N),
      (t[25] = V),
      (t[26] = a),
      (t[27] = p),
      (t[28] = F.enabled),
      (t[29] = G))
    : (G = t[29]);
  let oe;
  t[30] !== i || t[31] !== G
    ? ((oe = (0, Z.jsx)(g, { label: ae, description: i, control: G })),
      (t[30] = i),
      (t[31] = G),
      (t[32] = oe))
    : (oe = t[32]);
  let se;
  t[33] === b
    ? (se = t[34])
    : ((se =
        b &&
        (0, Z.jsx)(`p`, {
          role: `status`,
          className: `text-sm text-secondary`,
          children: (0, Z.jsx)(h, {
            id: `chatgpt.parental_controls.quiet_hours.status.managed_by_parent`,
            defaultMessage: `Managed by your parent`,
            description: `Read-only status when a teen views a schedule locked by their parent`,
          }),
        })),
      (t[33] = b),
      (t[34] = se));
  let ce;
  t[35] === x
    ? (ce = t[36])
    : ((ce =
        x &&
        (0, Z.jsx)(`p`, {
          role: `alert`,
          className: `text-sm text-danger`,
          children: (0, Z.jsx)(h, {
            id: `chatgpt.parental_controls.quiet_hours.unsupported.help_text`,
            defaultMessage: `This schedule can't be edited here. Your existing settings have been preserved.`,
            description: `Warning for an unsupported schedule; existing saved data is preserved`,
          }),
        })),
      (t[35] = x),
      (t[36] = ce));
  let K;
  t[37] !== N ||
  t[38] !== C ||
  t[39] !== p ||
  t[40] !== F.blocks ||
  t[41] !== F.enabled
    ? ((K =
        F.enabled &&
        F.blocks.map((e, t) =>
          (0, Z.jsxs)(
            `fieldset`,
            {
              className: `min-w-0`,
              disabled: N,
              children: [
                (0, Z.jsx)(`legend`, {
                  className: `sr-only`,
                  children: C.formatMessage(
                    {
                      id: `chatgpt.recurring_schedule.block.accessibility.label`,
                      defaultMessage: `Schedule block {number}`,
                      description: `Screen-reader label for a recurring schedule block; number is its one-based position`,
                    },
                    { number: t + 1 },
                  ),
                }),
                (0, Z.jsxs)(T, {
                  children: [
                    (0, Z.jsx)(g, {
                      size: `compact`,
                      label: (0, Z.jsx)(h, {
                        id: `chatgpt.recurring_schedule.block.start_time.label`,
                        defaultMessage: `Start time`,
                        description: `Start time for a Quiet Hours or Study Hours block`,
                      }),
                      control: (t) =>
                        (0, Z.jsx)(`div`, {
                          className: `w-36`,
                          children: (0, Z.jsx)(_e, {
                            ...t,
                            type: `time`,
                            step: 60,
                            name: `start-${e.id}`,
                            value: e.start_time,
                            onChange: (t) =>
                              p({
                                type: `update_block`,
                                blockId: e.id,
                                update: { start_time: t.target.value },
                              }),
                          }),
                        }),
                    }),
                    (0, Z.jsx)(g, {
                      size: `compact`,
                      label: (0, Z.jsx)(h, {
                        id: `chatgpt.recurring_schedule.block.end_time.label`,
                        defaultMessage: `End time`,
                        description: `End time for a Quiet Hours or Study Hours block`,
                      }),
                      control: (t) =>
                        (0, Z.jsx)(`div`, {
                          className: `w-36`,
                          children: (0, Z.jsx)(_e, {
                            ...t,
                            type: `time`,
                            step: 60,
                            name: `end-${e.id}`,
                            value: e.end_time,
                            onChange: (t) =>
                              p({
                                type: `update_block`,
                                blockId: e.id,
                                update: { end_time: t.target.value },
                              }),
                          }),
                        }),
                    }),
                    (0, Z.jsx)(n, {
                      label: (0, Z.jsx)(h, {
                        id: `chatgpt.recurring_schedule.block.days.label`,
                        defaultMessage: `Days`,
                        description: `Opens the weekday selector for a schedule block`,
                      }),
                      trailing: (0, Z.jsxs)(Z.Fragment, {
                        children: [
                          (0, Z.jsx)(kt, { days: e.days }),
                          (0, Z.jsx)(te, {}),
                        ],
                      }),
                      disabled: N,
                      onClick: () => D({ ...e, days: [...e.days] }),
                    }),
                    e.end_time < e.start_time &&
                      (0, Z.jsx)(`p`, {
                        className: `px-4 py-3 text-xs text-secondary`,
                        children: (0, Z.jsx)(h, {
                          id: `chatgpt.parental_controls.quiet_hours.block.overnight.help_text`,
                          defaultMessage: `Ends the next day`,
                          description: `Helper text inside a schedule block whose end time is on the following day`,
                        }),
                      }),
                    F.blocks.length > 1 &&
                      (0, Z.jsx)(n, {
                        label: (0, Z.jsx)(`span`, {
                          className: `text-danger`,
                          children: (0, Z.jsx)(h, {
                            id: `chatgpt.recurring_schedule.block.button.delete`,
                            defaultMessage: `Delete block`,
                            description: `Removes a block from the unsaved schedule`,
                          }),
                        }),
                        disabled: N,
                        onClick: () =>
                          p({ type: `remove_block`, blockId: e.id }),
                      }),
                  ],
                }),
              ],
            },
            e.id,
          ),
        )),
      (t[37] = N),
      (t[38] = C),
      (t[39] = p),
      (t[40] = F.blocks),
      (t[41] = F.enabled),
      (t[42] = K))
    : (K = t[42]);
  let le;
  t[43] !== N ||
  t[44] !== V ||
  t[45] !== a ||
  t[46] !== p ||
  t[47] !== F.enabled
    ? ((le =
        F.enabled &&
        (0, Z.jsx)(m, {
          className: `justify-center`,
          color: `secondary`,
          size: `dialog`,
          disabled: N || a.blocks.length >= 12,
          onClick: () => p({ type: `add_block`, block: V() }),
          children: (0, Z.jsx)(h, {
            id: `chatgpt.recurring_schedule.block.button.add`,
            defaultMessage: `Add a new block`,
            description: `Adds an editable time block to Quiet Hours or Study Hours`,
          }),
        })),
      (t[43] = N),
      (t[44] = V),
      (t[45] = a),
      (t[46] = p),
      (t[47] = F.enabled),
      (t[48] = le))
    : (le = t[48]);
  let q;
  t[49] !== a || t[50] !== c || t[51] !== s || t[52] !== j || t[53] !== B
    ? ((q =
        (j || (s && !c && a.blocks.length > 12)) &&
        B &&
        (0, Z.jsx)(`p`, {
          role: `alert`,
          className: `text-sm text-danger`,
          children: (0, Z.jsx)(h, { ...B }),
        })),
      (t[49] = a),
      (t[50] = c),
      (t[51] = s),
      (t[52] = j),
      (t[53] = B),
      (t[54] = q))
    : (q = t[54]);
  let ue;
  t[55] === O
    ? (ue = t[56])
    : ((ue =
        O &&
        (0, Z.jsx)(`p`, {
          role: `alert`,
          className: `text-sm text-danger`,
          children: O,
        })),
      (t[55] = O),
      (t[56] = ue));
  let de = f || k,
    fe;
  t[57] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((fe = (0, Z.jsx)(h, {
        id: `amphora.members.cancelButton`,
        defaultMessage: `Cancel`,
        description: `Cancel button text in family invite modal`,
      })),
      (t[57] = fe))
    : (fe = t[57]);
  let pe;
  t[58] !== v || t[59] !== de
    ? ((pe = (0, Z.jsx)(m, {
        color: `secondary`,
        size: `dialogAction`,
        disabled: de,
        onClick: v,
        children: fe,
      })),
      (t[58] = v),
      (t[59] = de),
      (t[60] = pe))
    : (pe = t[60]);
  let me = N || !z,
    he;
  t[61] !== f || t[62] !== k
    ? ((he =
        f || k
          ? (0, Z.jsx)(h, {
              id: `chatgpt.parental_controls.quiet_hours.button.saving`,
              defaultMessage: `Saving…`,
              description: `Save button label while a Quiet Hours or Study Hours schedule is being saved`,
            })
          : (0, Z.jsx)(h, {
              id: `settings.chatGpt.parentalControls.save`,
              defaultMessage: `Save`,
              description: `Saves changes to a parental-controls schedule`,
            })),
      (t[61] = f),
      (t[62] = k),
      (t[63] = he))
    : (he = t[63]);
  let ge;
  t[64] !== me || t[65] !== he
    ? ((ge = (0, Z.jsx)(m, {
        type: `submit`,
        size: `dialogAction`,
        disabled: me,
        children: he,
      })),
      (t[64] = me),
      (t[65] = he),
      (t[66] = ge))
    : (ge = t[66]);
  let J;
  t[67] !== pe || t[68] !== ge
    ? ((J = (0, Z.jsxs)(`div`, {
        className: `sticky bottom-0 flex min-h-21 items-center justify-end gap-2 border-t border-primary-outline bg-surface px-4`,
        children: [pe, ge],
      })),
      (t[67] = pe),
      (t[68] = ge),
      (t[69] = J))
    : (J = t[69]);
  let ve;
  t[70] !== E || t[71] !== p || t[72] !== F.blocks || t[73] !== ie
    ? ((ve =
        E &&
        (0, Z.jsx)(Ee, {
          title: (0, Z.jsx)(h, {
            id: `chatgpt.recurring_schedule.block.days.label`,
            defaultMessage: `Days`,
            description: `Opens the weekday selector for a schedule block`,
          }),
          onClose: () => D(void 0),
          confirmDisabled: E.days.length === 0,
          onSubmit: () => {
            if (E.days.length) {
              let e = F.blocks.find((e) => e.id === E.id)?.days;
              ((e?.length !== E.days.length ||
                !E.days.every((t) => e.includes(t))) &&
                p({
                  type: `update_block`,
                  blockId: E.id,
                  update: { days: E.days },
                }),
                D(void 0));
            }
          },
          confirmLabel: (0, Z.jsx)(h, {
            id: `settings.chatGpt.parentalControls.done`,
            defaultMessage: `Done`,
            description: `Applies selected weekdays to an unsaved schedule block`,
          }),
          children: (0, Z.jsx)(T, {
            children: X.map((e, t) =>
              (0, Z.jsxs)(
                m,
                {
                  className: `w-full justify-between`,
                  color: `ghostActive`,
                  size: `dialog`,
                  role: `checkbox`,
                  tabIndex: 0,
                  "aria-checked": E.days.includes(e),
                  onClick: () =>
                    D({
                      ...E,
                      days: E.days.includes(e)
                        ? E.days.filter((t) => t !== e)
                        : X.filter((t) => t === e || E.days.includes(t)),
                    }),
                  children: [ie(t), E.days.includes(e) && (0, Z.jsx)(y, {})],
                },
                e,
              ),
            ),
          }),
        })),
      (t[70] = E),
      (t[71] = p),
      (t[72] = F.blocks),
      (t[73] = ie),
      (t[74] = ve))
    : (ve = t[74]);
  let ye;
  return (
    t[75] !== oe ||
    t[76] !== se ||
    t[77] !== ce ||
    t[78] !== K ||
    t[79] !== le ||
    t[80] !== q ||
    t[81] !== ue ||
    t[82] !== J ||
    t[83] !== ve ||
    t[84] !== U ||
    t[85] !== W
      ? ((ye = (0, Z.jsxs)(`form`, {
          className: `flex flex-col gap-4`,
          noValidate: !0,
          onSubmit: U,
          children: [W, oe, se, ce, K, le, q, ue, J, ve],
        })),
        (t[75] = oe),
        (t[76] = se),
        (t[77] = ce),
        (t[78] = K),
        (t[79] = le),
        (t[80] = q),
        (t[81] = ue),
        (t[82] = J),
        (t[83] = ve),
        (t[84] = U),
        (t[85] = W),
        (t[86] = ye))
      : (ye = t[86]),
    ye
  );
}
function kt(e) {
  let t = (0, At.c)(9),
    { days: n } = e,
    r = S();
  if (n.length === 7) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(h, {
            id: `chatgpt.recurring_schedule.days.every_day`,
            defaultMessage: `Every day`,
            description: `Summary when all seven days are selected for a schedule block`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (n.length === 5 && X.slice(0, 5).every((e) => n.includes(e))) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(h, {
            id: `chatgpt.recurring_schedule.days.week_days`,
            defaultMessage: `Week days`,
            description: `Summary when Monday through Friday are selected for a schedule block`,
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  let i;
  if (t[2] !== n || t[3] !== r) {
    let e;
    (t[5] === r
      ? (e = t[6])
      : ((e = (e) =>
          r.formatDate(new Date(Date.UTC(2026, 0, 5 + X.indexOf(e))), {
            weekday: `short`,
            timeZone: `UTC`,
          })),
        (t[5] = r),
        (t[6] = e)),
      (i = r.formatList(n.map(e))),
      (t[2] = n),
      (t[3] = r),
      (t[4] = i));
  } else i = t[4];
  let a;
  return (
    t[7] === i
      ? (a = t[8])
      : ((a = (0, Z.jsx)(Z.Fragment, { children: i })), (t[7] = i), (t[8] = a)),
    a
  );
}
var At, jt, Z;
function Mt() {
  return (Mt = e(() => {
    ((At = U()),
      (jt = A()),
      _(),
      v(),
      G(),
      ue(),
      F(),
      Ue(),
      c(),
      s(),
      o(),
      St(),
      pt(),
      Tt(),
      De(),
      (Z = N()));
  }))();
}
function Nt(e) {
  return e instanceof Error ? e : Error(String(e));
}
function Pt(e) {
  let t = (0, Gt.c)(26),
    { account: n, amphoraId: r, member: i, onBack: a } = e,
    o = ee(),
    s;
  t[0] !== n.accountId || t[1] !== n.userId
    ? ((s = Le(n.userId, n.accountId)),
      (t[0] = n.accountId),
      (t[1] = n.userId),
      (t[2] = s))
    : (s = t[2]);
  let c = s,
    l = i.user_id ?? ``,
    u;
  t[3] !== n.userId ||
  t[4] !== r ||
  t[5] !== o ||
  t[6] !== i.role ||
  t[7] !== l ||
  t[8] !== c
    ? ((u = () => {
        let e = o.getQueryData(c.current.queryKey),
          t = o.getQueryData(c.members(r).queryKey)?.items.find((e) => {
            let { user_id: t } = e;
            return t === l;
          });
        return (
          e?.id === r &&
          t?.status === `accepted` &&
          t.role === i.role &&
          t.role !== `owner` &&
          (e.role === `owner` || l === n.userId)
        );
      }),
      (t[3] = n.userId),
      (t[4] = r),
      (t[5] = o),
      (t[6] = i.role),
      (t[7] = l),
      (t[8] = c),
      (t[9] = u))
    : (u = t[9]);
  let d;
  t[10] === i
    ? (d = t[11])
    : ((d = (0, Q.jsx)(Ce, { member: i })), (t[10] = i), (t[11] = d));
  let f;
  t[12] !== n || t[13] !== r || t[14] !== i || t[15] !== a
    ? ((f = () =>
        (0, Q.jsx)(ke, { account: n, amphoraId: r, member: i, onRemoved: a })),
      (t[12] = n),
      (t[13] = r),
      (t[14] = i),
      (t[15] = a),
      (t[16] = f))
    : (f = t[16]);
  let p = i.role === `child` && l === n.userId,
    m;
  return (
    t[17] !== n ||
    t[18] !== r ||
    t[19] !== l ||
    t[20] !== a ||
    t[21] !== u ||
    t[22] !== d ||
    t[23] !== f ||
    t[24] !== p
      ? ((m = (0, Q.jsx)(Ft, {
          account: n,
          familyId: r,
          memberId: l,
          canUpdate: u,
          profile: d,
          footer: f,
          readOnly: p,
          onBack: a,
        })),
        (t[17] = n),
        (t[18] = r),
        (t[19] = l),
        (t[20] = a),
        (t[21] = u),
        (t[22] = d),
        (t[23] = f),
        (t[24] = p),
        (t[25] = m))
      : (m = t[25]),
    m
  );
}
function Ft(e) {
  let t = (0, Gt.c)(23),
    { account: n, familyId: r, memberId: a } = e,
    { locale: o } = S(),
    s,
    c,
    l,
    u;
  if (
    t[0] !== n.accountId ||
    t[1] !== n.userId ||
    t[2] !== r ||
    t[3] !== o ||
    t[4] !== a ||
    t[5] !== e
  ) {
    let i = Le(n.userId, n.accountId, o);
    ((s = It),
      (l = e),
      (u = i.layout),
      (c = i.settings(r, a)),
      (t[0] = n.accountId),
      (t[1] = n.userId),
      (t[2] = r),
      (t[3] = o),
      (t[4] = a),
      (t[5] = e),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l),
      (t[9] = u));
  } else ((s = t[6]), (c = t[7]), (l = t[8]), (u = t[9]));
  let d = a !== ``,
    f;
  t[10] !== c || t[11] !== d
    ? ((f = { ...c, enabled: d }), (t[10] = c), (t[11] = d), (t[12] = f))
    : (f = t[12]);
  let p;
  t[13] !== n.accountId || t[14] !== r || t[15] !== a
    ? ((p = async (e, t) => {
        let o = { "ChatGPT-Account-ID": n.accountId },
          s = {
            path: {
              amphora_id: encodeURIComponent(r),
              user_id: encodeURIComponent(a),
            },
          };
        if (`permissions` in e) {
          await i.safePost(
            `/amphora/{amphora_id}/members/{user_id}/permissions`,
            { additionalHeaders: o, parameters: s, requestBody: e, signal: t },
          );
          return;
        }
        let c;
        for (let n of e.patches)
          try {
            await i.safePatch(
              `/amphora/{amphora_id}/members/{user_id}/settings`,
              {
                additionalHeaders: o,
                parameters: s,
                requestBody: n,
                signal: t,
              },
            );
          } catch (e) {
            c === void 0 && (c = Nt(e));
          }
        if (c) throw c;
      }),
      (t[13] = n.accountId),
      (t[14] = r),
      (t[15] = a),
      (t[16] = p))
    : (p = t[16]);
  let m;
  return (
    t[17] !== s || t[18] !== l || t[19] !== u || t[20] !== f || t[21] !== p
      ? ((m = (0, Q.jsx)(s, {
          ...l,
          layoutQuery: u,
          settingsQuery: f,
          onSave: p,
        })),
        (t[17] = s),
        (t[18] = l),
        (t[19] = u),
        (t[20] = f),
        (t[21] = p),
        (t[22] = m))
      : (m = t[22]),
    m
  );
}
function It(e) {
  let t = (0, Gt.c)(20),
    { data: n, isError: r, refetch: i } = M(e.layoutQuery),
    { data: a, isError: o, refetch: s } = M(e.settingsQuery);
  if ((o && !a) || (r && !n)) {
    let n = e.embedded ? `max-w-3xl` : void 0,
      r;
    t[0] === e.onBack
      ? (r = t[1])
      : ((r = (0, Q.jsx)(Se, { onClick: e.onBack })),
        (t[0] = e.onBack),
        (t[1] = r));
    let a;
    t[2] !== s || t[3] !== i
      ? ((a = (0, Q.jsx)(Ge, {
          onRetry: () => {
            (s(), i());
          },
        })),
        (t[2] = s),
        (t[3] = i),
        (t[4] = a))
      : (a = t[4]);
    let o;
    t[5] === e.footer
      ? (o = t[6])
      : ((o = e.footer?.(!1)), (t[5] = e.footer), (t[6] = o));
    let c;
    return (
      t[7] !== e.embedded ||
      t[8] !== e.profile ||
      t[9] !== n ||
      t[10] !== r ||
      t[11] !== a ||
      t[12] !== o
        ? ((c = (0, Q.jsxs)(fe, {
            embedded: e.embedded,
            fullWidth: e.embedded,
            contentClassName: n,
            backSlot: r,
            children: [e.profile, a, o],
          })),
          (t[7] = e.embedded),
          (t[8] = e.profile),
          (t[9] = n),
          (t[10] = r),
          (t[11] = a),
          (t[12] = o),
          (t[13] = c))
        : (c = t[13]),
      c
    );
  }
  if (!n || !a || !e.memberId) {
    let e;
    return (
      t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(J, {})), (t[14] = e))
        : (e = t[14]),
      e
    );
  }
  let c = o || r,
    l;
  return (
    t[15] !== a || t[16] !== n || t[17] !== e || t[18] !== c
      ? ((l = (0, Q.jsx)(Lt, {
          ...e,
          layout: n,
          data: a,
          confirmationError: c,
        })),
        (t[15] = a),
        (t[16] = n),
        (t[17] = e),
        (t[18] = c),
        (t[19] = l))
      : (l = t[19]),
    l
  );
}
function Lt(e) {
  let t = (0, Gt.c)(80),
    {
      account: r,
      memberId: i,
      settingsQuery: a,
      canUpdate: o,
      onSave: s,
      profile: c,
      footer: u,
      readOnly: d,
      embedded: f,
      layout: p,
      data: m,
      confirmationError: _,
      onBack: v,
    } = e,
    y = d !== void 0 && d,
    x = f !== void 0 && f,
    S = ne(l),
    C;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = []), (t[0] = C))
    : (C = t[0]);
  let [w, E] = (0, Kt.useState)(C),
    [D, O] = (0, Kt.useState)(),
    k = ee(),
    A = a.queryKey,
    j = (0, Kt.useRef)(null),
    M = (0, Kt.useRef)(!1),
    N,
    P;
  (t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = () => () => {
        j.current?.abort();
      }),
      (P = []),
      (t[1] = N),
      (t[2] = P))
    : ((N = t[1]), (P = t[2])),
    (0, Kt.useEffect)(N, P));
  let F;
  t[3] !== p.root_page_id || t[4] !== w
    ? ((F = w.at(-1) ?? p.root_page_id),
      (t[3] = p.root_page_id),
      (t[4] = w),
      (t[5] = F))
    : (F = t[5]);
  let I = F,
    L;
  t[6] !== p.pages || t[7] !== I
    ? ((L = p.pages.find((e) => e.id === I) ?? p.pages[0]),
      (t[6] = p.pages),
      (t[7] = I),
      (t[8] = L))
    : (L = t[8]);
  let R = L,
    z = i === r.userId,
    B;
  t[9] !== r ||
  t[10] !== o ||
  t[11] !== k ||
  t[12] !== z ||
  t[13] !== s ||
  t[14] !== A ||
  t[15] !== y ||
  t[16] !== S
    ? ((B = async (e) => {
        if (j.current != null || !Be(S, r) || y || !o())
          throw Error(`Family membership changed before saving settings`);
        let t = new AbortController();
        j.current = t;
        let n = S.watch((e) => {
          Be(e, r) || t.abort();
        });
        return (
          k.invalidateQueries({ queryKey: A, refetchType: `none` }),
          z &&
            k.invalidateQueries({
              queryKey: [`chatgpt-user-settings`, r.accountId],
              refetchType: `none`,
            }),
          (async () => {
            let n;
            try {
              await s(e, t.signal);
            } catch (e) {
              n = Nt(e);
            }
            if (
              t.signal.aborted ||
              !Be(S, r) ||
              (await k.cancelQueries({ queryKey: A }),
              t.signal.aborted || !Be(S, r)) ||
              (await Promise.all([
                k.invalidateQueries(
                  { queryKey: A, exact: !0, refetchType: `active` },
                  { throwOnError: !0 },
                ),
                ...(z
                  ? [
                      k.invalidateQueries(
                        {
                          queryKey: [`chatgpt-user-settings`, r.accountId],
                          refetchType: `active`,
                        },
                        { throwOnError: !0 },
                      ),
                    ]
                  : []),
              ]),
              t.signal.aborted || !Be(S, r))
            )
              throw n ?? new DOMException(`Account changed`, `AbortError`);
            if (((M.current = !0), n)) throw n;
          })().finally(() => {
            (n(), j.current === t && (j.current = null));
          })
        );
      }),
      (t[9] = r),
      (t[10] = o),
      (t[11] = k),
      (t[12] = z),
      (t[13] = s),
      (t[14] = A),
      (t[15] = y),
      (t[16] = S),
      (t[17] = B))
    : (B = t[17]);
  let V;
  t[18] !== r ||
  t[19] !== o ||
  t[20] !== k ||
  t[21] !== z ||
  t[22] !== A ||
  t[23] !== y ||
  t[24] !== S
    ? ((V = async (e) => {
        ((M.current = !1), await k.cancelQueries({ queryKey: A }));
        let t = k.getQueryData(A),
          n = [];
        if (
          (t && `permissions` in e
            ? (n = [
                ...t.permissions.filter((t) => !e.permissions.includes(t)),
                ...e.permissions.filter((e) => !t.permissions.includes(e)),
              ])
            : `patches` in e && (n = e.patches.map(Vt)),
          !t || !Be(S, r) || y || !o() || (z && Et(t.settings, n)))
        )
          throw Error(`Family settings changed before saving`);
        return {
          previous: t,
          optimistic: k.setQueryData(
            A,
            `permissions` in e
              ? { ...t, permissions: e.permissions }
              : {
                  ...t,
                  settings: {
                    ...t.settings,
                    ...Object.fromEntries(e.patches.map(Bt)),
                  },
                },
          ),
        };
      }),
      (t[18] = r),
      (t[19] = o),
      (t[20] = k),
      (t[21] = z),
      (t[22] = A),
      (t[23] = y),
      (t[24] = S),
      (t[25] = V))
    : (V = t[25]);
  let H;
  t[26] !== r ||
  t[27] !== o ||
  t[28] !== k ||
  t[29] !== A ||
  t[30] !== y ||
  t[31] !== S
    ? ((H = (e, t, n) => {
        (n &&
          !M.current &&
          k.getQueryData(A) === n.optimistic &&
          Be(S, r) &&
          !y &&
          o() &&
          k.setQueryData(A, n.previous),
          k.invalidateQueries({ queryKey: A, refetchType: `none` }));
      }),
      (t[26] = r),
      (t[27] = o),
      (t[28] = k),
      (t[29] = A),
      (t[30] = y),
      (t[31] = S),
      (t[32] = H))
    : (H = t[32]);
  let ie;
  t[33] !== H || t[34] !== B || t[35] !== V
    ? ((ie = { mutationFn: B, onMutate: V, onError: H }),
      (t[33] = H),
      (t[34] = B),
      (t[35] = V),
      (t[36] = ie))
    : (ie = t[36]);
  let { mutateAsync: U, isPending: W, isError: ae } = b(ie),
    G;
  t[37] === U
    ? (G = t[38])
    : ((G = (e) => {
        U(e).catch(zt);
      }),
      (t[37] = U),
      (t[38] = G));
  let oe = G,
    se;
  t[39] !== D || t[40] !== v || t[41] !== w
    ? ((se = () => {
        D ? O(void 0) : w.length ? E(w.slice(0, -1)) : v();
      }),
      (t[39] = D),
      (t[40] = v),
      (t[41] = w),
      (t[42] = se))
    : (se = t[42]);
  let ce = se,
    K = w.length === 0 && D == null,
    le = D ? Kt.Fragment : T,
    ue;
  t[43] !== ce || t[44] !== W
    ? ((ue = (0, Q.jsx)(Se, { onClick: ce, disabled: W })),
      (t[43] = ce),
      (t[44] = W),
      (t[45] = ue))
    : (ue = t[45]);
  let de = x ? `max-w-3xl` : void 0,
    pe = K && c,
    me;
  t[46] !== z || t[47] !== K
    ? ((me =
        K &&
        z &&
        (0, Q.jsx)(`p`, {
          className: `text-sm text-secondary select-none`,
          children: (0, Q.jsx)(h, {
            id: `amphora.memberSettings.childInformationalBanner`,
            defaultMessage: `Your parent or guardian can adjust these settings to help guide how you use ChatGPT and Sora.`,
            description: `Informational banner shown when a child is viewing their own settings`,
          }),
        })),
      (t[46] = z),
      (t[47] = K),
      (t[48] = me))
    : (me = t[48]);
  let he;
  t[49] !== D || t[50] !== R
    ? ((he =
        !D &&
        (R?.heading || R?.description) &&
        (0, Q.jsx)(q.Header, {
          title: R.heading,
          subtitle: (0, Q.jsx)(Ht, {
            description: R.description,
            learnMore: R.description_learn_more,
          }),
        })),
      (t[49] = D),
      (t[50] = R),
      (t[51] = he))
    : (he = t[51]);
  let ge;
  t[52] !== le ||
  t[53] !== m ||
  t[54] !== D ||
  t[55] !== W ||
  t[56] !== z ||
  t[57] !== U ||
  t[58] !== R?.sections ||
  t[59] !== w ||
  t[60] !== y ||
  t[61] !== oe
    ? ((ge = R?.sections.map((e) => {
        let t = D ? e.items.filter((e) => e.id === D) : e.items;
        return t.length
          ? (0, Q.jsxs)(
              q,
              {
                children: [
                  e.label && !D && (0, Q.jsx)(q.Header, { title: e.label }),
                  (0, Q.jsx)(q.Content, {
                    children: (0, Q.jsx)(le, {
                      children: t.map((e) => {
                        if (e.type === `navigation`)
                          return (0, Q.jsx)(
                            n,
                            {
                              label: e.label,
                              description: e.description,
                              trailing: (0, Q.jsx)(te, {}),
                              onClick: () => E([...w, e.target_page_id]),
                            },
                            e.id,
                          );
                        if (e.type === `multi_select`)
                          return (0, Q.jsx)(
                            Ut,
                            {
                              item: e,
                              settings: m.settings,
                              disabled:
                                W || y || (z && Et(m.settings, [e.setting])),
                              onChange: (t) =>
                                oe({
                                  patches: [{ feature: e.setting, value: t }],
                                }),
                            },
                            e.id,
                          );
                        if (
                          !(`kind` in e) ||
                          (z &&
                            e.settings?.includes(
                              `3VyEPC5dTP_model_instructions_enabled`,
                            ))
                        )
                          return null;
                        if (e.toggle_type === `blackout`)
                          return (0, Q.jsx)(
                            Dt,
                            {
                              item: e,
                              description: (0, Q.jsx)(Ht, {
                                description: e.description,
                                learnMore: e.learn_more,
                              }),
                              settings: m.settings,
                              isSelf: z,
                              pending: W || y,
                              editing: D === e.id,
                              onEditingChange: (t) => O(t ? e.id : void 0),
                              onSave: (e) => U({ patches: [e] }),
                            },
                            e.id,
                          );
                        let t =
                            e.kind === `setting`
                              ? e.settings
                              : [e.permission].filter(Rt),
                          r = W || y || !t?.length || (z && Et(m.settings, t)),
                          i =
                            e.kind === `setting`
                              ? (t?.some((e) => m.settings[e] === !0) ?? !1)
                              : e.permission != null &&
                                m.permissions.includes(e.permission);
                        return (0, Q.jsx)(
                          g,
                          {
                            label: e.label,
                            description: (0, Q.jsx)(Ht, {
                              description: e.description,
                              learnMore: e.learn_more,
                            }),
                            control: (t) =>
                              (0, Q.jsx)(re, {
                                ...t,
                                disabled: r,
                                checked: i,
                                onChange: (t) => {
                                  r ||
                                    (e.kind === `setting`
                                      ? oe({
                                          patches: (e.settings ?? [])
                                            .filter(
                                              (e) =>
                                                (m.settings[e] === !0) !== t,
                                            )
                                            .map((e) => ({
                                              feature: e,
                                              value: t,
                                            })),
                                        })
                                      : e.permission &&
                                        oe({
                                          permissions: t
                                            ? [
                                                ...new Set([
                                                  ...m.permissions,
                                                  e.permission,
                                                ]),
                                              ]
                                            : m.permissions.filter(
                                                (t) => t !== e.permission,
                                              ),
                                        }));
                                },
                              }),
                          },
                          e.id,
                        );
                      }),
                    }),
                  }),
                ],
              },
              e.id,
            )
          : null;
      })),
      (t[52] = le),
      (t[53] = m),
      (t[54] = D),
      (t[55] = W),
      (t[56] = z),
      (t[57] = U),
      (t[58] = R?.sections),
      (t[59] = w),
      (t[60] = y),
      (t[61] = oe),
      (t[62] = ge))
    : (ge = t[62]);
  let _e;
  t[63] !== _ || t[64] !== ae
    ? ((_e = (ae || _) && (0, Q.jsx)(je, {})),
      (t[63] = _),
      (t[64] = ae),
      (t[65] = _e))
    : (_e = t[65]);
  let J;
  t[66] !== u || t[67] !== W || t[68] !== K
    ? ((J = K && u?.(W)), (t[66] = u), (t[67] = W), (t[68] = K), (t[69] = J))
    : (J = t[69]);
  let ve;
  return (
    t[70] !== x ||
    t[71] !== ue ||
    t[72] !== de ||
    t[73] !== pe ||
    t[74] !== me ||
    t[75] !== he ||
    t[76] !== ge ||
    t[77] !== _e ||
    t[78] !== J
      ? ((ve = (0, Q.jsxs)(fe, {
          backSlot: ue,
          embedded: x,
          fullWidth: x,
          contentClassName: de,
          children: [pe, me, he, ge, _e, J],
        })),
        (t[70] = x),
        (t[71] = ue),
        (t[72] = de),
        (t[73] = pe),
        (t[74] = me),
        (t[75] = he),
        (t[76] = ge),
        (t[77] = _e),
        (t[78] = J),
        (t[79] = ve))
      : (ve = t[79]),
    ve
  );
}
function Rt(e) {
  return e != null;
}
function zt() {}
function Bt(e) {
  return [e.feature, e.value];
}
function Vt(e) {
  let { feature: t } = e;
  return t;
}
function Ht(e) {
  let t = (0, Gt.c)(5),
    { description: n, learnMore: r } = e;
  if (!n) return null;
  let i;
  t[0] === r
    ? (i = t[1])
    : ((i =
        r &&
        (0, Q.jsxs)(Q.Fragment, {
          children: [
            ` `,
            (0, Q.jsx)(K, {
              appearance: `secondary`,
              href: r.href,
              initiator: `open_in_browser_bridge`,
              children: r.label,
            }),
          ],
        })),
      (t[0] = r),
      (t[1] = i));
  let a;
  return (
    t[2] !== n || t[3] !== i
      ? ((a = (0, Q.jsxs)(Q.Fragment, { children: [n, i] })),
        (t[2] = n),
        (t[3] = i),
        (t[4] = a))
      : (a = t[4]),
    a
  );
}
function Ut(e) {
  let t = (0, Gt.c)(21),
    { item: n, settings: r, disabled: i, onChange: a } = e,
    o = S(),
    s = r[n.setting],
    c = Array.isArray(s) ? s : n.default_value,
    l,
    u;
  if (
    t[0] !== o ||
    t[1] !== n.default_value ||
    t[2] !== n.options ||
    t[3] !== c
  ) {
    let e;
    t[6] === n.options
      ? (e = t[7])
      : ((e = (e) => n.options.some((t) => t.value === e)),
        (t[6] = n.options),
        (t[7] = e));
    let r = c.filter(e);
    ((l = r.length
      ? r
      : n.default_value.filter((e) => n.options.some((t) => t.value === e))),
      (u = o.formatList(n.options.filter((e) => l.includes(e.value)).map(Wt))),
      (t[0] = o),
      (t[1] = n.default_value),
      (t[2] = n.options),
      (t[3] = c),
      (t[4] = l),
      (t[5] = u));
  } else ((l = t[4]), (u = t[5]));
  let d = u,
    f;
  t[8] !== n.description || t[9] !== n.learn_more
    ? ((f = (0, Q.jsx)(Ht, {
        description: n.description,
        learnMore: n.learn_more,
      })),
      (t[8] = n.description),
      (t[9] = n.learn_more),
      (t[10] = f))
    : (f = t[10]);
  let p;
  t[11] !== i ||
  t[12] !== n.options ||
  t[13] !== a ||
  t[14] !== l ||
  t[15] !== d
    ? ((p = (e) =>
        (0, Q.jsx)(V, {
          triggerButton: (0, Q.jsx)(m, {
            ...e,
            color: `secondary`,
            disabled: i,
            children: d,
          }),
          children: n.options.map((e) =>
            (0, Q.jsx)(
              B,
              {
                checked: l.includes(e.value),
                disabled: i || (l.includes(e.value) && l.length === 1),
                onCheckedChange: (t) =>
                  a(t ? [...l, e.value] : l.filter((t) => t !== e.value)),
                SubText: e.description
                  ? (0, Q.jsx)(Q.Fragment, { children: e.description })
                  : void 0,
                children: e.label,
              },
              e.value,
            ),
          ),
        })),
      (t[11] = i),
      (t[12] = n.options),
      (t[13] = a),
      (t[14] = l),
      (t[15] = d),
      (t[16] = p))
    : (p = t[16]);
  let h;
  return (
    t[17] !== n.label || t[18] !== f || t[19] !== p
      ? ((h = (0, Q.jsx)(g, { label: n.label, description: f, control: p })),
        (t[17] = n.label),
        (t[18] = f),
        (t[19] = p),
        (t[20] = h))
      : (h = t[20]),
    h
  );
}
function Wt(e) {
  return e.label;
}
var Gt, Kt, Q;
function qt() {
  return (qt = e(() => {
    ((Gt = U()),
      O(),
      W(),
      I(),
      P(),
      (Kt = A()),
      _(),
      d(),
      v(),
      H(),
      ce(),
      G(),
      F(),
      p(),
      ve(),
      de(),
      me(),
      c(),
      s(),
      Re(),
      Je(),
      Ve(),
      Mt(),
      De(),
      (Q = N()));
  }))();
}
var Jt = t({ ChatGptParentalControlsSettings: () => Yt });
function Yt() {
  let e = (0, on.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(Xt, {})), (e[0] = t))
      : (t = e[0]),
    t
  );
}
function Xt() {
  let e = (0, on.c)(9),
    t = ne(l),
    n = oe(he);
  switch (n.status) {
    case `loading`:
    case `error`:
    case `denied`: {
      let r;
      e[0] === t.queryClient
        ? (r = e[1])
        : ((r = () =>
            void t.queryClient.invalidateQueries({
              queryKey: [`accounts`, `check`],
            })),
          (e[0] = t.queryClient),
          (e[1] = r));
      let i;
      return (
        e[2] !== n.status || e[3] !== r
          ? ((i = (0, $.jsx)(Ye, { status: n.status, onRetry: r })),
            (e[2] = n.status),
            (e[3] = r),
            (e[4] = i))
          : (i = e[4]),
        i
      );
    }
    case `allowed`: {
      let t = `${n.userId}:${n.accountId}`,
        r;
      return (
        e[5] !== n.accountId || e[6] !== n.userId || e[7] !== t
          ? ((r = (0, $.jsx)(
              Zt,
              { userId: n.userId, accountId: n.accountId },
              t,
            )),
            (e[5] = n.accountId),
            (e[6] = n.userId),
            (e[7] = t),
            (e[8] = r))
          : (r = e[8]),
        r
      );
    }
  }
}
function Zt(e) {
  let t = (0, on.c)(17),
    { userId: n, accountId: r } = e,
    i;
  t[0] !== r || t[1] !== n
    ? ((i = Le(n, r)), (t[0] = r), (t[1] = n), (t[2] = i))
    : (i = t[2]);
  let { data: a, isPending: o, isError: s, refetch: c } = M(i.current);
  if (o) {
    let e;
    return (
      t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(an, {})), (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  if (a == null) {
    let e;
    return (
      t[4] === c
        ? (e = t[5])
        : ((e = (0, $.jsx)(Ge, { onRetry: () => void c() })),
          (t[4] = c),
          (t[5] = e)),
      e
    );
  }
  let l;
  t[6] !== s || t[7] !== c
    ? ((l = s && (0, $.jsx)(Ge, { isRefresh: !0, onRetry: () => void c() })),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l))
    : (l = t[8]);
  let u;
  t[9] !== r || t[10] !== a.id || t[11] !== a.role || t[12] !== n
    ? ((u =
        a.id == null
          ? (0, $.jsx)(Qt, { userId: n, accountId: r })
          : (0, $.jsx)(
              en,
              { userId: n, accountId: r, role: a.role, amphoraId: a.id },
              a.id,
            )),
      (t[9] = r),
      (t[10] = a.id),
      (t[11] = a.role),
      (t[12] = n),
      (t[13] = u))
    : (u = t[13]);
  let d;
  return (
    t[14] !== l || t[15] !== u
      ? ((d = (0, $.jsxs)($.Fragment, { children: [l, u] })),
        (t[14] = l),
        (t[15] = u),
        (t[16] = d))
      : (d = t[16]),
    d
  );
}
function Qt(e) {
  let t = (0, on.c)(46),
    { userId: n, accountId: r, cursor: i, unavailableFamilyIds: a } = e,
    o;
  t[0] === a
    ? (o = t[1])
    : ((o = a === void 0 ? [] : a), (t[0] = a), (t[1] = o));
  let s = o,
    c = ne(l),
    u,
    d,
    f;
  t[2] !== r || t[3] !== i || t[4] !== n
    ? ((u = Le(n, r)),
      (d = M),
      (f = u.notifications(i)),
      (t[2] = r),
      (t[3] = i),
      (t[4] = n),
      (t[5] = u),
      (t[6] = d),
      (t[7] = f))
    : ((u = t[5]), (d = t[6]), (f = t[7]));
  let { data: p, isPending: m, isError: h } = d(f),
    g;
  t[8] !== r || t[9] !== u || t[10] !== c.queryClient || t[11] !== n
    ? ((g = () => {
        Promise.all([
          c.queryClient.invalidateQueries({
            queryKey: [`chatgpt-parental-controls`, n, r],
          }),
          c.queryClient.invalidateQueries({
            queryKey: u.notifications().queryKey,
          }),
        ]);
      }),
      (t[8] = r),
      (t[9] = u),
      (t[10] = c.queryClient),
      (t[11] = n),
      (t[12] = g))
    : (g = t[12]);
  let _ = g;
  if (m) {
    let e;
    return (
      t[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(an, {})), (t[13] = e))
        : (e = t[13]),
      e
    );
  }
  if (h) {
    let e;
    return (
      t[14] === _
        ? (e = t[15])
        : ((e = (0, $.jsx)(Ge, { onRetry: _ })), (t[14] = _), (t[15] = e)),
      e
    );
  }
  let v;
  if (t[16] !== p.items || t[17] !== s) {
    let e;
    (t[19] === s
      ? (e = t[20])
      : ((e = (e) =>
          e.notification_type === `family-invite` &&
          !e.reacted_to_at &&
          (e.payload == null ||
            !(`family_group_id` in e.payload) ||
            !s.includes(e.payload.family_group_id))),
        (t[19] = s),
        (t[20] = e)),
      (v = p.items.find(e)),
      (t[16] = p.items),
      (t[17] = s),
      (t[18] = v));
  } else v = t[18];
  let y = v;
  if (y == null) {
    if (p.cursor != null) {
      let e;
      return (
        t[21] !== r || t[22] !== p.cursor || t[23] !== s || t[24] !== n
          ? ((e = (0, $.jsx)(Qt, {
              userId: n,
              accountId: r,
              cursor: p.cursor,
              unavailableFamilyIds: s,
            })),
            (t[21] = r),
            (t[22] = p.cursor),
            (t[23] = s),
            (t[24] = n),
            (t[25] = e))
          : (e = t[25]),
        e
      );
    }
    let e;
    return (
      t[26] !== r || t[27] !== n
        ? ((e = (0, $.jsx)(tn, { userId: n, accountId: r })),
          (t[26] = r),
          (t[27] = n),
          (t[28] = e))
        : (e = t[28]),
      e
    );
  }
  let b = y.payload;
  if (b == null || !(`family_group_id` in b) || !b.family_group_id) {
    let e;
    return (
      t[29] === _
        ? (e = t[30])
        : ((e = (0, $.jsx)(Ge, { onRetry: _ })), (t[29] = _), (t[30] = e)),
      e
    );
  }
  let x;
  t[31] !== b.family_group_id || t[32] !== s
    ? ((x = [...s, b.family_group_id]),
      (t[31] = b.family_group_id),
      (t[32] = s),
      (t[33] = x))
    : (x = t[33]);
  let S;
  t[34] !== r || t[35] !== i || t[36] !== x || t[37] !== n
    ? ((S = (0, $.jsx)(Qt, {
        userId: n,
        accountId: r,
        cursor: i,
        unavailableFamilyIds: x,
      })),
      (t[34] = r),
      (t[35] = i),
      (t[36] = x),
      (t[37] = n),
      (t[38] = S))
    : (S = t[38]);
  let C;
  return (
    t[39] !== r ||
    t[40] !== y ||
    t[41] !== b.family_group_id ||
    t[42] !== _ ||
    t[43] !== S ||
    t[44] !== n
      ? ((C = (0, $.jsx)($t, {
          userId: n,
          accountId: r,
          invitation: y,
          amphoraId: b.family_group_id,
          onRetry: _,
          next: S,
        })),
        (t[39] = r),
        (t[40] = y),
        (t[41] = b.family_group_id),
        (t[42] = _),
        (t[43] = S),
        (t[44] = n),
        (t[45] = C))
      : (C = t[45]),
    C
  );
}
function $t(e) {
  let t = (0, on.c)(19),
    {
      userId: n,
      accountId: r,
      invitation: i,
      amphoraId: a,
      onRetry: o,
      next: s,
    } = e,
    c = ne(l),
    u;
  t[0] !== r || t[1] !== n
    ? ((u = { userId: n, accountId: r }), (t[0] = r), (t[1] = n), (t[2] = u))
    : (u = t[2]);
  let d = Ie(c, u, i.id),
    f;
  t[3] !== r || t[4] !== a || t[5] !== n
    ? ((f = Le(n, r).members(a)),
      (t[3] = r),
      (t[4] = a),
      (t[5] = n),
      (t[6] = f))
    : (f = t[6]);
  let p = f,
    m = d == null,
    h;
  t[7] !== p || t[8] !== m
    ? ((h = { ...p, enabled: m, staleTime: p.staleTime }),
      (t[7] = p),
      (t[8] = m),
      (t[9] = h))
    : (h = t[9]);
  let { isPending: g, isError: _, error: v } = M(h);
  if (d == null && g) {
    let e;
    return (
      t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(an, {})), (t[10] = e))
        : (e = t[10]),
      e
    );
  }
  if (d == null && _) {
    let e;
    return (
      t[11] !== v || t[12] !== s || t[13] !== o
        ? ((e =
            v instanceof z && v.status === 404
              ? s
              : (0, $.jsx)(Ge, { onRetry: o })),
          (t[11] = v),
          (t[12] = s),
          (t[13] = o),
          (t[14] = e))
        : (e = t[14]),
      e
    );
  }
  let y;
  return (
    t[15] !== r || t[16] !== i || t[17] !== n
      ? ((y = (0, $.jsx)(tn, { userId: n, accountId: r, incomingInvite: i })),
        (t[15] = r),
        (t[16] = i),
        (t[17] = n),
        (t[18] = y))
      : (y = t[18]),
    y
  );
}
function en(e) {
  let t = (0, on.c)(19),
    { userId: n, accountId: r, amphoraId: i, role: a } = e,
    o;
  t[0] !== r || t[1] !== i || t[2] !== n
    ? ((o = Le(n, r).members(i)),
      (t[0] = r),
      (t[1] = i),
      (t[2] = n),
      (t[3] = o))
    : (o = t[3]);
  let { data: s, isPending: c, isError: l, refetch: u } = M(o);
  if (c) {
    let e;
    return (
      t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(an, {})), (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  if (s == null) {
    let e;
    return (
      t[5] === u
        ? (e = t[6])
        : ((e = (0, $.jsx)(Ge, { onRetry: () => void u() })),
          (t[5] = u),
          (t[6] = e)),
      e
    );
  }
  let d;
  t[7] !== l || t[8] !== u
    ? ((d = l && (0, $.jsx)(Ge, { isRefresh: !0, onRetry: () => void u() })),
      (t[7] = l),
      (t[8] = u),
      (t[9] = d))
    : (d = t[9]);
  let f;
  t[10] !== r || t[11] !== i || t[12] !== s.items || t[13] !== a || t[14] !== n
    ? ((f = (0, $.jsx)(tn, {
        userId: n,
        accountId: r,
        amphoraId: i,
        role: a,
        members: s.items,
      })),
      (t[10] = r),
      (t[11] = i),
      (t[12] = s.items),
      (t[13] = a),
      (t[14] = n),
      (t[15] = f))
    : (f = t[15]);
  let p;
  return (
    t[16] !== d || t[17] !== f
      ? ((p = (0, $.jsxs)($.Fragment, { children: [d, f] })),
        (t[16] = d),
        (t[17] = f),
        (t[18] = p))
      : (p = t[18]),
    p
  );
}
function tn(e) {
  let t = (0, on.c)(90),
    {
      userId: i,
      accountId: a,
      amphoraId: o,
      role: s,
      members: c,
      incomingInvite: u,
    } = e,
    d = ne(l),
    f = S(),
    [p, _] = (0, sn.useState)(!1),
    [v, y] = (0, sn.useState)(),
    [b, x] = j(),
    C = R(),
    w;
  t[0] !== a || t[1] !== i
    ? ((w = { userId: i, accountId: a }), (t[0] = a), (t[1] = i), (t[2] = w))
    : (w = t[2]);
  let E = w,
    D;
  t[3] !== c || t[4] !== v || t[5] !== b
    ? ((D = c?.find((e) =>
        e.status === `invited`
          ? v != null && (e.email ?? e.account_identifier) === v
          : e.user_id != null && e.user_id === b.get(`member`),
      )),
      (t[3] = c),
      (t[4] = v),
      (t[5] = b),
      (t[6] = D))
    : (D = t[6]);
  let O = D,
    ee;
  t[7] !== b || t[8] !== x
    ? ((ee = () => {
        y(void 0);
        let e = new URLSearchParams(b);
        (e.delete(`member`), x(e, { replace: !0 }));
      }),
      (t[7] = b),
      (t[8] = x),
      (t[9] = ee))
    : (ee = t[9]);
  let k = ee,
    A = s === `owner`,
    M = s === `member_role` || s === `child`,
    N;
  t[10] !== c || t[11] !== s || t[12] !== i
    ? ((N = s === `member_role` && c?.every((e) => e.user_id === i)),
      (t[10] = c),
      (t[11] = s),
      (t[12] = i),
      (t[13] = N))
    : (N = t[13]);
  let P = N;
  if (c == null && b.has(`member`)) {
    let e, n;
    if (t[14] !== b) {
      let i = new URLSearchParams(b);
      (i.delete(`member`),
        (e = r),
        (n = i.toString()),
        (t[14] = b),
        (t[15] = e),
        (t[16] = n));
    } else ((e = t[15]), (n = t[16]));
    let i;
    t[17] === n ? (i = t[18]) : ((i = { search: n }), (t[17] = n), (t[18] = i));
    let a;
    return (
      t[19] !== e || t[20] !== i
        ? ((a = (0, $.jsx)(e, { to: i, replace: !0 })),
          (t[19] = e),
          (t[20] = i),
          (t[21] = a))
        : (a = t[21]),
      a
    );
  }
  if (
    o != null &&
    c != null &&
    b.has(`member`) &&
    !c.some((e) => e.status !== `invited` && e.user_id === b.get(`member`))
  ) {
    let e;
    t[22] === k
      ? (e = t[23])
      : ((e = (0, $.jsx)(Se, { onClick: k })), (t[22] = k), (t[23] = e));
    let n;
    t[24] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, $.jsx)(g, {
          label: (0, $.jsx)(h, {
            id: `settings.chatGpt.parentalControls.memberUnavailable`,
            defaultMessage: `This family member is no longer available`,
            description: `Shown after opening a family member link when the person is not an accepted member of the signed-in user's current parental-control family`,
          }),
          control: null,
        })),
        (t[24] = n))
      : (n = t[24]);
    let r;
    return (
      t[25] === e
        ? (r = t[26])
        : ((r = (0, $.jsx)(fe, { backSlot: e, children: n })),
          (t[25] = e),
          (t[26] = r)),
      r
    );
  }
  if (o && O) {
    if (O.status === `invited`) {
      let e = O.email ?? O.account_identifier,
        n;
      return (
        t[27] !== E || t[28] !== o || t[29] !== k || t[30] !== O || t[31] !== e
          ? ((n = (0, $.jsx)(
              Ae,
              { account: E, amphoraId: o, member: O, onBack: k },
              e,
            )),
            (t[27] = E),
            (t[28] = o),
            (t[29] = k),
            (t[30] = O),
            (t[31] = e),
            (t[32] = n))
          : (n = t[32]),
        n
      );
    }
    if (O.role !== `owner` && (A || O.user_id === i)) {
      let e;
      return (
        t[33] !== E || t[34] !== o || t[35] !== k || t[36] !== O
          ? ((e = (0, $.jsx)(
              Pt,
              { account: E, amphoraId: o, member: O, onBack: k },
              O.user_id,
            )),
            (t[33] = E),
            (t[34] = o),
            (t[35] = k),
            (t[36] = O),
            (t[37] = e))
          : (e = t[37]),
        e
      );
    }
    let e;
    t[38] === k
      ? (e = t[39])
      : ((e = (0, $.jsx)(Se, { onClick: k })), (t[38] = k), (t[39] = e));
    let n;
    t[40] === O
      ? (n = t[41])
      : ((n = (0, $.jsx)(Ce, { member: O })), (t[40] = O), (t[41] = n));
    let r;
    t[42] !== E ||
    t[43] !== o ||
    t[44] !== k ||
    t[45] !== M ||
    t[46] !== A ||
    t[47] !== O
      ? ((r =
          !(M && O.role !== `owner`) &&
          (0, $.jsx)(ke, {
            account: E,
            amphoraId: o,
            member: O,
            self: !0,
            leavingFamily: A && O.role === `owner`,
            parentDetails: A,
            onRemoved: k,
          })),
        (t[42] = E),
        (t[43] = o),
        (t[44] = k),
        (t[45] = M),
        (t[46] = A),
        (t[47] = O),
        (t[48] = r))
      : (r = t[48]);
    let a;
    t[49] === A
      ? (a = t[50])
      : ((a = A
          ? (0, $.jsx)(Me, {})
          : (0, $.jsx)(`p`, {
              className: `text-sm text-secondary`,
              children: (0, $.jsx)(h, {
                id: `amphora.relationship.helpCenterParagraph2`,
                defaultMessage: `You can link one parent at a time`,
                description: `Informational paragraph shown in the page to manage a parent relationship`,
              }),
            })),
        (t[49] = A),
        (t[50] = a));
    let s;
    return (
      t[51] !== e || t[52] !== n || t[53] !== r || t[54] !== a
        ? ((s = (0, $.jsxs)(fe, { backSlot: e, children: [n, r, a] })),
          (t[51] = e),
          (t[52] = n),
          (t[53] = r),
          (t[54] = a),
          (t[55] = s))
        : (s = t[55]),
      s
    );
  }
  let F, I;
  t[56] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, $.jsx)(le, { slug: `parental-controls` })),
      (I = (0, $.jsx)(Me, { iconOnly: !0 })),
      (t[56] = F),
      (t[57] = I))
    : ((F = t[56]), (I = t[57]));
  let L;
  t[58] === E
    ? (L = t[59])
    : ((L = (0, $.jsx)($e, { account: E })), (t[58] = E), (t[59] = L));
  let z;
  t[60] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, $.jsx)(`p`, {
        className: `text-sm select-none`,
        children: (0, $.jsx)(h, {
          id: `settingsModal.inviteAmphoraMembersParagraph3`,
          defaultMessage: `Parents and teens can link accounts, giving parents tools to adjust certain features, set limits, and add safeguards that work for their family. <link>Learn more</link>`,
          description: `Intro paragraph on Parental controls. The link opens the parental controls Help Center article.`,
          values: { link: rn },
        }),
      })),
      (t[60] = z))
    : (z = t[60]);
  let B;
  t[61] !== E || t[62] !== u || t[63] !== d
    ? ((B =
        u &&
        (0, $.jsx)(g, {
          label: (0, $.jsx)(h, {
            id: `settingsModal.pendingAmphoraInvite`,
            defaultMessage: `You have a pending family invite`,
            description: `Label shown when a user has a pending family invite`,
          }),
          control: (0, $.jsx)(m, {
            color: `secondary`,
            onClick: () => ze(d, { type: `family-invite`, item: u }, E, `info`),
            children: (0, $.jsx)(h, {
              id: `settingsModal.inviteButton`,
              defaultMessage: `Invite`,
              description: `Button label for opening a pending family invitation in parental controls settings`,
            }),
          }),
        })),
      (t[61] = E),
      (t[62] = u),
      (t[63] = d),
      (t[64] = B))
    : (B = t[64]);
  let re;
  t[65] !== f || t[66] !== c || t[67] !== b || t[68] !== x
    ? ((re =
        c &&
        c.length > 0 &&
        (0, $.jsxs)(q, {
          children: [
            (0, $.jsx)(q.Header, {
              title: (0, $.jsx)(h, {
                id: `settingsModal.amphoraMembersTitle`,
                defaultMessage: `Family members`,
                description: `Title for family members list`,
              }),
            }),
            (0, $.jsx)(q.Content, {
              children: (0, $.jsx)(T, {
                children: c.toSorted(nn).map((e) => {
                  let t = e.user_id ?? e.email ?? e.account_identifier,
                    r =
                      e.name ||
                      e.email ||
                      e.account_identifier ||
                      (e.status === `invited`
                        ? f.formatMessage({
                            id: `amphora.members.missingMember`,
                            defaultMessage: `[missing]`,
                            description: `Fallback label for missing member`,
                          })
                        : f.formatMessage({
                            id: `settingsModal.amphoraMemberFallback`,
                            defaultMessage: `Family member`,
                            description: `Fallback label for family member name`,
                          })),
                    i;
                  return (
                    e.status === `invited` &&
                      (i = (0, $.jsx)(h, {
                        id: `amphora.members.status.invitationSent`,
                        defaultMessage: `Invitation sent`,
                        description: `Helper text shown under email for pending invites`,
                      })),
                    (0, $.jsx)(
                      n,
                      {
                        icon: (0, $.jsx)(xe, {
                          name: r,
                          alt: ``,
                          colorKey: e.user_id ?? void 0,
                          src: e.profile_picture_url ?? null,
                          size: `md`,
                        }),
                        label: r,
                        description: i,
                        trailing: (0, $.jsxs)($.Fragment, {
                          children: [
                            e.role === `owner` && (0, $.jsx)(we, {}),
                            (0, $.jsx)(te, {}),
                          ],
                        }),
                        onClick: () => {
                          if (e.status === `invited`)
                            y(e.email ?? e.account_identifier ?? void 0);
                          else if (e.user_id) {
                            let t = new URLSearchParams(b);
                            (t.set(`member`, e.user_id), x(t));
                          }
                        },
                      },
                      t,
                    )
                  );
                }),
              }),
            }),
          ],
        })),
      (t[65] = f),
      (t[66] = c),
      (t[67] = b),
      (t[68] = x),
      (t[69] = re))
    : (re = t[69]);
  let V;
  t[70] !== P || t[71] !== M || t[72] !== A
    ? ((V =
        (!M || P) &&
        (0, $.jsx)(`div`, {
          children: (0, $.jsxs)(m, {
            color: `secondary`,
            size: `toolbar`,
            onClick: () => _(!0),
            children: [
              (0, $.jsx)(ie, {}),
              A
                ? (0, $.jsx)(h, {
                    id: `settingsModal.addChildCTA`,
                    defaultMessage: `Add child`,
                    description: `CTA label shown when the user owns the family group`,
                  })
                : (0, $.jsx)(h, {
                    id: `settingsModal.addFamilyMemberCTA`,
                    defaultMessage: `Add family member`,
                    description: `CTA label shown when the user is not in a family group`,
                  }),
            ],
          }),
        })),
      (t[70] = P),
      (t[71] = M),
      (t[72] = A),
      (t[73] = V))
    : (V = t[73]);
  let H;
  t[74] !== A || t[75] !== C
    ? ((H =
        A &&
        (0, $.jsxs)(q, {
          children: [
            (0, $.jsx)(q.Header, {
              title: (0, $.jsx)(h, {
                id: `amphora.settings.safetyNotifications`,
                defaultMessage: `Safety notifications`,
                description: `Title for the safety notifications section`,
              }),
              actions: (0, $.jsx)(Me, { iconOnly: !0 }),
            }),
            (0, $.jsxs)(q.Content, {
              children: [
                (0, $.jsx)(`p`, {
                  className: `text-sm select-none`,
                  children: (0, $.jsx)(h, {
                    id: `amphora.settings.safetyNotificationsDescription`,
                    defaultMessage: `We care about your teen's safety. If we detect certain serious safety concerns, we will notify you—though no system is perfect. You can choose how you'd like to be contacted.`,
                    description: `Description for the safety notifications section`,
                  }),
                }),
                (0, $.jsx)(`div`, {
                  children: (0, $.jsx)(m, {
                    color: `secondary`,
                    onClick: () => {
                      C(`/settings/notifications`);
                    },
                    children: (0, $.jsx)(h, {
                      id: `amphora.settings.safetyNotificationsButton`,
                      defaultMessage: `Manage notifications`,
                      description: `Button label for managing safety notifications`,
                    }),
                  }),
                }),
              ],
            }),
          ],
        })),
      (t[74] = A),
      (t[75] = C),
      (t[76] = H))
    : (H = t[76]);
  let U;
  t[77] !== E || t[78] !== o || t[79] !== P || t[80] !== p || t[81] !== A
    ? ((U =
        p &&
        (0, $.jsx)(Oe, {
          account: E,
          amphoraId: o,
          forceTeen: A,
          forceParent: P,
          onClose: () => _(!1),
        })),
      (t[77] = E),
      (t[78] = o),
      (t[79] = P),
      (t[80] = p),
      (t[81] = A),
      (t[82] = U))
    : (U = t[82]);
  let W;
  return (
    t[83] !== re ||
    t[84] !== V ||
    t[85] !== H ||
    t[86] !== U ||
    t[87] !== L ||
    t[88] !== B
      ? ((W = (0, $.jsxs)(fe, {
          title: F,
          action: I,
          children: [L, z, B, re, V, H, U],
        })),
        (t[83] = re),
        (t[84] = V),
        (t[85] = H),
        (t[86] = U),
        (t[87] = L),
        (t[88] = B),
        (t[89] = W))
      : (W = t[89]),
    W
  );
}
function nn(e, t) {
  return Number(e.status === `invited`) - Number(t.status === `invited`);
}
function rn(e) {
  return (0, $.jsx)(K, {
    appearance: `secondary`,
    href: `https://help.openai.com/articles/12315553-parental-controls-on-chatgpt-faq`,
    initiator: `open_in_browser_bridge`,
    children: e,
  });
}
function an() {
  let e = (0, on.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(g, { label: (0, $.jsx)(J, {}), control: null })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var on, sn, $;
function cn() {
  return (cn = e(() => {
    ((on = U()),
      W(),
      P(),
      (sn = A()),
      _(),
      D(),
      pe(),
      v(),
      ce(),
      G(),
      p(),
      ve(),
      be(),
      de(),
      me(),
      c(),
      se(),
      s(),
      o(),
      Qe(),
      at(),
      Te(),
      Je(),
      qt(),
      Fe(),
      Ve(),
      De(),
      ($ = N()));
  }))();
}
export { Jt as n, cn as t };
//# sourceMappingURL=settings-8153d5d027d7.js.map
