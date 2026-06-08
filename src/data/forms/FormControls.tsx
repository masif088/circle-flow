import { CardSubtitle } from "@/types/commonType";
import { SelectOptions } from "@/types/forms";

//form validation

export const Options: SelectOptions[] = [
  { value: "", label: "Choose..." },
  { value: "us", label: "U.S" },
  { value: "thailand", label: "Thailand" },
  { value: "india", label: "India" },
  { value: "uk", label: "U.K" },
];

export const TooltipFormValidationSubtitle: CardSubtitle[] = [
  {
    text: "If your form layout allows it, you can swap the",
    code: `.{valid|invalid}`,
  },
  {
    text: "-feedback classes for",
    code: `.{valid|invalid}`,
  },
  {
    text: "-tooltip classes to display validation feedback in a styled tooltip. Be sure to have a parent with",
    code: "position: relative",
  },
  { text: "on it for tooltip positioning." },
];

export const BrowserDefaultsSubtitle: CardSubtitle[] = [
  {
    text: `Not interested in custom validation feedback messages or writing JavaScript to change form behaviors? Depending on your browser and OS,While these feedback styles cannot be styled with CSS, you can still customize the feedback text through JavaScript.`,
  },
];

export const ValidationFormSubtitle: CardSubtitle[] = [
  {
    text: "Custom feedback styles apply custom colors, borders, focus styles, and background icons to better communicate feedback.Background icons for",
    code: `<select>`,
  },
  {
    text: "s are only available with ",
    code: `.form-select`,
  },
  {
    text: "and not",
    code: ".form-control.",
  },
];

export const FormValidationEffectsSubtitle: CardSubtitle[] = [
  {
    text: "If your form layout allows it, you can swap the ",
    code: `{valid|invalid}`,
  },
  {
    text: "-feedback classes for ",
    code: `{valid|invalid}`,
  },
  {
    text: "- classes to display validation in a styled effect.",
  },
];

export const PasswordStrengthSubtitle: CardSubtitle[] = [
  {
    text: "Use id ",
    code: `horizontal-login `,
  },
  {
    text: "to check password field strength.",
  },
];

//BasicForm
export const BasicFormSubtitle: CardSubtitle[] = [
  {
    text: "Use ",
    code: `form-label `,
  },
  {
    text: "and",
    code: `form-control `,
  },
  {
    text: "through create basic form.",
  },
];

export const FloatingFormSubtitle: CardSubtitle[] = [
  {
    text: "Use ",
    code: `form-floating`,
  },
  {
    text: " to create floating form.",
  },
];

export const SelectSizingSubtitle: CardSubtitle[] = [
  {
    code: "form-select",
  },
  {
    code: `[form-select-lg/form-select-sm].`,
    text: `to trigger the custom styles. You may also choose from small and large custom selects to match our similarly sized text inputs. class:-`,
  },
];

export const SelectSizingData: SelectOptions[] = [
  { value: "", label: "What's your hobbies? " },
  { value: "1", label: "Kho-kho" },
  { value: "2", label: "Reading Books" },
  { value: "3", label: "Creativity" },
];

export const FormControlSizingSubtitle: CardSubtitle[] = [
  {
    text: `Set heights using classes like`,
    code: ".form-control-lg",
  },
  {
    code: `.form-control-sm`,
    text: `and`,
  },
];

export const FileInputSubtitle: CardSubtitle[] = [
  {
    code: `<input>`,
    text: `For default file/multiple file/disabled file/small file/large file input for use`,
  },
  {
    code: `(type='file').`,
    text: `with`,
  },
];

export const FileInputDataList = [
  {
    label: "Default file input example",
  },
  {
    label: "Multiple files input example",
    multiple: true,
  },
  {
    label: "Disabled file input example",
    disabled: true,
  },
];

export const FlatInputStyleSubtitle: CardSubtitle[] = [
  {
    code: `btn-square `,
    text: `Use `,
  },
  {
    text: `through defined 0px border-radius.`,
  },
];

export const RomanFlatInputData: string[] = ["I", "II", "III", "IV", "V"];

