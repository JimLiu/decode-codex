const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./codex-thread-report-dialog-27fef714c46a.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./codex-thread-report-dialog-3dc7649ecb43.js",
      "./report-dialog-4e05cdbf5f1f.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  $un as n,
  B5t as r,
  Ejt as i,
  FG as a,
  GJt as o,
  GS as s,
  Hpt as c,
  IKt as l,
  KJt as u,
  KS as d,
  LE as f,
  ME as ee,
  Nin as p,
  Oin as te,
  Oot as m,
  PE as h,
  PG as g,
  QO as _,
  QT as v,
  Qun as y,
  RE as b,
  RKt as x,
  Rin as S,
  US as ne,
  Uz as C,
  XT as re,
  Y5t as ie,
  YS as ae,
  ZO as w,
  ZS as oe,
  _7t as se,
  ajt as T,
  cO as E,
  cfn as ce,
  cjt as D,
  dDt as le,
  dYt as ue,
  eC as de,
  eln as fe,
  f7t as pe,
  i7t as me,
  ikt as he,
  kjt as O,
  kot as ge,
  m7t as _e,
  mkt as k,
  n7t as ve,
  njt as ye,
  oO as be,
  pDt as xe,
  sfn as A,
  t7t as Se,
  tC as j,
  uYt as Ce,
  y7t as we,
  zpt as Te,
} from "./app-shared-122c56612a72.js";
import {
  B0t as Ee,
  FEt as De,
  Jln as Oe,
  MEt as ke,
  Mdn as M,
  Nbn as N,
  Ndn as P,
  Ubn as Ae,
  Yln as F,
  kCn as I,
  q0t as je,
} from "./app-initial-69cd8dbddec5.js";
import {
  c as Me,
  l as L,
  n as Ne,
  r as R,
} from "./schedule-draft-7ab5d6eee4c0.js";
import {
  c as Pe,
  l as z,
  n as Fe,
  r as Ie,
} from "./conversation-actions-67f03443bff8.js";
import { r as Le, t as B } from "./share-analytics-f38cc72f09fc.js";
import { a as V, i as Re } from "./automation-dialog-a1fe1c940cf2.js";
import { n as H, t as ze } from "./schedule-fields-8be5fd0232ed.js";
async function Be(e, { sharedTask: t, automation: n, draft: r, signal: i }) {
  let a = Fe(e, i),
    o = t.post.is_owner ?? t.post.permissions.can_write ?? !1;
  try {
    let i = t.automation.conversation_origin === `tpp` ? `tpp` : null,
      s = R(n, r),
      [{ prompt: c }, l] = await Promise.all([
        T.safePost(`/automations/generate_creation_prompt`, {
          requestBody: {
            title: r.name.trim(),
            prompt: r.prompt.trim(),
            schedule: s.schedule,
            timing_mode:
              s.timing_mode == null ? n.timing_mode : U[s.timing_mode],
            post_id: t.post.id,
          },
          signal: a.signal,
        }).catch((n) => {
          throw (
            !a.signal.aborted &&
              !o &&
              Le(e, `shared_task_save_submitted`, t.post.id, {
                success: !1,
                errorCode: n instanceof O ? n.errorCode : void 0,
              }),
            n
          );
        }),
        e.query.getOrFetch(i === `tpp` ? I : N),
      ]);
    a.signal.throwIfAborted();
    let u = Pe(l, i) ?? e.get(M, i),
      d = i === `tpp` ? t.automation.model_selection : null,
      f = Te(),
      ee = De(e, {
        conversationId: f,
        conversationOrigin: i,
        model: d?.model_slug ?? u.slug,
        thinkingEffort: d?.thinking_effort ?? u.thinkingEffort,
        prompt: c,
        messageMetadata: {
          message_submission_source: `shared_automation`,
          shared_automation_post_id: t.post.id,
        },
        startupSignal: a.signal,
      });
    o ||
      Le(e, `shared_task_save_submitted`, t.post.id, {
        conversationId: f,
        success: !0,
      });
    let p = await ee;
    if ((a.signal.throwIfAborted(), p == null))
      throw Error(`The shared task did not start`);
    return p.serverConversationId ?? p.conversationId;
  } finally {
    a.dispose();
  }
}
var U;
function W() {
  return (W = e(() => {
    (Ae(),
      P(),
      c(),
      ke(),
      D(),
      i(),
      Ie(),
      L(),
      B(),
      z(),
      (U = [`exact_schedule`, `flexible_schedule`, `condition_watch`]));
  }))();
}
function Ve(e) {
  let t = e.schedule.match(
      /^DTSTART(?:;TZID=([^:\r\n]+))?:(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z?)/m,
    ),
    n =
      t == null
        ? null
        : `${t[2]}-${t[3]}-${t[4]}T${t[5]}:${t[6]}:${t[7]}${t[8] || `Z`}`,
    r = e.schedule_components;
  if (r == null) {
    let i = e.schedule.match(/^RRULE:(.+)$/m)?.[1],
      a = new Map(
        i?.split(`;`).map((e) => {
          let [t, n] = e.split(`=`, 2);
          return [t, n];
        }),
      ),
      o = a.get(`FREQ`),
      s = null;
    if (o === `WEEKLY` && t != null && n != null) {
      let r =
        t[8] === `Z`
          ? new Date(n)
          : be(
              n.slice(0, 10),
              n.slice(11, 16),
              t[1] ?? e.source_timezone,
              Number(t[7]),
            );
      s = new Intl.DateTimeFormat(`en-US`, {
        weekday: `short`,
        timeZone: e.source_timezone,
      })
        .format(r)
        .slice(0, 2)
        .toUpperCase();
    }
    let c = (e) => {
        let t = a.get(e);
        if (t == null) return null;
        let n = Number.parseInt(t, 10);
        return Number.isFinite(n) ? n : null;
      },
      l = `custom`;
    if (i == null) l = `once`;
    else
      switch (o) {
        case `DAILY`:
          l = `daily`;
          break;
        case `WEEKLY`:
          l = `weekly`;
          break;
        case `MONTHLY`:
          l = `monthly`;
          break;
        case `YEARLY`:
          l = `yearly`;
          break;
        case void 0:
      }
    r = {
      frequency: l,
      start_time: n,
      by_day: a.get(`BYDAY`) ?? s,
      by_hour: c(`BYHOUR`),
      by_minute: c(`BYMINUTE`),
      by_second: c(`BYSECOND`),
      by_month: c(`BYMONTH`),
      by_month_day: c(`BYMONTHDAY`),
      by_year_day: c(`BYYEARDAY`),
    };
  }
  return {
    complexity: null,
    content_type: null,
    conversation_id: null,
    default_timezone: e.source_timezone,
    display_emoji: null,
    display_schedule: null,
    display_title: null,
    email_enabled: !1,
    id: `shared-automation-preview`,
    is_enabled: !0,
    last_run_time: null,
    next_run_times: [`2099-01-01T00:00:00Z`],
    notifications_enabled: !0,
    prompt: e.prompt,
    schedule: e.schedule,
    schedule_components: r,
    schedule_time_of_day: e.schedule_time_of_day ?? null,
    source_conversation_is_work_mode: e.conversation_origin === `tpp`,
    target_time_utc: null,
    timing_mode: e.timing_mode,
    title: e.title,
    updated_at: `1970-01-01T00:00:00Z`,
    webhook_triggers: [],
  };
}
function He() {
  return (He = e(() => {
    E();
  }))();
}
function G(e) {
  let t = (0, We.c)(40),
    { postId: n, onClose: i } = e,
    a = we(he),
    o = ve(),
    c;
  t[0] !== a || t[1] !== n
    ? ((c = [`cloud-automations`, `shared-task`, a, n]),
      (t[0] = a),
      (t[1] = n),
      (t[2] = c))
    : (c = t[2]);
  let l;
  t[3] === n
    ? (l = t[4])
    : ((l = (e) => {
        let { signal: t } = e;
        return T.safeGet(`/share/post/{post_id}/automation`, {
          parameters: { path: { post_id: n } },
          signal: t,
        });
      }),
      (t[3] = n),
      (t[4] = l));
  let u;
  t[5] !== c || t[6] !== l
    ? ((u = { queryKey: c, queryFn: l, staleTime: 0, retry: !1 }),
      (t[5] = c),
      (t[6] = l),
      (t[7] = u))
    : (u = t[7]);
  let { data: f, isPending: te, isError: m, refetch: h } = ue(u);
  if (f != null) {
    if (f.post.is_owner === !0 && f.automation.source_automation_id != null) {
      let e;
      t[8] !== f.automation.source_automation_id || t[9] !== o.search
        ? ((e = new URLSearchParams(o.search)),
          e.delete(`shared_task`),
          e.delete(`edit_modal`),
          e.set(`automationId`, f.automation.source_automation_id),
          e.set(`automationSource`, `cloud`),
          e.set(`share_dialog`, `true`),
          (t[8] = f.automation.source_automation_id),
          (t[9] = o.search),
          (t[10] = e))
        : (e = t[10]);
      let n = `?${e}`,
        i;
      t[11] !== o.hash || t[12] !== o.pathname || t[13] !== n
        ? ((i = { pathname: o.pathname, search: n, hash: o.hash }),
          (t[11] = o.hash),
          (t[12] = o.pathname),
          (t[13] = n),
          (t[14] = i))
        : (i = t[14]);
      let a;
      return (
        t[15] !== o.state || t[16] !== i
          ? ((a = (0, J.jsx)(r, { to: i, replace: !0, state: o.state })),
            (t[15] = o.state),
            (t[16] = i),
            (t[17] = a))
          : (a = t[17]),
        a
      );
    }
    let e = `${a}:${n}`,
      s;
    return (
      t[18] !== f || t[19] !== i || t[20] !== e
        ? ((s = (0, J.jsx)(K, { sharedTask: f, onClose: i }, e)),
          (t[18] = f),
          (t[19] = i),
          (t[20] = e),
          (t[21] = s))
        : (s = t[21]),
      s
    );
  }
  let g;
  t[22] === i
    ? (g = t[23])
    : ((g = (e) => {
        e || i();
      }),
      (t[22] = i),
      (t[23] = g));
  let _;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, J.jsx)(d, {
        children: (0, J.jsx)(s, {
          title: (0, J.jsx)(de, {
            children: (0, J.jsx)(p, {
              id: `automations.sharing.preview.dialog.title`,
              defaultMessage: `Shared with you`,
              description: `Title of the shared-task recipient dialog`,
            }),
          }),
        }),
      })),
      (t[24] = _))
    : (_ = t[24]);
  let v = m ? `alert` : `status`,
    y;
  t[25] === m
    ? (y = t[26])
    : ((y = m
        ? (0, J.jsx)(p, {
            id: `automations.sharing.preview.dialog.error`,
            defaultMessage: `Couldn't load this shared task`,
            description: `Error retrieving a shared task snapshot`,
          })
        : (0, J.jsx)(p, {
            id: `automations.sharing.preview.dialog.loading`,
            defaultMessage: `Loading shared task…`,
            description: `Progress while retrieving a shared task snapshot`,
          })),
      (t[25] = m),
      (t[26] = y));
  let b;
  t[27] !== v || t[28] !== y
    ? ((b = (0, J.jsx)(`p`, {
        role: v,
        className: `text-sm text-secondary`,
        children: y,
      })),
      (t[27] = v),
      (t[28] = y),
      (t[29] = b))
    : (b = t[29]);
  let x;
  t[30] !== m || t[31] !== te || t[32] !== h
    ? ((x =
        m && !te
          ? (0, J.jsx)(ee, {
              size: `recoveryAction`,
              onClick: () => {
                h();
              },
              children: (0, J.jsx)(p, {
                id: `automations.sharing.preview.dialog.retry`,
                defaultMessage: `Try again`,
                description: `Retries loading a shared task snapshot`,
              }),
            })
          : null),
      (t[30] = m),
      (t[31] = te),
      (t[32] = h),
      (t[33] = x))
    : (x = t[33]);
  let S;
  t[34] !== b || t[35] !== x
    ? ((S = (0, J.jsxs)(ne, {
        children: [
          _,
          (0, J.jsxs)(d, {
            className: `min-h-40 items-center justify-center gap-4 text-center`,
            children: [b, x],
          }),
        ],
      })),
      (t[34] = b),
      (t[35] = x),
      (t[36] = S))
    : (S = t[36]);
  let C;
  return (
    t[37] !== S || t[38] !== g
      ? ((C = (0, J.jsx)(oe, {
          open: !0,
          variant: `chatgpt`,
          size: `large`,
          onOpenChange: g,
          children: S,
        })),
        (t[37] = S),
        (t[38] = g),
        (t[39] = C))
      : (C = t[39]),
    C
  );
}
function K(e) {
  let n = (0, We.c)(112),
    { sharedTask: r, onClose: i } = e,
    c = _e(o),
    l = S(),
    u = me(),
    te = ve(),
    h = Se(te),
    g = a().authMethod === `chatgpt`,
    v = (0, q.useId)(),
    y = (0, q.useId)(),
    { data: b } = je(),
    x = b?.structure === `workspace`,
    C;
  n[0] === x ? (C = n[1]) : ((C = { enabled: x }), (n[0] = x), (n[1] = C));
  let { data: ie } = se(ye, b?.id ?? null, C),
    ae;
  n[2] === r.automation
    ? (ae = n[3])
    : ((ae = () => Ve(r.automation)), (n[2] = r.automation), (n[3] = ae));
  let [w] = (0, q.useState)(ae),
    T;
  n[4] === w ? (T = n[5]) : ((T = () => Ne(w)), (n[4] = w), (n[5] = T));
  let [E, ce] = (0, q.useState)(T),
    [D, ue] = (0, q.useState)(!1),
    [fe, pe] = (0, q.useState)(!1),
    he = (0, q.useRef)(null),
    O = r.post.is_owner ?? r.post.permissions.can_write ?? !1,
    ge;
  n[6] !== b ||
  n[7] !== ie?.features ||
  n[8] !== g ||
  n[9] !== r.automation.importable
    ? ((ge =
        r.automation.importable &&
        (!g ||
          (b != null &&
            b.plan_type !== `quorum` &&
            (b.structure !== `workspace` ||
              ie?.features?.includes(`workspace_share_links`))))),
      (n[6] = b),
      (n[7] = ie?.features),
      (n[8] = g),
      (n[9] = r.automation.importable),
      (n[10] = ge))
    : (ge = n[10]);
  let k = ge,
    be;
  n[11] !== w || n[12] !== E
    ? ((be = Me(w, E)), (n[11] = w), (n[12] = E), (n[13] = be))
    : (be = n[13]);
  let xe = be,
    A;
  n[14] !== k ||
  n[15] !== E.name ||
  n[16] !== E.prompt ||
  n[17] !== E.scheduleConfig ||
  n[18] !== E.scheduleDirty
    ? ((A =
        k &&
        E.name.trim().length > 0 &&
        E.prompt.trim().length > 0 &&
        (!E.scheduleDirty || _(E.scheduleConfig))),
      (n[14] = k),
      (n[15] = E.name),
      (n[16] = E.prompt),
      (n[17] = E.scheduleConfig),
      (n[18] = E.scheduleDirty),
      (n[19] = A))
    : (A = n[19]);
  let j = A,
    Ce,
    we;
  (n[20] !== O || n[21] !== c || n[22] !== r.post.id
    ? ((Ce = () => {
        O || Le(c, `shared_task_sheet_viewed`, r.post.id);
      }),
      (we = [O, c, r.post.id]),
      (n[20] = O),
      (n[21] = c),
      (n[22] = r.post.id),
      (n[23] = Ce),
      (n[24] = we))
    : ((Ce = n[23]), (we = n[24])),
    (0, q.useEffect)(Ce, we));
  let Te, Ee;
  (n[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Te = () => () => he.current?.abort()),
      (Ee = []),
      (n[25] = Te),
      (n[26] = Ee))
    : ((Te = n[25]), (Ee = n[26])),
    (0, q.useEffect)(Te, Ee));
  let De;
  n[27] !== w ||
  n[28] !== j ||
  n[29] !== E ||
  n[30] !== g ||
  n[31] !== O ||
  n[32] !== h ||
  n[33] !== u ||
  n[34] !== i ||
  n[35] !== c ||
  n[36] !== r
    ? ((De = () => {
        if (!j || he.current != null) return;
        if (!g) {
          u(`/auth/login?${new URLSearchParams({ next: h })}`);
          return;
        }
        O || Le(c, `shared_task_save_button_clicked`, r.post.id);
        let e = new AbortController();
        ((he.current = e),
          ue(!0),
          pe(!1),
          Be(c, { sharedTask: r, automation: w, draft: E, signal: e.signal })
            .then((t) => {
              e.signal.aborted || (i(), u(le(t)));
            })
            .catch(() => {
              e.signal.aborted || pe(!0);
            })
            .finally(() => {
              ((he.current = null), e.signal.aborted || ue(!1));
            }));
      }),
      (n[27] = w),
      (n[28] = j),
      (n[29] = E),
      (n[30] = g),
      (n[31] = O),
      (n[32] = h),
      (n[33] = u),
      (n[34] = i),
      (n[35] = c),
      (n[36] = r),
      (n[37] = De))
    : (De = n[37]);
  let ke = De,
    M;
  n[38] === i
    ? (M = n[39])
    : ((M = (e) => {
        e || i();
      }),
      (n[38] = i),
      (n[39] = M));
  let N;
  n[40] !== l || n[41] !== O || n[42] !== c || n[43] !== r.post.id
    ? ((N = O
        ? null
        : (0, J.jsx)(re, {
            cloneCustomTrigger: !0,
            tooltipContent: (0, J.jsx)(p, {
              id: `automations.sharing.preview.button.report`,
              defaultMessage: `Report`,
              description: `Opens the reporting flow for the shared task`,
            }),
            children: (0, J.jsx)(ee, {
              color: `ghost`,
              size: `toolbar`,
              uniform: !0,
              "aria-label": l.formatMessage({
                id: `automations.sharing.preview.button.report`,
                defaultMessage: `Report`,
                description: `Opens the reporting flow for the shared task`,
              }),
              onClick: () => {
                (Le(c, `shared_task_report_button_clicked`, r.post.id),
                  Ue(c, r.post.id));
              },
              children: (0, J.jsx)(f, { asset: m }),
            }),
          })),
      (n[40] = l),
      (n[41] = O),
      (n[42] = c),
      (n[43] = r.post.id),
      (n[44] = N))
    : (N = n[44]);
  let P;
  n[45] === ke
    ? (P = n[46])
    : ((P = (e) => {
        (e.preventDefault(), ke());
      }),
      (n[45] = ke),
      (n[46] = P));
  let Ae;
  n[47] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ae = (0, J.jsx)(de, {
        className: `sr-only`,
        children: (0, J.jsx)(p, {
          id: `automations.sharing.preview.dialog.title`,
          defaultMessage: `Shared with you`,
          description: `Title of the shared-task recipient dialog`,
        }),
      })),
      (n[47] = Ae))
    : (Ae = n[47]);
  let F;
  n[48] === g
    ? (F = n[49])
    : ((F = g
        ? { onChange: (e) => ce((t) => ({ ...t, name: e })) }
        : { readOnly: !0 }),
      (n[48] = g),
      (n[49] = F));
  let I;
  n[50] !== E.name || n[51] !== F || n[52] !== v
    ? ((I = (0, J.jsx)(Re, { id: v, value: E.name, ...F })),
      (n[50] = E.name),
      (n[51] = F),
      (n[52] = v),
      (n[53] = I))
    : (I = n[53]);
  let L;
  n[54] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, J.jsx)(t, {
        children: (0, J.jsx)(p, {
          id: `automations.sharing.preview.dialog.title`,
          defaultMessage: `Shared with you`,
          description: `Title of the shared-task recipient dialog`,
        }),
      })),
      (n[54] = L))
    : (L = n[54]);
  let R;
  n[55] === I
    ? (R = n[56])
    : ((R = (0, J.jsxs)(d, {
        children: [Ae, (0, J.jsx)(s, { title: I, subtitle: L })],
      })),
      (n[55] = I),
      (n[56] = R));
  let Pe;
  n[57] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Pe = (0, J.jsx)(p, {
        id: `automations.sharing.preview.instructions.section_label`,
        defaultMessage: `Instructions`,
        description: `Label for editable instructions in the shared-task recipient dialog`,
      })),
      (n[57] = Pe))
    : (Pe = n[57]);
  let z;
  n[58] === y
    ? (z = n[59])
    : ((z = (0, J.jsx)(`label`, {
        className: `sr-only`,
        htmlFor: y,
        children: Pe,
      })),
      (n[58] = y),
      (n[59] = z));
  let Fe = !g,
    Ie;
  n[60] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ie = (e) => ce((t) => ({ ...t, prompt: e.target.value }))),
      (n[60] = Ie))
    : (Ie = n[60]);
  let B;
  n[61] !== E.prompt || n[62] !== y || n[63] !== Fe
    ? ((B = (0, J.jsx)(Oe, {
        id: y,
        name: `instructions`,
        variant: `outlined`,
        value: E.prompt,
        readOnly: Fe,
        onChange: Ie,
      })),
      (n[61] = E.prompt),
      (n[62] = y),
      (n[63] = Fe),
      (n[64] = B))
    : (B = n[64]);
  let V;
  n[65] !== z || n[66] !== B
    ? ((V = (0, J.jsxs)(`div`, { children: [z, B] })),
      (n[65] = z),
      (n[66] = B),
      (n[67] = V))
    : (V = n[67]);
  let H;
  n[68] !== w || n[69] !== E || n[70] !== g
    ? ((H = g
        ? (0, J.jsx)(ze, {
            automation: w,
            draft: E,
            onChange: ce,
            sharedPreview: !0,
          })
        : null),
      (n[68] = w),
      (n[69] = E),
      (n[70] = g),
      (n[71] = H))
    : (H = n[71]);
  let U;
  n[72] !== D || n[73] !== V || n[74] !== H
    ? ((U = (0, J.jsx)(d, {
        spacing: `large`,
        children: (0, J.jsxs)(`fieldset`, {
          disabled: D,
          className: `flex min-w-0 flex-col gap-6`,
          children: [V, H],
        }),
      })),
      (n[72] = D),
      (n[73] = V),
      (n[74] = H),
      (n[75] = U))
    : (U = n[75]);
  let W;
  n[76] !== w || n[77] !== xe || n[78] !== g || n[79] !== D
    ? ((W =
        g && xe
          ? (0, J.jsx)(ee, {
              color: `secondary`,
              disabled: D,
              onClick: () => ce(Ne(w)),
              children: (0, J.jsx)(p, {
                id: `automations.sharing.preview.dialog.reset_changes`,
                defaultMessage: `Undo changes`,
                description: `Restores the title, instructions and schedule from the shared task snapshot`,
              }),
            })
          : null),
      (n[76] = w),
      (n[77] = xe),
      (n[78] = g),
      (n[79] = D),
      (n[80] = W))
    : (W = n[80]);
  let He = !j || D,
    G;
  n[81] !== g || n[82] !== r.automation.importable
    ? ((G =
        !g && r.automation.importable
          ? (0, J.jsx)(p, {
              id: `automations.sharing.preview.button.login_to_schedule`,
              defaultMessage: `Log in to schedule`,
              description: `Button in a public shared-task preview for signed-out recipients. Opens login and returns to the preview so they can schedule their own copy of the task.`,
            })
          : (0, J.jsx)(p, {
              id: `automations.sharing.preview.button.schedule_task`,
              defaultMessage: `Schedule task`,
              description: `Starts a conversation to create a scheduled task from the shared snapshot`,
            })),
      (n[81] = g),
      (n[82] = r.automation.importable),
      (n[83] = G))
    : (G = n[83]);
  let K;
  n[84] !== D || n[85] !== He || n[86] !== G
    ? ((K = (0, J.jsx)(ee, {
        className: `w-full`,
        color: `primary`,
        size: `panelAction`,
        type: `submit`,
        loading: D,
        disabled: He,
        children: G,
      })),
      (n[84] = D),
      (n[85] = He),
      (n[86] = G),
      (n[87] = K))
    : (K = n[87]);
  let Y;
  n[88] !== g || n[89] !== r.automation.importable
    ? ((Y =
        g && !r.automation.importable
          ? (0, J.jsx)(`p`, {
              className: `text-center text-xs text-secondary`,
              children: (0, J.jsx)(p, {
                id: `automations.sharing.preview.schedule.unsupported_task_help_text`,
                defaultMessage: `This task can be viewed, but it can't be scheduled`,
                description: `Explanation when a shared task is not supported for copying`,
              }),
            })
          : null),
      (n[88] = g),
      (n[89] = r.automation.importable),
      (n[90] = Y))
    : (Y = n[90]);
  let X;
  n[91] !== k || n[92] !== g || n[93] !== r.automation.importable
    ? ((X =
        g && r.automation.importable && !k
          ? (0, J.jsx)(`p`, {
              className: `text-center text-xs text-secondary`,
              children: (0, J.jsx)(p, {
                id: `automations.sharing.preview.schedule.workspace_sharing_disabled_help_text`,
                defaultMessage: `Shared task scheduling is disabled for this workspace`,
                description: `Explanation when the recipient's workspace disables shared task scheduling`,
              }),
            })
          : null),
      (n[91] = k),
      (n[92] = g),
      (n[93] = r.automation.importable),
      (n[94] = X))
    : (X = n[94]);
  let Z;
  n[95] === fe
    ? (Z = n[96])
    : ((Z = fe
        ? (0, J.jsx)(`p`, {
            role: `alert`,
            className: `text-center text-sm text-danger`,
            children: (0, J.jsx)(p, {
              id: `automations.sharing.preview.schedule.creation_failure`,
              defaultMessage: `Unable to create scheduled task`,
              description: `Error starting the shared task creation conversation; the user can retry`,
            }),
          })
        : null),
      (n[95] = fe),
      (n[96] = Z));
  let Q;
  n[97] !== W || n[98] !== K || n[99] !== Y || n[100] !== X || n[101] !== Z
    ? ((Q = (0, J.jsxs)(d, { spacing: `large`, children: [W, K, Y, X, Z] })),
      (n[97] = W),
      (n[98] = K),
      (n[99] = Y),
      (n[100] = X),
      (n[101] = Z),
      (n[102] = Q))
    : (Q = n[102]);
  let $;
  n[103] !== P || n[104] !== R || n[105] !== U || n[106] !== Q
    ? (($ = (0, J.jsxs)(ne, {
        as: `form`,
        size: `viewport`,
        onSubmit: P,
        children: [R, U, Q],
      })),
      (n[103] = P),
      (n[104] = R),
      (n[105] = U),
      (n[106] = Q),
      (n[107] = $))
    : ($ = n[107]);
  let Ge;
  return (
    n[108] !== M || n[109] !== N || n[110] !== $
      ? ((Ge = (0, J.jsx)(oe, {
          open: !0,
          variant: `chatgpt`,
          size: `large`,
          onOpenChange: M,
          headerActions: N,
          children: $,
        })),
        (n[108] = M),
        (n[109] = N),
        (n[110] = $),
        (n[111] = Ge))
      : (Ge = n[111]),
    Ge
  );
}
async function Ue(e, t) {
  let { CodexThreadReportDialog: n } = await y(
    async () => {
      let { CodexThreadReportDialog: e } = await import(
        `./codex-thread-report-dialog-27fef714c46a.js`
      );
      return { CodexThreadReportDialog: e };
    },
    __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
    import.meta.url,
  );
  x(e, n, {
    threadId: t,
    reportEntityType: `post`,
    productArea: `chatgpt_post`,
    title: (0, J.jsx)(p, {
      id: `automations.sharing.preview.report.title`,
      defaultMessage: `Report Post`,
      description: `Title of the reporting dialog opened from a shared task`,
    }),
  });
}
var We, q, J;
function Y() {
  return (Y = e(() => {
    ((We = A()),
      ge(),
      Ce(),
      pe(),
      (q = ce()),
      te(),
      ie(),
      k(),
      g(),
      C(),
      xe(),
      Ee(),
      h(),
      j(),
      ae(),
      b(),
      l(),
      F(),
      v(),
      u(),
      V(),
      D(),
      w(),
      L(),
      H(),
      B(),
      W(),
      He(),
      (J = fe()),
      n());
  }))();
}
export { Y as n, G as t };
//# sourceMappingURL=shared-task-dialog-6232d9d82cec.js.map
