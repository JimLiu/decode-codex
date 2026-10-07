import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ev as t,
  Zv as n,
  cfn as r,
  eln as i,
  sfn as a,
} from "./app-shared-122c56612a72.js";
import { i as o, n as s, t as c } from "./workbook-panel-8dbc2c4f0489.js";
import {
  I$t as l,
  L$t as u,
  YH as d,
  ZH as f,
} from "./app-initial-69cd8dbddec5.js";
import { Un as p, Wn as m } from "./spreadsheet-d74081890a07.js";
import { n as h, t as g } from "./annotation-mode-icon-775f8ddb5895.js";
import { n as _, t as v } from "./presentation-icons-40db1343f0de.js";
import { n as y, t as b } from "./walnut-reader-fa5b45b33919.js";
import {
  a as x,
  i as S,
  n as C,
  o as w,
  r as T,
  t as E,
} from "./view-only-header-a9760ab81459.js";
function D(e) {
  let t = (0, k.c)(23),
    r,
    i,
    a,
    s,
    u;
  t[0] === e
    ? ((r = t[1]), (i = t[2]), (a = t[3]), (s = t[4]), (u = t[5]))
    : (({
        renderHeaderObserver: s,
        renderArtifactHeader: a,
        onControllerReady: r,
        viewOnly: u,
        ...i
      } = e),
      (t[0] = e),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a),
      (t[4] = s),
      (t[5] = u));
  let f = u !== void 0 && u,
    m;
  t[6] === f ? (m = t[7]) : ((m = d(f)), (t[6] = f), (t[7] = m));
  let h = m,
    g = (0, A.useRef)(null),
    [v, y] = (0, A.useState)(null),
    S;
  t[8] === h.collaboration
    ? (S = t[9])
    : ((S = (e) =>
        h.collaboration
          ? (0, j.jsx)(T, { controls: e, editorElement: g })
          : null),
      (t[8] = h.collaboration),
      (t[9] = S));
  let C;
  t[10] === r
    ? (C = t[11])
    : ((C = (e, t) => {
        y(e);
        let n = r?.(e, t);
        return () => {
          (y((t) => (t === e ? null : t)), n?.());
        };
      }),
      (t[10] = r),
      (t[11] = C));
  let w;
  t[12] !== h.export ||
  t[13] !== i.title ||
  t[14] !== v ||
  t[15] !== a ||
  t[16] !== s
    ? ((w = (e) =>
        h.export
          ? (0, j.jsx)(l, {
              documentType: `granola_workbook`,
              title: i.title ?? ``,
              children: (t) => {
                let { title: n } = t;
                return (0, j.jsxs)(j.Fragment, {
                  children: [
                    s?.(e),
                    (0, j.jsx)(x, {
                      kind: `spreadsheet`,
                      renderHeader: a,
                      controls: e,
                      title: n,
                      exportReady: v != null,
                      exportFile: async () => {
                        if (v == null)
                          throw Error(`Spreadsheet editor is unavailable`);
                        let [e, t] = await Promise.all([o(v), b()]),
                          n = t.XlsxExport.ExportProtoToXlsx(
                            p.encode(e).finish(),
                          );
                        if (n.length === 0)
                          throw Error(`Walnut XLSX export produced no bytes`);
                        return n;
                      },
                    }),
                  ],
                });
              },
            })
          : (0, j.jsx)(E, { controls: e, title: i.title ?? `` })),
      (t[12] = h.export),
      (t[13] = i.title),
      (t[14] = v),
      (t[15] = a),
      (t[16] = s),
      (t[17] = w))
    : (w = t[17]);
  let D;
  return (
    t[18] !== i || t[19] !== S || t[20] !== C || t[21] !== w
      ? ((D = (0, j.jsx)(`div`, {
          ref: g,
          className: `h-full min-h-0`,
          children: (0, j.jsx)(c, {
            ...i,
            supportsExtendedChartTypes: !0,
            renderDrawingToolCommands: S,
            onControllerReady: C,
            headerEditingIcons: _,
            headerAnnotationIcon: O,
            initialWorkbookProto: M,
            manualEditUiEnabled: i.isEditing,
            renderHeader: w,
            renderHeaderZoomControl: n,
          }),
        })),
        (t[18] = i),
        (t[19] = S),
        (t[20] = C),
        (t[21] = w),
        (t[22] = D))
      : (D = t[22]),
    D
  );
}
function O(e) {
  return (0, j.jsx)(g, { active: e });
}
var k, A, j, M;
function N() {
  return (N = e(() => {
    ((k = a()),
      m(),
      (A = r()),
      s(),
      v(),
      y(),
      h(),
      f(),
      u(),
      t(),
      w(),
      S(),
      C(),
      (j = i()),
      (M = p.fromPartial({})));
  }))();
}
export { N as n, D as t };
//# sourceMappingURL=workbook-editor-d1effc4bfff6.js.map