export const MultiplePaintingFlatData: string[] = ["Landscape", "Portrait", "Oil Painting", "Abstract art", "Acrylic"];

export const RomanOpenMenu: string[] = ["I", "II", "III"];

export const CharOpenMenu: string[] = ["One", "Two", "Three"];

export const BasicHTMLInputControlSubTitle: CardSubtitle[] = [
  {
    text: `Give textual form controls like`,
    code: `<input>`,
  },
  {
    code: `<textarea>`,
    text: `s and`,
  },
  { text: "s an upgrade with custom styles, sizing, focus states, and more." },
];

export const DataInputList = ["San Francisco", "New York", "Seattle", "Los Angeles", "Chicago", "India"];

export const BasicFloatingInputControlSubTitle: CardSubtitle[] = [
  {
    text: `Give textual form controls like`,
    code: `<input>`,
  },
  {
    code: `<textarea>`,
    text: `s and`,
  },
  { text: "s an upgrade with custom styles, sizing, focus states, and more." },
];

export const EdgesInputStyleSubTitle: CardSubtitle[] = [
  {
    text: `Use the`,
    code: `.btn-pill`,
  },
  {
    text: `through defined border-radius.`,
  },
];

export const CareerEdgesList: string[] = [
  "Graphic Designer",
  "Photographer",
  "Musician",
  "Online Tutor",
  "Architect",
  "Social Worker",
  "Nonprofit Manager",
  "Environmental Engineer",
];

export const RaiseInputStyleSubTitle: CardSubtitle[] = [
  {
    text: `Use the`,
    code: `input-air-*`,
  },
  {
    text: `through defined bottom box-shadow.`,
  },
];

export const PixelStrapRaiSetList: string[] = ["Tivo", "Roxo", "Wingo", "Zono", "Koho"];

export const ColorsListBaseInput: string[] = [
  "Red",
  "Yellow",
  "Orange",
  "White",
  "Black",
  "Gray",
  "Brown",
  "Purple",
  "White",
];

export const FloatingInputData = [
  {
    text: "Give textual form controls like ",
    code: "<input>",
  },
  {
    text: "s and ",
    code: "<textarea>",
  },
  {
    text: "s an upgrade with custom styles, sizing, focus states, and more.",
  },
];

export const FloatingSelectType = ["Open this select menu", "I", "II", "II"];

export const FloatingSelectTypeList = [
  {
    text: "Open this select menu",
  },
  {
    text: "One",
  },
  {
    text: "Two",
  },
  {
    text: "Three",
  },
];

export const EdgeInputStyleData = [
  {
    text: "Use  ",
    code: "btn-pill ",
  },
  {
    text: "through defined 0px border-radius.",
  },
];

export const EdgeDataList = ["Tivo", "Cuba", "Roxo", "Oslo", "Voxo", "Sheltos", "Petkart", "Zeta"];

export const RaisedInputStyleData = [
  {
    text: "Use ",
    code: "input-air-* ",
  },
  {
    text: "through defined bottom box-shadow.",
  },
];

export const RaisedDataList = ["Tivo", "Roxo", "Wingo", "Cuba", "Koho"];

export const RaisedColorDataList = ["Red", "Yellow", "Orange", "White", "Black", "Gray", "Brown", "Purple", "White"];

export const DynamicFormFieldSubTitle = [
  {
    text: "Use id ",
    code: "#cart_fields ",
  },
  {
    text: "to dynamically add form fields.",
  },
];

export const AutoSizeTextareaSubTitle = [
  {
    text: "Use ",
    code: "autosize-textarea ",
  },
  {
    text: "to define custom textarea and javascript textarea.",
  },
];

export const MaxLengthElementsSubTitle = [
  {
    text: "Use ",
    code: "[*-maxlength] ",
  },
  {
    text: "classes to define maxlength for textarea and inputs.",
  },
];

export const DefaultCheckBoxData = [
  {
    text: "Use ",
    code: "form-check-input ",
  },
  {
    text: "and ",
    code: "form-check-label ",
  },
  {
    text: "for checkbox.",
  },
];

