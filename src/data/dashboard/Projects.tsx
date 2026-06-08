import { Href, ImagePath } from "@/constants";
import {
  AllProjectsType,
  ExpenseType,
  RecentActivityType,
  TeamPerformanceType,
  UpcomingDeadlinesType,
} from "@/types/dashboard";
import { ApexOptions } from "apexcharts";
import Image from "next/image";
import { useEffect, useState } from "react";
import { TableColumn } from "react-data-table-component";
import { Badge } from "reactstrap";

export const ProjectCardList = [
  {
    title: "Pending",
    count: 204,
    trend: "+9.4%",
    trendType: "up",
    bgClass: "bg-light-warning",
    iconClass: "fill-warning",
    iconHref: "pending-project",
    trendColor: "font-success",
  },
  {
    title: "Complete",
    count: 106,
    trend: "-1.4%",
    trendType: "down",
    bgClass: "bg-light-secondary",
    iconClass: "fill-secondary",
    iconHref: "complete-project",
    trendColor: "font-danger",
  },
  {
    title: "Total",
    count: 310,
    trend: "+9.4%",
    trendType: "up",
    bgClass: "bg-light-primary",
    iconClass: "fill-primary",
    iconHref: "total-project",
    trendColor: "font-success",
  },
];

export const PriorityTaskList = [
  {
    title: "Review And Edit Project Documentation",
    priority: "High Priority",
    priorityColor: "badge-b-danger txt-danger",
    projectName: "Yuri",
    projectLink: "https://admin.pixelstrap.net/yuri/template/landing-page.html",
    progress: 50,
    progressColor: "primary",
    due: "Jan 08th, 2024",
    members: [
      { name: "Daxton Creed", img: "dashboard-12/user/11.png" },
      { name: "Sarah Wilson", img: "dashboard-12/user/12.png" },
      { name: "Marigold Luna", img: "dashboard-11/user/1.jpg" },
      { name: "Charles Rodriguez", img: "dashboard-12/user/13.png" },
    ],
  },
  {
    title: "Create Landing Banner & Preview Banner",
    priority: "Med Priority",
    priorityColor: "badge-b-warning txt-warning",
    projectName: "Fastkart",
    projectLink: "https://themes.pixelstrap.com/fastkart/",
    progress: 40,
    progressColor: "success",
    due: "Apr 15th, 2024",
    members: [
      { name: "Caryl Kauth", img: "dashboard-12/user/14.png" },
      { name: "Thomas Jones", img: "dashboard-11/user/1.jpg" },
      { name: "Gray Curran", img: "dashboard-11/user/9.jpg" },
    ],
  },
  {
    title: "Create Social & POS Dashboard",
    priority: "High Priority",
    priorityColor: "badge-b-danger txt-danger",
    projectName: "Riho",
    projectLink: "https://admin.pixelstrap.net/riho/template/landing-page.html",
    progress: 70,
    progressColor: "secondary",
    due: "Feb 02th, 2024",
    members: [
      { name: "Caleb Rivera", img: "dashboard/user/12.jpg" },
      { name: "Jenny Wilson", img: "dashboard/user/2.jpg" },
      { name: "Wes Humphrey", img: "dashboard-12/user/2.png" },
    ],
  },
  {
    title: "Create Dashboard & Mail Box Pages",
    priority: "Med Priority",
    priorityColor: "badge-b-warning txt-warning",
    projectName: "Mofi",
    projectLink: "https://admin.pixelstrap.net/mofi/template/landing-page.html",
    progress: 45,
    progressColor: "warning",
    due: "Nov 18th, 2024",
    members: [
      { name: "Joseph Garcia", img: "avtar/16.jpg" },
      { name: "Elizabeth Davis", img: "avtar/3.jpg" },
      { name: "Karen Moore", img: "dashboard-11/user/4.jpg" },
      { name: "Robert Williams", img: "dashboard-12/user/1.png" },
    ],
  },
];

