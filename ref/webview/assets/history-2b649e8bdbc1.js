import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ejt as t,
  Ey as n,
  Fy as r,
  JJt as i,
  LE as a,
  ME as o,
  Nin as s,
  Ny as c,
  Oin as l,
  PE as u,
  RE as d,
  S as f,
  Sin as p,
  Tin as m,
  Ty as h,
  _Yt as g,
  b as _,
  cfn as v,
  da as y,
  dat as b,
  drt as x,
  eln as S,
  fa as C,
  gYt as w,
  kjt as ee,
  qJt as T,
  sfn as E,
  uat as D,
  urt as O,
  vtt as k,
  x as A,
  x6 as j,
  y as M,
} from "./app-shared-122c56612a72.js";
import { XS as N, ZS as P } from "./app-initial-69cd8dbddec5.js";
import { i as F, n as I, r as L } from "./shared-34a983e94adb.js";
import {
  a as R,
  c as z,
  i as B,
  o as V,
  r as H,
  s as U,
  t as W,
} from "./query-a8f080a1154b.js";
function G(e) {
  let t = (0, K.c)(38),
    { event: n } = e,
    r;
  t[0] === n.event_type
    ? (r = t[1])
    : ((r = n.event_type.toLowerCase()), (t[0] = n.event_type), (t[1] = r));
  let i = r,
    a,
    o,
    l,
    u,
    d,
    f,
    p,
    h;
  if (t[2] !== n || t[3] !== i) {
    let e = new Date(n.timestamp_second * 1e3),
      r;
    t[12] === n.device_description
      ? (r = t[13])
      : ((r = n.device_description.trim()),
        (t[12] = n.device_description),
        (t[13] = r));
    let g = r,
      _;
    (t[14] === n.location_description
      ? (_ = t[15])
      : ((_ = n.location_description?.trim()),
        (t[14] = n.location_description),
        (t[15] = _)),
      (o = _),
      (a = c),
      t[16] === i
        ? (p = t[17])
        : ((p = (0, q.jsx)(te, { eventType: i })), (t[16] = i), (t[17] = p)),
      t[18] === n
        ? (h = t[19])
        : ((h = (0, q.jsx)(`span`, {
            className: `break-words select-text`,
            children: (0, q.jsx)(ne, { event: n }),
          })),
          (t[18] = n),
          (t[19] = h)),
      (l = `text-wrap break-words select-text`));
    let v;
    (t[20] === g
      ? (v = t[21])
      : ((v =
          g ||
          (0, q.jsx)(s, {
            id: `chatgpt.settings.security.history.event.device.unknown`,
            defaultMessage: `Unknown device`,
            description: `Fallback metadata line in a Security history event row when the API does not provide a browser, app, device, or operating-system description. It is short secondary text beneath the event title.`,
          })),
        (t[20] = g),
        (t[21] = v)),
      t[22] === v
        ? (u = t[23])
        : ((u = (0, q.jsx)(`span`, { children: v })), (t[22] = v), (t[23] = u)),
      t[24] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((d = (0, q.jsx)(`span`, { children: ` • ` })), (t[24] = d))
        : (d = t[24]),
      (f = Number.isNaN(e.getTime())
        ? (0, q.jsx)(s, {
            id: `chatgpt.settings.security.history.event.time.unavailable`,
            defaultMessage: `Time unavailable`,
            description: `Fallback metadata line in a Security history event row when the API timestamp cannot be formatted. It is short secondary text beneath the event title.`,
          })
        : (0, q.jsx)(`time`, {
            dateTime: e.toISOString(),
            children: (0, q.jsx)(m, {
              value: e,
              hour: `numeric`,
              minute: `2-digit`,
            }),
          })),
      (t[2] = n),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = l),
      (t[7] = u),
      (t[8] = d),
      (t[9] = f),
      (t[10] = p),
      (t[11] = h));
  } else
    ((a = t[4]),
      (o = t[5]),
      (l = t[6]),
      (u = t[7]),
      (d = t[8]),
      (f = t[9]),
      (p = t[10]),
      (h = t[11]));
  let g;
  t[25] === o
    ? (g = t[26])
    : ((g = o
        ? (0, q.jsxs)(q.Fragment, {
            children: [
              (0, q.jsx)(`span`, { children: ` • ` }),
              (0, q.jsx)(`span`, { children: o }),
            ],
          })
        : null),
      (t[25] = o),
      (t[26] = g));
  let _;
  t[27] !== l || t[28] !== u || t[29] !== d || t[30] !== f || t[31] !== g
    ? ((_ = (0, q.jsxs)(`div`, { className: l, children: [u, d, f, g] })),
      (t[27] = l),
      (t[28] = u),
      (t[29] = d),
      (t[30] = f),
      (t[31] = g),
      (t[32] = _))
    : (_ = t[32]);
  let v;
  return (
    t[33] !== a || t[34] !== p || t[35] !== h || t[36] !== _
      ? ((v = (0, q.jsx)(a, {
          icon: p,
          label: h,
          description: _,
          control: null,
        })),
        (t[33] = a),
        (t[34] = p),
        (t[35] = h),
        (t[36] = _),
        (t[37] = v))
      : (v = t[37]),
    v
  );
}
function te(e) {
  let t = (0, K.c)(6),
    { eventType: n } = e;
  if (n.includes(`passkey`)) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, q.jsx)(a, { asset: C })), (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (n.includes(`password`)) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, q.jsx)(a, { asset: b })), (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  if (n.includes(`mfa`) || n.includes(`advanced`) || n.includes(`lockdown`)) {
    let e;
    return (
      t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, q.jsx)(a, { asset: x })), (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  if (n.includes(`logout`)) {
    let e;
    return (
      t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, q.jsx)(a, { className: `rtl:-scale-x-100`, asset: _ })),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  if (
    n.includes(`login`) ||
    n.includes(`sign_in_with_chat`) ||
    n === `siwc_succeeded` ||
    n === `app_authorized`
  ) {
    let e;
    return (
      t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, q.jsx)(a, { className: `rtl:-scale-x-100`, asset: A })),
          (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  let r;
  return (
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, q.jsx)(j, {})), (t[5] = r))
      : (r = t[5]),
    r
  );
}
function ne(e) {
  let t = (0, K.c)(36),
    { event: n } = e,
    r,
    i;
  if (
    (t[0] === n.event_type
      ? ((r = t[1]), (i = t[2]))
      : ((r = n.event_type.toLowerCase()),
        (i = J.has(r)),
        (t[0] = n.event_type),
        (t[1] = r),
        (t[2] = i)),
    i)
  ) {
    let e = n.login?.oauth_client_name,
      r;
    t[3] === e ? (r = t[4]) : ((r = re(e)), (t[3] = e), (t[4] = r));
    let i = r;
    if (i) {
      let e;
      return (
        t[5] === i
          ? (e = t[6])
          : ((e = (0, q.jsx)(s, {
              id: `chatgpt.settings.security.history.event.title.login_succeeded.with_app`,
              defaultMessage: `Logged into {appName}`,
              description: `Short event-row title in Settings > Security history, shown after the user successfully logs in to an app. Placeholder {appName} is the nonempty app display name, such as Codex or ChatGPT; keep the name untranslated. The title may wrap.`,
              values: { appName: (0, q.jsx)(`bdi`, { children: i }) },
            })),
            (t[5] = i),
            (t[6] = e)),
        e
      );
    }
    let a;
    return (
      t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((a = (0, q.jsx)(s, {
            id: `chatgpt.settings.security.history.event.title.login_succeeded`,
            defaultMessage: `Logged in`,
            description: `Short title in a Security history event row for a successful account login. It appears above timestamp, device, and location metadata in ChatGPT Settings > Security and login > Security history.`,
          })),
          (t[7] = a))
        : (a = t[7]),
      a
    );
  }
  switch (r) {
    case `logout_succeeded`:
    case `logout_success`:
    case `logout_user_session`:
    case `logout_user_everywhere`:
    case `logout_current_session`: {
      let e;
      return (
        t[8] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(s, {
              id: `chatgpt.settings.security.history.event.title.logout_current_account`,
              defaultMessage: `Logged out of your account`,
              description: `Short title in a Security history event row for a successful account logout. The event does not identify the destination app or service. It appears above timestamp, device, and location metadata in ChatGPT Settings > Security and login > Security history.`,
            })),
            (t[8] = e))
          : (e = t[8]),
        e
      );
    }
    case `logout_all_sessions`: {
      let e;
      return (
        t[9] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(s, {
              id: `chatgpt.settings.security.history.event.title.logout_all_sessions`,
              defaultMessage: `Logged out of all devices`,
              description: `Short, neutral title for a Security history row in ChatGPT Settings > Account security, shown after a successful request to log out of all ChatGPT sessions across the user's devices, including the session that initiated the action. The time, device, and location below describe where the action was initiated. No placeholders.`,
            })),
            (t[9] = e))
          : (e = t[9]),
        e
      );
    }
    case `logout_remote_session`: {
      let e;
      return (
        t[10] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(s, {
              id: `chatgpt.settings.security.history.event.title.logout_remote_session`,
              defaultMessage: `Logged out a session remotely`,
              description: `Short, neutral title for a Security history row in ChatGPT Settings > Account security, shown after the user ends a selected session remotely. The device and location below identify the caller that requested the logout, not the session or device that was logged out. No placeholders.`,
            })),
            (t[10] = e))
          : (e = t[10]),
        e
      );
    }
    case `password_added`: {
      let e;
      return (
        t[11] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(s, {
              id: `chatgpt.settings.security.history.event.title.password_added`,
              defaultMessage: `Added password`,
              description: `Short title in a Security history event row shown after an end user adds a password sign-in method to an account that did not previously have one. It appears above timestamp, device, and location metadata in ChatGPT Settings > Security and login > Security history.`,
            })),
            (t[11] = e))
          : (e = t[11]),
        e
      );
    }
    case `password_updated`:
    case `password_reset_success`: {
      let e;
      return (
        t[12] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(s, {
              id: `chatgpt.settings.security.history.event.title.password_updated`,
              defaultMessage: `Updated password`,
              description: `Short title in a Security history event row for an account password change. It appears above timestamp, device, and location metadata in ChatGPT Settings > Security and login > Security history.`,
            })),
            (t[12] = e))
          : (e = t[12]),
        e
      );
    }
    case `email_added`: {
      let e;
      return (
        t[13] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(s, {
              id: `chatgpt.settings.security.history.event.title.email_added`,
              defaultMessage: `Added email address`,
              description: `Short, neutral event title in ChatGPT Settings > Account security > Security history, shown after the end user adds an email address to their account. It appears above the event time, device, and location. No placeholders; the email address itself is not displayed.`,
            })),
            (t[13] = e))
          : (e = t[13]),
        e
      );
    }
    case `email_updated`: {
      let e;
      return (
        t[14] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(s, {
              id: `chatgpt.settings.security.history.event.title.email_updated`,
              defaultMessage: `Updated email address`,
              description: `Short, neutral event title in ChatGPT Settings > Account security > Security history, shown after the end user changes the email address on their account. It appears above the event time, device, and location. No placeholders; the old and new email addresses are not displayed.`,
            })),
            (t[14] = e))
          : (e = t[14]),
        e
      );
    }
    case `passkey_enabled`:
    case `passkey_added`:
    case `passkey_creation_finished`: {
      let e;
      return (
        t[15] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(s, {
              id: `chatgpt.settings.security.history.event.title.passkey_added`,
              defaultMessage: `Added a passkey`,
              description: `Short title in a Security history event row for creating a passkey on the account. It appears above timestamp, device, and location metadata in ChatGPT Settings > Security and login > Security history.`,
            })),
            (t[15] = e))
          : (e = t[15]),
        e
      );
    }
    case `passkey_renamed`:
    case `passkey_updated`: {
      let e;
      return (
        t[16] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(s, {
              id: `chatgpt.settings.security.history.event.title.passkey_updated`,
              defaultMessage: `Updated passkey`,
              description: `Short title in a Security history event row for changing an existing passkey on the account. It appears above timestamp, device, and location metadata in ChatGPT Settings > Security and login > Security history.`,
            })),
            (t[16] = e))
          : (e = t[16]),
        e
      );
    }
    case `passkey_removed`:
    case `passkey_deleted`: {
      let e;
      return (
        t[17] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(s, {
              id: `chatgpt.settings.security.history.event.title.passkey_deleted`,
              defaultMessage: `Removed a passkey`,
              description: `Short title in a Security history event row for removing a passkey from the account. It appears above timestamp, device, and location metadata in ChatGPT Settings > Security and login > Security history.`,
            })),
            (t[17] = e))
          : (e = t[17]),
        e
      );
    }
    case `mfa_factor_enabled`:
    case `enroll_mfa_success`: {
      if (n.mfa?.factor_type === `sms`) {
        let e;
        return (
          t[18] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, q.jsx)(s, {
                id: `chatgpt.settings.security.history.event.title.mfa_enrolled.sms`,
                defaultMessage: `Enabled text message as MFA`,
                description: `Short event-row title in Settings > Security and login > Security history, shown after the user enables SMS text messages as a multi-factor authentication (MFA) method. It describes an account setting change, not a sign-in challenge. The title may wrap.`,
              })),
              (t[18] = e))
            : (e = t[18]),
          e
        );
      }
      if (n.mfa?.factor_type === `totp`) {
        let e;
        return (
          t[19] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, q.jsx)(s, {
                id: `chatgpt.settings.security.history.event.title.authenticator_app_added`,
                defaultMessage: `Added an authenticator app`,
                description: `Short event-row title in ChatGPT Settings > Security and login > Security history, shown after the user adds an authenticator app as a multi-factor authentication method. The app generates time-based one-time passwords. This records adding one method, not enabling all multi-factor authentication. No placeholders; the title may wrap.`,
              })),
              (t[19] = e))
            : (e = t[19]),
          e
        );
      }
      let e;
      return (
        t[20] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(s, {
              id: `chatgpt.settings.security.history.event.title.mfa_enrolled`,
              defaultMessage: `Enabled multi-factor authentication`,
              description: `Short title in a Security history event row for enrolling a multi-factor authentication method. It appears above timestamp, device, and location metadata in ChatGPT Settings > Security and login > Security history.`,
            })),
            (t[20] = e))
          : (e = t[20]),
        e
      );
    }
    case `mfa_updated`: {
      let e;
      return (
        t[21] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(s, {
              id: `chatgpt.settings.security.history.event.title.mfa_updated`,
              defaultMessage: `Updated multi-factor authentication`,
              description: `Short title in a Security history event row for changing an existing multi-factor authentication method. It appears above timestamp, device, and location metadata in ChatGPT Settings > Security and login > Security history.`,
            })),
            (t[21] = e))
          : (e = t[21]),
        e
      );
    }
    case `mfa_factor_removed`:
    case `disable_mfa_success`: {
      if (n.mfa?.factor_type === `sms`) {
        let e;
        return (
          t[22] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, q.jsx)(s, {
                id: `chatgpt.settings.security.history.event.title.mfa_removed.sms`,
                defaultMessage: `Disabled text message as MFA`,
                description: `Short event-row title in Settings > Security and login > Security history, shown after the user removes SMS text messages as a multi-factor authentication (MFA) method. Other authentication methods may remain enabled. The title may wrap.`,
              })),
              (t[22] = e))
            : (e = t[22]),
          e
        );
      }
      if (n.mfa?.factor_type === `totp`) {
        let e;
        return (
          t[23] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, q.jsx)(s, {
                id: `chatgpt.settings.security.history.event.title.authenticator_app_removed`,
                defaultMessage: `Removed an authenticator app`,
                description: `Short event-row title in ChatGPT Settings > Security and login > Security history, shown after the user removes an authenticator app as a multi-factor authentication method. Other authentication methods may remain enabled. No placeholders; the title may wrap.`,
              })),
              (t[23] = e))
            : (e = t[23]),
          e
        );
      }
      let e;
      return (
        t[24] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(s, {
              id: `chatgpt.settings.security.history.event.title.mfa_removed`,
              defaultMessage: `Disabled multi-factor authentication`,
              description: `Short title in a Security history event row for removing a multi-factor authentication method. It appears above timestamp, device, and location metadata in ChatGPT Settings > Security and login > Security history.`,
            })),
            (t[24] = e))
          : (e = t[24]),
        e
      );
    }
    case `advanced_account_security_enabled`:
    case `enable_advanced_account_security_success`: {
      let e;
      return (
        t[25] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(s, {
              id: `chatgpt.settings.security.history.event.title.advanced_account_security_enabled`,
              defaultMessage: `Enabled Advanced Account Security`,
              description: `Short title in a Security history event row for turning on the Advanced Account Security feature. It appears above timestamp, device, and location metadata in ChatGPT Settings > Security and login > Security history.`,
            })),
            (t[25] = e))
          : (e = t[25]),
        e
      );
    }
    case `advanced_account_security_disabled`:
    case `disable_advanced_account_security_success`: {
      let e;
      return (
        t[26] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(s, {
              id: `chatgpt.settings.security.history.event.title.advanced_account_security_disabled`,
              defaultMessage: `Disabled Advanced Account Security`,
              description: `Short title in a Security history event row for turning off the Advanced Account Security feature. It appears above timestamp, device, and location metadata in ChatGPT Settings > Security and login > Security history.`,
            })),
            (t[26] = e))
          : (e = t[26]),
        e
      );
    }
    case `lockdown_mode_enabled`: {
      let e;
      return (
        t[27] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(s, {
              id: `chatgpt.settings.security.history.event.title.lockdown_mode_enabled`,
              defaultMessage: `Enabled lockdown mode`,
              description: `Short title in a Security history event row for turning on Lockdown mode. It appears above timestamp, device, and location metadata in ChatGPT Settings > Security and login > Security history.`,
            })),
            (t[27] = e))
          : (e = t[27]),
        e
      );
    }
    case `lockdown_mode_disabled`: {
      let e;
      return (
        t[28] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(s, {
              id: `chatgpt.settings.security.history.event.title.lockdown_mode_disabled`,
              defaultMessage: `Disabled lockdown mode`,
              description: `Short title in a Security history event row for turning off Lockdown mode. It appears above timestamp, device, and location metadata in ChatGPT Settings > Security and login > Security history.`,
            })),
            (t[28] = e))
          : (e = t[28]),
        e
      );
    }
    case `siwc_succeeded`:
    case `app_authorized`:
    case `sign_in_with_chat`: {
      let e;
      t[29] !== n.app_authorization?.oauth_client_name || t[30] !== r
        ? ((e =
            r === `app_authorized`
              ? void 0
              : n.app_authorization?.oauth_client_name?.trim()),
          (t[29] = n.app_authorization?.oauth_client_name),
          (t[30] = r),
          (t[31] = e))
        : (e = t[31]);
      let i = e;
      if (i) {
        let e;
        return (
          t[32] === i
            ? (e = t[33])
            : ((e = (0, q.jsx)(s, {
                id: `chatgpt.settings.security.history.event.title.sign_in_with_chat.with_app`,
                defaultMessage: `Signed in to {appName} with ChatGPT`,
                description: `Short event-row title in Settings > Security history, shown after the user signs in to another app using Sign in with ChatGPT. Placeholder {appName} is the nonempty destination app display name saved when the event occurred; keep the name untranslated. ChatGPT is the sign-in provider. The title may wrap.`,
                values: { appName: (0, q.jsx)(`bdi`, { children: i }) },
              })),
              (t[32] = i),
              (t[33] = e)),
          e
        );
      }
      let a;
      return (
        t[34] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((a = (0, q.jsx)(s, {
              id: `chatgpt.settings.security.history.event.title.sign_in_with_chat`,
              defaultMessage: `Signed in with ChatGPT`,
              description: `Short title in a Security history event row for a Sign in with ChatGPT authentication event. It appears above timestamp, device, and location metadata in ChatGPT Settings > Security and login > Security history.`,
            })),
            (t[34] = a))
          : (a = t[34]),
        a
      );
    }
    default: {
      let e;
      return (
        t[35] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(s, {
              id: `chatgpt.settings.security.history.event.title.unknown`,
              defaultMessage: `Security activity`,
              description: `Fallback title in a Security history event row when the API returns an event type that this client does not recognize. It is a translated, short, neutral heading above the event metadata.`,
            })),
            (t[35] = e))
          : (e = t[35]),
        e
      );
    }
  }
}
function re(e) {
  let t = e?.trim();
  return t === `ChatGPT Web Client` || t === `ChatGPT Web` ? `ChatGPT` : t;
}
var K, q, J;
function Y() {
  return (Y = e(() => {
    ((K = E()),
      f(),
      D(),
      M(),
      y(),
      O(),
      l(),
      d(),
      k(),
      r(),
      (q = S()),
      (J = new Set([
        `app_login_succeeded`,
        `login_succeeded`,
        `login_success`,
        `native_login_success`,
      ])));
  }))();
}
function ie(e) {
  let t = (0, X.c)(35),
    { accountId: n, onBack: r } = e,
    a = g(),
    o;
  t[0] === n ? (o = t[1]) : ((o = H(n)), (t[0] = n), (t[1] = o));
  let {
      data: c,
      error: l,
      isPending: u,
      isError: d,
      isFetchNextPageError: f,
      isFetchingNextPage: p,
      hasNextPage: m,
      refetch: h,
      fetchNextPage: _,
    } = i(o),
    v = (0, Z.useRef)(null),
    y = (0, Z.useRef)(void 0),
    b;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = new Map()), (t[2] = b))
    : (b = t[2]);
  let x = (0, Z.useRef)(b),
    S = c?.pages.flatMap(se),
    C = S != null && S.length > 0,
    w;
  t[3] !== C || t[4] !== d || t[5] !== u
    ? ((w = C ? `ready` : `empty`),
      d ? (w = `error`) : u && (w = `loading`),
      (t[3] = C),
      (t[4] = d),
      (t[5] = u),
      (t[6] = w))
    : (w = t[6]);
  let T;
  t[7] !== C || t[8] !== m || t[9] !== w
    ? ((T = () => {
        let e = !1;
        return (
          queueMicrotask(() => {
            e ||
              R(`security_history_view_state_changed`, {
                state: w,
                has_events: C,
                has_next_page: m,
              });
          }),
          () => {
            e = !0;
          }
        );
      }),
      (t[7] = C),
      (t[8] = m),
      (t[9] = w),
      (t[10] = T))
    : (T = t[10]);
  let E;
  (t[11] !== C || t[12] !== m || t[13] !== w
    ? ((E = [C, m, w]), (t[11] = C), (t[12] = m), (t[13] = w), (t[14] = E))
    : (E = t[14]),
    (0, Z.useEffect)(T, E));
  let D = [];
  for (let e of S ?? []) {
    let t = new Date(e.timestamp_second * 1e3),
      n = Number.isNaN(t.getTime())
        ? `unavailable`
        : `${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`,
      r = D.at(-1);
    r?.key === n ? r.events.push(e) : D.push({ key: n, date: t, events: [e] });
  }
  let O;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = () => {
        let e = v.current;
        if (e == null) return;
        let t = Array.from(e.querySelectorAll(`[data-history-event]`)),
          n = t[0];
        if (n == null) {
          x.current.clear();
          return;
        }
        let r = e.parentElement;
        for (
          ;
          r != null && !/(auto|scroll)/u.test(getComputedStyle(r).overflowY);

        )
          r = r.parentElement;
        let i = r ?? document.documentElement,
          a =
            e.offsetWidth > 0
              ? e.getBoundingClientRect().width / e.offsetWidth
              : 1,
          o = (e) => e.getBoundingClientRect().top / a,
          s = n.dataset.historyEvent,
          c = s == null ? void 0 : x.current.get(s);
        (s !== y.current && c != null && (i.scrollTop += o(n) - c),
          (y.current = s));
        let l = () => {
          x.current = new Map(
            t.map((e) => [e.dataset.historyEvent ?? ``, o(e)]),
          );
        };
        return (
          l(),
          i.addEventListener(`scroll`, l, { passive: !0 }),
          () => i.removeEventListener(`scroll`, l)
        );
      }),
      (t[15] = O))
    : (O = t[15]);
  let k;
  (t[16] === c ? (k = t[17]) : ((k = [c]), (t[16] = c), (t[17] = k)),
    (0, Z.useLayoutEffect)(O, k));
  let A;
  t[18] === _
    ? (A = t[19])
    : ((A = () => {
        _({ cancelRefetch: !1 });
      }),
      (t[18] = _),
      (t[19] = A));
  let j = A,
    M;
  t[20] !== n ||
  t[21] !== l ||
  t[22] !== f ||
  t[23] !== j ||
  t[24] !== a ||
  t[25] !== h
    ? ((M = () => {
        let e =
          l instanceof ee &&
          l.status === 400 &&
          l.errorCode === `invalid_cursor`;
        (R(`security_history_retry`, {
          phase: f ? `pagination` : `initial`,
          cursor_reset: e,
        }),
          e
            ? a.resetQueries({ queryKey: H(n).queryKey, exact: !0 })
            : f
              ? j()
              : h());
      }),
      (t[20] = n),
      (t[21] = l),
      (t[22] = f),
      (t[23] = j),
      (t[24] = a),
      (t[25] = h),
      (t[26] = M))
    : (M = t[26]);
  let N = M,
    P = L,
    F = ce,
    z,
    B;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, Q.jsx)(s, { ...U.title })),
      (B = (0, Q.jsx)(s, { ...U.description })),
      (t[27] = z),
      (t[28] = B))
    : ((z = t[27]), (B = t[28]));
  let V =
      u || (d && c == null)
        ? (0, Q.jsx)(I, { isError: d, onRetry: N })
        : (0, Q.jsxs)(Q.Fragment, {
            children: [
              (0, Q.jsx)(`div`, {
                ref: v,
                className: `flex flex-col gap-8`,
                role: `list`,
                children: D.map(ae),
              }),
              S?.length === 0
                ? (0, Q.jsx)(`p`, {
                    role: `status`,
                    className: `text-sm text-secondary`,
                    children: (0, Q.jsx)(s, {
                      id: `settings.chatGpt.security.history.empty`,
                      defaultMessage: `No security history yet`,
                      description: `Empty state after account security activity loads with no events.`,
                    }),
                  })
                : null,
              d ? (0, Q.jsx)(I, { isError: !0, onRetry: N }) : null,
              (0, Q.jsx)(le, {
                enabled: m && !d,
                isFetching: p,
                onFetchNextPage: j,
              }),
            ],
          }),
    W;
  return (
    t[29] !== P || t[30] !== r || t[31] !== z || t[32] !== B || t[33] !== V
      ? ((W = (0, Q.jsx)(P, {
          ref: F,
          title: z,
          subtitle: B,
          onBack: r,
          children: V,
        })),
        (t[29] = P),
        (t[30] = r),
        (t[31] = z),
        (t[32] = B),
        (t[33] = V),
        (t[34] = W))
      : (W = t[34]),
    W
  );
}
function ae(e) {
  return (0, Q.jsxs)(
    N,
    {
      children: [
        (0, Q.jsx)(N.Header, {
          title: (0, Q.jsx)(`h2`, {
            children:
              e.key === `unavailable`
                ? (0, Q.jsx)(s, {
                    id: `settings.chatGpt.security.history.dateUnavailable`,
                    defaultMessage: `Date unavailable`,
                    description: `Group heading for security activity whose timestamp is invalid.`,
                  })
                : (0, Q.jsx)(p, {
                    value: e.date,
                    year: `numeric`,
                    month: `long`,
                    day: `numeric`,
                  }),
          }),
        }),
        (0, Q.jsx)(N.Content, {
          children: (0, Q.jsx)(h, { children: e.events.map(oe) }),
        }),
      ],
    },
    e.key,
  );
}
function oe(e) {
  return (0, Q.jsx)(
    `div`,
    {
      role: `listitem`,
      "data-history-event": `${e.event_type}:${e.id}`,
      children: (0, Q.jsx)(G, { event: e }),
    },
    `${e.event_type}:${e.id}`,
  );
}
function se(e) {
  return e.events;
}
function ce(e) {
  return V(e, `security_history_page_viewed`);
}
function le(e) {
  let t = (0, X.c)(12),
    { enabled: n, isFetching: r, onFetchNextPage: i } = e,
    a = (0, Z.useRef)(null),
    c;
  t[0] !== r || t[1] !== i
    ? ((c = () => {
        r || i();
      }),
      (t[0] = r),
      (t[1] = i),
      (t[2] = c))
    : (c = t[2]);
  let l = (0, Z.useEffectEvent)(c),
    u;
  t[3] !== n || t[4] !== l
    ? ((u = () => {
        let e = a.current;
        if (!n || e == null) return;
        let t = new IntersectionObserver(
          (e) => {
            e[0]?.isIntersecting && l();
          },
          { rootMargin: `160px` },
        );
        return (t.observe(e), () => t.disconnect());
      }),
      (t[3] = n),
      (t[4] = l),
      (t[5] = u))
    : (u = t[5]);
  let d;
  (t[6] === n ? (d = t[7]) : ((d = [n]), (t[6] = n), (t[7] = d)),
    (0, Z.useEffect)(u, d));
  let f;
  return (
    t[8] !== n || t[9] !== r || t[10] !== i
      ? ((f = n
          ? (0, Q.jsx)(`div`, {
              ref: a,
              children: (0, Q.jsx)(o, {
                color: `secondary`,
                size: `toolbar`,
                loading: r,
                disabled: r,
                onClick: i,
                children: (0, Q.jsx)(s, {
                  id: `settings.chatGpt.security.history.loadMore`,
                  defaultMessage: `Load more`,
                  description: `Button to load older account security events, also loaded when scrolling to the end of the current list.`,
                }),
              }),
            })
          : null),
        (t[8] = n),
        (t[9] = r),
        (t[10] = i),
        (t[11] = f))
      : (f = t[11]),
    f
  );
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = E()),
      T(),
      w(),
      (Z = v()),
      l(),
      u(),
      P(),
      n(),
      t(),
      F(),
      Y(),
      z(),
      W(),
      B(),
      (Q = S()));
  }))();
}
$();
export { ie as SecurityHistorySettings };
//# sourceMappingURL=history-2b649e8bdbc1.js.map
