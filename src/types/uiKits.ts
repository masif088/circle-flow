import { JSX, ReactNode } from "react";

export interface CardSubtitle {
  text?: string;
  code?: string;
  mark?: string;
}

export interface CardHeaderProp {
  title: string;
  span?: CardSubtitle[];
  headClass?: string;
  icon?: React.JSX.Element;
  tagClass?: string;
  tag?: boolean;
}

export type SubHeading = {
  title?: string;
  subTitle?: string;
  class?: string;
};

export type CardFooter = {
  content?: string | ReactNode;
  footerClass?: string;
};

export interface CommonCardWrapperType {
  heading?: SubHeading;
  headerChildren?: string;
  bodyClass?: string;
  children?: ReactNode;
  className?: string;
  footer?: CardFooter;
}

export interface CommonTableWrapperType {
  headingTableHead: TableHeadType[];
  cardBodyData: CardBodyDataType[];
}

export interface TableHeadType {
  class: string;
  name: string;
}

export interface CardBodyDataType {
  code?: string;
  fontSize?: JSX.Element;
  heading?: JSX.Element;
  fontWeight?: JSX.Element;
  element?: JSX.Element;
}

export interface NestedListItem {
  text: string;
  children?: NestedListItem[];
}

export interface DefinitionItem {
  term: string;
  definitions: (string | DefinitionItem[])[];
}

export interface BlockQuotes {
  color: string;
  text: string;
  footer: string;
  class?: string;
}

//avatars
export interface AvatarImage {
  className?: string;
  path?: string;
  size?: number;
  statusClass?: string;
  badgeText?: string;
  badgeClass?: string;
  text?: string;
  color?: string;
}

//DividerData
export interface DividerData {
  wrapperClass?: string;
  innerClass?: string;
  iconClass?: string;
  text?: string;
  textClass?: string;
  className?: string;
  circleClass?: string;
}

export interface VerticalDividerItem {
  color: string;
  contentType: "text" | "svg";
  content: string;
  lineClass: string;
  contentClass: string;
}

//helper classes
export interface FontStyleItem {
  className?: string;
  label?: string;
  text?: string;
  description?: string;
}

export interface PaddingHelper {
  direction: "Left" | "Right" | "Top" | "Bottom";
  classPrefix: string;
}

//grid
export interface GridTable {
  class?: string;
  text1: string;
  text2: string;
}

export type TableCell =
  | string
  | JSX.Element
  | {
      value: string | ReactNode;
      colspan?: number;
    };
export type TableRow = {
  label: string;
  values: TableCell[];
};

export type GridColumn = {
  xs?: string;
  sm?: string;
  text: string;
  isNested?: boolean;
  children?: GridColumn[];
};

export type OrderGridItem = {
  col: string;
  text: string;
  xs?: string;
  sm?: string;
};

export type OffsetGridItem = {
  col: string;
  text: string;
  xs?: string;
  sm?: string;
};

//Tag & Pills
export interface BadgeTagPill {
  id?: number;
  color?: string;
  text?: string;
  iconName?: JSX.Element;
  class?: string;
  label?: string;
  badgeClass?: string;
  textClass?: string;
}

export interface Badges {
  id?: number;
  color?: string;
  text?: string;
  iconName?: ReactNode;
  badgeClass?: string;
  label?: string;
  image?: string;
}

export interface BadgesProps {
  heading?: SubHeading;
  headerChildren?: string;
  data: Badges[];
  roundedPills?: boolean;
  number?: boolean;
  className?: string;
  icon?: boolean;
}

export type HeadingBadge = {
  level: 1 | 2 | 3 | 4 | 5 | 6;
  text: string;
  badgeText: string;
};

export type BadgeButtonType = {
  text?: string;
  iconClass?: string;
  buttonClass: string;
  badgeCount?: string;
  visuallyHidden?: boolean;
  buttonColor: string;
};

export type SimpleBadgeButton = {
  label: string;
  badgeCount: string;
  buttonClass: string;
  badgeClass: string;
};

export interface BadgeData {
  text: string;
  path: string;
  spanClass: string;
  imageClass: string;
}

