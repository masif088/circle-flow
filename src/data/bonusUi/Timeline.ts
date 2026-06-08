import { HorizontalTimelineType, TimelineEvent } from "@/types/bonusUi";

export const CardHeaderData = {
  AnimatedTimeline: {
    title: "Animated Timeline",
    subTitle: `Use <code> animated-timeline</code> class to your animated timeline.`,
  },
  BasicTimeline: {
    title: "Basic Timeline",
    subTitle: `Use <code>timeline-dot-*</code> class to a square style timeline.`,
  },
  HoverTimeline: {
    title: "Hovering Timeline",
    subTitle: ` Use<code> square-timeline </code> main class to create new variations of the timeline.`,
  },
  VariationTimeline: {
    title: "Variation Timeline",
    subTitle: `Use <code> activity-dot-* </code>class to create rounded animations on the timeline.`,
  },
  HorizontalTimeline: {
    title: "Horizontal Timeline",
    subTitle: `Use<code> event-list </code>and <code>events</code> classes to create a new horizontal timeline.`,
  },
  HalfRoundedTimeline: {
    title: "Half Rounded Timeline",
    subTitle: `Use <code> rounded-timeline</code> class to your rounded timeline.`,
  },
};

export const TimelineData = [
  {
    year: 2024,
    events: [
      {
        title: "Project Cuba",
        description: "The goal of this January initiative was to enhance the online theme experience for customers.",
      },
      {
        title: "Development",
        description: "Marked the beginning of the development phase.",
      },
      {
        title: "Launch Theme",
        description: "Official launch and ongoing quality control checks.",
      },
    ],
  },
  {
    year: 2023,
    events: [
      {
        title: "Viho Goal",
        description: "Project viho was introduced in May with the goal of improving tools for internal communication.",
      },
      {
        title: "Planning",
        description: "Creating a team and planning the project.",
      },
      {
        title: "Training",
        description: "Training sessions and rollout to all workers.",
      },
    ],
  },
  {
    year: 2022,
    events: [
      {
        title: "Goal",
        description:
          "The goal of project tivo, which was introduced in January, is to improve consumer interaction through a mobile app.",
      },
      {
        title: "Project Launch",
        description: "Market study and project launch in January.",
      },
      {
        title: "Official App",
        description: "Marketing campaign and official app launch.",
      },
    ],
  },
  {
    year: 2021,
    events: [
      {
        title: "Project Zeta",
        description: "Dedicated to improving cybersecurity, it was launched in August.",
      },
      {
        title: "Vulnerability Analysis",
        description: "Vulnerability analysis and security audit and the application of improved security protocols.",
      },
      {
        title: "Program",
        description: "Programmes for employees and ongoing observation.",
      },
    ],
  },
];

export const BasicTimeLineData = [
  {
    class: "primary",
    date: "2 Feb 2024",
    time: "7:00 AM",
    title: "Conference with client",
    text: "At noon today, there will be a meeting with a UK client.",
  },
  {
    class: "secondary",
    date: "22 March 2024",
    time: "3:45 PM",
    title: "Discussion with marketing Team",
    text: "discussion with the marketing staff on the success of the most recent project<",
  },
  {
    class: "success",
    date: "16 May 2024",
    time: "1:22 AM",
    title: "Invest in a new hosting plan",
    text: "today at 2 pm AM, purchase a new hosting package as agreed upon with the management team.",
  },
  {
    class: "warning",
    date: "23 Nov 2024",
    time: "6:56 AM",
    title: "Discussion with designer team",
    text: "discussion with the designer employee on the success of the most recent project.",
  },
  {
    class: "info",
    date: "12 Dec 2024",
    time: "12:05 AM",
    title: "Discussion with new theme launch ",
    text: "discussion with the how many themes made in our portfolio.",
  },
  {
    class: "danger",
    date: "02 Jan 2024",
    time: "6:56 AM",
    title: "Purchase new chairs for office ",
    text: "online purchase new chairs for office",
  },
];

