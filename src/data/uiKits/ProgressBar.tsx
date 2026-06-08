import {
  MultiProgressBarRow,
  PositionedButton,
  ProgressBarItem,
  ProgressStep,
  StepItem,
  StripedProgressBarItem,
} from "@/types/uiKits";
import { CheckCircle, Database, Home, Star, User } from "react-feather";

export const CardHeaderData = {
  InitialProgressBars: {
    title: "Initial Progress Bars",
    subTitle: `Progress components are built with two HTML elements, some CSS to set the width, and a few attributes.We use the <code> progress </code>as a wrapper to indicate the max value of the progress bar. The <code> progress-bar </code>requires an inline style, utility class, or custom CSS to set their width.`,
  },
  StripedProgressBars: {
    title: "Striped Progress Bars",
    subTitle: `Add <code> progress-bar-striped</code> to any <code> progress-bar </code> to apply a stripe via CSS gradient over the progress bar's background color Using CSS Effects.`,
  },
  AnimatedProgressBars: {
    title: "Animated Progress Bars",
    subTitle: `The striped gradient can also be animated. Add <code> progress-bar-animated</code> to<code> progress-bar</code> to animate the stripes right to left via CSS3 animations.`,
  },
  MultipleBars: {
    title: "Multiple Bars",
    subTitle: `Include multiple progress bars in a progress component if you need.`,
  },
  ProgressNumberSteps: {
    title: "Progress with Number Steps",
    subTitle: `Use the <code> position-absolute </code>to set progress numbers steps.`,
  },
  CustomProgressBars: {
    title: "Custom Progress Bars",
    subTitle: `Use the <code> progress-bar-animated </code>and <code> progress-bar-striped </code>to animate the stripes right to left.`,
  },
  SmallProgressBars: {
    title: "Small Progress Bars",
    subTitle: `Use <code> sm-progress-bar</code> class to change progress size to small.`,
  },
  LargeProgressBars: {
    title: "Large Progress Bars",
    subTitle: `Use <code> lg-progress-bar</code> class to change progress size to large.`,
  },
  CustomHeightProgressBars: {
    title: "Custom Height Progress Bars",
    subTitle: `Set a height value on the <code> progress-bar</code>, so if you change that value the outer<code> progress</code> will automatically resize accordingly.`,
  },
  StepProgressbar: {
    title: "Step Progressbar",
    subTitle: `Use <code> step-progress-wrapper</code> class to make step progressbar.`,
  },
};

export const ProgressBars: ProgressBarItem[] = [
  {
    percent: 0,
    textVisible: false,
    className: "",
  },
  {
    percent: 25,
    textVisible: true,
    className: "primary",
  },
  {
    percent: 50,
    textVisible: true,
    className: "secondary",
  },
  {
    percent: 75,
    textVisible: true,
    className: "success",
  },
  {
    percent: 100,
    textVisible: true,
    className: "info",
  },
];

export const ProgressBarsStriped: StripedProgressBarItem[] = [
  {
    percent: 10,
    className: "primary",
  },
  {
    percent: 25,
    className: "warning",
  },
  {
    percent: 50,
    className: "danger",
  },
  {
    percent: 75,
    className: "success",
  },
];

export const MultiProgressBarRows: MultiProgressBarRow[] = [
  {
    segments: [
      { percent: 30, className: "primary", ariaValueNow: 30 },
      { percent: 20, className: "secondary", ariaValueNow: 20 },
      { percent: 15, className: "success", ariaValueNow: 15 },
    ],
  },
  {
    segments: [
      { percent: 10, className: "primary", ariaValueNow: 10 },
      { percent: 10, className: "secondary", ariaValueNow: 30 },
      { percent: 10, className: "success", ariaValueNow: 20 },
      { percent: 10, className: "info", ariaValueNow: 15 },
      { percent: 10, className: "warning", ariaValueNow: 15 },
      { percent: 10, className: "danger", ariaValueNow: 15 },
      { percent: 10, className: "primary", ariaValueNow: 15 },
      { percent: 10, className: "light", ariaValueNow: 15 },
    ],
  },
];

export const PositionedButtons: PositionedButton[] = [
  {
    text: "1",
    color: "primary",
    className: "position-absolute top-0 start-0 translate-middle rounded-circle",
  },
  {
    text: "2",
    color: "primary",
    className: "position-absolute top-0 start-50 translate-middle rounded-circle",
  },
  {
    text: "3",
    color: "light",
    className: "progress-btn position-absolute top-0 start-100 translate-middle rounded-circle",
  },
];

export const ProgressSteps: ProgressStep[] = [
  {
    label: "0% Getting Started",
    percent: 0,
  },
  {
    label: "30% Getting Uploading...",
    percent: 30,
    bgClass: "primary",
  },
  {
    label: "60% Getting Pause...",
    percent: 60,
    bgClass: "secondary",
  },
  {
    label: "70% Getting Uploading...",
    percent: 70,
    bgClass: "success",
  },
  {
    label: "100% Completed",
    percent: 100,
    bgClass: "dark",
  },
];

export const DataProgress = [
  { label: "30 MB Data", percent: 30 },
  { label: "50 MB Data", percent: 50 },
  { label: "75 MB Data", percent: 75 },
  { label: "90 MB Data", percent: 90 },
];

export const LargeProgressData = [
  { percent: 25, bgClass: "primary" },
  { percent: 50, bgClass: "secondary" },
  { percent: 75, bgClass: "success" },
  { percent: 100, bgClass: "info" },
];

export const CustomHeightProgressData = [
  { height: 1, percent: 25, bgClass: "primary" },
  { height: 5, percent: 50, bgClass: "warning" },
  { height: 11, percent: 75, bgClass: "danger" },
  { height: 19, percent: 100, bgClass: "info" },
];

export const StepProgressItems: StepItem[] = [
  { icon: <User className="bookmark-search" />, stepClass: "first", number: 1, label: "Profile", isActive: true },
  { icon: <Database className="bookmark-search" />, stepClass: "second", number: 2, label: "Finance", isActive: true },
  { icon: <Home className="bookmark-search" />, stepClass: "third", number: 3, label: "Property", isActive: true },
  { icon: <Star className="bookmark-search" />, stepClass: "fourth", number: 4, label: "Review", isActive: false },
  {
    icon: <CheckCircle className="bookmark-search" />,
    stepClass: "fifth",
    number: 5,
    label: "Authorization",
    isActive: false,
  },
];
