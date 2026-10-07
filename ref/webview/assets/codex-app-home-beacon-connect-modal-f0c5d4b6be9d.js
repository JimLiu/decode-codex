import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  cfn as r,
  eln as i,
  f7t as a,
  m7t as o,
  sfn as s,
} from "./app-shared-122c56612a72.js";
import {
  BB as c,
  CB as l,
  VB as u,
  wB as d,
} from "./app-initial-69cd8dbddec5.js";
import { n as f, r as p } from "./pca-connector-action-5b619dd5f9f5.js";
function m(e) {
  let n = (0, h.c)(16),
    { connectorId: r, onOpenChange: i, pcaResumeTarget: a } = e,
    s = o(t),
    [l, u] = (0, g.useState)(!1),
    { handleAppConnectOAuthStarted: f } = d(),
    m = a == null,
    v;
  n[0] !== a || n[1] !== s
    ? ((v =
        a == null
          ? void 0
          : async () => {
              (u(!0), await p(s, a).finally(() => u(!1)));
            }),
      (n[0] = a),
      (n[1] = s),
      (n[2] = v))
    : (v = n[2]);
  let y;
  n[3] === a
    ? (y = n[4])
    : ((y = () => ({ resumeTarget: a })), (n[3] = a), (n[4] = y));
  let b;
  n[5] === f ? (b = n[6]) : ((b = (e) => f({ ...e })), (n[5] = f), (n[6] = b));
  let x = a != null,
    S;
  return (
    n[7] !== r ||
    n[8] !== l ||
    n[9] !== i ||
    n[10] !== m ||
    n[11] !== v ||
    n[12] !== y ||
    n[13] !== b ||
    n[14] !== x
      ? ((S = (0, _.jsx)(c, {
          allowBrowserFallback: m,
          connectorId: r,
          isCompletingConnection: l,
          onOpenChange: i,
          onConnected: v,
          getOAuthResumeContext: y,
          onOAuthStarted: b,
          waitForConnectedHandler: x,
        })),
        (n[7] = r),
        (n[8] = l),
        (n[9] = i),
        (n[10] = m),
        (n[11] = v),
        (n[12] = y),
        (n[13] = b),
        (n[14] = x),
        (n[15] = S))
      : (S = n[15]),
    S
  );
}
var h, g, _;
function v() {
  return (v = e(() => {
    ((h = s()), a(), (g = r()), u(), l(), f(), n(), (_ = i()));
  }))();
}
v();
export { m as CodexAppHomeBeaconConnectModal };
//# sourceMappingURL=codex-app-home-beacon-connect-modal-f0c5d4b6be9d.js.map
