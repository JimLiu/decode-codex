import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { t } from "./src-f675cd36b3cb.js";
import { n, o as r, t as i } from "./chunk-X3CZISLH-b6bb06b2b957.js";
import { t as a } from "./arc-a62fdff23ebe.js";
import { d as o, m as s } from "./chunk-ICXQ74PX-2ec87746cbe8.js";
import { n as c, r as l, t as u } from "./chunk-Y2CYZVJY-24cce454fd91.js";
import {
  Y as d,
  a as f,
  at as p,
  b as m,
  ct as h,
  it as g,
  j as _,
  lt as v,
  nt as y,
  o as b,
  rt as x,
  x as S,
} from "./chunk-WYO6CB5R-403bc397be3c.js";
import { n as C, t as w } from "./chunk-VAUOI2AC-7dddaeaa53fd.js";
function T(e, t) {
  e.each(function () {
    var e = r(this),
      n = e
        .text()
        .split(/(\s+|<br>)/)
        .reverse(),
      i,
      a = [],
      o = 1.1,
      s = e.attr(`y`),
      c = parseFloat(e.attr(`dy`)),
      l = e
        .text(null)
        .append(`tspan`)
        .attr(`x`, 0)
        .attr(`y`, s)
        .attr(`dy`, c + `em`);
    for (let r = 0; r < n.length; r++)
      ((i = n[n.length - 1 - r]),
        a.push(i),
        l.text(a.join(` `).trim()),
        (l.node().getComputedTextLength() > t || i === `<br>`) &&
          (a.pop(),
          l.text(a.join(` `).trim()),
          (a = i === `<br>` ? [``] : [i]),
          (l = e
            .append(`tspan`)
            .attr(`x`, 0)
            .attr(`y`, s)
            .attr(`dy`, o + `em`)
            .text(i))));
  });
}
var E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  ee,
  te,
  ne,
  re,
  B,
  V,
  ie,
  H,
  U,
  ae,
  oe,
  W,
  se,
  ce,
  G,
  le,
  ue,
  de,
  K,
  q,
  fe,
  pe,
  me,
  he,
  J,
  ge,
  Y,
  _e,
  ve,
  X,
  Z,
  ye,
  Q,
  be,
  xe,
  Se,
  Ce,
  $,
  we,
  Te,
  Ee,
  De,
  Oe,
  ke,
  Ae,
  je,
  Me;
