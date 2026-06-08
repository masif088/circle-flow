import { ImagePath } from "@/constants";
import { ActivityUpdate, AttOverviewType, EmployeeListType, LeaveRequestType } from "@/types/dashboard";
import SvgIcon from "@/utils/SvgIcon";
import { ApexOptions } from "apexcharts";
import Image from "next/image";
import { TableColumn } from "react-data-table-component";
import { Badge } from "reactstrap";

export const TopCardList = [
  {
    title: "Total Employees",
    count: 356,
    icon: "analytics-user",
    bgClass: "bg-light-primary",
    fillClass: "fill-primary",
  },
  {
    title: "Hired Candidates",
    count: 100,
    icon: "hire-candidate",
    bgClass: "bg-light-secondary",
    fillClass: "fill-secondary",
  },
  {
    title: "Gross Salary",
    count: 562210,
    icon: "gross-salary",
    bgClass: "bg-light-warning",
    fillClass: "fill-warning",
  },
  {
    title: "New Employee",
    count: 70,
    icon: "new-employee",
    bgClass: "bg-light-success",
    fillClass: "fill-success",
  },
];

export const AppOverviewOption: ApexOptions = {
  series: [
    {
      type: "rangeArea",
      name: "Hired",
      data: [
        { x: "Jan", y: [5, 12] },
        { x: "Feb", y: [8, 13] },
        { x: "Mar", y: [6, 18] },
        { x: "Apr", y: [8, 16] },
        { x: "May", y: [16, 27] },
        { x: "Jun", y: [0, 11] },
        { x: "Jul", y: [11, 15] },
        { x: "Aug", y: [6, 10] },
      ],
    },
    {
      type: "rangeArea",
      name: "Applications",
      data: [
        { x: "Jan", y: [21, 24] },
        { x: "Feb", y: [30, 37] },
        { x: "Mar", y: [28, 35] },
        { x: "Apr", y: [24, 30] },
        { x: "May", y: [37, 43] },
        { x: "Jun", y: [39, 49] },
        { x: "Jul", y: [31, 33] },
        { x: "Aug", y: [13, 19] },
      ],
    },
    {
      type: "line",
      name: "Hired",
      data: [
        { x: "Jan", y: 8 },
        { x: "Feb", y: 11 },
        { x: "Mar", y: 12 },
        { x: "Apr", y: 13 },
        { x: "May", y: 20 },
        { x: "Jun", y: 5 },
        { x: "Jul", y: 13 },
        { x: "Aug", y: 8 },
        { x: "Sep", y: 12 },
        { x: "Oct", y: 14 },
      ],
    },
    {
      type: "line",
      name: "Applications",
      data: [
        { x: "Jan", y: 22 },
        { x: "Feb", y: 34 },
        { x: "Mar", y: 31 },
        { x: "Apr", y: 28 },
        { x: "May", y: 40 },
        { x: "Jun", y: 44 },
        { x: "Jul", y: 32 },
        { x: "Aug", y: 16 },
        { x: "Sep", y: 13 },
        { x: "Oct", y: 8 },
      ],
    },
  ],
  chart: {
    height: 170,
    type: "rangeArea",
    animations: {
      speed: 500,
    },
    toolbar: {
      show: false,
    },
  },
  colors: ["#ffb829", "#7366FF", "#ffb829", "#7366FF"],
  dataLabels: {
    enabled: false,
  },
  fill: {
    opacity: [0.24, 0.24, 1, 1],
  },
  forecastDataPoints: {
    count: 2,
  },
  stroke: {
    curve: "straight",
    width: [0, 0, 2, 2],
  },
  yaxis: {
    min: 0,
    max: 50,
    tickAmount: 5,
    labels: {
      style: {
        colors: "#52526C",
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        fontWeight: 400,
      },
    },
  },
  xaxis: {
    axisTicks: {
      show: false,
    },
    axisBorder: {
      show: false,
    },
    tooltip: {
      enabled: false,
    },
    labels: {
      style: {
        colors: "#52526C",
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        fontWeight: 400,
      },
    },
  },
  legend: {
    show: false,
  },
  markers: {
    hover: {
      sizeOffset: 5,
    },
  },
  responsive: [
    {
      breakpoint: 1560,
      options: {
        xaxis: {
          tickAmount: 5,
          tickPlacement: "between",
        },
      },
    },
    {
      breakpoint: 793,
      options: {
        chart: {
          height: 185,
        },
      },
    },
  ],
};

