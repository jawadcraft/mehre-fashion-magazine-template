import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { latestArticles } from '../data/articles'
import { ArticleCard } from '../components/editorial/ArticleCard'
import { Motif } from '../components/shared/Brand'
import { usePageMeta } from '../hooks/usePageMeta'

export const NotFoundPage = () => {
  usePageMeta({
    title: 'Page not found — MEHRÉ',
    description: 'The page you are looking for could not be found. Return to the MEHRÉ archive.',
    path: '/404',
  })

  return (
    <div className="not-found-page">
      <div className="container not-found">
        <Motif />
        <p className="not-found__code">404</p>
        <h1>
          A page turned <em>elsewhere.</em>
        </h1>
        <p className="not-found__text">
          The story, issue or section you are looking for has moved out of this edition. The archive
          is still open.
        </p>
        <div className="not-found__actions">
          <Link to="/" className="button button--primary">
            <ArrowLeft size={15} strokeWidth={1.5} /> Back to the cover
          </Link>
          <Link to="/stories" className="button button--outline">
            Browse all stories
          </Link>
        </div>
      </div>
      <section className="section not-found__stories">
        <div className="container">
          <p className="eyebrow">Try one of these</p>
          <div className="category-grid">
            {latestArticles.slice(0, 3).map((article) => (
              <ArticleCard key={article.slug} article={article} variant="standard" />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
