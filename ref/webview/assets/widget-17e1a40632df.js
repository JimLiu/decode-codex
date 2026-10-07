import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hdn as t,
  Rdn as n,
  Sdn as r,
  eln as i,
  f7t as a,
  sfn as o,
  udn as s,
  y7t as c,
} from "./app-shared-122c56612a72.js";
import { lb as l, ob as u } from "./app-primary-1a9a7a89414a.js";
import { n as d, t as f } from "./suggestions-e6133748b1fc.js";
function p(e) {
  let t = (0, g.c)(27),
    { widgetState: n, turnContext: r } = e,
    i = c(l),
    a,
    o,
    s,
    u,
    d,
    p,
    v,
    b,
    x,
    S,
    C,
    w;
  if (t[0] !== i || t[1] !== r || t[2] !== n) {
    u = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = y.safeParse(n);
      if (i == null || !e.success || r == null) {
        u = null;
        break bb0;
      }
      if (r.isReadOnly || r.isTemporaryChat) {
        u = null;
        break bb0;
      }
      ((a = f),
        (o = `${i.accountId}:${i.userId}`),
        (d = i),
        (p = void 0),
        (v = e.data.experience_id),
        (b = e.data.title),
        (x = null),
        (S = null),
        (C = !0),
        (w = e.data.plugins.map(h)),
        (s = e.data.additional_plugins.map(m)));
    }
    ((t[0] = i),
      (t[1] = r),
      (t[2] = n),
      (t[3] = a),
      (t[4] = o),
      (t[5] = s),
      (t[6] = u),
      (t[7] = d),
      (t[8] = p),
      (t[9] = v),
      (t[10] = b),
      (t[11] = x),
      (t[12] = S),
      (t[13] = C),
      (t[14] = w));
  } else
    ((a = t[3]),
      (o = t[4]),
      (s = t[5]),
      (u = t[6]),
      (d = t[7]),
      (p = t[8]),
      (v = t[9]),
      (b = t[10]),
      (x = t[11]),
      (S = t[12]),
      (C = t[13]),
      (w = t[14]));
  if (u !== Symbol.for(`react.early_return_sentinel`)) return u;
  let T;
  return (
    t[15] !== a ||
    t[16] !== o ||
    t[17] !== s ||
    t[18] !== d ||
    t[19] !== p ||
    t[20] !== v ||
    t[21] !== b ||
    t[22] !== x ||
    t[23] !== S ||
    t[24] !== C ||
    t[25] !== w
      ? ((T = (0, _.jsx)(
          a,
          {
            identity: d,
            sourceAttributionId: p,
            experienceId: v,
            title: b,
            roleLabel: x,
            roleId: S,
            fixedSuggestions: C,
            suggestions: w,
            additionalSuggestions: s,
          },
          o,
        )),
        (t[15] = a),
        (t[16] = o),
        (t[17] = s),
        (t[18] = d),
        (t[19] = p),
        (t[20] = v),
        (t[21] = b),
        (t[22] = x),
        (t[23] = S),
        (t[24] = C),
        (t[25] = w),
        (t[26] = T))
      : (T = t[26]),
    T
  );
}
function m(e) {
  return { id: e.id, name: e.label };
}
function h(e) {
  return { id: e.id, name: e.label, description: e.description ?? void 0 };
}
var g, _, v, y;
function b() {
  return (b = e(() => {
    ((g = o()),
      a(),
      s(),
      u(),
      d(),
      (_ = i()),
      (v = n({ id: t().min(1), label: t(), description: t().nullish() })),
      (y = n({
        title: t(),
        plugins: r(v),
        additional_plugins: r(v).default([]),
        experience_id: t().optional(),
      })));
  }))();
}
b();
export { p as WorkOnboardingPluginWidget };
//# sourceMappingURL=widget-17e1a40632df.js.map
