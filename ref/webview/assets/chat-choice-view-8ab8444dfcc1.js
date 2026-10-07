import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  HMt as t,
  Iy as n,
  LE as r,
  Ly as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  RE as l,
  Rin as u,
  UMt as d,
  eln as f,
  sfn as p,
} from "./app-shared-122c56612a72.js";
import { nZt as m, tZt as h } from "./app-initial-69cd8dbddec5.js";
import { r as g, t as _ } from "./retirement-99ada51d59c3.js";
function v(e) {
  let t = (0, y.c)(34),
    {
      gptName: n,
      accessState: s,
      onUsePlugin: c,
      onKeepUsingGpt: l,
      onRetry: f,
    } = e,
    p = u(),
    m = d(`2513446768`),
    g;
  t[0] !== m || t[1] !== p
    ? ((g = p.formatDate(_(m.get(`retirement_date`, ``)), {
        month: `long`,
        day: `numeric`,
        timeZone: `UTC`,
      })),
      (t[0] = m),
      (t[1] = p),
      (t[2] = g))
    : (g = t[2]);
  let v = g,
    x;
  if (s === `error` && f != null) {
    let e;
    (t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, b.jsx)(o, {
          id: `chatgptConversations.gpts.migration.chatChoiceRetry`,
          defaultMessage: `Try again`,
          description: `Retry checking access to the migrated plugin`,
        })),
        (t[3] = e))
      : (e = t[3]),
      (x = e));
  } else if (s === `admin`) {
    let e;
    (t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, b.jsx)(o, {
          id: `chatgptConversations.gpts.migration.viewPlugin`,
          defaultMessage: `View Plugin`,
          description: `Button that opens a migrated plugin in workspace admin settings for an administrator who cannot open its ordinary plugin details; does not start a chat`,
        })),
        (t[4] = e))
      : (e = t[4]),
      (x = e));
  } else if (s === `allowed` || s === `pending`) {
    let e;
    (t[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, b.jsx)(o, {
          id: `chatgptConversations.gpts.migration.chatChoiceUsePlugin`,
          defaultMessage: `Use plugin`,
          description: `Opens the migrated plugin detail page from the initial GPT chat choice.`,
        })),
        (t[5] = e))
      : (e = t[5]),
      (x = e));
  } else {
    let e;
    (t[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, b.jsx)(o, {
          id: `chatgptConversations.gpts.migration.chatChoiceExplorePlugins`,
          defaultMessage: `Explore plugins`,
          description: `Opens the plugin directory from a migrated GPT chat banner when access to its plugin was denied or could not be verified after a failed request.`,
        })),
        (t[6] = e))
      : (e = t[6]),
      (x = e));
  }
  let S;
  if (s === `error` && f == null) {
    let e;
    (t[7] === v
      ? (e = t[8])
      : ((e = (0, b.jsx)(o, {
          id: `chatgptConversations.gpts.migration.chatChoiceAccessUnconfirmed`,
          defaultMessage: `We couldn’t check your access to the plugin. You can keep using this GPT until {deadline}.`,
          description: `Fallback when the migration banner cannot load. Access is unknown; the user can explore plugins or continue using the GPT.`,
          values: { deadline: v },
        })),
        (t[7] = v),
        (t[8] = e)),
      (S = e));
  } else if (s === `error`) {
    let e;
    (t[9] === v
      ? (e = t[10])
      : ((e = (0, b.jsx)(o, {
          id: `chatgptConversations.gpts.migration.chatChoiceAccessError`,
          defaultMessage: `We couldn’t check your access to the plugin. Try again, or keep using this GPT until {deadline}.`,
          description: `Migrated GPT notice after a failed plugin-access check; deadline is the localized retirement date`,
          values: { deadline: v },
        })),
        (t[9] = v),
        (t[10] = e)),
      (S = e));
  } else if (s === `denied`) {
    let e;
    (t[11] === v
      ? (e = t[12])
      : ((e = (0, b.jsx)(o, {
          id: `chatgptConversations.gpts.migration.chatChoiceAccessDenied`,
          defaultMessage: `This plugin isn’t available to you. You can keep using this GPT until {deadline}.`,
          description: `Migrated GPT notice when the destination plugin is inaccessible; deadline is the localized retirement date`,
          values: { deadline: v },
        })),
        (t[11] = v),
        (t[12] = e)),
      (S = e));
  } else if (n.trim()) {
    let e;
    (t[13] !== v || t[14] !== n
      ? ((e = (0, b.jsx)(o, {
          id: `chatgptConversations.gpts.migration.chatChoiceNamedBody`,
          defaultMessage: `{gptName} is now available as a plugin. You can keep using this GPT until {deadline}.`,
          description: `Explains the migrated GPT choice before the composer. gptName is the GPT display name and deadline is a localized month and day.`,
          values: { gptName: n, deadline: v },
        })),
        (t[13] = v),
        (t[14] = n),
        (t[15] = e))
      : (e = t[15]),
      (S = e));
  } else {
    let e;
    (t[16] === v
      ? (e = t[17])
      : ((e = (0, b.jsx)(o, {
          id: `chatgptConversations.gpts.migration.chatChoiceBody`,
          defaultMessage: `This GPT is now available as a plugin. You can keep using this GPT until {deadline}.`,
          description: `Explains the migrated GPT choice when the GPT has no display name; deadline is a localized month and day.`,
          values: { deadline: v },
        })),
        (t[16] = v),
        (t[17] = e)),
      (S = e));
  }
  let C;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, b.jsx)(r, { asset: i, className: `text-secondary` })),
      (t[18] = C))
    : (C = t[18]);
  let w;
  t[19] === n
    ? (w = t[20])
    : ((w = n.trim()
        ? (0, b.jsx)(o, {
            id: `chatgptConversations.gpts.migration.chatChoiceNamedTitle`,
            defaultMessage: `{gptName} is now a plugin`,
            description: `Title of the migrated GPT chat choice shown before the composer. gptName is the user-provided GPT name.`,
            values: { gptName: n },
          })
        : (0, b.jsx)(o, {
            id: `chatgptConversations.gpts.migration.chatChoiceTitle`,
            defaultMessage: `This GPT is now a plugin`,
            description: `Title of the migrated GPT chat choice when the GPT has no display name.`,
          })),
      (t[19] = n),
      (t[20] = w));
  let T = s === `pending`,
    E = s === `error` && f != null ? f : c,
    D;
  t[21] !== x || t[22] !== T || t[23] !== E
    ? ((D = (0, b.jsx)(a, {
        color: `primary`,
        loading: T,
        size: `dialog`,
        type: `button`,
        onClick: E,
        children: x,
      })),
      (t[21] = x),
      (t[22] = T),
      (t[23] = E),
      (t[24] = D))
    : (D = t[24]);
  let O;
  t[25] === l
    ? (O = t[26])
    : ((O =
        l == null
          ? null
          : (0, b.jsx)(a, {
              color: `outline`,
              size: `dialog`,
              type: `button`,
              onClick: l,
              children: (0, b.jsx)(o, {
                id: `chatgptConversations.gpts.migration.chatChoiceKeepUsing`,
                defaultMessage: `Keep using GPT`,
                description: `Reveals the existing GPT chat composer for this visit only, keeping its draft. The choice is shown again when the GPT is reopened.`,
              }),
            })),
      (t[25] = l),
      (t[26] = O));
  let k;
  t[27] !== D || t[28] !== O
    ? ((k = (0, b.jsxs)(`div`, {
        className: `flex flex-wrap items-center gap-2`,
        children: [D, O],
      })),
      (t[27] = D),
      (t[28] = O),
      (t[29] = k))
    : (k = t[29]);
  let A;
  return (
    t[30] !== S || t[31] !== w || t[32] !== k
      ? ((A = (0, b.jsx)(`div`, {
          className: `mx-auto mb-3 w-full max-w-[var(--thread-content-max-width)]`,
          children: (0, b.jsx)(h, {
            variant: `announcement`,
            icon: C,
            stackOnNarrow: !0,
            wrapCtas: !0,
            title: w,
            content: S,
            customCtas: k,
          }),
        })),
        (t[30] = S),
        (t[31] = w),
        (t[32] = k),
        (t[33] = A))
      : (A = t[33]),
    A
  );
}
var y, b;
function x() {
  return (x = e(() => {
    ((y = p()), n(), s(), m(), c(), l(), t(), g(), (b = f()));
  }))();
}
export { x as n, v as t };
//# sourceMappingURL=chat-choice-view-8ab8444dfcc1.js.map
