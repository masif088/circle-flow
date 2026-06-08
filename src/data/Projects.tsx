import { ImagePath } from "@/constants";
import {
  ActivityUpdate,
  BudgetDetailsDataType,
  FileAction,
  FileItem,
  FileType,
  FlowchartImage,
  NotificationFourImagesType,
  ProjectData,
  ProjectHeadProps,
  ProjectListDataType,
  ProjectNavDataType,
  SimpleTab,
  StatusPendingItem,
  StatusProps,
  Task,
  TeamDataType,
  UserListItem,
} from "@/types/projects";
import { ApexOptions } from "apexcharts";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { TableColumn } from "react-data-table-component";
import { Button } from "reactstrap";

export const ProjectsNavData: ProjectNavDataType[] = [
  {
    id: 1,
    icon: "project-search",
    title: "Summary",
  },
  {
    id: 2,
    icon: "project-target",
    title: "Status",
  },
  {
    id: 3,
    icon: "project-badget",
    title: "Finance",
  },
  {
    id: 4,
    icon: "project-users",
    title: "Team",
  },
  {
    id: 5,
    icon: "stroke-files",
    title: "Attachment",
  },
  {
    id: 6,
    icon: "stroke-activity",
    title: "Activity",
  },
];

export const ProjectRadialBarChart: ApexOptions = {
  chart: {
    height: 350,
    type: "radialBar",
  },
  plotOptions: {
    radialBar: {
      dataLabels: {
        name: {
          fontSize: "22px",
        },
        value: {
          fontSize: "16px",
        },
        total: {
          show: true,
          label: "Total",
          formatter: () => "249",
        },
      },
    },
  },
  series: [70, 80, 92],
  labels: ["Pending", "In Progress", "Completed"],
  responsive: [
    {
      options: {
        chart: {
          height: 250,
        },
        legend: {
          show: false,
        },
        plotOptions: {
          radialBar: {
            dataLabels: {
              name: {
                offsetY: -1,
              },
              value: {
                offsetY: 4,
              },
            },
          },
        },
      },
    },
  ],
  colors: ["#7366FF", "#54BA4A", "#ffb829"],
};

export const Tasks: Task[] = [
  {
    id: "appointment",
    lineClass: "l-line-primary",
    checkboxClass: "checkbox-primary",
    title: "Establish a project plan",
    description: "Divide the project manageable phases",
  },
  {
    id: "getherInfo",
    lineClass: "l-line-secondary",
    checkboxClass: "checkbox-secondary",
    title: "Gathering Info",
    description: "Establish a budget for project costs",
  },
  {
    id: "development",
    lineClass: "l-line-success",
    checkboxClass: "checkbox-success",
    title: "Track & keep an eye on progress",
    description: "Development task",
  },
  {
    id: "projectTermination",
    lineClass: "l-line-warning",
    checkboxClass: "checkbox-warning",
    title: "Project Termination",
    description: "Records and files for upcoming use",
  },
];

export const ProjectsPendingData: ProjectData[] = [
  {
    projectName: "Terraform",
    projectHead: {
      img: "dashboard-9/user/1.png",
      name: "Eleanor Pena",
      email: "Elea.pena@crzq7.edu",
    },
    priority: "High",
    dueDate: "15,May 2024",
    status: "In Progress",
  },
  {
    projectName: "GearVibe",
    projectHead: {
      img: "dashboard-9/user/2.png",
      name: "Mae Golden",
      email: "mae.golden@crz3q.edu",
    },
    priority: "Medium",
    dueDate: "10,June 2024",
    status: "Pending",
  },
  {
    projectName: "CloudCraze",
    projectHead: {
      img: "dashboard-9/user/3.png",
      name: "Emily Park",
      email: "emily.park@crezq4.edu",
    },
    priority: "Low",
    dueDate: "16,May 2024",
    status: "Pending",
  },
  {
    projectName: "PrimePulse",
    projectHead: {
      img: "dashboard-9/user/4.png",
      name: "Jacob Jones",
      email: "jacob.jonesl@crzd3.edu",
    },
    priority: "High",
    dueDate: "02,Nov 2024",
    status: "In Progress",
  },
  {
    projectName: "ShiftSwift",
    projectHead: {
      img: "dashboard-9/user/5.png",
      name: "Robert Fox",
      email: "robert.fox@crzs2.edu",
    },
    priority: "Medium",
    dueDate: "06,Dec 2024",
    status: "In Progress",
  },
  {
    projectName: "Solar Sphere",
    projectHead: {
      img: "dashboard-11/user/1.jpg",
      name: "Eriko Fonsa",
      email: "eriko.fonsa@crzq8.edu",
    },
    priority: "High",
    dueDate: "17,Feb 2024",
    status: "In Progress",
  },
  {
    projectName: "Grow Green",
    projectHead: {
      img: "dashboard-11/user/9.jpg",
      name: "Cody Fisher",
      email: "cody.fisher@crz3r.edu",
    },
    priority: "Low",
    dueDate: "06,Mar 2024",
    status: "Pending",
  },
  {
    projectName: "Green Horizon",
    projectHead: {
      img: "dashboard-11/user/11.jpg",
      name: "Alexis Taylor",
      email: "alexis.taylor@crzf8.edu",
    },
    priority: "High",
    dueDate: "03,Apr 2024",
    status: "In Progress",
  },
];

const ProjectHead = ({ item }: ProjectHeadProps) => {
  return (
    <div className="common-flex align-items-center">
      <Image
        className="img-fluid rounded-circle"
        src={`${ImagePath}/${item.img}`}
        alt="user"
        width={40}
        height={40}
        unoptimized
      />
      <div>
        <Link className="c-light" href="#!">
          {item.name}
        </Link>
        <p className="mb-0 c-o-light">{item.email}</p>
      </div>
    </div>
  );
};

const Status = ({ item }: StatusProps) => {
  const [color, setColor] = useState("");
  useEffect(() => {
    if (item == "In Progress") {
      setColor("success");
    } else if (item == "Pending") {
      setColor("warning");
    }
  }, [item]);

  return (
    <Button color={`light-${color}`} className={`button-light-${color} txt-${color}`}>
      {item}
    </Button>
  );
};

