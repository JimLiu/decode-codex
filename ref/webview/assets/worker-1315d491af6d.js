var e = Object.defineProperty,
  t = (t, n) => {
    let r = {};
    for (var i in t) e(r, i, { get: t[i], enumerable: !0 });
    return (n || e(r, Symbol.toStringTag, { value: `Module` }), r);
  },
  n = class extends Error {
    constructor(e) {
      (super(e), (this.name = `ShikiError`));
    }
  };
function r(e) {
  return i(e);
}
function i(e) {
  return Array.isArray(e)
    ? a(e)
    : e instanceof RegExp
      ? e
      : typeof e == `object`
        ? o(e)
        : e;
}
function a(e) {
  let t = [];
  for (let n = 0, r = e.length; n < r; n++) t[n] = i(e[n]);
  return t;
}
function o(e) {
  let t = {};
  for (let n in e) t[n] = i(e[n]);
  return t;
}
function s(e, ...t) {
  return (
    t.forEach((t) => {
      for (let n in t) e[n] = t[n];
    }),
    e
  );
}
function c(e) {
  let t = ~e.lastIndexOf(`/`) || ~e.lastIndexOf(`\\`);
  return t === 0
    ? e
    : ~t === e.length - 1
      ? c(e.substring(0, e.length - 1))
      : e.substr(~t + 1);
}
var l = /\$(\d+)|\${(\d+):\/(downcase|upcase)}/g,
  u = class {
    static hasCaptures(e) {
      return e !== null && ((l.lastIndex = 0), l.test(e));
    }
    static replaceCaptures(e, t, n) {
      return e.replace(l, (e, r, i, a) => {
        let o = n[parseInt(r || i, 10)];
        if (o) {
          let e = t.substring(o.start, o.end);
          for (; e[0] === `.`; ) e = e.substring(1);
          switch (a) {
            case `downcase`:
              return e.toLowerCase();
            case `upcase`:
              return e.toUpperCase();
            default:
              return e;
          }
        } else return e;
      });
    }
  };
function d(e, t) {
  return e < t ? -1 : +(e > t);
}
function f(e, t) {
  if (e === null && t === null) return 0;
  if (!e) return -1;
  if (!t) return 1;
  let n = e.length,
    r = t.length;
  if (n === r) {
    for (let r = 0; r < n; r++) {
      let n = d(e[r], t[r]);
      if (n !== 0) return n;
    }
    return 0;
  }
  return n - r;
}
function p(e) {
  return !!(
    /^#[0-9a-f]{6}$/i.test(e) ||
    /^#[0-9a-f]{8}$/i.test(e) ||
    /^#[0-9a-f]{3}$/i.test(e) ||
    /^#[0-9a-f]{4}$/i.test(e)
  );
}
function m(e) {
  return e.replace(/[\-\\\{\}\*\+\?\|\^\$\.\,\[\]\(\)\#\s]/g, `\\$&`);
}
var h = class {
    constructor(e) {
      this.fn = e;
    }
    cache = new Map();
    get(e) {
      if (this.cache.has(e)) return this.cache.get(e);
      let t = this.fn(e);
      return (this.cache.set(e, t), t);
    }
  },
  g = class {
    constructor(e, t, n) {
      ((this._colorMap = e), (this._defaults = t), (this._root = n));
    }
    static createFromRawTheme(e, t) {
      return this.createFromParsedTheme(x(e), t);
    }
    static createFromParsedTheme(e, t) {
      return ee(e, t);
    }
    _cachedMatchRoot = new h((e) => this._root.match(e));
    getColorMap() {
      return this._colorMap.getColorMap();
    }
    getDefaults() {
      return this._defaults;
    }
    match(e) {
      if (e === null) return this._defaults;
      let t = e.scopeName,
        n = this._cachedMatchRoot
          .get(t)
          .find((t) => v(e.parent, t.parentScopes));
      return n ? new b(n.fontStyle, n.foreground, n.background) : null;
    }
  },
  _ = class e {
    constructor(e, t) {
      ((this.parent = e), (this.scopeName = t));
    }
    static push(t, n) {
      for (let r of n) t = new e(t, r);
      return t;
    }
    static from(...t) {
      let n = null;
      for (let r = 0; r < t.length; r++) n = new e(n, t[r]);
      return n;
    }
    push(t) {
      return new e(this, t);
    }
    getSegments() {
      let e = this,
        t = [];
      for (; e; ) (t.push(e.scopeName), (e = e.parent));
      return (t.reverse(), t);
    }
    toString() {
      return this.getSegments().join(` `);
    }
    extends(e) {
      return this === e || (this.parent !== null && this.parent.extends(e));
    }
    getExtensionIfDefined(e) {
      let t = [],
        n = this;
      for (; n && n !== e; ) (t.push(n.scopeName), (n = n.parent));
      return n === e ? t.reverse() : void 0;
    }
  };
function v(e, t) {
  if (t.length === 0) return !0;
  for (let n = 0; n < t.length; n++) {
    let r = t[n],
      i = !1;
    if (r === `>`) {
      if (n === t.length - 1) return !1;
      ((r = t[++n]), (i = !0));
    }
    for (; e && !y(e.scopeName, r); ) {
      if (i) return !1;
      e = e.parent;
    }
    if (!e) return !1;
    e = e.parent;
  }
  return !0;
}
function y(e, t) {
  return t === e || (e.startsWith(t) && e[t.length] === `.`);
}
var b = class {
  constructor(e, t, n) {
    ((this.fontStyle = e), (this.foregroundId = t), (this.backgroundId = n));
  }
};
function x(e) {
  if (!e || !e.settings || !Array.isArray(e.settings)) return [];
  let t = e.settings,
    n = [],
    r = 0;
  for (let e = 0, i = t.length; e < i; e++) {
    let i = t[e];
    if (!i.settings) continue;
    let a;
    if (typeof i.scope == `string`) {
      let e = i.scope;
      ((e = e.replace(/^[,]+/, ``)),
        (e = e.replace(/[,]+$/, ``)),
        (a = e.split(`,`)));
    } else a = Array.isArray(i.scope) ? i.scope : [``];
    let o = -1;
    if (typeof i.settings.fontStyle == `string`) {
      o = 0;
      let e = i.settings.fontStyle.split(` `);
      for (let t = 0, n = e.length; t < n; t++)
        switch (e[t]) {
          case `italic`:
            o |= 1;
            break;
          case `bold`:
            o |= 2;
            break;
          case `underline`:
            o |= 4;
            break;
          case `strikethrough`:
            o |= 8;
        }
    }
    let s = null;
    typeof i.settings.foreground == `string` &&
      p(i.settings.foreground) &&
      (s = i.settings.foreground);
    let c = null;
    typeof i.settings.background == `string` &&
      p(i.settings.background) &&
      (c = i.settings.background);
    for (let t = 0, i = a.length; t < i; t++) {
      let i = a[t].trim().split(` `),
        l = i[i.length - 1],
        u = null;
      (i.length > 1 && ((u = i.slice(0, i.length - 1)), u.reverse()),
        (n[r++] = new S(l, u, e, o, s, c)));
    }
  }
  return n;
}
var S = class {
    constructor(e, t, n, r, i, a) {
      ((this.scope = e),
        (this.parentScopes = t),
        (this.index = n),
        (this.fontStyle = r),
        (this.foreground = i),
        (this.background = a));
    }
  },
  C = ((e) => (
    (e[(e.NotSet = -1)] = `NotSet`),
    (e[(e.None = 0)] = `None`),
    (e[(e.Italic = 1)] = `Italic`),
    (e[(e.Bold = 2)] = `Bold`),
    (e[(e.Underline = 4)] = `Underline`),
    (e[(e.Strikethrough = 8)] = `Strikethrough`),
    e
  ))(C || {});
function ee(e, t) {
  e.sort((e, t) => {
    let n = d(e.scope, t.scope);
    return n !== 0 || ((n = f(e.parentScopes, t.parentScopes)), n !== 0)
      ? n
      : e.index - t.index;
  });
  let n = 0,
    r = `#000000`,
    i = `#ffffff`;
  for (; e.length >= 1 && e[0].scope === ``; ) {
    let t = e.shift();
    (t.fontStyle !== -1 && (n = t.fontStyle),
      t.foreground !== null && (r = t.foreground),
      t.background !== null && (i = t.background));
  }
  let a = new te(t),
    o = new b(n, a.getId(r), a.getId(i)),
    s = new ie(new re(0, null, -1, 0, 0), []);
  for (let t = 0, n = e.length; t < n; t++) {
    let n = e[t];
    s.insert(
      0,
      n.scope,
      n.parentScopes,
      n.fontStyle,
      a.getId(n.foreground),
      a.getId(n.background),
    );
  }
  return new g(a, o, s);
}
var te = class {
    _isFrozen;
    _lastColorId;
    _id2color;
    _color2id;
    constructor(e) {
      if (
        ((this._lastColorId = 0),
        (this._id2color = []),
        (this._color2id = Object.create(null)),
        Array.isArray(e))
      ) {
        this._isFrozen = !0;
        for (let t = 0, n = e.length; t < n; t++)
          ((this._color2id[e[t]] = t), (this._id2color[t] = e[t]));
      } else this._isFrozen = !1;
    }
    getId(e) {
      if (e === null) return 0;
      e = e.toUpperCase();
      let t = this._color2id[e];
      if (t) return t;
      if (this._isFrozen) throw Error(`Missing color in color map - ${e}`);
      return (
        (t = ++this._lastColorId),
        (this._color2id[e] = t),
        (this._id2color[t] = e),
        t
      );
    }
    getColorMap() {
      return this._id2color.slice(0);
    }
  },
  ne = Object.freeze([]),
  re = class e {
    scopeDepth;
    parentScopes;
    fontStyle;
    foreground;
    background;
    constructor(e, t, n, r, i) {
      ((this.scopeDepth = e),
        (this.parentScopes = t || ne),
        (this.fontStyle = n),
        (this.foreground = r),
        (this.background = i));
    }
    clone() {
      return new e(
        this.scopeDepth,
        this.parentScopes,
        this.fontStyle,
        this.foreground,
        this.background,
      );
    }
    static cloneArr(e) {
      let t = [];
      for (let n = 0, r = e.length; n < r; n++) t[n] = e[n].clone();
      return t;
    }
    acceptOverwrite(e, t, n, r) {
      (this.scopeDepth > e
        ? console.log(`how did this happen?`)
        : (this.scopeDepth = e),
        t !== -1 && (this.fontStyle = t),
        n !== 0 && (this.foreground = n),
        r !== 0 && (this.background = r));
    }
  },
  ie = class e {
    constructor(e, t = [], n = {}) {
      ((this._mainRule = e),
        (this._children = n),
        (this._rulesWithParentScopes = t));
    }
    _rulesWithParentScopes;
    static _cmpBySpecificity(e, t) {
      if (e.scopeDepth !== t.scopeDepth) return t.scopeDepth - e.scopeDepth;
      let n = 0,
        r = 0;
      for (
        ;
        e.parentScopes[n] === `>` && n++,
          t.parentScopes[r] === `>` && r++,
          !(n >= e.parentScopes.length || r >= t.parentScopes.length);

      ) {
        let i = t.parentScopes[r].length - e.parentScopes[n].length;
        if (i !== 0) return i;
        (n++, r++);
      }
      return t.parentScopes.length - e.parentScopes.length;
    }
    match(t) {
      if (t !== ``) {
        let e = t.indexOf(`.`),
          n,
          r;
        if (
          (e === -1
            ? ((n = t), (r = ``))
            : ((n = t.substring(0, e)), (r = t.substring(e + 1))),
          this._children.hasOwnProperty(n))
        )
          return this._children[n].match(r);
      }
      let n = this._rulesWithParentScopes.concat(this._mainRule);
      return (n.sort(e._cmpBySpecificity), n);
    }
    insert(t, n, r, i, a, o) {
      if (n === ``) {
        this._doInsertHere(t, r, i, a, o);
        return;
      }
      let s = n.indexOf(`.`),
        c,
        l;
      s === -1
        ? ((c = n), (l = ``))
        : ((c = n.substring(0, s)), (l = n.substring(s + 1)));
      let u;
      (this._children.hasOwnProperty(c)
        ? (u = this._children[c])
        : ((u = new e(
            this._mainRule.clone(),
            re.cloneArr(this._rulesWithParentScopes),
          )),
          (this._children[c] = u)),
        u.insert(t + 1, l, r, i, a, o));
    }
    _doInsertHere(e, t, n, r, i) {
      if (t === null) {
        this._mainRule.acceptOverwrite(e, n, r, i);
        return;
      }
      for (let a = 0, o = this._rulesWithParentScopes.length; a < o; a++) {
        let o = this._rulesWithParentScopes[a];
        if (f(o.parentScopes, t) === 0) {
          o.acceptOverwrite(e, n, r, i);
          return;
        }
      }
      (n === -1 && (n = this._mainRule.fontStyle),
        r === 0 && (r = this._mainRule.foreground),
        i === 0 && (i = this._mainRule.background),
        this._rulesWithParentScopes.push(new re(e, t, n, r, i)));
    }
  },
  ae = class e {
    static toBinaryStr(e) {
      return e.toString(2).padStart(32, `0`);
    }
    static print(t) {
      let n = e.getLanguageId(t),
        r = e.getTokenType(t),
        i = e.getFontStyle(t),
        a = e.getForeground(t),
        o = e.getBackground(t);
      console.log({
        languageId: n,
        tokenType: r,
        fontStyle: i,
        foreground: a,
        background: o,
      });
    }
    static getLanguageId(e) {
      return (e & 255) >>> 0;
    }
    static getTokenType(e) {
      return (e & 768) >>> 8;
    }
    static containsBalancedBrackets(e) {
      return !!(e & 1024);
    }
    static getFontStyle(e) {
      return (e & 30720) >>> 11;
    }
    static getForeground(e) {
      return (e & 16744448) >>> 15;
    }
    static getBackground(e) {
      return (e & 4278190080) >>> 24;
    }
    static set(t, n, r, i, a, o, s) {
      let c = e.getLanguageId(t),
        l = e.getTokenType(t),
        u = +!!e.containsBalancedBrackets(t),
        d = e.getFontStyle(t),
        f = e.getForeground(t),
        p = e.getBackground(t);
      return (
        n !== 0 && (c = n),
        r !== 8 && (l = se(r)),
        i !== null && (u = +!!i),
        a !== -1 && (d = a),
        o !== 0 && (f = o),
        s !== 0 && (p = s),
        ((c << 0) |
          (l << 8) |
          (u << 10) |
          (d << 11) |
          (f << 15) |
          (p << 24)) >>>
          0
      );
    }
  };
function oe(e) {
  return e;
}
function se(e) {
  return e;
}
function ce(e, t) {
  let n = [],
    r = ue(e),
    i = r.next();
  for (; i !== null; ) {
    let e = 0;
    if (i.length === 2 && i.charAt(1) === `:`) {
      switch (i.charAt(0)) {
        case `R`:
          e = 1;
          break;
        case `L`:
          e = -1;
          break;
        default:
          console.log(`Unknown priority ${i} in scope selector`);
      }
      i = r.next();
    }
    let t = o();
    if ((n.push({ matcher: t, priority: e }), i !== `,`)) break;
    i = r.next();
  }
  return n;
  function a() {
    if (i === `-`) {
      i = r.next();
      let e = a();
      return (t) => !!e && !e(t);
    }
    if (i === `(`) {
      i = r.next();
      let e = s();
      return (i === `)` && (i = r.next()), e);
    }
    if (le(i)) {
      let e = [];
      do (e.push(i), (i = r.next()));
      while (le(i));
      return (n) => t(e, n);
    }
    return null;
  }
  function o() {
    let e = [],
      t = a();
    for (; t; ) (e.push(t), (t = a()));
    return (t) => e.every((e) => e(t));
  }
  function s() {
    let e = [],
      t = o();
    for (; t && (e.push(t), i === `|` || i === `,`); ) {
      do i = r.next();
      while (i === `|` || i === `,`);
      t = o();
    }
    return (t) => e.some((e) => e(t));
  }
}
function le(e) {
  return !!e && !!e.match(/[\w\.:]+/);
}
function ue(e) {
  let t = /([LR]:|[\w\.:][\w\.:\-]*|[\,\|\-\(\)])/g,
    n = t.exec(e);
  return {
    next: () => {
      if (!n) return null;
      let r = n[0];
      return ((n = t.exec(e)), r);
    },
  };
}
function de(e) {
  typeof e.dispose == `function` && e.dispose();
}
var fe = class {
    constructor(e) {
      this.scopeName = e;
    }
    toKey() {
      return this.scopeName;
    }
  },
  pe = class {
    constructor(e, t) {
      ((this.scopeName = e), (this.ruleName = t));
    }
    toKey() {
      return `${this.scopeName}#${this.ruleName}`;
    }
  },
  me = class {
    _references = [];
    _seenReferenceKeys = new Set();
    get references() {
      return this._references;
    }
    visitedRule = new Set();
    add(e) {
      let t = e.toKey();
      this._seenReferenceKeys.has(t) ||
        (this._seenReferenceKeys.add(t), this._references.push(e));
    }
  },
  he = class {
    constructor(e, t) {
      ((this.repo = e),
        (this.initialScopeName = t),
        this.seenFullScopeRequests.add(this.initialScopeName),
        (this.Q = [new fe(this.initialScopeName)]));
    }
    seenFullScopeRequests = new Set();
    seenPartialScopeRequests = new Set();
    Q;
    processQueue() {
      let e = this.Q;
      this.Q = [];
      let t = new me();
      for (let n of e) ge(n, this.initialScopeName, this.repo, t);
      for (let e of t.references)
        if (e instanceof fe) {
          if (this.seenFullScopeRequests.has(e.scopeName)) continue;
          (this.seenFullScopeRequests.add(e.scopeName), this.Q.push(e));
        } else {
          if (
            this.seenFullScopeRequests.has(e.scopeName) ||
            this.seenPartialScopeRequests.has(e.toKey())
          )
            continue;
          (this.seenPartialScopeRequests.add(e.toKey()), this.Q.push(e));
        }
    }
  };
function ge(e, t, n, r) {
  let i = n.lookup(e.scopeName);
  if (!i) {
    if (e.scopeName === t) throw Error(`No grammar provided for <${t}>`);
    return;
  }
  let a = n.lookup(t);
  e instanceof fe
    ? ve({ baseGrammar: a, selfGrammar: i }, r)
    : _e(
        e.ruleName,
        { baseGrammar: a, selfGrammar: i, repository: i.repository },
        r,
      );
  let o = n.injections(e.scopeName);
  if (o) for (let e of o) r.add(new fe(e));
}
function _e(e, t, n) {
  if (t.repository && t.repository[e]) {
    let r = t.repository[e];
    ye([r], t, n);
  }
}
function ve(e, t) {
  (e.selfGrammar.patterns &&
    Array.isArray(e.selfGrammar.patterns) &&
    ye(
      e.selfGrammar.patterns,
      { ...e, repository: e.selfGrammar.repository },
      t,
    ),
    e.selfGrammar.injections &&
      ye(
        Object.values(e.selfGrammar.injections),
        { ...e, repository: e.selfGrammar.repository },
        t,
      ));
}
function ye(e, t, n) {
  for (let r of e) {
    if (n.visitedRule.has(r)) continue;
    n.visitedRule.add(r);
    let e = r.repository ? s({}, t.repository, r.repository) : t.repository;
    Array.isArray(r.patterns) && ye(r.patterns, { ...t, repository: e }, n);
    let i = r.include;
    if (!i) continue;
    let a = Te(i);
    switch (a.kind) {
      case 0:
        ve({ ...t, selfGrammar: t.baseGrammar }, n);
        break;
      case 1:
        ve(t, n);
        break;
      case 2:
        _e(a.ruleName, { ...t, repository: e }, n);
        break;
      case 3:
      case 4:
        let r =
          a.scopeName === t.selfGrammar.scopeName
            ? t.selfGrammar
            : a.scopeName === t.baseGrammar.scopeName
              ? t.baseGrammar
              : void 0;
        if (r) {
          let i = { baseGrammar: t.baseGrammar, selfGrammar: r, repository: e };
          a.kind === 4 ? _e(a.ruleName, i, n) : ve(i, n);
        } else
          a.kind === 4
            ? n.add(new pe(a.scopeName, a.ruleName))
            : n.add(new fe(a.scopeName));
    }
  }
}
var be = class {
    kind = 0;
  },
  xe = class {
    kind = 1;
  },
  Se = class {
    constructor(e) {
      this.ruleName = e;
    }
    kind = 2;
  },
  Ce = class {
    constructor(e) {
      this.scopeName = e;
    }
    kind = 3;
  },
  we = class {
    constructor(e, t) {
      ((this.scopeName = e), (this.ruleName = t));
    }
    kind = 4;
  };
function Te(e) {
  if (e === `$base`) return new be();
  if (e === `$self`) return new xe();
  let t = e.indexOf(`#`);
  return t === -1
    ? new Ce(e)
    : t === 0
      ? new Se(e.substring(1))
      : new we(e.substring(0, t), e.substring(t + 1));
}
var Ee = /\\(\d+)/,
  De = /\\(\d+)/g,
  Oe = -1,
  ke = -2;
function Ae(e) {
  return e;
}
function je(e) {
  return e;
}
var Me = class {
    $location;
    id;
    _nameIsCapturing;
    _name;
    _contentNameIsCapturing;
    _contentName;
    constructor(e, t, n, r) {
      ((this.$location = e),
        (this.id = t),
        (this._name = n || null),
        (this._nameIsCapturing = u.hasCaptures(this._name)),
        (this._contentName = r || null),
        (this._contentNameIsCapturing = u.hasCaptures(this._contentName)));
    }
    get debugName() {
      let e = this.$location
        ? `${c(this.$location.filename)}:${this.$location.line}`
        : `unknown`;
      return `${this.constructor.name}#${this.id} @ ${e}`;
    }
    getName(e, t) {
      return !this._nameIsCapturing ||
        this._name === null ||
        e === null ||
        t === null
        ? this._name
        : u.replaceCaptures(this._name, e, t);
    }
    getContentName(e, t) {
      return !this._contentNameIsCapturing || this._contentName === null
        ? this._contentName
        : u.replaceCaptures(this._contentName, e, t);
    }
  },
  Ne = class extends Me {
    retokenizeCapturedWithRuleId;
    constructor(e, t, n, r, i) {
      (super(e, t, n, r), (this.retokenizeCapturedWithRuleId = i));
    }
    dispose() {}
    collectPatterns(e, t) {
      throw Error(`Not supported!`);
    }
    compile(e, t) {
      throw Error(`Not supported!`);
    }
    compileAG(e, t, n, r) {
      throw Error(`Not supported!`);
    }
  },
  Pe = class extends Me {
    _match;
    captures;
    _cachedCompiledPatterns;
    constructor(e, t, n, r, i) {
      (super(e, t, n, null),
        (this._match = new ze(r, this.id)),
        (this.captures = i),
        (this._cachedCompiledPatterns = null));
    }
    dispose() {
      this._cachedCompiledPatterns &&=
        (this._cachedCompiledPatterns.dispose(), null);
    }
    get debugMatchRegExp() {
      return `${this._match.source}`;
    }
    collectPatterns(e, t) {
      t.push(this._match);
    }
    compile(e, t) {
      return this._getCachedCompiledPatterns(e).compile(e);
    }
    compileAG(e, t, n, r) {
      return this._getCachedCompiledPatterns(e).compileAG(e, n, r);
    }
    _getCachedCompiledPatterns(e) {
      return (
        this._cachedCompiledPatterns ||
          ((this._cachedCompiledPatterns = new Be()),
          this.collectPatterns(e, this._cachedCompiledPatterns)),
        this._cachedCompiledPatterns
      );
    }
  },
  Fe = class extends Me {
    hasMissingPatterns;
    patterns;
    _cachedCompiledPatterns;
    constructor(e, t, n, r, i) {
      (super(e, t, n, r),
        (this.patterns = i.patterns),
        (this.hasMissingPatterns = i.hasMissingPatterns),
        (this._cachedCompiledPatterns = null));
    }
    dispose() {
      this._cachedCompiledPatterns &&=
        (this._cachedCompiledPatterns.dispose(), null);
    }
    collectPatterns(e, t) {
      for (let n of this.patterns) e.getRule(n).collectPatterns(e, t);
    }
    compile(e, t) {
      return this._getCachedCompiledPatterns(e).compile(e);
    }
    compileAG(e, t, n, r) {
      return this._getCachedCompiledPatterns(e).compileAG(e, n, r);
    }
    _getCachedCompiledPatterns(e) {
      return (
        this._cachedCompiledPatterns ||
          ((this._cachedCompiledPatterns = new Be()),
          this.collectPatterns(e, this._cachedCompiledPatterns)),
        this._cachedCompiledPatterns
      );
    }
  },
  Ie = class extends Me {
    _begin;
    beginCaptures;
    _end;
    endHasBackReferences;
    endCaptures;
    applyEndPatternLast;
    hasMissingPatterns;
    patterns;
    _cachedCompiledPatterns;
    constructor(e, t, n, r, i, a, o, s, c, l) {
      (super(e, t, n, r),
        (this._begin = new ze(i, this.id)),
        (this.beginCaptures = a),
        (this._end = new ze(o || `￿`, -1)),
        (this.endHasBackReferences = this._end.hasBackReferences),
        (this.endCaptures = s),
        (this.applyEndPatternLast = c || !1),
        (this.patterns = l.patterns),
        (this.hasMissingPatterns = l.hasMissingPatterns),
        (this._cachedCompiledPatterns = null));
    }
    dispose() {
      this._cachedCompiledPatterns &&=
        (this._cachedCompiledPatterns.dispose(), null);
    }
    get debugBeginRegExp() {
      return `${this._begin.source}`;
    }
    get debugEndRegExp() {
      return `${this._end.source}`;
    }
    getEndWithResolvedBackReferences(e, t) {
      return this._end.resolveBackReferences(e, t);
    }
    collectPatterns(e, t) {
      t.push(this._begin);
    }
    compile(e, t) {
      return this._getCachedCompiledPatterns(e, t).compile(e);
    }
    compileAG(e, t, n, r) {
      return this._getCachedCompiledPatterns(e, t).compileAG(e, n, r);
    }
    _getCachedCompiledPatterns(e, t) {
      if (!this._cachedCompiledPatterns) {
        this._cachedCompiledPatterns = new Be();
        for (let t of this.patterns)
          e.getRule(t).collectPatterns(e, this._cachedCompiledPatterns);
        this.applyEndPatternLast
          ? this._cachedCompiledPatterns.push(
              this._end.hasBackReferences ? this._end.clone() : this._end,
            )
          : this._cachedCompiledPatterns.unshift(
              this._end.hasBackReferences ? this._end.clone() : this._end,
            );
      }
      return (
        this._end.hasBackReferences &&
          (this.applyEndPatternLast
            ? this._cachedCompiledPatterns.setSource(
                this._cachedCompiledPatterns.length() - 1,
                t,
              )
            : this._cachedCompiledPatterns.setSource(0, t)),
        this._cachedCompiledPatterns
      );
    }
  },
  Le = class extends Me {
    _begin;
    beginCaptures;
    whileCaptures;
    _while;
    whileHasBackReferences;
    hasMissingPatterns;
    patterns;
    _cachedCompiledPatterns;
    _cachedCompiledWhilePatterns;
    constructor(e, t, n, r, i, a, o, s, c) {
      (super(e, t, n, r),
        (this._begin = new ze(i, this.id)),
        (this.beginCaptures = a),
        (this.whileCaptures = s),
        (this._while = new ze(o, ke)),
        (this.whileHasBackReferences = this._while.hasBackReferences),
        (this.patterns = c.patterns),
        (this.hasMissingPatterns = c.hasMissingPatterns),
        (this._cachedCompiledPatterns = null),
        (this._cachedCompiledWhilePatterns = null));
    }
    dispose() {
      ((this._cachedCompiledPatterns &&=
        (this._cachedCompiledPatterns.dispose(), null)),
        (this._cachedCompiledWhilePatterns &&=
          (this._cachedCompiledWhilePatterns.dispose(), null)));
    }
    get debugBeginRegExp() {
      return `${this._begin.source}`;
    }
    get debugWhileRegExp() {
      return `${this._while.source}`;
    }
    getWhileWithResolvedBackReferences(e, t) {
      return this._while.resolveBackReferences(e, t);
    }
    collectPatterns(e, t) {
      t.push(this._begin);
    }
    compile(e, t) {
      return this._getCachedCompiledPatterns(e).compile(e);
    }
    compileAG(e, t, n, r) {
      return this._getCachedCompiledPatterns(e).compileAG(e, n, r);
    }
    _getCachedCompiledPatterns(e) {
      if (!this._cachedCompiledPatterns) {
        this._cachedCompiledPatterns = new Be();
        for (let t of this.patterns)
          e.getRule(t).collectPatterns(e, this._cachedCompiledPatterns);
      }
      return this._cachedCompiledPatterns;
    }
    compileWhile(e, t) {
      return this._getCachedCompiledWhilePatterns(e, t).compile(e);
    }
    compileWhileAG(e, t, n, r) {
      return this._getCachedCompiledWhilePatterns(e, t).compileAG(e, n, r);
    }
    _getCachedCompiledWhilePatterns(e, t) {
      return (
        this._cachedCompiledWhilePatterns ||
          ((this._cachedCompiledWhilePatterns = new Be()),
          this._cachedCompiledWhilePatterns.push(
            this._while.hasBackReferences ? this._while.clone() : this._while,
          )),
        this._while.hasBackReferences &&
          this._cachedCompiledWhilePatterns.setSource(0, t || `￿`),
        this._cachedCompiledWhilePatterns
      );
    }
  },
  Re = class e {
    static createCaptureRule(e, t, n, r, i) {
      return e.registerRule((e) => new Ne(t, e, n, r, i));
    }
    static getCompiledRuleId(t, n, r) {
      return (
        t.id ||
          n.registerRule((i) => {
            if (((t.id = i), t.match))
              return new Pe(
                t.$vscodeTextmateLocation,
                t.id,
                t.name,
                t.match,
                e._compileCaptures(t.captures, n, r),
              );
            if (t.begin === void 0) {
              t.repository && (r = s({}, r, t.repository));
              let i = t.patterns;
              return (
                i === void 0 && t.include && (i = [{ include: t.include }]),
                new Fe(
                  t.$vscodeTextmateLocation,
                  t.id,
                  t.name,
                  t.contentName,
                  e._compilePatterns(i, n, r),
                )
              );
            }
            return t.while
              ? new Le(
                  t.$vscodeTextmateLocation,
                  t.id,
                  t.name,
                  t.contentName,
                  t.begin,
                  e._compileCaptures(t.beginCaptures || t.captures, n, r),
                  t.while,
                  e._compileCaptures(t.whileCaptures || t.captures, n, r),
                  e._compilePatterns(t.patterns, n, r),
                )
              : new Ie(
                  t.$vscodeTextmateLocation,
                  t.id,
                  t.name,
                  t.contentName,
                  t.begin,
                  e._compileCaptures(t.beginCaptures || t.captures, n, r),
                  t.end,
                  e._compileCaptures(t.endCaptures || t.captures, n, r),
                  t.applyEndPatternLast,
                  e._compilePatterns(t.patterns, n, r),
                );
          }),
        t.id
      );
    }
    static _compileCaptures(t, n, r) {
      let i = [];
      if (t) {
        let a = 0;
        for (let e in t) {
          if (e === `$vscodeTextmateLocation`) continue;
          let t = parseInt(e, 10);
          t > a && (a = t);
        }
        for (let e = 0; e <= a; e++) i[e] = null;
        for (let a in t) {
          if (a === `$vscodeTextmateLocation`) continue;
          let o = parseInt(a, 10),
            s = 0;
          (t[a].patterns && (s = e.getCompiledRuleId(t[a], n, r)),
            (i[o] = e.createCaptureRule(
              n,
              t[a].$vscodeTextmateLocation,
              t[a].name,
              t[a].contentName,
              s,
            )));
        }
      }
      return i;
    }
    static _compilePatterns(t, n, r) {
      let i = [];
      if (t)
        for (let a = 0, o = t.length; a < o; a++) {
          let o = t[a],
            s = -1;
          if (o.include) {
            let t = Te(o.include);
            switch (t.kind) {
              case 0:
              case 1:
                s = e.getCompiledRuleId(r[o.include], n, r);
                break;
              case 2:
                let i = r[t.ruleName];
                i && (s = e.getCompiledRuleId(i, n, r));
                break;
              case 3:
              case 4:
                let a = t.scopeName,
                  c = t.kind === 4 ? t.ruleName : null,
                  l = n.getExternalGrammar(a, r);
                if (l) {
                  if (c) {
                    let t = l.repository[c];
                    t && (s = e.getCompiledRuleId(t, n, l.repository));
                  } else
                    s = e.getCompiledRuleId(
                      l.repository.$self,
                      n,
                      l.repository,
                    );
                }
            }
          } else s = e.getCompiledRuleId(o, n, r);
          if (s !== -1) {
            let e = n.getRule(s),
              t = !1;
            if (
              ((e instanceof Fe || e instanceof Ie || e instanceof Le) &&
                e.hasMissingPatterns &&
                e.patterns.length === 0 &&
                (t = !0),
              t)
            )
              continue;
            i.push(s);
          }
        }
      return {
        patterns: i,
        hasMissingPatterns: (t ? t.length : 0) !== i.length,
      };
    }
  },
  ze = class e {
    source;
    ruleId;
    hasAnchor;
    hasBackReferences;
    _anchorCache;
    constructor(e, t) {
      if (e && typeof e == `string`) {
        let t = e.length,
          n = 0,
          r = [],
          i = !1;
        for (let a = 0; a < t; a++)
          if (e.charAt(a) === `\\` && a + 1 < t) {
            let t = e.charAt(a + 1);
            (t === `z`
              ? (r.push(e.substring(n, a)),
                r.push(`$(?!\\n)(?<!\\n)`),
                (n = a + 2))
              : (t === `A` || t === `G`) && (i = !0),
              a++);
          }
        ((this.hasAnchor = i),
          n === 0
            ? (this.source = e)
            : (r.push(e.substring(n, t)), (this.source = r.join(``))));
      } else ((this.hasAnchor = !1), (this.source = e));
      ((this._anchorCache = this.hasAnchor ? this._buildAnchorCache() : null),
        (this.ruleId = t),
        (this.hasBackReferences =
          typeof this.source == `string` && Ee.test(this.source)));
    }
    clone() {
      return new e(this.source, this.ruleId);
    }
    setSource(e) {
      this.source !== e &&
        ((this.source = e),
        this.hasAnchor && (this._anchorCache = this._buildAnchorCache()));
    }
    resolveBackReferences(e, t) {
      if (typeof this.source != `string`)
        throw Error(
          `This method should only be called if the source is a string`,
        );
      let n = t.map((t) => e.substring(t.start, t.end));
      return (
        (De.lastIndex = 0),
        this.source.replace(De, (e, t) => m(n[parseInt(t, 10)] || ``))
      );
    }
    _buildAnchorCache() {
      if (typeof this.source != `string`)
        throw Error(
          `This method should only be called if the source is a string`,
        );
      let e = [],
        t = [],
        n = [],
        r = [],
        i,
        a,
        o,
        s;
      for (i = 0, a = this.source.length; i < a; i++)
        ((o = this.source.charAt(i)),
          (e[i] = o),
          (t[i] = o),
          (n[i] = o),
          (r[i] = o),
          o === `\\` &&
            i + 1 < a &&
            ((s = this.source.charAt(i + 1)),
            s === `A`
              ? ((e[i + 1] = `￿`),
                (t[i + 1] = `￿`),
                (n[i + 1] = `A`),
                (r[i + 1] = `A`))
              : s === `G`
                ? ((e[i + 1] = `￿`),
                  (t[i + 1] = `G`),
                  (n[i + 1] = `￿`),
                  (r[i + 1] = `G`))
                : ((e[i + 1] = s),
                  (t[i + 1] = s),
                  (n[i + 1] = s),
                  (r[i + 1] = s)),
            i++));
      return {
        A0_G0: e.join(``),
        A0_G1: t.join(``),
        A1_G0: n.join(``),
        A1_G1: r.join(``),
      };
    }
    resolveAnchors(e, t) {
      return !this.hasAnchor ||
        !this._anchorCache ||
        typeof this.source != `string`
        ? this.source
        : e
          ? t
            ? this._anchorCache.A1_G1
            : this._anchorCache.A1_G0
          : t
            ? this._anchorCache.A0_G1
            : this._anchorCache.A0_G0;
    }
  },
  Be = class {
    _items;
    _hasAnchors;
    _cached;
    _anchorCache;
    constructor() {
      ((this._items = []),
        (this._hasAnchors = !1),
        (this._cached = null),
        (this._anchorCache = {
          A0_G0: null,
          A0_G1: null,
          A1_G0: null,
          A1_G1: null,
        }));
    }
    dispose() {
      this._disposeCaches();
    }
    _disposeCaches() {
      ((this._cached &&= (this._cached.dispose(), null)),
        this._anchorCache.A0_G0 &&
          (this._anchorCache.A0_G0.dispose(), (this._anchorCache.A0_G0 = null)),
        this._anchorCache.A0_G1 &&
          (this._anchorCache.A0_G1.dispose(), (this._anchorCache.A0_G1 = null)),
        this._anchorCache.A1_G0 &&
          (this._anchorCache.A1_G0.dispose(), (this._anchorCache.A1_G0 = null)),
        this._anchorCache.A1_G1 &&
          (this._anchorCache.A1_G1.dispose(),
          (this._anchorCache.A1_G1 = null)));
    }
    push(e) {
      (this._items.push(e),
        (this._hasAnchors = this._hasAnchors || e.hasAnchor));
    }
    unshift(e) {
      (this._items.unshift(e),
        (this._hasAnchors = this._hasAnchors || e.hasAnchor));
    }
    length() {
      return this._items.length;
    }
    setSource(e, t) {
      this._items[e].source !== t &&
        (this._disposeCaches(), this._items[e].setSource(t));
    }
    compile(e) {
      if (!this._cached) {
        let t = this._items.map((e) => e.source);
        this._cached = new Ve(
          e,
          t,
          this._items.map((e) => e.ruleId),
        );
      }
      return this._cached;
    }
    compileAG(e, t, n) {
      return this._hasAnchors
        ? t
          ? n
            ? (this._anchorCache.A1_G1 ||
                (this._anchorCache.A1_G1 = this._resolveAnchors(e, t, n)),
              this._anchorCache.A1_G1)
            : (this._anchorCache.A1_G0 ||
                (this._anchorCache.A1_G0 = this._resolveAnchors(e, t, n)),
              this._anchorCache.A1_G0)
          : n
            ? (this._anchorCache.A0_G1 ||
                (this._anchorCache.A0_G1 = this._resolveAnchors(e, t, n)),
              this._anchorCache.A0_G1)
            : (this._anchorCache.A0_G0 ||
                (this._anchorCache.A0_G0 = this._resolveAnchors(e, t, n)),
              this._anchorCache.A0_G0)
        : this.compile(e);
    }
    _resolveAnchors(e, t, n) {
      return new Ve(
        e,
        this._items.map((e) => e.resolveAnchors(t, n)),
        this._items.map((e) => e.ruleId),
      );
    }
  },
  Ve = class {
    constructor(e, t, n) {
      ((this.regExps = t),
        (this.rules = n),
        (this.scanner = e.createOnigScanner(t)));
    }
    scanner;
    dispose() {
      typeof this.scanner.dispose == `function` && this.scanner.dispose();
    }
    toString() {
      let e = [];
      for (let t = 0, n = this.rules.length; t < n; t++)
        e.push(`   - ` + this.rules[t] + `: ` + this.regExps[t]);
      return e.join(`
`);
    }
    findNextMatchSync(e, t, n) {
      let r = this.scanner.findNextMatchSync(e, t, n);
      return r
        ? { ruleId: this.rules[r.index], captureIndices: r.captureIndices }
        : null;
    }
  },
  He = class {
    constructor(e, t) {
      ((this.languageId = e), (this.tokenType = t));
    }
  },
  Ue = class e {
    _defaultAttributes;
    _embeddedLanguagesMatcher;
    constructor(e, t) {
      ((this._defaultAttributes = new He(e, 8)),
        (this._embeddedLanguagesMatcher = new We(Object.entries(t || {}))));
    }
    getDefaultAttributes() {
      return this._defaultAttributes;
    }
    getBasicScopeAttributes(t) {
      return t === null
        ? e._NULL_SCOPE_METADATA
        : this._getBasicScopeAttributes.get(t);
    }
    static _NULL_SCOPE_METADATA = new He(0, 0);
    _getBasicScopeAttributes = new h(
      (e) => new He(this._scopeToLanguage(e), this._toStandardTokenType(e)),
    );
    _scopeToLanguage(e) {
      return this._embeddedLanguagesMatcher.match(e) || 0;
    }
    _toStandardTokenType(t) {
      let n = t.match(e.STANDARD_TOKEN_TYPE_REGEXP);
      if (!n) return 8;
      switch (n[1]) {
        case `comment`:
          return 1;
        case `string`:
          return 2;
        case `regex`:
          return 3;
        case `meta.embedded`:
          return 0;
      }
      throw Error(`Unexpected match for standard token type!`);
    }
    static STANDARD_TOKEN_TYPE_REGEXP =
      /\b(comment|string|regex|meta\.embedded)\b/;
  },
  We = class {
    values;
    scopesRegExp;
    constructor(e) {
      if (e.length === 0) ((this.values = null), (this.scopesRegExp = null));
      else {
        this.values = new Map(e);
        let t = e.map(([e, t]) => m(e));
        (t.sort(),
          t.reverse(),
          (this.scopesRegExp = RegExp(`^((${t.join(`)|(`)}))($|\\.)`, ``)));
      }
    }
    match(e) {
      if (!this.scopesRegExp) return;
      let t = e.match(this.scopesRegExp);
      if (t) return this.values.get(t[1]);
    }
  };
typeof process < `u` && {}.VSCODE_TEXTMATE_DEBUG;
var Ge = class {
  constructor(e, t) {
    ((this.stack = e), (this.stoppedEarly = t));
  }
};
function Ke(e, t, n, r, i, a, o, s) {
  let c = t.content.length,
    l = !1,
    u = -1;
  if (o) {
    let o = qe(e, t, n, r, i, a);
    ((i = o.stack),
      (r = o.linePos),
      (n = o.isFirstLine),
      (u = o.anchorPosition));
  }
  let d = Date.now();
  for (; !l; ) {
    if (s !== 0 && Date.now() - d > s) return new Ge(i, !0);
    f();
  }
  return new Ge(i, !1);
  function f() {
    let o = Je(e, t, n, r, i, u);
    if (!o) {
      (a.produce(i, c), (l = !0));
      return;
    }
    let s = o.captureIndices,
      d = o.matchedRuleId,
      f = s && s.length > 0 ? s[0].end > r : !1;
    if (d === Oe) {
      let o = i.getRule(e);
      (a.produce(i, s[0].start),
        (i = i.withContentNameScopesList(i.nameScopesList)),
        $e(e, t, n, i, a, o.endCaptures, s),
        a.produce(i, s[0].end));
      let d = i;
      if (
        ((i = i.parent), (u = d.getAnchorPos()), !f && d.getEnterPos() === r)
      ) {
        ((i = d), a.produce(i, c), (l = !0));
        return;
      }
    } else {
      let o = e.getRule(d);
      a.produce(i, s[0].start);
      let p = i,
        m = o.getName(t.content, s),
        h = i.contentNameScopesList.pushAttributed(m, e);
      if (
        ((i = i.push(d, r, u, s[0].end === c, null, h, h)), o instanceof Ie)
      ) {
        let r = o;
        ($e(e, t, n, i, a, r.beginCaptures, s),
          a.produce(i, s[0].end),
          (u = s[0].end));
        let d = r.getContentName(t.content, s),
          m = h.pushAttributed(d, e);
        if (
          ((i = i.withContentNameScopesList(m)),
          r.endHasBackReferences &&
            (i = i.withEndRule(
              r.getEndWithResolvedBackReferences(t.content, s),
            )),
          !f && p.hasSameRuleAs(i))
        ) {
          ((i = i.pop()), a.produce(i, c), (l = !0));
          return;
        }
      } else if (o instanceof Le) {
        let r = o;
        ($e(e, t, n, i, a, r.beginCaptures, s),
          a.produce(i, s[0].end),
          (u = s[0].end));
        let d = r.getContentName(t.content, s),
          m = h.pushAttributed(d, e);
        if (
          ((i = i.withContentNameScopesList(m)),
          r.whileHasBackReferences &&
            (i = i.withEndRule(
              r.getWhileWithResolvedBackReferences(t.content, s),
            )),
          !f && p.hasSameRuleAs(i))
        ) {
          ((i = i.pop()), a.produce(i, c), (l = !0));
          return;
        }
      } else if (
        ($e(e, t, n, i, a, o.captures, s),
        a.produce(i, s[0].end),
        (i = i.pop()),
        !f)
      ) {
        ((i = i.safePop()), a.produce(i, c), (l = !0));
        return;
      }
    }
    s[0].end > r && ((r = s[0].end), (n = !1));
  }
}
function qe(e, t, n, r, i, a) {
  let o = i.beginRuleCapturedEOL ? 0 : -1,
    s = [];
  for (let t = i; t; t = t.pop()) {
    let n = t.getRule(e);
    n instanceof Le && s.push({ rule: n, stack: t });
  }
  for (let c = s.pop(); c; c = s.pop()) {
    let { ruleScanner: s, findOptions: l } = Qe(
        c.rule,
        e,
        c.stack.endRule,
        n,
        r === o,
      ),
      u = s.findNextMatchSync(t, r, l);
    if (u) {
      if (u.ruleId !== ke) {
        i = c.stack.pop();
        break;
      }
      u.captureIndices &&
        u.captureIndices.length &&
        (a.produce(c.stack, u.captureIndices[0].start),
        $e(e, t, n, c.stack, a, c.rule.whileCaptures, u.captureIndices),
        a.produce(c.stack, u.captureIndices[0].end),
        (o = u.captureIndices[0].end),
        u.captureIndices[0].end > r &&
          ((r = u.captureIndices[0].end), (n = !1)));
    } else {
      i = c.stack.pop();
      break;
    }
  }
  return { stack: i, linePos: r, anchorPosition: o, isFirstLine: n };
}
function Je(e, t, n, r, i, a) {
  let o = Ye(e, t, n, r, i, a),
    s = e.getInjections();
  if (s.length === 0) return o;
  let c = Xe(s, e, t, n, r, i, a);
  if (!c) return o;
  if (!o) return c;
  let l = o.captureIndices[0].start,
    u = c.captureIndices[0].start;
  return u < l || (c.priorityMatch && u === l) ? c : o;
}
function Ye(e, t, n, r, i, a) {
  let { ruleScanner: o, findOptions: s } = Ze(
      i.getRule(e),
      e,
      i.endRule,
      n,
      r === a,
    ),
    c = o.findNextMatchSync(t, r, s);
  return c
    ? { captureIndices: c.captureIndices, matchedRuleId: c.ruleId }
    : null;
}
function Xe(e, t, n, r, i, a, o) {
  let s = Number.MAX_VALUE,
    c = null,
    l,
    u = 0,
    d = a.contentNameScopesList.getScopeNames();
  for (let a = 0, f = e.length; a < f; a++) {
    let f = e[a];
    if (!f.matcher(d)) continue;
    let { ruleScanner: p, findOptions: m } = Ze(
        t.getRule(f.ruleId),
        t,
        null,
        r,
        i === o,
      ),
      h = p.findNextMatchSync(n, i, m);
    if (!h) continue;
    let g = h.captureIndices[0].start;
    if (
      !(g >= s) &&
      ((s = g),
      (c = h.captureIndices),
      (l = h.ruleId),
      (u = f.priority),
      s === i)
    )
      break;
  }
  return c
    ? { priorityMatch: u === -1, captureIndices: c, matchedRuleId: l }
    : null;
}
function Ze(e, t, n, r, i) {
  return { ruleScanner: e.compileAG(t, n, r, i), findOptions: 0 };
}
function Qe(e, t, n, r, i) {
  return { ruleScanner: e.compileWhileAG(t, n, r, i), findOptions: 0 };
}
function $e(e, t, n, r, i, a, o) {
  if (a.length === 0) return;
  let s = t.content,
    c = Math.min(a.length, o.length),
    l = [],
    u = o[0].end;
  for (let t = 0; t < c; t++) {
    let c = a[t];
    if (c === null) continue;
    let d = o[t];
    if (d.length === 0) continue;
    if (d.start > u) break;
    for (; l.length > 0 && l[l.length - 1].endPos <= d.start; )
      (i.produceFromScopes(l[l.length - 1].scopes, l[l.length - 1].endPos),
        l.pop());
    if (
      (l.length > 0
        ? i.produceFromScopes(l[l.length - 1].scopes, d.start)
        : i.produce(r, d.start),
      c.retokenizeCapturedWithRuleId)
    ) {
      let t = c.getName(s, o),
        a = r.contentNameScopesList.pushAttributed(t, e),
        l = c.getContentName(s, o),
        u = a.pushAttributed(l, e),
        f = r.push(c.retokenizeCapturedWithRuleId, d.start, -1, !1, null, a, u),
        p = e.createOnigString(s.substring(0, d.end));
      (Ke(e, p, n && d.start === 0, d.start, f, i, !1, 0), de(p));
      continue;
    }
    let f = c.getName(s, o);
    if (f !== null) {
      let t = (
        l.length > 0 ? l[l.length - 1].scopes : r.contentNameScopesList
      ).pushAttributed(f, e);
      l.push(new et(t, d.end));
    }
  }
  for (; l.length > 0; )
    (i.produceFromScopes(l[l.length - 1].scopes, l[l.length - 1].endPos),
      l.pop());
}
var et = class {
  scopes;
  endPos;
  constructor(e, t) {
    ((this.scopes = e), (this.endPos = t));
  }
};
function tt(e, t, n, r, i, a, o, s) {
  return new at(e, t, n, r, i, a, o, s);
}
function nt(e, t, n, r, i) {
  let a = ce(t, rt),
    o = Re.getCompiledRuleId(n, r, i.repository);
  for (let n of a)
    e.push({
      debugSelector: t,
      matcher: n.matcher,
      ruleId: o,
      grammar: i,
      priority: n.priority,
    });
}
function rt(e, t) {
  if (t.length < e.length) return !1;
  let n = 0;
  return e.every((e) => {
    for (let r = n; r < t.length; r++)
      if (it(t[r], e)) return ((n = r + 1), !0);
    return !1;
  });
}
function it(e, t) {
  if (!e) return !1;
  if (e === t) return !0;
  let n = t.length;
  return e.length > n && e.substr(0, n) === t && e[n] === `.`;
}
var at = class {
  constructor(e, t, n, r, i, a, o, s) {
    if (
      ((this._rootScopeName = e),
      (this.balancedBracketSelectors = a),
      (this._onigLib = s),
      (this._basicScopeAttributesProvider = new Ue(n, r)),
      (this._rootId = -1),
      (this._lastRuleId = 0),
      (this._ruleId2desc = [null]),
      (this._includedGrammars = {}),
      (this._grammarRepository = o),
      (this._grammar = ot(t, null)),
      (this._injections = null),
      (this._tokenTypeMatchers = []),
      i)
    )
      for (let e of Object.keys(i)) {
        let t = ce(e, rt);
        for (let n of t)
          this._tokenTypeMatchers.push({ matcher: n.matcher, type: i[e] });
      }
  }
  _rootId;
  _lastRuleId;
  _ruleId2desc;
  _includedGrammars;
  _grammarRepository;
  _grammar;
  _injections;
  _basicScopeAttributesProvider;
  _tokenTypeMatchers;
  get themeProvider() {
    return this._grammarRepository;
  }
  dispose() {
    for (let e of this._ruleId2desc) e && e.dispose();
  }
  createOnigScanner(e) {
    return this._onigLib.createOnigScanner(e);
  }
  createOnigString(e) {
    return this._onigLib.createOnigString(e);
  }
  getMetadataForScope(e) {
    return this._basicScopeAttributesProvider.getBasicScopeAttributes(e);
  }
  _collectInjections() {
    let e = {
        lookup: (e) =>
          e === this._rootScopeName
            ? this._grammar
            : this.getExternalGrammar(e),
        injections: (e) => this._grammarRepository.injections(e),
      },
      t = [],
      n = this._rootScopeName,
      r = e.lookup(n);
    if (r) {
      let e = r.injections;
      if (e) for (let n in e) nt(t, n, e[n], this, r);
      let i = this._grammarRepository.injections(n);
      i &&
        i.forEach((e) => {
          let n = this.getExternalGrammar(e);
          if (n) {
            let e = n.injectionSelector;
            e && nt(t, e, n, this, n);
          }
        });
    }
    return (t.sort((e, t) => e.priority - t.priority), t);
  }
  getInjections() {
    return (
      this._injections === null &&
        (this._injections = this._collectInjections()),
      this._injections
    );
  }
  registerRule(e) {
    let t = ++this._lastRuleId,
      n = e(Ae(t));
    return ((this._ruleId2desc[t] = n), n);
  }
  getRule(e) {
    return this._ruleId2desc[je(e)];
  }
  getExternalGrammar(e, t) {
    if (this._includedGrammars[e]) return this._includedGrammars[e];
    if (this._grammarRepository) {
      let n = this._grammarRepository.lookup(e);
      if (n)
        return (
          (this._includedGrammars[e] = ot(n, t && t.$base)),
          this._includedGrammars[e]
        );
    }
  }
  tokenizeLine(e, t, n = 0) {
    let r = this._tokenize(e, t, !1, n);
    return {
      tokens: r.lineTokens.getResult(r.ruleStack, r.lineLength),
      ruleStack: r.ruleStack,
      stoppedEarly: r.stoppedEarly,
    };
  }
  tokenizeLine2(e, t, n = 0) {
    let r = this._tokenize(e, t, !0, n);
    return {
      tokens: r.lineTokens.getBinaryResult(r.ruleStack, r.lineLength),
      ruleStack: r.ruleStack,
      stoppedEarly: r.stoppedEarly,
    };
  }
  _tokenize(e, t, n, r) {
    this._rootId === -1 &&
      ((this._rootId = Re.getCompiledRuleId(
        this._grammar.repository.$self,
        this,
        this._grammar.repository,
      )),
      this.getInjections());
    let i;
    if (!t || t === ct.NULL) {
      i = !0;
      let e = this._basicScopeAttributesProvider.getDefaultAttributes(),
        n = this.themeProvider.getDefaults(),
        r = ae.set(
          0,
          e.languageId,
          e.tokenType,
          null,
          n.fontStyle,
          n.foregroundId,
          n.backgroundId,
        ),
        a = this.getRule(this._rootId).getName(null, null),
        o;
      ((o = a
        ? st.createRootAndLookUpScopeName(a, r, this)
        : st.createRoot(`unknown`, r)),
        (t = new ct(null, this._rootId, -1, -1, !1, null, o, o)));
    } else ((i = !1), t.reset());
    e += `
`;
    let a = this.createOnigString(e),
      o = a.content.length,
      s = new ut(n, e, this._tokenTypeMatchers, this.balancedBracketSelectors),
      c = Ke(this, a, i, 0, t, s, !0, r);
    return (
      de(a),
      {
        lineLength: o,
        lineTokens: s,
        ruleStack: c.stack,
        stoppedEarly: c.stoppedEarly,
      }
    );
  }
};
function ot(e, t) {
  return (
    (e = r(e)),
    (e.repository = e.repository || {}),
    (e.repository.$self = {
      $vscodeTextmateLocation: e.$vscodeTextmateLocation,
      patterns: e.patterns,
      name: e.scopeName,
    }),
    (e.repository.$base = t || e.repository.$self),
    e
  );
}
var st = class e {
    constructor(e, t, n) {
      ((this.parent = e), (this.scopePath = t), (this.tokenAttributes = n));
    }
    static fromExtension(t, n) {
      let r = t,
        i = t?.scopePath ?? null;
      for (let t of n)
        ((i = _.push(i, t.scopeNames)),
          (r = new e(r, i, t.encodedTokenAttributes)));
      return r;
    }
    static createRoot(t, n) {
      return new e(null, new _(null, t), n);
    }
    static createRootAndLookUpScopeName(t, n, r) {
      let i = r.getMetadataForScope(t),
        a = new _(null, t),
        o = r.themeProvider.themeMatch(a),
        s = e.mergeAttributes(n, i, o);
      return new e(null, a, s);
    }
    get scopeName() {
      return this.scopePath.scopeName;
    }
    toString() {
      return this.getScopeNames().join(` `);
    }
    equals(t) {
      return e.equals(this, t);
    }
    static equals(e, t) {
      do {
        if (e === t || (!e && !t)) return !0;
        if (
          !e ||
          !t ||
          e.scopeName !== t.scopeName ||
          e.tokenAttributes !== t.tokenAttributes
        )
          return !1;
        ((e = e.parent), (t = t.parent));
      } while (1);
    }
    static mergeAttributes(e, t, n) {
      let r = -1,
        i = 0,
        a = 0;
      return (
        n !== null &&
          ((r = n.fontStyle), (i = n.foregroundId), (a = n.backgroundId)),
        ae.set(e, t.languageId, t.tokenType, null, r, i, a)
      );
    }
    pushAttributed(t, n) {
      if (t === null) return this;
      if (t.indexOf(` `) === -1) return e._pushAttributed(this, t, n);
      let r = t.split(/ /g),
        i = this;
      for (let t of r) i = e._pushAttributed(i, t, n);
      return i;
    }
    static _pushAttributed(t, n, r) {
      let i = r.getMetadataForScope(n),
        a = t.scopePath.push(n),
        o = r.themeProvider.themeMatch(a),
        s = e.mergeAttributes(t.tokenAttributes, i, o);
      return new e(t, a, s);
    }
    getScopeNames() {
      return this.scopePath.getSegments();
    }
    getExtensionIfDefined(e) {
      let t = [],
        n = this;
      for (; n && n !== e; )
        (t.push({
          encodedTokenAttributes: n.tokenAttributes,
          scopeNames: n.scopePath.getExtensionIfDefined(
            n.parent?.scopePath ?? null,
          ),
        }),
          (n = n.parent));
      return n === e ? t.reverse() : void 0;
    }
  },
  ct = class e {
    constructor(e, t, n, r, i, a, o, s) {
      ((this.parent = e),
        (this.ruleId = t),
        (this.beginRuleCapturedEOL = i),
        (this.endRule = a),
        (this.nameScopesList = o),
        (this.contentNameScopesList = s),
        (this.depth = this.parent ? this.parent.depth + 1 : 1),
        (this._enterPos = n),
        (this._anchorPos = r));
    }
    _stackElementBrand = void 0;
    static NULL = new e(null, 0, 0, 0, !1, null, null, null);
    _enterPos;
    _anchorPos;
    depth;
    equals(t) {
      return t !== null && e._equals(this, t);
    }
    static _equals(e, t) {
      return e === t
        ? !0
        : this._structuralEquals(e, t)
          ? st.equals(e.contentNameScopesList, t.contentNameScopesList)
          : !1;
    }
    static _structuralEquals(e, t) {
      do {
        if (e === t || (!e && !t)) return !0;
        if (
          !e ||
          !t ||
          e.depth !== t.depth ||
          e.ruleId !== t.ruleId ||
          e.endRule !== t.endRule
        )
          return !1;
        ((e = e.parent), (t = t.parent));
      } while (1);
    }
    clone() {
      return this;
    }
    static _reset(e) {
      for (; e; ) ((e._enterPos = -1), (e._anchorPos = -1), (e = e.parent));
    }
    reset() {
      e._reset(this);
    }
    pop() {
      return this.parent;
    }
    safePop() {
      return this.parent ? this.parent : this;
    }
    push(t, n, r, i, a, o, s) {
      return new e(this, t, n, r, i, a, o, s);
    }
    getEnterPos() {
      return this._enterPos;
    }
    getAnchorPos() {
      return this._anchorPos;
    }
    getRule(e) {
      return e.getRule(this.ruleId);
    }
    toString() {
      let e = [];
      return (this._writeString(e, 0), `[` + e.join(`,`) + `]`);
    }
    _writeString(e, t) {
      return (
        this.parent && (t = this.parent._writeString(e, t)),
        (e[t++] =
          `(${this.ruleId}, ${this.nameScopesList?.toString()}, ${this.contentNameScopesList?.toString()})`),
        t
      );
    }
    withContentNameScopesList(e) {
      return this.contentNameScopesList === e
        ? this
        : this.parent.push(
            this.ruleId,
            this._enterPos,
            this._anchorPos,
            this.beginRuleCapturedEOL,
            this.endRule,
            this.nameScopesList,
            e,
          );
    }
    withEndRule(t) {
      return this.endRule === t
        ? this
        : new e(
            this.parent,
            this.ruleId,
            this._enterPos,
            this._anchorPos,
            this.beginRuleCapturedEOL,
            t,
            this.nameScopesList,
            this.contentNameScopesList,
          );
    }
    hasSameRuleAs(e) {
      let t = this;
      for (; t && t._enterPos === e._enterPos; ) {
        if (t.ruleId === e.ruleId) return !0;
        t = t.parent;
      }
      return !1;
    }
    toStateStackFrame() {
      return {
        ruleId: je(this.ruleId),
        beginRuleCapturedEOL: this.beginRuleCapturedEOL,
        endRule: this.endRule,
        nameScopesList:
          this.nameScopesList?.getExtensionIfDefined(
            this.parent?.nameScopesList ?? null,
          ) ?? [],
        contentNameScopesList:
          this.contentNameScopesList?.getExtensionIfDefined(
            this.nameScopesList,
          ) ?? [],
      };
    }
    static pushFrame(t, n) {
      let r = st.fromExtension(t?.nameScopesList ?? null, n.nameScopesList);
      return new e(
        t,
        Ae(n.ruleId),
        n.enterPos ?? -1,
        n.anchorPos ?? -1,
        n.beginRuleCapturedEOL,
        n.endRule,
        r,
        st.fromExtension(r, n.contentNameScopesList),
      );
    }
  },
  lt = class {
    balancedBracketScopes;
    unbalancedBracketScopes;
    allowAny = !1;
    constructor(e, t) {
      ((this.balancedBracketScopes = e.flatMap((e) =>
        e === `*`
          ? ((this.allowAny = !0), [])
          : ce(e, rt).map((e) => e.matcher),
      )),
        (this.unbalancedBracketScopes = t.flatMap((e) =>
          ce(e, rt).map((e) => e.matcher),
        )));
    }
    get matchesAlways() {
      return this.allowAny && this.unbalancedBracketScopes.length === 0;
    }
    get matchesNever() {
      return this.balancedBracketScopes.length === 0 && !this.allowAny;
    }
    match(e) {
      for (let t of this.unbalancedBracketScopes) if (t(e)) return !1;
      for (let t of this.balancedBracketScopes) if (t(e)) return !0;
      return this.allowAny;
    }
  },
  ut = class {
    constructor(e, t, n, r) {
      ((this.balancedBracketSelectors = r),
        (this._emitBinaryTokens = e),
        (this._tokenTypeOverrides = n),
        (this._lineText = null),
        (this._tokens = []),
        (this._binaryTokens = []),
        (this._lastTokenEndIndex = 0));
    }
    _emitBinaryTokens;
    _lineText;
    _tokens;
    _binaryTokens;
    _lastTokenEndIndex;
    _tokenTypeOverrides;
    produce(e, t) {
      this.produceFromScopes(e.contentNameScopesList, t);
    }
    produceFromScopes(e, t) {
      if (this._lastTokenEndIndex >= t) return;
      if (this._emitBinaryTokens) {
        let n = e?.tokenAttributes ?? 0,
          r = !1;
        if (
          (this.balancedBracketSelectors?.matchesAlways && (r = !0),
          this._tokenTypeOverrides.length > 0 ||
            (this.balancedBracketSelectors &&
              !this.balancedBracketSelectors.matchesAlways &&
              !this.balancedBracketSelectors.matchesNever))
        ) {
          let t = e?.getScopeNames() ?? [];
          for (let e of this._tokenTypeOverrides)
            e.matcher(t) && (n = ae.set(n, 0, oe(e.type), null, -1, 0, 0));
          this.balancedBracketSelectors &&
            (r = this.balancedBracketSelectors.match(t));
        }
        if (
          (r && (n = ae.set(n, 0, 8, r, -1, 0, 0)),
          this._binaryTokens.length > 0 &&
            this._binaryTokens[this._binaryTokens.length - 1] === n)
        ) {
          this._lastTokenEndIndex = t;
          return;
        }
        (this._binaryTokens.push(this._lastTokenEndIndex),
          this._binaryTokens.push(n),
          (this._lastTokenEndIndex = t));
        return;
      }
      let n = e?.getScopeNames() ?? [];
      (this._tokens.push({
        startIndex: this._lastTokenEndIndex,
        endIndex: t,
        scopes: n,
      }),
        (this._lastTokenEndIndex = t));
    }
    getResult(e, t) {
      return (
        this._tokens.length > 0 &&
          this._tokens[this._tokens.length - 1].startIndex === t - 1 &&
          this._tokens.pop(),
        this._tokens.length === 0 &&
          ((this._lastTokenEndIndex = -1),
          this.produce(e, t),
          (this._tokens[this._tokens.length - 1].startIndex = 0)),
        this._tokens
      );
    }
    getBinaryResult(e, t) {
      (this._binaryTokens.length > 0 &&
        this._binaryTokens[this._binaryTokens.length - 2] === t - 1 &&
        (this._binaryTokens.pop(), this._binaryTokens.pop()),
        this._binaryTokens.length === 0 &&
          ((this._lastTokenEndIndex = -1),
          this.produce(e, t),
          (this._binaryTokens[this._binaryTokens.length - 2] = 0)));
      let n = new Uint32Array(this._binaryTokens.length);
      for (let e = 0, t = this._binaryTokens.length; e < t; e++)
        n[e] = this._binaryTokens[e];
      return n;
    }
  },
  dt = class {
    constructor(e, t) {
      ((this._onigLib = t), (this._theme = e));
    }
    _grammars = new Map();
    _rawGrammars = new Map();
    _injectionGrammars = new Map();
    _theme;
    dispose() {
      for (let e of this._grammars.values()) e.dispose();
    }
    setTheme(e) {
      this._theme = e;
    }
    getColorMap() {
      return this._theme.getColorMap();
    }
    addGrammar(e, t) {
      (this._rawGrammars.set(e.scopeName, e),
        t && this._injectionGrammars.set(e.scopeName, t));
    }
    lookup(e) {
      return this._rawGrammars.get(e);
    }
    injections(e) {
      return this._injectionGrammars.get(e);
    }
    getDefaults() {
      return this._theme.getDefaults();
    }
    themeMatch(e) {
      return this._theme.match(e);
    }
    grammarForScopeName(e, t, n, r, i) {
      if (!this._grammars.has(e)) {
        let a = this._rawGrammars.get(e);
        if (!a) return null;
        this._grammars.set(e, tt(e, a, t, n, r, i, this, this._onigLib));
      }
      return this._grammars.get(e);
    }
  },
  ft = class {
    _options;
    _syncRegistry;
    _ensureGrammarCache;
    constructor(e) {
      ((this._options = e),
        (this._syncRegistry = new dt(
          g.createFromRawTheme(e.theme, e.colorMap),
          e.onigLib,
        )),
        (this._ensureGrammarCache = new Map()));
    }
    dispose() {
      this._syncRegistry.dispose();
    }
    setTheme(e, t) {
      this._syncRegistry.setTheme(g.createFromRawTheme(e, t));
    }
    getColorMap() {
      return this._syncRegistry.getColorMap();
    }
    loadGrammarWithEmbeddedLanguages(e, t, n) {
      return this.loadGrammarWithConfiguration(e, t, { embeddedLanguages: n });
    }
    loadGrammarWithConfiguration(e, t, n) {
      return this._loadGrammar(
        e,
        t,
        n.embeddedLanguages,
        n.tokenTypes,
        new lt(
          n.balancedBracketSelectors || [],
          n.unbalancedBracketSelectors || [],
        ),
      );
    }
    loadGrammar(e) {
      return this._loadGrammar(e, 0, null, null, null);
    }
    _loadGrammar(e, t, n, r, i) {
      let a = new he(this._syncRegistry, e);
      for (; a.Q.length > 0; )
        (a.Q.map((e) => this._loadSingleGrammar(e.scopeName)),
          a.processQueue());
      return this._grammarForScopeName(e, t, n, r, i);
    }
    _loadSingleGrammar(e) {
      this._ensureGrammarCache.has(e) ||
        (this._doLoadSingleGrammar(e), this._ensureGrammarCache.set(e, !0));
    }
    _doLoadSingleGrammar(e) {
      let t = this._options.loadGrammar(e);
      if (t) {
        let n =
          typeof this._options.getInjections == `function`
            ? this._options.getInjections(e)
            : void 0;
        this._syncRegistry.addGrammar(t, n);
      }
    }
    addGrammar(e, t = [], n = 0, r = null) {
      return (
        this._syncRegistry.addGrammar(e, t),
        this._grammarForScopeName(e.scopeName, n, r)
      );
    }
    _grammarForScopeName(e, t = 0, n = null, r = null, i = null) {
      return this._syncRegistry.grammarForScopeName(e, t, n, r, i);
    }
  },
  pt = ct.NULL;
const mt = [
  `area`,
  `base`,
  `basefont`,
  `bgsound`,
  `br`,
  `col`,
  `command`,
  `embed`,
  `frame`,
  `hr`,
  `image`,
  `img`,
  `input`,
  `keygen`,
  `link`,
  `meta`,
  `param`,
  `source`,
  `track`,
  `wbr`,
];
var ht = class {
  constructor(e, t, n) {
    ((this.normal = t), (this.property = e), n && (this.space = n));
  }
};
((ht.prototype.normal = {}),
  (ht.prototype.property = {}),
  (ht.prototype.space = void 0));
function gt(e, t) {
  let n = {},
    r = {};
  for (let t of e) (Object.assign(n, t.property), Object.assign(r, t.normal));
  return new ht(n, r, t);
}
function _t(e) {
  return e.toLowerCase();
}
var w = class {
  constructor(e, t) {
    ((this.attribute = t), (this.property = e));
  }
};
((w.prototype.attribute = ``),
  (w.prototype.booleanish = !1),
  (w.prototype.boolean = !1),
  (w.prototype.commaOrSpaceSeparated = !1),
  (w.prototype.commaSeparated = !1),
  (w.prototype.defined = !1),
  (w.prototype.mustUseProperty = !1),
  (w.prototype.number = !1),
  (w.prototype.overloadedBoolean = !1),
  (w.prototype.property = ``),
  (w.prototype.spaceSeparated = !1),
  (w.prototype.space = void 0));
var vt = t({
  boolean: () => T,
  booleanish: () => E,
  commaOrSpaceSeparated: () => k,
  commaSeparated: () => xt,
  number: () => D,
  overloadedBoolean: () => bt,
  spaceSeparated: () => O,
});
let yt = 0;
const T = A(),
  E = A(),
  bt = A(),
  D = A(),
  O = A(),
  xt = A(),
  k = A();
function A() {
  return 2 ** ++yt;
}
const St = Object.keys(vt);
var Ct = class extends w {
  constructor(e, t, n, r) {
    let i = -1;
    if ((super(e, t), wt(this, `space`, r), typeof n == `number`))
      for (; ++i < St.length; ) {
        let e = St[i];
        wt(this, St[i], (n & vt[e]) === vt[e]);
      }
  }
};
Ct.prototype.defined = !0;
function wt(e, t, n) {
  n && (e[t] = n);
}
function Tt(e) {
  let t = {},
    n = {};
  for (let [r, i] of Object.entries(e.properties)) {
    let a = new Ct(r, e.transform(e.attributes || {}, r), i, e.space);
    (e.mustUseProperty &&
      e.mustUseProperty.includes(r) &&
      (a.mustUseProperty = !0),
      (t[r] = a),
      (n[_t(r)] = r),
      (n[_t(a.attribute)] = r));
  }
  return new ht(t, n, e.space);
}
const Et = Tt({
  properties: {
    ariaActiveDescendant: null,
    ariaAtomic: E,
    ariaAutoComplete: null,
    ariaBusy: E,
    ariaChecked: E,
    ariaColCount: D,
    ariaColIndex: D,
    ariaColSpan: D,
    ariaControls: O,
    ariaCurrent: null,
    ariaDescribedBy: O,
    ariaDetails: null,
    ariaDisabled: E,
    ariaDropEffect: O,
    ariaErrorMessage: null,
    ariaExpanded: E,
    ariaFlowTo: O,
    ariaGrabbed: E,
    ariaHasPopup: null,
    ariaHidden: E,
    ariaInvalid: null,
    ariaKeyShortcuts: null,
    ariaLabel: null,
    ariaLabelledBy: O,
    ariaLevel: D,
    ariaLive: null,
    ariaModal: E,
    ariaMultiLine: E,
    ariaMultiSelectable: E,
    ariaOrientation: null,
    ariaOwns: O,
    ariaPlaceholder: null,
    ariaPosInSet: D,
    ariaPressed: E,
    ariaReadOnly: E,
    ariaRelevant: null,
    ariaRequired: E,
    ariaRoleDescription: O,
    ariaRowCount: D,
    ariaRowIndex: D,
    ariaRowSpan: D,
    ariaSelected: E,
    ariaSetSize: D,
    ariaSort: null,
    ariaValueMax: D,
    ariaValueMin: D,
    ariaValueNow: D,
    ariaValueText: null,
    role: null,
  },
  transform(e, t) {
    return t === `role` ? t : `aria-` + t.slice(4).toLowerCase();
  },
});
function Dt(e, t) {
  return t in e ? e[t] : t;
}
function Ot(e, t) {
  return Dt(e, t.toLowerCase());
}
const kt = Tt({
    attributes: {
      acceptcharset: `accept-charset`,
      classname: `class`,
      htmlfor: `for`,
      httpequiv: `http-equiv`,
    },
    mustUseProperty: [`checked`, `multiple`, `muted`, `selected`],
    properties: {
      abbr: null,
      accept: xt,
      acceptCharset: O,
      accessKey: O,
      action: null,
      allow: null,
      allowFullScreen: T,
      allowPaymentRequest: T,
      allowUserMedia: T,
      alt: null,
      as: null,
      async: T,
      autoCapitalize: null,
      autoComplete: O,
      autoFocus: T,
      autoPlay: T,
      blocking: O,
      capture: null,
      charSet: null,
      checked: T,
      cite: null,
      className: O,
      cols: D,
      colSpan: null,
      content: null,
      contentEditable: E,
      controls: T,
      controlsList: O,
      coords: D | xt,
      crossOrigin: null,
      data: null,
      dateTime: null,
      decoding: null,
      default: T,
      defer: T,
      dir: null,
      dirName: null,
      disabled: T,
      download: bt,
      draggable: E,
      encType: null,
      enterKeyHint: null,
      fetchPriority: null,
      form: null,
      formAction: null,
      formEncType: null,
      formMethod: null,
      formNoValidate: T,
      formTarget: null,
      headers: O,
      height: D,
      hidden: bt,
      high: D,
      href: null,
      hrefLang: null,
      htmlFor: O,
      httpEquiv: O,
      id: null,
      imageSizes: null,
      imageSrcSet: null,
      inert: T,
      inputMode: null,
      integrity: null,
      is: null,
      isMap: T,
      itemId: null,
      itemProp: O,
      itemRef: O,
      itemScope: T,
      itemType: O,
      kind: null,
      label: null,
      lang: null,
      language: null,
      list: null,
      loading: null,
      loop: T,
      low: D,
      manifest: null,
      max: null,
      maxLength: D,
      media: null,
      method: null,
      min: null,
      minLength: D,
      multiple: T,
      muted: T,
      name: null,
      nonce: null,
      noModule: T,
      noValidate: T,
      onAbort: null,
      onAfterPrint: null,
      onAuxClick: null,
      onBeforeMatch: null,
      onBeforePrint: null,
      onBeforeToggle: null,
      onBeforeUnload: null,
      onBlur: null,
      onCancel: null,
      onCanPlay: null,
      onCanPlayThrough: null,
      onChange: null,
      onClick: null,
      onClose: null,
      onContextLost: null,
      onContextMenu: null,
      onContextRestored: null,
      onCopy: null,
      onCueChange: null,
      onCut: null,
      onDblClick: null,
      onDrag: null,
      onDragEnd: null,
      onDragEnter: null,
      onDragExit: null,
      onDragLeave: null,
      onDragOver: null,
      onDragStart: null,
      onDrop: null,
      onDurationChange: null,
      onEmptied: null,
      onEnded: null,
      onError: null,
      onFocus: null,
      onFormData: null,
      onHashChange: null,
      onInput: null,
      onInvalid: null,
      onKeyDown: null,
      onKeyPress: null,
      onKeyUp: null,
      onLanguageChange: null,
      onLoad: null,
      onLoadedData: null,
      onLoadedMetadata: null,
      onLoadEnd: null,
      onLoadStart: null,
      onMessage: null,
      onMessageError: null,
      onMouseDown: null,
      onMouseEnter: null,
      onMouseLeave: null,
      onMouseMove: null,
      onMouseOut: null,
      onMouseOver: null,
      onMouseUp: null,
      onOffline: null,
      onOnline: null,
      onPageHide: null,
      onPageShow: null,
      onPaste: null,
      onPause: null,
      onPlay: null,
      onPlaying: null,
      onPopState: null,
      onProgress: null,
      onRateChange: null,
      onRejectionHandled: null,
      onReset: null,
      onResize: null,
      onScroll: null,
      onScrollEnd: null,
      onSecurityPolicyViolation: null,
      onSeeked: null,
      onSeeking: null,
      onSelect: null,
      onSlotChange: null,
      onStalled: null,
      onStorage: null,
      onSubmit: null,
      onSuspend: null,
      onTimeUpdate: null,
      onToggle: null,
      onUnhandledRejection: null,
      onUnload: null,
      onVolumeChange: null,
      onWaiting: null,
      onWheel: null,
      open: T,
      optimum: D,
      pattern: null,
      ping: O,
      placeholder: null,
      playsInline: T,
      popover: null,
      popoverTarget: null,
      popoverTargetAction: null,
      poster: null,
      preload: null,
      readOnly: T,
      referrerPolicy: null,
      rel: O,
      required: T,
      reversed: T,
      rows: D,
      rowSpan: D,
      sandbox: O,
      scope: null,
      scoped: T,
      seamless: T,
      selected: T,
      shadowRootClonable: T,
      shadowRootDelegatesFocus: T,
      shadowRootMode: null,
      shape: null,
      size: D,
      sizes: null,
      slot: null,
      span: D,
      spellCheck: E,
      src: null,
      srcDoc: null,
      srcLang: null,
      srcSet: null,
      start: D,
      step: null,
      style: null,
      tabIndex: D,
      target: null,
      title: null,
      translate: null,
      type: null,
      typeMustMatch: T,
      useMap: null,
      value: E,
      width: D,
      wrap: null,
      writingSuggestions: null,
      align: null,
      aLink: null,
      archive: O,
      axis: null,
      background: null,
      bgColor: null,
      border: D,
      borderColor: null,
      bottomMargin: D,
      cellPadding: null,
      cellSpacing: null,
      char: null,
      charOff: null,
      classId: null,
      clear: null,
      code: null,
      codeBase: null,
      codeType: null,
      color: null,
      compact: T,
      declare: T,
      event: null,
      face: null,
      frame: null,
      frameBorder: null,
      hSpace: D,
      leftMargin: D,
      link: null,
      longDesc: null,
      lowSrc: null,
      marginHeight: D,
      marginWidth: D,
      noResize: T,
      noHref: T,
      noShade: T,
      noWrap: T,
      object: null,
      profile: null,
      prompt: null,
      rev: null,
      rightMargin: D,
      rules: null,
      scheme: null,
      scrolling: E,
      standby: null,
      summary: null,
      text: null,
      topMargin: D,
      valueType: null,
      version: null,
      vAlign: null,
      vLink: null,
      vSpace: D,
      allowTransparency: null,
      autoCorrect: null,
      autoSave: null,
      disablePictureInPicture: T,
      disableRemotePlayback: T,
      prefix: null,
      property: null,
      results: D,
      security: null,
      unselectable: null,
    },
    space: `html`,
    transform: Ot,
  }),
  At = Tt({
    attributes: {
      accentHeight: `accent-height`,
      alignmentBaseline: `alignment-baseline`,
      arabicForm: `arabic-form`,
      baselineShift: `baseline-shift`,
      capHeight: `cap-height`,
      className: `class`,
      clipPath: `clip-path`,
      clipRule: `clip-rule`,
      colorInterpolation: `color-interpolation`,
      colorInterpolationFilters: `color-interpolation-filters`,
      colorProfile: `color-profile`,
      colorRendering: `color-rendering`,
      crossOrigin: `crossorigin`,
      dataType: `datatype`,
      dominantBaseline: `dominant-baseline`,
      enableBackground: `enable-background`,
      fillOpacity: `fill-opacity`,
      fillRule: `fill-rule`,
      floodColor: `flood-color`,
      floodOpacity: `flood-opacity`,
      fontFamily: `font-family`,
      fontSize: `font-size`,
      fontSizeAdjust: `font-size-adjust`,
      fontStretch: `font-stretch`,
      fontStyle: `font-style`,
      fontVariant: `font-variant`,
      fontWeight: `font-weight`,
      glyphName: `glyph-name`,
      glyphOrientationHorizontal: `glyph-orientation-horizontal`,
      glyphOrientationVertical: `glyph-orientation-vertical`,
      hrefLang: `hreflang`,
      horizAdvX: `horiz-adv-x`,
      horizOriginX: `horiz-origin-x`,
      horizOriginY: `horiz-origin-y`,
      imageRendering: `image-rendering`,
      letterSpacing: `letter-spacing`,
      lightingColor: `lighting-color`,
      markerEnd: `marker-end`,
      markerMid: `marker-mid`,
      markerStart: `marker-start`,
      navDown: `nav-down`,
      navDownLeft: `nav-down-left`,
      navDownRight: `nav-down-right`,
      navLeft: `nav-left`,
      navNext: `nav-next`,
      navPrev: `nav-prev`,
      navRight: `nav-right`,
      navUp: `nav-up`,
      navUpLeft: `nav-up-left`,
      navUpRight: `nav-up-right`,
      onAbort: `onabort`,
      onActivate: `onactivate`,
      onAfterPrint: `onafterprint`,
      onBeforePrint: `onbeforeprint`,
      onBegin: `onbegin`,
      onCancel: `oncancel`,
      onCanPlay: `oncanplay`,
      onCanPlayThrough: `oncanplaythrough`,
      onChange: `onchange`,
      onClick: `onclick`,
      onClose: `onclose`,
      onCopy: `oncopy`,
      onCueChange: `oncuechange`,
      onCut: `oncut`,
      onDblClick: `ondblclick`,
      onDrag: `ondrag`,
      onDragEnd: `ondragend`,
      onDragEnter: `ondragenter`,
      onDragExit: `ondragexit`,
      onDragLeave: `ondragleave`,
      onDragOver: `ondragover`,
      onDragStart: `ondragstart`,
      onDrop: `ondrop`,
      onDurationChange: `ondurationchange`,
      onEmptied: `onemptied`,
      onEnd: `onend`,
      onEnded: `onended`,
      onError: `onerror`,
      onFocus: `onfocus`,
      onFocusIn: `onfocusin`,
      onFocusOut: `onfocusout`,
      onHashChange: `onhashchange`,
      onInput: `oninput`,
      onInvalid: `oninvalid`,
      onKeyDown: `onkeydown`,
      onKeyPress: `onkeypress`,
      onKeyUp: `onkeyup`,
      onLoad: `onload`,
      onLoadedData: `onloadeddata`,
      onLoadedMetadata: `onloadedmetadata`,
      onLoadStart: `onloadstart`,
      onMessage: `onmessage`,
      onMouseDown: `onmousedown`,
      onMouseEnter: `onmouseenter`,
      onMouseLeave: `onmouseleave`,
      onMouseMove: `onmousemove`,
      onMouseOut: `onmouseout`,
      onMouseOver: `onmouseover`,
      onMouseUp: `onmouseup`,
      onMouseWheel: `onmousewheel`,
      onOffline: `onoffline`,
      onOnline: `ononline`,
      onPageHide: `onpagehide`,
      onPageShow: `onpageshow`,
      onPaste: `onpaste`,
      onPause: `onpause`,
      onPlay: `onplay`,
      onPlaying: `onplaying`,
      onPopState: `onpopstate`,
      onProgress: `onprogress`,
      onRateChange: `onratechange`,
      onRepeat: `onrepeat`,
      onReset: `onreset`,
      onResize: `onresize`,
      onScroll: `onscroll`,
      onSeeked: `onseeked`,
      onSeeking: `onseeking`,
      onSelect: `onselect`,
      onShow: `onshow`,
      onStalled: `onstalled`,
      onStorage: `onstorage`,
      onSubmit: `onsubmit`,
      onSuspend: `onsuspend`,
      onTimeUpdate: `ontimeupdate`,
      onToggle: `ontoggle`,
      onUnload: `onunload`,
      onVolumeChange: `onvolumechange`,
      onWaiting: `onwaiting`,
      onZoom: `onzoom`,
      overlinePosition: `overline-position`,
      overlineThickness: `overline-thickness`,
      paintOrder: `paint-order`,
      panose1: `panose-1`,
      pointerEvents: `pointer-events`,
      referrerPolicy: `referrerpolicy`,
      renderingIntent: `rendering-intent`,
      shapeRendering: `shape-rendering`,
      stopColor: `stop-color`,
      stopOpacity: `stop-opacity`,
      strikethroughPosition: `strikethrough-position`,
      strikethroughThickness: `strikethrough-thickness`,
      strokeDashArray: `stroke-dasharray`,
      strokeDashOffset: `stroke-dashoffset`,
      strokeLineCap: `stroke-linecap`,
      strokeLineJoin: `stroke-linejoin`,
      strokeMiterLimit: `stroke-miterlimit`,
      strokeOpacity: `stroke-opacity`,
      strokeWidth: `stroke-width`,
      tabIndex: `tabindex`,
      textAnchor: `text-anchor`,
      textDecoration: `text-decoration`,
      textRendering: `text-rendering`,
      transformOrigin: `transform-origin`,
      typeOf: `typeof`,
      underlinePosition: `underline-position`,
      underlineThickness: `underline-thickness`,
      unicodeBidi: `unicode-bidi`,
      unicodeRange: `unicode-range`,
      unitsPerEm: `units-per-em`,
      vAlphabetic: `v-alphabetic`,
      vHanging: `v-hanging`,
      vIdeographic: `v-ideographic`,
      vMathematical: `v-mathematical`,
      vectorEffect: `vector-effect`,
      vertAdvY: `vert-adv-y`,
      vertOriginX: `vert-origin-x`,
      vertOriginY: `vert-origin-y`,
      wordSpacing: `word-spacing`,
      writingMode: `writing-mode`,
      xHeight: `x-height`,
      playbackOrder: `playbackorder`,
      timelineBegin: `timelinebegin`,
    },
    properties: {
      about: k,
      accentHeight: D,
      accumulate: null,
      additive: null,
      alignmentBaseline: null,
      alphabetic: D,
      amplitude: D,
      arabicForm: null,
      ascent: D,
      attributeName: null,
      attributeType: null,
      azimuth: D,
      bandwidth: null,
      baselineShift: null,
      baseFrequency: null,
      baseProfile: null,
      bbox: null,
      begin: null,
      bias: D,
      by: null,
      calcMode: null,
      capHeight: D,
      className: O,
      clip: null,
      clipPath: null,
      clipPathUnits: null,
      clipRule: null,
      color: null,
      colorInterpolation: null,
      colorInterpolationFilters: null,
      colorProfile: null,
      colorRendering: null,
      content: null,
      contentScriptType: null,
      contentStyleType: null,
      crossOrigin: null,
      cursor: null,
      cx: null,
      cy: null,
      d: null,
      dataType: null,
      defaultAction: null,
      descent: D,
      diffuseConstant: D,
      direction: null,
      display: null,
      dur: null,
      divisor: D,
      dominantBaseline: null,
      download: T,
      dx: null,
      dy: null,
      edgeMode: null,
      editable: null,
      elevation: D,
      enableBackground: null,
      end: null,
      event: null,
      exponent: D,
      externalResourcesRequired: null,
      fill: null,
      fillOpacity: D,
      fillRule: null,
      filter: null,
      filterRes: null,
      filterUnits: null,
      floodColor: null,
      floodOpacity: null,
      focusable: null,
      focusHighlight: null,
      fontFamily: null,
      fontSize: null,
      fontSizeAdjust: null,
      fontStretch: null,
      fontStyle: null,
      fontVariant: null,
      fontWeight: null,
      format: null,
      fr: null,
      from: null,
      fx: null,
      fy: null,
      g1: xt,
      g2: xt,
      glyphName: xt,
      glyphOrientationHorizontal: null,
      glyphOrientationVertical: null,
      glyphRef: null,
      gradientTransform: null,
      gradientUnits: null,
      handler: null,
      hanging: D,
      hatchContentUnits: null,
      hatchUnits: null,
      height: null,
      href: null,
      hrefLang: null,
      horizAdvX: D,
      horizOriginX: D,
      horizOriginY: D,
      id: null,
      ideographic: D,
      imageRendering: null,
      initialVisibility: null,
      in: null,
      in2: null,
      intercept: D,
      k: D,
      k1: D,
      k2: D,
      k3: D,
      k4: D,
      kernelMatrix: k,
      kernelUnitLength: null,
      keyPoints: null,
      keySplines: null,
      keyTimes: null,
      kerning: null,
      lang: null,
      lengthAdjust: null,
      letterSpacing: null,
      lightingColor: null,
      limitingConeAngle: D,
      local: null,
      markerEnd: null,
      markerMid: null,
      markerStart: null,
      markerHeight: null,
      markerUnits: null,
      markerWidth: null,
      mask: null,
      maskContentUnits: null,
      maskUnits: null,
      mathematical: null,
      max: null,
      media: null,
      mediaCharacterEncoding: null,
      mediaContentEncodings: null,
      mediaSize: D,
      mediaTime: null,
      method: null,
      min: null,
      mode: null,
      name: null,
      navDown: null,
      navDownLeft: null,
      navDownRight: null,
      navLeft: null,
      navNext: null,
      navPrev: null,
      navRight: null,
      navUp: null,
      navUpLeft: null,
      navUpRight: null,
      numOctaves: null,
      observer: null,
      offset: null,
      onAbort: null,
      onActivate: null,
      onAfterPrint: null,
      onBeforePrint: null,
      onBegin: null,
      onCancel: null,
      onCanPlay: null,
      onCanPlayThrough: null,
      onChange: null,
      onClick: null,
      onClose: null,
      onCopy: null,
      onCueChange: null,
      onCut: null,
      onDblClick: null,
      onDrag: null,
      onDragEnd: null,
      onDragEnter: null,
      onDragExit: null,
      onDragLeave: null,
      onDragOver: null,
      onDragStart: null,
      onDrop: null,
      onDurationChange: null,
      onEmptied: null,
      onEnd: null,
      onEnded: null,
      onError: null,
      onFocus: null,
      onFocusIn: null,
      onFocusOut: null,
      onHashChange: null,
      onInput: null,
      onInvalid: null,
      onKeyDown: null,
      onKeyPress: null,
      onKeyUp: null,
      onLoad: null,
      onLoadedData: null,
      onLoadedMetadata: null,
      onLoadStart: null,
      onMessage: null,
      onMouseDown: null,
      onMouseEnter: null,
      onMouseLeave: null,
      onMouseMove: null,
      onMouseOut: null,
      onMouseOver: null,
      onMouseUp: null,
      onMouseWheel: null,
      onOffline: null,
      onOnline: null,
      onPageHide: null,
      onPageShow: null,
      onPaste: null,
      onPause: null,
      onPlay: null,
      onPlaying: null,
      onPopState: null,
      onProgress: null,
      onRateChange: null,
      onRepeat: null,
      onReset: null,
      onResize: null,
      onScroll: null,
      onSeeked: null,
      onSeeking: null,
      onSelect: null,
      onShow: null,
      onStalled: null,
      onStorage: null,
      onSubmit: null,
      onSuspend: null,
      onTimeUpdate: null,
      onToggle: null,
      onUnload: null,
      onVolumeChange: null,
      onWaiting: null,
      onZoom: null,
      opacity: null,
      operator: null,
      order: null,
      orient: null,
      orientation: null,
      origin: null,
      overflow: null,
      overlay: null,
      overlinePosition: D,
      overlineThickness: D,
      paintOrder: null,
      panose1: null,
      path: null,
      pathLength: D,
      patternContentUnits: null,
      patternTransform: null,
      patternUnits: null,
      phase: null,
      ping: O,
      pitch: null,
      playbackOrder: null,
      pointerEvents: null,
      points: null,
      pointsAtX: D,
      pointsAtY: D,
      pointsAtZ: D,
      preserveAlpha: null,
      preserveAspectRatio: null,
      primitiveUnits: null,
      propagate: null,
      property: k,
      r: null,
      radius: null,
      referrerPolicy: null,
      refX: null,
      refY: null,
      rel: k,
      rev: k,
      renderingIntent: null,
      repeatCount: null,
      repeatDur: null,
      requiredExtensions: k,
      requiredFeatures: k,
      requiredFonts: k,
      requiredFormats: k,
      resource: null,
      restart: null,
      result: null,
      rotate: null,
      rx: null,
      ry: null,
      scale: null,
      seed: null,
      shapeRendering: null,
      side: null,
      slope: null,
      snapshotTime: null,
      specularConstant: D,
      specularExponent: D,
      spreadMethod: null,
      spacing: null,
      startOffset: null,
      stdDeviation: null,
      stemh: null,
      stemv: null,
      stitchTiles: null,
      stopColor: null,
      stopOpacity: null,
      strikethroughPosition: D,
      strikethroughThickness: D,
      string: null,
      stroke: null,
      strokeDashArray: k,
      strokeDashOffset: null,
      strokeLineCap: null,
      strokeLineJoin: null,
      strokeMiterLimit: D,
      strokeOpacity: D,
      strokeWidth: null,
      style: null,
      surfaceScale: D,
      syncBehavior: null,
      syncBehaviorDefault: null,
      syncMaster: null,
      syncTolerance: null,
      syncToleranceDefault: null,
      systemLanguage: k,
      tabIndex: D,
      tableValues: null,
      target: null,
      targetX: D,
      targetY: D,
      textAnchor: null,
      textDecoration: null,
      textRendering: null,
      textLength: null,
      timelineBegin: null,
      title: null,
      transformBehavior: null,
      type: null,
      typeOf: k,
      to: null,
      transform: null,
      transformOrigin: null,
      u1: null,
      u2: null,
      underlinePosition: D,
      underlineThickness: D,
      unicode: null,
      unicodeBidi: null,
      unicodeRange: null,
      unitsPerEm: D,
      values: null,
      vAlphabetic: D,
      vMathematical: D,
      vectorEffect: null,
      vHanging: D,
      vIdeographic: D,
      version: null,
      vertAdvY: D,
      vertOriginX: D,
      vertOriginY: D,
      viewBox: null,
      viewTarget: null,
      visibility: null,
      width: null,
      widths: null,
      wordSpacing: null,
      writingMode: null,
      x: null,
      x1: null,
      x2: null,
      xChannelSelector: null,
      xHeight: D,
      y: null,
      y1: null,
      y2: null,
      yChannelSelector: null,
      z: null,
      zoomAndPan: null,
    },
    space: `svg`,
    transform: Dt,
  }),
  jt = Tt({
    properties: {
      xLinkActuate: null,
      xLinkArcRole: null,
      xLinkHref: null,
      xLinkRole: null,
      xLinkShow: null,
      xLinkTitle: null,
      xLinkType: null,
    },
    space: `xlink`,
    transform(e, t) {
      return `xlink:` + t.slice(5).toLowerCase();
    },
  }),
  Mt = Tt({
    attributes: { xmlnsxlink: `xmlns:xlink` },
    properties: { xmlnsXLink: null, xmlns: null },
    space: `xmlns`,
    transform: Ot,
  }),
  Nt = Tt({
    properties: { xmlBase: null, xmlLang: null, xmlSpace: null },
    space: `xml`,
    transform(e, t) {
      return `xml:` + t.slice(3).toLowerCase();
    },
  }),
  Pt = /[A-Z]/g,
  Ft = /-[a-z]/g,
  It = /^data[-\w.:]+$/i;
function Lt(e, t) {
  let n = _t(t),
    r = t,
    i = w;
  if (n in e.normal) return e.property[e.normal[n]];
  if (n.length > 4 && n.slice(0, 4) === `data` && It.test(t)) {
    if (t.charAt(4) === `-`) {
      let e = t.slice(5).replace(Ft, zt);
      r = `data` + e.charAt(0).toUpperCase() + e.slice(1);
    } else {
      let e = t.slice(4);
      if (!Ft.test(e)) {
        let n = e.replace(Pt, Rt);
        (n.charAt(0) !== `-` && (n = `-` + n), (t = `data` + n));
      }
    }
    i = Ct;
  }
  return new i(r, t);
}
function Rt(e) {
  return `-` + e.toLowerCase();
}
function zt(e) {
  return e.charAt(1).toUpperCase();
}
const Bt = gt([Et, kt, jt, Mt, Nt], `html`),
  Vt = gt([Et, At, jt, Mt, Nt], `svg`),
  Ht = {}.hasOwnProperty;
function Ut(e, t) {
  let n = t || {};
  function r(t, ...n) {
    let i = r.invalid,
      a = r.handlers;
    if (t && Ht.call(t, e)) {
      let n = String(t[e]);
      i = Ht.call(a, n) ? a[n] : r.unknown;
    }
    if (i) return i.call(this, t, ...n);
  }
  return (
    (r.handlers = n.handlers || {}),
    (r.invalid = n.invalid),
    (r.unknown = n.unknown),
    r
  );
}
const Wt = /["&'<>`]/g,
  Gt = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g,
  Kt = /[\x01-\t\v\f\x0E-\x1F\x7F\x81\x8D\x8F\x90\x9D\xA0-\uFFFF]/g,
  qt = /[|\\{}()[\]^$+*?.]/g,
  Jt = new WeakMap();
function Yt(e, t) {
  if (
    ((e = e.replace(t.subset ? Xt(t.subset) : Wt, r)), t.subset || t.escapeOnly)
  )
    return e;
  return e.replace(Gt, n).replace(Kt, r);
  function n(e, n, r) {
    return t.format(
      (e.charCodeAt(0) - 55296) * 1024 + e.charCodeAt(1) - 56320 + 65536,
      r.charCodeAt(n + 2),
      t,
    );
  }
  function r(e, n, r) {
    return t.format(e.charCodeAt(0), r.charCodeAt(n + 1), t);
  }
}
function Xt(e) {
  let t = Jt.get(e);
  return (t || ((t = Zt(e)), Jt.set(e, t)), t);
}
function Zt(e) {
  let t = [],
    n = -1;
  for (; ++n < e.length; ) t.push(e[n].replace(qt, `\\$&`));
  return RegExp(`(?:` + t.join(`|`) + `)`, `g`);
}
const Qt = /[\dA-Fa-f]/;
function $t(e, t, n) {
  let r = `&#x` + e.toString(16).toUpperCase();
  return n && t && !Qt.test(String.fromCharCode(t)) ? r : r + `;`;
}
const en = /\d/;
function tn(e, t, n) {
  let r = `&#` + String(e);
  return n && t && !en.test(String.fromCharCode(t)) ? r : r + `;`;
}
const nn =
    `AElig.AMP.Aacute.Acirc.Agrave.Aring.Atilde.Auml.COPY.Ccedil.ETH.Eacute.Ecirc.Egrave.Euml.GT.Iacute.Icirc.Igrave.Iuml.LT.Ntilde.Oacute.Ocirc.Ograve.Oslash.Otilde.Ouml.QUOT.REG.THORN.Uacute.Ucirc.Ugrave.Uuml.Yacute.aacute.acirc.acute.aelig.agrave.amp.aring.atilde.auml.brvbar.ccedil.cedil.cent.copy.curren.deg.divide.eacute.ecirc.egrave.eth.euml.frac12.frac14.frac34.gt.iacute.icirc.iexcl.igrave.iquest.iuml.laquo.lt.macr.micro.middot.nbsp.not.ntilde.oacute.ocirc.ograve.ordf.ordm.oslash.otilde.ouml.para.plusmn.pound.quot.raquo.reg.sect.shy.sup1.sup2.sup3.szlig.thorn.times.uacute.ucirc.ugrave.uml.uuml.yacute.yen.yuml`.split(
      `.`,
    ),
  rn = {
    nbsp: `\xA0`,
    iexcl: `¡`,
    cent: `¢`,
    pound: `£`,
    curren: `¤`,
    yen: `¥`,
    brvbar: `¦`,
    sect: `§`,
    uml: `¨`,
    copy: `©`,
    ordf: `ª`,
    laquo: `«`,
    not: `¬`,
    shy: `­`,
    reg: `®`,
    macr: `¯`,
    deg: `°`,
    plusmn: `±`,
    sup2: `²`,
    sup3: `³`,
    acute: `´`,
    micro: `µ`,
    para: `¶`,
    middot: `·`,
    cedil: `¸`,
    sup1: `¹`,
    ordm: `º`,
    raquo: `»`,
    frac14: `¼`,
    frac12: `½`,
    frac34: `¾`,
    iquest: `¿`,
    Agrave: `À`,
    Aacute: `Á`,
    Acirc: `Â`,
    Atilde: `Ã`,
    Auml: `Ä`,
    Aring: `Å`,
    AElig: `Æ`,
    Ccedil: `Ç`,
    Egrave: `È`,
    Eacute: `É`,
    Ecirc: `Ê`,
    Euml: `Ë`,
    Igrave: `Ì`,
    Iacute: `Í`,
    Icirc: `Î`,
    Iuml: `Ï`,
    ETH: `Ð`,
    Ntilde: `Ñ`,
    Ograve: `Ò`,
    Oacute: `Ó`,
    Ocirc: `Ô`,
    Otilde: `Õ`,
    Ouml: `Ö`,
    times: `×`,
    Oslash: `Ø`,
    Ugrave: `Ù`,
    Uacute: `Ú`,
    Ucirc: `Û`,
    Uuml: `Ü`,
    Yacute: `Ý`,
    THORN: `Þ`,
    szlig: `ß`,
    agrave: `à`,
    aacute: `á`,
    acirc: `â`,
    atilde: `ã`,
    auml: `ä`,
    aring: `å`,
    aelig: `æ`,
    ccedil: `ç`,
    egrave: `è`,
    eacute: `é`,
    ecirc: `ê`,
    euml: `ë`,
    igrave: `ì`,
    iacute: `í`,
    icirc: `î`,
    iuml: `ï`,
    eth: `ð`,
    ntilde: `ñ`,
    ograve: `ò`,
    oacute: `ó`,
    ocirc: `ô`,
    otilde: `õ`,
    ouml: `ö`,
    divide: `÷`,
    oslash: `ø`,
    ugrave: `ù`,
    uacute: `ú`,
    ucirc: `û`,
    uuml: `ü`,
    yacute: `ý`,
    thorn: `þ`,
    yuml: `ÿ`,
    fnof: `ƒ`,
    Alpha: `Α`,
    Beta: `Β`,
    Gamma: `Γ`,
    Delta: `Δ`,
    Epsilon: `Ε`,
    Zeta: `Ζ`,
    Eta: `Η`,
    Theta: `Θ`,
    Iota: `Ι`,
    Kappa: `Κ`,
    Lambda: `Λ`,
    Mu: `Μ`,
    Nu: `Ν`,
    Xi: `Ξ`,
    Omicron: `Ο`,
    Pi: `Π`,
    Rho: `Ρ`,
    Sigma: `Σ`,
    Tau: `Τ`,
    Upsilon: `Υ`,
    Phi: `Φ`,
    Chi: `Χ`,
    Psi: `Ψ`,
    Omega: `Ω`,
    alpha: `α`,
    beta: `β`,
    gamma: `γ`,
    delta: `δ`,
    epsilon: `ε`,
    zeta: `ζ`,
    eta: `η`,
    theta: `θ`,
    iota: `ι`,
    kappa: `κ`,
    lambda: `λ`,
    mu: `μ`,
    nu: `ν`,
    xi: `ξ`,
    omicron: `ο`,
    pi: `π`,
    rho: `ρ`,
    sigmaf: `ς`,
    sigma: `σ`,
    tau: `τ`,
    upsilon: `υ`,
    phi: `φ`,
    chi: `χ`,
    psi: `ψ`,
    omega: `ω`,
    thetasym: `ϑ`,
    upsih: `ϒ`,
    piv: `ϖ`,
    bull: `•`,
    hellip: `…`,
    prime: `′`,
    Prime: `″`,
    oline: `‾`,
    frasl: `⁄`,
    weierp: `℘`,
    image: `ℑ`,
    real: `ℜ`,
    trade: `™`,
    alefsym: `ℵ`,
    larr: `←`,
    uarr: `↑`,
    rarr: `→`,
    darr: `↓`,
    harr: `↔`,
    crarr: `↵`,
    lArr: `⇐`,
    uArr: `⇑`,
    rArr: `⇒`,
    dArr: `⇓`,
    hArr: `⇔`,
    forall: `∀`,
    part: `∂`,
    exist: `∃`,
    empty: `∅`,
    nabla: `∇`,
    isin: `∈`,
    notin: `∉`,
    ni: `∋`,
    prod: `∏`,
    sum: `∑`,
    minus: `−`,
    lowast: `∗`,
    radic: `√`,
    prop: `∝`,
    infin: `∞`,
    ang: `∠`,
    and: `∧`,
    or: `∨`,
    cap: `∩`,
    cup: `∪`,
    int: `∫`,
    there4: `∴`,
    sim: `∼`,
    cong: `≅`,
    asymp: `≈`,
    ne: `≠`,
    equiv: `≡`,
    le: `≤`,
    ge: `≥`,
    sub: `⊂`,
    sup: `⊃`,
    nsub: `⊄`,
    sube: `⊆`,
    supe: `⊇`,
    oplus: `⊕`,
    otimes: `⊗`,
    perp: `⊥`,
    sdot: `⋅`,
    lceil: `⌈`,
    rceil: `⌉`,
    lfloor: `⌊`,
    rfloor: `⌋`,
    lang: `〈`,
    rang: `〉`,
    loz: `◊`,
    spades: `♠`,
    clubs: `♣`,
    hearts: `♥`,
    diams: `♦`,
    quot: `"`,
    amp: `&`,
    lt: `<`,
    gt: `>`,
    OElig: `Œ`,
    oelig: `œ`,
    Scaron: `Š`,
    scaron: `š`,
    Yuml: `Ÿ`,
    circ: `ˆ`,
    tilde: `˜`,
    ensp: ` `,
    emsp: ` `,
    thinsp: ` `,
    zwnj: `‌`,
    zwj: `‍`,
    lrm: `‎`,
    rlm: `‏`,
    ndash: `–`,
    mdash: `—`,
    lsquo: `‘`,
    rsquo: `’`,
    sbquo: `‚`,
    ldquo: `“`,
    rdquo: `”`,
    bdquo: `„`,
    dagger: `†`,
    Dagger: `‡`,
    permil: `‰`,
    lsaquo: `‹`,
    rsaquo: `›`,
    euro: `€`,
  },
  an = [`cent`, `copy`, `divide`, `gt`, `lt`, `not`, `para`, `times`],
  on = {}.hasOwnProperty,
  sn = {};
let cn;
for (cn in rn) on.call(rn, cn) && (sn[rn[cn]] = cn);
const ln = /[^\dA-Za-z]/;
function un(e, t, n, r) {
  let i = String.fromCharCode(e);
  if (on.call(sn, i)) {
    let e = sn[i],
      a = `&` + e;
    return n &&
      nn.includes(e) &&
      !an.includes(e) &&
      (!r || (t && t !== 61 && ln.test(String.fromCharCode(t))))
      ? a
      : a + `;`;
  }
  return ``;
}
function dn(e, t, n) {
  let r = $t(e, t, n.omitOptionalSemicolons),
    i;
  if (
    ((n.useNamedReferences || n.useShortestReferences) &&
      (i = un(e, t, n.omitOptionalSemicolons, n.attribute)),
    (n.useShortestReferences || !i) && n.useShortestReferences)
  ) {
    let i = tn(e, t, n.omitOptionalSemicolons);
    i.length < r.length && (r = i);
  }
  return i && (!n.useShortestReferences || i.length < r.length) ? i : r;
}
function fn(e, t) {
  return Yt(e, Object.assign({ format: dn }, t));
}
const pn = /^>|^->|<!--|-->|--!>|<!-$/g,
  mn = [`>`],
  hn = [`<`, `>`];
function gn(e, t, n, r) {
  return r.settings.bogusComments
    ? `<?` +
        fn(
          e.value,
          Object.assign({}, r.settings.characterReferences, { subset: mn }),
        ) +
        `>`
    : `<!--` + e.value.replace(pn, i) + `-->`;
  function i(e) {
    return fn(
      e,
      Object.assign({}, r.settings.characterReferences, { subset: hn }),
    );
  }
}
function _n(e, t, n, r) {
  return (
    `<!` +
    (r.settings.upperDoctype ? `DOCTYPE` : `doctype`) +
    (r.settings.tightDoctype ? `` : ` `) +
    `html>`
  );
}
function vn(e, t) {
  let n = String(e);
  if (typeof t != `string`) throw TypeError(`Expected character`);
  let r = 0,
    i = n.indexOf(t);
  for (; i !== -1; ) (r++, (i = n.indexOf(t, i + t.length)));
  return r;
}
function yn(e, t) {
  let n = t || {};
  return (e[e.length - 1] === `` ? [...e, ``] : e)
    .join((n.padRight ? ` ` : ``) + `,` + (n.padLeft === !1 ? `` : ` `))
    .trim();
}
function bn(e) {
  return e.join(` `).trim();
}
const xn = /[ \t\n\f\r]/g;
function Sn(e) {
  return typeof e == `object` ? e.type === `text` && Cn(e.value) : Cn(e);
}
function Cn(e) {
  return e.replace(xn, ``) === ``;
}
const j = En(1),
  wn = En(-1),
  Tn = [];
function En(e) {
  return t;
  function t(t, n, r) {
    let i = t ? t.children : Tn,
      a = (n || 0) + e,
      o = i[a];
    if (!r) for (; o && Sn(o); ) ((a += e), (o = i[a]));
    return o;
  }
}
const Dn = {}.hasOwnProperty;
function On(e) {
  return t;
  function t(t, n, r) {
    return Dn.call(e, t.tagName) && e[t.tagName](t, n, r);
  }
}
const kn = On({
  body: Mn,
  caption: An,
  colgroup: An,
  dd: In,
  dt: Fn,
  head: An,
  html: jn,
  li: Pn,
  optgroup: Rn,
  option: zn,
  p: Nn,
  rp: Ln,
  rt: Ln,
  tbody: Vn,
  td: Wn,
  tfoot: Hn,
  th: Wn,
  thead: Bn,
  tr: Un,
});
function An(e, t, n) {
  let r = j(n, t, !0);
  return (
    !r ||
    (r.type !== `comment` && !(r.type === `text` && Sn(r.value.charAt(0))))
  );
}
function jn(e, t, n) {
  let r = j(n, t);
  return !r || r.type !== `comment`;
}
function Mn(e, t, n) {
  let r = j(n, t);
  return !r || r.type !== `comment`;
}
function Nn(e, t, n) {
  let r = j(n, t);
  return r
    ? r.type === `element` &&
        (r.tagName === `address` ||
          r.tagName === `article` ||
          r.tagName === `aside` ||
          r.tagName === `blockquote` ||
          r.tagName === `details` ||
          r.tagName === `div` ||
          r.tagName === `dl` ||
          r.tagName === `fieldset` ||
          r.tagName === `figcaption` ||
          r.tagName === `figure` ||
          r.tagName === `footer` ||
          r.tagName === `form` ||
          r.tagName === `h1` ||
          r.tagName === `h2` ||
          r.tagName === `h3` ||
          r.tagName === `h4` ||
          r.tagName === `h5` ||
          r.tagName === `h6` ||
          r.tagName === `header` ||
          r.tagName === `hgroup` ||
          r.tagName === `hr` ||
          r.tagName === `main` ||
          r.tagName === `menu` ||
          r.tagName === `nav` ||
          r.tagName === `ol` ||
          r.tagName === `p` ||
          r.tagName === `pre` ||
          r.tagName === `section` ||
          r.tagName === `table` ||
          r.tagName === `ul`)
    : !n ||
        n.type !== `element` ||
        (n.tagName !== `a` &&
          n.tagName !== `audio` &&
          n.tagName !== `del` &&
          n.tagName !== `ins` &&
          n.tagName !== `map` &&
          n.tagName !== `noscript` &&
          n.tagName !== `video`);
}
function Pn(e, t, n) {
  let r = j(n, t);
  return !r || (r.type === `element` && r.tagName === `li`);
}
function Fn(e, t, n) {
  let r = j(n, t);
  return !(
    !r ||
    r.type !== `element` ||
    (r.tagName !== `dt` && r.tagName !== `dd`)
  );
}
function In(e, t, n) {
  let r = j(n, t);
  return (
    !r || (r.type === `element` && (r.tagName === `dt` || r.tagName === `dd`))
  );
}
function Ln(e, t, n) {
  let r = j(n, t);
  return (
    !r || (r.type === `element` && (r.tagName === `rp` || r.tagName === `rt`))
  );
}
function Rn(e, t, n) {
  let r = j(n, t);
  return !r || (r.type === `element` && r.tagName === `optgroup`);
}
function zn(e, t, n) {
  let r = j(n, t);
  return (
    !r ||
    (r.type === `element` &&
      (r.tagName === `option` || r.tagName === `optgroup`))
  );
}
function Bn(e, t, n) {
  let r = j(n, t);
  return !(
    !r ||
    r.type !== `element` ||
    (r.tagName !== `tbody` && r.tagName !== `tfoot`)
  );
}
function Vn(e, t, n) {
  let r = j(n, t);
  return (
    !r ||
    (r.type === `element` && (r.tagName === `tbody` || r.tagName === `tfoot`))
  );
}
function Hn(e, t, n) {
  return !j(n, t);
}
function Un(e, t, n) {
  let r = j(n, t);
  return !r || (r.type === `element` && r.tagName === `tr`);
}
function Wn(e, t, n) {
  let r = j(n, t);
  return (
    !r || (r.type === `element` && (r.tagName === `td` || r.tagName === `th`))
  );
}
const Gn = On({ body: Jn, colgroup: Yn, head: qn, html: Kn, tbody: Xn });
function Kn(e) {
  let t = j(e, -1);
  return !t || t.type !== `comment`;
}
function qn(e) {
  let t = new Set();
  for (let n of e.children)
    if (
      n.type === `element` &&
      (n.tagName === `base` || n.tagName === `title`)
    ) {
      if (t.has(n.tagName)) return !1;
      t.add(n.tagName);
    }
  let n = e.children[0];
  return !n || n.type === `element`;
}
function Jn(e) {
  let t = j(e, -1, !0);
  return (
    !t ||
    (t.type !== `comment` &&
      !(t.type === `text` && Sn(t.value.charAt(0))) &&
      (t.type !== `element` ||
        (t.tagName !== `meta` &&
          t.tagName !== `link` &&
          t.tagName !== `script` &&
          t.tagName !== `style` &&
          t.tagName !== `template`)))
  );
}
function Yn(e, t, n) {
  let r = wn(n, t),
    i = j(e, -1, !0);
  return n &&
    r &&
    r.type === `element` &&
    r.tagName === `colgroup` &&
    kn(r, n.children.indexOf(r), n)
    ? !1
    : !!(i && i.type === `element` && i.tagName === `col`);
}
function Xn(e, t, n) {
  let r = wn(n, t),
    i = j(e, -1);
  return n &&
    r &&
    r.type === `element` &&
    (r.tagName === `thead` || r.tagName === `tbody`) &&
    kn(r, n.children.indexOf(r), n)
    ? !1
    : !!(i && i.type === `element` && i.tagName === `tr`);
}
const Zn = {
  name: [
    [
      `	
\f\r &/=>`.split(``),
      `	
\f\r "&'/=>\``.split(``),
    ],
    [
      `\0	
\f\r "&'/<=>`.split(``),
      `\0	
\f\r "&'/<=>\``.split(``),
    ],
  ],
  unquoted: [
    [
      `	
\f\r &>`.split(``),
      `\0	
\f\r "&'<=>\``.split(``),
    ],
    [
      `\0	
\f\r "&'<=>\``.split(``),
      `\0	
\f\r "&'<=>\``.split(``),
    ],
  ],
  single: [
    [`&'`.split(``), `"&'\``.split(``)],
    [`\0&'`.split(``), `\0"&'\``.split(``)],
  ],
  double: [
    [`"&`.split(``), `"&'\``.split(``)],
    [`\0"&`.split(``), `\0"&'\``.split(``)],
  ],
};
function Qn(e, t, n, r) {
  let i = r.schema,
    a = i.space !== `svg` && r.settings.omitOptionalTags,
    o =
      i.space === `svg`
        ? r.settings.closeEmptyElements
        : r.settings.voids.includes(e.tagName.toLowerCase()),
    s = [],
    c;
  i.space === `html` && e.tagName === `svg` && (r.schema = Vt);
  let l = $n(r, e.properties),
    u = r.all(i.space === `html` && e.tagName === `template` ? e.content : e);
  return (
    (r.schema = i),
    u && (o = !1),
    (l || !a || !Gn(e, t, n)) &&
      (s.push(`<`, e.tagName, l ? ` ` + l : ``),
      o &&
        (i.space === `svg` || r.settings.closeSelfClosing) &&
        ((c = l.charAt(l.length - 1)),
        (!r.settings.tightSelfClosing ||
          c === `/` ||
          (c && c !== `"` && c !== `'`)) &&
          s.push(` `),
        s.push(`/`)),
      s.push(`>`)),
    s.push(u),
    !o && (!a || !kn(e, t, n)) && s.push(`</` + e.tagName + `>`),
    s.join(``)
  );
}
function $n(e, t) {
  let n = [],
    r = -1,
    i;
  if (t) {
    for (i in t)
      if (t[i] !== null && t[i] !== void 0) {
        let r = er(e, i, t[i]);
        r && n.push(r);
      }
  }
  for (; ++r < n.length; ) {
    let t = e.settings.tightAttributes ? n[r].charAt(n[r].length - 1) : void 0;
    r !== n.length - 1 && t !== `"` && t !== `'` && (n[r] += ` `);
  }
  return n.join(``);
}
function er(e, t, n) {
  let r = Lt(e.schema, t),
    i = e.settings.allowParseErrors && e.schema.space === `html` ? 0 : 1,
    a = +!e.settings.allowDangerousCharacters,
    o = e.quote,
    s;
  if (
    (r.overloadedBoolean && (n === r.attribute || n === ``)
      ? (n = !0)
      : (r.boolean || r.overloadedBoolean) &&
        (typeof n != `string` || n === r.attribute || n === ``) &&
        (n = !!n),
    n == null || n === !1 || (typeof n == `number` && Number.isNaN(n)))
  )
    return ``;
  let c = fn(
    r.attribute,
    Object.assign({}, e.settings.characterReferences, {
      subset: Zn.name[i][a],
    }),
  );
  return n === !0 ||
    ((n = Array.isArray(n)
      ? (r.commaSeparated ? yn : bn)(n, {
          padLeft: !e.settings.tightCommaSeparatedLists,
        })
      : String(n)),
    e.settings.collapseEmptyAttributes && !n)
    ? c
    : (e.settings.preferUnquoted &&
        (s = fn(
          n,
          Object.assign({}, e.settings.characterReferences, {
            attribute: !0,
            subset: Zn.unquoted[i][a],
          }),
        )),
      s !== n &&
        (e.settings.quoteSmart &&
          vn(n, o) > vn(n, e.alternative) &&
          (o = e.alternative),
        (s =
          o +
          fn(
            n,
            Object.assign({}, e.settings.characterReferences, {
              subset: (o === `'` ? Zn.single : Zn.double)[i][a],
              attribute: !0,
            }),
          ) +
          o)),
      c + (s && `=` + s));
}
const tr = [`<`, `&`];
function nr(e, t, n, r) {
  return n &&
    n.type === `element` &&
    (n.tagName === `script` || n.tagName === `style`)
    ? e.value
    : fn(
        e.value,
        Object.assign({}, r.settings.characterReferences, { subset: tr }),
      );
}
function rr(e, t, n, r) {
  return r.settings.allowDangerousHtml ? e.value : nr(e, t, n, r);
}
function ir(e, t, n, r) {
  return r.all(e);
}
const ar = Ut(`type`, {
  invalid: or,
  unknown: sr,
  handlers: {
    comment: gn,
    doctype: _n,
    element: Qn,
    raw: rr,
    root: ir,
    text: nr,
  },
});
function or(e) {
  throw Error("Expected node, not `" + e + "`");
}
function sr(e) {
  throw Error("Cannot compile unknown node `" + e.type + "`");
}
const cr = {},
  lr = {},
  ur = [];
function dr(e, t) {
  let n = t || cr,
    r = n.quote || `"`,
    i = r === `"` ? `'` : `"`;
  if (r !== `"` && r !== `'`)
    throw Error("Invalid quote `" + r + "`, expected `'` or `\"`");
  return {
    one: fr,
    all: pr,
    settings: {
      omitOptionalTags: n.omitOptionalTags || !1,
      allowParseErrors: n.allowParseErrors || !1,
      allowDangerousCharacters: n.allowDangerousCharacters || !1,
      quoteSmart: n.quoteSmart || !1,
      preferUnquoted: n.preferUnquoted || !1,
      tightAttributes: n.tightAttributes || !1,
      upperDoctype: n.upperDoctype || !1,
      tightDoctype: n.tightDoctype || !1,
      bogusComments: n.bogusComments || !1,
      tightCommaSeparatedLists: n.tightCommaSeparatedLists || !1,
      tightSelfClosing: n.tightSelfClosing || !1,
      collapseEmptyAttributes: n.collapseEmptyAttributes || !1,
      allowDangerousHtml: n.allowDangerousHtml || !1,
      voids: n.voids || mt,
      characterReferences: n.characterReferences || lr,
      closeSelfClosing: n.closeSelfClosing || !1,
      closeEmptyElements: n.closeEmptyElements || !1,
    },
    schema: n.space === `svg` ? Vt : Bt,
    quote: r,
    alternative: i,
  }.one(Array.isArray(e) ? { type: `root`, children: e } : e, void 0, void 0);
}
function fr(e, t, n) {
  return ar(e, t, n, this);
}
function pr(e) {
  let t = [],
    n = (e && e.children) || ur,
    r = -1;
  for (; ++r < n.length; ) t[r] = this.one(n[r], r, e);
  return t.join(``);
}
function mr(e, t) {
  let n = typeof e == `string` ? {} : { ...e.colorReplacements },
    r = typeof e == `string` ? e : e.name;
  for (let [e, i] of Object.entries(t?.colorReplacements || {}))
    typeof i == `string` ? (n[e] = i) : e === r && Object.assign(n, i);
  return n;
}
function M(e, t) {
  return e && (t?.[e?.toLowerCase()] || e);
}
function hr(e) {
  return Array.isArray(e) ? e : [e];
}
async function gr(e) {
  return Promise.resolve(typeof e == `function` ? e() : e).then(
    (e) => e.default || e,
  );
}
function _r(e) {
  return !e || [`plaintext`, `txt`, `text`, `plain`].includes(e);
}
function vr(e) {
  return e === `ansi` || _r(e);
}
function yr(e) {
  return e === `none`;
}
function br(e) {
  return yr(e);
}
function xr(e, t) {
  if (!t) return e;
  ((e.properties ||= {}),
    (e.properties.class ||= []),
    typeof e.properties.class == `string` &&
      (e.properties.class = e.properties.class.split(/\s+/g)),
    Array.isArray(e.properties.class) || (e.properties.class = []));
  let n = Array.isArray(t) ? t : t.split(/\s+/g);
  for (let t of n)
    t && !e.properties.class.includes(t) && e.properties.class.push(t);
  return e;
}
function Sr(e, t = !1) {
  if (e.length === 0) return [[``, 0]];
  let n = e.split(/(\r?\n)/g),
    r = 0,
    i = [];
  for (let e = 0; e < n.length; e += 2) {
    let a = t ? n[e] + (n[e + 1] || ``) : n[e];
    (i.push([a, r]), (r += n[e].length), (r += n[e + 1]?.length || 0));
  }
  return i;
}
function Cr(e) {
  let t = Sr(e, !0).map(([e]) => e);
  function n(n) {
    if (n === e.length)
      return { line: t.length - 1, character: t[t.length - 1].length };
    let r = n,
      i = 0;
    for (let e of t) {
      if (r < e.length) break;
      ((r -= e.length), i++);
    }
    return { line: i, character: r };
  }
  function r(e, n) {
    let r = 0;
    for (let n = 0; n < e; n++) r += t[n].length;
    return ((r += n), r);
  }
  return { lines: t, indexToPos: n, posToIndex: r };
}
const wr = `light-dark()`,
  Tr = [`color`, `background-color`];
function Er(e, t) {
  let n = 0,
    r = [];
  for (let i of t)
    (i > n &&
      r.push({ ...e, content: e.content.slice(n, i), offset: e.offset + n }),
      (n = i));
  return (
    n < e.content.length &&
      r.push({ ...e, content: e.content.slice(n), offset: e.offset + n }),
    r
  );
}
function Dr(e, t) {
  let n = Array.from(t instanceof Set ? t : new Set(t)).sort((e, t) => e - t);
  return n.length
    ? e.map((e) =>
        e.flatMap((e) => {
          let t = n
            .filter((t) => e.offset < t && t < e.offset + e.content.length)
            .map((t) => t - e.offset)
            .sort((e, t) => e - t);
          return t.length ? Er(e, t) : e;
        }),
      )
    : e;
}
function Or(e, t, r, i, a = `css-vars`) {
  let o = { content: e.content, explanation: e.explanation, offset: e.offset },
    s = t.map((t) => kr(e.variants[t])),
    c = new Set(s.flatMap((e) => Object.keys(e))),
    l = {},
    u = (e, n) => {
      let i = n === `color` ? `` : n === `background-color` ? `-bg` : `-${n}`;
      return r + t[e] + (n === `color` ? `` : i);
    };
  return (
    s.forEach((e, r) => {
      for (let o of c) {
        let c = e[o] || `inherit`;
        if (r === 0 && i && Tr.includes(o)) {
          if (i === wr && s.length > 1) {
            let e = t.findIndex((e) => e === `light`),
              i = t.findIndex((e) => e === `dark`);
            if (e === -1 || i === -1)
              throw new n(
                'When using `defaultColor: "light-dark()"`, you must provide both `light` and `dark` themes',
              );
            let d = s[e][o] || `inherit`,
              f = s[i][o] || `inherit`;
            ((l[o] = `light-dark(${d}, ${f})`),
              a === `css-vars` && (l[u(r, o)] = c));
          } else l[o] = c;
        } else a === `css-vars` && (l[u(r, o)] = c);
      }
    }),
    (o.htmlStyle = l),
    o
  );
}
function kr(e) {
  let t = {};
  if (
    (e.color && (t.color = e.color),
    e.bgColor && (t[`background-color`] = e.bgColor),
    e.fontStyle)
  ) {
    (e.fontStyle & C.Italic && (t[`font-style`] = `italic`),
      e.fontStyle & C.Bold && (t[`font-weight`] = `bold`));
    let n = [];
    (e.fontStyle & C.Underline && n.push(`underline`),
      e.fontStyle & C.Strikethrough && n.push(`line-through`),
      n.length && (t[`text-decoration`] = n.join(` `)));
  }
  return t;
}
function Ar(e) {
  return typeof e == `string`
    ? e
    : Object.entries(e)
        .map(([e, t]) => `${e}:${t}`)
        .join(`;`);
}
const jr = new WeakMap();
function Mr(e, t) {
  jr.set(e, t);
}
function Nr(e) {
  return jr.get(e);
}
var Pr = class e {
  _stacks = {};
  lang;
  get themes() {
    return Object.keys(this._stacks);
  }
  get theme() {
    return this.themes[0];
  }
  get _stack() {
    return this._stacks[this.theme];
  }
  static initial(t, n) {
    return new e(Object.fromEntries(hr(n).map((e) => [e, pt])), t);
  }
  constructor(...e) {
    if (e.length === 2) {
      let [t, n] = e;
      ((this.lang = n), (this._stacks = t));
    } else {
      let [t, n, r] = e;
      ((this.lang = n), (this._stacks = { [r]: t }));
    }
  }
  getInternalStack(e = this.theme) {
    return this._stacks[e];
  }
  getScopes(e = this.theme) {
    return Fr(this._stacks[e]);
  }
  toJSON() {
    return {
      lang: this.lang,
      theme: this.theme,
      themes: this.themes,
      scopes: this.getScopes(),
    };
  }
};
function Fr(e) {
  let t = [],
    n = new Set();
  function r(e) {
    if (n.has(e)) return;
    n.add(e);
    let i = e?.nameScopesList?.scopeName;
    (i && t.push(i), e.parent && r(e.parent));
  }
  return (r(e), t);
}
function Ir(e, t) {
  if (!(e instanceof Pr)) throw new n(`Invalid grammar state`);
  return e.getInternalStack(t);
}
function Lr() {
  let e = new WeakMap();
  function t(t) {
    if (!e.has(t.meta)) {
      let r = function (e) {
          if (typeof e == `number`) {
            if (e < 0 || e > t.source.length)
              throw new n(
                `Invalid decoration offset: ${e}. Code length: ${t.source.length}`,
              );
            return { ...i.indexToPos(e), offset: e };
          }
          {
            let t = i.lines[e.line];
            if (t === void 0)
              throw new n(
                `Invalid decoration position ${JSON.stringify(e)}. Lines length: ${i.lines.length}`,
              );
            let r = e.character;
            if ((r < 0 && (r = t.length + r), r < 0 || r > t.length))
              throw new n(
                `Invalid decoration position ${JSON.stringify(e)}. Line ${e.line} length: ${t.length}`,
              );
            return { ...e, character: r, offset: i.posToIndex(e.line, r) };
          }
        },
        i = Cr(t.source),
        a = (t.options.decorations || []).map((e) => ({
          ...e,
          start: r(e.start),
          end: r(e.end),
        }));
      (Rr(a),
        e.set(t.meta, { decorations: a, converter: i, source: t.source }));
    }
    return e.get(t.meta);
  }
  return {
    name: `shiki:decorations`,
    tokens(e) {
      if (this.options.decorations?.length)
        return Dr(
          e,
          t(this).decorations.flatMap((e) => [e.start.offset, e.end.offset]),
        );
    },
    code(e) {
      if (!this.options.decorations?.length) return;
      let r = t(this),
        i = Array.from(e.children).filter(
          (e) => e.type === `element` && e.tagName === `span`,
        );
      if (i.length !== r.converter.lines.length)
        throw new n(
          `Number of lines in code element (${i.length}) does not match the number of lines in the source (${r.converter.lines.length}). Failed to apply decorations.`,
        );
      function a(e, t, r, a) {
        let o = i[e],
          c = ``,
          l = -1,
          u = -1;
        if (
          (t === 0 && (l = 0),
          r === 0 && (u = 0),
          r === 1 / 0 && (u = o.children.length),
          l === -1 || u === -1)
        )
          for (let e = 0; e < o.children.length; e++)
            ((c += zr(o.children[e])),
              l === -1 && c.length === t && (l = e + 1),
              u === -1 && c.length === r && (u = e + 1));
        if (l === -1)
          throw new n(
            `Failed to find start index for decoration ${JSON.stringify(a.start)}`,
          );
        if (u === -1)
          throw new n(
            `Failed to find end index for decoration ${JSON.stringify(a.end)}`,
          );
        let d = o.children.slice(l, u);
        if (!a.alwaysWrap && d.length === o.children.length) s(o, a, `line`);
        else if (!a.alwaysWrap && d.length === 1 && d[0].type === `element`)
          s(d[0], a, `token`);
        else {
          let e = {
            type: `element`,
            tagName: `span`,
            properties: {},
            children: d,
          };
          (s(e, a, `wrapper`), o.children.splice(l, d.length, e));
        }
      }
      function o(e, t) {
        i[e] = s(i[e], t, `line`);
      }
      function s(e, t, n) {
        let r = t.properties || {},
          i = t.transform || ((e) => e);
        return (
          (e.tagName = t.tagName || `span`),
          (e.properties = { ...e.properties, ...r, class: e.properties.class }),
          t.properties?.class && xr(e, t.properties.class),
          (e = i(e, n) || e),
          e
        );
      }
      let c = [],
        l = r.decorations.sort(
          (e, t) =>
            t.start.offset - e.start.offset || e.end.offset - t.end.offset,
        );
      for (let e of l) {
        let { start: t, end: n } = e;
        if (t.line === n.line) a(t.line, t.character, n.character, e);
        else if (t.line < n.line) {
          a(t.line, t.character, 1 / 0, e);
          for (let r = t.line + 1; r < n.line; r++) c.unshift(() => o(r, e));
          a(n.line, 0, n.character, e);
        }
      }
      c.forEach((e) => e());
    },
  };
}
function Rr(e) {
  for (let t = 0; t < e.length; t++) {
    let r = e[t];
    if (r.start.offset > r.end.offset)
      throw new n(
        `Invalid decoration range: ${JSON.stringify(r.start)} - ${JSON.stringify(r.end)}`,
      );
    for (let i = t + 1; i < e.length; i++) {
      let t = e[i],
        a = r.start.offset <= t.start.offset && t.start.offset < r.end.offset,
        o = r.start.offset < t.end.offset && t.end.offset <= r.end.offset,
        s = t.start.offset <= r.start.offset && r.start.offset < t.end.offset,
        c = t.start.offset < r.end.offset && r.end.offset <= t.end.offset;
      if (a || o || s || c) {
        if (
          (a && o) ||
          (s && c) ||
          (s && r.start.offset === r.end.offset) ||
          (o && t.start.offset === t.end.offset)
        )
          continue;
        throw new n(
          `Decorations ${JSON.stringify(r.start)} and ${JSON.stringify(t.start)} intersect.`,
        );
      }
    }
  }
}
function zr(e) {
  return e.type === `text`
    ? e.value
    : e.type === `element`
      ? e.children.map(zr).join(``)
      : ``;
}
const Br = [Lr()];
function Vr(e) {
  let t = Hr(e.transformers || []);
  return [...t.pre, ...t.normal, ...t.post, ...Br];
}
function Hr(e) {
  let t = [],
    n = [],
    r = [];
  for (let i of e)
    switch (i.enforce) {
      case `pre`:
        t.push(i);
        break;
      case `post`:
        n.push(i);
        break;
      default:
        r.push(i);
    }
  return { pre: t, post: n, normal: r };
}
var Ur = [
    `black`,
    `red`,
    `green`,
    `yellow`,
    `blue`,
    `magenta`,
    `cyan`,
    `white`,
    `brightBlack`,
    `brightRed`,
    `brightGreen`,
    `brightYellow`,
    `brightBlue`,
    `brightMagenta`,
    `brightCyan`,
    `brightWhite`,
  ],
  Wr = {
    1: `bold`,
    2: `dim`,
    3: `italic`,
    4: `underline`,
    7: `reverse`,
    8: `hidden`,
    9: `strikethrough`,
  };
function Gr(e, t) {
  let n = e.indexOf(`\x1B`, t);
  if (n !== -1 && e[n + 1] === `[`) {
    let t = e.indexOf(`m`, n);
    if (t !== -1)
      return {
        sequence: e.substring(n + 2, t).split(`;`),
        startPosition: n,
        position: t + 1,
      };
  }
  return { position: e.length };
}
function Kr(e) {
  let t = e.shift();
  if (t === `2`) {
    let t = e.splice(0, 3).map((e) => Number.parseInt(e));
    return t.length !== 3 || t.some((e) => Number.isNaN(e))
      ? void 0
      : { type: `rgb`, rgb: t };
  }
  if (t === `5`) {
    let t = e.shift();
    if (t) return { type: `table`, index: Number(t) };
  }
}
function qr(e) {
  let t = [];
  for (; e.length > 0; ) {
    let n = e.shift();
    if (!n) continue;
    let r = Number.parseInt(n);
    if (!Number.isNaN(r)) {
      if (r === 0) t.push({ type: `resetAll` });
      else if (r <= 9) Wr[r] && t.push({ type: `setDecoration`, value: Wr[r] });
      else if (r <= 29) {
        let e = Wr[r - 20];
        e &&
          (t.push({ type: `resetDecoration`, value: e }),
          e === `dim` && t.push({ type: `resetDecoration`, value: `bold` }));
      } else if (r <= 37)
        t.push({
          type: `setForegroundColor`,
          value: { type: `named`, name: Ur[r - 30] },
        });
      else if (r === 38) {
        let n = Kr(e);
        n && t.push({ type: `setForegroundColor`, value: n });
      } else if (r === 39) t.push({ type: `resetForegroundColor` });
      else if (r <= 47)
        t.push({
          type: `setBackgroundColor`,
          value: { type: `named`, name: Ur[r - 40] },
        });
      else if (r === 48) {
        let n = Kr(e);
        n && t.push({ type: `setBackgroundColor`, value: n });
      } else
        r === 49
          ? t.push({ type: `resetBackgroundColor` })
          : r === 53
            ? t.push({ type: `setDecoration`, value: `overline` })
            : r === 55
              ? t.push({ type: `resetDecoration`, value: `overline` })
              : r >= 90 && r <= 97
                ? t.push({
                    type: `setForegroundColor`,
                    value: { type: `named`, name: Ur[r - 90 + 8] },
                  })
                : r >= 100 &&
                  r <= 107 &&
                  t.push({
                    type: `setBackgroundColor`,
                    value: { type: `named`, name: Ur[r - 100 + 8] },
                  });
    }
  }
  return t;
}
function Jr() {
  let e = null,
    t = null,
    n = new Set();
  return {
    parse(r) {
      let i = [],
        a = 0;
      do {
        let o = Gr(r, a),
          s = o.sequence ? r.substring(a, o.startPosition) : r.substring(a);
        if (
          (s.length > 0 &&
            i.push({
              value: s,
              foreground: e,
              background: t,
              decorations: new Set(n),
            }),
          o.sequence)
        ) {
          let r = qr(o.sequence);
          for (let i of r)
            i.type === `resetAll`
              ? ((e = null), (t = null), n.clear())
              : i.type === `resetForegroundColor`
                ? (e = null)
                : i.type === `resetBackgroundColor`
                  ? (t = null)
                  : i.type === `resetDecoration` && n.delete(i.value);
          for (let i of r)
            i.type === `setForegroundColor`
              ? (e = i.value)
              : i.type === `setBackgroundColor`
                ? (t = i.value)
                : i.type === `setDecoration` && n.add(i.value);
        }
        a = o.position;
      } while (a < r.length);
      return i;
    },
  };
}
var Yr = {
  black: `#000000`,
  red: `#bb0000`,
  green: `#00bb00`,
  yellow: `#bbbb00`,
  blue: `#0000bb`,
  magenta: `#ff00ff`,
  cyan: `#00bbbb`,
  white: `#eeeeee`,
  brightBlack: `#555555`,
  brightRed: `#ff5555`,
  brightGreen: `#00ff00`,
  brightYellow: `#ffff55`,
  brightBlue: `#5555ff`,
  brightMagenta: `#ff55ff`,
  brightCyan: `#55ffff`,
  brightWhite: `#ffffff`,
};
function Xr(e = Yr) {
  function t(t) {
    return e[t];
  }
  function n(e) {
    return `#${e.map((e) => Math.max(0, Math.min(e, 255)).toString(16).padStart(2, `0`)).join(``)}`;
  }
  let r;
  function i() {
    if (r) return r;
    r = [];
    for (let e = 0; e < Ur.length; e++) r.push(t(Ur[e]));
    let e = [0, 95, 135, 175, 215, 255];
    for (let t = 0; t < 6; t++)
      for (let i = 0; i < 6; i++)
        for (let a = 0; a < 6; a++) r.push(n([e[t], e[i], e[a]]));
    let i = 8;
    for (let e = 0; e < 24; e++, i += 10) r.push(n([i, i, i]));
    return r;
  }
  function a(e) {
    return i()[e];
  }
  function o(e) {
    switch (e.type) {
      case `named`:
        return t(e.name);
      case `rgb`:
        return n(e.rgb);
      case `table`:
        return a(e.index);
    }
  }
  return { value: o };
}
const Zr = {
  black: `#000000`,
  red: `#cd3131`,
  green: `#0DBC79`,
  yellow: `#E5E510`,
  blue: `#2472C8`,
  magenta: `#BC3FBC`,
  cyan: `#11A8CD`,
  white: `#E5E5E5`,
  brightBlack: `#666666`,
  brightRed: `#F14C4C`,
  brightGreen: `#23D18B`,
  brightYellow: `#F5F543`,
  brightBlue: `#3B8EEA`,
  brightMagenta: `#D670D6`,
  brightCyan: `#29B8DB`,
  brightWhite: `#FFFFFF`,
};
function Qr(e, t, n) {
  let r = mr(e, n),
    i = Sr(t),
    a = Xr(
      Object.fromEntries(
        Ur.map((t) => {
          let n = `terminal.ansi${t[0].toUpperCase()}${t.substring(1)}`;
          return [t, e.colors?.[n] || Zr[t]];
        }),
      ),
    ),
    o = Jr();
  return i.map((t) =>
    o.parse(t[0]).map((n) => {
      let i, o;
      (n.decorations.has(`reverse`)
        ? ((i = n.background ? a.value(n.background) : e.bg),
          (o = n.foreground ? a.value(n.foreground) : e.fg))
        : ((i = n.foreground ? a.value(n.foreground) : e.fg),
          (o = n.background ? a.value(n.background) : void 0)),
        (i = M(i, r)),
        (o = M(o, r)),
        n.decorations.has(`dim`) && (i = $r(i)));
      let s = C.None;
      return (
        n.decorations.has(`bold`) && (s |= C.Bold),
        n.decorations.has(`italic`) && (s |= C.Italic),
        n.decorations.has(`underline`) && (s |= C.Underline),
        n.decorations.has(`strikethrough`) && (s |= C.Strikethrough),
        { content: n.value, offset: t[1], color: i, bgColor: o, fontStyle: s }
      );
    }),
  );
}
function $r(e) {
  let t = e.match(/#([0-9a-f]{3,8})/i);
  if (t) {
    let e = t[1];
    if (e.length === 8) {
      let t = Math.round(Number.parseInt(e.slice(6, 8), 16) / 2)
        .toString(16)
        .padStart(2, `0`);
      return `#${e.slice(0, 6)}${t}`;
    }
    if (e.length === 6) return `#${e}80`;
    if (e.length === 4) {
      let t = e[0],
        n = e[1],
        r = e[2],
        i = e[3];
      return `#${t}${t}${n}${n}${r}${r}${Math.round(
        Number.parseInt(`${i}${i}`, 16) / 2,
      )
        .toString(16)
        .padStart(2, `0`)}`;
    }
    if (e.length === 3) {
      let t = e[0],
        n = e[1],
        r = e[2];
      return `#${t}${t}${n}${n}${r}${r}80`;
    }
  }
  let n = e.match(/var\((--[\w-]+-ansi-[\w-]+)\)/);
  return n ? `var(${n[1]}-dim)` : e;
}
function ei(e, t, r = {}) {
  let { theme: i = e.getLoadedThemes()[0] } = r,
    a = e.resolveLangAlias(r.lang || `text`);
  if (_r(a) || yr(i))
    return Sr(t).map((e) => [{ content: e[0], offset: e[1] }]);
  let { theme: o, colorMap: s } = e.setTheme(i);
  if (a === `ansi`) return Qr(o, t, r);
  let c = e.getLanguage(r.lang || `text`);
  if (r.grammarState) {
    if (r.grammarState.lang !== c.name)
      throw new n(
        `Grammar state language "${r.grammarState.lang}" does not match highlight language "${c.name}"`,
      );
    if (!r.grammarState.themes.includes(o.name))
      throw new n(
        `Grammar state themes "${r.grammarState.themes}" do not contain highlight theme "${o.name}"`,
      );
  }
  return ni(t, c, o, s, r);
}
function ti(...e) {
  if (e.length === 2) return Nr(e[1]);
  let [t, r, i = {}] = e,
    { lang: a = `text`, theme: o = t.getLoadedThemes()[0] } = i;
  if (_r(a) || yr(o)) throw new n(`Plain language does not have grammar state`);
  if (a === `ansi`) throw new n(`ANSI language does not have grammar state`);
  let { theme: s, colorMap: c } = t.setTheme(o),
    l = t.getLanguage(a);
  return new Pr(ri(r, l, s, c, i).stateStack, l.name, s.name);
}
function ni(e, t, n, r, i) {
  let a = ri(e, t, n, r, i),
    o = new Pr(a.stateStack, t.name, n.name);
  return (Mr(a.tokens, o), a.tokens);
}
function ri(e, t, n, r, i) {
  let a = mr(n, i),
    { tokenizeMaxLineLength: o = 0, tokenizeTimeLimit: s = 500 } = i,
    c = Sr(e),
    l = i.grammarState
      ? (Ir(i.grammarState, n.name) ?? pt)
      : i.grammarContextCode == null
        ? pt
        : ri(i.grammarContextCode, t, n, r, {
            ...i,
            grammarState: void 0,
            grammarContextCode: void 0,
          }).stateStack,
    u = [],
    d = [];
  for (let e = 0, f = c.length; e < f; e++) {
    let [f, p] = c[e];
    if (f === ``) {
      ((u = []), d.push([]));
      continue;
    }
    if (o > 0 && f.length >= o) {
      ((u = []), d.push([{ content: f, offset: p, color: ``, fontStyle: 0 }]));
      continue;
    }
    let m, h, g;
    i.includeExplanation &&
      ((m = t.tokenizeLine(f, l, s)), (h = m.tokens), (g = 0));
    let _ = t.tokenizeLine2(f, l, s),
      v = _.tokens.length / 2;
    for (let e = 0; e < v; e++) {
      let t = _.tokens[2 * e],
        o = e + 1 < v ? _.tokens[2 * e + 2] : f.length;
      if (t === o) continue;
      let s = _.tokens[2 * e + 1],
        c = M(r[ae.getForeground(s)], a),
        l = ae.getFontStyle(s),
        d = {
          content: f.substring(t, o),
          offset: p + t,
          color: c,
          fontStyle: l,
        };
      if (i.includeExplanation) {
        let e = [];
        if (i.includeExplanation !== `scopeName`)
          for (let t of n.settings) {
            let n;
            switch (typeof t.scope) {
              case `string`:
                n = t.scope.split(/,/).map((e) => e.trim());
                break;
              case `object`:
                n = t.scope;
                break;
              default:
                continue;
            }
            e.push({ settings: t, selectors: n.map((e) => e.split(/ /)) });
          }
        d.explanation = [];
        let r = 0;
        for (; t + r < o; ) {
          let t = h[g],
            n = f.substring(t.startIndex, t.endIndex);
          ((r += n.length),
            d.explanation.push({
              content: n,
              scopes:
                i.includeExplanation === `scopeName`
                  ? ii(t.scopes)
                  : ai(e, t.scopes),
            }),
            (g += 1));
        }
      }
      u.push(d);
    }
    (d.push(u), (u = []), (l = _.ruleStack));
  }
  return { tokens: d, stateStack: l };
}
function ii(e) {
  return e.map((e) => ({ scopeName: e }));
}
function ai(e, t) {
  let n = [];
  for (let r = 0, i = t.length; r < i; r++) {
    let i = t[r];
    n[r] = { scopeName: i, themeMatches: ci(e, i, t.slice(0, r)) };
  }
  return n;
}
function oi(e, t) {
  return e === t || (t.substring(0, e.length) === e && t[e.length] === `.`);
}
function si(e, t, n) {
  if (!oi(e[e.length - 1], t)) return !1;
  let r = e.length - 2,
    i = n.length - 1;
  for (; r >= 0 && i >= 0; ) (oi(e[r], n[i]) && --r, --i);
  return r === -1;
}
function ci(e, t, n) {
  let r = [];
  for (let { selectors: i, settings: a } of e)
    for (let e of i)
      if (si(e, t, n)) {
        r.push(a);
        break;
      }
  return r;
}
function li(e, t, n) {
  let r = Object.entries(n.themes)
      .filter((e) => e[1])
      .map((e) => ({ color: e[0], theme: e[1] })),
    i = r.map((r) => {
      let i = ei(e, t, { ...n, theme: r.theme });
      return {
        tokens: i,
        state: Nr(i),
        theme: typeof r.theme == `string` ? r.theme : r.theme.name,
      };
    }),
    a = ui(...i.map((e) => e.tokens)),
    o = a[0].map((e, t) =>
      e.map((e, i) => {
        let o = { content: e.content, variants: {}, offset: e.offset };
        return (
          `includeExplanation` in n &&
            n.includeExplanation &&
            (o.explanation = e.explanation),
          a.forEach((e, n) => {
            let { content: a, explanation: s, offset: c, ...l } = e[t][i];
            o.variants[r[n].color] = l;
          }),
          o
        );
      }),
    ),
    s = i[0].state
      ? new Pr(
          Object.fromEntries(
            i.map((e) => [e.theme, e.state?.getInternalStack(e.theme)]),
          ),
          i[0].state.lang,
        )
      : void 0;
  return (s && Mr(o, s), o);
}
function ui(...e) {
  let t = e.map(() => []),
    n = e.length;
  for (let r = 0; r < e[0].length; r++) {
    let i = e.map((e) => e[r]),
      a = t.map(() => []);
    t.forEach((e, t) => e.push(a[t]));
    let o = i.map(() => 0),
      s = i.map((e) => e[0]);
    for (; s.every((e) => e); ) {
      let e = Math.min(...s.map((e) => e.content.length));
      for (let t = 0; t < n; t++) {
        let n = s[t];
        n.content.length === e
          ? (a[t].push(n), (o[t] += 1), (s[t] = i[t][o[t]]))
          : (a[t].push({ ...n, content: n.content.slice(0, e) }),
            (s[t] = {
              ...n,
              content: n.content.slice(e),
              offset: n.offset + e,
            }));
      }
    }
  }
  return t;
}
function di(e, t, r) {
  let i, a, o, s, c, l;
  if (`themes` in r) {
    let {
        defaultColor: u = `light`,
        cssVariablePrefix: d = `--shiki-`,
        colorsRendering: f = `css-vars`,
      } = r,
      p = Object.entries(r.themes)
        .filter((e) => e[1])
        .map((e) => ({ color: e[0], theme: e[1] }))
        .sort((e, t) => (e.color === u ? -1 : +(t.color === u)));
    if (p.length === 0) throw new n("`themes` option must not be empty");
    let m = li(e, t, r);
    if (((l = Nr(m)), u && wr !== u && !p.find((e) => e.color === u)))
      throw new n(
        `\`themes\` option must contain the defaultColor key \`${u}\``,
      );
    let h = p.map((t) => e.getTheme(t.theme)),
      g = p.map((e) => e.color);
    ((o = m.map((e) => e.map((e) => Or(e, g, d, u, f)))), l && Mr(o, l));
    let _ = p.map((e) => mr(e.theme, r));
    ((a = fi(p, h, _, d, u, `fg`, f)),
      (i = fi(p, h, _, d, u, `bg`, f)),
      (s = `shiki-themes ${h.map((e) => e.name).join(` `)}`),
      (c = u ? void 0 : [a, i].join(`;`)));
  } else if (`theme` in r) {
    let n = mr(r.theme, r);
    o = ei(e, t, r);
    let c = e.getTheme(r.theme);
    ((i = M(c.bg, n)), (a = M(c.fg, n)), (s = c.name), (l = Nr(o)));
  } else
    throw new n("Invalid options, either `theme` or `themes` must be provided");
  return {
    tokens: o,
    fg: a,
    bg: i,
    themeName: s,
    rootStyle: c,
    grammarState: l,
  };
}
function fi(e, t, r, i, a, o, s) {
  return e
    .map((c, l) => {
      let u = M(t[l][o], r[l]) || `inherit`,
        d = `${i + c.color}${o === `bg` ? `-bg` : ``}:${u}`;
      if (l === 0 && a) {
        if (a === wr && e.length > 1) {
          let i = e.findIndex((e) => e.color === `light`),
            a = e.findIndex((e) => e.color === `dark`);
          if (i === -1 || a === -1)
            throw new n(
              'When using `defaultColor: "light-dark()"`, you must provide both `light` and `dark` themes',
            );
          return `light-dark(${M(t[i][o], r[i]) || `inherit`}, ${M(t[a][o], r[a]) || `inherit`});${d}`;
        }
        return u;
      }
      return s === `css-vars` ? d : null;
    })
    .filter((e) => !!e)
    .join(`;`);
}
function pi(
  e,
  t,
  n,
  r = {
    meta: {},
    options: n,
    codeToHast: (t, n) => pi(e, t, n),
    codeToTokens: (t, n) => di(e, t, n),
  },
) {
  let i = t;
  for (let e of Vr(n)) i = e.preprocess?.call(r, i, n) || i;
  let {
      tokens: a,
      fg: o,
      bg: s,
      themeName: c,
      rootStyle: l,
      grammarState: u,
    } = di(e, i, n),
    { mergeWhitespaces: d = !0, mergeSameStyleTokens: f = !1 } = n;
  (d === !0 ? (a = hi(a)) : d === `never` && (a = gi(a)), f && (a = _i(a)));
  let p = {
    ...r,
    get source() {
      return i;
    },
  };
  for (let e of Vr(n)) a = e.tokens?.call(p, a) || a;
  return mi(
    a,
    {
      ...n,
      fg: o,
      bg: s,
      themeName: c,
      rootStyle: n.rootStyle === !1 ? !1 : (n.rootStyle ?? l),
    },
    p,
    u,
  );
}
function mi(e, t, n, r = Nr(e)) {
  let i = Vr(t),
    a = [],
    o = { type: `root`, children: [] },
    { structure: s = `classic`, tabindex: c = `0` } = t,
    l = { class: `shiki ${t.themeName || ``}` };
  (t.rootStyle !== !1 &&
    (l.style =
      t.rootStyle == null
        ? `background-color:${t.bg};color:${t.fg}`
        : t.rootStyle),
    c !== !1 && c != null && (l.tabindex = c.toString()));
  for (let [e, n] of Object.entries(t.meta || {}))
    e.startsWith(`_`) || (l[e] = n);
  let u = { type: `element`, tagName: `pre`, properties: l, children: [] },
    d = { type: `element`, tagName: `code`, properties: {}, children: a },
    f = [],
    p = {
      ...n,
      structure: s,
      addClassToHast: xr,
      get source() {
        return n.source;
      },
      get tokens() {
        return e;
      },
      get options() {
        return t;
      },
      get root() {
        return o;
      },
      get pre() {
        return u;
      },
      get code() {
        return d;
      },
      get lines() {
        return f;
      },
    };
  if (
    (e.forEach((e, t) => {
      t &&
        (s === `inline`
          ? o.children.push({
              type: `element`,
              tagName: `br`,
              properties: {},
              children: [],
            })
          : s === `classic` &&
            a.push({
              type: `text`,
              value: `
`,
            }));
      let n = {
          type: `element`,
          tagName: `span`,
          properties: { class: `line` },
          children: [],
        },
        r = 0;
      for (let a of e) {
        let e = {
            type: `element`,
            tagName: `span`,
            properties: { ...a.htmlAttrs },
            children: [{ type: `text`, value: a.content }],
          },
          c = Ar(a.htmlStyle || kr(a));
        c && (e.properties.style = c);
        for (let o of i) e = o?.span?.call(p, e, t + 1, r, n, a) || e;
        (s === `inline`
          ? o.children.push(e)
          : s === `classic` && n.children.push(e),
          (r += a.content.length));
      }
      if (s === `classic`) {
        for (let e of i) n = e?.line?.call(p, n, t + 1) || n;
        (f.push(n), a.push(n));
      } else s === `inline` && f.push(n);
    }),
    s === `classic`)
  ) {
    for (let e of i) d = e?.code?.call(p, d) || d;
    u.children.push(d);
    for (let e of i) u = e?.pre?.call(p, u) || u;
    o.children.push(u);
  } else if (s === `inline`) {
    let e = [],
      t = {
        type: `element`,
        tagName: `span`,
        properties: { class: `line` },
        children: [],
      };
    for (let n of o.children)
      n.type === `element` && n.tagName === `br`
        ? (e.push(t),
          (t = {
            type: `element`,
            tagName: `span`,
            properties: { class: `line` },
            children: [],
          }))
        : (n.type === `element` || n.type === `text`) && t.children.push(n);
    e.push(t);
    let n = { type: `element`, tagName: `code`, properties: {}, children: e };
    for (let e of i) n = e?.code?.call(p, n) || n;
    o.children = [];
    for (let e = 0; e < n.children.length; e++) {
      e > 0 &&
        o.children.push({
          type: `element`,
          tagName: `br`,
          properties: {},
          children: [],
        });
      let t = n.children[e];
      t.type === `element` && o.children.push(...t.children);
    }
  }
  let m = o;
  for (let e of i) m = e?.root?.call(p, m) || m;
  return (r && Mr(m, r), m);
}
function hi(e) {
  return e.map((e) => {
    let t = [],
      n = ``,
      r;
    return (
      e.forEach((i, a) => {
        let o = !(
          i.fontStyle &&
          (i.fontStyle & C.Underline || i.fontStyle & C.Strikethrough)
        );
        o && i.content.match(/^\s+$/) && e[a + 1]
          ? (r === void 0 && (r = i.offset), (n += i.content))
          : n
            ? (o
                ? t.push({ ...i, offset: r, content: n + i.content })
                : t.push({ content: n, offset: r }, i),
              (r = void 0),
              (n = ``))
            : t.push(i);
      }),
      t
    );
  });
}
function gi(e) {
  return e.map((e) =>
    e.flatMap((e) => {
      if (e.content.match(/^\s+$/)) return e;
      let t = e.content.match(/^(\s*)(.*?)(\s*)$/);
      if (!t) return e;
      let [, n, r, i] = t;
      if (!n && !i) return e;
      let a = [{ ...e, offset: e.offset + n.length, content: r }];
      return (
        n && a.unshift({ content: n, offset: e.offset }),
        i && a.push({ content: i, offset: e.offset + n.length + r.length }),
        a
      );
    }),
  );
}
function _i(e) {
  return e.map((e) => {
    let t = [];
    for (let n of e) {
      if (t.length === 0) {
        t.push({ ...n });
        continue;
      }
      let e = t[t.length - 1],
        r = Ar(e.htmlStyle || kr(e)),
        i = Ar(n.htmlStyle || kr(n)),
        a =
          e.fontStyle &&
          (e.fontStyle & C.Underline || e.fontStyle & C.Strikethrough),
        o =
          n.fontStyle &&
          (n.fontStyle & C.Underline || n.fontStyle & C.Strikethrough);
      !a && !o && r === i ? (e.content += n.content) : t.push({ ...n });
    }
    return t;
  });
}
const vi = dr;
function yi(e, t, n) {
  let r = {
      meta: {},
      options: n,
      codeToHast: (t, n) => pi(e, t, n),
      codeToTokens: (t, n) => di(e, t, n),
    },
    i = vi(pi(e, t, n, r));
  for (let e of Vr(n)) i = e.postprocess?.call(r, i, n) || i;
  return i;
}
const bi = { light: `#333333`, dark: `#bbbbbb` },
  xi = { light: `#fffffe`, dark: `#1e1e1e` },
  Si = `__shiki_resolved`;
function Ci(e) {
  if (e?.[Si]) return e;
  let t = { ...e };
  (t.tokenColors &&
    !t.settings &&
    ((t.settings = t.tokenColors), delete t.tokenColors),
    (t.type ||= `dark`),
    (t.colorReplacements = { ...t.colorReplacements }),
    (t.settings ||= []));
  let { bg: n, fg: r } = t;
  if (!n || !r) {
    let e = t.settings ? t.settings.find((e) => !e.name && !e.scope) : void 0;
    (e?.settings?.foreground && (r = e.settings.foreground),
      e?.settings?.background && (n = e.settings.background),
      !r &&
        t?.colors?.[`editor.foreground`] &&
        (r = t.colors[`editor.foreground`]),
      !n &&
        t?.colors?.[`editor.background`] &&
        (n = t.colors[`editor.background`]),
      (r ||= t.type === `light` ? bi.light : bi.dark),
      (n ||= t.type === `light` ? xi.light : xi.dark),
      (t.fg = r),
      (t.bg = n));
  }
  (t.settings[0] && t.settings[0].settings && !t.settings[0].scope) ||
    t.settings.unshift({ settings: { foreground: t.fg, background: t.bg } });
  let i = 0,
    a = new Map();
  function o(e) {
    if (a.has(e)) return a.get(e);
    i += 1;
    let n = `#${i.toString(16).padStart(8, `0`).toLowerCase()}`;
    return t.colorReplacements?.[`#${n}`] ? o(e) : (a.set(e, n), n);
  }
  t.settings = t.settings.map((e) => {
    let n = e.settings?.foreground && !e.settings.foreground.startsWith(`#`),
      r = e.settings?.background && !e.settings.background.startsWith(`#`);
    if (!n && !r) return e;
    let i = { ...e, settings: { ...e.settings } };
    if (n) {
      let n = o(e.settings.foreground);
      ((t.colorReplacements[n] = e.settings.foreground),
        (i.settings.foreground = n));
    }
    if (r) {
      let n = o(e.settings.background);
      ((t.colorReplacements[n] = e.settings.background),
        (i.settings.background = n));
    }
    return i;
  });
  for (let e of Object.keys(t.colors || {}))
    if (
      (e === `editor.foreground` ||
        e === `editor.background` ||
        e.startsWith(`terminal.ansi`)) &&
      !t.colors[e]?.startsWith(`#`)
    ) {
      let n = o(t.colors[e]);
      ((t.colorReplacements[n] = t.colors[e]), (t.colors[e] = n));
    }
  return (
    Object.defineProperty(t, Si, { enumerable: !1, writable: !1, value: !0 }),
    t
  );
}
async function wi(e) {
  return Array.from(
    new Set(
      (
        await Promise.all(
          e
            .filter((e) => !vr(e))
            .map(
              async (e) =>
                await gr(e).then((e) => (Array.isArray(e) ? e : [e])),
            ),
        )
      ).flat(),
    ),
  );
}
async function Ti(e) {
  return (
    await Promise.all(e.map(async (e) => (br(e) ? null : Ci(await gr(e)))))
  ).filter((e) => !!e);
}
function Ei(e, t = 3) {
  t > 3 || console.trace(`[SHIKI DEPRECATE]: ${e}`);
}
var Di = class extends Error {
  constructor(e) {
    (super(e), (this.name = `ShikiError`));
  }
};
function Oi(e, t) {
  if (!t) return e;
  if (t[e]) {
    let n = new Set([e]);
    for (; t[e]; ) {
      if (((e = t[e]), n.has(e)))
        throw new Di(
          `Circular alias \`${Array.from(n).join(` -> `)} -> ${e}\``,
        );
      n.add(e);
    }
  }
  return e;
}
var ki = class extends ft {
    constructor(e, t, n, r = {}) {
      (super(e),
        (this._resolver = e),
        (this._themes = t),
        (this._langs = n),
        (this._alias = r),
        this._themes.map((e) => this.loadTheme(e)),
        this.loadLanguages(this._langs));
    }
    _resolvedThemes = new Map();
    _resolvedGrammars = new Map();
    _langMap = new Map();
    _langGraph = new Map();
    _textmateThemeCache = new WeakMap();
    _loadedThemesCache = null;
    _loadedLanguagesCache = null;
    getTheme(e) {
      return typeof e == `string`
        ? this._resolvedThemes.get(e)
        : this.loadTheme(e);
    }
    loadTheme(e) {
      let t = Ci(e);
      return (
        t.name &&
          (this._resolvedThemes.set(t.name, t),
          (this._loadedThemesCache = null)),
        t
      );
    }
    getLoadedThemes() {
      return (
        (this._loadedThemesCache ||= [...this._resolvedThemes.keys()]),
        this._loadedThemesCache
      );
    }
    setTheme(e) {
      let t = this._textmateThemeCache.get(e);
      (t || ((t = g.createFromRawTheme(e)), this._textmateThemeCache.set(e, t)),
        this._syncRegistry.setTheme(t));
    }
    getGrammar(e) {
      return ((e = Oi(e, this._alias)), this._resolvedGrammars.get(e));
    }
    loadLanguage(e) {
      if (this.getGrammar(e.name)) return;
      let t = new Set(
        [...this._langMap.values()].filter((t) =>
          t.embeddedLangsLazy?.includes(e.name),
        ),
      );
      this._resolver.addLanguage(e);
      let n = {
        balancedBracketSelectors: e.balancedBracketSelectors || [`*`],
        unbalancedBracketSelectors: e.unbalancedBracketSelectors || [],
      };
      this._syncRegistry._rawGrammars.set(e.scopeName, e);
      let r = this.loadGrammarWithConfiguration(e.scopeName, 1, n);
      if (
        ((r.name = e.name),
        this._resolvedGrammars.set(e.name, r),
        e.aliases &&
          e.aliases.forEach((t) => {
            this._alias[t] = e.name;
          }),
        (this._loadedLanguagesCache = null),
        t.size)
      )
        for (let e of t)
          (this._resolvedGrammars.delete(e.name),
            (this._loadedLanguagesCache = null),
            this._syncRegistry?._injectionGrammars?.delete(e.scopeName),
            this._syncRegistry?._grammars?.delete(e.scopeName),
            this.loadLanguage(this._langMap.get(e.name)));
    }
    dispose() {
      (super.dispose(),
        this._resolvedThemes.clear(),
        this._resolvedGrammars.clear(),
        this._langMap.clear(),
        this._langGraph.clear(),
        (this._loadedThemesCache = null));
    }
    loadLanguages(e) {
      for (let t of e) this.resolveEmbeddedLanguages(t);
      let t = Array.from(this._langGraph.entries()),
        n = t.filter(([e, t]) => !t);
      if (n.length) {
        let e = t
          .filter(([e, t]) =>
            t
              ? (t.embeddedLanguages || t.embeddedLangs)?.some((e) =>
                  n.map(([e]) => e).includes(e),
                )
              : !1,
          )
          .filter((e) => !n.includes(e));
        throw new Di(
          `Missing languages ${n.map(([e]) => `\`${e}\``).join(`, `)}, required by ${e.map(([e]) => `\`${e}\``).join(`, `)}`,
        );
      }
      for (let [e, n] of t) this._resolver.addLanguage(n);
      for (let [e, n] of t) this.loadLanguage(n);
    }
    getLoadedLanguages() {
      return (
        (this._loadedLanguagesCache ||= [
          ...new Set([
            ...this._resolvedGrammars.keys(),
            ...Object.keys(this._alias),
          ]),
        ]),
        this._loadedLanguagesCache
      );
    }
    resolveEmbeddedLanguages(e) {
      (this._langMap.set(e.name, e), this._langGraph.set(e.name, e));
      let t = e.embeddedLanguages ?? e.embeddedLangs;
      if (t) for (let e of t) this._langGraph.set(e, this._langMap.get(e));
    }
  },
  Ai = class {
    _langs = new Map();
    _scopeToLang = new Map();
    _injections = new Map();
    _onigLib;
    constructor(e, t) {
      ((this._onigLib = {
        createOnigScanner: (t) => e.createScanner(t),
        createOnigString: (t) => e.createString(t),
      }),
        t.forEach((e) => this.addLanguage(e)));
    }
    get onigLib() {
      return this._onigLib;
    }
    getLangRegistration(e) {
      return this._langs.get(e);
    }
    loadGrammar(e) {
      return this._scopeToLang.get(e);
    }
    addLanguage(e) {
      (this._langs.set(e.name, e),
        e.aliases &&
          e.aliases.forEach((t) => {
            this._langs.set(t, e);
          }),
        this._scopeToLang.set(e.scopeName, e),
        e.injectTo &&
          e.injectTo.forEach((t) => {
            (this._injections.get(t) || this._injections.set(t, []),
              this._injections.get(t).push(e.scopeName));
          }));
    }
    getInjections(e) {
      let t = e.split(`.`),
        n = [];
      for (let e = 1; e <= t.length; e++) {
        let r = t.slice(0, e).join(`.`);
        n = [...n, ...(this._injections.get(r) || [])];
      }
      return n;
    }
  };
let ji = 0;
function Mi(e) {
  ((ji += 1),
    e.warnings !== !1 &&
      ji >= 10 &&
      ji % 10 == 0 &&
      console.warn(
        `[Shiki] ${ji} instances have been created. Shiki is supposed to be used as a singleton, consider refactoring your code to cache your highlighter instance; Or call \`highlighter.dispose()\` to release unused instances.`,
      ));
  let t = !1;
  if (!e.engine)
    throw new Di("`engine` option is required for synchronous mode");
  let n = (e.langs || []).flat(1),
    r = (e.themes || []).flat(1).map(Ci),
    i = new ki(new Ai(e.engine, n), r, n, e.langAlias),
    a;
  function o(t) {
    return Oi(t, e.langAlias);
  }
  function s(e) {
    g();
    let t = i.getGrammar(typeof e == `string` ? e : e.name);
    if (!t)
      throw new Di(
        `Language \`${e}\` not found, you may need to load it first`,
      );
    return t;
  }
  function c(e) {
    if (e === `none`)
      return { bg: ``, fg: ``, name: `none`, settings: [], type: `dark` };
    g();
    let t = i.getTheme(e);
    if (!t)
      throw new Di(`Theme \`${e}\` not found, you may need to load it first`);
    return t;
  }
  function l(e) {
    g();
    let t = c(e);
    return (
      a !== e && (i.setTheme(t), (a = e)),
      { theme: t, colorMap: i.getColorMap() }
    );
  }
  function u() {
    return (g(), i.getLoadedThemes());
  }
  function d() {
    return (g(), i.getLoadedLanguages());
  }
  function f(...e) {
    (g(), i.loadLanguages(e.flat(1)));
  }
  async function p(...e) {
    return f(await wi(e));
  }
  function m(...e) {
    g();
    for (let t of e.flat(1)) i.loadTheme(t);
  }
  async function h(...e) {
    return (g(), m(await Ti(e)));
  }
  function g() {
    if (t) throw new Di(`Shiki instance has been disposed`);
  }
  function _() {
    t || ((t = !0), i.dispose(), --ji);
  }
  return {
    setTheme: l,
    getTheme: c,
    getLanguage: s,
    getLoadedThemes: u,
    getLoadedLanguages: d,
    resolveLangAlias: o,
    loadLanguage: p,
    loadLanguageSync: f,
    loadTheme: h,
    loadThemeSync: m,
    dispose: _,
    [Symbol.dispose]: _,
  };
}
async function Ni(e) {
  e.engine ||
    Ei(
      "`engine` option is required. Use `createOnigurumaEngine` or `createJavaScriptRegexEngine` to create an engine.",
    );
  let [t, n, r] = await Promise.all([
    Ti(e.themes || []),
    wi(e.langs || []),
    e.engine,
  ]);
  return Mi({ ...e, themes: t, langs: n, engine: r });
}
async function Pi(e) {
  let t = await Ni(e);
  return {
    getLastGrammarState: (...e) => ti(t, ...e),
    codeToTokensBase: (e, n) => ei(t, e, n),
    codeToTokensWithThemes: (e, n) => li(t, e, n),
    codeToTokens: (e, n) => di(t, e, n),
    codeToHast: (e, n) => pi(t, e, n),
    codeToHtml: (e, n) => yi(t, e, n),
    getBundledLanguages: () => ({}),
    getBundledThemes: () => ({}),
    ...t,
    getInternalContext: () => t,
  };
}
function Fi(e) {
  if ([...e].length !== 1)
    throw Error(`Expected "${e}" to be a single code point`);
  return e.codePointAt(0);
}
function Ii(e, t, n) {
  return (e.has(t) || e.set(t, n), e.get(t));
}
const Li = new Set([
    `alnum`,
    `alpha`,
    `ascii`,
    `blank`,
    `cntrl`,
    `digit`,
    `graph`,
    `lower`,
    `print`,
    `punct`,
    `space`,
    `upper`,
    `word`,
    `xdigit`,
  ]),
  N = String.raw;
function Ri(e, t) {
  if (e == null) throw Error(t ?? `Value expected`);
  return e;
}
const zi = N`\[\^?`,
  Bi = `c.? | C(?:-.?)?|${N`[pP]\{(?:\^?[-\x20_]*[A-Za-z][-\x20\w]*\})?`}|${N`x[89A-Fa-f]\p{AHex}(?:\\x[89A-Fa-f]\p{AHex})*`}|${N`u(?:\p{AHex}{4})? | x\{[^\}]*\}? | x\p{AHex}{0,2}`}|${N`o\{[^\}]*\}?`}|${N`\d{1,3}`}`,
  Vi = /[?*+][?+]?|\{(?:\d+(?:,\d*)?|,\d+)\}\??/,
  Hi = new RegExp(
    N`
  \\ (?:
    ${Bi}
    | [gk]<[^>]*>?
    | [gk]'[^']*'?
    | .
  )
  | \( (?:
    \? (?:
      [:=!>({]
      | <[=!]
      | <[^>]*>
      | '[^']*'
      | ~\|?
      | #(?:[^)\\]|\\.?)*
      | [^:)]*[:)]
    )?
    | \*[^\)]*\)?
  )?
  | (?:${Vi.source})+
  | ${zi}
  | .
`.replace(/\s+/g, ``),
    `gsu`,
  ),
  Ui = new RegExp(
    N`
  \\ (?:
    ${Bi}
    | .
  )
  | \[:(?:\^?\p{Alpha}+|\^):\]
  | ${zi}
  | &&
  | .
`.replace(/\s+/g, ``),
    `gsu`,
  );
function Wi(e, t = {}) {
  let n = {
    flags: ``,
    ...t,
    rules: { captureGroup: !1, singleline: !1, ...t.rules },
  };
  if (typeof e != `string`) throw Error(`String expected as pattern`);
  let r = ya(n.flags),
    i = [r.extended],
    a = {
      captureGroup: n.rules.captureGroup,
      getCurrentModX() {
        return i.at(-1);
      },
      numOpenGroups: 0,
      popModX() {
        i.pop();
      },
      pushModX(e) {
        i.push(e);
      },
      replaceCurrentModX(e) {
        i[i.length - 1] = e;
      },
      singleline: n.rules.singleline,
    },
    o = [],
    s;
  for (Hi.lastIndex = 0; (s = Hi.exec(e)); ) {
    let t = Gi(a, e, s[0], Hi.lastIndex);
    (t.tokens ? o.push(...t.tokens) : t.token && o.push(t.token),
      t.lastIndex !== void 0 && (Hi.lastIndex = t.lastIndex));
  }
  let c = [],
    l = 0;
  (o
    .filter((e) => e.type === `GroupOpen`)
    .forEach((e) => {
      e.kind === `capturing` ? (e.number = ++l) : e.raw === `(` && c.push(e);
    }),
    l ||
      c.forEach((e, t) => {
        ((e.kind = `capturing`), (e.number = t + 1));
      }));
  let u = l || c.length;
  return {
    tokens: o.map((e) => (e.type === `EscapedNumber` ? xa(e, u) : e)).flat(),
    flags: r,
  };
}
function Gi(e, t, n, r) {
  let [i, a] = n;
  if (n === `[` || n === `[^`) {
    let e = Ki(t, n, r);
    return { tokens: e.tokens, lastIndex: e.lastIndex };
  }
  if (i === `\\`) {
    if (`AbBGyYzZ`.includes(a)) return { token: Xi(n, n) };
    if (/^\\g[<']/.test(n)) {
      if (!/^\\g(?:<[^>]+>|'[^']+')$/.test(n))
        throw Error(`Invalid group name "${n}"`);
      return { token: la(n) };
    }
    if (/^\\k[<']/.test(n)) {
      if (!/^\\k(?:<[^>]+>|'[^']+')$/.test(n))
        throw Error(`Invalid group name "${n}"`);
      return { token: Zi(n) };
    }
    if (a === `K`) return { token: ra(`keep`, n) };
    if (a === `N` || a === `R`)
      return { token: na(`newline`, n, { negate: a === `N` }) };
    if (a === `O`) return { token: na(`any`, n) };
    if (a === `X`) return { token: na(`text_segment`, n) };
    let e = Ji(n, { inCharClass: !1 });
    return Array.isArray(e) ? { tokens: e } : { token: e };
  }
  if (i === `(`) {
    if (a === `*`) return { token: ma(n) };
    if (n === `(?{`) throw Error(`Unsupported callout "${n}"`);
    if (n.startsWith(`(?#`)) {
      if (t[r] !== `)`) throw Error(`Unclosed comment group "(?#"`);
      return { lastIndex: r + 1 };
    }
    if (/^\(\?[-imx]+[:)]$/.test(n)) return { token: pa(n, e) };
    if (
      (e.pushModX(e.getCurrentModX()),
      e.numOpenGroups++,
      (n === `(` && !e.captureGroup) || n === `(?:`)
    )
      return { token: oa(`group`, n) };
    if (n === `(?>`) return { token: oa(`atomic`, n) };
    if (n === `(?=` || n === `(?!` || n === `(?<=` || n === `(?<!`)
      return {
        token: oa(n[2] === `<` ? `lookbehind` : `lookahead`, n, {
          negate: n.endsWith(`!`),
        }),
      };
    if (
      (n === `(` && e.captureGroup) ||
      (n.startsWith(`(?<`) && n.endsWith(`>`)) ||
      (n.startsWith(`(?'`) && n.endsWith(`'`))
    )
      return {
        token: oa(`capturing`, n, {
          ...(n !== `(` && { name: n.slice(3, -1) }),
        }),
      };
    if (n.startsWith(`(?~`)) {
      if (n === `(?~|`) throw Error(`Unsupported absence function kind "${n}"`);
      return { token: oa(`absence_repeater`, n) };
    }
    throw Error(
      n === `(?(`
        ? `Unsupported conditional "${n}"`
        : `Invalid or unsupported group option "${n}"`,
    );
  }
  if (n === `)`) {
    if ((e.popModX(), e.numOpenGroups--, e.numOpenGroups < 0))
      throw Error(`Unmatched ")"`);
    return { token: aa(n) };
  }
  if (e.getCurrentModX()) {
    if (n === `#`) {
      let e = t.indexOf(
        `
`,
        r,
      );
      return { lastIndex: e === -1 ? t.length : e };
    }
    if (/^\s$/.test(n)) {
      let e = /\s+/y;
      return ((e.lastIndex = r), { lastIndex: e.exec(t) ? e.lastIndex : r });
    }
  }
  return n === `.`
    ? { token: na(`dot`, n) }
    : n === `^` || n === `$`
      ? { token: Xi(e.singleline ? { "^": N`\A`, $: N`\Z` }[n] : n, n) }
      : n === `|`
        ? { token: Yi(n) }
        : Vi.test(n)
          ? { tokens: Sa(n) }
          : { token: P(Fi(n), n) };
}
function Ki(e, t, n) {
  let r = [ta(t[1] === `^`, t)],
    i = 1,
    a;
  for (Ui.lastIndex = n; (a = Ui.exec(e)); ) {
    let e = a[0];
    if (e[0] === `[` && e[1] !== `:`) (i++, r.push(ta(e[1] === `^`, e)));
    else if (e === `]`) {
      if (r.at(-1).type === `CharacterClassOpen`) r.push(P(93, e));
      else if ((i--, r.push(Qi(e)), !i)) break;
    } else {
      let t = qi(e);
      Array.isArray(t) ? r.push(...t) : r.push(t);
    }
  }
  return { tokens: r, lastIndex: Ui.lastIndex || e.length };
}
function qi(e) {
  if (e[0] === `\\`) return Ji(e, { inCharClass: !0 });
  if (e[0] === `[`) {
    let t = /\[:(?<negate>\^?)(?<name>[a-z]+):\]/.exec(e);
    if (!t || !Li.has(t.groups.name)) throw Error(`Invalid POSIX class "${e}"`);
    return na(`posix`, e, { value: t.groups.name, negate: !!t.groups.negate });
  }
  return e === `-` ? $i(e) : e === `&&` ? ea(e) : P(Fi(e), e);
}
function Ji(e, { inCharClass: t }) {
  let n = e[1];
  if (n === `c` || n === `C`) return fa(e);
  if (`dDhHsSwW`.includes(n)) return ga(e);
  if (e.startsWith(N`\o{`))
    throw Error(`Incomplete, invalid, or unsupported octal code point "${e}"`);
  if (/^\\[pP]\{/.test(e)) {
    if (e.length === 3)
      throw Error(`Incomplete or invalid Unicode property "${e}"`);
    return _a(e);
  }
  if (/^\\x[89A-Fa-f]\p{AHex}/u.test(e))
    try {
      let t = e
          .split(/\\x/)
          .slice(1)
          .map((e) => parseInt(e, 16)),
        n = new TextDecoder(`utf-8`, { ignoreBOM: !0, fatal: !0 }).decode(
          new Uint8Array(t),
        ),
        r = new TextEncoder();
      return [...n].map((e) => {
        let t = [...r.encode(e)].map((e) => `\\x${e.toString(16)}`).join(``);
        return P(Fi(e), t);
      });
    } catch {
      throw Error(`Multibyte code "${e}" incomplete or invalid in Oniguruma`);
    }
  if (n === `u` || n === `x`) return P(ba(e), e);
  if (da.has(n)) return P(da.get(n), e);
  if (/\d/.test(n)) return ia(t, e);
  if (e === `\\`) throw Error(N`Incomplete escape "\"`);
  if (n === `M`) throw Error(`Unsupported meta "${e}"`);
  if ([...e].length === 2) return P(e.codePointAt(1), e);
  throw Error(`Unexpected escape "${e}"`);
}
function Yi(e) {
  return { type: `Alternator`, raw: e };
}
function Xi(e, t) {
  return { type: `Assertion`, kind: e, raw: t };
}
function Zi(e) {
  return { type: `Backreference`, raw: e };
}
function P(e, t) {
  return { type: `Character`, value: e, raw: t };
}
function Qi(e) {
  return { type: `CharacterClassClose`, raw: e };
}
function $i(e) {
  return { type: `CharacterClassHyphen`, raw: e };
}
function ea(e) {
  return { type: `CharacterClassIntersector`, raw: e };
}
function ta(e, t) {
  return { type: `CharacterClassOpen`, negate: e, raw: t };
}
function na(e, t, n = {}) {
  return { type: `CharacterSet`, kind: e, ...n, raw: t };
}
function ra(e, t, n = {}) {
  return e === `keep`
    ? { type: `Directive`, kind: e, raw: t }
    : { type: `Directive`, kind: e, flags: Ri(n.flags), raw: t };
}
function ia(e, t) {
  return { type: `EscapedNumber`, inCharClass: e, raw: t };
}
function aa(e) {
  return { type: `GroupClose`, raw: e };
}
function oa(e, t, n = {}) {
  return { type: `GroupOpen`, kind: e, ...n, raw: t };
}
function sa(e, t, n, r) {
  return { type: `NamedCallout`, kind: e, tag: t, arguments: n, raw: r };
}
function ca(e, t, n, r) {
  return { type: `Quantifier`, kind: e, min: t, max: n, raw: r };
}
function la(e) {
  return { type: `Subroutine`, raw: e };
}
const ua = new Set([
    `COUNT`,
    `CMP`,
    `ERROR`,
    `FAIL`,
    `MAX`,
    `MISMATCH`,
    `SKIP`,
    `TOTAL_COUNT`,
  ]),
  da = new Map([
    [`a`, 7],
    [`b`, 8],
    [`e`, 27],
    [`f`, 12],
    [`n`, 10],
    [`r`, 13],
    [`t`, 9],
    [`v`, 11],
  ]);
function fa(e) {
  let t = e[1] === `c` ? e[2] : e[3];
  if (!t || !/[A-Za-z]/.test(t))
    throw Error(`Unsupported control character "${e}"`);
  return P(Fi(t.toUpperCase()) - 64, e);
}
function pa(e, t) {
  let { on: n, off: r } = /^\(\?(?<on>[imx]*)(?:-(?<off>[-imx]*))?/.exec(
    e,
  ).groups;
  r ??= ``;
  let i = (t.getCurrentModX() || n.includes(`x`)) && !r.includes(`x`),
    a = va(n),
    o = va(r),
    s = {};
  if ((a && (s.enable = a), o && (s.disable = o), e.endsWith(`)`)))
    return (t.replaceCurrentModX(i), ra(`flags`, e, { flags: s }));
  if (e.endsWith(`:`))
    return (
      t.pushModX(i),
      t.numOpenGroups++,
      oa(`group`, e, { ...((a || o) && { flags: s }) })
    );
  throw Error(`Unexpected flag modifier "${e}"`);
}
function ma(e) {
  let t =
    /\(\*(?<name>[A-Za-z_]\w*)?(?:\[(?<tag>(?:[A-Za-z_]\w*)?)\])?(?:\{(?<args>[^}]*)\})?\)/.exec(
      e,
    );
  if (!t) throw Error(`Incomplete or invalid named callout "${e}"`);
  let { name: n, tag: r, args: i } = t.groups;
  if (!n) throw Error(`Invalid named callout "${e}"`);
  if (r === ``)
    throw Error(`Named callout tag with empty value not allowed "${e}"`);
  let a = i
      ? i
          .split(`,`)
          .filter((e) => e !== ``)
          .map((e) => (/^[+-]?\d+$/.test(e) ? +e : e))
      : [],
    [o, s, c] = a,
    l = ua.has(n) ? n.toLowerCase() : `custom`;
  switch (l) {
    case `fail`:
    case `mismatch`:
    case `skip`:
      if (a.length > 0)
        throw Error(`Named callout arguments not allowed "${a}"`);
      break;
    case `error`:
      if (a.length > 1)
        throw Error(`Named callout allows only one argument "${a}"`);
      if (typeof o == `string`)
        throw Error(`Named callout argument must be a number "${o}"`);
      break;
    case `max`:
      if (!a.length || a.length > 2)
        throw Error(`Named callout must have one or two arguments "${a}"`);
      if (typeof o == `string` && !/^[A-Za-z_]\w*$/.test(o))
        throw Error(
          `Named callout argument one must be a tag or number "${o}"`,
        );
      if (a.length === 2 && (typeof s == `number` || !/^[<>X]$/.test(s)))
        throw Error(
          `Named callout optional argument two must be '<', '>', or 'X' "${s}"`,
        );
      break;
    case `count`:
    case `total_count`:
      if (a.length > 1)
        throw Error(`Named callout allows only one argument "${a}"`);
      if (a.length === 1 && (typeof o == `number` || !/^[<>X]$/.test(o)))
        throw Error(
          `Named callout optional argument must be '<', '>', or 'X' "${o}"`,
        );
      break;
    case `cmp`:
      if (a.length !== 3)
        throw Error(`Named callout must have three arguments "${a}"`);
      if (typeof o == `string` && !/^[A-Za-z_]\w*$/.test(o))
        throw Error(
          `Named callout argument one must be a tag or number "${o}"`,
        );
      if (typeof s == `number` || !/^(?:[<>!=]=|[<>])$/.test(s))
        throw Error(
          `Named callout argument two must be '==', '!=', '>', '<', '>=', or '<=' "${s}"`,
        );
      if (typeof c == `string` && !/^[A-Za-z_]\w*$/.test(c))
        throw Error(
          `Named callout argument three must be a tag or number "${c}"`,
        );
      break;
    case `custom`:
      throw Error(`Undefined callout name "${n}"`);
    default:
      throw Error(`Unexpected named callout kind "${l}"`);
  }
  return sa(l, r ?? null, i?.split(`,`) ?? null, e);
}
function ha(e) {
  let t = null,
    n,
    r;
  if (e[0] === `{`) {
    let { minStr: i, maxStr: a } = /^\{(?<minStr>\d*)(?:,(?<maxStr>\d*))?/.exec(
        e,
      ).groups,
      o = 1e5;
    if (+i > o || (a && +a > o))
      throw Error(`Quantifier value unsupported in Oniguruma`);
    if (
      ((n = +i),
      (r = a === void 0 ? +i : a === `` ? 1 / 0 : +a),
      n > r && ((t = `possessive`), ([n, r] = [r, n])),
      e.endsWith(`?`))
    ) {
      if (t === `possessive`)
        throw Error(
          `Unsupported possessive interval quantifier chain with "?"`,
        );
      t = `lazy`;
    } else t ||= `greedy`;
  } else
    ((n = +(e[0] === `+`)),
      (r = e[0] === `?` ? 1 : 1 / 0),
      (t = e[1] === `+` ? `possessive` : e[1] === `?` ? `lazy` : `greedy`));
  return ca(t, n, r, e);
}
function ga(e) {
  let t = e[1].toLowerCase();
  return na({ d: `digit`, h: `hex`, s: `space`, w: `word` }[t], e, {
    negate: e[1] !== t,
  });
}
function _a(e) {
  let {
    p: t,
    neg: n,
    value: r,
  } = /^\\(?<p>[pP])\{(?<neg>\^?)(?<value>[^}]+)/.exec(e).groups;
  return na(`property`, e, {
    value: r,
    negate: (t === `P` && !n) || (t === `p` && !!n),
  });
}
function va(e) {
  let t = {};
  return (
    e.includes(`i`) && (t.ignoreCase = !0),
    e.includes(`m`) && (t.dotAll = !0),
    e.includes(`x`) && (t.extended = !0),
    Object.keys(t).length ? t : null
  );
}
function ya(e) {
  let t = {
    ignoreCase: !1,
    dotAll: !1,
    extended: !1,
    digitIsAscii: !1,
    posixIsAscii: !1,
    spaceIsAscii: !1,
    wordIsAscii: !1,
    textSegmentMode: null,
  };
  for (let n = 0; n < e.length; n++) {
    let r = e[n];
    if (!`imxDPSWy`.includes(r)) throw Error(`Invalid flag "${r}"`);
    if (r === `y`) {
      if (!/^y{[gw]}/.test(e.slice(n)))
        throw Error(`Invalid or unspecified flag "y" mode`);
      ((t.textSegmentMode = e[n + 2] === `g` ? `grapheme` : `word`), (n += 3));
      continue;
    }
    t[
      {
        i: `ignoreCase`,
        m: `dotAll`,
        x: `extended`,
        D: `digitIsAscii`,
        P: `posixIsAscii`,
        S: `spaceIsAscii`,
        W: `wordIsAscii`,
      }[r]
    ] = !0;
  }
  return t;
}
function ba(e) {
  if (/^(?:\\u(?!\p{AHex}{4})|\\x(?!\p{AHex}{1,2}|\{\p{AHex}{1,8}\}))/u.test(e))
    throw Error(`Incomplete or invalid escape "${e}"`);
  let t =
    e[2] === `{`
      ? /^\\x\{\s*(?<hex>\p{AHex}+)/u.exec(e).groups.hex
      : e.slice(2);
  return parseInt(t, 16);
}
function xa(e, t) {
  let { raw: n, inCharClass: r } = e,
    i = n.slice(1);
  if (!r && ((i !== `0` && i.length === 1) || (i[0] !== `0` && +i <= t)))
    return [Zi(n)];
  let a = [],
    o = i.match(/^[0-7]+|\d/g);
  for (let e = 0; e < o.length; e++) {
    let t = o[e],
      r;
    if (e === 0 && t !== `8` && t !== `9`) {
      if (((r = parseInt(t, 8)), r > 127))
        throw Error(N`Octal encoded byte above 177 unsupported "${n}"`);
    } else r = Fi(t);
    a.push(P(r, (e === 0 ? `\\` : ``) + t));
  }
  return a;
}
function Sa(e) {
  let t = [],
    n = new RegExp(Vi, `gy`),
    r;
  for (; (r = n.exec(e)); ) {
    let e = r[0];
    if (e[0] === `{`) {
      let r = /^\{(?<min>\d+),(?<max>\d+)\}\??$/.exec(e);
      if (r) {
        let { min: i, max: a } = r.groups;
        if (+i > +a && e.endsWith(`?`)) {
          (n.lastIndex--, t.push(ha(e.slice(0, -1))));
          continue;
        }
      }
    }
    t.push(ha(e));
  }
  return t;
}
function Ca(e, t) {
  if (!Array.isArray(e.body)) throw Error(`Expected node with body array`);
  if (e.body.length !== 1) return !1;
  let n = e.body[0];
  return !t || Object.keys(t).every((e) => t[e] === n[e]);
}
function wa(e) {
  return Ta.has(e.type);
}
const Ta = new Set([
  `AbsenceFunction`,
  `Backreference`,
  `CapturingGroup`,
  `Character`,
  `CharacterClass`,
  `CharacterSet`,
  `Group`,
  `Quantifier`,
  `Subroutine`,
]);
function Ea(e, t = {}) {
  let n = {
      flags: ``,
      normalizeUnknownPropertyNames: !1,
      skipBackrefValidation: !1,
      skipLookbehindValidation: !1,
      skipPropertyNameValidation: !1,
      unicodePropertyMap: null,
      ...t,
      rules: { captureGroup: !1, singleline: !1, ...t.rules },
    },
    r = Wi(e, {
      flags: n.flags,
      rules: {
        captureGroup: n.rules.captureGroup,
        singleline: n.rules.singleline,
      },
    }),
    i = (e, t) => {
      let n = r.tokens[a.nextIndex];
      switch (((a.parent = e), a.nextIndex++, n.type)) {
        case `Alternator`:
          return Ia();
        case `Assertion`:
          return Da(n);
        case `Backreference`:
          return Oa(n, a);
        case `Character`:
          return Ba(n.value, { useLastValid: !!t.isCheckingRangeEnd });
        case `CharacterClassHyphen`:
          return ka(n, a, t);
        case `CharacterClassOpen`:
          return Aa(n, a, t);
        case `CharacterSet`:
          return ja(n, a);
        case `Directive`:
          return Wa(n.kind, { flags: n.flags });
        case `GroupOpen`:
          return Ma(n, a, t);
        case `NamedCallout`:
          return Ka(n.kind, n.tag, n.arguments);
        case `Quantifier`:
          return Na(n, a);
        case `Subroutine`:
          return Pa(n, a);
        default:
          throw Error(`Unexpected token type "${n.type}"`);
      }
    },
    a = {
      capturingGroups: [],
      hasNumberedRef: !1,
      namedGroupsByName: new Map(),
      nextIndex: 0,
      normalizeUnknownPropertyNames: n.normalizeUnknownPropertyNames,
      parent: null,
      skipBackrefValidation: n.skipBackrefValidation,
      skipLookbehindValidation: n.skipLookbehindValidation,
      skipPropertyNameValidation: n.skipPropertyNameValidation,
      subroutines: [],
      tokens: r.tokens,
      unicodePropertyMap: n.unicodePropertyMap,
      walk: i,
    },
    o = Ya(Ga(r.flags)),
    s = o.body[0];
  for (; a.nextIndex < r.tokens.length; ) {
    let e = i(s, {});
    e.type === `Alternative` ? (o.body.push(e), (s = e)) : s.body.push(e);
  }
  let {
    capturingGroups: c,
    hasNumberedRef: l,
    namedGroupsByName: u,
    subroutines: d,
  } = a;
  if (l && u.size && !n.rules.captureGroup)
    throw Error(
      `Numbered backref/subroutine not allowed when using named capture`,
    );
  for (let { ref: e } of d)
    if (typeof e == `number`) {
      if (e > c.length)
        throw Error(`Subroutine uses a group number that's not defined`);
      e && (c[e - 1].isSubroutined = !0);
    } else if (u.has(e)) {
      if (u.get(e).length > 1)
        throw Error(N`Subroutine uses a duplicate group name "\g<${e}>"`);
      u.get(e)[0].isSubroutined = !0;
    } else
      throw Error(
        N`Subroutine uses a group name that's not defined "\g<${e}>"`,
      );
  return o;
}
function Da({ kind: e }) {
  return La(
    Ri(
      {
        "^": `line_start`,
        $: `line_end`,
        "\\A": `string_start`,
        "\\b": `word_boundary`,
        "\\B": `word_boundary`,
        "\\G": `search_start`,
        "\\y": `text_segment_boundary`,
        "\\Y": `text_segment_boundary`,
        "\\z": `string_end`,
        "\\Z": `string_end_newline`,
      }[e],
      `Unexpected assertion kind "${e}"`,
    ),
    { negate: e === N`\B` || e === N`\Y` },
  );
}
function Oa({ raw: e }, t) {
  let n = /^\\k[<']/.test(e),
    r = n ? e.slice(3, -1) : e.slice(1),
    i = (n, r = !1) => {
      let i = t.capturingGroups.length,
        a = !1;
      if (n > i) {
        if (t.skipBackrefValidation) a = !0;
        else
          throw Error(`Not enough capturing groups defined to the left "${e}"`);
      }
      return ((t.hasNumberedRef = !0), Ra(r ? i + 1 - n : n, { orphan: a }));
    };
  if (n) {
    let n = /^(?<sign>-?)0*(?<num>[1-9]\d*)$/.exec(r);
    if (n) return i(+n.groups.num, !!n.groups.sign);
    if (/[-+]/.test(r)) throw Error(`Invalid backref name "${e}"`);
    if (!t.namedGroupsByName.has(r))
      throw Error(`Group name not defined to the left "${e}"`);
    return Ra(r);
  }
  return i(+r);
}
function ka(e, t, n) {
  let { tokens: r, walk: i } = t,
    a = t.parent,
    o = a.body.at(-1),
    s = r[t.nextIndex];
  if (
    !n.isCheckingRangeEnd &&
    o &&
    o.type !== `CharacterClass` &&
    o.type !== `CharacterClassRange` &&
    s &&
    s.type !== `CharacterClassOpen` &&
    s.type !== `CharacterClassClose` &&
    s.type !== `CharacterClassIntersector`
  ) {
    let e = i(a, { ...n, isCheckingRangeEnd: !0 });
    if (o.type === `Character` && e.type === `Character`)
      return (a.body.pop(), Ha(o, e));
    throw Error(`Invalid character class range`);
  }
  return Ba(Fi(`-`));
}
function Aa({ negate: e }, t, n) {
  let { tokens: r, walk: i } = t,
    a = r[t.nextIndex],
    o = [Va()],
    s = oo(a);
  for (; s.type !== `CharacterClassClose`; ) {
    if (s.type === `CharacterClassIntersector`) (o.push(Va()), t.nextIndex++);
    else {
      let e = o.at(-1);
      e.body.push(i(e, n));
    }
    s = oo(r[t.nextIndex], a);
  }
  let c = Va({ negate: e });
  return (
    o.length === 1
      ? (c.body = o[0].body)
      : ((c.kind = `intersection`),
        (c.body = o.map((e) => (e.body.length === 1 ? e.body[0] : e)))),
    t.nextIndex++,
    c
  );
}
function ja({ kind: e, negate: t, value: n }, r) {
  let {
    normalizeUnknownPropertyNames: i,
    skipPropertyNameValidation: a,
    unicodePropertyMap: o,
  } = r;
  if (e === `property`) {
    let r = ao(n);
    if (Li.has(r) && !o?.has(r)) ((e = `posix`), (n = r));
    else
      return Za(n, {
        negate: t,
        normalizeUnknownPropertyNames: i,
        skipPropertyNameValidation: a,
        unicodePropertyMap: o,
      });
  }
  return e === `posix` ? qa(n, { negate: t }) : Ua(e, { negate: t });
}
function Ma(e, t, n) {
  let {
      tokens: r,
      capturingGroups: i,
      namedGroupsByName: a,
      skipLookbehindValidation: o,
      walk: s,
    } = t,
    c = Qa(e),
    l = c.type === `AbsenceFunction`,
    u = no(c),
    d = u && c.negate;
  if (
    (c.type === `CapturingGroup` &&
      (i.push(c), c.name && Ii(a, c.name, []).push(c)),
    l && n.isInAbsenceFunction)
  )
    throw Error(`Nested absence function not supported by Oniguruma`);
  let f = so(r[t.nextIndex]);
  for (; f.type !== `GroupClose`; ) {
    if (f.type === `Alternator`) (c.body.push(Ia()), t.nextIndex++);
    else {
      let e = c.body.at(-1),
        t = s(e, {
          ...n,
          isInAbsenceFunction: n.isInAbsenceFunction || l,
          isInLookbehind: n.isInLookbehind || u,
          isInNegLookbehind: n.isInNegLookbehind || d,
        });
      if ((e.body.push(t), (u || n.isInLookbehind) && !o)) {
        let e = `Lookbehind includes a pattern not allowed by Oniguruma`;
        if (d || n.isInNegLookbehind) {
          if (to(t) || t.type === `CapturingGroup`) throw Error(e);
        } else if (to(t) || (no(t) && t.negate)) throw Error(e);
      }
    }
    f = so(r[t.nextIndex]);
  }
  return (t.nextIndex++, c);
}
function Na({ kind: e, min: t, max: n }, r) {
  let i = r.parent,
    a = i.body.at(-1);
  if (!a || !wa(a)) throw Error(`Quantifier requires a repeatable token`);
  let o = Ja(e, t, n, a);
  return (i.body.pop(), o);
}
function Pa({ raw: e }, t) {
  let { capturingGroups: n, subroutines: r } = t,
    i = e.slice(3, -1),
    a = /^(?<sign>[-+]?)0*(?<num>[1-9]\d*)$/.exec(i);
  if (a) {
    let e = +a.groups.num,
      r = n.length;
    if (
      ((t.hasNumberedRef = !0),
      (i = { "": e, "+": r + e, "-": r + 1 - e }[a.groups.sign]),
      i < 1)
    )
      throw Error(`Invalid subroutine number`);
  } else i === `0` && (i = 0);
  let o = Xa(i);
  return (r.push(o), o);
}
function Fa(e, t) {
  if (e !== `repeater`) throw Error(`Unexpected absence function kind "${e}"`);
  return { type: `AbsenceFunction`, kind: e, body: $a(t?.body) };
}
function Ia(e) {
  return { type: `Alternative`, body: eo(e?.body) };
}
function La(e, t) {
  let n = { type: `Assertion`, kind: e };
  return (
    (e === `word_boundary` || e === `text_segment_boundary`) &&
      (n.negate = !!t?.negate),
    n
  );
}
function Ra(e, t) {
  let n = !!t?.orphan;
  return { type: `Backreference`, ref: e, ...(n && { orphan: n }) };
}
function za(e, t) {
  let n = { name: void 0, isSubroutined: !1, ...t };
  if (n.name !== void 0 && !ro(n.name))
    throw Error(`Group name "${n.name}" invalid in Oniguruma`);
  return {
    type: `CapturingGroup`,
    number: e,
    ...(n.name && { name: n.name }),
    ...(n.isSubroutined && { isSubroutined: n.isSubroutined }),
    body: $a(t?.body),
  };
}
function Ba(e, t) {
  let n = { useLastValid: !1, ...t };
  if (e > 1114111) {
    let t = e.toString(16);
    if (n.useLastValid) e = 1114111;
    else
      throw Error(
        e > 1310719
          ? `Invalid code point out of range "\\x{${t}}"`
          : `Invalid code point out of range in JS "\\x{${t}}"`,
      );
  }
  return { type: `Character`, value: e };
}
function Va(e) {
  let t = { kind: `union`, negate: !1, ...e };
  return {
    type: `CharacterClass`,
    kind: t.kind,
    negate: t.negate,
    body: eo(e?.body),
  };
}
function Ha(e, t) {
  if (t.value < e.value) throw Error(`Character class range out of order`);
  return { type: `CharacterClassRange`, min: e, max: t };
}
function Ua(e, t) {
  let n = !!t?.negate,
    r = { type: `CharacterSet`, kind: e };
  return (
    (e === `digit` ||
      e === `hex` ||
      e === `newline` ||
      e === `space` ||
      e === `word`) &&
      (r.negate = n),
    (e === `text_segment` || (e === `newline` && !n)) &&
      (r.variableLength = !0),
    r
  );
}
function Wa(e, t = {}) {
  if (e === `keep`) return { type: `Directive`, kind: e };
  if (e === `flags`) return { type: `Directive`, kind: e, flags: Ri(t.flags) };
  throw Error(`Unexpected directive kind "${e}"`);
}
function Ga(e) {
  return { type: `Flags`, ...e };
}
function F(e) {
  let t = e?.atomic,
    n = e?.flags;
  if (t && n) throw Error(`Atomic group cannot have flags`);
  return {
    type: `Group`,
    ...(t && { atomic: t }),
    ...(n && { flags: n }),
    body: $a(e?.body),
  };
}
function I(e) {
  let t = { behind: !1, negate: !1, ...e };
  return {
    type: `LookaroundAssertion`,
    kind: t.behind ? `lookbehind` : `lookahead`,
    negate: t.negate,
    body: $a(e?.body),
  };
}
function Ka(e, t, n) {
  return { type: `NamedCallout`, kind: e, tag: t, arguments: n };
}
function qa(e, t) {
  let n = !!t?.negate;
  if (!Li.has(e)) throw Error(`Invalid POSIX class "${e}"`);
  return { type: `CharacterSet`, kind: `posix`, value: e, negate: n };
}
function Ja(e, t, n, r) {
  if (t > n) throw Error(`Invalid reversed quantifier range`);
  return { type: `Quantifier`, kind: e, min: t, max: n, body: r };
}
function Ya(e, t) {
  return { type: `Regex`, body: $a(t?.body), flags: e };
}
function Xa(e) {
  return { type: `Subroutine`, ref: e };
}
function Za(e, t) {
  let n = {
      negate: !1,
      normalizeUnknownPropertyNames: !1,
      skipPropertyNameValidation: !1,
      unicodePropertyMap: null,
      ...t,
    },
    r = n.unicodePropertyMap?.get(ao(e));
  if (!r) {
    if (n.normalizeUnknownPropertyNames) r = io(e);
    else if (n.unicodePropertyMap && !n.skipPropertyNameValidation)
      throw Error(N`Invalid Unicode property "\p{${e}}"`);
  }
  return {
    type: `CharacterSet`,
    kind: `property`,
    value: r ?? e,
    negate: n.negate,
  };
}
function Qa({ flags: e, kind: t, name: n, negate: r, number: i }) {
  switch (t) {
    case `absence_repeater`:
      return Fa(`repeater`);
    case `atomic`:
      return F({ atomic: !0 });
    case `capturing`:
      return za(i, { name: n });
    case `group`:
      return F({ flags: e });
    case `lookahead`:
    case `lookbehind`:
      return I({ behind: t === `lookbehind`, negate: r });
    default:
      throw Error(`Unexpected group kind "${t}"`);
  }
}
function $a(e) {
  if (e === void 0) e = [Ia()];
  else if (
    !Array.isArray(e) ||
    !e.length ||
    !e.every((e) => e.type === `Alternative`)
  )
    throw Error(
      `Invalid body; expected array of one or more Alternative nodes`,
    );
  return e;
}
function eo(e) {
  if (e === void 0) e = [];
  else if (!Array.isArray(e) || !e.every((e) => !!e.type))
    throw Error(`Invalid body; expected array of nodes`);
  return e;
}
function to(e) {
  return e.type === `LookaroundAssertion` && e.kind === `lookahead`;
}
function no(e) {
  return e.type === `LookaroundAssertion` && e.kind === `lookbehind`;
}
function ro(e) {
  return /^[\p{Alpha}\p{Pc}][^)]*$/u.test(e);
}
function io(e) {
  return e
    .trim()
    .replace(/[- _]+/g, `_`)
    .replace(/[A-Z][a-z]+(?=[A-Z])/g, `$&_`)
    .replace(
      /[A-Za-z]+/g,
      (e) => e[0].toUpperCase() + e.slice(1).toLowerCase(),
    );
}
function ao(e) {
  return e.replace(/[- _]+/g, ``).toLowerCase();
}
function oo(e, t) {
  return Ri(
    e,
    `${t?.type === `Character` && t.value === 93 ? `Empty` : `Unclosed`} character class`,
  );
}
function so(e) {
  return Ri(e, `Unclosed group`);
}
function co(e, t, n = null) {
  function r(e, t) {
    for (let n = 0; n < e.length; n++) {
      let r = i(e[n], t, n, e);
      n = Math.max(-1, n + r);
    }
  }
  function i(a, o = null, s = null, c = null) {
    let l = 0,
      u = !1,
      d = {
        node: a,
        parent: o,
        key: s,
        container: c,
        root: e,
        remove() {
          (lo(c).splice(Math.max(0, uo(s) + l), 1), l--, (u = !0));
        },
        removeAllNextSiblings() {
          return lo(c).splice(uo(s) + 1);
        },
        removeAllPrevSiblings() {
          let e = uo(s) + l;
          return ((l -= e), lo(c).splice(0, Math.max(0, e)));
        },
        replaceWith(e, t = {}) {
          let n = !!t.traverse;
          (c
            ? (c[Math.max(0, uo(s) + l)] = e)
            : (Ri(o, `Can't replace root node`)[s] = e),
            n && i(e, o, s, c),
            (u = !0));
        },
        replaceWithMultiple(e, t = {}) {
          let n = !!t.traverse;
          if (
            (lo(c).splice(Math.max(0, uo(s) + l), 1, ...e),
            (l += e.length - 1),
            n)
          ) {
            let t = 0;
            for (let n = 0; n < e.length; n++)
              t += i(e[n], o, uo(s) + n + t, c);
          }
          u = !0;
        },
        skip() {
          u = !0;
        },
      },
      { type: f } = a,
      p = t[`*`],
      m = t[f],
      h = typeof p == `function` ? p : p?.enter,
      g = typeof m == `function` ? m : m?.enter;
    if ((h?.(d, n), g?.(d, n), !u))
      switch (f) {
        case `AbsenceFunction`:
        case `CapturingGroup`:
        case `Group`:
          r(a.body, a);
          break;
        case `Alternative`:
        case `CharacterClass`:
          r(a.body, a);
          break;
        case `Assertion`:
        case `Backreference`:
        case `Character`:
        case `CharacterSet`:
        case `Directive`:
        case `Flags`:
        case `NamedCallout`:
        case `Subroutine`:
          break;
        case `CharacterClassRange`:
          (i(a.min, a, `min`), i(a.max, a, `max`));
          break;
        case `LookaroundAssertion`:
          r(a.body, a);
          break;
        case `Quantifier`:
          i(a.body, a, `body`);
          break;
        case `Regex`:
          (r(a.body, a), i(a.flags, a, `flags`));
          break;
        default:
          throw Error(`Unexpected node type "${f}"`);
      }
    return (m?.exit?.(d, n), p?.exit?.(d, n), l);
  }
  return (i(e), e);
}
function lo(e) {
  if (!Array.isArray(e)) throw Error(`Container expected`);
  return e;
}
function uo(e) {
  if (typeof e != `number`) throw Error(`Numeric key expected`);
  return e;
}
const fo = String.raw`\(\?(?:[:=!>A-Za-z\-]|<[=!]|\(DEFINE\))`;
function po(e, t) {
  for (let n = 0; n < e.length; n++) e[n] >= t && e[n]++;
}
function mo(e, t, n, r) {
  return e.slice(0, t) + r + e.slice(t + n.length);
}
const L = Object.freeze({ DEFAULT: `DEFAULT`, CHAR_CLASS: `CHAR_CLASS` });
function ho(e, t, n, r) {
  let i = new RegExp(String.raw`${t}|(?<$skip>\[\^?|\\?.)`, `gsu`),
    a = [!1],
    o = 0,
    s = ``;
  for (let t of e.matchAll(i)) {
    let {
      0: e,
      groups: { $skip: i },
    } = t;
    if (!i && (!r || (r === L.DEFAULT) == !o)) {
      n instanceof Function
        ? (s += n(t, {
            context: o ? L.CHAR_CLASS : L.DEFAULT,
            negated: a[a.length - 1],
          }))
        : (s += n);
      continue;
    }
    (e[0] === `[`
      ? (o++, a.push(e[1] === `^`))
      : e === `]` && o && (o--, a.pop()),
      (s += e));
  }
  return s;
}
function go(e, t, n, r) {
  ho(e, t, n, r);
}
function _o(e, t, n = 0, r) {
  if (!new RegExp(t, `su`).test(e)) return null;
  let i = RegExp(`${t}|(?<$skip>\\\\?.)`, `gsu`);
  i.lastIndex = n;
  let a = 0,
    o;
  for (; (o = i.exec(e)); ) {
    let {
      0: e,
      groups: { $skip: t },
    } = o;
    if (!t && (!r || (r === L.DEFAULT) == !a)) return o;
    (e === `[` ? a++ : e === `]` && a && a--,
      i.lastIndex == o.index && i.lastIndex++);
  }
  return null;
}
function vo(e, t, n) {
  return !!_o(e, t, 0, n);
}
function yo(e, t) {
  let n = /\\?./gsu;
  n.lastIndex = t;
  let r = e.length,
    i = 0,
    a = 1,
    o;
  for (; (o = n.exec(e)); ) {
    let [e] = o;
    if (e === `[`) i++;
    else if (i) e === `]` && i--;
    else if (e === `(`) a++;
    else if (e === `)` && (a--, !a)) {
      r = o.index;
      break;
    }
  }
  return e.slice(t, r);
}
const bo = new RegExp(
  String.raw`(?<noncapturingStart>${fo})|(?<capturingStart>\((?:\?<[^>]+>)?)|\\?.`,
  `gsu`,
);
function xo(e, t) {
  let n = t?.hiddenCaptures ?? [],
    r = t?.captureTransfers ?? new Map();
  if (!/\(\?>/.test(e))
    return { pattern: e, captureTransfers: r, hiddenCaptures: n };
  let i = [0],
    a = [],
    o = 0,
    s = 0,
    c = NaN,
    l;
  do {
    l = !1;
    let t = 0,
      u = 0,
      d = !1,
      f;
    for (bo.lastIndex = Number.isNaN(c) ? 0 : c + 7; (f = bo.exec(e)); ) {
      let {
        0: p,
        index: m,
        groups: { capturingStart: h, noncapturingStart: g },
      } = f;
      if (p === `[`) t++;
      else if (t) p === `]` && t--;
      else if (p === `(?>` && !d) ((c = m), (d = !0));
      else if (d && g) u++;
      else if (h) d ? u++ : (o++, i.push(o + s));
      else if (p === `)` && d) {
        if (!u) {
          s++;
          let t = o + s;
          if (
            ((e = `${e.slice(0, c)}(?:(?=(${e.slice(c + 3, m)}))<$$${t}>)${e.slice(m + 1)}`),
            (l = !0),
            a.push(t),
            po(n, t),
            r.size)
          ) {
            let e = new Map();
            (r.forEach((n, r) => {
              e.set(
                r >= t ? r + 1 : r,
                n.map((e) => (e >= t ? e + 1 : e)),
              );
            }),
              (r = e));
          }
          break;
        }
        u--;
      }
    }
  } while (l);
  return (
    n.push(...a),
    (e = ho(
      e,
      String.raw`\\(?<backrefNum>[1-9]\d*)|<\$\$(?<wrappedBackrefNum>\d+)>`,
      ({ 0: e, groups: { backrefNum: t, wrappedBackrefNum: n } }) => {
        if (t) {
          let n = +t;
          if (n > i.length - 1)
            throw Error(`Backref "${e}" greater than number of captures`);
          return `\\${i[n]}`;
        }
        return `\\${n}`;
      },
      L.DEFAULT,
    )),
    { pattern: e, captureTransfers: r, hiddenCaptures: n }
  );
}
const So = String.raw`(?:[?*+]|\{\d+(?:,\d*)?\})`,
  Co = new RegExp(
    String.raw`
\\(?: \d+
  | c[A-Za-z]
  | [gk]<[^>]+>
  | [pPu]\{[^\}]+\}
  | u[A-Fa-f\d]{4}
  | x[A-Fa-f\d]{2}
  )
| \((?: \? (?: [:=!>]
  | <(?:[=!]|[^>]+>)
  | [A-Za-z\-]+:
  | \(DEFINE\)
  ))?
| (?<qBase>${So})(?<qMod>[?+]?)(?<invalidQ>[?*+\{]?)
| \\?.
`.replace(/\s+/g, ``),
    `gsu`,
  );
function wo(e) {
  if (!RegExp(`${So}\\+`).test(e)) return { pattern: e };
  let t = [],
    n = null,
    r = null,
    i = ``,
    a = 0,
    o;
  for (Co.lastIndex = 0; (o = Co.exec(e)); ) {
    let {
      0: s,
      index: c,
      groups: { qBase: l, qMod: u, invalidQ: d },
    } = o;
    if (s === `[`) (a || (r = c), a++);
    else if (s === `]`) a ? a-- : (r = null);
    else if (!a) {
      if (u === `+` && i && !i.startsWith(`(`)) {
        if (d) throw Error(`Invalid quantifier "${s}"`);
        let t = -1;
        if (/^\{\d+\}$/.test(l)) e = mo(e, c + l.length, u, ``);
        else {
          if (i === `)` || i === `]`) {
            let t = i === `)` ? n : r;
            if (t === null) throw Error(`Invalid unmatched "${i}"`);
            e = `${e.slice(0, t)}(?>${e.slice(t, c)}${l})${e.slice(c + s.length)}`;
          } else
            e = `${e.slice(0, c - i.length)}(?>${i}${l})${e.slice(c + s.length)}`;
          t += 4;
        }
        Co.lastIndex += t;
      } else
        s[0] === `(` ? t.push(c) : s === `)` && (n = t.length ? t.pop() : null);
    }
    i = s;
  }
  return { pattern: e };
}
const R = String.raw,
  To = R`\(\?R=(?<rDepth>[^\)]+)\)|${R`\\g<(?<gRNameOrNum>[^>&]+)&R=(?<gRDepth>[^>]+)>`}`,
  Eo = R`\(\?<(?![=!])(?<captureName>[^>]+)>`,
  Do = R`${Eo}|(?<unnamed>\()(?!\?)`,
  z = new RegExp(R`${Eo}|${To}|\(\?|\\?.`, `gsu`),
  Oo = `Cannot use multiple overlapping recursions`;
function ko(e, t) {
  let { hiddenCaptures: n, mode: r } = {
      hiddenCaptures: [],
      mode: `plugin`,
      ...t,
    },
    i = t?.captureTransfers ?? new Map();
  if (!new RegExp(To, `su`).test(e))
    return { pattern: e, captureTransfers: i, hiddenCaptures: n };
  if (r === `plugin` && vo(e, R`\(\?\(DEFINE\)`, L.DEFAULT))
    throw Error(`DEFINE groups cannot be used with recursion`);
  let a = [],
    o = vo(e, R`\\[1-9]`, L.DEFAULT),
    s = new Map(),
    c = [],
    l = !1,
    u = 0,
    d = 0,
    f;
  for (z.lastIndex = 0; (f = z.exec(e)); ) {
    let {
      0: t,
      groups: { captureName: p, rDepth: m, gRNameOrNum: h, gRDepth: g },
    } = f;
    if (t === `[`) u++;
    else if (u) t === `]` && u--;
    else {
      if (m) {
        if ((Ao(m), l)) throw Error(Oo);
        if (o)
          throw Error(
            `${r === `external` ? `Backrefs` : `Numbered backrefs`} cannot be used with global recursion`,
          );
        let t = e.slice(0, f.index),
          s = e.slice(z.lastIndex);
        if (vo(s, To, L.DEFAULT)) throw Error(Oo);
        let c = m - 1;
        ((e = jo(t, s, c, !1, n, a, d)), (i = Po(i, t, c, a.length, 0, d)));
        break;
      }
      if (h) {
        Ao(g);
        let u = !1;
        for (let e of c)
          if (e.name === h || e.num === +h) {
            if (((u = !0), e.hasRecursedWithin)) throw Error(Oo);
            break;
          }
        if (!u)
          throw Error(
            R`Recursive \g cannot be used outside the referenced group "${r === `external` ? h : R`\g<${h}&R=${g}>`}"`,
          );
        let p = s.get(h),
          m = yo(e, p);
        if (o && vo(m, R`${Eo}|\((?!\?)`, L.DEFAULT))
          throw Error(
            `${r === `external` ? `Backrefs` : `Numbered backrefs`} cannot be used with recursion of capturing groups`,
          );
        let _ = e.slice(p, f.index),
          v = m.slice(_.length + t.length),
          y = a.length,
          b = g - 1,
          x = jo(_, v, b, !0, n, a, d);
        ((i = Po(i, _, b, a.length - y, y, d)),
          (e = `${e.slice(0, p)}${x}${e.slice(p + m.length)}`),
          (z.lastIndex += x.length - t.length - _.length - v.length),
          c.forEach((e) => (e.hasRecursedWithin = !0)),
          (l = !0));
      } else if (p)
        (d++,
          s.set(String(d), z.lastIndex),
          s.set(p, z.lastIndex),
          c.push({ num: d, name: p }));
      else if (t[0] === `(`) {
        let e = t === `(`;
        (e && (d++, s.set(String(d), z.lastIndex)),
          c.push(e ? { num: d } : {}));
      } else t === `)` && c.pop();
    }
  }
  return (n.push(...a), { pattern: e, captureTransfers: i, hiddenCaptures: n });
}
function Ao(e) {
  let t = `Max depth must be integer between 2 and 100; used ${e}`;
  if (!/^[1-9]\d*$/.test(e) || ((e = +e), e < 2 || e > 100)) throw Error(t);
}
function jo(e, t, n, r, i, a, o) {
  let s = new Set();
  r &&
    go(
      e + t,
      Eo,
      ({ groups: { captureName: e } }) => {
        s.add(e);
      },
      L.DEFAULT,
    );
  let c = [n, r ? s : null, i, a, o];
  return `${e}${Mo(`(?:${e}`, `forward`, ...c)}(?:)${Mo(`${t})`, `backward`, ...c)}${t}`;
}
function Mo(e, t, n, r, i, a, o) {
  let s = (e) => (t === `forward` ? e + 2 : n - e + 2 - 1),
    c = ``;
  for (let t = 0; t < n; t++) {
    let n = s(t);
    c += ho(
      e,
      R`${Do}|\\k<(?<backref>[^>]+)>`,
      ({ 0: e, groups: { captureName: t, unnamed: s, backref: c } }) => {
        if (c && r && !r.has(c)) return e;
        let l = `_$${n}`;
        if (s || t) {
          let n = o + a.length + 1;
          return (a.push(n), No(i, n), s ? e : `(?<${t}${l}>`);
        }
        return R`\k<${c}${l}>`;
      },
      L.DEFAULT,
    );
  }
  return c;
}
function No(e, t) {
  for (let n = 0; n < e.length; n++) e[n] >= t && e[n]++;
}
function Po(e, t, n, r, i, a) {
  if (e.size && r) {
    let o = 0;
    go(t, Do, () => o++, L.DEFAULT);
    let s = a - o + i,
      c = new Map();
    return (
      e.forEach((e, t) => {
        let i = (r - o * n) / n,
          a = o * n,
          l = t > s + o ? t + r : t,
          u = [];
        for (let t of e)
          if (t <= s) u.push(t);
          else if (t > s + o + i) u.push(t + r);
          else if (t <= s + o) for (let e = 0; e <= n; e++) u.push(t + o * e);
          else for (let e = 0; e <= n; e++) u.push(t + a + i * e);
        c.set(l, u);
      }),
      c
    );
  }
  return e;
}
var B = String.fromCodePoint,
  V = String.raw,
  H = {
    flagGroups: (() => {
      try {
        RegExp(`(?i:)`);
      } catch {
        return !1;
      }
      return !0;
    })(),
    unicodeSets: (() => {
      try {
        RegExp(`[[]]`, `v`);
      } catch {
        return !1;
      }
      return !0;
    })(),
  };
((H.bugFlagVLiteralHyphenIsRange = H.unicodeSets
  ? (() => {
      try {
        new RegExp(V`[\d\-a]`, `v`);
      } catch {
        return !0;
      }
      return !1;
    })()
  : !1),
  (H.bugNestedClassIgnoresNegation =
    H.unicodeSets && RegExp(`[[^a]]`, `v`).test(`a`)));
function Fo(e, { enable: t, disable: n }) {
  return {
    dotAll: !n?.dotAll && !!(t?.dotAll || e.dotAll),
    ignoreCase: !n?.ignoreCase && !!(t?.ignoreCase || e.ignoreCase),
  };
}
function Io(e, t, n) {
  return (e.has(t) || e.set(t, n), e.get(t));
}
function Lo(e, t) {
  return zo[e] >= zo[t];
}
function Ro(e, t) {
  if (e == null) throw Error(t ?? `Value expected`);
  return e;
}
var zo = { ES2025: 2025, ES2024: 2024, ES2018: 2018 },
  Bo = { auto: `auto`, ES2025: `ES2025`, ES2024: `ES2024`, ES2018: `ES2018` };
function Vo(e = {}) {
  if ({}.toString.call(e) !== `[object Object]`)
    throw Error(`Unexpected options`);
  if (e.target !== void 0 && !Bo[e.target])
    throw Error(`Unexpected target "${e.target}"`);
  let t = {
    accuracy: `default`,
    avoidSubclass: !1,
    flags: ``,
    global: !1,
    hasIndices: !1,
    lazyCompileLength: 1 / 0,
    target: `auto`,
    verbose: !1,
    ...e,
    rules: {
      allowOrphanBackrefs: !1,
      asciiWordBoundaries: !1,
      captureGroup: !1,
      recursionLimit: 20,
      singleline: !1,
      ...e.rules,
    },
  };
  return (
    t.target === `auto` &&
      (t.target = H.flagGroups
        ? `ES2025`
        : H.unicodeSets
          ? `ES2024`
          : `ES2018`),
    t
  );
}
var Ho = `[	-\r ]`,
  Uo = new Set([B(304), B(305)]),
  U = V`[\p{L}\p{M}\p{N}\p{Pc}]`;
function Wo(e) {
  if (Uo.has(e)) return [e];
  let t = new Set(),
    n = e.toLowerCase(),
    r = n.toUpperCase(),
    i = Jo.get(n),
    a = Ko.get(n),
    o = qo.get(n);
  return (
    [...r].length === 1 && t.add(r),
    o && t.add(o),
    i && t.add(i),
    t.add(n),
    a && t.add(a),
    [...t]
  );
}
var Go = new Map(
    `C Other
Cc Control cntrl
Cf Format
Cn Unassigned
Co Private_Use
Cs Surrogate
L Letter
LC Cased_Letter
Ll Lowercase_Letter
Lm Modifier_Letter
Lo Other_Letter
Lt Titlecase_Letter
Lu Uppercase_Letter
M Mark Combining_Mark
Mc Spacing_Mark
Me Enclosing_Mark
Mn Nonspacing_Mark
N Number
Nd Decimal_Number digit
Nl Letter_Number
No Other_Number
P Punctuation punct
Pc Connector_Punctuation
Pd Dash_Punctuation
Pe Close_Punctuation
Pf Final_Punctuation
Pi Initial_Punctuation
Po Other_Punctuation
Ps Open_Punctuation
S Symbol
Sc Currency_Symbol
Sk Modifier_Symbol
Sm Math_Symbol
So Other_Symbol
Z Separator
Zl Line_Separator
Zp Paragraph_Separator
Zs Space_Separator
ASCII
ASCII_Hex_Digit AHex
Alphabetic Alpha
Any
Assigned
Bidi_Control Bidi_C
Bidi_Mirrored Bidi_M
Case_Ignorable CI
Cased
Changes_When_Casefolded CWCF
Changes_When_Casemapped CWCM
Changes_When_Lowercased CWL
Changes_When_NFKC_Casefolded CWKCF
Changes_When_Titlecased CWT
Changes_When_Uppercased CWU
Dash
Default_Ignorable_Code_Point DI
Deprecated Dep
Diacritic Dia
Emoji
Emoji_Component EComp
Emoji_Modifier EMod
Emoji_Modifier_Base EBase
Emoji_Presentation EPres
Extended_Pictographic ExtPict
Extender Ext
Grapheme_Base Gr_Base
Grapheme_Extend Gr_Ext
Hex_Digit Hex
IDS_Binary_Operator IDSB
IDS_Trinary_Operator IDST
ID_Continue IDC
ID_Start IDS
Ideographic Ideo
Join_Control Join_C
Logical_Order_Exception LOE
Lowercase Lower
Math
Noncharacter_Code_Point NChar
Pattern_Syntax Pat_Syn
Pattern_White_Space Pat_WS
Quotation_Mark QMark
Radical
Regional_Indicator RI
Sentence_Terminal STerm
Soft_Dotted SD
Terminal_Punctuation Term
Unified_Ideograph UIdeo
Uppercase Upper
Variation_Selector VS
White_Space space
XID_Continue XIDC
XID_Start XIDS`
      .split(/\s/)
      .map((e) => [ao(e), e]),
  ),
  Ko = new Map([
    [`s`, B(383)],
    [B(383), `s`],
  ]),
  qo = new Map([
    [B(223), B(7838)],
    [B(107), B(8490)],
    [B(229), B(8491)],
    [B(969), B(8486)],
  ]),
  Jo = new Map([
    W(453),
    W(456),
    W(459),
    W(498),
    ...Zo(8072, 8079),
    ...Zo(8088, 8095),
    ...Zo(8104, 8111),
    W(8124),
    W(8140),
    W(8188),
  ]),
  Yo = new Map([
    [`alnum`, V`[\p{Alpha}\p{Nd}]`],
    [`alpha`, V`\p{Alpha}`],
    [`ascii`, V`\p{ASCII}`],
    [`blank`, V`[\p{Zs}\t]`],
    [`cntrl`, V`\p{Cc}`],
    [`digit`, V`\p{Nd}`],
    [`graph`, V`[\P{space}&&\P{Cc}&&\P{Cn}&&\P{Cs}]`],
    [`lower`, V`\p{Lower}`],
    [`print`, V`[[\P{space}&&\P{Cc}&&\P{Cn}&&\P{Cs}]\p{Zs}]`],
    [`punct`, V`[\p{P}\p{S}]`],
    [`space`, V`\p{space}`],
    [`upper`, V`\p{Upper}`],
    [`word`, V`[\p{Alpha}\p{M}\p{Nd}\p{Pc}]`],
    [`xdigit`, V`\p{AHex}`],
  ]);
function Xo(e, t) {
  let n = [];
  for (let r = e; r <= t; r++) n.push(r);
  return n;
}
function W(e) {
  let t = B(e);
  return [t.toLowerCase(), t];
}
function Zo(e, t) {
  return Xo(e, t).map((e) => W(e));
}
var Qo = new Set([
  `Lower`,
  `Lowercase`,
  `Upper`,
  `Uppercase`,
  `Ll`,
  `Lowercase_Letter`,
  `Lt`,
  `Titlecase_Letter`,
  `Lu`,
  `Uppercase_Letter`,
]);
function $o(e, t) {
  let n = {
    accuracy: `default`,
    asciiWordBoundaries: !1,
    avoidSubclass: !1,
    bestEffortTarget: `ES2025`,
    ...t,
  };
  rs(e);
  let r = {
    accuracy: n.accuracy,
    asciiWordBoundaries: n.asciiWordBoundaries,
    avoidSubclass: n.avoidSubclass,
    flagDirectivesByAlt: new Map(),
    jsGroupNameMap: new Map(),
    minTargetEs2024: Lo(n.bestEffortTarget, `ES2024`),
    passedLookbehind: !1,
    strategy: null,
    subroutineRefMap: new Map(),
    supportedGNodes: new Set(),
    digitIsAscii: e.flags.digitIsAscii,
    spaceIsAscii: e.flags.spaceIsAscii,
    wordIsAscii: e.flags.wordIsAscii,
  };
  co(e, es, r);
  let i = { dotAll: e.flags.dotAll, ignoreCase: e.flags.ignoreCase },
    a = {
      currentFlags: i,
      prevFlags: null,
      globalFlags: i,
      groupOriginByCopy: new Map(),
      groupsByName: new Map(),
      multiplexCapturesToLeftByRef: new Map(),
      openRefs: new Map(),
      reffedNodesByReferencer: new Map(),
      subroutineRefMap: r.subroutineRefMap,
    };
  return (
    co(e, ts, a),
    co(e, ns, {
      groupsByName: a.groupsByName,
      highestOrphanBackref: 0,
      numCapturesToLeft: 0,
      reffedNodesByReferencer: a.reffedNodesByReferencer,
    }),
    (e._originMap = a.groupOriginByCopy),
    (e._strategy = r.strategy),
    e
  );
}
var es = {
    AbsenceFunction({ node: e, parent: t, replaceWith: n }) {
      let { body: r, kind: i } = e;
      if (i === `repeater`) {
        let e = F();
        e.body[0].body.push(I({ negate: !0, body: r }), Za(`Any`));
        let i = F();
        (i.body[0].body.push(Ja(`greedy`, 0, 1 / 0, e)),
          n(q(i, t), { traverse: !0 }));
      } else throw Error(`Unsupported absence function "(?~|"`);
    },
    Alternative: {
      enter({ node: e, parent: t, key: n }, { flagDirectivesByAlt: r }) {
        let i = e.body.filter((e) => e.kind === `flags`);
        for (let e = n + 1; e < t.body.length; e++) {
          let n = t.body[e];
          Io(r, n, []).push(...i);
        }
      },
      exit({ node: e }, { flagDirectivesByAlt: t }) {
        if (t.get(e)?.length) {
          let n = us(t.get(e));
          if (n) {
            let t = F({ flags: n });
            ((t.body[0].body = e.body), (e.body = [q(t, e)]));
          }
        }
      },
    },
    Assertion(
      {
        node: e,
        parent: t,
        key: n,
        container: r,
        root: i,
        remove: a,
        replaceWith: o,
      },
      s,
    ) {
      let { kind: c, negate: l } = e,
        {
          asciiWordBoundaries: u,
          avoidSubclass: d,
          supportedGNodes: f,
          wordIsAscii: p,
        } = s;
      if (c === `text_segment_boundary`)
        throw Error(`Unsupported text segment boundary "\\${l ? `Y` : `y`}"`);
      if (c === `line_end`)
        o(
          q(
            I({
              body: [Ia({ body: [La(`string_end`)] }), Ia({ body: [Ba(10)] })],
            }),
            t,
          ),
        );
      else if (c === `line_start`)
        o(q(G(V`(?<=\A|\n(?!\z))`, { skipLookbehindValidation: !0 }), t));
      else if (c === `search_start`) {
        if (f.has(e)) ((i.flags.sticky = !0), a());
        else {
          let e = r[n - 1];
          if (e && gs(e)) o(q(I({ negate: !0 }), t));
          else if (d)
            throw Error(V`Uses "\G" in a way that requires a subclass`);
          else (o(K(La(`string_start`), t)), (s.strategy = `clip_search`));
        }
      } else if (c !== `string_end` && c !== `string_start`) {
        if (c === `string_end_newline`) o(q(G(V`(?=\n?\z)`), t));
        else if (c === `word_boundary`) {
          if (!p && !u) {
            let e = `(?:(?<=${U})(?!${U})|(?<!${U})(?=${U}))`,
              n = `(?:(?<=${U})(?=${U})|(?<!${U})(?!${U}))`;
            o(q(G(l ? n : e), t));
          }
        } else throw Error(`Unexpected assertion kind "${c}"`);
      }
    },
    Backreference({ node: e }, { jsGroupNameMap: t }) {
      let { ref: n } = e;
      typeof n == `string` && !vs(n) && ((n = ls(n, t)), (e.ref = n));
    },
    CapturingGroup({ node: e }, { jsGroupNameMap: t, subroutineRefMap: n }) {
      let { name: r } = e;
      (r && !vs(r) && ((r = ls(r, t)), (e.name = r)),
        n.set(e.number, e),
        r && n.set(r, e));
    },
    CharacterClassRange({ node: e, parent: t, replaceWith: n }) {
      t.kind === `intersection` && n(q(Va({ body: [e] }), t), { traverse: !0 });
    },
    CharacterSet(
      { node: e, parent: t, replaceWith: n },
      {
        accuracy: r,
        minTargetEs2024: i,
        digitIsAscii: a,
        spaceIsAscii: o,
        wordIsAscii: s,
      },
    ) {
      let { kind: c, negate: l, value: u } = e;
      if (a && (c === `digit` || u === `digit`)) {
        n(K(Ua(`digit`, { negate: l }), t));
        return;
      }
      if (o && (c === `space` || u === `space`)) {
        n(q(ys(G(Ho), l), t));
        return;
      }
      if (s && (c === `word` || u === `word`)) {
        n(K(Ua(`word`, { negate: l }), t));
        return;
      }
      if (c === `any`) n(K(Za(`Any`), t));
      else if (c === `digit`) n(K(Za(`Nd`, { negate: l }), t));
      else if (c !== `dot`) {
        if (c === `text_segment`) {
          if (r === `strict`)
            throw Error(V`Use of "\X" requires non-strict accuracy`);
          let e = `\\p{Emoji}(?:\\p{EMod}|\\uFE0F\\u20E3?|[\\x{E0020}-\\x{E007E}]+\\x{E007F})?`,
            a = V`\p{RI}{2}|${e}(?:\u200D${e})*`;
          n(
            q(
              G(V`(?>\r\n|${i ? V`\p{RGI_Emoji}` : a}|\P{M}\p{M}*)`, {
                skipPropertyNameValidation: !0,
              }),
              t,
            ),
          );
        } else if (c === `hex`) n(K(Za(`AHex`, { negate: l }), t));
        else if (c === `newline`)
          n(
            q(
              G(
                l
                  ? `[^
]`
                  : `(?>\r
?|[
\v\f\u2028\u2029])`,
              ),
              t,
            ),
          );
        else if (c === `posix`) {
          if (!i && (u === `graph` || u === `print`)) {
            if (r === `strict`)
              throw Error(
                `POSIX class "${u}" requires min target ES2024 or non-strict accuracy`,
              );
            let e = { graph: `!-~`, print: ` -~` }[u];
            (l &&
              (e = `\0-${B(e.codePointAt(0) - 1)}${B(e.codePointAt(2) + 1)}-\u{10FFFF}`),
              n(q(G(`[${e}]`), t)));
          } else n(q(ys(G(Yo.get(u)), l), t));
        } else if (c === `property`) Go.has(ao(u)) || (e.key = `sc`);
        else if (c === `space`) n(K(Za(`space`, { negate: l }), t));
        else if (c === `word`) n(q(ys(G(U), l), t));
        else throw Error(`Unexpected character set kind "${c}"`);
      }
    },
    Directive({
      node: e,
      parent: t,
      root: n,
      remove: r,
      replaceWith: i,
      removeAllPrevSiblings: a,
      removeAllNextSiblings: o,
    }) {
      let { kind: s, flags: c } = e;
      if (s === `flags`) {
        if (!c.enable && !c.disable) r();
        else {
          let e = F({ flags: c });
          ((e.body[0].body = o()), i(q(e, t), { traverse: !0 }));
        }
      } else if (s === `keep`) {
        let e = n.body[0],
          r =
            n.body.length === 1 &&
            Ca(e, { type: `Group` }) &&
            e.body[0].body.length === 1
              ? e.body[0]
              : n;
        if (t.parent !== r || r.body.length > 1)
          throw Error(V`Uses "\K" in a way that's unsupported`);
        let o = I({ behind: !0 });
        ((o.body[0].body = a()), i(q(o, t)));
      } else throw Error(`Unexpected directive kind "${s}"`);
    },
    Flags({ node: e, parent: t }) {
      if (e.posixIsAscii) throw Error(`Unsupported flag "P"`);
      if (e.textSegmentMode === `word`) throw Error(`Unsupported flag "y{w}"`);
      ([
        `digitIsAscii`,
        `extended`,
        `posixIsAscii`,
        `spaceIsAscii`,
        `wordIsAscii`,
        `textSegmentMode`,
      ].forEach((t) => delete e[t]),
        Object.assign(e, {
          global: !1,
          hasIndices: !1,
          multiline: !1,
          sticky: e.sticky ?? !1,
        }),
        (t.options = { disable: { x: !0, n: !0 }, force: { v: !0 } }));
    },
    Group({ node: e }) {
      if (!e.flags) return;
      let { enable: t, disable: n } = e.flags;
      (t?.extended && delete t.extended,
        n?.extended && delete n.extended,
        t?.dotAll && n?.dotAll && delete t.dotAll,
        t?.ignoreCase && n?.ignoreCase && delete t.ignoreCase,
        t && !Object.keys(t).length && delete e.flags.enable,
        n && !Object.keys(n).length && delete e.flags.disable,
        !e.flags.enable && !e.flags.disable && delete e.flags);
    },
    LookaroundAssertion({ node: e }, t) {
      let { kind: n } = e;
      n === `lookbehind` && (t.passedLookbehind = !0);
    },
    NamedCallout({ node: e, parent: t, replaceWith: n }) {
      let { kind: r } = e;
      if (r === `fail`) n(q(I({ negate: !0 }), t));
      else throw Error(`Unsupported named callout "(*${r.toUpperCase()}"`);
    },
    Quantifier({ node: e }) {
      if (e.body.type === `Quantifier`) {
        let t = F();
        (t.body[0].body.push(e.body), (e.body = q(t, e)));
      }
    },
    Regex: {
      enter({ node: e }, { supportedGNodes: t }) {
        let n = [],
          r = !1,
          i = !1;
        for (let t of e.body)
          if (t.body.length === 1 && t.body[0].kind === `search_start`)
            t.body.pop();
          else {
            let e = ps(t.body);
            e
              ? ((r = !0), Array.isArray(e) ? n.push(...e) : n.push(e))
              : (i = !0);
          }
        r && !i && n.forEach((e) => t.add(e));
      },
      exit(e, { accuracy: t, passedLookbehind: n, strategy: r }) {
        if (t === `strict` && n && r)
          throw Error(V`Uses "\G" in a way that requires non-strict accuracy`);
      },
    },
    Subroutine({ node: e }, { jsGroupNameMap: t }) {
      let { ref: n } = e;
      typeof n == `string` && !vs(n) && ((n = ls(n, t)), (e.ref = n));
    },
  },
  ts = {
    Backreference(
      { node: e },
      { multiplexCapturesToLeftByRef: t, reffedNodesByReferencer: n },
    ) {
      let { orphan: r, ref: i } = e;
      r || n.set(e, [...t.get(i).map(({ node: e }) => e)]);
    },
    CapturingGroup: {
      enter(
        { node: e, parent: t, replaceWith: n, skip: r },
        {
          groupOriginByCopy: i,
          groupsByName: a,
          multiplexCapturesToLeftByRef: o,
          openRefs: s,
          reffedNodesByReferencer: c,
        },
      ) {
        let l = i.get(e);
        if (l && s.has(e.number)) {
          let r = K(ss(e.number), t);
          (c.set(r, s.get(e.number)), n(r));
          return;
        }
        (s.set(e.number, e), o.set(e.number, []), e.name && Io(o, e.name, []));
        let u = o.get(e.name ?? e.number);
        for (let t = 0; t < u.length; t++) {
          let n = u[t];
          if (l === n.node || (l && l === n.origin) || e === n.origin) {
            u.splice(t, 1);
            break;
          }
        }
        if (
          (o.get(e.number).push({ node: e, origin: l }),
          e.name && o.get(e.name).push({ node: e, origin: l }),
          e.name)
        ) {
          let t = Io(a, e.name, new Map()),
            n = !1;
          if (l) n = !0;
          else
            for (let e of t.values())
              if (!e.hasDuplicateNameToRemove) {
                n = !0;
                break;
              }
          a.get(e.name).set(e, { node: e, hasDuplicateNameToRemove: n });
        }
      },
      exit({ node: e }, { openRefs: t }) {
        t.delete(e.number);
      },
    },
    Group: {
      enter({ node: e }, t) {
        ((t.prevFlags = t.currentFlags),
          e.flags && (t.currentFlags = Fo(t.currentFlags, e.flags)));
      },
      exit(e, t) {
        t.currentFlags = t.prevFlags;
      },
    },
    Subroutine({ node: e, parent: t, replaceWith: n }, r) {
      let { isRecursive: i, ref: a } = e;
      if (i) {
        let n = t;
        for (
          ;
          (n = n.parent) &&
          (n.type !== `CapturingGroup` || (n.name !== a && n.number !== a));

        );
        r.reffedNodesByReferencer.set(e, n);
        return;
      }
      let o = r.subroutineRefMap.get(a),
        s = a === 0,
        c = s ? ss(0) : os(o, r.groupOriginByCopy, null),
        l = c;
      if (!s) {
        let e = us(cs(o, (e) => e.type === `Group` && !!e.flags)),
          t = e ? Fo(r.globalFlags, e) : r.globalFlags;
        is(t, r.currentFlags) ||
          ((l = F({ flags: ds(t) })), l.body[0].body.push(c));
      }
      n(q(l, t), { traverse: !s });
    },
  },
  ns = {
    Backreference({ node: e, parent: t, replaceWith: n }, r) {
      if (e.orphan) {
        r.highestOrphanBackref = Math.max(r.highestOrphanBackref, e.ref);
        return;
      }
      let i = r.reffedNodesByReferencer.get(e).filter((t) => as(t, e));
      i.length
        ? i.length > 1
          ? n(
              q(
                F({
                  atomic: !0,
                  body: i.reverse().map((e) => Ia({ body: [Ra(e.number)] })),
                }),
                t,
              ),
            )
          : (e.ref = i[0].number)
        : n(q(I({ negate: !0 }), t));
    },
    CapturingGroup({ node: e }, t) {
      ((e.number = ++t.numCapturesToLeft),
        e.name &&
          t.groupsByName.get(e.name).get(e).hasDuplicateNameToRemove &&
          delete e.name);
    },
    Regex: {
      exit({ node: e }, t) {
        let n = Math.max(t.highestOrphanBackref - t.numCapturesToLeft, 0);
        for (let t = 0; t < n; t++) {
          let t = za();
          e.body.at(-1).body.push(t);
        }
      },
    },
    Subroutine({ node: e }, t) {
      e.isRecursive &&
        e.ref !== 0 &&
        (e.ref = t.reffedNodesByReferencer.get(e).number);
    },
  };
function rs(e) {
  co(e, {
    "*"({ node: e, parent: t }) {
      e.parent = t;
    },
  });
}
function is(e, t) {
  return e.dotAll === t.dotAll && e.ignoreCase === t.ignoreCase;
}
function as(e, t) {
  let n = t;
  do {
    if (n.type === `Regex`) return !1;
    if (n.type === `Alternative`) continue;
    if (n === e) return !1;
    let t = fs(n.parent);
    for (let r of t) {
      if (r === n) break;
      if (r === e || ms(r, e)) return !0;
    }
  } while ((n = n.parent));
  throw Error(`Unexpected path`);
}
function os(e, t, n, r) {
  let i = Array.isArray(e) ? [] : {};
  for (let [a, o] of Object.entries(e))
    a === `parent`
      ? (i.parent = Array.isArray(n) ? r : n)
      : o && typeof o == `object`
        ? (i[a] = os(o, t, i, n))
        : (a === `type` && o === `CapturingGroup` && t.set(i, t.get(e) ?? e),
          (i[a] = o));
  return i;
}
function ss(e) {
  let t = Xa(e);
  return ((t.isRecursive = !0), t);
}
function cs(e, t) {
  let n = [];
  for (; (e = e.parent); ) (!t || t(e)) && n.push(e);
  return n;
}
function ls(e, t) {
  if (t.has(e)) return t.get(e);
  let n = `$${t.size}_${e.replace(/^[^$_\p{IDS}]|[^$\u200C\u200D\p{IDC}]/gu, `_`)}`;
  return (t.set(e, n), n);
}
function us(e) {
  let t = [`dotAll`, `ignoreCase`],
    n = { enable: {}, disable: {} };
  return (
    e.forEach(({ flags: e }) => {
      t.forEach((t) => {
        (e.enable?.[t] && (delete n.disable[t], (n.enable[t] = !0)),
          e.disable?.[t] && (n.disable[t] = !0));
      });
    }),
    Object.keys(n.enable).length || delete n.enable,
    Object.keys(n.disable).length || delete n.disable,
    n.enable || n.disable ? n : null
  );
}
function ds({ dotAll: e, ignoreCase: t }) {
  let n = {};
  return (
    (e || t) &&
      ((n.enable = {}),
      e && (n.enable.dotAll = !0),
      t && (n.enable.ignoreCase = !0)),
    (!e || !t) &&
      ((n.disable = {}),
      !e && (n.disable.dotAll = !0),
      !t && (n.disable.ignoreCase = !0)),
    n
  );
}
function fs(e) {
  if (!e) throw Error(`Node expected`);
  let { body: t } = e;
  return Array.isArray(t) ? t : t ? [t] : null;
}
function ps(e) {
  let t = e.find(
    (e) => e.kind === `search_start` || _s(e, { negate: !1 }) || !hs(e),
  );
  if (!t) return null;
  if (t.kind === `search_start`) return t;
  if (t.type === `LookaroundAssertion`) return t.body[0].body[0];
  if (t.type === `CapturingGroup` || t.type === `Group`) {
    let e = [];
    for (let n of t.body) {
      let t = ps(n.body);
      if (!t) return null;
      Array.isArray(t) ? e.push(...t) : e.push(t);
    }
    return e;
  }
  return null;
}
function ms(e, t) {
  let n = fs(e) ?? [];
  for (let e of n) if (e === t || ms(e, t)) return !0;
  return !1;
}
function hs({ type: e }) {
  return e === `Assertion` || e === `Directive` || e === `LookaroundAssertion`;
}
function gs(e) {
  let t = [`Character`, `CharacterClass`, `CharacterSet`];
  return (
    t.includes(e.type) ||
    (e.type === `Quantifier` && e.min && t.includes(e.body.type))
  );
}
function _s(e, t) {
  let n = { negate: null, ...t };
  return (
    e.type === `LookaroundAssertion` &&
    (n.negate === null || e.negate === n.negate) &&
    e.body.length === 1 &&
    Ca(e.body[0], { type: `Assertion`, kind: `search_start` })
  );
}
function vs(e) {
  return /^[$_\p{IDS}][$\u200C\u200D\p{IDC}]*$/u.test(e);
}
function G(e, t) {
  let n = Ea(e, { ...t, unicodePropertyMap: Go }).body;
  return n.length > 1 || n[0].body.length > 1 ? F({ body: n }) : n[0].body[0];
}
function ys(e, t) {
  return ((e.negate = t), e);
}
function K(e, t) {
  return ((e.parent = t), e);
}
function q(e, t) {
  return (rs(e), (e.parent = t), e);
}
function bs(e, t) {
  let n = Vo(t),
    r = Lo(n.target, `ES2024`),
    i = Lo(n.target, `ES2025`),
    a = n.rules.recursionLimit;
  if (!Number.isInteger(a) || a < 2 || a > 20)
    throw Error(`Invalid recursionLimit; use 2-20`);
  let o = null,
    s = null;
  if (!i) {
    let t = [e.flags.ignoreCase];
    co(e, xs, {
      getCurrentModI: () => t.at(-1),
      popModI() {
        t.pop();
      },
      pushModI(e) {
        t.push(e);
      },
      setHasCasedChar() {
        t.at(-1) ? (o = !0) : (s = !0);
      },
    });
  }
  let c = {
      dotAll: e.flags.dotAll,
      ignoreCase: !((!e.flags.ignoreCase && !o) || s),
    },
    l = e,
    u = {
      accuracy: n.accuracy,
      appliedGlobalFlags: c,
      captureMap: new Map(),
      currentFlags: { dotAll: e.flags.dotAll, ignoreCase: e.flags.ignoreCase },
      inCharClass: !1,
      lastNode: l,
      originMap: e._originMap,
      recursionLimit: a,
      useAppliedIgnoreCase: !!(!i && o && s),
      useFlagMods: i,
      useFlagV: r,
      verbose: n.verbose,
    };
  function d(e) {
    return (
      (u.lastNode = l),
      (l = e),
      Ro(Ss[e.type], `Unexpected node type "${e.type}"`)(e, u, d)
    );
  }
  let f = {
    pattern: e.body.map(d).join(`|`),
    flags: d(e.flags),
    options: { ...e.options },
  };
  return (
    r ||
      (delete f.options.force.v,
      (f.options.disable.v = !0),
      (f.options.unicodeSetsPlugin = null)),
    (f._captureTransfers = new Map()),
    (f._hiddenCaptures = []),
    u.captureMap.forEach((e, t) => {
      (e.hidden && f._hiddenCaptures.push(t),
        e.transferTo && Io(f._captureTransfers, e.transferTo, []).push(t));
    }),
    f
  );
}
var xs = {
    "*": {
      enter({ node: e }, t) {
        if (Ps(e)) {
          let n = t.getCurrentModI();
          t.pushModI(e.flags ? Fo({ ignoreCase: n }, e.flags).ignoreCase : n);
        }
      },
      exit({ node: e }, t) {
        Ps(e) && t.popModI();
      },
    },
    Backreference(e, t) {
      t.setHasCasedChar();
    },
    Character({ node: e }, t) {
      Os(B(e.value)) && t.setHasCasedChar();
    },
    CharacterClassRange({ node: e, skip: t }, n) {
      (t(), ks(e, { firstOnly: !0 }).length && n.setHasCasedChar());
    },
    CharacterSet({ node: e }, t) {
      e.kind === `property` && Qo.has(e.value) && t.setHasCasedChar();
    },
  },
  Ss = {
    Alternative({ body: e }, t, n) {
      return e.map(n).join(``);
    },
    Assertion({ kind: e, negate: t }) {
      if (e === `string_end`) return `$`;
      if (e === `string_start`) return `^`;
      if (e === `word_boundary`) return t ? V`\B` : V`\b`;
      throw Error(`Unexpected assertion kind "${e}"`);
    },
    Backreference({ ref: e }, t) {
      if (typeof e != `number`)
        throw Error(`Unexpected named backref in transformed AST`);
      if (
        !t.useFlagMods &&
        t.accuracy === `strict` &&
        t.currentFlags.ignoreCase &&
        !t.captureMap.get(e).ignoreCase
      )
        throw Error(
          `Use of case-insensitive backref to case-sensitive group requires target ES2025 or non-strict accuracy`,
        );
      return `\\` + e;
    },
    CapturingGroup(e, t, n) {
      let { body: r, name: i, number: a } = e,
        o = { ignoreCase: t.currentFlags.ignoreCase },
        s = t.originMap.get(e);
      return (
        s && ((o.hidden = !0), a > s.number && (o.transferTo = s.number)),
        t.captureMap.set(a, o),
        `(${i ? `?<${i}>` : ``}${r.map(n).join(`|`)})`
      );
    },
    Character({ value: e }, t) {
      let n = B(e),
        r = As(e, {
          escDigit: t.lastNode.type === `Backreference`,
          inCharClass: t.inCharClass,
          useFlagV: t.useFlagV,
        });
      if (r !== n) return r;
      if (t.useAppliedIgnoreCase && t.currentFlags.ignoreCase && Os(n)) {
        let e = Wo(n);
        return t.inCharClass
          ? e.join(``)
          : e.length > 1
            ? `[${e.join(``)}]`
            : e[0];
      }
      return n;
    },
    CharacterClass(e, t, n) {
      let { kind: r, negate: i, parent: a } = e,
        { body: o } = e;
      if (r === `intersection` && !t.useFlagV)
        throw Error(
          `Use of character class intersection requires min target ES2024`,
        );
      H.bugFlagVLiteralHyphenIsRange &&
        t.useFlagV &&
        o.some(Is) &&
        (o = [Ba(45), ...o.filter((e) => !Is(e))]);
      let s = () =>
        `[${i ? `^` : ``}${o.map(n).join(r === `intersection` ? `&&` : ``)}]`;
      if (!t.inCharClass) {
        if ((!t.useFlagV || H.bugNestedClassIgnoresNegation) && !i) {
          let t = o.filter(
            (e) =>
              e.type === `CharacterClass` && e.kind === `union` && e.negate,
          );
          if (t.length) {
            let r = F(),
              i = r.body[0];
            return (
              (r.parent = a),
              (i.parent = r),
              (o = o.filter((e) => !t.includes(e))),
              (e.body = o),
              o.length ? ((e.parent = i), i.body.push(e)) : r.body.pop(),
              t.forEach((e) => {
                let t = Ia({ body: [e] });
                ((e.parent = t), (t.parent = r), r.body.push(t));
              }),
              n(r)
            );
          }
        }
        t.inCharClass = !0;
        let r = s();
        return ((t.inCharClass = !1), r);
      }
      let c = o[0];
      if (
        r === `union` &&
        !i &&
        c &&
        (((!t.useFlagV || !t.verbose) &&
          a.kind === `union` &&
          !(H.bugFlagVLiteralHyphenIsRange && t.useFlagV)) ||
          (!t.verbose &&
            a.kind === `intersection` &&
            o.length === 1 &&
            c.type !== `CharacterClassRange`))
      )
        return o.map(n).join(``);
      if (!t.useFlagV && a.type === `CharacterClass`)
        throw Error(
          `Uses nested character class in a way that requires min target ES2024`,
        );
      return s();
    },
    CharacterClassRange(e, t) {
      let n = e.min.value,
        r = e.max.value,
        i = { escDigit: !1, inCharClass: !0, useFlagV: t.useFlagV },
        a = As(n, i),
        o = As(r, i),
        s = new Set();
      return (
        t.useAppliedIgnoreCase &&
          t.currentFlags.ignoreCase &&
          js(ks(e)).forEach((e) => {
            s.add(
              Array.isArray(e) ? `${As(e[0], i)}-${As(e[1], i)}` : As(e, i),
            );
          }),
        `${a}-${o}${[...s].join(``)}`
      );
    },
    CharacterSet({ kind: e, negate: t, value: n, key: r }, i) {
      if (e === `dot`)
        return i.currentFlags.dotAll
          ? i.appliedGlobalFlags.dotAll || i.useFlagMods
            ? `.`
            : `[^]`
          : V`[^\n]`;
      if (e === `digit`) return t ? V`\D` : V`\d`;
      if (e === `property`) {
        if (i.useAppliedIgnoreCase && i.currentFlags.ignoreCase && Qo.has(n))
          throw Error(
            `Unicode property "${n}" can't be case-insensitive when other chars have specific case`,
          );
        return `${t ? V`\P` : V`\p`}{${r ? `${r}=` : ``}${n}}`;
      }
      if (e === `word`) return t ? V`\W` : V`\w`;
      throw Error(`Unexpected character set kind "${e}"`);
    },
    Flags(e, t) {
      return (
        (t.appliedGlobalFlags.ignoreCase ? `i` : ``) +
        (e.dotAll ? `s` : ``) +
        (e.sticky ? `y` : ``)
      );
    },
    Group({ atomic: e, body: t, flags: n, parent: r }, i, a) {
      let o = i.currentFlags;
      n && (i.currentFlags = Fo(o, n));
      let s = t.map(a).join(`|`),
        c =
          !i.verbose &&
          t.length === 1 &&
          r.type !== `Quantifier` &&
          !e &&
          (!i.useFlagMods || !n)
            ? s
            : `(?${Ms(e, n, i.useFlagMods)}${s})`;
      return ((i.currentFlags = o), c);
    },
    LookaroundAssertion({ body: e, kind: t, negate: n }, r, i) {
      return `(?${`${t === `lookahead` ? `` : `<`}${n ? `!` : `=`}`}${e.map(i).join(`|`)})`;
    },
    Quantifier(e, t, n) {
      return n(e.body) + Ns(e);
    },
    Subroutine({ isRecursive: e, ref: t }, n) {
      if (!e)
        throw Error(`Unexpected non-recursive subroutine in transformed AST`);
      let r = n.recursionLimit;
      return t === 0 ? `(?R=${r})` : V`\g<${t}&R=${r}>`;
    },
  },
  Cs = new Set([
    `$`,
    `(`,
    `)`,
    `*`,
    `+`,
    `.`,
    `?`,
    `[`,
    `\\`,
    `]`,
    `^`,
    `{`,
    `|`,
    `}`,
  ]),
  ws = new Set([`-`, `\\`, `]`, `^`, `[`]),
  Ts = new Set("()-/[\\]^{|}!#$%&*+,.:;<=>?@`~".split(``)),
  Es = new Map([
    [9, V`\t`],
    [10, V`\n`],
    [11, V`\v`],
    [12, V`\f`],
    [13, V`\r`],
    [8232, V`\u2028`],
    [8233, V`\u2029`],
    [65279, V`\uFEFF`],
  ]),
  Ds = /^\p{Cased}$/u;
function Os(e) {
  return Ds.test(e);
}
function ks(e, t) {
  let n = !!t?.firstOnly,
    r = e.min.value,
    i = e.max.value,
    a = [];
  if ((r < 65 && (i === 65535 || i >= 131071)) || (r === 65536 && i >= 131071))
    return a;
  for (let e = r; e <= i; e++) {
    let t = B(e);
    if (!Os(t)) continue;
    let o = Wo(t).filter((e) => {
      let t = e.codePointAt(0);
      return t < r || t > i;
    });
    if (o.length && (a.push(...o), n)) break;
  }
  return a;
}
function As(e, { escDigit: t, inCharClass: n, useFlagV: r }) {
  if (Es.has(e)) return Es.get(e);
  if (e < 32 || (e > 126 && e < 160) || e > 262143 || (t && Fs(e)))
    return e > 255
      ? `\\u{${e.toString(16).toUpperCase()}}`
      : `\\x${e.toString(16).toUpperCase().padStart(2, `0`)}`;
  let i = n ? (r ? Ts : ws) : Cs,
    a = B(e);
  return (i.has(a) ? `\\` : ``) + a;
}
function js(e) {
  let t = e.map((e) => e.codePointAt(0)).sort((e, t) => e - t),
    n = [],
    r = null;
  for (let e = 0; e < t.length; e++)
    t[e + 1] === t[e] + 1
      ? (r ??= t[e])
      : r === null
        ? n.push(t[e])
        : (n.push([r, t[e]]), (r = null));
  return n;
}
function Ms(e, t, n) {
  if (e) return `>`;
  let r = ``;
  if (t && n) {
    let { enable: e, disable: n } = t;
    r =
      (e?.ignoreCase ? `i` : ``) +
      (e?.dotAll ? `s` : ``) +
      (n ? `-` : ``) +
      (n?.ignoreCase ? `i` : ``) +
      (n?.dotAll ? `s` : ``);
  }
  return `${r}:`;
}
function Ns({ kind: e, max: t, min: n }) {
  let r;
  return (
    (r =
      !n && t === 1
        ? `?`
        : !n && t === 1 / 0
          ? `*`
          : n === 1 && t === 1 / 0
            ? `+`
            : n === t
              ? `{${n}}`
              : `{${n},${t === 1 / 0 ? `` : t}}`),
    r + { greedy: ``, lazy: `?`, possessive: `+` }[e]
  );
}
function Ps({ type: e }) {
  return e === `CapturingGroup` || e === `Group` || e === `LookaroundAssertion`;
}
function Fs(e) {
  return e > 47 && e < 58;
}
function Is({ type: e, value: t }) {
  return e === `Character` && t === 45;
}
var Ls = class e extends RegExp {
  #e = new Map();
  #t = null;
  #n;
  #r = null;
  #i = null;
  rawOptions = {};
  get source() {
    return this.#n || `(?:)`;
  }
  constructor(t, n, r) {
    let i = !!r?.lazyCompile;
    if (t instanceof RegExp) {
      if (r) throw Error(`Cannot provide options when copying a regexp`);
      let i = t;
      (super(i, n),
        (this.#n = i.source),
        i instanceof e &&
          ((this.#e = i.#e),
          (this.#r = i.#r),
          (this.#i = i.#i),
          (this.rawOptions = i.rawOptions)));
    } else {
      let e = { hiddenCaptures: [], strategy: null, transfers: [], ...r };
      (super(i ? `` : t, n),
        (this.#n = t),
        (this.#e = zs(e.hiddenCaptures, e.transfers)),
        (this.#i = e.strategy),
        (this.rawOptions = r ?? {}));
    }
    i || (this.#t = this);
  }
  exec(t) {
    if (!this.#t) {
      let { lazyCompile: t, ...n } = this.rawOptions;
      this.#t = new e(this.#n, this.flags, n);
    }
    let n = this.global || this.sticky,
      r = this.lastIndex;
    if (this.#i === `clip_search` && n && r) {
      this.lastIndex = 0;
      let e = this.#a(t.slice(r));
      return (e && (Rs(e, r, t, this.hasIndices), (this.lastIndex += r)), e);
    }
    return this.#a(t);
  }
  #a(e) {
    this.#t.lastIndex = this.lastIndex;
    let t = super.exec.call(this.#t, e);
    if (((this.lastIndex = this.#t.lastIndex), !t || !this.#e.size)) return t;
    let n = [...t];
    t.length = 1;
    let r;
    this.hasIndices && ((r = [...t.indices]), (t.indices.length = 1));
    let i = [0];
    for (let e = 1; e < n.length; e++) {
      let { hidden: a, transferTo: o } = this.#e.get(e) ?? {};
      if (
        (a
          ? i.push(null)
          : (i.push(t.length),
            t.push(n[e]),
            this.hasIndices && t.indices.push(r[e])),
        o && n[e] !== void 0)
      ) {
        let a = i[o];
        if (!a) throw Error(`Invalid capture transfer to "${a}"`);
        if (
          ((t[a] = n[e]), this.hasIndices && (t.indices[a] = r[e]), t.groups)
        ) {
          this.#r ||= Bs(this.source);
          let i = this.#r.get(o);
          i &&
            ((t.groups[i] = n[e]),
            this.hasIndices && (t.indices.groups[i] = r[e]));
        }
      }
    }
    return t;
  }
};
function Rs(e, t, n, r) {
  if (((e.index += t), (e.input = n), r)) {
    let n = e.indices;
    for (let e = 0; e < n.length; e++) {
      let r = n[e];
      r && (n[e] = [r[0] + t, r[1] + t]);
    }
    let r = n.groups;
    r &&
      Object.keys(r).forEach((e) => {
        let n = r[e];
        n && (r[e] = [n[0] + t, n[1] + t]);
      });
  }
}
function zs(e, t) {
  let n = new Map();
  for (let t of e) n.set(t, { hidden: !0 });
  for (let [e, r] of t) for (let t of r) Io(n, t, {}).transferTo = e;
  return n;
}
function Bs(e) {
  let t = /(?<capture>\((?:\?<(?![=!])(?<name>[^>]+)>|(?!\?)))|\\?./gsu,
    n = new Map(),
    r = 0,
    i = 0,
    a;
  for (; (a = t.exec(e)); ) {
    let {
      0: e,
      groups: { capture: t, name: o },
    } = a;
    e === `[` ? r++ : r ? e === `]` && r-- : t && (i++, o && n.set(i, o));
  }
  return n;
}
function Vs(e, t) {
  let n = Hs(e, t);
  return n.options
    ? new Ls(n.pattern, n.flags, n.options)
    : new RegExp(n.pattern, n.flags);
}
function Hs(e, t) {
  let n = Vo(t),
    r = $o(
      Ea(e, {
        flags: n.flags,
        normalizeUnknownPropertyNames: !0,
        rules: {
          captureGroup: n.rules.captureGroup,
          singleline: n.rules.singleline,
        },
        skipBackrefValidation: n.rules.allowOrphanBackrefs,
        unicodePropertyMap: Go,
      }),
      {
        accuracy: n.accuracy,
        asciiWordBoundaries: n.rules.asciiWordBoundaries,
        avoidSubclass: n.avoidSubclass,
        bestEffortTarget: n.target,
      },
    ),
    i = bs(r, n),
    a = ko(i.pattern, {
      captureTransfers: i._captureTransfers,
      hiddenCaptures: i._hiddenCaptures,
      mode: `external`,
    }),
    o = xo(wo(a.pattern).pattern, {
      captureTransfers: a.captureTransfers,
      hiddenCaptures: a.hiddenCaptures,
    }),
    s = {
      pattern: o.pattern,
      flags: `${n.hasIndices ? `d` : ``}${n.global ? `g` : ``}${i.flags}${i.options.disable.v ? `u` : `v`}`,
    };
  if (n.avoidSubclass) {
    if (n.lazyCompileLength !== 1 / 0)
      throw Error(`Lazy compilation requires subclass`);
  } else {
    let e = o.hiddenCaptures.sort((e, t) => e - t),
      t = Array.from(o.captureTransfers),
      i = r._strategy,
      a = s.pattern.length >= n.lazyCompileLength;
    (e.length || t.length || i || a) &&
      (s.options = {
        ...(e.length && { hiddenCaptures: e }),
        ...(t.length && { transfers: t }),
        ...(i && { strategy: i }),
        ...(a && { lazyCompile: a }),
      });
  }
  return s;
}
const Us = 4294967295;
var Ws = class {
  constructor(e, t = {}) {
    ((this.patterns = e), (this.options = t));
    let { forgiving: n = !1, cache: r, regexConstructor: i } = t;
    if (!i) throw Error("Option `regexConstructor` is not provided");
    this.regexps = e.map((e) => {
      if (typeof e != `string`) return e;
      let t = r?.get(e);
      if (t) {
        if (t instanceof RegExp) return t;
        if (n) return null;
        throw t;
      }
      try {
        let t = i(e);
        return (r?.set(e, t), t);
      } catch (t) {
        if ((r?.set(e, t), n)) return null;
        throw t;
      }
    });
  }
  regexps;
  findNextMatchSync(e, t, n) {
    let r = typeof e == `string` ? e : e.content,
      i = [];
    function a(e, t, n = 0) {
      return {
        index: e,
        captureIndices: t.indices.map((e) =>
          e == null
            ? { start: Us, end: Us, length: 0 }
            : { start: e[0] + n, end: e[1] + n, length: e[1] - e[0] },
        ),
      };
    }
    for (let e = 0; e < this.regexps.length; e++) {
      let n = this.regexps[e];
      if (n)
        try {
          n.lastIndex = t;
          let o = n.exec(r);
          if (!o) continue;
          if (o.index === t) return a(e, o, 0);
          i.push([e, o, 0]);
        } catch (e) {
          if (this.options.forgiving) continue;
          throw e;
        }
    }
    if (i.length) {
      let e = Math.min(...i.map((e) => e[1].index));
      for (let [t, n, r] of i) if (n.index === e) return a(t, n, r);
    }
    return null;
  }
};
function Gs(e, t) {
  return Vs(e, {
    global: !0,
    hasIndices: !0,
    lazyCompileLength: 3e3,
    rules: {
      allowOrphanBackrefs: !0,
      asciiWordBoundaries: !0,
      captureGroup: !0,
      recursionLimit: 5,
      singleline: !0,
    },
    ...t,
  });
}
function Ks(e = {}) {
  let t = Object.assign({ target: `auto`, cache: new Map() }, e);
  return (
    (t.regexConstructor ||= (e) => Gs(e, { target: t.target })),
    {
      createScanner(e) {
        return new Ws(e, t);
      },
      createString(e) {
        return { content: e };
      },
    }
  );
}
var qs = class extends Error {
  constructor(e) {
    (super(e), (this.name = `ShikiError`));
  }
};
function Js() {
  return 2147483648;
}
function Ys() {
  return typeof performance < `u` ? performance.now() : Date.now();
}
const Xs = (e, t) => e + ((t - (e % t)) % t);
async function Zs(e) {
  let t,
    n,
    r = {};
  function i(e) {
    ((n = e), (r.HEAPU8 = new Uint8Array(e)), (r.HEAPU32 = new Uint32Array(e)));
  }
  function a(e, t, n) {
    r.HEAPU8.copyWithin(e, t, t + n);
  }
  function o(e) {
    try {
      return (t.grow((e - n.byteLength + 65535) >>> 16), i(t.buffer), 1);
    } catch {}
  }
  function s(e) {
    let t = r.HEAPU8.length;
    e >>>= 0;
    let n = Js();
    if (e > n) return !1;
    for (let r = 1; r <= 4; r *= 2) {
      let i = t * (1 + 0.2 / r);
      if (
        ((i = Math.min(i, e + 100663296)),
        o(Math.min(n, Xs(Math.max(e, i), 65536))))
      )
        return !0;
    }
    return !1;
  }
  let c = typeof TextDecoder < `u` ? new TextDecoder(`utf8`) : void 0;
  function l(e, t, n = 1024) {
    let r = t + n,
      i = t;
    for (; e[i] && !(i >= r); ) ++i;
    if (i - t > 16 && e.buffer && c) return c.decode(e.subarray(t, i));
    let a = ``;
    for (; t < i; ) {
      let n = e[t++];
      if (!(n & 128)) {
        a += String.fromCharCode(n);
        continue;
      }
      let r = e[t++] & 63;
      if ((n & 224) == 192) {
        a += String.fromCharCode(((n & 31) << 6) | r);
        continue;
      }
      let i = e[t++] & 63;
      if (
        ((n =
          (n & 240) == 224
            ? ((n & 15) << 12) | (r << 6) | i
            : ((n & 7) << 18) | (r << 12) | (i << 6) | (e[t++] & 63)),
        n < 65536)
      )
        a += String.fromCharCode(n);
      else {
        let e = n - 65536;
        a += String.fromCharCode(55296 | (e >> 10), 56320 | (e & 1023));
      }
    }
    return a;
  }
  function u(e, t) {
    return e ? l(r.HEAPU8, e, t) : ``;
  }
  let d = {
    emscripten_get_now: Ys,
    emscripten_memcpy_big: a,
    emscripten_resize_heap: s,
    fd_write: () => 0,
  };
  async function f() {
    let n = await e({ env: d, wasi_snapshot_preview1: d });
    ((t = n.memory), i(t.buffer), Object.assign(r, n), (r.UTF8ToString = u));
  }
  return (await f(), r);
}
var Qs = Object.defineProperty,
  $s = (e, t, n) =>
    t in e
      ? Qs(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n })
      : (e[t] = n),
  J = (e, t, n) => $s(e, typeof t == `symbol` ? t : t + ``, n);
let Y = null;
function ec(e) {
  throw new qs(e.UTF8ToString(e.getLastOnigError()));
}
var tc = class e {
  constructor(t) {
    (J(this, `utf16Length`),
      J(this, `utf8Length`),
      J(this, `utf16Value`),
      J(this, `utf8Value`),
      J(this, `utf16OffsetToUtf8`),
      J(this, `utf8OffsetToUtf16`));
    let n = t.length,
      r = e._utf8ByteLength(t),
      i = r !== n,
      a = i ? new Uint32Array(n + 1) : null;
    i && (a[n] = r);
    let o = i ? new Uint32Array(r + 1) : null;
    i && (o[r] = n);
    let s = new Uint8Array(r),
      c = 0;
    for (let e = 0; e < n; e++) {
      let r = t.charCodeAt(e),
        l = r,
        u = !1;
      if (r >= 55296 && r <= 56319 && e + 1 < n) {
        let n = t.charCodeAt(e + 1);
        n >= 56320 &&
          n <= 57343 &&
          ((l = (((r - 55296) << 10) + 65536) | (n - 56320)), (u = !0));
      }
      (i &&
        ((a[e] = c),
        u && (a[e + 1] = c),
        l <= 127
          ? (o[c + 0] = e)
          : l <= 2047
            ? ((o[c + 0] = e), (o[c + 1] = e))
            : l <= 65535
              ? ((o[c + 0] = e), (o[c + 1] = e), (o[c + 2] = e))
              : ((o[c + 0] = e),
                (o[c + 1] = e),
                (o[c + 2] = e),
                (o[c + 3] = e))),
        l <= 127
          ? (s[c++] = l)
          : l <= 2047
            ? ((s[c++] = 192 | ((l & 1984) >>> 6)),
              (s[c++] = 128 | ((l & 63) >>> 0)))
            : l <= 65535
              ? ((s[c++] = 224 | ((l & 61440) >>> 12)),
                (s[c++] = 128 | ((l & 4032) >>> 6)),
                (s[c++] = 128 | ((l & 63) >>> 0)))
              : ((s[c++] = 240 | ((l & 1835008) >>> 18)),
                (s[c++] = 128 | ((l & 258048) >>> 12)),
                (s[c++] = 128 | ((l & 4032) >>> 6)),
                (s[c++] = 128 | ((l & 63) >>> 0))),
        u && e++);
    }
    ((this.utf16Length = n),
      (this.utf8Length = r),
      (this.utf16Value = t),
      (this.utf8Value = s),
      (this.utf16OffsetToUtf8 = a),
      (this.utf8OffsetToUtf16 = o));
  }
  static _utf8ByteLength(e) {
    let t = 0;
    for (let n = 0, r = e.length; n < r; n++) {
      let i = e.charCodeAt(n),
        a = i,
        o = !1;
      if (i >= 55296 && i <= 56319 && n + 1 < r) {
        let t = e.charCodeAt(n + 1);
        t >= 56320 &&
          t <= 57343 &&
          ((a = (((i - 55296) << 10) + 65536) | (t - 56320)), (o = !0));
      }
      ((t += a <= 127 ? 1 : a <= 2047 ? 2 : a <= 65535 ? 3 : 4), o && n++);
    }
    return t;
  }
  createString(e) {
    let t = e.omalloc(this.utf8Length);
    return (e.HEAPU8.set(this.utf8Value, t), t);
  }
};
const nc = class e {
  constructor(t) {
    if (
      (J(this, `id`, ++e.LAST_ID),
      J(this, `_onigBinding`),
      J(this, `content`),
      J(this, `utf16Length`),
      J(this, `utf8Length`),
      J(this, `utf16OffsetToUtf8`),
      J(this, `utf8OffsetToUtf16`),
      J(this, `ptr`),
      !Y)
    )
      throw new qs(`Must invoke loadWasm first.`);
    ((this._onigBinding = Y), (this.content = t));
    let n = new tc(t);
    ((this.utf16Length = n.utf16Length),
      (this.utf8Length = n.utf8Length),
      (this.utf16OffsetToUtf8 = n.utf16OffsetToUtf8),
      (this.utf8OffsetToUtf16 = n.utf8OffsetToUtf16),
      this.utf8Length < 1e4 && !e._sharedPtrInUse
        ? ((e._sharedPtr ||= Y.omalloc(1e4)),
          (e._sharedPtrInUse = !0),
          Y.HEAPU8.set(n.utf8Value, e._sharedPtr),
          (this.ptr = e._sharedPtr))
        : (this.ptr = n.createString(Y)));
  }
  convertUtf8OffsetToUtf16(e) {
    return this.utf8OffsetToUtf16
      ? e < 0
        ? 0
        : e > this.utf8Length
          ? this.utf16Length
          : this.utf8OffsetToUtf16[e]
      : e;
  }
  convertUtf16OffsetToUtf8(e) {
    return this.utf16OffsetToUtf8
      ? e < 0
        ? 0
        : e > this.utf16Length
          ? this.utf8Length
          : this.utf16OffsetToUtf8[e]
      : e;
  }
  dispose() {
    this.ptr === e._sharedPtr
      ? (e._sharedPtrInUse = !1)
      : this._onigBinding.ofree(this.ptr);
  }
};
(J(nc, `LAST_ID`, 0), J(nc, `_sharedPtr`, 0), J(nc, `_sharedPtrInUse`, !1));
let rc = nc;
var ic = class {
  constructor(e) {
    if ((J(this, `_onigBinding`), J(this, `_ptr`), !Y))
      throw new qs(`Must invoke loadWasm first.`);
    let t = [],
      n = [];
    for (let r = 0, i = e.length; r < i; r++) {
      let i = new tc(e[r]);
      ((t[r] = i.createString(Y)), (n[r] = i.utf8Length));
    }
    let r = Y.omalloc(4 * e.length);
    Y.HEAPU32.set(t, r / 4);
    let i = Y.omalloc(4 * e.length);
    Y.HEAPU32.set(n, i / 4);
    let a = Y.createOnigScanner(r, i, e.length);
    for (let n = 0, r = e.length; n < r; n++) Y.ofree(t[n]);
    (Y.ofree(i),
      Y.ofree(r),
      a === 0 && ec(Y),
      (this._onigBinding = Y),
      (this._ptr = a));
  }
  dispose() {
    this._onigBinding.freeOnigScanner(this._ptr);
  }
  findNextMatchSync(e, t, n) {
    let r = 0;
    if ((typeof n == `number` && (r = n), typeof e == `string`)) {
      e = new rc(e);
      let n = this._findNextMatchSync(e, t, !1, r);
      return (e.dispose(), n);
    }
    return this._findNextMatchSync(e, t, !1, r);
  }
  _findNextMatchSync(e, t, n, r) {
    let i = this._onigBinding,
      a = i.findNextOnigScannerMatch(
        this._ptr,
        e.id,
        e.ptr,
        e.utf8Length,
        e.convertUtf16OffsetToUtf8(t),
        r,
      );
    if (a === 0) return null;
    let o = i.HEAPU32,
      s = a / 4,
      c = o[s++],
      l = o[s++],
      u = [];
    for (let t = 0; t < l; t++) {
      let n = e.convertUtf8OffsetToUtf16(o[s++]),
        r = e.convertUtf8OffsetToUtf16(o[s++]);
      u[t] = { start: n, end: r, length: r - n };
    }
    return { index: c, captureIndices: u };
  }
};
function ac(e) {
  return typeof e.instantiator == `function`;
}
function oc(e) {
  return typeof e.default == `function`;
}
function sc(e) {
  return e.data !== void 0;
}
function cc(e) {
  return typeof Response < `u` && e instanceof Response;
}
function lc(e) {
  return (
    (typeof ArrayBuffer < `u` &&
      (e instanceof ArrayBuffer || ArrayBuffer.isView(e))) ||
    (typeof Buffer < `u` && Buffer.isBuffer?.(e)) ||
    (typeof SharedArrayBuffer < `u` && e instanceof SharedArrayBuffer) ||
    (typeof Uint32Array < `u` && e instanceof Uint32Array)
  );
}
let uc;
function dc(e) {
  if (uc) return uc;
  async function t() {
    Y = await Zs(async (t) => {
      let n = e;
      return (
        (n = await n),
        typeof n == `function` && (n = await n(t)),
        typeof n == `function` && (n = await n(t)),
        ac(n)
          ? (n = await n.instantiator(t))
          : oc(n)
            ? (n = await n.default(t))
            : (sc(n) && (n = n.data),
              cc(n)
                ? (n =
                    typeof WebAssembly.instantiateStreaming == `function`
                      ? await pc(n)(t)
                      : await mc(n)(t))
                : lc(n) || n instanceof WebAssembly.Module
                  ? (n = await fc(n)(t))
                  : `default` in n &&
                    n.default instanceof WebAssembly.Module &&
                    (n = await fc(n.default)(t))),
        `instance` in n && (n = n.instance),
        `exports` in n && (n = n.exports),
        n
      );
    });
  }
  return ((uc = t()), uc);
}
function fc(e) {
  return (t) => WebAssembly.instantiate(e, t);
}
function pc(e) {
  return (t) => WebAssembly.instantiateStreaming(e, t);
}
function mc(e) {
  return async (t) => {
    let n = await e.arrayBuffer();
    return WebAssembly.instantiate(n, t);
  };
}
async function hc(e) {
  return (
    e && (await dc(e)),
    {
      createScanner(e) {
        return new ic(e.map((e) => (typeof e == `string` ? e : e.source)));
      },
      createString(e) {
        return new rc(e);
      },
    }
  );
}
function gc(e) {
  return typeof e == `object` && e && `default` in e ? e.default : e;
}
var _c = class extends Error {
    constructor(e) {
      (super(`Theme "${e}" is already registered`),
        (this.name = `DuplicateThemeError`));
    }
  },
  vc = class extends Error {
    constructor(e) {
      (super(`No loader registered for theme "${e}"`),
        (this.name = `UnregisteredThemeError`));
    }
  },
  yc = class extends Error {
    constructor(e) {
      (super(`Theme "${e}" has not been resolved`),
        (this.name = `UnresolvedThemeError`));
    }
  };
function bc() {
  let e = new Map(),
    t = new Map(),
    n = new Map(),
    r = 0;
  function i(t, n) {
    if (e.has(t)) throw new _c(t);
    e.set(t, n);
  }
  function a(t, n) {
    return !e.has(t) && (e.set(t, n), !0);
  }
  function o(t) {
    return e.has(t);
  }
  function s(i) {
    let a = t.get(i);
    if (a !== void 0) return Promise.resolve(a);
    let o = n.get(i);
    if (o !== void 0) return o;
    let s = e.get(i);
    if (s === void 0) return Promise.reject(new vc(i));
    let c = r,
      l = s()
        .then((e) => {
          let a = gc(e);
          return (c === r && t.set(i, a), n.get(i) === l && n.delete(i), a);
        })
        .catch((e) => {
          throw (n.get(i) === l && n.delete(i), e);
        });
    return (n.set(i, l), l);
  }
  function c(e) {
    return Promise.all(e.map((e) => s(e)));
  }
  function l(e, n) {
    t.set(e, n);
  }
  function u(e) {
    for (let [t, n] of e) l(t, n);
  }
  function d(e) {
    return t.get(e);
  }
  function f(e) {
    let n = [];
    for (let r of e) {
      let e = t.get(r);
      if (e === void 0) throw new yc(r);
      n.push(e);
    }
    return n;
  }
  function p(e) {
    return t.has(e);
  }
  function m(e) {
    for (let n of e) if (!t.has(n)) return !1;
    return !0;
  }
  function h(e) {
    let n = t.get(e);
    return n === void 0 ? s(e) : n;
  }
  function g() {
    (r++, t.clear(), n.clear());
  }
  return {
    clearResolvedThemes: g,
    getResolvedOrResolveTheme: h,
    getResolvedTheme: d,
    getResolvedThemes: f,
    hasRegisteredTheme: o,
    hasResolvedTheme: p,
    hasResolvedThemes: m,
    registerTheme: i,
    registerThemeIfAbsent: a,
    resolveTheme: s,
    resolveThemes: c,
    seedResolvedTheme: l,
    seedResolvedThemes: u,
  };
}
var X = class {
  diff(e, t, n = {}) {
    let r;
    typeof n == `function`
      ? ((r = n), (n = {}))
      : `callback` in n && (r = n.callback);
    let i = this.castInput(e, n),
      a = this.castInput(t, n),
      o = this.removeEmpty(this.tokenize(i, n)),
      s = this.removeEmpty(this.tokenize(a, n));
    return this.diffWithOptionsObj(o, s, n, r);
  }
  diffWithOptionsObj(e, t, n, r) {
    let i = (e) => {
        if (((e = this.postProcess(e, n)), r)) {
          setTimeout(function () {
            r(e);
          }, 0);
          return;
        }
        return e;
      },
      a = t.length,
      o = e.length,
      s = 1,
      c = a + o;
    n.maxEditLength != null && (c = Math.min(c, n.maxEditLength));
    let l = n.timeout ?? 1 / 0,
      u = Date.now() + l,
      d = [{ oldPos: -1, lastComponent: void 0 }],
      f = this.extractCommon(d[0], t, e, 0, n);
    if (d[0].oldPos + 1 >= o && f + 1 >= a)
      return i(this.buildValues(d[0].lastComponent, t, e));
    let p = -1 / 0,
      m = 1 / 0,
      h = () => {
        for (let r = Math.max(p, -s); r <= Math.min(m, s); r += 2) {
          let s,
            c = d[r - 1],
            l = d[r + 1];
          c && (d[r - 1] = void 0);
          let u = !1;
          if (l) {
            let e = l.oldPos - r;
            u = l && 0 <= e && e < a;
          }
          let h = c && c.oldPos + 1 < o;
          if (!u && !h) {
            d[r] = void 0;
            continue;
          }
          if (
            ((s =
              !h || (u && c.oldPos < l.oldPos)
                ? this.addToPath(l, !0, !1, 0, n)
                : this.addToPath(c, !1, !0, 1, n)),
            (f = this.extractCommon(s, t, e, r, n)),
            s.oldPos + 1 >= o && f + 1 >= a)
          )
            return i(this.buildValues(s.lastComponent, t, e)) || !0;
          ((d[r] = s),
            s.oldPos + 1 >= o && (m = Math.min(m, r - 1)),
            f + 1 >= a && (p = Math.max(p, r + 1)));
        }
        s++;
      };
    if (r)
      (function e() {
        setTimeout(function () {
          if (s > c || Date.now() > u) return r(void 0);
          h() || e();
        }, 0);
      })();
    else
      for (; s <= c && Date.now() <= u; ) {
        let e = h();
        if (e) return e;
      }
  }
  addToPath(e, t, n, r, i) {
    let a = e.lastComponent;
    return a && !i.oneChangePerToken && a.added === t && a.removed === n
      ? {
          oldPos: e.oldPos + r,
          lastComponent: {
            count: a.count + 1,
            added: t,
            removed: n,
            previousComponent: a.previousComponent,
          },
        }
      : {
          oldPos: e.oldPos + r,
          lastComponent: {
            count: 1,
            added: t,
            removed: n,
            previousComponent: a,
          },
        };
  }
  extractCommon(e, t, n, r, i) {
    let a = t.length,
      o = n.length,
      s = e.oldPos,
      c = s - r,
      l = 0;
    for (; c + 1 < a && s + 1 < o && this.equals(n[s + 1], t[c + 1], i); )
      (c++,
        s++,
        l++,
        i.oneChangePerToken &&
          (e.lastComponent = {
            count: 1,
            previousComponent: e.lastComponent,
            added: !1,
            removed: !1,
          }));
    return (
      l &&
        !i.oneChangePerToken &&
        (e.lastComponent = {
          count: l,
          previousComponent: e.lastComponent,
          added: !1,
          removed: !1,
        }),
      (e.oldPos = s),
      c
    );
  }
  equals(e, t, n) {
    return n.comparator
      ? n.comparator(e, t)
      : e === t || (!!n.ignoreCase && e.toLowerCase() === t.toLowerCase());
  }
  removeEmpty(e) {
    let t = [];
    for (let n = 0; n < e.length; n++) e[n] && t.push(e[n]);
    return t;
  }
  castInput(e, t) {
    return e;
  }
  tokenize(e, t) {
    return Array.from(e);
  }
  join(e) {
    return e.join(``);
  }
  postProcess(e, t) {
    return e;
  }
  get useLongestToken() {
    return !1;
  }
  buildValues(e, t, n) {
    let r = [],
      i;
    for (; e; )
      (r.push(e),
        (i = e.previousComponent),
        delete e.previousComponent,
        (e = i));
    r.reverse();
    let a = r.length,
      o = 0,
      s = 0,
      c = 0;
    for (; o < a; o++) {
      let e = r[o];
      if (e.removed)
        ((e.value = this.join(n.slice(c, c + e.count))), (c += e.count));
      else {
        if (!e.added && this.useLongestToken) {
          let r = t.slice(s, s + e.count);
          ((r = r.map(function (e, t) {
            let r = n[c + t];
            return r.length > e.length ? r : e;
          })),
            (e.value = this.join(r)));
        } else e.value = this.join(t.slice(s, s + e.count));
        ((s += e.count), e.added || (c += e.count));
      }
    }
    return r;
  }
};
const xc = new (class extends X {})();
function Sc(e, t, n) {
  return xc.diff(e, t, n);
}
function Cc(e, t) {
  let n = 0;
  for (; n < e.length && n < t.length; n++)
    if (e[n] != t[n]) return e.slice(0, n);
  return e.slice(0, n);
}
function wc(e, t) {
  let n;
  if (!e || !t || e[e.length - 1] != t[t.length - 1]) return ``;
  for (n = 0; n < e.length && n < t.length; n++)
    if (e[e.length - (n + 1)] != t[t.length - (n + 1)]) return e.slice(-n);
  return e.slice(-n);
}
function Tc(e, t, n) {
  if (e.slice(0, t.length) != t)
    throw Error(
      `string ${JSON.stringify(e)} doesn't start with prefix ${JSON.stringify(t)}; this is a bug`,
    );
  return n + e.slice(t.length);
}
function Ec(e, t, n) {
  if (!t) return e + n;
  if (e.slice(-t.length) != t)
    throw Error(
      `string ${JSON.stringify(e)} doesn't end with suffix ${JSON.stringify(t)}; this is a bug`,
    );
  return e.slice(0, -t.length) + n;
}
function Dc(e, t) {
  return Tc(e, t, ``);
}
function Oc(e, t) {
  return Ec(e, t, ``);
}
function kc(e, t) {
  return t.slice(0, Ac(e, t));
}
function Ac(e, t) {
  let n = 0;
  e.length > t.length && (n = e.length - t.length);
  let r = t.length;
  e.length < t.length && (r = e.length);
  let i = Array(r),
    a = 0;
  i[0] = 0;
  for (let e = 1; e < r; e++) {
    for (t[e] == t[a] ? (i[e] = i[a]) : (i[e] = a); a > 0 && t[e] != t[a]; )
      a = i[a];
    t[e] == t[a] && a++;
  }
  a = 0;
  for (let r = n; r < e.length; r++) {
    for (; a > 0 && e[r] != t[a]; ) a = i[a];
    e[r] == t[a] && a++;
  }
  return a;
}
function jc(e, t) {
  let n = [];
  for (let r of Array.from(t.segment(e))) {
    let e = r.segment;
    n.length && /\s/.test(n[n.length - 1]) && /\s/.test(e)
      ? (n[n.length - 1] += e)
      : n.push(e);
  }
  return n;
}
function Mc(e, t) {
  if (t) return Pc(e, t)[1];
  let n;
  for (n = e.length - 1; n >= 0 && e[n].match(/\s/); n--);
  return e.substring(n + 1);
}
function Nc(e, t) {
  if (t) return Pc(e, t)[0];
  let n = e.match(/^\s*/);
  return n ? n[0] : ``;
}
function Pc(e, t) {
  if (!t) return [Nc(e), Mc(e)];
  if (t.resolvedOptions().granularity != `word`)
    throw Error(`The segmenter passed must have a granularity of "word"`);
  let n = jc(e, t),
    r = n[0],
    i = n[n.length - 1];
  return [/\s/.test(r) ? r : ``, /\s/.test(i) ? i : ``];
}
const Fc = `a-zA-Z0-9_\\u{AD}\\u{C0}-\\u{D6}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}`,
  Ic = RegExp(`[${Fc}]+|\\s+|[^${Fc}]`, `ug`);
new (class extends X {
  equals(e, t, n) {
    return (
      n.ignoreCase && ((e = e.toLowerCase()), (t = t.toLowerCase())),
      e.trim() === t.trim()
    );
  }
  tokenize(e, t = {}) {
    let n;
    if (t.intlSegmenter) {
      let r = t.intlSegmenter;
      if (r.resolvedOptions().granularity != `word`)
        throw Error(`The segmenter passed must have a granularity of "word"`);
      n = jc(e, r);
    } else n = e.match(Ic) || [];
    let r = [],
      i = null;
    return (
      n.forEach((e) => {
        (/\s/.test(e)
          ? i == null
            ? r.push(e)
            : r.push(r.pop() + e)
          : i != null && /\s/.test(i)
            ? r[r.length - 1] == i
              ? r.push(r.pop() + e)
              : r.push(i + e)
            : r.push(e),
          (i = e));
      }),
      r
    );
  }
  join(e) {
    return e.map((e, t) => (t == 0 ? e : e.replace(/^\s+/, ``))).join(``);
  }
  postProcess(e, t) {
    if (!e || t.oneChangePerToken) return e;
    let n = null,
      r = null,
      i = null;
    return (
      e.forEach((e) => {
        e.added
          ? (r = e)
          : e.removed
            ? (i = e)
            : ((r || i) && Lc(n, i, r, e, t.intlSegmenter),
              (n = e),
              (r = null),
              (i = null));
      }),
      (r || i) && Lc(n, i, r, null, t.intlSegmenter),
      e
    );
  }
})();
function Lc(e, t, n, r, i) {
  if (t && n) {
    let [a, o] = Pc(t.value, i),
      [s, c] = Pc(n.value, i);
    if (e) {
      let r = Cc(a, s);
      ((e.value = Ec(e.value, s, r)),
        (t.value = Dc(t.value, r)),
        (n.value = Dc(n.value, r)));
    }
    if (r) {
      let e = wc(o, c);
      ((r.value = Tc(r.value, c, e)),
        (t.value = Oc(t.value, e)),
        (n.value = Oc(n.value, e)));
    }
  } else if (n) {
    if (e) {
      let e = Nc(n.value, i);
      n.value = n.value.substring(e.length);
    }
    if (r) {
      let e = Nc(r.value, i);
      r.value = r.value.substring(e.length);
    }
  } else if (e && r) {
    let n = Nc(r.value, i),
      [a, o] = Pc(t.value, i),
      s = Cc(n, a);
    t.value = Dc(t.value, s);
    let c = wc(Dc(n, s), o);
    ((t.value = Oc(t.value, c)),
      (r.value = Tc(r.value, n, c)),
      (e.value = Ec(e.value, n, n.slice(0, n.length - c.length))));
  } else if (r) {
    let e = Nc(r.value, i),
      n = kc(Mc(t.value, i), e);
    t.value = Oc(t.value, n);
  } else if (e) {
    let n = kc(Mc(e.value, i), Nc(t.value, i));
    t.value = Dc(t.value, n);
  }
}
const Rc = new (class extends X {
  tokenize(e) {
    let t = RegExp(`(\\r?\\n)|[${Fc}]+|[^\\S\\n\\r]+|[^${Fc}]`, `ug`);
    return e.match(t) || [];
  }
})();
function zc(e, t, n) {
  return Rc.diff(e, t, n);
}
new (class extends X {
  constructor() {
    (super(...arguments), (this.tokenize = Bc));
  }
  equals(e, t, n) {
    return (
      n.ignoreWhitespace
        ? ((!n.newlineIsToken ||
            !e.includes(`
`)) &&
            (e = e.trim()),
          (!n.newlineIsToken ||
            !t.includes(`
`)) &&
            (t = t.trim()))
        : n.ignoreNewlineAtEof &&
          !n.newlineIsToken &&
          (e.endsWith(`
`) && (e = e.slice(0, -1)),
          t.endsWith(`
`) && (t = t.slice(0, -1))),
      super.equals(e, t, n)
    );
  }
})();
function Bc(e, t) {
  t.stripTrailingCr &&
    (e = e.replace(
      /\r\n/g,
      `
`,
    ));
  let n = [],
    r = e.split(/(\n|\r\n)/);
  r[r.length - 1] || r.pop();
  for (let e = 0; e < r.length; e++) {
    let i = r[e];
    e % 2 && !t.newlineIsToken ? (n[n.length - 1] += i) : n.push(i);
  }
  return n;
}
function Vc(e) {
  return e == `.` || e == `!` || e == `?`;
}
(new (class extends X {
  tokenize(e) {
    let t = [],
      n = 0;
    for (let r = 0; r < e.length; r++) {
      if (r == e.length - 1) {
        t.push(e.slice(n));
        break;
      }
      if (Vc(e[r]) && e[r + 1].match(/\s/)) {
        for (t.push(e.slice(n, r + 1)), r = n = r + 1; e[r + 1]?.match(/\s/); )
          r++;
        (t.push(e.slice(n, r + 1)), (n = r + 1));
      }
    }
    return t;
  }
})(),
  new (class extends X {
    tokenize(e) {
      return e.split(/([{}:;,]|\s+)/);
    }
  })(),
  new (class extends X {
    constructor() {
      (super(...arguments), (this.tokenize = Bc));
    }
    get useLongestToken() {
      return !0;
    }
    castInput(e, t) {
      let {
        undefinedReplacement: n,
        stringifyReplacer: r = (e, t) => (t === void 0 ? n : t),
      } = t;
      return typeof e == `string`
        ? e
        : JSON.stringify(Hc(e, null, null, r), null, `  `);
    }
    equals(e, t, n) {
      return super.equals(
        e.replace(/,([\r\n])/g, `$1`),
        t.replace(/,([\r\n])/g, `$1`),
        n,
      );
    }
  })());
function Hc(e, t, n, r, i) {
  ((t ||= []), (n ||= []), r && (e = r(i === void 0 ? `` : i, e)));
  let a = 0;
  for (; a < t.length; a += 1) if (t[a] === e) return n[a];
  let o;
  if (Object.prototype.toString.call(e) === `[object Array]`) {
    for (t.push(e), o = Array(e.length), n.push(o), a = 0; a < e.length; a += 1)
      o[a] = Hc(e[a], t, n, r, String(a));
    return (t.pop(), n.pop(), o);
  }
  if ((e && e.toJSON && (e = e.toJSON()), typeof e == `object` && e)) {
    (t.push(e), (o = {}), n.push(o));
    let i = [],
      s;
    for (s in e) Object.prototype.hasOwnProperty.call(e, s) && i.push(s);
    for (i.sort(), a = 0; a < i.length; a += 1)
      ((s = i[a]), (o[s] = Hc(e[s], t, n, r, s)));
    (t.pop(), n.pop());
  } else o = e;
  return o;
}
new (class extends X {
  tokenize(e) {
    return e.slice();
  }
  join(e) {
    return e;
  }
  removeEmpty(e) {
    return e;
  }
})();
function Uc(e = {}) {
  let {
      classPrefix: t = `__shiki_`,
      classSuffix: n = ``,
      classReplacer: r = (e) => e,
    } = e,
    i = new Map();
  function a(e) {
    return Object.entries(e)
      .map(([e, t]) => `${e}:${t}`)
      .join(`;`);
  }
  function o(e) {
    let o = typeof e == `string` ? e : a(e),
      s = t + Wc(o) + n;
    return (
      (s = r(s)),
      i.has(s) || i.set(s, typeof e == `string` ? e : { ...e }),
      s
    );
  }
  return {
    name: `@shikijs/transformers:style-to-class`,
    pre(e) {
      if (!e.properties.style) return;
      let t = o(e.properties.style);
      (delete e.properties.style, this.addClassToHast(e, t));
    },
    tokens(e) {
      for (let t of e)
        for (let e of t) {
          if (!e.htmlStyle) continue;
          let t = o(e.htmlStyle);
          ((e.htmlStyle = {}),
            (e.htmlAttrs ||= {}),
            e.htmlAttrs.class
              ? (e.htmlAttrs.class += ` ${t}`)
              : (e.htmlAttrs.class = t));
        }
    },
    getClassRegistry() {
      return i;
    },
    getCSS() {
      let e = ``;
      for (let [t, n] of i.entries())
        e += `.${t}{${typeof n == `string` ? n : a(n)}}`;
      return e;
    },
    clearRegistry() {
      i.clear();
    },
  };
}
function Wc(e, t = 0) {
  let n = 3735928559 ^ t,
    r = 1103547991 ^ t;
  for (let t = 0, i; t < e.length; t++)
    ((i = e.charCodeAt(t)),
      (n = Math.imul(n ^ i, 2654435761)),
      (r = Math.imul(r ^ i, 1597334677)));
  return (
    (n = Math.imul(n ^ (n >>> 16), 2246822507)),
    (n ^= Math.imul(r ^ (r >>> 13), 3266489909)),
    (r = Math.imul(r ^ (r >>> 16), 2246822507)),
    (r ^= Math.imul(n ^ (n >>> 13), 3266489909)),
    (4294967296 * (2097151 & r) + (n >>> 0)).toString(36).slice(0, 6)
  );
}
const Gc = /^#(?:[0-9a-f]{3}0|[0-9a-f]{6}00)$/i,
  Kc = /^0(?:\.0+)?%?$/;
function qc(e) {
  let t = e.indexOf(`(`);
  if (t <= 0 || !e.endsWith(`)`)) return;
  let n = e.slice(0, t).trim();
  if (!/^(?:rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)$/i.test(n)) return;
  let r = e.slice(t + 1, -1).trim();
  if (r.length === 0) return;
  let i = r.lastIndexOf(`/`);
  if (i !== -1) return r.slice(i + 1).trim();
  if (/^(?:rgba|hsla)$/i.test(n)) {
    let e = r.split(`,`);
    if (e.length === 4) return e[3]?.trim();
  }
}
function Jc(e) {
  let t = /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})\b/i.exec(e.trim());
  if (t == null) return null;
  let n = t[1],
    r,
    i = 1;
  return (
    n.length === 3
      ? (r = n
          .split(``)
          .map((e) => e + e)
          .join(``))
      : n.length === 6
        ? (r = n)
        : ((r = n.slice(0, 6)), (i = parseInt(n.slice(6, 8), 16) / 255)),
    [
      parseInt(r.slice(0, 2), 16),
      parseInt(r.slice(2, 4), 16),
      parseInt(r.slice(4, 6), 16),
      i,
    ]
  );
}
function Yc(e) {
  if (e == null) return null;
  let t = Jc(e);
  if (t == null) return null;
  let n = t[0] / 255,
    r = t[1] / 255,
    i = t[2] / 255,
    a = (e) => (e <= 0.03928 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4);
  return 0.2126 * a(n) + 0.7152 * a(r) + 0.0722 * a(i);
}
function Xc(e) {
  if (e == null) return !1;
  let t = e.trim().toLowerCase();
  if (t === `transparent` || Gc.test(t)) return !0;
  let n = qc(t);
  return n != null && Kc.test(n);
}
function Zc(e, t, n) {
  if (t == null || n == null) return !1;
  let r = Yc(e),
    i = Yc(t),
    a = Yc(n);
  return r == null || i == null || a == null
    ? !1
    : Math.abs(r - a) < Math.abs(r - i);
}
const Qc = new WeakMap();
function $c(e) {
  let t = Qc.get(e);
  if (t != null) return t;
  let n = e.colors ?? {},
    r = { ...n },
    i = n[`editor.background`] ?? e.bg,
    a = n[`editor.foreground`] ?? e.fg,
    o = n[`sideBar.background`] ?? i,
    s = n[`sideBar.foreground`] ?? a;
  (Z(r, `editor.background`, i),
    Z(r, `editor.foreground`, a),
    Z(r, `sideBar.background`, o),
    Z(r, `sideBar.foreground`, s),
    Z(r, `input.background`, n[`input.background`] ?? o),
    Z(
      r,
      `sideBarSectionHeader.foreground`,
      n[`sideBarSectionHeader.foreground`] ?? s,
    ),
    Z(
      r,
      `list.activeSelectionForeground`,
      n[`list.activeSelectionForeground`] ?? s,
    ),
    Z(
      r,
      `gitDecoration.addedResourceForeground`,
      el(
        n[`gitDecoration.addedResourceForeground`],
        n[`terminal.ansiGreen`],
        n[`editorGutter.addedBackground`],
      ),
    ),
    Z(
      r,
      `gitDecoration.modifiedResourceForeground`,
      el(
        n[`gitDecoration.modifiedResourceForeground`],
        n[`terminal.ansiBlue`],
        n[`editorGutter.modifiedBackground`],
      ),
    ),
    Z(
      r,
      `gitDecoration.deletedResourceForeground`,
      el(
        n[`gitDecoration.deletedResourceForeground`],
        n[`terminal.ansiRed`],
        n[`editorGutter.deletedBackground`],
      ),
    ));
  let c =
    (Xc(n[`list.focusOutline`]) ? void 0 : n[`list.focusOutline`]) ??
    (Xc(n.focusBorder) ? void 0 : n.focusBorder);
  c == null ? delete r[`list.focusOutline`] : (r[`list.focusOutline`] = c);
  let l = n[`list.hoverBackground`];
  l != null && (tl(l, o) || Zc(l, o, s)) && delete r[`list.hoverBackground`];
  let u = Object.freeze({ ...e, colors: Object.freeze(r) });
  return (Qc.set(e, u), u);
}
function Z(e, t, n) {
  n != null && n !== `` && (e[t] = n);
}
function el(...e) {
  for (let t of e) if (t != null && t !== ``) return t;
}
function tl(e, t) {
  return t != null && e.toLowerCase() === t.toLowerCase();
}
const nl = { dark: `pierre-dark`, light: `pierre-light` };
Object.freeze({ fromStart: 0, fromEnd: 0 });
const rl = new Map(),
  il = new Set();
function al(e, t) {
  e = Array.isArray(e) ? e : [e];
  for (let n of e) {
    if (il.has(n.name)) continue;
    let e = rl.get(n.name);
    e ?? ((e = n), rl.set(n.name, e));
    let r = e.data.find(
      (t) => t.name === e.name || t.aliases?.includes(e.name) === !0,
    );
    if (r == null)
      throw Error(
        `attachResolvedLanguages: No returned grammar declares "${e.name}" as its name or an alias.`,
      );
    t.loadLanguageSync(e.data);
    try {
      t.getLanguage(e.name);
    } catch {
      throw Error(
        `attachResolvedLanguages: "${r.name}" is already loaded without alias "${e.name}". Load the alias first or give the grammar a unique name.`,
      );
    }
    il.add(e.name);
  }
}
const ol = new Set(),
  sl = bc();
function cl(e, t) {
  e = Array.isArray(e) ? e : [e];
  for (let n of e) {
    let e;
    if (typeof n == `string`) {
      if (((e = sl.getResolvedTheme(n)), e == null))
        throw Error(
          `loadResolvedThemes: ${n} is not resolved, you must resolve it before calling loadResolvedThemes`,
        );
    } else
      ((e = n),
        (n = n.name),
        sl.getResolvedTheme(n) ?? sl.seedResolvedTheme(n, e));
    ol.has(n) || (ol.add(n), t.loadThemeSync(e));
  }
}
const Q = new Map();
let ll = 0;
const ul = {
  "1c": `1c`,
  abap: `abap`,
  as: `actionscript-3`,
  ada: `ada`,
  adb: `ada`,
  ads: `ada`,
  adoc: `asciidoc`,
  asciidoc: `asciidoc`,
  "component.html": `angular-html`,
  "component.ts": `angular-ts`,
  conf: `nginx`,
  htaccess: `apache`,
  cls: `tex`,
  trigger: `apex`,
  apl: `apl`,
  applescript: `applescript`,
  scpt: `applescript`,
  ara: `ara`,
  asm: `asm`,
  s: `riscv`,
  astro: `astro`,
  awk: `awk`,
  bal: `ballerina`,
  sh: `zsh`,
  bash: `zsh`,
  bat: `cmd`,
  cmd: `cmd`,
  be: `berry`,
  beancount: `beancount`,
  bib: `bibtex`,
  bicep: `bicep`,
  "blade.php": `blade`,
  bsl: `bsl`,
  c: `c`,
  h: `objective-cpp`,
  cs: `csharp`,
  cpp: `cpp`,
  hpp: `cpp`,
  cc: `cpp`,
  cxx: `cpp`,
  hh: `cpp`,
  cdc: `cdc`,
  cairo: `cairo`,
  clar: `clarity`,
  clj: `clojure`,
  cljs: `clojure`,
  cljc: `clojure`,
  soy: `soy`,
  cmake: `cmake`,
  "CMakeLists.txt": `cmake`,
  cob: `cobol`,
  cbl: `cobol`,
  cobol: `cobol`,
  CODEOWNERS: `codeowners`,
  ql: `ql`,
  coffee: `coffeescript`,
  lisp: `lisp`,
  cl: `lisp`,
  lsp: `lisp`,
  log: `log`,
  v: `verilog`,
  cql: `cql`,
  cr: `crystal`,
  css: `css`,
  csv: `csv`,
  cue: `cue`,
  cypher: `cypher`,
  cyp: `cypher`,
  d: `d`,
  dart: `dart`,
  dax: `dax`,
  desktop: `desktop`,
  diff: `diff`,
  patch: `diff`,
  Dockerfile: `dockerfile`,
  dockerfile: `dockerfile`,
  env: `dotenv`,
  dm: `dream-maker`,
  edge: `edge`,
  el: `emacs-lisp`,
  ex: `elixir`,
  exs: `elixir`,
  elm: `elm`,
  erb: `erb`,
  erl: `erlang`,
  hrl: `erlang`,
  f: `fortran-fixed-form`,
  for: `fortran-fixed-form`,
  fs: `fsharp`,
  fsi: `fsharp`,
  fsx: `fsharp`,
  f03: `f03`,
  f08: `f08`,
  f18: `f18`,
  f77: `f77`,
  f90: `fortran-free-form`,
  f95: `fortran-free-form`,
  fnl: `fennel`,
  fish: `fish`,
  ftl: `ftl`,
  tres: `gdresource`,
  res: `gdresource`,
  gd: `gdscript`,
  gdshader: `gdshader`,
  gs: `genie`,
  feature: `gherkin`,
  COMMIT_EDITMSG: `git-commit`,
  "git-rebase-todo": `git-rebase`,
  gjs: `glimmer-js`,
  gleam: `gleam`,
  gts: `glimmer-ts`,
  glsl: `glsl`,
  vert: `glsl`,
  frag: `glsl`,
  shader: `shaderlab`,
  gp: `gnuplot`,
  plt: `gnuplot`,
  gnuplot: `gnuplot`,
  go: `go`,
  graphql: `graphql`,
  gql: `graphql`,
  groovy: `groovy`,
  gvy: `groovy`,
  hack: `hack`,
  haml: `haml`,
  hbs: `handlebars`,
  handlebars: `handlebars`,
  hs: `haskell`,
  lhs: `haskell`,
  hx: `haxe`,
  hcl: `hcl`,
  hjson: `hjson`,
  hlsl: `hlsl`,
  fx: `hlsl`,
  html: `html`,
  htm: `html`,
  http: `http`,
  rest: `http`,
  hxml: `hxml`,
  hy: `hy`,
  imba: `imba`,
  ini: `ini`,
  cfg: `ini`,
  jade: `pug`,
  pug: `pug`,
  java: `java`,
  js: `javascript`,
  mjs: `javascript`,
  cjs: `javascript`,
  jinja: `jinja`,
  jinja2: `jinja`,
  j2: `jinja`,
  jison: `jison`,
  jl: `julia`,
  json: `json`,
  json5: `json5`,
  jsonc: `jsonc`,
  jsonl: `jsonl`,
  jsonnet: `jsonnet`,
  libsonnet: `jsonnet`,
  jssm: `jssm`,
  jsx: `jsx`,
  kt: `kotlin`,
  kts: `kts`,
  kql: `kusto`,
  tex: `tex`,
  ltx: `tex`,
  lean: `lean4`,
  less: `less`,
  liquid: `liquid`,
  lit: `lit`,
  ll: `llvm`,
  logo: `logo`,
  lua: `lua`,
  luau: `luau`,
  Makefile: `makefile`,
  mk: `makefile`,
  makefile: `makefile`,
  md: `markdown`,
  markdown: `markdown`,
  marko: `marko`,
  m: `wolfram`,
  mat: `matlab`,
  mdc: `mdc`,
  mdx: `mdx`,
  wiki: `wikitext`,
  mediawiki: `wikitext`,
  mmd: `mermaid`,
  mermaid: `mermaid`,
  mips: `mipsasm`,
  mojo: `mojo`,
  "🔥": `mojo`,
  move: `move`,
  nar: `narrat`,
  nf: `nextflow`,
  nim: `nim`,
  nims: `nim`,
  nimble: `nim`,
  nix: `nix`,
  nu: `nushell`,
  mm: `objective-cpp`,
  ml: `ocaml`,
  mli: `ocaml`,
  mll: `ocaml`,
  mly: `ocaml`,
  pas: `pascal`,
  p: `pascal`,
  pl: `prolog`,
  pm: `perl`,
  t: `perl`,
  raku: `raku`,
  p6: `raku`,
  pl6: `raku`,
  php: `php`,
  phtml: `php`,
  pls: `plsql`,
  sql: `sql`,
  po: `po`,
  polar: `polar`,
  pcss: `postcss`,
  pot: `pot`,
  potx: `potx`,
  pq: `powerquery`,
  pqm: `powerquery`,
  ps1: `powershell`,
  psm1: `powershell`,
  psd1: `powershell`,
  prisma: `prisma`,
  pro: `prolog`,
  P: `prolog`,
  properties: `properties`,
  proto: `protobuf`,
  pp: `puppet`,
  purs: `purescript`,
  py: `python`,
  pyw: `python`,
  pyi: `python`,
  qml: `qml`,
  qmldir: `qmldir`,
  qss: `qss`,
  r: `r`,
  R: `r`,
  rkt: `racket`,
  rktl: `racket`,
  razor: `razor`,
  cshtml: `razor`,
  rb: `ruby`,
  rbw: `ruby`,
  reg: `reg`,
  regex: `regexp`,
  rel: `rel`,
  rs: `rust`,
  rst: `rst`,
  rake: `ruby`,
  gemspec: `ruby`,
  jbuilder: `ruby`,
  builder: `ruby`,
  rabl: `ruby`,
  arb: `ruby`,
  ru: `ruby`,
  podspec: `ruby`,
  Gemfile: `ruby`,
  Rakefile: `ruby`,
  Guardfile: `ruby`,
  Capfile: `ruby`,
  Berksfile: `ruby`,
  Brewfile: `ruby`,
  Vagrantfile: `ruby`,
  Thorfile: `ruby`,
  Appraisals: `ruby`,
  Dangerfile: `ruby`,
  sas: `sas`,
  sass: `sass`,
  scala: `scala`,
  sc: `scala`,
  scm: `scheme`,
  ss: `scheme`,
  sld: `scheme`,
  scss: `scss`,
  sdbl: `sdbl`,
  shadergraph: `shader`,
  st: `smalltalk`,
  sol: `solidity`,
  sparql: `sparql`,
  rq: `sparql`,
  spl: `splunk`,
  config: `ssh-config`,
  do: `stata`,
  ado: `stata`,
  dta: `stata`,
  styl: `stylus`,
  stylus: `stylus`,
  svelte: `svelte`,
  swift: `swift`,
  sv: `system-verilog`,
  svh: `system-verilog`,
  service: `systemd`,
  socket: `systemd`,
  device: `systemd`,
  timer: `systemd`,
  talon: `talonscript`,
  tasl: `tasl`,
  tcl: `tcl`,
  templ: `templ`,
  tf: `tf`,
  tfvars: `tfvars`,
  toml: `toml`,
  ts: `typescript`,
  mts: `typescript`,
  cts: `typescript`,
  tsp: `typespec`,
  tsv: `tsv`,
  tsx: `tsx`,
  ttl: `turtle`,
  twig: `twig`,
  typ: `typst`,
  vv: `v`,
  vala: `vala`,
  vapi: `vala`,
  vb: `vb`,
  vbs: `vb`,
  bas: `vb`,
  vh: `verilog`,
  vhd: `vhdl`,
  vhdl: `vhdl`,
  vim: `vimscript`,
  vue: `vue`,
  "vine.ts": `vue-vine`,
  vy: `vyper`,
  wasm: `wasm`,
  wat: `wasm`,
  wy: `文言`,
  wgsl: `wgsl`,
  wit: `wit`,
  wl: `wolfram`,
  nb: `wolfram`,
  xml: `xml`,
  xsl: `xsl`,
  xslt: `xsl`,
  yaml: `yaml`,
  yml: `yml`,
  zs: `zenscript`,
  zig: `zig`,
  zsh: `zsh`,
  sty: `tex`,
};
function dl(e) {
  if (Q.has(e)) return Q.get(e) ?? `text`;
  if (ul[e] != null) return ul[e];
  let t = e.match(/\.([^/\\]+\.[^/\\]+)$/);
  if (t != null) {
    if (Q.has(t[1])) return Q.get(t[1]) ?? `text`;
    if (ul[t[1]] != null) return ul[t[1]] ?? `text`;
  }
  let n = e.match(/\.([^.]+)$/)?.[1] ?? ``;
  return Q.has(n) ? (Q.get(n) ?? `text`) : (ul[n] ?? `text`);
}
function fl(e, t) {
  if (e <= ll) return !1;
  Q.clear();
  for (let e in t) {
    let n = t[e];
    n != null && Q.set(e, n);
  }
  return ((ll = e), !0);
}
function pl(e, t) {
  for (let n of t) e.push(n);
}
function ml(e) {
  let t = e.length;
  return (
    e.charCodeAt(t - 1) === 10 && (t--, e.charCodeAt(t - 1) === 13 && t--),
    e.slice(0, t)
  );
}
function hl(e) {
  return { type: `text`, value: e };
}
function gl({ tagName: e, children: t = [], properties: n = {} }) {
  return { type: `element`, tagName: e, properties: n, children: t };
}
function _l(e) {
  let t = e.children[0];
  for (; t != null; ) {
    if (t.type === `element` && t.tagName === `code`) return t;
    t = `children` in t ? t.children[0] : null;
  }
}
function vl(e, t, n) {
  let r = typeof n.lineInfo == `function` ? n.lineInfo(t) : n.lineInfo[t - 1];
  if (r == null) {
    let r = `processLine: line ${t}, contains no state.lineInfo`;
    throw (console.error(r, { node: e, line: t, state: n }), Error(r));
  }
  return (
    (e.tagName = `div`),
    (e.properties[`data-line`] = r.lineNumber),
    (e.properties[`data-alt-line`] = r.altLineNumber),
    (e.properties[`data-line-type`] = r.type),
    (e.properties[`data-line-index`] = r.lineIndex),
    e.children.length === 0 &&
      e.children.push(
        hl(`
`),
      ),
    e
  );
}
const yl = Symbol(`no-token`),
  bl = Symbol(`multiple-tokens`);
function xl(e) {
  let t = Sl(e);
  if (t != null) return t;
  let n = yl,
    r = [],
    i = [],
    a,
    o = () => {
      if (i.length === 0 || a == null) {
        ((i = []), (a = void 0));
        return;
      }
      if (i.length === 1) {
        let e = i[0];
        if (e?.type === `element`) {
          wl(e, a);
          for (let t of e.children) Cl(t);
        } else Cl(e);
        (r.push(e), (i = []), (a = void 0));
        return;
      }
      for (let e of i) Cl(e);
      (r.push(
        gl({ tagName: `span`, properties: { "data-char": a }, children: i }),
      ),
        (i = []),
        (a = void 0));
    },
    s = (e) => {
      if (e !== yl) {
        if (e === bl) {
          n = bl;
          return;
        }
        if (n === yl) {
          n = e;
          return;
        }
        n !== e && (n = bl);
      }
    };
  for (let t of e.children) {
    let e = t.type === `element` ? xl(t) : yl;
    if ((s(e), typeof e != `number`)) {
      (o(), r.push(t));
      continue;
    }
    (a != null && a !== e && o(), (a ??= e), i.push(t));
  }
  return (o(), (e.children = r), n);
}
function Sl(e) {
  let t = e.properties[`data-char`];
  if (typeof t == `number`) return t;
}
function Cl(e) {
  if (e.type === `element`) {
    e.properties[`data-char`] = void 0;
    for (let t of e.children) Cl(t);
  }
}
function wl(e, t) {
  e.properties[`data-char`] = t;
}
function Tl(e = !1, t = !1) {
  let n = { lineInfo: [] },
    r = [
      {
        line(e) {
          return (delete e.properties.class, e);
        },
        pre(t) {
          let r = _l(t),
            i = [];
          if (r != null) {
            let t = 1;
            for (let a of r.children)
              a.type === `element` && (e && xl(a), i.push(vl(a, t, n)), t++);
            r.children = i;
          }
          return t;
        },
        ...(e
          ? {
              tokens(e) {
                for (let t of e) {
                  let e = 0;
                  for (let n of t) {
                    let t = n;
                    ((t.__lineChar ??= e), (e += n.content.length));
                  }
                }
              },
              preprocess(e, t) {
                t.mergeWhitespaces = `never`;
              },
              span(e, t, n, r, i) {
                if (i?.offset != null && i.content != null) {
                  let t = i.__lineChar;
                  return (t != null && (e.properties[`data-char`] = t), e);
                }
                return e;
              },
            }
          : null),
      },
    ];
  return (
    t && r.push(Dl, El),
    e &&
      r.push({
        line: (e) => (
          e.type === `element` &&
            e.children.length === 0 &&
            e.children.push({
              type: `element`,
              tagName: `br`,
              properties: {},
              children: [],
            }),
          e
        ),
      }),
    { state: n, transformers: r, toClass: El }
  );
}
const El = Uc({ classPrefix: `hl-` }),
  Dl = {
    name: `token-style-normalizer`,
    tokens(e) {
      for (let t of e)
        for (let e of t) {
          if (e.htmlStyle != null) continue;
          let t = {};
          (e.color != null && (t.color = e.color),
            e.bgColor != null && (t[`background-color`] = e.bgColor),
            e.fontStyle != null &&
              e.fontStyle !== 0 &&
              (e.fontStyle & 1 && (t[`font-style`] = `italic`),
              e.fontStyle & 2 && (t[`font-weight`] = `bold`),
              e.fontStyle & 4 && (t[`text-decoration`] = `underline`)),
            Object.keys(t).length > 0 && (e.htmlStyle = t));
        }
    },
  };
function $(e) {
  return `--${e === `token` ? `diffs-token` : `diffs`}-`;
}
function Ol({ theme: e = nl, highlighter: t, prefix: n }) {
  let r = ``;
  if (typeof e == `string`) {
    let i = t.getTheme(e),
      a = $c(i);
    ((r += `color:${a.fg};`),
      (r += `background-color:${a.bg};`),
      (r += `${$(`global`)}fg:${a.fg};`),
      (r += `${$(`global`)}bg:${a.bg};`),
      (r += kl(i, n)));
  } else {
    let n = t.getTheme(e.dark),
      i = $c(n);
    ((r += `${$(`global`)}dark:${i.fg};`),
      (r += `${$(`global`)}dark-bg:${i.bg};`),
      (r += kl(n, `dark`)),
      (n = t.getTheme(e.light)),
      (i = $c(n)),
      (r += `${$(`global`)}light:${i.fg};`),
      (r += `${$(`global`)}light-bg:${i.bg};`),
      (r += kl(n, `light`)));
  }
  return r;
}
function kl(e, t) {
  t = t == null ? `` : `${t}-`;
  let n = ``,
    r =
      e.colors?.[`gitDecoration.addedResourceForeground`] ??
      e.colors?.[`terminal.ansiGreen`];
  r != null && (n += `${$(`global`)}${t}addition-color:${r};`);
  let i =
    e.colors?.[`gitDecoration.deletedResourceForeground`] ??
    e.colors?.[`terminal.ansiRed`];
  i != null && (n += `${$(`global`)}${t}deletion-color:${i};`);
  let a =
    e.colors?.[`gitDecoration.modifiedResourceForeground`] ??
    e.colors?.[`terminal.ansiBlue`];
  return (a != null && (n += `${$(`global`)}${t}modified-color:${a};`), n);
}
function Al(e) {
  let t = e.children[0];
  for (; t != null; ) {
    if (t.type === `element` && t.tagName === `code`) return t.children;
    t = `children` in t ? t.children[0] : null;
  }
  throw (console.error(e), Error(`getLineNodes: Unable to find children`));
}
function jl(e, t) {
  return e - (t === 0 ? 0 : 1);
}
function Ml(e, t) {
  return jl(e, t) + t;
}
function Nl({
  isPartial: e,
  rangeSize: t,
  expandedHunks: n,
  hunkIndex: r,
  collapsedContextThreshold: i,
}) {
  let a = Math.max(t, 0);
  if (a === 0 || e)
    return {
      fromStart: 0,
      fromEnd: 0,
      rangeSize: a,
      collapsedLines: a,
      renderAll: !1,
    };
  if (n === !0 || a <= i)
    return {
      fromStart: a,
      fromEnd: 0,
      rangeSize: a,
      collapsedLines: 0,
      renderAll: !0,
    };
  let o = n?.get(r),
    s = Math.min(Math.max(o?.fromStart ?? 0, 0), a),
    c = Math.min(Math.max(o?.fromEnd ?? 0, 0), a),
    l = s + c,
    u = l >= a;
  return {
    fromStart: u ? a : s,
    fromEnd: u ? 0 : c,
    rangeSize: a,
    collapsedLines: Math.max(a - l, 0),
    renderAll: u,
  };
}
function Pl({ fileDiff: e, errorPrefix: t }) {
  let n = e.hunks[e.hunks.length - 1];
  if (
    n == null ||
    e.isPartial ||
    e.additionLines.length === 0 ||
    e.deletionLines.length === 0
  )
    return 0;
  let r = e.additionLines.length - Ml(n.additionStart, n.additionCount),
    i = e.deletionLines.length - Ml(n.deletionStart, n.deletionCount);
  if (r <= 0 && i <= 0) return 0;
  if (r !== i)
    throw Error(
      `${t}: trailing context mismatch (additions=${r}, deletions=${i}) for ${e.name}`,
    );
  return Math.min(r, i);
}
function Fl({
  fileDiff: e,
  hunkIndex: t,
  expandedHunks: n,
  collapsedContextThreshold: r,
  errorPrefix: i,
}) {
  if (t !== e.hunks.length - 1) return;
  let a = Pl({ fileDiff: e, errorPrefix: i });
  if (a <= 0) return;
  if (n === !0 || a <= r)
    return {
      fromStart: a,
      fromEnd: 0,
      rangeSize: a,
      collapsedLines: 0,
      renderAll: !0,
    };
  let o = n?.get(e.hunks.length),
    s = Math.min(Math.max(o?.fromStart ?? 0, 0), a);
  return {
    fromStart: s,
    fromEnd: 0,
    rangeSize: a,
    collapsedLines: a - s,
    renderAll: s >= a,
  };
}
function Il({
  diff: e,
  diffStyle: t,
  startingLine: n = 0,
  totalLines: r = 1 / 0,
  expandedHunks: i,
  collapsedContextThreshold: a = 1,
  callback: o,
}) {
  let s = Ll({
      diff: e,
      diffStyle: t,
      startingLine: n,
      expandedHunks: i,
      collapsedContextThreshold: a,
    }),
    c = {
      viewportStart: n,
      viewportEnd: n + r,
      isWindowedHighlight: n > 0 || r < 1 / 0,
      splitCount: s.splitCount,
      unifiedCount: s.unifiedCount,
      finalHunkIndex: e.hunks.length - 1,
      shouldBreak() {
        if (!c.isWindowedHighlight) return !1;
        let e = c.unifiedCount >= n + r,
          i = c.splitCount >= n + r;
        return t === `unified` ? e : (t === `split` || e) && i;
      },
      shouldSkip(e, r) {
        if (!c.isWindowedHighlight) return !1;
        let i = e > 0 && c.unifiedCount + e <= n,
          a = r > 0 && c.splitCount + r <= n;
        return t === `unified` ? i : (t === `split` || i) && a;
      },
      incrementCounts(e, n) {
        ((t === `unified` || t === `both`) && (c.unifiedCount += e),
          (t === `split` || t === `both`) && (c.splitCount += n));
      },
      isInWindow(e, n) {
        if (!c.isWindowedHighlight) return !0;
        let r = c.isInUnifiedWindow(e),
          i = c.isInSplitWindow(n);
        return t === `unified` ? r : t === `split` ? i : r || i;
      },
      isInUnifiedWindow(e) {
        return (
          !c.isWindowedHighlight ||
          (c.unifiedCount >= n - e && c.unifiedCount < n + r)
        );
      },
      isInSplitWindow(e) {
        return (
          !c.isWindowedHighlight ||
          (c.splitCount >= n - e && c.splitCount < n + r)
        );
      },
      emit(e, n = !1) {
        return (
          n ||
            (t === `unified`
              ? c.incrementCounts(1, 0)
              : t === `split`
                ? c.incrementCounts(0, 1)
                : c.incrementCounts(1, 1)),
          o(e) ?? !1
        );
      },
    };
  hunkIterator: for (let n = s.hunkIndex; n < e.hunks.length; n++) {
    let r = e.hunks[n];
    if (r == null) throw Error(`iterateOverDiff: invalid hunk index`);
    if (c.shouldBreak()) break;
    let o = jl(r.deletionStart, r.deletionCount),
      s = jl(r.additionStart, r.additionCount),
      l = !e.isPartial && r.deletionCount === 0 ? o : r.deletionLineIndex,
      u = !e.isPartial && r.additionCount === 0 ? s : r.additionLineIndex,
      d = Nl({
        isPartial: e.isPartial,
        rangeSize: r.collapsedBefore,
        expandedHunks: i,
        hunkIndex: n,
        collapsedContextThreshold: a,
      }),
      f =
        n === c.finalHunkIndex
          ? Fl({
              fileDiff: e,
              hunkIndex: n,
              expandedHunks: i,
              collapsedContextThreshold: a,
              errorPrefix: `iterateOverDiff`,
            })
          : void 0,
      p = d.fromStart + d.fromEnd;
    function m(e, n) {
      return f == null || f.collapsedLines <= 0 || f.fromStart + f.fromEnd > 0
        ? 0
        : t === `unified`
          ? e === r.unifiedLineStart + r.unifiedLineCount - 1
            ? f.collapsedLines
            : 0
          : n === r.splitLineStart + r.splitLineCount - 1
            ? f.collapsedLines
            : 0;
    }
    let h = d.collapsedLines === 0;
    function g() {
      return h ? 0 : ((h = !0), d.collapsedLines);
    }
    if (c.shouldSkip(p, p)) (c.incrementCounts(p, p), g());
    else {
      let e = r.unifiedLineStart - d.rangeSize,
        i = r.splitLineStart - d.rangeSize,
        a = l - d.rangeSize,
        f = u - d.rangeSize,
        p = o + 1 - d.rangeSize,
        m = s + 1 - d.rangeSize;
      if (
        Bl(c, d.fromStart, t, (t) =>
          c.emit({
            hunkIndex: n,
            hunk: r,
            collapsedBefore: 0,
            collapsedAfter: 0,
            type: `context-expanded`,
            deletionLine: {
              lineNumber: p + t,
              lineIndex: a + t,
              noEOFCR: !1,
              unifiedLineIndex: e + t,
              splitLineIndex: i + t,
            },
            additionLine: {
              unifiedLineIndex: e + t,
              splitLineIndex: i + t,
              lineIndex: f + t,
              lineNumber: m + t,
              noEOFCR: !1,
            },
          }),
        ) ||
        ((e = r.unifiedLineStart - d.fromEnd),
        (i = r.splitLineStart - d.fromEnd),
        (a = l - d.fromEnd),
        (f = u - d.fromEnd),
        (p = o + 1 - d.fromEnd),
        (m = s + 1 - d.fromEnd),
        Bl(
          c,
          d.fromEnd,
          t,
          (t) =>
            c.emit({
              hunkIndex: n,
              hunk: r,
              collapsedBefore: g(),
              collapsedAfter: 0,
              type: `context-expanded`,
              deletionLine: {
                lineNumber: p + t,
                lineIndex: a + t,
                noEOFCR: !1,
                unifiedLineIndex: e + t,
                splitLineIndex: i + t,
              },
              additionLine: {
                unifiedLineIndex: e + t,
                splitLineIndex: i + t,
                lineIndex: f + t,
                lineNumber: m + t,
                noEOFCR: !1,
              },
            }),
          () => {
            g();
          },
        ))
      )
        break hunkIterator;
    }
    let _ = r.unifiedLineStart,
      v = r.splitLineStart,
      y = l,
      b = u,
      x = o + 1,
      S = s + 1,
      C = r.hunkContent.at(-1);
    for (let e of r.hunkContent) {
      if (c.shouldBreak()) break hunkIterator;
      let i = e === C;
      if (e.type === `context`) {
        if (c.shouldSkip(e.lines, e.lines))
          (c.incrementCounts(e.lines, e.lines), g());
        else if (
          Bl(
            c,
            e.lines,
            t,
            (t) => {
              let a = i && t === e.lines - 1,
                o = _ + t,
                s = v + t;
              return c.emit({
                hunkIndex: n,
                hunk: r,
                collapsedBefore: g(),
                collapsedAfter: m(o, s),
                type: `context`,
                deletionLine: {
                  lineNumber: x + t,
                  lineIndex: y + t,
                  noEOFCR: a && r.noEOFCRDeletions,
                  unifiedLineIndex: o,
                  splitLineIndex: s,
                },
                additionLine: {
                  unifiedLineIndex: o,
                  splitLineIndex: s,
                  lineIndex: b + t,
                  lineNumber: S + t,
                  noEOFCR: a && r.noEOFCRAdditions,
                },
              });
            },
            () => {
              g();
            },
          )
        )
          break hunkIterator;
        ((_ += e.lines),
          (v += e.lines),
          (y += e.lines),
          (b += e.lines),
          (x += e.lines),
          (S += e.lines));
      } else {
        let a = Math.max(e.deletions, e.additions),
          o = e.deletions + e.additions;
        if (!c.shouldSkip(o, a)) {
          let s = Vl(c, e, t);
          (s[0]?.[0] ?? 0) > 0 && g();
          for (let [l, u] of s)
            for (let s = l; s < u; s++) {
              let l = m(
                _ + s,
                t === `unified`
                  ? v + (s < e.deletions ? s : s - e.deletions)
                  : v + s,
              );
              if (
                c.emit(
                  Hl({
                    hunkIndex: n,
                    hunk: r,
                    collapsedBefore: g(),
                    collapsedAfter: l,
                    diffStyle: t,
                    index: s,
                    unifiedLineIndex: _,
                    splitLineIndex: v,
                    additionLineIndex: b,
                    deletionLineIndex: y,
                    additionLineNumber: S,
                    deletionLineNumber: x,
                    content: e,
                    isLastContent: i,
                    unifiedCount: o,
                    splitCount: a,
                  }),
                  !0,
                )
              )
                break hunkIterator;
            }
        }
        (g(),
          c.incrementCounts(o, a),
          (_ += o),
          (v += a),
          (y += e.deletions),
          (b += e.additions),
          (x += e.deletions),
          (S += e.additions));
      }
    }
    if (f != null) {
      let { collapsedLines: n, fromStart: r, fromEnd: i } = f,
        a = r + i;
      if (
        Bl(
          c,
          a,
          t,
          (t) => {
            let r = t === a - 1;
            return c.emit({
              hunkIndex: e.hunks.length,
              hunk: void 0,
              collapsedBefore: 0,
              collapsedAfter: r ? n : 0,
              type: `context-expanded`,
              deletionLine: {
                lineNumber: x + t,
                lineIndex: y + t,
                noEOFCR: !1,
                unifiedLineIndex: _ + t,
                splitLineIndex: v + t,
              },
              additionLine: {
                unifiedLineIndex: _ + t,
                splitLineIndex: v + t,
                lineIndex: b + t,
                lineNumber: S + t,
                noEOFCR: !1,
              },
            });
          },
          void 0,
          () => c.shouldBreak(),
        )
      )
        break hunkIterator;
    }
  }
}
function Ll({
  diff: e,
  diffStyle: t,
  startingLine: n,
  expandedHunks: r,
  collapsedContextThreshold: i,
}) {
  if (n <= 0 || t === `both`)
    return { hunkIndex: 0, splitCount: 0, unifiedCount: 0 };
  let a = Rl({ diff: e, expandedHunks: r, collapsedContextThreshold: i }),
    o = 0,
    s = e.hunks.length - 1,
    c = e.hunks.length;
  for (; o <= s; ) {
    let e = (o + s) >> 1,
      r = a[e + 1];
    if (r == null) throw Error(`iterateOverDiff: invalid hunk prefix index`);
    (t === `unified` ? r.unifiedCount : r.splitCount) > n
      ? ((c = e), (s = e - 1))
      : (o = e + 1);
  }
  if (c >= e.hunks.length) {
    let t = a[e.hunks.length];
    if (t == null)
      throw Error(`iterateOverDiff: invalid terminal hunk prefix index`);
    return {
      hunkIndex: e.hunks.length,
      splitCount: t.splitCount,
      unifiedCount: t.unifiedCount,
    };
  }
  let l = a[c];
  if (l == null)
    throw Error(`iterateOverDiff: invalid selected hunk prefix index`);
  return {
    hunkIndex: c,
    splitCount: l.splitCount,
    unifiedCount: l.unifiedCount,
  };
}
function Rl({ diff: e, expandedHunks: t, collapsedContextThreshold: n }) {
  let r = 0,
    i = 0,
    a = e.hunks.length - 1,
    o = [{ splitCount: 0, unifiedCount: 0 }];
  for (let s = 0; s < e.hunks.length; s++) {
    let c = e.hunks[s];
    if (c == null) throw Error(`iterateOverDiff: invalid hunk summary index`);
    let l = Nl({
        isPartial: e.isPartial,
        rangeSize: c.collapsedBefore,
        expandedHunks: t,
        hunkIndex: s,
        collapsedContextThreshold: n,
      }),
      u = l.fromStart + l.fromEnd;
    ((r += u + c.splitLineCount), (i += u + c.unifiedLineCount));
    let d =
      s === a
        ? Fl({
            fileDiff: e,
            hunkIndex: s,
            expandedHunks: t,
            collapsedContextThreshold: n,
            errorPrefix: `iterateOverDiff`,
          })
        : void 0;
    if (d != null) {
      let e = d.fromStart + d.fromEnd;
      ((r += e), (i += e));
    }
    o.push({ splitCount: r, unifiedCount: i });
  }
  return o;
}
function zl(e, t, n) {
  if (!e.isWindowedHighlight || t <= 0) return [0, t];
  let r = [];
  function i(n) {
    let i = Math.max(0, e.viewportStart - n),
      a = Math.min(t, e.viewportEnd - n);
    a > i && r.push([i, a]);
  }
  if (
    (n !== `split` && i(e.unifiedCount),
    n !== `unified` && i(e.splitCount),
    r.length === 0)
  )
    return [0, 0];
  let a = r[0][0],
    o = r[0][1];
  for (let e = 1; e < r.length; e++) {
    let t = r[e];
    ((a = Math.min(a, t[0])), (o = Math.max(o, t[1])));
  }
  return [a, o];
}
function Bl(e, t, n, r, i, a) {
  let [o, s] = zl(e, t, n);
  o > 0 && (e.incrementCounts(o, o), i?.());
  let c = o;
  for (; c < t; ) {
    if (a?.() === !0) return !0;
    if (c >= s) {
      e.incrementCounts(t - c, t - c);
      break;
    }
    if (e.isInWindow(0, 0)) {
      if (r(c) === !0) return !0;
    } else e.incrementCounts(1, 1);
    c++;
  }
  return !1;
}
function Vl(e, t, n) {
  if (!e.isWindowedHighlight)
    return [
      [
        0,
        n === `unified`
          ? t.deletions + t.additions
          : Math.max(t.deletions, t.additions),
      ],
    ];
  let r = n !== `split`,
    i = n !== `unified`,
    a = n === `unified` ? `unified` : `split`,
    o = [];
  function s(t, n) {
    if (t + n <= e.viewportStart || t >= e.viewportEnd) return;
    let r = Math.max(0, e.viewportStart - t),
      i = Math.min(n, e.viewportEnd - t);
    return i > r ? [r, i] : void 0;
  }
  function c(e, n) {
    return a === `split`
      ? e
      : n === `additions`
        ? [e[0] + t.deletions, e[1] + t.deletions]
        : e;
  }
  function l(e, t) {
    if (e == null) return;
    let [n, r] = c(e, t);
    r > n && o.push([n, r]);
  }
  if (
    (r &&
      (l(s(e.unifiedCount, t.deletions), `deletions`),
      l(s(e.unifiedCount + t.deletions, t.additions), `additions`)),
    i &&
      (l(s(e.splitCount, t.deletions), `deletions`),
      l(s(e.splitCount, t.additions), `additions`)),
    o.length === 0)
  )
    return o;
  o.sort((e, t) => e[0] - t[0]);
  let u = [o[0]];
  for (let [e, t] of o.slice(1)) {
    let n = u[u.length - 1];
    e <= n[1] ? (n[1] = Math.max(n[1], t)) : u.push([e, t]);
  }
  return u;
}
function Hl({
  hunkIndex: e,
  hunk: t,
  collapsedAfter: n,
  collapsedBefore: r,
  diffStyle: i,
  index: a,
  unifiedLineIndex: o,
  splitLineIndex: s,
  additionLineIndex: c,
  deletionLineIndex: l,
  additionLineNumber: u,
  deletionLineNumber: d,
  content: f,
  isLastContent: p,
  unifiedCount: m,
  splitCount: h,
}) {
  let g = a < f.deletions ? o + a : void 0,
    _ =
      i === `unified`
        ? a >= f.deletions
          ? o + a
          : void 0
        : a < f.additions
          ? o + f.deletions + a
          : void 0,
    v = i === `unified` ? s + (a < f.deletions ? a : a - f.deletions) : s + a,
    y = a < f.deletions ? l + a : void 0,
    b = a < f.deletions ? d + a : void 0,
    x =
      i === `unified`
        ? a >= f.deletions
          ? c + (a - f.deletions)
          : void 0
        : a < f.additions
          ? c + a
          : void 0,
    S =
      i === `unified`
        ? a >= f.deletions
          ? u + (a - f.deletions)
          : void 0
        : a < f.additions
          ? u + a
          : void 0,
    C =
      i === `unified`
        ? p && a === f.deletions - 1 && t.noEOFCRDeletions
        : p && a === h - 1 && t.noEOFCRDeletions,
    ee =
      i === `unified`
        ? p && a === m - 1 && t.noEOFCRAdditions
        : p && a === h - 1 && t.noEOFCRAdditions,
    te =
      y != null && b != null && g != null
        ? {
            lineNumber: b,
            lineIndex: y,
            noEOFCR: C,
            unifiedLineIndex: g,
            splitLineIndex: v,
          }
        : void 0,
    ne =
      x != null && S != null && _ != null
        ? {
            unifiedLineIndex: _,
            splitLineIndex: v,
            lineIndex: x,
            lineNumber: S,
            noEOFCR: ee,
          }
        : void 0;
  if (te == null && ne != null)
    return {
      type: `change`,
      hunkIndex: e,
      hunk: t,
      collapsedAfter: n,
      collapsedBefore: r,
      deletionLine: void 0,
      additionLine: ne,
    };
  if (te != null && ne == null)
    return {
      type: `change`,
      hunkIndex: e,
      hunk: t,
      collapsedAfter: n,
      collapsedBefore: r,
      deletionLine: te,
      additionLine: void 0,
    };
  if (te == null || ne == null)
    throw Error(`iterateOverDiff: missing change line data`);
  return {
    type: `change`,
    hunkIndex: e,
    hunk: t,
    collapsedAfter: n,
    collapsedBefore: r,
    deletionLine: te,
    additionLine: ne,
  };
}
function Ul({ line: e, spanStart: t, spanLength: n }) {
  return {
    start: { line: e, character: t },
    end: { line: e, character: t + n },
    properties: { "data-diff-span": `` },
    alwaysWrap: !0,
  };
}
function Wl({
  item: e,
  arr: t,
  enableJoin: n,
  isNeutral: r = !1,
  isLastItem: i = !1,
}) {
  let a = t[t.length - 1];
  if (a == null || i || !n) {
    t.push([+!r, e.value]);
    return;
  }
  let o = a[0] === 0;
  if (r === o || (r && e.value.length === 1 && !o)) {
    a[1] += e.value;
    return;
  }
  t.push([+!r, e.value]);
}
const Gl = { forcePlainText: !1 };
function Kl(
  e,
  t,
  n,
  {
    forcePlainText: r,
    startingLine: i,
    totalLines: a,
    expandedHunks: o,
    collapsedContextThreshold: s = 1,
  } = Gl,
) {
  r ? ((i ??= 0), (a ??= 1 / 0)) : ((i = 0), (a = 1 / 0));
  let c = i > 0 || a < 1 / 0,
    l = typeof n.theme == `string` ? t.getTheme(n.theme).type : void 0,
    u = Ol({ theme: n.theme, highlighter: t }),
    d =
      r && !c && (e.unifiedLineCount > 1e3 || e.splitLineCount > 1e3)
        ? `none`
        : n.lineDiffType,
    f = { deletionLines: [], additionLines: [] },
    { maxLineDiffLength: p } = n,
    m = !r && !e.isPartial,
    h = r ? o : void 0,
    g = new Map();
  function _(e) {
    let t = m ? 0 : e,
      n = g.get(t) ?? Jl();
    return (g.set(t, n), n);
  }
  function v(e, t, n, r) {
    if (c) {
      let e = n.at(-1);
      ((e == null || e.targetIndex + e.count !== t) &&
        ((e = { targetIndex: t, originalOffset: r.length, count: 0 }),
        n.push(e)),
        e.count++);
    }
    r.push(e);
  }
  Il({
    diff: e,
    diffStyle: `both`,
    startingLine: i,
    totalLines: a,
    expandedHunks: !c || h,
    collapsedContextThreshold: s,
    callback: ({ hunkIndex: t, additionLine: n, deletionLine: r, type: i }) => {
      let a = _(t),
        o = n == null ? r.splitLineIndex : n.splitLineIndex;
      (i === `change` &&
        n != null &&
        r != null &&
        ql({
          additionLine: e.additionLines[n.lineIndex],
          deletionLine: e.deletionLines[r.lineIndex],
          deletionLineIndex: a.deletionContent.length,
          additionLineIndex: a.additionContent.length,
          deletionDecorations: a.deletionDecorations,
          additionDecorations: a.additionDecorations,
          lineDiffType: d,
          maxLineDiffLength: p,
        }),
        r != null &&
          (v(
            e.deletionLines[r.lineIndex],
            r.lineIndex,
            a.deletionSegments,
            a.deletionContent,
          ),
          a.deletionInfo.push({
            type: i === `change` ? `change-deletion` : i,
            lineNumber: r.lineNumber,
            altLineNumber: i === `change` ? void 0 : (n.lineNumber ?? void 0),
            lineIndex: `${r.unifiedLineIndex},${o}`,
          })),
        n != null &&
          (v(
            e.additionLines[n.lineIndex],
            n.lineIndex,
            a.additionSegments,
            a.additionContent,
          ),
          a.additionInfo.push({
            type: i === `change` ? `change-addition` : i,
            lineNumber: n.lineNumber,
            altLineNumber: i === `change` ? void 0 : (r.lineNumber ?? void 0),
            lineIndex: `${n.unifiedLineIndex},${o}`,
          })));
    },
  });
  for (let i of g.values()) {
    if (i.deletionContent.length === 0 && i.additionContent.length === 0)
      continue;
    let a = { name: e.prevName ?? e.name, contents: i.deletionContent.value },
      o = { name: e.name, contents: i.additionContent.value },
      { deletionLines: s, additionLines: c } = Yl({
        deletionFile: a,
        deletionInfo: i.deletionInfo,
        deletionDecorations: i.deletionDecorations,
        additionFile: o,
        additionInfo: i.additionInfo,
        additionDecorations: i.additionDecorations,
        highlighter: t,
        options: n,
        languageOverride: r ? `text` : e.lang,
      });
    if (m) {
      ((f.deletionLines = s), (f.additionLines = c));
      continue;
    }
    if (i.deletionSegments.length > 0)
      for (let e of i.deletionSegments)
        for (let t = 0; t < e.count; t++)
          f.deletionLines[e.targetIndex + t] = s[e.originalOffset + t];
    else pl(f.deletionLines, s);
    if (i.additionSegments.length > 0)
      for (let e of i.additionSegments)
        for (let t = 0; t < e.count; t++)
          f.additionLines[e.targetIndex + t] = c[e.originalOffset + t];
    else pl(f.additionLines, c);
  }
  return { code: f, themeStyles: u, baseThemeType: l };
}
function ql({
  deletionLine: e,
  additionLine: t,
  deletionLineIndex: n,
  additionLineIndex: r,
  deletionDecorations: i,
  additionDecorations: a,
  lineDiffType: o,
  maxLineDiffLength: s,
}) {
  if (
    e == null ||
    t == null ||
    o === `none` ||
    ((e = ml(e)), (t = ml(t)), e.length > s || t.length > s)
  )
    return;
  let c = o === `char` ? Sc(e, t) : zc(e, t),
    l = [],
    u = [],
    d = o === `word-alt`,
    f = c.at(-1);
  for (let e of c) {
    let t = e === f;
    !e.added && !e.removed
      ? (Wl({ item: e, arr: l, enableJoin: d, isNeutral: !0, isLastItem: t }),
        Wl({ item: e, arr: u, enableJoin: d, isNeutral: !0, isLastItem: t }))
      : e.removed
        ? Wl({ item: e, arr: l, enableJoin: d, isLastItem: t })
        : Wl({ item: e, arr: u, enableJoin: d, isLastItem: t });
  }
  let p = 0;
  for (let e of l)
    (e[0] === 1 &&
      i.push(Ul({ line: n, spanStart: p, spanLength: e[1].length })),
      (p += e[1].length));
  p = 0;
  for (let e of u)
    (e[0] === 1 &&
      a.push(Ul({ line: r, spanStart: p, spanLength: e[1].length })),
      (p += e[1].length));
}
function Jl() {
  return {
    deletionContent: {
      push(e) {
        ((this.value += e), this.length++);
      },
      value: ``,
      length: 0,
    },
    additionContent: {
      push(e) {
        ((this.value += e), this.length++);
      },
      value: ``,
      length: 0,
    },
    deletionInfo: [],
    additionInfo: [],
    deletionDecorations: [],
    additionDecorations: [],
    deletionSegments: [],
    additionSegments: [],
  };
}
function Yl({
  deletionFile: e,
  additionFile: t,
  deletionInfo: n,
  additionInfo: r,
  highlighter: i,
  deletionDecorations: a,
  additionDecorations: o,
  languageOverride: s,
  options: { theme: c, ...l },
}) {
  let u = s ?? dl(e.name),
    d = s ?? dl(t.name),
    { state: f, transformers: p } = Tl(l.useTokenTransformer),
    m =
      typeof c == `string`
        ? {
            ...l,
            lang: `text`,
            theme: c,
            transformers: p,
            decorations: void 0,
            defaultColor: !1,
            cssVariablePrefix: $(`token`),
            tokenizeTimeLimit: 0,
          }
        : {
            ...l,
            lang: `text`,
            themes: c,
            transformers: p,
            decorations: void 0,
            defaultColor: !1,
            cssVariablePrefix: $(`token`),
            tokenizeTimeLimit: 0,
          };
  return {
    deletionLines:
      e.contents === ``
        ? []
        : ((m.lang = u),
          (f.lineInfo = n),
          (m.decorations = a),
          Al(i.codeToHast(ml(e.contents), m))),
    additionLines:
      t.contents === ``
        ? []
        : ((m.lang = d),
          (m.decorations = o),
          (f.lineInfo = r),
          Al(i.codeToHast(ml(t.contents), m))),
  };
}
function Xl(e) {
  let t = [0],
    n = e.indexOf(`\r`),
    r = e.indexOf(`
`),
    i = 0,
    a = 0;
  for (; n !== -1 || r !== -1; ) {
    let o;
    if (
      (n !== -1 && (r === -1 || n < r)
        ? r === n + 1
          ? ((o = r + 1),
            (n = e.indexOf(`\r`, o)),
            (r = e.indexOf(
              `
`,
              o,
            )))
          : ((o = n + 1), (n = e.indexOf(`\r`, o)))
        : ((o = r + 1),
          (r = e.indexOf(
            `
`,
            o,
          ))),
      t.push(o),
      ++a === 4)
    ) {
      if (o - i <= 40) {
        for (let n = o; n < e.length; n++) {
          let r = e.charCodeAt(n);
          (r === 10 || r === 13) &&
            (r === 13 && n + 1 < e.length && e.charCodeAt(n + 1) === 10 && n++,
            t.push(n + 1));
        }
        return t;
      }
      ((i = o), (a = 0));
    }
  }
  return t;
}
function Zl(e) {
  let t = Xl(e);
  return Array.from({ length: t.length }, (n, r) => {
    let i = t[r],
      a = t[r + 1] ?? e.length;
    return e.slice(i, a);
  });
}
const Ql = { forcePlainText: !1 };
function $l(
  e,
  t,
  { theme: n, tokenizeMaxLineLength: r, useTokenTransformer: i },
  { forcePlainText: a, startingLine: o, totalLines: s, lines: c } = Ql,
) {
  a ? ((o ??= 0), (s ??= 1 / 0)) : ((o = 0), (s = 1 / 0));
  let l = o > 0 || s < 1 / 0,
    { state: u, transformers: d } = Tl(i),
    f = a ? `text` : (e.lang ?? dl(e.name)),
    p = typeof n == `string` ? t.getTheme(n).type : void 0,
    m = Ol({ theme: n, highlighter: t });
  u.lineInfo = (e) => ({
    type: `context`,
    lineIndex: e - 1 + o,
    lineNumber: e + o,
  });
  let h =
      typeof n == `string`
        ? {
            lang: f,
            theme: n,
            transformers: d,
            defaultColor: !1,
            cssVariablePrefix: $(`token`),
            tokenizeMaxLineLength: r,
            tokenizeTimeLimit: 0,
          }
        : {
            lang: f,
            themes: n,
            transformers: d,
            defaultColor: !1,
            cssVariablePrefix: $(`token`),
            tokenizeMaxLineLength: r,
            tokenizeTimeLimit: 0,
          },
    g = Al(t.codeToHast(eu(l ? tu(c ?? Zl(e.contents), o, s) : e.contents), h)),
    _ = l ? Array(o) : g;
  return (l && pl(_, g), { code: _, themeStyles: m, baseThemeType: p });
}
function eu(e) {
  return e.replace(
    /\r(?!\n)/g,
    `
`,
  );
}
function tu(e, t, n) {
  if (e.length === 0) return ``;
  let r = Math.min(t + n, e.length);
  return e.slice(t, r).join(``);
}
let nu,
  ru = {
    theme: nl,
    useTokenTransformer: !1,
    tokenizeMaxLineLength: 1e3,
    lineDiffType: `word-alt`,
    maxLineDiffLength: 1e3,
  };
const iu = /(?:)/;
(self.addEventListener(`error`, (e) => {
  console.error(`[Shiki Worker] Unhandled error:`, e.error);
}),
  self.addEventListener(`message`, (e) => {
    au(e.data);
  }));
async function au(e) {
  try {
    switch (e.type) {
      case `initialize`:
        await ou(e);
        break;
      case `set-render-options`:
        await su(e);
        break;
      case `file`:
        await cu(e);
        break;
      case `diff`:
        await lu(e);
        break;
      default:
        throw Error(`Unknown request type: ${e.type}`);
    }
  } catch (t) {
    (console.error(`Worker error:`, t), mu(e.id, t));
  } finally {
    iu.exec(``);
  }
}
async function ou({
  id: e,
  renderOptions: t,
  preferredHighlighter: n,
  resolvedThemes: r,
  resolvedLanguages: i,
  customExtensionsVersion: a,
  customExtensionMap: o,
}) {
  let s = uu(n);
  (`then` in s && (s = await s),
    du({ customExtensionsVersion: a, customExtensionMap: o }),
    cl(r, s),
    i != null && al(i, s),
    (ru = t),
    postMessage({
      type: `success`,
      id: e,
      requestType: `initialize`,
      sentAt: Date.now(),
    }));
}
async function su({ id: e, renderOptions: t, resolvedThemes: n }) {
  let r = uu();
  (`then` in r && (r = await r),
    cl(n, r),
    (ru = t),
    postMessage({
      type: `success`,
      id: e,
      requestType: `set-render-options`,
      sentAt: Date.now(),
    }));
}
async function cu({
  id: e,
  file: t,
  resolvedLanguages: n,
  customExtensionsVersion: r,
  customExtensionMap: i,
}) {
  let a = uu();
  (`then` in a && (a = await a),
    du({ customExtensionsVersion: r, customExtensionMap: i }),
    n != null && al(n, a));
  let o = {
    theme: ru.theme,
    useTokenTransformer: ru.useTokenTransformer,
    tokenizeMaxLineLength: ru.tokenizeMaxLineLength,
  };
  fu(e, $l(t, a, o), o);
}
async function lu({
  id: e,
  diff: t,
  resolvedLanguages: n,
  customExtensionsVersion: r,
  customExtensionMap: i,
}) {
  let a = uu();
  (`then` in a && (a = await a),
    du({ customExtensionsVersion: r, customExtensionMap: i }),
    n != null && al(n, a),
    pu(e, Kl(t, a, ru), ru));
}
function uu(e = `shiki-js`) {
  return (
    (nu ??= Pi({
      themes: [],
      langs: [],
      engine: e === `shiki-wasm` ? hc(import(`./wasm-12d145e3c759.js`)) : Ks(),
    })),
    nu
  );
}
function du({ customExtensionsVersion: e, customExtensionMap: t }) {
  if (e != null || t != null) {
    if (e == null || t == null)
      throw Error(
        `Worker request must include both customExtensionsVersion and customExtensionMap`,
      );
    fl(e, t);
  }
}
function fu(e, t, n) {
  postMessage({
    type: `success`,
    requestType: `file`,
    id: e,
    result: t,
    options: n,
    sentAt: Date.now(),
  });
}
function pu(e, t, n) {
  postMessage({
    type: `success`,
    requestType: `diff`,
    id: e,
    result: t,
    options: n,
    sentAt: Date.now(),
  });
}
function mu(e, t) {
  let n = {
    type: `error`,
    id: e,
    error: t instanceof Error ? t.message : String(t),
    stack: t instanceof Error ? t.stack : void 0,
  };
  postMessage(n);
}
//# sourceMappingURL=worker-1315d491af6d.js.map
