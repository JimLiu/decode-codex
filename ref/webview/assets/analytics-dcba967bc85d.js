import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  ZRt as n,
  jjt as r,
  kjt as i,
} from "./app-shared-122c56612a72.js";
import {
  $Ln as a,
  $un as o,
  Jun as s,
  Kun as c,
  Qun as l,
  YLn as u,
  Zun as d,
  fdn as f,
  wun as p,
} from "./app-initial-69cd8dbddec5.js";
function m(e, n, r) {
  let i;
  (n.isOwner != null &&
    (i = n.isOwner
      ? s.CHATGPT_FILE_LIBRARY_SHARING_ACTOR_OWNER
      : s.CHATGPT_FILE_LIBRARY_SHARING_ACTOR_RECIPIENT),
    t(e, c, {
      ...r,
      actor: i,
      resourceKind:
        n.sharingScope.resourceKind === `file`
          ? l.CHATGPT_FILE_LIBRARY_SHARING_RESOURCE_KIND_FILE
          : l.CHATGPT_FILE_LIBRARY_SHARING_RESOURCE_KIND_FOLDER,
      libraryFileId:
        n.sharingScope.resourceKind === `file`
          ? n.sharingScope.libraryFileId
          : void 0,
      folderId:
        n.sharingScope.resourceKind === `folder`
          ? n.sharingScope.libraryFileId
          : void 0,
      shareSessionId: n.shareSessionId,
      productExperience: e.get(a),
    }));
}
function h(e) {
  switch (e) {
    case `viewer`:
      return o.CHATGPT_FILE_LIBRARY_SHARING_ROLE_VIEWER;
    case `editor`:
      return o.CHATGPT_FILE_LIBRARY_SHARING_ROLE_EDITOR;
    case `commenter`:
      return o.CHATGPT_FILE_LIBRARY_SHARING_ROLE_COMMENTER;
    case void 0:
      return;
  }
}
function g(e) {
  let t = e[0];
  if (t == null) return d.CHATGPT_FILE_LIBRARY_SHARING_RECIPIENT_KIND_MIXED;
  let n = v(t);
  return e.every((e) => v(e) === n)
    ? n
    : d.CHATGPT_FILE_LIBRARY_SHARING_RECIPIENT_KIND_MIXED;
}
function _(e) {
  if (!(e instanceof i)) return;
  let t = e.responseStatus,
    n = e.errorKind === `network` || t == null,
    r =
      e.errorCode != null && /^[a-z0-9_-]{1,64}$/i.test(e.errorCode)
        ? e.errorCode
        : void 0,
    a = r?.toLowerCase(),
    o;
  return (
    (o = n
      ? p.CHATGPT_FILE_LIBRARY_ERROR_TYPE_NETWORK_ERROR
      : t === 507 || a?.includes(`storage_limit`) || a?.includes(`quota`)
        ? p.CHATGPT_FILE_LIBRARY_ERROR_TYPE_STORAGE_LIMIT
        : t === 404 ||
            a?.includes(`missing_library_file`) ||
            a?.includes(`library_file_not_found`) ||
            a === `file_not_found` ||
            a === `file_expired`
          ? p.CHATGPT_FILE_LIBRARY_ERROR_TYPE_MISSING_LIBRARY_FILE
          : t === 408 || t === 504
            ? p.CHATGPT_FILE_LIBRARY_ERROR_TYPE_TIMEOUT
            : t === 401 || t === 403
              ? p.CHATGPT_FILE_LIBRARY_ERROR_TYPE_AUTH_ERROR
              : t === 429
                ? p.CHATGPT_FILE_LIBRARY_ERROR_TYPE_RATE_LIMITED
                : t >= 500
                  ? p.CHATGPT_FILE_LIBRARY_ERROR_TYPE_SERVER_ERROR
                  : t >= 400
                    ? p.CHATGPT_FILE_LIBRARY_ERROR_TYPE_BAD_REQUEST
                    : p.CHATGPT_FILE_LIBRARY_ERROR_TYPE_INVALID_RESPONSE),
    {
      type: o,
      code: r,
      httpStatus:
        !n && Number.isInteger(t) && t >= 100 && t <= 599 ? t : void 0,
    }
  );
}
function v(e) {
  return e.recipient_type === `email`
    ? d.CHATGPT_FILE_LIBRARY_SHARING_RECIPIENT_KIND_EMAIL
    : e.principal_type === `group`
      ? d.CHATGPT_FILE_LIBRARY_SHARING_RECIPIENT_KIND_GROUP
      : d.CHATGPT_FILE_LIBRARY_SHARING_RECIPIENT_KIND_USER;
}
function y() {
  return (y = e(() => {
    (f(), u(), n(), r());
  }))();
}
export { m as a, y as i, g as n, h as r, _ as t };
//# sourceMappingURL=analytics-dcba967bc85d.js.map
