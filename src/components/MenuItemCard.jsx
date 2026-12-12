import { Plus, SlidersHorizontal } from 'lucide-react';
import { DishImage } from './DishImage.jsx';
import { calculateUnitPriceCents, formatPrice } from '../utils/currency.js';

/**
 * Reusable menu item card.
 * Adapts cleanly between Basic mode (pure menu display) and Smart mode (quick-add & customization).
 */
export function MenuItemCard({
  item,
  language,
  currency,
  lbpRate,
  features,
  onSelectDish,
  onQuickAdd,
  t,
}) {
  const title = language === 'ar' ? item.name.ar : item.name.en;
  const secondaryTitle = language === 'ar' ? item.name.en : item.name.ar;
  const description = language === 'ar' ? item.description.ar : item.description.en;

  const hasConfiguredCustomization =
    (Array.isArray(item.portions) && item.portions.length > 0) ||
    (Array.isArray(item.extras) && item.extras.length > 0);

  const canOpenDetails = features.enableCustomization;
  const badgeLabel = item.isSpecialOffer
    ? t.badges.offer
    : item.isFeatured
      ? t.badges.featured
      : item.isPopular
        ? t.badges.popular
        : null;

  return (
    <article className="bg-white border border-border rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col">
      <div
        onClick={canOpenDetails ? () => onSelectDish(item) : undefined}
        onKeyDown={
          canOpenDetails
            ? (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onSelectDish(item);
                }
              }
            : undefined
        }
        role={canOpenDetails ? 'button' : undefined}
        tabIndex={canOpenDetails ? 0 : undefined}
        aria-label={canOpenDetails ? `${title} — ${t.product.customize}` : undefined}
        className={`flex-1 flex flex-col text-start ${
          canOpenDetails
            ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold'
            : ''
        }`}
      >
        <div className="relative aspect-[4/3] w-full bg-photo-mat overflow-hidden">
          <DishImage
            src={item.image}
            alt={item.imageAlt?.[language] || title}
            categoryId={item.categoryId}
            dishName={title}
            fallbackLabel={t.emptyStates.imageUnavailable}
          />
          {badgeLabel && features.enablePopularAndOffers && (
            <span className="absolute top-2.5 start-2.5 px-2.5 py-0.5 rounded-md bg-forest/90 text-gold text-[11px] font-semibold tracking-wide">
              {badgeLabel}
            </span>
          )}
          {hasConfiguredCustomization && features.enableCustomization && (
            <span className="absolute bottom-2.5 end-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/95 text-forest text-[10px] font-semibold shadow-xs">
              <SlidersHorizontal className="w-3 h-3 text-gold-ink" aria-hidden="true" />
              <span>{t.badges.customizable}</span>
            </span>
          )}
        </div>

        <div className="p-4 flex-1 flex flex-col space-y-1.5">
          <div className="space-y-0.5">
            <h3 className="font-semibold text-base text-forest leading-snug line-clamp-2">{title}</h3>
            <span className="text-xs text-secondary block">{secondaryTitle}</span>
          </div>
          <p className="text-xs sm:text-sm text-body-muted leading-relaxed line-clamp-2 min-h-[3em]">
            {description}
          </p>
        </div>
      </div>

      <div className="px-4 pb-4 pt-2 border-t border-divider flex items-center justify-between flex-wrap gap-2">
        <span className="font-bold text-base text-forest">
          {formatPrice(calculateUnitPriceCents(item), currency, language, lbpRate)}
        </span>

        {features.enableCart && (
          <button
            type="button"
            onClick={() =>
              hasConfiguredCustomization && features.enableCustomization
                ? onSelectDish(item)
                : onQuickAdd(item)
            }
            aria-label={`${
              hasConfiguredCustomization && features.enableCustomization
                ? t.product.customize
                : t.product.add
            } ${title}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-forest hover:bg-forest-hover text-ivory text-xs font-semibold transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
            <span>
              {hasConfiguredCustomization && features.enableCustomization
                ? t.product.customize
                : t.product.add}
            </span>
          </button>
        )}
      </div>
    </article>
  );
}
