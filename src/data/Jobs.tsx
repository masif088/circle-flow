import { ImagePath } from "@/constants";
import {
  AccordionList,
  CandidateNameProps,
  CandidatesDataItem,
  CompaniesAccordionType,
  DescriptionProps,
  ExperienceSkillsProps,
  JobDescription,
  SidebarCardItem,
} from "@/types/jobs";
import Image from "next/image";
import { TableColumn } from "react-data-table-component";
import { Badge, Button, UncontrolledTooltip } from "reactstrap";

export const CommonAccordionCardData: AccordionList[] = [
  {
    id: 1,
    heading: "Filter",
    data: [
      {
        id: "chk-ani",
        title: "Full-time (8688)",
      },
      {
        id: "chk-ani1",
        title: "Contract (503)",
      },
      {
        id: "chk-ani2",
        title: "Part-time (288)",
      },
      {
        id: "chk-ani3",
        title: "Internship (236)",
      },
      {
        id: "chk-ani4",
        title: "Temporary (146)",
      },
      {
        id: "chk-ani5",
        title: "Commission (25)",
      },
    ],
    buttonTitle: "Find Jobs",
  },
  {
    id: 2,
    heading: "Location",
    data: [
      {
        id: "chk-ani6",
        title: "New York",
        subTitle: "NY (399)",
      },
      {
        id: "chk-ani7",
        title: "San Francisco",
        subTitle: "CA (252)",
      },
      {
        id: "chk-ani8",
        title: "Washington",
        subTitle: "DC (226)",
      },
      {
        id: "chk-ani9",
        title: "Seattle",
        subTitle: "WA (242)",
      },
      {
        id: "chk-ani10",
        title: "Chicago",
        subTitle: "IL (187)",
      },
    ],
    buttonTitle: "All Locations",
  },
  {
    id: 3,
    heading: "Job Title",
    data: [
      {
        id: "chk-ani11",
        title: "UI/Ux designer(25)",
      },
      {
        id: "chk-ani12",
        title: "Graphic designer(10)",
      },
      {
        id: "chk-ani13",
        title: "Front end designer(15)",
      },
      {
        id: "chk-ani14",
        title: "PHP developer(42)",
      },
      {
        id: "chk-ani15",
        title: "React Developer(5)",
      },
    ],
    buttonTitle: "All Job Title",
  },
  {
    id: 4,
    heading: "Industry",
    data: [
      {
        id: "chk-ani16",
        title: "Computer Software(14)",
      },
      {
        id: "chk-ani17",
        title: "IT Engineer(10)",
      },
      {
        id: "chk-ani18",
        title: "Service industry(20)",
      },
      {
        id: "chk-ani19",
        title: "Accounting(34)",
      },
      {
        id: "chk-ani20",
        title: "Financial Services(5)",
      },
    ],
    buttonTitle: "All Industries",
  },
  {
    id: 5,
    heading: "Specific Skills",
    data: [
      {
        id: "chk-ani21",
        title: " HTML,scss & sass",
      },
      {
        id: "chk-ani22",
        title: " Javascript",
      },
      {
        id: "chk-ani23",
        title: "Node.js",
      },
      {
        id: "chk-ani24",
        title: "Gulp & Pug",
      },
      {
        id: "chk-ani25",
        title: "Angular.js",
      },
    ],
    buttonTitle: "All Skills",
  },
];

export const JobDescriptionData: JobDescription[] = [
  {
    id: 1,
    title: "Qualifications",
    child: [
      { id: 1, list: "Have shipped multiple iOS, Android, and/or web products " },
      { id: 2, list: "5+ years UI/UX experience" },
      {
        id: 3,
        list: "Portfolio demonstrating mastery of native iOS, Android, and/or responsive web design principles",
      },
      { id: 4, list: "Ability to autonomously pursue elegant solutions to open-ended problems" },
      { id: 5, list: "Comfort with ambiguity" },
      { id: 6, list: "Proven ability to create interactive prototypes" },
      {
        id: 7,
        list: "Strong verbal communication skills with ability to clearly communicate complex ideas and champion a design vision across all levels of an organization",
      },
      {
        id: 8,
        list: "Strong written communication skills with ability to make transparent design documentation and client-facing presentations",
      },
      { id: 9, list: "Ability to create and maintain flow charts, wire frames, prototypes, and mockups." },
      { id: 10, list: "Ability to effectively work on more than one project at a time" },
      { id: 11, list: "Experience conducting user research and stakeholder interviews" },
      { id: 12, list: "Solid grasp of standard design tools, ex: Sketch, Omnigraffle, the Adobe Suite, Zeplin, etc." },
      { id: 13, list: "Bonus Considerations " },
    ],
  },
  {
    id: 2,
    title: "Agency experience",
    child: [
      { id: 1, list: "Experience working with Agile development teams" },
      { id: 2, list: "Experience with RITE method usability testing" },
      {
        id: 3,
        list: "Experience in visual and motion design; ability to translate UX design into high quality visuals",
      },
      { id: 4, list: "Mastery of Sketch & InVision" },
      { id: 5, list: "Knowledge of mobile or front-end web programming" },
    ],
  },
  {
    id: 3,
    title: "Perks",
    child: [
      { id: 1, list: "Competitive pay" },
      { id: 2, list: "Competitive medical, dental, and vision insurance plans" },
      { id: 3, list: "Company-provided 401(k) plan" },
      { id: 4, list: "Paid vacation and sick time" },
      { id: 5, list: "Free snacks and beverages" },
    ],
  },
];

