function animAccess() {
  const ol = document.getElementById('access-overlay');
  ol.classList.add('active');
  setTimeout(() => ol.classList.remove('active'), 2500);
}
