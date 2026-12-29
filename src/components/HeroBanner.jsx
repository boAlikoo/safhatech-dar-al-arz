import {
  ArrowDown,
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
 * Opening banner: terrace photograph, the restaurant name in both languages,
 * live open/closed status (Asia/Beirut) and an engraved "menu card" with the hours.
 */
export function HeroBanner({ restaurant, language, isOpen, localTimeLabel, openingHoursRows, t }) {
  const name = language === 'ar' ? restaurant.name.ar : restaurant.name.en;
  const otherName = language === 'ar' ? restaurant.name.en : restaurant.name.ar;
  const tagline = language === 'ar' ? restaurant.tagline.ar : restaurant.tagline.en;
  const description = language === 'ar' ? restaurant.description.ar : restaurant.description.en;
  const location = language === 'ar' ? restaurant.location.ar : restaurant.location.en;
  const headingFont = language === 'ar' ? 'font-heading-ar' : 'font-heading-en';

  const whatsappUrl = buildWhatsAppUrl(restaurant.contact.whatsappNumber);
  const hasPhone = Boolean(restaurant.contact.phoneNumber);
  const hasInstagram = Boolean(restaurant.contact.instagramUrl);

  return (
    <section id="top" className="da-hero relative bg-forest text-white overflow-hidden">
      <img
        src={restaurant.heroImage}
        alt=""
        fetchPriority="high"
        className="da-hero-photo absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="da-hero-shade absolute inset-0" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 da-hero-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7 da-hero-copy">
            <p className="da-status">
              <span className={`da-status-dot ${isOpen ? 'is-open' : 'is-closed'}`} aria-hidden="true" />
              <span className="font-semibold">{isOpen ? t.status.openNow : t.status.closedNow}</span>
              <span className="text-gold/70" aria-hidden="true">/</span>
              <span className="text-ivory/85">{localTimeLabel}</span>
            </p>

            <p className="da-kicker">
              <BrandMark className="w-5 h-5 shrink-0" />
              <span>{t.brand.welcomePrefix}</span>
            </p>

            <h1 className={`da-title ${headingFont}`}>{name}</h1>
            <p className="da-title-other" lang={language === 'ar' ? 'en' : 'ar'}>{otherName}</p>

            <p className={`da-tagline ${headingFont}`}>{tagline}</p>
            <p className="da-description">{description}</p>

            <ul className="da-highlights" aria-label={tagline}>
              {restaurant.highlights.map((highlight) => {
                const Icon = HIGHLIGHT_ICONS[highlight.icon] || Leaf;
                return (
                  <li key={highlight.id}>
                    <Icon className="w-4 h-4 text-gold" aria-hidden="true" />
                    <span>{language === 'ar' ? highlight.label.ar : highlight.label.en}</span>
                  </li>
                );
              })}
            </ul>

            <div className="da-hero-actions">
              <a href="#menu" className="da-button da-button-gold">
                <span>{t.nav.menu}</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
              <a href="#info" className="da-hero-link lg:hidden">
                <Clock className="w-4 h-4 text-gold" aria-hidden="true" />
                <span>{t.status.openingHours}</span>
              </a>
              <a href="#contact" className="da-hero-link lg:hidden">
                <MapPin className="w-4 h-4 text-gold" aria-hidden="true" />
                <span>{location}</span>
              </a>
            </div>
          </div>

          {/* Desktop: hours printed like the first page of a paper menu */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="da-card">
              <div className="da-card-head">
                <Clock className="w-4 h-4 text-gold-ink" aria-hidden="true" />
                <h2 className={headingFont}>{t.status.openingHours}</h2>
              </div>

              <dl className="da-hours">
                {openingHoursRows.map((row) => (
                  <div key={row.id}>
                    <dt>{row.daysLabel}</dt>
                    <dd>{row.hoursLabel}</dd>
                  </div>
                ))}
              </dl>
              <p className="da-card-note">
                {language === 'ar'
                  ? restaurant.openingHours.timezoneLabel.ar
                  : restaurant.openingHours.timezoneLabel.en}
              </p>

              <div className="da-card-foot">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gold-ink shrink-0" aria-hidden="true" />
                  <span>{location}</span>
                </span>
                <a href="#contact" className="da-link">{t.nav.info}</a>
              </div>

              <div className="da-card-contacts empty:hidden">
                {whatsappUrl && (
                  <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label={t.status.whatsapp} title={t.status.whatsapp}>
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
                {hasPhone && (
                  <a href={`tel:${restaurant.contact.phoneNumber}`} aria-label={t.status.callUs} title={t.status.callUs}>
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
                {hasInstagram && (
                  <a href={restaurant.contact.instagramUrl} target="_blank" rel="noreferrer" aria-label={t.status.instagram} title={t.status.instagram}>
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
