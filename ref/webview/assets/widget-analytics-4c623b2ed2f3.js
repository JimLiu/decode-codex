import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Bdn as n,
  Gdn as r,
  Hdn as i,
  Hpt as a,
  Ldn as o,
  Ndn as s,
  Rdn as c,
  Upt as l,
  ZRt as u,
  _dn as d,
  udn as f,
} from "./app-shared-122c56612a72.js";
import { $o as p, es as m } from "./app-primary-1a9a7a89414a.js";
import {
  g as h,
  m as g,
  p as _,
} from "./chatgpt-markdown-view-fb5dea5e8060.js";
import {
  d as v,
  f as y,
  n as b,
  t as x,
  u as S,
} from "./chatgpt_engagement-c4bdc2e975a1.js";
import {
  n as C,
  s as w,
  t as T,
} from "./chatgpt_conversational_onboarding-f7deb0d60fff.js";
import { n as E, t as D } from "./analytics-261e9abe9115.js";
var O, k;
function A() {
  return (A = e(() => {
    ((O = {
      $type: `protobuf_analytics_events.v1.WorkOnboardingTaskImpression`,
    }),
      (k = {
        $type: `protobuf_analytics_events.v1.WorkOnboardingTaskSelected`,
      }));
  }))();
}
function j(
  e,
  {
    conversationId: n,
    feedbackReasons: r,
    messageId: i,
    widgetActionTarget: a,
    widgetAffordance: o,
  },
) {
  try {
    t(e, S, {
      actionType: x.CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED,
      assistantMessageId: i,
      contentReferenceType: `dil`,
      conversationId: n,
      feedbackReasons: r != null && r.length > 0 ? r : void 0,
      isGenui: !0,
      messageId: i,
      surfaceLocation: b.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_RESPONSE,
      widgetActionTarget: a,
      widgetAffordance: o,
      widgetType: `model_dil_feedback`,
    });
  } catch {}
}
function M(
  e,
  {
    actionType: a,
    payload: o,
    sourceMessageId: s,
    turnContext: c,
    widgetActionAlreadyLogged: u,
    widgetName: d,
  },
) {
  if (o?.event_name === `ChatgptConversationFollowupSuggestionInteraction`)
    return (
      E(e, {
        eventName: o.event_name,
        eventData: n(i(), r()).safeParse(o.event_data).data,
        widgetName: d,
        conversationId: c?.conversationId,
        messageId: s ?? c?.messageId,
      }),
      !0
    );
  let f = H.safeParse(o?.event_name);
  if (
    !f.success ||
    (a === `issue_new_turn` &&
      f.data !== `chatgpt_widget_action` &&
      o?.statsig_event_name !== f.data)
  )
    return !1;
  let m = V[f.data].parse(o?.event_data),
    h =
      d === `onboarding_starter_tasks` && f.data === `chatgpt_widget_action`
        ? L.safeParse(o?.event_data).data
        : void 0,
    _ = f.data === `chatgpt_widget_action` ? (h ?? R.parse(m)) : void 0;
  if (_ != null) {
    let e = _.widget_action_target;
    (N.safeParse(_.widget_affordance).data ===
      v.CHATGPT_WIDGET_AFFORDANCE_VALUE_INPUT ||
      (e !== `flashcards_generation` &&
        e !== `unit` &&
        e !== `focus_mode` &&
        e !== `learning_mode_submit` &&
        e !== `plus_onboarding_welcome` &&
        e !== `plus_onboarding_task` &&
        e !== `plus_onboarding_feature` &&
        e !== `plus_onboarding_benefit` &&
        e !== `onboarding_task`)) &&
      (_.widget_action_value = void 0);
  }
  try {
    t(e, p, {
      eventName: f.data,
      eventData: JSON.stringify({
        ...(_ ?? m),
        turn_message_id: a === `log_event` ? s : void 0,
      }),
    });
  } catch {}
  if (
    h != null &&
    o?.statsig_event_name ===
      (a === `log_event`
        ? `work_onboarding_task_impression`
        : `work_onboarding_task_selected`)
  ) {
    let n = {
      widgetName: h.widget_name,
      widgetAffordance: h.widget_affordance,
      widgetActionTarget: h.widget_action_target,
      widgetActionValue: h.widget_action_value,
      surfaceLocation: h.surface_location,
      contentReferenceType: h.content_reference_type,
      flowId: h.flow_id,
      experienceId: h.experience_id,
      arm: h.arm,
      stateId: h.state_id,
      taskId: h.task_id,
      category: h.category,
      section: h.section,
    };
    try {
      a === `log_event`
        ? t(e, O, { ...n, turnMessageId: s })
        : t(e, k, { ...n, action: h.action });
    } catch {}
  }
  if (
    (f.data === `chatgpt_conversational_onboarding_action_clicked` ||
      f.data === `chatgpt_conversational_onboarding_action_shown`) &&
    o?.statsig_event_name === f.data
  ) {
    let n = g.safeParse(m);
    if (!n.success) return !0;
    try {
      t(
        e,
        f.data === `chatgpt_conversational_onboarding_action_clicked` ? T : C,
        {
          renderer: n.data.renderer,
          level: n.data.level,
          useCase: n.data.use_case,
          actionId: n.data.action_id,
          source: n.data.source,
          messageId: a === `log_event` ? s : void 0,
        },
      );
    } catch {}
  }
  if (_ == null || u) return !0;
  let y = N.safeParse(_.widget_affordance),
    w = y.success ? _ : void 0;
  try {
    t(e, S, {
      actionType: x.CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED,
      surfaceLocation:
        P.safeParse(w?.surface_location).data ??
        b.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_RESPONSE,
      widgetName: F.safeParse(d).data,
      widgetAffordance: y.data ?? v.CHATGPT_WIDGET_AFFORDANCE_UNSPECIFIED,
      widgetActionTarget: w?.widget_action_target,
      widgetActionValue: w?.widget_action_value,
      messageId: s,
      assistantMessageId: s,
      conversationId:
        c != null && !l(c.conversationId) ? c.conversationId : void 0,
      contentReferenceType: w?.content_reference_type ?? `dil`,
    });
  } catch {}
  return !0;
}
var N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (w(),
      y(),
      m(),
      A(),
      f(),
      u(),
      a(),
      h(),
      _(),
      D(),
      (N = i()
        .trim()
        .toUpperCase()
        .transform((e) =>
          e.replace(
            /^(?:CHATGPT_WIDGET_AFFORDANCE_)?/,
            `CHATGPT_WIDGET_AFFORDANCE_`,
          ),
        )
        .pipe(d(v).exclude([`UNRECOGNIZED`]))),
      (P = i()
        .trim()
        .toUpperCase()
        .transform((e) =>
          e.replace(
            /^(?:CHATGPT_ENGAGEMENT_SURFACE_LOCATION_)?/,
            `CHATGPT_ENGAGEMENT_SURFACE_LOCATION_`,
          ),
        )
        .pipe(d(b).exclude([`UNRECOGNIZED`]))),
      (F = d([
        `homework_helper_v2`,
        `weather_widget`,
        `weather_widget_with_source`,
        `reservation_time_pills`,
        `care_provider_results_widget`,
        `learning_flashcards`,
        `calculator`,
        `currency_converter`,
        `stock`,
        `ledger_net_worth`,
        `onboarding_selection_card`,
        `onboarding_feature_card`,
        `onboarding_starter_tasks`,
      ])),
      (I = i()
        .regex(
          /^server-\d+-(apps|automation|artifact|browser|skill|website|email|messaging|other)$/,
        )
        .or(
          d([
            `build-and-deploy-website`,
            `learn-email-style`,
            `make-work-repeatable`,
            `make-personalized-presentation`,
          ]),
        )),
      (L = c({
        widget_name: s(`onboarding_starter_tasks`),
        widget_affordance: s(`OPTION`),
        widget_action_target: s(`onboarding_task`),
        widget_action_value: I,
        surface_location: s(`RESPONSE`),
        content_reference_type: s(`dil`),
        flow_id: d([`work_setup`, `work_showcase`]),
        experience_id: d([`work_setup_enterprise`, `work_showcase_default`]),
        arm: i(),
        state_id: d([`tasks`, `showcase`]),
        task_id: I,
        category: d([
          `apps`,
          `automation`,
          `artifact`,
          `browser`,
          `skill`,
          `website`,
          `email`,
          `messaging`,
          `other`,
        ]),
        section: s(`quick_tasks`),
        action: s(`submit_prompt`).optional(),
      })),
      (R = c({
        widget_name: F.optional().catch(void 0),
        widget_affordance: i()
          .refine((e) => N.safeParse(e).success)
          .optional()
          .catch(void 0),
        surface_location: i()
          .refine((e) => P.safeParse(e).success)
          .optional()
          .catch(void 0),
        widget_action_target: d([
          `follow_up`,
          `flashcards_generation`,
          `more_flashcards`,
          `controls_panel`,
          `scientific_controls`,
          `unit`,
          `focus_mode`,
          `focus_date`,
          `from_amount`,
          `to_amount`,
          `timeframe`,
          `net_worth_interval`,
          `learning_mode_submit`,
          `booking_appointment`,
          `automation_suggestion`,
          `plus_onboarding_welcome`,
          `plus_onboarding_task`,
          `plus_onboarding_feature`,
          `plus_onboarding_benefit`,
        ])
          .optional()
          .catch(void 0),
        widget_action_value: d([
          `retry`,
          `F`,
          `C`,
          `temp`,
          `precip`,
          `guided`,
          `show_answer`,
          `quiz_me`,
          `voice`,
          `personalized_tasks`,
          `explore_features`,
          `work`,
          `images`,
          `file_uploads`,
          `intelligence`,
          `personalization`,
          `projects`,
          `tasks`,
          `finance`,
        ])
          .optional()
          .catch(void 0),
        content_reference_type: d([
          `dil`,
          `forecast`,
          `stock`,
          `calculator`,
          `currency_converter`,
          `ledger_net_worth`,
          `learning_flashcards`,
          `homework_helper_v2`,
          `care_provider_results`,
          `suggest_automation`,
          `onboarding_selection_card`,
        ])
          .optional()
          .catch(void 0),
      }).catch({})),
      (z = d([
        `translation`,
        `professional_email`,
        `birthday_message`,
        `weather`,
        `stock`,
        `news`,
        `visual`,
        `quiz`,
        `math_graph`,
        `step_by_step`,
        `recipe`,
        `quick_fix`,
      ])),
      (B = c({
        renderer: g.shape.renderer.optional().catch(void 0),
        level: g.shape.level.optional().catch(void 0),
        use_case: g.shape.use_case.optional().catch(void 0),
        action_id: g.shape.action_id.optional().catch(void 0),
        source: g.shape.source.optional().catch(void 0),
        tab_id: z.optional().catch(void 0),
        previous_tab_id: z.optional().catch(void 0),
      }).catch({})),
      (V = {
        chatgpt_widget_action: R,
        reservation_time_pills_widget_shown: c({
          widget_name: s(`reservation_time_pills`)
            .optional()
            .catch(void 0),
        }).catch({}),
        chatgpt_learning_flashcards_card_flipped: c({
          card_count: o()
            .int()
            .nonnegative()
            .optional()
            .catch(void 0),
          card_number: o()
            .int()
            .positive()
            .optional()
            .catch(void 0),
        }).catch({}),
        care_provider_day_clicked: c({
          widget_name: s(`care_provider_results_widget`)
            .optional()
            .catch(void 0),
        }).catch({}),
        chatgpt_conversational_onboarding_tab_clicked: B,
        chatgpt_conversational_onboarding_action_clicked: B,
        chatgpt_conversational_onboarding_action_shown: B,
      }),
      (H = c(V).keyof()));
  }))();
}
export { M as n, j as r, U as t };
//# sourceMappingURL=widget-analytics-4c623b2ed2f3.js.map
