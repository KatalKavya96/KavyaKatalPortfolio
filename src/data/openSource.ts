import { profile } from "@/data/profile";

export type ContributionItem = {
  type: "PR" | "Issue" | "Review" | "Commit" | "Docs";
  title: string;
  url: string;
  status: "Merged" | "Open" | "Closed" | "Reviewed" | "Published";
  date: string;
  description: string;
};

export type OpenSourceContribution = {
  slug: string;
  repoName: string;
  organization: string;
  description: string;
  repoUrl: string;
  techStack: string[];
  contributionTypes: string[];
  stats: {
    prsRaised: number;
    prsMerged: number;
    issuesRaised: number;
    prReviewed: number;
    commits: number;
    linesAdded: number;
    linesDeleted: number;
  };
  highlights: string[];
  resources: { label: string; url: string }[];
  contributions: ContributionItem[];
};

export const openSourceSummary = {
  prsAuthored: profile.openSourceStats.prsAuthored,
  prsMerged: profile.openSourceStats.prsMerged,
  issuesAuthored: profile.openSourceStats.issuesAuthored
};

export const openSourceContributions: OpenSourceContribution[] = [
  {
    slug: "apache-airflow",
    repoName: "Apache Airflow",
    organization: "Apache Software Foundation",
    description:
      "Contributed to Apache Airflow across documentation, UI/toolchain updates, provider assets, and release-aligned project maintenance.",
    repoUrl: "https://github.com/apache/airflow",
    techStack: ["Python", "TypeScript", "Vite", "Vitest", "Docs"],
    contributionTypes: ["PRs", "Documentation", "UI Fixes", "Bug Fixes"],
    stats: { prsRaised: 18, prsMerged: 7, issuesRaised: 0, prReviewed: 0, commits: 18, linesAdded: 0, linesDeleted: 0 },
    highlights: ["Updated Airflow core documentation screenshots", "Worked on Vite/Vitest frontend toolchain changes", "Touched UI/API/provider areas"],
    resources: [
      { label: "Repository", url: "https://github.com/apache/airflow" },
      { label: "Authored PRs", url: "https://github.com/apache/airflow/pulls?q=author%3AKatalKavya96" },
      { label: "Merged PR Example", url: "https://github.com/apache/airflow/pull/56167" }
    ],
    contributions: [
      {
        type: "Docs",
        title: "Finalised core documentation page screenshot updates",
        url: "https://github.com/apache/airflow/pull/56167",
        status: "Merged",
        date: "2025-10-14",
        description: "Updated core documentation screenshots to reflect Airflow 3.1 UI state."
      },
      {
        type: "PR",
        title: "Vite/Vitest toolchain work",
        url: "https://github.com/apache/airflow/pull/55623",
        status: "Merged",
        date: "2025-09-13",
        description: "Worked on frontend tooling updates around Vite, Vitest, Node 22, and regenerated provider assets."
      }
    ]
  },
  {
    slug: "meshery",
    repoName: "Meshery",
    organization: "Layer5",
    description:
      "Worked in the Meshery ecosystem, a cloud-native manager, with TypeScript-heavy contributions across UI and project maintenance.",
    repoUrl: "https://github.com/meshery/meshery",
    techStack: ["TypeScript", "React", "Cloud Native", "UI"],
    contributionTypes: ["PRs", "Bug Fixes", "UI Fixes", "Commits"],
    stats: { prsRaised: 21, prsMerged: 19, issuesRaised: 0, prReviewed: 0, commits: 21, linesAdded: 0, linesDeleted: 0 },
    highlights: ["19 merged PRs visible in public GitHub Search", "Cloud-native management project work", "TypeScript and UI contribution track"],
    resources: [
      { label: "Repository", url: "https://github.com/meshery/meshery" },
      { label: "Authored PRs", url: "https://github.com/meshery/meshery/pulls?q=author%3AKatalKavya96" }
    ],
    contributions: [
      {
        type: "PR",
        title: "Meshery contribution stream",
        url: "https://github.com/meshery/meshery/pulls?q=author%3AKatalKavya96",
        status: "Merged",
        date: "2026",
        description: "A public sequence of TypeScript and UI contributions in the Meshery ecosystem."
      }
    ]
  },
  {
    slug: "layer5",
    repoName: "Layer5",
    organization: "Layer5",
    description:
      "Contributed to Layer5 website and community surfaces, including build fixes, image validation, recognition badges, and dark-theme UI issues.",
    repoUrl: "https://github.com/layer5io/layer5",
    techStack: ["JavaScript", "Gatsby", "React", "Design Systems", "Docs"],
    contributionTypes: ["PRs", "Issues", "UI Fixes", "Bug Fixes", "Documentation"],
    stats: { prsRaised: 4, prsMerged: 1, issuesRaised: 2, prReviewed: 0, commits: 4, linesAdded: 0, linesDeleted: 0 },
    highlights: ["Fixed LFX 2026 build failure", "Reported dark-theme border issue", "Refactored recognition badge layout"],
    resources: [
      { label: "Repository", url: "https://github.com/layer5io/layer5" },
      { label: "Build Fix PR", url: "https://github.com/layer5io/layer5/pull/7784" },
      { label: "UI Issue", url: "https://github.com/layer5io/layer5/issues/7785" }
    ],
    contributions: [
      {
        type: "PR",
        title: "Fix LFX 2026 build failure",
        url: "https://github.com/layer5io/layer5/pull/7784",
        status: "Open",
        date: "2026-06-04",
        description: "Replaced an invalid icon import that broke Gatsby static HTML generation."
      },
      {
        type: "Issue",
        title: "Improve border visibility on Careers UI Engineer page",
        url: "https://github.com/layer5io/layer5/issues/7785",
        status: "Open",
        date: "2026-06-05",
        description: "Reported a dark-theme UI consistency issue with screenshots and desired behavior."
      },
      {
        type: "PR",
        title: "Update recognition badges layout and data integration",
        url: "https://github.com/layer5io/layer5/pull/7084",
        status: "Merged",
        date: "2025-10-28",
        description: "Refactored the community handbook recognition page and restored badge table data."
      }
    ]
  },
  {
    slug: "sast-website",
    repoName: "Website_SAST",
    organization: "Society for Astrophysics and Space Technology",
    description:
      "Maintainer/member work around SAST's open-source website, docs, contributor pages, and intake documentation.",
    repoUrl: "https://github.com/SASTxNST/Website_SAST",
    techStack: ["JavaScript", "Frontend", "Docs", "Community"],
    contributionTypes: ["PRs", "Documentation", "UI Fixes", "Community"],
    stats: { prsRaised: 3, prsMerged: 3, issuesRaised: 0, prReviewed: 0, commits: 3, linesAdded: 0, linesDeleted: 0 },
    highlights: ["Contributors page work", "DocsHub implementation", "Intake docs update"],
    resources: [
      { label: "Repository", url: "https://github.com/SASTxNST/Website_SAST" },
      { label: "Contributors Page PR", url: "https://github.com/SASTxNST/Website_SAST/pull/233" },
      { label: "DocsHub PR", url: "https://github.com/SASTxNST/Website_SAST/pull/297" }
    ],
    contributions: [
      {
        type: "PR",
        title: "Contributors Page for SAST Website",
        url: "https://github.com/SASTxNST/Website_SAST/pull/233",
        status: "Merged",
        date: "2025-10-22",
        description: "Added contributor-facing page work to the SAST website."
      },
      {
        type: "Docs",
        title: "DocsHub implementation",
        url: "https://github.com/SASTxNST/Website_SAST/pull/297",
        status: "Merged",
        date: "2025-10-23",
        description: "Implemented documentation hub updates for SAST website content."
      }
    ]
  },
  {
    slug: "yantrix",
    repoName: "Yantrix",
    organization: "SASTxNST",
    description:
      "Open-source research/product work in the SAST ecosystem, including issue planning for research modules and AI-assisted workflows.",
    repoUrl: "https://github.com/SASTxNST/Yantrix",
    techStack: ["TypeScript", "Research Module", "AI", "Product Planning"],
    contributionTypes: ["Issues", "Planning", "Feature Specs", "Community"],
    stats: { prsRaised: 0, prsMerged: 0, issuesRaised: 20, prReviewed: 0, commits: 0, linesAdded: 0, linesDeleted: 0 },
    highlights: ["Created research vault feature issues", "Planned AI abstract generation flow", "Maintained milestone-linked research work"],
    resources: [
      { label: "Repository", url: "https://github.com/SASTxNST/Yantrix" },
      { label: "Research Module Issue", url: "https://github.com/SASTxNST/Yantrix/issues/59" }
    ],
    contributions: [
      {
        type: "Issue",
        title: "Research Vault: Add Paper Likes / Stars",
        url: "https://github.com/SASTxNST/Yantrix/issues/59",
        status: "Open",
        date: "2026-04-24",
        description: "Created a feature issue for the Research Vault module under the Yantrix 0.3 milestone."
      },
      {
        type: "Issue",
        title: "Research Vault: Generate Abstract from Full Draft",
        url: "https://github.com/SASTxNST/Yantrix/issues/58",
        status: "Open",
        date: "2026-04-24",
        description: "Scoped an AI-assisted workflow for generating abstracts from research drafts."
      }
    ]
  }
];
