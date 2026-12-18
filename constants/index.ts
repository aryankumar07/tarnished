export interface DropDownProps {
  heading: {
    title: string;
    subTitle?: string;
  };
  time?: string | null;
  content?: string
  highlights?: string[],
  stack?: string[]
}

export interface ProjectInfoProps {
  title: string;
  LiveLink?: string;
  GithubLink?: string;
  Content: string
  /** Preview shown at the cursor on hover (e.g. /projects/revord.png) */
  image?: string
}

export interface GraceDetailsProps {
  title: string;
  description: string;
  liveLink: string
  /** Preview shown at the cursor on hover (e.g. /graces/aryan-lair.png) */
  image?: string
}

