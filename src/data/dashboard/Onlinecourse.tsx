import { ImagePath } from "@/constants";
import {
  CompletedCourseType,
  CourseBoxType,
  TopMentorsType,
} from "@/types/dashboard";
import { ApexFormatterOpts, ApexOptions } from "apexcharts";
import Image from "next/image";
import { TableColumn } from "react-data-table-component";

export const CourseBoxList: CourseBoxType[] = [
  {
    id: 1,
    icon: "course-1",
    count: 100,
    title: "Completed Courses",
    link: "course_list_view",
  },
  {
    id: 2,
    icon: "course-2",
    iconColor: "warning",
    count: 80,
    title: "In Progress Courses",
    link: "course_list_view",
  },
];

export const SquareGroupList = [
  { id: 1, className: "square-1 warning" },
  { id: 2, className: "square-1 primary" },
  { id: 3, className: "square-2 warning1" },
  { id: 4, className: "square-3 danger" },
  { id: 5, className: "square-4 light" },
  { id: 6, className: "square-5 warning" },
  { id: 7, className: "square-6 success" },
  { id: 8, className: "square-7 success" },
];

export const RadialBarChartConfig: ApexOptions = {
  series: [38, 60],
  chart: {
    width: 240,
    height: 330,
    type: "radialBar",
    offsetX: -28,
  },
  plotOptions: {
    radialBar: {
      dataLabels: {
        name: {
          offsetY: 20,
          color: "var(--chart-text-color)",
          fontFamily: "Rubik, sans-serif",
          fontWeight: 500,
        },
        value: {
          fontSize: "22px",
          offsetY: -16,
          fontFamily: "Rubik, sans-serif",
          fontWeight: 500,
        },
        total: {
          show: true,
          label: "Task Done!",
          fontSize: "12px",
          formatter: function () {
            return "89%";
          },
        },
      },
      hollow: {
        margin: 5,
        size: "70%",
        image: `${ImagePath}/dashboard-3/round.png`,
        imageWidth: 115,
        imageHeight: 115,
        imageClipped: false,
      },
      track: {
        background: "transparent",
      },
    },
  },
  colors: ["var(--theme-default)", "#FFA941"],
  labels: ["Progress", "Done"],
  stroke: {
    lineCap: "round",
  },
  legend: {
    show: true,
    position: "bottom",
    horizontalAlign: "center",
    offsetY: -90,
    fontSize: "14px",
    fontFamily: "Rubik, sans-serif",
    fontWeight: 500,
    labels: {
      colors: "var(--chart-text-color)",
    },
    markers: {
      size: 4,
    },
  },
  responsive: [
    {
      breakpoint: 1830,
      options: {
        chart: {
          height: 330,
          offsetX: -40,
        },
      },
    },
    {
      breakpoint: 1750,
      options: {
        chart: {
          offsetX: -50,
        },
      },
    },
    {
      breakpoint: 1661,
      options: {
        chart: {
          offsetX: -10,
        },
      },
    },
    {
      breakpoint: 1530,
      options: {
        chart: {
          offsetX: -25,
        },
      },
    },
    {
      breakpoint: 1447,
      options: {
        chart: {
          height: 260,
        },
      },
    },
    {
      breakpoint: 1400,
      options: {
        chart: {
          offsetX: 10,
          height: 285,
        },
      },
    },
    {
      breakpoint: 1300,
      options: {
        chart: {
          offsetX: -10,
        },
      },
    },
    {
      breakpoint: 1200,
      options: {
        chart: {
          width: 255,
          height: 320,
        },
      },
    },
    {
      breakpoint: 992,
      options: {
        chart: {
          width: 245,
          height: 290,
        },
      },
    },
    {
      breakpoint: 614,
      options: {
        chart: {
          height: 270,
        },
      },
    },
    {
      breakpoint: 600,
      options: {
        chart: {
          width: 225,
        },
      },
    },
  ],
};