export const RightSidebarCardsData: SidebarCardItem[] = [
  {
    id: 1,
    logo: "1.jpg",
    job_name: "UI/UX IT Frontend Developer",
    badgeValue: true,
    job_area: "(L6) Salt Lake City",
    job_city: "UT",
    job_description:
      "We are seeking a creative and skilled front-end engineer or designer with experience in accessibility to join our team. Three years of experience as a frontend engineer or in a related position is a minimum requirement for the ideal applicant. To build inclusive and user-friendly digital experiences, you will closely collaborate with other skilled team members.",
    type: "New",
    ribbon: false,
  },
  {
    id: 2,
    logo: "2.jpg",
    job_name: "React/React Native Developer",
    badgeValue: true,
    job_area: "San",
    job_city: "Diego, CA",
    job_description:
      "Ideally 2+ years experience with React. Bonus points if you have React Native experience. This is an incredibly exciting opportunity to gain commercial , Professional experience of React Native and other front end frameworks. Transform product wireframes into responsive, mobile user interface",
    type: "New",
    ribbon: false,
  },
  {
    id: 3,
    logo: "3.jpg",
    job_name: "Senior UX designer",
    job_area: "Minneapolis",
    job_city: "MN",
    job_description:
      "The designer will apply Lean UX and Design Thinking practices in a highly collaborative, fast-paced, distributed environment You have 4+ years of UX experience. You support UX leadership by providing continuous feedback regarding the evolution of team process standards",
    type: "2 days ago",
    ribbon: true,
  },
  {
    id: 4,
    logo: "4.jpg",
    job_name: "Front-end Web Developer",
    job_area: "Cisco",
    job_city: "Lelystad, Netherlands",
    job_description:
      "Insipidity the sufficient discretion imprudence resolution sir him decisively. Proceed how any engaged visitor. Explained propriety off out perpetual his you. Feel sold off felt nay rose met you. We so entreaties cultivated astonished is. Was sister for few longer mrs sudden talent become.",
    type: "3 days ago",
    ribbon: false,
  },
  {
    id: 5,
    logo: "5.jpg",
    job_name: "Graphic designer",
    job_area: "Infosys",
    job_city: "Lelystad, Netherlands",
    job_description:
      "Although UI and UX are frequently used synonymously, they really refer to two separate concepts. 'User interface' or 'UI' refers to a product's or website's visual components. Layout, colour scheme, typography, and general aesthetics are covered in this section.",
    type: "3 days ago",
    ribbon: false,
  },
  {
    id: 6,
    logo: "6.jpg",
    job_name: "Designer, CRM",
    job_area: "Citrix",
    job_city: "Lelystad, Netherlands",
    job_description:
      "Situation admitting promotion at or to perceived be. Mr acuteness we as estimable enjoyment up. An held late as felt know. Learn do allow solid to grave. Middleton suspicion age her attention. Chiefly several bed its wishing. Is so moments on chamber pressed to.",
    type: "3 days ago",
    ribbon: false,
  },
  {
    id: 7,
    logo: "2.jpg",
    job_name: "React/React Native Developer",
    job_area: "San",
    job_city: "Diego, CA",
    job_description:
      "Ideally 3+ years experience with React. Bonus points if you have React Native experience. This is an incredibly exciting opportunity to gain commercial , Professional experience of React Native and other front end frameworks. Transform product wireframes into responsive",
    type: "5 days ago",
    ribbon: true,
  },
  {
    id: 8,
    logo: "3.jpg",
    job_name: "Senior UX designer",
    job_area: "Minneapolis",
    job_city: "MN",
    job_description:
      "The designer will apply Lean UX and Design Thinking practices in a highly collaborative, fast-paced, distributed environment You have 4+ years of UX experience. You support UX leadership by providing continuous feedback regarding the evolution of team process standards",
    type: "5 days ago",
    ribbon: false,
  },
  {
    id: 9,
    logo: "5.jpg",
    job_name: "Graphic designer",
    job_area: "Infosys",
    job_city: "Lelystad, Netherlands",
    job_description:
      "Contented get distrusts certainty nay are frankness concealed ham. On unaffected resolution on considered of. No thought me husband or colonel forming effects. End sitting shewing who saw besides son musical adapted. Contrasted interested eat alteration pianoforte sympathize was.",
    type: "3 days Ago",
    ribbon: false,
  },
  {
    id: 10,
    logo: "6.jpg",
    job_name: "Designer, CRM",
    job_area: "Citrix",
    job_city: "Lelystad, Netherlands",
    job_description:
      "Situation admitting promotion at or to perceived be. Mr acuteness we as estimable enjoyment up. An held late as felt know. Learn do allow solid to grave. Middleton suspicion age her attention. Chiefly several bed its wishing. Is so moments on chamber pressed to. Doubtful yet way properly answered.",
    type: "3 days Ago",
    ribbon: false,
  },
  {
    id: 11,
    logo: "1.jpg",
    job_name: "UI/UX IT Frontend Developer",
    badgeValue: true,
    job_area: "(L6) Salt Lake City",
    job_city: "UT",
    job_description:
      "We are looking for an experienced and yuri designer and/or frontend engineer with expertise in accessibility to join our team , 3+ years of experience working in as a Frontend Engineer or comparable role. You won’t be a team of one though — you’ll be collaborating closely with other...",
    type: "New",
    ribbon: false,
  },
  {
    id: 12,
    logo: "2.jpg",
    job_name: "React/React Native Developer",
    badgeValue: true,
    job_area: "San",
    job_city: "Diego, CA",
    job_description:
      "Ideally 1+ years experience with React. Bonus points if you have React Native experience. This is an incredibly exciting opportunity to gain commercial , Professional experience of React Native and other front end frameworks. Transform product wireframes into responsive, mobile user interface",
    type: "New",
    ribbon: false,
  },
  {
    id: 13,
    logo: "4.jpg",
    job_name: "Front-end Web Developer",
    job_area: "Cisco",
    job_city: "Lelystad, Netherlands",
    job_description:
      "Insipidity the sufficient discretion imprudence resolution sir him decisively. Proceed how any engaged visitor. Explained propriety off out perpetual his you. Feel sold off felt nay rose met you. We so entreaties cultivated astonished is. Was sister for few longer mrs sudden talent become.",
    type: "3 days ago",
    ribbon: false,
  },
  {
    id: 14,
    logo: "3.jpg",
    job_name: "Senior UX designer",
    job_area: "Minneapolis",
    job_city: "MN",
    job_description:
      "The designer will apply Lean UX and Design Thinking practices in a highly collaborative, fast-paced, distributed environment You have 4+ years of UX experience. You support UX leadership by providing continuous feedback regarding the evolution of team process standards",
    type: "2 days ago",
    ribbon: true,
  },
];

