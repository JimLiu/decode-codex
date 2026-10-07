import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
function a(e) {
  let n = (0, o.c)(7),
    { onActivate: r, label: i } = e,
    a;
  n[0] === i
    ? (a = n[1])
    : ((a =
        i ??
        (0, s.jsx)(t, {
          id: `chatgptConversations.cloudBrowser.liveView.takeControl`,
          defaultMessage: `Click anywhere to use the browser`,
          description: `Instruction centered below the live Cloud browser before a user activates interactive control. Clicking anywhere in the browser requests control and dismisses this instruction. No placeholders or rich text.`,
        })),
      (n[0] = i),
      (n[1] = a));
  let c;
  n[2] === a
    ? (c = n[3])
    : ((c = (0, s.jsx)(`span`, {
        className: `pointer-events-none absolute inset-x-0 top-full flex h-12 items-center justify-center px-4 text-center text-sm text-media-foreground/50 select-none`,
        children: a,
      })),
      (n[2] = a),
      (n[3] = c));
  let l;
  return (
    n[4] !== r || n[5] !== c
      ? ((l = (0, s.jsx)(`button`, {
          className: `absolute inset-0 cursor-interaction bg-transparent`,
          type: `button`,
          onClick: r,
          children: c,
        })),
        (n[4] = r),
        (n[5] = c),
        (n[6] = l))
      : (l = n[6]),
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
//# sourceMappingURL=cloud-browser-control-overlay-c25427e71667.js.map
