(() => {
  const calendar = document.getElementById('calendarAnimation');
  const status = document.getElementById('animationStatus');
  if (!calendar) return;

  // Воспроизводим открытие один раз. Атрибут loop намеренно не задан:
  // после последнего кадра видео остаётся на открытом календаре.
  const announce = (message) => {
    if (status) status.textContent = message;
  };

  calendar.addEventListener('playing', () => announce('Окошки календаря открываются'));
  calendar.addEventListener('ended', () => {
    calendar.pause();
    announce('Окошки календаря открыты');
  });

  // На некоторых мобильных браузерах autoplay может быть отложен до первого
  // пользовательского действия. В таком случае пробуем запустить видео ещё раз.
  const tryPlay = () => {
    const result = calendar.play();
    if (result && typeof result.catch === 'function') result.catch(() => {});
  };

  if (document.readyState === 'complete') tryPlay();
  else window.addEventListener('load', tryPlay, { once: true });
})();
