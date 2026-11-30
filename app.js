/* =========================================================
   app.js — ใช้ร่วมกันทั้งแบบ A และ B (ปกติไม่ต้องแก้)
   ========================================================= */
{
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---- แปลงลิงก์ Google Drive เป็นลิงก์รูป ---- */
  function driveId(link) {
    if (!link) return '';
    const m = link.match(/\/d\/([\w-]{10,})/) || link.match(/[?&]id=([\w-]{10,})/);
    return m ? m[1] : (/^[\w-]{20,}$/.test(link.trim()) ? link.trim() : '');
  }
  function imageOf(p) {
    const id = driveId(p.drive);
    return id
      ? { src: `https://drive.google.com/thumbnail?id=${id}&sz=w2000`, open: `https://drive.google.com/file/d/${id}/view` }
      : { src: p.local, open: p.local };
  }

  /* ---- สร้างเมนูจาก config.js ---- */
  $('#menu').innerHTML = SITE.pages.map((p, i) => `
    <a class="item" href="#${esc(p.id)}" style="--i:${i}">
      <span class="no">${String(i + 1).padStart(2, '0')}</span>
      <span class="t"><b>${esc(p.title)}</b><small>${esc(p.sub)}</small></span>
      <span class="go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></span>
    </a>`).join('');
  document.querySelectorAll('[data-contact]').forEach(el => (el.textContent = SITE.contact));

  /* ---- สถานะตามวันที่ ---- */
  {
    const day = 864e5, now = new Date();
    const t = new Date(SITE.testStart + 'T00:00:00+07:00');
    const f = new Date(SITE.fullStart + 'T00:00:00+07:00');
    let phase, label, days = 0;
    if (now < t) { phase = 'soon'; label = 'เตรียมเปิดระบบ'; days = Math.ceil((t - now) / day); }
    else if (now < f) { phase = 'test'; label = 'ช่วงทดสอบระบบ'; days = Math.ceil((f - now) / day); }
    else { phase = 'live'; label = 'ใช้งานเต็มรูปแบบ'; }
    document.body.dataset.phase = phase;
    document.querySelectorAll('[data-phase-label]').forEach(el => (el.textContent = label));
    document.querySelectorAll('[data-days]').forEach(el => (el.textContent = days));
  }

  /* ---- เปลี่ยนหน้า ---- */
  const home = $('#home'), viewer = $('#viewer'), img = $('#vImg'), msg = $('#vMsg');

  function route() {
    const id = location.hash.slice(1);
    const p = SITE.pages.find(x => x.id === id);
    if (!p) {
      viewer.hidden = true; home.hidden = false;
      document.title = document.body.dataset.title;
      img.removeAttribute('src');
      return;
    }
    const { src, open } = imageOf(p);
    $('#vTitle').textContent = p.title;
    $('#vOpen').href = open;
    document.title = p.title;
    viewer.classList.remove('loaded', 'failed');
    img.alt = p.title;
    img.src = src;
    home.hidden = true; viewer.hidden = false;
    window.scrollTo(0, 0);
  }
  img.addEventListener('load', () => viewer.classList.add('loaded'));
  img.addEventListener('error', () => {
    viewer.classList.add('failed');
    msg.textContent = 'โหลดรูปไม่ได้ ตรวจว่าไฟล์ใน Google Drive แชร์เป็น "ทุกคนที่มีลิงก์" แล้ว หรือกดเปิดใน Drive';
  });
  $('#vBack').addEventListener('click', e => {
    e.preventDefault();
    fromHome ? history.back() : (location.hash = '');
  });
  // จำว่าเข้ามาจากหน้าแรกหรือไม่ เพื่อให้ปุ่มกลับทำงานเหมือนปุ่ม Back ของมือถือ
  let fromHome = false;
  window.addEventListener('hashchange', () => { fromHome = !home.hidden; route(); });
  document.body.dataset.title = document.title;
  route();
}
