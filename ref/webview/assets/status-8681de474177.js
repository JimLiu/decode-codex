import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  IE as n,
  Nin as r,
  Oin as i,
  eln as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
import { Mqt as s, jqt as c } from "./app-initial-69cd8dbddec5.js";
function l(e) {
  let n = (0, u.c)(24),
    { status: i, children: a } = e;
  if (i === `connecting`) {
    let e;
    n[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, d.jsx)(t, {})), (n[0] = e))
      : (e = n[0]);
    let i;
    return (
      n[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((i = (0, d.jsxs)(`div`, {
            role: `status`,
            className: `my-auto flex justify-center text-secondary`,
            children: [
              e,
              (0, d.jsx)(`span`, {
                className: `sr-only`,
                children: (0, d.jsx)(r, {
                  id: `elicitation.page.connecting`,
                  defaultMessage: `Connecting to your request…`,
                  description: `Status while the standalone request page reconnects to the task that needs user input`,
                }),
              }),
            ],
          })),
          (n[1] = i))
        : (i = n[1]),
      i
    );
  }
  if (i !== `unavailable`) {
    let e;
    n[2] === i
      ? (e = n[3])
      : ((e =
          i === `failed` &&
          (0, d.jsx)(r, {
            id: `elicitation.page.submissionFailed`,
            defaultMessage: `Couldn't submit your response`,
            description: `Heading when submitting a standalone approval response failed`,
          })),
        (n[2] = i),
        (n[3] = e));
    let t;
    n[4] === i
      ? (t = n[5])
      : ((t =
          i === `accepted` &&
          (0, d.jsx)(r, {
            id: `elicitation.page.responseSubmitted`,
            defaultMessage: `Response submitted`,
            description: `Heading after the user submits an approval response, without asserting that the action completed`,
          })),
        (n[4] = i),
        (n[5] = t));
    let o;
    n[6] === i
      ? (o = n[7])
      : ((o =
          i === `declined` &&
          (0, d.jsx)(r, {
            id: `elicitation.page.responseDeclined`,
            defaultMessage: `Request declined`,
            description: `Heading after the user submits a decline response`,
          })),
        (n[6] = i),
        (n[7] = o));
    let s;
    n[8] === i
      ? (s = n[9])
      : ((s =
          i === `canceled` &&
          (0, d.jsx)(r, {
            id: `elicitation.page.responseCanceled`,
            defaultMessage: `Request canceled`,
            description: `Heading after the user submits a cancel response, not merely after a modal is dismissed`,
          })),
        (n[8] = i),
        (n[9] = s));
    let l;
    n[10] !== e || n[11] !== t || n[12] !== o || n[13] !== s
      ? ((l = (0, d.jsxs)(`h1`, {
          className: `select-none`,
          children: [e, t, o, s],
        })),
        (n[10] = e),
        (n[11] = t),
        (n[12] = o),
        (n[13] = s),
        (n[14] = l))
      : (l = n[14]);
    let u;
    n[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((u = (0, d.jsx)(r, {
          id: `elicitation.page.checkConversationResult`,
          defaultMessage: `You can close this page and check the result in your conversation`,
          description: `Guidance to check the conversation after submitting or failing to submit an approval response`,
        })),
        (n[15] = u))
      : (u = n[15]);
    let f;
    n[16] === l
      ? (f = n[17])
      : ((f = (0, d.jsx)(c, { title: l, description: u })),
        (n[16] = l),
        (n[17] = f));
    let p;
    return (
      n[18] !== a || n[19] !== f
        ? ((p = (0, d.jsxs)(`div`, {
            role: `status`,
            className: `my-auto`,
            children: [f, a],
          })),
          (n[18] = a),
          (n[19] = f),
          (n[20] = p))
        : (p = n[20]),
      p
    );
  }
  let o;
  n[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, d.jsx)(`p`, {
        role: `status`,
        children: (0, d.jsx)(r, {
          id: `elicitation.page.unavailable`,
          defaultMessage: `This request is no longer available. It may already be answered or cancelled.`,
          description: `Message when the specific linked request cannot be shown; does not claim the request or task completed`,
        }),
      })),
      (n[21] = o))
    : (o = n[21]);
  let s;
  return (
    n[22] === a
      ? (s = n[23])
      : ((s = (0, d.jsxs)(`div`, {
          className: `my-auto flex flex-col gap-5`,
          children: [o, a],
        })),
        (n[22] = a),
        (n[23] = s)),
    s
  );
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = o()), i(), s(), n(), (d = a()));
  }))();
}
export { f as n, l as t };
//# sourceMappingURL=status-8681de474177.js.map
