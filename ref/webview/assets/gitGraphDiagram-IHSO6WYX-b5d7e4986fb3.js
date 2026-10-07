import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { t } from "./src-f675cd36b3cb.js";
import { n, o as r, t as i } from "./chunk-X3CZISLH-b6bb06b2b957.js";
import {
  _ as a,
  d as o,
  h as s,
  i as c,
} from "./chunk-ICXQ74PX-2ec87746cbe8.js";
import { n as l, r as u } from "./chunk-Y2CYZVJY-24cce454fd91.js";
import {
  U as d,
  W as f,
  X as p,
  a as m,
  b as h,
  f as g,
  j as _,
  q as v,
  s as y,
  v as b,
  w as x,
  x as S,
  y as ee,
} from "./chunk-WYO6CB5R-403bc397be3c.js";
import { n as te, t as ne } from "./chunk-JWPE2WC7-dd581fb60828.js";
import { n as re, r as ie } from "./mermaid-parser.core-c50210ff603d.js";
import { n as ae, t as oe } from "./chunk-2Q5K7J3B-d5fd035874fc.js";
function C() {
  return s({ length: 7 });
}
function se(e, t) {
  let n = Object.create(null);
  return e.reduce((e, r) => {
    let i = t(r);
    return (n[i] || ((n[i] = !0), e.push(r)), e);
  }, []);
}
function w(e, t, n) {
  let r = e.indexOf(t);
  r === -1 ? e.push(n) : e.splice(r, 1, n);
}
function T(e) {
  let t = e.reduce((e, t) => (e.seq > t.seq ? e : t), e[0]),
    r = ``;
  e.forEach(function (e) {
    r += e === t ? `	*` : `	|`;
  });
  let i = [r, t.id, t.seq];
  for (let e in O.records.branches)
    O.records.branches.get(e) === t.id && i.push(e);
  if (
    (n.debug(i.join(` `)),
    t.parents && t.parents.length == 2 && t.parents[0] && t.parents[1])
  ) {
    let n = O.records.commits.get(t.parents[0]);
    (w(e, t, n), t.parents[1] && e.push(O.records.commits.get(t.parents[1])));
  } else if (t.parents.length == 0) return;
  else if (t.parents[0]) {
    let n = O.records.commits.get(t.parents[0]);
    w(e, t, n);
  }
  ((e = se(e, (e) => e.id)), T(e));
}
var E,
  ce,
  D,
  O,
  le,
  ue,
  de,
  fe,
  pe,
  me,
  he,
  k,
  ge,
  _e,
  ve,
  ye,
  be,
  A,
  j,
  xe,
  Se,
  Ce,
  we,
  Te,
  Ee,
  De,
  Oe,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  ke,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  Ae,
  J,
  Y,
  je,
  Me,
  Ne,
  Pe,
  Fe,
  Ie,
  Le,
  Re,
  ze,
  Be,
  Ve,
  He,
  X,
  Ue,
  Z,
  We,
  Ge,
  Ke,
  qe,
  Je,
  Q,
  $,
  Ye,
  Xe,
  Ze,
  Qe,
  $e,
  et,
  tt,
  nt;