export interface UserBadge {
  text: string;
  image: string;
  spanClass: string;
  imageClass: string;
  iconStrokeClass: string;
}

export interface TextBadge {
  text: string;
  spanClass: string;
  iconClass: string;
}

//ProgressBar
export interface ProgressBarItem {
  percent: number;
  textVisible?: boolean;
  className?: string;
}

export interface StripedProgressBarItem {
  percent: number;
  className: string;
}

export interface AnimatedProgressBarItem {
  percent: number;
  className: string;
}

export interface ProgressBarSegment {
  percent: number;
  className: string;
  ariaValueNow?: number;
}

export interface MultiProgressBarRow {
  segments: ProgressBarSegment[];
}

export interface PositionedButton {
  text: string;
  className: string;
  color?: string;
}

export interface ProgressStep {
  label: string;
  percent: number;
  bgClass?: string;
}

export interface StepItem {
  icon: ReactNode;
  stepClass: string;
  number: number;
  label: string;
  isActive: boolean;
}

//modal
export interface ModalItems {
  isOpen: boolean;
  header?: boolean;
  class?: string;
  footer?: boolean;
  toggler: () => void;
  title?: string;
  size?: string;
  bodyClass?: string;
  button?: string;
  center?: boolean;
}

export interface ModalProps {
  modalData: ModalItems;
  children: string | React.JSX.Element | React.JSX.Element[];
}

export interface CardSubtitle {
  text?: string;
  code?: string;
  mark?: string;
}

export interface ModalItemsList {
  class?: string;
  text: string;
  title?: string;
}

export interface ModalTooltip {
  id: string;
  content: string;
  text: string;
}

export interface BelowModalProps {
  title?: string;
  modalClass?: string;
  color?: string;
}

export interface ModalBodyProps {
  modal: boolean;
  toggle: () => void;
}

export interface CustomModalProps {
  modal: boolean;
  toggle: () => void;
}

export interface StaticModalProp {
  toggle: () => void;
}

export interface CustomModalProps {
  modal: boolean;
  toggle: () => void;
}

export interface BalanceWrap {
  id: number;
  color: string;
  text: string;
  rate: number;
  badge: string;
}

export interface ThemeModalProps {
  heading: string;
  subHeading: string;
  text: string;
}

//Alert
export interface Alerts {
  text: string;
  class: string;
  alertText: string;
  textClass: string;
  icons?: JSX.Element;
}

export interface AlertColors {
  data: Alerts[];
}

export interface ChildrenItem {
  text: string;
  class: string;
  textClass: string;
  alertText: string;
  icons?: React.JSX.Element;
}

export interface LinkColor {
  data: ChildrenItem[];
}

export interface LinkColorProps {
  title?: SubHeading;
  data: LinkColor[];
  text?: boolean;
  bodyClass?: string;
  icon?: boolean;
}

export interface CardSubtitle {
  text?: string;
  code?: string;
  mark?: string;
}

export interface AlertItem {
  icon: ReactNode;
  color: string;
  customClasses?: string;
  messageParts: string;
  open: boolean;
}

export interface AdditionalAlert {
  class: string;
  head: string;
  text: string;
  subtext: string;
}

//popover
export enum Placement {
  Top = "top",
  Bottom = "bottom",
  Left = "left",
  Right = "right",
}

export interface PopoverItems {
  id?: string;
  placement: Placement;
  popoverHeader?: string;
  popoverBody?: string;
  buttonColor?: string;
  btnText?: string;
  trigger?: string;
  size?: string;
  buttonClass?: string;
}

export interface PopoverProp {
  data: PopoverItems;
}

// Placeholders
export type PlaceholderItem = {
  bg?: string;
};

// tooltip
export interface TooltipState {
  tooltip1: boolean;
  tooltip2: boolean;
  tooltip3: boolean;
}

export interface TooltipList {
  class: string;
  position?: string;
  text?: string;
  tooltip?: JSX.Element;
}

export type IconTooltipItem = {
  bgColor: string;
  strokeColor: string;
  tooltipTitle: string;
  iconId: string;
};

