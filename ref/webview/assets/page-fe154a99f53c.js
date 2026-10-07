const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./page-501bbad6c55b.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./page-490666f35d12.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./card-7d318b0c6878.js",
      "./mcp-plugin-logo-3b208023b9f0.js",
      "./panel-77b2492ffc7c.js",
      "./mcp-tool-activity-label-4ef22769737d.js",
      "./mcp-identifier-9c7a1c4cfd69.js",
      "./card-358ac982226b.js",
      "./request-panel-de0ffa965fae.js",
      "./boundary-e24a7f3211de.js",
      "./PlatformUIKitProvider-640386cd109b.js",
      "./PlatformUIKitContext-bcfa568f1b5b.js",
      "./boundary-6e94c3e52067.css",
      "./option-card-8c0c81192b78.js",
      "./option-carousel-d7d3114e1bf5.js",
      "./card-carousel-scroll-33171fac1dbf.js",
      "./browser-auth-header-da2fe16d3287.js",
      "./status-8681de474177.js",
      "./page-layout-7737b945e937.js",
      "./page-layout-6151cc34cfc5.js",
      "./root-page-17f0c3976508.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  AA as n,
  Bvt as r,
  Dqt as i,
  F7t as a,
  GJt as o,
  Gvt as s,
  HE as c,
  Hdn as l,
  KJt as u,
  ME as d,
  NNt as f,
  Ndn as p,
  Nin as m,
  O5t as h,
  Oin as g,
  PE as _,
  Qun as v,
  Rdn as y,
  Rin as b,
  TE as x,
  UJt as S,
  U_t as C,
  VE as w,
  Vvt as T,
  WJt as E,
  W_t as D,
  Y5t as O,
  ZA as k,
  _7t as A,
  _Rt as ee,
  cfn as j,
  cft as M,
  d7t as N,
  d8 as te,
  eln as P,
  f7t as F,
  fFt as I,
  i7t as ne,
  ikt as L,
  jNt as R,
  kqt as z,
  lFt as B,
  lkt as V,
  m7t as H,
  mkt as U,
  n7t as re,
  oft as W,
  okt as ie,
  qdn as ae,
  sfn as G,
  skt as oe,
  udn as se,
  vNt as ce,
  vYt as le,
  vtt as ue,
  wE as de,
  y7t as K,
} from "./app-shared-122c56612a72.js";
import {
  Cd as fe,
  Fg as pe,
  Pg as me,
  Sd as he,
  Uln as ge,
  Vln as _e,
  Yln as ve,
  avn as ye,
  qln as be,
  tvn as xe,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as Se,
  t as Ce,
} from "./pending-mcp-server-elicitation-signals-4b3a9d911d64.js";
import {
  n as we,
  t as Te,
} from "./mcp-server-elicitation-request-panel-7fcbf2788494.js";
import { n as Ee, t as De } from "./browser-auth-header-da2fe16d3287.js";
import { n as Oe, t as q } from "./status-8681de474177.js";
import { n as ke, t as J } from "./page-layout-7737b945e937.js";
function Ae(e) {
  let t = (0, Y.c)(3),
    n = re(),
    r;
  return (
    t[0] !== n.key || t[1] !== e
      ? ((r = (0, Z.jsx)(je, { ...e }, n.key)),
        (t[0] = n.key),
        (t[1] = e),
        (t[2] = r))
      : (r = t[2]),
    r
  );
}
function je(e) {
  let t = (0, Y.c)(25),
    { browserAuth: n, state: r, disabled: i, onSubmit: a, onSkip: o } = e,
    s = r === void 0 ? `ready` : r,
    c = i !== void 0 && i,
    l = b(),
    u = re(),
    f = ne(),
    p = (0, X.useId)(),
    h = (0, X.useRef)(null),
    g;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = new Set()), (t[0] = g))
    : (g = t[0]);
  let [_, v] = (0, X.useState)(g),
    y;
  t[1] === u.state
    ? (y = t[2])
    : ((y = Ie.safeParse(u.state).data?.browserAuthOptionId),
      (t[1] = u.state),
      (t[2] = y));
  let x = y,
    [S, C] = (0, X.useState)(!1),
    [w, T] = (0, X.useState)(!1),
    E = n.options?.find((e) => {
      let { id: t } = e;
      return t === x;
    }),
    D =
      n.options == null
        ? n.fields
        : n.fields.filter((e) => E?.fieldIds.includes(e.id)),
    O = () => {
      (h.current?.querySelectorAll(`input`).forEach(Fe),
        C(!1),
        T(!1),
        v(new Set()));
    },
    k = async (e, t) => {
      if ((e.preventDefault(), s === `submitting` || a == null || c)) return;
      let r = t ?? E;
      if (n.options != null && r == null) {
        T(!0);
        return;
      }
      let i = r == null ? null : new Set(r.fieldIds),
        o = [];
      for (let e of n.fields) {
        if (i != null && !i.has(e.id)) continue;
        let t = h.current?.elements.namedItem(e.id);
        if (!(t instanceof HTMLInputElement) || !t.reportValidity()) {
          T(!0);
          return;
        }
        t.value.length > 0 && o.push([e.id, { value: t.value }]);
      }
      await a(Object.fromEntries(o), r?.id, O);
    },
    A;
  t[3] !== n.options || t[4] !== S || t[5] !== s
    ? ((A =
        n.options != null || S || s === `submitting`
          ? (0, Z.jsx)(m, {
              id: `chatgptConversations.cloudBrowser.auth.cancel`,
              defaultMessage: `Cancel`,
              description: `Secondary action that declines a pending ChatGPT cloud-browser website sign-in request and resumes the task without credentials`,
            })
          : (0, Z.jsx)(m, {
              id: `chatgptConversations.cloudBrowser.auth.skip`,
              defaultMessage: `Skip`,
              description: `Button that declines a website sign-in request and allows the ChatGPT Work task to continue without credentials`,
            })),
      (t[3] = n.options),
      (t[4] = S),
      (t[5] = s),
      (t[6] = A))
    : (A = t[6]);
  let ee = (0, Z.jsx)(d, {
      color: `outlineGhost`,
      disabled: s === `submitting`,
      size: `auth`,
      type: `button`,
      onClick: () => {
        (O(), o());
      },
      children: A,
    }),
    j = c || !S,
    M = s === `submitting`,
    N;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, Z.jsx)(m, {
        id: `chatgptConversations.cloudBrowser.auth.page.signIn`,
        defaultMessage: `Sign in`,
        description: `Primary button on the standalone mobile website sign-in page. Sends the entered credentials directly to the cloud browser to sign in to the displayed website, not to ChatGPT. Short imperative label; the secondary action skips or cancels sign-in.`,
      })),
      (t[7] = N))
    : (N = t[7]);
  let P;
  t[8] !== j || t[9] !== M
    ? ((P = (0, Z.jsx)(d, {
        disabled: j,
        loading: M,
        size: `auth`,
        type: `submit`,
        children: N,
      })),
      (t[8] = j),
      (t[9] = M),
      (t[10] = P))
    : (P = t[10]);
  let F = P,
    I = !c,
    L;
  t[11] !== n || t[12] !== I
    ? ((L = (0, Z.jsx)(De, { browserAuth: n, loadRemote: I })),
      (t[11] = n),
      (t[12] = I),
      (t[13] = L))
    : (L = t[13]);
  let R =
      E == null
        ? null
        : (0, Z.jsx)(d, {
            color: `ghostSecondary`,
            disabled: s === `submitting`,
            size: `dialogGhost`,
            type: `button`,
            onClick: () => {
              (O(), f(-1));
            },
            children: (0, Z.jsx)(m, {
              id: `chatgptConversations.cloudBrowser.auth.page.changeMethod`,
              defaultMessage: `Change sign-in method`,
              description: `Returns from the standalone website credential form to the sign-in method choices on the same handoff, clearing entered credentials. Does not leave the handoff or return to the conversation.`,
            }),
          }),
    z =
      n.options != null && E == null
        ? (0, Z.jsx)(`div`, {
            className: `flex flex-col`,
            children: n.options.map((e) =>
              (0, Z.jsx)(
                `button`,
                {
                  className: `flex w-full cursor-interaction items-center border-b border-default py-2 text-start text-base text-default last:border-b-0 disabled:cursor-not-allowed disabled:opacity-40`,
                  disabled: c || s === `submitting`,
                  type: `button`,
                  onClick: (t) => {
                    (O(),
                      e.fieldIds.length === 0
                        ? k(t, e)
                        : f(u, { state: { browserAuthOptionId: e.id } }));
                  },
                  children: e.label,
                },
                e.id,
              ),
            ),
          })
        : null,
    B = D.map((e) =>
      (0, Z.jsxs)(
        `div`,
        {
          className: `flex min-w-0 flex-col gap-1`,
          children: [
            (0, Z.jsx)(`label`, {
              className: `sr-only`,
              htmlFor: `${p}-${e.id}`,
              children: e.label,
            }),
            (0, Z.jsx)(be, {
              id: `${p}-${e.id}`,
              variant: `auth`,
              placeholder: e.label,
              autoComplete: e.autocomplete ?? void 0,
              "data-1p-ignore": `true`,
              "data-dd-privacy": `mask`,
              "data-lpignore": `true`,
              disabled: c || s === `submitting`,
              name: e.id,
              required: e.required,
              type: e.type === `password` && _.has(e.id) ? `text` : e.type,
              trailingControl:
                e.type === `password`
                  ? (0, Z.jsx)(d, {
                      "aria-label": _.has(e.id)
                        ? l.formatMessage({
                            id: `chatgptConversations.cloudBrowser.auth.page.hidePassword`,
                            defaultMessage: `Hide password`,
                            description: `Accessible label for the eye button in a standalone website sign-in password field when its characters are visible. Activating it masks the characters without changing the password or submitting the form.`,
                          })
                        : l.formatMessage({
                            id: `chatgptConversations.cloudBrowser.auth.page.showPassword`,
                            defaultMessage: `Show password`,
                            description: `Accessible label for the eye button in a standalone website sign-in password field when its characters are masked. Activating it reveals the characters without changing the password or submitting the form.`,
                          }),
                      "aria-controls": `${p}-${e.id}`,
                      color: `ghost`,
                      disabled: c || s === `submitting`,
                      size: `inputIcon`,
                      type: `button`,
                      onClick: () =>
                        v((t) => {
                          let n = new Set(t);
                          return (
                            n.has(e.id) ? n.delete(e.id) : n.add(e.id),
                            n
                          );
                        }),
                      children: (0, Z.jsx)(te, {}),
                    })
                  : void 0,
              onChange: () => {
                let e = Array.from(h.current?.querySelectorAll(`input`) ?? []);
                C(e.some(Pe) && e.every(Ne));
              },
            }),
          ],
        },
        e.id,
      ),
    ),
    V;
  t[14] === B
    ? (V = t[15])
    : ((V = (0, Z.jsx)(`div`, {
        className: `flex flex-col gap-3`,
        children: B,
      })),
      (t[14] = B),
      (t[15] = V));
  let H;
  t[16] !== w || t[17] !== s
    ? ((H =
        s === `error` || w
          ? (0, Z.jsx)(`span`, {
              className: `text-sm text-danger`,
              role: `alert`,
              children: (0, Z.jsx)(m, {
                id: `chatgptConversations.cloudBrowser.auth.page.error`,
                defaultMessage: `Something went wrong. Please try again.`,
                description: `Inline error shown when securely sending website sign-in details directly to the cloud browser fails`,
              }),
            })
          : null),
      (t[16] = w),
      (t[17] = s),
      (t[18] = H))
    : (H = t[18]);
  let U;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, Z.jsx)(`span`, {
        className: `text-sm text-secondary`,
        children: (0, Z.jsx)(m, {
          id: `chatgptConversations.cloudBrowser.auth.credentialSecurityDisclosure`,
          defaultMessage: `ChatGPT securely handles your credentials and keeps you signed in. Your password isn't stored. <link>Learn more</link>`,
          description: `Security disclosure above the actions in a ChatGPT cloud-browser website sign-in request; reassures users that ChatGPT handles credentials securely, keeps them signed in, and does not store their password; the link opens the related Help Center article`,
          values: { link: Me },
        }),
      })),
      (t[19] = U))
    : (U = t[19]);
  let W;
  return (
    t[20] !== R || t[21] !== z || t[22] !== V || t[23] !== H
      ? ((W = (0, Z.jsxs)(`div`, {
          className: `flex flex-col gap-6`,
          children: [R, z, V, H, U],
        })),
        (t[20] = R),
        (t[21] = z),
        (t[22] = V),
        (t[23] = H),
        (t[24] = W))
      : (W = t[24]),
    (0, Z.jsx)(`div`, {
      className: `flex flex-1 flex-col text-default focus:outline-none`,
      children: (0, Z.jsxs)(`form`, {
        ref: h,
        className: `flex min-w-0 flex-1 flex-col justify-evenly gap-6`,
        "data-dd-privacy": `mask`,
        onSubmit: (e) => {
          k(e);
        },
        children: [
          L,
          W,
          (0, Z.jsxs)(`div`, {
            className: `sticky bottom-0 flex shrink-0 flex-col gap-3 bg-surface py-4`,
            children: [F, ee],
          }),
        ],
      }),
    })
  );
}
function Me(e) {
  return (0, Z.jsx)(_e, {
    className: `cursor-interaction text-info`,
    href: `https://help.openai.com/articles/20001280`,
    initiator: `open_in_browser_bridge`,
    children: e,
  });
}
function Ne(e) {
  return !e.required || e.value.length > 0;
}
function Pe(e) {
  return e.value.length > 0;
}
function Fe(e) {
  e.value = ``;
}
var Y, X, Z, Ie;
function Le() {
  return (Le = e(() => {
    ((Y = G()),
      (X = j()),
      g(),
      O(),
      se(),
      _(),
      ge(),
      ue(),
      ve(),
      Ee(),
      (Z = P()),
      (Ie = y({ browserAuthOptionId: l() })));
  }))();
}
function Re(e) {
  let t = (0, Be.c)(22),
    {
      browserAuth: n,
      challengeId: i,
      conversationId: a,
      hostId: s,
      requestId: c,
      onResponseChange: l,
    } = e,
    u = H(o),
    d = K(xe),
    [f, p] = (0, Q.useState)(`ready`),
    m = (0, Q.useRef)(!1),
    h;
  t[0] !== a || t[1] !== s || t[2] !== l || t[3] !== c || t[4] !== u
    ? ((h = async (e) => {
        if (!m.current) {
          ((m.current = !0), p(`submitting`), l(`submitting`));
          try {
            let t = await e();
            (await S(u, s).replyWithMcpServerElicitationResponse(
              a,
              c,
              ee(t.action),
            ),
              l(t.status));
          } catch {
            (p(`error`), l(null));
          }
          m.current = !1;
        }
      }),
      (t[0] = a),
      (t[1] = s),
      (t[2] = l),
      (t[3] = c),
      (t[4] = u),
      (t[5] = h))
    : (h = t[5]);
  let g = h,
    _;
  t[6] !== i || t[7] !== a || t[8] !== g || t[9] !== u
    ? ((_ = async (e, t, n) => {
        u.query.getData(W)?.lockdownModeEnabled === !1 &&
          (await g(async () => {
            let o = await r
                .safePost(`/flora/browser/form-fill`, {
                  requestBody: {
                    challenge_id: i,
                    conversation_id: a,
                    fields: e,
                    selected_option: t,
                  },
                })
                .finally(n),
              { status: s } = T.parse(o);
            return s === `submitted`
              ? { action: `accept`, status: `accepted` }
              : { action: `decline`, status: `unavailable` };
          }));
      }),
      (t[6] = i),
      (t[7] = a),
      (t[8] = g),
      (t[9] = u),
      (t[10] = _))
    : (_ = t[10]);
  let v = _,
    y = d !== `disabled`,
    b;
  t[11] !== s || t[12] !== v
    ? ((b = D(s) ? v : void 0), (t[11] = s), (t[12] = v), (t[13] = b))
    : (b = t[13]);
  let x;
  t[14] === g
    ? (x = t[15])
    : ((x = () => void g(ze)), (t[14] = g), (t[15] = x));
  let C;
  return (
    t[16] !== n || t[17] !== f || t[18] !== y || t[19] !== b || t[20] !== x
      ? ((C = (0, Ve.jsx)(Ae, {
          browserAuth: n,
          disabled: y,
          state: f,
          onSubmit: b,
          onSkip: x,
        })),
        (t[16] = n),
        (t[17] = f),
        (t[18] = y),
        (t[19] = b),
        (t[20] = x),
        (t[21] = C))
      : (C = t[21]),
    C
  );
}
async function ze() {
  return { action: `decline`, status: `declined` };
}
var Be, Q, Ve;
function He() {
  return (He = e(() => {
    ((Be = G()),
      F(),
      ce(),
      (Q = j()),
      E(),
      C(),
      s(),
      M(),
      ye(),
      u(),
      Le(),
      (Ve = P()));
  }))();
}
function Ue(e) {
  let t = (0, We.c)(12),
    {
      conversationId: n,
      hostId: r,
      pendingRequest: i,
      onResponseChange: a,
    } = e,
    { elicitation: o } = i;
  if (o.kind === `browserAuth`) {
    let e;
    return (
      t[0] !== n ||
      t[1] !== o.browserAuth ||
      t[2] !== o.challengeId ||
      t[3] !== r ||
      t[4] !== a ||
      t[5] !== i.requestId
        ? ((e = (0, Ge.jsx)(
            Re,
            {
              conversationId: n,
              hostId: r,
              requestId: i.requestId,
              browserAuth: o.browserAuth,
              challengeId: o.challengeId,
              onResponseChange: a,
            },
            i.requestId,
          )),
          (t[0] = n),
          (t[1] = o.browserAuth),
          (t[2] = o.challengeId),
          (t[3] = r),
          (t[4] = a),
          (t[5] = i.requestId),
          (t[6] = e))
        : (e = t[6]),
      e
    );
  }
  let s;
  return (
    t[7] !== n || t[8] !== r || t[9] !== a || t[10] !== i
      ? ((s = (0, Ge.jsx)(Te, {
          confirmationPresentation: `standalone`,
          onStandaloneResponseChange: a,
          conversationId: n,
          hostId: r,
          pendingRequest: i,
        })),
        (t[7] = n),
        (t[8] = r),
        (t[9] = a),
        (t[10] = i),
        (t[11] = s))
      : (s = t[11]),
    s
  );
}
var We, Ge;
function Ke() {
  return (Ke = e(() => {
    ((We = G()), we(), He(), (Ge = P()));
  }))();
}
function qe() {
  let e = (0, Ze.c)(7),
    [t] = N(),
    n = K(L),
    r = K(ie),
    i = K(oe),
    a = K(V),
    o;
  if (e[0] !== n || e[1] !== r || e[2] !== i || e[3] !== t || e[4] !== a) {
    o = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = $e.safeParse({
        thread_id: t.get(`thread_id`),
        request_id: t.get(`request_id`),
        room_id: t.get(`room_id`),
        message_id: t.get(`message_id`),
      });
      if (e.success && i && n != null && a != null) {
        let { thread_id: t, request_id: i, room_id: s, message_id: c } = e.data;
        if (s != null && c != null) {
          if (r != null) {
            o = (0, $.jsx)(
              et,
              {
                accountId: n,
                accountUserId: r,
                userId: a,
                threadId: t ?? void 0,
                requestId: i ?? void 0,
                roomId: s,
                messageId: c,
              },
              JSON.stringify([n, a, r, e.data]),
            );
            break bb0;
          }
        } else if (t != null && i != null) {
          let s = h(t),
            c = (0, $.jsx)(
              Je,
              { threadId: s, requestId: i },
              JSON.stringify([n, a, r, e.data]),
            );
          o =
            r == null
              ? c
              : (0, $.jsx)(
                  tt,
                  {
                    accountId: n,
                    accountUserId: r,
                    userId: a,
                    threadId: s,
                    requestId: i,
                    fallback: c,
                  },
                  JSON.stringify([n, a, r, e.data]),
                );
          break bb0;
        }
      }
    }
    ((e[0] = n), (e[1] = r), (e[2] = i), (e[3] = t), (e[4] = a), (e[5] = o));
  } else o = e[5];
  if (o !== Symbol.for(`react.early_return_sentinel`)) return o;
  let s;
  return (
    e[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (0, $.jsx)(J, {
          children: (0, $.jsx)(q, { status: `unavailable` }),
        })),
        (e[6] = s))
      : (s = e[6]),
    s
  );
}
function Je(e) {
  let t = (0, Ze.c)(37),
    { threadId: n, requestId: r } = e,
    a = A(nt, n),
    o = A(B, i),
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = { name: `codex.browser.execution` }), (t[0] = s))
    : (s = t[0]);
  let c = A(w, s),
    l;
  t[1] !== r || t[2] !== n
    ? ((l = { hostId: i, threadId: n, requestId: r }),
      (t[1] = r),
      (t[2] = n),
      (t[3] = l))
    : (l = t[3]);
  let u = A(Se, l),
    f;
  t[4] === u
    ? (f = t[5])
    : ((f = u == null ? null : JSON.stringify(u)), (t[4] = u), (t[5] = f));
  let h = f,
    g;
  t[6] === h
    ? (g = t[7])
    : ((g = { identity: h, response: null }), (t[6] = h), (t[7] = g));
  let [_, v] = (0, Qe.useState)(g);
  h != null && h !== _.identity && v({ identity: h, response: null });
  let { response: b } = _,
    x = b?.status === `submitting`,
    S = x ? b.request : u,
    C = y({ codex_approval_kind: p(`wallet_enrollment`) }).safeParse(
      S?.request.params._meta,
    ).success,
    T,
    E;
  if (b != null && b.status !== `submitting`) {
    if (((E = `form`), b.request.elicitation.kind !== `browserAuth`)) {
      let e;
      t[8] !== u || t[9] !== b.status
        ? ((e =
            b.status === `failed` && u != null
              ? (0, $.jsx)(d, {
                  color: `secondary`,
                  onClick: () => v(Xe),
                  children: (0, $.jsx)(m, {
                    id: `elicitation.page.tryAgain`,
                    defaultMessage: `Try again`,
                    description: `Reopen the still-pending approval form after its submission failed`,
                  }),
                })
              : null),
          (t[8] = u),
          (t[9] = b.status),
          (t[10] = e))
        : (e = t[10]);
      let n;
      (t[11] !== b.status || t[12] !== e
        ? ((n = (0, $.jsx)(q, { status: b.status, children: e })),
          (t[11] = b.status),
          (t[12] = e),
          (t[13] = n))
        : (n = t[13]),
        (T = n));
    } else if (b.status === `unavailable`) {
      let e;
      (t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(q, { status: `unavailable` })), (t[14] = e))
        : (e = t[14]),
        (T = e));
    } else if (b.status === `accepted` || b.status === `declined`) {
      let e;
      (t[15] !== b.request.elicitation.browserAuth || t[16] !== b.status
        ? ((e = (0, $.jsx)(`div`, {
            role: `status`,
            className: `my-auto`,
            children: (0, $.jsx)(De, {
              browserAuth: b.request.elicitation.browserAuth,
              status: b.status,
            }),
          })),
          (t[15] = b.request.elicitation.browserAuth),
          (t[16] = b.status),
          (t[17] = e))
        : (e = t[17]),
        (T = e));
    } else {
      let e;
      (t[18] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(q, { status: `failed` })), (t[18] = e))
        : (e = t[18]),
        (T = e));
    }
  } else if (
    (x || (o === `connected` && !c.isLoading && c.isCapable)) &&
    S != null &&
    !C
  ) {
    E = S.elicitation.kind === `browserAuth` ? `form` : `existing`;
    let e;
    t[19] !== S || t[20] !== _.identity
      ? ((e = (e) =>
          v((t) =>
            t.identity === _.identity
              ? {
                  identity: t.identity,
                  response: e == null ? null : { request: S, status: e },
                }
              : t,
          )),
        (t[19] = S),
        (t[20] = _.identity),
        (t[21] = e))
      : (e = t[21]);
    let r;
    (t[22] !== S || t[23] !== _.identity || t[24] !== e || t[25] !== n
      ? ((r = (0, $.jsx)(he.Provider, {
          value: !1,
          children: (0, $.jsx)(
            Ue,
            {
              conversationId: n,
              hostId: i,
              pendingRequest: S,
              onResponseChange: e,
            },
            _.identity,
          ),
        })),
        (t[22] = S),
        (t[23] = _.identity),
        (t[24] = e),
        (t[25] = n),
        (t[26] = r))
      : (r = t[26]),
      (T = r));
  } else if (a === `connecting`) {
    E = `form`;
    let e;
    (t[27] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(q, { status: `connecting` })), (t[27] = e))
      : (e = t[27]),
      (T = e));
  } else {
    E = `form`;
    let e;
    (t[28] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(q, {
          status: `unavailable`,
          children: (0, $.jsx)(d, {
            color: `secondary`,
            onClick: Ye,
            children: (0, $.jsx)(m, {
              id: `elicitation.page.retry`,
              defaultMessage: `Check again`,
              description: `Button to reconnect and look for the same pending request without starting a new agent turn`,
            }),
          }),
        })),
        (t[28] = e))
      : (e = t[28]),
      (T = e));
  }
  let D;
  t[29] === n
    ? (D = t[30])
    : ((D = (0, $.jsx)(me, { conversationId: n, hostId: i })),
      (t[29] = n),
      (t[30] = D));
  let O;
  t[31] !== T || t[32] !== E
    ? ((O = (0, $.jsx)(J, { presentation: E, children: T })),
      (t[31] = T),
      (t[32] = E),
      (t[33] = O))
    : (O = t[33]);
  let k;
  return (
    t[34] !== D || t[35] !== O
      ? ((k = (0, $.jsxs)($.Fragment, { children: [D, O] })),
        (t[34] = D),
        (t[35] = O),
        (t[36] = k))
      : (k = t[36]),
    k
  );
}
function Ye() {
  return window.location.reload();
}
function Xe(e) {
  return { ...e, response: null };
}
var Ze, Qe, $, $e, et, tt, nt;
function rt() {
  return (rt = e(() => {
    ((Ze = G()),
      F(),
      le(),
      (Qe = j()),
      g(),
      O(),
      se(),
      c(),
      pe(),
      f(),
      I(),
      k(),
      Ce(),
      U(),
      fe(),
      _(),
      de(),
      u(),
      z(),
      Ee(),
      ke(),
      Ke(),
      Oe(),
      ($ = P()),
      t(),
      ($e = y({
        thread_id: ae().nullable(),
        request_id: l().min(1).max(512).nullable(),
        room_id: l().min(1).max(2048).nullable(),
        message_id: l().min(1).max(2048).nullable(),
      })
        .refine(({ room_id: e, message_id: t }) => (e == null) == (t == null))
        .refine(
          ({ room_id: e, thread_id: t, request_id: n }) =>
            e != null || (t != null && n != null),
        )),
      (et = x(
        async () =>
          (
            await v(
              async () => {
                let { MessagingElicitationPage: e } = await import(
                  `./page-501bbad6c55b.js`
                );
                return { MessagingElicitationPage: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                18, 19, 20, 21, 22, 23, 24,
              ]),
              import.meta.url,
            )
          ).MessagingElicitationPage,
        {
          fallback: (0, $.jsx)(J, {
            children: (0, $.jsx)(q, { status: `connecting` }),
          }),
          errorFallback: (0, $.jsx)(J, {
            children: (0, $.jsx)(q, { status: `unavailable` }),
          }),
        },
      )),
      (tt = x(
        async () =>
          (
            await v(
              async () => {
                let { RootMessagingElicitationPage: e } = await import(
                  `./root-page-17f0c3976508.js`
                );
                return { RootMessagingElicitationPage: e };
              },
              __vite__mapDeps([
                25, 2, 1, 3, 5, 6, 22, 23, 24, 4, 7, 8, 9, 10, 11, 12, 13, 14,
                15, 16, 17, 18, 19, 20, 21,
              ]),
              import.meta.url,
            )
          ).RootMessagingElicitationPage,
        {
          fallback: (0, $.jsx)(J, {
            children: (0, $.jsx)(q, { status: `connecting` }),
          }),
          errorFallback: (0, $.jsx)(J, {
            children: (0, $.jsx)(q, { status: `unavailable` }),
          }),
        },
      )),
      (nt = a(
        o,
        (e) => `connecting`,
        (e, { get: t, scope: r, set: a }) => {
          let o = t(R, i);
          if (o == null) {
            a(`connecting`);
            return;
          }
          let s = null,
            c = !1,
            l = !1,
            u = (t) => {
              let n = o.rpc.resumeConversation({
                conversationId: e,
                preserveServerConfiguration: !0,
                model: null,
                reasoningEffort: null,
                workspaceRoots: [`/`],
              });
              ((s = n),
                n.then(
                  (e) => {
                    if ((e[Symbol.dispose](), s !== n)) return;
                    s = null;
                    let i = r.get(w, { name: `codex.browser.execution` });
                    if (
                      t &&
                      e.status === `not-ready` &&
                      e.reason === `canceled` &&
                      !i.isLoading &&
                      i.isCapable &&
                      r.get(B, `local`) === `connected`
                    ) {
                      u(!1);
                      return;
                    }
                    ((c = e.status !== `ready`), a(c ? `error` : `ready`));
                  },
                  () => {
                    s === n && ((s = null), (c = !0), a(`error`));
                  },
                ));
            },
            d = r.watch(({ get: t }) => {
              let r = t(B, i),
                o = t(w, { name: `codex.browser.execution` }),
                d = t(n, e);
              if (!o.isLoading) {
                if (!o.isCapable) {
                  (s?.[Symbol.dispose](), (s = null), a(`error`));
                  return;
                }
                if (!(s != null || c)) {
                  if (l && r !== `connected`) {
                    a(`error`);
                    return;
                  }
                  if (!d && l) {
                    a(`ready`);
                    return;
                  }
                  (a(`connecting`), (l = !0), u(r !== `connected`));
                }
              }
            });
          return () => {
            (d(), s?.[Symbol.dispose](), (s = null));
          };
        },
        { autoDispose: !0, owner: (e) => e },
      )));
  }))();
}
rt();
export { qe as StandaloneElicitationPage };
//# sourceMappingURL=page-fe154a99f53c.js.map
