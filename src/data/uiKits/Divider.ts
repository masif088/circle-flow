import { DividerData, VerticalDividerItem } from "@/types/uiKits";

export const CardHeaderItems = {
  HorizontalSolidDivider: {
    title: "Horizontal Solid Divider",
    subTitle: `Use <code>divider-body-1</code> class for linear divider.`,
  },
  HorizontalDashedDivider: {
    title: "Horizontal Dashed Divider",
    subTitle: `Use <code>divider-body-2</code> class for dashed divider.`,
  },
  HorizontalDottedDivider: {
    title: "Horizontal Dotted Divider",
    subTitle: `Use <code>divider-body-3</code> class for dotted divider.`,
  },
  VerticalDashedDivider: {
    title: "Vertical Dashed Divider",
    subTitle: `Use <code>vertical-divider</code> and<code> vertical-line</code> class for dashed divider.`,
  },
  VerticalDottedDivider: {
    title: "Vertical Dotted Divider",
    subTitle: `Use <code>dotted-divider</code> and<code> vertical-line</code> class for dotted divider.`,
  },
  VerticalDoubleDivider: {
    title: "Vertical Double Divider",
    subTitle: `Use <code>double-divider</code> and<code> vertical-line</code> class for double divider.`,
  },
  AnimatedColorDivider: {
    title: "Animated Color Divider",
    subTitle: `Use <code>animated-line</code> and <code>animated-divider </code> classes to create a linear animated divider.`,
  },
  HorizontalEditableDivider: {
    title: "Horizontal Editable Divider",
    subTitle: `Use<code> horizontal-variation</code> and <code>double-line-*</code> classes to create a thickness divider.`,
  },
  SimpleHorizontalDivider: {
    title: "Simple Horizontal Divider",
    subTitle: `Use <code>divider-h-line</code> class for horizontal divider.`,
  },
  SimpleVerticalDivider: {
    title: "Simple Vertical Divider",
    subTitle: `Use <code>vr</code> class for vertical divider.`,
  },
};

export const DividerItems: DividerData[] = [
  {
    wrapperClass: "divider-body divider-body-1 divider-primary",
    innerClass: "divider-p-primary",
    iconClass: "fa fa-modx me-2 txt-primary f-20",
    text: "Primary",
    textClass: "txt-primary",
  },
  {
    wrapperClass: "divider-body divider-body-1 divider-secondary",
    innerClass: "divider-p-secondary",
    iconClass: "fa fa-recycle me-2 txt-secondary f-20",
    text: "Secondary",
    textClass: "txt-secondary",
  },
  {
    wrapperClass: "divider-body divider-body-1 divider-success",
    innerClass: "divider-p-success",
    iconClass: "fa fa-leaf me-2 txt-success f-20",
    text: "Success",
    textClass: "txt-success",
  },
];

export const IconDividerData: DividerData[] = [
  {
    wrapperClass: "divider-body divider-body-2 divider-danger",
    circleClass: "divider-circle bg-light-danger",
    iconClass: "fa fa-heart txt-danger",
  },
  {
    wrapperClass: "divider-body divider-body-2 divider-warning",
    circleClass: "divider-circle bg-light-warning",
    iconClass: "fa fa-star txt-warning",
  },
  {
    wrapperClass: "divider-body divider-body-2 divider-success",
    circleClass: "divider-circle bg-light-success",
    iconClass: "fa fa-trophy txt-success",
  },
];

export const DividerBodyThreeData: DividerData[] = [
  {
    className: "divider-body divider-body-3 divider-primary",
    text: "Primary",
  },
  {
    className: "divider-body divider-body-3 divider-secondary",
    text: "Secondary",
  },
  {
    className: "divider-body divider-body-3 divider-warning",
    text: "Warning",
  },
  {
    className: "divider-body divider-body-3 divider-info",
    text: "Info",
  },
  {
    className: "divider-body divider-body-3 divider-dark",
    text: "Dark",
  },
];

export const VerticalDividerData: VerticalDividerItem[] = [
  {
    color: "primary",
    contentType: "text",
    content: "Primary",
    lineClass: "bg-primary",
    contentClass: "my-2 border border-primary",
  },
  {
    color: "secondary",
    contentType: "text",
    content: "Secondary",
    lineClass: "bg-secondary",
    contentClass: "my-2 border border-secondary rounded-pill",
  },
  {
    color: "warning",
    contentType: "svg",
    content: "stroke-social",
    lineClass: "bg-warning",
    contentClass: "my-2 stroke-icon stroke-warning",
  },
  {
    color: "success",
    contentType: "text",
    content: "Success",
    lineClass: "bg-success",
    contentClass: "my-2 txt-success",
  },
];

export const VerticalDividerFillData: VerticalDividerItem[] = [
  {
    color: "success",
    contentType: "text",
    content: "Success",
    lineClass: "bg-success",
    contentClass: "my-2 border border-success",
  },
  {
    color: "warning",
    contentType: "text",
    content: "Warning",
    lineClass: "bg-warning",
    contentClass: "my-2 border border-warning rounded-pill",
  },
  {
    color: "danger",
    contentType: "svg",
    content: "fill-starter-kit",
    lineClass: "bg-danger",
    contentClass: "my-2 fill-icon fill-danger",
  },
  {
    color: "dark",
    contentType: "text",
    content: "Dark",
    lineClass: "bg-dark",
    contentClass: "my-2",
  },
];

export const VerticalDividerMixedData: VerticalDividerItem[] = [
  {
    color: "secondary",
    contentType: "text",
    content: "Secondary",
    lineClass: "bg-secondary",
    contentClass: "my-2 border border-secondary",
  },
  {
    color: "success",
    contentType: "text",
    content: "Success",
    lineClass: "bg-success",
    contentClass: "my-2 border border-success rounded-pill",
  },
  {
    color: "dark",
    contentType: "svg",
    content: "project-target",
    lineClass: "bg-dark",
    contentClass: "my-2 divider-dark-icon",
  },
  {
    color: "warning",
    contentType: "text",
    content: "Warning",
    lineClass: "bg-warning",
    contentClass: "my-2 txt-warning",
  },
];

export const LinearDoubleDividerData: DividerData[] = [
  {
    className: "divider linear-line double-line double-line-1",
    text: "Primary",
  },
  {
    className: "divider linear-line double-line double-line-2",
    text: "Secondary",
  },
  {
    className: "divider linear-line double-line double-line-3",
    text: "Success",
  },
  {
    className: "divider linear-line double-line double-line-4",
    text: "Warning",
  },
  {
    className: "divider linear-line double-line double-line-5",
    text: "Danger",
  },
  {
    className: "divider linear-line double-line double-line-6",
    text: "Info",
  },
];

export const HorizontalDividerColors: string[] = ["primary", "secondary", "success", "info", "warning", "danger", "dark"];
