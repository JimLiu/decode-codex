import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  BS as n,
  Ctt as r,
  D$ as i,
  DG as a,
  EJt as o,
  EOt as s,
  Ein as c,
  Gjt as l,
  KNt as u,
  OG as d,
  OOt as f,
  Oin as p,
  P$ as m,
  QT as h,
  SJt as g,
  Stt as _,
  Tst as v,
  VS as y,
  Wjt as ee,
  XT as te,
  aC as ne,
  cE as re,
  cdn as ie,
  cfn as b,
  eA as ae,
  eln as oe,
  f7t as se,
  iC as ce,
  lE as le,
  ldn as x,
  m7t as ue,
  sfn as S,
  wst as C,
} from "./app-shared-122c56612a72.js";
import {
  $ct as de,
  DBt as w,
  EBt as fe,
  Qct as pe,
  bft as T,
  e1t as me,
  elt as E,
  hft as D,
  mft as he,
  n1t as ge,
  nlt as O,
  rlt as _e,
  t1t as ve,
  vft as ye,
  xft as k,
  yft as be,
} from "./app-initial-69cd8dbddec5.js";
import { n as xe, r as Se, t as Ce } from "./use-target-apps-5013b9db96d7.js";
function we(e, t, n) {
  let r = e == null ? null : (0, N.jsx)(`div`, { slot: T, children: e }),
    i =
      t != null && n != null
        ? (0, N.jsx)(`div`, { slot: ye, children: t(n.item, n.context) })
        : null;
  return r == null && i == null
    ? null
    : (0, N.jsxs)(N.Fragment, { children: [r, i] });
}
function Te(e, t) {
  return typeof window > `u` && t != null
    ? (0, N.jsxs)(N.Fragment, {
        children: [
          (0, N.jsx)(`template`, {
            shadowrootmode: `open`,
            dangerouslySetInnerHTML: { __html: t.shadowHtml },
          }),
          e,
        ],
      })
    : (0, N.jsx)(N.Fragment, { children: e });
}
function A(e) {
  let t = e.shadowRoot;
  return (
    t?.querySelector(`[data-file-tree-id]`) instanceof HTMLElement ||
    t?.querySelector(`[data-file-tree-id]`) instanceof SVGElement ||
    e.querySelector(`template[shadowrootmode="open"]`) instanceof
      HTMLTemplateElement
  );
}
function j(e, t, n, r, i) {
  let a = { ...(e ?? {}) };
  if ((t != null && delete a.header, n)) {
    let t = e?.contextMenu,
      n = t?.onClose,
      o = t?.onOpen;
    ((a.contextMenu = {
      ...(t ?? {}),
      enabled: !0,
      onClose: () => {
        (n?.(), r());
      },
      onOpen: (e, t) => {
        (i(e, t), o?.(e, t));
      },
    }),
      delete a.contextMenu.render);
  }
  return a.header != null || a.contextMenu != null ? a : void 0;
}
function Ee({
  header: e,
  id: t,
  model: n,
  preloadedData: r,
  renderContextMenu: i,
  ...a
}) {
  let [o, s] = (0, M.useState)(null),
    [c, l] = (0, M.useState)(null),
    u = (0, M.useRef)(n.getComposition()),
    d = (0, M.useRef)(n);
  d.current !== n && ((d.current = n), (u.current = n.getComposition()));
  let f = i != null,
    p = (0, M.useCallback)(() => {
      s(null);
    }, []),
    m = (0, M.useCallback)((e, t) => {
      s({ context: t, item: e });
    }, []),
    h = u.current,
    g = (0, M.useMemo)(() => j(h, e, f, p, m), [h, p, m, f, e]),
    _ = (0, M.useCallback)((e) => {
      l(e);
    }, []);
  ((0, M.useEffect)(() => {
    f || s(null);
  }, [f]),
    P(() => {
      n.setComposition(g);
    }, [g, n]),
    P(() => {
      if (c != null)
        return (
          r != null && A(c)
            ? n.hydrate({ fileTreeContainer: c })
            : n.render({ fileTreeContainer: c }),
          () => {
            (n.unmount(), n.setComposition(h));
          }
        );
    }, [h, c, n, r]));
  let v = Te(we(e, i, o), r),
    y = t ?? r?.id,
    ee = {
      "--trees-item-height": `${String(n.getItemHeight())}px`,
      "--trees-density-override": n.getDensityFactor(),
      ...a.style,
    };
  return (0, N.jsx)(be, {
    ...a,
    id: y,
    ref: _,
    style: ee,
    suppressHydrationWarning: r != null,
    children: v,
  });
}
var M, N, P;
function De() {
  return (De = e(() => {
    (k(),
      (M = b()),
      (N = oe()),
      (P = typeof window > `u` ? M.useEffect : M.useLayoutEffect));
  }))();
}
function Oe(e) {
  let [t] = (0, F.useState)(() => new he(e)),
    n = (0, F.useRef)({ timeout: null, model: t });
  return (
    (0, F.useEffect)(() => {
      let { current: e } = n;
      return (
        e.timeout != null && (clearTimeout(e.timeout), (e.timeout = null)),
        () => {
          e.timeout = setTimeout(() => e.model.cleanUp(), 1);
        }
      );
    }, []),
    { model: t }
  );
}
var F;
function I() {
  return (I = e(() => {
    (D(), (F = b()));
  }))();
}
function ke({
  isLoadingOpenTargets: e = !1,
  onAddToChat: t,
  onCopyPath: n,
  onOpenInTarget: r,
  onSaveAs: i,
  primaryTarget: a,
  targetPath: o,
  visibleTargets: s,
}) {
  if (o == null) return [];
  let l = n == null ? `workspace` : `review`,
    u = [];
  return (
    i != null &&
      u.push({
        id: `save-as`,
        message: c({
          id: `markdown.fileReference.saveAs`,
          defaultMessage: `Save as…`,
          description: `Context menu action to save a file tree item to a user-selected location`,
        }),
        onSelect: () => {
          i(o);
        },
      }),
    n != null &&
      u.push({
        id: `copy-path`,
        message: c({
          id: `codex.review.fileTree.contextMenu.copyPath`,
          defaultMessage: `Copy path`,
          description: `Context menu action to copy the path of a file tree item`,
        }),
        onSelect: () => {
          n(o);
        },
      }),
    t != null &&
      u.push({
        id: `add-to-chat`,
        message: c({
          id: `threadSidePanel.workspaceBrowser.addToChat`,
          defaultMessage: `Add to chat`,
          description: `Context menu action for adding a file from the file tree to the current chat`,
        }),
        onSelect: () => {
          t(o);
        },
      }),
    e
      ? [
          {
            id: `open-in-loading`,
            message: R(l),
            tooltipMessage: c({
              id: `threadSidePanel.workspaceBrowser.openIn.loading`,
              defaultMessage: `Loading available apps…`,
              description: `Tooltip shown when the file tree is still loading app options for opening a file`,
            }),
            enabled: !1,
          },
          { id: `open-in-separator`, type: `separator` },
          ...u,
        ]
      : a == null
        ? u
        : [
            ...O({
              idPrefix: Ae(l),
              messages: L(l),
              onOpenInTarget: (e, t) => {
                r(e, t, o);
              },
              primaryTarget: a,
              visibleTargets: s,
            }),
            { id: `open-in-separator`, type: `separator` },
            ...u,
          ]
  );
}
function Ae(e) {
  switch (e) {
    case `review`:
      return `review-file-tree-open`;
    case `workspace`:
      return `workspace-directory-tree-open`;
  }
}
function L(e) {
  switch (e) {
    case `review`:
      return {
        openInTarget: c({
          id: `codex.review.fileTree.contextMenu.openInTarget`,
          defaultMessage: `Open in {target}`,
          description: `Context menu action to open a review file in the preferred app`,
        }),
        openIn: R(e),
        openInTargetSubmenu: c({
          id: `codex.review.fileTree.contextMenu.openWithTarget`,
          defaultMessage: `{target}`,
          description: `Context menu action to open a review file in a specific app`,
        }),
      };
    case `workspace`:
      return {
        openInTarget: c({
          id: `threadSidePanel.workspaceBrowser.openInTarget`,
          defaultMessage: `Open in {target}`,
          description: `Context menu action to open a workspace browser file in the preferred app`,
        }),
        openIn: R(e),
        openInTargetSubmenu: c({
          id: `threadSidePanel.workspaceBrowser.openInTargetSubmenu`,
          defaultMessage: `{target}`,
          description: `Context menu action to open a workspace browser file in a specific app`,
        }),
      };
  }
}
function R(e) {
  switch (e) {
    case `review`:
      return c({
        id: `codex.review.fileTree.contextMenu.openWith`,
        defaultMessage: `Open with`,
        description: `Context menu submenu label for choosing an app to open a review file`,
      });
    case `workspace`:
      return c({
        id: `threadSidePanel.workspaceBrowser.openIn`,
        defaultMessage: `Open in…`,
        description: `Context menu submenu label for choosing an app to open a workspace browser file`,
      });
  }
}
function je({
  cwd: e,
  isWindowsHost: t,
  itemPath: n,
  targetPathByDisplayPath: r,
}) {
  return n == null ? null : (r.get(n) ?? g(e ?? ``, n, t));
}
function Me() {
  return (Me = e(() => {
    (p(), _e(), o());
  }))();
}
function Ne(e) {
  for (let t of e.composedPath()) {
    if (!(t instanceof Element) || t.getAttribute(`data-item-type`) !== `file`)
      continue;
    let e = t.getAttribute(`data-item-path`);
    if (e) return e;
  }
  return null;
}
function z() {
  return (z = e(() => {}))();
}
var B;
function V() {
  return (V = e(() => {
    B = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M10 6.41797C10.367 6.41815 10.6649 6.71599 10.665 7.08301V9.33496H12.916C13.2832 9.33496 13.5809 9.63287 13.5811 10C13.5809 10.3671 13.2832 10.665 12.916 10.665H10.665V12.916C10.665 13.2832 10.3671 13.5809 10 13.5811C9.63284 13.5809 9.33496 13.2832 9.33496 12.916V10.665H7.08301C6.71596 10.6649 6.41815 10.367 6.41797 10C6.41813 9.63295 6.71595 9.33509 7.08301 9.33496H9.33496V7.08301C9.33513 6.71596 9.63295 6.4181 10 6.41797Z" fill="currentColor" />
  <path d="M12.666 2.66797C13.3549 2.66797 13.9121 2.66735 14.3623 2.7041C14.8202 2.74151 15.2268 2.82084 15.6035 3.0127C16.1989 3.31608 16.6829 3.80115 16.9863 4.39649C17.1781 4.77304 17.2575 5.17902 17.2949 5.63672C17.3317 6.08689 17.3311 6.64406 17.3311 7.33301V12.666C17.3311 13.3549 17.3317 13.9121 17.2949 14.3623C17.2575 14.8203 17.1782 15.2268 16.9863 15.6035C16.6829 16.1988 16.1988 16.6829 15.6035 16.9863C15.2268 17.1783 14.8203 17.2575 14.3623 17.2949C13.9121 17.3317 13.3549 17.3311 12.666 17.3311H7.33301C6.64403 17.3311 6.08691 17.3317 5.63672 17.2949C5.17899 17.2575 4.77306 17.1781 4.39649 16.9863C3.80114 16.6829 3.31609 16.1989 3.0127 15.6035C2.82085 15.2269 2.74151 14.8202 2.7041 14.3623C2.66736 13.9122 2.66797 13.3548 2.66797 12.666V7.33301C2.66797 6.64406 2.66732 6.08689 2.7041 5.63672C2.74152 5.17904 2.82093 4.77302 3.0127 4.39649C3.31613 3.80104 3.80103 3.31611 4.39649 3.0127C4.77304 2.82092 5.17902 2.74152 5.63672 2.7041C6.08691 2.66732 6.64403 2.66797 7.33301 2.66797H12.666ZM7.33301 3.99805C6.6221 3.99805 6.12859 3.99894 5.74512 4.03027C5.36955 4.06098 5.15798 4.11775 5 4.19824C4.65484 4.37414 4.37416 4.65485 4.19824 5C4.11775 5.15797 4.06098 5.36959 4.03027 5.74512C3.99894 6.12858 3.99805 6.62214 3.99805 7.33301V12.666C3.99805 13.3767 3.99898 13.8705 4.03027 14.2539C4.06094 14.6292 4.11788 14.8411 4.19824 14.999C4.37412 15.3442 4.65487 15.6258 5 15.8018C5.15795 15.8822 5.36972 15.939 5.74512 15.9697C6.12859 16.0011 6.6221 16.001 7.33301 16.001H12.666C13.3767 16.001 13.8705 16.001 14.2539 15.9697C14.6292 15.9391 14.8411 15.8821 14.999 15.8018C15.3443 15.6258 15.6258 15.3443 15.8018 14.999C15.8821 14.8411 15.9391 14.6292 15.9697 14.2539C16.001 13.8705 16.001 13.3767 16.001 12.666V7.33301C16.001 6.62213 16.0011 6.12858 15.9697 5.74512C15.939 5.36976 15.8822 5.15795 15.8018 5C15.6258 4.65488 15.3442 4.37411 14.999 4.19824C14.8411 4.11787 14.6292 4.06094 14.2539 4.03027C13.8705 3.99898 13.3767 3.99805 12.666 3.99805H7.33301Z" fill="currentColor" />
</svg>
`;
  }))();
}
var H;
function U() {
  return (U = e(() => {
    H = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M12.916 9.33496C13.2833 9.33496 13.5811 9.63273 13.5811 10C13.5811 10.3673 13.2833 10.665 12.916 10.665H7.08301C6.71585 10.6649 6.41797 10.3672 6.41797 10C6.41797 9.63281 6.71585 9.33509 7.08301 9.33496H12.916Z" fill="currentColor" />
  <path d="M12.666 2.66797C13.3549 2.66797 13.9121 2.66735 14.3623 2.7041C14.8202 2.74151 15.2268 2.82084 15.6035 3.0127C16.1989 3.31608 16.6829 3.80115 16.9863 4.39649C17.1781 4.77304 17.2575 5.17902 17.2949 5.63672C17.3317 6.08689 17.3311 6.64406 17.3311 7.33301V12.666C17.3311 13.3549 17.3317 13.9121 17.2949 14.3623C17.2575 14.8203 17.1782 15.2268 16.9863 15.6035C16.6829 16.1988 16.1988 16.6829 15.6035 16.9863C15.2268 17.1783 14.8203 17.2575 14.3623 17.2949C13.9121 17.3317 13.3549 17.3311 12.666 17.3311H7.33301C6.64403 17.3311 6.08691 17.3317 5.63672 17.2949C5.17899 17.2575 4.77306 17.1781 4.39649 16.9863C3.80114 16.6829 3.31609 16.1989 3.0127 15.6035C2.82085 15.2269 2.74151 14.8202 2.7041 14.3623C2.66736 13.9122 2.66797 13.3548 2.66797 12.666V7.33301C2.66797 6.64406 2.66732 6.08689 2.7041 5.63672C2.74152 5.17904 2.82093 4.77302 3.0127 4.39649C3.31613 3.80104 3.80103 3.31611 4.39649 3.0127C4.77304 2.82092 5.17902 2.74152 5.63672 2.7041C6.08691 2.66732 6.64403 2.66797 7.33301 2.66797H12.666ZM7.33301 3.99805C6.6221 3.99805 6.12859 3.99894 5.74512 4.03027C5.36955 4.06098 5.15798 4.11775 5 4.19824C4.65484 4.37414 4.37416 4.65485 4.19824 5C4.11775 5.15797 4.06098 5.36959 4.03027 5.74512C3.99894 6.12858 3.99805 6.62214 3.99805 7.33301V12.666C3.99805 13.3767 3.99898 13.8705 4.03027 14.2539C4.06094 14.6292 4.11788 14.8411 4.19824 14.999C4.37412 15.3442 4.65487 15.6258 5 15.8018C5.15795 15.8822 5.36972 15.939 5.74512 15.9697C6.12859 16.0011 6.6221 16.001 7.33301 16.001H12.666C13.3767 16.001 13.8705 16.001 14.2539 15.9697C14.6292 15.9391 14.8411 15.8821 14.999 15.8018C15.3443 15.6258 15.6258 15.3443 15.8018 14.999C15.8821 14.8411 15.9391 14.6292 15.9697 14.2539C16.001 13.8705 16.001 13.3767 16.001 12.666V7.33301C16.001 6.62213 16.0011 6.12858 15.9697 5.74512C15.939 5.36976 15.8822 5.15795 15.8018 5C15.6258 4.65488 15.3442 4.37411 14.999 4.19824C14.8411 4.11787 14.6292 4.06094 14.2539 4.03027C13.8705 3.99898 13.3767 3.99805 12.666 3.99805H7.33301Z" fill="currentColor" />
</svg>
`;
  }))();
}
var Pe;
function W() {
  return (W = e(() => {
    Pe = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M10 8.33301C10.9205 8.33301 11.667 9.07953 11.667 10C11.667 10.9205 10.9205 11.667 10 11.667C9.07961 11.6669 8.334 10.9204 8.33399 10C8.33399 9.07958 9.0796 8.3331 10 8.33301Z" fill="currentColor" />
  <path d="M12.667 2.66797C13.3558 2.66797 13.9132 2.66734 14.3633 2.7041C14.8211 2.74154 15.2279 2.82079 15.6045 3.0127C16.1998 3.31614 16.6839 3.8011 16.9873 4.39649C17.1791 4.77306 17.2585 5.17899 17.2959 5.63672C17.3327 6.08689 17.332 6.64406 17.332 7.33301V12.666C17.332 13.3548 17.3326 13.9122 17.2959 14.3623C17.2585 14.8201 17.1791 15.2269 16.9873 15.6035C16.684 16.1987 16.1996 16.6829 15.6045 16.9863C15.2279 17.1782 14.8211 17.2575 14.3633 17.2949C13.9132 17.3317 13.3558 17.3311 12.667 17.3311H7.33399C6.64513 17.3311 6.08786 17.3317 5.6377 17.2949C5.17997 17.2575 4.77403 17.1781 4.39746 16.9863C3.80197 16.6829 3.31712 16.199 3.01367 15.6035C2.82172 15.2268 2.7425 14.8203 2.70508 14.3623C2.66833 13.9121 2.66895 13.3549 2.66895 12.666V7.33301C2.66895 6.64406 2.6683 6.08689 2.70508 5.63672C2.7425 5.17907 2.82191 4.77301 3.01367 4.39649C3.31713 3.80115 3.80208 3.31606 4.39746 3.0127C4.77393 2.82108 5.18011 2.7415 5.6377 2.7041C6.08785 2.66736 6.64515 2.66797 7.33399 2.66797H12.667ZM7.33399 3.99805C6.62326 3.99805 6.12954 3.99898 5.74609 4.03027C5.37079 4.06094 5.15893 4.11787 5.00098 4.19824C4.65588 4.37409 4.37516 4.65496 4.19922 5C4.11874 5.15796 4.06196 5.36963 4.03125 5.74512C3.99992 6.12858 3.99902 6.62213 3.99902 7.33301V12.666C3.99902 13.3767 3.99996 13.8705 4.03125 14.2539C4.06193 14.6295 4.11878 14.841 4.19922 14.999C4.37515 15.3443 4.6557 15.6258 5.00098 15.8018C5.15894 15.8821 5.37074 15.9391 5.74609 15.9697C6.12955 16.001 6.62323 16.001 7.33399 16.001H12.667C13.3776 16.001 13.8715 16.001 14.2549 15.9697C14.6299 15.939 14.8421 15.8821 15 15.8018C15.345 15.6258 15.6269 15.3441 15.8027 14.999C15.883 14.8411 15.9401 14.6289 15.9707 14.2539C16.002 13.8705 16.002 13.3767 16.002 12.666V7.33301C16.002 6.62213 16.002 6.12858 15.9707 5.74512C15.94 5.36972 15.8832 5.15795 15.8027 5C15.6269 4.65483 15.3451 4.37417 15 4.19824C14.8421 4.11782 14.6302 4.06097 14.2549 4.03027C13.8715 3.99897 13.3776 3.99805 12.667 3.99805H7.33399Z" fill="currentColor" />
</svg>
`;
  }))();
}
function Fe(e) {
  let t = (0, K.c)(21),
    {
      children: n,
      model: r,
      pathDescriptions: i,
      targetPathByDisplayPath: a,
    } = e,
    [o, s] = (0, q.useState)(null),
    [c, l] = (0, q.useState)(null),
    u;
  t[0] !== c || t[1] !== a
    ? ((u = c == null ? null : (a.get(c.path) ?? c.path)),
      (t[0] = c),
      (t[1] = a),
      (t[2] = u))
    : (u = t[2]);
  let d = u,
    f;
  t[3] !== d || t[4] !== i || t[5] !== c
    ? ((f = c == null ? null : (i?.get(c.path) ?? d)),
      (t[3] = d),
      (t[4] = i),
      (t[5] = c),
      (t[6] = f))
    : (f = t[6]);
  let p = f,
    m,
    h;
  (t[7] !== o || t[8] !== r
    ? ((m = () => {
        let e = r
          .getFileTreeContainer()
          ?.shadowRoot?.querySelector(`[data-file-tree-id]`);
        if (o == null || e == null) return;
        let t,
          n = () => clearTimeout(t),
          i = () => {
            (n(), l(null));
          },
          a = (e) => {
            let r = G(e.composedPath()[0]);
            if (r == null) {
              i();
              return;
            }
            if (r.element !== G(e.relatedTarget)?.element) {
              if (e instanceof PointerEvent) {
                if (e.pointerType === `touch` || e.buttons !== 0) return;
                (n(),
                  (t = setTimeout(() => {
                    r.element.isConnected && l(r);
                  }, Y)));
              } else r.element.matches(`:focus-visible`) && (n(), l(r));
            }
          },
          s = (e) => {
            G(e.composedPath()[0])?.element !== G(e.relatedTarget)?.element &&
              n();
          },
          c = new AbortController(),
          u = { signal: c.signal };
        (e.addEventListener(`pointerover`, a, u),
          e.addEventListener(`pointerout`, s, u),
          e.addEventListener(`focusin`, a, u),
          e.addEventListener(`focusout`, s, u),
          e.addEventListener(`pointerdown`, i, u),
          e.addEventListener(`scroll`, i, { ...u, capture: !0 }),
          e.addEventListener(
            `keydown`,
            (e) => {
              e.key === `Escape` && i();
            },
            u,
          ));
        let d = r.onMutation(`*`, i);
        return () => {
          (n(), c.abort(), d());
        };
      }),
      (h = [o, r]),
      (t[7] = o),
      (t[8] = r),
      (t[9] = m),
      (t[10] = h))
    : ((m = t[9]), (h = t[10])),
    (0, q.useEffect)(m, h));
  let g, _;
  (t[11] !== p || t[12] !== c
    ? ((g = () => {
        if (c != null && p != null)
          return (
            c.element.setAttribute(`aria-description`, p),
            () => c.element.removeAttribute(`aria-description`)
          );
      }),
      (_ = [p, c]),
      (t[11] = p),
      (t[12] = c),
      (t[13] = g),
      (t[14] = _))
    : ((g = t[13]), (_ = t[14])),
    (0, q.useEffect)(g, _));
  let v;
  t[15] !== d || t[16] !== c
    ? ((v =
        c == null
          ? null
          : (0, J.jsx)(te, {
              align: `start`,
              closeOnTriggerClick: !0,
              disableHoverOpen: !0,
              open: !0,
              onOpenChange: (e) => {
                e || l(null);
              },
              scaleAvailableSizeWithZoom: !0,
              selectable: !0,
              side: `bottom`,
              tooltipContent: (0, J.jsx)(`div`, {
                className: `text-start wrap-anywhere`,
                children: d,
              }),
              triggerElement: c.element,
              children: null,
            })),
      (t[15] = d),
      (t[16] = c),
      (t[17] = v))
    : (v = t[17]);
  let y;
  return (
    t[18] !== n || t[19] !== v
      ? ((y = (0, J.jsxs)(`div`, {
          ref: s,
          className: `contents`,
          children: [n, v],
        })),
        (t[18] = n),
        (t[19] = v),
        (t[20] = y))
      : (y = t[20]),
    y
  );
}
function G(e) {
  if (
    !(e instanceof Element) ||
    e.closest(
      `[data-item-section='git'], [data-item-section='decoration'], [data-item-section='action'], input`,
    ) != null
  )
    return null;
  let t = e.closest(`[data-item-path]`),
    n = t?.getAttribute(`data-item-path`);
  return t != null && n ? { element: t, path: n } : null;
}
var K, q, J, Y;
function Ie() {
  return (Ie = e(() => {
    ((K = S()), (q = b()), h(), (J = oe()), (Y = 500));
  }))();
}
function Le(e) {
  let r = (0, Qe.c)(123),
    {
      cwd: a,
      contextMenuEnabled: o,
      decorationAlignment: s,
      decorationIcons: c,
      flattenEmptyDirectories: l,
      gitStatus: u,
      hostId: p,
      icons: m,
      initialExpandedPaths: h,
      initialScrollTop: _,
      itemHeight: v,
      onClick: y,
      onDoubleClick: ee,
      onExpandedPathsChange: te,
      onSelectionChange: ne,
      onStateChange: re,
      pathDescriptions: ie,
      paths: b,
      revealSelectedPath: ae,
      revealSelectedPathScrollOffset: oe,
      renderRowDecoration: se,
      resetKey: x,
      selectedPath: S,
      surface: C,
      unsafeCSS: de,
    } = e,
    w = o === void 0 || o,
    fe = s === void 0 ? `inline` : s,
    pe = l !== void 0 && l,
    T = _ === void 0 ? 0 : _,
    me = v === void 0 ? $e : v,
    E = ae !== void 0 && ae,
    D = oe === void 0 ? `nearest` : oe,
    he = C === void 0 ? `main` : C,
    O = ue(i),
    _e = ve(),
    ye = ge(_e),
    { platform: k } = d(),
    be = f(`add-context-file`),
    xe;
  r[0] !== a || r[1] !== p
    ? ((xe = { cwd: a, hostId: p }), (r[0] = a), (r[1] = p), (r[2] = xe))
    : (xe = r[2]);
  let we = Se(xe),
    Te;
  r[3] === b ? (Te = r[4]) : ((Te = b.map(ze)), (r[3] = b), (r[4] = Te));
  let A = Te,
    j;
  if (r[5] !== a || r[6] !== b || r[7] !== k) {
    j = new Map();
    for (let e of b)
      typeof e != `string` &&
        j.set(e.displayPath, g(a ?? ``, e.path, k === `windows`));
    ((r[5] = a), (r[6] = b), (r[7] = k), (r[8] = j));
  } else j = r[8];
  let M = j,
    N;
  r[9] !== c || r[10] !== m
    ? ((N = Ve(m, c)), (r[9] = c), (r[10] = m), (r[11] = N))
    : (N = r[11]);
  let P = N,
    De =
      he === `dropdown`
        ? `var(--color-surface-elevated-secondary)`
        : `var(--color-surface)`,
    F = (0, Z.useRef)(null),
    I;
  r[12] === h
    ? (I = r[13])
    : ((I = Array.from(h ?? [])), (r[12] = h), (r[13] = I));
  let Ae = (0, Z.useRef)(I),
    L = (0, Z.useRef)(null),
    R = (0, Z.useRef)(T),
    Me = (0, Z.useRef)(S ?? null),
    z;
  r[14] === re
    ? (z = r[15])
    : ((z = () => {
        re?.({
          expandedPaths: Ae.current,
          scrollTop: R.current,
          selectedPath: Me.current,
        });
      }),
      (r[14] = re),
      (r[15] = z));
  let B = le(z),
    V;
  r[16] !== te || r[17] !== B
    ? ((V = (e) => {
        ((Ae.current = e), te?.(e), B());
      }),
      (r[16] = te),
      (r[17] = B),
      (r[18] = V))
    : (V = r[18]);
  let H = le(V),
    U;
  r[19] !== ne || r[20] !== B
    ? ((U = (e) => {
        ((Me.current = e[0] ?? null), ne?.(e), B());
      }),
      (r[19] = ne),
      (r[20] = B),
      (r[21] = U))
    : (U = r[21]);
  let Pe = le(U),
    W;
  r[22] === S
    ? (W = r[23])
    : ((W = S == null ? void 0 : [S]), (r[22] = S), (r[23] = W));
  let G = `
      :host {
        --trees-bg-override: ${De};
        --trees-bg-muted-override: var(--color-background-primary-ghost-hover);
        --trees-border-color-override: var(--color-border);
        --trees-fg-override: var(--color-text);
        --trees-font-size-override: 13px;
        --trees-focus-ring-color-override: var(--color-ring);
        --trees-git-added-color-override: var(--color-codex-git-added);
        --trees-git-deleted-color-override: var(--color-codex-git-deleted);
        --trees-git-ignored-color-override: var(--color-codex-git-ignored);
        --trees-git-lane-width-override: 20px;
        --trees-git-modified-color-override: var(--color-codex-git-modified);
        --trees-git-renamed-color-override: var(--color-codex-git-modified);
        --trees-git-untracked-color-override: var(--color-codex-git-added);
        --trees-item-padding-x-override: 3px;
        --trees-item-margin-x-override: 0px;
        --trees-level-gap-override: 0px;
        --trees-padding-inline-override: 0px;
        --trees-scrollbar-gutter-override: 0px;
        --trees-scrollbar-gutter-measured: 0px;
        --trees-selected-bg-override: var(--color-background-primary-soft-active);
        --trees-selected-fg-override: var(--color-text-emphasis);
        --trees-item-row-gap-override: 5px;
      }

      /* Halve indentation while keeping guides aligned with full-size icon centers. */
      [data-item-section='spacing']:not(:empty) {
        margin-right: calc((1px - var(--trees-icon-width)) / 4);
      }

      [data-item-section='spacing-item'] + [data-item-section='spacing-item'] {
        margin-left: calc(var(--trees-item-row-gap) + (var(--trees-icon-width) - 1px) / 4);
      }

      [data-item-type='file'] > [data-item-section='spacing']:not(:empty) {
        margin-right: 0;
      }

      [data-file-tree-sticky-overlay-content='true'],
      [data-file-tree-sticky-row='true'] {
        background-color: ${De};
      }

      [data-file-tree-virtualized-scroll='true'] {
        scrollbar-gutter: auto;
      }

      [role="treeitem"] {
        cursor: var(--cursor-interaction) !important;
      }

      [role="treeitem"] * {
        cursor: var(--cursor-interaction) !important;
      }

      [data-item-type='file'][data-item-path$='/']:has([data-item-section='content']:empty) {
        display: none;
      }

      [data-item-git-status] > [data-item-section='content'] {
        color: inherit;
      }

      ${
        fe === `end`
          ? `[data-item-section='decoration'] {
              flex: 1 0 auto;
              justify-content: flex-end;
            }`
          : ``
      }

      /* Clip at the row edge instead of shortening every folder or filename. */
      [data-item-flattened-subitems],
      [data-truncate-group-container='middle'] {
        min-width: max-content;
      }

      [data-item-git-status='added'] > [data-item-section='git'] > span,
      [data-item-git-status='deleted'] > [data-item-section='git'] > span,
      [data-item-git-status='modified'] > [data-item-section='git'] > span {
        font-size: 0;
      }

      [data-item-git-status='added'] > [data-item-section='git'] > span::before,
      [data-item-git-status='deleted'] > [data-item-section='git'] > span::before,
      [data-item-git-status='modified'] > [data-item-section='git'] > span::before {
        width: 20px;
        height: 20px;
        background-color: currentColor;
        content: '';
        mask: var(--base-file-tree-git-status-icon) center / contain no-repeat;
      }

      [data-item-git-status='added'] > [data-item-section='git'] > span::before {
        --base-file-tree-git-status-icon: url("${tt}");
      }

      [data-item-git-status='deleted'] > [data-item-section='git'] > span::before {
        --base-file-tree-git-status-icon: url("${nt}");
      }

      [data-item-git-status='modified'] > [data-item-section='git'] > span::before {
        --base-file-tree-git-status-icon: url("${rt}");
      }

      /* Filter out @pierre/truncate's subpixel one-line overflow false positives. */
      @container measure (height <= calc(1lh + 1px)) {
        [data-truncate-marker] {
          opacity: 0;
        }
      }

      ${de ?? ``}
    `,
    K;
  r[24] !== P ||
  r[25] !== pe ||
  r[26] !== u ||
  r[27] !== Pe ||
  r[28] !== h ||
  r[29] !== me ||
  r[30] !== se ||
  r[31] !== W ||
  r[32] !== G ||
  r[33] !== A
    ? ((K = {
        fileTreeSearchMode: `hide-non-matches`,
        flattenEmptyDirectories: pe,
        gitStatus: u,
        icons: P,
        initialExpandedPaths: h,
        initialSelectedPaths: W,
        itemHeight: me,
        onSelectionChange: Pe,
        paths: A,
        renderRowDecoration: se,
        search: !1,
        stickyFolders: !0,
        unsafeCSS: G,
      }),
      (r[24] = P),
      (r[25] = pe),
      (r[26] = u),
      (r[27] = Pe),
      (r[28] = h),
      (r[29] = me),
      (r[30] = se),
      (r[31] = W),
      (r[32] = G),
      (r[33] = A),
      (r[34] = K))
    : (K = r[34]);
  let { model: q } = Oe(K),
    J;
  r[35] === h ? (J = r[36]) : ((J = h ?? []), (r[35] = h), (r[36] = J));
  let Y;
  r[37] !== q || r[38] !== x || r[39] !== J || r[40] !== A
    ? ((Y = { initialExpandedPaths: J, model: q, resetKey: x, treePaths: A }),
      (r[37] = q),
      (r[38] = x),
      (r[39] = J),
      (r[40] = A),
      (r[41] = Y))
    : (Y = r[41]);
  let Ie = (0, Z.useRef)(Y),
    Le,
    X;
  (r[42] !== h || r[43] !== q || r[44] !== x || r[45] !== A
    ? ((Le = () => {
        let e = Array.from(h ?? []),
          t = Ie.current;
        if (
          t.model === q &&
          t.resetKey === x &&
          Be(t.treePaths, A) &&
          Be(t.initialExpandedPaths, e)
        )
          return;
        let n = t.model !== q || t.resetKey !== x;
        ((Ie.current = {
          initialExpandedPaths: e,
          model: q,
          resetKey: x,
          treePaths: Array.from(A),
        }),
          (Ae.current = e),
          q.resetPaths(A, { initialExpandedPaths: h }));
        let r = L.current?.path;
        (n || (r != null && q.getItem(r) == null)) && (L.current = null);
      }),
      (X = [h, q, x, A]),
      (r[42] = h),
      (r[43] = q),
      (r[44] = x),
      (r[45] = A),
      (r[46] = Le),
      (r[47] = X))
    : ((Le = r[46]), (X = r[47])),
    (0, Z.useEffect)(Le, X));
  let He, Ze;
  (r[48] !== T || r[49] !== q || r[50] !== E || r[51] !== S
    ? ((He = () => {
        let e = null,
          t = 0,
          n = () => {
            ((e = null),
              !Xe(q, T) &&
                (t >= et || ((t += 1), (e = window.requestAnimationFrame(n)))));
          };
        return (
          T > 0 && !(E && S != null) ? ((R.current = T), n()) : (R.current = 0),
          () => {
            e != null && window.cancelAnimationFrame(e);
          }
        );
      }),
      (Ze = [T, q, E, S]),
      (r[48] = T),
      (r[49] = q),
      (r[50] = E),
      (r[51] = S),
      (r[52] = He),
      (r[53] = Ze))
    : ((He = r[52]), (Ze = r[53])),
    (0, Z.useEffect)(He, Ze));
  let $;
  r[54] !== q || r[55] !== E || r[56] !== D || r[57] !== S
    ? (($ = () => {
        if (((Me.current = S ?? null), Ke(q, S), !E || S == null)) {
          L.current = null;
          return;
        }
        (L.current?.path !== S || L.current.scrollOffset !== D) &&
          qe(q, S, D) &&
          (L.current = { path: S, scrollOffset: D });
      }),
      (r[54] = q),
      (r[55] = E),
      (r[56] = D),
      (r[57] = S),
      (r[58] = $))
    : ($ = r[58]);
  let it;
  (r[59] !== q ||
  r[60] !== x ||
  r[61] !== E ||
  r[62] !== D ||
  r[63] !== S ||
  r[64] !== A
    ? ((it = [q, E, D, x, S, A]),
      (r[59] = q),
      (r[60] = x),
      (r[61] = E),
      (r[62] = D),
      (r[63] = S),
      (r[64] = A),
      (r[65] = it))
    : (it = r[65]),
    (0, Z.useEffect)($, it));
  let at, ot;
  (r[66] !== u || r[67] !== q
    ? ((at = () => {
        q.setGitStatus(u);
      }),
      (ot = [u, q]),
      (r[66] = u),
      (r[67] = q),
      (r[68] = at),
      (r[69] = ot))
    : ((at = r[68]), (ot = r[69])),
    (0, Z.useEffect)(at, ot));
  let st, ct;
  (r[70] !== P || r[71] !== q
    ? ((st = () => {
        q.setIcons(P);
      }),
      (ct = [P, q]),
      (r[70] = P),
      (r[71] = q),
      (r[72] = st),
      (r[73] = ct))
    : ((st = r[72]), (ct = r[73])),
    (0, Z.useEffect)(st, ct));
  let lt, ut;
  (r[74] !== H || r[75] !== q || r[76] !== A
    ? ((lt = () =>
        q.subscribe(() => {
          ((R.current = Ye(q)), H(Ge(q, A)));
        })),
      (ut = [H, q, A]),
      (r[74] = H),
      (r[75] = q),
      (r[76] = A),
      (r[77] = lt),
      (r[78] = ut))
    : ((lt = r[77]), (ut = r[78])),
    (0, Z.useEffect)(lt, ut));
  let dt, ft;
  (r[79] !== q || r[80] !== B
    ? ((dt = () => {
        let e = null,
          t = 0,
          n = null,
          r = () => {
            e = null;
            let i = Je(q);
            if (i != null) {
              let e = () => {
                ((R.current = i.scrollTop), B());
              };
              (i.addEventListener(`scroll`, e, { passive: !0 }),
                (n = () => {
                  i.removeEventListener(`scroll`, e);
                }));
              return;
            }
            t >= et || ((t += 1), (e = window.requestAnimationFrame(r)));
          };
        return (
          r(),
          () => {
            (e != null && window.cancelAnimationFrame(e), n?.());
          }
        );
      }),
      (ft = [q, B]),
      (r[79] = q),
      (r[80] = B),
      (r[81] = dt),
      (r[82] = ft))
    : ((dt = r[81]), (ft = r[82])),
    (0, Z.useEffect)(dt, ft));
  let pt;
  r[83] !== w || r[84] !== a || r[85] !== p
    ? ((pt = w ? (0, Q.jsx)(Ce, { cwd: a, hostId: p }) : null),
      (r[83] = w),
      (r[84] = a),
      (r[85] = p),
      (r[86] = pt))
    : (pt = r[86]);
  let mt;
  r[87] !== be ||
  r[88] !== w ||
  r[89] !== a ||
  r[90] !== we ||
  r[91] !== p ||
  r[92] !== k ||
  r[93] !== O ||
  r[94] !== M
    ? ((mt = () => {
        if (!w) return [];
        let e = je({
          cwd: a,
          isWindowsHost: k === `windows`,
          itemPath: F.current,
          targetPathByDisplayPath: M,
        });
        return ke({
          ...Ue({
            scope: O,
            cwd: a,
            fallbackOpenTargets: we,
            hostId: p,
            targetPath: e,
          }),
          onAddToChat:
            p == null
              ? void 0
              : (e) => {
                  be.mutateAsync({ hostId: p, path: e });
                },
          onCopyPath: n,
          onOpenInTarget: (e, t, n) => {
            we.open(e, { appPath: t, persistPreferred: !1, path: n });
          },
          onSaveAs:
            t.workspaceFiles.saveCopy == null
              ? void 0
              : (e) => {
                  t.workspaceFiles
                    .saveCopy?.({ hostId: p ?? `local`, path: e })
                    .catch(Re);
                },
          targetPath: e,
        });
      }),
      (r[87] = be),
      (r[88] = w),
      (r[89] = a),
      (r[90] = we),
      (r[91] = p),
      (r[92] = k),
      (r[93] = O),
      (r[94] = M),
      (r[95] = mt))
    : (mt = r[95]);
  let ht;
  r[96] !== w ||
  r[97] !== a ||
  r[98] !== p ||
  r[99] !== k ||
  r[100] !== O ||
  r[101] !== M
    ? ((ht = () => {
        if (w)
          return We({
            scope: O,
            cwd: a,
            hostId: p,
            targetPath: je({
              cwd: a,
              isWindowsHost: k === `windows`,
              itemPath: F.current,
              targetPathByDisplayPath: M,
            }),
          });
      }),
      (r[96] = w),
      (r[97] = a),
      (r[98] = p),
      (r[99] = k),
      (r[100] = O),
      (r[101] = M),
      (r[102] = ht))
    : (ht = r[102]);
  let gt;
  r[103] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((gt = (e) => {
        F.current = Ne(e.nativeEvent);
      }),
      (r[103] = gt))
    : (gt = r[103]);
  let _t;
  r[104] === ye
    ? (_t = r[105])
    : ((_t = {
        backgroundColor: `var(--color-surface)`,
        color: `var(--color-text)`,
        colorScheme: ye,
        width: `100%`,
      }),
      (r[104] = ye),
      (r[105] = _t));
  let vt;
  r[106] !== q || r[107] !== y || r[108] !== ee || r[109] !== _t
    ? ((vt = (0, Q.jsx)(Ee, {
        "data-tab-preview-pin-exempt": !0,
        onClick: y,
        onContextMenu: gt,
        onDoubleClick: ee,
        model: q,
        style: _t,
      })),
      (r[106] = q),
      (r[107] = y),
      (r[108] = ee),
      (r[109] = _t),
      (r[110] = vt))
    : (vt = r[110]);
  let yt;
  r[111] !== mt || r[112] !== ht || r[113] !== vt
    ? ((yt = (0, Q.jsx)(ce, {
        awaitBeforeOpen: !1,
        getItems: mt,
        onBeforeOpen: ht,
        children: vt,
      })),
      (r[111] = mt),
      (r[112] = ht),
      (r[113] = vt),
      (r[114] = yt))
    : (yt = r[114]);
  let bt;
  r[115] !== q || r[116] !== ie || r[117] !== yt || r[118] !== M
    ? ((bt = (0, Q.jsx)(Fe, {
        model: q,
        pathDescriptions: ie,
        targetPathByDisplayPath: M,
        children: yt,
      })),
      (r[115] = q),
      (r[116] = ie),
      (r[117] = yt),
      (r[118] = M),
      (r[119] = bt))
    : (bt = r[119]);
  let xt;
  return (
    r[120] !== pt || r[121] !== bt
      ? ((xt = (0, Q.jsxs)(Q.Fragment, { children: [pt, bt] })),
        (r[120] = pt),
        (r[121] = bt),
        (r[122] = xt))
      : (xt = r[122]),
    xt
  );
}
function Re(e) {
  x.warning(`Workspace file save failed`, {
    safe: {},
    sensitive: { error: e },
  });
}
function ze(e) {
  return typeof e == `string` ? e : e.displayPath;
}
function Be(e, t) {
  return e.length === t.length && e.every((e, n) => e === t[n]);
}
function X(e) {
  return `data:image/svg+xml,${encodeURIComponent(e)}`;
}
function Ve(e, t) {
  let n = typeof e == `string` ? { set: e } : e,
    i = [{ name: C.name, ...C.canvas, body: r(C).body }, ...(t ?? [])]
      .map(
        (e) =>
          `<symbol id="${e.name}" viewBox="${e.viewBox ?? `0 0 ${e.width ?? 0} ${e.height ?? 0}`}">${e.body}</symbol>`,
      )
      .join(``),
    a = He(n?.spriteSheet, i);
  return {
    ...n,
    set: n?.set ?? `complete`,
    spriteSheet: a,
    remap: {
      ...n?.remap,
      "file-tree-icon-chevron": {
        name: C.name,
        width: C.canvas.width,
        height: C.canvas.height,
      },
    },
  };
}
function He(e, t) {
  return e == null
    ? `<svg data-icon-sprite aria-hidden="true" width="0" height="0" xmlns="http://www.w3.org/2000/svg">${t}</svg>`
    : e.replace(`</svg>`, `${t}</svg>`);
}
function Ue({
  scope: e,
  cwd: t,
  fallbackOpenTargets: n,
  hostId: r,
  targetPath: i,
}) {
  if (i == null)
    return {
      isLoadingOpenTargets: !1,
      primaryTarget: null,
      visibleTargets: [],
    };
  let a = e.query.snapshot(w, { cwd: t, hostId: r, path: i }),
    o = a.getData(),
    s = o?.targets ?? n.targets,
    c = o?.availableTargets ?? n.availableTargets,
    l = o?.preferredTarget ?? n.preferredTarget,
    u = o?.mode ?? n.mode;
  return {
    isLoadingOpenTargets:
      o == null &&
      !n.hasLoadedTargets &&
      e.queryClient.getQueryState(a.queryKey)?.status !== `error`,
    primaryTarget: de({
      preferredTarget: l,
      targets: s,
      availableTargets: c,
      mode: u,
    }),
    visibleTargets: pe({
      targets: s,
      availableTargets: c,
      includeHiddenTargets: !0,
      mode: u,
    }),
  };
}
function We({ scope: e, cwd: t, hostId: n, targetPath: r }) {
  if (r != null)
    return e.queryClient.prefetchQuery({
      ...e.query.getOptions(w, { cwd: t, hostId: n, path: r }),
      gcTime: ee.INFINITE,
    });
}
function Ge(e, t) {
  let n = [];
  for (let r of t) {
    if (!r.endsWith(`/`)) continue;
    let t = r.slice(0, -1),
      i = e.getItem(t);
    i != null && Ze(i) && i.isExpanded() && n.push(t);
  }
  return n;
}
function Ke(e, t) {
  let n = e.getSelectedPaths();
  if (t == null) {
    for (let t of n) e.getItem(t)?.deselect();
    return;
  }
  if (n.length !== 1 || n[0] !== t) {
    for (let t of n) e.getItem(t)?.deselect();
    e.getItem(t)?.select();
  }
}
function qe(e, t, n) {
  return e.getItem(t) != null && (e.scrollToPath(t, { offset: n }), !0);
}
function Je(e) {
  return (
    e
      .getFileTreeContainer()
      ?.shadowRoot?.querySelector(
        `[data-file-tree-virtualized-scroll='true']`,
      ) ?? null
  );
}
function Ye(e) {
  return Je(e)?.scrollTop ?? 0;
}
function Xe(e, t) {
  let n = Je(e);
  return n != null && ((n.scrollTop = Math.max(0, t)), !0);
}
function Ze(e) {
  return e.isDirectory();
}
var Qe, Z, Q, $e, et, tt, nt, rt;
function $() {
  return ($ = e(() => {
    ((Qe = S()),
      v(),
      De(),
      I(),
      se(),
      (Z = b()),
      ne(),
      _(),
      Me(),
      fe(),
      a(),
      V(),
      U(),
      W(),
      E(),
      xe(),
      ae(),
      m(),
      u(),
      me(),
      y(),
      ie(),
      o(),
      l(),
      re(),
      s(),
      Ie(),
      (Q = oe()),
      ($e = 28),
      (et = 60),
      (tt = X(B)),
      (nt = X(H)),
      (rt = X(Pe)));
  }))();
}
export { z as i, $ as n, Ne as r, Le as t };
//# sourceMappingURL=base-file-tree-596f105cb90d.js.map
