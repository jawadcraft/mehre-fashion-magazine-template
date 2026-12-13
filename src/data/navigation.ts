import type { NavItem } from '../types'

export const primaryNav: NavItem[] = [
  {
    label: 'Fashion',
    path: '/fashion',
    children: [
      { label: 'Luxury Pret', path: '/fashion/luxury-pret' },
      { label: 'Bridal', path: '/fashion/bridal' },
      { label: 'Formal Wear', path: '/fashion/formal-wear' },
      { label: 'Lawn', path: '/fashion/lawn' },
      { label: 'Eastern Wear', path: '/fashion/eastern-wear' },
      { label: 'Western Wear', path: '/fashion/western-wear' },
      { label: 'Men’s Fashion', path: '/fashion/mens-fashion' },
      { label: 'Jewelry', path: '/fashion/jewelry' },
      { label: 'Accessories', path: '/fashion/accessories' },
      { label: 'Trends', path: '/fashion/fashion-trends' },
    ],
  },
  {
    label: 'Beauty',
    path: '/beauty',
    children: [
      { label: 'Skincare', path: '/beauty/skincare' },
      { label: 'Makeup', path: '/beauty/makeup' },
      { label: 'Haircare', path: '/beauty/haircare' },
      { label: 'Fragrance', path: '/beauty/fragrance' },
      { label: 'Beauty Trends', path: '/beauty/beauty-trends' },
      { label: 'Wellness', path: '/wellness' },
    ],
  },
  {
    label: 'Culture',
    path: '/culture',
    children: [
      { label: 'Arts', path: '/culture/arts' },
      { label: 'Music', path: '/culture/music' },
      { label: 'Film', path: '/culture/film' },
      { label: 'Heritage', path: '/culture/heritage' },
      { label: 'Entertainment', path: '/entertainment' },
      { label: 'Celebrity', path: '/celebrity' },
    ],
  },
  {
    label: 'Lifestyle',
    path: '/lifestyle',
    children: [
      { label: 'Home & Décor', path: '/lifestyle/home-decor' },
      { label: 'Food', path: '/lifestyle/food' },
      { label: 'Travel', path: '/lifestyle/travel' },
      { label: 'Relationships', path: '/lifestyle/relationships' },
      { label: 'Career', path: '/lifestyle/career' },
    ],
  },
  { label: 'Designers', path: '/designers' },
  { label: 'Shopping', path: '/shopping-guides' },
  { label: 'Stories', path: '/stories' },
]

export const indexNav = [
  {
    title: 'Read',
    links: [
      { label: 'All Stories', path: '/stories' },
      { label: 'Featured', path: '/featured' },
      { label: 'Editor’s Picks', path: '/editors-picks' },
      { label: 'Trending', path: '/trending' },
      { label: 'The Covers', path: '/covers' },
      { label: 'Search', path: '/search' },
    ],
  },
  {
    title: 'Fashion',
    links: [
      { label: 'Luxury Pret', path: '/fashion/luxury-pret' },
      { label: 'Bridal', path: '/fashion/bridal' },
      { label: 'Lawn', path: '/fashion/lawn' },
      { label: 'Formal Wear', path: '/fashion/formal-wear' },
      { label: 'Men’s Fashion', path: '/fashion/mens-fashion' },
      { label: 'Jewelry', path: '/fashion/jewelry' },
    ],
  },
  {
    title: 'Worlds',
    links: [
      { label: 'Beauty', path: '/beauty' },
      { label: 'Wellness', path: '/wellness' },
      { label: 'Culture', path: '/culture' },
      { label: 'Lifestyle', path: '/lifestyle' },
      { label: 'Travel', path: '/lifestyle/travel' },
      { label: 'Food', path: '/lifestyle/food' },
    ],
  },
  {
    title: 'Discover',
    links: [
      { label: 'Designers', path: '/designers' },
      { label: 'Brands', path: '/brands' },
      { label: 'Shopping Guides', path: '/shopping-guides' },
      { label: 'Contributors', path: '/authors' },
      { label: 'The Magazine', path: '/covers' },
      { label: 'Newsletter', path: '/newsletter' },
    ],
  },
]

export const footerNav = {
  Read: [
    { label: 'All Stories', path: '/stories' },
    { label: 'Featured', path: '/featured' },
    { label: 'Trending', path: '/trending' },
    { label: 'Editor’s Picks', path: '/editors-picks' },
    { label: 'The Covers', path: '/covers' },
    { label: 'Contributors', path: '/authors' },
  ],
  Fashion: [
    { label: 'Luxury Pret', path: '/fashion/luxury-pret' },
    { label: 'Bridal', path: '/fashion/bridal' },
    { label: 'Lawn', path: '/fashion/lawn' },
    { label: 'Formal Wear', path: '/fashion/formal-wear' },
    { label: 'Jewelry', path: '/fashion/jewelry' },
    { label: 'Designers', path: '/designers' },
  ],
  Worlds: [
    { label: 'Beauty', path: '/beauty' },
    { label: 'Wellness', path: '/wellness' },
    { label: 'Culture', path: '/culture' },
    { label: 'Lifestyle', path: '/lifestyle' },
    { label: 'Shopping Guides', path: '/shopping-guides' },
    { label: 'Brands', path: '/brands' },
  ],
  MEHRÉ: [
    { label: 'About', path: '/about' },
    { label: 'Editorial Team', path: '/editorial-team' },
    { label: 'Contact', path: '/contact' },
    { label: 'Advertise', path: '/advertise' },
    { label: 'Write for Us', path: '/write-for-us' },
    { label: 'Partnerships', path: '/partnerships' },
    { label: 'Press', path: '/press' },
    { label: 'Careers', path: '/careers' },
  ],
}

export const legalNav = [
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Terms & Conditions', path: '/terms-and-conditions' },
  { label: 'Cookie Policy', path: '/cookie-policy' },
  { label: 'Copyright', path: '/copyright' },
  { label: 'Licensing', path: '/licensing' },
  { label: 'Editorial Policy', path: '/editorial-policy' },
  { label: 'Disclaimer', path: '/disclaimer' },
  { label: 'Corrections', path: '/corrections-policy' },
]

export const cities = [
  'Lahore',
  'Karachi',
  'Islamabad',
  'Multan',
  'Hunza',
  'Peshawar',
  'Faisalabad',
  'Quetta',
  'Sialkot',
  'Hyderabad',
]

export const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'Pinterest', href: 'https://www.pinterest.com/' },
  { label: 'YouTube', href: 'https://www.youtube.com/' },
  { label: 'X', href: 'https://x.com/' },
]
