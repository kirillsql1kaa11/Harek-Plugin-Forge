import './style.css';
import JSZip from 'jszip';

const app = document.querySelector('#app');
const icons = {
  grid: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>',
  cube: '<svg viewBox="0 0 24 24"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.3 7.6 7.7 4.5 7.7-4.5M12 12v9"/></svg>',
  terminal: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3m6 0h4"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg>',
  chevron: '<svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>',
  spark: '<svg viewBox="0 0 24 24"><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/></svg>',
};

app.innerHTML = `
  <div class="shell"><aside class="sidebar">
    <a class="brand" href="#"><span class="brand-mark">h<span>.</span></span><span class="brand-name">harek<span>forge</span></span></a>
    <div class="workspace-switcher"><div class="workspace-icon">HF</div><div class="workspace-copy"><strong>Мастерская</strong><span>Локальный проект</span></div></div>
    <div class="nav-label">РАБОЧЕЕ ПРОСТРАНСТВО</div><nav class="primary-nav"><button class="nav-item active" data-view="projects">${icons.grid}<span>Проекты</span><span class="nav-count" id="projectCount">0</span></button><button class="nav-item" data-view="templates">${icons.cube}<span>Шаблоны</span></button><button class="nav-item" data-view="console">${icons.terminal}<span>Проверка</span></button></nav>
    <div class="sidebar-divider"></div><div class="nav-label">ПОСЛЕДНИЕ ПРОЕКТЫ</div><div class="recent-list" id="recentList"><span class="recent-empty">Создайте первый плагин</span></div>
    <div class="sidebar-bottom"><div class="kernel-card"><div class="kernel-top"><span class="online-dot"></span><span>HAREK TOOLCHAIN</span><span class="kernel-version">SDK</span></div><p>Манифесты и шаблоны готовы</p><button id="kernelInfo">О SDK и ядре <span>↗</span></button></div><div class="profile"><div class="avatar">H</div><div class="profile-copy"><strong>Harek Plugin Forge</strong><span>Локальная мастерская</span></div></div></div>
  </aside>
  <main class="main-area"><header class="topbar"><div class="breadcrumbs"><span>Мастерская</span>${icons.chevron}<strong id="breadcrumbCurrent">Проекты</strong></div><div class="topbar-right"><span class="save-status"><i></i> Проекты хранятся на этом устройстве</span></div></header>
      <section class="content" id="view-projects"><div class="page-heading"><div><div class="eyebrow"><span class="eyebrow-line"></span> HAREK PLUGIN FORGE <span class="eyebrow-version">SDK 0.1.0 · CORE 0.4.2</span></div><h1>Твори без <span>границ.</span></h1><p class="page-subtitle">Создавай, проверяй и упаковывай плагины для Harek — в одном месте.</p></div><button class="button button-primary" id="newProject">${icons.plus}<span>Новый плагин</span><kbd>Ctrl N</kbd></button></div>
    <div class="stats-row"><div class="stat-card"><span class="stat-icon mint-icon">${icons.cube}</span><div><span class="stat-label">Локальные проекты</span><strong id="statProjects">00</strong></div></div><div class="stat-card"><span class="stat-icon amber-icon">${icons.terminal}</span><div><span class="stat-label">Установлено SDK</span><strong class="sdk-stat">GitHub <i>main</i></strong></div></div><div class="stat-card"><span class="stat-icon violet-icon">${icons.spark}</span><div><span class="stat-label">Формат сборки</span><strong class="sdk-stat">.harekplugin</strong></div></div></div>
    <div class="section-heading"><div><h2>Твои плагины <span class="section-count" id="sectionCount">00</span></h2><p>Проекты сохранены в локальном хранилище браузера</p></div><div class="list-controls"><label class="search-box">${icons.search}<input id="projectSearch" type="search" placeholder="Найти проект…" /></label></div></div>
    <div class="project-grid" id="projectGrid"></div><div class="empty-search" id="emptySearch"><span>Пока нет проектов</span><p>Создай первый плагин — с готовым манифестом и примером на Harek SDK.</p><button class="button button-primary" id="emptyCreate">${icons.plus}<span>Создать плагин</span></button></div>
    <div class="bottom-banner"><div class="banner-spark">${icons.spark}</div><div class="banner-copy"><strong>Создано для Harek SDK</strong><span>Типы, жизненный цикл и manifest.json соответствуют SDK репозиторию.</span></div><button id="docsButton">Открыть SDK <span>↗</span></button><div class="banner-decoration">H</div></div><footer class="footer"><span>HAREK PLUGIN FORGE · НЕЗАВИСИМЫЙ ИНСТРУМЕНТ ДЛЯ HAREK</span><span>SDK: GitHub main</span></footer>
  </section>
  <section class="content editor-view" id="editorView" hidden><div class="editor-heading"><div><button class="back-link" id="backToProjects">← Все проекты</button><div class="eyebrow"><span class="eyebrow-line"></span> КОНСТРУКТОР ПЛАГИНА</div><h1 id="editorTitle">Проект</h1><p class="page-subtitle" id="editorId"></p></div><div class="editor-actions"><button class="button button-quiet" id="saveEditor">Сохранить</button><button class="button button-primary" id="buildEditor">Скачать .harekplugin <span>↗</span></button></div></div><div class="builder-layout"><section class="builder-panel code-panel"><div class="builder-panel-heading"><div><strong>index.js</strong><span>JavaScript · lifecycle Harek</span></div><span class="online-dot"></span></div><div class="component-toolbar"><span>КОМПОНЕНТЫ</span><button data-snippet="button">＋ Кнопка</button><button data-snippet="card">＋ Карточка</button><button data-snippet="storage">＋ Storage</button><button data-snippet="logger">＋ Логирование</button></div><textarea id="codeEditor" class="code-editor" spellcheck="false" aria-label="Редактор кода"></textarea><div class="editor-hint">Выбери место в коде и нажми компонент, чтобы вставить готовый фрагмент.</div></section><aside class="builder-panel settings-panel"><div class="builder-panel-heading"><div><strong>Настройки плагина</strong><span>manifest.json</span></div>${icons.cube}</div><label class="field-label" for="editName">НАЗВАНИЕ</label><input class="name-input" id="editName" maxlength="48"><div class="settings-pair"><div><label class="field-label" for="editVersion">ВЕРСИЯ</label><input class="name-input" id="editVersion"></div><div><label class="field-label" for="editAuthor">АВТОР</label><input class="name-input" id="editAuthor"></div></div><label class="field-label" for="editDescription">ОПИСАНИЕ</label><textarea class="name-input settings-description" id="editDescription" rows="3"></textarea><label class="field-label" for="editPermissions">РАЗРЕШЕНИЯ SDK</label><input class="name-input" id="editPermissions" placeholder="storage:local, network:read"><div class="settings-note">Укажи разрешения через запятую. Экспорт проверит манифест по SDK.</div><div class="component-help"><strong>Быстрые вставки</strong><p>Вставляют примеры в позицию курсора. Проверь расположение кода и сохрани перед сборкой.</p></div></aside></div></section></main></div>
    <div class="modal-backdrop" id="modalBackdrop" hidden><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><button class="modal-close" id="modalClose" aria-label="Закрыть">×</button><div class="modal-kicker">НОВЫЙ ПРОЕКТ</div><h2 id="modalTitle">С чего начнём?</h2><p class="modal-subtitle">Выбери тип плагина и задай его название.</p><div class="template-options"><button class="template-option selected" data-template="board-widget"><span class="template-icon mint-icon">${icons.grid}</span><span><strong>Виджет доски</strong><small>Виджет с onLoad, render и onUnload</small></span><span class="radio-dot"></span></button><button class="template-option" data-template="core-extension"><span class="template-icon violet-icon">${icons.cube}</span><span><strong>Расширение ядра</strong><small>Системный модуль с доступом к хукам</small></span><span class="radio-dot"></span></button></div><label class="field-label" for="pluginName">НАЗВАНИЕ ПЛАГИНА</label><input class="name-input" id="pluginName" value="My First Plugin" maxlength="48"/><div class="form-hint"><span class="hint-dot"></span> ID, тип и точка входа будут добавлены в manifest.json</div><div class="modal-actions"><button class="button button-quiet" id="cancelCreate">Отмена</button><button class="button button-primary" id="confirmCreate">Создать проект <span>→</span></button></div></section></div><div class="toast" id="toast" role="status"></div>`;

