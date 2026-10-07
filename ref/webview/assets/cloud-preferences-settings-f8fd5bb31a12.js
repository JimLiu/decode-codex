import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ey as t,
  Fy as n,
  GJt as r,
  KJt as i,
  ME as a,
  Nin as o,
  Ny as s,
  Oin as c,
  PE as l,
  Rin as u,
  Ty as d,
  UPt as f,
  YPt as p,
  cfn as m,
  eln as h,
  f7t as g,
  m7t as _,
  sfn as v,
} from "./app-shared-122c56612a72.js";
import {
  GD as y,
  Ju as b,
  WD as x,
  XS as S,
  Yln as C,
  ZS as w,
  aO as T,
  iO as E,
  qln as D,
  qu as ee,
  rO as O,
  sO as k,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as A,
  i as te,
  n as ne,
  o as re,
  r as j,
  t as ie,
} from "./cloud-preferences-4c392290418b.js";
import { n as M, t as ae } from "./cloud-preferences-error-9dd7693cf22d.js";
function N() {
  let e = (0, L.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, z.jsx)(T, {
          title: (0, z.jsx)(x, { slug: `cloud-settings` }),
          children: (0, z.jsx)(P, {}),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function P() {
  let e = (0, L.c)(94),
    t = _(r),
    n = u(),
    i = A(),
    c = te(),
    l = re(),
    [f, m] = (0, R.useState)(null);
  if (i.isError || c.isError) {
    let t = i.isFetching || c.isFetching,
      n;
    e[0] !== c || e[1] !== i
      ? ((n = () => {
          (i.refetch(), c.refetch());
        }),
        (e[0] = c),
        (e[1] = i),
        (e[2] = n))
      : (n = e[2]);
    let r;
    return (
      e[3] !== t || e[4] !== n
        ? ((r = (0, z.jsx)(ae, { isRetrying: t, onRetry: n })),
          (e[3] = t),
          (e[4] = n),
          (e[5] = r))
        : (r = e[5]),
      r
    );
  }
  if (i.data == null || c.data == null) {
    let t;
    return (
      e[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, z.jsx)(O, {
            children: (0, z.jsx)(o, {
              id: `settings.general.cloudPreferences.loading`,
              defaultMessage: `Loading cloud preferences…`,
              description: `Loading label for cloud preferences`,
            }),
          })),
          (e[6] = t))
        : (t = e[6]),
      t
    );
  }
  let h = i.data,
    g = c.data,
    v = f?.baseline === h.branch_format ? f.value : h.branch_format,
    y,
    b,
    x,
    C,
    w,
    T,
    E,
    k,
    j;
  if (
    e[7] !== v ||
    e[8] !== g.branch_format_max_length ||
    e[9] !== g.branch_format_special_values ||
    e[10] !== n ||
    e[11] !== h.git_diff_mode ||
    e[12] !== t ||
    e[13] !== l
  ) {
    w = ne(v, g.branch_format_max_length, g.branch_format_special_values);
    let r;
    (e[23] !== n || e[24] !== t || e[25] !== l
      ? ((r = (e, r) => {
          l.mutate(e, {
            onSuccess: () => {
              t.get(p).success(r);
            },
            onError: () => {
              t.get(p).danger(
                n.formatMessage({
                  id: `settings.general.cloudPreferences.save.error`,
                  defaultMessage: `Unable to save cloud preference`,
                  description: `Toast shown when saving a cloud preference fails`,
                }),
                {
                  errorAnalytics: {
                    toastId: `wham_preferences_page_preferences_update_error`,
                  },
                },
              );
            },
          });
        }),
        (e[23] = n),
        (e[24] = t),
        (e[25] = l),
        (e[26] = r))
      : (r = e[26]),
      (T = r),
      (C = S),
      (x = S.Content),
      (b = d));
    let i, a;
    e[27] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, z.jsx)(o, {
          id: `settings.general.cloudPreferences.diffView.label`,
          defaultMessage: `Diff view`,
          description: `Label for cloud diff display preference`,
        })),
        (a = (0, z.jsx)(o, {
          id: `settings.general.cloudPreferences.diffView.description`,
          defaultMessage: `Choose how changes are shown in cloud chats`,
          description: `Description for cloud diff display preference`,
        })),
        (e[27] = i),
        (e[28] = a))
      : ((i = e[27]), (a = e[28]));
    let c;
    e[29] === n
      ? (c = e[30])
      : ((c = n.formatMessage({
          id: `settings.general.cloudPreferences.diffView.ariaLabel`,
          defaultMessage: `Diff view`,
          description: `Aria label for cloud diff display selector`,
        })),
        (e[29] = n),
        (e[30] = c));
    let u;
    e[31] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((u = (0, z.jsx)(o, {
          id: `settings.general.cloudPreferences.diffView.unified`,
          defaultMessage: `Unified`,
          description: `Unified diff display preference option`,
        })),
        (e[31] = u))
      : (u = e[31]);
    let f;
    e[32] === l.isPending
      ? (f = e[33])
      : ((f = { id: `unified`, label: u, disabled: l.isPending }),
        (e[32] = l.isPending),
        (e[33] = f));
    let m;
    e[34] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((m = (0, z.jsx)(o, {
          id: `settings.general.cloudPreferences.diffView.split`,
          defaultMessage: `Split`,
          description: `Split diff display preference option`,
        })),
        (e[34] = m))
      : (m = e[34]);
    let _;
    e[35] === l.isPending
      ? (_ = e[36])
      : ((_ = { id: `split`, label: m, disabled: l.isPending }),
        (e[35] = l.isPending),
        (e[36] = _));
    let D;
    e[37] !== _ || e[38] !== f
      ? ((D = [f, _]), (e[37] = _), (e[38] = f), (e[39] = D))
      : (D = e[39]);
    let O;
    (e[40] !== n || e[41] !== T
      ? ((O = (e) => {
          T(
            { git_diff_mode: e },
            n.formatMessage({
              id: `settings.general.cloudPreferences.diffView.save.success`,
              defaultMessage: `Saved diff view`,
              description: `Toast shown when cloud diff display preference is saved`,
            }),
          );
        }),
        (e[40] = n),
        (e[41] = T),
        (e[42] = O))
      : (O = e[42]),
      e[43] !== h.git_diff_mode || e[44] !== D || e[45] !== O || e[46] !== c
        ? ((j = (0, z.jsx)(s, {
            label: i,
            description: a,
            control: (0, z.jsx)(ee, {
              ariaLabel: c,
              options: D,
              selectedId: h.git_diff_mode,
              onSelect: O,
            }),
          })),
          (e[43] = h.git_diff_mode),
          (e[44] = D),
          (e[45] = O),
          (e[46] = c),
          (e[47] = j))
        : (j = e[47]),
      (y = s),
      e[48] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((E = (0, z.jsx)(o, {
            id: `settings.general.cloudPreferences.branchFormat.title`,
            defaultMessage: `Branch format`,
            description: `Heading for cloud branch format preference`,
          })),
          (e[48] = E))
        : (E = e[48]),
      (k =
        w == null
          ? (0, z.jsx)(o, {
              id: `settings.general.cloudPreferences.branchFormat.preview`,
              defaultMessage: `Example: {branchName}`,
              description: `Example branch name produced by the cloud branch format`,
              values: { branchName: ie(v, g.branch_format_special_values) },
            })
          : I(w)),
      (e[7] = v),
      (e[8] = g.branch_format_max_length),
      (e[9] = g.branch_format_special_values),
      (e[10] = n),
      (e[11] = h.git_diff_mode),
      (e[12] = t),
      (e[13] = l),
      (e[14] = y),
      (e[15] = b),
      (e[16] = x),
      (e[17] = C),
      (e[18] = w),
      (e[19] = T),
      (e[20] = E),
      (e[21] = k),
      (e[22] = j));
  } else
    ((y = e[14]),
      (b = e[15]),
      (x = e[16]),
      (C = e[17]),
      (w = e[18]),
      (T = e[19]),
      (E = e[20]),
      (k = e[21]),
      (j = e[22]));
  let M;
  e[49] === n
    ? (M = e[50])
    : ((M = n.formatMessage({
        id: `settings.general.cloudPreferences.branchFormat.input.ariaLabel`,
        defaultMessage: `Branch format pattern`,
        description: `Accessible label for the cloud branch format input`,
      })),
      (e[49] = n),
      (e[50] = M));
  let N = l.isPending,
    P;
  e[51] === n
    ? (P = e[52])
    : ((P = n.formatMessage(
        {
          id: `settings.general.cloudPreferences.branchFormat.input.placeholder`,
          defaultMessage: `codex/{pattern}`,
          description: `Placeholder for the cloud branch format input`,
        },
        { pattern: `{feature}` },
      )),
      (e[51] = n),
      (e[52] = P));
  let B;
  e[53] === h.branch_format
    ? (B = e[54])
    : ((B = (e) => {
        m({ baseline: h.branch_format, value: e.target.value });
      }),
      (e[53] = h.branch_format),
      (e[54] = B));
  let V;
  e[55] !== v ||
  e[56] !== M ||
  e[57] !== P ||
  e[58] !== B ||
  e[59] !== l.isPending
    ? ((V = (0, z.jsx)(`div`, {
        className: `w-56 max-w-full`,
        children: (0, z.jsx)(D, {
          "aria-label": M,
          disabled: N,
          placeholder: P,
          value: v,
          onChange: B,
        }),
      })),
      (e[55] = v),
      (e[56] = M),
      (e[57] = P),
      (e[58] = B),
      (e[59] = l.isPending),
      (e[60] = V))
    : (V = e[60]);
  let H;
  e[61] !== y || e[62] !== E || e[63] !== k || e[64] !== V
    ? ((H = (0, z.jsx)(y, { label: E, description: k, control: V })),
      (e[61] = y),
      (e[62] = E),
      (e[63] = k),
      (e[64] = V),
      (e[65] = H))
    : (H = e[65]);
  let U;
  e[66] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, z.jsx)(o, {
        id: `settings.general.cloudPreferences.branchFormat.availableTags`,
        defaultMessage: `Available placeholders`,
        description: `Label for branch format placeholders`,
      })),
      (e[66] = U))
    : (U = e[66]);
  let W;
  e[67] === g.branch_format_special_values
    ? (W = e[68])
    : ((W = g.branch_format_special_values.map(F).join(`, `)),
      (e[67] = g.branch_format_special_values),
      (e[68] = W));
  let G;
  e[69] === W
    ? (G = e[70])
    : ((G = (0, z.jsx)(`span`, { className: `[text-wrap:wrap]`, children: W })),
      (e[69] = W),
      (e[70] = G));
  let K = v === h.branch_format || w != null,
    q;
  e[71] !== v || e[72] !== n || e[73] !== T
    ? ((q = () => {
        T(
          { branch_format: v },
          n.formatMessage({
            id: `settings.general.cloudPreferences.branchFormat.save.success`,
            defaultMessage: `Saved branch format`,
            description: `Toast shown when cloud branch format is saved`,
          }),
        );
      }),
      (e[71] = v),
      (e[72] = n),
      (e[73] = T),
      (e[74] = q))
    : (q = e[74]);
  let J;
  e[75] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((J = (0, z.jsx)(o, {
        id: `settings.general.cloudPreferences.branchFormat.save`,
        defaultMessage: `Save`,
        description: `Button label to save cloud branch format`,
      })),
      (e[75] = J))
    : (J = e[75]);
  let Y;
  e[76] !== K || e[77] !== q || e[78] !== l.isPending
    ? ((Y = (0, z.jsx)(a, {
        color: `primary`,
        disabled: K,
        loading: l.isPending,
        onClick: q,
        size: `toolbar`,
        children: J,
      })),
      (e[76] = K),
      (e[77] = q),
      (e[78] = l.isPending),
      (e[79] = Y))
    : (Y = e[79]);
  let X;
  e[80] !== G || e[81] !== Y
    ? ((X = (0, z.jsx)(s, { label: U, description: G, control: Y })),
      (e[80] = G),
      (e[81] = Y),
      (e[82] = X))
    : (X = e[82]);
  let Z;
  e[83] !== b || e[84] !== X || e[85] !== j || e[86] !== H
    ? ((Z = (0, z.jsxs)(b, { children: [j, H, X] })),
      (e[83] = b),
      (e[84] = X),
      (e[85] = j),
      (e[86] = H),
      (e[87] = Z))
    : (Z = e[87]);
  let Q;
  e[88] !== x || e[89] !== Z
    ? ((Q = (0, z.jsx)(x, { children: Z })),
      (e[88] = x),
      (e[89] = Z),
      (e[90] = Q))
    : (Q = e[90]);
  let $;
  return (
    e[91] !== C || e[92] !== Q
      ? (($ = (0, z.jsx)(C, { children: Q })),
        (e[91] = C),
        (e[92] = Q),
        (e[93] = $))
      : ($ = e[93]),
    $
  );
}
function F(e) {
  return e.value;
}
function I(e) {
  switch (e) {
    case `bracket-mismatch`:
      return (0, z.jsx)(o, {
        id: `settings.general.cloudPreferences.branchFormat.error.bracketMismatch`,
        defaultMessage: `Branch format has unmatched brackets`,
        description: `Validation error for mismatched branch format brackets`,
      });
    case `invalid-characters`:
      return (0, z.jsx)(o, {
        id: `settings.general.cloudPreferences.branchFormat.error.invalidCharacters`,
        defaultMessage: `Branch format contains invalid characters`,
        description: `Validation error for invalid branch format characters`,
      });
    case `invalid-pattern`:
      return (0, z.jsx)(o, {
        id: `settings.general.cloudPreferences.branchFormat.error.invalidPattern`,
        defaultMessage: `Branch format contains an unavailable placeholder`,
        description: `Validation error for unavailable branch format placeholders`,
      });
    case `leading-slash`:
      return (0, z.jsx)(o, {
        id: `settings.general.cloudPreferences.branchFormat.error.leadingSlash`,
        defaultMessage: `Branch format cannot start with '/'`,
        description: `Validation error for branch format starting with slash`,
      });
    case `missing-pattern`:
      return (0, z.jsx)(o, {
        id: `settings.general.cloudPreferences.branchFormat.error.missingPattern`,
        defaultMessage: `Branch format must contain at least one placeholder`,
        description: `Validation error when a branch format has no placeholder`,
      });
    case `too-long`:
      return (0, z.jsx)(o, {
        id: `settings.general.cloudPreferences.branchFormat.error.tooLong`,
        defaultMessage: `Generated branch name exceeds the allowed length`,
        description: `Validation error when a generated branch name is too long`,
      });
  }
}
var L, R, z;
function B() {
  return (B = e(() => {
    ((L = v()),
      g(),
      (R = m()),
      c(),
      l(),
      b(),
      C(),
      f(),
      i(),
      k(),
      w(),
      E(),
      n(),
      y(),
      t(),
      j(),
      M(),
      (z = h()));
  }))();
}
export { N as n, B as r, P as t };
//# sourceMappingURL=cloud-preferences-settings-f8fd5bb31a12.js.map
