import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hdn as t,
  Ldn as n,
  Ndn as r,
  Odn as i,
  Sdn as a,
  Tdn as o,
  Vdn as s,
  fIt as c,
  gIt as l,
  pIt as u,
  udn as d,
} from "./app-shared-122c56612a72.js";
var f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (l(),
      d(),
      (f = `__codex_visualization_annotations__`),
      (p = t()
        .min(1)
        .max(80)
        .refine(
          (e) => !/\p{Surrogate}/u.test(e),
          `Annotation IDs must be well-formed Unicode`,
        )),
      (m = s({
        id: p,
        label: c,
        selector: t().min(1).max(1024),
        tagName: t().regex(/^[a-z][a-z0-9-]{0,79}$/),
        visible: o().optional(),
        rect: s({
          x: n(),
          y: n(),
          width: n().nonnegative(),
          height: n().nonnegative(),
        }),
      })),
      (h = s({
        registrationId: p,
        annotationControls: u.refine(
          (e) => JSON.stringify(e).length <= 16384,
          `Annotation controls exceed the maximum size`,
        ),
        targets: a(m).min(1).max(128),
      })),
      (g = s({
        carousel: n().int().nonnegative().max(31),
        label: t().max(256).optional(),
        variant: t().min(1).max(256),
      })),
      (_ = i(`type`, [
        h.extend({ type: r(`register`) }),
        h.extend({ type: r(`update`) }),
        s({ type: r(`select`), registrationId: p, targetId: p }),
        s({ type: r(`dispose`), registrationId: p }),
        s({ type: r(`escape`) }),
        s({ type: r(`variants`), selectedVariants: a(g).max(32) }),
      ]).superRefine((e, t) => {
        if (e.type !== `register` && e.type !== `update`) return;
        let n = new Set();
        for (let [r, i] of e.targets.entries())
          (n.has(i.id) &&
            t.addIssue({
              code: `custom`,
              message: `Annotation target IDs must be unique`,
              path: [`targets`, r, `id`],
            }),
            n.add(i.id));
      })));
  }))();
}
export { v as n, _ as r, f as t };
//# sourceMappingURL=protocol-b39afd30164c.js.map
