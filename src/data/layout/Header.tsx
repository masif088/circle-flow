import { FileText, Mail, Settings, User } from "react-feather";

// Notifications
export const NotificationItems = [
  {
    id: 1,
    color: "primary",
    text: "Delivery processing",
  },
  {
    id: 2,
    color: "success",
    text: "Order Complete",
  },
  {
    id: 3,
    color: "secondary",
    text: "Tickets Generated",
  },
  {
    id: 4,
    color: "warning",
    text: "Delivery Complete",
  },
];

// ChatHeader
export const ChatHeaderItems = [
  {
    id: 1,
    image: "1.jpg",
    text: "Hello.how are you?",
  },
  {
    id: 2,
    image: "3.jpg",
    text: "Hi, i'm fine.what about you?",
  },
  {
    id: 3,
    image: "1.jpg",
    text: "I am facing js issue can you help me?",
  },
  {
    id: 4,
    image: "3.jpg",
    text: "Sure, i will help you.",
  },
];

// CartHeader
export const CartHeaderItems = [
  {
    id: 1,
    image: "other-images/cart-img.jpg",
    name: "Furniture Chair for Home",
    price: 12.45,
    quantity: 2,
  },
  {
    id: 2,
    image: "other-images/cart-img1.jpg",
    name: "Rest Well Chair",
    price: 49.0,
    quantity: 1,
  },
];

// Profile
export const ProfileHeaderItems = [
  {
    id: 1,
    link: `/users/user_profile`,
    icon: <User />,
    text: "Account",
  },
  {
    id: 2,
    link: `/applications/letter-box`,
    icon: <Mail />,
    text: "Inbox",
  },
  {
    id: 3,
    link: `applications/task`,
    icon: <FileText />,
    text: "Taskboard",
  },
  {
    id: 4,
    link: `applications/users/edit-profile`,
    icon: <Settings />,
    text: "Settings",
  },
];

// header languages data
export const LanguagesItems = [
  {
    data: "en",
    language: "English",
    countryCode: "us",
    subtitle: "(US)",
  },
  {
    data: "de",
    language: "Deutsch",
    countryCode: "de",
  },
  {
    data: "es",
    language: "Español",
    countryCode: "es",
  },
  {
    data: "fr",
    language: "Français",
    countryCode: "fr",
  },
  {
    data: "pt",
    language: "Português",
    countryCode: "pt",
    subtitle: "(BR)",
  },
  {
    data: "cn",
    language: "简体中文",
    countryCode: "cn",
  },
  {
    data: "ae",
    language: "لعربية",
    countryCode: "ae",
    subtitle: "(ae)",
  },
];