export const EmployeeLists: EmployeeListType[] = [
  {
    id: 1,
    image: "dashboard-11/user/12.jpg",
    name: "Wade Warren",
    empID: "#45812",
    emailID: "wade.warr@co.in",
    joiningDate: "20 Jun,2024",
    role: "Web Designer",
  },
  {
    id: 2,
    image: "dashboard/user/6.jpg",
    name: "Michael Mit",
    empID: "#58698",
    emailID: "michael.mit@co.in",
    joiningDate: "10 Dec,2024",
    role: "UI Designer",
  },
  {
    id: 3,
    image: "dashboard-11/user/8.jpg",
    name: "Jenny Wilson",
    empID: "#320148",
    emailID: "jenny.wilson@co.in",
    joiningDate: "13 May,2024",
    role: "Researcher",
  },
  {
    id: 4,
    image: "dashboard-11/user/3.jpg",
    name: "Guy Hawkins",
    empID: "#874264",
    emailID: "guy.hawkins@co.in",
    joiningDate: "17 Oct,2024",
    role: "App Developer",
  },
  {
    id: 5,
    image: "dashboard-9/user/2.png",
    name: "Esther Howard",
    empID: "#200148",
    emailID: "esther.howard@co.in",
    joiningDate: "22 Jan,2024",
    role: "Graphic Designer",
  },
  {
    id: 6,
    image: "dashboard-9/user/5.png",
    name: "Jacob Jones",
    empID: "#985367",
    emailID: "jacob.jones@co.in",
    joiningDate: "20 Apr,2024",
    role: "App Developer",
  },
  {
    id: 7,
    image: "dashboard-9/user/3.png",
    name: "Arlene McCoy",
    empID: "#45812",
    emailID: "arlene.mccoy@co.in",
    joiningDate: "02 Mar,2024",
    role: "Web Designer",
  },
  {
    id: 8,
    image: "dashboard-9/user/1.png",
    name: "Robert Fox",
    empID: "#589654",
    emailID: "robert.fox@co.in",
    joiningDate: "12 Feb,2024",
    role: "JS Developer",
  },
];

const EmployeeListName = ({ item }: { item: EmployeeListType }) => {
  return (
    <div className="common-flex align-items-center">
      <Image
        className="img-fluid rounded-circle"
        src={`${ImagePath}/${item.image}`}
        alt={item.image}
        width={40}
        height={40}
        unoptimized
      />
      <a className="f-w-500 txt-dark" href="user_list">
        {item.name}
      </a>
    </div>
  );
};

const EmployeeListAction: React.FC<{ onDelete: () => void }> = ({ onDelete }) => {
  return (
    <div className="common-align gap-2 justify-content-start">
      <div className="square-white">
        <SvgIcon iconId="hr-pen" />
      </div>
      <div className="square-white trash-3">
        <SvgIcon iconId="hr-trash" onClick={onDelete} style={{ cursor: "pointer" }} />
      </div>
    </div>
  );
};

export const EmployeeListColumn = (handleDelete: (id: number) => void): TableColumn<EmployeeListType>[] => [
  {
    name: "Name",
    selector: (row) => `${row.name}`,
    cell: (row) => <EmployeeListName item={row} />,
    sortable: true,
    grow: 2,
  },
  {
    name: "Employees ID",
    selector: (row) => `${row.empID}`,
    sortable: true,
  },
  {
    name: "Email ID",
    selector: (row) => `${row.emailID}`,
    sortable: true,
  },
  {
    name: "Joining Date",
    selector: (row) => `${row.joiningDate}`,
    sortable: true,
  },
  {
    name: "Role",
    selector: (row) => `${row.role}`,
    sortable: true,
  },
  {
    name: "Action",
    cell: (row) => <EmployeeListAction onDelete={() => handleDelete(row.id)} />,
  },
];

