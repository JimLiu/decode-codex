import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  E$ as n,
  GJt as r,
  KJt as i,
  Kq as a,
  LE as ee,
  ME as te,
  Nin as o,
  Oin as s,
  P$ as c,
  PE as l,
  RE as u,
  Rct as ne,
  Rin as re,
  T$ as ie,
  UPt as d,
  Uq as f,
  YPt as ae,
  cfn as p,
  eln as m,
  f7t as h,
  m7t as oe,
  sfn as g,
  zct as _,
} from "./app-shared-122c56612a72.js";
import {
  $mn as se,
  Cl as ce,
  G2t as v,
  P2t as le,
  QGt as ue,
  Qc as de,
  cl as fe,
  eKt as y,
  gNn as pe,
  nhn as me,
  ohn as b,
  q2t as he,
  shn as ge,
  sl as _e,
  thn as x,
} from "./app-initial-69cd8dbddec5.js";
import {
  Bm as ve,
  Gm as ye,
  Hm as S,
  Km as C,
  Lm as be,
  Rm as w,
  Vm as T,
  zm as E,
} from "./app-primary-1a9a7a89414a.js";
import { n as D, t as xe } from "./toolbar-row-3ff377c7256f.js";
function Se(e) {
  return { ...e, isSaving: !0 };
}
function Ce(e) {
  return { ...e, pendingSourceObjective: null };
}
function we(e) {
  return { ...e, pendingSourceObjective: null };
}
function Te(e) {
  return { ...e, isSaving: !1 };
}
function Ee(e) {
  return { ...e, draft: e.savedObjective };
}
var De, O, k, A;
function j() {
  return (j = e(() => {
    ((De = g()),
      _(),
      h(),
      (O = p()),
      s(),
      y(),
      f(),
      l(),
      u(),
      d(),
      D(),
      v(),
      C(),
      de(),
      i(),
      c(),
      n(),
      b(),
      x(),
      w(),
      (k = m()),
      (A = function (e) {
        let n = (0, De.c)(77),
          {
            conversationId: i,
            hostId: s,
            renderSlots: c,
            setTabState: l,
            tabState: u,
          } = e,
          d = oe(r),
          f = oe(t),
          p = re(),
          m = he(),
          { isSaving: h } = u,
          g;
        n[0] === u.draft
          ? (g = n[1])
          : ((g = () =>
              ce(u.draft, {
                defaultTextKind: `prompt`,
                enableCodeBlocks: !0,
                enableFileMentions: !1,
                enableRichText: !0,
                enableSelectedTextLinks: !0,
                enableSkillMentions: !1,
                enableSlashCommands: !1,
                enterBehavior: `newline`,
                restoreMarkdownLinksAsTextLinks: !0,
                restorePathLinksAsFileMentions: !1,
              })),
            (n[0] = u.draft),
            (n[1] = g));
        let [_] = (0, O.useState)(g),
          v;
        n[2] === _
          ? (v = n[3])
          : ((v = () => () => {
              _.view.isDestroyed || _.destroy();
            }),
            (n[2] = _),
            (n[3] = v));
        let [de] = (0, O.useState)(v);
        _e(de, _);
        let y;
        n[4] !== _ || n[5] !== l
          ? ((y = (e) => {
              if (!e) return;
              let t = a(_.getPersistedText());
              l((e) => (e.draft === t ? e : { ...e, draft: t }));
            }),
            (n[4] = _),
            (n[5] = l),
            (n[6] = y))
          : (y = n[6]);
        let b = (0, O.useEffectEvent)(y),
          x;
        n[7] !== _.view || n[8] !== b
          ? ((x = () => le(_.view, b)), (n[7] = _.view), (n[8] = b), (n[9] = x))
          : (x = n[9]);
        let C;
        (n[10] === _ ? (C = n[11]) : ((C = [_]), (n[10] = _), (n[11] = C)),
          (0, O.useEffect)(x, C));
        let w;
        n[12] !== _.view || n[13] !== h
          ? ((w = () => {
              _.view.setProps({ editable: () => !h });
            }),
            (n[12] = _.view),
            (n[13] = h),
            (n[14] = w))
          : (w = n[14]);
        let D;
        (n[15] !== _ || n[16] !== h
          ? ((D = [_, h]), (n[15] = _), (n[16] = h), (n[17] = D))
          : (D = n[17]),
          (0, O.useEffect)(w, D));
        let A = u.draft !== u.savedObjective,
          j;
        n[18] === u.draft
          ? (j = n[19])
          : ((j = u.draft.trim()), (n[18] = u.draft), (n[19] = j));
        let Oe = j,
          M = !h && Oe.length > 0 && Oe !== u.savedObjective,
          N;
        n[20] !== d ||
        n[21] !== i ||
        n[22] !== _ ||
        n[23] !== s ||
        n[24] !== p ||
        n[25] !== h ||
        n[26] !== f ||
        n[27] !== u.savedObjective
          ? ((N = async () => {
              let e = a(_.getPersistedText()).trim(),
                t = be(f),
                n = f.get(t.tabById$, ie.GOAL)?.dndId;
              if (
                h ||
                f.get(T) ||
                n == null ||
                e.length === 0 ||
                e === u.savedObjective
              )
                return;
              let r = null;
              (f.set(T, !0),
                S(f, Se),
                await pe(
                  (async () => {
                    try {
                      if (
                        ((r = await me({
                          scope: d,
                          draft: {
                            objective: e,
                            imageAttachments: [],
                            pastedTextAttachments: [],
                          },
                          hostId: s,
                        })),
                        !E(f, n))
                      )
                        return;
                      let t = r.objective;
                      S(f, (e) => ({ ...e, pendingSourceObjective: t }));
                      let a = await ge({
                        scope: d,
                        appendTranscriptItem: !1,
                        conversationId: i,
                        hostId: s,
                        intl: p,
                        objective: r.objective,
                        threadSettings: f.get(ve) ?? void 0,
                      });
                      if ((a && (r = null), !E(f, n))) return;
                      a
                        ? (_.view.isDestroyed || _.setPromptText(e),
                          S(f, (n) => ({
                            ...n,
                            draft: e,
                            pendingSourceObjective: null,
                            savedAtMs: Date.now(),
                            savedObjective: e,
                            sourceObjective: t,
                          })))
                        : S(f, Ce);
                    } catch {
                      if (!E(f, n)) return;
                      (S(f, we),
                        d.get(ae).danger(
                          p.formatMessage({
                            id: `composer.threadGoal.editSaveError`,
                            defaultMessage: `Failed to save goal objective`,
                            description: `Toast shown when an edited goal objective cannot be saved`,
                          }),
                          {
                            errorAnalytics: {
                              toastId: `composer.threadGoal.editSaveError`,
                            },
                          },
                        ));
                    }
                  })(),
                  async () => {
                    (r != null &&
                      (await se({ scope: d, hostId: s, materialized: r })),
                      E(f, n) && S(f, Te),
                      f.set(T, !1));
                  },
                ));
            }),
            (n[20] = d),
            (n[21] = i),
            (n[22] = _),
            (n[23] = s),
            (n[24] = p),
            (n[25] = h),
            (n[26] = f),
            (n[27] = u.savedObjective),
            (n[28] = N))
          : (N = n[28]);
        let P = N,
          F;
        n[29] !== _ ||
        n[30] !== A ||
        n[31] !== h ||
        n[32] !== l ||
        n[33] !== u.savedObjective
          ? ((F = () => {
              A && !h && (_.setPromptText(u.savedObjective), l(Ee));
            }),
            (n[29] = _),
            (n[30] = A),
            (n[31] = h),
            (n[32] = l),
            (n[33] = u.savedObjective),
            (n[34] = F))
          : (F = n[34]);
        let I = F,
          L;
        n[35] === p
          ? (L = n[36])
          : ((L = p.formatMessage({
              id: `composer.threadGoal.editDialog.ariaLabel`,
              defaultMessage: `Goal`,
              description: `Accessible label and placeholder for the goal editor.`,
            })),
            (n[35] = p),
            (n[36] = L));
        let R = L,
          z;
        n[37] !== M || n[38] !== P
          ? ((z = (e) => {
              ye(e, () => {
                M && P();
              });
            }),
            (n[37] = M),
            (n[38] = P),
            (n[39] = z))
          : (z = n[39]);
        let B = Math.max(0, Math.floor((m.getTime() - u.savedAtMs) / 6e4)),
          V;
        n[40] === B
          ? (V = n[41])
          : ((V = (0, k.jsx)(`span`, {
              className: `truncate text-size-chat text-codex-description select-none`,
              children: (0, k.jsx)(o, {
                id: `composer.threadGoal.editor.updatedAgo`,
                defaultMessage: `{minutes, plural, =0 {Updated just now} one {Updated # min ago} other {Updated # min ago}}`,
                description: `Relative time since the thread goal objective was last updated.`,
                values: { minutes: B },
              }),
            })),
            (n[40] = B),
            (n[41] = V));
        let H = !A || h,
          U;
        n[42] === p
          ? (U = n[43])
          : ((U = p.formatMessage({
              id: `composer.threadGoal.editor.revert`,
              defaultMessage: `Revert`,
              description: `Button label that restores the last saved thread goal in the goal editor.`,
            })),
            (n[42] = p),
            (n[43] = U));
        let W;
        n[44] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((W = (0, k.jsx)(ee, { asset: ne })), (n[44] = W))
          : (W = n[44]);
        let G;
        n[45] !== I || n[46] !== H || n[47] !== U
          ? ((G = (0, k.jsx)(te, {
              color: `ghost`,
              disabled: H,
              size: `toolbar`,
              uniform: !0,
              onClick: I,
              "aria-label": U,
              children: W,
            })),
            (n[45] = I),
            (n[46] = H),
            (n[47] = U),
            (n[48] = G))
          : (G = n[48]);
        let K = !M,
          q;
        n[49] === P
          ? (q = n[50])
          : ((q = () => {
              P();
            }),
            (n[49] = P),
            (n[50] = q));
        let J;
        n[51] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((J = (0, k.jsx)(o, {
              id: `composer.threadGoal.editDialog.save`,
              defaultMessage: `Save`,
              description: `Save button for the goal editor.`,
            })),
            (n[51] = J))
          : (J = n[51]);
        let Y;
        n[52] !== h || n[53] !== K || n[54] !== q
          ? ((Y = (0, k.jsx)(te, {
              color: `primary`,
              disabled: K,
              loading: h,
              size: `toolbar`,
              onClick: q,
              children: J,
            })),
            (n[52] = h),
            (n[53] = K),
            (n[54] = q),
            (n[55] = Y))
          : (Y = n[55]);
        let X;
        n[56] !== G || n[57] !== Y
          ? ((X = (0, k.jsxs)(ue, { children: [G, Y] })),
            (n[56] = G),
            (n[57] = Y),
            (n[58] = X))
          : (X = n[58]);
        let Z;
        n[59] !== V || n[60] !== X
          ? ((Z = (0, k.jsxs)(xe, { children: [V, X] })),
            (n[59] = V),
            (n[60] = X),
            (n[61] = Z))
          : (Z = n[61]);
        let Q;
        if (
          n[62] !== _ ||
          n[63] !== R ||
          n[64] !== P ||
          n[65] !== c ||
          n[66] !== Z
        ) {
          let e;
          n[68] === P
            ? (e = n[69])
            : ((e = () => {
                P();
              }),
              (n[68] = P),
              (n[69] = e));
          let t;
          (n[70] !== _ || n[71] !== R || n[72] !== e
            ? ((t = (0, k.jsx)(`div`, {
                className: `h-full min-h-0 overflow-y-auto p-panel`,
                children: (0, k.jsx)(fe, {
                  ariaLabel: R,
                  className: `text-base`,
                  composerController: _,
                  minHeight: `100%`,
                  placeholder: R,
                  onSubmit: e,
                }),
              })),
              (n[70] = _),
              (n[71] = R),
              (n[72] = e),
              (n[73] = t))
            : (t = n[73]),
            (Q = c({
              headerRows: [{ id: `goal-actions`, content: Z }],
              content: t,
            })),
            (n[62] = _),
            (n[63] = R),
            (n[64] = P),
            (n[65] = c),
            (n[66] = Z),
            (n[67] = Q));
        } else Q = n[67];
        let $;
        return (
          n[74] !== z || n[75] !== Q
            ? (($ = (0, k.jsx)(`div`, {
                className: `h-full min-h-0 bg-surface`,
                role: `presentation`,
                onKeyDown: z,
                children: Q,
              })),
              (n[74] = z),
              (n[75] = Q),
              (n[76] = $))
            : ($ = n[76]),
          $
        );
      }));
  }))();
}
j();
export { A as ThreadGoalSidePanelTab };
//# sourceMappingURL=thread-goal-side-panel-content-bccae64f2eff.js.map
