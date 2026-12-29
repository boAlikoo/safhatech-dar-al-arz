import {
  CakeSlice,
  CupSoda,
  Flame,
  LayoutGrid,
  Leaf,
  Salad,
  Sandwich,
  Search,
  Utensils,
  UtensilsCrossed,
  X,
} from 'lucide-react';

const ICON_MAP = {
  Salad,
  Flame,
  Leaf,
  Utensils,
  UtensilsCrossed,
  Sandwich,
  CakeSlice,
  CupSoda,
};

/**
 * Search bar (Smart package only) and responsive category navigation pills.
 */
export function MenuControls({
  categories,
  selectedCategoryId,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  enableSearch,
  language,
  t,
}) {
  return (
    <section
      id="menu"
      className="menu-controls da-controls sticky z-30 bg-ivory py-2.5 sm:py-3"
      aria-label={t.sections.menuHeading}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 sm:space-y-4">
        {/* Search Input (Smart Package Only) */}
        {enableSearch && (
          <div className="relative max-w-xl">
            <label htmlFor="menu-search" className="sr-only">
              {t.controls.searchPlaceholder}
            </label>
            <Search
              className="w-4 h-4 text-muted absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="menu-search"
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder={t.controls.searchPlaceholder}
              className="da-search w-full py-2.5 ps-10 pe-10 text-sm text-charcoal placeholder:text-placeholder"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label={t.controls.clearSearch}
                className="absolute top-1/2 -translate-y-1/2 end-2.5 p-1 rounded-full text-muted hover:text-forest hover:bg-ivory"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        {/* Horizontally Scrollable Category Strip on Mobile, Wrapping on Desktop */}
        <div
          className="da-tabs flex items-center overflow-x-auto no-scrollbar xl:flex-wrap"
          role="group"
          aria-label={t.sections.menuHeading}
        >
          <button
            type="button"
            aria-pressed={selectedCategoryId === 'all'}
            onClick={() => onSelectCategory('all')}
            className="da-tab"
          >
            <LayoutGrid
              className="w-4 h-4"
              aria-hidden="true"
            />
            <span>{t.controls.allCategories}</span>
          </button>

          {categories.map((category) => {
            const Icon = ICON_MAP[category.icon] || UtensilsCrossed;
            const isSelected = selectedCategoryId === category.id;

            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectCategory(category.id)}
                className="da-tab"
              >
                <Icon
                  className="w-4 h-4"
                  aria-hidden="true"
                />
                <span>{language === 'ar' ? category.name.ar : category.name.en}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