export const TaskStatisticsOptions: ApexOptions = {
  series: [20, 25, 50],
  labels: ["In process", "Pending", "Completed"],
  chart: {
    type: "donut",
    height: 340,
    animations: {
      enabled: true,
      speed: 800,
      animateGradually: {
        enabled: true,
        delay: 150,
      },
      dynamicAnimation: {
        enabled: true,
        speed: 350,
      },
    },
  },
  dataLabels: {
    enabled: false,
  },
  legend: {
    position: "bottom",
    fontSize: "14px",
    fontFamily: "Rubik, sans-serif",
    fontWeight: 500,
    labels: {
      colors: "#333",
    },
    markers: {
      size: 6,
    },
  },
  stroke: {
    width: 0,
    colors: ["#f5f5f5"],
  },
  plotOptions: {
    pie: {
      expandOnClick: false,
      donut: {
        size: "72%",
        labels: {
          show: true,
          name: {
            offsetY: 0,
          },
          total: {
            show: true,
            fontSize: "20px",
            fontFamily: "Rubik, sans-serif",
            fontWeight: 600,
            label: "385",
            formatter: () => "Total Task",
          },
        },
      },
    },
  },
  states: {
    hover: {
      filter: { type: "none" },
    },
    active: {
      allowMultipleDataPointsSelection: false,
      filter: { type: "none" },
    },
  },
  colors: ["#ffb829", "#65c15c", "#7366FF"],
};

export const TodayTaskList = [
  { id: 1, text: "Finalize project proposal", filled: false },
  { id: 2, text: "Create project timeline", filled: true },
  { id: 3, text: "Develop initial prototype", filled: true },
  { id: 4, text: "Set up project meeting", filled: false },
  { id: 5, text: "Conduct user research", filled: false },
  { id: 6, text: "Review and edit project", filled: false },
];

export const AllProjectsItems: AllProjectsType[] = [
  {
    id: 1,
    img: "dashboard-12/user/1.png",
    name: "Wade",
    proId: "#8543",
    projectName: "Project Alpha",
    startDate: "20 Jun,2024",
    endDate: "25 Jun 2024",
    priority: "High",
    status: "In Progress",
  },
  {
    id: 2,
    img: "dashboard-12/user/2.png",
    name: "Otis",
    proId: "#9542",
    projectName: "Project Beta",
    startDate: "12 Jul 2024",
    endDate: "19 Jul 2024",
    priority: "Medium",
    status: "Not Started",
  },
  {
    id: 3,
    img: "dashboard-12/user/3.png",
    name: "Jenny",
    proId: "#3159",
    projectName: "Project Gamma",
    startDate: "16 Aug 2024",
    endDate: "18 Aug 2024",
    priority: "High",
    status: "In Progress",
  },
  {
    id: 4,
    img: "dashboard-12/user/4.png",
    name: "Guy",
    proId: "#3159",
    projectName: "Project Delta",
    startDate: "01 Sep 2024",
    endDate: "23 Sep 2024",
    priority: "Low",
    status: "Completed",
  },
  {
    id: 5,
    img: "dashboard-12/user/5.png",
    name: "Jacob",
    proId: "#3159",
    projectName: "Project Theta",
    startDate: "11 Aug 2024",
    endDate: "16 Aug 2024",
    priority: "Medium",
    status: "In Progress",
  },
  {
    id: 6,
    img: "dashboard-11/user/2.jpg",
    name: "Zayne",
    proId: "#5897",
    projectName: "Project Gamma",
    startDate: "01 Nov 2024",
    endDate: "10 Nov 2024",
    priority: "Medium",
    status: "In Progress",
  },
  {
    id: 7,
    img: "dashboard-11/user/8.jpg",
    name: "Nova",
    proId: "#4545",
    projectName: "Project Beta",
    startDate: "12 Feb 2024",
    endDate: "14 Feb 2024",
    priority: "Low",
    status: "Completed",
  },
  {
    id: 8,
    img: "dashboard-11/user/10.jpg",
    name: "Mario",
    proId: "#1224",
    projectName: "Project Delta",
    startDate: "19 Apr 2024",
    endDate: "22 Apr 2024",
    priority: "Medium",
    status: "Completed",
  },
  {
    id: 9,
    img: "dashboard/user/1.jpg",
    name: "Cecilia",
    proId: "#5004",
    projectName: "Project Gamma",
    startDate: "05 Mar 2024",
    endDate: "08 Mar 2024",
    priority: "Low",
    status: "In Progress",
  },
  {
    id: 10,
    img: "dashboard/user/11.jpg",
    name: "Aaley",
    proId: "#5004",
    projectName: "Project Alpha",
    startDate: "08 Aug 2024",
    endDate: "25 Aug 2024",
    priority: "Low",
    status: "Not Started",
  },
];