export const AttOverviews: AttOverviewType[] = [
  {
    id: 1,
    name: "David Jones",
    designation: "Web Designer",
    checkInTime: "9:26 AM",
    status: "On Time",
  },
  {
    id: 2,
    name: "Joseph Miller",
    designation: "UI-UX Designer",
    checkInTime: "10:48 AM",
    status: "Late",
  },
  {
    id: 3,
    name: "Daniel Moore",
    designation: "Python Developer",
    checkInTime: "9:30 AM",
    status: "On Time",
  },
  {
    id: 4,
    name: "Ava Garcia",
    designation: "JS Developer",
    checkInTime: "10:04 AM",
    status: "On Time",
  },
  {
    id: 5,
    name: "Amelia Lee",
    designation: "Next Developer",
    checkInTime: "11:48 AM",
    status: "Late",
  },
  {
    id: 6,
    name: "Harper Scott",
    designation: "Marketing",
    checkInTime: "04:45 AM",
    status: "On Time",
  },
  {
    id: 7,
    name: "Jack Smith",
    designation: "ML Developer",
    checkInTime: "02:20 AM",
    status: "Late",
  },
  {
    id: 8,
    name: "Cole Brown",
    designation: "AI Developer",
    checkInTime: "03.45 AM",
    status: "On Time",
  },
];

const AttOverviewStatus = ({ status }: { status: string }) => {
  return (
    <Badge
      color={`light-${status == "On Time" ? "success" : "danger"}`}
      className={`badge-light-${status == "On Time" ? "success" : "danger"}`}
    >
      {status}
    </Badge>
  );
};

export const AttOverviewColumn: TableColumn<AttOverviewType>[] = [
  {
    name: "Employee Name",
    selector: (row) => `${row.name}`,
    sortable: true,
  },
  {
    name: "Designation",
    selector: (row) => `${row.designation}`,
    sortable: true,
  },
  {
    name: "Check In Time",
    selector: (row) => `${row.checkInTime}`,
    sortable: true,
  },
  {
    name: "Status",
    cell: (row) => <AttOverviewStatus status={row.status} />,
  },
];

export const BirthdayUsers = [
  {
    id: 1,
    image: "dashboard-12/user/10.png",
    name: "Isabella Martinez",
    designation: "UI Designer",
  },
  {
    id: 2,
    image: "dashboard-12/user/2.png",
    name: "Liam Taylor",
    designation: "JS Developer",
  },
  {
    id: 3,
    image: "dashboard-12/user/5.png",
    name: "Sophia Rodriguez",
    designation: "Tester",
  },
];

export const BalanceList = [
  {
    id: 1,
    colorClass: "bg-primary",
    label: "Designers",
  },
  {
    id: 2,
    colorClass: "bg-secondary",
    label: "Developers",
  },
  {
    id: 3,
    colorClass: "bg-warning",
    label: "Managers",
  },
  {
    id: 4,
    colorClass: "bg-success",
    label: "Sales & marketing",
  },
];

