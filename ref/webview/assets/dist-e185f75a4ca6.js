import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e, t) {
  return (
    (e[13] = 1),
    (e[14] = t >> 8),
    (e[15] = t & 255),
    (e[16] = t >> 8),
    (e[17] = t & 255),
    e
  );
}
function n() {
  let e = new Int32Array(256);
  for (let t = 0; t < 256; t++) {
    let n = t;
    for (let e = 0; e < 8; e++) n = n & 1 ? 3988292384 ^ (n >>> 1) : n >>> 1;
    e[t] = n;
  }
  return e;
}
function r(e) {
  let t = -1;
  M ||= n();
  for (let n = 0; n < e.length; n++) t = M[(t ^ e[n]) & 255] ^ (t >>> 8);
  return t ^ -1;
}
function i(e) {
  let t = e.length - 1;
  for (let n = t; n >= 4; n--)
    if (
      e[n - 4] === 9 &&
      e[n - 3] === O &&
      e[n - 2] === k &&
      e[n - 1] === A &&
      e[n] === j
    )
      return n - 3;
  return 0;
}
function a(e, t, n = !1) {
  let a = new Uint8Array(13);
  ((t *= 39.3701),
    (a[0] = O),
    (a[1] = k),
    (a[2] = A),
    (a[3] = j),
    (a[4] = t >>> 24),
    (a[5] = t >>> 16),
    (a[6] = t >>> 8),
    (a[7] = t & 255),
    (a[8] = a[4]),
    (a[9] = a[5]),
    (a[10] = a[6]),
    (a[11] = a[7]),
    (a[12] = 1));
  let o = r(a),
    s = new Uint8Array(4);
  if (
    ((s[0] = o >>> 24),
    (s[1] = o >>> 16),
    (s[2] = o >>> 8),
    (s[3] = o & 255),
    n)
  ) {
    let t = i(e);
    return (e.set(a, t), e.set(s, t + 13), e);
  }
  {
    let t = new Uint8Array(4);
    ((t[0] = 0), (t[1] = 0), (t[2] = 0), (t[3] = 9));
    let n = new Uint8Array(54);
    return (n.set(e, 0), n.set(t, 33), n.set(a, 37), n.set(s, 50), n);
  }
}
function o(e) {
  let t = e?.createElement?.(`canvas`);
  return (
    t && (t.height = t.width = 1),
    !!t &&
      `toDataURL` in t &&
      !!t.toDataURL(`image/webp`).includes(`image/webp`)
  );
}
function s(e, t) {
  if (e.match(/^[a-z]+:\/\//i)) return e;
  if (P && e.match(/^\/\//)) return window.location.protocol + e;
  if (e.match(/^[a-z]+:/i) || !P) return e;
  let n = c().implementation.createHTMLDocument(),
    r = n.createElement(`base`),
    i = n.createElement(`a`);
  return (
    n.head.appendChild(r),
    n.body.appendChild(i),
    t && (r.href = t),
    (i.href = e),
    i.href
  );
}
function c(e) {
  return (e && B(e) ? e?.ownerDocument : e) ?? window.document;
}
function l(e, t, n) {
  let r = c(n).createElementNS(q, `svg`);
  return (
    r.setAttributeNS(null, `width`, e.toString()),
    r.setAttributeNS(null, `height`, t.toString()),
    r.setAttributeNS(null, `viewBox`, `0 0 ${e} ${t}`),
    r
  );
}
function u(e, t) {
  let n = new XMLSerializer().serializeToString(e);
  return (
    t &&
      (n = n.replace(
        /[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,
        ``,
      )),
    `data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`
  );
}
async function d(e, t = `image/png`, n = 1) {
  try {
    return await new Promise((r, i) => {
      e.toBlob(
        (e) => {
          e ? r(e) : i(Error(`Blob is null`));
        },
        t,
        n,
      );
    });
  } catch (r) {
    if (Fe) return f(e.toDataURL(t, n));
    throw r;
  }
}
function f(e) {
  let [t, n] = e.split(`,`),
    r = t.match(/data:(.+);/)?.[1] ?? void 0,
    i = window.atob(n),
    a = i.length,
    o = new Uint8Array(a);
  for (let e = 0; e < a; e += 1) o[e] = i.charCodeAt(e);
  return new Blob([o], { type: r });
}
function p(e, t) {
  return new Promise((n, r) => {
    let i = new FileReader();
    ((i.onload = () => n(i.result)),
      (i.onerror = () => r(i.error)),
      (i.onabort = () => r(Error(`Failed read blob to ${t}`))),
      t === `dataUrl`
        ? i.readAsDataURL(e)
        : t === `arrayBuffer` && i.readAsArrayBuffer(e));
  });
}
function m(e, t) {
  let n = c(t).createElement(`img`);
  return ((n.decoding = `sync`), (n.loading = `eager`), (n.src = e), n);
}
function h(e, t) {
  return new Promise((n) => {
    let { timeout: r, ownerDocument: i, onError: a, onWarn: o } = t ?? {},
      s = typeof e == `string` ? m(e, c(i)) : e,
      l = null,
      u = null;
    function d() {
      (n(s), l && clearTimeout(l), u?.());
    }
    if ((r && (l = setTimeout(d, r)), G(s))) {
      let e = s.currentSrc || s.src;
      if (!e) return s.poster ? h(s.poster, t).then(n) : d();
      if (s.readyState >= 2) return d();
      let r = d,
        i = (t) => {
          (o?.(`Failed video load`, e, t), a?.(t), d());
        };
      ((u = () => {
        (s.removeEventListener(`loadeddata`, r),
          s.removeEventListener(`error`, i));
      }),
        s.addEventListener(`loadeddata`, r, { once: !0 }),
        s.addEventListener(`error`, i, { once: !0 }));
    } else {
      let e = H(s) ? s.href.baseVal : s.currentSrc || s.src;
      if (!e) return d();
      let t = async () => {
          if (W(s) && `decode` in s)
            try {
              await s.decode();
            } catch (t) {
              o?.(
                `Failed to decode image, trying to render anyway`,
                s.dataset.originalSrc || e,
                t,
              );
            }
          d();
        },
        n = (t) => {
          (o?.(`Failed image load`, s.dataset.originalSrc || e, t), d());
        };
      if (W(s) && s.complete) return t();
      ((u = () => {
        (s.removeEventListener(`load`, t), s.removeEventListener(`error`, n));
      }),
        s.addEventListener(`load`, t, { once: !0 }),
        s.addEventListener(`error`, n, { once: !0 }));
    }
  });
}
async function g(e, t) {
  U(e) &&
    (W(e) || G(e)
      ? await h(e, t)
      : await Promise.all(
          [`img`, `video`].flatMap((n) =>
            Array.from(e.querySelectorAll(n)).map((e) => h(e, t)),
          ),
        ));
}
function _(e) {
  return e
    ?.split(`,`)
    .map((e) => e.trim().replace(/"|'/g, ``).toLowerCase())
    .filter(Boolean);
}
function v(e) {
  let t = `${N}[#${Y}]`;
  return (
    Y++,
    {
      time: (n) => e && console.time(`${t} ${n}`),
      timeEnd: (n) => e && console.timeEnd(`${t} ${n}`),
      warn: (...t) => e && Xe(...t),
    }
  );
}
function y(e) {
  return { cache: e ? `no-cache` : `force-cache` };
}
async function b(e, t) {
  return Ie(e) ? e : ee(e, { ...t, autoDestruct: !0 });
}
async function ee(e, t) {
  let { scale: n = 1, workerUrl: r, workerNumber: i = 1 } = t || {},
    a = !!t?.debug,
    s = t?.features ?? !0,
    c = e.ownerDocument ?? (P ? window.document : void 0),
    l = e.ownerDocument?.defaultView ?? (P ? window : void 0),
    u = new Map(),
    d = {
      width: 0,
      height: 0,
      quality: 1,
      type: `image/png`,
      scale: n,
      backgroundColor: null,
      style: null,
      filter: null,
      maximumCanvasSize: 0,
      timeout: 3e4,
      progress: null,
      debug: a,
      fetch: {
        requestInit: y(t?.fetch?.bypassingCache),
        placeholderImage: `data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7`,
        bypassingCache: !1,
        ...t?.fetch,
      },
      fetchFn: null,
      font: {},
      drawImageInterval: 100,
      workerUrl: null,
      workerNumber: i,
      onCloneEachNode: null,
      onCloneNode: null,
      onEmbedNode: null,
      onCreateForeignObjectSvg: null,
      includeStyleProperties: null,
      autoDestruct: !1,
      ...t,
      __CONTEXT__: !0,
      log: v(a),
      node: e,
      ownerDocument: c,
      ownerWindow: l,
      dpi: n === 1 ? null : 96 * n,
      svgStyleElement: x(c),
      svgDefsElement: c?.createElementNS(q, `defs`),
      svgStyles: new Map(),
      defaultComputedStyles: new Map(),
      workers: [...Array.from({ length: Pe && r && i ? i : 0 })]
        .map(() => {
          try {
            let e = new Worker(r);
            return (
              (e.onmessage = async (e) => {
                let { url: t, result: n } = e.data;
                n
                  ? u.get(t)?.resolve?.(n)
                  : u
                      .get(t)
                      ?.reject?.(
                        Error(`Error receiving message from worker: ${t}`),
                      );
              }),
              (e.onmessageerror = (e) => {
                let { url: t } = e.data;
                u.get(t)?.reject?.(
                  Error(`Error receiving message from worker: ${t}`),
                );
              }),
              e
            );
          } catch (e) {
            return (d.log.warn(`Failed to new Worker`, e), null);
          }
        })
        .filter(Boolean),
      fontFamilies: new Map(),
      fontCssTexts: new Map(),
      acceptOfImage: `${[o(c) && `image/webp`, `image/svg+xml`, `image/*`, `*/*`].filter(Boolean).join(`,`)};q=0.8`,
      requests: u,
      drawImageCount: 0,
      tasks: [],
      features: s,
      isEnable: (e) =>
        e === `restoreScrollPosition`
          ? typeof s == `boolean`
            ? !1
            : (s[e] ?? !1)
          : typeof s == `boolean`
            ? s
            : (s[e] ?? !0),
      shadowRoots: [],
    };
  (d.log.time(`wait until load`),
    await g(e, { timeout: d.timeout, onWarn: d.log.warn }),
    d.log.timeEnd(`wait until load`));
  let { width: f, height: p } = te(e, d);
  return ((d.width = f), (d.height = p), d);
}
function x(e) {
  if (!e) return;
  let t = e.createElement(`style`),
    n = t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);
  return (t.appendChild(n), t);
}
function te(e, t) {
  let { width: n, height: r } = t;
  if (B(e) && (!n || !r)) {
    let t = e.getBoundingClientRect();
    ((n = n || t.width || Number(e.getAttribute(`width`)) || 0),
      (r = r || t.height || Number(e.getAttribute(`height`)) || 0));
  }
  return { width: n, height: r };
}
async function ne(e, t) {
  let { log: n, timeout: r, drawImageCount: i, drawImageInterval: a } = t;
  n.time(`image to canvas`);
  let o = await h(e, { timeout: r, onWarn: t.log.warn }),
    { canvas: s, context2d: c } = re(e.ownerDocument, t),
    l = () => {
      try {
        c?.drawImage(o, 0, 0, s.width, s.height);
      } catch (e) {
        t.log.warn(`Failed to drawImage`, e);
      }
    };
  if ((l(), t.isEnable(`fixSvgXmlDecode`)))
    for (let e = 0; e < i; e++)
      await new Promise((t) => {
        setTimeout(() => {
          (c?.clearRect(0, 0, s.width, s.height), l(), t());
        }, e + a);
      });
  return ((t.drawImageCount = 0), n.timeEnd(`image to canvas`), s);
}
function re(e, t) {
  let {
      width: n,
      height: r,
      scale: i,
      backgroundColor: a,
      maximumCanvasSize: o,
    } = t,
    s = e.createElement(`canvas`);
  ((s.width = Math.floor(n * i)),
    (s.height = Math.floor(r * i)),
    (s.style.width = `${n}px`),
    (s.style.height = `${r}px`),
    o &&
      (s.width > o || s.height > o) &&
      (s.width > o && s.height > o
        ? s.width > s.height
          ? ((s.height *= o / s.width), (s.width = o))
          : ((s.width *= o / s.height), (s.height = o))
        : s.width > o
          ? ((s.height *= o / s.width), (s.width = o))
          : ((s.width *= o / s.height), (s.height = o))));
  let c = s.getContext(`2d`);
  return (
    c && a && ((c.fillStyle = a), c.fillRect(0, 0, s.width, s.height)),
    { canvas: s, context2d: c }
  );
}
function ie(e, t) {
  if (e.ownerDocument)
    try {
      let t = e.toDataURL();
      if (t !== `data:,`) return m(t, e.ownerDocument);
    } catch (e) {
      t.log.warn(`Failed to clone canvas`, e);
    }
  let n = e.cloneNode(!1),
    r = e.getContext(`2d`),
    i = n.getContext(`2d`);
  try {
    return (
      r && i && i.putImageData(r.getImageData(0, 0, e.width, e.height), 0, 0),
      n
    );
  } catch (e) {
    t.log.warn(`Failed to clone canvas`, e);
  }
  return n;
}
function ae(e, t) {
  try {
    if (e?.contentDocument?.documentElement)
      return w(e.contentDocument.documentElement, t);
  } catch (e) {
    t.log.warn(`Failed to clone iframe`, e);
  }
  return e.cloneNode(!1);
}
function oe(e) {
  let t = e.cloneNode(!1);
  return (
    e.currentSrc &&
      e.currentSrc !== e.src &&
      ((t.src = e.currentSrc), (t.srcset = ``)),
    t.loading === `lazy` && (t.loading = `eager`),
    t
  );
}
async function se(e, t) {
  if (e.ownerDocument && !e.currentSrc && e.poster)
    return m(e.poster, e.ownerDocument);
  let n = e.cloneNode(!1);
  ((n.crossOrigin = `anonymous`),
    e.currentSrc && e.currentSrc !== e.src && (n.src = e.currentSrc));
  let r = n.ownerDocument;
  if (r) {
    let i = !0;
    if ((await h(n, { onError: () => (i = !1), onWarn: t.log.warn }), !i))
      return e.poster ? m(e.poster, e.ownerDocument) : n;
    ((n.currentTime = e.currentTime),
      await new Promise((e) => {
        n.addEventListener(`seeked`, e, { once: !0 });
      }));
    let a = r.createElement(`canvas`);
    ((a.width = e.offsetWidth), (a.height = e.offsetHeight));
    try {
      let e = a.getContext(`2d`);
      e && e.drawImage(n, 0, 0, a.width, a.height);
    } catch (r) {
      return (
        t.log.warn(`Failed to clone video`, r),
        e.poster ? m(e.poster, e.ownerDocument) : n
      );
    }
    return ie(a, t);
  }
  return n;
}
function ce(e, t) {
  return He(e)
    ? ie(e, t)
    : Ye(e)
      ? ae(e, t)
      : W(e)
        ? oe(e)
        : G(e)
          ? se(e, t)
          : e.cloneNode(!1);
}
function le(e) {
  let t = e.sandbox;
  if (!t) {
    let { ownerDocument: n } = e;
    try {
      n &&
        ((t = n.createElement(`iframe`)),
        (t.id = `__SANDBOX__${J()}`),
        (t.width = `0`),
        (t.height = `0`),
        (t.style.visibility = `hidden`),
        (t.style.position = `fixed`),
        n.body.appendChild(t),
        (t.srcdoc = `<!DOCTYPE html><meta charset="UTF-8"><title></title><body>`),
        (e.sandbox = t));
    } catch (t) {
      e.log.warn(`Failed to getSandBox`, t);
    }
  }
  return t;
}
function ue(e, t, n) {
  let { defaultComputedStyles: r } = n,
    i = e.nodeName.toLowerCase(),
    a = V(e) && i !== `svg`,
    o = a
      ? et.map((t) => [t, e.getAttribute(t)]).filter(([, e]) => e !== null)
      : [],
    s = [a && `svg`, i, o.map((e, t) => `${e}=${t}`).join(`,`), t]
      .filter(Boolean)
      .join(`:`);
  if (r.has(s)) return r.get(s);
  let c = le(n)?.contentWindow;
  if (!c) return new Map();
  let l = c?.document,
    u,
    d;
  (a
    ? ((u = l.createElementNS(q, `svg`)),
      (d = u.ownerDocument.createElementNS(u.namespaceURI, i)),
      o.forEach(([e, t]) => {
        d.setAttributeNS(null, e, t);
      }),
      u.appendChild(d))
    : (u = d = l.createElement(i)),
    (d.textContent = ` `),
    l.body.appendChild(u));
  let f = c.getComputedStyle(d, t),
    p = new Map();
  for (let e = f.length, t = 0; t < e; t++) {
    let e = f.item(t);
    $e.includes(e) || p.set(e, f.getPropertyValue(e));
  }
  return (l.body.removeChild(u), r.set(s, p), p);
}
function de(e, t, n) {
  let r = new Map(),
    i = [],
    a = new Map();
  if (n) for (let e of n) o(e);
  else for (let t = e.length, n = 0; n < t; n++) o(e.item(n));
  for (let e = i.length, t = 0; t < e; t++)
    a.get(i[t])?.forEach((e, t) => r.set(t, e));
  function o(n) {
    let o = e.getPropertyValue(n),
      s = e.getPropertyPriority(n),
      c = n.lastIndexOf(`-`),
      l = c > -1 ? n.substring(0, c) : void 0;
    if (l) {
      let e = a.get(l);
      (e || ((e = new Map()), a.set(l, e)), e.set(n, [o, s]));
    }
    (t.get(n) !== o || s) && (l ? i.push(l) : r.set(n, [o, s]));
  }
  return r;
}
function fe(e, t, n, r) {
  let {
      ownerWindow: i,
      includeStyleProperties: a,
      currentParentNodeStyle: o,
    } = r,
    s = t.style,
    c = i.getComputedStyle(e),
    l = ue(e, null, r);
  o?.forEach((e, t) => {
    l.delete(t);
  });
  let u = de(c, l, a);
  (u.delete(`transition-property`),
    u.delete(`all`),
    u.delete(`d`),
    u.delete(`content`),
    n &&
      (u.delete(`position`),
      u.delete(`margin-top`),
      u.delete(`margin-right`),
      u.delete(`margin-bottom`),
      u.delete(`margin-left`),
      u.delete(`margin-block-start`),
      u.delete(`margin-block-end`),
      u.delete(`margin-inline-start`),
      u.delete(`margin-inline-end`),
      u.set(`box-sizing`, [`border-box`, ``])),
    u.get(`background-clip`)?.[0] === `text` &&
      t.classList.add(`______background-clip--text`),
    I &&
      (u.has(`font-kerning`) || u.set(`font-kerning`, [`normal`, ``]),
      (u.get(`overflow-x`)?.[0] === `hidden` ||
        u.get(`overflow-y`)?.[0] === `hidden`) &&
        u.get(`text-overflow`)?.[0] === `ellipsis` &&
        e.scrollWidth === e.clientWidth &&
        u.set(`text-overflow`, [`clip`, ``])));
  for (let e = s.length, t = 0; t < e; t++) s.removeProperty(s.item(t));
  return (
    u.forEach(([e, t], n) => {
      s.setProperty(n, e, t);
    }),
    u
  );
}
function pe(e, t) {
  (Ue(e) || We(e) || qe(e)) && t.setAttribute(`value`, e.value);
}
function me(e, t, n, r, i) {
  let {
    ownerWindow: a,
    svgStyleElement: o,
    svgStyles: s,
    currentNodeStyle: c,
  } = r;
  if (!o || !a) return;
  function l(n) {
    let o = a.getComputedStyle(e, n),
      l = o.getPropertyValue(`content`);
    if (!l || l === `none`) return;
    (i?.(l), (l = l.replace(/(')|(")|(counter\(.+\))/g, ``)));
    let u = [J()],
      d = ue(e, n, r);
    c?.forEach((e, t) => {
      d.delete(t);
    });
    let f = de(o, d, r.includeStyleProperties);
    (f.delete(`content`),
      f.delete(`-webkit-locale`),
      f.get(`background-clip`)?.[0] === `text` &&
        t.classList.add(`______background-clip--text`));
    let p = [`content: '${l}';`];
    if (
      (f.forEach(([e, t], n) => {
        p.push(`${n}: ${e}${t ? ` !important` : ``};`);
      }),
      p.length === 1)
    )
      return;
    try {
      t.className = [t.className, ...u].join(` `);
    } catch (e) {
      r.log.warn(`Failed to copyPseudoClass`, e);
      return;
    }
    let m = p.join(`
  `),
      h = s.get(m);
    (h || ((h = []), s.set(m, h)), h.push(`.${u[0]}${n}`));
  }
  (tt.forEach(l), n && nt.forEach(l));
}
async function S(e, t, n, r, i) {
  if ((B(n) && (Ge(n) || Ke(n))) || (r.filter && !r.filter(n))) return;
  r.currentParentNodeStyle =
    X.has(t.nodeName) || X.has(n.nodeName) ? void 0 : r.currentNodeStyle;
  let a = await w(n, r, !1, i);
  (r.isEnable(`restoreScrollPosition`) && he(e, a), t.appendChild(a));
}
async function C(e, t, n, r) {
  let i = e.firstChild;
  B(e) &&
    e.shadowRoot &&
    ((i = e.shadowRoot?.firstChild), n.shadowRoots.push(e.shadowRoot));
  for (let a = i; a; a = a.nextSibling)
    if (!Be(a)) {
      if (B(a) && Je(a) && typeof a.assignedNodes == `function`) {
        let i = a.assignedNodes();
        for (let a = 0; a < i.length; a++) await S(e, t, i[a], n, r);
      } else await S(e, t, a, n, r);
    }
}
function he(e, t) {
  if (!U(e) || !U(t)) return;
  let { scrollTop: n, scrollLeft: r } = e;
  if (!n && !r) return;
  let { transform: i } = t.style,
    a = new DOMMatrix(i),
    { a: o, b: s, c, d: l } = a;
  ((a.a = 1),
    (a.b = 0),
    (a.c = 0),
    (a.d = 1),
    a.translateSelf(-r, -n),
    (a.a = o),
    (a.b = s),
    (a.c = c),
    (a.d = l),
    (t.style.transform = a.toString()));
}
function ge(e, t) {
  let { backgroundColor: n, width: r, height: i, style: a } = t,
    o = e.style;
  if (
    (n && o.setProperty(`background-color`, n, `important`),
    r && o.setProperty(`width`, `${r}px`, `important`),
    i && o.setProperty(`height`, `${i}px`, `important`),
    a)
  )
    for (let e in a) o[e] = a[e];
}
async function w(e, t, n = !1, r) {
  let {
    ownerDocument: i,
    ownerWindow: a,
    fontFamilies: o,
    onCloneEachNode: s,
  } = t;
  if (i && Ve(e))
    return (r && /\S/.test(e.data) && r(e.data), i.createTextNode(e.data));
  if (i && a && B(e) && (U(e) || V(e))) {
    let r = await ce(e, t);
    if (t.isEnable(`removeAbnormalAttributes`)) {
      let e = r.getAttributeNames();
      for (let t = e.length, n = 0; n < t; n++) {
        let t = e[n];
        rt.test(t) || r.removeAttribute(t);
      }
    }
    let i = (t.currentNodeStyle = fe(e, r, n, t));
    n && ge(r, t);
    let a = !1;
    if (t.isEnable(`copyScrollbar`)) {
      let t = [i.get(`overflow-x`)?.[0], i.get(`overflow-y`)?.[0]];
      a =
        t.includes(`scroll`) ||
        ((t.includes(`auto`) || t.includes(`overlay`)) &&
          (e.scrollHeight > e.clientHeight || e.scrollWidth > e.clientWidth));
    }
    let c = i.get(`text-transform`)?.[0],
      l = _(i.get(`font-family`)?.[0]),
      u = l
        ? (e) => {
            (c === `uppercase`
              ? (e = e.toUpperCase())
              : c === `lowercase`
                ? (e = e.toLowerCase())
                : c === `capitalize` &&
                  (e = e[0].toUpperCase() + e.substring(1)),
              l.forEach((t) => {
                let n = o.get(t);
                (n || o.set(t, (n = new Set())),
                  e.split(``).forEach((e) => n.add(e)));
              }));
          }
        : void 0;
    return (
      me(e, r, a, t, u),
      pe(e, r),
      G(e) || (await C(e, r, t, u)),
      await s?.(r),
      r
    );
  }
  let c = e.cloneNode(!1);
  return (await C(e, c, t), await s?.(c), c);
}
function _e(e) {
  if (
    ((e.ownerDocument = void 0),
    (e.ownerWindow = void 0),
    (e.svgStyleElement = void 0),
    (e.svgDefsElement = void 0),
    e.svgStyles.clear(),
    e.defaultComputedStyles.clear(),
    e.sandbox)
  ) {
    try {
      e.sandbox.remove();
    } catch (t) {
      e.log.warn(`Failed to destroyContext`, t);
    }
    e.sandbox = void 0;
  }
  ((e.workers = []),
    e.fontFamilies.clear(),
    e.fontCssTexts.clear(),
    e.requests.clear(),
    (e.tasks = []),
    (e.shadowRoots = []));
}
function ve(e) {
  let { url: t, timeout: n, responseType: r, ...i } = e,
    a = new AbortController(),
    o = n ? setTimeout(() => a.abort(), n) : void 0;
  return fetch(t, { signal: a.signal, ...i })
    .then((e) => {
      if (!e.ok) throw Error(`Failed fetch, not 2xx response`, { cause: e });
      switch (r) {
        case `arrayBuffer`:
          return e.arrayBuffer();
        case `dataUrl`:
          return e.blob().then(Ze);
        default:
          return e.text();
      }
    })
    .finally(() => clearTimeout(o));
}
function T(e, t) {
  let {
      url: n,
      requestType: r = `text`,
      responseType: i = `text`,
      imageDom: a,
    } = t,
    o = n,
    {
      timeout: s,
      acceptOfImage: c,
      requests: l,
      fetchFn: u,
      fetch: { requestInit: d, bypassingCache: f, placeholderImage: p },
      font: m,
      workers: h,
      fontFamilies: g,
    } = e;
  r === `image` && (L || R) && e.drawImageCount++;
  let _ = l.get(n);
  if (!_) {
    f &&
      f instanceof RegExp &&
      f.test(o) &&
      (o += (/\?/.test(o) ? `&` : `?`) + new Date().getTime());
    let t = r.startsWith(`font`) && m && m.minify,
      v = new Set();
    t &&
      r
        .split(`;`)[1]
        .split(`,`)
        .forEach((e) => {
          g.has(e) && g.get(e).forEach((e) => v.add(e));
        });
    let y = t && v.size,
      b = {
        url: o,
        timeout: s,
        responseType: y ? `arrayBuffer` : i,
        headers: r === `image` ? { accept: c } : void 0,
        ...d,
      };
    ((_ = { type: r, resolve: void 0, reject: void 0, response: null }),
      (_.response = (async () => {
        if (u && r === `image`) {
          let e = await u(n);
          if (e) return e;
        }
        return !L && n.startsWith(`http`) && h.length
          ? new Promise((e, t) => {
              (h[l.size & (h.length - 1)].postMessage({ rawUrl: n, ...b }),
                (_.resolve = e),
                (_.reject = t));
            })
          : ve(b);
      })().catch((t) => {
        if ((l.delete(n), r === `image` && p))
          return (
            e.log.warn(
              `Failed to fetch image base64, trying to use placeholder image`,
              o,
            ),
            typeof p == `string` ? p : p(a)
          );
        throw t;
      })),
      l.set(n, _));
  }
  return _.response;
}
async function ye(e, t, n, r) {
  if (!be(e)) return e;
  for (let [i, a] of xe(e, t))
    try {
      let t = await T(n, {
        url: a,
        requestType: r ? `image` : `text`,
        responseType: `dataUrl`,
      });
      e = e.replace(Se(i), `$1${t}$3`);
    } catch (e) {
      n.log.warn(`Failed to fetch css data url`, i, e);
    }
  return e;
}
function be(e) {
  return /url\((['"]?)([^'"]+?)\1\)/.test(e);
}
function xe(e, t) {
  let n = [];
  return (
    e.replace(Z, (e, r, i) => (n.push([i, s(i, t)]), e)),
    n.filter(([e]) => !K(e))
  );
}
function Se(e) {
  let t = e.replace(/([.*+?^${}()|\[\]\/\\])/g, `\\$1`);
  return RegExp(`(url\\(['"]?)(${t})(['"]?\\))`, `g`);
}
function Ce(e, t) {
  return it
    .map((n) => {
      let r = e.getPropertyValue(n);
      return !r || r === `none`
        ? null
        : ((L || R) && t.drawImageCount++,
          ye(r, null, t, !0).then((t) => {
            t && r !== t && e.setProperty(n, t, e.getPropertyPriority(n));
          }));
    })
    .filter(Boolean);
}
function we(e, t) {
  if (W(e)) {
    let n = e.currentSrc || e.src;
    if (!K(n))
      return [
        T(t, {
          url: n,
          imageDom: e,
          requestType: `image`,
          responseType: `dataUrl`,
        }).then((t) => {
          t &&
            ((e.srcset = ``), (e.dataset.originalSrc = n), (e.src = t || ``));
        }),
      ];
    (L || R) && t.drawImageCount++;
  } else if (V(e) && !K(e.href.baseVal)) {
    let n = e.href.baseVal;
    return [
      T(t, {
        url: n,
        imageDom: e,
        requestType: `image`,
        responseType: `dataUrl`,
      }).then((t) => {
        t && ((e.dataset.originalSrc = n), (e.href.baseVal = t || ``));
      }),
    ];
  }
  return [];
}
function Te(e, t) {
  let { ownerDocument: n, svgDefsElement: r } = t,
    i = e.getAttribute(`href`) ?? e.getAttribute(`xlink:href`);
  if (!i) return [];
  let [a, o] = i.split(`#`);
  if (o) {
    let i = `#${o}`,
      s = t.shadowRoots.reduce(
        (e, t) => e ?? t.querySelector(`svg ${i}`),
        n?.querySelector(`svg ${i}`),
      );
    if ((a && e.setAttribute(`href`, i), r?.querySelector(i))) return [];
    if (s) return (r?.appendChild(s.cloneNode(!0)), []);
    if (a)
      return [
        T(t, { url: a, responseType: `text` }).then((e) => {
          r?.insertAdjacentHTML(`beforeend`, e);
        }),
      ];
  }
  return [];
}
function Ee(e, t) {
  let { tasks: n } = t;
  (B(e) &&
    ((W(e) || H(e)) && n.push(...we(e, t)), ze(e) && n.push(...Te(e, t))),
    U(e) && n.push(...Ce(e.style, t)),
    e.childNodes.forEach((e) => {
      Ee(e, t);
    }));
}
async function De(e, t) {
  let {
    ownerDocument: n,
    svgStyleElement: r,
    fontFamilies: i,
    fontCssTexts: a,
    tasks: o,
    font: c,
  } = t;
  if (n && r && i.size) {
    if (c && c.cssText) {
      let e = E(c.cssText, t);
      r.appendChild(
        n.createTextNode(`${e}
`),
      );
    } else {
      let e = Array.from(n.styleSheets).filter((e) => {
          try {
            return `cssRules` in e && !!e.cssRules.length;
          } catch (n) {
            return (
              t.log.warn(`Error while reading CSS rules from ${e.href}`, n),
              !1
            );
          }
        }),
        c = n.implementation.createHTMLDocument(``),
        l = c.createElement(`style`);
      c.head.appendChild(l);
      let u = l.sheet;
      (await Promise.all(
        e.flatMap((e) =>
          Array.from(e.cssRules).map(async (e) => {
            if (Re(e)) {
              let n = e.href,
                r = ``;
              try {
                r = await T(t, {
                  url: n,
                  requestType: `text`,
                  responseType: `text`,
                });
              } catch (e) {
                t.log.warn(`Error fetch remote css import from ${n}`, e);
              }
              let i = r.replace(Z, (e, t, r) => e.replace(r, s(r, n)));
              for (let e of Oe(i))
                try {
                  u.insertRule(e, u.cssRules.length);
                } catch (n) {
                  t.log.warn(`Error inserting rule from remote css import`, {
                    rule: e,
                    error: n,
                  });
                }
            }
          }),
        ),
      ),
        u.cssRules.length && e.push(u));
      let d = [];
      (e.forEach((e) => {
        D(e.cssRules, d);
      }),
        d
          .filter(
            (e) =>
              Le(e) &&
              be(e.style.getPropertyValue(`src`)) &&
              _(e.style.getPropertyValue(`font-family`))?.some((e) => i.has(e)),
          )
          .forEach((e) => {
            let i = e,
              s = a.get(i.cssText);
            s
              ? r.appendChild(
                  n.createTextNode(`${s}
`),
                )
              : o.push(
                  ye(
                    i.cssText,
                    i.parentStyleSheet ? i.parentStyleSheet.href : null,
                    t,
                  ).then((e) => {
                    ((e = E(e, t)),
                      a.set(i.cssText, e),
                      r.appendChild(
                        n.createTextNode(`${e}
`),
                      ));
                  }),
                );
          }));
    }
  }
}
function Oe(e) {
  if (e == null) return [];
  let t = [],
    n = e.replace(at, ``);
  for (;;) {
    let e = Q.exec(n);
    if (!e) break;
    t.push(e[0]);
  }
  n = n.replace(Q, ``);
  let r = /@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,
    i = RegExp(
      `((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})`,
      `gi`,
    );
  for (;;) {
    let e = r.exec(n);
    if (e) i.lastIndex = r.lastIndex;
    else if (((e = i.exec(n)), e)) r.lastIndex = i.lastIndex;
    else break;
    t.push(e[0]);
  }
  return t;
}
function E(e, t) {
  let { font: n } = t,
    r = n ? n?.preferredFormat : void 0;
  return r
    ? e.replace(st, (e) => {
        for (;;) {
          let [t, , n] = ot.exec(e) || [];
          if (!n) return ``;
          if (n === r) return `src: ${t};`;
        }
      })
    : e;
}
function D(e, t = []) {
  for (let n of Array.from(e))
    z(n)
      ? t.push(...D(n.cssRules))
      : `cssRules` in n
        ? D(n.cssRules, t)
        : t.push(n);
  return t;
}
function ke(e) {
  return ct.test(e.innerHTML);
}
async function Ae(e, t) {
  let n = await b(e, t);
  if (B(n.node) && V(n.node) && !ke(n.node)) return n.node;
  let {
    ownerDocument: r,
    log: i,
    tasks: a,
    svgStyleElement: o,
    svgDefsElement: s,
    svgStyles: c,
    font: l,
    progress: u,
    autoDestruct: d,
    onCloneNode: f,
    onEmbedNode: p,
    onCreateForeignObjectSvg: m,
  } = n;
  i.time(`clone node`);
  let h = await w(n.node, n, !0);
  if (o && r) {
    let e = ``;
    (c.forEach((t, n) => {
      e += `${t.join(`,
`)} {
  ${n}
}
`;
    }),
      o.appendChild(r.createTextNode(e)));
  }
  (i.timeEnd(`clone node`),
    await f?.(h),
    l !== !1 &&
      B(h) &&
      (i.time(`embed web font`), await De(h, n), i.timeEnd(`embed web font`)),
    i.time(`embed node`),
    Ee(h, n));
  let g = a.length,
    _ = 0,
    v = async () => {
      for (;;) {
        let e = a.pop();
        if (!e) break;
        try {
          await e;
        } catch (e) {
          n.log.warn(`Failed to run task`, e);
        }
        u?.(++_, g);
      }
    };
  (u?.(_, g),
    await Promise.all([...Array.from({ length: 4 })].map(v)),
    i.timeEnd(`embed node`),
    await p?.(h));
  let y = je(h, n);
  return (
    s && y.insertBefore(s, y.children[0]),
    o && y.insertBefore(o, y.children[0]),
    d && _e(n),
    await m?.(y),
    y
  );
}
function je(e, t) {
  let { width: n, height: r } = t,
    i = l(n, r, e.ownerDocument),
    a = i.ownerDocument.createElementNS(i.namespaceURI, `foreignObject`);
  return (
    a.setAttributeNS(null, `x`, `0%`),
    a.setAttributeNS(null, `y`, `0%`),
    a.setAttributeNS(null, `width`, `100%`),
    a.setAttributeNS(null, `height`, `100%`),
    a.append(e),
    i.appendChild(a),
    i
  );
}
async function Me(e, t) {
  let n = await b(e, t),
    r = await Ae(n),
    i = u(r, n.isEnable(`removeControlCharacter`));
  return (
    n.autoDestruct ||
      ((n.svgStyleElement = x(n.ownerDocument)),
      (n.svgDefsElement = n.ownerDocument?.createElementNS(q, `defs`)),
      n.svgStyles.clear()),
    await ne(m(i, r.ownerDocument), n)
  );
}
async function Ne(e, n) {
  let r = await b(e, n),
    { log: i, type: o, quality: s, dpi: c } = r,
    l = await Me(r);
  i.time(`canvas to blob`);
  let u = await d(l, o, s);
  if ([`image/png`, `image/jpeg`].includes(o) && c) {
    let e = await Qe(u.slice(0, 33)),
      n = new Uint8Array(e);
    return (
      o === `image/png` ? (n = a(n, c)) : o === `image/jpeg` && (n = t(n, c)),
      i.timeEnd(`canvas to blob`),
      new Blob([n, u.slice(33)], { type: o })
    );
  }
  return (i.timeEnd(`canvas to blob`), u);
}
var O,
  k,
  A,
  j,
  M,
  N,
  P,
  Pe,
  Fe,
  F,
  I,
  L,
  R,
  Ie,
  Le,
  Re,
  z,
  B,
  V,
  H,
  ze,
  U,
  Be,
  Ve,
  W,
  G,
  He,
  Ue,
  We,
  Ge,
  Ke,
  qe,
  Je,
  Ye,
  Xe,
  K,
  q,
  Ze,
  Qe,
  J,
  Y,
  $e,
  et,
  tt,
  nt,
  X,
  rt,
  Z,
  it,
  at,
  Q,
  ot,
  st,
  ct;
function $() {
  return ($ = e(() => {
    ((O = 112),
      (k = 72),
      (A = 89),
      (j = 115),
      (N = `[modern-screenshot]`),
      (P = typeof window < `u`),
      (Pe = P && `Worker` in window),
      (Fe = P && `atob` in window),
      P && `btoa` in window,
      (F = P ? window.navigator?.userAgent : ``),
      (I = F.includes(`Chrome`)),
      (L = F.includes(`AppleWebKit`) && !I),
      (R = F.includes(`Firefox`)),
      (Ie = (e) => e && `__CONTEXT__` in e),
      (Le = (e) => e.constructor.name === `CSSFontFaceRule`),
      (Re = (e) => e.constructor.name === `CSSImportRule`),
      (z = (e) => e.constructor.name === `CSSLayerBlockRule`),
      (B = (e) => e.nodeType === 1),
      (V = (e) => typeof e.className == `object`),
      (H = (e) => e.tagName === `image`),
      (ze = (e) => e.tagName === `use`),
      (U = (e) => B(e) && e.style !== void 0 && !V(e)),
      (Be = (e) => e.nodeType === 8),
      (Ve = (e) => e.nodeType === 3),
      (W = (e) => e.tagName === `IMG`),
      (G = (e) => e.tagName === `VIDEO`),
      (He = (e) => e.tagName === `CANVAS`),
      (Ue = (e) => e.tagName === `TEXTAREA`),
      (We = (e) => e.tagName === `INPUT`),
      (Ge = (e) => e.tagName === `STYLE`),
      (Ke = (e) => e.tagName === `SCRIPT`),
      (qe = (e) => e.tagName === `SELECT`),
      (Je = (e) => e.tagName === `SLOT`),
      (Ye = (e) => e.tagName === `IFRAME`),
      (Xe = (...e) => console.warn(N, ...e)),
      (K = (e) => e.startsWith(`data:`)),
      (q = `http://www.w3.org/2000/svg`),
      (Ze = (e) => p(e, `dataUrl`)),
      (Qe = (e) => p(e, `arrayBuffer`)),
      (J = (function () {
        let e = 0,
          t = () =>
            `0000${((Math.random() * 36 ** 4) << 0).toString(36)}`.slice(-4);
        return () => ((e += 1), `u${t()}${e}`);
      })()),
      (Y = 0),
      ($e = [`width`, `height`, `-webkit-text-fill-color`]),
      (et = [`stroke`, `fill`]),
      (tt = [`::before`, `::after`]),
      (nt = [
        `::-webkit-scrollbar`,
        `::-webkit-scrollbar-button`,
        `::-webkit-scrollbar-thumb`,
        `::-webkit-scrollbar-track`,
        `::-webkit-scrollbar-track-piece`,
        `::-webkit-scrollbar-corner`,
        `::-webkit-resizer`,
      ]),
      (X = new Set([`symbol`])),
      (rt = /^[\w-:]+$/),
      (Z = /url\((['"]?)([^'"]+?)\1\)/g),
      (it = [
        `background-image`,
        `border-image-source`,
        `-webkit-border-image`,
        `-webkit-mask-image`,
        `list-style-image`,
      ]),
      (at = /(\/\*[\s\S]*?\*\/)/g),
      (Q = /((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi),
      (ot = /url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g),
      (st = /src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g),
      (ct = /\bx?link:?href\s*=\s*["'](?!data:)[^"']+["']/i));
  }))();
}
$();
export { Ne as domToBlob };
//# sourceMappingURL=dist-e185f75a4ca6.js.map
