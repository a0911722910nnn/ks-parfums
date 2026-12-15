document.addEventListener('DOMContentLoaded', () => {
  // 1. 手機版漢堡選單切換
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });
  }

  // 2. 自然緩慢的滾動淡入動畫 (IntersectionObserver)
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.12
  };

  const fadeObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-up').forEach(el => {
    fadeObserver.observe(el);
  });

  // 3. 圖片載入偵測（若尚未放入本機 PNG，顯示香檳金典雅提示框而非破圖）
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function () {
      const src = this.getAttribute('src');
      const fallback = document.createElement('div');
      fallback.className = 'img-missing-fallback';
      fallback.innerHTML = `<span style="font-size:1.1rem;margin-bottom:0.5rem;">✦ KS PARFUMS ✦</span><span>請放入圖片素材：${src}</span>`;
      this.replaceWith(fallback);
    });
  });

  // 5. 聯絡表單送出互動 (contact.html)
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const feedback = document.getElementById('form-feedback');
      if (feedback) feedback.style.display = 'block';
      this.reset();
    });
  }
});
