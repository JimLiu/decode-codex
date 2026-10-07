import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as n,
  AQt as r,
  BT as i,
  D2 as a,
  DZ as o,
  EZ as s,
  Fq as c,
  Fw as l,
  GC as u,
  GJt as d,
  H0 as f,
  HE as p,
  Hcn as m,
  Hmt as h,
  IT as g,
  Iw as _,
  J2 as v,
  KJt as ee,
  LE as te,
  Lw as y,
  ME as ne,
  MKt as b,
  NT as x,
  Nin as S,
  Nq as re,
  Oin as ie,
  PE as C,
  QT as ae,
  Qcn as oe,
  R0 as w,
  RE as T,
  RLt as se,
  Rin as ce,
  Rw as le,
  S2 as ue,
  Sg as E,
  Stn as de,
  UC as fe,
  UPt as pe,
  Ucn as me,
  Uq as he,
  VE as ge,
  Vmt as _e,
  XT as ve,
  Y2 as ye,
  YPt as be,
  ZRt as xe,
  _7t as Se,
  _ct as Ce,
  bR as we,
  bV as D,
  cE as Te,
  cR as Ee,
  cfn as O,
  eA as De,
  eln as k,
  f7t as A,
  gct as Oe,
  iIt as ke,
  jT as Ae,
  lE as je,
  lS as Me,
  lWt as j,
  m7t as Ne,
  nzt as Pe,
  qq as Fe,
  sIt as Ie,
  sfn as M,
  uS as N,
  vtt as P,
  x6 as F,
  xV as I,
  xg as Le,
  xtn as L,
  y7t as Re,
  zLt as ze,
  zT as R,
} from "./app-shared-122c56612a72.js";
import {
  Ir as Be,
  MO as z,
  NO as B,
  bGt as Ve,
  d$t as V,
  f$t as H,
  vGt as U,
  xl as W,
  yl as He,
  zr as G,
} from "./app-initial-69cd8dbddec5.js";
import { n as K, r as q } from "./plan-implementation-request-0cd55f1ae7b1.js";
import { n as J, t as Y } from "./commit-552664297e69.js";
import { n as Ue, t as We } from "./pull-request-5893d6f403d5.js";
import {
  n as Ge,
  r as Ke,
} from "./thread-scroll-controller-context-value-de2c61d97741.js";
import {
  a as qe,
  i as Je,
  o as Ye,
  r as Xe,
  t as Ze,
} from "./floating-navigation-rail-layout-a41c74f68690.js";
function Qe(e) {
  let t = (0, nt.c)(16),
    { children: r, railRef: i, prefersReducedMotion: a } = e,
    o = Ne(d),
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = { name: `toys.audio-visualizer` }), (t[0] = s))
    : (s = t[0]);
  let { isCapable: c } = Se(ge, s),
    l = (0, rt.useSyncExternalStore)(tt, et, $e),
    u = ce(),
    f = n?.systemAudioSpectrum,
    p;
  t[1] !== u || t[2] !== o
    ? ((p = (e) => {
        o.get(be).warning(
          e
            ? u.formatMessage({
                id: `thread.navigationRail.audioPermissionDenied`,
                defaultMessage: `Allow system audio recording in System Settings to use the visualizer`,
                description: `Shown when macOS denies system audio capture permission for the conversation rail visualizer, directing the user to allow access in System Settings`,
              })
            : u.formatMessage({
                id: `thread.navigationRail.audioUnavailable`,
                defaultMessage: `Couldn’t start the visualizer`,
                description: `Shown when the conversation rail visualizer cannot capture system playback audio for a reason other than permission denial`,
              }),
        );
      }),
      (t[1] = u),
      (t[2] = o),
      (t[3] = p))
    : (p = t[3]);
  let m = (0, rt.useEffectEvent)(p),
    h;
  t[4] === i
    ? (h = t[5])
    : ((h = (e) => {
        let t = i.current?.querySelectorAll(
          `[data-thread-user-message-navigation-item-id]`,
        );
        t?.forEach((n, r) => {
          if (e == null) {
            n.style.removeProperty(`--navigation-rail-audio-level`);
            return;
          }
          let i = Math.floor((r * e.length) / t.length),
            a = Math.ceil(((r + 1) * e.length) / t.length);
          n.style.setProperty(
            `--navigation-rail-audio-level`,
            String(Math.max(...e.slice(i, a))),
          );
        });
      }),
      (t[4] = i),
      (t[5] = h));
  let g = (0, rt.useEffectEvent)(h),
    _;
  t[6] !== c || t[7] !== m || t[8] !== g || t[9] !== a || t[10] !== l
    ? ((_ = () => {
        if (!c || !l || a || f == null) return;
        let e = !1,
          t,
          n = f.subscribe((n) => {
            if (!(e || n.type === `ready`)) {
              if (n.type === `error`) {
                (clearTimeout(t), g(null), m(n.reason === `permission-denied`));
                return;
              }
              (g(n.levels),
                clearTimeout(t),
                (t = setTimeout(() => g(null), 250)));
            }
          });
        return (
          n.catch(() => {
            e || m(!1);
          }),
          () => {
            ((e = !0), clearTimeout(t), n[Symbol.dispose](), g(null));
          }
        );
      }),
      (t[6] = c),
      (t[7] = m),
      (t[8] = g),
      (t[9] = a),
      (t[10] = l),
      (t[11] = _))
    : (_ = t[11]);
  let v;
  return (
    t[12] !== c || t[13] !== a || t[14] !== l
      ? ((v = [c, l, a, f]), (t[12] = c), (t[13] = a), (t[14] = l), (t[15] = v))
      : (v = t[15]),
    (0, rt.useEffect)(_, v),
    r
  );
}
function $e() {
  return !1;
}
function et() {
  return !document.hidden;
}
function tt(e) {
  return (
    document.addEventListener(`visibilitychange`, e),
    () => document.removeEventListener(`visibilitychange`, e)
  );
}
var nt, rt;
function it() {
  return (it = e(() => {
    ((nt = M()), A(), (rt = O()), ie(), p(), pe(), De(), ee());
  }))();
}
function at(e, t = []) {
  let n = new Map(t.flatMap((e) => e.itemIds.map((t) => [t, e.key]))),
    r = Array(e.length),
    i;
  for (let t = e.length - 1; t >= 0; --t) ((i = n.get(e[t]) ?? i), (r[t] = i));
  let a = Math.max(-1, ...t.map((e) => e.key)) + 1,
    o = new Set(),
    s = [];
  for (let [t, i] of e.entries()) {
    let e = n.get(i),
      c = s.at(-1);
    if (
      c == null ||
      (e != null && e !== c.key) ||
      (e == null && c.itemIds.length >= ot && r[t] !== c.key)
    ) {
      let n = e != null && !o.has(e) ? e : a++;
      ((c = { key: n, startIndex: t, itemIds: [] }), s.push(c), o.add(n));
    }
    c.itemIds.push(i);
  }
  return s;
}
var ot;
function st() {
  return (st = e(() => {
    ot = 64;
  }))();
}
var ct, lt;
function ut() {
  return (ut = e(() => {
    (O(),
      (ct = k()),
      (lt = (e) =>
        (0, ct.jsxs)(`svg`, {
          width: 16,
          height: 16,
          viewBox: `0 0 16 16`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, ct.jsx)(`path`, {
              d: `M9.12725 9.17656C9.39819 9.06319 9.7106 9.19089 9.82412 9.46172C9.93751 9.73275 9.80921 10.0444 9.53818 10.1578C8.54869 10.5718 7.63742 10.5982 6.65771 10.2359L6.46084 10.1578L6.36631 10.1062C6.16212 9.96683 6.07651 9.69872 6.17568 9.46172C6.27497 9.22478 6.52602 9.09763 6.76865 9.14531L6.87178 9.17656L7.01865 9.23438C7.74842 9.50658 8.38411 9.4874 9.12725 9.17656Z`,
              fill: `currentColor`,
            }),
            (0, ct.jsx)(`path`, {
              d: `M5.66631 5.66719C6.21851 5.66719 6.66618 6.11502 6.66631 6.66719C6.66631 7.21947 6.21859 7.66719 5.66631 7.66719C5.11416 7.66703 4.66631 7.21937 4.66631 6.66719C4.66644 6.11511 5.11424 5.66735 5.66631 5.66719Z`,
              fill: `currentColor`,
            }),
            (0, ct.jsx)(`path`, {
              d: `M10.3335 5.66719C10.8856 5.66735 11.3334 6.11511 11.3335 6.66719C11.3335 7.21937 10.8856 7.66703 10.3335 7.66719C9.78121 7.66719 9.3335 7.21947 9.3335 6.66719C9.33363 6.11502 9.78129 5.66719 10.3335 5.66719Z`,
              fill: `currentColor`,
            }),
            (0, ct.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M7.9999 1.46875C8.29372 1.46875 8.53193 1.70697 8.53193 2.00078V2.46875H10.4671C11.0181 2.46875 11.464 2.46824 11.8241 2.49766C12.1902 2.52761 12.5151 2.59109 12.8163 2.74453L12.9905 2.84219C13.3872 3.08547 13.7101 3.43468 13.9226 3.85156L13.9765 3.96563C14.0918 4.23459 14.1432 4.52333 14.1694 4.84375C14.1912 5.11055 14.1952 5.42422 14.1968 5.79297C14.5926 5.98867 14.8654 6.3958 14.8655 6.86719V7.86719C14.8655 8.3407 14.5899 8.74887 14.1913 8.94375C14.1852 9.3005 14.1746 9.61715 14.1515 9.9C14.1094 10.4152 14.0283 10.8547 13.8569 11.2539L13.7772 11.4227C13.4299 12.1041 12.8885 12.6662 12.2233 13.0391L12.0882 13.1117C11.6443 13.3378 11.1548 13.4378 10.5663 13.4859C9.98384 13.5335 9.258 13.5328 8.3335 13.5328H7.66709C6.74267 13.5328 6.01674 13.5335 5.43428 13.4859C4.91911 13.4438 4.47957 13.362 4.08037 13.1906L3.91162 13.1117C3.18452 12.7412 2.59312 12.1497 2.22256 11.4227C1.99632 10.9786 1.89644 10.4887 1.84834 9.9C1.82523 9.61715 1.81366 9.30051 1.80771 8.94375C1.40945 8.74874 1.13428 8.34045 1.13428 7.86719V6.86719C1.13438 6.3958 1.40723 5.98867 1.80303 5.79297C1.80434 5.42421 1.80857 5.11056 1.83037 4.84375C1.8603 4.47753 1.9238 4.15285 2.07725 3.85156C2.32 3.37519 2.70789 2.98726 3.18428 2.74453C3.4855 2.59117 3.81033 2.52758 4.17646 2.49766C4.53661 2.46825 4.98237 2.46875 5.5335 2.46875H7.46787V2.00078C7.46787 1.70697 7.70609 1.46875 7.9999 1.46875ZM5.5335 3.53281C4.96484 3.53281 4.56996 3.53355 4.26318 3.55859C3.9628 3.58314 3.79347 3.62862 3.66709 3.69297C3.39093 3.83369 3.16642 4.05823 3.02568 4.33438C2.96128 4.46078 2.91587 4.62992 2.89131 4.93047C2.86624 5.23728 2.86553 5.63195 2.86553 6.20078V7.66719C2.86553 8.60929 2.86606 9.28415 2.90928 9.81328C2.952 10.3362 3.03394 10.6701 3.171 10.9391C3.43957 11.4661 3.86815 11.8947 4.39521 12.1633L4.49912 12.2125C4.75035 12.3205 5.06357 12.3876 5.521 12.425C6.05008 12.4682 6.72516 12.4688 7.66709 12.4688H8.3335C9.27554 12.4688 9.95049 12.4682 10.4796 12.425C11.0023 12.3823 11.3364 12.3003 11.6054 12.1633L11.7983 12.0555C12.237 11.7863 12.5946 11.4002 12.8296 10.9391L12.878 10.8352C12.9861 10.5839 13.0539 10.2709 13.0913 9.81328C13.1345 9.28416 13.1351 8.60927 13.1351 7.66719V6.20078C13.1351 5.63197 13.1343 5.23728 13.1093 4.93047C13.0908 4.70493 13.0606 4.55329 13.0194 4.43828L12.9749 4.33438C12.8518 4.09269 12.6642 3.89027 12.4343 3.74922L12.3335 3.69297C12.2072 3.6286 12.0376 3.58317 11.7374 3.55859C11.4307 3.53353 11.0356 3.53281 10.4671 3.53281H5.5335Z`,
              fill: `currentColor`,
            }),
          ],
        })));
  }))();
}
var dt, ft;
function pt() {
  return (pt = e(() => {
    ((dt = `_preview_87m4b_1`), (ft = { preview: dt }));
  }))();
}
function mt(e) {
  let t = (0, X.c)(11),
    { components: n, item: r, onBookmarkChange: i } = e,
    a = ce(),
    o;
  if (t[0] !== n || t[1] !== a || t[2] !== r || t[3] !== i) {
    let e = ze(r.getLabel()),
      s = r.getPreview(),
      c = h(ze(s.response)).trim(),
      l;
    if (r.previewState === `unavailable`) {
      let e;
      (t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(S, {
            id: `thread.userMessageNavigation.previewUnavailable`,
            defaultMessage: `Preview unavailable`,
            description: `Label shown when a historical user message preview could not be loaded in the floating thread navigation tooltip`,
          })),
          (t[5] = e))
        : (e = t[5]),
        (l = e));
    } else if (e.length === 0) {
      let e;
      (t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(S, {
            id: `thread.userMessageNavigation.noContent`,
            defaultMessage: `(No content)`,
            description: `Fallback label for an empty user message in the floating thread navigation tooltip`,
          })),
          (t[6] = e))
        : (e = t[6]),
        (l = e));
    } else if (q(e)) {
      let e;
      (t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(S, {
            id: `codex.userMessage.implementPlan`,
            defaultMessage: `Yes, implement this plan`,
            description: `Display text for the synthetic implement-plan follow-up prompt`,
          })),
          (t[7] = e))
        : (e = t[7]),
        (l = e));
    } else {
      let r;
      (t[8] !== n.ExternalLinkIcon || t[9] !== e
        ? ((r = (0, Z.jsx)(wt, {
            ExternalLinkIcon: n.ExternalLinkIcon,
            label: e,
          })),
          (t[8] = n.ExternalLinkIcon),
          (t[9] = e),
          (t[10] = r))
        : (r = t[10]),
        (l = r));
    }
    let u = r.isBookmarked === !0;
    ((o = (0, Z.jsx)(qe, {
      "data-thread-user-message-navigation-tooltip-preview": !0,
      className: `overflow-hidden`,
      children:
        r.previewState === `loading`
          ? (0, Z.jsxs)(`div`, {
              className: `motion-safe:animate-pulse`,
              role: `status`,
              children: [
                (0, Z.jsx)(`span`, {
                  className: `sr-only`,
                  children: (0, Z.jsx)(S, {
                    id: `thread.userMessageNavigation.loadingPreview`,
                    defaultMessage: `Loading preview`,
                    description: `Accessible status announced while a user message and response preview loads in the floating thread navigation tooltip`,
                  }),
                }),
                (0, Z.jsxs)(`div`, {
                  "aria-hidden": !0,
                  className: `flex h-5 min-w-0 items-center gap-1.5`,
                  children: [
                    r.isHeartbeat
                      ? (0, Z.jsx)(`div`, {
                          className: `size-3 shrink-0 rounded-full bg-text/10`,
                        })
                      : null,
                    (0, Z.jsx)(`div`, {
                      className: `h-3 w-3/5 rounded bg-text/10`,
                    }),
                  ],
                }),
                (0, Z.jsxs)(`div`, {
                  "aria-hidden": !0,
                  className: `mt-1 flex flex-col`,
                  children: [
                    (0, Z.jsx)(`div`, {
                      className: `flex h-5 items-center`,
                      children: (0, Z.jsx)(`div`, {
                        className: `h-3 w-full rounded bg-text/10`,
                      }),
                    }),
                    (0, Z.jsx)(`div`, {
                      className: `flex h-5 items-center`,
                      children: (0, Z.jsx)(`div`, {
                        className: `h-3 w-11/12 rounded bg-text/10`,
                      }),
                    }),
                    (0, Z.jsx)(`div`, {
                      className: `flex h-5 items-center`,
                      children: (0, Z.jsx)(`div`, {
                        className: `h-3 w-4/5 rounded bg-text/10`,
                      }),
                    }),
                  ],
                }),
              ],
            })
          : (0, Z.jsxs)(Z.Fragment, {
              children: [
                (0, Z.jsxs)(`div`, {
                  className: `flex min-w-0 items-center gap-1.5 font-medium`,
                  children: [
                    r.isHeartbeat
                      ? (0, Z.jsx)(F, {
                          className: `text-codex-description`,
                          "aria-hidden": !1,
                        })
                      : null,
                    (0, Z.jsx)(`span`, {
                      className: `min-w-0 flex-1 truncate`,
                      children: l,
                    }),
                    i == null
                      ? null
                      : (0, Z.jsx)(ne, {
                          "aria-label": u
                            ? a.formatMessage({
                                id: `thread.userMessageNavigation.removeBookmark`,
                                defaultMessage: `Remove bookmark`,
                                description: `Accessible label for removing a bookmark from the conversation turn shown in the prompt rail hover preview`,
                              })
                            : a.formatMessage({
                                id: `thread.userMessageNavigation.bookmarkTurn`,
                                defaultMessage: `Bookmark turn`,
                                description: `Accessible label for bookmarking the conversation turn shown in the prompt rail hover preview`,
                              }),
                          "aria-pressed": u,
                          className: `shrink-0`,
                          color: u ? `ghostActive` : `ghostTertiary`,
                          disabled: r.bookmarkId === null && !u,
                          radius: `small`,
                          size: `inline`,
                          onClick: (e) => {
                            (e.stopPropagation(), i(r, !u));
                          },
                          children: (0, Z.jsx)(te, { asset: u ? Le : Oe }),
                        }),
                  ],
                }),
                c.length > 0
                  ? (0, Z.jsx)(n.Markdown, {
                      className: m(
                        ft.preview,
                        `mt-1 line-clamp-3 [&:has(table)]:[-webkit-line-clamp:unset]`,
                      ),
                      components: Dt,
                      externalResourcePolicy: `restricted`,
                      pluginMentionPresentation: `text`,
                      textStyle: { kind: `small` },
                      children: c,
                    })
                  : null,
                s.outputs.length > 0
                  ? (0, Z.jsxs)(`div`, {
                      className: `mt-2 flex min-w-0 items-center gap-3 text-codex-description`,
                      children: [
                        s.outputs.slice(0, Et).map(ht),
                        s.outputs.length > Et
                          ? (0, Z.jsx)(`span`, {
                              className: `shrink-0 tabular-nums`,
                              children: (0, Z.jsx)(S, {
                                id: `thread.userMessageNavigation.moreOutputs`,
                                defaultMessage: `+{count}`,
                                description: `Count of additional turn outputs hidden from the prompt rail tooltip preview`,
                                values: { count: s.outputs.length - Et },
                              }),
                            })
                          : null,
                      ],
                    })
                  : null,
              ],
            }),
    })),
      (t[0] = n),
      (t[1] = a),
      (t[2] = r),
      (t[3] = i),
      (t[4] = o));
  } else o = t[4];
  return o;
}
function ht(e, t) {
  return (0, Z.jsx)(xt, { output: e }, `${e.type}:${e.label ?? t}`);
}
function gt(e) {
  let t = (0, X.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Z.jsx)(Z.Fragment, { children: n })), (t[0] = n), (t[1] = r)),
    r
  );
}
function _t(e) {
  let t = (0, X.c)(2),
    { alt: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Z.jsx)(Z.Fragment, { children: n })), (t[0] = n), (t[1] = r)),
    r
  );
}
function vt(e) {
  let t = (0, X.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Z.jsx)(`table`, {
          className: `w-full table-fixed border-collapse text-sm leading-5`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function yt(e) {
  let t = (0, X.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Z.jsx)(`th`, {
          className: `truncate text-start font-medium`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function bt(e) {
  let t = (0, X.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Z.jsx)(`td`, { className: `truncate`, children: n })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function xt(e) {
  let t = (0, X.c)(9),
    { output: n } = e,
    r;
  t[0] === n ? (r = t[1]) : ((r = St(n)), (t[0] = n), (t[1] = r));
  let i;
  t[2] === n ? (i = t[3]) : ((i = Ct(n)), (t[2] = n), (t[3] = i));
  let a;
  t[4] === i
    ? (a = t[5])
    : ((a = (0, Z.jsx)(`span`, {
        className: `max-w-36 truncate`,
        children: i,
      })),
      (t[4] = i),
      (t[5] = a));
  let o;
  return (
    t[6] !== r || t[7] !== a
      ? ((o = (0, Z.jsxs)(`span`, {
          className: `flex min-w-0 items-center gap-1.5`,
          children: [r, a],
        })),
        (t[6] = r),
        (t[7] = a),
        (t[8] = o))
      : (o = t[8]),
    o
  );
}
function St(e) {
  switch (e.type) {
    case `app`:
      return (0, Z.jsx)(Me, { className: `icon-sm shrink-0 text-chart-blue` });
    case `commit`:
      return (0, Z.jsx)(Y, { className: `icon-sm shrink-0` });
    case `file`:
      return (0, Tt.createElement)(fe(e.label ?? void 0), {
        className: `icon-sm shrink-0`,
      });
    case `google-drive`:
      return (0, Z.jsx)(v, { className: `icon-sm shrink-0` });
    case `image`:
      return (0, Z.jsx)(l, { className: `icon-sm shrink-0` });
    case `pull-request`:
      return (0, Z.jsx)(We, { className: `icon-sm shrink-0` });
    case `review`:
      return (0, Z.jsx)(lt, { className: `icon-sm shrink-0` });
    case `website`:
      return (0, Z.jsx)(y, { className: `icon-sm shrink-0` });
  }
}
function Ct(e) {
  if (e.label != null) return e.label;
  switch (e.type) {
    case `app`:
      return (0, Z.jsx)(S, {
        id: `thread.userMessageNavigation.appOutput`,
        defaultMessage: `App preview`,
        description: `Fallback label for an app output in the prompt rail tooltip`,
      });
    case `commit`:
      return (0, Z.jsx)(S, {
        id: `thread.userMessageNavigation.commitOutput`,
        defaultMessage: `Commit`,
        description: `Label for a commit output in the prompt rail tooltip`,
      });
    case `file`:
      return (0, Z.jsx)(S, {
        id: `thread.userMessageNavigation.fileOutput`,
        defaultMessage: `File`,
        description: `Fallback label for a file output in the prompt rail tooltip`,
      });
    case `google-drive`:
      return (0, Z.jsx)(S, {
        id: `thread.userMessageNavigation.googleDriveOutput`,
        defaultMessage: `Google Drive`,
        description: `Fallback label for a Google Drive output in the prompt rail tooltip`,
      });
    case `image`:
      return (0, Z.jsx)(S, {
        id: `thread.userMessageNavigation.imageOutput`,
        defaultMessage: `Image`,
        description: `Label for a generated image output in the prompt rail tooltip`,
      });
    case `pull-request`:
      return (0, Z.jsx)(S, {
        id: `thread.userMessageNavigation.pullRequestOutput`,
        defaultMessage: `Pull request`,
        description: `Fallback label for a pull request output in the prompt rail tooltip`,
      });
    case `review`:
      return (0, Z.jsx)(S, {
        id: `thread.userMessageNavigation.reviewOutput`,
        defaultMessage: `Review`,
        description: `Fallback label for a review output in the prompt rail tooltip`,
      });
    case `website`:
      return (0, Z.jsx)(S, {
        id: `thread.userMessageNavigation.websiteOutput`,
        defaultMessage: `Web preview`,
        description: `Label for a website output in the prompt rail tooltip`,
      });
  }
}
function wt(e) {
  let t = (0, X.c)(3),
    { ExternalLinkIcon: n, label: r } = e,
    i;
  if (t[0] !== n || t[1] !== r) {
    let e = [],
      a = 0,
      o = 0;
    for (; a < r.length; ) {
      let t = ke(r, a);
      if (t == null) break;
      a = t.end;
      let i = Fe(t.label).trim(),
        l = Ie(t.path),
        u,
        d = i,
        f;
      if (D(l) || I(l)) ((u = ue(i) ?? Me), (d = Ee(i)));
      else if (i.startsWith(`$`)) {
        let e = c(i);
        ((u = V(e.icon)), (d = e.displayLabel ?? s(e.name)));
      } else {
        let e = w(l);
        if (e == null) continue;
        ((u = (0, Z.jsx)(n, { href: e })), (f = e));
      }
      (e.push(r.slice(o, t.start)),
        e.push(
          (0, Z.jsx)(
            He,
            { className: `first:ps-0`, icon: u, title: f, children: d },
            t.start,
          ),
        ),
        (o = t.end));
    }
    (e.push(r.slice(o)),
      (i = (0, Z.jsx)(Z.Fragment, { children: e })),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i));
  } else i = t[2];
  return i;
}
var X, Tt, Z, Et, Dt;
function Ot() {
  return (Ot = e(() => {
    ((X = M()),
      f(),
      E(),
      Ce(),
      me(),
      o(),
      se(),
      (Tt = O()),
      ie(),
      K(),
      a(),
      H(),
      we(),
      he(),
      C(),
      Ye(),
      T(),
      P(),
      _e(),
      u(),
      N(),
      J(),
      le(),
      ye(),
      _(),
      Ue(),
      ut(),
      W(),
      re(),
      pt(),
      (Z = k()),
      (Et = 2),
      (Dt = { a: gt, code: gt, img: _t, table: vt, td: bt, th: yt }));
  }))();
}
function kt(e) {
  let t = (0, Ht.c)(10),
    {
      getScrollElement: n,
      items: r,
      prefersReducedMotion: i,
      tooltipComponents: a,
      tooltipPortalContainer: o,
      onBookmarkChange: s,
      onNavigationClick: c,
      onPreviewItem: l,
      onRevealItem: u,
    } = e,
    d = i !== void 0 && i;
  if (r.length < 4) return null;
  let f;
  return (
    t[0] !== n ||
    t[1] !== r ||
    t[2] !== s ||
    t[3] !== c ||
    t[4] !== l ||
    t[5] !== u ||
    t[6] !== d ||
    t[7] !== a ||
    t[8] !== o
      ? ((f = (0, $.jsx)(At, {
          getScrollElement: n,
          items: r,
          prefersReducedMotion: d,
          tooltipComponents: a,
          tooltipPortalContainer: o,
          onBookmarkChange: s,
          onNavigationClick: c,
          onPreviewItem: l,
          onRevealItem: u,
        })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = s),
        (t[3] = c),
        (t[4] = l),
        (t[5] = u),
        (t[6] = d),
        (t[7] = a),
        (t[8] = o),
        (t[9] = f))
      : (f = t[9]),
    f
  );
}
function At(e) {
  let t = (0, Ht.c)(104),
    {
      getScrollElement: n,
      items: r,
      prefersReducedMotion: i,
      tooltipComponents: a,
      tooltipPortalContainer: o,
      onBookmarkChange: s,
      onNavigationClick: c,
      onPreviewItem: l,
      onRevealItem: u,
    } = e,
    d = r.at(-1)?.id ?? null,
    [f, p] = (0, Q.useState)(!1),
    m;
  t[0] === d
    ? (m = t[1])
    : ((m = () => new Set(d == null ? [] : [d])), (t[0] = d), (t[1] = m));
  let [h, g] = (0, Q.useState)(m),
    [_, v] = (0, Q.useState)(!1),
    [ee, te] = (0, Q.useState)(null),
    [y, ne] = (0, Q.useState)(null),
    [b, x] = (0, Q.useState)(null),
    [S, re] = (0, Q.useState)(!1),
    ie = (0, Q.useRef)(null),
    C = (0, Q.useRef)(null),
    ae;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = new Set()), (t[2] = ae))
    : (ae = t[2]);
  let oe = (0, Q.useRef)(ae),
    w = (0, Q.useRef)(null),
    T = (0, Q.useRef)(!1),
    se = (0, Q.useId)(),
    le = ce(),
    ue;
  t[3] === r
    ? (ue = t[4])
    : ((ue = r.map(Nt).join(`\0`)), (t[3] = r), (t[4] = ue));
  let E = ue,
    fe;
  t[5] !== E || t[6] !== r
    ? ((fe = () => ({ itemIdsKey: E, groups: at(r.map(Mt)) })),
      (t[5] = E),
      (t[6] = r),
      (t[7] = fe))
    : (fe = t[7]);
  let [pe, me] = (0, Q.useState)(fe),
    he = pe.groups;
  pe.itemIdsKey !== E &&
    ((he = at(r.map(jt), he)), me({ itemIdsKey: E, groups: he }));
  let ge = y ?? ee,
    _e;
  t[8] === ge
    ? (_e = t[9])
    : ((_e = (e) => e.id === ge), (t[8] = ge), (t[9] = _e));
  let ye = r.findIndex(_e),
    be;
  t[10] !== h || t[11] !== r || t[12] !== d
    ? ((be = r.find((e) => h.has(e.id))?.id ?? d),
      (t[10] = h),
      (t[11] = r),
      (t[12] = d),
      (t[13] = be))
    : (be = t[13]);
  let xe = be,
    Se;
  t[14] === l
    ? (Se = t[15])
    : ((Se = (e) => {
        l == null ||
          C.current != null ||
          oe.current.has(e.id) ||
          (oe.current.add(e.id),
          l(e)
            .then((t) => {
              t === !1 && oe.current.delete(e.id);
            })
            .catch(() => {
              oe.current.delete(e.id);
            }));
      }),
      (t[14] = l),
      (t[15] = Se));
  let Ce = je(Se),
    we;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((we = () => {
        w.current != null &&
          (window.clearTimeout(w.current.timeoutId), (w.current = null));
      }),
      (t[16] = we))
    : (we = t[16]);
  let D = je(we),
    Te;
  t[17] !== D || t[18] !== Ce || t[19] !== l
    ? ((Te = (e) => {
        l != null &&
          C.current == null &&
          w.current?.itemId !== e.id &&
          (D(),
          !oe.current.has(e.id) &&
            (w.current = {
              itemId: e.id,
              timeoutId: window.setTimeout(() => {
                ((w.current = null), Ce(e));
              }, Kt),
            }));
      }),
      (t[17] = D),
      (t[18] = Ce),
      (t[19] = l),
      (t[20] = Te))
    : (Te = t[20]);
  let Ee = je(Te),
    O,
    De;
  (t[21] === D
    ? ((O = t[22]), (De = t[23]))
    : ((O = () => D), (De = [D]), (t[21] = D), (t[22] = O), (t[23] = De)),
    (0, Q.useEffect)(O, De));
  let k;
  t[24] !== n || t[25] !== u || t[26] !== i
    ? ((k = async (e, t) => {
        let r = n();
        if (r == null) return;
        let a = t,
          o = Ft(r, e.id);
        if (o == null && u != null) {
          if (t === `instant` && e.isLoaded === !1) return;
          (await u(e), (o = Ft(r, e.id)), (a = `instant`));
        }
        (o?.scrollIntoView({ behavior: a, block: `start` }), zt(o, i));
      }),
      (t[24] = n),
      (t[25] = u),
      (t[26] = i),
      (t[27] = k))
    : (k = t[27]);
  let A = je(k),
    Oe;
  t[28] !== A || t[29] !== c
    ? ((Oe = (e) => (c?.(), A(e, `smooth`))),
      (t[28] = A),
      (t[29] = c),
      (t[30] = Oe))
    : (Oe = t[30]);
  let ke = Oe,
    Me;
  t[31] === _
    ? (Me = t[32])
    : ((Me = (e) => {
        let t = C.current;
        t?.pointerId === e.pointerId &&
          ((C.current = null),
          ne(null),
          te(_ ? t.itemId : null),
          t.pointerCaptureTarget.hasPointerCapture?.(e.pointerId) &&
            t.pointerCaptureTarget.releasePointerCapture?.(e.pointerId),
          _ || (x(null), re(!1)),
          window.setTimeout(() => {
            T.current = !1;
          }, 0));
      }),
      (t[31] = _),
      (t[32] = Me));
  let j = je(Me),
    Ne,
    Pe;
  (t[33] !== n || t[34] !== E
    ? ((Ne = () => {
        let e = n();
        if (e == null || typeof IntersectionObserver > `u`) return;
        let t = new Set(),
          r = new Map(),
          i = new Set(),
          a = E.length === 0 ? [] : E.split(`\0`),
          o = new Set(a),
          s = () => {
            let e = a.findIndex((e) => t.has(e));
            if (e === -1) return;
            let n = (0, Ut.default)(a, (e) => t.has(e)),
              r = new Set(a.slice(e, n + 1));
            g((e) =>
              e.size === r.size && [...e].every((e) => r.has(e)) ? e : r,
            );
          },
          c = new IntersectionObserver(
            (e) => {
              for (let n of e) {
                if (!(n.target instanceof HTMLElement)) continue;
                let e = r.get(n.target);
                e != null && (n.isIntersecting ? t.add(e) : t.delete(e));
              }
              s();
            },
            { root: e, rootMargin: `-${Gt}px 0px 0px 0px` },
          ),
          l = () => {
            let n = new Set();
            for (let t of e.querySelectorAll(
              `[data-content-search-unit-key]`,
            )) {
              let e = t.dataset.contentSearchUnitKey;
              if (e == null || !o.has(e)) continue;
              let a = t.closest(qt),
                s = a == null || n.has(a) ? t : a;
              (n.add(s), r.set(s, e), i.has(s) || (c.observe(s), i.add(s)));
            }
            for (let e of i) {
              if (n.has(e)) continue;
              let a = r.get(e);
              (a != null && t.delete(a),
                r.delete(e),
                c.unobserve(e),
                i.delete(e));
            }
            s();
          },
          u = new MutationObserver((e) => {
            Bt(e) && l();
          });
        return (
          u.observe(e, { childList: !0, subtree: !0 }),
          l(),
          () => {
            (u.disconnect(), c.disconnect());
          }
        );
      }),
      (Pe = [n, E]),
      (t[33] = n),
      (t[34] = E),
      (t[35] = Ne),
      (t[36] = Pe))
    : ((Ne = t[35]), (Pe = t[36])),
    (0, Q.useEffect)(Ne, Pe));
  let Fe = Pt,
    Ie = Qe,
    M = de,
    N;
  t[37] === le
    ? (N = t[38])
    : ((N = le.formatMessage({
        id: `thread.userMessageNavigation.ariaLabel`,
        defaultMessage: `User messages`,
        description: `Aria label for the floating thread navigation rail that jumps between user messages`,
      })),
      (t[37] = le),
      (t[38] = N));
  let P;
  t[39] !== f || t[40] !== i
    ? ((P = f || i ? !1 : { opacity: 0 }),
      (t[39] = f),
      (t[40] = i),
      (t[41] = P))
    : (P = t[41]);
  let F, I;
  t[42] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = { opacity: 1 }), (I = () => p(!0)), (t[42] = F), (t[43] = I))
    : ((F = t[42]), (I = t[43]));
  let Le = f || i ? 0 : 150 / 1e3,
    L;
  t[44] === Le
    ? (L = t[45])
    : ((L = { duration: Le, ease: Ae }), (t[44] = Le), (t[45] = L));
  let Re = ve,
    ze = s != null,
    R;
  t[46] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (e) => {
        (e || C.current == null) && (re(e), e || x(null));
      }),
      (t[46] = R))
    : (R = t[46]);
  let Be = b?.button,
    z;
  t[47] !== r || t[48] !== b?.item
    ? ((z =
        r.find((e) => e.id === b?.item.id) ??
        r.find((e) => e.turnKey === b?.item.turnKey) ??
        b?.item ??
        r[0]),
      (t[47] = r),
      (t[48] = b?.item),
      (t[49] = z))
    : (z = t[49]);
  let B;
  t[50] !== s || t[51] !== z || t[52] !== a
    ? ((B = (0, $.jsx)(mt, { components: a, item: z, onBookmarkChange: s })),
      (t[50] = s),
      (t[51] = z),
      (t[52] = a),
      (t[53] = B))
    : (B = t[53]);
  let Ve = y != null || void 0,
    V;
  t[54] !== D || t[55] !== r
    ? ((V = (e) => {
        if (e.button !== 0) return;
        let t = Rt(
          r,
          e.currentTarget,
          e.target instanceof Element ? e.target : null,
        );
        t != null &&
          (D(),
          (T.current = !1),
          v(!0),
          (C.current = {
            itemId: t.item.id,
            pointerCaptureTarget: t.button,
            pointerId: e.pointerId,
          }),
          ne(t.item.id),
          x(t),
          re(!0),
          t.button.setPointerCapture?.(e.pointerId));
      }),
      (t[54] = D),
      (t[55] = r),
      (t[56] = V))
    : (V = t[56]);
  let H;
  t[57] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = () => {
        v(!0);
      }),
      (t[57] = H))
    : (H = t[57]);
  let U;
  t[58] !== D || t[59] !== s
    ? ((U = () => {
        (D(), v(!1), te(null), s == null && C.current == null && x(null));
      }),
      (t[58] = D),
      (t[59] = s),
      (t[60] = U))
    : (U = t[60]);
  let W;
  t[61] !== j || t[62] !== Ee || t[63] !== A || t[64] !== r
    ? ((W = (e) => {
        let t = C.current;
        if (t == null) {
          let t = Rt(
            r,
            e.currentTarget,
            e.target instanceof Element ? e.target : null,
          );
          (te(t?.item.id ?? null),
            t != null &&
              (Ee(t.item), x((e) => (e?.item.id === t.item.id ? e : t))));
          return;
        }
        if (t.pointerId !== e.pointerId) return;
        if (e.buttons % 2 == 0) {
          j(e);
          return;
        }
        let n = e.currentTarget.getBoundingClientRect(),
          i = Rt(
            r,
            e.currentTarget,
            document.elementFromPoint(
              n.left + n.width / 2,
              Math.max(n.top, Math.min(e.clientY, n.bottom - 1)),
            ),
          );
        i != null &&
          i.item.id !== t.itemId &&
          ((C.current = { ...t, itemId: i.item.id }),
          ne(i.item.id),
          x(i),
          (T.current = !0),
          A(i.item, `instant`));
      }),
      (t[61] = j),
      (t[62] = Ee),
      (t[63] = A),
      (t[64] = r),
      (t[65] = W))
    : (W = t[65]);
  let He = he.map((e) =>
      (0, $.jsx)(
        `div`,
        {
          className: `flex w-9 shrink-0 flex-col [content-visibility:auto]`,
          style: { height: `calc(var(--spacing) * ${e.itemIds.length * 2.5})` },
          children: r
            .slice(e.startIndex, e.startIndex + e.itemIds.length)
            .map((t, n) => {
              let r = Math.abs(e.startIndex + n - ye);
              return (0, $.jsx)(
                `button`,
                {
                  "data-thread-user-message-navigation-item-id": t.id,
                  "data-scrub-target": y === t.id || void 0,
                  "aria-current": h.has(t.id) ? `true` : void 0,
                  "aria-describedby": S && b?.item.id === t.id ? se : void 0,
                  "aria-label": t.isBookmarked
                    ? le.formatMessage(
                        {
                          id: `thread.userMessageNavigation.jumpBookmarkedAriaLabel`,
                          defaultMessage: `Jump to user message {position}, bookmarked turn`,
                          description: `Aria label for a bookmarked turn in the floating thread user-message navigation rail`,
                        },
                        { position: e.startIndex + n + 1 },
                      )
                    : le.formatMessage(
                        {
                          id: `thread.userMessageNavigation.jumpAriaLabel`,
                          defaultMessage: `Jump to user message {position}`,
                          description: `Aria label for a row in the floating thread user-message navigation rail`,
                        },
                        { position: e.startIndex + n + 1 },
                      ),
                  className: `flex h-2.5 w-9 shrink-0 cursor-interaction items-center outline-none`,
                  type: `button`,
                  onClick: (e) => {
                    if (T.current) {
                      T.current = !1;
                      return;
                    }
                    (x({ button: e.currentTarget, item: t }), re(!0), ke(t));
                  },
                  onFocus: (e) => {
                    (D(),
                      Ce(t),
                      x({ button: e.currentTarget, item: t }),
                      re(!0));
                  },
                  onPointerEnter: () => {
                    (te(t.id), Ee(t));
                  },
                  children: (0, $.jsx)(Je, {
                    bookmarked: t.isBookmarked,
                    neighborDistance: ye >= 0 && r <= 3 ? r : void 0,
                  }),
                },
                t.id,
              );
            }),
        },
        e.key,
      ),
    ),
    G;
  t[66] === He
    ? (G = t[67])
    : ((G = (0, $.jsx)(`div`, { className: `flex flex-col`, children: He })),
      (t[66] = He),
      (t[67] = G));
  let K;
  t[68] !== j ||
  t[69] !== Ve ||
  t[70] !== V ||
  t[71] !== H ||
  t[72] !== U ||
  t[73] !== W ||
  t[74] !== G
    ? ((K = (0, $.jsx)(`div`, {
        ref: ie,
        "data-floating-navigation-rail-list": !0,
        "data-thread-user-message-navigation-rail-list": !0,
        "data-scrubbing": Ve,
        className: `vertical-scroll-fade-mask hide-scrollbar flex max-h-[min(70vh,40rem)] flex-col overflow-y-auto overscroll-contain [--edge-fade-distance:2.5rem]`,
        onLostPointerCapture: j,
        onPointerCancelCapture: j,
        onPointerDownCapture: V,
        onPointerEnter: H,
        onPointerLeave: U,
        onPointerMove: W,
        onPointerUpCapture: j,
        children: G,
      })),
      (t[68] = j),
      (t[69] = Ve),
      (t[70] = V),
      (t[71] = H),
      (t[72] = U),
      (t[73] = W),
      (t[74] = G),
      (t[75] = K))
    : (K = t[75]);
  let q;
  t[76] !== Re ||
  t[77] !== S ||
  t[78] !== ze ||
  t[79] !== R ||
  t[80] !== Be ||
  t[81] !== B ||
  t[82] !== K ||
  t[83] !== se ||
  t[84] !== o
    ? ((q = (0, $.jsx)(Re, {
        align: `center`,
        delayOpen: !0,
        interactive: ze,
        open: S,
        onOpenChange: R,
        portalContainer: o,
        positioningElement: Be,
        side: `right`,
        sideOffset: 0,
        skipDelayKey: `thread-user-message-navigation`,
        tooltipId: se,
        tooltipMaxWidth: `min(20rem, calc(100vw - 16px))`,
        variant: `floating-navigation-rail`,
        tooltipContent: B,
        children: K,
      })),
      (t[76] = Re),
      (t[77] = S),
      (t[78] = ze),
      (t[79] = R),
      (t[80] = Be),
      (t[81] = B),
      (t[82] = K),
      (t[83] = se),
      (t[84] = o),
      (t[85] = q))
    : (q = t[85]);
  let J;
  t[86] !== M.nav ||
  t[87] !== N ||
  t[88] !== P ||
  t[89] !== F ||
  t[90] !== I ||
  t[91] !== L ||
  t[92] !== q
    ? ((J = (0, $.jsx)(M.nav, {
        "aria-label": N,
        className: `absolute top-1/2 left-3 z-20 -translate-y-1/2 electron:left-4`,
        initial: P,
        animate: F,
        onAnimationComplete: I,
        transition: L,
        children: q,
      })),
      (t[86] = M.nav),
      (t[87] = N),
      (t[88] = P),
      (t[89] = F),
      (t[90] = I),
      (t[91] = L),
      (t[92] = q),
      (t[93] = J))
    : (J = t[93]);
  let Y;
  t[94] !== Ie || t[95] !== i || t[96] !== J
    ? ((Y = (0, $.jsx)(Ie, {
        railRef: ie,
        prefersReducedMotion: i,
        children: J,
      })),
      (t[94] = Ie),
      (t[95] = i),
      (t[96] = J),
      (t[97] = Y))
    : (Y = t[97]);
  let Ue;
  return (
    t[98] !== Fe || t[99] !== xe || t[100] !== n || t[101] !== y || t[102] !== Y
      ? ((Ue = (0, $.jsx)(Fe, {
          getScrollElement: n,
          railListRef: ie,
          scrubRef: C,
          firstActiveItemId: xe,
          scrubbedItemId: y,
          children: Y,
        })),
        (t[98] = Fe),
        (t[99] = xe),
        (t[100] = n),
        (t[101] = y),
        (t[102] = Y),
        (t[103] = Ue))
      : (Ue = t[103]),
    Ue
  );
}
function jt(e) {
  return e.id;
}
function Mt(e) {
  return e.id;
}
function Nt(e) {
  return e.id;
}
function Pt(e) {
  let t = (0, Ht.c)(21),
    {
      children: n,
      getScrollElement: r,
      railListRef: i,
      scrubRef: a,
      firstActiveItemId: o,
      scrubbedItemId: s,
    } = e,
    [c, l] = (0, Q.useState)(!1),
    [u, d] = (0, Q.useState)(null),
    f;
  t[0] !== o || t[1] !== i || t[2] !== a
    ? ((f = () => {
        a.current ?? It(i.current, o);
      }),
      (t[0] = o),
      (t[1] = i),
      (t[2] = a),
      (t[3] = f))
    : (f = t[3]);
  let p = (0, Q.useEffectEvent)(f),
    m;
  t[4] !== r || t[5] !== p
    ? ((m = () => {
        let e = r(),
          t =
            e?.querySelector(`[data-thread-user-message-navigation-content]`) ??
            null;
        if (e == null || t == null) return;
        let n = null,
          i = () => {
            n ??= window.requestAnimationFrame(() => {
              ((n = null), d(e.parentElement), l(Ze(e, t)), p());
            });
          },
          a = new ResizeObserver(i);
        (a.observe(e), a.observe(t));
        let o = new MutationObserver(i);
        return (
          o.observe(e.firstElementChild ?? e, {
            attributes: !0,
            attributeFilter: [`style`],
          }),
          window.addEventListener(`resize`, i),
          i(),
          () => {
            (n != null && window.cancelAnimationFrame(n),
              a.disconnect(),
              o.disconnect(),
              window.removeEventListener(`resize`, i));
          }
        );
      }),
      (t[4] = r),
      (t[5] = p),
      (t[6] = m))
    : (m = t[6]);
  let h;
  (t[7] === r ? (h = t[8]) : ((h = [r]), (t[7] = r), (t[8] = h)),
    (0, Q.useEffect)(m, h));
  let g;
  t[9] !== o || t[10] !== i || t[11] !== s
    ? ((g = () => {
        s ?? It(i.current, o);
      }),
      (t[9] = o),
      (t[10] = i),
      (t[11] = s),
      (t[12] = g))
    : (g = t[12]);
  let _;
  if (
    (t[13] !== o || t[14] !== c || t[15] !== i || t[16] !== s
      ? ((_ = [o, c, i, s]),
        (t[13] = o),
        (t[14] = c),
        (t[15] = i),
        (t[16] = s),
        (t[17] = _))
      : (_ = t[17]),
    (0, Q.useLayoutEffect)(g, _),
    !c || u == null || typeof document > `u`)
  )
    return null;
  let v;
  return (
    t[18] !== n || t[19] !== u
      ? ((v = (0, Wt.createPortal)(n, u)),
        (t[18] = n),
        (t[19] = u),
        (t[20] = v))
      : (v = t[20]),
    v
  );
}
function Ft(e, t) {
  return e.querySelector(`[data-content-search-unit-key="${Vt(t)}"]`);
}
function It(e, t) {
  Xe(e, Lt(e, t));
}
function Lt(e, t) {
  return t == null || e == null
    ? null
    : e.querySelector(
        `[data-thread-user-message-navigation-item-id="${Vt(t)}"]`,
      );
}
function Rt(e, t, n) {
  let r = n?.closest(`[data-thread-user-message-navigation-item-id]`);
  if (r == null || !t.contains(r)) return null;
  let i = e.find((e) => e.id === r.dataset.threadUserMessageNavigationItemId);
  return i == null ? null : { button: r, item: i };
}
function zt(e, t) {
  (
    e?.querySelector(`[data-user-message-bubble]`) ??
    e?.querySelector(`[data-composer-attachment-pill]`)
  )?.animate?.(
    [
      { backgroundColor: Yt },
      { backgroundColor: Yt, offset: 0.35 },
      { backgroundColor: Xt },
    ],
    { duration: t ? 0 : x, easing: `cubic-bezier(0.23, 1, 0.32, 1)` },
  );
}
function Bt(e) {
  return e.some((e) =>
    [...e.addedNodes, ...e.removedNodes].some(
      (e) =>
        e instanceof HTMLElement &&
        (e.matches(Jt) || e.querySelector(Jt) != null),
    ),
  );
}
function Vt(e) {
  return typeof CSS < `u` && CSS.escape != null
    ? CSS.escape(e)
    : e.replace(/"/g, `\\"`);
}
var Ht, Ut, Q, Wt, $, Gt, Kt, qt, Jt, Yt, Xt;
function Zt() {
  return (Zt = e(() => {
    ((Ht = M()),
      L(),
      (Ut = t(r(), 1)),
      (Q = O()),
      (Wt = oe()),
      ie(),
      Ye(),
      ae(),
      g(),
      Te(),
      it(),
      st(),
      Ot(),
      ($ = k()),
      (Gt = 16),
      (Kt = 150),
      (qt = `[data-turn-key]`),
      (Jt = `${qt}, [data-content-search-turn-key]`),
      (Yt = `color-mix(in srgb, var(--color-text) 14%, transparent)`),
      (Xt = `color-mix(in srgb, var(--color-text) 5%, transparent)`));
  }))();
}
function Qt(e) {
  let t = (0, en.c)(5),
    { items: n, onBookmarkChange: r, onPreviewItem: i, onRevealItem: a } = e;
  if (n.length < 4) return null;
  let o;
  return (
    t[0] !== n || t[1] !== r || t[2] !== i || t[3] !== a
      ? ((o = (0, nn.jsx)($t, {
          items: n,
          onBookmarkChange: r,
          onPreviewItem: i,
          onRevealItem: a,
        })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i),
        (t[3] = a),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
function $t(e) {
  let t = (0, en.c)(11),
    { items: n, onBookmarkChange: r, onPreviewItem: a, onRevealItem: o } = e,
    { getScrollElement: s } = Ke(),
    c = (0, tn.useContext)(U),
    l = Re(Pe),
    u = i(),
    d;
  t[0] === l
    ? (d = t[1])
    : ((d = () => l.logProductEvent(j, {})), (t[0] = l), (t[1] = d));
  let f;
  return (
    t[2] !== s ||
    t[3] !== n ||
    t[4] !== r ||
    t[5] !== a ||
    t[6] !== o ||
    t[7] !== u ||
    t[8] !== d ||
    t[9] !== c
      ? ((f = (0, nn.jsx)(kt, {
          getScrollElement: s,
          items: n,
          prefersReducedMotion: u,
          tooltipComponents: rn,
          tooltipPortalContainer: c,
          onBookmarkChange: r,
          onNavigationClick: d,
          onPreviewItem: a,
          onRevealItem: o,
        })),
        (t[2] = s),
        (t[3] = n),
        (t[4] = r),
        (t[5] = a),
        (t[6] = o),
        (t[7] = u),
        (t[8] = d),
        (t[9] = c),
        (t[10] = f))
      : (f = t[10]),
    f
  );
}
var en, tn, nn, rn;
function an() {
  return (an = e(() => {
    ((en = M()),
      b(),
      A(),
      (tn = O()),
      Ve(),
      B(),
      R(),
      Be(),
      xe(),
      Ge(),
      Zt(),
      (nn = k()),
      (rn = { ExternalLinkIcon: z, Markdown: G }));
  }))();
}
an();
export { Qt as AppThreadUserMessageNavigationRail };
//# sourceMappingURL=thread-user-message-navigation-rail-app-f50918979638.js.map
