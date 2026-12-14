export interface SiteConfig extends HeaderProps {
  title: string;
  description: string;
  lang: string;
  author: string;
  socialLinks: { text: string; href: string }[];
  socialImage: string;
  canonicalURL?: string;
  activity: {
    letterboxd: string;
    /** Letterboxd film slugs for the profile's top four, in display order. */
    letterboxdFavorites: string[];
    listenbrainz: string;
    steam: string;
    xbox: string;
    github: string;
    archidekt: string;
    /** Archidekt deck IDs, in display order. Give cards a "Showcase" color tag to feature them. */
    commanderDecks: number[];
  };
}

export interface SiteContent {
  hero: HeroProps;
  hackerHero: HackerHeroProps;
  experience: ExperienceProps[];
  education: EducationProps[];
  certifications: CertificationProps[];
  leadership: ExperienceProps[];
  projects: ProjectProps[];
  about: AboutProps;
  hackerAbout: Pick<AboutProps, "description">;
  /** Project names shown first, in this order, while hacker mode is on. */
  hackerProjectOrder: string[];
  workspace: WorkspaceProps;
  hackerWorkspace: WorkspaceProps;
  mobile: MobileProps;
  /** All-time favorite games, in ranked order. */
  favoriteGames: FavoriteGame[];
  /** Major versions of this site, oldest first. */
  history: SiteVersion[];
}

export interface SiteVersion {
  name: string;
  period: string;
  summary: string;
  screenshots: { desktop: string; phone: string };
  /** Other pages or sections of that version. */
  details: { title: string; caption: string; image: string }[];
}

export interface FavoriteGame {
  name: string;
  year: number;
  platform: string;
  /** Path to a 2:3 cover in /static. */
  cover: string;
  href: string;
}

export interface HeroProps {
  name: string;
  specialty: string;
  summary: string;
  email: string;
  resume: string;
  blog: string;
  speach: string;
}

/** Hero copy shown while hacker mode is on. */
export interface HackerHeroProps {
  specialty: string;
  summary: string;
  wins: { place: string; event: string }[];
}

export interface ExperienceProps {
  company: string;
  /** Path to the organization's logo in /static. */
  logo?: string;
  position: string;
  startDate: string;
  endDate: string;
  workType: string;
  summary: string | string[];
  previousPositions?: PreviousPositionProps[];
  /** Fields swapped in while hacker mode is on. */
  hacker?: Partial<Omit<ExperienceProps, "hacker" | "hackerHidden">>;
  hackerHidden?: boolean;
}

export interface PreviousPositionProps {
  position: string;
  startDate: string;
  endDate: string;
}

export interface ProjectProps {
  name: string;
  status: "Active" | "Completed" | "Prototype" | "Archived";
  openSource?: boolean;
  awards?: { label: string; href: string; details?: string }[];
  /** Hackathon the project was submitted to, for entries without an award. */
  hackathon?: { name: string; href: string };
  summary: string;
  image: string;
  linkPreview?: string;
  linkSource?: string;
  linkWriteup?: string;
  linkVideo?: string;
  languages: LanguageProps[];
  collaborators?: CollaboratorProps[];
  /** Fields swapped in while hacker mode is on. */
  hacker?: Partial<Pick<ProjectProps, "summary">>;
}

export interface AboutProps {
  description: string;
  image: string;
}

export interface HeaderProps {
  siteLogo: string;
  navLinks: { text: string; href: string }[];
}

export interface CollaboratorProps {
  image: string;
  name: string;
  profileLink?: string;
}

export interface LanguageProps {
  icon: string; // Icon name from devicon or simple-icons (e.g., 'devicon:python', 'simple-icons:react')
  name: string;
  languageLink?: string;
}

export interface WorkspaceProps {
  /** Desk/setup photo; omitted when empty. */
  image?: string;
  imageAlt?: string;
  /** Physical setup, numbered and pinned on the photo. */
  gear: WorkspaceItem[];
  /** Software, shown as chip rows below. */
  groups: WorkspaceGroup[];
}

/** Phone and on-the-go gear, shown in both modes below the desk setup. */
export interface MobileProps {
  phone: WorkspaceItem;
  /** Home screen grid, in display order. `label` shortens the name under the icon. */
  apps: (WorkspaceItem & { label?: string })[];
  /** Pinned row at the bottom of the home screen; four fits best. */
  dock: WorkspaceItem[];
  gear: WorkspaceItem[];
}

export interface WorkspaceGroup {
  title: string;
  items: WorkspaceItem[];
}

export interface WorkspaceItem {
  name: string;
  /** Devicon class or image URL, same as LanguageProps.icon. */
  icon?: string;
  /** Product photo, shown as a thumbnail beside the name. */
  image?: string;
  detail?: string;
  href?: string;
  /** Year or "Mon YYYY" this became part of the setup. */
  since?: string;
  /** Marks something still being evaluated. */
  trying?: boolean;
  /** Pin position(s) on the photo, as percentages from the top-left. Multiple pins highlight together. */
  pin?: WorkspacePin | WorkspacePin[];
}

export interface WorkspacePin {
  x: number;
  y: number;
}

export interface EducationProps {
  institution: string;
  logo: string;
  degree: string;
  startYear: string;
  expectedEndYear: string;
  concentration?: string;
  gpa?: string;
  distinctions: string[];
  honorRolls?: { name: string; terms: string[] }[];
}

export interface CertificationProps {
  name: string;
  issuer: string;
  issued: string;
  expires?: string;
  credentialId?: string;
  summary?: string;
  credentialUrl?: string;
  badge?: string;
  /** Background behind a logo used as a badge, so it fills the same square tile. */
  badgeTile?: string;
}
