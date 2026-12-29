import { Plus, SlidersHorizontal } from 'lucide-react';
import { DishImage } from './DishImage.jsx';
import { calculateUnitPriceCents, formatPrice } from '../utils/currency.js';

/**
 * Reusable menu item card.
 * Adapts cleanly between Basic mode (pure menu display) and Smart mode (quick-add & customization).
 */
export function MenuItemCard({
  item,
  index = 0,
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
    <article className="da-dish da-reveal flex flex-col" style={{ '--i': index % 4 }}>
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
        <div className="da-dish-photo relative aspect-[4/3] w-full bg-photo-mat overflow-hidden">
          <DishImage
            src={item.image}
            alt={item.imageAlt?.[language] || title}
            categoryId={item.categoryId}
            dishName={title}
            fallbackLabel={t.emptyStates.imageUnavailable}
          />
          {badgeLabel && features.enablePopularAndOffers && (
            <span className="da-badge absolute top-3 start-3">
              {badgeLabel}
            </span>
          )}
          {hasConfiguredCustomization && features.enableCustomization && (
            <span className="da-option absolute bottom-3 end-3 inline-flex items-center gap-1">
              <SlidersHorizontal className="w-3 h-3 text-gold-ink" aria-hidden="true" />
              <span>{t.badges.customizable}</span>
            </span>
          )}
        </div>

        <div className="pt-4 px-1 flex-1 flex flex-col space-y-1.5">
          <div className="da-dish-line">
            <h3 className="font-semibold text-base text-forest leading-snug line-clamp-2">{title}</h3>
            <span className="da-leader" aria-hidden="true" />
            <bdi className="da-price">
              {formatPrice(calculateUnitPriceCents(item), currency, language, lbpRate)}
            </bdi>
          </div>
          <span className="text-xs text-secondary block">{secondaryTitle}</span>
          <p className="text-xs sm:text-sm text-body-muted leading-relaxed line-clamp-2 min-h-[3em]">
            {description}
          </p>
        </div>
      </div>

      <div className="px-1 pb-1 pt-3 flex items-center justify-end flex-wrap gap-2">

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
            className="da-add"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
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
