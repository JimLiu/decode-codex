import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  GS as n,
  KS as r,
  Nin as i,
  Oin as a,
  Rin as o,
  US as s,
  YS as c,
  ZS as ee,
  cfn as l,
  eC as u,
  eln as d,
  sfn as f,
  tC as p,
} from "./app-shared-122c56612a72.js";
import { Xwn as m } from "./app-initial-69cd8dbddec5.js";
import { n as h, t as g } from "./writing-block-theme-61c0ed2a12ed.js";
var te, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    ((te = `_capture_78pkt_1`),
      (_ = `_summary_78pkt_8`),
      (v = `_pageSummary_78pkt_9`),
      (y = `_summaryText_78pkt_16`),
      (b = `_recording_78pkt_20`),
      (x = `_metadata_78pkt_24`),
      (S = `_help_78pkt_39`),
      (C = `_error_78pkt_44`),
      (w = `_filters_78pkt_49`),
      (T = `_navigation_78pkt_50`),
      (E = `_field_78pkt_59`),
      (D = `_button_78pkt_73`),
      (O = `_events_78pkt_102`),
      (k = `_event_78pkt_102`),
      (A = `_eventSummary_78pkt_115`),
      (j = `_eventPosition_78pkt_124`),
      (M = `_eventName_78pkt_129`),
      (N = `_eventCategory_78pkt_133`),
      (P = `_eventDetails_78pkt_137`),
      (F = `_empty_78pkt_157`),
      (I = {
        capture: te,
        summary: _,
        pageSummary: v,
        summaryText: y,
        recording: b,
        metadata: x,
        help: S,
        error: C,
        filters: w,
        navigation: T,
        field: E,
        button: D,
        events: O,
        event: k,
        eventSummary: A,
        eventPosition: j,
        eventName: M,
        eventCategory: N,
        eventDetails: P,
        empty: F,
      }));
  }))();
}
function ne(e) {
  let t = (0, R.c)(22),
    { event: n } = e,
    r = o(),
    [a, s] = (0, re.useState)(!1),
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (e) => s(e.currentTarget.open)), (t[0] = c))
    : (c = t[0]);
  let ee = n.id,
    l;
  t[1] !== n.elapsedMs || t[2] !== r
    ? ((l = r.formatNumber(n.elapsedMs / 1e3, {
        minimumFractionDigits: 3,
        maximumFractionDigits: 3,
      })),
      (t[1] = n.elapsedMs),
      (t[2] = r),
      (t[3] = l))
    : (l = t[3]);
  let u;
  t[4] !== n.id || t[5] !== l
    ? ((u = (0, z.jsx)(`span`, {
        className: I.eventPosition,
        children: (0, z.jsx)(i, {
          id: `multiplayer.debug.eventPosition`,
          defaultMessage: `#{id, number} · +{seconds} s`,
          values: { id: ee, seconds: l },
        }),
      })),
      (t[4] = n.id),
      (t[5] = l),
      (t[6] = u))
    : (u = t[6]);
  let d;
  t[7] === n.name
    ? (d = t[8])
    : ((d = (0, z.jsx)(`span`, { className: I.eventName, children: n.name })),
      (t[7] = n.name),
      (t[8] = d));
  let f;
  t[9] === n.category
    ? (f = t[10])
    : ((f = (0, z.jsx)(`span`, {
        className: I.eventCategory,
        children: n.category,
      })),
      (t[9] = n.category),
      (t[10] = f));
  let p;
  t[11] !== u || t[12] !== d || t[13] !== f
    ? ((p = (0, z.jsxs)(`summary`, {
        className: I.eventSummary,
        children: [u, d, f],
      })),
      (t[11] = u),
      (t[12] = d),
      (t[13] = f),
      (t[14] = p))
    : (p = t[14]);
  let m;
  t[15] !== n.data || t[16] !== n.timestamp || t[17] !== a
    ? ((m = a
        ? (0, z.jsxs)(`div`, {
            className: I.eventDetails,
            children: [
              (0, z.jsx)(`time`, {
                dateTime: n.timestamp,
                children: n.timestamp,
              }),
              (0, z.jsx)(`pre`, { children: JSON.stringify(n.data, null, 2) }),
            ],
          })
        : null),
      (t[15] = n.data),
      (t[16] = n.timestamp),
      (t[17] = a),
      (t[18] = m))
    : (m = t[18]);
  let h;
  return (
    t[19] !== p || t[20] !== m
      ? ((h = (0, z.jsx)(`li`, {
          className: I.event,
          children: (0, z.jsxs)(`details`, { onToggle: c, children: [p, m] }),
        })),
        (t[19] = p),
        (t[20] = m),
        (t[21] = h))
      : (h = t[21]),
    h
  );
}
var R, re, z;
function ie() {
  return (ie = e(() => {
    ((R = f()), (re = l()), a(), L(), (z = d()));
  }))();
}
function B(e) {
  let t = (0, V.c)(148),
    { capture: n, onDownload: r } = e,
    a = o(),
    s = (0, H.useSyncExternalStore)(n.subscribe, n.getState, n.getState),
    [c, ee] = (0, H.useState)(0),
    [l, u] = (0, H.useState)(null),
    [d, f] = (0, H.useState)(`all`),
    [p, m] = (0, H.useState)(``),
    [g, te] = (0, H.useState)(null),
    _ = (0, H.useId)(),
    v = (0, H.useId)(),
    y,
    b,
    x,
    S,
    C,
    w,
    T,
    E,
    D,
    O,
    k,
    A,
    j,
    M,
    N;
  if (
    t[0] !== n ||
    t[1] !== d ||
    t[2] !== _ ||
    t[3] !== g ||
    t[4] !== l ||
    t[5] !== a ||
    t[6] !== r ||
    t[7] !== c ||
    t[8] !== p ||
    t[9] !== v ||
    t[10] !== s.byteCount ||
    t[11] !== s.closed ||
    t[12] !== s.documentId ||
    t[13] !== s.error ||
    t[14] !== s.eventCount ||
    t[15] !== s.events
  ) {
    let e = l ?? s.events.filter((e) => e.id > c),
      o = e[0],
      P = e.at(-1),
      F = o != null && o.id > 1,
      L = l != null && P != null && P.id < s.eventCount,
      ne = p.trim().toLowerCase();
    y = e
      .filter(
        (e) =>
          (d === `all` || e.category === d) &&
          (ne === `` ||
            e.name.toLowerCase().includes(ne) ||
            JSON.stringify(e.data)?.toLowerCase().includes(ne)),
      )
      .reverse();
    let R;
    t[31] !== n || t[32] !== r
      ? ((R = async () => {
          te(null);
          try {
            await r(
              new Blob([n.exportJSONL()], { type: `application/x-ndjson` }),
              `multiplayer-${n.sessionId}.jsonl`,
            );
          } catch (e) {
            let t = e;
            te(t instanceof Error ? t.message : String(t));
          }
        }),
        (t[31] = n),
        (t[32] = r),
        (t[33] = R))
      : (R = t[33]);
    let re = R;
    ((O = I.capture), (k = h));
    let z = s.closed,
      ie = s.eventCount,
      B;
    t[34] !== a || t[35] !== s.byteCount
      ? ((B = a.formatNumber(s.byteCount / 1024, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        })),
        (t[34] = a),
        (t[35] = s.byteCount),
        (t[36] = B))
      : (B = t[36]);
    let V;
    t[37] !== s.closed || t[38] !== s.eventCount || t[39] !== B
      ? ((V = (0, U.jsx)(`p`, {
          className: I.recording,
          children: (0, U.jsx)(i, {
            id: `multiplayer.debug.summary`,
            defaultMessage: `{closed, select, true {Session closed} other {Recording}} · {count, plural, one {# event} other {# events}} · {size} KiB`,
            values: { closed: z, count: ie, size: B },
          }),
        })),
        (t[37] = s.closed),
        (t[38] = s.eventCount),
        (t[39] = B),
        (t[40] = V))
      : (V = t[40]);
    let H;
    t[41] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((H = (0, U.jsx)(`dt`, {
          children: (0, U.jsx)(i, {
            id: `multiplayer.debug.documentId`,
            defaultMessage: `Document ID`,
          }),
        })),
        (t[41] = H))
      : (H = t[41]);
    let W;
    t[42] === s.documentId
      ? (W = t[43])
      : ((W =
          s.documentId ??
          (0, U.jsx)(i, {
            id: `multiplayer.debug.waitingForDocument`,
            defaultMessage: `Waiting for document`,
          })),
        (t[42] = s.documentId),
        (t[43] = W));
    let G;
    t[44] === W
      ? (G = t[45])
      : ((G = (0, U.jsx)(`dd`, { children: W })), (t[44] = W), (t[45] = G));
    let K;
    t[46] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((K = (0, U.jsx)(`dt`, {
          children: (0, U.jsx)(i, {
            id: `multiplayer.debug.captureId`,
            defaultMessage: `Capture ID`,
          }),
        })),
        (t[46] = K))
      : (K = t[46]);
    let q;
    t[47] === n.sessionId
      ? (q = t[48])
      : ((q = (0, U.jsx)(`dd`, { children: n.sessionId })),
        (t[47] = n.sessionId),
        (t[48] = q));
    let J;
    t[49] !== G || t[50] !== q
      ? ((J = (0, U.jsxs)(`dl`, {
          className: I.metadata,
          children: [H, G, K, q],
        })),
        (t[49] = G),
        (t[50] = q),
        (t[51] = J))
      : (J = t[51]);
    let Y;
    t[52] !== V || t[53] !== J
      ? ((Y = (0, U.jsxs)(`div`, {
          className: I.summaryText,
          children: [V, J],
        })),
        (t[52] = V),
        (t[53] = J),
        (t[54] = Y))
      : (Y = t[54]);
    let X;
    t[55] === re
      ? (X = t[56])
      : ((X = () => void re()), (t[55] = re), (t[56] = X));
    let se;
    t[57] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((se = (0, U.jsx)(i, {
          id: `multiplayer.debug.download`,
          defaultMessage: `Download full capture`,
        })),
        (t[57] = se))
      : (se = t[57]);
    let Z;
    (t[58] === X
      ? (Z = t[59])
      : ((Z = (0, U.jsx)(`button`, {
          className: I.button,
          type: `button`,
          onClick: X,
          children: se,
        })),
        (t[58] = X),
        (t[59] = Z)),
      t[60] !== Y || t[61] !== Z
        ? ((A = (0, U.jsxs)(`div`, { className: I.summary, children: [Y, Z] })),
          (t[60] = Y),
          (t[61] = Z),
          (t[62] = A))
        : (A = t[62]),
      t[63] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((j = (0, U.jsx)(`p`, {
            className: I.help,
            children: (0, U.jsx)(i, {
              id: `multiplayer.debug.recordingHelp`,
              defaultMessage: `Recording starts when the note opens. Download includes the full session history`,
            }),
          })),
          (t[63] = j))
        : (j = t[63]),
      t[64] === s.error
        ? (M = t[65])
        : ((M =
            s.error == null
              ? null
              : (0, U.jsx)(`p`, {
                  className: I.error,
                  role: `alert`,
                  children: (0, U.jsx)(i, {
                    id: `multiplayer.debug.recordingError`,
                    defaultMessage: `Recording error: {error}. The download may be incomplete`,
                    values: { error: s.error },
                  }),
                })),
          (t[64] = s.error),
          (t[65] = M)),
      t[66] === g
        ? (N = t[67])
        : ((N =
            g == null
              ? null
              : (0, U.jsx)(`p`, {
                  className: I.error,
                  role: `alert`,
                  children: (0, U.jsx)(i, {
                    id: `multiplayer.debug.downloadError`,
                    defaultMessage: `Download failed: {error}`,
                    values: { error: g },
                  }),
                })),
          (t[66] = g),
          (t[67] = N)));
    let ce;
    t[68] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((ce = (0, U.jsx)(i, {
          id: `multiplayer.debug.category`,
          defaultMessage: `Category on this page`,
        })),
        (t[68] = ce))
      : (ce = t[68]);
    let le;
    t[69] === _
      ? (le = t[70])
      : ((le = (0, U.jsx)(`label`, { htmlFor: _, children: ce })),
        (t[69] = _),
        (t[70] = le));
    let ue;
    t[71] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((ue = (e) => f(e.currentTarget.value)), (t[71] = ue))
      : (ue = t[71]);
    let de;
    t[72] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((de = (0, U.jsx)(`option`, {
          value: `all`,
          children: (0, U.jsx)(i, {
            id: `multiplayer.debug.category.all`,
            defaultMessage: `All events`,
          }),
        })),
        (t[72] = de))
      : (de = t[72]);
    let fe;
    t[73] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((fe = (0, U.jsx)(`option`, {
          value: `socket`,
          children: (0, U.jsx)(i, {
            id: `multiplayer.debug.category.socket`,
            defaultMessage: `Socket messages`,
          }),
        })),
        (t[73] = fe))
      : (fe = t[73]);
    let pe;
    t[74] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((pe = (0, U.jsx)(`option`, {
          value: `connection`,
          children: (0, U.jsx)(i, {
            id: `multiplayer.debug.category.connection`,
            defaultMessage: `Connections`,
          }),
        })),
        (t[74] = pe))
      : (pe = t[74]);
    let me;
    t[75] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((me = (0, U.jsx)(`option`, {
          value: `admission`,
          children: (0, U.jsx)(i, {
            id: `multiplayer.debug.category.admission`,
            defaultMessage: `Admission`,
          }),
        })),
        (t[75] = me))
      : (me = t[75]);
    let he;
    t[76] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((he = (0, U.jsx)(`option`, {
          value: `storage`,
          children: (0, U.jsx)(i, {
            id: `multiplayer.debug.category.storage`,
            defaultMessage: `Document rows loaded and saved`,
          }),
        })),
        (t[76] = he))
      : (he = t[76]);
    let ge;
    t[77] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((ge = (0, U.jsx)(`option`, {
          value: `document`,
          children: (0, U.jsx)(i, {
            id: `multiplayer.debug.category.document`,
            defaultMessage: `Document history`,
          }),
        })),
        (t[77] = ge))
      : (ge = t[77]);
    let _e;
    t[78] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((_e = (0, U.jsx)(`option`, {
          value: `session`,
          children: (0, U.jsx)(i, {
            id: `multiplayer.debug.category.session`,
            defaultMessage: `Session lifecycle`,
          }),
        })),
        (t[78] = _e))
      : (_e = t[78]);
    let ve;
    t[79] !== d || t[80] !== _
      ? ((ve = (0, U.jsxs)(`select`, {
          id: _,
          name: `multiplayer-debug-category`,
          value: d,
          onChange: ue,
          children: [de, fe, pe, me, he, ge, _e],
        })),
        (t[79] = d),
        (t[80] = _),
        (t[81] = ve))
      : (ve = t[81]);
    let ye;
    t[82] !== le || t[83] !== ve
      ? ((ye = (0, U.jsxs)(`div`, { className: I.field, children: [le, ve] })),
        (t[82] = le),
        (t[83] = ve),
        (t[84] = ye))
      : (ye = t[84]);
    let be;
    t[85] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((be = (0, U.jsx)(i, {
          id: `multiplayer.debug.search`,
          defaultMessage: `Search names and payloads on this page`,
        })),
        (t[85] = be))
      : (be = t[85]);
    let xe;
    t[86] === v
      ? (xe = t[87])
      : ((xe = (0, U.jsx)(`label`, { htmlFor: v, children: be })),
        (t[86] = v),
        (t[87] = xe));
    let Se;
    t[88] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((Se = (e) => m(e.currentTarget.value)), (t[88] = Se))
      : (Se = t[88]);
    let Ce;
    t[89] !== p || t[90] !== v
      ? ((Ce = (0, U.jsx)(`input`, {
          id: v,
          name: `multiplayer-debug-search`,
          type: `search`,
          value: p,
          onChange: Se,
        })),
        (t[89] = p),
        (t[90] = v),
        (t[91] = Ce))
      : (Ce = t[91]);
    let we;
    (t[92] !== xe || t[93] !== Ce
      ? ((we = (0, U.jsxs)(`div`, { className: I.field, children: [xe, Ce] })),
        (t[92] = xe),
        (t[93] = Ce),
        (t[94] = we))
      : (we = t[94]),
      t[95] !== ye || t[96] !== we
        ? ((x = (0, U.jsxs)(`div`, {
            className: I.filters,
            children: [ye, we],
          })),
          (t[95] = ye),
          (t[96] = we),
          (t[97] = x))
        : (x = t[97]));
    let Te = (0, U.jsx)(`p`, {
        className: I.help,
        children: (0, U.jsx)(i, {
          id: `multiplayer.debug.pageSummary`,
          defaultMessage: `{live, select, true {Live preview} other {Capture history}} · Events {first, number}–{last, number} of {total, number}`,
          values: {
            live: l == null,
            first: o?.id ?? 0,
            last: P?.id ?? 0,
            total: s.eventCount,
          },
        }),
      }),
      Q;
    t[98] === s.eventCount
      ? (Q = t[99])
      : ((Q = () => {
          (ee(s.eventCount), u(null));
        }),
        (t[98] = s.eventCount),
        (t[99] = Q));
    let Ee;
    t[100] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((Ee = (0, U.jsx)(i, {
          id: `multiplayer.debug.clearPreview`,
          defaultMessage: `Clear live preview`,
        })),
        (t[100] = Ee))
      : (Ee = t[100]);
    let De;
    (t[101] === Q
      ? (De = t[102])
      : ((De = (0, U.jsx)(`button`, {
          className: I.button,
          type: `button`,
          onClick: Q,
          children: Ee,
        })),
        (t[101] = Q),
        (t[102] = De)),
      t[103] !== Te || t[104] !== De
        ? ((S = (0, U.jsxs)(`div`, {
            className: I.pageSummary,
            children: [Te, De],
          })),
          (t[103] = Te),
          (t[104] = De),
          (t[105] = S))
        : (S = t[105]));
    let Oe;
    t[106] === a
      ? (Oe = t[107])
      : ((Oe = a.formatMessage({
          id: `multiplayer.debug.historyPages`,
          defaultMessage: `Capture history pages`,
        })),
        (t[106] = a),
        (t[107] = Oe));
    let ke;
    t[108] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((ke = (0, U.jsx)(i, {
          id: `multiplayer.debug.older`,
          defaultMessage: `Older`,
        })),
        (t[108] = ke))
      : (ke = t[108]);
    let Ae = (0, U.jsx)(`button`, {
        className: I.button,
        type: `button`,
        "aria-disabled": !F,
        onClick: (e) => {
          if (!F || o == null) {
            e.preventDefault();
            return;
          }
          u(n.readEvents(o.id));
        },
        children: ke,
      }),
      je;
    t[109] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((je = (0, U.jsx)(i, {
          id: `multiplayer.debug.newer`,
          defaultMessage: `Newer`,
        })),
        (t[109] = je))
      : (je = t[109]);
    let Me = (0, U.jsx)(`button`, {
        className: I.button,
        type: `button`,
        "aria-disabled": !L,
        onClick: (e) => {
          if (!L || P == null) {
            e.preventDefault();
            return;
          }
          u(n.readEvents(Math.min(P.id + oe + 1, s.eventCount + 1)));
        },
        children: je,
      }),
      Ne = l == null,
      Pe,
      Fe;
    t[110] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((Pe = () => u(null)),
        (Fe = (0, U.jsx)(i, {
          id: `multiplayer.debug.live`,
          defaultMessage: `Live`,
        })),
        (t[110] = Pe),
        (t[111] = Fe))
      : ((Pe = t[110]), (Fe = t[111]));
    let Ie;
    t[112] === Ne
      ? (Ie = t[113])
      : ((Ie = (0, U.jsx)(`button`, {
          className: I.button,
          type: `button`,
          "aria-pressed": Ne,
          onClick: Pe,
          children: Fe,
        })),
        (t[112] = Ne),
        (t[113] = Ie));
    let $;
    (t[114] !== n || t[115] !== l || t[116] !== c || t[117] !== s.eventCount
      ? (($ =
          l == null && c > 0
            ? (0, U.jsx)(`button`, {
                className: I.button,
                type: `button`,
                onClick: () => u(n.readEvents(s.eventCount + 1)),
                children: (0, U.jsx)(i, {
                  id: `multiplayer.debug.browseHistory`,
                  defaultMessage: `Browse history`,
                }),
              })
            : null),
        (t[114] = n),
        (t[115] = l),
        (t[116] = c),
        (t[117] = s.eventCount),
        (t[118] = $))
      : ($ = t[118]),
      t[119] !== Oe ||
      t[120] !== Ae ||
      t[121] !== Me ||
      t[122] !== Ie ||
      t[123] !== $
        ? ((C = (0, U.jsxs)(`nav`, {
            className: I.navigation,
            "aria-label": Oe,
            children: [Ae, Me, Ie, $],
          })),
          (t[119] = Oe),
          (t[120] = Ae),
          (t[121] = Me),
          (t[122] = Ie),
          (t[123] = $),
          (t[124] = C))
        : (C = t[124]),
      (w = (0, U.jsx)(`p`, {
        className: I.help,
        children: (0, U.jsx)(i, {
          id: `multiplayer.debug.matches`,
          defaultMessage: `{count, plural, one {# match} other {# matches}} on this page, newest first`,
          values: { count: y.length },
        }),
      })),
      t[125] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((T = (0, U.jsx)(`p`, {
            className: I.help,
            children: (0, U.jsx)(i, {
              id: `multiplayer.debug.filterHelp`,
              defaultMessage: `Filters and clearing the preview only change what appears here`,
            }),
          })),
          (t[125] = T))
        : (T = t[125]),
      (b = I.events),
      t[126] === a
        ? (E = t[127])
        : ((E = a.formatMessage({
            id: `multiplayer.debug.events`,
            defaultMessage: `Captured events`,
          })),
          (t[126] = a),
          (t[127] = E)),
      (D = y.map(ae)),
      (t[0] = n),
      (t[1] = d),
      (t[2] = _),
      (t[3] = g),
      (t[4] = l),
      (t[5] = a),
      (t[6] = r),
      (t[7] = c),
      (t[8] = p),
      (t[9] = v),
      (t[10] = s.byteCount),
      (t[11] = s.closed),
      (t[12] = s.documentId),
      (t[13] = s.error),
      (t[14] = s.eventCount),
      (t[15] = s.events),
      (t[16] = y),
      (t[17] = b),
      (t[18] = x),
      (t[19] = S),
      (t[20] = C),
      (t[21] = w),
      (t[22] = T),
      (t[23] = E),
      (t[24] = D),
      (t[25] = O),
      (t[26] = k),
      (t[27] = A),
      (t[28] = j),
      (t[29] = M),
      (t[30] = N));
  } else
    ((y = t[16]),
      (b = t[17]),
      (x = t[18]),
      (S = t[19]),
      (C = t[20]),
      (w = t[21]),
      (T = t[22]),
      (E = t[23]),
      (D = t[24]),
      (O = t[25]),
      (k = t[26]),
      (A = t[27]),
      (j = t[28]),
      (M = t[29]),
      (N = t[30]));
  let P;
  t[128] === y.length
    ? (P = t[129])
    : ((P =
        y.length === 0
          ? (0, U.jsx)(`li`, {
              className: I.empty,
              children: (0, U.jsx)(i, {
                id: `multiplayer.debug.empty`,
                defaultMessage: `No matching events on this page`,
              }),
            })
          : null),
      (t[128] = y.length),
      (t[129] = P));
  let F;
  t[130] !== b || t[131] !== P || t[132] !== E || t[133] !== D
    ? ((F = (0, U.jsxs)(`ol`, {
        className: b,
        "aria-label": E,
        children: [D, P],
      })),
      (t[130] = b),
      (t[131] = P),
      (t[132] = E),
      (t[133] = D),
      (t[134] = F))
    : (F = t[134]);
  let L;
  return (
    t[135] !== x ||
    t[136] !== S ||
    t[137] !== C ||
    t[138] !== w ||
    t[139] !== T ||
    t[140] !== F ||
    t[141] !== O ||
    t[142] !== k ||
    t[143] !== A ||
    t[144] !== j ||
    t[145] !== M ||
    t[146] !== N
      ? ((L = (0, U.jsxs)(`div`, {
          className: O,
          style: k,
          children: [A, j, M, N, x, S, C, w, T, F],
        })),
        (t[135] = x),
        (t[136] = S),
        (t[137] = C),
        (t[138] = w),
        (t[139] = T),
        (t[140] = F),
        (t[141] = O),
        (t[142] = k),
        (t[143] = A),
        (t[144] = j),
        (t[145] = M),
        (t[146] = N),
        (t[147] = L))
      : (L = t[147]),
    L
  );
}
function ae(e) {
  return (0, U.jsx)(ne, { event: e }, e.id);
}
var V, H, U, oe;
function W() {
  return (W = e(() => {
    ((V = f()), (H = l()), a(), g(), ie(), L(), (U = d()), (oe = 300));
  }))();
}
function G(e) {
  let a = (0, K.c)(9),
    { capture: o, onClose: c } = e,
    l;
  a[0] === c
    ? (l = a[1])
    : ((l = (e) => {
        e || c();
      }),
      (a[0] = c),
      (a[1] = l));
  let d;
  a[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, q.jsx)(u, {
        children: (0, q.jsx)(i, {
          id: `multiplayer.debug.title`,
          defaultMessage: `Multiplayer note capture`,
          description: `Title of the developer inspector showing a shared Library note's recorded synchronization activity`,
        }),
      })),
      (a[2] = d))
    : (d = a[2]);
  let f;
  a[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, q.jsx)(n, {
        title: d,
        subtitle: (0, q.jsx)(t, {
          children: (0, q.jsx)(i, {
            id: `multiplayer.debug.description`,
            defaultMessage: `Admission, socket traffic, storage, and document history`,
            description: `Description of the developer capture inspector for a shared Library note; admission means authorization to connect to the note`,
          }),
        }),
      })),
      (a[3] = f))
    : (f = a[3]);
  let p;
  a[4] === o
    ? (p = a[5])
    : ((p = (0, q.jsxs)(s, {
        size: `full`,
        children: [
          f,
          (0, q.jsx)(r, {
            className: `min-h-0 flex-1 overflow-y-auto`,
            children: (0, q.jsx)(B, { capture: o, onDownload: m }, o.sessionId),
          }),
        ],
      })),
      (a[4] = o),
      (a[5] = p));
  let h;
  return (
    a[6] !== l || a[7] !== p
      ? ((h = (0, q.jsx)(ee, {
          open: !0,
          size: `xxxwideTall`,
          onOpenChange: l,
          children: p,
        })),
        (a[6] = l),
        (a[7] = p),
        (a[8] = h))
      : (h = a[8]),
    h
  );
}
var K, q;
function J() {
  return (J = e(() => {
    ((K = f()), W(), a(), p(), c(), (q = d()));
  }))();
}
J();
export { G as MultiplayerDebugPanel };
//# sourceMappingURL=debug-panel-44f84b3d8a2c.js.map
