import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ME as t,
  Nin as n,
  Oin as r,
  PE as i,
  eln as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
function s(e) {
  let r = (0, u.c)(7),
    { result: i, title: a, onView: o } = e,
    s = l,
    f = c,
    p;
  r[0] === o
    ? (p = r[1])
    : ((p = (e) =>
        (0, d.jsx)(`span`, {
          className: `shrink-0 font-semibold text-secondary`,
          children: (0, d.jsx)(t, {
            color: `ghostMuted`,
            size: `inline`,
            onClick: o,
            children: e,
          }),
        })),
      (r[0] = o),
      (r[1] = p));
  let m = p,
    h;
  return (
    r[2] !== o || r[3] !== i || r[4] !== a || r[5] !== m
      ? ((h = (0, d.jsx)(`div`, {
          className: `my-3 flex w-fit max-w-full items-center gap-1.5 text-sm text-tertiary`,
          children:
            i == null
              ? (0, d.jsx)(n, {
                  id: `chatgptConversations.libraryWritingBlock.createdWithHistorySummaryRow`,
                  defaultMessage: `<label>Created {hasTitle, select, yes {{title}} other {Document}}</label>{hasView, select, yes { <separator>•</separator> <view>View</view>} other {}}`,
                  description: `Summary where a Library writing block was originally created. title is the document's name when available, otherwise Document is shown. The optional View link opens the original saved version in history`,
                  values: {
                    hasTitle: a == null ? `no` : `yes`,
                    title: a ?? ``,
                    hasView: o == null ? `no` : `yes`,
                    label: s,
                    separator: f,
                    view: m,
                  },
                })
              : (0, d.jsx)(n, {
                  id: `chatgptConversations.writingBlock.patch.summaryWithOptionalHistoryRow`,
                  defaultMessage: `<label>{hasSummary, select, yes {{summary}} other {Edited}}</label>{hasView, select, yes { <separator>•</separator> <view>View</view>} other {}}`,
                  description: `Compact status for a successful Library document edit. summary is the tool's description, or Edited is shown when there is no summary. When hasView is yes, the view link opens this edit's saved version in document history. Keep the separator and View link together`,
                  values: {
                    hasSummary: i.summary == null ? `no` : `yes`,
                    summary: i.summary ?? ``,
                    hasView: o == null ? `no` : `yes`,
                    label: s,
                    separator: f,
                    view: m,
                  },
                }),
        })),
        (r[2] = o),
        (r[3] = i),
        (r[4] = a),
        (r[5] = m),
        (r[6] = h))
      : (h = r[6]),
    h
  );
}
function c(e) {
  return (0, d.jsx)(`span`, {
    className: `select-none`,
    "aria-hidden": !0,
    children: e,
  });
}
function l(e) {
  return (0, d.jsx)(`span`, { className: `min-w-0 break-words`, children: e });
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = o()), r(), i(), (d = a()));
  }))();
}
export { f as n, s as t };
//# sourceMappingURL=summary-77a8ff76a235.js.map