export const ProjectsPendingColumns: TableColumn<ProjectData>[] = [
  {
    name: "Project Name",
    selector: (row: ProjectData) => row.projectName,
    sortable: true,
    wrap: true,
    grow: 1,
  },
  {
    name: "Project Head",
    selector: (row: ProjectData) => row.projectHead.name,
    cell: (row: ProjectData) => <ProjectHead item={row.projectHead} />,
    sortable: true,
    wrap: true,
    grow: 3,
  },
  {
    name: "Priority",
    selector: (row: ProjectData) => `${row.priority}`,
    sortable: true,
    wrap: true,
    grow: 1,
  },
  {
    name: "Due Date",
    selector: (row: ProjectData) => row.dueDate,
    sortable: true,
    wrap: true,
    grow: 1,
  },
  {
    name: "Status",
    cell: (row: ProjectData) => <Status item={row.status} />,
    wrap: true,
    grow: 2,
  },
];

export const TaskOverviewData: ApexOptions = {
  series: [
    {
      name: "Incomplete",
      data: [78, 55, 55, 22, 22, 37, 37, 51, 51, 32, 32, 18],
    },
    {
      name: "Completed",
      data: [3, 22, 42, 42, 33, 32, 18, 18, 48, 48, 70, 70],
    },
  ],
  chart: {
    type: "area",
    height: 363,
    toolbar: { show: false },
    stacked: false,
    dropShadow: {
      enabled: true,
      top: 8,
      left: 0,
      blur: 6,
      opacity: 0.4,
    },
  },
  stroke: {
    curve: "smooth", 
    lineCap: "butt",
    width: 2,
  },
  xaxis: {
    type: "category",
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    tickAmount: 12,
    labels: {
      style: {
        colors: "#666",
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        fontWeight: 400,
      },
    },
    axisTicks: { show: false },
    axisBorder: { show: false },
    tooltip: { enabled: false },
  },
  yaxis: {
    min: 0,
    max: 95,
    tickAmount: 6,
    labels: {
      formatter: (val) => Math.round(val).toString(),
      style: {
        colors: "#666",
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        fontWeight: 400,
      },
    },
  },
  dataLabels: {
    enabled: false,
  },
  legend: {
    show: false,
  },
  grid: {
    show: true,
    borderColor: "#e6e9eb",
    strokeDashArray: 3,
    position: "back",
    xaxis: { lines: { show: true } },
    yaxis: { lines: { show: true } },
  },
  colors: ["#7366FF", "#54BA4A"],
  fill: {
    type: "gradient",
    gradient: {
      shade: "light",
      type: "vertical",
      shadeIntensity: 0.1,
      inverseColors: false,
      opacityFrom: 0.2,
      opacityTo: 0.2,
      stops: [0, 100],
    },
  },
  markers: {
    size: 0,
    strokeWidth: 0,
    hover: { size: 7 },
    discrete: [
      {
        seriesIndex: 0,
        dataPointIndex: 3,
        fillColor: "#7366FF",
        strokeColor: "#fff",
        size: 6,
      },
      {
        seriesIndex: 1,
        dataPointIndex: 3,
        fillColor: "#54BA4A",
        strokeColor: "#fff",
        size: 6,
      },
    ],
  },
  tooltip: {
    enabled: true,
    shared: true,
    intersect: false,
  },
  responsive: [
    {
      breakpoint: 1875,
      options: { xaxis: { tickAmount: 6 } },
    },
    {
      breakpoint: 1661,
      options: { chart: { height: 345 } },
    },
    {
      breakpoint: 1400,
      options: { chart: { height: 225 } },
    },
  ],
};

export const RecentActivityNavData: SimpleTab[] = [
  {
    id: 1,
    title: "Su",
    number: "24",
  },
  {
    id: 2,
    title: "Mo",
    number: "25",
  },
  {
    id: 3,
    title: "Tu",
    number: "26",
  },
  {
    id: 4,
    title: "We",
    number: "27",
  },
  {
    id: 5,
    title: "Thu",
    number: "28",
  },
  {
    id: 6,
    title: "Fri",
    number: "29",
  },
];

export const ActivityUpdatesSun: ActivityUpdate[] = [
  {
    id: 1,
    title: "Make a new landing page",
    author: "Cody Fisher",
    authorLink: "#!",
    timeAgo: "10 min ago",
    duration: "02:00",
    icon: "clock",
  },
  {
    id: 2,
    title: "Client visit",
    author: "Marvin Lie",
    authorLink: "#!",
    timeAgo: "12 min ago",
    duration: "05:00",
    icon: "clock",
  },
  {
    id: 3,
    title: "Email marketing automation",
    author: "Emily Park",
    authorLink: "#!",
    timeAgo: "18 min ago",
    duration: "08:00",
    icon: "clock",
  },
];

export const ActivityUpdatesMon: ActivityUpdate[] = [
  {
    id: 1,
    title: "Marketing and client meeting",
    author: "Caleb Riv",
    authorLink: "#!",
    timeAgo: "11 min ago",
    duration: "08:00",
    icon: "clock",
  },
  {
    id: 2,
    title: "Make a creating an account profile",
    author: "Nareha Ail",
    authorLink: "#!",
    timeAgo: "18 min ago",
    duration: "10:00",
    icon: "clock",
  },
  {
    id: 3,
    title: "Web development and ui/ux design",
    author: "Sneha Shah",
    authorLink: "#!",
    timeAgo: "22 min ago",
    duration: "13:00",
    icon: "clock",
  },
  {
    id: 4,
    title: "Brand Logo design",
    author: "Manish Pie",
    authorLink: "#!",
    timeAgo: "28 min ago",
    duration: "15:30",
    icon: "clock",
  },
];

export const ActivityUpdatesTue: ActivityUpdate[] = [
  {
    id: 1,
    title: "Social media graphic design & ads",
    author: "Caryl Kauth",
    authorLink: "#!",
    timeAgo: "02 min ago",
    duration: "02 :45",
    icon: "clock",
  },
  {
    id: 2,
    title: "Website usability testing",
    author: "Alexis Taylor",
    authorLink: "#!",
    timeAgo: "05 min ago",
    duration: "07 :30",
    icon: "clock",
  },
  {
    id: 3,
    title: "SEO optimization",
    author: "Eriko Fonsa",
    authorLink: "#!",
    timeAgo: "08 min ago",
    duration: "11 :50",
    icon: "clock",
  },
];

