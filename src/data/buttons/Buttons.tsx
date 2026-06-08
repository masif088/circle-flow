import {
  ButtonBlockGroup,
  ButtonDropdownItem,
  ButtonGroup,
  ButtonGroupData,
  ButtonGroupsIconType,
  ButtonGroupToolbarDataType,
  ButtonItem,
  ButtonSizesType,
  CheckboxItemType,
  CheckboxOption,
  DefaultButtonsType,
  DisabledButton,
  GradientButton,
  HorizontalButtonItemType,
  IconButtonConfig,
  IconsTitleButtonsType,
  LoaderButtonsType,
  OutlineButton,
  OutlineButtonType,
  PillAirGradientButton,
  PillButton,
  PillButtonType,
  RadioButtonOption,
  SimpleButton,
  SquareGradientButton,
  StyledButton,
} from "@/types/buttons";
import {
  AlertTriangle,
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowLeft,
  ArrowLeftCircle,
  ArrowRight,
  ArrowRightCircle,
  ArrowUp,
  ArrowUpCircle,
  CheckSquare,
  Clock,
  HelpCircle,
  Loader,
  Radio,
  Volume1,
} from "react-feather";

export const CardHeaderData = {
  FlatButtons: {
    title: "Flat Buttons",
    subTitle: `Use<code> btn-square</code> class for square button.`,
  },
  DefaultButtons: {
    title: "Default Buttons",
    subTitle: `Use<code> btn </code>class to set default buttons and set background color like this : <code>bg-* [primary/secondary..]. </code>`,
  },
  ButtonSizes: {
    title: "Button Sizes",
    subTitle: `Use<code> btn-lg, btn-sm, btn-xs </code>for sizes of buttons`,
  },
  OutlineButtonSizes: {
    title: "Outline Button Sizes",
    subTitle: `Use <code>button-lg, button-sm, and button-xs </code>for size, and use the <code>"outline-*" </code>class for outline colors.`,
  },
  RoundedButtons: {
    title: "Rounded Buttons",
    subTitle: `Use<code> btn-pill</code> class for rounded buttons.`,
  },
  OutlineRoundedButtons: {
    title: "Outline Rounded Buttons",
    subTitle: `Use<code> btn-pill</code> and <code> btn-outline-*</code> class for outline with buttons.`,
  },
  RoundedSizes: {
    title: "Rounded Sizes",
    subTitle: `Use<code> btn-lg, btn-sm, btn-xs </code>for sizes of buttons`,
  },
  OutlineRoundedSizes: {
    title: "Outline Rounded Sizes",
    subTitle: `Use<code> btn-lg, btn-sm, btn-xs </code>for sizes of buttons`,
  },
  DisabledButtons: {
    title: "Disabled Buttons",
    subTitle: `Use<code> disabled</code> class or <code>disabled="disabled"</code> attribute for disabled button`,
  },
  IconsButtons: {
    title: "Icons Buttons",
    subTitle: `Use <code>btn-square </code>and <code>btn-pill </code>class for icons buttons.`,
  },
  IconsTitleButtons: {
    title: "Icons with Title Buttons",
    subTitle: `Use<code> btn-square , btn-pill , button-light-* , btn-* , .btn-outline-* , border-*</code> for icons with title buttons.`,
  },
  DashedBorder: {
    title: "Dashed Border",
    subTitle: `Use <code>border-dashed-*</code> &<code> txt-*</code> for dashed border.`,
  },
  LoaderButtons: {
    title: "Loader Buttons",
    subTitle: `Use <code>border-dashed-*</code> &<code> loader-buttons</code> for loader buttons.`,
  },
  RippleButton: {
    title: "Ripple Button",
    subTitle: `Use<code> ripple-button</code> for ripple animation button.`,
  },
  ButtonGroups: {
    title: "Button Groups",
    subTitle: `Wrap a series of buttons with <code>btn </code>in <code>btn-group </code> and for custom class used for sizes: <code>btn-lg </code>& <code>btn-sm</code>.`,
  },
  BlockLevelButtons: {
    title: "Block Level Buttons",
    subTitle: `Use<code> btn </code>class for buttons and <code>d-grid </code>used for block level buttons.`,
  },
  ButtonVariations: {
    title: "Button Variations",
    subTitle: `Use<code> btn </code>class used for buttons and <code>btn-group-vertical </code>for vertical buttons and made different types of design using <code>btn-group</code>.`,
  },
  BoldBorderOutlineButtons: {
    title: "Bold Border Outline Buttons",
    subTitle: `Use <code> btn-outline-*-2x</code> class for bold outline buttons.`,
  },
  RadioCheckboxGroups: {
    title: "Radio-checkbox Groups and Animated Buttons",
    subTitle: `Use radio for <code>radio </code> class & checkbox for <code>checkbox </code> class used.`,
  },
  RadialButtons: {
    title: "Radial Buttons",
    subTitle: `You can used <code>btn-*-gradien</code> class for gradien buttons.`,
  },
};

