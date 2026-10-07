import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as ee,
  Ejt as n,
  GJt as te,
  GS as ne,
  KJt as r,
  KS as i,
  ME as re,
  Nin as a,
  Oin as o,
  PE as s,
  Rin as ie,
  US as ae,
  WS as oe,
  YS as c,
  ZRt as l,
  ZS as se,
  _7t as ce,
  cfn as u,
  ckt as le,
  eC as ue,
  eln as d,
  f7t as f,
  ikt as p,
  kjt as de,
  m7t as fe,
  mkt as m,
  nMt as h,
  oMt as g,
  sfn as pe,
  tC as me,
  y7t as _,
} from "./app-shared-122c56612a72.js";
import {
  CN as he,
  DN as ge,
  Dpn as _e,
  FN as v,
  KSn as ve,
  ON as ye,
  Opn as y,
  Yln as b,
  _Xt as be,
  gXt as x,
  qln as xe,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as Se,
  n as Ce,
  o as S,
  r as we,
  t as Te,
} from "./data-d2f59844a463.js";
function C(e) {
  let n = (0, w.c)(72),
    {
      accountId: r,
      action: o,
      metadata: s,
      onClose: c,
      projectId: l,
      title: u,
      userId: d,
    } = e,
    f = fe(te),
    m = ie(),
    g = (0, T.useId)(),
    pe = _(p),
    me = _(le),
    v = _(Ce) === `ready` && r === pe && d === me,
    y = (0, T.useEffectEvent)(c),
    b;
  n[0] !== y || n[1] !== v
    ? ((b = () => {
        v || y();
      }),
      (n[0] = y),
      (n[1] = v),
      (n[2] = b))
    : (b = n[2]);
  let x;
  (n[3] === v ? (x = n[4]) : ((x = [v]), (n[3] = v), (n[4] = x)),
    (0, T.useEffect)(b, x));
  let [S, Te] = (0, T.useState)(u),
    [C, D] = (0, T.useState)(!1),
    [O, k] = (0, T.useState)(!1),
    { data: A } = ce(_e, l),
    j = be(),
    M;
  n[5] === s.save_id
    ? (M = n[6])
    : ((M = s.save_id?.trim()), (n[5] = s.save_id), (n[6] = M));
  let N = M,
    P;
  n[7] === S ? (P = n[8]) : ((P = S.trim()), (n[7] = S), (n[8] = P));
  let F = P,
    I;
  n[9] !== o ||
  n[10] !== v ||
  n[11] !== O ||
  n[12] !== A?.gizmo ||
  n[13] !== j ||
  n[14] !== N ||
  n[15] !== u ||
  n[16] !== F
    ? ((I =
        !O &&
        v &&
        !!N &&
        ve(A?.gizmo.current_user_permission?.can_write, j) &&
        (o === `delete` ||
          (F.length > 0 && F.length <= 200 && F !== u.trim()))),
      (n[9] = o),
      (n[10] = v),
      (n[11] = O),
      (n[12] = A?.gizmo),
      (n[13] = j),
      (n[14] = N),
      (n[15] = u),
      (n[16] = F),
      (n[17] = I))
    : (I = n[17]);
  let L = I;
  if (!v) return null;
  let R = !O,
    z;
  n[18] !== O || n[19] !== c
    ? ((z = (e) => {
        !e && !O && c();
      }),
      (n[18] = O),
      (n[19] = c),
      (n[20] = z))
    : (z = n[20]);
  let B;
  n[21] !== r ||
  n[22] !== o ||
  n[23] !== L ||
  n[24] !== s ||
  n[25] !== c ||
  n[26] !== l ||
  n[27] !== N ||
  n[28] !== f ||
  n[29] !== u ||
  n[30] !== F ||
  n[31] !== d
    ? ((B = (e) => {
        if (
          (e.preventDefault(),
          !L ||
            !N ||
            f.get(Ce) !== `ready` ||
            r !== f.get(p) ||
            d !== f.get(le))
        )
          return;
        (k(!0), D(!1));
        let ee = performance.now(),
          n = Se(f, l, s);
        f.get(we, l)
          .mutateAsync(
            o === `rename`
              ? { type: `rename`, saveId: N, title: F }
              : { type: `delete`, saveId: N },
          )
          .then(() => {
            (o === `rename`
              ? t(f, ge, {
                  ...n,
                  oldTitleLength: h(u.trim().length),
                  newTitleLength: h(F.length),
                  userE2eLatencyMs: h(Math.round(performance.now() - ee)),
                })
              : t(f, he, n),
              c());
          })
          .catch((e) => {
            e.name !== `AbortError` &&
              (o === `rename` &&
                t(f, ye, {
                  ...n,
                  errorType: e instanceof de ? String(e.status) : `unknown`,
                }),
              D(!0),
              k(!1));
          });
      }),
      (n[21] = r),
      (n[22] = o),
      (n[23] = L),
      (n[24] = s),
      (n[25] = c),
      (n[26] = l),
      (n[27] = N),
      (n[28] = f),
      (n[29] = u),
      (n[30] = F),
      (n[31] = d),
      (n[32] = B))
    : (B = n[32]);
  let V;
  n[33] !== o || n[34] !== u
    ? ((V = (0, E.jsx)(ue, {
        children:
          o === `rename`
            ? (0, E.jsx)(a, {
                id: `chatgptProjectSaves.renameTitle`,
                defaultMessage: `Rename`,
                description: `Dialog title for renaming a response saved to a ChatGPT project`,
              })
            : (0, E.jsx)(a, {
                id: `chatgptProjectSaves.removeTitle`,
                defaultMessage: `Remove "{title}"?`,
                description: `Confirmation title before removing a saved response from a shared ChatGPT project`,
                values: { title: u },
              }),
      })),
      (n[33] = o),
      (n[34] = u),
      (n[35] = V))
    : (V = n[35]);
  let H;
  n[36] === o
    ? (H = n[37])
    : ((H =
        o === `delete`
          ? (0, E.jsx)(ee, {
              children: (0, E.jsx)(a, {
                id: `chatgptProjectSaves.removeDescription`,
                defaultMessage: `<bold>This removes this saved message from the project for everyone.</bold> It can be saved to the project again later.`,
                description: `Warning before removing a response from a shared ChatGPT project. The bold phrase emphasizes that every collaborator loses this source.`,
                values: { bold: De },
              }),
            })
          : void 0),
      (n[36] = o),
      (n[37] = H));
  let U;
  n[38] !== H || n[39] !== V
    ? ((U = (0, E.jsx)(i, {
        children: (0, E.jsx)(ne, { title: V, subtitle: H }),
      })),
      (n[38] = H),
      (n[39] = V),
      (n[40] = U))
    : (U = n[40]);
  let W;
  n[41] !== o ||
  n[42] !== C ||
  n[43] !== m ||
  n[44] !== O ||
  n[45] !== S ||
  n[46] !== g ||
  n[47] !== F
    ? ((W =
        o === `rename` || C
          ? (0, E.jsxs)(i, {
              className: `gap-2`,
              children: [
                o === `rename`
                  ? (0, E.jsx)(xe, {
                      autoFocus: !0,
                      "aria-describedby": F.length === 0 ? g : void 0,
                      "aria-invalid": F.length === 0,
                      "aria-label": m.formatMessage({
                        id: `chatgptProjectSaves.nameLabel`,
                        defaultMessage: `Save name`,
                        description: `Accessible label for the title input when renaming a saved project response`,
                      }),
                      disabled: O,
                      maxLength: 200,
                      placeholder: m.formatMessage({
                        id: `chatgptProjectSaves.namePlaceholder`,
                        defaultMessage: `Enter a save name`,
                        description: `Placeholder in the text field for renaming a response saved to a ChatGPT project`,
                      }),
                      value: S,
                      onChange: (e) => Te(e.target.value),
                      onFocus: Ee,
                    })
                  : null,
                o === `rename` && F.length === 0
                  ? (0, E.jsx)(`p`, {
                      id: g,
                      className: `text-sm text-danger`,
                      role: `alert`,
                      children: (0, E.jsx)(a, {
                        id: `chatgptProjectSaves.nameEmpty`,
                        defaultMessage: `Save name cannot be empty`,
                        description: `Inline validation in the saved-response rename dialog when the user clears the name or enters only spaces`,
                      }),
                    })
                  : null,
                C
                  ? (0, E.jsx)(`p`, {
                      className: `text-sm text-danger`,
                      role: `alert`,
                      children: (0, E.jsx)(a, {
                        id: `chatgptProjectSaves.dialogFailed`,
                        defaultMessage: `Couldn't save your changes. Try again`,
                        description: `Inline error after a saved project response could not be renamed or removed; the dialog remains open so the user can retry`,
                      }),
                    })
                  : null,
              ],
            })
          : null),
      (n[41] = o),
      (n[42] = C),
      (n[43] = m),
      (n[44] = O),
      (n[45] = S),
      (n[46] = g),
      (n[47] = F),
      (n[48] = W))
    : (W = n[48]);
  let G;
  n[49] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, E.jsx)(a, {
        id: `chatgptProjectSaves.cancel`,
        defaultMessage: `Cancel`,
        description: `Button canceling a saved project response rename or removal`,
      })),
      (n[49] = G))
    : (G = n[49]);
  let K;
  n[50] !== O || n[51] !== c
    ? ((K = (0, E.jsx)(re, {
        color: `outline`,
        disabled: O,
        type: `button`,
        onClick: c,
        children: G,
      })),
      (n[50] = O),
      (n[51] = c),
      (n[52] = K))
    : (K = n[52]);
  let q = o === `rename` ? `primary` : `danger`,
    J = !L,
    Y;
  n[53] === o
    ? (Y = n[54])
    : ((Y =
        o === `rename`
          ? (0, E.jsx)(a, {
              id: `chatgptProjectSaves.saveName`,
              defaultMessage: `Rename`,
              description: `Button saving the new name of a response saved to a ChatGPT project`,
            })
          : (0, E.jsx)(a, {
              id: `chatgptProjectSaves.confirmRemove`,
              defaultMessage: `Remove`,
              description: `Button confirming removal of a saved response from a shared ChatGPT project`,
            })),
      (n[53] = o),
      (n[54] = Y));
  let X;
  n[55] !== O || n[56] !== q || n[57] !== J || n[58] !== Y
    ? ((X = (0, E.jsx)(re, {
        color: q,
        disabled: J,
        loading: O,
        type: `submit`,
        children: Y,
      })),
      (n[55] = O),
      (n[56] = q),
      (n[57] = J),
      (n[58] = Y),
      (n[59] = X))
    : (X = n[59]);
  let Z;
  n[60] !== K || n[61] !== X
    ? ((Z = (0, E.jsx)(i, { children: (0, E.jsxs)(oe, { children: [K, X] }) })),
      (n[60] = K),
      (n[61] = X),
      (n[62] = Z))
    : (Z = n[62]);
  let Q;
  n[63] !== U || n[64] !== W || n[65] !== Z || n[66] !== B
    ? ((Q = (0, E.jsxs)(ae, { as: `form`, onSubmit: B, children: [U, W, Z] })),
      (n[63] = U),
      (n[64] = W),
      (n[65] = Z),
      (n[66] = B),
      (n[67] = Q))
    : (Q = n[67]);
  let $;
  return (
    n[68] !== Q || n[69] !== R || n[70] !== z
      ? (($ = (0, E.jsx)(se, {
          open: !0,
          showDialogClose: R,
          size: `compact`,
          onOpenChange: z,
          children: Q,
        })),
        (n[68] = Q),
        (n[69] = R),
        (n[70] = z),
        (n[71] = $))
      : ($ = n[71]),
    $
  );
}
function Ee(e) {
  return e.currentTarget.select();
}
function De(e) {
  return (0, E.jsx)(`strong`, { children: e });
}
var w, T, E;
function D() {
  return (D = e(() => {
    ((w = pe()),
      v(),
      g(),
      f(),
      (T = u()),
      o(),
      m(),
      s(),
      me(),
      c(),
      b(),
      l(),
      r(),
      n(),
      y(),
      x(),
      S(),
      Te(),
      (E = d()));
  }))();
}
D();
export { C as ProjectSaveSourceDialog };
//# sourceMappingURL=source-dialogs-14f4927e6c4b.js.map
