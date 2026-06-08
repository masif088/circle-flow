import {
  BadgeButtonType,
  BadgeData,
  BadgeTagPill,
  HeadingBadge,
  SimpleBadgeButton,
  TextBadge,
  UserBadge,
} from "@/types/uiKits";
import { Activity, Award, DollarSign, GitHub, Headphones, Heart, Link2, Mail } from "react-feather";

export const CardHeaderData = {
  BadgesContextual: {
    title: "Badges Contextual Variations",
    subTitle: `Use<code> badge </code>class to make more badges.`,
  },
  BadgesOutlineContextual: {
    title: "Badges Outline Contextual Variations",
    subTitle: `Use<code> badge </code>class to make more badges.`,
  },
  PillContextual: {
    title: "Pill Contextual Variations",
    subTitle: `Use<code> rounded-pill</code>class to make badges with background (badge-*) more rounded with a larger <code>border-radius</code>.`,
  },
  PillOutline: {
    title: "Pill Outline Variations",
    subTitle: `Use<code> rounded-pill</code> class to make badges with background (badge-b-*) more rounded with a larger <code>border-radius</code>.`,
  },
  NumberBadges: {
    title: "Number of Badges",
    subTitle: `Use<code> badge</code> class to make square badges with numbers.`,
  },
  NumberPillBadges: {
    title: "Number of Pill Badges",
    subTitle: `Use<code> rounded-circle</code> class to make rounded badges with numbers.`,
  },
  BadgeTagwithIcons: {
    title: "Badge Tag with Icons",
    subTitle: `Use<code> badge </code> class to make square badges with icons.`,
  },
  RoundedPillswithIcons: {
    title: "Rounded Pills with Icons",
    subTitle: `Use<code> rounded-circle </code> class to make rounded badges with icons.`,
  },
  BadgeHeadings: {
    title: "Badge Headings",
    subTitle: `All html headings, <code>&lt;h1&gt;</code> through <code>&lt;h6&gt;</code> , are available in <code>badge </code>tags.`,
  },
  PositionedBadges: {
    title: "Positioned Badges",
    subTitle: `Use utilities to modify a <code>badge </code>and position it in the corner of a link or button..`,
  },
  ButtonBadges: {
    title: "Button Badges",
    subTitle: `<code> badge </code> can be used as part of links or buttons to provide a counter.`,
  },
  ImageBadges: {
    title: "Image Badges",
    subTitle: `Use<code> image-badges </code>class to set image sizes.`,
  },
  CloseBadges: {
    title: "Close Badges",
    subTitle: `Use<code> badge-l-*</code>classes to provide background-colors and <code>border-* </code>classes to provide border-colors.`,
  },
  ImageCloseBadges: {
    title: "Image with Close Badges",
    subTitle: `Use<code> badge-l-* </code>classes to provide background-color. and <code>vr </code>classes to partitions.`,
  },
};

export const BadgesData: BadgeTagPill[] = [
  {
    id: 1,
    color: "primary",
    text: "Primary",
  },
  {
    id: 2,
    color: "secondary",
    text: "Secondary",
  },
  {
    id: 3,
    color: "success",
    text: "Success",
  },
  {
    id: 4,
    color: "info",
    text: "Info",
  },
  {
    id: 5,
    color: "warning",
    text: "Warning",
  },
  {
    id: 6,
    color: "danger",
    text: "Danger",
  },
  {
    id: 7,
    color: "light text-dark",
    text: "Light",
  },
  {
    id: 8,
    color: "dark",
    text: "Dark",
  },
];

export const BadgeList: BadgeTagPill[] = [
  { text: "Primary", badgeClass: "badge-b-primary txt-primary" },
  { text: "Secondary", badgeClass: "badge-b-secondary txt-secondary" },
  { text: "Success", badgeClass: "badge-b-success txt-success" },
  { text: "Info", badgeClass: "badge-b-info txt-info" },
  { text: "Warning", badgeClass: "badge-b-warning txt-warning" },
  { text: "Danger", badgeClass: "badge-b-danger txt-danger" },
  { text: "Light", badgeClass: "badge-b-light txt-dark" },
  { text: "Dark", badgeClass: "badge-b-dark txt-dark" },
];

