import { AdditionalAlert, AlertColors, AlertItem } from "@/types/uiKits";
import {
  AlertCircle,
  AlertOctagon,
  AlertTriangle,
  BarChart2,
  CheckSquare,
  Clock,
  HelpCircle,
  Layers,
  Loader,
  Octagon,
  ThumbsUp,
} from "react-feather";

export const CardHeaderData = {
  LinkColorinDarkTheme: {
    title: "Link Color in Dark Theme",
    subTitle: `To create an alert, use<code> alert-*</code> class.`,
  },
  LinkColorinLightTheme: {
    title: "Link Color in Light Theme",
    subTitle: `To create an light alert, use<code> alert-light-*</code> class.`,
  },
  OutlineDarkLightAlerts: {
    title: "Outline Dark and Light Alerts",
    subTitle: `Use<code> border-* </code>utility class to provide matching border and border-width within any alert<code> [solid/double/inset/outset]</code>.`,
  },
  AlertWithIcons: {
    title: "Alerts with Icons and Text Actions",
    subTitle: `Use <code>border-*</code> class to add dismiss text instead of icon.`,
  },
  LiveAlert: {
    title: "Live Alert",
    subTitle: `Click the button below to show an alert (hidden with inline styles to start), then dismiss (and destroy) it with the built-in close button`,
  },
  DismissingLightAlert: {
    title: "Dismissing Light Alert",
    subTitle: `Use <code>alert-light-*</code> class can be used to generate a light alerts and<code> alert-dismissible</code> utility class to remove the alerts.`,
  },
  DismissingDarkAlert: {
    title: "Dismissing Dark Alert",
    subTitle: `Use <code>alert-*</code> class can be used to generate a dark alerts and<code> alert-dismissible</code> utility class to remove the alerts.`,
  },
  LeftBorderAlert: {
    title: "Left Border Alert",
    subTitle: `Use <code>border-left-*</code> class to add left border to alert.`,
  },
  CustomAlertPopup: {
    title: "Custom Alert Popup",
    subTitle: `Use<code> alert </code>class can be used to generate a custom alert.`,
  },
  IconswithAlerts: {
    title: "Icons with Alerts",
    subTitle: `Use<code> alert  alert-* </code>classes to add SVG icons to the alerts.`,
  },
  AdditionalAlert: {
    title: "Additional Contents",
    subTitle: `Use<code> alert </code> utility class to provide additional content within any alerts.`,
  },
};

export const AlertColorData: AlertColors[] = [
  {
    data: [
      {
        text: "Primary Alert",
        class: "primary dark",
        textClass: "light",
        alertText: "alert-primary",
        icons: <BarChart2 className="stroke-primary" />,
      },
      {
        text: "Secondary Alert",
        class: "secondary dark",
        textClass: "light",
        alertText: "alert-secondary",
        icons: <Layers className="stroke-secondary" />,
      },
      {
        text: "Success Alert",
        class: "success dark",
        textClass: "light",
        alertText: "alert-success",
        icons: <AlertTriangle className="stroke-success" />,
      },
      {
        text: "Info Alert",
        textClass: "light",
        class: "info dark",
        alertText: "alert-info",
        icons: <CheckSquare className="stroke-info" />,
      },
    ],
  },
  {
    data: [
      {
        text: "Warning Alert",
        class: "warning dark",
        textClass: "light",
        alertText: "alert-warning",
        icons: <AlertCircle className="stroke-warning" />,
      },
      {
        text: "Danger Alert",
        class: "danger dark",
        alertText: "alert-danger",
        icons: <Octagon className="stroke-danger" />,
        textClass: "light",
      },
      {
        text: "Light Alert",
        textClass: "dark",
        class: "light dark",
        alertText: "alert-light",
        icons: <ThumbsUp className="stroke-dark" />,
      },
      {
        text: "Dark Alert",
        textClass: "light",
        class: "dark dark",
        alertText: "alert-dark",
        icons: <Loader className="stroke-dark" />,
      },
    ],
  },
];

