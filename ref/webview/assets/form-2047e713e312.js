import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5 as t,
  Din as n,
  F3 as r,
  Hcn as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  Qcn as l,
  Rin as u,
  S7 as d,
  Ucn as f,
  W8 as p,
  bE as m,
  c6 as h,
  cfn as g,
  d6 as _,
  eln as v,
  gtt as y,
  q7 as b,
  sfn as x,
  vtt as S,
  win as C,
  xE as w,
} from "./app-shared-122c56612a72.js";
import {
  Ju as T,
  Q7 as E,
  Yln as D,
  _d as O,
  dd as k,
  gd as ee,
  hd as A,
  md as j,
  pd as M,
  qln as te,
  qu as N,
  t9 as P,
} from "./app-initial-69cd8dbddec5.js";
import { n as ne, t as F } from "./DatePicker-8cabde08f47b.js";
import { n as I, t as L } from "./PlatformUIKitProvider-640386cd109b.js";
function R(e, t) {
  let n = H(e),
    r = U(e);
  return n.length > 0 && (n === H(t) || (r != null && r === U(t)));
}
var z, re, B, V, H, U, W, G, K, q;
function J() {
  return (J = e(() => {
    (s(),
      (z = [
        { city: `San Francisco`, code: ``, aliases: `bay area` },
        { city: `San Francisco`, code: `SFO` },
        { city: `San Francisco`, code: `OAK`, airport: `Oakland` },
        { city: `San Francisco`, code: `SJC`, airport: `San Jose` },
        { city: `Tokyo`, code: `TYO`, aliases: `japan hnd nrt` },
        { city: `Tokyo`, code: `HND`, airport: `Tokyo Haneda` },
        { city: `Tokyo`, code: `NRT`, airport: `Tokyo Narita` },
        { city: `New York`, code: `NYC`, aliases: `new york city` },
        { city: `New York`, code: `JFK`, airport: `John F. Kennedy` },
        { city: `New York`, code: `LGA`, airport: `LaGuardia` },
        { city: `New York`, code: `EWR`, airport: `Newark` },
        { city: `London`, code: `LON`, aliases: `united kingdom` },
        { city: `London`, code: `LHR`, airport: `London Heathrow` },
        { city: `London`, code: `LGW`, airport: `London Gatwick` },
        { city: `Paris`, code: `PAR`, aliases: `france` },
        { city: `Paris`, code: `CDG`, airport: `Paris Charles de Gaulle` },
        { city: `Paris`, code: `ORY`, airport: `Paris Orly` },
        { city: `Los Angeles`, code: `LAX` },
        { city: `Seattle`, code: `SEA` },
        { city: `Chicago`, code: `CHI` },
        { city: `Chicago`, code: `ORD`, airport: `Chicago O’Hare` },
        { city: `Chicago`, code: `MDW`, airport: `Chicago Midway` },
        { city: `Boston`, code: `BOS` },
        { city: `Lisbon`, code: `LIS` },
        { city: `Singapore`, code: `SIN` },
        { city: `Sydney`, code: `SYD` },
      ]),
      (re = new Set([``, `TYO`, `NYC`, `LON`, `PAR`, `CHI`])),
      (B = (e) => re.has(e.code)),
      (V = (e) => (e.code ? `${e.airport ?? e.city} (${e.code})` : e.city)),
      (H = (e) => e.trim().toLocaleLowerCase(`en-US`)),
      (U = (e) => {
        let t = H(e);
        return z.find(
          (e) =>
            H(V(e)) === t ||
            (e.code && H(e.code) === t) ||
            (B(e) && H(e.city) === t),
        );
      }),
      (W = (e) => {
        let t = U(e);
        return t ? q[t.code] : void 0;
      }),
      (G = (e, t) => {
        let n = W(e);
        return n ? t.formatMessage(n) : e.trim();
      }),
      (K = (e, t, n) => {
        let r = e.trim().toLocaleLowerCase(n.locale);
        if (r)
          return z
            .filter(
              (t) =>
                H(
                  `${V(t)} ${t.city} ${t.airport ?? ``} ${t.code} ${t.aliases ?? ``}`,
                ).includes(H(e)) ||
                n
                  .formatMessage(q[t.code])
                  .toLocaleLowerCase(n.locale)
                  .includes(r),
            )
            .slice(0, 10);
        let i = U(t);
        return i ? z.filter((e) => e.city === i.city) : z.filter(B).slice(0, 6);
      }),
      (q = n({
        "": {
          id: `flightSearch.location.sanFrancisco`,
          defaultMessage: `San Francisco`,
          description: `City-wide flight-search location shortcut for San Francisco, California, USA. Use the customary localized city name; this option does not select a particular airport.`,
        },
        SFO: {
          id: `flightSearch.location.sfo`,
          defaultMessage: `San Francisco (SFO)`,
          description: `Flight-search location shortcut for San Francisco International Airport, California, USA. Localize the city name and preserve the airport code SFO.`,
        },
        OAK: {
          id: `flightSearch.location.oak`,
          defaultMessage: `Oakland (OAK)`,
          description: `Flight-search location shortcut for Oakland airport in the San Francisco Bay Area, California, USA. Localize the place name and preserve the airport code OAK.`,
        },
        SJC: {
          id: `flightSearch.location.sjc`,
          defaultMessage: `San Jose (SJC)`,
          description: `Flight-search location shortcut for San Jose airport in the San Francisco Bay Area, California, USA. Localize the place name and preserve the airport code SJC.`,
        },
        TYO: {
          id: `flightSearch.location.tyo`,
          defaultMessage: `Tokyo (TYO)`,
          description: `City-wide flight-search location shortcut for Tokyo, Japan, covering all airports. Localize the city name and preserve the metropolitan code TYO.`,
        },
        HND: {
          id: `flightSearch.location.hnd`,
          defaultMessage: `Tokyo Haneda (HND)`,
          description: `Flight-search location shortcut for Haneda Airport in Tokyo, Japan. Localize the place names and preserve the airport code HND.`,
        },
        NRT: {
          id: `flightSearch.location.nrt`,
          defaultMessage: `Tokyo Narita (NRT)`,
          description: `Flight-search location shortcut for Narita International Airport serving Tokyo, Japan. Localize the place names and preserve the airport code NRT.`,
        },
        NYC: {
          id: `flightSearch.location.nyc`,
          defaultMessage: `New York (NYC)`,
          description: `City-wide flight-search location shortcut for New York City, USA, covering all airports. Localize the city name and preserve the metropolitan code NYC.`,
        },
        JFK: {
          id: `flightSearch.location.jfk`,
          defaultMessage: `John F. Kennedy (JFK)`,
          description: `Flight-search location shortcut for John F. Kennedy International Airport in New York City, USA. Use the customary localized airport name and preserve the airport code JFK.`,
        },
        LGA: {
          id: `flightSearch.location.lga`,
          defaultMessage: `LaGuardia (LGA)`,
          description: `Flight-search location shortcut for LaGuardia Airport in New York City, USA. Use the customary localized airport name and preserve the airport code LGA.`,
        },
        EWR: {
          id: `flightSearch.location.ewr`,
          defaultMessage: `Newark (EWR)`,
          description: `Flight-search location shortcut for Newark Liberty International Airport serving New York City, USA. Localize the place name and preserve the airport code EWR.`,
        },
        LON: {
          id: `flightSearch.location.lon`,
          defaultMessage: `London (LON)`,
          description: `City-wide flight-search location shortcut for London, United Kingdom, covering all airports. Localize the city name and preserve the metropolitan code LON.`,
        },
        LHR: {
          id: `flightSearch.location.lhr`,
          defaultMessage: `London Heathrow (LHR)`,
          description: `Flight-search location shortcut for Heathrow Airport in London, United Kingdom. Localize the place names and preserve the airport code LHR.`,
        },
        LGW: {
          id: `flightSearch.location.lgw`,
          defaultMessage: `London Gatwick (LGW)`,
          description: `Flight-search location shortcut for Gatwick Airport serving London, United Kingdom. Localize the place names and preserve the airport code LGW.`,
        },
        PAR: {
          id: `flightSearch.location.par`,
          defaultMessage: `Paris (PAR)`,
          description: `City-wide flight-search location shortcut for Paris, France, covering all airports. Localize the city name and preserve the metropolitan code PAR.`,
        },
        CDG: {
          id: `flightSearch.location.cdg`,
          defaultMessage: `Paris Charles de Gaulle (CDG)`,
          description: `Flight-search location shortcut for Charles de Gaulle Airport serving Paris, France. Localize the place names and preserve the airport code CDG.`,
        },
        ORY: {
          id: `flightSearch.location.ory`,
          defaultMessage: `Paris Orly (ORY)`,
          description: `Flight-search location shortcut for Orly Airport serving Paris, France. Localize the place names and preserve the airport code ORY.`,
        },
        LAX: {
          id: `flightSearch.location.lax`,
          defaultMessage: `Los Angeles (LAX)`,
          description: `Flight-search location shortcut for Los Angeles International Airport, California, USA. Localize the city name and preserve the airport code LAX.`,
        },
        SEA: {
          id: `flightSearch.location.sea`,
          defaultMessage: `Seattle (SEA)`,
          description: `Flight-search location shortcut for Seattle-Tacoma International Airport, Washington, USA. Localize the city name and preserve the airport code SEA.`,
        },
        CHI: {
          id: `flightSearch.location.chi`,
          defaultMessage: `Chicago (CHI)`,
          description: `City-wide flight-search location shortcut for Chicago, Illinois, USA, covering all airports. Localize the city name and preserve the metropolitan code CHI.`,
        },
        ORD: {
          id: `flightSearch.location.ord`,
          defaultMessage: `Chicago O’Hare (ORD)`,
          description: `Flight-search location shortcut for O’Hare International Airport in Chicago, Illinois, USA. Localize the place names and preserve the airport code ORD.`,
        },
        MDW: {
          id: `flightSearch.location.mdw`,
          defaultMessage: `Chicago Midway (MDW)`,
          description: `Flight-search location shortcut for Midway International Airport in Chicago, Illinois, USA. Localize the place names and preserve the airport code MDW.`,
        },
        BOS: {
          id: `flightSearch.location.bos`,
          defaultMessage: `Boston (BOS)`,
          description: `Flight-search location shortcut for Boston Logan International Airport, Massachusetts, USA. Localize the city name and preserve the airport code BOS.`,
        },
        LIS: {
          id: `flightSearch.location.lis`,
          defaultMessage: `Lisbon (LIS)`,
          description: `Flight-search location shortcut for Lisbon airport in Portugal. Localize the city name and preserve the airport code LIS.`,
        },
        SIN: {
          id: `flightSearch.location.sin`,
          defaultMessage: `Singapore (SIN)`,
          description: `Flight-search location shortcut for Singapore Changi Airport. Localize the city name and preserve the airport code SIN.`,
        },
        SYD: {
          id: `flightSearch.location.syd`,
          defaultMessage: `Sydney (SYD)`,
          description: `Flight-search location shortcut for Sydney airport in Australia. Localize the city name and preserve the airport code SYD.`,
        },
      })));
  }))();
}
function Y(e) {
  let t = e.trip_type ?? (e.return_date ? `round_trip` : `one_way`);
  return {
    trip_type: t,
    origin: e.origin?.trim() ?? ``,
    destination: e.destination?.trim() ?? ``,
    departure_date: e.departure_date ?? ``,
    return_date: t === `round_trip` ? (e.return_date ?? ``) : ``,
    party_size:
      e.party_size != null &&
      Number.isSafeInteger(e.party_size) &&
      e.party_size >= 1
        ? e.party_size
        : 1,
    cabin_class: e.cabin_class ?? `economy`,
    max_connections:
      e.max_connections != null && se(e.max_connections)
        ? e.max_connections
        : void 0,
  };
}
function ie(e, t) {
  let n = e.origin.trim(),
    r = e.destination.trim(),
    i = !R(n, r),
    a = n.length > 0 && n.length <= 120 && i,
    o = r.length > 0 && r.length <= 120 && i,
    s =
      ae(t) &&
      ae(e.departure_date) &&
      e.departure_date >= t &&
      (e.trip_type === `one_way` ||
        (ae(e.return_date) && e.return_date >= e.departure_date)),
    c =
      Number.isInteger(e.party_size) &&
      e.party_size >= 1 &&
      e.party_size <= 9 &&
      (e.max_connections == null || se(e.max_connections));
  return {
    origin: a,
    destination: o,
    dates: s,
    travelers: c,
    canSearch: a && o && s && c,
  };
}
function ae(e) {
  let t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e);
  if (t == null) return !1;
  let n = Number(t[1]),
    r = Number(t[2]),
    i = Number(t[3]);
  if (n < 1 || r < 1 || r > 12 || i < 1) return !1;
  let a = n % 4 == 0 && (n % 100 != 0 || n % 400 == 0);
  return r === 2
    ? i <= (a ? 29 : 28)
    : i <= ([4, 6, 9, 11].includes(r) ? 30 : 31);
}
function oe(e, t, n) {
  let r = {
      tripType: t.trip_type,
      origin: t.origin.trim(),
      destination: t.destination.trim(),
      departureDate: t.departure_date,
      returnDate: t.return_date,
      partySize: t.party_size,
      cabinClass: t.cabin_class,
      connections: t.max_connections ?? -1,
      connectionPreference: t.max_connections ?? `any`,
    },
    i = n.trim();
  return i
    ? e.formatMessage(
        {
          id: `flightSearch.submission.adjustment`,
          defaultMessage: `Please update my flight search. Current details: {tripType, select, round_trip {Round trip} other {One way}}; from {hasOrigin, select, yes {{origin}} other {Not specified}} to {hasDestination, select, yes {{destination}} other {Not specified}}; departure {hasDeparture, select, yes {{departureDate}} other {Not specified}}; return {tripType, select, one_way {No return flight} other {{hasReturn, select, yes {{returnDate}} other {Not specified}}}}; adults {partySize}; {cabinClass, select, premium_economy {Premium economy} business {Business} first {First} other {Economy}}; {connections, plural, =-1 {Any number of stops} =0 {Nonstop only} one {At most # stop in each direction} other {At most # stops in each direction}}.
My changes: {changes}
Apply these changes in place of any conflicting details, and ask for anything still needed before searching.`,
          description: `Complete message sent when a user types a flight-search amendment. The current itinerary is context, not a confirmed search. tripType selects one_way or round_trip; origin and destination are user-entered places; departureDate and returnDate are ISO dates. hasOrigin, hasDestination, hasDeparture, and hasReturn select yes when the detail is present, otherwise a missing-value label. partySize counts adults. cabinClass selects the airline seating class. connections is -1 for unrestricted stops, zero for nonstop, or the maximum stops in each direction. changes is the user's amendment, which overrides conflicting details. Preserve the instruction to clarify missing facts before searching.`,
        },
        {
          ...r,
          hasOrigin: r.origin ? `yes` : `no`,
          hasDestination: r.destination ? `yes` : `no`,
          hasDeparture: r.departureDate ? `yes` : `no`,
          hasReturn: r.returnDate ? `yes` : `no`,
          changes: i,
        },
      )
    : t.trip_type === `round_trip`
      ? e.formatMessage(
          {
            id: `flightSearch.submission.roundTrip`,
            defaultMessage: `Search for {cabinClass, select, premium_economy {Premium economy} business {Business} first {First} other {Economy}} flights from {origin} to {destination}, departing {departureDate} and returning {returnDate}, for {partySize, plural, one {# adult} other {# adults}}. {connectionPreference, select, any {Any number of connections is fine.} 0 {Only nonstop flights.} 1 {At most one connection in each direction.} other {At most {connections, number} connections in each direction.}}`,
            description: `Complete user message confirming a round-trip flight search. origin and destination are user-entered cities or airports; departureDate and returnDate are exact ISO dates; partySize counts adults; cabinClass selects the airline seating class. connectionPreference selects any to explicitly remove any previous stop limit, 0 for nonstop, 1 for one connection, or other for a higher limit. connections is the maximum stop count in each direction. Preserve all confirmed details and the explicit connection preference.`,
          },
          r,
        )
      : e.formatMessage(
          {
            id: `flightSearch.submission.oneWay`,
            defaultMessage: `Search for one-way {cabinClass, select, premium_economy {Premium economy} business {Business} first {First} other {Economy}} flights from {origin} to {destination}, departing {departureDate}, for {partySize, plural, one {# adult} other {# adults}}. {connectionPreference, select, any {Any number of connections is fine.} 0 {Only nonstop flights.} 1 {At most one connection in each direction.} other {At most {connections, number} connections in each direction.}}`,
            description: `Complete user message confirming a one-way flight search. Explicitly request one-way so it replaces any prior round-trip details and return date. origin and destination are user-entered cities or airports; departureDate is an exact ISO date; partySize counts adults; cabinClass selects the airline seating class. connectionPreference selects any to explicitly remove any previous stop limit, 0 for nonstop, 1 for one connection, or other for a higher limit. connections is the maximum stop count in each direction.`,
          },
          r,
        );
}
function se(e) {
  return Number.isInteger(e) && e >= 0 && e <= 9;
}
function ce() {
  return (ce = e(() => {
    J();
  }))();
}
var le, ue;
function de() {
  return (de = e(() => {
    ((le = `_calendarPortal_67ixm_2`), (ue = { calendarPortal: le }));
  }))();
}
function fe(e) {
  let t = (0, ge.c)(72),
    { draft: n, onChange: r, today: a } = e,
    s = u(),
    c = (0, _e.useId)(),
    l = w(),
    [d, f] = (0, _e.useState)(null),
    p;
  t[0] === s
    ? (p = t[1])
    : ((p = s.formatMessage({
        id: `chatgpt.travel.flight_search.dates.placeholder`,
        defaultMessage: `Select date`,
        description: `Placeholder in an empty departure or return date picker in the flight-search date editor. Users open the calendar to choose a date.`,
      })),
      (t[0] = s),
      (t[1] = p));
  let m = p,
    h;
  t[2] === n.departure_date
    ? (h = t[3])
    : ((h = ae(n.departure_date)
        ? new Date(`${n.departure_date}T00:00:00`)
        : null),
      (t[2] = n.departure_date),
      (t[3] = h));
  let g = h,
    _;
  t[4] === n.return_date
    ? (_ = t[5])
    : ((_ = ae(n.return_date) ? new Date(`${n.return_date}T00:00:00`) : null),
      (t[4] = n.return_date),
      (t[5] = _));
  let v = _,
    y = n.trip_type === `round_trip`,
    b;
  t[6] !== n.departure_date || t[7] !== a
    ? ((b = me(n.departure_date, a)),
      (t[6] = n.departure_date),
      (t[7] = a),
      (t[8] = b))
    : (b = t[8]);
  let x = b,
    S;
  t[9] !== n.return_date || t[10] !== a
    ? ((S = me(n.return_date, a)),
      (t[9] = n.return_date),
      (t[10] = a),
      (t[11] = S))
    : (S = t[11]);
  let C = S ?? (g != null && v != null && v < g ? `order` : null),
    T = d ?? void 0,
    E = l ? `scheme-dark` : `scheme-light`,
    D;
  t[12] === E
    ? (D = t[13])
    : ((D = i(`flex min-w-0 flex-col gap-4`, E)), (t[12] = E), (t[13] = D));
  let O;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, X.jsx)(`legend`, {
        className: `sr-only`,
        children: (0, X.jsx)(o, {
          id: `chatgpt.travel.flight_search.dates.legend`,
          defaultMessage: `Travel dates`,
          description: `Accessible label for the flight-search date editor, opened from the Dates summary row. Contains trip type and exact departure and return date fields.`,
        }),
      })),
      (t[14] = O))
    : (O = t[14]);
  let k;
  t[15] === s
    ? (k = t[16])
    : ((k = s.formatMessage({
        id: `chatgpt.travel.flight_search.dates.trip_type.label`,
        defaultMessage: `Trip type`,
        description: `Accessible name for the two-option segmented control at the top of the flight-search date editor. Users choose Round trip or One way; One way removes the return date.`,
      })),
      (t[15] = s),
      (t[16] = k));
  let ee;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ee = {
        id: `round_trip`,
        label: (0, X.jsx)(o, {
          id: `chatgpt.travel.flight_search.dates.trip_type.round_trip`,
          defaultMessage: `Round trip`,
          description: `Short segmented-control option in the flight-search date editor. Selects outbound and return flights, requiring both exact dates. The adjacent option is One way.`,
        }),
      }),
      (t[17] = ee))
    : (ee = t[17]);
  let A;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = [
        ee,
        {
          id: `one_way`,
          label: (0, X.jsx)(o, {
            id: `chatgpt.travel.flight_search.dates.trip_type.one_way`,
            defaultMessage: `One way`,
            description: `Short segmented-control option in the flight-search date editor. Selects only the outbound flight and clears the return date. The adjacent option is Round trip.`,
          }),
        },
      ]),
      (t[18] = A))
    : (A = t[18]);
  let j;
  t[19] === r
    ? (j = t[20])
    : ((j = (e) => {
        r({ trip_type: e, ...(e === `one_way` ? { return_date: `` } : {}) });
      }),
      (t[19] = r),
      (t[20] = j));
  let M;
  t[21] !== n.trip_type || t[22] !== k || t[23] !== j
    ? ((M = (0, X.jsx)(N, {
        ariaLabel: k,
        fullWidth: !0,
        size: `dialog`,
        options: A,
        selectedId: n.trip_type,
        onSelect: j,
      })),
      (t[21] = n.trip_type),
      (t[22] = k),
      (t[23] = j),
      (t[24] = M))
    : (M = t[24]);
  let te = x == null ? void 0 : `${c}-departure-error`,
    P = `${c}-departure-label`,
    F = l ? `dark` : `light`,
    L = `${c}-departure-label`,
    R;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, X.jsx)(o, {
        id: `chatgpt.travel.flight_search.dates.departure.label`,
        defaultMessage: `Departure`,
        description: `Short visible label above the outbound date picker in the flight-search date editor. Users open a calendar to choose the departure date.`,
      })),
      (t[25] = R))
    : (R = t[25]);
  let z;
  t[26] === L
    ? (z = t[27])
    : ((z = (0, X.jsx)(`span`, {
        id: L,
        className: `text-sm text-secondary select-none`,
        children: R,
      })),
      (t[26] = L),
      (t[27] = z));
  let re = `${c}-departure`,
    B = x != null,
    V = `${a}T00:00:00`,
    H;
  t[28] === V ? (H = t[29]) : ((H = new Date(V)), (t[28] = V), (t[29] = H));
  let U;
  t[30] !== r || t[31] !== v
    ? ((U = (e) => {
        let t = pe(e);
        r({
          departure_date: t,
          ...(e != null && v != null && e > v ? { return_date: `` } : {}),
        });
      }),
      (t[30] = r),
      (t[31] = v),
      (t[32] = U))
    : (U = t[32]);
  let W;
  t[33] !== m ||
  t[34] !== g ||
  t[35] !== re ||
  t[36] !== B ||
  t[37] !== H ||
  t[38] !== U
    ? ((W = (0, X.jsx)(ne, {
        id: re,
        block: !0,
        invalid: B,
        min: H,
        placeholder: m,
        triggerDateFormat: `MMM d, yyyy`,
        value: g,
        valueType: `date`,
        onChange: U,
      })),
      (t[33] = m),
      (t[34] = g),
      (t[35] = re),
      (t[36] = B),
      (t[37] = H),
      (t[38] = U),
      (t[39] = W))
    : (W = t[39]);
  let G = `${c}-departure-error`,
    K;
  t[40] !== x || t[41] !== G
    ? ((K = (0, X.jsx)(he, { id: G, error: x })),
      (t[40] = x),
      (t[41] = G),
      (t[42] = K))
    : (K = t[42]);
  let q;
  t[43] !== te ||
  t[44] !== P ||
  t[45] !== F ||
  t[46] !== z ||
  t[47] !== W ||
  t[48] !== K
    ? ((q = (0, X.jsxs)(`div`, {
        className: `flex min-w-0 flex-col gap-2`,
        "aria-describedby": te,
        "aria-labelledby": P,
        "data-theme": F,
        role: `group`,
        children: [z, W, K],
      })),
      (t[43] = te),
      (t[44] = P),
      (t[45] = F),
      (t[46] = z),
      (t[47] = W),
      (t[48] = K),
      (t[49] = q))
    : (q = t[49]);
  let J;
  t[50] !== l ||
  t[51] !== m ||
  t[52] !== g ||
  t[53] !== n.departure_date ||
  t[54] !== c ||
  t[55] !== r ||
  t[56] !== v ||
  t[57] !== C ||
  t[58] !== y ||
  t[59] !== a
    ? ((J =
        y &&
        (0, X.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-2`,
          "aria-describedby": C == null ? void 0 : `${c}-return-error`,
          "aria-labelledby": `${c}-return-label`,
          "data-theme": l ? `dark` : `light`,
          role: `group`,
          children: [
            (0, X.jsx)(`span`, {
              id: `${c}-return-label`,
              className: `text-sm text-secondary select-none`,
              children: (0, X.jsx)(o, {
                id: `chatgpt.travel.flight_search.dates.return.label`,
                defaultMessage: `Return`,
                description: `Short visible label above the return date picker in the flight-search date editor. Shown only for Round trip; the return must be on or after the departure date.`,
              }),
            }),
            (0, X.jsx)(ne, {
              id: `${c}-return`,
              block: !0,
              invalid: C != null,
              min:
                g != null && n.departure_date >= a
                  ? g
                  : new Date(`${a}T00:00:00`),
              placeholder: m,
              triggerDateFormat: `MMM d, yyyy`,
              value: v,
              valueType: `date`,
              onChange: (e) => {
                r({ return_date: pe(e) });
              },
            }),
            (0, X.jsx)(he, { id: `${c}-return-error`, error: C }),
          ],
        })),
      (t[50] = l),
      (t[51] = m),
      (t[52] = g),
      (t[53] = n.departure_date),
      (t[54] = c),
      (t[55] = r),
      (t[56] = v),
      (t[57] = C),
      (t[58] = y),
      (t[59] = a),
      (t[60] = J))
    : (J = t[60]);
  let Y;
  t[61] !== M || t[62] !== q || t[63] !== J || t[64] !== D
    ? ((Y = (0, X.jsxs)(`fieldset`, { className: D, children: [O, M, q, J] })),
      (t[61] = M),
      (t[62] = q),
      (t[63] = J),
      (t[64] = D),
      (t[65] = Y))
    : (Y = t[65]);
  let ie;
  t[66] === l
    ? (ie = t[67])
    : ((ie =
        typeof document < `u` &&
        (0, ve.createPortal)(
          (0, X.jsx)(`div`, {
            ref: f,
            className: i(ue.calendarPortal, l ? `scheme-dark` : `scheme-light`),
            "data-theme": l ? `dark` : `light`,
          }),
          document.body,
        )),
      (t[66] = l),
      (t[67] = ie));
  let oe;
  return (
    t[68] !== Y || t[69] !== ie || t[70] !== T
      ? ((oe = (0, X.jsxs)(I, { radixPortalContainer: T, children: [Y, ie] })),
        (t[68] = Y),
        (t[69] = ie),
        (t[70] = T),
        (t[71] = oe))
      : (oe = t[71]),
    oe
  );
}
function pe(e) {
  return e == null
    ? ``
    : `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, `0`)}-${String(e.getDate()).padStart(2, `0`)}`;
}
function me(e, t) {
  return e !== `` && !ae(e) ? `invalid` : e !== `` && e < t ? `past` : null;
}
function he(e) {
  let t = (0, ge.c)(11),
    { id: n, error: r } = e;
  if (r == null) return null;
  let i;
  t[0] === r
    ? (i = t[1])
    : ((i =
        r === `invalid`
          ? (0, X.jsx)(o, {
              id: `chatgpt.travel.flight_search.dates.error.invalid`,
              defaultMessage: `Enter a valid date`,
              description: `Inline validation error beneath a departure or return date picker in the flight-search date editor. Shown when the supplied trip date is not a real calendar date. Keep this short and helpful.`,
            })
          : null),
      (t[0] = r),
      (t[1] = i));
  let a;
  t[2] === r
    ? (a = t[3])
    : ((a =
        r === `past`
          ? (0, X.jsx)(o, {
              id: `chatgpt.travel.flight_search.dates.error.past`,
              defaultMessage: `Choose today or a later date`,
              description: `Inline validation error beneath a departure or return date field in the flight-search date editor. Shown when the date is before the flight service's current calendar day. Keep this short and helpful.`,
            })
          : null),
      (t[2] = r),
      (t[3] = a));
  let s;
  t[4] === r
    ? (s = t[5])
    : ((s =
        r === `order`
          ? (0, X.jsx)(o, {
              id: `chatgpt.travel.flight_search.dates.error.order`,
              defaultMessage: `Return on or after departure`,
              description: `Inline validation error beneath the return date field in the flight-search date editor. Shown when the return is before the departure date; returning on the same day is allowed. Keep this short and helpful.`,
            })
          : null),
      (t[4] = r),
      (t[5] = s));
  let c;
  return (
    t[6] !== n || t[7] !== i || t[8] !== a || t[9] !== s
      ? ((c = (0, X.jsxs)(`p`, {
          id: n,
          className: `text-sm text-danger`,
          role: `alert`,
          children: [i, a, s],
        })),
        (t[6] = n),
        (t[7] = i),
        (t[8] = a),
        (t[9] = s),
        (t[10] = c))
      : (c = t[10]),
    c
  );
}
var ge, _e, ve, X;
function ye() {
  return (ye = e(() => {
    ((ge = x()),
      F(),
      L(),
      f(),
      (_e = g()),
      (ve = l()),
      s(),
      T(),
      m(),
      ce(),
      de(),
      (X = v()));
  }))();
}
function be(e) {
  let t = (0, Se.c)(45),
    { value: n, otherLocation: r, onSelect: i } = e,
    a = u(),
    s = (0, Ce.useId)(),
    [c, l] = (0, Ce.useState)(``),
    d,
    f,
    p,
    m,
    h,
    g,
    _,
    v,
    y;
  if (
    t[0] !== a ||
    t[1] !== i ||
    t[2] !== r ||
    t[3] !== c ||
    t[4] !== s ||
    t[5] !== n
  ) {
    y = c.trim();
    let e = K(c, n, a);
    d =
      U(y) ??
      e.find(
        (e) =>
          G(V(e), a).localeCompare(y, a.locale, { sensitivity: `accent` }) ===
          0,
      );
    let u;
    t[15] !== i || t[16] !== r
      ? ((u = (e) => {
          e.trim() && !R(e, r) && i(e.trim());
        }),
        (t[15] = i),
        (t[16] = r),
        (t[17] = u))
      : (u = t[17]);
    let b = u;
    g = `flex min-h-0 flex-col gap-3`;
    let x;
    (t[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((x = (0, Z.jsx)(o, {
          id: `flightSearch.location.search.label`,
          defaultMessage: `Search cities or airports`,
          description: `Accessible label for the flight departure or arrival location field. Users can choose a shortcut or type any city or airport.`,
        })),
        (t[18] = x))
      : (x = t[18]),
      t[19] === s
        ? (_ = t[20])
        : ((_ = (0, Z.jsx)(`label`, {
            className: `sr-only`,
            htmlFor: s,
            children: x,
          })),
          (t[19] = s),
          (t[20] = _)));
    let S;
    t[21] === a
      ? (S = t[22])
      : ((S = a.formatMessage({
          id: `flightSearch.location.search.placeholder`,
          defaultMessage: `City or airport`,
          description: `Placeholder in the flight location search field. Accepts a city name, airport name, or three-letter airport code.`,
        })),
        (t[21] = a),
        (t[22] = S));
    let C;
    (t[23] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((C = (e) => l(e.currentTarget.value)), (t[23] = C))
      : (C = t[23]),
      (v = (0, Z.jsx)(te, {
        id: s,
        autoFocus: !0,
        autoComplete: `off`,
        maxLength: 120,
        name: `flight_location_query`,
        placeholder: S,
        type: `search`,
        value: c,
        onChange: C,
        onKeyDown: (e) => {
          e.key === `Enter` &&
            !e.nativeEvent.isComposing &&
            (e.preventDefault(), e.stopPropagation(), b(d ? V(d) : y));
        },
      })),
      (f = `flex max-h-64 flex-col overflow-y-auto overscroll-contain select-none`),
      (p =
        !y &&
        n.trim() &&
        !U(n) &&
        (0, Z.jsx)(E, {
          className: `shrink-0`,
          isDisabled: R(n, r),
          isSelected: !0,
          title: n,
          onSelect: () => b(n),
        })),
      (m =
        y.length > 0 &&
        !d &&
        (0, Z.jsx)(E, {
          className: `shrink-0`,
          isDisabled: R(y, r),
          isSelected: !1,
          title: (0, Z.jsx)(o, {
            id: `flightSearch.location.useTyped`,
            defaultMessage: `Use “{location}”`,
            description: `Flight location option that accepts the user's typed city or airport even when absent from the suggested shortcuts. The location placeholder is the user's text, up to 120 characters.`,
            values: { location: y },
          }),
          onSelect: () => b(y),
        })));
    let w;
    (t[24] !== b || t[25] !== r || t[26] !== n
      ? ((w = (e) => {
          let t = V(e);
          return (0, Z.jsx)(
            E,
            {
              className: `shrink-0`,
              isDisabled: R(t, r),
              isSelected: U(n) === e,
              title: (0, Z.jsx)(xe, { value: t }),
              secondLine: B(e)
                ? (0, Z.jsx)(o, {
                    id: `flightSearch.location.allAirports`,
                    defaultMessage: `All airports`,
                    description: `Secondary label for a city-wide shortcut in the flight location editor. Choosing it leaves airport selection open.`,
                  })
                : void 0,
              onSelect: () => b(t),
            },
            t,
          );
        }),
        (t[24] = b),
        (t[25] = r),
        (t[26] = n),
        (t[27] = w))
      : (w = t[27]),
      (h = e.map(w)),
      (t[0] = a),
      (t[1] = i),
      (t[2] = r),
      (t[3] = c),
      (t[4] = s),
      (t[5] = n),
      (t[6] = d),
      (t[7] = f),
      (t[8] = p),
      (t[9] = m),
      (t[10] = h),
      (t[11] = g),
      (t[12] = _),
      (t[13] = v),
      (t[14] = y));
  } else
    ((d = t[6]),
      (f = t[7]),
      (p = t[8]),
      (m = t[9]),
      (h = t[10]),
      (g = t[11]),
      (_ = t[12]),
      (v = t[13]),
      (y = t[14]));
  let b;
  t[28] !== f || t[29] !== p || t[30] !== m || t[31] !== h
    ? ((b = (0, Z.jsxs)(`div`, { className: f, children: [p, m, h] })),
      (t[28] = f),
      (t[29] = p),
      (t[30] = m),
      (t[31] = h),
      (t[32] = b))
    : (b = t[32]);
  let x;
  t[33] !== d || t[34] !== r || t[35] !== y || t[36] !== n
    ? ((x =
        R(d ? V(d) : y || n, r) &&
        (0, Z.jsx)(`p`, {
          className: `text-sm text-danger`,
          role: `status`,
          children: (0, Z.jsx)(o, {
            id: `flightSearch.location.sameRoute`,
            defaultMessage: `Choose a different departure and arrival location`,
            description: `Flight location validation message when the departure matches the destination. No flight search has been submitted.`,
          }),
        })),
      (t[33] = d),
      (t[34] = r),
      (t[35] = y),
      (t[36] = n),
      (t[37] = x))
    : (x = t[37]);
  let S;
  t[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, Z.jsx)(`p`, {
        className: `text-xs text-secondary`,
        children: (0, Z.jsx)(o, {
          id: `flightSearch.location.help`,
          defaultMessage: `Don’t see your airport? Type a city or airport and use that location`,
          description: `Help beneath flight location shortcuts explaining that users may enter a location outside the curated list.`,
        }),
      })),
      (t[38] = S))
    : (S = t[38]);
  let C;
  return (
    t[39] !== g || t[40] !== _ || t[41] !== v || t[42] !== b || t[43] !== x
      ? ((C = (0, Z.jsxs)(`div`, { className: g, children: [_, v, b, x, S] })),
        (t[39] = g),
        (t[40] = _),
        (t[41] = v),
        (t[42] = b),
        (t[43] = x),
        (t[44] = C))
      : (C = t[44]),
    C
  );
}
function xe(e) {
  let t = (0, Se.c)(5),
    { value: n } = e,
    r;
  t[0] === n ? (r = t[1]) : ((r = W(n)), (t[0] = n), (t[1] = r));
  let i = r,
    a;
  return (
    t[2] !== i || t[3] !== n
      ? ((a = i
          ? (0, Z.jsx)(o, { ...i })
          : (0, Z.jsx)(Z.Fragment, { children: n.trim() })),
        (t[2] = i),
        (t[3] = n),
        (t[4] = a))
      : (a = t[4]),
    a
  );
}
var Se, Ce, Z;
function we() {
  return (we = e(() => {
    ((Se = x()), (Ce = g()), s(), P(), D(), J(), (Z = v()));
  }))();
}
var Te;
function Ee() {
  return (Ee = e(() => {
    (s(),
      (Te = n({
        economy: {
          id: `chatgpt.travel.flight_search.form.cabin.option.economy`,
          defaultMessage: `Economy`,
          description: `Short option in the airline cabin-class dropdown of the flight-search confirmation form. Economy is the standard, lowest-priced cabin; the other options are Premium economy, Business, and First.`,
        },
        premium_economy: {
          id: `chatgpt.travel.flight_search.form.cabin.option.premium_economy`,
          defaultMessage: `Premium economy`,
          description: `Short option in the airline cabin-class dropdown of the flight-search confirmation form. Premium economy is an upgraded economy cabin; the other options are Economy, Business, and First.`,
        },
        business: {
          id: `chatgpt.travel.flight_search.form.cabin.option.business`,
          defaultMessage: `Business`,
          description: `Short option in the airline cabin-class dropdown of the flight-search confirmation form. Business refers to business-class seating; the other options are Economy, Premium economy, and First.`,
        },
        first: {
          id: `chatgpt.travel.flight_search.form.cabin.option.first`,
          defaultMessage: `First`,
          description: `Short option in the airline cabin-class dropdown of the flight-search confirmation form. First refers to first-class seating; the other options are Economy, Premium economy, and Business.`,
        },
      })));
  }))();
}
function De(e) {
  let n = (0, ke.c)(61),
    { draft: r, onChange: i } = e,
    s = u(),
    c = (0, Ae.useId)(),
    l;
  n[0] === r.max_connections
    ? (l = n[1])
    : ((l =
        r.max_connections != null && r.max_connections > 2
          ? [void 0, 0, 1, 2, r.max_connections]
          : [void 0, 0, 1, 2]),
      (n[0] = r.max_connections),
      (n[1] = l));
  let d = l,
    f = `${c}-adults`,
    p;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, Q.jsx)(o, {
        id: `flightSearch.travelers.adults`,
        defaultMessage: `Adults`,
        description: `Label for the flight passenger stepper. Only adult passengers are supported, with one to nine allowed.`,
      })),
      (n[2] = p))
    : (p = n[2]);
  let m;
  n[3] === f
    ? (m = n[4])
    : ((m = (0, Q.jsx)(`label`, {
        className: `text-sm`,
        htmlFor: f,
        children: p,
      })),
      (n[3] = f),
      (n[4] = m));
  let h;
  n[5] === s
    ? (h = n[6])
    : ((h = s.formatMessage({
        id: `flightSearch.travelers.removeAdult`,
        defaultMessage: `Remove one adult`,
        description: `Accessible label for the flight passenger decrement button, unavailable at one adult.`,
      })),
      (n[5] = s),
      (n[6] = h));
  let g = r.party_size <= 1,
    _;
  n[7] !== r.party_size || n[8] !== i
    ? ((_ = () => i({ party_size: Math.min(9, r.party_size - 1) })),
      (n[7] = r.party_size),
      (n[8] = i),
      (n[9] = _))
    : (_ = n[9]);
  let v;
  n[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, Q.jsx)(t, {})), (n[10] = v))
    : (v = n[10]);
  let y;
  n[11] !== h || n[12] !== g || n[13] !== _
    ? ((y = (0, Q.jsx)(a, {
        "aria-label": h,
        color: `secondary`,
        radius: `full`,
        size: `inputIcon`,
        disabled: g,
        onClick: _,
        children: v,
      })),
      (n[11] = h),
      (n[12] = g),
      (n[13] = _),
      (n[14] = y))
    : (y = n[14]);
  let x = `${c}-adults`,
    S;
  n[15] === r.party_size
    ? (S = n[16])
    : ((S = (0, Q.jsx)(C, { value: r.party_size })),
      (n[15] = r.party_size),
      (n[16] = S));
  let w;
  n[17] !== x || n[18] !== S
    ? ((w = (0, Q.jsx)(`output`, {
        id: x,
        className: `text-sm tabular-nums`,
        "aria-live": `polite`,
        "aria-atomic": `true`,
        children: S,
      })),
      (n[17] = x),
      (n[18] = S),
      (n[19] = w))
    : (w = n[19]);
  let T;
  n[20] === s
    ? (T = n[21])
    : ((T = s.formatMessage({
        id: `flightSearch.travelers.addAdult`,
        defaultMessage: `Add one adult`,
        description: `Accessible label for the flight passenger increment button, unavailable at nine adults.`,
      })),
      (n[20] = s),
      (n[21] = T));
  let E = r.party_size >= 9,
    D;
  n[22] !== r.party_size || n[23] !== i
    ? ((D = () => i({ party_size: r.party_size + 1 })),
      (n[22] = r.party_size),
      (n[23] = i),
      (n[24] = D))
    : (D = n[24]);
  let O;
  n[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, Q.jsx)(b, {})), (n[25] = O))
    : (O = n[25]);
  let k;
  n[26] !== T || n[27] !== E || n[28] !== D
    ? ((k = (0, Q.jsx)(a, {
        "aria-label": T,
        color: `secondary`,
        radius: `full`,
        size: `inputIcon`,
        disabled: E,
        onClick: D,
        children: O,
      })),
      (n[26] = T),
      (n[27] = E),
      (n[28] = D),
      (n[29] = k))
    : (k = n[29]);
  let ee;
  n[30] !== w || n[31] !== k || n[32] !== y
    ? ((ee = (0, Q.jsxs)(`div`, {
        className: `flex items-center gap-3`,
        children: [y, w, k],
      })),
      (n[30] = w),
      (n[31] = k),
      (n[32] = y),
      (n[33] = ee))
    : (ee = n[33]);
  let A;
  n[34] !== ee || n[35] !== m
    ? ((A = (0, Q.jsxs)(`div`, {
        className: `flex items-center justify-between gap-3`,
        children: [m, ee],
      })),
      (n[34] = ee),
      (n[35] = m),
      (n[36] = A))
    : (A = n[36]);
  let j;
  n[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, Q.jsx)(`legend`, {
        className: `mb-2 text-sm text-secondary`,
        children: (0, Q.jsx)(o, {
          id: `flightSearch.travelers.cabin`,
          defaultMessage: `Cabin`,
          description: `Label for the flight cabin choices: Economy, Premium economy, Business, and First.`,
        }),
      })),
      (n[37] = j))
    : (j = n[37]);
  let M;
  n[38] !== r.cabin_class || n[39] !== c || n[40] !== i
    ? ((M = je.map((e, t) =>
        (0, Q.jsx)(
          Oe,
          {
            index: t + 1,
            name: `${c}-cabin`,
            selected: r.cabin_class === e,
            value: e,
            onSelect: () => i({ cabin_class: e }),
            children: (0, Q.jsx)(o, { ...Te[e] }),
          },
          e,
        ),
      )),
      (n[38] = r.cabin_class),
      (n[39] = c),
      (n[40] = i),
      (n[41] = M))
    : (M = n[41]);
  let te;
  n[42] === M
    ? (te = n[43])
    : ((te = (0, Q.jsxs)(`fieldset`, {
        className: `flex min-w-0 flex-col gap-1`,
        children: [j, M],
      })),
      (n[42] = M),
      (n[43] = te));
  let N = `${c}-stops-hint`,
    P;
  n[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, Q.jsx)(`legend`, {
        className: `mb-2 text-sm text-secondary`,
        children: (0, Q.jsx)(o, {
          id: `flightSearch.travelers.stops`,
          defaultMessage: `Stops`,
          description: `Label for the maximum permitted number of flight connections on each outbound or return journey.`,
        }),
      })),
      (n[44] = P))
    : (P = n[44]);
  let ne = `${c}-stops-hint`,
    F;
  n[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, Q.jsx)(o, {
        id: `flightSearch.travelers.stopsHint`,
        defaultMessage: `Maximum in each direction`,
        description: `Explains that the stop limit applies separately to each outbound or return journey, rather than the entire trip.`,
      })),
      (n[45] = F))
    : (F = n[45]);
  let I;
  n[46] === ne
    ? (I = n[47])
    : ((I = (0, Q.jsx)(`p`, {
        id: ne,
        className: `text-xs text-secondary`,
        children: F,
      })),
      (n[46] = ne),
      (n[47] = I));
  let L;
  n[48] !== d || n[49] !== r.max_connections || n[50] !== c || n[51] !== i
    ? ((L = d.map((e, t) =>
        (0, Q.jsx)(
          Oe,
          {
            index: t + 1,
            name: `${c}-stops`,
            selected: r.max_connections === e,
            value: String(e ?? `any`),
            onSelect: () => i({ max_connections: e }),
            children:
              e == null
                ? (0, Q.jsx)(o, {
                    id: `flightSearch.travelers.anyStops`,
                    defaultMessage: `Any number of stops`,
                    description: `Flight stop-limit option removing any previously selected connection limit, including nonstop.`,
                  })
                : (0, Q.jsx)(o, {
                    id: `flightSearch.travelers.stopCount`,
                    defaultMessage: `{count, plural, =0 {Nonstop} one {# stop} other {# stops}}`,
                    description: `Flight stop-limit option. Count is the maximum number of connections in each direction, from zero to nine; zero means nonstop.`,
                    values: { count: e },
                  }),
          },
          e ?? `any`,
        ),
      )),
      (n[48] = d),
      (n[49] = r.max_connections),
      (n[50] = c),
      (n[51] = i),
      (n[52] = L))
    : (L = n[52]);
  let R;
  n[53] !== N || n[54] !== I || n[55] !== L
    ? ((R = (0, Q.jsxs)(`fieldset`, {
        className: `flex min-w-0 flex-col gap-1`,
        "aria-describedby": N,
        children: [P, I, L],
      })),
      (n[53] = N),
      (n[54] = I),
      (n[55] = L),
      (n[56] = R))
    : (R = n[56]);
  let z;
  return (
    n[57] !== A || n[58] !== te || n[59] !== R
      ? ((z = (0, Q.jsxs)(`div`, {
          className: `flex flex-col gap-4 select-none`,
          children: [A, te, R],
        })),
        (n[57] = A),
        (n[58] = te),
        (n[59] = R),
        (n[60] = z))
      : (z = n[60]),
    z
  );
}
function Oe(e) {
  let t = (0, ke.c)(15),
    { children: n, index: r, name: a, selected: o, value: s, onSelect: c } = e,
    l = o ? `bg-text/5` : `hover:bg-text/5`,
    u;
  t[0] === l
    ? (u = t[1])
    : ((u = i(
        `group flex min-h-8 w-full cursor-interaction items-center gap-2 rounded-xl px-2 py-1.5 text-start text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-within:ring-1 focus-within:ring-ring`,
        l,
      )),
      (t[0] = l),
      (t[1] = u));
  let d;
  t[2] !== a || t[3] !== c || t[4] !== o || t[5] !== s
    ? ((d = (0, Q.jsx)(`input`, {
        className: `sr-only`,
        checked: o,
        name: a,
        type: `radio`,
        value: s,
        onChange: c,
      })),
      (t[2] = a),
      (t[3] = c),
      (t[4] = o),
      (t[5] = s),
      (t[6] = d))
    : (d = t[6]);
  let f;
  t[7] !== r || t[8] !== o
    ? ((f = (0, Q.jsx)(k, {
        variant: `number`,
        index: r,
        showNumber: !0,
        selected: o,
      })),
      (t[7] = r),
      (t[8] = o),
      (t[9] = f))
    : (f = t[9]);
  let p;
  return (
    t[10] !== n || t[11] !== u || t[12] !== d || t[13] !== f
      ? ((p = (0, Q.jsxs)(`label`, { className: u, children: [d, f, n] })),
        (t[10] = n),
        (t[11] = u),
        (t[12] = d),
        (t[13] = f),
        (t[14] = p))
      : (p = t[14]),
    p
  );
}
var ke, Ae, Q, je;
function Me() {
  return (Me = e(() => {
    ((ke = x()),
      f(),
      (Ae = g()),
      s(),
      M(),
      c(),
      S(),
      Ee(),
      (Q = v()),
      (je = [`economy`, `premium_economy`, `business`, `first`]));
  }))();
}
function Ne(e) {
  let t = (0, Ie.c)(21),
    {
      draft: n,
      initialSession: r,
      onDismiss: i,
      onSessionChange: a,
      onSubmit: o,
    } = e,
    s = u(),
    c;
  t[0] !== n || t[1] !== r
    ? ((c = () => r ?? { draft: Y(n), adjustment: ``, editor: null }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = c))
    : (c = t[2]);
  let [l, d] = (0, Le.useState)(c),
    f,
    p,
    m,
    h;
  if (t[3] === Symbol.for(`react.memo_cache_sentinel`)) {
    let e = new Date();
    ((m = e.getFullYear()),
      (h = String(e.getMonth() + 1).padStart(2, `0`)),
      (f = String),
      (p = e.getDate()),
      (t[3] = f),
      (t[4] = p),
      (t[5] = m),
      (t[6] = h));
  } else ((f = t[3]), (p = t[4]), (m = t[5]), (h = t[6]));
  let g;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = f(p).padStart(2, `0`)), (t[7] = g))
    : (g = t[7]);
  let _ = `${m}-${h}-${g}`,
    v;
  t[8] !== a || t[9] !== l
    ? ((v = (e) => {
        let t = { ...l, ...e };
        (d(t), a?.(t));
      }),
      (t[8] = a),
      (t[9] = l),
      (t[10] = v))
    : (v = t[10]);
  let y;
  t[11] !== s || t[12] !== o || t[13] !== l.adjustment || t[14] !== l.draft
    ? ((y = () => {
        (ie(l.draft, _).canSearch || l.adjustment.trim()) &&
          o(oe(s, l.draft, l.adjustment));
      }),
      (t[11] = s),
      (t[12] = o),
      (t[13] = l.adjustment),
      (t[14] = l.draft),
      (t[15] = y))
    : (y = t[15]);
  let b;
  return (
    t[16] !== i || t[17] !== l || t[18] !== v || t[19] !== y
      ? ((b = (0, $.jsx)(Pe, {
          session: l,
          today: _,
          onChange: v,
          onDismiss: i,
          onSubmit: y,
        })),
        (t[16] = i),
        (t[17] = l),
        (t[18] = v),
        (t[19] = y),
        (t[20] = b))
      : (b = t[20]),
    b
  );
}
function Pe(e) {
  let t = (0, Ie.c)(99),
    { session: n, today: i, onChange: s, onDismiss: c, onSubmit: l } = e,
    f = u(),
    m = (0, Le.useId)(),
    g = (0, Le.useId)(),
    _ = (0, Le.useId)(),
    { draft: v, adjustment: b, editor: x } = n,
    S = (0, Le.useRef)(null),
    C;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (e, t) => {
        t != null &&
          S.current === e &&
          (t.focus({ preventScroll: !0 }), (S.current = null));
      }),
      (t[0] = C))
    : (C = t[0]);
  let w = C,
    T;
  t[1] !== v || t[2] !== i
    ? ((T = ie(v, i)), (t[1] = v), (t[2] = i), (t[3] = T))
    : (T = t[3]);
  let E = T,
    D;
  t[4] !== b || t[5] !== E.canSearch
    ? ((D = E.canSearch || b.trim().length > 0),
      (t[4] = b),
      (t[5] = E.canSearch),
      (t[6] = D))
    : (D = t[6]);
  let O = D,
    k;
  t[7] !== v || t[8] !== s
    ? ((k = (e) => s({ draft: { ...v, ...e } })),
      (t[7] = v),
      (t[8] = s),
      (t[9] = k))
    : (k = t[9]);
  let A = k,
    M;
  t[10] === s
    ? (M = t[11])
    : ((M = () => s({ editor: null })), (t[10] = s), (t[11] = M));
  let N = M,
    P;
  t[12] === s
    ? (P = t[13])
    : ((P = (e) => {
        ((S.current = e), s({ editor: e }));
      }),
      (t[12] = s),
      (t[13] = P));
  let ne = P,
    F,
    I,
    L;
  if (
    t[14] !== v.departure_date ||
    t[15] !== v.return_date ||
    t[16] !== v.trip_type ||
    t[17] !== f
  ) {
    ((I = ae(v.departure_date)
      ? new Date(`${v.departure_date}T00:00:00Z`)
      : null),
      (L = ae(v.return_date) ? new Date(`${v.return_date}T00:00:00Z`) : null));
    let e = {
      month: `short`,
      day: `numeric`,
      year: `numeric`,
      timeZone: `UTC`,
    };
    ((F = I == null ? null : f.formatDate(I, e)),
      I &&
        L &&
        v.trip_type === `round_trip` &&
        L >= I &&
        (F = f.formatDateTimeRange(I, L, e)),
      (t[14] = v.departure_date),
      (t[15] = v.return_date),
      (t[16] = v.trip_type),
      (t[17] = f),
      (t[18] = F),
      (t[19] = I),
      (t[20] = L));
  } else ((F = t[18]), (I = t[19]), (L = t[20]));
  let R;
  t[21] !== N || t[22] !== O || t[23] !== x || t[24] !== c || t[25] !== l
    ? ((R = (e) => {
        if (
          !(e.target instanceof Node && !e.currentTarget.contains(e.target)) &&
          (e.key === `Escape` &&
            (e.preventDefault(), e.stopPropagation(), x ? N() : c()),
          e.key === `Enter` && e.target instanceof HTMLInputElement)
        ) {
          if ((e.stopPropagation(), e.nativeEvent.isComposing)) return;
          (e.preventDefault(), !x && O && l());
        }
      }),
      (t[21] = N),
      (t[22] = O),
      (t[23] = x),
      (t[24] = c),
      (t[25] = l),
      (t[26] = R))
    : (R = t[26]);
  let z;
  t[27] !== N || t[28] !== x || t[29] !== f
    ? ((z =
        x &&
        (0, $.jsx)(a, {
          color: `ghost`,
          radius: `full`,
          size: `inputIcon`,
          onClick: N,
          "aria-label": f.formatMessage({
            id: `flightSearch.back`,
            defaultMessage: `Back to trip details`,
            description: `Accessible label for the flight editor back button. Returns to the summary while preserving edits without submitting.`,
          }),
          children: (0, $.jsx)(h, {}),
        })),
      (t[27] = N),
      (t[28] = x),
      (t[29] = f),
      (t[30] = z))
    : (z = t[30]);
  let re = x ?? `summary`,
    B;
  t[31] === x
    ? (B = t[32])
    : ((B = (e) => {
        x && e?.focus({ preventScroll: !0 });
      }),
      (t[31] = x),
      (t[32] = B));
  let V;
  t[33] === x
    ? (V = t[34])
    : ((V = (0, $.jsx)(o, {
        id: `flightSearch.heading`,
        defaultMessage: `{editor, select, origin {Departure location} destination {Arrival location} dates {Travel dates} travelers {Travelers and cabin} other {Flight search}}`,
        description: `Heading for the flight search composer card. The editor value selects the active departure, arrival, travel dates, or travelers editor; other shows the summary heading.`,
        values: { editor: x },
      })),
      (t[33] = x),
      (t[34] = V));
  let H;
  t[35] !== m || t[36] !== B || t[37] !== V || t[38] !== re
    ? ((H = (0, $.jsx)(
        `h2`,
        {
          id: m,
          ref: B,
          className: `min-w-0 flex-1 text-sm font-medium outline-none`,
          tabIndex: -1,
          children: V,
        },
        re,
      )),
      (t[35] = m),
      (t[36] = B),
      (t[37] = V),
      (t[38] = re),
      (t[39] = H))
    : (H = t[39]);
  let U;
  t[40] === f
    ? (U = t[41])
    : ((U = f.formatMessage({
        id: `flightSearch.dismiss`,
        defaultMessage: `Close flight search`,
        description: `Accessible label for dismissing the flight form and restoring the ordinary composer without sending a message.`,
      })),
      (t[40] = f),
      (t[41] = U));
  let W;
  t[42] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, $.jsx)(y, {})), (t[42] = W))
    : (W = t[42]);
  let G;
  t[43] !== c || t[44] !== U
    ? ((G = (0, $.jsx)(a, {
        color: `ghost`,
        radius: `full`,
        size: `inputIcon`,
        onClick: c,
        "aria-label": U,
        children: W,
      })),
      (t[43] = c),
      (t[44] = U),
      (t[45] = G))
    : (G = t[45]);
  let K;
  t[46] !== H || t[47] !== G || t[48] !== z
    ? ((K = (0, $.jsxs)(`div`, {
        className: `flex shrink-0 items-center gap-2 px-4 pt-4`,
        children: [z, H, G],
      })),
      (t[46] = H),
      (t[47] = G),
      (t[48] = z),
      (t[49] = K))
    : (K = t[49]);
  let q;
  t[50] !== F ||
  t[51] !== I ||
  t[52] !== v.cabin_class ||
  t[53] !== v.destination ||
  t[54] !== v.max_connections ||
  t[55] !== v.origin ||
  t[56] !== v.party_size ||
  t[57] !== v.trip_type ||
  t[58] !== x ||
  t[59] !== ne ||
  t[60] !== L
    ? ((q =
        x == null &&
        (0, $.jsxs)($.Fragment, {
          children: [
            (0, $.jsx)(j, {
              title: (0, $.jsx)(o, {
                id: `flightSearch.confirmDetails`,
                defaultMessage: `Let’s confirm some details for your trip`,
                description: `Introduction above the editable route, dates, and travelers in the flight search composer card.`,
              }),
            }),
            (0, $.jsxs)(`div`, {
              className: `flex flex-col gap-1 select-none`,
              children: [
                (0, $.jsx)(Fe, {
                  buttonRef: (e) => w(`origin`, e),
                  icon: (0, $.jsx)(p, {}),
                  label: (0, $.jsx)(o, {
                    id: `flightSearch.origin`,
                    defaultMessage: `Departing from`,
                    description: `Label for the editable flight departure city or airport.`,
                  }),
                  onClick: () => ne(`origin`),
                  children: v.origin
                    ? (0, $.jsx)(xe, { value: v.origin })
                    : (0, $.jsx)(o, {
                        id: `flightSearch.origin.empty`,
                        defaultMessage: `Choose departure`,
                        description: `Placeholder for the flight departure when no city or airport has been provided.`,
                      }),
                }),
                (0, $.jsx)(Fe, {
                  buttonRef: (e) => w(`destination`, e),
                  icon: (0, $.jsx)(p, {}),
                  label: (0, $.jsx)(o, {
                    id: `flightSearch.destination`,
                    defaultMessage: `Arriving at`,
                    description: `Label for the editable flight destination city or airport.`,
                  }),
                  onClick: () => ne(`destination`),
                  children: v.destination
                    ? (0, $.jsx)(xe, { value: v.destination })
                    : (0, $.jsx)(o, {
                        id: `flightSearch.destination.empty`,
                        defaultMessage: `Choose destination`,
                        description: `Placeholder for the flight destination when no city or airport has been provided.`,
                      }),
                }),
                (0, $.jsxs)(Fe, {
                  buttonRef: (e) => w(`dates`, e),
                  icon: (0, $.jsx)(r, {}),
                  label: (0, $.jsx)(o, {
                    id: `flightSearch.dates`,
                    defaultMessage: `Dates`,
                    description: `Label for the editable flight travel dates and trip type.`,
                  }),
                  onClick: () => ne(`dates`),
                  children: [
                    F ??
                      (0, $.jsx)(o, {
                        id: `flightSearch.dates.empty`,
                        defaultMessage: `Choose travel dates`,
                        description: `Placeholder when a flight departure date has not been provided.`,
                      }),
                    v.trip_type === `one_way` &&
                      I &&
                      (0, $.jsx)(`span`, {
                        className: `block text-xs text-secondary`,
                        children: (0, $.jsx)(o, {
                          id: `flightSearch.oneWay`,
                          defaultMessage: `One way`,
                          description: `Summary label indicating that this flight search includes an outbound flight only.`,
                        }),
                      }),
                    v.trip_type === `round_trip` &&
                      I &&
                      !L &&
                      (0, $.jsx)(`span`, {
                        className: `block text-xs text-secondary`,
                        children: (0, $.jsx)(o, {
                          id: `flightSearch.addReturn`,
                          defaultMessage: `Add a return date`,
                          description: `Summary reminder when a round trip has a departure date but still requires a return date.`,
                        }),
                      }),
                  ],
                }),
                (0, $.jsxs)(Fe, {
                  buttonRef: (e) => w(`travelers`, e),
                  icon: (0, $.jsx)(d, {}),
                  label: (0, $.jsx)(o, {
                    id: `flightSearch.travelers`,
                    defaultMessage: `Travelers, cabin`,
                    description: `Label for the editable adult count, airline cabin, and stop limit in a flight search.`,
                  }),
                  onClick: () => ne(`travelers`),
                  children: [
                    (0, $.jsx)(o, {
                      id: `flightSearch.travelers.summary`,
                      defaultMessage: `{count, plural, one {# adult} other {# adults}} · {cabin, select, economy {Economy} premium_economy {Premium economy} business {Business} other {First}}`,
                      description: `Flight summary passenger count and cabin separated by a middle dot. Count is the adult passenger count; cabin selects the airline cabin name.`,
                      values: { count: v.party_size, cabin: v.cabin_class },
                    }),
                    v.max_connections != null &&
                      (0, $.jsx)(`span`, {
                        className: `block text-xs text-secondary`,
                        children: (0, $.jsx)(o, {
                          id: `flightSearch.stops.summary`,
                          defaultMessage: `{count, plural, =0 {Nonstop only} one {# stop or fewer} other {# stops or fewer}}`,
                          description: `Flight summary connection limit in each direction. Count is zero to nine; zero means nonstop flights only.`,
                          values: { count: v.max_connections },
                        }),
                      }),
                  ],
                }),
              ],
            }),
          ],
        })),
      (t[50] = F),
      (t[51] = I),
      (t[52] = v.cabin_class),
      (t[53] = v.destination),
      (t[54] = v.max_connections),
      (t[55] = v.origin),
      (t[56] = v.party_size),
      (t[57] = v.trip_type),
      (t[58] = x),
      (t[59] = ne),
      (t[60] = L),
      (t[61] = q))
    : (q = t[61]);
  let J;
  t[62] !== v || t[63] !== x || t[64] !== s
    ? ((J =
        (x === `origin` || x === `destination`) &&
        (0, $.jsx)(
          be,
          {
            value: v[x],
            otherLocation: v[x === `origin` ? `destination` : `origin`],
            onSelect: (e) => s({ draft: { ...v, [x]: e }, editor: null }),
          },
          x,
        )),
      (t[62] = v),
      (t[63] = x),
      (t[64] = s),
      (t[65] = J))
    : (J = t[65]);
  let Y;
  t[66] !== v || t[67] !== x || t[68] !== A || t[69] !== i
    ? ((Y =
        x === `dates` && (0, $.jsx)(fe, { draft: v, today: i, onChange: A })),
      (t[66] = v),
      (t[67] = x),
      (t[68] = A),
      (t[69] = i),
      (t[70] = Y))
    : (Y = t[70]);
  let oe;
  t[71] !== v || t[72] !== x || t[73] !== A
    ? ((oe = x === `travelers` && (0, $.jsx)(De, { draft: v, onChange: A })),
      (t[71] = v),
      (t[72] = x),
      (t[73] = A),
      (t[74] = oe))
    : (oe = t[74]);
  let se;
  t[75] !== q || t[76] !== J || t[77] !== Y || t[78] !== oe
    ? ((se = (0, $.jsxs)(`div`, {
        className: `flex max-h-96 min-h-0 flex-col gap-4 overflow-y-auto overscroll-contain p-4`,
        children: [q, J, Y, oe],
      })),
      (t[75] = q),
      (t[76] = J),
      (t[77] = Y),
      (t[78] = oe),
      (t[79] = se))
    : (se = t[79]);
  let ce;
  t[80] !== b ||
  t[81] !== g ||
  t[82] !== O ||
  t[83] !== x ||
  t[84] !== _ ||
  t[85] !== f ||
  t[86] !== s ||
  t[87] !== l
    ? ((ce =
        x == null &&
        (0, $.jsxs)(`div`, {
          className: `flex shrink-0 flex-col gap-2 border-t border-default p-4`,
          children: [
            (0, $.jsxs)(`div`, {
              className: `flex items-center gap-2`,
              children: [
                (0, $.jsx)(`label`, {
                  className: `sr-only`,
                  htmlFor: g,
                  children: (0, $.jsx)(o, {
                    id: `flightSearch.adjustment`,
                    defaultMessage: `Adjust your flight search`,
                    description: `Accessible label for optional free text sent with the edited itinerary. Typed adjustments override conflicting draft details.`,
                  }),
                }),
                (0, $.jsx)(te, {
                  id: g,
                  maxLength: 1e3,
                  name: `flight_search_adjustment`,
                  placeholder: f.formatMessage({
                    id: `flightSearch.adjustment.placeholder`,
                    defaultMessage: `Type to adjust search`,
                    description: `Placeholder in the optional flight search adjustment field beside Search. Users may describe trip changes or preferences.`,
                  }),
                  value: b,
                  onChange: (e) => s({ adjustment: e.currentTarget.value }),
                }),
                (0, $.jsx)(a, {
                  "aria-describedby": O ? void 0 : _,
                  disabled: !O,
                  size: `dialogAction`,
                  onClick: l,
                  children: (0, $.jsx)(o, {
                    id: `flightSearch.search`,
                    defaultMessage: `Search`,
                    description: `Primary flight form action submitting the edited itinerary and any typed adjustment to ChatGPT.`,
                  }),
                }),
              ],
            }),
            !O &&
              (0, $.jsx)(`p`, {
                id: _,
                className: `text-xs text-secondary`,
                children: (0, $.jsx)(o, {
                  id: `flightSearch.completeDetails`,
                  defaultMessage: `Complete your route, travel dates, and 1–9 adults, or type a change to continue`,
                  description: `Flight form help when required details are incomplete. Users can either finish the structured fields or describe changes in the adjustment field.`,
                }),
              }),
          ],
        })),
      (t[80] = b),
      (t[81] = g),
      (t[82] = O),
      (t[83] = x),
      (t[84] = _),
      (t[85] = f),
      (t[86] = s),
      (t[87] = l),
      (t[88] = ce))
    : (ce = t[88]);
  let le;
  t[89] !== N || t[90] !== x
    ? ((le =
        (x === `dates` || x === `travelers`) &&
        (0, $.jsx)(`div`, {
          className: `flex shrink-0 justify-end border-t border-default p-4`,
          children: (0, $.jsx)(a, {
            size: `dialogAction`,
            onClick: N,
            children: (0, $.jsx)(o, {
              id: `flightSearch.editor.done`,
              defaultMessage: `Done`,
              description: `Returns from the flight date or traveler editor to the trip summary, preserving edits without submitting a search.`,
            }),
          }),
        })),
      (t[89] = N),
      (t[90] = x),
      (t[91] = le))
    : (le = t[91]);
  let ue;
  return (
    t[92] !== m ||
    t[93] !== K ||
    t[94] !== se ||
    t[95] !== ce ||
    t[96] !== le ||
    t[97] !== R
      ? ((ue = (0, $.jsxs)(ee, {
          className: `@container max-h-[calc(100dvh/var(--codex-window-zoom)-var(--height-toolbar)-2rem)] min-h-0 min-w-0`,
          "aria-labelledby": m,
          role: `region`,
          onKeyDown: R,
          children: [K, se, ce, le],
        })),
        (t[92] = m),
        (t[93] = K),
        (t[94] = se),
        (t[95] = ce),
        (t[96] = le),
        (t[97] = R),
        (t[98] = ue))
      : (ue = t[98]),
    ue
  );
}
function Fe(e) {
  let t = (0, Ie.c)(16),
    { buttonRef: n, children: r, icon: i, label: a, onClick: o } = e,
    s = (0, Le.useId)(),
    c = (0, Le.useId)(),
    l = `${s} ${c}`,
    u;
  t[0] !== a || t[1] !== s
    ? ((u = (0, $.jsx)(`span`, {
        id: s,
        className: `text-xs text-secondary`,
        children: a,
      })),
      (t[0] = a),
      (t[1] = s),
      (t[2] = u))
    : (u = t[2]);
  let d;
  t[3] !== r || t[4] !== c
    ? ((d = (0, $.jsx)(`span`, {
        id: c,
        className: `text-sm break-words`,
        children: r,
      })),
      (t[3] = r),
      (t[4] = c),
      (t[5] = d))
    : (d = t[5]);
  let f;
  t[6] !== u || t[7] !== d
    ? ((f = (0, $.jsxs)(`span`, {
        className: `flex min-w-0 flex-1 flex-col gap-1`,
        children: [u, d],
      })),
      (t[6] = u),
      (t[7] = d),
      (t[8] = f))
    : (f = t[8]);
  let p;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, $.jsx)(_, {})), (t[9] = p))
    : (p = t[9]);
  let m;
  return (
    t[10] !== n || t[11] !== i || t[12] !== o || t[13] !== l || t[14] !== f
      ? ((m = (0, $.jsxs)(`button`, {
          ref: n,
          className: `group flex min-h-10 w-full cursor-interaction items-center gap-3 rounded-lg px-3 py-3 text-start text-base outline-none select-none hover:bg-primary-ghost-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 disabled:cursor-default disabled:opacity-50`,
          "aria-labelledby": l,
          type: `button`,
          onClick: o,
          children: [i, f, p],
        })),
        (t[10] = n),
        (t[11] = i),
        (t[12] = o),
        (t[13] = l),
        (t[14] = f),
        (t[15] = m))
      : (m = t[15]),
    m
  );
}
var Ie, Le, $;
function Re() {
  return (Re = e(() => {
    ((Ie = x()),
      (Le = g()),
      s(),
      O(),
      A(),
      c(),
      S(),
      D(),
      ye(),
      we(),
      ce(),
      Me(),
      ($ = v()));
  }))();
}
Re();
export { Ne as FlightSearchForm };
//# sourceMappingURL=form-2047e713e312.js.map