export const ActivityUpdatesWed: ActivityUpdate[] = [
  {
    id: 1,
    title: "Analyzing competitor strategies",
    author: "Jacob Jones",
    authorLink: "#!",
    timeAgo: "06 min ago",
    duration: "01 :20",
    icon: "clock",
  },
  {
    id: 2,
    title: "Lead generation",
    author: "Lily Mccoy",
    authorLink: "#!",
    timeAgo: "12 min ago",
    duration: "03:00",
    icon: "clock",
  },
  {
    id: 3,
    title: "Prototypes for user feedback",
    author: "Robert Fox",
    authorLink: "#!",
    timeAgo: "18 min ago",
    duration: "07 :50",
    icon: "clock",
  },
  {
    id: 4,
    title: "Brand promotion",
    author: "Fran Loain",
    authorLink: "#!",
    timeAgo: "20 min ago",
    duration: "02:10",
    icon: "clock",
  },
];

export const ActivityUpdatesThu: ActivityUpdate[] = [
  {
    id: 1,
    title: "Website chatbot setup",
    author: "Loie Fenter",
    authorLink: "#!",
    timeAgo: "01 min ago",
    duration: "06 :20",
    icon: "clock",
  },
  {
    id: 2,
    title: "Video content creation",
    author: "Anna Catmire",
    authorLink: "#!",
    timeAgo: "15 min ago",
    duration: "03 :00",
    icon: "clock",
  },
];

export const ActivityUpdatesFrd: ActivityUpdate[] = [
  {
    id: 1,
    title: "Chatbot meeting",
    author: "Edwin Hogan",
    authorLink: "#!",
    timeAgo: "25 min ago",
    duration: "17 :30",
    icon: "clock",
  },
  {
    id: 2,
    title: "Hosting online contests",
    author: "Ralph Water",
    authorLink: "#!",
    timeAgo: "35 min ago",
    duration: "04:45",
    icon: "clock",
  },
  {
    id: 3,
    title: "Quizzes for audience",
    author: "Aaron Hogan",
    authorLink: "#!",
    timeAgo: "45 min ago",
    duration: "02 :00",
    icon: "clock",
  },
];

export const userListData: UserListItem[] = [
  {
    id: 1,
    name: "Jane Cooper",
    email: "jane.cooper@study.edu",
    image: "dashboard-11/user/7.jpg",
  },
  {
    id: 2,
    name: "Robert Fox",
    email: "robert.fox@study.edu",
    image: "dashboard-11/user/4.jpg",
  },
  {
    id: 3,
    name: "Daisy Roy",
    email: "daisy.roy@study.edu",
    image: "dashboard/user/2.jpg",
  },
  {
    id: 4,
    name: "Ryan Gill",
    email: "ryan.gill@study.edu",
    image: "dashboard-11/user/12.jpg",
  },
  {
    id: 5,
    name: "Ace Marks",
    email: "ace.mark@study.edu",
    image: "dashboard-11/user/1.jpg",
  },
];

export const StatusPendingData: StatusPendingItem[] = [
  {
    add: true,
    badgeTitle: "UI/UX Design",
    badgeColor: "warning",
    mainImage: "project/objective/phone1.png",
    description: "Group's expertise in the industry and ensuring that the group continues to develop as experts.",
    progressColor: "secondary",
    progress: 30,
    title: "UX Manager",
    images: [
      {
        path: "dashboard-11/user/10.jpg",
        tooltip: "Marley Ford",
      },
      {
        path: "dashboard-11/user/9.jpg",
        tooltip: "Gray Curran",
      },
      {
        label: "Y",
        tooltip: "Yarrow Wix",
        color: "info",
      },
    ],
    attachmentNumber: 7,
    commentsNumber: 5,
    date: "02 Jul, 2024",
  },
  {
    add: false,
    badgeTitle: "UX Design",
    badgeColor: "success",
    description: "Create a distinctive and memorable logo that connects with your target market.",
    progressColor: "secondary",
    progress: 10,
    title: "Logo Design",
    images: [
      {
        path: "dashboard-11/user/2.jpg",
        tooltip: "Sarah Wilson",
      },
      {
        path: "dashboard-11/user/1.jpg",
        tooltip: "Richard Taylor",
      },
      {
        label: "L",
        tooltip: "Linda Brown",
        color: "danger",
      },
      {
        path: "dashboard-11/user/8.jpg",
        tooltip: "Jessica Anderson",
      },
    ],
    attachmentNumber: 7,
    commentsNumber: 5,
    date: "20 Feb, 2024",
  },
  {
    add: false,
    badgeTitle: "Negotiation",
    badgeColor: "primary",
    description: "Deal with problems, and improve our collaboration for success on both sides.",
    progressColor: "secondary",
    progress: 40,
    title: "Getting together with a customer",
    images: [
      {
        path: "dashboard-9/user/1.png",
        tooltip: "Thomas Jones",
      },
      {
        label: "K",
        tooltip: "Elizabeth Williams",
        color: "dark",
      },
      {
        path: "dashboard-9/user/3.png",
        tooltip: "Richard Taylor",
      },
    ],
    attachmentNumber: 1,
    commentsNumber: 4,
    date: "12 Jan, 2024",
  },
];

