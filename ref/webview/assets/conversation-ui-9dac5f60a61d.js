import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  GJt as n,
  GS as r,
  Hcn as i,
  KJt as a,
  KS as o,
  ME as s,
  Nin as c,
  Oin as l,
  PE as u,
  US as d,
  Ucn as f,
  WS as p,
  YS as m,
  ZS as h,
  _7t as g,
  cfn as _,
  eC as v,
  eln as y,
  f7t as b,
  m7t as x,
  sfn as S,
  tC as C,
  y7t as w,
} from "./app-shared-122c56612a72.js";
import {
  COn as T,
  Wxn as E,
  bX as D,
  nZt as O,
  tZt as k,
  yX as A,
} from "./app-initial-69cd8dbddec5.js";
import { i as j, n as M, t as N } from "./disclosure-state-b6c82e6213c5.js";
function P(e) {
  let t = (0, B.c)(11),
    { state: n } = e,
    r = n.status === `ready` ? n.context : n,
    i = r.businessName ?? null,
    a = r.logoUrl ?? null,
    o;
  t[0] !== i || t[1] !== a
    ? ((o = (0, H.jsx)(A, { alt: ``, name: i, size: `md`, src: a })),
      (t[0] = i),
      (t[1] = a),
      (t[2] = o))
    : (o = t[2]);
  let s;
  t[3] === r.businessName
    ? (s = t[4])
    : ((s = (0, H.jsx)(`span`, {
        className: `truncate text-sm font-semibold`,
        children: (0, H.jsx)(R, { businessName: r.businessName }),
      })),
      (t[3] = r.businessName),
      (t[4] = s));
  let l;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, H.jsx)(`span`, {
        className: `truncate text-xs font-normal text-secondary`,
        children: (0, H.jsx)(c, {
          id: `chatgpt.ads.business_agent.thread_header.subtitle`,
          defaultMessage: `Business chat`,
          description: `Short subtitle beneath the business name in the header of a Business Agent conversation. It tells an end user that the custom GPT chat represents a business. Keep this compact enough to fit on one line; there are no placeholders or formatting.`,
        }),
      })),
      (t[5] = l))
    : (l = t[5]);
  let u;
  t[6] === s
    ? (u = t[7])
    : ((u = (0, H.jsxs)(`div`, {
        className: `flex min-w-0 flex-col text-start`,
        children: [s, l],
      })),
      (t[6] = s),
      (t[7] = u));
  let d;
  return (
    t[8] !== o || t[9] !== u
      ? ((d = (0, H.jsxs)(`div`, {
          className: `flex min-w-0 items-center gap-2 select-none`,
          children: [o, u],
        })),
        (t[8] = o),
        (t[9] = u),
        (t[10] = d))
      : (d = t[10]),
    d
  );
}
function F(e) {
  let t = (0, B.c)(16),
    { context: n } = e,
    r = n.businessName ?? null,
    i = n.logoUrl ?? null,
    a;
  t[0] !== r || t[1] !== i
    ? ((a = (0, H.jsx)(A, { alt: ``, name: r, size: `md`, src: i })),
      (t[0] = r),
      (t[1] = i),
      (t[2] = a))
    : (a = t[2]);
  let o;
  t[3] === n.businessName
    ? (o = t[4])
    : ((o = (0, H.jsx)(R, { businessName: n.businessName })),
      (t[3] = n.businessName),
      (t[4] = o));
  let s;
  t[5] === n.businessName
    ? (s = t[6])
    : ((s = (0, H.jsx)(z, { businessName: n.businessName })),
      (t[5] = n.businessName),
      (t[6] = s));
  let c;
  t[7] === n.notice
    ? (c = t[8])
    : ((c = n.notice?.trim() ? (0, H.jsx)(`p`, { children: n.notice }) : null),
      (t[7] = n.notice),
      (t[8] = c));
  let l;
  t[9] !== s || t[10] !== c
    ? ((l = (0, H.jsxs)(`div`, {
        className: `flex flex-col gap-1`,
        children: [s, c],
      })),
      (t[9] = s),
      (t[10] = c),
      (t[11] = l))
    : (l = t[11]);
  let u;
  return (
    t[12] !== a || t[13] !== o || t[14] !== l
      ? ((u = (0, H.jsx)(k, {
          variant: `callout`,
          layout: `verticalIcon`,
          icon: a,
          title: o,
          content: l,
        })),
        (t[12] = a),
        (t[13] = o),
        (t[14] = l),
        (t[15] = u))
      : (u = t[15]),
    u
  );
}
function I(e) {
  let t = (0, B.c)(15),
    { state: n, onStarterPromptSelect: r } = e,
    i = n.status === `ready` ? n.context : n,
    a;
  if (
    t[0] !== i.businessName ||
    t[1] !== i.logoUrl ||
    t[2] !== i.showConversationStarters ||
    t[3] !== r ||
    t[4] !== n.context ||
    t[5] !== n.status
  ) {
    let e =
        n.status === `ready` && i.showConversationStarters
          ? n.context.conversationStarters?.slice(0, 4)
          : void 0,
      o = i.businessName ?? null,
      l = i.logoUrl ?? null,
      u;
    t[7] !== o || t[8] !== l
      ? ((u = (0, H.jsx)(A, { alt: ``, name: o, size: `lg`, src: l })),
        (t[7] = o),
        (t[8] = l),
        (t[9] = u))
      : (u = t[9]);
    let d;
    t[10] === i.businessName
      ? (d = t[11])
      : ((d = (0, H.jsx)(`h1`, {
          className: `heading-xl font-normal text-default select-none`,
          children: (0, H.jsx)(R, { businessName: i.businessName }),
        })),
        (t[10] = i.businessName),
        (t[11] = d));
    let f;
    (t[12] !== n.context || t[13] !== n.status
      ? ((f =
          n.status === `ready`
            ? (0, H.jsx)(F, { context: n.context })
            : (0, H.jsx)(k, {
                ariaLive: `polite`,
                role: n.status === `failed` ? `alert` : `status`,
                type: n.status === `failed` ? `error` : `normal`,
                content:
                  n.status === `failed`
                    ? (0, H.jsx)(c, {
                        id: `chatgptConversations.businessAgent.unavailable`,
                        defaultMessage: `This Business Agent is unavailable. Please return to the ad and try again`,
                        description: `Error on a Business Agent chat destination when creating its interaction fails; sending is unavailable and the user can retry from the original ad`,
                      })
                    : (0, H.jsx)(c, {
                        id: `chatgptConversations.businessAgent.loading`,
                        defaultMessage: `Opening Business Agent…`,
                        description: `Loading status on a Business Agent chat destination while its interaction is being created`,
                      }),
              })),
        (t[12] = n.context),
        (t[13] = n.status),
        (t[14] = f))
      : (f = t[14]),
      (a = (0, H.jsxs)(`div`, {
        className: `mx-auto flex w-[min(100%,var(--thread-content-max-width))] min-w-0 flex-col items-center gap-3 px-panel text-center`,
        children: [
          u,
          d,
          f,
          e != null &&
          (e.length > 1 ||
            (e.length === 1 &&
              n.status === `ready` &&
              n.context.disablePrefill === !0))
            ? (0, H.jsx)(`div`, {
                className: `mt-3 flex flex-wrap justify-center gap-2 select-none`,
                children: e.map((e) =>
                  (0, H.jsx)(
                    s,
                    {
                      color: `secondary`,
                      size: `medium`,
                      disabled: r == null,
                      onClick: () => r?.(e),
                      children: e,
                    },
                    e,
                  ),
                ),
              })
            : null,
        ],
      })),
      (t[0] = i.businessName),
      (t[1] = i.logoUrl),
      (t[2] = i.showConversationStarters),
      (t[3] = r),
      (t[4] = n.context),
      (t[5] = n.status),
      (t[6] = a));
  } else a = t[6];
  return a;
}
function L(e) {
  let n = (0, B.c)(10),
    { context: i, onPresented: a } = e,
    [l, u] = (0, V.useState)(i.showDisclosureModal === !0),
    f;
  n[0] === a
    ? (f = n[1])
    : ((f = { onOpenAutoFocus: a }), (n[0] = a), (n[1] = f));
  let m;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (e) => {
        (e.preventDefault(), u(!1));
      }),
      (n[2] = m))
    : (m = n[2]);
  let g;
  n[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, H.jsx)(o, {
        children: (0, H.jsx)(r, {
          title: (0, H.jsx)(v, {
            children: (0, H.jsx)(c, {
              id: `chatgptConversations.businessAgent.disclosureTitle`,
              defaultMessage: `About chats with businesses`,
              description: `Title of the disclosure explaining what happens when someone chats directly with a business`,
            }),
          }),
        }),
      })),
      (n[3] = g))
    : (g = n[3]);
  let _;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, H.jsx)(r, {
        titleSize: `base`,
        subtitleTone: `secondary`,
        title: (0, H.jsx)(`h3`, {
          children: (0, H.jsx)(c, {
            id: `chatgptConversations.businessAgent.disclosureAdviceTitle`,
            defaultMessage: `Get instant advice from experts`,
            description: `Heading explaining that business chats let people get advice directly from a business`,
          }),
        }),
        subtitle: (0, H.jsx)(c, {
          id: `chatgptConversations.businessAgent.disclosureAdviceBody`,
          defaultMessage: `Chat directly with businesses about what they have to offer`,
          description: `Description explaining that a person can ask a business about its offerings`,
        }),
      })),
      (n[4] = _))
    : (_ = n[4]);
  let y;
  n[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, H.jsx)(o, {
        children: (0, H.jsx)(t, {
          asChild: !0,
          children: (0, H.jsxs)(`div`, {
            className: `flex flex-col gap-4`,
            children: [
              _,
              (0, H.jsx)(r, {
                titleSize: `base`,
                subtitleTone: `secondary`,
                title: (0, H.jsx)(`h3`, {
                  children: (0, H.jsx)(c, {
                    id: `chatgptConversations.businessAgent.disclosurePrivacyTitle`,
                    defaultMessage: `Businesses can see these chats`,
                    description: `Heading warning that a business can see messages sent in a chat with that business`,
                  }),
                }),
                subtitle: (0, H.jsx)(c, {
                  id: `chatgptConversations.businessAgent.disclosurePrivacyBody`,
                  defaultMessage: `Businesses will use data from these chats according to their privacy policies. Your chats with ChatGPT remain private.`,
                  description: `Description explaining how businesses may use chat data and clarifying that ordinary ChatGPT chats remain private`,
                }),
              }),
            ],
          }),
        }),
      })),
      (n[5] = y))
    : (y = n[5]);
  let b;
  n[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, H.jsxs)(d, {
        as: `form`,
        onSubmit: m,
        children: [
          g,
          y,
          (0, H.jsx)(o, {
            children: (0, H.jsx)(p, {
              children: (0, H.jsx)(s, {
                color: `primary`,
                type: `submit`,
                children: (0, H.jsx)(c, {
                  id: `chatgptConversations.businessAgent.disclosureContinue`,
                  defaultMessage: `Continue`,
                  description: `Button dismissing the data-sharing disclosure for a Business Agent conversation`,
                }),
              }),
            }),
          }),
        ],
      })),
      (n[6] = b))
    : (b = n[6]);
  let x;
  return (
    n[7] !== l || n[8] !== f
      ? ((x = (0, H.jsx)(h, {
          open: l,
          onOpenChange: u,
          contentProps: f,
          children: b,
        })),
        (n[7] = l),
        (n[8] = f),
        (n[9] = x))
      : (x = n[9]),
    x
  );
}
function R(e) {
  let t = (0, B.c)(2),
    { businessName: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = n?.trim()
          ? (0, H.jsx)(H.Fragment, { children: n })
          : (0, H.jsx)(c, {
              id: `chatgpt.ads.business_agent.disclosure.fallback_name`,
              defaultMessage: `Business Agent`,
              description: `Fallback heading in the compact data-sharing disclosure shown at the top of every organic or sponsored Business Agent conversation. Use a short neutral title that fits on one line. This appears when the business has not supplied a display name.`,
            })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function z(e) {
  let t = (0, B.c)(2),
    { businessName: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = n?.trim()
          ? (0, H.jsx)(c, {
              id: `chatgpt.ads.business_agent.disclosure.named.body`,
              defaultMessage: `Messages you send in this chat may be shared with {businessName}`,
              values: { businessName: n.trim() },
              description: `Privacy disclosure displayed below the business name at the top of every Business Agent conversation, whether the person found the business organically or through an advertisement. Explain clearly and neutrally that conversation messages may be shared. The {businessName} placeholder is the nonblank display name supplied by the business and may be long.`,
            })
          : (0, H.jsx)(c, {
              id: `chatgpt.ads.business_agent.disclosure.unnamed.body`,
              defaultMessage: `Messages you send in this chat may be shared with the business operating this Business Agent`,
              description: `Privacy disclosure displayed below the generic Business Agent heading at the top of every Business Agent conversation, whether discovered organically or through an advertisement. Explain clearly and neutrally that conversation messages may be shared with the business. This version is used when no business display name is available and has no placeholders.`,
            })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var B, V, H;
function U() {
  return (U = e(() => {
    ((B = S()), (V = _()), l(), D(), O(), u(), C(), m(), (H = y()));
  }))();
}
function W(e) {
  let t = (0, J.c)(3),
    { conversationId: n, fallback: r } = e,
    i = g(T, n),
    a;
  return (
    t[0] !== r || t[1] !== i
      ? ((a = i == null ? r : (0, Y.jsx)(P, { state: i })),
        (t[0] = r),
        (t[1] = i),
        (t[2] = a))
      : (a = t[2]),
    a
  );
}
function G(e) {
  let t = (0, J.c)(7),
    { className: n, conversationId: r } = e,
    a = g(T, r);
  if (a?.status !== `ready`) return null;
  let o;
  t[0] === n
    ? (o = t[1])
    : ((o = i(
        `mx-auto flex w-[min(100%,var(--thread-content-max-width))] min-w-0 flex-col gap-3 px-panel`,
        n,
      )),
      (t[0] = n),
      (t[1] = o));
  let s;
  t[2] === a.context
    ? (s = t[3])
    : ((s = (0, Y.jsx)(F, { context: a.context })),
      (t[2] = a.context),
      (t[3] = s));
  let c;
  return (
    t[4] !== o || t[5] !== s
      ? ((c = (0, Y.jsx)(`div`, { className: o, children: s })),
        (t[4] = o),
        (t[5] = s),
        (t[6] = c))
      : (c = t[6]),
    c
  );
}
function K(e) {
  let t = (0, J.c)(12),
    { conversationId: n, fallback: r, onStarterPromptSelect: i } = e,
    a = g(T, n);
  if (a == null) return r;
  let o;
  t[0] !== n || t[1] !== r || t[2] !== i || t[3] !== a
    ? ((o =
        a.status === `ready` && !a.context.showConversationStarters
          ? (0, Y.jsxs)(`div`, {
              className: `flex w-full min-w-0 flex-col gap-3`,
              children: [(0, Y.jsx)(G, { conversationId: n }), r],
            })
          : (0, Y.jsx)(I, { state: a, onStarterPromptSelect: i })),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a),
      (t[4] = o))
    : (o = t[4]);
  let s;
  t[5] !== n || t[6] !== a.context || t[7] !== a.status
    ? ((s =
        a.status === `ready`
          ? (0, Y.jsx)(
              q,
              { context: a.context, conversationId: n },
              a.context.interactionId,
            )
          : null),
      (t[5] = n),
      (t[6] = a.context),
      (t[7] = a.status),
      (t[8] = s))
    : (s = t[8]);
  let c;
  return (
    t[9] !== o || t[10] !== s
      ? ((c = (0, Y.jsxs)(Y.Fragment, { children: [o, s] })),
        (t[9] = o),
        (t[10] = s),
        (t[11] = c))
      : (c = t[11]),
    c
  );
}
function q(e) {
  let t = (0, J.c)(11),
    { context: r, conversationId: i } = e,
    a = x(n),
    o = w(M),
    s = o?.conversationId === i && o.ready;
  if (!s && r.showDisclosureModal !== !0) return null;
  let c;
  t[0] !== s || t[1] !== r || t[2] !== o
    ? ((c = s ? { ...r, showDisclosureModal: !o.presented } : r),
      (t[0] = s),
      (t[1] = r),
      (t[2] = o),
      (t[3] = c))
    : (c = t[3]);
  let l;
  t[4] !== s || t[5] !== i || t[6] !== a
    ? ((l = s ? () => N(a, i) : void 0),
      (t[4] = s),
      (t[5] = i),
      (t[6] = a),
      (t[7] = l))
    : (l = t[7]);
  let u;
  return (
    t[8] !== c || t[9] !== l
      ? ((u = (0, Y.jsx)(L, { context: c, onPresented: l })),
        (t[8] = c),
        (t[9] = l),
        (t[10] = u))
      : (u = t[10]),
    u
  );
}
var J, Y;
function X() {
  return (X = e(() => {
    ((J = S()), f(), b(), a(), E(), j(), U(), (Y = y()));
  }))();
}
export { X as i, W as n, K as r, G as t };
//# sourceMappingURL=conversation-ui-9dac5f60a61d.js.map
