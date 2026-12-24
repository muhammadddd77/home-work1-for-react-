# MG Portfolio

Портфолио на Next.js, TypeScript и Tailwind CSS.

## Запуск

```bash
npm install
npm run dev
```

Открыть http://localhost:3000

## Сообщения из формы

Сохраняются в `db.json`, в раздел `messages`.

## Папки

| Папка | Что внутри |
|---|---|
| `src/app` | страницы: каждая папка это адрес |
| `src/components` | общие блоки |
| `src/i18n` | переводы EN и RU |
| `src/lib` | чтение `db.json` и ссылки меню |
| `content/blog` | статьи MDX |
| `public/images` | фото и картинки |
| `db.json` | проекты, статьи, навыки |

## Темы

| Тема | Где |
|---|---|
| Posts in MDX | `content/blog`, `src/app/blog/[slug]` |
| Dynamic routes | `src/app/blog/[slug]`, `src/app/projects/[slug]` |
| Streaming | `src/app/skills` |
| Modal preview | `src/app/@modal` |
| SSG | `src/app/blog/[slug]` |
| ISR | `src/app/projects/page.tsx` |
