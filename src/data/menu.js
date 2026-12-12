import hummusImage from '../assets/images/hummus.webp';
import moutabalImage from '../assets/images/moutabal.webp';
import labnehImage from '../assets/images/labneh.webp';
import warakEnabImage from '../assets/images/warak-enab.webp';
import friedKibbehImage from '../assets/images/fried-kibbeh.webp';
import cheeseRollsImage from '../assets/images/cheese-rolls.webp';
import batataHarraImage from '../assets/images/batata-harra.webp';
import meatSambousekImage from '../assets/images/meat-sambousek.webp';
import tabboulehImage from '../assets/images/tabbouleh.webp';
import fattoushImage from '../assets/images/fattoush.webp';
import roccaSaladImage from '../assets/images/rocca-salad.webp';
import mixedGrillImage from '../assets/images/mixed-grill.webp';
import shishTawookImage from '../assets/images/shish-tawook.webp';
import grilledKaftaImage from '../assets/images/grilled-kafta.webp';
import lambChopsImage from '../assets/images/lamb-chops.webp';
import grilledChickenImage from '../assets/images/grilled-chicken.webp';
import kaftaWithRiceImage from '../assets/images/kafta-with-rice.webp';
import lebaneseFamilyFeastImage from '../assets/images/lebanese-family-feast.webp';
import tawookSandwichImage from '../assets/images/tawook-sandwich.webp';
import kaftaSandwichImage from '../assets/images/kafta-sandwich.webp';
import chickenShawarmaImage from '../assets/images/chicken-shawarma.webp';
import knafehImage from '../assets/images/knafeh.webp';
import baklavaImage from '../assets/images/baklava.webp';
import ashtaWithHoneyImage from '../assets/images/ashta-with-honey.webp';
import freshLemonadeImage from '../assets/images/fresh-lemonade.webp';
import ayranImage from '../assets/images/ayran.webp';
import lebaneseCoffeeImage from '../assets/images/lebanese-coffee.webp';
import softDrinkImage from '../assets/images/soft-drink.webp';

/**
 * Centralized bilingual menu data.
 * All USD prices are stored in integer cents (`priceCents`) to eliminate floating-point drift.
 */