export const Months: string[] = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const Days: string[] = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "20",
  "21",
  "22",
  "23",
  "24",
  "25",
  "26",
  "27",
  "28",
  "29",
  "30",
  "31",
];

export const Years: string[] = [
  "1985",
  "1986",
  "1987",
  "1988",
  "1989",
  "1990",
  "1991",
  "1992",
  "1993",
  "1994",
  "1995",
  "1996",
  "1997",
  "1998",
  "1999",
  "2000",
  "2001",
  "2002",
  "2003",
  "2004",
  "2005",
  "2006",
  "2007",
  "2008",
  "2009",
  "2010",
  "2011",
  "2012",
  "2013",
  "2014",
  "2015",
];

export const DegreeLevelData: string[] = ["Student", "Bachelor", "Master", "Associate"];

export const Positions: string[] = ["Web Designer", "Graphic Designer", "UI Designer", "UI/UX Designer"];

export const Location: string[] = ["Australia", "Japan", "Brazil", "Egypt", "India", "Norway", "Spain"];

export const Skills: string[] = [
  "Senior Data Scientist",
  "Web Designer",
  "Software Engineer",
  "Wordpress Developer",
  "UI/UX Designer",
];

export const Salary: string[] = ["Under $1000", "$2000-3000", "$4000-8000", "$10000-40000", "$120000-$340000"];