export const RecruAnalysisOption: ApexOptions = {
  series: [
    {
      name: "Designer",
      data: [3, 5, 7, 4, 6, 3, 4, 8, 7, 9, 12],
    },
    {
      name: "Developers",
      data: [5, 2, 8, 6, 7, 7, 8, 6, 8, 10, 9],
    },
    {
      name: "Managers",
      data: [4, 3, 3, 6, 7, 10, 13, 10, 12, 16, 17],
    },
    {
      name: "Sales & marketing",
      data: [2, 6, 2, 8, 7, 10, 10, 14, 13, 14, 19],
    },
  ],
  chart: {
    type: "bar",
    height: 290,
    stacked: true,
    toolbar: {
      show: false,
    },
    zoom: {
      enabled: false,
    },
  },
  colors: ["#7366ff", "#838383", "#ffb829", "#65c15c"],
  plotOptions: {
    bar: {
      horizontal: false,
      borderRadius: 2,
      columnWidth: "30%",
      dataLabels: {
        total: {
          enabled: false,
        },
      },
    },
  },
  xaxis: {
    categories: [
      "Jan 2024",
      "Feb 2024",
      "Mar 2024",
      "Apr 2024",
      "May 2024",
      "Jun 2024",
      "Jul 2024",
      "Sep 2024",
      "Oct 2024",
      "Nov 2024",
      "Dec 2024",
    ],
    labels: {
      show: true,
      style: {
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        colors: "#52526C",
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
    min: 0,
    max: 60,
    tickAmount: 6,
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
    labels: {
      formatter: function (val: number) {
        return val + " %";
      },
      style: {
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        colors: "#52526C",
      },
    },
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
      breakpoint: 1852,
      options: {
        chart: {
          height: 345,
        },
      },
    },
    {
      breakpoint: 1706,
      options: {
        chart: {
          height: 360,
        },
      },
    },
    {
      breakpoint: 1641,
      options: {
        chart: {
          height: 250,
        },
      },
    },
    {
      breakpoint: 1550,
      options: {
        xaxis: {
          tickAmount: 6,
          tickPlacement: "between",
        },
      },
    },
    {
      breakpoint: 1491,
      options: {
        chart: {
          height: 390,
        },
      },
    },
    {
      breakpoint: 1400,
      options: {
        chart: {
          height: 252,
        },
      },
    },
    {
      breakpoint: 646,
      options: {
        chart: {
          height: 215,
        },
      },
    },
  ],
};

export const ScheduleDays = [
  { id: 1, title: "Mon" },
  { id: 2, title: "Tue" },
  { id: 3, title: "Wed" },
  { id: 4, title: "Thu" },
  { id: 5, title: "Fri" },
  { id: 6, title: "Sat" },
  { id: 7, title: "Sun" },
];

export const ActivityUpdatesMon: ActivityUpdate[] = [
  {
    id: 1,
    title: "Meeting With Candidate",
    location: "Zoom Meeting",
    time: "09.00 - 12.00 AM",
    images: ["dashboard/user/1.jpg", "dashboard/user/6.jpg", "user/3.png", "dashboard/user/3.jpg"],
    color: "primary",
  },
  {
    id: 2,
    title: "Client Meeting with BDE",
    location: "HR Office",
    time: "01.00 - 02.00 AM",
    images: ["dashboard-11/user/4.jpg", "dashboard-11/user/7.jpg"],
    color: "secondary",
  },
  {
    id: 3,
    title: "Interview With Candidate",
    location: "Manager's Office",
    time: "02.00 - 02.30 AM",
    images: ["dashboard-11/user/1.jpg", "dashboard-11/user/2.jpg", "dashboard-11/user/5.jpg"],
    color: "warning",
  },
  {
    id: 4,
    title: "Employee Engagement",
    location: "Zoom Meeting",
    time: "03.00 - 04.15 AM",
    images: ["dashboard/user/4.jpg", "dashboard/user/2.jpg"],
    color: "success",
  },
  {
    id: 5,
    title: "Training Session",
    location: "Training Room",
    time: "05.30 - 06.00 AM",
    images: ["dashboard/user/13.jpg"],
    color: "primary",
  },
  {
    id: 6,
    title: "Performance Review",
    location: "HR Office",
    time: "08.30 - 09:00 PM",
    images: ["dashboard/user/11.jpg"],
    color: "info",
  },
];

export const ActivityUpdatesTue: ActivityUpdate[] = [
  {
    id: 1,
    title: "Client Meeting with BDE",
    location: "HR Office",
    time: "01.00 - 02.00 AM",
    images: ["dashboard-11/user/4.jpg", "dashboard-11/user/7.jpg"],
    color: "secondary",
  },
  {
    id: 2,
    title: "Employee Engagement",
    location: "Zoom Meeting",
    time: "03.00 - 04.15 AM",
    images: ["dashboard/user/4.jpg", "dashboard/user/2.jpg"],
    color: "success",
  },
  {
    id: 3,
    title: "Training Session",
    location: "Training Room",
    time: "05.30 - 06.00 AM",
    images: ["dashboard/user/7.jpg"],
    color: "primary",
  },
];

export const ActivityUpdatesWed: ActivityUpdate[] = [
  {
    id: 1,
    title: "Meeting With Candidate",
    location: "Zoom Meeting",
    time: "09.00 - 12.00 AM",
    images: ["dashboard/user/1.jpg", "dashboard/user/6.jpg", "user/3.png", "dashboard/user/3.jpg"],
    color: "primary",
  },
  {
    id: 2,
    title: "Employee Engagement",
    location: "Zoom Meeting",
    time: "03.00 - 04.15 AM",
    images: ["dashboard/user/4.jpg", "dashboard/user/2.jpg"],
    color: "success",
  },
  {
    id: 3,
    title: "Interview With Candidate",
    location: "Manager's Office",
    time: "02.00 - 02.30 AM",
    images: ["dashboard-11/user/1.jpg", "dashboard-11/user/2.jpg", "dashboard-11/user/5.jpg"],
    color: "warning",
  },
];

export const ActivityUpdatesThu: ActivityUpdate[] = [
  {
    id: 1,
    title: "Meeting With Candidate",
    location: "Zoom Meeting",
    time: "09.00 - 12.00 AM",
    images: ["dashboard/user/1.jpg", "dashboard/user/6.jpg", "user/3.png", "dashboard/user/3.jpg"],
    color: "primary",
  },
  {
    id: 2,
    title: "Client Meeting with BDE",
    location: "HR Office",
    time: "01.00 - 02.00 AM",
    images: ["dashboard-11/user/4.jpg", "dashboard-11/user/7.jpg"],
    color: "secondary",
  },
  {
    id: 3,
    title: "Interview With Candidate",
    location: "Manager's Office",
    time: "02.00 - 02.30 AM",
    images: ["dashboard-11/user/1.jpg", "dashboard-11/user/2.jpg", "dashboard-11/user/5.jpg"],
    color: "warning",
  },
  {
    id: 4,
    title: "Employee Engagement",
    location: "Zoom Meeting",
    time: "03.00 - 04.15 AM",
    images: ["dashboard/user/4.jpg", "dashboard/user/2.jpg"],
    color: "success",
  },
];

export const ActivityUpdatesFrd: ActivityUpdate[] = [
  {
    id: 1,
    title: "Employee Engagement",
    location: "Zoom Meeting",
    time: "03.00 - 04.15 AM",
    images: ["dashboard/user/4.jpg", "dashboard/user/2.jpg"],
    color: "success",
  },
  {
    id: 2,
    title: "Performance Review",
    location: "HR Office",
    time: "08.30 - 09:00 PM",
    images: ["dashboard/user/11.jpg"],
    color: "primary",
  },
];

export const ActivityUpdatesSat: ActivityUpdate[] = [
  {
    id: 1,
    title: "Training Session",
    location: "Training Room",
    time: "05.30 - 06.00 AM",
    images: ["dashboard/user/7.jpg"],
    color: "primary",
  },
  {
    id: 2,
    title: "Employee Engagement",
    location: "Zoom Meeting",
    time: "03.00 - 04.15 AM",
    images: ["dashboard/user/4.jpg", "dashboard/user/2.jpg"],
    color: "success",
  },
  {
    id: 3,
    title: "Interview With Candidate",
    location: "Manager's Office",
    time: "02.00 - 02.30 AM",
    images: ["dashboard-11/user/1.jpg", "dashboard-11/user/2.jpg", "dashboard-11/user/5.jpg"],
    color: "warning",
  },
  {
    id: 4,
    title: "Client Meeting with BDE",
    location: "HR Office",
    time: "01.00 - 02.00 AM",
    images: ["dashboard-11/user/4.jpg", "dashboard-11/user/7.jpg"],
    color: "secondary",
  },
  {
    id: 5,
    title: "Meeting With Candidate",
    location: "Zoom Meeting",
    time: "09.00 - 12.00 AM",
    images: ["dashboard/user/1.jpg", "dashboard/user/6.jpg", "user/3.png", "dashboard/user/3.jpg"],
    color: "primary",
  },
];

export const ActivityUpdatesSun: ActivityUpdate[] = [
  {
    id: 1,
    title: "Training Session",
    location: "Training Room",
    time: "05.30 - 06.00 AM",
    images: ["dashboard/user/7.jpg"],
    color: "primary",
  },
  {
    id: 2,
    title: "Employee Engagement",
    location: "Zoom Meeting",
    time: "03.00 - 04.15 AM",
    images: ["dashboard/user/4.jpg", "dashboard/user/2.jpg"],
    color: "success",
  },
];

export const IntScheduledList = [
  {
    id: 1,
    name: "Lucas E.",
    role: "UI Designer",
    image: "dashboard-11/user/1.jpg",
    date: "10 Feb,2024",
  },
  {
    id: 2,
    name: "Leslie A.",
    role: "Web Designer",
    image: "dashboard-11/user/2.jpg",
    date: "17 Oct, 2024",
  },
  {
    id: 3,
    name: "Savannah N.",
    role: "Js Developer",
    image: "dashboard-11/user/4.jpg",
    date: "21 Sep, 2024",
  },
  {
    id: 4,
    name: "Darlene R.",
    role: "App Developer",
    image: "dashboard-11/user/7.jpg",
    date: "22 May, 2024",
  },
  {
    id: 5,
    name: "Marvin M.",
    role: "Marketing",
    image: "dashboard-11/user/10.jpg",
    date: "18 Sep, 2024",
  },
];

export const LeaveRequestList: LeaveRequestType[] = [
  {
    id: 1,
    image: "dashboard/user/6.jpg",
    name: "Alison Carol",
    date: "24 Jul to 26 Jul 2024",
    reason: "Family Function",
  },
  {
    id: 2,
    image: "dashboard-11/user/3.jpg",
    name: "Miranda Bailey",
    date: "10 May to 12 May 2024",
    reason: "Personal Leave",
  },
  {
    id: 3,
    image: "dashboard/user/10.jpg",
    name: "Kathryn Roe",
    date: "01 Oct to 10 Oct 2024",
    reason: "Sick Leave",
  },
  {
    id: 4,
    image: "dashboard/user/9.jpg",
    name: "Andrew Baker",
    date: "15 Nov to 20 Nov 2024",
    reason: "Personal Leave",
  },
  {
    id: 5,
    image: "dashboard-11/user/9.jpg",
    name: "Bob James",
    date: "14 Feb to 16 Feb 2024",
    reason: "Sick Leave",
  },
  {
    id: 6,
    image: "dashboard-11/user/12.jpg",
    name: "Thomas Tim",
    date: "03 Mar to 10 Mar 2024",
    reason: "Out of Town",
  },
  {
    id: 7,
    image: "dashboard-11/user/5.jpg",
    name: "Muriel Bing",
    date: "09 Feb to 16 Feb 2024",
    reason: "Out of Town",
  },
  {
    id: 8,
    image: "dashboard-11/user/11.jpg",
    name: "Russell Rose",
    date: "01 Nov to 05 Nov 2024",
    reason: "Sick Leave",
  },
];

const LeaveRequestName = ({ item }: { item: LeaveRequestType }) => {
  return (
    <div className="d-flex">
      <Image
        className="img-fluid img-40 rounded-circle me-2"
        src={`${ImagePath}/${item.image}`}
        alt={item.name}
        width={40}
        height={40}
        unoptimized
      />
      <div className="img-content-box">
        <a className="f-w-500 txt-dark" href="#!">
          {item.name}
        </a>
        <p className="mb-0 f-light">{item.date}</p>
      </div>
    </div>
  );
};

const LeaveRequestAction = () => {
  return (
    <div className="common-align gap-2 justify-content-start">
      <div className="approval-box bg-success">
        <i className="fa fa-check text-white"></i>
      </div>
      <div className="approval-box border border-danger">
        <i className="fa fa-ban txt-danger"></i>
      </div>
    </div>
  );
};

export const LeaveRequestColumn: TableColumn<LeaveRequestType>[] = [
  {
    name: "Name",
    selector: (row) => `${row.name}`,
    cell: (row) => <LeaveRequestName item={row} />,
    sortable: true,
    grow: 2,
  },
  {
    name: "Reason",
    selector: (row) => `${row.reason}`,
    sortable: true,
  },
  {
    name: "Action",
    cell: () => <LeaveRequestAction />,
  },
];