export const menuItems = [
  // Cold Mezze — المقبلات الباردة
  {
    id: 'hummus',
    categoryId: 'cold-mezze',
    name: { en: 'Hummus', ar: 'حمص' },
    description: {
      en: 'Velvety blended chickpeas with tahini, fresh lemon juice, and cold-pressed olive oil.',
      ar: 'حمص كريمي ناعم بالطحينة وعصير الليمون الطازج وزيت الزيتون البكر.',
    },
    priceCents: 400,
    image: hummusImage,
    imageAlt: { en: 'Hummus with chickpeas and olive oil', ar: 'حمص مزين بحبات الحمص وزيت الزيتون' },
    isPopular: true,
    isFeatured: false,
  },
  {
    id: 'moutabal',
    categoryId: 'cold-mezze',
    name: { en: 'Moutabal', ar: 'متبل' },
    description: {
      en: 'Char-roasted eggplant purée folded with tahini, lemon, and pomegranate jewels.',
      ar: 'باذنجان مشوي على النار ممزوج بالطحينة والليمون وحبات الرمان.',
    },
    priceCents: 450,
    image: moutabalImage,
    imageAlt: { en: 'Smoky eggplant dip topped with pomegranate', ar: 'متبل الباذنجان مزين بحبات الرمان' },
    isPopular: false,
    isFeatured: false,
  },
  {
    id: 'labneh',
    categoryId: 'cold-mezze',
    name: { en: 'Labneh', ar: 'لبنة' },
    description: {
      en: 'Thick strained mountain yogurt drizzled with olive oil, dried mint, and olives.',
      ar: 'لبنة بلدية مصفاة مع زيت الزيتون والنعناع اليابس والزيتون.',
    },
    priceCents: 350,
    image: labnehImage,
    imageAlt: { en: 'Labneh with olive oil and dried mint', ar: 'لبنة بزيت الزيتون والنعناع اليابس' },
    isPopular: false,
    isFeatured: false,
  },
  {
    id: 'warak-enab',
    categoryId: 'cold-mezze',
    name: { en: 'Warak Enab', ar: 'ورق عنب' },
    description: {
      en: 'Tender vine leaves hand-rolled with spiced rice, tomatoes, parsley, and olive oil.',
      ar: 'ورق عنب ملفوف يدوياً ومحشو بالأرز المتبل والطماطم والبقدونس وزيت الزيتون.',
    },
    priceCents: 500,
    image: warakEnabImage,
    imageAlt: { en: 'Stuffed vine leaves with lemon wedges', ar: 'ورق عنب محشو مع شرائح الليمون' },
    isPopular: false,
    isFeatured: false,
  },

  // Hot Mezze — المقبلات الساخنة
  {
    id: 'fried-kibbeh',
    categoryId: 'hot-mezze',
    name: { en: 'Fried Kibbeh', ar: 'كبة مقلية' },
    description: {
      en: 'Crisp bulgur and minced beef shells stuffed with spiced meat and toasted pine nuts.',
      ar: 'أقراص كبة مقرمشة محشوة باللحم المفروم المتبل والصنوبر المحمّص.',
    },
    priceCents: 600,
    image: friedKibbehImage,
    imageAlt: { en: 'Golden fried kibbeh with a spiced meat filling', ar: 'كبة مقلية ذهبية بحشوة اللحم المتبل' },
    isPopular: true,
    isFeatured: false,
  },
  {
    id: 'cheese-rolls',
    categoryId: 'hot-mezze',
    name: { en: 'Cheese Rolls', ar: 'رقاقات بالجبنة' },
    description: {
      en: 'Golden crisp pastry rolls filled with a savory blend of Lebanese cheeses and herbs.',
      ar: 'رقاقات مقرمشة محشوة بمزيج الأجبان اللبنانية والأعشاب العطرية.',
    },
    priceCents: 500,
    image: cheeseRollsImage,
    imageAlt: { en: 'Crisp Lebanese cheese pastry rolls', ar: 'رقاقات جبنة لبنانية مقرمشة' },
    isPopular: false,
    isFeatured: false,
  },
  {
    id: 'batata-harra',
    categoryId: 'hot-mezze',
    name: { en: 'Batata Harra', ar: 'بطاطا حرة' },
    description: {
      en: 'Crispy potato cubes tossed with fresh coriander, crushed garlic, and gentle chili.',
      ar: 'مكعبات بطاطا مقرمشة مقلّبة بالكزبرة الخضراء والثوم والفلفل الحار.',
    },
    priceCents: 450,
    image: batataHarraImage,
    imageAlt: { en: 'Crispy potato cubes with coriander and chili', ar: 'مكعبات بطاطا مقرمشة بالكزبرة والفلفل الحار' },
    isPopular: false,
    isFeatured: false,
  },
  {
    id: 'meat-sambousek',
    categoryId: 'hot-mezze',
    name: { en: 'Meat Sambousek', ar: 'سمبوسك باللحمة' },
    description: {
      en: 'Flaky half-moon pastries filled with caramelized onions, minced beef, and warm spices.',
      ar: 'فطائر مقرمشة محشوة باللحم المفروم والبصل والبهارات اللبنانية الدافئة.',
    },
    priceCents: 550,
    image: meatSambousekImage,
    imageAlt: { en: 'Golden half-moon pastries with minced beef filling', ar: 'سمبوسك ذهبي محشو باللحم المفروم' },
    isPopular: false,
    isFeatured: false,
  },

  // Salads — السلطات
  {
    id: 'tabbouleh',
    categoryId: 'salads',
    name: { en: 'Tabbouleh', ar: 'تبولة' },
    description: {
      en: 'Finely chopped parsley, mint, ripe tomatoes, and fine bulgur dressed in lemon and olive oil.',
      ar: 'بقدونس مفروم ناعماً مع النعناع والطماطم والبرغل وعصير الليمون وزيت الزيتون.',
    },
    priceCents: 500,
    image: tabboulehImage,
    imageAlt: { en: 'Finely chopped parsley salad with diced tomatoes', ar: 'سلطة تبولة بالبقدونس المفروم ومكعبات البندورة' },
    isPopular: true,
    isFeatured: false,
  },
  {
    id: 'fattoush',
    categoryId: 'salads',
    name: { en: 'Fattoush', ar: 'فتوش' },
    description: {
      en: 'Crisp garden greens, radishes, and tomatoes tossed with sumac, pomegranate molasses, and toasted pita.',
      ar: 'خضار طازجة مقرمشة مع السماق ودبس الرمان وقطع الخبز المحمّص.',
    },
    priceCents: 500,
    image: fattoushImage,
    imageAlt: { en: 'Fattoush salad with toasted pita and radishes', ar: 'فتوش بالخبز المحمّص والفجل' },
    isPopular: true,
    isFeatured: false,
  },
  {
    id: 'rocca-salad',
    categoryId: 'salads',
    name: { en: 'Rocca Salad', ar: 'سلطة روكا' },
    description: {
      en: 'Peppery wild arugula leaves with red onions, cherry tomatoes, walnuts, and pomegranate glaze.',
      ar: 'أوراق الجرجير الطازجة مع البصل الأحمر والطماطم الكرزية والجوز ودبس الرمان.',
    },
    priceCents: 600,
    image: roccaSaladImage,
    imageAlt: { en: 'Arugula with cherry tomatoes, red onions and walnuts', ar: 'جرجير مع بندورة كرزية وبصل أحمر وجوز' },
    isPopular: false,
    isFeatured: false,
  },

  // Grills — المشاوي
  {
    id: 'mixed-grill',
    categoryId: 'grills',
    name: { en: 'Mixed Grill', ar: 'مشاوي مشكلة' },
    description: {
      en: 'Charcoal-grilled selection of shish tawook, kafta, and lamb skewers with grilled vegetables.',
      ar: 'تشكيلة مشاوي على الفحم من شيش طاووق وكفتة وشقف مع خضار مشوية.',
    },
    image: mixedGrillImage,
    imageAlt: { en: 'Charcoal-grilled chicken, kafta and lamb skewers', ar: 'أسياخ دجاج وكفتة ولحم غنم مشوية على الفحم' },
    isPopular: true,
    isFeatured: true,
    portions: [
      {
        id: 'regular',
        label: { en: 'Regular', ar: 'حجم عادي' },
        priceCents: 1600,
      },
      {
        id: 'large',
        label: { en: 'Large', ar: 'حجم كبير' },
        priceCents: 2200,
      },
    ],
    extras: [
      {
        id: 'extra-garlic',
        label: { en: 'Extra garlic sauce', ar: 'ثوم إضافي' },
        priceCents: 50,
      },
      {
        id: 'extra-fries',
        label: { en: 'Extra fries', ar: 'بطاطا مقلية إضافية' },
        priceCents: 200,
      },
      {
        id: 'extra-bread',
        label: { en: 'Extra Lebanese bread', ar: 'خبز لبناني إضافي' },
        priceCents: 100,
      },
    ],
  },
  {
    id: 'shish-tawook',
    categoryId: 'grills',
    name: { en: 'Shish Tawook', ar: 'شيش طاووق' },
    description: {
      en: 'Marinated chicken breast cubes char-grilled over embers, served with garlic toum.',
      ar: 'مكعبات صدر دجاج متبلة ومشوية على الفحم، تقدم مع كريم الثوم.',
    },
    priceCents: 1100,
    image: shishTawookImage,
    imageAlt: { en: 'Grilled chicken skewers with garlic toum', ar: 'أسياخ شيش طاووق مشوية مع صلصة الثوم' },
    isPopular: false,
    isFeatured: false,
  },
  {
    id: 'grilled-kafta',
    categoryId: 'grills',
    name: { en: 'Grilled Kafta', ar: 'كفتة مشوية' },
    description: {
      en: 'Spiced minced beef and lamb skewers blended with parsley and onion, grilled over charcoal.',
      ar: 'أسياخ لحم مفروم متبل بالبقدونس والبصل والبهارات، مشوية على الفحم.',
    },
    priceCents: 1200,
    image: grilledKaftaImage,
    imageAlt: { en: 'Chargrilled minced meat skewers with parsley', ar: 'أسياخ كفتة بالبقدونس مشوية على الفحم' },
    isPopular: false,
    isFeatured: false,
  },
  {
    id: 'lamb-chops',
    categoryId: 'grills',
    name: { en: 'Lamb Chops', ar: 'ريش غنم' },
    description: {
      en: 'Tender herb-marinated lamb cutlets seared over open charcoal for smoky perfection.',
      ar: 'ريش غنم طرية متبلة بالأعشاب ومشوية على الفحم بنكهة مدخنة غنية.',
    },
    priceCents: 1900,
    image: lambChopsImage,
    imageAlt: { en: 'Grilled lamb cutlets with herbs', ar: 'ريش غنم مشوية بالأعشاب' },
    isPopular: false,
    isFeatured: true,
  },

  // Main Courses — الأطباق الرئيسية
  {
    id: 'grilled-chicken',
    categoryId: 'main-courses',
    name: { en: 'Grilled Chicken', ar: 'دجاج مشوي' },
    description: {
      en: 'Half butterflied chicken marinated in lemon, garlic, and herbs, grilled until golden.',
      ar: 'نصف دجاجة متبلة بالليمون والثوم والأعشاب، مشوية حتى تكتسب لوناً ذهبياً شهياً.',
    },
    priceCents: 1300,
    image: grilledChickenImage,
    imageAlt: { en: 'Chargrilled half chicken with herbs', ar: 'نصف دجاجة مشوية على الفحم بالأعشاب' },
    isPopular: false,
    isFeatured: false,
  },
  {
    id: 'kafta-with-rice',
    categoryId: 'main-courses',
    name: { en: 'Kafta with Rice', ar: 'كفتة مع الأرز' },
    description: {
      en: 'Juicy grilled kafta served over fragrant spiced vermicelli rice and toasted almonds.',
      ar: 'كفتة مشوية تقدم مع أرز بالشعيرية والبهارات الدافئة واللوز المحمّص.',
    },
    priceCents: 1200,
    image: kaftaWithRiceImage,
    imageAlt: { en: 'Grilled kafta with vermicelli rice and almonds', ar: 'كفتة مشوية مع أرز بالشعيرية ولوز' },
    isPopular: false,
    isFeatured: false,
  },
  {
    id: 'lebanese-family-feast',
    categoryId: 'main-courses',
    name: { en: 'Lebanese Family Feast', ar: 'وجبة عائلية لبنانية' },
    description: {
      en: 'Generous sharing platter with mixed grills, hummus, tabbouleh, garlic toum, fries, and warm bread.',
      ar: 'وجبة عائلية متكاملة تشمل مشاوي مشكلة، حمص، تبولة، ثوم، بطاطا وخبز ساخن.',
    },
    priceCents: 3500,
    image: lebaneseFamilyFeastImage,
    imageAlt: { en: 'Sharing platter of mixed grills with mezze, fries and flatbread', ar: 'طبق مشاوي مشكلة للمشاركة مع مقبلات وبطاطا مقلية وخبز' },
    isPopular: false,
    isFeatured: true,
    isSpecialOffer: true,
  },

  // Sandwiches — السندويشات
  {
    id: 'tawook-sandwich',
    categoryId: 'sandwiches',
    name: { en: 'Tawook Sandwich', ar: 'سندويش طاووق' },
    description: {
      en: 'Char-grilled shish tawook wrapped in toasted pita with garlic sauce, pickles, and fries.',
      ar: 'طاووق مشوي على الفحم ملفوف بالخبز المحمّص مع الثوم والمخلل والبطاطا.',
    },
    priceCents: 500,
    image: tawookSandwichImage,
    imageAlt: { en: 'Toasted pita wraps filled with shish tawook', ar: 'سندويشات خبز محمّص محشوة بشيش طاووق' },
    isPopular: false,
    isFeatured: false,
  },
  {
    id: 'kafta-sandwich',
    categoryId: 'sandwiches',
    name: { en: 'Kafta Sandwich', ar: 'سندويش كفتة' },
    description: {
      en: 'Grilled kafta rolled in warm Arabic bread with hummus, sumac onions, parsley, and tomato.',
      ar: 'كفتة مشوية في خبز عربي دافئ مع الحمص والبصل بالسماق والبقدونس والطماطم.',
    },
    priceCents: 550,
    image: kaftaSandwichImage,
    imageAlt: { en: 'Grilled kafta wrap with tomato and sumac onions', ar: 'سندويش كفتة مشوية مع بندورة وبصل بالسماق' },
    isPopular: false,
    isFeatured: false,
  },
  {
    id: 'chicken-shawarma',
    categoryId: 'sandwiches',
    name: { en: 'Chicken Shawarma', ar: 'شاورما دجاج' },
    description: {
      en: 'Spiced roasted chicken strips wrapped in crisp flatbread with signature garlic toum and pickles.',
      ar: 'شرائح شاورما دجاج متبلة في خبز محمّص مع صلصة الثوم اللبنانية والمخلل.',
    },
    priceCents: 500,
    image: chickenShawarmaImage,
    imageAlt: { en: 'Toasted chicken shawarma wraps with pickles', ar: 'سندويشات شاورما دجاج محمّصة مع مخلل' },
    isPopular: false,
    isFeatured: false,
  },

  // Desserts — الحلويات
  {
    id: 'knafeh',
    categoryId: 'desserts',
    name: { en: 'Knafeh', ar: 'كنافة' },
    description: {
      en: 'Warm melted Akawi cheese topped with crisp golden semolina pastry, pistachios, and blossom syrup.',
      ar: 'جبنة عكاوي ساخنة ومغطاة بعجينة الكنافة الذهبية مع الفستق الحلبي والقطر بماء الزهر.',
    },
    priceCents: 500,
    image: knafehImage,
    imageAlt: { en: 'Golden cheese knafeh topped with pistachios', ar: 'كنافة بالجبنة مزينة بالفستق الحلبي' },
    isPopular: true,
    isFeatured: false,
  },
  {
    id: 'baklava',
    categoryId: 'desserts',
    name: { en: 'Baklava', ar: 'بقلاوة' },
    description: {
      en: 'Delicate flaky phyllo layers filled with roasted pistachios and walnuts, lightly sweetened.',
      ar: 'رقائق بقلاوة مقرمشة محشوة بالفستق الحلبي والجوز المحمّص ومحلاة بالقطر الخفيف.',
    },
    priceCents: 450,
    image: baklavaImage,
    imageAlt: { en: 'Layered phyllo baklava with chopped pistachios', ar: 'بقلاوة بطبقات رقيقة وفستق حلبي مجروش' },
    isPopular: false,
    isFeatured: false,
  },
  {
    id: 'ashta-with-honey',
    categoryId: 'desserts',
    name: { en: 'Ashta with Honey', ar: 'قشطة بالعسل' },
    description: {
      en: 'Rich traditional clotted cream finished with pure blossom honey and crushed green pistachios.',
      ar: 'قشطة بلدية طازجة مزينة بالعسل الطبيعي الصافي والفستق الحلبي المجروش.',
    },
    priceCents: 600,
    image: ashtaWithHoneyImage,
    imageAlt: { en: 'Clotted cream with honey and crushed pistachios', ar: 'قشطة بالعسل والفستق الحلبي المجروش' },
    isPopular: false,
    isFeatured: false,
  },

  // Beverages — المشروبات
  {
    id: 'fresh-lemonade',
    categoryId: 'beverages',
    name: { en: 'Fresh Lemonade', ar: 'ليموناضة طازجة' },
    description: {
      en: 'Hand-pressed lemon juice blended chilled with fresh garden mint leaves.',
      ar: 'عصير ليمون طبيعي معصور طازجاً ومخفوق مع أوراق النعناع المنعشة.',
    },
    priceCents: 300,
    image: freshLemonadeImage,
    imageAlt: { en: 'Glass of fresh lemonade with mint', ar: 'كوب ليموناضة طازجة بالنعناع' },
    isPopular: false,
    isFeatured: false,
  },
  {
    id: 'ayran',
    categoryId: 'beverages',
    name: { en: 'Ayran', ar: 'عيران' },
    description: {
      en: 'Chilled, frothy yogurt drink lightly seasoned with sea salt and dried mint.',
      ar: 'لبن عيران بارد ورغوي متبل بلمسة خفيفة من الملح والنعناع اليابس.',
    },
    priceCents: 200,
    image: ayranImage,
    imageAlt: { en: 'Frothy chilled yogurt drink with dried mint', ar: 'لبن عيران بارد برغوة ونعناع يابس' },
    isPopular: false,
    isFeatured: false,
  },
  {
    id: 'lebanese-coffee',
    categoryId: 'beverages',
    name: { en: 'Lebanese Coffee', ar: 'قهوة لبنانية' },
    description: {
      en: 'Rich dark-roasted Arabic coffee brewed traditionally in a brass rakweh with a hint of cardamom.',
      ar: 'قهوة لبنانية محمّصة غنية محضّرة على الطريقة التقليدية مع رشة خفيفة من الهيل.',
    },
    priceCents: 200,
    image: lebaneseCoffeeImage,
    imageAlt: { en: 'Lebanese coffee in a small cup beside a brass pot', ar: 'فنجان قهوة لبنانية بجانب ركوة نحاسية' },
    isPopular: false,
    isFeatured: false,
  },
  {
    id: 'soft-drink',
    categoryId: 'beverages',
    name: { en: 'Soft Drink', ar: 'مشروب غازي' },
    description: {
      en: 'Chilled sparkling soft drink served with ice and a fresh slice of lime.',
      ar: 'مشروب غازي بارد يقدم مع الثلج وشريحة ليمون منعشة.',
    },
    priceCents: 150,
    image: softDrinkImage,
    imageAlt: { en: 'Sparkling cola over ice with a slice of lime', ar: 'مشروب كولا غازي مع ثلج وشريحة ليمون أخضر' },
    isPopular: false,
    isFeatured: false,
  },
];
