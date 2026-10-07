import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Ejt as n,
  FE as r,
  GJt as i,
  Hdn as a,
  IE as o,
  KJt as s,
  ME as c,
  Ndn as l,
  Nin as u,
  Oin as d,
  PE as f,
  RM as p,
  Rdn as m,
  Rin as h,
  Sdn as g,
  V6 as _,
  ZA as v,
  _B as y,
  bA as b,
  cdn as x,
  cfn as S,
  cjt as C,
  ckt as w,
  dYt as T,
  eln as E,
  f7t as D,
  ikt as O,
  jjt as k,
  kjt as A,
  ldn as j,
  lkt as M,
  m7t as N,
  mkt as P,
  nv as F,
  sfn as I,
  sjt as L,
  tv as R,
  uYt as z,
  udn as B,
  vB as ee,
  vYt as te,
  vtt as ne,
  wjt as re,
  y7t as V,
  z0t as ie,
  zM as ae,
} from "./app-shared-122c56612a72.js";
import { hA as oe, mA as se } from "./app-initial-69cd8dbddec5.js";
import { i as ce, n as H, r as U, t as le } from "./src-51803043763e.js";
function ue(e = `https://chatgpt.com/backend-api`) {
  let t = new URL(e),
    n =
      t.hostname === `chatgpt-staging.com` ||
      t.hostname.endsWith(`.chatgpt-staging.com`);
  if (!n && t.hostname !== `chatgpt.com`)
    throw Error(`Unsupported desktop backend`);
  let r = new URL(
      n
        ? `https://realtime.chatgpt-staging.com/v1/cua`
        : `https://realtime.chatgpt.com/v1/cua`,
    ),
    i = t.hostname.match(/^(dev-ephemeral-pr[0-9]+)(?:-|\.)/)?.[1];
  return (i != null && r.searchParams.set(`staging_env`, i), r.href);
}
var W;
function G() {
  return (G = e(() => {
    W = `
import json, os, subprocess, time
launcher = ["/usr/local/bin/cloud-agent-desktop"]
# Reserved exit codes let the client report failures without exposing subprocess output.
if not os.path.isfile(launcher[0]):
    raise SystemExit(10)
if os.getuid() != 1000:
    raise SystemExit(11)
def status():
    result = subprocess.run(launcher + ["status"], capture_output=True, timeout=5)
    return json.loads(result.stdout) if result.returncode == 0 else None
ready = status()
if not ready or ready.get("status") != "ready":
    subprocess.Popen(
        launcher + ["serve"],
        env={**os.environ, "ORBIT_OS": "true", "BROWSER_HEADLESS": "false"},
        stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        start_new_session=True,
    )
    deadline = time.monotonic() + 95
    while True:
        ready = status()
        if ready and ready.get("status") == "ready":
            break
        if time.monotonic() >= deadline:
            raise SystemExit(12)
        time.sleep(1)
ready["session_id"] = os.environ["CODEX_CAAS_SESSION_ID"]
print(json.dumps(ready))
`;
  }))();
}
function de(e) {
  let t = (0, K.c)(34),
    { connect: n, onError: i, diagnosticId: a } = e,
    o = h(),
    s = (0, q.useRef)(null),
    l = (0, q.useRef)(null),
    d = (0, q.useRef)(null),
    [f, p] = (0, q.useState)(`signaling`),
    [m, g] = (0, q.useState)(!1),
    [_, v] = (0, q.useState)(!1),
    y;
  t[0] === n
    ? (y = t[1])
    : ((y = (e, t) => {
        if (n == null) throw Error(`Desktop connection is not ready`);
        return n(e, t);
      }),
      (t[0] = n),
      (t[1] = y));
  let b = (0, q.useEffectEvent)(y),
    x = (0, q.useEffectEvent)(i),
    S = n != null,
    C;
  t[2] !== S || t[3] !== b || t[4] !== a || t[5] !== x
    ? ((C = () => {
        let e = s.current,
          t = l.current;
        if (!S || e == null || t == null) return;
        let n = new AbortController(),
          r = !1,
          i = !1,
          o = !1,
          c = !1,
          u = `signaling`,
          f,
          m = performance.now(),
          h = (e) => {
            r ||
              ((u = e),
              p(e),
              j.info(`Cloud desktop connection stage`, {
                safe: {
                  diagnosticId: a,
                  stage: e,
                  elapsedMs: Math.round(performance.now() - m),
                },
                sensitive: {},
              }));
          },
          _ = new ce(``, null, async (e, t) => {
            let { body: r } = t;
            (n.signal.throwIfAborted(), h(`signaling`));
            try {
              let e = await b(r, n.signal);
              return (
                (f = e.ok ? void 0 : e.status),
                e.ok && h(`transport`),
                e
              );
            } catch (e) {
              let t = e;
              throw (
                t instanceof A && (f = t.explicitResponseStatus ?? void 0),
                t
              );
            }
          }),
          y = () => {
            (_.setKeyEventSource(null), _.setMouseEventSource(null));
          },
          C = () => {
            ((c = !1), y(), o && _.setMode(U.OBSERVE), v(!1));
          },
          w = () => {
            ((r = !0),
              (c = !1),
              (o = !1),
              clearTimeout(E),
              n.abort(),
              y(),
              _.disconnect(),
              (e.srcObject = null));
          },
          T = (e) => {
            r ||
              (j.info(`Cloud desktop connection failed`, {
                safe: {
                  diagnosticId: a,
                  stage: u,
                  reason: e,
                  httpStatus: f,
                  elapsedMs: Math.round(performance.now() - m),
                },
                sensitive: {},
              }),
              w(),
              x({ stage: u, reason: e, httpStatus: f }));
          },
          E = setTimeout(() => {
            (!i || !o) && T(u === `signaling` ? `signaling` : `connection`);
          }, 2e4),
          D = () => {
            ((i = !0), h(o ? `connected` : `input`), !r && o && g(!0));
          },
          O = (e) => {
            (!(e.relatedTarget instanceof Node) ||
              !t.contains(e.relatedTarget)) &&
              C();
          };
        ((d.current = () => {
          !r &&
            o &&
            i &&
            (c
              ? C()
              : ((c = !0),
                v(!0),
                e.focus({ preventScroll: !0 }),
                _.setMode(U.CONTROL)));
        }),
          _.addEventListener(H.STREAMING, (t) => {
            r || (e.srcObject = t);
          }),
          _.addEventListener(H.DATA_OPENED, () => {
            r || ((o = !0), h(i ? `connected` : `video`), i && g(!0));
          }),
          _.addEventListener(H.MODE_CHANGE, (t) => {
            r ||
              (t === `control` && c && o
                ? (_.setKeyEventSource(e), _.setMouseEventSource(e))
                : (y(),
                  t === `control` ? _.setMode(U.OBSERVE) : ((c = !1), v(!1))));
          }),
          _.addEventListener(H.DATA_CLOSED, () => T(`input`)),
          _.addEventListener(H.ERROR, () =>
            T(u === `signaling` ? `signaling` : `connection`),
          ));
        let k = () => T(`video`);
        return (
          e.addEventListener(`playing`, D),
          e.addEventListener(`error`, k),
          t.addEventListener(`focusout`, O),
          window.addEventListener(`blur`, C),
          _.connect(2e4)
            .then(() => {
              r && _.disconnect();
            })
            .catch(() => T(u === `signaling` ? `signaling` : `connection`)),
          () => {
            ((d.current = null),
              e.removeEventListener(`playing`, D),
              e.removeEventListener(`error`, k),
              t.removeEventListener(`focusout`, O),
              window.removeEventListener(`blur`, C),
              w());
          }
        );
      }),
      (t[2] = S),
      (t[3] = b),
      (t[4] = a),
      (t[5] = x),
      (t[6] = C))
    : (C = t[6]);
  let w;
  (t[7] !== S || t[8] !== a
    ? ((w = [S, a]), (t[7] = S), (t[8] = a), (t[9] = w))
    : (w = t[9]),
    (0, q.useEffect)(C, w));
  let T = _ ? `controlling` : `observing`,
    E = Y[S ? f : `startup`],
    D;
  t[10] === E
    ? (D = t[11])
    : ((D = (0, J.jsx)(`span`, {
        role: `status`,
        children: (0, J.jsx)(u, { ...E }),
      })),
      (t[10] = E),
      (t[11] = D));
  let O = !m,
    k;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = () => d.current?.()), (t[12] = k))
    : (k = t[12]);
  let M;
  t[13] === _
    ? (M = t[14])
    : ((M = _
        ? (0, J.jsx)(u, {
            id: `restricted.cloudDesktop.stopControl`,
            defaultMessage: `Stop control`,
            description: `Stop forwarding keyboard and mouse input to the Cloud desktop`,
          })
        : (0, J.jsx)(u, {
            id: `restricted.cloudDesktop.takeControl`,
            defaultMessage: `Take control`,
            description: `Enable keyboard and mouse input for the Cloud desktop`,
          })),
      (t[13] = _),
      (t[14] = M));
  let N;
  t[15] !== O || t[16] !== M
    ? ((N = (0, J.jsx)(c, {
        color: `outline`,
        disabled: O,
        onClick: k,
        children: M,
      })),
      (t[15] = O),
      (t[16] = M),
      (t[17] = N))
    : (N = t[17]);
  let P;
  t[18] !== N || t[19] !== D
    ? ((P = (0, J.jsxs)(`div`, {
        className: `flex items-center justify-between gap-2 p-2 text-sm text-secondary select-none`,
        children: [D, N],
      })),
      (t[18] = N),
      (t[19] = D),
      (t[20] = P))
    : (P = t[20]);
  let F;
  t[21] === o
    ? (F = t[22])
    : ((F = o.formatMessage({
        id: `restricted.cloudDesktop.video`,
        defaultMessage: `Live desktop`,
        description: `Accessible label for the interactive Cloud desktop video`,
      })),
      (t[21] = o),
      (t[22] = F));
  let I;
  t[23] === F
    ? (I = t[24])
    : ((I = (0, J.jsx)(`video`, {
        ref: s,
        className: `min-h-0 w-full flex-1 object-contain outline-none`,
        "aria-label": F,
        autoPlay: !0,
        muted: !0,
        playsInline: !0,
        tabIndex: 0,
        onPointerDown: fe,
      })),
      (t[23] = F),
      (t[24] = I));
  let L;
  t[25] === m
    ? (L = t[26])
    : ((L =
        !m &&
        (0, J.jsx)(`div`, {
          className: `absolute inset-0 flex bg-surface`,
          children: (0, J.jsx)(R, {
            className: `select-none`,
            icon: (0, J.jsx)(r, {}),
            title: (0, J.jsx)(u, {
              id: `restricted.cloudDesktop.connecting`,
              defaultMessage: `Connecting to desktop…`,
              description: `Status while starting the Cloud desktop and connecting its video stream`,
            }),
          }),
        })),
      (t[25] = m),
      (t[26] = L));
  let z;
  t[27] !== I || t[28] !== L
    ? ((z = (0, J.jsxs)(`div`, {
        className: `relative flex min-h-0 flex-1`,
        children: [I, L],
      })),
      (t[27] = I),
      (t[28] = L),
      (t[29] = z))
    : (z = t[29]);
  let B;
  return (
    t[30] !== P || t[31] !== z || t[32] !== T
      ? ((B = (0, J.jsxs)(`div`, {
          ref: l,
          className: `relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-surface`,
          "data-codex-cloud-computer": T,
          children: [P, z],
        })),
        (t[30] = P),
        (t[31] = z),
        (t[32] = T),
        (t[33] = B))
      : (B = t[33]),
    B
  );
}
function fe(e) {
  return e.currentTarget.focus();
}
var K, q, J, Y;
function pe() {
  return (pe = e(() => {
    ((K = I()),
      le(),
      (q = S()),
      d(),
      f(),
      F(),
      o(),
      x(),
      k(),
      (J = E()),
      (Y = t({
        startup: {
          id: `restricted.cloudDesktop.status.startup`,
          defaultMessage: `Starting desktop and waiting for connection details…`,
          description: `Status while the remote startup command runs and waits for desktop credentials`,
        },
        signaling: {
          id: `restricted.cloudDesktop.status.signaling`,
          defaultMessage: `Negotiating desktop connection…`,
          description: `Status while exchanging WebRTC signaling with the desktop service`,
        },
        transport: {
          id: `restricted.cloudDesktop.status.transport`,
          defaultMessage: `Connecting video and input…`,
          description: `Status after signaling succeeds while the WebRTC connection opens`,
        },
        video: {
          id: `restricted.cloudDesktop.status.video`,
          defaultMessage: `Waiting for desktop video…`,
          description: `Status when the input channel is open but no video is playing yet`,
        },
        input: {
          id: `restricted.cloudDesktop.status.input`,
          defaultMessage: `Waiting for input channel…`,
          description: `Status when video is playing but the input channel is not open`,
        },
        connected: {
          id: `restricted.cloudDesktop.status.connected`,
          defaultMessage: `Connected`,
          description: `Status when desktop video and input are ready`,
        },
      })));
  }))();
}
function me(e) {
  let t = (0, X.c)(8),
    { conversationId: n } = e,
    r = V(O),
    i = V(M),
    a = V(w),
    o = V(se);
  if (o?.conversationId !== n || r == null || i == null || a == null) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(R, {
            className: `h-full select-none`,
            icon: (0, Q.jsx)(_, {}),
            title: (0, Q.jsx)(u, {
              id: `restricted.cloudDesktop.selectEnvironment`,
              defaultMessage: `Select a Cloud environment to use its desktop`,
              description: `Desktop panel prompt when the task has no selected Cloud environment`,
            }),
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  let s = `${r}:${i}:${o.environmentId}`,
    c;
  return (
    t[1] !== r ||
    t[2] !== a ||
    t[3] !== s ||
    t[4] !== o.environmentId ||
    t[5] !== o.hostId ||
    t[6] !== i
      ? ((c = (0, Q.jsx)(
          he,
          {
            accountId: r,
            userId: i,
            authenticatedUserId: a,
            hostId: o.hostId,
            environmentId: o.environmentId,
          },
          s,
        )),
        (t[1] = r),
        (t[2] = a),
        (t[3] = s),
        (t[4] = o.environmentId),
        (t[5] = o.hostId),
        (t[6] = i),
        (t[7] = c))
      : (c = t[7]),
    c
  );
}
function he(e) {
  let t = (0, X.c)(45),
    {
      accountId: n,
      userId: r,
      authenticatedUserId: o,
      environmentId: s,
      hostId: d,
    } = e,
    f = N(i),
    { data: h, isError: v, refetch: y } = V(p),
    [x, S] = (0, Z.useState)(0),
    [C] = (0, Z.useState)(ge),
    w = `${C}:${x}`,
    E = h?.chatGptApiBaseUrl,
    D;
  t[0] !== n ||
  t[1] !== x ||
  t[2] !== s ||
  t[3] !== d ||
  t[4] !== E ||
  t[5] !== r
    ? ((D = [`cloud-desktop-start`, n, r, s, d, E, x]),
      (t[0] = n),
      (t[1] = x),
      (t[2] = s),
      (t[3] = d),
      (t[4] = E),
      (t[5] = r),
      (t[6] = D))
    : (D = t[6]);
  let O = h != null,
    k;
  t[7] !== h?.chatGptApiBaseUrl ||
  t[8] !== w ||
  t[9] !== s ||
  t[10] !== d ||
  t[11] !== f
    ? ((k = async (e) => {
        let { signal: t } = e,
          n = ue(h?.chatGptApiBaseUrl),
          r = {
            environmentId: s,
            command: g(a())
              .min(1)
              .catch([`python3`, `-c`, W])
              .parse(f.get(ee, `204800026`)?.value.start_command),
            timeoutMs: 105e3,
            outputBytesCap: 4096,
          },
          i = performance.now();
        j.info(`Cloud desktop startup requested`, {
          safe: { diagnosticId: w },
          sensitive: { environmentId: s, hostId: d },
        });
        let o = await ie(f.get(b, d).sendRequest(`command/exec`, r), t).catch(
          () => {
            throw (
              j.info(`Cloud desktop startup request failed`, {
                safe: {
                  diagnosticId: w,
                  aborted: t.aborted,
                  elapsedMs: Math.round(performance.now() - i),
                },
                sensitive: {},
              }),
              new $(`startup`)
            );
          },
        );
        if (
          (j.info(`Cloud desktop startup completed`, {
            safe: {
              diagnosticId: w,
              exitCode: o.exitCode,
              elapsedMs: Math.round(performance.now() - i),
            },
            sensitive: {},
          }),
          o.exitCode !== 0)
        )
          throw new $(
            { 10: `runtimeMissing`, 11: `runtimeUser`, 12: `startupTimeout` }[
              o.exitCode
            ] ?? `startup`,
          );
        try {
          let e = m({
            status: l(`ready`),
            session_id: a().min(1),
            bearer_token: a().regex(/^[A-Za-z0-9_-]{32,128}$/),
          }).parse(JSON.parse(o.stdout));
          return (
            j.info(`Cloud desktop connection details ready`, {
              safe: { diagnosticId: w },
              sensitive: {},
            }),
            { ...e, connectionUrl: n }
          );
        } catch {
          throw (
            j.info(`Cloud desktop connection details invalid`, {
              safe: { diagnosticId: w },
              sensitive: {},
            }),
            new $(`credentials`)
          );
        }
      }),
      (t[7] = h?.chatGptApiBaseUrl),
      (t[8] = w),
      (t[9] = s),
      (t[10] = d),
      (t[11] = f),
      (t[12] = k))
    : (k = t[12]);
  let A;
  t[13] !== D || t[14] !== O || t[15] !== k
    ? ((A = {
        queryKey: D,
        enabled: O,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        queryFn: k,
      }),
      (t[13] = D),
      (t[14] = O),
      (t[15] = k),
      (t[16] = A))
    : (A = t[16]);
  let { data: M, error: P } = T(A),
    [F, I] = (0, Z.useState)(null);
  if (F != null || v || P != null) {
    let e = `startup`;
    F == null
      ? v
        ? (e = `configuration`)
        : P instanceof $ && (e = P.reason)
      : (e = F.stage);
    let n, r;
    t[17] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, Q.jsx)(_, {})),
        (r = (0, Q.jsx)(u, {
          id: `restricted.cloudDesktop.unavailable`,
          defaultMessage: `Desktop unavailable`,
          description: `Title when a Cloud environment desktop cannot be connected`,
        })),
        (t[17] = n),
        (t[18] = r))
      : ((n = t[17]), (r = t[18]));
    let i = _e[e],
      a;
    t[19] === i
      ? (a = t[20])
      : ((a = (0, Q.jsx)(u, { ...i })), (t[19] = i), (t[20] = a));
    let o;
    t[21] === F
      ? (o = t[22])
      : ((o =
          F?.httpStatus != null &&
          (0, Q.jsx)(u, {
            id: `restricted.cloudDesktop.httpStatus`,
            defaultMessage: `Desktop service returned HTTP {status}`,
            description: `HTTP status returned by the desktop signaling service`,
            values: { status: F.httpStatus },
          })),
        (t[21] = F),
        (t[22] = o));
    let s;
    t[23] !== o || t[24] !== a
      ? ((s = (0, Q.jsxs)(`div`, {
          className: `flex flex-col gap-2`,
          children: [a, o],
        })),
        (t[23] = o),
        (t[24] = a),
        (t[25] = s))
      : (s = t[25]);
    let l;
    t[26] !== x || t[27] !== v || t[28] !== y
      ? ((l = () => {
          (v && y(), I(null), S(x + 1));
        }),
        (t[26] = x),
        (t[27] = v),
        (t[28] = y),
        (t[29] = l))
      : (l = t[29]);
    let d;
    t[30] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((d = (0, Q.jsx)(u, {
          id: `restricted.cloudDesktop.retry`,
          defaultMessage: `Try again`,
          description: `Retry connecting to the Cloud desktop`,
        })),
        (t[30] = d))
      : (d = t[30]);
    let f;
    t[31] === l
      ? (f = t[32])
      : ((f = (0, Q.jsx)(c, { color: `outline`, onClick: l, children: d })),
        (t[31] = l),
        (t[32] = f));
    let p;
    return (
      t[33] !== s || t[34] !== f
        ? ((p = (0, Q.jsx)(R, {
            className: `h-full select-none`,
            icon: n,
            title: r,
            description: s,
            actions: f,
          })),
          (t[33] = s),
          (t[34] = f),
          (t[35] = p))
        : (p = t[35]),
      p
    );
  }
  let z;
  t[36] !== n || t[37] !== o || t[38] !== M || t[39] !== s
    ? ((z =
        M == null
          ? void 0
          : (e, t) => {
              let r = new URL(M.connectionUrl);
              return (
                r.searchParams.set(`source`, `cloud`),
                r.searchParams.set(`environment_id`, s),
                r.searchParams.set(`session_id`, M.session_id),
                re.getInstance().fetch(r.href, {
                  method: `POST`,
                  body: e,
                  headers: {
                    ...L(),
                    "Content-Type": `application/sdp`,
                    "X-Codex-Desktop-Token": M.bearer_token,
                  },
                  expectedIdentity: { accountId: n, userId: o },
                  signal: t,
                  retry: !1,
                })
              );
            }),
      (t[36] = n),
      (t[37] = o),
      (t[38] = M),
      (t[39] = s),
      (t[40] = z))
    : (z = t[40]);
  let B;
  return (
    t[41] !== x || t[42] !== w || t[43] !== z
      ? ((B = (0, Q.jsx)(de, { diagnosticId: w, onError: I, connect: z }, x)),
        (t[41] = x),
        (t[42] = w),
        (t[43] = z),
        (t[44] = B))
      : (B = t[44]),
    B
  );
}
function ge() {
  return crypto.randomUUID();
}
var X, Z, Q, $, _e;
function ve() {
  return (ve = e(() => {
    ((X = I()),
      z(),
      D(),
      te(),
      (Z = S()),
      d(),
      B(),
      v(),
      P(),
      f(),
      F(),
      ne(),
      ae(),
      s(),
      y(),
      x(),
      C(),
      n(),
      G(),
      oe(),
      pe(),
      (Q = E()),
      ($ = class extends Error {
        reason;
        constructor(e) {
          (super(e), (this.reason = e));
        }
      }),
      (_e = t({
        runtimeMissing: {
          id: `restricted.cloudDesktop.error.runtimeMissing`,
          defaultMessage: `This environment image does not include the desktop runtime. Use an environment with desktop support`,
          description: `Explains that retrying cannot fix an image without the desktop launcher`,
        },
        runtimeUser: {
          id: `restricted.cloudDesktop.error.runtimeUser`,
          defaultMessage: `The desktop runtime requires the agent user (UID 1000). This environment uses a different user`,
          description: `Explains an incompatible execution user for the desktop runtime`,
        },
        startupTimeout: {
          id: `restricted.cloudDesktop.error.startupTimeout`,
          defaultMessage: `The desktop did not become ready within 95 seconds`,
          description: `Desktop startup timed out before credentials became available`,
        },
        startup: {
          id: `restricted.cloudDesktop.error.startup`,
          defaultMessage: `The remote desktop startup command failed. Check that the environment is online and try again`,
          description: `The command execution request or desktop launcher failed`,
        },
        credentials: {
          id: `restricted.cloudDesktop.error.credentials`,
          defaultMessage: `The desktop started but did not return valid connection details`,
          description: `Startup output could not be parsed as desktop connection credentials`,
        },
        configuration: {
          id: `restricted.cloudDesktop.error.configuration`,
          defaultMessage: `Could not load the app’s connection settings`,
          description: `Failed to read the app backend configuration before starting the desktop`,
        },
        signaling: {
          id: `restricted.cloudDesktop.error.signaling`,
          defaultMessage: `Could not negotiate a connection with the desktop service`,
          description: `Desktop failed during WebRTC signaling`,
        },
        transport: {
          id: `restricted.cloudDesktop.error.transport`,
          defaultMessage: `Signaling completed, but the desktop video and input connection failed`,
          description: `Desktop failed after signaling before media and data were ready`,
        },
        video: {
          id: `restricted.cloudDesktop.error.video`,
          defaultMessage: `The input channel opened, but desktop video did not start`,
          description: `Desktop failed while waiting for video`,
        },
        input: {
          id: `restricted.cloudDesktop.error.input`,
          defaultMessage: `Desktop video started, but the input channel failed to open`,
          description: `Desktop failed while waiting for data channel`,
        },
        connected: {
          id: `restricted.cloudDesktop.error.disconnected`,
          defaultMessage: `The desktop connection was interrupted. Try connecting again`,
          description: `An established desktop connection was lost`,
        },
      })));
  }))();
}
ve();
export { me as CloudDesktopPanel };
//# sourceMappingURL=panel-715f1c687938.js.map