export const DefaultCheckBoxDataList = [
  {
    title: "Disabled Checks",
    span: [
      {
        id: "flexCheckDefault1",
        label: "Disabled checkbox",
        disabled: true,
      },
      {
        id: "flexCheckChecked2",
        label: "Disabled checked checkbox",
        disabled: true,
        defaultChecked: true,
      },
    ],
  },
  {
    title: "Right Checks",
    className: "form-check-reverse",
    span: [
      {
        id: "reverseCheck1",
        label: "Reverse checkbox",
      },
      {
        id: "reverseCheck2",
        label: "Disabled reverse checkbox",
        disabled: true,
        defaultChecked: true,
      },
    ],
  },
];

export const CustomCheckboxData = [
  {
    text: "Use ",
    code: ".form-check-input ",
  },
  {
    text: "and ",
    code: "form-check-label ",
  },
  {
    text: "for checkbox. And filled checkbox used ",
    code: "checkbox-solid-*",
  },
  {
    text: " and bordered checkbox used ",
    code: "checkbox-*",
  },
];

export const BorderCheckboxData = [
  {
    color: "secondary",
    text: "Secondary - checkbox-secondary",
  },
  {
    color: "success",
    text: "Success - checkbox-secondary",
  },
];

export const CustomCheckboxList = [
  {
    id: 1,
    icon: "user",
    text: "User",
    defaultChecked: true,
  },
  {
    id: 2,
    icon: "tags",
    text: "Tags",
  },
  {
    id: 3,
    icon: "android",
    text: "Android",
  },
  {
    id: 4,
    icon: "eye-slash",
    text: "Hidden",
  },
  {
    id: 5,
    icon: "folder-open",
    text: "Folder",
  },
  {
    id: 6,
    icon: "paper-plane",
    text: "Send",
  },
  {
    id: 7,
    icon: "cloud-upload",
    text: "Upload",
  },
];

export const FillCheckboxList = [
  {
    id: 1,
    text: "Danger - checkbox-solid-danger",
    color: "danger",
  },
  {
    id: 2,
    text: "Info - checkbox-solid-info",
    color: "info",
  },
];

export const DefaultRadioData = [
  {
    text: "Use ",
    code: "form-check-input ",
  },
  {
    text: "and ",
    code: "form-check-label ",
  },
  {
    text: "for radios.",
  },
];

export const DefaultRadioDataList = [
  {
    title: "Disabled Radios",
    span: [
      {
        id: "flexRadioDisabled",
        label: "Disabled radio",
        disabled: true,
      },
      {
        id: "flexRadioCheckedDisabled",
        label: "Disabled checked radio",
        disabled: true,
        defaultChecked: true,
      },
    ],
  },
  {
    title: "Right Radios",
    className: "form-check-reverse",
    span: [
      {
        id: "flexRadioDefault3",
        label: "Default radio",
      },
      {
        id: "flexRadioCheckedDisabled1",
        label: "Disabled checked radio",
        disabled: true,
        defaultChecked: true,
      },
    ],
  },
];

export const ImageWithCheckboxData = [
  {
    text: "Use ",
    code: "form-check-input ",
  },
  {
    text: "and ",
    code: "form-check-label ",
  },
  {
    text: "for image checkbox.",
  },
];

export const ImageWithCheckboxDataList = [
  {
    id: "img-check-2",
    src: "2",
    label: "Checked Image",
    defaultChecked: true,
    alt: "tree",
  },
  {
    id: "img-check-3",
    src: "3",
    label: "Disable Image",
    disabled: true,
    alt: "flowers",
  },
  {
    id: "img-check-4",
    src: "4",
    label: "Disable Checked Image",
    alt: "rose-tea",
    disabled: true,
    defaultChecked: true,
  },
];

export const ImageWithRadioData = [
  {
    text: "Use ",
    code: "form-check-input ",
  },
  {
    text: "and ",
    code: "form-check-label ",
  },
  {
    text: "for image radio.",
  },
];

export const ImageWithRadioDataList = [
  {
    id: "img-radio-2",
    src: "6",
    label: "Checked Image",
    defaultChecked: true,
    alt: "tree",
  },
  {
    id: "img-radio-3",
    src: "7",
    label: "Disable Image",
    disabled: true,
    alt: "flowers",
  },
  {
    id: "img-radio-4",
    src: "8",
    label: "Disable Checked Image",
    alt: "rose-tea",
    disabled: true,
    defaultChecked: true,
  },
];

