# Sector 7 — Website

Official landing page for **Sector 7** — a cooperative tactical horror. Modern special forces against Slavic folklore, past the quarantine line.

**by St1c1n**

![Боец Sector 7, три четверти](assets/screen-3.jpg)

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

The page is one screen-story: operation brief, locations, features, a field terminal, fighter turnaround, and contacts. Copy is in Russian. Age mark on the page: 18+.

- Cooperative, 1–4
- Tactical horror
- Readiness shown on the page: 15%

## Screenshots

Fighter turnaround. Same soldier, same light, dark background. These are the frames in the gallery.

| Спина | Лицевая | Три четверти |
|---|---|---|
| ![Спина](assets/screen-1.jpg) | ![Лицевая](assets/screen-2.jpg) | ![Три четверти](assets/screen-3.jpg) |

Locations used on the page:

| Лес | Деревня | Дорога |
|---|---|---|
| ![Лес](assets/about-bg.jpg) | ![Деревня](assets/gallery-bg.jpg) | ![Дорога](assets/features-bg.jpg) |

| Сюжет | Контакты |
|---|---|
| ![Вертолёт](assets/story-bg.jpg) | ![Отряд в снегу](assets/contacts-bg.jpg) |

The first screen uses `assets/hero.jpg`.

### Оберег

New squad frames from `OBEREJ`. Same four fighters, snow, the armored truck. The full set is on the gallery.

| Вертолёт | Часовня | Привал |
|---|---|---|
| ![Отряд у вертолёта](OBEREJ/6.jpg) | ![Подход к часовне](OBEREJ/7.jpg) | ![Костёр](OBEREJ/8.jpg) |

| Периметр | Порог | Мост |
|---|---|---|
| ![Контакт у машины](OBEREJ/0.jpg) | ![Дверной проём](OBEREJ/15.jpg) | ![Река](OBEREJ/17.jpg) |

## Repository structure

```
├── index.html          # Page shell
├── style.css           # Styles
├── src/                # React page
│   ├── App.tsx
│   └── main.tsx
├── assets/             # Hero, fighter, locations
│   ├── hero.jpg
│   ├── screen-1.jpg    # Спина
│   ├── screen-2.jpg    # Лицевая
│   ├── screen-3.jpg    # Три четверти
│   ├── about-bg.jpg    # Лес
│   ├── features-bg.jpg # Дорога
│   ├── gallery-bg.jpg  # Деревня
│   ├── story-bg.jpg    # Вертолёт
│   └── contacts-bg.jpg # Отряд в снегу
├── OBEREJ/             # Squad frames, 18 shots
│   ├── 0.jpg … 9.jpg
│   └── 11.jpg … 18.jpg
├── package.json
└── README.md
```

`assets/PUT_IMAGES_HERE.txt` lists frames that can still be replaced in place. The site picks up a file when the name stays the same.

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
