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



const projects: Entry[] = [
  {
    title: "Project Lead, Product Designer & Full-Stack Developer",
    org: "Cravd",
    dates: "Sep 2026 – Dec 2026",
    points: [
      "- led a 4-person team in COGS 123 (Social Computing) from concept to a working lunch-planning app for UCSD students, built with React, Firebase, and Vercel",
      "- surveyed 18 students on how they choose dining hall food, then used the findings and instructor feedback to pivot from food reviews to helping friends plan meals together",
      "- built the app's foundation, including onboarding, live “Active now” availability, shared meal posts, and real menus for 31 dishes across nine dining halls",
      "- rewrote Blend, the app's dish-matching feature, to rank dishes by the less-matched friend's fit so a shared pick works for both people",
      "- integrated each teammate's features into the app and led the week 10 redesign in UC San Diego colors",
      "- ran two rounds of in-class user testing; in round 2, 18 people sent 20 invites, 15 were accepted, and the median reply time was 18 seconds",
      "- built the project's case study site presenting our research, testing results, and reflections",
    ],
  },
  {
    title: "Designer & Developer",
    org: "San Ysidro Archive",
    dates: "Jun 2026 – Present",
    points: [
      "- designed the visual identity and UX in Figma and built a community history site for San Ysidro (92173) in React, Vite, and Tailwind, deployed on GitHub Pages",
      "- built a masonry photo library holding around 200 archival photos, a collections system, and neighbor profiles with embedded video interviews",
      "- curated and organized archival photos, artifacts, and documents into themed collections",
      "- wrote an image compression pipeline, fixed SPA routing on static hosting, and added Open Graph tags for faster loads and clean link previews",
      "- helped host an in-person community event that brought the archive offline for 100 attendees",
    ],
  },
  {
    title: "Co-Founder, Brand Director & Web Developer",
    org: "Galeria De HOMÈ",
    dates: "Jan 2025 – Present",
    points: [
      "- co-founded a San Diego art, clothing, and media brand and lead its brand direction, keeping the look and voice consistent across the website, social media, and products",
      "- designed and built galeriadehome.com in React, Vite, and Tailwind, with pages for videos, the GDH Arts Magazine, a photo gallery, and About",
      "- continuously ship new features and content to the site, which pairs with the brand's Shopify store for products and checkout",
      "- run the brand's Instagram and help take pieces like screen-printed trucker hats from design to production",
    ],
  },
  {
    title: "Business & Market Strategy (Team Project)",
    org: "Miro",
    dates: "Sep 2026 – Dec 2026",
    points: [
      "- worked on a team developing Miro, an AI-based B2B software concept that helps grocery stores track expiration dates, automate markdowns, and alert shoppers to discounts",
      "- contributed to market sizing and the business plan",
      "- presented the Porter's Five Forces competitive analysis in the team's pitch",
    ],
  },
];

const experience: Entry[] = [
  {
    title: "Computer Engineer / Web Developer",
    org: "KSDT Radio",
    place: "UCSD",
    dates: "Apr 2026 – Present",
    points: [
      "- helped launch ksdtradio.org, UCSD's student radio site, with a student dev team using Next.js and TypeScript, collaborating through GitHub",
      "- built responsive News, Get Involved, and About pages from designers' Figma mockups for mobile and desktop",
      "- worked on a site that uses Sanity CMS for content and an embedded live stream so the UCSD community can tune in",
    ],
  },
  {
    title: "Web Developer / Publicity",
    org: "Flying Samaritans at UC San Diego",
    place: "UCSD",
    dates: "Sep 2026 – Present",
    points: [
      "- rebuilt the club's Squarespace site as a custom React, Vite, and Tailwind site, giving the club full control of its design and updates",
      "- maintain the site so event, recruitment, and club info stays up to date",
      "- design graphics and social media content to promote club events, recruitment, and announcements",
      "- work with the publicity committee to keep visual branding consistent across social media and the web",
    ],
  },
  {
    title: "Founder & Owner",
    org: "Vintage Resale Business",
    dates: "Aug 2020 – Present",
    points: [
      "- founded and have run a vintage resale business for 6+ years, selling 2,000+ items across Depop, Instagram, and in-person pop-ups",
      "- source, price, and curate inventory using resale market research and seasonal trends",
      "- plan and run pop-up events and vendor collaborations, including logistics",
      "- shoot styled flatlays and edit product photos to keep a consistent visual brand",
    ],
  },
  {
    title: "Apprentice, Project Manager",
    org: "Design for America IDEA Program",
    place: "UCSD",
    dates: "Sep 2025 – Jan 2026",
    points: [
      "- served as project manager for a design team focused on UI/UX innovation for The Nature Conservancy",
      "- defined and guided project goals, keeping design and research work aligned",
      "- led team meetings, set deadlines, and coordinated communication among designers",
    ],
  },
  {
    title: "Research Assistant",
    org: "Bilingualism in Context",
    place: "UCSD",
    dates: "Sep 2025 – Dec 2025",
    points: [
      "- listened to and analyzed English and Spanish audio stimuli to collect and code linguistic data",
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
      "- built features in Kotlin and ran design iterations and usability testing with the engineering researchers",
    ],
  },
];

const work: Entry[] = [
  {
    title: "Barista",
    org: "Starbucks",
    dates: "Jan 2026 – Present",
    points: [
      "- deliver quality barista service in a high-volume environment",
      "- collaborate with associates during peak rushes to maintain speed of service and store cleanliness",
    ],
  },
  {
    title: "Retail Sales Associate",
    org: "PacSun",
    dates: "Nov 2025 – May 2026",
  },
  {
    title: "Associate / Clean Up Crew",
    org: "In-N-Out",
    dates: "Sep 2022 – Apr 2024",
    points: [
      "- delivered excellent customer service by assisting and addressing needs promptly",
      "- collaborated in a fast-paced, team-oriented environment to ensure smooth operations and high efficiency",
    ],
  },
  {
    title: "Barista",
    org: "Tapioca Express",
    dates: "2021 – 2022",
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

         <Section label="projects">
        {projects.map((e) => (
          <Item key={e.org} entry={e} />
        ))}
      </Section>

      <Section label="experience">
        {experience.map((e) => (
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