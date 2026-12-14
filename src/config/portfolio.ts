export type ThemeId =
  | "vintage-blue"
  | "forest-green"
  | "burgundy"
  | "warm-ochre"
  | "monochrome";

export interface ThemeDefinition {
  id: ThemeId;
  label: string;
  swatchPrimary: string;
  swatchSecondary: string;
}

export interface SocialLink {
  label: string;
  href: string;
  external: boolean;
}

export interface TechnicalInterest {
  index: string;
  title: string;
  description: string;
  motif: "circle" | "crosshair" | "grid" | "diagonal" | "orbit";
}

export interface ApproachPrinciple {
  index: string;
  title: string;
  statement: string;
  variant: "serif-italic" | "swiss-mono" | "brutalist-sans" | "editorial-split" | "framed-display";
}

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  year: string;
  category: string;
  technologies: string[];
  summary: string;
  /**
   * Path to an authentic screenshot or visual stored in /public/works/...
   * Leave null if no image asset is attached yet.
   */
  previewImage: string | null;
  previewAlt?: string;
  liveUrl?: string;
  repositoryUrl?: string;
  /**
   * Detailed museum-catalogue case study sections.
   */
  details: {
    context: string;
    exploration: string;
    architecture: string;
    outcome: string;
  };
}

export const PORTFOLIO_THEMES: ThemeDefinition[] = [
  {
    id: "vintage-blue",
    label: "Vintage Blue",
    swatchPrimary: "#547B9D",
    swatchSecondary: "#EDE9DF",
  },
  {
    id: "forest-green",
    label: "Forest Green",
    swatchPrimary: "#3E6B52",
    swatchSecondary: "#ECECE4",
  },
  {
    id: "burgundy",
    label: "Burgundy",
    swatchPrimary: "#8A3B46",
    swatchSecondary: "#EFE9E4",
  },
  {
    id: "warm-ochre",
    label: "Warm Ochre",
    swatchPrimary: "#A86B2D",
    swatchSecondary: "#F1ECE1",
  },
  {
    id: "monochrome",
    label: "Monochrome",
    swatchPrimary: "#2D2E2C",
    swatchSecondary: "#EBEAE6",
  },
];

export interface PortfolioConfig {
  identity: {
    name: string;
    subtitle: string;
    year: string;
    metaPrefix: string;
    sidebarIntro: string;
    heroStatement: string;
    /**
     * Public website URL and personal entity metadata.
     */
    websiteUrl: string;
    email: string;
    knowsAbout: string[];
    /**
     * Path to authentic portrait placed in /public/images/
     */
    portraitUrl: string | null;
    portraitWidth: number;
    portraitHeight: number;
    portraitAlt: string;
    portraitCaption?: string;
  };
  socials: SocialLink[];
  profile: {
    sectionIndex: string;
    sectionLabel: string;
    heading: string;
    body: string;
    noteLabel: string;
    noteText: string;
  };
  interests: {
    sectionIndex: string;
    sectionLabel: string;
    items: TechnicalInterest[];
  };
  approach: {
    sectionIndex: string;
    sectionLabel: string;
    items: ApproachPrinciple[];
  };
  vision: {
    sectionIndex: string;
    sectionLabel: string;
    body: string;
    highlightedQuote: string;
  };
  contact: {
    sectionIndex: string;
    sectionLabel: string;
    headlineLines: [string, string];
    footerLines: [string, string, string];
  };
  /**
   * Published projects only. Keep empty ([]) until real projects are supplied by Aron.
   * The header Works counter (NN) and archive view derive directly from this array.
   */
  projects: ProjectCaseStudy[];
}

