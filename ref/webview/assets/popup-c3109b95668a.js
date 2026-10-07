import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as n,
  ME as r,
  Ott as i,
  PE as a,
  Ucn as o,
  _E as s,
  eln as c,
  ktt as l,
  lW as u,
  mE as d,
  nC as f,
  rC as p,
  sfn as m,
} from "./app-shared-122c56612a72.js";
function h(e, t) {
  let n = e.flatMap(({ result: e }) => (e.isRetained ? [] : e.suggestions)),
    r =
      t === 1
        ? n
        : [
            ...(0, g.default)(
              n.filter(({ navigationType: e }) => e == null),
              [
                ({ textMatch: e }) => (e == null ? 3 : v[e]),
                ({ isExistingDestination: e }) => !e,
              ],
            ),
            ...n.filter(({ navigationType: e }) => e != null),
          ],
    i = r.filter(({ placement: e }) => e == null),
    a = i.findIndex(({ navigationType: e }) => e === `search`);
  (i.splice(
    a < 0 ? i.length : a,
    0,
    ...r.filter(({ placement: e }) => e === `before-search`),
  ),
    i.push(...r.filter(({ placement: e }) => e === `after-navigation`)));
  let o = new Map(
      e.flatMap(({ source: e, result: t }) =>
        t.suggestions.map(({ id: t }) => [t, e]),
      ),
    ),
    s = new Map();
  return i.filter(({ id: e }) => {
    let t = o.get(e);
    if (t?.maxSuggestions == null) return !0;
    let n = s.get(t.id) ?? 0;
    return (s.set(t.id, n + 1), n < t.maxSuggestions);
  });
}
var g, _, v, y;
function b() {
  return (b = e(() => {
    ((g = t(u(), 1)),
      (_ = 50),
      (v = { exact: 0, prefix: 1, substring: 2 }),
      (y = class {
        query = null;
        sources = [];
        selection = null;
        starting = !1;
        deadline;
        publication = null;
        results = [];
        pendingDeletion = null;
        isComposing = !1;
        preventInlineAutocompleteOnNextChange = !1;
        cached = null;
        listeners = new Set();
        subscribe = (e, t = this.sources) => {
          (this.listeners.add(e), (this.sources = t), this.onSourcesChanged());
          let n = t.flatMap(
            (e) => e.subscribe?.(() => this.onSourcesChanged()) ?? [],
          );
          return () => {
            (this.listeners.delete(e), n.forEach((e) => e()));
          };
        };
        getSnapshot = (e = this.sources) => {
          if (this.cached?.sources === e) return this.cached.snapshot;
          let t = e === this.sources ? this.results : this.readResults(e),
            n = this.publication,
            r = n?.phase === `collecting` || n?.phase === `awaiting-results`,
            i = r ? n.retained : null,
            a = new Map(
              t.flatMap(({ result: e }) =>
                e.isRetained ? [] : e.suggestions.map((e) => [e.id, e]),
              ),
            ),
            o =
              n?.phase === `published`
                ? n.ids.flatMap((e) => a.get(e) ?? [])
                : (i?.suggestions.filter(({ id: e }) => {
                    let n = i.contexts.get(e);
                    return t.some(
                      ({ source: e, result: t }) =>
                        e.id === n?.sourceId &&
                        t.retentionKey === n.retentionKey,
                    );
                  }) ?? []),
            s = r ? -1 : o.findIndex(({ id: e }) => e === this.selection?.id),
            c = o[s] ?? null,
            l = r ? o.findIndex(({ id: e }) => e === i?.selectedId) : s,
            u = null;
          r && l >= 0
            ? (u = i?.preview ?? null)
            : c != null &&
              (this.selection?.keyboard === !0
                ? (u = c.preview?.selected ?? null)
                : this.query?.preventInlineAutocomplete ||
                  (u = c.preview?.inline ?? null));
          let d = {
            query: this.query?.value ?? null,
            suggestions: o,
            selectedSuggestion: c,
            isSelectedSuggestionMissing: this.selection != null && c == null,
            isKeyboardSelection: this.hasKeyboardSelection(),
            selectedIndex: s,
            displayedSelectedIndex: l,
            isPending: r,
            preview: u,
          };
          return ((this.cached = { sources: e, snapshot: d }), d);
        };
        start(e, t) {
          if (e.value.length > 0 && e.value.trim().length === 0) {
            this.stop(`clobbered`, !1);
            return;
          }
          let n = this.getSnapshot(t),
            r = n.preview,
            i =
              this.publication?.phase === `collecting` ||
              this.publication?.phase === `awaiting-results`
                ? this.publication.retained?.contexts
                : void 0,
            a = new Map(
              this.readResults(t).flatMap(({ source: e, result: t }) =>
                t.suggestions.map(({ id: n }) => [
                  n,
                  { sourceId: e.id, retentionKey: t.retentionKey },
                ]),
              ),
            ),
            { value: o, selectionStart: s, selectionEnd: c } = e,
            l =
              o.length === 0 ||
              !!e.preventInlineAutocomplete ||
              this.isComposing ||
              s !== o.length ||
              c !== o.length,
            u =
              !l &&
              !this.hasKeyboardSelection() &&
              n.query != null &&
              r != null &&
              r.selectionStart === n.query.length &&
              r.selectionEnd === r.value.length &&
              r.selectionStart < r.selectionEnd &&
              o.length > n.query.length &&
              o.toLowerCase().startsWith(n.query.toLowerCase()) &&
              r.value.toLowerCase().startsWith(o.toLowerCase());
          (this.beginCollection({
            suggestions: n.suggestions,
            contexts: new Map(
              n.suggestions.flatMap(({ id: e }) => {
                let t = a.get(e) ?? i?.get(e);
                return t == null ? [] : [[e, t]];
              }),
            ),
            selectedId:
              o === `` ? void 0 : n.suggestions[n.displayedSelectedIndex]?.id,
            preview: u
              ? {
                  selectionEnd: r.value.length,
                  selectionStart: o.length,
                  value: `${o}${r.value.slice(o.length)}`,
                }
              : null,
          }),
            (this.starting = !0),
            (this.pendingDeletion = null));
          let d = {
            value: o,
            selectionStart: s,
            selectionEnd: c,
            preventInlineAutocomplete: l,
          };
          ((this.query = d), (this.cached = null));
          for (let e of this.sources)
            t.some(({ id: t }) => t === e.id) || e.stop?.(`interaction`, !1);
          this.sources = t;
          for (let e of t)
            e.start?.(d, () => {
              this.query === d && !this.starting && this.onSourcesChanged();
            });
          ((this.starting = !1), (this.results = []), this.onSourcesChanged());
        }
        stop(e, t) {
          ((this.query = null),
            (this.selection = null),
            clearTimeout(this.deadline),
            (this.publication = null),
            (this.results = []),
            (this.pendingDeletion = null),
            (this.preventInlineAutocompleteOnNextChange = !1),
            t && (this.isComposing = !1));
          for (let n of this.sources) n.stop?.(e, t);
          ((this.sources = []), (this.cached = null), this.publish());
        }
        moveSelection(e, t = this.sources) {
          let n = this.getSnapshot(t),
            r = this.query;
          if (n.isPending || n.suggestions.length === 0 || r == null) return;
          let i =
            (n.selectedIndex + e + n.suggestions.length) % n.suggestions.length;
          n.selectedIndex < 0 && (i = e > 0 ? 0 : n.suggestions.length - 1);
          let a = n.suggestions[i],
            o = t.find((e) => {
              let t = e.getSuggestions(r.value);
              return (
                t != null &&
                !t.isRetained &&
                t.suggestions.some(({ id: e }) => e === a.id)
              );
            });
          o != null &&
            ((this.selection = { id: a.id, sourceId: o.id, keyboard: !0 }),
            this.publish());
        }
        acceptSuggestion(e, t, n = this.sources) {
          let r = this.getSnapshot(n);
          return (
            !r.isPending &&
            (r.suggestions.find((t) => t.id === e)?.onSelect(t, r) ?? !1)
          );
        }
        deleteSuggestion(e, t = this.sources) {
          let n = this.query;
          if (
            this.getSnapshot(t).isPending ||
            e.deleteAction == null ||
            n == null
          )
            return !1;
          let r = t.find((t) =>
            t
              .getSuggestions(n.value)
              ?.suggestions.some(({ id: t }) => t === e.id),
          );
          return (
            r != null &&
            ((this.pendingDeletion = {
              sourceId: r.id,
              id: e.id,
              index:
                r
                  .getSuggestions(n.value)
                  ?.suggestions.findIndex(({ id: t }) => t === e.id) ?? -1,
            }),
            e.deleteAction.run()
              ? ((this.publication = {
                  phase: `published`,
                  ids: h(this.readResults(t), t.length).map(({ id: e }) => e),
                }),
                this.onSourcesChanged(),
                !0)
              : ((this.pendingDeletion = null), !1))
          );
        }
        hasKeyboardSelection() {
          return this.selection?.keyboard === !0;
        }
        setComposing(e) {
          this.isComposing = e;
        }
        setPreventInlineAutocompleteOnNextChange(e) {
          this.preventInlineAutocompleteOnNextChange = e;
        }
        shouldPreventInlineAutocompleteOnNextChange() {
          return this.preventInlineAutocompleteOnNextChange;
        }
        consumePreventInlineAutocompleteOnNextChange() {
          let e = this.preventInlineAutocompleteOnNextChange;
          return ((this.preventInlineAutocompleteOnNextChange = !1), e);
        }
        isAutocompleteSelection(e, t, n, r = this.sources) {
          let i = this.getSnapshot(r),
            a = (r) =>
              r?.value === e && r.selectionStart === t && r.selectionEnd === n;
          return (
            (this.query?.value === e &&
              this.query.selectionStart === t &&
              this.query.selectionEnd === n) ||
            a(i.preview) ||
            i.suggestions.some(
              ({ preview: e }) => a(e?.inline) || a(e?.selected),
            )
          );
        }
        readResults(e) {
          let t = this.query;
          return t == null
            ? []
            : e.flatMap((e) => {
                let n = e.getSuggestions(t.value);
                return n == null ? [] : [{ source: e, result: n }];
              });
        }
        beginCollection(e) {
          (clearTimeout(this.deadline),
            (this.selection = null),
            (this.publication = { phase: `collecting`, retained: e }),
            (this.deadline = setTimeout(() => {
              this.publication?.phase === `collecting` &&
                ((this.publication = {
                  ...this.publication,
                  phase: `awaiting-results`,
                }),
                this.onSourcesChanged());
            }, _)));
        }
        onSourcesChanged() {
          if (this.starting) return;
          if (this.query == null) {
            this.publish();
            return;
          }
          let e = this.readResults(this.sources);
          this.results.some(
            ({ source: t, result: n }) =>
              n.retentionKey != null &&
              n.retentionKey !==
                e.find((e) => e.source.id === t.id)?.result.retentionKey &&
              (this.selection == null || this.selection.sourceId === t.id),
          ) && this.beginCollection(null);
          let t = this.publication;
          (t?.phase === `published` &&
            t.ids.length > 0 &&
            !e.some(
              ({ result: e }) =>
                !e.isRetained &&
                e.suggestions.some(({ id: e }) => t.ids.includes(e)),
            ) &&
            (!this.hasKeyboardSelection() &&
              this.results.some(
                ({ source: e, result: t }) =>
                  e.id === this.selection?.sourceId && t.isPending,
              ) &&
              (this.selection = null),
            (this.publication = { phase: `awaiting-results`, retained: null })),
            (this.results = e),
            (this.cached = null));
          let n = this.pendingDeletion,
            r = e.find(({ source: e }) => e.id === n?.sourceId)?.result;
          if (
            n != null &&
            r != null &&
            !r.suggestions.some(({ id: e }) => e === n.id)
          ) {
            if (this.selection?.id === n.id) {
              let e =
                r.suggestions[Math.min(n.index, r.suggestions.length - 1)];
              this.selection =
                e == null ? null : { ...this.selection, id: e.id };
            }
            this.pendingDeletion = null;
          }
          (this.advancePublication(), this.publish());
        }
        advancePublication() {
          let e = this.publication;
          if (e != null) {
            if (e.phase !== `published`) {
              let t = this.results.some(({ result: e }) => e.isPending);
              if (e.phase === `collecting` && t) return;
              clearTimeout(this.deadline);
              let n = h(this.results, this.sources.length);
              if (n.length === 0 && t) {
                this.publication = {
                  phase: `awaiting-results`,
                  retained: e.phase === `unavailable` ? null : e.retained,
                };
                return;
              }
              this.publication =
                n.length === 0 && this.results.length < this.sources.length
                  ? { phase: `unavailable` }
                  : { phase: `published`, ids: n.map(({ id: e }) => e) };
            }
            if (this.selection == null) {
              let e = this.getSnapshot().suggestions.find(
                  ({ canBeDefault: e }) => e,
                ),
                t = this.results.find(
                  ({ result: t }) =>
                    !t.isRetained &&
                    t.suggestions.some(({ id: t }) => t === e?.id),
                )?.source;
              e != null &&
                t != null &&
                (this.selection = { id: e.id, sourceId: t.id, keyboard: !1 });
            }
          }
        }
        publish() {
          ((this.cached = null), this.listeners.forEach((e) => e()));
        }
      }));
  }))();
}
function x(e) {
  let t = (0, w.c)(17),
    {
      label: i,
      listboxId: a,
      suggestions: o,
      onDelete: s,
      onDeleteBlur: c,
      onSelect: u,
      selectedIndex: p,
    } = e,
    m;
  if (
    t[0] !== a ||
    t[1] !== s ||
    t[2] !== c ||
    t[3] !== u ||
    t[4] !== p ||
    t[5] !== o
  ) {
    let e;
    (t[7] !== a || t[8] !== s || t[9] !== c || t[10] !== u || t[11] !== p
      ? ((e = (e, t) => {
          let i = t === p;
          return (0, T.jsxs)(
            `div`,
            {
              className: `group relative`,
              role: `presentation`,
              children: [
                (0, T.jsx)(`button`, {
                  id: `${a}-option-${t}`,
                  className: n(
                    `flex h-9 w-full shrink-0 cursor-interaction items-center gap-2.5 rounded-lg px-2.5 pe-9 text-start text-[13px] outline-none select-none`,
                    i && e.isEmphasized && `bg-primary-soft-active`,
                    i && !e.isEmphasized && `bg-primary-ghost-hover`,
                    !i && `hover:bg-background-primary-ghost-hover/60`,
                  ),
                  tabIndex: -1,
                  type: `button`,
                  "aria-label": e.ariaLabel,
                  "aria-selected": i,
                  "data-browser-sidebar-skip-address-commit": `true`,
                  role: `option`,
                  onClick: () => u(e),
                  onPointerDown: C,
                  children: e.content,
                }),
                s != null && e.deleteAction != null
                  ? (0, T.jsx)(r, {
                      className: n(
                        `absolute end-2.5 top-1/2 -translate-y-1/2`,
                        !i &&
                          `opacity-0 group-hover:opacity-100 focus-visible:opacity-100`,
                      ),
                      color: `blockAction`,
                      radius: `small`,
                      size: `iconCircleSm`,
                      type: `button`,
                      "aria-label": e.deleteAction.label,
                      "data-browser-sidebar-autocomplete-delete": `true`,
                      "data-browser-sidebar-skip-address-commit": `true`,
                      onBlur: (e) => c?.(e.relatedTarget),
                      onClick: (t) => {
                        (t.stopPropagation(), s(e));
                      },
                      onPointerDown: S,
                      children: (0, T.jsx)(d, {
                        legacyIcon: f,
                        asset16: l,
                        legacyClassName: `icon-2xs`,
                        "aria-hidden": !0,
                      }),
                    })
                  : null,
              ],
            },
            e.renderKey ?? e.id,
          );
        }),
        (t[7] = a),
        (t[8] = s),
        (t[9] = c),
        (t[10] = u),
        (t[11] = p),
        (t[12] = e))
      : (e = t[12]),
      (m = o.map(e)),
      (t[0] = a),
      (t[1] = s),
      (t[2] = c),
      (t[3] = u),
      (t[4] = p),
      (t[5] = o),
      (t[6] = m));
  } else m = t[6];
  let h;
  return (
    t[13] !== i || t[14] !== a || t[15] !== m
      ? ((h = (0, T.jsx)(`div`, {
          id: a,
          className: `flex max-h-[inherit] w-full flex-col overflow-y-auto rounded-xl border border-primary-outline bg-primary-soft p-1 text-default shadow-lg`,
          "aria-label": i,
          role: `listbox`,
          children: m,
        })),
        (t[13] = i),
        (t[14] = a),
        (t[15] = m),
        (t[16] = h))
      : (h = t[16]),
    h
  );
}
function S(e) {
  (e.preventDefault(), e.stopPropagation());
}
function C(e) {
  return e.preventDefault();
}
var w, T;
function E() {
  return (E = e(() => {
    ((w = m()), i(), o(), a(), s(), p(), (T = c()));
  }))();
}
export { b as i, E as n, y as r, x as t };
//# sourceMappingURL=popup-c3109b95668a.js.map
