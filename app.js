// Sana
document.getElementById('year').textContent = new Date().getFullYear();

// CV yuklash
const cvBtn = document.getElementById('cvBtn');
if (cvBtn) {
  cvBtn.addEventListener('click', () => {
    const cv = `Shoxjoxon\nFrontend Developer\nTajriba: HTML, CSS, JS`;
    const blob = new Blob([cv], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'Shoxjoxon_CV.txt';
    a.click();
  });
}

// Forma yuborish
const form = document.getElementById('contactForm');
const msg = document.getElementById('formMsg');
form.addEventListener('submit', e => {
  e.preventDefault();
  const name = form.name.value;
  msg.textContent = `Rahmat, ${name}! Xabaringiz yuborildi.`;
  form.reset();
  setTimeout(() => msg.textContent = '', 5000);
});

// Card bosilganda ochiladi
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    const url = card.dataset.url;
    if (url && url !== '#') window.open(url, '_blank');
  });
});
