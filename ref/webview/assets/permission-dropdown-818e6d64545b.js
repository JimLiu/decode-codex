import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import { n as a } from "./modal-permission-dropdown-954b1f549c6b.js";
function o(e) {
  let n = (0, s.c)(5),
    { permission: r } = e;
  switch (r) {
    case `viewer`: {
      let e;
      return (
        n[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, c.jsx)(t, {
              id: `shareDialog.role.viewer`,
              defaultMessage: `Viewer`,
              description: `Sharing permission for someone who can view content but cannot change it`,
            })),
            (n[0] = e))
          : (e = n[0]),
        e
      );
    }
    case `commenter`: {
      let e;
      return (
        n[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, c.jsx)(t, {
              id: `shareDialog.role.commenter`,
              defaultMessage: `Commenter`,
              description: `Sharing permission for someone who can view and comment without editing content`,
            })),
            (n[1] = e))
          : (e = n[1]),
        e
      );
    }
    case `editor`: {
      let e;
      return (
        n[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, c.jsx)(t, {
              id: `shareDialog.role.editor`,
              defaultMessage: `Editor`,
              description: `Sharing permission for someone who can edit content`,
            })),
            (n[2] = e))
          : (e = n[2]),
        e
      );
    }
    case `owner`: {
      let e;
      return (
        n[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, c.jsx)(t, {
              id: `shareDialog.role.owner`,
              defaultMessage: `Owner`,
              description: `Sharing permission identifying someone who owns content and controls its access`,
            })),
            (n[3] = e))
          : (e = n[3]),
        e
      );
    }
    case void 0: {
      let e;
      return (
        n[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, c.jsx)(t, {
              id: `shareDialog.role.unknown`,
              defaultMessage: `Unknown access`,
              description: `Sharing permission whose role is not recognized; do not imply that the person has Viewer access`,
            })),
            (n[4] = e))
          : (e = n[4]),
        e
      );
    }
  }
}
var s, c;
function l() {
  return (l = e(() => {
    ((s = i()), n(), (c = r()));
  }))();
}
function u() {
  return (u = e(() => {
    a();
  }))();
}
export { o as n, l as r, u as t };
//# sourceMappingURL=permission-dropdown-818e6d64545b.js.map
