import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as t,
  Gq as n,
  Lbt as r,
  Nbt as i,
  O5t as a,
  U6t as o,
  Uq as s,
  Wxt as c,
  bR as l,
  gR as u,
  iFt as d,
  ikt as f,
  lkt as p,
  mkt as m,
  qxt as h,
  rFt as g,
  vV as _,
  vYt as v,
  zPt as y,
} from "./app-shared-122c56612a72.js";
import {
  Dht as b,
  Tht as x,
  YLn as S,
  eyn as C,
  gLt as w,
  mLt as T,
  nRn as E,
} from "./app-initial-69cd8dbddec5.js";
function D(e, r, i, s, c, l) {
  if (c == null) return;
  let u = e.get(t).formatMessage(
    {
      id: `appgenConversation.editFilePrompt`,
      defaultMessage: `{fileMention} make these changes…`,
      description: `Prompt for continuing work on a Library file in its original task`,
    },
    { fileMention: n(i, s) },
  );
  r(o(a(c)), { state: { ...l, prefillPrompt: `${u} ` } });
}
function O(e, r, a, o) {
  let s = e.get(t),
    l;
  switch (a.type) {
    case `create-asset`:
      switch (a.assetType) {
        case `document`:
        case `spreadsheet`:
        case `presentation`:
        case `pdf`: {
          let e =
            a.assetType === `pdf`
              ? { label: `PDF`, pluginId: `pdf@openai-primary-runtime` }
              : T[a.assetType].artifact;
          l = x({
            defaultPrompt: null,
            pluginDisplayName: e.label,
            pluginId: e.pluginId,
          });
          break;
        }
        case `image`:
          l = s.formatMessage({
            id: `appgenPage.createMenu.imagePrompt`,
            defaultMessage: `Create an image of …`,
            description: `Prefill prompt for creating an image from the Library`,
          });
      }
      break;
    case `create`:
      (E(e, `work`),
        (l = s.formatMessage(
          {
            id: `appgenConversation.createPrompt.withSitesMention`,
            defaultMessage: `Create a new site with {sitesMention}. Start by asking me what it should be about.`,
            description: `Prefilled prompt for starting a new site from the Sites page. {sitesMention} is the serialized inline mention of the Sites website-building plugin; preserve it without adding another at sign. The prompt asks the assistant to ask the user for the site's topic first.`,
          },
          { sitesMention: n(`@Sites`, _(c)) },
        )));
      break;
    case `edit`:
      d(e, i(a.projectId), {
        state: {
          ...o,
          siteEditLiveUrl: a.liveUrl,
          siteEditContext: {
            accountId: e.get(f),
            userId: e.get(p),
            projectId: a.projectId,
            projectTitle: a.projectTitle,
            latestEditContext: a.latestEditContext,
          },
        },
      });
      return;
    case `publish`: {
      E(e, `work`);
      let t = u({ projectId: a.projectId, title: a.projectTitle });
      l = `${x({ defaultPrompt: s.formatMessage({ id: `appgenConversation.publishPrompt`, defaultMessage: `{siteMention} publish this site`, description: `Prompt for asking the model to publish an existing unpublished Site` }, { siteMention: t }), pluginDisplayName: `Sites`, pluginId: c })} `;
      break;
    }
  }
  r({
    ...o,
    activeProject: null,
    libraryFileCreation:
      a.type === `create-asset` &&
      a.assetType !== `image` &&
      a.cloudLibraryEnabled
        ? !0
        : void 0,
    prefillPrompt: l,
    startInSidebar: !0,
  });
}
function k() {
  return (k = e(() => {
    (v(), w(), g(), m(), S(), l(), s(), C(), y(), b(), h(), r());
  }))();
}
export { k as n, O as r, D as t };
//# sourceMappingURL=start-appgen-conversation-e7214e9e701c.js.map