const AllProjectsName = ({ item }: { item: AllProjectsType }) => {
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
      <a href={Href} className="txt-dark">
        {item.name}
      </a>
    </div>
  );
};

const AllProjectsStatus = ({ item }: { item: string }) => {
  const [color, setColor] = useState("");
  useEffect(() => {
    if (item == "Completed") {
      setColor("success");
    } else if (item == "In Progress") {
      setColor("warning");
    } else if (item == "Not Started") {
      setColor("danger");
    }
  }, [item]);

  return (
    <Badge color={`light-${color}`} className={`badge-light-${color}`}>
      {item}
    </Badge>
  );
};

export const AllProjectsColumns: TableColumn<AllProjectsType>[] = [
  {
    name: "Id",
    selector: (row) => row.proId,
    sortable: true,
  },
  {
    name: "Manager Name",
    selector: (row) => row.name,
    cell: (row) => <AllProjectsName item={row} />,
    sortable: true,
  },
  {
    name: "Project Name",
    selector: (row) => `${row.projectName}`,
    sortable: true,
  },
  {
    name: "Start Date",
    selector: (row) => row.startDate,
    sortable: true,
  },
  {
    name: "End Date",
    selector: (row) => row.endDate,
  },
  {
    name: "Priority",
    selector: (row) => row.priority,
  },
  {
    name: "Status",
    cell: (row) => <AllProjectsStatus item={row.status} />,
  },
];

export const EstimatedProjectOption: ApexOptions = {
  series: [
    {
      name: "Hour By Project",
      data: [
        25, 60, 70, -35, -105, -130, -130, -115, -95, -60, 15, 45, 105, 60, 35, 70, 105, 120, 140, 150, -20, -66, -95,
        -95, -60, -55, 15, 48, 105, 60, 25, 75,
      ],
    },
  ],
  chart: {
    type: "bar",
    height: 385,
    offsetX: 0,
    offsetY: 20,
    toolbar: { show: false },
    animations: {
      enabled: true,
      speed: 500,
      animateGradually: { enabled: true, delay: 150 },
      dynamicAnimation: { enabled: true, speed: 350 },
    },
  },
  plotOptions: {
    bar: {
      colors: {
        ranges: [
          { from: -150, to: 0, color: "#65C15C" },
          { from: 0, to: 150, color: "#7366FF" },
        ],
      },
      columnWidth: "80%",
      borderRadius: 0,
    },
  },
  colors: ["#7366FF"],
  dataLabels: { enabled: false },
  yaxis: {
    labels: {
      formatter: (y: number) => `${y.toFixed(0)}h`,
    },
  },
  grid: {
    show: true,
    strokeDashArray: 0,
    borderColor: "rgba(82, 82, 108, 0.1)",
    position: "back",
  },
  xaxis: {
    categories: [
      "Project_1",
      "",
      "",
      "",
      "",
      "Project_2",
      "",
      "",
      "",
      "",
      "Project_3",
      "",
      "",
      "",
      "",
      "Project_4",
      "",
      "",
      "",
      "",
      "Project_5",
      "",
      "",
      "",
      "",
      "Project_6",
      "",
      "",
      "",
      "",
      "Project_7",
    ],
    labels: { rotate: -45, rotateAlways: false },
    axisBorder: { offsetX: 0, show: false },
    axisTicks: { show: false },
  },
  responsive: [
    { breakpoint: 1400, options: { chart: { height: 292 } } },
    { breakpoint: 911, options: { chart: { height: 275 } } },
  ],
};

