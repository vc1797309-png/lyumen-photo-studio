import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  useEffect(() => {
    const originalTitle = document.title;
    const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const originalRobots = robots?.content;

    document.title = 'Страница не найдена | Фотостудия «Люмен» в Омске';
    robots?.setAttribute('content', 'noindex, follow');

    return () => {
      document.title = originalTitle;
      if (originalRobots) robots?.setAttribute('content', originalRobots);
    };
  }, []);

  return (
    <main className="not-found-page">
      <a className="not-found-brand" href={import.meta.env.BASE_URL}>ЛЮМЕН <span>· ОМСК</span></a>
      <p className="eyebrow">404 · ССЫЛКА НЕ НАЙДЕНА</p>
      <h1>Такой страницы<br /><em>нет.</em></h1>
      <p className="body-copy">Похоже, ссылка устарела. Вернитесь на главную — там портфолио, услуги и запись на съёмку.</p>
      <a className="button not-found-button" href={import.meta.env.BASE_URL}><ArrowLeft size={16} /> На главную</a>
    </main>
  );
}
