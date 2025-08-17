document.addEventListener('DOMContentLoaded', () => {
  const track = document.querySelector('.slider-track');
  const cards = document.querySelectorAll('.destination-card');
  const prevBtn = document.querySelector('.slider-btn.prev');
  const nextBtn = document.querySelector('.slider-btn.next');

  const gap = parseInt(getComputedStyle(track).gap) || 24; // نفس gap-6
  const cardWidth = cards[0].offsetWidth + gap;
  let currentIndex = 0;
  const maxIndex = cards.length - 1;

  // تحديث موضع Track
  function updateSlider() {
    const offset = -currentIndex * cardWidth;
    track.style.transform = `translateX(${offset}px)`;
  }

  prevBtn.addEventListener('click', () => {
    currentIndex = Math.max(currentIndex - 1, 0); // لا تتجاوز البداية
    updateSlider();
  });

  nextBtn.addEventListener('click', () => {
    currentIndex = Math.min(currentIndex + 1, maxIndex); // لا تتجاوز النهاية
    updateSlider();
  });

  // Optional: تفعيل التحريك بسلاسة
  track.style.transition = 'transform 0.5s ease-in-out';
});