export const HoverMeetupData = [
  {
    id: 1,
    image: "4.jpg",
    name: "Lillian J. Goodfellow",
    number: "239-664-7751",
  },
  {
    id: 2,
    image: "7.jpg",
    name: "Carolyn A. Sutton",
    number: "218-793-6609",
  },
];

export const HorizontalTimelineData: HorizontalTimelineType[] = [
  {
    id: 1,
    mainClass: "timeline-border",
    child: [
      {
        id: 1,
        colClass: "col-sm-6",
        color: "secondary",
        date: "1 Jan",
        header: "Conference",
        paragraph: "Conferences are intended to bring individuals with similar interests together to discuss problems.",
        verticalLine1: "vertical-line",
      },
      {
        id: 2,
        colClass: "col-sm-6",
        color: "primary",
        date: "4 Feb",
        header: "Meet-up",
        paragraph: "You may connect with males from all around the world using the friend-forward.",
        verticalLine1: "vertical-line",
      },
      {
        id: 3,
        colClass: "horizontal-timeline",
        color: "secondary",
        date: "22 March",
        header: "Meeting",
        paragraph:
          "If several languages coalesce the grammar of the resulting simple and regular social networking platform.",
        verticalLine1: "vertical-line",
      },
    ],
  },
  {
    id: 2,
    mainClass: "border-0",
    child: [
      {
        id: 1,
        colClass: "col-sm-6",
        verticalLine2: "vertical-line",
        color: "primary",
        date: "4 Jan",
        header: "Conference",
        paragraph: "A gathering of two or more people to talk about issues of interest.",
      },
      {
        id: 2,
        colClass: "col-sm-6",
        verticalLine2: "vertical-line",
        color: "secondary",
        date: "22 March",
        header: "Meeting",
        paragraph:
          "If several languages coalesce the grammar of the resulting simple and regular social networking platform.",
      },
      {
        id: 3,
        colClass: "horizontal-timeline",
        verticalLine2: "vertical-line",
        color: "primary",
        date: "7 Dec",
        header: "Launch Theme",
        paragraph: "Responsive Website is the approach that suggests website design and development should respond.",
      },
    ],
  },
];

export const TimelineList: TimelineEvent[] = [
  {
    date: "15 Dec",
    icon: "fa fa-home",
    badge: "app-ideas",
    badgeClass: "bg-danger",
    title: "Established new the app-ideas repository.",
    description:
      "developers who are just beginning their learning process. those who often concentrate on developing programmes with a user interface.",
    position: "left",
  },
  {
    date: "22 Oct",
    icon: "fa fa-code-fork",
    badge: "Blog",
    badgeClass: "bg-warning",
    title: "Implemented the program for weekly code challenges.",
    description:
      "You can improve your understanding of programming and problem-solving techniques by taking on challenges.",
    position: "right",
  },
  {
    date: "10 Jul",
    icon: "fa fa-tencent-weibo",
    badge: "Designer",
    badgeClass: "bg-primary",
    title: "Research about most recent design trends.",
    description:
      "With our extensive analysis of the most recent design trends, discover the cutting edge of web aesthetics.",
    position: "left",
  },
  {
    date: "18 May",
    icon: "fa fa-modx",
    badge: "Latest",
    badgeClass: "bg-success",
    title: "Freelance UX designer",
    description:
      "Our professionals improve the usability and engagement of your website by creating user-friendly interfaces and user-centered designs, resulting in an unmatched online experience.",
    position: "right",
  },
  {
    date: "10 Feb",
    icon: "fa fa-file-audio-o",
    badge: "Audio testing",
    badgeClass: "bg-primary",
    title: "Musical trends and predictability",
    description:
      "So, the next time you listen to music, you might or might not consider how it's actively altering your mood.",
    audioSrc: "../assets/audio/horse.ogg",
    position: "left",
  },
  {
    date: "01 Jan",
    icon: "fa fa-group",
    badge: "Meet-up",
    badgeClass: "bg-success",
    title: "Web-designer's meet-up",
    description:
      "Find nearby web designers to network with! A Web Design Meetup is a place where you can discuss tools.",
    position: "right",
  },
];
