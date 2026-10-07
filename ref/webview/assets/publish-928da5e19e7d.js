import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Gq as n,
  Gvt as r,
  Hpt as i,
  Hz as a,
  Uq as o,
  Uz as s,
  gV as c,
  ikt as l,
  lkt as u,
  mkt as d,
  yV as f,
  zpt as p,
} from "./app-shared-122c56612a72.js";
import {
  FEt as m,
  Fkt as h,
  Ibn as g,
  MEt as _,
  Pkt as v,
  QLn as y,
  Ubn as b,
  YLn as x,
  kCn as S,
} from "./app-initial-69cd8dbddec5.js";
import { r as C, t as w } from "./handoff-error-87ffa85cc0a1.js";
async function T(e, { accountId: r, file: i, isTemporaryChat: o }, s, d) {
  let f = e.get(u),
    h = (t = e) => f != null && t.get(u) === f && t.get(l) === r;
  if (!h()) throw new w(`accountChanged`);
  if (o) throw new w(`temporary`);
  d.signal.throwIfAborted();
  let _ = e.watch((e) => {
    h(e) || d.abort();
  });
  try {
    let [o, l, u, f] = await Promise.all([
      e.queryClient.fetchQuery({
        ...e.query.snapshot(a, r).getOptions(),
        staleTime: 0,
      }),
      t.safeGet(`/websites/access`, { signal: d.signal }),
      e.queryClient.fetchQuery({
        ...e.query.snapshot(g).getOptions(),
        staleTime: 0,
      }),
      e.queryClient.fetchQuery({
        ...e.query.snapshot(S).getOptions(),
        staleTime: 0,
      }),
    ]);
    d.signal.throwIfAborted();
    let _ = Object.values(o.accounts).find((e) => e.account.account_id === r);
    if (_ == null || _.account.structure !== `personal`)
      throw new w(`accountChanged`);
    if (
      (_.account.plan_type !== `plus` &&
        _.account.plan_type !== `pro` &&
        _.account.plan_type !== `prolite` &&
        _.account.plan_type !== `promax`) ||
      !l.enabled ||
      !y(e) ||
      f.options.length === 0
    )
      throw new w(`unavailable`);
    let b = v({
      hints: u,
      intl: s,
      isTemporaryChat: !1,
      personalized: void 0,
      surface: `tpp`,
    }).find((e) => e.kind === `site`);
    if (
      b == null ||
      b.systemHint == null ||
      b.systemHint.system_hint === `sketch`
    )
      throw new w(`pluginUnavailable`);
    let x = p(),
      C = await m(e, {
        conversationId: x,
        conversationOrigin: `tpp`,
        model: f.defaultModelSlug,
        systemHints: [b.systemHint.system_hint],
        attachments: [
          {
            id: `file-inline-${i.id}`,
            libraryFileId: i.id,
            libraryArtifactType: `site_preview`,
            source: `library`,
            name: i.file_name,
            mimeType: `text/html`,
          },
        ],
        prompt: s.formatMessage(
          {
            id: `sitesPreview.publish.prompt.withPluginMention`,
            defaultMessage: `{sites} turn the attached HTML file into a working website, preserving its layout, styling, content, and interactions as closely as possible. Make only the changes necessary for it to function and be hosted.`,
            description: `First user message in a Work task started by publishing a saved website preview. The HTML is attached. {sites} is a formatted mention of the selected Sites plugin; address the request to that plugin.`,
          },
          {
            sites: n(
              b.systemHint.name,
              c(
                b.systemHint.system_hint.slice(
                  b.systemHint.system_hint.indexOf(`:`) + 1,
                ),
              ),
            ),
          },
        ),
        enableMessageFollowups: !0,
        requireDispatchAcceptance: !0,
        startupSignal: d.signal,
        isSubmissionCurrent: h,
      });
    if ((d.signal.throwIfAborted(), C == null)) throw new w(`failed`);
    return C.conversationId;
  } finally {
    _();
  }
}
function E() {
  return (E = e(() => {
    (d(), s(), h(), b(), r(), i(), _(), x(), f(), o(), C());
  }))();
}
E();
export { T as publishSitesPreview };
//# sourceMappingURL=publish-928da5e19e7d.js.map
