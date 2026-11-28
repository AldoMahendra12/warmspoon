/**
 * ============================================================================
 * WARMSPOON SITE CONFIGURATION
 * ============================================================================
 * Every headline, product, bundle, FAQ, policy page, and image path lives here.
 *
 * QUICK EDIT GUIDE:
 * 1) Brand & Founder Note  -> `SITE_CONFIG.founderNote` and `SITE_CONFIG.brand`
 * 2) Products & Covers     -> `SITE_CONFIG.products` (set `coverSrc` to drop in real images)
 * 3) Bundles               -> `SITE_CONFIG.bundles`
 * 4) Illustration Note     -> `SITE_CONFIG.brand.illustrationNote` (empty by default)
 */

export type PlateVariant =
  | 'noodles'
  | 'skillet'
  | 'protein'
  | 'steak'
  | 'sushi'
  | 'glass'
  | 'sweet'
  | 'spoonful';

export type MoodFilter = 'All' | 'Tonight' | 'Cozy' | 'Fresh' | 'Sweet' | 'Sippable';

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ProductGalleryItem {
  label: string;
  caption: string;
  kind: 'poster' | 'page' | 'dish';
  artKind?: 'poster' | 'page-ingredients' | 'page-steps' | 'pdf-cover' | 'dish';
  stepNums?: [string, string, string];
  /** Optional real image path (e.g. "/covers/noodle-nights-gallery-2.jpg") */
  src?: string;
}

export interface ProductFitFact {
  label: string;
  value: string;
}

export interface ProductMenuItem {
  title: string;
  meta: string;
  /** Optional real dish image path */
  src?: string;
}

export interface ProductSampleStep {
  num: string;
  title: string;
  text: string;
  /** Optional real step illustration path */
  src?: string;
}

export interface ProductItem {
  slug: string;
  title: string;
  coverLines: [string, string];
  mood: Exclude<MoodFilter, 'All'>;
  price: number;
  recipesCount: number;
  pagesCount: number;
  format: string;
  oneLiner: string;
  /** Stage / section accent tint (#f4ecd8, #fbefc4, or #e6ecf6) */
  bookTint: string;
  plateVariant: PlateVariant;
  /** Drop your real cover image path here (e.g. "/covers/noodle-nights.png") */
  coverSrc?: string;
  gallery: ProductGalleryItem[];
  fitFacts: [ProductFitFact, ProductFitFact, ProductFitFact];
  fitFootnote: string;
  ingredientNotes: string;
  equipmentNotes: string;
  about: string[];
  menu: [ProductMenuItem, ProductMenuItem, ProductMenuItem];
  recipes: string[];
  sample: {
    title: string;
    subtitle: string;
    stats: [string, string, string];
    ingredients: Array<{ name: string; amount: string }>;
    steps: [ProductSampleStep, ProductSampleStep, ProductSampleStep];
    note: string;
  };
}

