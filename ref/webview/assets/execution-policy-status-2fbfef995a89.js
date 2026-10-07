import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
function a(e) {
  let n = (0, o.c)(10),
    { status: r } = e,
    i;
  n[0] === r
    ? (i = n[1])
    : ((i =
        r === `loading` &&
        (0, s.jsx)(t, {
          id: `chatgpt.appBlock.executionPolicy.loading`,
          defaultMessage: `Loading app`,
          description: `Status shown to an end user while an inline interactive app waits for workspace code execution permissions to load. No placeholders.`,
        })),
      (n[0] = r),
      (n[1] = i));
  let a;
  n[2] === r
    ? (a = n[3])
    : ((a =
        r === `error` &&
        (0, s.jsx)(t, {
          id: `chatgpt.appBlock.executionPolicy.error`,
          defaultMessage: `Unable to load workspace settings`,
          description: `Status shown in an inline interactive app when workspace permissions could not be loaded, so the app cannot safely run. No placeholders.`,
        })),
      (n[2] = r),
      (n[3] = a));
  let c;
  n[4] === r
    ? (c = n[5])
    : ((c =
        r === `unavailable` &&
        (0, s.jsx)(t, {
          id: `chatgpt.appBlock.executionPolicy.disabled`,
          defaultMessage: `Code execution is disabled for this workspace`,
          description: `Status shown in an inline interactive app when workspace policy prevents code execution. Tells an end user why the app cannot run. No placeholders.`,
        })),
      (n[4] = r),
      (n[5] = c));
  let l;
  return (
    n[6] !== i || n[7] !== a || n[8] !== c
      ? ((l = (0, s.jsxs)(`div`, {
          className: `mt-4 mb-1 text-sm text-secondary select-none`,
          role: `status`,
          children: [i, a, c],
        })),
        (n[6] = i),
        (n[7] = a),
        (n[8] = c),
        (n[9] = l))
      : (l = n[9]),
    l
  );
}
var o, s;
function c() {
  return (c = e(() => {
    ((o = i()), n(), (s = r()));
  }))();
}
export { c as n, a as t };
//# sourceMappingURL=execution-policy-status-2fbfef995a89.js.map
