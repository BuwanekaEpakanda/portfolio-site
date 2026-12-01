// Edit content
export interface Entry { title: string; org: string; period: string; points: string[]; links?: { label: string; url: string }[]; gallery?: { src: string; caption: string }[]; }
export interface Project { name: string; description: string; tags: string[]; link?: string; image?: string; details?: string[]; gallery?: { src: string; caption: string }[]; }
export interface Publication { title: string; authors: string; venue: string; year: number; status: "Published" | "Under review" | "Accepted"; link?: string; }
export interface Achievement { year: string; text: string; link?: string; }

export const profile = {
  name: "Buwaneka Epakanda",
  role: "Research Assistant @ Multidisciplinary AI Research Center (MARC), University of Peradeniya",
  affiliation: "Multidisciplinary AI Research Center (MARC), University of Peradeniya",
  email: "e19101@eng.pdn.ac.lk",
  email2: "buwaabepakanda@gmail.com",
  phone: "+94 76 264 5823",
  website: "https://",
  location: "Kandy, Sri Lanka",
  photo: "profile.jpg",
  cvUrl: "https://drive.google.com/file/d/1ySHxP8mBA4jsLD5vghJ9kSHT9Lmpl7Ij/view?usp=sharing",
  links: { github: "https://github.com/BuwanekaEpakanda", scholar: "https://scholar.google.com/citations?user=oB29c1wAAAAJ&hl=en&authuser=3", linkedin: "www.linkedin.com/in/buwaneka-epakanda-b32101262", orcid: "https://orcid.org/0009-0004-1700-1656" },
  bio: [
    "Electrical and Electronic Engineering researcher working at the intersection of implicit neural representations, computational imaging, and computer vision.",
    "My research spans theoretical analysis of INRs, INR-based image colourisation, and image-driven plant monitoring for agrivoltaic tea cultivation.",
    "I am interested in developing mathematically grounded learning methods that connect visual representation with practical problems in imaging and agriculture.",
  ],
  interests: ["Implicit Representations", "Computer Vision", "Dynamical Systems", "Signal Processing"],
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
  {
    name: " Implicit Neural Representations (INRs)",
    description: "The project focuses on developing novel activations and theoretical explanations to mitigate a common phenomenon observed in neural networks, known as the spectral bias.",
    tags: [ ],
    link: "https://cosmo-inr.github.io/",
    image: "projects/project2.jpg",
    details: [
      "Investigate the theoretical foundations of implicit neural representations, focusing on spectral bias and delayed learning of high-frequency information.",
      " Show that the symmetry of common activation functions restricts their Chebyshev expansions to predominantly odd or even components, contributing to high-frequency attenuation.",
      "Develop COSMO-INR, which introduces complex sinusoidal modulation to preserve both components and improve signal representation and inverse-problem modelling.",
      " Lead an ICLR 2026 publication as part of the first fully Sri Lankan-affiliated research group to publish at a top-tier AI conference.",
      "Extend the research towards coordinate scaling, branch-specialised spectral decomposition, and delayed-learning phenomena in INR optimisation."
    ],
    gallery: [
      {
        src: "projects/project1_3.gif",
        caption: "Overview of the benchmark pipeline."
      },
      {
        src: "projects/project2.jpg",
        caption: "Accuracy under increasing dataset shift."
      },
      {
        src: "projects/project2.jpg",
        caption: "Accuracy under increasing dataset shift."
      }
    ]
  },
  {
    name: "Heritage AI",
    description: "This project, funded by NVIDIA, focuses on restoring old images via generative AI using implicit neural representations and diffusion models.",
    tags: [ ],
    image: "projects/project2.jpg",
    details: [
          "Conduct research under an NVIDIA academic grant to restore and colourise historical Ceylon images in collaboration with historians and archaeologists.",
          "Curate archival albumen photographs and develop INR-based restoration and colourisation methods to recover and enhance historical visual information.",
          "Pursue the translation of this research into a commercially viable intellectual-property product."
        ],
        gallery: [
          {
            src: "projects/project2.jpg",
            caption: "Overview of the benchmark pipeline."
          }
        ]
  },
  {
    name: "Agrivoltaics and Digital Twins for Agriculture",
    description: "Use computer vision to extract growth parameters of different crops via image segmentation. Modeling the growth by learning the non-linear mapping between the growth parameters and environmental conditions in an agrovoltaic site. Using digital twins to provide feedback to optimize the use of resources.",
    tags: [ ],
    image: "projects/project2.jpg",
    details: [
              "Investigate tea growth at Sri Lanka’s first semi-transparent solar-PV Agrivoltaic site within a tea plantation.",
              "Develop an integrated monitoring system that collects image and sensor Data to analyse the spatio-temporal growth patterns of Ceylon tea.",
              " Develop computer-vision-based phenotyping methods to continuously model Tea-shoot growth from image sequences.",
              "Contribute to acquiring a national research grant to develop digital-twin technologies for agriculture and promote optimal resource utilisation.",
              " Expand the research infrastructure through controlled growth chambers and outdoor monitoring systems in collaboration with crop-science and botany researchers."
            ],
            gallery: [
              {
                src: "projects/project2.jpg",
                caption: "Overview of the benchmark pipeline."
              }
            ]
  },
];


