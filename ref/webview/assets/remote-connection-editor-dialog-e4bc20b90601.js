import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GS as t,
  KS as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  QT as s,
  Rin as c,
  US as l,
  W8 as u,
  WS as d,
  XT as f,
  YS as p,
  ZS as m,
  _7t as h,
  aS as g,
  cfn as _,
  eC as ee,
  eln as v,
  f7t as y,
  iS as b,
  oS as x,
  rS as S,
  sfn as C,
  tC as w,
  tS as T,
  vtt as E,
} from "./app-shared-122c56612a72.js";
import {
  Ju as D,
  MXt as O,
  NXt as k,
  Yln as A,
  d1t as j,
  e1t as M,
  f1t as N,
  n1t as P,
  p1t as F,
  qln as I,
  qu as L,
  t1t as R,
  u1t as z,
} from "./app-initial-69cd8dbddec5.js";
import { n as B, t as V } from "./color-palette-17b6a18ef348.js";
import { n as H, t as U } from "./useForm-d80c6fb11719.js";
import {
  n as W,
  r as G,
} from "./remote-connection-editor-draft-b47fb251f601.js";
function K(e) {
  let t = (0, q.c)(6),
    { hostId: n, color: r, disabled: a, onChange: o } = e,
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, Y.jsx)(`span`, {
        className: `text-xs font-medium text-default select-none`,
        children: (0, Y.jsx)(i, {
          id: `codex.remoteConnectionEditor.color`,
          defaultMessage: `Color`,
          description: `Label for the color of a remote connection`,
        }),
      })),
      (t[0] = s))
    : (s = t[0]);
  let c;
  return (
    t[1] !== r || t[2] !== a || t[3] !== n || t[4] !== o
      ? ((c = (0, Y.jsxs)(`div`, {
          className: `flex items-center justify-between gap-2`,
          children: [
            s,
            (0, Y.jsx)(te, { hostId: n, color: r, disabled: a, onChange: o }),
          ],
        })),
        (t[1] = r),
        (t[2] = a),
        (t[3] = n),
        (t[4] = o),
        (t[5] = c))
      : (c = t[5]),
    c
  );
}
function te(e) {
  let t = (0, q.c)(38),
    { hostId: n, color: a, disabled: o, embedded: s, onChange: l } = e,
    d = s !== void 0 && s,
    p = c(),
    m;
  t[0] === p
    ? (m = t[1])
    : ((m = p.formatMessage({
        id: `codex.remoteHostColorPicker.pickerAriaLabel`,
        defaultMessage: `Change connection color`,
        description: `Accessible label for the connection color picker button`,
      })),
      (t[0] = p),
      (t[1] = m));
  let _ = m,
    ee = R(),
    v = P(ee),
    y = h(k, n),
    [x, C] = (0, J.useState)(!1),
    w = d ? `ghostActive` : `secondary`,
    E = d ? `inputSegment` : `settingsSelect`,
    D = !d,
    O;
  t[2] !== a || t[3] !== y || t[4] !== v
    ? ((O = N(a, v) ?? y), (t[2] = a), (t[3] = y), (t[4] = v), (t[5] = O))
    : (O = t[5]);
  let A;
  t[6] === O
    ? (A = t[7])
    : ((A = (0, Y.jsx)(u, { style: { color: O } })), (t[6] = O), (t[7] = A));
  let M;
  t[8] !== _ ||
  t[9] !== o ||
  t[10] !== w ||
  t[11] !== E ||
  t[12] !== D ||
  t[13] !== A
    ? ((M = (0, Y.jsx)(r, {
        color: w,
        size: E,
        uniform: D,
        type: `button`,
        disabled: o,
        "aria-label": _,
        children: A,
      })),
      (t[8] = _),
      (t[9] = o),
      (t[10] = w),
      (t[11] = E),
      (t[12] = D),
      (t[13] = A),
      (t[14] = M))
    : (M = t[14]);
  let F;
  t[15] !== _ || t[16] !== x || t[17] !== M
    ? ((F = (0, Y.jsx)(g, {
        asChild: !0,
        children: (0, Y.jsx)(f, {
          cloneCustomTrigger: !0,
          triggerPopupOpen: x,
          tooltipContent: _,
          children: M,
        }),
      })),
      (t[15] = _),
      (t[16] = x),
      (t[17] = M),
      (t[18] = F))
    : (F = t[18]);
  let I = d ? `start` : `end`,
    L;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, Y.jsx)(b, {
        className: `px-2 py-1 text-sm text-default select-none`,
        children: (0, Y.jsx)(i, {
          id: `codex.remoteHostColorPicker.title`,
          defaultMessage: `Connection color`,
          description: `Title above preset colors for a remote connection`,
        }),
      })),
      (t[19] = L))
    : (L = t[19]);
  let B;
  t[20] === a ? (B = t[21]) : ((B = z(a) ?? void 0), (t[20] = a), (t[21] = B));
  let H;
  t[22] === p
    ? (H = t[23])
    : ((H = p.formatMessage({
        id: `codex.remoteHostColorPicker.colors`,
        defaultMessage: `Connection colors`,
        description: `Accessible label for remote connection color presets`,
      })),
      (t[22] = p),
      (t[23] = H));
  let U;
  t[24] === l
    ? (U = t[25])
    : ((U = (e) => {
        (l(j(e)), C(!1));
      }),
      (t[24] = l),
      (t[25] = U));
  let W;
  t[26] !== y || t[27] !== B || t[28] !== H || t[29] !== U
    ? ((W = (0, Y.jsx)(V, {
        color: B,
        defaultSwatchColor: y,
        groupAriaLabel: H,
        onColorChange: U,
      })),
      (t[26] = y),
      (t[27] = B),
      (t[28] = H),
      (t[29] = U),
      (t[30] = W))
    : (W = t[30]);
  let G;
  t[31] !== I || t[32] !== W
    ? ((G = (0, Y.jsxs)(S, {
        align: I,
        size: `content`,
        sideOffset: 6,
        className: `gap-1 p-2`,
        children: [L, W],
      })),
      (t[31] = I),
      (t[32] = W),
      (t[33] = G))
    : (G = t[33]);
  let K;
  return (
    t[34] !== x || t[35] !== G || t[36] !== F
      ? ((K = (0, Y.jsxs)(T, {
          modal: !0,
          open: x,
          onOpenChange: C,
          children: [F, G],
        })),
        (t[34] = x),
        (t[35] = G),
        (t[36] = F),
        (t[37] = K))
      : (K = t[37]),
    K
  );
}
var q, J, Y;
function X() {
  return (X = e(() => {
    ((q = C()),
      y(),
      (J = _()),
      a(),
      o(),
      E(),
      x(),
      s(),
      F(),
      B(),
      M(),
      O(),
      (Y = v()));
  }))();
}
function Z(e) {
  let a = (0, oe.c)(73),
    {
      open: o,
      mode: s,
      draft: u,
      existingConnections: f,
      editingHostId: p,
      color: h,
      onOpenChange: g,
      onSubmit: _,
      isSaving: v,
    } = e,
    y = c(),
    [b, x] = (0, se.useState)(),
    S = s === `edit` && u.targetKind === `alias`,
    C;
  a[0] !== p || a[1] !== f
    ? ((C = (e) => {
        let t = W({ draft: e, existingConnections: f, editingHostId: p });
        if (t.length !== 0) return t;
      }),
      (a[0] = p),
      (a[1] = f),
      (a[2] = C))
    : (C = a[2]);
  let w = C,
    T;
  a[3] === w
    ? (T = a[4])
    : ((T = {
        onChange: (e) => {
          let { value: t } = e;
          return w(t);
        },
        onSubmit: (e) => {
          let { value: t } = e;
          return w(t);
        },
      }),
      (a[3] = w),
      (a[4] = T));
  let E;
  a[5] !== b || a[6] !== v || a[7] !== _
    ? ((E = (e) => {
        let { value: t } = e;
        v || _(t, b);
      }),
      (a[5] = b),
      (a[6] = v),
      (a[7] = _),
      (a[8] = E))
    : (E = a[8]);
  let D;
  a[9] !== u || a[10] !== T || a[11] !== E
    ? ((D = { defaultValues: u, validators: T, onSubmit: E }),
      (a[9] = u),
      (a[10] = T),
      (a[11] = E),
      (a[12] = D))
    : (D = a[12]);
  let O = H(D),
    k;
  a[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, $.jsx)(i, {
        id: `settings.remoteConnections.dialog.close`,
        defaultMessage: `Close`,
        description: `Accessible label for closing the remote connection editor dialog`,
      })),
      (a[13] = k))
    : (k = a[13]);
  let A = s === `add` ? `default` : `compact`,
    j;
  a[14] === O
    ? (j = a[15])
    : ((j = (e) => {
        (e.preventDefault(), O.handleSubmit());
      }),
      (a[14] = O),
      (a[15] = j));
  let M;
  a[16] === s
    ? (M = a[17])
    : ((M = (0, $.jsx)(n, {
        children: (0, $.jsx)(t, {
          title: (0, $.jsx)(ee, {
            children:
              s === `add`
                ? (0, $.jsx)(i, {
                    id: `settings.remoteConnections.dialog.addTitle`,
                    defaultMessage: `Add SSH connection`,
                    description: `Title for add remote connection dialog`,
                  })
                : (0, $.jsx)(i, {
                    id: `settings.remoteConnections.dialog.editTitle`,
                    defaultMessage: `Edit connection`,
                    description: `Title for edit remote connection dialog`,
                  }),
          }),
        }),
      })),
      (a[16] = s),
      (a[17] = M));
  let N;
  a[18] === v
    ? (N = a[19])
    : ((N = (e) =>
        v || e.submissionAttempts === 0
          ? []
          : (e.errorMap.onChange ?? e.errorMap.onSubmit ?? [])),
      (a[18] = v),
      (a[19] = N));
  let P;
  a[20] !== O.Subscribe || a[21] !== N
    ? ((P = (0, $.jsx)(O.Subscribe, { selector: N, children: re })),
      (a[20] = O.Subscribe),
      (a[21] = N),
      (a[22] = P))
    : (P = a[22]);
  let F;
  a[23] !== h ||
  a[24] !== u ||
  a[25] !== b ||
  a[26] !== p ||
  a[27] !== v ||
  a[28] !== s
    ? ((F = (e) => {
        let t = (0, $.jsx)(i, {
          id: `settings.remoteConnections.dialog.field.displayName`,
          defaultMessage: `Display name`,
          description: `Label for display name field in remote connection editor dialog`,
        });
        return s === `add` || p != null
          ? (0, $.jsxs)(`div`, {
              children: [
                (0, $.jsx)(`label`, {
                  htmlFor: `remote-connection-display-name`,
                  className:
                    s === `add`
                      ? `mb-1 block text-xs font-medium text-default select-none`
                      : `sr-only`,
                  children: t,
                }),
                (0, $.jsx)(I, {
                  variant: `segmented`,
                  leadingControl: (0, $.jsx)(te, {
                    hostId: u.hostId,
                    color: b === void 0 ? h : b,
                    disabled: v,
                    embedded: !0,
                    onChange: x,
                  }),
                  id: `remote-connection-display-name`,
                  autoFocus: s === `add`,
                  value: e.state.value,
                  onChange: (t) => e.handleChange(t.target.value),
                  onBlur: e.handleBlur,
                  disabled: v,
                }),
              ],
            })
          : (0, $.jsx)(ie, {
              label: t,
              value: e.state.value,
              onChange: e.handleChange,
              onBlur: e.handleBlur,
              disabled: v,
            });
      }),
      (a[23] = h),
      (a[24] = u),
      (a[25] = b),
      (a[26] = p),
      (a[27] = v),
      (a[28] = s),
      (a[29] = F))
    : (F = a[29]);
  let R;
  a[30] !== O.Field || a[31] !== F
    ? ((R = (0, $.jsx)(O.Field, { name: `displayName`, children: F })),
      (a[30] = O.Field),
      (a[31] = F),
      (a[32] = R))
    : (R = a[32]);
  let z;
  a[33] !== y || a[34] !== S || a[35] !== v
    ? ((z = (e) =>
        (0, $.jsx)(ie, {
          label: S
            ? (0, $.jsx)(i, {
                id: `settings.remoteConnections.dialog.field.alias`,
                defaultMessage: `Alias`,
                description: `Label for SSH alias field in remote connection editor dialog`,
              })
            : (0, $.jsx)(i, {
                id: `settings.remoteConnections.dialog.field.sshHost`,
                defaultMessage: `Hostname`,
                description: `Label for SSH target field in remote connection editor dialog`,
              }),
          placeholder: S
            ? void 0
            : y.formatMessage({
                id: `settings.remoteConnections.dialog.field.sshHost.placeholder`,
                defaultMessage: `host.com or user@host.com`,
                description: `Placeholder for SSH target field in remote connection editor dialog`,
              }),
          value: e.state.value,
          onChange: e.handleChange,
          onBlur: e.handleBlur,
          disabled: v || S,
        })),
      (a[33] = y),
      (a[34] = S),
      (a[35] = v),
      (a[36] = z))
    : (z = a[36]);
  let B;
  a[37] !== O.Field || a[38] !== z
    ? ((B = (0, $.jsx)(O.Field, { name: `sshHost`, children: z })),
      (a[37] = O.Field),
      (a[38] = z),
      (a[39] = B))
    : (B = a[39]);
  let V;
  a[40] !== O.Field ||
  a[41] !== O.Subscribe ||
  a[42] !== y ||
  a[43] !== S ||
  a[44] !== v
    ? ((V = S
        ? null
        : (0, $.jsxs)($.Fragment, {
            children: [
              (0, $.jsx)(O.Field, {
                name: `sshPort`,
                children: (e) =>
                  (0, $.jsx)(ie, {
                    label: (0, $.jsxs)($.Fragment, {
                      children: [
                        (0, $.jsx)(i, {
                          id: `settings.remoteConnections.dialog.field.sshPort`,
                          defaultMessage: `SSH port`,
                          description: `Label for SSH port field in remote connection editor dialog`,
                        }),
                        ` `,
                        (0, $.jsx)(`span`, {
                          className: `font-normal text-secondary`,
                          children: (0, $.jsx)(i, {
                            id: `settings.remoteConnections.dialog.field.optional`,
                            defaultMessage: `(optional)`,
                            description: `Marker shown next to optional fields in the remote connection editor dialog`,
                          }),
                        }),
                      ],
                    }),
                    value: e.state.value,
                    onChange: e.handleChange,
                    onBlur: e.handleBlur,
                    disabled: v,
                  }),
              }),
              (0, $.jsx)(O.Field, {
                name: `authMode`,
                children: (e) =>
                  (0, $.jsx)(L, {
                    ariaLabel: y.formatMessage({
                      id: `settings.remoteConnections.dialog.authMode.ariaLabel`,
                      defaultMessage: `SSH authentication method`,
                      description: `Accessible label for choosing the SSH authentication method in the remote connection editor dialog`,
                    }),
                    fullWidth: !0,
                    options: [
                      {
                        id: `none`,
                        disabled: v,
                        label: (0, $.jsx)(i, {
                          id: `settings.remoteConnections.dialog.authMode.none`,
                          defaultMessage: `No Auth`,
                          description: `Option label for using no explicit SSH identity file`,
                        }),
                      },
                      {
                        id: `identity`,
                        disabled: v,
                        label: (0, $.jsx)(i, {
                          id: `settings.remoteConnections.dialog.authMode.identity`,
                          defaultMessage: `Identity`,
                          description: `Option label for using an SSH identity file`,
                        }),
                      },
                    ],
                    selectedId: e.state.value,
                    onSelect: e.handleChange,
                  }),
              }),
              (0, $.jsx)(O.Subscribe, {
                selector: ne,
                children: (e) =>
                  e === `identity`
                    ? (0, $.jsx)(O.Field, {
                        name: `identity`,
                        children: (e) =>
                          (0, $.jsx)(ie, {
                            label: (0, $.jsx)(i, {
                              id: `settings.remoteConnections.dialog.field.identity`,
                              defaultMessage: `Identity file path`,
                              description: `Label for required identity file path field in remote connection editor dialog`,
                            }),
                            value: e.state.value,
                            onChange: e.handleChange,
                            onBlur: e.handleBlur,
                            disabled: v,
                          }),
                      })
                    : null,
              }),
            ],
          })),
      (a[40] = O.Field),
      (a[41] = O.Subscribe),
      (a[42] = y),
      (a[43] = S),
      (a[44] = v),
      (a[45] = V))
    : (V = a[45]);
  let U;
  a[46] !== R || a[47] !== B || a[48] !== V
    ? ((U = (0, $.jsx)(n, {
        children: (0, $.jsxs)(`div`, {
          className: `grid grid-cols-1 gap-4`,
          children: [R, B, V],
        }),
      })),
      (a[46] = R),
      (a[47] = B),
      (a[48] = V),
      (a[49] = U))
    : (U = a[49]);
  let G;
  a[50] === g ? (G = a[51]) : ((G = () => g(!1)), (a[50] = g), (a[51] = G));
  let K;
  a[52] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = (0, $.jsx)(i, {
        id: `settings.remoteConnections.dialog.cancel`,
        defaultMessage: `Cancel`,
        description: `Cancel button for remote connection editor dialog`,
      })),
      (a[52] = K))
    : (K = a[52]);
  let q;
  a[53] !== v || a[54] !== G
    ? ((q = (0, $.jsx)(r, {
        color: `ghost`,
        type: `button`,
        disabled: v,
        onClick: G,
        children: K,
      })),
      (a[53] = v),
      (a[54] = G),
      (a[55] = q))
    : (q = a[55]);
  let J;
  a[56] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((J = (0, $.jsx)(i, {
        id: `settings.remoteConnections.dialog.apply`,
        defaultMessage: `Save`,
        description: `Save button for remote connection editor dialog`,
      })),
      (a[56] = J))
    : (J = a[56]);
  let Y;
  a[57] === v
    ? (Y = a[58])
    : ((Y = (0, $.jsx)(r, {
        color: `primary`,
        type: `submit`,
        loading: v,
        children: J,
      })),
      (a[57] = v),
      (a[58] = Y));
  let X;
  a[59] !== q || a[60] !== Y
    ? ((X = (0, $.jsx)(n, {
        className: `pt-4`,
        children: (0, $.jsxs)(d, { children: [q, Y] }),
      })),
      (a[59] = q),
      (a[60] = Y),
      (a[61] = X))
    : (X = a[61]);
  let Z;
  a[62] !== P || a[63] !== U || a[64] !== X || a[65] !== j || a[66] !== M
    ? ((Z = (0, $.jsxs)(l, {
        as: `form`,
        onSubmit: j,
        children: [M, P, U, X],
      })),
      (a[62] = P),
      (a[63] = U),
      (a[64] = X),
      (a[65] = j),
      (a[66] = M),
      (a[67] = Z))
    : (Z = a[67]);
  let Q;
  return (
    a[68] !== g || a[69] !== o || a[70] !== Z || a[71] !== A
      ? ((Q = (0, $.jsx)(m, {
          open: o,
          onOpenChange: g,
          dialogCloseLabel: k,
          size: A,
          children: Z,
        })),
        (a[68] = g),
        (a[69] = o),
        (a[70] = Z),
        (a[71] = A),
        (a[72] = Q))
      : (Q = a[72]),
    Q
  );
}
function ne(e) {
  return e.values.authMode;
}
function re(e) {
  return e.length > 0
    ? (0, $.jsx)(n, {
        children: (0, $.jsx)(`div`, {
          className: `rounded-md border p-2 text-sm text-danger`,
          children: e.map(Q),
        }),
      })
    : null;
}
function Q(e) {
  return (0, $.jsx)(`div`, { children: ae(e) }, e);
}
function ie(e) {
  let t = (0, oe.c)(16),
    {
      label: n,
      description: r,
      value: i,
      placeholder: a,
      onChange: o,
      onBlur: s,
      disabled: c,
    } = e,
    l = c !== void 0 && c,
    u;
  t[0] === n
    ? (u = t[1])
    : ((u = (0, $.jsx)(`span`, {
        className: `text-xs font-medium text-default`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = u));
  let d;
  t[2] === o
    ? (d = t[3])
    : ((d = (e) => o(e.target.value)), (t[2] = o), (t[3] = d));
  let f;
  t[4] !== l || t[5] !== s || t[6] !== a || t[7] !== d || t[8] !== i
    ? ((f = (0, $.jsx)(I, {
        value: i,
        disabled: l,
        onChange: d,
        onBlur: s,
        placeholder: a,
      })),
      (t[4] = l),
      (t[5] = s),
      (t[6] = a),
      (t[7] = d),
      (t[8] = i),
      (t[9] = f))
    : (f = t[9]);
  let p;
  t[10] === r
    ? (p = t[11])
    : ((p = r
        ? (0, $.jsx)(`span`, {
            className: `text-xs text-secondary`,
            children: r,
          })
        : null),
      (t[10] = r),
      (t[11] = p));
  let m;
  return (
    t[12] !== u || t[13] !== f || t[14] !== p
      ? ((m = (0, $.jsxs)(`label`, {
          className: `flex flex-col gap-1`,
          children: [u, f, p],
        })),
        (t[12] = u),
        (t[13] = f),
        (t[14] = p),
        (t[15] = m))
      : (m = t[15]),
    m
  );
}
function ae(e) {
  switch (e) {
    case `displayNameRequired`:
      return (0, $.jsx)(i, {
        id: `settings.remoteConnections.dialog.field.displayName.error`,
        defaultMessage: `Display name is required`,
        description: `Error message for display name field in remote connection editor dialog`,
      });
    case `sshHostRequired`:
      return (0, $.jsx)(i, {
        id: `settings.remoteConnections.dialog.field.sshHost.error`,
        defaultMessage: `Hostname is required`,
        description: `Error message for SSH target field in remote connection editor dialog`,
      });
    case `sshPortInteger`:
      return (0, $.jsx)(i, {
        id: `settings.remoteConnections.dialog.field.sshPort.intError`,
        defaultMessage: `SSH port must be an integer`,
        description: `Error message for SSH port field when the input is not an integer`,
      });
    case `sshPortRange`:
      return (0, $.jsx)(i, {
        id: `settings.remoteConnections.dialog.field.sshPort.rangeError`,
        defaultMessage: `SSH port must be between 1 and 65535`,
        description: `Error message for SSH port field when the input is not between 1 and 65535`,
      });
    case `identityRequired`:
      return (0, $.jsx)(i, {
        id: `settings.remoteConnections.dialog.field.identity.error`,
        defaultMessage: `Identity file path is required`,
        description: `Error message for identity file path field in remote connection editor dialog`,
      });
    case `duplicateDisplayName`:
      return (0, $.jsx)(i, {
        id: `settings.remoteConnections.dialog.field.displayName.duplicateError`,
        defaultMessage: `A connection with this display name already exists`,
        description: `Error message for duplicate display name in the remote connection editor dialog`,
      });
  }
}
var oe, se, $;
function ce() {
  return (ce = e(() => {
    ((oe = C()),
      U(),
      (se = _()),
      a(),
      o(),
      w(),
      p(),
      D(),
      A(),
      G(),
      X(),
      ($ = v()));
  }))();
}
export { X as i, ce as n, K as r, Z as t };
//# sourceMappingURL=remote-connection-editor-dialog-e4bc20b90601.js.map
