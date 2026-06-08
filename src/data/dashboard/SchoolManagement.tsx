import { ImagePath } from "@/constants";
import {
  ActivityItem,
  NewStudentsType,
  StudentLeader,
  TopStudentsType,
  UnpaidFeesType,
} from "@/types/dashboard";
import { ApexFormatterOpts, ApexOptions } from "apexcharts";
import Image from "next/image";
import { TableColumn } from "react-data-table-component";

export const AcademicOption: ApexOptions = {
  series: [
    {
      name: "High - 2024",
      data: [20, 65, 147, 70, 100, 55],
    },
  ],
  fill: {
    type: "gradient",
    gradient: {
      type: "vertical",
      shadeIntensity: 0.4,
      gradientToColors: ["#54BA4A"],
      opacityFrom: 0.4,
      opacityTo: 0,
      stops: [0, 90, 100],
    },
  },
  chart: {
    height: 230,
    type: "area",
    dropShadow: {
      enabled: true,
      color: "#54BA4A",
      top: 8,
      left: 0,
      blur: 2,
      opacity: 0.2,
    },
    toolbar: {
      show: false,
    },
  },
  colors: ["#54BA4A", "#54BA4A"],
  dataLabels: {
    enabled: true,
  },
  stroke: {
    curve: "smooth",
    width: 3,
  },
  markers: {
    size: 1,
  },
  tooltip: {
    x: {
      show: false,
    },
  },
  xaxis: {
    categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    axisTicks: {
      show: false,
    },
    axisBorder: {
      show: false,
    },
  },
  yaxis: {
    min: 0,
    max: 160,
    tickAmount: 4,
  },
  legend: {
    position: "top",
    horizontalAlign: "right",
    floating: true,
    offsetY: -25,
    offsetX: -5,
  },
  responsive: [
    {
      breakpoint: 1131,
      options: {
        chart: {
          height: 210,
        },
      },
    },
    {
      breakpoint: 1007,
      options: {
        chart: {
          height: 225,
        },
      },
    },
  ],
};

export const SchoolOptions: ApexOptions = {
  series: [
    {
      name: "week",
      type: "area",
      data: [50, 90, 55, 65, 45, 60, 40, 78, 20, 20, 20],
    },
    {
      name: "performance",
      type: "line",
      data: [60, 95, 29, 44, 42, 95, 44, 30, 50, 25, 50],
    },
  ],
  chart: {
    height: 220,
    type: "line",
    stacked: false,
    toolbar: { show: false },
    dropShadow: {
      enabled: true,
      top: 4,
      left: 0,
      blur: 2,
      color: "#7366FF",
      opacity: 0.02,
    },
  },
  stroke: { width: [3, 3], curve: "smooth" },
  grid: {
    show: true,
    borderColor: "var(--chart-border)",
    strokeDashArray: 0,
    position: "back",
    xaxis: { lines: { show: true } },
  },
  colors: ["#7366FF", "#54BA4A"],
  fill: {
    type: ["gradient", "solid"],
    gradient: {
      shade: "light",
      type: "vertical",
      opacityFrom: 0.6,
      opacityTo: 0,
      stops: [0, 100],
    },
  },
  labels: [
    "Week 1",
    "Week 2",
    "Week 3",
    "Week 4",
    "Week 5",
    "Week 6",
    "Week 7",
    "Week 8",
    "Week 9",
    "Week 10",
    "Week 11",
    "Week 12",
  ],
  markers: {
    discrete: [
      {
        seriesIndex: 0,
        dataPointIndex: 5,
        fillColor: "#7064F5",
        strokeColor: "var(--white)",
        size: 6,
      },
      {
        seriesIndex: 1,
        dataPointIndex: 5,
        fillColor: "#54BA4A",
        strokeColor: "var(--white)",
        size: 6,
      },
    ],
    hover: { size: 6, sizeOffset: 0 },
  },
  xaxis: {
    type: "category",
    tickAmount: 4,
    tickPlacement: "between",
    tooltip: { enabled: false },
    axisBorder: { color: "var(--chart-border)" },
    axisTicks: { show: false },
  },
  yaxis: { min: 0, max: 100, tickAmount: 5 },
  legend: { show: false },
  tooltip: { shared: false, intersect: false },
  responsive: [
    { breakpoint: 1200, options: { chart: { height: 250 } } },
    { breakpoint: 1201, options: { chart: { height: 260 } } },
  ],
};

