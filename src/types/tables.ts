import { ChangeEvent, JSX, ReactNode } from "react";
import { CardSubtitle } from "./commonType";

export interface HeadItems {
  id: number;
  head: string;
}

export interface Student {
  category: string;
  id: string;
  name: string;
  grade: string;
  score: string;
  percentage: string;
  rowClass?: string;
}

export interface TableProps {
  tableClass?: string;
  strip?: boolean;
  caption?: string;
  size?: string;
  hover?: boolean;
  headClass?: string;
  headRowClass?: string;
  headData: HeadItems[];
  children?: ReactNode;
  footer?:boolean;
}

export interface TableItemsList {
  title: string;
  tdClassName?: string;
  tableColData: React.JSX.Element;
  details: CardSubtitle[];
}

export interface CommonTableProps {
  title: string;
  data: TableItemsList[];
  tableClass?: string;
}

export interface FilterComponentProps {
  onFilter: (event: React.ChangeEvent<HTMLInputElement>) => void;
  filterText: string;
}

export interface TableRowsItem {
  column1: number;
  column2: number;
  column3: number;
  column4: number;
  column5: number;
}

export interface DeleteRowItem {
  id: number;
  name: string;
  job: string;
  companyName: string;
  invoiceNumber: string;
  credit: React.JSX.Element;
  date: string;
  priority: React.JSX.Element;
  budget: string;
}

export interface FilterTableProp {
  id: number;
  image: string;
  name: string;
  position: string;
  office: string;
  age: number;
  startDate: string;
  salary: string;
}

export interface CustomNameProp {
  src: string;
  name: string;
}

export interface ZeroConfigItems {
  id: number;
  name: string;
  position: string;
  office: string;
  age: number;
  startDate: string;
  salary: string;
}

export interface CustomBadgeProp {
  position?: string;
  color?: string;
}

export interface ScrollVertical {
  id: number;
  image: string;
  name: string;
  position: string;
  office: string;
  age: number;
  startDate: string;
  salary: string;
}

export interface StateTableItems {
  id: number;
  name: string;
  position: string;
  color: string;
  office: string;
  age: number;
  startDate: string;
  salary: string;
}

export interface ExpandableProps {
  data: ZeroConfigItems;
}

export interface HtmlSourced {
  id: number;
  name: string;
  position: string;
  salary: string;
  office: string;
  email: string;
  color: string;
  badge: string;
}

export interface AjaxSourced {
  id: number;
  name: string;
  position: string;
  office: string;
  date: string;
  extends: string;
  salary: string;
}

export interface ServerSideProcess {
  id: number;
  name: string;
  position: string;
  office: string;
  lastName: string;
  date: string;
  salary: string;
}

export interface StockResultItems {
  id: number;
  name: string;
  symbol: string;
  price: string;
  difference: React.ReactNode;
  last: React.ReactNode;
}

export interface CustomCellProps {
  value: string;
}

export interface RowCallBackItems {
  id: number;
  name: string;
  email: string;
  experience: string;
  sex: string;
  contactNumber: string;
  salary: string;
}

//Basic Tables
export interface TableBodyItems {
  id: number;
  color?: string;
  image?: string;
  firstName: string;
  lastName: string;
  userName: string;
  designation?: string;
  company?: string;
  language?: string;
  country?: string;
  badgeColor?: string;
}

export interface InverseBody {
  id: number;
  firstName: string;
  lastName: string;
  office?: string;
  position?: string;
  salary: string;
  joinDate?: string;
  age?: number;
  company?: string;
  email?: string;
  country?: string;
}

export interface HoverRowsItems {
  id: number;
  icon: JSX.Element;
  color: string;
  status: string;
  signalName: string;
  security: string;
  stage: string;
  schedule: number;
  teamLead: string;
}

export interface CaptionBody {
  id: number;
  employeeName: string;
  email: string;
  experience: string;
  sex: string;
  number: string;
  age: number;
}

export interface StripedBody {
  id: number;
  dessert: string;
  fat: number;
  calories: number;
  price: number;
}

export type ActiveTablesBodySubClass = {
  value:string;
  class:string;
} 

export interface ActiveTablesBodyType{
  productID: string;
  productName: string | ActiveTablesBodySubClass;
  category:string | ActiveTablesBodySubClass;
  price: string | ActiveTablesBodySubClass;
  trClass?:string
}

export interface TableBordersBodyType{
  id: number;
  iSBN: string;
  title: string;
  author: string;
  yearPublished: number
}

export interface VerticalAlignmentBodyType{
  id:number;
  Heading1:string;
  Heading2:string;
  Heading3:string;
  Heading4:string;
}

