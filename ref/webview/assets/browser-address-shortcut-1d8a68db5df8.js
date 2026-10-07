const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./browser-address-suggestion-overlay-7f538fa2ee1e.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./popup-c3109b95668a.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  IT as n,
  Qh as r,
  Qun as i,
  TE as a,
  c2t as o,
  cfn as s,
  eg as c,
  eln as l,
  f2t as u,
  ndn as d,
  p2t as f,
  sfn as p,
  tdn as m,
  vYt as h,
  wE as g,
} from "./app-shared-122c56612a72.js";
import { Sbt as _, wbt as v } from "./app-initial-69cd8dbddec5.js";
var y;
function b() {
  return (b = e(() => {
    (h(),
      n(),
      (y = class {
        composerController;
        mentionDismissalFrame = null;
        mentionDismissalTimeout = null;
        mentionPath = null;
        metadataCleanups = new Set();
        prefersReducedMotion = null;
        constructor(e) {
          this.composerController = e;
        }
        subscribeMentionDismissal = (e) => (
          this.composerController.eventEmitter.addListener(
            `browser-autocomplete-mention-dismissal-change`,
            e,
          ),
          () => {
            this.composerController.eventEmitter.removeListener(
              `browser-autocomplete-mention-dismissal-change`,
              e,
            );
          }
        );
        getMentionDismissalSnapshot = () =>
          this.mentionDismissalTimeout != null;
        setReducedMotion(e) {
          this.prefersReducedMotion = e;
        }
        setMentionPath(e) {
          this.mentionPath = e;
        }
        hasStandaloneMention() {
          if (
            this.mentionPath == null ||
            this.composerController.view.isDestroyed
          )
            return !1;
          let e = !1,
            t = !1;
          return (
            this.composerController.view.state.doc.descendants((n) =>
              n.type.name === `browserTabMention` &&
              n.attrs.path === this.mentionPath
                ? ((t ||= e), (e = !0), !1)
                : (n.isText
                    ? (t ||= n.textContent.trim().length > 0)
                    : (n.isInline ||
                        (n.isBlock && n.type.name !== `paragraph`)) &&
                      (t = !0),
                  !t),
            ),
            e && !t
          );
        }
        dismissStandaloneMentionOnBlur() {
          this.cancelMentionDismissal();
          let e = !0,
            t = () => {
              if (
                ((this.mentionDismissalFrame = null),
                !(
                  this.composerController.view.isDestroyed ||
                  this.composerController.view.hasFocus() ||
                  !this.hasStandaloneMention()
                ))
              ) {
                if (!this.composerController.isInputActive) {
                  e &&
                    ((e = !1),
                    (this.mentionDismissalFrame = requestAnimationFrame(t)));
                  return;
                }
                if (
                  this.prefersReducedMotion ??
                  window.matchMedia?.(`(prefers-reduced-motion: reduce)`)
                    .matches
                ) {
                  this.composerController.setText(``);
                  return;
                }
                ((this.mentionDismissalTimeout = window.setTimeout(() => {
                  this.completeMentionDismissal();
                }, 150)),
                  this.composerController.eventEmitter.emit(
                    `browser-autocomplete-mention-dismissal-change`,
                  ));
              }
            };
          this.mentionDismissalFrame = requestAnimationFrame(t);
        }
        cancelMentionDismissal() {
          (this.mentionDismissalFrame != null &&
            (cancelAnimationFrame(this.mentionDismissalFrame),
            (this.mentionDismissalFrame = null)),
            this.mentionDismissalTimeout != null &&
              (window.clearTimeout(this.mentionDismissalTimeout),
              (this.mentionDismissalTimeout = null),
              this.composerController.eventEmitter.emit(
                `browser-autocomplete-mention-dismissal-change`,
              )));
        }
        completeMentionDismissal() {
          let e =
            this.composerController.isInputActive &&
            !this.composerController.view.hasFocus() &&
            this.hasStandaloneMention();
          (this.cancelMentionDismissal(),
            e && this.composerController.setText(``));
        }
        updateMention(e) {
          if (this.composerController.view.isDestroyed) return !1;
          let t = o.safeParse({
            browserId: e.browserId,
            pluginId: e.pluginId,
            source: e.source,
            tabId: e.tabId,
            snapshot: e.snapshot,
          });
          if (!t.success) return !1;
          let n = f(t.data),
            r = e.faviconUrl ?? ``,
            i = this.composerController.view.state.tr,
            a = !1;
          return (
            this.composerController.view.state.doc.descendants((t, o) => {
              if (t.type.name !== `browserTabMention`) return !0;
              let s = typeof t.attrs.path == `string` ? u(t.attrs.path) : null;
              return (
                s == null ||
                s.browserId !== e.browserId ||
                s.pluginId !== e.pluginId ||
                s.source !== e.source ||
                s.tabId !== e.tabId ||
                ((a = !0), t.attrs.path === n && t.attrs.faviconUrl === r) ||
                (this.mentionPath === t.attrs.path && (this.mentionPath = n),
                (i = i.setNodeMarkup(o, void 0, {
                  ...t.attrs,
                  faviconUrl: r,
                  path: n,
                })),
                !0)
              );
            }),
            i.docChanged &&
              this.composerController.view.dispatch(
                i.setMeta(`addToHistory`, !1),
              ),
            a
          );
        }
        trackMentionMetadata(e) {
          return (
            this.metadataCleanups.add(e),
            () => {
              this.metadataCleanups.delete(e) && e();
            }
          );
        }
        dispose() {
          (this.cancelMentionDismissal(), (this.mentionPath = null));
          for (let e of this.metadataCleanups) e();
          this.metadataCleanups.clear();
        }
      }));
  }))();
}
function x(e) {
  let t = (0, C.c)(21),
    {
      browserConversationId: n,
      composerController: r,
      composerId: i,
      placement: a,
    } = e,
    o;
  t[0] === r
    ? (o = t[1])
    : ((o = () => r.getBrowserAutocompleteRuntime() ?? new y(r)),
      (t[0] = r),
      (t[1] = o));
  let [s] = (0, w.useState)(o),
    c = (0, w.useSyncExternalStore)(
      s.subscribeMentionDismissal,
      s.getMentionDismissalSnapshot,
    ),
    l = v(r, S),
    u,
    f;
  (t[2] !== r || t[3] !== s
    ? ((u = () => {
        r.attachBrowserAutocompleteRuntime(s);
      }),
      (f = [r, s]),
      (t[2] = r),
      (t[3] = s),
      (t[4] = u),
      (t[5] = f))
    : ((u = t[4]), (f = t[5])),
    (0, w.useLayoutEffect)(u, f));
  let p;
  t[6] !== r.view.dom.parentElement || t[7] !== c
    ? ((p = () => {
        let e = r.view.dom.parentElement;
        if (e != null)
          return (
            c
              ? e.setAttribute(
                  `data-dismissing-browser-autocomplete-mention`,
                  ``,
                )
              : e.removeAttribute(
                  `data-dismissing-browser-autocomplete-mention`,
                ),
            () => {
              e.removeAttribute(`data-dismissing-browser-autocomplete-mention`);
            }
          );
      }),
      (t[6] = r.view.dom.parentElement),
      (t[7] = c),
      (t[8] = p))
    : (p = t[8]);
  let m;
  (t[9] !== r || t[10] !== c
    ? ((m = [r, c]), (t[9] = r), (t[10] = c), (t[11] = m))
    : (m = t[11]),
    (0, w.useLayoutEffect)(p, m));
  let h, g;
  if (
    (t[12] === r
      ? ((h = t[13]), (g = t[14]))
      : ((h = () =>
          d.subscribe(`browser-sidebar-web-contents-pointer-down`, () => {
            r.view.hasFocus() &&
              r.hasStandaloneBrowserAutocompleteMention() &&
              r.view.dom.blur();
          })),
        (g = [r]),
        (t[12] = r),
        (t[13] = h),
        (t[14] = g)),
    (0, w.useEffect)(h, g),
    l == null)
  )
    return null;
  let _;
  return (
    t[15] !== n || t[16] !== l || t[17] !== r || t[18] !== i || t[19] !== a
      ? ((_ = (0, T.jsx)(E, {
          browserConversationId: n,
          composerController: r,
          composerId: i,
          placement: a,
          suggestionState: l,
        })),
        (t[15] = n),
        (t[16] = l),
        (t[17] = r),
        (t[18] = i),
        (t[19] = a),
        (t[20] = _))
      : (_ = t[20]),
    _
  );
}
function S(e) {
  let t = r.getState(e.view.state);
  return t?.active === !0 && t.kind === `browser-autocomplete` ? t : null;
}
var C, w, T, E;
function D() {
  return (D = e(() => {
    ((C = p()),
      (w = s()),
      c(),
      _(),
      g(),
      m(),
      b(),
      (T = l()),
      t(),
      (E = a(
        async () =>
          (
            await i(
              async () => {
                let { BrowserAddressSuggestionOverlay: e } = await import(
                  `./browser-address-suggestion-overlay-7f538fa2ee1e.js`
                );
                return { BrowserAddressSuggestionOverlay: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
              import.meta.url,
            )
          ).BrowserAddressSuggestionOverlay,
        { propagateLoadError: !0 },
      )));
  }))();
}
D();
export { x as BrowserAddressShortcut };
//# sourceMappingURL=browser-address-shortcut-1d8a68db5df8.js.map
