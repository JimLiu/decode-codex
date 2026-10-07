import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import "./app-shared-122c56612a72.js";
import { n as t, t as n } from "./core-e0ac85b4f9b8.js";
function r(e) {
  let t = n.newInstance();
  return (
    e && l(e),
    {
      highlight: r,
      highlightAuto: s,
      listLanguages: c,
      register: l,
      registerAlias: u,
      registered: d,
    }
  );
  function r(e, n, r) {
    let s = r || i,
      c = typeof s.prefix == `string` ? s.prefix : a;
    if (!t.getLanguage(e))
      throw Error("Unknown language: `" + e + "` is not registered");
    t.configure({ __emitter: o, classPrefix: c });
    let l = t.highlight(n, { ignoreIllegals: !0, language: e });
    if (l.errorRaised)
      throw Error("Could not highlight with `Highlight.js`", {
        cause: l.errorRaised,
      });
    let u = l._emitter.root,
      d = u.data;
    return ((d.language = l.language), (d.relevance = l.relevance), u);
  }
  function s(e, n) {
    let a = (n || i).subset || c(),
      o = -1,
      s = 0,
      l;
    for (; ++o < a.length; ) {
      let i = a[o];
      if (!t.getLanguage(i)) continue;
      let c = r(i, e, n);
      c.data &&
        c.data.relevance !== void 0 &&
        c.data.relevance > s &&
        ((s = c.data.relevance), (l = c));
    }
    return (
      l || {
        type: `root`,
        children: [],
        data: { language: void 0, relevance: s },
      }
    );
  }
  function c() {
    return t.listLanguages();
  }
  function l(e, n) {
    if (typeof e == `string`) t.registerLanguage(e, n);
    else {
      let n;
      for (n in e) Object.hasOwn(e, n) && t.registerLanguage(n, e[n]);
    }
  }
  function u(e, n) {
    if (typeof e == `string`)
      t.registerAliases(typeof n == `string` ? n : [...n], { languageName: e });
    else {
      let n;
      for (n in e)
        if (Object.hasOwn(e, n)) {
          let r = e[n];
          t.registerAliases(typeof r == `string` ? r : [...r], {
            languageName: n,
          });
        }
    }
  }
  function d(e) {
    return !!t.getLanguage(e);
  }
}
var i, a, o;
function s() {
  return (s = e(() => {
    (t(),
      (i = {}),
      (a = `hljs-`),
      (o = class {
        constructor(e) {
          ((this.options = e),
            (this.root = {
              type: `root`,
              children: [],
              data: { language: void 0, relevance: 0 },
            }),
            (this.stack = [this.root]));
        }
        addText(e) {
          if (e === ``) return;
          let t = this.stack[this.stack.length - 1],
            n = t.children[t.children.length - 1];
          n && n.type === `text`
            ? (n.value += e)
            : t.children.push({ type: `text`, value: e });
        }
        startScope(e) {
          this.openNode(String(e));
        }
        endScope() {
          this.closeNode();
        }
        __addSublanguage(e, t) {
          let n = this.stack[this.stack.length - 1],
            r = e.root.children;
          t
            ? n.children.push({
                type: `element`,
                tagName: `span`,
                properties: { className: [t] },
                children: r,
              })
            : n.children.push(...r);
        }
        openNode(e) {
          let t = this,
            n = e.split(`.`).map(function (e, n) {
              return n ? e + `_`.repeat(n) : t.options.classPrefix + e;
            }),
            r = this.stack[this.stack.length - 1],
            i = {
              type: `element`,
              tagName: `span`,
              properties: { className: n },
              children: [],
            };
          (r.children.push(i), this.stack.push(i));
        }
        closeNode() {
          this.stack.pop();
        }
        finalize() {}
        toHTML() {
          return ``;
        }
      }));
  }))();
}
function c() {
  return (c = e(() => {
    s();
  }))();
}
c();
export { r as createLowlight };
//# sourceMappingURL=lowlight-d6269ead83d7.js.map
