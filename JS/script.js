// ចាប់យក Element ទាំងអស់ដែលមាន Class animate-on-scroll
const hiddenElements = document.querySelectorAll('.animate-on-scroll');

if ('IntersectionObserver' in window) {
  // បង្កើត Observer សម្រាប់តាមដាន Object ពេល Scroll ឡើង និង ចុះ
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // ពេល Scroll មកដល់ -> បន្ថែម Class show ដើម្បីឱ្យដើរ Animation
        entry.target.classList.add('show');
      } else {
        // ពេល Scroll ផុត -> ដក Class show ចេញវិញ ដើម្បីឱ្យវាដើរ Animation ម្តងទៀតពេល Scroll ត្រឡប់មកវិញ
        entry.target.classList.remove('show');
      }
    });
  }, {
    threshold: 0.15 // ដើរ Animation ពេល Scroll ឃើញ Object ប្រហែល 15%
  });

  hiddenElements.forEach((el) => observer.observe(el));
} else {
  hiddenElements.forEach((el) => el.classList.add('show'));
}

const claimOfferButton = document.getElementById('claim-offer');
if (claimOfferButton) {
  claimOfferButton.addEventListener('click', () => {
    window.open('https://t.me/bdndbbc637', '_blank', 'noopener,noreferrer');
  });
}

const themeToggle = document.createElement('button');
themeToggle.type = 'button';
themeToggle.className = 'theme-toggle';
themeToggle.setAttribute('aria-label', 'Toggle dark mode');

const savedTheme = localStorage.getItem('khom-rean-theme');
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
const startDark = savedTheme ? savedTheme === 'dark' : prefersDark;

function updateThemeButton() {
  const isDark = document.body.classList.contains('dark-mode');
  themeToggle.innerHTML = `<span class="theme-toggle-icon">${isDark ? '☀' : '☾'}</span><span class="theme-toggle-label">${isDark ? 'Light' : 'Dark'}</span>`;
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
}

function applyTheme(isDark) {
  document.body.classList.toggle('dark-mode', isDark);
  localStorage.setItem('khom-rean-theme', isDark ? 'dark' : 'light');
  updateThemeButton();
}

themeToggle.addEventListener('click', () => {
  applyTheme(!document.body.classList.contains('dark-mode'));
});

applyTheme(startDark);

const mainNav = document.querySelector('.main-nav');
const lessonHeader = document.querySelector('.header');

if (mainNav) {
  mainNav.appendChild(themeToggle);
} else if (lessonHeader) {
  const backButton = lessonHeader.querySelector('.btn-back');
  lessonHeader.insertBefore(themeToggle, backButton);
}