export const StatusInProgressData: StatusPendingItem[] = [
  {
    add: false,
    badgeTitle: "UI/UX Design",
    badgeColor: "primary",
    description: "Such as contact management, lead management, marketing automation, etc.",
    progressColor: "warning",
    progress: 32,
    title: "Redesign - Landing page",
    images: [
      {
        path: "dashboard/user/10.jpg",
        tooltip: "Alexis Taylor",
      },
      {
        path: "dashboard/user/11.jpg",
        tooltip: "Andrew Price",
      },
      {
        label: "E",
        tooltip: "Emily Park",
        color: "warning",
      },
      {
        path: "dashboard/user/1.jpg",
        tooltip: "Caryl Kauth",
      },
    ],
    attachmentNumber: 2,
    commentsNumber: 3,
    date: "06 Nov, 2024",
  },
  {
    add: true,
    badgeTitle: "Testing",
    badgeColor: "warning",
    mainImage: "project/objective/phone.png",
    description: "Deliver a high-quality product that guarantees client happiness and lowers risk.",
    progressColor: "warning",
    progress: 40,
    title: "Mobile Testing",
    images: [
      {
        path: "dashboard/user/12.jpg",
        tooltip: "Caleb Rivera",
      },
      {
        label: "A",
        tooltip: "Ashley Bardot",
        color: "success",
      },
      {
        path: "dashboard/user/13.jpg",
        tooltip: "Olivia Gor",
      },
    ],
    attachmentNumber: 6,
    commentsNumber: 4,
    date: "10 Mar, 2024",
  },
  {
    add: false,
    badgeTitle: "Lead",
    badgeColor: "success",
    description: "Usually, after initiating conversation, leads hear from a company or organization.",
    progressColor: "warning",
    progress: 50,
    title: "Lead Generation",
    images: [
      {
        label: "G",
        tooltip: "Gasper Mintz",
        color: "warning",
      },
      {
        path: "dashboard-11/user/7.jpg",
        tooltip: "Ford Stoll",
      },
    ],
    attachmentNumber: 1,
    commentsNumber: 5,
    date: "02 Feb, 2024",
  },
];

export const StatusCompletedData: StatusPendingItem[] = [
  {
    add: false,
    badgeTitle: "Visiter",
    badgeColor: "primary",
    description: "Where you will directly see personalized service and customized solutions.",
    progressColor: "success",
    progress: 100,
    title: "Client Visit",
    images: [
      { path: "dashboard/user/2.jpg", tooltip: "Jenny Wilson" },
      { path: "dashboard-11/user/2.jpg", tooltip: "Levine Raven" },
      { path: "dashboard-11/user/12.jpg", tooltip: "Davis Jone" },
    ],
    attachmentNumber: 7,
    commentsNumber: 2,
    date: "22 Apr, 2024",
  },
  {
    add: false,
    badgeTitle: "Deadline",
    badgeColor: "success",
    description: "Take aggressive measures to overcome obstacles.",
    progressColor: "success",
    progress: 100,
    title: "Project Deadline",
    images: [
      { path: "dashboard-11/user/4.jpg", tooltip: "Laurier Caddel" },
      { label: "B", tooltip: "Barbara Taylor", color: "warning" },
    ],
    attachmentNumber: 8,
    commentsNumber: 2,
    date: "10 Mar, 2024",
  },
  {
    add: true,
    badgeTitle: "Marketing",
    badgeColor: "warning",
    mainImage: "project/objective/phone2.png",
    description: "Develop deep relationships with your target market.",
    progressColor: "success",
    progress: 100,
    title: "Marketing and client meeting",
    images: [
      { label: "J", tooltip: "Juniper Blake", color: "info" },
      { path: "dashboard-9/user/2.png", tooltip: "Jessica Anderson" },
      { path: "dashboard-9/user/5.png", tooltip: "Dashiell Wolfe" },
    ],
    attachmentNumber: 4,
    commentsNumber: 1,
    date: "15 Feb, 2024",
  },
];

export const chartOptions: ApexOptions = {
  series: [
    {
      name: "Income",
      type: "line",
      data: [12, 30, 45, 20, 60, 50],
    },
  ],
  chart: {
    height: 100,
    type: "line",
    toolbar: {
      show: false,
    },
    dropShadow: {
      enabled: true,
      top: 4,
      left: 0,
      blur: 2,
      color: "#7366FF",
      opacity: 0.02,
    },
  },
  grid: {
    show: false,
    xaxis: {
      lines: {
        show: false,
      },
    },
  },
  colors: ["#65c15c"],
  stroke: {
    width: 3,
    curve: "monotoneCubic",
    lineCap: "butt",
  },
  markers: {
    size: 0,
  },
  tooltip: {
    enabled: false,
  },
  xaxis: {
    type: "category",
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    tickAmount: 12,
    crosshairs: {
      show: false,
    },
    labels: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
    axisBorder: {
      show: false,
    },
    tooltip: {
      enabled: false,
    },
  },
  fill: {
    opacity: 1,
    type: "gradient",
    gradient: {
      shade: "light",
      type: "horizontal",
      inverseColors: true,
      shadeIntensity: 1,
      opacityFrom: 1,
      opacityTo: 1,
      stops: [0, 100, 300],
    },
  },
  yaxis: {
    tickAmount: 5,
    labels: {
      show: false,
    },
  },
  legend: {
    show: false,
  },
  responsive: [
    {
      breakpoint: 1698,
      options: {
        chart: {
          height: 100,
          offsetX: 0,
        },
      },
    },
    {
      breakpoint: 497,
      options: {
        chart: {
          height: 90,
          width: 200,
        },
      },
    },
    {
      breakpoint: 397,
      options: {
        chart: {
          width: 150,
        },
      },
    },
    {
      breakpoint: 347,
      options: {
        chart: {
          width: 120,
        },
      },
    },
  ],
};

