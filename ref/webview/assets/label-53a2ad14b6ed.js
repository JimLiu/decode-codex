import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  _7t as r,
  eln as i,
  f7t as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
import { Fhn as s } from "./app-initial-69cd8dbddec5.js";
import { i as c, t as l } from "./state-27db385514c4.js";
function u(e) {
  let n = (0, f.c)(6),
    { ownerName: r, mention: i } = e,
    a = i !== void 0 && i,
    o;
  n[0] === r
    ? (o = n[1])
    : ((o = r?.trim().split(/\s+/u)[0]), (n[0] = r), (n[1] = o));
  let s = o,
    c = !!s,
    l;
  return (
    n[2] !== s || n[3] !== a || n[4] !== c
      ? ((l = (0, p.jsx)(t, {
          id: `codex.page.dot.ownerLabel.productName`,
          defaultMessage: `{mention, select, true {@} other {}}{hasOwner, select, true {{name}’s {dot}} other {{dot}}}`,
          description: `Shared Page label for a dot, an always-on agent, using the responsible person's first name when known. dot is a common noun for the agent and must remain untranslated. Mention labels start with @. Never use the agent's private nickname.`,
          values: { mention: a, hasOwner: c, name: s, dot: `dot` },
        })),
        (n[2] = s),
        (n[3] = a),
        (n[4] = c),
        (n[5] = l))
      : (l = n[5]),
    l
  );
}
function d(e) {
  let n = (0, f.c)(9),
    { owner: i, ownerName: a, viewer: o, orbit: s } = e,
    l = r(c, i) ?? a,
    d;
  n[0] !== l || n[1] !== i
    ? ((d = l === i ? void 0 : l?.trim().split(/\s+/u)[0]),
      (n[0] = l),
      (n[1] = i),
      (n[2] = d))
    : (d = n[2]);
  let m = d;
  if (s != null) {
    let e;
    return (
      n[3] === m
        ? (e = n[4])
        : ((e = (0, p.jsx)(u, { ownerName: m, mention: !0 })),
          (n[3] = m),
          (n[4] = e)),
      e
    );
  }
  let h;
  return (
    n[5] !== m || n[6] !== i || n[7] !== o
      ? ((h =
          i === o || !m
            ? (0, p.jsx)(t, {
                id: `codex.page.taskMention.selfLabel`,
                defaultMessage: `@ChatGPT`,
                description: `ChatGPT task mention shown to its owner or when the owner’s name is unavailable; keep the product name`,
              })
            : (0, p.jsx)(t, {
                id: `codex.page.taskMention.ownerLabel`,
                defaultMessage: `@{name}’s ChatGPT`,
                description: `ChatGPT task mention shown to someone other than its owner, using the owner's first name`,
                values: { name: m },
              })),
        (n[5] = m),
        (n[6] = i),
        (n[7] = o),
        (n[8] = h))
      : (h = n[8]),
    h
  );
}
var f, p;
function m() {
  return (m = e(() => {
    ((f = o()), a(), n(), s(), l(), (p = i()));
  }))();
}
export { d as n, m as r, u as t };
//# sourceMappingURL=label-53a2ad14b6ed.js.map
