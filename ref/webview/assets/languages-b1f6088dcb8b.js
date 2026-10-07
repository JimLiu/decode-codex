const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./shell-d2f5d33d6a1d.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./swift-8dfd81d616cd.js",
      "./dist-b0de6b20976c.js",
      "./dist-77181470b2d2.js",
      "./dist-c49309ceeb35.js",
      "./dist-ad7e2bb8433e.js",
      "./dist-83074df72a1b.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./dist-1076559b25b8.js",
      "./dist-7245609933d2.js",
      "./dist-f994ce701e95.js",
      "./dist-33bbf047d197.js",
      "./dist-15e5c1229202.js",
      "./dist-408949a46fb2.js",
      "./dist-77bc64a239d3.js",
      "./dist-38dcc2451bea.js",
      "./dist-d3710a9a39fa.js",
      "./dist-340268e76fe9.js",
      "./dist-ac3998183fb3.js",
      "./dist-e7e85f6eb8a7.js",
      "./dist-d7965aef2585.js",
      "./dist-62d83e6f57b7.js",
      "./dist-e8884c8f67ea.js",
      "./dist-9a2f61daa4d5.js",
      "./dist-706e57ae64c2.js",
      "./dist-1714c9e08bb0.js",
      "./dist-6dc51e45fe04.js",
      "./dist-e6520ab9935c.js",
      "./dist-b131cafad4eb.js",
      "./dist-b9a066e33b64.js",
      "./ruby-4b369efc8a8f.js",
      "./haskell-99fa71648973.js",
      "./clike-ce9cd077a325.js",
      "./vb-22c198681731.js",
      "./r-e2816acf1612.js",
      "./lua-2129c39c5c75.js",
      "./perl-f304e93a1a94.js",
      "./commonlisp-7766ebc65967.js",
      "./clojure-c69d8cb25c09.js",
      "./mllike-18ec050dd84d.js",
      "./powershell-242ce14e5ebb.js",
      "./verilog-6d1b0f2b4c27.js",
      "./dockerfile-52b80bf56b3a.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { $un as t, Qun as n } from "./app-shared-122c56612a72.js";
