import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  IE as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  eln as s,
  sfn as c,
} from "./app-shared-122c56612a72.js";
import { Uln as l, Vln as u } from "./app-initial-69cd8dbddec5.js";
import { n as d, t as f } from "./page-layout-6151cc34cfc5.js";
function p(e) {
  try {
    let t = `=`.repeat((4 - (e.length % 4)) % 4),
      n = atob((e + t).replace(/-/g, `+`).replace(/_/g, `/`)),
      r = 0n;
    for (let e = 0; e < n.length; e++) r = r * 256n + BigInt(n.charCodeAt(e));
    let [i, a] = r
      .toString(18)
      .replaceAll(`g`, `+`)
      .replaceAll(`h`, `:`)
      .split(`:`, 2);
    return i && a ? { identifier: i, proof: a } : null;
  } catch {
    return null;
  }
}
function m(e, t) {
  return `/account-link/error?${new URLSearchParams({ reason: e ?? ``, wid: t ?? `` })}`;
}
var h, g;
function _() {
  return (_ = e(() => {
    ((h = `https://wa.me/message/DB7L3M6A4NOYA1`),
      (g = `https://wa.me/message/7UNSEO7RBZLWI1`));
  }))();
}
function v(e) {
  let n = (0, x.c)(26),
    a;
  if (e.state === `confirm` || e.state === `loading`) {
    let e;
    (n[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, S.jsx)(i, {
          id: `account-link.confirm.title`,
          defaultMessage: `Confirm account linking`,
          description: `Title of the page when the user confirms account linking to WhatsApp`,
        })),
        (n[0] = e))
      : (e = n[0]),
      (a = e));
  } else if (e.state === `success`) {
    let e;
    (n[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, S.jsx)(i, {
          id: `account-link.success.title`,
          defaultMessage: `Successfully linked your ChatGPT account`,
          description: `Title of the success page when the user successfully links their account to Whatsapp`,
        })),
        (n[1] = e))
      : (e = n[1]),
      (a = e));
  } else {
    let e;
    (n[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, S.jsx)(i, {
          id: `account-link.error.title`,
          defaultMessage: `Could not connect your ChatGPT account`,
          description: `Title of the error page when the user tries to link their account to Whatsapp but there is an error`,
        })),
        (n[2] = e))
      : (e = n[2]),
      (a = e));
  }
  let o;
  if (e.state === `loading`) {
    let e;
    (n[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, S.jsx)(`div`, {
          role: `status`,
          className: `flex justify-center`,
          children: (0, S.jsx)(t, {}),
        })),
        (n[3] = e))
      : (e = n[3]),
      (o = e));
  } else if (e.state === `confirm`) {
    let t;
    n[4] === e.phoneNumber
      ? (t = n[5])
      : ((t = (0, S.jsx)(`p`, {
          className: `text-center text-secondary select-text`,
          children: (0, S.jsx)(i, {
            id: `account-link.confirm-link.description.chatgpt-conversation`,
            defaultMessage: `By clicking "Allow", your WhatsApp number {phoneValue} and conversation with 1-800-ChatGPT will be linked to your ChatGPT account and subject to data controls in your account settings. <learnMoreLink>Learn more.</learnMoreLink>`,
            description: `Consent message on the WhatsApp account-linking confirmation page. Only the user's WhatsApp conversation with 1-800-ChatGPT is linked; other WhatsApp conversations are not. {phoneValue} is the user's WhatsApp phone number. <learnMoreLink> opens the ChatGPT support page in a new tab.`,
            values: { phoneValue: e.phoneNumber, learnMoreLink: y },
          }),
        })),
        (n[4] = e.phoneNumber),
        (n[5] = t));
    let a;
    n[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, S.jsx)(i, {
          id: `account-link.confirm.button`,
          defaultMessage: `Allow`,
          description: `Button text for confirming account linking to WhatsApp`,
        })),
        (n[6] = a))
      : (a = n[6]);
    let s;
    n[7] !== e.onAllow || n[8] !== e.pending
      ? ((s = (0, S.jsx)(r, {
          type: `button`,
          color: `successSolid`,
          size: `auth`,
          disabled: e.pending,
          loading: e.pending,
          onClick: e.onAllow,
          children: a,
        })),
        (n[7] = e.onAllow),
        (n[8] = e.pending),
        (n[9] = s))
      : (s = n[9]);
    let c;
    n[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((c = (0, S.jsx)(i, {
          id: `account-link.confirm.cancel`,
          defaultMessage: `Cancel`,
          description: `Button text for canceling account linking to WhatsApp`,
        })),
        (n[10] = c))
      : (c = n[10]);
    let l;
    n[11] !== e.onCancel || n[12] !== e.pending
      ? ((l = (0, S.jsx)(r, {
          type: `button`,
          color: `secondary`,
          size: `auth`,
          disabled: e.pending,
          onClick: e.onCancel,
          children: c,
        })),
        (n[11] = e.onCancel),
        (n[12] = e.pending),
        (n[13] = l))
      : (l = n[13]);
    let u;
    n[14] !== s || n[15] !== l
      ? ((u = (0, S.jsxs)(`div`, {
          className: `flex w-full flex-col gap-3`,
          children: [s, l],
        })),
        (n[14] = s),
        (n[15] = l),
        (n[16] = u))
      : (u = n[16]);
    let d;
    (n[17] !== t || n[18] !== u
      ? ((d = (0, S.jsxs)(S.Fragment, { children: [t, u] })),
        (n[17] = t),
        (n[18] = u),
        (n[19] = d))
      : (d = n[19]),
      (o = d));
  } else if (e.state === `success`) {
    let e;
    (n[20] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, S.jsx)(`p`, {
          className: `text-center text-secondary`,
          children: (0, S.jsx)(i, {
            id: `account-link.success.description`,
            defaultMessage: `You can now close this window and return to WhatsApp, or you will be automatically redirected momentarily`,
            description: `Description of the success page when the user successfully links their account to Whatsapp`,
          }),
        })),
        (n[20] = e))
      : (e = n[20]),
      (o = e));
  } else {
    let t;
    (n[21] === e.errorCode
      ? (t = n[22])
      : ((t = (0, S.jsx)(`p`, {
          className: `text-center text-secondary`,
          children: (0, S.jsx)(b, { errorCode: e.errorCode }),
        })),
        (n[21] = e.errorCode),
        (n[22] = t)),
      (o = t));
  }
  let s;
  return (
    n[23] !== o || n[24] !== a
      ? ((s = (0, S.jsx)(f, { showFooter: !1, title: a, children: o })),
        (n[23] = o),
        (n[24] = a),
        (n[25] = s))
      : (s = n[25]),
    s
  );
}
function y(e) {
  return (0, S.jsx)(u, {
    href: `https://chatgpt.com/support`,
    initiator: `open_in_browser_bridge`,
    children: e,
  });
}
function b(e) {
  let t = (0, x.c)(7),
    { errorCode: n } = e;
  switch (n) {
    case `invalid_proof`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, S.jsx)(i, {
              id: `account-link.error.invalid-proof`,
              defaultMessage: `The account linking code you provided is invalid. Redirecting you to WhatsApp…`,
              description: `Error message when the account link code is invalid`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `account_already_linked`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, S.jsx)(i, {
              id: `account-link.error.internal-account-already-linked`,
              defaultMessage: `Your ChatGPT account is already linked to another WhatsApp number. Redirecting you to WhatsApp…`,
              description: `Error message when the user's account is already linked to another WhatsApp number`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `external_account_already_linked`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, S.jsx)(i, {
              id: `account-link.error.external-account-already-linked`,
              defaultMessage: `Your WhatsApp number is already linked to another ChatGPT account. Redirecting you to WhatsApp…`,
              description: `Error message when the user's WhatsApp number is already linked to another account`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `unsupported_platform`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, S.jsx)(i, {
              id: `account-link.error.unsupported-platform`,
              defaultMessage: `This platform is not supported. Redirecting you to WhatsApp…`,
              description: `Error message when the platform is not supported`,
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
    case `unsupported_plan_type`: {
      let e;
      return (
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, S.jsx)(i, {
              id: `account-link.error.unsupported-plan-type`,
              defaultMessage: `Your account can't be linked to WhatsApp. Redirecting you to WhatsApp…`,
              description: `Error message when the user's account plan type is not supported to be linked to WhatsApp`,
            })),
            (t[4] = e))
          : (e = t[4]),
        e
      );
    }
    case `user_session_expired`: {
      let e;
      return (
        t[5] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, S.jsx)(i, {
              id: `account-link.error.session-expired`,
              defaultMessage: `Your session has expired. Please close this window and try again.`,
              description: `Error message when the user's session has expired`,
            })),
            (t[5] = e))
          : (e = t[5]),
        e
      );
    }
    default: {
      let e;
      return (
        t[6] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, S.jsx)(i, {
              id: `account-link.error.unknown`,
              defaultMessage: `Redirecting you to WhatsApp…`,
              description: `Default error message when the error code is not known`,
            })),
            (t[6] = e))
          : (e = t[6]),
        e
      );
    }
  }
}
var x, S;
function C() {
  return (C = e(() => {
    ((x = c()), a(), o(), l(), n(), d(), (S = s()));
  }))();
}
export { m as a, g as i, C as n, p as o, h as r, _ as s, v as t };
//# sourceMappingURL=view-a98a05eef3fc.js.map
