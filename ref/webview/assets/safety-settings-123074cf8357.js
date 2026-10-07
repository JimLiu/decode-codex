import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ay as t,
  Bvt as n,
  Cin as r,
  Ey as i,
  Fft as a,
  Fy as o,
  GJt as s,
  Gvt as c,
  HMt as l,
  Ift as u,
  KJt as d,
  ME as f,
  Mft as p,
  Nft as m,
  Nin as h,
  Ny as g,
  Oin as _,
  PE as v,
  Pft as y,
  Py as b,
  Rin as x,
  Ty as S,
  XMt as C,
  Y5t as w,
  YMt as ee,
  cC as T,
  cfn as E,
  cft as te,
  d6 as ne,
  eln as D,
  f7t as O,
  gC as k,
  i7t as re,
  jft as A,
  jjt as j,
  kjt as M,
  m7t as ie,
  mC as N,
  n7t as ae,
  oC as P,
  oft as oe,
  pC as F,
  sfn as I,
  vtt as se,
  y7t as ce,
} from "./app-shared-122c56612a72.js";
import {
  GD as L,
  HD as le,
  Ntt as ue,
  Uln as de,
  Vln as R,
  WD as fe,
  XS as pe,
  Yln as me,
  ZS as z,
  aO as he,
  ktt as B,
  lp as ge,
  qln as _e,
  sO as V,
  up as ve,
} from "./app-initial-69cd8dbddec5.js";
import { n as ye, t as be } from "./settings-loading-row-6008cab4f8c4.js";
import {
  n as xe,
  t as Se,
} from "./settings-unsaved-changes-dialog-6a03698cf1a3.js";
import {
  n as Ce,
  r as H,
  t as we,
} from "./legacy-study-hours-schedule-eb5b695d8330.js";
function Te(e) {
  let t = (0, U.c)(33),
    {
      schedule: n,
      description: r,
      disabled: i,
      maxBlocks: o,
      createBlock: s,
      onChange: c,
    } = e,
    l = o === void 0 ? 12 : o,
    u = x(),
    d;
  t[0] !== c || t[1] !== n
    ? ((d = (e) => {
        c(a(n, e), e);
      }),
      (t[0] = c),
      (t[1] = n),
      (t[2] = d))
    : (d = t[2]);
  let p = d,
    m;
  t[3] === p
    ? (m = t[4])
    : ((m = (e, t) => {
        p({ type: `update_block`, blockId: e, update: t });
      }),
      (t[3] = p),
      (t[4] = m));
  let _ = m,
    v;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, G.jsx)(h, {
        id: `settings.recurringSchedule.enabled`,
        defaultMessage: `Scheduled`,
        description: `Switch label that enables the recurring Quiet Hours or Study Hours time blocks in settings`,
      })),
      (t[5] = v))
    : (v = t[5]);
  let y;
  t[6] !== p ||
  t[7] !== s ||
  t[8] !== i ||
  t[9] !== n.blocks ||
  t[10] !== n.enabled
    ? ((y = (e) =>
        (0, G.jsx)(N, {
          ...e,
          checked: n.enabled,
          disabled: i,
          onChange: (e) =>
            p({
              type: `set_enabled`,
              enabled: e,
              initialBlock: e && n.blocks.length === 0 ? s() : void 0,
            }),
        })),
      (t[6] = p),
      (t[7] = s),
      (t[8] = i),
      (t[9] = n.blocks),
      (t[10] = n.enabled),
      (t[11] = y))
    : (y = t[11]);
  let b;
  t[12] !== r || t[13] !== y
    ? ((b = (0, G.jsx)(S, {
        children: (0, G.jsx)(g, { label: v, description: r, control: y }),
      })),
      (t[12] = r),
      (t[13] = y),
      (t[14] = b))
    : (b = t[14]);
  let C;
  t[15] !== p ||
  t[16] !== i ||
  t[17] !== u ||
  t[18] !== n.blocks ||
  t[19] !== n.enabled ||
  t[20] !== _
    ? ((C =
        n.enabled &&
        n.blocks.map((e, t) =>
          (0, G.jsx)(
            `fieldset`,
            {
              className: `min-w-0`,
              disabled: i,
              "aria-label": u.formatMessage(
                {
                  id: `settings.recurringSchedule.block`,
                  defaultMessage: `Schedule block {number}`,
                  description: `Accessible label for one recurring Quiet Hours or Study Hours block; number is its one-based position`,
                },
                { number: t + 1 },
              ),
              children: (0, G.jsxs)(S, {
                children: [
                  [`start_time`, `end_time`].map((t) =>
                    (0, G.jsx)(
                      g,
                      {
                        label:
                          t === `start_time`
                            ? (0, G.jsx)(h, {
                                id: `settings.recurringSchedule.start`,
                                defaultMessage: `Start time`,
                                description: `Label for the local start time of a recurring Quiet Hours or Study Hours block`,
                              })
                            : (0, G.jsx)(h, {
                                id: `settings.recurringSchedule.end`,
                                defaultMessage: `End time`,
                                description: `Label for the local end time of a recurring Quiet Hours or Study Hours block; an earlier end time means the following day`,
                              }),
                        control: (n) =>
                          (0, G.jsx)(_e, {
                            ...n,
                            name: `${t}-${e.id}`,
                            type: `time`,
                            value: e[t],
                            disabled: i,
                            onChange: (n) =>
                              _(e.id, { [t]: n.currentTarget.value }),
                          }),
                      },
                      t,
                    ),
                  ),
                  (0, G.jsx)(Ee, {
                    days: e.days,
                    disabled: i,
                    onChange: (t) => _(e.id, { days: t }),
                  }),
                  e.end_time < e.start_time &&
                    (0, G.jsx)(g, {
                      label: (0, G.jsx)(h, {
                        id: `settings.recurringSchedule.overnight`,
                        defaultMessage: `Ends the following day. Selected days are the days it starts.`,
                        description: `Explanation for an overnight Quiet Hours or Study Hours block, clarifying that selected weekdays refer to its start`,
                      }),
                      control: null,
                    }),
                  n.blocks.length > 1 &&
                    (0, G.jsx)(g, {
                      label: null,
                      control: (0, G.jsx)(f, {
                        color: `ghost`,
                        disabled: i,
                        type: `button`,
                        onClick: () =>
                          p({ type: `remove_block`, blockId: e.id }),
                        children: (0, G.jsx)(h, {
                          id: `settings.recurringSchedule.remove`,
                          defaultMessage: `Delete block`,
                          description: `Button that removes this block from the unsaved recurring Quiet Hours or Study Hours schedule`,
                        }),
                      }),
                    }),
                ],
              }),
            },
            e.id,
          ),
        )),
      (t[15] = p),
      (t[16] = i),
      (t[17] = u),
      (t[18] = n.blocks),
      (t[19] = n.enabled),
      (t[20] = _),
      (t[21] = C))
    : (C = t[21]);
  let w;
  t[22] !== p ||
  t[23] !== s ||
  t[24] !== i ||
  t[25] !== l ||
  t[26] !== n.blocks ||
  t[27] !== n.enabled
    ? ((w =
        n.enabled &&
        (0, G.jsx)(g, {
          label: null,
          control: (0, G.jsx)(f, {
            color: `secondary`,
            disabled: i || n.blocks.length >= l,
            type: `button`,
            onClick: () => p({ type: `add_block`, block: s() }),
            children: (0, G.jsx)(h, {
              id: `settings.recurringSchedule.add`,
              defaultMessage: `Add a new block`,
              description: `Button adding another recurring Quiet Hours or Study Hours block, up to twelve blocks`,
            }),
          }),
        })),
      (t[22] = p),
      (t[23] = s),
      (t[24] = i),
      (t[25] = l),
      (t[26] = n.blocks),
      (t[27] = n.enabled),
      (t[28] = w))
    : (w = t[28]);
  let ee;
  return (
    t[29] !== b || t[30] !== C || t[31] !== w
      ? ((ee = (0, G.jsxs)(pe.Content, { children: [b, C, w] })),
        (t[29] = b),
        (t[30] = C),
        (t[31] = w),
        (t[32] = ee))
      : (ee = t[32]),
    ee
  );
}
function Ee(e) {
  let t = (0, U.c)(15),
    { days: n, disabled: i, onChange: a } = e,
    o = x(),
    s = (0, W.useId)(),
    [c, l] = (0, W.useState)(!1),
    [u, d] = (0, W.useState)(n),
    f;
  if (t[0] !== n || t[1] !== o) {
    if (n.length === m.length)
      f = (0, G.jsx)(h, {
        id: `settings.recurringSchedule.days.everyDay`,
        defaultMessage: `Every day`,
        description: `Summary beside Days in recurring schedule settings when all seven weekdays are selected`,
      });
    else if (n.length === 5 && m.slice(0, 5).every((e) => n.includes(e)))
      f = (0, G.jsx)(h, {
        id: `settings.recurringSchedule.days.weekDays`,
        defaultMessage: `Week days`,
        description: `Summary beside Days in recurring schedule settings when Monday through Friday are selected and Saturday and Sunday are not`,
      });
    else {
      let e;
      (t[3] === o
        ? (e = t[4])
        : ((e = (e) =>
            o.formatDate(new Date(Date.UTC(2026, 0, 5 + m.indexOf(e))), {
              weekday: `short`,
              timeZone: `UTC`,
            })),
          (t[3] = o),
          (t[4] = e)),
        (f = (0, G.jsx)(r, { value: n.map(e) })));
    }
    ((t[0] = n), (t[1] = o), (t[2] = f));
  } else f = t[2];
  let p;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, G.jsx)(h, {
        id: `settings.recurringSchedule.days`,
        defaultMessage: `Days`,
        description: `Label for the weekdays on which this recurring Quiet Hours or Study Hours block starts`,
      })),
      (t[5] = p))
    : (p = t[5]);
  let _;
  return (
    t[6] !== n ||
    t[7] !== i ||
    t[8] !== o ||
    t[9] !== a ||
    t[10] !== c ||
    t[11] !== u ||
    t[12] !== f ||
    t[13] !== s
      ? ((_ = (0, G.jsx)(g, {
          variant: `nested`,
          label: p,
          control: (e) =>
            (0, G.jsxs)(P, {
              align: `end`,
              contentWidth: `menuWide`,
              disabled: i,
              open: c,
              onOpenChange: (e) => {
                (e && d(n), l(e));
              },
              triggerButton: (0, G.jsx)(le, {
                ...e,
                "aria-describedby": s,
                children: (0, G.jsx)(`span`, {
                  id: s,
                  className: `truncate`,
                  children: f,
                }),
              }),
              children: [
                m.map((e, t) =>
                  (0, G.jsx)(
                    T.CheckboxItem,
                    {
                      checked: u.includes(e),
                      disabled: i,
                      onCheckedChange: (t) =>
                        d((n) =>
                          m.filter((r) => (r === e ? t === !0 : n.includes(r))),
                        ),
                      children: o.formatDate(
                        new Date(Date.UTC(2026, 0, 5 + t)),
                        { weekday: `long`, timeZone: `UTC` },
                      ),
                    },
                    e,
                  ),
                ),
                (0, G.jsx)(T.Separator, {}),
                (0, G.jsx)(T.Item, {
                  onSelect: () => l(!1),
                  children: (0, G.jsx)(h, {
                    id: `common.cancel`,
                    defaultMessage: `Cancel`,
                    description: `Button to dismiss without saving changes`,
                  }),
                }),
                (0, G.jsx)(T.Item, {
                  disabled: u.length === 0,
                  onSelect: () => {
                    (u.length !== n.length || u.some((e) => !n.includes(e))) &&
                      a(u);
                  },
                  children: (0, G.jsx)(h, {
                    id: `settings.recurringSchedule.days.done`,
                    defaultMessage: `Done`,
                    description: `Menu action applying selected weekdays to the unsaved schedule block and closing the weekday selector`,
                  }),
                }),
              ],
            }),
        })),
        (t[6] = n),
        (t[7] = i),
        (t[8] = o),
        (t[9] = a),
        (t[10] = c),
        (t[11] = u),
        (t[12] = f),
        (t[13] = s),
        (t[14] = _))
      : (_ = t[14]),
    _
  );
}
var U, W, G;
function De() {
  return (De = e(() => {
    ((U = I()),
      (W = E()),
      _(),
      v(),
      F(),
      me(),
      k(),
      z(),
      o(),
      L(),
      i(),
      y(),
      (G = D()));
  }))();
}
function Oe() {
  let e = (0, K.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, q.jsx)(h, {
          id: `settings.chatGpt.timeManagement.studyHours.title`,
          defaultMessage: `Study hours`,
          description: `Title and summary-row label for the Study Hours schedule editor in ChatGPT Safety and wellbeing settings. Short label for scheduled learning-oriented responses that ask questions and offer hints.`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function ke() {
  let e = (0, K.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, q.jsx)(h, {
          id: `settings.chatGpt.timeManagement.studyHours.studyModeDescription`,
          defaultMessage: `Have ChatGPT ask questions and give hints before answering questions. <link>Learn more</link>`,
          description: `Helper text below Study Hours in the ChatGPT Safety and wellbeing overview and schedule editor. Explains the learning-oriented response behavior. The <link> placeholder wraps only the words Learn more and opens the Study Mode Help Center article.`,
          values: { link: Ae },
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function Ae(e) {
  return (0, q.jsx)(R, {
    className: `relative z-10`,
    appearance: `secondary`,
    href: `https://help.openai.com/articles/11780217`,
    initiator: `open_in_browser_bridge`,
    children: e,
  });
}
var K, q;
function J() {
  return (J = e(() => {
    ((K = I()), _(), de(), (q = D()));
  }))();
}
function je(e, t, n, r) {
  let i = r?.study_hours_schedule === !0 || r?.default_to_study_mode === !0;
  return t && e == null
    ? { status: `unsupported`, managedByParent: i }
    : {
        status: `loaded`,
        managedByParent: i,
        schedule: n ? Ce() : (e ?? { enabled: !1, blocks: [] }),
      };
}
function Y() {
  return (Y = e(() => {
    H();
  }))();
}
function Me(e) {
  let t = (0, Le.c)(3),
    { initialSchedule: n, onClose: r } = e,
    i;
  return (
    t[0] !== n || t[1] !== r
      ? ((i = (0, Z.jsx)(Pe, {
          kind: `quiet`,
          initialSchedule: n,
          onClose: r,
        })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function Ne(e) {
  let t = (0, Le.c)(4),
    { initialSchedule: n, initialLegacyStudyMode: r, onClose: i } = e,
    a;
  return (
    t[0] !== r || t[1] !== n || t[2] !== i
      ? ((a = (0, Z.jsx)(Pe, {
          kind: `study`,
          initialSchedule: n,
          initialLegacyStudyMode: r,
          onClose: i,
        })),
        (t[0] = r),
        (t[1] = n),
        (t[2] = i),
        (t[3] = a))
      : (a = t[3]),
    a
  );
}
function Pe(e) {
  let t = (0, Le.c)(88),
    { kind: r, initialSchedule: i, initialLegacyStudyMode: a, onClose: o } = e,
    c = a !== void 0 && a,
    l = ie(s),
    d = (0, X.useId)(),
    { data: g } = ce(oe),
    [_] = (0, X.useState)(i),
    [v, y] = (0, X.useState)(i),
    [b, x] = (0, X.useState)(c),
    [S, C] = (0, X.useState)(!1),
    [w, ee] = (0, X.useState)(!1),
    [T, E] = (0, X.useState)(null),
    [te, ne] = (0, X.useState)(!1),
    [D, O] = (0, X.useState)(!1),
    k = (0, X.useRef)(null),
    re;
  t[0] !== g?.amphoraLocks ||
  t[1] !== g?.defaultToStudyMode ||
  t[2] !== g?.hasRecurringStudyHours ||
  t[3] !== g?.quietHours ||
  t[4] !== g?.studyHoursSchedule ||
  t[5] !== r
    ? ((re =
        r === `quiet`
          ? g?.quietHours
          : je(
              g?.studyHoursSchedule,
              g?.hasRecurringStudyHours,
              g?.defaultToStudyMode,
              g?.amphoraLocks,
            )),
      (t[0] = g?.amphoraLocks),
      (t[1] = g?.defaultToStudyMode),
      (t[2] = g?.hasRecurringStudyHours),
      (t[3] = g?.quietHours),
      (t[4] = g?.studyHoursSchedule),
      (t[5] = r),
      (t[6] = re))
    : (re = t[6]);
  let A = re,
    j;
  t[7] !== A || t[8] !== r
    ? ((j =
        A?.status === `unsupported` ||
        (r === `quiet` && A?.status === `loaded` && p(A.schedule) != null)),
      (t[7] = A),
      (t[8] = r),
      (t[9] = j))
    : (j = t[9]);
  let M = j,
    N = g == null || A?.managedByParent === !0,
    ae;
  t[10] !== v || t[11] !== c || t[12] !== b || t[13] !== _ || t[14] !== w
    ? ((ae = w || b !== c || JSON.stringify(v) !== JSON.stringify(_)),
      (t[10] = v),
      (t[11] = c),
      (t[12] = b),
      (t[13] = _),
      (t[14] = w),
      (t[15] = ae))
    : (ae = t[15]);
  let P = ae,
    F;
  t[16] !== v || t[17] !== r
    ? ((F = r === `quiet` ? p(v) : u(v)), (t[16] = v), (t[17] = r), (t[18] = F))
    : (F = t[18]);
  let I = F,
    se;
  t[19] !== v || t[20] !== b
    ? ((se = b ? Ce() : v), (t[19] = v), (t[20] = b), (t[21] = se))
    : (se = t[21]);
  let L = se;
  ue(`time-management.${r}-hours`, P || S);
  let le, de;
  (t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((le = () => () => {
        k.current?.abort();
      }),
      (de = []),
      (t[22] = le),
      (t[23] = de))
    : ((le = t[22]), (de = t[23])),
    (0, X.useEffect)(le, de));
  let R = T;
  M
    ? (R = `unsupported`)
    : N
      ? (R = `locked`)
      : T == null &&
        te &&
        I != null &&
        (R =
          I === `insufficient_break`
            ? `break`
            : I === `too_many_blocks`
              ? `limit`
              : `invalid`);
  let fe;
  t[24] !== P ||
  t[25] !== v ||
  t[26] !== r ||
  t[27] !== o ||
  t[28] !== l ||
  t[29] !== M ||
  t[30] !== I
    ? ((fe = async () => {
        if ((ne(!0), k.current != null || !P || I != null || M)) return;
        let e = l.get(ge),
          t = l.query.getData(oe),
          i =
            r === `quiet`
              ? t?.quietHours
              : je(
                  t?.studyHoursSchedule,
                  t?.hasRecurringStudyHours,
                  t?.defaultToStudyMode,
                  t?.amphoraLocks,
                );
        if (
          e.status !== `allowed` ||
          t?.eligibleNowOrBefore !== !0 ||
          i?.managedByParent ||
          i?.status === `unsupported`
        ) {
          E(i?.managedByParent ? `locked` : `denied`);
          return;
        }
        let a = new AbortController();
        k.current = a;
        let s = l.query.snapshot(oe),
          { userId: c, accountId: u } = e,
          d = function () {
            let e = l.get(ge);
            return (
              e.status === `allowed` && e.userId === c && e.accountId === u
            );
          },
          f = l.watch((e) => {
            let t = e.get(ge);
            (t.status !== `allowed` || t.userId !== c || t.accountId !== u) &&
              a.abort();
          });
        (C(!0), E(null));
        let p = !1;
        (s.invalidate({ refetchType: `none` }),
          await n
            .safePatch(`/settings/account_user_setting`, {
              additionalHeaders: { "ChatGPT-Account-ID": u },
              parameters: {
                query: {
                  feature:
                    r === `quiet`
                      ? `quiet_hours_schedule`
                      : `study_hours_schedule`,
                  value: JSON.stringify(v),
                },
              },
              signal: a.signal,
            })
            .then(Fe, Ie)
            .then(async (e) => {
              d() &&
                (await s.cancel(),
                d() &&
                  (await s.invalidate({ refetchType: `all` }),
                  !a.signal.aborted &&
                    (e == null && !l.get(oe).isError
                      ? ((p = !0), o())
                      : (ee(!0), E(e ?? `save`)))));
            })
            .finally(() => {
              (f(), p || ((k.current = null), C(!1)));
            }));
      }),
      (t[24] = P),
      (t[25] = v),
      (t[26] = r),
      (t[27] = o),
      (t[28] = l),
      (t[29] = M),
      (t[30] = I),
      (t[31] = fe))
    : (fe = t[31]);
  let me = fe,
    z;
  t[32] === r
    ? (z = t[33])
    : ((z =
        r === `quiet`
          ? (0, Z.jsx)(h, {
              id: `settings.chatGpt.timeManagement.quietHours.title`,
              defaultMessage: `Quiet hours`,
              description: `Title of the settings section showing scheduled times when ChatGPT is unavailable`,
            })
          : (0, Z.jsx)(Oe, {})),
      (t[32] = r),
      (t[33] = z));
  let B;
  t[34] !== P || t[35] !== o
    ? ((B = () => {
        P ? O(!0) : o();
      }),
      (t[34] = P),
      (t[35] = o),
      (t[36] = B))
    : (B = t[36]);
  let _e;
  t[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_e = (0, Z.jsx)(h, {
        id: `settings.chatGpt.quietHours.back`,
        defaultMessage: `Back`,
        description: `Button in the Quiet Hours or Study Hours schedule editor that returns to Time management after confirming any unsaved changes can be discarded`,
      })),
      (t[37] = _e))
    : (_e = t[37]);
  let V;
  t[38] !== S || t[39] !== B
    ? ((V = (0, Z.jsx)(f, {
        color: `ghost`,
        size: `toolbar`,
        disabled: S,
        type: `button`,
        onClick: B,
        children: _e,
      })),
      (t[38] = S),
      (t[39] = B),
      (t[40] = V))
    : (V = t[40]);
  let ve;
  t[41] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ve = (0, Z.jsx)(h, {
        id: `common.cancel`,
        defaultMessage: `Cancel`,
        description: `Button to dismiss without saving changes`,
      })),
      (t[41] = ve))
    : (ve = t[41]);
  let ye;
  t[42] !== o || t[43] !== S
    ? ((ye = (0, Z.jsx)(f, {
        color: `secondary`,
        disabled: S,
        type: `button`,
        onClick: o,
        children: ve,
      })),
      (t[42] = o),
      (t[43] = S),
      (t[44] = ye))
    : (ye = t[44]);
  let be = S || N || M || !P,
    xe;
  t[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((xe = (0, Z.jsx)(h, {
        id: `common.save`,
        defaultMessage: `Save`,
        description: `Button to save changes`,
      })),
      (t[45] = xe))
    : (xe = t[45]);
  let H;
  t[46] !== d || t[47] !== S || t[48] !== be
    ? ((H = (0, Z.jsx)(f, {
        color: `primary`,
        disabled: be,
        loading: S,
        form: d,
        type: `submit`,
        children: xe,
      })),
      (t[46] = d),
      (t[47] = S),
      (t[48] = be),
      (t[49] = H))
    : (H = t[49]);
  let Ee;
  t[50] !== ye || t[51] !== H
    ? ((Ee = (0, Z.jsxs)(Z.Fragment, { children: [ye, H] })),
      (t[50] = ye),
      (t[51] = H),
      (t[52] = Ee))
    : (Ee = t[52]);
  let U;
  t[53] === me
    ? (U = t[54])
    : ((U = (e) => {
        (e.preventDefault(), me());
      }),
      (t[53] = me),
      (t[54] = U));
  let W;
  t[55] === r
    ? (W = t[56])
    : ((W =
        r === `quiet`
          ? (0, Z.jsx)(h, {
              id: `settings.chatGpt.quietHours.scheduleDescription`,
              defaultMessage: `Schedule hours when ChatGPT can’t be used`,
              description: `Helper text for the Scheduled switch in Quiet hours settings, explaining that the selected times make ChatGPT unavailable`,
            })
          : (0, Z.jsx)(ke, {})),
      (t[55] = r),
      (t[56] = W));
  let G = S || N || M,
    De = b ? 12 - Math.max(v.blocks.length - 1, 0) : void 0,
    Ae;
  t[57] !== L.blocks[0]?.days || t[58] !== r
    ? ((Ae = () => ({
        id: crypto.randomUUID(),
        days: L.blocks[0]?.days ?? m.slice(0, 5),
        start_time: r === `quiet` ? `22:00` : `16:00`,
        end_time: r === `quiet` ? `07:00` : `20:00`,
      })),
      (t[57] = L.blocks[0]?.days),
      (t[58] = r),
      (t[59] = Ae))
    : (Ae = t[59]);
  let K;
  t[60] !== v || t[61] !== b
    ? ((K = (e, t) => {
        let n = b ? we(v, t) : e;
        (y(n), x(!1), b && ne(n.blocks.length > 12), E(null));
      }),
      (t[60] = v),
      (t[61] = b),
      (t[62] = K))
    : (K = t[62]);
  let q;
  t[63] !== L ||
  t[64] !== W ||
  t[65] !== G ||
  t[66] !== De ||
  t[67] !== Ae ||
  t[68] !== K
    ? ((q = (0, Z.jsx)(Te, {
        schedule: L,
        description: W,
        disabled: G,
        maxBlocks: De,
        createBlock: Ae,
        onChange: K,
      })),
      (t[63] = L),
      (t[64] = W),
      (t[65] = G),
      (t[66] = De),
      (t[67] = Ae),
      (t[68] = K),
      (t[69] = q))
    : (q = t[69]);
  let J;
  t[70] === R
    ? (J = t[71])
    : ((J =
        R != null &&
        (0, Z.jsx)(pe.Footer, {
          children: (0, Z.jsxs)(`span`, {
            role: `alert`,
            children: [
              R === `unsupported` &&
                (0, Z.jsx)(h, {
                  id: `settings.chatGpt.quietHours.unsupported`,
                  defaultMessage: `This schedule can’t be edited here. Your existing settings have been preserved.`,
                  description: `Warning when the saved Quiet Hours or Study Hours schedule is malformed or unsupported; no changes will be written`,
                }),
              R === `locked` &&
                (0, Z.jsx)(h, {
                  id: `settings.chatGpt.quietHours.managedByParent`,
                  defaultMessage: `This setting is managed by your parent`,
                  description: `Notice when a parent has locked the Quiet Hours or Study Hours schedule and its controls cannot be changed`,
                }),
              R === `denied` &&
                (0, Z.jsx)(h, {
                  id: `settings.chatGpt.quietHours.denied`,
                  defaultMessage: `You can’t change this schedule right now. Close the editor to review the current setting.`,
                  description: `Error when the server denies a Quiet Hours or Study Hours update or the account no longer permits it; no parent ownership is inferred from a generic denial`,
                }),
              R === `save` &&
                (0, Z.jsx)(h, {
                  id: `settings.chatGpt.quietHours.saveError`,
                  defaultMessage: `Couldn’t confirm the updated schedule. Try again.`,
                  description: `Error after saving or refreshing Quiet Hours or Study Hours fails; unsaved edits remain available for another save attempt`,
                }),
              R === `break` &&
                (0, Z.jsx)(h, {
                  id: `settings.chatGpt.quietHours.breakRequired`,
                  defaultMessage: `Leave at least five minutes outside quiet hours each day`,
                  description: `Validation error when combined recurring Quiet Hours blocks cover nearly an entire local day`,
                }),
              R === `invalid` &&
                (0, Z.jsx)(h, {
                  id: `settings.chatGpt.quietHours.invalidSchedule`,
                  defaultMessage: `Select at least one day per block and different start and end times`,
                  description: `Validation guidance when the Quiet Hours or Study Hours editor contains missing weekdays or invalid or equal times`,
                }),
              R === `limit` &&
                (0, Z.jsx)(h, {
                  id: `settings.recurringSchedule.blockLimit`,
                  defaultMessage: `Use no more than twelve blocks`,
                  description: `Validation error when a recurring schedule exceeds twelve blocks, including a converted legacy Study Hours block`,
                }),
            ],
          }),
        })),
      (t[70] = R),
      (t[71] = J));
  let Y;
  t[72] !== d || t[73] !== U || t[74] !== q || t[75] !== J
    ? ((Y = (0, Z.jsxs)(`form`, {
        id: d,
        className: `flex flex-col gap-3`,
        onSubmit: U,
        children: [q, J],
      })),
      (t[72] = d),
      (t[73] = U),
      (t[74] = q),
      (t[75] = J),
      (t[76] = Y))
    : (Y = t[76]);
  let Me;
  t[77] !== z || t[78] !== V || t[79] !== Ee || t[80] !== Y
    ? ((Me = (0, Z.jsx)(he, {
        title: z,
        backSlot: V,
        footer: Ee,
        children: Y,
      })),
      (t[77] = z),
      (t[78] = V),
      (t[79] = Ee),
      (t[80] = Y),
      (t[81] = Me))
    : (Me = t[81]);
  let Ne = D ? o : null,
    Pe;
  t[82] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Pe = () => O(!1)), (t[82] = Pe))
    : (Pe = t[82]);
  let Q;
  t[83] === Ne
    ? (Q = t[84])
    : ((Q = (0, Z.jsx)(Se, {
        pendingNavigation: Ne,
        onClearPendingNavigation: Pe,
      })),
      (t[83] = Ne),
      (t[84] = Q));
  let Re;
  return (
    t[85] !== Me || t[86] !== Q
      ? ((Re = (0, Z.jsxs)(Z.Fragment, { children: [Me, Q] })),
        (t[85] = Me),
        (t[86] = Q),
        (t[87] = Re))
      : (Re = t[87]),
    Re
  );
}
function Fe() {
  return null;
}
function Ie(e) {
  return e instanceof M && e.status === 403
    ? e.errorCode === `feature-locked-by-owner`
      ? `locked`
      : `denied`
    : `save`;
}
var Le, X, Z;
function Q() {
  return (Q = e(() => {
    ((Le = I()),
      O(),
      (X = E()),
      _(),
      c(),
      te(),
      v(),
      d(),
      V(),
      z(),
      xe(),
      B(),
      j(),
      ve(),
      H(),
      A(),
      y(),
      De(),
      J(),
      Y(),
      (Z = D()));
  }))();
}
function Re() {
  let e = (0, He.c)(8),
    t = ie(s),
    n = ce(ge);
  if (n.status === `denied`) {
    let t;
    return (
      e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, $.jsx)(Ve, {})), (e[0] = t))
        : (t = e[0]),
      t
    );
  }
  if (n.status !== `allowed`) {
    let r = n.status === `error`,
      i;
    e[1] === t.queryClient
      ? (i = e[2])
      : ((i = () => {
          t.queryClient.invalidateQueries({ queryKey: [`accounts`, `check`] });
        }),
        (e[1] = t.queryClient),
        (e[2] = i));
    let a;
    return (
      e[3] !== r || e[4] !== i
        ? ((a = (0, $.jsx)(Be, { isError: r, onRetry: i })),
          (e[3] = r),
          (e[4] = i),
          (e[5] = a))
        : (a = e[5]),
      a
    );
  }
  let r = `${n.userId}:${n.accountId}`,
    i;
  return (
    e[6] === r
      ? (i = e[7])
      : ((i = (0, $.jsx)(ze, {}, r)), (e[6] = r), (e[7] = i)),
    i
  );
}
function ze() {
  let e = (0, He.c)(89),
    n = ae(),
    r = re(),
    i = (0, Ue.useId)(),
    a = new URLSearchParams(n.search),
    { data: o, isError: s, isFetching: c, refetch: l } = ce(oe),
    u = ee(`67629032`),
    d = C(),
    m = a.get(`view`) === `quiet-hours`,
    _ = a.get(`view`) === `study-hours`,
    v = m || _ || a.get(`view`) === `time-management`;
  if ((s && !m && !_) || o == null || d) {
    let t;
    e[0] === l ? (t = e[1]) : ((t = () => void l()), (e[0] = l), (e[1] = t));
    let n;
    return (
      e[2] !== s || e[3] !== c || e[4] !== t
        ? ((n = (0, $.jsx)(Be, { isError: s, isFetching: c, onRetry: t })),
          (e[2] = s),
          (e[3] = c),
          (e[4] = t),
          (e[5] = n))
        : (n = e[5]),
      n
    );
  }
  if (
    o.eligibleNowOrBefore !== !0 ||
    !u.get(`enable_chatgpt_time_management_settings`, !1)
  ) {
    let t;
    return (
      e[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, $.jsx)(Ve, {})), (e[6] = t))
        : (t = e[6]),
      t
    );
  }
  let y;
  e[7] !== o.amphoraLocks ||
  e[8] !== o.defaultToStudyMode ||
  e[9] !== o.hasRecurringStudyHours ||
  e[10] !== o.studyHoursSchedule
    ? ((y = je(
        o.studyHoursSchedule,
        o.hasRecurringStudyHours,
        o.defaultToStudyMode,
        o.amphoraLocks,
      )),
      (e[7] = o.amphoraLocks),
      (e[8] = o.defaultToStudyMode),
      (e[9] = o.hasRecurringStudyHours),
      (e[10] = o.studyHoursSchedule),
      (e[11] = y))
    : (y = e[11]);
  let x = y,
    w;
  e[12] !== o.quietHours.schedule || e[13] !== o.quietHours.status
    ? ((w =
        o.quietHours.status === `unsupported` ||
        (o.quietHours.status === `loaded` && p(o.quietHours.schedule) != null)),
      (e[12] = o.quietHours.schedule),
      (e[13] = o.quietHours.status),
      (e[14] = w))
    : (w = e[14]);
  let T = w,
    E = (e, t) => {
      let i = new URLSearchParams(a);
      (e == null ? i.delete(`view`) : i.set(`view`, e),
        r(
          { pathname: n.pathname, search: i.toString(), hash: n.hash },
          { ...t, state: n.state },
        ));
    };
  if (m && !T) {
    let t;
    e[15] !== o.quietHours.schedule || e[16] !== o.quietHours.status
      ? ((t =
          o.quietHours.status === `loaded`
            ? o.quietHours.schedule
            : { enabled: !1, blocks: [] }),
        (e[15] = o.quietHours.schedule),
        (e[16] = o.quietHours.status),
        (e[17] = t))
      : (t = e[17]);
    let n;
    e[18] === E
      ? (n = e[19])
      : ((n = () => E(`time-management`, { replace: !0 })),
        (e[18] = E),
        (e[19] = n));
    let r;
    return (
      e[20] !== t || e[21] !== n
        ? ((r = (0, $.jsx)(Me, { initialSchedule: t, onClose: n })),
          (e[20] = t),
          (e[21] = n),
          (e[22] = r))
        : (r = e[22]),
      r
    );
  }
  if (_ && x.status === `loaded`) {
    let t;
    e[23] === o.studyHoursSchedule
      ? (t = e[24])
      : ((t = o.studyHoursSchedule ?? { enabled: !1, blocks: [] }),
        (e[23] = o.studyHoursSchedule),
        (e[24] = t));
    let n = o.defaultToStudyMode === !0,
      r;
    e[25] === E
      ? (r = e[26])
      : ((r = () => E(`time-management`, { replace: !0 })),
        (e[25] = E),
        (e[26] = r));
    let i;
    return (
      e[27] !== t || e[28] !== n || e[29] !== r
        ? ((i = (0, $.jsx)(Ne, {
            initialSchedule: t,
            initialLegacyStudyMode: n,
            onClose: r,
          })),
          (e[27] = t),
          (e[28] = n),
          (e[29] = r),
          (e[30] = i))
        : (i = e[30]),
      i
    );
  }
  let te;
  e[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = (0, $.jsx)(fe, { slug: `time-management` })), (e[31] = te))
    : (te = e[31]);
  let D;
  e[32] === E
    ? (D = e[33])
    : ((D = () => E(`time-management`)), (e[32] = E), (e[33] = D));
  let O;
  e[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, $.jsx)(ne, {})), (e[34] = O))
    : (O = e[34]);
  let k;
  e[35] === D
    ? (k = e[36])
    : ((k = (0, $.jsx)(t, {
        edgeRounding: `surface`,
        label: te,
        onClick: D,
        trailing: O,
      })),
      (e[35] = D),
      (e[36] = k));
  let A = k;
  if (v) {
    let n;
    e[37] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, $.jsx)(h, {
          id: `settings.chatGpt.timeManagement.quietHours.title`,
          defaultMessage: `Quiet hours`,
          description: `Title of the settings section showing scheduled times when ChatGPT is unavailable`,
        })),
        (e[37] = n))
      : (n = e[37]);
    let r;
    e[38] === o.quietHours.managedByParent
      ? (r = e[39])
      : ((r = o.quietHours.managedByParent
          ? (0, $.jsx)(`span`, {
              className: `sr-only`,
              children: (0, $.jsx)(h, {
                id: `settings.chatGpt.timeManagement.managedByParent`,
                defaultMessage: `Managed by your parent`,
                description: `Explanation that a parent controls the teen's quiet hours schedule`,
              }),
            })
          : null),
        (e[38] = o.quietHours.managedByParent),
        (e[39] = r));
    let a;
    e[40] === r
      ? (a = e[41])
      : ((a = (0, $.jsxs)($.Fragment, { children: [n, r] })),
        (e[40] = r),
        (e[41] = a));
    let s;
    e[42] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (0, $.jsx)(h, {
          id: `settings.chatGpt.timeManagement.quietHours.description`,
          defaultMessage: `Schedule hours when ChatGPT can’t be used`,
          description: `Description of the Quiet hours settings row, which opens its schedule editor`,
        })),
        (e[42] = s))
      : (s = e[42]);
    let c;
    e[43] === E
      ? (c = e[44])
      : ((c = () => E(`quiet-hours`)), (e[43] = E), (e[44] = c));
    let l;
    e[45] !== o.quietHours.schedule ||
    e[46] !== o.quietHours.status ||
    e[47] !== T
      ? ((l = (0, $.jsx)(b, {
          children: T
            ? (0, $.jsx)(h, {
                id: `settings.chatGpt.timeManagement.unsupportedStatus`,
                defaultMessage: `Unsupported schedule`,
                description: `Quiet hours status when its saved format is unsupported; this does not mean the schedule is disabled`,
              })
            : (0, $.jsx)(h, {
                id: `settings.chatGpt.timeManagement.scheduleStatus`,
                defaultMessage: `{enabled, select, true {Scheduled} other {Not scheduled}}`,
                description: `Quiet hours status indicating whether a schedule is enabled, rather than whether it is currently active`,
                values: {
                  enabled: String(
                    o.quietHours.status === `loaded` &&
                      o.quietHours.schedule.enabled,
                  ),
                },
              }),
        })),
        (e[45] = o.quietHours.schedule),
        (e[46] = o.quietHours.status),
        (e[47] = T),
        (e[48] = l))
      : (l = e[48]);
    let u;
    e[49] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((u = (0, $.jsx)(ne, {})), (e[49] = u))
      : (u = e[49]);
    let d;
    e[50] === l
      ? (d = e[51])
      : ((d = (0, $.jsxs)($.Fragment, { children: [l, u] })),
        (e[50] = l),
        (e[51] = d));
    let f;
    e[52] !== c || e[53] !== d || e[54] !== a
      ? ((f = (0, $.jsx)(t, {
          edgeRounding: `surface`,
          label: a,
          description: s,
          onClick: c,
          trailing: d,
        })),
        (e[52] = c),
        (e[53] = d),
        (e[54] = a),
        (e[55] = f))
      : (f = e[55]);
    let p;
    e[56] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((p = (0, $.jsx)(Oe, {})), (e[56] = p))
      : (p = e[56]);
    let m;
    e[57] === x.managedByParent
      ? (m = e[58])
      : ((m =
          x.managedByParent &&
          (0, $.jsx)(`span`, {
            className: `sr-only`,
            children: (0, $.jsx)(h, {
              id: `settings.chatGpt.timeManagement.studyManagedByParent`,
              defaultMessage: `Managed by your parent`,
              description: `Explanation that a parent manages the teen's schedule`,
            }),
          })),
        (e[57] = x.managedByParent),
        (e[58] = m));
    let _;
    e[59] === m
      ? (_ = e[60])
      : ((_ = (0, $.jsxs)($.Fragment, { children: [p, m] })),
        (e[59] = m),
        (e[60] = _));
    let v;
    e[61] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((v = (0, $.jsx)(ke, {})), (e[61] = v))
      : (v = e[61]);
    let y;
    e[62] !== E || e[63] !== x.schedule || e[64] !== x.status || e[65] !== i
      ? ((y = (e) =>
          (0, $.jsxs)($.Fragment, {
            children: [
              (0, $.jsx)(`button`, {
                ...e,
                "aria-describedby": [e[`aria-describedby`], i]
                  .filter(Boolean)
                  .join(` `),
                className: `absolute inset-0 cursor-interaction focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring`,
                onClick: () => E(`study-hours`),
                type: `button`,
              }),
              (0, $.jsxs)(`span`, {
                className: `flex items-center gap-2`,
                id: i,
                children: [
                  (0, $.jsx)(b, {
                    children:
                      x.status === `unsupported`
                        ? (0, $.jsx)(h, {
                            id: `settings.chatGpt.timeManagement.studyUnsupportedStatus`,
                            defaultMessage: `Unsupported schedule`,
                            description: `Status when a saved schedule cannot be edited`,
                          })
                        : (0, $.jsx)(h, {
                            id: `settings.chatGpt.timeManagement.studyScheduleStatus`,
                            defaultMessage: `{enabled, select, true {Scheduled} other {Not scheduled}}`,
                            description: `Status indicating whether the recurring schedule is enabled`,
                            values: { enabled: String(x.schedule.enabled) },
                          }),
                  }),
                  (0, $.jsx)(ne, {}),
                ],
              }),
            ],
          })),
        (e[62] = E),
        (e[63] = x.schedule),
        (e[64] = x.status),
        (e[65] = i),
        (e[66] = y))
      : (y = e[66]);
    let S;
    e[67] !== _ || e[68] !== y
      ? ((S = (0, $.jsx)(g, {
          className: `relative focus-within:bg-primary-ghost-hover hover:bg-primary-ghost-hover`,
          label: _,
          description: v,
          control: y,
        })),
        (e[67] = _),
        (e[68] = y),
        (e[69] = S))
      : (S = e[69]);
    let C;
    (e[70] !== f || e[71] !== S
      ? ((C = (0, $.jsxs)($.Fragment, { children: [f, S] })),
        (e[70] = f),
        (e[71] = S),
        (e[72] = C))
      : (C = e[72]),
      (A = C));
  }
  if (m || _) {
    let t;
    (e[73] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(g, {
          label: (0, $.jsx)(h, {
            id: `settings.chatGpt.timeManagement.scheduleUnsupported`,
            defaultMessage: `This schedule can’t be edited here. Your existing settings have been preserved.`,
            description: `Message when a saved Quiet Hours or Study Hours schedule uses a format this editor cannot support; the stored schedule remains unchanged`,
          }),
          control: null,
        })),
        (e[73] = t))
      : (t = e[73]),
      (A = t));
  }
  let j = v ? `time-management` : `safety`,
    M;
  e[74] === j
    ? (M = e[75])
    : ((M = (0, $.jsx)(fe, { slug: j })), (e[74] = j), (e[75] = M));
  let ie = M;
  if (m) {
    let t;
    (e[76] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(h, {
          id: `settings.chatGpt.timeManagement.quietHours.title`,
          defaultMessage: `Quiet hours`,
          description: `Title of the settings section showing scheduled times when ChatGPT is unavailable`,
        })),
        (e[76] = t))
      : (t = e[76]),
      (ie = t));
  } else if (_) {
    let t;
    (e[77] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(Oe, {})), (e[77] = t))
      : (t = e[77]),
      (ie = t));
  }
  let N;
  e[78] !== m || e[79] !== _ || e[80] !== v || e[81] !== E
    ? ((N = v
        ? (0, $.jsx)(f, {
            color: `ghost`,
            size: `toolbar`,
            onClick: () =>
              E(m || _ ? `time-management` : null, { replace: !0 }),
            children: (0, $.jsx)(h, {
              id: `settings.chatGpt.timeManagement.back`,
              defaultMessage: `Back`,
              description: `Returns to the previous Safety and wellbeing settings page`,
            }),
          })
        : void 0),
      (e[78] = m),
      (e[79] = _),
      (e[80] = v),
      (e[81] = E),
      (e[82] = N))
    : (N = e[82]);
  let P;
  e[83] === A
    ? (P = e[84])
    : ((P = (0, $.jsx)(pe, {
        children: (0, $.jsx)(pe.Content, {
          children: (0, $.jsx)(S, { children: A }),
        }),
      })),
      (e[83] = A),
      (e[84] = P));
  let F;
  return (
    e[85] !== N || e[86] !== P || e[87] !== ie
      ? ((F = (0, $.jsx)(he, { title: ie, backSlot: N, children: P })),
        (e[85] = N),
        (e[86] = P),
        (e[87] = ie),
        (e[88] = F))
      : (F = e[88]),
    F
  );
}
function Be(e) {
  let t = (0, He.c)(5),
    { isError: n, isFetching: r, onRetry: i } = e,
    a = r !== void 0 && r,
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, $.jsx)(fe, { slug: `safety` })), (t[0] = o))
    : (o = t[0]);
  let s;
  return (
    t[1] !== n || t[2] !== a || t[3] !== i
      ? ((s = (0, $.jsx)(he, {
          title: o,
          children: (0, $.jsx)(S, {
            children: n
              ? (0, $.jsx)(g, {
                  label: (0, $.jsx)(`span`, {
                    role: `alert`,
                    children: (0, $.jsx)(h, {
                      id: `settings.chatGpt.timeManagement.schedule.loadError`,
                      defaultMessage: `Couldn’t load schedule settings`,
                      description: `Error shown in ChatGPT Safety and wellbeing settings when Quiet Hours and Study Hours cannot be loaded, with a nearby Retry button`,
                    }),
                  }),
                  control: (0, $.jsx)(f, {
                    color: `secondary`,
                    loading: a,
                    size: `toolbar`,
                    onClick: i,
                    type: `button`,
                    children: (0, $.jsx)(h, {
                      id: `common.retry`,
                      defaultMessage: `Retry`,
                      description: `Button to retry an operation after an error`,
                    }),
                  }),
                })
              : (0, $.jsx)(be, {
                  children: (0, $.jsx)(h, {
                    id: `settings.chatGpt.timeManagement.schedule.loading`,
                    defaultMessage: `Loading schedule settings…`,
                    description: `Status shown while ChatGPT Safety and wellbeing settings retrieve the user's saved Quiet Hours and Study Hours schedules`,
                  }),
                }),
          }),
        })),
        (t[1] = n),
        (t[2] = a),
        (t[3] = i),
        (t[4] = s))
      : (s = t[4]),
    s
  );
}
function Ve() {
  let e = (0, He.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(he, {
          children: (0, $.jsx)(h, {
            id: `settings.chatGpt.timeManagement.ineligible`,
            defaultMessage: `Time management isn’t available for this account`,
            description: `Message when a user opens time management settings for an account that is not eligible for that feature`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var He, Ue, $;
function We() {
  return (We = e(() => {
    ((He = I()),
      O(),
      (Ue = E()),
      _(),
      w(),
      te(),
      v(),
      se(),
      d(),
      V(),
      z(),
      ye(),
      o(),
      L(),
      i(),
      l(),
      ve(),
      Q(),
      A(),
      J(),
      Y(),
      ($ = D()));
  }))();
}
We();
export { Re as ChatGptSafetySettings };
//# sourceMappingURL=safety-settings-123074cf8357.js.map
