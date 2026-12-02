/**
 * ============================================================================
 * WARMSPOON SITE CONFIGURATION
 * ============================================================================
 * Every headline, product, bundle, FAQ, policy page, and image path lives here.
 *
 * QUICK EDIT GUIDE:
 * 1) Brand & About Note    -> `SITE_CONFIG.aboutNote` and `SITE_CONFIG.brand`
 * 2) Products & Covers     -> `SITE_CONFIG.products` (`cover` holds 1080/720/360 WebPs)
 * 3) Interior Gallery Pics -> Add `src: "/pages/..."` to `products[].gallery[1..]`
 * 4) Bundles               -> `SITE_CONFIG.bundles`
 * 5) Illustration Note     -> `SITE_CONFIG.brand.illustrationNote` (empty by default)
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

export interface ProductCover {
  src: string;
  src720: string;
  src360: string;
  width: number;
  height: number;
  alt: string;
}

export interface ProductGalleryItem {
  label: string;
  caption: string;
  kind: 'poster' | 'page' | 'dish';
  artKind?: 'poster' | 'page-ingredients' | 'page-steps' | 'pdf-cover' | 'dish';
  stepNums?: [string, string, string];
  /** Add your real interior page / dish image path here (items 2–6), e.g. "/pages/twirl-ingredients.webp" */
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

export type SamplePageEasy =
  | {
      kind: 'ingredients';
      eyebrow: string;
      title: string;
      tagline: string;
      meta: string[];
      items: Array<[string, string]>;
      notes: Array<[string, string]>;
    }
  | {
      kind: 'steps';
      eyebrow: string;
      title: string;
      steps: Array<[string, string, string]>;
      footerNote?: string;
      tip?: [string, string];
    };

export interface ProductSamplePage {
  id: string;
  tab: string;
  src: string;
  src720?: string;
  alt: string;
  easy: SamplePageEasy;
}

export interface ProductSample {
  recipeTitle: string;
  pages: ProductSamplePage[];
}

