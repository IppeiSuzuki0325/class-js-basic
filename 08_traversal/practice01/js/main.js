console.log('practice01 ready');

const memoBtns = document.querySelectorAll('.memo-btn');

for (let i = 0; i < memoBtns.length; i++) {
  memoBtns[i].addEventListener('click', () => {
    const card = memoBtns[i].parentElement;
    card.classList.toggle('is-active');

    const detail = memoBtns[i].nextElementSibling;
    detail.classList.toggle('is-visible');
  });
}

const faqBtns = document.querySelectorAll('.faq-question');

for (let i = 0; i < faqBtns.length; i++) {
  faqBtns[i].addEventListener('click', () => {
    const faqItem = faqBtns[i].parentElement;
    faqItem.classList.toggle('is-open');

    const icon = faqBtns[i].querySelector('.faq-icon');
    if (faqItem.classList.contains('is-open')) {
      icon.textContent = '−';
    } else {
      icon.textContent = '＋';
    }
  });
}