export const LearningOverviewOption: ApexOptions = {
  series: [
    { name: "growth", type: "line", data: [25, 30, 43, 25, 38, 25, 33, 25] },
    { name: "growth", type: "line", data: [25, 30, 41, 25, 36, 25, 31, 25] },
    { name: "growth", type: "line", data: [25, 29, 37, 25, 34, 25, 29, 25] },
    { name: "growth", type: "line", data: [25, 28, 34, 25, 32, 25, 28, 25] },
    { name: "growth", type: "line", data: [25, 27, 30, 25, 28, 25, 27, 25] },
    { name: "growth", type: "line", data: [25, 26, 24, 25, 24, 25, 24, 25] },
    { name: "growth", type: "line", data: [25, 26, 20, 25, 21, 25, 23, 25] },
    { name: "growth", type: "line", data: [25, 24, 16, 25, 18, 25, 22, 25] },
    { name: "growth", type: "line", data: [25, 23, 12, 25, 15, 25, 21, 25] },
    { name: "growth", type: "line", data: [25, 23, 10, 25, 13, 25, 19, 25] },
    { name: "growth", type: "area", data: [25, 28, 37, 25, 33, 25, 27, 25] },
  ],
  chart: {
    height: 315,
    type: "line",
    toolbar: { show: false },
  },
  grid: {
    show: true,
    borderColor: "var(--chart-border)",
    xaxis: { lines: { show: true } },
  },
  colors: [
    "var(--theme-default)",
    "#F47DEA",
    "#FFA941",
    "#FFC200",
    "#54BA4A",
    "#3DA831",
    "#57B9F6",
    "#FF3377",
    "#773ACE",
    "#945CFF",
    "#7366ff",
  ],
  stroke: {
    width: 1.5,
    curve: "smooth",
  },
  markers: {
    discrete: [
      {
        seriesIndex: 0,
        dataPointIndex: 0,
        fillColor: "#7064F5",
        strokeColor: "var(--white)",
        size: 6,
      },
      {
        seriesIndex: 1,
        dataPointIndex: 5,
        fillColor: "#7064F5",
        strokeColor: "var(--white)",
        size: 6,
      },
      {
        seriesIndex: 2,
        dataPointIndex: 3,
        fillColor: "#7064F5",
        strokeColor: "var(--white)",
        size: 6,
      },
    ],
  },
  tooltip: {
    shared: false,
    intersect: false,
  },
  xaxis: {
    type: "category",
    categories: [
      "Sep 5",
      "Sep 8",
      "Sep 12",
      "Sep 16",
      "Sep 18",
      "Sep 17",
      "Sep 23",
      "Sep 26",
    ],
    tickAmount: 12,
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
    type: [
      "solid",
      "solid",
      "solid",
      "solid",
      "solid",
      "solid",
      "solid",
      "solid",
      "solid",
      "solid",
      "gradient",
    ],
    gradient: {
      shade: "light",
      type: "vertical",
      shadeIntensity: 0.5,
      opacityFrom: 0.5,
      opacityTo: 0,
      stops: [0, 80, 100],
    },
  },
  yaxis: {
    min: 0,
    max: 50,
    tickAmount: 5,
    labels: {
      style: {
        colors: "var(--chart-text-color)",
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        fontWeight: 400,
      },
    },
  },
  legend: { show: false },
  responsive: [
    {
      breakpoint: 1661,
      options: { chart: { height: 270 } },
    },
  ],
};

export const StatsData = [
  { label: "Time Spent", value: 30 },
  { label: "Course Subscribe", value: 45, className: "activity-details" },
  { label: "Exams Passed", value: 12 },
];

