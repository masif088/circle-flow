import { PlaceholderItem } from "@/types/uiKits";

export const CardHeaderData = {
  PlaceholderCards: {
    title: "Placeholder Cards",
    subTitle: `In the example below, we take a typical card component and recreate it with placeholders applied to create a <code> loading card </code>and create placeholders with the <code>placeholder </code>class.`,
  },
  WidthSizing: {
    title: "Width & Sizing",
    subTitle: `<code>placeholder</code> class + grid column (e.g., col-6) sets width. Works as text replacement or modifier class.Create flexible placeholders: <code>placeholder</code> + <code>grid </code>for <code>width</code>. Replace text or modify components.`,
  },
  Animations: {
    title: "Animations",
    subTitle: `Animate placeholders with <code>placeholder-glow </code>or <code>placeholder-wave</code> to better convey the perception of something being actively loaded.`,
  },
  CustomAnimationPlaceholder: {
    title: "Custom Animation Placeholder",
    subTitle: `With the <code>wave-left-lines</code> custom animation, placeholders may be used into your unique design.`,
  },
  Colors: {
    title: "Colors",
    subTitle: `By default, the <code>placeholder </code>uses <code>currentcolor</code>. This can be overridden with a custom color or utility class.`,
  },
};

export const PlaceholderData: PlaceholderItem[] = [
  {},
  { bg: "primary" },
  { bg: "secondary" },
  { bg: "success" },
  { bg: "danger" },
  { bg: "warning" },
  { bg: "info" },
  { bg: "light" },
  { bg: "dark" },
];
