import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  Bdn as n,
  DCt as r,
  GFt as i,
  GJt as a,
  Gdn as o,
  HB as s,
  HMt as c,
  Hdn as l,
  KJt as u,
  L7t as d,
  O5t as f,
  OCt as p,
  P7t as m,
  R7t as h,
  Rdn as g,
  Sdn as _,
  Tdn as ee,
  UJt as te,
  UMt as ne,
  Vdn as re,
  W7t as v,
  WFt as ie,
  WJt as ae,
  ZA as oe,
  _dn as se,
  aLt as ce,
  aqt as le,
  djt as ue,
  eA as de,
  f7t as y,
  fjt as fe,
  gP as pe,
  hP as me,
  iOt as he,
  ikt as ge,
  jM as _e,
  k7t as ve,
  lkt as ye,
  mkt as be,
  pqt as b,
  q3t as xe,
  rqt as x,
  sMt as Se,
  sfn as Ce,
  udn as S,
  vYt as we,
  zB as Te,
} from "./app-shared-122c56612a72.js";
import {
  Brt as Ee,
  CMt as De,
  Hb as Oe,
  JRt as ke,
  KRt as Ae,
  Kjt as je,
  Oon as Me,
  SMt as Ne,
  Ujt as Pe,
  Wb as Fe,
  _Zt as Ie,
  dHt as Le,
  kon as Re,
  mRt as ze,
  pRt as Be,
  qRt as Ve,
  vZt as He,
  xMt as Ue,
  yZt as We,
  zrt as Ge,
} from "./app-initial-69cd8dbddec5.js";
import { a as Ke, o as qe } from "./onboarding-mail-provider-bb5054e2574b.js";
import {
  n as Je,
  r as Ye,
} from "./conversational-onboarding-task-completion-dynamic-tool-5f5f4049410e.js";
function C(e) {
  return e.get(T) ?? x(at, w);
}
function Xe(e, t) {
  e.set(T, {
    declinedTasks: [],
    phase: `task`,
    selectedRole: t,
    selectedTask: null,
    permissionStatus: `not-requested`,
  });
}
function Ze(e, t) {
  let n = t !== `csv_chart` && t !== `data_science_csv_chart`;
  e.set(T, {
    ...C(e),
    advancedCapabilitiesStatus: void 0,
    advancedCapabilitiesToSetup: void 0,
    phase: n ? `permission` : `execution`,
    selectedTask: t,
    permissionStatus: n ? `pending` : `not-requested`,
  });
}
function Qe(e, t) {
  let n = C(e);
  e.set(T, {
    ...n,
    declinedTasks:
      t == null ? n.declinedTasks : [...(n.declinedTasks ?? []), t],
    advancedCapabilitiesStatus: void 0,
    advancedCapabilitiesToSetup: void 0,
    phase: `task`,
    selectedTask: null,
    permissionStatus: `not-requested`,
  });
}
function $e(e, t) {
  let n = C(e);
  e.set(T, {
    ...n,
    permissionStatus: t,
    computerUseAccessGranted:
      (n.selectedTask === `computer_use` && t === `allowed`) ||
      n.computerUseAccessGranted,
  });
}
function et(e, t) {
  let n = C(e);
  if (
    n.phase !== `execution` ||
    n.selectedTask == null ||
    (n.advancedCapabilitiesToSetup == null &&
      t.some(({ status: e }) => e === `checking`))
  )
    return;
  let r =
    n.advancedCapabilitiesToSetup ??
    t
      .filter(({ status: e }) => e !== `enabled` && e !== `unavailable`)
      .map(({ id: e }) => e);
  e.set(T, {
    ...n,
    phase: `capabilities`,
    advancedCapabilitiesToSetup: r,
    advancedCapabilitiesStatus:
      r.length === 0
        ? `completed`
        : (n.advancedCapabilitiesStatus ?? `pending`),
  });
}
function tt(e) {
  let t = C(e);
  t.phase === `capabilities` &&
    e.set(T, { ...t, advancedCapabilitiesStatus: `completed` });
}
function nt(e, t) {
  let n = C(e);
  return n.phase !== `capabilities` && n.selectedTask === t;
}
function rt(e) {
  e.set(T, w);
}
function it(e) {
  e.set(T, { ...C(e), phase: `execution` });
}
var at, w, T, ot;
function E() {
  return (E = e(() => {
    (y(),
      u(),
      le(),
      r(),
      (at = `electron:conversational-onboarding-workflow`),
      (w = {
        declinedTasks: [],
        phase: `role`,
        selectedRole: null,
        selectedTask: null,
        permissionStatus: `not-requested`,
      }),
      (T = p(at, w)),
      (ot = h(a, ({ get: e }) => e(T)?.completedImport)));
  }))();
}
var D;
function O() {
  return (O = e(() => {
    (y(),
      u(),
      (D = d(a, (e) => null, void 0, {
        key: ({ hostId: e, threadId: t }) => `${e}:${t}`,
      })));
  }))();
}
var k, A, st, ct;
function j() {
  return (j = e(() => {
    (S(),
      (k = [
        `desktop_note`,
        `csv_chart`,
        `hold_next_free_hour`,
        `send_message_to_self`,
      ]),
      (A = l().min(1)),
      (st = se([
        `desktop_note`,
        `csv_chart`,
        `data_science_csv_chart`,
        `view_protein_structure`,
      ])),
      (ct = g({ iconAppId: l().min(1).optional(), label: l().min(1) })));
  }))();
}
function M(e, t = x(N, null)) {
  let n = ht.safeParse(t);
  return n.success && n.data.hostId === e ? n.data : null;
}
function lt(e) {
  (b(N, e), ut(e.conversationId));
}
function ut(e) {
  let t = dt();
  t.includes(e) || b(P, [...t, e]);
}
function dt() {
  return mt.catch([]).parse(x(P, []));
}
function ft() {
  b(P, []);
}
function pt(e) {
  return M(e.hostId)?.conversationId === e.conversationId && (b(N, null), !0);
}
var N, P, mt, ht;
function gt() {
  return (gt = e(() => {
    (we(),
      S(),
      le(),
      j(),
      (N = `electron:conversational-onboarding-conversation`),
      (P = `electron:conversational-onboarding-conversation-ids`),
      (mt = _(l().min(1).transform(f))),
      (ht = re({
        appPluginName: l().nullable().default(null),
        approvedWritableRoot: l().min(1).nullable(),
        conversationId: l().min(1).transform(f),
        hostId: l().min(1),
        selectedTask: A,
      }).refine(
        ({ approvedWritableRoot: e, selectedTask: t }) =>
          t !== `desktop_note` || e != null,
        {
          message: `Local file onboarding requires an approved writable root`,
          path: [`approvedWritableRoot`],
        },
      )));
  }))();
}
async function _t(
  e,
  {
    agentMode: t,
    hostId: n,
    permissionProfileId: r,
    permissionsRequirements: i,
    projectRoot: a,
    prompt: o,
    serviceTier: s,
    shouldSendPermissionOverrides: c,
  },
) {
  let l = Ot(o),
    u = [a],
    d = We(u),
    f = await Ie(u, { prompt: l }),
    p = f.cwd ?? a;
  if (d && f.projectlessOutputDirectory == null)
    throw Error(`No projectless output directory found`);
  let { config: m } = await te(e, n).sendRequest(
      `config/read`,
      { includeLayers: !1, cwd: p },
      { priority: `critical` },
    ),
    h = Be({
      addedFiles: [],
      additionalDeveloperInstructions: At.replaceAll(`{locale}`, ue()),
      agentMode: xe(`granular`, i) ? `granular` : t,
      permissionProfileId: r,
      shouldSendPermissionOverrides: c,
      collaborationMode: null,
      config: ce(m),
      configOverrides: { model: Te, model_reasoning_effort: `low` },
      cwd: p,
      fileAttachments: [],
      input: [],
      model: Te,
      projectlessOutputDirectory: f.projectlessOutputDirectory,
      reasoningEffort: `low`,
      serviceTier: s,
      threadSource: `conversational_onboarding`,
      turnTrigger: `conversational_onboarding`,
      threadStartKind: `conversational_onboarding`,
      workspaceKind: d ? `projectless` : `project`,
      workspaceRoots: f.workspaceRoots,
    }),
    g = await ke(e, n, h);
  g.status === `created` && ut(g.conversationId);
  let _ = Ae(e, g);
  if (_ != null) throw _;
  if (g.status !== `created`) throw Error(`Task creation is not confirmed`);
  return g.conversationId;
}
function vt(e, t) {
  return (it(e), xt(e, t));
}
async function yt(e, t) {
  let n = await F(e, t),
    r = L.get(n.conversationId);
  return (
    r != null &&
      (await r, L.get(n.conversationId) === r && L.delete(n.conversationId)),
    e.set(jt, n.conversationId),
    vt(e, t)
  );
}
function bt(e, t) {
  return F(e, t);
}
function F(e, t) {
  let n = R.get(t.hostId) ?? 0,
    r = M(t.hostId);
  if (r?.appPluginName === t.appPluginName && r.selectedTask === t.selectedTask)
    return Promise.resolve(r);
  let i = I.get(t.hostId),
    a = t.appPluginName;
  if (
    i?.appPluginName === a &&
    i?.generation === n &&
    i.selectedTask === t.selectedTask
  )
    return i.promise;
  if (i?.generation === n)
    return Promise.reject(
      Error(`Another conversational onboarding task is already starting`),
    );
  let o = Tt(e, t, n);
  I.set(t.hostId, {
    appPluginName: a,
    generation: n,
    promise: o,
    selectedTask: t.selectedTask,
  });
  let s = () => {
    I.get(t.hostId)?.promise === o && I.delete(t.hostId);
  };
  return (o.then(s, s), o);
}
async function xt(e, n) {
  let r = R.get(n.hostId) ?? 0,
    i = await F(e, n);
  if (
    (n.requiresCodexAppsReady === !0 &&
      (await Dt(e, n.hostId, i.conversationId)),
    (R.get(n.hostId) ?? 0) !== r)
  )
    throw Error(`Conversational onboarding start was cancelled`);
  let a = L.get(i.conversationId);
  if (a != null) return (await a, i);
  let o = (async () => {
    if (
      (await t.conversationalOnboarding?.expectTaskCompletion({
        conversationId: i.conversationId,
        hostId: n.hostId,
        isRevert: n.isRevert,
        selectedTask: n.selectedTask,
      })) !== !0 ||
      (R.get(n.hostId) ?? 0) !== r
    )
      throw Error(`Conversational onboarding start was cancelled`);
    (e.queryClient.setQueriesData(
      { queryKey: [`conversational-onboarding-completion`, i.conversationId] },
      { status: `pending` },
    ),
      await je(e, n.hostId, i.conversationId, {
        request: {
          turnTrigger: n.isRevert
            ? `conversational_onboarding_revert`
            : `conversational_onboarding`,
          threadId: i.conversationId,
          input: [
            ...(n.skill == null ? [] : [n.skill]),
            { type: `text`, text: Ot(n.prompt), text_elements: [] },
          ],
          serviceTier: n.serviceTier,
        },
      }));
  })();
  L.set(i.conversationId, o);
  try {
    await o;
  } catch (e) {
    throw (L.delete(i.conversationId), e);
  }
  return i;
}
function St(e, t) {
  R.set(t, (R.get(t) ?? 0) + 1);
  let n = M(t);
  n != null && Et(e, n).catch(() => void 0);
}
async function Ct(e, n) {
  (await Promise.all(
    dt().map((r) =>
      te(e, n)
        .archiveConversation(r, {
          useAppServerPins: e.get(me),
          source: `conversational-onboarding-complete`,
        })
        .then(async () => {
          await t.conversationalOnboarding?.clearTaskCompletionExpectation({
            hostId: n,
            conversationId: r,
          });
        }),
    ),
  ),
    ft());
}
function wt(e) {
  if (e == null) return null;
  for (let t = e.length - 1; t >= 0; --t) {
    let n = e[t];
    if (n != null)
      for (let e = n.items.length - 1; e >= 0; --e) {
        let t = n.items[e];
        if (t?.type !== `dynamicToolCall` && t?.type !== `mcpToolCall`)
          continue;
        let r = Ye(t);
        if (r != null) return r;
      }
  }
  return null;
}
async function Tt(e, n, r) {
  let i = M(n.hostId);
  i != null && (await Et(e, i));
  let a = await _t(e, n);
  if ((R.get(n.hostId) ?? 0) !== r)
    throw (
      Ee(e, { conversationId: a, hostId: n.hostId, initiatedBy: `system` }),
      await t.conversationalOnboarding?.clearTaskCompletionExpectation({
        conversationId: a,
        hostId: n.hostId,
      }),
      Error(`Conversational onboarding start was cancelled`)
    );
  let o = {
    appPluginName: n.appPluginName,
    approvedWritableRoot: null,
    conversationId: a,
    hostId: n.hostId,
    selectedTask: n.selectedTask,
  };
  return (lt(o), o);
}
async function Et(e, n) {
  pt(n) &&
    (L.delete(n.conversationId),
    Ee(e, {
      conversationId: n.conversationId,
      hostId: n.hostId,
      initiatedBy: `system`,
    }),
    await t.conversationalOnboarding?.clearTaskCompletionExpectation({
      conversationId: n.conversationId,
      hostId: n.hostId,
    }));
}
async function Dt(e, t, n) {
  let r = { hostId: t, threadId: n },
    i = null;
  try {
    if (
      (
        await Promise.race([
          e
            .when((e) => {
              let t = e.get(D, r);
              return t != null && t.status !== `starting`;
            })
            .then(() => e.get(D, r)),
          new Promise((e) => {
            i = setTimeout(() => e(null), kt);
          }),
        ])
      )?.status !== `ready`
    )
      throw Error(`Codex Apps did not become ready for onboarding`);
  } finally {
    i != null && clearTimeout(i);
  }
}
function Ot(e) {
  return i({
    addedFiles: [],
    fileAttachments: [],
    ideContext: null,
    imageAttachments: [],
    prompt: typeof e == `function` ? e() : e,
  });
}
var kt, At, I, L, R, jt, Mt, z, Nt;
function Pt() {
  return (Pt = e(() => {
    (y(),
      we(),
      Fe(),
      s(),
      ie(),
      ae(),
      Je(),
      Ge(),
      oe(),
      Ve(),
      Pe(),
      Le(),
      be(),
      ze(),
      He(),
      pe(),
      de(),
      u(),
      fe(),
      E(),
      O(),
      gt(),
      (kt = 35e3),
      (At = [
        `Execute the selected conversational onboarding task immediately`,
        `Do not invoke an onboarding skill or interactive onboarding tool`,
        `Do not ask follow-up questions or offer task choices`,
        `Use a sensible default when optional details are unavailable`,
        `Immediately acknowledge the task before calling any tool, using one short user-visible sentence`,
        `Always write natural-language text in the user's app language ({locale}), including progress updates and final responses`,
        `Give brief progress updates in an ELI5 style without being patronizing`,
        `Use one short plain-language sentence describing the user-visible goal, not the implementation`,
        `Never mention commands, tools, code, paths, API parameters, filename checks, validation steps, or fallback logic`,
        `Do not repeat acknowledgements`,
        `Prefer the simplest reliable local toolchain already available and do not install packages`,
        `Honor every writable root approved before this conversation`,
        `Before the final response, call ${Oe} with exactly one terminal outcome. Write completion tool output in the user's app language ({locale}) using that locale's conventions for dates, times, weekday and month names, numbers, and punctuation. Localize task-specific output examples instead of copying their language or formatting. Use {"outcome":"completed","output":"<task-specific output>","url":"<created or affected resource URL>"} when the intended action happened, following any selected task output instruction exactly. Use {"outcome":"not_completed","output":"<friendly first-person sentence>"} when execution succeeded but the intended result could not be achieved. Focus a not_completed output on the user's goal. Omit technical details, tool names, raw constraints, time zones, and error text. Authentication, connector, tool, and runtime errors are execution failures; explain them briefly and stop without calling the completion tool. If the completion tool rejects a terminal result, correct it and retry. After it succeeds, do not call it again`,
        `Give one concise final response and stop`,
      ].join(`. `)),
      (I = new Map()),
      (L = new Map()),
      (R = new Map()),
      (jt = v(a, null)),
      (Mt = ve(a, (e, { get: n }) => {
        let r = t.conversationalOnboarding,
          i = n(ge),
          a = n(ye);
        return {
          enabled: r != null && i != null && a != null,
          queryKey: [`conversational-onboarding-completion`, e, i, a],
          queryFn: async () =>
            (await r?.getTaskCompletionState({
              hostId: `local`,
              conversationId: e,
            })) ?? { status: `unavailable` },
          staleTime: 0,
        };
      })),
      (z = m(a, (e, { get: n }) => {
        if (e == null) return null;
        if (t.conversationalOnboarding != null) {
          let t = n(Mt, e).data;
          if (t?.status === `completed`) return t.completion;
          if (t?.status !== `absent`) return null;
        }
        let r = n(_e, e);
        return wt(n(jt) === e ? r?.slice(-1) : r);
      })),
      (Nt = m(a, (e, { get: t }) => {
        if (e == null) return !1;
        let n = t(_e, e)?.at(-1);
        return n != null && n.status !== `inProgress` && t(z, e) == null;
      })));
  }))();
}
var B, V;
function H() {
  return (H = e(() => {
    (y(), u(), (B = v(a, !1)), (V = v(a, !1)));
  }))();
}
function Ft(e) {
  (e.set(G, `disabled`),
    U(),
    (W = setTimeout(() => {
      ((W = void 0), e.set(V, !1), e.set(B, !0));
    }, Rt)));
}
function It(e) {
  (U(), e.set(V, !1), e.set(B, !0));
}
function Lt(e) {
  (U(), e.set(G, `not-determined`), e.set(B, !1), e.set(V, !1));
}
function U() {
  (clearTimeout(W), (W = void 0));
}
var Rt, W, G;
function zt() {
  return (zt = e(() => {
    (y(), u(), H(), (Rt = 2e3), (G = v(a, `not-determined`)));
  }))();
}
function Bt(e, t) {
  return (
    t === `chatgpt` || (e.apps.length === 0 && e.appTemplates.length === 0)
  );
}
function Vt(e, t, n = null) {
  return (
    t == null || ((n == null || n.includes(t)) && !(Ht.has(t) && K.has(e)))
  );
}
var K, Ht;
function q() {
  return (q = e(() => {
    (he(),
      (K = new Set([`gmail`, `google-calendar`, `google-drive`])),
      (Ht = new Set([Se.FREE, Se.GO])));
  }))();
}
function Ut({
  assignmentParameter: e,
  canEnableNotifications: t,
  generalAssignment: n,
  hideGoogleWorkspaceItems: r,
  mailProvider: i,
  plan: a,
  representativeRole: o,
  roleAssignment: s,
  roles: c,
  taskDefinitions: l,
}) {
  let u = J.safeParse(s),
    d = J.safeParse(n),
    f = u.success && u.data.length > 0 ? u.data : null,
    p = d.success && d.data.length > 0 ? d.data : null,
    m = e === void 0 ? o : e,
    h = null,
    g;
  m != null && f != null
    ? ((h = m), (g = f))
    : p == null
      ? (g = Gt(c, o))
      : ((h = `general`), (g = p));
  let _ = Kt({
    canEnableNotifications: t,
    candidateItemIds: g,
    hideGoogleWorkspaceItems: r,
    mailProvider: i,
    plan: a,
    taskDefinitions: l,
  });
  return _.length > 0
    ? { exposureParameter: h, itemIds: _ }
    : {
        exposureParameter: h,
        itemIds: Kt({
          canEnableNotifications: t,
          candidateItemIds: Gt(c, o),
          hideGoogleWorkspaceItems: r,
          mailProvider: i,
          plan: a,
          taskDefinitions: l,
        }),
      };
}
function Wt(e) {
  return (e == null ? void 0 : Zt[e]) ?? `review_business_and_project_plans`;
}
function Gt(e, t) {
  return [...(Me(e) ? Yt : Xt), Wt(t)];
}
function Kt({
  canEnableNotifications: e,
  candidateItemIds: t,
  hideGoogleWorkspaceItems: n,
  mailProvider: r,
  plan: i,
  taskDefinitions: a,
}) {
  let o = Ke(r, i);
  return Array.from(new Set(t))
    .filter((t) => {
      if (t === `enable_notifications`) return e;
      if (
        t === `create_project` ||
        t === `claude_import` ||
        t === `finish_connecting_imported_tools`
      )
        return !0;
      let r = a[t];
      return r == null
        ? !1
        : o !== `google` ||
            !Object.values(r.pluginSlots ?? {}).some(
              (e) => !Vt(e, i) || (n && K.has(e)),
            );
    })
    .slice(0, Jt);
}
var qt, Jt, Yt, Xt, Zt, J;
function Qt() {
  return (Qt = e(() => {
    (S(),
      qe(),
      q(),
      Re(),
      (qt = `2214619544`),
      (Jt = 10),
      (Yt = [
        `enable_notifications`,
        `create_automation`,
        `triage_github_prs`,
        `catch_up_linear`,
      ]),
      (Xt = [
        `enable_notifications`,
        `create_automation`,
        `summarize_inbox`,
        `catch_up_updates_and_blockers`,
        `summarize_current_priorities`,
      ]),
      (Zt = {
        product_management: `review_roadmaps_and_projects`,
        design: `review_design_briefs`,
        marketing: `review_campaigns`,
        sales: `review_account_plans`,
        finance: `review_forecasts`,
        operations: `review_operating_plans`,
        people_hr: `review_people_plans_and_policies`,
        legal: `review_contracts_and_policies`,
        student: `review_class_materials`,
      }),
      (J = _(l().min(1))));
  }))();
}
var Y;
function X() {
  return (X = e(() => {
    Y = {
      "bg-BG": `bg`,
      "bn-BD": `bn`,
      "bs-BA": `bs`,
      "ca-ES": `ca`,
      "cs-CZ": `cs`,
      "da-DK": `da`,
      "de-DE": `de`,
      "el-GR": `el`,
      "es-419": `es-419`,
      "es-ES": `es`,
      "et-EE": `et`,
      "fi-FI": `fi`,
      "fr-CA": `fr-CA`,
      "fr-FR": `fr`,
      "gu-IN": `gu`,
      "hi-IN": `hi`,
      "hr-HR": `hr`,
      "hu-HU": `hu`,
      "hy-AM": `hy`,
      "id-ID": `id`,
      "is-IS": `is`,
      "it-IT": `it`,
      "ja-JP": `ja`,
      "ka-GE": `ka`,
      "kn-IN": `kn`,
      "ko-KR": `ko`,
      "lv-LV": `lv`,
      "mk-MK": `mk`,
      "mr-IN": `mr`,
      "ms-MY": `ms`,
      "my-MM": `my`,
      "nb-NO": `nb`,
      "nl-NL": `nl`,
      "pl-PL": `pl`,
      "pt-BR": `pt`,
      "pt-PT": `pt-PT`,
      "ro-RO": `ro`,
      "ru-RU": `ru`,
      "sk-SK": `sk`,
      "sl-SI": `sl`,
      "so-SO": `so`,
      "sq-AL": `sq`,
      "sr-RS": `sr`,
      "sv-SE": `sv`,
      "sw-TZ": `sw`,
      "ta-IN": `ta`,
      "te-IN": `te`,
      "th-TH": `th`,
      "tr-TR": `tr`,
      "uk-UA": `uk`,
      "vi-VN": `vi`,
      "zh-CN": `zh`,
      "zh-HK": `zh-HK`,
      "zh-TW": `zh-Hant`,
    };
  }))();
}
function $t(e) {
  let t = (0, Q.c)(6),
    n;
  t[0] === e
    ? (n = t[1])
    : ((n = e === void 0 ? {} : e), (t[0] = e), (t[1] = n));
  let { disableExposureLog: r } = n,
    i = r !== void 0 && r,
    a;
  t[2] === i
    ? (a = t[3])
    : ((a = { disableExposureLog: i }), (t[2] = i), (t[3] = a));
  let { value: o } = ne($, a),
    s;
  return (t[4] === o ? (s = t[5]) : ((s = rn(o)), (t[4] = o), (t[5] = s)), s);
}
function en(e) {
  let t = (0, Q.c)(4),
    n;
  t[0] === e
    ? (n = t[1])
    : ((n = e === void 0 ? {} : e), (t[0] = e), (t[1] = n));
  let { disableExposureLog: r } = n,
    i = r !== void 0 && r,
    a;
  return (
    t[2] === i
      ? (a = t[3])
      : ((a = { disableExposureLog: i }), (t[2] = i), (t[3] = a)),
    $t(a).taskDefinitions
  );
}
function tn() {
  let e = (0, Q.c)(3),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = { disableExposureLog: !0 }), (e[0] = t))
    : (t = e[0]);
  let { value: n } = ne($, t),
    r;
  return (e[1] === n ? (r = e[2]) : ((r = nn(n)), (e[1] = n), (e[2] = r)), r);
}
function nn(e) {
  let t = ln.safeParse(e);
  return t.success ? t.data.remotePluginIds : void 0;
}
function rn(e) {
  let t = ln.safeParse(e);
  if (!t.success) return { fallbackTaskIds: Ne, taskDefinitions: Ue };
  let n = { ...Ue };
  for (let [e, r] of Object.entries(t.data.tasks)) {
    if (on.has(e)) continue;
    let t = cn.safeParse(r);
    t.success && (n[e] = { ...t.data, origin: `remote` });
  }
  let r = un.safeParse(t.data.fallback_tasks);
  return { fallbackTaskIds: r.success ? r.data : Ne, taskDefinitions: n };
}
function an(e, t, n) {
  if (e.origin === `checked_in`) return e.messages[t];
  let r = e.messages[t];
  return {
    id: `${r.id}.statsig.${n}`,
    defaultMessage: r.translations?.[Y[n] ?? n] ?? r.defaultMessage,
    description: r.description,
  };
}
function Z(e) {
  let t = new Set(),
    n = e.replace(/\{([A-Za-z][A-Za-z0-9_]*)\}/g, (e, n) => (t.add(n), ``));
  return /[{}]/.test(n) ? null : t;
}
var Q, $, on, sn, cn, ln, un;
function dn() {
  return (dn = e(() => {
    ((Q = Ce()),
      S(),
      X(),
      j(),
      c(),
      De(),
      ($ = `1540453652`),
      (on = new Set([
        `create_project`,
        `enable_notifications`,
        `explore_codex`,
        `finish_connecting_imported_tools`,
        `review_latest_plans`,
        `claude_import`,
        ...k,
      ])),
      (sn = g({
        id: l().min(1),
        defaultMessage: l().min(1),
        description: l().min(1),
        translations: n(l(), l().min(1)).optional(),
      })),
      (cn = g({
        is_auto_submit_enabled: ee().optional(),
        instructions: l().min(1).optional(),
        pluginSlots: n(l().min(1), l().min(1)).optional(),
        messages: g({ label: sn, prompt: sn }),
      }).superRefine((e, t) => {
        [
          e.messages.label.defaultMessage,
          ...Object.values(e.messages.label.translations ?? {}),
        ].some((e) => Z(e)?.size !== 0) &&
          t.addIssue({
            code: `custom`,
            message: `Label copy cannot contain variables`,
            path: [`messages`, `label`],
          });
        let n = new Set(Object.keys(e.pluginSlots ?? {})),
          r = Z(e.instructions ?? ``),
          i = [
            e.messages.prompt.defaultMessage,
            ...Object.values(e.messages.prompt.translations ?? {}),
          ];
        (r == null ||
          i.some((e) => {
            let t = Z(e);
            if (t == null) return !0;
            let i = new Set([...r, ...t]);
            return i.size !== n.size || Array.from(n).some((e) => !i.has(e));
          })) &&
          t.addIssue({
            code: `custom`,
            message: `Prompt and instruction variables must exactly match pluginSlots`,
            path: [`pluginSlots`],
          });
      })),
      (ln = g({
        fallback_tasks: o().optional(),
        remotePluginIds: n(l().min(1), l().min(1)).optional(),
        tasks: n(l().min(1), o()),
      })),
      (un = _(l().min(1))));
  }))();
}
export {
  it as $,
  Pt as A,
  O as B,
  H as C,
  yt as D,
  Ct as E,
  ct as F,
  E as G,
  ot as H,
  A as I,
  Qe as J,
  nt as K,
  st as L,
  St as M,
  vt as N,
  Nt as O,
  k as P,
  et as Q,
  j as R,
  G as S,
  V as T,
  T as U,
  tt as V,
  C as W,
  Ze as X,
  Xe as Y,
  $e as Z,
  Vt as _,
  dn as a,
  Ft as b,
  en as c,
  qt as d,
  Ut as f,
  Bt as g,
  q as h,
  rn as i,
  bt as j,
  z as k,
  Y as l,
  Qt as m,
  an as n,
  tn as o,
  Wt as p,
  rt as q,
  nn as r,
  $t as s,
  $ as t,
  X as u,
  zt as v,
  B as w,
  Lt as x,
  It as y,
  D as z,
};
//# sourceMappingURL=sidebar-onboarding-checklist-task-config-1c0714177e39.js.map
