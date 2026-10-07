import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ez as t,
  Nin as n,
  Oin as r,
  _7t as i,
  eln as a,
  f7t as o,
  sfn as s,
  wz as c,
} from "./app-shared-122c56612a72.js";
import {
  A5t as l,
  D5t as u,
  d$ as d,
  f$ as f,
} from "./app-initial-69cd8dbddec5.js";
import { n as p, t as m } from "./connection-indicator-4728afa636a9.js";
function h(e) {
  let r = (0, g.c)(8),
    { pageId: a } = e,
    o = i(l, a),
    s = i(f, a);
  if (o == null || t(o) !== `page`) return null;
  let c = `gray`,
    u;
  if (s === `connected`) {
    c = `green`;
    let e;
    (r[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, _.jsx)(n, {
          id: `codex.page.preview.connected`,
          defaultMessage: `Connected`,
          description: `Realtime connection status in a Page hover preview after the Page has synchronized`,
        })),
        (r[0] = e))
      : (e = r[0]),
      (u = e));
  } else if (s === `error`) {
    c = `red`;
    let e;
    (r[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, _.jsx)(n, {
          id: `codex.space.page.connectionError`,
          defaultMessage: `Unable to connect`,
          description: `Status shown above a Space Page editor when its live collaboration connection cannot be established`,
        })),
        (r[1] = e))
      : (e = r[1]),
      (u = e));
  } else if (s === `reconnecting`) {
    let e;
    (r[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, _.jsx)(n, {
          id: `codex.space.page.reconnecting`,
          defaultMessage: `Reconnecting…`,
          description: `Status shown while a shared Page is restoring its collaboration connection`,
        })),
        (r[2] = e))
      : (e = r[2]),
      (u = e));
  } else if (s === `connecting` || s === `synchronizing`) {
    let e;
    (r[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, _.jsx)(n, {
          id: `codex.space.page.connecting`,
          defaultMessage: `Connecting…`,
          description: `Status shown above a Space Page editor while its realtime collaboration session is connecting`,
        })),
        (r[3] = e))
      : (e = r[3]),
      (u = e));
  } else {
    let e;
    (r[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, _.jsx)(n, {
          id: `codex.space.page.disconnected`,
          defaultMessage: `Not connected`,
          description: `Status shown when a shared Page has no active collaboration connection`,
        })),
        (r[4] = e))
      : (e = r[4]),
      (u = e));
  }
  let d;
  return (
    r[5] !== c || r[6] !== u
      ? ((d = (0, _.jsx)(m, { color: c, children: u })),
        (r[5] = c),
        (r[6] = u),
        (r[7] = d))
      : (d = r[7]),
    d
  );
}
var g, _;
function v() {
  return (v = e(() => {
    ((g = s()), o(), r(), p(), c(), d(), u(), (_ = a()));
  }))();
}
v();
export { h as PageHoverPreviewConnectionStatus };
//# sourceMappingURL=connection-status-f60f9fed6b6f.js.map
