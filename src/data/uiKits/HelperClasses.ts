import { FontStyleItem, PaddingHelper } from "@/types/uiKits";

export const CardHeaderData = {
  StyledBorders: {
    title: "Styled Borders",
    subTitle: `Use different styles of borders, like <code>border radius, border-color, and border-width</code> use of any components.`,
  },
  VariationBordersDisplays: {
    title: "Variation of Borders and Displays",
    subTitle: `Use border utilities to add or remove an element's borders.`,
  },
  BackgroundColors: {
    title: "Background Colors",
    subTitle: `Use any component in a theme, use the colors <code>bg-* </code>and <code>alert-light-*.</code>`,
  },
  BorderColors: {
    title: "Border Colors",
    subTitle: `Use <code>b-*/ b-t-*/ b-b-*/ b-l-*/ b-r-* </code>class for borders.`,
  },
  ImagesSizes: {
    title: "Images Sizes",
    subTitle: ` Use <code>img-h-* </code>& <code> img-* </code> for image height and border radius for use <code>rounded-* / b-r-* / and rounded-pill </code>for border-radius images.`,
  },
  FontStyle: {
    title: "Font-style",
    subTitle: `Use font-style like: <code> f-s-* [normal / italic / oblique / initial / inherit]</code>.`,
  },
  FontWeight: {
    title: "Font Weight",
    subTitle: `Use font-weight classes like: <code>f-w-* [100 / 300 / 400 / 600 / 700 / 900]</code>.`,
  },
  TextColors: {
    title: "Text Colors",
    subTitle: `Use text color for <code>font-*</code> classes.`,
  },
  Padding: {
    title: "Padding",
    subTitle: `Use padding classes like: <code>p-* [10 / 15 / 20 / 25 / 30 / 35 / 40/ 45 / 50]</code>.`,
  },
  DashedBorder: {
    title: "Dashed Border",
    subTitle: `Use<code> b-width-*</code> and <code> border-s-dashed</code> to dashed border.`,
  },
  DottedBorder: {
    title: "Dotted Border",
    subTitle: `Use the<code> b-width-*</code> and <code> border-s-dotted</code> to dotted border.`,
  },
  GrooveBorder: {
    title: "Groove Border",
    subTitle: `Use the<code> b-width-*</code> and <code> border-s-groove</code> to groove border.`,
  },
  RidgeBorder: {
    title: "Ridge Border",
    subTitle: `Use the<code> b-width-*</code> and <code> border-s-inset</code> to ridge border.`,
  },
  OnlyOneSidePadding: {
    title: "Only One Side Padding",
    subTitle: `Use padding classes like: <code>p-l-* / p-r-* / p-t-* / p-b-*</code>.`,
  },
  Margins: {
    title: "Margins",
    subTitle: `Use margin classes like: <code>m-* [10 / 15 / 20 / 25 / 30 / 35 / 40 / 45 / 50]</code>.`,
  },
  JustOneSideMargin: {
    title: "Just One Side Margin",
    subTitle: `Use all around margin classes like: <code>m-l-* / m-r-* / m-t-* / m-b-*</code>.`,
  },
  FontSizes: {
    title: "Font Sizes",
    subTitle: `Use font-size for <code>f-* [14 / 16 / 18 / 20 / 22 / 24 / 26 / 28 / 30 / 32 / 34 / 36 / 38 / 40]</code>.`,
  },
};

export const BorderRadiusClasses: string[] = [
  "b-r-0",
  "b-r-1",
  "b-r-2",
  "b-r-3",
  "b-r-4",
  "b-r-5",
  "b-r-6",
  "b-r-7",
  "b-r-8",
  "b-r-9",
  "b-r-10",
];

export const BorderColorClasses: string[] = ["primary", "secondary", "success", "danger", "warning", "info", "dark"];

export const BorderWidthClasses: string[] = [
  "border-1",
  "border-2",
  "border-3",
  "border-4",
  "border-5",
  "border-6",
  "border-7",
  "border-8",
  "border-9",
  "border-10",
];

export const TextColorClasses: string[] = [
  "primary",
  "secondary",
  "success",
  "danger",
  "warning",
  "info",
  "dark",
  "light",
];

export const BorderSideClasses: string[] = ["border", "border-top", "border-bottom", "border-start", "border-end"];

export const BorderZeroClasses: string[] = [
  "border-0",
  "border-top-0",
  "border-end-0",
  "border-bottom-0",
  "border-start-0",
];

export const RoundedClasses: string[] = [
  "rounded",
  "rounded-top",
  "rounded-end",
  "rounded-bottom",
  "rounded-start",
  "rounded-pill",
  "rounded-circle",
  "rounded-0",
];

export const BackgroundColorClasses: string[] = [
  "bg-primary",
  "bg-secondary",
  "bg-success",
  "bg-danger",
  "bg-warning",
  "bg-info",
  "bg-dark",
  "bg-light",
];

export const AlertLightClasses: string[] = [
  "alert-light-primary",
  "alert-light-secondary",
  "alert-light-success",
  "alert-light-danger",
  "alert-light-warning",
  "alert-light-info",
  "alert-light-dark",
  "alert-light-light",
];

