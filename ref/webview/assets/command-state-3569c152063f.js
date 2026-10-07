import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  W7t as r,
  Xun as i,
  Zun as a,
  f7t as o,
} from "./app-shared-122c56612a72.js";
function s(e, t, n) {
  e.set(l, (e) =>
    a(e, (e) => {
      let r = typeof n == `function` ? n(e[t]) : n;
      r === void 0 ? delete e[t] : (e[t] = r);
    }),
  );
}
var c, l, u;
function d() {
  return (d = e(() => {
    (i(),
      o(),
      n(),
      (c = (function (e) {
        return (
          (e.IgnoredMicrophonePrompt = `userIgnoredMicrophonePrompt`),
          (e.DeniedMicrophonePrompt = `userDeniedMicrophonePrompt`),
          (e.LimitReached = `limitReached`),
          (e.HangupTool = `hangupTool`),
          (e.UserAbort = `userAbort`),
          (e.UserRequest = `userRequest`),
          (e.NetworkDisconnected = `networkDisconnected`),
          (e.UserNavigatedAway = `userNavigatedAway`),
          (e.UserSwitchedToStandard = `userSwitchedToStandard`),
          (e.Failed = `failed`),
          (e.ElectronAppMinimized = `electron-app-minimized`),
          e
        );
      })({})),
      (l = r(t, () => ({}))),
      (u = r(t, () => [])));
  }))();
}
export { l as a, u as i, d as n, s as r, c as t };
//# sourceMappingURL=command-state-3569c152063f.js.map
