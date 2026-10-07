const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./rename-72d542005c33.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./state-6d618be1b45d.js",
      "./artifact-session-image-references-bd448f94ed2c.js",
      "./api-7f99260b4d9e.js",
      "./worker-preparation-5784a9255e7d.js",
      "./controller-worker-77f235fd16a2.js",
      "./worker-8049d2169a90.js",
      "./collaboration-schemas-7880e8ddc7f2.js",
      "./snapshot-300cc4129e5d.js",
      "./document-50c351056424.js",
      "./presentation-b15e27d58b86.js",
      "./spreadsheet-d74081890a07.js",
      "./editor-startup-4c7fdeeb8293.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Ez as n,
  GJt as r,
  GS as i,
  KJt as a,
  KS as o,
  ME as s,
  Nin as c,
  Oin as l,
  PE as u,
  Qun as d,
  Rin as f,
  US as p,
  WS as ee,
  YS as m,
  ZS as te,
  _7t as ne,
  cfn as h,
  eC as re,
  eln as g,
  f7t as _,
  m7t as ie,
  sfn as v,
  tC as y,
  wz as b,
} from "./app-shared-122c56612a72.js";
import {
  $H as x,
  A5t as S,
  D5t as C,
  G5t as w,
  Jen as T,
  Ren as E,
  U5t as D,
  W5t as O,
  Yen as k,
  Yln as A,
  ZH as j,
  a$ as M,
  d$ as N,
  e7t as P,
  qln as ae,
  zen as F,
} from "./app-initial-69cd8dbddec5.js";
import { n as I, r as L } from "./page-menu-document-bdfc8bc38861.js";
async function oe({
  scope: e,
  accountId: t,
  pageId: r,
  title: i,
  onPending: a,
}) {
  let o = k(e, t);
  try {
    let t =
      e.get(S, r) ??
      e.get(O, r, { enabled: !1 }) ??
      (await e.query.getOrFetch(w, r))?.metadata;
    if (o.signal.aborted || !t?.access.can_read || !t.access.can_write)
      throw Error(`page_rename_unavailable`);
    let s = n(t);
    if (s === `unsupported`) throw Error(`page_rename_unavailable`);
    if (s !== `page`) {
      let { renameNativePage: t } = await d(
        async () => {
          let { renameNativePage: e } = await import(
            `./rename-72d542005c33.js`
          );
          return { renameNativePage: e };
        },
        __vite__mapDeps([
          0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
        ]),
        import.meta.url,
      );
      await t({
        scope: e,
        pageId: r,
        documentType: s,
        title: i,
        onPending: a,
        signal: o.signal,
      });
      return;
    }
    if (F(e.get(D, r))) {
      let t = M({ scope: e, pageId: r, requestedScope: `write` });
      try {
        if (!t.session.updateTitle(i)) throw Error(`page_rename_unavailable`);
        P(e, r, i);
      } finally {
        t.release();
      }
      return;
    }
    await L(e, r, `write`, async (t) => {
      let n = t.getSnapshot(),
        s = t.getCanonicalSequence();
      if (
        o.signal.aborted ||
        (t.document.getText(`title`).toJSON() !== i && !t.updateTitle(i))
      )
        throw Error(`page_rename_unavailable`);
      if (
        (await new Promise((e, r) => {
          let i = !1,
            c = !1,
            l = (t) => {
              i ||
                ((i = !0),
                d(),
                o.signal.removeEventListener(`abort`, u),
                t ? e() : r(Error(`page_rename_not_saved`)));
            },
            u = () => {
              let e = t.getSnapshot();
              o.signal.aborted ||
              e.status === `closed` ||
              e.status === `error` ||
              e.writeAccessDenied ||
              (e.unsavedChangesDiscarded && !n.unsavedChangesDiscarded) ||
              e.recoveryDrafts.some((e) => !n.recoveryDrafts.includes(e))
                ? l(!1)
                : e.hasCanonicalDocument &&
                  e.pendingUpdates === 0 &&
                  (c || t.getCanonicalSequence() > s) &&
                  l(!0);
            },
            d = t.subscribe(u);
          (o.signal.addEventListener(`abort`, u, { once: !0 }),
            t.flush().then(
              () => {
                ((c = !0), u());
              },
              (e) => {
                i ||
                  (e instanceof Error && e.message === `page_save_timeout`
                    ? (a(), u())
                    : l(!1));
              },
            ),
            u());
        }),
        o.signal.aborted)
      )
        throw Error(`page_menu_account_changed`);
      let c = t.document.getText(`title`).toJSON();
      P(e, r, c, t.getCanonicalSequence());
    });
  } finally {
    o.stop();
  }
}
function R() {
  return (R = e(() => {
    (E(), b(), I(), N(), C(), t());
  }))();
}
function z(e) {
  let t = (0, B.c)(59),
    {
      accountId: n,
      pageId: a,
      title: l,
      kind: u,
      onRename: d,
      onSaved: m,
      onClose: h,
    } = e,
    g = u === void 0 ? `page` : u,
    _ = ie(r),
    v = ne(x, a),
    y = f(),
    [b, S] = (0, V.useState)(l),
    [C, w] = (0, V.useState)(`idle`),
    E = C === `saving`,
    D = C === `pending`,
    O = C === `failed`,
    k = (0, V.useId)(),
    A;
  t[0] !== n ||
  t[1] !== b ||
  t[2] !== d ||
  t[3] !== m ||
  t[4] !== a ||
  t[5] !== D ||
  t[6] !== E ||
  t[7] !== _
    ? ((A = async () => {
        if (!(E || D || _.get(T) !== n || _.get(x, a) === `request_changes`)) {
          (w(`saving`), S(b.trim()));
          try {
            (d == null
              ? await oe({
                  scope: _,
                  accountId: n,
                  pageId: a,
                  title: b.trim(),
                  onPending: () => w(`pending`),
                })
              : await d(b.trim(), () => w(`pending`)),
              m());
          } catch {
            _.get(T) === n && w(`failed`);
          }
        }
      }),
      (t[0] = n),
      (t[1] = b),
      (t[2] = d),
      (t[3] = m),
      (t[4] = a),
      (t[5] = D),
      (t[6] = E),
      (t[7] = _),
      (t[8] = A))
    : (A = t[8]);
  let j = A,
    M;
  t[9] !== h || t[10] !== E
    ? ((M = (e) => {
        !e && !E && h();
      }),
      (t[9] = h),
      (t[10] = E),
      (t[11] = M))
    : (M = t[11]);
  let N;
  t[12] === j
    ? (N = t[13])
    : ((N = (e) => {
        (e.preventDefault(), j());
      }),
      (t[12] = j),
      (t[13] = N));
  let P;
  t[14] === g
    ? (P = t[15])
    : ((P = (0, H.jsx)(o, {
        children: (0, H.jsx)(i, {
          title: (0, H.jsx)(re, {
            className: `contents`,
            children:
              g === `space`
                ? (0, H.jsx)(c, {
                    id: `codex.space.rename.title`,
                    defaultMessage: `Rename space`,
                    description: `Title of the dialog for changing a Space name. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                  })
                : (0, H.jsx)(c, {
                    id: `codex.space.page.rename.title`,
                    defaultMessage: `Rename page`,
                    description: `Title of the dialog for changing a Page title`,
                  }),
          }),
        }),
      })),
      (t[14] = g),
      (t[15] = P));
  let F;
  t[16] !== y || t[17] !== g
    ? ((F =
        g === `space`
          ? y.formatMessage({
              id: `codex.space.rename.label`,
              defaultMessage: `Space name`,
              description: `Accessible label for the Space rename input. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
            })
          : y.formatMessage({
              id: `codex.space.page.rename.label`,
              defaultMessage: `Page title`,
              description: `Accessible label for the Page rename input`,
            })),
      (t[16] = y),
      (t[17] = g),
      (t[18] = F))
    : (F = t[18]);
  let I = E || v === `request_changes`,
    L = O || D ? k : void 0,
    R;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (e) => S(e.currentTarget.value)), (t[19] = R))
    : (R = t[19]);
  let z;
  t[20] !== O ||
  t[21] !== b ||
  t[22] !== D ||
  t[23] !== F ||
  t[24] !== I ||
  t[25] !== L
    ? ((z = (0, H.jsx)(ae, {
        autoFocus: !0,
        "aria-label": F,
        value: b,
        disabled: I,
        readOnly: D,
        "aria-invalid": O,
        "aria-describedby": L,
        onFocus: se,
        onChange: R,
      })),
      (t[20] = O),
      (t[21] = b),
      (t[22] = D),
      (t[23] = F),
      (t[24] = I),
      (t[25] = L),
      (t[26] = z))
    : (z = t[26]);
  let U;
  t[27] !== O || t[28] !== g || t[29] !== k
    ? ((U = O
        ? (0, H.jsx)(`p`, {
            id: k,
            className: `text-danger select-none`,
            role: `alert`,
            children:
              g === `space`
                ? (0, H.jsx)(c, {
                    id: `codex.space.rename.error`,
                    defaultMessage: `Could not rename space`,
                    description: `Error in the Space rename dialog when saving its name fails. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                  })
                : (0, H.jsx)(c, {
                    id: `codex.space.page.rename.error`,
                    defaultMessage: `Could not rename page`,
                    description: `Error in the Page rename dialog when saving the title fails; the typed title remains available to retry`,
                  }),
          })
        : null),
      (t[27] = O),
      (t[28] = g),
      (t[29] = k),
      (t[30] = U))
    : (U = t[30]);
  let W;
  t[31] !== D || t[32] !== k
    ? ((W = D
        ? (0, H.jsx)(`p`, {
            id: k,
            className: `text-sm text-secondary select-none`,
            role: `status`,
            children: (0, H.jsx)(c, {
              id: `codex.space.page.rename.pending`,
              defaultMessage: `Saving is taking longer than expected. You can close this dialog.`,
              description: `Status when a Page title has been submitted but saving is still awaiting confirmation; closing the dialog does not cancel the save`,
            }),
          })
        : null),
      (t[31] = D),
      (t[32] = k),
      (t[33] = W))
    : (W = t[33]);
  let G;
  t[34] !== z || t[35] !== U || t[36] !== W
    ? ((G = (0, H.jsxs)(o, { spacing: `large`, children: [z, U, W] })),
      (t[34] = z),
      (t[35] = U),
      (t[36] = W),
      (t[37] = G))
    : (G = t[37]);
  let K;
  t[38] === D
    ? (K = t[39])
    : ((K = D
        ? (0, H.jsx)(c, {
            id: `codex.space.page.rename.close`,
            defaultMessage: `Close`,
            description: `Dismiss the Page rename dialog while its submitted title continues saving`,
          })
        : (0, H.jsx)(c, {
            id: `codex.space.page.rename.cancel`,
            defaultMessage: `Cancel`,
            description: `Dismiss the Page rename dialog without saving`,
          })),
      (t[38] = D),
      (t[39] = K));
  let q;
  t[40] !== h || t[41] !== E || t[42] !== K
    ? ((q = (0, H.jsx)(s, {
        color: `secondary`,
        type: `button`,
        disabled: E,
        onClick: h,
        children: K,
      })),
      (t[40] = h),
      (t[41] = E),
      (t[42] = K),
      (t[43] = q))
    : (q = t[43]);
  let J = D || v === `request_changes`,
    Y;
  t[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Y = (0, H.jsx)(c, {
        id: `codex.space.page.rename.save`,
        defaultMessage: `Save`,
        description: `Save the new Page title`,
      })),
      (t[44] = Y))
    : (Y = t[44]);
  let X;
  t[45] !== E || t[46] !== J
    ? ((X = (0, H.jsx)(s, {
        type: `submit`,
        loading: E,
        disabled: J,
        children: Y,
      })),
      (t[45] = E),
      (t[46] = J),
      (t[47] = X))
    : (X = t[47]);
  let Z;
  t[48] !== q || t[49] !== X
    ? ((Z = (0, H.jsx)(o, {
        spacing: `large`,
        children: (0, H.jsxs)(ee, { children: [q, X] }),
      })),
      (t[48] = q),
      (t[49] = X),
      (t[50] = Z))
    : (Z = t[50]);
  let Q;
  t[51] !== G || t[52] !== Z || t[53] !== N || t[54] !== P
    ? ((Q = (0, H.jsxs)(p, { as: `form`, onSubmit: N, children: [P, G, Z] })),
      (t[51] = G),
      (t[52] = Z),
      (t[53] = N),
      (t[54] = P),
      (t[55] = Q))
    : (Q = t[55]);
  let $;
  return (
    t[56] !== Q || t[57] !== M
      ? (($ = (0, H.jsx)(te, {
          open: !0,
          size: `compact`,
          onOpenChange: M,
          children: Q,
        })),
        (t[56] = Q),
        (t[57] = M),
        (t[58] = $))
      : ($ = t[58]),
    $
  );
}
function se(e) {
  return e.currentTarget.select();
}
var B, V, H;
function U() {
  return (U = e(() => {
    ((B = v()),
      _(),
      (V = h()),
      l(),
      u(),
      y(),
      m(),
      A(),
      j(),
      R(),
      C(),
      a(),
      (H = g()));
  }))();
}
export { U as n, z as t };
//# sourceMappingURL=page-rename-dialog-588afb909d5a.js.map
