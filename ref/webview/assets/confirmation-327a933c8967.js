import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import { Uln as a, Vln as o } from "./app-initial-69cd8dbddec5.js";
import { i as s, t as c } from "./shared-34a983e94adb.js";
function l(e) {
  let n = (0, d.c)(9),
    { isPending: r, onConfirm: i, onClose: a } = e,
    o,
    s;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, f.jsx)(t, {
        id: `settingsModal.lockdownModeEnableModalTitle`,
        defaultMessage: `Turn on Lockdown mode?`,
        description: `Title of the confirmation shown before enabling the account's Lockdown mode security feature.`,
      })),
      (s = (0, f.jsx)(t, {
        id: `settingsModal.lockdownModeEnableModalConfirm`,
        defaultMessage: `Turn on`,
        description: `Primary confirmation button that enables the Lockdown mode account security setting.`,
      })),
      (n[0] = o),
      (n[1] = s))
    : ((o = n[0]), (s = n[1]));
  let l, p;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, f.jsx)(`p`, {
        children: (0, f.jsx)(t, {
          id: `settingsModal.lockdownModeEnableModalDescription`,
          defaultMessage: `Lockdown mode helps protect sensitive data by limiting connections to websites, external services, and tools outside ChatGPT. <link>Learn more</link>`,
          description: `Introduction in the Lockdown mode confirmation. The link wraps Learn more and opens the official explanation in the system browser while the confirmation remains open.`,
          values: { link: u },
        }),
      })),
      (p = (0, f.jsx)(`p`, {
        children: (0, f.jsx)(t, {
          id: `settingsModal.lockdownModeEnableModalWhileOn`,
          defaultMessage: `While it’s on:`,
          description: `Introduction to the list of restrictions while Lockdown mode is enabled, shown in the enable confirmation.`,
        }),
      })),
      (n[2] = l),
      (n[3] = p))
    : ((l = n[2]), (p = n[3]));
  let m;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, f.jsxs)(`div`, {
        className: `flex flex-col gap-3 select-none`,
        children: [
          l,
          p,
          (0, f.jsxs)(`ul`, {
            className: `flex list-disc flex-col gap-1 ps-5`,
            children: [
              (0, f.jsx)(`li`, {
                children: (0, f.jsx)(t, {
                  id: `settingsModal.lockdownModeEnableModalWebAccess`,
                  defaultMessage: `ChatGPT won’t browse live web pages. It may use offline or cached results when available.`,
                  description: `Restriction in the Lockdown mode confirmation: browsing live pages is unavailable, but offline or cached results may still be used.`,
                }),
              }),
              (0, f.jsx)(`li`, {
                children: (0, f.jsx)(t, {
                  id: `settingsModal.lockdownModeEnableModalDisabledCapabilities`,
                  defaultMessage: `Connectors, Agent mode, Deep Research, and shopping research are turned off`,
                  description: `Restriction in the Lockdown mode confirmation listing named ChatGPT features that become unavailable. Shopping research is the shopping-focused research feature.`,
                }),
              }),
              (0, f.jsx)(`li`, {
                children: (0, f.jsx)(t, {
                  id: `settingsModal.lockdownModeEnableModalUnavailableFeatures`,
                  defaultMessage: `File downloads and some code and canvas features won’t be available`,
                  description: `Restriction in the Lockdown mode confirmation describing unavailable downloads, code and canvas features.`,
                }),
              }),
              (0, f.jsx)(`li`, {
                children: (0, f.jsx)(t, {
                  id: `settingsModal.lockdownModeEnableModalExternalLinks`,
                  defaultMessage: `External links show the full URL and ask for confirmation before opening`,
                  description: `Restriction in the Lockdown mode confirmation explaining that external links require confirmation of their full destination URL.`,
                }),
              }),
              (0, f.jsx)(`li`, {
                children: (0, f.jsx)(t, {
                  id: `settingsModal.lockdownModeEnableModalTurnOff`,
                  defaultMessage: `You can turn Lockdown mode off anytime, or turn it off for one chat`,
                  description: `Final statement in the Lockdown mode confirmation, explaining that the account-wide restriction can be disabled globally or separately for a single chat.`,
                }),
              }),
            ],
          }),
        ],
      })),
      (n[4] = m))
    : (m = n[4]);
  let h;
  return (
    n[5] !== r || n[6] !== a || n[7] !== i
      ? ((h = (0, f.jsx)(c, {
          title: o,
          confirmLabel: s,
          isPending: r,
          onConfirm: i,
          onClose: a,
          children: m,
        })),
        (n[5] = r),
        (n[6] = a),
        (n[7] = i),
        (n[8] = h))
      : (h = n[8]),
    h
  );
}
function u(e) {
  return (0, f.jsx)(o, {
    appearance: `secondary`,
    initiator: `open_in_browser_bridge`,
    href: `https://help.openai.com/en/articles/20001061-lockdown-mode`,
    openTarget: `external-browser`,
    children: e,
  });
}
var d, f;
function p() {
  return (p = e(() => {
    ((d = i()), n(), a(), s(), (f = r()));
  }))();
}
p();
export { l as LockdownConfirmation };
//# sourceMappingURL=confirmation-327a933c8967.js.map
