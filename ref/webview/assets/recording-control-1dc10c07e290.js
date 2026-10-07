import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ASt as n,
  Bdn as r,
  Dqt as i,
  Ev as a,
  G as o,
  GJt as ee,
  Gdn as s,
  Hdn as c,
  Idn as l,
  K as te,
  KJt as u,
  KNt as d,
  Ldn as f,
  Lun as p,
  Ndn as m,
  OSt as ne,
  Oin as h,
  Pdn as g,
  QT as _,
  R7t as v,
  RM as y,
  Rdn as b,
  Rin as re,
  Sdn as x,
  Tdn as S,
  U as C,
  UPt as w,
  Vdn as T,
  W as ie,
  XT as ae,
  YPt as oe,
  Ydn as E,
  _E as D,
  _Yt as se,
  _dn as O,
  cfn as k,
  dYt as ce,
  eln as A,
  ex as le,
  f7t as j,
  gYt as M,
  hE as ue,
  ikt as N,
  m7t as de,
  mkt as P,
  sfn as F,
  uYt as I,
  udn as fe,
  y7t as pe,
  ydn as L,
  zM as me,
} from "./app-shared-122c56612a72.js";
import {
  Gx as he,
  Kx as ge,
  Ngn as _e,
  Yen as ve,
  qen as ye,
  rPn as be,
  tPn as xe,
  ygn as Se,
} from "./app-initial-69cd8dbddec5.js";
var R,
  Ce,
  z,
  B,
  V,
  H,
  U,
  we,
  W,
  Te,
  Ee,
  De,
  Oe,
  ke,
  Ae,
  je,
  Me,
  Ne,
  Pe,
  Fe,
  Ie,
  Le,
  Re,
  ze,
  Be,
  Ve,
  He,
  Ue,
  We,
  Ge,
  Ke,
  qe,
  Je,
  Ye,
  Xe,
  Ze,
  G,
  Qe,
  $e,
  et,
  tt,
  nt,
  rt,
  it,
  at,
  ot,
  st,
  ct,
  lt,
  ut,
  dt,
  ft,
  pt,
  mt,
  ht,
  gt,
  _t,
  vt,
  yt,
  bt,
  xt,
  St,
  K,
  Ct,
  wt,
  Tt,
  Et,
  Dt,
  Ot,
  kt,
  At,
  jt,
  Mt,
  Nt,
  Pt,
  Ft,
  It,
  Lt,
  Rt,
  zt,
  Bt,
  q,
  J,
  Y,
  Vt,
  Ht,
  Ut,
  Wt,
  Gt,
  X,
  Kt,
  qt,
  Jt,
  Yt,
  Xt,
  Zt,
  Qt,
  $t,
  en,
  tn,
  nn,
  rn,
  an,
  Z,
  on,
  sn,
  cn,
  ln,
  un,
  dn,
  fn,
  pn,
  mn,
  hn,
  gn,
  _n,
  vn,
  yn,
  bn,
  xn;