export const Experience: string[] = ["Fresher", "1-2 Years", "3-5 Years", "6-10 Years", "16+ Years"];

export const CandidateData: CandidatesDataItem[] = [
  {
    id: 1,
    candidateName: {
      img: "dashboard/user/6.jpg",
      status: "success",
      info: { name: "Margo Harrell", location: "Texas,US" },
      attachment: "03 Projects",
    },
    description: { title: "Software Engineer", salary: "$40000-80000" },
    educations: ["Bachelor's Degree 2011-2013", "High School 2009-2010"],
    experienceSkills: {
      Experience: "Fresher",
      languages: [
        { title: "Java", color: "primary" },
        { title: "C#", color: "warning" },
        { title: "Kotlin", color: "secondary" },
        { title: ".NET", color: "success" },
      ],
    },
  },
  {
    id: 2,
    candidateName: {
      img: "dashboard/user/7.jpg",
      status: "warning",
      info: { name: "Carolyn Doyle", location: "Alberta,Canada" },
      attachment: "06 Projects",
    },
    description: { title: "Network Engineer", salary: "$120000-340000" },
    educations: ["Master's Degree 2012-2015", "Bachelor's Degree 2009-2011", "High School 2002-2008"],
    experienceSkills: {
      Experience: "2+ Year",
      languages: [
        { title: "CCNA", color: "primary" },
        { title: "Linux", color: "warning" },
        { title: "OSCP", color: "secondary" },
      ],
    },
  },
  {
    id: 3,
    candidateName: {
      img: "dashboard/user/9.jpg",
      status: "danger",
      info: { name: "Brynlee Everett", location: "Victoria,Australia" },
      attachment: "04 Projects",
    },
    description: { title: "Web Designer", salary: "$20000-30000" },
    educations: ["Bachelor's Degree 2013-2015", "High School 2001-2012"],
    experienceSkills: {
      Experience: "1 Year",
      languages: [
        { title: "HTML", color: "primary" },
        { title: "CSS", color: "warning" },
        { title: "JS", color: "secondary" },
        { title: "Jquery", color: "success" },
        { title: "Bootstrap 5", color: "danger" },
        { title: "Figma", color: "warning" },
      ],
    },
  },
  {
    id: 4,
    candidateName: {
      img: "dashboard-11/user/1.jpg",
      status: "success",
      info: { name: "Anderson Porter", location: "Wales,UK" },
      attachment: "03 Projects",
    },
    description: { title: "Back-End Developer", salary: "$40000-80000" },
    educations: ["Bachelor's Degree 2015-2018", "High School 2003-2014"],
    experienceSkills: {
      Experience: "1 Year",
      languages: [
        { title: "Node.js", color: "primary" },
        { title: "Express", color: "warning" },
        { title: "MongoDB", color: "secondary" },
        { title: "SQL", color: "success" },
        { title: "Rest APIs", color: "danger" },
      ],
    },
  },
  {
    id: 5,
    candidateName: {
      img: "dashboard-9/user/1.png",
      status: "warning",
      info: { name: "Rome Gordon", location: "Wales,UK" },
      attachment: "03 Projects",
    },
    description: { title: "UX/UI Designer", salary: "$40000-80000" },
    educations: ["Bachelor's Degree 2022-2024", "High School 2010-2021"],
    experienceSkills: {
      Experience: "1 Year",
      languages: [
        { title: "Adobe XD", color: "primary" },
        { title: "Sketch", color: "warning" },
        { title: "Figma", color: "secondary" },
        { title: "Prototyping", color: "success" },
        { title: "User Research", color: "danger" },
      ],
    },
  },
  {
    id: 6,
    candidateName: {
      img: "dashboard-9/user/2.png",
      status: "danger",
      info: { name: "Elina Huang", location: "Eastern Cape,Africa" },
      attachment: "02 Projects",
    },
    description: { title: "Blockchain Developer", salary: "$10000-40000" },
    educations: ["Master's Degree 2026-2028", "Bachelor's Degree 2023-2025", "High School 2011-2022"],
    experienceSkills: {
      Experience: "2+ Year",
      languages: [
        { title: "Solidity", color: "primary" },
        { title: "Ethereum", color: "warning" },
        { title: "Smart Contracts", color: "secondary" },
        { title: "Hyperledger", color: "success" },
        { title: "Cryptography", color: "danger" },
      ],
    },
  },
  {
    id: 7,
    candidateName: {
      img: "dashboard-9/user/4.png",
      status: "success",
      info: { name: "Rosie Myers", location: "Tokyo,Japan" },
      attachment: "01 Projects",
    },
    description: { title: "Network Engineer", salary: "$120000-$340000" },
    educations: ["Master's Degree 2024-2026", "Bachelor's Degree 2021-2023", "High School 2008-2020"],
    experienceSkills: {
      Experience: "5+ Year",
      languages: [
        { title: "Cisco", color: "primary" },
        { title: "Routing", color: "warning" },
        { title: "Switching", color: "secondary" },
        { title: "Network Security", color: "success" },
      ],
    },
  },
  {
    id: 8,
    candidateName: {
      img: "dashboard-9/user/5.png",
      status: "warning",
      info: { name: "Warren Buck", location: "Beijing,China" },
      attachment: "06 Projects",
    },
    description: { title: "DevOps Engineer", salary: "$120000-$340000" },
    educations: ["Bachelor's Degree 2009-2012", "High School 1999-2008"],
    experienceSkills: {
      Experience: "3+ Year",
      languages: [
        { title: "Docker", color: "primary" },
        { title: "Kubernetes", color: "warning" },
        { title: "Jenkins", color: "secondary" },
        { title: "CI/CD", color: "success" },
      ],
    },
  },
  {
    id: 9,
    candidateName: {
      img: "dashboard/user/3.jpg",
      status: "danger",
      info: { name: "Derek Pollard", location: "Bahia,Brazil" },
      attachment: "02 Projects",
    },
    description: { title: "Project Manager", salary: "$2000-$3000" },
    educations: ["Bachelor's Degree 2017-2019", "High School 2003-2016"],
    experienceSkills: {
      Experience: "Fresher",
      languages: [
        { title: "Project Planning", color: "primary" },
        { title: "Agile", color: "warning" },
        { title: "Risk Management", color: "secondary" },
        { title: "Stakeholder Management", color: "success" },
      ],
    },
  },
  {
    id: 10,
    candidateName: {
      img: "dashboard/user/5.jpg",
      status: "success",
      info: { name: "Lucy Brock", location: "Queensland,Australia" },
      attachment: "03 Projects",
    },
    description: { title: "AI/ML Engineer", salary: "$10000-$40000" },
    educations: ["Bachelor's Degree 2018-2020", "High School 2004-2017"],
    experienceSkills: {
      Experience: "Fresher",
      languages: [
        { title: "Keras", color: "primary" },
        { title: "Python", color: "warning" },
        { title: "TensorFlow", color: "secondary" },
        { title: "TensorFlow", color: "success" },
      ],
    },
  },
  {
    id: 11,
    candidateName: {
      img: "dashboard/user/7.jpg",
      status: "warning",
      info: { name: "Sydney McMillan", location: "Mpumalanga,Africa" },
      attachment: "03 Projects",
    },
    description: { title: "Quality Assurance Tester", salary: "$10000-$40000" },
    educations: ["Bachelor's Degree 2018-2020", "High School 2004-2017"],
    experienceSkills: {
      Experience: "2+ Year",
      languages: [
        { title: "Bug Tracking", color: "primary" },
        { title: "Test Cases", color: "warning" },
        { title: "JUnit", color: "secondary" },
        { title: "Selenium", color: "success" },
      ],
    },
  },
  {
    id: 12,
    candidateName: {
      img: "dashboard/user/10.jpg",
      status: "danger",
      info: { name: "Kylan Avalos", location: "Manitoba,Canada" },
      attachment: "01 Projects",
    },
    description: { title: "Software Engineer", salary: "$10000-$40000" },
    educations: ["Bachelor's Degree 2021-2023", "High School 2006-2020"],
    experienceSkills: {
      Experience: "Fresher",
      languages: [
        { title: "Python", color: "primary" },
        { title: "Agile Methodologies", color: "warning" },
        { title: "Git", color: "secondary" },
        { title: "Java", color: "success" },
      ],
    },
  },
  {
    id: 13,
    candidateName: {
      img: "dashboard/user/11.jpg",
      status: "success",
      info: { name: "Zoe Banks", location: "West Bengal,India" },
      attachment: "02 Projects",
    },
    description: { title: "Business Analyst", salary: "$4000-$8000" },
    educations: ["Bachelor's Degree 2020-2022", "High School 2010-2019"],
    experienceSkills: {
      Experience: "Fresher",
      languages: [
        { title: "SQL", color: "primary" },
        { title: "Data Analysis", color: "warning" },
        { title: "Process Mapping", color: "secondary" },
        { title: "UML", color: "success" },
      ],
    },
  },
  {
    id: 14,
    candidateName: {
      img: "dashboard/user/13.jpg",
      status: "warning",
      info: { name: "Karter Oliver", location: "Florida,US" },
      attachment: "09 Projects",
    },
    description: { title: "Full-Stack Developer", salary: "$10000-$40000" },
    educations: ["Bachelor's Degree 2014-2016", "High School 2005-2013"],
    experienceSkills: {
      Experience: "8+ Year",
      languages: [
        { title: "HTML", color: "primary" },
        { title: "CSS", color: "warning" },
        { title: "JavaScript", color: "secondary" },
        { title: "Node.js", color: "success" },
      ],
    },
  },
  {
    id: 15,
    candidateName: {
      img: "dashboard/user/1.jpg",
      status: "danger",
      info: { name: "Yasmin Collins", location: "Illinois,US" },
      attachment: "12 Projects",
    },
    description: { title: "Game Developer", salary: "$10000-$40000" },
    educations: ["Bachelor's Degree 2013-2015", "High School 2002-2012"],
    experienceSkills: {
      Experience: "3+ Year",
      languages: [
        { title: "Game Design", color: "primary" },
        { title: "C++", color: "warning" },
        { title: "C#", color: "secondary" },
        { title: "Unity", color: "success" },
      ],
    },
  },
  {
    id: 16,
    candidateName: {
      img: "user/14.png",
      status: "success",
      info: { name: "Kingston Bravo", location: "Bahia,Brazil" },
      attachment: "05 Projects",
    },
    description: { title: "Digital Marketing Specialist", salary: "Under $1000" },
    educations: ["Bachelor's Degree 2020-2022", "High School 2007-2019"],
    experienceSkills: {
      Experience: "1 Year",
      languages: [
        { title: "Content Marketing", color: "primary" },
        { title: "Social Media", color: "warning" },
        { title: "Google Analytics", color: "secondary" },
        { title: "SEO", color: "success" },
      ],
    },
  },
  {
    id: 17,
    candidateName: {
      img: "user/10.jpg",
      status: "warning",
      info: { name: "Avayah Ashley", location: "Hesse,Germany" },
      attachment: "02 Projects",
    },
    description: { title: "Database Administrator", salary: "$10000-$40000" },
    educations: ["Bachelor's Degree 2022-2025", "High School 2009-2021"],
    experienceSkills: {
      Experience: "2+ Year",
      languages: [
        { title: "MySQL", color: "primary" },
        { title: "PostgreSQL", color: "warning" },
        { title: "Oracle", color: "secondary" },
      ],
    },
  },
  {
    id: 18,
    candidateName: {
      img: "user/12.png",
      status: "success",
      info: { name: "Alexia Tran", location: "California,US" },
      attachment: "04 Projects",
    },
    description: { title: "Mobile App Developer", salary: "$10000-$40000" },
    educations: ["Bachelor's Degree 2021-2024", "High School 2008-2020"],
    experienceSkills: {
      Experience: "Fresher",
      languages: [
        { title: "Objective-C", color: "primary" },
        { title: "React Native", color: "warning" },
        { title: "Kotlin", color: "secondary" },
      ],
    },
  },
  {
    id: 19,
    candidateName: {
      img: "user/3.png",
      status: "success",
      info: { name: "Nadia Choi", location: "Manitoba,Canada" },
      attachment: "02 Projects",
    },
    description: { title: "Quality Assurance Tester", salary: "$120000-$340000" },
    educations: ["Bachelor's Degree 2006-2008", "High School 1995-2005"],
    experienceSkills: {
      Experience: "9+ Year",
      languages: [
        { title: "Bug Tracking", color: "primary" },
        { title: "Test Cases", color: "warning" },
        { title: "Selenium", color: "secondary" },
      ],
    },
  },
  {
    id: 20,
    candidateName: {
      img: "user/6.jpg",
      status: "success",
      info: { name: "Miles Ibarra", location: "Zhejiang,China" },
      attachment: "01 Projects",
    },
    description: { title: "IT Support Specialist", salary: "Under $1000" },
    educations: ["Bachelor's Degree 2012-2014", "High School 2000-2011"],
    experienceSkills: {
      Experience: "2+ Year",
      languages: [
        { title: "Networking", color: "primary" },
        { title: "Customer Support", color: "warning" },
        { title: "Troubleshooting", color: "secondary" },
      ],
    },
  },
];

