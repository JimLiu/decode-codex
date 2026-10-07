import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  FG as n,
  Gvt as r,
  KS as i,
  ME as a,
  Nin as o,
  Oin as s,
  P3 as c,
  PE as l,
  PG as u,
  WS as d,
  Y5t as f,
  YS as p,
  dYt as m,
  eet as h,
  eln as g,
  i7t as _,
  j5 as v,
  q6t as y,
  sfn as b,
  uYt as x,
  vYt as S,
  vtt as C,
  w5 as w,
} from "./app-shared-122c56612a72.js";
import {
  $3 as T,
  Uln as E,
  Vln as D,
  bX as O,
  cz as k,
  e6 as A,
  lz as j,
  yX as M,
} from "./app-initial-69cd8dbddec5.js";
function N(e) {
  let r = (0, R.c)(23),
    { gizmoId: i, pluginId: a, account: o, onClose: s } = e,
    { accountId: c, userId: l } = n(),
    u;
  r[0] !== c || r[1] !== i || r[2] !== l
    ? ((u = [`chatgpt-gizmos`, `sharing`, c, l, i]),
      (r[0] = c),
      (r[1] = i),
      (r[2] = l),
      (r[3] = u))
    : (u = r[3]);
  let d;
  r[4] !== o.id || r[5] !== i
    ? ((d = (e) => {
        let { signal: n } = e;
        return t.safeGet(`/gizmos/{gizmo_id_or_short_url}`, {
          parameters: { path: { gizmo_id_or_short_url: i } },
          additionalHeaders: { "ChatGPT-Account-ID": o.id },
          expectedErrorStatuses: [401, 403, 404],
          signal: n,
        });
      }),
      (r[4] = o.id),
      (r[5] = i),
      (r[6] = d))
    : (d = r[6]);
  let f = c === o.id,
    p;
  r[7] !== u || r[8] !== d || r[9] !== f
    ? ((p = { queryKey: u, queryFn: d, enabled: f, staleTime: 0 }),
      (r[7] = u),
      (r[8] = d),
      (r[9] = f),
      (r[10] = p))
    : (p = r[10]);
  let { data: h, isFetching: g, isError: _, refetch: v } = m(p),
    y = c === o.id ? h : void 0,
    b;
  r[11] !== o.id || r[12] !== c || r[13] !== v
    ? ((b = () => {
        c === o.id && v();
      }),
      (r[11] = o.id),
      (r[12] = c),
      (r[13] = v),
      (r[14] = b))
    : (b = r[14]);
  let x;
  return (
    r[15] !== o ||
    r[16] !== _ ||
    r[17] !== g ||
    r[18] !== s ||
    r[19] !== a ||
    r[20] !== y ||
    r[21] !== b
      ? ((x = (0, z.jsx)(P, {
          pluginId: a,
          resource: y,
          account: o,
          loading: g,
          failed: _,
          onRetry: b,
          onClose: s,
        })),
        (r[15] = o),
        (r[16] = _),
        (r[17] = g),
        (r[18] = s),
        (r[19] = a),
        (r[20] = y),
        (r[21] = b),
        (r[22] = x))
      : (x = r[22]),
    x
  );
}
function P(e) {
  let t = (0, R.c)(29),
    {
      pluginId: n,
      resource: r,
      account: s,
      loading: c,
      failed: l,
      onRetry: u,
      onClose: f,
    } = e,
    p = _(),
    m = r?.gizmo.sharing,
    h = !c && (l || m == null || r == null),
    g;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, z.jsx)(o, {
        id: `chatgptConversations.gpts.mine.sharing.title`,
        defaultMessage: `GPT sharing`,
        description: `Title of the original GPT's read-only sharing dialog, opened by its owner from My GPTs after migration. This is not the plugin's sharing dialog.`,
      })),
      (t[0] = g))
    : (g = t[0]);
  let b;
  t[1] !== p || t[2] !== f || t[3] !== n
    ? ((b = (0, z.jsx)(`span`, {
        className: `text-sm text-secondary`,
        children: (0, z.jsx)(o, {
          id: `chatgptConversations.gpts.mine.sharing.description.withPluginLink`,
          defaultMessage: `The original GPT’s sharing settings are view-only. Manage access in the <plugin>migrated plugin</plugin>.`,
          description: `Description in the migrated GPT owner's read-only sharing dialog. The plugin tag links to this GPT's migrated plugin, where access is managed separately. Preserve the complete sentence and link tag.`,
          values: {
            plugin: (e) =>
              (0, z.jsx)(D, {
                href: `https://chatgpt.com${y({ pluginId: n })}`,
                initiator: `open_in_browser_bridge`,
                underline: `always`,
                onActivate: f,
                onUnmodifiedClick: (e) => {
                  (e.preventDefault(), f(), A(n, p));
                },
                children: e,
              }),
          },
        }),
      })),
      (t[1] = p),
      (t[2] = f),
      (t[3] = n),
      (t[4] = b))
    : (b = t[4]);
  let x = h ? u : f,
    S;
  t[5] === h
    ? (S = t[6])
    : ((S = h
        ? (0, z.jsx)(o, {
            id: `chatgptConversations.gpts.mine.sharing.retry`,
            defaultMessage: `Try again`,
            description: `Retry button that fetches the original GPT's read-only sharing details without changing any permissions.`,
          })
        : (0, z.jsx)(o, {
            id: `chatgptConversations.gpts.mine.sharing.done`,
            defaultMessage: `Done`,
            description: `Closes the original GPT's read-only sharing dialog without saving or changing permissions. Short action label.`,
          })),
      (t[5] = h),
      (t[6] = S));
  let C;
  t[7] !== x || t[8] !== S
    ? ((C = (0, z.jsx)(d, {
        expandSingleButton: !1,
        children: (0, z.jsx)(a, {
          type: `button`,
          color: `primary`,
          size: `medium`,
          onClick: x,
          children: S,
        }),
      })),
      (t[7] = x),
      (t[8] = S),
      (t[9] = C))
    : (C = t[9]);
  let w;
  t[10] === c
    ? (w = t[11])
    : ((w =
        c &&
        (0, z.jsx)(`p`, {
          className: `text-sm`,
          role: `status`,
          children: (0, z.jsx)(o, {
            id: `chatgptConversations.gpts.mine.sharing.loading`,
            defaultMessage: `Loading sharing settings…`,
            description: `Status announced while loading the original GPT's read-only sharing settings after its owner opens the dialog.`,
          }),
        })),
      (t[10] = c),
      (t[11] = w));
  let T;
  t[12] === h
    ? (T = t[13])
    : ((T =
        h &&
        (0, z.jsx)(`div`, {
          className: `flex flex-col items-start gap-3`,
          children: (0, z.jsx)(`p`, {
            className: `text-sm`,
            role: `alert`,
            children: (0, z.jsx)(o, {
              id: `chatgptConversations.gpts.mine.sharing.error`,
              defaultMessage: `Couldn't load this GPT's sharing settings. Try again.`,
              description: `Error when original GPT sharing metadata cannot be fetched or is unavailable. Missing metadata must not be presented as a private GPT or an empty recipient list.`,
            }),
          }),
        })),
      (t[12] = h),
      (t[13] = T));
  let E;
  t[14] !== s || t[15] !== l || t[16] !== c || t[17] !== r || t[18] !== m
    ? ((E =
        !c &&
        !l &&
        m != null &&
        r != null &&
        (0, z.jsxs)(`div`, {
          className: `flex flex-col gap-4`,
          children: [
            (0, z.jsx)(`h3`, {
              className: `text-base font-semibold`,
              children: (0, z.jsx)(o, {
                id: `chatgptConversations.gpts.mine.sharing.recipients`,
                defaultMessage: `Shared with`,
                description: `Section heading listing users and groups granted access to the original GPT, shown to its owner after migration.`,
              }),
            }),
            (0, z.jsxs)(`div`, {
              className: `flex items-center gap-3 text-sm`,
              children: [
                (0, z.jsx)(M, {
                  alt: ``,
                  colorKey: r.gizmo.author.user_id,
                  name:
                    r.gizmo.author.display_name ?? r.gizmo.author.user_email,
                  src: null,
                  size: `sm`,
                }),
                (0, z.jsxs)(`div`, {
                  className: `min-w-0 flex-1 break-words`,
                  children: [
                    (0, z.jsx)(`div`, {
                      className: `font-semibold`,
                      children:
                        r.gizmo.author.display_name ??
                        r.gizmo.author.user_email,
                    }),
                    (0, z.jsx)(`div`, {
                      className: `text-secondary`,
                      children: r.gizmo.author.user_email,
                    }),
                  ],
                }),
                (0, z.jsx)(`span`, {
                  className: `shrink-0 text-secondary`,
                  children: (0, z.jsx)(o, {
                    id: `chatgptConversations.gpts.mine.sharing.role.owner`,
                    defaultMessage: `Owner`,
                    description: `Read-only role beside the original GPT creator in the GPT sharing dialog after migration. This identifies ownership of the original GPT, not a plugin permission.`,
                  }),
                }),
              ],
            }),
            m.subjects
              .filter(
                (e) =>
                  (e.type === 1 && e.user_id !== r.gizmo.author.user_id) ||
                  e.type === 2 ||
                  e.type === 10,
              )
              .map((e, t) =>
                (0, z.jsx)(
                  L,
                  { subject: e, recipient: m.recipient, workspaceName: s.name },
                  t,
                ),
              ),
            (0, z.jsx)(`div`, { className: `border-t border-subtle` }),
            (0, z.jsx)(`h3`, {
              className: `text-base font-semibold`,
              children: (0, z.jsx)(o, {
                id: `chatgptConversations.gpts.mine.sharing.access`,
                defaultMessage: `Access`,
                description: `Section heading above the original GPT's existing general audience in its read-only sharing dialog.`,
              }),
            }),
            m.subjects.some(I)
              ? m.subjects.filter(F).map((e, t) =>
                  (0, z.jsx)(
                    L,
                    {
                      subject: e,
                      recipient: m.recipient,
                      workspaceName: s.name,
                    },
                    t,
                  ),
                )
              : (0, z.jsxs)(`p`, {
                  className: `flex items-center gap-3 text-sm`,
                  children: [
                    (0, z.jsx)(v, { className: `text-secondary` }),
                    (0, z.jsx)(o, {
                      id: `chatgptConversations.gpts.mine.sharing.access.inviteOnly`,
                      defaultMessage: `Invite-only`,
                      description: `General access in the original GPT's read-only sharing dialog when no workspace-wide or public audience has access. Only the owner and explicitly listed people or groups have access.`,
                    }),
                  ],
                }),
          ],
        })),
      (t[14] = s),
      (t[15] = l),
      (t[16] = c),
      (t[17] = r),
      (t[18] = m),
      (t[19] = E))
    : (E = t[19]);
  let O;
  t[20] !== w || t[21] !== T || t[22] !== E
    ? ((O = (0, z.jsxs)(i, { children: [w, T, E] })),
      (t[20] = w),
      (t[21] = T),
      (t[22] = E),
      (t[23] = O))
    : (O = t[23]);
  let j;
  return (
    t[24] !== f || t[25] !== b || t[26] !== C || t[27] !== O
      ? ((j = (0, z.jsx)(k, {
          onClose: f,
          title: g,
          subtitle: b,
          footer: C,
          children: O,
        })),
        (t[24] = f),
        (t[25] = b),
        (t[26] = C),
        (t[27] = O),
        (t[28] = j))
      : (j = t[28]),
    j
  );
}
function F(e) {
  return e.type === 3 || e.type === 4;
}
function I(e) {
  return e.type === 3 || e.type === 4;
}
function L(e) {
  let t = (0, R.c)(37),
    { subject: n, recipient: r, workspaceName: i } = e,
    a,
    s;
  bb0: switch (n.type) {
    case 1: {
      a = n.user_name || n.user_email || n.user_id;
      let e;
      (t[0] !== a || t[1] !== n.avatar_url || t[2] !== n.user_id
        ? ((e = (0, z.jsx)(M, {
            alt: ``,
            colorKey: n.user_id,
            name: a,
            src: n.avatar_url,
            size: `sm`,
          })),
          (t[0] = a),
          (t[1] = n.avatar_url),
          (t[2] = n.user_id),
          (t[3] = e))
        : (e = t[3]),
        (s = e));
      break bb0;
    }
    case 2: {
      a = n.group_name;
      let e;
      (t[4] === a
        ? (e = t[5])
        : ((e = (0, z.jsx)(M, { alt: ``, name: a, src: null, size: `sm` })),
          (t[4] = a),
          (t[5] = e)),
        (s = e));
      break bb0;
    }
    case 10: {
      a = n.user_email;
      let e;
      (t[6] === a
        ? (e = t[7])
        : ((e = (0, z.jsx)(M, { alt: ``, name: a, src: null, size: `sm` })),
          (t[6] = a),
          (t[7] = e)),
        (s = e));
      break bb0;
    }
    case 3: {
      let e;
      (t[8] === r
        ? (e = t[9])
        : ((e =
            r === `workspace`
              ? (0, z.jsx)(c, { className: `text-secondary` })
              : (0, z.jsx)(w, { className: `text-secondary` })),
          (t[8] = r),
          (t[9] = e)),
        (s = e));
      let n;
      (t[10] !== r || t[11] !== i
        ? ((n =
            r === `workspace`
              ? i
              : (0, z.jsx)(o, {
                  id: `chatgptConversations.gpts.mine.sharing.audience.workspaceLink`,
                  defaultMessage: `Anyone at {workspaceName} with the link`,
                  description: `Workspace-link audience in the original GPT's read-only sharing dialog. The named workspace's members need the link to access it. workspaceName is the workspace display name; the original permission appears beside this audience.`,
                  values: { workspaceName: i },
                })),
          (t[10] = r),
          (t[11] = i),
          (t[12] = n))
        : (n = t[12]),
        (a = n));
      break bb0;
    }
    case 4: {
      let e;
      (t[13] === r
        ? (e = t[14])
        : ((e =
            r === `marketplace`
              ? (0, z.jsx)(h, { className: `text-secondary` })
              : (0, z.jsx)(w, { className: `text-secondary` })),
          (t[13] = r),
          (t[14] = e)),
        (s = e));
      let n;
      (t[15] === r
        ? (n = t[16])
        : ((n =
            r === `marketplace`
              ? (0, z.jsx)(o, {
                  id: `chatgptConversations.gpts.mine.sharing.audience.store`,
                  defaultMessage: `GPT Store`,
                  description: `Public GPT Store audience in the original GPT's read-only sharing dialog. Indicates public publication, with its original permission shown beside it; this does not mean the plugin is public.`,
                })
              : (0, z.jsx)(o, {
                  id: `chatgptConversations.gpts.mine.sharing.audience.link`,
                  defaultMessage: `Anyone with the link`,
                  description: `Public-link audience in the original GPT's read-only sharing dialog. Anyone with the GPT link has the original permission shown beside it; this does not mean the plugin is public.`,
                })),
          (t[15] = r),
          (t[16] = n)),
        (a = n));
    }
  }
  let l;
  if (n.capabilities.can_write) {
    let e;
    (t[17] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, z.jsx)(o, {
          id: `chatgptConversations.gpts.mine.sharing.role.edit`,
          defaultMessage: `Can edit`,
          description: `Original editing role granted to this recipient on the GPT before migration. It is displayed read-only and does not re-enable editing of the migrated GPT.`,
        })),
        (t[17] = e))
      : (e = t[17]),
      (l = e));
  } else if (n.capabilities.can_view_config) {
    let e;
    (t[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, z.jsx)(o, {
          id: `chatgptConversations.gpts.mine.sharing.role.settings`,
          defaultMessage: `Can view settings`,
          description: `Original role allowing this recipient to inspect the GPT's configuration, displayed read-only after migration.`,
        })),
        (t[18] = e))
      : (e = t[18]),
      (l = e));
  } else if (n.capabilities.can_read) {
    let e;
    (t[19] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, z.jsx)(o, {
          id: `chatgptConversations.gpts.mine.sharing.role.chat`,
          defaultMessage: `Can chat`,
          description: `Original role allowing this recipient to chat with the GPT, displayed in the read-only sharing list after migration.`,
        })),
        (t[19] = e))
      : (e = t[19]),
      (l = e));
  } else {
    let e;
    (t[20] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, z.jsx)(o, {
          id: `chatgptConversations.gpts.mine.sharing.role.unknown`,
          defaultMessage: `Unknown`,
          description: `Permission label when the original GPT recipient has no recognized chat, configuration-viewing, or editing role. This is an unknown role, not an access grant.`,
        })),
        (t[20] = e))
      : (e = t[20]),
      (l = e));
  }
  let u = n.type === 3 || n.type === 4 ? void 0 : `font-semibold`,
    d;
  t[21] !== a || t[22] !== u
    ? ((d = (0, z.jsx)(`div`, { className: u, children: a })),
      (t[21] = a),
      (t[22] = u),
      (t[23] = d))
    : (d = t[23]);
  let f;
  t[24] !== n.type || t[25] !== n.user_email || t[26] !== n.user_name
    ? ((f =
        n.type === 1 && n.user_name
          ? (0, z.jsx)(`div`, {
              className: `text-secondary`,
              children: n.user_email,
            })
          : null),
      (t[24] = n.type),
      (t[25] = n.user_email),
      (t[26] = n.user_name),
      (t[27] = f))
    : (f = t[27]);
  let p;
  t[28] !== d || t[29] !== f
    ? ((p = (0, z.jsxs)(`div`, {
        className: `min-w-0 flex-1 break-words`,
        children: [d, f],
      })),
      (t[28] = d),
      (t[29] = f),
      (t[30] = p))
    : (p = t[30]);
  let m;
  t[31] === l
    ? (m = t[32])
    : ((m = (0, z.jsx)(`span`, {
        className: `shrink-0 text-secondary`,
        children: l,
      })),
      (t[31] = l),
      (t[32] = m));
  let g;
  return (
    t[33] !== s || t[34] !== p || t[35] !== m
      ? ((g = (0, z.jsxs)(`div`, {
          className: `flex items-center justify-between gap-3 text-sm`,
          children: [s, p, m],
        })),
        (t[33] = s),
        (t[34] = p),
        (t[35] = m),
        (t[36] = g))
      : (g = t[36]),
    g
  );
}
var R, z;
function B() {
  return (B = e(() => {
    ((R = b()),
      x(),
      S(),
      s(),
      f(),
      u(),
      r(),
      O(),
      l(),
      p(),
      E(),
      C(),
      T(),
      j(),
      (z = g()));
  }))();
}
B();
export { N as MyGptSharingDialog };
//# sourceMappingURL=my-gpt-sharing-dialog-6961fd85ae00.js.map