const STORAGE_KEY = 'harek-forge-projects-v1';
const permissions = ['network:read','network:write','filesystem:read','filesystem:write','storage:local','system:info','clipboard:read','clipboard:write','kernel:internal'];
const typeLabels = { 'board-widget': 'Виджет доски', 'core-extension': 'Расширение ядра' };
const readProjects = () => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch { return []; } };
let projects = readProjects();
const toast = (message) => { const el = document.querySelector('#toast'); el.textContent = message; el.classList.add('visible'); clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove('visible'), 3200); };
const safeId = value => value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 36) || 'my-plugin';
const escapeHTML = value => value.replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const escapeJS = value => JSON.stringify(value).replace(/</g, '\\u003c');

function renderProjects(query = '') {
  const grid = document.querySelector('#projectGrid');
  const normalized = query.trim().toLocaleLowerCase('ru');
  const filtered = projects.filter(p => `${p.name} ${typeLabels[p.type]} ${p.manifest.id}`.toLocaleLowerCase('ru').includes(normalized));
  grid.innerHTML = filtered.map(p => `<article class="project-card" data-id="${escapeHTML(p.manifest.id)}"><div class="card-top"><div class="plugin-icon ${p.type === 'core-extension' ? 'notes-icon' : 'timer-icon'}"><span>${p.type === 'core-extension' ? '◇' : '▦'}</span></div><button class="more-button" data-delete="${escapeHTML(p.manifest.id)}" aria-label="Удалить ${escapeHTML(p.name)}">···</button></div><div class="card-title-row"><h3>${escapeHTML(p.name)}</h3><span class="build-badge ${p.valid ? 'success' : 'error'}"><i></i>${p.valid ? 'Манифест OK' : 'Ошибки'}</span></div><p class="card-description">${escapeHTML(p.manifest.description || 'Новый плагин Harek')}</p><div class="tag-row"><span class="tag ${p.type === 'core-extension' ? 'tag-extension' : 'tag-widget'}">${typeLabels[p.type]}</span><span class="tag tag-version">v${escapeHTML(p.manifest.version)}</span></div><div class="card-bottom"><div class="updated"><span>ID <strong>${escapeHTML(p.manifest.id)}</strong></span></div><button class="open-project" data-edit="${escapeHTML(p.manifest.id)}">Открыть конструктор ${icons.chevron}</button></div></article>`).join('');
  document.querySelector('#emptySearch').hidden = filtered.length > 0;
  if (!projects.length) document.querySelector('#emptySearch span').textContent = 'Пока нет проектов';
  else document.querySelector('#emptySearch span').textContent = 'Ничего не найдено';
  document.querySelector('#emptySearch p').textContent = projects.length ? 'Попробуй изменить поисковый запрос.' : 'Создай первый плагин — с готовым манифестом и примером на Harek SDK.';
  const count = String(projects.length).padStart(2, '0');
  document.querySelector('#projectCount').textContent = projects.length;
  document.querySelector('#statProjects').textContent = count;
  document.querySelector('#sectionCount').textContent = count;
  document.querySelector('#recentList').innerHTML = projects.slice(-4).reverse().map(p => `<button class="recent-item" data-open="${escapeHTML(p.manifest.id)}"><span class="project-dot mint"></span><span>${escapeHTML(p.name)}</span></button>`).join('') || '<span class="recent-empty">Создайте первый плагин</span>';
  grid.querySelectorAll('[data-edit]').forEach(button => button.addEventListener('click', () => openEditor(button.dataset.edit)));
  grid.querySelectorAll('[data-delete]').forEach(button => button.addEventListener('click', () => deleteProject(button.dataset.delete)));
  document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => exportPlugin(button.dataset.open)));
}