export const publications: Publication[] = [
  { title: "COSMO-INR:ComplexSinusoidal Modulation for Implicit Neural Representations", authors: "Pandula Thennakoon, Avishka Ranasinghe, Mario De Silva, Buwaneka Epakanda, Roshan Godaliyadda, Mervyn Parakrama Bandara Ekanayake, Vijitha R. Herath.", venue: "International Conference on Learning Representations (ICLR) 2026.", year: 2026, status: "Published", link: "https://iclr.cc/virtual/2026/poster/10006571"},
  { title: "From Samples to Functions: Implicit Neural Representations for Continuous Modeling", authors: "Buwaneka Epakanda, Mario De Silva, Avishka Ranasinghe, Pandula Thennakoon,Roshan Godaliyadda, Parakrama Ekanayake, Vijitha Herath.", venue: "IEEE International Conference on Industrial and Information Systems (ICIIS) 2025.", year: 2025, status: "Published", link: "https://ieeexplore.ieee.org/document/11450769" },
  { title: "Computer Vision-Based Remote Monitoring System for Phenotyping and Analysis of Tea", authors: "B.A.B. Epakanda,J.M.T.R.B. Navarathne,T.D. Samarasekera,J.B. Ekanayake,G.M.R.I. Godaliyadda,M.P.B. Ekanayake", venue: "IEEE International Conference on Industrial and Information Systems (ICIIS) 2025.", year: 2025, status: "Published", link: "https://ieeexplore.ieee.org/document/11450665" },
  { title: "Feature Conditioned Diffusion for Audio Generation", authors: "Shakthi Perera, Sandunika Ranasinghe, Senith Jayakody,Buwaneka Epakanda, Roshan Godaliyadda, Mervyn Parakrama Ekanayake.", venue: "IEEE International Conference on Industrial and Information Systems (ICIIS) 2025", year: 2025, status: "Published", link: "https://ieeexplore.ieee.org/document/11450741" }
];

