import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  eln as r,
  f7t as i,
  ikt as a,
  mkt as o,
  sfn as s,
  y7t as c,
} from "./app-shared-122c56612a72.js";
import { Uln as l, Vln as u } from "./app-initial-69cd8dbddec5.js";
import { n as d, t as f } from "./codex-thread-report-dialog-3dc7649ecb43.js";
function p(e) {
  let n = (0, h.c)(5),
    { accountId: r, onClose: i, project: o } = e,
    s = c(a),
    l;
  return (
    n[0] !== r || n[1] !== s || n[2] !== i || n[3] !== o
      ? ((l =
          s === r
            ? (0, g.jsx)(
                f,
                {
                  onClose: i,
                  reportEntityType: `project`,
                  successBody: (0, g.jsx)(t, {
                    id: `chatgptProjectHome.report.successBody`,
                    defaultMessage: `We appreciate you taking the time to share this. Our team will review the content to determine if it violates our policies. <learnMore>Learn how reports are handled</learnMore>`,
                    description: `Confirmation after reporting a shared ChatGPT project, with a link to OpenAI's content moderation policy`,
                    values: { learnMore: m },
                  }),
                  threadId: o.gizmo.id,
                  title: o.gizmo.display.name
                    ? (0, g.jsx)(t, {
                        id: `chatgptProjectHome.report.title`,
                        defaultMessage: `Report {projectName}`,
                        description: `Title of the safety and legal reporting dialog for a shared ChatGPT project, with the project's name`,
                        values: { projectName: o.gizmo.display.name },
                      })
                    : (0, g.jsx)(t, {
                        id: `chatgptProjectHome.report.fallbackTitle`,
                        defaultMessage: `Report project`,
                        description: `Title of the safety and legal reporting dialog when the shared ChatGPT project has no name`,
                      }),
                },
                o.gizmo.id,
              )
            : null),
        (n[0] = r),
        (n[1] = s),
        (n[2] = i),
        (n[3] = o),
        (n[4] = l))
      : (l = n[4]),
    l
  );
}
function m(e) {
  return (0, g.jsx)(u, {
    href: `https://openai.com/transparency-and-content-moderation/`,
    initiator: `open_in_browser_bridge`,
    openTarget: `external-browser`,
    children: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    ((h = s()), i(), n(), o(), l(), d(), (g = r()));
  }))();
}
_();
export { p as ChatGptProjectReportDialog };
//# sourceMappingURL=report-dialog-d794093ee6e1.js.map