export const ButtonData: ButtonItem[] = [
  { variant: "primary", label: "Primary Button" },
  { variant: "secondary", label: "Secondary Button" },
  { variant: "success", label: "Success Button" },
  { variant: "info", label: "Info Button" },
  { variant: "warning", label: "Warning Button" },
  { variant: "danger", label: "Danger Button" },
  { variant: "light", label: "Light Button" },
];

export const DefaultButtonsData: DefaultButtonsType[] = [
  { id: "btn1", variant: "primary", label: "Primary Button" },
  { id: "btn2", variant: "secondary", label: "Secondary Button" },
  { id: "btn3", variant: "success", label: "Success Button" },
  { id: "btn4", variant: "info", label: "Info Button" },
  { id: "btn5", variant: "warning", label: "Warning Button" },
  { id: "btn6", variant: "danger", label: "Danger Button" },
  { id: "btn7", variant: "light", label: "Light Button" },
];

export const ButtonSizesData: ButtonSizesType[] = [
  {
    id: "btn1",
    label: "Large button",
    variant: "primary",
    size: "lg",
    borderRadiusClass: "b-r-8",
  },
  {
    id: "btn2",
    label: "Default button",
    variant: "secondary",
    borderRadiusClass: "b-r-8",
  },
  {
    id: "btn3",
    label: "Small button",
    variant: "warning",
    size: "sm",
    borderRadiusClass: "b-r-8",
  },
  {
    id: "btn4",
    label: "Extra small button",
    variant: "success",
    size: "xs",
    borderRadiusClass: "b-r-6",
  },
];

export const OutlineButtons: OutlineButton[] = [
  {
    id: "btn1",
    label: "Large button",
    color: "primary",
    size: "lg",
    borderRadiusClass: "b-r-8",
  },
  {
    id: "btn2",
    label: "Default button",
    color: "secondary",
    borderRadiusClass: "b-r-8",
  },
  {
    id: "btn3",
    label: "Small button",
    color: "warning",
    size: "sm",
    borderRadiusClass: "b-r-8",
  },
  {
    id: "btn4",
    label: "Extra small button",
    color: "success",
    size: "xs",
    borderRadiusClass: "b-r-6",
  },
];

export const PillButtons: PillButtonType[] = [
  { id: "btn1", label: "Contacts", theme: "primary" },
  { id: "btn2", label: "Users", theme: "dark" },
  { id: "btn3", label: "Chats", theme: "success" },
  { id: "btn4", label: "Animation", theme: "info" },
  { id: "btn5", label: "Widgets", theme: "warning" },
  { id: "btn6", label: "Project", theme: "danger" },
  { id: "btn7", label: "Icons", theme: "light" },
];

export const RoundedSizesData: PillButton[] = [
  { id: "btn1", label: "Large button", color: "primary", size: "lg" },
  { id: "btn2", label: "Default button", color: "secondary" },
  { id: "btn3", label: "Small button", color: "warning", size: "sm" },
  { id: "btn4", label: "Extra small button", color: "success", size: "xs" },
];

