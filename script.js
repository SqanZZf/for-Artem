document.addEventListener('DOMContentLoaded', () => {
    const sliderRow = document.querySelector('.slider-row');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    const dots = document.querySelectorAll('.dot');
    const cards = document.querySelectorAll('.pricing-card');
    
    if (!sliderRow || !cards.length) {
      console.log('❌ Slider elements not found');
      return;
    }
  
    // Проверяем мобильное разрешение
    const isMobile = () => window.innerWidth <= 767;
    
    // Получаем ширину карточки + gap
    const getScrollAmount = () => {
      if (!cards[0]) return 300;
      const cardWidth = cards[0].offsetWidth;
      const gap = parseInt(getComputedStyle(sliderRow).gap) || 20;
      return cardWidth + gap;
    };
  
    // Прокрутка к конкретной карточке
    const scrollToCard = (index) => {
      if (!isMobile()) return;
      
      const scrollAmount = getScrollAmount();
      sliderRow.scrollTo({
        left: index * scrollAmount,
        behavior: 'smooth'
      });
      
      updateDots(index);
    };
  
    // Обновление точек
    const updateDots = (activeIndex) => {
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === activeIndex);
      });
    };
  
    // Определяем текущий индекс по скроллу
    const getCurrentIndex = () => {
      const scrollAmount = getScrollAmount();
      return Math.round(sliderRow.scrollLeft / scrollAmount);
    };
  
    // Обработчик предыдущей кнопки
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (!isMobile()) return;
        const currentIndex = getCurrentIndex();
        if (currentIndex > 0) {
          scrollToCard(currentIndex - 1);
        }
      });
    }
  
    // Обработчик следующей кнопки
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (!isMobile()) return;
        const currentIndex = getCurrentIndex();
        if (currentIndex < cards.length - 1) {
          scrollToCard(currentIndex + 1);
        }
      });
    }
  
    // Обработчики точек
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        if (!isMobile()) return;
        scrollToCard(index);
      });
    });
  
    // Обновляем точки при скролле (свайп пальцем)
    sliderRow.addEventListener('scroll', () => {
      if (!isMobile()) return;
      const currentIndex = getCurrentIndex();
      updateDots(currentIndex);
    });
  
    // Инициализация
    console.log('✅ Slider initialized');
    console.log('📱 Is mobile on load:', isMobile());
    
    // Отслеживаем изменение размера окна
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        console.log('📐 Resize detected, is mobile:', isMobile());
        // Сбрасываем скролл в 0 при переходе на десктоп
        if (!isMobile()) {
          sliderRow.scrollLeft = 0;
        }
        updateDots(getCurrentIndex());
      }, 250);
    });
  });