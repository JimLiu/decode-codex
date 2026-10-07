import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  UPt as r,
  YPt as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
function o(e, n, r) {
  let a = e.get(i).info(
    (0, s.jsx)(t, {
      id: `mcpApp.newThreadCreated.sourceTitle`,
      defaultMessage: `{appName} has started a new chat`,
      description: `Toast confirming that the named app has started a new chat`,
      values: { appName: n },
    }),
    {
      position: `top-center`,
      actionPlacement: `inline`,
      duration: 5,
      hasCloseButton: !1,
      leading: null,
      primaryAction: {
        label: (0, s.jsx)(t, {
          id: `mcpApp.newThreadCreated.openChat`,
          defaultMessage: `Open`,
          description: `Button that opens the new chat containing the message sent by a plugin`,
        }),
        onClick: () => {
          r() && a.close();
        },
      },
    },
  );
}
var s;
function c() {
  return (c = e(() => {
    (n(), r(), (s = a()));
  }))();
}
export { o as n, c as t };
//# sourceMappingURL=new-thread-toast-f2a7d58c30af.js.map