export const DisabledButtonsData: DisabledButton[] = [
  { id: "btn1", label: "I'm disabled", color: "primary" },
  { id: "btn2", label: "Having problems", color: "warning", pill: true },
  { id: "btn3", label: "Inaccessible", color: "primary", outline: true },
  { id: "btn4", label: "Disabled", color: "warning", outline: true, pill: true },
];

export const IconButtonData: IconButtonConfig[] = [
  { icon: <HelpCircle />, className: "b-ln-height btn-primary btn-square" },
  { icon: <Clock />, className: "b-ln-height btn-secondary btn-square" },
  { icon: <Loader />, className: "b-ln-height btn-warning" },
  { icon: <Radio />, className: "b-ln-height button-light-primary" },
  { icon: <Loader />, className: "btn-pill button-light-secondary" },
  { icon: <Radio />, className: "btn-pill button-light-warning" },
  { icon: <Radio />, className: "b-ln-height btn-outline-primary" },
  { icon: <Loader />, className: "btn-pill btn-outline-secondary border border-secondary" },
  { icon: <Radio />, className: "btn-pill btn-outline-warning border border-warning" },
];

export const IconsTitleButtonsData: IconsTitleButtonsType[] = [
  {
    icon: <Clock size={16} />,
    className: "b-ln-height btn-square",
    text: "Secondary",
    color: "secondary",
  },
  {
    icon: <AlertTriangle size={16} />,
    className: "b-ln-height",
    text: "Warning",
    color: "warning",
  },
  {
    icon: <CheckSquare size={16} />,
    className: "btn-pill button-light-success",
    text: "Success",
    color: "light-success",
  },
  {
    icon: <Volume1 size={16} />,
    className: "b-ln-height btn-outline-info",
    text: "Info",
    color: "transparent",
  },
  {
    icon: <Loader size={16} />,
    className: "btn-pill btn-outline-primary border border-primary",
    text: "Primary",
    color: "transparent",
  },
];

export const DashedBorderData: ButtonItem[] = [
  { variant: "primary", label: "Primary" },
  { variant: "secondary", label: "Secondary" },
  { variant: "success", label: "Success" },
  { variant: "info", label: "Info" },
  { variant: "warning", label: "Warning" },
  { variant: "danger", label: "Danger" },
  { variant: "dark", label: "Datk" },
];

export const LoaderButtonsData: LoaderButtonsType[] = [
  {
    text: "Initiating Connection...",
    iconClass: "fa fa-circle-notch fa-spin",
    className: "border-dashed-primary",
  },
  {
    text: "Spooling Data...",
    iconClass: "fa fa-arrows-rotate fa-spin",
    className: "border-dashed-secondary",
  },
  {
    text: "Compiling Request...",
    iconClass: "fa fa-spinner fa-spin-pulse",
    className: "border-dashed-success",
  },
];

export const ButtonGroupsData: ButtonGroup[] = [
  {
    classes: "btn-group btn-group-square",
    buttons: [
      { text: "Left", className: "btn-primary" },
      { text: "Middle", className: "button-light-primary" },
      { text: "Right", className: "btn-primary" },
    ],
  },
  {
    classes: "btn-group btn-group-pill",
    buttons: [
      { text: "Left", className: "button-light-primary" },
      { text: "Middle", className: "btn-primary" },
      { text: "Right", className: "button-light-primary" },
    ],
  },
  {
    classes: "btn-group",
    buttons: [
      { text: "Left", className: "btn-primary" },
      { text: "Middle", className: "button-light-primary" },
      { text: "Right", className: "btn-primary" },
    ],
  },
];

export const ButtonGroupsIcon: ButtonGroupsIconType[] = [
  {
    groupClass: "btn-group btn-group-square",
    buttons: [<ArrowLeft key="ArrowLeft" />, <ArrowUp key="ArrowUp" />, <ArrowRight key="ArrowRight" />],
  },
  {
    groupClass: "btn-group btn-group-pill",
    buttons: [
      <ArrowLeftCircle key="ArrowLeftCircle" />,
      <ArrowUpCircle key="ArrowUpCircle" />,
      <ArrowRightCircle key="ArrowRightCircle" />,
    ],
  },
  {
    groupClass: "btn-group",
    buttons: [<AlignLeft key="AlignLeft" />, <AlignCenter key="AlignCenter" />, <AlignRight key="AlignRight" />],
  },
];

