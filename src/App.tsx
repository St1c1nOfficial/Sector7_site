import { useEffect, useRef, useState } from "react";
import road from "../assets/features-bg.jpg";
import village from "../assets/gallery-bg.jpg";
import forest from "../assets/about-bg.jpg";
import back from "../assets/screen-1.jpg";
import front from "../assets/screen-2.jpg";
import side from "../assets/screen-3.jpg";
import story from "../assets/story-bg.jpg";
import contacts from "../assets/contacts-bg.jpg";
import ob0 from "../OBEREJ/0.jpg";
import ob1 from "../OBEREJ/1.jpg";
import ob2 from "../OBEREJ/2.jpg";
import ob3 from "../OBEREJ/3.jpg";
import ob4 from "../OBEREJ/4.jpg";
import ob5 from "../OBEREJ/5.jpg";
import ob6 from "../OBEREJ/6.jpg";
import ob7 from "../OBEREJ/7.jpg";
import ob8 from "../OBEREJ/8.jpg";
import ob9 from "../OBEREJ/9.jpg";
import ob11 from "../OBEREJ/11.jpg";
import ob12 from "../OBEREJ/12.jpg";
import ob13 from "../OBEREJ/13.jpg";
import ob14 from "../OBEREJ/14.jpg";
import ob15 from "../OBEREJ/15.jpg";
import ob16 from "../OBEREJ/16.jpg";
import ob17 from "../OBEREJ/17.jpg";
import ob18 from "../OBEREJ/18.jpg";

const slides = [
  { value: "road", label: "Дорога", src: road, alt: "Двое бойцов у внедорожника на ночной лесной дороге" },
  { value: "village", label: "Деревня", src: village, alt: "Отряд ведёт огонь у заброшенных деревянных домов" },
  { value: "forest", label: "Лес", src: forest, alt: "Четверо бойцов с фонарями в ночном лесу" },
];

const oberej = [
  { src: ob6, label: "Высадка", caption: "Вертолёт", alt: "Четверо бойцов идут от вертолёта на закате" },
  { src: ob7, label: "Часовня", caption: "Подход", alt: "Отряд идёт по снегу к деревянной часовне" },
  { src: ob9, label: "Изба", caption: "Пост", alt: "Четверо бойцов стоят у избы и бронемашины" },
  { src: ob8, label: "Привал", caption: "Костёр", alt: "Отряд сидит у костра, за спиной бронемашина" },
  { src: ob5, label: "Дорога", caption: "Ночь", alt: "Двое бойцов у бронемашины на заснеженной дороге" },
  { src: ob4, label: "Машина", caption: "Двое", alt: "Двое бойцов целятся на фоне бронемашины" },
  { src: ob0, label: "Периметр", caption: "Контакт", alt: "Четверо бойцов ведут огонь у бронемашины в лесу" },
  { src: ob1, label: "Лес", caption: "Залп", alt: "Четверо бойцов стреляют между заснеженных деревьев" },
  { src: ob12, label: "Двое", caption: "Лес", alt: "Двое бойцов ведут огонь между стволами" },
  { src: ob17, label: "Мост", caption: "Река", alt: "Двое бойцов стреляют у деревянного моста" },
  { src: ob2, label: "Деревня", caption: "Рывок", alt: "Отряд бежит по снегу и стреляет у изб" },
  { src: ob3, label: "Дым", caption: "Улицы", alt: "Отряд ведёт огонь в дыму между избами" },
  { src: ob11, label: "Один", caption: "Деревня", alt: "Боец стреляет на фоне заснеженных изб" },
  { src: ob15, label: "Порог", caption: "Изба", alt: "Боец стреляет из дверного проёма избы" },
  { src: ob14, label: "Пожар", caption: "Изба", alt: "Боец стреляет на фоне горящей избы" },
  { src: ob13, label: "Часовня", caption: "Один", alt: "Боец стреляет в метели у каменной часовни" },
  { src: ob16, label: "Снег", caption: "Машина", alt: "Боец стреляет рядом с бронемашиной в снегопад" },
  { src: ob18, label: "Капот", caption: "Контакт", alt: "Боец стреляет на фоне заснеженной бронемашины" },
];

