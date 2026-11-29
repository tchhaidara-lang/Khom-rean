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

// ចាប់យក Element ទាំងអស់ដែលមាន Class animate-on-scroll
const hiddenElements = document.querySelectorAll('.animate-on-scroll');
hiddenElements.forEach((el) => observer.observe(el));
const claimOfferButton = document.getElementById('claim-offer');
claimOfferButton.addEventListener('click', () => {
  window.open('https://t.me/bdndbbc637', '_blank');
});