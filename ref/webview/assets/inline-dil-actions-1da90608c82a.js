import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BS as t,
  Bdn as n,
  Gdn as r,
  Hdn as i,
  Ldn as a,
  Ndn as o,
  Rdn as s,
  Sdn as c,
  Tdn as l,
  VS as u,
  Wdn as d,
  _dn as f,
  cdn as p,
  jdn as m,
  ldn as h,
  udn as g,
  wdn as _,
} from "./app-shared-122c56612a72.js";
import { eyn as v, nyn as y } from "./app-initial-69cd8dbddec5.js";
import { n as b, r as x, t as S } from "./image-source-53c13c17726f.js";
function C(e) {
  let t = w.safeParse(e);
  if (!t.success) return null;
  let n = t.data.videos.findIndex(
    (e) => e.provider_video_id === t.data.video_id,
  );
  return n === -1
    ? null
    : {
        videos: t.data.videos.map((e) => ({
          provider: e.provider,
          videoId: e.provider_video_id,
          title:
            typeof e.title == `string` && e.title.trim() ? e.title : void 0,
        })),
        selectedIndex: n,
      };
}
var w;
function T() {
  return (T = e(() => {
    (g(),
      (w = s({
        video_id: i(),
        videos: c(
          s({
            provider: o(`youtube`),
            provider_video_id: i().regex(/^[A-Za-z0-9_-]{11}$/),
            title: r().optional(),
          }),
        )
          .min(1)
          .max(8),
      })));
  }))();
}
async function E(
  e,
  {
    share: t,
    logEvent: n,
    onMailtoClick: r,
    requestUserInput: i,
    sourceMessageId: a,
    logWidgetEvent: o,
    issueNewTurn: s,
    logOnboardingActionClick: c,
    runQuizServerAction: l,
    runServerAction: u,
    regenerateResponse: d,
    requestLocationPermission: f,
    launchEcosystemWidget: p,
    openEntityDetail: m,
    openShopImageSidebar: g,
    openFileCitation: _,
    openFileNavListItem: v,
    openCodingCitation: y,
    openImageLightbox: b,
    openVideoLightbox: x,
    saveFinanceCategories: S,
    startVoiceMode: w,
  } = {},
) {
  let T = typeof e.payload?.action == `string` ? e.payload.action : e.type;
  switch (T) {
    case `share`:
      if (t == null) break;
      t();
      return;
    case `request_user_input`:
      i?.(e.payload);
      return;
    case `start_voice_mode`:
      await w?.(e.payload ?? {});
      return;
    case `interactive_poll_vote`:
      if (u == null) break;
      await u(e);
      return;
    case `learning_quiz_answer`:
    case `learning_quiz_restart`:
      if (l == null)
        throw Error(`DIL quiz actions are not supported in this context`);
      await l({ actionType: T, payload: e.payload ?? {} });
      return;
    case `ledger_category_review_save`:
    case `ledger_transaction_category_save`:
      if (S == null) break;
      await S(e);
      return;
    case `copy`:
      await D(e.payload);
      return;
    case `email.mailto`:
      A(e.payload, r);
      return;
    case `open_image_generation_composer`:
    case `issue_new_turn`: {
      if (s == null)
        throw Error(`DIL follow-up prompts are not supported in Codex`);
      let t = V.safeParse(e.payload);
      if (!t.success) return;
      o?.(e.payload, `issue_new_turn`);
      let n = H.safeParse(e.payload);
      if (n.success) {
        let e = n.data.event_data;
        c?.({
          renderer: e.renderer,
          level: e.level,
          useCase: e.use_case,
          actionId: e.action_id,
          source: e.source,
        });
      }
      let {
        action: r,
        append_to_current_leaf: i,
        attach_source_message_id: l,
        message_metadata: u,
        query: d,
        ...f
      } = t.data;
      await s({
        appendToCurrentLeaf: i,
        messageMetadata: l && a != null ? { ...u, source_message_id: a } : u,
        query: d,
        widgetState: Object.keys(f).length === 0 ? void 0 : f,
      });
      return;
    }
    case `log_event`:
      (j(e.payload, n), o?.(e.payload, `log_event`));
      return;
    case `launch_ecosystem_widget`:
      if (p == null) break;
      await p(e.payload ?? {});
      return;
    case `open_shop_image_sidebar`:
      await g?.(e.payload ?? {});
      return;
    case `open_entity_detail`: {
      if (m == null) break;
      let t = W.safeParse(e.payload);
      if (!t.success) return;
      await m({
        category: t.data.category ?? `ask_sidebar`,
        clientParams: t.data.clientParams,
        entityId: t.data.entityId ?? t.data.entity_id,
        extraParams: t.data.extraParams,
        query: t.data.query,
      });
      return;
    }
    case `open_file_navlist_item`:
      await v?.(e.payload ?? {});
      return;
    case `open_coding_citation`:
      y?.(e.payload ?? {});
      return;
    case `open_file_citation`: {
      if (_ == null) break;
      let t = G.safeParse(e.payload);
      if (!t.success) return;
      (j(e.payload, n),
        await _({ fileId: t.data.file_id, fileName: t.data.file_name }));
      return;
    }
    case `open_image_lightbox`:
      k(e.payload, b);
      return;
    case `open_video_lightbox`: {
      let t = C(e.payload);
      if (t == null) return;
      x == null
        ? O({
            url: `https://www.youtube.com/watch?v=${t.videos[t.selectedIndex].videoId}`,
          })
        : x(t);
      return;
    }
    case `open_url`:
      O(e.payload);
      return;
    case `request_location_permission`: {
      if (f == null) break;
      let t = U.safeParse(e.payload),
        n = t.success ? t.data.issue_new_turn_query_on_success : void 0;
      if (!(await f())) return;
      n != null && s != null
        ? s({ query: n }).catch(() => {
            h.warning(
              `Inline DIL follow-up turn after location permission failed`,
            );
          })
        : (n ??
          d?.().catch(() => {
            h.warning(
              `Inline DIL regeneration after location permission failed`,
            );
          }));
      return;
    }
  }
  h.info(`Inline DIL source action unsupported`, {
    safe: { actionType: T, isKnownChatGPTDILAction: F.has(T) },
  });
}
async function D(e) {
  let n = I.safeParse(e);
  if (!n.success) return;
  let { value: r } = n.data;
  r != null && (await t(r.toString()));
}
function O(e) {
  let t = L.safeParse(e);
  if (!t.success) return;
  let n = M(t.data.url);
  n != null && y({ href: n.toString(), initiator: `markdown_link_click` });
}
function k(e, t) {
  let n = R.safeParse(e);
  if (!n.success) return;
  let r = n.data.images[n.data.selected_index];
  if (r != null) {
    if (t != null) {
      t(
        {
          images: n.data.images.map((e) => {
            let t = S(e);
            return {
              attribution: e.attribution ?? null,
              destinationUrl: t == null ? null : (M(t)?.toString() ?? null),
              fallbackSrc:
                e.thumbnail_url?.replace(/^http:\/\//, `https://`) ?? null,
              originalSrc: e.original_content_url,
              isProxied: e.is_proxied_image,
              src: (e.is_proxied_image && e.url != null
                ? (M(e.url)?.toString() ?? e.content_url)
                : e.content_url
              ).replace(/^http:\/\//, `https://`),
              title: e.title ?? null,
            };
          }),
          selectedIndex: n.data.selected_index,
        },
        n.data,
      );
      return;
    }
    O({ url: r.url ?? r.content_url });
  }
}
function A(e, t) {
  let n = N(e ?? {});
  if (n == null) return;
  let r = new URLSearchParams();
  (n.subject && r.set(`subject`, n.subject), n.body && r.set(`body`, n.body));
  let i = r.toString();
  (t?.(),
    y({
      href: `mailto:${n.to ?? ``}${i ? `?${i}` : ``}`,
      initiator: `open_in_browser_bridge`,
      openTarget: `external-browser`,
    }));
}
function j(e, t) {
  let n = B.safeParse(e);
  (n.success &&
    n.data.event_name != null &&
    t?.({ eventName: n.data.event_name, eventData: n.data.event_data }),
    h.info(`Inline DIL source log_event action received`, {
      safe: { eventName: n.success ? n.data.event_name : void 0 },
    }));
}
function M(e) {
  let t;
  try {
    t = new URL(e, window.location.origin);
  } catch {
    return null;
  }
  return t.protocol !== `http:` && t.protocol !== `https:` ? null : t;
}
function N(e) {
  let t = z.safeParse(e);
  if (!t.success) return null;
  let n = t.data,
    r = n[`email.to`] ?? n.email?.to,
    i = n[`email.subject`] ?? n.email?.subject,
    a = n[`email.body`] ?? n.email?.body;
  return !r && !i && !a ? null : { body: a, subject: i, to: r };
}
var P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (g(),
      v(),
      u(),
      p(),
      x(),
      T(),
      (P = [
        `client_action`,
        `copy`,
        `email.mailto`,
        `issue_new_turn`,
        `log_event`,
        `learning_quiz_answer`,
        `learning_quiz_restart`,
        `ledger_category_review_save`,
        `ledger_transaction_category_save`,
        `open_entity_detail`,
        `open_image_lightbox`,
        `open_video_lightbox`,
        `open_url`,
      ]),
      (F = new Set([
        `add_to_calendar`,
        `card.open`,
        `card.save`,
        `card.share`,
        `card.thumbs_down`,
        `card.thumbs_up`,
        `close_hermes_sidebar`,
        `copy_node`,
        `launch_ecosystem_widget`,
        `ledger_category_review_save`,
        `ledger_set_sensitive_values_hidden`,
        `ledger_transaction_category_save`,
        `mattress_ledger_open_account_link`,
        `mattress_onboarding_card_click`,
        `open_entity_detail`,
        `open_file_citation`,
        `open_hermes_sidebar`,
        `open_product_detail`,
        `request_link_to_connector`,
        `share`,
      ])),
      (I = s({ value: d([i(), a(), l(), _()]).optional() }).loose()),
      (L = s({ url: i().min(1) }).loose()),
      (R = s({
        images: c(
          b
            .extend({
              content_url: i().trim().min(1),
              original_content_url: i()
                .trim()
                .min(1)
                .optional()
                .catch(void 0),
              thumbnail_url: i()
                .trim()
                .min(1)
                .nullable()
                .optional()
                .catch(null),
              title: i().trim().min(1).nullable().optional().catch(null),
            })
            .loose(),
        ),
        selected_index: a().int().nonnegative(),
      }).loose()),
      (z = s({
        "email.body": i().optional(),
        "email.subject": i().optional(),
        "email.to": i().optional(),
        email: s({
          body: i().optional(),
          subject: i().optional(),
          to: i().optional(),
        }).optional(),
      }).loose()),
      (B = s({
        event_name: i().optional(),
        event_data: n(i(), r())
          .optional()
          .catch(void 0),
      }).loose()),
      (V = s({
        action: i()
          .optional()
          .catch(void 0),
        append_to_current_leaf: o(!0)
          .optional()
          .catch(void 0),
        attach_source_message_id: o(!0)
          .optional()
          .catch(void 0),
        message_metadata: n(i(), m())
          .optional()
          .catch(void 0),
        query: i().trim().min(1),
      }).catchall(m())),
      (H = s({
        event_name: o(`chatgpt_conversational_onboarding_action_clicked`),
        statsig_event_name: o(
          `chatgpt_conversational_onboarding_action_clicked`,
        ),
        event_data: s({
          renderer: f([`dil`, `followup_a`, `inline_followup_a`]),
          level: o(`l1`),
          use_case: o(`create_an_image`),
          action_id: o(`interactive.create_an_image`),
          source: o(`conversational_onboarding_interactive_image`),
        }),
      })),
      (U = s({
        issue_new_turn_query_on_success: i()
          .trim()
          .min(1)
          .optional()
          .catch(void 0),
      }).loose()),
      (W = s({
        category: i()
          .trim()
          .min(1)
          .optional()
          .catch(void 0),
        clientParams: s({
          entitySidebarPresentation: s({
            titlePlacement: f([`chrome`, `content`])
              .optional()
              .catch(void 0),
            titleSuffix: s({
              text: i().trim().min(1),
              tone: f([
                `success`,
                `caution`,
                `warning`,
                `danger`,
                `secondary`,
                `default`,
              ]).optional(),
              isSensitive: l(),
            })
              .optional()
              .catch(void 0),
            leadingBarBorder: f([`visible`, `hidden`])
              .optional()
              .catch(void 0),
            contentOwnedHorizontalInset: a()
              .nonnegative()
              .optional()
              .catch(void 0),
          })
            .optional()
            .catch(void 0),
        })
          .optional()
          .catch(void 0),
        entityId: i()
          .min(1)
          .optional()
          .catch(void 0),
        entity_id: i()
          .min(1)
          .optional()
          .catch(void 0),
        extraParams: n(i(), r())
          .optional()
          .catch(void 0),
        query: i().trim().min(1),
      })),
      (G = s({ file_id: i().trim().min(1), file_name: i().trim().min(1) })));
  }))();
}
export { K as n, E as r, P as t };
//# sourceMappingURL=inline-dil-actions-1da90608c82a.js.map
