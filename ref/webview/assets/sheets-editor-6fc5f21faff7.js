import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
import {
  i,
  n as a,
  r as o,
  t as s,
} from "./presence-appearance-539d531b6ac2.js";
import { n as c, t as l } from "./workbook-editor-d1effc4bfff6.js";
function u(e) {
  let t = (0, d.c)(12),
    n,
    r,
    i,
    a;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]))
    : (({
        realtime: a,
        onControllerReady: r,
        onAdditionalUserContextReady: n,
        ...i
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a));
  let c = (0, f.useRef)(null),
    u;
  t[5] !== n || t[6] !== r || t[7] !== a
    ? ((u = (e, t) => {
        let i = r?.(e, t),
          s = n?.(() => {
            let { activeSheetName: t } = e.getState().navigation;
            if (t.length !== 0)
              return `The user's spreadsheet view when they sent this message: ${JSON.stringify({ sheetName: t })}. This is a snapshot at Send, not live view state.`;
          }),
          l =
            a != null && c.current != null
              ? o({
                  host: c.current,
                  realtime: a,
                  documentType: `granola_workbook`,
                  controller: {
                    subscribe: (t) => e.subscribe(t),
                    getLocalPresence: () => {
                      let {
                        navigation: t,
                        selection: n,
                        floating: r,
                      } = e.getState();
                      return t.activeSheetName.length === 0
                        ? null
                        : {
                            document_type: `granola_workbook`,
                            cursor: null,
                            selection: {
                              surface_id: t.activeSheetName,
                              selected_element_ids:
                                r.selectedFloatingElement == null
                                  ? []
                                  : [r.selectedFloatingElement.id],
                              cell_ranges:
                                n.selectionRanges.length === 0
                                  ? [n.selectionRect]
                                  : n.selectionRanges.slice(0, 128),
                            },
                          };
                    },
                    setCollaborator: (t, n) => {
                      let { sessionId: r, displayName: i, selection: a } = t,
                        o = a.selection;
                      if (o?.cell_ranges == null) {
                        e.clearPresenceSelections(r);
                        return;
                      }
                      e.setPresenceSelections(
                        r,
                        o.cell_ranges.map((e, t) => ({
                          sheetName: o.surface_id,
                          rect: e,
                          selectedElementIds:
                            t === 0 ? o.selected_element_ids : [],
                          label: i,
                        })),
                        { kind: `collaborator`, color: n },
                      );
                    },
                    clearCollaborator: (t) => e.clearPresenceSelections(t),
                  },
                })
              : void 0;
        return () => {
          (s?.(), l?.dispose(), i?.());
        };
      }),
      (t[5] = n),
      (t[6] = r),
      (t[7] = a),
      (t[8] = u))
    : (u = t[8]);
  let m;
  return (
    t[9] !== i || t[10] !== u
      ? ((m = (0, p.jsx)(s, {
          ref: c,
          children: (0, p.jsx)(l, { ...i, onControllerReady: u }),
        })),
        (t[9] = i),
        (t[10] = u),
        (t[11] = m))
      : (m = t[11]),
    m
  );
}
var d, f, p;
function m() {
  return (m = e(() => {
    ((d = r()), (f = t()), i(), a(), c(), (p = n()));
  }))();
}
m();
export { u as SheetsEditor };
//# sourceMappingURL=sheets-editor-6fc5f21faff7.js.map
