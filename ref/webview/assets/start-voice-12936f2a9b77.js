const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./external-link-confirmation-dialog-703aeabdff2a.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  $un as r,
  APt as i,
  BPt as a,
  C1t as o,
  GJt as s,
  GS as c,
  Hdn as l,
  Hpt as u,
  IKt as d,
  KJt as f,
  KS as p,
  LKt as m,
  ME as h,
  NPt as g,
  Ndn as _,
  Nin as v,
  Oin as y,
  PE as b,
  PKt as x,
  QMt as S,
  Qun as C,
  RKt as w,
  Rdn as T,
  Rft as E,
  Sdn as ee,
  TE as te,
  US as ne,
  Vft as re,
  Vpt as ie,
  W7t as ae,
  WS as oe,
  YS as se,
  ZRt as ce,
  ZS as le,
  _dn as ue,
  cdn as de,
  cfn as fe,
  dDt as pe,
  eC as me,
  eln as he,
  f7t as ge,
  iFt as _e,
  ikt as D,
  ldn as O,
  lkt as ve,
  m7t as ye,
  mkt as be,
  pDt as xe,
  rFt as Se,
  sfn as Ce,
  tC as we,
  tNt as Te,
  udn as k,
  vYt as Ee,
  wE as De,
  zPt as Oe,
} from "./app-shared-122c56612a72.js";
import {
  $x as ke,
  Akn as A,
  Awn as Ae,
  Axn as je,
  BFn as Me,
  BLn as Ne,
  B_ as Pe,
  Bwn as Fe,
  Exn as Ie,
  H_ as Le,
  Ian as Re,
  Ixn as ze,
  Jd as Be,
  Kkn as Ve,
  Lan as He,
  OEn as Ue,
  Qx as We,
  U_ as Ge,
  VFn as Ke,
  Vxn as j,
  Wxn as M,
  Xkn as N,
  _Fn as qe,
  _Ln as Je,
  _xn as P,
  art as Ye,
  ban as F,
  cLn as Xe,
  eyn as Ze,
  gFn as Qe,
  gan as $e,
  iE as I,
  kEn as et,
  nyn as L,
  qd as tt,
  rAn as R,
  rE as nt,
  rrt as rt,
  van as it,
  vxn as at,
  zkn as ot,
} from "./app-initial-69cd8dbddec5.js";
import {
  $o as st,
  a_ as ct,
  es as lt,
  o_ as z,
} from "./app-primary-1a9a7a89414a.js";
import {
  s as ut,
  t as dt,
} from "./chatgpt_conversational_onboarding-f7deb0d60fff.js";
import { i as ft, n as pt, r as mt, t as B } from "./entry-ac5d2a463476.js";
import { i as ht, n as gt } from "./command-state-3569c152063f.js";
function _t(e, t) {
  let n = !1,
    r = null,
    i,
    a;
  function o(e) {
    let t = (0, vt.c)(2),
      n;
    return (
      t[0] === e
        ? (n = t[1])
        : ((n = (0, yt.jsx)(V, { ...e })), (t[0] = e), (t[1] = n)),
      n
    );
  }
  function s() {
    r == null && !m(e, o) && (i?.(), (i = void 0));
  }
  return {
    open: async (c, l) => {
      if (n || !t.isCurrent()) return;
      let u = bt.parse(l),
        d = H.parse(t.getState()),
        f = c === `edit_flashcard`;
      if (
        d.library_file_id !== u.library_file_id ||
        u.view !== (f ? `edit` : `grid`) ||
        (f && !d.cards.some(({ id: e }) => e === u.active_card_id))
      )
        throw Error(
          `The saved flashcard action does not match its source deck`,
        );
      let p = e.get(D),
        h = e.get(ve);
      if (p == null || h == null) return;
      f && V.prefetch();
      let g = await pt(),
        _ = () =>
          !n &&
          t.isCurrent() &&
          e.get(D) === p &&
          e.get(ve) === h &&
          t.getState()?.library_file_id === u.library_file_id;
      if (!_()) return;
      f || (r?.(), (r = null));
      let v = () => {
        i ??= g(e, {
          accountId: p,
          userId: h,
          libraryFileId: u.library_file_id,
          isCurrent: _,
          getSourceCards: () => {
            let e = H.safeParse(t.getState());
            return e.success ? e.data.cards : void 0;
          },
          applyCards: t.applyCards,
          runSync: () => t.runSync(u.library_file_id),
        });
      };
      v();
      let y = {
        libraryFileId: u.library_file_id,
        initialCardId: f ? u.active_card_id : void 0,
        initialCard: f
          ? d.cards.find(({ id: e }) => e === u.active_card_id)
          : void 0,
        analyticsContext: {
          libraryFileId: u.library_file_id,
          conversationId: t.conversationId,
          sourceMessageId: t.sourceMessageId,
          surface: f ? `chat_editor` : `chat_grid`,
          deckInstanceId: u.event_data?.deck_instance_id,
          cardInstanceId: f ? u.event_data?.card_instance_id : void 0,
          reviewPassId: u.event_data?.review_pass_id,
          passKind: u.event_data?.pass_kind,
        },
        onCardsChanged: (e) => {
          _() && t.applyCards(e);
        },
        onSaved: async () => {
          await t.runSync(u.library_file_id);
        },
        onRecoverDraft: () => {
          _() && b();
        },
      };
      if (
        !f &&
        ((r =
          t.openGrid?.(y, () => {
            ((r = null), s());
          }) ?? null),
        r != null)
      )
        return;
      function b() {
        (v(),
          w(e, o, y),
          (a ??= e.watch((e) => {
            m(e, o) || (a?.(), (a = void 0), s());
          })));
      }
      b();
    },
    dispose: () => {
      ((n = !0),
        i?.(),
        (i = void 0),
        a?.(),
        (a = void 0),
        r?.(),
        (r = null),
        x(e, o));
    },
  };
}
var vt, yt, V, bt, H;
function xt() {
  return (xt = e(() => {
    ((vt = Ce()),
      B(),
      Ee(),
      k(),
      be(),
      De(),
      d(),
      (yt = he()),
      (V = te(mt)),
      (bt = T({
        library_file_id: l().refine(o),
        library_artifact_type: _(`flashcards`),
        view: ue([`grid`, `edit`]),
        active_card_id: l().min(1).optional(),
        event_data: T({
          deck_instance_id: l()
            .regex(/^[A-Za-z0-9][A-Za-z0-9._:-]{0,255}$/)
            .optional()
            .catch(void 0),
          card_instance_id: l()
            .regex(/^[A-Za-z0-9][A-Za-z0-9._:-]{0,255}$/)
            .optional()
            .catch(void 0),
          review_pass_id: l()
            .regex(/^[A-Za-z0-9][A-Za-z0-9._:-]{0,255}$/)
            .optional()
            .catch(void 0),
          pass_kind: ue([`full`, `subset`, `missed`])
            .optional()
            .catch(void 0),
        })
          .optional()
          .catch(void 0),
      })),
      (H = T({
        library_file_id: l(),
        generation_complete: _(!0),
        cards: ee(T({ id: l(), front: l(), back: l() })),
      })));
  }))();
}
function St({ open: e }) {
  return He(`chatgpt-flashcards`, Ct, {
    dropDestinations: [`right`],
    exitFullWidthOnClose: !0,
    isAvailable: (e) => e.value.routeKind === `chatgpt-thread`,
    open: e,
    showInNewTabLauncher: !1,
  });
}
var Ct;
function wt() {
  return (wt = e(() => {
    (B(), Re(), De(), (Ct = te(ft)));
  }))();
}
function Tt(e, t, n) {
  if (
    e.value.routeKind !== `chatgpt-thread` ||
    !e.get(Xe) ||
    e.get(qe).width / e.get(Me) <= 960
  )
    return null;
  let r = e.get(Te);
  if (
    !r?.checkGate(`2898025270`) ||
    !r.getExperiment(`2303287315`).get(`sidepanel_enabled`, !1) ||
    r.getDynamicConfig(`1799837554`).get(`artifacts`, !1) !== !0
  )
    return null;
  let i = `chatgpt-flashcards:${crypto.randomUUID()}`,
    o = e.get(a).formatMessage({
      id: `libraryNext.flashcards.tabTitle`,
      defaultMessage: `Flashcards`,
      description: `Tab title for the saved flashcard deck viewer beside a conversation.`,
    }),
    s = St({ open: Tt });
  it(e, s, {
    revealAndFocus: !0,
    canUndoClose: () => !1,
    id: i,
    props: t,
    onClose: n,
    title: o,
    tooltip: o,
  });
  let c = e.get(F.tabById$, i);
  return c == null
    ? null
    : (Ye(
        e,
        { kind: `content`, tab: c },
        { mode: `split`, contentSide: `right` },
      ),
      () => F.closeTab(e, i));
}
function Et() {
  return (Et = e(() => {
    (Je(), $e(), Ne(), Qe(), Ke(), Oe(), S(), wt(), rt());
  }))();
}
function Dt() {
  let e = (0, Mt.c)(25),
    t = ye(s),
    [r, i] = (0, W.useState)(null),
    a = (0, W.useRef)(null),
    o,
    l;
  if (
    (e[0] === t
      ? ((o = e[1]), (l = e[2]))
      : ((o = () => {
          let e = !1,
            n = Ot(
              (e) => {
                if (a.current != null) {
                  e.resolve(!1);
                  return;
                }
                ((a.current = e), i(e));
              },
              () => t.get(I).enabled,
            ),
            r = t.watch((t) => {
              let { get: n } = t;
              if ((n(I), !e)) {
                e = !0;
                return;
              }
              X = !1;
              for (let e of J.keys()) navigator.geolocation?.clearWatch(e);
            });
          return () => {
            (r(), a.current?.resolve(!1), (a.current = null), n());
          };
        }),
        (l = [t]),
        (e[0] = t),
        (e[1] = o),
        (e[2] = l)),
    (0, W.useEffect)(o, l),
    r == null)
  )
    return null;
  let u;
  e[3] === r
    ? (u = e[4])
    : ((u = (e) => {
        (r.resolve(e), (a.current = null), i(null));
      }),
      (e[3] = r),
      (e[4] = u));
  let d = u,
    f;
  e[5] === d
    ? (f = e[6])
    : ((f = (e) => {
        e || d(!1);
      }),
      (e[5] = d),
      (e[6] = f));
  let m;
  e[7] === d
    ? (m = e[8])
    : ((m = (e) => {
        (e.preventDefault(), d(!0));
      }),
      (e[7] = d),
      (e[8] = m));
  let g;
  e[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, G.jsx)(me, {
        children: (0, G.jsx)(v, {
          id: `chatgptConversations.dil.geolocationPermission.title`,
          defaultMessage: `Allow location access?`,
          description: `Title for a dialog asking whether ChatGPT widgets can use the user's location`,
        }),
      })),
      (e[9] = g))
    : (g = e[9]);
  let _;
  e[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, G.jsx)(p, {
        children: (0, G.jsx)(c, {
          title: g,
          subtitle: (0, G.jsx)(n, {
            children: (0, G.jsx)(v, {
              id: `chatgptConversations.dil.geolocationPermission.descriptionWithManagement`,
              defaultMessage: `This ChatGPT widget wants to use your current location for location-based results. You can manage access later in your browser or device settings.`,
              description: `Body text in the location consent dialog shown before a ChatGPT widget requests precise location. It explains why the widget needs the end user's location and that the user can later manage or revoke the native permission in browser site settings or device location settings. This is a compact two-sentence explanation with no placeholders or formatting.`,
            }),
          }),
        }),
      })),
      (e[10] = _))
    : (_ = e[10]);
  let y;
  e[11] === d ? (y = e[12]) : ((y = () => d(!1)), (e[11] = d), (e[12] = y));
  let b;
  e[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, G.jsx)(v, {
        id: `chatgptConversations.dil.geolocationPermission.cancel`,
        defaultMessage: `Not now`,
        description: `Cancel button for a dialog asking whether ChatGPT widgets can use the user's location`,
      })),
      (e[13] = b))
    : (b = e[13]);
  let x;
  e[14] === y
    ? (x = e[15])
    : ((x = (0, G.jsx)(h, {
        type: `button`,
        color: `secondary`,
        onClick: y,
        children: b,
      })),
      (e[14] = y),
      (e[15] = x));
  let S;
  e[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, G.jsx)(h, {
        type: `submit`,
        children: (0, G.jsx)(v, {
          id: `chatgptConversations.dil.geolocationPermission.allow`,
          defaultMessage: `Allow`,
          description: `Confirm button for a dialog asking whether ChatGPT widgets can use the user's location`,
        }),
      })),
      (e[16] = S))
    : (S = e[16]);
  let C;
  e[17] === x
    ? (C = e[18])
    : ((C = (0, G.jsx)(p, { children: (0, G.jsxs)(oe, { children: [x, S] }) })),
      (e[17] = x),
      (e[18] = C));
  let w;
  e[19] !== C || e[20] !== m
    ? ((w = (0, G.jsxs)(ne, { as: `form`, onSubmit: m, children: [_, C] })),
      (e[19] = C),
      (e[20] = m),
      (e[21] = w))
    : (w = e[21]);
  let T;
  return (
    e[22] !== w || e[23] !== f
      ? ((T = (0, G.jsx)(le, {
          size: `compact`,
          open: !0,
          showDialogClose: !1,
          onOpenChange: f,
          children: w,
        })),
        (e[22] = w),
        (e[23] = f),
        (e[24] = T))
      : (T = e[24]),
    T
  );
}
function Ot(e, t) {
  return (
    q.set(e, t),
    kt(),
    () => {
      (q.delete(e), q.size === 0 && At());
    }
  );
}
function kt() {
  let e = navigator.geolocation;
  e != null &&
    Y == null &&
    ((Y = {
      clearWatch: e.clearWatch.bind(e),
      getCurrentPosition: e.getCurrentPosition.bind(e),
      watchPosition: e.watchPosition.bind(e),
    }),
    (e.getCurrentPosition = (e, t, n) => {
      let r = E();
      jt().then((i) => {
        if (!i) {
          t?.(K);
          return;
        }
        Y?.getCurrentPosition(
          (n) => {
            U() && r === E() ? e(n) : t?.(K);
          },
          t,
          n,
        );
      });
    }),
    (e.watchPosition = (t, n, r) => {
      let i = E(),
        a = Z;
      return (
        --Z,
        J.set(a, { cancelled: !1 }),
        jt().then((o) => {
          let s = J.get(a);
          if (!(s == null || s.cancelled)) {
            if (!o) {
              (J.delete(a), n?.(K));
              return;
            }
            s.nativeWatchId = Y?.watchPosition(
              (r) => {
                U() && i === E() ? t(r) : (e.clearWatch(a), n?.(K));
              },
              n,
              r,
            );
          }
        }),
        a
      );
    }),
    (e.clearWatch = (e) => {
      let t = J.get(e);
      if (t != null) {
        ((t.cancelled = !0),
          J.delete(e),
          t.nativeWatchId != null && Y?.clearWatch(t.nativeWatchId));
        return;
      }
      Y?.clearWatch(e);
    }));
}
function At() {
  let e = navigator.geolocation;
  if (e != null && Y != null) {
    for (let t of J.keys()) e.clearWatch(t);
    ((e.clearWatch = Y.clearWatch),
      (e.getCurrentPosition = Y.getCurrentPosition),
      (e.watchPosition = Y.watchPosition),
      (Y = null),
      (X = !1),
      J.clear());
  }
}
function U() {
  return Array.from(q.values()).at(-1)?.() === !0;
}
async function jt() {
  if (!U()) return !1;
  let e = await navigator.permissions
    ?.query({ name: `geolocation` })
    .catch(() => null);
  if (!U()) return !1;
  if (e?.state === `granted`) return !0;
  if (e?.state === `denied`) return !1;
  if (X) return !0;
  let t = Array.from(q.keys()).at(-1);
  return t == null
    ? (O.warning(`ChatGPT DIL geolocation requested without prompt handler`),
      !1)
    : new Promise((e) => {
        t({
          resolve: (t) => {
            let n = t && U();
            (n && (X = !0), e(n));
          },
        });
      });
}
var Mt, W, G, K, q, J, Y, X, Z;
function Nt() {
  return (Nt = e(() => {
    ((Mt = Ce()),
      ge(),
      (W = fe()),
      y(),
      b(),
      we(),
      se(),
      re(),
      f(),
      de(),
      nt(),
      (G = he()),
      (K = {
        code: 1,
        message: `User denied Geolocation`,
        PERMISSION_DENIED: 1,
        POSITION_UNAVAILABLE: 2,
        TIMEOUT: 3,
      }),
      (q = new Map()),
      (J = new Map()),
      (Y = null),
      (X = !1),
      (Z = -1));
  }))();
}
function Pt(
  e,
  {
    type: t,
    payload: n,
    turnContext: r,
    sourceMessageId: i,
    signal: a,
    onInteraction: o,
    onLinkClick: s,
  },
) {
  if (t === `open_conversation`) {
    let t = Rt.safeParse(n);
    if (t.success && !a.aborted) {
      let n = pe(t.data.conversation_id);
      _e(
        e,
        t.data.message_id == null
          ? n
          : `${n}?${new URLSearchParams({ messageId: t.data.message_id })}`,
      );
    }
    return Promise.resolve();
  }
  if (t !== `open_url`) return !1;
  let c = n.url,
    l = n.require_safe_url_confirmation === !0;
  if (typeof c != `string` || !c || a.aborted || (l && !/^https:\/\//i.test(c)))
    return Promise.resolve();
  let u = It(c);
  if (u != null)
    return r == null || i == null
      ? Promise.resolve()
      : Ft(e, {
          sandboxPath: u,
          turnContext: r,
          sourceMessageId: i,
          signal: a,
        });
  let d;
  try {
    d = new URL(c, window.location.origin);
  } catch {
    return Promise.resolve();
  }
  if (d.protocol !== `http:` && d.protocol !== `https:`)
    return Promise.resolve();
  (r?.shouldBlockExternalEgress || o?.(), s?.());
  let f = d.toString();
  return l
    ? Lt(e, f, a)
    : (L({ href: f, initiator: `markdown_link_click` }), Promise.resolve());
}
function Ft(
  e,
  {
    sandboxPath: t,
    turnContext: n,
    sourceMessageId: r,
    sharedConversationId: i,
    signal: a,
  },
) {
  let o = e.get(R, n.conversationId),
    s = i ?? (o?.kind === `conversation` ? o.id : void 0),
    c = e.get(A, n.conversationId),
    l;
  if (o?.kind === `post`) {
    let i = e.get(Ve, n.conversationId)?.[r]?.message;
    if (i != null) {
      let e = Ue([i]);
      l =
        e.get(t) ??
        e.get(decodeURIComponent(t.replace(/%(?![0-9a-f]{2})/gi, `%25`)));
    }
  }
  return Ae({
    conversationId: c ?? (s == null ? null : ie(s)),
    fileName: t.slice(t.lastIndexOf(`/`) + 1),
    gizmoId: e.get(N, n.conversationId),
    sharedConversationId: s,
    postId: o?.kind === `post` ? o.post.id : void 0,
    signal: a,
    target: tt(e, n.conversationId, {
      type: `sandbox`,
      fileId: l,
      sandboxPath: t,
      messageId: r,
    }),
  });
}
function It(e) {
  if (
    e.length > 4096 ||
    ![
      `sandbox:/mnt/data/`,
      `sandbox:/workspace/`,
      `sandbox:/root/.codex/skills/remote-skills/`,
    ].some((t) => e.startsWith(t))
  )
    return;
  let t = e.slice(8),
    n = t;
  for (let e = 0; e < 4; e++) {
    if (
      n.endsWith(`/`) ||
      n.split(`/`).some((e) => e === `.` || e === `..`) ||
      Array.from(n).some(
        (e) => e.charCodeAt(0) <= 31 || e.charCodeAt(0) === 127,
      )
    )
      return;
    try {
      let e = decodeURIComponent(n.replace(/%(?![0-9a-f]{2})/gi, `%25`));
      if (e === n) return t;
      n = e;
    } catch {
      return;
    }
  }
}
async function Lt(e, t, n) {
  let r = await ke(t).catch(() => !1);
  if (n.aborted) return;
  if (r) {
    L({ href: t, initiator: `markdown_link_click` });
    return;
  }
  let { ExternalLinkConfirmationDialog: i } = await C(
    async () => {
      let { ExternalLinkConfirmationDialog: e } = await import(
        `./external-link-confirmation-dialog-703aeabdff2a.js`
      );
      return { ExternalLinkConfirmationDialog: e };
    },
    __vite__mapDeps([0, 1, 2, 3, 4, 5]),
    import.meta.url,
  );
  n.aborted ||
    w(e, i, {
      href: t,
      initiator: `markdown_link_click`,
      onOpen: () => {
        n.aborted || L({ href: t, initiator: `markdown_link_click` });
      },
    });
}
var Rt;
function zt() {
  return (zt = e(() => {
    (et(),
      k(),
      Se(),
      Ze(),
      d(),
      We(),
      Fe(),
      u(),
      M(),
      Be(),
      xe(),
      r(),
      (Rt = T({
        conversation_id: l()
          .min(1)
          .refine(
            (e) => e !== `.` && e !== `..` && encodeURIComponent(e) === e,
          ),
        message_id: l()
          .refine((e) => e.trim().length > 0)
          .optional()
          .catch(void 0),
      })));
  }))();
}
async function Bt(e, n, r, a) {
  if (
    n == null ||
    a?.aborted ||
    n.isTemporaryChat ||
    n.shouldBlockExternalEgress ||
    e.get(R, n.conversationId)
  )
    return;
  let { event_source: o, voice_landing: s } = Vt.parse(r),
    c = Ht.safeParse(r);
  if (c.success) {
    let n = c.data.event_data;
    try {
      (t(e, dt, {
        renderer: n.renderer,
        level: n.level,
        useCase: n.use_case,
        actionId: n.action_id,
        source: n.source,
      }),
        t(e, st, {
          eventName: c.data.event_name,
          eventData: JSON.stringify(n),
        }));
    } catch {
      O.info(`ChatGPT onboarding Voice click telemetry failed`);
    }
  }
  if (
    e.get($) ||
    typeof e.get(Pe) == `string` ||
    P(e).getState().isVoiceModeActive ||
    e
      .get(ht)
      .some(({ command: e }) => e.type === `START` || e.type === `RESTART`)
  )
    return;
  e.set($, !0);
  let l = e.get(i);
  try {
    let t = await Ge(e, n.conversationId, Ie.Composer, a);
    if (t == null) return;
    let r = e.get(j),
      i = { sessionId: r, navigation: l, signal: a },
      c = !1;
    try {
      if (!z(e, i, () => Q(e, n, t))) return;
      let r = {
          conversationId: n.conversationId,
          conversation_id: e.get(A, n.conversationId) ?? void 0,
          parent_message_id: e.get(ot, n.conversationId) ?? void 0,
          gizmo_id: e.get(N, n.conversationId) ?? void 0,
          ...t.getConversationVoiceStartOverrides(e, n.conversationId),
          thinking_effort: t.getConversationThinkingEffort$(
            e,
            n.conversationId,
          ),
          voice_mode: `wingman`,
          eventSource: o ?? `composer`,
          voice_landing: s,
        },
        a = await t.getVoiceNuxMode(e);
      if (a == null || !z(e, i, () => Q(e, n, t))) return;
      if (a === `wingman`) {
        let a = await t.showVoiceIntroduction(e, n.conversationId);
        if (a == null || !z(e, i, () => Q(e, n, t))) return;
        r.voice = a.voice;
      }
      ((c = !0), await t.dispatchVoiceCommand(e, { type: `START`, args: r }));
    } finally {
      !c && e.get(j) === r && t.clearSessionCreate(e, { resetTimings: !0 });
    }
  } finally {
    e.set($, !1);
  }
}
function Q(e, t, n) {
  let r =
      !t.isTemporaryChat &&
      !t.shouldBlockExternalEgress &&
      !e.get(R, t.conversationId),
    i = e.get(n.canShowVoiceModeAction$, t.conversationId),
    a = P(e).getState().isVoiceModeActive,
    o = e
      .get(ht)
      .some(({ command: e }) => e.type === `START` || e.type === `RESTART`);
  return r && i && !a && !o;
}
var $, Vt, Ht;
function Ut() {
  return (Ut = e(() => {
    (ut(),
      lt(),
      ge(),
      k(),
      g(),
      ce(),
      Le(),
      f(),
      de(),
      ct(),
      gt(),
      ze(),
      je(),
      at(),
      M(),
      ($ = ae(s, !1)),
      (Vt = T({
        event_source: l()
          .optional()
          .catch(void 0),
        voice_landing: l()
          .regex(/^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$/)
          .optional()
          .catch(void 0),
      })),
      (Ht = T({
        event_name: _(`chatgpt_conversational_onboarding_action_clicked`),
        statsig_event_name: _(
          `chatgpt_conversational_onboarding_action_clicked`,
        ),
        event_data: T({
          renderer: l().optional(),
          level: l().optional(),
          use_case: l().optional(),
          action_id: l().optional(),
          source: l().optional(),
        }),
      })));
  }))();
}
export {
  zt as a,
  Nt as c,
  _t as d,
  xt as f,
  It as i,
  Et as l,
  Bt as n,
  Pt as o,
  Ft as r,
  Dt as s,
  Ut as t,
  Tt as u,
};
//# sourceMappingURL=start-voice-12936f2a9b77.js.map
