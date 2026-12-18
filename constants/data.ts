import { ProjectInfoProps, DropDownProps, GraceDetailsProps } from "."


export const ProjectInfo: ProjectInfoProps[] = [
  {
    title: 'Revord',
    Content: 'A cross-platform desktop recording suite (Record, Capture, Annotate) featuring auto-zoom and auto-removing annotations',
    LiveLink: 'https://www.revord.app',
    GithubLink: 'https://github.com/NetMods/Rev-web',
    image: '/projects/revord.png'
  },
  {
    title: 'Drapes',
    Content: 'A dependency free UI library for canvas/Webgl made colourfull and interactive backgrounds for your Web-pages',
    LiveLink: 'https://www.drapes.cc',
    GithubLink: 'https://github.com/NetMods/Drapes-UI',
    image: '/projects/drapes.png'
  },
  {
    title: 'Jsawn',
    Content: 'A fast, interactive JSON viewer for the terminal. Navigate large JSON documents with vim-style keybindings, collapsible tree nodes, syntax highlighting, search, schema generation, and more',
    LiveLink: 'https://www.jsawn.store/',
    GithubLink: 'https://github.com/aryankumar07/jsawn',
    image: '/projects/jswan.png'
  },
  {
    title: 'Note-CLI',
    Content: 'A user-friendly, interactive Command-Line Interface (CLI) Tool as an NPM package, enabling users to perform complex tasks through simple terminal commands.',
    LiveLink: 'https://github.com/aryankumar07/note_cli',
    GithubLink: 'https://github.com/aryankumar07/note_cli',
    image: '/projects/note-cli.png'
  },
  // {
  //   title: 'PM',
  //   Content: 'A full-stack, scalable project management SaaS featuring intuitive drag-and-drop task management and real-time data synchronization.',
  //   LiveLink: 'https://main.d2pl2qfbx6cgcs.amplifyapp.com/',
  //   GithubLink: 'https://github.com/aryankumar07/PM',
  //   image: '/projects/pm.png'
  // },
  // {
  //   title: 'Genius',
  //   Content: 'A all-in-one SaaS platform that instantly transforms text prompts into production-ready content—be it clean code snippets, stunning images, or dynamic videos.',
  //   LiveLink: 'https://genius-ten-navy.vercel.app/',
  //   GithubLink: 'https://github.com/aryankumar07/genius',
  //   image: '/projects/genius.png'
  // },
  // {
  //   title: 'Blogs',
  //   Content: 'A streamlined full-stack application for sharing thoughts and engaging with a community, featuring core functionalities to post new articles and browse a dynamic feed of user-generated content',
  //   LiveLink: 'https://blogs-v1-app.vercel.app/',
  //   GithubLink: 'https://github.com/aryankumar07/blog',
  //   image: '/projects/blogs.png'
  // }
]


export const expInfo: DropDownProps[] = [
  {
    heading: {
      title: "YogLabs AI",
      subTitle: "Research Intern"
    },
    time: "Feb 2025 - July 2025",
    content: "Worked on GIS (Geographical Information System) improving UI and added a new Zarr Layer for Cloud based Raster and data visualization",
    highlights: ["GLSL", "React.JS", "Shaders"]
  },
]

export const skillInfo: DropDownProps[] = [
  {
    heading: {
      title: "Programing Language"
    },
    stack: [
      'C/C++', 'Javascript', 'Typescript', 'SQL', 'Lua', "Go"
    ]
  },
  {
    heading: {
      title: "Frontend"
    },
    stack: [
      'React.JS', 'NextJs', 'TailwindCSS', 'Framer Motion', 'Zotai', 'TanStack', 'GSAP'
    ]
  },
  {
    heading: {
      title: 'Backend'
    },
    stack: [
      'ExpressJs', 'Node.Js', 'Bun', 'PostgresSQL', 'Prisma', 'Drizzle', 'MongoDb'
    ]
  }
]

export const graces: GraceDetailsProps[] = [
  {
    title: "Aryan Lair",
    description: "Where it started: my college-era portfolio, preserved exactly as I built it, quirks and all.",
    liveLink: "https://grace.tarnished.fyi",
    image: "/graces/aryan-lair.png"
  }
]
