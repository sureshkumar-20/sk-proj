// src/lib/projects.ts
// Single source of truth for every collection, category and project video.
// No JSON — typed data only, per the brief.

export interface Project {
  /** Stable unique id, used for routing/keyboard-nav and React keys */
  id: string;
  title: string;
  client: string;
  category: string;
  /** Direct playable Supabase Storage URL */
  videoUrl: string;
  /** Short one-line description shown in the player + card */
  blurb: string;
}

export interface ProjectCategory {
  id: string;
  name: string;
  projects: Project[];
}

export interface Collection {
  id: string;
  /** Display name of the client / brand */
  name: string;
  /** Short eyebrow line, e.g. industry */
  tagline: string;
  /** Longer synopsis for the collection's detail header */
  synopsis: string;
  /** Poster accent used for glow + gradient per collection */
  accent: string;
  /** Categories — most collections have a single implicit "All" category */
  categories: ProjectCategory[];
}

const netlush: Collection = {
  id: "netlush-technologies",
  name: "Netlush Technologies",
  tagline: "Corporate & Digital Marketing",
  synopsis:
    "A full run of brand films for a growing tech company — from an internship documentary to performance-driven digital ad cuts.",
  accent: "#E7B457",
  categories: [
    {
      id: "all",
      name: "All Films",
      projects: [
        {
          id: "netlush-internship",
          title: "Internship Video",
          client: "Netlush Technologies",
          category: "Brand Documentary",
          videoUrl:
            "https://mzfrcpyjiulalhiabipu.supabase.co/storage/v1/object/public/Portfolio/Senthil/NETLUSH-%20Internship.mp4",
          blurb: "A behind-the-scenes look at life inside the Netlush internship program.",
        },
        {
          id: "netlush-company-ad",
          title: "Company Advertisement",
          client: "Netlush Technologies",
          category: "Brand Film",
          videoUrl:
            "https://mzfrcpyjiulalhiabipu.supabase.co/storage/v1/object/public/Portfolio/Senthil/Netlush%20Technology%20Ad%20.mp4",
          blurb: "The core brand advertisement establishing Netlush's identity.",
        },
        {
          id: "netlush-corporate-ad",
          title: "Corporate Advertisement",
          client: "Netlush Technologies",
          category: "Corporate Film",
          videoUrl:
            "https://mzfrcpyjiulalhiabipu.supabase.co/storage/v1/object/public/Portfolio/Senthil/Netlush%20Ad%202.mp4",
          blurb: "A polished corporate cut built for partner and investor decks.",
        },
        {
          id: "netlush-ai-digital-marketing",
          title: "AI Digital Marketing",
          client: "Netlush Technologies",
          category: "Digital Marketing",
          videoUrl:
            "https://mzfrcpyjiulalhiabipu.supabase.co/storage/v1/object/public/Portfolio/Senthil/Digital%20Marketing%20-%20Netlush%20Technologies.mp4",
          blurb: "A performance-first cut promoting Netlush's AI-driven marketing services.",
        },
      ],
    },
  ],
};

