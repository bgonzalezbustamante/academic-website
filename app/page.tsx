import {
  faCode,
  faPalette,
  faRoute,
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import AcademicLinks from '@/components/academic-links'
import ExternalInlineLink from '@/components/external-inline-link'
import JsonLd from '@/components/json-ld'
import PositionList from '@/components/position-list'
import PresentationRoadmap from '@/components/presentation-roadmap'
import PublicWorkAnalyticsSection from '@/components/public-work-analytics'
import ProjectCard from '@/components/project-card'
import PublicationCard from '@/components/publication-card'
import ResearchPracticeCards from '@/components/research-practice-cards'
import SitePopulationProgress from '@/components/site-population-progress'
import { imageAssets } from '@/content/image-assets.generated'
import { siteProfile } from '@/content/site'
import { SOFTWARE_SETTINGS } from '@/content/software'
import { listPublicConferencePresentations } from '@/lib/conferences'
import { listPublicPapers } from '@/lib/publications'
import {
  listPublicProjects,
  orderPublicProjects,
} from '@/lib/projects'
import { getAbsoluteSiteUrl } from '@/lib/site-url'
import { listPublicTeaching } from '@/lib/teaching'
import { getPublicWorkAnalytics } from '@/lib/work-analytics'
export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
}

export const revalidate = 300

function getCurrentAmsterdamDateParts() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Amsterdam',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date())

  const value = Object.fromEntries(
    parts
      .filter((part) => part.type !== 'literal')
      .map((part) => [part.type, part.value])
  )

  return {
    year: Number(value.year),
    date: `${value.year}-${value.month}-${value.day}`,
  }
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteProfile.name,
  url: getAbsoluteSiteUrl('/'),
  image: getAbsoluteSiteUrl(imageAssets.profile.src),
  jobTitle: siteProfile.positions.map((position) => position.role),
  affiliation: siteProfile.positions.map((position) => ({
    '@type': 'Organization',
    name: position.institution,
    url: position.href,
  })),
  knowsAbout: siteProfile.researchAreas,
  sameAs: Object.values(siteProfile.links),
}

