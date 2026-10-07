import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  GJt as n,
  Gjt as r,
  Gvt as i,
  KJt as a,
  Uvt as o,
  W7t as s,
  Wjt as c,
  cjt as l,
  eA as u,
  f7t as d,
  k7t as f,
  ojt as p,
  vYt as m,
} from "./app-shared-122c56612a72.js";
import { fvn as h, gvn as g } from "./app-initial-69cd8dbddec5.js";
import { a as _, i as v } from "./app-primary-1a9a7a89414a.js";
async function y(e, n, r, i, a) {
  let o = [`chatgpt-task-suggestions`, e.get(_), n],
    s = () => {
      (e.queryClient.cancelQueries({ queryKey: o }),
        e.queryClient.setQueriesData({ queryKey: o }, (e) =>
          e?.filter(({ id: e }) => e !== r.id),
        ));
    };
  if (
    ((i === `connect` ||
      (i === `select` && r.item.item_type !== `connector_suggestion`)) &&
      s(),
    t.ambientSuggestions == null)
  )
    throw Error(`ChatGPT task suggestions are unavailable on this host`);
  (await t.ambientSuggestions.recordChatGptComposerItemInteraction({
    entrypoint: a,
    hostId: n,
    interactionType: x[i],
    item: r.item,
  }),
    i === `dismiss` && s(),
    i !== `view` &&
      i !== `preview` &&
      e.queryClient.invalidateQueries({ queryKey: o }));
}
function b(e) {
  return e.flatMap((e) => {
    let t = e.destination_metadata,
      n = t?.type === `prompt` ? t.prompt : void 0;
    return (
      t?.type === `connector` && (n = e.action_metadata?.prompt ?? ``),
      e.item_type === `chat_home_curated` ||
      e.item_type === `chat_home` ||
      e.title.trim() === `` ||
      (t?.type !== `connector` &&
        !n?.trim() &&
        !(t?.type === `prompt` && e.action_metadata?.system_hints?.some(g)))
        ? []
        : [
            {
              item: e,
              emoji: e.emoji,
              iconDarkUrl: e.icon_paths?.[`64_1x_dark`],
              iconUrl: e.icon_paths?.[`64_1x`],
              id: e.logging_metadata?.suggestion_id ?? e.id,
              isScheduledAutomation: e.item_type === `automation_suggestion`,
              prompt: n ?? ``,
              title: e.title,
            },
          ]
    );
  });
}
var x, S, C;
function w() {
  return (w = e(() => {
    (d(),
      m(),
      u(),
      a(),
      r(),
      l(),
      i(),
      h(),
      v(),
      new p({ getAdditionalHeaders: o }),
      (x = {
        dismiss: `dismissed`,
        preview: `preview_opened`,
        connect: `connector_connected`,
        fail: `connector_failed`,
        cancel: `connector_cancelled`,
        select: `clicked`,
        view: `viewed`,
      }),
      (S = s(n, new Set())),
      (C = f(n, ({ hostId: e, mode: n }, { get: r }) => {
        let i = r(_);
        return {
          queryKey: [`chatgpt-task-suggestions`, i, e, n],
          enabled: i != null,
          queryFn: async ({ signal: r }) =>
            b(
              (await t.ambientSuggestions?.getChatGptComposerItems({
                entrypoint: n,
                hostId: e,
              })) ?? [],
            ),
          retry: !1,
          staleTime: c.ONE_MINUTE,
        };
      })));
  }))();
}
export { y as a, S as i, b as n, w as r, C as t };
//# sourceMappingURL=state-7d3463b02a5f.js.map
