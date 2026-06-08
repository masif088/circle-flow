import { ChangeEvent, ReactNode } from "react";

// ----- Sidebar Types -----
export interface MenuItem {
  title: string;
  lanClass?: string;
  Items?: MenuItem[];
  id?: number;
  icon?: string;
  type?: string;
  active?: boolean;
  menu?: MenuItem[];
  path?: string;
  badge?: string;
  badgeName?: string;
  badgeColor?: string;
  pathSlice?: string;
  menucontent?: string;
  target?: string;
  bookmark?: boolean;
  pathName?: string;
  name?: string;
}

export interface MenuListProps {
  menu: MenuItem[] | undefined;
  setActiveMenu: (temp: MenuItem[]) => void;
  activeMenu: MenuItem[];
  level: number;
}

export interface SidebarSubMenu {
  title: string;
  url: string;
  subMenu?: SidebarSubMenu[];
}

export interface SidebarMenuItem {
  icon?: string;
  subMenu?: SidebarSubMenu[];
  title: string;
  url: string;
}

export interface SidebarSection {
  sectionTitle: string;
  menuItems: SidebarMenuItem[];
}

export interface SidebarItemType {
  id?: number;
  title?: string;
  icon?: string;
  badge?: string;
  badge2?: boolean;
  badgeName?: string;
  badgeColor?: string;
  type?: string;
  active?: boolean;
  path?: string;
  pathName?: string;
  bookmark?: boolean;
  subMenu?: SidebarChildrenType[];
  pathSlice?: string;
  target?: string;
  name?: string;
}

export interface SidebarChildrenType {
  path?: string;
  id?: number;
  icon?: string;
  active?: boolean;
  title: string;
  type: string;
  badge?: string;
  subMenu?: SidebarChildrenType[];
  bookmark?: boolean;
  pathSlice?: string;
  badgeName?: string;
  target?: string;
}

export interface SidebarMenuType {
  id?: number;
  title?: string;
  menucontent?: string;
  menuItems: SidebarItemType[];
}

// ----- Redux Layout State -----
export interface LayoutStateProps {
  isSearchBarOpen?: boolean;
  bookMarkClass: boolean;
  pinedMenu: string[];
  sideBarToggle: boolean | undefined;
  bookmarkToggle: string | undefined;
  searchClass: boolean;
  sideBarMenuList?: MenuItem[];
  flip?: boolean;
  bookmarkedLinks: MenuItem[];
  linkItemsArray?: BookmarkedItems[];
  notificationsData: NotificationArrayType[];
}

export interface BookmarkedItems {
  icon?: string;
  title: string;
  url?: string;
  id?: number;
  bookmark?: boolean;
  pathName?: string;
  name?: string;
}

// ----- Bookmarking -----
export interface bookmarkedDataType {
  icon: string;
  name?: string;
  title?: string;
  pathName: string;
  id?: number;
  bookmark?: boolean;
}

export interface BookmarkItem {
  name: string;
  pathName: string;
  icon: string;
  bookmarked: boolean;
  id: number;
}

// ----- Notifications -----
export interface NotificationArrayType {
  id: number;
  text: string;
  color: string;
}

export interface NotificationSliceType {
  notificationsData: NotificationArrayType[];
}

// ----- Searchbar Data -----
export interface SearchBarArrayType {
  name?: string;
  pathName?: string;
  icon?: ReactNode;
  bookmarked?: boolean;
  id: number;
}

export interface SidebarSliceType {
  linkItemsArray: SidebarItemType[];
  bookmarkedData: SidebarItemType[];
  searchItems: SidebarItemType[];
}

export interface MenuListType {
  menu: SidebarItemType[];
  setActiveMenu: (temp: string[]) => void;
  activeMenu: string[];
  level: number;
}

// ----- Language -----
export interface ChangeLngType {
  data: string;
  logo?: string;
  language: string;
  subtitle?: string; 
}

// ----- Utility -----
export interface SearchInputProp {
  setSearchItems?: unknown;
  handleSearch: (event: ChangeEvent<HTMLInputElement>) => void;
}

export interface SearchResultProp {
  suggestion: SidebarItemType[];
}

export interface ToggleType {
  (select: string): void;
}

export interface NavCustomizerProps {
  toggle: ToggleType;
  selected?: string;
}

export interface ConfigurationProps {
  modal: boolean;
  toggle: () => void;
}

export interface ColorsType {
  colorBackground1: string;
  colorBackground2: string;
}

// -------Breadcrumbs------
export interface BreadCrumbsProps {
  mainTitle: string;
  parent: string;
}

export interface SubHeaderProps {
  menu: MenuItem[] | undefined;
  level: number;
}

//search header
export interface SearchItems {
  icon?: string;
  title: string;
  url?: string;
  id?: number;
  bookmark?: boolean;
}

export interface SearchListProps {
  searchedArray: BookmarkedItems[];
  setSearchedWord: (key: string) => void;
  onItemClick?: () => void;
  searchedWord?: string;
}

export interface ImageProps {
  className?: string;
  src: string;
  alt?: string;
  style?: object;
  height?: number;
  id?: string;
  title?: string;
  width?: number;
  body?:boolean
}

export interface LayoutItem {
  attr: string;
  image: string;
  title: string;
  class: string;
  name: string;
}