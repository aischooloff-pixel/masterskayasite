# Мастерская Бизнеса — сайт

Продающий многостраничный сайт агентства: статический HTML/CSS/JS, без сборки.

## Стек

- Чистый HTML + CSS (дизайн-система в `assets/css/main.css`)
- GSAP 3 + ScrollTrigger (вендорено в `assets/js/vendor/`)
- Шрифты self-hosted: Unbounded, Golos Text, JetBrains Mono (кириллица + латиница)
- Деплой: Vercel (`vercel.json`, cleanUrls)

## Структура

| URL | Файл |
|---|---|
| `/` | `index.html` |
| `/services` | `services.html` |
| `/cases` | `cases/index.html` |
| `/cases/<slug>` | `cases/<slug>.html` |
| `/about` | `about.html` |
| `/privacy`, `/terms` | `privacy.html`, `terms.html` |

## Локальный запуск

```bash
npx serve .
```

## Перед публикацией заменить

- Кейсы — примеры-заглушки (помечены HTML-комментариями)
- Контакты: `@masterskaya_biz`, `hello@masterskaya.biz`
- Цены на `/services`
- Реквизиты в `/privacy` и `/terms`
