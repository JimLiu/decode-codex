const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./dialog-96b004994f8d.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./automation-delete-confirmation-dialog-5d587f3c39c0.js",
      "./automation-frequency-section-5fa30e5f7829.js",
      "./DatePicker-8cabde08f47b.js",
      "./helpers-ee511de65035.js",
      "./PlatformUIKitContext-bcfa568f1b5b.js",
      "./ChevronRight-9285a7eb380e.js",
      "./DatePicker-c4bc775bfdef.css",
      "./detail-section-state-29c2010a2f69.js",
      "./query-41763ed4c2a9.js",
      "./apps-query-c58684db6f80.js",
      "./workspace-agent-detail-query-681e725e96bc.js",
      "./read-error-4f7c435c8492.js",
      "./query-f16843bfe7c7.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  ME as n,
  Nin as r,
  Oin as i,
  PE as a,
  Qun as o,
  Rin as s,
  TE as c,
  cfn as l,
  eln as u,
  f7t as d,
  ikt as f,
  mkt as p,
  sfn as m,
  vtt as h,
  wE as g,
  x6 as _,
  y7t as v,
} from "./app-shared-122c56612a72.js";
function y(e) {
  let t = (0, b.c)(7),
    { agentId: i, versionScope: a, onPreviewRun: o } = e,
    c = a === void 0 ? `published` : a,
    l = s(),
    u = v(f),
    [d, p] = (0, x.useState)(!1),
    m = (0, x.useRef)(null),
    h;
  return (
    t[0] !== u ||
    t[1] !== i ||
    t[2] !== l ||
    t[3] !== o ||
    t[4] !== d ||
    t[5] !== c
      ? ((h =
          u == null
            ? null
            : (0, S.jsxs)(S.Fragment, {
                children: [
                  (0, S.jsxs)(n, {
                    ref: m,
                    color: `ghost`,
                    size: `toolbar`,
                    uniform: c === `published`,
                    "aria-haspopup": `dialog`,
                    "aria-expanded": d,
                    "aria-label": l.formatMessage({
                      id: `workspaceAgents.schedules.open`,
                      defaultMessage: `Automations`,
                      description: `Opens a Workspace Agent's scheduled automations`,
                    }),
                    onClick: () => p(!0),
                    children: [
                      (0, S.jsx)(_, {}),
                      c === `draft`
                        ? (0, S.jsx)(r, {
                            id: `workspaceAgents.schedules.open`,
                            defaultMessage: `Automations`,
                            description: `Opens a Workspace Agent's scheduled automations`,
                          })
                        : null,
                    ],
                  }),
                  d
                    ? (0, S.jsx)(
                        C,
                        {
                          accountId: u,
                          agentId: i,
                          versionScope: c,
                          onPreviewRun: o,
                          onClose: () => p(!1),
                          onCloseAutoFocus: () => m.current?.focus(),
                        },
                        `${u}:${i}`,
                      )
                    : null,
                ],
              })),
        (t[0] = u),
        (t[1] = i),
        (t[2] = l),
        (t[3] = o),
        (t[4] = d),
        (t[5] = c),
        (t[6] = h))
      : (h = t[6]),
    h
  );
}
var b, x, S, C;
function w() {
  return (w = e(() => {
    ((b = m()),
      d(),
      (x = l()),
      i(),
      p(),
      a(),
      h(),
      g(),
      (S = u()),
      t(),
      (C = c(
        async () =>
          (
            await o(
              async () => {
                let { WorkspaceAgentSchedulesDialog: e } = await import(
                  `./dialog-96b004994f8d.js`
                );
                return { WorkspaceAgentSchedulesDialog: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                18,
              ]),
              import.meta.url,
            )
          ).WorkspaceAgentSchedulesDialog,
      )));
  }))();
}
export { w as n, y as t };
//# sourceMappingURL=section-a6b923b8e253.js.map
