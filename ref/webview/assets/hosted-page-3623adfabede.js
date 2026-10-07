import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FG as t,
  ME as n,
  Nin as r,
  Oin as i,
  PE as a,
  PG as o,
  Pkt as s,
  RW as c,
  Rin as l,
  cfn as u,
  eln as d,
  jkt as f,
  sfn as p,
  zW as m,
} from "./app-shared-122c56612a72.js";
import {
  JB as h,
  YB as g,
  gD as _,
  hD as v,
  mD as y,
  pD as b,
} from "./app-initial-69cd8dbddec5.js";
import { n as x, t as S } from "./page-layout-6151cc34cfc5.js";
function C() {
  let e = (0, N.c)(8),
    n = t(),
    [r, i] = (0, P.useState)(),
    a;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = () => {
        let e;
        return () => {
          (e === void 0 && (e = y(new URL(window.location.href), T)), i(e));
        };
      }),
      (e[0] = a))
    : (a = e[0]);
  let [o] = (0, P.useState)(a),
    s;
  if (!n.isLoading) {
    let t;
    (e[1] !== n.accountId || e[2] !== n.authMethod || e[3] !== n.userId
      ? ((t =
          n.authMethod === `chatgpt` && n.userId && n.accountId
            ? { userId: n.userId, accountId: n.accountId }
            : null),
        (e[1] = n.accountId),
        (e[2] = n.authMethod),
        (e[3] = n.userId),
        (e[4] = t))
      : (t = e[4]),
      (s = t));
  }
  let c;
  return (
    e[5] !== s || e[6] !== r
      ? ((c = (0, F.jsx)(`div`, {
          ref: o,
          className: `h-full`,
          children: (0, F.jsx)(E, {
            entry: r,
            browserActor: s,
            getBrowserActor: M,
            navigate: w,
          }),
        })),
        (e[5] = s),
        (e[6] = r),
        (e[7] = c))
      : (c = e[7]),
    c
  );
}
function w(e) {
  return window.location.replace(e);
}
function T(e) {
  return window.history.replaceState(window.history.state, ``, e);
}
function E(e) {
  let t = (0, N.c)(11),
    n,
    i;
  t[0] === e
    ? ((n = t[1]), (i = t[2]))
    : (({ entry: n, ...i } = e), (t[0] = e), (t[1] = n), (t[2] = i));
  let a;
  if (n === void 0) {
    let e;
    (t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, F.jsx)(A, { status: `loading` })), (t[3] = e))
      : (e = t[3]),
      (a = e));
  } else if (n == null) {
    let e;
    (t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, F.jsx)(A, { status: `unavailable` })), (t[4] = e))
      : (e = t[4]),
      (a = e));
  } else {
    let e;
    (t[5] !== n || t[6] !== i
      ? ((e = (0, F.jsx)(k, { ...i, entry: n }, n.requestId)),
        (t[5] = n),
        (t[6] = i),
        (t[7] = e))
      : (e = t[7]),
      (a = e));
  }
  let o;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, F.jsx)(r, {
        id: `beacons.connectApp.icloud.hosted.title`,
        defaultMessage: `Connect iCloud`,
        description: `Page heading in the authenticated webview embedded in ChatGPT on iOS or Android to connect iCloud Mail or Calendar. The form names the specific service. Preserve Apple’s product name.`,
      })),
      (t[8] = o))
    : (o = t[8]);
  let s;
  return (
    t[9] === a
      ? (s = t[10])
      : ((s = (0, F.jsx)(S, {
          presentation: `dialog`,
          showFooter: !1,
          title: o,
          children: a,
        })),
        (t[9] = a),
        (t[10] = s)),
    s
  );
}
function D() {
  let e = (0, N.c)(2),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = (0, F.jsx)(r, {
        id: `beacons.connectApp.icloud.hosted.completion.title`,
        defaultMessage: `Return to ChatGPT`,
        description: `Heading on the fallback screen if the embedded mobile iCloud setup completed or was cancelled but the app did not intercept the return. It does not imply the connection succeeded.`,
      })),
      (e[0] = t))
    : (t = e[0]);
  let n;
  return (
    e[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, F.jsx)(S, {
          showFooter: !1,
          title: t,
          children: (0, F.jsx)(`div`, {
            ref: O,
            children: (0, F.jsx)(A, { status: `finished` }),
          }),
        })),
        (e[1] = n))
      : (n = e[1]),
    n
  );
}
function O(e) {
  e && window.history.replaceState(window.history.state, ``, b);
}
function k(e) {
  let t = (0, N.c)(35),
    { entry: n, browserActor: r, getBrowserActor: i, navigate: a } = e,
    o = l(),
    [s] = (0, P.useState)(i),
    u = (0, P.useRef)(!1),
    [d, f] = (0, P.useState)(!1),
    [p, m] = (0, P.useState)(!1);
  !p && r !== void 0 && !j(s, r) && m(!0);
  let g;
  t[0] !== i || t[1] !== s || t[2] !== p
    ? ((g = () => (p ? !1 : j(s, i()) ? !0 : (m(!0), !1))),
      (t[0] = i),
      (t[1] = s),
      (t[2] = p),
      (t[3] = g))
    : (g = t[3]);
  let _ = g,
    y;
  t[4] !== n || t[5] !== a || t[6] !== _
    ? ((y = (e, t) => {
        if (u.current || !_()) return;
        let r;
        if (e === `connected`) {
          if (t == null) return;
          r = v(n, { status: e, connectorId: n.connectorId, linkId: t });
        } else r = v(n, { status: e });
        r != null && ((u.current = !0), f(!0), a(r));
      }),
      (t[4] = n),
      (t[5] = a),
      (t[6] = _),
      (t[7] = y))
    : (y = t[7]);
  let b = y,
    x;
  t[8] === n.connectorId
    ? (x = t[9])
    : ((x = c(n.connectorId)), (t[8] = n.connectorId), (t[9] = x));
  let S = x,
    C;
  if (d) {
    let e;
    (t[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, F.jsx)(A, { status: `finished` })), (t[10] = e))
      : (e = t[10]),
      (C = e));
  } else if (p) {
    let e;
    (t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, F.jsx)(A, { status: `unavailable` })), (t[11] = e))
      : (e = t[11]),
      (C = e));
  } else if (r === void 0) {
    let e;
    (t[12] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, F.jsx)(A, { status: `loading` })), (t[12] = e))
      : (e = t[12]),
      (C = e));
  } else if (!j(s, r)) {
    let e;
    (t[13] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, F.jsx)(A, { status: `unavailable` })), (t[13] = e))
      : (e = t[13]),
      (C = e));
  } else if (S == null) {
    let e;
    (t[14] === b
      ? (e = t[15])
      : ((e = (0, F.jsx)(A, {
          status: `unavailable`,
          onReturn: () => b(`unavailable`),
        })),
        (t[14] = b),
        (t[15] = e)),
      (C = e));
  } else {
    let e;
    t[16] !== o || t[17] !== S
      ? ((e =
          S === `mail`
            ? o.formatMessage({
                id: `beacons.connectApp.icloud.hosted.appName.mail`,
                defaultMessage: `iCloud Mail for ChatGPT`,
                description: `Name of the iCloud Mail for ChatGPT integration in the connection disclosure inside the mobile app's hosted setup. Preserve the iCloud Mail and ChatGPT brand names.`,
              })
            : o.formatMessage({
                id: `beacons.connectApp.icloud.hosted.appName.calendar`,
                defaultMessage: `iCloud Calendar for ChatGPT`,
                description: `Name of the iCloud Calendar for ChatGPT integration in the connection disclosure inside the mobile app's hosted setup. Preserve the iCloud Calendar and ChatGPT brand names.`,
              })),
        (t[16] = o),
        (t[17] = S),
        (t[18] = e))
      : (e = t[18]);
    let r;
    t[19] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = []), (t[19] = r))
      : (r = t[19]);
    let i;
    t[20] !== n.connectorId || t[21] !== e
      ? ((i = {
          id: n.connectorId,
          name: e,
          appMetadata: null,
          branding: null,
          description: null,
          distributionChannel: null,
          installUrl: null,
          isAccessible: !1,
          isEnabled: !1,
          labels: null,
          logoUrl: null,
          logoUrlDark: null,
          iconAssets: null,
          iconDarkAssets: null,
          pluginDisplayNames: r,
        }),
        (t[20] = n.connectorId),
        (t[21] = e),
        (t[22] = i))
      : (i = t[22]);
    let a;
    t[23] === _
      ? (a = t[24])
      : ((a = async () => _()), (t[23] = _), (t[24] = a));
    let s = n.selectedLinkId != null,
      c,
      l;
    t[25] === b
      ? ((c = t[26]), (l = t[27]))
      : ((l = (e) => {
          e || b(`cancelled`);
        }),
        (c = (e) => b(`connected`, e)),
        (t[25] = b),
        (t[26] = c),
        (t[27] = l));
    let u;
    (t[28] !== n.selectedLinkId ||
    t[29] !== c ||
    t[30] !== i ||
    t[31] !== a ||
    t[32] !== s ||
    t[33] !== l
      ? ((u = (0, F.jsx)(h, {
          app: i,
          beforeConnect: a,
          skipAppSpecificPasswordDisclosure: !0,
          isReconnecting: s,
          reauthLinkId: n.selectedLinkId,
          postConnectSource: null,
          showResultToasts: !1,
          onOpenChange: l,
          onConnected: c,
        })),
        (t[28] = n.selectedLinkId),
        (t[29] = c),
        (t[30] = i),
        (t[31] = a),
        (t[32] = s),
        (t[33] = l),
        (t[34] = u))
      : (u = t[34]),
      (C = u));
  }
  return C;
}
function A(e) {
  let t = (0, N.c)(10),
    { status: i, onReturn: a } = e,
    o;
  if (i === `loading`) {
    let e;
    (t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, F.jsx)(r, {
          id: `beacons.connectApp.icloud.hosted.loading`,
          defaultMessage: `Checking your ChatGPT account…`,
          description: `Short status on the browser page opened by the ChatGPT mobile app before the user may enter their iCloud credentials. The page is waiting for the existing ChatGPT browser session.`,
        })),
        (t[0] = e))
      : (e = t[0]),
      (o = e));
  } else if (i === `unavailable`) {
    let e;
    (t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, F.jsx)(r, {
          id: `beacons.connectApp.icloud.hosted.unavailable`,
          defaultMessage: `This connection can’t continue. Return to the ChatGPT app and try again.`,
          description: `Safe error on the browser page opened from ChatGPT mobile to connect iCloud when the request is invalid, the ChatGPT account changes, or this connection is unavailable. Ask the user to restart from the ChatGPT mobile app without identifying either account.`,
        })),
        (t[1] = e))
      : (e = t[1]),
      (o = e));
  } else {
    let e;
    (t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, F.jsx)(r, {
          id: `beacons.connectApp.icloud.hosted.finished`,
          defaultMessage: `Return to the ChatGPT app to continue.`,
          description: `Status remaining in the browser after an iCloud connection from the ChatGPT mobile app was completed or cancelled and the embedded webview attempted to return control to that app. It does not say the connection succeeded.`,
        })),
        (t[2] = e))
      : (e = t[2]),
      (o = e));
  }
  let s;
  t[3] === o
    ? (s = t[4])
    : ((s = (0, F.jsx)(`p`, { "aria-live": `polite`, children: o })),
      (t[3] = o),
      (t[4] = s));
  let c;
  t[5] === a
    ? (c = t[6])
    : ((c = a
        ? (0, F.jsx)(n, {
            color: `secondary`,
            onClick: a,
            children: (0, F.jsx)(r, {
              id: `beacons.connectApp.icloud.hosted.returnButton`,
              defaultMessage: `Return to the ChatGPT app`,
              description: `Button on the browser page opened from the ChatGPT mobile app when an authenticated iCloud connection request is unavailable. It returns control to the mobile app without reporting success.`,
            }),
          })
        : null),
      (t[5] = a),
      (t[6] = c));
  let l;
  return (
    t[7] !== s || t[8] !== c
      ? ((l = (0, F.jsxs)(F.Fragment, { children: [s, c] })),
        (t[7] = s),
        (t[8] = c),
        (t[9] = l))
      : (l = t[9]),
    l
  );
}
function j(e, t) {
  return (
    e != null &&
    t != null &&
    e.userId === t.userId &&
    e.accountId === t.accountId
  );
}
function M() {
  let e = f();
  return e?.userId && e.accountId
    ? { userId: e.userId, accountId: e.accountId }
    : null;
}
var N, P, F;
function I() {
  return (I = e(() => {
    ((N = p()), (P = u()), i(), s(), o(), a(), g(), x(), m(), _(), (F = d()));
  }))();
}
I();
export { D as ICloudHostedCompletionPage, C as ICloudHostedPage };
//# sourceMappingURL=hosted-page-3623adfabede.js.map