export const MonthlyExpensesOptions: ApexOptions = {
  series: [
    {
      name: "Month",
      data: [4, 3, 3, 3, 4, 3, 3, 4, 5, 3.5],
    },
  ],
  chart: {
    height: 100,
    type: "bar",
    toolbar: {
      show: false,
    },
    dropShadow: {
      enabled: true,
      top: 8,
      left: 0,
      blur: 8,
      color: "#7366FF",
      opacity: 0.1,
    },
  },
  plotOptions: {
    bar: {
      borderRadius: 2,
      borderRadiusApplication: "around",
      borderRadiusWhenStacked: "last",
      columnWidth: "20%",
    },
  },
  dataLabels: {
    enabled: false,
  },
  xaxis: {
    labels: {
      show: false,
    },
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
    tooltip: {
      enabled: false,
    },
  },
  yaxis: {
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
    labels: {
      show: false,
    },
  },
  grid: {
    show: false,
  },
  colors: [
    "#7366FF",
    "rgba(115, 102, 255, 0.13)",
    "rgba(115, 102, 255, 0.33)",
    "rgba(115, 102, 255, 0.62)",
    "rgba(115, 102, 255, 0.09)",
  ],
  responsive: [
    {
      breakpoint: 1698,
      options: {
        chart: {
          height: 100,
        },
      },
    },
    {
      breakpoint: 576,
      options: {
        plotOptions: {
          bar: {
            columnWidth: "8px",
          },
        },
      },
    },
    {
      breakpoint: 497,
      options: {
        chart: {
          height: 90,
          width: 200,
        },
      },
    },
    {
      breakpoint: 397,
      options: {
        chart: {
          width: 150,
        },
      },
    },
    {
      breakpoint: 347,
      options: {
        chart: {
          width: 120,
        },
        plotOptions: {
          bar: {
            columnWidth: "4px",
          },
        },
      },
    },
  ],
};

export const YearlyExpensesOptions: ApexOptions = {
  series: [
    {
      name: "Year",
      data: [20, 20, 8, 8, 20, 20, 25, 25],
    },
  ],
  chart: {
    type: "area",
    height: 100,
    toolbar: {
      show: false,
    },
  },
  stroke: {
    curve: "straight",
    width: 3,
  },
  xaxis: {
    type: "category",
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
    labels: {
      show: false,
    },
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
    tooltip: {
      enabled: false,
    },
  },
  grid: {
    show: false,
  },
  yaxis: {
    show: false,
  },
  dataLabels: {
    enabled: false,
  },
  markers: {
    discrete: [
      {
        seriesIndex: 0,
        dataPointIndex: 3,
        fillColor: "#ffb829",
        strokeColor: "#ffffff",
        size: 4,
      },
    ],
    hover: {
      size: 5,
    },
  },
  colors: ["#ffb829"],
  fill: {
    type: "gradient",
    gradient: {
      shade: "light",
      type: "vertical",
      shadeIntensity: 0.1,
      inverseColors: true,
      opacityFrom: 0.2,
      opacityTo: 0,
      stops: [0, 100],
    },
  },
  responsive: [
    {
      breakpoint: 1698,
      options: {
        chart: {
          height: 100,
        },
      },
    },
    {
      breakpoint: 497,
      options: {
        chart: {
          height: 90,
          width: 200,
        },
      },
    },
    {
      breakpoint: 397,
      options: {
        chart: {
          width: 150,
        },
      },
    },
    {
      breakpoint: 347,
      options: {
        chart: {
          width: 120,
        },
      },
    },
  ],
};

export const BudgetDetailsData: BudgetDetailsDataType[] = [
  {
    type: "Data Analyst",
    totalBudget: "$14,000.00",
    expenses: "$13,100.00",
    remaining: "$110.00",
  },
  {
    type: "Researcher",
    totalBudget: "$34,720.00",
    expenses: "$19,859.84",
    remaining: "$14,860.16",
  },
  {
    type: "UI Designer",
    totalBudget: "$11,600.00",
    expenses: "$3.00",
    remaining: "$11,600.00",
  },
  {
    type: "JS Developer",
    totalBudget: "$68,600.00",
    expenses: "$14,859.84",
    remaining: "$25,680.00",
  },
  {
    type: "Coordinator",
    totalBudget: "$48,589.00",
    expenses: "$10,222.12",
    remaining: "$9,932.24",
  },
  {
    type: "Scientist",
    totalBudget: "$12,365.00",
    expenses: "$78,245.12",
    remaining: "$1,236.24",
  },
  {
    type: "Vue Developer",
    totalBudget: "$14,987.00",
    expenses: "$14,999.12",
    remaining: "$6,922.00",
  },
  {
    type: "C# Developer",
    totalBudget: "$25,698.00",
    expenses: "$12,222.12",
    remaining: "$1,442.00",
  },
];
export const BudgetDetailsColumns: TableColumn<BudgetDetailsDataType>[] = [
  {
    name: "Type",
    selector: (row: BudgetDetailsDataType) => row.type,
    sortable: true,
    wrap: true,
    grow: 1,
  },
  {
    name: "Total Budget",
    selector: (row: BudgetDetailsDataType) => row.totalBudget,
    sortable: true,
    wrap: true,
    grow: 1,
  },
  {
    name: "Expenses (USD)",
    selector: (row: BudgetDetailsDataType) => `${row.expenses}`,
    sortable: true,
    wrap: true,
    grow: 1,
  },
  {
    name: "Remaining (USD)",
    selector: (row: BudgetDetailsDataType) => row.remaining,
    sortable: true,
    wrap: true,
    grow: 1,
  },
];

export const BudgetDistributionData: ApexOptions = {
  series: [44, 55, 67, 83],
  chart: {
    height: 300,
    type: "radialBar",
  },
  plotOptions: {
    radialBar: {
      dataLabels: {
        name: {
          fontSize: "12px",
          fontFamily: "Rubik, sans-serif",
          fontWeight: 500,
          color: "var(--chart-text-color)",
          offsetY: 18,
        },
        value: {
          fontSize: "18px",
          fontFamily: "Rubik, sans-serif",
          fontWeight: 600,
          color: "#2F2F3B",
          offsetY: -18,
        },
        total: {
          show: true,
          label: "Budget Use",
          fontSize: "13px",
          formatter: function () {
            return "67%";
          },
        },
      },
    },
  },
  legend: {
    show: true,
    position: "bottom",
    horizontalAlign: "center",
    offsetY: 0,
    fontSize: "14px",
    fontFamily: "Rubik, sans-serif",
    fontWeight: 500,
    labels: {
      colors: "var(--chart-text-color)",
    },
  },
  colors: ["#7366FF", "#838383", "#ffb829", "#65c15c"],
  labels: ["Design", "Product", "Development", "Marketing"],
};

