function e(e, t) {
  let { start: n, end: r } = t,
    i = [],
    a = [],
    o = [...e.matchAll(/\\(?:[a-zA-Z]+|[^])|[{}]/g)];
  for (let e of o) {
    let t = e.index + e[0].length;
    if (e[0].startsWith(`\\`) && e.index < r && t > n)
      ((n = Math.min(n, e.index)), (r = Math.max(r, t)));
    else if (e[0] === `{`) a.push(e.index);
    else if (e[0] === `}`) {
      let e = a.pop();
      e != null && i.push({ start: e, end: t });
    }
  }
  for (let t of o) {
    if (!t[0].startsWith(`\\`) || t.index >= r || t.index + t[0].length <= n)
      continue;
    let a = t.index + t[0].length,
      o = 0;
    if (
      (/^\\(?:[dt]?frac|binom|overset|underset)$/.test(t[0])
        ? (o = 2)
        : /^\\(?:sqrt|mathbf|boldsymbol|bm|mathrm|mathit|mathsf|mathtt|mathcal|mathbb|mathfrak|mathnormal|mathscr|operatorname|text|textrm|textbf|textit|vec|hat|widehat|bar|overline|underline|tilde|widetilde|dot|ddot)$/.test(
            t[0],
          ) && (o = 1),
      t[0] === `\\sqrt` && e[a] === `[`)
    ) {
      let t = e.indexOf(`]`, a);
      t >= 0 && (a = t + 1);
    }
    for (let t = o; t > 0; --t) {
      for (; /\s/.test(e[a] ?? ``); ) a += 1;
      a =
        i.find((e) => e.start === a)?.end ??
        a + (e.slice(a).match(/^(?:\\[a-zA-Z]+|\\[^]|[^])/u)?.[0].length ?? 0);
    }
    r = Math.max(r, a);
  }
  for (let e of i)
    ((n <= e.start && r > e.start && r < e.end) ||
      (n > e.start && n < e.end && r >= e.end)) &&
      ((n = Math.min(n, e.start)), (r = Math.max(r, e.end)));
  return { start: n, end: r };
}
function t(t, n, r, i) {
  let a;
  try {
    a = new RegExp(n, `giu`);
  } catch {
    return { offsets: [], totalMatches: 0, error: `invalid-regex` };
  }
  let o = 0,
    s = r;
  return {
    offsets: t.map((t, n) => {
      a.lastIndex = 0;
      let r = [],
        c = [],
        l = (e) => {
          ((o += 1), s > 0 && (r.push(e), --s));
        };
      for (let r of t.matchAll(a)) {
        if (r[0].length === 0) continue;
        let a = { start: r.index, end: r.index + r[0].length };
        i?.[n] ? c.push(e(t, a)) : l(a);
      }
      let u;
      for (let e of c.sort((e, t) => e.start - t.start))
        u != null && e.start < u.end
          ? (u.end = Math.max(u.end, e.end))
          : (u != null && l(u), (u = e));
      return (u != null && l(u), r);
    }),
    totalMatches: o,
  };
}
self.onmessage = (e) => {
  let { texts: n, query: r, maxMatches: i, mathTexts: a } = e.data;
  self.postMessage(t(n, r, i, a));
};
//# sourceMappingURL=regex-search.worker-93adb92b59ce.js.map
