import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e) {
  let t = new Set(),
    n = [e],
    r = new Set();
  for (; n.length > 0; ) {
    let i = n.pop();
    if (!(typeof i != `object` || !i || i instanceof Uint8Array || r.has(i))) {
      if ((r.add(i), Array.isArray(i))) {
        for (let e of i) n.push(e);
        continue;
      }
      for (let [r, a] of Object.entries(i))
        (i !== e || r !== `images`) &&
          ((r === `imageReference` || r === `previewImageReference`) &&
            typeof a == `object` &&
            a &&
            `id` in a &&
            typeof a.id == `string` &&
            a.id.length > 0 &&
            t.add(a.id),
          n.push(a));
    }
  }
  return t;
}
function n() {
  return (n = e(() => {}))();
}
export { n, t };
//# sourceMappingURL=artifact-session-image-references-bd448f94ed2c.js.map
