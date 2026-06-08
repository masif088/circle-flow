import { AccordionCard } from "./commonType";

export interface JobChild {
  id: number;
  list: string;
}

export interface JobDescription {
  id: number;
  title: string;
  child: JobChild[];
}

export interface SidebarCardItem {
  id: number;
  logo: string;
  job_name: string;
  badgeValue?: boolean;
  job_area: string;
  job_city: string;
  job_description: string;
  type: string;
  ribbon: boolean;
}

export interface AccordionList {
  id: number;
  heading: string;
  buttonTitle: string;
  data: AccordionCard[];
}

export interface RightSidebarProps {
  startLimit?: number;
  colClass?: string;
  xl?:string
  pagination?: boolean;
  endLimit?: number;
  ribbonColor?:string
}

export interface CandidateName {
  img: string;
  status: string;
  info: {
    name: string;
    location: string;
  };
  attachment: string;
}

export interface Description {
  title: string;
  salary: string;
}

export interface ExperienceSkills {
  Experience: string;
  languages: {
    title: string;
    color: string;
  }[];
}

export interface CandidatesDataItem {
  id:number
  candidateName: CandidateName;
  description: Description;
  educations: string[];
  experienceSkills: ExperienceSkills;
}

export interface CandidateNameProps {
  item: CandidateName;
}

export interface DescriptionProps {
  item: Description;
}

export interface ExperienceSkillsProps {
  item: ExperienceSkills;
}

export type CompaniesAccordionType = {
  id: number;
  heading: string;
  rating?:boolean;
  data: {
    id: string;
    title: string;
    number?: string;
  }[];
};