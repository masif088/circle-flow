import { Placement, PopoverItems } from "@/types/uiKits";

export const CardHeaderData = {
  BasicPopover: {
    title: "Basic Popover",
    subTitle: `Use common class <code>data-bs-toggle='popover' </code>and hover to use the <code>data-bs-trigger='hover'</code>attributes.`,
  },
  DisabledElements: {
    title: "Disabled Elements",
    subTitle: `Use<code> data-bs-toggle="*"</code> to set disabled popover.`,
  },
  DelayPopover: {
    title: "Delay Popover",
    subTitle: `Use<code> data-bs-delay="{value}"</code> to set delay popover.`,
  },
  DismissPopover: {
    title: "Dismiss Popover",
    subTitle: `Use<code> data-bs-dismiss='*'</code> to set dismiss popover.`,
  },
  PopoverDirection: {
    title: "Popover Directions",
    subTitle: `Use<code> data-bs-placement='*'</code> [top/left/bottom/top] to change directions.`,
  },
  PopoverOffset: {
    title: "Popover Offsets",
    subTitle: `Use<code> data-bs-offset="*,*"</code> through set popover offset.`,
  },
};

export const BasicPopoverData: PopoverItems[] = [
  {
    id: "1",
    placement: Placement.Left,
    popoverHeader: "Popover Title",
    popoverBody: "And here's some amazing content. It's very engaging. Right?",
    buttonColor: "primary",
    btnText: "Hurry Up!",
    trigger: "click",
    buttonClass: "mb-0 me-0",
  },
  {
    id: "2",
    placement: Placement.Bottom,
    popoverHeader: "Hover Popover",
    popoverBody:
      "Several utility instruction sets have been featured in the Bootstrap 4 to promote very easy learning for beginners in the business of web building.",
    buttonColor: "success",
    btnText: "Hover tooltip",
    trigger: "hover",
    buttonClass: "mb-0 me-0",
  },
];

export const PopoverPositions: PopoverItems[] = [
  {
    id: "4",
    placement: Placement.Top,
    popoverHeader: "Popover On Top",
    popoverBody: "Popovers need the tooltip plugin considering that a dependency.",
    buttonColor: "warning",
    btnText: "Popover on Top",
    trigger: "click",
  },
  {
    id: "5",
    placement: Placement.Right,
    popoverHeader: "Popover On Right",
    popoverBody: "Popovers are opt-in for effectiveness causes, in this way you have to initialize them yourself.",
    buttonColor: "danger",
    btnText: "Popover on Right",
    trigger: "click",
  },
  {
    id: "6",
    placement: Placement.Bottom,
    popoverHeader: "Popover On Bottom",
    popoverBody:
      "Identify container:to evade rendering problems in more complex components (like Bootstrap input groups, button groups, etc).",
    buttonColor: "info",
    btnText: "Popover on Bottom",
    trigger: "click",
  },
  {
    id: "7",
    placement: Placement.Left,
    popoverHeader: "Popover On Left",
    popoverBody: "Popovers are opt-in for effectiveness causes, in this way you have to initialize them yourself.",
    buttonColor: "dark",
    btnText: "Popover on Left",
    trigger: "click",
  },
];
