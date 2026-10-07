import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Kft as t, Wft as n } from "./app-initial-69cd8dbddec5.js";
function r(e, t) {
  let n = t
      ? {
          background: `var(--color-background-user-message-compact)`,
          foreground: `var(--color-text)`,
        }
      : l(e),
    r = i(e);
  return {
    "--compact-message-bubble-background": n.background,
    "--compact-message-bubble-foreground": n.foreground,
    "--compact-user-message-bubble-background": r.background,
    "--compact-user-message-bubble-foreground": r.foreground,
  };
}
function i(e) {
  return {
    background: `var(--color-chat-accent-${e})`,
    foreground: u[e].textClassName,
  };
}
function a(e) {
  return {
    background: `var(--color-chat-accent-${d[e]})`,
    foreground:
      e === `yellow` || e === `lime`
        ? `var(--color-text-on-chat-accent-yellow)`
        : `var(--color-text-on-chat-accent)`,
  };
}
function o(e) {
  let t = a(e);
  return {
    "--orbit-message-link-color": `var(--color-text-chat-accent-${d[e]})`,
    "--orbit-call-background": t.background,
    "--orbit-call-foreground": t.foreground,
  };
}
function s(e) {
  let t = l(e),
    n = e == null ? t.foreground : `var(--color-text-chat-accent-${e})`;
  return {
    "--orbit-message-link-color": n,
    "--orbit-call-background": t.background,
    "--orbit-call-foreground": t.foreground,
    "--conversation-accent": i(e).background,
    "--conversation-accent-text": n,
  };
}
function c(e) {
  if (e === `red`)
    return { background: `var(--red-400)`, foreground: `var(--white)` };
  let t = n(e, `light`),
    r = n(e, `dark`);
  return {
    background: `light-dark(${t.submitBackground}, ${r.submitBackground})`,
    foreground: `light-dark(${t.submitText}, ${r.submitText})`,
  };
}
function l(e) {
  if (e === `red`)
    return {
      background: `light-dark(var(--red-50), var(--red-700))`,
      foreground: `light-dark(var(--red-900), var(--red-25))`,
    };
  let t = n(e, `light`),
    r = n(e, `dark`);
  return {
    background: `light-dark(${t.userMessageBackground}, ${r.userMessageBackground})`,
    foreground: `light-dark(${t.userMessageText}, ${r.userMessageText})`,
  };
}
var u, d;
function f() {
  return (f = e(() => {
    (t(),
      (u = {
        black: {
          swatchClassName: `bg-(--color-chat-accent-black)`,
          textClassName: `var(--color-text-on-chat-accent)`,
          accentClassName: `text-codex-icon`,
        },
        blue: {
          swatchClassName: `bg-(--color-chat-accent-blue)`,
          textClassName: `var(--color-text-on-chat-accent)`,
          accentClassName: `text-[#3a83f7]`,
        },
        green: {
          swatchClassName: `bg-(--color-chat-accent-green)`,
          textClassName: `var(--color-text-on-chat-accent)`,
          accentClassName: `text-[#53b559]`,
        },
        orange: {
          swatchClassName: `bg-(--color-chat-accent-orange)`,
          textClassName: `var(--color-text-on-chat-accent)`,
          accentClassName: `text-[#ee7c37]`,
        },
        pink: {
          swatchClassName: `bg-(--color-chat-accent-pink)`,
          textClassName: `var(--color-text-on-chat-accent)`,
          accentClassName: `text-[#f6c8c6]`,
        },
        purple: {
          swatchClassName: `bg-(--color-chat-accent-purple)`,
          textClassName: `var(--color-text-on-chat-accent)`,
          accentClassName: `text-[#c9b1f6]`,
        },
        red: {
          swatchClassName: `bg-(--color-chat-accent-red)`,
          textClassName: `var(--color-text-on-chat-accent)`,
          accentClassName: `text-[#fa423e]`,
        },
        yellow: {
          swatchClassName: `bg-(--color-chat-accent-yellow)`,
          textClassName: `var(--color-text-on-chat-accent-yellow)`,
          accentClassName: `text-[#f8d45d]`,
        },
      }),
      (d = {
        gray: `slate`,
        pink: `pink`,
        orchid: `magenta`,
        coral: `orange`,
        orange: `orange`,
        yellow: `yellow`,
        lime: `lime`,
        teal: `green`,
        cyan: `cyan`,
        blue: `blue`,
        violet: `purple`,
      }));
  }))();
}
export {
  r as a,
  a as c,
  s as i,
  f as l,
  c as n,
  i as o,
  l as r,
  o as s,
  u as t,
};
//# sourceMappingURL=aeon-appearance-colors-d82b123297e8.js.map
