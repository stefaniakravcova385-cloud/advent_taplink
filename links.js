/* Когда появятся постоянные ссылки, вставьте их сюда.
   Например: vk: 'https://vk.com/ваше_сообщество' */
const SOCIAL_LINKS = {
  vk: '',
  telegram: ''
};

document.querySelectorAll('[data-social-link]').forEach((link) => {
  const url = SOCIAL_LINKS[link.dataset.socialLink];
  if (!url) {
    // Кнопки остаются на макете, но пока адресов нет — не ведут по пустым ссылкам.
    link.addEventListener('click', (event) => event.preventDefault());
    return;
  }
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.classList.remove('is-placeholder');
  link.removeAttribute('aria-disabled');
  link.removeAttribute('tabindex');
  link.setAttribute('aria-label', link.dataset.socialLink === 'vk' ? 'Открыть ВКонтакте' : 'Открыть Telegram');
});