export const BadgeIconData: BadgeTagPill[] = [
  {
    id: 1,
    color: "primary",
    iconName: <DollarSign />,
  },
  {
    id: 2,
    color: "secondary",
    iconName: <Headphones />,
  },
  {
    id: 3,
    color: "success",
    iconName: <Link2 />,
  },
  {
    id: 4,
    color: "info",
    iconName: <GitHub />,
  },
  {
    id: 5,
    color: "warning",
    iconName: <Award />,
  },
  {
    id: 6,
    color: "danger",
    iconName: <Activity />,
  },
  {
    id: 7,
    color: "light text-dark",
    iconName: <Heart />,
  },
  {
    id: 8,
    color: "dark",
    iconName: <Mail />,
  },
];

export const HeadingBadgeList: HeadingBadge[] = [
  { level: 1, text: "Example heading", badgeText: "New" },
  { level: 2, text: "Example heading", badgeText: "New" },
  { level: 3, text: "Example heading", badgeText: "New" },
  { level: 4, text: "Example heading", badgeText: "New" },
  { level: 5, text: "Example heading", badgeText: "New" },
  { level: 6, text: "Example heading", badgeText: "New" },
];

export const BadgeButtons: BadgeButtonType[] = [
  {
    text: "Inbox",
    buttonColor: "primary",
    buttonClass: "position-relative",
    badgeCount: "99+",
  },
  {
    text: "Inbox",
    buttonColor: "primary",
    buttonClass: "position-relative",
    badgeCount: "99+",
  },
  {
    iconClass: "fa fa-twitter",
    buttonColor: "info",
    buttonClass: "position-relative badge-square",
    badgeCount: "8",
  },
  {
    text: "Profile",
    buttonColor: "primary",
    buttonClass: "position-relative",
    visuallyHidden: true,
  },
  {
    iconClass: "fa fa-linkedin",
    buttonColor: "info",
    buttonClass: "position-relative badge-square",
    visuallyHidden: true,
  },
  {
    iconClass: "fa fa-comments",
    buttonColor: "success",
    buttonClass: "position-relative badge-square",
    visuallyHidden: true,
  },
  {
    iconClass: "fa fa-twitter",
    buttonColor: "info",
    buttonClass: "position-relative badge-square",
    visuallyHidden: true,
  },
];

export const SimpleBadgeButtons: SimpleBadgeButton[] = [
  {
    label: "Notifications",
    badgeCount: "4",
    buttonClass: "btn-primary",
    badgeClass: "text-bg-danger ms-2",
  },
  {
    label: "Sale",
    badgeCount: "9",
    buttonClass: "button-light-primary",
    badgeClass: "text-bg-danger rounded-pill ms-2",
  },
  {
    label: "Instagram",
    badgeCount: "6",
    buttonClass: "border-dashed-primary",
    badgeClass: "text-bg-danger ms-2",
  },
  {
    label: "LinkedIn",
    badgeCount: "3",
    buttonClass: "btn-pill button-light-info txt-info",
    badgeClass: "text-bg-info rounded-pill ms-2 txt-light",
  },
];

export const BadgeDatas: BadgeData[] = [
  {
    text: "Primary",
    path: "dashboard-9/user/5.png",
    spanClass: "common-align txt-primary rounded-pill badge-l-primary border border-primary",
    imageClass: "rounded-circle me-1",
  },
  {
    text: "Secondary",
    path: "dashboard-9/user/2.png",
    spanClass: "common-align txt-secondary rounded-pill badge-l-secondary border border-secondary",
    imageClass: "rounded-circle me-1",
  },
  {
    text: "Success",
    path: "dashboard-9/user/3.png",
    spanClass: "common-align txt-success rounded-pill badge-l-success border border-success",
    imageClass: "rounded-circle me-1",
  },
  {
    text: "Danger",
    path: "dashboard-9/user/4.png",
    spanClass: "common-align txt-danger rounded-pill badge-l-danger border border-danger",
    imageClass: "rounded-circle me-1",
  },
  {
    text: "Warning",
    path: "dashboard/user/11.jpg",
    spanClass: "common-align txt-warning rounded-pill badge-l-warning border border-warning",
    imageClass: "rounded-circle me-1",
  },
  {
    text: "Info",
    path: "dashboard/user/4.jpg",
    spanClass: "common-align txt-info rounded-pill badge-l-info border border-info",
    imageClass: "rounded-circle me-1",
  },
  {
    text: "Light",
    path: "dashboard/user/10.jpg",
    spanClass: "common-align txt-light rounded-pill badge-l-light border border-light",
    imageClass: "rounded-circle me-1",
  },
  {
    text: "Dark",
    path: "dashboard/user/7.jpg",
    spanClass: "common-align txt-dark rounded-pill badge-l-dark border border-dark",
    imageClass: "rounded-circle me-1",
  },
];

