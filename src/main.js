import './style.css';

const icons = {
  grid: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>',
  cube: '<svg viewBox="0 0 24 24"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.3 7.6 7.7 4.5 7.7-4.5M12 12v9"/></svg>',
  terminal: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3m6 0h4"/></svg>',
  settings: '<svg viewBox="0 0 24 24"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/><path d="m19.4 15 .1.1a1.8 1.8 0 0 1-2.5 2.5l-.1-.1a1.8 1.8 0 0 0-3 .9v.2a1.8 1.8 0 0 1-3.6 0v-.2a1.8 1.8 0 0 0-3-.9l-.1.1a1.8 1.8 0 0 1-2.5-2.5l.1-.1a1.8 1.8 0 0 0-.9-3h-.2a1.8 1.8 0 0 1 0-3.6h.2a1.8 1.8 0 0 0 .9-3l-.1-.1a1.8 1.8 0 0 1 2.5-2.5l.1.1a1.8 1.8 0 0 0 3-.9v-.2a1.8 1.8 0 0 1 3.6 0v.2a1.8 1.8 0 0 0 3 .9l.1-.1a1.8 1.8 0 0 1 2.5 2.5l-.1.1a1.8 1.8 0 0 0 .9 3h.2a1.8 1.8 0 0 1 0 3.6h-.2a1.8 1.8 0 0 0-.9 3Z" transform="translate(0 1) scale(.92)"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg>',
  chevron: '<svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>',
  spark: '<svg viewBox="0 0 24 24"><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 16 .9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16Z"/></svg>',
};

const app = document.querySelector('#app');