export const TeamPerformanceList: TeamPerformanceType[] = [
  { id: 1, name: "Jagger Padilla", assigned: "50", completed: "45", rate: "90%" },
  { id: 2, name: "Lea Daniel", assigned: "40", completed: "38", rate: "95%" },
  { id: 3, name: "Collin Avalos", assigned: "65", completed: "60", rate: "91%" },
  { id: 4, name: "Kairi Wall", assigned: "45", completed: "26", rate: "70%" },
  { id: 5, name: "Ahmed Bryant", assigned: "29", completed: "22", rate: "86%" },
  { id: 6, name: "Laurel Floyd", assigned: "14", completed: "10", rate: "92%" },
  { id: 7, name: "Khari Wells", assigned: "45", completed: "25", rate: "88%" },
  { id: 8, name: "Evan Cobb", assigned: "50", completed: "30", rate: "94%" },
  { id: 9, name: "Royal Tran", assigned: "78", completed: "55", rate: "74%" },
  { id: 10, name: "Avery Bell", assigned: "15", completed: "08", rate: "65%" },
];

export const TeamPerformanceColumns: TableColumn<TeamPerformanceType>[] = [
  {
    name: "Team Member",
    selector: (row) => `${row.name}`,
    sortable: true,
  },
  {
    name: "Assigned",
    selector: (row) => `${row.assigned}`,
    sortable: true,
  },
  {
    name: "Completed",
    selector: (row) => `${row.completed}`,
    sortable: true,
  },
  {
    name: "Rate",
    selector: (row) => `${row.rate}`,
    sortable: true,
  },
];

