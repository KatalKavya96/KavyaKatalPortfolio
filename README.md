# Build a Highly Interactive Portfolio Website

Create a modern, premium, UI/UX-rich personal portfolio website for me.

This portfolio should focus on:
- Strong first impression
- Beautiful animations
- Smooth storytelling
- Project showcase
- Open-source contribution showcase
- Clean, responsive design
- No backend for now

Use the following tech stack:

- Next.js / React
- TypeScript
- Tailwind CSS
- GSAP animations
- Framer Motion if helpful
- Smooth scrolling
- Parallax effects
- Component-based architecture
- Static data files for all projects, socials, and open-source stats

Do **not** build a backend right now.  
All data should come from local static config/data files so I can update it easily later.

---

# Main Goal

Build a professional portfolio website where I can showcase:

1. My personal brand
2. My social profiles
3. My projects across multiple categories
4. My open-source development journey
5. My contributions across repositories
6. Separate detailed pages for each project
7. Separate stats pages for each open-source repository/project

The design should feel premium, modern, and impressive, suitable for a developer portfolio.

---

# Design Direction

The website should look highly polished and visually rich.

Use:
- Dark modern theme by default
- Glassmorphism cards
- Gradient borders
- Soft glowing backgrounds
- Animated blobs / particles / grid background
- Smooth hover effects
- Magnetic buttons
- Scroll-based reveal animations
- GSAP parallax sections
- Animated hero text
- Floating cards
- Subtle 3D-style interactions
- Clean typography
- Responsive layout for mobile, tablet, and desktop

The UI should feel like a mix of:
- Modern developer portfolio
- SaaS landing page
- Award-winning creative website
- Open-source profile dashboard

Avoid basic or boring layouts.

---

# Website Structure

Create the following pages:

## 1. Home Page `/`

The front page should include:

### Hero Section

Create a strong hero section with:

- My name
- Short headline/tagline
- Animated role text, for example:
  - Frontend Developer
  - Full Stack Developer
  - Open Source Contributor
  - AI/ML Explorer
  - Robotics & Systems Builder
- Short intro paragraph
- CTA buttons:
  - View Projects
  - Open Source Work
  - Contact Me
- Social profile icons
- Animated background with parallax / particles / grid
- Optional floating project cards or tech badges

The hero should look very premium and impressive.

---

## 2. Social Profiles Section

Create a section where I can add all my social profiles.

Use a data file like:

