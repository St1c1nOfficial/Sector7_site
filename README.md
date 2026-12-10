# Sector 7 — Website

Official landing page for **Sector 7** — a cooperative tactical horror. Modern special forces against Slavic folklore, past the quarantine line.

**by St1c1n**

![Отряд идёт к часовне](assets/hero.jpg)

## Links

| | URL |
|---|-----|
| 🌐 **Website** | https://st1c1nofficial.github.io/Sector7_site/ |
| 📦 Website repository | https://github.com/St1c1nOfficial/Sector7_site |
| Telegram | https://t.me/ST1C1N |
| ВКонтакте | https://vk.com/st1c1n |
| TikTok | https://www.tiktok.com/@sectorsevenofficial |

> GitHub account: **[St1c1nOfficial](https://github.com/St1c1nOfficial)**  
> Brand / author: **St1c1n**

## About the project

Closed ground. Missing people. Signals from places that should no longer exist.

The page is one screen-story: operation brief, locations, features, a field terminal, a short squad row, and contacts. Copy is in Russian. Age mark on the page: 18+.

- Cooperative, 1–4
- Tactical horror
- Readiness shown on the page: 15%

## Frames

Nine photographs, each with one job. The first screen is above.

| Сюжет | Контакты | Привал |
|---|---|---|
| ![Вертолёт](assets/story.jpg) | ![Отряд у избы](assets/squad.jpg) | ![Костёр](assets/camp.jpg) |

## Repository structure

```
├── index.html          # Page shell
├── style.css           # Styles
├── src/                # React page
│   ├── App.tsx
│   └── main.tsx
├── assets/
│   ├── hero.jpg        # Первый экран, часовня
│   ├── road.jpg        # Дорога
│   ├── village.jpg     # Деревня
│   ├── forest.jpg      # Лес
│   ├── door.jpg        # Порог
│   ├── contact.jpg     # Контакт
│   ├── camp.jpg        # Привал
│   ├── story.jpg       # Вертолёт
│   └── squad.jpg       # Контакты
├── package.json
└── README.md
```

## Local preview

```bash
npm install
npm run dev
```

Then open: http://localhost:5174/

Production build: `npm run build`. Files land in `dist`.

## GitHub Pages

Pages are deployed from the `main` branch by GitHub Actions (`.github/workflows/pages.yml`).

- **Branch:** `main`
- **Build:** Vite, base path `/Sector7_site/`
- **URL:** https://st1c1nofficial.github.io/Sector7_site/

If the site has not updated yet — wait 1–2 minutes or hard-refresh with Ctrl+F5.

## License

Website content is for the Sector 7 project.
