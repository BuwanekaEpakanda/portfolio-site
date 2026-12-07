import { hai } from "./projects/hai";
import { inr } from "./projects/inr";
import { agrivoltaic } from "./projects/agrivoltaic";

// Edit content
export interface Entry { title: string; org: string; period: string; points: string[]; links?: { label: string; url: string }[]; gallery?: { src: string; caption: string }[];}
// export interface Project { name: string; description: string; tags: string[]; link?: string; image?: string; details?: string[]; gallery?: { src: string; caption: string }[]; }

export interface Project { name: string; description: string; tags: string[]; link?: string; image?: string; details?: string[]; gallery?: { src: string; caption: string }[]; content?: (  | { type: "heading"; text: string } | { type: "paragraph"; text: string } | { type: "image"; src: string; caption: string } | { type: "image-row"; images: { src: string; caption: string }[] } )[];}
export interface Publication { title: string; authors: string; venue: string; year: number; status: "Published" | "Under review" | "Accepted"; link?: string; }
export interface Achievement { year: string; text: string; link?: string; }
export interface Hobby { name: string; description: string; images?: { src: string; caption: string }[]; }

export const profile = {
  name: "Buwaneka Epakanda",
  role: "Research Assistant @ Multidisciplinary AI Research Center (MARC), University of Peradeniya",
  affiliation: "Multidisciplinary AI Research Center (MARC), University of Peradeniya",
  email: "e19101@eng.pdn.ac.lk",
  email2: "buwaabepakanda@gmail.com",
  phone: "+94 76 264 5823",
  website: "https://pdnmarc.github.io/",
  location: "Kandy, Sri Lanka",
  photo: "Buwaneka.png",
  cvUrl: "https://drive.google.com/drive/folders/1CjZ5QDGz7dSNei5QOW7INZ01QbRuexZA",
  links: { github: "https://github.com/BuwanekaEpakanda", scholar: "https://scholar.google.com/citations?user=oB29c1wAAAAJ&hl=en&authuser=3", linkedin: "https://lk.linkedin.com/in/buwaneka-epakanda-b32101262", orcid: "https://orcid.org/0009-0004-1700-1656" },
  bio: [
    "Electrical and Electronic Engineering researcher working at the intersection of implicit neural representations, computational imaging, and computer vision.",
    "My research spans theoretical analysis of INRs, INR-based image colourisation, and image-driven plant monitoring for agrivoltaic tea cultivation.",
    "I am interested in developing mathematically grounded learning methods that connect visual representation with practical problems in imaging and agriculture.",
  ],
  interests: ["Implicit Neural Representations", "Computer Vision", "Dynamical Systems", "Signal Processing", "Plant Phenotyping"],
};

export const education: Entry[] = [
  { title: "BSc.(Hons) in Electrical and Electronic Engineering", org: "Faculty of Engineering, University of Peradeniya, Sri Lanka", period: "March 2021- August 2025", points: ["Courses: Communication Theory, Advanced Signal Processing, Nonlinear Multi-variable Systems, Communication Systems, Digital Signal Processing, Optimization, Electromagnetic Theory, Power Systems", "GPA 4.0 / 4.0", "Washington Accord accredited degree program"],
      links: [
          { label: "Transcript", url: "https://drive.google.com/file/d/1FBociqM6MZTU09279I0WeWqwvL1nyGU1/view" },
          { label: "Degree Certificate", url: "https://drive.google.com/file/d/1FIdX5Iv8QD0LY_MqZv59lCjX60XbZu8P/view" },
        ],
  },
  { title: " G.C.E. Advanced Level Examination", org: "Physical Science Stream", period: "August 2019", points: ["Z-score: 2.7664", "Top 0.3% in the country.", "Subjects: Combined Mathematics, Physics, Chemistry"],
      links: [
            { label: "Credentials", url: "https://drive.google.com/file/d/1inK35ueRPsvZtEcjcckO37Co2Ht0l-dO/view" },
          ],
  },
];

export const experience: Entry[] = [
  { title: "Research Assistant", org: "Multidisciplinary AI Research Centre (MARC), Univeristy of Peradeniya", period: "August 2025- Present", points: ["Conduct research on plant modelling, computer-vision-based plant phenotyping, implicit neural representations and image restoration.", "Maintaining documentation of the research grant, including technical specifications, procurement plans, budget-related documents, progress reports, and supporting administrative materials.", "Mentoring Pre-University research assistants through teaching and providing research exposure."] },
  { title: "Undergraduate Volunteer Researcher", org: "Multidisciplinary AI Research Centre (MARC), Univeristy of Peradeniya", period: "May 2023- August 2025", points: ["Conduct research on Agrivoltaics and Implicit Neural Reerpesentations."] },
  { title: "Research and Development Engineer (Intern)", org: "TIEC Pvt. Ltd.", period: "August 2024- October 2024", points: [" Developing IoT systems for smart agriculture product design."] },
  { title: "Research Assistant (Intern)", org: "CodeGen International Pvt. Ltd. , QBITS Battery Research Laboratory", period: "August 2023- October 2023", points: [" Developing a control system for Zinc-Bromide flow batteries."] },
];


export const projects: Project[] = [
  inr,
  agrivoltaic,
  hai
];


