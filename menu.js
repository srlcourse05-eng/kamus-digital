(() => {
  const berkas = location.pathname.split('/').pop() || 'index.html';
  const kelas = (berkas.match(/^kelas([1-6])/) || [])[1];
  const hal = kelas ? 'belajar.html' : berkas;
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Menu utama');
  nav.innerHTML = [['index', 'Dashboard'], ['belajar', 'Materi Kelas'], ['kamus', 'Kamus'], ['grammar', 'Grammar'], ['kuis', 'Latihan, Reading, Listening'], ['tulis', 'Writing & Speaking'], ['akun', 'Nilai & Profil']]
    .map(([f, t]) => `<a href="${f}.html"${hal === f + '.html' ? ' class="aktif" aria-current="page"' : ''}>${t}</a>`).join('');
  document.body.prepend(nav);
  if (kelas) {
    const pilih = document.createElement('div');
    pilih.className = 'pilih-kelas';
    pilih.innerHTML = [1, 2, 3, 4, 5, 6].map(k => `<a href="kelas${k}.html"${String(k) === kelas ? ' class="aktif" aria-current="page"' : ''}>Kelas ${k}</a>`).join('');
    nav.after(pilih);
  }
})();
