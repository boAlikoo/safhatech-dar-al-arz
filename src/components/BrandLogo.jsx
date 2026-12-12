import { restaurantConfig } from '../config/restaurant.js';

export function BrandMark({ className = 'w-8 h-8' }) {
  return <img src={restaurantConfig.logo} alt="" className={`object-contain ${className}`} />;
}

/**
 * Full brand lockup used in the navigation bar and hero banner.
 */
export function BrandLogo({ restaurantName, tagline, language = 'en', compact = false }) {
  const primaryTitle = language === 'ar' ? restaurantName.ar : restaurantName.en;
  const secondaryTitle = language === 'ar' ? restaurantName.en : restaurantName.ar;
  const subtitle = language === 'ar' ? tagline.ar : tagline.en;

  return (
    <div className="flex items-center gap-1 sm:gap-3 min-w-0">
      <BrandMark className={compact ? 'w-8 h-8 shrink-0' : 'w-7 h-7 sm:w-10 sm:h-10 shrink-0'} />
      <div className="leading-tight min-w-0">
        <div className="flex items-baseline gap-2 flex-wrap min-w-0">
          <span
            className={`text-white font-semibold tracking-wide truncate min-w-0 ${
              language === 'ar'
                ? 'font-heading-ar text-base sm:text-lg'
                : 'font-heading-en text-base sm:text-xl uppercase tracking-[0.06em]'
            }`}
          >
            {primaryTitle}
          </span>
          {!compact && (
            <span className="hidden sm:inline text-gold text-xs font-medium opacity-90">
              {secondaryTitle}
            </span>
          )}
        </div>
        <p className="hidden sm:block text-xs text-gold/90 tracking-wide truncate min-w-0">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
