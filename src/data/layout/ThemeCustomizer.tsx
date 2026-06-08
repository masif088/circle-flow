import { LayoutItem } from "@/types/layout";

export const LayoutTypeList = [
  { type: "ltr", label: "LTR" },
  { type: "rtl", label: "RTL" },
  { type: "box-layout", label: "Box" },
];

export const LightColorOptions = [
  { name: "color-1", primary: "#7366ff", secondary: "#838383" },
  { name: "color-2", primary: "#4831D4", secondary: "#ea2087" },
  { name: "color-3", primary: "#d64dcf", secondary: "#8e24aa" },
  { name: "color-4", primary: "#4c2fbf", secondary: "#2e9de4" },
  { name: "color-5", primary: "#7c4dff", secondary: "#7b1fa2" },
  { name: "color-6", primary: "#3949ab", secondary: "#4fc3f7" },
];

export const DarkColorOptions = [
  { name: "color-1", primary: "#7366ff", secondary: "#1ea6ec" },
  { name: "color-2", primary: "#4831D4", secondary: "#ea2087" },
  { name: "color-3", primary: "#d64dcf", secondary: "#8e24aa" },
  { name: "color-4", primary: "#4c2fbf", secondary: "#2e9de4" },
  { name: "color-5", primary: "#7c4dff", secondary: "#7b1fa2" },
  { name: "color-6", primary: "#3949ab", secondary: "#4fc3f7" },
];

export const MixLayoutList = [
  {
    value: "light-only",
    headerClass: "bg-light",
    sidebarClass: "bg-light",
    bodyClass: "bg-light",
    label: "Light",
  },
  {
    value: "dark-sidebar",
    headerClass: "bg-light",
    sidebarClass: "bg-dark",
    bodyClass: "bg-light",
    label: "Sidebar",
  },
  {
    value: "dark-only",
    headerClass: "bg-dark",
    sidebarClass: "bg-dark",
    bodyClass: "bg-dark",
    label: "Dark",
  },
  {
    value: "auto-layout",
    headerClass: "bg-light",
    sidebarClass: "bg-dark",
    bodyClass: "bg-light",
    label: "Auto",
  },
];

export const LayoutList: LayoutItem[] = [
  { attr: "compact-sidebar", image: "dubai.jpg", title: "Dubai", class: "compact-wrapper", name: "dubai" },
  { attr: "material-layout", image: "los-angle.png", title: "Los Angeles", class: "horizontal-wrapper material-type", name: "losangeles" },
  { attr: "dark-sidebar", image: "paris.jpg", title: "Paris", class: "compact-wrapper dark-sidebar", name: "paris" },
  { attr: "compact-wrap", image: "tokyo.jpg", title: "Tokyo", class: "compact-sidebar", name: "tokyo" },
  { attr: "compact-small", image: "moscow.jpg", title: "Moscow", class: "compact-sidebar compact-small", name: "moscow" },
  { attr: "enterprice-type", image: "singapore.jpg", title: "Singapore", class: "horizontal-wrapper enterprice-type", name: "singapore" },
  { attr: "box-layout", image: "newyork.png", title: "New York", class: "compact-wrapper box-layout", name: "newyork" },
  { attr: "advance-type", image: "singapore.jpg", title: "Barcelona", class: "horizontal-wrapper enterprice-type advance-layout", name: "barcelona" },
  { attr: "color-sidebar", image: "paris.jpg", title: "Madrid", class: "compact-wrapper color-sidebar", name: "madrid" },
  { attr: "material-icon", image: "rome.jpg", title: "Rome", class: "compact-sidebar compact-small material-icon", name: "rome" },
  { attr: "modern-layout", image: "dubai.jpg", title: "Seoul", class: "compact-wrapper modern-type", name: "seoul" },
  { attr: "default-body", image: "landon.png", title: "London", class: "only-body", name: "london" },
];
