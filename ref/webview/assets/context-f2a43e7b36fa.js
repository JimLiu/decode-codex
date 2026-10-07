import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { C1 as t, x1 as n } from "./app-shared-122c56612a72.js";
import {
  a as r,
  i,
  o as a,
  r as o,
  t as s,
} from "./conversation-markdown-6ab3741039be.js";
var c;
function l() {
  return (l = e(() => {
    c = class {
      remainingChars;
      remainingNodes;
      truncated = !1;
      constructor(e) {
        ((this.remainingChars = Math.max(0, e * 2)),
          (this.remainingNodes = Math.max(1, Math.min(2048, e))));
      }
      fits(e) {
        let t = this.remainingChars;
        return this.visit(e, 0)
          ? !0
          : ((this.remainingChars = t), (this.truncated = !0), !1);
      }
      select(e, t, n = this.remainingNodes) {
        let r = Math.min(e.length, Math.max(0, n)),
          i = Math.ceil(r / 2),
          a = [];
        for (let n = 0; n < r && this.remainingNodes > 0; n++) {
          this.remainingNodes--;
          let o = e[n < i ? n : e.length - r + n];
          t?.(o) !== !1 && a.push(o);
        }
        return ((this.truncated = this.truncated || a.length !== e.length), a);
      }
      visit(e, t) {
        if (this.remainingNodes-- <= 0 || t > 32) return !1;
        if (typeof e == `string`)
          return ((this.remainingChars -= e.length), this.remainingChars >= 0);
        if (typeof e != `object` || !e) return !0;
        if (Array.isArray(e)) {
          for (let n of e) if (!this.visit(n, t + 1)) return !1;
          return !0;
        }
        for (let n in e)
          if (!this.visit(n, t + 1) || !this.visit(e[n], t + 1)) return !1;
        return !0;
      }
    };
  }))();
}
function u({
  cwd: e,
  isBackgroundSubagentsEnabled: n,
  markdownLimit: a,
  projectlessOutputDirectory: s,
  title: l,
  visibleTurnEntries: u,
}) {
  let d = new r(a);
  d.append(o(l, a));
  let f = (r) => {
      let o = new c(a.maxChars),
        l = t(r.turn, r.requests, {
          includeTurnDiff: !1,
          projectionBudget: o,
          isBackgroundSubagentsEnabled: n,
          preserveServerUserMessages: r.preserveServerUserMessages,
        }),
        u = i({
          turn: l,
          cwd: e,
          projectlessOutputDirectory: s,
          markdownLimit: a,
        });
      return o.truncated ? `${u ?? ``}${a.truncationMarker}` : u;
    },
    p = 0;
  for (; p < u.length && !d.truncated; ) {
    let e = f(u[p++]);
    e != null &&
      (d.append(`

`),
      d.append(e));
  }
  if (p < u.length) {
    let e = Math.ceil((a.maxChars - a.truncationMarker.length) / 2),
      t = ``;
    for (let n = u.length - 1; n >= p && t.length < e; n--) {
      let r = f(u[n]);
      r != null && (t = (t.length === 0 ? r : `${r}\n\n${t}`).slice(-e));
    }
    t.length > 0 &&
      (d.append(`

`),
      d.append(t));
  }
  return `${d.toString().trimEnd()}\n`;
}
function d() {
  return (d = e(() => {
    (s(), n(), a(), l());
  }))();
}
d();
export { u as renderConversationContext };
//# sourceMappingURL=context-f2a43e7b36fa.js.map