export interface ProductItem {
  slug: string;
  title: string;
  coverLines: [string, string];
  mood: Exclude<MoodFilter, 'All'>;
  accentColor: string;
  price: number;
  recipesCount: number;
  pagesCount: number;
  format: string;
  oneLiner: string;
  /** Stage / section accent tint (#f4ecd8, #fbefc4, or #e6ecf6) */
  bookTint: string;
  plateVariant: PlateVariant;
  /** Responsive cover images rendered by <CoverImage> */
  cover?: ProductCover;
  /** Optional fallback single cover image path */
  coverSrc?: string;
  gallery: ProductGalleryItem[];
  fitFacts: [ProductFitFact, ProductFitFact, ProductFitFact];
  fitFootnote: string;
  ingredientNotes: string;
  equipmentNotes: string;
  about: string[];
  menu: [ProductMenuItem, ProductMenuItem, ProductMenuItem];
  recipes: string[];
  /** New visual sample modal pages (only set on featured sample cookbooks) */
  sample?: ProductSample;
  /** Inline sample steps/ingredients used by product detail pages and legacy preview modal */
  legacySample: {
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
  ogImage?: string;
  eyebrow: string;
  title: string;
  intro: string;
  recipes?: string[];
  sections: PolicySectionItem[];
  cta?: {
    label: string;
    href: string;
  };
}

export const SITE_CONFIG = {
  /** Dev-only flag: set true to preview unfilled ArtPlaceholder cards & gallery items */
  showPlaceholders: false,

  /** Set to true only after connecting an email service on the server */
  subscribeEnabled: false,

  /** Default metadata */
  meta: {
    defaultTitle: 'Warmspoon — Little cookbooks for big appetites.',
    defaultDescription:
      'Small, beautifully illustrated PDF cookbooks. Every ingredient pictured, every step drawn out, no subscription.',
  },

  /** Brand & Footer settings */
  brand: {
    name: 'Warmspoon',
    logoNavySrc: '/warmspoon-logo.png',
    logoCreamSrc: '/warmspoon-logo-cream.png',
    logoAlt: 'Warmspoon',
    tagline: 'Little cookbooks for big appetites.',
    copyright: '© 2026 Warmspoon',
    disclaimer: 'Digital PDFs only · No physical books',
    illustrationNote: '',
  },

  /** Top announcement bar */
  announcement: {
    lead: 'Little cookbooks · Instant PDF · ',
    detailsLabel: 'No subscription',
    detailsHref: '/preview-details',
    linkLabel: 'Try five recipes free →',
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
      { label: 'Five free recipes', href: '#free' },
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
    ghostLabel: 'Or try five recipes free',
    ghostHref: '#free',
    marginNote: 'no subscription, ever',
    marginNoteHref: '/preview-details',
    proofItems: ['7 cookbooks', '165 recipes', 'instant PDF'],
    stickerText: 'PDF · yours to keep',
    /** Product slugs displayed in the fanned hero frame (left, center, right) */
    featuredCovers: {
      left: 'blend-and-bloom',
      center: 'twirl-and-spoon',
      right: 'sweet-spoonfuls',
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
      'Every cookbook shows real pages: pictured ingredients, numbered steps and little notes for when things go sideways. Open a sample page and see how it feels in your kitchen.',
    ctaLabel: 'Open a sample page',
    marginNote: 'real pages, not mockups',
    productSlug: 'weeknight-warmers',
  },

  /** Free sampler (#free) */
  freeBook: {
    pdf: {
      href: '/downloads/pull-up-a-chair.pdf',
      filename: 'Pull up a chair - Warmspoon.pdf',
    },
    cover: {
      slug: 'pull-up-a-chair',
      title: 'Pull Up a Chair',
      coverLines: ['Pull Up', 'a Chair'] as [string, string],
      recipesCount: 5,
      plateVariant: 'spoonful' as PlateVariant,
      cover: {
        src: '/covers/pull-up-a-chair.webp',
        src720: '/covers/pull-up-a-chair-720.webp',
        src360: '/covers/pull-up-a-chair-360.webp',
        width: 1080,
        height: 1350,
        alt: 'Pull Up a Chair, a free illustrated cookbook by Warmspoon',
      } as ProductCover,
      coverSrc: '/covers/pull-up-a-chair-360.webp' as string | undefined,
    },
    eyebrow: 'A FREE SPOONFUL',
    headingLine1: 'Five recipes,',
    headingLine2: 'on the house.',
    paragraph:
      'Meet Pull Up a Chair: five complete recipes from across the shelf, with pictured ingredients and drawn steps. A free PDF, yours to keep.',
    emailLabel: 'Your email',
    emailPlaceholder: 'you@example.com',
    submitLabel: 'Get my free cookbook',
    submittingLabel: 'Getting your cookbook…',
    consentSubscribePrefix:
      "By downloading you'll also get the occasional Warmspoon recipe and offer. Unsubscribe anytime. ",
    consentInstantPrefix: 'Your download starts right away. No account needed. ',
    consentLinkLabel: 'Privacy',
    consentLinkHref: '/privacy',
    marginNote: 'psst, no spam, promise',
    recipesLinkLabel: 'See what is inside',
    recipesLinkHref: '/free-cookbook',
    successHeading: 'Your cookbook is ready!',
    successBody:
      "Your download should start automatically. If it doesn't, use the button below.",
    fallbackCtaLabel: 'Download Pull Up a Chair (PDF)',
    iphoneNote:
      'On iPhone the PDF may open in your browser. Tap Share, then Save to Files.',
    resetLabel: 'Use a different email',
    recipes: [
      'Garlic Chili Spaghetti',
      'Chicken Pita with Garlic Yogurt',
      'Mango Sunrise Smoothie',
      'Sausage & Pepper Sheet-Pan Bake',
      'Chocolate Chunk Cookies',
    ],
  },

  /** Brand intro note */
  aboutNote: {
    eyebrow: 'ABOUT WARMSPOON',
    titleLines: ['Small books for', 'big appetites.'] as [string, string],
    paragraphs: [
      'Warmspoon makes small, illustrated PDF cookbooks for anyone who just wants to cook something good tonight. Every recipe shows its ingredients in pictures and its steps in drawings, so you can follow along without scrolling, squinting or guessing.',
      'Pick a book, save the PDF, and cook it your way: on your phone beside the stove, on a tablet, or printed and splattered. No account, no subscription, no pop-ups standing between you and dinner.',
    ],
    chips: ['Pictured ingredients', 'Drawn-out steps', 'PDFs to keep'],
    signoff: 'Happy cooking!',
    signoffBrand: 'the Warmspoon kitchen',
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
        question: 'How do I get the free cookbook?',
        answer:
          'Enter your email and the PDF downloads right away. Save it to your device so you can cook offline.',
      },
      {
        question: 'How do I get my PDFs?',
        answer:
          'Right after payment you can download them directly from your order page and save them to your device anytime.',
      },
      {
        question: 'Can I read it on my phone or print it?',
        answer:
          'Yes to both. Save the PDF to your device to cook offline, or print the whole thing or just your favorite pages.',
      },
      {
        question: 'Can I look inside first?',
        answer:
          'Absolutely. Every cookbook has a sample you can flip through, and Pull Up a Chair gives you five full recipes for free.',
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

  /** Stack & Save bundles */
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
      description: 'Pastas, sheet-pan suppers and high-protein meals.',
      ctaLabel: 'Grab the trio',
      productSlugs: ['twirl-and-spoon', 'weeknight-warmers', 'strong-and-simple'],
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
        'twirl-and-spoon',
        'weeknight-warmers',
        'strong-and-simple',
        'steak-for-two',
        'rolled-up',
        'blend-and-bloom',
        'sweet-spoonfuls',
      ],
      variant: 'whole',
    },
  ] as BundleItem[],

