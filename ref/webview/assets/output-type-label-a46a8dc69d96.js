import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  eln as r,
  iT as i,
  mT as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
function s(e) {
  let n = (0, c.c)(9),
    { category: r } = e;
  switch (r) {
    case `document`: {
      let e;
      return (
        n[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, l.jsx)(t, {
              id: `chatgptConversations.summaryPanel.outputs.type.document`,
              defaultMessage: `Doc`,
              description: `Compact trailing type label for a document in the Outputs list, including Google Docs, Word documents, and text files`,
            })),
            (n[0] = e))
          : (e = n[0]),
        e
      );
    }
    case `spreadsheet`: {
      let e;
      return (
        n[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, l.jsx)(t, {
              id: `chatgptConversations.summaryPanel.outputs.type.spreadsheet`,
              defaultMessage: `Sheet`,
              description: `Compact trailing type label for a spreadsheet in the Outputs list, including Google Sheets, Excel, and CSV files`,
            })),
            (n[1] = e))
          : (e = n[1]),
        e
      );
    }
    case `presentation`: {
      let e;
      return (
        n[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, l.jsx)(t, {
              id: `chatgptConversations.summaryPanel.outputs.type.presentation`,
              defaultMessage: `Slides`,
              description: `Compact trailing type label for a slide presentation in the Outputs list, including Google Slides, PowerPoint, and Keynote files`,
            })),
            (n[2] = e))
          : (e = n[2]),
        e
      );
    }
    case `site`: {
      let e;
      return (
        n[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, l.jsx)(t, {
              id: `chatgptConversations.summaryPanel.outputs.type.site`,
              defaultMessage: `Site`,
              description: `Compact trailing type label for a hosted website in the Outputs list`,
            })),
            (n[3] = e))
          : (e = n[3]),
        e
      );
    }
    case `page`: {
      let e;
      return (
        n[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, l.jsx)(t, {
              id: `chatgptConversations.summaryPanel.outputs.type.page`,
              defaultMessage: `Page`,
              description: `Compact trailing type label for a Page in the Outputs list`,
            })),
            (n[4] = e))
          : (e = n[4]),
        e
      );
    }
    case `audio`:
    case `code`:
    case `file`:
    case `html`:
    case `image`:
    case `pdf`: {
      let e;
      n[5] === r ? (e = n[6]) : ((e = a(r)), (n[5] = r), (n[6] = e));
      let i;
      return (
        n[7] === e
          ? (i = n[8])
          : ((i = (0, l.jsx)(t, { ...e })), (n[7] = e), (n[8] = i)),
        i
      );
    }
  }
}
var c, l;
function u() {
  return (u = e(() => {
    ((c = o()), i(), n(), (l = r()));
  }))();
}
export { u as n, s as t };
//# sourceMappingURL=output-type-label-a46a8dc69d96.js.map