export const TeamData: TeamDataType[] = [
  {
    path: "dashboard-11/user/1.jpg",
    name: "Cameron Williamson",
    dep: "QA Assistant",
    totalOutOf: 110,
    total: 190,
    color: "primary",
    progressValue: 80,
    FooterData: [
      {
        amount: "$9,284",
        title: "Revenue",
      },
      {
        amount: "19",
        title: "Project",
      },
      {
        amount: "150",
        title: "Features",
      },
    ],
  },
  {
    path: "dashboard-11/user/3.jpg",
    name: "Magnolia Parker",
    dep: "Product Manager",
    totalOutOf: 56,
    total: 100,
    color: "success",
    progressValue: 56,
    FooterData: [
      {
        amount: "$4,869",
        title: "Revenue",
      },
      {
        amount: "231",
        title: "Project",
      },
      {
        amount: "108",
        title: "Features",
      },
    ],
  },
  {
    path: "dashboard-11/user/4.jpg",
    name: "Jasper Bennett",
    dep: "Freelancer",
    totalOutOf: 150,
    total: 200,
    color: "warning",
    progressValue: 50,
    FooterData: [
      {
        amount: "$9,735",
        title: "Revenue",
      },
      {
        amount: "12",
        title: "Project",
      },
      {
        amount: "100",
        title: "Features",
      },
    ],
  },
  {
    path: "dashboard-11/user/7.jpg",
    name: "Leslie Alexander",
    dep: "Web Developer",
    totalOutOf: 150,
    total: 200,
    color: "secondary",
    progressValue: 50,
    FooterData: [
      {
        amount: "$1,805",
        title: "Revenue",
      },
      {
        amount: "28",
        title: "Project",
      },
      {
        amount: "150",
        title: "Features",
      },
    ],
  },
  {
    path: "dashboard-11/user/9.jpg",
    name: "Maverick Sullivan",
    dep: "JS Developer",
    totalOutOf: 120,
    total: 200,
    color: "warning",
    progressValue: 70,
    FooterData: [
      {
        amount: "$3,805",
        title: "Revenue",
      },
      {
        amount: "69",
        title: "Project",
      },
      {
        amount: "150",
        title: "Features",
      },
    ],
  },
  {
    path: "dashboard-11/user/11.jpg",
    name: "Wren Harrison",
    dep: "Backend Developer",
    totalOutOf: 30,
    total: 50,
    color: "secondary",
    progressValue: 80,
    FooterData: [
      {
        amount: "$6,378",
        title: "Revenue",
      },
      {
        amount: "56",
        title: "Project",
      },
      {
        amount: "150",
        title: "Features",
      },
    ],
  },
  {
    path: "dashboard-11/user/12.jpg",
    name: "Saffron Valencia",
    dep: "UX Designer",
    totalOutOf: 120,
    total: 200,
    color: "success",
    progressValue: 70,
    FooterData: [
      {
        amount: "$7,950",
        title: "Revenue",
      },
      {
        amount: "356",
        title: "Project",
      },
      {
        amount: "150",
        title: "Features",
      },
    ],
  },
  {
    path: "dashboard-11/user/8.jpg",
    name: "Lyra Hawthorne",
    dep: "Game Developer",
    totalOutOf: 50,
    total: 90,
    color: "primary",
    progressValue: 40,
    FooterData: [
      {
        amount: "$6,378",
        title: "Revenue",
      },
      {
        amount: "56",
        title: "Project",
      },
      {
        amount: "150",
        title: "Features",
      },
    ],
  },
];

export const FileTypesData: FileType[] = [
  {
    bgClass: "bg-10-primary",
    shadowClass: "shadow-10-primary",
    icon: "attach-img",
    textClass: "txt-primary",
    label: "Images",
  },
  {
    bgClass: "bg-10-secondary",
    shadowClass: "shadow-10-secondary",
    icon: "attach-audio",
    textClass: "txt-secondary",
    label: "Audio",
  },
  {
    bgClass: "bg-10-success",
    shadowClass: "shadow-10-success",
    icon: "attach-video",
    textClass: "txt-success",
    label: "Video",
  },
  {
    bgClass: "bg-10-warning",
    shadowClass: "shadow-10-warning",
    icon: "attach-doc",
    textClass: "txt-warning",
    label: "Documents",
  },
  {
    bgClass: "bg-10-primary",
    shadowClass: "shadow-10-primary",
    icon: "attach-pdf",
    textClass: "txt-primary",
    label: "PDF Files",
  },
];

export const FileActionsData: FileAction[] = [
  {
    containerClass: "create-file-box",
    icon: "vector-create",
    title: "Create Folder",
    description: "Create folder in this zone",
    textClass: "c-o-light",
  },
  {
    containerClass: "upload-file-box",
    icon: "vector-upload",
    title: "Upload files",
    description: "Drop your files in this zone",
    textClass: "c-o-light",
  },
];

export const FileItemsData: FileItem[] = [
  {
    href: "file_manager",
    icon: "doc-file",
    title: "Logger...",
    uploadTime: "Uploaded 7 weeks ago",
    textClass: "c-o-light",
    usedSpace: "10.2 GB",
    totalSpace: "30 GB",
    progressWidth: 30,
    progressColor: "primary",
  },
  {
    href: "file_manager",
    icon: "ai-file",
    title: "User Product",
    uploadTime: "Uploaded 2 weeks ago",
    textClass: "c-o-light",
    usedSpace: "14.2 GB",
    totalSpace: "14 GB",
    progressWidth: 20,
    progressColor: "primary",
  },
  {
    href: "file_manager",
    icon: "sql-file",
    title: "Database Log..",
    uploadTime: "Uploaded 2 days ago",
    textClass: "c-o-light",
    usedSpace: "15.9 GB",
    totalSpace: "45 GB",
    progressWidth: 40,
    progressColor: "primary",
  },
  {
    href: "file_manager",
    icon: "pdf-file",
    title: "Dashboard Doc",
    uploadTime: "Uploaded 15 weeks ago",
    textClass: "c-o-light",
    usedSpace: "10.3 GB",
    totalSpace: "16 GB",
    progressWidth: 70,
    progressColor: "primary",
  },
  {
    href: "file_manager",
    icon: "xml-file",
    title: "React Theme...",
    uploadTime: "Uploaded 11 days ago",
    textClass: "c-o-light",
    usedSpace: "24.9 GB",
    totalSpace: "35 GB",
    progressWidth: 72,
    progressColor: "primary",
  },
  {
    href: "file_manager",
    icon: "css-file",
    title: "Mofi Theme..",
    uploadTime: "Uploaded 1 day ago",
    textClass: "c-o-light",
    usedSpace: "12.6 GB",
    totalSpace: "20 GB",
    progressWidth: 35,
    progressColor: "primary",
  },
];

