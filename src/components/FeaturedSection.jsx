import { ArrowLeft, ArrowRight, Flame, Gift, Plus } from 'lucide-react';
import { DishImage } from './DishImage.jsx';
import { calculateUnitPriceCents, formatPrice } from '../utils/currency.js';

/**
 * Showcases Popular Dishes and the signature Lebanese Family Feast Special Offer
 * when enabled by the Smart package.
 */
export function FeaturedSection({
  popularItems,
  specialOfferItem,
  language,
  currency,
  lbpRate,
  features,
  onSelectDish,
  onQuickAdd,
  onViewAll,
  t,
}) {
  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section className="da-featured max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 space-y-10 sm:space-y-14">
      {/* Popular Dishes */}
      {popularItems.length > 0 && (
        <div className="space-y-4">
          <div className="da-rail-head da-reveal flex items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-gold-ink" aria-hidden="true" />
                <h2
                  className={`text-2xl sm:text-4xl font-bold text-forest ${
                    language === 'ar' ? 'font-heading-ar' : 'font-heading-en'
                  }`}
                >
                  {t.sections.popularDishes}
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={onViewAll}
              className="da-link da-arrow-link inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold cursor-pointer shrink-0"
            >
              <span>{t.sections.viewAll}</span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="da-rail flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 lg:grid lg:grid-cols-[repeat(auto-fit,minmax(10.5rem,1fr))] lg:overflow-visible">
            {popularItems.map((item, index) => {
              const title = language === 'ar' ? item.name.ar : item.name.en;
              const secondaryTitle = language === 'ar' ? item.name.en : item.name.ar;
              const hasOptions =
                features.enableCustomization &&
                ((item.portions && item.portions.length > 0) ||
                  (item.extras && item.extras.length > 0));

              return (
                <article
                  key={item.id}
                  className="da-dish da-pop da-reveal w-[62%] min-w-40 sm:w-56 lg:w-auto shrink-0 snap-start flex flex-col"
                  style={{ '--i': index }}
                >
                  <button
                    type="button"
                    onClick={() => features.enableCustomization && onSelectDish(item)}
                    className={`text-start flex-1 flex flex-col ${
                      features.enableCustomization ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                    <div className="da-dish-photo relative aspect-[4/5] w-full bg-photo-mat overflow-hidden">
                      <span className="da-pop-number font-heading-en" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                      <DishImage
                        src={item.image}
                        alt={item.imageAlt?.[language] || title}
                        categoryId={item.categoryId}
                        dishName={title}
                        fallbackLabel={t.emptyStates.imageUnavailable}
                        className="w-full h-full object-cover"
                      />
                      {item.isFeatured && (
                        <span className="da-badge absolute top-3 end-3">
                          {t.badges.featured}
                        </span>
                      )}
                    </div>

                    <div className="pt-3 px-1 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-sm text-forest line-clamp-1">
                          {title}
                        </h3>
                        <p className="text-xs text-muted line-clamp-1">{secondaryTitle}</p>
                      </div>
                    </div>
                  </button>

                  <div className="px-1 pt-1 flex items-center justify-between gap-1">
                    <bdi className="da-price whitespace-nowrap">
                      {formatPrice(calculateUnitPriceCents(item), currency, language, lbpRate)}
                    </bdi>
                    {features.enableCart && (
                      <button
                        type="button"
                        onClick={() => (hasOptions ? onSelectDish(item) : onQuickAdd(item))}
                        aria-label={`${hasOptions ? t.product.customize : t.product.add} ${title}`}
                        className="da-add da-add-round"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Signature Special Offer Banner */}
      {specialOfferItem && (
        <article className="da-offer da-reveal overflow-hidden bg-forest text-white grid md:grid-cols-[1.15fr_1fr]">
          <div className="da-offer-photo aspect-[4/3] sm:aspect-[2/1] md:aspect-auto md:min-h-80 relative overflow-hidden">
            <DishImage
              src={specialOfferItem.image}
              alt={specialOfferItem.imageAlt?.[language] || specialOfferItem.name[language]}
              categoryId={specialOfferItem.categoryId}
              dishName={specialOfferItem.name[language]}
              fallbackLabel={t.emptyStates.imageUnavailable}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="da-offer-copy p-6 sm:p-10 space-y-4 self-center">
            <div className="flex items-center gap-2 text-gold text-xs font-semibold uppercase tracking-[0.2em]">
              <Gift className="w-4 h-4" aria-hidden="true" />
              {t.sections.specialOfferBadge}
            </div>
            <h2 className={`text-3xl sm:text-5xl font-bold ${language === 'ar' ? 'font-heading-ar' : 'font-heading-en'}`}>
              {specialOfferItem.name[language]}
            </h2>
            <p className="text-sm text-ivory leading-relaxed">{specialOfferItem.description[language]}</p>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-2xl font-bold text-gold font-heading-en">
                {formatPrice(calculateUnitPriceCents(specialOfferItem), currency, language, lbpRate)}
              </span>
              {features.enableCart && (
                <button
                  type="button"
                  onClick={() => features.enableCustomization ? onSelectDish(specialOfferItem) : onQuickAdd(specialOfferItem)}
                  className="da-button da-button-gold"
                >
                  {features.enableCustomization ? t.sections.orderOffer : t.product.addToCart}
                </button>
              )}
            </div>
          </div>
        </article>
      )}
    </section>
  );
}
