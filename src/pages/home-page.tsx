import { type RefObject, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  ChevronDown,
  Clock3,
  Heart,
  Instagram,
  MapPin,
  Menu,
  Moon,
  Quote,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { BookingForm, BookingModal, type BookingData } from '@/components/Booking';
import { faqs, packages, photos, reviews, services } from '@/data/studio';

const navItems = [
  ['О студии', '#studio'],
  ['Услуги', '#services'],
  ['Портфолио', '#portfolio'],
  ['Тарифы', '#prices'],
  ['Контакты', '#contacts'],
];

const filters = ['Все', 'Портреты', 'Семейные', 'Love story', 'Бизнес'];

const pricesByType: Record<string, number> = {
  Портрет: 3500,
  'Семейная съёмка': 5500,
  'Love story': 5000,
  'Контент для бизнеса и соцсетей': 7000,
  'Предметная съёмка': 4000,
  'Аренда студии': 1500,
};

function formatPrice(value: number) {
  return `${value.toLocaleString('ru-RU')} ₽`;
}

function scrollTo(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function useTheme() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem('lyumen-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('theme-light', theme === 'light');
    document.documentElement.classList.toggle('theme-dark', theme === 'dark');
    try {
      localStorage.setItem('lyumen-theme', theme);
    } catch {
      // Тема остаётся переключаемой даже в браузере с отключённым хранилищем.
    }
  }, [theme]);

  return { theme, toggleTheme: () => setTheme((value) => value === 'dark' ? 'light' : 'dark') };
}

function usePageEffects() {
  const [progress, setProgress] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = 'Фотостудия в Омске — портреты и семейные съёмки | Люмен';
    const description = 'Фотостудия «Люмен» в Омске: портретные, семейные и бренд-съёмки в студии и у Иртыша. Тарифы от 3 500 ₽, бережная ретушь и запись на удобную дату онлайн.';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description);
    if (window.location.hash) {
      requestAnimationFrame(() => {
        const target = document.querySelector(window.location.hash);
        if (target) window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY);
      });
    }

    const handleScroll = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(available > 0 ? (window.scrollY / available) * 100 : 0);
      if (heroRef.current && window.scrollY < window.innerHeight * 1.2) {
        heroRef.current.style.setProperty('--parallax-y', `${window.scrollY * 0.22}px`);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((node) => revealObserver.observe(node));

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const handlePointer = (event: PointerEvent) => {
      if (!cursorRef.current || !finePointer) return;
      cursorRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      const target = event.target as HTMLElement;
      cursorRef.current.classList.toggle('cursor-active', Boolean(target.closest('a, button, input, select, textarea, [role="button"]')));
    };
    if (finePointer) window.addEventListener('pointermove', handlePointer, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointer);
      revealObserver.disconnect();
    };
  }, []);

  return { progress, heroRef, cursorRef };
}

function Header({ onBook, theme, onTheme }: { onBook: () => void; theme: 'dark' | 'light'; onTheme: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [menuOpen]);

  function visit(href: string) {
    setMenuOpen(false);
    scrollTo(href);
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" onClick={(event) => { event.preventDefault(); scrollTo('#top'); }} aria-label="Люмен — на главную">
          <span className="brand-mark"><span /></span>
          <span className="brand-copy"><strong>ЛЮМЕН</strong><small>ФОТОСТУДИЯ · ОМСК</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Главная навигация">
          {navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button theme-button" onClick={onTheme} aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'} data-testid="button-theme">
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="button button-small header-book" onClick={onBook} data-testid="button-header-book">Записаться <ArrowUpRight size={15} /></button>
          <button className="icon-button mobile-menu-button" onClick={() => setMenuOpen(true)} aria-label="Открыть меню" data-testid="button-open-menu"><Menu size={21} /></button>
        </div>
      </header>

      {menuOpen && <div className="menu-overlay" role="dialog" aria-modal="true" aria-label="Меню сайта">
        <div className="menu-top"><span className="eyebrow">ЛЮМЕН · ОМСК</span><button className="icon-button" onClick={() => setMenuOpen(false)} aria-label="Закрыть меню"><X /></button></div>
        <nav className="mobile-nav">
          {navItems.map(([label, href], index) => <a key={href} href={href} onClick={(event) => { event.preventDefault(); visit(href); }}><span>0{index + 1}</span>{label}<ArrowUpRight size={18} /></a>)}
        </nav>
        <button className="button menu-book" onClick={() => { setMenuOpen(false); onBook(); }}>Записаться на съёмку <ArrowUpRight size={17} /></button>
        <p className="menu-caption">Свет, пространство и время для вашей истории.</p>
      </div>}
    </>
  );
}

function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const start = performance.now();
      const animate = (now: number) => {
        const progress = Math.min((now - start) / 1200, 1);
        setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
      observer.disconnect();
    }, { threshold: 0.5 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);
  return <div className="stat" ref={ref}><strong>{count}{suffix}</strong><span>{label}</span></div>;
}

