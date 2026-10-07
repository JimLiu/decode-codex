import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  ADt as n,
  CEt as r,
  Ckt as i,
  GJt as a,
  Gqt as o,
  HE as s,
  KI as c,
  KJt as l,
  Nin as u,
  Oin as d,
  Pyt as f,
  TDt as p,
  UPt as m,
  Uyt as h,
  VE as g,
  W7t as _,
  Y5t as v,
  YPt as ee,
  Yyt as y,
  bR as te,
  cE as ne,
  cfn as b,
  eA as re,
  eln as x,
  f7t as S,
  hbt as C,
  i7t as ie,
  jEt as ae,
  lE as w,
  lZt as T,
  m7t as oe,
  n7t as se,
  ndn as ce,
  qI as le,
  qqt as E,
  rJt as ue,
  rR as de,
  rdn as fe,
  sfn as D,
  tJt as O,
  tdn as k,
  vYt as pe,
  vbt as A,
  xEt as j,
  y7t as me,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as M,
  B5 as he,
  G5 as N,
  H5 as P,
  HMt as F,
  Hpt as ge,
  I5 as I,
  J5 as L,
  K5 as R,
  M5 as _e,
  N5 as ve,
  P5 as ye,
  UMt as be,
  Vpt as xe,
  X5 as Se,
  YAn as z,
  ZAn as Ce,
  eyn as we,
  gon as Te,
  hon as B,
  j5 as Ee,
  nyn as De,
  q5 as Oe,
  rIt as ke,
  ran as V,
  tan as Ae,
  vbn as je,
  vu as Me,
  ybn as Ne,
  yu as Pe,
  z5 as Fe,
} from "./app-initial-69cd8dbddec5.js";
import {
  Rs as Ie,
  gm as Le,
  hm as H,
  zs as Re,
} from "./app-primary-1a9a7a89414a.js";
import {
  i as U,
  n as W,
  r as ze,
} from "./codex-micro-commands-e7898d69f05d.js";
import {
  a as G,
  i as Be,
  o as K,
  t as q,
} from "./codex-micro-layout-b39ab82f7c44.js";
import {
  i as Ve,
  n as He,
  o as Ue,
  s as We,
} from "./codex-micro-onboarding-animation-1aa6e58a9110.js";
import {
  a as Ge,
  d as Ke,
  f as qe,
  i as Je,
  l as Ye,
  o as Xe,
  p as Ze,
  r as Qe,
  s as $e,
  t as et,
  u as tt,
} from "./codex-micro-slot-signals-851d4b08807a.js";
import {
  a as nt,
  i as rt,
  n as it,
  o as at,
  r as ot,
} from "./codex-micro-joystick-feedback-ebd6e9b85dcc.js";
import {
  a as st,
  c as ct,
  i as lt,
  n as ut,
  o as dt,
  r as ft,
  s as pt,
  t as mt,
  u as ht,
} from "./codex-micro-mini-games-283caccdca13.js";
function gt() {
  let e = (0, _t.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, vt.jsx)(u, {
          id: `codexMicro.command.unavailable`,
          defaultMessage: `This action isn't available here`,
          description: `Toast shown when a Codex Micro keycap command cannot run in the current context`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var _t, vt;
function yt() {
  return (yt = e(() => {
    ((_t = D()), d(), (vt = x()));
  }))();
}
function bt(e) {
  let t = (0, xt.c)(13),
    { enabled: n, isCodexMicroSettings: r } = e,
    i = oe(a),
    o = (0, St.useRef)(null),
    s = (0, St.useRef)(!1),
    c;
  t[0] !== r || t[1] !== i
    ? ((c = (e) => {
        let t = Ce(
          e === `short-press`
            ? `realtimeVoice.toggleMicrophoneMute`
            : `realtimeVoice.endCall`,
          `codex_micro_hid`,
        );
        (!t &&
          e === `short-press` &&
          (t = Ce(`composer.startVoiceMode`, `codex_micro_hid`)),
          !(t || e === `long-press` || r) &&
            i.get(ee).warning((0, Ct.jsx)(gt, {}), {
              duration: 3,
              hasCloseButton: !1,
              id: `codex-micro-command-unavailable`,
            }));
      }),
      (t[0] = r),
      (t[1] = i),
      (t[2] = c))
    : (c = t[2]);
  let l = w(c),
    u;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = () => {
        (o.current != null &&
          (globalThis.clearTimeout(o.current), (o.current = null)),
          (s.current = !1));
      }),
      (t[3] = u))
    : (u = t[3]);
  let d = w(u),
    f;
  t[4] !== l || t[5] !== n
    ? ((f = (e) => {
        if (n) {
          if (e === `release`) {
            if (s.current) {
              s.current = !1;
              return;
            }
            if (o.current == null) return;
            (globalThis.clearTimeout(o.current),
              (o.current = null),
              l(`short-press`));
            return;
          }
          o.current != null ||
            s.current ||
            (o.current = globalThis.setTimeout(() => {
              ((o.current = null), (s.current = !0), l(`long-press`));
            }, wt));
        }
      }),
      (t[4] = l),
      (t[5] = n),
      (t[6] = f))
    : (f = t[6]);
  let p = w(f),
    m,
    h;
  (t[7] !== d || t[8] !== n
    ? ((m = () => (n || d(), d)),
      (h = [d, n]),
      (t[7] = d),
      (t[8] = n),
      (t[9] = m),
      (t[10] = h))
    : ((m = t[9]), (h = t[10])),
    (0, St.useEffect)(m, h));
  let g;
  return (
    t[11] === p
      ? (g = t[12])
      : ((g = { handleGesture: p }), (t[11] = p), (t[12] = g)),
    g
  );
}
var xt, St, Ct, wt;
function Tt() {
  return (Tt = e(() => {
    ((xt = D()),
      S(),
      (St = b()),
      yt(),
      z(),
      m(),
      l(),
      ne(),
      (Ct = x()),
      (wt = 500));
  }))();
}
function Et(e, t, n) {
  if (e.key === `ENC_CW` || e.key === `ENC_CC`) return null;
  if (e.key.startsWith(`ENC`))
    return e.act === 1
      ? { type: `encoder-press` }
      : e.act === 0
        ? { type: `encoder-release` }
        : null;
  let r;
  if (n != null && !(`threadKey` in n))
    switch (n.type) {
      case `command`: {
        let t = W(n.commandId);
        return e.act === 1 && t != null
          ? { type: `command`, command: t.id }
          : null;
      }
      case `skill`:
        return e.act === 1 ? n : null;
      case `keycap`:
        r = G({ keycapId: n.keycapId });
    }
  else {
    let n =
      !t.separateMicrophoneKeys && (e.key === `ACT10` || e.key === `ACT11`)
        ? `ACT10_ACT11`
        : q(e.key);
    if (n == null || (!t.separateMicrophoneKeys && e.key === `ACT11`))
      return null;
    r = G(t.slots[n]);
  }
  return r == null
    ? null
    : r.type === `push-to-talk`
      ? e.act === 1
        ? { type: `push-to-talk-press` }
        : e.act === 0
          ? { type: `push-to-talk-release` }
          : null
      : e.act === 1
        ? r
        : null;
}
function Dt(e) {
  return e.act === 2
    ? e.key === `ENC_CW`
      ? `ArrowUp`
      : e.key === `ENC_CC`
        ? `ArrowDown`
        : null
    : null;
}
function Ot(e, t) {
  return e.encoderMode === `custom` ? jt(e.encoder[t]) : null;
}
function kt(e, t, n) {
  switch (e.type) {
    case `idle`:
      return t === `press`
        ? {
            state: { type: `pressed`, pressedAt: n },
            action: `start`,
            timeoutAt: null,
          }
        : { state: e, action: null, timeoutAt: null };
    case `pressed`: {
      if (t !== `release`) return { state: e, action: null, timeoutAt: null };
      let r = e.pressedAt + Mt;
      return n >= r
        ? { state: J, action: `stop`, timeoutAt: null }
        : {
            state: { type: `waiting-for-second-press`, deadline: r },
            action: null,
            timeoutAt: r,
          };
    }
    case `waiting-for-second-press`:
      return n >= e.deadline
        ? { state: J, action: `stop`, timeoutAt: null }
        : t === `press`
          ? { state: { type: `latched` }, action: null, timeoutAt: null }
          : { state: e, action: null, timeoutAt: e.deadline };
    case `latched`: {
      if (t !== `press`) return { state: e, action: null, timeoutAt: null };
      let r = n + Mt;
      return {
        state: { type: `suppressing-presses`, deadline: r },
        action: `stop`,
        timeoutAt: r,
      };
    }
    case `suppressing-presses`:
      return n < e.deadline
        ? { state: e, action: null, timeoutAt: e.deadline }
        : t === `press`
          ? {
              state: { type: `pressed`, pressedAt: n },
              action: `start`,
              timeoutAt: null,
            }
          : { state: J, action: null, timeoutAt: null };
  }
}
function At(e, t, n, r) {
  let i = R(e);
  return {
    action: !r && i != null && i !== t ? jt(n[i]) : null,
    activeDirection: i,
  };
}
function jt(e) {
  if (e == null || e.type === `skill`) return e;
  let t = W(e.commandId);
  return t == null ? null : { type: `command`, command: t.id };
}
var Mt, J;
function Nt() {
  return (Nt = e(() => {
    (U(), K(), Oe(), (Mt = 350), (J = { type: `idle` }));
  }))();
}
function Pt(e) {
  return e.map(({ id: e }) => ({
    id: e,
    threadKey: null,
    title: null,
    selected: !1,
    status: e === 0 ? `error` : `off`,
  }));
}
function Ft(e) {
  return e.matches(Gt) ? e : e.querySelector(Gt);
}
function It(e) {
  return (
    e.getClientRects().length > 0 &&
    !e.matches(`:disabled`) &&
    e.closest(Kt) == null
  );
}
var Lt, Rt, zt, Bt, Vt, Ht, Ut, Wt, Gt, Kt, qt, Jt;
function Yt() {
  return (Yt = e(() => {
    (S(),
      l(),
      (Lt = 2e3),
      (Rt = `reasoning`),
      (zt = `[data-codex-composer-root]`),
      (Bt = `[data-composer-navigation-target]`),
      (Vt = `data-composer-navigation-highlight`),
      (Ht = `data-composer-navigation-selected`),
      (Ut = `data-composer-navigation-open`),
      (Wt = `[aria-expanded="true"], [data-state="open"]`),
      (Gt = [
        `button`,
        `a[href]`,
        `input`,
        `select`,
        `textarea`,
        `[tabindex]:not([tabindex='-1'])`,
      ].join(`, `)),
      (Kt = [
        `[aria-disabled='true']`,
        `[data-disabled]`,
        `[hidden]`,
        `[aria-hidden='true']`,
        `[inert]`,
      ].join(`, `)),
      (qt = _(a, null)),
      (Jt = class {
        onInteractionStateChange;
        hasOpenNavigationSurface;
        activeComposerKey = null;
        selectedTargetId = Rt;
        selectedTarget = null;
        highlightedTarget = null;
        interactionState = null;
        selectedTargetOpen = !1;
        selectedTargetObserver = null;
        openSurfaceObserver = null;
        highlightTimeout = null;
        constructor(e = () => {}, t = () => !1) {
          ((this.onInteractionStateChange = e),
            (this.hasOpenNavigationSurface = t));
        }
        move(e, t, n = null) {
          let r = this.getTargets(e, n),
            i = this.getSelectedTarget(r);
          if (i == null) return (this.clearHighlight(), null);
          let a =
            r[(r.indexOf(i) + (t === `next` ? 1 : -1) + r.length) % r.length] ??
            null;
          return a == null
            ? null
            : ((this.selectedTargetId = a.id),
              this.setSelectedTarget(a.control),
              this.showHighlight(a.control),
              a.control);
        }
        getActivationTarget(e, t = null, n) {
          let r = this.getTargets(e, t);
          if (n != null)
            return (
              this.dispose(),
              r.find(({ id: e }) => e === n)?.control ?? null
            );
          let i = this.getSelectedTarget(r);
          return i == null
            ? (this.clearHighlight(), null)
            : ((this.selectedTargetId = i.id),
              this.setSelectedTarget(i.control),
              this.showHighlight(i.control),
              i.control);
        }
        clearHighlight() {
          (this.removeHighlight(),
            this.selectedTargetOpen ||
              (this.stopOpenSurfaceTracking(), this.setInteractionState(null)));
        }
        dispose() {
          (this.clearHighlight(), this.setSelectedTarget(null));
        }
        getTargets(e, t) {
          return (
            this.setActiveComposer(t ?? e),
            Array.from(e.querySelectorAll(Bt)).flatMap((t) => {
              if (t.closest(zt) !== e) return [];
              let n = t.dataset.composerNavigationTarget,
                r = Ft(t);
              return n != null && r != null && It(r)
                ? [{ control: r, id: n }]
                : [];
            })
          );
        }
        setActiveComposer(e) {
          e !== this.activeComposerKey &&
            ((this.activeComposerKey = e),
            (this.selectedTargetId = Rt),
            this.dispose());
        }
        getSelectedTarget(e) {
          let t =
            e.find(({ id: e }) => e === this.selectedTargetId) ??
            e.find(({ id: e }) => e === Rt) ??
            e[0] ??
            null;
          return (
            t != null && (this.selectedTargetId = t.id),
            this.setSelectedTarget(t?.control ?? null),
            t
          );
        }
        setSelectedTarget(e) {
          e !== this.selectedTarget &&
            (this.selectedTargetObserver?.disconnect(),
            (this.selectedTargetObserver = null),
            this.stopOpenSurfaceTracking(),
            this.selectedTargetOpen &&
              ((this.selectedTargetOpen = !1), this.setInteractionState(null)),
            this.selectedTarget?.removeAttribute(Ut),
            this.selectedTarget?.removeAttribute(Ht),
            (this.selectedTarget = e),
            e?.setAttribute(Ht, ``),
            e != null &&
              (this.syncSelectedTargetOpen(),
              (this.selectedTargetObserver = new MutationObserver(() => {
                if (this.selectedTarget === e) {
                  if (!e.isConnected) {
                    (this.selectedTargetObserver?.disconnect(),
                      (this.selectedTargetObserver = null),
                      this.stopOpenSurfaceTracking(),
                      (this.selectedTargetOpen = !1),
                      this.removeHighlight(),
                      e.removeAttribute(Ut),
                      e.removeAttribute(Ht),
                      (this.selectedTarget = null),
                      this.setInteractionState(null));
                    return;
                  }
                  this.syncSelectedTargetOpen();
                }
              })),
              this.selectedTargetObserver.observe(e, {
                attributeFilter: [`aria-expanded`, `data-state`],
                attributes: !0,
              }),
              this.selectedTargetObserver.observe(
                e.closest(zt) ?? document.body,
                { childList: !0, subtree: !0 },
              )));
        }
        showHighlight(e) {
          (this.removeHighlight(),
            (this.highlightedTarget = e),
            e.dataset.composerNavigationTarget !== Rt &&
              e.scrollIntoView({ block: `nearest`, inline: `nearest` }),
            e.setAttribute(Vt, ``),
            this.startOpenSurfaceTracking(),
            this.selectedTargetOpen || this.setInteractionState(`selected`),
            (this.highlightTimeout = globalThis.setTimeout(() => {
              (e.removeAttribute(Vt),
                this.highlightedTarget === e &&
                  ((this.highlightedTarget = null),
                  (this.highlightTimeout = null),
                  this.selectedTargetOpen ||
                    (this.stopOpenSurfaceTracking(),
                    this.setInteractionState(null))));
            }, Lt)));
        }
        removeHighlight() {
          (this.highlightTimeout != null &&
            (globalThis.clearTimeout(this.highlightTimeout),
            (this.highlightTimeout = null)),
            this.highlightedTarget?.removeAttribute(Vt),
            (this.highlightedTarget = null));
        }
        startOpenSurfaceTracking() {
          this.openSurfaceObserver == null &&
            this.selectedTarget != null &&
            ((this.openSurfaceObserver = new MutationObserver(() => {
              this.syncSelectedTargetOpen();
            })),
            this.openSurfaceObserver.observe(document.body, {
              attributeFilter: [`aria-expanded`, `data-state`],
              attributes: !0,
              childList: !0,
              subtree: !0,
            }),
            this.syncSelectedTargetOpen());
        }
        stopOpenSurfaceTracking() {
          (this.openSurfaceObserver?.disconnect(),
            (this.openSurfaceObserver = null));
        }
        syncSelectedTargetOpen() {
          let e = this.selectedTarget;
          if (e == null) return;
          let t = e.matches(Wt) || this.hasOpenNavigationSurface();
          (e.toggleAttribute(Ut, t),
            t !== this.selectedTargetOpen &&
              ((this.selectedTargetOpen = t),
              this.setInteractionState(
                t ? `open` : this.highlightedTarget === e ? `selected` : null,
              ),
              !t &&
                this.highlightedTarget == null &&
                this.stopOpenSurfaceTracking()));
        }
        setInteractionState(e) {
          e !== this.interactionState &&
            ((this.interactionState = e), this.onInteractionStateChange(e));
        }
      }));
  }))();
}
function Xt() {
  let e = (0, xn.c)(1),
    n = t.codexMicro;
  if (n == null) return null;
  let r;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, Sn.jsx)(Zt, { codexMicro: n })), (e[0] = r))
      : (r = e[0]),
    r
  );
}
function Zt(e) {
  let t = (0, xn.c)(15),
    { codexMicro: n } = e,
    r = oe(a),
    { status: i } = me(I),
    o = (0, Q.useRef)(!1),
    s = (0, Q.useRef)(!1),
    c = (0, Q.useRef)(null),
    l = (0, Q.useRef)(!1),
    u,
    d;
  (t[0] === r
    ? ((u = t[1]), (d = t[2]))
    : ((u = (e) => {
        let { cause: t, state: n } = e;
        ((o.current = !0),
          t === `device-lifecycle` && (c.current = { value: r.get(L) }),
          $t(r, n));
      }),
      (d = [r]),
      (t[0] = r),
      (t[1] = u),
      (t[2] = d)),
    fe(`codex-micro-device-state-changed`, u, d));
  let f, p;
  (t[3] === r
    ? ((f = t[4]), (p = t[5]))
    : ((f = (e) => {
        let { isOwner: t } = e;
        ((s.current = !0), r.set(Fe, t));
      }),
      (p = [r]),
      (t[3] = r),
      (t[4] = f),
      (t[5] = p)),
    fe(`codex-micro-window-ownership-changed`, f, p));
  let m, h;
  (t[6] === r
    ? ((m = t[7]), (h = t[8]))
    : ((m = (e) => {
        let { state: t, transition: n, transport: i } = e,
          a = c.current,
          o = a == null ? r.get(L) : a.value;
        ((c.current = null), We(r, t, n, i, o));
      }),
      (h = [r]),
      (t[6] = r),
      (t[7] = m),
      (t[8] = h)),
    fe(`codex-micro-device-lifecycle`, m, h));
  let g, _;
  (t[9] !== n || t[10] !== r
    ? ((g = () => {
        let e = !0;
        (n.getState().then((t) => {
          e && !o.current && $t(r, t);
        }),
          n.ownsPrimaryWindow().then((t) => {
            e && !s.current && r.set(Fe, t);
          }));
        let t = null,
          i = null,
          a = null,
          c = !1,
          l = () => {
            if (!e) {
              ((a = null), (c = !1));
              return;
            }
            let t = a;
            if (((a = null), t == null)) {
              c = !1;
              return;
            }
            n.updateLighting(t).then(l, l);
          },
          u = r.watch((e) => {
            let { get: r } = e;
            if (!r(Fe)) {
              ((t = null), (i = null), (a = null));
              return;
            }
            let o = r(et),
              s = o.slots.map(Qt),
              u = j(r, T.agentSource) === `custom` ? (r(tt) ?? Xe) : null,
              d = o.slots.map((e) => {
                let { id: t } = e,
                  n = Ke(t),
                  r = n == null ? null : u?.[n];
                return r == null || !(`type` in r)
                  ? `thread`
                  : r.type === `command` && ze(r.commandId) != null
                    ? `recent-thread`
                    : `action`;
              }),
              f = j(r, T.singleTapAgentKeys),
              p = JSON.stringify({
                agentThreadKeys: s,
                agentKeyKinds: d,
                singleTapAgentKeys: f,
              });
            p !== t && ((t = p), n.updateAgentThreadKeys(s, d, f));
            let m = r(He),
              h = st(r(ut)),
              g = r(qt),
              _ = o;
            m == null
              ? h == null
                ? g != null &&
                  (_ = {
                    ...o,
                    preserveSelectionLighting: !0,
                    slots: g === `open` ? Pt(o.slots) : o.slots,
                    snakingAmbientStatus: g === `open` ? `unread` : `working`,
                  })
                : (_ = {
                    brightness: o.brightness,
                    inactivityTimeoutMs: o.inactivityTimeoutMs,
                    preserveSelectionLighting: !0,
                    slots: h,
                    snakingAmbientStatus: `error`,
                    suspendDeviceStatusRefresh: !0,
                    voiceState: `idle`,
                  })
              : (_ = { ...o, slots: m });
            let v = Je(_);
            v !== i && ((i = v), (a = _), c || ((c = !0), l()));
          }),
          d = y((e, t) => {
            let { clientThreadId: n, conversationId: i } = t;
            Ye(r, n, i);
          });
        return () => {
          ((e = !1), (a = null), u(), d());
        };
      }),
      (_ = [n, r]),
      (t[9] = n),
      (t[10] = r),
      (t[11] = g),
      (t[12] = _))
    : ((g = t[11]), (_ = t[12])),
    (0, Q.useEffect)(g, _));
  let v;
  return (
    t[13] === i
      ? (v = t[14])
      : ((v =
          i === `connected`
            ? (0, Sn.jsx)(tn, { miniGameRearmRequiredRef: l })
            : null),
        (t[13] = i),
        (t[14] = v)),
    v
  );
}
function Qt(e) {
  return e.threadKey;
}
function $t(e, t) {
  (N(e, t),
    (t.status === `detected` || t.status === `connected`) && Re(e, t.model));
}
function en(e, t, n) {
  return (t === `manageTasks` &&
    !e.get(g, { name: `automations.local` }).isCapable &&
    !e.get(g, { name: `automations.cloud` }).isCapable) ||
    (W(t)?.requiredAccess != null && !e.get(p))
    ? !1
    : Ce(t, n);
}
function tn(e) {
  let t = (0, xn.c)(75),
    { miniGameRearmRequiredRef: n } = e,
    r = oe(a),
    o = se(),
    s;
  t[0] === o.pathname
    ? (s = t[1])
    : ((s = o.pathname.startsWith(`/settings/codex-micro`)),
      (t[0] = o.pathname),
      (t[1] = s));
  let c = s,
    l = ie(),
    u = ge(),
    d = ke(),
    p = ae(T.agentSource),
    m = ae(T.layout),
    h = me(Fe),
    g = me(tt),
    _;
  t[2] === m ? (_ = t[3]) : ((_ = Be(m)), (t[2] = m), (t[3] = _));
  let v = _,
    y = be() && v.voiceButtonMode === `realtime` ? `realtime` : `push-to-talk`,
    te = h && y === `realtime`,
    ne;
  t[4] !== c || t[5] !== te
    ? ((ne = { enabled: te, isCodexMicroSettings: c }),
      (t[4] = c),
      (t[5] = te),
      (t[6] = ne))
    : (ne = t[6]);
  let { handleGesture: b } = bt(ne),
    re;
  t[7] !== p ||
  t[8] !== g ||
  t[9] !== v.analogStick ||
  t[10] !== v.encoder ||
  t[11] !== v.encoderMode ||
  t[12] !== v.slots
    ? ((re =
        Object.values(v.slots).some(cn) ||
        Object.values(v.analogStick).some(sn) ||
        (v.encoderMode === `custom` && Object.values(v.encoder).some(on)) ||
        (p === `custom` && Object.values(g ?? Xe).some(an))),
      (t[7] = p),
      (t[8] = g),
      (t[9] = v.analogStick),
      (t[10] = v.encoder),
      (t[11] = v.encoderMode),
      (t[12] = v.slots),
      (t[13] = re))
    : (re = t[13]);
  let x = re,
    S;
  t[14] === x ? (S = t[15]) : ((S = { enabled: x }), (t[14] = x), (t[15] = S));
  let { skills: C } = Ne(void 0, void 0, S),
    w = (0, Q.useRef)(null),
    E = (0, Q.useRef)(ct),
    ue;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = new Set()), (t[16] = ue))
    : (ue = t[16]);
  let D = (0, Q.useRef)(ue),
    O = (0, Q.useRef)(J),
    k = (0, Q.useRef)(null),
    pe = (0, Q.useRef)(y),
    A = (0, Q.useRef)(null),
    M = (0, Q.useRef)(null),
    N = (0, Q.useRef)(null),
    P = (0, Q.useRef)(!1),
    F = (0, Q.useRef)(null),
    I = (0, Q.useRef)(null),
    L;
  t[17] === r
    ? (L = t[18])
    : ((L = function () {
        return ((I.current ??= new Jt((e) => r.set(qt, e), rn)), I.current);
      }),
      (t[17] = r),
      (t[18] = L));
  let R = L,
    xe;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((xe = function () {
        F.current != null &&
          (globalThis.clearTimeout(F.current), (F.current = null));
      }),
      (t[19] = xe))
    : (xe = t[19]);
  let Se = xe,
    z;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = function () {
        (Se(),
          (F.current = globalThis.setTimeout(() => {
            F.current = null;
            let e = mn();
            e != null && hn(e) && Y(`Escape`, e);
          }, Tn)));
      }),
      (t[20] = z))
    : (z = t[20]);
  let we = z,
    B;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = function (e) {
        let t = globalThis.performance.now(),
          n = kt(O.current, e, t);
        ((O.current = n.state),
          k.current != null &&
            (globalThis.clearTimeout(k.current), (k.current = null)),
          ln(n.action));
        let r = n.timeoutAt;
        r != null &&
          (k.current = globalThis.setTimeout(
            () => {
              k.current = null;
              let e = kt(O.current, `timeout`, r);
              ((O.current = e.state), ln(e.action));
            },
            Math.max(0, r - t),
          ));
      }),
      (t[21] = B))
    : (B = t[21]);
  let Oe = B,
    V;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = function () {
        for (let e of D.current) globalThis.clearTimeout(e);
        D.current.clear();
      }),
      (t[22] = V))
    : (V = t[22]);
  let je = V,
    Me;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Me = function (e, t, n) {
        if (!t) return e() ? `triggered` : `unavailable`;
        let r = globalThis.setTimeout(() => {
          (D.current.delete(r), n(e() ? `triggered` : `unavailable`));
        }, wn);
        return (D.current.add(r), null);
      }),
      (t[23] = Me))
    : (Me = t[23]);
  let Ie = Me,
    Le;
  t[24] === C
    ? (Le = t[25])
    : ((Le = function (e) {
        let t = i(),
          n = C.find(
            (n) =>
              n.enabled &&
              n.name === e.skillName &&
              n.path === e.skillPath &&
              Pe(n, t),
          );
        return (
          n != null &&
          (ce.dispatchHostMessage({
            type: `codex-micro-insert-skill-mention`,
            skill: de(n),
          }),
          !0)
        );
      }),
      (t[24] = C),
      (t[25] = Le));
  let H = Le,
    Re;
  t[26] !== H || t[27] !== c || t[28] !== r
    ? ((Re = function (e) {
        if (X() != null) return;
        let t = Ot(Be(j(r.get, T.layout)), e);
        if (t?.type === `skill`) {
          H(t);
          return;
        }
        t?.type === `command` &&
          !en(r, t.command, `codex_micro_encoder`) &&
          !c &&
          r.get(ee).warning((0, Sn.jsx)(gt, {}), {
            duration: 3,
            hasCloseButton: !1,
            id: `codex-micro-command-unavailable`,
          });
      }),
      (t[26] = H),
      (t[27] = c),
      (t[28] = r),
      (t[29] = Re))
    : (Re = t[29]);
  let U = Re,
    W;
  t[30] === r
    ? (W = t[31])
    : ((W = function (e, t) {
        (M.current != null && globalThis.clearTimeout(M.current),
          at(r, e, t),
          (M.current = globalThis.setTimeout(() => {
            ((M.current = null), it(r));
          }, 600)));
      }),
      (t[30] = r),
      (t[31] = W));
  let G = W,
    K;
  t[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = () => {
        (k.current != null &&
          (globalThis.clearTimeout(k.current), (k.current = null)),
          O.current.type !== `idle` &&
            O.current.type !== `suppressing-presses` &&
            ln(`stop`),
          (O.current = J));
      }),
      (t[32] = K))
    : (K = t[32]);
  let q = (0, Q.useEffectEvent)(K),
    Ve;
  t[33] !== q || t[34] !== y
    ? ((Ve = () => {
        pe.current !== y && ((pe.current = y), q());
      }),
      (t[33] = q),
      (t[34] = y),
      (t[35] = Ve))
    : (Ve = t[35]);
  let He;
  (t[36] === y ? (He = t[37]) : ((He = [y]), (t[36] = y), (t[37] = He)),
    (0, Q.useEffect)(Ve, He));
  let Ue;
  t[38] !== q || t[39] !== r
    ? ((Ue = () => {
        let e = () => {
            (A.current != null &&
              (globalThis.clearTimeout(A.current), (A.current = null)),
              M.current != null &&
                (globalThis.clearTimeout(M.current), (M.current = null)),
              N.current != null &&
                (globalThis.clearTimeout(N.current), (N.current = null)),
              (P.current = !1),
              Se(),
              I.current?.dispose(),
              (I.current = null),
              r.set(qt, null),
              je(),
              q(),
              (w.current = null),
              (E.current = ct),
              r.set(he, nn),
              rt(r));
          },
          t = r.watch((t) => {
            let { get: n } = t;
            n(Fe) || e();
          });
        return () => {
          (t(), e());
        };
      }),
      (t[38] = q),
      (t[39] = r),
      (t[40] = Ue))
    : (Ue = t[40]);
  let We;
  (t[41] === r ? (We = t[42]) : ((We = [r]), (t[41] = r), (t[42] = We)),
    (0, Q.useEffect)(Ue, We));
  let Ge;
  t[43] !== R ||
  t[44] !== b ||
  t[45] !== H ||
  t[46] !== c ||
  t[47] !== v ||
  t[48] !== l ||
  t[49] !== u ||
  t[50] !== U ||
  t[51] !== r ||
  t[52] !== d ||
  t[53] !== y
    ? ((Ge = (e) => {
        let { event: t } = e;
        Ee(r, t);
        let n = t.slot == null ? null : Ke(t.slot),
          i =
            n != null && j(r.get, T.agentSource) === `custom`
              ? (r.get(tt) ?? Xe)[n]
              : null,
          a = i != null && !(`threadKey` in i),
          o = r.get(ut);
        if (ht(o, t)) return;
        if (t.act === 1 && On.test(t.key) && !a) {
          let e = pn();
          if (e != null) {
            t.key === kn &&
              Y(
                `Escape`,
                (e.matches(An)
                  ? e
                      .closest(`[data-codex-composer-root]`)
                      ?.querySelector(`[data-codex-composer]`)
                  : null) ?? e,
              );
            return;
          }
        }
        t.act === 2 &&
          (t.key === `ENC_CW` || t.key === `ENC_CC`) &&
          (A.current != null && globalThis.clearTimeout(A.current),
          (A.current = globalThis.setTimeout(() => {
            (ve(r), (A.current = null));
          }, 180)));
        let s = Dt(t);
        if (s != null) {
          if (v.encoderMode === `custom`) {
            U(t.key === `ENC_CW` ? `right` : `left`);
            return;
          }
          if (v.encoderMode === `reasoning`) {
            if (X() != null) return;
            let e = Ae();
            if (
              e == null ||
              R().getActivationTarget(e.root, e.composerId, `reasoning`) == null
            )
              return;
            (Ce(
              s === `ArrowUp`
                ? `composer.decreaseReasoningEffort`
                : `composer.increaseReasoningEffort`,
              `codex_micro_encoder`,
            ),
              mn() != null && we());
            return;
          }
          if (v.encoderMode === `conversation-scroll`) {
            fn(s);
            return;
          }
          let e = pn();
          if (e != null) {
            Y(s, e);
            return;
          }
          if (X() != null) return;
          let n = yn();
          if (n != null) {
            un(s, n);
            return;
          }
          let r = Ae();
          r != null &&
            R().move(
              r.root,
              s === `ArrowDown` ? `next` : `previous`,
              r.composerId,
            );
          return;
        }
        let p = Et(t, v, i);
        if (p?.type === `encoder-press`) {
          if (N.current != null || P.current) return;
          N.current = globalThis.setTimeout(() => {
            if (
              ((N.current = null),
              (P.current = !0),
              I.current?.clearHighlight(),
              Be(j(r.get, T.layout)).encoderMode === `custom`)
            ) {
              U(`longPress`);
              return;
            }
            l(`/settings/codex-micro`);
          }, En);
          return;
        }
        if (p?.type === `encoder-release`) {
          if (P.current) {
            P.current = !1;
            return;
          }
          if (N.current == null) return;
          if (
            (globalThis.clearTimeout(N.current),
            (N.current = null),
            v.encoderMode === `custom`)
          ) {
            U(`click`);
            return;
          }
          if (v.encoderMode === `conversation-scroll`) {
            fn(`bottom`);
            return;
          }
          let e = pn();
          if (e != null) {
            let t = mn();
            if (v.encoderMode === `reasoning` && t != null && hn(t)) {
              let e = _n(t);
              if (e != null) {
                (Se(), e.focus(), Y(`Enter`, e));
                return;
              }
            }
            let n =
              v.encoderMode === `reasoning` &&
              t != null &&
              gn(t) &&
              e !== t &&
              e.matches(`[role="menu"][data-state="open"]`);
            (Y(`Enter`, e),
              n &&
                globalThis.queueMicrotask(() => {
                  e.isConnected && Y(`ArrowLeft`, e);
                }),
              v.encoderMode === `reasoning` && t != null && gn(t) && we());
            return;
          }
          let t = X();
          if (t != null) {
            Y(`Enter`, t);
            return;
          }
          let n = yn();
          if (n != null) {
            un(`Enter`, n);
            return;
          }
          let r = Ae(),
            i =
              r == null
                ? null
                : (R().getActivationTarget(
                    r.root,
                    r.composerId,
                    v.encoderMode === `reasoning` ? `reasoning` : void 0,
                  ) ?? null);
          if (i != null) {
            (v.encoderMode !== `reasoning` && i.focus(),
              i.dataset.composerNavigationTarget === `add-context`
                ? i.click()
                : Y(`Enter`, i),
              v.encoderMode === `reasoning` && we());
            return;
          }
          Y(`Enter`);
          return;
        }
        if (
          p?.type === `command` &&
          !(i != null && `commandId` in i && ze(i.commandId) != null)
        ) {
          !en(r, p.command, `codex_micro_hid`) &&
            !c &&
            r.get(ee).warning((0, Sn.jsx)(gt, {}), {
              duration: 3,
              hasCloseButton: !1,
              id: `codex-micro-command-unavailable`,
            });
          return;
        }
        if (p?.type === `external-url`) {
          De({ href: p.url, initiator: `open_in_browser_bridge` });
          return;
        }
        if (p?.type === `composer-text`) {
          ce.dispatchHostMessage({
            type: `codex-micro-insert-composer-text`,
            text: p.text,
          });
          return;
        }
        if (p?.type === `skill`) {
          H(p);
          return;
        }
        if (
          p?.type === `push-to-talk-press` ||
          p?.type === `push-to-talk-release`
        ) {
          let e = p.type === `push-to-talk-press` ? `press` : `release`;
          y === `realtime` ? b(e) : Oe(e);
          return;
        }
        if (t.act !== 1 || t.slot == null) return;
        let m = le(t.threadKey);
        if (m == null) {
          t.threadKey == null &&
            j(r.get, T.agentSource) === `custom` &&
            n != null &&
            i == null &&
            $e(r, n, r.get(f, Dn)) &&
            d();
          return;
        }
        (t.slot != null && Ze(r, t.slot, m.key), Te(r, m.key, u, l));
      }),
      (t[43] = R),
      (t[44] = b),
      (t[45] = H),
      (t[46] = c),
      (t[47] = v),
      (t[48] = l),
      (t[49] = u),
      (t[50] = U),
      (t[51] = r),
      (t[52] = d),
      (t[53] = y),
      (t[54] = Ge))
    : (Ge = t[54]);
  let qe;
  (t[55] !== b ||
  t[56] !== c ||
  t[57] !== v ||
  t[58] !== l ||
  t[59] !== u ||
  t[60] !== r ||
  t[61] !== C ||
  t[62] !== d ||
  t[63] !== y
    ? ((qe = [b, c, v, l, u, r, C, d, y]),
      (t[55] = b),
      (t[56] = c),
      (t[57] = v),
      (t[58] = l),
      (t[59] = u),
      (t[60] = r),
      (t[61] = C),
      (t[62] = d),
      (t[63] = y),
      (t[64] = qe))
    : (qe = t[64]),
    fe(`codex-micro-hid-event`, Ge, qe));
  let Je;
  t[65] !== H ||
  t[66] !== v.analogStick ||
  t[67] !== n ||
  t[68] !== r ||
  t[69] !== G
    ? ((Je = (e) => {
        let { event: t } = e;
        _e(r, t);
        let i = w.current,
          a = r.get(ye),
          o = ft();
        if (r.get(ut) != null) {
          ((n.current = !0), (E.current = ct), (w.current = null));
          return;
        }
        if (n.current) {
          ((w.current = null), t.distance <= 0.1 && (n.current = !1));
          return;
        }
        if (o != null && !a) {
          let e = lt(E.current, t, globalThis.performance.now());
          if (((E.current = e.state), e.activated)) {
            (je(),
              (n.current = !0),
              (w.current = null),
              mt(r),
              r.set(ut, { composerId: o, game: dt() }),
              G(t, 1));
            return;
          }
          if (e.captured) {
            (je(), (w.current = null), G(t, e.progress));
            return;
          }
        } else E.current = ct;
        let s = At(t, i, v.analogStick, a);
        w.current = s.activeDirection;
        let c = function (e) {
            (M.current != null &&
              (globalThis.clearTimeout(M.current), (M.current = null)),
              nt(r, {
                activeDirection: s.activeDirection,
                enabled: !a,
                event: t,
                executionStatus: e,
                mapping: v.analogStick,
                previousActiveDirection: i,
              }).visible &&
                (M.current = globalThis.setTimeout(() => {
                  ((M.current = null), (w.current = null), it(r));
                }, 600)));
          },
          l = !1,
          u = null;
        if (s.action?.type === `command`) {
          let e = s.action.command;
          ((u = Ie(() => en(r, e, `codex_micro_joystick`), o != null, c)),
            (l = u == null));
        } else if (s.action?.type === `skill`) {
          let e = s.action;
          ((u = Ie(() => H(e), o != null, c)), (l = u == null));
        }
        l || c(u);
      }),
      (t[65] = H),
      (t[66] = v.analogStick),
      (t[67] = n),
      (t[68] = r),
      (t[69] = G),
      (t[70] = Je))
    : (Je = t[70]);
  let Ye;
  return (
    t[71] !== v.analogStick || t[72] !== r || t[73] !== C
      ? ((Ye = [v.analogStick, r, C]),
        (t[71] = v.analogStick),
        (t[72] = r),
        (t[73] = C),
        (t[74] = Ye))
      : (Ye = t[74]),
    fe(`codex-micro-joystick-event`, Je, Ye),
    null
  );
}
function nn(e) {
  return {
    ...e,
    joystick: { angle: 0, distance: 0 },
    knobPulse: null,
    pressedKeys: [],
  };
}
function rn() {
  return pn() != null;
}
function an(e) {
  return e != null && `type` in e && e.type === `skill`;
}
function on(e) {
  return e?.type === `skill`;
}
function sn(e) {
  return e?.type === `skill`;
}
function cn(e) {
  return e.action?.type === `skill`;
}
function ln(e) {
  e != null &&
    ce.dispatchHostMessage({
      type:
        e === `start`
          ? `codex-micro-push-to-talk-start`
          : `codex-micro-push-to-talk-stop`,
    });
}
function Y(e, t = window) {
  let n = document.activeElement;
  (n != null && (!(t instanceof Element) || t.contains(n))
    ? n
    : t
  ).dispatchEvent(
    new KeyboardEvent(`keydown`, {
      bubbles: !0,
      cancelable: !0,
      code: H,
      key: e,
    }),
  );
}
function un(e, t) {
  if (t.hasAttribute(`data-codex-composer-request-navigation`)) {
    Y(e, t);
    return;
  }
  t.hasAttribute(`data-codex-approval-surface`) && dn(e, t);
}
function dn(e, t) {
  let n = bn(t);
  if (n.length === 0) return;
  let r = document.activeElement,
    i =
      r instanceof HTMLButtonElement && t.contains(r)
        ? n.indexOf(r)
        : n.length - 1,
    a = i >= 0 ? i : n.length - 1;
  if (e === `Enter`) {
    n[a]?.click();
    return;
  }
  n[(a + (e === `ArrowDown` ? 1 : -1) + n.length) % n.length]?.focus();
}
function fn(e) {
  if (X() != null) return;
  let t = Z(`[data-app-shell-right-panel-full-width="true"]`) != null,
    n;
  if (
    ((n = t
      ? Array.from(
          Z(`[data-app-shell-focus-area="right-panel"]`)?.querySelectorAll(
            `${O.reviewScroll}, .cm-scroller, .overflow-auto, .overflow-y-auto, .overflow-scroll, .overflow-y-scroll`,
          ) ?? [],
        ).find((e) => e.scrollHeight > e.clientHeight)
      : (Ae()?.root.closest(O.timelineScroll) ?? Z(O.timelineScroll))),
    n == null)
  )
    return;
  if (e === `bottom`) {
    t ? (n.scrollTop = n.scrollHeight) : E(n, { type: `edge`, edge: `bottom` });
    return;
  }
  let r = e === `ArrowUp` ? -160 : Cn;
  (n.dispatchEvent(new WheelEvent(`wheel`, { bubbles: !0, deltaY: r })),
    t ? (n.scrollTop += r) : E(n, { type: `pixels`, y: r }));
}
function pn() {
  let e = document.activeElement?.closest(Nn);
  return e != null && e.closest($) == null ? e : Z(Nn);
}
function mn() {
  return (
    Array.from(
      document.querySelectorAll(`[role="menu"][data-state="open"]`),
    ).find(
      (e) =>
        e.closest($) == null &&
        e.querySelector(`[data-model-picker-view]`) != null,
    ) ?? null
  );
}
function hn(e) {
  return e.querySelector(`[data-model-picker-view="simple"]`) != null;
}
function gn(e) {
  return e.querySelector(`[data-model-picker-view="advanced"]`) != null;
}
function _n(e) {
  let t = e.querySelector(jn);
  return t == null || t.dataset.interactive === `false` || vn(t) ? null : t;
}
function vn(e) {
  return e.closest(Mn) != null;
}
function yn() {
  return Z(Fn);
}
function bn(e) {
  return Array.from(e.querySelectorAll(In)).filter(
    (e) => e.closest(`[hidden],[aria-hidden='true'],[inert],${$}`) == null,
  );
}
function X() {
  return Z(Pn);
}
function Z(e) {
  return document.querySelector(`:is(${e}):not(${$} *)`);
}
var xn, Q, Sn, Cn, wn, Tn, En, Dn, On, kn, An, jn, $, Mn, Nn, Pn, Fn, In;
function Ln() {
  return (Ln = e(() => {
    ((xn = D()),
      S(),
      pe(),
      (Q = b()),
      v(),
      ue(),
      o(),
      s(),
      n(),
      z(),
      Le(),
      V(),
      te(),
      Me(),
      we(),
      m(),
      A(),
      M(),
      k(),
      Tt(),
      F(),
      re(),
      l(),
      h(),
      r(),
      c(),
      B(),
      je(),
      xe(),
      Nt(),
      Ue(),
      yt(),
      U(),
      qe(),
      Se(),
      Yt(),
      ot(),
      K(),
      pt(),
      Ge(),
      Ve(),
      Ie(),
      P(),
      Qe(),
      (Sn = x()),
      (Cn = 160),
      (wn = 220),
      (Tn = 1500),
      (En = 500),
      (Dn = C({ entrypoint: `home` })),
      (On = /^AG0[0-5]$/),
      (kn = `AG00`),
      (An = `[data-composer-navigation-target="add-context"][aria-expanded="true"]`),
      (jn = `[data-model-picker-view-toggle]`),
      ($ = `[data-app-shell-active-page="false"]`),
      (Mn = [
        `:disabled`,
        `[aria-disabled='true']`,
        `[data-disabled]`,
        `[hidden]`,
        `[aria-hidden='true']`,
        `[inert]`,
      ].join(`, `)),
      (Nn = [
        `[role="menu"][data-state="open"]`,
        `[role="listbox"][data-state="open"]`,
        An,
      ].join(`, `)),
      (Pn = `[role="dialog"][data-state="open"]`),
      (Fn = [
        `[data-codex-composer-request-navigation]`,
        `[data-codex-approval-surface]`,
      ].join(`, `)),
      (In = `button:not(:disabled):not([aria-haspopup='menu'])`));
  }))();
}
Ln();
export { Xt as CodexMicroBridge };
//# sourceMappingURL=codex-micro-bridge-f672ba5f3c4d.js.map