export const SchoolCards = [
  {
    id: 1,
    title: "Teachers",
    value: 1098,
    trend: "-3.7%",
    trendIcon: "down",
    textColor: "txt-warning",
    icon: "dashboard-7/icon-2.svg",
    lineImage: "dashboard-7/line.png",
  },
  {
    id: 2,
    title: "Students",
    value: 890,
    trend: "+6.7%",
    trendIcon: "up",
    textColor: "txt-primary",
    icon: "dashboard-7/icon1.svg",
    lineImage: "dashboard-7/line.png",
  },
  {
    id: 3,
    title: "Parents",
    value: 1018,
    trend: "+2.0%",
    trendIcon: "up",
    textColor: "txt-success",
    icon: "dashboard-7/icon-3.svg",
    lineImage: "dashboard-7/line.png",
  },
];

export const SchoolFinanceOption: ApexOptions = {
  series: [
    { name: "Income", type: "line", data: [45, 47, 30, 45, 30, 60] },
    { name: "Expense", type: "line", data: [55, 65, 55, 80, 40, 65] },
    { name: "Revenue", type: "line", data: [50, 40, 70, 40, 100, 70] },
  ],
  chart: {
    height: 265,
    type: "line",
    toolbar: { show: false },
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
    xaxis: { lines: { show: false } },
  },
  colors: ["#7366FF", "#54BA4A", "#FFAA05"],
  stroke: { width: 3, curve: "smooth" },
  markers: {
    size: 1,
    discrete: [
      {
        seriesIndex: 1,
        dataPointIndex: 3,
        fillColor: "#54BA4A",
        strokeColor: "var(--white)",
        size: 6,
      },
    ],
  },
  tooltip: { shared: false, intersect: false, marker: { show: true } },
  xaxis: {
    type: "category",
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    tickAmount: 12,
    crosshairs: { show: false },
    labels: {
      style: {
        colors: "var(--chart-text-color)",
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        fontWeight: 400,
      },
    },
    axisTicks: { show: false },
    axisBorder: { show: false },
    tooltip: { enabled: false },
  },
  fill: {
    opacity: 1,
    type: "gradient",
    gradient: {
      shade: "light",
      type: "horizontal",
      shadeIntensity: 1,
      opacityFrom: 0.95,
      opacityTo: 1,
      stops: [0, 90, 100],
    },
  },
  yaxis: { tickAmount: 5, labels: { show: false } },
  legend: { show: false },
  responsive: [
    { breakpoint: 1736, options: { chart: { height: 230, offsetX: 0 } } },
    { breakpoint: 1401, options: { chart: { height: 250, offsetX: 0 } } },
    { breakpoint: 1200, options: { chart: { height: 250 } } },
    { breakpoint: 1150, options: { chart: { height: 200 } } },
    { breakpoint: 1007, options: { chart: { height: 230 } } },
    { breakpoint: 754, options: { chart: { offsetY: -50 } } },
  ],
};

export const AttendanceCards = [
  {
    id: 1,
    title: "Homework",
    description: "Bring Something into the Classroom...",
    score: 89,
    total: 100,
    trend: "+80%",
    trendIcon: "up",
    trendColor: "txt-success",
    icon: "dashboard-7/attendance/1.png",
  },
  {
    id: 2,
    title: "Tests",
    description: "These 5 study tips can help you take...",
    score: 95,
    total: 100,
    trend: "+97%",
    trendIcon: "up",
    trendColor: "txt-success",
    icon: "dashboard-7/attendance/2.png",
  },
  {
    id: 3,
    title: "Attendance",
    description: "Student absence reduces even best...",
    score: 92,
    total: 100,
    trend: "+94%",
    trendIcon: "up",
    trendColor: "txt-success",
    icon: "dashboard-7/attendance/3.png",
  },
];

