import business01 from '../assets/lyumen-business-01-omsk.webp';
import business02 from '../assets/lyumen-business-02-omsk.webp';
import couple01 from '../assets/lyumen-couple-01-omsk.webp';
import couple02 from '../assets/lyumen-couple-02-omsk.webp';
import family01 from '../assets/lyumen-family-01-omsk.webp';
import family02 from '../assets/lyumen-family-02-omsk.webp';
import interior from '../assets/lyumen-interior.webp';
import locationDramaTheatre from '../assets/lyumen-location-drama-theatre.webp';
import locationIrtysh from '../assets/lyumen-location-irtysh.webp';
import locationLubinsky from '../assets/lyumen-location-lubinsky.webp';
import portrait01 from '../assets/lyumen-portrait-01-omsk.webp';
import portrait02 from '../assets/lyumen-portrait-02-omsk.webp';
import product from '../assets/lyumen-product.webp';

type PortfolioPhoto = {
  id: number;
  title: string;
  kind: string;
  src: string;
  shape: 'tall' | 'wide' | 'medium';
  location?: string;
};

export const photos: PortfolioPhoto[] = [
  { id: 1, title: 'Тихая сила', kind: 'Портреты', src: portrait01, shape: 'tall' },
  {
    id: 2,
    title: 'На Любинском',
    kind: 'Портреты',
    src: locationLubinsky,
    shape: 'wide',
    location: 'Любинский проспект · Омск',
  },
  {
    id: 3,
    title: 'Берег Иртыша',
    kind: 'Love story',
    src: locationIrtysh,
    shape: 'medium',
    location: 'Иртышская набережная · Омск',
  },
  { id: 4, title: 'Воскресное утро', kind: 'Семейные', src: family01, shape: 'wide' },
  { id: 5, title: 'Ближе', kind: 'Love story', src: couple01, shape: 'medium' },
  { id: 6, title: 'Форма света', kind: 'Портреты', src: portrait02, shape: 'medium' },
  { id: 7, title: 'Линия бренда', kind: 'Бизнес', src: business01, shape: 'tall' },
  { id: 8, title: 'Наше лето', kind: 'Семейные', src: family02, shape: 'wide' },
  { id: 9, title: 'В своём ритме', kind: 'Бизнес', src: business02, shape: 'medium' },
  { id: 10, title: 'После дождя', kind: 'Love story', src: couple02, shape: 'tall' },
  {
    id: 11,
    title: 'У Драмтеатра',
    kind: 'Бизнес',
    src: locationDramaTheatre,
    shape: 'tall',
    location: 'Центр Омска',
  },
];

export const services = [
  { title: 'Портрет', price: 'от 3 500 ₽', text: 'Съёмка, в которой можно быть собой. Помогаем с позированием и настроением.', image: portrait01 },
  { title: 'Семейная съёмка', price: 'от 5 500 ₽', text: 'Живые кадры о вас настоящих — без сценария, но с бережным вниманием.', image: family01 },
  { title: 'Love story', price: 'от 5 000 ₽', text: 'История двоих в студии или на улицах любимого города.', image: couple01 },
  { title: 'Контент для бренда', price: 'от 7 000 ₽', text: 'Цельная визуальная история для сайта, каталога и социальных сетей.', image: business01 },
  { title: 'Предметная съёмка', price: 'от 4 000 ₽', text: 'Чистый свет, фактуры и детали, которые хочется рассматривать.', image: product },
  { title: 'Аренда студии', price: 'от 1 500 ₽ / час', text: 'Тёплое пространство с циклорамой, постоянным светом и реквизитом.', image: interior },
];

export const packages = [
  { id: 'basic', name: 'Базовый', duration: '30 минут', price: 3500, description: 'Лёгкое знакомство с камерой', perks: ['Один образ', '10 фото в цветокоррекции', 'Помощь с позированием'] },
  { id: 'standard', name: 'Стандарт', duration: '1 час', price: 6500, description: 'Время раскрыть историю', featured: true, perks: ['До двух образов', '25 фото в цветокоррекции', '5 кадров с ретушью', 'Подбор референсов'] },
  { id: 'premium', name: 'Премиум', duration: '2 часа', price: 11500, description: 'Ничего не упустить', perks: ['До трёх образов', '50 фото в цветокоррекции', '12 кадров с ретушью', 'Макияж включён'] },
];

export const reviews = [
  { name: 'Алина К.', type: 'Портретная съёмка', text: 'Я впервые не думала о том, куда деть руки. В студии очень спокойно, а фотографии получились такими, какими я себя чувствую.', stars: 5 },
  { name: 'Дмитрий и Лена', type: 'Love story', text: 'Нам хотелось не постановочных кадров, а просто быть рядом. Получилась целая история, которую хочется пересматривать.', stars: 5 },
  { name: 'Мария В.', type: 'Съёмка для бренда', text: 'За одну встречу собрали визуал сразу на несколько месяцев. Всё чётко, легко и с прекрасным чувством света.', stars: 5 },
  { name: 'Семья Орловых', type: 'Семейная съёмка', text: 'Даже дети, которые обычно не любят фотографироваться, быстро освоились. Очень тёплые и живые кадры.', stars: 5 },
];

export const faqs = [
  ['Как подготовиться к съёмке?', 'После бронирования мы пришлём короткую памятку и вместе обсудим образы. Можно взять несколько вариантов одежды — поможем выбрать на месте.'],
  ['Сколько фотографий я получу?', 'Количество зависит от выбранного пакета. Обычно это 10–50 готовых кадров в цветокоррекции, часть фотографий дополнительно проходит ретушь.'],
  ['Можно ли прийти с питомцем?', 'Конечно. Сообщите нам заранее, и мы подготовим пространство и воду. Для животных съёмка проходит в более спокойном темпе.'],
  ['Что, если я опоздаю?', 'Напишите или позвоните — постараемся сдвинуть расписание. Если следующий слот уже занят, время съёмки может сократиться.'],
  ['Возвращается ли депозит?', 'Депозит полностью возвращается или переносится, если предупредить нас не позднее чем за 48 часов.'],
  ['Что входит в ретушь?', 'Бережная работа с тоном, светом и временными особенностями кожи. Мы сохраняем естественную текстуру и ваше сходство.'],
];