function Hero({ onBook, heroRef }: { onBook: () => void; heroRef: RefObject<HTMLElement | null> }) {
  return (
    <section className="hero" id="top" ref={heroRef}>
      <div className="hero-photo" />
      <div className="hero-grain" />
      <div className="hero-content">
        <p className="eyebrow hero-kicker"><span className="gold-line" /> ОМСК · ФОТОСТУДИЯ И ГОРОДСКИЕ СЪЁМКИ</p>
        <h1>Фотостудия<br /><em>в Омске</em></h1>
        <p className="hero-copy">Свет, который запоминают. Создаём фотографии, в которых остаются ваши чувства, характер и настоящее.</p>
        <div className="hero-actions">
          <button className="button" onClick={onBook} data-testid="button-hero-book">Записаться на съёмку <ArrowUpRight size={17} /></button>
          <a className="text-link" href="#portfolio">Портфолио <ArrowDown size={15} /></a>
        </div>
      </div>
      <div className="hero-bottom">
        <span>55°01′ с. ш. · 73°22′ в. д.</span>
        <button onClick={() => scrollTo('#studio')} className="scroll-cue"><span>ПРОКРУТИТЕ ВНИЗ</span><span className="scroll-cue-line" /></button>
        <span className="hero-edition">СЪЁМКА С ВНИМАНИЕМ К ВАМ</span>
      </div>
      <div className="hero-note"><span>01</span><span>ТИШИНА<br />ПЕРЕД КАДРОМ</span></div>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="studio">
      <div className="section-label reveal"><span>01</span><span>ПРОСТРАНСТВО ДЛЯ ВАС</span></div>
      <div className="about-grid">
        <div className="about-copy reveal">
          <p className="eyebrow">О СТУДИИ</p>
          <h2>Не позировать.<br /><em>Быть собой.</em></h2>
          <p className="body-copy">«Люмен» — фотостудия в Омске, городе на Иртыше. Снимаем в своём уютном пространстве и выходим на знакомые горожанам улицы — от Любинского проспекта до набережной.</p>
          <p className="body-copy muted-copy">Профессиональная оптика, мягкий импульсный свет и двенадцать лет практики помогают нам видеть главное — вас.</p>
          <a className="text-link about-link" href="#process">Как проходит съёмка <ArrowUpRight size={15} /></a>
        </div>
        <div className="about-visual reveal">
          <img src={services[5].image} alt="Студия «Люмен» в Омске: циклорама, мягкий свет и интерьер для съёмок" loading="lazy" />
          <div className="photo-caption"><span>01 / 03</span><span>СВЕТЛОЕ ПРОСТРАНСТВО ДЛЯ ВАШЕЙ ИСТОРИИ</span></div>
          <div className="about-stamp"><Camera size={18} /><span>STUDIO<br />№ 01</span></div>
        </div>
      </div>
      <div className="stats-row reveal">
        <Counter value={500} suffix="+" label="съёмок" />
        <Counter value={12} suffix=" лет" label="опыта" />
        <Counter value={98} suffix="%" label="довольных клиентов" />
        <div className="stats-note">Каждая встреча<br />начинается с разговора.</div>
      </div>
    </section>
  );
}

