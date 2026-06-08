import { LinkStyle } from "@/types/uiKits";

export const CardHeaderData = {
  LinkUtilities: {
    title: "Link Utilities",
    subTitle: `Colored links can also be modified by our <code>link utilities</code>.`,
  },
  LinkUnderlines: {
    title: "Link Underlines",
    subTitle: `Use <code>link-underline-* </code>classes to link underlines. Change the underline's color independent of the link text color.`,
  },
  BorderOpacity: {
    title: "Border Opacity",
    subTitle: `Use <code>border-opacity-* (10,25,50,75)</code> class to border opacity links.`,
  },
  BackgroundColorOpacity: {
    title: "Background Color Opacity",
    subTitle: `Use <code>bg-opacity-* (10,25,50,75)</code> class to background opacity links.`,
  },
  CommonLinks: {
    title: "Common Links",
    subTitle: `Link utilities are used to stylize your anchors to adjust their link opacity <code> (link-opacity-*), </code>hovered link Opacity <code>(link-opacity-*-hover), </code>underline opacity <code>(link-underline-opacity-*), </code>underline offset <code>(link-offset-*), </code>and more.`,
  },
};

export const LinkStyles: LinkStyle[] = [
  { title: "Link primary", className: "link-primary" },
  { title: "Link secondary", className: "link-secondary" },
  { title: "Link success", className: "link-success" },
  { title: "Link danger", className: "link-danger" },
  { title: "Link warning", className: "link-warning" },
  { title: "Link info", className: "link-info" },
  { title: "Link light", className: "link-light" },
  { title: "Link dark", className: "link-dark" },
  { title: "Link emphasis", className: "link-body-emphasis" },
];

export const UnderlineLinks: LinkStyle[] = [
  { title: "Primary underline", className: "link-underline-primary" },
  { title: "Secondary underline", className: "link-underline-secondary" },
  { title: "Success underline", className: "link-underline-success" },
  { title: "Danger underline", className: "link-underline-danger" },
  { title: "Warning underline", className: "link-underline-warning" },
  { title: "Info underline", className: "link-underline-info" },
  { title: "Light underline", className: "link-underline-light" },
  { title: "Dark underline", className: "link-underline-dark" },
];

export const BorderLinks: LinkStyle[] = [
  { title: "This is default primary border", className: "border p-2 mb-xl-3 mb-2 border-primary" },
  { title: "This is 75% opacity primary border", className: "border p-2 mb-xl-3 mb-2 border-opacity-75" },
  { title: "This is 50% opacity primary border", className: "border p-2 mb-xl-3 mb-2 border-opacity-50" },
  { title: "This is 25% opacity primary border", className: "border p-2 mb-xl-3 mb-2 border-opacity-25" },
  { title: "This is 10% opacity primary border", className: "border p-2 border-opacity-10" },
];

export const BgLinks: LinkStyle[] = [
  { title: "This is default success background", className: "bg-primary p-2 mb-3 text-white" },
  { title: "This is 75% opacity success background", className: "p-2 mb-3 text-white bg-opacity-75" },
  { title: "This is 50% opacity success background", className: "p-2 mb-3 text-dark bg-opacity-50" },
  { title: "This is 25% opacity success background", className: "p-2 mb-3 text-dark bg-opacity-25" },
  { title: "This is 10% opacity success background", className: "p-2 mb-3 text-dark bg-opacity-10" },
];

export const LinkOpacityItems: LinkStyle[] = [
  { title: "Link opacity 10", className: "link-opacity-10" },
  { title: "Link opacity 25", className: "link-opacity-25" },
  { title: "Link opacity 50", className: "link-opacity-50" },
  { title: "Link opacity 75", className: "link-opacity-75" },
  { title: "Link opacity 100", className: "link-opacity-100" },
];

export const LinkHoverOpacityItems: LinkStyle[] = [
  { title: "Link hover opacity 10", className: "link-opacity-10-hover" },
  { title: "Link hover opacity 25", className: "link-opacity-25-hover" },
  { title: "Link hover opacity 50", className: "link-opacity-50-hover" },
  { title: "Link hover opacity 75", className: "link-opacity-75-hover" },
  { title: "Link hover opacity 100", className: "link-opacity-100-hover" },
];

export const UnderlineOpacityLinks: LinkStyle[] = [
  { title: "Underline opacity 0", className: "link-offset-2 link-underline link-underline-opacity-0" },
  { title: "Underline opacity 10", className: "link-offset-2 link-underline link-underline-opacity-10" },
  { title: "Underline opacity 25", className: "link-offset-2 link-underline link-underline-opacity-25" },
  { title: "Underline opacity 50", className: "link-offset-2 link-underline link-underline-opacity-50" },
  { title: "Underline opacity 75", className: "link-offset-2 link-underline link-underline-opacity-75" },
  { title: "Underline opacity 100", className: "link-offset-2 link-underline link-underline-opacity-100" },
];

export const LinkOffsetData: LinkStyle[] = [
  { title: "Default link" },
  { title: "Offset 1 link", className: "link-offset-1" },
  { title: "Offset 2 link", className: "link-offset-2" },
  { title: "Offset 3 link", className: "link-offset-3" },
];
