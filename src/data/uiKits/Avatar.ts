import { AvatarImage } from "@/types/uiKits";

export const CardHeaderItems = {
  AvatarSizes: {
    title: "Sizes",
    subTitle: `Use size of avatar like <code>img-* (70/80/90/100)</code> class.`,
  },
  StatusIndicator: {
    title: "Status Indicator",
    subTitle: `Use status of avatar like<code> status-* (online/offline/dnd)</code>`,
  },
  Shapes: {
    title: "Shapes",
    subTitle: `Use shapes of avatar like<code> b-r-* (8/30/35/25)</code>`,
  },
  Ratio: {
    title: "Ratios",
    subTitle: `Use shape to avatar using <code>ratio</code> and <code> img-* (50/70/80/90/100)</code> class.`,
  },
  Grouping: {
    title: "Grouping",
    subTitle: `Use group of avatars like <code>img-* (40/50/60/80/100) </code>and <code>b-r-* (8/30/35)</code>.`,
  },
  BadgeIndicator: {
    title: "Badge-Indicator",
    subTitle: `Use<code> badge </code>class with avatar to indicate and provide indication.`,
  },
  InitialLetterAvatar: {
    title: "Initial Letter Avatar",
    subTitle: `Use initial letter as a avatar`,
  },
  AnimatedAvatar: {
    title: "Animated Avatar",
    subTitle: `Use<code> animation-ping </code>class with avatar to indicate <code>active/offline/dnd</code> status.`,
  },
};

export const AvatarImagesItems: AvatarImage[] = [
  {
    className: "img-100 rounded-circle",
    path: "avtar/3.jpg",
    size: 100,
  },
  {
    className: "img-90 rounded-circle",
    path: "avtar/4.jpg",
    size: 90,
  },
  {
    className: "img-80 rounded-circle",
    path: "avtar/7.jpg",
    size: 80,
  },
  {
    className: "img-70 rounded-circle",
    path: "avtar/11.jpg",
    size: 70,
  },
];

export const StatusIndicatorItems: AvatarImage[] = [
  {
    className: "img-100 rounded-circle",
    path: "user/1.jpg",
    size: 100,
    statusClass: "bg-success",
  },
  {
    className: "img-90 rounded-circle",
    path: "avtar/16.jpg",
    size: 90,
    statusClass: "bg-warning",
  },
  {
    className: "img-80 rounded-circle",
    path: "user/3.png",
    size: 80,
    statusClass: "bg-danger",
  },
  {
    className: "img-70 rounded-circle",
    path: "user/6.jpg",
    size: 70,
    statusClass: "bg-success",
  },
];

export const AvatarShapeItems: AvatarImage[] = [
  {
    className: "img-100 b-r-8",
    path: "user/14.png",
    size: 100,
  },
  {
    className: "img-90 b-r-30",
    path: "dashboard-11/user/12.jpg",
    size: 90,
  },
  {
    className: "img-80 b-r-35",
    path: "user/2.png",
    size: 80,
  },
  {
    className: "img-70 rounded-circle",
    path: "user/12.png",
    size: 70,
  },
];

export const AvatarRatioItems: AvatarImage[] = [
  {
    className: "b-r-8 img-100",
    path: "dashboard-11/user/2.jpg",
    size: 100,
  },
  {
    className: "b-r-8 img-90",
    path: "dashboard-11/user/4.jpg",
    size: 90,
  },
  {
    className: "b-r-8 img-80",
    path: "dashboard-11/user/7.jpg",
    size: 80,
  },
  {
    className: "b-r-8 img-70",
    path: "dashboard-11/user/9.jpg",
    size: 70,
  },
  {
    className: "b-r-8 img-50",
    path: "dashboard-11/user/10.jpg",
    size: 50,
  },
];

export const AvatarGroupsItems: AvatarImage[][] = [
  [
    {
      className: "img-100 b-r-8",
      path: "dashboard-11/user/11.jpg",
      size: 100,
    },
    {
      className: "img-80 b-r-30",
      path: "dashboard-11/user/8.jpg",
      size: 80,
    },
    {
      className: "img-50 b-r-35",
      path: "dashboard-11/user/5.jpg",
      size: 50,
    },
  ],
  [
    {
      className: "img-60 rounded-circle",
      path: "dashboard-11/user/8.jpg",
      size: 60,
    },
    {
      className: "b-r-8 img-80",
      path: "dashboard-11/user/11.jpg",
      size: 80,
    },
    {
      className: "img-60 rounded-circle",
      path: "dashboard-11/user/5.jpg",
      size: 60,
    },
  ],
  [
    {
      className: "img-40 rounded-circle",
      path: "dashboard-11/user/8.jpg",
      size: 40,
    },
    {
      className: "img-40 rounded-circle",
      path: "dashboard-11/user/5.jpg",
      size: 40,
    },
    {
      className: "img-40 rounded-circle",
      path: "dashboard-11/user/11.jpg",
      size: 40,
    },
  ],
];

export const AvatarBadgeItems: AvatarImage[] = [
  {
    className: "img-100 rounded-circle",
    path: "dashboard-9/user/1.png",
    size: 100,
    badgeText: "A",
    color: "success",
    badgeClass: "top-0 start-0",
  },
  {
    className: "img-90 rounded-circle",
    path: "dashboard-9/user/2.png",
    size: 90,
    badgeText: "C",
    color: "warning",
    badgeClass: "bottom-0 end-0",
  },
  {
    className: "img-80 rounded-circle",
    path: "dashboard-9/user/3.png",
    size: 80,
    badgeText: "D",
    color: "danger",
    badgeClass: "top-0 end-0",
  },
  {
    className: "img-70 rounded-circle",
    path: "dashboard-9/user/4.png",
    size: 70,
    badgeText: "B",
    color: "success",
    badgeClass: "bottom-0 start-0",
  },
];

export const HighlightLetterItems: AvatarImage[] = [
  {
    className: "txt-primary bg-light-primary",
    text: "P",
  },
  {
    className: "txt-secondary bg-light-secondary",
    text: "I",
  },
  {
    className: "txt-success bg-light-success",
    text: "X",
  },
  {
    className: "txt-danger bg-light-danger",
    text: "E",
  },
  {
    className: "txt-info bg-light-info",
    text: "L",
  },
];

export const AvatarPingStatusItems: AvatarImage[] = [
  {
    className: "img-100 rounded-circle",
    path: "user/7.jpg",
    size: 100,
    statusClass: "bg-success",
  },
  {
    className: "img-90 rounded-circle",
    path: "user/3.jpg",
    size: 90,
    statusClass: "bg-warning",
  },
  {
    className: "img-80 rounded-circle",
    path: "user/2.jpg",
    size: 80,
    statusClass: "bg-danger",
  },
  {
    className: "img-70 rounded-circle",
    path: "user/11.png",
    size: 70,
    statusClass: "bg-success",
  },
];
