import { Href } from "@/constants";
import { CustomTourStep, ProfileDetail, SocialAction, SocialLink } from "@/types/bonusUi";

export const CardHeaderData = {
  UserProfile: {
    title: "Message Toasts",
    subTitle: `Use<code> position-fixed</code>  class to <code> [top/end/start/bottom]</code> toasts.`,
  },
};

export const ProfileDetails: ProfileDetail[] = [
  {
    icon: "fa-user",
    title: "Bio",
    value:
      "Over five years of experience creating visually attractive and user-friendly websites has given me a passion for creating unique and creative websites. skilled in fusing cutting-edge online technologies with beautiful design concepts to create amazing user experiences. robust history in front-end development, UI/UX, and graphic design. highly skilled at solving problems, has a keen eye for detail, and can collaborate with others in a hectic setting.",
    colClass: "col-12",
    extraClass: "mb-sm-3 step3",
    intro: "This is your profile bio",
  },
  {
    icon: "fa-envelope",
    title: "Email",
    value: "william@jourrapide.com",
    colClass: "col-lg-3 col-md-4 col-sm-6",
  },
  {
    icon: "fa-calendar",
    title: "Birthday Date",
    value: "02 January 2000",
    colClass: "col-lg-3 col-md-4 col-sm-6",
  },
  {
    icon: "fa-phone",
    title: "Contact Us",
    value: "India +91 123-456-7890",
    colClass: "col-lg-3 col-md-4 col-sm-6",
  },
  {
    icon: "fa-location-arrow",
    title: "Location",
    value: "B69 Libby Street Beverly Hills",
    colClass: "col-lg-3 col-md-4 col-sm-6",
    extraClass: "pb-0",
  },
];

export const SocialLinks: SocialLink[] = [
  {
    title: "Facebook",
    url: "https://www.facebook.com/",
    iconClass: "fa fa-facebook",
  },
  {
    title: "Google+",
    url: "https://accounts.google.com/",
    iconClass: "fa fa-google-plus",
  },
  {
    title: "X (Twitter)",
    url: "https://twitter.com/",
    iconClass: "fa fa-twitter",
  },
  {
    title: "Instagram",
    url: "https://www.instagram.com/",
    iconClass: "fa fa-instagram",
  },
  {
    title: "RSS",
    url: "https://rss.app/",
    iconClass: "fa fa-share",
  },
];

export const SocialActions: SocialAction[] = [
  {
    label: "Like",
    iconClass: "fa fa-heart",
    href: Href,
    borderRight: true,
  },
  {
    label: "Comment",
    iconClass: "fa fa-comments",
    href: Href,
    borderRight: true,
  },
  {
    label: "Share",
    iconClass: "fa fa-paper-plane",
    href: Href,
    borderRight: false,
  },
];

export const TourSteps: CustomTourStep[] = [
  {
    target: ".step1",
    content: "This is cuba profile image",
  },
  {
    target: ".step2",
    content: "Change cuba profile image here",
  },
  {
    target: ".step3",
    content: "This is your profile bio",
  },
  {
    target: ".step4",
    content: "This is your social details",
  },
  {
    target: ".step5",
    content: "This is your like-comment-share icons",
  },
];
