import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as t,
  Bvt as n,
  Gvt as r,
  Hz as i,
  Uz as a,
  cft as o,
  fB as s,
  ikt as c,
  lkt as l,
  mkt as u,
  uft as d,
  zDt as f,
} from "./app-shared-122c56612a72.js";
import {
  FEt as p,
  Fdn as m,
  Fkt as h,
  Ibn as g,
  Ldn as _,
  MEt as v,
  Pkt as y,
  Ubn as b,
  kCn as x,
} from "./app-initial-69cd8dbddec5.js";
import { r as S, t as C } from "./sites-target-dd66b5e41f46.js";
async function w(e, { target: t, intl: r, signal: a }) {
  let o = e.get(l),
    u = () => e.get(c) === t.accountId && e.get(l) === o,
    m = () => {
      if ((a.throwIfAborted(), !u())) throw new C(`accountChanged`);
    };
  if ((m(), t.temporaryChat)) throw new C(`temporary`);
  let h = await e.queryClient.fetchQuery({
    ...e.query.getOptions(i, t.accountId),
    staleTime: 0,
  });
  m();
  let v = Object.values(h.accounts).find(
    ({ account: e }) => e.account_id === t.accountId,
  )?.account;
  if (v?.structure !== `personal`) throw new C(`accountChanged`);
  if (
    (v.plan_type !== `plus` && !s(v.plan_type)) ||
    e.get(f).status !== `allowed`
  )
    throw new C(`unavailable`);
  let b = await n.safeGet(`/websites/access`, { signal: a });
  if ((m(), !b.enabled)) throw new C(`unavailable`);
  let [S, w] = await Promise.all([
    e.queryClient.fetchQuery({ ...e.query.getOptions(g), staleTime: 0 }),
    e.queryClient.fetchQuery({ ...e.query.getOptions(x), staleTime: 0 }),
    d(e),
  ]);
  if ((m(), w.options.length === 0 || e.get(f).status !== `allowed`))
    throw new C(`unavailable`);
  let T = y({
    hints: S,
    intl: r,
    isTemporaryChat: !1,
    personalized: void 0,
    surface: `tpp`,
  }).find(({ kind: e }) => e === `site`)?.systemHint;
  if (T == null || T.system_hint === `sketch`) throw new C(`pluginUnavailable`);
  let E = e.get(_),
    D = await p(e, {
      conversationMode: `primary_assistant`,
      conversationOrigin: `tpp`,
      isTemporaryChat: !1,
      model: E.slug,
      thinkingEffort: E.thinkingEffort,
      prompt: r.formatMessage({
        id: `sitesPreview.handoff.prompt`,
        defaultMessage: `@Sites turn the attached HTML file into a working website, preserving its layout, styling, content, and interactions as closely as possible. Make only the changes necessary for it to function and be hosted.`,
        description: `First message sent after confirming the Sites checkout-return dialog. The saved HTML file is attached to a new Work task. Keep @Sites literal as the plugin name.`,
      }),
      systemHints: [T.system_hint],
      attachments: [
        {
          id: `file-inline-${t.libraryFileId}`,
          libraryFileId: t.libraryFileId,
          libraryArtifactType: `site_preview`,
          mimeType: `text/html`,
          name: t.fileName,
          source: `library`,
        },
      ],
      startupSignal: a,
      requireDispatchAcceptance: !0,
      isSubmissionCurrent: () => !a.aborted && u(),
    });
  if ((m(), D == null)) throw new C(`failed`);
  return D.serverConversationId ?? D.conversationId;
}
function T() {
  return (T = e(() => {
    (u(), t(), a(), h(), b(), r(), o(), v(), m(), S());
  }))();
}
T();
export { w as submitSitesHandoff };
//# sourceMappingURL=sites-handoff-c9a478bf592d.js.map
