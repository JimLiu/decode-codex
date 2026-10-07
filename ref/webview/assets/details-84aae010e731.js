import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Fh as t,
  Hcn as n,
  Nin as r,
  Oin as i,
  Ph as a,
  Ucn as o,
  eln as s,
  sfn as c,
} from "./app-shared-122c56612a72.js";
function l(e) {
  let t = (0, m.c)(8),
    { output: n } = e;
  if (n.length === 0) return null;
  let i, a, o;
  if (t[0] !== n) {
    let e = n.filter(p),
      s = n.filter(f);
    ((i = `font-normal`),
      (a =
        e.length > 0
          ? (0, h.jsxs)(`div`, {
              className: `rounded-3xl bg-execution-output p-4 text-xs`,
              children: [
                (0, h.jsx)(`div`, {
                  className: `mb-1 text-execution-output-label select-none`,
                  children: (0, h.jsx)(r, {
                    id: `chatgpt.pythonExecution.streamsLabel`,
                    defaultMessage: `STDOUT/STDERR`,
                    description: `Short label above printed output and warnings in expanded Python analysis in a ChatGPT conversation. STDOUT and STDERR are the technical names for standard output and standard error.`,
                  }),
                }),
                (0, h.jsx)(`pre`, {
                  className: `overflow-auto font-mono text-sm/6 text-execution-output outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset`,
                  dir: `ltr`,
                  tabIndex: 0,
                  children: e.map(d),
                }),
              ],
            })
          : null),
      (o = s.map(u)),
      (t[0] = n),
      (t[1] = i),
      (t[2] = a),
      (t[3] = o));
  } else ((i = t[1]), (a = t[2]), (o = t[3]));
  let s;
  return (
    t[4] !== i || t[5] !== a || t[6] !== o
      ? ((s = (0, h.jsxs)(`div`, { className: i, children: [a, o] })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o),
        (t[7] = s))
      : (s = t[7]),
    s
  );
}
function u(e, t) {
  let { kind: i, text: a } = e;
  return (0, h.jsxs)(
    `div`,
    {
      className:
        i === `error`
          ? `border-t border-default bg-execution-traceback`
          : `rounded-3xl bg-execution-output p-4 text-xs`,
      children: [
        i === `result`
          ? (0, h.jsx)(`div`, {
              className: `mb-1 text-execution-output-label select-none`,
              children: (0, h.jsx)(r, {
                id: `chatgpt.pythonExecution.resultLabel`,
                defaultMessage: `Result`,
                description: `Short label above the final value returned by expanded Python analysis in a ChatGPT conversation`,
              }),
            })
          : null,
        (0, h.jsx)(`pre`, {
          className: n(
            `overflow-auto font-mono outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset`,
            i === `error`
              ? `max-h-64 border-s-4 border-text-danger p-2 text-xs/4 text-execution-traceback`
              : `text-sm/6 text-execution-output`,
          ),
          dir: `ltr`,
          tabIndex: 0,
          children: a,
        }),
      ],
    },
    t,
  );
}
function d(e, t) {
  let { kind: n, text: r } = e;
  return (0, h.jsx)(
    `span`,
    {
      className: n === `stderr` ? `text-execution-output-error` : void 0,
      children: r,
    },
    t,
  );
}
function f(e) {
  let { kind: t } = e;
  return t === `result` || t === `error`;
}
function p(e) {
  let { kind: t } = e;
  return t === `stdout` || t === `stderr`;
}
var m, h;
function g() {
  return (g = e(() => {
    ((m = c()), o(), i(), (h = s()));
  }))();
}
function _(e) {
  let t = (0, v.c)(7),
    { item: n } = e,
    i;
  t[0] === n.code
    ? (i = t[1])
    : ((i =
        n.code.length > 0
          ? (0, y.jsx)(a, {
              content: n.code,
              language: `python`,
              title: (0, y.jsx)(r, {
                id: `chatgpt.pythonExecution.language`,
                defaultMessage: `Python`,
                description: `Programming language heading above the read-only source of a Python analysis`,
              }),
            })
          : null),
      (t[0] = n.code),
      (t[1] = i));
  let o;
  t[2] === n.output
    ? (o = t[3])
    : ((o = (0, y.jsx)(l, { output: n.output })),
      (t[2] = n.output),
      (t[3] = o));
  let s;
  return (
    t[4] !== i || t[5] !== o
      ? ((s = (0, y.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-2`,
          children: [i, o],
        })),
        (t[4] = i),
        (t[5] = o),
        (t[6] = s))
      : (s = t[6]),
    s
  );
}
var v, y;
function b() {
  return (b = e(() => {
    ((v = c()), i(), t(), g(), (y = s()));
  }))();
}
export { b as n, _ as t };
//# sourceMappingURL=details-84aae010e731.js.map