export const OptionsCurrentAcademic: ApexOptions = {
  series: [55, 55, 58, 45],
  chart: {
    width: 240,
    type: "polarArea",
    height: 240,
  },
  labels: ["Science", "Maths", "Economics", "History"],
  fill: {
    opacity: 1,
    type: "solid",
    colors: ["#7366FF", "#FFAA05", "#54BA4A", "#FF3364"],
  },
  stroke: {
    width: 0,
  },
  yaxis: {
    show: false,
  },
  legend: {
    position: "bottom",
    horizontalAlign: "center",
    fontSize: "14px",
    fontFamily: "Rubik, sans-serif",
    fontWeight: 400,
    labels: {
      useSeriesColors: false,
    },
    markers: {
      fillColors: ["#7366FF", "#FFAA05", "#54BA4A", "#FF3364"],
      size: 5,
      strokeWidth: 1,
      offsetX: 0,
      offsetY: 0,
    },
    itemMargin: {
      horizontal: 12,
      vertical: 12,
    },
  },
  plotOptions: {
    polarArea: {
      rings: {
        strokeWidth: 0,
      },
      spokes: {
        strokeWidth: 0,
      },
    },
  },
  theme: {
    monochrome: {
      enabled: true,
      shadeTo: "light",
      shadeIntensity: 0.6,
    },
  },
  responsive: [
    { breakpoint: 1870, options: { chart: { height: 260, offsetX: -15 } } },
    { breakpoint: 1626, options: { chart: { height: 240, offsetX: -15 } } },
    {
      breakpoint: 1500,
      options: { chart: { height: 230, offsetX: -15, offsetY: 40 } },
    },
    { breakpoint: 1199, options: { chart: { height: 230, offsetX: -10 } } },
    {
      breakpoint: 1093,
      options: { chart: { height: 220, offsetX: -20, offsetY: 50 } },
    },
    {
      breakpoint: 992,
      options: { chart: { height: 220, offsetX: -20, offsetY: 30 } },
    },
    {
      breakpoint: 885,
      options: { chart: { height: 220, offsetX: -10, offsetY: 20 } },
    },
    {
      breakpoint: 835,
      options: { chart: { height: 220, offsetX: -10, offsetY: 20 } },
    },
  ],
};

export const TasksList = [
  {
    id: 1,
    title: "Teacher Meeting & Campus Tour",
    classNumber: "Class Number 10",
    time: "11 : 00 AM",
    status: "In Progress",
  },
  {
    id: 2,
    title: "Exercise 1, 2 and Learn more Books",
    classNumber: "Class Number 11",
    time: "01 : 00 PM",
    status: "Done",
  },
  {
    id: 3,
    title: "Guest Lecture and Parent Meeting",
    classNumber: "Class Number 8",
    time: "09 : 00 AM",
    status: "Done",
  },
  {
    id: 4,
    title: "Meetup meeting with new Client",
    classNumber: "Class Number 11",
    time: "02 : 00 PM",
    status: "In Progress",
  },
];

export const ActivityList: ActivityItem[] = [
  {
    dotClass: "activity-dot-primary",
    date: "16 Feb, 2024",
    title:
      "We have over 25 years of experience. We've rented more than 250 properties and won awards.",
    description: "Jennyfar Lopez",
    author: "Jennyfar Lopez",
    timeAgo: "5 min ago",
    badge: {
      text: "New",
      className: "badge alert-light-success txt-success ms-2 f-w-600",
    },
  },
  {
    dotClass: "activity-dot-secondary",
    date: "17 Feb, 2024",
    title:
      "Drawing Competition, Story Telling Competition, Craft and Creativity & Dance Competition",
    description: "Rubi Rao",
    author: "Rubi Rao",
    timeAgo: "10 min ago",
  },
  {
    dotClass: "activity-dot-success",
    date: "18 Feb, 2024",
    title:
      "Announces a series of Parent Education Webinars for connected parents",
    description: "Jenny Wilson",
    author: "Jenny Wilson",
    timeAgo: "1 hr ago",
  },
  {
    dotClass: "activity-dot-warning",
    date: "19 Feb, 2024",
    title:
      "Rakhi Making Competition & Independence day and Investiture Ceremony",
    description: "Cameron Williamson",
    author: "Cameron Williamson",
    timeAgo: "10 min ago",
  },
];