export const UserBadges: UserBadge[] = [
  {
    text: "Primary",
    image: "dashboard/user/1.jpg",
    spanClass: "common-align txt-primary rounded-pill badge-l-primary border border-primary",
    imageClass: "rounded-circle me-1",
    iconStrokeClass: "stroke-primary",
  },
  {
    text: "Secondary",
    image: "dashboard/user/2.jpg",
    spanClass: "common-align txt-secondary rounded-pill badge-l-secondary border border-secondary",
    imageClass: "rounded-circle me-1",
    iconStrokeClass: "stroke-secondary",
  },
  {
    text: "Success",
    image: "dashboard/user/3.jpg",
    spanClass: "common-align txt-success rounded-pill badge-l-success border border-success",
    imageClass: "rounded-circle me-1",
    iconStrokeClass: "stroke-success",
  },
  {
    text: "Danger",
    image: "dashboard/user/5.jpg",
    spanClass: "common-align txt-danger rounded-pill badge-l-danger border border-danger",
    imageClass: "rounded-circle me-1",
    iconStrokeClass: "stroke-danger",
  },
  {
    text: "Warning",
    image: "dashboard/user/6.jpg",
    spanClass: "common-align txt-warning rounded-pill badge-l-warning border border-warning",
    imageClass: "rounded-circle me-1",
    iconStrokeClass: "stroke-warning",
  },
  {
    text: "Info",
    image: "dashboard/user/12.jpg",
    spanClass: "common-align txt-info rounded-pill badge-l-info border border-info",
    imageClass: "rounded-circle me-1",
    iconStrokeClass: "stroke-info",
  },
  {
    text: "Light",
    image: "user/3.png",
    spanClass: "common-align txt-light rounded-pill badge-l-light border border-light",
    imageClass: "rounded-circle me-1",
    iconStrokeClass: "stroke-light",
  },
  {
    text: "Dark",
    image: "user/6.jpg",
    spanClass: "common-align txt-dark rounded-pill badge-l-dark border border-dark",
    imageClass: "rounded-circle me-1",
    iconStrokeClass: "stroke-dark",
  },
];

export const TextBadges: TextBadge[] = [
  {
    text: "Primary",
    spanClass: "common-align txt-primary rounded-pill badge-l-primary border border-primary",
    iconClass: "stroke-primary",
  },
  {
    text: "Secondary",
    spanClass: "common-align txt-secondary rounded-pill badge-l-secondary border border-secondary",
    iconClass: "stroke-secondary",
  },
  {
    text: "Success",
    spanClass: "common-align txt-success rounded-pill badge-l-success border border-success",
    iconClass: "stroke-success",
  },
  {
    text: "Danger",
    spanClass: "common-align txt-danger rounded-pill badge-l-danger border border-danger",
    iconClass: "stroke-danger",
  },
  {
    text: "Warning",
    spanClass: "common-align txt-warning rounded-pill badge-l-warning border border-warning",
    iconClass: "stroke-warning",
  },
  {
    text: "Info",
    spanClass: "common-align txt-info rounded-pill badge-l-info border border-info",
    iconClass: "stroke-info",
  },
  {
    text: "Light",
    spanClass: "common-align txt-light rounded-pill badge-l-light border border-light",
    iconClass: "stroke-light",
  },
  {
    text: "Dark",
    spanClass: "common-align txt-dark rounded-pill badge-l-dark border border-dark",
    iconClass: "stroke-dark",
  },
];
