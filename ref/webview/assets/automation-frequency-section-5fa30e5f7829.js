import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  BO as n,
  Cf as r,
  Cst as i,
  Din as a,
  Ein as o,
  Ey as s,
  Fy as c,
  GS as l,
  HO as u,
  Hcn as ee,
  KO as d,
  KS as f,
  LE as p,
  ME as m,
  Mst as h,
  Nin as g,
  Nst as _,
  Ny as v,
  Oin as y,
  PE as b,
  QO as x,
  QT as S,
  RE as C,
  Rin as te,
  Sst as ne,
  Ty as w,
  US as re,
  Ucn as T,
  WS as ie,
  XO as E,
  XT as D,
  YS as O,
  ZO as k,
  ZS as ae,
  cC as A,
  cO as oe,
  cfn as j,
  cot as se,
  eC as ce,
  ek as le,
  eln as M,
  lot as N,
  nS as ue,
  oC as P,
  oO as de,
  oS as fe,
  pC as F,
  qO as pe,
  rS as me,
  sfn as I,
  tC as he,
  tS as ge,
  wf as L,
} from "./app-shared-122c56612a72.js";
import {
  XFt as R,
  YFt as z,
  Yln as _e,
  qln as ve,
} from "./app-initial-69cd8dbddec5.js";
import { n as ye, t as be } from "./DatePicker-8cabde08f47b.js";
function xe(e, t) {
  let n = E(e);
  return n
    ? t.formatTime(new Date(2024, 0, 1, n.hour, n.minute), {
        hour: `numeric`,
        minute: `2-digit`,
      })
    : e;
}
var Se, B, Ce, V, we, Te, Ee, De, Oe, ke;
function H() {
  return (H = e(() => {
    (y(),
      k(),
      (Se = 1440),
      (B = 15),
      (Ce = Array.from({ length: Se / B }, (e, t) => {
        let n = t * B;
        return pe(Math.floor(n / 60), n % 60);
      })),
      (V = [
        {
          id: `hourly`,
          labelMessage: o({
            id: `settings.automations.scheduleMode.hourly`,
            defaultMessage: `Hourly`,
            description: `Dropdown label for an hourly automation schedule`,
          }),
        },
        {
          id: `daily`,
          labelMessage: o({
            id: `settings.automations.scheduleMode.daily`,
            defaultMessage: `Daily`,
            description: `Dropdown label for a daily automation schedule`,
          }),
        },
        {
          id: `weekdays`,
          labelMessage: o({
            id: `settings.automations.scheduleMode.weekdays`,
            defaultMessage: `Weekdays`,
            description: `Dropdown label for a weekdays-only automation schedule`,
          }),
        },
        {
          id: `weekly`,
          labelMessage: o({
            id: `settings.automations.scheduleMode.weekly`,
            defaultMessage: `Weekly`,
            description: `Dropdown label for a weekly automation schedule`,
          }),
        },
      ]),
      (we = {
        id: `custom`,
        labelMessage: o({
          id: `settings.automations.scheduleMode.custom`,
          defaultMessage: `Custom`,
          description: `Dropdown label for a custom automation schedule`,
        }),
      }),
      (Te = [...V, we]),
      (Ee = [
        ...V,
        {
          id: `monthly`,
          labelMessage: o({
            id: `settings.automations.scheduleMode.monthly`,
            defaultMessage: `Monthly`,
            description: `Dropdown label for a monthly cloud automation schedule`,
          }),
        },
        we,
      ]),
      (De = [
        {
          id: `hourly`,
          labelMessage: o({
            id: `settings.automations.scheduleMode.interval`,
            defaultMessage: `Interval`,
            description: `Dropdown label for a heartbeat automation interval schedule`,
          }),
        },
        ...Te.filter((e) => e.id !== `hourly`),
      ]),
      (Oe = Array.from({ length: 31 }, (e, t) => t + 1)),
      (ke = [
        {
          id: `MO`,
          labelMessage: o({
            id: `settings.automations.rrule.weekday.mon`,
            defaultMessage: `Mo`,
            description: `RRULE weekday short label`,
          }),
          longLabelMessage: o({
            id: `settings.automations.rrule.weekday.monday`,
            defaultMessage: `Monday`,
            description: `RRULE weekday long label`,
          }),
        },
        {
          id: `TU`,
          labelMessage: o({
            id: `settings.automations.rrule.weekday.tue`,
            defaultMessage: `Tu`,
            description: `RRULE weekday short label`,
          }),
          longLabelMessage: o({
            id: `settings.automations.rrule.weekday.tuesday`,
            defaultMessage: `Tuesday`,
            description: `RRULE weekday long label`,
          }),
        },
        {
          id: `WE`,
          labelMessage: o({
            id: `settings.automations.rrule.weekday.wed`,
            defaultMessage: `We`,
            description: `RRULE weekday short label`,
          }),
          longLabelMessage: o({
            id: `settings.automations.rrule.weekday.wednesday`,
            defaultMessage: `Wednesday`,
            description: `RRULE weekday long label`,
          }),
        },
        {
          id: `TH`,
          labelMessage: o({
            id: `settings.automations.rrule.weekday.thu`,
            defaultMessage: `Th`,
            description: `RRULE weekday short label`,
          }),
          longLabelMessage: o({
            id: `settings.automations.rrule.weekday.thursday`,
            defaultMessage: `Thursday`,
            description: `RRULE weekday long label`,
          }),
        },
        {
          id: `FR`,
          labelMessage: o({
            id: `settings.automations.rrule.weekday.fri`,
            defaultMessage: `Fr`,
            description: `RRULE weekday short label`,
          }),
          longLabelMessage: o({
            id: `settings.automations.rrule.weekday.friday`,
            defaultMessage: `Friday`,
            description: `RRULE weekday long label`,
          }),
        },
        {
          id: `SA`,
          labelMessage: o({
            id: `settings.automations.rrule.weekday.sat`,
            defaultMessage: `Sa`,
            description: `RRULE weekday short label`,
          }),
          longLabelMessage: o({
            id: `settings.automations.rrule.weekday.saturday`,
            defaultMessage: `Saturday`,
            description: `RRULE weekday long label`,
          }),
        },
        {
          id: `SU`,
          labelMessage: o({
            id: `settings.automations.rrule.weekday.sun`,
            defaultMessage: `Su`,
            description: `RRULE weekday short label`,
          }),
          longLabelMessage: o({
            id: `settings.automations.rrule.weekday.sunday`,
            defaultMessage: `Sunday`,
            description: `RRULE weekday long label`,
          }),
        },
      ]));
  }))();
}
function Ae(e) {
  let t = (0, W.c)(26),
    { appearance: n, value: i, onChange: a } = e,
    o = n === void 0 ? `default` : n,
    s = te(),
    [c, l] = (0, G.useState)(null),
    u;
  t[0] !== s || t[1] !== i
    ? ((u =
        i.length <= 3
          ? i.join(`, `)
          : s.formatMessage(
              {
                id: `inbox.automations.customMonthDays.summary`,
                defaultMessage: `{count, plural, one {# day} other {# days}}`,
                description: `Summary of selected days in a custom monthly schedule`,
              },
              { count: i.length },
            )),
      (t[0] = s),
      (t[1] = i),
      (t[2] = u))
    : (u = t[2]);
  let d = u,
    f;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (e) => {
        l(e?.closest(`.codex-dialog`) ?? null);
      }),
      (t[3] = f))
    : (f = t[3]);
  let h;
  t[4] === s
    ? (h = t[5])
    : ((h = s.formatMessage({
        id: `inbox.automations.customMonthDays.ariaLabel`,
        defaultMessage: `Days of the month`,
        description: `Accessible label for the custom schedule days of month selector`,
      })),
      (t[4] = s),
      (t[5] = h));
  let g = o === `form` ? `ghostTertiary` : `ghost`,
    _ = o === `form` ? `formValue` : `composerSm`,
    v = o === "default" && `text-base text-default`,
    y;
  t[6] === v
    ? (y = t[7])
    : ((y = ee(`max-w-40 truncate tabular-nums`, v)), (t[6] = v), (t[7] = y));
  let b;
  t[8] !== d || t[9] !== y
    ? ((b = (0, K.jsx)(`span`, { className: y, children: d })),
      (t[8] = d),
      (t[9] = y),
      (t[10] = b))
    : (b = t[10]);
  let x = o === `form` ? r : ne,
    S;
  t[11] === x
    ? (S = t[12])
    : ((S = (0, K.jsx)(p, { asset: x })), (t[11] = x), (t[12] = S));
  let C;
  t[13] !== S || t[14] !== h || t[15] !== g || t[16] !== _ || t[17] !== b
    ? ((C = (0, K.jsxs)(m, {
        ref: f,
        "aria-label": h,
        className: `max-w-full min-w-0`,
        color: g,
        size: _,
        children: [b, S],
      })),
      (t[13] = S),
      (t[14] = h),
      (t[15] = g),
      (t[16] = _),
      (t[17] = b),
      (t[18] = C))
    : (C = t[18]);
  let w;
  t[19] !== a || t[20] !== i
    ? ((w = Oe.map((e) => {
        let t = i.includes(e);
        return (0, K.jsx)(
          A.CheckboxItem,
          {
            checked: t,
            onCheckedChange: (t) => {
              let n = t === !0 ? [...i, e].sort(U) : i.filter((t) => t !== e);
              n.length > 0 && a(n);
            },
            children: e,
          },
          e,
        );
      })),
      (t[19] = a),
      (t[20] = i),
      (t[21] = w))
    : (w = t[21]);
  let re;
  return (
    t[22] !== c || t[23] !== C || t[24] !== w
      ? ((re = (0, K.jsx)(P, {
          scrollFade: !0,
          align: `end`,
          contentMaxHeight: `tall`,
          contentWidth: `sm`,
          portalContainer: c,
          triggerButton: C,
          children: w,
        })),
        (t[22] = c),
        (t[23] = C),
        (t[24] = w),
        (t[25] = re))
      : (re = t[25]),
    re
  );
}
function U(e, t) {
  return e - t;
}
var W, G, K;
function q() {
  return (q = e(() => {
    ((W = I()), i(), L(), T(), (G = j()), y(), H(), b(), F(), C(), (K = M()));
  }))();
}
function je(e) {
  let t = (0, J.c)(18),
    {
      appearance: n,
      ariaLabel: r,
      max: i,
      min: a,
      suffix: o,
      value: s,
      onChange: c,
    } = e,
    l =
      (n === void 0 ? `default` : n) === `form`
        ? `text-form-body`
        : `text-base`,
    u;
  t[0] === l
    ? (u = t[1])
    : ((u = ee(`flex items-center gap-1.5 text-default`, l)),
      (t[0] = l),
      (t[1] = u));
  let d = String(s),
    f;
  t[2] !== i || t[3] !== a || t[4] !== c || t[5] !== s
    ? ((f = (e) => {
        if (e.currentTarget.value.length === 0) {
          e.currentTarget.value = String(s);
          return;
        }
        let t = Math.min(
          i,
          Math.max(a, Math.round(Number(e.currentTarget.value))),
        );
        ((e.currentTarget.value = String(t)), t !== s && c(t));
      }),
      (t[2] = i),
      (t[3] = a),
      (t[4] = c),
      (t[5] = s),
      (t[6] = f))
    : (f = t[6]);
  let p;
  t[7] !== r || t[8] !== d || t[9] !== f || t[10] !== s
    ? ((p = (0, Ne.jsx)(
        `input`,
        {
          "aria-label": r,
          className: `w-12 bg-transparent text-end tabular-nums outline-none`,
          defaultValue: d,
          inputMode: `numeric`,
          pattern: `[0-9]*`,
          type: `text`,
          onBlur: f,
          onChange: Me,
        },
        s,
      )),
      (t[7] = r),
      (t[8] = d),
      (t[9] = f),
      (t[10] = s),
      (t[11] = p))
    : (p = t[11]);
  let m;
  t[12] === o
    ? (m = t[13])
    : ((m =
        o == null
          ? null
          : (0, Ne.jsx)(`span`, {
              className: `text-codex-description`,
              children: o,
            })),
      (t[12] = o),
      (t[13] = m));
  let h;
  return (
    t[14] !== u || t[15] !== p || t[16] !== m
      ? ((h = (0, Ne.jsxs)(`label`, { className: u, children: [p, m] })),
        (t[14] = u),
        (t[15] = p),
        (t[16] = m),
        (t[17] = h))
      : (h = t[17]),
    h
  );
}
function Me(e) {
  e.currentTarget.value = e.currentTarget.value.replaceAll(/[^0-9]/g, ``);
}
var J, Ne;
function Pe() {
  return (Pe = e(() => {
    ((J = I()), T(), (Ne = M()));
  }))();
}
function Fe(e, t) {
  let n = e
      .trim()
      .toLowerCase()
      .replace(/([ap])\.?m\.?$/, `$1m`),
    r = /^(\d{1,4})(?::(\d{2}))?\s*([ap](?:m)?)?$/.exec(n);
  if (r == null) return null;
  let [, i = ``, a, o] = r;
  if (a != null && i.length > 2) return null;
  let s = Number(i.length > 2 ? i.slice(0, -2) : i),
    c = Number(a ?? (i.length > 2 ? i.slice(-2) : `0`));
  if (c > 59 || s > (o == null ? 23 : 12) || (o != null && s < 1)) return null;
  if (o != null) s = (s % 12) + (o.startsWith(`p`) ? 12 : 0);
  else if (t != null && s >= 1 && s <= 12 && !i.startsWith(`0`)) {
    let e = Number(t.slice(0, 2)) * 60 + Number(t.slice(3)),
      n = s % 12;
    s = [n, n + 12].find((t) => t * 60 + c > e) ?? n;
  }
  return `${String(s).padStart(2, `0`)}:${String(c).padStart(2, `0`)}`;
}
function Ie(e) {
  let t = (0, Ve.c)(112),
    {
      appearance: n,
      value: i,
      onChange: a,
      isOptionVisible: o,
      timeZone: s,
      date: c,
    } = e,
    l = n === void 0 ? `default` : n,
    u = te(),
    d = (0, Y.useId)(),
    f = (0, Y.useRef)(null),
    m = (0, Y.useRef)(i),
    [g, _] = (0, Y.useState)(!1),
    [v, y] = (0, Y.useState)(!1),
    [b, x] = (0, Y.useState)(``),
    [S, C] = (0, Y.useState)(null),
    [w, re] = (0, Y.useState)(i),
    [T, ie] = (0, Y.useState)(),
    E;
  t[0] !== o || t[1] !== i
    ? ((E = [...new Set([...Ce, i])].filter((e) => o?.(e) ?? !0).sort()),
      (t[0] = o),
      (t[1] = i),
      (t[2] = E))
    : (E = t[2]);
  let D = E,
    O;
  t[3] !== o || t[4] !== S
    ? ((O = S != null && (o?.(S) ?? !0)), (t[3] = o), (t[4] = S), (t[5] = O))
    : (O = t[5]);
  let k = O,
    ae;
  t[6] === u
    ? (ae = t[7])
    : ((ae = u.formatMessage({
        id: `settings.automations.scheduleTime`,
        defaultMessage: `Time`,
        description: `Accessible label for the automation schedule time input`,
      })),
      (t[6] = u),
      (t[7] = ae));
  let A = ae,
    oe;
  t[8] !== c || t[9] !== u || t[10] !== s || t[11] !== i
    ? ((oe =
        s == null
          ? xe(i, u)
          : u.formatTime(de(c ?? `2026-01-01`, i, s, 0), {
              timeZone: s,
              hour: `numeric`,
              minute: `2-digit`,
              timeZoneName: c == null ? `shortGeneric` : `short`,
            })),
      (t[8] = c),
      (t[9] = u),
      (t[10] = s),
      (t[11] = i),
      (t[12] = oe))
    : (oe = t[12]);
  let j = oe,
    se;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((se = () => {
        (_(!1), y(!1), x(``));
      }),
      (t[13] = se))
    : (se = t[13]);
  let ce = se,
    le;
  t[14] !== v || t[15] !== a || t[16] !== S || t[17] !== k
    ? ((le = () => {
        (v && k && a(S), ce());
      }),
      (t[14] = v),
      (t[15] = a),
      (t[16] = S),
      (t[17] = k),
      (t[18] = le))
    : (le = t[18]);
  let M = le,
    N;
  t[19] === a
    ? (N = t[20])
    : ((N = (e) => {
        (a(e), ce(), f.current?.focus());
      }),
      (t[19] = a),
      (t[20] = N));
  let P = N,
    fe;
  t[21] !== g || t[22] !== i
    ? ((fe = () => {
        g || (re(i), _(!0));
      }),
      (t[21] = g),
      (t[22] = i),
      (t[23] = fe))
    : (fe = t[23]);
  let F = fe,
    pe;
  t[24] !== v || t[25] !== D || t[26] !== S || t[27] !== i
    ? ((pe = (e) => {
        (x(e), v ? e === `` && S != null && (m.current = S) : (m.current = i));
        let t = Fe(e, m.current);
        if ((C(t), t != null && D.length > 0)) {
          let e = Be,
            n = e(t),
            r = D.reduce((t, r) =>
              Math.abs(e(r) - n) < Math.abs(e(t) - n) ? r : t,
            );
          re(r);
        }
      }),
      (t[24] = v),
      (t[25] = D),
      (t[26] = S),
      (t[27] = i),
      (t[28] = pe))
    : (pe = t[28]);
  let I = pe,
    he;
  t[29] !== M || t[30] !== F
    ? ((he = (e) => {
        e ? F() : M();
      }),
      (t[29] = M),
      (t[30] = F),
      (t[31] = he))
    : (he = t[31]);
  let L =
      l === `form`
        ? `min-h-10 text-form-body text-secondary`
        : `h-token-button-composer-sm text-base leading-5 text-tertiary`,
    R;
  t[32] === L
    ? (R = t[33])
    : ((R = ee(
        `inline-flex min-w-0 items-center gap-2 rounded-md has-focus-visible:outline has-focus-visible:outline-2`,
        L,
      )),
      (t[32] = L),
      (t[33] = R));
  let z = g ? d : void 0,
    _e = g ? `${d}-${w}` : void 0,
    ve = v && b !== `` && !k,
    ye = !v,
    be = v ? b : j,
    Se = Math.max(j.length, b.length, 5),
    B = !v && `cursor-interaction caret-transparent`,
    V;
  t[34] === B
    ? (V = t[35])
    : ((V = ee(
        `min-w-0 max-w-full border-0 bg-transparent p-0 text-end text-[length:inherit] leading-[inherit] text-inherit tabular-nums outline-none`,
        B,
      )),
      (t[34] = B),
      (t[35] = V));
  let we;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((we = (e) => ie(e.currentTarget.closest(`[role="dialog"]`) ?? void 0)),
      (t[36] = we))
    : (we = t[36]);
  let Te;
  t[37] === I
    ? (Te = t[38])
    : ((Te = (e) => I(e.target.value)), (t[37] = I), (t[38] = Te));
  let Ee;
  t[39] !== w ||
  t[40] !== M ||
  t[41] !== v ||
  t[42] !== b.length ||
  t[43] !== g ||
  t[44] !== D ||
  t[45] !== S ||
  t[46] !== P ||
  t[47] !== F ||
  t[48] !== I ||
  t[49] !== k
    ? ((Ee = (e) => {
        if (!e.nativeEvent.isComposing) {
          if (
            (v &&
              S != null &&
              e.currentTarget.selectionStart === 0 &&
              e.currentTarget.selectionEnd === b.length &&
              !e.metaKey &&
              !e.ctrlKey &&
              !e.altKey &&
              (e.key.length === 1 ||
                e.key === `Backspace` ||
                e.key === `Delete`) &&
              (m.current = S),
            e.key === `Escape`)
          )
            (e.preventDefault(), e.stopPropagation(), ce());
          else if (e.key === `Tab`) M();
          else if (e.key === `Enter`)
            (e.preventDefault(),
              e.stopPropagation(),
              g ? (v ? k && M() : D.includes(w) && P(w)) : F());
          else if (e.key === `ArrowDown` || e.key === `ArrowUp`) {
            if ((e.preventDefault(), !g)) F();
            else {
              let t = D.indexOf(w),
                n =
                  D[
                    Math.max(
                      0,
                      Math.min(
                        D.length - 1,
                        t + (e.key === `ArrowDown` ? 1 : -1),
                      ),
                    )
                  ];
              n != null &&
                (re(n),
                C(n),
                x(
                  `${Number(n.slice(0, 2)) % 12 || 12}:${n.slice(3)} ${Number(n.slice(0, 2)) >= 12 ? `pm` : `am`}`,
                ),
                y(!0));
            }
          } else
            !v &&
              !e.metaKey &&
              !e.ctrlKey &&
              !e.altKey &&
              (e.key.length === 1 ||
                e.key === `Backspace` ||
                e.key === `Delete`) &&
              (e.preventDefault(),
              F(),
              y(!0),
              I(e.key.length === 1 ? e.key : ``));
        }
      }),
      (t[39] = w),
      (t[40] = M),
      (t[41] = v),
      (t[42] = b.length),
      (t[43] = g),
      (t[44] = D),
      (t[45] = S),
      (t[46] = P),
      (t[47] = F),
      (t[48] = I),
      (t[49] = k),
      (t[50] = Ee))
    : (Ee = t[50]);
  let De;
  t[51] !== v || t[52] !== S || t[53] !== F || t[54] !== I
    ? ((De = (e) => {
        (e.preventDefault(),
          F(),
          y(!0),
          v && S != null && (m.current = S),
          I(e.clipboardData.getData(`text`)));
      }),
      (t[51] = v),
      (t[52] = S),
      (t[53] = F),
      (t[54] = I),
      (t[55] = De))
    : (De = t[55]);
  let Oe;
  t[56] !== A ||
  t[57] !== g ||
  t[58] !== F ||
  t[59] !== z ||
  t[60] !== _e ||
  t[61] !== ve ||
  t[62] !== ye ||
  t[63] !== be ||
  t[64] !== Se ||
  t[65] !== V ||
  t[66] !== Te ||
  t[67] !== Ee ||
  t[68] !== De
    ? ((Oe = (0, X.jsx)(`input`, {
        ref: f,
        role: `combobox`,
        "aria-label": A,
        "aria-expanded": g,
        "aria-controls": z,
        "aria-activedescendant": _e,
        "aria-autocomplete": `none`,
        "aria-invalid": ve,
        autoComplete: `off`,
        readOnly: ye,
        value: be,
        size: Se,
        className: V,
        onFocus: we,
        onClick: F,
        onChange: Te,
        onKeyDown: Ee,
        onPaste: De,
      })),
      (t[56] = A),
      (t[57] = g),
      (t[58] = F),
      (t[59] = z),
      (t[60] = _e),
      (t[61] = ve),
      (t[62] = ye),
      (t[63] = be),
      (t[64] = Se),
      (t[65] = V),
      (t[66] = Te),
      (t[67] = Ee),
      (t[68] = De),
      (t[69] = Oe))
    : (Oe = t[69]);
  let ke;
  t[70] === F
    ? (ke = t[71])
    : ((ke = () => {
        (f.current?.focus(), F());
      }),
      (t[70] = F),
      (t[71] = ke));
  let H = l === `form` ? r : ne,
    Ae;
  t[72] === H
    ? (Ae = t[73])
    : ((Ae = (0, X.jsx)(p, { asset: H })), (t[72] = H), (t[73] = Ae));
  let U;
  t[74] !== A || t[75] !== ke || t[76] !== Ae
    ? ((U = (0, X.jsx)(`button`, {
        type: `button`,
        tabIndex: -1,
        "aria-label": A,
        className: `shrink-0 cursor-interaction`,
        onClick: ke,
        children: Ae,
      })),
      (t[74] = A),
      (t[75] = ke),
      (t[76] = Ae),
      (t[77] = U))
    : (U = t[77]);
  let W;
  t[78] !== R || t[79] !== Oe || t[80] !== U
    ? ((W = (0, X.jsx)(ue, {
        asChild: !0,
        children: (0, X.jsxs)(`div`, { className: R, children: [Oe, U] }),
      })),
      (t[78] = R),
      (t[79] = Oe),
      (t[80] = U),
      (t[81] = W))
    : (W = t[81]);
  let G, K;
  t[82] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (e) => {
        e.target instanceof Node &&
          f.current?.parentElement?.contains(e.target) &&
          e.preventDefault();
      }),
      (K = (e) => {
        (e.preventDefault(), ce());
      }),
      (t[82] = G),
      (t[83] = K))
    : ((G = t[82]), (K = t[83]));
  let q;
  t[84] === w
    ? (q = t[85])
    : ((q = (e) => {
        let t = e?.querySelector(`[data-time="${w}"]`);
        e != null &&
          t != null &&
          (e.scrollTop = t.offsetTop - (e.clientHeight - t.offsetHeight) / 2);
      }),
      (t[84] = w),
      (t[85] = q));
  let je;
  if (
    t[86] !== w ||
    t[87] !== u ||
    t[88] !== d ||
    t[89] !== D ||
    t[90] !== P ||
    t[91] !== i
  ) {
    let e;
    (t[93] !== w || t[94] !== u || t[95] !== d || t[96] !== P || t[97] !== i
      ? ((e = (e) =>
          (0, X.jsxs)(
            `button`,
            {
              id: `${d}-${e}`,
              type: `button`,
              role: `option`,
              "aria-selected": e === w,
              "data-time": e,
              tabIndex: -1,
              className: ee(
                `flex w-full cursor-interaction items-center justify-between gap-2 rounded-xl px-row-x py-row-y text-sm text-default tabular-nums hover:bg-primary-ghost-hover`,
                e === w && `bg-primary-ghost-hover`,
              ),
              onPointerDown: Le,
              onClick: () => P(e),
              children: [
                xe(e, u),
                e === i ? (0, X.jsx)(p, { asset: h }) : null,
              ],
            },
            e,
          )),
        (t[93] = w),
        (t[94] = u),
        (t[95] = d),
        (t[96] = P),
        (t[97] = i),
        (t[98] = e))
      : (e = t[98]),
      (je = D.map(e)),
      (t[86] = w),
      (t[87] = u),
      (t[88] = d),
      (t[89] = D),
      (t[90] = P),
      (t[91] = i),
      (t[92] = je));
  } else je = t[92];
  let Me;
  t[99] !== A || t[100] !== d || t[101] !== q || t[102] !== je
    ? ((Me = (0, X.jsx)(`div`, {
        ref: q,
        id: d,
        role: `listbox`,
        "aria-label": A,
        className: `relative max-h-72 min-h-0 overflow-y-auto`,
        children: je,
      })),
      (t[99] = A),
      (t[100] = d),
      (t[101] = q),
      (t[102] = je),
      (t[103] = Me))
    : (Me = t[103]);
  let J;
  t[104] !== T || t[105] !== Me
    ? ((J = (0, X.jsx)(me, {
        align: `end`,
        variant: `menu`,
        size: `content`,
        className: `min-w-40 overflow-hidden`,
        portalContainer: T,
        onOpenAutoFocus: ze,
        onCloseAutoFocus: Re,
        onInteractOutside: G,
        onEscapeKeyDown: K,
        children: Me,
      })),
      (t[104] = T),
      (t[105] = Me),
      (t[106] = J))
    : (J = t[106]);
  let Ne;
  return (
    t[107] !== g || t[108] !== he || t[109] !== W || t[110] !== J
      ? ((Ne = (0, X.jsxs)(ge, {
          open: g,
          onOpenChange: he,
          children: [W, J],
        })),
        (t[107] = g),
        (t[108] = he),
        (t[109] = W),
        (t[110] = J),
        (t[111] = Ne))
      : (Ne = t[111]),
    Ne
  );
}
function Le(e) {
  return e.preventDefault();
}
function Re(e) {
  return e.preventDefault();
}
function ze(e) {
  return e.preventDefault();
}
function Be(e) {
  return Number(e.slice(0, 2)) * 60 + Number(e.slice(3));
}
var Ve, Y, X;
function He() {
  return (He = e(() => {
    ((Ve = I()),
      _(),
      i(),
      L(),
      T(),
      (Y = j()),
      y(),
      H(),
      oe(),
      C(),
      fe(),
      (X = M()));
  }))();
}
function Ue(e) {
  let t = (0, We.c)(44),
    {
      appearance: n,
      ariaLabel: i,
      disabled: a,
      error: o,
      options: s,
      selectedId: c,
      selectedLabel: l,
      onSelect: u,
    } = e,
    d = n === void 0 ? `default` : n,
    f = a !== void 0 && a,
    _ = (0, Ge.useId)(),
    v = (0, Ge.useRef)(null),
    y;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (e) => {
        let t = v.current?.querySelector(`[data-selected="true"]`);
        t != null &&
          (e.preventDefault(),
          t.focus({ preventScroll: !0 }),
          requestAnimationFrame(() => {
            t.scrollIntoView({ block: `nearest` });
          }));
      }),
      (t[0] = y))
    : (y = t[0]);
  let b = o != null || void 0,
    x = o == null ? void 0 : _,
    S = d === `form` && `not-disabled:not-aria-disabled:text-secondary`,
    C = d === "default" && `pe-0`,
    te;
  t[1] !== S || t[2] !== C
    ? ((te = ee(`max-w-full min-w-0`, S, C)),
      (t[1] = S),
      (t[2] = C),
      (t[3] = te))
    : (te = t[3]);
  let w = d === `form` ? `ghostTertiary` : `ghost`,
    re = d === `form` ? `formValue` : `composerSm`,
    T;
  t[4] !== o || t[5] !== _
    ? ((T =
        o == null
          ? null
          : (0, Z.jsx)(`span`, { id: _, className: `sr-only`, children: o })),
      (t[4] = o),
      (t[5] = _),
      (t[6] = T))
    : (T = t[6]);
  let ie;
  t[7] === o
    ? (ie = t[8])
    : ((ie =
        o == null
          ? null
          : (0, Z.jsx)(z, {
              variant: `caution`,
              children: (0, Z.jsx)(g, {
                id: `automation.schedule.unsupportedInterval`,
                defaultMessage: `Unsupported`,
                description: `Badge beside a selected automation interval that the current owner's schedule policy does not allow. The user must choose a supported interval to save.`,
              }),
            })),
      (t[7] = o),
      (t[8] = ie));
  let E = d === "default" && `text-tertiary`,
    O = d === "default" && `text-base leading-5`,
    k;
  t[9] !== E || t[10] !== O
    ? ((k = ee(`truncate`, E, O)), (t[9] = E), (t[10] = O), (t[11] = k))
    : (k = t[11]);
  let ae;
  t[12] !== l || t[13] !== k
    ? ((ae = (0, Z.jsx)(`span`, { className: k, children: l })),
      (t[12] = l),
      (t[13] = k),
      (t[14] = ae))
    : (ae = t[14]);
  let oe = d === "default" ? `text-tertiary` : void 0,
    j = d === `form` ? r : ne,
    se;
  t[15] !== oe || t[16] !== j
    ? ((se = (0, Z.jsx)(p, { className: oe, asset: j })),
      (t[15] = oe),
      (t[16] = j),
      (t[17] = se))
    : (se = t[17]);
  let ce;
  t[18] !== i ||
  t[19] !== f ||
  t[20] !== re ||
  t[21] !== T ||
  t[22] !== ie ||
  t[23] !== ae ||
  t[24] !== se ||
  t[25] !== b ||
  t[26] !== x ||
  t[27] !== te ||
  t[28] !== w
    ? ((ce = (0, Z.jsxs)(m, {
        "aria-label": i,
        "aria-invalid": b,
        "aria-describedby": x,
        disabled: f,
        className: te,
        color: w,
        size: re,
        children: [T, ie, ae, se],
      })),
      (t[18] = i),
      (t[19] = f),
      (t[20] = re),
      (t[21] = T),
      (t[22] = ie),
      (t[23] = ae),
      (t[24] = se),
      (t[25] = b),
      (t[26] = x),
      (t[27] = te),
      (t[28] = w),
      (t[29] = ce))
    : (ce = t[29]);
  let le;
  if (t[30] !== u || t[31] !== s || t[32] !== c) {
    let e;
    (t[34] !== u || t[35] !== c
      ? ((e = (e) =>
          (0, Z.jsx)(
            A.Item,
            {
              "data-selected": e.id === c,
              rightIconAsset: e.id === c ? h : void 0,
              onSelect: () => {
                u(e.id);
              },
              children: e.label,
            },
            e.id,
          )),
        (t[34] = u),
        (t[35] = c),
        (t[36] = e))
      : (e = t[36]),
      (le = s.map(e)),
      (t[30] = u),
      (t[31] = s),
      (t[32] = c),
      (t[33] = le));
  } else le = t[33];
  let M;
  t[37] !== f || t[38] !== ce || t[39] !== le
    ? ((M = (0, Z.jsx)(P, {
        scrollFade: !0,
        disabled: f,
        modal: !0,
        align: `end`,
        contentRef: v,
        onOpenAutoFocus: y,
        contentWidth: `sm`,
        contentMaxHeight: `list`,
        triggerButton: ce,
        children: le,
      })),
      (t[37] = f),
      (t[38] = ce),
      (t[39] = le),
      (t[40] = M))
    : (M = t[40]);
  let N;
  return (
    t[41] !== o || t[42] !== M
      ? ((N = (0, Z.jsx)(D, { tooltipContent: o, children: M })),
        (t[41] = o),
        (t[42] = M),
        (t[43] = N))
      : (N = t[43]),
    N
  );
}
var We, Ge, Z;
function Ke() {
  return (Ke = e(() => {
    ((We = I()),
      _(),
      i(),
      L(),
      T(),
      (Ge = j()),
      y(),
      R(),
      b(),
      F(),
      C(),
      S(),
      (Z = M()));
  }))();
}
function qe(e) {
  let t = (0, Ye.c)(20),
    { appearance: n, value: i, onChange: a, weekdayLabelFormat: o } = e,
    s = n === void 0 ? `default` : n,
    c = te(),
    l;
  if (t[0] !== s || t[1] !== c || t[2] !== a || t[3] !== i || t[4] !== o) {
    let e;
    t[6] !== c || t[7] !== o
      ? ((e = (e, t) => ({
          id: e.id,
          label:
            o === `short`
              ? c.formatDate(Date.UTC(2024, 0, t + 1), {
                  weekday: `short`,
                  timeZone: `UTC`,
                })
              : c.formatMessage(e.longLabelMessage),
        })),
        (t[6] = c),
        (t[7] = o),
        (t[8] = e))
      : (e = t[8]);
    let n = ke.map(e),
      u;
    t[9] === i
      ? (u = t[10])
      : ((u = (e) => i.includes(e.id)), (t[9] = i), (t[10] = u));
    let d = n.filter(u).map(Je),
      f;
    t[11] === c
      ? (f = t[12])
      : ((f = c.formatMessage({
          id: `inbox.automations.customWeekdays.ariaLabel`,
          defaultMessage: `Days of the week`,
          description: `Accessible label for the custom schedule weekdays selector`,
        })),
        (t[11] = c),
        (t[12] = f));
    let h = s === "default" && `text-base text-default`,
      g;
    t[13] === h
      ? (g = t[14])
      : ((g = ee(`truncate`, h)), (t[13] = h), (t[14] = g));
    let _ = s === `form` ? r : ne,
      v;
    t[15] === _
      ? (v = t[16])
      : ((v = (0, Xe.jsx)(p, { asset: _ })), (t[15] = _), (t[16] = v));
    let y;
    (t[17] !== a || t[18] !== i
      ? ((y = (e) => {
          let t = i.includes(e.id);
          return (0, Xe.jsx)(
            A.CheckboxItem,
            {
              checked: t,
              onCheckedChange: (t) => {
                let n = t === !0 ? [...i, e.id] : i.filter((t) => t !== e.id);
                n.length > 0 && a(n);
              },
              children: e.label,
            },
            e.id,
          );
        }),
        (t[17] = a),
        (t[18] = i),
        (t[19] = y))
      : (y = t[19]),
      (l = (0, Xe.jsx)(P, {
        scrollFade: !0,
        align: `end`,
        contentWidth: `sm`,
        triggerButton: (0, Xe.jsxs)(m, {
          "aria-label": f,
          className: `max-w-full min-w-0`,
          color: s === `form` ? `ghostTertiary` : `ghost`,
          size: s === `form` ? `formValue` : `composerSm`,
          children: [
            (0, Xe.jsx)(`span`, {
              className: g,
              children: c.formatList(d, { type: `conjunction` }),
            }),
            v,
          ],
        }),
        children: n.map(y),
      })),
      (t[0] = s),
      (t[1] = c),
      (t[2] = a),
      (t[3] = i),
      (t[4] = o),
      (t[5] = l));
  } else l = t[5];
  return l;
}
function Je(e) {
  return e.label;
}
var Ye, Xe;
function Ze() {
  return (Ze = e(() => {
    ((Ye = I()), i(), L(), T(), y(), H(), b(), F(), C(), (Xe = M()));
  }))();
}
function Qe(e) {
  let t = (0, $e.c)(8),
    { actions: n, children: r, title: i } = e,
    a;
  t[0] !== n || t[1] !== i
    ? ((a =
        i != null || n != null
          ? (0, et.jsxs)(`div`, {
              className: `flex h-8 shrink-0 items-center justify-between gap-2 px-1 text-base text-tertiary`,
              children: [
                (0, et.jsx)(`span`, { className: `opacity-75`, children: i }),
                n,
              ],
            })
          : null),
      (t[0] = n),
      (t[1] = i),
      (t[2] = a))
    : (a = t[2]);
  let o;
  t[3] === r
    ? (o = t[4])
    : ((o = (0, et.jsx)(`div`, {
        className: `flex min-h-0 flex-col`,
        children: r,
      })),
      (t[3] = r),
      (t[4] = o));
  let s;
  return (
    t[5] !== a || t[6] !== o
      ? ((s = (0, et.jsxs)(`section`, {
          className: `flex min-h-0 flex-col`,
          children: [a, o],
        })),
        (t[5] = a),
        (t[6] = o),
        (t[7] = s))
      : (s = t[7]),
    s
  );
}
var $e, et;
function tt() {
  return (tt = e(() => {
    (($e = I()), (et = M()));
  }))();
}
function nt(e) {
  let r = (0, at.c)(190),
    {
      appearance: i,
      afterScheduleRows: a,
      beforeScheduleRows: o,
      grouped: s,
      showCustomRuleFallback: c,
      frequencyLabel: ee,
      heading: h,
      scheduleConfig: _,
      intervalStyle: y,
      scheduleSource: b,
      minuteIntervals: S,
      minuteIntervalDisabled: C,
      minuteIntervalError: ne,
      timeZone: T,
      onChangeEndDate: E,
      onUpdateScheduleDraft: D,
    } = e,
    O = i === void 0 ? `default` : i,
    k = s !== void 0 && s,
    A = c !== void 0 && c,
    oe = C !== void 0 && C,
    j = te(),
    [M, N] = (0, ot.useState)(!1),
    [ue, P] = (0, ot.useState)(``),
    de = y === `heartbeat`,
    fe = de ? De : Te;
  b === `cloud` && (fe = Ee);
  let F = S != null && _.mode === `hourly` && _.intervalMinutes != null,
    pe,
    me;
  if (r[0] !== j || r[1] !== F || r[2] !== S || r[3] !== fe) {
    let e;
    r[6] === j
      ? (e = r[7])
      : ((e = (e) => ({ id: e.id, label: j.formatMessage(e.labelMessage) })),
        (r[6] = j),
        (r[7] = e));
    let t = fe.map(e),
      n;
    (r[8] === j
      ? (n = r[9])
      : ((n = j.formatMessage($.minute)), (r[8] = j), (r[9] = n)),
      (pe = n),
      (me =
        S != null && (S.length > 0 || F)
          ? [{ id: `minute`, label: pe }, ...t]
          : t),
      (r[0] = j),
      (r[1] = F),
      (r[2] = S),
      (r[3] = fe),
      (r[4] = pe),
      (r[5] = me));
  } else ((pe = r[4]), (me = r[5]));
  let I = me,
    he,
    ge,
    L,
    R,
    z,
    _e,
    ye,
    be,
    xe,
    Se,
    B,
    Ce,
    V,
    we,
    H,
    U,
    W,
    G;
  if (
    r[10] !== O ||
    r[11] !== o ||
    r[12] !== ee ||
    r[13] !== I ||
    r[14] !== k ||
    r[15] !== h ||
    r[16] !== j ||
    r[17] !== de ||
    r[18] !== F ||
    r[19] !== oe ||
    r[20] !== ne ||
    r[21] !== S ||
    r[22] !== pe ||
    r[23] !== E ||
    r[24] !== D ||
    r[25] !== ue ||
    r[26] !== _ ||
    r[27] !== fe ||
    r[28] !== b ||
    r[29] !== T
  ) {
    let e = fe.find((e) => e.id === _.mode) ?? fe[0],
      t = _.weekdays[0] ?? ke[0].id;
    _e = _.monthDay ?? 1;
    let i = ke.find((e) => e.id === t) ?? ke[0];
    ye =
      _.oneTimeDate != null ||
      _.mode === `daily` ||
      _.mode === `weekdays` ||
      _.mode === `weekly` ||
      _.mode === `monthly`;
    let a;
    (r[48] !== _.customRrule || r[49] !== _.mode || r[50] !== _.oneTimeDate
      ? ((a =
          _.oneTimeDate == null && _.mode === `custom`
            ? le(_.customRrule)
            : null),
        (r[48] = _.customRrule),
        (r[49] = _.mode),
        (r[50] = _.oneTimeDate),
        (r[51] = a))
      : (a = r[51]),
      (L = a));
    let s;
    (r[52] !== ue || r[53] !== _
      ? ((s = x({ ..._, mode: `custom`, customRrule: ue })),
        (r[52] = ue),
        (r[53] = _),
        (r[54] = s))
      : (s = r[54]),
      (z = s));
    let c;
    (r[55] !== D || r[56] !== _
      ? ((c = (e) => {
          D({ ..._, ...e });
        }),
        (r[55] = D),
        (r[56] = _),
        (r[57] = c))
      : (c = r[57]),
      (G = c));
    let l;
    r[58] !== E || r[59] !== G
      ? ((l = (e) => {
          E == null ? G({ untilDate: e }) : E(e);
        }),
        (r[58] = E),
        (r[59] = G),
        (r[60] = l))
      : (l = r[60]);
    let d = l,
      f;
    (r[61] !== L || r[62] !== G
      ? ((f = (e) => {
          L != null && G({ customRrule: n({ ...L, ...e }) });
        }),
        (r[61] = L),
        (r[62] = G),
        (r[63] = f))
      : (f = r[63]),
      (W = f));
    let y;
    (r[64] !== O ||
    r[65] !== d ||
    r[66] !== j ||
    r[67] !== _.oneTimeDate ||
    r[68] !== _.untilDate ||
    r[69] !== b ||
    r[70] !== T
      ? ((y =
          b === `cloud` && _.oneTimeDate == null
            ? (0, Q.jsxs)(Q.Fragment, {
                children: [
                  (0, Q.jsx)(v, {
                    control: (0, Q.jsx)(Ue, {
                      appearance: O,
                      ariaLabel: j.formatMessage({
                        id: `inbox.automations.endRepeat.ariaLabel`,
                        defaultMessage: `End repeat`,
                        description: `Accessible label for choosing when a cloud scheduled task stops repeating`,
                      }),
                      options: [
                        {
                          id: `never`,
                          label: j.formatMessage($.endRepeatNever),
                        },
                        {
                          id: `on-date`,
                          label: j.formatMessage($.endRepeatOnDate),
                        },
                      ],
                      selectedId: _.untilDate == null ? `never` : `on-date`,
                      selectedLabel: j.formatMessage(
                        _.untilDate == null
                          ? $.endRepeatNever
                          : $.endRepeatOnDate,
                      ),
                      onSelect: (e) => {
                        if (e === (_.untilDate == null ? `never` : `on-date`))
                          return;
                        if (e === `never`) {
                          d(void 0);
                          return;
                        }
                        let t = new Date();
                        (t.setMonth(t.getMonth() + 1),
                          d(
                            new Intl.DateTimeFormat(`en-CA`, {
                              timeZone: T,
                              year: `numeric`,
                              month: `2-digit`,
                              day: `2-digit`,
                            }).format(t),
                          ));
                      },
                    }),
                    label: j.formatMessage({
                      id: `inbox.automations.endRepeat.label`,
                      defaultMessage: `End repeat`,
                      description: `Label for choosing when a cloud scheduled task stops repeating`,
                    }),
                    variant: `nested`,
                  }),
                  _.untilDate == null
                    ? null
                    : (0, Q.jsx)(v, {
                        control: (0, Q.jsx)(it, {
                          appearance: O,
                          ariaLabel: j.formatMessage({
                            id: `inbox.automations.endRepeatDate.ariaLabel`,
                            defaultMessage: `End date`,
                            description: `Accessible label for the date when a cloud scheduled task stops repeating`,
                          }),
                          timeZone: T,
                          value: _.untilDate,
                          onChange: d,
                        }),
                        label: j.formatMessage({
                          id: `inbox.automations.endRepeatDate.label`,
                          defaultMessage: `Date`,
                          description: `Label for the date when a cloud scheduled task stops repeating`,
                        }),
                        variant: `nested`,
                      }),
                ],
              })
            : null),
        (r[64] = O),
        (r[65] = d),
        (r[66] = j),
        (r[67] = _.oneTimeDate),
        (r[68] = _.untilDate),
        (r[69] = b),
        (r[70] = T),
        (r[71] = y))
      : (y = r[71]),
      (R = y),
      (ge = Qe),
      r[72] !== h ||
      r[73] !== j ||
      r[74] !== _.customRrule ||
      r[75] !== _.mode ||
      r[76] !== _.oneTimeDate
        ? ((B =
            _.oneTimeDate == null &&
            _.mode === `custom` &&
            (h === void 0 || h != null)
              ? (0, Q.jsx)(m, {
                  "aria-label": j.formatMessage({
                    id: `inbox.automations.scheduleRule.open`,
                    defaultMessage: `Edit schedule rule`,
                    description: `Accessible label for opening the custom schedule RRULE dialog`,
                  }),
                  className: `h-7 w-7 rounded-md !p-1 text-default opacity-75 hover:opacity-100`,
                  color: `ghostActive`,
                  size: `icon`,
                  onClick: () => {
                    (P(_.customRrule), N(!0));
                  },
                  children: (0, Q.jsx)(p, { asset: se }),
                })
              : null),
          (r[72] = h),
          (r[73] = j),
          (r[74] = _.customRrule),
          (r[75] = _.mode),
          (r[76] = _.oneTimeDate),
          (r[77] = B))
        : (B = r[77]),
      r[78] === h
        ? (Ce = r[79])
        : ((Ce =
            h === void 0
              ? (0, Q.jsx)(g, {
                  id: `inbox.automations.frequency`,
                  defaultMessage: `Frequency`,
                  description: `Section label above scheduled task frequency controls`,
                })
              : h),
          (r[78] = h),
          (r[79] = Ce)),
      (he = w),
      (V = k ? `input` : `default`),
      (we = o),
      (H =
        _.oneTimeDate == null
          ? (0, Q.jsx)(v, {
              control: (0, Q.jsx)(Ue, {
                appearance: O,
                ariaLabel: j.formatMessage({
                  id: `settings.automations.scheduleModeLabel`,
                  defaultMessage: `Repeat schedule`,
                  description: `Aria label for schedule type dropdown`,
                }),
                options: I,
                selectedId: F ? `minute` : _.mode,
                selectedLabel: F ? pe : j.formatMessage(e.labelMessage),
                onSelect: (e) => {
                  if (e === `minute`) {
                    !F &&
                      S?.[0] != null &&
                      G({ mode: `hourly`, intervalMinutes: S[0] });
                    return;
                  }
                  (e !== _.mode || F) &&
                    D(u(S == null ? _ : { ..._, intervalMinutes: null }, e));
                },
              }),
              label:
                ee ??
                j.formatMessage({
                  id: `inbox.automations.repeat.label`,
                  defaultMessage: `Repeat`,
                  description: `Label for the scheduled task repeat mode row`,
                }),
              variant: `nested`,
            })
          : (0, Q.jsx)(v, {
              control: (0, Q.jsx)(it, {
                appearance: O,
                ariaLabel: j.formatMessage({
                  id: `inbox.automations.oneTimeDate.ariaLabel`,
                  defaultMessage: `Scheduled date`,
                  description: `Accessible label for choosing the date of a one-time cloud scheduled task`,
                }),
                timeZone: T,
                value: _.oneTimeDate,
                onChange: (e) => {
                  G({ oneTimeDate: e });
                },
              }),
              label: j.formatMessage({
                id: `inbox.automations.oneTimeDate.label`,
                defaultMessage: `Date`,
                description: `Label for the date of a one-time scheduled task`,
              }),
              variant: `nested`,
            })),
      r[80] !== O ||
      r[81] !== j ||
      r[82] !== F ||
      r[83] !== oe ||
      r[84] !== ne ||
      r[85] !== S ||
      r[86] !== _.intervalMinutes ||
      r[87] !== _.oneTimeDate ||
      r[88] !== G
        ? ((U =
            F && _.oneTimeDate == null
              ? (0, Q.jsx)(v, {
                  control: (0, Q.jsx)(Ue, {
                    appearance: O,
                    ariaLabel: j.formatMessage({
                      id: `automations.cloudSchedule.minuteInterval`,
                      defaultMessage: `Repeat interval in minutes`,
                      description: `Accessible label for the cloud automation minute interval dropdown`,
                    }),
                    disabled: oe,
                    error: ne,
                    options: S.map((e) => ({
                      id: String(e),
                      label: j.formatMessage($.minutes, { count: e }),
                    })),
                    selectedId: String(_.intervalMinutes),
                    selectedLabel: j.formatMessage($.minutes, {
                      count: _.intervalMinutes,
                    }),
                    onSelect: (e) => G({ intervalMinutes: Number(e) }),
                  }),
                  label: (0, Q.jsx)(g, {
                    id: `settings.automations.scheduleIntervalLabel`,
                    defaultMessage: `Every`,
                    description: `Label for the automation interval input`,
                  }),
                  variant: `nested`,
                })
              : null),
          (r[80] = O),
          (r[81] = j),
          (r[82] = F),
          (r[83] = oe),
          (r[84] = ne),
          (r[85] = S),
          (r[86] = _.intervalMinutes),
          (r[87] = _.oneTimeDate),
          (r[88] = G),
          (r[89] = U))
        : (U = r[89]),
      r[90] !== O ||
      r[91] !== j ||
      r[92] !== de ||
      r[93] !== _.intervalMinutes ||
      r[94] !== _.mode ||
      r[95] !== _.oneTimeDate ||
      r[96] !== G
        ? ((be =
            _.oneTimeDate == null && de && _.mode === `hourly`
              ? (0, Q.jsx)(v, {
                  control: (0, Q.jsx)(je, {
                    appearance: O,
                    ariaLabel: j.formatMessage({
                      id: `settings.automations.scheduleIntervalMinutes`,
                      defaultMessage: `Interval minutes`,
                      description: `Accessible label for the heartbeat interval minutes input`,
                    }),
                    max: 999,
                    min: 1,
                    suffix:
                      _.intervalMinutes === 1
                        ? j.formatMessage({
                            id: `settings.automations.scheduleIntervalMinuteSuffix`,
                            defaultMessage: `minute`,
                            description: `Singular suffix label for the heartbeat automation interval minutes input`,
                          })
                        : j.formatMessage({
                            id: `settings.automations.scheduleIntervalMinutesSuffix`,
                            defaultMessage: `minutes`,
                            description: `Plural suffix label for the heartbeat automation interval minutes input`,
                          }),
                    value: _.intervalMinutes ?? 30,
                    onChange: (e) => {
                      G({ intervalMinutes: e });
                    },
                  }),
                  label: j.formatMessage({
                    id: `settings.automations.scheduleIntervalLabel`,
                    defaultMessage: `Every`,
                    description: `Label for the automation interval input`,
                  }),
                  variant: `nested`,
                })
              : null),
          (r[90] = O),
          (r[91] = j),
          (r[92] = de),
          (r[93] = _.intervalMinutes),
          (r[94] = _.mode),
          (r[95] = _.oneTimeDate),
          (r[96] = G),
          (r[97] = be))
        : (be = r[97]),
      r[98] !== O ||
      r[99] !== j ||
      r[100] !== F ||
      r[101] !== _.intervalHours ||
      r[102] !== _.mode ||
      r[103] !== _.oneTimeDate ||
      r[104] !== b ||
      r[105] !== G
        ? ((xe =
            _.oneTimeDate == null && b === `cloud` && _.mode === `hourly` && !F
              ? (0, Q.jsx)(v, {
                  control: (0, Q.jsx)(je, {
                    appearance: O,
                    ariaLabel: j.formatMessage({
                      id: `inbox.automations.customInterval.ariaLabel`,
                      defaultMessage: `Repeat interval`,
                      description: `Accessible label for the custom schedule interval input`,
                    }),
                    max: 23,
                    min: 1,
                    suffix: j.formatMessage($.hourlyUnit, {
                      count: _.intervalHours,
                    }),
                    value: _.intervalHours,
                    onChange: (e) => {
                      G({ intervalHours: e });
                    },
                  }),
                  label: j.formatMessage({
                    id: `settings.automations.scheduleIntervalLabel`,
                    defaultMessage: `Every`,
                    description: `Label for the automation interval input`,
                  }),
                  variant: `nested`,
                })
              : null),
          (r[98] = O),
          (r[99] = j),
          (r[100] = F),
          (r[101] = _.intervalHours),
          (r[102] = _.mode),
          (r[103] = _.oneTimeDate),
          (r[104] = b),
          (r[105] = G),
          (r[106] = xe))
        : (xe = r[106]),
      (Se =
        _.oneTimeDate == null && _.mode === `weekly`
          ? (0, Q.jsx)(v, {
              control:
                b === `cloud` || _.weekdays.length > 1
                  ? (0, Q.jsx)(qe, {
                      appearance: O,
                      value: _.weekdays,
                      onChange: (e) => {
                        G({ weekdays: e });
                      },
                    })
                  : (0, Q.jsx)(Ue, {
                      appearance: O,
                      ariaLabel: j.formatMessage({
                        id: `inbox.automations.scheduleWeekday.ariaLabel`,
                        defaultMessage: `Day of the week`,
                        description: `Accessible label for the weekly automation day selector`,
                      }),
                      options: ke.map((e) => ({
                        id: e.id,
                        label: j.formatMessage(e.longLabelMessage),
                      })),
                      selectedId: i.id,
                      selectedLabel: j.formatMessage(i.longLabelMessage),
                      onSelect: (e) => {
                        G({ weekdays: [e] });
                      },
                    }),
              label: j.formatMessage({
                id: `inbox.automations.day.label`,
                defaultMessage: `On`,
                description: `Label for the scheduled task weekday row`,
              }),
              labelSizing: `content`,
              variant: `nested`,
            })
          : null),
      (r[10] = O),
      (r[11] = o),
      (r[12] = ee),
      (r[13] = I),
      (r[14] = k),
      (r[15] = h),
      (r[16] = j),
      (r[17] = de),
      (r[18] = F),
      (r[19] = oe),
      (r[20] = ne),
      (r[21] = S),
      (r[22] = pe),
      (r[23] = E),
      (r[24] = D),
      (r[25] = ue),
      (r[26] = _),
      (r[27] = fe),
      (r[28] = b),
      (r[29] = T),
      (r[30] = he),
      (r[31] = ge),
      (r[32] = L),
      (r[33] = R),
      (r[34] = z),
      (r[35] = _e),
      (r[36] = ye),
      (r[37] = be),
      (r[38] = xe),
      (r[39] = Se),
      (r[40] = B),
      (r[41] = Ce),
      (r[42] = V),
      (r[43] = we),
      (r[44] = H),
      (r[45] = U),
      (r[46] = W),
      (r[47] = G));
  } else
    ((he = r[30]),
      (ge = r[31]),
      (L = r[32]),
      (R = r[33]),
      (z = r[34]),
      (_e = r[35]),
      (ye = r[36]),
      (be = r[37]),
      (xe = r[38]),
      (Se = r[39]),
      (B = r[40]),
      (Ce = r[41]),
      (V = r[42]),
      (we = r[43]),
      (H = r[44]),
      (U = r[45]),
      (W = r[46]),
      (G = r[47]));
  let K;
  r[107] !== O ||
  r[108] !== j ||
  r[109] !== _.mode ||
  r[110] !== _.oneTimeDate ||
  r[111] !== _e ||
  r[112] !== G
    ? ((K =
        _.oneTimeDate == null && _.mode === `monthly`
          ? (0, Q.jsx)(v, {
              control: (0, Q.jsx)(Ue, {
                appearance: O,
                ariaLabel: j.formatMessage({
                  id: `inbox.automations.monthDay.ariaLabel`,
                  defaultMessage: `Day of the month`,
                  description: `Accessible label for the monthly scheduled task day-of-month selector`,
                }),
                options: Oe.map(rt),
                selectedId: String(_e),
                selectedLabel: String(_e),
                onSelect: (e) => {
                  G({ monthDay: Number(e) });
                },
              }),
              label: j.formatMessage({
                id: `inbox.automations.day.label`,
                defaultMessage: `On`,
                description: `Label for the scheduled task weekday row`,
              }),
              variant: `nested`,
            })
          : null),
      (r[107] = O),
      (r[108] = j),
      (r[109] = _.mode),
      (r[110] = _.oneTimeDate),
      (r[111] = _e),
      (r[112] = G),
      (r[113] = K))
    : (K = r[113]);
  let q;
  r[114] !== O ||
  r[115] !== j ||
  r[116] !== _.oneTimeDate ||
  r[117] !== _.time ||
  r[118] !== ye ||
  r[119] !== T ||
  r[120] !== G
    ? ((q = ye
        ? (0, Q.jsx)(v, {
            control: (0, Q.jsx)(Ie, {
              appearance: O,
              value: _.time,
              timeZone: T,
              date: _.oneTimeDate,
              onChange: (e) => {
                G({ time: e });
              },
            }),
            label:
              _.oneTimeDate == null
                ? j.formatMessage({
                    id: `inbox.automations.scheduleTime.label`,
                    defaultMessage: `Time`,
                    description: `Label for the scheduled task time row`,
                  })
                : j.formatMessage({
                    id: `inbox.automations.scheduleStartTime.label`,
                    defaultMessage: `Start time`,
                    description: `Label for the time a one-time scheduled task starts`,
                  }),
            variant: `nested`,
          })
        : null),
      (r[114] = O),
      (r[115] = j),
      (r[116] = _.oneTimeDate),
      (r[117] = _.time),
      (r[118] = ye),
      (r[119] = T),
      (r[120] = G),
      (r[121] = q))
    : (q = r[121]);
  let Me;
  r[122] !== O || r[123] !== L || r[124] !== j || r[125] !== T || r[126] !== W
    ? ((Me =
        L == null
          ? null
          : (0, Q.jsxs)(Q.Fragment, {
              children: [
                (0, Q.jsx)(v, {
                  control: (0, Q.jsx)(Ue, {
                    appearance: O,
                    ariaLabel: j.formatMessage({
                      id: `inbox.automations.customFrequency.ariaLabel`,
                      defaultMessage: `Repeat frequency`,
                      description: `Accessible label for the custom scheduled task frequency selector`,
                    }),
                    options: st.map((e) => ({
                      id: e,
                      label: j.formatMessage(lt[e]),
                    })),
                    selectedId: L.frequency,
                    selectedLabel: j.formatMessage(lt[L.frequency]),
                    onSelect: (e) => {
                      W({ frequency: e });
                    },
                  }),
                  label: j.formatMessage({
                    id: `inbox.automations.customFrequency.label`,
                    defaultMessage: `Repeats`,
                    description: `Label for the custom schedule frequency row`,
                  }),
                  variant: `nested`,
                }),
                (0, Q.jsx)(v, {
                  control: (0, Q.jsx)(je, {
                    appearance: O,
                    ariaLabel: j.formatMessage({
                      id: `inbox.automations.customInterval.ariaLabel`,
                      defaultMessage: `Repeat interval`,
                      description: `Accessible label for the custom schedule interval input`,
                    }),
                    max: 999,
                    min: 1,
                    suffix: j.formatMessage(ut[L.frequency], {
                      count: L.interval,
                    }),
                    value: L.interval,
                    onChange: (e) => {
                      W({ interval: e });
                    },
                  }),
                  label: j.formatMessage({
                    id: `inbox.automations.customInterval.label`,
                    defaultMessage: `Every`,
                    description: `Label for the custom schedule interval row`,
                  }),
                  variant: `nested`,
                }),
                L.frequency === `weekly`
                  ? (0, Q.jsx)(v, {
                      control: (0, Q.jsx)(qe, {
                        appearance: O,
                        value: L.weekdays,
                        onChange: (e) => {
                          W({ weekdays: e });
                        },
                      }),
                      label: j.formatMessage({
                        id: `inbox.automations.customWeekdays.label`,
                        defaultMessage: `On`,
                        description: `Label for the custom schedule weekdays row`,
                      }),
                      labelSizing: `content`,
                      variant: `nested`,
                    })
                  : null,
                L.frequency === `yearly`
                  ? (0, Q.jsx)(v, {
                      control: (0, Q.jsx)(Ue, {
                        appearance: O,
                        ariaLabel: j.formatMessage({
                          id: `inbox.automations.customMonth.ariaLabel`,
                          defaultMessage: `Month`,
                          description: `Accessible label for the custom schedule month selector`,
                        }),
                        options: ct.map((e) => ({
                          id: String(e),
                          label: j.formatDate(new Date(2024, e - 1, 1), {
                            month: `long`,
                          }),
                        })),
                        selectedId: String(L.month),
                        selectedLabel: j.formatDate(
                          new Date(2024, L.month - 1, 1),
                          { month: `long` },
                        ),
                        onSelect: (e) => {
                          W({ month: Number(e) });
                        },
                      }),
                      label: j.formatMessage({
                        id: `inbox.automations.customMonth.label`,
                        defaultMessage: `In`,
                        description: `Label for the custom schedule month row`,
                      }),
                      variant: `nested`,
                    })
                  : null,
                L.frequency === `monthly` || L.frequency === `yearly`
                  ? (0, Q.jsx)(v, {
                      control: (0, Q.jsx)(Ae, {
                        appearance: O,
                        value: L.monthDays,
                        onChange: (e) => {
                          W({ monthDays: e });
                        },
                      }),
                      label: j.formatMessage({
                        id: `inbox.automations.customMonthDay.label`,
                        defaultMessage: `On days`,
                        description: `Label for the custom schedule days of month row`,
                      }),
                      variant: `nested`,
                    })
                  : null,
                L.frequency === `hourly`
                  ? (0, Q.jsx)(v, {
                      control: (0, Q.jsx)(je, {
                        appearance: O,
                        ariaLabel: j.formatMessage({
                          id: `inbox.automations.customMinute.ariaLabel`,
                          defaultMessage: `Minute past the hour`,
                          description: `Accessible label for the custom hourly schedule minute input`,
                        }),
                        max: 59,
                        min: 0,
                        value: L.minute,
                        onChange: (e) => {
                          W({ minute: e });
                        },
                      }),
                      label: j.formatMessage({
                        id: `inbox.automations.customMinute.label`,
                        defaultMessage: `At minute`,
                        description: `Label for the custom hourly schedule minute row`,
                      }),
                      variant: `nested`,
                    })
                  : (0, Q.jsx)(v, {
                      control: (0, Q.jsx)(Ie, {
                        appearance: O,
                        value: L.time,
                        timeZone: T,
                        onChange: (e) => {
                          W({ time: e });
                        },
                      }),
                      label: j.formatMessage({
                        id: `inbox.automations.customStartTime.label`,
                        defaultMessage: `Start time`,
                        description: `Label for the time a custom recurring scheduled task starts`,
                      }),
                      variant: `nested`,
                    }),
              ],
            })),
      (r[122] = O),
      (r[123] = L),
      (r[124] = j),
      (r[125] = T),
      (r[126] = W),
      (r[127] = Me))
    : (Me = r[127]);
  let J;
  r[128] !== L ||
  r[129] !== j ||
  r[130] !== _.customRrule ||
  r[131] !== _.mode ||
  r[132] !== _.oneTimeDate ||
  r[133] !== A
    ? ((J =
        A && _.mode === `custom` && _.oneTimeDate == null && L == null
          ? (0, Q.jsx)(v, {
              variant: `nested`,
              label: d({
                rrule: _.customRrule,
                intl: j,
                fallbackMessage: j.formatMessage({
                  id: `inbox.automations.scheduleRule.advanced`,
                  defaultMessage: `Advanced schedule`,
                  description: `Label for a saved recurrence that requires the schedule rule editor`,
                }),
              }),
              control: (0, Q.jsx)(m, {
                color: `ghost`,
                size: `composerSm`,
                type: `button`,
                onClick: () => {
                  (P(_.customRrule), N(!0));
                },
                children: (0, Q.jsx)(g, {
                  id: `inbox.automations.scheduleRule.edit`,
                  defaultMessage: `Edit rule`,
                  description: `Opens the editor for an advanced saved schedule rule`,
                }),
              }),
            })
          : null),
      (r[128] = L),
      (r[129] = j),
      (r[130] = _.customRrule),
      (r[131] = _.mode),
      (r[132] = _.oneTimeDate),
      (r[133] = A),
      (r[134] = J))
    : (J = r[134]);
  let Ne = k ? R : null,
    Pe;
  r[135] !== he ||
  r[136] !== a ||
  r[137] !== be ||
  r[138] !== xe ||
  r[139] !== Se ||
  r[140] !== K ||
  r[141] !== q ||
  r[142] !== Me ||
  r[143] !== J ||
  r[144] !== Ne ||
  r[145] !== V ||
  r[146] !== we ||
  r[147] !== H ||
  r[148] !== U
    ? ((Pe = (0, Q.jsxs)(he, {
        variant: V,
        children: [we, H, U, be, xe, Se, K, q, Me, J, a, Ne],
      })),
      (r[135] = he),
      (r[136] = a),
      (r[137] = be),
      (r[138] = xe),
      (r[139] = Se),
      (r[140] = K),
      (r[141] = q),
      (r[142] = Me),
      (r[143] = J),
      (r[144] = Ne),
      (r[145] = V),
      (r[146] = we),
      (r[147] = H),
      (r[148] = U),
      (r[149] = Pe))
    : (Pe = r[149]);
  let Fe;
  r[150] !== R || r[151] !== k
    ? ((Fe =
        !k && R != null
          ? (0, Q.jsx)(w, { className: `mt-2`, children: R })
          : null),
      (r[150] = R),
      (r[151] = k),
      (r[152] = Fe))
    : (Fe = r[152]);
  let Le;
  r[153] !== z || r[154] !== ue || r[155] !== G
    ? ((Le = (e) => {
        (e.preventDefault(), z && (G({ customRrule: ue }), N(!1)));
      }),
      (r[153] = z),
      (r[154] = ue),
      (r[155] = G),
      (r[156] = Le))
    : (Le = r[156]);
  let Re;
  r[157] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Re = (0, Q.jsx)(ce, {
        className: `contents`,
        children: (0, Q.jsx)(g, {
          id: `inbox.automations.scheduleRule.title`,
          defaultMessage: `Edit schedule rule`,
          description: `Title of the custom schedule RRULE dialog`,
        }),
      })),
      (r[157] = Re))
    : (Re = r[157]);
  let ze;
  r[158] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ze = (0, Q.jsx)(f, {
        children: (0, Q.jsx)(l, {
          title: Re,
          subtitle: (0, Q.jsx)(t, {
            className: `contents`,
            children: (0, Q.jsx)(g, {
              id: `inbox.automations.scheduleRule.description`,
              defaultMessage: `Use an RRULE to define a custom schedule`,
              description: `Description of the custom schedule RRULE dialog`,
            }),
          }),
        }),
      })),
      (r[158] = ze))
    : (ze = r[158]);
  let Be;
  r[159] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Be = (0, Q.jsx)(`span`, {
        className: `text-sm font-medium text-default`,
        children: (0, Q.jsx)(g, {
          id: `inbox.automations.scheduleRule.inputLabel`,
          defaultMessage: `RRULE`,
          description: `Label for the custom schedule RRULE input`,
        }),
      })),
      (r[159] = Be))
    : (Be = r[159]);
  let Ve = !z,
    Y;
  r[160] === j
    ? (Y = r[161])
    : ((Y = j.formatMessage({
        id: `settings.automations.scheduleCustomPlaceholder`,
        defaultMessage: `RRULE:FREQ=MONTHLY;BYMONTHDAY=1;BYHOUR=9;BYMINUTE=0`,
        description: `Placeholder text for the custom automation RRULE editor`,
      })),
      (r[160] = j),
      (r[161] = Y));
  let X;
  r[162] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((X = (e) => {
        P(e.currentTarget.value);
      }),
      (r[162] = X))
    : (X = r[162]);
  let He;
  r[163] !== ue || r[164] !== Ve || r[165] !== Y
    ? ((He = (0, Q.jsx)(ve, {
        variant: `code`,
        autoFocus: !0,
        "aria-invalid": Ve,
        placeholder: Y,
        spellCheck: !1,
        value: ue,
        onChange: X,
      })),
      (r[163] = ue),
      (r[164] = Ve),
      (r[165] = Y),
      (r[166] = He))
    : (He = r[166]);
  let We;
  r[167] === z
    ? (We = r[168])
    : ((We = z
        ? null
        : (0, Q.jsx)(`span`, {
            role: `alert`,
            className: `text-sm text-danger`,
            children: (0, Q.jsx)(g, {
              id: `inbox.automations.scheduleRule.invalid`,
              defaultMessage: `Enter a valid RRULE`,
              description: `Validation error shown for an invalid custom schedule RRULE`,
            }),
          })),
      (r[167] = z),
      (r[168] = We));
  let Ge;
  r[169] !== He || r[170] !== We
    ? ((Ge = (0, Q.jsx)(f, {
        children: (0, Q.jsxs)(`label`, {
          className: `flex flex-col gap-2`,
          children: [Be, He, We],
        }),
      })),
      (r[169] = He),
      (r[170] = We),
      (r[171] = Ge))
    : (Ge = r[171]);
  let Z;
  r[172] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Z = (0, Q.jsx)(m, {
        color: `ghost`,
        type: `button`,
        onClick: () => {
          N(!1);
        },
        children: (0, Q.jsx)(g, {
          id: `inbox.automations.scheduleRule.cancel`,
          defaultMessage: `Cancel`,
          description: `Button label for closing the schedule rule dialog without saving`,
        }),
      })),
      (r[172] = Z))
    : (Z = r[172]);
  let Ke = !z,
    Je;
  r[173] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Je = (0, Q.jsx)(g, {
        id: `inbox.automations.scheduleRule.save`,
        defaultMessage: `Save`,
        description: `Button label for saving a custom schedule RRULE`,
      })),
      (r[173] = Je))
    : (Je = r[173]);
  let Ye;
  r[174] === Ke
    ? (Ye = r[175])
    : ((Ye = (0, Q.jsx)(f, {
        children: (0, Q.jsxs)(ie, {
          children: [
            Z,
            (0, Q.jsx)(m, { disabled: Ke, type: `submit`, children: Je }),
          ],
        }),
      })),
      (r[174] = Ke),
      (r[175] = Ye));
  let Xe;
  r[176] !== Le || r[177] !== Ge || r[178] !== Ye
    ? ((Xe = (0, Q.jsxs)(re, {
        as: `form`,
        onSubmit: Le,
        children: [ze, Ge, Ye],
      })),
      (r[176] = Le),
      (r[177] = Ge),
      (r[178] = Ye),
      (r[179] = Xe))
    : (Xe = r[179]);
  let Ze;
  r[180] !== M || r[181] !== Xe
    ? ((Ze = (0, Q.jsx)(ae, {
        open: M,
        size: `compact`,
        onOpenChange: N,
        children: Xe,
      })),
      (r[180] = M),
      (r[181] = Xe),
      (r[182] = Ze))
    : (Ze = r[182]);
  let $e;
  return (
    r[183] !== ge ||
    r[184] !== B ||
    r[185] !== Ce ||
    r[186] !== Pe ||
    r[187] !== Fe ||
    r[188] !== Ze
      ? (($e = (0, Q.jsxs)(ge, {
          actions: B,
          title: Ce,
          children: [Pe, Fe, Ze],
        })),
        (r[183] = ge),
        (r[184] = B),
        (r[185] = Ce),
        (r[186] = Pe),
        (r[187] = Fe),
        (r[188] = Ze),
        (r[189] = $e))
      : ($e = r[189]),
    $e
  );
}
function rt(e) {
  return { id: String(e), label: String(e) };
}
function it(e) {
  let t = (0, at.c)(22),
    { appearance: n, ariaLabel: r, timeZone: i, value: a, onChange: o } = e,
    s = n === void 0 ? `default` : n,
    c = (0, ot.useId)(),
    l;
  t[0] === i
    ? (l = t[1])
    : ((l = new Intl.DateTimeFormat(`en-CA`, {
        timeZone: i,
        year: `numeric`,
        month: `2-digit`,
        day: `2-digit`,
      }).format(new Date())),
      (t[0] = i),
      (t[1] = l));
  let u = l,
    d = s === `form` ? `text-secondary` : `text-tertiary`,
    f;
  t[2] === d
    ? (f = t[3])
    : ((f = ee(`-me-1.5 text-base`, d)), (t[2] = d), (t[3] = f));
  let p = `${u}T00:00:00`,
    m;
  t[4] === p ? (m = t[5]) : ((m = new Date(p)), (t[4] = p), (t[5] = m));
  let h =
      s === `form`
        ? `[--select-control-font-size:var(--text-form-body)]`
        : `[--select-control-font-size:var(--text-base)]`,
    g;
  t[6] === h
    ? (g = t[7])
    : ((g = ee(`[--select-control-font-weight:var(--font-ui-weight)]`, h)),
      (t[6] = h),
      (t[7] = g));
  let _ = `${a}T00:00:00`,
    v;
  t[8] === _ ? (v = t[9]) : ((v = new Date(_)), (t[8] = _), (t[9] = v));
  let y;
  t[10] === o
    ? (y = t[11])
    : ((y = (e) => {
        e != null &&
          o(
            new Intl.DateTimeFormat(`en-CA`, {
              year: `numeric`,
              month: `2-digit`,
              day: `2-digit`,
            }).format(e),
          );
      }),
      (t[10] = o),
      (t[11] = y));
  let b;
  t[12] !== c || t[13] !== v || t[14] !== y || t[15] !== m || t[16] !== g
    ? ((b = (0, Q.jsx)(ye, {
        id: c,
        align: `end`,
        dropdownIconType: `chevronDown`,
        min: m,
        size: `sm`,
        triggerClassName: g,
        triggerDateFormat: `MMM d, yyyy`,
        triggerShowIcon: !1,
        value: v,
        valueType: `date`,
        variant: `ghost`,
        onChange: y,
      })),
      (t[12] = c),
      (t[13] = v),
      (t[14] = y),
      (t[15] = m),
      (t[16] = g),
      (t[17] = b))
    : (b = t[17]);
  let x;
  return (
    t[18] !== r || t[19] !== b || t[20] !== f
      ? ((x = (0, Q.jsx)(`div`, {
          "aria-label": r,
          className: f,
          role: `group`,
          children: b,
        })),
        (t[18] = r),
        (t[19] = b),
        (t[20] = f),
        (t[21] = x))
      : (x = t[21]),
    x
  );
}
var at, ot, Q, st, ct, $, lt, ut;
function dt() {
  return (dt = e(() => {
    ((at = I()),
      N(),
      be(),
      T(),
      (ot = j()),
      y(),
      k(),
      q(),
      Pe(),
      H(),
      He(),
      Ke(),
      Ze(),
      tt(),
      b(),
      he(),
      O(),
      C(),
      _e(),
      c(),
      s(),
      (Q = M()),
      (st = [`hourly`, `daily`, `weekly`, `monthly`, `yearly`]),
      (ct = Array.from({ length: 12 }, (e, t) => t + 1)),
      ($ = a({
        minute: {
          id: `automations.cloudSchedule.minute`,
          defaultMessage: `Minute`,
          description: `Repeat cadence option in the cloud automation editor for intervals shorter than an hour`,
        },
        minutes: {
          id: `automations.cloudSchedule.minutes`,
          defaultMessage: `{count, plural, one {# minute} other {# minutes}}`,
          description: `Cloud automation interval dropdown value; count is the number of minutes between completed runs and the next scheduled run`,
        },
        endRepeatNever: {
          id: `inbox.automations.endRepeat.never`,
          defaultMessage: `Never`,
          description: `Dropdown option indicating that a cloud scheduled task repeats indefinitely`,
        },
        endRepeatOnDate: {
          id: `inbox.automations.endRepeat.onDate`,
          defaultMessage: `On date`,
          description: `Dropdown option indicating that a cloud scheduled task stops repeating on a selected date`,
        },
        hourly: {
          id: `inbox.automations.customFrequency.hourly`,
          defaultMessage: `Hourly`,
          description: `Custom scheduled task frequency option for hours`,
        },
        daily: {
          id: `inbox.automations.customFrequency.daily`,
          defaultMessage: `Daily`,
          description: `Custom scheduled task frequency option for days`,
        },
        weekly: {
          id: `inbox.automations.customFrequency.weekly`,
          defaultMessage: `Weekly`,
          description: `Custom scheduled task frequency option for weeks`,
        },
        monthly: {
          id: `inbox.automations.customFrequency.monthly`,
          defaultMessage: `Monthly`,
          description: `Custom scheduled task frequency option for months`,
        },
        yearly: {
          id: `inbox.automations.customFrequency.yearly`,
          defaultMessage: `Yearly`,
          description: `Custom scheduled task frequency option for years`,
        },
        hourlyUnit: {
          id: `inbox.automations.customFrequencyUnit.hours`,
          defaultMessage: `{count, plural, one {hour} other {hours}}`,
          description: `Unit shown after a custom hourly schedule interval`,
        },
        dailyUnit: {
          id: `inbox.automations.customFrequencyUnit.days`,
          defaultMessage: `{count, plural, one {day} other {days}}`,
          description: `Unit shown after a custom daily schedule interval`,
        },
        weeklyUnit: {
          id: `inbox.automations.customFrequencyUnit.weeks`,
          defaultMessage: `{count, plural, one {week} other {weeks}}`,
          description: `Unit shown after a custom weekly schedule interval`,
        },
        monthlyUnit: {
          id: `inbox.automations.customFrequencyUnit.months`,
          defaultMessage: `{count, plural, one {month} other {months}}`,
          description: `Unit shown after a custom monthly schedule interval`,
        },
        yearlyUnit: {
          id: `inbox.automations.customFrequencyUnit.years`,
          defaultMessage: `{count, plural, one {year} other {years}}`,
          description: `Unit shown after a custom yearly schedule interval`,
        },
      })),
      (lt = {
        hourly: $.hourly,
        daily: $.daily,
        weekly: $.weekly,
        monthly: $.monthly,
        yearly: $.yearly,
      }),
      (ut = {
        hourly: $.hourlyUnit,
        daily: $.dailyUnit,
        weekly: $.weeklyUnit,
        monthly: $.monthlyUnit,
        yearly: $.yearlyUnit,
      }));
  }))();
}
export {
  tt as a,
  Ue as c,
  He as d,
  Ee as f,
  H as g,
  xe as h,
  Qe as i,
  Ke as l,
  ke as m,
  it as n,
  qe as o,
  Te as p,
  dt as r,
  Ze as s,
  nt as t,
  Ie as u,
};
//# sourceMappingURL=automation-frequency-section-5fa30e5f7829.js.map