const facts = [
  ["Готовность", "15%"],
  ["Формат", "Кооп 1–4"],
  ["Класс", "Тактический хоррор"],
  ["Сеть", "Допуск открыт"],
];

const features = [
  ["01", "Атмосферный мир", "Закрытые территории, где реальность перестаёт подчиняться известным законам."],
  ["02", "Кооператив", "Операции за периметром в группе от одного до четырёх бойцов."],
  ["03", "Тактика", "Вооружение, окружение и план. От этого зависит, кто вернётся."],
  ["04", "Фольклор", "Легенды и то, что прячется в лесах и пустых деревнях."],
  ["05", "Разведка", "Следы пропавших групп, обрывки данных и признаки аномалий."],
  ["06", "Противники", "Существа, которых нельзя просчитать обычным тактическим шаблоном."],
  ["07", "Аномалии", "Нестабильные сигналы, искажения пространства и сбои окружения."],
  ["08", "Разработка", "Новые локации, задания и угрозы добавляются по ходу работы."],
];

const terminalLines = [
  "ИНИЦИАЛИЗАЦИЯ ТЕРМИНАЛА...",
  "ПОДКЛЮЧЕНИЕ К ЗАКРЫТОЙ СЕТИ SECTOR-7...",
  "",
  "LOGIN: operator_07",
  "PASSWORD: ********",
  "",
  "ДОСТУП: ОМЕГА",
  "АВТОРИЗАЦИЯ УСПЕШНА",
  "",
  "ДЕЛО № R-01",
  "СТАТУС ОБЪЕКТА: ЗАСЕКРЕЧЕНО",
  "ОФИЦИАЛЬНАЯ ВЕРСИЯ: КАРАНТИН",
  "РЕАЛЬНАЯ ПРИЧИНА: СКРЫТО",
  "",
  "ПЕРИМЕТР НАРУШЕН",
  "СВЯЗЬ С ГРУППОЙ ПОТЕРЯНА",
  "«МЫ СЛЫШИМ ГОЛОСА В ЛЕСУ»",
  "",
  "НЕ ДОВЕРЯЙТЕ ВИЗУАЛЬНОМУ КОНТАКТУ",
  "НЕ ПОКИДАЙТЕ ПЕРИМЕТР",
  "НЕ СЛЕДУЙТЕ ЗА ГОЛОСАМИ",
  "",
  "ПОСЛЕДНЯЯ ЗАПИСЬ:",
  "«ОНО НАБЛЮДАЕТ ЗА НАМИ»",
];

function Mark() {
  return (
    <svg className="mark" viewBox="0 0 36 36" aria-hidden="true">
      <path d="M7 29 26.5 8" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M23.4 6.2 31 7.6 25.8 13.4Z" fill="currentColor" />
    </svg>
  );
}