export interface BundleItem {
  slug: string;
  title: string;
  price: number;
  compareAtPrice: number;
  savingsAmount: number;
  booksLabel: string;
  description: string;
  ctaLabel: string;
  productSlugs: string[];
  variant: 'trio' | 'whole';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PolicySectionItem {
  heading: string;
  body: string;
}

export interface PolicyPageData {
  documentTitle?: string;
  eyebrow: string;
  title: string;
  intro: string;
  sections: PolicySectionItem[];
  cta?: {
    label: string;
    href: string;
  };
}

export const SITE_CONFIG = {
  /** Default metadata */
  meta: {
    defaultTitle: 'Warmspoon — Little cookbooks for big appetites.',
    defaultDescription:
      'Small, beautifully illustrated PDF cookbooks. Every ingredient pictured, every step drawn out, no subscription.',
  },

  /** Brand & Footer settings (a, d) */
  brand: {
    name: 'Warmspoon',
    logoNavySrc: '/warmspoon-logo.png',
    logoCreamSrc: '/warmspoon-logo-cream.png',
    logoAlt: 'Warmspoon',
    tagline: 'Little cookbooks for big appetites.',
    copyright: '© 2026 Warmspoon',
    disclaimer: 'Digital PDFs only · No physical books',
    /**
     * (d) Optional disclosure shown after the footer bottom line when non-empty.
     * Example: 'Illustrations created with digital illustration tools and AI.'
     */
    illustrationNote: '',
  },

  /** Top announcement bar */
  announcement: {
    lead: 'Little cookbooks · Instant PDF · ',
    detailsLabel: 'No subscription',
    detailsHref: '/preview-details',
    linkLabel: 'Try six recipes free →',
    linkHref: '#free',
  },

  /** Header & mobile navigation */
  nav: {
    desktop: [
      { label: 'The shelf', href: '#shelf' },
      { label: 'Peek inside', href: '#peek' },
    ] as NavLinkItem[],
    mobile: [
      { label: 'The shelf', href: '#shelf' },
      { label: 'Peek inside', href: '#peek' },
      { label: 'Fill your shelf', href: '#bundles' },
      { label: 'Six free recipes', href: '#free' },
      { label: 'Good to know', href: '#faq' },
    ] as NavLinkItem[],
  },

  /** Hero section */
  hero: {
    eyebrow: 'ILLUSTRATED PDF COOKBOOKS',
    line1: 'Slow down.',
    line2Prefix: 'Stir something ',
    line2Mark: 'good.',
    paragraph:
      'Small, beautifully illustrated cookbooks. Every ingredient pictured, every step drawn out, so dinner feels like a recipe you have made a hundred times.',
    ctaLabel: 'Browse the shelf',
    ctaHref: '#shelf',
    ghostLabel: 'Or try six recipes free',
    ghostHref: '#free',
    marginNote: 'no subscription, ever',
    marginNoteHref: '/preview-details',
    proofItems: ['7 cookbooks', '165 recipes', 'instant PDF'],
    stickerText: 'PDF · yours to keep',
    /** Product slugs displayed in the fanned hero notebook frame (left, center, right) */
    featuredCovers: {
      left: 'forty-minute-suppers',
      center: 'noodle-nights',
      right: 'sugar-and-spoon',
    },
  },

  /** 3-column trust strip */
  trustStrip: [
    {
      id: 'download',
      title: 'Instant download',
      text: 'your PDFs land right after payment.',
    },
    {
      id: 'pictured',
      title: 'Ingredients, pictured',
      text: 'know what to grab before you start.',
    },
    {
      id: 'device',
      title: 'Phone, tablet or print',
      text: 'cook it your way.',
    },
  ],

  /** Catalog shelf */
  shelf: {
    eyebrow: 'THE SHELF',
    heading: 'Pick a mood. Pick a book.',
    moods: ['All', 'Tonight', 'Cozy', 'Fresh', 'Sweet', 'Sippable'] as MoodFilter[],
    sortLabel: 'Sort cookbooks',
    sortOptions: [
      { value: 'default', label: 'Our picks' },
      { value: 'price-asc', label: 'Price: low to high' },
      { value: 'price-desc', label: 'Price: high to low' },
    ] as const,
  },

  /** Three easy steps band */
  howItWorks: {
    eyebrow: 'HOW IT WORKS',
    heading: 'Three easy steps.',
    steps: [
      {
        num: '1',
        title: 'Pick a book',
        text: 'Browse by mood and choose the one that makes you hungry.',
      },
      {
        num: '2',
        title: 'Peek inside',
        text: 'Flip through real sample pages before you pay.',
      },
      {
        num: '3',
        title: 'Download & cook',
        text: 'Save the PDF, open it beside the stove, and stir.',
      },
    ],
  },

  /** Interactive phone peek section (#peek) */
  peekSection: {
    eyebrow: 'PEEK INSIDE',
    heading: 'See the page before you buy it.',
    paragraph:
      'Every cookbook shows real pages: pictured ingredients, numbered steps and little notes for when things go sideways. Tap through and see how it feels in your kitchen.',
    tabs: [
      { id: 'ingredients', label: 'Ingredients' },
      { id: 'steps', label: 'Steps' },
      { id: 'notes', label: 'Notes' },
    ] as const,
    ctaLabel: 'Open a sample page',
    marginNote: 'real pages, not mockups',
    sampleProductSlug: 'noodle-nights',
  },

  /** Free sampler (#free) */
  freeBook: {
    cover: {
      title: 'The Little Spoonful',
      coverLines: ['The Little', 'Spoonful'] as [string, string],
      recipesCount: 6,
      plateVariant: 'spoonful' as PlateVariant,
      /** Drop your real sampler cover path here */
      coverSrc: '/assets/aistudio/cover_3761678e.png' as string | undefined,
    },
    eyebrow: 'A FREE SPOONFUL',
    headingLine1: 'Six recipes,',
    headingLine2: 'on the house.',
    paragraph:
      'Meet The Little Spoonful: six complete recipes from across the shelf, with pictured ingredients and drawn steps. A free PDF, yours to keep.',
    emailLabel: 'Your email',
    emailPlaceholder: 'you@example.com',
    submitLabel: 'Send me the Spoonful',
    consentPrefix:
      'By signing up you will get the free cookbook plus the occasional Warmspoon recipe and offer. Unsubscribe anytime. ',
    consentLinkLabel: 'Privacy',
    consentLinkHref: '/privacy',
    marginNote: 'psst, no spam, promise',
    recipesLinkLabel: 'See what is inside',
    recipesLinkHref: '/free-cookbook',
    successHeading: 'Check your inbox!',
    successBody: 'Your Little Spoonful is on its way.',
  },

  /**
   * (a) FOUNDER NOTE
   * Replace the placeholder [your name] and paragraph with your own story.
   */
  founderNote: {
    eyebrow: 'FROM THE WARMSPOON KITCHEN',
    heading: 'A note before you cook.',
    body: 'Hi, I am [your name]. Warmspoon started with a simple wish: a recipe that does not make you scroll past three pop-ups to find the ingredients. So we made cookbooks that are small, clear and pretty, the kind you actually want to open on a Tuesday night.',
    signature: '— [your name]',
  },

  /** FAQ (7 items) */
  faq: {
    heading: 'Good to know.',
    marginNote: 'still hungry for answers? write to us',
    items: [
      {
        question: 'Is it a real book?',
        answer:
          'It is a digital cookbook: one PDF per title. Nothing is shipped, and there is no account or subscription.',
      },
      {
        question: 'How do I get my PDFs?',
        answer:
          'Right after payment you can download them from your order page. We also email a link so you can come back to them anytime.',
      },
      {
        question: 'Can I read it on my phone or print it?',
        answer:
          'Yes to both. Save the PDF to your device to cook offline, or print the whole thing or just your favorite pages.',
      },
      {
        question: 'Can I look inside first?',
        answer:
          'Absolutely. Every cookbook has a sample you can flip through, and the free Spoonful shows six whole recipes.',
      },
      {
        question: 'Are the recipes beginner friendly?',
        answer:
          'They are written for real weeknights: pictured ingredients, numbered steps and notes on what to look for. Check the time and equipment on each book page.',
      },
      {
        question: 'What is in a bundle?',
        answer:
          'A separate PDF for every book in the stack, at a lower price than buying them one by one.',
      },
      {
        question: 'I need help with my order.',
        answer:
          'Use the support link on your payment receipt, or visit the download guide.',
      },
    ] as FaqItem[],
  },

  /** Footer columns */
  footer: {
    columns: [
      {
        heading: 'Shop',
        links: [
          { label: 'The shelf', href: '#shelf' },
          { label: 'Stack & save', href: '#bundles' },
          { label: 'Peek inside', href: '#peek' },
          { label: 'Free recipes', href: '#free' },
        ],
      },
      {
        heading: 'Help',
        links: [
          { label: 'Questions', href: '#faq' },
          { label: 'Download help', href: '/help' },
          { label: 'Privacy', href: '/privacy' },
          { label: 'About the cookbooks', href: '/preview-details' },
        ],
      },
    ],
  },

  /** (c) BUNDLES */
  bundlesSection: {
    eyebrow: 'STACK & SAVE',
    heading: 'Fill your shelf.',
  },

  bundles: [
    {
      slug: 'the-weeknight-trio',
      title: 'The Weeknight Trio',
      price: 30,
      compareAtPrice: 38,
      savingsAmount: 8,
      booksLabel: '3 books',
      description: 'Noodles, quick suppers and high-protein meals.',
      ctaLabel: 'Grab the trio',
      productSlugs: ['noodle-nights', 'forty-minute-suppers', 'full-and-fueled'],
      variant: 'trio',
    },
    {
      slug: 'the-whole-shelf',
      title: 'The Whole Shelf',
      price: 52,
      compareAtPrice: 85,
      savingsAmount: 33,
      booksLabel: '7 books',
      description: 'All seven cookbooks. A recipe for every mood.',
      ctaLabel: 'Get the whole shelf',
      productSlugs: [
        'noodle-nights',
        'forty-minute-suppers',
        'full-and-fueled',
        'fire-and-butter',
        'rice-rolled-bowled',
        'blend-hour',
        'sugar-and-spoon',
      ],
      variant: 'whole',
    },
  ] as BundleItem[],

  /** (b) & (e) PRODUCT CATALOG — set `coverSrc` (and optional gallery/menu/step `src`) to use real artwork */
  products: [
    {
      slug: 'noodle-nights',
      title: 'Noodle Nights',
      coverLines: ['Noodle', 'Nights'],
      mood: 'Cozy',
      price: 12,
      recipesCount: 24,
      pagesCount: 84,
      format: 'PDF',
      oneLiner: 'Twirl-worthy bowls, from silky to saucy.',
      bookTint: '#f4ecd8',
      plateVariant: 'noodles',
      coverSrc: undefined,
      gallery: [
        { label: 'Cover', caption: 'Front cover of Noodle Nights', kind: 'poster', artKind: 'poster' },
        { label: 'Ingredients', caption: 'Pictured ingredient pantry spread', kind: 'page', artKind: 'page-ingredients' },
        { label: 'Steps 1–3', caption: 'Illustrated steps 1 to 3', kind: 'page', artKind: 'page-steps', stepNums: ['01', '02', '03'] },
        { label: 'Brown Butter', caption: 'Brown Butter Sage Noodles', kind: 'dish', artKind: 'dish' },
        { label: 'Notes page', caption: 'Kitchen rescue tips & sauce timing', kind: 'page', artKind: 'page-steps', stepNums: ['04', '05', '06'] },
      ],
      fitFacts: [
        { label: 'Time range', value: '15–35 min' },
        { label: 'Servings', value: 'Most serve 2' },
        { label: 'Equipment', value: 'Pot + wide pan' },
      ],
      fitFootnote: 'Exact times and pot sizes appear at the top of each recipe.',
      ingredientNotes:
        'Built around dry pantry shapes, fresh garlic, butter, olive oil, and canned tomatoes you can keep on hand.',
      equipmentNotes:
        'One salted water pot, one deep skillet for tossing sauce with starchy cooking water, and tongs.',
      about: [
        'Noodle Nights brings together twenty-four soothing bowls that rely on pantry basics and gentle timing rather than fussy technique.',
        'Every spread opens with illustrated ingredients so you can lay them out once and cook without rereading a wall of paragraphs.',
      ],
      menu: [
        { title: 'Brown Butter Sage Noodles', meta: '25 MIN · SERVES 2' },
        { title: 'Slow Tomato Cream Penne', meta: '30 MIN · SERVES 2' },
        { title: 'Garlic Chili Oil Noodles', meta: '15 MIN · SERVES 2' },
      ],
      recipes: [
        'Brown Butter Sage Noodles',
        'Slow Tomato Cream Penne',
        'Garlic Chili Oil Noodles',
        'Lemon Ricotta Tagliatelle',
        'Toasted Garlic Spaghetti',
        'Creamy Mushroom Udon',
        'Sesame Scallion Ramen',
        'Roasted Red Pepper Rigatoni',
        'Crispy Breadcrumb Linguine',
        'Pesto Pea Shells',
        'Miso Butter Sobas',
        'Gochujang Cream Mac',
        'Cherry Tomato Confetti Orzo',
        'Ginger Soy Chow Mein',
        'Spinach Feta Bake',
        'Lemony Tuna Bucatini',
        'Walnut Parsley Fettuccine',
        'Sweet Corn Cream Pappardelle',
        'Peanut Lime Rice Noodles',
        'Caramelized Onion Ziti',
        'Smoky Chickpea Stew Pots',
        'Basil Pesto Orecchiette',
        'Garlic Butter Clam Vermicelli',
        'Crisp Zucchini Ribbon Pasta',
      ],
      sample: {
        title: 'Brown Butter Sage Noodles',
        subtitle: 'Nutty golden butter, crisp fried sage, and pasta water whisked until glossy.',
        stats: ['25 MIN', 'SERVES 2', 'ONE PAN + POT'],
        ingredients: [
          { name: 'Ribbon noodles', amount: '200 g' },
          { name: 'Unsalted butter', amount: '4 tbsp' },
          { name: 'Fresh sage leaves', amount: '12 leaves' },
          { name: 'Garlic clove, thin sliced', amount: '2 cloves' },
          { name: 'Parmesan, finely grated', amount: '45 g' },
          { name: 'Black pepper', amount: '1/2 tsp' },
        ],
        steps: [
          {
            num: '01',
            title: 'Boil salted water',
            text: 'Cook noodles 1 minute shy of tender and scoop out a mug of starchy cooking water.',
          },
          {
            num: '02',
            title: 'Toast butter and sage',
            text: 'Melt butter over medium heat until foaming smells nutty, dropping in sage leaves until crisp.',
          },
          {
            num: '03',
            title: 'Emulsify in the pan',
            text: 'Toss noodles with butter, splashes of pasta water, and parmesan off heat until silky.',
          },
        ],
        note: 'If your butter browns faster than expected, pull the skillet off the burner immediately and splash in two tablespoons of hot pasta water to stop the toast.',
      },
    },

    {
      slug: 'forty-minute-suppers',
      title: 'Forty-Minute Suppers',
      coverLines: ['Forty-Minute', 'Suppers'],
      mood: 'Tonight',
      price: 12,
      recipesCount: 30,
      pagesCount: 100,
      format: 'PDF',
      oneLiner: 'Dinner on the table before the day runs out.',
      bookTint: '#fbefc4',
      plateVariant: 'skillet',
      coverSrc: undefined,
      gallery: [
        { label: 'Cover', caption: 'Front cover of Forty-Minute Suppers', kind: 'poster', artKind: 'poster' },
        { label: 'Ingredients', caption: 'Weeknight ingredient layout', kind: 'page', artKind: 'page-ingredients' },
        { label: 'Steps 1–3', caption: 'Step-by-step sheet-pan drawings', kind: 'page', artKind: 'page-steps', stepNums: ['01', '02', '03'] },
        { label: 'Sheet-Pan Chicken', caption: 'Honey Mustard Sheet-Pan Chicken', kind: 'dish', artKind: 'dish' },
      ],
      fitFacts: [
        { label: 'Time range', value: '20–40 min' },
        { label: 'Servings', value: '2 to 4 plates' },
        { label: 'Equipment', value: '1 skillet or tray' },
      ],
      fitFootnote: 'Designed to keep sink dishes to two pieces or fewer.',
      ingredientNotes:
        'Uses supermarket staples—boneless thighs, canned beans, quick grains, lemons, and hardy herbs.',
      equipmentNotes:
        'A rimmed half-sheet pan, a large oven-safe skillet, and one sharp chef’s knife.',
      about: [
        'Forty-Minute Suppers keeps the mental load light after a busy workday with thirty single-pan dinners.',
        'Prep steps run in real kitchen order—so rice simmers while you chop and proteins rest while greens wilt.',
      ],
      menu: [
        { title: 'Honey Mustard Sheet-Pan Chicken', meta: '35 MIN · SERVES 2' },
        { title: 'Crispy Chickpea Tacos', meta: '20 MIN · SERVES 2' },
        { title: 'One-Pan Lemon Rice & Shrimp', meta: '30 MIN · SERVES 2' },
      ],
      recipes: [
        'Honey Mustard Sheet-Pan Chicken',
        'Crispy Chickpea Tacos',
        'One-Pan Lemon Rice & Shrimp',
        'Paprika Cod & Tomatoes',
        'Skillet Sausage & White Beans',
        'Ginger Pork Lettuce Wraps',
        'Garlic Sesame Broccoli Beef',
        'Quick Coconut Red Lentils',
        'Charred Corn Bean Quesadillas',
        'Mustard Roasted Salmon',
        'Crispy Gnocchi & Peas',
        'Lemon Capers Chicken Cutlets',
        'Black Pepper Tofu Stir-Fry',
        'Smoky Rice & Chorizo Skillet',
        'Baked Pesto Tilapia',
        'Sweet Chili Baked Tofu',
        'Sheet-Pan Gnocchi & Peppers',
        'Creamy Mustard Pork Chops',
        'Tomato poached Eggs in Skillet',
        'Crisp Tortilla Soup Pot',
        'Warm Harvest Quinoa Bowl',
        'Five-Spice Peanut Noodles',
        'Green Chili Turkey Skillet',
        'Dill Yogurt Salmon Tray',
        'Speedy Spinach Dal',
        'Cumin Roasted Cauliflower Pitas',
        'Maple Soy Glazed Salmon',
        'Roasted Fennel & White Fish',
        'Herby Chicken Orzo Pot',
        'Pan-Seared Halloumi & Greens',
      ],
      sample: {
        title: 'One-Pan Lemon Rice & Shrimp',
        subtitle: 'Garlicky rice cooked straight in lemon broth and crowned with plump shrimp.',
        stats: ['30 MIN', 'SERVES 2', 'ONE SKILLET'],
        ingredients: [
          { name: 'Large raw shrimp, peeled', amount: '250 g' },
          { name: 'Long-grain rice', amount: '3/4 cup' },
          { name: 'Chicken or veg broth', amount: '1.5 cups' },
          { name: 'Lemon juice & zest', amount: '1 lemon' },
          { name: 'Garlic cloves, minced', amount: '3 cloves' },
          { name: 'Fresh dill or parsley', amount: '2 tbsp' },
        ],
        steps: [
          {
            num: '01',
            title: 'Toast garlic and rice',
            text: 'Swirl olive oil in a skillet, stir in garlic and dry rice for 1 minute until fragrant.',
          },
          {
            num: '02',
            title: 'Simmer under cover',
            text: 'Pour in hot broth and lemon zest, cover tightly, and simmer gently for 14 minutes.',
          },
          {
            num: '03',
            title: 'Steam the shrimp',
            text: 'Tuck seasoned shrimp across the top, re-cover 4 minutes until pink, and finish with herbs.',
          },
        ],
        note: 'Do not lift the lid while rice simmers—the trapped steam finishes the grains evenly without scorching.',
      },
    },

    {
      slug: 'full-and-fueled',
      title: 'Full & Fueled',
      coverLines: ['Full &', 'Fueled'],
      mood: 'Tonight',
      price: 14,
      recipesCount: 24,
      pagesCount: 88,
      format: 'PDF',
      oneLiner: 'High-protein meals that taste like a treat.',
      bookTint: '#e6ecf6',
      plateVariant: 'protein',
      coverSrc: undefined,
      gallery: [
        { label: 'Cover', caption: 'Front cover of Full & Fueled', kind: 'poster', artKind: 'poster' },
        { label: 'Ingredients', caption: 'High-protein pantry & cold fridge spread', kind: 'page', artKind: 'page-ingredients' },
        { label: 'Steps 1–3', caption: 'Quick bowl assembly illustrations', kind: 'page', artKind: 'page-steps', stepNums: ['01', '02', '03'] },
        { label: 'Chicken Bowl', caption: 'Greek Yogurt Chicken Bowls', kind: 'dish', artKind: 'dish' },
      ],
      fitFacts: [
        { label: 'Time range', value: '10–35 min' },
        { label: 'Servings', value: '1 to 2 bowls' },
        { label: 'Equipment', value: 'Skillet + bowl' },
      ],
      fitFootnote: 'Every recipe lists estimated protein grams and calorie totals.',
      ingredientNotes:
        'Greek yogurt, eggs, cottage cheese, lentils, chicken breast, tofu, and crisp produce that pack cleanly.',
      equipmentNotes:
        'Just a nonstick skillet, blender jar, and mixing bowls—no air-fryer required.',
      about: [
        'Full & Fueled skips chalky shakes and dry meal prep for twenty-four satisfying breakfasts, bowls, and snacks.',
        'Ingredient-based protein and energy estimates sit neatly at the top corner of every recipe.',
      ],
      menu: [
        { title: 'Greek Yogurt Chicken Bowls', meta: '30 MIN · SERVES 2' },
        { title: 'Egg & Feta Breakfast Wraps', meta: '15 MIN · SERVES 2' },
        { title: 'Cottage Cheese Berry Parfaits', meta: '10 MIN · SERVES 2' },
      ],
      recipes: [
        'Greek Yogurt Chicken Bowls',
        'Egg & Feta Breakfast Wraps',
        'Cottage Cheese Berry Parfaits',
        'Whipped Ricotta Toast',
        'Crispy Edamame Rice Bowls',
        'Lemon Herb Turkey Meatballs',
        'Tuna Cucumber Crunch Boats',
        'Savory Oats & Soft Eggs',
        'Smoky Lentil Feta Salad',
        'Black Bean Chicken Enchiladas',
        'Peanut Tempeh Grain Bowls',
        'Egg White Veggie Frittata',
        'Chili Lime Salmon Cubes',
        'Overnight Chia Protein Pudding',
        'Herb Roasted Chickpea Wraps',
        'Sesame Shredded Beef Bowls',
        'Garlic Shrimp Edamame Skillet',
        'Baked Tofu Peanut Salad',
        'Pesto Turkey Pita Melts',
        'Cottage Cheese Pancakes',
        'Warm Quinoa Egg Skillet',
        'Chicken Shawarma Plates',
        'Seared Scallop Bean Mash',
        'Maple Greek Yogurt Dip',
      ],
      sample: {
        title: 'Greek Yogurt Chicken Bowls',
        subtitle: 'Spiced tender chicken over crisp cucumber, warm grains, and lemony yogurt drizzle.',
        stats: ['30 MIN', 'SERVES 2', 'ONE SKILLET'],
        ingredients: [
          { name: 'Chicken tenderloins', amount: '300 g' },
          { name: 'Plain Greek yogurt', amount: '1/2 cup' },
          { name: 'Persian cucumbers', amount: '2 small' },
          { name: 'Cooked quinoa or rice', amount: '1.5 cups' },
          { name: 'Oregano & paprika', amount: '1 tsp each' },
          { name: 'Lemon wedge', amount: '2 wedges' },
        ],
        steps: [
          {
            num: '01',
            title: 'Season and sear chicken',
            text: 'Coat chicken in olive oil, oregano, paprika, and salt, then sear 4 minutes per side.',
          },
          {
            num: '02',
            title: 'Whisk the cool sauce',
            text: 'Stir Greek yogurt with lemon juice, garlic pinch, and cold water until drizzle-thin.',
          },
          {
            num: '03',
            title: 'Layer warm and cold',
            text: 'Pile warm grains, diced cucumber, sliced chicken, and generous spoonfuls of yogurt sauce.',
          },
        ],
        note: 'Rest the seared chicken on a wooden board for 3 minutes before slicing so juices stay inside.',
      },
    },

    {
      slug: 'fire-and-butter',
      title: 'Fire & Butter',
      coverLines: ['Fire &', 'Butter'],
      mood: 'Cozy',
      price: 14,
      recipesCount: 18,
      pagesCount: 72,
      format: 'PDF',
      oneLiner: 'Seared, sizzled and finished with something buttery.',
      bookTint: '#f4ecd8',
      plateVariant: 'steak',
      coverSrc: undefined,
      gallery: [
        { label: 'Cover', caption: 'Front cover of Fire & Butter', kind: 'poster', artKind: 'poster' },
        { label: 'Ingredients', caption: 'Cuts, butter, and pan aromatics', kind: 'page', artKind: 'page-ingredients' },
        { label: 'Steps 1–3', caption: 'Cast-iron searing illustrations', kind: 'page', artKind: 'page-steps', stepNums: ['01', '02', '03'] },
        { label: 'Pepper Steak', caption: 'Pepper Steak with Herb Butter', kind: 'dish', artKind: 'dish' },
      ],
      fitFacts: [
        { label: 'Time range', value: '10–45 min' },
        { label: 'Servings', value: 'Sized for 2' },
        { label: 'Equipment', value: 'Heavy pan + tongs' },
      ],
      fitFootnote: 'Includes cast-iron smoke control and rest-time cheat notes.',
      ingredientNotes:
        'Flank, sirloin, ribeye, salted cultured butter, whole peppercorns, fresh thyme, and baby potatoes.',
      equipmentNotes:
        'A heavy skillet (cast iron or stainless steel), tongs, and a butter-basting spoon.',
      about: [
        'Fire & Butter walks through golden crusts, calm heat control, and five-minute compound butters without kitchen guesswork.',
        'Sides like blistered green beans and crisp smashed potatoes are timed right alongside the main sear.',
      ],
      menu: [
        { title: 'Pepper Steak with Herb Butter', meta: '35 MIN · SERVES 2' },
        { title: 'Crisp Smashed Potatoes', meta: '45 MIN · SERVES 2' },
        { title: 'Garlic Green Beans', meta: '10 MIN · SERVES 2' },
      ],
      recipes: [
        'Pepper Steak with Herb Butter',
        'Crisp Smashed Potatoes',
        'Garlic Green Beans',
        'Cast-Iron Ribeye for Two',
        'Shallot Pan Sauce Skirt Steak',
        'Mustard Crust Pork Tenderloin',
        'Sizzling Garlic Mushrooms',
        'Charred Broccolini & Lemon',
        'Crispy Bacon Brussels Sprouts',
        'Bavette with Chimichurri',
        'Brown Butter Cauliflower Steaks',
        'Creamed Spinach Skillet',
        'Salt & Pepper Roast Potatoes',
        'Flank Steak with Corn Salad',
        'Miso Honey Glazed Carrots',
        'Steakhouse Caesar Wedge',
        'Caper Butter Pan Trout',
        'Warm Brioche Garlic Bread',
      ],
      sample: {
        title: 'Pepper Steak with Herb Butter',
        subtitle: 'Crackling peppercorn crust basted with melted garlic and thyme butter.',
        stats: ['35 MIN', 'SERVES 2', 'CAST IRON'],
        ingredients: [
          { name: 'Thick sirloin steak', amount: '2 steaks' },
          { name: 'Coarse cracked pepper', amount: '1 tbsp' },
          { name: 'Salted butter', amount: '3 tbsp' },
          { name: 'Fresh thyme sprigs', amount: '4 sprigs' },
          { name: 'Smashed garlic cloves', amount: '2 cloves' },
          { name: 'Flaky sea salt', amount: '1 tsp' },
        ],
        steps: [
          {
            num: '01',
            title: 'Pat dry and press pepper',
            text: 'Blot steaks completely dry with paper towels, season with salt, and press pepper onto both faces.',
          },
          {
            num: '02',
            title: 'Sear without poking',
            text: 'Lay steaks in a smoking-hot oiled skillet for 3 minutes before flipping once.',
          },
          {
            num: '03',
            title: 'Tilt and butter-baste',
            text: 'Drop in butter, thyme, and garlic, tilt the pan, and spoon foaming butter over the crust for 1 minute.',
          },
        ],
        note: 'Patting steaks dry before heating keeps the pan from steaming and builds a deeper crust.',
      },
    },

    {
      slug: 'rice-rolled-bowled',
      title: 'Rice, Rolled & Bowled',
      coverLines: ['Rice, Rolled', '& Bowled'],
      mood: 'Fresh',
      price: 12,
      recipesCount: 20,
      pagesCount: 76,
      format: 'PDF',
      oneLiner: 'Colorful sushi-night bowls and first little rolls.',
      bookTint: '#fbefc4',
      plateVariant: 'sushi',
      coverSrc: undefined,
      gallery: [
        { label: 'Cover', caption: 'Front cover of Rice, Rolled & Bowled', kind: 'poster', artKind: 'poster' },
        { label: 'Ingredients', caption: 'Seasoned rice & crisp fillings', kind: 'page', artKind: 'page-ingredients' },
        { label: 'Steps 1–3', caption: 'Rolling mat & bowl-building guide', kind: 'page', artKind: 'page-steps', stepNums: ['01', '02', '03'] },
        { label: 'Salmon Bowl', caption: 'Salmon Rice Bowls', kind: 'dish', artKind: 'dish' },
      ],
      fitFacts: [
        { label: 'Time range', value: '25–55 min' },
        { label: 'Servings', value: 'Makes 2' },
        { label: 'Equipment', value: 'Pot + towel or mat' },
      ],
      fitFootnote: 'No bamboo mat needed—clean kitchen towel instructions included.',
      ingredientNotes:
        'Short-grain rice, rice vinegar, nori sheets, avocado, cucumber, crisp tofu, and cooked or cured salmon.',
      equipmentNotes:
        'A lidded rice pot, a wide bowl for fanning sushi rice, and a damp knife for slicing rolls cleanly.',
      about: [
        'Rice, Rolled & Bowled breaks down sushi rice ratios and calm vegetable slicing for joyful home sushi nights.',
        'Half the book focuses on no-roll bowls and hand cones so dinner still happens fast when you want zero fuss.',
      ],
      menu: [
        { title: 'Salmon Rice Bowls', meta: '55 MIN · MAKES 2' },
        { title: 'Cucumber Avocado Rolls', meta: '50 MIN · MAKES 2' },
        { title: 'Sesame Tofu Bowls', meta: '40 MIN · SERVES 2' },
      ],
      recipes: [
        'Salmon Rice Bowls',
        'Cucumber Avocado Rolls',
        'Sesame Tofu Bowls',
        'Spicy Tuna Crispy Rice',
        'Tamago Sweet Egg Rolls',
        'Teriyaki Shiitake Hand Rolls',
        'Mango Edamame Bowls',
        'Baked Crab Sushi Bake',
        'Pickled Radish Maki',
        'Crispy Tempura Shrimp Cones',
        'Miso Eggplant Rice Bowls',
        'Avocado Scallion Onigiri',
        'Peanut Crusted Tofu Rolls',
        'Ginger Scallion Tuna Bowls',
        'Warm Teriyaki Chicken Bowls',
        'Quick Pickled Cucumbers',
        'Sesame Wakame Salad',
        'Yuzu Soy Dipping Trio',
        'Wasabi Mayo Drizzle',
        'Toasted Black Sesame Rice',
      ],
      sample: {
        title: 'Cucumber Avocado Rolls',
        subtitle: 'Fluffy vinegared rice tucked around crisp cucumber batons and creamy avocado.',
        stats: ['50 MIN', 'MAKES 2 ROLLS', 'ONE MAT'],
        ingredients: [
          { name: 'Short-grain sushi rice', amount: '1 cup' },
          { name: 'Seasoned rice vinegar', amount: '2.5 tbsp' },
          { name: 'Roasted nori sheets', amount: '2 sheets' },
          { name: 'Ripe avocado, sliced', amount: '1/2 fruit' },
          { name: 'Crisp cucumber sticks', amount: '1/2 cup' },
          { name: 'Toasted sesame seeds', amount: '1 tbsp' },
        ],
        steps: [
          {
            num: '01',
            title: 'Season warm rice',
            text: 'Fold rice vinegar gently through steamed rice with a spatula until glossy and cool to touch.',
          },
          {
            num: '02',
            title: 'Spread thinly on nori',
            text: 'Press rice evenly across two-thirds of each nori sheet with damp fingertips and scatter sesame.',
          },
          {
            num: '03',
            title: 'Tuck, roll, and wet-slice',
            text: 'Lay fillings across the center, roll firmly forward, and slice with a damp knife.',
          },
        ],
        note: 'Keep a small bowl of cool water nearby so rice never sticks to your fingers or blade.',
      },
    },

    {
      slug: 'blend-hour',
      title: 'Blend Hour',
      coverLines: ['Blend', 'Hour'],
      mood: 'Sippable',
      price: 9,
      recipesCount: 25,
      pagesCount: 60,
      format: 'PDF',
      oneLiner: 'Fruity, creamy, chocolatey glasses in five minutes.',
      bookTint: '#e6ecf6',
      plateVariant: 'glass',
      coverSrc: undefined,
      gallery: [
        { label: 'Cover', caption: 'Front cover of Blend Hour', kind: 'poster', artKind: 'poster' },
        { label: 'Ingredients', caption: 'Frozen fruit & freezer drawer guide', kind: 'page', artKind: 'page-ingredients' },
        { label: 'Steps 1–3', caption: 'Layering order for thick blends', kind: 'page', artKind: 'page-steps', stepNums: ['01', '02', '03'] },
        { label: 'Peach Cooler', caption: 'Peach Cream Cooler', kind: 'dish', artKind: 'dish' },
      ],
      fitFacts: [
        { label: 'Time range', value: '5 min' },
        { label: 'Servings', value: '1 tall glass' },
        { label: 'Equipment', value: 'Any blender' },
      ],
      fitFootnote: 'Written for single-serve portions with zero leftover sludge.',
      ingredientNotes:
        'Frozen peaches, ripe bananas, oat or dairy milk, yogurt, cocoa, nut butter, and ice cubes.',
      equipmentNotes:
        'Any standard countertop or personal bullet blender plus a wide straw or spoon.',
      about: [
        'Blend Hour gives exact ratios so every smoothie, milk shake, or iced refresher lands at the right thickness on the first spin.',
        'Flip between sunny fruit blends, chocolate afternoon pick-me-ups, and bright greens.',
      ],
      menu: [
        { title: 'Peach Cream Cooler', meta: '5 MIN · 1 GLASS' },
        { title: 'Cocoa Banana Shake', meta: '5 MIN · 1 GLASS' },
        { title: 'Green Apple Zinger', meta: '5 MIN · 1 GLASS' },
      ],
      recipes: [
        'Peach Cream Cooler',
        'Cocoa Banana Shake',
        'Green Apple Zinger',
        'Strawberry Oat Whip',
        'Mango Coconut Lassi',
        'Peanut Butter Cup Blend',
        'Blueberry Muffin Smoothie',
        'Iced Matcha Vanilla Shake',
        'Pineapple Mint Fizz',
        'Cherry Almond Silk',
        'Cold Brew Mocha Frappe',
        'Pineapple Ginger Bright',
        'Blackberry Yogurt Swirl',
        'Toasted Coconut Chiller',
        'Cinnamon Chai Frost',
        'Melon Lime Refresher',
        'Raspberry Cocoa Velvet',
        'Orange Creamsicle Cup',
        'Spinach Pear Mist',
        'Espresso Date Shake',
        'Kiwi Honey Splash',
        'Salted Caramel Banana',
        'Fig Cardamom Milk',
        'Watermelon Mint Crush',
        'Vanilla Tahini Cloud',
      ],
      sample: {
        title: 'Peach Cream Cooler',
        subtitle: 'Velvety frozen peaches spun with cold milk, vanilla yogurt, and a pinch of honey.',
        stats: ['5 MIN', '1 GLASS', 'BLENDER'],
        ingredients: [
          { name: 'Frozen sliced peaches', amount: '1 cup' },
          { name: 'Cold milk or oat milk', amount: '3/4 cup' },
          { name: 'Vanilla Greek yogurt', amount: '2 tbsp' },
          { name: 'Runny honey', amount: '1 tsp' },
          { name: 'Lemon juice squeeze', amount: '1/2 tsp' },
          { name: 'Ice cubes', amount: '3 cubes' },
        ],
        steps: [
          {
            num: '01',
            title: 'Liquid in first',
            text: 'Pour milk into the blender jar first so blades spin smoothly without trapping dry yogurt.',
          },
          {
            num: '02',
            title: 'Add yogurt and fruit',
            text: 'Spoon in yogurt, honey, lemon, frozen peaches, and ice.',
          },
          {
            num: '03',
            title: 'Spin until pale gold',
            text: 'Blend on high 35 seconds until velvety, pouring immediately into a chilled glass.',
          },
        ],
        note: 'Pouring liquid in before frozen fruit keeps cheaper blenders from jamming around the blades.',
      },
    },

    {
      slug: 'sugar-and-spoon',
      title: 'Sugar & Spoon',
      coverLines: ['Sugar &', 'Spoon'],
      mood: 'Sweet',
      price: 12,
      recipesCount: 24,
      pagesCount: 80,
      format: 'PDF',
      oneLiner: 'Small-batch bakes and spoonable treats.',
      bookTint: '#f4ecd8',
      plateVariant: 'sweet',
      coverSrc: undefined,
      gallery: [
        { label: 'Cover', caption: 'Front cover of Sugar & Spoon', kind: 'poster', artKind: 'poster' },
        { label: 'Ingredients', caption: 'One-bowl baking pantry grid', kind: 'page', artKind: 'page-ingredients' },
        { label: 'Steps 1–3', caption: 'Small-batch cookie dough steps', kind: 'page', artKind: 'page-steps', stepNums: ['01', '02', '03'] },
        { label: 'Oat Cookies', caption: 'Brown Sugar Oat Cookies', kind: 'dish', artKind: 'dish' },
      ],
      fitFacts: [
        { label: 'Time range', value: '15–50 min' },
        { label: 'Servings', value: '2 to 6 treats' },
        { label: 'Equipment', value: 'Small tray + bowl' },
      ],
      fitFootnote: 'Sized for modest ovens and Tuesday cravings—no giant sheet cakes.',
      ingredientNotes:
        'Butter, brown sugar, rolled oats, dark chocolate bars, fresh lemons, cream, and vanilla bean paste.',
      equipmentNotes:
        'A baking tray, mixing bowl, whisk, and small oven-safe ramekins or custard cups.',
      about: [
        'Sugar & Spoon keeps desserts warm, manageable, and sized so you do not end up eating tray-bakes for six straight days.',
        'Includes crisp cookies for six, two-person spoon puddings, and no-bake refrigerator cups.',
      ],
      menu: [
        { title: 'Brown Sugar Oat Cookies', meta: '50 MIN · MAKES 6' },
        { title: 'Lemon Curd Cups', meta: '25 MIN · SERVES 2' },
        { title: 'Chocolate Pot de Crème', meta: '30 MIN · SERVES 2' },
      ],
      recipes: [
        'Brown Sugar Oat Cookies',
        'Lemon Curd Cups',
        'Chocolate Pot de Crème',
        'Warm Blueberry Mug Crumble',
        'Single-Loaf Banana Bread',
        'Salted Honey Almond Bark',
        'Cinnamon Toast Skillet',
        'Two-Ramekin Apple Crisp',
        'Strawberry Shortcake Scones',
        'Maple Pecan Praline Bites',
        'Espresso Fudge Brownies (4x4)',
        'Chilled Berry Cream Cups',
        'Caramelized Banana Splits',
        'Orange Olive Oil Mini Cake',
        'Cardamom Sugar Biscotti',
        'Crispy Butter Cornflake Bars',
        'Molten Cocoa Lava Bowls',
        'Whipped Mascarpone Figs',
        'Matcha White Chocolate Cookies',
        'Peaches & Cream Toast',
        'Toasted Coconut Macaroons',
        'Gingerbread Snack Cake',
        'Peanut Butter Fork Cookies',
        'Vanilla Bean Rice Pudding',
      ],
      sample: {
        title: 'Brown Sugar Oat Cookies',
        subtitle: 'Chewy toasted-oat edges packed with dark brown sugar and flaky sea salt.',
        stats: ['50 MIN', 'MAKES 6', 'ONE BOWL'],
        ingredients: [
          { name: 'Unsalted butter, melted', amount: '5 tbsp' },
          { name: 'Packed dark brown sugar', amount: '1/2 cup' },
          { name: 'Rolled oats', amount: '1/2 cup' },
          { name: 'All-purpose flour', amount: '1/2 cup' },
          { name: 'Egg yolk', amount: '1 large' },
          { name: 'Chopped dark chocolate', amount: '60 g' },
        ],
        steps: [
          {
            num: '01',
            title: 'Whisk butter and sugar',
            text: 'Stir melted butter, dark brown sugar, vanilla, and one egg yolk until glossy and smooth.',
          },
          {
            num: '02',
            title: 'Fold oats and chocolate',
            text: 'Stir in flour, baking soda pinch, rolled oats, and chopped chocolate, then chill 15 minutes.',
          },
          {
            num: '03',
            title: 'Bake six big mounds',
            text: 'Scoop onto parchment and bake at 350°F for 11 minutes until edges brown.',
          },
        ],
        note: 'Scoop centers slightly soft out of the oven—they firm up on the warm tray while cooling.',
      },
    },
  ] as ProductItem[],

  /** Editable Policy & Editorial pages (<PolicyPage>) */
  pages: {
    previewDetails: {
      documentTitle: 'About the cookbooks',
      eyebrow: 'GOOD TO KNOW',
      title: 'About the cookbooks.',
      intro:
        'Illustrated digital cookbooks for the recipes you want to try at home. Pick one favorite or bring home the whole shelf.',
      sections: [
        {
          heading: 'What you receive',
          body: 'A downloadable PDF for each cookbook you purchase. Bundles include separate files for every included book. Read on your phone, tablet, or computer, or print your favorite pages. No physical book, special app, or subscription.',
        },
        {
          heading: 'Buying and downloading',
          body: 'After checkout, you can download your cookbooks directly from the confirmation screen and save them to your device. Keep your download links handy so you can re-download whenever needed.',
        },
        {
          heading: 'Payment questions',
          body: 'Use the support link on your payment receipt for payment or refund questions. For help opening or saving a PDF on your device, visit our [download guide](/help).',
        },
        {
          heading: 'About the recipes',
          body: 'The recipes are written clearly for everyday home kitchens, with estimated prep times, yields, and practical equipment notes at the top of each spread.',
        },
      ],
      cta: {
        label: 'Back to the shelf',
        href: '/#shelf',
      },
    } as PolicyPageData,

    privacy: {
      documentTitle: 'Privacy',
      eyebrow: 'GOOD TO KNOW',
      title: 'Privacy.',
      intro:
        'Your email belongs in your inbox, not everywhere else. Here is the short version of how Warmspoon handles your details.',
      sections: [
        {
          heading: 'Free sampler emails',
          body: 'When you ask for The Little Spoonful, we use your email address to send the sampler PDF and occasional new Warmspoon recipes or cookbook notes.',
        },
        {
          heading: 'Easy unsubscribe',
          body: 'Every note includes a single-click unsubscribe link. We never sell or share your email list.',
        },
        {
          heading: 'Orders & support',
          body: 'Payment processing is handled directly by our checkout provider, and we only keep what is needed to deliver your PDFs and answer [download help](/help) questions.',
        },
      ],
      cta: {
        label: 'Back to the shelf',
        href: '/#shelf',
      },
    } as PolicyPageData,

    help: {
      documentTitle: 'Download help',
      eyebrow: 'HOW IT WORKS',
      title: 'Download help.',
      intro:
        'Saving a Warmspoon cookbook PDF takes a few seconds on any phone, tablet, or computer.',
      sections: [
        {
          heading: 'Saving on iPhone or iPad',
          body: 'Tap your download link in Safari, choose Share, and tap Save to Files or Open in Books so your cookbook stays offline in your kitchen.',
        },
        {
          heading: 'Saving on Android or desktop',
          body: 'Tap the download link to save straight to your Downloads folder or Google Drive, then open with your favorite PDF viewer or print favorite pages.',
        },
        {
          heading: 'Need a fresh link?',
          body: 'Reply to your order receipt email with your purchase email address and we will send fresh access links right back.',
        },
      ],
      cta: {
        label: 'Back to the shelf',
        href: '/#shelf',
      },
    } as PolicyPageData,

    freeCookbook: {
      documentTitle: 'The Little Spoonful',
      eyebrow: 'A FREE SPOONFUL',
      title: 'The Little Spoonful.',
      intro:
        'Six complete recipes pulled straight from across the Warmspoon shelf—every ingredient pictured and every step drawn out.',
      sections: [
        {
          heading: 'What is tucked inside',
          body: 'Includes Brown Butter Sage Noodles, One-Pan Lemon Rice & Shrimp, Greek Yogurt Chicken Bowls, Crisp Smashed Potatoes, Peach Cream Cooler, and Brown Sugar Oat Cookies.',
        },
        {
          heading: 'Yours to keep',
          body: 'Drop your email in the free sampler box on the homepage to get the six-recipe PDF immediately with no subscription attached.',
        },
      ],
      cta: {
        label: 'Get the free sampler',
        href: '/#free',
      },
    } as PolicyPageData,
  },
};
