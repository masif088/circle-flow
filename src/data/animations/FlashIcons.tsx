import { GitHub, Gitlab, Heart, Instagram, ThumbsUp, Twitter, Youtube } from "react-feather";
import { IconCategory } from "@/types/animations";

export const PulseAnimationTitle = {
  title: "Pulse Animations",
  subTitle: "You can use the <code>main-animate</code> and <code>pulse-wrapper</code> classes for the pulse animation.",
};

export const PulseDoubleBorderAnimationTitle = {
  title: "Pulse Double Border Animations",
  subTitle:
    "You can use the <code>main-animate , border-pulse-wrapper ,</code> and <code>pulse-wrapper</code>classNamees for the double border pulse animation.",
};

export const PulseRhombusAnimationTitle = {
  title: "Pulse Rhombus Animations",
  subTitle:
    "You can use the <code>main-animate , pulse-rhombus</code> and <code>pulse-wrapper</code> classNamees for the clippath shaped pulse animation.",
};

export const PulseColoredAnimationTitle = {
  title: "Pulse Colored Animations",
  subTitle:
    "You can use the <code>main-animate , pulse-rabbet ,</code> and <code>pulse-wrapper</code> classNamees for the colored SVG pulse animation.",
};

export const HeartBeatAnimationTitle = {
  title: "Heart-beat Animations",
  subTitle:
    "You can use the <code>main-animate</code> and <code>heartbeat-wrapper</code> classNamees for the colored SVG pulse animation.",
};

export const IconCategories: IconCategory[] = [
  {
    title: "Stroke Icons",
    key:"stroke",
    svgIcon: [
      "stroke-calendar",
      "stroke-ui-kits",
      "stroke-bookmark",
      "stroke-to-do",
      "stroke-table",
      "stroke-animation",
    ],
  },
  {
    title: "Fill Icons",
    svgIcon: ["fill-calendar", "fill-ui-kits", "fill-bookmark", "fill-to-do", "fill-table", "fill-animation"],
  },
  {
    title: "Feather Icons",
    featherIcon: [
      <Gitlab key="gitlab" />,
      <Twitter key="twitter" />,
      <Youtube key="youtube" />,
      <ThumbsUp key="thumbs-up" />,
      <Instagram key="instagram" />,
      <GitHub key="github" />,
    ],
  },
  {
    title: "Ico Icons",
    icofontIcon: ["hotel-boy-alt", "boy", "girl", "business-man", "man-in-glasses", "business-man-alt-1"],
  },
  {
    title: "Fontawesome Icons",
    fontawesomeIcon: ["sun", "linux", "stack-overflow", "windows", "reddit-alien", "dropbox"],
  },
];

export const ColoredIconCategories: IconCategory[] = [
  {
    title: "Stroke Icons",
    key:"stroke",
    svgIcon: [
      "stroke-calendar",
      "stroke-ui-kits",
      "stroke-bookmark",
      "stroke-to-do",
      "stroke-table",
      "stroke-animation",
    ],
    color: "primary",
  },
  {
    title: "Fill Icons",
    svgIcon: ["fill-calendar", "fill-ui-kits", "fill-bookmark", "fill-to-do", "fill-table", "fill-animation"],
    color: "secondary",
  },
  {
    title: "Feather Icons",
    featherIcon: [
      <Gitlab key="gitlab" />,
      <Twitter key="twitter" />,
      <Youtube key="youtube" />,
      <ThumbsUp key="thumbs-up" />,
      <Instagram key="instagram" />,
      <GitHub key="github" />,
    ],
    color: "success",
  },
  {
    title: "Ico Icons",
    icofontIcon: ["hotel-boy-alt", "boy", "girl", "business-man", "man-in-glasses", "business-man-alt-1"],
    color: "warning",
  },
  {
    title: "Fontawesome Icons",
    fontawesomeIcon: ["sun", "linux", "stack-overflow", "windows", "reddit-alien", "dropbox"],
    color: "info",
  },
];

export const HeartIcons = [
  { id: 1, element: <i className="icon-heart-broken"></i> },
  { id: 2, element: <Heart /> },
  { id: 3, element: <i className="fa fa-heart"></i> },
  { id: 4, element: <i className="icofont icofont-heart-beat"></i> },
  { id: 5, element: <i className="icon-heart"></i> },
];
