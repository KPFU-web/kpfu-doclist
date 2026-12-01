# Document Upload List

WordPress-блок для загрузки и отображения документов в виде списка со ссылками на скачивание.

## Возможности

- Загрузка нескольких документов через медиабиблиотеку WordPress
- Отображение названия, имени файла и размера
- Настройка отображения размера файла
- Поддержка перевода (i18n) — textdomain: `kpfu-doclist`

## Установка

1. Скопировать папку плагина в `/wp-content/plugins/`
2. Активировать плагин в админке WordPress
3. Добавить блок **Document Upload List** на страницу или в запись

## Сборка

Управлять зависимостями и собирать блок нужно через pnpm:

```bash
pnpm install
pnpm run build
```

## Перевод

Файлы переводов находятся в `languages/`. Готовые переводы: русский (ru_RU) и английский (en_US):

```bash
# регенерация .pot (требуется WP-CLI)
pnpm run make-pot

# компиляция .mo из .po (требуется WP-CLI)
wp i18n make-mo languages/kpfu-doclist-ru_RU.po

# генерация JED-JSON каталога для JS редактора
pnpm run make-i18n-json
```

Два уровня перевода:

- `.mo` файлы покрывают PHP-сторону: название, описание и ключевые слова блока (переводятся ядром из `block.json` по textdomain) и строки плагина в админке.
- JED-JSON каталог (`kpfu-doclist-<locale>-kpfu-doc-uploadlist-editor-script.json`) покрывает строки JS-интерфейса редактора. Ядро ищет каталог по имени обработчика скрипта и не конвертирует `.mo`, поэтому JSON генерируется из `.po` и коммитится в `languages/`.

Чтобы добавить язык: скопировать `kpfu-doclist.pot` в `languages/kpfu-doclist-<locale>.po`, заполнить `msgstr`, скомпилировать `.mo` и выполнить `pnpm run make-i18n-json`.

Плагин загружает textdomain на `plugins_loaded`, поэтому переводы применяются автоматически в соответствии с языком сайта.

## Требования

- WordPress 6.8+ (регистрация блока через `wp_register_block_types_from_metadata_collection`)
- PHP 7.2.24+
- Протестировано до WordPress 7.1

## Разработка

```bash
pnpm start         # вотчер с автопересборкой
pnpm run build     # финальная сборка
pnpm run lint:js   # проверка JS
pnpm run lint:css  # проверка стилей
pnpm run dev       # локальный WordPress через WP Playground
```