app.innerHTML = `
  <div class="shell">
    <aside class="sidebar">
      <a class="brand" href="#" aria-label="Harek Forge — главная">
        <span class="brand-mark">h<span>.</span></span>
        <span class="brand-name">harek<span>forge</span></span>
      </a>

      <div class="workspace-switcher">
        <div class="workspace-icon">HF</div>
        <div class="workspace-copy"><strong>Мастерская</strong><span>Локальный проект</span></div>
        <span class="switch-chevron">⌄</span>
      </div>

      <div class="nav-label">РАБОЧЕЕ ПРОСТРАНСТВО</div>
      <nav class="primary-nav" aria-label="Основная навигация">
        <button class="nav-item active" data-view="projects">${icons.grid}<span>Проекты</span><span class="nav-count">3</span></button>
        <button class="nav-item" data-view="templates">${icons.cube}<span>Шаблоны</span></button>
        <button class="nav-item" data-view="console">${icons.terminal}<span>Консоль</span></button>
      </nav>

      <div class="sidebar-divider"></div>
      <div class="nav-label">ПОСЛЕДНИЕ ПРОЕКТЫ</div>
      <div class="recent-list">
        <button class="recent-item selected"><span class="project-dot mint"></span><span>Focus Timer</span><span class="recent-status"></span></button>
        <button class="recent-item"><span class="project-dot violet"></span><span>Quick Notes</span></button>
        <button class="recent-item"><span class="project-dot amber"></span><span>Weather Card</span></button>
      </div>

      <div class="sidebar-bottom">
        <div class="kernel-card"><div class="kernel-top"><span class="online-dot"></span><span>ЯДРО HAREK</span><span class="kernel-version">v0.4.2</span></div><p>Готово к сборке плагинов</p><button id="kernelInfo">Проверить подключение <span>↗</span></button></div>
        <button class="nav-item settings-item" data-view="settings">${icons.settings}<span>Настройки</span></button>
        <div class="profile"><div class="avatar">К</div><div class="profile-copy"><strong>Локальный профиль</strong><span>Разработчик</span></div><span class="profile-menu">···</span></div>
      </div>
    </aside>

    <main class="main-area">
      <header class="topbar"><div class="breadcrumbs"><span>Мастерская</span>${icons.chevron}<strong id="breadcrumbCurrent">Проекты</strong></div><div class="topbar-right"><span class="save-status"><i></i> Все изменения сохранены</span><span class="top-divider"></span><button class="icon-button" id="helpButton" aria-label="Помощь">?</button><div class="top-avatar">К</div></div></header>

      <section class="content" id="view-projects">
        <div class="page-heading"><div><div class="eyebrow"><span class="eyebrow-line"></span> HAREK PLUGIN FORGE <span class="eyebrow-version">ПРЕДВАРИТЕЛЬНЫЙ ПРОСМОТР</span></div><h1>Твори без <span>границ.</span></h1><p class="page-subtitle">Создавай, проверяй и упаковывай плагины для Harek — в одном месте.</p></div><button class="button button-primary" id="newProject">${icons.plus}<span>Новый плагин</span><kbd>⌘ N</kbd></button></div>

        <div class="stats-row"><div class="stat-card"><span class="stat-icon mint-icon">${icons.cube}</span><div><span class="stat-label">Всего проектов</span><strong>03</strong></div><span class="stat-trend">+1 за неделю</span></div><div class="stat-card"><span class="stat-icon amber-icon">${icons.terminal}</span><div><span class="stat-label">Сборок за месяц</span><strong>12</strong></div><span class="stat-trend neutral">Последняя сегодня</span></div><div class="stat-card"><span class="stat-icon violet-icon">${icons.spark}</span><div><span class="stat-label">Версия SDK</span><strong class="sdk-stat">1.2.0 <i>актуально</i></strong></div><span class="stat-trend neutral">Обновлено 2 дня назад</span></div></div>

        <div class="section-heading"><div><h2>Твои плагины <span class="section-count">03</span></h2><p>Продолжи работу или начни что-то новое</p></div><div class="list-controls"><label class="search-box">${icons.search}<input id="projectSearch" type="search" placeholder="Найти проект..." /></label><button class="filter-button" id="filterButton">Все проекты <span>⌄</span></button></div></div>

        <div class="project-grid" id="projectGrid">
          <article class="project-card featured" data-name="Focus Timer" data-type="Виджет рабочего стола">
            <div class="card-top"><div class="plugin-icon timer-icon"><span>◷</span></div><button class="more-button" aria-label="Меню проекта">···</button></div>
            <div class="card-title-row"><h3>Focus Timer</h3><span class="build-badge success"><i></i> Собран</span></div><p class="card-description">Минималистичный таймер для фокус-сессий по технике Pomodoro.</p>
            <div class="tag-row"><span class="tag tag-widget">Виджет рабочего стола</span><span class="tag tag-version">v1.0.2</span></div>
            <div class="card-bottom"><div class="updated"><span class="mini-avatar">К</span><span>Обновлён <strong>сегодня</strong></span></div><button class="open-project">Открыть ${icons.chevron}</button></div>
          </article>
          <article class="project-card" data-name="Quick Notes" data-type="Виджет рабочего стола">
            <div class="card-top"><div class="plugin-icon notes-icon"><span>✳</span></div><button class="more-button" aria-label="Меню проекта">···</button></div>
            <div class="card-title-row"><h3>Quick Notes</h3><span class="build-badge draft"><i></i> Черновик</span></div><p class="card-description">Быстрые заметки, которые всегда под рукой на рабочем столе.</p>
            <div class="tag-row"><span class="tag tag-widget">Виджет рабочего стола</span><span class="tag tag-version">v0.3.0</span></div>
            <div class="card-bottom"><div class="updated"><span class="mini-avatar">К</span><span>Обновлён <strong>вчера</strong></span></div><button class="open-project">Открыть ${icons.chevron}</button></div>
          </article>
          <article class="project-card" data-name="Weather Card" data-type="Расширение ядра">
            <div class="card-top"><div class="plugin-icon weather-icon"><span>☼</span></div><button class="more-button" aria-label="Меню проекта">···</button></div>
            <div class="card-title-row"><h3>Weather Card</h3><span class="build-badge error"><i></i> Есть ошибки</span></div><p class="card-description">Погода на сегодня с прогнозом прямо на холсте Harek.</p>
            <div class="tag-row"><span class="tag tag-extension">Расширение ядра</span><span class="tag tag-version">v0.1.0</span></div>
            <div class="card-bottom"><div class="updated"><span class="mini-avatar">К</span><span>Обновлён <strong>3 дня назад</strong></span></div><button class="open-project">Открыть ${icons.chevron}</button></div>
          </article>
          <button class="create-card" id="createCard"><span class="create-icon">${icons.plus}</span><strong>Создать новый плагин</strong><span>Выбери шаблон и начни с чистого листа</span><span class="create-shortcut">Это займёт меньше минуты <span>→</span></span></button>
        </div>
        <div class="empty-search" id="emptySearch" hidden><span>Ничего не найдено</span><p>Попробуй изменить запрос или очистить поиск.</p></div>

        <div class="bottom-banner"><div class="banner-glow"></div><div class="banner-spark">${icons.spark}</div><div class="banner-copy"><strong>Создавай с Harek SDK</strong><span>Все нужные инструменты и типы уже ждут тебя.</span></div><button id="docsButton">Открыть документацию <span>↗</span></button><div class="banner-decoration">H</div></div>
        <footer class="footer"><span>HAREK PLUGIN FORGE <i>·</i> НЕЗАВИСИМЫЙ ИНСТРУМЕНТ ДЛЯ HAREK</span><span>Сделано для создателей <b>✳</b></span></footer>
      </section>
    </main>
  </div>

  <div class="modal-backdrop" id="modalBackdrop" hidden><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><button class="modal-close" id="modalClose" aria-label="Закрыть">×</button><div class="modal-kicker">НОВЫЙ ПРОЕКТ</div><h2 id="modalTitle">С чего начнём?</h2><p class="modal-subtitle">Выбери основу — всё остальное можно изменить позже.</p><div class="template-options"><button class="template-option selected" data-template="board-widget"><span class="template-icon mint-icon">${icons.grid}</span><span><strong>Виджет рабочего стола</strong><small>Интерактивный модуль для холста Harek</small></span><span class="radio-dot"></span></button><button class="template-option" data-template="core-extension"><span class="template-icon violet-icon">${icons.cube}</span><span><strong>Расширение ядра</strong><small>Системные хуки и интеграции платформы</small></span><span class="radio-dot"></span></button><button class="template-option" data-template="blank"><span class="template-icon amber-icon">${icons.spark}</span><span><strong>Пустой проект</strong><small>Начни с минимального TypeScript-шаблона</small></span><span class="radio-dot"></span></button></div><label class="field-label" for="pluginName">НАЗВАНИЕ ПРОЕКТА</label><input class="name-input" id="pluginName" value="My First Plugin" maxlength="48" /><div class="form-hint"><span class="hint-dot"></span> ID плагина будет создан автоматически</div><div class="modal-actions"><button class="button button-quiet" id="cancelCreate">Отмена</button><button class="button button-primary" id="confirmCreate">Создать проект <span>→</span></button></div></section></div>
  <div class="toast" id="toast" role="status"></div>
`;