export const CustomRadioData = [
  {
    text: "Use the ",
    code: ".form-check-input ",
  },
  {
    text: "and ",
    code: ".form-check-label ",
  },
  {
    text: "for radios.",
  },
];

export const BorderedRadioData = [
  {
    id: "radio55",
    color: "success",
    text: "Roxo Theme ",
  },
  {
    id: "radio33",
    color: "warning",
    text: "Voxo Theme",
  },
  {
    id: "radio66",
    color: "info",
    text: "Zeta Theme",
  },
];

export const CustomRadioList = [
  {
    id: 1,
    icon: "eye-slash",
    text: "Hidden",
    defaultChecked: true,
  },
  {
    id: 2,
    icon: "folder-open",
    text: "Folder",
  },
  {
    id: 3,
    icon: "paper-plane",
    text: "Send",
  },
  {
    id: 4,
    icon: "user",
    text: "User",
  },
  {
    id: 5,
    icon: "trash-o",
    text: "Trash",
  },
  {
    id: 6,
    icon: "github",
    text: "Github",
  },
  {
    id: 7,
    icon: "play-circle",
    text: "Play",
  },
];

export const FillRadioList = [
  {
    id: 1,
    text: "Order history",
    color: "warning",
  },
  {
    id: 2,
    text: "Invoice",
    color: "danger",
  },
  {
    id: 3,
    text: "Wishlist",
    color: "info",
  },
];

export const DefaultSwitchData = [
  {
    text: "Use the ",
    code: ".form-switch",
  },
  {
    text: " and ",
    code: ".form-check-label ",
  },
  {
    text: "for switches.",
  },
];

export const DefaultSwitchDataList = [
  {
    title: "Disabled Switches",
    span: [
      {
        id: "flexSwitchCheckDisabled",
        label: "Disabled switch checkbox input",
        disabled: true,
      },
      {
        id: "flexSwitchCheckCheckedDisabled",
        label: "Disabled checked switch checkbox input",
        disabled: true,
        defaultChecked: true,
      },
    ],
  },
  {
    title: "Right Switches",
    className: "form-check-reverse",
    inputClass: "ms-2",
    span: [
      {
        id: "flexSwitchCheckReverse",
        label: "Reverse switch checkbox input",
      },
      {
        id: "flexSwitchCheckDisabled1",
        label: "Disabled switch checkbox input",
        disabled: true,
        defaultChecked: true,
      },
    ],
  },
];

export const InlineInputData = [
  {
    text: "Group checkboxes or radios on the same horizontal row by adding ",
    code: ".form-check-inline ",
  },
  {
    text: "to any",
    code: ".form-check.",
  },
];

export const InlineCheckboxData = [
  {
    id: "inlineCheckbox2",
    text: "II",
  },
  {
    id: "inlineCheckbox3",
    text: "III (disabled)",
    disabled: true,
  },
];

export const InlineRadioData = [
  {
    id: "inlineRadio2",
    text: "2",
  },
  {
    id: "inlineRadio3",
    text: "3 (disabled)",
    disabled: true,
  },
];

export const InlineSwitchData = [
  {
    id: "flexSwitchCheckDefault3",
  },
  {
    id: "flexSwitchCheckDisabled3",
    disabled: true,
  },
];

export const AnimatedButtonData = [
  {
    text: "Use the ",
    code: ".radio_animated ",
  },
  {
    text: "through animated checkbox and radios.",
  },
];

export const AnimatedPaymentData = [
  {
    id: "edo-ani1",
    text: "MasterCard",
  },
  {
    id: "edo-ani2",
    text: "Paypal",
    defaultChecked: true,
  },
  {
    id: "edo-ani13",
    text: "G-pay",
  },
  {
    id: "edo-ani6",
    text: " Bitpay",
  },
];

