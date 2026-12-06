import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Gabin",
  lastName: "Mercier",
  name: "Gabin Mercier",
  role: "Engineering student specializing in mechanical engineering and fluid dynamics",
  avatar: "/images/PhotoProCv.jpeg",
  email: "gabin.mercier.bao@gmail.com",
  location: "Europe/Paris", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["French", "English"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s newsletter</>,
  description: <>My newsletter about my projects and experiences</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/once-ui-system",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/gabin-mercier",
    essential: true,
  },
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://www.instagram.com/gabin_merc/",
    essential: true,
  },
  {
    name: "Threads",
    icon: "threads",
    link: "https://www.threads.com/@once_ui",
    essential: false,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s portfolio`,
  description: `A portfolio showcasing my work as an engineering student specializing in mechanical engineering and fluid dynamics`,
  headline: <>Discover my projects and achievements.</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">SeaTech Toulon</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Current Studies
        </Text>
      </Row>
    ),
    href: "/about#SeaTech",
  },
  subline: (
    <>
    I am Gabin, an engineering student at <Text as="span" size="xl" weight="strong">SeaTech Toulon</Text>, where I study mechanical engineering and fluid dynamics.</>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} based in ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        As an engineering degree student from a PC preparatory class, I combine a strong scientific education with supervisory experience and responsibilities.
      </>
    ),
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Education",
    institutions: [
      {
        name: "SeaTech",
        timeframe: "2025 - Present",
        description: <>Engineering degree</>,
        achievements: [
          <>
            SeaTech is an engineering school within the INP group specializing in sciences and technologies for the maritime sector.
          </>,
        ],
      },
      {
        name: "Camille Jullian High School",
        timeframe: "2023 - 2025",
        description: <>Preparatory class for prestigious engineering schools</>,
        achievements: [
          <>
          Physics, Chemistry, and Engineering Science (PCSI), followed by Physics and Chemistry (PC)
        </>,
        ],
      },
      {
        name: "Jean Dautet High School",
        timeframe: "2020 - 2023",
        description: <>French baccalaureate</>,
        achievements: [
          <>
          Mathematics, Physics, and Life Sciences specialization, with Advanced Mathematics
        </>,
        ],
      },
    ],
  },
  work: {
    display: true, // set to false to hide this section
    title: "Professional Experience",
    experiences: [
      {
        company: "Le Pradet Sailing Club",
        timeframe: "2025 - Present",
        role: "Sailing Instructor",
        achievements: [
          <>
            Supervising groups, managing safety, organizing sessions, teaching, and taking responsibility.
          </>,
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          {
            src: "/images/projects/project-01/Club-Nautique-du-Pradet.png",
            alt: "Le Pradet Sailing Club",
             width: 8,
            height: 4.5,
          },
        ],
      },
      {
        company: "La Couarde Sailing Club",
        timeframe: "2022 - Present",
        role: "Sailing Instructor",
        achievements: [
          <>
            Supervising groups, managing safety, organizing sessions, teaching, and taking responsibility.
          </>,
          <>
            Seasonal experience.
          </>,
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          {
            src: "/images/projects/project-01/Logo-CNCG-Accueil.png",
            alt: "La Couarde Sailing Club",
            width: 8,
            height: 4.5,
          },
        ],
      },
       {
        company: "Salt Makers' Cooperative of the Île de Ré",
        timeframe: "2020 - 2022",
        role: "Salt Harvesting / Sales",
        achievements: [
          <>
            Artisanal salt harvesting in the salt marshes
          </>,
          <>
            Seasonal experience in sales and customer relations, inventory management, and logistics.
          </>,
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          {
            src: "/images/projects/project-01/Logo_LesSauniers.png",
            alt: "Salt Makers' Cooperative",
            width: 8,
            height: 4.5,
          },
        ],
      },
    ],
  },
  
  technical: {
    display: true, // set to false to hide this section
    title: "Technical Skills",
    skills: [
      {
        title: "Programming",
        description: (
          <>Proficient in Python and currently learning C. Self-taught in WordPress website development. Flow modeling with SimScale.</>
        ),
        tags: [
          {
            name: "Python",
            icon: "python",
          },
          {
            name: "C",
            icon: "c",
          },
          {
            name: "SQL",
            icon: "sql",
          },
          {
            name: "Simscale",
            icon: "simscale",
          },
        ],
      },
      {
        title: "Modeling and Design",
        description: (
          <>I am independently learning modeling tools such as Fusion 360 and printing my own components with my 3D printer.</>
        ),
        tags: [
          {
            name: "Fusion 360",
            icon: "fusion360",
          },
          {
            name: "3D Printing",
            icon: "3d-printing",
          },
          {
            name: "Cura",
            icon: "cura",
          },
        ],
        
      },
      {
        title: "Aeronautics / Sailing",
        description: (
          <>Private Pilot License (PPL), BIA (Basic Aeronautical Initiation Certificate), sailing instructor qualification (CQP initiator), and Sailing Level 4.</>
        ),
        tags: [
          {
            name: "BIA",
            icon: "bia",
          },
          {
            name: "PPL",
            icon: "ppl",
          },
          {
            name: "CQP Sailing Instructor",
            icon: "cqp-initiator-voile",
          },
        ],
        
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Projects",
  title: `Projects – ${person.name}`,
  description: `Design and development projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