export const LightHelperClasses: string[] = ["light-card", "light-background"];

export const BorderFillClasses: string[] = [
  "b-primary",
  "b-t-primary",
  "b-b-primary",
  "b-l-primary",
  "b-r-primary",
  "b-secondary",
  "b-t-secondary",
  "b-b-secondary",
  "b-l-secondary",
  "b-r-secondary",
  "b-success",
  "b-t-success",
  "b-b-success",
  "b-l-success",
  "b-r-success",
  "b-danger",
  "b-t-danger",
  "b-b-danger",
  "b-l-danger",
  "b-r-danger",
  "b-warning",
  "b-t-warning",
  "b-b-warning",
  "b-l-warning",
  "b-r-warning",
  "b-info",
  "b-t-info",
  "b-b-info",
  "b-l-info",
  "b-r-info",
  "b-dark",
  "b-t-dark",
  "b-b-dark",
  "b-l-dark",
  "b-r-dark",
  "b-light",
  "b-t-light",
  "b-b-light",
  "b-l-light",
  "b-r-light",
];

export const ImageSizesData = [
  { width: 30, height: 30 },
  { width: 40, height: 40 },
  { width: 50, height: 50 },
  { width: 60, height: 60 },
  { width: 70, height: 70 },
  { width: 80, height: 80 },
  { width: 90, height: 90 },
  { width: 100, height: 100 },
];

export const ImageSizesWithRadiusData = [
  { width: 30, height: 30, className: "b-r-4" },
  { width: 40, height: 40, className: "rounded" },
  { width: 50, height: 50, className: "rounded-1" },
  { width: 60, height: 60, className: "rounded-2" },
  { width: 70, height: 70, className: "rounded-3" },
  { width: 80, height: 80, className: "rounded-4" },
  { width: 90, height: 90, className: "rounded-5" },
  { width: 100, height: 100, className: "rounded-pill" },
];

export const FontStyleData: FontStyleItem[] = [
  {
    className: "f-s-normal",
    label: "f-s-normal",
    text: "This is a f-s-normal font-style",
  },
  {
    className: "f-s-italic",
    label: "f-s-italic",
    text: "This is a f-s-italic font-style",
  },
  {
    className: "f-s-oblique",
    label: "f-s-oblique",
    text: "This is a f-s-oblique font-style",
  },
  {
    className: "f-s-initial",
    label: "f-s-initial",
    text: "This is a f-s-initial font-style",
  },
  {
    className: "f-s-inherit",
    label: "f-s-inherit",
    text: "This is a f-s-inherit font-style",
  },
];

export const FontWeightData: FontStyleItem[] = [
  {
    className: "f-w-100",
    text: "You can set light font weight heading f-w-100",
  },
  {
    className: "f-w-300",
    text: "You can set light font weight heading f-w-300",
  },
  {
    className: "f-w-400",
    text: "You can set light font weight heading f-w-400",
  },
  {
    className: "f-w-600",
    text: "You can set bolder font weight heading f-w-600",
  },
  {
    className: "f-w-700",
    text: "You can set bold font weight heading f-w-700",
  },
  {
    className: "f-w-900",
    text: "You can set bold font weight heading f-w-900",
  },
];

export const FontColorData: FontStyleItem[] = [
  {
    className: "font-primary",
    description: "This is a font-primary text used class as font-primary",
  },
  {
    className: "font-secondary",
    description: "This is a font-secondary text used class as font-secondary",
  },
  {
    className: "font-success",
    description: "This is a font-success text used class as font-success",
  },
  {
    className: "font-danger",
    description: "This is a font-danger text used class as font-danger",
  },
  {
    className: "font-warning",
    description: "This is a font-warning text used class as font-warning",
  },
  {
    className: "font-info",
    description: "This is a font-info text used class as font-info",
  },
  {
    className: "font-dark",
    description: "This is a font-dark text used class as font-dark",
  },
];

export const PaddingHelpers: FontStyleItem[] = [
  { className: "p-10", label: "p-10" },
  { className: "p-15", label: "p-15" },
  { className: "p-20", label: "p-20" },
  { className: "p-25", label: "p-25" },
  { className: "p-30", label: "p-30" },
  { className: "p-35", label: "p-35" },
  { className: "p-40", label: "p-40" },
  { className: "p-45", label: "p-45" },
  { className: "p-50", label: "p-50" },
];

export const OnlyPaddingHelpers: PaddingHelper[] = [
  { direction: "Left", classPrefix: "p-l" },
  { direction: "Right", classPrefix: "p-r" },
  { direction: "Top", classPrefix: "p-t" },
  { direction: "Bottom", classPrefix: "p-b" },
];

export const OnlyMarginHelpers: PaddingHelper[] = [
  { direction: "Left", classPrefix: "m-l" },
  { direction: "Right", classPrefix: "m-r" },
  { direction: "Top", classPrefix: "m-t" },
  { direction: "Bottom", classPrefix: "m-b" },
];

export const Sizes = [10, 15, 20, 25, 30, 35, 40, 45, 50];

export const FontSize: number[] = [14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40];
