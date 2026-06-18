const HACKER_NAMES = [
  'xX_D4RK_H4CK3R_Xx',
  'root',
  'definitely_not_a_bot',
  'anonymous',
  'your_worst_nightmare',
  'NULL',
  'admin123',
  'error_404_name_not_found',
  'just_a_fan',
  'the_one_who_knocks',
  'bigbrother',
  'not_the_fbi',
  'void*',
  'segfault_sally',
];

function animNametag() {
  const overlay = document.getElementById('nametag-overlay');
  const nameEl  = document.getElementById('nametag-name');

  nameEl.textContent = pick(HACKER_NAMES);
  overlay.classList.remove('active');

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      overlay.classList.add('active');
      setTimeout(() => overlay.classList.remove('active'), 3000);
    });
  });
}
