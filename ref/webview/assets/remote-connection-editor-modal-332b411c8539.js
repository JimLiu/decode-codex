import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  $Wt as n,
  EOt as r,
  GJt as i,
  GS as a,
  KJt as o,
  KS as s,
  ME as c,
  MKt as l,
  Nin as u,
  OOt as d,
  Oin as f,
  PE as p,
  QWt as m,
  Rin as h,
  UPt as g,
  US as _,
  WS as v,
  XNt as y,
  Y1t as b,
  YPt as x,
  YS as S,
  ZNt as C,
  ZRt as w,
  ZS as T,
  cdn as E,
  cfn as D,
  eC as O,
  eln as k,
  f7t as A,
  lPt as j,
  ldn as M,
  m7t as N,
  nGt as P,
  nzt as F,
  sfn as I,
  tC as L,
  tGt as R,
  uPt as z,
  vYt as B,
  y7t as V,
} from "./app-shared-122c56612a72.js";
import { FXt as H, IXt as U, PXt as W } from "./app-initial-69cd8dbddec5.js";
import {
  a as G,
  i as K,
  r as q,
} from "./remote-connection-editor-draft-b47fb251f601.js";
import {
  i as ee,
  n as te,
  r as ne,
  t as re,
} from "./remote-connection-editor-dialog-e4bc20b90601.js";
function ie(e) {
  let n = (0, J.c)(27),
    { hostId: r, onClose: o } = e,
    l = N(i),
    [d] = C(`remote_wsl_connections`),
    [f] = C(`remote_control_connections`),
    p = V(H),
    [m, h] = (0, Y.useState)(),
    g = [...(d ?? []), ...(f ?? [])].find((e) => e.hostId === r)?.displayName,
    y;
  n[0] === o
    ? (y = n[1])
    : ((y = (e) => {
        e || o();
      }),
      (n[0] = o),
      (n[1] = y));
  let b;
  n[2] !== m || n[3] !== r || n[4] !== o || n[5] !== l
    ? ((b = (e) => {
        (e.preventDefault(), m !== void 0 && U(l, r, m), o());
      }),
      (n[2] = m),
      (n[3] = r),
      (n[4] = o),
      (n[5] = l),
      (n[6] = b))
    : (b = n[6]);
  let x;
  n[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, X.jsx)(O, {
        children: (0, X.jsx)(u, {
          id: `codex.remoteConnectionEditor.title`,
          defaultMessage: `Edit connection`,
          description: `Title for editing the appearance of a remote connection`,
        }),
      })),
      (n[7] = x))
    : (x = n[7]);
  let S = g ?? r,
    w;
  n[8] === S
    ? (w = n[9])
    : ((w = (0, X.jsx)(s, {
        children: (0, X.jsx)(a, {
          title: x,
          subtitle: (0, X.jsx)(t, {
            children: (0, X.jsx)(u, {
              id: `codex.remoteConnectionEditor.subtitle`,
              defaultMessage: `Color changes for {host} everywhere it appears`,
              description: `Explains that a remote connection color is shared by all its chats and projects`,
              values: { host: S },
            }),
          }),
        }),
      })),
      (n[8] = S),
      (n[9] = w));
  let E = m === void 0 ? (p?.[r] ?? null) : m,
    D;
  n[10] !== r || n[11] !== E
    ? ((D = (0, X.jsx)(s, {
        className: `pt-4`,
        children: (0, X.jsx)(ne, {
          hostId: r,
          color: E,
          disabled: !1,
          onChange: h,
        }),
      })),
      (n[10] = r),
      (n[11] = E),
      (n[12] = D))
    : (D = n[12]);
  let k;
  n[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, X.jsx)(u, {
        id: `settings.remoteConnections.dialog.cancel`,
        defaultMessage: `Cancel`,
        description: `Cancel button for the remote connection editor`,
      })),
      (n[13] = k))
    : (k = n[13]);
  let A;
  n[14] === o
    ? (A = n[15])
    : ((A = (0, X.jsx)(c, {
        color: `ghost`,
        type: `button`,
        onClick: o,
        children: k,
      })),
      (n[14] = o),
      (n[15] = A));
  let j;
  n[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, X.jsx)(c, {
        color: `primary`,
        type: `submit`,
        children: (0, X.jsx)(u, {
          id: `settings.remoteConnections.dialog.apply`,
          defaultMessage: `Save`,
          description: `Save button for the remote connection editor`,
        }),
      })),
      (n[16] = j))
    : (j = n[16]);
  let M;
  n[17] === A
    ? (M = n[18])
    : ((M = (0, X.jsx)(s, {
        className: `pt-4`,
        children: (0, X.jsxs)(v, { children: [A, j] }),
      })),
      (n[17] = A),
      (n[18] = M));
  let P;
  n[19] !== M || n[20] !== b || n[21] !== w || n[22] !== D
    ? ((P = (0, X.jsxs)(_, { as: `form`, onSubmit: b, children: [w, D, M] })),
      (n[19] = M),
      (n[20] = b),
      (n[21] = w),
      (n[22] = D),
      (n[23] = P))
    : (P = n[23]);
  let F;
  return (
    n[24] !== y || n[25] !== P
      ? ((F = (0, X.jsx)(T, {
          open: !0,
          onOpenChange: y,
          size: `compact`,
          children: P,
        })),
        (n[24] = y),
        (n[25] = P),
        (n[26] = F))
      : (F = n[26]),
    F
  );
}
var J, Y, X;
function Z() {
  return (Z = e(() => {
    ((J = I()),
      A(),
      (Y = D()),
      f(),
      p(),
      L(),
      S(),
      o(),
      y(),
      ee(),
      W(),
      (X = k()));
  }))();
}
function ae(e) {
  let t = (0, Q.c)(46),
    { hostId: r, onClose: o } = e,
    l = N(i),
    f = V(F),
    p = h(),
    [g] = C(`remote_ssh_connections`),
    [v] = C(`remote_wsl_connections`),
    [y] = C(`remote_control_connections`),
    S = V(H),
    w = d(`save-codex-managed-remote-ssh-connections`),
    E,
    D,
    k,
    A,
    j,
    I;
  if (
    t[0] !== r ||
    t[1] !== p ||
    t[2] !== o ||
    t[3] !== f ||
    t[4] !== y ||
    t[5] !== w ||
    t[6] !== l ||
    t[7] !== g ||
    t[8] !== v
  ) {
    I = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = [...(g ?? []), ...(v ?? []), ...(y ?? [])].find(
        (e) => e.hostId === r,
      );
      if (e == null) {
        let e = g == null || v == null || y == null,
          n;
        t[15] === o
          ? (n = t[16])
          : ((n = (e) => !e && o()), (t[15] = o), (t[16] = n));
        let r;
        t[17] === e
          ? (r = t[18])
          : ((r = (0, $.jsx)(a, {
              title: (0, $.jsx)(O, {
                children: e
                  ? (0, $.jsx)(u, {
                      id: `codex.remoteConnectionEditor.loading`,
                      defaultMessage: `Loading connection`,
                      description: `Dialog title while remote connection data is loading`,
                    })
                  : (0, $.jsx)(u, {
                      id: `codex.remoteConnectionEditor.unavailable`,
                      defaultMessage: `Connection unavailable`,
                      description: `Dialog title when a remote connection was removed before its editor opened`,
                    }),
              }),
            })),
            (t[17] = e),
            (t[18] = r));
        let i;
        t[19] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((i = (0, $.jsx)(u, {
              id: `settings.remoteConnections.dialog.close`,
              defaultMessage: `Close`,
              description: `Button to dismiss an unavailable connection editor`,
            })),
            (t[19] = i))
          : (i = t[19]);
        let l;
        t[20] === o
          ? (l = t[21])
          : ((l = (0, $.jsx)(c, {
              color: `secondary`,
              onClick: o,
              children: i,
            })),
            (t[20] = o),
            (t[21] = l));
        let d;
        t[22] !== r || t[23] !== l
          ? ((d = (0, $.jsx)(_, {
              children: (0, $.jsxs)(s, { children: [r, l] }),
            })),
            (t[22] = r),
            (t[23] = l),
            (t[24] = d))
          : (d = t[24]);
        let f;
        (t[25] !== n || t[26] !== d
          ? ((f = (0, $.jsx)(T, {
              open: !0,
              onOpenChange: n,
              size: `compact`,
              children: d,
            })),
            (t[25] = n),
            (t[26] = d),
            (t[27] = f))
          : (f = t[27]),
          (I = f));
        break bb0;
      }
      if (!b(e)) {
        let e;
        (t[28] !== r || t[29] !== o
          ? ((e = (0, $.jsx)(ie, { hostId: r, onClose: o })),
            (t[28] = r),
            (t[29] = o),
            (t[30] = e))
          : (e = t[30]),
          (I = e));
        break bb0;
      }
      ((D = (t, i) => {
        if (g == null || w.isPending) return;
        let a = K(t, e);
        w.mutate(
          {
            remoteConnections: g
              .map((e) => (e.hostId === r ? a : K(G(e), e)))
              .sort(oe),
          },
          {
            onSuccess: (e) => {
              let { remoteConnections: t } = e;
              (z(f, {
                action: m.CODEX_REMOTE_SSH_CONNECTION_ACTION_SAVE_CONNECTION,
                result: P.CODEX_REMOTE_SSH_CONNECTION_RESULT_SUCCEEDED,
                source: R.CODEX_REMOTE_SSH_CONNECTION_EVENT_SOURCE_SIDEBAR,
                connection: t.find((e) => e.hostId === r) ?? a,
              }),
                i !== void 0 && U(l, r, i),
                l.get(x).success(
                  p.formatMessage({
                    id: `settings.remoteConnections.save.success`,
                    defaultMessage: `Saved remote connections`,
                    description: `Toast shown when remote connections are saved`,
                  }),
                ),
                o());
            },
            onError: (e) => {
              (z(f, {
                action: m.CODEX_REMOTE_SSH_CONNECTION_ACTION_SAVE_CONNECTION,
                result: P.CODEX_REMOTE_SSH_CONNECTION_RESULT_FAILED,
                source: R.CODEX_REMOTE_SSH_CONNECTION_EVENT_SOURCE_SIDEBAR,
                connection: a,
                errorCategory:
                  n.CODEX_REMOTE_SSH_CONNECTION_ERROR_CATEGORY_UNKNOWN,
              }),
                M.warning(`[remote-connections/editor] save_failed`, {
                  safe: {},
                  sensitive: { error: e, hostId: r },
                }),
                l.get(x).danger(
                  p.formatMessage({
                    id: `settings.remoteConnections.save.error`,
                    defaultMessage: `Failed to save remote connections`,
                    description: `Toast shown when a remote connection fails to save`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `settings.remoteConnections.save.error`,
                    },
                  },
                ));
            },
          },
        );
      }),
        (E = re),
        (k = !0),
        (A = `edit`),
        (j = G(e)));
    }
    ((t[0] = r),
      (t[1] = p),
      (t[2] = o),
      (t[3] = f),
      (t[4] = y),
      (t[5] = w),
      (t[6] = l),
      (t[7] = g),
      (t[8] = v),
      (t[9] = E),
      (t[10] = D),
      (t[11] = k),
      (t[12] = A),
      (t[13] = j),
      (t[14] = I));
  } else
    ((E = t[9]),
      (D = t[10]),
      (k = t[11]),
      (A = t[12]),
      (j = t[13]),
      (I = t[14]));
  if (I !== Symbol.for(`react.early_return_sentinel`)) return I;
  let L;
  t[31] === g ? (L = t[32]) : ((L = g ?? []), (t[31] = g), (t[32] = L));
  let B = S?.[r] ?? null,
    W;
  t[33] === o
    ? (W = t[34])
    : ((W = (e) => {
        e || o();
      }),
      (t[33] = o),
      (t[34] = W));
  let q;
  return (
    t[35] !== E ||
    t[36] !== D ||
    t[37] !== r ||
    t[38] !== w.isPending ||
    t[39] !== k ||
    t[40] !== A ||
    t[41] !== j ||
    t[42] !== L ||
    t[43] !== B ||
    t[44] !== W
      ? ((q = (0, $.jsx)(E, {
          open: k,
          mode: A,
          draft: j,
          existingConnections: L,
          editingHostId: r,
          color: B,
          onOpenChange: W,
          onSubmit: D,
          isSaving: w.isPending,
        })),
        (t[35] = E),
        (t[36] = D),
        (t[37] = r),
        (t[38] = w.isPending),
        (t[39] = k),
        (t[40] = A),
        (t[41] = j),
        (t[42] = L),
        (t[43] = B),
        (t[44] = W),
        (t[45] = q))
      : (q = t[45]),
    q
  );
}
function oe(e, t) {
  return e.displayName.localeCompare(t.displayName);
}
var Q, $;
function se() {
  return (se = e(() => {
    ((Q = I()),
      l(),
      A(),
      B(),
      f(),
      j(),
      p(),
      L(),
      S(),
      g(),
      w(),
      o(),
      y(),
      E(),
      r(),
      te(),
      q(),
      Z(),
      W(),
      ($ = k()));
  }))();
}
se();
export { ae as RemoteConnectionEditorModal };
//# sourceMappingURL=remote-connection-editor-modal-332b411c8539.js.map
