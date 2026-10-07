import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e) {
  return e.formatMessage({
    id: `tpp.write_like_me.sample_prompt.grounded_demo`,
    defaultMessage: `Look through my chats, Library files, and any connected apps for a new and real writing task you could help with. Briefly explain what you found, why you chose it, and which examples of my own writing you’ll use. Then produce a useful draft closely matching my style. Point out two specific choices you made to match my style. If you can’t find a clear task or enough examples, ask me for a draft, template, or writing sample instead of inventing one. Show the draft here; do not send, post, or modify anything.`,
    description: `Request sent to ChatGPT when a user selects Show me in writing-style setup. Ask it to use available chats, Library files, and connected apps to find a new, real writing task, explain its choice and the user's own writing examples, produce a useful draft closely matching their writing style, and explain two style choices. If context is insufficient, ask for a draft, template, or sample instead of inventing one. The draft must stay in chat without sending, posting, or modifying anything. Library is the product's file library. Use natural first-person request wording. Plain text with no placeholders.`,
  });
}
function n(e) {
  let t = [
    `gpt-6-astra-wm`,
    e.defaultModelSlug,
    ...e.options.map((e) => e.slug),
  ].find(
    (t) =>
      e.options.some((e) => e.slug === t && e.isAvailable !== !1) &&
      !e.categories?.some(
        (e) =>
          e.is_soft_deprecated &&
          (e.default_model === t || e.supported_models.includes(t)),
      ),
  );
  if (t == null)
    throw Error(`No available Work model for the writing style demo`);
  return {
    slug: t,
    thinkingEffort: e.modelConfigBySlug?.[t]?.thinkingEfforts?.some(
      (e) => e.thinking_effort === `standard`,
    )
      ? `standard`
      : (e.defaultThinkingEffortByModelSlug?.[t] ?? null),
  };
}
function r() {
  return (r = e(() => {}))();
}
export { t as n, r, n as t };
//# sourceMappingURL=writing-style-demo-cab6908153aa.js.map
