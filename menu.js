(() => {
  const hal = location.pathname.split('/').pop() || 'index.html';
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Menu utama');
  nav.innerHTML = [['index', 'Dashboard'], ['belajar', 'Materi Kelas'], ['kamus', 'Kamus'], ['grammar', 'Grammar'], ['kuis', 'Latihan, Reading, Listening'], ['tulis', 'Writing & Speaking'], ['akun', 'Nilai & Profil']]
    .map(([f, t]) => `<a href="${f}.html"${hal === f + '.html' ? ' class="aktif" aria-current="page"' : ''}>${t}</a>`).join('');
  document.body.prepend(nav);
})();
