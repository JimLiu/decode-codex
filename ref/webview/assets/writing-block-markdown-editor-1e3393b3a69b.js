import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  OX as n,
  PX as r,
  R9t as i,
  Ucn as a,
  W9t as o,
  cfn as s,
  eln as c,
  jX as l,
} from "./app-shared-122c56612a72.js";
import {
  C0 as u,
  Q1 as d,
  S0 as f,
  c0 as p,
  e0 as m,
  m0 as h,
  n0 as g,
  u0 as _,
  v0 as v,
} from "./app-initial-69cd8dbddec5.js";
import { n as y, t as b } from "./writing-block-theme-61c0ed2a12ed.js";
import { n as x, t as S } from "./writing-block-editor-styles-90146127a9c9.js";
var C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (n(),
      o(),
      (C = s()),
      h(),
      p(),
      m(),
      (w = (e, t) => {
        if (e === t) return !0;
        if (!e || !t) return e === t;
        let n = e.input,
          r = t.input,
          i =
            (!n && !r) ||
            (n != null &&
              r != null &&
              n.anchorPos === r.anchorPos &&
              n.caretPos === r.caretPos &&
              n.blockFrom === r.blockFrom &&
              n.blockTo === r.blockTo &&
              n.triggerPos === r.triggerPos),
          a = e.suggestion,
          o = t.suggestion,
          s =
            (!a && !o) ||
            (a != null &&
              o != null &&
              a.id === o.id &&
              a.from === o.from &&
              a.to === o.to);
        return (
          i &&
          s &&
          e.lastResolvedSuggestionId === t.lastResolvedSuggestionId &&
          e.lastResolvedReason === t.lastResolvedReason
        );
      }),
      (T = (e, t) =>
        e === t
          ? !0
          : e.triggerPos !== t.triggerPos ||
              e.anchorPos !== t.anchorPos ||
              e.query !== t.query ||
              e.normalizedQuery !== t.normalizedQuery ||
              e.highlightedOptionId !== t.highlightedOptionId ||
              e.visibleOptionIds.length !== t.visibleOptionIds.length
            ? !1
            : e.visibleOptionIds.every((e, n) => e === t.visibleOptionIds[n])),
      (E = {
        editorView: null,
        slashMenuState: d,
        emojiSuggestionState: null,
        generatePluginState: null,
        selectionSummary: { isCollapsed: !0 },
        historySummary: { canUndo: !1, canRedo: !1 },
        docChangeCount: 0,
      }),
      (D = (e, t) =>
        e.editorView === t.editorView &&
        T(e.slashMenuState, t.slashMenuState) &&
        e.emojiSuggestionState?.mode === t.emojiSuggestionState?.mode &&
        e.emojiSuggestionState?.from === t.emojiSuggestionState?.from &&
        e.emojiSuggestionState?.to === t.emojiSuggestionState?.to &&
        e.emojiSuggestionState?.query === t.emojiSuggestionState?.query &&
        w(e.generatePluginState, t.generatePluginState) &&
        e.selectionSummary.isCollapsed === t.selectionSummary.isCollapsed &&
        e.selectionSummary.caretLinkHref === t.selectionSummary.caretLinkHref &&
        e.historySummary.canUndo === t.historySummary.canUndo &&
        e.historySummary.canRedo === t.historySummary.canRedo &&
        e.docChangeCount === t.docChangeCount),
      (O = () => {
        let e = E,
          t = null,
          n = new Set(),
          i = () => {
            n.forEach((e) => e());
          },
          a = (t) => {
            let n = { ...e, ...t };
            D(e, n) || ((e = n), i());
          };
        return {
          getSnapshot: () => e,
          restoreStateFromProps: ({ schema: e, plugins: n }) =>
            t == null || t.schema !== e ? null : t.reconfigure({ plugins: n }),
          subscribe: (e) => (
            n.add(e),
            () => {
              n.delete(e);
            }
          ),
          setView: (e) => {
            if (!e) {
              a({
                editorView: null,
                slashMenuState: d,
                emojiSuggestionState: null,
                generatePluginState: null,
                selectionSummary: { isCollapsed: !0 },
                historySummary: { canUndo: !1, canRedo: !1 },
                docChangeCount: 0,
              });
              return;
            }
            a({ editorView: e });
          },
          clearView: (t) => {
            e.editorView === t &&
              a({
                editorView: null,
                slashMenuState: d,
                emojiSuggestionState: null,
                generatePluginState: null,
                selectionSummary: { isCollapsed: !0 },
                historySummary: { canUndo: !1, canRedo: !1 },
                docChangeCount: 0,
              });
          },
          syncFromState: (n, o) => {
            let s = t != null && !t.selection.eq(n.selection),
              c = e;
            t = n;
            let u = g.getState(n) ?? d,
              f = _.getState(n)?.suggestion ?? null,
              p = v.getState(n) ?? null,
              m = n.selection.empty
                ? (n.schema.marks.link?.isInSet(n.selection.$from.marks()) ??
                  n.schema.marks.link?.isInSet(
                    n.selection.$from.nodeAfter?.marks ?? [],
                  ))
                : void 0,
              h = {
                caretLinkHref:
                  typeof m?.attrs.href == `string` ? m.attrs.href : void 0,
                isCollapsed: n.selection.empty,
              },
              y = { canUndo: r(n) > 0, canRedo: l(n) > 0 },
              b = +!!o?.docChanged;
            (a({
              slashMenuState: u,
              emojiSuggestionState: f,
              generatePluginState: p,
              selectionSummary: h,
              historySummary: y,
              docChangeCount: e.docChangeCount + b,
            }),
              s && e === c && i());
          },
        };
      }),
      (k = (e) =>
        new i({
          view(t) {
            return (
              e.setView(t),
              e.syncFromState(t.state),
              {
                update(t, n) {
                  e.syncFromState(t.state, {
                    docChanged: !n.doc.eq(t.state.doc),
                  });
                },
                destroy() {
                  e.clearView(t);
                },
              }
            );
          },
        })),
      (A = (e) => {
        "use forget";
        return (0, C.useSyncExternalStore)(
          e.subscribe,
          e.getSnapshot,
          e.getSnapshot,
        );
      }));
  }))();
}
function M(e, t) {
  return (
    e.eq(t) ||
    (e.type === t.type &&
      e.text === t.text &&
      e.childCount === t.childCount &&
      e.content.content.every((e, n) => M(e, t.child(n))))
  );
}
var N, P, F, I, L;
function R() {
  return (R = e(() => {
    (a(),
      (N = s()),
      u(),
      j(),
      S(),
      b(),
      (P = c()),
      (F = (e) => f(e)),
      (I = typeof window > `u` ? N.useEffect : N.useLayoutEffect),
      (L = (0, N.forwardRef)(function (
        {
          editorKey: e,
          markdown: n,
          ariaLabel: r,
          className: i,
          createEditor: a = F,
          editable: o = !0,
          editorClassName: s,
          newlineSelectionAppearance: c = `default`,
          onBlur: l,
          onChange: u,
          placeholder: d,
          proseMirrorStore: f,
          tableSelectionAppearance: p = `default`,
        },
        m,
      ) {
        let h = (0, N.useRef)(null),
          g = (0, N.useRef)(null),
          _ = (0, N.useRef)(o),
          v = (0, N.useRef)(n),
          b = (0, N.useRef)(l),
          S = (0, N.useRef)(u),
          C = (0, N.useRef)(null),
          w = (0, N.useMemo)(() => ({ dispose: void 0 }), [r, a, s, e, d, f]);
        return (
          (_.current = o),
          (b.current = l),
          (S.current = u),
          (0, N.useImperativeHandle)(
            m,
            () => ({
              focus: () => g.current?.view.focus(),
              getMarkdown: () => g.current?.getMarkdown() ?? v.current ?? ``,
              get view() {
                return g.current?.view ?? null;
              },
            }),
            [e],
          ),
          I(() => {
            let e = h.current;
            if (e == null || w.dispose != null) return;
            (C.current?.dispose?.(), (C.current = w));
            let n = a({
              attributes: {
                ...(r == null ? {} : { "aria-label": r }),
                "aria-multiline": `true`,
                class: t(`ProseMirror`, x.content, s),
                role: `textbox`,
              },
              editable: _.current,
              markdown: v.current,
              mount: e,
              onChange: ({ markdown: e }) => {
                e !== v.current && ((v.current = e), S.current?.(e));
              },
              placeholder: d,
              plugins: f == null ? void 0 : [k(f)],
            });
            g.current = n;
            let i = w.state;
            (i != null &&
              M(i.doc, n.view.state.doc) &&
              n.view.dispatch(
                n.view.state.tr.setSelection(
                  i.selection.getBookmark().resolve(n.view.state.doc),
                ),
              ),
              (w.state = void 0),
              (v.current != null || S.current != null) &&
                (v.current = n.getMarkdown()));
            let o = () => b.current?.();
            (n.view.dom.addEventListener(`blur`, o),
              (w.dispose = () => {
                ((w.state = n.view.state),
                  n.view.dom.removeEventListener(`blur`, o),
                  n.destroy(),
                  (g.current = null),
                  (w.dispose = void 0));
              }));
          }, [r, a, s, e, w, d, f]),
          (0, N.useEffect)(() => () => w.dispose?.(), [w]),
          (0, N.useEffect)(() => {
            g.current?.setEditable(o);
          }, [o]),
          (0, N.useEffect)(() => {
            let e = g.current;
            if (e != null && n != null && n !== v.current) {
              if (o && e.getMarkdown() !== v.current) {
                v.current = e.getMarkdown();
                return;
              }
              (e.setMarkdown(n), (v.current = e.getMarkdown()));
            }
          }, [o, n]),
          (0, P.jsx)(`div`, {
            className: t(x.root, `writing-block-editor`, i),
            ref: h,
            "data-newline-selection-appearance": c,
            "data-table-selection-appearance": p,
            style: { ...y },
          })
        );
      })));
  }))();
}
export { A as a, j as i, R as n, O as r, L as t };
//# sourceMappingURL=writing-block-markdown-editor-1e3393b3a69b.js.map
