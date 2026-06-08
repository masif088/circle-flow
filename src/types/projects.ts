import { FieldErrors, UseFormRegister } from "react-hook-form";

export interface ProjectNavDataType{
    id: number;
    icon: string;
    title: string;
}

export interface ProjectNavProps {
  activeCallBack: (tab: number) => void;
  differentId?: boolean;
}

export interface Task {
  id: string;
  lineClass: string;
  checkboxClass: string;
  title: string;
  description: string;
}

export interface CommonProjectHeaderType{
  title:string;
  subTitle?:string;
  view?:string;
  search?:string;
}

export interface ProjectHead {
  img: string;
  name: string;
  email: string;
}

type Priority = "High" | "Medium" | "Low";
type Status = "In Progress" | "Pending";

export interface ProjectData {
  projectName: string;
  projectHead: ProjectHead;
  priority: Priority;
  dueDate: string;
  status: Status;
}

export interface ProjectHeadProps {
  item: ProjectHead;
}

export interface StatusProps {
  item: Status;
}

export interface SimpleTab {
  id: number;
  title: string;
  number: string;
}

export interface ActivityUpdate {
  id: number;
  title: string;
  author: string;
  authorLink: string;
  timeAgo: string;
  duration: string;
  icon: string;
}

export interface RecentActivityComProps{
  data:ActivityUpdate[];
}

export interface UserListItem {
  id: number;
  name: string;
  email: string;
  image: string;
}

export interface CommonStatusHeaderType{
  title?:string;
  number?:number;
  color?:string;
}

interface TeamMember {
  path?: string;
  label?: string;
  tooltip: string;
  color?: string;
}

export interface StatusPendingItem {
  add?: boolean;
  badgeTitle?: string;
  badgeColor?: string;
  mainImage?: string;
  description?: string;
  progressColor?: string;
  progress?: number;
  title?: string;
  images?: TeamMember[];
  attachmentNumber?: number;
  commentsNumber?: number;
  date?: string;
}

export interface CommonStatusProps{
  data:StatusPendingItem[];
  headerTitle?:string;
  headerColor?:string;
  headerNumber?:number;
}

export interface FooterType{
  data:StatusPendingItem;
  index:number;
}

export interface BudgetDetailsDataType{
    type: string;
    totalBudget: string;
    expenses: string;
    remaining: string;
}

export interface TeamDataType {
  path: string;
  name: string;
  dep: string;
  totalOutOf: number;
  total: number;
  color: string;
  progressValue: number;
  FooterData: {
    amount: string;
    title: string;
  }[];
}

export interface FileType {
  bgClass: string;
  shadowClass: string;
  icon: string;
  textClass: string;
  label: string;
}

export interface FileAction {
  containerClass: string;
  icon: string;
  title: string;
  description: string;
  textClass?: string; 
}

export  interface FileItem {
  href: string;
  icon: string;
  title: string;
  uploadTime: string;
  textClass: string;
  usedSpace: string;
  totalSpace: string;
  progressWidth: number;
  progressColor: string;
}

export interface FlowchartImage {
  src: string;
  alt: string;
  className?: string; 
}

export interface NotificationFourImagesType {
  path?: string;
  label?: string;
  tooltip: string;
  color?: string; 
}

export type ProjectListDataType = {
  label: string;
  date: string;
  imagePath: string;
  title: string;
  description: string;
  progressValue: number;
  budget:string;
  images: NotificationFourImagesType[];
};

export interface CommonProjectInterFace {
  item: ProjectListDataType;
}

export interface FormData {
  projectName: string;
  clientName: string;
  projectCost: string;
  projectType: string;
  projectCategory: string;
  projectPriority: string;
  selectTeamLeader: string;
  SelectMembers:string
  projectSize: string;
  startDate: string;
  endDate: string;
  details: string;
  documents: FileList;
}

export interface projectCreateType{
  isSubmitted:boolean;
  getValidationClass:(fieldName: keyof FormData)=>"" | "is-invalid" | "is-valid";
  errors:FieldErrors<FormData>;
  register:UseFormRegister<FormData>;
}