export const publications: Publication[] = [
  { title: "COSMO-INR:ComplexSinusoidal Modulation for Implicit Neural Representations", authors: "Pandula Thennakoon, Avishka Ranasinghe, Mario De Silva, Buwaneka Epakanda, Roshan Godaliyadda, Mervyn Parakrama Bandara Ekanayake, Vijitha R. Herath.", venue: "International Conference on Learning Representations (ICLR) 2026.", year: 2026, status: "Published", link: "https://iclr.cc/virtual/2026/poster/10006571"},
  { title: "From Samples to Functions: Implicit Neural Representations for Continuous Modeling", authors: "Buwaneka Epakanda, Mario De Silva, Avishka Ranasinghe, Pandula Thennakoon,Roshan Godaliyadda, Parakrama Ekanayake, Vijitha Herath.", venue: "IEEE International Conference on Industrial and Information Systems (ICIIS) 2025.", year: 2025, status: "Published", link: "https://ieeexplore.ieee.org/document/11450769" },
  { title: "Computer Vision-Based Remote Monitoring System for Phenotyping and Analysis of Tea", authors: "B.A.B. Epakanda,J.M.T.R.B. Navarathne,T.D. Samarasekera,J.B. Ekanayake,G.M.R.I. Godaliyadda,M.P.B. Ekanayake", venue: "IEEE International Conference on Industrial and Information Systems (ICIIS) 2025.", year: 2025, status: "Published", link: "https://ieeexplore.ieee.org/document/11450665" },
  { title: "Feature Conditioned Diffusion for Audio Generation", authors: "Shakthi Perera, Sandunika Ranasinghe, Senith Jayakody,Buwaneka Epakanda, Roshan Godaliyadda, Mervyn Parakrama Ekanayake.", venue: "IEEE International Conference on Industrial and Information Systems (ICIIS) 2025", year: 2025, status: "Published", link: "https://ieeexplore.ieee.org/document/11450741" }
];

export const achievements: Achievement[] = [
  { year: "2026", text: " SLEMA Best Undergraduate Energy Research Project", link: "https://drive.google.com/file/d/1qYeuCOOIvoO3_KokFjf5pP9uhomfIKPp/view" },
  { year: "2025", text: "Prof. E. F.Bartholomeusz Prize for the best engineering mathematics undergraduate project", link: "https://drive.google.com/file/d/10bWORjjfj3pDq2eKHvFnGfXqa1zG5E52/view" },
  { year: "2025", text: "SLASSCOM National Ingenuity Award for the best undergraduate project in Central Province", link: "https://drive.google.com/file/d/1RWF1TwKxWmA89lQzn8B-7MTfg8Unf2TN/view?usp=sharing" },
  { year: "2023", text: "Dr. Tilak Peiris Award for the best performance in the general programme in engineering" , link: "https://drive.google.com/file/d/13I_eYZxXp7XrRtMgHS8oJfuOlHrTuo6G/view?usp=sharing"},
  { year: "2023", text: "Peradeniya University Alumni Association of New South Wales (PUAAN) Scholarship for the best performance in the general program in engineering", link: "https://drive.google.com/file/d/1nrb4cP_tvVW7ugJI8MMIacfFl68_RK5M/view" },
  { year: "2023", text: " IEEEXtreme 17.0 Coding competition, within the top 500 teams in the world" , link: "https://ieeextreme.org/ieeextreme-17-0-ranking/"},
  { year: "2023", text: "Brainstorm Inter-University Biomedical Competition runners up", link: "https://drive.google.com/file/d/1WeeU3oi1quRptYlwjtAfGME-iMs_u3IU/view?usp=sharing" },
  { year: "2022", text: "IESL Robogames robotics competition, runners up" , link: "https://drive.google.com/file/d/1hSOqdhqVjP35oxvvslu8-j1WazoQxNnP/view?usp=sharing"},
  { year: "2016", text: "National Mathematics Olympiad Finalist" , link: "https://drive.google.com/file/d/1ewpPuGLH_uGuPIgi_8IVpoqzzusDVe90/view"}
];

export const skills: Record<string, string[]> = {
  Programming: ["Python", "C++", "C", "Assembly","Matlab"],
  "Libraries/Software" : ["JAX", " PyTorch","scikit-learn", "NumPy", "Matplotlib", "AutoCAD", "Inkscape", "Webots Simulation"],
  "Technical Skills" : ["Embedded Systems Design", "PCB Design", "Soldering", "Camera Installation"],
   Other: ["Documentation", "Technical specification writing", "procurement", "budget planning"],
};
export const volunteering: Entry[] = [
  { title: "Served as Programming Team Lead of the IEEE Microwave Theory and Technology Society", org: " University of Peradeniya", period: "2024 - 2025", points: [ ],
      gallery: [ ],
  },
  { title: "Member of the Music Society", org: " University of Peradeniya ", period: "2022", points: [ ] },
];

export const extracurriculars: Entry[] = [
  { title: " Delivered hands-on workshops on electronic-circuit design through IEEE Women in Engineering (2024).", org: "", period: "2024", points: [] },
  { title: " Conducted embedded-systems awareness sessions through Project Nanathambara", org: "Department of Computer Engineering University of Peradeniya", period: "2022 , 2024", points: [] },
  { title: " Conducted AI-awareness sessions for school students across Sri Lanka.", org: "Multidisciplinary AI Research Centre", period: "2025 – Present", points: [],
        gallery: [
                  { src: "projects/experience/Experience_1.jpg", caption: "" },
                ],
    },
];

export const hobbies: Hobby[] = [
  {
    name: "Music",
    description: "I enjoy recreating melodies on the mandolin, using a limited set of notes to approximate the sounds I hear—much like representing a signal as a combination of simpler components.",
  },
  {
    name: "Gardening",
    description: "I enjoy watching plants grow, observing how small changes in their environment shape their development over time.",
  },
];
