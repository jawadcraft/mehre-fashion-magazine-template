import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { Layout } from './components/layout/Layout'
import { HomePage } from './pages/home/HomePage'

const StoriesPage = lazy(() =>
  import('./pages/stories/StoriesPage').then((module) => ({ default: module.StoriesPage })),
)
const ArticlePage = lazy(() =>
  import('./pages/stories/ArticlePage').then((module) => ({ default: module.ArticlePage })),
)
const FeaturedPage = lazy(() =>
  import('./pages/stories/CollectionPages').then((module) => ({ default: module.FeaturedPage })),
)
const TrendingPage = lazy(() =>
  import('./pages/stories/CollectionPages').then((module) => ({ default: module.TrendingPage })),
)
const EditorsPicksPage = lazy(() =>
  import('./pages/stories/CollectionPages').then((module) => ({
    default: module.EditorsPicksPage,
  })),
)
const CoversPage = lazy(() =>
  import('./pages/covers/CoversPage').then((module) => ({ default: module.CoversPage })),
)
const IssuePage = lazy(() =>
  import('./pages/covers/CoversPage').then((module) => ({ default: module.IssuePage })),
)
const AuthorsPage = lazy(() =>
  import('./pages/authors/AuthorsPage').then((module) => ({ default: module.AuthorsPage })),
)
const AuthorPage = lazy(() =>
  import('./pages/authors/AuthorsPage').then((module) => ({ default: module.AuthorPage })),
)
const CategoryPage = lazy(() =>
  import('./pages/categories/CategoryPage').then((module) => ({ default: module.CategoryPage })),
)
const FashionHubPage = lazy(() =>
  import('./pages/categories/FashionHubPage').then((module) => ({
    default: module.FashionHubPage,
  })),
)
const BeautyHubPage = lazy(() =>
  import('./pages/categories/SectionHubs').then((module) => ({ default: module.BeautyHubPage })),
)
const WellnessHubPage = lazy(() =>
  import('./pages/categories/SectionHubs').then((module) => ({ default: module.WellnessHubPage })),
)
const CultureHubPage = lazy(() =>
  import('./pages/categories/SectionHubs').then((module) => ({ default: module.CultureHubPage })),
)
const LifestyleHubPage = lazy(() =>
  import('./pages/categories/SectionHubs').then((module) => ({
    default: module.LifestyleHubPage,
  })),
)
const DesignersPage = lazy(() =>
  import('./pages/designers/DirectoryPages').then((module) => ({ default: module.DesignersPage })),
)
const DesignerPage = lazy(() =>
  import('./pages/designers/DirectoryPages').then((module) => ({ default: module.DesignerPage })),
)
const BrandsPage = lazy(() =>
  import('./pages/designers/DirectoryPages').then((module) => ({ default: module.BrandsPage })),
)
const BrandPage = lazy(() =>
  import('./pages/designers/DirectoryPages').then((module) => ({ default: module.BrandPage })),
)
const ShoppingGuidesPage = lazy(() =>
  import('./pages/shopping-guides/ShoppingPages').then((module) => ({
    default: module.ShoppingGuidesPage,
  })),
)
const ShoppingGuidePage = lazy(() =>
  import('./pages/shopping-guides/ShoppingPages').then((module) => ({
    default: module.ShoppingGuidePage,
  })),
)
const SearchPage = lazy(() =>
  import('./pages/search/SearchPage').then((module) => ({ default: module.SearchPage })),
)
const NewsletterPage = lazy(() =>
  import('./pages/newsletter/NewsletterPages').then((module) => ({
    default: module.NewsletterPage,
  })),
)
const NewsletterSuccessPage = lazy(() =>
  import('./pages/newsletter/NewsletterPages').then((module) => ({
    default: module.NewsletterSuccessPage,
  })),
)
const NewsletterPreferencesPage = lazy(() =>
  import('./pages/newsletter/NewsletterPages').then((module) => ({
    default: module.NewsletterPreferencesPage,
  })),
)
const AboutPage = lazy(() =>
  import('./pages/about/AboutPage').then((module) => ({ default: module.AboutPage })),
)
const EditorialTeamPage = lazy(() =>
  import('./pages/about/EditorialTeamPage').then((module) => ({
    default: module.EditorialTeamPage,
  })),
)
const ContactPage = lazy(() =>
  import('./pages/contact/ContactPage').then((module) => ({ default: module.ContactPage })),
)
const InfoPage = lazy(() =>
  import('./pages/about/InfoPage').then((module) => ({ default: module.InfoPage })),
)
const LegalPage = lazy(() =>
  import('./pages/legal/LegalPage').then((module) => ({ default: module.LegalPage })),
)
const SavedPage = lazy(() =>
  import('./pages/saved/SavedPage').then((module) => ({ default: module.SavedPage })),
)
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })),
)

