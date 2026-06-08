import { Href } from "@/constants";
import { DropdownButton, DropdownItems } from "@/types/uiKits";

export const CardHeaderData = {
  BasicDropdown: {
    title: "Basic Dropdowns",
    subTitle: `To create any dropdown, use <code>dat-bs-toggle="dropdown" </code>attribute.`,
  },
  RoundedDropdown: {
    title: "Rounded Dropdowns",
    subTitle: `Use <code>rounded-pill </code>class through to change rounded dropdowns.`,
  },
  SplitDropdown: {
    title: "Split Dropdowns",
    subTitle: `Use <code>dropdown-toggle-split </code>for proper spacing around the dropdown caret.`,
  },
  HeadingDropdown: {
    title: "Heading Dropdowns",
    subTitle: `Use <code>heading-dropdown </code>class to create dropdown heading.`,
  },
  DropdownWithInput: {
    title: "With Input Type",
    subTitle: `Use checkbox using dropdown<code>(type='checkbox'/'radio')</code>.`,
  },
  DarkDropdown: {
    title: "Dark Dropdown ",
    subTitle: `To access the dark mode, use the <code>dropdown-menu-dark </code>class.`,
  },
  UniqueDropdown: {
    title: "Unique Dropdown ",
    subTitle: `Use <code>data-bs-toggle="dropdown"</code> to make any dropdown like form and text. Unique way to represent form dropdown and text dropdown.`,
  },
  JustifyContentTitle: {
    title: "Justify Contents",
    subTitle: `Use <code>text-start / text-center / text-end</code> to change dropdown texts.`,
  },
  Alignments: {
    title: "Alignment Options",
    subTitle: `Use<code> dropdown-menu-lg-start / dropstart / dropup / dropend</code> this classes through change dropdown directions.`,
  },
  HelperCard: {
    title: "Helper Cards",
    subTitle: `Each dropdown uses the <code>data-bs-toggle='dropdown' </code>attribute, which you can use to create a helper class.`,
  },
  DividerDropdown: {
    title: "Divider Dropdowns",
    subTitle: `Use <code>dropdown-divider </code>class through separate groups of related menu items with a divider.`,
  },
  DropdownSizing: {
    title: "Dropdown Sizing",
    subTitle: `Use <code>btn-*</code>[ sm / lg ] class through buttons of all sizes including default and split dropdown buttons.`,
  },
  DropdownOptions: {
    title: "Dropdown Options",
    subTitle: `Use <code>data-bs-offset </code> or <code>data-bs-reference</code> to change the location of the dropdown.`,
  },
};

export const BasicDropdownData: DropdownItems[] = [
  {
    class: "primary text-white",
    bodyClass: "dropdown-block",
    text: "Dashboard",
    menulist: [{ item: "Project" }, { item: "Ecommerce" }, { item: "Crypto" }],
  },
  {
    class: "secondary text-white",
    bodyClass: "dropdown-block",
    text: "Ecommerce",
    menulist: [{ item: "Product" }, { item: "Product details" }, { item: "Cart" }],
  },
  {
    class: "warning text-white",
    bodyClass: "dropdown-block",
    text: "Ui kits",
    menulist: [{ item: "Typography" }, { item: "Avatars" }, { item: "Grid" }],
  },
  {
    class: "danger text-white",
    bodyClass: "dropdown-block",
    text: "Error page",
    menulist: [{ item: "Error 400" }, { item: "Error 403" }, { item: "Error 500" }],
  },
];

export const RoundedDropdownData: DropdownItems[] = [
  {
    class: "primary text-white",
    text: "Primary",
    bodyClass: "dropdown-block",
    menulist: [{ item: "Dark" }, { item: "Light" }, { item: "Lighter" }],
  },
  {
    class: "success text-white",
    text: "Success",
    bodyClass: "dropdown-block",
    menulist: [{ item: "Dark" }, { item: "Light" }, { item: "Lighter" }],
  },
  {
    class: "info text-white",
    text: "Info",
    bodyClass: "dropdown-block",
    menulist: [{ item: "Dark" }, { item: "Light" }, { item: "Lighter" }],
  },
  {
    class: "warning text-white",
    text: "Warning",
    bodyClass: "dropdown-block",
    menulist: [{ item: "Dark" }, { item: "Light" }, { item: "Lighter" }],
  },
  {
    class: "danger text-white",
    text: "danger",
    bodyClass: "dropdown-block",
    menulist: [{ item: "Dark" }, { item: "Light" }, { item: "Lighter" }],
  },
];

export const SplitDropdownData: DropdownItems[] = [
  {
    class: "primary",
    text: "Maps",
    menulist: [{ item: "Google map" }, { item: "Vector map" }],
  },
  {
    class: "secondary",
    text: "Animations",
    menulist: [{ item: "Animate" }, { item: "AOS animations" }],
  },
  {
    class: "success",
    text: "Charts",
    menulist: [{ item: "Echarts" }, { item: "Apex chart" }],
  },
  {
    class: "info",
    text: "Email",
    menulist: [{ item: "Email app" }, { item: "Email compose" }],
  },
  {
    class: "warning",
    text: "Icons",
    menulist: [{ item: "Flag icons" }, { item: "Themify icons" }, { item: "Ico icons" }, { item: "Feather icons" }],
  },
  {
    class: "danger",
    text: "Learning",
    menulist: [{ item: "Learning List" }, { item: "Detailed Course" }],
  },
];

