import type { Designer } from '../types'

/**
 * These designer profiles are fictional editorial examples created for the
 * MEHRÉ demonstration publication. They are clearly labelled in the interface
 * and do not describe real people, labels or collections.
 */
export const designers: Designer[] = [
  {
    slug: 'zarmeen-qureshi',
    name: 'Zarmeen Qureshi',
    label: 'ZARQASH',
    city: 'Lahore',
    founded: '2016',
    bio: [
      'Zarmeen Qureshi founded ZARQASH after a decade spent working between a couture atelier and a textile mill. The label began with a single idea: that luxury pret should carry the same seriousness of construction as bridal, without the weight.',
      'Her studio in Gulberg is deliberately small. Ten people, one cutting table, a wall of fabric swatches and a rule that every silhouette must work in three fabrics before it enters a collection. Qureshi designs by hand, a pencil behind her ear, and refuses the seasonal sprint in favour of two considered drops a year.',
    ],
    philosophy:
      'A garment should solve a problem in a woman’s day before it asks for attention. Qureshi builds from the inside out — facing, seam, fall — and treats embroidery as punctuation rather than the sentence.',
    signature: ['Sculptural dupatta draping', 'Hand-finished silk kameez', 'Muted mineral palette', 'Garments designed to travel'],
    image: 'assets/images/designers/designer-portrait-01.webp',
    imageAlt: 'Fictional designer Zarmeen Qureshi in her Lahore atelier.',
    relatedStories: ['the-new-language-of-luxury-pret', 'quiet-luxury-wedding-season', 'practical-guide-timeless-wardrobe'],
    fictional: true,
  },
  {
    slug: 'omar-behzad',
    name: 'Omar Behzad',
    label: 'STUDIO BEHZAD',
    city: 'Karachi',
    founded: '2019',
    bio: [
      'Omar Behzad trained as an architect before turning to clothes, and it shows. His Karachi studio makes a tightly edited wardrobe of tailored jackets, wide trousers and long shirts, cut with the precision of a building.',
      'Behzad is part of a generation of Pakistani designers treating western wear as a local language rather than an imported one. His fabrics are sourced from mills in Faisalabad, his buttons from a small workshop in Sialkot, and his patterns are adjusted for the shoulder and posture of the people who actually wear them.',
    ],
    philosophy:
      'Good tailoring is a form of hospitality. It makes room for the body and for the day. Behzad’s work is engineered to be worn often, repaired and kept.',
    signature: ['Unstructured linen tailoring', 'Wide-leg trousers', 'Longline shirts', 'A wardrobe of neutral separates'],
    image: 'assets/images/designers/designer-portrait-02.webp',
    imageAlt: 'Fictional designer Omar Behzad in his Karachi studio.',
    relatedStories: ['quiet-rise-pakistani-western-wear', 'evolution-pakistani-mens-fashion', 'accessory-edit-five-finishing-touches'],
    fictional: true,
  },
  {
    slug: 'alina-noor',
    name: 'Alina Noor',
    label: 'NOOR BAGH',
    city: 'Lahore',
    founded: '2012',
    bio: [
      'Noor Bagh began as a bridal atelier in a converted Lahore haveli, working with a close circle of karigars whose families had embroidered for generations. Alina Noor still sketches every bridal by hand and refuses to produce more than thirty a year.',
      'Her work is known for its restraint: deep grounds, dense but controlled zardozi, and dupattas that frame the face rather than overwhelm it. Noor has become an important voice in the conversation about fair pay for craft workers and the true cost of a couture garment.',
    ],
    philosophy:
      'A bridal is a document of a family and a craft. It should be made slowly, paid for properly, and kept for the next generation rather than the next season.',
    signature: ['Hand zardozi couture', 'Deep jewel-toned grounds', 'Custom bridal commissions', 'Craft-first production'],
    image: 'assets/images/designers/designer-portrait-03.webp',
    imageAlt: 'Fictional bridal designer Alina Noor beside an embroidery frame.',
    relatedStories: ['pakistani-bridal-fashion-new-era', 'inside-the-atelier-couture-craft', 'bridal-makeup-conversation'],
    fictional: true,
  },
  {
    slug: 'tanveer-sial',
    name: 'Tanveer Sial',
    label: 'SIAL TEXTILE STUDIO',
    city: 'Multan',
    founded: '1998',
    bio: [
      'Tanveer Sial has spent nearly three decades working with block printers, weavers and dyers across southern Punjab. His studio is less a fashion label than a research practice: it documents patterns, trains apprentices and produces small runs of hand-printed textiles for designers and the home.',
      'Sial believes that the future of Pakistani fashion depends on the health of its supply chain. He works directly with workshops in Multan and Bahawalpur, paying per piece and publishing the names of the craftspeople involved in each collection.',
    ],
    philosophy:
      'A print is a record of a place. Sial’s work asks designers to slow down, credit the maker and build collections around the capacity of the workshop rather than the demands of a calendar.',
    signature: ['Hand block-printed textiles', 'Natural indigo dyeing', 'Craft documentation', 'Home and fashion collaborations'],
    image: 'assets/images/designers/designer-portrait-04.webp',
    imageAlt: 'Fictional textile designer Tanveer Sial in a Multan workshop.',
    relatedStories: ['living-craft-multan-blue-pottery', 'lahores-creative-culture', 'lawn-revolution-summer-fashion'],
    fictional: true,
  },
]

export const getDesigner = (slug: string) => designers.find((designer) => designer.slug === slug)
