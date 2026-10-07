import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { i as t, o as n, r } from "./dist-c49309ceeb35.js";
import { a as i, n as a, r as o } from "./dist-ad7e2bb8433e.js";
import {
  A as s,
  S as c,
  T as l,
  d as u,
  o as ee,
  r as te,
  v as ne,
} from "./dist-83074df72a1b.js";
import { a as re, i as ie, n as ae } from "./dist-33bbf047d197.js";
function d(e) {
  return (e >= 65 && e <= 90) || (e >= 97 && e <= 122) || (e >= 48 && e <= 57);
}
function oe(e) {
  return (e >= 48 && e <= 57) || (e >= 97 && e <= 102) || (e >= 65 && e <= 70);
}
function f(e, t, n) {
  for (let r = !1; ; ) {
    if (e.next < 0) return;
    if (e.next == t && !r) {
      e.advance();
      return;
    }
    ((r = n && !r && e.next == 92), e.advance());
  }
}
function se(e, t) {
  scan: for (;;) {
    if (e.next < 0) return;
    if (e.next == 36) {
      e.advance();
      for (let n = 0; n < t.length; n++) {
        if (e.next != t.charCodeAt(n)) continue scan;
        e.advance();
      }
      if (e.next == 36) {
        e.advance();
        return;
      }
    } else e.advance();
  }
}
function ce(e, t) {
  let n = `[{<(`.indexOf(String.fromCharCode(t)),
    r = n < 0 ? t : `]}>)`.charCodeAt(n);
  for (;;) {
    if (e.next < 0) return;
    if (e.next == r && e.peek(1) == 39) {
      e.advance(2);
      return;
    }
    e.advance();
  }
}
function p(e, t) {
  for (; e.next == 95 || d(e.next); )
    (t != null && (t += String.fromCharCode(e.next)), e.advance());
  return t;
}
function le(e) {
  if (e.next == 39 || e.next == 34 || e.next == 96) {
    let t = e.next;
    (e.advance(), f(e, t, !1));
  } else p(e);
}
function m(e, t) {
  for (; e.next == 48 || e.next == 49; ) e.advance();
  t && e.next == t && e.advance();
}
function ue(e, t) {
  for (;;) {
    if (e.next == 46) {
      if (t) break;
      t = !0;
    } else if (e.next < 48 || e.next > 57) break;
    e.advance();
  }
  if (e.next == 69 || e.next == 101)
    for (
      e.advance(), (e.next == 43 || e.next == 45) && e.advance();
      e.next >= 48 && e.next <= 57;

    )
      e.advance();
}
function de(e) {
  for (; !(e.next < 0 || e.next == 10); ) e.advance();
}
function h(e, t) {
  for (let n = 0; n < t.length; n++) if (t.charCodeAt(n) == e) return !0;
  return !1;
}
function fe(e, t, n) {
  let r = Object.create(null);
  ((r.true = r.false = O), (r.null = r.unknown = k));
  for (let t of e.split(` `)) t && (r[t] = H);
  for (let e of t.split(` `)) e && (r[e] = U);
  for (let e of (n || ``).split(` `)) e && (r[e] = ke);
  return r;
}
function pe(e, t, n, r) {
  let i = {};
  for (let t in J) i[t] = (e.hasOwnProperty(t) ? e : J)[t];
  return (t && (i.words = fe(t, n || ``, r)), i);
}
function me(e) {
  return new a((t) => {
    let { next: n } = t;
    if ((t.advance(), h(n, G))) {
      for (; h(t.next, G); ) t.advance();
      t.acceptToken(C);
    } else if (n == 36 && e.doubleDollarQuotedStrings) {
      let e = p(t, ``);
      t.next == 36 && (t.advance(), se(t, e), t.acceptToken(E));
    } else if (n == 39 || (n == 34 && e.doubleQuotedStrings))
      (f(t, n, e.backslashEscapes), t.acceptToken(E));
    else if (
      (n == 35 && e.hashComments) ||
      (n == 47 && t.next == 47 && e.slashComments)
    )
      (de(t), t.acceptToken(w));
    else if (
      n == 45 &&
      t.next == 45 &&
      (!e.spaceAfterDashes || t.peek(1) == 32)
    )
      (de(t), t.acceptToken(w));
    else if (n == 47 && t.next == 42) {
      t.advance();
      for (let e = 1; ; ) {
        let n = t.next;
        if (t.next < 0) break;
        if ((t.advance(), n == 42 && t.next == 47)) {
          if ((e--, t.advance(), !e)) break;
        } else n == 47 && t.next == 42 && (e++, t.advance());
      }
      t.acceptToken(T);
    } else if ((n == 101 || n == 69) && t.next == 39)
      (t.advance(), f(t, 39, !0), t.acceptToken(E));
    else if ((n == 110 || n == 78) && t.next == 39 && e.charSetCasts)
      (t.advance(), f(t, 39, e.backslashEscapes), t.acceptToken(E));
    else if (n == 95 && e.charSetCasts)
      for (let n = 0; ; n++) {
        if (t.next == 39 && n > 1) {
          (t.advance(), f(t, 39, e.backslashEscapes), t.acceptToken(E));
          break;
        }
        if (!d(t.next)) break;
        t.advance();
      }
    else if (
      e.plsqlQuotingMechanism &&
      (n == 113 || n == 81) &&
      t.next == 39 &&
      t.peek(1) > 0 &&
      !h(t.peek(1), G)
    ) {
      let e = t.peek(1);
      (t.advance(2), ce(t, e), t.acceptToken(E));
    } else if (h(n, e.identifierQuotes))
      (f(t, n == 91 ? 93 : n, !1), t.acceptToken(V));
    else if (n == 40) t.acceptToken(A);
    else if (n == 41) t.acceptToken(j);
    else if (n == 123) t.acceptToken(M);
    else if (n == 125) t.acceptToken(N);
    else if (n == 91) t.acceptToken(De);
    else if (n == 93) t.acceptToken(P);
    else if (n == 59) t.acceptToken(F);
    else if (e.unquotedBitLiterals && n == 48 && t.next == 98)
      (t.advance(), m(t), t.acceptToken(W));
    else if ((n == 98 || n == 66) && (t.next == 39 || t.next == 34)) {
      let n = t.next;
      (t.advance(),
        e.treatBitsAsBytes
          ? (f(t, n, e.backslashEscapes), t.acceptToken(Oe))
          : (m(t, n), t.acceptToken(W)));
    } else if (
      (n == 48 && (t.next == 120 || t.next == 88)) ||
      ((n == 120 || n == 88) && t.next == 39)
    ) {
      let e = t.next == 39;
      for (t.advance(); oe(t.next); ) t.advance();
      (e && t.next == 39 && t.advance(), t.acceptToken(D));
    } else if (n == 46 && t.next >= 48 && t.next <= 57)
      (ue(t, !0), t.acceptToken(D));
    else if (n == 46) t.acceptToken(I);
    else if (n >= 48 && n <= 57) (ue(t, !1), t.acceptToken(D));
    else if (h(n, e.operatorChars)) {
      for (; h(t.next, e.operatorChars); ) t.advance();
      t.acceptToken(L);
    } else if (h(n, e.specialVar))
      (t.next == n && t.advance(), le(t), t.acceptToken(z));
    else if (n == 58 || n == 44) t.acceptToken(R);
    else if (d(n)) {
      let r = p(t, String.fromCharCode(n));
      t.acceptToken(
        t.next == 46 || t.peek(-r.length - 1) == 46
          ? B
          : (e.words[r.toLowerCase()] ?? B),
      );
    }
  });
}
function g(e) {
  let t = e.cursor().moveTo(e.from, -1);
  for (; /Comment/.test(t.name); ) t.moveTo(t.from, -1);
  return t.node;
}
function _(e, t) {
  let n = e.sliceString(t.from, t.to),
    r = /^([`'"\[])(.*)([`'"\]])$/.exec(n);
  return r ? r[2] : n;
}
function v(e) {
  return e && (e.name == `Identifier` || e.name == `QuotedIdentifier`);
}
function he(e, t) {
  if (t.name == `CompositeIdentifier`) {
    let n = [];
    for (let r = t.firstChild; r; r = r.nextSibling) v(r) && n.push(_(e, r));
    return n;
  }
  return [_(e, t)];
}
function y(e, t) {
  for (let n = []; ; ) {
    if (!t || t.name != `.`) return n;
    let r = g(t);
    if (!v(r)) return n;
    (n.unshift(_(e, r)), (t = g(r)));
  }
}
function ge(e, t) {
  let n = s(e).resolveInner(t, -1),
    r = _e(e.doc, n);
  return n.name == `Identifier` ||
    n.name == `QuotedIdentifier` ||
    n.name == `Keyword`
    ? {
        from: n.from,
        quoted:
          n.name == `QuotedIdentifier`
            ? e.doc.sliceString(n.from, n.from + 1)
            : null,
        parents: y(e.doc, g(n)),
        aliases: r,
      }
    : n.name == `.`
      ? { from: t, quoted: null, parents: y(e.doc, n), aliases: r }
      : { from: t, quoted: null, parents: [], empty: !0, aliases: r };
}
function _e(e, t) {
  let n;
  for (let e = t; !n; e = e.parent) {
    if (!e) return null;
    e.name == `Statement` && (n = e);
  }
  let r = null;
  for (let t = n.firstChild, i = !1, a = null; t; t = t.nextSibling) {
    let n =
        t.name == `Keyword` ? e.sliceString(t.from, t.to).toLowerCase() : null,
      o = null;
    if (!i) i = n == `from`;
    else if (n == `as` && a && v(t.nextSibling)) o = _(e, t.nextSibling);
    else if (n && je.has(n)) break;
    else a && v(t) && (o = _(e, t));
    (o && ((r ||= Object.create(null)), (r[o] = he(e, a))),
      (a = /Identifier$/.test(t.name) ? t : null));
  }
  return r;
}
function ve(e, t, n) {
  return n.map((n) => ({
    ...n,
    label: n.label[0] == e ? n.label : e + n.label + t,
    apply: void 0,
  }));
}
function b(e) {
  return e.self && typeof e.self.label == `string`;
}
function x(e, t, n, r) {
  return RegExp(`^[a-z_][a-z_\\d]*$`, r ? `i` : ``).test(e)
    ? { label: e, type: t }
    : { label: e, type: t, apply: n + e + S(n) };
}
function S(e) {
  return e === `[` ? `]` : e;
}
function ye(e, t, n, r, i, a) {
  let o = a?.spec.identifierQuotes?.[0] || `"`,
    s = new X(o, !!a?.spec.caseInsensitiveIdentifiers),
    c = i ? s.child(i) : null;
  return (
    s.addNamespace(e),
    t && (c || s).addCompletions(t),
    n && s.addCompletions(n),
    c && s.addCompletions(c.list),
    r && s.addCompletions((c || s).child(r).list),
    (e) => {
      let {
        parents: t,
        from: n,
        quoted: i,
        empty: a,
        aliases: o,
      } = ge(e.state, e.pos);
      if (a && !e.explicit) return null;
      o && t.length == 1 && (t = o[t[0]] || t);
      let l = s;
      for (let e of t) {
        for (; !l.children || !l.children[e]; )
          if (l == s && c) l = c;
          else if (l == c && r) l = l.child(r);
          else return null;
        let t = l.maybeChild(e);
        if (!t) return null;
        l = t;
      }
      let u = l.list;
      if (
        (l == s &&
          o &&
          (u = u.concat(
            Object.keys(o).map((e) => ({ label: e, type: `constant` })),
          )),
        i)
      ) {
        let t = i[0],
          r = S(t);
        return {
          from: n,
          to: e.state.sliceDoc(e.pos, e.pos + 1) == r ? e.pos + 1 : void 0,
          options: ve(t, r, u),
          validFor: Ne,
        };
      }
      return { from: n, options: u, validFor: Me };
    }
  );
}
function be(e) {
  return e == U ? `type` : e == H ? `keyword` : `variable`;
}
function xe(e, t, n) {
  let r = Object.keys(e).map((r) => n(t ? r.toUpperCase() : r, be(e[r])));
  return ie(
    [`QuotedIdentifier`, `String`, `LineComment`, `BlockComment`, `.`],
    ae(r),
  );
}
function Se(e, t) {
  return { label: e, type: t, boost: -1 };
}
function Ce(e, t = !1, n) {
  return xe(e.dialect.words, t, n || Se);
}
function we(e) {
  return e.schema
    ? ye(
        e.schema,
        e.tables,
        e.schemas,
        e.defaultTable,
        e.defaultSchema,
        e.dialect || Z,
      )
    : () => null;
}
function Te(e) {
  return e.schema
    ? (e.dialect || Z).language.data.of({ autocomplete: we(e) })
    : [];
}
function Ee(e = {}) {
  let t = e.dialect || Z;
  return new ee(t.language, [
    Te(e),
    t.language.data.of({
      autocomplete: Ce(t, e.upperCaseKeywords, e.keywordCompletion),
    }),
  ]);
}
var C,
  w,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  De,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  Oe,
  ke,
  G,
  K,
  q,
  J,
  Y,
  Ae,
  je,
  Me,
  Ne,
  X,
  Pe,
  Fe,
  Z,
  Q;
function $() {
  return ($ = e(() => {
    (l(),
      r(),
      i(),
      re(),
      (C = 36),
      (w = 1),
      (T = 2),
      (E = 3),
      (D = 4),
      (O = 5),
      (k = 6),
      (A = 7),
      (j = 8),
      (M = 9),
      (N = 10),
      (De = 11),
      (P = 12),
      (F = 13),
      (I = 14),
      (L = 15),
      (R = 16),
      (z = 17),
      (B = 18),
      (V = 19),
      (H = 20),
      (U = 21),
      (W = 22),
      (Oe = 23),
      (ke = 24),
      (G = ` 	\r
`),
      (K = `array binary bit boolean char character clob date decimal double float int integer interval large national nchar nclob numeric object precision real smallint time timestamp varchar varying `),
      (q = `absolute action add after all allocate alter and any are as asc assertion at authorization before begin between both breadth by call cascade cascaded case cast catalog check close collate collation column commit condition connect connection constraint constraints constructor continue corresponding count create cross cube current current_date current_default_transform_group current_transform_group_for_type current_path current_role current_time current_timestamp current_user cursor cycle data day deallocate declare default deferrable deferred delete depth deref desc describe descriptor deterministic diagnostics disconnect distinct do domain drop dynamic each else elseif end end-exec equals escape except exception exec execute exists exit external fetch first for foreign found from free full function general get global go goto grant group grouping handle having hold hour identity if immediate in indicator initially inner inout input insert intersect into is isolation join key language last lateral leading leave left level like limit local localtime localtimestamp locator loop map match method minute modifies module month names natural nesting new next no none not of old on only open option or order ordinality out outer output overlaps pad parameter partial path prepare preserve primary prior privileges procedure public read reads recursive redo ref references referencing relative release repeat resignal restrict result return returns revoke right role rollback rollup routine row rows savepoint schema scroll search second section select session session_user set sets signal similar size some space specific specifictype sql sqlexception sqlstate sqlwarning start state static system_user table temporary then timezone_hour timezone_minute to trailing transaction translation treat trigger under undo union unique unnest until update usage user using value values view when whenever where while with without work write year zone `),
      (J = {
        backslashEscapes: !1,
        hashComments: !1,
        spaceAfterDashes: !1,
        slashComments: !1,
        doubleQuotedStrings: !1,
        doubleDollarQuotedStrings: !1,
        unquotedBitLiterals: !1,
        treatBitsAsBytes: !1,
        charSetCasts: !1,
        plsqlQuotingMechanism: !1,
        operatorChars: `*+-%<>!=&|~^/`,
        specialVar: `?`,
        identifierQuotes: `"`,
        caseInsensitiveIdentifiers: !1,
        words: fe(q, K),
      }),
      (Y = me(J)),
      (Ae = o.deserialize({
        version: 14,
        states:
          "%vQ]QQOOO#wQRO'#DSO$OQQO'#CwO%eQQO'#CxO%lQQO'#CyO%sQQO'#CzOOQQ'#DS'#DSOOQQ'#C}'#C}O'UQRO'#C{OOQQ'#Cv'#CvOOQQ'#C|'#C|Q]QQOOQOQQOOO'`QQO'#DOO(xQRO,59cO)PQQO,59cO)UQQO'#DSOOQQ,59d,59dO)cQQO,59dOOQQ,59e,59eO)jQQO,59eOOQQ,59f,59fO)qQQO,59fOOQQ-E6{-E6{OOQQ,59b,59bOOQQ-E6z-E6zOOQQ,59j,59jOOQQ-E6|-E6|O+VQRO1G.}O+^QQO,59cOOQQ1G/O1G/OOOQQ1G/P1G/POOQQ1G/Q1G/QP+kQQO'#C}O+rQQO1G.}O)PQQO,59cO,PQQO'#Cw",
        stateData:
          ",[~OtOSPOSQOS~ORUOSUOTUOUUOVROXSOZTO]XO^QO_UO`UOaPObPOcPOdUOeUOfUOgUOhUO~O^]ORvXSvXTvXUvXVvXXvXZvX]vX_vX`vXavXbvXcvXdvXevXfvXgvXhvX~OsvX~P!jOa_Ob_Oc_O~ORUOSUOTUOUUOVROXSOZTO^tO_UO`UOa`Ob`Oc`OdUOeUOfUOgUOhUO~OWaO~P$ZOYcO~P$ZO[eO~P$ZORUOSUOTUOUUOVROXSOZTO^QO_UO`UOaPObPOcPOdUOeUOfUOgUOhUO~O]hOsoX~P%zOajObjOcjO~O^]ORkaSkaTkaUkaVkaXkaZka]ka_ka`kaakabkackadkaekafkagkahka~Oska~P'kO^]O~OWvXYvX[vX~P!jOWnO~P$ZOYoO~P$ZO[pO~P$ZO^]ORkiSkiTkiUkiVkiXkiZki]ki_ki`kiakibkickidkiekifkigkihki~Oski~P)xOWkaYka[ka~P'kO]hO~P$ZOWkiYki[ki~P)xOasObsOcsO~O",
        goto: "#hwPPPPPPPPPPPPPPPPPPPPPPPPPPx||||!Y!^!d!xPPP#[TYOZeUORSTWZbdfqT[OZQZORiZSWOZQbRQdSQfTZgWbdfqQ^PWk^lmrQl_Qm`RrseVORSTWZbdfq",
        nodeNames: `⚠ LineComment BlockComment String Number Bool Null ( ) { } [ ] ; . Operator Punctuation SpecialVar Identifier QuotedIdentifier Keyword Type Bits Bytes Builtin Script Statement CompositeIdentifier Parens Braces Brackets Statement`,
        maxTerm: 38,
        nodeProps: [[`isolate`, -4, 1, 2, 3, 19, ``]],
        skippedNodes: [0, 1, 2],
        repeatNodeCount: 3,
        tokenData: `RORO`,
        tokenizers: [0, Y],
        topRules: { Script: [0, 25] },
        tokenPrec: 0,
      })),
      (je = new Set(
        `where group having order union intersect except all distinct limit offset fetch for`.split(
          ` `,
        ),
      )),
      (Me = /^\w*$/),
      (Ne = /^[`'"\[]?\w*[`'"\]]?$/),
      (X = class e {
        constructor(e, t) {
          ((this.idQuote = e),
            (this.idCaseInsensitive = t),
            (this.list = []),
            (this.children = void 0));
        }
        child(t) {
          let n = (this.children ||= Object.create(null));
          return (
            n[t] ||
            (t &&
              !this.list.some((e) => e.label == t) &&
              this.list.push(
                x(t, `type`, this.idQuote, this.idCaseInsensitive),
              ),
            (n[t] = new e(this.idQuote, this.idCaseInsensitive)))
          );
        }
        maybeChild(e) {
          return this.children ? this.children[e] : null;
        }
        addCompletion(e) {
          let t = this.list.findIndex((t) => t.label == e.label);
          t > -1 ? (this.list[t] = e) : this.list.push(e);
        }
        addCompletions(e) {
          for (let t of e)
            this.addCompletion(
              typeof t == `string`
                ? x(t, `property`, this.idQuote, this.idCaseInsensitive)
                : t,
            );
        }
        addNamespace(e) {
          Array.isArray(e)
            ? this.addCompletions(e)
            : b(e)
              ? this.addNamespace(e.children)
              : this.addNamespaceObject(e);
        }
        addNamespaceObject(e) {
          for (let t of Object.keys(e)) {
            let n = e[t],
              r = null,
              i = t.replace(/\\?\./g, (e) => (e == `.` ? `\0` : e)).split(`\0`),
              a = this;
            b(n) && ((r = n.self), (n = n.children));
            for (let e = 0; e < i.length; e++)
              (r && e == i.length - 1 && a.addCompletion(r),
                (a = a.child(i[e].replace(/\\\./g, `.`))));
            a.addNamespace(n);
          }
        }
      }),
      (Pe = Ae.configure({
        props: [
          c.add({ Statement: u() }),
          ne.add({
            Statement(e, t) {
              return {
                from: Math.min(e.from + 100, t.doc.lineAt(e.from).to),
                to: e.to,
              };
            },
            BlockComment(e) {
              return { from: e.from + 2, to: e.to - 2 };
            },
          }),
          t({
            Keyword: n.keyword,
            Type: n.typeName,
            Builtin: n.standard(n.name),
            Bits: n.number,
            Bytes: n.string,
            Bool: n.bool,
            Null: n.null,
            Number: n.number,
            String: n.string,
            Identifier: n.name,
            QuotedIdentifier: n.special(n.string),
            SpecialVar: n.special(n.name),
            LineComment: n.lineComment,
            BlockComment: n.blockComment,
            Operator: n.operator,
            "Semi Punctuation": n.punctuation,
            "( )": n.paren,
            "{ }": n.brace,
            "[ ]": n.squareBracket,
          }),
        ],
      })),
      (Fe = class e {
        constructor(e, t, n) {
          ((this.dialect = e), (this.language = t), (this.spec = n));
        }
        get extension() {
          return this.language.extension;
        }
        configureLanguage(t, n) {
          return new e(this.dialect, this.language.configure(t, n), this.spec);
        }
        static define(t) {
          let n = pe(t, t.keywords, t.types, t.builtin),
            r = te.define({
              name: `sql`,
              parser: Pe.configure({ tokenizers: [{ from: Y, to: me(n) }] }),
              languageData: {
                commentTokens: {
                  line: `--`,
                  block: { open: `/*`, close: `*/` },
                },
                closeBrackets: { brackets: [`(`, `[`, `{`, `'`, `"`, "`"] },
              },
            });
          return new e(n, r, t);
        }
      }),
      (Z = Fe.define({})),
      q + ``,
      K + ``,
      (Q = `accessible algorithm analyze asensitive authors auto_increment autocommit avg avg_row_length binlog btree cache catalog_name chain change changed checkpoint checksum class_origin client_statistics coalesce code collations columns comment committed completion concurrent consistent contains contributors convert database databases day_hour day_microsecond day_minute day_second delay_key_write delayed delimiter des_key_file dev_pop dev_samp deviance directory disable discard distinctrow div dual dumpfile enable enclosed ends engine engines enum errors escaped even event events every explain extended fast field fields flush force found_rows fulltext grants handler hash high_priority hosts hour_microsecond hour_minute hour_second ignore ignore_server_ids import index index_statistics infile innodb insensitive insert_method install invoker iterate keys kill linear lines list load lock logs low_priority master master_heartbeat_period master_ssl_verify_server_cert masters max max_rows maxvalue message_text middleint migrate min min_rows minute_microsecond minute_second mod mode modify mutex mysql_errno no_write_to_binlog offline offset one online optimize optionally outfile pack_keys parser partition partitions password phase plugin plugins prev processlist profile profiles purge query quick range read_write rebuild recover regexp relaylog remove rename reorganize repair repeatable replace require resume rlike row_format rtree schedule schema_name schemas second_microsecond security sensitive separator serializable server share show slave slow snapshot soname spatial sql_big_result sql_buffer_result sql_cache sql_calc_found_rows sql_no_cache sql_small_result ssl starting starts std stddev stddev_pop stddev_samp storage straight_join subclass_origin sum suspend table_name table_statistics tables tablespace terminated triggers truncate uncommitted uninstall unlock upgrade use use_frm user_resources user_statistics utc_date utc_time utc_timestamp variables views warnings xa xor year_month zerofill`),
      K + ``,
      q + `` + Q,
      q + `` + Q,
      q + ``,
      K + ``,
      q + ``,
      K + ``,
      K + ``,
      q + ``,
      K + ``);
  }))();
}
$();
export { Ee as sql };
//# sourceMappingURL=dist-ac3998183fb3.js.map
