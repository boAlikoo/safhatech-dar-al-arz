import {
  ChefHat,
  Clock,
  Instagram,
  Leaf,
  MapPin,
  MessageCircle,
  Phone,
  Trees,
} from 'lucide-react';
import { BrandMark } from './BrandLogo.jsx';
import { buildWhatsAppUrl } from '../utils/whatsapp.js';

const HIGHLIGHT_ICONS = {
  Leaf,
  ChefHat,
  Trees,
};

/**
 * Full-width introduction banner with warm restaurant photography,
 * live open/closed status (Asia/Beirut), and quick info card on desktop.
 */
export function HeroBanner({ restaurant, language, isOpen, localTimeLabel, openingHoursRows, t }) {
  const name = language === 'ar' ? restaurant.name.ar : restaurant.name.en;
  const tagline = language === 'ar' ? restaurant.tagline.ar : restaurant.tagline.en;
  const description = language === 'ar' ? restaurant.description.ar : restaurant.description.en;
  const location = language === 'ar' ? restaurant.location.ar : restaurant.location.en;

  const whatsappUrl = buildWhatsAppUrl(restaurant.contact.whatsappNumber);
  const hasPhone = Boolean(restaurant.contact.phoneNumber);
  const hasInstagram = Boolean(restaurant.contact.instagramUrl);

  return (
    <section
      id="top"
      className="relative bg-forest text-white overflow-hidden border-b border-gold/25"
    >
      {/* Background Terrace Photo */}
      <img
        src={restaurant.heroImage}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-85"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b sm:bg-gradient-to-r from-forest/80 via-forest/65 to-forest/45"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Main Restaurant Introduction */}
          <div className="lg:col-span-7 text-center sm:text-start space-y-2.5 sm:space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/80 border border-gold/40 text-xs text-ivory">
              <span
                className={`w-2 h-2 rounded-full ${
                  isOpen ? 'bg-emerald-400' : 'bg-rose-400'
                }`}
                aria-hidden="true"
              />
              <span className="font-semibold">
                {isOpen ? t.status.openNow : t.status.closedNow}
              </span>
              <span className="text-gold/80">•</span>
              <span className="text-ivory/85">{localTimeLabel}</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-center sm:justify-start">
              <BrandMark className="hidden sm:block w-10 h-10 shrink-0" />
              <div>
                <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-gold">
                  {t.brand.welcomePrefix}
                </p>
                <h1
                  className={`text-3xl sm:text-5xl font-bold text-white tracking-tight mt-0.5 ${
                    language === 'ar' ? 'font-heading-ar' : 'font-heading-en'
                  }`}
                >
                  {name}
                </h1>
              </div>
            </div>

            <p className="text-base sm:text-xl text-gold font-medium">{tagline}</p>

            <p className="hidden sm:block text-base text-ivory/90 max-w-2xl mx-auto sm:mx-0 leading-relaxed">
              {description}
            </p>

            {/* Culinary Highlights */}
            <div className="hidden sm:flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-1">
              {restaurant.highlights.map((highlight) => {
                const Icon = HIGHLIGHT_ICONS[highlight.icon] || Leaf;
                return (
                  <span
                    key={highlight.id}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-forest/75 border border-gold/30 text-xs text-ivory"
                  >
                    <Icon className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                    <span>{language === 'ar' ? highlight.label.ar : highlight.label.en}</span>
                  </span>
                );
              })}
            </div>

            {/* Compact Mobile Info Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2 lg:hidden">
              <a
                href="#info"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-forest/85 border border-gold/35 text-xs text-ivory"
              >
                <Clock className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                <span>
                  {t.status.openingHours}
                </span>
              </a>
              <a
                href="#info"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-forest/85 border border-gold/35 text-xs text-ivory"
              >
                <MapPin className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                <span>{location}</span>
              </a>
            </div>
          </div>

          {/* Desktop Frosted Info Card */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="bg-forest/85 backdrop-blur-md border border-gold/35 rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-gold/20 pb-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-gold">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  <span>{t.status.openingHours}</span>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                    isOpen
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                      : 'bg-rose-500/20 text-rose-200 border border-rose-400/30'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isOpen ? 'bg-emerald-400' : 'bg-rose-400'
                    }`}
                    aria-hidden="true"
                  />
                  {isOpen ? t.status.openNow : t.status.closedNow}
                </span>
              </div>

              <div className="space-y-2 text-sm">
                {openingHoursRows.map((row) => (
                  <div key={row.id} className="flex items-center justify-between gap-4">
                    <span className="text-ivory/80">
                      {row.daysLabel}
                    </span>
                    <span className="font-medium text-white">
                      {row.hoursLabel}
                    </span>
                  </div>
                ))}
                <p className="text-xs text-gold/80">
                  {language === 'ar'
                    ? restaurant.openingHours.timezoneLabel.ar
                    : restaurant.openingHours.timezoneLabel.en}
                </p>
              </div>

              <div className="pt-2 border-t border-gold/20 flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-ivory">
                  <MapPin className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                  <span>{location}</span>
                </div>
                <a
                  href="#contact"
                  className="text-xs font-medium text-gold hover:underline"
                >
                  {t.nav.info}
                </a>
              </div>

              {/* Quick Contact Shortcuts */}
              <div className="flex items-center gap-2.5 empty:hidden">
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-gold/40 bg-white/5 hover:bg-gold hover:text-forest transition-colors"
                    aria-label={t.status.whatsapp}
                    title={t.status.whatsapp}
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                {hasPhone && (
                  <a
                    href={`tel:${restaurant.contact.phoneNumber}`}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-gold/40 bg-white/5 hover:bg-gold hover:text-forest transition-colors"
                    aria-label={t.status.callUs}
                    title={t.status.callUs}
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                {hasInstagram && (
                  <a
                    href={restaurant.contact.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-gold/40 bg-white/5 hover:bg-gold hover:text-forest transition-colors"
                    aria-label={t.status.instagram}
                    title={t.status.instagram}
                  >
                    <Instagram className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
