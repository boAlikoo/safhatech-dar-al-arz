/**
 * Discreet footer with demonstration notice and Safhatech attribution.
 */
export function Footer({ restaurant, language, t }) {
  if (!restaurant.isDemo) return null;

  const studioLabel =
    language === 'ar' ? restaurant.attribution.studioNameAr : restaurant.attribution.studioName;

  return (
    <footer className="bg-forest text-ivory/85 border-t border-gold/25 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 text-xs text-center sm:text-start">
        <p className="text-gold font-medium">{t.brand.designedBy} {studioLabel}</p>
      </div>
    </footer>
  );
}
