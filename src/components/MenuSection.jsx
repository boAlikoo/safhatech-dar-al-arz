import { SearchX } from 'lucide-react';
import { MenuItemCard } from './MenuItemCard.jsx';

/**
 * Renders filtered or category-grouped menu items plus an empty search state.
 */
export function MenuSection({
  categories,
  filteredItems,
  selectedCategoryId,
  language,
  currency,
  lbpRate,
  features,
  onSelectDish,
  onQuickAdd,
  onResetFilters,
  t,
}) {
  if (filteredItems.length === 0) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white border border-border rounded-2xl p-8 sm:p-12 text-center max-w-lg mx-auto space-y-3 shadow-xs">
          <div className="w-12 h-12 rounded-full bg-ivory text-forest flex items-center justify-center mx-auto">
            <SearchX className="w-6 h-6 text-gold-ink" aria-hidden="true" />
          </div>
          <h2 className="text-lg font-bold text-forest" role="status">{t.emptyStates.noResultsTitle}</h2>
          <p className="text-sm text-body-muted">{t.emptyStates.noResultsDescription}</p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-forest hover:bg-forest-hover text-ivory text-sm font-semibold transition-colors cursor-pointer"
          >
            {t.emptyStates.resetFilters}
          </button>
        </div>
      </section>
    );
  }

  const visibleCategories =
    selectedCategoryId === 'all'
      ? categories
      : categories.filter((category) => category.id === selectedCategoryId);

  return (
    <section
      id="menu-grid"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-7 sm:space-y-10"
    >
      <div className="border-b border-border pb-3">
        <h2
          className={`text-2xl sm:text-3xl font-bold text-forest ${
            language === 'ar' ? 'font-heading-ar' : 'font-heading-en'
          }`}
        >
          {t.sections.menuHeading}
        </h2>
        <p className="text-xs sm:text-sm text-body-muted mt-1">{t.sections.menuSubtitle}</p>
      </div>

      {visibleCategories.map((category) => {
        const categoryItems = filteredItems.filter((item) => item.categoryId === category.id);
        if (categoryItems.length === 0) return null;

        const categoryName = language === 'ar' ? category.name.ar : category.name.en;
        const countLabel =
          categoryItems.length === 1 ? t.sections.itemCountSingle : t.sections.itemsCount;

        return (
          <div key={category.id} className="space-y-4">
            <div className="flex items-baseline justify-between gap-2">
              <h3
                className={`text-xl sm:text-2xl font-bold text-forest ${
                  language === 'ar' ? 'font-heading-ar' : 'font-heading-en'
                }`}
              >
                {categoryName}
              </h3>
              <span className="text-xs font-medium text-muted">
                {categoryItems.length} {countLabel}
              </span>
            </div>

            <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
              {categoryItems.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  language={language}
                  currency={currency}
                  lbpRate={lbpRate}
                  features={features}
                  onSelectDish={onSelectDish}
                  onQuickAdd={onQuickAdd}
                  t={t}
                />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