export const AnimatedSocialData = [
  {
    id: "chk-ani1",
    text: "Facebook",
  },
  {
    id: "chk-ani2",
    text: "Whatsapp",
    defaultChecked: true,
  },
  {
    id: "chk-ani4",
    text: "Twitter",
  },
];

export const BasicRadioCheckboxData = [
  {
    text: "Use the ",
    code: ".form-check-input ",
  },
  {
    text: "through display inline.",
  },
];

export const BasicRadioCheckboxDataList = [
  {
    id: "inline-2",
    text: "Gallery",
    defaultChecked: true,
  },
  {
    id: "inline-3",
    text: "Faq",
  },
  {
    id: "inline-4",
    text: "Email",
  },
  {
    id: "inline-5",
    text: "Icons",
  },
];

export const BasicRadioDataList = [
  {
    id: "radioinline2",
    text: "Tasks",
  },
  {
    id: "radioinline3",
    text: " To-do",
  },
  {
    id: "radioinline4",
    text: "Forms",
  },
  {
    id: "radioinline5",
    text: "Login",
  },
];

export const RadioToggleData = [
  {
    text: "The choice between these two approaches will depend on the type of toggle you are creating, and whether or not the toggle will make sense to users when announced as a checkbox or as an actual button. ",
    code: "[any one selected].",
  },
];

export const RadioToggleDataList = [
  {
    id: "option2",
    text: "Radio",
  },
  {
    id: "option3",
    text: "Disabled",
    disabled: true,
  },
  {
    id: "option4",
    text: "Radio",
  },
];

export const OutlineCheckboxData = [
  {
    text: "The choice between these two approaches will depend on the type of toggle you are creating, and whether or not the toggle will make sense to users when announced as a checkbox or as an actual button. ",
    code: "[multiple selected].",
  },
];

//input groups
export const ButtonAddonData = [
  {
    text: "Multiple add-ons are supported and can be mixed with buttons input versions.",
  },
];

export const CustomFormData = [
  {
    text: "Input groups include support for ",
    code: "custom selects and custom file inputs",
  },
  {
    text: ". Browser default versions of these are not supported.",
  },
];

export const PixelData = ["Tivo", "Cuba", "Roxo"];

export const ColorData = ["Yellow", "Red", "Orange"];

export const ChocolateData = ["Dark Chocolates", "Dairy Milk", "Kitkat"];

export const FavoriteThemeData = ["Oslo", "Koho", "Voxo"];

export const CustomeFileInputData = [
  {
    text: "Input groups include support for custom selects and custom ",
    code: "file uploads",
  },
  {
    text: ". Browser default versions of these are not supported.",
  },
];

export const ButtonWithDropdownData = [
  {
    text: "Use the",
    code: ".input-group ",
  },
  {
    text: "and ",
    code: "[aria-label='']",
  },
  {
    text: " through buttons with dropdowns",
  },
];

export const ButtonWithDropOne = ["Ecommerce", "Email", "Users", "Bookmarks"];

export const ButtonWithDropTwo = ["Starter kit", "Gallery", "Blog", "Maps"];

export const ButtonWithDropThird = ["Widgets", "Project", "Contacts", "Tasks"];

export const ButtonWithDropForth = ["To-Do", "FAQ", "Knowledgebase", "Support Ticket"];

export const SegmentButtonData = [
  {
    text: "Multiple add-ons are supported and can be mixed with",
    code: " dropdowns",
  },
  {
    text: " versions.",
  },
];

export const SegmentDataOne = ["Learning", "Editors", "Users", "Social App"];

export const SegmentDataTwo = ["Search Result", "Tasks", "Projects", "Animation"];

export const CheckAndRadioData = [
  {
    text: "Place any checkbox or radio option within an input group's addon instead of text. We recommend adding ",
    code: ".mt-0",
  },
  {
    text: " to the ",
    code: ".form-check-input",
  },
  {
    text: " when there's no visible text next to the input.",
  },
];

export const SizingDatas = [
  {
    text: "Add the relative form sizing classes to the",
    code: " .input-group",
  },
  {
    text: " itself and contents within will automatically resize—no need for repeating the form control size classes on each element.",
  },
];

