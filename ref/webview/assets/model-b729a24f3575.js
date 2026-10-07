import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ER_DIAGRAM_RELATIONAL_TABLES`),
      (n = `er-diagram-relational-tables-v1`),
      (r = {
        relationship_kind: {
          kind: `enum`,
          defaultValue: `one-to-many`,
          allowedValues: [`one-to-one`, `one-to-many`, `many-to-many`],
        },
        include_relationship_attribute: { kind: `boolean`, defaultValue: !0 },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v;
function y() {
  return (y = e(() => {
    (a(),
      (o = i.parameters.relationship_kind),
      (s = i.parameters.include_relationship_attribute),
      (c = o.allowedValues),
      (l = o.defaultValue),
      (u = {
        relationship_kind: l,
        include_relationship_attribute: s.defaultValue,
        mappingStage: 2,
      }),
      (d = (e) => c.some((t) => t === e)),
      (f = (e) =>
        typeof e != `number` || !Number.isFinite(e)
          ? u.mappingStage
          : Math.min(2, Math.max(0, Math.round(e)))),
      (p = (e) => ({
        relationship_kind: d(e.relationship_kind) ? e.relationship_kind : l,
        include_relationship_attribute:
          typeof e.include_relationship_attribute == `boolean`
            ? e.include_relationship_attribute
            : s.defaultValue,
        mappingStage: f(e.mappingStage),
      })),
      (m = [
        { name: `inst_id`, badges: [`PK`], mapped: !1 },
        { name: `name`, badges: [], mapped: !1 },
      ]),
      (h = [
        { name: `course_id`, badges: [`PK`], mapped: !1 },
        { name: `title`, badges: [], mapped: !1 },
      ]),
      (g = (e) => (e ? [{ name: `assigned_on`, badges: [], mapped: !0 }] : [])),
      (_ = (e) => {
        if (e.mappingStage === 0) return [];
        let t = {
            name: `Instructor`,
            columns: m,
            compositeKey: !1,
            junction: !1,
          },
          n = { name: `Course`, columns: h, compositeKey: !1, junction: !1 };
        return e.mappingStage === 1
          ? [t, n]
          : e.relationship_kind === `many-to-many`
            ? [
                t,
                n,
                {
                  name: `Teaches`,
                  columns: [
                    { name: `inst_id`, badges: [`PK`, `FK`], mapped: !0 },
                    { name: `course_id`, badges: [`PK`, `FK`], mapped: !0 },
                    ...g(e.include_relationship_attribute),
                  ],
                  compositeKey: !0,
                  junction: !0,
                },
              ]
            : [
                t,
                {
                  ...n,
                  columns: [
                    ...h,
                    {
                      name: `inst_id`,
                      badges:
                        e.relationship_kind === `one-to-one`
                          ? [`FK`, `UNIQUE`]
                          : [`FK`],
                      mapped: !0,
                    },
                    ...g(e.include_relationship_attribute),
                  ],
                },
              ];
      }),
      (v = (e) =>
        e === `one-to-one`
          ? [`1`, `1`]
          : e === `one-to-many`
            ? [`1`, `N`]
            : [`M`, `N`]));
  }))();
}
export {
  v as a,
  a as c,
  _ as i,
  i as l,
  l as n,
  y as o,
  c as r,
  p as s,
  u as t,
};
//# sourceMappingURL=model-b729a24f3575.js.map
