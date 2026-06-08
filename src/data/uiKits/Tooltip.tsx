import { IconTooltipItem, TooltipButtonItem, TooltipList } from "@/types/uiKits";
import { Fragment } from "react";

export const CardHeaderData = {
  BasicTooltip: {
    title: "Basic Tooltip",
    subTitle: `Use <code>data-bs-title</code> to change tooltip title and <code>data-bs-toggle</code> to add tooltip attribute.`,
  },
  ColoredTooltip: {
    title: "Colored Tooltip",
    subTitle: `Use <code>btn-*</code> to change dark background color and <code>data-bs-placement='*' </code>to tooltip positions change.`,
  },
  LightTooltips: {
    title: "Light Tooltips",
    subTitle: `Use <code>button-light-*</code> to change light background color and <code>data-bs-placement='*' </code>to tooltip positions change.`,
  },
  TooltipDirection: {
    title: "Tooltip Directions",
    subTitle: `Use<code> btn-*</code> to change dark background color and<code> data-bs-placement='*'</code>[top/right/bottom/left] to tooltip direction change`,
  },
  HtmlTooltip: {
    title: "HTML Elements with Hover Effect",
    subTitle: `Use <code>data-bs-html='true'</code> to change HTML title and <code>data-bs-title </code> to the content under the HTML tag.`,
  },
  OutlinedTooltip: {
    title: "Outlined Tooltip",
    subTitle: `Hover effect through fill dark color and <code>btn-outline-* </code>and <code>data-bs-title </code>attribute to the content under the HTML Tag.`,
  },
  DisabledTooltip: {
    title: "Disabled Tooltip",
    subTitle: `Elements with the disabled attribute aren't interactive, meaning users cannot focus, hover, or click them to trigger a tooltip (or popover).ideally made keyboard-focusable using <code>tabindex="0"</code>.`,
  },
  SVGTooltip: {
    title: "SVG's Tooltip",
    subTitle: `Use<code> bg-light-* </code> to change light background color and <code>stroke-*</code> to change SVG colors.`,
  },
  IconsTooltip: {
    title: "Icons Tooltip",
    subTitle: `Use <code>btn-outline-* </code>class to alter the outline's color, and you can position the tooltip in any swing.`,
  },
};

export const ColorTooltipData: TooltipList[] = [
  {
    class: "primary",
    text: "Primary",
  },
  {
    class: "secondary",
    text: "Secondary",
  },
  {
    class: "warning",
    text: "Warning",
  },
  {
    class: "success",
    text: "Success",
  },
  {
    class: "danger",
    text: "Danger",
  },
  {
    class: "info",
    text: "info",
  },
];

export const LightTooltipsData: TooltipList[] = [
  {
    class: "button-light-primary",
    text: "Primary",
  },
  {
    class: "button-light-secondary",
    text: "Secondary",
  },
  {
    class: "button-light-warning",
    text: "Warning",
  },
  {
    class: "button-light-success",
    text: "Success",
  },
  {
    class: "button-light-danger",
    text: "Danger",
  },
  {
    class: "button-light-info",
    text: "info",
  },
];

export const TooltipPosition: TooltipList[] = [
  {
    class: "primary",
    position: "top",
  },
  {
    class: "secondary",
    position: "right",
  },
  {
    class: "success",
    position: "bottom",
  },
  {
    class: "warning",
    position: "left",
  },
];

export const HtmlTooltipData: TooltipList[] = [
  {
    class: "primary",
    text: "Notifications",
    tooltip: (
      <Fragment>
        <em>Thank</em> <u>you</u>
      </Fragment>
    ),
  },
  {
    class: "warning",
    text: "Alert",
    tooltip: (
      <Fragment>
        <b>Thank</b> <em>you</em>
      </Fragment>
    ),
  },
  {
    class: "danger",
    text: "It's Danger",
    tooltip: (
      <Fragment>
        <em>Thank</em> <u>you</u>
      </Fragment>
    ),
  },
  {
    class: "info",
    text: "Coming soon",
    tooltip: (
      <Fragment>
        <b>Thank</b> <em>you</em>
      </Fragment>
    ),
  },
];

export const FlippedTooltipData: TooltipList[] = [
  {
    class: "primary",
    text: "Tooltip Primary",
  },
  {
    class: "secondary",
    text: "Tooltip Secondary",
  },
  {
    class: "success",
    text: "Tooltip Success",
  },
  {
    class: "info",
    text: "Tooltip Info",
  },
];

export const IconTooltipData: IconTooltipItem[] = [
  {
    bgColor: "bg-light-info",
    strokeColor: "stroke-info",
    tooltipTitle: "Notification",
    iconId: "email-box",
  },
  {
    bgColor: "bg-light-danger",
    strokeColor: "stroke-danger",
    tooltipTitle: "Like",
    iconId: "stroke-bookmark",
  },
  {
    bgColor: "bg-light-dark",
    strokeColor: "stroke-dark",
    tooltipTitle: "Comment",
    iconId: "stroke-msg",
  },
  {
    bgColor: "bg-light-primary",
    strokeColor: "stroke-primary",
    tooltipTitle: "Share",
    iconId: "stroke-button",
  },
];

export const TooltipButtonData: TooltipButtonItem[] = [
  {
    btnClass: "btn-outline-primary",
    tooltipTitle: "Notification",
    iconClass: "icofont icofont-envelope",
  },
  {
    btnClass: "btn-outline-danger",
    tooltipTitle: "Message",
    iconClass: "icofont icofont-ui-text-loading",
  },
  {
    btnClass: "btn-outline-dark",
    tooltipTitle: "Send",
    iconClass: "icofont icofont-location-arrow",
  },
  {
    btnClass: "btn-outline-danger",
    tooltipTitle: "Like",
    iconClass: "icofont icofont-heart-alt",
  },
];
