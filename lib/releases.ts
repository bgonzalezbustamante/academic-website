export type ReleaseNoteSection = {
  title: string
  items: string[]
}

export type ReleaseNote = {
  version: string
  codename: string
  status?: string
  releasedOn: string
  comparison: string
  summary: string
  sections: ReleaseNoteSection[]
}

export const releases: ReleaseNote[] = [
  {
    version: 'v6.1.3',
    codename: 'Calm Orbit',
    status: 'In development',
    releasedOn: 'In development',
    comparison: 'Third v6.1 patch release',
    summary:
      'Calm Orbit splits the release notes into pages, makes every page lighter and describes the Weekly timeline better to screen readers.',
    sections: [
      {
        title: 'Small refinements',
        items: [
          'Split these release notes into pages.',
          'Updated the population progress figures, which now include 2027.',
          'Improved how the Weekly timeline is described to screen readers.',
          'Stopped every page from loading an image it did not need.',
          'Added Mary, Untier of Knots (28 September) to the calendar in the footer.',
          'Applied security and maintenance updates.',
        ],
      },
    ],
  },
  {
    version: 'v6.1.2',
    codename: 'Distant Crown',
    status: 'Current release',
    releasedOn: '22 Dec 2026',
    comparison: 'Second v6.1 patch release',
    summary:
      'Distant Crown makes every page lighter and applies security updates.',
    sections: [
      {
        title: 'Small refinements',
        items: [
          'Made every page lighter to load.',
          'Applied security and maintenance updates.',
        ],
      },
    ],
  },
  {
    version: 'v6.1.1',
    codename: 'Verdant Quartz',
    status: 'Previous release',
    releasedOn: '23 Nov 2026',
    comparison: 'First v6.1 patch release',
    summary:
      'Verdant Quartz brings back old document validation links and applies routine maintenance updates.',
    sections: [
      {
        title: 'Small refinements',
        items: [
          'Old document validation links now open the new verification site.',
          'Applied routine maintenance updates.',
        ],
      },
    ],
  },
  {
    version: 'v6.1.0',
    codename: 'Jade Prairie',
    releasedOn: '4 Nov 2026',
    comparison: 'First minor v6 release',
    summary:
      'Jade Prairie makes the website easier to read and use with a keyboard, easier to find in search and faster to load.',
    sections: [
      {
        title: 'Small refinements',
        items: [
          'Made keyboard focus and small coral text easier to see, and Weekly timeline labels fit better on tablets.',
          'Helped search engines and Google Scholar find and describe every publication, and added a preview card for shared links.',
          'Made the tab icon and the page-not-found illustration much lighter, and let browsers keep images for longer.',
          'Kept research pages working when the research database adds a new kind of entry.',
          'Retired the old version of the website, which now forwards visitors here.',
          'Applied routine security and maintenance updates.',
        ],
      },
    ],
  },
  {
    version: 'v6.0.0',
    codename: 'Crimson Delta',
    releasedOn: '2 Nov 2026',
    comparison: 'First stable v6 release',
    summary:
      'Crimson Delta is the first stable v6 release, making navigation, calendars, research pages and images clearer and faster.',
    sections: [
      {
        title: 'Small refinements',
        items: [
          'Made the current section easier to see in the main menu.',
          'Made project lists easier to browse and added a closer view of Europe to the conference map.',
          'Made project and publication images load faster while keeping their quality.',
          'Added dates to the Catholic Calendar footer and improved its mobile layout.',
          'Improved the fit of longer working-time labels in the Weekly timeline.',
          'Restored project and conference displays for guest lectures, and added Dataset to publication filters.',
          'Applied security updates to important website tools.',
        ],
      },
    ],
  },
  {
    version: 'v6.0.0-rc.2',
    codename: 'Bold River',
    releasedOn: '6 Oct 2026',
    comparison: 'Second release candidate',
    summary:
      'Bold River adds new ways to explore my software, favourite paintings and weekly activity, with improvements across the website.',
    sections: [
      {
        title: 'New things to explore',
        items: [
          'Explore the Software Ecosystem catalogue of applications, packages and other tools.',
          'Browse Selected paintings, with museum links and image credits.',
          'Visit the Weekly timeline to see illustrated penguins representing daily work and coffee activity.',
        ],
      },
      {
        title: 'Website improvements',
        items: [
          'Refreshed the profile photograph and artwork, and improved navigation on mobile.',
          'Made research activity and collaboration summaries clearer, and updated the illustrated page-not-found screen.',
          'Added Catholic Calendar highlights to the footer and clearer information about artwork credits.',
        ],
      },
    ],
  },
  {
    version: 'v6.0.0-rc.1',
    codename: 'Swift Harbour',
    releasedOn: '1 Oct 2026',
    comparison: 'First release candidate',
    summary:
      'Swift Harbour launched the rebuilt academic website with a clearer research profile and a responsive design.',
    sections: [
      {
        title: 'Academic profile and research',
        items: [
          'Introduced the new homepage, Academic trajectory and information about research practices.',
          'Expanded Publications, Projects, Conferences and Teaching, including research links, maps and summaries.',
        ],
      },
      {
        title: 'Activity and navigation',
        items: [
          'Added yearly work-activity summaries and recent and forthcoming conference presentations.',
          'Made the site easier to navigate on different screens and improved links from the previous website.',
        ],
      },
      {
        title: 'Website experience',
        items: [
          'Improved accessibility, page loading and search visibility while keeping private research-management records off the public site.',
          'Added a Website Carbon estimate to the footer and introduced the illustrated page-not-found screen.',
        ],
      },
    ],
  },
  {
    version: 'v5.4.9 and earlier',
    codename: 'Legacy academic website',
    releasedOn: 'Through 21 Sep 2026',
    comparison: 'Pre-v6 Hugo/Wowchemy implementation',
    summary:
      'Versions before v6 belong to the academic-kickstart generation of the website, which remains the historical record for the Hugo/Wowchemy implementation.',
    sections: [
      {
        title: 'Historical scope',
        items: [
          'Maintained the academic profile, publications, projects, presentations and other research-facing material for bgonzalezbustamante.com.',
          'The full pre-v6 release history remains available in the academic-kickstart CHANGELOG.',
        ],
      },
    ],
  },
]

export const currentRelease =
  releases.find(
    (release) =>
      release.status === 'Current release'
  ) ?? releases[0]
