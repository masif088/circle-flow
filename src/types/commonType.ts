import { ReactNode } from "react";
import { InputType } from "reactstrap/types/lib/Input";

export interface CardSubtitle {
  text?: string;
  code?: string;
  mark?: string;
}

interface AccordionCardItems {
  id: number;
  title: string;
  paragraph: string;
}

export interface AccordionCardProp {
  item: AccordionCardItems;
}

interface ArticleVideo {
  id: number;
  colClass: string;
  icon: ReactNode;
  title: string;
  text: string;
}

interface LatestArticlesVideosDataItem {
  id: number;
  child: ArticleVideo[];
}
export interface LatestArticlesVideosProps {
  titleClass?: string;
  rowClass?: string;
  divClass?: string;
  data: LatestArticlesVideosDataItem[];
}

export interface CommentItem {
  id: number;
  path?: string;
  name?: string;
  role?: string;
  hits?: string;
  comments?: string;
  paragraph?: string;
  description?:string
}

export interface CommentSectionProps {
  socialComment?: boolean;
  md?: string;
  xl?: string;
  item: CommentItem;
  colClass?:string;
}

export interface AccordionCard {
  id: string;
  title: string;
  subTitle?: string;
  number?:string
}

export interface AccordionCardProps {
  items: {
    id: number;
    heading: string;
    rating?:boolean;
    buttonTitle?: string;
    data: AccordionCard[];
  };
   open?: string;
  setOpen?:(id:string)=>void
}

export interface WorldPositions {
  lat: number;
  lng: number;
}

export interface CommonSelectInputProp {
  label: string;
  multiple?: boolean;
  inputClass?: string;
  span: string[];
}

export interface CommonFormGroupProp {
  labelClass?: string;
  label: string;
  colSm: string;
  colClass?: string;
  inputType?: InputType;
  placeholder?: string;
  defaultValue?: string;
  inputClass?: string;
  max?: string;
}

export interface CommonFloatingInputProp {
  inputType?: InputType;
  label: string;
  floatingLabel: string;
  placeholder?: string;
  defaultValue?: string;
  height?: string;
  invalid?: boolean;
}

export interface CommonFloatingFormGruopProp {
  floatingLabel: string;
  inputClass?: string;
  floatClass?: string;
  invalid?: boolean;
  required?: boolean;
}

export interface CommonEdgeRaisedInputProp {
  inputType: InputType;
  label: string;
  placeholder?: string;
  inputClass?: string;
  rows?: number;
}