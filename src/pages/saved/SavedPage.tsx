import { Link } from 'react-router-dom'
import { Bookmark, Trash2 } from 'lucide-react'
import { getArticle } from '../../data/articles'
import { useLibraryStore } from '../../store/useLibraryStore'
import { usePageMeta } from '../../hooks/usePageMeta'
import { ArticleCard } from '../../components/editorial/ArticleCard'
import { EmptyState } from '../../components/editorial/SectionHeading'
import { Reveal } from '../../components/shared/Reveal'
import { ArrowLink } from '../../components/shared/Links'

export const SavedPage = () => {
  const bookmarks = useLibraryStore((state) => state.bookmarks)
  const savedArticles = bookmarks
    .map((slug) => getArticle(slug))
    .filter((article) => Boolean(article))

  usePageMeta({
    title: 'Your Reading List — MEHRÉ',
    description:
      'The stories you have saved to your MEHRÉ reading list. Bookmarks are stored locally in this browser.',
    path: '/saved',
  })

  return (
    <div className="saved-page">
      <header className="page-masthead container">
        <p className="eyebrow">Your reading list · {savedArticles.length} saved</p>
        <h1>
          Saved for <em>later.</em>
        </h1>
        <div className="page-masthead__side">
          <p>
            A quiet place for the stories you want to return to. Saved locally in this browser, so
            your list stays yours.
          </p>
          <span className="page-masthead__folio">Local · No account needed</span>
        </div>
      </header>

      <div className="container saved-body">
        {savedArticles.length > 0 ? (
          <>
            <div className="saved-toolbar">
              <span>
                <Bookmark size={14} strokeWidth={1.5} aria-hidden="true" /> {savedArticles.length}{' '}
                {savedArticles.length === 1 ? 'story' : 'stories'}
              </span>
              <p>Bookmarks can be removed from any story page or from this list.</p>
            </div>
            <div className="saved-grid">
              {savedArticles.map((article, index) =>
                article ? (
                  <Reveal key={article.slug} delay={(index % 3) * 0.05}>
                    <ArticleCard article={article} variant="standard" />
                  </Reveal>
                ) : null,
              )}
            </div>
          </>
        ) : (
          <EmptyState
            title="Nothing saved yet."
            text="When a story deserves a second read, use the bookmark button on the story page or in the story header. Your list will appear here."
            action={
              <div className="saved-empty-actions">
                <Link to="/stories" className="button button--primary">
                  Browse the archive
                </Link>
                <Link to="/editors-picks" className="button button--outline">
                  Start with Editor’s Picks
                </Link>
              </div>
            }
          />
        )}

        <div className="saved-note">
          <Trash2 size={15} strokeWidth={1.4} aria-hidden="true" />
          <p>
            This list is stored in your browser using localStorage. It is not synced to a server and
            will disappear if you clear your site data. <ArrowLink to="/editorial-policy">How we work</ArrowLink>
          </p>
        </div>
      </div>
    </div>
  )
}
