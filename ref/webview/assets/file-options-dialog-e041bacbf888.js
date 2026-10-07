import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GS as t,
  KS as n,
  Nin as r,
  Oin as i,
  Rin as a,
  US as o,
  YS as s,
  ZS as c,
  cfn as l,
  eC as u,
  eln as d,
  sfn as f,
  tC as p,
} from "./app-shared-122c56612a72.js";
import { d9 as m, f9 as h } from "./app-initial-69cd8dbddec5.js";
function g(e) {
  let i = (0, y.c)(57),
    {
      title: s,
      accessibilityLabel: l,
      multiple: d,
      options: f,
      renderOption: p,
      onClose: h,
      onOptionActivate: g,
      onRestoreFocus: S,
    } = e,
    C = a(),
    w = (0, b.useId)(),
    T = (0, b.useRef)(!1),
    [E, D] = (0, b.useState)(``),
    [O] = (0, b.useState)(v),
    k,
    A,
    j,
    M,
    N,
    P,
    F,
    I,
    L,
    R;
  if (
    i[0] !== l ||
    i[1] !== C ||
    i[2] !== d ||
    i[3] !== h ||
    i[4] !== g ||
    i[5] !== S ||
    i[6] !== f ||
    i[7] !== E ||
    i[8] !== p ||
    i[9] !== O ||
    i[10] !== w ||
    i[11] !== s
  ) {
    let e = E.trim().toLocaleLowerCase(),
      a = f.filter((t) =>
        [t.title, t.name].some((t) => t?.toLocaleLowerCase().includes(e)),
      );
    ((j = c),
      (F = !0),
      (I = `xxwide`),
      i[22] !== S || i[23] !== O
        ? ((L = {
            "aria-describedby": void 0,
            onKeyDown: _,
            onCloseAutoFocus: (e) => {
              (e.preventDefault(),
                O instanceof HTMLElement && O.isConnected ? O.focus() : S());
            },
          }),
          (i[22] = S),
          (i[23] = O),
          (i[24] = L))
        : (L = i[24]),
      i[25] === h
        ? (R = i[26])
        : ((R = (e) => {
            e || h();
          }),
          (i[25] = h),
          (i[26] = R)),
      (A = o),
      (N = `viewport`));
    let v = s == null ? `sr-only` : void 0,
      y = s ?? l,
      b;
    i[27] !== v || i[28] !== y
      ? ((b = (0, x.jsx)(t, {
          className: `min-w-0 flex-1`,
          title: (0, x.jsx)(u, { className: v, children: y }),
        })),
        (i[27] = v),
        (i[28] = y),
        (i[29] = b))
      : (b = i[29]);
    let z;
    i[30] === C
      ? (z = i[31])
      : ((z = C.formatMessage({
          id: `composer.openAIForm.searchFiles`,
          defaultMessage: `Search files`,
          description: `Accessible label for filtering the files in the expanded form picker`,
        })),
        (i[30] = C),
        (i[31] = z));
    let B;
    i[32] === C
      ? (B = i[33])
      : ((B = C.formatMessage({
          id: `composer.openAIForm.searchFilesPlaceholder`,
          defaultMessage: `Search`,
          description: `Placeholder for filtering the files in the expanded form picker`,
        })),
        (i[32] = C),
        (i[33] = B));
    let V;
    (i[34] !== E || i[35] !== w || i[36] !== z || i[37] !== B
      ? ((V = (0, x.jsx)(m, {
          id: w,
          className: `w-full sm:w-60 sm:shrink-0`,
          autoFocus: !0,
          label: z,
          placeholder: B,
          searchQuery: E,
          onSearchQueryChange: D,
          variant: `toolbar`,
        })),
        (i[34] = E),
        (i[35] = w),
        (i[36] = z),
        (i[37] = B),
        (i[38] = V))
      : (V = i[38]),
      i[39] !== b || i[40] !== V
        ? ((P = (0, x.jsx)(n, {
            children: (0, x.jsxs)(`div`, {
              className: `flex min-w-0 flex-col gap-3 pe-8 sm:flex-row sm:items-center`,
              children: [b, V],
            }),
          })),
          (i[39] = b),
          (i[40] = V),
          (i[41] = P))
        : (P = i[41]),
      (k = n),
      (M =
        a.length === 0
          ? (0, x.jsx)(`div`, {
              role: `status`,
              className: `py-8 text-center text-sm text-secondary`,
              children: (0, x.jsx)(r, {
                id: `composer.openAIForm.noMatchingFiles`,
                defaultMessage: `No matching files`,
                description: `Empty search results in the expanded form file picker`,
              }),
            })
          : (0, x.jsx)(`fieldset`, {
              className: `grid min-w-0 grid-cols-2 gap-4 p-1 sm:grid-cols-3`,
              role: d ? `group` : `radiogroup`,
              "aria-label": l,
              onKeyDown: (e) => {
                let t = e.target;
                t instanceof HTMLInputElement &&
                  t.type === `radio` &&
                  ((T.current = e.key.startsWith(`Arrow`)),
                  e.key === ` ` && (e.preventDefault(), t.click()));
              },
              onKeyUp: () => {
                T.current = !1;
              },
              onClick: (e) => {
                let t = e.target;
                if (!(t instanceof HTMLInputElement) || t.type !== `radio`)
                  return;
                let n = T.current;
                ((T.current = !1), n || (g(t.value), h()));
              },
              children: a.map(p),
            })),
      (i[0] = l),
      (i[1] = C),
      (i[2] = d),
      (i[3] = h),
      (i[4] = g),
      (i[5] = S),
      (i[6] = f),
      (i[7] = E),
      (i[8] = p),
      (i[9] = O),
      (i[10] = w),
      (i[11] = s),
      (i[12] = k),
      (i[13] = A),
      (i[14] = j),
      (i[15] = M),
      (i[16] = N),
      (i[17] = P),
      (i[18] = F),
      (i[19] = I),
      (i[20] = L),
      (i[21] = R));
  } else
    ((k = i[12]),
      (A = i[13]),
      (j = i[14]),
      (M = i[15]),
      (N = i[16]),
      (P = i[17]),
      (F = i[18]),
      (I = i[19]),
      (L = i[20]),
      (R = i[21]));
  let z;
  i[42] !== k || i[43] !== M
    ? ((z = (0, x.jsx)(k, { children: M })),
      (i[42] = k),
      (i[43] = M),
      (i[44] = z))
    : (z = i[44]);
  let B;
  i[45] !== A || i[46] !== N || i[47] !== P || i[48] !== z
    ? ((B = (0, x.jsxs)(A, { size: N, children: [P, z] })),
      (i[45] = A),
      (i[46] = N),
      (i[47] = P),
      (i[48] = z),
      (i[49] = B))
    : (B = i[49]);
  let V;
  return (
    i[50] !== j ||
    i[51] !== F ||
    i[52] !== I ||
    i[53] !== L ||
    i[54] !== R ||
    i[55] !== B
      ? ((V = (0, x.jsx)(j, {
          open: F,
          size: I,
          contentProps: L,
          onOpenChange: R,
          children: B,
        })),
        (i[50] = j),
        (i[51] = F),
        (i[52] = I),
        (i[53] = L),
        (i[54] = R),
        (i[55] = B),
        (i[56] = V))
      : (V = i[56]),
    V
  );
}
function _(e) {
  return e.stopPropagation();
}
function v() {
  return document.activeElement;
}
var y, b, x;
function S() {
  return (S = e(() => {
    ((y = f()), (b = l()), i(), p(), s(), h(), (x = d()));
  }))();
}
S();
export { g as FileOptionsDialog };
//# sourceMappingURL=file-options-dialog-e041bacbf888.js.map
