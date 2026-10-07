import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ev as t,
  Nin as n,
  Oin as r,
  _7t as i,
  cx as a,
  eln as o,
  ex as s,
  f7t as c,
  nx as l,
  ny as u,
  sfn as d,
} from "./app-shared-122c56612a72.js";
import {
  bHt as f,
  ban as p,
  fGt as m,
  gan as h,
  pGt as g,
  xHt as _,
} from "./app-initial-69cd8dbddec5.js";
function v(e) {
  let t = (0, y.c)(16),
    {
      onPanelElementChange: r,
      onClose: o,
      onOpenInApp: c,
      openInAppName: d,
      renderSlots: h,
      tabId: g,
    } = e,
    _ = i(p.presentedTabById$, g),
    v;
  t[0] !== c || t[1] !== d
    ? ((v =
        c == null
          ? null
          : (0, b.jsx)(s, {
              onClick: c,
              children: d?.trim()
                ? (0, b.jsx)(n, {
                    id: `mcpApp.openInNamedApp`,
                    defaultMessage: `Open in {app}`,
                    description: `Short button label in an expanded third-party app widget's header in ChatGPT. Opens the app's website in a new browser tab so the user can continue the current view there. {app} is the nonempty app name, such as Instacart; preserve its branding.`,
                    values: { app: d },
                  })
                : (0, b.jsx)(n, {
                    id: `mcpApp.openInApp`,
                    defaultMessage: `Open in app`,
                    description: `Short button label in an expanded third-party app widget's header in ChatGPT. Opens the app's website in a new browser tab so the user can continue the current view there.`,
                  }),
            })),
      (t[0] = c),
      (t[1] = d),
      (t[2] = v))
    : (v = t[2]);
  let x = v,
    S;
  t[3] === x
    ? (S = t[4])
    : ((S = p.singleTab
        ? null
        : (0, b.jsx)(f.RightPanelTabListAfter, { children: x })),
      (t[3] = x),
      (t[4] = S));
  let C;
  if (t[5] !== o || t[6] !== r || t[7] !== x || t[8] !== h || t[9] !== _) {
    let e;
    (t[11] === r
      ? (e = t[12])
      : ((e = (0, b.jsx)(`div`, {
          className: `relative h-full min-h-0`,
          children: (0, b.jsx)(`div`, {
            ref: r,
            "data-mcp-app-side-panel-frame-container": `true`,
            className: `h-full min-h-0 w-full`,
          }),
        })),
        (t[11] = r),
        (t[12] = e)),
      (C = h({
        headerRows: p.singleTab
          ? [
              {
                id: `mcp-app-header`,
                height: `content`,
                divider: !0,
                content: (0, b.jsx)(u, {
                  leading: [
                    {
                      id: `title`,
                      allowShrink: !0,
                      content:
                        _ == null
                          ? null
                          : (0, b.jsx)(a, { title: _.title, icon: _.icon }),
                    },
                  ],
                  trailing: [
                    { id: `open-in-app`, content: x },
                    {
                      id: `full-width`,
                      content: (0, b.jsx)(m, { appearance: `viewer` }),
                    },
                    { id: `close`, content: (0, b.jsx)(l, { onClick: o }) },
                  ],
                }),
              },
            ]
          : [],
        content: e,
      })),
      (t[5] = o),
      (t[6] = r),
      (t[7] = x),
      (t[8] = h),
      (t[9] = _),
      (t[10] = C));
  } else C = t[10];
  let w;
  return (
    t[13] !== S || t[14] !== C
      ? ((w = (0, b.jsxs)(b.Fragment, { children: [S, C] })),
        (t[13] = S),
        (t[14] = C),
        (t[15] = w))
      : (w = t[15]),
    w
  );
}
var y, b;
function x() {
  return (x = e(() => {
    ((y = d()), c(), r(), _(), g(), h(), t(), (b = o()));
  }))();
}
x();
export { v as McpAppThreadSidePanelTab };
//# sourceMappingURL=thread-mcp-app-side-panel-tab-b8de52889dc2.js.map