export const FlowchartImages: FlowchartImage[] = [
  {
    src: "project/flowchart-1.png",
    alt: "flowchart",
    className: "img-fluid",
  },
  {
    src: "project/flowchart-2.png",
    alt: "flowchart",
    className: "img-fluid",
  },
  {
    src: "project/flowchart-3.png",
    alt: "flowchart",
    className: "img-fluid",
  },
  {
    src: "project/flowchart-4.png",
    alt: "flowchart",
    className: "img-fluid",
  },
  {
    src: "project/flowchart-5.png",
    alt: "flowchart",
    className: "img-fluid",
  },
];

export const NotificationFourImages: NotificationFourImagesType[] = [
  {
    path: "dashboard-11/user/2.jpg",
    tooltip: "Sarah Wilson",
  },
  {
    path: "dashboard-11/user/1.jpg",
    tooltip: "Richard Taylor",
  },
  {
    label: "L",
    tooltip: "Linda Brown",
    color: "danger",
  },
  {
    path: "dashboard-11/user/8.jpg",
    tooltip: "Jessica Anderson",
  },
];

export const NotificationFiveImages: NotificationFourImagesType[] = [
  {
    path: "dashboard/user/2.jpg",
    tooltip: "Jenny Wilson",
  },
  {
    path: "dashboard-11/user/2.jpg",
    tooltip: "Levine Raven",
  },
  {
    path: "dashboard-11/user/12.jpg",
    tooltip: "Davis Jone",
  },
];

export const ProjectCostPerformanceData: ApexOptions = {
  labels: ["Budget", "Cost", ""],
  series: [50, 30],
  chart: {
    type: "donut",
    height: 250,
    dropShadow: {
      enabled: true,
      top: 10,
      left: 0,
      blur: 6,
      opacity: 0.2,
    },
  },
  plotOptions: {
    pie: {
      expandOnClick: false,
      startAngle: -90,
      endAngle: 90,
      offsetY: -20,
      offsetX: 0,
      donut: {
        size: "70%",
        labels: {
          show: true,
          name: {
            offsetY: -20,
          },
          value: {
            show: false,
          },
          total: {
            show: true,
            fontSize: "14px",
            fontFamily: "Rubik, sans-serif",
            fontWeight: 500,
            label: "Actual Cost",
            color: "#363636",
          },
        },
      },
    },
  },
  grid: {
    padding: {
      bottom: -50,
    },
  },
  legend: {
    show: false,
  },
  dataLabels: {
    enabled: false,
  },
  colors: ["#7366FF", "#65c15c", "#ffffff"],
  responsive: [
    {
      breakpoint: 1870,
      options: {
        chart: {
          height: 250,
        },
      },
    },
    {
      breakpoint: 1780,
      options: {
        chart: {
          height: 240,
        },
      },
    },
  ],
};

export const ProfessionalsTeamData: NotificationFourImagesType[] = [
  {
    path: "dashboard-11/user/3.jpg",
    tooltip: "Marley Ford",
  },
  {
    path: "dashboard-11/user/7.jpg",
    tooltip: "Sarah Wilson",
  },
  {
    path: "dashboard-11/user/8.jpg",
    tooltip: "Jessica Anderson",
  },
  {
    path: "dashboard-11/user/9.jpg",
    tooltip: "Ford Stoll",
  },
  {
    path: "dashboard-11/user/1.jpg",
    tooltip: "Davis Jone",
  },
  {
    label: "40+",
    tooltip: "40+ More",
    color: "secondary",
  },
];

export const ProjectListHeadData: ProjectNavDataType[] = [
  {
    id: 1,
    icon: "fa-bullseye",
    title: "All",
  },
  {
    id: 2,
    icon: "fa-bars ",
    title: "In Progress",
  },
  {
    id: 3,
    icon: "fa-hourglass-half",
    title: "Pending",
  },
  {
    id: 4,
    icon: " fa-check",
    title: "Completed",
  },
];

