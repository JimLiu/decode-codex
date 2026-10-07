import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  A as t,
  B as n,
  F as r,
  J as i,
  M as a,
  N as o,
  R as s,
  T as c,
  U as l,
  V as u,
  Z as d,
  at as f,
  ct as p,
  dt as m,
  ft as h,
  ht as g,
  it as _,
  j as v,
  lt as y,
  mt as b,
  nt as x,
  ot as ee,
  pt as S,
  ut as te,
  vt as ne,
  w as re,
  yt as ie,
} from "./dist-83074df72a1b.js";
function C(e) {
  let t = Object.keys(e).join(``),
    n = /\w/.test(t);
  return (
    n && (t = t.replace(/\w/g, ``)),
    `[${n ? `\\w` : ``}${t.replace(/[^\w\s]/g, `\\$&`)}]`
  );
}
function ae(e) {
  let t = Object.create(null),
    n = Object.create(null);
  for (let { label: r } of e) {
    t[r[0]] = !0;
    for (let e = 1; e < r.length; e++) n[r[e]] = !0;
  }
  let r = C(t) + C(n) + `*$`;
  return [RegExp(`^` + r), new RegExp(r)];
}
function w(e) {
  let t = e.map((e) => (typeof e == `string` ? { label: e } : e)),
    [n, r] = t.every((e) => /^\w+$/.test(e.label)) ? [/\w*$/, /\w+$/] : ae(t);
  return (e) => {
    let i = e.matchBefore(r);
    return i || e.explicit
      ? { from: i ? i.from : e.pos, options: t, validFor: n }
      : null;
  };
}
function oe(e, n) {
  return (r) => {
    for (let n = t(r.state).resolveInner(r.pos, -1); n; n = n.parent) {
      if (e.indexOf(n.name) > -1) return null;
      if (n.type.isTop) break;
    }
    return n(r);
  };
}
function T(e) {
  return e.selection.main.from;
}
function E(e, t) {
  let { source: n } = e,
    r = t && n[0] != `^`,
    i = n[n.length - 1] != `$`;
  return !r && !i
    ? e
    : RegExp(
        `${r ? `^` : ``}(?:${n})${i ? `$` : ``}`,
        e.flags ?? (e.ignoreCase ? `i` : ``),
      );
}
function se(e, t, n, r) {
  let { main: i } = e.selection,
    a = n - i.from,
    o = r - i.from;
  return {
    ...e.changeByRange((s) => {
      if (
        s != i &&
        n != r &&
        e.sliceDoc(s.from + a, s.from + o) != e.sliceDoc(n, r)
      )
        return { range: s };
      let c = e.toText(t);
      return {
        changes: {
          from: s.from + a,
          to: r == i.from ? s.to : s.from + o,
          insert: c,
        },
        range: x.cursor(s.from + a + c.length),
      };
    }),
    scrollIntoView: !0,
    userEvent: `input.complete`,
  };
}
function ce(e) {
  if (!Array.isArray(e)) return e;
  let t = F.get(e);
  return (t || F.set(e, (t = w(e))), t);
}
function le(e, t) {
  return e ? (t ? e + ` ` + t : e) : t;
}
function ue(e, t, n, r, i, o) {
  let s = e.textDirection == a.RTL,
    c = s,
    l = !1,
    u = `top`,
    d,
    f,
    p = t.left - i.left,
    m = i.right - t.right,
    h = r.right - r.left,
    g = r.bottom - r.top;
  if (
    (c && p < Math.min(h, m) ? (c = !1) : !c && m < Math.min(h, p) && (c = !0),
    h <= (c ? p : m))
  )
    ((d = Math.max(i.top, Math.min(n.top, i.bottom - g)) - t.top),
      (f = Math.min(400, c ? p : m)));
  else {
    ((l = !0), (f = Math.min(400, (s ? t.right : i.right - t.left) - 30)));
    let e = i.bottom - t.bottom;
    e >= g || e > t.top
      ? (d = n.bottom - t.top)
      : ((u = `bottom`), (d = t.bottom - n.top));
  }
  let _ = (t.bottom - t.top) / o.offsetHeight,
    v = (t.right - t.left) / o.offsetWidth;
  return {
    style: `${u}: ${d / _}px; max-width: ${f / v}px`,
    class:
      `cm-completionInfo-` +
      (l ? (s ? `left-narrow` : `right-narrow`) : c ? `left` : `right`),
  };
}
function de(e) {
  let t = e.addToOptions.slice();
  return (
    e.icons &&
      t.push({
        render(e) {
          let t = document.createElement(`div`);
          return (
            t.classList.add(`cm-completionIcon`),
            e.type &&
              t.classList.add(
                ...e.type.split(/\s+/g).map((e) => `cm-completionIcon-` + e),
              ),
            t.setAttribute(`aria-hidden`, `true`),
            t
          );
        },
        position: 20,
      }),
    t.push(
      {
        render(e, t, n, r) {
          let i = document.createElement(`span`);
          i.className = `cm-completionLabel`;
          let a = e.displayLabel || e.label,
            o = 0;
          for (let e = 0; e < r.length; ) {
            let t = r[e++],
              n = r[e++];
            t > o && i.appendChild(document.createTextNode(a.slice(o, t)));
            let s = i.appendChild(document.createElement(`span`));
            (s.appendChild(document.createTextNode(a.slice(t, n))),
              (s.className = `cm-completionMatchedText`),
              (o = n));
          }
          return (
            o < a.length && i.appendChild(document.createTextNode(a.slice(o))),
            i
          );
        },
        position: 50,
      },
      {
        render(e) {
          if (!e.detail) return null;
          let t = document.createElement(`span`);
          return (
            (t.className = `cm-completionDetail`),
            (t.textContent = e.detail),
            t
          );
        },
        position: 80,
      },
    ),
    t.sort((e, t) => e.position - t.position).map((e) => e.render)
  );
}
function D(e, t, n) {
  if (e <= n) return { from: 0, to: e };
  if ((t < 0 && (t = 0), t <= e >> 1)) {
    let e = Math.floor(t / n);
    return { from: e * n, to: (e + 1) * n };
  }
  let r = Math.ceil((e - t) / n);
  return { from: e - r * n, to: e - (r - 1) * n };
}
function fe(e, t) {
  return (n) => new H(n, e, t);
}
function pe(e, t) {
  let n = e.getBoundingClientRect(),
    r = t.getBoundingClientRect(),
    i = n.height / e.offsetHeight;
  r.top < n.top
    ? (e.scrollTop -= (n.top - r.top) / i)
    : r.bottom > n.bottom && (e.scrollTop += (r.bottom - n.bottom) / i);
}
function me(e) {
  return (
    (e.boost || 0) * 100 + (e.apply ? 10 : 0) + (e.info ? 5 : 0) + +!!e.type
  );
}
function he(e, t) {
  let n = [],
    r = null,
    i = null,
    a = (e) => {
      n.push(e);
      let { section: t } = e.completion;
      if (t) {
        r ||= [];
        let e = typeof t == `string` ? t : t.name;
        r.some((t) => t.name == e) ||
          r.push(typeof t == `string` ? { name: e } : t);
      }
    },
    o = t.facet(B);
  for (let r of e)
    if (r.hasResult()) {
      let e = r.result.getMatch;
      if (r.result.filter === !1)
        for (let t of r.result.options)
          a(new N(t, r.source, e ? e(t) : [], 1e9 - n.length));
      else {
        let n = t.sliceDoc(r.from, r.to),
          s,
          c = o.filterStrict ? new z(n) : new R(n);
        for (let t of r.result.options)
          if ((s = c.match(t.label))) {
            let n = t.displayLabel ? (e ? e(t, s.matched) : []) : s.matched,
              o = s.score + (t.boost || 0);
            if (
              (a(new N(t, r.source, n, o)),
              typeof t.section == `object` && t.section.rank === `dynamic`)
            ) {
              let { name: e } = t.section;
              ((i ||= Object.create(null)), (i[e] = Math.max(o, i[e] || -1e9)));
            }
          }
      }
    }
  if (r) {
    let e = Object.create(null),
      t = 0,
      a = (e, t) =>
        (e.rank === `dynamic` && t.rank === `dynamic`
          ? i[t.name] - i[e.name]
          : 0) ||
        (typeof e.rank == `number` ? e.rank : 1e9) -
          (typeof t.rank == `number` ? t.rank : 1e9) ||
        (e.name < t.name ? -1 : 1);
    for (let n of r.sort(a)) ((t -= 1e5), (e[n.name] = t));
    for (let t of n) {
      let { section: n } = t.completion;
      n && (t.score += e[typeof n == `string` ? n : n.name]);
    }
  }
  let s = [],
    c = null,
    l = o.compareCompletions;
  for (let e of n.sort(
    (e, t) => t.score - e.score || l(e.completion, t.completion),
  )) {
    let t = e.completion;
    (!c ||
    c.label != t.label ||
    c.detail != t.detail ||
    (c.type != null && t.type != null && c.type != t.type) ||
    c.apply != t.apply ||
    c.boost != t.boost
      ? s.push(e)
      : me(e.completion) > me(c) && (s[s.length - 1] = e),
      (c = e.completion));
  }
  return s;
}
function ge(e, t) {
  if (e == t) return !0;
  for (let n = 0, r = 0; ; ) {
    for (; n < e.length && !e[n].hasResult(); ) n++;
    for (; r < t.length && !t[r].hasResult(); ) r++;
    let i = n == e.length,
      a = r == t.length;
    if (i || a) return i == a;
    if (e[n++].result != t[r++].result) return !1;
  }
}
function _e(e, t) {
  let n = {
    "aria-autocomplete": `list`,
    "aria-haspopup": `listbox`,
    "aria-controls": e,
  };
  return (t > -1 && (n[`aria-activedescendant`] = e + `-` + t), n);
}
function ve(e, t) {
  if (e.isUserEvent(`input.complete`)) {
    let n = e.annotation(P);
    if (n && t.activateOnCompletion(n)) return 12;
  }
  let n = e.isUserEvent(`input.type`);
  return n && t.activateOnTyping
    ? 5
    : n
      ? 1
      : e.isUserEvent(`delete.backward`)
        ? 2
        : e.selection
          ? 8
          : e.docChanged
            ? 16
            : 0;
}
function ye(e, t, n, r) {
  if (!e) return !1;
  let i = t.sliceDoc(n, r);
  return typeof e == `function` ? e(i, n, r, t) : E(e, !0).test(i);
}
function O(e, t) {
  let n = t.completion.apply || t.completion.label,
    r = e.state.field(G).active.find((e) => e.source == t.source);
  return (
    r instanceof De &&
    (typeof n == `string`
      ? e.dispatch({
          ...se(e.state, n, r.from, r.to),
          annotations: P.of(t.completion),
        })
      : n(e, t.completion, r.from, r.to),
    !0)
  );
}
function k(e, t = `option`) {
  return (n) => {
    let r = n.state.field(G, !1);
    if (
      !r ||
      !r.open ||
      r.open.disabled ||
      Date.now() - r.open.timestamp < n.state.facet(B).interactionDelay
    )
      return !1;
    let i = 1,
      a;
    t == `page` &&
      (a = s(n, r.open.tooltip)) &&
      (i = Math.max(
        2,
        Math.floor(
          a.dom.offsetHeight / a.dom.querySelector(`li`).offsetHeight,
        ) - 1,
      ));
    let { length: o } = r.open.options,
      c =
        r.open.selected > -1
          ? r.open.selected + i * (e ? 1 : -1)
          : e
            ? 0
            : o - 1;
    return (
      c < 0
        ? (c = t == `page` ? 0 : o - 1)
        : c >= o && (c = t == `page` ? o - 1 : 0),
      n.dispatch({ effects: V.of(c) }),
      !0
    );
  };
}
function A(e, t) {
  return x.create(
    e.filter((e) => e.field == t).map((e) => x.range(e.from, e.to)),
  );
}
function be(e) {
  let t = Pe.parse(e);
  return (e, n, r, i) => {
    let { text: a, ranges: o } = t.instantiate(e.state, r),
      { main: s } = e.state.selection,
      c = {
        changes: { from: r, to: i == s.from ? s.to : i, insert: m.of(a) },
        scrollIntoView: !0,
        annotations: n ? [P.of(n), h.userEvent.of(`input.complete`)] : void 0,
      };
    if ((o.length && (c.selection = A(o, 0)), o.some((e) => e.field > 0))) {
      let t = new q(o, 0),
        n = (c.effects = [J.of(t)]);
      e.state.field(Y, !1) === void 0 &&
        n.push(y.appendConfig.of([Y, Ve, He, je]));
    }
    e.dispatch(e.state.update(c));
  };
}
function j(e) {
  return ({ state: t, dispatch: n }) => {
    let r = t.field(Y, !1);
    if (!r || (e < 0 && r.active == 0)) return !1;
    let i = r.active + e,
      a = e > 0 && !r.ranges.some((t) => t.field == i + e);
    return (
      n(
        t.update({
          selection: A(r.ranges, i),
          effects: J.of(a ? null : new q(r.ranges, i)),
          scrollIntoView: !0,
        }),
      ),
      !0
    );
  };
}
function xe(e, t) {
  return { ...t, apply: be(e) };
}
var M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  Se,
  Ce,
  we,
  Te,
  Ee,
  U,
  De,
  W,
  G,
  Oe,
  ke,
  K,
  Ae,
  je,
  Me,
  Ne,
  Pe,
  Fe,
  Ie,
  q,
  J,
  Le,
  Y,
  Re,
  ze,
  Be,
  X,
  Z,
  Ve,
  He,
  Q,
  Ue;
