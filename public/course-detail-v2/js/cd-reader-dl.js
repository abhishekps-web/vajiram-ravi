/* The sample reader's Download button (user 2026-12-03, "download option is missing"): there is no PDF of these sample pages, only the
   page images the reader shows (data-pages), so the button builds one here when pressed: each page drawn to a canvas, saved as a JPEG and
   placed on its own A4-wide page of a small hand-written PDF, then handed to the browser to save. No library and no server */
(() => {
  const rd = document.querySelector('[data-rd]'), btn = document.querySelector('[data-rd-dl]');
  if (!rd || !btn) return;
  const pages = JSON.parse(rd.dataset.pages || '[]');
  const name = (btn.dataset.file || 'sample-pages') + '.pdf';
  const labels = [...btn.querySelectorAll('.btn__t')];
  const say = t => labels.forEach(l => { l.textContent = t; });

  const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  const jpeg = img => new Promise(ok => {
    const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0);
    c.toBlob(b => b.arrayBuffer().then(a => ok({ w: c.width, h: c.height, bytes: new Uint8Array(a) })), 'image/jpeg', 0.9);
  });

  // a minimal PDF: catalog, page tree, and per page a page object, its content stream and its JPEG image
  const pdf = shots => {
    const enc = new TextEncoder(), parts = [], offs = [];
    let len = 0;
    const put = x => { const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); len += b.length; };
    const obj = (n, body) => { offs[n] = len; put(`${n} 0 obj\n`); body(); put('\nendobj\n'); };
    put('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    const n = shots.length, kids = shots.map((_, i) => `${3 + i * 3} 0 R`).join(' ');
    obj(1, () => put('<< /Type /Catalog /Pages 2 0 R >>'));
    obj(2, () => put(`<< /Type /Pages /Kids [${kids}] /Count ${n} >>`));
    shots.forEach((s, i) => {
      const p = 3 + i * 3, W = 595.28, H = +(W * s.h / s.w).toFixed(2);
      const draw = `q ${W} 0 0 ${H} 0 0 cm /Im${i} Do Q`;
      obj(p, () => put(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im${i} ${p + 2} 0 R >> >> /Contents ${p + 1} 0 R >>`));
      obj(p + 1, () => put(`<< /Length ${draw.length} >>\nstream\n${draw}\nendstream`));
      obj(p + 2, () => { put(`<< /Type /XObject /Subtype /Image /Width ${s.w} /Height ${s.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${s.bytes.length} >>\nstream\n`); put(s.bytes); put('\nendstream'); });
    });
    const total = 3 + n * 3, xref = len;
    put(`xref\n0 ${total}\n0000000000 65535 f \n`);
    for (let k = 1; k < total; k++) put(`${String(offs[k]).padStart(10, '0')} 00000 n \n`);
    put(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
    return new Blob(parts, { type: 'application/pdf' });
  };

  let busy = false;
  btn.addEventListener('click', async () => {
    if (busy || !pages.length) return;
    busy = true; btn.setAttribute('aria-busy', 'true'); say('Preparing…');
    try {
      const shots = [];
      for (const src of pages) shots.push(await jpeg(await load(src)));
      const url = URL.createObjectURL(pdf(shots));
      const a = Object.assign(document.createElement('a'), { href: url, download: name });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
      say('Download');
    } catch (e) {
      say('Try again');
    } finally {
      busy = false; btn.removeAttribute('aria-busy');
    }
  });
})();
