import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Hh as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  Uh as o,
  cfn as s,
  eln as c,
  sfn as l,
} from "./app-shared-122c56612a72.js";
import { i as u, n as ee, r as d, t as te } from "./popup-c3109b95668a.js";
function f(e) {
  let r = (0, re.c)(140),
    {
      addressBarRef: a,
      addressInputRef: o,
      className: s,
      addressValue: c,
      bottomPanelAnimation: l,
      currentAddress: u,
      id: ee,
      allowEmptySuggestions: d,
      hasEditedAddressRef: f,
      isAddressEditing: h,
      isStoppingAddressEditingRef: g,
      isVisible: _,
      sources: v,
      onAddressValueChange: y,
      onAcceptAddressEditing: b,
      onCancelAddressEditing: ie,
      onCommitAddress: ae,
      onEnsureAddressEditing: oe,
      onFinishAddressEditing: se,
      onFind: ce,
      onStartAddressEditing: le,
      onStopAddressEditing: ue,
      panelTarget: de,
      placeholder: fe,
      rightPanelLayoutTick: pe,
      showAddressSuggestionsRef: me,
      shouldKeepAddressSelectedRef: x,
      submittedAddressStillPending: he,
    } = e,
    ge = i(),
    [S] = (0, p.useState)(ne),
    _e;
  r[0] !== S || r[1] !== v
    ? ((_e = (e) => S.subscribe(e, v)), (r[0] = S), (r[1] = v), (r[2] = _e))
    : (_e = r[2]);
  let ve;
  r[3] !== S || r[4] !== v
    ? ((ve = () => S.getSnapshot(v)), (r[3] = S), (r[4] = v), (r[5] = ve))
    : (ve = r[5]);
  let ye;
  r[6] !== S || r[7] !== v
    ? ((ye = () => S.getSnapshot(v)), (r[6] = S), (r[7] = v), (r[8] = ye))
    : (ye = r[8]);
  let C = (0, p.useSyncExternalStore)(_e, ve, ye),
    {
      displayedSelectedIndex: w,
      preview: T,
      suggestions: E,
      selectedSuggestion: D,
    } = C,
    O = `address-suggestions-${ee}`,
    k = h && E.length > 0,
    be = v.some((e) => e.getSuggestions(c) != null),
    xe = h ? (T?.value ?? c) : c,
    A,
    j;
  (r[9] !== a ||
  r[10] !== S ||
  r[11] !== l ||
  r[12] !== k ||
  r[13] !== O ||
  r[14] !== de ||
  r[15] !== pe
    ? ((A = () => {
        if (!k) return;
        let e = a.current;
        if (e == null) return;
        let t = e.offsetWidth,
          n = e.offsetHeight,
          r = document.getElementById(O),
          i = !1,
          o = () => {
            i || ((i = !0), S.stop(`interaction`, !1));
          },
          s = new ResizeObserver(() => {
            (e.offsetWidth !== t || e.offsetHeight !== n) && o();
          }),
          c = (e) => {
            (e.target instanceof Node && r?.contains(e.target)) || o();
          };
        s.observe(e);
        let u = de === `bottom` ? l.on(`change`, o) : pe.on(`change`, o);
        return (
          window.addEventListener(`resize`, o),
          window.addEventListener(`scroll`, c, !0),
          window.visualViewport?.addEventListener(`resize`, o),
          window.visualViewport?.addEventListener(`scroll`, o),
          () => {
            (s.disconnect(),
              u(),
              window.removeEventListener(`resize`, o),
              window.removeEventListener(`scroll`, c, !0),
              window.visualViewport?.removeEventListener(`resize`, o),
              window.visualViewport?.removeEventListener(`scroll`, o));
          }
        );
      }),
      (j = [a, S, l, k, O, de, pe]),
      (r[9] = a),
      (r[10] = S),
      (r[11] = l),
      (r[12] = k),
      (r[13] = O),
      (r[14] = de),
      (r[15] = pe),
      (r[16] = A),
      (r[17] = j))
    : ((A = r[16]), (j = r[17])),
    (0, p.useEffect)(A, j));
  let M, N;
  (r[18] !== S || r[19] !== h || r[20] !== _
    ? ((M = () => {
        (!h || !_) && S.stop(`interaction`, !0);
      }),
      (N = [S, h, _]),
      (r[18] = S),
      (r[19] = h),
      (r[20] = _),
      (r[21] = M),
      (r[22] = N))
    : ((M = r[21]), (N = r[22])),
    (0, p.useEffect)(M, N));
  let P, F;
  (r[23] === S
    ? ((P = r[24]), (F = r[25]))
    : ((P = () => () => {
        S.stop(`interaction`, !0);
      }),
      (F = [S]),
      (r[23] = S),
      (r[24] = P),
      (r[25] = F)),
    (0, p.useEffect)(P, F));
  let I, L;
  (r[26] !== o || r[27] !== h || r[28] !== T
    ? ((I = () => {
        let e = o.current;
        !h ||
          e == null ||
          e !== document.activeElement ||
          T == null ||
          (e.value === T.value &&
            e.selectionStart === T.selectionStart &&
            e.selectionEnd === T.selectionEnd) ||
          e.setSelectionRange(T.selectionStart, T.selectionEnd, `forward`);
      }),
      (L = [o, h, T]),
      (r[26] = o),
      (r[27] = h),
      (r[28] = T),
      (r[29] = I),
      (r[30] = L))
    : ((I = r[29]), (L = r[30])),
    (0, p.useLayoutEffect)(I, L));
  let R, Se;
  (r[31] !== C || r[32] !== k || r[33] !== _ || r[34] !== v
    ? ((R = () => {
        if (k && _ && !C.isPending) for (let e of v) e.onRendered?.(C);
      }),
      (Se = [C, k, _, v]),
      (r[31] = C),
      (r[32] = k),
      (r[33] = _),
      (r[34] = v),
      (r[35] = R),
      (r[36] = Se))
    : ((R = r[35]), (Se = r[36])),
    (0, p.useLayoutEffect)(R, Se));
  let Ce;
  r[37] !== d || r[38] !== S || r[39] !== v
    ? ((Ce = (e, t, n, r) => {
        let i = r !== void 0 && r;
        if (e.length === 0 && !d) {
          S.stop(`clobbered`, !1);
          return;
        }
        S.start(
          {
            preventInlineAutocomplete: i,
            selectionEnd: n,
            selectionStart: t,
            value: e,
          },
          v,
        );
      }),
      (r[37] = d),
      (r[38] = S),
      (r[39] = v),
      (r[40] = Ce))
    : (Ce = r[40]);
  let z = Ce,
    we;
  (r[41] !== o || r[42] !== d || r[43] !== k || r[44] !== z
    ? ((we = () => () => {
        let e = o.current;
        e == null ||
          e !== document.activeElement ||
          e.value.length > 0 ||
          !d ||
          k ||
          z(
            e.value,
            e.selectionStart ?? e.value.length,
            e.selectionEnd ?? e.value.length,
            !0,
          );
      }),
      (r[41] = o),
      (r[42] = d),
      (r[43] = k),
      (r[44] = z),
      (r[45] = we))
    : (we = r[45]),
    (0, p.useImperativeHandle)(me, we));
  let Te;
  r[46] !== f || r[47] !== y || r[48] !== x || r[49] !== z
    ? ((Te = (e) => {
        let t = e.clipboardData.getData(`text`);
        if (t.length === 0) return;
        e.preventDefault();
        let n = e.currentTarget,
          r = n.selectionStart ?? n.value.length,
          i = n.selectionEnd ?? r,
          a = `${n.value.slice(0, r)}${t}${n.value.slice(i)}`;
        n.value = a;
        let o = r + t.length;
        (n.setSelectionRange(o, o),
          (f.current = !0),
          (x.current = !1),
          y(a),
          z(a, o, o, !0));
      }),
      (r[46] = f),
      (r[47] = y),
      (r[48] = x),
      (r[49] = z),
      (r[50] = Te))
    : (Te = r[50]);
  let Ee = Te,
    De;
  r[51] !== o ||
  r[52] !== S ||
  r[53] !== g ||
  r[54] !== ie ||
  r[55] !== se ||
  r[56] !== x ||
  r[57] !== he
    ? ((De = (e, t) => {
        let n = t !== void 0 && t;
        if (
          e instanceof HTMLElement &&
          (e === o.current ||
            e.dataset.browserSidebarAutocompleteDelete === `true`)
        )
          return;
        ((x.current = !1), S.stop(`interaction`, !0));
        let r =
          e instanceof HTMLElement &&
          (e.dataset.browserSidebarOpenExternal === `true` ||
            e.dataset.browserSidebarSkipAddressCommit === `true`);
        (n || g.current || e != null) &&
          (se(), !r && !he && ie(e), (g.current = !1));
      }),
      (r[51] = o),
      (r[52] = S),
      (r[53] = g),
      (r[54] = ie),
      (r[55] = se),
      (r[56] = x),
      (r[57] = he),
      (r[58] = De))
    : (De = r[58]);
  let B = De,
    Oe;
  r[59] !== S || r[60] !== b || r[61] !== v
    ? ((Oe = (e, t) => {
        S.acceptSuggestion(e.id, t, v) && (S.stop(`interaction`, !0), b?.());
      }),
      (r[59] = S),
      (r[60] = b),
      (r[61] = v),
      (r[62] = Oe))
    : (Oe = r[62]);
  let V = Oe,
    ke;
  w >= 0 && w < E.length && (ke = `${O}-option-${w}`);
  let Ae = h
      ? `cursor-text ps-2 text-start`
      : `cursor-text text-center focus:ps-2 focus:text-start`,
    H;
  r[63] !== s || r[64] !== Ae
    ? ((H = t(
        `h-full w-full min-w-0 bg-transparent py-0 text-sm leading-[18px] text-default outline-none select-text placeholder:text-tertiary [&::placeholder]:select-none`,
        Ae,
        s,
      )),
      (r[63] = s),
      (r[64] = Ae),
      (r[65] = H))
    : (H = r[65]);
  let je = be ? `both` : void 0,
    Me = k ? O : void 0,
    Ne = be ? k : void 0,
    Pe = be ? `combobox` : void 0,
    U;
  r[66] !== le || r[67] !== x || r[68] !== me
    ? ((U = (e) => {
        (e.currentTarget === document.activeElement
          ? (x.current = !1)
          : (e.preventDefault(), le()),
          me.current?.());
      }),
      (r[66] = le),
      (r[67] = x),
      (r[68] = me),
      (r[69] = U))
    : (U = r[69]);
  let W;
  r[70] !== S || r[71] !== f || r[72] !== y || r[73] !== x || r[74] !== z
    ? ((W = (e) => {
        let t = e.currentTarget.value,
          n = e.currentTarget.selectionStart ?? t.length,
          r = e.currentTarget.selectionEnd ?? n,
          i = S.consumePreventInlineAutocompleteOnNextChange();
        ((f.current = !0), (x.current = !1), y(t), z(t, n, r, i));
      }),
      (r[70] = S),
      (r[71] = f),
      (r[72] = y),
      (r[73] = x),
      (r[74] = z),
      (r[75] = W))
    : (W = r[75]);
  let G, K, q;
  r[76] === S
    ? ((G = r[77]), (K = r[78]), (q = r[79]))
    : ((G = () => S.setComposing(!0)),
      (K = () => S.setComposing(!1)),
      (q = (e) => {
        e.currentTarget.selectionStart !== e.currentTarget.selectionEnd &&
          S.setPreventInlineAutocompleteOnNextChange(!0);
      }),
      (r[76] = S),
      (r[77] = G),
      (r[78] = K),
      (r[79] = q));
  let J;
  r[80] === B
    ? (J = r[81])
    : ((J = (e) => {
        B(e.relatedTarget);
      }),
      (r[80] = B),
      (r[81] = J));
  let Y;
  r[82] !== c ||
  r[83] !== S ||
  r[84] !== C ||
  r[85] !== O ||
  r[86] !== b ||
  r[87] !== ae ||
  r[88] !== ce ||
  r[89] !== ue ||
  r[90] !== T ||
  r[91] !== V ||
  r[92] !== D ||
  r[93] !== v ||
  r[94] !== E
    ? ((Y = (e) => {
        if (e.nativeEvent.isComposing) return;
        if (
          (S.setPreventInlineAutocompleteOnNextChange(
            e.key === `Backspace` || e.key === `Delete`,
          ),
          e.key.toLowerCase() === `f` && (e.metaKey || e.ctrlKey))
        ) {
          (e.preventDefault(), e.stopPropagation(), ce());
          return;
        }
        if ((e.key === `ArrowDown` || e.key === `ArrowUp`) && E.length > 0) {
          (e.preventDefault(),
            S.moveSelection(e.key === `ArrowDown` ? 1 : -1, v),
            requestAnimationFrame(() => {
              let e = `${O}-option-${S.getSnapshot(v).selectedIndex}`;
              document
                .getElementById(e)
                ?.scrollIntoView?.({ block: `nearest` });
            }));
          return;
        }
        if (e.key === `Escape`) {
          (e.preventDefault(), S.stop(`interaction`, !0), ue());
          return;
        }
        if (
          (e.key !== `Enter` && e.key !== `Return`) ||
          (e.preventDefault(), C.isSelectedSuggestionMissing)
        )
          return;
        if (D != null) {
          let e = `typed_enter`;
          (S.hasKeyboardSelection()
            ? (e = `suggestion_keyboard`)
            : T != null && (e = `inline_enter`),
            V(D, e));
          return;
        }
        let t = C.isPending ? (C.query ?? c) : e.currentTarget.value;
        (v.some((e) => e.submit?.(t, C)) || ae(t, C),
          S.stop(`interaction`, !0),
          b?.());
      }),
      (r[82] = c),
      (r[83] = S),
      (r[84] = C),
      (r[85] = O),
      (r[86] = b),
      (r[87] = ae),
      (r[88] = ce),
      (r[89] = ue),
      (r[90] = T),
      (r[91] = V),
      (r[92] = D),
      (r[93] = v),
      (r[94] = E),
      (r[95] = Y))
    : (Y = r[95]);
  let X;
  r[96] !== S ||
  r[97] !== u ||
  r[98] !== f ||
  r[99] !== y ||
  r[100] !== x ||
  r[101] !== v ||
  r[102] !== z
    ? ((X = (e) => {
        let t = e.currentTarget,
          n = t.selectionStart ?? t.value.length,
          r = t.selectionEnd ?? n;
        S.shouldPreventInlineAutocompleteOnNextChange() ||
          (!f.current && t.value === u) ||
          S.isAutocompleteSelection(t.value, n, r, v) ||
          ((f.current = !0), (x.current = !1), y(t.value), z(t.value, n, r));
      }),
      (r[96] = S),
      (r[97] = u),
      (r[98] = f),
      (r[99] = y),
      (r[100] = x),
      (r[101] = v),
      (r[102] = z),
      (r[103] = X))
    : (X = r[103]);
  let Z;
  r[104] !== ke ||
  r[105] !== o ||
  r[106] !== Ee ||
  r[107] !== oe ||
  r[108] !== fe ||
  r[109] !== H ||
  r[110] !== je ||
  r[111] !== Me ||
  r[112] !== Ne ||
  r[113] !== Pe ||
  r[114] !== U ||
  r[115] !== W ||
  r[116] !== G ||
  r[117] !== K ||
  r[118] !== q ||
  r[119] !== J ||
  r[120] !== Y ||
  r[121] !== X ||
  r[122] !== xe
    ? ((Z = (0, m.jsx)(`input`, {
        ref: o,
        className: H,
        dir: `ltr`,
        "data-browser-sidebar-address-input": `true`,
        "aria-label": fe,
        "aria-activedescendant": ke,
        "aria-autocomplete": je,
        "aria-controls": Me,
        "aria-expanded": Ne,
        role: Pe,
        value: xe,
        placeholder: fe,
        onFocus: oe,
        onPointerDown: U,
        onChange: W,
        onCompositionStart: G,
        onCompositionEnd: K,
        onCut: q,
        onPaste: Ee,
        onBlur: J,
        onKeyDown: Y,
        onSelect: X,
      })),
      (r[104] = ke),
      (r[105] = o),
      (r[106] = Ee),
      (r[107] = oe),
      (r[108] = fe),
      (r[109] = H),
      (r[110] = je),
      (r[111] = Me),
      (r[112] = Ne),
      (r[113] = Pe),
      (r[114] = U),
      (r[115] = W),
      (r[116] = G),
      (r[117] = K),
      (r[118] = q),
      (r[119] = J),
      (r[120] = Y),
      (r[121] = X),
      (r[122] = xe),
      (r[123] = Z))
    : (Z = r[123]);
  let Q;
  r[124] !== a ||
  r[125] !== o ||
  r[126] !== S ||
  r[127] !== C.isPending ||
  r[128] !== w ||
  r[129] !== B ||
  r[130] !== ge ||
  r[131] !== k ||
  r[132] !== O ||
  r[133] !== V ||
  r[134] !== v ||
  r[135] !== E
    ? ((Q = k
        ? (0, m.jsx)(n, {
            anchorRef: a,
            constrainHeightToViewport: !0,
            gap: 0,
            isActive: !0,
            minWidth: 360,
            placement: `bottom`,
            portalRoot: `body`,
            zIndexClassName: `z-30`,
            children: (0, m.jsx)(te, {
              label: ge.formatMessage({
                id: `thread.browser.addressSuggestions`,
                defaultMessage: `Address suggestions`,
                description: `Accessible label for browser address bar suggestions`,
              }),
              listboxId: O,
              suggestions: E,
              selectedIndex: w,
              onDelete: C.isPending
                ? void 0
                : (e) => {
                    S.deleteSuggestion(e, v) && o.current?.focus();
                  },
              onDeleteBlur: (e) => {
                B(e, !0);
              },
              onSelect: (e) => V(e, `suggestion_click`),
            }),
          })
        : null),
      (r[124] = a),
      (r[125] = o),
      (r[126] = S),
      (r[127] = C.isPending),
      (r[128] = w),
      (r[129] = B),
      (r[130] = ge),
      (r[131] = k),
      (r[132] = O),
      (r[133] = V),
      (r[134] = v),
      (r[135] = E),
      (r[136] = Q))
    : (Q = r[136]);
  let $;
  return (
    r[137] !== Z || r[138] !== Q
      ? (($ = (0, m.jsxs)(m.Fragment, { children: [Z, Q] })),
        (r[137] = Z),
        (r[138] = Q),
        (r[139] = $))
      : ($ = r[139]),
    $
  );
}
function ne() {
  return new d();
}
var re, p, m;
function h() {
  return (h = e(() => {
    ((re = l()), a(), (p = s()), r(), o(), u(), ee(), (m = c()));
  }))();
}
export { h as n, f as t };
//# sourceMappingURL=input-dd50a2a27b9f.js.map