export const StudentLeaderList: StudentLeader[] = [
  {
    rank: 1,
    rankImg: "dashboard-7/attendance/student-leader/rank-1.svg",
    userImg: "dashboard-7/attendance/student-leader/user-1.jpg",
    name: "Jacob",
    grade: "Grade 10",
    percentage: "98.75%",
  },
  {
    rank: 2,
    rankImg: "dashboard-7/attendance/student-leader/rank-2.svg",
    userImg: "dashboard-7/attendance/student-leader/user-2.jpg",
    name: "Jenny",
    grade: "Grade 09",
    percentage: "92.60%",
  },
  {
    rank: 3,
    rankImg: "dashboard-7/attendance/student-leader/rank-3.svg",
    userImg: "dashboard-7/attendance/student-leader/user-3.jpg",
    name: "Nick",
    grade: "Grade 11",
    percentage: "88.90%",
  },
  {
    rank: 4,
    userImg: "dashboard-7/attendance/student-leader/user-4.jpg",
    name: "Bob",
    grade: "Grade 12",
    percentage: "79.48%",
  },
  {
    rank: 5,
    userImg: "dashboard-7/attendance/student-leader/user-5.jpg",
    name: "Ralph",
    grade: "Grade 08",
    percentage: "75.95%",
  },
];

export const UnpaidFeesList: UnpaidFeesType[] = [
  {
    id: 1,
    name: "Zoey Foster",
    image: "dashboard/user/10.jpg",
    stuId: "#35874",
    standard: "6th Class",
    section: "A",
    fees: "$87",
    dueDate: "Jun 12, 2024",
  },
  {
    id: 2,
    name: "Grace Bennett",
    image: "dashboard/user/11.jpg",
    stuId: "#25896",
    standard: "8th Class",
    section: "B",
    fees: "$36",
    dueDate: "May 08, 2024",
  },
  {
    id: 3,
    name: "Stella Morgan",
    image: "dashboard/user/12.jpg",
    stuId: "#52689",
    standard: "9th Class",
    section: "C",
    fees: "$25",
    dueDate: "Apr 25, 2024",
  },
  {
    id: 4,
    name: "Aiden Carter",
    image: "dashboard/user/13.jpg",
    stuId: "#10241",
    standard: "5th Class",
    section: "B",
    fees: "$25",
    dueDate: "Mar 14, 2024",
  },
  {
    id: 5,
    name: "Levi Ramirez",
    image: "user/6.jpg",
    stuId: "#20345",
    standard: "9th Class",
    section: "A",
    fees: "$89",
    dueDate: "Jun 14, 2024",
  },
  {
    id: 6,
    name: "Brooklyn Pli",
    image: "user/3.png",
    stuId: "#24533",
    standard: "4th Class",
    section: "A",
    fees: "$25",
    dueDate: "Jun 25, 2024",
  },
  {
    id: 7,
    name: "Kennedy Carter",
    image: "user/10.jpg",
    stuId: "#10002",
    standard: "9th Class",
    section: "B",
    fees: "$48",
    dueDate: "Feb 02, 2024",
  },
  {
    id: 8,
    name: "Jacob Miller",
    image: "user/12.png",
    stuId: "#10542",
    standard: "2th Class",
    section: "C",
    fees: "$58",
    dueDate: "Nov 08, 2024",
  },
];

const CommonStudentName = ({
  image,
  name,
}: {
  image: string;
  name: string;
}) => {
  return (
    <div className="common-flex align-items-center">
      <Image
        className="img-fluid img-40 rounded-circle me-2"
        src={`${ImagePath}/${image}`}
        alt="student"
        width={40}
        height={40}
        unoptimized
      />
      <div className="img-content-box">
        <a className="f-w-500 txt-dark" href="user_profile">
          {name}
        </a>
      </div>
    </div>
  );
};

export const UnpaidFeesColumn: TableColumn<UnpaidFeesType>[] = [
  {
    name: "Name",
    selector: (row) => row.name,
    cell: (row) => <CommonStudentName image={row.image} name={row.name} />,
    sortable: true,
    grow: 2,
  },
  {
    name: "ID",
    selector: (row) => `${row.stuId}`,
    sortable: true,
  },
  {
    name: "Standard",
    selector: (row) => row.standard,
    sortable: true,
  },
  {
    name: "Section",
    selector: (row) => row.section,
    sortable: true,
  },
  {
    name: "Fees",
    selector: (row) => row.fees,
    sortable: true,
  },
  {
    name: "Due Date",
    selector: (row) => row.dueDate,
    sortable: true,
  },
];

