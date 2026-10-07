import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Hdn as n,
  Oin as r,
  Rdn as i,
  udn as a,
} from "./app-shared-122c56612a72.js";
function o(e) {
  let t = u.safeParse(`metadata` in e ? e.metadata : void 0);
  return t.success ? (t.data.project_save ?? null) : null;
}
function s(e) {
  if (e == null) return 0;
  let t = typeof e == `number` && e > 0 && e <= c ? e * 1e3 : e,
    n = new Date(t).getTime();
  return Number.isNaN(n) ? 0 : n;
}
var c, l, u, d;
function f() {
  return (f = e(() => {
    (r(),
      a(),
      (c = 9999999999),
      (l = i({
        creator_id: n().nullish(),
        conversation_id: n().nullish(),
        message_id: n().nullish(),
        conversation_title: n().nullish(),
        save_id: n().nullish(),
        title: n().nullish(),
      }).loose()),
      (u = i({ project_save: l.optional() }).loose()),
      (d = t({
        file: {
          id: `chatgptConversations.sidebar.projectSettings.fileSource`,
          defaultMessage: `File`,
          description: `Short source type label below an uploaded file's name in a ChatGPT project's Sources tab or Project settings dialog`,
        },
        google_drive_file: {
          id: `chatgptConversations.sidebar.projectSettings.connectorTypeGoogleDriveFile`,
          defaultMessage: `Google Drive file`,
          description: `Short source type label for a connected Google Drive file in a ChatGPT project's Sources tab or Project settings dialog`,
        },
        google_drive_folder: {
          id: `chatgptConversations.sidebar.projectSettings.connectorTypeGoogleDriveFolder`,
          defaultMessage: `Google Drive folder`,
          description: `Short source type label for a connected Google Drive folder in a ChatGPT project's Sources tab or Project settings dialog`,
        },
        slack_channel: {
          id: `chatgptConversations.sidebar.projectSettings.connectorTypeSlackChannel`,
          defaultMessage: `Slack channel`,
          description: `Short source type label for a connected Slack channel in a ChatGPT project's Sources tab or Project settings dialog`,
        },
        linear_project: {
          id: `chatgptConversations.sidebar.projectSettings.connectorTypeLinearProject`,
          defaultMessage: `Linear project`,
          description: `Short source type label for a connected Linear project in a ChatGPT project's Sources tab or Project settings dialog`,
        },
        linear_team: {
          id: `chatgptConversations.sidebar.projectSettings.connectorTypeLinearTeam`,
          defaultMessage: `Linear team`,
          description: `Short source type label for a connected Linear team in a ChatGPT project's Sources tab or Project settings dialog`,
        },
        website: {
          id: `chatgptConversations.sidebar.projectSettings.connectorTypeWebsite`,
          defaultMessage: `Website`,
          description: `Short source type label for a saved website URL in a ChatGPT project's Sources tab or Project settings dialog`,
        },
      })));
  }))();
}
export { d as i, s as n, f as r, o as t };
//# sourceMappingURL=chatgpt-project-sources-62bd00777b24.js.map