const toast = (message) => {
  const el = document.querySelector('#toast');
  el.textContent = message;
  el.classList.add('visible');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove('visible'), 2800);
};

const backdrop = document.querySelector('#modalBackdrop');
const openModal = () => { backdrop.hidden = false; document.querySelector('#pluginName').focus(); };
const closeModal = () => { backdrop.hidden = true; };
document.querySelector('#newProject').addEventListener('click', openModal);
document.querySelector('#createCard').addEventListener('click', openModal);
document.querySelector('#modalClose').addEventListener('click', closeModal);
document.querySelector('#cancelCreate').addEventListener('click', closeModal);
backdrop.addEventListener('click', (event) => { if (event.target === backdrop) closeModal(); });
document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'n') { event.preventDefault(); openModal(); }
  if (event.key === 'Escape' && !backdrop.hidden) closeModal();
});
document.querySelectorAll('.template-option').forEach((option) => option.addEventListener('click', () => {
  document.querySelectorAll('.template-option').forEach((item) => item.classList.remove('selected'));
  option.classList.add('selected');
}));
document.querySelector('#confirmCreate').addEventListener('click', () => {
  const name = document.querySelector('#pluginName').value.trim();
  if (!name) { document.querySelector('#pluginName').focus(); return; }
  closeModal();
  toast(`Шаблон «${name}» готовится — мастер проектов скоро появится.`);
});

document.querySelector('#projectSearch').addEventListener('input', (event) => {
  const query = event.target.value.trim().toLocaleLowerCase('ru');
  let visible = 0;
  document.querySelectorAll('.project-card').forEach((card) => {
    const match = `${card.dataset.name} ${card.dataset.type}`.toLocaleLowerCase('ru').includes(query);
    card.hidden = !match;
    if (match) visible++;
  });
  document.querySelector('#createCard').hidden = Boolean(query);
  document.querySelector('#emptySearch').hidden = visible !== 0;
});

document.querySelectorAll('.nav-item[data-view]').forEach((item) => item.addEventListener('click', () => {
  if (item.dataset.view !== 'projects') { toast(`${item.querySelector('span').textContent} — раздел появится в следующих версиях.`); return; }
  document.querySelectorAll('.nav-item').forEach((nav) => nav.classList.remove('active'));
  item.classList.add('active');
}));
document.querySelectorAll('.recent-item').forEach((item) => item.addEventListener('click', () => {
  document.querySelectorAll('.recent-item').forEach((recent) => recent.classList.remove('selected'));
  item.classList.add('selected');
  toast(`Выбран проект «${item.querySelectorAll('span')[1].textContent}».`);
}));
document.querySelectorAll('.open-project').forEach((button) => button.addEventListener('click', () => {
  const name = button.closest('.project-card').dataset.name;
  toast(`Редактор «${name}» будет добавлен следующим этапом.`);
}));
document.querySelectorAll('.more-button').forEach((button) => button.addEventListener('click', () => toast('Меню проекта — скоро.')));
document.querySelector('#kernelInfo').addEventListener('click', () => toast('Демо-режим: подключение к ядру пока не настроено.'));
document.querySelector('#docsButton').addEventListener('click', () => window.open('https://github.com/kirillsql1kaa11/harek-sdk', '_blank', 'noopener,noreferrer'));
document.querySelector('#helpButton').addEventListener('click', () => toast('Harek Plugin Forge · Предварительная версия 0.1.0'));
document.querySelector('#filterButton').addEventListener('click', () => toast('Фильтры статуса появятся в следующем обновлении.'));