  /** Product catalog (default "Our picks" order = exact 7 books) */
  products: [
    {
      slug: 'twirl-and-spoon',
      title: 'Twirl & Spoon',
      coverLines: ['Twirl &', 'Spoon'],
      mood: 'Cozy',
      accentColor: '#c8402f',
      price: 12,
      recipesCount: 24,
      pagesCount: 84,
      format: 'PDF',
      oneLiner: 'Saucy spaghetti, creamy skillets and every twirl in between.',
      bookTint: '#f4ecd8',
      plateVariant: 'noodles',
      cover: {
        src: '/covers/twirl-and-spoon.webp',
        src720: '/covers/twirl-and-spoon-720.webp',
        src360: '/covers/twirl-and-spoon-360.webp',
        width: 1080,
        height: 1350,
        alt: 'Twirl & Spoon illustrated cookbook cover by Warmspoon',
      },
      coverSrc: '/covers/twirl-and-spoon-360.webp',
      gallery: [
        { label: 'Cover', caption: 'Front cover of Twirl & Spoon', kind: 'poster', artKind: 'poster' },
        { label: 'Ingredients', caption: 'Pictured ingredient pantry spread', kind: 'page', artKind: 'page-ingredients' },
        { label: 'Steps 1–3', caption: 'Illustrated steps 1 to 3', kind: 'page', artKind: 'page-steps', stepNums: ['01', '02', '03'] },
        { label: 'Tomato Basil', caption: 'Slow Tomato Basil Spaghetti', kind: 'dish', artKind: 'dish' },
        { label: 'Notes page', caption: 'Kitchen rescue tips & sauce timing', kind: 'page', artKind: 'page-steps', stepNums: ['04', '05', '06'] },
      ],
      fitFacts: [
        { label: 'Time range', value: '15–35 min' },
        { label: 'Servings', value: 'Most serve 2' },
        { label: 'Equipment', value: 'Pot + wide pan' },
      ],
      fitFootnote: 'Exact times and pot sizes appear at the top of each recipe.',
      ingredientNotes:
        'Built around dry pasta shapes, ripe tomatoes, fresh basil, garlic, mushrooms, and parmesan you can keep on hand.',
      equipmentNotes:
        'One salted water pot, one wide skillet for tossing sauce with starchy cooking water, and tongs.',
      about: [
        'Twirl & Spoon brings together twenty-four soothing bowls that rely on pantry basics and gentle timing rather than fussy technique.',
        'Every spread opens with illustrated ingredients so you can lay them out once and cook without rereading a wall of paragraphs.',
      ],
      menu: [
        { title: 'Slow Tomato Basil Spaghetti', meta: '30 MIN · SERVES 2' },
        { title: 'Creamy Mushroom Penne', meta: '30 MIN · SERVES 2' },
        { title: 'Garlic Chili Oil Noodles', meta: '15 MIN · SERVES 2' },
      ],
      recipes: [
        'Slow Tomato Basil Spaghetti',
        'Creamy Mushroom Penne',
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
      legacySample: {
        title: 'Slow Tomato Basil Spaghetti',
        subtitle: 'Jammy crushed tomatoes, sweet simmered garlic, torn basil, and glossy pasta water.',
        stats: ['30 MIN', 'SERVES 2', 'ONE PAN + POT'],
        ingredients: [
          { name: 'Spaghetti', amount: '200 g' },
          { name: 'Crushed pantry tomatoes', amount: '1 can (400 g)' },
          { name: 'Fresh basil leaves', amount: '1 generous handful' },
          { name: 'Garlic cloves, thinly sliced', amount: '3 cloves' },
          { name: 'Unsalted butter', amount: '2 tbsp' },
          { name: 'Parmesan, finely grated', amount: '40 g' },
        ],
        steps: [
          {
            num: '01',
            title: 'Simmer garlic in tomatoes',
            text: 'Warm olive oil and butter in a wide skillet, soften garlic gently, and simmer crushed tomatoes 12 minutes.',
          },
          {
            num: '02',
            title: 'Boil salted pasta water',
            text: 'Cook spaghetti 1 minute shy of al dente and scoop out a mug of starchy cooking water before draining.',
          },
          {
            num: '03',
            title: 'Twirl and glaze off heat',
            text: 'Toss pasta straight into the tomato skillet with torn basil, pasta water, and parmesan until silky.',
          },
        ],
        note: 'If the sauce reduces thicker than you want before the spaghetti finishes, loosen it immediately with two tablespoons of warm pasta water.',
      },
    },

    {
      slug: 'weeknight-warmers',
      title: 'Weeknight Warmers',
      coverLines: ['Weeknight', 'Warmers'],
      mood: 'Tonight',
      accentColor: '#c98a1b',
      price: 12,
      recipesCount: 30,
      pagesCount: 100,
      format: 'PDF',
      oneLiner: 'Sheet-pan suppers and cozy one-bowl dinners for busy evenings.',
      bookTint: '#fbefc4',
      plateVariant: 'skillet',
      cover: {
        src: '/covers/weeknight-warmers.webp',
        src720: '/covers/weeknight-warmers-720.webp',
        src360: '/covers/weeknight-warmers-360.webp',
        width: 1080,
        height: 1350,
        alt: 'Weeknight Warmers illustrated cookbook cover by Warmspoon',
      },
      coverSrc: '/covers/weeknight-warmers-360.webp',
      gallery: [
        { label: 'Cover', caption: 'Front cover of Weeknight Warmers', kind: 'poster', artKind: 'poster' },
        { label: 'Ingredients', caption: 'Weeknight ingredient layout', kind: 'page', artKind: 'page-ingredients' },
        { label: 'Steps 1–3', caption: 'Step-by-step sheet-pan drawings', kind: 'page', artKind: 'page-steps', stepNums: ['01', '02', '03'] },
        { label: 'Sheet-Pan Bake', caption: 'Sausage & Pepper Sheet-Pan Bake', kind: 'dish', artKind: 'dish' },
      ],
      fitFacts: [
        { label: 'Time range', value: '20–40 min' },
        { label: 'Servings', value: '2 to 4 plates' },
        { label: 'Equipment', value: '1 skillet or tray' },
      ],
      fitFootnote: 'Designed to keep sink dishes to two pieces or fewer.',
      ingredientNotes:
        'Uses supermarket staples—smoked sausage, bell peppers, boneless chicken thighs, rice, greens, and pantry mustard.',
      equipmentNotes:
        'A rimmed half-sheet pan, a large oven-safe skillet, and one sharp chef’s knife.',
      about: [
        'Weeknight Warmers keeps the mental load light after a busy workday with thirty sheet-pan suppers and cozy one-bowl dinners.',
        'Prep steps run in real kitchen order—so pans roast while rice steams and glazes thicken while vegetables rest.',
      ],
      menu: [
        { title: 'Sausage & Pepper Sheet-Pan Bake', meta: '40 MIN · SERVES 2' },
        { title: 'Veggie Fried Rice', meta: '20 MIN · SERVES 2' },
        { title: 'Honey Mustard Chicken Tray Bake', meta: '35 MIN · SERVES 2' },
      ],
      recipes: [
        'Sausage & Pepper Sheet-Pan Bake',
        'Veggie Fried Rice',
        'Honey Mustard Chicken Tray Bake',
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
        'Tomato Poached Eggs in Skillet',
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
        recipeTitle: 'Sheet-Pan Sausage & Peppers',
        pages: [
          {
            id: 'ingredients',
            tab: 'Ingredients',
            src: '/assets/aistudio/sample-ingredients_707e4bc8.webp',
            alt: 'Ingredients page of Sheet-Pan Sausage & Peppers, from Weeknight Warmers',
            easy: {
              kind: 'ingredients',
              eyebrow: '02 / One tray, done',
              title: 'Sheet-Pan Sausage & Peppers',
              tagline: 'One tray. Big flavor. Almost no dishes.',
              meta: ['Serves 2', '~670 kcal / serving', '35 min total'],
              items: [
                ['Italian sausage links, raw', '3 links, 10 oz (280 g)'],
                ['Bell peppers, red and yellow', '2 medium, 10 oz (300 g)'],
                ['Red onion', '1 medium, 5 oz (150 g)'],
                ['Garlic, peeled', '4 whole cloves'],
                ['Olive oil, divided', '1 1/2 tbsp (22 ml)'],
                ['Dried Italian seasoning', '1 tsp'],
                ['Balsamic vinegar', '1 tbsp (15 ml)'],
                ['Parsley, chopped', '2 tbsp'],
                ['Fine salt & black pepper', '1/4 tsp, then to taste'],
              ],
              notes: [
                [
                  "You'll use",
                  'Large rimmed sheet pan, parchment, tongs, thermometer, clean plate',
                ],
                [
                  'Allergens',
                  'No major allergens in listed ingredients; check the sausage label, as some contain wheat, milk or soy',
                ],
                ['Nutrition', 'Calories are estimated per serving.'],
              ],
            },
          },
          {
            id: 'steps-1',
            tab: 'Steps 1–3',
            src: '/assets/aistudio/sample-steps-1_3a3cab03.webp',
            alt: 'Steps 1 to 3 of Sheet-Pan Sausage & Peppers, from Weeknight Warmers',
            easy: {
              kind: 'steps',
              eyebrow: "02 / Let's cook / 1 of 2",
              title: 'Sheet-Pan Sausage & Peppers',
              steps: [
                [
                  '1',
                  'Heat the oven',
                  'Heat the oven to 425°F (220°C). Line a large rimmed sheet pan with parchment rated for that temperature. Cut the peppers into 1-inch (2.5 cm) strips and the onion into wedges.',
                ],
                [
                  '2',
                  'Season the vegetables',
                  'Toss the peppers, onion and whole garlic on the pan with 1 tbsp oil, the Italian seasoning, the salt and a few grinds of pepper. Spread into one layer, leaving gaps for the sausage.',
                ],
                [
                  '3',
                  'Add the sausage',
                  'Rub the sausages with the remaining 1/2 tbsp oil and nestle them between the vegetables. Wash your hands and anything that touched the raw sausage.',
                ],
              ],
              footerNote: 'Keep going: steps 4–6 next.',
            },
          },
          {
            id: 'steps-2',
            tab: 'Steps 4–6',
            src: '/assets/aistudio/sample-steps-2_93bf7e5b.webp',
            alt: 'Steps 4 to 6 of Sheet-Pan Sausage & Peppers, from Weeknight Warmers',
            easy: {
              kind: 'steps',
              eyebrow: "02 / Let's cook / 2 of 2",
              title: 'Sheet-Pan Sausage & Peppers',
              steps: [
                [
                  '4',
                  'Roast until ready',
                  'Roast for 22 to 28 minutes, turning the sausages and stirring the vegetables halfway through. Check the thickest part of each sausage with a clean thermometer: pork must reach 160°F (71°C), chicken or turkey 165°F (74°C). Keep roasting if needed.',
                ],
                [
                  '5',
                  'Finish with balsamic',
                  'Move the sausages to a clean plate and rest for 3 minutes. Drizzle the balsamic over the hot vegetables and toss, scraping up any browned bits from the pan.',
                ],
                [
                  '6',
                  'Serve',
                  'Slice the sausages on the diagonal. Divide the vegetables and sausage between two plates, spoon over the pan juices and sprinkle with parsley.',
                ],
              ],
              tip: [
                'A warm tip',
                'Crowded vegetables steam instead of roast. Use your largest sheet pan and keep everything in a single layer with a little space between.',
              ],
            },
          },
        ],
      },
      legacySample: {
        title: 'Sausage & Pepper Sheet-Pan Bake',
        subtitle: 'Blistered bell peppers, crisp sliced potatoes, and juicy sausages roasted together on one pan.',
        stats: ['40 MIN', 'SERVES 2', 'ONE SHEET PAN'],
        ingredients: [
          { name: 'Pork or chicken sausages', amount: '4 links' },
          { name: 'Bell peppers, thick strips', amount: '2 large' },
          { name: 'Baby potatoes, halved', amount: '350 g' },
          { name: 'Red onion wedges', amount: '1 medium' },
          { name: 'Olive oil & smoked paprika', amount: '2 tbsp + 1 tsp' },
          { name: 'Fresh parsley & lemon', amount: 'To finish' },
        ],
        steps: [
          {
            num: '01',
            title: 'Start potatoes hot',
            text: 'Toss halved potatoes with olive oil, salt, and paprika cut-side down on a preheated sheet pan for 15 minutes.',
          },
          {
            num: '02',
            title: 'Add sausages and peppers',
            text: 'Scatter onions, peppers, and sausages across the pan and roast 20 minutes until deeply caramelized.',
          },
          {
            num: '03',
            title: 'Brighten at the table',
            text: 'Squeeze fresh lemon over the hot tray and finish with chopped parsley.',
          },
        ],
        note: 'Laying potatoes cut-side down against a hot tray builds crisp golden crusts without needing to flip.',
      },
    },

    {
      slug: 'strong-and-simple',
      title: 'Strong & Simple',
      coverLines: ['Strong &', 'Simple'],
      mood: 'Tonight',
      accentColor: '#9b2f5f',
      price: 14,
      recipesCount: 24,
      pagesCount: 88,
      format: 'PDF',
      oneLiner: 'High-protein breakfasts, wraps and bowls that taste like a treat.',
      bookTint: '#e6ecf6',
      plateVariant: 'protein',
      cover: {
        src: '/covers/strong-and-simple.webp',
        src720: '/covers/strong-and-simple-720.webp',
        src360: '/covers/strong-and-simple-360.webp',
        width: 1080,
        height: 1350,
        alt: 'Strong & Simple illustrated cookbook cover by Warmspoon',
      },
      coverSrc: '/covers/strong-and-simple-360.webp',
      gallery: [
        { label: 'Cover', caption: 'Front cover of Strong & Simple', kind: 'poster', artKind: 'poster' },
        { label: 'Ingredients', caption: 'High-protein pantry & cold fridge spread', kind: 'page', artKind: 'page-ingredients' },
        { label: 'Steps 1–3', caption: 'Wrap & bowl assembly illustrations', kind: 'page', artKind: 'page-steps', stepNums: ['01', '02', '03'] },
        { label: 'Chicken Pita', caption: 'Chicken Pita with Garlic Yogurt', kind: 'dish', artKind: 'dish' },
      ],
      fitFacts: [
        { label: 'Time range', value: '5–30 min' },
        { label: 'Servings', value: '1 to 2 plates' },
        { label: 'Equipment', value: 'Skillet + bowl' },
      ],
      fitFootnote: 'Every recipe lists estimated protein grams and calorie totals.',
      ingredientNotes:
        'Greek yogurt, oats, peanut butter, chicken tenderloins, warm pitas, berries, and crisp cucumbers.',
      equipmentNotes:
        'Just a nonstick skillet, jars for oats, and mixing bowls—no specialty appliances needed.',
      about: [
        'Strong & Simple skips chalky shakes and dry meal prep for twenty-four high-protein breakfasts, wraps, and bowls.',
        'Ingredient-based protein and energy estimates sit neatly at the top corner of every recipe.',
      ],
      menu: [
        { title: 'Peanut Butter Banana Overnight Oats', meta: '10 MIN · SERVES 1' },
        { title: 'Chicken Pita with Garlic Yogurt', meta: '25 MIN · SERVES 2' },
        { title: 'Raspberry Yogurt Bowls', meta: '5 MIN · SERVES 2' },
      ],
      recipes: [
        'Peanut Butter Banana Overnight Oats',
        'Chicken Pita with Garlic Yogurt',
        'Raspberry Yogurt Bowls',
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
      legacySample: {
        title: 'Chicken Pita with Garlic Yogurt',
        subtitle: 'Warm charred pitas folded around spiced tender chicken, cool cucumber, and garlicky yogurt.',
        stats: ['25 MIN', 'SERVES 2', 'ONE SKILLET'],
        ingredients: [
          { name: 'Chicken tenderloins', amount: '300 g' },
          { name: 'Plain Greek yogurt', amount: '1/2 cup' },
          { name: 'Warm pocket pitas', amount: '2 rounds' },
          { name: 'Persian cucumbers', amount: '2 small' },
          { name: 'Oregano & paprika', amount: '1 tsp each' },
          { name: 'Grated garlic & lemon', amount: '1 clove + 1 wedge' },
        ],
        steps: [
          {
            num: '01',
            title: 'Season and sear chicken',
            text: 'Coat chicken in olive oil, oregano, paprika, and salt, then sear 4 minutes per side until golden.',
          },
          {
            num: '02',
            title: 'Whisk garlic yogurt sauce',
            text: 'Stir Greek yogurt with grated garlic, lemon juice, and cold water until spoonable.',
          },
          {
            num: '03',
            title: 'Tuck into warm pitas',
            text: 'Warm pitas briefly in the skillet, slice chicken, and pack with diced cucumbers and sauce.',
          },
        ],
        note: 'Rest seared chicken on a wooden board for 3 minutes before slicing so juices stay inside.',
      },
    },

    {
      slug: 'steak-for-two',
      title: 'Steak for Two',
      coverLines: ['Steak for', 'Two'],
      mood: 'Cozy',
      accentColor: '#8d1f3f',
      price: 14,
      recipesCount: 18,
      pagesCount: 72,
      format: 'PDF',
      oneLiner: 'A skillet-seared steak night, with every side sorted.',
      bookTint: '#f4ecd8',
      plateVariant: 'steak',
      cover: {
        src: '/covers/steak-for-two.webp',
        src720: '/covers/steak-for-two-720.webp',
        src360: '/covers/steak-for-two-360.webp',
        width: 1080,
        height: 1350,
        alt: 'Steak for Two illustrated cookbook cover by Warmspoon',
      },
      coverSrc: '/covers/steak-for-two-360.webp',
      gallery: [
        { label: 'Cover', caption: 'Front cover of Steak for Two', kind: 'poster', artKind: 'poster' },
        { label: 'Ingredients', caption: 'Cuts, butter, and pan aromatics', kind: 'page', artKind: 'page-ingredients' },
        { label: 'Steps 1–3', caption: 'Cast-iron searing illustrations', kind: 'page', artKind: 'page-steps', stepNums: ['01', '02', '03'] },
        { label: 'Herb Steak', caption: 'Garlic Herb Butter Steak', kind: 'dish', artKind: 'dish' },
      ],
      fitFacts: [
        { label: 'Time range', value: '10–45 min' },
        { label: 'Servings', value: 'Sized for 2' },
        { label: 'Equipment', value: 'Heavy pan + tongs' },
      ],
      fitFootnote: 'Includes cast-iron smoke control and rest-time cheat notes.',
      ingredientNotes:
        'Sirloin, ribeye, flank cuts, salted butter, cracked peppercorns, fresh thyme, garlic cloves, and baby potatoes.',
      equipmentNotes:
        'A heavy skillet (cast iron or stainless steel), tongs, and a butter-basting spoon.',
      about: [
        'Steak for Two walks through golden crusts, calm heat control, and five-minute compound butters without kitchen guesswork.',
        'Sides like crispy smashed potatoes and pepper pan sauce are timed right alongside the main sear.',
      ],
      menu: [
        { title: 'Garlic Herb Butter Steak', meta: '35 MIN · SERVES 2' },
        { title: 'Crispy Smashed Potatoes', meta: '45 MIN · SERVES 2' },
        { title: 'Pepper Pan Sauce', meta: '10 MIN · SERVES 2' },
      ],
      recipes: [
        'Garlic Herb Butter Steak',
        'Crispy Smashed Potatoes',
        'Pepper Pan Sauce',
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
      legacySample: {
        title: 'Garlic Herb Butter Steak',
        subtitle: 'Crackling salted crust basted with foaming thyme and smashed garlic butter.',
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
            title: 'Pat dry and season well',
            text: 'Blot steaks completely dry with paper towels, season with salt, and press pepper onto both faces.',
          },
          {
            num: '02',
            title: 'Sear without poking',
            text: 'Lay steaks in a hot oiled skillet for 3 minutes before flipping once.',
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
      slug: 'rolled-up',
      title: 'Rolled Up',
      coverLines: ['Rolled', 'Up'],
      mood: 'Fresh',
      accentColor: '#2f5fa8',
      price: 12,
      recipesCount: 20,
      pagesCount: 76,
      format: 'PDF',
      oneLiner: 'Sushi-night bowls and first little rolls, made easy.',
      bookTint: '#fbefc4',
      plateVariant: 'sushi',
      cover: {
        src: '/covers/rolled-up.webp',
        src720: '/covers/rolled-up-720.webp',
        src360: '/covers/rolled-up-360.webp',
        width: 1080,
        height: 1350,
        alt: 'Rolled Up illustrated cookbook cover by Warmspoon',
      },
      coverSrc: '/covers/rolled-up-360.webp',
      gallery: [
        { label: 'Cover', caption: 'Front cover of Rolled Up', kind: 'poster', artKind: 'poster' },
        { label: 'Ingredients', caption: 'Seasoned rice & crisp fillings', kind: 'page', artKind: 'page-ingredients' },
        { label: 'Steps 1–3', caption: 'Rolling mat & bowl-building guide', kind: 'page', artKind: 'page-steps', stepNums: ['01', '02', '03'] },
        { label: 'Teriyaki Bowl', caption: 'Teriyaki Chicken Rice Bowls', kind: 'dish', artKind: 'dish' },
      ],
      fitFacts: [
        { label: 'Time range', value: '5–50 min' },
        { label: 'Servings', value: 'Makes 2' },
        { label: 'Equipment', value: 'Pot + towel or mat' },
      ],
      fitFootnote: 'No bamboo mat needed—clean kitchen towel instructions included.',
      ingredientNotes:
        'Short-grain rice, rice vinegar, nori sheets, avocado, cucumber, glazed chicken, and toasted sesame.',
      equipmentNotes:
        'A lidded rice pot, a wide bowl for fanning sushi rice, and a damp knife for slicing rolls cleanly.',
      about: [
        'Rolled Up breaks down sushi rice ratios and calm vegetable slicing for joyful home sushi nights.',
        'Includes both easy first rolls and no-roll rice bowls when you want dinner on the table faster.',
      ],
      menu: [
        { title: 'Teriyaki Chicken Rice Bowls', meta: '45 MIN · SERVES 2' },
        { title: 'Cucumber Avocado Rolls', meta: '50 MIN · MAKES 2 ROLLS' },
        { title: 'Sesame Soy Dipping Sauce', meta: '5 MIN · SERVES 2' },
      ],
      recipes: [
        'Teriyaki Chicken Rice Bowls',
        'Cucumber Avocado Rolls',
        'Sesame Soy Dipping Sauce',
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
        'Salmon Sushi Bowls',
        'Quick Pickled Cucumbers',
        'Sesame Wakame Salad',
        'Yuzu Soy Dipping Trio',
        'Wasabi Mayo Drizzle',
        'Toasted Black Sesame Rice',
      ],
      legacySample: {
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
      slug: 'blend-and-bloom',
      title: 'Blend & Bloom',
      coverLines: ['Blend &', 'Bloom'],
      mood: 'Sippable',
      accentColor: '#7a3f9d',
      price: 9,
      recipesCount: 25,
      pagesCount: 60,
      format: 'PDF',
      oneLiner: 'Fruity, creamy smoothies in five minutes flat.',
      bookTint: '#e6ecf6',
      plateVariant: 'glass',
      cover: {
        src: '/covers/blend-and-bloom.webp',
        src720: '/covers/blend-and-bloom-720.webp',
        src360: '/covers/blend-and-bloom-360.webp',
        width: 1080,
        height: 1350,
        alt: 'Blend & Bloom illustrated cookbook cover by Warmspoon',
      },
      coverSrc: '/covers/blend-and-bloom-360.webp',
      gallery: [
        { label: 'Cover', caption: 'Front cover of Blend & Bloom', kind: 'poster', artKind: 'poster' },
        { label: 'Ingredients', caption: 'Frozen fruit & freezer drawer guide', kind: 'page', artKind: 'page-ingredients' },
        { label: 'Steps 1–3', caption: 'Layering order for thick blends', kind: 'page', artKind: 'page-steps', stepNums: ['01', '02', '03'] },
        { label: 'Mango Sunrise', caption: 'Mango Sunrise', kind: 'dish', artKind: 'dish' },
      ],
      fitFacts: [
        { label: 'Time range', value: '5 min' },
        { label: 'Servings', value: '1 tall glass' },
        { label: 'Equipment', value: 'Any blender' },
      ],
      fitFootnote: 'Written for single-serve portions with zero leftover sludge.',
      ingredientNotes:
        'Frozen mango, wild blueberries, strawberries, lime, oat or dairy milk, yogurt, honey, and ice cubes.',
      equipmentNotes:
        'Any standard countertop or personal bullet blender plus a tall glass and wide straw.',
      about: [
        'Blend & Bloom gives exact ratios so every smoothie, cooler, or creamy fruit glass lands at the right thickness on the first spin.',
        'Flip between golden mango blends, berry swirls, and bright afternoon coolers.',
      ],
      menu: [
        { title: 'Mango Sunrise', meta: '5 MIN · 1 GLASS' },
        { title: 'Blueberry Cloud', meta: '5 MIN · 1 GLASS' },
        { title: 'Strawberry Lime Cooler', meta: '5 MIN · 1 GLASS' },
      ],
      recipes: [
        'Mango Sunrise',
        'Blueberry Cloud',
        'Strawberry Lime Cooler',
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
      legacySample: {
        title: 'Mango Sunrise',
        subtitle: 'Velvety frozen mango spun with cold milk, vanilla yogurt, mint, and a squeeze of lime.',
        stats: ['5 MIN', '1 GLASS', 'BLENDER'],
        ingredients: [
          { name: 'Frozen diced mango', amount: '1 cup' },
          { name: 'Cold milk or oat milk', amount: '3/4 cup' },
          { name: 'Vanilla Greek yogurt', amount: '2 tbsp' },
          { name: 'Runny honey', amount: '1 tsp' },
          { name: 'Fresh lime squeeze', amount: '1/2 tsp' },
          { name: 'Ice cubes & mint sprig', amount: '3 cubes' },
        ],
        steps: [
          {
            num: '01',
            title: 'Liquid in first',
            text: 'Pour milk into the blender jar first so blades spin smoothly without trapping dry yogurt.',
          },
          {
            num: '02',
            title: 'Add yogurt and mango',
            text: 'Spoon in yogurt, honey, lime, frozen mango cubes, and ice.',
          },
          {
            num: '03',
            title: 'Spin until pale gold',
            text: 'Blend on high 35 seconds until velvety, pouring into a chilled glass topped with mango.',
          },
        ],
        note: 'Pouring liquid in before frozen fruit keeps smaller blenders from jamming around the blades.',
      },
    },

    {
      slug: 'sweet-spoonfuls',
      title: 'Sweet Spoonfuls',
      coverLines: ['Sweet', 'Spoonfuls'],
      mood: 'Sweet',
      accentColor: '#c24d5b',
      price: 12,
      recipesCount: 24,
      pagesCount: 80,
      format: 'PDF',
      oneLiner: 'Small-batch cookies, muffins and spoonable chocolate treats.',
      bookTint: '#f4ecd8',
      plateVariant: 'sweet',
      cover: {
        src: '/covers/sweet-spoonfuls.webp',
        src720: '/covers/sweet-spoonfuls-720.webp',
        src360: '/covers/sweet-spoonfuls-360.webp',
        width: 1080,
        height: 1350,
        alt: 'Sweet Spoonfuls illustrated cookbook cover by Warmspoon',
      },
      coverSrc: '/covers/sweet-spoonfuls-360.webp',
      gallery: [
        { label: 'Cover', caption: 'Front cover of Sweet Spoonfuls', kind: 'poster', artKind: 'poster' },
        { label: 'Ingredients', caption: 'One-bowl baking pantry grid', kind: 'page', artKind: 'page-ingredients' },
        { label: 'Steps 1–3', caption: 'Small-batch cookie dough steps', kind: 'page', artKind: 'page-steps', stepNums: ['01', '02', '03'] },
        { label: 'Chunk Cookies', caption: 'Salted Chocolate Chunk Cookies', kind: 'dish', artKind: 'dish' },
      ],
      fitFacts: [
        { label: 'Time range', value: '15–50 min' },
        { label: 'Servings', value: '2 to 6 treats' },
        { label: 'Equipment', value: 'Small tray + bowl' },
      ],
      fitFootnote: 'Sized for modest ovens and Tuesday cravings—no giant sheet cakes.',
      ingredientNotes:
        'Butter, brown sugar, chopped dark chocolate, flaky sea salt, rolled oats, blueberries, and heavy cream.',
      equipmentNotes:
        'A small baking tray, mixing bowl, whisk, muffin tin, and two custard cups.',
      about: [
        'Sweet Spoonfuls keeps desserts warm, manageable, and sized so you do not end up eating tray-bakes for six straight days.',
        'Includes crisp cookies for six, sugar-top blueberry muffins, and two-person spoonable chocolate treats.',
      ],
      menu: [
        { title: 'Salted Chocolate Chunk Cookies', meta: '50 MIN · MAKES 6' },
        { title: 'Chocolate Pot de Crème', meta: '30 MIN · SERVES 2' },
        { title: 'Blueberry Sugar-Top Muffins', meta: '35 MIN · MAKES 6' },
      ],
      recipes: [
        'Salted Chocolate Chunk Cookies',
        'Chocolate Pot de Crème',
        'Blueberry Sugar-Top Muffins',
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
      legacySample: {
        title: 'Salted Chocolate Chunk Cookies',
        subtitle: 'Crisp toasted edges, melty dark chocolate puddles, and flaky sea salt on top.',
        stats: ['50 MIN', 'MAKES 6', 'ONE BOWL'],
        ingredients: [
          { name: 'Unsalted butter, melted', amount: '5 tbsp' },
          { name: 'Packed dark brown sugar', amount: '1/2 cup' },
          { name: 'Chopped dark chocolate', amount: '80 g' },
          { name: 'All-purpose flour', amount: '2/3 cup' },
          { name: 'Egg yolk', amount: '1 large' },
          { name: 'Flaky sea salt', amount: '1 pinch' },
        ],
        steps: [
          {
            num: '01',
            title: 'Whisk butter and sugar',
            text: 'Stir melted butter, dark brown sugar, vanilla, and one egg yolk until glossy and smooth.',
          },
          {
            num: '02',
            title: 'Fold flour and chocolate chunks',
            text: 'Stir in flour, baking soda pinch, and hand-chopped chocolate chunks, then chill 15 minutes.',
          },
          {
            num: '03',
            title: 'Bake six big mounds',
            text: 'Scoop onto parchment, sprinkle flaky sea salt, and bake at 350°F for 11 minutes.',
          },
        ],
        note: 'Pull the tray while centers still look slightly soft—they finish setting on the warm sheet.',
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
          heading: 'Free sampler downloads',
          body: 'Pull Up a Chair downloads immediately in your browser—never gated behind an inbox confirmation. When email updates are enabled, your email address is only used for occasional Warmspoon recipes or cookbook notes.',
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
      documentTitle: 'Pull Up a Chair',
      ogImage: '/covers/pull-up-a-chair.webp',
      eyebrow: 'A FREE SPOONFUL',
      title: 'Pull Up a Chair.',
      intro:
        'Five complete recipes pulled straight from across the Warmspoon shelf—every ingredient pictured and every step drawn out.',
      recipes: [
        'Garlic Chili Spaghetti',
        'Chicken Pita with Garlic Yogurt',
        'Mango Sunrise Smoothie',
        'Sausage & Pepper Sheet-Pan Bake',
        'Chocolate Chunk Cookies',
      ],
      sections: [
        {
          heading: 'What is tucked inside',
          body: 'Each recipe includes a pictured ingredients grid, step-by-step drawings, and warm kitchen notes—straight from our shelf.',
        },
        {
          heading: 'Yours to keep',
          body: 'Enter your email in the free sampler box on the homepage and the five-recipe PDF downloads immediately with no subscription attached.',
        },
      ],
      cta: {
        label: 'Get the free sampler',
        href: '/#free',
      },
    } as PolicyPageData,
  },
};
