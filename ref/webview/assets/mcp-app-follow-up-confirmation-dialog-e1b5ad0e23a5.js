import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  GS as n,
  Ght as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  Rin as c,
  US as l,
  Uht as u,
  WS as d,
  Wht as f,
  YS as p,
  ZS as ee,
  cfn as m,
  eC as h,
  eln as g,
  qht as _,
  sfn as v,
  tC as y,
} from "./app-shared-122c56612a72.js";
import {
  Cl as te,
  Jln as ne,
  Mr as b,
  Nr as x,
  Qc as S,
  Sbt as C,
  Yln as w,
  cl as re,
  iIn as T,
  oIn as E,
  sl as D,
  wbt as O,
} from "./app-initial-69cd8dbddec5.js";
function k(e) {
  let t = (0, I.c)(2),
    { confirmation: n } = e;
  if (n == null) return null;
  let r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, R.jsx)(A, { ...n })), (t[0] = n), (t[1] = r)),
    r
  );
}
function A(e) {
  let r = (0, I.c)(33),
    {
      canConfirm: o,
      context: s,
      description: f,
      imageUrls: p,
      onCancel: m,
      onConfirm: g,
      prompt: _,
      title: v,
    } = e,
    y = o === void 0 || o,
    b = c(),
    x;
  r[0] === _
    ? (x = r[1])
    : ((x = () => {
        let e = te(_, {
          defaultTextKind: `prompt`,
          enableFileMentions: !1,
          enableSkillMentions: !1,
          enableSlashCommands: !1,
          enterBehavior: `newline`,
        });
        return { controller: e, destroy: () => e.destroy() };
      }),
      (r[0] = _),
      (r[1] = x));
  let [S] = (0, L.useState)(x),
    { controller: C, destroy: w } = S;
  D(w, C);
  let E = O(C, M, `document`),
    [k, A] = (0, L.useState)(s),
    z;
  r[2] === s ? (z = r[3]) : ((z = P(s)), (r[2] = s), (r[3] = z));
  let B = z,
    [V, H] = (0, L.useState)(B),
    [U, W] = (0, L.useState)(`prompt`),
    G;
  r[4] === E ? (G = r[5]) : ((G = E.trim()), (r[4] = E), (r[5] = G));
  let K = G,
    q;
  r[6] === V ? (q = r[7]) : ((q = F(V)), (r[6] = V), (r[7] = q));
  let J = q,
    Y;
  r[8] !== y || r[9] !== k || r[10] !== g || r[11] !== K
    ? ((Y = () => {
        y && K.length > 0 && g(u({ context: k, prompt: K }));
      }),
      (r[8] = y),
      (r[9] = k),
      (r[10] = g),
      (r[11] = K),
      (r[12] = Y))
    : (Y = r[12]);
  let X = Y,
    Z;
  r[13] === m
    ? (Z = r[14])
    : ((Z = (e) => {
        e || m();
      }),
      (r[13] = m),
      (r[14] = Z));
  let Q;
  r[15] !== y ||
  r[16] !== X ||
  r[17] !== k ||
  r[18] !== V ||
  r[19] !== C ||
  r[20] !== f ||
  r[21] !== p ||
  r[22] !== B ||
  r[23] !== b ||
  r[24] !== m ||
  r[25] !== J ||
  r[26] !== v ||
  r[27] !== K ||
  r[28] !== U
    ? ((Q =
        U === `prompt`
          ? (0, R.jsxs)(l, {
              className: `gap-4`,
              as: `form`,
              onSubmit: (e) => {
                (e.preventDefault(), X());
              },
              children: [
                (0, R.jsx)(N, { description: f, title: v }),
                (0, R.jsx)(T, {
                  children: (0, R.jsx)(T.Body, {
                    children: (0, R.jsx)(T.Input, {
                      children: (0, R.jsx)(re, {
                        ariaLabel: b.formatMessage({
                          id: `codex.mcpTool.confirmFollowUp.promptAriaLabel`,
                          defaultMessage: `Prompt`,
                          description: `Aria label for the editable prompt field in the MCP app follow-up confirmation dialog`,
                        }),
                        composerController: C,
                        linkOpenTarget: `external-browser`,
                        placeholder: ``,
                        onSubmit: X,
                      }),
                    }),
                  }),
                }),
                p != null && p.length > 0
                  ? (0, R.jsx)(`div`, {
                      className: `flex flex-wrap gap-2`,
                      children: p.map(j),
                    })
                  : null,
                k == null
                  ? null
                  : (0, R.jsx)(`button`, {
                      className: `w-fit cursor-interaction border-0 bg-transparent p-0 text-sm text-info underline-offset-2 hover:underline`,
                      type: `button`,
                      onClick: () => {
                        (H(P(k)), W(`widget-state`));
                      },
                      children: (0, R.jsx)(a, {
                        id: `codex.mcpTool.confirmFollowUp.viewWidgetState`,
                        defaultMessage: `View widget state`,
                        description: `Link that opens the editable widget state included with a follow-up prompt`,
                      }),
                    }),
                (0, R.jsxs)(d, {
                  className: `justify-start gap-2`,
                  children: [
                    (0, R.jsx)(`div`, { className: `flex-1` }),
                    (0, R.jsx)(i, {
                      className: `ms-auto`,
                      color: `secondary`,
                      type: `button`,
                      onClick: m,
                      children: (0, R.jsx)(a, {
                        id: `codex.mcpTool.confirmFollowUp.cancel`,
                        defaultMessage: `Cancel`,
                        description: `Cancel button for a dialog asking whether an MCP app may send a follow-up prompt`,
                      }),
                    }),
                    (0, R.jsx)(i, {
                      disabled: !y || K.length === 0,
                      type: `submit`,
                      children: (0, R.jsx)(a, {
                        id: `codex.mcpTool.confirmFollowUp.confirm`,
                        defaultMessage: `Send`,
                        description: `Confirm button for a dialog asking whether an MCP app may send a follow-up prompt`,
                      }),
                    }),
                  ],
                }),
              ],
            })
          : (0, R.jsxs)(l, {
              className: `gap-4`,
              children: [
                (0, R.jsx)(n, {
                  title: (0, R.jsx)(h, {
                    children: (0, R.jsx)(a, {
                      id: `codex.mcpTool.confirmFollowUp.widgetStateTitle`,
                      defaultMessage: `Widget state`,
                      description: `Title for the editable widget state view in a follow-up confirmation dialog`,
                    }),
                  }),
                  subtitle: (0, R.jsx)(t, {
                    className: `text-secondary`,
                    children: (0, R.jsx)(a, {
                      id: `codex.mcpTool.confirmFollowUp.widgetStateDescription`,
                      defaultMessage: `This JSON will be included with the prompt. Editing it won't change the widget.`,
                      description: `Description for the editable widget state view in a follow-up confirmation dialog`,
                    }),
                  }),
                }),
                (0, R.jsx)(ne, {
                  variant: `code`,
                  rows: 10,
                  "aria-invalid": J == null,
                  "aria-label": b.formatMessage({
                    id: `codex.mcpTool.confirmFollowUp.widgetStateAriaLabel`,
                    defaultMessage: `Widget state JSON`,
                    description: `Aria label for the editable JSON widget state in a follow-up confirmation dialog`,
                  }),
                  autoFocus: !0,
                  spellCheck: !1,
                  value: V,
                  onChange: (e) => {
                    H(e.target.value);
                  },
                }),
                J == null
                  ? (0, R.jsx)(`p`, {
                      className: `text-sm text-danger`,
                      role: `alert`,
                      children: (0, R.jsx)(a, {
                        id: `codex.mcpTool.confirmFollowUp.invalidWidgetState`,
                        defaultMessage: `Enter a valid JSON object under 32 KB`,
                        description: `Validation error for invalid editable widget state JSON`,
                      }),
                    })
                  : null,
                (0, R.jsxs)(d, {
                  className: `justify-start gap-2`,
                  children: [
                    (0, R.jsx)(i, {
                      color: `ghost`,
                      disabled: V === B,
                      type: `button`,
                      onClick: () => {
                        H(B);
                      },
                      children: (0, R.jsx)(a, {
                        id: `codex.mcpTool.confirmFollowUp.resetWidgetState`,
                        defaultMessage: `Reset`,
                        description: `Button that resets edited widget state to the value supplied by the widget`,
                      }),
                    }),
                    (0, R.jsx)(`div`, { className: `flex-1` }),
                    (0, R.jsx)(i, {
                      color: `secondary`,
                      type: `button`,
                      onClick: () => {
                        (H(P(k)), W(`prompt`));
                      },
                      children: (0, R.jsx)(a, {
                        id: `codex.mcpTool.confirmFollowUp.backToPrompt`,
                        defaultMessage: `Back`,
                        description: `Button that returns from widget state editing to the follow-up prompt`,
                      }),
                    }),
                    (0, R.jsx)(i, {
                      disabled: J == null,
                      type: `button`,
                      onClick: () => {
                        J != null && (A(J), W(`prompt`));
                      },
                      children: (0, R.jsx)(a, {
                        id: `codex.mcpTool.confirmFollowUp.applyWidgetState`,
                        defaultMessage: `Apply`,
                        description: `Button that applies edited widget state to a follow-up prompt`,
                      }),
                    }),
                  ],
                }),
              ],
            })),
      (r[15] = y),
      (r[16] = X),
      (r[17] = k),
      (r[18] = V),
      (r[19] = C),
      (r[20] = f),
      (r[21] = p),
      (r[22] = B),
      (r[23] = b),
      (r[24] = m),
      (r[25] = J),
      (r[26] = v),
      (r[27] = K),
      (r[28] = U),
      (r[29] = Q))
    : (Q = r[29]);
  let $;
  return (
    r[30] !== Z || r[31] !== Q
      ? (($ = (0, R.jsx)(ee, {
          open: !0,
          onOpenChange: Z,
          size: `wide`,
          children: Q,
        })),
        (r[30] = Z),
        (r[31] = Q),
        (r[32] = $))
      : ($ = r[32]),
    $
  );
}
function j(e, t) {
  return (0, R.jsx)(b, { src: e }, t);
}
function M(e) {
  return e.getText();
}
function N(e) {
  let r = (0, I.c)(11),
    { description: i, title: o } = e,
    s;
  r[0] === o
    ? (s = r[1])
    : ((s =
        o ??
        (0, R.jsx)(a, {
          id: `codex.mcpTool.confirmFollowUp.title`,
          defaultMessage: `Send follow-up?`,
          description: `Title for a dialog asking whether an MCP app may send a follow-up prompt`,
        })),
      (r[0] = o),
      (r[1] = s));
  let c;
  r[2] === s
    ? (c = r[3])
    : ((c = (0, R.jsx)(h, { children: s })), (r[2] = s), (r[3] = c));
  let l;
  r[4] === i
    ? (l = r[5])
    : ((l =
        i ??
        (0, R.jsx)(a, {
          id: `codex.mcpTool.confirmFollowUp.description`,
          defaultMessage: `An app wants to send this prompt`,
          description: `Description for a dialog asking whether an MCP app may send a follow-up prompt`,
        })),
      (r[4] = i),
      (r[5] = l));
  let u;
  r[6] === l
    ? (u = r[7])
    : ((u = (0, R.jsx)(t, { className: `text-secondary`, children: l })),
      (r[6] = l),
      (r[7] = u));
  let d;
  return (
    r[8] !== c || r[9] !== u
      ? ((d = (0, R.jsx)(n, { title: c, subtitle: u })),
        (r[8] = c),
        (r[9] = u),
        (r[10] = d))
      : (d = r[10]),
    d
  );
}
function P(e) {
  return e == null ? `` : _(e);
}
function F(e) {
  try {
    return r(JSON.parse(e));
  } catch {
    return;
  }
}
var I, L, R;
function z() {
  return (z = e(() => {
    ((I = v()),
      (L = m()),
      o(),
      x(),
      E(),
      C(),
      s(),
      y(),
      p(),
      w(),
      S(),
      f(),
      (R = g()));
  }))();
}
export { z as n, k as t };
//# sourceMappingURL=mcp-app-follow-up-confirmation-dialog-e1b5ad0e23a5.js.map
