import { JSX, ReactNode } from "react";
import { SubHeading } from "./uiKits";
import { SweetAlertPosition } from "sweetalert2";

//Scrollable
export interface BadgeScroll {
  text: string;
  class: string;
  badge: string;
}

export interface ProfileScroll {
  image?: string;
  text: string | JSX.Element;
}

export interface ScrollContent {
  image: string;
  head: string;
  mail: string;
  small: string;
}

// tree
export type TreeItem = {
  id: string;
  title: string;
  children?: TreeItem[];
};

export interface NestedItem {
  id: string;
  content: string;
  children?: NestedItem[];
}

export interface NestedSortableListProps {
  items: NestedItem[];
}

export interface SortableSwapListType {
  items: SortableItem[];
}

export interface SortableItem {
  id: string;
  content: string;
  image: string;
  children?: SortableItem[];
}

// toasts
export interface UniqueToastContentProps {
  visible: boolean;
  setVisible: (visible: boolean) => void;
}

export interface CommonToastProps {
  icon: ReactNode;
  smallClass?: string;
  strongText: string;
  smallText: string;
  bodyText: string;
}

export interface ToastPlacementContentProp {
  selectedPosition: string;
}

// Bloack UI
export type LoaderVariant = "spokes" | "dotted" | "disc" | "split-disc" | "track-disc" | undefined;

//rating
export interface RatingData {
  icon: string;
  class?: string;
  message: string;
}

// tour
export interface ProfileDetail {
  icon: string;
  title: string;
  value: string;
  colClass: string;
  extraClass?: string;
  intro?: string;
}

export interface SocialLink {
  title: string;
  url: string;
  iconClass: string;
}

export interface SocialAction {
  label: string;
  iconClass: string;
  href: string;
  borderRight?: boolean;
}

export interface TourStep {
  element: string;
  intro: string;
  position?: string;
}

export interface CustomTourStep {
  target: string;
  content: string;
  position?: string;
}

// sweet alert
export interface PositionAlertType {
  position: SweetAlertPosition;
  color: string;
  title?: SubHeading;
}

export interface LoginFormResult {
  username: string;
  password: string;
}

export interface LoginFormResult {
  email: string;
  password: string;
  country: string;
  gender: string;
  accept: boolean;
}

// Ribbons
export interface RibbonSideDataType {
  classMain: string;
  ribbonClass: string;
  ribbonText: ReactNode;
  subText: ReactNode;
}

// pagination
interface PaginationListData {
  id: string;
  text: string | ReactNode;
}

export interface DefaultPaginationListProp {
  pageClass?: string;
  pageColor: string;
  active?: boolean;
  disabled?: boolean;
  classLink?: string;
  listClass?: string;
  size?: string;
  data?: PaginationListData[];
}

export interface CommonDataType {
  id: string;
  text: string | ReactNode;
}

// scrollspy
export interface NavItemType {
  label?: string;
  href?: string;
  isDropdown?: boolean;
  children?: NavItemType[];
  isDivider?: boolean;
}

export interface ScrollspySectionType {
  id: string;
  title: string;
  content: string;
}

export interface CardSubTitle {
  text?: string;
  code?: string;
}

export interface ScrollspySection {
  id?: string;
  title?: string;
  href?: string;
  content?: string;
  dropdown?: boolean;
  children?: ScrollspySection[];
}

export interface NestedScrollspy {
  id: string;
  title?: string;
  icon?: string;
  paragraphs?: string[];
  content?: string;
  children?: NestedScrollspy[];
}

export interface ScrollspyItem {
  id: string;
  title: string;
  content: string;
}

export interface CustomScrollspyItem {
  id: string;
  title: string;
  content: ReactNode;
}

// timeline
interface TimelineItem {
  id: number;
  colClass: string;
  color: string;
  date: string;
  header: string;
  paragraph: string;
  verticalLine1?: string;
  verticalLine2?: string;
}

export interface HorizontalTimelineType {
  id: number;
  mainClass: string;
  child: TimelineItem[];
}

export interface TimelineEvent {
  date: string;
  icon: string;
  badge: string;
  badgeClass: string;
  title: string;
  description: string;
  audioSrc?: string;
  position: 'left' | 'right';
}

//animated
export interface AnimatedModalProps {
  show: boolean;
  entrance: string;
  exit: string;
  toggle: () => void;
}
