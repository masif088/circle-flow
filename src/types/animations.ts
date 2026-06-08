import { ReactNode } from "react";

export type ImgItem = {
  big: string;
  thumb: string;
  size: string;
  aos: string;
  caption: string;
};

export interface IconCategory {
  title: string;
  key?:string
  color?: string;
  svgIcon?: string[];
  icofontIcon?: string[];
  fontawesomeIcon?: string[];
  featherIcon?: ReactNode[];
}

export interface IconWrapperProps {
  title: string;
  color?: string;
  iconsList?: string[];
  fontawesomeIcon?: string[];
  featherIcon?: ReactNode[];
}