export const ActivityHoursOption: ApexOptions = {
  series: [
    {
      name: "Activity",
      data: [2, 4, 2.5, 1.5, 5.5, 1.5, 4],
    },
  ],
  chart: {
    height: 310,
    type: "bar",
    toolbar: {
      show: false,
    },
    dropShadow: {
      enabled: true,
      top: 10,
      left: 0,
      blur: 5,
      color: "#7064F5",
      opacity: 0.35,
    },
  },
  plotOptions: {
    bar: {
      borderRadius: 6,
      columnWidth: "30%",
    },
  },
  dataLabels: {
    enabled: false,
  },
  xaxis: {
    categories: ["S", "M", "T", "W", "T", "F", "S"],
    labels: {
      style: {
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        colors: "var(--chart-text-color)",
      },
    },
    axisBorder: { show: false },
    axisTicks: { show: false },
    tooltip: { enabled: false },
  },
  yaxis: {
    axisBorder: { show: false },
    axisTicks: { show: false },
    labels: {
      formatter: (val: number) => `${val} Hr`,
      style: {
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        colors: "var(--chart-text-color)",
      },
    },
  },
  grid: {
    borderColor: "var(--chart-dashed-border)",
    strokeDashArray: 5,
  },
  colors: ["#7064F5", "#8D83FF"],
  fill: {
    type: "gradient",
    gradient: {
      shade: "light",
      type: "vertical",
      gradientToColors: ["#7064F5", "#8D83FF"],
      opacityFrom: 0.98,
      opacityTo: 0.85,
      stops: [0, 100],
    },
  },
  responsive: [
    {
      breakpoint: 1200,
      options: {
        chart: {
          height: 200,
        },
      },
    },
  ],
};