const CandidateName = ({ item }: CandidateNameProps) => {
  return (
    <span className="flex-column">
      <div className="common-flex align-items-center">
        <div className="position-relative">
          <Image
            className="img-fluid rounded-circle common-img-size"
            src={`${ImagePath}/${item.img}`}
            alt="user"
            width={100}
            height={100}
            unoptimized
          />
          <div className="status">
            <div className={`inner-dot bg-${item.status}`}></div>
          </div>
        </div>
        <div>
          <a className="f-w-500 text-dark" href="#!">
            {item.info.name}
          </a>
          <p> {item.info.location}</p>
        </div>
      </div>
      <div className="common-f-start">
        <div className="attachment">
          <i className="fa fa-paperclip"></i>
          <span>{item.attachment}</span>
        </div>
      </div>
    </span>
  );
};

const Description = ({ item }: DescriptionProps) => {
  return (
    <>
      <ul className="candidate-desc">
        <li>
          <h6>{item.title}</h6>
        </li>
        <li>
          <h6 className="c-light">
            Salary Range: <span className="f-14">{item.salary}</span>
          </h6>
        </li>
      </ul>
    </>
  );
};

const Educations = ({ item }: { item: string[] }) => {
  return (
    <ul className="educations">
      <li>
        {item.map((item, index) => (
          <p key={index} className="mb-0">
            {item}
          </p>
        ))}
      </li>
    </ul>
  );
};

