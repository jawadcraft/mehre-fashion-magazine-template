import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { currentIssue } from '../../data/magazineIssues'
import { Motif } from '../shared/Brand'

export const AnnouncementBar = () => (
  <div className="announcement" role="region" aria-label="Issue announcement">
    <div className="announcement__inner">
      <span className="announcement__issue">Issue {currentIssue.number}</span>
      <span className="announcement__rule" aria-hidden="true" />
      <p>
        <em>The Craft Issue.</em> Inside: the hands behind Pakistani couture, and a new language of
        luxury.
      </p>
      <Link to="/covers/issue-07-the-craft-issue" className="announcement__link">
        Read the issue <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" />
      </Link>
      <Motif className="announcement__motif" />
    </div>
  </div>
)