export const MultipleInputData = [
  {
    text: "While multiple ",
    code: "<input>",
  },
  {
    text: " itself and contents within will automatically resize—no need for repeating the form control size classes on each element.",
    code: "<input>.",
  },
];

export const BasicInputGroupData = [
  {
    text: "lace one add-on or button on either side of an input. You may also place one on both sides of an input. Remember to place ",
    code: "<label>",
  },
  {
    text: "s outside the input group.",
  },
];

export const VariationOfAddonData = [
  {
    text: "Place one add-on or button on either side of an input. You may also place one on both sides of an input. Remember to place ",
    code: "<label>",
  },
  {
    text: "s outside the input group.",
  },
];

export const WrappingParagraph: string =
  "Input groups wrap by default via flex-wrap: wrap in order to accommodate custom form field validation within an input group. You may disable this with ";

//input-mask
export const InputMasksSubTitle: CardSubtitle[] = [
  {
    text: "Input mask used in form-validations,forms,card-details,and etc.",
  },
];

// mega option
export const VariationRadioData = [
  {
    text: "Use ",
    code: "radio ",
  },
  {
    text: "attribute through create variation of radio designs.",
  },
];

export const VariationRadioDataList = [
  {
    colClass: "col-md-6",
    title: "Select your payment method",
    child: [
      {
        id: 1,
        labelText: "BOB",
        image: "ecommerce/card.png",
        name: "radio1",
      },
      {
        id: 2,
        labelText: "MasterCard",
        image: "ecommerce/mastercard.png",
        check: "checked",
        name: "radio1",
        defaultChecked: true,
      },
      {
        id: 3,
        labelText: "Paypal",
        image: "ecommerce/paypal.png",
        name: "radio1",
      },
      {
        id: 4,
        labelText: "VISA",
        image: "ecommerce/visa.png",
        name: "radio1",
      },
    ],
  },
  {
    colClass: "col-md-6",
    title: "What are the most important things to learn about web design?",
    child: [
      {
        id: 5,
        labelText: "A. HTML",
        name: "radio2",
      },
      {
        id: 6,
        labelText: "B. CSS",
        name: "radio2",
      },
      {
        id: 7,
        labelText: "C. Javascript",
        defaultChecked: true,
        name: "radio2",
      },
      {
        id: 8,
        labelText: "D. Above the all",
        name: "radio2",
      },
    ],
  },
  {
    title: "Radios With Creative Options & SVG Icons",
    child: [
      {
        id: 9,
        labelText: "The notification icon displayed new messages.",
        icon: "notification",
        iconColor: "danger",
        name: "radio3",
      },
      {
        id: 10,
        labelText: "The download icon indicated completion.",
        icon: "stroke-calendar",
        iconColor: "success",
        name: "radio3",
      },
      {
        id: 11,
        labelText: "The tag icon allowed easy categorization.",
        icon: "tag",
        iconColor: "stroke-dark",
        check: "checked",
        name: "radio3",
        defaultChecked: true,
      },
      {
        id: 12,
        labelText: "The email icon was inaccessibly located.",
        icon: "stroke-email",
        iconColor: "primary",
        name: "radio3",
      },
    ],
  },
];

export const VariationCheckboxData = [
  {
    text: "We can create any creative design by using ",
    code: "(type='checkbox')",
  },
  {
    text: "attribute.",
  },
];

export const VariationCheckboxDataList = [
  {
    id: 1,
    color: "success",
    labelText: "Reading",
  },
  {
    id: 2,
    color: "success",
    labelText: "Watching TV",
    check: true,
  },
  {
    id: 3,
    color: "danger",
    labelText: "Listening to music",
  },
  {
    id: 4,
    color: "danger",
    labelText: "Playing video games",
  },
  {
    id: 5,
    color: "success",
    labelText: "Painting/Drawing",
  },
];

export const UpgradeVariationData = [
  {
    id: 1,
    text: "Mofi",
    sales: "270 Sales",
  },
  {
    id: 2,
    text: "Edmin",
    sales: "4.8K Sales",
  },
  {
    id: 3,
    text: "Multikart",
    sales: "2.6k Sales",
  },
  {
    id: 4,
    text: "Viho",
    sales: "2k Sales",
    check: true,
  },
];