const MonthlyExpense: ApexOptions = {
  series: [
    {
      name: "Monthly Expense",
      data: [0, 6, 30, 10, 20, 60, 30, 70, 70, 110, 70, 20, 70, 110, 50, 150, 50, 55, 0],
    },
  ],
  chart: { type: "area", height: 152, offsetY: -20, toolbar: { show: false } },
  stroke: { show: true, curve: "smooth", width: 2 },
  xaxis: { labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
  yaxis: { show: false },
  grid: { show: false },
  dataLabels: { enabled: false },
  colors: ["#7366FF"],
  fill: { type: "gradient", gradient: { shade: "light", opacityFrom: 0.8, opacityTo: 0, stops: [0, 100] } },
};

const YearlyExpense: ApexOptions = {
  series: [
    {
      name: "Yearly Expense",
      data: [50, 20, 50, 40, 30, 60, 30, 25, 48],
    },
  ],
  chart: {
    type: "bar",
    height: 140,
    stacked: false,
    offsetY: -40,
    toolbar: {
      show: false,
    },
    zoom: {
      enabled: false,
    },
  },
  grid: {
    show: false,
  },
  colors: [
    "rgba(101, 193, 92, 0.3)",
    "rgba(101, 193, 92, 0.3)",
    "rgba(101, 193, 92, 0.3)",
    "rgba(101, 193, 92, 0.3)",
    "rgba(101, 193, 92, 0.3)",
    "rgba(101, 193, 92, 0.3)",
    "rgba(101, 193, 92, 0.3)",
    "rgba(101, 193, 92, 0.3)",
    "#65c15c",
  ],
  plotOptions: {
    bar: {
      distributed: true,
      borderRadius: 0,
      columnWidth: "80%",
      dataLabels: {
        total: {
          enabled: false,
        },
      },
    },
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
  },
  yaxis: {
    show: false,
    min: 0,
    max: 60,
    tickAmount: 6,
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
  },
  tooltip: {
    enabled: true,
  },
  legend: {
    show: false,
  },
  dataLabels: {
    enabled: false,
  },
  fill: {
    opacity: 1,
  },
  responsive: [
    {
      breakpoint: 1400,
      options: {
        chart: {
          height: 120,
        },
      },
    },
    {
      breakpoint: 1350,
      options: {
        chart: {
          height: 122,
        },
      },
    },
    {
      breakpoint: 1200,
      options: {
        chart: {
          height: 110,
        },
      },
    },
    {
      breakpoint: 1060,
      options: {
        chart: {
          height: 115,
        },
      },
    },
    {
      breakpoint: 992,
      options: {
        chart: {
          height: 110,
        },
      },
    },
    {
      breakpoint: 768,
      options: {
        chart: {
          height: 130,
        },
      },
    },
  ],
};

export const ExpensesList: ExpenseType[] = [
  {
    id: 1,
    title: "Monthly Expenses",
    amount: 5476000,
    trend: "down",
    percentage: 4,
    chartId: "monthly-expense",
    chartOptions: MonthlyExpense,
  },
  {
    id: 2,
    title: "Yearly Expenses",
    amount: 6589120,
    trend: "up",
    percentage: 8,
    chartId: "yearly-expense",
    chartOptions: YearlyExpense,
  },
];

export const UpcomingDeadlinesList: UpcomingDeadlinesType[] = [
  { id: 1, employee: "Roma Chase", task: "Define project scope", deadline: "10 Jun 2024" },
  { id: 2, employee: "Krish Hart", task: "Gather requirements", deadline: "24 Jul 2024" },
  { id: 3, employee: "Alex Powell", task: "Develop project plan", deadline: "15 Aug 2024" },
  { id: 4, employee: "Carl Gates", task: "Design UI mockups", deadline: "29 Sep 2024" },
  { id: 5, employee: "Holly Fraz", task: "Conduct user testing", deadline: "31 Jun 2024" },
  { id: 6, employee: "Leonel Kirby", task: "Develop admin theme", deadline: "12 Feb 2024" },
  { id: 7, employee: "Mary Arroyo", task: "Develop JS theme", deadline: "27 Oct 2024" },
  { id: 8, employee: "Nia Duncan", task: "Testing yuri theme", deadline: "15 Sep 2024" },
  { id: 9, employee: "Lan Austin", task: "Testing riho theme", deadline: "10 Apr 2024" },
  { id: 10, employee: "Seven Cobb", task: "Webflow for yuri", deadline: "16 Jan 2024" },
];

export const UpcomingDeadlinesColumns: TableColumn<UpcomingDeadlinesType>[] = [
  {
    name: "Employee",
    selector: (row) => `${row.employee}`,
    sortable: true,
  },
  {
    name: "Task",
    selector: (row) => `${row.task}`,
    sortable: true,
  },
  {
    name: "Deadline",
    selector: (row) => `${row.deadline}`,
    sortable: true,
  },
];

export const ProjectsAnalysisOption: ApexOptions = {
  series: [
    {
      name: "Earnings",
      type: "column",
      data: [25, 18, 15, 32, 16, 22, 18, 24, 15, 22, 19, 24],
    },
    {
      name: "Task",
      type: "line",
      data: [40, 10, 50, 10, 70, 10, 65, 10, 55, 10, 75, 20],
    },
    {
      name: "Project",
      type: "line",
      data: [15, 41, 22, 30, 50, 15, 43, 23, 38, 20, 30, 10],
    },
  ],
  chart: {
    height: 290,
    type: "line",
    stacked: false,
    toolbar: {
      show: false,
    },
    dropShadow: {
      enabled: true,
      enabledOnSeries: [2],
      top: 10,
      left: 0,
      blur: 4,
      color: "#7366FF",
      opacity: 0.2,
    },
  },
  stroke: {
    width: [0, 2, 3],
    curve: "smooth",
    dashArray: [0, 4, 0],
  },
  plotOptions: {
    bar: {
      columnWidth: "30%",
    },
  },
  colors: ["var(--chart-progress-light)", "#ffb829", "#7366FF"],
  fill: {
    type: "solid",
    gradient: {
      shade: "dark",
      type: "vertical",
      opacityFrom: 1,
      opacityTo: 1,
      stops: [0, 100],
    },
  },
  grid: {
    borderColor: "var(--chart-border)",
    yaxis: {
      lines: {
        show: true,
      },
    },
  },
  legend: {
    show: false,
  },
  markers: {
    discrete: [
      {
        seriesIndex: 2,
        dataPointIndex: 0,
        fillColor: "#7366FF",
        strokeColor: "var(--white)",
        size: 6,
      },
      {
        seriesIndex: 2,
        dataPointIndex: 1,
        fillColor: "#7366FF",
        strokeColor: "var(--white)",
        size: 6,
      },
      {
        seriesIndex: 2,
        dataPointIndex: 2,
        fillColor: "#7366FF",
        strokeColor: "var(--white)",
        size: 6,
      },
      {
        seriesIndex: 2,
        dataPointIndex: 4,
        fillColor: "#7366FF",
        strokeColor: "var(--white)",
        size: 6,
      },
      {
        seriesIndex: 2,
        dataPointIndex: 5,
        fillColor: "#7366FF",
        strokeColor: "var(--white)",
        size: 6,
      },
      {
        seriesIndex: 2,
        dataPointIndex: 6,
        fillColor: "#7366FF",
        strokeColor: "var(--white)",
        size: 6,
      },
      {
        seriesIndex: 2,
        dataPointIndex: 7,
        fillColor: "#7366FF",
        strokeColor: "var(--white)",
        size: 6,
      },
      {
        seriesIndex: 2,
        dataPointIndex: 8,
        fillColor: "#7366FF",
        strokeColor: "var(--white)",
        size: 6,
      },
      {
        seriesIndex: 2,
        dataPointIndex: 9,
        fillColor: "#7366FF",
        strokeColor: "var(--white)",
        size: 6,
      },
      {
        seriesIndex: 2,
        dataPointIndex: 10,
        fillColor: "#7366FF",
        strokeColor: "var(--white)",
        size: 6,
      },
      {
        seriesIndex: 2,
        dataPointIndex: 11,
        fillColor: "#7366FF",
        strokeColor: "var(--white)",
        size: 6,
      },
      {
        seriesIndex: 2,
        dataPointIndex: 12,
        fillColor: "#7366FF",
        strokeColor: "var(--white)",
        size: 6,
      },
    ],
    hover: {
      size: 6,
      sizeOffset: 0,
    },
  },
  xaxis: {
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    tickPlacement: "on",
    labels: {
      style: {
        fontFamily: "Rubik, sans-serif",
        colors: ["#52526c"],
      },
    },
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
  },
  yaxis: {
    title: {
      text: undefined,
    },
    min: 0,
    max: 100,
    tickAmount: 5,
  },
  responsive: [
    {
      breakpoint: 1870,
      options: {
        chart: {
          height: 300,
        },
      },
    },
    {
      breakpoint: 1400,
      options: {
        chart: {
          height: 292,
        },
      },
    },
    {
      breakpoint: 486,
      options: {
        xaxis: {
          tickAmount: 4,
        },
      },
    },
  ],
};

export const RecentActivityList: RecentActivityType[] = [
  {
    id: 1,
    activityDescription: "Completed Project Definition",
    project: "Project Alpha",
    performedBy: "Eleanor Pena",
    date: "01 Jun 2024",
  },
  {
    id: 2,
    activityDescription: "Conducted user testing",
    project: "Project Beta",
    performedBy: "Arlene McCoy",
    date: "24 Jul 2024",
  },
  {
    id: 3,
    activityDescription: "Submitted initial design mockups",
    project: "Project Delta",
    performedBy: "Jerome Bell",
    date: "15 Aug 2024",
  },
  {
    id: 4,
    activityDescription: "Held kickoff meeting",
    project: "Project Delta",
    performedBy: "Theresa Webb",
    date: "29 Sep 2024",
  },
  {
    id: 5,
    activityDescription: "Collected client feedback",
    project: "Project Alpha",
    performedBy: "Darrell Steward",
    date: "31 Jun 2024",
  },
  {
    id: 6,
    activityDescription: "Login from IP 192.168.xx.xx",
    project: "Login",
    performedBy: "Rey Spears",
    date: "14 Feb 2024",
  },
  {
    id: 7,
    activityDescription: "Two-factor authentication",
    project: "Auth Setup",
    performedBy: "Zoya Little",
    date: "15 Sep 2024",
  },
  {
    id: 8,
    activityDescription: "Client meetings",
    project: "Manage API",
    performedBy: "Navy West",
    date: "28 Nov 2024",
  },
  {
    id: 9,
    activityDescription: "Clone react project",
    project: "State Manage",
    performedBy: "Levi Pope",
    date: "28 Feb 2024",
  },
  {
    id: 10,
    activityDescription: "Clone yuri project",
    project: "Admin Theme",
    performedBy: "Nyomi Gray",
    date: "19 Nov 2024",
  },
];

export const RecentActivityColumns: TableColumn<RecentActivityType>[] = [
  {
    name: "Activity Description",
    selector: (row) => `${row.activityDescription}`,
    sortable: true,
    grow: 2,
  },
  {
    name: "Project",
    selector: (row) => `${row.project}`,
    sortable: true,
  },
  {
    name: "Performed By",
    selector: (row) => `${row.performedBy}`,
    sortable: true,
  },
  {
    name: "date",
    selector: (row) => `${row.date}`,
    sortable: true,
  },
];
