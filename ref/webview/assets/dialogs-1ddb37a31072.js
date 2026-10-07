import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Din as n,
  Ejt as r,
  FG as i,
  GS as ee,
  HMt as a,
  KMt as o,
  KS as s,
  ME as c,
  Nin as l,
  Oin as u,
  PE as d,
  PG as f,
  QJt as p,
  US as te,
  WMt as m,
  WS as ne,
  YS as h,
  ZJt as g,
  ZS as re,
  ajt as _,
  cfn as v,
  cjt as y,
  eC as ie,
  eln as b,
  kjt as x,
  sfn as S,
  tC as C,
} from "./app-shared-122c56612a72.js";
import {
  B0t as w,
  CMn as T,
  q0t as E,
  wMn as D,
} from "./app-initial-69cd8dbddec5.js";
import { n as O, t as k } from "./es-18ab6de81bda.js";
import { a as A } from "./permissions-715408f13d25.js";
import { a as j, o as M, s as N } from "./api-103eba178bf8.js";
var P;
function F() {
  return (F = e(() => {
    (u(),
      (P = n({
        deleteWarning: {
          id: `browserPluginSettings.deleteAppWarning`,
          defaultMessage: `Permanently delete {name} and its connections? This can't be undone`,
          description: `Confirmation before permanently deleting a developer app and its account connections; name is the app's name`,
        },
        invalidLogo: {
          id: `browserPluginSettings.invalidLogo`,
          defaultMessage: `Choose a PNG file no larger than 10 KB`,
          description: `Validation error for a developer app logo upload`,
        },
        failed: {
          id: `browserPluginSettings.appUpdateFailed`,
          defaultMessage: `Couldn't update the app. Try again`,
          description: `A developer app management change failed`,
        },
        cancel: {
          id: `browserPluginSettings.cancel`,
          defaultMessage: `Cancel`,
          description: `Cancel a plugin settings dialog`,
        },
        save: {
          id: `browserPluginSettings.save`,
          defaultMessage: `Save`,
          description: `Save changes in plugin settings`,
        },
      })));
  }))();
}
function I(e) {
  let n = (0, R.c)(42),
    { pluginId: r, accountId: a, onClose: u, onUpdated: d } = e,
    { accountId: f } = i(),
    h;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = { preview: !1 }), (n[0] = h))
    : (h = n[0]);
  let { data: g } = E(void 0, h),
    _ = m(`2911503418`),
    { client: v } = o(),
    y;
  n[1] !== g || n[2] !== _ || n[3] !== v
    ? ((y = A({
        account: g,
        statsigWorkspaceId: v.getContext().user.customIDs?.workspace_id,
        authoringDisabled: _,
      })),
      (n[1] = g),
      (n[2] = _),
      (n[3] = v),
      (n[4] = y))
    : (y = n[4]);
  let b = y,
    x = f === a && g?.id === a && b,
    [S, C] = (0, z.useState)(!1),
    w;
  n[5] !== a || n[6] !== r
    ? ((w = (e) => N(r, a, e)), (n[5] = a), (n[6] = r), (n[7] = w))
    : (w = n[7]);
  let T;
  n[8] !== d || n[9] !== w
    ? ((T = { mutationFn: w, onSuccess: d }),
      (n[8] = d),
      (n[9] = w),
      (n[10] = T))
    : (T = n[10]);
  let { mutate: D, isPending: k, isSuccess: M, error: P, variables: F } = p(T),
    I;
  n[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = {
        "application/zip": [`.zip`],
        "application/gzip": [`.tar.gz`, `.tgz`],
      }),
      (n[11] = I))
    : (I = n[11]);
  let L;
  n[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = () => C(!0)), (n[12] = L))
    : (L = n[12]);
  let {
      getRootProps: H,
      getInputProps: U,
      inputRef: ae,
      open: W,
    } = O({
      multiple: !1,
      noClick: !0,
      noKeyboard: !0,
      disabled: k || M || !x,
      accept: I,
      onDrop: (e, t) => {
        if (!x || !oe.current?.isConnected || oe.current.disabled) return;
        let n = e[0];
        if (t.length > 0 || n == null || j(n) != null) {
          C(!0);
          return;
        }
        (C(!1), D(n));
      },
      onError: L,
    }),
    oe = ae,
    G;
  n[13] !== k || n[14] !== u
    ? ((G = (e) => {
        !e && !k && u();
      }),
      (n[13] = k),
      (n[14] = u),
      (n[15] = G))
    : (G = n[15]);
  let K = !k,
    q;
  n[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, B.jsx)(s, {
        children: (0, B.jsx)(ee, {
          title: (0, B.jsx)(ie, { children: (0, B.jsx)(l, { ...V.upload }) }),
        }),
      })),
      (n[16] = q))
    : (q = n[16]);
  let J;
  n[17] !== x ||
  n[18] !== P ||
  n[19] !== F?.name ||
  n[20] !== U ||
  n[21] !== H ||
  n[22] !== k ||
  n[23] !== M ||
  n[24] !== W ||
  n[25] !== S
    ? ((J = (0, B.jsx)(s, {
        spacing: `large`,
        children: M
          ? (0, B.jsx)(t, {
              role: `status`,
              className: `text-sm text-secondary`,
              children: (0, B.jsx)(l, {
                id: `plugins.management.uploadSuccess`,
                defaultMessage: `New version uploaded`,
                description: `Confirmation that a new plugin version has been saved`,
              }),
            })
          : (0, B.jsxs)(`div`, {
              ...H({
                className: `flex min-h-32 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-primary-outline p-4 text-center`,
              }),
              children: [
                (0, B.jsx)(t, {
                  className: `text-sm text-secondary`,
                  children: (0, B.jsx)(l, {
                    id: `plugins.management.uploadHelp`,
                    defaultMessage: `Drop a .zip, .tar.gz, or .tgz file here, or choose a file. Maximum size: 100 MB`,
                    description: `Instructions for uploading an archive as a new plugin version`,
                  }),
                }),
                (0, B.jsx)(`input`, {
                  ...U({ hidden: !0, name: `plugin-archive` }),
                }),
                k
                  ? (0, B.jsx)(`span`, {
                      role: `status`,
                      className: `max-w-full text-sm break-words`,
                      children: (0, B.jsx)(l, {
                        id: `plugins.management.uploading`,
                        defaultMessage: `Uploading {filename}…`,
                        description: `Progress message while replacing a plugin version; filename is the selected archive name`,
                        values: { filename: F?.name },
                      }),
                    })
                  : null,
                S
                  ? (0, B.jsx)(`span`, {
                      role: `alert`,
                      className: `text-sm text-danger`,
                      children: (0, B.jsx)(l, {
                        id: `plugins.management.invalidArchive`,
                        defaultMessage: `Choose one .zip, .tar.gz, or .tgz file no larger than 100 MB`,
                        description: `Validation error for an unsupported, oversized, or unreadable plugin archive`,
                      }),
                    })
                  : null,
                P == null
                  ? null
                  : (0, B.jsx)(`span`, {
                      role: `alert`,
                      className: `text-sm text-danger`,
                      children: (0, B.jsx)(l, {
                        id: `plugins.management.uploadFailed`,
                        defaultMessage: `Couldn't upload the new version. {reason}`,
                        description: `Plugin upload error followed by the server's explanation`,
                        values: { reason: P.message },
                      }),
                    }),
                (0, B.jsx)(c, {
                  color: `secondary`,
                  size: `medium`,
                  disabled: k || !x,
                  loading: k,
                  onClick: W,
                  children: (0, B.jsx)(l, {
                    id: `plugins.management.chooseFile`,
                    defaultMessage: `Choose file`,
                    description: `Open the file picker for a new plugin version, including retrying an upload`,
                  }),
                }),
              ],
            }),
      })),
      (n[17] = x),
      (n[18] = P),
      (n[19] = F?.name),
      (n[20] = U),
      (n[21] = H),
      (n[22] = k),
      (n[23] = M),
      (n[24] = W),
      (n[25] = S),
      (n[26] = J))
    : (J = n[26]);
  let Y = M ? `primary` : `secondary`,
    X;
  n[27] === M
    ? (X = n[28])
    : ((X = M
        ? (0, B.jsx)(l, {
            id: `plugins.management.viewPlugin`,
            defaultMessage: `View plugin`,
            description: `Close the successful upload dialog and view the updated plugin`,
          })
        : (0, B.jsx)(l, { ...V.cancel })),
      (n[27] = M),
      (n[28] = X));
  let Z;
  n[29] !== k || n[30] !== u || n[31] !== Y || n[32] !== X
    ? ((Z = (0, B.jsx)(s, {
        spacing: `large`,
        children: (0, B.jsx)(ne, {
          expandSingleButton: !1,
          children: (0, B.jsx)(c, {
            color: Y,
            disabled: k,
            onClick: u,
            children: X,
          }),
        }),
      })),
      (n[29] = k),
      (n[30] = u),
      (n[31] = Y),
      (n[32] = X),
      (n[33] = Z))
    : (Z = n[33]);
  let Q;
  n[34] !== J || n[35] !== Z
    ? ((Q = (0, B.jsxs)(te, { children: [q, J, Z] })),
      (n[34] = J),
      (n[35] = Z),
      (n[36] = Q))
    : (Q = n[36]);
  let $;
  return (
    n[37] !== k || n[38] !== Q || n[39] !== G || n[40] !== K
      ? (($ = (0, B.jsx)(re, {
          open: !0,
          onOpenChange: G,
          showDialogClose: K,
          shouldIgnoreClickOutside: k,
          children: Q,
        })),
        (n[37] = k),
        (n[38] = Q),
        (n[39] = G),
        (n[40] = K),
        (n[41] = $))
      : ($ = n[41]),
    $
  );
}
function L(e) {
  let n = (0, R.c)(47),
    { plugin: r, accountId: a, connector: o, onClose: u, onDeleted: d } = e,
    { accountId: f } = i(),
    m = f === a,
    h;
  n[0] !== a || n[1] !== o || n[2] !== r
    ? ((h = () =>
        o == null
          ? _.safeDelete(
              r.scope === `USER`
                ? `/ps/plugins/{plugin_id}`
                : `/public/plugins/workspace/{plugin_id}`,
              {
                surface: `plugin_management`,
                additionalHeaders: { "ChatGPT-Account-Id": a },
                parameters: { path: { plugin_id: r.id } },
                expectedErrorStatuses: [400, 403, 404, 409],
              },
            )
          : _.safeDelete(`/aip/connectors/{connector_id}`, {
              surface: `plugin_management`,
              additionalHeaders: { ...T(), "ChatGPT-Account-Id": a },
              parameters: { path: { connector_id: o.id } },
              expectedErrorStatuses: [400, 403, 404, 409],
            })),
      (n[0] = a),
      (n[1] = o),
      (n[2] = r),
      (n[3] = h))
    : (h = n[3]);
  let g;
  n[4] !== u || n[5] !== d
    ? ((g = async () => {
        (u(), await d());
      }),
      (n[4] = u),
      (n[5] = d),
      (n[6] = g))
    : (g = n[6]);
  let v;
  n[7] !== h || n[8] !== g
    ? ((v = { mutationFn: h, onSuccess: g }),
      (n[7] = h),
      (n[8] = g),
      (n[9] = v))
    : (v = n[9]);
  let { mutate: y, isPending: b, error: S } = p(v),
    C;
  n[10] !== b || n[11] !== u
    ? ((C = (e) => {
        !e && !b && u();
      }),
      (n[10] = b),
      (n[11] = u),
      (n[12] = C))
    : (C = n[12]);
  let w = !b,
    E;
  n[13] !== m || n[14] !== b || n[15] !== y
    ? ((E = (e) => {
        (e.preventDefault(), !b && m && y());
      }),
      (n[13] = m),
      (n[14] = b),
      (n[15] = y),
      (n[16] = E))
    : (E = n[16]);
  let D;
  n[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, B.jsx)(ie, { children: (0, B.jsx)(l, { ...V.delete }) })),
      (n[17] = D))
    : (D = n[17]);
  let O;
  n[18] !== o || n[19] !== r
    ? ((O = (0, B.jsx)(ee, {
        title: D,
        subtitle: (0, B.jsx)(t, {
          className: `break-words`,
          children:
            o == null
              ? (0, B.jsx)(l, {
                  id: `plugins.management.deleteWarning`,
                  defaultMessage: `Permanently delete {name}? People who use this plugin will lose access. This can't be undone`,
                  description: `Confirmation warning before a creator permanently deletes a plugin; name is the plugin display name`,
                  values: { name: r.release.display_name },
                })
              : (0, B.jsx)(l, { ...P.deleteWarning, values: { name: o.name } }),
        }),
        subtitleSize: `sm`,
        subtitleTone: `secondary`,
      })),
      (n[18] = o),
      (n[19] = r),
      (n[20] = O))
    : (O = n[20]);
  let k;
  n[21] !== o || n[22] !== S
    ? ((k =
        S == null
          ? null
          : (0, B.jsx)(`span`, {
              role: `alert`,
              className: `text-sm text-danger`,
              children:
                o != null &&
                S instanceof x &&
                S.status === 400 &&
                S.message.includes(
                  `Connector must not be enabled for the workspace before deletion`,
                )
                  ? (0, B.jsx)(l, {
                      id: `browserPluginSettings.deleteAppBlocked`,
                      defaultMessage: `An app enabled for your workspace must be disabled before it can be deleted`,
                      description: `Reason a workspace developer app cannot be deleted`,
                    })
                  : (0, B.jsx)(l, {
                      id: `plugins.management.deleteFailed`,
                      defaultMessage: `Couldn't delete plugin. Try again`,
                      description: `Error after deleting a hosted plugin fails`,
                    }),
            })),
      (n[21] = o),
      (n[22] = S),
      (n[23] = k))
    : (k = n[23]);
  let A;
  n[24] !== O || n[25] !== k
    ? ((A = (0, B.jsxs)(s, { children: [O, k] })),
      (n[24] = O),
      (n[25] = k),
      (n[26] = A))
    : (A = n[26]);
  let j;
  n[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, B.jsx)(l, { ...V.cancel })), (n[27] = j))
    : (j = n[27]);
  let M;
  n[28] !== b || n[29] !== u
    ? ((M = (0, B.jsx)(c, {
        color: `secondary`,
        disabled: b,
        onClick: u,
        children: j,
      })),
      (n[28] = b),
      (n[29] = u),
      (n[30] = M))
    : (M = n[30]);
  let N = b || !m,
    F;
  n[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, B.jsx)(l, { ...V.delete })), (n[31] = F))
    : (F = n[31]);
  let I;
  n[32] !== b || n[33] !== N
    ? ((I = (0, B.jsx)(c, {
        color: `dangerSolid`,
        type: `submit`,
        disabled: N,
        loading: b,
        children: F,
      })),
      (n[32] = b),
      (n[33] = N),
      (n[34] = I))
    : (I = n[34]);
  let L;
  n[35] !== M || n[36] !== I
    ? ((L = (0, B.jsx)(s, {
        spacing: `large`,
        children: (0, B.jsxs)(ne, { children: [M, I] }),
      })),
      (n[35] = M),
      (n[36] = I),
      (n[37] = L))
    : (L = n[37]);
  let z;
  n[38] !== A || n[39] !== L || n[40] !== E
    ? ((z = (0, B.jsxs)(te, { as: `form`, onSubmit: E, children: [A, L] })),
      (n[38] = A),
      (n[39] = L),
      (n[40] = E),
      (n[41] = z))
    : (z = n[41]);
  let H;
  return (
    n[42] !== b || n[43] !== z || n[44] !== C || n[45] !== w
      ? ((H = (0, B.jsx)(re, {
          open: !0,
          size: `compact`,
          onOpenChange: C,
          showDialogClose: w,
          shouldIgnoreClickOutside: b,
          children: z,
        })),
        (n[42] = b),
        (n[43] = z),
        (n[44] = C),
        (n[45] = w),
        (n[46] = H))
      : (H = n[46]),
    H
  );
}
var R, z, B, V;
function H() {
  return (H = e(() => {
    ((R = S()),
      g(),
      (z = v()),
      k(),
      u(),
      D(),
      f(),
      w(),
      d(),
      C(),
      h(),
      F(),
      a(),
      y(),
      r(),
      M(),
      (B = b()),
      (V = n({
        upload: {
          id: `plugins.management.upload`,
          defaultMessage: `Upload new version`,
          description: `Upload a new archive to an existing plugin`,
        },
        delete: {
          id: `plugins.management.delete`,
          defaultMessage: `Delete plugin`,
          description: `Permanently delete a hosted plugin`,
        },
        cancel: {
          id: `plugins.management.cancel`,
          defaultMessage: `Cancel`,
          description: `Cancel a plugin management dialog`,
        },
      })));
  }))();
}
H();
export { L as PluginDeleteDialog, I as PluginUploadDialog };
//# sourceMappingURL=dialogs-1ddb37a31072.js.map
