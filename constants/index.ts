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
}

export interface GraceDetailsProps {
  title: string;
  description: string;
  liveLink: string
  image: string
}

