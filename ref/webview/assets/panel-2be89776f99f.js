const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./usb-passkey-dialog-129d231a0aba.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  $un as n,
  Bdn as r,
  Bvt as i,
  FE as a,
  GCt as o,
  GJt as s,
  Gvt as c,
  Hcn as l,
  Hdn as u,
  IE as d,
  Igt as f,
  JCt as p,
  KJt as m,
  Ldn as h,
  ME as g,
  Ndn as _,
  Nin as v,
  Odn as y,
  Oin as b,
  PE as x,
  QCt as S,
  QJt as C,
  Qun as w,
  Rdn as T,
  Rin as E,
  Sdn as D,
  TE as O,
  Tdn as k,
  Ucn as A,
  Uv as j,
  Wv as M,
  ZCt as N,
  ZJt as P,
  _7t as F,
  _dn as I,
  cfn as L,
  ckt as ee,
  eA as R,
  eln as z,
  f7t as B,
  g7t as te,
  ikt as V,
  jdn as H,
  lkt as U,
  m7t as W,
  mkt as ne,
  qCt as re,
  qKt as ie,
  sfn as G,
  udn as K,
  wE as ae,
  y7t as oe,
  zgt as se,
} from "./app-shared-122c56612a72.js";
import {
  D2 as ce,
  Fhn as le,
  Ihn as ue,
  O2 as de,
  am as fe,
  cm as pe,
  om as me,
  sm as he,
} from "./app-initial-69cd8dbddec5.js";
import { c as ge, l as _e } from "./aeon-appearance-colors-d82b123297e8.js";
import { i as ve, n as ye, r as be, t as xe } from "./src-51803043763e.js";
import {
  a as Se,
  c as Ce,
  i as we,
  l as Te,
  n as Ee,
  o as De,
  r as Oe,
  s as q,
} from "./blue-hour-8c830a78236d.js";
var J, ke;
function Ae() {
  return (Ae = e(() => {
    (K(),
      (J = T({
        request_id: u(),
        operation: I([`registration`, `authentication`]),
        origin: u(),
        relying_party_id: u(),
        user_name: u().nullable().optional(),
        options: r(u(), H()),
      })),
      (ke = y(`type`, [
        T({ id: u(), type: _(`connect-key`) }),
        T({ id: u(), type: _(`touch-key`) }),
        T({
          id: u(),
          type: _(`enter-pin`),
          incorrect: k(),
          retries: h().optional(),
        }),
        T({
          id: u(),
          type: _(`select-account`),
          accounts: D(
            T({
              id: u(),
              userName: u().optional(),
              displayName: u().optional(),
            }),
          ),
        }),
        T({
          id: u(),
          type: _(`error`),
          code: I([
            `device-unavailable`,
            `pin-blocked`,
            `pin-not-set`,
            `no-credentials`,
            `unsupported`,
            `timeout`,
            `error`,
          ]),
        }),
      ])),
      y(`type`, [
        T({ promptId: u(), type: _(`enter-pin`), pin: u() }),
        T({ promptId: u(), type: _(`select-account`), accountId: u() }),
      ]));
  }))();
}
var je, Me;
function Ne() {
  return (Ne = e(() => {
    (Ae(),
      K(),
      (je = y(`event`, [
        T({ event: _(`browser/webauthn/request`), request: J }),
        T({ event: _(`browser/webauthn/resolved`), request_id: u() }),
        T({ event: _(`browser/webauthn/error`), request_id: u().optional() }),
      ])),
      (Me = class {
        service;
        channel;
        isControlActive;
        onPromptChange;
        onSettled;
        #e = null;
        #t = !1;
        constructor(e, t, n, r, i) {
          ((this.service = e),
            (this.channel = t),
            (this.isControlActive = n),
            (this.onPromptChange = r),
            (this.onSettled = i),
            this.#a({ event: `browser/webauthn/subscribe` }));
        }
        get isPromptOpen() {
          return this.#e != null;
        }
        handleMessage(e) {
          if (this.#t) return;
          let t = je.safeParse(e);
          if (!t.success) return;
          if (t.data.event !== `browser/webauthn/request`) {
            (t.data.request_id == null ||
              t.data.request_id === this.#e?.requestId) &&
              this.cancel(!1);
            return;
          }
          let n = t.data.request;
          if (this.#e?.requestId === n.request_id) return;
          if (!this.isControlActive() || this.#e != null) {
            this.#i(n.request_id);
            return;
          }
          let r = { requestId: n.request_id, operation: null, promptId: null };
          ((this.#e = r),
            this.onPromptChange({ details: null, prompt: null }),
            this.#n(n, r));
        }
        async respond(e) {
          let t = this.#e;
          if (
            t?.operation != null &&
            t.promptId === e.promptId &&
            this.isControlActive()
          ) {
            t.promptId = null;
            try {
              await t.operation.respond(e);
            } catch {
              this.#e === t && this.cancel();
            }
          }
        }
        cancel(e = !0) {
          let t = this.#e;
          t != null &&
            ((this.#e = null),
            this.onPromptChange(null),
            t.operation != null && t.operation.cancel().catch(() => {}),
            e && this.#i(t.requestId));
        }
        dispose() {
          ((this.#t = !0), this.cancel(!1));
        }
        async #n(e, t) {
          try {
            try {
              var n = ie();
              let r = n.u(await this.service.start(e));
              if (this.#e !== t) {
                await r.cancel();
                return;
              }
              t.operation = r;
              let i = n.u(await r.requestDetails());
              if (this.#e !== t) return;
              (this.onPromptChange({ details: i, prompt: null }),
                this.#r(i, t, r));
              let a = n.u(await r.result());
              if (this.#e !== t) return;
              a == null || !this.isControlActive()
                ? this.#i(e.request_id)
                : this.#a({
                    event: `browser/webauthn/response`,
                    request_id: e.request_id,
                    approved: !0,
                    response: a,
                  });
            } catch (e) {
              n.e = e;
            } finally {
              n.d();
            }
          } catch {
            this.#e === t && this.#i(e.request_id);
          } finally {
            this.#e === t &&
              ((this.#e = null), this.onPromptChange(null), this.onSettled());
          }
        }
        async #r(e, t, n) {
          try {
            for (; this.#e === t; )
              try {
                var r = ie();
                let i = r.u(await n.nextPrompt());
                if (this.#e !== t || i == null) return;
                if (!this.isControlActive()) {
                  this.cancel();
                  return;
                }
                let a = ke.parse(i);
                ((t.promptId = a.id),
                  this.onPromptChange({ details: e, prompt: a }));
              } catch (e) {
                r.e = e;
              } finally {
                r.d();
              }
          } catch {
            this.#e === t && this.cancel();
          }
        }
        #i(e) {
          this.#a({
            event: `browser/webauthn/response`,
            request_id: e,
            approved: !1,
          });
        }
        #a(e) {
          if (!this.#t)
            try {
              this.channel.send(JSON.stringify(e));
            } catch {
              this.dispose();
            }
        }
      }));
  }))();
}
function Pe(e) {
  let n = (0, Fe.c)(77),
    {
      aeonId: r,
      authenticatedUserId: a,
      conversationId: o,
      environmentId: c,
      frameKey: u,
      handoff: d,
      isControlActivated: f,
      onConnectionStateChange: p,
      onControlModeChange: m,
      onVideoAspectRatioChange: h,
      variant: g,
    } = e,
    _ = W(s),
    v = te(fe, o),
    y = E(),
    { accountId: b, userId: x, conversationId: S } = u,
    C = te(Oe, u),
    w = (0, Y.useRef)(null),
    T = (0, Y.useRef)(-1 / 0),
    D = (0, Y.useRef)(null),
    O = (0, Y.useRef)(null),
    k = (0, Y.useRef)(null),
    [A, j] = (0, Y.useState)(null),
    M = (0, Y.useRef)(!1),
    N = (0, Y.useRef)(!1),
    P = (0, Y.useRef)(!1),
    F = (0, Y.useRef)(!1),
    I = (0, Y.useRef)(null),
    L;
  n[0] !== S || n[1] !== o || n[2] !== v.handoff$ || n[3] !== _
    ? ((L = () => {
        let e = _.get(v.handoff$);
        return (e?.connectionThreadId ?? o) === S ? e : void 0;
      }),
      (n[0] = S),
      (n[1] = o),
      (n[2] = v.handoff$),
      (n[3] = _),
      (n[4] = L))
    : (L = n[4]);
  let ee = (0, Y.useEffectEvent)(L),
    R;
  n[5] === f
    ? (R = n[6])
    : ((R = () => {
        ((N.current = f), (P.current = f));
      }),
      (n[5] = f),
      (n[6] = R));
  let z = (0, Y.useEffectEvent)(R),
    B;
  n[7] !== c || n[8] !== p || n[9] !== _ || n[10] !== C
    ? ((B = (e) => {
        (_.set(C, e === `streaming` ? c : null), p(e));
      }),
      (n[7] = c),
      (n[8] = p),
      (n[9] = _),
      (n[10] = C),
      (n[11] = B))
    : (B = n[11]);
  let V = (0, Y.useEffectEvent)(B),
    H;
  n[12] === m ? (H = n[13]) : ((H = (e) => m(e)), (n[12] = m), (n[13] = H));
  let U = (0, Y.useEffectEvent)(H),
    ne;
  n[14] === ee
    ? (ne = n[15])
    : ((ne = () => {
        I.current?.(ee());
      }),
      (n[14] = ee),
      (n[15] = ne));
  let re = d?.requestId,
    ie = d?.threadId,
    G = d?.tabId,
    K;
  (n[16] !== re || n[17] !== ie || n[18] !== G
    ? ((K = [re, ie, G]), (n[16] = re), (n[17] = ie), (n[18] = G), (n[19] = K))
    : (K = n[19]),
    (0, Y.useLayoutEffect)(ne, K));
  let ae, oe;
  (n[20] !== b || n[21] !== S || n[22] !== c || n[23] !== _ || n[24] !== x
    ? ((ae = () => {
        let e = w.current;
        return () => {
          e != null &&
            Se(_, { accountId: b, userId: x, conversationId: S }, c, e);
        };
      }),
      (oe = [_, b, x, S, c]),
      (n[20] = b),
      (n[21] = S),
      (n[22] = c),
      (n[23] = _),
      (n[24] = x),
      (n[25] = ae),
      (n[26] = oe))
    : ((ae = n[25]), (oe = n[26])),
    (0, Y.useLayoutEffect)(ae, oe));
  let se;
  n[27] !== b ||
  n[28] !== r ||
  n[29] !== a ||
  n[30] !== S ||
  n[31] !== c ||
  n[32] !== ee ||
  n[33] !== V ||
  n[34] !== U ||
  n[35] !== v ||
  n[36] !== z ||
  n[37] !== _ ||
  n[38] !== C
    ? ((se = () => {
        let e = w.current;
        if (e == null) return;
        (_.set(C, null), z());
        let n = new he(_, S, c);
        O.current = n;
        let o = !1,
          s = new AbortController(),
          l = !1,
          u = !1,
          d = !1,
          f = !1,
          p = !1,
          m = null,
          h,
          g,
          y,
          x,
          T = null,
          E = null,
          A = () => {
            if (!(o || p || !l || !u || d || m == null)) {
              n.ready();
              try {
                (m.send(
                  JSON.stringify({
                    client: `codex`,
                    event: `browser/client_outcome`,
                    outcome: `success`,
                    reason: `video_playing`,
                  }),
                ),
                  (d = !0));
              } catch {}
            }
          },
          L = () => {
            !p && l && u && (n.milestone(`video_playing`), V(`streaming`));
          },
          R = () => {
            ((u = !0), L(), A());
          },
          B = (e) => {
            if (
              (o || n.failed(e),
              (p = !0),
              (P.current = !1),
              (M.current = !1),
              (N.current = !1),
              k.current?.cancel(),
              W.setKeyEventSource(null),
              W.setMouseEventSource(null),
              o || f || m == null)
            )
              return !1;
            try {
              return (
                m.send(
                  JSON.stringify({
                    client: `codex`,
                    event: `browser/client_outcome`,
                    outcome: `error`,
                    reason: e,
                  }),
                ),
                (f = !0),
                !0
              );
            } catch {
              return !1;
            }
          },
          te = () => {
            if (!f) {
              W.disconnect();
              return;
            }
            E = setTimeout(() => {
              o || W.disconnect();
            }, Re);
          },
          H = () => {
            o || (V(`error`), B(`video_error`), te());
          };
        (e.addEventListener(`playing`, R), e.addEventListener(`error`, H));
        let W = new ve(``, null, async (e, t) => {
          let { body: c } = t;
          if (o || p)
            throw new DOMException(
              `Remote desktop connection closed`,
              `AbortError`,
            );
          let l = await i.postResponse(`/tbo/{tbo_id}/computer/sessions`, {
            requestBody: c,
            contentType: `application/sdp`,
            parameters: { path: { tbo_id: r }, query: { thread_id: S } },
            expectedIdentity: { accountId: b, userId: a },
            signal: s.signal,
            retry: !1,
          });
          return (n.sessionCreated(l.headers.get(`x-request-id`)), l);
        });
        D.current = W;
        let ne = () => {
            n.controlCancelled();
            let e = N.current;
            ((N.current = !1),
              (P.current = !1),
              k.current?.cancel(),
              e &&
                (W.setKeyEventSource(null),
                W.setMouseEventSource(null),
                W.setMode(be.OBSERVE),
                o || U(!1)));
          },
          re = () => {
            k.current?.isPromptOpen || ne();
          };
        (e.addEventListener(`blur`, re), window.addEventListener(`blur`, ne));
        let ie = () => {
            if (
              !(
                o ||
                p ||
                m == null ||
                g != null ||
                h == null ||
                h.requestId === y
              )
            ) {
              ((g = h), (x = g.requestId));
              try {
                m.send(
                  JSON.stringify({
                    event: `browser/handoff`,
                    conversation_id: g.threadId,
                    tab_id: g.tabId,
                  }),
                );
              } catch {
                ((y = g.requestId),
                  n.handoffCompleted(y, `error`),
                  (g = void 0),
                  T != null && clearTimeout(T));
              }
            }
          },
          G = (e) => {
            (n.handoffRequested(e?.requestId),
              (h = e),
              T != null &&
                (e != null || g == null) &&
                (clearTimeout(T), (T = null)),
              e != null &&
                (k.current?.cancel(),
                m != null &&
                  (T = setTimeout(() => {
                    o || n.handoffCompleted(e.requestId, `timeout`);
                  }, ze)),
                ie()));
          };
        I.current = G;
        let K = () => {
          P.current &&
            M.current &&
            ((P.current = !1), (F.current = !0), W.setMode(be.CONTROL));
        };
        return (
          W.addEventListener(ye.STREAMING, (t) => {
            o || ((e.srcObject = t), (l = !0), L(), A());
          }),
          W.addEventListener(ye.DATA_OPENED, (r) => {
            if (o) return;
            ((m = r),
              (M.current = !0),
              n.milestone(`data_opened`),
              k.current?.dispose(),
              (k.current = null));
            let i = t?.localWebAuthn;
            (i != null &&
              (k.current = new Me(
                i,
                r,
                () =>
                  !o &&
                  !p &&
                  g == null &&
                  N.current &&
                  M.current &&
                  W.mode === be.CONTROL,
                (t) => {
                  j(t);
                  let n =
                    t == null &&
                    !o &&
                    !p &&
                    N.current &&
                    M.current &&
                    W.mode === be.CONTROL;
                  (W.setKeyEventSource(n ? e : null),
                    W.setMouseEventSource(n ? e : null));
                },
                () => {
                  N.current && e.focus({ preventScroll: !0 });
                },
              )),
              G(ee()),
              A(),
              K());
          }),
          W.addEventListener(ye.DATA_CLOSED, () => {
            o ||
              (n.failed(`data_channel_closed`),
              (m = null),
              k.current?.dispose(),
              (k.current = null),
              (p = !0),
              (M.current = !1),
              (N.current = !1),
              (P.current = !1),
              W.setKeyEventSource(null),
              W.setMouseEventSource(null),
              V(`error`),
              U(!1));
          }),
          W.addEventListener(ye.MESSAGE, (e) => {
            o ||
              (k.current?.handleMessage(e),
              (e.event === `browser/handoff/ready` ||
                e.event === `browser/handoff/error`) &&
                g != null &&
                ((y = g.requestId),
                n.handoffCompleted(
                  y,
                  e.event === `browser/handoff/ready` ? `success` : `error`,
                ),
                (g = void 0),
                T != null &&
                  (h == null || h.requestId === y) &&
                  (clearTimeout(T), (T = null)),
                h?.requestId !== y && ie()),
              e.event === `browser/client_outcome/ack` &&
                E != null &&
                (clearTimeout(E), (E = null), W.disconnect()));
          }),
          W.addEventListener(ye.MODE_CHANGE, (t) => {
            if (o) return;
            t === `observe` && (F.current = !1);
            let r = t === `control` && N.current && M.current;
            (r && n.controlAcknowledged(), r || k.current?.cancel());
            let i = r && !k.current?.isPromptOpen;
            (W.setKeyEventSource(i ? e : null),
              W.setMouseEventSource(i ? e : null),
              i && e.focus({ preventScroll: !0 }),
              U(r),
              t === `control` && !r && W.setMode(be.OBSERVE));
          }),
          W.addEventListener(ye.ERROR, () => {
            o || (V(`error`), B(`connection_error`), te());
          }),
          G(ee()),
          W.connect(Le)
            .then(() => {
              (o || p) && W.disconnect();
            })
            .catch(() => {
              if (o) {
                W.disconnect();
                return;
              }
              (V(`error`), B(`connection_error`), te());
            }),
          () => {
            (n.close(),
              (O.current = null),
              (o = !0),
              x != null && v.clearHandoff(x),
              _.set(C, null),
              k.current?.dispose(),
              (k.current = null),
              ne(),
              e.removeEventListener(`blur`, re),
              window.removeEventListener(`blur`, ne),
              s.abort(),
              e.removeEventListener(`playing`, R),
              e.removeEventListener(`error`, H),
              E != null && clearTimeout(E),
              T != null && clearTimeout(T),
              (m = null),
              (M.current = !1),
              (N.current = !1),
              (P.current = !1),
              (F.current = !1),
              (I.current = null),
              (e.srcObject = null),
              W.setKeyEventSource(null),
              W.setMouseEventSource(null),
              W.disconnect(),
              (D.current = null));
          }
        );
      }),
      (n[27] = b),
      (n[28] = r),
      (n[29] = a),
      (n[30] = S),
      (n[31] = c),
      (n[32] = ee),
      (n[33] = V),
      (n[34] = U),
      (n[35] = v),
      (n[36] = z),
      (n[37] = _),
      (n[38] = C),
      (n[39] = se))
    : (se = n[39]);
  let ce;
  (n[40] !== b ||
  n[41] !== r ||
  n[42] !== a ||
  n[43] !== S ||
  n[44] !== c ||
  n[45] !== v ||
  n[46] !== _ ||
  n[47] !== C
    ? ((ce = [b, r, a, S, c, v, _, C]),
      (n[40] = b),
      (n[41] = r),
      (n[42] = a),
      (n[43] = S),
      (n[44] = c),
      (n[45] = v),
      (n[46] = _),
      (n[47] = C),
      (n[48] = ce))
    : (ce = n[48]),
    (0, Y.useEffect)(se, ce));
  let le;
  n[49] !== f || n[50] !== U
    ? ((le = () => {
        let e = N.current;
        ((N.current = f), (P.current = f), f || k.current?.cancel());
        let t = D.current;
        (f &&
          (O.current?.controlRequested(),
          w.current?.focus({ preventScroll: !0 })),
          f && M.current
            ? ((P.current = !1), (F.current = !0), t?.setMode(be.CONTROL))
            : !f &&
              e &&
              (O.current?.controlCancelled(),
              t?.setKeyEventSource(null),
              t?.setMouseEventSource(null),
              t?.setMode(be.OBSERVE),
              U(!1)));
      }),
      (n[49] = f),
      (n[50] = U),
      (n[51] = le))
    : (le = n[51]);
  let ue;
  (n[52] === f ? (ue = n[53]) : ((ue = [f]), (n[52] = f), (n[53] = ue)),
    (0, Y.useEffect)(le, ue));
  let de;
  n[54] === h
    ? (de = n[55])
    : ((de = (e) => {
        let { videoWidth: t, videoHeight: n } = e.currentTarget;
        t > 0 && n > 0 && h(t / n);
      }),
      (n[54] = h),
      (n[55] = de));
  let pe = de,
    me;
  n[56] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((me = (e) => {
        let t = D.current;
        if (
          !(
            (e.button !== 3 && e.button !== 4) ||
            !N.current ||
            !M.current ||
            k.current?.isPromptOpen ||
            t?.mode !== be.CONTROL
          ) &&
          (e.preventDefault(), e.stopPropagation(), e.type === `mousedown`)
        ) {
          let n = e.button === 3 ? 269025062 : 269025063;
          (t.sendData(`keydown`, { key: n }), t.sendData(`keyup`, { key: n }));
        }
      }),
      (n[56] = me))
    : (me = n[56]);
  let ge = me,
    _e;
  n[57] !== c || n[58] !== u || n[59] !== _
    ? ((_e = (e) => {
        let t = performance.now();
        e.currentTarget.readyState < 2 ||
          t - T.current < 5e3 ||
          ((T.current = t), Se(_, u, c, e.currentTarget));
      }),
      (n[57] = c),
      (n[58] = u),
      (n[59] = _),
      (n[60] = _e))
    : (_e = n[60]);
  let xe = _e,
    Ce;
  n[61] === y
    ? (Ce = n[62])
    : ((Ce = y.formatMessage({
        id: `restricted.aeon.computer.video`,
        defaultMessage: `Live computer`,
        description: `Accessible label for the live dot computer video.`,
      })),
      (n[61] = y),
      (n[62] = Ce));
  let we =
      g === `compact`
        ? `object-cover transition-none`
        : `object-contain transition-opacity duration-relaxed ease-enter motion-reduce:transition-none`,
    Te;
  n[63] === we
    ? (Te = n[64])
    : ((Te = l(`size-full focus-visible:outline-none`, we)),
      (n[63] = we),
      (n[64] = Te));
  let Ee = g === `compact` ? -1 : 0,
    De;
  n[65] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((De = (e) => {
        if (e.button === 3 || e.button === 4) {
          e.stopPropagation();
          return;
        }
        (e.currentTarget.focus(),
          N.current &&
            M.current &&
            !F.current &&
            ((F.current = !0), D.current?.setMode(be.CONTROL)));
      }),
      (n[65] = De))
    : (De = n[65]);
  let q;
  n[66] !== xe || n[67] !== pe || n[68] !== Ce || n[69] !== Te || n[70] !== Ee
    ? ((q = (0, Ie.jsx)(`video`, {
        ref: w,
        "aria-label": Ce,
        className: Te,
        autoPlay: !0,
        muted: !0,
        playsInline: !0,
        tabIndex: Ee,
        onLoadedMetadata: pe,
        onPlaying: xe,
        onTimeUpdate: xe,
        onResize: pe,
        onMouseDownCapture: ge,
        onMouseUpCapture: ge,
        onPointerDown: De,
      })),
      (n[66] = xe),
      (n[67] = pe),
      (n[68] = Ce),
      (n[69] = Te),
      (n[70] = Ee),
      (n[71] = q))
    : (q = n[71]);
  let J;
  n[72] === A
    ? (J = n[73])
    : ((J =
        A != null &&
        (0, Ie.jsx)(Be, {
          details: A.details,
          prompt: A.prompt,
          onRespond: async (e) => {
            await k.current?.respond(e);
          },
          onCancel: () => {
            k.current?.cancel();
          },
        })),
      (n[72] = A),
      (n[73] = J));
  let ke;
  return (
    n[74] !== q || n[75] !== J
      ? ((ke = (0, Ie.jsxs)(Ie.Fragment, { children: [q, J] })),
        (n[74] = q),
        (n[75] = J),
        (n[76] = ke))
      : (ke = n[76]),
    ke
  );
}
var Fe, Y, Ie, Le, Re, ze, Be;
function Ve() {
  return (Ve = e(() => {
    ((Fe = G()),
      xe(),
      A(),
      B(),
      (Y = L()),
      b(),
      c(),
      ae(),
      R(),
      m(),
      q(),
      we(),
      me(),
      pe(),
      Ne(),
      (Ie = z()),
      n(),
      (Le = 2e4),
      (Re = 1e3),
      (ze = 1e4),
      (Be = O(() =>
        w(
          () =>
            import(`./usb-passkey-dialog-129d231a0aba.js`).then(
              (e) => e.UsbPasskeyDialog,
            ),
          __vite__mapDeps([0, 1, 2, 3, 4, 5]),
          import.meta.url,
        ),
      )));
  }))();
}
var He,
  Ue,
  We,
  Ge,
  Ke,
  qe,
  Je,
  Ye,
  Xe,
  Ze,
  Qe,
  $e,
  et,
  tt,
  nt,
  rt,
  it,
  at,
  ot,
  X;
function st() {
  return (st = e(() => {
    ((He = `_panel_1qsav_2`),
      (Ue = `_floating_1qsav_2`),
      (We = `_floatingBackground_1qsav_2`),
      (Ge = `_visor_1qsav_2`),
      (Ke = `_visorBackground_1qsav_2`),
      (qe = `_visorWash_1qsav_2`),
      (Je = `_colorWash_1qsav_2`),
      (Ye = `_button_1qsav_2`),
      (Xe = `_loading_1qsav_2`),
      (Ze = `_peek_1qsav_2`),
      (Qe = `_avatar_1qsav_2`),
      ($e = `_dots_1qsav_2`),
      (et = `_requesting_1qsav_2`),
      (tt = `_revealLoading_1qsav_2`),
      (nt = `_status_1qsav_2`),
      (rt = `_hideControls_1qsav_2`),
      (it = `_rise_1qsav_2`),
      (at = `_swim_1qsav_2`),
      (ot = `_dot_1qsav_2`),
      (X = {
        panel: He,
        floating: Ue,
        floatingBackground: We,
        visor: Ge,
        visorBackground: Ke,
        visorWash: qe,
        colorWash: Je,
        button: Ye,
        loading: Xe,
        peek: Ze,
        avatar: Qe,
        dots: $e,
        requesting: et,
        revealLoading: tt,
        status: nt,
        hideControls: rt,
        rise: it,
        swim: at,
        dot: ot,
      }));
  }))();
}
function ct(e) {
  let t = (0, ut.c)(42),
    {
      conversationId: n,
      control: r,
      isTakingOver: i,
      orbitAvatar: a,
      orbitName: o,
    } = e,
    s = r?.state ?? `observing`,
    c = s === `requesting`,
    u = i ? X.visor : X.floating,
    d = c && X.requesting,
    f;
  t[0] !== u || t[1] !== d
    ? ((f = l(
        X.panel,
        `relative isolate flex max-w-full shrink-0 items-center gap-2 select-none`,
        u,
        d,
      )),
      (t[0] = u),
      (t[1] = d),
      (t[2] = f))
    : (f = t[2]);
  let p;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, Z.jsx)(`span`, {
        "aria-hidden": !0,
        className: X.floatingBackground,
      })),
      (t[3] = p))
    : (p = t[3]);
  let m;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, Z.jsx)(`span`, {
        "aria-hidden": !0,
        className: X.visorBackground,
        children: (0, Z.jsx)(`span`, { className: X.visorWash }),
      })),
      (t[4] = m))
    : (m = t[4]);
  let h;
  t[5] === c
    ? (h = t[6])
    : ((h =
        c &&
        (0, Z.jsx)(`span`, {
          className: `sr-only`,
          role: `status`,
          children: (0, Z.jsx)(v, {
            id: `restricted.aeon.computer.takingControl`,
            defaultMessage: `Taking control…`,
            description: `Status shown below the live computer while waiting for the user's request for mouse and keyboard control to be acknowledged.`,
          }),
        })),
      (t[5] = c),
      (t[6] = h));
  let g;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = l(X.status, `min-w-0 truncate`)), (t[7] = g))
    : (g = t[7]);
  let _;
  t[8] === s
    ? (_ = t[9])
    : ((_ =
        s === `controlling` &&
        (0, Z.jsx)(v, {
          id: `restricted.aeon.computer.humanControl`,
          defaultMessage: `You have control`,
          description: `Status shown below the live computer while the user has mouse and keyboard control.`,
        })),
      (t[8] = s),
      (t[9] = _));
  let y;
  t[10] !== o || t[11] !== s
    ? ((y =
        s !== `controlling` &&
        (ue(o)
          ? (0, Z.jsx)(v, {
              id: `restricted.aeon.computer.unnamedOrbitControl.brand.dot`,
              defaultMessage: `Your <b>dot</b> has control`,
              description: `Status shown while the dot assistant has computer control and its name has not loaded. dot is the untranslated term for the user's agent; the b tag makes it bold.`,
              values: { b: lt },
            })
          : (0, Z.jsx)(v, {
              id: `restricted.aeon.computer.orbitControl`,
              defaultMessage: `{orbitName} has control`,
              description: `Status below the live computer while the dot has mouse and keyboard control. The orbitName placeholder is the assistant's display name, shown in bold.`,
              values: { orbitName: (0, Z.jsx)(`strong`, { children: o }) },
            }))),
      (t[10] = o),
      (t[11] = s),
      (t[12] = y))
    : (y = t[12]);
  let b;
  t[13] !== c || t[14] !== _ || t[15] !== y
    ? ((b = (0, Z.jsxs)(`span`, {
        className: g,
        "aria-hidden": c,
        role: `status`,
        children: [_, y],
      })),
      (t[13] = c),
      (t[14] = _),
      (t[15] = y),
      (t[16] = b))
    : (b = t[16]);
  let x;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = l(
        X.button,
        `no-drag relative isolate flex min-w-0 max-w-full shrink-0 cursor-interaction items-center rounded-full bg-media-background/15 text-primary-solid whitespace-nowrap select-none before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-primary-solid focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 disabled:cursor-default disabled:opacity-40 aria-pressed:text-(color:--computer-control-foreground) aria-pressed:backdrop-blur-md aria-pressed:before:opacity-0 not-disabled:hover:before:bg-text/80 aria-pressed:not-disabled:hover:bg-media-background/30 aria-pressed:focus:bg-media-background/30`,
      )),
      (t[17] = x))
    : (x = t[17]);
  let S = r == null || c,
    C;
  t[18] === s
    ? (C = t[19])
    : ((C = (e) => {
        s !== `observing` && e.preventDefault();
      }),
      (t[18] = s),
      (t[19] = C));
  let w = r?.onToggle,
    T;
  t[20] === s
    ? (T = t[21])
    : ((T = (0, Z.jsx)(`span`, {
        className: `truncate`,
        children:
          s === `controlling`
            ? (0, Z.jsx)(v, {
                id: `restricted.aeon.computer.returnControl`,
                defaultMessage: `Return control`,
                description: `Button to stop the user's mouse and keyboard control and return control of the computer to the dot.`,
              })
            : (0, Z.jsx)(v, {
                id: `restricted.aeon.computer.takeOver`,
                defaultMessage: `Take over`,
                description: `Button to request mouse and keyboard control of the dot's computer.`,
              }),
      })),
      (t[20] = s),
      (t[21] = T));
  let E;
  t[22] !== i || t[23] !== S || t[24] !== C || t[25] !== w || t[26] !== T
    ? ((E = (0, Z.jsx)(`button`, {
        className: x,
        "aria-pressed": i,
        disabled: S,
        type: `button`,
        onPointerDown: C,
        onClick: w,
        children: T,
      })),
      (t[22] = i),
      (t[23] = S),
      (t[24] = C),
      (t[25] = w),
      (t[26] = T),
      (t[27] = E))
    : (E = t[27]);
  let D;
  t[28] !== n || t[29] !== c || t[30] !== a
    ? ((D = (0, Z.jsx)(`span`, {
        className: X.peek,
        children: (0, Z.jsx)(ce, {
          className: X.avatar,
          avatar: a,
          identity: n,
          animated: c,
        }),
      })),
      (t[28] = n),
      (t[29] = c),
      (t[30] = a),
      (t[31] = D))
    : (D = t[31]);
  let O;
  t[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, Z.jsxs)(`span`, {
        className: X.dots,
        children: [
          (0, Z.jsx)(`span`, {}),
          (0, Z.jsx)(`span`, {}),
          (0, Z.jsx)(`span`, {}),
        ],
      })),
      (t[32] = O))
    : (O = t[32]);
  let k;
  t[33] === D
    ? (k = t[34])
    : ((k = (0, Z.jsxs)(`span`, {
        "aria-hidden": !0,
        className: X.loading,
        children: [D, O],
      })),
      (t[33] = D),
      (t[34] = k));
  let A;
  return (
    t[35] !== c ||
    t[36] !== b ||
    t[37] !== E ||
    t[38] !== k ||
    t[39] !== f ||
    t[40] !== h
      ? ((A = (0, Z.jsxs)(j, {
          className: f,
          "aria-busy": c,
          unstyled: !0,
          variant: `island`,
          children: [p, m, h, b, E, k],
        })),
        (t[35] = c),
        (t[36] = b),
        (t[37] = E),
        (t[38] = k),
        (t[39] = f),
        (t[40] = h),
        (t[41] = A))
      : (A = t[41]),
    A
  );
}
function lt(e) {
  return (0, Z.jsx)(`strong`, { children: e });
}
var ut, Z;
function dt() {
  return (dt = e(() => {
    ((ut = G()), A(), b(), M(), de(), le(), st(), (Z = z()));
  }))();
}
var ft, pt, mt, ht, gt, _t, vt, yt, bt, xt, St, Q;
function Ct() {
  return (Ct = e(() => {
    ((ft = `_layout_v2pom_2`),
      (pt = `_viewport_v2pom_2`),
      (mt = `_loadingOverlay_v2pom_2`),
      (ht = `_videoFrame_v2pom_2`),
      (gt = `_videoSurface_v2pom_2`),
      (_t = `_videoShadow_v2pom_2`),
      (vt = `_takeoverBorder_v2pom_2`),
      (yt = `_traceLeft_v2pom_2`),
      (bt = `_traceRight_v2pom_2`),
      (xt = `_traceFill_v2pom_2`),
      (St = `_controls_v2pom_2`),
      (Q = {
        layout: ft,
        viewport: pt,
        loadingOverlay: mt,
        videoFrame: ht,
        videoSurface: gt,
        videoShadow: _t,
        takeoverBorder: vt,
        traceLeft: yt,
        traceRight: bt,
        traceFill: xt,
        controls: St,
      }));
  }))();
}
function wt(e) {
  let t = (0, Tt.c)(91),
    {
      children: n,
      conversationId: r,
      connectionState: i,
      control: s,
      isRetryingStartup: c,
      lastFrame: u,
      onStartupRetry: d,
      orbitAvatar: f,
      orbitColor: p,
      orbitName: m,
      startupError: h,
      variant: _,
      videoAspectRatio: y,
    } = e,
    b = c !== void 0 && c,
    x = f === void 0 ? o.avatar : f,
    S = p === void 0 ? re : p,
    C = _ === void 0 ? `expanded` : _,
    w = E(),
    T = C === `compact`,
    D = y ?? u?.aspectRatio ?? 1.3333333333333333,
    O = i === `error`,
    k;
  t[0] !== w || t[1] !== O
    ? ((k = O
        ? w.formatMessage({
            id: `restricted.aeon.computer.unavailable`,
            defaultMessage: `Computer unavailable`,
            description: `Status when the dot computer cannot be viewed.`,
          })
        : void 0),
      (t[0] = w),
      (t[1] = O),
      (t[2] = k))
    : (k = t[2]);
  let A = k,
    M = O ? null : u,
    N = !T && i === `streaming` && s != null,
    P = N && s?.state === `observing`,
    F = N && s?.state === `controlling`,
    I = S ?? `cyan`,
    L;
  t[3] === I ? (L = t[4]) : ((L = ge(I)), (t[3] = I), (t[4] = L));
  let ee = L,
    R = ee?.background,
    z = ee?.foreground,
    B;
  t[5] !== R || t[6] !== z
    ? ((B = {
        "--computer-control-background": R,
        "--computer-control-foreground": z,
      }),
      (t[5] = R),
      (t[6] = z),
      (t[7] = B))
    : (B = t[7]);
  let te = B,
    V =
      !T &&
      `border-t-hairline border-default bg-surface p-[var(--right-panel-composer-overlay-fit-reserve,0px)]`,
    H;
  t[8] === V
    ? (H = t[9])
    : ((H = l(`flex size-full min-h-0 flex-col`, V)), (t[8] = V), (t[9] = H));
  let U = T || void 0,
    W;
  t[10] === T
    ? (W = t[11])
    : ((W = T
        ? `flex min-h-0 flex-1`
        : l(Q.layout, `grid min-h-0 flex-1 grid-cols-1 p-4`)),
      (t[10] = T),
      (t[11] = W));
  let ne = s?.state ?? `observing`,
    ie = O ? `status` : void 0,
    G = T
      ? `flex size-full items-center justify-start`
      : `row-start-1 flex min-h-0 w-full items-center justify-center self-stretch`,
    K;
  t[12] === G
    ? (K = t[13])
    : ((K = l(Q.viewport, G)), (t[12] = G), (t[13] = K));
  let ae;
  t[14] !== D || t[15] !== T
    ? ((ae = T ? void 0 : { aspectRatio: D }),
      (t[14] = D),
      (t[15] = T),
      (t[16] = ae))
    : (ae = t[16]);
  let oe = T && `size-full`,
    se;
  t[17] === oe
    ? (se = t[18])
    : ((se = l(Q.videoFrame, `relative`, oe)), (t[17] = oe), (t[18] = se));
  let ce = i === `streaming` || void 0,
    le = F || void 0,
    de;
  t[19] !== D || t[20] !== T
    ? ((de = T
        ? void 0
        : {
            width: `min(100cqw, ${100 * D}cqh)`,
            height: `min(100cqh, ${100 / D}cqw)`,
          }),
      (t[19] = D),
      (t[20] = T),
      (t[21] = de))
    : (de = t[21]);
  let fe;
  t[22] === T
    ? (fe = t[23])
    : ((fe =
        !T &&
        (0, $.jsx)(`div`, { "aria-hidden": !0, className: Q.videoShadow })),
      (t[22] = T),
      (t[23] = fe));
  let pe;
  t[24] === T
    ? (pe = t[25])
    : ((pe =
        !T &&
        (0, $.jsxs)(`div`, {
          "aria-hidden": !0,
          className: Q.takeoverBorder,
          children: [
            (0, $.jsx)(`span`, {
              className: Q.traceLeft,
              children: (0, $.jsx)(`span`, { className: Q.traceFill }),
            }),
            (0, $.jsx)(`span`, {
              className: Q.traceRight,
              children: (0, $.jsx)(`span`, { className: Q.traceFill }),
            }),
          ],
        })),
      (t[24] = T),
      (t[25] = pe));
  let me = T ? `rounded-md` : Q.videoSurface,
    he = i !== `streaming` && `bg-media-background`,
    _e = P && `cursor-interaction`,
    ve;
  t[26] !== me || t[27] !== he || t[28] !== _e
    ? ((ve = l(me, `absolute inset-0 overflow-hidden`, he, _e)),
      (t[26] = me),
      (t[27] = he),
      (t[28] = _e),
      (t[29] = ve))
    : (ve = t[29]);
  let ye = P ? s.onToggle : void 0,
    be = i === `streaming`,
    xe = T || M == null ? `object-cover` : `object-contain`,
    Se;
  t[30] === xe
    ? (Se = t[31])
    : ((Se = l(
        Q.loadingOverlay,
        `pointer-events-none absolute inset-0 size-full duration-relaxed ease-enter motion-reduce:transition-none`,
        xe,
      )),
      (t[30] = xe),
      (t[31] = Se));
  let Ce =
      M?.dataUrl ??
      `data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='3840'%20height='2160'%20viewBox='0%200%203840%202160'%3e%3ctitle%3eBlue%20Hour%3c/title%3e%3cdesc%3eAn%20original%20vector%20atmosphere:%20midnight%20indigo,%20a%20broad%20cobalt%20current,%20and%20an%20off-center%20lavender%20dawn.%20Hand-authored%20gradients;%20no%20embedded%20raster,%20external%20assets,%20filters,%20or%20traced%20pixels.%3c/desc%3e%3cdefs%3e%3clinearGradient%20id='atmosphere'%20x1='0.1'%20y1='0'%20x2='0.8'%20y2='1'%3e%3cstop%20stop-color='%23181d51'/%3e%3cstop%20offset='0.36'%20stop-color='%23124ba4'/%3e%3cstop%20offset='0.7'%20stop-color='%231681e9'/%3e%3cstop%20offset='1'%20stop-color='%238cacf5'/%3e%3c/linearGradient%3e%3cradialGradient%20id='cobalt'%20gradientUnits='userSpaceOnUse'%20cx='0'%20cy='0'%20r='1'%20gradientTransform='translate(2650%20890)%20rotate(-18)%20scale(2670%201390)'%3e%3cstop%20stop-color='%23087bfa'%20stop-opacity='0.86'/%3e%3cstop%20offset='0.48'%20stop-color='%230869e8'%20stop-opacity='0.56'/%3e%3cstop%20offset='1'%20stop-color='%230869e8'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='azure'%20gradientUnits='userSpaceOnUse'%20cx='0'%20cy='0'%20r='1'%20gradientTransform='translate(500%201570)%20rotate(-22)%20scale(2400%201080)'%3e%3cstop%20stop-color='%2325a7fa'%20stop-opacity='0.72'/%3e%3cstop%20offset='0.55'%20stop-color='%233696fb'%20stop-opacity='0.36'/%3e%3cstop%20offset='1'%20stop-color='%233696fb'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='lavender'%20gradientUnits='userSpaceOnUse'%20cx='0'%20cy='0'%20r='1'%20gradientTransform='translate(1520%202570)%20rotate(8)%20scale(2660%201630)'%3e%3cstop%20stop-color='%23f1d8ff'/%3e%3cstop%20offset='0.28'%20stop-color='%23d9c7ff'%20stop-opacity='0.98'/%3e%3cstop%20offset='0.58'%20stop-color='%23b9b9ff'%20stop-opacity='0.72'/%3e%3cstop%20offset='0.81'%20stop-color='%2391afff'%20stop-opacity='0.24'/%3e%3cstop%20offset='1'%20stop-color='%2391afff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='indigo'%20gradientUnits='userSpaceOnUse'%20cx='0'%20cy='0'%20r='1'%20gradientTransform='translate(-240%20-210)%20rotate(22)%20scale(2100%201680)'%3e%3cstop%20stop-color='%2324173e'%20stop-opacity='0.60'/%3e%3cstop%20offset='1'%20stop-color='%2324173e'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cpath%20fill='url(%23atmosphere)'%20d='M0%200h3840v2160H0z'/%3e%3cpath%20fill='url(%23cobalt)'%20d='M0%200h3840v2160H0z'/%3e%3cpath%20fill='url(%23azure)'%20d='M0%200h3840v2160H0z'/%3e%3cpath%20fill='url(%23lavender)'%20d='M0%200h3840v2160H0z'/%3e%3cpath%20fill='url(%23indigo)'%20d='M0%200h3840v2160H0z'/%3e%3c/svg%3e`,
    we;
  t[32] !== be || t[33] !== Se || t[34] !== Ce
    ? ((we = (0, $.jsx)(`img`, {
        "aria-hidden": be,
        className: Se,
        alt: ``,
        draggable: !1,
        src: Ce,
      })),
      (t[32] = be),
      (t[33] = Se),
      (t[34] = Ce),
      (t[35] = we))
    : (we = t[35]);
  let Te;
  t[36] !== i || t[37] !== T || t[38] !== O || t[39] !== u || t[40] !== m
    ? ((Te =
        !T &&
        !O &&
        (0, $.jsxs)(`div`, {
          "aria-hidden": i === `streaming`,
          className: l(
            Q.loadingOverlay,
            `absolute inset-0 grid place-items-center text-sm text-media-foreground/70 duration-relaxed ease-enter motion-reduce:transition-none`,
            u != null && `bg-media-background/50`,
          ),
          role: `status`,
          children: [
            (0, $.jsx)(a, { className: `icon-sm` }),
            (0, $.jsx)(`span`, {
              className:
                u == null
                  ? `sr-only`
                  : `absolute inset-x-4 top-1/2 mt-4 text-center`,
              children: ue(m)
                ? (0, $.jsx)(v, {
                    id: `restricted.aeon.computer.connecting.dot`,
                    defaultMessage: `Connecting to your dot’s computer…`,
                    description: `Status while the dot's live computer connects. dot is the untranslated term for the user's agent.`,
                  })
                : (0, $.jsx)(v, {
                    id: `restricted.aeon.computer.connectingNamedComputer`,
                    defaultMessage: `Connecting to {orbitName}’s computer…`,
                    description: `Connection status for a computer belonging to a dot. orbitName is its unmodified display name; translate the complete phrase, including possession, according to your language’s grammar.`,
                    values: { orbitName: m },
                  }),
            }),
          ],
        })),
      (t[36] = i),
      (t[37] = T),
      (t[38] = O),
      (t[39] = u),
      (t[40] = m),
      (t[41] = Te))
    : (Te = t[41]);
  let Ee;
  t[42] !== T ||
  t[43] !== b ||
  t[44] !== O ||
  t[45] !== d ||
  t[46] !== h ||
  t[47] !== A
    ? ((Ee =
        !T &&
        (O || h !== void 0) &&
        (0, $.jsx)(`div`, {
          className: `absolute inset-4 flex items-start justify-center`,
          children: (0, $.jsxs)(j, {
            className: `flex max-h-full w-max max-w-full shrink-0 items-center-safe gap-3 overflow-auto p-3 text-base text-default`,
            role: h === void 0 ? void 0 : `alert`,
            variant: `island`,
            children: [
              (0, $.jsx)(`span`, {
                className: `min-w-0 wrap-break-word whitespace-pre-wrap select-text`,
                children:
                  h === void 0
                    ? A
                    : (h ??
                      (0, $.jsx)(v, {
                        id: `restricted.aeon.computer.startupError`,
                        defaultMessage: `Couldn’t start computer`,
                        description: `Persistent error in the dot computer panel when its cloud computer fails to start. Technical failure details are shown instead only to authorized internal users.`,
                      })),
              }),
              h !== void 0 &&
                (0, $.jsx)(g, {
                  className: `shrink-0`,
                  color: `primary`,
                  size: `dialog`,
                  "aria-busy": b,
                  disabled: b || d == null,
                  loading: b,
                  onClick: d,
                  children: (0, $.jsx)(v, {
                    id: `restricted.aeon.computer.retryStartup`,
                    defaultMessage: `Retry`,
                    description: `Button on the dot computer startup error that recreates the failed cloud computer and tries to start it again. Keep this label short.`,
                  }),
                }),
            ],
          }),
        })),
      (t[42] = T),
      (t[43] = b),
      (t[44] = O),
      (t[45] = d),
      (t[46] = h),
      (t[47] = A),
      (t[48] = Ee))
    : (Ee = t[48]);
  let De;
  t[49] !== n ||
  t[50] !== ve ||
  t[51] !== ye ||
  t[52] !== we ||
  t[53] !== Te ||
  t[54] !== Ee
    ? ((De = (0, $.jsxs)(`div`, {
        className: ve,
        onPointerDown: ye,
        children: [n, we, Te, Ee],
      })),
      (t[49] = n),
      (t[50] = ve),
      (t[51] = ye),
      (t[52] = we),
      (t[53] = Te),
      (t[54] = Ee),
      (t[55] = De))
    : (De = t[55]);
  let Oe;
  t[56] !== s ||
  t[57] !== r ||
  t[58] !== T ||
  t[59] !== F ||
  t[60] !== x ||
  t[61] !== m ||
  t[62] !== N
    ? ((Oe =
        !T &&
        (0, $.jsx)(`div`, {
          className: l(
            Q.controls,
            `absolute inset-x-0 top-full flex items-start justify-center`,
            !N && `invisible`,
          ),
          "aria-hidden": !N,
          children: (0, $.jsx)(ct, {
            conversationId: r,
            control: s,
            isTakingOver: F,
            orbitAvatar: x,
            orbitName: m,
          }),
        })),
      (t[56] = s),
      (t[57] = r),
      (t[58] = T),
      (t[59] = F),
      (t[60] = x),
      (t[61] = m),
      (t[62] = N),
      (t[63] = Oe))
    : (Oe = t[63]);
  let q;
  t[64] !== se ||
  t[65] !== ce ||
  t[66] !== le ||
  t[67] !== de ||
  t[68] !== fe ||
  t[69] !== pe ||
  t[70] !== De ||
  t[71] !== Oe
    ? ((q = (0, $.jsxs)(`div`, {
        className: se,
        "data-streaming": ce,
        "data-takeover": le,
        style: de,
        children: [fe, pe, De, Oe],
      })),
      (t[64] = se),
      (t[65] = ce),
      (t[66] = le),
      (t[67] = de),
      (t[68] = fe),
      (t[69] = pe),
      (t[70] = De),
      (t[71] = Oe),
      (t[72] = q))
    : (q = t[72]);
  let J;
  t[73] !== K || t[74] !== ae || t[75] !== q
    ? ((J = (0, $.jsx)(`div`, { className: K, style: ae, children: q })),
      (t[73] = K),
      (t[74] = ae),
      (t[75] = q),
      (t[76] = J))
    : (J = t[76]);
  let ke;
  t[77] === T
    ? (ke = t[78])
    : ((ke =
        !T &&
        (0, $.jsx)(`div`, {
          "aria-hidden": !0,
          className: `row-start-2 min-h-20`,
        })),
      (t[77] = T),
      (t[78] = ke));
  let Ae;
  t[79] !== W ||
  t[80] !== ne ||
  t[81] !== ie ||
  t[82] !== J ||
  t[83] !== ke ||
  t[84] !== A
    ? ((Ae = (0, $.jsxs)(`div`, {
        className: W,
        "data-codex-cloud-computer": ne,
        "aria-label": A,
        role: ie,
        children: [J, ke],
      })),
      (t[79] = W),
      (t[80] = ne),
      (t[81] = ie),
      (t[82] = J),
      (t[83] = ke),
      (t[84] = A),
      (t[85] = Ae))
    : (Ae = t[85]);
  let je;
  return (
    t[86] !== te || t[87] !== H || t[88] !== U || t[89] !== Ae
      ? ((je = (0, $.jsx)(`div`, {
          className: H,
          inert: U,
          style: te,
          children: Ae,
        })),
        (t[86] = te),
        (t[87] = H),
        (t[88] = U),
        (t[89] = Ae),
        (t[90] = je))
      : (je = t[90]),
    je
  );
}
var Tt, $;
function Et() {
  return (Et = e(() => {
    ((Tt = G()),
      A(),
      b(),
      x(),
      M(),
      d(),
      _e(),
      N(),
      le(),
      Ee(),
      dt(),
      Ct(),
      ($ = z()));
  }))();
}
function Dt(e) {
  let t = (0, jt.c)(7),
    { conversationId: n, connectionThreadId: r, variant: i } = e,
    a = i === void 0 ? `expanded` : i,
    o = r ?? n,
    s = oe(V),
    c = oe(U);
  if (s == null || c == null) return null;
  let l = `${s}:${c}:${n}:${o}`,
    u;
  return (
    t[0] !== s ||
    t[1] !== n ||
    t[2] !== o ||
    t[3] !== l ||
    t[4] !== c ||
    t[5] !== a
      ? ((u = (0, Nt.jsx)(
          Ot,
          {
            accountId: s,
            conversationId: n,
            connectionThreadId: o,
            userId: c,
            variant: a,
          },
          l,
        )),
        (t[0] = s),
        (t[1] = n),
        (t[2] = o),
        (t[3] = l),
        (t[4] = c),
        (t[5] = a),
        (t[6] = u))
      : (u = t[6]),
    u
  );
}
function Ot(e) {
  let t = (0, jt.c)(54),
    {
      accountId: n,
      conversationId: r,
      connectionThreadId: a,
      userId: o,
      variant: s,
    } = e,
    c = te(fe, r),
    l = oe(c.takeoverRequested$),
    u = oe(c.handoff$),
    d = oe(ee),
    { data: p, dataUpdatedAt: m, isError: h, refetch: g } = F(Ce, a),
    _ = F(f, a)?.data,
    v;
  t[0] !== n || t[1] !== a
    ? ((v = (e) => {
        let { aeonId: t, authenticatedUserId: r } = e;
        return i.safePost(`/tbo/{tbo_id}/environment/recreate`, {
          additionalHeaders: { "ChatGPT-Account-ID": n },
          expectedIdentity: { accountId: n, userId: r },
          parameters: { path: { tbo_id: t }, query: { thread_id: a } },
          retry: !1,
        });
      }),
      (t[0] = n),
      (t[1] = a),
      (t[2] = v))
    : (v = t[2]);
  let y;
  t[3] === g ? (y = t[4]) : ((y = () => g()), (t[3] = g), (t[4] = y));
  let b;
  t[5] !== v || t[6] !== y
    ? ((b = { mutationFn: v, onSettled: y, retry: !1 }),
      (t[5] = v),
      (t[6] = y),
      (t[7] = b))
    : (b = t[7]);
  let { mutate: x, isPending: S } = C(b),
    w;
  t[8] === p?.capabilities
    ? (w = t[9])
    : ((w = p?.capabilities.find(kt)), (t[8] = p?.capabilities), (t[9] = w));
  let T = w,
    E;
  t[10] !== n || t[11] !== a || t[12] !== o
    ? ((E = { accountId: n, userId: o, conversationId: a }),
      (t[10] = n),
      (t[11] = a),
      (t[12] = o),
      (t[13] = E))
    : (E = t[13]);
  let D = E,
    O = F(De, D),
    k = p == null || O?.environmentId === p.environmentId ? O : null,
    A = T?.status === `ready` ? (p?.environmentId ?? null) : null,
    j = d != null && A != null && _ != null ? `${d}:${_.id}:${A}:${a}` : null,
    M = k?.aspectRatio ?? 1.3333333333333333,
    N;
  t[14] !== j || t[15] !== m || t[16] !== M
    ? ((N = {
        key: j,
        connectionState: `connecting`,
        controlState: `observing`,
        videoAspectRatio: M,
        statusUpdatedAt: m,
      }),
      (t[14] = j),
      (t[15] = m),
      (t[16] = M),
      (t[17] = N))
    : (N = t[17]);
  let [P, I] = (0, Mt.useState)(N);
  (P.key !== j ||
    (j != null && P.connectionState === `error` && P.statusUpdatedAt !== m)) &&
    I({
      key: j,
      connectionState: `connecting`,
      controlState: `observing`,
      videoAspectRatio: k?.aspectRatio ?? 1.3333333333333333,
      statusUpdatedAt: m,
    });
  let L = l && P.controlState === `observing` ? `requesting` : P.controlState,
    R;
  t[18] !== j || t[19] !== L || t[20] !== c || t[21] !== s
    ? ((R =
        s === `expanded` && j != null
          ? {
              state: L,
              onToggle: () => {
                (c.clearTakeoverRequest(),
                  I((e) => ({
                    ...e,
                    controlState:
                      L === `observing` ? `requesting` : `observing`,
                  })));
              },
            }
          : void 0),
      (t[18] = j),
      (t[19] = L),
      (t[20] = c),
      (t[21] = s),
      (t[22] = R))
    : (R = t[22]);
  let z = R,
    B = `connecting`;
  !S &&
  T?.status !== `starting` &&
  ((h && j == null) ||
    (p != null && (p.environmentId == null || T?.status !== `ready`)))
    ? (B = `error`)
    : j != null && (B = P.connectionState);
  let V;
  t[23] !== _ || t[24] !== d || t[25] !== S || t[26] !== c || t[27] !== x
    ? ((V =
        _ != null && d != null
          ? () => {
              S ||
                (c.clearTakeoverRequest(),
                x({ aeonId: _.id, authenticatedUserId: d }));
            }
          : void 0),
      (t[23] = _),
      (t[24] = d),
      (t[25] = S),
      (t[26] = c),
      (t[27] = x),
      (t[28] = V))
    : (V = t[28]);
  let H = T?.status === `failed` ? (T.error ?? null) : void 0,
    U;
  t[29] !== _ ||
  t[30] !== d ||
  t[31] !== j ||
  t[32] !== z ||
  t[33] !== L ||
  t[34] !== r ||
  t[35] !== A ||
  t[36] !== D ||
  t[37] !== c ||
  t[38] !== u ||
  t[39] !== P.connectionState ||
  t[40] !== m ||
  t[41] !== s
    ? ((U =
        j != null &&
        d != null &&
        A != null &&
        _ != null &&
        P.connectionState !== `error` &&
        (0, Nt.jsx)(
          Pe,
          {
            aeonId: _.id,
            authenticatedUserId: d,
            conversationId: r,
            environmentId: A,
            frameKey: D,
            handoff: u,
            isControlActivated: z != null && L !== `observing`,
            variant: s,
            onConnectionStateChange: (e) => {
              (e === `error` && c.clearTakeoverRequest(),
                I((t) => ({
                  ...t,
                  connectionState: e,
                  statusUpdatedAt: m,
                  controlState: e === `error` ? `observing` : t.controlState,
                })));
            },
            onControlModeChange: (e) => {
              (c.clearTakeoverRequest(),
                I((t) => ({
                  ...t,
                  controlState: e ? `controlling` : `observing`,
                })));
            },
            onVideoAspectRatioChange: (e) => {
              I((t) => ({ ...t, videoAspectRatio: e }));
            },
          },
          j,
        )),
      (t[29] = _),
      (t[30] = d),
      (t[31] = j),
      (t[32] = z),
      (t[33] = L),
      (t[34] = r),
      (t[35] = A),
      (t[36] = D),
      (t[37] = c),
      (t[38] = u),
      (t[39] = P.connectionState),
      (t[40] = m),
      (t[41] = s),
      (t[42] = U))
    : (U = t[42]);
  let W;
  return (
    t[43] !== B ||
    t[44] !== z ||
    t[45] !== r ||
    t[46] !== S ||
    t[47] !== k ||
    t[48] !== P.videoAspectRatio ||
    t[49] !== H ||
    t[50] !== U ||
    t[51] !== V ||
    t[52] !== s
      ? ((W = (0, Nt.jsx)(At, {
          conversationId: r,
          connectionState: B,
          control: z,
          lastFrame: k,
          onStartupRetry: V,
          isRetryingStartup: S,
          startupError: H,
          variant: s,
          videoAspectRatio: P.videoAspectRatio,
          children: U,
        })),
        (t[43] = B),
        (t[44] = z),
        (t[45] = r),
        (t[46] = S),
        (t[47] = k),
        (t[48] = P.videoAspectRatio),
        (t[49] = H),
        (t[50] = U),
        (t[51] = V),
        (t[52] = s),
        (t[53] = W))
      : (W = t[53]),
    W
  );
}
function kt(e) {
  return e.type === `remote_desktop`;
}
function At(e) {
  let t = (0, jt.c)(9),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ conversationId: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i = F(f, n)?.data,
    a = F(p, n),
    o = F(S, n),
    s = a?.avatar ?? null,
    c = o ?? `cyan`,
    l = i?.display_name,
    u;
  return (
    t[3] !== n || t[4] !== r || t[5] !== s || t[6] !== c || t[7] !== l
      ? ((u = (0, Nt.jsx)(wt, {
          ...r,
          conversationId: n,
          orbitAvatar: s,
          orbitColor: c,
          orbitName: l,
        })),
        (t[3] = n),
        (t[4] = r),
        (t[5] = s),
        (t[6] = c),
        (t[7] = l),
        (t[8] = u))
      : (u = t[8]),
    u
  );
}
var jt, Mt, Nt;
function Pt() {
  return (Pt = e(() => {
    ((jt = G()),
      P(),
      B(),
      (Mt = L()),
      ne(),
      c(),
      N(),
      se(),
      Te(),
      q(),
      Ve(),
      me(),
      Et(),
      (Nt = z()));
  }))();
}
Pt();
export { Dt as CloudAeonComputerPanel };
//# sourceMappingURL=panel-2be89776f99f.js.map
