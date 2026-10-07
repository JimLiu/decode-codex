import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { i as t, o as n, r } from "./dist-c49309ceeb35.js";
import { a as i, r as a } from "./dist-ad7e2bb8433e.js";
import {
  S as o,
  T as s,
  d as c,
  g as l,
  o as u,
  r as d,
  v as f,
} from "./dist-83074df72a1b.js";
var p, m;
function h() {
  return (h = e(() => {
    (i(),
      r(),
      (p = t({
        String: n.string,
        Number: n.number,
        "True False": n.bool,
        PropertyName: n.propertyName,
        Null: n.null,
        ", :": n.separator,
        "[ ]": n.squareBracket,
        "{ }": n.brace,
      })),
      (m = a.deserialize({
        version: 14,
        states:
          "$bOVQPOOOOQO'#Cb'#CbOnQPO'#CeOvQPO'#ClOOQO'#Cr'#CrQOQPOOOOQO'#Cg'#CgO}QPO'#CfO!SQPO'#CtOOQO,59P,59PO![QPO,59PO!aQPO'#CuOOQO,59W,59WO!iQPO,59WOVQPO,59QOqQPO'#CmO!nQPO,59`OOQO1G.k1G.kOVQPO'#CnO!vQPO,59aOOQO1G.r1G.rOOQO1G.l1G.lOOQO,59X,59XOOQO-E6k-E6kOOQO,59Y,59YOOQO-E6l-E6l",
        stateData: `#O~OeOS~OQSORSOSSOTSOWQO_ROgPO~OVXOgUO~O^[O~PVO[^O~O]_OVhX~OVaO~O]bO^iX~O^dO~O]_OVha~O]bO^ia~O`,
        goto: "!kjPPPPPPkPPkqwPPPPk{!RPPP!XP!e!hXSOR^bQWQRf_TVQ_Q`WRg`QcZRicQTOQZRQe^RhbRYQR]R",
        nodeNames: `⚠ JsonText True False Null Number String } { Object Property PropertyName : , ] [ Array`,
        maxTerm: 25,
        nodeProps: [
          [`isolate`, -2, 6, 11, ``],
          [`openedBy`, 7, `{`, 14, `[`],
          [`closedBy`, 8, `}`, 15, `]`],
        ],
        propSources: [p],
        skippedNodes: [0],
        repeatNodeCount: 2,
        tokenData:
          "(|~RaXY!WYZ!W]^!Wpq!Wrs!]|}$u}!O$z!Q!R%T!R![&c![!]&t!}#O&y#P#Q'O#Y#Z'T#b#c'r#h#i(Z#o#p(r#q#r(w~!]Oe~~!`Wpq!]qr!]rs!xs#O!]#O#P!}#P;'S!];'S;=`$o<%lO!]~!}Og~~#QXrs!]!P!Q!]#O#P!]#U#V!]#Y#Z!]#b#c!]#f#g!]#h#i!]#i#j#m~#pR!Q![#y!c!i#y#T#Z#y~#|R!Q![$V!c!i$V#T#Z$V~$YR!Q![$c!c!i$c#T#Z$c~$fR!Q![!]!c!i!]#T#Z!]~$rP;=`<%l!]~$zO]~~$}Q!Q!R%T!R![&c~%YRT~!O!P%c!g!h%w#X#Y%w~%fP!Q![%i~%nRT~!Q![%i!g!h%w#X#Y%w~%zR{|&T}!O&T!Q![&Z~&WP!Q![&Z~&`PT~!Q![&Z~&hST~!O!P%c!Q![&c!g!h%w#X#Y%w~&yO[~~'OO_~~'TO^~~'WP#T#U'Z~'^P#`#a'a~'dP#g#h'g~'jP#X#Y'm~'rOR~~'uP#i#j'x~'{P#`#a(O~(RP#`#a(U~(ZOS~~(^P#f#g(a~(dP#i#j(g~(jP#X#Y(m~(rOQ~~(wOW~~(|OV~",
        tokenizers: [0],
        topRules: { JsonText: [0, 1] },
        tokenPrec: 0,
      })));
  }))();
}
function g() {
  return new u(_);
}
var _;
function v() {
  return (v = e(() => {
    (h(),
      s(),
      (_ = d.define({
        name: `json`,
        parser: m.configure({
          props: [
            o.add({
              Object: c({ except: /^\s*\}/ }),
              Array: c({ except: /^\s*\]/ }),
            }),
            f.add({ "Object Array": l }),
          ],
        }),
        languageData: {
          closeBrackets: { brackets: [`[`, `{`, `"`] },
          indentOnInput: /^\s*[\}\]]$/,
        },
      })));
  }))();
}
export { g as n, _ as r, v as t };
//# sourceMappingURL=dist-38dcc2451bea.js.map