export const ButtonGroupSizes: ButtonGroupData[] = [
  {
    groupClass: "btn-group",
    btnSize: "btn-lg",
    ariaLabel: "Large button group",
    labels: ["Left", "Middle", "Right"],
  },
  {
    groupClass: "btn-group",
    btnSize: "",
    ariaLabel: "Default button group",
    labels: ["Left", "Middle", "Right"],
  },
  {
    groupClass: "btn-group",
    btnSize: "btn-sm",
    ariaLabel: "Small buttongroup",
    labels: ["Left", "Middle", "Right"],
  },
];

export const ButtonBlockData: ButtonBlockGroup[] = [
  {
    title: "Block Button",
    wrapperClass: "d-grid gap-2 buttons-box",
    buttons: [
      {
        label: "Click here, there is a big surprise with you, Hurry Up!!",
        className: "button-light-primary",
      },
      {
        label: "40% off all B-Stock Sale!! Hurry Up!!",
        className: "btn-primary",
      },
    ],
  },
  {
    title: "Button Center",
    wrapperClass: "d-grid gap-2 col-6 mx-auto buttons-box",
    buttons: [
      {
        label: "Center Button",
        className: "button-light-primary",
      },
      {
        label: "Center Button",
        className: "btn-primary",
      },
    ],
  },
  {
    title: "Button End",
    wrapperClass: "d-grid gap-2 d-md-flex justify-content-md-end buttons-box",
    buttons: [
      {
        label: "Cancel",
        className: "button-light-primary me-md-2",
      },
      {
        label: "Submit",
        className: "btn-primary",
      },
    ],
  },
];

export const SimpleButtonData: SimpleButton[] = [
  { label: "Primary", className: "btn-primary" },
  { label: "Secondary", className: "btn-secondary" },
  { label: "Success", className: "btn-success" },
  { label: "Danger", className: "btn-danger" },
  { label: "Warning", className: "btn-warning" },
];

export const ButtonDropdownList: ButtonDropdownItem[] = [
  {
    label: "Light-primary",
    className: "button-light-primary",
    hasDropdown: false,
  },
  {
    label: "Light-dark",
    className: "button-light-dark",
    hasDropdown: false,
  },
  {
    label: "Light-success",
    className: "button-light-success text-dark",
    hasDropdown: true,
    direction: "down",
  },
  {
    label: "Light-danger",
    className: "button-light-danger text-dark",
    hasDropdown: true,
    direction: "start",
  },
  {
    label: "Light-warning",
    className: "button-light-warning text-dark",
    hasDropdown: true,
    direction: "end",
  },
  {
    label: "Light-info",
    className: "button-light-info text-dark",
    hasDropdown: true,
    direction: "up",
  },
];

export const VerticalRadioList = [
  { id: "vbtn-radio1", label: "Radio 1", checked: true },
  { id: "vbtn-radio2", label: "Radio 2", checked: false },
  { id: "vbtn-radio3", label: "Radio 3", checked: false },
];

export const OutlineButtonList: string[] = ["How", "Are", "You?"];

export const HorizontalGroupData: HorizontalButtonItemType[] = [
  { label: "C", color: "primary" },
  { label: "U", color: "warning" },
  { label: "B", color: "primary" },
  { label: "A", color: "warning" },
  {
    label: "Pages",
    color: "primary",
    isDropdown: true,
    dropdownItems: [
      { label: "Gallery", href: "#" },
      { label: "Blog", href: "#" },
    ],
  },
];

export const CheckboxItems: CheckboxItemType[] = [
  { id: "btncheck1", label: "Checkbox 1", color: "success" },
  { id: "btncheck2", label: "Checkbox 2", color: "primary" },
  { id: "btncheck3", label: "Checkbox 3", color: "success" },
];