export type TooltipButtonItem = {
  btnClass: string;
  tooltipTitle: string;
  iconClass: string;
};

// Dropdown
export type Direction = "up" | "down" | "start" | "end";

export interface menulist {
  item?: string;
  divider?: boolean;
}

export interface DropdownItems {
  class: string;
  divClass?: string;
  bodyClass?: string;
  position?: Direction;
  end?: boolean;
  text: string;
  menulist: menulist[];
  size?: string;
}

export interface BasicDropdownProps {
  title: SubHeading;
  span?: CardSubtitle[];
  colClass?: string;
  toggleClass?: string;
  bodyClass?: string;
  data: DropdownItems[];
}

export interface DropdownProp {
  item: DropdownItems;
  toggleClass?: string;
}

export type DropdownItem = {
  label?: string;
  href?: string;
  divider?: boolean;
};

export type DropdownButton = {
  buttonText: string;
  buttonClass: string;
  size: "sm" | "lg" | "md";
  isSplit?: boolean;
  menuItems: DropdownItem[];
};

//Accordion
export interface AccordionItems {
  id: string;
  icon?: boolean;
  accordionHeading?: string;
  bodyText: string | JSX.Element;
}

export interface CollapseState {
  collapse1: boolean;
  collapse2: boolean;
}

export interface IconDemoItems {
  id: string;
  icon: JSX.Element;
  head: string;
  text: JSX.Element;
}

//Tabs
export interface TabsList {
  id: string;
  text: JSX.Element;
}
export interface NavItems {
  title: string;
  icon: string;
}

export interface VerticalNavType {
  text?: string;
  number?: number;
}

export interface TabItems {
  image: string;
  head: string;
  text: string;
}

export interface JustifyTab {
  id: string;
  data: TabItems[];
}

export interface TabContentProp {
  tabId: string;
}

export interface TabMaterial {
  title: string;
  headers: string[];
  rows: (string | number)[][];
}

export interface MaterialItems {
  id: string;
  data: TabMaterial;
}

export interface PillNavItem {
  title: string;
  href: string;
  image?: string;
  alt?: string;
  icon?: string;
}

export interface TabImagesGroup {
  tab: string;
  alt: string;
  images: string[];
}
export interface TabContentItem {
  id: string;
  title: string;
  image: string;
  alt: string;
  paragraphs: string[];
  active?: boolean;
}

export interface AnimatedTabContent {
  id: string;
  content: JSX.Element;
}

export interface OffcanvasDirectionsProps {
  heading?: string;
  directionType?: "start" | "end" | "bottom" | "top";
  open?: boolean;
  toggle: () => void;
}

export interface TopBottomOffcanvasType {
  title: string;
  direction: string;
  color: string;
  data?: boolean;
  scrollable?: boolean;
  backdrop?: boolean;
}

// navigate_links
export interface LinkStyle {
  title?: string;
  className?: string;
}

export interface CommonLinksWrapperProps {
  data?: LinkStyle[];
  className?: string;
  title?: string;
}

//List
export interface ListItem {
  id?: string;
  class: string;
  htmlText: JSX.Element;
}

export interface HorizontalList {
  class: string;
  data: string[];
}

export interface CustomList {
  class: string;
  head: string;
  mail: string;
  image: string;
  span: string;
  subtext: string;
  follower: string;
}
export interface ListFormGroup {
  class: string;
  text: string;
  idFor?: string;
  check?: string;
}
export interface BadgeList {
  text: string;
  badgeClass: string;
  badgeText: string;
}

export interface DisableList {
  class: string;
  image: string;
  text: string;
}

export interface ScrollList {
  image: string;
  head: string;
  mail: string;
  small: string;
}
export interface CommonFooterType {
  codeText?: string;
  dataText?: string;
}

export interface DescriptionItem {
  term: string;
  description: React.ReactNode;
}

export interface TopBottomOffcanvasType {
  title: string;
  direction: "start" | "end" | "bottom" | "top" | string;
  color: string;
  data?: boolean;
  scrollable?: boolean;
  backdrop?: boolean;
}