const ExperienceSkills = ({ item }: ExperienceSkillsProps) => {
  return (
    <ul className="candidate-skill">
      <li>
        <p className="mb-2">
          Experience : <span>{item.Experience}</span>
        </p>
      </li>
      <li>
        <div className="common-flex">
          {item.languages.map((item, index) => (
            <Badge key={index} className={`badge-light-${item.color}`} color={`badge-light-${item.color}`}>
              {item.title}
            </Badge>
          ))}
        </div>
      </li>
    </ul>
  );
};

const CandidateTableAction = ({ id }: { id: number }) => {
  return (
    <div className="d-flex gap-1 justify-content-end">
      <Button color="primary" id={`tooltip1-${id}`}>
        <i className="fa fa-envelope"></i>
      </Button>
      <UncontrolledTooltip placement="top" target={`tooltip1-${id}`}>
        Message
      </UncontrolledTooltip>
      <Button color="success" id={`tooltip2-${id}`}>
        <i className="fa fa-thumbs-up"></i>
      </Button>
      <UncontrolledTooltip placement="top" target={`tooltip2-${id}`}>
        Approve
      </UncontrolledTooltip>
      <Button color="danger" id={`tooltip3-${id}`}>
        <i className="fa fa-circle-xmark"></i>
      </Button>
      <UncontrolledTooltip placement="top" target={`tooltip3-${id}`}>
        Reject
      </UncontrolledTooltip>
    </div>
  );
};

