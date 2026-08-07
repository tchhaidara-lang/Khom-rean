// បង្កើត Observer សម្រាប់តាមដាន Object ពេល Scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    // ប្រសិនបើ Object នោះបង្ហាញលើ Screen
    if (entry.isIntersecting) {
      entry.target.classList.add('show'); // បន្ថែម Class show ដើម្បីឱ្យដើរ Animation
    }
  });
}, {
  threshold: 0.15 // ដើរ Animation ពេល Scroll ឃើញ Object ប្រហែល 15%
});

// ចាប់យក Element ទាំងអស់ដែលមាន Class animate-on-scroll
const hiddenElements = document.querySelectorAll('.animate-on-scroll');
hiddenElements.forEach((el) => observer.observe(el));