export const App = () => (
  <MotionConfig reducedMotion="user">
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || undefined}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />

          <Route path="stories" element={<StoriesPage />} />
          <Route path="stories/:slug" element={<ArticlePage />} />
          <Route path="featured" element={<FeaturedPage />} />
          <Route path="trending" element={<TrendingPage />} />
          <Route path="editors-picks" element={<EditorsPicksPage />} />

          <Route path="covers" element={<CoversPage />} />
          <Route path="covers/:slug" element={<IssuePage />} />

          <Route path="authors" element={<AuthorsPage />} />
          <Route path="authors/:slug" element={<AuthorPage />} />

          <Route path="fashion" element={<FashionHubPage />} />
          <Route path="fashion/:slug" element={<CategoryPage />} />
          <Route path="beauty" element={<BeautyHubPage />} />
          <Route path="beauty/:slug" element={<CategoryPage />} />
          <Route path="wellness" element={<WellnessHubPage />} />
          <Route path="wellness/:slug" element={<CategoryPage />} />
          <Route path="lifestyle" element={<LifestyleHubPage />} />
          <Route path="lifestyle/:slug" element={<CategoryPage />} />
          <Route path="culture" element={<CultureHubPage />} />
          <Route path="culture/:slug" element={<CategoryPage />} />
          <Route path="entertainment" element={<CategoryPage slug="entertainment" />} />
          <Route path="celebrity" element={<CategoryPage slug="celebrity" />} />

          <Route path="designers" element={<DesignersPage />} />
          <Route path="designers/:slug" element={<DesignerPage />} />
          <Route path="brands" element={<BrandsPage />} />
          <Route path="brands/:slug" element={<BrandPage />} />

          <Route path="shopping-guides" element={<ShoppingGuidesPage />} />
          <Route path="shopping-guides/:slug" element={<ShoppingGuidePage />} />

          <Route path="search" element={<SearchPage />} />

          <Route path="newsletter" element={<NewsletterPage />} />
          <Route path="newsletter/success" element={<NewsletterSuccessPage />} />
          <Route path="newsletter/preferences" element={<NewsletterPreferencesPage />} />

          <Route path="about" element={<AboutPage />} />
          <Route path="editorial-team" element={<EditorialTeamPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="advertise" element={<InfoPage slug="advertise" />} />
          <Route path="write-for-us" element={<InfoPage slug="write-for-us" />} />
          <Route path="partnerships" element={<InfoPage slug="partnerships" />} />
          <Route path="press" element={<InfoPage slug="press" />} />
          <Route path="careers" element={<InfoPage slug="careers" />} />

          <Route path="privacy-policy" element={<LegalPage slug="privacy-policy" />} />
          <Route path="terms-and-conditions" element={<LegalPage slug="terms-and-conditions" />} />
          <Route path="cookie-policy" element={<LegalPage slug="cookie-policy" />} />
          <Route path="copyright" element={<LegalPage slug="copyright" />} />
          <Route path="licensing" element={<LegalPage slug="licensing" />} />
          <Route path="editorial-policy" element={<LegalPage slug="editorial-policy" />} />
          <Route path="disclaimer" element={<LegalPage slug="disclaimer" />} />
          <Route path="corrections-policy" element={<LegalPage slug="corrections-policy" />} />

          <Route path="saved" element={<SavedPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </MotionConfig>
)
