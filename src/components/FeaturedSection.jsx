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
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8 space-y-6 sm:space-y-8">
      {/* Popular Dishes */}
      {popularItems.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-gold" aria-hidden="true" />
                <h2
                  className={`text-xl sm:text-2xl font-bold text-forest ${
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
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-forest hover:text-gold-ink transition-colors cursor-pointer shrink-0"
            >
              <span>{t.sections.viewAll}</span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex gap-3.5 overflow-x-auto snap-x snap-proximity no-scrollbar pb-2 lg:grid lg:grid-cols-5 lg:overflow-visible">
            {popularItems.map((item) => {
              const title = language === 'ar' ? item.name.ar : item.name.en;
              const secondaryTitle = language === 'ar' ? item.name.en : item.name.ar;
              const hasOptions =
                features.enableCustomization &&
                ((item.portions && item.portions.length > 0) ||
                  (item.extras && item.extras.length > 0));

              return (
                <article
                  key={item.id}
                  className="w-[46%] min-w-36 sm:w-52 lg:w-auto shrink-0 snap-start bg-white border border-border rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => features.enableCustomization && onSelectDish(item)}
                    className={`text-start flex-1 flex flex-col ${
                      features.enableCustomization ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full bg-photo-mat overflow-hidden">
                      <DishImage
                        src={item.image}
                        alt={item.imageAlt?.[language] || title}
                        categoryId={item.categoryId}
                        dishName={title}
                        fallbackLabel={t.emptyStates.imageUnavailable}
                        className="w-full h-full object-cover"
                      />
                      {item.isFeatured && (
                        <span className="absolute top-2 start-2 px-2 py-0.5 rounded-md bg-forest/90 text-gold text-[10px] font-semibold">
                          {t.badges.featured}
                        </span>
                      )}
                    </div>

                    <div className="p-3 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-sm text-forest line-clamp-1">
                          {title}
                        </h3>
                        <p className="text-xs text-muted line-clamp-1">{secondaryTitle}</p>
                      </div>
                    </div>
                  </button>

                  <div className="px-2 sm:px-3 pb-2 pt-1 flex items-center justify-between gap-1">
                    <bdi className="font-bold text-xs sm:text-sm whitespace-nowrap text-forest">
                      {formatPrice(calculateUnitPriceCents(item), currency, language, lbpRate)}
                    </bdi>
                    {features.enableCart && (
                      <button
                        type="button"
                        onClick={() => (hasOptions ? onSelectDish(item) : onQuickAdd(item))}
                        aria-label={`${hasOptions ? t.product.customize : t.product.add} ${title}`}
                        className="w-9 h-9 shrink-0 rounded-full bg-forest hover:bg-forest-soft text-ivory flex items-center justify-center transition-colors cursor-pointer"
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
        <article className="overflow-hidden rounded-2xl bg-forest text-white grid md:grid-cols-[1.15fr_1fr]">
          <div className="aspect-[2/1] md:aspect-auto md:min-h-64 relative">
            <DishImage
              src={specialOfferItem.image}
              alt={specialOfferItem.imageAlt?.[language] || specialOfferItem.name[language]}
              categoryId={specialOfferItem.categoryId}
              dishName={specialOfferItem.name[language]}
              fallbackLabel={t.emptyStates.imageUnavailable}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="p-5 sm:p-7 space-y-3 self-center">
            <div className="flex items-center gap-2 text-gold text-xs font-semibold">
              <Gift className="w-4 h-4" aria-hidden="true" />
              {t.sections.specialOfferBadge}
            </div>
            <h2 className={`text-2xl sm:text-3xl font-bold ${language === 'ar' ? 'font-heading-ar' : 'font-heading-en'}`}>
              {specialOfferItem.name[language]}
            </h2>
            <p className="text-sm text-ivory leading-relaxed">{specialOfferItem.description[language]}</p>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xl font-bold text-gold">
                {formatPrice(calculateUnitPriceCents(specialOfferItem), currency, language, lbpRate)}
              </span>
              {features.enableCart && (
                <button
                  type="button"
                  onClick={() => features.enableCustomization ? onSelectDish(specialOfferItem) : onQuickAdd(specialOfferItem)}
                  className="px-4 py-2.5 rounded-xl bg-gold hover:bg-offer-hover text-forest text-sm font-semibold cursor-pointer"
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