function $() {
  return ($ = e(() => {
    (ie(),
      n(),
      c(),
      (M = class {
        constructor(e, t, n, r) {
          ((this.state = e),
            (this.pos = t),
            (this.explicit = n),
            (this.view = r),
            (this.abortListeners = []),
            (this.abortOnDocChange = !1));
        }
        tokenBefore(e) {
          let n = t(this.state).resolveInner(this.pos, -1);
          for (; n && e.indexOf(n.name) < 0; ) n = n.parent;
          return n
            ? {
                from: n.from,
                to: this.pos,
                text: this.state.sliceDoc(n.from, this.pos),
                type: n.type,
              }
            : null;
        }
        matchBefore(e) {
          let t = this.state.doc.lineAt(this.pos),
            n = Math.max(t.from, this.pos - 250),
            r = t.text.slice(n - t.from, this.pos - t.from),
            i = r.search(E(e, !1));
          return i < 0 ? null : { from: n + i, to: this.pos, text: r.slice(i) };
        }
        get aborted() {
          return this.abortListeners == null;
        }
        addEventListener(e, t, n) {
          e == `abort` &&
            this.abortListeners &&
            (this.abortListeners.push(t),
            n && n.onDocChange && (this.abortOnDocChange = !0));
        }
      }),
      (N = class {
        constructor(e, t, n, r) {
          ((this.completion = e),
            (this.source = t),
            (this.match = n),
            (this.score = r));
        }
      }),
      (P = d.define()),
      (F = new WeakMap()),
      (I = y.define()),
      (L = y.define()),
      (R = class {
        constructor(e) {
          ((this.pattern = e),
            (this.chars = []),
            (this.folded = []),
            (this.any = []),
            (this.precise = []),
            (this.byWord = []),
            (this.score = 0),
            (this.matched = []));
          for (let t = 0; t < e.length; ) {
            let n = S(e, t),
              r = b(n);
            this.chars.push(n);
            let i = e.slice(t, t + r),
              a = i.toUpperCase();
            (this.folded.push(S(a == i ? i.toLowerCase() : a, 0)), (t += r));
          }
          this.astral = e.length != this.chars.length;
        }
        ret(e, t) {
          return ((this.score = e), (this.matched = t), this);
        }
        match(e) {
          if (this.pattern.length == 0) return this.ret(-100, []);
          if (e.length < this.pattern.length) return null;
          let { chars: t, folded: n, any: r, precise: i, byWord: a } = this;
          if (t.length == 1) {
            let r = S(e, 0),
              i = b(r),
              a = i == e.length ? 0 : -100;
            if (r != t[0]) {
              if (r == n[0]) a += -200;
              else return null;
            }
            return this.ret(a, [0, i]);
          }
          let o = e.indexOf(this.pattern);
          if (o == 0)
            return this.ret(e.length == this.pattern.length ? 0 : -100, [
              0,
              this.pattern.length,
            ]);
          let s = t.length,
            c = 0;
          if (o < 0) {
            for (let i = 0, a = Math.min(e.length, 200); i < a && c < s; ) {
              let a = S(e, i);
              ((a == t[c] || a == n[c]) && (r[c++] = i), (i += b(a)));
            }
            if (c < s) return null;
          }
          let l = 0,
            u = 0,
            d = !1,
            f = 0,
            p = -1,
            m = -1,
            h = /[a-z]/.test(e),
            g = !0;
          for (
            let r = 0, c = Math.min(e.length, 200), _ = 0;
            r < c && u < s;

          ) {
            let c = S(e, r);
            o < 0 &&
              (l < s && c == t[l] && (i[l++] = r),
              f < s &&
                (c == t[f] || c == n[f]
                  ? (f == 0 && (p = r), (m = r + 1), f++)
                  : (f = 0)));
            let v,
              y =
                c < 255
                  ? (c >= 48 && c <= 57) || (c >= 97 && c <= 122)
                    ? 2
                    : +(c >= 65 && c <= 90)
                  : (v = ne(c)) == v.toLowerCase()
                    ? v == v.toUpperCase()
                      ? 0
                      : 2
                    : 1;
            ((!r || (y == 1 && h) || (_ == 0 && y != 0)) &&
              (t[u] == c || (n[u] == c && (d = !0))
                ? (a[u++] = r)
                : a.length && (g = !1)),
              (_ = y),
              (r += b(c)));
          }
          return u == s && a[0] == 0 && g
            ? this.result(-100 + (d ? -200 : 0), a, e)
            : f == s && p == 0
              ? this.ret(-200 - e.length + (m == e.length ? 0 : -100), [0, m])
              : o > -1
                ? this.ret(-700 - e.length, [o, o + this.pattern.length])
                : f == s
                  ? this.ret(-900 - e.length, [p, m])
                  : u == s
                    ? this.result(
                        -100 + (d ? -200 : 0) + -700 + (g ? 0 : -1100),
                        a,
                        e,
                      )
                    : t.length == 2
                      ? null
                      : this.result((r[0] ? -700 : 0) + -200 + -1100, r, e);
        }
        result(e, t, n) {
          let r = [],
            i = 0;
          for (let e of t) {
            let t = e + (this.astral ? b(S(n, e)) : 1);
            i && r[i - 1] == e ? (r[i - 1] = t) : ((r[i++] = e), (r[i++] = t));
          }
          return this.ret(e - n.length, r);
        }
      }),
      (z = class {
        constructor(e) {
          ((this.pattern = e),
            (this.matched = []),
            (this.score = 0),
            (this.folded = e.toLowerCase()));
        }
        match(e) {
          if (e.length < this.pattern.length) return null;
          let t = e.slice(0, this.pattern.length),
            n =
              t == this.pattern
                ? 0
                : t.toLowerCase() == this.folded
                  ? -200
                  : null;
          return n == null
            ? null
            : ((this.matched = [0, t.length]),
              (this.score = n + (e.length == this.pattern.length ? 0 : -100)),
              this);
        }
      }),
      (B = _.define({
        combine(e) {
          return g(
            e,
            {
              activateOnTyping: !0,
              activateOnCompletion: () => !1,
              activateOnTypingDelay: 100,
              selectOnOpen: !0,
              override: null,
              closeOnBlur: !0,
              maxRenderedOptions: 100,
              defaultKeymap: !0,
              tooltipClass: () => ``,
              optionClass: () => ``,
              aboveCursor: !1,
              icons: !0,
              addToOptions: [],
              positionInfo: ue,
              filterStrict: !1,
              compareCompletions: (e, t) =>
                (e.sortText || e.label).localeCompare(t.sortText || t.label),
              interactionDelay: 75,
              updateSyncTime: 100,
            },
            {
              defaultKeymap: (e, t) => e && t,
              closeOnBlur: (e, t) => e && t,
              icons: (e, t) => e && t,
              tooltipClass: (e, t) => (n) => le(e(n), t(n)),
              optionClass: (e, t) => (n) => le(e(n), t(n)),
              addToOptions: (e, t) => e.concat(t),
              filterStrict: (e, t) => e || t,
            },
          );
        },
      })),
      (V = y.define()),
      (H = class {
        constructor(e, t, n) {
          ((this.view = e),
            (this.stateField = t),
            (this.applyCompletion = n),
            (this.info = null),
            (this.infoDestroy = null),
            (this.placeInfoReq = {
              read: () => this.measureInfo(),
              write: (e) => this.placeInfo(e),
              key: this,
            }),
            (this.space = null),
            (this.currentClass = ``));
          let r = e.state.field(t),
            { options: i, selected: a } = r.open,
            o = e.state.facet(B);
          ((this.optionContent = de(o)),
            (this.optionClass = o.optionClass),
            (this.tooltipClass = o.tooltipClass),
            (this.range = D(i.length, a, o.maxRenderedOptions)),
            (this.dom = document.createElement(`div`)),
            (this.dom.className = `cm-tooltip-autocomplete`),
            this.updateTooltipClass(e.state),
            this.dom.addEventListener(`mousedown`, (n) => {
              let { options: r } = e.state.field(t).open;
              for (let t = n.target, i; t && t != this.dom; t = t.parentNode)
                if (
                  t.nodeName == `LI` &&
                  (i = /-(\d+)$/.exec(t.id)) &&
                  +i[1] < r.length
                ) {
                  (this.applyCompletion(e, r[+i[1]]), n.preventDefault());
                  return;
                }
              if (n.target == this.list) {
                let t =
                  this.list.classList.contains(
                    `cm-completionListIncompleteTop`,
                  ) &&
                  n.clientY < this.list.firstChild.getBoundingClientRect().top
                    ? this.range.from - 1
                    : this.list.classList.contains(
                          `cm-completionListIncompleteBottom`,
                        ) &&
                        n.clientY >
                          this.list.lastChild.getBoundingClientRect().bottom
                      ? this.range.to
                      : null;
                t != null &&
                  (e.dispatch({ effects: V.of(t) }), n.preventDefault());
              }
            }),
            this.dom.addEventListener(`focusout`, (t) => {
              let n = e.state.field(this.stateField, !1);
              n &&
                n.tooltip &&
                e.state.facet(B).closeOnBlur &&
                t.relatedTarget != e.contentDOM &&
                e.dispatch({ effects: L.of(null) });
            }),
            this.showOptions(i, r.id));
        }
        mount() {
          this.updateSel();
        }
        showOptions(e, t) {
          (this.list && this.list.remove(),
            (this.list = this.dom.appendChild(
              this.createListBox(e, t, this.range),
            )),
            this.list.addEventListener(`scroll`, () => {
              this.info && this.view.requestMeasure(this.placeInfoReq);
            }));
        }
        update(e) {
          let t = e.state.field(this.stateField),
            n = e.startState.field(this.stateField);
          if ((this.updateTooltipClass(e.state), t != n)) {
            let { options: r, selected: i, disabled: a } = t.open;
            ((!n.open || n.open.options != r) &&
              ((this.range = D(
                r.length,
                i,
                e.state.facet(B).maxRenderedOptions,
              )),
              this.showOptions(r, t.id)),
              this.updateSel(),
              a != n.open?.disabled &&
                this.dom.classList.toggle(
                  `cm-tooltip-autocomplete-disabled`,
                  !!a,
                ));
          }
        }
        updateTooltipClass(e) {
          let t = this.tooltipClass(e);
          if (t != this.currentClass) {
            for (let e of this.currentClass.split(` `))
              e && this.dom.classList.remove(e);
            for (let e of t.split(` `)) e && this.dom.classList.add(e);
            this.currentClass = t;
          }
        }
        positioned(e) {
          ((this.space = e),
            this.info && this.view.requestMeasure(this.placeInfoReq));
        }
        updateSel() {
          let e = this.view.state.field(this.stateField),
            t = e.open;
          ((t.selected > -1 && t.selected < this.range.from) ||
            t.selected >= this.range.to) &&
            ((this.range = D(
              t.options.length,
              t.selected,
              this.view.state.facet(B).maxRenderedOptions,
            )),
            this.showOptions(t.options, e.id));
          let n = this.updateSelectedOption(t.selected);
          if (n) {
            this.destroyInfo();
            let { completion: r } = t.options[t.selected],
              { info: i } = r;
            if (!i) return;
            let a = typeof i == `string` ? document.createTextNode(i) : i(r);
            if (!a) return;
            `then` in a
              ? a
                  .then((t) => {
                    t &&
                      this.view.state.field(this.stateField, !1) == e &&
                      this.addInfoPane(t, r);
                  })
                  .catch((e) => l(this.view.state, e, `completion info`))
              : (this.addInfoPane(a, r),
                n.setAttribute(`aria-describedby`, this.info.id));
          }
        }
        addInfoPane(e, t) {
          this.destroyInfo();
          let n = (this.info = document.createElement(`div`));
          if (
            ((n.className = `cm-tooltip cm-completionInfo`),
            (n.id =
              `cm-completionInfo-` +
              Math.floor(Math.random() * 65535).toString(16)),
            e.nodeType != null)
          )
            (n.appendChild(e), (this.infoDestroy = null));
          else {
            let { dom: t, destroy: r } = e;
            (n.appendChild(t), (this.infoDestroy = r || null));
          }
          (this.dom.appendChild(n),
            this.view.requestMeasure(this.placeInfoReq));
        }
        updateSelectedOption(e) {
          let t = null;
          for (
            let n = this.list.firstChild, r = this.range.from;
            n;
            n = n.nextSibling, r++
          )
            n.nodeName != `LI` || !n.id
              ? r--
              : r == e
                ? n.hasAttribute(`aria-selected`) ||
                  (n.setAttribute(`aria-selected`, `true`), (t = n))
                : n.hasAttribute(`aria-selected`) &&
                  (n.removeAttribute(`aria-selected`),
                  n.removeAttribute(`aria-describedby`));
          return (t && pe(this.list, t), t);
        }
        measureInfo() {
          let e = this.dom.querySelector(`[aria-selected]`);
          if (!e || !this.info) return null;
          let t = this.dom.getBoundingClientRect(),
            n = this.info.getBoundingClientRect(),
            r = e.getBoundingClientRect(),
            i = this.space;
          if (!i) {
            let e = this.dom.ownerDocument.documentElement;
            i = {
              left: 0,
              top: 0,
              right: e.clientWidth,
              bottom: e.clientHeight,
            };
          }
          return r.top > Math.min(i.bottom, t.bottom) - 10 ||
            r.bottom < Math.max(i.top, t.top) + 10
            ? null
            : this.view.state
                .facet(B)
                .positionInfo(this.view, t, r, n, i, this.dom);
        }
        placeInfo(e) {
          this.info &&
            (e
              ? (e.style && (this.info.style.cssText = e.style),
                (this.info.className =
                  `cm-tooltip cm-completionInfo ` + (e.class || ``)))
              : (this.info.style.cssText = `top: -1e6px`));
        }
        createListBox(e, t, n) {
          let r = document.createElement(`ul`);
          ((r.id = t),
            r.setAttribute(`role`, `listbox`),
            r.setAttribute(`aria-expanded`, `true`),
            r.setAttribute(`aria-label`, this.view.state.phrase(`Completions`)),
            r.addEventListener(`mousedown`, (e) => {
              e.target == r && e.preventDefault();
            }));
          let i = null;
          for (let a = n.from; a < n.to; a++) {
            let { completion: o, match: s } = e[a],
              { section: c } = o;
            if (c) {
              let e = typeof c == `string` ? c : c.name;
              if (e != i && (a > n.from || n.from == 0)) {
                if (((i = e), typeof c != `string` && c.header))
                  r.appendChild(c.header(c));
                else {
                  let t = r.appendChild(
                    document.createElement(`completion-section`),
                  );
                  t.textContent = e;
                }
              }
            }
            let l = r.appendChild(document.createElement(`li`));
            ((l.id = t + `-` + a), l.setAttribute(`role`, `option`));
            let u = this.optionClass(o);
            u && (l.className = u);
            for (let e of this.optionContent) {
              let t = e(o, this.view.state, this.view, s);
              t && l.appendChild(t);
            }
          }
          return (
            n.from && r.classList.add(`cm-completionListIncompleteTop`),
            n.to < e.length &&
              r.classList.add(`cm-completionListIncompleteBottom`),
            r
          );
        }
        destroyInfo() {
          this.info &&=
            (this.infoDestroy && this.infoDestroy(), this.info.remove(), null);
        }
        destroy() {
          this.destroyInfo();
        }
      }),
      (Se = class e {
        constructor(e, t, n, r, i, a) {
          ((this.options = e),
            (this.attrs = t),
            (this.tooltip = n),
            (this.timestamp = r),
            (this.selected = i),
            (this.disabled = a));
        }
        setSelected(t, n) {
          return t == this.selected || t >= this.options.length
            ? this
            : new e(
                this.options,
                _e(n, t),
                this.tooltip,
                this.timestamp,
                t,
                this.disabled,
              );
        }
        static build(t, n, r, i, a, o) {
          if (i && !o && t.some((e) => e.isPending)) return i.setDisabled();
          let s = he(t, n);
          if (!s.length)
            return i && t.some((e) => e.isPending) ? i.setDisabled() : null;
          let c = n.facet(B).selectOnOpen ? 0 : -1;
          if (i && i.selected != c && i.selected != -1) {
            let e = i.options[i.selected].completion;
            for (let t = 0; t < s.length; t++)
              if (s[t].completion == e) {
                c = t;
                break;
              }
          }
          return new e(
            s,
            _e(r, c),
            {
              pos: t.reduce(
                (e, t) => (t.hasResult() ? Math.min(e, t.from) : e),
                1e8,
              ),
              create: Oe,
              above: a.aboveCursor,
            },
            i ? i.timestamp : Date.now(),
            c,
            !1,
          );
        }
        map(t) {
          return new e(
            this.options,
            this.attrs,
            { ...this.tooltip, pos: t.mapPos(this.tooltip.pos) },
            this.timestamp,
            this.selected,
            this.disabled,
          );
        }
        setDisabled() {
          return new e(
            this.options,
            this.attrs,
            this.tooltip,
            this.timestamp,
            this.selected,
            !0,
          );
        }
      }),
      (Ce = class e {
        constructor(e, t, n) {
          ((this.active = e), (this.id = t), (this.open = n));
        }
        static start() {
          return new e(
            Ee,
            `cm-ac-` + Math.floor(Math.random() * 2e6).toString(36),
            null,
          );
        }
        update(t) {
          let { state: n } = t,
            r = n.facet(B),
            i = (
              r.override || n.languageDataAt(`autocomplete`, T(n)).map(ce)
            ).map((e) =>
              (
                this.active.find((t) => t.source == e) ||
                new U(e, +!!this.active.some((e) => e.state != 0))
              ).update(t, r),
            );
          i.length == this.active.length &&
            i.every((e, t) => e == this.active[t]) &&
            (i = this.active);
          let a = this.open,
            o = t.effects.some((e) => e.is(W));
          (a && t.docChanged && (a = a.map(t.changes)),
            t.selection ||
            i.some(
              (e) => e.hasResult() && t.changes.touchesRange(e.from, e.to),
            ) ||
            !ge(i, this.active) ||
            o
              ? (a = Se.build(i, n, this.id, a, r, o))
              : a && a.disabled && !i.some((e) => e.isPending) && (a = null),
            !a &&
              i.every((e) => !e.isPending) &&
              i.some((e) => e.hasResult()) &&
              (i = i.map((e) => (e.hasResult() ? new U(e.source, 0) : e))));
          for (let e of t.effects)
            e.is(V) && (a &&= a.setSelected(e.value, this.id));
          return i == this.active && a == this.open
            ? this
            : new e(i, this.id, a);
        }
        get tooltip() {
          return this.open ? this.open.tooltip : null;
        }
        get attrs() {
          return this.open ? this.open.attrs : this.active.length ? we : Te;
        }
      }),
      (we = { "aria-autocomplete": `list` }),
      (Te = {}),
      (Ee = []),
      (U = class e {
        constructor(e, t, n = !1) {
          ((this.source = e), (this.state = t), (this.explicit = n));
        }
        hasResult() {
          return !1;
        }
        get isPending() {
          return this.state == 1;
        }
        update(t, n) {
          let r = ve(t, n),
            i = this;
          ((r & 8 || (r & 16 && this.touches(t))) && (i = new e(i.source, 0)),
            r & 4 && i.state == 0 && (i = new e(this.source, 1)),
            (i = i.updateFor(t, r)));
          for (let n of t.effects)
            if (n.is(I)) i = new e(i.source, 1, n.value);
            else if (n.is(L)) i = new e(i.source, 0);
            else if (n.is(W))
              for (let e of n.value) e.source == i.source && (i = e);
          return i;
        }
        updateFor(e, t) {
          return this.map(e.changes);
        }
        map(e) {
          return this;
        }
        touches(e) {
          return e.changes.touchesRange(T(e.state));
        }
      }),
      (De = class e extends U {
        constructor(e, t, n, r, i, a) {
          (super(e, 3, t),
            (this.limit = n),
            (this.result = r),
            (this.from = i),
            (this.to = a));
        }
        hasResult() {
          return !0;
        }
        updateFor(t, n) {
          if (!(n & 3)) return this.map(t.changes);
          let r = this.result;
          r.map && !t.changes.empty && (r = r.map(r, t.changes));
          let i = t.changes.mapPos(this.from),
            a = t.changes.mapPos(this.to, 1),
            o = T(t.state);
          if (
            o > a ||
            !r ||
            (n & 2 && (T(t.startState) == this.from || o < this.limit))
          )
            return new U(this.source, n & 4 ? 1 : 0);
          let s = t.changes.mapPos(this.limit);
          return ye(r.validFor, t.state, i, a)
            ? new e(this.source, this.explicit, s, r, i, a)
            : r.update && (r = r.update(r, i, a, new M(t.state, o, !1)))
              ? new e(
                  this.source,
                  this.explicit,
                  s,
                  r,
                  r.from,
                  r.to ?? T(t.state),
                )
              : new U(this.source, 1, this.explicit);
        }
        map(t) {
          if (t.empty) return this;
          let n = this.result.map
            ? this.result.map(this.result, t)
            : this.result;
          return n
            ? new e(
                this.source,
                this.explicit,
                t.mapPos(this.limit),
                n,
                t.mapPos(this.from),
                t.mapPos(this.to, 1),
              )
            : new U(this.source, 0);
        }
        touches(e) {
          return e.changes.touchesRange(this.from, this.to);
        }
      }),
      (W = y.define({
        map(e, t) {
          return e.map((e) => e.map(t));
        },
      })),
      (G = te.define({
        create() {
          return Ce.start();
        },
        update(e, t) {
          return e.update(t);
        },
        provide: (e) => [
          i.from(e, (e) => e.tooltip),
          o.contentAttributes.from(e, (e) => e.attrs),
        ],
      })),
      (Oe = fe(G, O)),
      (ke = (e) => {
        let t = e.state.field(G, !1);
        return e.state.readOnly ||
          !t ||
          !t.open ||
          t.open.selected < 0 ||
          t.open.disabled ||
          Date.now() - t.open.timestamp < e.state.facet(B).interactionDelay
          ? !1
          : O(e, t.open.options[t.open.selected]);
      }),
      (K = (e) =>
        e.state.field(G, !1) ? (e.dispatch({ effects: I.of(!0) }), !0) : !1),
      (Ae = (e) => {
        let t = e.state.field(G, !1);
        return !t || !t.active.some((e) => e.state != 0)
          ? !1
          : (e.dispatch({ effects: L.of(null) }), !0);
      }),
      typeof navigator == `object` && navigator.platform,
      (je = o.baseTheme({
        ".cm-tooltip.cm-tooltip-autocomplete": {
          "& > ul": {
            fontFamily: `monospace`,
            whiteSpace: `nowrap`,
            overflow: `hidden auto`,
            maxWidth_fallback: `700px`,
            maxWidth: `min(700px, 95vw)`,
            minWidth: `250px`,
            maxHeight: `10em`,
            height: `100%`,
            listStyle: `none`,
            margin: 0,
            padding: 0,
            "& > li, & > completion-section": {
              padding: `1px 3px`,
              lineHeight: 1.2,
            },
            "& > li": {
              overflowX: `hidden`,
              textOverflow: `ellipsis`,
              cursor: `pointer`,
            },
            "& > completion-section": {
              display: `list-item`,
              borderBottom: `1px solid silver`,
              paddingLeft: `0.5em`,
              opacity: 0.7,
            },
          },
        },
        "&light .cm-tooltip-autocomplete ul li[aria-selected]": {
          background: `#17c`,
          color: `white`,
        },
        "&light .cm-tooltip-autocomplete-disabled ul li[aria-selected]": {
          background: `#777`,
        },
        "&dark .cm-tooltip-autocomplete ul li[aria-selected]": {
          background: `#347`,
          color: `white`,
        },
        "&dark .cm-tooltip-autocomplete-disabled ul li[aria-selected]": {
          background: `#444`,
        },
        ".cm-completionListIncompleteTop:before, .cm-completionListIncompleteBottom:after":
          {
            content: `"···"`,
            opacity: 0.5,
            display: `block`,
            textAlign: `center`,
            cursor: `pointer`,
          },
        ".cm-tooltip.cm-completionInfo": {
          position: `absolute`,
          padding: `3px 9px`,
          width: `max-content`,
          maxWidth: `400px`,
          boxSizing: `border-box`,
          whiteSpace: `pre-line`,
        },
        ".cm-completionInfo.cm-completionInfo-left": { right: `100%` },
        ".cm-completionInfo.cm-completionInfo-right": { left: `100%` },
        ".cm-completionInfo.cm-completionInfo-left-narrow": { right: `30px` },
        ".cm-completionInfo.cm-completionInfo-right-narrow": { left: `30px` },
        "&light .cm-snippetField": { backgroundColor: `#00000022` },
        "&dark .cm-snippetField": { backgroundColor: `#ffffff22` },
        ".cm-snippetFieldPosition": {
          verticalAlign: `text-top`,
          width: 0,
          height: `1.15em`,
          display: `inline-block`,
          margin: `0 -0.7px -.7em`,
          borderLeft: `1.4px dotted #888`,
        },
        ".cm-completionMatchedText": { textDecoration: `underline` },
        ".cm-completionDetail": { marginLeft: `0.5em`, fontStyle: `italic` },
        ".cm-completionIcon": {
          fontSize: `90%`,
          width: `.8em`,
          display: `inline-block`,
          textAlign: `center`,
          paddingRight: `.6em`,
          opacity: `0.6`,
          boxSizing: `content-box`,
        },
        ".cm-completionIcon-function, .cm-completionIcon-method": {
          "&:after": { content: `'ƒ'` },
        },
        ".cm-completionIcon-class": { "&:after": { content: `'○'` } },
        ".cm-completionIcon-interface": { "&:after": { content: `'◌'` } },
        ".cm-completionIcon-variable": { "&:after": { content: `'𝑥'` } },
        ".cm-completionIcon-constant": { "&:after": { content: `'𝐶'` } },
        ".cm-completionIcon-type": { "&:after": { content: `'𝑡'` } },
        ".cm-completionIcon-enum": { "&:after": { content: `'∪'` } },
        ".cm-completionIcon-property": { "&:after": { content: `'□'` } },
        ".cm-completionIcon-keyword": { "&:after": { content: `'🔑︎'` } },
        ".cm-completionIcon-namespace": { "&:after": { content: `'▢'` } },
        ".cm-completionIcon-text": {
          "&:after": {
            content: `'abc'`,
            fontSize: `50%`,
            verticalAlign: `middle`,
          },
        },
      })),
      (Me = class {
        constructor(e, t, n, r) {
          ((this.field = e), (this.line = t), (this.from = n), (this.to = r));
        }
      }),
      (Ne = class e {
        constructor(e, t, n) {
          ((this.field = e), (this.from = t), (this.to = n));
        }
        map(t) {
          let n = t.mapPos(this.from, -1, f.TrackDel),
            r = t.mapPos(this.to, 1, f.TrackDel);
          return n == null || r == null ? null : new e(this.field, n, r);
        }
      }),
      (Pe = class e {
        constructor(e, t) {
          ((this.lines = e), (this.fieldPositions = t));
        }
        instantiate(e, t) {
          let n = [],
            r = [t],
            i = e.doc.lineAt(t),
            a = /^\s*/.exec(i.text)[0];
          for (let i of this.lines) {
            if (n.length) {
              let n = a,
                o = /^\t*/.exec(i)[0].length;
              for (let t = 0; t < o; t++) n += e.facet(re);
              (r.push(t + n.length - o), (i = n + i.slice(o)));
            }
            (n.push(i), (t += i.length + 1));
          }
          return {
            text: n,
            ranges: this.fieldPositions.map(
              (e) => new Ne(e.field, r[e.line] + e.from, r[e.line] + e.to),
            ),
          };
        }
        static parse(t) {
          let n = [],
            r = [],
            i = [],
            a;
          for (let e of t.split(/\r\n?|\n/)) {
            for (
              ;
              (a = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(
                e,
              ));

            ) {
              let t = a[1] ? +a[1] : null,
                o = a[2] || a[3] || ``,
                s = -1;
              t === 0 && (t = 1e9);
              let c = o.replace(/\\[{}]/g, (e) => e[1]);
              for (let e = 0; e < n.length; e++)
                (t == null ? c && n[e].name == c : n[e].seq == t) && (s = e);
              if (s < 0) {
                let e = 0;
                for (
                  ;
                  e < n.length &&
                  (t == null || (n[e].seq != null && n[e].seq < t));

                )
                  e++;
                (n.splice(e, 0, { seq: t, name: c }), (s = e));
                for (let e of i) e.field >= s && e.field++;
              }
              for (let e of i)
                if (e.line == r.length && e.from > a.index) {
                  let t = a[2] ? 3 + (a[1] || ``).length : 2;
                  ((e.from -= t), (e.to -= t));
                }
              (i.push(new Me(s, r.length, a.index, a.index + c.length)),
                (e = e.slice(0, a.index) + o + e.slice(a.index + a[0].length)));
            }
            ((e = e.replace(/\\([{}])/g, (e, t, n) => {
              for (let e of i)
                e.line == r.length && e.from > n && (e.from--, e.to--);
              return t;
            })),
              r.push(e));
          }
          return new e(r, i);
        }
      }),
      (Fe = v.widget({
        widget: new (class extends r {
          toDOM() {
            let e = document.createElement(`span`);
            return ((e.className = `cm-snippetFieldPosition`), e);
          }
          ignoreEvent() {
            return !1;
          }
        })(),
      })),
      (Ie = v.mark({ class: `cm-snippetField` })),
      (q = class e {
        constructor(e, t) {
          ((this.ranges = e),
            (this.active = t),
            (this.deco = v.set(
              e.map((e) => (e.from == e.to ? Fe : Ie).range(e.from, e.to)),
              !0,
            )));
        }
        map(t) {
          let n = [];
          for (let e of this.ranges) {
            let r = e.map(t);
            if (!r) return null;
            n.push(r);
          }
          return new e(n, this.active);
        }
        selectionInsideField(e) {
          return e.ranges.every((e) =>
            this.ranges.some(
              (t) => t.field == this.active && t.from <= e.from && t.to >= e.to,
            ),
          );
        }
      }),
      (J = y.define({
        map(e, t) {
          return e && e.map(t);
        },
      })),
      (Le = y.define()),
      (Y = te.define({
        create() {
          return null;
        },
        update(e, t) {
          for (let n of t.effects) {
            if (n.is(J)) return n.value;
            if (n.is(Le) && e) return new q(e.ranges, n.value);
          }
          return (
            e && t.docChanged && (e = e.map(t.changes)),
            e &&
              t.selection &&
              !e.selectionInsideField(t.selection) &&
              (e = null),
            e
          );
        },
        provide: (e) => o.decorations.from(e, (e) => (e ? e.deco : v.none)),
      })),
      (Re = ({ state: e, dispatch: t }) =>
        e.field(Y, !1) ? (t(e.update({ effects: J.of(null) })), !0) : !1),
      (ze = j(1)),
      (Be = j(-1)),
      (X = [
        { key: `Tab`, run: ze, shift: Be },
        { key: `Escape`, run: Re },
      ]),
      (Z = _.define({
        combine(e) {
          return e.length ? e[0] : X;
        },
      })),
      (Ve = ee.highest(u.compute([Z], (e) => e.facet(Z)))),
      (He = o.domEventHandlers({
        mousedown(e, t) {
          let n = t.state.field(Y, !1),
            r;
          if (!n || (r = t.posAtCoords({ x: e.clientX, y: e.clientY })) == null)
            return !1;
          let i = n.ranges.find((e) => e.from <= r && e.to >= r);
          return !i || i.field == n.active
            ? !1
            : (t.dispatch({
                selection: A(n.ranges, i.field),
                effects: J.of(
                  n.ranges.some((e) => e.field > i.field)
                    ? new q(n.ranges, i.field)
                    : null,
                ),
                scrollIntoView: !0,
              }),
              !0);
        },
      })),
      (Q = new (class extends p {})()),
      (Q.startSide = 1),
      (Q.endSide = -1),
      typeof navigator == `object` && navigator.userAgent,
      (Ue = [
        { key: `Ctrl-Space`, run: K },
        { mac: "Alt-`", run: K },
        { mac: `Alt-i`, run: K },
        { key: `Escape`, run: Ae },
        { key: `ArrowDown`, run: k(!0) },
        { key: `ArrowUp`, run: k(!1) },
        { key: `PageDown`, run: k(!0, `page`) },
        { key: `PageUp`, run: k(!1, `page`) },
        { key: `Enter`, run: ke },
      ]));
  }))();
}
export { $ as a, oe as i, w as n, xe as o, Ue as r, M as t };
//# sourceMappingURL=dist-33bbf047d197.js.map