function rt() {
  return (rt = e(() => {
    (ae(),
      ne(),
      o(),
      _(),
      i(),
      u(),
      re(),
      t(),
      (E = { NORMAL: 0, REVERSE: 1, HIGHLIGHT: 2, MERGE: 3, CHERRY_PICK: 4 }),
      (ce = g.gitGraph),
      (D = l(() => c({ ...ce, ...h().gitGraph }), `getConfig`)),
      (O = new oe(() => {
        let e = D(),
          t = e.mainBranchName,
          n = e.mainBranchOrder;
        return {
          mainBranchName: t,
          commits: new Map(),
          head: null,
          branchConfig: new Map([[t, { name: t, order: n }]]),
          branches: new Map([[t, null]]),
          currBranch: t,
          direction: `LR`,
          seq: 0,
          options: {},
        };
      })),
      l(C, `getID`),
      l(se, `uniqBy`),
      (le = l(function (e) {
        O.records.direction = e;
      }, `setDirection`)),
      (ue = l(function (e) {
        (n.debug(`options str`, e), (e = e?.trim()), (e ||= `{}`));
        try {
          O.records.options = JSON.parse(e);
        } catch (e) {
          n.error(`error while parsing gitGraph options`, e.message);
        }
      }, `setOptions`)),
      (de = l(function () {
        return O.records.options;
      }, `getOptions`)),
      (fe = l(function (e) {
        let t = e.msg,
          r = e.id,
          i = e.type,
          a = e.tags;
        (n.info(`commit`, t, r, i, a), n.debug(`Entering commit:`, t, r, i, a));
        let o = D();
        ((r = y.sanitizeText(r, o)),
          (t = y.sanitizeText(t, o)),
          (a = a?.map((e) => y.sanitizeText(e, o))));
        let s = {
          id: r || O.records.seq + `-` + C(),
          message: t,
          seq: O.records.seq++,
          type: i ?? E.NORMAL,
          tags: a ?? [],
          parents: O.records.head == null ? [] : [O.records.head.id],
          branch: O.records.currBranch,
        };
        ((O.records.head = s),
          n.info(`main branch`, o.mainBranchName),
          O.records.commits.has(s.id) &&
            n.warn(`Commit ID ${s.id} already exists`),
          O.records.commits.set(s.id, s),
          O.records.branches.set(O.records.currBranch, s.id),
          n.debug(`in pushCommit ` + s.id));
      }, `commit`)),
      (pe = l(function (e) {
        let t = e.name,
          r = e.order;
        if (((t = y.sanitizeText(t, D())), O.records.branches.has(t)))
          throw Error(
            `Trying to create an existing branch. (Help: Either use a new name if you want create a new branch or try using "checkout ${t}")`,
          );
        (O.records.branches.set(
          t,
          O.records.head == null ? null : O.records.head.id,
        ),
          O.records.branchConfig.set(t, { name: t, order: r }),
          k(t),
          n.debug(`in createBranch`));
      }, `branch`)),
      (me = l((e) => {
        let t = e.branch,
          r = e.id,
          i = e.type,
          a = e.tags,
          o = D();
        ((t = y.sanitizeText(t, o)), (r &&= y.sanitizeText(r, o)));
        let s = O.records.branches.get(O.records.currBranch),
          c = O.records.branches.get(t),
          l = s ? O.records.commits.get(s) : void 0,
          u = c ? O.records.commits.get(c) : void 0;
        if (l && u && l.branch === t)
          throw Error(`Cannot merge branch '${t}' into itself.`);
        if (O.records.currBranch === t) {
          let e = Error(
            `Incorrect usage of "merge". Cannot merge a branch to itself`,
          );
          throw (
            (e.hash = {
              text: `merge ${t}`,
              token: `merge ${t}`,
              expected: [`branch abc`],
            }),
            e
          );
        }
        if (l === void 0 || !l) {
          let e = Error(
            `Incorrect usage of "merge". Current branch (${O.records.currBranch})has no commits`,
          );
          throw (
            (e.hash = {
              text: `merge ${t}`,
              token: `merge ${t}`,
              expected: [`commit`],
            }),
            e
          );
        }
        if (!O.records.branches.has(t)) {
          let e = Error(
            `Incorrect usage of "merge". Branch to be merged (` +
              t +
              `) does not exist`,
          );
          throw (
            (e.hash = {
              text: `merge ${t}`,
              token: `merge ${t}`,
              expected: [`branch ${t}`],
            }),
            e
          );
        }
        if (u === void 0 || !u) {
          let e = Error(
            `Incorrect usage of "merge". Branch to be merged (` +
              t +
              `) has no commits`,
          );
          throw (
            (e.hash = {
              text: `merge ${t}`,
              token: `merge ${t}`,
              expected: [`"commit"`],
            }),
            e
          );
        }
        if (l === u) {
          let e = Error(
            `Incorrect usage of "merge". Both branches have same head`,
          );
          throw (
            (e.hash = {
              text: `merge ${t}`,
              token: `merge ${t}`,
              expected: [`branch abc`],
            }),
            e
          );
        }
        if (r && O.records.commits.has(r)) {
          let e = Error(
            `Incorrect usage of "merge". Commit with id:` +
              r +
              ` already exists, use different custom id`,
          );
          throw (
            (e.hash = {
              text: `merge ${t} ${r} ${i} ${a?.join(` `)}`,
              token: `merge ${t} ${r} ${i} ${a?.join(` `)}`,
              expected: [`merge ${t} ${r}_UNIQUE ${i} ${a?.join(` `)}`],
            }),
            e
          );
        }
        let d = c || ``,
          f = {
            id: r || `${O.records.seq}-${C()}`,
            message: `merged branch ${t} into ${O.records.currBranch}`,
            seq: O.records.seq++,
            parents: O.records.head == null ? [] : [O.records.head.id, d],
            branch: O.records.currBranch,
            type: E.MERGE,
            customType: i,
            customId: !!r,
            tags: a ?? [],
          };
        ((O.records.head = f),
          O.records.commits.set(f.id, f),
          O.records.branches.set(O.records.currBranch, f.id),
          n.debug(O.records.branches),
          n.debug(`in mergeBranch`));
      }, `merge`)),
      (he = l(function (e) {
        let t = e.id,
          r = e.targetId,
          i = e.tags,
          a = e.parent;
        n.debug(`Entering cherryPick:`, t, r, i);
        let o = D();
        if (
          ((t = y.sanitizeText(t, o)),
          (r = y.sanitizeText(r, o)),
          (i = i?.map((e) => y.sanitizeText(e, o))),
          (a = y.sanitizeText(a, o)),
          !t || !O.records.commits.has(t))
        ) {
          let e = Error(
            `Incorrect usage of "cherryPick". Source commit id should exist and provided`,
          );
          throw (
            (e.hash = {
              text: `cherryPick ${t} ${r}`,
              token: `cherryPick ${t} ${r}`,
              expected: [`cherry-pick abc`],
            }),
            e
          );
        }
        let s = O.records.commits.get(t);
        if (s === void 0 || !s)
          throw Error(
            `Incorrect usage of "cherryPick". Source commit id should exist and provided`,
          );
        if (a && !(Array.isArray(s.parents) && s.parents.includes(a)))
          throw Error(
            `Invalid operation: The specified parent commit is not an immediate parent of the cherry-picked commit.`,
          );
        let c = s.branch;
        if (s.type === E.MERGE && !a)
          throw Error(
            `Incorrect usage of cherry-pick: If the source commit is a merge commit, an immediate parent commit must be specified.`,
          );
        if (!r || !O.records.commits.has(r)) {
          if (c === O.records.currBranch) {
            let e = Error(
              `Incorrect usage of "cherryPick". Source commit is already on current branch`,
            );
            throw (
              (e.hash = {
                text: `cherryPick ${t} ${r}`,
                token: `cherryPick ${t} ${r}`,
                expected: [`cherry-pick abc`],
              }),
              e
            );
          }
          let e = O.records.branches.get(O.records.currBranch);
          if (e === void 0 || !e) {
            let e = Error(
              `Incorrect usage of "cherry-pick". Current branch (${O.records.currBranch})has no commits`,
            );
            throw (
              (e.hash = {
                text: `cherryPick ${t} ${r}`,
                token: `cherryPick ${t} ${r}`,
                expected: [`cherry-pick abc`],
              }),
              e
            );
          }
          let o = O.records.commits.get(e);
          if (o === void 0 || !o) {
            let e = Error(
              `Incorrect usage of "cherry-pick". Current branch (${O.records.currBranch})has no commits`,
            );
            throw (
              (e.hash = {
                text: `cherryPick ${t} ${r}`,
                token: `cherryPick ${t} ${r}`,
                expected: [`cherry-pick abc`],
              }),
              e
            );
          }
          let l = {
            id: O.records.seq + `-` + C(),
            message: `cherry-picked ${s?.message} into ${O.records.currBranch}`,
            seq: O.records.seq++,
            parents: O.records.head == null ? [] : [O.records.head.id, s.id],
            branch: O.records.currBranch,
            type: E.CHERRY_PICK,
            tags: i
              ? i.filter(Boolean)
              : [
                  `cherry-pick:${s.id}${s.type === E.MERGE ? `|parent:${a}` : ``}`,
                ],
          };
          ((O.records.head = l),
            O.records.commits.set(l.id, l),
            O.records.branches.set(O.records.currBranch, l.id),
            n.debug(O.records.branches),
            n.debug(`in cherryPick`));
        }
      }, `cherryPick`)),
      (k = l(function (e) {
        if (((e = y.sanitizeText(e, D())), O.records.branches.has(e))) {
          O.records.currBranch = e;
          let t = O.records.branches.get(O.records.currBranch);
          t === void 0 || !t
            ? (O.records.head = null)
            : (O.records.head = O.records.commits.get(t) ?? null);
        } else {
          let t = Error(
            `Trying to checkout branch which is not yet created. (Help try using "branch ${e}")`,
          );
          throw (
            (t.hash = {
              text: `checkout ${e}`,
              token: `checkout ${e}`,
              expected: [`branch ${e}`],
            }),
            t
          );
        }
      }, `checkout`)),
      l(w, `upsert`),
      l(T, `prettyPrintCommitHistory`),
      (ge = l(function () {
        n.debug(O.records.commits);
        let e = A()[0];
        T([e]);
      }, `prettyPrint`)),
      (_e = l(function () {
        (O.reset(), m());
      }, `clear`)),
      (ve = l(function () {
        return [...O.records.branchConfig.values()]
          .map((e, t) =>
            e.order !== null && e.order !== void 0
              ? e
              : { ...e, order: parseFloat(`0.${t}`) },
          )
          .sort((e, t) => (e.order ?? 0) - (t.order ?? 0))
          .map(({ name: e }) => ({ name: e }));
      }, `getBranchesAsObjArray`)),
      (ye = l(function () {
        return O.records.branches;
      }, `getBranches`)),
      (be = l(function () {
        return O.records.commits;
      }, `getCommits`)),
      (A = l(function () {
        let e = [...O.records.commits.values()];
        return (
          e.forEach(function (e) {
            n.debug(e.id);
          }),
          e.sort((e, t) => e.seq - t.seq),
          e
        );
      }, `getCommitsArray`)),
      (j = {
        commitType: E,
        getConfig: D,
        setDirection: le,
        setOptions: ue,
        getOptions: de,
        commit: fe,
        branch: pe,
        merge: me,
        cherryPick: he,
        checkout: k,
        prettyPrint: ge,
        clear: _e,
        getBranchesAsObjArray: ve,
        getBranches: ye,
        getCommits: be,
        getCommitsArray: A,
        getCurrentBranch: l(function () {
          return O.records.currBranch;
        }, `getCurrentBranch`),
        getDirection: l(function () {
          return O.records.direction;
        }, `getDirection`),
        getHead: l(function () {
          return O.records.head;
        }, `getHead`),
        setAccTitle: f,
        getAccTitle: ee,
        getAccDescription: b,
        setAccDescription: d,
        setDiagramTitle: v,
        getDiagramTitle: x,
      }),
      (xe = l((e, t) => {
        (te(e, t), e.dir && t.setDirection(e.dir));
        for (let n of e.statements) Se(n, t);
      }, `populate`)),
      (Se = l((e, t) => {
        let r = {
          Commit: l((e) => t.commit(Ce(e)), `Commit`),
          Branch: l((e) => t.branch(we(e)), `Branch`),
          Merge: l((e) => t.merge(Te(e)), `Merge`),
          Checkout: l((e) => t.checkout(Ee(e)), `Checkout`),
          CherryPicking: l((e) => t.cherryPick(De(e)), `CherryPicking`),
        }[e.$type];
        r ? r(e) : n.error(`Unknown statement type: ${e.$type}`);
      }, `parseStatement`)),
      (Ce = l(
        (e) => ({
          id: e.id,
          msg: e.message ?? ``,
          type: e.type === void 0 ? E.NORMAL : E[e.type],
          tags: e.tags ?? void 0,
        }),
        `parseCommit`,
      )),
      (we = l((e) => ({ name: e.name, order: e.order ?? 0 }), `parseBranch`)),
      (Te = l(
        (e) => ({
          branch: e.branch,
          id: e.id ?? ``,
          type: e.type === void 0 ? void 0 : E[e.type],
          tags: e.tags ?? void 0,
        }),
        `parseMerge`,
      )),
      (Ee = l((e) => e.branch, `parseCheckout`)),
      (De = l(
        (e) => ({
          id: e.id,
          targetId: ``,
          tags: e.tags?.length === 0 ? void 0 : e.tags,
          parent: e.parent,
        }),
        `parseCherryPicking`,
      )),
      (Oe = {
        parse: l(async (e) => {
          let t = await ie(`gitGraph`, e);
          (n.debug(t), xe(t, j));
        }, `parse`),
      }),
      (M = 10),
      (N = 40),
      (P = 4),
      (F = 2),
      (I = 8),
      (L = new Set([`redux`, `redux-dark`, `redux-color`, `redux-dark-color`])),
      (R = 12),
      (z = new Set([`redux-color`, `redux-dark-color`])),
      (ke = new Set([`dark`, `redux-dark`, `redux-dark-color`, `neo-dark`])),
      (B = l(
        (e, t, n = !1) => (n && e > 0 ? ((e - 1) % (t - 1)) + 1 : e % t),
        `calcColorIndex`,
      )),
      (V = new Map()),
      (H = new Map()),
      (U = 30),
      (W = new Map()),
      (G = []),
      (K = 0),
      (q = `LR`),
      (Ae = l(() => {
        (V.clear(), H.clear(), W.clear(), (K = 0), (G = []), (q = `LR`));
      }, `clear`)),
      (J = l((e) => {
        let t = document.createElementNS(`http://www.w3.org/2000/svg`, `text`);
        return (
          (typeof e == `string` ? e.split(/\\n|\n|<br\s*\/?>/gi) : e).forEach(
            (e) => {
              let n = document.createElementNS(
                `http://www.w3.org/2000/svg`,
                `tspan`,
              );
              (n.setAttributeNS(
                `http://www.w3.org/XML/1998/namespace`,
                `xml:space`,
                `preserve`,
              ),
                n.setAttribute(`dy`, `1em`),
                n.setAttribute(`x`, `0`),
                n.setAttribute(`class`, `row`),
                (n.textContent = e.trim()),
                t.appendChild(n));
            },
          ),
          t
        );
      }, `drawText`)),
      (Y = l((e) => {
        let t, n, r;
        return (
          q === `BT`
            ? ((n = l((e, t) => e <= t, `comparisonFunc`)), (r = 1 / 0))
            : ((n = l((e, t) => e >= t, `comparisonFunc`)), (r = 0)),
          e.forEach((e) => {
            let i = q === `TB` || q == `BT` ? H.get(e)?.y : H.get(e)?.x;
            i !== void 0 && n(i, r) && ((t = e), (r = i));
          }),
          t
        );
      }, `findClosestParent`)),
      (je = l((e) => {
        let t = ``,
          n = 1 / 0;
        return (
          e.forEach((e) => {
            let r = H.get(e).y;
            r <= n && ((t = e), (n = r));
          }),
          t || void 0
        );
      }, `findClosestParentBT`)),
      (Me = l((e, t, n) => {
        let r = n,
          i = n,
          a = [];
        (e.forEach((e) => {
          let n = t.get(e);
          if (!n) throw Error(`Commit not found for key ${e}`);
          (n.parents.length ? ((r = Pe(n)), (i = Math.max(r, i))) : a.push(n),
            Fe(n, r));
        }),
          (r = i),
          a.forEach((e) => {
            Ie(e, r, n);
          }),
          e.forEach((e) => {
            let n = t.get(e);
            if (n?.parents.length) {
              let e = je(n.parents);
              ((r = H.get(e).y - N), r <= i && (i = r));
              let t = V.get(n.branch).pos,
                a = r - M;
              H.set(n.id, { x: t, y: a });
            }
          }));
      }, `setParallelBTPos`)),
      (Ne = l((e) => {
        let t = Y(e.parents.filter((e) => e !== null));
        if (!t) throw Error(`Closest parent not found for commit ${e.id}`);
        let n = H.get(t)?.y;
        if (n === void 0)
          throw Error(`Closest parent position not found for commit ${e.id}`);
        return n;
      }, `findClosestParentPos`)),
      (Pe = l((e) => Ne(e) + N, `calculateCommitPosition`)),
      (Fe = l((e, t) => {
        let n = V.get(e.branch);
        if (!n) throw Error(`Branch not found for commit ${e.id}`);
        let r = n.pos,
          i = t + M;
        return (H.set(e.id, { x: r, y: i }), { x: r, y: i });
      }, `setCommitPosition`)),
      (Ie = l((e, t, n) => {
        let r = V.get(e.branch);
        if (!r) throw Error(`Branch not found for commit ${e.id}`);
        let i = t + n,
          a = r.pos;
        H.set(e.id, { x: a, y: i });
      }, `setRootPosition`)),
      (Le = l((e, t, n, r, i, a) => {
        let { theme: o } = S(),
          s = L.has(o ?? ``),
          c = z.has(o ?? ``),
          l = ke.has(o ?? ``);
        if (a === E.HIGHLIGHT)
          (e
            .append(`rect`)
            .attr(`x`, n.x - 10 + (s ? 3 : 0))
            .attr(`y`, n.y - 10 + (s ? 3 : 0))
            .attr(`width`, s ? 14 : 20)
            .attr(`height`, s ? 14 : 20)
            .attr(
              `class`,
              `commit ${t.id} commit-highlight${B(i, I, c)} ${r}-outer`,
            ),
            e
              .append(`rect`)
              .attr(`x`, n.x - 6 + (s ? 2 : 0))
              .attr(`y`, n.y - 6 + (s ? 2 : 0))
              .attr(`width`, s ? 8 : 12)
              .attr(`height`, s ? 8 : 12)
              .attr(`class`, `commit ${t.id} commit${B(i, I, c)} ${r}-inner`));
        else if (a === E.CHERRY_PICK)
          (e
            .append(`circle`)
            .attr(`cx`, n.x)
            .attr(`cy`, n.y)
            .attr(`r`, s ? 7 : 10)
            .attr(`class`, `commit ${t.id} ${r}`),
            e
              .append(`circle`)
              .attr(`cx`, n.x - 3)
              .attr(`cy`, n.y + 2)
              .attr(`r`, s ? 2.5 : 2.75)
              .attr(`fill`, l ? `#000000` : `#fff`)
              .attr(`class`, `commit ${t.id} ${r}`),
            e
              .append(`circle`)
              .attr(`cx`, n.x + 3)
              .attr(`cy`, n.y + 2)
              .attr(`r`, s ? 2.5 : 2.75)
              .attr(`fill`, l ? `#000000` : `#fff`)
              .attr(`class`, `commit ${t.id} ${r}`),
            e
              .append(`line`)
              .attr(`x1`, n.x + 3)
              .attr(`y1`, n.y + 1)
              .attr(`x2`, n.x)
              .attr(`y2`, n.y - 5)
              .attr(`stroke`, l ? `#000000` : `#fff`)
              .attr(`class`, `commit ${t.id} ${r}`),
            e
              .append(`line`)
              .attr(`x1`, n.x - 3)
              .attr(`y1`, n.y + 1)
              .attr(`x2`, n.x)
              .attr(`y2`, n.y - 5)
              .attr(`stroke`, l ? `#000000` : `#fff`)
              .attr(`class`, `commit ${t.id} ${r}`));
        else {
          let o = e.append(`circle`);
          if (
            (o.attr(`cx`, n.x),
            o.attr(`cy`, n.y),
            o.attr(`r`, s ? 7 : 10),
            o.attr(`class`, `commit ${t.id} commit${B(i, I, c)}`),
            a === E.MERGE)
          ) {
            let a = e.append(`circle`);
            (a.attr(`cx`, n.x),
              a.attr(`cy`, n.y),
              a.attr(`r`, s ? 5 : 6),
              a.attr(`class`, `commit ${r} ${t.id} commit${B(i, I, c)}`));
          }
          if (a === E.REVERSE) {
            let a = e.append(`path`),
              o = s ? 4 : 5;
            a.attr(
              `d`,
              `M ${n.x - o},${n.y - o}L${n.x + o},${n.y + o}M${n.x - o},${n.y + o}L${n.x + o},${n.y - o}`,
            ).attr(`class`, `commit ${r} ${t.id} commit${B(i, I, c)}`);
          }
        }
      }, `drawCommitBullet`)),
      (Re = l((e, t, n, r, i) => {
        if (
          t.type !== E.CHERRY_PICK &&
          ((t.customId && t.type === E.MERGE) || t.type !== E.MERGE) &&
          i.showCommitLabel
        ) {
          let a = e.append(`g`),
            o = a.insert(`rect`).attr(`class`, `commit-label-bkg`),
            s = a
              .append(`text`)
              .attr(`x`, r)
              .attr(`y`, n.y + 25)
              .attr(`class`, `commit-label`)
              .text(t.id),
            c = s.node()?.getBBox();
          if (
            c &&
            (o
              .attr(`x`, n.posWithOffset - c.width / 2 - F)
              .attr(`y`, n.y + 13.5)
              .attr(`width`, c.width + 2 * F)
              .attr(`height`, c.height + 2 * F),
            q === `TB` || q === `BT`
              ? (o.attr(`x`, n.x - (c.width + 4 * P + 5)).attr(`y`, n.y - 12),
                s
                  .attr(`x`, n.x - (c.width + 4 * P))
                  .attr(`y`, n.y + c.height - 12))
              : s.attr(`x`, n.posWithOffset - c.width / 2),
            i.rotateCommitLabel)
          ) {
            if (q === `TB` || q === `BT`)
              (s.attr(`transform`, `rotate(-45, ` + n.x + `, ` + n.y + `)`),
                o.attr(`transform`, `rotate(-45, ` + n.x + `, ` + n.y + `)`));
            else {
              let e = -7.5 - ((c.width + 10) / 25) * 9.5,
                t = 10 + (c.width / 25) * 8.5;
              a.attr(
                `transform`,
                `translate(` +
                  e +
                  `, ` +
                  t +
                  `) rotate(-45, ` +
                  r +
                  `, ` +
                  n.y +
                  `)`,
              );
            }
          }
        }
      }, `drawCommitLabel`)),
      (ze = l((e, t, n, r) => {
        if (t.tags.length > 0) {
          let i = 0,
            a = 0,
            o = 0,
            s = [];
          for (let r of t.tags.reverse()) {
            let t = e.insert(`polygon`),
              c = e.append(`circle`),
              l = e
                .append(`text`)
                .attr(`y`, n.y - 16 - i)
                .attr(`class`, `tag-label`)
                .text(r),
              u = l.node()?.getBBox();
            if (!u) throw Error(`Tag bbox not found`);
            ((a = Math.max(a, u.width)),
              (o = Math.max(o, u.height)),
              l.attr(`x`, n.posWithOffset - u.width / 2),
              s.push({ tag: l, hole: c, rect: t, yOffset: i }),
              (i += 20));
          }
          for (let { tag: e, hole: t, rect: i, yOffset: c } of s) {
            let s = o / 2,
              l = n.y - 19.2 - c;
            if (
              (i.attr(`class`, `tag-label-bkg`).attr(
                `points`,
                `
      ${r - a / 2 - P / 2},${l + F}  
      ${r - a / 2 - P / 2},${l - F}
      ${n.posWithOffset - a / 2 - P},${l - s - F}
      ${n.posWithOffset + a / 2 + P},${l - s - F}
      ${n.posWithOffset + a / 2 + P},${l + s + F}
      ${n.posWithOffset - a / 2 - P},${l + s + F}`,
              ),
              t
                .attr(`cy`, l)
                .attr(`cx`, r - a / 2 + P / 2)
                .attr(`r`, 1.5)
                .attr(`class`, `tag-hole`),
              q === `TB` || q === `BT`)
            ) {
              let o = r + c;
              (i
                .attr(`class`, `tag-label-bkg`)
                .attr(
                  `points`,
                  `
        ${n.x},${o + 2}
        ${n.x},${o - 2}
        ${n.x + M},${o - s - 2}
        ${n.x + M + a + 4},${o - s - 2}
        ${n.x + M + a + 4},${o + s + 2}
        ${n.x + M},${o + s + 2}`,
                )
                .attr(
                  `transform`,
                  `translate(12,12) rotate(45, ` + n.x + `,` + r + `)`,
                ),
                t
                  .attr(`cx`, n.x + P / 2)
                  .attr(`cy`, o)
                  .attr(
                    `transform`,
                    `translate(12,12) rotate(45, ` + n.x + `,` + r + `)`,
                  ),
                e
                  .attr(`x`, n.x + 5)
                  .attr(`y`, o + 3)
                  .attr(
                    `transform`,
                    `translate(14,14) rotate(45, ` + n.x + `,` + r + `)`,
                  ));
            }
          }
        }
      }, `drawCommitTags`)),
      (Be = l((e) => {
        switch (e.customType ?? e.type) {
          case E.NORMAL:
            return `commit-normal`;
          case E.REVERSE:
            return `commit-reverse`;
          case E.HIGHLIGHT:
            return `commit-highlight`;
          case E.MERGE:
            return `commit-merge`;
          case E.CHERRY_PICK:
            return `commit-cherry-pick`;
          default:
            return `commit-normal`;
        }
      }, `getCommitClassType`)),
      (Ve = l((e, t, n, r) => {
        let i = { x: 0, y: 0 };
        if (e.parents.length > 0) {
          let n = Y(e.parents);
          if (n) {
            let a = r.get(n) ?? i;
            return t === `TB`
              ? a.y + N
              : t === `BT`
                ? (r.get(e.id) ?? i).y - N
                : a.x + N;
          }
        } else if (t === `TB`) return U;
        else if (t === `BT`) return (r.get(e.id) ?? i).y - N;
        else return 0;
        return 0;
      }, `calculatePosition`)),
      (He = l((e, t, n) => {
        let r = q === `BT` && n ? t : t + M,
          i = V.get(e.branch)?.pos,
          a = q === `TB` || q === `BT` ? V.get(e.branch)?.pos : r;
        if (a === void 0 || i === void 0)
          throw Error(`Position were undefined for commit ${e.id}`);
        let o = L.has(S().theme ?? ``);
        return {
          x: a,
          y: q === `TB` || q === `BT` ? r : i + (o ? R / 2 + 1 : -2),
          posWithOffset: r,
        };
      }, `getCommitPosition`)),
      (X = l((e, t, n, r) => {
        let i = e.append(`g`).attr(`class`, `commit-bullets`),
          a = e.append(`g`).attr(`class`, `commit-labels`),
          o = q === `TB` || q === `BT` ? U : 0,
          s = [...t.keys()],
          c = r.parallelCommits ?? !1,
          u = l((e, n) => {
            let r = t.get(e)?.seq,
              i = t.get(n)?.seq;
            return r !== void 0 && i !== void 0 ? r - i : 0;
          }, `sortKeys`),
          d = s.sort(u);
        (q === `BT` && (c && Me(d, t, o), (d = d.reverse())),
          d.forEach((e) => {
            let s = t.get(e);
            if (!s) throw Error(`Commit not found for key ${e}`);
            c && (o = Ve(s, q, o, H));
            let l = He(s, o, c);
            if (n) {
              let e = Be(s),
                t = s.customType ?? s.type,
                n = V.get(s.branch)?.index ?? 0;
              (Le(i, s, l, e, n, t), Re(a, s, l, o, r), ze(a, s, l, o));
            }
            (q === `TB` || q === `BT`
              ? H.set(s.id, { x: l.x, y: l.posWithOffset })
              : H.set(s.id, { x: l.posWithOffset, y: l.y }),
              (o = q === `BT` && c ? o + N : o + N + M),
              o > K && (K = o));
          }));
      }, `drawCommits`)),
      (Ue = l((e, t, n, r, i) => {
        let a = (q === `TB` || q === `BT` ? n.x < r.x : n.y < r.y)
            ? t.branch
            : e.branch,
          o = l((e) => e.branch === a, `isOnBranchToGetCurve`),
          s = l((n) => n.seq > e.seq && n.seq < t.seq, `isBetweenCommits`);
        return [...i.values()].some((e) => s(e) && o(e));
      }, `shouldRerouteArrow`)),
      (Z = l((e, t, n = 0) => {
        let r = e + Math.abs(e - t) / 2;
        return n > 5
          ? r
          : G.every((e) => Math.abs(e - r) >= 10)
            ? (G.push(r), r)
            : Z(e, t - Math.abs(e - t) / 5, n + 1);
      }, `findLane`)),
      (We = l((e, t, n, r) => {
        let { theme: i } = S(),
          a = z.has(i ?? ``),
          o = H.get(t.id),
          s = H.get(n.id);
        if (o === void 0 || s === void 0)
          throw Error(
            `Commit positions not found for commits ${t.id} and ${n.id}`,
          );
        let c = Ue(t, n, o, s, r),
          l = ``,
          u = ``,
          d = 0,
          f = 0,
          p = V.get(n.branch)?.index;
        n.type === E.MERGE &&
          t.id !== n.parents[0] &&
          (p = V.get(t.branch)?.index);
        let m;
        if (c) {
          ((l = `A 10 10, 0, 0, 0,`),
            (u = `A 10 10, 0, 0, 1,`),
            (d = 10),
            (f = 10));
          let e = o.y < s.y ? Z(o.y, s.y) : Z(s.y, o.y),
            n = o.x < s.x ? Z(o.x, s.x) : Z(s.x, o.x);
          q === `TB`
            ? o.x < s.x
              ? (m = `M ${o.x} ${o.y} L ${n - d} ${o.y} ${u} ${n} ${o.y + f} L ${n} ${s.y - d} ${l} ${n + f} ${s.y} L ${s.x} ${s.y}`)
              : ((p = V.get(t.branch)?.index),
                (m = `M ${o.x} ${o.y} L ${n + d} ${o.y} ${l} ${n} ${o.y + f} L ${n} ${s.y - d} ${u} ${n - f} ${s.y} L ${s.x} ${s.y}`))
            : q === `BT`
              ? o.x < s.x
                ? (m = `M ${o.x} ${o.y} L ${n - d} ${o.y} ${l} ${n} ${o.y - f} L ${n} ${s.y + d} ${u} ${n + f} ${s.y} L ${s.x} ${s.y}`)
                : ((p = V.get(t.branch)?.index),
                  (m = `M ${o.x} ${o.y} L ${n + d} ${o.y} ${u} ${n} ${o.y - f} L ${n} ${s.y + d} ${l} ${n - f} ${s.y} L ${s.x} ${s.y}`))
              : o.y < s.y
                ? (m = `M ${o.x} ${o.y} L ${o.x} ${e - d} ${l} ${o.x + f} ${e} L ${s.x - d} ${e} ${u} ${s.x} ${e + f} L ${s.x} ${s.y}`)
                : ((p = V.get(t.branch)?.index),
                  (m = `M ${o.x} ${o.y} L ${o.x} ${e + d} ${u} ${o.x + f} ${e} L ${s.x - d} ${e} ${l} ${s.x} ${e - f} L ${s.x} ${s.y}`));
        } else
          ((l = `A 20 20, 0, 0, 0,`),
            (u = `A 20 20, 0, 0, 1,`),
            (d = 20),
            (f = 20),
            q === `TB`
              ? (o.x < s.x &&
                  (m =
                    n.type === E.MERGE && t.id !== n.parents[0]
                      ? `M ${o.x} ${o.y} L ${o.x} ${s.y - d} ${l} ${o.x + f} ${s.y} L ${s.x} ${s.y}`
                      : `M ${o.x} ${o.y} L ${s.x - d} ${o.y} ${u} ${s.x} ${o.y + f} L ${s.x} ${s.y}`),
                o.x > s.x &&
                  ((l = `A 20 20, 0, 0, 0,`),
                  (u = `A 20 20, 0, 0, 1,`),
                  (d = 20),
                  (f = 20),
                  (m =
                    n.type === E.MERGE && t.id !== n.parents[0]
                      ? `M ${o.x} ${o.y} L ${o.x} ${s.y - d} ${u} ${o.x - f} ${s.y} L ${s.x} ${s.y}`
                      : `M ${o.x} ${o.y} L ${s.x + d} ${o.y} ${l} ${s.x} ${o.y + f} L ${s.x} ${s.y}`)),
                o.x === s.x && (m = `M ${o.x} ${o.y} L ${s.x} ${s.y}`))
              : q === `BT`
                ? (o.x < s.x &&
                    (m =
                      n.type === E.MERGE && t.id !== n.parents[0]
                        ? `M ${o.x} ${o.y} L ${o.x} ${s.y + d} ${u} ${o.x + f} ${s.y} L ${s.x} ${s.y}`
                        : `M ${o.x} ${o.y} L ${s.x - d} ${o.y} ${l} ${s.x} ${o.y - f} L ${s.x} ${s.y}`),
                  o.x > s.x &&
                    ((l = `A 20 20, 0, 0, 0,`),
                    (u = `A 20 20, 0, 0, 1,`),
                    (d = 20),
                    (f = 20),
                    (m =
                      n.type === E.MERGE && t.id !== n.parents[0]
                        ? `M ${o.x} ${o.y} L ${o.x} ${s.y + d} ${l} ${o.x - f} ${s.y} L ${s.x} ${s.y}`
                        : `M ${o.x} ${o.y} L ${s.x + d} ${o.y} ${u} ${s.x} ${o.y - f} L ${s.x} ${s.y}`)),
                  o.x === s.x && (m = `M ${o.x} ${o.y} L ${s.x} ${s.y}`))
                : (o.y < s.y &&
                    (m =
                      n.type === E.MERGE && t.id !== n.parents[0]
                        ? `M ${o.x} ${o.y} L ${s.x - d} ${o.y} ${u} ${s.x} ${o.y + f} L ${s.x} ${s.y}`
                        : `M ${o.x} ${o.y} L ${o.x} ${s.y - d} ${l} ${o.x + f} ${s.y} L ${s.x} ${s.y}`),
                  o.y > s.y &&
                    (m =
                      n.type === E.MERGE && t.id !== n.parents[0]
                        ? `M ${o.x} ${o.y} L ${s.x - d} ${o.y} ${l} ${s.x} ${o.y - f} L ${s.x} ${s.y}`
                        : `M ${o.x} ${o.y} L ${o.x} ${s.y + d} ${u} ${o.x + f} ${s.y} L ${s.x} ${s.y}`),
                  o.y === s.y && (m = `M ${o.x} ${o.y} L ${s.x} ${s.y}`)));
        if (m === void 0) throw Error(`Line definition not found`);
        e.append(`path`)
          .attr(`d`, m)
          .attr(`class`, `arrow arrow` + B(p, I, a));
      }, `drawArrow`)),
      (Ge = l((e, t) => {
        let n = e.append(`g`).attr(`class`, `commit-arrows`);
        [...t.keys()].forEach((e) => {
          let r = t.get(e);
          r.parents &&
            r.parents.length > 0 &&
            r.parents.forEach((e) => {
              We(n, t.get(e), r, t);
            });
        });
      }, `drawArrows`)),
      (Ke = l((e, t, n, r) => {
        let { look: i, theme: a, themeVariables: o } = S(),
          { dropShadow: s, THEME_COLOR_LIMIT: c } = o,
          l = L.has(a ?? ``),
          u = z.has(a ?? ``),
          d = e.append(`g`);
        t.forEach((e, t) => {
          let a = B(t, l ? c : I, u),
            o = V.get(e.name)?.pos;
          if (o === void 0)
            throw Error(`Position not found for branch ${e.name}`);
          let f = q === `TB` || q === `BT` ? o : l ? o + R / 2 + 1 : o - 2,
            p = d.append(`line`);
          (p.attr(`x1`, 0),
            p.attr(`y1`, f),
            p.attr(`x2`, K),
            p.attr(`y2`, f),
            p.attr(`class`, `branch branch` + a),
            q === `TB`
              ? (p.attr(`y1`, U),
                p.attr(`x1`, o),
                p.attr(`y2`, K),
                p.attr(`x2`, o))
              : q === `BT` &&
                (p.attr(`y1`, K),
                p.attr(`x1`, o),
                p.attr(`y2`, U),
                p.attr(`x2`, o)),
            G.push(f));
          let m = e.name,
            h = J(m),
            g = d.insert(`rect`),
            _ = d
              .insert(`g`)
              .attr(`class`, `branchLabel`)
              .insert(`g`)
              .attr(`class`, `label branch-label` + a);
          _.node().appendChild(h);
          let v = h.getBBox(),
            y = l ? 0 : 4,
            b = l ? 16 : 0,
            x = l ? R : 0;
          (i === `neo` && g.attr(`data-look`, `neo`),
            g
              .attr(`class`, `branchLabelBkg label` + a)
              .attr(
                `style`,
                i === `neo` ? `filter:${l ? `url(#${r}-drop-shadow)` : s}` : ``,
              )
              .attr(`rx`, y)
              .attr(`ry`, y)
              .attr(`x`, -v.width - 4 - (n.rotateCommitLabel === !0 ? 30 : 0))
              .attr(`y`, -v.height / 2 + 10)
              .attr(`width`, v.width + 18 + b)
              .attr(`height`, v.height + 4 + x),
            _.attr(
              `transform`,
              `translate(` +
                (-v.width -
                  14 -
                  (n.rotateCommitLabel === !0 ? 30 : 0) +
                  b / 2) +
                `, ` +
                (f - v.height / 2 - 2) +
                `)`,
            ),
            q === `TB`
              ? (g.attr(`x`, o - v.width / 2 - 10).attr(`y`, 0),
                _.attr(
                  `transform`,
                  `translate(` + (o - v.width / 2 - 5) + `, 0)`,
                ),
                l &&
                  (g.attr(`transform`, `translate(${-b / 2 - 3}, ${-x - 10})`),
                  _.attr(
                    `transform`,
                    `translate(` +
                      (o - v.width / 2 - 5) +
                      `, ` +
                      (-x * 2 + 7) +
                      `)`,
                  )))
              : q === `BT`
                ? (g.attr(`x`, o - v.width / 2 - 10).attr(`y`, K),
                  _.attr(
                    `transform`,
                    `translate(` + (o - v.width / 2 - 5) + `, ` + K + `)`,
                  ),
                  l &&
                    (g.attr(`transform`, `translate(${-b / 2 - 3}, ${x + 10})`),
                    _.attr(
                      `transform`,
                      `translate(` +
                        (o - v.width / 2 - 5) +
                        `, ` +
                        (K + x * 2 + 4) +
                        `)`,
                    )))
                : g.attr(
                    `transform`,
                    `translate(-19, ` + (f - 12 - x / 2) + `)`,
                  ));
        });
      }, `drawBranches`)),
      (qe = l(function (e, t, n, r, i) {
        return (
          V.set(e, { pos: t, index: n }),
          (t +=
            50 + (i ? 40 : 0) + (q === `TB` || q === `BT` ? r.width / 2 : 0)),
          t
        );
      }, `setBranchPosition`)),
      (Je = {
        draw: l(function (e, t, i, o) {
          (Ae(),
            n.debug(
              `in gitgraph renderer`,
              e +
                `
`,
              `id:`,
              t,
              i,
            ));
          let s = o.db;
          if (!s.getConfig) {
            n.error(`getConfig method is not available on db`);
            return;
          }
          let c = s.getConfig(),
            l = c.rotateCommitLabel ?? !1;
          W = s.getCommits();
          let u = s.getBranchesAsObjArray();
          q = s.getDirection();
          let d = r(`[id="${t}"]`),
            { look: f, theme: m, themeVariables: h } = S(),
            {
              useGradient: g,
              gradientStart: _,
              gradientStop: v,
              filterColor: y,
            } = h;
          if (g) {
            let e = d
              .append(`defs`)
              .append(`linearGradient`)
              .attr(`id`, t + `-gradient`)
              .attr(`gradientUnits`, `objectBoundingBox`)
              .attr(`x1`, `0%`)
              .attr(`y1`, `0%`)
              .attr(`x2`, `100%`)
              .attr(`y2`, `0%`);
            (e
              .append(`stop`)
              .attr(`offset`, `0%`)
              .attr(`stop-color`, _)
              .attr(`stop-opacity`, 1),
              e
                .append(`stop`)
                .attr(`offset`, `100%`)
                .attr(`stop-color`, v)
                .attr(`stop-opacity`, 1));
          }
          f === `neo` &&
            L.has(m ?? ``) &&
            d
              .append(`defs`)
              .append(`filter`)
              .attr(`id`, t + `-drop-shadow`)
              .attr(`height`, `130%`)
              .attr(`width`, `130%`)
              .append(`feDropShadow`)
              .attr(`dx`, `4`)
              .attr(`dy`, `4`)
              .attr(`stdDeviation`, 0)
              .attr(`flood-opacity`, `0.06`)
              .attr(`flood-color`, y);
          let b = 0;
          (u.forEach((e, t) => {
            let n = J(e.name),
              r = d.append(`g`),
              i = r.insert(`g`).attr(`class`, `branchLabel`),
              a = i.insert(`g`).attr(`class`, `label branch-label`);
            a.node()?.appendChild(n);
            let o = n.getBBox();
            ((b = qe(e.name, b, t, o, l)), a.remove(), i.remove(), r.remove());
          }),
            X(d, W, !1, c),
            c.showBranches && Ke(d, u, c, t),
            Ge(d, W),
            X(d, W, !0, c),
            a.insertTitle(
              d,
              `gitTitleText`,
              c.titleTopMargin ?? 0,
              s.getDiagramTitle(),
            ),
            p(void 0, d, c.diagramPadding, c.useMaxWidth));
        }, `draw`),
      }),
      (Q = 8),
      ($ = new Set([`redux`, `redux-dark`, `redux-color`, `redux-dark-color`])),
      (Ye = new Set([`redux-color`, `redux-dark-color`])),
      (Xe = new Set([`neo`, `neo-dark`])),
      (Ze = new Set([`dark`, `redux-dark`, `redux-dark-color`, `neo-dark`])),
      (Qe = new Set([
        `redux`,
        `redux-dark`,
        `redux-color`,
        `redux-dark-color`,
        `neo`,
        `neo-dark`,
      ])),
      ($e = l((e) => {
        let { svgId: t } = e,
          n = ``;
        if (e.useGradient && t)
          for (let r = 0; r < e.THEME_COLOR_LIMIT; r++)
            n += `
      .label${r}  { fill: ${e.mainBkg}; stroke: url(${t}-gradient); stroke-width: ${e.strokeWidth};}
             `;
        return n;
      }, `genGitGraphGradient`)),
      (et = l((e) => {
        let { theme: t, themeVariables: n } = h(),
          { borderColorArray: r } = n,
          i = $.has(t);
        if (Xe.has(t)) {
          let t = ``;
          for (let n = 0; n < e.THEME_COLOR_LIMIT; n++)
            if (n === 0)
              t += `
        .branch-label${n} { fill: ${e.nodeBorder};}
        .commit${n} { stroke: ${e.nodeBorder};   }
        .commit-highlight${n} { stroke: ${e.nodeBorder}; fill: ${e.nodeBorder}; }
        .arrow${n} { stroke: ${e.nodeBorder}; }
        .commit-bullets { fill: ${e.nodeBorder}; }
        .commit-cherry-pick${n} { stroke: ${e.nodeBorder}; }
        ${$e(e)}`;
            else {
              let r = n % Q;
              t += `
        .branch-label${n} { fill: ${e[`gitBranchLabel` + r]}; }
        .commit${n} { stroke: ${e[`git` + r]}; fill: ${e[`git` + r]}; }
        .commit-highlight${n} { stroke: ${e[`gitInv` + r]}; fill: ${e[`gitInv` + r]}; }
        .arrow${n} { stroke: ${e[`git` + r]}; }
        `;
            }
          return t;
        }
        if (Ye.has(t)) {
          let n = ``;
          for (let a = 0; a < e.THEME_COLOR_LIMIT; a++)
            if (a === 0)
              n += `
        .branch-label${a} { fill: ${e.nodeBorder}; ${i ? `font-weight:${e.noteFontWeight}` : ``} }
        .commit${a} { stroke: ${e.nodeBorder}; }
        .commit-highlight${a} { stroke: ${e.nodeBorder}; fill: ${e.mainBkg}; }
        .label${a}  { fill: ${e.mainBkg}; stroke: ${e.nodeBorder}; stroke-width: ${e.strokeWidth}; ${i ? `font-weight:${e.noteFontWeight}` : ``} }
        .arrow${a} { stroke: ${e.nodeBorder}; }
        .commit-bullets { fill: ${e.nodeBorder}; }
        `;
            else {
              let o = a % r.length;
              n += `
        .branch-label${a} { fill: ${e.nodeBorder}; ${i ? `font-weight:${e.noteFontWeight}` : ``} }
        .commit${a} { stroke: ${r[o]}; fill: ${r[o]}; }
        .commit-highlight${a} { stroke: ${r[o]}; fill: ${r[o]}; }
        .label${a}  { fill: ${Ze.has(t) ? e.mainBkg : r[o]}; stroke: ${r[o]};  stroke-width: ${e.strokeWidth}; }
        .arrow${a} { stroke: ${r[o]}; }
        `;
            }
          return n;
        }
        {
          let t = ``;
          for (let n = 0; n < e.THEME_COLOR_LIMIT; n++)
            t += `
        .branch-label${n} { fill: ${e.nodeBorder}; ${i ? `font-weight:${e.noteFontWeight}` : ``} }
        .commit${n} { stroke: ${e.nodeBorder};   }
        .commit-highlight${n} { stroke: ${e.nodeBorder}; fill: ${e.nodeBorder}; }
        .label${n}  { fill: ${e.mainBkg}; stroke: ${e.nodeBorder}; stroke-width: ${e.strokeWidth}; ${i ? `font-weight:${e.noteFontWeight}` : ``}}
        .arrow${n} { stroke: ${e.nodeBorder}; }
        .commit-bullets { fill: ${e.nodeBorder}; }
        .commit-cherry-pick${n} { stroke: ${e.nodeBorder}; }
        `;
          return t;
        }
      }, `genColor`)),
      (tt = l(
        (e) =>
          `${Array.from({ length: e.THEME_COLOR_LIMIT }, (e, t) => t).map(
            (t) => {
              let n = t % Q;
              return `
        .branch-label${t} { fill: ${e[`gitBranchLabel` + n]}; }
        .commit${t} { stroke: ${e[`git` + n]}; fill: ${e[`git` + n]}; }
        .commit-highlight${t} { stroke: ${e[`gitInv` + n]}; fill: ${e[`gitInv` + n]}; }
        .label${t}  { fill: ${e[`git` + n]}; }
        .arrow${t} { stroke: ${e[`git` + n]}; }
        `;
            },
          ).join(`
`)}`,
        `normalTheme`,
      )),
      (nt = {
        parser: Oe,
        db: j,
        renderer: Je,
        styles: l((e) => {
          let { theme: t } = h(),
            n = Qe.has(t);
          return `
  .commit-id,
  .commit-msg,
  .branch-label {
    fill: lightgrey;
    color: lightgrey;
    font-family: 'trebuchet ms', verdana, arial, sans-serif;
    font-family: var(--mermaid-font-family);
  }
  
  ${n ? et(e) : tt(e)}

  .branch {
    stroke-width: ${e.strokeWidth};
    stroke: ${e.commitLineColor ?? e.lineColor};
    stroke-dasharray:  ${n ? `4 2` : `2`};
  }
  .commit-label { font-size: ${e.commitLabelFontSize}; fill: ${n ? e.nodeBorder : e.commitLabelColor}; ${n ? `font-weight:${e.noteFontWeight};` : ``}}
  .commit-label-bkg { font-size: ${e.commitLabelFontSize}; fill: ${n ? `transparent` : e.commitLabelBackground}; opacity: ${n ? `` : 0.5};  }
  .tag-label { font-size: ${e.tagLabelFontSize}; fill: ${e.tagLabelColor};}
  .tag-label-bkg { fill: ${n ? e.mainBkg : e.tagLabelBackground}; stroke: ${n ? e.nodeBorder : e.tagLabelBorder}; ${n ? `filter:${e.dropShadow}` : ``}  }
  .tag-hole { fill: ${e.textColor}; }

  .commit-merge {
    stroke: ${n ? e.mainBkg : e.primaryColor};
    fill: ${n ? e.mainBkg : e.primaryColor};
  }
  .commit-reverse {
    stroke: ${n ? e.mainBkg : e.primaryColor};
    fill: ${n ? e.mainBkg : e.primaryColor};
    stroke-width: ${n ? e.strokeWidth : 3};
  }
  .commit-highlight-outer {
  }
  .commit-highlight-inner {
    stroke: ${n ? e.mainBkg : e.primaryColor};
    fill: ${n ? e.mainBkg : e.primaryColor};
  }

  .arrow {
    /* Intentional: neo themes keep the bold 8px arrow (like classic themes); only redux-geometry themes use the thinner options.strokeWidth. */
    stroke-width: ${$.has(t) ? e.strokeWidth : 8};
    stroke-linecap: round;
    fill: none
  }
  .gitTitleText {
    text-anchor: middle;
    font-size: 18px;
    fill: ${e.textColor};
  }
`;
        }, `getStyles`),
      }));
  }))();
}
rt();
export { nt as diagram };
//# sourceMappingURL=gitGraphDiagram-IHSO6WYX-b5d7e4986fb3.js.map