function validateManifest(m) {
  const errors = [];
  if (typeof m.id !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*(\.[a-z0-9]+(-[a-z0-9]+)*)+$/.test(m.id)) errors.push("id: требуется формат com.developer.my-plugin");
  if (typeof m.name !== 'string' || !m.name.trim()) errors.push('name: поле обязательно');
  if (typeof m.version !== 'string' || !/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/.test(m.version)) errors.push('version: требуется версия SemVer, например 1.0.0');
  if (typeof m.author !== 'string' || !m.author.trim()) errors.push('author: поле обязательно');
  if (!['board-widget','core-extension','background-service'].includes(m.type)) errors.push('type: неизвестный тип плагина');
  if (typeof m.entry !== 'string' || !m.entry.trim()) errors.push('entry: поле обязательно');
  if (m.permissions && (!Array.isArray(m.permissions) || m.permissions.some(p => !permissions.includes(p)))) errors.push('permissions: содержит неподдерживаемое разрешение SDK');
  if (m.defaultSize && (!Number.isFinite(m.defaultSize.width) || m.defaultSize.width <= 0 || !Number.isFinite(m.defaultSize.height) || m.defaultSize.height <= 0)) errors.push('defaultSize: ширина и высота должны быть положительными числами');
  return errors;
}

function projectFiles(project) {
  const { manifest, name } = project;
  const json = JSON.stringify(manifest, null, 2);
  const pkg = JSON.stringify({ name: safeId(name), version: manifest.version, private: true, type: 'module', scripts: { check: 'node --check index.js' } }, null, 2);
  const readme = `# ${name}\n\nHarek plugin generated by Harek Plugin Forge.\n\n## Develop\n\nThe plugin entry is plain JavaScript so Harek Core can load it directly from the archive. The Harek SDK defines the lifecycle contracts used by the host.\n\n\`\`\`sh\nnpm install\nnpm run check\n\`\`\`\n\nDrop the generated .harekplugin file onto the Harek Core board to install it.\n`;
  let source;
  if (manifest.type === 'board-widget') source = `export default class ${safeId(name).split('-').map(s => s[0]?.toUpperCase() + s.slice(1)).join('')} {\n  async onLoad(context) {\n    this.context = context;\n    this.context.logger.info('${manifest.id} loaded');\n  }\n\n  render(container) {\n    container.innerHTML = ${escapeJS(`<section style="font: 14px system-ui; padding: 16px"><h2>${name}</h2><p>Your Harek widget is ready.</p><button type="button">Click me</button></section>`)};\n    container.querySelector('button')?.addEventListener('click', () => {\n      this.context.logger.info('Widget button clicked');\n    });\n  }\n\n  async onUnload() {\n    this.context.logger.info('${manifest.id} unloaded');\n  }\n}\n`;
  else if (manifest.type === 'core-extension') source = `export default class ${safeId(name).split('-').map(s => s[0]?.toUpperCase() + s.slice(1)).join('')} {\n  async onKernelBoot(kernel) {\n    kernel.logger.info('${manifest.id} extension started');\n    kernel.hooks.get('beforePluginLoad').tap('${manifest.id}', async (_, args) => {\n      kernel.logger.info(\`Loading plugin: \${args.pluginId}\`);\n    });\n  }\n}\n`;
  else source = `export default class ${safeId(name).split('-').map(s => s[0]?.toUpperCase() + s.slice(1)).join('')} {\n  async onStart(context) {\n    context.logger.info('${manifest.id} service started');\n  }\n\n  async onStop() {\n    // Release timers, listeners, and other resources here.\n  }\n}\n`;
  return { 'manifest.json': json, 'package.json': pkg, 'README.md': readme, 'index.js': project.source || source, '.gitignore': 'node_modules/\n*.harekplugin\n' };
}

