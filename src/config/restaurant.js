/**
 * Centralized restaurant branding, location, opening hours, and contact details.
 * Change these values to adapt the Smart QR Menu to any restaurant client.
 *
 * Demonstration note:
 * For the Dar Al Arz demonstration, contact handles and phone numbers are
 * intentionally left empty (`""`) so visitors never reach an unrelated real person.
 */
export const restaurantConfig = {
  id: 'dar-al-arz',
  logo: new URL('../assets/images/cedar-logo.svg', import.meta.url).href,
  heroImage: new URL('../assets/images/hero-terrace.webp', import.meta.url).href,
  name: {
    en: 'Dar Al Arz',
    ar: 'دار الأرز',
  },
  tagline: {
    en: 'Authentic Lebanese Cuisine',
    ar: 'أصالة المذاق اللبناني',
  },
  description: {
    en: 'A warm Lebanese dining experience celebrating traditional recipes, charcoal grills, and fresh Bekaa valley hospitality.',
    ar: 'تجربة ضيافة لبنانية أصيلة تحتفي بالوصفات التراثية والمشاوي على الفحم ومكوّنات البقاع الطازجة.',
  },
  highlights: [
    { id: 'ingredients', icon: 'Leaf', label: { en: 'Fresh Ingredients', ar: 'مكوّنات طازجة' } },
    { id: 'recipes', icon: 'ChefHat', label: { en: 'Authentic Recipes', ar: 'وصفات أصيلة' } },
    { id: 'heritage', icon: 'Trees', label: { en: 'Lebanese Heritage', ar: 'تراث لبناني' } },
  ],
  location: {
    en: 'Zahle, Lebanon',
    ar: 'زحلة، لبنان',
  },
  // Used for accurate real-time open/closed status regardless of visitor timezone
  timezone: 'Asia/Beirut',
  // Day keys: 0 = Sunday, 1 = Monday ... 6 = Saturday
  // Closing hour 24 means midnight (12:00 AM of the following day)
  openingHours: {
    timezoneLabel: { en: 'Beirut Time (EET/EEST)', ar: 'بتوقيت بيروت' },
    rulesByDay: {
      0: { openHour: 12, openMinute: 0, closeHour: 24, closeMinute: 0 }, // Sunday
      1: { openHour: 12, openMinute: 0, closeHour: 23, closeMinute: 0 }, // Monday
      2: { openHour: 12, openMinute: 0, closeHour: 23, closeMinute: 0 }, // Tuesday
      3: { openHour: 12, openMinute: 0, closeHour: 23, closeMinute: 0 }, // Wednesday
      4: { openHour: 12, openMinute: 0, closeHour: 23, closeMinute: 0 }, // Thursday
      5: { openHour: 12, openMinute: 0, closeHour: 24, closeMinute: 0 }, // Friday
      6: { openHour: 12, openMinute: 0, closeHour: 24, closeMinute: 0 }, // Saturday
    },
  },
  // Use the client’s verified international number for live ordering.
  contact: {
    whatsappNumber: '',
    phoneNumber: '',
    instagramUrl: '',
    googleMapsUrl: '',
  },
  isDemo: true,
  attribution: {
    studioName: 'Safhatech',
    studioNameAr: 'صفحتك',
  },
};