export const UpcomingOptions: ApexOptions = {
  series: [
    {
      data: [
        {
          x: "Development",
          y: [
            new Date("2022-01-20").getTime(),
            new Date("2022-03-08").getTime(),
          ],
          strokeColor: "var(--theme-default)",
        },
        {
          x: "Marketing",
          y: [
            new Date("2022-01-08").getTime(),
            new Date("2022-02-28").getTime(),
          ],
          strokeColor: "#54BA4A",
        },
        {
          x: "UI/UX Design",
          y: [
            new Date("2022-02-01").getTime(),
            new Date("2022-03-10").getTime(),
          ],
          strokeColor: "#FFAA05",
        },
        {
          x: "Data Mining",
          y: [
            new Date("2022-02-10").getTime(),
            new Date("2022-03-15").getTime(),
          ],
          strokeColor: "#FF3364",
        },
      ],
    },
  ],
  chart: {
    height: 305,
    type: "rangeBar",
    toolbar: {
      show: false,
    },
  },
  plotOptions: {
    bar: {
      horizontal: true,
      distributed: true,
      barHeight: "50%",
      dataLabels: {
        hideOverflowingLabels: false,
      },
    },
  },
  dataLabels: {
    enabled: true,
    formatter: function (_val: number, opts?: ApexFormatterOpts) {
      if (!opts) return "";

      return opts.w.globals.labels[opts.dataPointIndex] ?? "";
    },
    textAnchor: "middle",
    offsetX: 0,
    offsetY: 0,
    background: {
      enabled: true,
      foreColor: "var(--chart-text-color)",
      padding: 10,
      borderRadius: 12,
      borderWidth: 1,
      opacity: 0.9,
    },
  },
  xaxis: {
    type: "datetime",
    position: "top",
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: {
    show: false,
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  grid: {
    row: {
      colors: ["var(--light-background)", "var(--white)"],
      opacity: 1,
    },
  },
  stroke: {
    width: 2,
    colors: ["transparent"],
  },
  fill: {
    type: "solid",
    opacity: 0,
  },
  states: {
    hover: { filter: { type: "none" } },
    active: {
      allowMultipleDataPointsSelection: false,
      filter: { type: "none" },
    },
  },
  responsive: [
    { breakpoint: 1661, options: { chart: { height: 300 } } },
    { breakpoint: 1200, options: { chart: { height: 360 } } },
    { breakpoint: 575, options: { chart: { height: 300 } } },
  ],
};

export const TopMentorsList: TopMentorsType[] = [
  {
    id: 1,
    name: "Kathrin Ney",
    image: "dashboard/user/6.jpg",
    expertise: "Data Science",
    courses: "550",
    experience: "10 Year",
  },
  {
    id: 2,
    name: "Mili Pais",
    image: "dashboard/user/3.jpg",
    expertise: "UI/UX Designer",
    courses: "210",
    experience: "06 Year",
  },
  {
    id: 3,
    name: "Robert Fox",
    image: "dashboard/user/4.jpg",
    expertise: "English Literature",
    courses: "920",
    experience: "15 Year",
  },
  {
    id: 4,
    name: "Caleb Riv",
    image: "dashboard/user/2.jpg",
    expertise: "Web Designer",
    courses: "110",
    experience: "12 Year",
  },
  {
    id: 5,
    name: "Caryl Kauth",
    image: "dashboard/user/1.jpg",
    expertise: "JS Developer",
    courses: "120",
    experience: "10 Year",
  },
  {
    id: 6,
    name: "Eriko Fonsa",
    image: "dashboard/user/5.jpg",
    expertise: "Painter",
    courses: "360",
    experience: "06 Year",
  },
  {
    id: 7,
    name: "Olivia Gor",
    image: "dashboard/user/13.jpg",
    expertise: "Mathematics",
    courses: "221",
    experience: "08 Year",
  },
  {
    id: 8,
    name: "Emily Park",
    image: "dashboard/user/10.jpg",
    expertise: "Painter",
    courses: "859",
    experience: "03 Year",
  },
];

const TopMentorsName = ({ item }: { item: TopMentorsType }) => {
  return (
    <div className="common-flex align-items-center">
      <Image
        className="img-fluid rounded-circle"
        src={`${ImagePath}/${item.image}`}
        alt="laptop"
        width={38}
        height={38}
        unoptimized
      />
      <a className="f-w-500 txt-dark" href="seller_list">
        {item.name}
      </a>
    </div>
  );
};

export const TopMentorsColumn: TableColumn<TopMentorsType>[] = [
  {
    name: "Mentor Name",
    selector: (row) => row.name,
    cell: (row) => <TopMentorsName item={row} />,
    sortable: true,
  },
  {
    name: "Expertise",
    selector: (row) => `${row.expertise}`,
    sortable: true,
  },
  {
    name: "Courses",
    selector: (row) => row.courses,
    sortable: true,
  },
  {
    name: "Experience",
    selector: (row) => row.experience,
    sortable: true,
  },
];

export const CompletedCourseList: CompletedCourseType[] = [
  {
    id: 1,
    name: "Cody Fisher",
    image: "dashboard/user/7.jpg",
    courseName: "Python",
    completionDate: "Oct 25, 2024",
    mentorName: "Wade Warren",
  },
  {
    id: 2,
    name: "Alexis Taylor",
    image: "dashboard/user/12.jpg",
    courseName: "Analysis",
    completionDate: "May 20, 2024",
    mentorName: "Dylan Sullivan",
  },
  {
    id: 3,
    name: "Jenny Wilson",
    image: "user/10.jpg",
    courseName: "Development",
    completionDate: "Apr 28, 2024",
    mentorName: "Guy Hawkins",
  },
  {
    id: 4,
    name: "Lily Ramirez",
    image: "dashboard/user/2.jpg",
    courseName: "Marketing",
    completionDate: "Mar 13, 2024",
    mentorName: "Ethan Brooks",
  },
  {
    id: 5,
    name: "Andrew Price",
    image: "dashboard/user/11.jpg",
    courseName: "Developer",
    completionDate: "Feb 12, 2024",
    mentorName: "Nathan Cooper",
  },
  {
    id: 6,
    name: "Luke Mitchell",
    image: "user/6.jpg",
    courseName: "Mathematics",
    completionDate: "Apr 12, 2024",
    mentorName: "Owen Davis",
  },
  {
    id: 7,
    name: "Caleb Rivera",
    image: "user/3.png",
    courseName: "Architect",
    completionDate: "May 09, 2024",
    mentorName: "Zoey Jenkins",
  },
  {
    id: 8,
    name: "Chloe Wilson",
    image: "user/14.png",
    courseName: "Writer",
    completionDate: "May 04, 2024",
    mentorName: "Alexis Taylor",
  },
];

const CompletedCourseName = ({ item }: { item: CompletedCourseType }) => {
  return (
    <div className="common-flex align-items-center">
      <Image
        className="img-fluid rounded-2"
        src={`${ImagePath}/${item.image}`}
        alt="laptop"
        width={40}
        height={40}
        unoptimized
      />
      <a className="f-w-500 txt-dark" href="seller_list">
        {item.name}
      </a>
    </div>
  );
};

export const CompletedCourseColumn: TableColumn<CompletedCourseType>[] = [
  {
    name: "Student Name",
    selector: (row) => row.name,
    cell: (row) => <CompletedCourseName item={row} />,
    sortable: true,
  },
  {
    name: "Course Name",
    selector: (row) => `${row.courseName}`,
    sortable: true,
  },
  {
    name: "Completion Date",
    selector: (row) => row.completionDate,
    sortable: true,
  },
  {
    name: "Mentor Name",
    selector: (row) => row.mentorName,
    sortable: true,
  },
];

export const CourseCardList = [
  {
    id: 1,
    title: "Management",
    icon: "dashboard-3/course/1.svg",
    arrow: "dashboard-3/course/back-arrow/1.png",
  },
  {
    id: 2,
    title: "Web Devlopment",
    icon: "dashboard-3/course/2.svg",
    arrow: "dashboard-3/course/back-arrow/2.png",
  },
  {
    id: 3,
    title: "Business Analytics",
    icon: "dashboard-3/course/3.svg",
    arrow: "dashboard-3/course/back-arrow/1.png",
  },
  {
    id: 4,
    title: "Marketing",
    icon: "dashboard-3/course/4.svg",
    arrow: "dashboard-3/course/back-arrow/3.png",
  },
];

export const ScheduleList = [
  {
    id: 1,
    title: "Web Design",
    image: "dashboard/user/4.jpg",
    date: "March 3, 2024",
    time: "09.00 - 12.00 AM",
    color: "primary",
  },
  {
    id: 2,
    title: "UI/UX Design",
    image: "dashboard/user/2.jpg",
    date: "April 10, 2024",
    time: "11.00 - 1.00 PM",
    color: "warning",
  },
];

export const Lesson1 = {
  color: [
    "var(--theme-default)",
    "var(--chart-progress-light)",
    "var(--chart-progress-light)",
    "var(--chart-progress-light)",
    "var(--chart-progress-light)",
    "var(--chart-progress-light)",
    "var(--chart-progress-light)",
  ],
  lessonYseries: [20, 5, 5, 5, 5, 5, 5],
};

export const Lesson2 = {
  color: [
    "var(--theme-default)",
    "var(--chart-progress-light)",
    "var(--chart-progress-light)",
    "var(--chart-progress-light)",
  ],
  lessonYseries: [50, 10, 10, 10],
};

export const Lesson3 = {
  color: [
    "var(--theme-default)",
    "var(--chart-progress-light)",
    "var(--chart-progress-light)",
    "var(--chart-progress-light)",
    "var(--chart-progress-light)",
    "var(--chart-progress-light)",
    "var(--chart-progress-light)",
    "var(--chart-progress-light)",
    "var(--chart-progress-light)",
    "var(--chart-progress-light)",
  ],
  lessonYseries: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
};

export const LessonsList = [
  {
    id: 1,
    image: "dashboard-3/lessons/1.png",
    title: "UI/UX",
    subtitle: "Web design",
    chart: Lesson1,
  },
  {
    id: 2,
    image: "dashboard-3/lessons/2.png",
    title: "Vue 3",
    subtitle: "JS Framework",
    chart: Lesson2,
  },
  {
    id: 3,
    image: "dashboard-3/lessons/3.png",
    title: "Bootstrap 5",
    subtitle: "Framework",
    chart: Lesson3,
  },
];