function openEditor(id) {
  const project = projects.find(item => item.manifest.id === id);
  if (!project) return;
  if (!project.source) project.source = projectFiles(project)['index.js'];
  const view = document.querySelector('#editorView');
  view.hidden = false;
  document.querySelector('#view-projects').hidden = true;
  document.querySelector('#breadcrumbCurrent').textContent = project.name;
  document.querySelector('#editorTitle').textContent = project.name;
  document.querySelector('#editorId').textContent = project.manifest.id;
  document.querySelector('#codeEditor').value = project.source;
  document.querySelector('#editName').value = project.manifest.name;
  document.querySelector('#editVersion').value = project.manifest.version;
  document.querySelector('#editAuthor').value = project.manifest.author;
  document.querySelector('#editDescription').value = project.manifest.description || '';
  document.querySelector('#editPermissions').value = (project.manifest.permissions || []).join(', ');
  view.dataset.projectId = id;
}

function closeEditor() {
  document.querySelector('#editorView').hidden = true;
  document.querySelector('#view-projects').hidden = false;
  document.querySelector('#breadcrumbCurrent').textContent = 'Проекты';
}

function saveEditor() {
  const project = projects.find(item => item.manifest.id === document.querySelector('#editorView').dataset.projectId);
  if (!project) return false;
  const manifest = { ...project.manifest, name: document.querySelector('#editName').value.trim(), version: document.querySelector('#editVersion').value.trim(), author: document.querySelector('#editAuthor').value.trim(), description: document.querySelector('#editDescription').value.trim(), permissions: document.querySelector('#editPermissions').value.split(',').map(value => value.trim()).filter(Boolean) };
  const errors = validateManifest(manifest);
  if (errors.length) { toast(`Манифест не сохранён: ${errors.join('; ')}`); return false; }
  project.name = manifest.name;
  project.manifest = manifest;
  project.source = document.querySelector('#codeEditor').value;
  project.valid = true;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  document.querySelector('#editorTitle').textContent = project.name;
  document.querySelector('#editorId').textContent = manifest.id;
  renderProjects(document.querySelector('#projectSearch').value);
  toast('Исходник и manifest.json сохранены локально.');
  return true;
}