const modernComputerz: Collection = {
  id: "modern-computerz",
  name: "Modern Computerz",
  tagline: "Advertisements & Installation Documentation",
  synopsis:
    "The largest body of work in the archive — retail advertisements shot across Karur, alongside on-site installation documentation for CCTV & solar deployments.",
  accent: "#D65F3C",
  categories: [
    {
      id: "advertisements",
      name: "Advertisements",
      projects: [
        {
          id: "mc-master",
          title: "Modern Computerz Master",
          client: "Modern Computerz",
          category: "Advertisement",
          videoUrl:
            "https://mzfrcpyjiulalhiabipu.supabase.co/storage/v1/object/public/Portfolio/Senthil/Modern%20Computerz%20Master.mp4",
          blurb: "The flagship master advertisement for the Modern Computerz brand.",
        },
        {
          id: "mc-karur-ad",
          title: "Karur Advertisement",
          client: "Modern Computerz",
          category: "Advertisement",
          videoUrl:
            "https://mzfrcpyjiulalhiabipu.supabase.co/storage/v1/object/public/Portfolio/Senthil/Karur%20Advertisement.mp4",
          blurb: "A localized advertisement built for the Karur market.",
        },
        {
          id: "mc-solar-360",
          title: "Solar 360 Camera Advertisement",
          client: "Modern Computerz",
          category: "Advertisement",
          videoUrl:
            "https://mzfrcpyjiulalhiabipu.supabase.co/storage/v1/object/public/Portfolio/Senthil/Solar%20360%20camera%20MODERN%20COMPUTERZ%20AD.mp4",
          blurb: "Product-led advertisement for solar-powered 360° security cameras.",
        },
        {
          id: "mc-cctv-exchange",
          title: "CCTV Exchange Advertisement",
          client: "Modern Computerz",
          category: "Advertisement",
          videoUrl:
            "https://mzfrcpyjiulalhiabipu.supabase.co/storage/v1/object/public/Portfolio/Senthil/Cctv%20exchange%20available%20ad.mp4",
          blurb: "Promotional cut for the CCTV exchange program.",
        },
        {
          id: "mc-decoration-shop",
          title: "Decoration Shop Advertisement",
          client: "Modern Computerz",
          category: "Advertisement",
          videoUrl:
            "https://mzfrcpyjiulalhiabipu.supabase.co/storage/v1/object/public/Portfolio/Senthil/Decoration%20shop%20AD%200623.mp4",
          blurb: "A vibrant advertisement produced for a partnered decoration shop.",
        },
        {
          id: "mc-rise",
          title: "Rise Modern Computerz",
          client: "Modern Computerz",
          category: "Advertisement",
          videoUrl:
            "https://mzfrcpyjiulalhiabipu.supabase.co/storage/v1/object/public/Portfolio/Senthil/Rise%20Modern%20Computerz%20in%20Karur.mp4",
          blurb: "A growth-story film charting the rise of Modern Computerz in Karur.",
        },
      ],
    },
    {
      id: "installation-projects",
      name: "Installation Projects",
      projects: [
        {
          id: "mc-virupatchi",
          title: "Virupatchi Site",
          client: "Modern Computerz",
          category: "Installation Documentation",
          videoUrl:
            "https://mzfrcpyjiulalhiabipu.supabase.co/storage/v1/object/public/Portfolio/Senthil/Virupatchi%20site%204-4-26.mp4",
          blurb: "On-site installation documentation from the Virupatchi deployment.",
        },
        {
          id: "mc-puspathur",
          title: "Puspathur Site",
          client: "Modern Computerz",
          category: "Installation Documentation",
          videoUrl:
            "https://mzfrcpyjiulalhiabipu.supabase.co/storage/v1/object/public/Portfolio/Senthil/Puspathur%20Site-1.mp4",
          blurb: "On-site installation documentation from the Puspathur deployment.",
        },
        {
          id: "mc-ottanchathiram",
          title: "Ottanchathiram Market Site",
          client: "Modern Computerz",
          category: "Installation Documentation",
          videoUrl:
            "https://mzfrcpyjiulalhiabipu.supabase.co/storage/v1/object/public/Portfolio/Senthil/Ottanchathiram%20market%20site%20New.mp4",
          blurb: "Installation coverage from the Ottanchathiram market site.",
        },
        {
          id: "mc-arulkumaran",
          title: "Arulkumaran Site",
          client: "Modern Computerz",
          category: "Installation Documentation",
          videoUrl:
            "https://mzfrcpyjiulalhiabipu.supabase.co/storage/v1/object/public/Portfolio/Senthil/Arulkumaran%20new.mp4",
          blurb: "Installation coverage from the Arulkumaran site.",
        },
        {
          id: "mc-alagapuri",
          title: "Alagapuri Site",
          client: "Modern Computerz",
          category: "Installation Documentation",
          videoUrl:
            "https://mzfrcpyjiulalhiabipu.supabase.co/storage/v1/object/public/Portfolio/Senthil/Alagapuri.mp4",
          blurb: "Installation coverage from the Alagapuri site.",
        },
      ],
    },
  ],
};

