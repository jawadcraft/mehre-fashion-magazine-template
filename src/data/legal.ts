export interface LegalSection {
  heading: string
  paragraphs?: string[]
  list?: string[]
  ownership?: boolean
}

export interface LegalDoc {
  slug: string
  title: string
  eyebrow: string
  updated: string
  intro: string
  sections: LegalSection[]
  contact: { label: string; email: string }
}

export const OWNERSHIP_STATEMENT =
  'All original visual assets, editorial imagery, fashion photography, artwork, and graphics created specifically for MEHRÉ are commissioned and generated for this publication and are claimed as website assets by Jawad Iftikhar, the creator and owner of MEHRÉ. These visual assets are protected by applicable intellectual property laws. Unauthorized copying, reproduction, redistribution, or commercial reuse is prohibited without prior written permission from the rights holder.'

const demoNotice =
  'This policy is an illustrative template for a fictional demonstration publication. It is not legal advice and should be reviewed by a qualified adviser before being used commercially.'

export const legalDocs: LegalDoc[] = [
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    eyebrow: 'Legal · Privacy',
    updated: '1 December 2026',
    intro:
      'MEHRÉ is designed to work without a backend. This policy explains what is stored in your browser, what is not collected and how to remove your data.',
    sections: [
      {
        heading: 'The short version',
        paragraphs: [
          'This demonstration site does not have a server, user accounts, analytics or advertising trackers. Newsletter subscriptions, bookmarks, reading preferences and theme choices are stored in your browser using localStorage. Forms are simulated on the client and do not transmit data.',
        ],
      },
      {
        heading: 'What is stored locally',
        list: [
          'Theme preference (light or dark reading mode).',
          'Reading text-size preference.',
          'Article bookmarks.',
          'Newsletter demo subscriptions, including email address and selected preferences.',
          'Recent search terms.',
        ],
      },
      {
        heading: 'What is not collected',
        paragraphs: [
          'We do not collect names, payment details, precise location data or browsing history on a server. We do not use third-party analytics, advertising pixels or tracking cookies. Contact and newsletter forms do not send data to an external service.',
        ],
      },
      {
        heading: 'How to remove your data',
        paragraphs: [
          'You can remove newsletter data from the newsletter preferences page. You can clear bookmarks from any saved story or by clearing your browser storage. Clearing site data for this domain removes all locally stored information.',
        ],
      },
      {
        heading: 'External links',
        paragraphs: [
          'The site may link to external websites, including brand and social media pages. Those sites have their own privacy practices. MEHRÉ is not responsible for their content or data handling.',
        ],
      },
      {
        heading: 'Changes and contact',
        paragraphs: [
          'If this policy changes, the updated date at the top of this page will change. Questions about privacy can be sent to the editorial desk.',
          demoNotice,
        ],
      },
    ],
    contact: { label: 'Privacy enquiries', email: 'privacy@mehre.example' },
  },
  {
    slug: 'terms-and-conditions',
    title: 'Terms & Conditions',
    eyebrow: 'Legal · Terms',
    updated: '1 December 2026',
    intro:
      'These terms describe the basis on which you may use the MEHRÉ demonstration website and its content.',
    sections: [
      {
        heading: 'Using this site',
        paragraphs: [
          'By accessing MEHRÉ you agree to use the site lawfully and respectfully. The site is provided for reading, reference and demonstration purposes. It does not sell products or services and does not process payments.',
        ],
      },
      {
        heading: 'Editorial content',
        paragraphs: [
          'MEHRÉ publishes editorial content about Pakistani fashion, beauty, culture and lifestyle. Some names, contributor profiles, products and prices are fictional editorial examples and are labelled as such. References to real brands are independent and do not imply sponsorship, endorsement or collaboration.',
        ],
      },
      {
        heading: 'Intellectual property',
        paragraphs: [
          'The MEHRÉ name, design, written content and original visual assets are protected by applicable intellectual property laws. You may read, share links to and quote short extracts for commentary or review with attribution. You may not reproduce substantial parts of the site, republish articles or use the visual assets without written permission.',
        ],
      },
      {
        heading: 'Acceptable use',
        list: [
          'Do not attempt to disrupt or compromise the site.',
          'Do not scrape or republish the archive in bulk.',
          'Do not misrepresent MEHRÉ content as your own or as a real publication’s reporting.',
          'Do not use the site to harass, defame or impersonate any person.',
        ],
      },
      {
        heading: 'Availability and disclaimers',
        paragraphs: [
          'The site is provided on an “as is” basis. We aim to keep it accurate and available, but we do not guarantee uninterrupted access or that every detail is current. Nothing on the site is professional, medical, financial or legal advice.',
          demoNotice,
        ],
      },
      {
        heading: 'Changes',
        paragraphs: [
          'We may update these terms as the site develops. The version published on this page is the current version. Continued use of the site after a change indicates acceptance of the updated terms.',
        ],
      },
    ],
    contact: { label: 'General enquiries', email: 'letters@mehre.example' },
  },
  {
    slug: 'cookie-policy',
    title: 'Cookie Policy',
    eyebrow: 'Legal · Cookies',
    updated: '1 December 2026',
    intro:
      'MEHRÉ does not use advertising or analytics cookies. This page explains the browser storage the site relies on to make its features work.',
    sections: [
      {
        heading: 'Cookies and local storage',
        paragraphs: [
          'Cookies are small files placed by a website on your device. Local storage is a similar browser feature that stores data without sending it with every request. MEHRÉ uses local storage, not tracking cookies.',
        ],
      },
      {
        heading: 'What we store',
        list: [
          'mehre-library — theme, reading size, bookmarks, newsletter demo subscription and recent searches.',
        ],
      },
      {
        heading: 'Why we store it',
        paragraphs: [
          'These values make the site usable across visits: your saved stories remain saved, your reading theme is remembered, and newsletter preferences can be edited. They are not used for advertising, profiling or analytics.',
        ],
      },
      {
        heading: 'Managing your data',
        paragraphs: [
          'You can remove newsletter data from the preferences page, remove bookmarks from any story, or clear all site data through your browser settings. Blocking local storage may prevent bookmarks, theme persistence and newsletter preferences from working.',
        ],
      },
      {
        heading: 'Third parties',
        paragraphs: [
          'The demonstration site does not embed third-party analytics, advertising or social tracking scripts. External links open other websites with their own policies.',
        ],
      },
    ],
    contact: { label: 'Privacy enquiries', email: 'privacy@mehre.example' },
  },
  {
    slug: 'copyright',
    title: 'Copyright',
    eyebrow: 'Legal · Copyright',
    updated: '1 December 2026',
    intro:
      'MEHRÉ is an original editorial publication. This page sets out the copyright and ownership position for the website and its visual assets.',
    sections: [
      {
        heading: 'Copyright notice',
        paragraphs: [
          '© 2026 MEHRÉ. All rights reserved. MEHRÉ is a fictional editorial demonstration created and owned by Jawad Iftikhar. Original text, design, layout and visual assets are protected by applicable intellectual property laws.',
        ],
      },
      {
        heading: 'Visual asset ownership',
        ownership: true,
        paragraphs: [],
      },
      {
        heading: 'Website content',
        paragraphs: [
          'The articles, interviews, essays, captions, editorial notes, design system and site structure are original works created for MEHRÉ. You may share links and quote short extracts with clear attribution. Republishing full articles, substantial extracts, or the site design without written permission is not permitted.',
        ],
      },
      {
        heading: 'Article reproduction',
        paragraphs: [
          'Requests to reproduce an article, translate it, include it in a publication or use it for teaching should be sent in writing. We consider reasonable requests, but permission is not automatic and may carry conditions on credit, context and formatting.',
        ],
      },
      {
        heading: 'Trademarks and third-party material',
        paragraphs: [
          'Brand names, designer names, trademarks and logos referenced on the site remain the property of their respective owners. MEHRÉ does not claim ownership of third-party trademarks, designer logos, copyrighted collections or assets it does not own. References are editorial and do not imply endorsement or partnership.',
          'There are no downloaded stock photographs on this site. All visual assets used were created specifically for MEHRÉ.',
        ],
      },
      {
        heading: 'Licensing enquiries',
        paragraphs: [
          'For permission to use an image, article or part of the MEHRÉ design, contact the licensing desk with the intended use, audience, duration and territory.',
        ],
      },
    ],
    contact: { label: 'Licensing and permissions', email: 'licensing@mehre.example' },
  },
  {
    slug: 'licensing',
    title: 'Licensing',
    eyebrow: 'Legal · Licensing',
    updated: '1 December 2026',
    intro:
      'How MEHRÉ’s original visual and editorial assets may be used, and how to request permission.',
    sections: [
      {
        heading: 'Visual asset ownership',
        ownership: true,
        paragraphs: [],
      },
      {
        heading: 'Editorial content licensing',
        paragraphs: [
          'MEHRÉ articles, captions and editorial notes are available for limited quotation with attribution. Full-article syndication, translation, book use, brand campaigns or educational packs require a written licence. Licensing fees, where applicable, support the writers and image-makers involved.',
        ],
      },
      {
        heading: 'Image licensing',
        paragraphs: [
          'Images must not be downloaded, cropped, recoloured, used as reference for other photography, or incorporated into advertising without written permission. Approval is specific to the stated use, duration and territory and does not transfer ownership.',
        ],
      },
      {
        heading: 'Permitted uses',
        list: [
          'Linking to a story and quoting a short extract with attribution.',
          'Sharing an official MEHRÉ link on social media.',
          'Academic citation that does not reproduce the full work.',
          'Press reference to the publication with accurate description.',
        ],
      },
      {
        heading: 'Third-party licences',
        paragraphs: [
          'MEHRÉ uses open-source software, typefaces and icon libraries under their respective licences. Fonts are Cormorant Garamond and Manrope, served from locally bundled open-source packages under the SIL Open Font License. Icons are from Lucide React and are used under the ISC licence. These licences do not grant rights to MEHRÉ’s editorial content or visual assets.',
        ],
      },
      {
        heading: 'Request permission',
        paragraphs: [
          'Send a request with the asset reference, intended use, publication or platform, audience, duration and territory. We aim to respond within ten working days. Permission is not granted until confirmed in writing.',
        ],
      },
    ],
    contact: { label: 'Licensing desk', email: 'licensing@mehre.example' },
  },
  {
    slug: 'editorial-policy',
    title: 'Editorial Policy',
    eyebrow: 'Standards · Editorial',
    updated: '1 December 2026',
    intro:
      'The principles that guide what MEHRÉ publishes, how we credit work and how we separate editorial from commercial activity.',
    sections: [
      {
        heading: 'Accuracy and context',
        paragraphs: [
          'We aim to report accurately, name our sources where appropriate, and distinguish observation from opinion. We do not invent quotes, statistics, collaborations, product availability or endorsements. Where information cannot be verified, we say so rather than filling the gap.',
        ],
      },
      {
        heading: 'Fictional editorial examples',
        paragraphs: [
          'MEHRÉ is a demonstration publication. Contributor profiles, designer studios, some products and some prices are clearly labelled fictional editorial examples. They exist to demonstrate the publication’s design and content architecture. Real brands are covered independently, with no implied sponsorship or endorsement.',
        ],
      },
      {
        heading: 'Independence and sponsored content',
        paragraphs: [
          'Editorial decisions are made by the editorial desk. Commercial partners do not see, approve or veto editorial coverage. Any sponsored content is clearly labelled at the top of the page and visually distinguished from editorial. We do not accept payment for a positive review, ranking or inclusion in a curated list.',
        ],
      },
      {
        heading: 'Affiliate links and products',
        paragraphs: [
          'This demonstration does not use affiliate links, product checkout or conversion tracking. Shopping guides use illustrative prices and fictional sample labels. Where real brands are discussed, no product availability or current price is claimed. Readers should verify commercial information directly with the brand.',
        ],
      },
      {
        heading: 'Images and credit',
        paragraphs: [
          'All visual assets used on this site were created specifically for MEHRÉ and are claimed by the publication. We do not use downloaded stock photography. Image captions credit the context of the photograph and identify when an image is an editorial illustration rather than reportage.',
        ],
      },
      {
        heading: 'Corrections and accountability',
        paragraphs: [
          'When we get something wrong, we correct it clearly and promptly. Corrections are noted at the foot of the article with the date and nature of the change. Substantive corrections are also recorded on the corrections policy page. We welcome readers’ scrutiny.',
        ],
      },
      {
        heading: 'Independence from platforms',
        paragraphs: [
          'MEHRÉ’s editorial judgement is not for sale to platforms, public-relations agencies or advertisers. We do not trade coverage for access, invitations or gifts. Where a press trip or hosted experience informs a story, that support is disclosed in the relevant piece.',
        ],
      },
    ],
    contact: { label: 'Editorial desk', email: 'editorial@mehre.example' },
  },
  {
    slug: 'disclaimer',
    title: 'Disclaimer',
    eyebrow: 'Legal · Disclaimer',
    updated: '1 December 2026',
    intro:
      'The limits of what MEHRÉ’s editorial content can promise, and how to read recommendations responsibly.',
    sections: [
      {
        heading: 'General information only',
        paragraphs: [
          'MEHRÉ publishes journalism, criticism and opinion for general information and enjoyment. Nothing on the site is professional advice — including medical, dermatological, financial, legal or safety advice. Always consult a qualified professional for your own circumstances.',
        ],
      },
      {
        heading: 'Beauty and wellness',
        paragraphs: [
          'Skincare, beauty and wellness articles describe general practices and editorial opinions. They are not diagnoses or treatment plans. Patch-test products, check ingredients if you have allergies, and seek medical advice for persistent skin or health concerns.',
        ],
      },
      {
        heading: 'Prices and products',
        paragraphs: [
          'Shopping guides and product mentions are illustrative editorial examples unless a price is explicitly marked as verified. Prices, availability and formulations change. MEHRÉ does not sell products and does not operate a checkout. No purchase link on this site is a live commercial offer.',
        ],
      },
      {
        heading: 'Brands and third parties',
        paragraphs: [
          'References to real brands, designers, venues and organisations are editorial. They do not imply sponsorship, collaboration or endorsement. MEHRÉ is not responsible for the content, products or practices of external websites.',
        ],
      },
      {
        heading: 'Fictional demonstration',
        paragraphs: [
          'MEHRÉ is a design and development demonstration. Some articles, people, studios, products and events are fictional and are identified as such. Any resemblance in fictional profiles to real persons is coincidental.',
        ],
      },
    ],
    contact: { label: 'General enquiries', email: 'letters@mehre.example' },
  },
  {
    slug: 'corrections-policy',
    title: 'Corrections Policy',
    eyebrow: 'Standards · Corrections',
    updated: '1 December 2026',
    intro:
      'How to tell us we have got something wrong, and what we do about it.',
    sections: [
      {
        heading: 'Our commitment',
        paragraphs: [
          'MEHRÉ aims to be accurate. When a factual error is identified, we correct it promptly and transparently rather than quietly rewriting the record. Corrections are part of the publication, not an embarrassment.',
        ],
      },
      {
        heading: 'How to submit a correction',
        paragraphs: [
          'Email the editorial desk with the article title or URL, the specific statement you believe is inaccurate, the evidence you can share and your contact details. Please do not send a general complaint without the specific passage.',
        ],
      },
      {
        heading: 'What happens next',
        list: [
          'We acknowledge the request and review the source material.',
          'If a correction is warranted, we update the article and add a dated note at the foot of the piece.',
          'If the point is disputed rather than incorrect, we consider adding a clarification or a response.',
          'If we conclude the original is accurate, we explain why to the person who raised it.',
        ],
      },
      {
        heading: 'Timelines',
        paragraphs: [
          'We aim to acknowledge correction requests within three working days and resolve straightforward factual errors within ten working days. Complex requests may take longer; we will keep you informed.',
        ],
      },
      {
        heading: 'Serious errors',
        paragraphs: [
          'For significant errors, we may add an editor’s note at the top of the article, update the headline or summary, or withdraw the piece if it cannot be made accurate. We do not delete articles silently.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: [
          'Corrections are handled by the editorial desk. This site is a demonstration; no live corrections process is operated, but the contact below illustrates how it would work.',
        ],
      },
    ],
    contact: { label: 'Corrections', email: 'corrections@mehre.example' },
  },
]

export const getLegalDoc = (slug: string) => legalDocs.find((doc) => doc.slug === slug)