function Services({ onBook }: { onBook: (kind?: string) => void }) {
  return (
    <section className="section services-section" id="services">
      <div className="section-heading reveal"><div><p className="eyebrow">ЧТО МЫ СНИМАЕМ</p><h2>Истории, которые<br /><em>хочется оставить.</em></h2></div><span className="heading-note">Выберите своё<br />пространство света <ArrowDown size={15} /></span></div>
      <div className="service-grid">
        {services.map((service, index) => <button className={`service-card reveal service-card-${index + 1}`} key={service.title} onClick={() => onBook(service.title === 'Контент для бренда' ? 'Контент для бизнеса и соцсетей' : service.title)} data-testid={`card-service-${index + 1}`}>
          <img src={service.image} alt="" loading="lazy" />
          <span className="service-number">0{index + 1}</span>
          <span className="service-info"><span className="service-price">{service.price}</span><strong>{service.title}</strong><span className="service-desc">{service.text}</span><span className="service-arrow"><ArrowUpRight size={18} /></span></span>
        </button>)}
      </div>
    </section>
  );
}

function Portfolio({ onLightbox }: { onLightbox: (index: number, list: typeof photos) => void }) {
  const [active, setActive] = useState('Все');
  const visible = useMemo(() => active === 'Все' ? photos : photos.filter((photo) => photo.kind === active), [active]);
  useEffect(() => {
    const nodes = document.querySelectorAll('#portfolio .portfolio-card.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [visible]);
  return (
    <section className="section portfolio-section" id="portfolio">
      <div className="section-label reveal"><span>02</span><span>ПОРТФОЛИО</span></div>
      <div className="section-heading portfolio-heading reveal"><div><p className="eyebrow">ОМСК · СТУДИЯ И ГОРОД</p><h2>Немного <em>жизни.</em></h2></div><p className="heading-note">Настоящие люди.<br />От студийного света до улиц Омска.</p></div>
      <p className="portfolio-local-note reveal">Любинский проспект, Иртышская набережная и знакомые улицы — город тоже становится частью вашей истории.</p>
      <div className="portfolio-filters reveal" role="tablist" aria-label="Фильтр портфолио">
        {filters.map((filter) => <button key={filter} role="tab" aria-selected={active === filter} className={active === filter ? 'filter-pill active' : 'filter-pill'} onClick={() => setActive(filter)} data-testid={`filter-${filter.toLowerCase().replaceAll(' ', '-')}`}>{filter}</button>)}
      </div>
      <div className="portfolio-grid">
        {visible.map((photo, index) => <button key={photo.id} className={`portfolio-card gallery-${photo.shape} reveal`} onClick={() => onLightbox(index, visible)} aria-label={`Открыть фото: ${photo.title}`} data-testid={`photo-${photo.id}`}>
          <img src={photo.src} alt={photo.location ? `${photo.title}, ${photo.location}` : photo.title} loading="lazy" />
          <span className="portfolio-overlay"><span>{photo.kind}</span><strong>{photo.title}</strong>{photo.location && <span className="portfolio-location">{photo.location}</span>}<span className="portfolio-open"><ArrowUpRight size={17} /></span></span>
        </button>)}
      </div>
      <div className="portfolio-foot reveal"><span>{String(visible.length).padStart(2, '0')} / КАДРЫ</span><span>Листайте, чтобы увидеть больше историй</span><ArrowDown size={15} /></div>
    </section>
  );
}

function Lightbox({ current, list, onClose, onMove }: { current: number | null; list: typeof photos; onClose: () => void; onMove: (direction: number) => void }) {
  useEffect(() => {
    if (current === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onMove(1);
      if (event.key === 'ArrowLeft') onMove(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [current, onClose, onMove]);
  if (current === null || !list[current]) return null;
  const photo = list[current];
  return <div className="lightbox" role="dialog" aria-modal="true" aria-label="Просмотр портфолио" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <button className="icon-button lightbox-close" onClick={onClose} aria-label="Закрыть"><X /></button>
    <button className="icon-button lightbox-prev" onClick={() => onMove(-1)} aria-label="Предыдущее фото"><ArrowLeft /></button>
    <figure><img src={photo.src} alt={photo.location ? `${photo.title}, ${photo.location}` : photo.title} /><figcaption><span>{photo.location ? `${photo.kind} · ${photo.location}` : photo.kind}</span><strong>{photo.title}</strong><span>{String(current + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}</span></figcaption></figure>
    <button className="icon-button lightbox-next" onClick={() => onMove(1)} aria-label="Следующее фото"><ArrowRight /></button>
  </div>;
}

function Pricing({ onSelect, onBook }: { onSelect: (data: BookingData) => void; onBook: (data: BookingData) => void }) {
  return (
    <section className="section pricing-section" id="prices">
      <div className="section-label reveal"><span>03</span><span>ВРЕМЯ ДЛЯ ВАШЕЙ ИСТОРИИ</span></div>
      <div className="section-heading reveal"><div><p className="eyebrow">ПАКЕТЫ СЪЁМКИ</p><h2>Выберите свой<br /><em>ритм.</em></h2></div><p className="heading-note">Не уверены, что подойдёт?<br />Подберём формат вместе.</p></div>
      <div className="pricing-grid">
        {packages.map((item, index) => <article className={`price-card reveal ${item.featured ? 'price-featured' : ''}`} key={item.id}>
          {item.featured && <div className="hit-label"><Sparkles size={13} /> ВЫБОР ГОСТЕЙ</div>}
          <div className="price-card-top"><span className="eyebrow">0{index + 1} / {item.duration}</span><span className="price-orbit"><Camera size={19} /></span></div>
          <h3>{item.name}</h3><p className="price-description">{item.description}</p>
          <div className="price-amount">{formatPrice(item.price)}<span> / съёмка</span></div>
          <ul>{item.perks.map((perk) => <li key={perk}><Check size={14} />{perk}</li>)}</ul>
          <button className={item.featured ? 'button price-cta' : 'outline-button price-cta'} onClick={() => onSelect({ packageId: item.id, photoKind: 'Портрет', total: item.price })} data-testid={`button-package-${item.id}`}>Выбрать пакет <ArrowUpRight size={16} /></button>
          <button className="price-quick-book" onClick={() => onBook({ packageId: item.id, photoKind: 'Портрет', total: item.price })} data-testid={`button-package-modal-${item.id}`}>Записаться сразу</button>
        </article>)}
      </div>
      <p className="pricing-note reveal">Стоимость включает работу фотографа и базовую цветокоррекцию. Дополнительные услуги можно выбрать в калькуляторе.</p>
    </section>
  );
}

function Calculator({ onBook }: { onBook: (data: BookingData) => void }) {
  const [kind, setKind] = useState('Портрет');
  const [duration, setDuration] = useState(60);
  const [retouch, setRetouch] = useState(5);
  const [makeup, setMakeup] = useState(false);
  const [stylist, setStylist] = useState(false);
  const base = pricesByType[kind] ?? 3500;
  const total = Math.round(base + Math.max(0, duration - 30) / 30 * 2000 + retouch * 350 + (makeup ? 2500 : 0) + (stylist ? 3000 : 0));
  const packageId = duration <= 30 ? 'basic' : duration <= 60 ? 'standard' : 'premium';
  return (
    <section className="section calculator-section" id="calculator">
      <div className="calculator-text reveal"><p className="eyebrow">ВАША СЪЁМКА</p><h2>Соберите<br /><em>свой свет.</em></h2><p className="body-copy">Несколько деталей — и вы уже знаете примерную стоимость. Финальный план обсудим лично.</p><span className="calculator-mark"><Sparkles size={19} /> ДЕМО-КАЛЬКУЛЯТОР</span></div>
      <div className="calculator-panel reveal">
        <label className="calc-field"><span>Вид съёмки</span><select value={kind} onChange={(event) => setKind(event.target.value)} data-testid="select-calc-kind">{Object.keys(pricesByType).map((option) => <option key={option}>{option}</option>)}</select></label>
        <label className="calc-field"><span>Длительность <strong>{duration === 60 ? '1 час' : `${duration} минут`}</strong></span><input type="range" min="30" max="120" step="30" value={duration} onChange={(event) => setDuration(Number(event.target.value))} data-testid="input-calc-duration" /><span className="range-labels"><small>30 минут</small><small>2 часа</small></span></label>
        <label className="calc-field"><span>Кадры с ретушью <strong>{retouch}</strong></span><input type="range" min="0" max="20" step="1" value={retouch} onChange={(event) => setRetouch(Number(event.target.value))} data-testid="input-calc-retouch" /><span className="range-labels"><small>Без ретуши</small><small>20 кадров</small></span></label>
        <div className="calc-extras">
          <label><input type="checkbox" checked={makeup} onChange={(event) => setMakeup(event.target.checked)} data-testid="check-calc-makeup" /><span className="check-box"><Check size={12} /></span><span>Макияж и укладка<small>+ 2 500 ₽</small></span></label>
          <label><input type="checkbox" checked={stylist} onChange={(event) => setStylist(event.target.checked)} data-testid="check-calc-stylist" /><span className="check-box"><Check size={12} /></span><span>Образ со стилистом<small>+ 3 000 ₽</small></span></label>
        </div>
        <div className="calc-total"><span>Предварительная стоимость</span><strong>{formatPrice(total)}</strong><button className="button" onClick={() => onBook({ packageId, photoKind: kind, duration, retouch, makeup, stylist, total })} data-testid="button-calc-book">Забронировать с этим расчётом <ArrowUpRight size={16} /></button></div>
      </div>
    </section>
  );
}

function Reviews() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = () => setIndex((value) => (value + 1) % reviews.length);
  const previous = () => setIndex((value) => (value - 1 + reviews.length) % reviews.length);
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(next, 5500);
    return () => window.clearInterval(timer);
  }, [paused]);
  const review = reviews[index];
  return (
    <section className="section reviews-section" id="reviews" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="reviews-heading reveal"><p className="eyebrow">СЛОВА ПОСЛЕ СЪЁМКИ</p><h2>Их истории —<br /><em>наша радость.</em></h2><div className="review-arrows"><button className="icon-button" onClick={previous} aria-label="Предыдущий отзыв" data-testid="button-review-prev"><ArrowLeft size={18} /></button><button className="icon-button" onClick={next} aria-label="Следующий отзыв" data-testid="button-review-next"><ArrowRight size={18} /></button></div></div>
      <div className="review-stage reveal" aria-live="polite"><Quote className="review-quote" size={27} /><p className="review-text">«{review.text}»</p><div className="review-bottom"><div><strong>{review.name}</strong><span>{review.type}</span></div><div className="review-stars" aria-label={`${review.stars} из 5 звёзд`}>{Array.from({ length: review.stars }, (_, star) => <span key={star}>★</span>)}</div></div><div className="review-progress">{reviews.map((item, dot) => <button key={item.name} onClick={() => setIndex(dot)} aria-label={`Отзыв ${dot + 1}`} className={dot === index ? 'active' : ''} />)}</div></div>
    </section>
  );
}

function Process() {
  const steps = [
    ['01', 'Заявка', 'Расскажите, какой кадр вы хотите сохранить.', '01'],
    ['02', 'Консультация', 'Подберём настроение, образы и место.', '02'],
    ['03', 'Съёмка', 'Поддержим, поможем и поймаем ваш момент.', '03'],
    ['04', 'Готовые фото', 'Через 5 дней — уже в вашей галерее.', '04'],
  ];
  return <section className="section process-section" id="process"><div className="section-heading reveal"><div><p className="eyebrow">БЕЗ ЛИШНИХ ВОЛНЕНИЙ</p><h2>Просто. Бережно.<br /><em>По-настоящему.</em></h2></div></div><div className="process-grid">{steps.map(([number, title, text, icon], index) => <article key={number} className="process-step reveal"><span className="step-number">{number}</span><span className="step-icon">{icon === '01' ? <Heart /> : icon === '02' ? <Quote /> : icon === '03' ? <Camera /> : <Sparkles />}</span><h3>{title}</h3><p>{text}</p>{index < steps.length - 1 && <span className="step-connector" />}</article>)}</div></section>;
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return <section className="section faq-section" id="faq"><div className="faq-title reveal"><p className="eyebrow">ЧАСТО СПРАШИВАЮТ</p><h2>Пара слов<br /><em>до встречи.</em></h2><p className="body-copy">Если не нашли ответ — напишите нам. Мы рядом.</p></div><div className="faq-list reveal">{faqs.map(([question, answer], index) => <article className={`faq-item ${open === index ? 'faq-open' : ''}`} key={question}><button onClick={() => setOpen((current) => current === index ? null : index)} aria-expanded={open === index} data-testid={`button-faq-${index}`}><span className="faq-index">0{index + 1}</span><span>{question}</span><ChevronDown size={17} /></button><div className="faq-answer"><p>{answer}</p></div></article>)}</div></section>;
}

function BeforeAfter() {
  const [position, setPosition] = useState(52);
  const before = photos[0].src;
  const after = before;
  return <section className="section edit-section" id="edit"><div className="edit-copy reveal"><p className="eyebrow">БЕРЕЖНАЯ РЕТУШЬ</p><h2>Красота —<br /><em>в естественности.</em></h2><p className="body-copy">Свет, тон и небольшие детали. Мы не меняем вас — мы помогаем снимку стать таким, каким вы его помните.</p><div className="edit-labels"><span>ДО</span><span>ПОСЛЕ</span></div></div><div className="compare-frame reveal"><img className="compare-base" src={before} alt="Фотография до ретуши" loading="lazy" /><img className="compare-after" src={after} alt="Фотография после ретуши" loading="lazy" style={{ clipPath: `inset(0 0 0 ${position}%)` }} /><span className="compare-divider" style={{ left: `${position}%` }}><span>↔</span></span><input aria-label="Сравнить до и после" type="range" min="0" max="100" value={position} onChange={(event) => setPosition(Number(event.target.value))} data-testid="input-before-after" /><span className="compare-caption">ПЕРЕДВИГАЙТЕ ПОЛЗУНОК</span></div></section>;
}

function Contacts({ onBook }: { onBook: () => void }) {
  const demoAddress = 'г. Омск, ул. Ленина, 10';
  const mapUrl = `https://2gis.ru/omsk/search/${encodeURIComponent(demoAddress)}`;
  return <section className="section contacts-section" id="contacts"><div className="contact-visual reveal"><div className="contact-map"><span className="map-rings"><MapPin size={22} /></span><span className="map-coordinate">55°00′56″N<br />73°22′00″E</span><span className="map-street street-one" /><span className="map-street street-two" /><span className="map-street street-three" /><span className="map-tag">ОМСК · ИРТЫШ</span><span className="map-label">ЛЕНИНА · ДЕМО-АДРЕС</span><a className="map-open-link" href={mapUrl} target="_blank" rel="noreferrer">Открыть в 2ГИС <ArrowUpRight size={13} /></a></div><div className="availability"><span className="availability-dot" /><span>БЛИЖАЙШЕЕ СВОБОДНОЕ ОКНО</span><strong>Сегодня · 18:30</strong><small>Декоративный пример</small></div></div><div className="contact-copy reveal"><p className="eyebrow">БУДЕМ РАДЫ ВСТРЕЧЕ</p><h2>Найдём<br /><em>ваш свет.</em></h2><p className="body-copy">Напишите нам, чтобы обсудить идею и подобрать удобное время. Мы ответим в течение часа.</p><button className="button contact-book" onClick={onBook}>Записаться на съёмку <ArrowUpRight size={16} /></button><div className="contact-details"><a href="tel:+73812000000"><span>ТЕЛЕФОН</span><strong>+7 (3812) 00-00-00</strong></a><a href="mailto:hello@lyumen.example"><span>ПОЧТА</span><strong>hello@lyumen.example</strong></a><div><span>АДРЕС</span><strong>{demoAddress}<br /><small>Пример точки в Омске, не адрес фотостудии</small></strong></div><div><span>ЧАСЫ РАБОТЫ</span><strong>Ежедневно · 10:00–20:00</strong></div></div><div className="social-links"><a href="#" onClick={(event) => event.preventDefault()} aria-label="Instagram — демонстрационная ссылка"><Instagram size={16} /></a><a href="#" onClick={(event) => event.preventDefault()}>Telegram</a><a href="#" onClick={(event) => event.preventDefault()}>WhatsApp</a><a href="#" onClick={(event) => event.preventDefault()}>ВКонтакте</a></div><p className="demo-note">Сайт-концепт для портфолио. Контакты и адрес условные.</p></div></section>;
}

function Footer() {
  return <footer className="site-footer"><a className="brand footer-brand" href="#top"><span className="brand-mark"><span /></span><span className="brand-copy"><strong>ЛЮМЕН</strong><small>ФОТОСТУДИЯ · ОМСК</small></span></a><p>Свет, который запоминают.<br />Фотостудия в Омске.</p><nav aria-label="Навигация в подвале">{navItems.slice(0, 4).map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav><div className="footer-bottom"><span>© 2026 ЛЮМЕН · КОНЦЕПТ ДЛЯ ПОРТФОЛИО</span><button onClick={() => scrollTo('#top')}>НАВЕРХ ↑</button><span>СДЕЛАНО С ВНИМАНИЕМ</span></div></footer>;
}

export function HomePage() {
  const { theme, toggleTheme } = useTheme();
  const { progress, heroRef, cursorRef } = usePageEffects();
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [bookingInitial, setBookingInitial] = useState<BookingData>();
  const [inlineSubmitted, setInlineSubmitted] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxList, setLightboxList] = useState<typeof photos>(photos);
  const [floatingVisible, setFloatingVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 260);
    const onScroll = () => setFloatingVisible(window.scrollY > window.innerHeight * 0.82);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => { window.clearTimeout(timer); window.removeEventListener('scroll', onScroll); };
  }, []);

  function openBooking(initial?: BookingData) {
    setBookingInitial(initial);
    setModalOpen(true);
  }

  function choosePackage(initial: BookingData) {
    setBookingInitial(initial);
    setModalOpen(false);
    scrollTo('#booking');
  }

  function moveLightbox(direction: number) {
    setLightboxIndex((current) => current === null ? null : (current + direction + lightboxList.length) % lightboxList.length);
  }

  return <>
    <div className={`preloader ${loading ? 'preloader-visible' : 'preloader-hidden'}`} aria-hidden="true"><span className="preloader-mark"><span /></span><strong>ЛЮМЕН</strong><small>СВЕТ, КОТОРЫЙ ЗАПОМИНАЮТ</small><span className="preloader-line" /></div>
    <div className="scroll-progress" style={{ transform: `scaleX(${progress / 100})` }} />
    <div ref={cursorRef} className="custom-cursor" aria-hidden="true" />
    <Header onBook={() => openBooking()} theme={theme} onTheme={toggleTheme} />
    <main>
      <Hero onBook={() => openBooking()} heroRef={heroRef} />
      <About />
      <Services onBook={(kind) => openBooking({ photoKind: kind })} />
      <Portfolio onLightbox={(index, list) => { setLightboxList(list); setLightboxIndex(index); }} />
      <Pricing onSelect={choosePackage} onBook={(data) => openBooking(data)} />
      <Calculator onBook={(data) => openBooking(data)} />
      <Reviews />
      <Process />
      <BeforeAfter />
      <FAQ />
      <section className="section booking-section" id="booking">
        <div className="booking-intro reveal"><p className="eyebrow">СЛЕДУЮЩИЙ КАДР — ВАШ</p><h2>Расскажите<br /><em>свою историю.</em></h2><p className="body-copy">Оставьте заявку, и мы поможем превратить идею в съёмку.</p><div className="booking-hours"><Clock3 size={17} /><span>Обычно отвечаем в течение часа</span></div></div>
        <div className="booking-form-wrap reveal">{inlineSubmitted && <div className="success-inline" role="status"><Check size={18} /><span>Спасибо! Мы свяжемся с вами в течение часа.</span></div>}<BookingForm initial={bookingInitial} onSuccess={() => { setInlineSubmitted(true); setSuccessOpen(true); }} /></div>
      </section>
      <Contacts onBook={() => openBooking()} />
    </main>
    <Footer />
    {floatingVisible && <button className="floating-book" onClick={() => openBooking()} data-testid="button-floating-book"><span>ЗАПИСАТЬСЯ</span><ArrowUpRight size={17} /></button>}
    <Lightbox current={lightboxIndex} list={lightboxList} onClose={() => setLightboxIndex(null)} onMove={moveLightbox} />
    <BookingModal open={modalOpen} onClose={() => setModalOpen(false)} initial={bookingInitial} />
    {successOpen && <div className="success-modal" role="dialog" aria-modal="true" aria-labelledby="success-title" onMouseDown={(event) => event.target === event.currentTarget && setSuccessOpen(false)}>
      <section className="success-modal-card">
        <button className="icon-button success-close" onClick={() => setSuccessOpen(false)} aria-label="Закрыть окно"><X size={18} /></button>
        <span className="success-icon"><Check size={25} /></span>
        <p className="eyebrow">ЗАЯВКА ПРИНЯТА</p>
        <h2 id="success-title">Спасибо!</h2>
        <p>Мы свяжемся с вами в течение часа и обсудим детали съёмки.</p>
        <button className="button" onClick={() => setSuccessOpen(false)}>Хорошо <ArrowRight size={15} /></button>
      </section>
    </div>}
  </>;
}