export default async function HomePage() {
  const currentAmsterdam = getCurrentAmsterdamDateParts()
  const currentYear = currentAmsterdam.year

  const [
    papersResult,
    projectsResult,
    presentationsResult,
    teachingResult,
    workAnalyticsResult,
  ] = await Promise.allSettled([
    listPublicPapers(),
    listPublicProjects(),
    listPublicConferencePresentations(),
    listPublicTeaching(),
    getPublicWorkAnalytics(currentYear),
  ])

  const publicationsAvailable = papersResult.status === 'fulfilled'
  const projectsAvailable = projectsResult.status === 'fulfilled'
  const conferencesAvailable =
    presentationsResult.status === 'fulfilled'
  const teachingAvailable = teachingResult.status === 'fulfilled'

  const papers = publicationsAvailable ? papersResult.value : []
  const projects = projectsAvailable ? projectsResult.value : []
  const presentations = conferencesAvailable
    ? presentationsResult.value
    : []
  const teaching = teachingAvailable ? teachingResult.value : []
  const workAnalytics =
    workAnalyticsResult.status === 'fulfilled'
      ? workAnalyticsResult.value
      : null

  const featuredPapers = papers
    .filter((paper) => paper.featured)
    .slice(0, 4)
  const featuredProjects = orderPublicProjects(
    projects.filter((project) => project.featured)
  )

  return (
    <>
      <section className="hero-section">
        <div className="site-shell profile-grid">
          <aside className="profile-aside">
            <div className="portrait-frame">
              <Image
                className="profile-portrait"
                src={imageAssets.profile.src}
                alt={siteProfile.name}
                width={imageAssets.profile.width}
                height={imageAssets.profile.height}
                sizes="(max-width: 480px) 112px, (max-width: 760px) 150px, 220px"
                unoptimized
                priority
              />
            </div>

            <AcademicLinks />

          </aside>

          <div className="profile-main">
            <p className="eyebrow">Academic profile</p>
            <h1 className="hero-name">{siteProfile.name}</h1>

            <PositionList />

            <div className="bio-copy">
              <p>
                Based in the Netherlands, I hold a{' '}
                <ExternalInlineLink href="https://www.ox.ac.uk/">
                  DPhil (PhD) in Politics from the University of Oxford
                </ExternalInlineLink>
                . My work bridges the fields of
                comparative politics, government and computational social
                science. I build large-scale text-as-data pipelines, deploy AI
                and machine learning models, and apply causal inference
                strategies. My recent peer-reviewed articles have appeared in{' '}
                <em>Nature</em>, <em>Social Science Computer Review</em>,{' '}
                <em>Public Opinion Quarterly</em>, <em>World Development</em>,{' '}
                <em>Artificial Intelligence and Law</em>, among others. I
                regularly present at IPSA, ECPR, EPSA, and COMPTEXT. At ECPR,
                I serve on the{' '}
                <ExternalInlineLink href="https://ecpr.eu/">
                  Steering Committee of the Standing Group on Political
                  Methodology
                </ExternalInlineLink>
                .
              </p>

              <p>
                I am currently working on the{' '}
                <ExternalInlineLink href="https://www.graigklein.com/terrorist-group-adaptation--lessons-for-ct-tergap-project.html">
                  Terrorist Group Adaptation &amp; Lessons for
                  Counterterrorism (TERGAP)
                </ExternalInlineLink>{' '}
                project, funded by the European Union, to build a new dataset
                of counterterrorism events, which will help researchers
                identify patterns of adaptation, examine unintended effects of
                counterterrorism, and generate evidence to improve global
                security. In parallel, I contribute to{' '}
                <ExternalInlineLink href="https://www.cost.eu/actions/CA22150/">
                  COST Action CA22150
                </ExternalInlineLink>{' '}
                on executive-bureaucratic careers and lead the Enlace-Inserción
                UDP 2025-2026 project{' '}
                <ExternalInlineLink href="https://obpex.com/enlace-udp">
                  “Unpacking the Unpredictable: Using NLP and LLMs to Examine
                  Cabinet Politics and Responses to Stochastic Events in
                  Presidential Democracies.”
                </ExternalInlineLink>
              </p>

              <div className="bio-profile-links">
                <Link
                  className="bio-profile-link"
                  href="/trajectory"
                >
                  <FontAwesomeIcon icon={faRoute} aria-hidden="true" />
                  Academic trajectory
                </Link>
                {SOFTWARE_SETTINGS.listed && (
                  <Link
                    className="bio-profile-link"
                    href="/software"
                  >
                    <FontAwesomeIcon icon={faCode} aria-hidden="true" />
                    Software ecosystem
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="profile-aside-details">
            <div className="research-interests">
              <p className="kicker">Main Interests</p>
              <ul className="interest-list">
                {siteProfile.researchAreas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>

            <Link className="profile-personal-link" href="/paintings">
              <FontAwesomeIcon icon={faPalette} aria-hidden="true" />
              Selected paintings
            </Link>
          </div>
        </div>
      </section>

      <ResearchPracticeCards />

      <SitePopulationProgress
        papers={publicationsAvailable ? papers : null}
        projects={projectsAvailable ? projects : null}
        presentations={conferencesAvailable ? presentations : null}
        teaching={teachingAvailable ? teaching : null}
      />

      <section className="section" id="publications">
        <div className="site-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Research</p>
              <h2>Featured publications</h2>
            </div>
            <Link className="section-link" href="/publications">
              View all
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {featuredPapers.length > 0 ? (
            <div className="publication-list featured-publication-grid">
              {featuredPapers.map((paper) => (
                <PublicationCard key={paper.slug} paper={paper} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>
                {publicationsAvailable
                  ? 'No featured publications are currently available.'
                  : 'Publications are temporarily unavailable.'}
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="section featured-projects-section" id="featured-projects">
        <div className="site-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Research portfolio</p>
              <h2>Featured projects</h2>
            </div>
            <Link className="section-link" href="/projects">
              View all
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {featuredProjects.length > 0 ? (
            <div className="project-grid home-featured-project-grid">
              {featuredProjects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  featured
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>
                {projectsAvailable
                  ? 'No featured projects are currently available.'
                  : 'Projects are temporarily unavailable.'}
              </p>
            </div>
          )}
        </div>
      </section>

      {workAnalytics ? (
        <PublicWorkAnalyticsSection
          analytics={workAnalytics}
        />
      ) : (
        <section
          className="section activity-section"
          id="activity"
        >
          <div className="site-shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Current year</p>
                <h2>Activity over time</h2>
              </div>
            </div>
            <div className="empty-state">
              <p>
                Public work analytics are temporarily unavailable.
              </p>
            </div>
          </div>
        </section>
      )}

      {conferencesAvailable ? (
        <PresentationRoadmap
          presentations={presentations}
          year={currentYear}
          currentDate={currentAmsterdam.date}
          variant="compact"
        />
      ) : (
        <section className="section roadmap-section" id="roadmap">
          <div className="site-shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Conferences</p>
                <h2>Latest/forthcoming presentations</h2>
                <p className="section-intro">
                  The five most recent/forthcoming public presentations at
                  conferences, workshops, and seminars.
                </p>
              </div>
            </div>
            <div className="empty-state">
              <p>Recent presentation information is temporarily unavailable.</p>
            </div>
          </div>
        </section>
      )}
      <JsonLd data={personJsonLd} />
    </>
  )
}
