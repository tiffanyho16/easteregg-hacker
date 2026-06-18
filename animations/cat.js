const CAT_URLS = [
  'https://cataas.com/cat/cute?width=600&height=400',
  'https://cataas.com/cat/funny?width=600&height=400',
  'https://cataas.com/cat?width=600&height=400',
  'https://cataas.com/cat/gif',
];

function animCat() {
  const catOL  = document.getElementById('cat-overlay');
  const catImg = document.getElementById('cat-img');
  catImg.src = pick(CAT_URLS);
  catOL.classList.add('active');
}
