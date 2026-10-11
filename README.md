# Harek Plugin Forge

Локальная мастерская для создания и упаковки плагинов [Harek Core](https://github.com/kirillsql1kaa11/harek-core) по контрактам [Harek SDK](https://github.com/kirillsql1kaa11/harek-sdk).

## Возможности

- Генерация стартовых проектов `board-widget`, `core-extension` и `background-service` с TypeScript, `manifest.json` и примерами на интерфейсах SDK.
- Валидация обязательных полей, SemVer, типа, разрешений и размеров виджета по текущим правилам `validateManifest` из SDK.
- Экспорт `.harekplugin` ZIP-архива с манифестом в корне и точкой входа `dist/index.js`.
- Поиск, локальное сохранение списка проектов в браузере и повторная сборка архива.

## Запуск

Требуется Node.js 20 или новее.

```sh
npm install
npm run dev
```

Проверка production-сборки: `npm run build`. Forge хранит метаданные проектов в `localStorage` этого браузера; скачивайте `.harekplugin`, чтобы сохранить или перенести исходники.

## Совместимость SDK и Core

Архив содержит исполняемый `index.js` без внешних импортов: загрузчик Harek Core импортирует точку входа как JavaScript-модуль и проверяет lifecycle виджета/расширения. В архив включается `manifest.json` с `entry: "index.js"`. Сгенерированные шаблоны реализуют контракты SDK для `board-widget` и `core-extension`.

Хотя SDK уже описывает `background-service`, текущий `PluginManager` Harek Core не запускает этот тип, поэтому Forge пока не предлагает такой шаблон. Пакет SDK пока не опубликован в npm; сам Forge не зависит от SDK во время запуска, а сверяет манифест со схемой и разрешениями из исходников SDK.

План дальнейшей работы: [`ROADMAP.md`](ROADMAP.md).

## Лицензия

MIT — см. [`LICENSE`](LICENSE).
