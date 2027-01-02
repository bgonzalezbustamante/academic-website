import type { Metadata } from 'next'
import Link from 'next/link'

import { releases } from '@/lib/releases'

type Props = {
  searchParams: Promise<{ page?: string | string[] }>
}

const RELEASES_PER_PAGE = 3
const TOTAL_PAGES = Math.max(
  1,
  Math.ceil(releases.length / RELEASES_PER_PAGE)
)

// Anything that is not a page number opens the first page, and a number past
// the end opens the last one.
async function getCurrentPage(searchParams: Props['searchParams']) {
  const { page } = await searchParams
  const requested = Number.parseInt(
    (Array.isArray(page) ? page[0] : page) ?? '1',
    10
  )

  return requested > 0 ? Math.min(requested, TOTAL_PAGES) : 1
}

function getPageHref(page: number) {
  return page > 1 ? `/release-notes?page=${page}` : '/release-notes'
}

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const currentPage = await getCurrentPage(searchParams)

  return {
    title:
      currentPage > 1
        ? `Release notes (page ${currentPage})`
        : 'Release notes',
    description:
      'Plain-language release history for the academic website, with technical implementation details kept in the repository changelogs.',
    alternates: {
      canonical: getPageHref(currentPage),
    },
  }
}

export default async function ReleaseNotesPage({ searchParams }: Props) {
  const currentPage = await getCurrentPage(searchParams)
  const start = (currentPage - 1) * RELEASES_PER_PAGE
  const visibleReleases = releases.slice(start, start + RELEASES_PER_PAGE)

  return (
    <section className="page-section">
      <div className="site-shell">
        <div className="release-notes-page-heading">
          <p className="eyebrow">Release notes</p>
          <h1>What changed between versions</h1>
          <p className="page-lead">
          A plain-language history of the academic website, focused on features
          and behaviour rather than implementation details. Technical v6 changes
          are recorded in the{' '}
          <a
            href="https://github.com/bgonzalezbustamante/academic-website/blob/main/CHANGELOG.md"
            target="_blank"
            rel="noreferrer"
          >
            academic-website CHANGELOG
          </a>
          . Detailed pre-v6 changes remain in the{' '}
          <a
            href="https://github.com/bgonzalezbustamante/academic-kickstart/blob/master/CHANGELOG.md"
            target="_blank"
            rel="noreferrer"
          >
            academic-kickstart CHANGELOG
          </a>
          .
          </p>
        </div>

        <div className="release-list">
          {visibleReleases.map((release) => (
            <article className="release-card" key={release.version}>
              <div className="release-heading">
                <div>
                  <div className="release-title-row">
                    <h2>
                      {release.version} &quot;{release.codename}&quot;
                    </h2>

                    {release.status && (
                      <span className="release-badge">
                        {release.status}
                      </span>
                    )}
                  </div>

                  <p className="release-comparison">
                    {release.comparison}
                  </p>
                </div>

                <span className="release-date">
                  {release.releasedOn}
                </span>
              </div>

              <p className="release-summary">
                {release.summary}
              </p>

              <div className="release-sections">
                {release.sections.map((section) => (
                  <section
                    className="release-section"
                    key={section.title}
                  >
                    <h3>{section.title}</h3>
                    <ul>
                      {section.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>

              {release.version === 'v5.4.9 and earlier' && (
                <p className="release-history-link">
                  <Link
                    href="https://github.com/bgonzalezbustamante/academic-kickstart"
                    target="_blank"
                  >
                    Open the predecessor repository
                  </Link>
                </p>
              )}
            </article>
          ))}
        </div>

        {TOTAL_PAGES > 1 && (
          <nav
            className="publication-pagination release-pagination"
            aria-label="Release notes pagination"
          >
            <p>
              Page {currentPage} of {TOTAL_PAGES}
            </p>
            <div className="publication-pagination-controls">
              {currentPage > 1 && (
                <Link href={getPageHref(currentPage - 1)} rel="prev">
                  Previous
                </Link>
              )}
              {currentPage < TOTAL_PAGES && (
                <Link href={getPageHref(currentPage + 1)} rel="next">
                  Next
                </Link>
              )}
            </div>
          </nav>
        )}
      </div>
    </section>
  )
}
