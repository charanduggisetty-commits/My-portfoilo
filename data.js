/**
 * Portfolio content configuration — edit this single file to update everything.
 * Any entry with `todo: true`, empty required fields, or "TODO" is automatically hidden.
 * If all certifications are TODO, the Achievements & Certifications section and nav link stay hidden.
 */

window.PORTFOLIO_DATA = {
  masthead: {
    brandLead: "Charan",
    brandAccent: "Kumar",
  },

  profile: {
    nameFirst: "Duggisetty",
    nameAccent: "Charan Kumar",
    fullName: "Duggisetty Charan Kumar",
    tagline: "B.Tech CSE (AI & DS) · Software Student & Web Developer",
    availability: "Open to Software Development Internships",
    introduction:
      "I am a B.Tech CSE (AI & DS) student at Narayana Engineering College, Nellore. I know C, C++ and Java, and I built Funverse, an entertainment website for kids.",
    careerObjective:
      "B.Tech CSE (AI & DS) student with a foundation in C, C++ and Java and a live web project, Funverse, to show for it. Seeking a software development internship where I can solve real problems, learn quickly and contribute to a team.",
    photoWebp: "assets/profile-photo.webp",
    photoJpg: "profile-photo.jpg",
    photoAlt: "Portrait photograph of Duggisetty Charan Kumar",
    photoCaptionLeft: "Duggisetty Charan Kumar",
    photoCaptionRight: "Nellore",
    resumeUrl: "resume.pdf",
    resumeFilename: "Duggisetty-Charan-Kumar-Resume.pdf",
  },

  about: {
    lead:
      "Currently pursuing a B.Tech in Computer Science and Engineering (AI & DS) at Narayana Engineering College, Nellore.",
    paragraphs: [
      "I built my foundation in programming through C, C++, and Java, supported by strong academic results across Intermediate (956/1000, 95.6%) and 10th Class (500/600, 83.33%).",
      "My flagship independent build, Funverse, is a live entertainment website for children aged 5–15 featuring 52 stories, 32 games, level-based quizzes, music, painting, space exploration, and a talking 3D fox in five languages.",
    ],
    interests: [
      "Software Development Internships",
      "Core Programming (C, C++, Java)",
      "Full-Stack Web Applications",
    ],
    pillars: [
      {
        index: "01",
        title: "Solve Real",
        accent: "Problems",
        body: "Focus on dependable software that serves real users—from fundamentals in C, C++, and Java to live web experiences.",
      },
      {
        index: "02",
        title: "Learn",
        accent: "Quickly",
        body: "Pair academic computer science study with hands-on exploration of modern frameworks such as Next.js, TypeScript, and Three.js.",
      },
      {
        index: "03",
        title: "Contribute to a",
        accent: "Team",
        body: "Bring steady discipline, clear communication in Telugu, Hindi, and English, and eagerness to grow alongside experienced engineers.",
      },
    ],
  },

  technicalSkills: [
    { name: "C", category: "Programming Language" },
    { name: "C++", category: "Programming Language" },
    { name: "Java", category: "Programming Language" },
  ],

  languagesKnown: [
    { name: "Telugu", category: "Spoken & Written" },
    { name: "Hindi", category: "Spoken & Written" },
    { name: "English", category: "Spoken & Written" },
  ],

  education: [
    {
      period: "Pursuing",
      degree: "B.Tech, CSE (AI & DS)",
      institution: "Narayana Engineering College, Nellore",
      result: "Current",
      detail: "Undergraduate",
    },
    {
      period: "2025",
      degree: "Intermediate",
      institution: "Krishna Chaitanya Junior College",
      result: "95.6%",
      detail: "956 / 1000",
    },
    {
      period: "2023",
      degree: "10th Class",
      institution: "RSR MCH School",
      result: "83.33%",
      detail: "500 / 600",
    },
  ],

  projects: [
    {
      id: "funverse",
      plate: "PROJECT 01",
      status: "Live",
      role: "Personal Project",
      discipline: "Full-Stack Web Application",
      deliverables: "Web App, 3D Fox Experience, 5-Language UI",
      titleLead: "Funverse",
      titleAccent: "for Kids",
      fullTitle: "Funverse",
      abstract:
        "An entertainment website for kids aged 5–15 with 52 stories, 32 games, quizzes, music, painting, space exploration and a talking 3D fox, in 5 languages.",
      overview:
        "Funverse is a live web application designed for children aged 5 to 15, bringing stories, games, quizzes, music, painting, space exploration, and a talking 3D fox into one approachable destination. Content adapts cleanly across three age groups—5–7, 8–11, and 12–15—so every child navigates material suited to them.",
      approach:
        "Built with Next.js App Router, React, TypeScript, and Tailwind CSS, the application integrates interactive Three.js and React Three Fiber rendering for Foxy alongside packed audio assets and offline-friendly fallbacks. It features Zod validation, a secured Parents Corner, and multilingual support across English, Telugu, Hindi, Tamil, and Malayalam.",
      highlights: [
        "Content tailored for three age groups: 5–7, 8–11, and 12–15",
        "52 stories, 32 games, and level-based quizzes",
        "Music, painting, space exploration, and a talking 3D fox character",
        "Five languages: English, Telugu, Hindi, Tamil, and Malayalam",
      ],
      outcomes: [
        { metric: "Stories", value: "52", note: "Included inside the Story library" },
        { metric: "Games", value: "32", note: "Playable inside the Play Zone" },
        { metric: "Languages", value: "5", note: "English, Telugu, Hindi, Tamil, Malayalam" },
        { metric: "Age Tiers", value: "3", note: "Grouped for ages 5–7, 8–11, and 12–15" },
      ],
      screenshotWebp: "assets/funverse-preview.webp",
      screenshotJpg: "assets/funverse-preview.jpg",
      screenshotAlt:
        "Screenshot of the Funverse web app homepage showing the hero banner, navigation, and talking 3D fox card",
      artifactCaptionLeft: "FIG 01. FUNVERSE HOMEPAGE",
      artifactCaptionRight: "FUNVERSE-DELTA.VERCEL.APP",
      // Verified directly from package.json in https://github.com/charanduggisetty-commits/Funverse
      techUsed: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Three.js",
        "React Three Fiber",
        "Drei",
        "Lucide React",
        "Zod",
        "Vitest",
      ],
      liveUrl: "https://funverse-delta.vercel.app/",
      repoUrl: "https://github.com/charanduggisetty-commits/Funverse",
    },
  ],

  // Add real achievements or certificates here when ready.
  // Remove `todo: true` and supply `title`, `issuer`, `date`, and `fileUrl`
  // (PDF or image path). Preview popup, Open (new tab), and Download appear automatically.
  certifications: [
    {
      title: "TODO",
      issuer: "TODO",
      date: "TODO",
      fileUrl: "TODO",
      fileType: "pdf",
      todo: true,
    },
  ],

  contact: {
    email: "charanduggisetty@gmail.com",
    subject: "Portfolio Enquiry",
    location: "Nellore",
    institution: "Narayana Engineering College, Nellore",
    gmailComposeUrl:
      "https://mail.google.com/mail/?view=cm&fs=1&to=charanduggisetty@gmail.com&su=Portfolio%20Enquiry",
    mailtoUrl:
      "mailto:charanduggisetty@gmail.com?subject=Portfolio%20Enquiry",
    linkedinUrl: "https://www.linkedin.com/in/charan-duggisetty-25438937a",
    linkedinDisplay: "linkedin.com/in/charan-duggisetty-25438937a",
    githubUrl: "https://github.com/charanduggisetty-commits",
    githubDisplay: "github.com/charanduggisetty-commits",
    invitation:
      "Open to software development internships and thoughtful collaborations.",
  },
};