export const TopStudentsList: TopStudentsType[] = [
  {
    id: 1,
    name: "Wade Warren",
    image: "dashboard/user/1.jpg",
    stuId: "#84552",
    marks: "355",
    percentage: "88.75%",
    year: "2023",
    standard: "6th Class",
  },
  {
    id: 2,
    name: "Jenny Wilson",
    image: "dashboard/user/2.jpg",
    stuId: "#67893",
    marks: "343",
    percentage: "85.45%",
    year: "2022",
    standard: "10th Class",
  },
  {
    id: 3,
    name: "Guy Hawkins",
    image: "dashboard/user/4.jpg",
    stuId: "#89901",
    marks: "362",
    percentage: "90.50%",
    year: "2021",
    standard: "8th Class",
  },
  {
    id: 4,
    name: "Jacob Jones",
    image: "dashboard/user/5.jpg",
    stuId: "#96512",
    marks: "384",
    percentage: "89.12%",
    year: "2020",
    standard: "9th Class",
  },
  {
    id: 5,
    name: "Alexis Taylor",
    image: "dashboard/user/3.jpg",
    stuId: "#35698",
    marks: "254",
    percentage: "68.12%",
    year: "2024",
    standard: "12th Class",
  },
  {
    id: 6,
    name: "Eriko Fonsa",
    image: "dashboard/user/6.jpg",
    stuId: "#25478",
    marks: "526",
    percentage: "78.12%",
    year: "2020",
    standard: "10th Class",
  },
  {
    id: 7,
    name: "Luke Mitchell",
    image: "dashboard/user/7.jpg",
    stuId: "#96356",
    marks: "214",
    percentage: "98.25%",
    year: "2019",
    standard: "6th Class",
  },
  {
    id: 8,
    name: "Caleb Rivera",
    image: "dashboard/user/8.jpg",
    stuId: "#72471",
    marks: "369",
    percentage: "84.28%",
    year: "2018",
    standard: "9th Class",
  },
];

export const TopStudentsColumn: TableColumn<TopStudentsType>[] = [
  {
    name: "ID",
    selector: (row) => `${row.stuId}`,
    sortable: true,
  },
  {
    name: "Name",
    selector: (row) => row.name,
    cell: (row) => <CommonStudentName image={row.image} name={row.name} />,
    sortable: true,
    grow: 2,
  },
  {
    name: "Marks",
    selector: (row) => row.marks,
    sortable: true,
  },
  {
    name: "Percentage",
    selector: (row) => row.percentage,
    sortable: true,
  },
  {
    name: "Year",
    selector: (row) => row.year,
    sortable: true,
  },
  {
    name: "Standard",
    selector: (row) => row.standard,
    sortable: true,
  },
];

export const TotalStudentOption: ApexOptions = {
  series: [60, 40],
  labels: ["Boys", "Girls"],
  chart: {
    height: 338,
    type: "donut",
  },
  plotOptions: {
    pie: {
      expandOnClick: false,
      donut: {
        size: "75%",
        labels: {
          show: true,
          name: {
            offsetY: 4,
          },
          value: {
            fontSize: "14px",
            offsetY: 10,
            fontFamily: "Rubik, sans-serif",
            fontWeight: 400,
            color: "#52526C",
          },
          total: {
            show: true,
            fontSize: "20px",
            fontWeight: 500,
            fontFamily: "Rubik, sans-serif",
            label: "100",
            formatter: () => "Total",
          },
        },
      },
    },
  },
  dataLabels: {
    enabled: false,
  },
  colors: ["#7366FF", "#ffb829"],
  fill: {
    type: "solid",
  },
  legend: {
    show: true,
    position: "bottom",
    horizontalAlign: "center",
    fontSize: "14px",
    fontFamily: "Rubik, sans-serif",
    fontWeight: 500,
    labels: {
      colors: "var(--chart-text-color)",
    },
    formatter: (seriesName: string, opts?: ApexFormatterOpts) => {
      if (!opts) return seriesName;

      const { seriesIndex, w } = opts;
      const value = w.globals.series[seriesIndex];

      return `${seriesName} - ${value}`;
    },
    markers: {
      size: 8,
    },
  },
  stroke: {
    width: 0,
  },
  responsive: [
    {
      breakpoint: 576,
      options: {
        chart: {
          height: 280,
        },
      },
    },
  ],
};

