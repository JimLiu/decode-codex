import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CL as t,
  EL as n,
  Ggn as r,
  SL as i,
  TL as a,
  e_n as o,
  gan as s,
  van as c,
  wL as l,
} from "./app-initial-69cd8dbddec5.js";
function u({
  scope: e,
  revealAndFocus: t = !0,
  backgroundTerminal: n,
  conversationId: r,
  fallbackTitle: i,
  insertPosition: s,
  tabId: u,
}) {
  let f = u ?? a(r, n.id);
  return c(e, d, {
    revealAndFocus: t,
    durableRoute: { kind: l, params: { terminalId: n.id }, payloadVersion: 1 },
    id: f,
    insertPosition: s,
    props: { conversationId: r, hostId: e.get(o), terminalId: n.id },
    title: n.command.length > 0 ? n.command : i,
  });
}
var d;
function f() {
  return (f = e(() => {
    (s(), r(), i(), n(), (d = t({ open: u })));
  }))();
}
export { u as n, f as t };
//# sourceMappingURL=open-local-conversation-background-terminal-tab-d01c9ec06d9d.js.map