const pohar: Collection = {
  id: "pohar-community-paramedical-college",
  name: "Pohar Community & Paramedical College",
  tagline: "Education & Admissions",
  synopsis:
    "Two campaign films built to drive course awareness and admissions for the paramedical college.",
  accent: "#5FA8D6",
  categories: [
    {
      id: "all",
      name: "All Films",
      projects: [
        {
          id: "pohar-new-course",
          title: "New Course Promotion",
          client: "Pohar Community & Paramedical College",
          category: "Course Promotion",
          videoUrl:
            "https://mzfrcpyjiulalhiabipu.supabase.co/storage/v1/object/public/Portfolio/Dm%20project/POHAR%20COMMUNTY%20AND%20PARAMEDICAL%20COLLEGE%20New%20Course.mp4",
          blurb: "A promotional film announcing new courses at the college.",
        },
        {
          id: "pohar-admission-campaign",
          title: "Admission Campaign",
          client: "Pohar Community & Paramedical College",
          category: "Admissions",
          videoUrl:
            "https://mzfrcpyjiulalhiabipu.supabase.co/storage/v1/object/public/Portfolio/Dm%20project/Recreation%20POHAR%20COMMUNITY%20AND%20PARAMEDICAL%20COLLEGE.mp4",
          blurb: "A recreation-driven campaign film built to boost admissions.",
        },
      ],
    },
  ],
};

const psklLilliput: Collection = {
  id: "pskl-lilliput",
  name: "PSKL Lilliput",
  tagline: "Brand Film",
  synopsis: "A single signature brand film produced for PSKL Lilliput.",
  accent: "#7ED6A5",
  categories: [
    {
      id: "all",
      name: "All Films",
      projects: [
        {
          id: "pskl-lilliput",
          title: "PSKL Lilliput",
          client: "PSKL Lilliput",
          category: "Brand Film",
          videoUrl:
            "https://mzfrcpyjiulalhiabipu.supabase.co/storage/v1/object/public/Portfolio/Dm%20project/PSKL%20Lilliput.mp4",
          blurb: "The signature brand film produced for PSKL Lilliput.",
        },
      ],
    },
  ],
};

const jkSolar: Collection = {
  id: "jk-solar",
  name: "JK Solar",
  tagline: "Product Advertisement",
  synopsis: "A product advertisement produced for JK Solar's panel range.",
  accent: "#F2C572",
  categories: [
    {
      id: "all",
      name: "All Films",
      projects: [
        {
          id: "jk-solar-panel-ad",
          title: "Solar Panel Advertisement",
          client: "JK Solar",
          category: "Product Advertisement",
          videoUrl:
            "https://mzfrcpyjiulalhiabipu.supabase.co/storage/v1/object/public/Portfolio/Dm%20project/Jk%20solar%20Panel%20Ad%20new.mp4",
          blurb: "A product advertisement showcasing JK Solar's panel range.",
        },
      ],
    },
  ],
};

export const collections: Collection[] = [
  netlush,
  modernComputerz,
  pohar,
  psklLilliput,
  jkSolar,
];

/** Flat helper: every project across every collection, in order */
export function allProjects(): Project[] {
  return collections.flatMap((c) => c.categories.flatMap((cat) => cat.projects));
}

/** Flat helper: every project within a single collection, in order across categories */
export function collectionProjects(collection: Collection): Project[] {
  return collection.categories.flatMap((cat) => cat.projects);
}

export function getCollection(id: string): Collection | undefined {
  return collections.find((c) => c.id === id);
}

export function projectCount(collection: Collection): number {
  return collectionProjects(collection).length;
}