export const CandidateColumns: TableColumn<CandidatesDataItem>[] = [
  {
    name: "Candidate Name",
    selector: (row: CandidatesDataItem) => row.candidateName.info.name,
    cell: (row: CandidatesDataItem) => <CandidateName item={row.candidateName} />,
    sortable: true,
    wrap: true,
    grow: 1,
  },
  {
    name: "Description",
    selector: (row: CandidatesDataItem) => row.description.title,
    cell: (row: CandidatesDataItem) => <Description item={row.description} />,
    sortable: true,
    wrap: true,
    grow: 1,
  },
  {
    name: "Educations",
    selector: (row: CandidatesDataItem) => `${row.educations}`,
    cell: (row: CandidatesDataItem) => <Educations item={row.educations} />,
    sortable: true,
    wrap: true,
    grow: 1,
  },
  {
    name: "Experience & Skills",
    selector: (row: CandidatesDataItem) => row.experienceSkills.Experience,
    cell: (row: CandidatesDataItem) => <ExperienceSkills item={row.experienceSkills} />,
    sortable: true,
    wrap: true,
    grow: 1,
  },
  {
    name: "Action",
    cell: (row: CandidatesDataItem) => <CandidateTableAction id={row.id} />,
    wrap: true,
    grow: 1,
  },
];