export const ProjectListData: ProjectListDataType[] = [
  {
    label: "Pending",
    date: "06 Nov, 2025",
    imagePath: "project/list/1.png",
    title: "CRM Dashboard",
    description: "Create a Brand logo design for a mofi admin.",
    progressValue: 40,
    budget: "$845,540.00",
    images: [
      {
        path: "dashboard/user/10.jpg",
        tooltip: "Alexis Taylor",
      },
      {
        path: "dashboard/user/11.jpg",
        tooltip: "Andrew Price",
      },
      {
        label: "E",
        tooltip: "Emily Park",
        color: "warning",
      },
      {
        path: "dashboard/user/1.jpg",
        tooltip: "Caryl Kauth",
      },
    ],
  },
  {
    label: "Completed",
    date: "10 Mar, 2025",
    imagePath: "project/list/2.png",
    title: "Chat Application",
    description: "Create a chat application for business messaging needs.",
    progressValue: 100,
    budget: "$348,940.00",
    images: [
      {
        path: "dashboard/user/12.jpg",
        tooltip: "Caleb Rivera",
      },
      {
        path: "dashboard/user/2.jpg",
        tooltip: "Jenny Wilson",
      },
      {
        path: "dashboard/user/13.jpg",
        tooltip: "Olivia Gor",
      },
    ],
  },
  {
    label: "In Progress",
    date: "12 July, 2023",
    imagePath: "project/list/3.png",
    title: "Redesign - Landing page",
    description: "Resign a landing page design. as per abc minimal design.",
    progressValue: 60,
    budget: "$753,759.00",
    images: [
      {
        path: "dashboard-11/user/2.jpg",
        tooltip: "Levine Raven",
      },
      {
        path: "dashboard-11/user/12.jpg",
        tooltip: "Davis Jone",
      },
      {
        path: "dashboard-9/user/2.png",
        tooltip: "Jessica Anderson",
      },
      {
        path: "dashboard-9/user/5.png",
        tooltip: "Dashiell Wolfe",
      },
    ],
  },
  {
    label: "Pending",
    date: "10 Feb, 2023",
    imagePath: "project/list/4.png",
    title: "Client Meeting",
    description: "Meeting about share web all live link.",
    progressValue: 20,
    budget: "$159,948.00",
    images: [
      {
        path: "dashboard-9/user/1.png",
        tooltip: "Thomas Jones",
      },
      {
        label: "K",
        tooltip: "Karen Jones",
        color: "dark",
      },
      {
        path: "dashboard-9/user/3.png",
        tooltip: "Elizabeth Williams",
      },
    ],
  },
  {
    label: "In Progress",
    date: "09 Feb, 2025",
    imagePath: "project/list/5.png",
    title: "Makeover-Landing page",
    description: "Create landing page in design guidelines.",
    progressValue: 50,
    budget: "$987,720.00",
    images: [
      {
        path: "dashboard-11/user/2.jpg",
        tooltip: "Sarah Wilson",
      },
      {
        path: "dashboard-11/user/1.jpg",
        tooltip: "Richard Taylor",
      },
      {
        label: "L",
        tooltip: "Linda Brown",
        color: "danger",
      },
      {
        path: "dashboard-11/user/8.jpg",
        tooltip: "Jessica Anderson",
      },
    ],
  },
  {
    label: "Pending",
    date: "14 May, 2025",
    imagePath: "project/list/6.png",
    title: "Sales Project",
    description: "Create a chat application for business messaging needs.",
    progressValue: 70,
    budget: "$821,961.00",
    images: [
      {
        path: "dashboard-11/user/10.jpg",
        tooltip: "Marley Ford",
      },
      {
        path: "dashboard-11/user/9.jpg",
        tooltip: "Gray Curran",
      },
      {
        label: "Y",
        tooltip: "Yarrow Wix",
        color: "info",
      },
    ],
  },
  {
    label: "Completed",
    date: "27 Oct, 2025",
    imagePath: "project/list/7.png",
    title: "Grocery App",
    description: "smooth purchasing journey and effective delivery options.",
    progressValue: 100,
    budget: "$951,675.00",
    images: [
      {
        path: "dashboard/user/3.jpg",
        tooltip: "Calista Rivers",
      },
      {
        path: "dashboard/user/4.jpg",
        tooltip: "Jasper Nightingale",
      },
      {
        label: "S",
        tooltip: "Seraphina Evergreen",
        color: "primary",
      },
      {
        path: "dashboard/user/5.jpg",
        tooltip: "Caspian Wilde",
      },
    ],
  },
  {
    label: "In Progress",
    date: "02 Feb, 2025",
    imagePath: "project/list/9.png",
    title: "NFT Website",
    description: "Explore our NFT marketplace to find digital assets.",
    progressValue: 75,
    budget: "$753,759.00",
    images: [
      {
        label: "D",
        tooltip: "Daxton Creed",
        color: "primary",
      },
      {
        label: "M",
        tooltip: "Marigold Luna",
        color: "warning",
      },
      {
        path: "user/14.png",
        tooltip: "Charles Rodriguez",
      },
      {
        path: "user/3.png",
        tooltip: "Sarah Hernandez",
      },
    ],
  },
  {
    label: "Completed",
    date: "28 Jan, 2025",
    imagePath: "project/list/10.png",
    title: "Sales management",
    description: "Precise objectives and deliver exceptional performance",
    progressValue: 35,
    budget: "$652,444.00",
    images: [
      {
        path: "user/12.png",
        tooltip: "Atlas Stone",
      },
      {
        path: "user/10.jpg",
        tooltip: "Oceana Meridian",
      },
      {
        label: "J",
        tooltip: "Jett Maverick",
        color: "primary",
      },
    ],
  },
  {
    label: "In Progress",
    date: "28 Nov, 2025",
    imagePath: "project/list/12.png",
    title: "Fish Mobile App",
    description: "Real-time tracking, and fishing advice.",
    progressValue: 87,
    budget: "$241,989.00",
    images: [
      {
        label: "X",
        tooltip: "Xander Wilde",
        color: "secondary",
      },
      {
        path: "dashboard-11/user/5.jpg",
        tooltip: "Charles Rodriguez",
      },
      {
        label: "Z",
        tooltip: "Zenith Nova",
        color: "info",
      },
      {
        path: "dashboard-11/user/6.jpg",
        tooltip: "Sarah Hernandez",
      },
    ],
  },
  {
    label: "Completed",
    date: "03 Sep, 2025",
    imagePath: "project/list/11.png",
    title: "Nursery App",
    description: "Correspondence and monitor your child's development.",
    progressValue: 25,
    budget: "$652,444.00",
    images: [
      {
        label: "K",
        tooltip: "Kairos Frost",
        color: "dark",
      },
      {
        path: "user/2.jpg",
        tooltip: "Oceana Meridian",
      },
      {
        label: "E",
        tooltip: "Ember Wren",
        color: "primary",
      },
    ],
  },
  {
    label: "Pending",
    date: "08 Nov, 2025",
    imagePath: "project/list/8.png",
    title: "E-commerce Web",
    description: "E-commerce is focusing on optimizing.",
    progressValue: 80,
    budget: "$400,548.00",
    images: [
      {
        path: "avtar/16.jpg",
        tooltip: "Joseph Garcia",
      },
      {
        path: "avtar/3.jpg",
        tooltip: "Elizabeth Davis",
      },
      {
        label: "K",
        tooltip: "Karen Moore",
        color: "warning",
      },
      {
        label: "R",
        tooltip: "Robert Williams",
        color: "danger",
      },
    ],
  },
];

export const SelectMembersData = [
  { label: "Nathan Cooper", value: "Nathan Cooper" },
  { label: "Owen Davis", value: "Owen Davis" },
  { label: "Zoey Jenkins", value: "Zoey Jenkins" },
  { label: "Alexis Taylor", value: "Alexis Taylor" },
  { label: "Leonel Hodges", value: "Leonel Hodges" },
  { label: "Emelia Green", value: "Emelia Green" },
];
