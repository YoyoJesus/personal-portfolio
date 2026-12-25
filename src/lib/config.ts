import type { SiteConfig, SiteContent } from "./types";

export const SITE_CONFIG: SiteConfig = {
  title: "Austin Sternberg - Computer Science Student",
  author: "Austin Sternberg",
  description: "CS Senior @ Kent State, with a passion for web development & cybersecurity.",
  lang: "en",
  siteLogo: "/austin-small.jpg",
  navLinks: [
    { text: "Experience", href: "#experience" },
    { text: "Education", href: "#education" },
    { text: "Certifications", href: "#certifications" },
    { text: "Leadership", href: "#leadership" },
    { text: "Projects", href: "#projects" },
    { text: "Workspace", href: "#workspace" },
    { text: "When I'm Not Coding", href: "#not-coding" },
    { text: "About", href: "#about" },
  ],
  socialLinks: [
    { text: "Linktree", href: "https://yoyojesus.xyz" },
    { text: "LinkedIn", href: "https://www.linkedin.com/in/austin-sternberg/" },
    { text: "Github", href: "https://github.com/yoyojesus" },
    { text: "Youtube", href: "https://www.youtube.com/@yoyojesus" },
  ],
  socialImage: "/history/current-desktop.webp",
  canonicalURL: "https://asternberg.xyz",
  activity: {
    letterboxd: "yoyojesus",
    letterboxdFavorites: ["the-martian", "scott-pilgrim-vs-the-world", "the-social-network", "ford-v-ferrari"],
    steam: "76561198820308988",
    xbox: "Yoyojesus",
    github: "yoyojesus",
    archidekt: "Yoyojesus",
    commanderDecks: [5327114, 5604961, 5644952],
  },
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    name: "Austin Sternberg",
    specialty: "Computer Science Student",
    summary:
      "CS Senior at Kent State University. President for HacKSU, Kent State's premier computer science club. President of Kent State Combat Robotics.",
    email: "austinsternberg45@gmail.com",
    resume: "https://resume.asternberg.xyz",
    blog: "https://blog.yoyojesus.xyz",
    speach: "https://speach.asternberg.xyz",
  },
  hackerHero: {
    specialty: "CTF Competitor & Security Enthusiast",
    summary:
      "I take systems apart to see how they break, then put them back together stronger. Web apps, networks, and whatever the next challenge throws at me.",
    wins: [
      { place: "1st", event: "Hack The Nest 2026 CTF" },
      { place: "1st", event: "Hack Dearborn 4" },
      { place: "1st", event: "Nex Hacks 2026 - DevSwarm & Token Company Tracks" },
      { place: "1st", event: "Quantum CTF @ BSidesCLE 2026" },
      { place: "4th", event: "Capture Ohio CTF 2025" },
    ],
  },
  experience: [
    {
      company: "Kent State University",
      logo: "/logos/kent-state-cs.png",
      position: "Undergraduate Research Assistant",
      startDate: "October 2026",
      endDate: "Present",
      workType: "Research - Paid",
      summary: [
        "Serve on the ML/AI team of a state-funded applied AI research project, one of three faculty-led teams alongside full-stack development and security.",
        "Develop and evaluate machine learning code for the project in Python.",
        "Coordinate with the full-stack and security teams on planning, documentation, and task tracking, reporting progress in regular team meetings.",
        "Work under a confidentiality agreement, following sponsored-research data-handling requirements and keeping project data and code on approved project systems.",
      ],
    },
    {
      company: "Kent State University",
      logo: "/logos/kent-state-cs.png",
      position: "Choose Ohio First Undergraduate Researcher",
      startDate: "August 2023",
      endDate: "Present",
      workType: "Research - Scholarship",
      summary: [
        "Built Bluetooth wearable badges and a Python pipeline that classify meeting effectiveness, reaching 93.8% accuracy with Random Forest on 16 recorded meetings and winning Best Presentation at the 2026 Choose Ohio First Research Symposium.",
        "Compared dashcam video and wristband GSR for detecting driving stress, fine-tuning YOLOv11 on BDD100K and benchmarking six classifiers; the video and OBD model reached 91.5% accuracy and 0.98 AUC.",
        "Ran VR driving-simulator studies with Empatica E4 wristbands and analyzed motion and electrodermal activity data to model driving stress and cybersickness susceptibility in WEKA.",
        "Moved the badges' speaker detection on-device as TinyML scoring and built an observer panel that records ground-truth labels for evaluation.",
      ],
    },
    {
      company: "Awetomaton Ltd",
      logo: "/logos/awetomaton.svg",
      position: "Information Technology Intern",
      startDate: "May 2026",
      endDate: "August 2026",
      workType: "Internship",
      summary: [
        "Developed internal tools to help streamline operations and improve efficiency across the company.",
        "Improved previous workflows, implementing strong and more scalable solutions to help the company grow.",
        "Worked closely with one of the founders to improve tools and workflows, and learm some of the day-to-day of this small but growing company.",
      ],
    },
    {
      company: "Riverside Local Schools",
      logo: "/logos/riverside.svg",
      position: "IT Intern",
      startDate: "May 2025",
      endDate: "Jan 2026",
      workType: "Internship - Seasonal",
      summary: [
        "Supported network and device maintenance across district buildings.",
        "Troubleshooting hardware and software issues for staff, classrooms, and students.",
        "Assisted with system upgrades and deployment of new technologies.",
        "Worked closely with the IT team to troubleshoot and resolve networking issues and ensure optimal performance of school systems.",
        "Lead student workers in learning how to repair and maintain devices used by students and staff.",
      ],
    },
    {
      company: "Riverside Local Schools",
      logo: "/logos/riverside.svg",
      position: "IT Student",
      startDate: "Jun 2022",
      endDate: "Feb 2025",
      workType: "Seasonal",
      summary: [
        "Assessed and repaired student devices, primarily chromebooks.",
        "Cleaned and inventoried tech equipment across the district.",
        "Prepared devices for sale or disposal, primarily through the deletion and destruction of data to DOTD standards.",
        "Took inventory of all technology assets in the district, and set up equipment for classroom use.",
      ],
    },
  ],
  education: [
    {
      institution: "Kent State University",
      logo: "/logos/kent-state.jpg",
      degree: "B.S. in Computer Science",
      startYear: "2023",
      expectedEndYear: "2027",
      concentration: "Cybersecurity",
      gpa: "3.88",
      distinctions: ["Honors", "Choose Ohio First Scholar"],
      honorRolls: [
        { name: "President's List", terms: ["Fall 2024", "Spring 2025", "Fall 2025", "Spring 2026"] },
        { name: "Dean's List", terms: ["Fall 2023", "Spring 2024"] },
      ],
    },
  ],
  certifications: [
    {
      name: "CCNA: Switching, Routing, and Wireless Essentials",
      issuer: "Cisco",
      issued: "Dec 2025",
      credentialUrl: "https://www.credly.com/badges/f8a719db-2ce8-4ca8-8f05-78e4cbe9a12a",
      badge: "/badges/ccna-srwe.png",
    },
    {
      name: "TestOut Security Pro",
      issuer: "CompTIA",
      issued: "Dec 2025",
      credentialId: "6-1C6-2VV94E",
      credentialUrl: "https://certification.testout.com/verifycert/6-1C6-2VV94E",
      badge: "/badges/testout-security-pro.png",
      summary:
        "Securing Windows and Linux endpoints: user configuration, Active Directory group policy enforcement, and basic Cisco network security. Earned through Information Technology Security.",
    },
    {
      name: "TestOut Hybrid Server Pro: Core",
      issuer: "CompTIA",
      issued: "Dec 2025",
      credentialId: "6-1C6-2VV3D4",
      credentialUrl: "https://certification.testout.com/verifycert/6-1C6-2VV3D4",
      badge: "/badges/testout-hybrid-server-pro.png",
      summary:
        "Windows Server administration: Active Directory, Server Manager, trusts, DHCP and DNS, plus Linux security basics. Earned through Server Administration and Configuration 1.",
    },
    {
      name: "CCNA: Introduction to Networks",
      issuer: "Cisco",
      issued: "Oct 2025",
      credentialUrl: "https://www.credly.com/badges/fc867185-1dcb-4e8e-83c6-5048750e1319",
      badge: "/badges/ccna-itn.png",
    },
    {
      name: "General Mobile Radio Service (GMRS) License",
      issuer: "Federal Communications Commission",
      issued: "Mar 2025",
      expires: "Mar 2035",
      badge: "/badges/fcc-seal.png",
      badgeTile: "#16325c",
    },
    {
      name: "Social and Behavioral Research",
      issuer: "CITI Program",
      issued: "Oct 2024",
      expires: "Oct 2027",
      credentialId: "65936957",
      badge: "/badges/citi-program.svg",
      badgeTile: "#ffffff",
      credentialUrl: "https://www.citiprogram.org/verify/?wd6fd270b-d214-498b-a7bd-8e04aa6af11e-65936957",
    },
    {
      name: "Biomedical Responsible Conduct of Research Course 1",
      issuer: "CITI Program",
      issued: "Oct 2024",
      credentialId: "65936958",
      badge: "/badges/citi-program.svg",
      badgeTile: "#ffffff",
      credentialUrl: "https://www.citiprogram.org/verify/?w46cdd6c9-a846-456c-b9e2-290aa4c8c269-65936958",
    },
  ],
  leadership: [
    {
      company: "HacKSU",
      logo: "/logos/hacksu.svg",
      position: "President",
      startDate: "August 2026",
      endDate: "Present",
      workType: "Part-Time",
      summary: [
        "Manage a team of 15+ executive members to plan and execute events for a club of 100+ members.",
        "Oversee the planning and execution of the club's annual events, including a hackathon, CTF, and various workshops and speaker events throughout the year.",
        "Build connections with industry professionals to bring in speakers and sponsors for events, and to create opportunities for members.",
        "Lead weekly executive meetings to coordinate efforts across different teams and ensure the success of club events.",
      ],
      previousPositions: [
        {
          position: "Events Coordinator",
          startDate: "Jan 2025",
          endDate: "August 2026",
        },
      ],
      hacker: {
        position: "CTF Director",
        previousPositions: [
          { position: "President", startDate: "August 2026", endDate: "Present" },
          { position: "Events Coordinator", startDate: "Jan 2025", endDate: "August 2026" },
        ],
        summary: [
          "Run Kent Hack It, HacKSU's annual capture-the-flag competition, from challenge design through game day.",
          "Write and test challenges across web exploitation, forensics, cryptography, and reverse engineering.",
          "Teach members the fundamentals through workshops and practice challenges, and build HacKSU's competitive CTF team.",
        ],
      },
    },
    {
      company: "KSU Combat Robotics",
      logo: "/logos/ksucombat.webp",
      hackerHidden: true,
      position: "President",
      startDate: "May 2025",
      endDate: "Present",
      workType: "Part-Time",
      summary: [
        "Lead a team of 30+ members in designing, building, and repairing combat robots for competition.",
        "Organize meetings, delegate tasks, and manage the club's budget and resources with the support of the executive team.",
        "Coordinate with departmental and university officials to ensure club events run smoothly and within guidelines.",
        "Develop lessons and workshops to teach members how to use tools like CAD software, soldering, and electronics.",
      ],
      previousPositions: [
        {
          position: "Project Manager",
          startDate: "May 2024",
          endDate: "May 2025",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Inquisitor",
      status: "Prototype",
      openSource: true,
      hackathon: { name: "Hack The Nest 2026", href: "https://hackthenest.tech/" },
      summary:
        "A continuous authentication prototype that uses keyboard and mouse timing to flag unfamiliar users. A background Rust agent collects timing summaries for a per-user machine learning model, with a web dashboard for alerts.",
      linkSource: "https://github.com/hack-the-nest-but-happier/Inquisitor",
      linkWriteup: "https://devpost.com/software/inquisitor-io",
      linkVideo: "https://youtu.be/tqeCtaJPcYo",
      image: "/inquisitor.webp",
      languages: [
        { icon: "devicon-rust-original", name: "Rust", languageLink: "https://www.rust-lang.org/" },
        { icon: "devicon-python-plain colored", name: "Python", languageLink: "https://www.python.org/" },
        { icon: "devicon-flask-original colored", name: "Flask", languageLink: "https://flask.palletsprojects.com/" },
        {
          icon: "devicon-typescript-plain colored",
          name: "TypeScript",
          languageLink: "https://www.typescriptlang.org/",
        },
        { icon: "devicon-pytorch-original colored", name: "PyTorch", languageLink: "https://pytorch.org/" },
      ],
      collaborators: [
        { name: "Ian Rohrbacher", image: "/collaborators/ianr.jpg", profileLink: "http://rohrbacher.cc/" },
        {
          name: "Conner Brunner",
          image: "/collaborators/connerb.jpg",
          profileLink: "https://www.linkedin.com/in/conner-brunner/",
        },
        {
          name: "Colin Grant",
          image: "/collaborators/coling.jpg",
          profileLink: "https://www.linkedin.com/in/colin-grant-3062cg/",
        },
      ],
    },
    {
      name: "BluQ",
      status: "Prototype",
      openSource: true,
      awards: [{ label: "1st place at Hack Dearborn 4", href: "https://devpost.com/software/bluq" }],
      summary:
        "TCP/IP implemented in Bluetooth to build a simple chat application. Built with python and Angular for user frontend. ",
      linkPreview: "/",
      linkSource: "https://github.com/IanRohrbacher/Dearborn-Hack-2025",
      linkWriteup: "https://devpost.com/software/bluq",
      image: "/bluq.webp",
      languages: [
        { icon: "devicon-python-plain colored", name: "Python", languageLink: "https://www.python.org/" },
        { icon: "devicon-angular-plain colored", name: "Angular", languageLink: "https://angular.dev/" },
        { icon: "devicon-flask-original colored", name: "Flask", languageLink: "https://flask.palletsprojects.com/" },
        {
          icon: "devicon-raspberrypi-plain colored",
          name: "Raspberry Pi",
          languageLink: "https://www.raspberrypi.com/",
        },
        { icon: "devicon-bash-plain", name: "Bash", languageLink: "https://www.gnu.org/software/bash/" },
      ],
      collaborators: [
        {
          name: "Ian Rohrbacher",
          image: "/collaborators/ianr.jpg",
          profileLink: "http://rohrbacher.cc/",
        },
        {
          name: "Mason Bair",
          image: "/collaborators/masonb.jpg",
          profileLink: "https://www.masonbair.com/",
        },
        {
          name: "Noah Al-lahabi",
          image: "/collaborators/noaha.jpg",
          profileLink: "https://enderhubris.github.io/my_happy_site/",
        },
      ],
    },
    {
      name: "narr0w",
      status: "Prototype",
      openSource: true,
      awards: [
        {
          label: "2 track wins at NexHacks 2026",
          href: "https://devpost.com/software/triage-flow",
          details: "DevSwarm and The Token Company",
        },
      ],
      summary:
        "An automated ticketing assignment system for IT and DevOps teams. Built with SvelteKit, FastAPI, n8n, and OpenRouter.",
      linkPreview: "/",
      linkSource: "https://github.com/nexhacks2026/nexhacks-2026",
      linkWriteup: "https://devpost.com/software/triage-flow",
      linkVideo: "https://youtu.be/ljD6mwbQLj0",
      image: "/narrow.webp",
      languages: [
        { icon: "devicon-python-plain colored", name: "Python", languageLink: "https://www.python.org/" },
        { icon: "devicon-fastapi-plain colored", name: "FastAPI", languageLink: "https://fastapi.tiangolo.com/" },
        { icon: "devicon-svelte-plain colored", name: "SvelteKit", languageLink: "https://svelte.dev/" },
        { icon: "devicon-docker-plain colored", name: "Docker", languageLink: "https://www.docker.com/" },
        { icon: "https://n8n.io/favicon.ico", name: "n8n", languageLink: "https://n8n.io/" },
        {
          icon: "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/openrouter-icon.png",
          name: "OpenRouter",
          languageLink: "https://openrouter.ai/",
        },
        {
          icon: "devicon-digitalocean-plain colored",
          name: "DigitalOcean",
          languageLink: "https://www.digitalocean.com/",
        },
      ],
      collaborators: [
        {
          name: "Andrew Roddy",
          image: "/collaborators/andrewr.jpg",
          profileLink: "https://andrewroddy.com/",
        },
        {
          name: "TJ Raklovits",
          image: "/collaborators/tjk.jpeg",
          profileLink: "https://monster0506.dev/",
        },
        {
          name: "Mason Bair",
          image: "/collaborators/masonb.jpg",
          profileLink: "https://www.masonbair.com/",
        },
      ],
    },
    {
      name: "Holotrace",
      status: "Prototype",
      openSource: true,
      hackathon: { name: "SteelHacks XIII", href: "https://steelhacksxiii.devpost.com/" },
      summary:
        "Turns photos of hand-drawn circuits into editable digital circuits. Built with SvelteKit, Tauri, OpenCV, and custom PyTorch models. The AI model server is currently offline.",
      linkPreview: "https://app.ifyousmellityouwilleventuallydie.tech/",
      linkSource: "https://github.com/HappyCoderHackathons/holotrace",
      linkWriteup: "https://devpost.com/software/holotrace",
      image: "/holotrace.webp",
      languages: [
        { icon: "devicon-svelte-plain colored", name: "SvelteKit", languageLink: "https://svelte.dev/" },
        { icon: "devicon-tauri-plain colored", name: "Tauri", languageLink: "https://tauri.app/" },
        { icon: "devicon-rust-original", name: "Rust", languageLink: "https://www.rust-lang.org/" },
        { icon: "devicon-python-plain colored", name: "Python", languageLink: "https://www.python.org/" },
        { icon: "devicon-opencv-plain colored", name: "OpenCV", languageLink: "https://opencv.org/" },
        { icon: "devicon-pytorch-original colored", name: "PyTorch", languageLink: "https://pytorch.org/" },
      ],
      collaborators: [
        {
          name: "Noah Al-lahabi",
          image: "/collaborators/noaha.jpg",
          profileLink: "https://enderhubris.github.io/my_happy_site/",
        },
        { name: "Ian Rohrbacher", image: "/collaborators/ianr.jpg", profileLink: "http://rohrbacher.cc/" },
        {
          name: "Savar Shrestha",
          image: "/collaborators/savars.jpg",
          profileLink: "https://www.linkedin.com/in/savar-shrestha/",
        },
      ],
    },
    {
      name: "Dependency Domino",
      status: "Prototype",
      openSource: true,
      hackathon: { name: "HackOHI/O 2026", href: "https://hackohio2026.devpost.com/" },
      summary:
        "Turns a project's lockfile into an interactive dependency graph. Pick any package to simulate a compromise and see everything that depends on it, with known advisories pulled from OSV.dev. Built with SvelteKit and Cytoscape.",
      hacker: {
        summary:
          "A supply-chain blast radius mapper. Feed it an npm, pnpm, Yarn, or Bun lockfile, mark any package as compromised, and trace every dependent back to the project root, with OSV.dev advisories layered on top.",
      },
      linkPreview: "https://dependency.toolsmith.online/",
      linkSource: "https://github.com/YoyoJesus/Dependency-Domino",
      linkWriteup: "https://devpost.com/software/dependency-domino",
      linkVideo: "https://youtu.be/YfDgcvHxvYQ",
      image: "/dependency-domino.webp",
      languages: [
        { icon: "devicon-svelte-plain colored", name: "SvelteKit", languageLink: "https://svelte.dev/" },
        {
          icon: "devicon-typescript-plain colored",
          name: "TypeScript",
          languageLink: "https://www.typescriptlang.org/",
        },
        {
          icon: "https://js.cytoscape.org/img/cytoscape-logo.svg",
          name: "Cytoscape.js",
          languageLink: "https://js.cytoscape.org/",
        },
        { icon: "devicon-tailwindcss-plain colored", name: "TailwindCSS", languageLink: "https://tailwindcss.com/" },
        { icon: "https://osv.dev/static/img/favicon-32x32.png", name: "OSV.dev", languageLink: "https://osv.dev/" },
        { icon: "devicon-vitest-plain colored", name: "Vitest", languageLink: "https://vitest.dev/" },
      ],
      collaborators: [
        {
          name: "Savar Shrestha",
          image: "/collaborators/savars.jpg",
          profileLink: "https://www.linkedin.com/in/savar-shrestha/",
        },
        {
          name: "Conner Brunner",
          image: "/collaborators/connerb.jpg",
          profileLink: "https://www.linkedin.com/in/conner-brunner/",
        },
      ],
    },
    {
      name: "Python INFOSEC",
      status: "Active",
      openSource: true,
      summary: "A collection of python scripts for various information security and reconnaissance tasks.",
      hacker: {
        summary:
          "My personal recon toolkit: a collection of python scripts for scanning, enumeration, and other information security tasks.",
      },
      linkPreview: "/",
      linkSource: "https://github.com/YoyoJesus/python-INFOsec",
      linkWriteup: "/",
      image: "/infosec.png",
      languages: [{ icon: "devicon-python-plain colored", name: "Python", languageLink: "https://www.python.org/" }],
    },
    {
      name: "ToolSmith",
      status: "Active",
      summary:
        "A suite of professional tools built with Svelte & WASM, hosted on Vercel. Uses the Typst typesetting system to generate beautiful, custom documents with a simple interface. Some tooling backed by OpenAI's API platform, allowing for uploading of documents to fill in data.",
      linkPreview: "https://toolsmith.online/",
      linkSource: "/",
      linkWriteup: "/",
      linkVideo: "https://youtu.be/qOHqvrDJuM8",
      image: "/toolsmith.webp",
      languages: [
        { icon: "devicon-svelte-plain colored", name: "Svelte", languageLink: "https://svelte.dev/" },
        { icon: "https://typst.app/favicon.ico", name: "Typst", languageLink: "https://typst.app/" },
        { icon: "https://webassembly.org/favicon.ico", name: "WebAssembly", languageLink: "https://webassembly.org/" },
        { icon: "devicon-tailwindcss-plain colored", name: "TailwindCSS", languageLink: "https://tailwindcss.com/" },
        { icon: "https://ui.shadcn.com/favicon.ico", name: "ShadCN", languageLink: "https://ui.shadcn.com/" },
        {
          icon: "https://github.com/naptha/tesseract.js/raw/master/docs/images/tesseract_dark.png",
          name: "Tesseract JS",
          languageLink: "https://tesseract.projectnaptha.com/",
        },
        {
          icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/openai.svg",
          name: "OpenAI API",
          languageLink: "https://openai.com/api/",
        },
      ],
      collaborators: [
        {
          name: "TJ Raklovits",
          image: "/collaborators/tjk.jpeg",
          profileLink: "https://monster0506.dev/",
        },
      ],
    },
    {
      name: "Kent Hack It",
      status: "Active",
      summary:
        "The competition platform and challenges for Kent Hack It, HacKSU's annual CTF event. Built with SvelteKit, PostgreSQL, and Drizzle, with challenges spanning a variety of technologies.",
      hacker: {
        summary:
          "HacKSU's annual capture-the-flag. The scoring platform is built with SvelteKit and PostgreSQL, and the challenges span web, crypto, forensics, and reversing, each one built to be broken.",
      },
      linkPreview: "https://ctf.hacksu.com",
      linkSource: "https://github.com/hacksu/kent-hack-it",
      linkWriteup: "/",
      image: "/khi.webp",
      languages: [
        { icon: "devicon-svelte-plain colored", name: "SvelteKit", languageLink: "https://svelte.dev/" },
        {
          icon: "devicon-typescript-plain colored",
          name: "TypeScript",
          languageLink: "https://www.typescriptlang.org/",
        },
        { icon: "devicon-postgresql-plain colored", name: "PostgreSQL", languageLink: "https://www.postgresql.org/" },
        { icon: "https://orm.drizzle.team/favicon.ico", name: "Drizzle", languageLink: "https://orm.drizzle.team/" },
        { icon: "devicon-tailwindcss-plain colored", name: "Tailwind CSS", languageLink: "https://tailwindcss.com/" },
      ],
      collaborators: [
        {
          name: "Noah Al-lahabi",
          image: "/collaborators/noaha.jpg",
          profileLink: "https://enderhubris.github.io/my_happy_site/",
        },
        {
          name: "Ian Rohrbacher",
          image: "/collaborators/ianr.jpg",
          profileLink: "http://rohrbacher.cc/",
        },
        {
          name: "TJ Raklovits",
          image: "/collaborators/tjk.jpeg",
          profileLink: "https://monster0506.dev/",
        },
      ],
    },
    {
      name: "KSU Combat Robotics Website",
      status: "Active",
      summary:
        "Kent State's Combat Robotics club website, with event registration, team updates, and club information. Built with SvelteKit, PostgreSQL, and Drizzle, and hosted on Vercel.",
      linkPreview: "https://ksucombat.club",
      linkSource: "https://github.com/CombatRoboticsKSU/KSU-Combat-Robotics-Website",
      linkWriteup: "/",
      image: "/ksucombat.webp",
      languages: [
        { icon: "devicon-svelte-plain colored", name: "SvelteKit", languageLink: "https://svelte.dev/" },
        {
          icon: "devicon-typescript-plain colored",
          name: "TypeScript",
          languageLink: "https://www.typescriptlang.org/",
        },
        { icon: "devicon-postgresql-plain colored", name: "PostgreSQL", languageLink: "https://www.postgresql.org/" },
        { icon: "https://orm.drizzle.team/favicon.ico", name: "Drizzle", languageLink: "https://orm.drizzle.team/" },
      ],
      collaborators: [
        {
          name: "Noah Al-lahabi",
          image: "/collaborators/noaha.jpg",
          profileLink: "https://enderhubris.github.io/my_happy_site/",
        },
        {
          name: "Ian Rohrbacher",
          image: "/collaborators/ianr.jpg",
          profileLink: "http://rohrbacher.cc/",
        },
        {
          name: "Conner Brunner",
          image: "/collaborators/connerb.jpg",
          profileLink: "https://www.linkedin.com/in/conner-brunner/",
        },
      ],
    },
    {
      name: "SCI Smart Badge",
      status: "Active",
      awards: [
        {
          label: "Best Presentation at COF 2026",
          href: "/sci-smart-badge-poster.pdf",
          details: "Choose Ohio First Research Symposium",
        },
      ],
      summary:
        "An IOT badge that collects decibel levels and motion data to monitor engagement in small group settings. Built using an Arduino Sense board and integrated with a set of python scripts for data analysis.",
      linkPreview: "/",
      linkSource: "https://github.com/YoyoJesus/SCI-Lab-BadgeSoftware",
      linkWriteup: "/",
      image: "/bage.webp",
      languages: [
        { icon: "devicon-python-plain colored", name: "Python", languageLink: "https://www.python.org/" },
        { icon: "devicon-arduino-plain colored", name: "Arduino", languageLink: "https://www.arduino.cc/" },
        { icon: "devicon-c-plain colored", name: "C/C++", languageLink: "https://isocpp.org/" },
      ],
      collaborators: [
        {
          name: "Bishop Kliskey",
          image: "/collaborators/bishopk.jpg",
          profileLink: "https://www.linkedin.com/in/bishop-kliskey-0074251b1/",
        },
      ],
    },
    {
      name: "MediTrack",
      status: "Prototype",
      openSource: true,
      summary:
        "A website for booking doctor appointments and tracking diagnoses, with workflows for doctors, billing, and insurance. Built with Flask and MySQL.",
      linkPreview: "/",
      linkSource: "https://github.com/EnderHubris/MediTrack",
      linkWriteup: "https://blog.yoyojesus.xyz/blog/meditrack",
      image: "/meditrack.webp",
      languages: [
        { icon: "devicon-flask-original colored", name: "Flask", languageLink: "https://flask.palletsprojects.com/" },
        { icon: "devicon-mysql-plain colored", name: "MySQL", languageLink: "https://www.mysql.com/" },
        { icon: "devicon-python-plain colored", name: "Python", languageLink: "https://www.python.org/" },
      ],
      collaborators: [
        {
          name: "Noah Al-lahabi",
          image: "/collaborators/noaha.jpg",
          profileLink: "https://enderhubris.github.io/my_happy_site/",
        },
        {
          name: "Ian Rohrbacher",
          image: "/collaborators/ianr.jpg",
          profileLink: "http://rohrbacher.cc/",
        },
        {
          name: "Paige Ogden",
          image: "/collaborators/paigeo.jpg",
          profileLink: "https://www.linkedin.com/in/paige-ogden-57b254289/",
        },
      ],
    },
    {
      name: "Ripple Chat",
      status: "Prototype",
      openSource: true,
      summary:
        "A real-time chat, voice, and video application using websockets and peer-to-peer connections. Built with React, Node.js, and WebRTC.",
      linkPreview: "/",
      linkSource: "https://github.com/arizotaz/discord_clone",
      linkWriteup: "https://blog.yoyojesus.xyz/blog/ripple-chat",
      image: "/ripple-chat.webp",
      languages: [
        { icon: "devicon-react-original colored", name: "React", languageLink: "https://react.dev/" },
        { icon: "devicon-nodejs-plain colored", name: "Node.js", languageLink: "https://nodejs.org/" },
        {
          icon: "https://webrtc.github.io/webrtc-org/assets/images/webrtc-logo-vert-retro-dist.svg",
          name: "WebRTC",
          languageLink: "https://webrtc.org/",
        },
        { icon: "devicon-mongodb-plain colored", name: "MongoDB", languageLink: "https://www.mongodb.com/" },
      ],
      collaborators: [
        {
          name: "Colton Staiduhar",
          image: "/collaborators/coltons.jpg",
          profileLink: "https://colton.staiduhar.com/",
        },
        {
          name: "Noah Al-lahabi",
          image: "/collaborators/noaha.jpg",
          profileLink: "https://enderhubris.github.io/my_happy_site/",
        },
        {
          name: "Ian Rohrbacher",
          image: "/collaborators/ianr.jpg",
          profileLink: "http://rohrbacher.cc/",
        },
        {
          name: "Paige Ogden",
          image: "/collaborators/paigeo.jpg",
          profileLink: "https://www.linkedin.com/in/paige-ogden-57b254289/",
        },
      ],
    },
    {
      name: "TYPO",
      status: "Archived",
      summary:
        "A Simon Says-style memory game with solo challenges, leaderboards, and head-to-head multiplayer. Built with Python and pygame, with browser support through pygbag. No longer maintained; the hosted game is unavailable.",
      linkSource: "https://github.com/Typ0-SWE-Spring26/Typ0",
      image: "/typo.webp",
      languages: [
        { icon: "devicon-python-plain colored", name: "Python", languageLink: "https://www.python.org/" },
        { icon: "devicon-python-plain colored", name: "pygame", languageLink: "https://www.pygame.org/" },
        {
          icon: "devicon-typescript-plain colored",
          name: "TypeScript",
          languageLink: "https://www.typescriptlang.org/",
        },
        {
          icon: "https://webassembly.org/favicon.ico",
          name: "pygbag",
          languageLink: "https://github.com/pygame-web/pygbag",
        },
      ],
      collaborators: [
        {
          name: "Benjamin Purdum",
          image: "/collaborators/benp.jpg",
          profileLink: "https://benpurdum.github.io/portfolio/",
        },
        {
          name: "Dipen Thapa",
          image: "/collaborators/dipent.jpg",
          profileLink: "https://www.linkedin.com/in/dipen-thapa-7189042a4/",
        },
        {
          name: "Charlie Burrows",
          image: "/collaborators/charlieb.jpg",
          profileLink: "https://www.linkedin.com/in/charlie-burrows-043414402/",
        },
        { name: "Jude Skrzat", image: "/collaborators/judes.jpg", profileLink: "https://judeswebsite.netlify.app/" },
      ],
    },
    {
      name: "Sitch Replacement",
      status: "Active",
      openSource: true,
      summary:
        "A custom profile page for my RFID business card, replacing Sitch's limited page builder. Built with SvelteKit and TypeScript, and hosted on Vercel.",
      linkPreview: "https://sitch.yoyojesus.xyz",
      linkSource: "https://github.com/YoyoJesus/sitch-replacement",
      linkWriteup: "/",
      image: "/sitch-clone.webp",
      languages: [
        { icon: "devicon-svelte-plain colored", name: "SvelteKit", languageLink: "https://svelte.dev/" },
        {
          icon: "devicon-typescript-plain colored",
          name: "TypeScript",
          languageLink: "https://www.typescriptlang.org/",
        },
      ],
    },
    {
      name: "Linktree Replacement",
      status: "Active",
      openSource: true,
      summary:
        "A personal Linktree-style website built with Svelte, Vite, and Tailwind CSS, hosted on Vercel. Fully customizable and open source.",
      linkPreview: "https://yoyojesus.xyz",
      linkSource: "https://github.com/YoyoJesus/linktree-replacement",
      linkWriteup: "/",
      image: "/linktree-clone.webp",
      languages: [
        { icon: "devicon-svelte-plain colored", name: "Svelte", languageLink: "https://svelte.dev/" },
        { icon: "devicon-tailwindcss-plain colored", name: "TailwindCSS", languageLink: "https://tailwindcss.com/" },
      ],
    },
  ],
  about: {
    description:
      "I'm drawn to cybersecurity and networking: understanding how systems work, finding weak spots, and making them stronger. I build tools, compete in CTFs, and turn hackathon ideas into working projects. I'm preparing to return to Awetomaton as a software engineer after interning there this past summer.",
    image: "/austin-big.JPG",
  },
  // Security work first, then networking/protocols, hardware, and apps handling sensitive data; plain web builds last.
  hackerProjectOrder: [
    "Inquisitor",
    "Kent Hack It",
    "Dependency Domino",
    "Python INFOSEC",
    "BluQ",
    "Ripple Chat",
    "MediTrack",
    "TYPO",
    "SCI Smart Badge",
    "Holotrace",
    "narr0w",
    "Sitch Replacement",
    "ToolSmith",
    "KSU Combat Robotics Website",
    "Linktree Replacement",
  ],
  workspace: {
    image: "/workspace.jpg",
    imageAlt:
      "My desk: a laptop and Samsung monitor with a mechanical keyboard, mic, and mouse on a circuit-board desk mat",
    // `pin` is percent from the photo's top-left and places a numbered marker.
    gear: [
      {
        name: "Laptop",
        detail: "Dell Inspiron 16 Plus, 32GB DDR5 RAM, RTX 3060 Laptop GPU, Intel Core i7-1700H",
        pin: { x: 69, y: 50 },
      },
      { name: "Monitor", detail: "Samsung, 27-inch", pin: { x: 27, y: 37 } },
      { name: "Keyboard", detail: "Redragon K707 PRO", pin: { x: 62, y: 60 } },
      { name: "Mouse", detail: "Logitech G305", pin: { x: 87, y: 62 } },
      { name: "Microphone", detail: "HyperX Solocast", pin: { x: 51, y: 46 } },
      {
        name: "Speakers",
        detail: "Anker, Soundcore 2",
        pin: [
          { x: 27, y: 60 },
          { x: 84, y: 14 },
        ],
      },
      { name: "USB-C hub/dock", detail: "Anker", pin: { x: 41, y: 57 } },
      { name: "Desk mat", detail: "Circuit-board print", pin: { x: 33, y: 66 } },
    ],
    groups: [
      {
        title: "Editor & Tools",
        items: [
          { name: "VS Code", icon: "devicon-vscode-plain colored", href: "https://code.visualstudio.com/" },
          { name: "T3 Code", icon: "https://t3.codes/favicon.ico", href: "https://t3.codes/" },
          { name: "Git", icon: "devicon-git-plain colored", href: "https://git-scm.com/" },
          {
            name: "GitHub Desktop",
            icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/github-light.svg",
            href: "https://desktop.github.com/",
          },
          {
            name: "Docker Desktop",
            icon: "devicon-docker-plain colored",
            href: "https://www.docker.com/products/docker-desktop/",
          },
          {
            name: "Podman",
            icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/podman.svg",
            href: "https://podman.io/",
          },
          {
            name: "PGAdmin",
            icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/pgadmin.svg",
            href: "https://www.pgadmin.org/",
          },
          { name: "Postman", icon: "devicon-postman-plain colored", href: "https://www.postman.com/" },
        ],
      },
      {
        title: "Go-To Stack",
        items: [
          { name: "SvelteKit", icon: "devicon-svelte-plain colored", href: "https://svelte.dev/" },
          { name: "TypeScript", icon: "devicon-typescript-plain colored", href: "https://www.typescriptlang.org/" },
          { name: "TailwindCSS", icon: "devicon-tailwindcss-plain colored", href: "https://tailwindcss.com/" },
          { name: "ShadCN", icon: "https://ui.shadcn.com/favicon.ico", href: "https://ui.shadcn.com/" },
          {
            name: "Lucide",
            icon: "https://api.iconify.design/simple-icons/lucide.svg?color=%23f56565",
            href: "https://lucide.dev/",
          },
          { name: "Drizzle", icon: "https://orm.drizzle.team/favicon.ico", href: "https://orm.drizzle.team/" },
          { name: "PostgreSQL", icon: "devicon-postgresql-plain colored", href: "https://www.postgresql.org/" },
          { name: "Python", icon: "devicon-python-plain colored", href: "https://www.python.org/" },
          { name: "Flask", icon: "devicon-flask-original colored", href: "https://flask.palletsprojects.com/" },
          { name: "PyTorch", icon: "devicon-pytorch-original colored", href: "https://pytorch.org/" },
          { name: "Playwright", icon: "devicon-playwright-plain colored", href: "https://playwright.dev/" },
          { name: "Typst", icon: "https://typst.app/favicon.ico", href: "https://typst.app/", trying: true },
          {
            name: "OpenAI API",
            icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/openai-light.svg",
            href: "https://openai.com/api/",
            trying: true,
          },
          { name: "Astro", icon: "devicon-astro-plain colored", href: "https://astro.build/", trying: true },
        ],
      },
      {
        title: "Everyday",
        items: [
          {
            name: "Zen Browser",
            icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/zen-browser.svg",
            href: "https://zen-browser.app/",
          },
          {
            name: "Floorp Browser",
            icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/floorp.svg",
            href: "https://floorp.dev/",
          },
          {
            name: "Spotify",
            icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/spotify.svg",
            href: "https://open.spotify.com/",
          },
          {
            name: "Obsidian",
            icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/obsidian.svg",
            href: "https://obsidian.md/",
          },
          {
            name: "Discord",
            icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/discord.svg",
            href: "https://discord.com/",
          },
          {
            name: "Steam",
            icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/steam.svg",
            href: "https://store.steampowered.com/",
          },
        ],
      },
    ],
  },
  hackerWorkspace: {
    image: "/workspace.jpg",
    imageAlt: "My hacking setup",
    gear: [
      {
        name: "Laptop",
        detail: "Dell Inspiron 16 Plus, 32GB DDR5 RAM, RTX 3060 Laptop GPU, Intel Core i7-1700H",
        pin: { x: 69, y: 50 },
      },
      { name: "Mouse", detail: "Logitech G305", pin: { x: 87, y: 62 } },
      { name: "Keyboard", detail: "Redragon K707 PRO", pin: { x: 62, y: 60 } },
      { name: "Monitor", detail: "Samsung, 27-inch", pin: { x: 27, y: 37 } },
      { name: "Microphone", detail: "HyperX Solocast", pin: { x: 51, y: 46 } },
      {
        name: "Speakers",
        detail: "Anker, Soundcore 2",
        pin: [
          { x: 27, y: 60 },
          { x: 84, y: 14 },
        ],
      },
      { name: "USB-C hub/dock", detail: "Anker", pin: { x: 41, y: 57 } },
      { name: "Attack box", detail: "Kali / Parrot VM" },
    ],
    groups: [
      {
        title: "Recon & Network",
        items: [
          { name: "nmap", icon: "https://nmap.org/favicon.ico", href: "https://nmap.org/" },
          { name: "Wireshark", icon: "https://api.iconify.design/devicon/wireshark.svg", href: "https://www.wireshark.org/" },
          { name: "Angry IP Scanner", icon: "https://angryip.org/favicon.ico", href: "https://angryip.org/" },
          { name: "Scapy", icon: "devicon-python-plain colored", href: "https://scapy.net/" },
        ],
      },
      {
        title: "Web & Cracking",
        items: [
          {
            name: "Burp Suite",
            icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/burpsuite.svg",
            href: "https://portswigger.net/burp",
          },
          { name: "Hashcat", icon: "https://hashcat.net/favicon.ico", href: "https://hashcat.net/hashcat/" },
          {
            name: "John the Ripper",
            icon: "https://www.openwall.com/favicon.ico",
            href: "https://www.openwall.com/john/",
          },
          {
            name: "CyberChef",
            icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/cyberchef.svg",
            href: "https://gchq.github.io/CyberChef/",
          },
        ],
      },
      {
        title: "Exploitation",
        items: [
          { name: "pwntools", icon: "devicon-python-plain colored", href: "https://github.com/Gallopsled/pwntools" },
          { name: "Python", icon: "devicon-python-plain colored", href: "https://www.python.org/" },
          { name: "Bash", icon: "devicon-bash-plain", href: "https://www.gnu.org/software/bash/" },
        ],
      },
      {
        title: "Ops & Privacy",
        items: [
          {
            name: "Proton VPN",
            icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/proton-vpn.svg",
            href: "https://protonvpn.com/",
          },
          { name: "Docker", icon: "devicon-docker-plain colored", href: "https://www.docker.com/" },
        ],
      },
    ],
  },
  mobile: {
    phone: { name: "Google Pixel 7", detail: "Android", href: "https://store.google.com/product/pixel_7" },
    apps: [
      // Dev & AI
      {
        name: "GitHub",
        icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/github-light.svg",
        href: "https://github.com/yoyojesus",
      },
      {
        name: "Termius",
        icon: "https://api.iconify.design/simple-icons/termius.svg?color=%23ffffff",
        href: "https://termius.com/",
      },
      {
        name: "ChatGPT",
        icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/chatgpt.svg",
        href: "https://chatgpt.com/",
      },
      {
        name: "Claude",
        icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/claude-ai.svg",
        href: "https://claude.ai/",
      },
      // Social
      {
        name: "Instagram",
        icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/instagram.svg",
        href: "https://www.instagram.com/yoyoje_sus/",
      },
      {
        name: "X",
        icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/x-light.svg",
        href: "https://x.com/CBooted25144",
      },
      {
        name: "Bluesky",
        icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/bluesky.svg",
        href: "https://bsky.app/profile/yoyojesus.bsky.social",
      },
      {
        name: "Discord",
        icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/discord.svg",
        href: "https://discord.com/",
      },
      // Media
      {
        name: "Spotify",
        icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/spotify.svg",
        href: "https://open.spotify.com/user/austinplaysmms12",
      },
      {
        name: "YouTube",
        icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/youtube.svg",
        href: "https://www.youtube.com/@yoyojesus",
      },
      {
        name: "F1",
        icon: "https://api.iconify.design/simple-icons/f1.svg?color=%23e10600",
        href: "https://www.formula1.com/",
      },
      {
        name: "Xbox",
        icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/xbox.svg",
        href: "https://www.xbox.com/",
      },
      {
        name: "Fire Emblem Heroes",
        label: "FE Heroes",
        icon: "https://www.google.com/s2/favicons?domain=fire-emblem-heroes.com&sz=64",
        href: "https://fire-emblem-heroes.com/",
      },
      // Security & money
      {
        name: "Google Authenticator",
        label: "G Auth",
        icon: "https://api.iconify.design/simple-icons/googleauthenticator.svg?color=%23ffffff",
        href: "https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2",
      },
      {
        name: "Microsoft Authenticator",
        label: "MS Auth",
        icon: "https://api.iconify.design/arcticons/microsoft-authenticator.svg?color=%234ea1ff",
        href: "https://www.microsoft.com/security/mobile-authenticator-app",
      },
      {
        name: "Huntington",
        icon: "https://www.google.com/s2/favicons?domain=huntington.com&sz=64",
        href: "https://www.huntington.com/",
      },
      {
        name: "Fidelity",
        icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/fidelity.svg",
        href: "https://www.fidelity.com/",
      },
      // Everyday
      {
        name: "ClickUp",
        icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/clickup.svg",
        href: "https://clickup.com/",
      },
      {
        name: "Waze",
        icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/waze.svg",
        href: "https://www.waze.com/",
      },
      {
        name: "Nothing X",
        icon: "https://api.iconify.design/arcticons/nothing-x.svg?color=%23ffffff",
        href: "https://play.google.com/store/apps/details?id=com.nothing.smartcenter",
      },
      {
        name: "Taco Bell",
        icon: "https://api.iconify.design/simple-icons/tacobell.svg?color=%23b98ae0",
        href: "https://www.tacobell.com/",
      },
    ],
    dock: [
      {
        name: "Gmail",
        icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/gmail.svg",
        href: "https://mail.google.com/",
      },
      {
        name: "Outlook",
        icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/microsoft-outlook.svg",
        href: "https://www.microsoft.com/microsoft-365/outlook/outlook-for-android",
      },
      {
        name: "LinkedIn",
        icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/linkedin.svg",
        href: "https://www.linkedin.com/in/austin-sternberg/",
      },
      {
        name: "Teams",
        icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/microsoft-teams.svg",
        href: "https://www.microsoft.com/microsoft-teams",
      },
    ],
    gear: [
      {
        name: "CMF Watch Pro 2",
        image: "/gear/cmf-watch-pro-2.webp",
        detail: "Smartwatch",
        href: "https://us.nothing.tech/collections/cmf",
      },
      {
        name: "CMF Headphone Pro",
        image: "/gear/cmf-headphone-pro.webp",
        detail: "Over-ear ANC headphones",
        href: "https://us.nothing.tech/products/cmf-headphone-pro",
      },
      {
        name: "Shokz OpenRun",
        image: "/gear/shokz-openrun.webp",
        detail: "Bone-conduction headphones",
        href: "https://shokz.com/products/openrun",
      },
      {
        name: "LTT Transparent Screwdriver",
        image: "/gear/ltt-screwdriver.webp",
        detail: "Ratcheting",
        href: "https://www.lttstore.com/products/transparent-screwdriver",
      },
      {
        name: "Heltec WiFi LoRa 32 V3",
        image: "/gear/heltec-lora-v3.webp",
        detail: "Meshtastic node",
        href: "https://heltec.org/project/wifi-lora-32-v3/",
      },
      {
        name: "Moleskine Classic Notebook",
        image: "/gear/moleskine-pocket.webp",
        detail: "Pocket, hard cover",
        href: "https://www.moleskine.com/en-us/",
      },
      { name: "Pilot G2", image: "/gear/pilot-g2.webp", detail: "0.7mm gel pen", href: "https://pilotpen.us/" },
    ],
  },
  favoriteGames: [
    {
      name: "BioShock",
      year: 2007,
      platform: "Xbox",
      cover: "/games/bioshock.webp",
      href: "https://www.xbox.com/en-US/games/store/x/BTBMZQ3FM2V8",
    },
    {
      name: "Detroit: Become Human",
      year: 2018,
      platform: "PC",
      cover: "/games/detroit-become-human.webp",
      href: "https://store.steampowered.com/app/1222140/",
    },
    {
      name: "Forza Horizon 3",
      year: 2016,
      platform: "Xbox",
      cover: "/games/forza-horizon-3.webp",
      href: "https://www.xbox.com/en-US/games/store/x/9NBLGGH1Z7TW",
    },
    {
      name: "Halo: Reach",
      year: 2010,
      platform: "Xbox",
      cover: "/games/halo-reach.webp",
      href: "https://www.xbox.com/en-US/games/store/x/9NLGW5MXWKJ6",
    },
    {
      name: "Watch Dogs",
      year: 2014,
      platform: "Xbox",
      cover: "/games/watch-dogs.webp",
      href: "https://www.xbox.com/en-US/games/store/x/C4DMGRPNSHXG",
    },
  ],
  history: [
    {
      name: "The current site",
      period: "November 2026 - Present",
      summary:
        "A redesign around oversized type that reacts to the cursor, a dithered noise field, and slate with teal in place of the green.",
      screenshots: { desktop: "/history/current-desktop.webp", phone: "/history/current-phone.webp" },
      details: [
        {
          title: "Certifications",
          caption: "A new section that groups credentials by issuer, with links to verify them.",
          image: "/history/current-certifications.webp",
        },
        {
          title: "Projects",
          caption: "The cards opened up into a wider layout with much larger type.",
          image: "/history/current-projects.webp",
        },
        {
          title: "When I'm Not Coding",
          caption: "Films and games now sit side by side, and Xbox joined Steam.",
          image: "/history/current-offclock.webp",
        },
        {
          title: "Magic decks",
          caption:
            "Added in November with my Commander decks from Archidekt. In December the first deck widened to a full row, like the featured project.",
          image: "/history/current-decks.webp",
        },
        {
          title: "Workspace",
          caption: "The desk photo now shares the screen with its hardware list.",
          image: "/history/current-workspace.webp",
        },
      ],
    },
    {
      name: "Green, on SvelteKit",
      period: "September - November 2026",
      summary:
        "In September the green site moved from Astro to SvelteKit and gained a leadership section. Hacker mode followed a few days later.",
      screenshots: { desktop: "/history/green-desktop.webp", phone: "/history/green-phone.webp" },
      details: [
        {
          title: "Projects",
          caption: "Redesigned in September, then given status labels and awards in October.",
          image: "/history/green-projects.webp",
        },
        {
          title: "When I'm Not Coding",
          caption:
            "Added in September with recent films from Letterboxd, music from Last.fm, and my most played Steam games.",
          image: "/history/green-offclock.webp",
        },
        {
          title: "Workspace",
          caption: "Added in October: a photo of my desk with numbered markers that show each item's specs on hover.",
          image: "/history/green-workspace.webp",
        },
        {
          title: "Hacker mode",
          caption: "An easter egg that swapped the green for a red terminal theme and my CTF results.",
          image: "/history/green-hacker.webp",
        },
      ],
    },
    {
      name: "Green, on Astro",
      period: "January - September 2026",
      summary:
        "The template turned green on January 2. That month it gained a contact form, a project stack that animated as you scrolled, collaborators on each project, and links to write-ups.",
      screenshots: { desktop: "/history/astro-desktop.webp", phone: "/history/astro-phone.webp" },
      details: [
        {
          title: "Experience",
          caption: "By May it covered an internship and two club presidencies.",
          image: "/history/astro-experience.webp",
        },
        {
          title: "Projects",
          caption: "Each card showed the project's tools and the people I built it with.",
          image: "/history/astro-projects.webp",
        },
        {
          title: "Contact",
          caption: "The contact form opened over the page and sent messages through EmailJS.",
          image: "/history/astro-contact.webp",
        },
      ],
    },
    {
      name: "Starting from a template",
      period: "December 2025 - January 2026",
      summary:
        "On New Year's Eve I started over from the Astro Zen template, putting in my name, photo, work experience, and resume first.",
      screenshots: { desktop: "/history/template-desktop.webp", phone: "/history/template-phone.webp" },
      details: [
        {
          title: "Experience",
          caption: "My own roles replaced the template's on the first day.",
          image: "/history/template-experience.webp",
        },
        {
          title: "Projects",
          caption: "These are still the template's sample projects, not mine.",
          image: "/history/template-projects.webp",
        },
        {
          title: "About",
          caption: "The template's bio, with my name and photo swapped in.",
          image: "/history/template-about.webp",
        },
      ],
    },
    {
      name: "Bootstrap and PHP",
      period: "March - November 2025",
      summary:
        "In March the class site moved to Bootstrap and PHP. By November it had a guestbook, a movies page, and social media highlights.",
      screenshots: { desktop: "/history/class-desktop.webp", phone: "/history/class-phone.webp" },
      details: [
        {
          title: "About",
          caption:
            "The bio got more specific about security, robotics, and IT work, and gained social media highlights.",
          image: "/history/class-about.webp",
        },
        {
          title: "Projects",
          caption: "Tables organized the work, and research joined the programming and robotics projects.",
          image: "/history/class-projects.webp",
        },
        {
          title: "Downloads",
          caption: "The list grew to include CTF write-ups and battlebot files.",
          image: "/history/class-downloads.webp",
        },
      ],
    },
    {
      name: "The class port",
      period: "February 2025",
      summary:
        "I ported my site for a web development class at Kent State: hand-written HTML, CSS, and JavaScript, with a typing effect on the home page. It did not fit phone screens yet.",
      screenshots: { desktop: "/history/early-class-desktop.webp", phone: "/history/early-class-phone.webp" },
      details: [],
    },
    {
      name: "My first site",
      period: "2023",
      summary:
        "The first website I ever made: six very orange pages on W3Schools Spaces for my projects, from 3D printing to combat robotics. It never stopped being under construction.",
      screenshots: { desktop: "/history/first-desktop.webp", phone: "/history/first-phone.webp" },
      details: [
        {
          title: "3D printing",
          caption: "The projects page was built around YouTube embeds, starting with time-lapses from my printer.",
          image: "/history/first-printing.webp",
        },
        {
          title: "Combat robotics",
          caption: "My high school seasons had videos. The college team was still just a heading.",
          image: "/history/first-robotics.webp",
        },
        {
          title: "Downloads",
          caption: "This page, like the resume, never got past coming soon.",
          image: "/history/first-downloads.webp",
        },
      ],
    },
  ],
  hackerAbout: {
    description:
      "I go by yoyojesus. I explore networks, web apps, and the edge cases people miss. Most of my spare time goes to CTFs and building tools for recon and automation.",
  },
};

// #5755ff