function insertSnippet(snippet) {
  const editor = document.querySelector('#codeEditor');
  editor.setRangeText(`\n${snippet}\n`, editor.selectionStart, editor.selectionEnd, 'end');
  editor.focus();
}

async function exportPlugin(id) {
  const project = projects.find(p => p.manifest.id === id);
  if (!project) return;
  const errors = validateManifest(project.manifest);
  if (errors.length) { toast(`Сборка заблокирована: ${errors.join('; ')}`); return; }
  const zip = new JSZip();
  for (const [path, content] of Object.entries(projectFiles(project))) zip.file(path, content);
  const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 8 } });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a'); anchor.href = url; anchor.download = `${safeId(project.name)}.harekplugin`; anchor.click();
  URL.revokeObjectURL(url);
  toast(`Собран ${anchor.download} — архив готов к установке в Harek Core.`);
}

function deleteProject(id) {
  const project = projects.find(p => p.manifest.id === id);
  if (!project || !confirm(`Удалить проект «${project.name}» из локального списка?`)) return;
  projects = projects.filter(p => p.manifest.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects)); renderProjects(document.querySelector('#projectSearch').value); toast('Проект удалён из локального списка.');
}

const backdrop = document.querySelector('#modalBackdrop');
const openModal = () => { backdrop.hidden = false; document.querySelector('#pluginName').focus(); };
const closeModal = () => { backdrop.hidden = true; };
document.querySelector('#newProject').addEventListener('click', openModal);
document.querySelector('#emptyCreate').addEventListener('click', openModal);
document.querySelector('#modalClose').addEventListener('click', closeModal);
document.querySelector('#cancelCreate').addEventListener('click', closeModal);
backdrop.addEventListener('click', event => { if (event.target === backdrop) closeModal(); });
document.addEventListener('keydown', event => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'n') { event.preventDefault(); openModal(); } if (event.key === 'Escape' && !backdrop.hidden) closeModal(); });
document.querySelectorAll('.template-option').forEach(option => option.addEventListener('click', () => { document.querySelectorAll('.template-option').forEach(item => item.classList.remove('selected')); option.classList.add('selected'); }));
document.querySelector('#confirmCreate').addEventListener('click', () => {
  const name = document.querySelector('#pluginName').value.trim();
  if (!name) { document.querySelector('#pluginName').focus(); return; }
  const type = document.querySelector('.template-option.selected').dataset.template;
  const id = `com.${safeId(name)}.harek`;
  if (projects.some(p => p.manifest.id === id)) { toast('Проект с таким ID уже существует. Измени название.'); return; }
  const manifest = { id, name, version: '1.0.0', author: 'Harek Developer', description: `${name} — ${typeLabels[type]} для Harek.`, type, entry: 'index.js', permissions: type === 'board-widget' ? ['storage:local'] : [] , ...(type === 'board-widget' ? { defaultSize: { width: 320, height: 220 } } : {}) };
  const errors = validateManifest(manifest);
  if (errors.length) { toast(`Ошибка манифеста SDK: ${errors.join('; ')}`); return; }
  const project = { name, type, manifest, valid: true, createdAt: new Date().toISOString() };
  project.source = projectFiles(project)['index.js'];
  projects.push(project);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  closeModal(); document.querySelector('#pluginName').value = 'My First Plugin'; renderProjects();
  toast(`«${name}» создан: manifest.json проверен по правилам Harek SDK.`);
});
document.querySelector('#projectSearch').addEventListener('input', event => renderProjects(event.target.value));
document.querySelector('#backToProjects').addEventListener('click', closeEditor);
document.querySelector('#saveEditor').addEventListener('click', saveEditor);
document.querySelector('#buildEditor').addEventListener('click', () => { if (saveEditor()) exportPlugin(document.querySelector('#editorView').dataset.projectId); });
document.querySelectorAll('[data-snippet]').forEach(button => button.addEventListener('click', () => {
  const snippets = {
    button: "container.querySelector('button')?.addEventListener('click', () => {\n  this.context.logger.info('Button clicked');\n});",
    card: "const card = document.createElement('article');\ncard.style.cssText = 'padding:16px;border:1px solid #d4d4d4;border-radius:12px;margin:8px 0';\ncard.innerHTML = '<strong>Новая карточка</strong><p>Измени этот текст под свой плагин.</p>';\ncontainer.append(card);",
    storage: "await this.context.storage.set('lastOpened', Date.now());\nconst savedValue = await this.context.storage.get('lastOpened');\nthis.context.logger.info('Saved value:', savedValue);",
    logger: "this.context.logger.info('Плагин готов');\nthis.context.logger.warn('Пример предупреждения');",
  };
  insertSnippet(snippets[button.dataset.snippet]);
}));
document.querySelector('#docsButton').addEventListener('click', () => window.open('https://github.com/kirillsql1kaa11/harek-sdk', '_blank', 'noopener,noreferrer'));
document.querySelector('#kernelInfo').addEventListener('click', () => window.open('https://github.com/kirillsql1kaa11/harek-core', '_blank', 'noopener,noreferrer'));
document.querySelectorAll('.nav-item[data-view]').forEach(item => item.addEventListener('click', () => { document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active')); item.classList.add('active'); toast(item.dataset.view === 'console' ? 'Проверка манифеста выполняется при создании и экспорте плагина.' : item.dataset.view === 'templates' ? 'Доступны виджет, расширение ядра и фоновый сервис.' : 'Локальные проекты Harek Plugin Forge.'); }));
renderProjects();
