// 図の 見切れ点検(390px)。npm run build と next start -p 3123 のあとに
// node scripts/manabi-zu-check.cjs urls.json(URL の 一覧)で 実行する。
// 角丸+overflow で 図の 角が 切れる・枠から はみ出す・SVG の 中身が viewBox の 外に 出る を 見つける。
/* eslint-disable @typescript-eslint/no-require-imports -- node で そのまま 動かす 点検用の スクリプト */
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 390, height: 900 } });
  const urls = JSON.parse(require('fs').readFileSync(process.argv[2] || 'urls.json', 'utf8'));
  const all = {}; let n = 0;
  for (const u of urls) {
    for (const w of [390]) {
      await p.setViewportSize({ width: w, height: 900 });
      const r = await p.goto('http://localhost:3123'+u+'?all=1', { waitUntil: 'load' }); if (!r || r.status() !== 200) continue; n++;
      await p.evaluate(() => document.querySelectorAll('details').forEach(d => d.open = true));
      const bad = await p.evaluate(() => {
        const out = [];
        const vis = (el) => { const s = getComputedStyle(el); return s.display !== 'none' && s.visibility !== 'hidden' && el.getClientRects().length; };
        // 1) 角丸+overflowで切れる
        for (const a of document.querySelectorAll('.mx *')) {
          const s = getComputedStyle(a);
          if (s.overflowX === 'visible' && s.overflowY === 'visible') continue;
          const r = parseFloat(s.borderTopLeftRadius) || 0; if (r < 4 || !vis(a)) continue;
          const A = a.getBoundingClientRect(); const bl = parseFloat(s.borderLeftWidth), bt = parseFloat(s.borderTopWidth);
          const ix = A.left + bl, iy = A.top + bt, iw = a.clientWidth, ih = a.clientHeight;
          for (const d of a.querySelectorAll(':scope svg:not(svg svg), :scope .pl-frame, :scope table')) {
            if (!vis(d) || a.classList.contains('pl-frame') || a.classList.contains('bg-lane')) continue;
            const D = d.getBoundingClientRect();
            const corners = [[D.left, D.top, ix, iy, 1, 1], [D.right, D.top, ix + iw, iy, -1, 1], [D.left, D.bottom, ix, iy + ih, 1, -1], [D.right, D.bottom, ix + iw, iy + ih, -1, -1]];
            for (const [x, y, cx, cy, sx, sy] of corners) {
              const dx = (x - cx) * sx, dy = (y - cy) * sy;
              if (dx < r && dy < r && dx > -1 && dy > -1) { const ox = r - dx, oy = r - dy; if (Math.hypot(ox, oy) > r + 0.5) { out.push('角で切れる: ' + (a.className || a.tagName) + ' > ' + (d.className.baseVal ?? d.className) + ' ' + (d.getAttribute('aria-label') || '')); break; } }
            }
            if (D.right > ix + iw + 1 || D.left < ix - 1) out.push('はみ出し: ' + (a.className || a.tagName) + ' ' + (d.getAttribute('aria-label') || d.tagName));
          }
        }
        // 2) SVG の中身が viewBox の外
        for (const s of document.querySelectorAll('.mx svg[viewBox]')) {
          if (!vis(s) || s.closest('svg svg') || s.classList.contains('hp-icon') || s.closest('.bg-lane,.dg-move,.dg-stage,.co-anim') || s.querySelector('clipPath')) continue;
          const vb = s.viewBox.baseVal; if (!vb || !vb.width) continue;
          let bb; try { bb = s.getBBox(); } catch { continue; }
          const m = 1.2;
          if (bb.x < vb.x - m || bb.y < vb.y - m || bb.x + bb.width > vb.x + vb.width + m || bb.y + bb.height > vb.y + vb.height + m)
            out.push(`viewBox外: ${s.getAttribute('aria-label') || s.closest('[class]')?.className} bb=${[bb.x, bb.y, bb.x + bb.width, bb.y + bb.height].map(Math.round)} vb=${[vb.x, vb.y, vb.x + vb.width, vb.y + vb.height]}`);
        }
        return [...new Set(out)];
      });
      for (const x of bad) (all[x] = all[x] || []).push(u);
    }
  }
  console.log('pages', n);
  for (const [k, v] of Object.entries(all).sort((a, b) => b[1].length - a[1].length)) console.log(v.length, k, v.slice(0, 3).join(' '));
  await b.close();
})();