export const MegaOptionDefaultData = [
  {
    text: "It's a default style for radio buttons.",
  },
];

export const DefaultFormData = [
  {
    id: 1,
    color: "primary",
    badgeTitle: "COD",
    digits: "50 INR",
    shipingText: "Estimated 2 Day Shipping ( Duties end tax may be due delivery )",
  },
  {
    id: 2,
    color: "secondary",
    badgeTitle: "Fast",
    digits: "100 INR",
    shipingText: "Estimated 1 Day Shipping ( Duties end tax may be due delivery )",
  },
];

export const WithoutBorderData = [
  {
    text: "By adding ",
    code: "plain-style ",
  },
  {
    text: "class to",
    code: " mega-inline",
  },
  {
    text: "you can archive this style.",
  },
];

export const WithoutBorderDataList = [
  {
    id: 1,
    color: "primary",
    badgeTitle: "$39",
    digits: "100 MBPS",
    plansText: "Plans for 2/4/6 months are offered to new clients.",
    check: true,
  },
  {
    id: 2,
    color: "secondary",
    badgeTitle: "$50",
    digits: "Hired",
    plansText: "Plans for 2 years projects offered to new clients.",
  },
];

export const SolidBorderStyleData = [
  {
    text: "Use the ",
    code: "offer-style ",
  },
  {
    text: "class to",
    code: " mega-inline",
  },
  {
    text: "you can archive this style.",
  },
];

export const SolidBorderStyleDataList = [
  {
    id: 1,
    image: "blog/img.png",
    spanText:
      "We provide end to end digital solutions, right from designing your website/application development: Domain, Web Hosting, Email Hosting Registration.",
  },
  {
    id: 2,
    image: "blog/blog.jpg",
    spanText:
      "When someone visits your homepage, your design should inspire them to stay. Therefore, your value proposition should be established on the homepage for visitors.",
  },
];

export const OfferBorderStyleData = [
  {
    text: "Use the ",
    code: "offer-style ",
  },
  {
    text: "class to",
    code: " mega-inline",
  },
  {
    text: " you can archive this style.",
  },
];

export const OfferBorderStyleDataList = [
  {
    id: 1,
    color: "primary",
    image: "email-template/11.jpg",
    spanText:
      "Fruits are an essential part of a healthy diet, and offer many health benefits. They're packed with vitamins, minerals, and fiber, which can help improve digestion.",
  },
  {
    id: 2,
    color: "primary",
    image: "email-template/10.jpg",
    spanText:
      "Flowers have long been used to express feelings and sentiments, and each bloom has its own distinct significance. For instance, while daisies signify innocence and purity.",
    check: true,
  },
];

export const InlineStyeData = [
  {
    text: "For Create inline megaoption add ",
    code: "mega-inline",
  },
  {
    text: " class in form tag",
  },
];

export const InlineStyeDataList = [
  {
    id: 1,
    color: "primary",
    badgeTitle: "COD",
    digits: "50 INR",
    shipingText: "Estimated 14-20 Day Shipping ( Duties end taxes may be due upon delivery )",
  },
  {
    id: 2,
    color: "secondary",
    badgeTitle: "Fast",
    digits: "100 INR",
    shipingText: "Estimated 1 Day Shipping ( Duties end tax may be due upon delivery )",
  },
  {
    id: 3,
    color: "secondary",
    badgeTitle: "Standard",
    digits: "80 INR",
    shipingText: "Estimated 3 Day Shipping ( Duties end taxes may be due upon delivery )",
  },
  {
    id: 4,
    color: "primary",
    badgeTitle: "Local",
    digits: "Free",
    shipingText: "Estimated 15 Day Shipping ( Duties end taxes may be due upon delivery )",
  },
];

export const VerticalStyleData = [
  {
    text: "Use ",
    code: "mega-vertical ",
  },
  {
    text: " class to create vertical alignments.",
  },
];

