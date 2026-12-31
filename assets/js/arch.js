/* A cusped Rajasthani arch cut out of a maroon wall, drawn to any size. Used by the website and the PDF. */
function cuspedArch({ W, H, m, small, top = 70, rise = .36, max = .3 }) {
  const x0 = m, x1 = W - m, cx = W / 2, ah = Math.min((x1 - x0) * rise, H * max), ys = top + ah, n = small ? 4 : 5, pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n * .93, a = t * Math.PI / 2;
    pts.push([x0 + (cx - x0) * ((1 - Math.cos(a)) * .8 + t * .2), ys - ah * (Math.sin(a) * .72 + t * .28)]);
  }
  const f = v => v.toFixed(1), arc = (a, b) => { const r = Math.hypot(b[0] - a[0], b[1] - a[1]) * .54; return `A${f(r)} ${f(r)} 0 0 1 ${f(b[0])} ${f(b[1])}` };
  const e = pts[n], g = cx - e[0], R = pts.map(p => [2 * cx - p[0], p[1]]).reverse();
  let d = `M${f(x0)} ${H + 20}V${f(ys)}`;
  for (let i = 1; i <= n; i++) d += arc(pts[i - 1], pts[i]);
  d += `C${f(e[0] + g * .15)} ${f(e[1] - g * .5)} ${f(cx - g * .12)} ${f(top + 4)} ${f(cx)} ${f(top - 10)}C${f(cx + g * .12)} ${f(top + 4)} ${f(R[0][0] - g * .15)} ${f(e[1] - g * .5)} ${f(R[0][0])} ${f(R[0][1])}`;
  for (let i = 1; i <= n; i++) d += arc(R[i - 1], R[i]);
  d += `V${H + 20}`;
  const rose = (x, y, r) => Array.from({ length: 8 }, (_, i) => `<ellipse cx="${f(x)}" cy="${f(y - r * .62)}" rx="${f(r * .2)}" ry="${f(r * .38)}" transform="rotate(${i * 45} ${f(x)} ${f(y)})"/>`).join('') + `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * .17)}"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 1.12)}" fill="none" stroke="#e3b75c" stroke-width="2"/>`;
  const rr = small ? 20 : 46, rx = x0 + (cx - x0) * (small ? .13 : .1), ry = top + (small ? 22 : 40), wall = `M-9 -9H${W + 9}V${H + 30}H-9Z${d}Z`;
  const svg = `<defs><pattern id="jl" width="52" height="52" patternUnits="userSpaceOnUse"><g fill="none" stroke="#e3b75c" stroke-opacity=".24" stroke-width="1.5" transform="scale(1.083)"><path d="M24 4l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"/><path d="M0 0l10 10M48 0L38 10M0 48l10-10M48 48L38 38"/><circle cx="24" cy="24" r="4"/><circle r="7"/><circle cx="48" r="7"/><circle cy="48" r="7"/><circle cx="48" cy="48" r="7"/></g></pattern></defs>
  <g fill-rule="evenodd"><path fill="#45091a" opacity=".22" transform="translate(0 12)" d="M-9 -30H${W + 9}V${H + 30}H-9Z${d}Z"/><path fill="#6d0f22" d="${wall}"/><path fill="url(#jl)" d="${wall}"/></g>
  <g fill="none" stroke-linejoin="round"><path stroke="#e3b75c" stroke-width="${small ? 11 : 17}" d="${d}"/><path stroke="#6d0f22" stroke-width="${small ? 7 : 12}" d="${d}"/><path stroke="#f0cd7f" stroke-width="2" d="${d}"/></g>
  <g fill="#e3b75c">${rose(rx, ry, rr)}${rose(W - rx, ry, rr)}</g>`;
  return { svg, pts, f, at: top + ah * (small ? .5 : .42) };
}