function Terminal() {
  const rootRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const text = textRef.current;
    if (!root || !text) return;

    let stopped = false;
    let timer = 0;
    let line = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const step = () => {
      if (stopped || line >= terminalLines.length) return;
      text.textContent = terminalLines.slice(0, line + 1).join("\n");
      text.scrollTop = text.scrollHeight;
      line += 1;
      if (line >= terminalLines.length) return;
      timer = window.setTimeout(step, terminalLines[line - 1] === "" ? 90 : 150);
    };

    const start = () => {
      if (reduce) {
        text.textContent = terminalLines.join("\n");
        line = terminalLines.length;
        return;
      }
      if (timer || line >= terminalLines.length) return;
      if (line === 0) text.textContent = "";
      step();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) start();
          else {
            window.clearTimeout(timer);
            timer = 0;
          }
        });
      },
      { threshold: 0.25 },
    );

    observer.observe(root);
    return () => {
      stopped = true;
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="terminal" ref={rootRef}>
      <div className="terminal-bar">
        <span>SECTOR-7 // ARCHIVE</span>
        <span>R-01</span>
      </div>
      <pre ref={textRef} aria-live="polite">
        ОЖИДАНИЕ СИГНАЛА...
      </pre>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [slide, setSlide] = useState(slides[0].value);
  const current = slides.find((item) => item.value === slide) ?? slides[0];

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip" href="#content">К содержанию</a>

      <header className="header">
        <a className="brand" href="#home" aria-label="Sector 7, на главный экран">
          <Mark />
          <span>SECTOR 7</span>
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="nav"
          aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? "nav is-open" : "nav"} id="nav">
          <a href="#about" onClick={closeMenu}>О проекте</a>
          <a href="#features" onClick={closeMenu}>Особенности</a>
          <a href="#story" onClick={closeMenu}>Сюжет</a>
          <a href="#gallery" onClick={closeMenu}>Галерея</a>
          <a href="#contacts" onClick={closeMenu}>Контакты</a>
        </nav>
      </header>

      <main id="content">
        <section className="hero" id="home">
          <div className="hero-media" aria-hidden="true" />
          <div className="hero-shade" aria-hidden="true" />
          <div className="wrap hero-copy">
            <p className="index">Операция 07</p>
            <h1>Sector 7</h1>
            <p className="lead">Некоторые места исчезают с карт. Некоторые — должны были исчезнуть навсегда.</p>
            <p className="deck">Современный спецназ против славянской нечисти. Тёмные зоны, угрозы и Разломы за карантинным периметром.</p>
            <div className="actions">
              <a className="btn" href="#about">Узнать больше</a>
              <a className="more" href="#gallery">+ Смотреть материалы</a>
            </div>
          </div>
          <ul className="facts">
            {facts.map(([label, value]) => (
              <li key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </li>
            ))}
          </ul>
        </section>

        <section className="chapter" id="about">
          <div className="chapter-copy">
            <p className="index">01 — Краткое описание</p>
            <h2>О проекте</h2>
            <p>
              После серии необъяснимых происшествий целые территории были закрыты для посещения. Официальные причины звучат убедительно, но за пределами карантинных зон происходит нечто, что невозможно объяснить.
            </p>
            <p>
              Закрытые территории. Пропавшие люди. Странные сигналы из мест, которых больше не должно существовать.
            </p>
            <div className="switch" role="group" aria-label="Кадры локаций">
              {slides.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={slide === item.value}
                  onClick={() => setSlide(item.value)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <figure className="chapter-media">
            <img src={current.src} width="1280" height="720" alt={current.alt} />
          </figure>
        </section>

        <section className="chapter is-flip" id="features">
          <figure className="chapter-media">
            <img src={forest} width="1280" height="722" alt="Ночной лес, группа с включёнными фонарями" />
          </figure>
          <div className="chapter-copy">
            <p className="index">02 — Наши отличия</p>
            <h2>Особенности</h2>
            <ul className="roster">
              {features.map(([num, title, text]) => (
                <li key={num}>
                  <span>{num}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="chapter" id="story">
          <div className="chapter-copy">
            <p className="index">03 — Краткий сюжет</p>
            <h2>Сюжет</h2>
            <p>
              Несколько территорий закрыли под предлогом карантина. Связь с населёнными пунктами пропала, а официальные отчёты стали противоречить друг другу.
            </p>
            <p>
              Игрокам предстоит выйти за периметр, исследовать заброшенные локации и столкнуться с угрозой, которую долго скрывали от всего мира.
            </p>
            <Terminal />
          </div>
          <figure className="chapter-media">
            <img src={story} width="1310" height="1201" alt="Вертолёт над лесом в сумерках" />
          </figure>
        </section>

        <section className="band" id="gallery">
          <div className="wrap">
            <p className="index">04 — Дизайн бойца</p>
            <h2>Галерея</h2>
            <div className="shots">
              <figure className="shot">
                <img src={back} width="1872" height="1056" alt="Боец Sector 7 со спины, в шлеме и с винтовкой" />
                <figcaption><span>01</span>Спина</figcaption>
              </figure>
              <figure className="shot">
                <img src={front} width="1872" height="1056" alt="Боец Sector 7 анфас, с зелёным забралом" />
                <figcaption><span>02</span>Лицевая</figcaption>
              </figure>
              <figure className="shot">
                <img src={side} width="1872" height="1056" alt="Боец Sector 7 в три четверти" />
                <figcaption><span>03</span>Три четверти</figcaption>
              </figure>
            </div>

            <div className="subhead">
              <p className="index">05 — Дизайн локаций</p>
              <h2>Локации</h2>
            </div>
            <div className="shots">
              <figure className="shot shot-place">
                <img src={forest} width="1280" height="722" alt="Ночной лес, группа с включёнными фонарями" />
                <figcaption><span>Лес</span>Ночной дозор</figcaption>
              </figure>
              <figure className="shot shot-place">
                <img src={village} width="1280" height="722" alt="Заброшенная деревня, отряд ведёт огонь" />
                <figcaption><span>Деревня</span>Контакт</figcaption>
              </figure>
              <figure className="shot shot-place">
                <img src={road} width="1280" height="635" alt="Лесная дорога, внедорожник и двое бойцов" />
                <figcaption><span>Дорога</span>Периметр</figcaption>
              </figure>
            </div>

            <div className="subhead">
              <p className="index">06 — Отряд</p>
              <h2>Оберег</h2>
            </div>
            <div className="shots">
              {oberej.map((item) => (
                <figure className="shot shot-op" key={item.src}>
                  <img src={item.src} width="1792" height="1008" alt={item.alt} loading="lazy" />
                  <figcaption><span>{item.label}</span>{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="chapter is-flip" id="contacts">
          <figure className="chapter-media">
            <img src={contacts} width="1872" height="1056" alt="Отряд в снегу, кадр со спины" />
          </figure>
          <div className="chapter-copy">
            <p className="index">07 — Связь</p>
            <h2>Остались вопросы про проект?</h2>
            <p>Новости разработки и материалы Sector 7 выходят в этих каналах.</p>
            <div className="channels">
              <a href="https://t.me/ST1C1N" target="_blank" rel="noopener noreferrer">
                <span>Telegram</span>
                <em>t.me/ST1C1N</em>
              </a>
              <a href="https://vk.com/st1c1n" target="_blank" rel="noopener noreferrer">
                <span>ВКонтакте</span>
                <em>vk.com/st1c1n</em>
              </a>
              <a href="https://www.tiktok.com/@sectorsevenofficial" target="_blank" rel="noopener noreferrer">
                <span>TikTok</span>
                <em>@sectorsevenofficial</em>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <a className="brand" href="#home">
              <Mark />
              <span>SECTOR 7</span>
            </a>
            <p className="fine">
              Данная игра является художественным произведением. Любое сходство с реальными событиями, местами или людьми случайно.
            </p>
          </div>
          <nav className="footer-nav" aria-label="Нижнее меню">
            <a href="#about">Об игре</a>
            <a href="#features">Особенности</a>
            <a href="#story">Сюжет</a>
            <a href="#gallery">Галерея</a>
            <a href="#contacts">Контакты</a>
          </nav>
          <div className="footer-meta">
            <p className="rating" aria-label="Возрастной рейтинг 18 плюс">18+</p>
            <p className="fine">© 2026 Sector 7. Художественный игровой проект.</p>
            <p className="fine">Условия и политика появятся вместе с публикацией.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
