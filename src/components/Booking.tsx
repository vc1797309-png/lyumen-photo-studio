import { useEffect, useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import { packages } from '../data/studio';

export type BookingData = {
  packageId?: string;
  photoKind?: string;
  duration?: number;
  retouch?: number;
  makeup?: boolean;
  stylist?: boolean;
  total?: number;
};

type Props = { open: boolean; onClose: () => void; initial?: BookingData };

// Общая форма записи используется и в секции контактов, и в модальном окне.
export function BookingForm({ initial, onSuccess }: { initial?: BookingData; onSuccess: () => void }) {
  const [packageId, setPackageId] = useState(initial?.packageId || '');
  const [kind, setKind] = useState(initial?.photoKind || 'Портрет');
  const [date, setDate] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [comment, setComment] = useState(initial?.total ? `Расчёт: ${initial.total.toLocaleString('ru-RU')} ₽` : '');
  const [error, setError] = useState('');

  useEffect(() => {
    setPackageId(initial?.packageId || '');
    setKind(initial?.photoKind || 'Портрет');
    setComment(initial?.total ? `Расчёт: ${initial.total.toLocaleString('ru-RU')} ₽` : '');
  }, [initial]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (name.trim().length < 2) return setError('Пожалуйста, укажите имя.');
    if (phone.replace(/\D/g, '').length < 10) return setError('Проверьте номер телефона.');
    if (!date) return setError('Выберите желаемую дату.');
    setError('');
    // В демо данные остаются в консоли: подключение сервера не требуется.
    console.info('Демо-заявка «Люмен»', { name, phone, date, kind, packageId, comment });
    onSuccess();
  }

  return (
    <form onSubmit={submit} className="grid gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-xs uppercase tracking-[.14em] text-[#a99b8d]">Ваше имя
          <input data-testid="input-booking-name" value={name} onChange={e => setName(e.target.value)} placeholder="Как к вам обращаться" autoComplete="name" className="rounded-none border border-white/15 bg-[#171311] px-4 py-3 text-sm normal-case tracking-normal text-[#f0e8dc] outline-none transition focus:border-[#d4a373]" />
        </label>
        <label className="grid gap-2 text-xs uppercase tracking-[.14em] text-[#a99b8d]">Телефон
          <input data-testid="input-booking-phone" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+7 (___) ___-__-__" type="tel" autoComplete="tel" className="rounded-none border border-white/15 bg-[#171311] px-4 py-3 text-sm normal-case tracking-normal text-[#f0e8dc] outline-none transition focus:border-[#d4a373]" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-xs uppercase tracking-[.14em] text-[#a99b8d]">Вид съёмки
          <select data-testid="select-booking-kind" value={kind} onChange={e => setKind(e.target.value)} className="border border-white/15 bg-[#171311] px-4 py-3 text-sm normal-case tracking-normal text-[#f0e8dc] outline-none focus:border-[#d4a373]">
             {['Портрет', 'Семейная съёмка', 'Love story', 'Контент для бизнеса и соцсетей', 'Предметная съёмка', 'Аренда студии'].map(item => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-xs uppercase tracking-[.14em] text-[#a99b8d]">Желаемая дата
          <input data-testid="input-booking-date" value={date} onChange={e => setDate(e.target.value)} type="date" min={new Date().toISOString().slice(0, 10)} className="border border-white/15 bg-[#171311] px-4 py-3 text-sm normal-case tracking-normal text-[#f0e8dc] outline-none focus:border-[#d4a373]" />
        </label>
      </div>
      <label className="grid gap-2 text-xs uppercase tracking-[.14em] text-[#a99b8d]">Пакет
        <select data-testid="select-booking-package" value={packageId} onChange={e => setPackageId(e.target.value)} className="border border-white/15 bg-[#171311] px-4 py-3 text-sm normal-case tracking-normal text-[#f0e8dc] outline-none focus:border-[#d4a373]">
          <option value="">Пока не выбрал(а)</option>
          {packages.map(pack => <option key={pack.id} value={pack.id}>{pack.name} · {pack.price.toLocaleString('ru-RU')} ₽</option>)}
        </select>
      </label>
      <label className="grid gap-2 text-xs uppercase tracking-[.14em] text-[#a99b8d]">Комментарий
        <textarea data-testid="input-booking-comment" value={comment} onChange={e => setComment(e.target.value)} rows={3} placeholder="Пара слов о вашей идее" className="resize-y border border-white/15 bg-[#171311] px-4 py-3 text-sm normal-case tracking-normal text-[#f0e8dc] outline-none focus:border-[#d4a373]" />
      </label>
      {error && <p role="alert" className="text-sm text-[#e9aa8f]">{error}</p>}
      <button data-testid="button-submit-booking" type="submit" className="group flex min-h-14 items-center justify-between bg-[#d4a373] px-5 text-sm font-semibold text-[#17110d] transition hover:bg-[#e2b689]">
        Отправить заявку <span aria-hidden="true" className="text-lg transition-transform group-hover:translate-x-1">→</span>
      </button>
      <p className="text-[11px] leading-relaxed text-[#82766b]">Нажимая кнопку, вы соглашаетесь на обратный звонок. Это демонстрационная форма, данные никуда не отправляются.</p>
    </form>
  );
}

export function BookingModal({ open, onClose, initial }: Props) {
  const [success, setSuccess] = useState(false);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', closeOnEscape);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', closeOnEscape); document.body.style.overflow = ''; };
  }, [open, onClose]);
  useEffect(() => { if (open) setSuccess(false); }, [open]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-5" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <section role="dialog" aria-modal="true" aria-labelledby="booking-title" className="relative max-h-[95dvh] w-full max-w-2xl overflow-y-auto border border-white/10 bg-[#100d0b] p-6 sm:p-10">
        <button data-testid="button-close-booking" onClick={onClose} aria-label="Закрыть окно записи" className="absolute right-5 top-5 grid size-10 place-items-center border border-white/15 text-[#b7a99b] transition hover:border-[#d4a373] hover:text-[#d4a373]"><X size={18} /></button>
        {success ? <div className="grid min-h-[390px] place-items-center text-center">
          <div><span className="mx-auto mb-6 grid size-16 place-items-center rounded-full border border-[#d4a373] text-[#d4a373]"><Check size={28} /></span><p className="mb-3 text-xs uppercase tracking-[.24em] text-[#d4a373]">Заявка принята</p><h2 className="font-display text-4xl text-[#f0e8dc]">Спасибо!</h2><p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#a99b8d]">Мы свяжемся с вами в течение часа и обсудим детали съёмки.</p><button onClick={onClose} className="mt-8 border-b border-[#d4a373] pb-1 text-sm text-[#d4a373]">Вернуться на сайт</button></div>
        </div> : <><p className="mb-3 text-xs uppercase tracking-[.22em] text-[#d4a373]">Ваш следующий кадр</p><h2 id="booking-title" className="mb-7 font-display text-4xl text-[#f0e8dc]">Запись на съёмку</h2><BookingForm initial={initial} onSuccess={() => setSuccess(true)} /></>}
      </section>
    </div>
  );
}