```ts
export const socials = [
  {
    name: "GitHub",
    url: "",
    icon: "github",
  },
  {
    name: "LinkedIn",
    url: "",
    icon: "linkedin",
  },
  {
    name: "LeetCode",
    url: "",
    icon: "leetcode",
  },
  {
    name: "Codeforces",
    url: "",
    icon: "codeforces",
  },
  {
    name: "Twitter/X",
    url: "",
    icon: "twitter",
  },
  {
    name: "Portfolio",
    url: "",
    icon: "globe",
  }
]

I will fill the actual links later.

Display them as beautiful cards/buttons with hover animation.

3. Projects Section on Home Page

Create a major projects section with category toggle buttons.

Categories should be:

UI
Fullstack
System Design
DVA
GenAI
ML
Robotics

Use toggle/filter buttons at the top.

When a category is selected, only projects from that category should be shown.

Each project should appear as a beautiful card containing:

Project title
Category badge
Short description
Tech stack tags
Image/thumbnail placeholder
GitHub link
Live link
“View Details” button

The card should have:

Hover lift effect
Glow border
Smooth reveal animation
Optional tilt effect

Use static project data like:

export const projects = [
  {
    slug: "project-slug",
    title: "Project Name",
    category: "Fullstack",
    description: "Short project description...",
    longDescription: "Detailed explanation...",
    image: "/projects/project-image.png",
    techStack: ["React", "Node.js", "MongoDB"],
    githubUrl: "",
    liveUrl: "",
    resources: [
      {
        label: "GitHub Repo",
        url: ""
      },
      {
        label: "Live Demo",
        url: ""
      },
      {
        label: "Documentation",
        url: ""
      }
    ]
  }
]
4. Project Detail Page /projects/[slug]

Each project card should redirect to a separate detailed project explanation page.

The project detail page should include:

Project Hero Section
Project name
Category
Main image/thumbnail
Short summary
Tech stack
GitHub link
Live link
Project Explanation Sections

Add sections like:

Problem Statement
What I Built
Key Features
Tech Stack
Architecture / Flow
Challenges Faced
What I Learned
Future Improvements
Related Resource Links

Use a premium layout with:

Scroll animations
Timeline-style feature section
Code/architecture blocks where needed
Sticky side navigation on desktop
Beautiful responsive layout
5. Open Source Development Page /open-source

Create a separate page dedicated to my open-source development journey.

This page should showcase all repositories/organizations/projects I have contributed to.

Each contribution should be shown as a card.

Each card should contain:

Repository / Organization name
Short description
Tech stack
Contribution type badges:
PRs
Issues
Reviews
Commits
Documentation
UI Fixes
Bug Fixes
Repository link
“View Stats” button

Use static data like:

export const openSourceContributions = [
  {
    slug: "repo-slug",
    repoName: "Repository Name",
    organization: "Organization Name",
    description: "Short explanation of my work in this repo...",
    repoUrl: "",
    techStack: ["React", "TypeScript"],
    stats: {
      prsRaised: 0,
      prsMerged: 0,
      issuesRaised: 0,
      prReviewed: 0,
      commits: 0,
      linesAdded: 0,
      linesDeleted: 0
    },
    highlights: [
      "Fixed UI issue in dark theme",
      "Reviewed contributor PRs",
      "Improved component accessibility"
    ],
    resources: [
      {
        label: "Repository",
        url: ""
      },
      {
        label: "My PRs",
        url: ""
      },
      {
        label: "Issues Raised",
        url: ""
      }
    ]
  }
]

The /open-source page should include:

Hero section about my open-source journey
Overall contribution summary
Repository contribution cards
Timeline of open-source growth
Highlighted contributions section
CTA to GitHub profile

Make it visually rich with GSAP scroll effects.

6. Open Source Stats Detail Page /open-source/[slug]

When someone clicks a contribution card, redirect to a separate stats page for that repository/project.

This stats page should show:

Hero Section
Repository name
Organization name
Repo description
Repository link
Contribution summary
Stats Dashboard

Display stats in beautiful animated cards:

PRs Raised
PRs Merged
Issues Raised
PRs Reviewed
Commits
Lines Added
Lines Deleted
Total Lines Changed

Use animated counters.

Contribution Breakdown

Add charts or visual blocks for:

PRs vs Issues
Merged vs Open PRs
Lines Added vs Deleted
Contribution type distribution

Since there is no backend, use static data.

Use any lightweight chart library if needed, or build custom animated bars with Tailwind.

Detailed Contribution List

Show contribution items like:

contributions: [
  {
    type: "PR",
    title: "Fixed dark theme border visibility",
    url: "",
    status: "Merged",
    date: "",
    description: "Improved UI consistency in dark theme."
  },
  {
    type: "Issue",
    title: "Reported responsive layout issue",
    url: "",
    status: "Open",
    date: "",
    description: "Created a detailed issue with screenshots."
  }
]

Display these as timeline cards.

7. About Section

Add an About section on the homepage.

It should include:

Short intro about me
My interests:
Frontend Development
Full Stack Development
Open Source
System Design
AI/ML
Robotics
Space Tech
Skill cards
Developer journey timeline

Use a modern storytelling layout.

8. Skills Section

Create a skills section with grouped skills.

Groups:

Frontend
Backend
Database
DevOps / Tools
AI/ML
Robotics / Hardware
Open Source

Use animated skill badges/cards.

Example structure:

export const skills = [
  {
    group: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"]
  },
  {
    group: "Backend",
    items: ["Node.js", "Express.js", "REST APIs"]
  }
]
9. Contact Section

Create a contact section with:

Email button
Social links
Contact CTA
Optional static contact form UI

No backend form submission needed.

The contact form can use mailto: or simply be static for now.

10. Navigation

Create a clean navbar with:

Logo / Name
Home
Projects
Open Source
About
Contact

Navbar should be:

Sticky
Glassmorphism style
Responsive
Mobile hamburger menu
Smooth scrolling for home sections
11. Animation Requirements

Use GSAP properly.

Add:

Hero text animation
Scroll-triggered section reveals
Parallax background layers
Project cards stagger animation
Open-source cards stagger animation
Animated counters on stats page
Smooth hover transitions
Page transition effects if possible

Animations should feel smooth, not excessive.

Performance should remain good.

Use useEffect carefully and clean up GSAP animations.

12. File Structure

Create a clean scalable file structure like:

src/
  app/
    page.tsx
    projects/
      [slug]/
        page.tsx
    open-source/
      page.tsx
      [slug]/
        page.tsx

  components/
    layout/
      Navbar.tsx
      Footer.tsx
    home/
      HeroSection.tsx
      AboutSection.tsx
      SocialSection.tsx
      ProjectsSection.tsx
      SkillsSection.tsx
      ContactSection.tsx
    projects/
      ProjectCard.tsx
      ProjectDetailHero.tsx
      ProjectDetailContent.tsx
    open-source/
      OpenSourceCard.tsx
      OpenSourceStatsDashboard.tsx
      ContributionTimeline.tsx
    ui/
      AnimatedButton.tsx
      SectionHeading.tsx
      GlowCard.tsx
      MagneticButton.tsx

  data/
    socials.ts
    projects.ts
    openSource.ts
    skills.ts

  lib/
    animations.ts
    utils.ts

  styles/
    globals.css

Adjust based on the framework setup, but keep it clean and scalable.

13. Responsiveness

The website must be fully responsive.

Check for:

Mobile layout
Tablet layout
Desktop layout
Navbar mobile menu
Project card grids
Open-source card grids
Stats dashboard responsiveness
No horizontal overflow
Text should remain readable on small screens
14. Data Editing Requirement

All personal details, social links, projects, skills, and open-source contribution stats should be easy to edit from data files.

Do not hardcode project cards directly inside components.

Use reusable components and map over data.

15. Placeholder Data

Add good placeholder data where needed.

Use placeholders for:

My name
Social links
Project images
Project URLs
Repository stats

But structure everything so I can replace the placeholder data easily.

16. Important UI Quality Requirements

Make the portfolio feel premium.

Focus heavily on:

Spacing
Typography
Color harmony
Animation smoothness
Card design
Section separation
Visual hierarchy
Button design
Mobile polish

Avoid:

Plain white boring layout
Overcrowded design
Too many random colors
Hardcoded messy components
Basic cards without interaction
Broken mobile layout
17. Deliverables

Build the complete frontend with:

Home page
Project cards with category toggle
Project detail pages
Open-source page
Open-source repository stats detail pages
Static data files
Responsive navbar
Footer
GSAP animations
Parallax effects
Reusable components
Clean TypeScript code
No backend

Also include clear comments where I need to add my real data.

Final Instruction

Implement this as a polished production-quality portfolio website, not just a basic template.

Prioritize design, animations, layout quality, and clean reusable architecture.


You can add this line at the top before giving it to Codex:

```markdown
First inspect the existing project structure. Then implement this portfolio cleanly without breaking the current setup. If files already exist, reuse and refactor them instead of duplicating components.