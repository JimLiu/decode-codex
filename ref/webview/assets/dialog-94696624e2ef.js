import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as n,
  ADt as r,
  AOt as i,
  Bvt as a,
  Cin as o,
  Din as s,
  FG as c,
  GDt as l,
  GJt as u,
  Gdn as d,
  Gvt as f,
  HMt as p,
  Hcn as m,
  Hdn as h,
  KDt as ee,
  KJt as g,
  Ldn as _,
  ME as v,
  Ndn as y,
  Nin as b,
  Oin as x,
  PE as S,
  PG as te,
  QT as C,
  Rdn as w,
  Rin as ne,
  Sdn as T,
  UPt as re,
  US as ie,
  Ucn as E,
  WDt as D,
  WMt as O,
  WS as ae,
  Wdn as k,
  XT as oe,
  Y5t as A,
  YPt as j,
  YS as se,
  ZG as ce,
  ZS as le,
  _6 as ue,
  _7t as M,
  _B as N,
  _dn as P,
  cfn as F,
  dYt as de,
  eC as fe,
  eln as I,
  f7t as pe,
  h6 as me,
  i7t as he,
  ikt as ge,
  jjt as _e,
  kDt as L,
  kOt as R,
  kjt as z,
  lkt as B,
  m7t as ve,
  mkt as ye,
  o5 as be,
  qG as xe,
  qMt as Se,
  sYt as V,
  sfn as H,
  tC as Ce,
  uYt as we,
  udn as U,
  vB as Te,
  vW as Ee,
  vtt as De,
  wH as Oe,
  yW as W,
} from "./app-shared-122c56612a72.js";
import {
  $3 as ke,
  Ayn as G,
  B0t as K,
  e6 as Ae,
  eyn as je,
  jyn as Me,
  nZt as q,
  q0t as Ne,
  tZt as Pe,
  tyn as Fe,
} from "./app-initial-69cd8dbddec5.js";
import {
  r as Ie,
  t as Le,
} from "./workspace-plugin-permissions-e9e7b942befd.js";
import {
  c as Re,
  l as ze,
  n as Be,
  o as Ve,
  s as He,
  t as Ue,
} from "./permission-explanation-26db71b03c08.js";
import { t as We } from "./gpt-management-url-e06e14b9dc20.js";
import { n as Ge, r as Ke } from "./migrated-plugin-59f547c210e5.js";
import {
  a as qe,
  c as Je,
  i as Ye,
  n as Xe,
  o as Ze,
  r as Qe,
  s as $e,
  t as et,
} from "./skipped-files-8a1f0d447043.js";
function tt(e) {
  if (
    e == null ||
    e.kind === `request` ||
    (e.kind === `validation`
      ? e.status !== 400
      : e.status !== 400 && e.status !== 502)
  )
    return;
  let t = new Set();
  for (let n of e.issues) {
    if (
      n.resource.type !== `knowledge_file` ||
      !n.resource.id?.trim() ||
      ![
        `download_failed`,
        `timeout`,
        `download_timeout`,
        `knowledge_file_download_failed`,
        `knowledge_file_metadata_unavailable`,
        `knowledge_file_not_found`,
        `knowledge_file_too_large`,
        `invalid_file_size`,
        `invalid_knowledge_filename`,
      ].includes(n.code)
    )
      return;
    t.add(n.resource.id);
  }
  if (e.failedFiles != null) {
    for (let n of e.failedFiles)
      if (n.type !== `profile_picture`) {
        if (!n.file_id?.trim()) return;
        t.add(n.file_id);
      }
  }
  return t.size > 0 ? [...t] : void 0;
}
function nt(e) {
  return e?.kind === `validation` && e.status === 400;
}
function rt(e) {
  if (e.kind === `request`)
    return e.backendMessage &&
      (!e.errorCode ||
        e.errorCode === `gpt_plugin_migration_editor_access_failed`)
      ? [{ message: e.backendMessage, suggestion: e.backendSuggestion }]
      : void 0;
  if (e.issues.length > 0) {
    let t = e.issues.every((e) => e.code === `skill_bundle_too_large`),
      n = e.issues.every(
        (e) =>
          e.resource.type === `knowledge_file` &&
          [
            `download_failed`,
            `timeout`,
            `download_timeout`,
            `knowledge_file_download_failed`,
            `knowledge_file_metadata_unavailable`,
          ].includes(e.code),
      );
    return t || n ? void 0 : e.issues;
  }
  let t = e.failedFiles?.filter((e) => e.type === `knowledge_file`);
  return t?.some((e) => e.code === `invalid_file`) ? t : void 0;
}
function it(e) {
  if (!(e instanceof z)) return { kind: `request` };
  try {
    let t = w({ detail: d() }).parse(JSON.parse(e.message)),
      n = ut.safeParse(t.detail);
    if (n.success)
      return {
        kind: `file_copy`,
        status: e.status,
        issues: n.data.issues,
        failedFiles: n.data.failed_files,
      };
    let r = lt.safeParse(t.detail);
    if (r.success)
      return {
        kind: `validation`,
        status: e.status,
        issues: r.data.issues,
        failedFiles: r.data.failed_files,
      };
    let i = ot.safeParse(t.detail).data,
      a =
        t.detail !== i &&
        (e.status === 400 || i === `gpt_plugin_migration_editor_access_failed`)
          ? at.safeParse(t.detail).data
          : void 0;
    return {
      kind: `request`,
      status: e.status,
      errorCode: i,
      backendMessage: a?.message,
      backendSuggestion: a?.suggestion,
    };
  } catch {
    return { kind: `request`, status: e.status };
  }
}
var at, ot, st, ct, lt, ut;
function dt() {
  return (dt = e(() => {
    (U(),
      _e(),
      (at = k([
        h()
          .min(1)
          .transform((e) => ({ message: e, suggestion: void 0 })),
        w({ message: h().min(1), suggestion: h().optional() }),
      ])),
      (ot = k([
        P([
          `gpt_plugin_migration_source_changed`,
          `gpt_plugin_migration_owner_changed`,
          `gpt_plugin_migration_editor_access_failed`,
        ]),
        w({ code: y(`gpt_plugin_migration_editor_access_failed`) }).transform(
          (e) => e.code,
        ),
        w({
          type: y(`apps_sdk_error`),
          error_code: P([
            `gpt_plugin_migration_in_progress`,
            `gpt_plugin_migration_conflict`,
          ]),
        }).transform((e) => e.error_code),
      ])),
      (st = w({
        code: h(),
        resource: w({
          type: P([
            `gpt`,
            `action`,
            `app`,
            `knowledge_file`,
            `knowledge_files`,
            `profile_picture`,
            `plugin`,
          ]),
          id: h().nullish(),
          name: h().nullish(),
          url: h().nullish(),
          tool_id: h().nullish(),
        }),
        field: h().nullish(),
        message: h(),
        suggestion: h(),
        actual: _().nullish(),
        limit: _().nullish(),
      })),
      (ct = w({
        type: P([`profile_picture`, `knowledge_file`]),
        file_id: h().nullish(),
        code: P([`download_failed`, `invalid_file`, `timeout`]),
        message: h(),
      })),
      (lt = w({
        code: y(`gpt_plugin_incompatible`),
        issues: T(st),
        failed_files: T(ct).nullish(),
      })),
      (ut = w({
        code: y(`gpt_plugin_file_copy_failed`),
        issues: T(st),
        failed_files: T(ct),
      })));
  }))();
}
function ft(e, t, n = !1, r = !1) {
  let i =
    e.kind === `request` || e.kind === `validation` || e.kind === `file_copy`
      ? rt(e)
      : void 0;
  if (i) {
    let a =
      (e.kind === `validation` || e.kind === `file_copy`) &&
      e.issues.length === 0
        ? e.failedFiles?.filter((e) => e.type === `knowledge_file`)
        : void 0;
    return {
      title: (0, J.jsx)(b, { ...pt.failed }),
      description: (0, J.jsxs)(`div`, {
        className: `flex flex-col gap-3 text-start wrap-anywhere`,
        children: [
          n && !r ? (0, J.jsx)(b, { ...mt.readOnly }) : null,
          i.map((r, i) => {
            let o =
                e.kind === `validation` || e.kind === `file_copy`
                  ? e.issues[i]?.resource
                  : void 0,
              s = o?.type === `knowledge_file` ? o.id : a?.[i]?.file_id,
              c =
                s == null ? void 0 : t?.find((e) => (e.file_id || e.id) === s),
              l =
                o?.name ||
                (c?.file_response_type === `full_file_response`
                  ? c.name
                  : void 0) ||
                s;
            return (0, J.jsx)(
              Pe,
              {
                type: `warning`,
                variant: `callout`,
                layout: `vertical`,
                title: l
                  ? (0, J.jsx)(`span`, {
                      className: `select-text`,
                      children: l,
                    })
                  : void 0,
                content: (0, J.jsxs)(`div`, {
                  className: `flex flex-col gap-2 whitespace-pre-wrap select-none`,
                  children: [
                    (0, J.jsx)(`p`, { children: r.message }),
                    !n &&
                      r.suggestion &&
                      (0, J.jsx)(`p`, { children: r.suggestion }),
                  ],
                }),
              },
              i,
            );
          }),
        ],
      }),
    };
  }
  let a = `failed`,
    o = [];
  if (e.kind === `preview` || e.kind === `unavailable`)
    ((a = e.kind),
      e.kind === `preview` &&
        (e.status === 401
          ? (a = `authentication`)
          : (e.status === 403 || e.status === 404) && (a = `unavailable`)));
  else if (e.kind === `request`)
    a =
      e.errorCode === `gpt_plugin_migration_editor_access_failed`
        ? `editorAccess`
        : e.status === 401
          ? `authentication`
          : e.status === 403 || e.status === 404
            ? `unavailable`
            : e.status === 409
              ? e.errorCode === `gpt_plugin_migration_in_progress`
                ? `running`
                : e.errorCode === `gpt_plugin_migration_conflict` ||
                    e.errorCode === `gpt_plugin_migration_source_changed` ||
                    e.errorCode === `gpt_plugin_migration_owner_changed`
                  ? `changed`
                  : `conflict`
              : e.status === 500 || e.status === 502
                ? `failed`
                : `unknown`;
  else if (e.kind === `validation` || e.kind === `file_copy`) {
    let r = e.issues.find((e) => e.code === `skill_bundle_too_large`);
    if (r)
      return {
        title: (0, J.jsx)(b, { ...pt.bundleSize }),
        description: n
          ? (0, J.jsx)(b, { ...mt.readOnly })
          : (0, J.jsxs)(J.Fragment, {
              children: [
                (0, J.jsx)(`p`, { children: r.message }),
                (0, J.jsx)(`p`, { children: r.suggestion }),
              ],
            }),
      };
    {
      let n = e.issues.filter((e) => e.resource.type === `knowledge_file`),
        r = e.failedFiles?.filter((e) => e.type === `knowledge_file`);
      ((o = (
        r?.length
          ? r.map((e) => ({
              id: e.file_id,
              name: n.find(
                (t) => e.file_id != null && t.resource.id === e.file_id,
              )?.resource.name,
            }))
          : n.map((e) => e.resource)
      ).map((e) => {
        let n = e.id == null ? void 0 : t?.find((t) => t.file_id === e.id);
        return (
          e.name ||
          (n?.file_response_type === `full_file_response`
            ? (n.name ?? void 0)
            : void 0)
        );
      })),
        (o.length > 0 || e.kind === `file_copy`) && (a = `copy`));
    }
  }
  let s = {
    count: o.length,
    named: o.length > 0 && o.every((e) => !!e) ? `all` : `some`,
    first: o[0] ?? ``,
    second: o[1] ?? ``,
    remaining: o.length - 1,
  };
  return {
    title: (0, J.jsx)(b, {
      ...pt[a === `editorAccess` ? `failed` : a],
      values: s,
    }),
    description: (0, J.jsx)(b, { ...mt[a], values: s }),
  };
}
var J, pt, mt;
function ht() {
  return (ht = e(() => {
    (x(),
      q(),
      dt(),
      (J = I()),
      (pt = s({
        unavailable: {
          id: `chatgptConversations.gpts.migration.failure.unavailable.title`,
          defaultMessage: `Migration unavailable`,
          description: `Title in the GPT-to-plugin migration failure dialog when the source GPT cannot be confirmed as eligible or accessible. Shown to a GPT creator or workspace administrator with a Try again button.`,
        },
        preview: {
          id: `chatgptConversations.gpts.migration.failure.preview.title`,
          defaultMessage: `We couldn’t check this GPT`,
          description: `Title in the GPT-to-plugin migration failure dialog when the saved GPT could not be loaded for readiness checks. Shown to a GPT creator or workspace administrator with a Try again button.`,
        },
        authentication: {
          id: `chatgptConversations.gpts.migration.failure.authentication.title`,
          defaultMessage: `Sign in to continue`,
          description: `Title in the GPT-to-plugin migration failure dialog when the user session has expired. Shown to a GPT creator or workspace administrator with a Try again button.`,
        },
        bundleSize: {
          id: `chatgptConversations.gpts.migration.failure.bundleSize.title`,
          defaultMessage: `Plugin exceeds the size limit`,
          description: `Title in the GPT-to-plugin migration failure dialog when the compressed skill bundle exceeds the server-configured size limit. Shown to a GPT creator or workspace administrator with a Try again button.`,
        },
        failed: {
          id: `chatgptConversations.gpts.migration.failure.failed.title`,
          defaultMessage: `Migration failed`,
          description: `Title in the GPT-to-plugin migration failure dialog after a server-reported migration failure or unrecognized validation error. Shown to a GPT creator or workspace administrator with a Try again button. Do not imply that no plugin was created; retry checks the current migration state.`,
        },
        unknown: {
          id: `chatgptConversations.gpts.migration.failure.unknown.title`,
          defaultMessage: `We couldn’t confirm migration`,
          description: `Title in the GPT-to-plugin migration failure dialog when a network or unexpected response leaves the migration outcome unknown. Shown to a GPT creator or workspace administrator with a Try again button. Do not imply that no plugin was created; retry checks the current migration state.`,
        },
        running: {
          id: `chatgptConversations.gpts.migration.failure.running.title`,
          defaultMessage: `Migration is already running`,
          description: `Title in the GPT-to-plugin migration failure dialog when a recent migration attempt prevents another attempt; it may still be running. Shown to a GPT creator or workspace administrator with a Try again button. Do not imply that no plugin was created; retry checks the current migration state.`,
        },
        changed: {
          id: `chatgptConversations.gpts.migration.failure.changed.title`,
          defaultMessage: `Something changed during migration`,
          description: `Title in the GPT-to-plugin migration failure dialog when the source GPT, its owner, or destination plugin changed during migration. Shown to a GPT creator or workspace administrator with a Try again button. Do not imply that no plugin was created; retry checks the current migration state.`,
        },
        conflict: {
          id: `chatgptConversations.gpts.migration.failure.conflict.title`,
          defaultMessage: `Migration couldn’t continue`,
          description: `Title in the GPT-to-plugin migration failure dialog when migration conflicts without a more specific reason. Shown to a GPT creator or workspace administrator with a Try again button. Do not imply that no plugin was created; retry checks the current migration state.`,
        },
        copy: {
          id: `chatgptConversations.gpts.migration.failure.copy.title`,
          defaultMessage: `{count, plural, one {Knowledge file couldn’t be copied} other {Knowledge files couldn’t be copied}}`,
          description: `Title in the GPT-to-plugin migration failure dialog when required knowledge files could not be copied to the plugin. Shown to a GPT creator or workspace administrator with a Try again button. count is the number of failed knowledge files; named selects all when every filename is known. first and second are filenames, remaining counts files after the first. Never translate filenames.`,
        },
      })),
      (mt = s({
        unavailable: {
          id: `chatgptConversations.gpts.migration.failure.unavailable.detail`,
          defaultMessage: `We couldn’t confirm that this GPT is available to migrate`,
          description: `Description in the GPT-to-plugin migration failure dialog when the source GPT cannot be confirmed as eligible or accessible. Shown to a GPT creator or workspace administrator with a Try again button.`,
        },
        preview: {
          id: `chatgptConversations.gpts.migration.failure.preview.detail`,
          defaultMessage: `We couldn’t load this GPT’s saved settings to check whether it’s ready to migrate`,
          description: `Description in the GPT-to-plugin migration failure dialog when the saved GPT could not be loaded for readiness checks. Shown to a GPT creator or workspace administrator with a Try again button.`,
        },
        authentication: {
          id: `chatgptConversations.gpts.migration.failure.authentication.detail`,
          defaultMessage: `Your session expired. Sign in again, then retry migration.`,
          description: `Description in the GPT-to-plugin migration failure dialog when the user session has expired. Shown to a GPT creator or workspace administrator with a Try again button.`,
        },
        failed: {
          id: `chatgptConversations.gpts.migration.failure.failed.detail`,
          defaultMessage: `We couldn’t finish migration. Try again to continue.`,
          description: `Description in the GPT-to-plugin migration failure dialog after a server-reported migration failure or unrecognized validation error. Shown to a GPT creator or workspace administrator with a Try again button. Do not imply that no plugin was created; retry checks the current migration state.`,
        },
        unknown: {
          id: `chatgptConversations.gpts.migration.failure.unknown.detail`,
          defaultMessage: `Try again to check whether your plugin was created and continue migration`,
          description: `Description in the GPT-to-plugin migration failure dialog when a network or unexpected response leaves the migration outcome unknown. Shown to a GPT creator or workspace administrator with a Try again button. Do not imply that no plugin was created; retry checks the current migration state.`,
        },
        running: {
          id: `chatgptConversations.gpts.migration.failure.running.detail`,
          defaultMessage: `Wait up to 5 minutes, then try again`,
          description: `Description in the GPT-to-plugin migration failure dialog when a recent migration attempt prevents another attempt; it may still be running. Shown to a GPT creator or workspace administrator with a Try again button. Do not imply that no plugin was created; retry checks the current migration state.`,
        },
        changed: {
          id: `chatgptConversations.gpts.migration.failure.changed.detail`,
          defaultMessage: `The GPT, its owner, or the plugin changed. Try again to use the latest settings.`,
          description: `Description in the GPT-to-plugin migration failure dialog when the source GPT, its owner, or destination plugin changed during migration. Shown to a GPT creator or workspace administrator with a Try again button. Do not imply that no plugin was created; retry checks the current migration state.`,
        },
        conflict: {
          id: `chatgptConversations.gpts.migration.failure.conflict.detail`,
          defaultMessage: `Another migration may be running, or the GPT or plugin may have changed. Wait a moment, then try again.`,
          description: `Description in the GPT-to-plugin migration failure dialog when migration conflicts without a more specific reason. Shown to a GPT creator or workspace administrator with a Try again button. Do not imply that no plugin was created; retry checks the current migration state.`,
        },
        editorAccess: {
          id: `chatgptConversations.gpts.migration.failure.editorAccess.detail`,
          defaultMessage: `Your plugin was created, but we couldn’t finish setting up your access. Try again.`,
          description: `Description in the GPT-to-plugin migration failure dialog when the plugin was created but granting its migrating administrator edit access failed; retry finishes the grant. Shown to a GPT creator or workspace administrator with a Try again button.`,
        },
        copy: {
          id: `chatgptConversations.gpts.migration.failure.copy.detail`,
          defaultMessage: `{named, select, all {{count, plural, one {We couldn’t copy {first} to the plugin. Try again.} =2 {We couldn’t copy {first} and {second} to the plugin. Try again.} other {We couldn’t copy {first} and {remaining, number} other files to the plugin. Try again.}}} other {{count, plural, one {We couldn’t copy a knowledge file to the plugin. Try again.} other {We couldn’t copy some knowledge files to the plugin. Try again.}}}}`,
          description: `Description in the GPT-to-plugin migration failure dialog when required knowledge files could not be copied to the plugin. Shown to a GPT creator or workspace administrator with a Try again button. count is the number of failed knowledge files; named selects all when every filename is known. first and second are filenames, remaining counts files after the first. Never translate filenames.`,
        },
        readOnly: {
          id: `chatgptConversations.gpts.migration.failure.readOnly.detail`,
          defaultMessage: `This GPT can’t be migrated with its current settings. GPT editing and publishing are no longer available.`,
          description: `Description in the GPT migration failure dialog when validation requires changing a saved GPT but retirement has disabled editing and publishing. Do not suggest unavailable edits.`,
        },
      })));
  }))();
}
function gt(e) {
  let t = (0, wt.c)(22),
    { fileCheck: n, files: r, canOmitOversizedFiles: i, canEdit: a } = e,
    s,
    c,
    l,
    u,
    d,
    f;
  if (
    t[0] !== a ||
    t[1] !== i ||
    t[2] !== n.oversized ||
    t[3] !== n.profilePicture ||
    t[4] !== n.unavailable ||
    t[5] !== n.unchecked ||
    t[6] !== r
  ) {
    let e = new Map(r?.map(Ct)),
      p = `unavailable`;
    (i ? (p = `omit`) : a && (p = `edit`),
      (s = `flex flex-col gap-3 wrap-anywhere`),
      (c = `alert`),
      (l = n.oversized?.length
        ? (0, Y.jsx)(`p`, {
            children: (0, Y.jsx)(b, {
              id: `chatgptConversations.gpts.migration.readiness.oversizedFilesNamedHelp`,
              defaultMessage: `<strong>{filenames}</strong> {count, plural, one {exceeds} other {exceed}} the 100 MB limit and can’t migrate. {recovery, select, omit {Choose Migrate anyway to create the plugin {count, plural, one {without it} other {without them}}.} edit {Replace {count, plural, one {it with a smaller file} other {them with smaller files}} and publish the GPT again.} other {GPT editing and publishing are no longer available.}}`,
              description: `Blocking warning before GPT migration for knowledge files exceeding the size limit, displayed as 100 MB. filenames is a localized list of file names or identifiers; count is the number of files. recovery is omit when the explicit Migrate anyway action is available, edit when the GPT can be edited, or unavailable otherwise. Two complete sentences.`,
              values: {
                filenames: (0, Y.jsx)(o, {
                  value: n.oversized.map(
                    (t) => t.name || e.get(t.fileId) || t.fileId,
                  ),
                  type: `conjunction`,
                }),
                count: n.oversized.length,
                recovery: p,
                strong: St,
              },
            }),
          })
        : null),
      t[13] === n.profilePicture
        ? (u = t[14])
        : ((u =
            n.profilePicture == null
              ? null
              : (0, Y.jsxs)(`p`, {
                  children: [
                    n.profilePicture.status === `tooLarge`
                      ? (0, Y.jsx)(b, {
                          id: `chatgptConversations.gpts.migration.readiness.profilePictureTooLargeNamedHelp`,
                          defaultMessage: `<strong>{filename}</strong> exceeds the 5 MB limit and won’t migrate. You can add a new profile picture to the plugin after migration.`,
                          description: `Advisory warning before GPT migration when a profile picture exceeds the migration size limit, displayed as 5 MB. filename is its name or identifier. Migration can continue and the user can add a replacement picture to the plugin. Two complete sentences.`,
                          values: {
                            filename:
                              n.profilePicture.name || n.profilePicture.fileId,
                            strong: xt,
                          },
                        })
                      : null,
                    n.profilePicture.status === `unavailable`
                      ? (0, Y.jsx)(b, {
                          id: `chatgptConversations.gpts.migration.readiness.profilePictureUnavailableNamedHelp`,
                          defaultMessage: `<strong>{filename}</strong> couldn’t be accessed. You can still try migrating.`,
                          description: `Advisory warning before GPT migration when profile picture metadata is inaccessible. filename is its name or identifier. The lookup cannot distinguish deletion from lack of access; migration remains allowed. Two complete sentences.`,
                          values: {
                            filename:
                              n.profilePicture.name || n.profilePicture.fileId,
                            strong: bt,
                          },
                        })
                      : null,
                    n.profilePicture.status === `unchecked`
                      ? (0, Y.jsx)(b, {
                          id: `chatgptConversations.gpts.migration.readiness.profilePictureUncheckedNamedHelp`,
                          defaultMessage: `<strong>{filename}</strong> couldn’t be checked. You can still try migrating.`,
                          description: `Advisory warning before GPT migration when profile picture metadata lookup failed, timed out, or did not provide a valid size. filename is its name or identifier. Ordinary migration remains allowed. Two complete sentences.`,
                          values: {
                            filename:
                              n.profilePicture.name || n.profilePicture.fileId,
                            strong: yt,
                          },
                        })
                      : null,
                  ],
                })),
          (t[13] = n.profilePicture),
          (t[14] = u)),
      (d = n.unavailable.length
        ? (0, Y.jsx)(`p`, {
            children: (0, Y.jsx)(b, {
              id: `chatgptConversations.gpts.migration.readiness.unavailableFilesNamedHelp`,
              defaultMessage: `<strong>{filenames}</strong> couldn’t be accessed. {count, plural, one {It may have been deleted or you may no longer have access. You can still try migrating with it.} other {They may have been deleted or you may no longer have access. You can still try migrating with them.}}`,
              description: `Advisory warning before GPT migration for inaccessible knowledge files. filenames is a localized list of file names or identifiers, and count is the number of files. The lookup cannot distinguish deletion from lack of access, so migration remains allowed without omitting files. Three complete sentences.`,
              values: {
                filenames: (0, Y.jsx)(o, {
                  value: n.unavailable.map((t) => e.get(t) || t),
                  type: `conjunction`,
                }),
                count: n.unavailable.length,
                strong: vt,
              },
            }),
          })
        : null),
      (f = n.unchecked.length
        ? (0, Y.jsx)(`p`, {
            children: (0, Y.jsx)(b, {
              id: `chatgptConversations.gpts.migration.readiness.uncheckedFilesNamedHelp`,
              defaultMessage: `<strong>{filenames}</strong> couldn’t be checked. You can still try migrating {count, plural, one {with this file} other {with these files}}.`,
              description: `Advisory warning before GPT migration when knowledge-file metadata is incomplete or an availability request failed or timed out. filenames is a localized list of names or identifiers, and count is the number of files. This does not mean the files are missing; ordinary migration remains allowed. Two complete sentences.`,
              values: {
                filenames: (0, Y.jsx)(o, {
                  value: n.unchecked.map((t) => e.get(t) || t),
                  type: `conjunction`,
                }),
                count: n.unchecked.length,
                strong: _t,
              },
            }),
          })
        : null),
      (t[0] = a),
      (t[1] = i),
      (t[2] = n.oversized),
      (t[3] = n.profilePicture),
      (t[4] = n.unavailable),
      (t[5] = n.unchecked),
      (t[6] = r),
      (t[7] = s),
      (t[8] = c),
      (t[9] = l),
      (t[10] = u),
      (t[11] = d),
      (t[12] = f));
  } else
    ((s = t[7]), (c = t[8]), (l = t[9]), (u = t[10]), (d = t[11]), (f = t[12]));
  let p;
  return (
    t[15] !== s ||
    t[16] !== c ||
    t[17] !== l ||
    t[18] !== u ||
    t[19] !== d ||
    t[20] !== f
      ? ((p = (0, Y.jsxs)(`div`, {
          className: s,
          role: c,
          children: [l, u, d, f],
        })),
        (t[15] = s),
        (t[16] = c),
        (t[17] = l),
        (t[18] = u),
        (t[19] = d),
        (t[20] = f),
        (t[21] = p))
      : (p = t[21]),
    p
  );
}
function _t(e) {
  return (0, Y.jsx)(`strong`, {
    className: `font-medium select-text`,
    children: e,
  });
}
function vt(e) {
  return (0, Y.jsx)(`strong`, {
    className: `font-medium select-text`,
    children: e,
  });
}
function yt(e) {
  return (0, Y.jsx)(`strong`, {
    className: `font-medium select-text`,
    children: e,
  });
}
function bt(e) {
  return (0, Y.jsx)(`strong`, {
    className: `font-medium select-text`,
    children: e,
  });
}
function xt(e) {
  return (0, Y.jsx)(`strong`, {
    className: `font-medium select-text`,
    children: e,
  });
}
function St(e) {
  return (0, Y.jsx)(`strong`, {
    className: `font-medium select-text`,
    children: e,
  });
}
function Ct(e) {
  let t = e.file_id || e.id;
  return [t, (e.file_response_type === `full_file_response` && e.name) || t];
}
var wt, Y;
function Tt() {
  return (Tt = e(() => {
    ((wt = H()), x(), (Y = I()));
  }))();
}
async function Et(e, t, n) {
  let r = { unavailable: [], unchecked: [] },
    i = AbortSignal.timeout(1e4),
    o = AbortSignal.any([n, i]),
    s = new Map(e.files.map((e) => [e.file_id || e.id, e])),
    c = new Map(
      e.files.flatMap((e) =>
        e.file_response_type === `full_file_response` &&
        e.size != null &&
        e.size > 104857600
          ? [[e.file_id || e.id, e.name]]
          : [],
      ),
    ),
    l = e.gizmo.display.profile_pic_id,
    u = (0, Ot.default)([...s.keys(), ...(l ? [l] : [])]);
  for (let d of (0, Dt.default)(u, 4))
    await Promise.all(
      d.map(async (u) => {
        n.throwIfAborted();
        let d = s.get(u),
          f = d?.file_response_type === `full_file_response` && !!d.file_id,
          p = u === l;
        if ((d != null && !f && r.unchecked.push(u), (!f && !p) || i.aborted)) {
          (f && r.unchecked.push(u),
            p && (r.profilePicture = { fileId: u, status: `unchecked` }));
          return;
        }
        try {
          let n = await a.safeGet(`/files/{file_id}`, {
            parameters: {
              path: { file_id: u },
              query: { gizmo_id: e.gizmo.id },
            },
            additionalHeaders: { "ChatGPT-Account-ID": t },
            expectedErrorStatuses: [
              401, 403, 404, 408, 429, 500, 502, 503, 504,
            ],
            signal: o,
          });
          (f &&
            n.size != null &&
            n.size > 104857600 &&
            !c.has(u) &&
            c.set(u, n.name || d.name),
            p &&
              (n.size == null || !Number.isFinite(n.size) || n.size < 0
                ? (r.profilePicture = {
                    fileId: u,
                    name: n.name || void 0,
                    status: `unchecked`,
                  })
                : n.size > 5242880 &&
                  (r.profilePicture = {
                    fileId: u,
                    name: n.name || void 0,
                    status: `tooLarge`,
                  })));
        } catch (e) {
          n.throwIfAborted();
          let t =
            e instanceof z && e.status === 404 ? `unavailable` : `unchecked`;
          (f && r[t].push(u),
            p && (r.profilePicture = { fileId: u, status: t }));
        }
      }),
    );
  return (
    c.size > 0 &&
      ((r.oversized = Array.from(c, ([e, t]) => ({
        fileId: e,
        name: t || void 0,
      }))),
      (r.unavailable = r.unavailable.filter((e) => !c.has(e))),
      (r.unchecked = r.unchecked.filter((e) => !c.has(e)))),
    r
  );
}
var Dt, Ot;
function kt() {
  return (kt = e(() => {
    ((Dt = t(ce(), 1)), (Ot = t(Oe(), 1)), _e(), f());
  }))();
}
function At(e) {
  let t = (0, Pt.c)(18),
    { unavailable: n, canEdit: r, canOmit: i, editingDisabled: a } = e;
  if (r && !a && !i) {
    let e;
    t[0] === n ? (e = t[1]) : ((e = n.map(Mt)), (t[0] = n), (t[1] = e));
    let r;
    return (
      t[2] === e
        ? (r = t[3])
        : ((r = (0, X.jsx)(`ul`, {
            className: `flex flex-col gap-3 wrap-anywhere`,
            children: e,
          })),
          (t[2] = e),
          (t[3] = r)),
      r
    );
  }
  let o;
  if (i) {
    let e;
    (t[4] !== r || t[5] !== a
      ? ((e =
          r && !a
            ? (0, X.jsx)(b, {
                id: `chatgptConversations.gpts.migration.unavailableAppsOmitOrEdit`,
                defaultMessage: `These apps aren’t available to you. Edit the GPT to remove or replace them, or migrate without them.`,
                description: `Recovery guidance above a list of unavailable saved app IDs. The user can edit the source GPT or explicitly choose Migrate anyway to omit these apps. Missing metadata means the apps are unavailable to this user, not necessarily deleted.`,
              })
            : (0, X.jsx)(b, {
                id: `chatgptConversations.gpts.migration.unavailableAppsOmit`,
                defaultMessage: `These apps aren’t available to you. You can migrate without them.`,
                description: `Recovery guidance above a list of unavailable saved app IDs when GPT editing is unavailable. The user can explicitly choose Migrate anyway to omit these apps. Missing metadata means the apps are unavailable to this user, not necessarily deleted.`,
              })),
        (t[4] = r),
        (t[5] = a),
        (t[6] = e))
      : (e = t[6]),
      (o = e));
  } else if (a) {
    let e;
    (t[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(b, {
          id: `chatgptConversations.gpts.migration.unavailableAppsReadOnly`,
          defaultMessage: `This GPT can’t be migrated because required apps are unavailable. GPT editing and publishing are no longer available.`,
          description: `Blocking explanation inside the Apps readiness row of the migration modal after GPT retirement disables updates. The user cannot fix missing required apps by editing. Two sentences, no placeholders.`,
        })),
        (t[7] = e))
      : (e = t[7]),
      (o = e));
  } else {
    let e;
    (t[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(b, {
          id: `chatgptConversations.gpts.migration.unavailableAppsOwnerHelp`,
          defaultMessage: `Ask the GPT owner to remove or replace the unavailable apps and publish an update before migrating`,
          description: `Recovery guidance inside the Apps row of the GPT migration modal when the viewer lacks editing permission. Missing required apps block migration. Directs the viewer to the source GPT owner; may wrap.`,
        })),
        (t[8] = e))
      : (e = t[8]),
      (o = e));
  }
  let s;
  t[9] === o
    ? (s = t[10])
    : ((s = (0, X.jsx)(`p`, { className: `select-none`, children: o })),
      (t[9] = o),
      (t[10] = s));
  let c;
  t[11] === n ? (c = t[12]) : ((c = n.map(jt)), (t[11] = n), (t[12] = c));
  let l;
  t[13] === c
    ? (l = t[14])
    : ((l = (0, X.jsx)(`ul`, {
        className: `flex flex-col gap-1 wrap-anywhere select-text`,
        children: c,
      })),
      (t[13] = c),
      (t[14] = l));
  let u;
  return (
    t[15] !== s || t[16] !== l
      ? ((u = (0, X.jsxs)(`div`, {
          className: `flex flex-col gap-3`,
          children: [s, l],
        })),
        (t[15] = s),
        (t[16] = l),
        (t[17] = u))
      : (u = t[17]),
    u
  );
}
function jt(e) {
  return (0, X.jsx)(`li`, { children: e }, e);
}
function Mt(e) {
  return (0, X.jsx)(
    `li`,
    {
      children: (0, X.jsx)(b, {
        id: `chatgptConversations.gpts.migration.unavailableApp.edit_help`,
        defaultMessage: `<strong>{appName}</strong> is no longer available. Edit the GPT to remove or replace it with an available app.`,
        description: `Blocking warning inside the Apps and actions row of the GPT migration modal, for a viewer who can edit the source GPT. appName is the unavailable app's identifier because its display name is unavailable; it may be long. The strong tag emphasizes that identifier. Explains how to fix the missing app before migration; two sentences that may wrap.`,
        values: { appName: e, strong: Nt },
      }),
    },
    e,
  );
}
function Nt(e) {
  return (0, X.jsx)(
    `strong`,
    { className: `font-medium select-text`, children: e },
    `strong`,
  );
}
var Pt, X;
function Ft() {
  return (Ft = e(() => {
    ((Pt = H()), x(), (X = I()));
  }))();
}
function It(e) {
  if (e != null)
    return e.share_recipient === `link` || e.share_recipient === `marketplace`
      ? `public`
      : e.share_recipient === `workspace`
        ? `published`
        : (e.sharing?.subjects.length ?? 0) > 0 ||
            (e.share_recipient != null && e.share_recipient !== `private`)
          ? `shared`
          : e.share_recipient === `private`
            ? `private`
            : void 0;
}
function Lt({
  sourceAudience: e,
  canMigrate: t,
  isWorkspaceAccount: n,
  canSharePlugin: r,
  canPublishPlugin: i,
  isCheckingSharing: a,
  sharingCheckFailed: o,
  sharingChecked: s,
}) {
  return t
    ? a
      ? `restricted`
      : o
        ? `error`
        : n
          ? s
            ? e === `public`
              ? r
                ? i
                  ? `publicBoth`
                  : `publicShare`
                : i
                  ? `publicPublish`
                  : `publicDisabled`
              : e === `shared` && !r
                ? `sharedUnavailable`
                : e === `published` && !i
                  ? r
                    ? `publishUnavailable`
                    : `publishPrivate`
                  : r
                    ? `enabled`
                    : i
                      ? `publish`
                      : e === `private`
                        ? `private`
                        : `disabled`
            : `restricted`
          : e === `public`
            ? `publicPrivate`
            : `personal`
    : `unavailable`;
}
function Rt(e) {
  let t = (0, Vt.c)(113),
    {
      sourceAudience: n,
      files: r,
      appCheck: i,
      canMigrate: a,
      canPublishPlugin: o,
      canSharePlugin: s,
      failure: c,
      fileCheck: l,
      hasCustomActions: u,
      isCheckingSharing: d,
      isWorkspaceAccount: f,
      sharingCheckFailed: p,
      sharingChecked: m,
      canEdit: h,
      canOmitUnavailableApps: ee,
      canOmitOversizedFiles: g,
      editingDisabled: _,
    } = e,
    v = i?.status === `loading`,
    y = a && i?.status === `ready`,
    x,
    S,
    te,
    C,
    w,
    ne,
    T,
    re,
    ie,
    E;
  if (
    t[0] !== i ||
    t[1] !== h ||
    t[2] !== a ||
    t[3] !== g ||
    t[4] !== ee ||
    t[5] !== o ||
    t[6] !== s ||
    t[7] !== _ ||
    t[8] !== c ||
    t[9] !== l ||
    t[10] !== r ||
    t[11] !== u ||
    t[12] !== d ||
    t[13] !== f ||
    t[14] !== y ||
    t[15] !== p ||
    t[16] !== m ||
    t[17] !== n
  ) {
    ((re = c != null && c.kind !== `request` ? c.issues.filter(zt) : []),
      (w = Q.noIssues),
      !y || c?.kind === `request`
        ? (w = Q.checkFailed)
        : c != null ||
            l?.oversized?.length ||
            l?.unavailable.length ||
            l?.profilePicture != null
          ? (w = Q.needsReview)
          : l?.unchecked.length && (w = Q.fileCheckFailed),
      (T =
        (l?.oversized?.length ?? 0) > 0 ||
        (l?.unavailable.length ?? 0) > 0 ||
        (l?.unchecked.length ?? 0) > 0 ||
        l?.profilePicture != null));
    let e;
    if (
      (t[28] === w
        ? (e = t[29])
        : ((e = (0, Z.jsx)(b, { ...w })), (t[28] = w), (t[29] = e)),
      (ne = e),
      re.length > 0 || l?.oversized?.length)
    )
      ne = (0, Z.jsx)(b, {
        id: `chatgptConversations.gpts.migration.readiness.oversizedCount`,
        defaultMessage: `{count, plural, one {# file is too large} other {# files are too large}}`,
        description: `Number of oversized knowledge files blocking GPT migration`,
        values: { count: re.length || l?.oversized?.length },
      });
    else if (l?.unavailable.length) {
      let e;
      (t[30] === l.unavailable.length
        ? (e = t[31])
        : ((e = (0, Z.jsx)(b, {
            id: `chatgptConversations.gpts.migration.readiness.unavailableFileCount`,
            defaultMessage: `{count, plural, one {# file unavailable} other {# files unavailable}}`,
            description: `Advisory count of knowledge files that could not be accessed before GPT migration; not found may also mean the caller no longer has access`,
            values: { count: l.unavailable.length },
          })),
          (t[30] = l.unavailable.length),
          (t[31] = e)),
        (ne = e));
    } else if (l?.profilePicture?.status === `tooLarge`) {
      let e;
      (t[32] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(b, {
            id: `chatgptConversations.gpts.migration.readiness.profilePictureTooLarge`,
            defaultMessage: `Profile picture too large`,
            description: `Advisory status before GPT migration when the profile picture exceeds the 5 MiB migration limit`,
          })),
          (t[32] = e))
        : (e = t[32]),
        (ne = e));
    } else if (l?.profilePicture?.status === `unavailable`) {
      let e;
      (t[33] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(b, {
            id: `chatgptConversations.gpts.migration.readiness.profilePictureUnavailable`,
            defaultMessage: `Profile picture unavailable`,
            description: `Advisory status before GPT migration when profile picture metadata could not be accessed; the file may be missing or access may be restricted`,
          })),
          (t[33] = e))
        : (e = t[33]),
        (ne = e));
    } else if (l?.profilePicture?.status === `unchecked`) {
      let e;
      (t[34] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(b, {
            id: `chatgptConversations.gpts.migration.readiness.profilePictureUnchecked`,
            defaultMessage: `Couldn’t check profile picture`,
            description: `Advisory status before GPT migration when the profile picture could not be checked`,
          })),
          (t[34] = e))
        : (e = t[34]),
        (ne = e));
    }
    ((S = Q.noIssues),
      !y || i?.apps == null
        ? (S = Q.checkFailed)
        : i.apps.unavailable.length > 0
          ? (S = Q.appsUnavailable)
          : i.apps.disabledByAdmin.length > 0
            ? (S = Q.appsDisabled)
            : u && (S = Q.unsupportedActions));
    let v = i?.status === `ready` ? i.apps?.unavailable : void 0,
      D = i?.status === `ready` ? i.apps?.disabledByAdmin : void 0,
      O = (v?.length ?? 0) + (D?.length ?? 0),
      ae;
    if (
      (t[35] === S
        ? (ae = t[36])
        : ((ae = (0, Z.jsx)(b, { ...S })), (t[35] = S), (t[36] = ae)),
      (te = ae),
      v?.length && D?.length)
    ) {
      let e;
      (t[37] === O
        ? (e = t[38])
        : ((e = (0, Z.jsx)(b, {
            id: `chatgptConversations.gpts.migration.readiness.appIssueCount`,
            defaultMessage: `{count, plural, one {# app needs attention} other {# apps need attention}}`,
            description: `Short Apps and actions checklist status in the GPT migration modal when both unavailable and admin-disabled apps are present. Count is the total number of affected apps; unavailable apps prevent migration.`,
            values: { count: O },
          })),
          (t[37] = O),
          (t[38] = e)),
        (te = e));
    } else if (v != null && v.length > 0) {
      let e;
      (t[39] === v.length
        ? (e = t[40])
        : ((e = (0, Z.jsx)(b, {
            id: `chatgptConversations.gpts.migration.readiness.unavailableAppCount`,
            defaultMessage: `{count, plural, one {# app is unavailable} other {# apps are unavailable}}`,
            description: `Short warning status in the Apps row of the migration modal. The positive integer count is the number of missing required apps, which block migration until the published GPT is fixed.`,
            values: { count: v.length },
          })),
          (t[39] = v.length),
          (t[40] = e)),
        (te = e));
    } else if (D != null && D.length > 0) {
      let e;
      (t[41] === D.length
        ? (e = t[42])
        : ((e = (0, Z.jsx)(b, {
            id: `chatgptConversations.gpts.migration.readiness.disabledAppCount`,
            defaultMessage: `{count, plural, one {# app is disabled} other {# apps are disabled}}`,
            description: `Short Apps and actions checklist status before GPT migration. Count is the positive number of apps disabled by the workspace admin. Migration remains allowed, but the plugin stays disabled until these apps are enabled.`,
            values: { count: D.length },
          })),
          (t[41] = D.length),
          (t[42] = e)),
        (te = e));
    }
    let k;
    (t[43] !== a ||
    t[44] !== o ||
    t[45] !== s ||
    t[46] !== d ||
    t[47] !== f ||
    t[48] !== p ||
    t[49] !== m ||
    t[50] !== n
      ? ((k = Lt({
          sourceAudience: n,
          canMigrate: a,
          isWorkspaceAccount: f,
          canSharePlugin: s,
          canPublishPlugin: o,
          isCheckingSharing: d,
          sharingCheckFailed: p,
          sharingChecked: m,
        })),
        (t[43] = a),
        (t[44] = o),
        (t[45] = s),
        (t[46] = d),
        (t[47] = f),
        (t[48] = p),
        (t[49] = m),
        (t[50] = n),
        (t[51] = k))
      : (k = t[51]),
      (ie = k));
    let oe;
    if (
      (t[52] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((oe = [
            `disabled`,
            `sharedUnavailable`,
            `publishUnavailable`,
            `publishPrivate`,
            `publicBoth`,
            `publicShare`,
            `publicPublish`,
            `publicDisabled`,
            `publicPrivate`,
          ]),
          (t[52] = oe))
        : (oe = t[52]),
      (E = oe.includes(ie)),
      i?.status === `ready` && i.apps == null)
    ) {
      let e;
      (t[53] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(b, {
            id: `chatgptConversations.gpts.migration.readiness.appLookupFailed`,
            defaultMessage: `We couldn’t confirm whether this GPT’s required apps are available and enabled. Check again before migrating.`,
            description: `Blocking explanation for a failed app-availability lookup; the user must retry before migration`,
          })),
          (t[53] = e))
        : (e = t[53]),
        (x = e));
    } else if (O > 0 || u) {
      let e = O > 0 ? `alert` : void 0,
        n;
      t[54] !== h || t[55] !== ee || t[56] !== _ || t[57] !== v
        ? ((n =
            v != null && v.length > 0
              ? (0, Z.jsx)(At, {
                  unavailable: v,
                  canEdit: h,
                  canOmit: ee,
                  editingDisabled: _,
                })
              : null),
          (t[54] = h),
          (t[55] = ee),
          (t[56] = _),
          (t[57] = v),
          (t[58] = n))
        : (n = t[58]);
      let r;
      t[59] !== D || t[60] !== v
        ? ((r = D?.map((e) =>
            (0, Z.jsx)(
              `p`,
              {
                children:
                  v != null && v.length > 0
                    ? (0, Z.jsx)(b, {
                        id: `chatgptConversations.gpts.migration.readiness.disabledAppCombinedHelp`,
                        defaultMessage: `{appName} is disabled. After migration, the plugin will stay disabled until your admin enables {appName}.`,
                        description: `Warning inside the Apps and actions checklist row when an admin-disabled app and other unavailable apps are both present before GPT migration. appName is the disabled app's display name or ID, which may be long. Unavailable apps must first be fixed; this warning explains the separate admin restriction after migration. Two sentences that may wrap.`,
                        values: { appName: e.name || e.id },
                      })
                    : (0, Z.jsx)(b, {
                        id: `chatgptConversations.gpts.migration.readiness.disabledAppHelp`,
                        defaultMessage: `{appName} is disabled by your admin. You can migrate, but the plugin will stay disabled until this app is enabled.`,
                        description: `Warning inside the Apps and actions checklist row before GPT migration. appName is the required app's display name, or its ID when unnamed, and may be long. Migration is allowed but the resulting plugin is disabled until the admin enables this app. Two sentences that may wrap.`,
                        values: { appName: e.name || e.id },
                      }),
              },
              e.id,
            ),
          )),
          (t[59] = D),
          (t[60] = v),
          (t[61] = r))
        : (r = t[61]);
      let i;
      t[62] === u
        ? (i = t[63])
        : ((i = u
            ? (0, Z.jsx)(`p`, {
                children: (0, Z.jsx)(b, {
                  id: `chatgptConversations.gpts.migration.readiness.unsupportedActionsHelp`,
                  defaultMessage: `Features that use custom actions won’t work in the plugin. You can migrate without them.`,
                  description: `Warning inside the Apps and actions checklist row before GPT migration when the GPT has custom API actions. Explains to the creator or migrating admin that these actions are omitted; migration remains allowed. Two sentences that may wrap.`,
                }),
              })
            : null),
          (t[62] = u),
          (t[63] = i));
      let a;
      (t[64] !== e || t[65] !== n || t[66] !== r || t[67] !== i
        ? ((a = (0, Z.jsxs)(`div`, {
            className: `flex flex-col gap-3 wrap-anywhere`,
            role: e,
            children: [n, r, i],
          })),
          (t[64] = e),
          (t[65] = n),
          (t[66] = r),
          (t[67] = i),
          (t[68] = a))
        : (a = t[68]),
        (x = a));
    } else x = void 0;
    if (re.length > 0) {
      let e;
      t[69] !== _ || t[70] !== r
        ? ((e = (e, t) => {
            let n = r?.find((t) => t.file_id === e.resource.id),
              i =
                e.resource.name ||
                (n?.file_response_type === `full_file_response`
                  ? n.name
                  : void 0);
            return (0, Z.jsx)(
              `p`,
              {
                children:
                  !_ && i
                    ? (0, Z.jsx)(b, {
                        id: `chatgptConversations.gpts.migration.readiness.replaceFile`,
                        defaultMessage: `{filename} needs to be replaced with a smaller file`,
                        description: `Blocking knowledge-file warning. Edit GPT opens the web editor to replace this file and publish the update.`,
                        values: { filename: i },
                      })
                    : e.message,
              },
              t,
            );
          }),
          (t[69] = _),
          (t[70] = r),
          (t[71] = e))
        : (e = t[71]);
      let n;
      (t[72] === _
        ? (n = t[73])
        : ((n = _
            ? (0, Z.jsx)(`p`, {
                children: (0, Z.jsx)(b, {
                  id: `chatgptConversations.gpts.migration.readiness.editingUnavailable`,
                  defaultMessage: `This GPT can’t be migrated because of the issues above. GPT editing and publishing are no longer available.`,
                  description: `Explains why migration is blocked by oversized files when retirement has disabled GPT editing`,
                }),
              })
            : null),
          (t[72] = _),
          (t[73] = n)),
        (C = (0, Z.jsxs)(`div`, {
          className: `flex flex-col gap-3 wrap-anywhere`,
          role: `alert`,
          children: [re.map(e), n],
        })));
    } else if (T && l != null) {
      let e;
      (t[74] !== h || t[75] !== g || t[76] !== l || t[77] !== r
        ? ((e = (0, Z.jsx)(gt, {
            fileCheck: l,
            files: r,
            canOmitOversizedFiles: g,
            canEdit: h,
          })),
          (t[74] = h),
          (t[75] = g),
          (t[76] = l),
          (t[77] = r),
          (t[78] = e))
        : (e = t[78]),
        (C = e));
    }
    ((t[0] = i),
      (t[1] = h),
      (t[2] = a),
      (t[3] = g),
      (t[4] = ee),
      (t[5] = o),
      (t[6] = s),
      (t[7] = _),
      (t[8] = c),
      (t[9] = l),
      (t[10] = r),
      (t[11] = u),
      (t[12] = d),
      (t[13] = f),
      (t[14] = y),
      (t[15] = p),
      (t[16] = m),
      (t[17] = n),
      (t[18] = x),
      (t[19] = S),
      (t[20] = te),
      (t[21] = C),
      (t[22] = w),
      (t[23] = ne),
      (t[24] = T),
      (t[25] = re),
      (t[26] = ie),
      (t[27] = E));
  } else
    ((x = t[18]),
      (S = t[19]),
      (te = t[20]),
      (C = t[21]),
      (w = t[22]),
      (ne = t[23]),
      (T = t[24]),
      (re = t[25]),
      (ie = t[26]),
      (E = t[27]));
  let D;
  t[79] !== v || t[80] !== d
    ? ((D =
        v || d
          ? (0, Z.jsx)(`span`, {
              className: `sr-only`,
              role: `status`,
              children: (0, Z.jsx)(b, {
                id: `chatgptConversations.gpts.migration.checkingReadiness`,
                defaultMessage: `Checking migration readiness…`,
                description: `Accessible progress status while checking a GPT’s saved configuration, knowledge files, required apps, and plugin sharing permissions before migration`,
              }),
            })
          : null),
      (t[79] = v),
      (t[80] = d),
      (t[81] = D))
    : (D = t[81]);
  let O = w === Q.noIssues,
    ae = c?.kind === `validation` || re.length > 0 || T,
    k;
  t[82] !== C || t[83] !== ne || t[84] !== v || t[85] !== O || t[86] !== ae
    ? ((k = (0, Z.jsx)(Bt, {
        label: Q.instructionsAndFiles,
        loading: v,
        positive: O,
        status: ne,
        warning: ae,
        details: C,
      })),
      (t[82] = C),
      (t[83] = ne),
      (t[84] = v),
      (t[85] = O),
      (t[86] = ae),
      (t[87] = k))
    : (k = t[87]);
  let oe = S === Q.noIssues,
    A =
      (i?.status === `ready` && i.apps == null) ||
      S === Q.appsUnavailable ||
      S === Q.appsDisabled ||
      u,
    j;
  t[88] !== x || t[89] !== te || t[90] !== v || t[91] !== oe || t[92] !== A
    ? ((j = (0, Z.jsx)(Bt, {
        label: Q.apps,
        loading: v,
        positive: oe,
        status: te,
        warning: A,
        details: x,
      })),
      (t[88] = x),
      (t[89] = te),
      (t[90] = v),
      (t[91] = oe),
      (t[92] = A),
      (t[93] = j))
    : (j = t[93]);
  let se = v || d,
    ce;
  t[94] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ce = [`personal`, `private`, `enabled`, `publish`]), (t[94] = ce))
    : (ce = t[94]);
  let le = ce.includes(ie),
    ue = E || ie === `error`,
    M;
  t[95] === ie
    ? (M = t[96])
    : ((M = (0, Z.jsx)(b, {
        id: `chatgptConversations.gpts.migration.readiness.sharing.audience_status`,
        defaultMessage: `{status, select, unavailable {Migration unavailable} error {Couldn’t check sharing} personal {Private plugin} private {No issues found} enabled {Sharing enabled} publish {Publishing enabled} disabled {Sharing disabled} sharedUnavailable {Sharing unavailable} publishUnavailable {Publishing unavailable} publishPrivate {Publishing unavailable} publicBoth {Public sharing unavailable} publicShare {Public sharing unavailable} publicPublish {Public sharing unavailable} publicPrivate {Public sharing unavailable} publicDisabled {Sharing disabled} other {Workspace permissions apply}}`,
        description: `Short status beside Access and sharing in the GPT migration preview, read by the creator or migrating admin. The status selector is unavailable for blocked migration, error for a failed permission check, personal for personal-account private plugins, private when a private GPT stays private under workspace restrictions, enabled or publish for allowed plugin sharing or directory publishing, disabled for confirmed restrictions with unknown source audience, sharedUnavailable, publishUnavailable, or publishPrivate when the GPT’s existing workspace audience cannot transfer, publicBoth/publicShare/publicPublish/publicPrivate when public access cannot transfer, publicDisabled when a public GPT must become private under workspace restrictions, and other while permissions are unconfirmed. Keep each label short; allowed sharing is never applied automatically.`,
        values: { status: ie },
      })),
      (t[95] = ie),
      (t[96] = M));
  let N;
  t[97] !== ie || t[98] !== E
    ? ((N = E
        ? (0, Z.jsx)(b, {
            id: `chatgptConversations.gpts.migration.readiness.sharing.audience_help`,
            defaultMessage: `{status, select, sharedUnavailable {This GPT is shared in your workspace, but plugin sharing is disabled. The plugin will start private and can’t be shared with the same people.} publishUnavailable {This GPT is published to your workspace, but publishing plugins to the workspace directory is disabled. You can share the plugin with people or groups instead.} publishPrivate {This GPT is published to your workspace, but plugin sharing and publishing are disabled. The plugin will stay private.} publicBoth {Plugins can’t be shared publicly. Share within your workspace, publish to its plugin directory, or keep it private.} publicShare {Plugins can’t be shared publicly. Share with people or groups in your workspace, or keep it private.} publicPublish {Plugins can’t be shared publicly. Publish to your workspace’s plugin directory or keep it private.} publicDisabled {Your workspace doesn’t allow plugin sharing. The plugin will stay private.} publicPrivate {Plugins can’t be shared publicly. The plugin will stay private.} other {This plugin will remain private. Ask an admin to enable sharing.}}`,
            description: `Nonblocking explanation inside Access and sharing in the GPT migration preview, read by the GPT creator or migrating admin. The status selector combines the published GPT audience and confirmed plugin permissions: sharedUnavailable means its workspace recipients cannot retain access; publishUnavailable means directory publishing is disabled but direct sharing is allowed; publishPrivate means neither is allowed for a workspace-published GPT; publicBoth, publicShare, and publicPublish list the allowed workspace alternatives to public sharing; publicDisabled means the workspace allows neither; publicPrivate is a personal-account public GPT; other is a confirmed restriction with unknown source audience. Each branch is complete prose that may wrap. Migration creates a private plugin and does not share it automatically.`,
            values: { status: ie },
          })
        : void 0),
      (t[97] = ie),
      (t[98] = E),
      (t[99] = N))
    : (N = t[99]);
  let P;
  t[100] !== le ||
  t[101] !== ue ||
  t[102] !== M ||
  t[103] !== N ||
  t[104] !== se
    ? ((P = (0, Z.jsx)(Bt, {
        label: Q.accessAndSharing,
        loading: se,
        positive: le,
        warning: ue,
        status: M,
        details: N,
      })),
      (t[100] = le),
      (t[101] = ue),
      (t[102] = M),
      (t[103] = N),
      (t[104] = se),
      (t[105] = P))
    : (P = t[105]);
  let F;
  t[106] !== P || t[107] !== k || t[108] !== j
    ? ((F = (0, Z.jsxs)(`dl`, {
        className: `flex flex-col divide-y divide-border-subtle text-sm`,
        children: [k, j, P],
      })),
      (t[106] = P),
      (t[107] = k),
      (t[108] = j),
      (t[109] = F))
    : (F = t[109]);
  let de;
  return (
    t[110] !== D || t[111] !== F
      ? ((de = (0, Z.jsxs)(`div`, {
          className: `rounded-2xl bg-surface-secondary px-5 select-none`,
          children: [D, F],
        })),
        (t[110] = D),
        (t[111] = F),
        (t[112] = de))
      : (de = t[112]),
    de
  );
}
function zt(e) {
  return (
    e.code === `knowledge_file_too_large` &&
    e.resource.type === `knowledge_file`
  );
}
function Bt(e) {
  let t = (0, Vt.c)(19),
    {
      label: n,
      loading: r,
      positive: i,
      status: a,
      warning: o,
      details: s,
    } = e,
    c = o !== void 0 && o,
    l;
  t[0] === n
    ? (l = t[1])
    : ((l = (0, Z.jsx)(`dt`, {
        className: `min-w-0 basis-35 text-secondary`,
        children: (0, Z.jsx)(b, { ...n }),
      })),
      (t[0] = n),
      (t[1] = l));
  let u = c ? `text-warning` : `text-default`,
    d;
  t[2] === u
    ? (d = t[3])
    : ((d = m(
        `flex min-w-0 grow basis-32 items-center justify-end gap-2 text-end`,
        u,
      )),
      (t[2] = u),
      (t[3] = d));
  let f;
  t[4] !== r || t[5] !== i || t[6] !== a || t[7] !== c
    ? ((f = r
        ? (0, Z.jsxs)(`span`, {
            className: `flex items-center gap-2 motion-safe:animate-pulse`,
            "aria-hidden": !0,
            children: [
              (0, Z.jsx)(`span`, {
                className: `h-5 w-25 rounded-full bg-text/10`,
              }),
              (0, Z.jsx)(`span`, {
                className: `size-5 shrink-0 rounded-full bg-text/10`,
              }),
            ],
          })
        : (0, Z.jsxs)(Z.Fragment, {
            children: [
              (0, Z.jsx)(`span`, {
                className: `min-w-0 wrap-anywhere`,
                children: a,
              }),
              i && (0, Z.jsx)(me, { className: `text-success` }),
              !i && c && (0, Z.jsx)(ue, { className: `text-warning` }),
              !i && !c && (0, Z.jsx)(be, { className: `text-secondary` }),
            ],
          })),
      (t[4] = r),
      (t[5] = i),
      (t[6] = a),
      (t[7] = c),
      (t[8] = f))
    : (f = t[8]);
  let p;
  t[9] !== d || t[10] !== f
    ? ((p = (0, Z.jsx)(`dd`, { className: d, children: f })),
      (t[9] = d),
      (t[10] = f),
      (t[11] = p))
    : (p = t[11]);
  let h;
  t[12] !== s || t[13] !== r
    ? ((h =
        !r && s != null
          ? (0, Z.jsx)(`dd`, {
              className: `w-full border-s border-default ps-3 text-default`,
              children: s,
            })
          : null),
      (t[12] = s),
      (t[13] = r),
      (t[14] = h))
    : (h = t[14]);
  let ee;
  return (
    t[15] !== l || t[16] !== p || t[17] !== h
      ? ((ee = (0, Z.jsxs)(`div`, {
          className: `flex min-w-0 flex-wrap items-center justify-between gap-x-5 gap-y-3 py-5`,
          children: [l, p, h],
        })),
        (t[15] = l),
        (t[16] = p),
        (t[17] = h),
        (t[18] = ee))
      : (ee = t[18]),
    ee
  );
}
var Vt, Z, Q;
function Ht() {
  return (Ht = e(() => {
    ((Vt = H()),
      E(),
      x(),
      De(),
      Ft(),
      Tt(),
      (Z = I()),
      (Q = s({
        instructionsAndFiles: {
          id: `chatgptConversations.gpts.migration.readiness.instructionsAndFiles`,
          defaultMessage: `Instructions and files`,
          description: `Label for the GPT instructions and knowledge files row in the migration readiness checklist`,
        },
        apps: {
          id: `chatgptConversations.gpts.migration.readiness.appsAndActions`,
          defaultMessage: `Apps and actions`,
          description: `Short label for required connected apps and custom API actions in the GPT migration readiness checklist`,
        },
        accessAndSharing: {
          id: `chatgptConversations.gpts.migration.readiness.accessAndSharing`,
          defaultMessage: `Access and sharing`,
          description: `Label for plugin access and workspace sharing permissions in the GPT migration readiness checklist`,
        },
        noIssues: {
          id: `chatgptConversations.gpts.migration.readiness.noIssues`,
          defaultMessage: `No issues found`,
          description: `Short status in the GPT migration checklist when the relevant instructions, files, apps, or actions check has no known issues. Does not guarantee later server validation will pass.`,
        },
        needsReview: {
          id: `chatgptConversations.gpts.migration.readiness.needsReview`,
          defaultMessage: `Needs review`,
          description: `Readiness status when migration has reported validation or file-copy issues that the user should review below the checklist`,
        },
        fileCheckFailed: {
          id: `chatgptConversations.gpts.migration.readiness.fileCheckFailed`,
          defaultMessage: `Couldn’t check files`,
          description: `Advisory status when knowledge-file availability could not be checked before GPT migration; this does not mean the files were deleted`,
        },
        checkFailed: {
          id: `chatgptConversations.gpts.migration.readiness.checkFailed`,
          defaultMessage: `Couldn’t check`,
          description: `Readiness status when a check has not succeeded; it does not imply the GPT content, apps, or sharing permissions are ready`,
        },
        unsupportedActions: {
          id: `chatgptConversations.gpts.migration.readiness.unsupportedActions`,
          defaultMessage: `Unsupported actions`,
          description: `Short warning status inside Apps and actions in the GPT migration checklist. Custom API actions will not transfer to the plugin, but migration remains allowed.`,
        },
        appsUnavailable: {
          id: `chatgptConversations.gpts.migration.readiness.appsUnavailable`,
          defaultMessage: `Apps unavailable`,
          description: `Readiness status when one or more required GPT apps are unavailable and prevent migration`,
        },
        appsDisabled: {
          id: `chatgptConversations.gpts.migration.readiness.appsDisabled`,
          defaultMessage: `Apps disabled by admin`,
          description: `Readiness status when required GPT apps are disabled by the workspace administrator; migration remains available but the resulting plugin will be disabled`,
        },
      })));
  }))();
}
function Ut(e) {
  let t = (0, tn.c)(138),
    { resource: n, onClose: r, onMigratingChange: o, onMigrated: s } = e,
    l = ve(u),
    d = ne(),
    f = he(),
    p = Se(),
    { accountId: m, userId: h } = c(),
    g;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = { preview: !1 }), (t[0] = g))
    : (g = t[0]);
  let { data: _ } = Ne(void 0, g),
    v = O(`2160578039`),
    y = M(Te, `2513446768`),
    b;
  t[1] === y
    ? (b = t[2])
    : ((b = y?.get(`disable_gpt_updates`, !1)), (t[1] = y), (t[2] = b));
  let x = b === !0,
    S = M(Te, `2562735250`)?.get(`enabled`, !1) === !0,
    te = Ie(_, O(`1355972088`)),
    C = M(Te, `2826703856`)?.get(`enable_gpt_fe_controls`, !1) === !0,
    w = O(`782250190`),
    {
      data: T,
      isPending: re,
      isError: ie,
    } = M(L, m ?? ``, {
      enabled:
        m != null && _?.id === m && _.structure === `workspace` && (te || C),
    }),
    [E, ae] = (0, an.useState)(n.gizmo.migrated_plugin_id),
    k = M(Je, `${m}:${E}`),
    oe;
  t[3] === n.tools
    ? (oe = t[4])
    : ((oe = n.tools.some(Xt)), (t[3] = n.tools), (t[4] = oe));
  let [A, se] = (0, an.useState)(oe),
    [ce, le] = (0, an.useState)(!1),
    [ue, N] = (0, an.useState)(!1),
    [P, F] = (0, an.useState)(),
    [fe, I] = (0, an.useState)(),
    pe;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((pe = { hasCustomActions: !1, disabledAppIds: [] }), (t[5] = pe))
    : (pe = t[5]);
  let [me, _e] = (0, an.useState)(pe),
    R = (0, an.useRef)(!1),
    z = Re({
      account: _,
      rbacEnabled: C,
      permissions: T?.permissions,
      isPending: re,
      isError: ie,
    }),
    ye =
      S &&
      He({
        resource: n,
        account: _,
        accountId: m,
        userId: h,
        enabled: v,
        allowMigrated: ue,
      }) &&
      Le(_, te, T?.permissions),
    be;
  t[6] !== m || t[7] !== n.gizmo.id
    ? ((be = async (e) => {
        let { signal: t } = e;
        if (m == null) throw Error(`GPT migration requires an account`);
        let r = await a.safeGet(`/gizmos/{gizmo_id_or_short_url}`, {
            parameters: { path: { gizmo_id_or_short_url: n.gizmo.id } },
            additionalHeaders: { "ChatGPT-Account-ID": m },
            expectedErrorStatuses: [401, 403, 404],
            signal: t,
          }),
          [i, o] = await Promise.all([
            r.gizmo.migrated_plugin_id == null
              ? en(r, m, t).catch(() => (t.throwIfAborted(), null))
              : { unavailable: [], disabledByAdmin: [] },
            r.gizmo.migrated_plugin_id == null ? Et(r, m, t) : void 0,
          ]);
        return { resource: r, apps: i, fileCheck: o };
      }),
      (t[6] = m),
      (t[7] = n.gizmo.id),
      (t[8] = be))
    : (be = t[8]);
  let xe = V({
      queryKey: [
        `chatgpt-gizmos`,
        `migration-preview`,
        m,
        h,
        n.gizmo.id,
        n.gizmo.gizmo_config_id,
      ],
      queryFn: be,
      enabled: ye && E == null && (z === `allowed` || ue || P != null),
      retry: !1,
      staleTime: 0,
      refetchOnWindowFocus: !1,
    }),
    { data: H, isFetching: Ce, isError: we, error: U, refetch: De } = de(xe),
    Oe = ue || H?.resource.gizmo.migrated_plugin_id != null,
    W = ye && (z === `allowed` || Oe),
    ke;
  t[9] !== H?.resource || t[10] !== A
    ? ((ke = A || H?.resource.tools.some(Yt) === !0),
      (t[9] = H?.resource),
      (t[10] = A),
      (t[11] = ke))
    : (ke = t[11]);
  let G = ke,
    K;
  if (Ce && !ce) {
    let e;
    (t[12] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = { status: `loading` }), (t[12] = e))
      : (e = t[12]),
      (K = e));
  } else if (we) {
    let e;
    t[13] === U ? (e = t[14]) : ((e = it(U)), (t[13] = U), (t[14] = e));
    let n = e,
      r = n.kind === `request` ? n.status : void 0,
      i;
    (t[15] === r
      ? (i = t[16])
      : ((i = { status: `error`, httpStatus: r }), (t[15] = r), (t[16] = i)),
      (K = i));
  } else if (H == null) {
    let e;
    (t[17] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = { status: `loading` }), (t[17] = e))
      : (e = t[17]),
      (K = e));
  } else {
    let e;
    (t[18] === H.apps
      ? (e = t[19])
      : ((e = { status: `ready`, apps: H.apps }),
        (t[18] = H.apps),
        (t[19] = e)),
      (K = e));
  }
  let je = K.status === `ready` && K.apps?.unavailable.length === 0,
    q =
      fe?.gizmoId === n.gizmo.id &&
      fe.accountId === m &&
      fe.userId === h &&
      fe.configId === H?.resource.gizmo.gizmo_config_id
        ? fe
        : void 0,
    Pe;
  t[20] !== we ||
  t[21] !== me ||
  t[22] !== P?.kind ||
  t[23] !== G ||
  t[24] !== H?.apps?.disabledByAdmin ||
  t[25] !== H?.apps?.unavailable ||
  t[26] !== q?.appIds
    ? ((Pe =
        P?.kind === `request` &&
        (we ||
          H?.apps?.unavailable.some((e) => !q?.appIds.includes(e)) === !0 ||
          (G && !me.hasCustomActions) ||
          H?.apps?.disabledByAdmin.some(
            (e) => !me.disabledAppIds.includes(e.id),
          ) === !0)),
      (t[20] = we),
      (t[21] = me),
      (t[22] = P?.kind),
      (t[23] = G),
      (t[24] = H?.apps?.disabledByAdmin),
      (t[25] = H?.apps?.unavailable),
      (t[26] = q?.appIds),
      (t[27] = Pe))
    : (Pe = t[27]);
  let ze = Pe,
    Be = H?.resource.gizmo,
    Ue =
      Be?.share_recipient === `link` || Be?.share_recipient === `marketplace`,
    Ke =
      w &&
      _?.id === m &&
      _?.structure === `workspace` &&
      Be?.workspace_id === m &&
      Be.author.user_id === _.account_user_id,
    qe = Be?.gizmo_config_id,
    Xe;
  t[28] !== m || t[29] !== n.gizmo.id || t[30] !== qe || t[31] !== h
    ? ((Xe = [
        `chatgpt-gizmos`,
        `migration-sharing-capabilities`,
        m,
        h,
        n.gizmo.id,
        qe,
      ]),
      (t[28] = m),
      (t[29] = n.gizmo.id),
      (t[30] = qe),
      (t[31] = h),
      (t[32] = Xe))
    : (Xe = t[32]);
  let Ze;
  t[33] !== m || t[34] !== n.gizmo.id
    ? ((Ze = (e) => {
        let { signal: t } = e;
        if (m == null)
          throw Error(`Plugin sharing capabilities require an account`);
        return a.safeGet(`/gizmos/{gizmo_id}/export/plugin/capabilities`, {
          parameters: { path: { gizmo_id: n.gizmo.id } },
          additionalHeaders: { "ChatGPT-Account-ID": m },
          expectedErrorStatuses: [401, 403, 404],
          signal: t,
        });
      }),
      (t[33] = m),
      (t[34] = n.gizmo.id),
      (t[35] = Ze))
    : (Ze = t[35]);
  let Qe = W && E == null && Ke,
    $e;
  t[36] !== Ze || t[37] !== Qe || t[38] !== Xe
    ? (($e = {
        queryKey: Xe,
        queryFn: Ze,
        enabled: Qe,
        retry: !1,
        staleTime: 0,
        refetchOnWindowFocus: !1,
      }),
      (t[36] = Ze),
      (t[37] = Qe),
      (t[38] = Xe),
      (t[39] = $e))
    : ($e = t[39]);
  let { data: et, isError: nt, isFetching: rt } = de($e),
    at = W && E == null && Ke && !nt && !rt && et?.workspace_id === m,
    ot;
  W &&
    K.status === `ready` &&
    H != null &&
    Ve({
      resource: H.resource,
      account: _,
      accountId: m,
      userId: h,
      enabled: v,
      allowMigrated: ue,
      gptPermission: z,
    }) &&
    (ot =
      H.resource.gizmo.author.user_id ===
      (_?.structure === `personal` ? h : _?.account_user_id));
  let st;
  t[40] !== P ||
  t[41] !== H?.fileCheck?.oversized?.length ||
  t[42] !== H?.resource ||
  t[43] !== q?.fileIds.length
    ? ((st =
        ((q?.fileIds.length ?? 0) > 0 ||
          (H?.fileCheck?.oversized?.length ?? 0) > 0) &&
        !!H?.resource.gizmo.gizmo_config_id &&
        (P == null || tt(P) != null)),
      (t[40] = P),
      (t[41] = H?.fileCheck?.oversized?.length),
      (t[42] = H?.resource),
      (t[43] = q?.fileIds.length),
      (t[44] = st))
    : (st = t[44]);
  let ct = st,
    lt =
      K.status === `ready` &&
      (K.apps?.unavailable.length ?? 0) > 0 &&
      !!H?.resource.gizmo.gizmo_config_id &&
      (P == null || ze || ct),
    ut = K.status === `ready` && K.apps != null && (ct || lt),
    dt;
  t[45] === r
    ? (dt = t[46])
    : ((dt = () => {
        R.current || r();
      }),
      (t[45] = r),
      (t[46] = dt));
  let ft = dt,
    J;
  t[47] !== f || t[48] !== r || t[49] !== s
    ? ((J = (e) => {
        (r(), s == null ? Ae(e, f) : s(e));
      }),
      (t[47] = f),
      (t[48] = r),
      (t[49] = s),
      (t[50] = J))
    : (J = t[50]);
  let pt = J,
    mt;
  t[51] !== m ||
  t[52] !== je ||
  t[53] !== W ||
  t[54] !== ut ||
  t[55] !== lt ||
  t[56] !== P ||
  t[57] !== G ||
  t[58] !== d ||
  t[59] !== ue ||
  t[60] !== o ||
  t[61] !== pt ||
  t[62] !== E ||
  t[63] !== H ||
  t[64] !== xe ||
  t[65] !== q?.fileIds ||
  t[66] !== n.gizmo.id ||
  t[67] !== l ||
  t[68] !== _e ||
  t[69] !== F ||
  t[70] !== se ||
  t[71] !== le ||
  t[72] !== N ||
  t[73] !== I ||
  t[74] !== ae ||
  t[75] !== p ||
  t[76] !== h
    ? ((mt = (e) => {
        let t = e !== void 0 && e;
        if (
          R.current ||
          E != null ||
          !W ||
          (!je && !lt && P == null) ||
          (t && !ut)
        )
          return;
        let r =
            t && m != null && H?.resource.gizmo.gizmo_config_id
              ? {
                  accountId: m,
                  userId: h,
                  gizmoId: n.gizmo.id,
                  configId: H.resource.gizmo.gizmo_config_id,
                  fileIds: (0, rn.default)([
                    ...(q?.fileIds ?? []),
                    ...(H.fileCheck?.oversized?.map(Jt) ?? []),
                  ]),
                  appIds: H.apps?.unavailable ?? [],
                }
              : void 0,
          s;
        ((R.current = !0),
          le(!0),
          o?.(!0),
          F(void 0),
          I(r),
          _e({
            hasCustomActions: G,
            disabledAppIds: H?.apps?.disabledByAdmin.map(qt) ?? [],
          }),
          l.queryClient
            .fetchQuery(xe)
            .catch(Kt)
            .then(async (e) => {
              if (e == null) return;
              let { resource: t, apps: n, fileCheck: o } = e,
                c = l.queryClient
                  .getQueryData([`accounts`, `check`])
                  ?.accounts?.find((e) => e.id === m);
              if (m == null) {
                F({ kind: `request`, status: 403 });
                return;
              }
              let u = p
                  .getDynamicConfig(`2826703856`)
                  .get(`enable_gpt_fe_controls`, !1),
                f = l.query.getData(L, m);
              if (
                c?.structure === `workspace` &&
                ((u && t.gizmo.migrated_plugin_id == null) ||
                  Ie(c, p.checkGate(`1355972088`)))
              )
                try {
                  (await l.query.cancel(L, m),
                    await ee(m),
                    (f = await l.queryClient.fetchQuery({
                      ...l.query.getOptions(L, m),
                      queryFn: (e) => {
                        let { signal: t } = e;
                        return D(l, m, t, !0);
                      },
                      staleTime: 0,
                    })));
                } catch {
                  F({ kind: `request`, status: 403 });
                  return;
                }
              if (
                l.get(ge) !== m ||
                l.get(B) !== h ||
                !p.checkGate(`2160578039`) ||
                !p.getDynamicConfig(`2562735250`).get(`enabled`, !1) ||
                !Le(c, p.checkGate(`1355972088`), f?.permissions)
              ) {
                F({ kind: `request`, status: 403 });
                return;
              }
              let g = t.gizmo.migrated_plugin_id;
              if (g == null) {
                if (r != null && t.gizmo.gizmo_config_id !== r.configId) {
                  (I(void 0),
                    F({
                      kind: `request`,
                      status: 409,
                      errorCode: `gpt_plugin_migration_source_changed`,
                    }));
                  return;
                }
                if (
                  !Ve({
                    resource: t,
                    account: c,
                    accountId: m,
                    userId: h,
                    enabled: !0,
                    gptPermission: Re({
                      account: c,
                      rbacEnabled: p
                        .getDynamicConfig(`2826703856`)
                        .get(`enable_gpt_fe_controls`, !1),
                      permissions: f?.permissions,
                      isPending: !1,
                      isError: !1,
                    }),
                  })
                ) {
                  F({ kind: `request`, status: 403 });
                  return;
                }
                if (
                  n == null ||
                  o?.oversized?.some((e) => !r?.fileIds.includes(e.fileId)) ||
                  (o != null &&
                    (o.unavailable.some(
                      (e) =>
                        !r?.fileIds.includes(e) &&
                        !H?.fileCheck?.unavailable.includes(e),
                    ) ||
                      o.unchecked.some(
                        (e) =>
                          !r?.fileIds.includes(e) &&
                          !H?.fileCheck?.unchecked.includes(e),
                      ) ||
                      (o.profilePicture != null &&
                        (o.profilePicture.fileId !==
                          H?.fileCheck?.profilePicture?.fileId ||
                          o.profilePicture.status !==
                            H?.fileCheck?.profilePicture?.status)))) ||
                  (r != null &&
                    ((r = {
                      ...r,
                      appIds: r.appIds.filter((e) => n.unavailable.includes(e)),
                    }),
                    I(r)),
                  n.unavailable.some((e) => !r?.appIds.includes(e))) ||
                  n?.disabledByAdmin.some(
                    (e) => !H?.apps?.disabledByAdmin.some((t) => t.id === e.id),
                  )
                )
                  return;
                if (!G && t.tools.some(Gt)) {
                  se(!0);
                  return;
                }
              }
              if (g == null || ue) {
                if (!t.gizmo.gizmo_config_id)
                  throw Error(
                    `Missing published GPT configuration for migration`,
                  );
                s = t.gizmo.gizmo_config_id;
                let e = r?.appIds.filter((e) => n?.unavailable.includes(e)),
                  i = (r?.fileIds.length ?? 0) > 0 || (e?.length ?? 0) > 0,
                  o = await a.safePost(`/gizmos/{gizmo_id}/migrate/plugin`, {
                    parameters: {
                      path: { gizmo_id: t.gizmo.id },
                      query: i
                        ? {
                            skip_incompatible_configs: !0,
                            skip_file_ids: r?.fileIds.length
                              ? r.fileIds
                              : void 0,
                            skip_app_ids: e?.length ? e : void 0,
                          }
                        : void 0,
                    },
                    requestBody: { gizmo_config_id: t.gizmo.gizmo_config_id },
                    expectedErrorStatuses: [400, 401, 403, 404, 409, 502],
                  });
                if (((g = o.plugin_id), l.get(ge) !== m || l.get(B) !== h))
                  return;
                (l.set(Je, `${m}:${g}`, {
                  failedFiles: o.failed_files ?? [],
                  files: t.files,
                  skippedFiles: o.skipped_files?.map(Wt) ?? [],
                }),
                  o.skipped_files != null &&
                    o.skipped_files.length > 0 &&
                    l.get(j).warning(
                      d.formatMessage(Ye.description, {
                        count: o.skipped_files.length,
                      }),
                    ),
                  N(!1));
              }
              if (l.get(ge) !== m || l.get(B) !== h) return;
              let _ = { ...t, gizmo: { ...t.gizmo, migrated_plugin_id: g } };
              (l.queryClient.setQueriesData(
                { queryKey: [`chatgpt-gizmos`, `detail`] },
                (e) => (e?.gizmo.id === t.gizmo.id ? _ : e),
              ),
                l.queryClient.setQueryData(
                  [`chatgpt-gizmos`, `detail`, t.gizmo.id],
                  _,
                ));
              try {
                await a.safePost(`/ps/plugins/{plugin_id}/install`, {
                  surface: `plugin_management`,
                  parameters: { path: { plugin_id: g } },
                  additionalHeaders: { ...Ee(), "ChatGPT-Account-ID": m },
                  expectedErrorStatuses: [400, 401, 403, 404, 409],
                });
              } catch {
                l.get(ge) === m &&
                  l.get(B) === h &&
                  l.get(j).warning(
                    d.formatMessage({
                      id: `chatgptConversations.gpts.migration.installFailed`,
                      defaultMessage: `Your plugin was migrated, but couldn’t be installed. You can try installing it from its page.`,
                      description: `Warning after GPT migration succeeded but automatic installation failed. The user is taken to the new plugin's detail page, where they can retry installation without migrating again.`,
                    }),
                  );
              }
              l.get(ge) === m &&
                l.get(B) === h &&
                (Me((e) => i(l.queryClient, e), !0),
                ae(g),
                l.get(Je, `${m}:${g}`)?.failedFiles.length || pt(g),
                l.queryClient.invalidateQueries({
                  queryKey: [`chatgpt-gizmos`],
                }));
            })
            .catch((e) => {
              if (l.get(ge) === m && l.get(B) === h) {
                let t = it(e),
                  i = tt(t);
                (I(
                  m != null && s != null && i != null
                    ? {
                        accountId: m,
                        userId: h,
                        gizmoId: n.gizmo.id,
                        configId: s,
                        fileIds: [...new Set([...(r?.fileIds ?? []), ...i])],
                        appIds: r?.appIds ?? [],
                      }
                    : r,
                ),
                  t.kind === `request` &&
                    t.errorCode ===
                      `gpt_plugin_migration_editor_access_failed` &&
                    N(!0),
                  F(t),
                  s != null &&
                    l.queryClient.invalidateQueries({ queryKey: xe.queryKey }));
              }
            })
            .finally(() => {
              ((R.current = !1), le(!1), o?.(!1));
            }));
      }),
      (t[51] = m),
      (t[52] = je),
      (t[53] = W),
      (t[54] = ut),
      (t[55] = lt),
      (t[56] = P),
      (t[57] = G),
      (t[58] = d),
      (t[59] = ue),
      (t[60] = o),
      (t[61] = pt),
      (t[62] = E),
      (t[63] = H),
      (t[64] = xe),
      (t[65] = q?.fileIds),
      (t[66] = n.gizmo.id),
      (t[67] = l),
      (t[68] = _e),
      (t[69] = F),
      (t[70] = se),
      (t[71] = le),
      (t[72] = N),
      (t[73] = I),
      (t[74] = ae),
      (t[75] = p),
      (t[76] = h),
      (t[77] = mt))
    : (mt = t[77]);
  let ht = mt,
    gt = H?.resource.gizmo,
    _t;
  t[78] === gt ? (_t = t[79]) : ((_t = It(gt)), (t[78] = gt), (t[79] = _t));
  let vt = W || P != null ? K : void 0,
    yt = Oe ? `allowed` : z,
    bt;
  t[80] !== at || t[81] !== et?.sharing
    ? ((bt =
        at && et?.sharing.allowed_modes.includes(`workspace_directory`) === !0),
      (t[80] = at),
      (t[81] = et?.sharing),
      (t[82] = bt))
    : (bt = t[82]);
  let xt;
  t[83] !== at || t[84] !== et?.sharing
    ? ((xt =
        at &&
        (et?.sharing.allowed_modes.includes(`users_and_groups`) === !0 ||
          et?.sharing.allowed_modes.includes(`workspace_link`) === !0)),
      (t[83] = at),
      (t[84] = et?.sharing),
      (t[85] = xt))
    : (xt = t[85]);
  let St = k?.failedFiles,
    Ct = k?.skippedFiles,
    wt = ze ? void 0 : P,
    Y = H?.fileCheck,
    Tt = k?.files ?? H?.resource.files,
    Dt;
  t[86] !== at || t[87] !== et?.sharing
    ? ((Dt = at && et?.sharing.allowed_modes.includes(`private`) === !0),
      (t[86] = at),
      (t[87] = et?.sharing),
      (t[88] = Dt))
    : (Dt = t[88]);
  let Ot = Ke && rt,
    kt = _?.id === m && _?.structure === `workspace`,
    At;
  t[89] !== pt || t[90] !== E
    ? ((At = E == null ? void 0 : (0, $.jsx)(Ge, { onOpen: () => pt(E) })),
      (t[89] = pt),
      (t[90] = E),
      (t[91] = At))
    : (At = t[91]);
  let jt = Ke && (nt || (!rt && et?.workspace_id !== m)),
    Mt = Ue && !we && !Ce && Be?.current_user_permission != null && (!Ke || at),
    Nt;
  t[92] === De
    ? (Nt = t[93])
    : ((Nt = () => void De()), (t[92] = De), (t[93] = Nt));
  let Pt;
  t[94] !== _?.structure ||
  t[95] !== K.status ||
  t[96] !== ft ||
  t[97] !== x ||
  t[98] !== C ||
  t[99] !== H ||
  t[100] !== n.gizmo.id ||
  t[101] !== T?.permissions
    ? ((Pt =
        K.status === `ready` &&
        !x &&
        H?.resource.gizmo.current_user_permission?.can_write &&
        (!C ||
          _?.structure === `personal` ||
          T?.permissions?.includes(`chatgpt.workspace.gpt.crud`)) &&
        !H.resource.gizmo.migrated_plugin_id
          ? (e) => {
              R.current ||
                (ft(),
                Fe({
                  event: e,
                  href: `${We(`/gpts/editor`)}/${encodeURIComponent(n.gizmo.id)}`,
                  initiator: `open_in_browser_bridge`,
                  openTarget: `external-browser`,
                }));
            }
          : void 0),
      (t[94] = _?.structure),
      (t[95] = K.status),
      (t[96] = ft),
      (t[97] = x),
      (t[98] = C),
      (t[99] = H),
      (t[100] = n.gizmo.id),
      (t[101] = T?.permissions),
      (t[102] = Pt))
    : (Pt = t[102]);
  let X;
  t[103] === ht
    ? (X = t[104])
    : ((X = () => ht()), (t[103] = ht), (t[104] = X));
  let Ft;
  t[105] !== ut || t[106] !== ht
    ? ((Ft = ut ? () => ht(!0) : void 0),
      (t[105] = ut),
      (t[106] = ht),
      (t[107] = Ft))
    : (Ft = t[107]);
  let Lt;
  return (
    t[108] !== W ||
    t[109] !== ct ||
    t[110] !== ft ||
    t[111] !== x ||
    t[112] !== G ||
    t[113] !== ot ||
    t[114] !== ce ||
    t[115] !== E ||
    t[116] !== n.gizmo.display.name ||
    t[117] !== _t ||
    t[118] !== vt ||
    t[119] !== yt ||
    t[120] !== bt ||
    t[121] !== xt ||
    t[122] !== St ||
    t[123] !== Ct ||
    t[124] !== wt ||
    t[125] !== Y ||
    t[126] !== Tt ||
    t[127] !== Dt ||
    t[128] !== Ot ||
    t[129] !== kt ||
    t[130] !== At ||
    t[131] !== jt ||
    t[132] !== Mt ||
    t[133] !== Nt ||
    t[134] !== Pt ||
    t[135] !== X ||
    t[136] !== Ft
      ? ((Lt = (0, $.jsx)(Zt, {
          sourceAudience: _t,
          appCheck: vt,
          canMigrate: W,
          gptPermission: yt,
          canPublishPlugin: bt,
          canSharePlugin: xt,
          failedFiles: St,
          skippedFiles: Ct,
          failure: wt,
          fileCheck: Y,
          files: Tt,
          gizmoName: n.gizmo.display.name,
          hasCustomActions: G,
          sharingChecked: Dt,
          editingDisabled: x,
          isCheckingSharing: Ot,
          isGptOwner: ot,
          isMigrating: ce,
          isWorkspaceAccount: kt,
          pluginAction: At,
          pluginId: E,
          sharingCheckFailed: jt,
          showPublicSharingNote: Mt,
          onCheckApps: Nt,
          onClose: ft,
          onEdit: Pt,
          onMigrate: X,
          hasFileOmissions: ct,
          onMigrateAnyway: Ft,
        })),
        (t[108] = W),
        (t[109] = ct),
        (t[110] = ft),
        (t[111] = x),
        (t[112] = G),
        (t[113] = ot),
        (t[114] = ce),
        (t[115] = E),
        (t[116] = n.gizmo.display.name),
        (t[117] = _t),
        (t[118] = vt),
        (t[119] = yt),
        (t[120] = bt),
        (t[121] = xt),
        (t[122] = St),
        (t[123] = Ct),
        (t[124] = wt),
        (t[125] = Y),
        (t[126] = Tt),
        (t[127] = Dt),
        (t[128] = Ot),
        (t[129] = kt),
        (t[130] = At),
        (t[131] = jt),
        (t[132] = Mt),
        (t[133] = Nt),
        (t[134] = Pt),
        (t[135] = X),
        (t[136] = Ft),
        (t[137] = Lt))
      : (Lt = t[137]),
    Lt
  );
}
function Wt(e) {
  return { fileId: e.file_id };
}
function Gt(e) {
  return e.type === `plugins_prototype`;
}
function Kt() {}
function qt(e) {
  return e.id;
}
function Jt(e) {
  return e.fileId;
}
function Yt(e) {
  return e.type === `plugins_prototype`;
}
function Xt(e) {
  return e.type === `plugins_prototype`;
}
function Zt(e) {
  let t = (0, tn.c)(161),
    {
      sourceAudience: r,
      appCheck: i,
      canMigrate: a,
      gptPermission: o,
      canPublishPlugin: s,
      canSharePlugin: c,
      failedFiles: l,
      skippedFiles: u,
      failure: d,
      fileCheck: f,
      files: p,
      gizmoName: m,
      hasCustomActions: h,
      hasFileOmissions: ee,
      isCheckingSharing: g,
      isGptOwner: _,
      isMigrating: y,
      isWorkspaceAccount: x,
      modal: S,
      pluginAction: te,
      pluginId: C,
      portalContainer: w,
      sharingCheckFailed: ne,
      sharingChecked: T,
      editingDisabled: re,
      showPublicSharingNote: E,
      onCheckApps: D,
      onClose: O,
      onMigrate: k,
      onMigrateAnyway: A,
      onEdit: j,
    } = e,
    se = o === void 0 ? `allowed` : o,
    ce = s !== void 0 && s,
    ue = c !== void 0 && c,
    M = ee !== void 0 && ee,
    N = g !== void 0 && g,
    P = x !== void 0 && x,
    F = ne !== void 0 && ne,
    de = T !== void 0 && T,
    I = re !== void 0 && re,
    pe;
  t[0] === m ? (pe = t[1]) : ((pe = m.trim()), (t[0] = m), (t[1] = pe));
  let me = pe,
    he;
  t[2] !== p || t[3] !== u
    ? ((he = u?.map((e) => {
        let { fileId: t } = e,
          n = p?.find((e) => (e.file_id || e.id) === t);
        return (n?.file_response_type === `full_file_response` && n.name) || t;
      })),
      (t[2] = p),
      (t[3] = u),
      (t[4] = he))
    : (he = t[4]);
  let ge = he,
    _e;
  t[5] !== d || t[6] !== A || t[7] !== C
    ? ((_e = C == null && A != null && tt(d) != null),
      (t[5] = d),
      (t[6] = A),
      (t[7] = C),
      (t[8] = _e))
    : (_e = t[8]);
  let L = _e,
    R =
      C == null &&
      A != null &&
      i?.status === `ready` &&
      (i.apps?.unavailable.length ?? 0) > 0 &&
      (d == null || L),
    z = (f?.oversized?.length ?? 0) > 0,
    B = C == null && A != null && z,
    ve = L || B || R || (C == null && A != null && M),
    ye;
  t[9] === d
    ? (ye = t[10])
    : ((ye =
        d != null &&
        d.kind !== `request` &&
        (d.status == null || d.status === 400) &&
        d.issues.every(Qt)
          ? d.issues
          : []),
      (t[9] = d),
      (t[10] = ye));
  let be = ye,
    xe =
      C == null &&
      (i?.status === `error` || (i?.status === `ready` && i.apps == null)),
    Se;
  if (C == null && d != null && (be.length === 0 || L)) {
    let e;
    (t[11] !== L || t[12] !== I || t[13] !== d || t[14] !== p
      ? ((e = ft(d, p, I, L)),
        (t[11] = L),
        (t[12] = I),
        (t[13] = d),
        (t[14] = p),
        (t[15] = e))
      : (e = t[15]),
      (Se = e));
  } else if (i?.status === `error`) {
    let e;
    (t[16] === i.httpStatus
      ? (e = t[17])
      : ((e = ft({ kind: `preview`, status: i.httpStatus })),
        (t[16] = i.httpStatus),
        (t[17] = e)),
      (Se = e));
  }
  let V = Se != null,
    H = i == null || (i.status === `ready` && i.apps != null),
    Ce =
      i == null || (i.status === `ready` && i.apps?.unavailable.length === 0),
    we;
  if (Se != null) we = Se.title;
  else if (C != null) {
    let e;
    (t[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(b, {
          id: `chatgptConversations.gpts.migration.ready`,
          defaultMessage: `Your plugin is ready`,
          description: `Title after a GPT has successfully been migrated to a private plugin`,
        })),
        (t[18] = e))
      : (e = t[18]),
      (we = e));
  } else if (me) {
    let e;
    (t[19] === me
      ? (e = t[20])
      : ((e = (0, $.jsx)(b, {
          id: `chatgptConversations.gpts.migration.title`,
          defaultMessage: `Migrate {gptName}`,
          description: `Confirmation dialog title naming the GPT to migrate into a private plugin`,
          values: { gptName: me },
        })),
        (t[19] = me),
        (t[20] = e)),
      (we = e));
  } else {
    let e;
    (t[21] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(b, {
          id: `chatgptConversations.gpts.migration.untitledTitle`,
          defaultMessage: `Migrate Untitled GPT`,
          description: `Confirmation dialog title when the GPT being migrated into a private plugin has no name`,
        })),
        (t[21] = e))
      : (e = t[21]),
      (we = e));
  }
  let U;
  if (C == null && !y && se !== `allowed`) {
    let e;
    (t[22] === se
      ? (e = t[23])
      : ((e = (0, $.jsx)(Ue, { permission: se })), (t[22] = se), (t[23] = e)),
      (U = e));
  } else if (Se != null) U = Se.description;
  else if (C != null) {
    let e;
    (t[24] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(b, {
          id: `chatgptConversations.gpts.migration.successReviewDescription`,
          defaultMessage: `Open your plugin to review it`,
          description: `Next step in the GPT migration success dialog. The plugin has been created and automatic installation has been attempted. The Open plugin button navigates to its detail page, where the user can review the result, including any file-copy warnings. One sentence with no placeholders.`,
        })),
        (t[24] = e))
      : (e = t[24]),
      (U = e));
  } else if (!a && !y && d == null) {
    let e;
    (t[25] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(b, {
          id: `chatgptConversations.gpts.migration.unavailable`,
          defaultMessage: `Migration isn't available for this GPT. Check that the GPT is saved and that you have permission to use plugins`,
          description: `Explains that GPT migration is unavailable while source eligibility or plugin-use permissions are missing`,
        })),
        (t[25] = e))
      : (e = t[25]),
      (U = e));
  } else if (!P) {
    let e;
    (t[26] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(b, {
          id: `chatgptConversations.gpts.migration.nonWorkspaceDescription.editingLocked`,
          defaultMessage: `Turn this GPT into a plugin using its instructions and knowledge files. It starts private. Once migrated, the original GPT can no longer be edited. You can make future updates to the plugin.`,
          description: `Standalone confirmation description before GPT migration in a personal account or while the current account is unconfirmed. Migration copies saved instructions and knowledge files into a private plugin, prevents further edits to the original GPT, and allows future updates to the plugin. Do not promise that sharing will be available afterward. Four complete sentences with no placeholders.`,
        })),
        (t[26] = e))
      : (e = t[26]),
      (U = e));
  } else if (_ === !1) {
    let e;
    (t[27] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(b, {
          id: `chatgptConversations.gpts.migration.adminDescription.editingLocked`,
          defaultMessage: `Turn this GPT into a plugin using its instructions and knowledge files. It starts private. The GPT’s owner will own the plugin, and you’ll also have edit access. You can manage sharing afterward, within your workspace’s permissions. Once migrated, the original GPT can no longer be edited. You can make future updates to the plugin.`,
          description: `Standalone confirmation description before an eligible workspace administrator or owner migrates a GPT owned by someone else. Migration copies saved instructions and knowledge files into a private plugin. The GPT’s current owner retains plugin ownership, the caller also receives editor access, and sharing is managed afterward within workspace permissions. Migration prevents further edits to the original GPT; future updates can be made to the plugin. Six complete sentences with no placeholders.`,
        })),
        (t[27] = e))
      : (e = t[27]),
      (U = e));
  } else {
    let e;
    (t[28] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(b, {
          id: `chatgptConversations.gpts.migration.description.editingLocked`,
          defaultMessage: `Turn this GPT into a plugin using its instructions and knowledge files. It starts private. You can manage sharing afterward, within your workspace’s permissions. Once migrated, the original GPT can no longer be edited. You can make future updates to the plugin.`,
          description: `Standalone confirmation description before GPT migration, shown to its current owner or while the caller’s ownership is still being confirmed in a workspace. Migration copies saved instructions and knowledge files into a private plugin, with sharing afterward subject to workspace permissions. Migration prevents further edits to the original GPT; future updates can be made to the plugin. Five complete sentences with no placeholders.`,
        })),
        (t[28] = e))
      : (e = t[28]),
      (U = e));
  }
  let Te;
  t[29] !== i ||
  t[30] !== L ||
  t[31] !== I ||
  t[32] !== d ||
  t[33] !== z ||
  t[34] !== V ||
  t[35] !== j ||
  t[36] !== be ||
  t[37] !== C
    ? ((Te =
        C == null &&
        i?.status === `ready` &&
        !L &&
        ((z && !V) ||
          be.length > 0 ||
          ((nt(d) || (!V && (i.apps?.unavailable.length ?? 0) > 0)) &&
            j != null &&
            !I))),
      (t[29] = i),
      (t[30] = L),
      (t[31] = I),
      (t[32] = d),
      (t[33] = z),
      (t[34] = V),
      (t[35] = j),
      (t[36] = be),
      (t[37] = C),
      (t[38] = Te))
    : (Te = t[38]);
  let Ee = Te,
    De;
  if (xe) {
    let e = y || D == null,
      n;
    t[39] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, $.jsx)(b, {
          id: `chatgptConversations.gpts.migration.checkAppsAgain`,
          defaultMessage: `Check again`,
          description: `Retry loading the published GPT and its app availability before migration`,
        })),
        (t[39] = n))
      : (n = t[39]);
    let r;
    (t[40] !== D || t[41] !== e
      ? ((r = (0, $.jsx)(v, {
          className: `w-full`,
          color: `primary`,
          size: `promotionalAction`,
          type: `button`,
          disabled: e,
          onClick: D,
          children: n,
        })),
        (t[40] = D),
        (t[41] = e),
        (t[42] = r))
      : (r = t[42]),
      (De = r));
  } else if (Ee) {
    let e = y || I || j == null,
      n;
    t[43] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, $.jsx)(b, {
          id: `chatgptConversations.gpts.migration.editGpt`,
          defaultMessage: `Edit GPT`,
          description: `Primary recovery button in the GPT migration modal for incompatible GPT settings, oversized knowledge files, or unavailable required apps. Opens the web GPT editor to fix the configuration and publish an update. Disabled when editing is unavailable.`,
        })),
        (t[43] = n))
      : (n = t[43]);
    let r;
    (t[44] !== j || t[45] !== e
      ? ((r = (0, $.jsx)(v, {
          className: `w-full`,
          color: `primary`,
          size: `promotionalAction`,
          type: `button`,
          disabled: e,
          onClick: j,
          children: n,
        })),
        (t[44] = j),
        (t[45] = e),
        (t[46] = r))
      : (r = t[46]),
      (De = r));
  } else if (V || L) {
    let e = y || !a || !H,
      n;
    t[47] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, $.jsx)(b, {
          id: `chatgptConversations.gpts.migration.recovery.retry`,
          defaultMessage: `Try again`,
          description: `Primary button in the GPT migration recovery dialog. Retries the failed operation: migration and any outstanding admin editor grant. Does not create a duplicate plugin.`,
        })),
        (t[47] = n))
      : (n = t[47]);
    let r;
    (t[48] === e
      ? (r = t[49])
      : ((r = (0, $.jsx)(v, {
          className: `w-full`,
          color: `primary`,
          size: `promotionalAction`,
          type: `submit`,
          disabled: e,
          children: n,
        })),
        (t[48] = e),
        (t[49] = r)),
      (De = r));
  } else if (C != null) De = te;
  else {
    let e = !a || !Ce || z || be.length > 0,
      n;
    t[50] === y
      ? (n = t[51])
      : ((n = y
          ? (0, $.jsx)(b, {
              id: `chatgptConversations.gpts.migration.migratingLabel`,
              defaultMessage: `Migrating`,
              description: `Disabled primary button status while the GPT migration request is in progress. A spinner accompanies this short label.`,
            })
          : (0, $.jsx)(b, {
              id: `chatgptConversations.gpts.migration.confirm`,
              defaultMessage: `Migrate to plugin`,
              description: `Confirms creation of a private plugin from the latest published GPT`,
            })),
        (t[50] = y),
        (t[51] = n));
    let r;
    (t[52] !== y || t[53] !== e || t[54] !== n
      ? ((r = (0, $.jsx)(v, {
          className: `w-full`,
          color: `primary`,
          size: `promotionalAction`,
          disabled: e,
          loading: y,
          spinnerVariant: `rays`,
          type: `submit`,
          children: n,
        })),
        (t[52] = y),
        (t[53] = e),
        (t[54] = n),
        (t[55] = r))
      : (r = t[55]),
      (De = r));
  }
  let Oe = !y,
    W;
  t[56] !== y || t[57] !== O
    ? ((W = (e) => {
        !e && !y && O();
      }),
      (t[56] = y),
      (t[57] = O),
      (t[58] = W))
    : (W = t[58]);
  let ke;
  t[59] !== Ce ||
  t[60] !== H ||
  t[61] !== a ||
  t[62] !== L ||
  t[63] !== z ||
  t[64] !== y ||
  t[65] !== V ||
  t[66] !== k ||
  t[67] !== be ||
  t[68] !== C ||
  t[69] !== Ee
    ? ((ke = (e) => {
        (e.preventDefault(),
          !y &&
            a &&
            (Ce || (V && H)) &&
            !Ee &&
            (!z || V) &&
            (be.length === 0 || L) &&
            C == null &&
            k());
      }),
      (t[59] = Ce),
      (t[60] = H),
      (t[61] = a),
      (t[62] = L),
      (t[63] = z),
      (t[64] = y),
      (t[65] = V),
      (t[66] = k),
      (t[67] = be),
      (t[68] = C),
      (t[69] = Ee),
      (t[70] = ke))
    : (ke = t[70]);
  let G;
  t[71] === we
    ? (G = t[72])
    : ((G = (0, $.jsx)(fe, {
        className: `text-center text-heading-lg leading-7 font-semibold wrap-anywhere select-none`,
        children: we,
      })),
      (t[71] = we),
      (t[72] = G));
  let K =
      U == null
        ? `sr-only`
        : `text-center text-sm leading-5 text-secondary select-none`,
    Ae = V ? `alert` : void 0,
    je;
  t[73] === U
    ? (je = t[74])
    : ((je = (0, $.jsx)(`div`, { children: U })), (t[73] = U), (t[74] = je));
  let Me;
  t[75] !== K || t[76] !== Ae || t[77] !== je
    ? ((Me = (0, $.jsx)(n, {
        asChild: !0,
        className: K,
        "aria-live": `polite`,
        role: Ae,
        children: je,
      })),
      (t[75] = K),
      (t[76] = Ae),
      (t[77] = je),
      (t[78] = Me))
    : (Me = t[78]);
  let q;
  t[79] !== G || t[80] !== Me
    ? ((q = (0, $.jsxs)(`div`, {
        className: `flex flex-col gap-4`,
        children: [G, Me],
      })),
      (t[79] = G),
      (t[80] = Me),
      (t[81] = q))
    : (q = t[81]);
  let Ne;
  t[82] !== i ||
  t[83] !== a ||
  t[84] !== B ||
  t[85] !== R ||
  t[86] !== ce ||
  t[87] !== ue ||
  t[88] !== I ||
  t[89] !== d ||
  t[90] !== f ||
  t[91] !== p ||
  t[92] !== h ||
  t[93] !== N ||
  t[94] !== V ||
  t[95] !== P ||
  t[96] !== j ||
  t[97] !== C ||
  t[98] !== F ||
  t[99] !== de ||
  t[100] !== E ||
  t[101] !== r
    ? ((Ne =
        C == null && !V
          ? (0, $.jsx)(Rt, {
              sourceAudience: r ?? (E ? `public` : void 0),
              appCheck: i,
              canMigrate: a,
              canPublishPlugin: ce,
              canSharePlugin: ue,
              failure: d,
              fileCheck: f,
              files: p,
              hasCustomActions: h,
              isCheckingSharing: N,
              isWorkspaceAccount: P,
              sharingCheckFailed: F,
              sharingChecked: de,
              canEdit: j != null && !I,
              canOmitUnavailableApps: R,
              canOmitOversizedFiles: B,
              editingDisabled: I,
            })
          : null),
      (t[82] = i),
      (t[83] = a),
      (t[84] = B),
      (t[85] = R),
      (t[86] = ce),
      (t[87] = ue),
      (t[88] = I),
      (t[89] = d),
      (t[90] = f),
      (t[91] = p),
      (t[92] = h),
      (t[93] = N),
      (t[94] = V),
      (t[95] = P),
      (t[96] = j),
      (t[97] = C),
      (t[98] = F),
      (t[99] = de),
      (t[100] = E),
      (t[101] = r),
      (t[102] = Ne))
    : (Ne = t[102]);
  let Pe;
  t[103] !== B ||
  t[104] !== I ||
  t[105] !== f ||
  t[106] !== p ||
  t[107] !== z ||
  t[108] !== V ||
  t[109] !== j ||
  t[110] !== C
    ? ((Pe =
        C == null &&
        V &&
        f != null &&
        (z ||
          f.unavailable.length > 0 ||
          f.unchecked.length > 0 ||
          f.profilePicture != null)
          ? (0, $.jsx)(`div`, {
              className: `w-full border-s border-default ps-3 text-sm text-default select-none`,
              children: (0, $.jsx)(gt, {
                fileCheck: f,
                files: p,
                canOmitOversizedFiles: B,
                canEdit: j != null && !I,
              }),
            })
          : null),
      (t[103] = B),
      (t[104] = I),
      (t[105] = f),
      (t[106] = p),
      (t[107] = z),
      (t[108] = V),
      (t[109] = j),
      (t[110] = C),
      (t[111] = Pe))
    : (Pe = t[111]);
  let Fe;
  t[112] === y
    ? (Fe = t[113])
    : ((Fe = y
        ? (0, $.jsx)(`p`, {
            className: `sr-only`,
            role: `status`,
            children: (0, $.jsx)(b, {
              id: `chatgptConversations.gpts.migration.pending`,
              defaultMessage: `Creating your plugin…`,
              description: `Progress status while a GPT is being migrated; the dialog cannot be dismissed during creation`,
            }),
          })
        : null),
      (t[112] = y),
      (t[113] = Fe));
  let Ie;
  t[114] !== l || t[115] !== p || t[116] !== C
    ? ((Ie =
        l != null && l.length > 0
          ? (0, $.jsx)(qe, {
              failedFiles: l,
              files: p,
              migrationSucceeded: C != null,
            })
          : null),
      (t[114] = l),
      (t[115] = p),
      (t[116] = C),
      (t[117] = Ie))
    : (Ie = t[117]);
  let Le;
  t[118] !== C || t[119] !== ge || t[120] !== u
    ? ((Le =
        C != null && u != null && u.length > 0
          ? (0, $.jsx)(et, { count: u.length, filenames: ge })
          : null),
      (t[118] = C),
      (t[119] = ge),
      (t[120] = u),
      (t[121] = Le))
    : (Le = t[121]);
  let Re;
  t[122] !== Ce ||
  t[123] !== a ||
  t[124] !== L ||
  t[125] !== B ||
  t[126] !== ve ||
  t[127] !== R ||
  t[128] !== M ||
  t[129] !== y ||
  t[130] !== A
    ? ((Re =
        ve &&
        (0, $.jsx)(oe, {
          cloneCustomTrigger: !0,
          tooltipContent: (0, $.jsxs)($.Fragment, {
            children: [
              R &&
                (L || B || M) &&
                (0, $.jsx)(b, {
                  id: `chatgptConversations.gpts.migration.omitAppsAndFilesTooltip`,
                  defaultMessage: `Create the plugin without the unavailable apps and failed knowledge files. Invalid app settings and conversation starters may also be left out.`,
                  description: `Tooltip for Migrate anyway when unavailable apps and failed knowledge files will be omitted, including previously approved file omissions for this saved GPT configuration. The backend can also omit invalid app settings and conversation starters.`,
                }),
              R &&
                !L &&
                !B &&
                !M &&
                (0, $.jsx)(b, {
                  id: `chatgptConversations.gpts.migration.omitUnavailableAppsTooltip`,
                  defaultMessage: `Create the plugin without the unavailable apps. Invalid app settings and conversation starters may also be left out.`,
                  description: `Tooltip for the explicit Migrate anyway action when required apps are unavailable to the user. Only unavailable apps are omitted; available and admin-disabled apps remain. The backend can also omit invalid app settings and conversation starters.`,
                }),
              !R &&
                (0, $.jsx)(b, {
                  id: `chatgptConversations.gpts.migration.omitFailedFilesTooltip`,
                  defaultMessage: `Create the plugin without the failed knowledge files. Invalid app settings and conversation starters may also be left out.`,
                  description: `Tooltip explaining the explicit Migrate anyway recovery action after required GPT knowledge files failed. The failed knowledge files are omitted, including files the user agreed to omit in earlier attempts on the same saved GPT configuration. The backend may also omit malformed app selections and invalid conversation starters.`,
                }),
            ],
          }),
          children: (0, $.jsx)(v, {
            color: `ghostSecondary`,
            size: `dialogAction`,
            disabled: y || !a || (!Ce && !R),
            type: `button`,
            onClick: A,
            children: (0, $.jsx)(`span`, {
              className: `underline decoration-from-font underline-offset-2`,
              children: (0, $.jsx)(b, {
                id: `chatgptConversations.gpts.migration.omitFailedFiles`,
                defaultMessage: `Migrate anyway`,
                description: `Optional migration recovery action. Creates the plugin while explicitly omitting unavailable apps or failed knowledge files, as explained by its tooltip.`,
              }),
            }),
          }),
        })),
      (t[122] = Ce),
      (t[123] = a),
      (t[124] = L),
      (t[125] = B),
      (t[126] = ve),
      (t[127] = R),
      (t[128] = M),
      (t[129] = y),
      (t[130] = A),
      (t[131] = Re))
    : (Re = t[131]);
  let ze;
  t[132] !== ve ||
  t[133] !== y ||
  t[134] !== V ||
  t[135] !== O ||
  t[136] !== C ||
  t[137] !== Ee
    ? ((ze =
        !Ee &&
        !V &&
        !ve &&
        (0, $.jsx)(v, {
          color: `ghostSecondary`,
          size: `dialogAction`,
          disabled: y,
          type: `button`,
          onClick: O,
          children: (0, $.jsxs)(`span`, {
            className: `underline decoration-from-font underline-offset-2`,
            children: [
              C != null &&
                (0, $.jsx)(b, {
                  id: `chatgptConversations.gpts.migration.done`,
                  defaultMessage: `Done`,
                  description: `Closes the successful GPT migration dialog without opening the plugin`,
                }),
              C == null &&
                (0, $.jsx)(b, {
                  id: `chatgptConversations.gpts.migration.later`,
                  defaultMessage: `Migrate later`,
                  description: `Dismisses GPT migration without creating a plugin`,
                }),
            ],
          }),
        })),
      (t[132] = ve),
      (t[133] = y),
      (t[134] = V),
      (t[135] = O),
      (t[136] = C),
      (t[137] = Ee),
      (t[138] = ze))
    : (ze = t[138]);
  let Be;
  t[139] !== De || t[140] !== Re || t[141] !== ze
    ? ((Be = (0, $.jsxs)(ae, {
        className: `flex-col text-center`,
        expandSingleButton: !1,
        children: [De, Re, ze],
      })),
      (t[139] = De),
      (t[140] = Re),
      (t[141] = ze),
      (t[142] = Be))
    : (Be = t[142]);
  let Ve;
  t[143] !== q ||
  t[144] !== Ne ||
  t[145] !== Pe ||
  t[146] !== Fe ||
  t[147] !== Ie ||
  t[148] !== Le ||
  t[149] !== Be
    ? ((Ve = (0, $.jsxs)(`div`, {
        className: `flex flex-col gap-8 p-6 pt-14 text-start sm:p-10`,
        children: [q, Ne, Pe, Fe, Ie, Le, Be],
      })),
      (t[143] = q),
      (t[144] = Ne),
      (t[145] = Pe),
      (t[146] = Fe),
      (t[147] = Ie),
      (t[148] = Le),
      (t[149] = Be),
      (t[150] = Ve))
    : (Ve = t[150]);
  let He;
  t[151] !== ke || t[152] !== Ve
    ? ((He = (0, $.jsx)(ie, {
        as: `form`,
        size: `viewport`,
        variant: `chatgpt`,
        onSubmit: ke,
        children: Ve,
      })),
      (t[151] = ke),
      (t[152] = Ve),
      (t[153] = He))
    : (He = t[153]);
  let We;
  return (
    t[154] !== y ||
    t[155] !== S ||
    t[156] !== w ||
    t[157] !== Oe ||
    t[158] !== W ||
    t[159] !== He
      ? ((We = (0, $.jsx)(le, {
          open: !0,
          modal: S,
          portalContainer: w,
          showDialogClose: Oe,
          shouldIgnoreClickOutside: y,
          size: `beacon`,
          closeButtonSize: `large`,
          variant: `promotional`,
          onOpenChange: W,
          children: He,
        })),
        (t[154] = y),
        (t[155] = S),
        (t[156] = w),
        (t[157] = Oe),
        (t[158] = W),
        (t[159] = He),
        (t[160] = We))
      : (We = t[160]),
    We
  );
}
function Qt(e) {
  return (
    e.code === `knowledge_file_too_large` &&
    e.resource.type === `knowledge_file`
  );
}
function $t(e) {
  return [
    ...new Set(
      e.tools.flatMap((e) => {
        if (e.type !== `connector`) return [];
        let t = on.safeParse(e.settings);
        return t.success
          ? (t.data.action_ids ?? []).filter(
              (e) => typeof e == `string` && sn.test(e),
            )
          : [];
      }),
    ),
  ];
}
async function en(e, t, n) {
  let r = $t(e);
  if (r.length === 0) return { unavailable: [], disabledByAdmin: [] };
  let i = (
      await Promise.all(
        (0, nn.default)(r, 100).map((e) =>
          a.safePost(`/aip/connectors/batch`, {
            surface: `plugin_management`,
            parameters: { query: { apply_eligibility_filter: !1 } },
            requestBody: { connector_ids: e, include_actions: !1 },
            additionalHeaders: {
              "ChatGPT-Account-ID": t,
              "OAI-Product-Sku": `CONNECTOR_SETTING`,
            },
            expectedErrorStatuses: [401, 403, 404],
            signal: n,
          }),
        ),
      )
    ).flatMap((e) => e.connectors),
    o = new Map(i.map((e) => [xe(e.id), e]));
  return {
    unavailable: r.filter((e) => !o.has(xe(e))),
    disabledByAdmin: i.filter((e) => e.status === `DISABLED_BY_ADMIN`),
  };
}
var tn, nn, rn, an, $, on, sn;
function cn() {
  return (cn = e(() => {
    ((tn = H()),
      we(),
      (nn = t(ce(), 1)),
      (rn = t(Oe(), 1)),
      pe(),
      (an = F()),
      x(),
      A(),
      U(),
      l(),
      ye(),
      r(),
      te(),
      K(),
      S(),
      Ce(),
      se(),
      je(),
      re(),
      C(),
      ke(),
      W(),
      G(),
      R(),
      g(),
      p(),
      N(),
      f(),
      $e(),
      ze(),
      Ze(),
      ht(),
      dt(),
      Tt(),
      kt(),
      Ke(),
      Be(),
      Ht(),
      Xe(),
      Qe(),
      ($ = I()),
      (on = w({ action_ids: T(d()).nullish().catch(null) })),
      (sn =
        /^(?:asdk_app|connector|templated_apps)_[A-Za-z0-9][A-Za-z0-9_-]*$/));
  }))();
}
cn();
export { Ut as GptPluginMigrationDialog };
//# sourceMappingURL=dialog-94696624e2ef.js.map