export const portfolioConfig: PortfolioConfig = {
  identity: {
    name: "Aron Roni",
    subtitle: "Personal Portfolio",
    year: "2026",
    metaPrefix: "portfolio / aron roni",
    sidebarIntro:
      "Interested in data, analysis and meaningful insights. Exploring C++, Python, problem-solving and artificial intelligence.",
    heroStatement: "Turning curiosity into meaningful digital solutions.",
    websiteUrl: "https://aronroni.vercel.app",
    email: "hello@aronroni.com",
    knowsAbout: [
      "C++",
      "Python",
      "Data Analysis",
      "Data Analytics",
      "Problem-Solving",
      "Artificial Intelligence",
      "Software Development",
    ],
    portraitUrl: "/images/aron-roni-portrait.webp",
    portraitWidth: 900,
    portraitHeight: 985,
    portraitAlt: "Portrait of Aron Roni",
    portraitCaption: "Plate 01 — Aron Roni",
  },
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/aronroni",
      external: true,
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/aronroni",
      external: true,
    },
    {
      label: "Email",
      href: "mailto:hello@aronroni.com",
      external: false,
    },
  ],
  profile: {
    sectionIndex: "01",
    sectionLabel: "Profile",
    heading: "A mind driven by curiosity.",
    body: "I'm interested in data, analysis and meaningful insights. My interests include C++, Python, problem-solving and exploring how artificial intelligence can support the development of practical digital solutions.",
    noteLabel: "EDITION NOTE",
    noteText:
      "An ongoing digital index documenting foundational study, analytical systems, and deliberate experimentation.",
  },
  interests: {
    sectionIndex: "02",
    sectionLabel: "Technical Interests",
    items: [
      {
        index: "01",
        title: "C++",
        description:
          "Exploring memory discipline, algorithmic efficiency, and foundational systems logic.",
        motif: "crosshair",
      },
      {
        index: "02",
        title: "Python",
        description:
          "Building clear scripts, analytical pipelines, and rapid prototypes for structured experimentation.",
        motif: "circle",
      },
      {
        index: "03",
        title: "Data Analysis",
        description:
          "Examining raw datasets to surface patterns, clarity, and evidence-backed insight.",
        motif: "grid",
      },
      {
        index: "04",
        title: "Problem-Solving",
        description:
          "Breaking complex questions into first principles, testable constraints, and structured steps.",
        motif: "diagonal",
      },
      {
        index: "05",
        title: "Artificial Intelligence",
        description:
          "Studying how intelligent tooling can augment human reasoning and practical software craft.",
        motif: "orbit",
      },
    ],
  },
  approach: {
    sectionIndex: "03",
    sectionLabel: "My Approach",
    items: [
      {
        index: "01",
        title: "Curiosity",
        statement: "Always interested in understanding how things work.",
        variant: "serif-italic",
      },
      {
        index: "02",
        title: "Continuous Learning",
        statement: "Improving my knowledge through practice.",
        variant: "swiss-mono",
      },
      {
        index: "03",
        title: "Building",
        statement: "Turning concepts and ideas into actual projects.",
        variant: "brutalist-sans",
      },
      {
        index: "04",
        title: "Innovation",
        statement:
          "Combining traditional programming with AI tools to build products more efficiently.",
        variant: "editorial-split",
      },
      {
        index: "05",
        title: "Growth",
        statement: "Treating every challenge as an opportunity to improve.",
        variant: "framed-display",
      },
    ],
  },
  vision: {
    sectionIndex: "05",
    sectionLabel: "My Vision",
    body: "I want to grow into a skilled technology professional who can combine programming, creativity, and artificial intelligence to develop meaningful digital solutions.",
    highlightedQuote:
      "I'm not just interested in learning technologies. I want to understand them, experiment with them, and eventually build something valuable with them.",
  },
  contact: {
    sectionIndex: "06",
    sectionLabel: "Contact",
    headlineLines: ["LET'S", "CONNECT."],
    footerLines: [
      "Designed around curiosity.",
      "Built with purpose.",
      "Aron Roni © 2026.",
    ],
  },
  projects: [],
};

export function formatWorksCount(count: number): string {
  return String(count).padStart(2, "0");
}