export const JustifyData: DropdownItems[] = [
  {
    class: "primary text-white",
    bodyClass: "text-start dropdown-block",
    text: "Text-left",
    menulist: [{ item: "Hello.." }, { item: "How are you?" }, { item: "What are you doing?" }],
    position: "down",
  },
  {
    class: "info text-white",
    bodyClass: "text-center dropdown-block",
    text: "Text-center",
    menulist: [{ item: "Chocolate" }, { item: "Ice-cream" }, { item: "Trophy" }],
    position: "down",
  },
  {
    class: "primary text-white",
    bodyClass: "text-end dropdown-block",
    text: "Text-right",
    menulist: [{ item: "I'm fine." }, { item: "ohh wow!!" }, { item: "That's the good news!" }],
    position: "down",
  },
];

export const AlignmentData: DropdownItems[] = [
  {
    class: "dark text-white",
    end: false,
    position: "down",
    text: "Dropdown",
    menulist: [{ item: "Menu item" }, { item: "Menu item" }, { item: "Menu item" }],
  },
  {
    class: "dark text-white",
    position: "down",
    end: true,
    text: "Right-aligned menu",
    menulist: [{ item: "Menu item" }, { item: "Menu item" }, { item: "Menu item" }],
  },
  {
    class: "dark text-white",
    position: "down",
    end: true,
    text: "Left-aligned, right-aligned lg",
    menulist: [{ item: "Menu item" }, { item: "Menu item" }, { item: "Menu item" }],
  },
  {
    class: "dark text-white",
    end: false,
    position: "down",
    text: "Right-aligned, left-aligned lg",
    menulist: [{ item: "Menu item" }, { item: "Menu item" }, { item: "Menu item" }],
  },
  {
    class: "dark text-white",
    end: false,
    position: "start",
    text: "Dropstart",
    menulist: [{ item: "Menu item" }, { item: "Menu item" }, { item: "Menu item" }],
  },
  {
    class: "dark text-white",
    end: false,
    position: "end",
    text: "Dropend",
    menulist: [{ item: "Menu item" }, { item: "Menu item" }, { item: "Menu item" }],
  },
  {
    class: "dark text-white",
    end: false,
    position: "up",
    text: "Dropup",
    menulist: [{ item: "Menu item" }, { item: "Menu item" }, { item: "Menu item" }],
  },
];

export const HelperCardData: DropdownItems[] = [
  {
    class: "secondary text-white",
    text: "Helper Card",
    menulist: [{ item: "Learn More!" }, { item: "There is a lot of information available here" }],
  },
  {
    class: "warning text-white",
    text: "Warning Card",
    menulist: [{ item: "Warning!" }, { item: "Please! Check your notifications." }],
  },
  {
    class: "info text-white",
    text: "Alert Card",
    menulist: [{ item: "Danger" }, { item: "It's a danger path." }],
  },
];

export const DividerCommonData: DropdownItems[] = [
  {
    class: "success text-white",
    text: "Wishlist",
    menulist: [{ item: "Shoes" }, { item: "Bag" }, { item: "Clothes" }, { divider: true }, { item: "Separated link" }],
  },
  {
    class: "primary text-white",
    text: "Sports",
    menulist: [
      { item: "Badminton" },
      { item: "Cricket" },
      { item: "Kho-Kho" },
      { divider: true },
      { item: "Separated link" },
    ],
  },
  {
    class: "secondary text-white",
    text: "Colors",
    menulist: [{ item: "Orange" }, { item: "Yellow" }, { item: "Red" }, { divider: true }, { item: "Separated link" }],
  },
];

export const SplitDropdownSizeData: DropdownItems[] = [
  {
    class: "primary",
    text: "Maps",
    menulist: [{ item: "Google map" }, { item: "Vector map" }],
  },
  {
    class: "secondary",
    text: "Animations",
    menulist: [{ item: "Animate" }, { item: "AOS animations" }],
  },
];

export const DropdownButtonData: DropdownButton[] = [
  {
    buttonText: "Large button",
    buttonClass: "dark text-light",
    size: "lg",
    menuItems: [
      { label: "Action", href: `${Href}` },
      { label: "Another action", href: `${Href}` },
      { label: "Something else here", href: `${Href}` },
      { divider: true },
      { label: "Separated link", href: `${Href}` },
    ],
  },
  {
    buttonText: "Large split button",
    buttonClass: "secondary",
    size: "lg",
    isSplit: true,
    menuItems: [
      { label: "Action", href: `${Href}` },
      { label: "Another action", href: `${Href}` },
      { label: "Something else here", href: `${Href}` },
      { divider: true },
      { label: "Separated link", href: `${Href}` },
    ],
  },
  {
    buttonText: "Small button",
    buttonClass: "dark text-light",
    size: "sm",
    menuItems: [
      { label: "Action", href: `${Href}` },
      { label: "Another action", href: `${Href}` },
      { label: "Something else here", href: `${Href}` },
      { divider: true },
      { label: "Separated link", href: `${Href}` },
    ],
  },
  {
    buttonText: "Small split button",
    buttonClass: "secondary",
    size: "sm",
    isSplit: true,
    menuItems: [
      { label: "Action", href: `${Href}` },
      { label: "Another action", href: `${Href}` },
      { label: "Something else here", href: `${Href}` },
      { divider: true },
      { label: "Separated link", href: `${Href}` },
    ],
  },
];
