import { Info, ShoppingBag, UtensilsCrossed } from 'lucide-react';

/**
 * Mobile bottom navigation
 * for Menu, Cart (when enabled), and Restaurant Info.
 */
export function MobileBottomNav({
  features,
  cartCount,
  language,
  onOpenCart,
  t,
}) {
  return (
    <div className="sm:hidden fixed bottom-0 inset-x-0 z-40">
      {/* Bottom Tab Bar */}
      <nav
        className="bg-forest border-t border-gold/30 text-ivory px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] flex items-center justify-around"
        aria-label={language === 'ar' ? 'التنقل السريع' : 'Quick Mobile Navigation'}
      >
        <a
          href="#menu"
          className="flex flex-col items-center gap-0.5 px-4 py-1 text-xs font-medium hover:text-gold"
        >
          <UtensilsCrossed className="w-4 h-4 text-gold" aria-hidden="true" />
          <span>{t.nav.menu}</span>
        </a>

        {features.enableCart && (
          <button
            type="button"
            onClick={onOpenCart}
            className="relative flex flex-col items-center gap-0.5 px-4 py-1 text-xs font-medium hover:text-gold cursor-pointer"
          >
            <div className="relative">
              <ShoppingBag className="w-4 h-4 text-gold" aria-hidden="true" />
              {cartCount > 0 && (
                <span key={cartCount} className="da-count absolute -top-1.5 -end-2.5 min-w-[16px] h-4 px-1 rounded-full bg-gold text-forest text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
            <span>{t.nav.cart}</span>
          </button>
        )}

        <a
          href="#info"
          className="flex flex-col items-center gap-0.5 px-4 py-1 text-xs font-medium hover:text-gold"
        >
          <Info className="w-4 h-4 text-gold" aria-hidden="true" />
          <span>{t.nav.info}</span>
        </a>
      </nav>
    </div>
  );
}
