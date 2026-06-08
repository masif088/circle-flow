import { Bell, Disc } from "react-feather";

export const CardHeaderData = {
  MessageToasts: {
    title: "Message Toasts",
    subTitle: `Use<code> position-fixed</code>  class to <code> [top/end/start/bottom]</code> toasts.`,
  },
  LiveToast: {
    title: "Live Toast",
    subTitle: `Use <code>hide </code>class to hide toast and <code>show </code>class to visible toast and given directions.<code>[top-0/bottom-0/start-0/end-0]</code>`,
  },
  ColorsScheme: {
    title: "Colors Schemes",
    subTitle: `Use <code>hide </code>class to hide toast and <code>show </code>class to visible toast.`,
  },
  StackingToasts: {
    title: "Stacking Toasts",
    subTitle: `You can stack toasts by wrapping them in a toast container, which will vertically add some spacing.<code>[toast-*]</code> to change icons colors.`,
  },
  TranslucentToasts: {
    title: "Translucent Toasts",
    subTitle: `Use<code> hide </code>class to hide toast and <code>show </code>class to visible toast and given directions.<code>[toast-*]</code> to change icons colors..`,
  },
  DefaultToast: {
    title: "Default Toasts",
    subTitle: `Use<code> hide </code>class to hide toast and <code>show </code>class to visible toast.`,
  },
  UniqueToast: {
    title: "Unique Toasts",
    subTitle: `Use <code>hide </code>class to hide toast and <code>show </code>class to visible toast.`,
  },
  ToastPlacement: {
    title: "Toast Placement",
    subTitle: `Use <code>hide </code>class to hide toast and <code>show </code>class to visible toast and<code> form-select</code> to select any positions.`,
  },
};

export const StackingToastsData = [
  {
    id: 2,
    icon: <Bell className="toast-icons toast-warning" />,
    strongText: "Roxo theme",
    smallText: "2 sec ago",
    bodyText: "Hello, I'm a UX-designer.",
  },
  {
    id: 3,
    icon: <Bell className="toast-icons toast-danger" />,
    strongText: "Zeta theme",
    smallText: "6 min ago",
    bodyText: "Hello, I'm a Software developer.",
  },
  {
    id: 4,
    icon: <Bell className="toast-icons toast-success" />,
    strongText: "Voxo theme",
    smallText: "3 sec ago",
    bodyText: "Hello, I'm a professional web-designer.",
  },
];

export const TranslucentToastsData = [
  {
    id: 2,
    icon: <Disc className="toast-icons toast-dark" />,
    strongText: "Koho theme",
    smallClass: "txt-muted",
    smallText: "1 sec ago",
    bodyText: "Hello, I'm a full-stack developer.",
  },
  {
    id: 3,
    icon: <Disc className="toast-icons toast-secondary" />,
    strongText: "Fastkart theme",
    smallClass: "txt-danger",
    smallText: "just now",
    bodyText: "Hello, I'm a UX-designer.",
  },
  {
    id: 4,
    icon: <Disc className="toast-icons toast-success" />,
    strongText: "Oslo theme",
    smallClass: "txt-muted",
    smallText: "44 min ago",
    bodyText: "Hello, I'm a penetration-tester.",
  },
];

export const ToastPlacementOptions = [
  { value: "", label: "Select a position..." },
  { value: "top-0 start-0", label: "Top left" },
  { value: "top-0 start-50 translate-middle-x", label: "Top center" },
  { value: "top-0 end-0", label: "Top right" },
  { value: "top-50 start-0 translate-middle-y", label: "Middle left" },
  { value: "top-50 start-50 translate-middle", label: "Middle center" },
  { value: "top-50 end-0 translate-middle-y", label: "Middle right" },
  { value: "bottom-0 start-0", label: "Bottom left" },
  { value: "bottom-0 start-50 translate-middle-x", label: "Bottom center" },
  { value: "bottom-0 end-0", label: "Bottom right" },
];