export const AlertLightColorData: AlertColors[] = [
  {
    data: [
      {
        text: "Primary Light Alert",
        class: "light-primary",
        textClass: "primary",
        alertText: "alert-light-primary",
      },
      {
        text: "Secondary Light Alert",
        class: "light-secondary",
        textClass: "secondary",
        alertText: "alert-light-secondary",
      },
      {
        text: "Success Light Alert",
        class: "light-success",
        textClass: "success",
        alertText: "alert-light-success",
      },
      {
        text: "Info Light Alert",
        class: "light-info",
        textClass: "info",
        alertText: "alert-light-info",
      },
    ],
  },
  {
    data: [
      {
        text: "Warning Light Alert",
        class: "light-warning",
        textClass: "warning",
        alertText: "alert-light-warning",
      },
      {
        text: "Danger Light Alert",
        class: "light-danger",
        textClass: "danger",
        alertText: "alert-light-danger",
      },
      {
        text: "White Light Alert",
        class: "light-light",
        textClass: "dark",
        alertText: "alert-light-light",
      },
      {
        text: "Dark Light Alert",
        class: "light-dark",
        textClass: "dark",
        alertText: "alert-light-dark",
      },
    ],
  },
];

export const AlertDataLight: AlertItem[] = [
  {
    icon: <Clock />,
    color: "primary",
    messageParts: "border-primary",
    open: true,
  },
  {
    icon: <ThumbsUp />,
    color: "success",
    customClasses: "outline-2x alert-icons",
    messageParts: "border-success",
    open: true,
  },
];

export const AlertDataDark: AlertItem[] = [
  {
    icon: <AlertTriangle />,
    color: "warning",
    customClasses: "double-border alert-icons",
    messageParts: "double-border",
    open: true,
  },
  {
    icon: <AlertOctagon />,
    color: "danger",
    customClasses: "inset-border border-danger outline-2x alert-icons",
    messageParts: "inset-border",
    open: true,
  },
];

export const AlertData = [
  {
    id: 1,
    icon: <HelpCircle />,
    color: "bg-dark",
    message: "Dark Alert: border-left-wrapper",
    borderClass: "border-left-dark",
  },
  {
    id: 2,
    icon: <AlertOctagon />,
    color: "bg-secondary",
    message: "Secondary Alert: border-left-secondary",
    borderClass: "border-left-secondary",
  },
  {
    id: 3,
    icon: <CheckSquare />,
    color: "bg-success",
    message: "Success Alert: border-left-success",
    borderClass: "border-left-success",
  },
];

export const AlertDataWithStrokeLight = [
  {
    icon: <BarChart2 className={`stroke-primary`} />,
    color: "primary",
  },
  {
    icon: <Layers className={`stroke-secondary`} />,
    color: "secondary",
  },
  {
    icon: <AlertTriangle className={`stroke-warning`} />,
    color: "warning",
  },
  {
    icon: <CheckSquare className={`stroke-success`} />,
    color: "success",
  },
];

export const AlertDataWithStrokeDark = [
  {
    icon: <AlertCircle className={`stroke-danger`} />,
    color: "danger",
    textColor: "white",
  },
  {
    icon: <Octagon className={`stroke-info`} />,
    color: "info",
    textColor: "white",
  },
  {
    icon: <ThumbsUp className={`stroke-dark`} />,
    color: "light",
    textColor: "dark",
  },
  {
    icon: <Loader className={`stroke-dark`} />,
    color: "dark",
    textColor: "white",
  },
];

export const AdditionalAlertData: AdditionalAlert[] = [
  {
    class: "primary",
    head: "Please! Check your notifications",
    text: "Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an alert works with this kind of content.",
    subtext: "Whenever you need to, be sure to use margin utilities to keep things nice and tidy.",
  },
  {
    class: "secondary",
    head: "Something went wrong! Please, chrome update.",
    text: "Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an alert works with this kind of content.",
    subtext: "Whenever you need to, be sure to use margin utilities to keep things nice and tidy.",
  },
  {
    class: "success",
    head: "Please! Hidden cameras were not installed.",
    text: "Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an alert works with this kind of content.",
    subtext: "Whenever you need to, be sure to use margin utilities to keep things nice and tidy.",
  },
];
