import Link from 'next/link'
import { SanityPhoto } from './SanityPhoto'
import { longDate } from '@/lib/format'
import type { ArticleSummary } from '@/lib/queries'

export function NewsCard({ article, large }: { article: ArticleSummary; large?: boolean }) {
  return (
    <Link href={`/notizie/${article.slug}`} className="news-card">
      <div className="news-card__photo">
        <SanityPhoto
          image={article.cover}
          alt=""
          sizes={large ? '(max-width: 860px) 100vw, 50vw' : '(max-width: 560px) 100vw, (max-width: 860px) 50vw, 33vw'}
        />
      </div>
      <div className="news-card__body">
        <div className="news-card__date">{longDate(article.date)}</div>
        <h3 className="display">{article.title}</h3>
        {article.summary ? <p className="news-card__summary">{article.summary}</p> : null}
      </div>
    </Link>
  )
}
