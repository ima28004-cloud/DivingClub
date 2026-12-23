const cookieName = 'diving_cookie_choice';

export function readCookieChoice() {
  const cookies = document.cookie.split('; ');
  if (cookies.includes(cookieName + '=accepted')) return 'accepted';
  if (cookies.includes(cookieName + '=declined')) return 'declined';
  return null;
}

export function saveCookieChoice(choice) {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = cookieName + '=' + choice + '; Max-Age=15552000; Path=/; SameSite=Lax' + secure;
}

export default function CookieNotice({ onChoose, settingsOpen }) {
  return (
    <aside className="cookie-notice" aria-label="Настройки cookie">
      <div>
        <strong>Разрешить cookie?</strong>
        <p>Мы используем файлы cookie для аналитики и улучшения работы сервиса.</p>
        <p>Нажимая «Принять», вы даёте согласие на это. Подробнее — в <a href="./privacy.html#cookies">Политике конфиденциальности</a>.</p>
      </div>
      <div className="cookie-actions">
        <button className="button" type="button" onClick={() => onChoose('accepted')}>Принять</button>
        {settingsOpen && <button className="button" type="button" onClick={() => onChoose('declined')}>Отказаться</button>}
      </div>
    </aside>
  );
}