export interface NestingTableBodyType{
  id: number,
  courseName: string;
  instructor: string;
  day: string;
  time: string;
}

export type NestingBodyTypeSubClass = {
  value:string;
  class:string;
} 

export interface NestingBodyType{
  id: number;
  date?:string;
  studentName?: string;
  status?:  NestingBodyTypeSubClass;
  Notes?:string;
  nesting?:boolean;
  NestingTableHead?:HeadItems[];
  NestingTableBody?:NestingTableBodyType[];
}

export type AnatomyBodyTypeSubClass = {
  value:string;
  class:string;
} 

export interface AnatomyBodyType{
    id: number;
    version: AnatomyBodyTypeSubClass;
    releaseDate: string;
    newFeatures: string;
    bugFixes: string;
}

export interface TableFootBodyType{
  id:number;
  productID: string;
  productName:  string;
  category: string;
  price:  string;
}

export interface UserTableData {
  id: number;
  firstName: string | { name: string; colSpan: number };
  lastName: string | { name: string; colSpan: number };
  username: string;
}

export interface BreakPointBody {
  id: number;
  name: string;
  orderId: string;
  price: string;
  quantity: number;
  total: string;
}

export interface StripedColumnsBodyType{
  id:number;
  name:string;
  age:number;
  city:string;
  occupation:string;
}

export interface ResponsiveBody {
  id: number;
  task: string;
  email: string;
  phone: string;
  assign: string;
  date: string;
  price: string;
  status: string;
  progress: string;
  color: string;
}

export interface SizingBodyItems {
  id: number;
  employeeName: string;
  date: string;
  status: string;
  hours: number;
  performance: string;
  color: string;
}

export interface CustomColorBody {
  id: number;
  title: string;
  year: number;
  studio: string;
  budget: string;
  boxOffice: string;
}

export interface DashedBody {
  id: number;
  activity: string;
  category: string;
  time: string;
  instructor: string;
  capacity: number;
}

export interface TableActionType {
  id: string;
}

export interface ZeroConfigurationTableColumnsType {
  id: number;
  name: string;
  position: string;
  office: string;
  age: number;
  startDate: string;
  salary: string;
  action: string;
}

export interface TableActionTypes {
  id: string;
}

export interface CustomCellInterFace {
  position: string;
  color: string;
}

export interface StateSavingTableDataType {
  id: number;
  name: string;
  position: string;
  color: string;
  office: string;
  age: string;
  startDate: string;
  salary: string;
  action: string;
}

export interface ScrollImageType {
  image: string;
  title: string;
}

export interface ScrollVerticalType {
  name:string;
  title:string
  position: string;
  office: string;
  age: string;
  startDate: string;
  salary: string;
  action: string;
}

export interface StockResultTableData {
  name: string;
  symbol: string;
  price: string;
  difference: JSX.Element;
  last: JSX.Element;
}

export interface CustomCellInterFaceProp {
  value: number;
}

export interface RowCreateCallBackData {
  name: string;
  email: string;
  experience: string;
  sex: string;
  contactNumber: string;
  salary: number;
}

export interface FooterCallbackType {
  firstname: string;
  lastname: string;
  position:string;
  office: string;
  salary: number;
}

export interface AddRowsTable {
  column1: number;
  column2: number;
  column3: number;
  column4: number;
  column5: number;
}

export interface CustomExpandableComponentProp {
  data: {
    id: number;
    name: string;
    position: string;
    office: string;
    age: number;
    startDate: string;
    salary: string;
    action: string;
  };
}

export interface DeleteRowData {
  name: string;
  id:number,
  job: string;
  companyName: string;
  invoiceNumber: string;
  credit: JSX.Element;
  date: string;
  priority: ReactNode;
  budget: string;
  action: JSX.Element;
}

export interface DeleteRowDataProp {
  name: JSX.Element;
  position: string;
  office: string;
  age: number;
  startDate: string;  
  salary: string;
}

export interface TableSearchBarPropsType {
  handleMinAgeChange: (eve: ChangeEvent<HTMLInputElement>) => void;
  handleMaxAgeChange: (eve: ChangeEvent<HTMLInputElement>) => void;
}

export interface CustomCellInterFaces {
  position: string;
  color: string;
}

export interface HtmlColumnsInterface {
  name: string;
  position: string;
  salary: string;
  office: string;
  cv: JSX.Element;
  email: string;
  color: string;
  badge: string;
  id: number;
}

export interface AjaxSourcedColumnsInterface {
  name: string;
  position: string;
  office: string;
  date: string;
  extends: string;
  salary: string;
}

export interface ServerSideProcessingColumnsInterface {
  name: string;
  position: string;
  office: string;
  lastName: string;
  date: string;
  salary: string;
}