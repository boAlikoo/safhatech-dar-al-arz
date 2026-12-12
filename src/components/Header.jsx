import { Globe, Info, Phone, ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { BrandLogo } from './BrandLogo.jsx';

/**
 * Full-width desktop navigation bar and compact luxury mobile header.
 */
export function Header({
  restaurant,
  language,
  onLanguageChange,
  currency,
  onCurrencyChange,
  features,
  cartCount,
  onOpenCart,
  t,
}) {
  return (
    <header className="site-header sticky top-0 z-40 bg-forest/95 backdrop-blur-md border-b border-gold/30 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 max-sm:px-3">
        {/* Restaurant Logo */}
        <a
          href="#top"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-lg py-1 min-w-0"
          aria-label={language === 'ar' ? restaurant.name.ar : restaurant.name.en}
        >
          <BrandLogo
            restaurantName={restaurant.name}
            tagline={restaurant.tagline}
            language={language}
          />
        </a>

        {/* Desktop Navigation Links */}
        <nav
          className="hidden md:flex items-center gap-1 lg:gap-2"
          aria-label={language === 'ar' ? 'التنقل الرئيسي' : 'Main Navigation'}
        >
          <a
            href="#menu"
            className="inline-flex items-center gap-1.5 px-2 lg:px-3.5 py-2 rounded-lg text-sm font-medium text-ivory hover:text-gold hover:bg-white/5 transition-colors"
          >
            <UtensilsCrossed className="w-4 h-4 text-gold" aria-hidden="true" />
            <span>{t.nav.menu}</span>
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-1.5 px-2 lg:px-3.5 py-2 rounded-lg text-sm font-medium text-ivory hover:text-gold hover:bg-white/5 transition-colors"
          >
            <Info className="w-4 h-4 text-gold" aria-hidden="true" />
            <span>{t.nav.about}</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-2 lg:px-3.5 py-2 rounded-lg text-sm font-medium text-ivory hover:text-gold hover:bg-white/5 transition-colors"
          >
            <Phone className="w-4 h-4 text-gold" aria-hidden="true" />
            <span>{t.nav.contact}</span>
          </a>
        </nav>

        {/* Right Controls: Language, Currency, Cart */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Language Switch */}
          <div
            className="inline-flex items-center rounded-lg border border-gold/35 bg-header-inset p-0.5 text-xs"
            role="group"
            aria-label={t.controls.languageLabel}
          >
            <Globe className="w-3.5 h-3.5 text-gold mx-1.5 hidden sm:block" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              lang="en"
              aria-label="English"
              aria-pressed={language === 'en'}
              className={`px-1.5 sm:px-2 min-h-8 rounded-md font-medium transition-colors ${
                language === 'en'
                  ? 'bg-gold text-forest'
                  : 'text-ivory/80 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('ar')}
              lang="ar"
              aria-label="العربية"
              aria-pressed={language === 'ar'}
              className={`px-1.5 sm:px-2 min-h-8 rounded-md font-medium transition-colors ${
                language === 'ar'
                  ? 'bg-gold text-forest'
                  : 'text-ivory/80 hover:text-white'
              }`}
            >
              عربي
            </button>
          </div>

          {/* Currency Switch */}
          <div
            className="inline-flex items-center rounded-lg border border-gold/35 bg-header-inset p-0.5 text-xs"
            role="group"
            aria-label={t.controls.currencyLabel}
          >
            <button
              type="button"
              onClick={() => onCurrencyChange('USD')}
              aria-pressed={currency === 'USD'}
              className={`px-1.5 sm:px-2 min-h-8 rounded-md font-medium transition-colors ${
                currency === 'USD'
                  ? 'bg-gold text-forest'
                  : 'text-ivory/80 hover:text-white'
              }`}
            >
              USD
            </button>
            <button
              type="button"
              onClick={() => onCurrencyChange('LBP')}
              aria-pressed={currency === 'LBP'}
              className={`px-1.5 sm:px-2 min-h-8 rounded-md font-medium transition-colors ${
                currency === 'LBP'
                  ? 'bg-gold text-forest'
                  : 'text-ivory/80 hover:text-white'
              }`}
            >
              LBP
            </button>
          </div>

          {/* Desktop / Tablet Cart Toggle */}
          {features.enableCart && (
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`${t.nav.openCart} (${cartCount})`}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-gold hover:bg-gold-hover text-forest font-semibold text-sm transition-colors shadow-sm cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>{t.nav.cart}</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-forest text-ivory text-xs font-bold">
                {cartCount}
              </span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
