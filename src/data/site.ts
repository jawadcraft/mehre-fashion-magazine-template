export interface InfoSection {
  heading?: string
  paragraphs?: string[]
  list?: string[]
  numbered?: boolean
}

export interface InfoPageData {
  slug: string
  eyebrow: string
  title: string
  italicWord?: string
  intro: string
  image: string
  imageAlt: string
  metaTitle: string
  metaDescription: string
  sections: InfoSection[]
  contactLabel: string
  contactEmail: string
  note?: string
}

export const infoPages: InfoPageData[] = [
  {
    slug: 'advertise',
    eyebrow: 'Work with MEHRÉ · Advertising',
    title: 'A considered',
    italicWord: 'partnership.',
    intro:
      'MEHRÉ works with a small number of partners whose work fits the publication. We favour long ideas over loud placements, and we never sell editorial judgement.',
    image: 'assets/images/categories/fashion-category-banner.webp',
    imageAlt: 'A warm atelier rail of Pakistani couture in ivory, rose and deep green.',
    metaTitle: 'Advertise with MEHRÉ',
    metaDescription:
      'Advertising and commercial partnerships with MEHRÉ, a premium Pakistani fashion, beauty, culture and lifestyle publication. Editorial independence is protected.',
    sections: [
      {
        heading: 'Who reads MEHRÉ',
        paragraphs: [
          'MEHRÉ is written for people who care about how things are made: fashion and textile professionals, designers, beauty enthusiasts, culture readers, creative entrepreneurs and a wider Pakistani audience that wants more from a fashion publication than a product feed.',
          'We do not publish invented audience statistics. A media kit with current, verified readership information is available on request.',
        ],
      },
      {
        heading: 'Ways to partner',
        list: [
          'Editorial partnership: a clearly labelled series or feature produced with a partner, with MEHRÉ retaining editorial control of the story.',
          'Display and sponsorship: a small number of carefully placed placements across the site, designed not to interrupt reading.',
          'Newsletter: a single, clearly marked placement in the weekly letter.',
          'Events and experiences: talks, open studios and small gatherings aligned with the publication’s subjects.',
          'Licensing: use of MEHRÉ editorial content or visual assets under a separate written agreement.',
        ],
      },
      {
        heading: 'What we will not do',
        list: [
          'Publish sponsored content that is not clearly disclosed.',
          'Sell a place in an editorial list, a cover or a “best of” selection.',
          'Make claims about a product or brand that we cannot support.',
          'Accept a partnership that conflicts with our editorial standards or our readers’ trust.',
        ],
      },
      {
        heading: 'Start a conversation',
        paragraphs: [
          'Tell us what you are making, who it is for and what you hope the partnership will achieve. We will reply with an honest view of whether MEHRÉ is the right place for it.',
        ],
      },
    ],
    contactLabel: 'Advertising and partnerships',
    contactEmail: 'partnerships@mehre.example',
  },
  {
    slug: 'write-for-us',
    eyebrow: 'Contribute · Write for MEHRÉ',
    title: 'Pitch us a',
    italicWord: 'story.',
    intro:
      'We commission reported features, essays, service journalism, photography and illustration from writers and image-makers who know their subject and can tell it with clarity.',
    image: 'assets/images/lifestyle/bookshop-01.webp',
    imageAlt: 'A quiet Lahore bookshop with warm shelves, a leather armchair and a cup of tea.',
    metaTitle: 'Write for MEHRÉ — Pitch Guidelines',
    metaDescription:
      'How to pitch MEHRÉ: the stories we commission, what to include in a pitch, rates, rights and response times for Pakistani writers and photographers.',
    sections: [
      {
        heading: 'What we are looking for',
        list: [
          'Reported features with original interviews, observation or archival work.',
          'Service journalism that helps a reader do something: dress, travel, care for their skin, host a table.',
          'Cultural criticism with a clear argument, not a summary.',
          'Personal essays with a wider relevance and a generous point of view.',
          'Photography and illustration that is original, specific and technically strong.',
        ],
      },
      {
        heading: 'What to include in a pitch',
        numbered: true,
        list: [
          'A working headline and a one-paragraph summary of the story.',
          'Why it matters now — and why MEHRÉ, specifically.',
          'The people, places or sources you can access.',
          'A short note on the visual treatment you imagine, if relevant.',
          'A brief biography and links to two or three published pieces.',
          'Your estimated word count and a realistic delivery date.',
        ],
      },
      {
        heading: 'Rates and rights',
        paragraphs: [
          'We pay for commissioned work. Rates are agreed in writing before the assignment and depend on scope, reporting and the use of images. We do not expect free labour, and we do not ask for all rights by default.',
          'We ask for first publication rights in English, the right to archive the piece on MEHRÉ, and a shareable excerpt for social media. Any further use is negotiated separately.',
        ],
      },
      {
        heading: 'What not to send',
        list: [
          'Completed unsolicited features. Send a pitch first.',
          'Press releases or brand copy disguised as a story.',
          'Pitches that rely on invented facts, quotes or statistics.',
          'The same pitch sent to several publications at once without saying so.',
          'Images you do not own or have permission to license.',
        ],
      },
      {
        heading: 'How to send it',
        paragraphs: [
          'Email the editorial desk with the subject line “Pitch: [working headline]”. We read every pitch, but we cannot always reply quickly. If you have not heard within three weeks, feel free to send it elsewhere.',
          'MEHRÉ is a fictional demonstration publication. These guidelines describe a real editorial process for the purposes of the design, but no pitches will be commissioned through this site.',
        ],
      },
    ],
    contactLabel: 'Editorial pitches',
    contactEmail: 'pitch@mehre.example',
  },
  {
    slug: 'partnerships',
    eyebrow: 'Collaborate · Partnerships',
    title: 'Good work,',
    italicWord: 'together.',
    intro:
      'MEHRÉ collaborates with designers, craftspeople, cultural institutions and mission-led brands on projects that respect the reader and the subject.',
    image: 'assets/images/lifestyle/pakistani-food-01.webp',
    imageAlt: 'A warm Lahore dinner table with biryani, candles and marigolds.',
    metaTitle: 'Partnerships — MEHRÉ',
    metaDescription:
      'Editorial and creative partnerships with MEHRÉ: sponsored series, events, films and research, with clear disclosure and protected editorial independence.',
    sections: [
      {
        heading: 'What a good partnership looks like',
        paragraphs: [
          'A partnership should make something that would not otherwise exist. A reported series on craft. A short film about a workshop. A conversation between a designer and a historian. An exhibition guide. A research project that pays its contributors.',
          'We are less interested in logo placement than in a shared point of view. If the work is good, the association will be remembered.',
        ],
      },
      {
        heading: 'Formats',
        list: [
          'Sponsored editorial series, commissioned and edited by MEHRÉ, clearly labelled.',
          'Branded content produced by our studio for a partner, published outside the editorial feed.',
          'Events: talks, screenings, open studios and small dinners with a clear subject.',
          'Film and photography commissions connected to a story or issue.',
          'Research and archives: oral histories, craft documentation and city studies.',
        ],
      },
      {
        heading: 'Disclosure',
        paragraphs: [
          'All commercial relationships are disclosed in plain language at the top of the relevant page. Sponsored content is visually distinguished from editorial. We do not accept payment for a positive review, a ranking or an inclusion in an editorial list.',
          'If a partner asks us to remove a disclosure, we will decline the partnership.',
        ],
      },
      {
        heading: 'How to propose a project',
        paragraphs: [
          'Write to the partnerships desk with a short brief: the idea, the people involved, the intended audience, the budget range and the timeline. We will tell you honestly whether it is a fit.',
        ],
      },
    ],
    contactLabel: 'Partnerships',
    contactEmail: 'partnerships@mehre.example',
  },
  {
    slug: 'press',
    eyebrow: 'Press · MEHRÉ',
    title: 'The record,',
    italicWord: 'in print.',
    intro:
      'Resources and contact details for journalists, editors and institutions writing about MEHRÉ.',
    image: 'assets/images/covers/mehre-cover-issue-07.webp',
    imageAlt: 'The MEHRÉ issue 07 cover portrait in ivory and gold.',
    metaTitle: 'Press — MEHRÉ',
    metaDescription:
      'Press information for MEHRÉ, a premium Pakistani fashion, beauty, culture and lifestyle publication. Contact the press desk and request visual assets.',
    sections: [
      {
        heading: 'About MEHRÉ',
        paragraphs: [
          'MEHRÉ is a digital fashion, beauty, culture and lifestyle magazine built around Pakistani subjects, makers and cities. It publishes reported features, service journalism, criticism, photography and shopping guides.',
          'MEHRÉ is a fictional editorial demonstration created as a design and development project by Jawad Iftikhar. References to contributors, issues, products and prices are illustrative unless explicitly stated otherwise.',
        ],
      },
      {
        heading: 'Founding editor',
        paragraphs: [
          'Zara Kamran is the fictional founding editor of MEHRÉ. She is not a real person. Please do not attribute quotes or biographical claims to her outside the world of this demonstration.',
        ],
      },
      {
        heading: 'Visual assets',
        paragraphs: [
          'Original visual assets created for MEHRÉ are claimed as website assets by Jawad Iftikhar. Press use requires prior written permission. To request a file, contact the press desk with the intended publication, context and deadline.',
        ],
      },
      {
        heading: 'Interviews and comment',
        paragraphs: [
          'The editorial desk can provide comment on Pakistani fashion, media, craft and the design of this publication. We do not provide comment on behalf of brands or designers referenced on the site.',
        ],
      },
    ],
    contactLabel: 'Press enquiries',
    contactEmail: 'press@mehre.example',
    note: 'MEHRÉ has no office phone line. Please use email.',
  },
  {
    slug: 'careers',
    eyebrow: 'Work with us · Careers',
    title: 'Build something',
    italicWord: 'considered.',
    intro:
      'MEHRÉ is a small, independent editorial studio. We look for people who are curious, rigorous and generous with their craft.',
    image: 'assets/images/lifestyle/creative-studio-01.webp',
    imageAlt: 'A warm shared design studio with young Pakistani creatives at work.',
    metaTitle: 'Careers — MEHRÉ',
    metaDescription:
      'Working with MEHRÉ: the kinds of roles we build, how we hire and how to introduce yourself. No live vacancies are currently listed.',
    sections: [
      {
        heading: 'Current openings',
        paragraphs: [
          'There are no live paid vacancies listed at present. This page is not a job board, and we will not invent roles to look busy.',
          'We keep a note of strong introductions for future editorial, design and production work. If you would like to be considered, send a short note and a relevant portfolio rather than a generic CV.',
        ],
      },
      {
        heading: 'How we work',
        list: [
          'Small teams with real ownership of the work.',
          'Clear commissioning and fair payment for contributors.',
          'Time to report, edit and look at the images properly.',
          'No after-hours heroics as a substitute for planning.',
          'Honest feedback, including when something is not working.',
        ],
      },
      {
        heading: 'What we value',
        paragraphs: [
          'We care about specificity, craft and an ability to see a subject from more than one angle. We are not looking for people who can produce a lot quickly at the expense of care. We are looking for people who can make something worth keeping.',
        ],
      },
      {
        heading: 'How to introduce yourself',
        paragraphs: [
          'Email a short note (under 300 words), three relevant work samples and a link to a portfolio. Tell us what you would like to make or do, and what you are good at. We read every note, though we cannot always reply individually.',
          'MEHRÉ is a fictional demonstration publication. No real vacancies, internships or fellowships are offered through this site.',
        ],
      },
    ],
    contactLabel: 'Introductions',
    contactEmail: 'studio@mehre.example',
  },
]

export const getInfoPage = (slug: string) => infoPages.find((page) => page.slug === slug)