export const ButtonGroupsToolbarData: ButtonGroupToolbarDataType[] = [
  {
    groupLabel: "First group",
    buttons: [
      { label: "I", color: "primary" },
      { label: "II", color: "warning" },
      { label: "III", color: "primary" },
      { label: "IV", color: "warning" },
    ],
  },
  {
    groupLabel: "Second group",
    buttons: [
      { label: "V", color: "primary" },
      { label: "VI", color: "warning" },
      { label: "VII", color: "primary" },
    ],
  },
  {
    groupLabel: "Third group",
    buttons: [{ label: "VIII", color: "warning" }],
  },
];

export const OutlineButtonData: OutlineButtonType[] = [
  { label: "Animation", color: "primary" },
  { label: "Icons", color: "secondary" },
  { label: "Blog", color: "success" },
  { label: "Widgets", color: "info" },
  { label: "Chat", color: "warning" },
  { label: "Users", color: "danger" },
  { label: "FAQ", color: "light", extraClass: "txt-dark" },
];

export const RadioButtonOptions: RadioButtonOption[] = [
  {
    id: "radio7",
    label: "Theme",
    value: "theme",
  },
  {
    id: "radio8",
    label: "E-commerce",
    value: "ecommerce",
    checked: true,
  },
];

export const CheckboxOptions: CheckboxOption[] = [
  {
    id: "checkbox-primary-1",
    label: "Theme",
  },
  {
    id: "checkbox-primary-2",
    label: "E-commerce",
  },
];

export const StyledButtons: StyledButton[] = [
  {
    id: "faq",
    label: "FAQ",
    className: "btn-border-pop btn-primary",
  },
  {
    id: "blog",
    label: "Blog",
    className: "btn-bg-slide button-light-primary",
  },
  {
    id: "icons",
    label: "Icons",
    className: "btn-border-bottom button-light-primary txt-dark",
  },
  {
    id: "project",
    label: "Open Project",
    className: "button button--winona button--border-thin button--round-s",
    dataText: "Open Project",
  },
];

export const GradientButtons: GradientButton[] = [
  { id: "icons", label: "Icons", className: "btn-primary-gradien" },
  { id: "animation", label: "Animation", className: "btn-secondary-gradien" },
  { id: "tasks", label: "Tasks", className: "btn-success-gradien" },
  { id: "letter-box", label: "Letter box", className: "btn-info-gradien" },
  { id: "chat", label: "Chat", className: "btn-warning-gradien" },
  { id: "blog", label: "Blog", className: "btn-danger-gradien" },
  { id: "gallery", label: "Gallery", className: "btn-light-gradien text-dark" },
];

export const SquareGradientButtons: SquareGradientButton[] = [
  { id: "icons", label: "Icons", className: "btn-square btn-primary-gradien" },
  { id: "animation", label: "Animation", className: "btn-square btn-secondary-gradien" },
  { id: "tasks", label: "Tasks", className: "btn-square btn-success-gradien" },
  { id: "letter-box", label: "Letter box", className: "btn-square btn-info-gradien" },
  { id: "chat", label: "Chat", className: "btn-square btn-warning-gradien" },
  { id: "blog", label: "Blog", className: "btn-square btn-danger-gradien" },
  { id: "gallery", label: "Gallery", className: "btn-square btn-light-gradien text-dark" },
];

export const PillAirGradientButtons: PillAirGradientButton[] = [
  { id: "icons", label: "Icons", className: "btn-pill btn-air-primary btn-primary-gradien" },
  { id: "animation", label: "Animation", className: "btn-pill btn-air-secondary btn-secondary-gradien" },
  { id: "tasks", label: "Tasks", className: "btn-pill btn-air-success btn-success-gradien" },
  { id: "letter-box", label: "Letter box", className: "btn-pill btn-air-info btn-info-gradien" },
  { id: "chat", label: "Chat", className: "btn-pill btn-air-warning btn-warning-gradien" },
  { id: "blog", label: "Blog", className: "btn-pill btn-air-danger btn-danger-gradien" },
  { id: "gallery", label: "Gallery", className: "btn-pill btn-air-light btn-light-gradien txt-dark" },
];
