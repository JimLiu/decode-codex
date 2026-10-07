import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Qpt as n,
  ZRt as r,
  iMt as i,
  jjt as a,
  kjt as o,
} from "./app-shared-122c56612a72.js";
import {
  Bun as s,
  JLn as c,
  Tun as l,
  Uun as u,
  Vun as d,
  YLn as f,
  bun as p,
  fdn as m,
  udn as h,
  wun as g,
} from "./app-initial-69cd8dbddec5.js";
function _(e, n) {
  t(e, p, {
    artifactIds: n.map(({ node: e }) => e.id),
    directoryIds: [],
    itemCount: i(n.length),
    libraryOrigin: b,
  });
}
function v(e, n, r, i) {
  t(e, l, {
    interactionType: r,
    sessionId: n,
    libraryVariant: h.CHATGPT_FILE_LIBRARY_VARIANT_DEFAULT,
    productExperience: e.get(c),
    libraryOrigin: b,
    operation: s.CHATGPT_FILE_LIBRARY_OPERATION_PERMANENT_DELETE,
    scope: u.CHATGPT_FILE_LIBRARY_SCOPE_ALL,
    error: y(i),
  });
}
function y(e) {
  if (!(e instanceof o)) return;
  let t = e.responseStatus,
    n = e.errorKind === `network` || t == null,
    r =
      e.errorCode != null && /^[a-z0-9_-]{1,64}$/i.test(e.errorCode)
        ? e.errorCode
        : void 0,
    i;
  return (
    (i = n
      ? g.CHATGPT_FILE_LIBRARY_ERROR_TYPE_NETWORK_ERROR
      : t === 408 || t === 504
        ? g.CHATGPT_FILE_LIBRARY_ERROR_TYPE_TIMEOUT
        : t === 401 || t === 403
          ? g.CHATGPT_FILE_LIBRARY_ERROR_TYPE_AUTH_ERROR
          : t === 429
            ? g.CHATGPT_FILE_LIBRARY_ERROR_TYPE_RATE_LIMITED
            : t >= 500
              ? g.CHATGPT_FILE_LIBRARY_ERROR_TYPE_SERVER_ERROR
              : t >= 400
                ? g.CHATGPT_FILE_LIBRARY_ERROR_TYPE_BAD_REQUEST
                : g.CHATGPT_FILE_LIBRARY_ERROR_TYPE_INVALID_RESPONSE),
    {
      type: i,
      code: r,
      httpStatus:
        !n && Number.isInteger(t) && t >= 100 && t <= 599 ? t : void 0,
    }
  );
}
var b;
function x() {
  return (x = e(() => {
    (n(),
      m(),
      f(),
      r(),
      a(),
      (b = d.CHATGPT_FILE_LIBRARY_ORIGIN_RECENTLY_DELETED_SCREEN));
  }))();
}
export { v as n, _ as r, x as t };
//# sourceMappingURL=library-trash-analytics-6e28c0d49116.js.map
