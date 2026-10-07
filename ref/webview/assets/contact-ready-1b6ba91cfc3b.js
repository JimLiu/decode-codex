import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BS as t,
  Cl as n,
  El as r,
  Hcn as i,
  LE as a,
  ME as o,
  NE as s,
  Nin as c,
  Oin as l,
  PE as u,
  RE as d,
  Rin as f,
  Tl as p,
  Ucn as m,
  VS as h,
  _7t as g,
  cfn as _,
  eln as v,
  f7t as y,
  gtt as b,
  sfn as x,
  vtt as S,
  wl as ee,
} from "./app-shared-122c56612a72.js";
import {
  D2 as te,
  Dhn as ne,
  Ehn as C,
  Fhn as w,
  Ihn as re,
  Lhn as ie,
  Mhn as T,
  O2 as E,
  Rhn as D,
  _4 as O,
  eyn as k,
  g4 as ae,
  khn as oe,
  tyn as A,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as j,
  o as M,
  r as N,
  s as P,
  t as F,
} from "./text-message-instructions-8432c08d3ac5.js";
var I;
function L() {
  return (L = e(() => {
    I = `` + new URL(`microsoft-teams-4b573a2cd78d.svg`, import.meta.url).href;
  }))();
}
var R, z, B, V, H, U, W, G, K, q, J, Y, se, ce, le, ue, de, fe, pe, X;
function Z() {
  return (Z = e(() => {
    ((R = `_phone_1hlbp_4`),
      (z = `_phoneScreen_1hlbp_17`),
      (B = `_phoneStatusBar_1hlbp_26`),
      (V = `_phoneStatus_1hlbp_26`),
      (H = `_phoneSignal_1hlbp_47`),
      (U = `_phoneBattery_1hlbp_72`),
      (W = `_message_1hlbp_94`),
      (G = `_messageHeader_1hlbp_106`),
      (K = `_messageHeading_1hlbp_116`),
      (q = `_messageBrandIcon_1hlbp_124`),
      (J = `_messageSend_1hlbp_128`),
      (Y = `_messageRecipients_1hlbp_135`),
      (se = `_messageRecipient_1hlbp_135`),
      (ce = `_messageAvatar_1hlbp_160`),
      (le = `_messageRemove_1hlbp_166`),
      (ue = `_messageSubject_1hlbp_170`),
      (de = `_messageBody_1hlbp_180`),
      (fe = `_emailBody_1hlbp_186`),
      (pe = `_slackBody_1hlbp_193`),
      (X = {
        phone: R,
        phoneScreen: z,
        phoneStatusBar: B,
        phoneStatus: V,
        phoneSignal: H,
        phoneBattery: U,
        message: W,
        messageHeader: G,
        messageHeading: K,
        messageBrandIcon: q,
        messageSend: J,
        messageRecipients: Y,
        messageRecipient: se,
        messageAvatar: ce,
        messageRemove: le,
        messageSubject: ue,
        messageBody: de,
        emailBody: fe,
        slackBody: pe,
      }));
  }))();
}
function me(e) {
  let n = (0, Q.c)(32),
    {
      conversationId: r,
      method: i,
      destination: a,
      recipientName: l,
      preview: u,
    } = e,
    d = f(),
    p = (0, ye.useId)(),
    m = i === `slack` || i === `teams`,
    h;
  n[0] === l ? (h = n[1]) : ((h = l?.trim() || null), (n[0] = l), (n[1] = h));
  let g = h,
    _;
  n[2] !== g ||
  n[3] !== r ||
  n[4] !== a ||
  n[5] !== m ||
  n[6] !== i ||
  n[7] !== u
    ? ((_ =
        i === `text`
          ? (0, $.jsx)(M, {
              description: null,
              children: (0, $.jsx)(j, { destination: a, conversationId: r }),
            })
          : (u ??
            (0, $.jsx)(ge, {
              conversationId: r,
              method: i,
              recipient: m ? g : a,
            }))),
      (n[2] = g),
      (n[3] = r),
      (n[4] = a),
      (n[5] = m),
      (n[6] = i),
      (n[7] = u),
      (n[8] = _))
    : (_ = n[8]);
  let v;
  n[9] !== g || n[10] !== m || n[11] !== p
    ? ((v = m ? (0, $.jsx)(he, { id: p, recipient: g }) : null),
      (n[9] = g),
      (n[10] = m),
      (n[11] = p),
      (n[12] = v))
    : (v = n[12]);
  let y;
  n[13] !== r || n[14] !== a || n[15] !== i
    ? ((y =
        i === `text`
          ? (0, $.jsx)(`div`, {
              className: `flex gap-2`,
              children: (0, $.jsx)(F, { destination: a, conversationId: r }),
            })
          : null),
      (n[13] = r),
      (n[14] = a),
      (n[15] = i),
      (n[16] = y))
    : (y = n[16]);
  let b;
  n[17] !== a || n[18] !== d || n[19] !== i
    ? ((b =
        i === `email`
          ? (0, $.jsxs)(`div`, {
              className: `flex h-10 min-w-0 items-center justify-between gap-2 overflow-hidden rounded-xl border border-default bg-primary-soft ps-3 pe-1`,
              role: `group`,
              "aria-label": d.formatMessage({
                id: `restricted.aeon.contact.emailAddress.yourDot`,
                defaultMessage: `Your dot’s email address`,
                description: `Accessible label for the copyable email address after setting up dot. Keep dot lowercase and untranslated.`,
              }),
              children: [
                (0, $.jsx)(`span`, {
                  className: `min-w-0 truncate text-sm text-default select-text`,
                  children: a,
                }),
                (0, $.jsx)(o, {
                  color: `primary`,
                  radius: `full`,
                  size: `compact`,
                  onClick: (e) => void t(a, e),
                  children: (0, $.jsx)(c, {
                    id: `restricted.aeon.contact.copyAddress`,
                    defaultMessage: `Copy`,
                    description: `Copies the dot email address shown beside this button`,
                  }),
                }),
              ],
            })
          : null),
      (n[17] = a),
      (n[18] = d),
      (n[19] = i),
      (n[20] = b))
    : (b = n[20]);
  let x;
  n[21] !== a || n[22] !== m || n[23] !== i || n[24] !== p
    ? ((x =
        i === `text`
          ? null
          : (0, $.jsx)(`div`, {
              className: `flex gap-2`,
              children: (0, $.jsxs)(s, {
                className: `flex-1`,
                href: i === `email` ? `mailto:${encodeURIComponent(a)}` : a,
                target: i === `teams` ? `_blank` : void 0,
                rel: i === `teams` ? `noopener noreferrer` : void 0,
                color: `primary`,
                size: `detailAction`,
                "aria-describedby": m ? p : void 0,
                onClick: (e) =>
                  A({
                    event: e,
                    href: i === `email` ? `mailto:${encodeURIComponent(a)}` : a,
                    initiator: `side_panel_menu`,
                    openTarget: i === `slack` ? void 0 : `external-browser`,
                  }),
                children: [
                  i === `email`
                    ? (0, $.jsx)(c, {
                        id: `restricted.aeon.contact.openEmail`,
                        defaultMessage: `Open Email`,
                        description: `Opens the user's email app with the dot's address as the recipient`,
                      })
                    : null,
                  i === `teams`
                    ? (0, $.jsx)(c, {
                        id: `restricted.aeon.contact.openTeams`,
                        defaultMessage: `Open Teams`,
                        description: `Opens the connected dot’s direct message in Microsoft Teams`,
                      })
                    : null,
                  i === `slack`
                    ? (0, $.jsx)(c, {
                        id: `restricted.aeon.slack.setup.open`,
                        defaultMessage: `Open Slack`,
                        description: `Opens the connected dot's direct message in Slack`,
                      })
                    : null,
                ],
              }),
            })),
      (n[21] = a),
      (n[22] = m),
      (n[23] = i),
      (n[24] = p),
      (n[25] = x))
    : (x = n[25]);
  let S;
  return (
    n[26] !== _ || n[27] !== v || n[28] !== y || n[29] !== b || n[30] !== x
      ? ((S = (0, $.jsxs)(`div`, {
          className: `flex min-w-0 flex-1 flex-col gap-6`,
          children: [_, v, y, b, x],
        })),
        (n[26] = _),
        (n[27] = v),
        (n[28] = y),
        (n[29] = b),
        (n[30] = x),
        (n[31] = S))
      : (S = n[31]),
    S
  );
}
function he(e) {
  let t = (0, Q.c)(6),
    { id: n, recipient: r } = e,
    i = r != null,
    a;
  t[0] !== r || t[1] !== i
    ? ((a = (0, $.jsx)(c, {
        id: `restricted.aeon.contact.channelRecipient.dot.productName`,
        defaultMessage: `{hasRecipient, select, true {Message recipient: @{recipient}} other {Message recipient: your {dot}}}`,
        description: `Screen reader description giving the public recipient for a Slack or Microsoft Teams contact action. dot is a common noun for the agent and must remain untranslated.`,
        values: { recipient: r, hasRecipient: i, dot: `dot` },
      })),
      (t[0] = r),
      (t[1] = i),
      (t[2] = a))
    : (a = t[2]);
  let o;
  return (
    t[3] !== n || t[4] !== a
      ? ((o = (0, $.jsx)(`span`, { id: n, className: `sr-only`, children: a })),
        (t[3] = n),
        (t[4] = a),
        (t[5] = o))
      : (o = t[5]),
    o
  );
}
function ge(e) {
  let t = (0, Q.c)(48),
    { conversationId: n, method: r, recipient: o } = e,
    s = f(),
    l = g(ne, n),
    u = g(oe, n),
    d = u ?? l,
    m;
  t[0] === s ? (m = t[1]) : ((m = s.formatMessage(ie)), (t[0] = s), (t[1] = m));
  let h = m,
    _ = d != null && !re(d) && (u != null || d !== h) ? d : h,
    v = g(ae, n),
    y;
  t[2] !== r || t[3] !== o
    ? ((y = r === `slack` || r === `teams` ? ve(o) : o),
      (t[2] = r),
      (t[3] = o),
      (t[4] = y))
    : (y = t[4]);
  let x = y,
    S = r === `email` ? `items-start pt-6` : `items-center`,
    C;
  t[5] === S
    ? (C = t[6])
    : ((C = i(`flex h-full min-w-0 justify-center`, S)),
      (t[5] = S),
      (t[6] = C));
  let w;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = i(X.message, `border-default bg-surface shadow-sm`)), (t[7] = w))
    : (w = t[7]);
  let T;
  t[8] === r
    ? (T = t[9])
    : ((T =
        r === `email`
          ? (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(`span`, {
                  className: X.messageBrandIcon,
                  children: (0, $.jsx)(a, { asset: p }),
                }),
                (0, $.jsx)(c, {
                  id: `restricted.aeon.contact.preview.emailHeading`,
                  defaultMessage: `Send email message`,
                  description: `Heading of the miniature email composer in contact setup`,
                }),
              ],
            })
          : null),
      (t[8] = r),
      (t[9] = T));
  let E;
  t[10] === r
    ? (E = t[11])
    : ((E =
        r === `slack`
          ? (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(`span`, {
                  className: X.messageBrandIcon,
                  children: (0, $.jsx)(a, { asset: ee }),
                }),
                (0, $.jsx)(c, {
                  id: `restricted.aeon.contact.preview.slackHeading`,
                  defaultMessage: `Send Slack message`,
                  description: `Heading of the miniature Slack composer in contact setup`,
                }),
              ],
            })
          : null),
      (t[10] = r),
      (t[11] = E));
  let D;
  t[12] === r
    ? (D = t[13])
    : ((D =
        r === `teams`
          ? (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(`img`, { src: I, alt: ``, width: 12, height: 12 }),
                (0, $.jsx)(c, {
                  id: `restricted.aeon.contact.preview.teamsHeading`,
                  defaultMessage: `Send Teams message`,
                  description: `Heading of the miniature Microsoft Teams composer in contact setup`,
                }),
              ],
            })
          : null),
      (t[12] = r),
      (t[13] = D));
  let O;
  t[14] !== T || t[15] !== E || t[16] !== D
    ? ((O = (0, $.jsxs)(`div`, {
        className: X.messageHeading,
        children: [T, E, D],
      })),
      (t[14] = T),
      (t[15] = E),
      (t[16] = D),
      (t[17] = O))
    : (O = t[17]);
  let k;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, $.jsx)(`span`, {
        className: i(
          X.messageSend,
          `shrink-0 rounded-full bg-primary-solid text-primary-solid`,
        ),
        children: (0, $.jsx)(c, {
          id: `restricted.aeon.contact.preview.sendMessage`,
          defaultMessage: `Send message`,
          description: `Decorative send label in the miniature email, Slack, or Teams composer; it is not a real action`,
        }),
      })),
      (t[18] = k))
    : (k = t[18]);
  let A;
  t[19] === O
    ? (A = t[20])
    : ((A = (0, $.jsxs)(`div`, {
        className: X.messageHeader,
        children: [O, k],
      })),
      (t[19] = O),
      (t[20] = A));
  let j, M, N;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = i(X.messageRecipients, `text-tertiary`)),
      (M = (0, $.jsx)(c, {
        id: `restricted.aeon.contact.preview.to`,
        defaultMessage: `To`,
        description: `Recipient label in a decorative email, Slack, or Microsoft Teams message preview`,
      })),
      (N = i(X.messageRecipient, `rounded-full border-default`)),
      (t[21] = j),
      (t[22] = M),
      (t[23] = N))
    : ((j = t[21]), (M = t[22]), (N = t[23]));
  let P = v?.avatar ?? null,
    F;
  t[24] !== n || t[25] !== P
    ? ((F = (0, $.jsx)(te, {
        className: X.messageAvatar,
        avatar: P,
        identity: n,
      })),
      (t[24] = n),
      (t[25] = P),
      (t[26] = F))
    : (F = t[26]);
  let L;
  t[27] === x
    ? (L = t[28])
    : ((L = (0, $.jsx)(`span`, {
        className: `truncate text-default`,
        children: x,
      })),
      (t[27] = x),
      (t[28] = L));
  let R;
  t[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, $.jsx)(`span`, {
        className: X.messageRemove,
        children: (0, $.jsx)(b, {}),
      })),
      (t[29] = R))
    : (R = t[29]);
  let z;
  t[30] !== F || t[31] !== L
    ? ((z = (0, $.jsxs)(`span`, { className: N, children: [F, L, R] })),
      (t[30] = F),
      (t[31] = L),
      (t[32] = z))
    : (z = t[32]);
  let B;
  t[33] === r
    ? (B = t[34])
    : ((B =
        r === `email`
          ? (0, $.jsx)(`span`, {
              className: `ms-auto shrink-0`,
              children: (0, $.jsx)(c, {
                id: `restricted.aeon.contact.preview.emailRecipients`,
                defaultMessage: `Cc Bcc`,
                description: `Decorative carbon-copy and blind-carbon-copy labels in a miniature email composer`,
              }),
            })
          : null),
      (t[33] = r),
      (t[34] = B));
  let V;
  t[35] !== z || t[36] !== B
    ? ((V = (0, $.jsxs)(`div`, { className: j, children: [M, z, B] })),
      (t[35] = z),
      (t[36] = B),
      (t[37] = V))
    : (V = t[37]);
  let H;
  t[38] !== _ || t[39] !== r
    ? ((H =
        r === `email`
          ? (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(`p`, {
                  className: X.messageSubject,
                  children: (0, $.jsx)(c, {
                    id: `restricted.aeon.contact.preview.emailSubject`,
                    defaultMessage: `Help me prep for tomorrow’s meeting`,
                    description: `Example subject in the decorative email composer in contact setup`,
                  }),
                }),
                (0, $.jsxs)(`div`, {
                  className: i(X.messageBody, X.emailBody),
                  children: [
                    (0, $.jsx)(`p`, {
                      children: (0, $.jsx)(c, {
                        id: `restricted.aeon.contact.preview.emailGreeting`,
                        defaultMessage: `Hey {name},`,
                        description: `Example greeting in the decorative email composer; name is the assistant’s private nickname or the lowercase term dot`,
                        values: { name: _ },
                      }),
                    }),
                    (0, $.jsx)(`p`, {
                      children: (0, $.jsx)(c, {
                        id: `restricted.aeon.contact.preview.emailBodyLines`,
                        defaultMessage: `Can you summarize the thread below and pull out any decisions we need to make? There’s been a lot of back and forth, and I want to make sure I’m caught up before we meet.<br></br><br></br>I’d love a quick overview of where things stand, any open questions, and a few talking points.<br></br><br></br>Please flag anything that might affect the timeline, especially if we’re still waiting on someone’s input.`,
                        description: `Fictional email body in the miniature contact setup illustration; no email is sent. Paired br tags separate the requests with blank lines.`,
                        values: { br: _e },
                      }),
                    }),
                    (0, $.jsx)(`p`, {
                      children: (0, $.jsx)(c, {
                        id: `restricted.aeon.contact.preview.emailFollowup`,
                        defaultMessage: `If there’s anything I should read beforehand, send that my way too.`,
                        description: `Final sentence of a fictional email in the contact setup illustration`,
                      }),
                    }),
                  ],
                }),
              ],
            })
          : (0, $.jsx)(`p`, {
              className: i(X.messageBody, X.slackBody),
              children: (0, $.jsx)(c, {
                id: `restricted.aeon.contact.preview.slackBody`,
                defaultMessage: `Let’s move our meeting to Wednesday so I can join after the design onsite. Happy to find another time that works for you!`,
                description: `Fictional request in the miniature Slack or Teams composer in contact setup; no message is sent`,
              }),
            })),
      (t[38] = _),
      (t[39] = r),
      (t[40] = H))
    : (H = t[40]);
  let U;
  t[41] !== A || t[42] !== V || t[43] !== H
    ? ((U = (0, $.jsxs)(`div`, { className: w, children: [A, V, H] })),
      (t[41] = A),
      (t[42] = V),
      (t[43] = H),
      (t[44] = U))
    : (U = t[44]);
  let W;
  return (
    t[45] !== U || t[46] !== C
      ? ((W = (0, $.jsx)(`div`, {
          className: `h-55.5 min-w-0 shrink-0 overflow-hidden rounded-2xl bg-text/5 px-6 text-start select-none @max-xs/contact-setup:h-88`,
          "aria-hidden": !0,
          inert: !0,
          children: (0, $.jsx)(`div`, { className: C, children: U }),
        })),
        (t[45] = U),
        (t[46] = C),
        (t[47] = W))
      : (W = t[47]),
    W
  );
}
function _e() {
  return (0, $.jsx)(`br`, {});
}
function ve(e) {
  return e == null
    ? (0, $.jsx)(c, {
        id: `restricted.aeon.contact.unnamedChannelRecipient.productName`,
        defaultMessage: `your {dot}`,
        description: `Default recipient in a Slack or Microsoft Teams preview before the public name is available. dot is a common noun for the agent and must remain untranslated.`,
        values: { dot: `dot` },
      })
    : `@${e}`;
}
var Q, ye, $;
function be() {
  return (be = e(() => {
    ((Q = x()),
      r(),
      n(),
      m(),
      y(),
      (ye = _()),
      l(),
      u(),
      k(),
      d(),
      S(),
      L(),
      C(),
      T(),
      D(),
      h(),
      E(),
      w(),
      O(),
      P(),
      N(),
      Z(),
      ($ = v()));
  }))();
}
export { L as a, Z as i, be as n, I as o, X as r, me as t };
//# sourceMappingURL=contact-ready-1b6ba91cfc3b.js.map
