import type { Category } from '../types'

const relatedFashion = ['luxury-pret', 'bridal', 'formal-wear', 'lawn', 'eastern-wear', 'mens-fashion']
const relatedBeauty = ['skincare', 'makeup', 'haircare', 'fragrance', 'beauty-trends']
const relatedLifestyle = ['home-decor', 'food', 'travel', 'relationships', 'career']
const relatedCulture = ['arts', 'music', 'film', 'heritage']

export const categories: Category[] = [
  // ── Section hubs ──────────────────────────────────────────────────────────
  {
    slug: 'fashion',
    name: 'Fashion',
    section: 'Fashion',
    path: '/fashion',
    intro:
      'The clothes Pakistan makes, the hands that make them and the way we wear them now. A considered view of luxury pret, bridal couture, lawn, menswear and the quiet revolution in everyday dressing.',
    description:
      'MEHRÉ’s fashion desk follows the full life of a garment — from the karigar’s frame in Lahore to the lawn exhibition in Karachi, from the bridal trial to the wedding dance floor. We look for the ideas underneath the collection: how tradition is carried forward, how price and craft meet, and what a new generation of Pakistani dressers actually wants to wear.',
    image: 'assets/images/categories/fashion-category-banner.webp',
    imageAlt: 'A rack of Pakistani couture in ivory, rose and deep green in a warm atelier.',
    accent: 'gold',
    featuredSlug: 'the-new-language-of-luxury-pret',
    related: ['beauty', 'designers', 'shopping-guides'],
    index: '01',
  },
  {
    slug: 'beauty',
    name: 'Beauty',
    section: 'Beauty',
    path: '/beauty',
    intro:
      'Real routines, honest recommendations and the beauty knowledge we inherit. Skincare, makeup, hair and fragrance, tested in Pakistani weather and written without the hard sell.',
    description:
      'Beauty at MEHRÉ is a practice, not a performance. We write about what actually works on Pakistani skin in Pakistani humidity, about the ingredients our grandmothers kept in brass jars, and about the independent brands building thoughtful formulas here. We clearly label illustrative prices and never pretend a product is a cure.',
    image: 'assets/images/categories/beauty-category-banner.webp',
    imageAlt: 'An ivory vanity with rose water, glass bottles and dried rose petals.',
    accent: 'rose',
    featuredSlug: 'pakistani-skincare-brands-worth-knowing',
    related: ['fashion', 'wellness', 'lifestyle'],
    index: '02',
  },
  {
    slug: 'wellness',
    name: 'Wellness',
    section: 'Wellness',
    path: '/wellness',
    intro:
      'Rest, movement and the everyday work of feeling well. No miracle cures, no impossible routines — just humane ideas for living in a Pakistani body and a busy city.',
    description:
      'Our wellness coverage begins from a simple premise: most people do not need another protocol, they need sleep, food, movement and permission to slow down. We report on mental health, movement, nutrition and self-care with local practitioners and practical constraints in mind.',
    image: 'assets/images/categories/wellness-category-banner.webp',
    imageAlt: 'A quiet reading corner with tea, a shawl and warm morning light.',
    accent: 'beige',
    featuredSlug: 'rest-as-a-ritual',
    related: ['beauty', 'lifestyle', 'culture'],
    index: '03',
  },
  {
    slug: 'lifestyle',
    name: 'Lifestyle',
    section: 'Lifestyle',
    path: '/lifestyle',
    intro:
      'Homes with history, tables worth gathering around, slow travel and the shape of contemporary Pakistani life. The small decisions that add up to a life well lived.',
    description:
      'Lifestyle is where MEHRÉ looks beyond what we wear. We write about interiors that actually function, food that comes from home kitchens as well as new restaurants, travel that respects the place it visits, and the relationships and careers that make up a modern Pakistani life.',
    image: 'assets/images/categories/lifestyle-category-banner.webp',
    imageAlt: 'A sunlit Pakistani living room with block-printed cushions and jali shadows.',
    accent: 'beige',
    featuredSlug: 'beautiful-home-realistic-budget',
    related: ['fashion', 'beauty', 'culture'],
    index: '04',
  },
  {
    slug: 'culture',
    name: 'Culture',
    section: 'Culture',
    path: '/culture',
    intro:
      'Art, music, film, craft and the ideas shaping Pakistani life. A record of what the country is making, keeping and arguing about.',
    description:
      'MEHRÉ’s culture desk covers the serious and the pleasurable: the crafts that are being reimagined, the musicians playing to small rooms, the filmmakers building a new grammar, and the books, poems and arguments worth your time.',
    image: 'assets/images/categories/culture-category-banner.webp',
    imageAlt: 'Carved Mughal sandstone arches and blue tilework in a quiet Lahore courtyard.',
    accent: 'ink',
    featuredSlug: 'living-craft-multan-blue-pottery',
    related: ['fashion', 'lifestyle', 'entertainment'],
    index: '05',
  },
  {
    slug: 'entertainment',
    name: 'Entertainment',
    section: 'Entertainment',
    path: '/entertainment',
    intro:
      'What Pakistan is watching, streaming and talking about — with a critical eye on the work rather than the noise.',
    description:
      'From television dramas to independent film, from a new season of a much-loved serial to the performances that stay with us, MEHRÉ’s entertainment coverage treats popular culture as a serious field of study and a genuine pleasure.',
    image: 'assets/images/culture/tv-drama-01.webp',
    imageAlt: 'A warm living room at night with a television glowing and a tea tray.',
    accent: 'ink',
    featuredSlug: 'pakistani-television-new-wave',
    related: ['culture', 'celebrity', 'lifestyle'],
    index: '06',
  },
  {
    slug: 'celebrity',
    name: 'Celebrity',
    section: 'Entertainment',
    path: '/celebrity',
    intro:
      'Screen style, public personas and the art of being seen. A closer look at the people shaping Pakistani popular culture.',
    description:
      'MEHRÉ covers celebrity with curiosity rather than gossip. We look at the styling choices, the public statements and the creative work that shape a public life. Editorial examples are clearly labelled; we do not invent statements or endorsements.',
    image: 'assets/images/fashion/celebrity-style-01.webp',
    imageAlt: 'A fictional Pakistani screen actress in a black silk blouse and gold earrings.',
    accent: 'rose',
    featuredSlug: 'star-style-syllabus',
    related: ['entertainment', 'fashion', 'culture'],
    index: '07',
  },

  // ── Fashion ───────────────────────────────────────────────────────────────
  {
    slug: 'luxury-pret',
    name: 'Luxury Pret',
    section: 'Fashion',
    path: '/fashion/luxury-pret',
    intro:
      'Ready to wear, considered in the extreme. The labels and pieces redefining everyday luxury in Pakistan — and why the cut matters as much as the embellishment.',
    description:
      'Luxury pret sits between the couture atelier and the high street. It is where a designer’s ideas become wearable, where fabric and finishing carry the price tag, and where a new generation of Pakistani women is building a wardrobe that moves between office, dinner and mehndi.',
    image: 'assets/images/fashion/luxury-pret-collection-01.webp',
    imageAlt: 'A Pakistani model in a sage silk kameez with a sculptural dupatta.',
    accent: 'gold',
    featuredSlug: 'the-new-language-of-luxury-pret',
    related: ['eastern-wear', 'formal-wear', 'accessories', 'fashion-trends'],
    index: '01.1',
  },
  {
    slug: 'bridal',
    name: 'Bridal',
    section: 'Fashion',
    path: '/fashion/bridal',
    intro:
      'The centrepiece of Pakistani fashion, reimagined. Bridal couture, the ateliers behind it, and the quieter choices a new generation of brides is making.',
    description:
      'A Pakistani wedding is an ecosystem of couture, craft, family expectation and personal style. MEHRÉ follows bridal from the first sketch to the last fitting — with attention to the embroiderers, the changing silhouette and the brides writing their own rules.',
    image: 'assets/images/bridal/pakistani-bridal-editorial-01.webp',
    imageAlt: 'A Pakistani bride in deep red zardozi beneath a Mughal arch.',
    accent: 'rose',
    featuredSlug: 'pakistani-bridal-fashion-new-era',
    related: ['formal-wear', 'jewelry', 'luxury-pret', 'shopping-guides'],
    index: '01.2',
  },
  {
    slug: 'formal-wear',
    name: 'Formal Wear',
    section: 'Fashion',
    path: '/fashion/formal-wear',
    intro:
      'Wedding guests, evening dressing and the fine art of arriving well. What to wear when the invitation matters.',
    description:
      'Formal dressing in Pakistan has its own codes. MEHRÉ decodes them without taking the pleasure out of them: what to wear to a mehndi, how to handle a formal walima, where the sari sits in a contemporary wardrobe, and how to invest in a piece that will work harder than one night.',
    image: 'assets/images/fashion/formal-wear-editorial-01.webp',
    imageAlt: 'A Pakistani woman in an emerald sari in a grand Karachi home.',
    accent: 'ink',
    featuredSlug: 'guide-wedding-guest-dressing',
    related: ['bridal', 'jewelry', 'eastern-wear', 'accessories'],
    index: '01.3',
  },
  {
    slug: 'lawn',
    name: 'Lawn',
    section: 'Fashion',
    path: '/fashion/lawn',
    intro:
      'Pakistan’s summer uniform, in all its complexity. The prints, the mills and the way a length of lawn tells the story of the season.',
    description:
      'Lawn is not a small subject. It is one of Pakistan’s most successful fashion industries, a seasonal ritual, and a design language that reaches nearly every household. We cover the collections with affection and a clear eye on quality, originality and value.',
    image: 'assets/images/fashion/lawn-collection-01.webp',
    imageAlt: 'Two women in pistachio and powder-blue lawn suits in a Lahore garden.',
    accent: 'beige',
    featuredSlug: 'lawn-revolution-summer-fashion',
    related: ['eastern-wear', 'fashion-trends', 'accessories', 'shopping-guides'],
    index: '01.4',
  },
  {
    slug: 'western-wear',
    name: 'Western Wear',
    section: 'Fashion',
    path: '/fashion/western-wear',
    intro:
      'Tailoring, denim and the Pakistani wardrobe’s other half. The local designers making western silhouettes feel entirely at home.',
    description:
      'A significant part of how Pakistani women dress is not eastern at all. MEHRÉ looks at the growing sophistication of local western wear — from well-cut trousers to studio tailoring — and the designers refusing to treat it as an afterthought.',
    image: 'assets/images/fashion/western-wear-editorial-01.webp',
    imageAlt: 'A Pakistani woman in a beige tailored blazer in a Karachi gallery.',
    accent: 'gold',
    featuredSlug: 'quiet-rise-pakistani-western-wear',
    related: ['luxury-pret', 'mens-fashion', 'accessories', 'career'],
    index: '01.5',
  },
  {
    slug: 'eastern-wear',
    name: 'Eastern Wear',
    section: 'Fashion',
    path: '/fashion/eastern-wear',
    intro:
      'Shalwar kameez, kurta, dupatta, sari — the everyday vocabulary of Pakistani dress, seen afresh.',
    description:
      'Eastern wear is the backbone of Pakistani fashion. We look at the details that make it contemporary: proportion, drape, the length of a sleeve, the way a dupatta is set. Here are the pieces, styling ideas and craft traditions that keep this wardrobe alive.',
    image: 'assets/images/fashion/eastern-wear-editorial-01.webp',
    imageAlt: 'A Pakistani model in an ochre raw-silk kurta on a Karachi rooftop.',
    accent: 'gold',
    featuredSlug: 'art-choosing-perfect-eid-outfit',
    related: ['luxury-pret', 'lawn', 'formal-wear', 'jewelry'],
    index: '01.6',
  },
  {
    slug: 'mens-fashion',
    name: 'Men’s Fashion',
    section: 'Fashion',
    path: '/fashion/mens-fashion',
    intro:
      'Sherwani, kurta, tailored separates. The quiet but definite evolution of how Pakistani men dress.',
    description:
      'Menswear is one of Pakistani fashion’s least discussed and most interesting frontiers. MEHRÉ covers the return of the well-cut kurta, the new sherwani, the rise of local tailoring and the men thinking carefully about what they wear.',
    image: 'assets/images/fashion/mens-fashion-editorial-01.webp',
    imageAlt: 'A Pakistani man in an ivory sherwani in the arcade of Lahore Fort.',
    accent: 'ink',
    featuredSlug: 'evolution-pakistani-mens-fashion',
    related: ['formal-wear', 'western-wear', 'designers', 'accessories'],
    index: '01.7',
  },
  {
    slug: 'accessories',
    name: 'Accessories',
    section: 'Fashion',
    path: '/fashion/accessories',
    intro:
      'The finishing touches that carry a look: shoes, bags, eyewear and the small objects worth keeping.',
    description:
      'Accessories are where restraint meets pleasure. We cover Pakistani footwear and bag makers, the revival of hand embroidery in small leather goods, and the pieces that make an outfit feel like it belongs to you.',
    image: 'assets/images/fashion/accessories-editorial-01.webp',
    imageAlt: 'Embroidered khussas, a potli bag, sunglasses and a dupatta on travertine.',
    accent: 'gold',
    featuredSlug: 'accessory-edit-five-finishing-touches',
    related: ['jewelry', 'luxury-pret', 'shopping-guides', 'formal-wear'],
    index: '01.8',
  },
  {
    slug: 'jewelry',
    name: 'Jewelry',
    section: 'Fashion',
    path: '/fashion/jewelry',
    intro:
      'Heirlooms, jhumkas and the new Pakistani jeweller. The gold we inherit and the pieces we choose to become the next heirloom.',
    description:
      'Jewelry in Pakistan carries family memory, financial weight and enormous visual pleasure. MEHRÉ looks at traditional forms, contemporary designers, the politics of wearing gold, and how to build a collection that lasts.',
    image: 'assets/images/fashion/jewelry-editorial-01.webp',
    imageAlt: 'Traditional Pakistani gold jhumkas and a polki choker on ivory silk.',
    accent: 'gold',
    featuredSlug: 'return-traditional-jewelry-modern-fashion',
    related: ['bridal', 'formal-wear', 'accessories', 'shopping-guides'],
    index: '01.9',
  },
  {
    slug: 'fashion-trends',
    name: 'Fashion Trends',
    section: 'Fashion',
    path: '/fashion/fashion-trends',
    intro:
      'What’s shifting in Pakistani style, and why. The ideas, colours and silhouettes worth watching this season.',
    description:
      'MEHRÉ’s trend coverage is about more than a moodboard. We trace how a silhouette moves from the runway to the lawn catalogue, how a colour travels through wedding seasons, and which ideas have the substance to stay.',
    image: 'assets/images/categories/fashion-category-banner.webp',
    imageAlt: 'A warm atelier rail with Pakistani couture.',
    accent: 'rose',
    featuredSlug: 'designers-redefining-contemporary-fashion',
    related: ['luxury-pret', 'bridal', 'lawn', 'designers'],
    index: '01.10',
  },

  // ── Beauty ────────────────────────────────────────────────────────────────
  {
    slug: 'skincare',
    name: 'Skincare',
    section: 'Beauty',
    path: '/beauty/skincare',
    intro:
      'Barrier care, humidity and the formulas that work here. A practical, unhurried approach to Pakistani skin.',
    description:
      'Skincare in Pakistan means dealing with heat, dust, air conditioning and a lot of conflicting advice. Our editors test products in real conditions and write about routines that are affordable, consistent and kind to sensitive skin.',
    image: 'assets/images/beauty/pakistani-skincare-editorial-01.webp',
    imageAlt: 'Serum bottles and a ceramic jar with rose petals in soft light.',
    accent: 'rose',
    featuredSlug: 'pakistani-skincare-brands-worth-knowing',
    related: ['makeup', 'beauty-trends', 'self-care', 'shopping-guides'],
    index: '02.1',
  },
  {
    slug: 'makeup',
    name: 'Makeup',
    section: 'Beauty',
    path: '/beauty/makeup',
    intro:
      'Colour, technique and a more comfortable kind of glamour. Makeup written for real faces, real light and real occasions.',
    description:
      'From a five-minute everyday face to the long conversation before a wedding, MEHRÉ’s makeup coverage favours products that perform and techniques that flatter. We write for Pakistani skin tones and the particular light of our cities.',
    image: 'assets/images/beauty/makeup-editorial-01.webp',
    imageAlt: 'A Pakistani beauty portrait with minimal rose and bronze makeup.',
    accent: 'rose',
    featuredSlug: 'minimal-makeup-trends-everyday-beauty',
    related: ['skincare', 'bridal', 'beauty-trends', 'fragrance'],
    index: '02.2',
  },
  {
    slug: 'haircare',
    name: 'Haircare',
    section: 'Beauty',
    path: '/beauty/haircare',
    intro:
      'Oiling, scalp health and the long patience of good hair. Routines rooted in what actually works.',
    description:
      'Pakistani hair care has a rich inherited vocabulary — amla, reetha, warm oil, a weekly ritual. We separate what is useful from what is merely nostalgic, and bring in dermatological guidance where it helps.',
    image: 'assets/images/beauty/haircare-editorial-01.webp',
    imageAlt: 'A woman with long dark hair by a sunlit window with a bowl of oil.',
    accent: 'beige',
    featuredSlug: 'oil-steam-patience-pakistani-hair',
    related: ['skincare', 'self-care', 'makeup', 'beauty-trends'],
    index: '02.3',
  },
  {
    slug: 'fragrance',
    name: 'Fragrance',
    section: 'Beauty',
    path: '/beauty/fragrance',
    intro:
      'Oud, rose, attar and the scents that carry memory. A guide to building a fragrance wardrobe with a Pakistani accent.',
    description:
      'Fragrance is the most personal thing we wear. MEHRÉ explores the local attar tradition, the new wave of independent perfumers, and the notes — rose, oud, saffron, sandalwood — that keep returning to the skin.',
    image: 'assets/images/beauty/fragrance-editorial-01.webp',
    imageAlt: 'Attar bottles and oud wood on a bronze tray with rosebuds.',
    accent: 'gold',
    featuredSlug: 'new-pakistani-perfume-wardrobe',
    related: ['makeup', 'gift-guides', 'luxury-pret', 'culture'],
    index: '02.4',
  },
  {
    slug: 'beauty-trends',
    name: 'Beauty Trends',
    section: 'Beauty',
    path: '/beauty/beauty-trends',
    intro:
      'The looks moving through Pakistani weddings, screens and streets — and the ones worth adopting.',
    description:
      'Trends are a conversation, not a command. We track the colours, finishes and references shaping Pakistani beauty, and ask what they mean for real routines, budgets and skin.',
    image: 'assets/images/beauty/bridal-makeup-01.webp',
    imageAlt: 'A modern Pakistani bride with soft rose and bronze makeup.',
    accent: 'rose',
    featuredSlug: 'bridal-makeup-conversation',
    related: ['makeup', 'skincare', 'haircare', 'celebrity'],
    index: '02.5',
  },
  {
    slug: 'self-care',
    name: 'Self-Care',
    section: 'Wellness',
    path: '/wellness/self-care',
    intro:
      'Small, repeatable practices for a steadier life. Rest, boundaries and the rituals that do not cost a fortune.',
    description:
      'Self-care is not a shopping list. Our coverage focuses on sleep, breath, movement and the small rituals that help Pakistani women and men hold their days together — with realistic time, space and budgets.',
    image: 'assets/images/categories/wellness-category-banner.webp',
    imageAlt: 'A quiet corner with a floor cushion, tea and a book in morning light.',
    accent: 'beige',
    featuredSlug: 'rest-as-a-ritual',
    related: ['wellness', 'skincare', 'lifestyle', 'relationships'],
    index: '03.1',
  },

  // ── Lifestyle ─────────────────────────────────────────────────────────────
  {
    slug: 'home-decor',
    name: 'Home & Décor',
    section: 'Lifestyle',
    path: '/lifestyle/home-decor',
    intro:
      'Homes that hold a life. Interiors, objects and the craft traditions that make a Pakistani room feel like itself.',
    description:
      'MEHRÉ’s interiors coverage is about living, not staging. We visit real homes, talk to designers about budgets and materials, and look at the objects — a brass tray, a charpoy, a block-printed quilt — that carry a family’s history.',
    image: 'assets/images/lifestyle/home-decor-editorial-01.webp',
    imageAlt: 'A warm minimal living room with a carved jali screen and ivory sofa.',
    accent: 'beige',
    featuredSlug: 'beautiful-home-realistic-budget',
    related: ['food', 'relationships', 'culture', 'shopping-guides'],
    index: '04.1',
  },
  {
    slug: 'food',
    name: 'Food',
    section: 'Lifestyle',
    path: '/lifestyle/food',
    intro:
      'What Pakistan cooks, shares and remembers. Recipes, restaurants, table rituals and the people feeding our cities.',
    description:
      'Our food writing begins in the home kitchen and reaches into the new restaurants, bakeries and dessert studios changing how Pakistan eats. We are interested in flavour, labour, memory and the politics of a good table.',
    image: 'assets/images/lifestyle/pakistani-food-01.webp',
    imageAlt: 'A Lahore dinner table with biryani, chutney, candles and marigolds.',
    accent: 'gold',
    featuredSlug: 'slow-return-pakistani-dinner-party',
    related: ['home-decor', 'travel', 'culture', 'relationships'],
    index: '04.2',
  },
  {
    slug: 'travel',
    name: 'Travel',
    section: 'Lifestyle',
    path: '/lifestyle/travel',
    intro:
      'Pakistan, slowly. Guides to the places that reward patience, from Hunza in autumn to the blue pottery courtyards of Multan.',
    description:
      'We travel with an ear to the ground: local businesses, honest distances, seasonal detail and the etiquette of being a guest. MEHRÉ’s guides favour depth over checklists and always name the people and places that made the journey.',
    image: 'assets/images/categories/travel-category-banner.webp',
    imageAlt: 'Autumn poplars and Karakoram peaks in Hunza Valley.',
    accent: 'beige',
    featuredSlug: 'hunza-in-october',
    related: ['culture', 'food', 'home-decor', 'wellness'],
    index: '04.3',
  },
  {
    slug: 'relationships',
    name: 'Relationships',
    section: 'Lifestyle',
    path: '/lifestyle/relationships',
    intro:
      'Love, family, friendship and the negotiations of contemporary Pakistani life — told with honesty and care.',
    description:
      'Our relationships coverage makes space for the conversations families avoid and the ones they keep returning to: marriage, independence, friendship, care work and the changing terms of a good life.',
    image: 'assets/images/lifestyle/relationships-editorial-01.webp',
    imageAlt: 'Two Pakistani women in warm conversation over chai.',
    accent: 'rose',
    featuredSlug: 'modern-pakistani-wedding-conversation',
    related: ['wellness', 'home-decor', 'culture', 'career'],
    index: '04.4',
  },
  {
    slug: 'career',
    name: 'Career',
    section: 'Lifestyle',
    path: '/lifestyle/career',
    intro:
      'Work, ambition and building something that lasts. Conversations with the Pakistanis reshaping creative and professional life.',
    description:
      'MEHRÉ’s career coverage follows the people building studios, practices and small businesses in Pakistan, and the practical choices behind a creative life: money, mentorship, burnout and the courage to begin.',
    image: 'assets/images/lifestyle/creative-studio-01.webp',
    imageAlt: 'A warm shared design studio with Pakistani creatives at work.',
    accent: 'ink',
    featuredSlug: 'new-generation-pakistani-creative-entrepreneurs',
    related: ['relationships', 'wellness', 'designers', 'culture'],
    index: '04.5',
  },

  // ── Culture ───────────────────────────────────────────────────────────────
  {
    slug: 'arts',
    name: 'Arts',
    section: 'Culture',
    path: '/culture/arts',
    intro:
      'Painting, design, calligraphy and the visual ideas shaping Pakistan now. The artists and makers worth following.',
    description:
      'From studio visits to public art, our arts coverage looks at how Pakistani artists work, what they are responding to, and the institutions and informal networks that support them.',
    image: 'assets/images/culture/urdu-design-01.webp',
    imageAlt: 'Urdu calligraphy, a reed pen and design materials on a wooden desk.',
    accent: 'ink',
    featuredSlug: 'lahores-creative-culture',
    related: ['heritage', 'designers', 'home-decor', 'culture'],
    index: '05.1',
  },
  {
    slug: 'music',
    name: 'Music',
    section: 'Culture',
    path: '/culture/music',
    intro:
      'The sounds of a country in motion — independent music, classical lineages, pop and the rooms where it all happens.',
    description:
      'MEHRÉ’s music coverage follows the artists building audiences outside the usual channels, the producers shaping a new sound, and the classical traditions that still hold the line.',
    image: 'assets/images/culture/lahore-music-01.webp',
    imageAlt: 'A musician with a hollow-body guitar in a dimly lit Lahore studio.',
    accent: 'ink',
    featuredSlug: 'new-sound-lahore-independent-music',
    related: ['arts', 'film', 'entertainment', 'celebrity'],
    index: '05.2',
  },
  {
    slug: 'film',
    name: 'Film',
    section: 'Culture',
    path: '/culture/film',
    intro:
      'Pakistani cinema, old and new. The filmmakers, screens and stories keeping the form alive.',
    description:
      'Our film coverage tracks the slow rebuilding of Pakistani cinema: independent production, restored classics, the festival circuit and the audience that has never really left.',
    image: 'assets/images/culture/pakistani-cinema-01.webp',
    imageAlt: 'A restored Lahore cinema with red velvet seats and a projector beam.',
    accent: 'ink',
    featuredSlug: 'pakistani-cinema-quiet-comeback',
    related: ['music', 'entertainment', 'arts', 'celebrity'],
    index: '05.3',
  },
  {
    slug: 'heritage',
    name: 'Heritage',
    section: 'Culture',
    path: '/culture/heritage',
    intro:
      'Craft, architecture and the living past. The traditions Pakistan is carrying forward — and the people carrying them.',
    description:
      'Heritage is not a museum. We report on the artisans, conservators, designers and communities keeping Pakistani craft knowledge alive, and on the difficult economics that determine whether it survives.',
    image: 'assets/images/culture/multan-blue-pottery-01.webp',
    imageAlt: 'An artisan painting cobalt flowers onto a cream ceramic plate in Multan.',
    accent: 'gold',
    featuredSlug: 'living-craft-multan-blue-pottery',
    related: ['arts', 'fashion', 'travel', 'designers'],
    index: '05.4',
  },
]

export const getCategory = (slug: string) => categories.find((category) => category.slug === slug)

export const getCategoriesBySection = (section: string) =>
  categories.filter((category) => category.section === section)

export const fashionCategories = categories.filter((c) => c.section === 'Fashion' && c.slug !== 'fashion')
export const beautyCategories = categories.filter(
  (c) => c.section === 'Beauty' && c.slug !== 'beauty',
)
export const lifestyleCategories = categories.filter(
  (c) => c.section === 'Lifestyle' && c.slug !== 'lifestyle',
)
export const cultureCategories = categories.filter(
  (c) => c.section === 'Culture' && c.slug !== 'culture',
)

export const sectionHubs = {
  fashion: 'fashion',
  beauty: 'beauty',
  wellness: 'wellness',
  lifestyle: 'lifestyle',
  culture: 'culture',
  entertainment: 'entertainment',
  celebrity: 'celebrity',
} as const

export const findCategoryPath = (slug: string) => getCategory(slug)?.path ?? '/stories'

// Used by pages that don't need the full set above.
export const relatedSets = { relatedFashion, relatedBeauty, relatedLifestyle, relatedCulture }