function Ne() {
  return (Ne = e(() => {
    (w(),
      o(),
      _(),
      i(),
      l(),
      t(),
      x(),
      g(),
      h(),
      (E = (function () {
        var e = c(function (e, t, n, r) {
            for (n ||= {}, r = e.length; r--; n[e[r]] = t);
            return n;
          }, `o`),
          t = [6, 11, 13, 14, 15, 17, 19, 20, 23, 24],
          n = [1, 12],
          r = [1, 13],
          i = [1, 14],
          a = [1, 15],
          o = [1, 16],
          s = [1, 19],
          l = [1, 20],
          u = {
            trace: c(function () {}, `trace`),
            yy: {},
            symbols_: {
              error: 2,
              start: 3,
              timeline_header: 4,
              document: 5,
              EOF: 6,
              timeline: 7,
              timeline_lr: 8,
              timeline_td: 9,
              line: 10,
              SPACE: 11,
              statement: 12,
              NEWLINE: 13,
              title: 14,
              acc_title: 15,
              acc_title_value: 16,
              acc_descr: 17,
              acc_descr_value: 18,
              acc_descr_multiline_value: 19,
              section: 20,
              period_statement: 21,
              event_statement: 22,
              period: 23,
              event: 24,
              $accept: 0,
              $end: 1,
            },
            terminals_: {
              2: `error`,
              6: `EOF`,
              7: `timeline`,
              8: `timeline_lr`,
              9: `timeline_td`,
              11: `SPACE`,
              13: `NEWLINE`,
              14: `title`,
              15: `acc_title`,
              16: `acc_title_value`,
              17: `acc_descr`,
              18: `acc_descr_value`,
              19: `acc_descr_multiline_value`,
              20: `section`,
              23: `period`,
              24: `event`,
            },
            productions_: [
              0,
              [3, 3],
              [4, 1],
              [4, 1],
              [4, 1],
              [5, 0],
              [5, 2],
              [10, 2],
              [10, 1],
              [10, 1],
              [10, 1],
              [12, 1],
              [12, 2],
              [12, 2],
              [12, 1],
              [12, 1],
              [12, 1],
              [12, 1],
              [21, 1],
              [22, 1],
            ],
            performAction: c(function (e, t, n, r, i, a, o) {
              var s = a.length - 1;
              switch (i) {
                case 1:
                  return a[s - 1];
                case 3:
                  r.setDirection(`LR`);
                  break;
                case 4:
                  r.setDirection(`TD`);
                  break;
                case 5:
                  this.$ = [];
                  break;
                case 6:
                  (a[s - 1].push(a[s]), (this.$ = a[s - 1]));
                  break;
                case 7:
                case 8:
                  this.$ = a[s];
                  break;
                case 9:
                case 10:
                  this.$ = [];
                  break;
                case 11:
                  (r.getCommonDb().setDiagramTitle(a[s].substr(6)),
                    (this.$ = a[s].substr(6)));
                  break;
                case 12:
                  ((this.$ = a[s].trim()), r.getCommonDb().setAccTitle(this.$));
                  break;
                case 13:
                case 14:
                  ((this.$ = a[s].trim()),
                    r.getCommonDb().setAccDescription(this.$));
                  break;
                case 15:
                  (r.addSection(a[s].substr(8)), (this.$ = a[s].substr(8)));
                  break;
                case 18:
                  (r.addTask(a[s], 0, ``), (this.$ = a[s]));
                  break;
                case 19:
                  (r.addEvent(a[s].substr(2)), (this.$ = a[s]));
              }
            }, `anonymous`),
            table: [
              { 3: 1, 4: 2, 7: [1, 3], 8: [1, 4], 9: [1, 5] },
              { 1: [3] },
              e(t, [2, 5], { 5: 6 }),
              e(t, [2, 2]),
              e(t, [2, 3]),
              e(t, [2, 4]),
              {
                6: [1, 7],
                10: 8,
                11: [1, 9],
                12: 10,
                13: [1, 11],
                14: n,
                15: r,
                17: i,
                19: a,
                20: o,
                21: 17,
                22: 18,
                23: s,
                24: l,
              },
              e(t, [2, 10], { 1: [2, 1] }),
              e(t, [2, 6]),
              {
                12: 21,
                14: n,
                15: r,
                17: i,
                19: a,
                20: o,
                21: 17,
                22: 18,
                23: s,
                24: l,
              },
              e(t, [2, 8]),
              e(t, [2, 9]),
              e(t, [2, 11]),
              { 16: [1, 22] },
              { 18: [1, 23] },
              e(t, [2, 14]),
              e(t, [2, 15]),
              e(t, [2, 16]),
              e(t, [2, 17]),
              e(t, [2, 18]),
              e(t, [2, 19]),
              e(t, [2, 7]),
              e(t, [2, 12]),
              e(t, [2, 13]),
            ],
            defaultActions: {},
            parseError: c(function (e, t) {
              if (t.recoverable) this.trace(e);
              else {
                var n = Error(e);
                throw ((n.hash = t), n);
              }
            }, `parseError`),
            parse: c(function (e) {
              var t = this,
                n = [0],
                r = [],
                i = [null],
                a = [],
                o = this.table,
                s = ``,
                l = 0,
                u = 0,
                d = 0,
                f = 2,
                p = 1,
                m = a.slice.call(arguments, 1),
                h = Object.create(this.lexer),
                g = { yy: {} };
              for (var _ in this.yy)
                Object.prototype.hasOwnProperty.call(this.yy, _) &&
                  (g.yy[_] = this.yy[_]);
              (h.setInput(e, g.yy),
                (g.yy.lexer = h),
                (g.yy.parser = this),
                h.yylloc === void 0 && (h.yylloc = {}));
              var v = h.yylloc;
              a.push(v);
              var y = h.options && h.options.ranges;
              this.parseError =
                typeof g.yy.parseError == `function`
                  ? g.yy.parseError
                  : Object.getPrototypeOf(this).parseError;
              function b(e) {
                ((n.length -= 2 * e), (i.length -= e), (a.length -= e));
              }
              c(b, `popStack`);
              function x() {
                var e = r.pop() || h.lex() || p;
                return (
                  typeof e != `number` &&
                    (e instanceof Array && ((r = e), (e = r.pop())),
                    (e = t.symbols_[e] || e)),
                  e
                );
              }
              c(x, `lex`);
              for (var S, C, w, T, E, D = {}, O, k, A, j; ; ) {
                if (
                  ((w = n[n.length - 1]),
                  this.defaultActions[w]
                    ? (T = this.defaultActions[w])
                    : ((S ??= x()), (T = o[w] && o[w][S])),
                  T === void 0 || !T.length || !T[0])
                ) {
                  var M = ``;
                  for (O in ((j = []), o[w]))
                    this.terminals_[O] &&
                      O > f &&
                      j.push(`'` + this.terminals_[O] + `'`);
                  ((M = h.showPosition
                    ? `Parse error on line ` +
                      (l + 1) +
                      `:
` +
                      h.showPosition() +
                      `
Expecting ` +
                      j.join(`, `) +
                      `, got '` +
                      (this.terminals_[S] || S) +
                      `'`
                    : `Parse error on line ` +
                      (l + 1) +
                      `: Unexpected ` +
                      (S == p
                        ? `end of input`
                        : `'` + (this.terminals_[S] || S) + `'`)),
                    this.parseError(M, {
                      text: h.match,
                      token: this.terminals_[S] || S,
                      line: h.yylineno,
                      loc: v,
                      expected: j,
                    }));
                }
                if (T[0] instanceof Array && T.length > 1)
                  throw Error(
                    `Parse Error: multiple actions possible at state: ` +
                      w +
                      `, token: ` +
                      S,
                  );
                switch (T[0]) {
                  case 1:
                    (n.push(S),
                      i.push(h.yytext),
                      a.push(h.yylloc),
                      n.push(T[1]),
                      (S = null),
                      C
                        ? ((S = C), (C = null))
                        : ((u = h.yyleng),
                          (s = h.yytext),
                          (l = h.yylineno),
                          (v = h.yylloc),
                          d > 0 && d--));
                    break;
                  case 2:
                    if (
                      ((k = this.productions_[T[1]][1]),
                      (D.$ = i[i.length - k]),
                      (D._$ = {
                        first_line: a[a.length - (k || 1)].first_line,
                        last_line: a[a.length - 1].last_line,
                        first_column: a[a.length - (k || 1)].first_column,
                        last_column: a[a.length - 1].last_column,
                      }),
                      y &&
                        (D._$.range = [
                          a[a.length - (k || 1)].range[0],
                          a[a.length - 1].range[1],
                        ]),
                      (E = this.performAction.apply(
                        D,
                        [s, u, l, g.yy, T[1], i, a].concat(m),
                      )),
                      E !== void 0)
                    )
                      return E;
                    (k &&
                      ((n = n.slice(0, -1 * k * 2)),
                      (i = i.slice(0, -1 * k)),
                      (a = a.slice(0, -1 * k))),
                      n.push(this.productions_[T[1]][0]),
                      i.push(D.$),
                      a.push(D._$),
                      (A = o[n[n.length - 2]][n[n.length - 1]]),
                      n.push(A));
                    break;
                  case 3:
                    return !0;
                }
              }
              return !0;
            }, `parse`),
          };
        u.lexer = (function () {
          return {
            EOF: 1,
            parseError: c(function (e, t) {
              if (this.yy.parser) this.yy.parser.parseError(e, t);
              else throw Error(e);
            }, `parseError`),
            setInput: c(function (e, t) {
              return (
                (this.yy = t || this.yy || {}),
                (this._input = e),
                (this._more = this._backtrack = this.done = !1),
                (this.yylineno = this.yyleng = 0),
                (this.yytext = this.matched = this.match = ``),
                (this.conditionStack = [`INITIAL`]),
                (this.yylloc = {
                  first_line: 1,
                  first_column: 0,
                  last_line: 1,
                  last_column: 0,
                }),
                this.options.ranges && (this.yylloc.range = [0, 0]),
                (this.offset = 0),
                this
              );
            }, `setInput`),
            input: c(function () {
              var e = this._input[0];
              return (
                (this.yytext += e),
                this.yyleng++,
                this.offset++,
                (this.match += e),
                (this.matched += e),
                e.match(/(?:\r\n?|\n).*/g)
                  ? (this.yylineno++, this.yylloc.last_line++)
                  : this.yylloc.last_column++,
                this.options.ranges && this.yylloc.range[1]++,
                (this._input = this._input.slice(1)),
                e
              );
            }, `input`),
            unput: c(function (e) {
              var t = e.length,
                n = e.split(/(?:\r\n?|\n)/g);
              ((this._input = e + this._input),
                (this.yytext = this.yytext.substr(0, this.yytext.length - t)),
                (this.offset -= t));
              var r = this.match.split(/(?:\r\n?|\n)/g);
              ((this.match = this.match.substr(0, this.match.length - 1)),
                (this.matched = this.matched.substr(
                  0,
                  this.matched.length - 1,
                )),
                n.length - 1 && (this.yylineno -= n.length - 1));
              var i = this.yylloc.range;
              return (
                (this.yylloc = {
                  first_line: this.yylloc.first_line,
                  last_line: this.yylineno + 1,
                  first_column: this.yylloc.first_column,
                  last_column: n
                    ? (n.length === r.length ? this.yylloc.first_column : 0) +
                      r[r.length - n.length].length -
                      n[0].length
                    : this.yylloc.first_column - t,
                }),
                this.options.ranges &&
                  (this.yylloc.range = [i[0], i[0] + this.yyleng - t]),
                (this.yyleng = this.yytext.length),
                this
              );
            }, `unput`),
            more: c(function () {
              return ((this._more = !0), this);
            }, `more`),
            reject: c(function () {
              if (this.options.backtrack_lexer) this._backtrack = !0;
              else
                return this.parseError(
                  `Lexical error on line ` +
                    (this.yylineno + 1) +
                    `. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
` +
                    this.showPosition(),
                  { text: ``, token: null, line: this.yylineno },
                );
              return this;
            }, `reject`),
            less: c(function (e) {
              this.unput(this.match.slice(e));
            }, `less`),
            pastInput: c(function () {
              var e = this.matched.substr(
                0,
                this.matched.length - this.match.length,
              );
              return (
                (e.length > 20 ? `...` : ``) + e.substr(-20).replace(/\n/g, ``)
              );
            }, `pastInput`),
            upcomingInput: c(function () {
              var e = this.match;
              return (
                e.length < 20 && (e += this._input.substr(0, 20 - e.length)),
                (e.substr(0, 20) + (e.length > 20 ? `...` : ``)).replace(
                  /\n/g,
                  ``,
                )
              );
            }, `upcomingInput`),
            showPosition: c(function () {
              var e = this.pastInput(),
                t = Array(e.length + 1).join(`-`);
              return (
                e +
                this.upcomingInput() +
                `
` +
                t +
                `^`
              );
            }, `showPosition`),
            test_match: c(function (e, t) {
              var n, r, i;
              if (
                (this.options.backtrack_lexer &&
                  ((i = {
                    yylineno: this.yylineno,
                    yylloc: {
                      first_line: this.yylloc.first_line,
                      last_line: this.last_line,
                      first_column: this.yylloc.first_column,
                      last_column: this.yylloc.last_column,
                    },
                    yytext: this.yytext,
                    match: this.match,
                    matches: this.matches,
                    matched: this.matched,
                    yyleng: this.yyleng,
                    offset: this.offset,
                    _more: this._more,
                    _input: this._input,
                    yy: this.yy,
                    conditionStack: this.conditionStack.slice(0),
                    done: this.done,
                  }),
                  this.options.ranges &&
                    (i.yylloc.range = this.yylloc.range.slice(0))),
                (r = e[0].match(/(?:\r\n?|\n).*/g)),
                r && (this.yylineno += r.length),
                (this.yylloc = {
                  first_line: this.yylloc.last_line,
                  last_line: this.yylineno + 1,
                  first_column: this.yylloc.last_column,
                  last_column: r
                    ? r[r.length - 1].length -
                      r[r.length - 1].match(/\r?\n?/)[0].length
                    : this.yylloc.last_column + e[0].length,
                }),
                (this.yytext += e[0]),
                (this.match += e[0]),
                (this.matches = e),
                (this.yyleng = this.yytext.length),
                this.options.ranges &&
                  (this.yylloc.range = [
                    this.offset,
                    (this.offset += this.yyleng),
                  ]),
                (this._more = !1),
                (this._backtrack = !1),
                (this._input = this._input.slice(e[0].length)),
                (this.matched += e[0]),
                (n = this.performAction.call(
                  this,
                  this.yy,
                  this,
                  t,
                  this.conditionStack[this.conditionStack.length - 1],
                )),
                this.done && this._input && (this.done = !1),
                n)
              )
                return n;
              if (this._backtrack) {
                for (var a in i) this[a] = i[a];
                return !1;
              }
              return !1;
            }, `test_match`),
            next: c(function () {
              if (this.done) return this.EOF;
              this._input || (this.done = !0);
              var e, t, n, r;
              this._more || ((this.yytext = ``), (this.match = ``));
              for (var i = this._currentRules(), a = 0; a < i.length; a++)
                if (
                  ((n = this._input.match(this.rules[i[a]])),
                  n && (!t || n[0].length > t[0].length))
                ) {
                  if (((t = n), (r = a), this.options.backtrack_lexer)) {
                    if (((e = this.test_match(n, i[a])), e !== !1)) return e;
                    if (this._backtrack) {
                      t = !1;
                      continue;
                    }
                    return !1;
                  }
                  if (!this.options.flex) break;
                }
              return t
                ? ((e = this.test_match(t, i[r])), e !== !1 && e)
                : this._input === ``
                  ? this.EOF
                  : this.parseError(
                      `Lexical error on line ` +
                        (this.yylineno + 1) +
                        `. Unrecognized text.
` +
                        this.showPosition(),
                      { text: ``, token: null, line: this.yylineno },
                    );
            }, `next`),
            lex: c(function () {
              return this.next() || this.lex();
            }, `lex`),
            begin: c(function (e) {
              this.conditionStack.push(e);
            }, `begin`),
            popState: c(function () {
              return this.conditionStack.length - 1 > 0
                ? this.conditionStack.pop()
                : this.conditionStack[0];
            }, `popState`),
            _currentRules: c(function () {
              return this.conditionStack.length &&
                this.conditionStack[this.conditionStack.length - 1]
                ? this.conditions[
                    this.conditionStack[this.conditionStack.length - 1]
                  ].rules
                : this.conditions.INITIAL.rules;
            }, `_currentRules`),
            topState: c(function (e) {
              return (
                (e = this.conditionStack.length - 1 - Math.abs(e || 0)),
                e >= 0 ? this.conditionStack[e] : `INITIAL`
              );
            }, `topState`),
            pushState: c(function (e) {
              this.begin(e);
            }, `pushState`),
            stateStackSize: c(function () {
              return this.conditionStack.length;
            }, `stateStackSize`),
            options: { "case-insensitive": !0 },
            performAction: c(function (e, t, n, r) {
              switch (n) {
                case 0:
                  break;
                case 1:
                  break;
                case 2:
                  return 13;
                case 3:
                  break;
                case 4:
                  break;
                case 5:
                  return 8;
                case 6:
                  return 9;
                case 7:
                  return 7;
                case 8:
                  return 14;
                case 9:
                  return (this.begin(`acc_title`), 15);
                case 10:
                  return (this.popState(), `acc_title_value`);
                case 11:
                  return (this.begin(`acc_descr`), 17);
                case 12:
                  return (this.popState(), `acc_descr_value`);
                case 13:
                  this.begin(`acc_descr_multiline`);
                  break;
                case 14:
                  this.popState();
                  break;
                case 15:
                  return `acc_descr_multiline_value`;
                case 16:
                  return 20;
                case 17:
                  return 24;
                case 18:
                  return 23;
                case 19:
                  return 6;
                case 20:
                  return `INVALID`;
              }
            }, `anonymous`),
            rules: [
              /^(?:%(?!\{)[^\n]*)/i,
              /^(?:[^\}]%%[^\n]*)/i,
              /^(?:[\n]+)/i,
              /^(?:\s+)/i,
              /^(?:#[^\n]*)/i,
              /^(?:timeline[ \t]+LR\b)/i,
              /^(?:timeline[ \t]+TD\b)/i,
              /^(?:timeline\b)/i,
              /^(?:title\s[^\n]+)/i,
              /^(?:accTitle\s*:\s*)/i,
              /^(?:(?!\n||)*[^\n]*)/i,
              /^(?:accDescr\s*:\s*)/i,
              /^(?:(?!\n||)*[^\n]*)/i,
              /^(?:accDescr\s*\{\s*)/i,
              /^(?:[\}])/i,
              /^(?:[^\}]*)/i,
              /^(?:section\s[^:\n]+)/i,
              /^(?::\s(?:[^:\n]|:(?!\s))+)/i,
              /^(?:[^#:\n]+)/i,
              /^(?:$)/i,
              /^(?:.)/i,
            ],
            conditions: {
              acc_descr_multiline: { rules: [14, 15], inclusive: !1 },
              acc_descr: { rules: [12], inclusive: !1 },
              acc_title: { rules: [10], inclusive: !1 },
              INITIAL: {
                rules: [
                  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 16, 17, 18, 19, 20,
                ],
                inclusive: !0,
              },
            },
          };
        })();
        function d() {
          this.yy = {};
        }
        return (c(d, `Parser`), (d.prototype = u), (u.Parser = d), new d());
      })()),
      (E.parser = E),
      (D = E),
      (O = {}),
      u(O, {
        addEvent: () => re,
        addSection: () => z,
        addTask: () => ne,
        addTaskOrg: () => B,
        clear: () => I,
        default: () => ie,
        getCommonDb: () => F,
        getDirection: () => R,
        getSections: () => ee,
        getTasks: () => te,
        setDirection: () => L,
      }),
      (k = ``),
      (A = 0),
      (j = `LR`),
      (M = []),
      (N = []),
      (P = []),
      (F = c(() => b, `getCommonDb`)),
      (I = c(function () {
        ((M.length = 0),
          (N.length = 0),
          (k = ``),
          (P.length = 0),
          (j = `LR`),
          f());
      }, `clear`)),
      (L = c(function (e) {
        j = e;
      }, `setDirection`)),
      (R = c(function () {
        return j;
      }, `getDirection`)),
      (z = c(function (e) {
        ((k = e), M.push(e));
      }, `addSection`)),
      (ee = c(function () {
        return M;
      }, `getSections`)),
      (te = c(function () {
        let e = V(),
          t = 0;
        for (; !e && t < 100; ) ((e = V()), t++);
        return (N.push(...P), N);
      }, `getTasks`)),
      (ne = c(function (e, t, n) {
        let r = {
          id: A++,
          section: k,
          type: k,
          task: e,
          score: t || 0,
          events: n ? [n] : [],
        };
        P.push(r);
      }, `addTask`)),
      (re = c(function (e) {
        P.find((e) => e.id === A - 1).events.push(e);
      }, `addEvent`)),
      (B = c(function (e) {
        let t = { section: k, type: k, description: e, task: e, classes: [] };
        N.push(t);
      }, `addTaskOrg`)),
      (V = c(function () {
        let e = c(function (e) {
            return P[e].processed;
          }, `compileTask`),
          t = !0;
        for (let [n, r] of P.entries()) (e(n), (t &&= r.processed));
        return t;
      }, `compileTasks`)),
      (ie = {
        clear: I,
        getCommonDb: F,
        getDirection: R,
        setDirection: L,
        addSection: z,
        getSections: ee,
        getTasks: te,
        addTask: ne,
        addTaskOrg: B,
        addEvent: re,
      }),
      (H = 0),
      (U = c(function (e, t) {
        let n = e.append(`rect`);
        return (
          n.attr(`x`, t.x),
          n.attr(`y`, t.y),
          n.attr(`fill`, t.fill),
          n.attr(`stroke`, t.stroke),
          n.attr(`width`, t.width),
          n.attr(`height`, t.height),
          n.attr(`rx`, t.rx),
          n.attr(`ry`, t.ry),
          t.class !== void 0 && n.attr(`class`, t.class),
          n
        );
      }, `drawRect`)),
      (ae = c(function (e, t) {
        let n = e
            .append(`circle`)
            .attr(`cx`, t.cx)
            .attr(`cy`, t.cy)
            .attr(`class`, `face`)
            .attr(`r`, 15)
            .attr(`stroke-width`, 2)
            .attr(`overflow`, `visible`),
          r = e.append(`g`);
        (r
          .append(`circle`)
          .attr(`cx`, t.cx - 5)
          .attr(`cy`, t.cy - 5)
          .attr(`r`, 1.5)
          .attr(`stroke-width`, 2)
          .attr(`fill`, `#666`)
          .attr(`stroke`, `#666`),
          r
            .append(`circle`)
            .attr(`cx`, t.cx + 5)
            .attr(`cy`, t.cy - 5)
            .attr(`r`, 1.5)
            .attr(`stroke-width`, 2)
            .attr(`fill`, `#666`)
            .attr(`stroke`, `#666`));
        function i(e) {
          let n = a()
            .startAngle(Math.PI / 2)
            .endAngle((Math.PI / 2) * 3)
            .innerRadius(15 / 2)
            .outerRadius(15 / 2.2);
          e.append(`path`)
            .attr(`class`, `mouth`)
            .attr(`d`, n)
            .attr(`transform`, `translate(` + t.cx + `,` + (t.cy + 2) + `)`);
        }
        c(i, `smile`);
        function o(e) {
          let n = a()
            .startAngle((3 * Math.PI) / 2)
            .endAngle((Math.PI / 2) * 5)
            .innerRadius(15 / 2)
            .outerRadius(15 / 2.2);
          e.append(`path`)
            .attr(`class`, `mouth`)
            .attr(`d`, n)
            .attr(`transform`, `translate(` + t.cx + `,` + (t.cy + 7) + `)`);
        }
        c(o, `sad`);
        function s(e) {
          e.append(`line`)
            .attr(`class`, `mouth`)
            .attr(`stroke`, 2)
            .attr(`x1`, t.cx - 5)
            .attr(`y1`, t.cy + 7)
            .attr(`x2`, t.cx + 5)
            .attr(`y2`, t.cy + 7)
            .attr(`class`, `mouth`)
            .attr(`stroke-width`, `1px`)
            .attr(`stroke`, `#666`);
        }
        return (
          c(s, `ambivalent`),
          t.score > 3 ? i(r) : t.score < 3 ? o(r) : s(r),
          n
        );
      }, `drawFace`)),
      (oe = c(function (e, t) {
        let n = e.append(`circle`);
        return (
          n.attr(`cx`, t.cx),
          n.attr(`cy`, t.cy),
          n.attr(`class`, `actor-` + t.pos),
          n.attr(`fill`, t.fill),
          n.attr(`stroke`, t.stroke),
          n.attr(`r`, t.r),
          n.class !== void 0 && n.attr(`class`, n.class),
          t.title !== void 0 && n.append(`title`).text(t.title),
          n
        );
      }, `drawCircle`)),
      (W = c(function (e, t) {
        let n = t.text.replace(/<br\s*\/?>/gi, ` `),
          r = e.append(`text`);
        (r.attr(`x`, t.x),
          r.attr(`y`, t.y),
          r.attr(`class`, `legend`),
          r.style(`text-anchor`, t.anchor),
          t.class !== void 0 && r.attr(`class`, t.class));
        let i = r.append(`tspan`);
        return (i.attr(`x`, t.x + t.textMargin * 2), i.text(n), r);
      }, `drawText`)),
      (se = c(function (e, t) {
        function n(e, t, n, r, i) {
          return (
            e +
            `,` +
            t +
            ` ` +
            (e + n) +
            `,` +
            t +
            ` ` +
            (e + n) +
            `,` +
            (t + r - i) +
            ` ` +
            (e + n - i * 1.2) +
            `,` +
            (t + r) +
            ` ` +
            e +
            `,` +
            (t + r)
          );
        }
        c(n, `genPoints`);
        let r = e.append(`polygon`);
        (r.attr(`points`, n(t.x, t.y, 50, 20, 7)),
          r.attr(`class`, `labelBox`),
          (t.y += t.labelMargin),
          (t.x += 0.5 * t.labelMargin),
          W(e, t));
      }, `drawLabel`)),
      (ce = c(function (e, t, n) {
        let r = e.append(`g`),
          i = K();
        ((i.x = t.x),
          (i.y = t.y),
          (i.fill = t.fill),
          (i.width = n.width),
          (i.height = n.height),
          (i.class = `journey-section section-type-` + t.num),
          (i.rx = 3),
          (i.ry = 3),
          U(r, i),
          q(n)(
            t.text,
            r,
            i.x,
            i.y,
            i.width,
            i.height,
            { class: `journey-section section-type-` + t.num },
            n,
            t.colour,
          ));
      }, `drawSection`)),
      (G = -1),
      (le = c(function (e, t, n, r) {
        let i = t.x + n.width / 2,
          a = e.append(`g`);
        (G++,
          a
            .append(`line`)
            .attr(`id`, r + `-task` + G)
            .attr(`x1`, i)
            .attr(`y1`, t.y)
            .attr(`x2`, i)
            .attr(`y2`, 450)
            .attr(`class`, `task-line`)
            .attr(`stroke-width`, `1px`)
            .attr(`stroke-dasharray`, `4 2`)
            .attr(`stroke`, `#666`),
          ae(a, { cx: i, cy: 300 + (5 - t.score) * 30, score: t.score }));
        let o = K();
        ((o.x = t.x),
          (o.y = t.y),
          (o.fill = t.fill),
          (o.width = n.width),
          (o.height = n.height),
          (o.class = `task task-type-` + t.num),
          (o.rx = 3),
          (o.ry = 3),
          U(a, o),
          q(n)(
            t.task,
            a,
            o.x,
            o.y,
            o.width,
            o.height,
            { class: `task` },
            n,
            t.colour,
          ));
      }, `drawTask`)),
      (ue = c(function (e, t) {
        U(e, {
          x: t.startx,
          y: t.starty,
          width: t.stopx - t.startx,
          height: t.stopy - t.starty,
          fill: t.fill,
          class: `rect`,
        }).lower();
      }, `drawBackgroundRect`)),
      (de = c(function () {
        return {
          x: 0,
          y: 0,
          fill: void 0,
          "text-anchor": `start`,
          width: 100,
          height: 100,
          textMargin: 0,
          rx: 0,
          ry: 0,
        };
      }, `getTextObj`)),
      (K = c(function () {
        return {
          x: 0,
          y: 0,
          width: 100,
          anchor: `start`,
          height: 100,
          rx: 0,
          ry: 0,
        };
      }, `getNoteRect`)),
      (q = (function () {
        function e(e, t, n, i, a, o, s, c) {
          r(
            t
              .append(`text`)
              .attr(`x`, n + a / 2)
              .attr(`y`, i + o / 2 + 5)
              .style(`font-color`, c)
              .style(`text-anchor`, `middle`)
              .text(e),
            s,
          );
        }
        c(e, `byText`);
        function t(e, t, n, i, a, o, s, c, l) {
          let { taskFontSize: u, taskFontFamily: d } = c,
            f = e.split(/<br\s*\/?>/gi);
          for (let e = 0; e < f.length; e++) {
            let c = e * u - (u * (f.length - 1)) / 2,
              p = t
                .append(`text`)
                .attr(`x`, n + a / 2)
                .attr(`y`, i)
                .attr(`fill`, l)
                .style(`text-anchor`, `middle`)
                .style(`font-size`, u)
                .style(`font-family`, d);
            (p
              .append(`tspan`)
              .attr(`x`, n + a / 2)
              .attr(`dy`, c)
              .text(f[e]),
              p
                .attr(`y`, i + o / 2)
                .attr(`dominant-baseline`, `central`)
                .attr(`alignment-baseline`, `central`),
              r(p, s));
          }
        }
        c(t, `byTspan`);
        function n(e, n, i, a, o, s, c, l) {
          let u = n.append(`switch`),
            d = u
              .append(`foreignObject`)
              .attr(`x`, i)
              .attr(`y`, a)
              .attr(`width`, o)
              .attr(`height`, s)
              .attr(`position`, `fixed`)
              .append(`xhtml:div`)
              .style(`display`, `table`)
              .style(`height`, `100%`)
              .style(`width`, `100%`);
          (d
            .append(`div`)
            .attr(`class`, `label`)
            .style(`display`, `table-cell`)
            .style(`text-align`, `center`)
            .style(`vertical-align`, `middle`)
            .text(e),
            t(e, u, i, a, o, s, c, l),
            r(d, c));
        }
        c(n, `byFo`);
        function r(e, t) {
          for (let n in t) n in t && e.attr(n, t[n]);
        }
        return (
          c(r, `_setTextAttrs`),
          function (r) {
            return r.textPlacement === `fo`
              ? n
              : r.textPlacement === `old`
                ? e
                : t;
          }
        );
      })()),
      (fe = c(function (e, t) {
        ((H = 0),
          (G = -1),
          e
            .append(`defs`)
            .append(`marker`)
            .attr(`id`, t + `-arrowhead`)
            .attr(`refX`, 5)
            .attr(`refY`, 2)
            .attr(`markerWidth`, 6)
            .attr(`markerHeight`, 4)
            .attr(`orient`, `auto`)
            .append(`path`)
            .attr(`d`, `M 0,0 V 4 L6,2 Z`));
      }, `initGraphics`)),
      c(T, `wrap`),
      (pe = c(function (e, t, n, i, a, o = !1) {
        let { theme: s, look: c } = i,
          l = s?.includes(`redux`),
          u = (n % (i?.themeVariables?.THEME_COLOR_LIMIT ?? 12)) - 1,
          d = e.append(`g`);
        ((t.section = u),
          d.attr(
            `class`,
            (t.class ? t.class + ` ` : ``) +
              `timeline-node ` +
              (`section-` + u),
          ));
        let f = d.append(`g`),
          p = d.append(`g`),
          m = p
            .append(`text`)
            .text(t.descr)
            .attr(`dy`, `1em`)
            .attr(`alignment-baseline`, `middle`)
            .attr(`dominant-baseline`, `middle`)
            .attr(`text-anchor`, `middle`)
            .call(T, t.width)
            .node()
            .getBBox(),
          h = i.fontSize?.replace ? i.fontSize.replace(`px`, ``) : i.fontSize;
        if (
          ((t.height = m.height + h * 1.1 * 0.5 + t.padding),
          (t.height = Math.max(t.height, t.maxHeight)),
          (t.width += 2 * t.padding),
          p.attr(
            `transform`,
            `translate(` + t.width / 2 + `, ` + t.padding / 2 + `)`,
          ),
          l &&
            p.attr(
              `transform`,
              `translate(${t.width / 2}, ${o ? t.padding / 2 + 3 : t.padding})`,
            ),
          he(f, t, u, a, i),
          c === `neo` && (d.attr(`data-look`, `neo`), l))
        ) {
          let t = s.includes(`dark`),
            n = e.node()?.ownerSVGElement ?? e.node(),
            i = r(n),
            a = i.attr(`id`) ?? ``,
            o = a ? `${a}-drop-shadow` : `drop-shadow`;
          if (i.select(`#${o}`).empty()) {
            let e = i.select(`defs`);
            (e.empty() ? i.append(`defs`) : e)
              .append(`filter`)
              .attr(`id`, o)
              .attr(`height`, `130%`)
              .attr(`width`, `130%`)
              .append(`feDropShadow`)
              .attr(`dx`, `4`)
              .attr(`dy`, `4`)
              .attr(`stdDeviation`, 0)
              .attr(`flood-opacity`, t ? `0.2` : `0.06`)
              .attr(`flood-color`, t ? `#FFFFFF` : `#000000`);
          }
        }
        return t;
      }, `drawNode`)),
      (me = c(function (e, t, n) {
        let r = e.append(`g`),
          i = r
            .append(`text`)
            .text(t.descr)
            .attr(`dy`, `1em`)
            .attr(`alignment-baseline`, `middle`)
            .attr(`dominant-baseline`, `middle`)
            .attr(`text-anchor`, `middle`)
            .call(T, t.width)
            .node()
            .getBBox(),
          a = n.fontSize?.replace ? n.fontSize.replace(`px`, ``) : n.fontSize;
        return (r.remove(), i.height + a * 1.1 * 0.5 + t.padding);
      }, `getVirtualNodeHeight`)),
      (he = c(function (e, t, n, r, i) {
        let { theme: a } = i,
          o = a?.includes(`redux`) ? 0 : 5,
          s =
            o > 0
              ? `M0 ${t.height - 5} v${-t.height + 10} q0,-${o},${o},-${o} h${t.width - 10} q${o},0,${o},${o} v${t.height - 5} H0 Z`
              : `M0 ${t.height - 5} v${-(t.height - 5)} h${t.width} v${t.height} H0 Z`;
        (e
          .append(`path`)
          .attr(`id`, r + `-node-` + H++)
          .attr(`class`, `node-bkg node-` + t.type)
          .attr(`d`, s),
          a?.includes(`redux`) ||
            e
              .append(`line`)
              .attr(`class`, `node-line-` + n)
              .attr(`x1`, 0)
              .attr(`y1`, t.height)
              .attr(`x2`, t.width)
              .attr(`y2`, t.height));
      }, `defaultBkg`)),
      (J = {
        drawRect: U,
        drawCircle: oe,
        drawSection: ce,
        drawText: W,
        drawLabel: se,
        drawTask: le,
        drawBackgroundRect: ue,
        getTextObj: de,
        getNoteRect: K,
        initGraphics: fe,
        drawNode: pe,
        getVirtualNodeHeight: me,
      }),
      (ge = c(function (e, t, i, a) {
        let o = S(),
          { look: s, theme: c, themeVariables: l } = o,
          { useGradient: u, gradientStart: f, gradientStop: p } = l,
          m = o.timeline?.leftMargin ?? 50;
        n.debug(`timeline`, a.db);
        let h = o.securityLevel,
          g;
        h === `sandbox` && (g = r(`#i` + t));
        let _ = r(
          h === `sandbox` ? g.nodes()[0].contentDocument.body : `body`,
        ).select(`#` + t);
        _.append(`g`);
        let v = a.db.getTasks(),
          y = a.db.getCommonDb().getDiagramTitle();
        (n.debug(`task`, v), J.initGraphics(_, t));
        let b = a.db.getSections();
        n.debug(`sections`, b);
        let x = 0,
          C = 0,
          w = 0,
          T = 0,
          E = 50 + m,
          D = 50;
        T = 50;
        let O = 0,
          k = !0;
        b.forEach(function (e) {
          let t = {
              number: O,
              descr: e,
              section: O,
              width: 150,
              padding: 20,
              maxHeight: x,
            },
            r = J.getVirtualNodeHeight(_, t, o);
          (n.debug(`sectionHeight before draw`, r), (x = Math.max(x, r + 20)));
        });
        let A = 0,
          j = 0;
        n.debug(`tasks.length`, v.length);
        for (let [e, t] of v.entries()) {
          let r = {
              number: e,
              descr: t,
              section: t.section,
              width: 150,
              padding: 20,
              maxHeight: C,
            },
            i = J.getVirtualNodeHeight(_, r, o);
          (n.debug(`taskHeight before draw`, i),
            (C = Math.max(C, i + 20)),
            (A = Math.max(A, t.events.length)));
          let a = 0;
          for (let e of t.events) {
            let n = {
              descr: e,
              section: t.section,
              number: t.section,
              width: 150,
              padding: 20,
              maxHeight: 50,
            };
            a += J.getVirtualNodeHeight(_, n, o);
          }
          (t.events.length > 0 && (a += (t.events.length - 1) * 10),
            (j = Math.max(j, a)));
        }
        (n.debug(`maxSectionHeight before draw`, x),
          n.debug(`maxTaskHeight before draw`, C),
          b && b.length > 0
            ? b.forEach((e) => {
                let r = v.filter((t) => t.section === e),
                  i = {
                    number: O,
                    descr: e,
                    section: O,
                    width: 200 * Math.max(r.length, 1) - 50,
                    padding: 20,
                    maxHeight: x,
                  };
                n.debug(`sectionNode`, i);
                let a = _.append(`g`),
                  s = J.drawNode(a, i, O, o, t);
                (n.debug(`sectionNode output`, s),
                  a.attr(`transform`, `translate(${E}, ${T})`),
                  (D += x + 50),
                  r.length > 0 && Y(_, r, O, E, D, C, o, A, j, x, !1, t),
                  (E += 200 * Math.max(r.length, 1)),
                  (D = T),
                  O++);
              })
            : ((k = !1), Y(_, v, O, E, D, C, o, A, j, x, !0, t)));
        let M = _.node().getBBox();
        if (
          (n.debug(`bounds`, M),
          y &&
            _.append(`text`)
              .text(y)
              .attr(`x`, s === `neo` ? M.x * 2 + m : M.width / 2 - m)
              .attr(`font-size`, `4ex`)
              .attr(`font-weight`, `bold`)
              .attr(`y`, 20),
          (w = k ? x + C + 150 : C + 100),
          _.append(`g`)
            .attr(`class`, `lineWrapper`)
            .append(`line`)
            .attr(`x1`, m)
            .attr(`y1`, w)
            .attr(`x2`, M.width + 3 * m)
            .attr(`y2`, w)
            .attr(`stroke-width`, 4)
            .attr(`stroke`, `black`)
            .attr(`marker-end`, `url(#${t}-arrowhead)`),
          s === `neo` && u && c !== `neutral`)
        ) {
          let e = _.select(`defs`),
            t = (e.empty() ? _.append(`defs`) : e)
              .append(`linearGradient`)
              .attr(`id`, _.attr(`id`) + `-gradient`)
              .attr(`gradientUnits`, `objectBoundingBox`)
              .attr(`x1`, `0%`)
              .attr(`y1`, `0%`)
              .attr(`x2`, `100%`)
              .attr(`y2`, `0%`);
          (t
            .append(`stop`)
            .attr(`offset`, `0%`)
            .attr(`stop-color`, f)
            .attr(`stop-opacity`, 1),
            t
              .append(`stop`)
              .attr(`offset`, `100%`)
              .attr(`stop-color`, p)
              .attr(`stop-opacity`, 1));
        }
        d(void 0, _, o.timeline?.padding ?? 50, o.timeline?.useMaxWidth ?? !1);
      }, `draw`)),
      (Y = c(function (e, t, r, i, a, o, s, c, l, u, d, f) {
        for (let c of t) {
          let t = {
            descr: c.task,
            section: r,
            number: r,
            width: 150,
            padding: 20,
            maxHeight: o,
          };
          n.debug(`taskNode`, t);
          let u = e.append(`g`).attr(`class`, `taskWrapper`),
            p = J.drawNode(u, t, r, s, f).height;
          if (
            (n.debug(`taskHeight after draw`, p),
            u.attr(`transform`, `translate(${i}, ${a})`),
            (o = Math.max(o, p)),
            c.events)
          ) {
            let t = e.append(`g`).attr(`class`, `lineWrapper`),
              n = o;
            ((a += 100),
              (n += _e(e, c.events, r, i, a, s, f)),
              (a -= 100),
              t
                .append(`line`)
                .attr(`x1`, i + 95)
                .attr(`y1`, a + o)
                .attr(`x2`, i + 95)
                .attr(`y2`, a + o + 100 + l + 100)
                .attr(`stroke-width`, 2)
                .attr(`stroke`, `black`)
                .attr(`marker-end`, `url(#${f}-arrowhead)`)
                .attr(`stroke-dasharray`, `5,5`));
          }
          ((i += 200), d && !s.timeline?.disableMulticolor && r++);
        }
        a -= 10;
      }, `drawTasks`)),
      (_e = c(function (e, t, r, i, a, o, s) {
        let c = 0,
          l = a;
        a += 100;
        for (let l of t) {
          let t = {
            descr: l,
            section: r,
            number: r,
            width: 150,
            padding: 20,
            maxHeight: 50,
          };
          n.debug(`eventNode`, t);
          let u = e.append(`g`).attr(`class`, `eventWrapper`),
            d = J.drawNode(u, t, r, o, s, !0).height;
          ((c += d),
            u.attr(`transform`, `translate(${i}, ${a})`),
            (a = a + 10 + d));
        }
        return ((a = l), c);
      }, `drawEvents`)),
      (ve = { setConf: c(() => {}, `setConf`), draw: ge }),
      (X = 200),
      (Z = 5),
      (ye = X + Z * 2),
      (Q = X + 100),
      (be = Q + Z * 2),
      (xe = 10),
      (Se = 0),
      (Ce = 20),
      ($ = 20),
      (we = 30),
      (Te = 50),
      (Ee = c(function (e, t, r, i) {
        let a = S(),
          o = a.timeline?.leftMargin ?? 50;
        n.debug(`timeline`, i.db);
        let c = C(t);
        c.append(`g`);
        let l = i.db.getTasks(),
          u = i.db.getCommonDb().getDiagramTitle();
        (n.debug(`task`, l), J.initGraphics(c));
        let f = i.db.getSections();
        n.debug(`sections`, f);
        let p = 0,
          m = 0,
          h = 50 + o,
          g = 50,
          _ = g,
          v = h,
          y = ye + $,
          b = be + Te,
          x = v + y,
          w = 0,
          T = f && f.length > 0,
          E = T ? x : h + y,
          D = Math.max(50, y + b - Z * 2);
        f.forEach(function (e) {
          let t = {
              number: w,
              descr: e,
              section: w,
              width: D,
              padding: Z,
              maxHeight: p,
            },
            r = J.getVirtualNodeHeight(c, t, a);
          (n.debug(`sectionHeight before draw`, r), (p = Math.max(p, r)));
        });
        let O = 0;
        n.debug(`tasks.length`, l.length);
        for (let [e, t] of l.entries()) {
          let r = {
              number: e,
              descr: t,
              section: t.section,
              width: X,
              padding: Z,
              maxHeight: m,
            },
            i = J.getVirtualNodeHeight(c, r, a);
          (n.debug(`taskHeight before draw`, i), (m = Math.max(m, i)));
          let o = 0;
          for (let e of t.events) {
            let n = {
              descr: e,
              section: t.section,
              number: t.section,
              width: Q,
              padding: Z,
              maxHeight: 50,
            };
            o += J.getVirtualNodeHeight(c, n, a);
          }
          (t.events.length > 0 && (o += (t.events.length - 1) * xe),
            (O = Math.max(O, o) + Se));
        }
        (n.debug(`maxSectionHeight before draw`, p),
          n.debug(`maxTaskHeight before draw`, m));
        let k = Math.max(m, O) + we;
        T
          ? f.forEach((e) => {
              let t = l.filter((t) => t.section === e),
                r = {
                  number: w,
                  descr: e,
                  section: w,
                  width: D,
                  padding: Z,
                  maxHeight: p,
                };
              n.debug(`sectionNode`, r);
              let i = c.append(`g`),
                o = J.drawNode(i, r, w, a);
              n.debug(`sectionNode output`, o);
              let s = E - y;
              i.attr(`transform`, `translate(${s}, ${g})`);
              let u = g + o.height + Ce;
              t.length > 0 && De(c, t, w, E, u, m, a, k, !1);
              let d = t.length,
                f = o.height + Ce + k * Math.max(d, 1) - (d > 0 ? we * 2 : 0);
              ((g += f), w++);
            })
          : De(c, l, w, E, g, m, a, k, !0);
        let A = c.node()?.getBBox();
        if (!A) throw Error(`bbox not found`);
        if ((n.debug(`bounds`, A), u)) {
          if (
            (c
              .append(`text`)
              .text(u)
              .attr(`x`, A.width / 2 - o)
              .attr(`font-size`, `4ex`)
              .attr(`font-weight`, `bold`)
              .attr(`y`, 20),
            (A = c.node()?.getBBox()),
            !A)
          )
            throw Error(`bbox not found`);
          n.debug(`bounds after title`, A);
        }
        let [j] = s(a.fontSize),
          M = (j ?? 16) * 2,
          N = (j ?? 16) * 0.5 + 20,
          P = c.append(`g`).attr(`class`, `lineWrapper`);
        (P.append(`line`)
          .attr(`x1`, E)
          .attr(`y1`, _ - M)
          .attr(`x2`, E)
          .attr(`y2`, A.y + A.height + N)
          .attr(`stroke-width`, 4)
          .attr(`stroke`, `black`)
          .attr(`marker-end`, `url(#arrowhead)`),
          P.lower(),
          d(
            void 0,
            c,
            a.timeline?.padding ?? 50,
            a.timeline?.useMaxWidth ?? !1,
          ));
      }, `draw`)),
      (De = c(function (e, t, r, i, a, o, s, c, l) {
        for (let u of t) {
          let t = {
            descr: u.task,
            section: r,
            number: r,
            width: X,
            padding: Z,
            maxHeight: o,
          };
          n.debug(`taskNode`, t);
          let d = e.append(`g`).attr(`class`, `taskWrapper`),
            f = J.drawNode(d, t, r, s),
            p = f.height;
          n.debug(`taskHeight after draw`, p);
          let m = i - $ - f.width;
          if (
            (d.attr(`transform`, `translate(${m}, ${a})`),
            (o = Math.max(o, p)),
            u.events && u.events.length > 0)
          ) {
            let t = a,
              n = i + Te;
            Oe(e, u.events, r, i, n, t, s);
          }
          ((a += c), l && !s.timeline?.disableMulticolor && r++);
        }
      }, `drawTasks`)),
      (Oe = c(function (e, t, r, i, a, o, s) {
        let c = o;
        for (let o of t) {
          let t = {
            descr: o,
            section: r,
            number: r,
            width: Q,
            padding: Z,
            maxHeight: 0,
          };
          n.debug(`eventNode`, t);
          let l = e.append(`g`).attr(`class`, `eventWrapper`),
            u = J.drawNode(l, t, r, s).height;
          l.attr(`transform`, `translate(${a}, ${c})`);
          let d = e.append(`g`).attr(`class`, `lineWrapper`),
            f = c + u / 2;
          (d
            .append(`line`)
            .attr(`x1`, i)
            .attr(`y1`, f)
            .attr(`x2`, a)
            .attr(`y2`, f)
            .attr(`stroke-width`, 2)
            .attr(`stroke`, `black`)
            .attr(`marker-end`, `url(#arrowhead)`)
            .attr(`stroke-dasharray`, `5,5`),
            (c = c + u + xe));
        }
        return c - o;
      }, `drawEvents`)),
      (ke = { setConf: c(() => {}, `setConf`), draw: Ee }),
      (Ae = c((e) => {
        let { theme: t } = m(),
          n = t?.includes(`dark`),
          r = t?.includes(`color`),
          i = e.svgId?.replace(/^#/, ``) ?? ``,
          a = i ? `url(#${i}-drop-shadow)` : (e.dropShadow ?? `none`),
          o = ``;
        for (let t = 0; t < e.THEME_COLOR_LIMIT; t++) {
          let i = `${17 - 3 * t}`,
            s = r ? e.borderColorArray[t] : e.mainBkg,
            c = r ? e.borderColorArray[t] : e.nodeBorder;
          o += `
    .section-${t - 1} rect,
    .section-${t - 1} path,
    .section-${t - 1} circle {
      fill: ${n && r ? e.mainBkg : s};
      stroke: ${c};
      stroke-width: ${e.strokeWidth};
      filter: ${a};
    }

    .section-${t - 1} text {
      fill: ${e.nodeBorder};
      font-weight: ${e.fontWeight}
    }

    .node-icon-${t - 1} {
      font-size: 40px;
      color: ${e[`cScaleLabel` + t]};
    }

    .section-edge-${t - 1} {
      stroke: ${e[`cScale` + t]};
    }

    .edge-depth-${t - 1} {
      stroke-width: ${i};
    }

    .section-${t - 1} line {
      stroke: ${e[`cScaleInv` + t]};
      stroke-width: 3;
    }

    .lineWrapper line {
      stroke: ${e.nodeBorder};
      stroke-width:${e.strokeWidth}
    }

    .disabled,
    .disabled circle,
    .disabled text {
      fill: ${e.tertiaryColor ?? `lightgray`};
    }

    .disabled text {
      fill: ${e.clusterBorder ?? `#efefef`};
    }
    `;
        }
        return o;
      }, `genReduxSections`)),
      (je = c((e) => {
        let t = ``;
        for (let t = 0; t < e.THEME_COLOR_LIMIT; t++)
          ((e[`lineColor` + t] = e[`lineColor` + t] || e[`cScaleInv` + t]),
            v(e[`lineColor` + t])
              ? (e[`lineColor` + t] = p(e[`lineColor` + t], 20))
              : (e[`lineColor` + t] = y(e[`lineColor` + t], 20)));
        for (let n = 0; n < e.THEME_COLOR_LIMIT; n++) {
          let r = `` + (17 - 3 * n);
          t += `
    .section-${n - 1} rect, .section-${n - 1} path, .section-${n - 1} circle, .section-${n - 1} path  {
      fill: ${e[`cScale` + n]};
    }
    .section-${n - 1} text {
     fill: ${e[`cScaleLabel` + n]};
    }
    .node-icon-${n - 1} {
      font-size: 40px;
      color: ${e[`cScaleLabel` + n]};
    }
    .section-edge-${n - 1}{
      stroke: ${e[`cScale` + n]};
    }
    .edge-depth-${n - 1}{
      stroke-width: ${r};
    }
    .section-${n - 1} line {
      stroke: ${e[`cScaleInv` + n]} ;
      stroke-width: 3;
    }

    .lineWrapper line{
      stroke: ${e[`cScaleLabel` + n]} ;
    }

    .disabled, .disabled circle, .disabled text {
      fill: ${e.tertiaryColor ?? `lightgray`};
    }
    .disabled text {
      fill: ${e.clusterBorder ?? `#efefef`};
    }
    `;
        }
        return t;
      }, `genSections`)),
      (Me = {
        db: O,
        renderer: {
          setConf: c(() => {}, `setConf`),
          draw: c(
            (e, t, n, r) =>
              (r?.db?.getDirection?.() ?? `LR`) === `TD`
                ? ke.draw(e, t, n, r)
                : ve.draw(e, t, n, r),
            `draw`,
          ),
        },
        parser: D,
        styles: c((e) => {
          let { theme: t } = m(),
            n = t?.includes(`redux`),
            r = t === `neutral`,
            i = e.svgId?.replace(/^#/, ``) ?? ``,
            a = ``;
          if (e.useGradient && i && e.THEME_COLOR_LIMIT && !r)
            for (let t = 0; t < e.THEME_COLOR_LIMIT; t++)
              a += `
      .section-${t - 1}[data-look="neo"] rect,
      .section-${t - 1}[data-look="neo"] path,
      .section-${t - 1}[data-look="neo"] circle {
        fill: ${e.mainBkg};
        stroke: url(#${i}-gradient);
        stroke-width: 2;
      }
      .section-${t - 1}[data-look="neo"] line {
        stroke: url(#${i}-gradient);
        stroke-width: 2;
      }`;
          return `
  .edge {
    stroke-width: 3;
  }
  ${n ? Ae(e) : je(e)}
  ${a}
  .section-root rect, .section-root path, .section-root circle  {
    fill: ${e.git0};
  }
  .section-root text {
    fill: ${e.gitBranchLabel0};
  }
  .icon-container {
    height:100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .edge {
    fill: none;
  }
  .eventWrapper  {
   filter: brightness(120%);
  }
`;
        }, `getStyles`),
      }));
  }))();
}
Ne();
export { Me as diagram };
//# sourceMappingURL=timeline-definition-FHXFAJF6-f530ae806138.js.map
