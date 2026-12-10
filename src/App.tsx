import { useEffect, useRef, useState } from "react";
import road from "../assets/road.jpg";
import village from "../assets/village.jpg";
import forest from "../assets/forest.jpg";
import door from "../assets/door.jpg";
import contact from "../assets/contact.jpg";
import camp from "../assets/camp.jpg";
import story from "../assets/story.jpg";
import contacts from "../assets/squad.jpg";

const slides = [
  { value: "road", label: "Дорога", src: road, alt: "Двое бойцов у бронемашины на заснеженной дороге" },
  { value: "village", label: "Деревня", src: village, alt: "Отряд бежит по снегу и ведёт огонь у заброшенных изб" },
  { value: "forest", label: "Лес", src: forest, alt: "Четверо бойцов ведут огонь в заснеженном лесу" },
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
            <img src={forest} width="1792" height="1008" alt="Четверо бойцов ведут огонь в заснеженном лесу" />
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
            <img src={story} width="1792" height="1008" alt="Отряд идёт от вертолёта на закате" />
          </figure>
        </section>

        <section className="band" id="gallery">
          <div className="wrap">
            <p className="index">04 — Отряд</p>
            <h2>Галерея</h2>
            <div className="shots">
              <figure className="shot">
                <img src={door} width="1792" height="1008" alt="Боец стреляет из дверного проёма избы" />
                <figcaption><span>01</span>Порог</figcaption>
              </figure>
              <figure className="shot">
                <img src={contact} width="1792" height="1008" alt="Четверо бойцов ведут огонь у бронемашины в лесу" />
                <figcaption><span>02</span>Контакт</figcaption>
              </figure>
              <figure className="shot">
                <img src={camp} width="1792" height="1008" alt="Отряд сидит у костра, за спиной бронемашина" />
                <figcaption><span>03</span>Привал</figcaption>
              </figure>
            </div>

            <div className="subhead">
              <p className="index">05 — Дизайн локаций</p>
              <h2>Локации</h2>
            </div>
            <div className="shots">
              <figure className="shot">
                <img src={forest} width="1792" height="1008" alt="Четверо бойцов ведут огонь в заснеженном лесу" />
                <figcaption><span>Лес</span>Залп</figcaption>
              </figure>
              <figure className="shot">
                <img src={village} width="1792" height="1008" alt="Отряд бежит по снегу и ведёт огонь у заброшенных изб" />
                <figcaption><span>Деревня</span>Рывок</figcaption>
              </figure>
              <figure className="shot">
                <img src={road} width="1792" height="1008" alt="Двое бойцов у бронемашины на заснеженной дороге" />
                <figcaption><span>Дорога</span>Ночь</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="chapter is-flip" id="contacts">
          <figure className="chapter-media">
            <img src={contacts} width="1792" height="1008" alt="Четверо бойцов стоят у избы и бронемашины" />
          </figure>
          <div className="chapter-copy">
            <p className="index">06 — Связь</p>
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
