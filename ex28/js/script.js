const darkScheme = window.matchMedia('(prefers-color-scheme: dark)');
const syncColorScheme = (event) => {
  document.documentElement.setAttribute('data-bs-theme', event.matches ? 'dark' : 'light');
};
syncColorScheme(darkScheme);
darkScheme.addEventListener('change', syncColorScheme);

const carousel = document.getElementById('trinh');
const slideCounter = document.getElementById('slideCounter');
const carouselStatus = document.getElementById('carouselStatus');
const slides = carousel ? Array.from(carousel.querySelectorAll('.carousel-item')) : [];
const indicators = carousel ? Array.from(carousel.querySelectorAll('.carousel-indicators button')) : [];

const updateSlideInfo = () => {
  if (!slides.length || !slideCounter || !carouselStatus) return;
  const activeIndicator = indicators.findIndex((btn) => btn.classList.contains('active'));
  const activeSlide = slides.findIndex((item) => item.classList.contains('active'));
  const index = activeIndicator >= 0 ? activeIndicator : Math.max(activeSlide, 0);
  const slideTitle = slides[index]?.querySelector('h5')?.textContent?.trim() || `Slide ${index + 1}`;
  slideCounter.textContent = `${index + 1} / ${slides.length}`;
  carouselStatus.textContent = `Đang hiển thị slide ${index + 1} trên ${slides.length}: ${slideTitle}`;
};

if (carousel) {
  const prevBtn = carousel.querySelector('[data-bs-slide="prev"]');
  const nextBtn = carousel.querySelector('[data-bs-slide="next"]');
  carousel.addEventListener('slid.bs.carousel', updateSlideInfo);
  carousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' && prevBtn) {
      event.preventDefault();
      prevBtn.click();
    } else if (event.key === 'ArrowRight' && nextBtn) {
      event.preventDefault();
      nextBtn.click();
    }
  });
  const observer = new MutationObserver(updateSlideInfo);
  [...slides, ...indicators].forEach((el) => {
    observer.observe(el, { attributes: true, attributeFilter: ['class', 'aria-current'] });
  });
  updateSlideInfo();
}

const tabList = document.querySelector('.nav-pills[role="tablist"]');
const tabs = tabList ? Array.from(tabList.querySelectorAll('[role="tab"]')) : [];

tabList?.addEventListener('keydown', (event) => {
  const currentIndex = tabs.indexOf(document.activeElement);
  if (currentIndex < 0) return;

  let nextIndex = -1;
  if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
  if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
  if (event.key === 'Home') nextIndex = 0;
  if (event.key === 'End') nextIndex = tabs.length - 1;

  if (nextIndex >= 0) {
    event.preventDefault();
    tabs[nextIndex].focus();
    tabs[nextIndex].click();
  }
});