export const CompaniesAccordionData: CompaniesAccordionType[] = [
  {
    id: 1,
    heading: "Industry",
    data: [
      {
        id: "chk-ani",
        title: "Media & Entertainment",
        number: "(04)",
      },
      {
        id: "chk-ani1",
        title: "Chemical Industry",
        number: "(01)",
      },
      {
        id: "chk-ani2",
        title: "Civil Industry",
        number: "(01)",
      },
      {
        id: "chk-ani3",
        title: "IT Consulting & Services",
        number: "(35)",
      },
      {
        id: "chk-ani4",
        title: "Healthcare Technology",
        number: "(10)",
      },
      {
        id: "chk-ani5",
        title: "Manufacturing Industry",
        number: "(25)",
      },
    ],
  },
  {
    id: 2,
    heading: "Company List",
    data: [
      {
        id: "chk-ani6",
        title: "Wonder Finds",
      },
      {
        id: "chk-ani7",
        title: "Kilback",
      },
      {
        id: "chk-ani8",
        title: "Gadget Grove",
      },
      {
        id: "chk-ani9",
        title: "Liehook",
      },
      {
        id: "chk-ani10",
        title: "Appzea",
      },
      {
        id: "chk-ani11",
        title: "Cliinch",
      },
    ],
  },
  {
    id: 3,
    heading: "Rating",
    rating: true,
    data: [
      {
        id: "chk-ani12",
        title: "5",
      },
      {
        id: "chk-ani13",
        title: "4",
      },
      {
        id: "chk-ani14",
        title: "3",
      },
      {
        id: "chk-ani15",
        title: "2",
      },
      {
        id: "chk-ani16",
        title: "1",
      },
    ],
  },
  {
    id: 4,
    heading: "Employee Range",
    data: [
      {
        id: "chk-ani17",
        title: "0-50 Employees",
      },
      {
        id: "chk-ani18",
        title: "51-200 Employees",
      },
      {
        id: "chk-ani19",
        title: "201-500 Employees",
      },
      {
        id: "chk-ani20",
        title: "501-1000 Employees",
      },
      {
        id: "chk-ani21",
        title: "1000-5000 Employees",
      },
      {
        id: "chk-ani22",
        title: "5001-10000 Employees",
      },
    ],
  },
];

export const CompanyCardData = [
  {
    logo: "logo-8",
    companyName: "Appzea",
    rating: 4,
    reviews: "45.6K+ Reviews",
    category: "E-commerce",
    description: "Empowering businesses through innovative data analytics",
    jobsPosted: 3,
  },
  {
    logo: "logo-4",
    companyName: "Liourt",
    rating: 5,
    reviews: "500+ Reviews",
    category: "Development",
    description: "Wide range of technology-driven solutions for different sectors",
    jobsPosted: 10,
  },
  {
    logo: "logo-15",
    companyName: "Doloh",
    rating: 4,
    reviews: "1000+ Reviews",
    category: "Medical",
    description: "Focused on innovation, quality, and delivering values",
    jobsPosted: 8,
  },
  {
    logo: "logo-5",
    companyName: "Cliinch",
    rating: 3,
    reviews: "50.4K+ Reviews",
    category: "Management",
    description: "Providing outstanding tech services and solutions",
    jobsPosted: 2,
  },
  {
    logo: "logo-12",
    companyName: "Holoxo",
    rating: 3,
    reviews: "14.1K+ Reviews",
    category: "E-commerce",
    description: "Offering cutting-edge tech services and softwares",
    jobsPosted: 5,
  },
  {
    logo: "logo-7",
    companyName: "Liify",
    rating: 5,
    reviews: "200+ Reviews",
    category: "Management",
    description: "Worldwide services for digital transformation",
    jobsPosted: 9,
  },
  {
    logo: "logo-10",
    companyName: "Jews",
    rating: 4,
    reviews: "1.5K+ Reviews",
    category: "Medical",
    description: "Digital solutions for a range of global businesses",
    jobsPosted: 14,
  },
  {
    logo: "logo-9",
    companyName: "Appish",
    rating: 3,
    reviews: "3.5K+ Reviews",
    category: "Development",
    description: "High-end software and technology services",
    jobsPosted: 4,
  },
  {
    logo: "logo-6",
    companyName: "Liehook",
    rating: 5,
    reviews: "45.5K+ Reviews",
    category: "Development",
    description: "Software and digital solutions for a range of global businesses",
    jobsPosted: 1,
  },
  {
    logo: "logo-2",
    companyName: "Wonder Finds",
    rating: 3,
    reviews: "4.2K+ Reviews",
    category: "Management",
    description: "Cutting-edge technological services on a global scale",
    jobsPosted: 8,
  },
  {
    logo: "logo-1",
    companyName: "Gadget Grove",
    rating: 4,
    reviews: "200+ Reviews",
    category: "E-commerce",
    description: "Leading provider of digital services and software",
    jobsPosted: 6,
  },
  {
    logo: "logo-3",
    companyName: "Kilback",
    rating: 3,
    reviews: "32.5K+ Reviews",
    category: "Medical",
    description: "Cutting-edge solutions to international markets",
    jobsPosted: 3,
  },
];
