import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as ee,
  $k as te,
  GJt as t,
  GS as ne,
  KJt as n,
  KS as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  QT as re,
  Rin as ie,
  US as ae,
  WS as oe,
  XT as se,
  YS as ce,
  ZS as le,
  cfn as c,
  d8 as ue,
  eA as l,
  eC as de,
  eln as u,
  f7t as d,
  ikt as fe,
  lkt as pe,
  m7t as me,
  mkt as f,
  p8 as he,
  sfn as p,
  tC as m,
  vtt as h,
} from "./app-shared-122c56612a72.js";
import {
  Yln as ge,
  _K as _e,
  qln as ve,
  vK as g,
} from "./app-initial-69cd8dbddec5.js";
import { i as ye, n as _, r as be, t as xe } from "./targets-222c5a7fe1bd.js";
import { n as Se, r as Ce } from "./validation-message-dabbd316d1ac.js";
function v(e) {
  let n = (0, Te.c)(99),
    {
      accountId: o,
      userId: s,
      initialNamespace: re,
      initialName: ce,
      initialValue: c,
      valueReadFailed: l,
      secret: u,
      deleting: d,
      onClose: f,
    } = e,
    p = me(t),
    m = ie(),
    [h, ge] = (0, y.useState)(re),
    [g, ye] = (0, y.useState)(u?.env_var ?? ce ?? ``),
    [_, Ce] = (0, y.useState)(!1),
    [v, Ee] = (0, y.useState)(!1),
    x;
  n[0] === u?.target
    ? (x = n[1])
    : ((x = u?.target ?? { type: `all_environment_configs` }),
      (n[0] = u?.target),
      (n[1] = x));
  let [S, De] = (0, y.useState)(x),
    [C, Oe] = (0, y.useState)(!1),
    [w, T] = (0, y.useState)(null),
    E;
  n[2] !== m || n[3] !== _
    ? ((E = _
        ? m.formatMessage({
            id: `personalVault.hideValue`,
            defaultMessage: `Hide value`,
            description: `Accessible label for the button that masks the personal secret value being entered`,
          })
        : m.formatMessage({
            id: `personalVault.showValue`,
            defaultMessage: `Show value`,
            description: `Accessible label for the button that reveals the personal secret value being entered`,
          })),
      (n[2] = m),
      (n[3] = _),
      (n[4] = E))
    : (E = n[4]);
  let D = E,
    O = S.type === `all_environment_configs` || S.ids.length > 0,
    k;
  n[5] === g ? (k = n[6]) : ((k = _e(g)), (n[5] = g), (n[6] = k));
  let A = k === `reserved-key`,
    j;
  n[7] !== o || n[8] !== p || n[9] !== s
    ? ((j = () => p.get(fe) === o && p.get(pe) === s),
      (n[7] = o),
      (n[8] = p),
      (n[9] = s),
      (n[10] = j))
    : (j = n[10]);
  let M = j,
    N;
  n[11] !== o ||
  n[12] !== d ||
  n[13] !== g ||
  n[14] !== v ||
  n[15] !== c ||
  n[16] !== M ||
  n[17] !== A ||
  n[18] !== h ||
  n[19] !== f ||
  n[20] !== C ||
  n[21] !== u ||
  n[22] !== S ||
  n[23] !== s ||
  n[24] !== O
    ? ((N = async function (e) {
        if ((e.preventDefault(), C || !M() || (!d && (!O || A)))) return;
        let ee = e.currentTarget,
          t = new FormData(ee).get(`value`),
          ne = te?.environmentConfigs;
        if (ne == null) {
          T(`permission`);
          return;
        }
        let n;
        if (d && u != null)
          n = {
            accountId: o,
            userId: s,
            method: `DELETE`,
            body: { namespace: h, ids: [u.id] },
          };
        else {
          if (typeof t != `string` || (u == null && t.length === 0)) return;
          n = {
            accountId: o,
            userId: s,
            method: `POST`,
            body: {
              namespace: h,
              secrets: [
                u == null
                  ? { name: g, env_var: g, target: S, value: t }
                  : {
                      id: u.id,
                      name: u.name,
                      env_var: g,
                      target: S,
                      value: t.length > 0 && (c == null || v) ? t : void 0,
                    },
              ],
            },
          };
        }
        (Oe(!0), T(null));
        let r = await ne.requestPersonalSecrets(n).catch(we);
        if ((Oe(!1), !M() || !ee.isConnected)) return;
        let i =
          r?.ok && !(`next_cursor` in r.data) ? r.data.secrets[0] : void 0;
        if (
          r?.ok &&
          r.data.secrets.length === 1 &&
          i?.id != null &&
          i.error == null
        ) {
          f(h, {
            id: i.id,
            name: i.name,
            env_var: i.env_var ?? g,
            target: i.target ?? S,
          });
          return;
        }
        r != null && !r.ok && (r.error === `authentication` || r.status === 403)
          ? T(`permission`)
          : T(d ? `delete` : `save`);
      }),
      (n[11] = o),
      (n[12] = d),
      (n[13] = g),
      (n[14] = v),
      (n[15] = c),
      (n[16] = M),
      (n[17] = A),
      (n[18] = h),
      (n[19] = f),
      (n[20] = C),
      (n[21] = u),
      (n[22] = S),
      (n[23] = s),
      (n[24] = O),
      (n[25] = N))
    : (N = n[25]);
  let ke = N,
    P;
  n[26] !== h || n[27] !== f || n[28] !== C
    ? ((P = (e) => {
        !e && !C && f(h);
      }),
      (n[26] = h),
      (n[27] = f),
      (n[28] = C),
      (n[29] = P))
    : (P = n[29]);
  let F;
  n[30] === ke
    ? (F = n[31])
    : ((F = (e) => void ke(e)), (n[30] = ke), (n[31] = F));
  let I;
  n[32] !== d || n[33] !== u?.env_var || n[34] !== u?.name
    ? ((I = d
        ? (0, b.jsx)(a, {
            id: `personalVault.deleteTitle`,
            defaultMessage: `Delete {key}?`,
            description: `Confirm deletion of a personal secret`,
            values: { key: u?.env_var ?? u?.name },
          })
        : null),
      (n[32] = d),
      (n[33] = u?.env_var),
      (n[34] = u?.name),
      (n[35] = I))
    : (I = n[35]);
  let L;
  n[36] !== d || n[37] !== u
    ? ((L =
        !d && u == null
          ? (0, b.jsx)(a, {
              id: `personalVault.addEntryTitle`,
              defaultMessage: `Add to personal vault`,
              description: `Dialog title for adding an environment variable or network secret to the personal vault`,
            })
          : null),
      (n[36] = d),
      (n[37] = u),
      (n[38] = L))
    : (L = n[38]);
  let R;
  n[39] !== d || n[40] !== h || n[41] !== u
    ? ((R =
        !d &&
        u != null &&
        (h === `not_sensitive`
          ? (0, b.jsx)(a, {
              id: `personalVault.editVariable`,
              defaultMessage: `Edit variable`,
              description: `Dialog title for editing a personal environment variable`,
            })
          : (0, b.jsx)(a, {
              id: `personalVault.editTitle`,
              defaultMessage: `Edit network secret`,
              description: `Dialog title for editing a personal secret`,
            }))),
      (n[39] = d),
      (n[40] = h),
      (n[41] = u),
      (n[42] = R))
    : (R = n[42]);
  let z;
  n[43] !== R || n[44] !== I || n[45] !== L
    ? ((z = (0, b.jsxs)(de, { children: [I, L, R] })),
      (n[43] = R),
      (n[44] = I),
      (n[45] = L),
      (n[46] = z))
    : (z = n[46]);
  let B;
  n[47] === d
    ? (B = n[48])
    : ((B = d
        ? (0, b.jsx)(a, {
            id: `personalVault.deleteDescription`,
            defaultMessage: `New tasks will no longer be able to use this value`,
            description: `Explains the effect of deleting a personal vault entry`,
          })
        : null),
      (n[47] = d),
      (n[48] = B));
  let V;
  n[49] !== d || n[50] !== h
    ? ((V =
        !d &&
        (h === `not_sensitive`
          ? (0, b.jsx)(a, {
              id: `personalVault.variableFormDescription`,
              defaultMessage: `Only your tasks can use this variable where the environment requests its key. Its value is visible to the task.`,
              description: `Personal environment variables match the executing user's requirements and are delivered as plaintext`,
            })
          : (0, b.jsx)(a, {
              id: `personalVault.formDescription`,
              defaultMessage: `Your tasks use a placeholder for this secret. Its value is sent only to domains allowed by the environment.`,
              description: `Personal network secrets match the executing user's requirements and use the environment's allowed domains`,
            }))),
      (n[49] = d),
      (n[50] = h),
      (n[51] = V))
    : (V = n[51]);
  let H;
  n[52] !== B || n[53] !== V
    ? ((H = (0, b.jsxs)(ee, { className: `contents`, children: [B, V] })),
      (n[52] = B),
      (n[53] = V),
      (n[54] = H))
    : (H = n[54]);
  let U;
  n[55] !== z || n[56] !== H
    ? ((U = (0, b.jsx)(r, {
        children: (0, b.jsx)(ne, { title: z, subtitle: H }),
      })),
      (n[55] = z),
      (n[56] = H),
      (n[57] = U))
    : (U = n[57]);
  let W;
  n[58] !== d ||
  n[59] !== g ||
  n[60] !== v ||
  n[61] !== c ||
  n[62] !== A ||
  n[63] !== h ||
  n[64] !== C ||
  n[65] !== u ||
  n[66] !== S ||
  n[67] !== l ||
  n[68] !== D ||
  n[69] !== _
    ? ((W = d
        ? null
        : (0, b.jsx)(r, {
            spacing: `large`,
            children: (0, b.jsxs)(`div`, {
              className: `flex flex-col gap-4`,
              children: [
                (0, b.jsx)(`p`, {
                  className: `text-sm text-secondary select-none`,
                  children: (0, b.jsx)(a, {
                    id: `personalVault.savingDescription`,
                    defaultMessage: `Network secret values stay hidden after saving. All entries are optional.`,
                    description: `Guidance in the add and edit personal vault forms: saved network secret values cannot be viewed afterward, while ordinary environment variables can be read when editing. Saving vault entries is optional.`,
                  }),
                }),
                u == null
                  ? (0, b.jsx)(be, {
                      namespace: h,
                      disabled: C,
                      onChange: (e) => {
                        (ge(e), Ce(!1));
                      },
                    })
                  : null,
                (0, b.jsxs)(`div`, {
                  className: `flex flex-col gap-2`,
                  children: [
                    (0, b.jsx)(`label`, {
                      htmlFor: `personal-secret-key`,
                      className: `text-sm select-none`,
                      children: (0, b.jsx)(a, {
                        id: `personalVault.key`,
                        defaultMessage: `Key`,
                        description: `Environment variable name used to match a personal secret`,
                      }),
                    }),
                    (0, b.jsx)(ve, {
                      id: `personal-secret-key`,
                      "aria-invalid": A,
                      "aria-describedby": A
                        ? `personal-secret-key-error`
                        : void 0,
                      autoFocus: !0,
                      autoComplete: `off`,
                      spellCheck: !1,
                      required: !0,
                      pattern: `[A-Za-z_][A-Za-z0-9_]*`,
                      maxLength: 256,
                      value: g,
                      disabled: C,
                      onChange: (e) => ye(e.target.value),
                    }),
                    A
                      ? (0, b.jsx)(`p`, {
                          id: `personal-secret-key-error`,
                          className: `text-sm text-danger`,
                          role: `alert`,
                          children: (0, b.jsx)(Se, { error: `reserved-key` }),
                        })
                      : null,
                  ],
                }),
                (0, b.jsxs)(`div`, {
                  className: `flex flex-col gap-2`,
                  children: [
                    (0, b.jsx)(`label`, {
                      htmlFor: `personal-secret-value`,
                      className: `text-sm select-none`,
                      children: (0, b.jsx)(a, {
                        id: `personalVault.value`,
                        defaultMessage: `Value`,
                        description: `Secure input for a new or replacement personal secret value`,
                      }),
                    }),
                    (0, b.jsx)(ve, {
                      id: `personal-secret-value`,
                      "aria-describedby":
                        u == null ? void 0 : `personal-secret-saved-value`,
                      name: `value`,
                      defaultValue: h === `not_sensitive` ? c : void 0,
                      type: h === `not_sensitive` || _ ? `text` : `password`,
                      placeholder:
                        u != null && h === `sensitive`
                          ? `••••••••••••`
                          : void 0,
                      autoComplete:
                        h === `not_sensitive` ? `off` : `new-password`,
                      spellCheck: !1,
                      required: u == null,
                      disabled: C,
                      onChange: (e) => Ee(e.currentTarget.value.length > 0),
                      trailingControl:
                        h === `sensitive` && (u == null || v)
                          ? (0, b.jsx)(se, {
                              cloneCustomTrigger: !0,
                              tooltipContent: D,
                              children: (0, b.jsx)(i, {
                                "aria-label": D,
                                "aria-controls": `personal-secret-value`,
                                color: `ghost`,
                                size: `inputIcon`,
                                type: `button`,
                                disabled: C || !v,
                                onClick: () => Ce(!_),
                                children: _
                                  ? (0, b.jsx)(he, {})
                                  : (0, b.jsx)(ue, {}),
                              }),
                            })
                          : (0, b.jsx)(b.Fragment, {}),
                    }),
                    u == null
                      ? null
                      : (0, b.jsx)(`p`, {
                          id: `personal-secret-saved-value`,
                          className: `text-sm text-secondary select-none`,
                          children:
                            h === `not_sensitive`
                              ? (0, b.jsx)(a, {
                                  id: `personalVault.keepEnvironmentValue`,
                                  defaultMessage: `Leave unchanged or blank to keep the saved value`,
                                  description: `When editing a personal environment variable, only a new nonempty value replaces the saved value`,
                                })
                              : (0, b.jsx)(a, {
                                  id: `personalVault.keepValue`,
                                  defaultMessage: `Saved value is hidden. Leave blank to keep it.`,
                                  description: `Editing secret metadata does not require reading or replacing the stored value`,
                                }),
                        }),
                  ],
                }),
                l && h === `not_sensitive`
                  ? (0, b.jsx)(`p`, {
                      role: `alert`,
                      children: (0, b.jsx)(a, {
                        id: `personalVault.valueReadFailed`,
                        defaultMessage: `Couldn't load the saved value. You can still enter a replacement or leave it blank to keep it.`,
                        description: `The saved personal environment variable could not be loaded; editing metadata or entering a new value is still possible`,
                      }),
                    })
                  : null,
                (0, b.jsx)(xe, { target: S, disabled: C, onChange: De }),
              ],
            }),
          })),
      (n[58] = d),
      (n[59] = g),
      (n[60] = v),
      (n[61] = c),
      (n[62] = A),
      (n[63] = h),
      (n[64] = C),
      (n[65] = u),
      (n[66] = S),
      (n[67] = l),
      (n[68] = D),
      (n[69] = _),
      (n[70] = W))
    : (W = n[70]);
  let G;
  n[71] === w
    ? (G = n[72])
    : ((G =
        w == null
          ? null
          : (0, b.jsx)(r, {
              spacing: `large`,
              children: (0, b.jsxs)(`p`, {
                role: `alert`,
                className: `text-sm text-danger`,
                children: [
                  w === `permission`
                    ? (0, b.jsx)(a, {
                        id: `personalVault.permissionError`,
                        defaultMessage: `Your account no longer has access. Close this dialog and sign in again.`,
                        description: `A personal vault operation failed authorization`,
                      })
                    : null,
                  w === `delete`
                    ? (0, b.jsx)(a, {
                        id: `personalVault.deleteError`,
                        defaultMessage: `Couldn’t confirm deletion. Retry or close this dialog to reload the vault.`,
                        description: `A personal secret deletion failed or its result was lost`,
                      })
                    : null,
                  w === `save`
                    ? (0, b.jsx)(a, {
                        id: `personalVault.saveError`,
                        defaultMessage: `Couldn’t confirm the save. Check the vault before trying again, and make sure the key does not overlap another secret’s environments.`,
                        description: `A personal secret save failed or its result was lost; never display the backend error or secret value`,
                      })
                    : null,
                ],
              }),
            })),
      (n[71] = w),
      (n[72] = G));
  let K;
  n[73] !== h || n[74] !== f
    ? ((K = () => f(h)), (n[73] = h), (n[74] = f), (n[75] = K))
    : (K = n[75]);
  let q;
  n[76] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, b.jsx)(a, {
        id: `personalVault.cancel`,
        defaultMessage: `Cancel`,
        description: `Close the personal secret dialog without saving`,
      })),
      (n[76] = q))
    : (q = n[76]);
  let J;
  n[77] !== C || n[78] !== K
    ? ((J = (0, b.jsx)(i, {
        color: `secondary`,
        type: `button`,
        disabled: C,
        onClick: K,
        children: q,
      })),
      (n[77] = C),
      (n[78] = K),
      (n[79] = J))
    : (J = n[79]);
  let Ae = d ? `danger` : `primary`,
    je = w === `permission` || (!d && (!O || A)),
    Y;
  n[80] === d
    ? (Y = n[81])
    : ((Y = d
        ? (0, b.jsx)(a, {
            id: `personalVault.delete`,
            defaultMessage: `Delete`,
            description: `Delete a personal secret`,
          })
        : (0, b.jsx)(a, {
            id: `personalVault.save`,
            defaultMessage: `Save`,
            description: `Save a personal secret and its configuration targets`,
          })),
      (n[80] = d),
      (n[81] = Y));
  let X;
  n[82] !== C || n[83] !== Ae || n[84] !== je || n[85] !== Y
    ? ((X = (0, b.jsx)(i, {
        color: Ae,
        type: `submit`,
        loading: C,
        disabled: je,
        children: Y,
      })),
      (n[82] = C),
      (n[83] = Ae),
      (n[84] = je),
      (n[85] = Y),
      (n[86] = X))
    : (X = n[86]);
  let Z;
  n[87] !== J || n[88] !== X
    ? ((Z = (0, b.jsx)(r, {
        spacing: `large`,
        children: (0, b.jsxs)(oe, { expandSingleButton: !1, children: [J, X] }),
      })),
      (n[87] = J),
      (n[88] = X),
      (n[89] = Z))
    : (Z = n[89]);
  let Q;
  n[90] !== U || n[91] !== W || n[92] !== G || n[93] !== Z || n[94] !== F
    ? ((Q = (0, b.jsxs)(ae, {
        as: `form`,
        onSubmit: F,
        size: `viewport`,
        children: [U, W, G, Z],
      })),
      (n[90] = U),
      (n[91] = W),
      (n[92] = G),
      (n[93] = Z),
      (n[94] = F),
      (n[95] = Q))
    : (Q = n[95]);
  let $;
  return (
    n[96] !== Q || n[97] !== P
      ? (($ = (0, b.jsx)(le, { open: !0, onOpenChange: P, children: Q })),
        (n[96] = Q),
        (n[97] = P),
        (n[98] = $))
      : ($ = n[98]),
    $
  );
}
function we() {
  return null;
}
var Te, y, b;
function Ee() {
  return (Ee = e(() => {
    ((Te = p()),
      d(),
      g(),
      (y = c()),
      o(),
      f(),
      s(),
      m(),
      ce(),
      h(),
      ge(),
      re(),
      Ce(),
      l(),
      n(),
      ye(),
      _(),
      (b = u()));
  }))();
}
Ee();
export { v as PersonalSecretDialog };
//# sourceMappingURL=secret-dialog-f352810f69a4.js.map