import { T as r, c as i, o as a } from "./dist-83074df72a1b.js";
function o(e) {
  return Object.hasOwn(d, e);
}
function s(e) {
  if (f.has(e)) return Promise.resolve(f.get(e) ?? null);
  let t = p.get(e);
  if (t != null) return t;
  if (!Object.hasOwn(d, e)) return Promise.resolve(null);
  let n = Promise.resolve(d[e]())
    .then((t) => (f.set(e, t), t))
    .catch(() => null)
    .finally(() => {
      p.delete(e);
    });
  return (p.set(e, n), n);
}
function c(e) {
  return f.get(e) ?? null;
}
function l(e) {
  return new a(i.define(e));
}
var u, d, f, p;
function m() {
  return (m = e(() => {
    (r(),
      t(),
      (u = () =>
        n(
          () => import(`./shell-d2f5d33d6a1d.js`).then((e) => l(e.shell)),
          __vite__mapDeps([0, 1]),
          import.meta.url,
        )),
      (d = {
        bash: u,
        zsh: u,
        swift: () =>
          n(
            () => import(`./swift-8dfd81d616cd.js`).then((e) => l(e.swift)),
            __vite__mapDeps([2, 1]),
            import.meta.url,
          ),
        css: () =>
          n(
            () => import(`./dist-b0de6b20976c.js`).then((e) => e.css()),
            __vite__mapDeps([3, 4, 1, 5, 6, 7, 8, 9]),
            import.meta.url,
          ),
        html: () =>
          n(
            () => import(`./dist-1076559b25b8.js`).then((e) => e.html()),
            __vite__mapDeps([10, 11, 1, 5, 6, 7, 8, 9, 4, 12, 13, 14]),
            import.meta.url,
          ),
        javascript: () =>
          n(
            () =>
              import(`./dist-408949a46fb2.js`).then((e) =>
                e.javascript({ jsx: !0, typescript: !1 }),
              ),
            __vite__mapDeps([15, 12, 1, 5, 7, 8, 9, 13, 14, 6]),
            import.meta.url,
          ),
        typescript: () =>
          n(
            () =>
              import(`./dist-408949a46fb2.js`).then((e) =>
                e.javascript({ jsx: !0, typescript: !0 }),
              ),
            __vite__mapDeps([15, 12, 1, 5, 7, 8, 9, 13, 14, 6]),
            import.meta.url,
          ),
        json: () =>
          n(
            () => import(`./dist-77bc64a239d3.js`).then((e) => e.json()),
            __vite__mapDeps([16, 17, 1, 5, 6, 7, 8, 9]),
            import.meta.url,
          ),
        python: () =>
          n(
            () => import(`./dist-d3710a9a39fa.js`).then((e) => e.python()),
            __vite__mapDeps([18, 1, 5, 7, 8, 9, 13, 19, 6]),
            import.meta.url,
          ),
        sql: () =>
          n(
            () => import(`./dist-ac3998183fb3.js`).then((e) => e.sql()),
            __vite__mapDeps([20, 1, 5, 6, 7, 8, 9, 13]),
            import.meta.url,
          ),
        go: () =>
          n(
            () => import(`./dist-e7e85f6eb8a7.js`).then((e) => e.go()),
            __vite__mapDeps([21, 1, 5, 7, 8, 9, 22, 6, 13]),
            import.meta.url,
          ),
        yaml: () =>
          n(
            () => import(`./dist-62d83e6f57b7.js`).then((e) => e.yaml()),
            __vite__mapDeps([23, 1, 5, 6, 7, 8, 9]),
            import.meta.url,
          ),
        java: () =>
          n(
            () => import(`./dist-e8884c8f67ea.js`).then((e) => e.java()),
            __vite__mapDeps([24, 1, 7, 8, 9, 5, 25, 6]),
            import.meta.url,
          ),
        rust: () =>
          n(
            () => import(`./dist-706e57ae64c2.js`).then((e) => e.rust()),
            __vite__mapDeps([26, 1, 7, 8, 9, 5, 27, 6]),
            import.meta.url,
          ),
        cpp: () =>
          n(
            () => import(`./dist-6dc51e45fe04.js`).then((e) => e.cpp()),
            __vite__mapDeps([28, 1, 5, 6, 7, 8, 9]),
            import.meta.url,
          ),
        php: () =>
          n(
            () => import(`./dist-e6520ab9935c.js`).then((e) => e.php()),
            __vite__mapDeps([29, 1, 5, 6, 7, 8, 9, 11, 4, 12, 13, 14]),
            import.meta.url,
          ),
        xml: () =>
          n(
            () => import(`./dist-b131cafad4eb.js`).then((e) => e.xml()),
            __vite__mapDeps([30, 1, 5, 6, 7, 8, 9]),
            import.meta.url,
          ),
        vue: () =>
          n(
            () => import(`./dist-b9a066e33b64.js`).then((e) => e.vue()),
            __vite__mapDeps([31, 1, 5, 6, 7, 8, 9, 11, 4, 12, 13, 14]),
            import.meta.url,
          ),
        ruby: () =>
          n(
            () => import(`./ruby-4b369efc8a8f.js`).then((e) => l(e.ruby)),
            __vite__mapDeps([32, 1]),
            import.meta.url,
          ),
        haskell: () =>
          n(
            () => import(`./haskell-99fa71648973.js`).then((e) => l(e.haskell)),
            __vite__mapDeps([33, 1]),
            import.meta.url,
          ),
        kotlin: () =>
          n(
            () => import(`./clike-ce9cd077a325.js`).then((e) => l(e.kotlin)),
            __vite__mapDeps([34, 1]),
            import.meta.url,
          ),
        csharp: () =>
          n(
            () => import(`./clike-ce9cd077a325.js`).then((e) => l(e.csharp)),
            __vite__mapDeps([34, 1]),
            import.meta.url,
          ),
        vb: () =>
          n(
            () => import(`./vb-22c198681731.js`).then((e) => l(e.vb)),
            __vite__mapDeps([35, 1]),
            import.meta.url,
          ),
        c: () =>
          n(
            () => import(`./clike-ce9cd077a325.js`).then((e) => l(e.c)),
            __vite__mapDeps([34, 1]),
            import.meta.url,
          ),
        objectivec: () =>
          n(
            () =>
              import(`./clike-ce9cd077a325.js`).then((e) => l(e.objectiveC)),
            __vite__mapDeps([34, 1]),
            import.meta.url,
          ),
        r: () =>
          n(
            () => import(`./r-e2816acf1612.js`).then((e) => l(e.r)),
            __vite__mapDeps([36, 1]),
            import.meta.url,
          ),
        lua: () =>
          n(
            () => import(`./lua-2129c39c5c75.js`).then((e) => l(e.lua)),
            __vite__mapDeps([37, 1]),
            import.meta.url,
          ),
        dart: () =>
          n(
            () => import(`./clike-ce9cd077a325.js`).then((e) => l(e.dart)),
            __vite__mapDeps([34, 1]),
            import.meta.url,
          ),
        scala: () =>
          n(
            () => import(`./clike-ce9cd077a325.js`).then((e) => l(e.scala)),
            __vite__mapDeps([34, 1]),
            import.meta.url,
          ),
        perl: () =>
          n(
            () => import(`./perl-f304e93a1a94.js`).then((e) => l(e.perl)),
            __vite__mapDeps([38, 1]),
            import.meta.url,
          ),
        commonlisp: () =>
          n(
            () =>
              import(`./commonlisp-7766ebc65967.js`).then((e) =>
                l(e.commonLisp),
              ),
            __vite__mapDeps([39, 1]),
            import.meta.url,
          ),
        clojure: () =>
          n(
            () => import(`./clojure-c69d8cb25c09.js`).then((e) => l(e.clojure)),
            __vite__mapDeps([40, 1]),
            import.meta.url,
          ),
        ocaml: () =>
          n(
            () => import(`./mllike-18ec050dd84d.js`).then((e) => l(e.oCaml)),
            __vite__mapDeps([41, 1]),
            import.meta.url,
          ),
        powershell: () =>
          n(
            () =>
              import(`./powershell-242ce14e5ebb.js`).then((e) =>
                l(e.powerShell),
              ),
            __vite__mapDeps([42, 1]),
            import.meta.url,
          ),
        verilog: () =>
          n(
            () => import(`./verilog-6d1b0f2b4c27.js`).then((e) => l(e.verilog)),
            __vite__mapDeps([43, 1]),
            import.meta.url,
          ),
        dockerfile: () =>
          n(
            () =>
              import(`./dockerfile-52b80bf56b3a.js`).then((e) =>
                l(e.dockerFile),
              ),
            __vite__mapDeps([44, 1]),
            import.meta.url,
          ),
      }),
      (f = new Map()),
      (p = new Map()));
  }))();
}
export { m as i, c as n, o as r, s as t };
//# sourceMappingURL=languages-b1f6088dcb8b.js.map
