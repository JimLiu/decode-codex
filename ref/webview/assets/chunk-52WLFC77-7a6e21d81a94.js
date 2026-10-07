import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { t } from "./src-f675cd36b3cb.js";
import { n, o as r, t as i } from "./chunk-X3CZISLH-b6bb06b2b957.js";
import { n as a } from "./linear-51abf1a86c3b.js";
import { n as o } from "./line-5171f1d885cc.js";
import {
  i as s,
  m as c,
  n as l,
  o as u,
  r as d,
  v as f,
  y as p,
} from "./step-cc59eba019a7.js";
import { _ as m, d as h, u as g } from "./chunk-ICXQ74PX-2ec87746cbe8.js";
import { i as _, t as v } from "./catmullRom-b244076d0269.js";
import { n as y, r as ee } from "./monotone-68fb4f84bd88.js";
import { n as b, r as x } from "./chunk-Y2CYZVJY-24cce454fd91.js";
import {
  T as S,
  b as C,
  j as w,
  x as T,
} from "./chunk-WYO6CB5R-403bc397be3c.js";
import { n as te, r as E } from "./chunk-Q4XR5HBZ-83f39cb6da41.js";
import {
  a as ne,
  i as D,
  n as re,
  r as O,
  t as k,
} from "./chunk-7BUUIJ7U-e96b99f62157.js";
import { n as A, r as ie } from "./chunk-OGEWGWER-f5d2871a29ec.js";
import { a as j, n as M, r as ae } from "./chunk-C7G6YPKG-7a25e25c572e.js";
import { n as N, t as oe } from "./rough.esm-dc8b11ccd8a8.js";
import { i as P, r as F } from "./chunk-ZGVPDNZ5-e86d85444116.js";
function I(e, t) {
  S(T()) &&
    e &&
    ((e.style.width = t.length * 9 + `px`), (e.style.height = `12px`));
}
function L(e) {
  let t = [],
    n = [];
  for (let r = 1; r < e.length - 1; r++) {
    let i = e[r - 1],
      a = e[r],
      o = e[r + 1];
    ((i.x === a.x &&
      a.y === o.y &&
      Math.abs(a.x - o.x) > 5 &&
      Math.abs(a.y - i.y) > 5) ||
      (i.y === a.y &&
        a.x === o.x &&
        Math.abs(a.x - i.x) > 5 &&
        Math.abs(a.y - o.y) > 5)) &&
      (t.push(a), n.push(r));
  }
  return { cornerPoints: t, cornerPointPositions: n };
}
function se(e, t) {
  if (e.length < 2) return ``;
  let n = ``,
    r = e.length,
    i = 1e-5;
  for (let a = 0; a < r; a++) {
    let o = e[a],
      s = e[a - 1],
      c = e[a + 1];
    if (a === 0) n += `M${o.x},${o.y}`;
    else if (a === r - 1) n += `L${o.x},${o.y}`;
    else {
      let e = o.x - s.x,
        r = o.y - s.y,
        a = c.x - o.x,
        l = c.y - o.y,
        u = Math.hypot(e, r),
        d = Math.hypot(a, l);
      if (u < i || d < i) {
        n += `L${o.x},${o.y}`;
        continue;
      }
      let f = e / u,
        p = r / u,
        m = a / d,
        h = l / d,
        g = f * m + p * h,
        _ = Math.acos(Math.max(-1, Math.min(1, g)));
      if (_ < i || Math.abs(Math.PI - _) < i) {
        n += `L${o.x},${o.y}`;
        continue;
      }
      let v = Math.min(t / Math.sin(_ / 2), u / 2, d / 2),
        y = o.x - f * v,
        ee = o.y - p * v,
        b = o.x + m * v,
        x = o.y + h * v;
      ((n += `L${y},${ee}`), (n += `Q${o.x},${o.y} ${b},${x}`));
    }
  }
  return n;
}
function R(e, t) {
  if (!e || !t) return { angle: 0, deltaX: 0, deltaY: 0 };
  let n = t.x - e.x,
    r = t.y - e.y;
  return { angle: Math.atan2(r, n), deltaX: n, deltaY: r };
}
function z(e, t) {
  let n = e.map((e) => ({ ...e }));
  if (e.length >= 2 && D[t.arrowTypeStart]) {
    let r = D[t.arrowTypeStart],
      i = e[0],
      a = e[1],
      { angle: o } = R(i, a),
      s = r * Math.cos(o),
      c = r * Math.sin(o);
    ((n[0].x = i.x + s), (n[0].y = i.y + c));
  }
  let r = e.length;
  if (r >= 2 && D[t.arrowTypeEnd]) {
    let i = D[t.arrowTypeEnd],
      a = e[r - 1],
      o = e[r - 2],
      { angle: s } = R(o, a),
      c = i * Math.cos(s),
      l = i * Math.sin(s);
    ((n[r - 1].x = a.x - c), (n[r - 1].y = a.y - l));
  }
  return n;
}
var B, V, H, U, W, G, K, q, J, Y, X, ce, Z, le, Q, $, ue, de, fe, pe, me, he;
function ge() {
  return (ge = e(() => {
    (P(),
      M(),
      O(),
      ie(),
      E(),
      h(),
      w(),
      i(),
      x(),
      t(),
      N(),
      (B = b((e, t, n, r, i, a = !1, o) => {
        (t.arrowTypeStart && U(e, `start`, t.arrowTypeStart, n, r, i, a, o),
          t.arrowTypeEnd && U(e, `end`, t.arrowTypeEnd, n, r, i, a, o));
      }, `addEdgeMarkers`)),
      (V = {
        arrow_cross: { type: `cross`, fill: !1 },
        arrow_point: { type: `point`, fill: !0 },
        arrow_barb: { type: `barb`, fill: !0 },
        arrow_barb_neo: { type: `barb`, fill: !0 },
        arrow_circle: { type: `circle`, fill: !1 },
        aggregation: { type: `aggregation`, fill: !1 },
        extension: { type: `extension`, fill: !1 },
        composition: { type: `composition`, fill: !0 },
        dependency: { type: `dependency`, fill: !0 },
        lollipop: { type: `lollipop`, fill: !1 },
        only_one: { type: `onlyOne`, fill: !1 },
        zero_or_one: { type: `zeroOrOne`, fill: !1 },
        one_or_more: { type: `oneOrMore`, fill: !1 },
        zero_or_more: { type: `zeroOrMore`, fill: !1 },
        requirement_arrow: { type: `requirement_arrow`, fill: !1 },
        requirement_contains: { type: `requirement_contains`, fill: !1 },
      }),
      (H = [
        `cross`,
        `point`,
        `circle`,
        `lollipop`,
        `aggregation`,
        `extension`,
        `composition`,
        `dependency`,
        `barb`,
      ]),
      (U = b((e, t, r, i, a, o, s = !1, c) => {
        let l = V[r],
          u = l && H.includes(l.type);
        if (!l) {
          n.warn(`Unknown arrow type: ${r}`);
          return;
        }
        let d = `${a}_${o}-${l.type}${t === `start` ? `Start` : `End`}${s && u ? `-margin` : ``}`;
        if (c && c.trim() !== ``) {
          let n = `${d}_${c.replace(/[^\dA-Za-z]/g, `_`)}`;
          if (!document.getElementById(n)) {
            let e = document.getElementById(d);
            if (e) {
              let t = e.cloneNode(!0);
              ((t.id = n),
                t.querySelectorAll(`path, circle, line`).forEach((e) => {
                  (e.setAttribute(`stroke`, c),
                    l.fill && e.setAttribute(`fill`, c));
                }),
                e.parentNode?.appendChild(t));
            }
          }
          e.attr(`marker-${t}`, `url(${i}#${n})`);
        } else e.attr(`marker-${t}`, `url(${i}#${d})`);
      }, `addEdgeMarker`)),
      (W = b(
        (e) => (typeof e == `string` ? e : T()?.flowchart?.curve),
        `resolveEdgeCurveType`,
      )),
      (G = new Map()),
      (K = new Map()),
      (q = b(() => {
        (G.clear(), K.clear());
      }, `clear`)),
      (J = b(
        (e) =>
          e
            ? typeof e == `string`
              ? e
              : e.reduce((e, t) => e + `;` + t, ``)
            : ``,
        `getLabelStyles`,
      )),
      (Y = b(async (e, t) => {
        let i = T(),
          a = S(i),
          { labelStyles: o } = j(t);
        t.labelStyle = o;
        let s = e.insert(`g`).attr(`class`, `edgeLabel`),
          c = s.insert(`g`).attr(`class`, `label`).attr(`data-id`, t.id),
          l = t.labelType === `markdown`,
          u = await te(
            e,
            t.label,
            {
              style: J(t.labelStyle),
              useHtmlLabels: a,
              addSvgBackground: !0,
              isNode: !1,
              markdown: l,
              width: void 0,
            },
            i,
          );
        (c.node().appendChild(u), n.info(`abc82`, t, t.labelType));
        let d = u.getBBox(),
          f = d;
        if (a) {
          let e = u.children[0],
            t = r(u);
          ((d = e.getBoundingClientRect()),
            (f = d),
            t.attr(`width`, d.width),
            t.attr(`height`, d.height));
        } else {
          let e = r(u).select(`text`).node();
          e && typeof e.getBBox == `function` && (f = e.getBBox());
        }
        (c.attr(`transform`, k(f, a)),
          G.set(t.id, s),
          (t.width = d.width),
          (t.height = d.height));
        let p;
        if (t.startLabelLeft) {
          let n = e.insert(`g`).attr(`class`, `edgeTerminals`),
            i = n.insert(`g`).attr(`class`, `inner`),
            o = await F(i, t.startLabelLeft, J(t.labelStyle) || ``, !1, !1);
          p = o;
          let s = o.getBBox();
          if (a) {
            let e = o.children[0],
              t = r(o);
            ((s = e.getBoundingClientRect()),
              t.attr(`width`, s.width),
              t.attr(`height`, s.height));
          }
          (i.attr(`transform`, k(s, a)),
            K.get(t.id) || K.set(t.id, {}),
            (K.get(t.id).startLeft = n),
            I(p, t.startLabelLeft));
        }
        if (t.startLabelRight) {
          let n = e.insert(`g`).attr(`class`, `edgeTerminals`),
            i = n.insert(`g`).attr(`class`, `inner`),
            o = await F(i, t.startLabelRight, J(t.labelStyle) || ``, !1, !1);
          p = o;
          let s = o.getBBox();
          if (a) {
            let e = o.children[0],
              t = r(o);
            ((s = e.getBoundingClientRect()),
              t.attr(`width`, s.width),
              t.attr(`height`, s.height));
          }
          (i.attr(`transform`, k(s, a)),
            K.get(t.id) || K.set(t.id, {}),
            (K.get(t.id).startRight = n),
            I(p, t.startLabelRight));
        }
        if (t.endLabelLeft) {
          let n = e.insert(`g`).attr(`class`, `edgeTerminals`),
            i = n.insert(`g`).attr(`class`, `inner`),
            o = await F(n, t.endLabelLeft, J(t.labelStyle) || ``, !1, !1);
          p = o;
          let s = o.getBBox();
          if (a) {
            let e = o.children[0],
              t = r(o);
            ((s = e.getBoundingClientRect()),
              t.attr(`width`, s.width),
              t.attr(`height`, s.height));
          }
          (i.attr(`transform`, k(s, a)),
            K.get(t.id) || K.set(t.id, {}),
            (K.get(t.id).endLeft = n),
            I(p, t.endLabelLeft));
        }
        if (t.endLabelRight) {
          let n = e.insert(`g`).attr(`class`, `edgeTerminals`),
            i = n.insert(`g`).attr(`class`, `inner`),
            o = await F(n, t.endLabelRight, J(t.labelStyle) || ``, !1, !1);
          p = o;
          let s = o.getBBox();
          if (a) {
            let e = o.children[0],
              t = r(o);
            ((s = e.getBoundingClientRect()),
              t.attr(`width`, s.width),
              t.attr(`height`, s.height));
          }
          (i.attr(`transform`, k(s, a)),
            K.get(t.id) || K.set(t.id, {}),
            (K.get(t.id).endRight = n),
            I(p, t.endLabelRight));
        }
        return u;
      }, `insertEdgeLabel`)),
      b(I, `setTerminalWidth`),
      (X = b((e, t) => {
        n.debug(`Moving label abc88 `, e.id, e.label, G.get(e.id), t);
        let r = t.updatedPath ? t.updatedPath : t.originalPath,
          i = T(),
          { subGraphTitleTotalMargin: a } = A(i);
        if (e.label) {
          let i = G.get(e.id),
            o = e.x,
            s = e.y;
          if (r) {
            let i = m.calcLabelPosition(r);
            (n.debug(
              `Moving label ` + e.label + ` from (`,
              o,
              `,`,
              s,
              `) to (`,
              i.x,
              `,`,
              i.y,
              `) abc88`,
            ),
              t.updatedPath && ((o = i.x), (s = i.y)));
          }
          i.attr(`transform`, `translate(${o}, ${s + a / 2})`);
        }
        if (e.startLabelLeft) {
          let t = K.get(e.id).startLeft,
            n = e.x,
            i = e.y;
          if (r) {
            let t = m.calcTerminalLabelPosition(
              e.arrowTypeStart ? 10 : 0,
              `start_left`,
              r,
            );
            ((n = t.x), (i = t.y));
          }
          t.attr(`transform`, `translate(${n}, ${i})`);
        }
        if (e.startLabelRight) {
          let t = K.get(e.id).startRight,
            n = e.x,
            i = e.y;
          if (r) {
            let t = m.calcTerminalLabelPosition(
              e.arrowTypeStart ? 10 : 0,
              `start_right`,
              r,
            );
            ((n = t.x), (i = t.y));
          }
          t.attr(`transform`, `translate(${n}, ${i})`);
        }
        if (e.endLabelLeft) {
          let t = K.get(e.id).endLeft,
            n = e.x,
            i = e.y;
          if (r) {
            let t = m.calcTerminalLabelPosition(
              e.arrowTypeEnd ? 10 : 0,
              `end_left`,
              r,
            );
            ((n = t.x), (i = t.y));
          }
          t.attr(`transform`, `translate(${n}, ${i})`);
        }
        if (e.endLabelRight) {
          let t = K.get(e.id).endRight,
            n = e.x,
            i = e.y;
          if (r) {
            let t = m.calcTerminalLabelPosition(
              e.arrowTypeEnd ? 10 : 0,
              `end_right`,
              r,
            );
            ((n = t.x), (i = t.y));
          }
          t.attr(`transform`, `translate(${n}, ${i})`);
        }
      }, `positionEdgeLabel`)),
      (ce = b((e, t) => {
        if (
          !e?.isLabelEdge ||
          !e?.id?.endsWith(`-to-label`) ||
          !Array.isArray(t) ||
          t.length !== 2
        )
          return t;
        let [n, r] = t,
          i = Math.abs(r.x - n.x),
          a = Math.abs(r.y - n.y);
        return i < 0.001 || a < 0.001
          ? t
          : a >= i
            ? [n, { x: n.x, y: r.y }, r]
            : [n, { x: r.x, y: n.y }, r];
      }, `orthogonalizeToLabelClippedPoints`)),
      (Z = b((e, t) => {
        let n = e.x,
          r = e.y,
          i = Math.abs(t.x - n),
          a = Math.abs(t.y - r),
          o = e.width / 2,
          s = e.height / 2;
        return i >= o || a >= s;
      }, `outsideNode`)),
      (le = b((e, t, r) => {
        n.debug(`intersection calc abc89:
  outsidePoint: ${JSON.stringify(t)}
  insidePoint : ${JSON.stringify(r)}
  node        : x:${e.x} y:${e.y} w:${e.width} h:${e.height}`);
        let i = e.x,
          a = e.y,
          o = Math.abs(i - r.x),
          s = e.width / 2,
          c = r.x < t.x ? s - o : s + o,
          l = e.height / 2,
          u = Math.abs(t.y - r.y),
          d = Math.abs(t.x - r.x);
        if (Math.abs(a - t.y) * s > Math.abs(i - t.x) * l) {
          let e = r.y < t.y ? t.y - l - a : a - l - t.y;
          c = (d * e) / u;
          let i = {
            x: r.x < t.x ? r.x + c : r.x - d + c,
            y: r.y < t.y ? r.y + u - e : r.y - u + e,
          };
          return (
            c === 0 && ((i.x = t.x), (i.y = t.y)),
            d === 0 && (i.x = t.x),
            u === 0 && (i.y = t.y),
            n.debug(`abc89 top/bottom calc, Q ${u}, q ${e}, R ${d}, r ${c}`, i),
            i
          );
        }
        {
          c = r.x < t.x ? t.x - s - i : i - s - t.x;
          let e = (u * c) / d,
            a = r.x < t.x ? r.x + d - c : r.x - d + c,
            o = r.y < t.y ? r.y + e : r.y - e;
          return (
            n.debug(`sides calc abc89, Q ${u}, q ${e}, R ${d}, r ${c}`, {
              _x: a,
              _y: o,
            }),
            c === 0 && ((a = t.x), (o = t.y)),
            d === 0 && (a = t.x),
            u === 0 && (o = t.y),
            { x: a, y: o }
          );
        }
      }, `intersection`)),
      (Q = b((e, t) => {
        n.warn(`abc88 cutPathAtIntersect`, e, t);
        let r = [],
          i = e[0],
          a = !1;
        return (
          e.forEach((e) => {
            if ((n.info(`abc88 checking point`, e, t), !Z(t, e) && !a)) {
              let o = le(t, i, e);
              (n.debug(`abc88 inside`, e, i, o),
                n.debug(`abc88 intersection`, o, t));
              let s = !1;
              (r.forEach((e) => {
                s ||= e.x === o.x && e.y === o.y;
              }),
                r.some((e) => e.x === o.x && e.y === o.y)
                  ? n.warn(`abc88 no intersect`, o, r)
                  : r.push(o),
                (a = !0));
            } else (n.warn(`abc88 outside`, e, i), (i = e), a || r.push(e));
          }),
          n.debug(`returning points`, r),
          r
        );
      }, `cutPathAtIntersect`)),
      b(L, `extractCornerPoints`),
      ($ = b(function (e, t, n) {
        let r = t.x - e.x,
          i = t.y - e.y,
          a = n / Math.sqrt(r * r + i * i);
        return { x: t.x - a * r, y: t.y - a * i };
      }, `findAdjacentPoint`)),
      (ue = b(function (e) {
        let { cornerPointPositions: t } = L(e),
          r = [];
        for (let i = 0; i < e.length; i++)
          if (t.includes(i)) {
            let t = e[i - 1],
              a = e[i + 1],
              o = e[i],
              s = $(t, o, 5),
              c = $(a, o, 5),
              l = c.x - s.x,
              u = c.y - s.y;
            r.push(s);
            let d = Math.sqrt(2) * 2,
              f = { x: o.x, y: o.y };
            (Math.abs(a.x - t.x) > 10 && Math.abs(a.y - t.y) >= 10
              ? (n.debug(
                  `Corner point fixing`,
                  Math.abs(a.x - t.x),
                  Math.abs(a.y - t.y),
                ),
                (f =
                  o.x === s.x
                    ? {
                        x: l < 0 ? s.x - 5 + d : s.x + 5 - d,
                        y: u < 0 ? s.y - d : s.y + d,
                      }
                    : {
                        x: l < 0 ? s.x - d : s.x + d,
                        y: u < 0 ? s.y - 5 + d : s.y + 5 - d,
                      }))
              : n.debug(
                  `Corner point skipping fixing`,
                  Math.abs(a.x - t.x),
                  Math.abs(a.y - t.y),
                ),
              r.push(f, c));
          } else r.push(e[i]);
        return r;
      }, `fixCorners`)),
      (de = b((e, t, n) => {
        let r = e - t - n,
          i = Math.floor(r / 4);
        return `0 ${t} ${Array(i).fill(`2 2`).join(` `)} ${n}`;
      }, `generateDashArray`)),
      (fe = b(function (e, t, i, h, b, x, S, C = !1) {
        if (!S)
          throw Error(
            `insertEdge: missing diagramId for edge "${t.id}" \u2014 edge IDs require a diagram prefix for uniqueness`,
          );
        let { handDrawnSeed: w, layout: te } = T(),
          E = t.points,
          D = !1,
          O = b;
        var k = x;
        let A = [];
        for (let e in t.cssCompiledStyles)
          ae(e) || A.push(t.cssCompiledStyles[e]);
        if (te === `swimlane`) {
          if (k.intersect && O.intersect && Array.isArray(E) && E.length >= 2) {
            if (E.length === 2) E = [O.intersect(E[0]), k.intersect(E[1])];
            else {
              let e = E.slice(1, -1),
                t = e[0],
                n = e[e.length - 1],
                r = 0.5,
                i =
                  Math.abs(E[E.length - 1].x - n.x) < r &&
                  Math.abs(E[E.length - 1].y - n.y) < r,
                a = O.intersect(t),
                o = i ? n : k.intersect(n),
                s = Math.abs(o.x - n.x) < r && Math.abs(o.y - n.y) < r,
                c =
                  Math.abs(a.x - t.x) < r && Math.abs(a.y - t.y) < r ? [] : [a],
                l = s ? [] : [o];
              E = [...c, ...e, ...l];
            }
          }
          E = ce(t, E);
        } else
          k.intersect &&
            O.intersect &&
            !C &&
            ((E = E.slice(1, t.points.length - 1)),
            E.unshift(O.intersect(E[0])),
            E.push(k.intersect(E[E.length - 1])));
        let ie = btoa(JSON.stringify(E));
        (t.toCluster &&
          (n.info(`to cluster abc88`, i.get(t.toCluster)),
          (E = Q(t.points, i.get(t.toCluster).node)),
          (D = !0)),
          t.fromCluster &&
            (n.debug(
              `from cluster abc88`,
              i.get(t.fromCluster),
              JSON.stringify(E, null, 2),
            ),
            (E = Q(E.reverse(), i.get(t.fromCluster).node).reverse()),
            (D = !0)));
        let j = E.filter((e) => !Number.isNaN(e.y)),
          M = W(t.curve);
        M !== `rounded` && (j = ue(j));
        let N = a;
        switch (M) {
          case `linear`:
            N = a;
            break;
          case `basis`:
            N = c;
            break;
          case `cardinal`:
            N = _;
            break;
          case `bumpX`:
            N = f;
            break;
          case `bumpY`:
            N = p;
            break;
          case `catmullRom`:
            N = v;
            break;
          case `monotoneX`:
            N = y;
            break;
          case `monotoneY`:
            N = ee;
            break;
          case `natural`:
            N = u;
            break;
          case `step`:
            N = s;
            break;
          case `stepAfter`:
            N = l;
            break;
          case `stepBefore`:
            N = d;
            break;
          case `rounded`:
            N = a;
            break;
          default:
            N = c;
        }
        let { x: P, y: F } = re(t),
          I = o().x(P).y(F).curve(N),
          L;
        switch (t.thickness) {
          case `normal`:
            L = `edge-thickness-normal`;
            break;
          case `thick`:
            L = `edge-thickness-thick`;
            break;
          case `invisible`:
            L = `edge-thickness-invisible`;
            break;
          default:
            L = `edge-thickness-normal`;
        }
        switch (t.pattern) {
          case `solid`:
            L += ` edge-pattern-solid`;
            break;
          case `dotted`:
            L += ` edge-pattern-dotted`;
            break;
          case `dashed`:
            L += ` edge-pattern-dashed`;
            break;
          default:
            L += ` edge-pattern-solid`;
        }
        let R,
          V = M === `rounded` ? se(z(j, t), 5) : I(j),
          H = Array.isArray(t.style) ? t.style : [t.style],
          U = H.find((e) => e?.startsWith(`stroke:`)),
          G = ``;
        (t.animate && (G = `edge-animation-fast`),
          t.animation && (G = `edge-animation-` + t.animation));
        let K = !1;
        if (t.look === `handDrawn`) {
          let n = oe.svg(e);
          Object.assign([], j);
          let i = n.path(V, { roughness: 0.3, seed: w });
          ((L += ` transition`),
            (R = r(i)
              .select(`path`)
              .attr(`id`, `${S}-${t.id}`)
              .attr(
                `class`,
                ` ` +
                  L +
                  (t.classes ? ` ` + t.classes : ``) +
                  (G ? ` ` + G : ``),
              )
              .attr(`style`, H ? H.reduce((e, t) => e + `;` + t, ``) : ``)));
          let a = R.attr(`d`);
          (R.attr(`d`, a), e.node().appendChild(R.node()));
        } else {
          let n = A.join(`;`),
            r = H ? H.reduce((e, t) => e + t + `;`, ``) : ``,
            i =
              (n ? n + `;` + r + `;` : r) +
              `;` +
              (H ? H.reduce((e, t) => e + `;` + t, ``) : ``);
          ((R = e
            .append(`path`)
            .attr(`d`, V)
            .attr(`id`, `${S}-${t.id}`)
            .attr(
              `class`,
              ` ` + L + (t.classes ? ` ` + t.classes : ``) + (G ? ` ` + G : ``),
            )
            .attr(`style`, i)),
            (U = i.match(/stroke:([^;]+)/)?.[1]),
            (K = t.animate === !0 || !!t.animation || n.includes(`animation`)));
          let a = R.node(),
            o = typeof a.getTotalLength == `function` ? a.getTotalLength() : 0,
            s = ne[t.arrowTypeStart] || 0,
            c = ne[t.arrowTypeEnd] || 0;
          if (t.look === `neo` && !K) {
            let e = `stroke-dasharray: ${t.pattern === `dotted` || t.pattern === `dashed` ? de(o, s, c) : `0 ${s} ${o - s - c} ${c}`}; stroke-dashoffset: 0;`;
            R.attr(`style`, e + R.attr(`style`));
          }
        }
        (R.attr(`data-edge`, !0),
          R.attr(`data-et`, `edge`),
          R.attr(`data-id`, t.id),
          R.attr(`data-points`, ie),
          R.attr(`data-look`, g(t.look)),
          t.showPoints &&
            j.forEach((t) => {
              e.append(`circle`)
                .style(`stroke`, `red`)
                .style(`fill`, `red`)
                .attr(`r`, 1)
                .attr(`cx`, t.x)
                .attr(`cy`, t.y);
            }));
        let q = ``;
        ((T().flowchart.arrowMarkerAbsolute || T().state.arrowMarkerAbsolute) &&
          ((q =
            window.location.protocol +
            `//` +
            window.location.host +
            window.location.pathname +
            window.location.search),
          (q = q.replace(/\(/g, `\\(`).replace(/\)/g, `\\)`))),
          n.info(`arrowTypeStart`, t.arrowTypeStart),
          n.info(`arrowTypeEnd`, t.arrowTypeEnd));
        let J = !K && t?.look === `neo`;
        B(R, t, q, S, h, J, U);
        let Y = Math.floor(E.length / 2),
          X = E[Y];
        m.isLabelCoordinateInPath(X, R.attr(`d`)) || (D = !0);
        let Z = {};
        return (D && (Z.updatedPath = E), (Z.originalPath = t.points), Z);
      }, `insertEdge`)),
      b(se, `generateRoundedPath`),
      b(R, `calculateDeltaAndAngle`),
      b(z, `applyMarkerOffsetsToPoints`),
      (pe = b((e, t, n, r) => {
        t.forEach((t) => {
          me[t](e, n, r);
        });
      }, `insertMarkers`)),
      (me = {
        extension: b((e, t, r) => {
          (n.trace(`Making markers for `, r),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, r + `_` + t + `-extensionStart`)
              .attr(`class`, `marker extension ` + t)
              .attr(`refX`, 18)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 20)
              .attr(`markerHeight`, 28)
              .attr(`orient`, `auto`)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .append(`path`)
              .attr(`d`, `M 1,7 L18,13 V 1 Z`),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, r + `_` + t + `-extensionEnd`)
              .attr(`class`, `marker extension ` + t)
              .attr(`refX`, 1)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 20)
              .attr(`markerHeight`, 28)
              .attr(`orient`, `auto`)
              .append(`path`)
              .attr(`d`, `M 1,1 V 13 L18,7 Z`),
            e
              .append(`marker`)
              .attr(`id`, r + `_` + t + `-extensionStart-margin`)
              .attr(`class`, `marker extension ` + t)
              .attr(`refX`, 18)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 20)
              .attr(`markerHeight`, 28)
              .attr(`orient`, `auto`)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .attr(`viewBox`, `0 0 20 14`)
              .append(`polygon`)
              .attr(`points`, `10,7 18,13 18,1`)
              .style(`stroke-width`, 2)
              .style(`stroke-dasharray`, `0`),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, r + `_` + t + `-extensionEnd-margin`)
              .attr(`class`, `marker extension ` + t)
              .attr(`refX`, 9)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 20)
              .attr(`markerHeight`, 28)
              .attr(`orient`, `auto`)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .attr(`viewBox`, `0 0 20 14`)
              .append(`polygon`)
              .attr(`points`, `10,1 10,13 18,7`)
              .style(`stroke-width`, 2)
              .style(`stroke-dasharray`, `0`));
        }, `extension`),
        composition: b((e, t, n) => {
          (e
            .append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-compositionStart`)
            .attr(`class`, `marker composition ` + t)
            .attr(`refX`, 18)
            .attr(`refY`, 7)
            .attr(`markerWidth`, 190)
            .attr(`markerHeight`, 240)
            .attr(`orient`, `auto`)
            .append(`path`)
            .attr(`d`, `M 18,7 L9,13 L1,7 L9,1 Z`),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-compositionEnd`)
              .attr(`class`, `marker composition ` + t)
              .attr(`refX`, 1)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 20)
              .attr(`markerHeight`, 28)
              .attr(`orient`, `auto`)
              .append(`path`)
              .attr(`d`, `M 18,7 L9,13 L1,7 L9,1 Z`),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-compositionStart-margin`)
              .attr(`class`, `marker composition ` + t)
              .attr(`refX`, 15)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 190)
              .attr(`markerHeight`, 240)
              .attr(`orient`, `auto`)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .append(`path`)
              .style(`stroke-width`, 0)
              .attr(`viewBox`, `0 0 15 15`)
              .attr(`d`, `M 18,7 L9,13 L1,7 L9,1 Z`),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-compositionEnd-margin`)
              .attr(`class`, `marker composition ` + t)
              .attr(`refX`, 3.5)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 20)
              .attr(`markerHeight`, 28)
              .attr(`orient`, `auto`)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .append(`path`)
              .style(`stroke-width`, 0)
              .attr(`d`, `M 18,7 L9,13 L1,7 L9,1 Z`));
        }, `composition`),
        aggregation: b((e, t, n) => {
          (e
            .append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-aggregationStart`)
            .attr(`class`, `marker aggregation ` + t)
            .attr(`refX`, 18)
            .attr(`refY`, 7)
            .attr(`markerWidth`, 190)
            .attr(`markerHeight`, 240)
            .attr(`orient`, `auto`)
            .append(`path`)
            .attr(`d`, `M 18,7 L9,13 L1,7 L9,1 Z`),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-aggregationEnd`)
              .attr(`class`, `marker aggregation ` + t)
              .attr(`refX`, 1)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 20)
              .attr(`markerHeight`, 28)
              .attr(`orient`, `auto`)
              .append(`path`)
              .attr(`d`, `M 18,7 L9,13 L1,7 L9,1 Z`),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-aggregationStart-margin`)
              .attr(`class`, `marker aggregation ` + t)
              .attr(`refX`, 15)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 190)
              .attr(`markerHeight`, 240)
              .attr(`orient`, `auto`)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .append(`path`)
              .style(`stroke-width`, 2)
              .attr(`d`, `M 18,7 L9,13 L1,7 L9,1 Z`),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-aggregationEnd-margin`)
              .attr(`class`, `marker aggregation ` + t)
              .attr(`refX`, 1)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 20)
              .attr(`markerHeight`, 28)
              .attr(`orient`, `auto`)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .append(`path`)
              .style(`stroke-width`, 2)
              .attr(`d`, `M 18,7 L9,13 L1,7 L9,1 Z`));
        }, `aggregation`),
        dependency: b((e, t, n) => {
          (e
            .append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-dependencyStart`)
            .attr(`class`, `marker dependency ` + t)
            .attr(`refX`, 6)
            .attr(`refY`, 7)
            .attr(`markerWidth`, 190)
            .attr(`markerHeight`, 240)
            .attr(`orient`, `auto`)
            .append(`path`)
            .attr(`d`, `M 5,7 L9,13 L1,7 L9,1 Z`),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-dependencyEnd`)
              .attr(`class`, `marker dependency ` + t)
              .attr(`refX`, 13)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 20)
              .attr(`markerHeight`, 28)
              .attr(`orient`, `auto`)
              .append(`path`)
              .attr(`d`, `M 18,7 L9,13 L14,7 L9,1 Z`),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-dependencyStart-margin`)
              .attr(`class`, `marker dependency ` + t)
              .attr(`refX`, 4)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 190)
              .attr(`markerHeight`, 240)
              .attr(`orient`, `auto`)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .append(`path`)
              .style(`stroke-width`, 0)
              .attr(`d`, `M 5,7 L9,13 L1,7 L9,1 Z`),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-dependencyEnd-margin`)
              .attr(`class`, `marker dependency ` + t)
              .attr(`refX`, 16)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 20)
              .attr(`markerHeight`, 28)
              .attr(`orient`, `auto`)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .append(`path`)
              .style(`stroke-width`, 0)
              .attr(`d`, `M 18,7 L9,13 L14,7 L9,1 Z`));
        }, `dependency`),
        lollipop: b((e, t, n) => {
          (e
            .append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-lollipopStart`)
            .attr(`class`, `marker lollipop ` + t)
            .attr(`refX`, 13)
            .attr(`refY`, 7)
            .attr(`markerWidth`, 190)
            .attr(`markerHeight`, 240)
            .attr(`orient`, `auto`)
            .append(`circle`)
            .attr(`fill`, `transparent`)
            .attr(`cx`, 7)
            .attr(`cy`, 7)
            .attr(`r`, 6),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-lollipopEnd`)
              .attr(`class`, `marker lollipop ` + t)
              .attr(`refX`, 1)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 190)
              .attr(`markerHeight`, 240)
              .attr(`orient`, `auto`)
              .append(`circle`)
              .attr(`fill`, `transparent`)
              .attr(`cx`, 7)
              .attr(`cy`, 7)
              .attr(`r`, 6),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-lollipopStart-margin`)
              .attr(`class`, `marker lollipop ` + t)
              .attr(`refX`, 13)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 190)
              .attr(`markerHeight`, 240)
              .attr(`orient`, `auto`)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .append(`circle`)
              .attr(`fill`, `transparent`)
              .attr(`cx`, 7)
              .attr(`cy`, 7)
              .attr(`r`, 6)
              .attr(`stroke-width`, 2),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-lollipopEnd-margin`)
              .attr(`class`, `marker lollipop ` + t)
              .attr(`refX`, 1)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 190)
              .attr(`markerHeight`, 240)
              .attr(`orient`, `auto`)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .append(`circle`)
              .attr(`fill`, `transparent`)
              .attr(`cx`, 7)
              .attr(`cy`, 7)
              .attr(`r`, 6)
              .attr(`stroke-width`, 2));
        }, `lollipop`),
        point: b((e, t, n) => {
          (e
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-pointEnd`)
            .attr(`class`, `marker ` + t)
            .attr(`viewBox`, `0 0 10 10`)
            .attr(`refX`, 5)
            .attr(`refY`, 5)
            .attr(`markerUnits`, `userSpaceOnUse`)
            .attr(`markerWidth`, 8)
            .attr(`markerHeight`, 8)
            .attr(`orient`, `auto`)
            .append(`path`)
            .attr(`d`, `M 0 0 L 10 5 L 0 10 z`)
            .attr(`class`, `arrowMarkerPath`)
            .style(`stroke-width`, 1)
            .style(`stroke-dasharray`, `1,0`),
            e
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-pointStart`)
              .attr(`class`, `marker ` + t)
              .attr(`viewBox`, `0 0 10 10`)
              .attr(`refX`, 4.5)
              .attr(`refY`, 5)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .attr(`markerWidth`, 8)
              .attr(`markerHeight`, 8)
              .attr(`orient`, `auto`)
              .append(`path`)
              .attr(`d`, `M 0 5 L 10 10 L 10 0 z`)
              .attr(`class`, `arrowMarkerPath`)
              .style(`stroke-width`, 1)
              .style(`stroke-dasharray`, `1,0`),
            e
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-pointEnd-margin`)
              .attr(`class`, `marker ` + t)
              .attr(`viewBox`, `0 0 11.5 14`)
              .attr(`refX`, 11.5)
              .attr(`refY`, 7)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .attr(`markerWidth`, 10.5)
              .attr(`markerHeight`, 14)
              .attr(`orient`, `auto`)
              .append(`path`)
              .attr(`d`, `M 0 0 L 11.5 7 L 0 14 z`)
              .attr(`class`, `arrowMarkerPath`)
              .style(`stroke-width`, 0)
              .style(`stroke-dasharray`, `1,0`),
            e
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-pointStart-margin`)
              .attr(`class`, `marker ` + t)
              .attr(`viewBox`, `0 0 11.5 14`)
              .attr(`refX`, 1)
              .attr(`refY`, 7)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .attr(`markerWidth`, 11.5)
              .attr(`markerHeight`, 14)
              .attr(`orient`, `auto`)
              .append(`polygon`)
              .attr(`points`, `0,7 11.5,14 11.5,0`)
              .attr(`class`, `arrowMarkerPath`)
              .style(`stroke-width`, 0)
              .style(`stroke-dasharray`, `1,0`));
        }, `point`),
        circle: b((e, t, n) => {
          (e
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-circleEnd`)
            .attr(`class`, `marker ` + t)
            .attr(`viewBox`, `0 0 10 10`)
            .attr(`refX`, 11)
            .attr(`refY`, 5)
            .attr(`markerUnits`, `userSpaceOnUse`)
            .attr(`markerWidth`, 11)
            .attr(`markerHeight`, 11)
            .attr(`orient`, `auto`)
            .append(`circle`)
            .attr(`cx`, `5`)
            .attr(`cy`, `5`)
            .attr(`r`, `5`)
            .attr(`class`, `arrowMarkerPath`)
            .style(`stroke-width`, 1)
            .style(`stroke-dasharray`, `1,0`),
            e
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-circleStart`)
              .attr(`class`, `marker ` + t)
              .attr(`viewBox`, `0 0 10 10`)
              .attr(`refX`, -1)
              .attr(`refY`, 5)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .attr(`markerWidth`, 11)
              .attr(`markerHeight`, 11)
              .attr(`orient`, `auto`)
              .append(`circle`)
              .attr(`cx`, `5`)
              .attr(`cy`, `5`)
              .attr(`r`, `5`)
              .attr(`class`, `arrowMarkerPath`)
              .style(`stroke-width`, 1)
              .style(`stroke-dasharray`, `1,0`),
            e
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-circleEnd-margin`)
              .attr(`class`, `marker ` + t)
              .attr(`viewBox`, `0 0 10 10`)
              .attr(`refY`, 5)
              .attr(`refX`, 12.25)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .attr(`markerWidth`, 14)
              .attr(`markerHeight`, 14)
              .attr(`orient`, `auto`)
              .append(`circle`)
              .attr(`cx`, `5`)
              .attr(`cy`, `5`)
              .attr(`r`, `5`)
              .attr(`class`, `arrowMarkerPath`)
              .style(`stroke-width`, 0)
              .style(`stroke-dasharray`, `1,0`),
            e
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-circleStart-margin`)
              .attr(`class`, `marker ` + t)
              .attr(`viewBox`, `0 0 10 10`)
              .attr(`refX`, -2)
              .attr(`refY`, 5)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .attr(`markerWidth`, 14)
              .attr(`markerHeight`, 14)
              .attr(`orient`, `auto`)
              .append(`circle`)
              .attr(`cx`, `5`)
              .attr(`cy`, `5`)
              .attr(`r`, `5`)
              .attr(`class`, `arrowMarkerPath`)
              .style(`stroke-width`, 0)
              .style(`stroke-dasharray`, `1,0`));
        }, `circle`),
        cross: b((e, t, n) => {
          (e
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-crossEnd`)
            .attr(`class`, `marker cross ` + t)
            .attr(`viewBox`, `0 0 11 11`)
            .attr(`refX`, 12)
            .attr(`refY`, 5.2)
            .attr(`markerUnits`, `userSpaceOnUse`)
            .attr(`markerWidth`, 11)
            .attr(`markerHeight`, 11)
            .attr(`orient`, `auto`)
            .append(`path`)
            .attr(`d`, `M 1,1 l 9,9 M 10,1 l -9,9`)
            .attr(`class`, `arrowMarkerPath`)
            .style(`stroke-width`, 2)
            .style(`stroke-dasharray`, `1,0`),
            e
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-crossStart`)
              .attr(`class`, `marker cross ` + t)
              .attr(`viewBox`, `0 0 11 11`)
              .attr(`refX`, -1)
              .attr(`refY`, 5.2)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .attr(`markerWidth`, 11)
              .attr(`markerHeight`, 11)
              .attr(`orient`, `auto`)
              .append(`path`)
              .attr(`d`, `M 1,1 l 9,9 M 10,1 l -9,9`)
              .attr(`class`, `arrowMarkerPath`)
              .style(`stroke-width`, 2)
              .style(`stroke-dasharray`, `1,0`),
            e
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-crossEnd-margin`)
              .attr(`class`, `marker cross ` + t)
              .attr(`viewBox`, `0 0 15 15`)
              .attr(`refX`, 17.7)
              .attr(`refY`, 7.5)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .attr(`markerWidth`, 12)
              .attr(`markerHeight`, 12)
              .attr(`orient`, `auto`)
              .append(`path`)
              .attr(`d`, `M 1,1 L 14,14 M 1,14 L 14,1`)
              .attr(`class`, `arrowMarkerPath`)
              .style(`stroke-width`, 2.5),
            e
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-crossStart-margin`)
              .attr(`class`, `marker cross ` + t)
              .attr(`viewBox`, `0 0 15 15`)
              .attr(`refX`, -3.5)
              .attr(`refY`, 7.5)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .attr(`markerWidth`, 12)
              .attr(`markerHeight`, 12)
              .attr(`orient`, `auto`)
              .append(`path`)
              .attr(`d`, `M 1,1 L 14,14 M 1,14 L 14,1`)
              .attr(`class`, `arrowMarkerPath`)
              .style(`stroke-width`, 2.5)
              .style(`stroke-dasharray`, `1,0`));
        }, `cross`),
        barb: b((e, t, n) => {
          e.append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-barbEnd`)
            .attr(`refX`, 19)
            .attr(`refY`, 7)
            .attr(`markerWidth`, 20)
            .attr(`markerHeight`, 14)
            .attr(`markerUnits`, `userSpaceOnUse`)
            .attr(`orient`, `auto`)
            .append(`path`)
            .attr(`d`, `M 19,7 L9,13 L14,7 L9,1 Z`);
        }, `barb`),
        barbNeo: b((e, t, n) => {
          let { themeVariables: r } = C(),
            { transitionColor: i } = r;
          (e
            .append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-barbEnd`)
            .attr(`refX`, 19)
            .attr(`refY`, 7)
            .attr(`markerWidth`, 20)
            .attr(`markerHeight`, 14)
            .attr(`markerUnits`, `strokeWidth`)
            .attr(`orient`, `auto`)
            .append(`path`)
            .attr(`d`, `M 19,7 L11,14 L13,7 L11,0 Z`),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-barbEnd-margin`)
              .attr(`refX`, 17)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 20)
              .attr(`markerHeight`, 14)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .attr(`orient`, `auto`)
              .append(`path`)
              .attr(`d`, `M 19,7 L11,14 L13,7 L11,0 Z`)
              .attr(`fill`, `${i}`));
        }, `barbNeo`),
        only_one: b((e, t, n) => {
          (e
            .append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-onlyOneStart`)
            .attr(`class`, `marker onlyOne ` + t)
            .attr(`refX`, 0)
            .attr(`refY`, 9)
            .attr(`markerWidth`, 18)
            .attr(`markerHeight`, 18)
            .attr(`orient`, `auto`)
            .append(`path`)
            .attr(`d`, `M9,0 L9,18 M15,0 L15,18`),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-onlyOneEnd`)
              .attr(`class`, `marker onlyOne ` + t)
              .attr(`refX`, 18)
              .attr(`refY`, 9)
              .attr(`markerWidth`, 18)
              .attr(`markerHeight`, 18)
              .attr(`orient`, `auto`)
              .append(`path`)
              .attr(`d`, `M3,0 L3,18 M9,0 L9,18`));
        }, `only_one`),
        zero_or_one: b((e, t, n) => {
          let r = e
            .append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-zeroOrOneStart`)
            .attr(`class`, `marker zeroOrOne ` + t)
            .attr(`refX`, 0)
            .attr(`refY`, 9)
            .attr(`markerWidth`, 30)
            .attr(`markerHeight`, 18)
            .attr(`orient`, `auto`);
          (r
            .append(`circle`)
            .attr(`fill`, `white`)
            .attr(`cx`, 21)
            .attr(`cy`, 9)
            .attr(`r`, 6),
            r.append(`path`).attr(`d`, `M9,0 L9,18`));
          let i = e
            .append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-zeroOrOneEnd`)
            .attr(`class`, `marker zeroOrOne ` + t)
            .attr(`refX`, 30)
            .attr(`refY`, 9)
            .attr(`markerWidth`, 30)
            .attr(`markerHeight`, 18)
            .attr(`orient`, `auto`);
          (i
            .append(`circle`)
            .attr(`fill`, `white`)
            .attr(`cx`, 9)
            .attr(`cy`, 9)
            .attr(`r`, 6),
            i.append(`path`).attr(`d`, `M21,0 L21,18`));
        }, `zero_or_one`),
        one_or_more: b((e, t, n) => {
          (e
            .append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-oneOrMoreStart`)
            .attr(`class`, `marker oneOrMore ` + t)
            .attr(`refX`, 18)
            .attr(`refY`, 18)
            .attr(`markerWidth`, 45)
            .attr(`markerHeight`, 36)
            .attr(`orient`, `auto`)
            .append(`path`)
            .attr(`d`, `M0,18 Q 18,0 36,18 Q 18,36 0,18 M42,9 L42,27`),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-oneOrMoreEnd`)
              .attr(`class`, `marker oneOrMore ` + t)
              .attr(`refX`, 27)
              .attr(`refY`, 18)
              .attr(`markerWidth`, 45)
              .attr(`markerHeight`, 36)
              .attr(`orient`, `auto`)
              .append(`path`)
              .attr(`d`, `M3,9 L3,27 M9,18 Q27,0 45,18 Q27,36 9,18`));
        }, `one_or_more`),
        zero_or_more: b((e, t, n) => {
          let r = e
            .append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-zeroOrMoreStart`)
            .attr(`class`, `marker zeroOrMore ` + t)
            .attr(`refX`, 18)
            .attr(`refY`, 18)
            .attr(`markerWidth`, 57)
            .attr(`markerHeight`, 36)
            .attr(`orient`, `auto`);
          (r
            .append(`circle`)
            .attr(`fill`, `white`)
            .attr(`cx`, 48)
            .attr(`cy`, 18)
            .attr(`r`, 6),
            r.append(`path`).attr(`d`, `M0,18 Q18,0 36,18 Q18,36 0,18`));
          let i = e
            .append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-zeroOrMoreEnd`)
            .attr(`class`, `marker zeroOrMore ` + t)
            .attr(`refX`, 39)
            .attr(`refY`, 18)
            .attr(`markerWidth`, 57)
            .attr(`markerHeight`, 36)
            .attr(`orient`, `auto`);
          (i
            .append(`circle`)
            .attr(`fill`, `white`)
            .attr(`cx`, 9)
            .attr(`cy`, 18)
            .attr(`r`, 6),
            i.append(`path`).attr(`d`, `M21,18 Q39,0 57,18 Q39,36 21,18`));
        }, `zero_or_more`),
        only_one_neo: b((e, t, n) => {
          let { themeVariables: r } = C(),
            { strokeWidth: i } = r;
          (e
            .append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-onlyOneStart`)
            .attr(`class`, `marker onlyOne ` + t)
            .attr(`refX`, 0)
            .attr(`refY`, 9)
            .attr(`markerWidth`, 18)
            .attr(`markerHeight`, 18)
            .attr(`orient`, `auto`)
            .attr(`markerUnits`, `userSpaceOnUse`)
            .append(`path`)
            .attr(`d`, `M9,0 L9,18 M15,0 L15,18`)
            .attr(`stroke-width`, `${i}`),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-onlyOneEnd`)
              .attr(`class`, `marker onlyOne ` + t)
              .attr(`refX`, 18)
              .attr(`refY`, 9)
              .attr(`markerWidth`, 18)
              .attr(`markerHeight`, 18)
              .attr(`orient`, `auto`)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .append(`path`)
              .attr(`d`, `M3,0 L3,18 M9,0 L9,18`)
              .attr(`stroke-width`, `${i}`));
        }, `only_one_neo`),
        zero_or_one_neo: b((e, t, n) => {
          let { themeVariables: r } = C(),
            { strokeWidth: i, mainBkg: a } = r,
            o = e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-zeroOrOneStart`)
              .attr(`class`, `marker zeroOrOne ` + t)
              .attr(`refX`, 0)
              .attr(`refY`, 9)
              .attr(`markerWidth`, 30)
              .attr(`markerHeight`, 18)
              .attr(`orient`, `auto`)
              .attr(`markerUnits`, `userSpaceOnUse`);
          (o
            .append(`circle`)
            .attr(`fill`, a ?? `white`)
            .attr(`cx`, 21)
            .attr(`cy`, 9)
            .attr(`stroke-width`, `${i}`)
            .attr(`r`, 6),
            o
              .append(`path`)
              .attr(`d`, `M9,0 L9,18`)
              .attr(`stroke-width`, `${i}`));
          let s = e
            .append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-zeroOrOneEnd`)
            .attr(`class`, `marker zeroOrOne ` + t)
            .attr(`refX`, 30)
            .attr(`refY`, 9)
            .attr(`markerWidth`, 30)
            .attr(`markerHeight`, 18)
            .attr(`markerUnits`, `userSpaceOnUse`)
            .attr(`orient`, `auto`);
          (s
            .append(`circle`)
            .attr(`fill`, a ?? `white`)
            .attr(`cx`, 9)
            .attr(`cy`, 9)
            .attr(`stroke-width`, `${i}`)
            .attr(`r`, 6),
            s
              .append(`path`)
              .attr(`d`, `M21,0 L21,18`)
              .attr(`stroke-width`, `${i}`));
        }, `zero_or_one_neo`),
        one_or_more_neo: b((e, t, n) => {
          let { themeVariables: r } = C(),
            { strokeWidth: i } = r;
          (e
            .append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-oneOrMoreStart`)
            .attr(`class`, `marker oneOrMore ` + t)
            .attr(`refX`, 18)
            .attr(`refY`, 18)
            .attr(`markerWidth`, 45)
            .attr(`markerHeight`, 36)
            .attr(`orient`, `auto`)
            .attr(`markerUnits`, `userSpaceOnUse`)
            .append(`path`)
            .attr(`d`, `M0,18 Q 18,0 36,18 Q 18,36 0,18 M42,9 L42,27`)
            .attr(`stroke-width`, `${i}`),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-oneOrMoreEnd`)
              .attr(`class`, `marker oneOrMore ` + t)
              .attr(`refX`, 27)
              .attr(`refY`, 18)
              .attr(`markerWidth`, 45)
              .attr(`markerHeight`, 36)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .attr(`orient`, `auto`)
              .append(`path`)
              .attr(`d`, `M3,9 L3,27 M9,18 Q27,0 45,18 Q27,36 9,18`)
              .attr(`stroke-width`, `${i}`));
        }, `one_or_more_neo`),
        zero_or_more_neo: b((e, t, n) => {
          let { themeVariables: r } = C(),
            { strokeWidth: i, mainBkg: a } = r,
            o = e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-zeroOrMoreStart`)
              .attr(`class`, `marker zeroOrMore ` + t)
              .attr(`refX`, 18)
              .attr(`refY`, 18)
              .attr(`markerWidth`, 57)
              .attr(`markerHeight`, 36)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .attr(`orient`, `auto`);
          (o
            .append(`circle`)
            .attr(`fill`, a ?? `white`)
            .attr(`cx`, 45.5)
            .attr(`cy`, 18)
            .attr(`r`, 6)
            .attr(`stroke-width`, `${i}`),
            o
              .append(`path`)
              .attr(`d`, `M0,18 Q18,0 36,18 Q18,36 0,18`)
              .attr(`stroke-width`, `${i}`));
          let s = e
            .append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-zeroOrMoreEnd`)
            .attr(`class`, `marker zeroOrMore ` + t)
            .attr(`refX`, 39)
            .attr(`refY`, 18)
            .attr(`markerWidth`, 57)
            .attr(`markerHeight`, 36)
            .attr(`orient`, `auto`)
            .attr(`markerUnits`, `userSpaceOnUse`);
          (s
            .append(`circle`)
            .attr(`fill`, a ?? `white`)
            .attr(`cx`, 11)
            .attr(`cy`, 18)
            .attr(`r`, 6)
            .attr(`stroke-width`, `${i}`),
            s
              .append(`path`)
              .attr(`d`, `M21,18 Q39,0 57,18 Q39,36 21,18`)
              .attr(`stroke-width`, `${i}`));
        }, `zero_or_more_neo`),
        requirement_arrow: b((e, t, n) => {
          e.append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-requirement_arrowEnd`)
            .attr(`refX`, 20)
            .attr(`refY`, 10)
            .attr(`markerWidth`, 20)
            .attr(`markerHeight`, 20)
            .attr(`orient`, `auto`)
            .append(`path`)
            .attr(
              `d`,
              `M0,0
      L20,10
      M20,10
      L0,20`,
            );
        }, `requirement_arrow`),
        requirement_contains: b((e, t, n) => {
          let r = e
            .append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-requirement_containsStart`)
            .attr(`refX`, 0)
            .attr(`refY`, 10)
            .attr(`markerWidth`, 20)
            .attr(`markerHeight`, 20)
            .attr(`orient`, `auto`)
            .append(`g`);
          (r
            .append(`circle`)
            .attr(`cx`, 10)
            .attr(`cy`, 10)
            .attr(`r`, 9)
            .attr(`fill`, `none`),
            r
              .append(`line`)
              .attr(`x1`, 1)
              .attr(`x2`, 19)
              .attr(`y1`, 10)
              .attr(`y2`, 10),
            r
              .append(`line`)
              .attr(`y1`, 1)
              .attr(`y2`, 19)
              .attr(`x1`, 10)
              .attr(`x2`, 10));
        }, `requirement_contains`),
        requirement_arrow_neo: b((e, t, n) => {
          let { themeVariables: r } = C(),
            { strokeWidth: i } = r;
          e.append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-requirement_arrowEnd`)
            .attr(`refX`, 20)
            .attr(`refY`, 10)
            .attr(`markerWidth`, 20)
            .attr(`markerHeight`, 20)
            .attr(`orient`, `auto`)
            .attr(`markerUnits`, `userSpaceOnUse`)
            .attr(`stroke-width`, `${i}`)
            .attr(`viewBox`, `0 0 25 20`)
            .append(`path`)
            .attr(
              `d`,
              `M0,0
      L20,10
      M20,10
      L0,20`,
            )
            .attr(`stroke-linejoin`, `miter`);
        }, `requirement_arrow_neo`),
        requirement_contains_neo: b((e, t, n) => {
          let { themeVariables: r } = C(),
            { strokeWidth: i } = r,
            a = e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-requirement_containsStart`)
              .attr(`refX`, 0)
              .attr(`refY`, 10)
              .attr(`markerWidth`, 20)
              .attr(`markerHeight`, 20)
              .attr(`orient`, `auto`)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .append(`g`);
          (a
            .append(`circle`)
            .attr(`cx`, 10)
            .attr(`cy`, 10)
            .attr(`r`, 9)
            .attr(`fill`, `none`),
            a
              .append(`line`)
              .attr(`x1`, 1)
              .attr(`x2`, 19)
              .attr(`y1`, 10)
              .attr(`y2`, 10),
            a
              .append(`line`)
              .attr(`y1`, 1)
              .attr(`y2`, 19)
              .attr(`x1`, 10)
              .attr(`x2`, 10),
            a.selectAll(`*`).attr(`stroke-width`, `${i}`));
        }, `requirement_contains_neo`),
      }),
      (he = pe));
  }))();
}
export { Y as a, K as c, fe as i, G as n, he as o, ge as r, X as s, q as t };
//# sourceMappingURL=chunk-52WLFC77-7a6e21d81a94.js.map
