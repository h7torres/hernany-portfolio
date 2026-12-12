export const metadata = { title: "Resume — Hernany Torres" };

// Put your PDF at public/resume.pdf. Files in public/ don't get the basePath added
// automatically, so the repo name is included here. Remove it if you drop basePath.
const PDF_URL = "/Hernany Torres - Resume.pdf";

type Entry = {
  title: string;
  org: string;
  place?: string;
  dates: string;
  points?: string[];
};

const experience: Entry[] = [
  {
    title: "Computer Engineer / Web Developer",
    org: "KSDT Radio",
    place: "UCSD",
    dates: "Apr 2026 – Present",
    points: [
      "- develop the station’s website with a student dev team using Next.js and TypeScript, collaborating through GitHub",
      "- build pages from shared Figma designs, translating UI mockups into responsive components",
    ],
  },
  {
    title: "Web Developer / Publicity",
    org: "Flying Samaritans at UC San Diego",
    place: "UCSD",
    dates: "Sep 2026 – Present",
    points: [
      "- design graphics and social media content to promote club events, recruitment, and announcements",
      "- develop, design, and maintain the club’s website using React, keeping info up to date",
      "- work with the publicity committee to keep visual branding consistent across social media and the web",
    ],
  },
  {
    title: "Owner",
    org: "Vintage Clothing Seller",
    dates: "Aug 2020 – Present",
    points: [
      "- grew a vintage resale business to 2,000+ items sold, both in person and online",
      "- source and price inventory based on resale and seasonal trend research",
      "- run pop-ups and vendor collaborations; shoot and edit product photos for a consistent visual brand",
    ],
  },
  {
    title: "Apprentice, Project Manager",
    org: "Design for America IDEA Program",
    place: "UCSD",
    dates: "Sep 2025 – Jan 2026",
    points: [
      "- served as project manager within a design team focused on UI/UX innovation for The Nature Conservancy",
      "- developed and guided project goals, aligning design and research efforts",
      "- led team meetings, set deadlines, and coordinated communication among designers",
    ],
  },
  {
    title: "Research Assistant",
    org: "Bilingualism in Context",
    place: "UCSD",
    dates: "Sep 2025 – Dec 2025",
    points: [
      "- listened to and analyzed audio stimuli in English and Spanish to collect and code linguistic data",
      "- contributed to data quality control and organization in Excel",
    ],
  },
  {
    title: "App Developer",
    org: "GATE Center for Electric Drive Transportation",
    place: "SDSU",
    dates: "Jun 2024 – Oct 2024",
    points: [
      "- collaborated with postdoctoral electrical engineering researchers to design and develop an Android app that tracks and visualizes research data",
      "- built features in Kotlin and ran design iterations and usability testing for engineering researchers",
    ],
  },
];

const projects: Entry[] = [
  {
    title: "Team Lead, Product Designer & Full-Stack Developer",
    org: "Cravd",
    dates: "Sep 2026 – Dec 2026",
    points: [
      "- led a 4-person team building a social dining hall app in Figma, React, and Firebase, deployed on Vercel",
      "- surveyed students and used findings plus instructor feedback to pivot from an informational app to a social app",
      "- tested the prototype live with classmates over two demo rounds, redesigning key features between rounds",
    ],
  },
  {
    title: "Designer & Developer",
    org: "San Ysidro Archive",
    dates: "Jun 2026 – Present",
    points: [
      "- designed the UX in Figma and built a San Ysidro community history site in React, Vite, and Tailwind",
      "- built a photo library, collections system, and resident video profiles from curated archival materials",
      "- wrote an image compression pipeline and fixed SPA routing, improving page load speed",
      "- helped host an in-person community event that brought the archive offline for 100 attendees",
    ],
  },
];

const work: Entry[] = [
  { title: "Barista", org: "Starbucks", dates: "Jan 2026 – Present" },
  //{ title: "Retail Sales Associate", org: "PacSun", dates: "Nov 2025 – May 2026" },
  //{ title: "Associate", org: "In-N-Out", dates: "Sep 2022 – Apr 2024" },
];

const education: Entry[] = [
  {
    title: "B.S. Cognitive Science, Design and Interaction",
    org: "University of California San Diego",
    dates: "Expected Jun 2027",
  },
  {
    title: "A.S. Liberal Arts and Sciences: Mathematics and Pre-Engineering",
    org: "San Diego City College",
    dates: "Sep 2022 – Jun 2025",
  },
];

const skills = [
  {
    label: "research",
    items: "usability testing, user interviews, qualitative data coding, synthesis, information architecture",
  },
  {
    label: "design",
    items: "wireframing, prototyping, responsive ui design, visual design",
  },
  {
    label: "tools",
    items: "figma, framer, photoshop, illustrator, lightroom, indesign, notion",
  },
  {
    label: "development",
    items: "react, next.js, typescript, javascript, tailwind css, html, vite, firebase, vercel, git/github, kotlin, mongodb",
  },
  { label: "languages", items: "English and Spanish (bilingual)" },
];

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-14">
      <h2 className="text-base text-neutral-400">{label}</h2>
      <div className="mt-4 space-y-7">{children}</div>
    </div>
  );
}

function Item({ entry }: { entry: Entry }) {
  return (
    <div>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <p className="text-base">
          {entry.org}
          <span className="text-neutral-400">
            {" "}
            · {entry.title}
            {entry.place && `, ${entry.place}`}
          </span>
        </p>
        <p className="shrink-0 text-xs text-neutral-400">{entry.dates}</p>
      </div>
      {entry.points && (
        <ul className="mt-2 space-y-1 text-sm leading-relaxed">
          {entry.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function ResumePage() {
  return (
    <section>
      <a
        href={PDF_URL}
        target="_blank"
        rel="noreferrer"
        className="inline-block text-xs text-neutral-400 transition-colors hover:text-black"
      >
        download pdf ↗
      </a>
        <Section label="education">
        {education.map((e) => (
          <Item key={e.org} entry={e} />
        ))}
      </Section>  

    <Section label="skills">
        <dl className="space-y-3 text-sm leading-relaxed">
          {skills.map(({ label, items }) => (
            <div key={label} className="grid gap-1 sm:grid-cols-[110px_1fr]">
              <dt className="text-xs text-neutral-400">{label}</dt>
              <dd>{items}</dd>
            </div>
          ))}
        </dl>
      </Section>
      
      <Section label="experience">
        {experience.map((e) => (
          <Item key={e.org} entry={e} />
        ))}
      </Section>

      <Section label="projects">
        {projects.map((e) => (
          <Item key={e.org} entry={e} />
        ))}
      </Section>



      <Section label="work">
        {work.map((e) => (
          <Item key={e.org} entry={e} />
        ))}
      </Section>

      
    </section>
  );
}