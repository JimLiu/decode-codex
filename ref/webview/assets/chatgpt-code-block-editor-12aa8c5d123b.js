import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Oin as n,
  Rin as r,
  Ucn as i,
  cfn as a,
  eln as o,
  sfn as s,
} from "./app-shared-122c56612a72.js";
import {
  B as c,
  H as l,
  I as u,
  N as d,
  T as f,
  V as ee,
  W as te,
  Z as p,
  _ as ne,
  c as re,
  ft as ie,
  l as ae,
  lt as oe,
  rt as se,
  tt as m,
  yt as h,
} from "./dist-83074df72a1b.js";
import { a as g, r as ce } from "./dist-33bbf047d197.js";
import {
  c as le,
  d as ue,
  f as de,
  l as fe,
  n as _,
  o as v,
  p as y,
  s as b,
  t as pe,
} from "./text-file-editor-search-panel-a96657bdcd4d.js";
import {
  i as me,
  n as x,
  r as S,
  t as he,
} from "./chatgpt-code-block-editor-theme-33d09d3241db.js";
import { i as C, n as ge, t as _e } from "./languages-b1f6088dcb8b.js";
function w(e) {
  function t(e, t) {
    e.cmdState.push(t);
  }
  function n(e) {
    return e.cmdState.length > 0 ? e.cmdState[e.cmdState.length - 1] : null;
  }
  function r(e) {
    var t = e.cmdState.pop();
    t && t.closeBracket();
  }
  function i(e) {
    for (var t = e.cmdState, n = t.length - 1; n >= 0; n--) {
      var r = t[n];
      if (r.name != `DEFAULT`) return r;
    }
    return {
      styleIdentifier: function () {
        return null;
      },
    };
  }
  function a(e, t, n) {
    return function () {
      ((this.name = e),
        (this.bracketNo = 0),
        (this.style = t),
        (this.styles = n),
        (this.argument = null),
        (this.styleIdentifier = function () {
          return this.styles[this.bracketNo - 1] || null;
        }),
        (this.openBracket = function () {
          return (this.bracketNo++, `bracket`);
        }),
        (this.closeBracket = function () {}));
    };
  }
  var o = {};
  ((o.importmodule = a(`importmodule`, `tag`, [`string`, `builtin`])),
    (o.documentclass = a(`documentclass`, `tag`, [``, `atom`])),
    (o.usepackage = a(`usepackage`, `tag`, [`atom`])),
    (o.begin = a(`begin`, `tag`, [`atom`])),
    (o.end = a(`end`, `tag`, [`atom`])),
    (o.label = a(`label`, `tag`, [`atom`])),
    (o.ref = a(`ref`, `tag`, [`atom`])),
    (o.eqref = a(`eqref`, `tag`, [`atom`])),
    (o.cite = a(`cite`, `tag`, [`atom`])),
    (o.bibitem = a(`bibitem`, `tag`, [`atom`])),
    (o.Bibitem = a(`Bibitem`, `tag`, [`atom`])),
    (o.RBibitem = a(`RBibitem`, `tag`, [`atom`])),
    (o.DEFAULT = function () {
      ((this.name = `DEFAULT`),
        (this.style = `tag`),
        (this.styleIdentifier =
          this.openBracket =
          this.closeBracket =
            function () {}));
    }));
  function s(e, t) {
    e.f = t;
  }
  function c(e, r) {
    var a;
    if (e.match(/^\\[a-zA-Z@\xc0-\u1fff\u2060-\uffff]+/)) {
      var c = e.current().slice(1);
      return (
        (a = o.hasOwnProperty(c) ? o[c] : o.DEFAULT),
        (a = new a()),
        t(r, a),
        s(r, u),
        a.style
      );
    }
    if (e.match(/^\\[$&%#{}_]/) || e.match(/^\\[,;!\/\\]/)) return `tag`;
    if (e.match(`\\[`))
      return (
        s(r, function (e, t) {
          return l(e, t, `\\]`);
        }),
        `keyword`
      );
    if (e.match(`\\(`))
      return (
        s(r, function (e, t) {
          return l(e, t, `\\)`);
        }),
        `keyword`
      );
    if (e.match(`$$`))
      return (
        s(r, function (e, t) {
          return l(e, t, `$$`);
        }),
        `keyword`
      );
    if (e.match(`$`))
      return (
        s(r, function (e, t) {
          return l(e, t, `$`);
        }),
        `keyword`
      );
    var d = e.next();
    if (d == `%`) return (e.skipToEnd(), `comment`);
    if (d == `}` || d == `]`) {
      if (((a = n(r)), a)) (a.closeBracket(d), s(r, u));
      else return `error`;
      return `bracket`;
    }
    return d == `{` || d == `[`
      ? ((a = o.DEFAULT), (a = new a()), t(r, a), `bracket`)
      : /\d/.test(d)
        ? (e.eatWhile(/[\w.%]/), `atom`)
        : (e.eatWhile(/[\w\-_]/),
          (a = i(r)),
          a.name == `begin` && (a.argument = e.current()),
          a.styleIdentifier());
  }
  function l(e, t, n) {
    if (e.eatSpace()) return null;
    if (n && e.match(n)) return (s(t, c), `keyword`);
    if (e.match(/^\\[a-zA-Z@]+/)) return `tag`;
    if (e.match(/^[a-zA-Z]+/)) return `variableName.special`;
    if (e.match(/^\\[$&%#{}_]/) || e.match(/^\\[,;!\/]/) || e.match(/^[\^_&]/))
      return `tag`;
    if (e.match(/^[+\-<>|=,\/@!*:;'"`~#?]/)) return null;
    if (e.match(/^(\d+\.\d*|\d*\.\d+|\d+)/)) return `number`;
    var r = e.next();
    return r == `{` || r == `}` || r == `[` || r == `]` || r == `(` || r == `)`
      ? `bracket`
      : r == `%`
        ? (e.skipToEnd(), `comment`)
        : `error`;
  }
  function u(e, t) {
    var i = e.peek(),
      a;
    return i == `{` || i == `[`
      ? ((a = n(t)), a.openBracket(i), e.eat(i), s(t, c), `bracket`)
      : /[ \t\r]/.test(i)
        ? (e.eat(i), null)
        : (s(t, c), r(t), c(e, t));
  }
  return {
    name: `stex`,
    startState: function () {
      return {
        cmdState: [],
        f: e
          ? function (e, t) {
              return l(e, t);
            }
          : c,
      };
    },
    copyState: function (e) {
      return { cmdState: e.cmdState.slice(), f: e.f };
    },
    token: function (e, t) {
      return t.f(e, t);
    },
    blankLine: function (e) {
      ((e.f = c), (e.cmdState.length = 0));
    },
    languageData: { commentTokens: { line: `%` } },
  };
}
var T;
function E() {
  return (E = e(() => {
    ((T = w(!1)), w(!0));
  }))();
}
function D(e) {
  let n = (0, xe.c)(83),
    {
      ref: i,
      className: a,
      autoFocus: o,
      code: s,
      editorStateRef: c,
      language: l,
      line: u,
      placeholder: f,
      wrapLines: p,
      onBlur: re,
      onChange: ae,
      onSelectionChange: m,
      onLineRevealHandled: h,
      revealRange: g,
    } = e,
    _ = o === void 0 || o,
    v = p !== void 0 && p,
    y = r(),
    [b, me] = (0, O.useState)(null),
    x = (0, O.useRef)(null),
    S = (0, O.useRef)(null),
    [C] = (0, O.useState)(be),
    w = (0, O.useEffectEvent)(ae),
    T = (0, O.useEffectEvent)(re),
    E;
  n[0] === h ? (E = n[1]) : ((E = (e) => h?.(e)), (n[0] = h), (n[1] = E));
  let D = (0, O.useEffectEvent)(E),
    j;
  n[2] === m
    ? (j = n[3])
    : ((j = (e, t, n) => m?.(e, t, n)), (n[2] = m), (n[3] = j));
  let M = (0, O.useEffectEvent)(j),
    N;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = [`latex`, `tex`]), (n[4] = N))
    : (N = n[4]);
  let P;
  n[5] === l
    ? (P = n[6])
    : ((P = l?.trim().toLowerCase() ?? ``), (n[5] = l), (n[6] = P));
  let F = N.includes(P),
    I;
  n[7] === y
    ? (I = n[8])
    : ((I = y.formatMessage({
        id: `chatgpt.codeBlocks.editor.ariaLabel`,
        defaultMessage: `Edit code`,
        description: `Accessible label for an editable code block in a ChatGPT conversation or its execution dialog`,
      })),
      (n[7] = y),
      (n[8] = I));
  let L = I,
    R;
  (n[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = () => ({
        focus: () => S.current?.focus(),
        updateSource: (e) => {
          let t = S.current;
          if (t == null) return;
          let { from: n, to: r } = t.state.selection.main,
            { code: i, cursor: a } = e(t.state.doc.toString(), n, r);
          (t.dispatch({
            changes: { from: 0, to: t.state.doc.length, insert: i },
            selection: { anchor: a },
            scrollIntoView: !0,
            userEvent: `input`,
          }),
            t.focus());
        },
      })),
      (n[9] = R))
    : (R = n[9]),
    (0, O.useImperativeHandle)(i, R));
  let z;
  n[10] !== _ ||
  n[11] !== s ||
  n[12] !== C.a11y ||
  n[13] !== C.language ||
  n[14] !== C.placeholder ||
  n[15] !== C.wrapping ||
  n[16] !== c ||
  n[17] !== y ||
  n[18] !== F ||
  n[19] !== L ||
  n[20] !== l ||
  n[21] !== T ||
  n[22] !== w ||
  n[23] !== M ||
  n[24] !== f ||
  n[25] !== v
    ? ((z = (e) => {
        let t = l == null ? [] : (ge(l) ?? []),
          n = [
            C.language.of(F ? A : t),
            he,
            C.wrapping.of(F || v ? d.lineWrapping : []),
            C.placeholder.of(f == null ? [] : te(f)),
            C.a11y.of(
              d.contentAttributes.of({
                "aria-label": L,
                "aria-multiline": `true`,
                spellcheck: `false`,
              }),
            ),
            ...pe({
              close: y.formatMessage({
                id: `codex.threadFindBar.close`,
                defaultMessage: `Close find`,
                description: `Button label to close the find bar`,
              }),
              find: y.formatMessage({
                id: `textFileEditor.find.label`,
                defaultMessage: `Find in file`,
                description: `Accessible label for find in a text file`,
              }),
              next: y.formatMessage({
                id: `codex.threadFindBar.nextResult`,
                defaultMessage: `Next result`,
                description: `Button label to move to the next find match`,
              }),
              previous: y.formatMessage({
                id: `codex.threadFindBar.previousResult`,
                defaultMessage: `Previous result`,
                description: `Button label to move to the previous find match`,
              }),
              placeholder: y.formatMessage({
                id: `textFileEditor.find.placeholder`,
                defaultMessage: `Find in file…`,
                description: `Placeholder for find in a text file`,
              }),
              noResults: y.formatMessage({
                id: `codex.threadFindBar.noResults`,
                defaultMessage: `0 results`,
                description: `Find-in-thread label when there are no matches`,
              }),
              results: (e, t, n) =>
                n
                  ? y.formatMessage(
                      {
                        id: `codex.threadFindBar.results.capped`,
                        defaultMessage: `{active} / {matches}+ results`,
                        description: `Find-in-thread label showing the active match index when matches are capped`,
                      },
                      { active: e, matches: t },
                    )
                  : y.formatMessage(
                      {
                        id: `codex.threadFindBar.results`,
                        defaultMessage: `{active} / {matches} results`,
                        description: `Find-in-thread label showing the active match index`,
                      },
                      { active: e, matches: t },
                    ),
            }),
            fe(),
            ee.of([...le, ...ne, ...ce, ...ue, de]),
            d.updateListener.of((e) => {
              if (
                ((x.current = e.state),
                c != null && (c.current = e.state),
                e.selectionSet || e.docChanged)
              ) {
                let { from: t, to: n } = e.state.selection.main;
                M(t, n, e.state.doc.toString());
              }
              e.transactions.some(ye) && w(e.state.doc.toString());
            }),
            d.domEventHandlers({ blur: (e) => T(e) }),
          ],
          r = c == null ? x.current : c.current,
          i =
            r == null
              ? se.create({ doc: s, extensions: n })
              : r.update({
                  effects: oe.reconfigure.of(n),
                  changes:
                    r.doc.toString() === s
                      ? void 0
                      : { from: 0, to: r.doc.length, insert: s },
                  annotations: ie.addToHistory.of(!1),
                }).state,
          a = new d({ parent: e, state: i });
        return (
          a.scrollDOM.classList.add(`chatgpt-code-scrollport`),
          (x.current = i),
          c != null && (c.current = i),
          (S.current = a),
          _ && a.focus(),
          () => {
            ((x.current = a.state),
              c != null && (c.current = a.state),
              (S.current = null),
              a.destroy());
          }
        );
      }),
      (n[10] = _),
      (n[11] = s),
      (n[12] = C.a11y),
      (n[13] = C.language),
      (n[14] = C.placeholder),
      (n[15] = C.wrapping),
      (n[16] = c),
      (n[17] = y),
      (n[18] = F),
      (n[19] = L),
      (n[20] = l),
      (n[21] = T),
      (n[22] = w),
      (n[23] = M),
      (n[24] = f),
      (n[25] = v),
      (n[26] = z))
    : (z = n[26]);
  let Ce = (0, O.useEffectEvent)(z),
    B;
  n[27] !== b || n[28] !== Ce
    ? ((B = () => {
        if (b != null) return Ce(b);
      }),
      (n[27] = b),
      (n[28] = Ce),
      (n[29] = B))
    : (B = n[29]);
  let V;
  (n[30] !== b || n[31] !== c
    ? ((V = [b, c]), (n[30] = b), (n[31] = c), (n[32] = V))
    : (V = n[32]),
    (0, O.useLayoutEffect)(B, V));
  let H;
  n[33] === g
    ? (H = n[34])
    : ((H = () => {
        let e = S.current;
        if (e == null || g == null) return;
        let t = Math.max(0, Math.min(g.from, e.state.doc.length)),
          n = Math.max(t, Math.min(g.to, e.state.doc.length));
        (e.dispatch({
          selection: { anchor: t, head: n },
          effects: d.scrollIntoView(t, { y: `center` }),
        }),
          e.focus());
      }),
      (n[33] = g),
      (n[34] = H));
  let U;
  (n[35] !== b || n[36] !== c || n[37] !== g
    ? ((U = [b, c, g]), (n[35] = b), (n[36] = c), (n[37] = g), (n[38] = U))
    : (U = n[38]),
    (0, O.useLayoutEffect)(H, U));
  let W;
  n[39] !== C.language || n[40] !== F || n[41] !== l
    ? ((W = () => {
        let e = S.current;
        if (e == null) return;
        let t = l == null ? [] : (ge(l) ?? []);
        if (
          (e.dispatch({ effects: C.language.reconfigure(F ? A : t) }),
          F || l == null)
        )
          return;
        let n = !1;
        return (
          _e(l).then((t) => {
            !n &&
              S.current === e &&
              e.dispatch({ effects: C.language.reconfigure(t ?? []) });
          }),
          () => {
            n = !0;
          }
        );
      }),
      (n[39] = C.language),
      (n[40] = F),
      (n[41] = l),
      (n[42] = W))
    : (W = n[42]);
  let G;
  (n[43] !== C || n[44] !== b || n[45] !== c || n[46] !== F || n[47] !== l
    ? ((G = [C, b, c, F, l]),
      (n[43] = C),
      (n[44] = b),
      (n[45] = c),
      (n[46] = F),
      (n[47] = l),
      (n[48] = G))
    : (G = n[48]),
    (0, O.useEffect)(W, G));
  let K;
  n[49] !== C.a11y ||
  n[50] !== C.placeholder ||
  n[51] !== C.wrapping ||
  n[52] !== F ||
  n[53] !== L ||
  n[54] !== f ||
  n[55] !== v
    ? ((K = () => {
        S.current?.dispatch({
          effects: [
            C.wrapping.reconfigure(F || v ? d.lineWrapping : []),
            C.placeholder.reconfigure(f == null ? [] : te(f)),
            C.a11y.reconfigure(
              d.contentAttributes.of({
                "aria-label": L,
                "aria-multiline": `true`,
                spellcheck: `false`,
              }),
            ),
          ],
        });
      }),
      (n[49] = C.a11y),
      (n[50] = C.placeholder),
      (n[51] = C.wrapping),
      (n[52] = F),
      (n[53] = L),
      (n[54] = f),
      (n[55] = v),
      (n[56] = K))
    : (K = n[56]);
  let q;
  (n[57] !== C ||
  n[58] !== b ||
  n[59] !== c ||
  n[60] !== F ||
  n[61] !== L ||
  n[62] !== f ||
  n[63] !== v
    ? ((q = [C, b, L, c, F, v, f]),
      (n[57] = C),
      (n[58] = b),
      (n[59] = c),
      (n[60] = F),
      (n[61] = L),
      (n[62] = f),
      (n[63] = v),
      (n[64] = q))
    : (q = n[64]),
    (0, O.useEffect)(K, q));
  let J;
  n[65] === s
    ? (J = n[66])
    : ((J = () => {
        let e = S.current;
        e != null &&
          e.state.doc.toString() !== s &&
          e.dispatch({
            changes: { from: 0, to: e.state.doc.length, insert: s },
            annotations: k.of(!0),
          });
      }),
      (n[65] = s),
      (n[66] = J));
  let Y;
  (n[67] !== s || n[68] !== b || n[69] !== c
    ? ((Y = [s, b, c]), (n[67] = s), (n[68] = b), (n[69] = c), (n[70] = Y))
    : (Y = n[70]),
    (0, O.useEffect)(J, Y));
  let X;
  n[71] !== u || n[72] !== D
    ? ((X = () => {
        let e = S.current;
        if (e == null || u == null) return;
        let t = e.state.doc.line(Math.max(1, Math.min(u, e.state.doc.lines)));
        (e.dispatch({
          selection: { anchor: t.from, head: t.to },
          effects: d.scrollIntoView(t.from, { y: `center` }),
        }),
          e.focus(),
          D(u));
      }),
      (n[71] = u),
      (n[72] = D),
      (n[73] = X))
    : (X = n[73]);
  let Z;
  (n[74] !== b || n[75] !== c || n[76] !== u
    ? ((Z = [b, c, u]), (n[74] = b), (n[75] = c), (n[76] = u), (n[77] = Z))
    : (Z = n[77]),
    (0, O.useEffect)(X, Z));
  let we = F && `h-full`,
    Q;
  n[78] !== a || n[79] !== we
    ? ((Q = t(`min-h-24 w-full overflow-auto text-size-code`, we, a)),
      (n[78] = a),
      (n[79] = we),
      (n[80] = Q))
    : (Q = n[80]);
  let $;
  return (
    n[81] === Q
      ? ($ = n[82])
      : (($ = (0, Se.jsx)(`div`, {
          ref: me,
          "data-editor-search-surface": !0,
          className: Q,
          dir: `ltr`,
          onCopy: ve,
        })),
        (n[81] = Q),
        (n[82] = $)),
    $
  );
}
function ve(e) {
  e.target instanceof Element &&
    e.target.closest(`.cm-editor`) &&
    e.stopPropagation();
}
function ye(e) {
  return e.docChanged && !e.annotation(k);
}
function be() {
  return {
    language: new m(),
    wrapping: new m(),
    a11y: new m(),
    placeholder: new m(),
  };
}
var xe, O, Se, k, A;
function j() {
  return (j = e(() => {
    ((xe = s()),
      g(),
      y(),
      f(),
      E(),
      h(),
      c(),
      i(),
      (O = a()),
      n(),
      b(),
      _(),
      x(),
      C(),
      (Se = o()),
      (k = p.define()),
      (A = [me, v, S, re.define(T), u(), l(), ae()]));
  }))();
}
export { j as n, D as t };
//# sourceMappingURL=chatgpt-code-block-editor-12aa8c5d123b.js.map
