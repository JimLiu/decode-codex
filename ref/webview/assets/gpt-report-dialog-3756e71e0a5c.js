import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  GJt as n,
  Gvt as r,
  KJt as i,
  Nin as a,
  Oin as o,
  eln as s,
  f7t as c,
  ikt as l,
  m7t as u,
  mkt as d,
  sfn as f,
  y7t as p,
} from "./app-shared-122c56612a72.js";
import { n as m, t as h } from "./report-dialog-4e05cdbf5f1f.js";
function g(e) {
  let r = (0, v.c)(6),
    { accountId: i, resource: o, onClose: s } = e,
    c = u(n),
    d = p(l),
    f;
  return (
    r[0] !== i || r[1] !== d || r[2] !== s || r[3] !== o || r[4] !== c
      ? ((f =
          d === i
            ? (0, y.jsx)(
                h,
                {
                  onClose: s,
                  queryKey: [`gpt-report-reasons`, i],
                  loadReasons: _,
                  submitReport: async (e) => {
                    let { reason: n, details: r } = e;
                    if (c.get(l) !== i) {
                      s();
                      return;
                    }
                    await t.safePost(`/report_flow/report`, {
                      requestBody: {
                        entity_id: o.gizmo.id,
                        entity_type: `gizmo`,
                        product_area: `gpts`,
                        reason: { id: n.id, details: r },
                        additional_fields_values: {},
                      },
                    });
                  },
                  title: (0, y.jsx)(a, {
                    id: `chatgptConversations.gpts.report.title`,
                    defaultMessage: `Report {gptName}`,
                    description: `Title of the reporting dialog for a GPT; gptName is its display name`,
                    values: { gptName: o.gizmo.display.name },
                  }),
                },
                o.gizmo.id,
              )
            : null),
        (r[0] = i),
        (r[1] = d),
        (r[2] = s),
        (r[3] = o),
        (r[4] = c),
        (r[5] = f))
      : (f = r[5]),
    f
  );
}
function _() {
  return t.safeGet(`/report_flow/reasons/{entity_type}`, {
    parameters: { path: { entity_type: `gizmo` } },
  });
}
var v, y;
function b() {
  return (b = e(() => {
    ((v = f()), c(), o(), d(), m(), i(), r(), (y = s()));
  }))();
}
b();
export { g as GptReportDialog };
//# sourceMappingURL=gpt-report-dialog-3756e71e0a5c.js.map