export const NewStudentsList: NewStudentsType[] = [
  {
    id: 1,
    name: "Wade Warren",
    image: "dashboard-11/user/4.jpg",
    stuId: "#698247",
    standard: "3th Class",
    section: "B",
    admissionDate: "Jun 25, 2024",
  },
  {
    id: 2,
    name: "Jenny Wilson",
    image: "dashboard-11/user/3.jpg",
    stuId: "#358964",
    standard: "12th Class",
    section: "C",
    admissionDate: "April 28, 2024",
  },
  {
    id: 3,
    name: "Guy Hawkins",
    image: "dashboard-11/user/1.jpg",
    stuId: "#986574",
    standard: "5th Class",
    section: "C",
    admissionDate: "April 26, 2024",
  },
  {
    id: 4,
    name: "Jacob Jones",
    image: "dashboard-9/user/5.png",
    stuId: "#687256",
    standard: "6th Class",
    section: "B",
    admissionDate: "March 13, 2024",
  },
  {
    id: 5,
    name: "Austin Taylor",
    image: "dashboard-9/user/1.png",
    stuId: "#235648",
    standard: "8th Class",
    section: "C",
    admissionDate: "March 25, 2024",
  },
  {
    id: 6,
    name: "Stella Morgan",
    image: "dashboard-9/user/2.png",
    stuId: "#658965",
    standard: "3th Class",
    section: "A",
    admissionDate: "March 02, 2024",
  },
  {
    id: 7,
    name: "Lily Turner",
    image: "dashboard-9/user/3.png",
    stuId: "#965824",
    standard: "10th Class",
    section: "A",
    admissionDate: "March 15, 2024",
  },
  {
    id: 8,
    name: "Dylan Harris",
    image: "dashboard-9/user/4.png",
    stuId: "#356896",
    standard: "6th Class",
    section: "A",
    admissionDate: "March 08, 2024",
  },
];

export const NewStudentsColumn: TableColumn<NewStudentsType>[] = [
  {
    name: "Name",
    selector: (row) => row.name,
    cell: (row) => <CommonStudentName image={row.image} name={row.name} />,
    sortable: true,
    grow: 2,
  },
  {
    name: "ID",
    selector: (row) => `${row.stuId}`,
    sortable: true,
  },
  {
    name: "Standard",
    selector: (row) => row.standard,
    sortable: true,
  },
  {
    name: "Section",
    selector: (row) => row.section,
    sortable: true,
  },
  {
    name: "Admission Date",
    selector: (row) => row.admissionDate,
    sortable: true,
  },
];

export const AttendanceOption: ApexOptions = {
  series: [
    { name: "Total Present", data: [43, 30, 20, 30, 20, 30, 41] },
    { name: "Total Absent", data: [15, 15, 50, 10, 60, 15, 15] },
  ],
  chart: {
    type: "bar",
    height: 340,
    toolbar: { show: false },
  },
  plotOptions: {
    bar: {
      horizontal: false,
      columnWidth: "55%",
    },
  },
  dataLabels: { enabled: false },
  stroke: { show: true, width: 2, colors: ["transparent"] },
  grid: { show: true, borderColor: "var(--chart-border)" },
  xaxis: {
    categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    axisTicks: { show: false },
    labels: {
      style: {
        colors: "var(--chart-text-color)",
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        fontWeight: 400,
      },
    },
  },
  yaxis: {
    min: 0,
    max: 60,
    tickAmount: 6,
    labels: {
      style: {
        colors: "var(--chart-text-color)",
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        fontWeight: 400,
      },
    },
  },
  colors: ["var(--theme-default)", "#54BA4A"],
  fill: { opacity: 1 },
  legend: { show: false },
  responsive: [
    { breakpoint: 1661, options: { chart: { height: 325 } } },
    { breakpoint: 1531, options: { chart: { height: 380 } } },
    { breakpoint: 1400, options: { chart: { height: 370 } } },
    { breakpoint: 1200, options: { chart: { height: 320 } } },
    { breakpoint: 771, options: { chart: { height: 275 } } },
    { breakpoint: 590, options: { chart: { height: 215 } } },
  ],
};
