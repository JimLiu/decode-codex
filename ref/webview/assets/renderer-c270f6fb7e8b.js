import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  GJt as n,
  KJt as r,
  Nin as i,
  Oin as a,
  ZRt as o,
  cfn as s,
  eln as c,
  f7t as l,
  m7t as u,
  sfn as d,
} from "./app-shared-122c56612a72.js";
import { Uz as f, Wz as p } from "./app-initial-69cd8dbddec5.js";
import { $o as m, es as h } from "./app-primary-1a9a7a89414a.js";
import { n as g, t as _ } from "./translation-82c08696ebd9.js";
import {
  r as v,
  t as y,
} from "./quick-chat-writing-block-adapter-86a0f3a88101.js";
function b(e) {
  let r = (0, x.c)(39),
    { state: a, sourceMessageId: o, turnContext: s } = e,
    c = u(n),
    [l, d] = (0, S.useState)(a.tab),
    p = (0, S.useId)(),
    h;
  r[0] === l
    ? (h = r[1])
    : ((h =
        w.find((e) => {
          let { key: t } = e;
          return t === l;
        }) ?? w[0]),
      (r[0] = l),
      (r[1] = h));
  let g = h,
    v = `${p}-${g.key}`,
    b = l === `professional_email`,
    T = b ? a.email : a.message,
    E = a.ask_me_label,
    D;
  r[2] !== c || r[3] !== l || r[4] !== o || r[5] !== s
    ? ((D = (e) => {
        try {
          t(c, m, {
            eventName: `chatgpt_conversational_onboarding_tab_clicked`,
            eventData: JSON.stringify({
              renderer: `dil`,
              level: `l2`,
              use_case: `write`,
              source: `conversational_onboarding_interactive_write`,
              tab_id: e,
              previous_tab_id: l,
              turn_message_id: o ?? s.messageId,
            }),
          });
        } catch {}
      }),
      (r[2] = c),
      (r[3] = l),
      (r[4] = o),
      (r[5] = s),
      (r[6] = D))
    : (D = r[6]);
  let O;
  r[7] !== a || r[8] !== p
    ? ((O = w.map((e) => {
        let { key: t, label: n } = e;
        return { key: t, name: a[n], panelId: `${p}-${t}` };
      })),
      (r[7] = a),
      (r[8] = p),
      (r[9] = O))
    : (O = r[9]);
  let k;
  r[10] !== l || r[11] !== a.ask_me_label || r[12] !== D || r[13] !== O
    ? ((k = (0, C.jsx)(f, {
        className: `flex-wrap`,
        ariaLabel: E,
        onSelect: d,
        onTabClick: D,
        selectedKey: l,
        tabs: O,
        variant: `pill`,
      })),
      (r[10] = l),
      (r[11] = a.ask_me_label),
      (r[12] = D),
      (r[13] = O),
      (r[14] = k))
    : (k = r[14]);
  let A = `${v}-tab`,
    j;
  r[15] === a.ask_me_label
    ? (j = r[16])
    : ((j = (0, C.jsx)(`div`, {
        className: `text-sm font-medium text-secondary`,
        children: a.ask_me_label,
      })),
      (r[15] = a.ask_me_label),
      (r[16] = j));
  let M = a[g.question],
    N;
  r[17] === M
    ? (N = r[18])
    : ((N = (0, C.jsx)(`div`, {
        className: `text-lg font-semibold text-default`,
        children: (0, C.jsx)(i, {
          id: `chatgptConversations.onboardingWriting.quotedQuestion`,
          defaultMessage: `"{question}"`,
          description: `Example question shown below the selected Translation, Email, or Message tab during ChatGPT conversational onboarding. The question placeholder is the complete example question, already localized by the server. Preserve the placeholder unchanged and adapt only the surrounding quotation marks and spacing to the locale.`,
          values: { question: M },
        }),
      })),
      (r[17] = M),
      (r[18] = N));
  let P;
  r[19] !== j || r[20] !== N
    ? ((P = (0, C.jsxs)(`div`, {
        className: `flex w-full flex-col`,
        children: [j, N],
      })),
      (r[19] = j),
      (r[20] = N),
      (r[21] = P))
    : (P = r[21]);
  let F;
  r[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, C.jsx)(`div`, {
        className: `w-full border-t border-subtle`,
        "aria-hidden": `true`,
      })),
      (r[22] = F))
    : (F = r[22]);
  let I;
  r[23] !== T ||
  r[24] !== b ||
  r[25] !== l ||
  r[26] !== o ||
  r[27] !== a.email ||
  r[28] !== a.translation ||
  r[29] !== s
    ? ((I =
        l === `translation`
          ? (0, C.jsx)(_, {
              reference: {
                type: `client_defined_widget`,
                category: `translation_block`,
                data: {
                  content: a.translation.source_text,
                  translated_text: a.translation.translated_text,
                  source_language: a.translation.source_language,
                  target_language: a.translation.target_language,
                  widget_type: `translation_block_widget_v5`,
                  metadata: JSON.stringify({ version: `trigger_v5` }),
                },
              },
            })
          : (0, C.jsx)(
              y,
              {
                id: T.id,
                directive: {
                  id: T.id,
                  bodyContent: T.content,
                  content: T.content,
                  emailMetadata: {
                    bcc: void 0,
                    cc: void 0,
                    recipient: void 0,
                    subject: b ? a.email.subject : void 0,
                  },
                  metadata: void 0,
                  title: void 0,
                  toneSections: null,
                  variant: b ? `email` : `chat_message`,
                },
                index: +!b,
                isLastNodeInMessage: !0,
                sourceMessageId: o,
                turnContext: s,
              },
              l,
            )),
      (r[23] = T),
      (r[24] = b),
      (r[25] = l),
      (r[26] = o),
      (r[27] = a.email),
      (r[28] = a.translation),
      (r[29] = s),
      (r[30] = I))
    : (I = r[30]);
  let L;
  r[31] !== v || r[32] !== P || r[33] !== I || r[34] !== A
    ? ((L = (0, C.jsxs)(`div`, {
        id: v,
        className: `flex w-full flex-col gap-3 py-4`,
        role: `tabpanel`,
        "aria-labelledby": A,
        children: [P, F, I],
      })),
      (r[31] = v),
      (r[32] = P),
      (r[33] = I),
      (r[34] = A),
      (r[35] = L))
    : (L = r[35]);
  let R;
  return (
    r[36] !== L || r[37] !== k
      ? ((R = (0, C.jsxs)(`div`, {
          className: `not-prose my-4 flex w-full min-w-0 flex-col`,
          children: [k, L],
        })),
        (r[36] = L),
        (r[37] = k),
        (r[38] = R))
      : (R = r[38]),
    R
  );
}
var x, S, C, w;
function T() {
  return (T = e(() => {
    ((x = d()),
      h(),
      l(),
      (S = s()),
      a(),
      p(),
      o(),
      r(),
      v(),
      g(),
      (C = c()),
      (w = [
        {
          key: `translation`,
          label: `translation_tab_label`,
          question: `translation_question`,
        },
        {
          key: `professional_email`,
          label: `email_tab_label`,
          question: `email_question`,
        },
        {
          key: `birthday_message`,
          label: `message_tab_label`,
          question: `message_question`,
        },
      ]));
  }))();
}
T();
export { b as ConversationalOnboardingWriting };
//# sourceMappingURL=renderer-c270f6fb7e8b.js.map
