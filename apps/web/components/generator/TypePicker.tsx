import { CONTENT_TYPES, type QrContentType } from '@qrevermore/qr';
import {
  CalendarDays,
  Contact,
  Euro,
  Link,
  type LucideIcon,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquareText,
  Phone,
  Share2,
  Star,
  Type,
  Wifi,
} from 'lucide-react';
import { useTranslations } from 'next-intl';

const ICONS: Record<QrContentType, LucideIcon> = {
  url: Link,
  text: Type,
  wifi: Wifi,
  vcard: Contact,
  email: Mail,
  sms: MessageSquareText,
  phone: Phone,
  whatsapp: MessageCircle,
  location: MapPin,
  event: CalendarDays,
  social: Share2,
  review: Star,
  sepa: Euro,
};

interface TypePickerProps {
  value: QrContentType;
  onChange: (type: QrContentType) => void;
}

/**
 * Content types as chips. Native radio buttons underneath: arrow keys move between types, and
 * screen readers announce "1 of 4, selected".
 */
export function TypePicker({ value, onChange }: TypePickerProps) {
  const t = useTranslations();
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-semibold">{t('generator.typesLabel')}</legend>
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 py-1 sm:flex-wrap">
        {CONTENT_TYPES.map((type) => {
          const Icon = ICONS[type];
          return (
            <label key={type} className="relative shrink-0">
              <input
                type="radio"
                name="qr-type"
                value={type}
                checked={value === type}
                onChange={() => onChange(type)}
                className="peer absolute inset-0 size-full cursor-pointer appearance-none rounded-full opacity-0"
              />
              <span className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 text-sm font-medium transition-colors peer-checked:border-accent peer-checked:bg-accent peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:bg-zinc-100 peer-checked:hover:bg-accent-hover dark:border-zinc-700 dark:bg-zinc-900 dark:peer-checked:border-accent dark:peer-checked:bg-accent dark:hover:bg-zinc-800">
                <Icon className="size-4" aria-hidden="true" />
                {t(`generator.types.${type}`)}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