function Sn() {
  return (Sn = e(() => {
    (fe(),
      (R = f().int().safe().min(1).max(9007199254740991)),
      (Ce = T({
        path: c()
          .refine((e) => {
            let t = Array.from(e).length;
            return t >= 1 && t <= 4096;
          })
          .refine(
            (e) => !c().regex(RegExp(`[\\u0000\\r\\n]`)).safeParse(e).success,
          ),
        sha256: c().regex(RegExp(`^[a-f0-9]{64}$`)),
        device: R.optional(),
        inode: R.optional(),
        processStartedAtMillis: R.optional(),
      })
        .refine((e) => !Object.hasOwn(e, `device`) || Object.hasOwn(e, `inode`))
        .refine(
          (e) => !Object.hasOwn(e, `inode`) || Object.hasOwn(e, `device`),
        )),
      (z = c()
        .refine((e) => {
          let t = Array.from(e).length;
          return t >= 8 && t <= 128;
        })
        .regex(RegExp(`^[A-Za-z0-9_-]+$`))),
      T({
        protocolVersion: m(2),
        ownerEpoch: z,
        pid: f().int().safe().min(1).max(2147483647),
        platform: O([`macos`, `windows`]),
        architecture: O([`arm64`, `x64`, `universal`]),
        transport: O([`unix-domain-socket`, `windows-named-pipe`]),
        endpoint: c()
          .refine((e) => {
            let t = Array.from(e).length;
            return t >= 1 && t <= 4096;
          })
          .refine(
            (e) => !c().regex(RegExp(`[\\u0000\\r\\n]`)).safeParse(e).success,
          ),
        companionVersion: c().refine((e) => {
          let t = Array.from(e).length;
          return t >= 1 && t <= 64;
        }),
        requestTTLMillis: f().int().safe().min(1).max(5e3),
        maxFrameBytes: m(1048576),
        executableIdentity: Ce,
      })
        .refine(
          (e) =>
            !g({ platform: m(`macos`).optional() }).safeParse(e).success ||
            g({ transport: m(`unix-domain-socket`).optional() }).safeParse(e)
              .success,
        )
        .refine(
          (e) =>
            !g({ platform: m(`windows`).optional() }).safeParse(e).success ||
            g({
              transport: m(`windows-named-pipe`).optional(),
              architecture: O([`arm64`, `x64`]).optional(),
            }).safeParse(e).success,
        ),
      (B = T({ clientId: z, ownerEpoch: z, sequence: R, issuedAtMillis: R })),
      (V = c().regex(RegExp(`^[a-f0-9]{64}$`))),
      (H = f().int().safe().min(0).max(9007199254740991)),
      (U = c()
        .refine((e) => Array.from(e).length <= 64)
        .refine(
          (e) =>
            /(?:Z|[+-]\d{2}:\d{2})$/.test(e) && Number.isFinite(Date.parse(e)),
        )),
      (we = c()
        .refine((e) => {
          let t = Array.from(e).length;
          return t >= 3 && t <= 96;
        })
        .regex(RegExp(`^[a-z][a-z0-9.-]*\\.v[1-9][0-9]*$`))),
      O([
        `recording.control.v2`,
        `client.context.v1`,
        `meetings.eligibility.v1`,
        `recording.calendar-context.v1`,
        `recording.audio-sources.v1`,
        `recording.recovery.v1`,
        `recording.encryption-errors.v1`,
        `recording.database-version-errors.v1`,
        `permissions.request.v1`,
        `settings.v2`,
        `settings.reminders.v1`,
        `settings.meeting-detection.v1`,
        `settings.sound-effects.v1`,
        `home.snapshot.v1`,
        `home.notes-source.v1`,
        `home.note-page-binding.v1`,
        `workspace.events.v1`,
        `lifecycle.update.v2`,
        `lifecycle.bootstrap-recovery.v1`,
      ]),
      (W = x(we)
        .max(32)
        .refine(
          (e) => new Set(e.map((e) => JSON.stringify(e))).size === e.length,
        )),
      T({
        jsonrpc: m(`2.0`),
        id: z,
        method: c().refine((e) => Array.from(e).length <= 64),
        params: r(c(), s()),
        meta: B.optional(),
      }),
      T({
        jsonrpc: m(`2.0`),
        id: z,
        method: c().refine((e) => Array.from(e).length <= 64),
        params: r(c(), s()),
        meta: B,
      }),
      (Te = r(c(), l()).refine((e) => Object.keys(e).length <= 0)),
      (Ee = T({
        jsonrpc: m(`2.0`),
        id: z,
        method: m(`companion.initialize`),
        params: T({
          protocolVersion: m(2),
          client: T({
            id: z,
            kind: m(`meetings-mcp`),
            version: c().refine((e) => {
              let t = Array.from(e).length;
              return t >= 1 && t <= 64;
            }),
          }),
          requestedCapabilities: W,
        }),
        meta: B.optional(),
      }).refine((e) => !g({ meta: s() }).safeParse(e).success)),
      (De = T({
        jsonrpc: m(`2.0`),
        id: z,
        method: m(`client.setContext`),
        params: T({
          codexAppVersion: c()
            .refine((e) => Array.from(e).length <= 128)
            .regex(
              RegExp(
                `^(0|[1-9][0-9]*)\\.(0|[1-9][0-9]*)\\.(0|[1-9][0-9]*)(-((0|[1-9][0-9]*|[0-9]*[A-Za-z-][0-9A-Za-z-]*)(\\.(0|[1-9][0-9]*|[0-9]*[A-Za-z-][0-9A-Za-z-]*))*))?(\\+[0-9A-Za-z-]+(\\.[0-9A-Za-z-]+)*)?$(?![\\s\\S])`,
              ),
            ),
        }),
        meta: B,
      })),
      (Oe = T({
        jsonrpc: m(`2.0`),
        id: z,
        method: m(`companion.getState`),
        params: Te,
        meta: B,
      })),
      (ke = T({
        accountScopeFingerprint: V,
        source: m(`google_calendar`),
        eventId: c().refine((e) => {
          let t = Array.from(e).length;
          return t >= 1 && t <= 512;
        }),
        occurrenceStart: U,
        title: c().refine((e) => Array.from(e).length <= 512),
      })),
      (Ae = T({
        jsonrpc: m(`2.0`),
        id: z,
        method: m(`recording.start`),
        params: T({ calendarContext: ke.optional() }),
        meta: B,
      })),
      (je = T({
        jsonrpc: m(`2.0`),
        id: z,
        method: m(`recording.stop`),
        params: T({ expectedSessionId: z }),
        meta: B,
      })),
      (Me = T({
        jsonrpc: m(`2.0`),
        id: z,
        method: m(`permissions.recheck`),
        params: Te,
        meta: B,
      })),
      (Ne = T({
        jsonrpc: m(`2.0`),
        id: z,
        method: m(`permissions.request`),
        params: T({ kind: O([`microphone`, `systemAudio`]) }),
        meta: B,
      })),
      (Pe = T({
        jsonrpc: m(`2.0`),
        id: z,
        method: m(`permissions.openSystemSettings`),
        params: T({ kind: O([`microphone`, `systemAudio`]) }),
        meta: B,
      })),
      (Fe = T({ accountScopeFingerprint: V })),
      (Ie = c().regex(RegExp(`^recording-[a-f0-9]{64}$`))),
      (Le = T({ accountScopeFingerprint: V, offset: H.optional() })),
      (Re = T({
        jsonrpc: m(`2.0`),
        id: z,
        method: m(`recording.getUploads`),
        params: Le,
        meta: B,
      })),
      (ze = T({ accountScopeFingerprint: V, recordingId: Ie })),
      (Be = T({
        jsonrpc: m(`2.0`),
        id: z,
        method: m(`recording.retry`),
        params: ze,
        meta: B,
      })),
      (Ve = T({
        jsonrpc: m(`2.0`),
        id: z,
        method: m(`settings.get`),
        params: Fe,
        meta: B,
      })),
      (He = T({
        calendarRemindersEnabled: S().optional(),
        meetingDetectionEnabled: S().optional(),
        soundEffectsEnabled: S().optional(),
      }).refine((e) => Object.keys(e).length >= 1)),
      (Ue = T({
        jsonrpc: m(`2.0`),
        id: z,
        method: m(`settings.update`),
        params: T({ accountScopeFingerprint: V, changes: He }),
        meta: B,
      })),
      (We = T({
        jsonrpc: m(`2.0`),
        id: z,
        method: m(`home.getSnapshot`),
        params: T({
          accountScopeFingerprint: V,
          notesSource: O([`meetings`, `private-notes`]).optional(),
          includePageBindings: S().optional(),
        }),
        meta: B,
      })),
      (Ge = O([`restartable`, `restarting`, `exhausted`])),
      (Ke = T({ status: Ge })),
      (qe = O([`bootstrap-recovery`])),
      (Je = T({
        jsonrpc: m(`2.0`),
        id: z,
        method: m(`lifecycle.quitForUpdate`),
        params: T({ expectedOwnerEpoch: z, reason: qe.optional() }),
        meta: B,
      })),
      E([Ee, De, Oe, Ae, je, Re, Be, Me, Ne, Pe, Ve, Ue, We, Je]),
      (Ye = T({
        status: O([
          `granted`,
          `promptable`,
          `denied`,
          `unsupported`,
          `unknown`,
        ]),
        canRequest: S(),
      })
        .refine(
          (e) =>
            !g({ status: m(`promptable`).optional() }).safeParse(e).success ||
            g({ canRequest: m(!0).optional() }).safeParse(e).success,
        )
        .refine(
          (e) =>
            g({ status: m(`promptable`).optional() }).safeParse(e).success ||
            g({ canRequest: m(!1).optional() }).safeParse(e).success,
        )),
      (Xe = E([
        T({ enabled: m(!0), disabledReason: L() }),
        T({
          enabled: m(!1),
          disabledReason: O([
            `recording-active`,
            `permission-required`,
            `permission-denied`,
            `companion-unavailable`,
            `recording-unavailable`,
            `update-in-progress`,
          ]),
        }),
      ])),
      (Ze = T({ enabled: S() })),
      (G = T({ id: z, startedAt: U, meetingId: z.optional() })),
      (Qe = E([
        T({
          kind: m(`request-permission`),
          permission: O([`microphone`, `systemAudio`]),
        }),
        T({
          kind: m(`open-system-settings`),
          permission: O([`microphone`, `systemAudio`]),
        }),
        T({ kind: m(`retry-stop`) }),
        T({ kind: m(`recheck-audio`) }),
      ])),
      ($e = T({
        kind: O([
          `permission-required`,
          `permission-denied`,
          `recording-unavailable`,
          `finalization-failed`,
          `companion-unavailable`,
        ]),
        message: c().refine((e) => {
          let t = Array.from(e).length;
          return t >= 1 && t <= 256;
        }),
        action: Qe.nullable(),
      })
        .refine(
          (e) =>
            !g({ kind: m(`permission-required`).optional() }).safeParse(e)
              .success ||
            g({
              action: g({
                kind: m(`request-permission`).optional(),
              }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({ kind: m(`permission-denied`).optional() }).safeParse(e)
              .success ||
            g({
              action: g({
                kind: m(`open-system-settings`).optional(),
              }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({ kind: m(`finalization-failed`).optional() }).safeParse(e)
              .success ||
            g({
              action: g({ kind: m(`retry-stop`).optional() }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({ kind: m(`recording-unavailable`).optional() }).safeParse(e)
              .success ||
            g({
              action: g({ kind: m(`recheck-audio`).optional() })
                .nullable()
                .optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({ kind: m(`companion-unavailable`).optional() }).safeParse(e)
              .success || g({ action: L().optional() }).safeParse(e).success,
        )),
      (et = O([
        `ready`,
        `device-absent`,
        `permission-denied`,
        `permission-required`,
        `unavailable`,
      ])),
      (tt = T({
        microphone: et,
        systemAudio: et,
        warning: c()
          .refine((e) => {
            let t = Array.from(e).length;
            return t >= 1 && t <= 256;
          })
          .nullable(),
      })),
      (nt = T({
        phase: O([`idle`, `starting`, `recording`, `stopping`, `unavailable`]),
        session: G.nullable(),
        controls: T({ start: Xe, stop: Ze }),
        permissions: T({ microphone: Ye, systemAudio: Ye }),
        notice: $e.nullable(),
        audioSources: tt.optional(),
      })
        .refine(
          (e) =>
            !g({
              controls: g({
                start: g({ enabled: m(!0).optional() }).optional(),
              }).optional(),
              audioSources: s(),
            }).safeParse(e).success ||
            g({
              audioSources: E([
                g({
                  microphone: m(`ready`).optional(),
                  systemAudio: m(`ready`).optional(),
                }),
                g({
                  microphone: m(`ready`).optional(),
                  systemAudio: m(`device-absent`).optional(),
                }),
                g({
                  microphone: m(`device-absent`).optional(),
                  systemAudio: m(`ready`).optional(),
                }),
              ]).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({
              controls: g({
                stop: g({ enabled: m(!0).optional() }).optional(),
              }).optional(),
            }).safeParse(e).success ||
            g({ session: G.optional() }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({ phase: m(`idle`).optional() }).safeParse(e).success ||
            g({
              session: L().optional(),
              controls: g({
                stop: g({ enabled: m(!1).optional() }).optional(),
              }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({ phase: m(`starting`).optional() }).safeParse(e).success ||
            g({
              controls: g({
                start: g({ enabled: m(!1).optional() }).optional(),
                stop: g({ enabled: m(!1).optional() }).optional(),
              }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({ phase: m(`recording`).optional() }).safeParse(e).success ||
            g({
              session: G.optional(),
              controls: g({
                start: g({
                  enabled: m(!1).optional(),
                  disabledReason: m(`recording-active`).optional(),
                }).optional(),
                stop: g({ enabled: m(!0).optional() }).optional(),
              }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({ phase: m(`stopping`).optional() }).safeParse(e).success ||
            g({
              session: G.optional(),
              controls: g({
                start: g({
                  enabled: m(!1).optional(),
                  disabledReason: m(`recording-active`).optional(),
                }).optional(),
              }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({ phase: m(`unavailable`).optional() }).safeParse(e).success ||
            g({
              session: L().optional(),
              controls: g({
                start: g({ enabled: m(!1).optional() }).optional(),
                stop: g({ enabled: m(!1).optional() }).optional(),
              }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({
              controls: g({
                start: g({ enabled: m(!0).optional() }).optional(),
              }).optional(),
            }).safeParse(e).success ||
            g({ phase: m(`idle`).optional() }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({
              notice: g({
                kind: m(`finalization-failed`).optional(),
              }).optional(),
            }).safeParse(e).success ||
            g({
              phase: m(`stopping`).optional(),
              session: G.optional(),
              controls: g({
                stop: g({ enabled: m(!0).optional() }).optional(),
              }).optional(),
            }).safeParse(e).success,
        )),
      (rt = E([
        T({ allowed: m(!0), blockedReason: L() }),
        T({
          allowed: m(!1),
          blockedReason: O([
            `recording-active`,
            `recording-starting`,
            `recording-stopping`,
            `owner-unavailable`,
          ]),
        }),
      ])),
      (it = T({
        total: H,
        capturing: H,
        stopped: H,
        waitingForAuth: H,
        creatingStream: H,
        streaming: H,
        finalizing: H,
        delivered: H,
        blocked: H,
      })),
      (at = O([`idle`, `uploading`, `uploaded`, `needs-sign-in`, `failed`])),
      (ot = O([
        `session-create`,
        `stream-resume`,
        `audio-delivery`,
        `finalization`,
        `full-audio-upload`,
        `receipt-validation`,
        `local-recovery`,
      ])),
      (st = O([
        `invalid-request`,
        `invalid-credential`,
        `authorization-changed`,
        `buffer-full`,
        `session-closed`,
        `offline`,
        `timeout`,
        `tls`,
        `http-rejected`,
        `invalid-response`,
        `protocol-violation`,
        `cancelled`,
        `internal`,
        `encryption-key-missing`,
        `decryption-failed`,
        `database-too-new`,
        `missing-audio`,
        `corrupt-audio`,
        `unsafe-audio`,
        `invalid-receipt`,
        `invalid-acknowledgment`,
        `unknown`,
      ])),
      (ct = T({
        stage: ot,
        category: st,
        httpStatus: f().int().safe().min(100).max(599).optional(),
        attempt: f().int().safe().min(0).max(9999),
        retryable: S(),
      })),
      (lt = T({
        recordingId: Ie,
        phase: at,
        createdAt: U,
        audioDurationMs: H,
        audioBytes: H,
        canRetry: S(),
        failure: ct.optional(),
        memoryOnly: S().optional(),
      })),
      (ut = T({
        items: x(lt).max(24),
        totalCount: H,
        nextOffset: H.nullable(),
        revision: c()
          .refine((e) => {
            let t = Array.from(e).length;
            return t >= 64 && t <= 64;
          })
          .regex(RegExp(`^[a-f0-9]{64}$`)),
        historyFailure: ct.optional(),
        hasFailedUploads: S(),
        hasUploadsNeedingSignIn: S(),
      })),
      (dt = T({ accountScopeFingerprint: V, queue: ut })),
      (ft = T({ accepted: m(!0) })),
      (pt = O([`none`, `warning`, `required`])),
      (mt = T({
        status: pt,
        currentVersion: c().refine((e) => Array.from(e).length <= 128),
        minimumVersion: c().refine((e) => Array.from(e).length <= 128),
        warningVersion: c().refine((e) => Array.from(e).length <= 128),
      })),
      (ht = T({ app: mt, plugin: mt, codex: mt })),
      (gt = O([`off`, `warning`, `blocked`])),
      (_t = O([`available`, `coming_soon`])),
      (vt = O([
        `capacity`,
        `availability`,
        `app_update`,
        `codex_update`,
        `plugin_update`,
        `context_unavailable`,
      ])),
      (yt = T({
        pluginVersion: c().refine((e) => Array.from(e).length <= 128),
        codexVersion: c()
          .refine((e) => Array.from(e).length <= 128)
          .optional(),
      })),
      (bt = T({
        canUseMeetings: S(),
        reason: vt.optional(),
        serviceCapacity: gt,
        pluginAvailability: _t,
        requiredUpdates: ht,
        platform: O([`macos`, `windows`]),
        client: yt,
      })
        .refine(
          (e) =>
            !g({ canUseMeetings: m(!0).optional() }).safeParse(e).success ||
            s()
              .refine((e) => !g({ reason: s() }).safeParse(e).success)
              .safeParse(e).success,
        )
        .refine(
          (e) =>
            g({ canUseMeetings: m(!0).optional() }).safeParse(e).success ||
            g({ reason: s() }).safeParse(e).success,
        )),
      (xt = O([`unresolved`, `resolved`, `error`])),
      (St = T({ status: xt, decision: bt.optional() })
        .refine(
          (e) =>
            !g({ status: m(`resolved`).optional() }).safeParse(e).success ||
            g({ decision: s() }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({ status: m(`unresolved`).optional() }).safeParse(e).success ||
            s()
              .refine((e) => !g({ decision: s() }).safeParse(e).success)
              .safeParse(e).success,
        )),
      (K = T({
        revision: H,
        accountScopeFingerprint: V.nullable(),
        recording: nt,
        recordingSummary: it.optional(),
        meetingsEligibility: St.optional(),
        lifecycle: T({ replacement: rt, bootstrapRecovery: Ke.optional() }),
      })
        .refine(
          (e) =>
            !g({ meetingsEligibility: g({ decision: s() }) }).safeParse(e)
              .success ||
            g({ accountScopeFingerprint: V.optional() }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({
              recording: g({ phase: m(`starting`).optional() }).optional(),
            }).safeParse(e).success ||
            g({
              lifecycle: g({
                replacement: g({
                  allowed: m(!1).optional(),
                  blockedReason: m(`recording-starting`).optional(),
                }).optional(),
              }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({
              recording: g({ phase: m(`recording`).optional() }).optional(),
            }).safeParse(e).success ||
            g({
              lifecycle: g({
                replacement: g({
                  allowed: m(!1).optional(),
                  blockedReason: m(`recording-active`).optional(),
                }).optional(),
              }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({
              recording: g({ phase: m(`stopping`).optional() }).optional(),
            }).safeParse(e).success ||
            g({
              lifecycle: g({
                replacement: g({
                  allowed: m(!1).optional(),
                  blockedReason: m(`recording-stopping`).optional(),
                }).optional(),
              }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({
              recording: g({ phase: m(`unavailable`).optional() }).optional(),
            }).safeParse(e).success ||
            g({
              lifecycle: g({
                replacement: g({
                  allowed: m(!1).optional(),
                  blockedReason: m(`owner-unavailable`).optional(),
                }).optional(),
              }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({
              lifecycle: g({ bootstrapRecovery: s() }).optional(),
            }).safeParse(e).success ||
            g({
              recordingSummary: g({ capturing: m(0).optional() }).optional(),
              recording: g({
                phase: m(`unavailable`).optional(),
                session: L().optional(),
                controls: g({
                  start: g({ enabled: m(!1).optional() }).optional(),
                  stop: g({ enabled: m(!1).optional() }).optional(),
                }).optional(),
              }).optional(),
              lifecycle: g({
                replacement: g({ allowed: m(!1).optional() }).optional(),
              }).optional(),
            }).safeParse(e).success,
        )),
      (Ct = T({
        protocolVersion: m(2),
        ownerEpoch: z,
        companionVersion: c().refine((e) => {
          let t = Array.from(e).length;
          return t >= 1 && t <= 64;
        }),
        capabilities: W,
        state: K,
      })),
      (wt = T({
        accountScopeFingerprint: V,
        revision: H,
        status: O([`ready`, `saving`, `unavailable`]),
        canUpdate: S(),
        values: T({
          calendarRemindersEnabled: S().optional(),
          meetingDetectionEnabled: S().optional(),
          soundEffectsEnabled: S().optional(),
        }),
        availability: T({
          reminders: S().optional(),
          meetingDetection: S().optional(),
          soundEffects: S().optional(),
        }),
      }).refine(
        (e) =>
          !g({ status: O([`saving`, `unavailable`]).optional() }).safeParse(e)
            .success || g({ canUpdate: m(!1).optional() }).safeParse(e).success,
      )),
      (Tt = c()
        .refine((e) => {
          let t = Array.from(e).length;
          return t >= 9 && t <= 2048;
        })
        .regex(RegExp(`^https://`))),
      (Et = T({
        id: c().refine((e) => {
          let t = Array.from(e).length;
          return t >= 1 && t <= 512;
        }),
        title: c().refine((e) => Array.from(e).length <= 512),
        startAtMillis: H,
        endAtMillis: H,
        meetingUrl: Tt.nullable(),
        responseStatus: O([`accepted`, `tentative`, `declined`, `unknown`]),
      })),
      (Dt = T({
        fetchedAt: U,
        generatedAt: U,
        truncated: S(),
        stale: S(),
        events: x(Et).max(100),
      })),
      (Ot = T({
        id: c().refine((e) => {
          let t = Array.from(e).length;
          return t >= 1 && t <= 512;
        }),
        title: c().refine((e) => Array.from(e).length <= 512),
        startedAt: U,
        endedAt: U.nullable(),
        status: O([
          `ready`,
          `joining`,
          `waiting`,
          `recording`,
          `uploading`,
          `processing`,
          `failed`,
        ]),
        isEmpty: S(),
        numShareRecipients: H,
        summaryPageId: c().regex(RegExp(`^page_[0-9a-f]{32}$`)).optional(),
        recordSource: c()
          .refine((e) => {
            let t = Array.from(e).length;
            return t >= 1 && t <= 256;
          })
          .optional(),
        devicePlatform: O([`ios`, `android`]).optional(),
      })),
      (kt = T({
        source: O([`meetings`, `private-notes`]).optional(),
        fetchedAt: U,
        items: x(Ot).max(20),
      })),
      (At = T({
        accountScopeFingerprint: V,
        calendar: Dt.nullable(),
        notes: kt.nullable(),
      })),
      (jt = T({ sessionId: z, outcome: m(`saved`) })),
      (Mt = T({ state: K, completion: jt.optional() })),
      (Nt = E([
        T({
          disposition: m(`accepted`),
          handoffId: z,
          ownerEpoch: z,
          captureAdmissionFenced: m(!0),
        }),
        T({
          disposition: m(`blocked`),
          reason: O([
            `recording-active`,
            `recording-starting`,
            `recording-stopping`,
            `owner-unavailable`,
          ]),
        }),
      ])),
      (Pt = E([Ct, K, wt, At, Mt, dt, ft, Nt])),
      (Ft = O([
        `unsupported-protocol`,
        `unsupported-capability`,
        `invalid-arguments`,
        `owner-changed`,
        `account-changed`,
        `session-mismatch`,
        `recording-active`,
        `recording-unavailable`,
        `permission-required`,
        `permission-denied`,
        `settings-unavailable`,
        `update-blocked`,
        `operation-cancelled`,
        `operation-ambiguous`,
      ])),
      (It = T({
        code: f().int().safe().min(-32768).max(-32e3),
        message: c().refine((e) => {
          let t = Array.from(e).length;
          return t >= 1 && t <= 256;
        }),
        data: T({ kind: Ft }),
      })),
      E([
        T({ jsonrpc: m(`2.0`), id: z, result: Pt }),
        T({ jsonrpc: m(`2.0`), id: z, error: It }),
      ]),
      (Lt = T({
        jsonrpc: m(`2.0`),
        method: m(`companion.stateChanged`),
        params: K,
      })),
      (Rt = T({
        jsonrpc: m(`2.0`),
        method: m(`recording.completed`),
        params: jt,
      })),
      (zt = T({
        jsonrpc: m(`2.0`),
        method: m(`workspace.changed`),
        params: T({
          resource: O([`calendar`, `notes`]),
          accountScopeFingerprint: V,
        }),
      })),
      E([Lt, Rt, zt]),
      (Bt = z),
      (q = V),
      (J = H),
      (Y = U),
      (Vt = W),
      (Ht = Ke),
      (Ut = Ye),
      (Wt = E([
        T({ enabled: m(!0), disabledReason: L().default(null) }),
        T({
          enabled: m(!1),
          disabledReason: O([
            `recording-active`,
            `permission-required`,
            `permission-denied`,
            `companion-unavailable`,
            `recording-unavailable`,
            `update-in-progress`,
          ]),
        }),
      ])),
      (Gt = Ze),
      (X = G),
      (Kt = Qe),
      (qt = T({
        kind: O([
          `permission-required`,
          `permission-denied`,
          `recording-unavailable`,
          `finalization-failed`,
          `companion-unavailable`,
        ]),
        message: c().refine((e) => {
          let t = Array.from(e).length;
          return t >= 1 && t <= 256;
        }),
        action: Kt.nullable().default(null),
      })
        .refine(
          (e) =>
            !g({ kind: m(`permission-required`).optional() }).safeParse(e)
              .success ||
            g({
              action: g({
                kind: m(`request-permission`).optional(),
              }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({ kind: m(`permission-denied`).optional() }).safeParse(e)
              .success ||
            g({
              action: g({
                kind: m(`open-system-settings`).optional(),
              }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({ kind: m(`finalization-failed`).optional() }).safeParse(e)
              .success ||
            g({
              action: g({ kind: m(`retry-stop`).optional() }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({ kind: m(`recording-unavailable`).optional() }).safeParse(e)
              .success ||
            g({
              action: g({ kind: m(`recheck-audio`).optional() })
                .nullable()
                .optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({ kind: m(`companion-unavailable`).optional() }).safeParse(e)
              .success || g({ action: L().optional() }).safeParse(e).success,
        )),
      (Jt = et),
      (Yt = T({
        microphone: Jt,
        systemAudio: Jt,
        warning: c()
          .refine((e) => {
            let t = Array.from(e).length;
            return t >= 1 && t <= 256;
          })
          .nullable()
          .default(null),
      })),
      (Xt = T({
        phase: O([`idle`, `starting`, `recording`, `stopping`, `unavailable`]),
        session: X.nullable().default(null),
        controls: T({ start: Wt, stop: Gt }),
        permissions: T({ microphone: Ut, systemAudio: Ut }),
        notice: qt.nullable().default(null),
        audioSources: Yt.optional(),
      })
        .refine(
          (e) =>
            !g({
              controls: g({
                start: g({ enabled: m(!0).optional() }).optional(),
              }).optional(),
              audioSources: s(),
            }).safeParse(e).success ||
            g({
              audioSources: E([
                g({
                  microphone: m(`ready`).optional(),
                  systemAudio: m(`ready`).optional(),
                }),
                g({
                  microphone: m(`ready`).optional(),
                  systemAudio: m(`device-absent`).optional(),
                }),
                g({
                  microphone: m(`device-absent`).optional(),
                  systemAudio: m(`ready`).optional(),
                }),
              ]).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({
              controls: g({
                stop: g({ enabled: m(!0).optional() }).optional(),
              }).optional(),
            }).safeParse(e).success ||
            g({ session: X.optional() }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({ phase: m(`idle`).optional() }).safeParse(e).success ||
            g({
              session: L().optional(),
              controls: g({
                stop: g({ enabled: m(!1).optional() }).optional(),
              }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({ phase: m(`starting`).optional() }).safeParse(e).success ||
            g({
              controls: g({
                start: g({ enabled: m(!1).optional() }).optional(),
                stop: g({ enabled: m(!1).optional() }).optional(),
              }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({ phase: m(`recording`).optional() }).safeParse(e).success ||
            g({
              session: X.optional(),
              controls: g({
                start: g({
                  enabled: m(!1).optional(),
                  disabledReason: m(`recording-active`).optional(),
                }).optional(),
                stop: g({ enabled: m(!0).optional() }).optional(),
              }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({ phase: m(`stopping`).optional() }).safeParse(e).success ||
            g({
              session: X.optional(),
              controls: g({
                start: g({
                  enabled: m(!1).optional(),
                  disabledReason: m(`recording-active`).optional(),
                }).optional(),
              }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({ phase: m(`unavailable`).optional() }).safeParse(e).success ||
            g({
              session: L().optional(),
              controls: g({
                start: g({ enabled: m(!1).optional() }).optional(),
                stop: g({ enabled: m(!1).optional() }).optional(),
              }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({
              controls: g({
                start: g({ enabled: m(!0).optional() }).optional(),
              }).optional(),
            }).safeParse(e).success ||
            g({ phase: m(`idle`).optional() }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({
              notice: g({
                kind: m(`finalization-failed`).optional(),
              }).optional(),
            }).safeParse(e).success ||
            g({
              phase: m(`stopping`).optional(),
              session: X.optional(),
              controls: g({
                stop: g({ enabled: m(!0).optional() }).optional(),
              }).optional(),
            }).safeParse(e).success,
        )),
      (Zt = E([
        T({ allowed: m(!0), blockedReason: L().default(null) }),
        T({
          allowed: m(!1),
          blockedReason: O([
            `recording-active`,
            `recording-starting`,
            `recording-stopping`,
            `owner-unavailable`,
          ]),
        }),
      ])),
      (Qt = it),
      ($t = ct),
      (en = lt),
      (tn = T({
        items: x(en).max(24),
        totalCount: J,
        nextOffset: J.nullable().default(null),
        revision: c()
          .refine((e) => {
            let t = Array.from(e).length;
            return t >= 64 && t <= 64;
          })
          .regex(RegExp(`^[a-f0-9]{64}$`)),
        historyFailure: $t.optional(),
        hasFailedUploads: S(),
        hasUploadsNeedingSignIn: S(),
      })),
      (nn = T({ accountScopeFingerprint: q, queue: tn })),
      (rn = ft),
      (an = St),
      (Z = T({
        revision: J,
        accountScopeFingerprint: q.nullable().default(null),
        recording: Xt,
        recordingSummary: Qt.optional(),
        meetingsEligibility: an.optional(),
        lifecycle: T({ replacement: Zt, bootstrapRecovery: Ht.optional() }),
      })
        .refine(
          (e) =>
            !g({ meetingsEligibility: g({ decision: s() }) }).safeParse(e)
              .success ||
            g({ accountScopeFingerprint: q.optional() }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({
              recording: g({ phase: m(`starting`).optional() }).optional(),
            }).safeParse(e).success ||
            g({
              lifecycle: g({
                replacement: g({
                  allowed: m(!1).optional(),
                  blockedReason: m(`recording-starting`).optional(),
                }).optional(),
              }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({
              recording: g({ phase: m(`recording`).optional() }).optional(),
            }).safeParse(e).success ||
            g({
              lifecycle: g({
                replacement: g({
                  allowed: m(!1).optional(),
                  blockedReason: m(`recording-active`).optional(),
                }).optional(),
              }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({
              recording: g({ phase: m(`stopping`).optional() }).optional(),
            }).safeParse(e).success ||
            g({
              lifecycle: g({
                replacement: g({
                  allowed: m(!1).optional(),
                  blockedReason: m(`recording-stopping`).optional(),
                }).optional(),
              }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({
              recording: g({ phase: m(`unavailable`).optional() }).optional(),
            }).safeParse(e).success ||
            g({
              lifecycle: g({
                replacement: g({
                  allowed: m(!1).optional(),
                  blockedReason: m(`owner-unavailable`).optional(),
                }).optional(),
              }).optional(),
            }).safeParse(e).success,
        )
        .refine(
          (e) =>
            !g({
              lifecycle: g({ bootstrapRecovery: s() }).optional(),
            }).safeParse(e).success ||
            g({
              recordingSummary: g({ capturing: m(0).optional() }).optional(),
              recording: g({
                phase: m(`unavailable`).optional(),
                session: L().optional(),
                controls: g({
                  start: g({ enabled: m(!1).optional() }).optional(),
                  stop: g({ enabled: m(!1).optional() }).optional(),
                }).optional(),
              }).optional(),
              lifecycle: g({
                replacement: g({ allowed: m(!1).optional() }).optional(),
              }).optional(),
            }).safeParse(e).success,
        )),
      (on = T({
        protocolVersion: m(2),
        ownerEpoch: Bt,
        companionVersion: c().refine((e) => {
          let t = Array.from(e).length;
          return t >= 1 && t <= 64;
        }),
        capabilities: Vt,
        state: Z,
      })),
      (sn = wt),
      (cn = Tt),
      (ln = T({
        id: c().refine((e) => {
          let t = Array.from(e).length;
          return t >= 1 && t <= 512;
        }),
        title: c().refine((e) => Array.from(e).length <= 512),
        startAtMillis: J,
        endAtMillis: J,
        meetingUrl: cn.nullable().default(null),
        responseStatus: O([`accepted`, `tentative`, `declined`, `unknown`]),
      })),
      (un = T({
        fetchedAt: Y,
        generatedAt: Y,
        truncated: S(),
        stale: S(),
        events: x(ln).max(100),
      })),
      (dn = T({
        id: c().refine((e) => {
          let t = Array.from(e).length;
          return t >= 1 && t <= 512;
        }),
        title: c().refine((e) => Array.from(e).length <= 512),
        startedAt: Y,
        endedAt: Y.nullable().default(null),
        status: O([
          `ready`,
          `joining`,
          `waiting`,
          `recording`,
          `uploading`,
          `processing`,
          `failed`,
        ]),
        isEmpty: S(),
        numShareRecipients: J,
        summaryPageId: c().regex(RegExp(`^page_[0-9a-f]{32}$`)).optional(),
        recordSource: c()
          .refine((e) => {
            let t = Array.from(e).length;
            return t >= 1 && t <= 256;
          })
          .optional(),
        devicePlatform: O([`ios`, `android`]).optional(),
      })),
      (fn = T({
        source: O([`meetings`, `private-notes`]).optional(),
        fetchedAt: Y,
        items: x(dn).max(20),
      })),
      (pn = T({
        accountScopeFingerprint: q,
        calendar: un.nullable().default(null),
        notes: fn.nullable().default(null),
      })),
      (mn = jt),
      (hn = T({ state: Z, completion: mn.optional() })),
      (gn = Nt),
      (_n = E([on, Z, sn, pn, hn, nn, rn, gn])),
      (vn = It),
      E([
        T({ jsonrpc: m(`2.0`), id: Bt, result: _n }),
        T({ jsonrpc: m(`2.0`), id: Bt, error: vn }),
      ]),
      (yn = T({
        jsonrpc: m(`2.0`),
        method: m(`companion.stateChanged`),
        params: Z,
      })),
      (bn = Rt),
      (xn = zt),
      E([yn, bn, xn]));
  }))();
}
var Cn, wn, Tn, En;
function Dn() {
  return (Dn = e(() => {
    (Sn(),
      (Cn = t(p(), 1)),
      j(),
      fe(),
      P(),
      he(),
      me(),
      ne(),
      be(),
      Se(),
      ye(),
      u(),
      d(),
      (wn = b({
        ok: m(!0),
        protocolVersion: m(2),
        availability: T({ status: m(`ready`) }).optional(),
        state: s()
          .refine(
            (e) =>
              typeof e == `object` &&
              !!e &&
              !Object.hasOwn(e, `accountScopeFingerprint`) &&
              !Object.hasOwn(e, `uploads`),
          )
          .pipe(Z),
        completion: T({ outcome: m(`saved`) }).optional(),
      })),
      (Tn = v(
        ee,
        ({ get: e }) => {
          let t = e(_e, i).filter(
            (e) =>
              e.entrypoint.type === `global` &&
              (e.pluginId === ge.pluginId || !1),
          );
          return t.length === 1 ? t[0] : null;
        },
        { isEqual: Cn.default },
      )),
      (En = class {
        scope;
        view;
        accountId;
        userId;
        meetingId;
        lifetime = new AbortController();
        retainCount = 0;
        instanceId = Array.from(
          crypto.getRandomValues(new Uint8Array(32)),
          (e) => e.toString(16).padStart(2, `0`),
        ).join(``);
        constructor(e, t, n, r, i) {
          ((this.scope = e),
            (this.view = t),
            (this.accountId = n),
            (this.userId = r),
            (this.meetingId = i));
        }
        retain() {
          return (
            (this.retainCount += 1),
            () => {
              (--this.retainCount,
                queueMicrotask(() => {
                  this.retainCount === 0 && this.lifetime.abort();
                }));
            }
          );
        }
        async read(e) {
          let t = await this.call(`chatgpt_meetings_local_status`, {}, e);
          return t?.state.recording.phase === `idle` ||
            t?.state.recording.session?.meetingId === this.meetingId
            ? t
            : null;
        }
        async stop(e) {
          let t = await this.read(this.lifetime.signal);
          if (
            t?.state.recording.session?.id !== e ||
            !t.state.recording.controls.stop.enabled
          )
            throw Error(`Recording changed before Stop`);
          let n = await this.call(
            `chatgpt_meetings_stop_local`,
            { expectedSessionId: e },
            this.lifetime.signal,
          );
          if (
            n?.completion?.outcome !== `saved` ||
            n.state.recording.phase !== `idle`
          )
            throw Error(`Recording Stop was not confirmed`);
        }
        async call(e, t, r) {
          let i = ve(this.scope, this.accountId, this.userId),
            a = () => {
              if (
                (r.throwIfAborted(),
                this.lifetime.signal.throwIfAborted(),
                i.signal.throwIfAborted(),
                this.scope.get(N) !== this.accountId ||
                  this.scope.get(Tn) !== this.view ||
                  document.visibilityState === `hidden`)
              )
                throw Error(`Page recording context changed`);
            };
          try {
            a();
            let r = n({
                server: this.view.server,
                toolScope: this.view.toolScope ?? null,
                toolName: e,
                toolArguments: t,
                tools: this.view.serverTools,
              }),
              i = this.scope.get(y).data?.version,
              o = await xe(
                this.scope,
                this.view.hostId,
                this.view.server,
                r.name,
                t,
                {
                  beforeRequest: a,
                  retryOnTransportClosed: !1,
                  requestOptions: { timeoutMs: 15e3 },
                  hostToolCallMetadata: {
                    "chatgpt-meetings/app-instance-id": this.instanceId,
                    ...(i == null
                      ? {}
                      : { "chatgpt-meetings/codex-app-version": i }),
                  },
                },
              );
            a();
            let ee = wn.safeParse(o.structuredContent);
            return o.isError !== !0 && ee.success ? ee.data : null;
          } finally {
            i.stop();
          }
        }
      }));
  }))();
}
function On(e) {
  let t = (0, Mn.c)(3),
    n = pe(Tn),
    r;
  return (
    t[0] !== e || t[1] !== n
      ? ((r =
          n == null
            ? (0, $.jsx)($.Fragment, { children: e.fallback })
            : (0, $.jsx)(
                kn,
                { ...e, view: n },
                JSON.stringify([e.accountId, e.userId, e.meetingId, n]),
              )),
        (t[0] = e),
        (t[1] = n),
        (t[2] = r))
      : (r = t[2]),
    r
  );
}
function kn(e) {
  let t = (0, Mn.c)(53),
    {
      accountId: n,
      userId: r,
      meetingId: i,
      visible: a,
      view: o,
      fallback: s,
      processing: c,
      children: l,
    } = e,
    u = de(ee),
    d = re(),
    f;
  t[0] !== n || t[1] !== i || t[2] !== u || t[3] !== r || t[4] !== o
    ? ((f = () => new En(u, o, n, r, i)),
      (t[0] = n),
      (t[1] = i),
      (t[2] = u),
      (t[3] = r),
      (t[4] = o),
      (t[5] = f))
    : (f = t[5]);
  let [p] = (0, Q.useState)(f),
    [m, ne] = (0, Q.useState)(!1),
    h = se(),
    g;
  t[6] !== n || t[7] !== i || t[8] !== r || t[9] !== o
    ? ((g = [`meeting-page-local-recording`, n, r, i, o]),
      (t[6] = n),
      (t[7] = i),
      (t[8] = r),
      (t[9] = o),
      (t[10] = g))
    : (g = t[10]);
  let _ = g,
    v = (0, Q.useRef)(!1),
    y,
    b;
  (t[11] === p
    ? ((y = t[12]), (b = t[13]))
    : ((y = () => p.retain()),
      (b = [p]),
      (t[11] = p),
      (t[12] = y),
      (t[13] = b)),
    (0, Q.useEffect)(y, b));
  let x;
  t[14] !== p || t[15] !== i || t[16] !== h || t[17] !== _
    ? ((x = async (e) => {
        let { signal: t } = e,
          n = await p.read(t),
          r = h.getQueryData(_);
        return {
          response: n,
          stopped:
            r?.stopped === !0 ||
            (n?.state.recording.phase === `idle` &&
              r?.response?.state.recording.session?.meetingId === i),
        };
      }),
      (t[14] = p),
      (t[15] = i),
      (t[16] = h),
      (t[17] = _),
      (t[18] = x))
    : (x = t[18]);
  let S = a && p.view === o,
    C;
  t[19] !== _ || t[20] !== x || t[21] !== S
    ? ((C = {
        queryKey: _,
        queryFn: x,
        enabled: S,
        staleTime: 0,
        gcTime: 9e5,
        retry: !1,
        refetchInterval: jn,
      }),
      (t[19] = _),
      (t[20] = x),
      (t[21] = S),
      (t[22] = C))
    : (C = t[22]);
  let { data: w, refetch: T } = ce(C),
    E = w?.response?.state.recording.session;
  if (
    w?.stopped ||
    (w?.response?.state.recording.phase === `stopping` &&
      (m || !w.response.state.recording.controls.stop.enabled))
  ) {
    let e;
    return (
      t[23] === c
        ? (e = t[24])
        : ((e = (0, $.jsx)($.Fragment, { children: c })),
          (t[23] = c),
          (t[24] = e)),
      e
    );
  }
  if (
    p.view !== o ||
    E == null ||
    !w?.response?.state.recording.controls.stop.enabled
  ) {
    let e;
    return (
      t[25] === s
        ? (e = t[26])
        : ((e = (0, $.jsx)($.Fragment, { children: s })),
          (t[25] = s),
          (t[26] = e)),
      e
    );
  }
  let D;
  t[27] === d
    ? (D = t[28])
    : ((D = d.formatMessage({
        id: `codex.space.page.meeting.stop`,
        defaultMessage: `Stop recording`,
        description: `Stop the local recording associated with this meeting Page`,
      })),
      (t[27] = d),
      (t[28] = D));
  let O = D,
    k = m || !a,
    A;
  t[29] !== p ||
  t[30] !== d ||
  t[31] !== h ||
  t[32] !== _ ||
  t[33] !== T ||
  t[34] !== u ||
  t[35] !== E
    ? ((A = () => {
        v.current ||
          ((v.current = !0),
          ne(!0),
          p
            .stop(E.id)
            .then(() => {
              p.lifetime.signal.aborted ||
                (h.cancelQueries({ queryKey: _ }), h.setQueryData(_, An));
            })
            .catch(() => {
              p.lifetime.signal.aborted ||
                u.get(oe).danger(
                  d.formatMessage({
                    id: `codex.space.page.meeting.stopFailed`,
                    defaultMessage: `Couldn’t confirm the recording stopped. Check Meetings and try again.`,
                    description: `Shown when stopping the Page's recording fails or its result is uncertain`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `codex.space.page.meeting.stopFailed`,
                    },
                  },
                );
            })
            .finally(() => {
              ((v.current = !1), p.lifetime.signal.aborted || (ne(!1), T()));
            }));
      }),
      (t[29] = p),
      (t[30] = d),
      (t[31] = h),
      (t[32] = _),
      (t[33] = T),
      (t[34] = u),
      (t[35] = E),
      (t[36] = A))
    : (A = t[36]);
  let j;
  t[37] === m
    ? (j = t[38])
    : ((j =
        !m &&
        (0, $.jsx)(ue, {
          icon: { assets: { 16: te, 20: ie } },
          className: `text-danger`,
        })),
      (t[37] = m),
      (t[38] = j));
  let M;
  t[39] !== O || t[40] !== m || t[41] !== A || t[42] !== j || t[43] !== k
    ? ((M = (0, $.jsx)(le, {
        "aria-label": O,
        disabled: k,
        loading: m,
        uniform: !0,
        onClick: A,
        children: j,
      })),
      (t[39] = O),
      (t[40] = m),
      (t[41] = A),
      (t[42] = j),
      (t[43] = k),
      (t[44] = M))
    : (M = t[44]);
  let N;
  t[45] !== O || t[46] !== M
    ? ((N = (0, $.jsx)(ae, { tooltipContent: O, children: M })),
      (t[45] = O),
      (t[46] = M),
      (t[47] = N))
    : (N = t[47]);
  let P = N,
    F;
  t[48] !== l || t[49] !== P
    ? ((F = l ? l(P) : P), (t[48] = l), (t[49] = P), (t[50] = F))
    : (F = t[50]);
  let I;
  return (
    t[51] === F
      ? (I = t[52])
      : ((I = (0, $.jsx)($.Fragment, { children: F })),
        (t[51] = F),
        (t[52] = I)),
    I
  );
}
function An(e) {
  return { response: e?.response ?? null, stopped: !0 };
}
function jn(e) {
  return e.state.data?.stopped ||
    e.state.data?.response?.state.recording.phase === `idle`
    ? !1
    : e.state.fetchFailureCount > 0
      ? Math.min(3e4, 1e3 * 2 ** Math.min(e.state.fetchFailureCount, 5))
      : e.state.data?.response == null
        ? 4e3
        : 1e3;
}
var Mn, Q, $;
function Nn() {
  return (Nn = e(() => {
    ((Mn = F()),
      o(),
      C(),
      I(),
      M(),
      j(),
      (Q = k()),
      h(),
      D(),
      w(),
      _(),
      u(),
      a(),
      Dn(),
      ($ = A()));
  }))();
}
Nn();
export { On as PageRecordingControl };
//# sourceMappingURL=recording-control-1dc10c07e290.js.map
