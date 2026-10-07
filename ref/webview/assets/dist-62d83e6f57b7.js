import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { g as t, i as n, o as r, r as i } from "./dist-c49309ceeb35.js";
import { a, n as o, r as s, t as ee } from "./dist-ad7e2bb8433e.js";
import {
  S as te,
  T as ne,
  g as re,
  m as c,
  o as ie,
  r as ae,
  v as oe,
} from "./dist-83074df72a1b.js";
function l(e, t) {
  for (let n = 0, r = t - e.pos - 1; ; r--, n++) {
    let t = e.peek(r);
    if (d(t) || t == -1) return n;
  }
}
function u(e) {
  return e == 32 || e == 9;
}
function d(e) {
  return e == 10 || e == 13;
}
function f(e) {
  return u(e) || d(e);
}
function p(e) {
  return e < 0 || f(e);
}
function m(e, t, n = 0) {
  return (
    e.peek(n) == t &&
    e.peek(n + 1) == t &&
    e.peek(n + 2) == t &&
    p(e.peek(n + 3))
  );
}
function se(e) {
  return (
    e > 32 &&
    e < 127 &&
    e != 34 &&
    e != 37 &&
    e != 44 &&
    e != 60 &&
    e != 62 &&
    e != 92 &&
    e != 94 &&
    e != 96 &&
    e != 123 &&
    e != 124 &&
    e != 125
  );
}
function h(e) {
  return (e >= 48 && e <= 57) || (e >= 97 && e <= 102) || (e >= 65 && e <= 70);
}
function g(e, t) {
  return e.next == 37
    ? (e.advance(), h(e.next) && e.advance(), h(e.next) && e.advance(), !0)
    : se(e.next) || (t && e.next == 44)
      ? (e.advance(), !0)
      : !1;
}
function _(e) {
  if ((e.advance(), e.next == 60)) {
    for (e.advance(); ; )
      if (!g(e, !0)) {
        e.next == 62 && e.advance();
        break;
      }
  } else for (; g(e, !1); );
}
function v(e) {
  for (e.advance(); !p(e.next) && b(e.next) != `f`; ) e.advance();
}
function y(e, t) {
  let n = e.next,
    r = !1,
    i = e.pos;
  for (e.advance(); ; ) {
    let a = e.next;
    if (a < 0) break;
    if ((e.advance(), a == n)) {
      if (a == 39) {
        if (e.next == 39) e.advance();
        else break;
      } else break;
    } else if (a == 92 && n == 34) e.next >= 0 && e.advance();
    else if (d(a)) {
      if (t) return !1;
      r = !0;
    } else if (t && e.pos >= i + 1024) return !1;
  }
  return !r;
}
function ce(e) {
  for (let t = [], n = e.pos + 1024; ; )
    if (e.next == 91 || e.next == 123) (t.push(e.next), e.advance());
    else if (e.next == 39 || e.next == 34) {
      if (!y(e, !0)) return !1;
    } else if (e.next == 93 || e.next == 125) {
      if (t[t.length - 1] != e.next - 2) return !1;
      if ((t.pop(), e.advance(), !t.length)) return !0;
    } else if (e.next < 0 || e.pos > n || d(e.next)) return !1;
    else e.advance();
}
function b(e) {
  return e < 33 ? `u` : e > 125 ? `s` : de[e - 33];
}
function x(e, t) {
  let n = b(e);
  return n != `u` && !(t && n == `f`);
}
function S(e, t, n, r) {
  if (
    b(e.next) == `s` ||
    ((e.next == 63 || e.next == 58 || e.next == 45) && x(e.peek(1), n))
  )
    e.advance();
  else return !1;
  let i = e.pos;
  for (;;) {
    let a = e.next,
      o = 0,
      s = r + 1;
    for (; f(a); ) {
      if (d(a)) {
        if (t) return !1;
        s = 0;
      } else s++;
      a = e.peek(++o);
    }
    if (
      !(
        a >= 0 &&
        (a == 58
          ? x(e.peek(o + 1), n)
          : a == 35
            ? e.peek(o - 1) != 32
            : x(a, n))
      ) ||
      (!n && s <= r) ||
      (s == 0 && !n && (m(e, 45, o) || m(e, 46, o)))
    )
      break;
    if (t && b(a) == `f`) return !1;
    for (let t = o; t >= 0; t--) e.advance();
    if (t && e.pos > i + 1024) return !1;
  }
  return !0;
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
  P,
  F,
  I,
  L,
  R,
  z,
  le,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  ue,
  Q,
  de,
  fe,
  pe,
  me,
  he;
function ge() {
  return (ge = e(() => {
    (a(),
      i(),
      (C = 63),
      (w = 64),
      (T = 1),
      (E = 2),
      (D = 3),
      (O = 4),
      (k = 5),
      (A = 6),
      (j = 7),
      (M = 65),
      (N = 66),
      (P = 8),
      (F = 9),
      (I = 10),
      (L = 11),
      (R = 12),
      (z = 13),
      (le = 19),
      (B = 20),
      (V = 29),
      (H = 33),
      (U = 34),
      (W = 47),
      (G = 0),
      (K = 1),
      (q = 2),
      (J = 3),
      (Y = 4),
      (X = class {
        constructor(e, t, n) {
          ((this.parent = e),
            (this.depth = t),
            (this.type = n),
            (this.hash = (e ? (e.hash + e.hash) << 8 : 0) + t + (t << 4) + n));
        }
      }),
      (X.top = new X(null, -1, G)),
      (Z = new ee({
        start: X.top,
        reduce(e, t) {
          return e.type == J && (t == B || t == U) ? e.parent : e;
        },
        shift(e, t, n, r) {
          if (t == D) return new X(e, l(r, r.pos), K);
          if (t == M || t == k) return new X(e, l(r, r.pos), q);
          if (t == C) return e.parent;
          if (t == le || t == H) return new X(e, 0, J);
          if (t == z && e.type == Y) return e.parent;
          if (t == W) {
            let t = /[1-9]/.exec(r.read(r.pos, n.pos));
            if (t) return new X(e, e.depth + +t[0], Y);
          }
          return e;
        },
        hash(e) {
          return e.hash;
        },
      })),
      (ue = new o(
        (e, t) => {
          if (e.next == -1 && t.canShift(w)) return e.acceptToken(w);
          let n = e.peek(-1);
          if ((d(n) || n < 0) && t.context.type != J) {
            if (m(e, 45)) {
              if (t.canShift(C)) e.acceptToken(C);
              else return e.acceptToken(T, 3);
            }
            if (m(e, 46)) {
              if (t.canShift(C)) e.acceptToken(C);
              else return e.acceptToken(E, 3);
            }
            let n = 0;
            for (; e.next == 32; ) (n++, e.advance());
            (n < t.context.depth ||
              (n == t.context.depth &&
                t.context.type == K &&
                (e.next != 45 || !p(e.peek(1))))) &&
              e.next != -1 &&
              !d(e.next) &&
              e.next != 35 &&
              e.acceptToken(C, -n);
          }
        },
        { contextual: !0 },
      )),
      (Q = new o(
        (e, t) => {
          if (t.context.type == J) {
            e.next == 63 && (e.advance(), p(e.next) && e.acceptToken(j));
            return;
          }
          if (e.next == 45)
            (e.advance(),
              p(e.next) &&
                e.acceptToken(
                  t.context.type == K && t.context.depth == l(e, e.pos - 1)
                    ? O
                    : D,
                ));
          else if (e.next == 63)
            (e.advance(),
              p(e.next) &&
                e.acceptToken(
                  t.context.type == q && t.context.depth == l(e, e.pos - 1)
                    ? A
                    : k,
                ));
          else {
            let n = e.pos;
            for (;;)
              if (u(e.next)) {
                if (e.pos == n) return;
                e.advance();
              } else if (e.next == 33) _(e);
              else if (e.next == 38) v(e);
              else if (e.next == 42) {
                v(e);
                break;
              } else if (e.next == 39 || e.next == 34) {
                if (y(e, !0)) break;
                return;
              } else if (e.next == 91 || e.next == 123) {
                if (!ce(e)) return;
                break;
              } else {
                S(e, !0, !1, 0);
                break;
              }
            for (; u(e.next); ) e.advance();
            if (e.next == 58) {
              if (e.pos == n && t.canShift(V)) return;
              p(e.peek(1)) &&
                e.acceptTokenTo(
                  t.context.type == q && t.context.depth == l(e, n) ? N : M,
                  n,
                );
            }
          }
        },
        { contextual: !0 },
      )),
      (de = `iiisiiissisfissssssssssssisssiiissssssssssssssssssssssssssfsfssissssssssssssssssssssssssssfif`),
      (fe = new o((e, t) => {
        if (e.next == 33) (_(e), e.acceptToken(R));
        else if (e.next == 38 || e.next == 42) {
          let t = e.next == 38 ? I : L;
          (v(e), e.acceptToken(t));
        } else
          e.next == 39 || e.next == 34
            ? (y(e, !1), e.acceptToken(F))
            : S(e, !1, t.context.type == J, t.context.depth) &&
              e.acceptToken(P);
      })),
      (pe = new o((e, t) => {
        let n = t.context.type == Y ? t.context.depth : -1,
          r = e.pos;
        scan: for (;;) {
          let i = 0,
            a = e.next;
          for (; a == 32; ) a = e.peek(++i);
          if (
            (!i && (m(e, 45, i) || m(e, 46, i))) ||
            (!d(a) && (n < 0 && (n = Math.max(t.context.depth + 1, i)), i < n))
          )
            break;
          for (;;) {
            if (e.next < 0) break scan;
            let t = d(e.next);
            if ((e.advance(), t)) continue scan;
            r = e.pos;
          }
        }
        e.acceptTokenTo(z, r);
      })),
      (me = n({
        DirectiveName: r.keyword,
        DirectiveContent: r.attributeValue,
        "DirectiveEnd DocEnd": r.meta,
        QuotedLiteral: r.string,
        BlockLiteralHeader: r.special(r.string),
        BlockLiteralContent: r.content,
        Literal: r.content,
        "Key/Literal Key/QuotedLiteral": r.definition(r.propertyName),
        "Anchor Alias": r.labelName,
        Tag: r.typeName,
        Comment: r.lineComment,
        ": , -": r.separator,
        "?": r.punctuation,
        "[ ]": r.squareBracket,
        "{ }": r.brace,
      })),
      (he = s.deserialize({
        version: 14,
        states:
          "5lQ!ZQgOOO#PQfO'#CpO#uQfO'#DOOOQR'#Dv'#DvO$qQgO'#DRO%gQdO'#DUO%nQgO'#DUO&ROaO'#D[OOQR'#Du'#DuO&{QgO'#D^O'rQgO'#D`OOQR'#Dt'#DtO(iOqO'#DbOOQP'#Dj'#DjO(zQaO'#CmO)YQgO'#CmOOQP'#Cm'#CmQ)jQaOOQ)uQgOOQ]QgOOO*PQdO'#CrO*nQdO'#CtOOQO'#Dw'#DwO+]Q`O'#CxO+hQdO'#CwO+rQ`O'#CwOOQO'#Cv'#CvO+wQdO'#CvOOQO'#Cq'#CqO,UQ`O,59[O,^QfO,59[OOQR,59[,59[OOQO'#Cx'#CxO,eQ`O'#DPO,pQdO'#DPOOQO'#Dx'#DxO,zQdO'#DxO-XQ`O,59jO-aQfO,59jOOQR,59j,59jOOQR'#DS'#DSO-hQcO,59mO-sQgO'#DVO.TQ`O'#DVO.YQcO,59pOOQR'#DX'#DXO#|QfO'#DWO.hQcO'#DWOOQR,59v,59vO.yOWO,59vO/OOaO,59vO/WOaO,59vO/cQgO'#D_OOQR,59x,59xO0VQgO'#DaOOQR,59z,59zOOQP,59|,59|O0yOaO,59|O1ROaO,59|O1aOqO,59|OOQP-E7h-E7hO1oQgO,59XOOQP,59X,59XO2PQaO'#DeO2_QgO'#DeO2oQgO'#DkOOQP'#Dk'#DkQ)jQaOOO3PQdO'#CsOOQO,59^,59^O3kQdO'#CuOOQO,59`,59`OOQO,59c,59cO4VQdO,59cO4aQdO'#CzO4kQ`O'#CzOOQO,59b,59bOOQU,5:Q,5:QOOQR1G.v1G.vO4pQ`O1G.vOOQU-E7d-E7dO4xQdO,59kOOQO,59k,59kO5SQdO'#DQO5^Q`O'#DQOOQO,5:d,5:dOOQU,5:R,5:ROOQR1G/U1G/UO5cQ`O1G/UOOQU-E7e-E7eO5kQgO'#DhO5xQcO1G/XOOQR1G/X1G/XOOQR,59q,59qO6TQgO,59qO6eQdO'#DiO6lQgO'#DiO7PQcO1G/[OOQR1G/[1G/[OOQR,59r,59rO#|QfO,59rOOQR1G/b1G/bO7_OWO1G/bO7dOaO1G/bOOQR,59y,59yOOQR,59{,59{OOQP1G/h1G/hO7lOaO1G/hO7tOaO1G/hO8POaO1G/hOOQP1G.s1G.sO8_QgO,5:POOQP,5:P,5:POOQP,5:V,5:VOOQP-E7i-E7iOOQO,59_,59_OOQO,59a,59aOOQO1G.}1G.}OOQO,59f,59fO8oQdO,59fOOQR7+$b7+$bP,XQ`O'#DfOOQO1G/V1G/VOOQO,59l,59lO8yQdO,59lOOQR7+$p7+$pP9TQ`O'#DgOOQR'#DT'#DTOOQR,5:S,5:SOOQR-E7f-E7fOOQR7+$s7+$sOOQR1G/]1G/]O9YQgO'#DYO9jQ`O'#DYOOQR,5:T,5:TO#|QfO'#DZO9oQcO'#DZOOQR-E7g-E7gOOQR7+$v7+$vOOQR1G/^1G/^OOQR7+$|7+$|O:QOWO7+$|OOQP7+%S7+%SO:VOaO7+%SO:_OaO7+%SOOQP1G/k1G/kOOQO1G/Q1G/QOOQO1G/W1G/WOOQR,59t,59tO:jQgO,59tOOQR,59u,59uO#|QfO,59uOOQR<<Hh<<HhOOQP<<Hn<<HnO:zOaO<<HnOOQR1G/`1G/`OOQR1G/a1G/aOOQPAN>YAN>Y",
        stateData:
          ";S~O!fOS!gOS^OS~OP_OQbORSOTUOWROXROYYOZZO[XOcPOqQO!PVO!V[O!cTO~O`cO~P]OVkOWROXROYeOZfO[dOcPOmhOqQO~OboO~P!bOVtOWROXROYeOZfO[dOcPOmrOqQO~OpwO~P#WORSOTUOWROXROYYOZZO[XOcPOqQO!PVO!cTO~OSvP!avP!bvP~P#|OWROXROYeOZfO[dOcPOqQO~OmzO~P%OOm!OOUzP!azP!bzP!dzP~P#|O^!SO!b!QO!f!TO!g!RO~ORSOTUOWROXROcPOqQO!PVO!cTO~OY!UOP!QXQ!QX!V!QX!`!QXS!QX!a!QX!b!QXU!QXm!QX!d!QX~P&aO[!WOP!SXQ!SX!V!SX!`!SXS!SX!a!SX!b!SXU!SXm!SX!d!SX~P&aO^!ZO!W![O!b!YO!f!]O!g!YO~OP!_O!V[OQaX!`aX~OPaXQaX!VaX!`aX~P#|OP!bOQ!cO!V[O~OP_O!V[O~P#|OWROXROY!fOcPOqQObfXmfXofXpfX~OWROXRO[!hOcPOqQObhXmhXohXphX~ObeXmlXoeX~ObkXokX~P%OOm!kO~Om!lObnPonP~P%OOb!pOo!oO~Ob!pO~P!bOm!sOosXpsX~OosXpsX~P%OOm!uOotPptP~P%OOo!xOp!yO~Op!yO~P#WOS!|O!a#OO!b#OO~OUyX!ayX!byX!dyX~P#|Om#QO~OU#SO!a#UO!b#UO!d#RO~Om#WOUzX!azX!bzX!dzX~O]#XO~O!b#XO!g#YO~O^#ZO!b#XO!g#YO~OP!RXQ!RX!V!RX!`!RXS!RX!a!RX!b!RXU!RXm!RX!d!RX~P&aOP!TXQ!TX!V!TX!`!TXS!TX!a!TX!b!TXU!TXm!TX!d!TX~P&aO!b#^O!g#^O~O^#_O!b#^O!f#`O!g#^O~O^#_O!W#aO!b#^O!g#^O~OPaaQaa!Vaa!`aa~P#|OP#cO!V[OQ!XX!`!XX~OP!XXQ!XX!V!XX!`!XX~P#|OP_O!V[OQ!_X!`!_X~P#|OWROXROcPOqQObgXmgXogXpgX~OWROXROcPOqQObiXmiXoiXpiX~Obkaoka~P%OObnXonX~P%OOm#kO~Ob#lOo!oO~Oosapsa~P%OOotXptX~P%OOm#pO~Oo!xOp#qO~OSwP!awP!bwP~P#|OS!|O!a#vO!b#vO~OUya!aya!bya!dya~P#|Om#xO~P%OOm#{OU}P!a}P!b}P!d}P~P#|OU#SO!a$OO!b$OO!d#RO~O]$QO~O!b$QO!g$RO~O!b$SO!g$SO~O^$TO!b$SO!g$SO~O^$TO!b$SO!f$UO!g$SO~OP!XaQ!Xa!V!Xa!`!Xa~P#|Obnaona~P%OOotapta~P%OOo!xO~OU|X!a|X!b|X!d|X~P#|Om$ZO~Om$]OU}X!a}X!b}X!d}X~O]$^O~O!b$_O!g$_O~O^$`O!b$_O!g$_O~OU|a!a|a!b|a!d|a~P#|O!b$cO!g$cO~O",
        goto: ",]!mPPPPPPPPPPPPPPPPP!nPP!v#v#|$`#|$c$f$j$nP%VPPP!v%Y%^%a%{&O%a&R&U&X&_&b%aP&e&{&e'O'RPP']'a'g'm's'y(XPPPPPPPP(_)e*X+c,VUaObcR#e!c!{ROPQSTUXY_bcdehknrtvz!O!U!W!_!b!c!f!h!k!l!s!u!|#Q#R#S#W#c#k#p#x#{$Z$]QmPR!qnqfPQThknrtv!k!l!s!u#R#k#pR!gdR!ieTlPnTjPnSiPnSqQvQ{TQ!mkQ!trQ!vtR#y#RR!nkTsQvR!wt!RWOSUXY_bcz!O!U!W!_!b!c!|#Q#S#W#c#x#{$Z$]RySR#t!|R|TR|UQ!PUR#|#SR#z#RR#z#SyZOSU_bcz!O!_!b!c!|#Q#S#W#c#x#{$Z$]R!VXR!XYa]O^abc!a!c!eT!da!eQnPR!rnQvQR!{vQ!}yR#u!}Q#T|R#}#TW^Obc!cS!^^!aT!aa!eQ!eaR#f!eW`Obc!cQxSS}U#SQ!`_Q#PzQ#V!OQ#b!_Q#d!bQ#s!|Q#w#QQ$P#WQ$V#cQ$Y#xQ$[#{Q$a$ZR$b$]xZOSU_bcz!O!_!b!c!|#Q#S#W#c#x#{$Z$]Q!VXQ!XYQ#[!UR#]!W!QWOSUXY_bcz!O!U!W!_!b!c!|#Q#S#W#c#x#{$Z$]pfPQThknrtv!k!l!s!u#R#k#pQ!gdQ!ieQ#g!fR#h!hSgPn^pQTkrtv#RQ!jhQ#i!kQ#j!lQ#n!sQ#o!uQ$W#kR$X#pQuQR!zv",
        nodeNames: `⚠ DirectiveEnd DocEnd - - ? ? ? Literal QuotedLiteral Anchor Alias Tag BlockLiteralContent Comment Stream BOM Document ] [ FlowSequence Item Tagged Anchored Anchored Tagged FlowMapping Pair Key : Pair , } { FlowMapping Pair Pair BlockSequence Item Item BlockMapping Pair Pair Key Pair Pair BlockLiteral BlockLiteralHeader Tagged Anchored Anchored Tagged Directive DirectiveName DirectiveContent Document`,
        maxTerm: 74,
        context: Z,
        nodeProps: [
          [`isolate`, -3, 8, 9, 14, ``],
          [`openedBy`, 18, `[`, 32, `{`],
          [`closedBy`, 19, `]`, 33, `}`],
        ],
        propSources: [me],
        skippedNodes: [0],
        repeatNodeCount: 6,
        tokenData:
          "-Y~RnOX#PXY$QYZ$]Z]#P]^$]^p#Ppq$Qqs#Pst$btu#Puv$yv|#P|}&e}![#P![!]'O!]!`#P!`!a'i!a!}#P!}#O*g#O#P#P#P#Q+Q#Q#o#P#o#p+k#p#q'i#q#r,U#r;'S#P;'S;=`#z<%l?HT#P?HT?HU,o?HUO#PQ#UU!WQOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PQ#kTOY#PZs#Pt;'S#P;'S;=`#z<%lO#PQ#}P;=`<%l#P~$VQ!f~XY$Qpq$Q~$bO!g~~$gS^~OY$bZ;'S$b;'S;=`$s<%lO$b~$vP;=`<%l$bR%OX!WQOX%kXY#PZ]%k]^#P^p%kpq#hq;'S%k;'S;=`&_<%lO%kR%rX!WQ!VPOX%kXY#PZ]%k]^#P^p%kpq#hq;'S%k;'S;=`&_<%lO%kR&bP;=`<%l%kR&lUoP!WQOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PR'VUmP!WQOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PR'p[!PP!WQOY#PZp#Ppq#hq{#P{|(f|}#P}!O(f!O!R#P!R![)p![;'S#P;'S;=`#z<%lO#PR(mW!PP!WQOY#PZp#Ppq#hq!R#P!R![)V![;'S#P;'S;=`#z<%lO#PR)^U!PP!WQOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PR)wY!PP!WQOY#PZp#Ppq#hq{#P{|)V|}#P}!O)V!O;'S#P;'S;=`#z<%lO#PR*nUcP!WQOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PR+XUbP!WQOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PR+rUqP!WQOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PR,]UpP!WQOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PR,vU`P!WQOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#P",
        tokenizers: [ue, Q, fe, pe, 0, 1],
        topRules: { Stream: [0, 15] },
        tokenPrec: 0,
      })));
  }))();
}
function _e() {
  return new ie(ve);
}
var ve;
function $() {
  return ($ = e(() => {
    (ge(),
      ne(),
      t(),
      i(),
      a(),
      (ve = ae.define({
        name: `yaml`,
        parser: he.configure({
          props: [
            te.add({
              Stream: (e) => {
                for (
                  let t = e.node.resolve(e.pos, -1);
                  t && t.to >= e.pos;
                  t = t.parent
                ) {
                  if (t.name == `BlockLiteralContent` && t.from < t.to)
                    return e.baseIndentFor(t);
                  if (t.name == `BlockLiteral`)
                    return e.baseIndentFor(t) + e.unit;
                  if (t.name == `BlockSequence` || t.name == `BlockMapping`)
                    return e.column(t.firstChild.from, 1);
                  if (t.name == `QuotedLiteral`) return null;
                  if (t.name == `Literal`) {
                    let n = e.column(t.from, 1);
                    if (n == e.lineIndent(t.from, 1)) return n;
                    if (t.to > e.pos) return null;
                  }
                }
                return null;
              },
              FlowMapping: c({ closing: `}` }),
              FlowSequence: c({ closing: `]` }),
            }),
            oe.add({
              "FlowMapping FlowSequence": re,
              "Item Pair BlockLiteral": (e, t) => ({
                from: t.doc.lineAt(e.from).to,
                to: e.to,
              }),
            }),
          ],
        }),
        languageData: {
          commentTokens: { line: `#` },
          indentOnInput: /^\s*[\]\}]$/,
        },
      })),
      r.meta);
  }))();
}
$();
export { _e as yaml };
//# sourceMappingURL=dist-62d83e6f57b7.js.map