export const VerticalStyleDataList = [
  {
    megaTitle: "Delivery Option",
    child: [
      {
        id: 1,
        color: "primary",
        name: "radio5",
        mediaBodyClass: "megaoption-space",
        badgeTitle: "COD",
        digits: "50 INR",
        spanText: "Estimated 10 to 15 Day Shipping ( Duties end taxes may be due delivery )",
      },
      {
        id: 2,
        color: "secondary",
        name: "radio5",
        mediaBodyClass: "megaoption-space",
        badgeTitle: "Fast",
        digits: "100 INR",
        spanText: "Estimated 10 to 12 Day Shipping ( Duties end tax may be due delivery )",
      },
      {
        id: 3,
        color: "primary",
        name: "radio5",
        mediaBodyClass: "megaoption-space",
        badgeTitle: "Standard",
        digits: "80 INR",
        spanText: "Estimated 3 to 5 Day Shipping ( Duties end taxes may be due delivery )",
      },
      {
        id: 4,
        color: "secondary",
        name: "radio5",
        mediaBodyClass: "megaoption-space",
        badgeTitle: "Local",
        digits: "Free",
        spanText: "Estimated 3 to 5 Day Shipping ( Duties end taxes may be due upon delivery )",
        check: true,
      },
    ],
  },
  {
    megaTitle: "Buying Option",
    child: [
      {
        id: 5,
        color: "primary",
        cardClass: "mb-0",
        name: "radio7",
        badgeTitle: "CASIO",
        digits: "250 INR",
        check: true,
        spanClass: "rating-star-wrapper",
        star: [
          { id: 1, starClass: "txt-warning" },
          { id: 2, starClass: "txt-warning" },
          { id: 3, starClass: "txt-warning" },
          { id: 4, starClass: "txt-warning" },
          { id: 5, starClass: "txt-warning m-r-5" },
        ],
        spanText: "5 start rating",
      },
      {
        id: 6,
        color: "secondary",
        cardClass: "mb-0",
        name: "radio7",
        badgeTitle: "TIMEX",
        digits: "150 INR",
        spanClass: "rating-star-wrapper",
        star: [
          { id: 1, starClass: "txt-warning" },
          { id: 2, starClass: "txt-warning" },
          { id: 3 },
          { id: 4 },
          { id: 5, starClass: "m-r-5" },
        ],
        spanText: "2 start rating",
      },
    ],
  },
];

export const HorizontalStyleData = [
  {
    text: "Use ",
    code: "mega-horizontal",
  },
  {
    text: "class to create horizontal alignments.",
  },
];

export const HorizontalStyleDataList = [
  {
    megaTitle: "Delivery Option",
    child: [
      {
        id: 1,
        color: "primary",
        name: "radio22",
        mediaBodyClass: "megaoption-space",
        badgeTitle: "COD",
        digits: "50 INR",
        spanText: "Estimated 5 Day Shipping ( Duties end taxes may be due delivery )",
      },
      {
        id: 2,
        colClass: "offset-sm-3",
        color: "secondary",
        name: "radio22",
        mediaBodyClass: "megaoption-space",
        badgeTitle: "Fast",
        digits: "100 INR",
        spanText: "Estimated 1 Day Shipping ( Duties end tax may be due delivery )",
        check: true,
      },
    ],
  },
  {
    megaTitle: "Buying Option",
    child: [
      {
        id: 3,
        color: "primary",
        name: "radios23",
        badgeTitle: "BULOVA",
        digits: "250 INR",
        spanClass: "rating-star-wrapper",
        star: [
          { id: 1, starClass: "txt-warning" },
          { id: 2, starClass: "txt-warning" },
          { id: 3, starClass: "txt-warning" },
          { id: 4, starClass: "txt-warning" },
          { id: 5, starClass: "txt-warning m-r-5" },
        ],
        spanText: "5 start rating",
      },
      {
        id: 4,
        colClass: "offset-sm-3",
        cardClass: "mb-0",
        color: "secondary",
        name: "radios23",
        badgeTitle: "ZENITH",
        digits: "150 INR",
        check: true,
        spanClass: "rating-star-wrapper",
        star: [{ id: 1, starClass: "txt-warning" }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5, starClass: "m-r-5" }],
        spanText: "1 start rating",
      },
    ],
  },
];
