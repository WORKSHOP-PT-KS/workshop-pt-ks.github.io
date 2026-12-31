// Link aplikasi web Google (berakhiran /exec)
window.LINK_EXEC = 'https://script.google.com/macros/s/AKfycbyNvJZzgkVWoOF3fEa8wIGzHd4M_4tyrLTDp7kra8wxFhr0qpJT-BQBOVJX0NjoWCj_/exec';
// Nama file gambar latar di GitHub
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('style').forEach(function (s) { s.textContent = s.textContent.split('latar.jpg').join('preview.webp'); });
});