export const achievements: Achievement[] = [
  { year: "2026", text: " SLEMA Best Undergraduate Energy Research Project.", link: "https://drive.google.com/file/d/1qYeuCOOIvoO3_KokFjf5pP9uhomfIKPp/view" },
  { year: "2025", text: "Prof. E. F.Bartholomeusz Prize for the best engineering mathematics undergraduate project", link: "https://drive.google.com/file/d/10bWORjjfj3pDq2eKHvFnGfXqa1zG5E52/view" },
  { year: "2025", text: "SLASSCOM National Ingenuity Award for the best undergraduate project in Central Province", link: "https://docs.google.com/document/d/1P3own-u2kCDQg67cmwGZV5tEvcThcXYPD7Gl3i-341M/edit?usp=sharing" },
  { year: "2023", text: "Dr. Tilak Peiris Award for the best performance in the general programme in engineering" , link: "https://docs.google.com/document/d/1P3own-u2kCDQg67cmwGZV5tEvcThcXYPD7Gl3i-341M/edit?usp=sharing"},
  { year: "2023", text: "Peradeniya University Alumni Association of New South Wales (PUAAN) Scholarship for the best performance in the general program in engineering", link: "https://drive.google.com/file/d/1nrb4cP_tvVW7ugJI8MMIacfFl68_RK5M/view" },
  { year: "2023", text: " IEEEXtreme 17.0 Coding competition, within the top 500 teams in the world" , link: "https://docs.google.com/document/d/1P3own-u2kCDQg67cmwGZV5tEvcThcXYPD7Gl3i-341M/edit?usp=sharing"},
  { year: "2023", text: "Brainstorm Inter-University Biomedical Competition runners up", link: "https://docs.google.com/document/d/1P3own-u2kCDQg67cmwGZV5tEvcThcXYPD7Gl3i-341M/edit?usp=sharing" },
  { year: "2022", text: "IESL Robogames robotics competition, runners up" , link: "https://docs.google.com/document/d/1P3own-u2kCDQg67cmwGZV5tEvcThcXYPD7Gl3i-341M/edit?usp=sharing"},
  { year: "2018", text: "Col. Henry Steel Olcott Award for the best student, Dharmaraja College" , link: "https://docs.google.com/document/d/1P3own-u2kCDQg67cmwGZV5tEvcThcXYPD7Gl3i-341M/edit?usp=sharing"},
  { year: "2016", text: "National Mathematics Olympiad Finalist" , link: "https://drive.google.com/file/d/1ewpPuGLH_uGuPIgi_8IVpoqzzusDVe90/view"}
];

export const skills: Record<string, string[]> = {
  Languages: ["Python", "C++", "C", "Assembly","Matlab"],
  "Libraries/Software" : ["JAX", " PyTorch","scikit-learn", "NumPy", "Matplotlib", "AutoCAD", "Inkscape", "Webots Simulation"],
  "Technical Skills" : ["Embedded Systems Design", "PCB Design, Soldering", "Camera Installation"],
   Other: ["Documentation", "Technical specification writing", "procurement, budget planning"],
};
export const volunteering: Entry[] = [
  { title: "Served as Programming Team Lead of the IEEE Microwave Theory and Technology Society", org: " University of Peradeniya", period: "2024 - 2025", points: [ ],
      gallery: [
          { src: "projects/project2.jpg", caption: "Teaching a weekend computing class." },
          { src: "projects/project2.jpg", caption: "Coding workshop with 40 students." },
        ],
  },
  { title: "Memberof the Music Society", org: " University of Peradeniya ", period: "2022", points: [ ] },
];

export const extracurriculars: Entry[] = [
  { title: " Conducted AI-awareness sessions for school students across Sri Lanka.", org: "Multidisciplinary AI Research Centre", period: "2025 – Present", points: [],
      gallery: [
                { src: "projects/project2.jpg", caption: "Teaching a weekend computing class." },
                { src: "projects/project2.jpg", caption: "Coding workshop with 40 students." },
              ],
  },
  { title: " Programming Team Lead: IEEE Microwave Theory and Technology Society (MTTS) Student Branch", org: "University of Peradeniya", period: "2024", points: [] },
  { title: " Conducted embedded-systems awareness sessions through Project Nanathambara", org: "Department of Computer Engineering University of Peradeniya", period: "2022 – 2024", points: [] },
];

export const hobbies = [
  {
    name: "Photography",
    description: "I enjoy landscape and street photography, especially on weekend hikes.",
    images: [
      { src: "projects/project2.jpg", caption: "Sunrise at the lake." },
      { src: "projects/project2.jpg", caption: "Street scene from a recent trip." },
    ],
  },
  {
    name: "Chess",
    description: "I play casually and follow online tournaments.",
    images: [{ src: "projects/project2.jpg", caption: "A friendly match with the club." }],
  },
];
