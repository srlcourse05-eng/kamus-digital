function ambil(k) { try { return sessionStorage.getItem(k) || ''; } catch { return ''; } }
function hapusProgres() {
  try { sessionStorage.clear(); [1, 2, 3, 4, 5, 6].map(k => 'bintang' + k).concat('riw', 'fav').forEach(k => localStorage.removeItem(k)); } catch {}
}
function keluarWeb() { hapusProgres(); location.replace('index.html'); }
function kirimProgres(materi, benar, total) {
  if (typeof API_URL === 'undefined') return;
  fetch(API_URL, { method: 'POST', body: JSON.stringify({ aksi: 'progres', token: ambil('token'), materi, benar, total }) }).catch(() => {});
}
(() => {
  const berkas = location.pathname.split('/').pop() || 'index.html';
  // Dibuka langsung dari link (bukan dari dalam web) = mulai lagi dari halaman awal.
  const jenis = performance.getEntriesByType('navigation')[0]?.type;
  const dariDalam = document.referrer.startsWith(location.href.slice(0, location.href.lastIndexOf('/') + 1));
  if (!ambil('token') || (jenis === 'navigate' && !dariDalam)) { hapusProgres(); location.replace('index.html'); return; }
  addEventListener('pageshow', () => { if (!ambil('token')) location.replace('index.html'); });
  const kelas = (berkas.match(/^kelas([1-6])/) || [])[1];
  const hal = kelas ? 'belajar.html' : berkas;
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Menu utama');
  nav.innerHTML = [['dashboard', 'Dashboard'], ['belajar', 'Materi Kelas'], ['kamus', 'Kamus'], ['grammar', 'Grammar'], ['kuis', 'Latihan, Reading, Listening'], ['tulis', 'Writing & Speaking'], ['akun', 'Nilai & Profil']]
    .map(([f, t]) => `<a href="${f}.html"${hal === f + '.html' ? ' class="aktif" aria-current="page"' : ''}>${t}</a>`).join('');
  document.body.prepend(nav);
  if (kelas) {
    const pilih = document.createElement('div');
    pilih.className = 'pilih-kelas';
    pilih.innerHTML = [1, 2, 3, 4, 5, 6].map(k => `<a href="kelas${k}.html"${String(k) === kelas ? ' class="aktif" aria-current="page"' : ''}>Kelas ${k}</a>`).join('');
    nav.after(pilih);
  }
  const siapa = document.createElement('button');
  siapa.className = 'keluar';
  siapa.textContent = '👤 ' + (ambil('nama') || 'Guru') + ' · Keluar';
  siapa.onclick = () => keluarWeb();
  nav.append(siapa);
  const kaki = document.createElement('footer');
  kaki.textContent = 'S.R.L Course · Pembuat web: AHMAD SHOLEH, S.Pd.';
  document.body.append(kaki);
})();
