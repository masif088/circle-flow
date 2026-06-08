import { ImagePath } from "@/constants";
import { ApiStatusType } from "@/types/manageApi";
import { AssignTaskGroupType, Task } from "@/types/tasks";
import Image from "next/image";
import { useEffect, useState } from "react";
import { TableColumn } from "react-data-table-component";
import { Badge, Button, UncontrolledTooltip } from "reactstrap";

export const TimeList = [
  "7:00 am",
  "7:30 am",
  "8:00 am",
  "8:30 am",
  "9:00 am",
  "9:30 am",
  "10:00 am",
  "10:30 am",
  "11:00 am",
  "11:30 am",
  "12:00 am",
  "12:30 am",
  "1:00 pm",
  "2:00 pm",
  "3:00 pm",
  "4:00 pm",
];

export const TasksList: Task[] = [
  {
    id: 1,
    taskName: "Plan Office Events",
    taskDetails: "Organize company events and team-building activities",
    dueDate: "22 Jan,2024",
    assignTo: [
      { path: "dashboard-11/user/10.jpg", tooltip: "Marley Ford" },
      { path: "dashboard-11/user/9.jpg", tooltip: "Gray Curran" },
      { label: "Y", tooltip: "Yarrow  Wix", color: "info" },
    ],
    status: "In Progress",
    importance: "Medium",
  },
  {
    id: 2,
    taskName: "Payroll processing",
    taskDetails: "Pay employees appropriately after doing the calculations",
    dueDate: "02 Feb,2020",
    assignTo: [{ path: "dashboard-11/user/3.jpg", tooltip: "Marley Ford" }],
    status: "Pending",
    importance: "High",
  },
  {
    id: 3,
    taskName: "Client Information",
    taskDetails: "Update and confirm the client's contact details",
    dueDate: "11 Aug,2019",
    assignTo: [
      { path: "dashboard/user/10.jpg", tooltip: "Alexis Taylor" },
      { path: "dashboard/user/11.jpg", tooltip: "Andrew Price" },
    ],
    status: "On Hold",
    importance: "Low",
  },
  {
    id: 4,
    taskName: "Handle Social Media",
    taskDetails: "Keep an eye on and update the company's social media accounts",
    dueDate: "20 Nov,2021",
    assignTo: [
      { path: "dashboard-11/user/7.jpg", tooltip: "Sarah Wilson" },
      { path: "dashboard-11/user/8.jpg", tooltip: "Jessica Anderson" },
      { label: "E", tooltip: "Emily Park", color: "warning" },
    ],
    status: "Completed",
    importance: "Medium",
  },
  {
    id: 5,
    taskName: "Market Analysis",
    taskDetails: "Compile and evaluate market trends for the industry.",
    dueDate: "09 Dec,2018",
    assignTo: [{ path: "dashboard-11/user/2.jpg", tooltip: "Levine Raven" }],
    status: "Completed",
    importance: "High",
  },
  {
    id: 6,
    taskName: "Monitor Inventory",
    taskDetails: "Track and reorder office supplies as needed",
    dueDate: "18 Mar,2022",
    assignTo: [
      { path: "dashboard-11/user/12.jpg", tooltip: "Davis Jone" },
      { path: "dashboard-9/user/2.png", tooltip: "Jessica Anderson" },
      { path: "dashboard-9/user/5.png", tooltip: "Dashiell Wolfe" },
    ],
    status: "On Hold",
    importance: "Medium",
  },
  {
    id: 7,
    taskName: "Create Monthly Reports",
    taskDetails: "Compile and evaluate performance data on a monthly basis.",
    dueDate: "25 Dec,2021",
    assignTo: [
      { path: "dashboard/user/4.jpg", tooltip: "Jasper Nightingale" },
      { label: "S", tooltip: "Seraphina Evergreen", color: "primary" },
    ],
    status: "In Progress",
    importance: "High",
  },
  {
    id: 8,
    taskName: "Data Restore",
    taskDetails: "Plan and carry out data backup operations.",
    dueDate: "14 Feb,2022",
    assignTo: [{ path: "dashboard-9/user/1.png", tooltip: "Thomas Jones" }],
    status: "Pending",
    importance: "High",
  },
  {
    id: 9,
    taskName: "Monitoring Performance",
    taskDetails: "Analyse and improve system performance measures.",
    dueDate: "25 Apr,2019",
    assignTo: [
      { label: "K", tooltip: "Karen Jones", color: "dark" },
      { path: "dashboard-9/user/3.png", tooltip: "Elizabeth Williams" },
    ],
    status: "On Hold",
    importance: "Low",
  },
  {
    id: 10,
    taskName: "Technical Assistance",
    taskDetails: "Assist with technical questions and problems.",
    dueDate: "06 Nov,2020",
    assignTo: [{ path: "dashboard/user/12.jpg", tooltip: "Caleb Rivera" }],
    status: "Completed",
    importance: "Low",
  },
  {
    id: 11,
    taskName: "Upgrades to Hardware",
    taskDetails: "Set up and install fresh hardware parts.",
    dueDate: "12 Feb,2018",
    assignTo: [
      { path: "dashboard-11/user/2.jpg", tooltip: "Sarah Wilson" },
      { label: "K", tooltip: "Karen Moore", color: "warning" },
    ],
    status: "In Progress",
    importance: "Medium",
  },
  {
    id: 12,
    taskName: "Response to Incidents",
    taskDetails: "Respond to and fix situations involving IT security",
    dueDate: "18 Feb,2022",
    assignTo: [
      { label: "L", tooltip: "Linda Brown", color: "danger" },
      { path: "dashboard-11/user/8.jpg", tooltip: "Jessica Anderson" },
    ],
    status: "On Hold",
    importance: "Low",
  },
  {
    id: 13,
    taskName: "Email Configuration",
    taskDetails: "Create and manage email accounts",
    dueDate: "20 Apr,2017",
    assignTo: [
      { path: "dashboard/user/2.jpg", tooltip: "Jenny Wilson" },
      { path: "dashboard/user/13.jpg", tooltip: "Olivia Gor" },
    ],
    status: "In Progress",
    importance: "Low",
  },
  {
    id: 14,
    taskName: "Optimizing Performance",
    taskDetails: "Optimize system and application performance",
    dueDate: "11 Sep,2019",
    assignTo: [{ path: "dashboard-11/user/10.jpg", tooltip: "Marley Ford" }],
    status: "Pending",
    importance: "Low",
  },
  {
    id: 15,
    taskName: "Security Evaluation",
    taskDetails: "Make sure your security audit is complete",
    dueDate: "18 Apr,2023",
    assignTo: [{ label: "D", tooltip: "Daxton Creed", color: "primary" }],
    status: "On Hold",
    importance: "Medium",
  },
  {
    id: 16,
    taskName: "Upkeep of Servers",
    taskDetails: "Carry out regular upgrades and server checks",
    dueDate: "25 Oct,2020",
    assignTo: [
      { path: "dashboard-11/user/9.jpg", tooltip: "Gray Curran" },
      { label: "Y", tooltip: "Yarrow  Wix", color: "info" },
    ],
    status: "Pending",
    importance: "Low",
  },
  {
    id: 17,
    taskName: "Data Transfer",
    taskDetails: "Securely transfer data across systems",
    dueDate: "28 Mar,2022",
    assignTo: [
      { path: "user/12.png", tooltip: "Atlas Stone" },
      { path: "user/10.jpg", tooltip: "Oceana Meridian" },
    ],
    status: "Completed",
    importance: "Medium",
  },
  {
    id: 18,
    taskName: "Cloud Based Integration",
    taskDetails: "Connect services to cloud computing environments",
    dueDate: "05 Jun,2023",
    assignTo: [{ label: "J", tooltip: "Jett Maverick", color: "primary" }],
    status: "Completed",
    importance: "Medium",
  },
  {
    id: 19,
    taskName: "Disaster Recovery",
    taskDetails: "Create and evaluate backup strategies.",
    dueDate: "20 Feb,2018",
    assignTo: [
      { label: "X", tooltip: "Xander Wilde", color: "secondary" },
      { path: "dashboard-11/user/5.jpg", tooltip: "Charles Rodriguez" },
    ],
    status: "Pending",
    importance: "High",
  },
  {
    id: 20,
    taskName: "System Records",
    taskDetails: "System and procedure documentation is recommended",
    dueDate: "29 Dec,2022",
    assignTo: [
      { label: "Z", tooltip: "Zenith Nova", color: "info" },
      { path: "dashboard-11/user/6.jpg", tooltip: "Sarah Hernandez" },
    ],
    status: "In Progress",
    importance: "Low",
  },
];

export const AssignTaskGroup: React.FC<AssignTaskGroupType> = ({ data }) => {
  return (
    <ul className="common-f-start">
      {data?.assignTo?.map((img, index) =>
        img.path ? (
          <li key={index}>
            <Image
              className="common-circle"
              src={`${ImagePath}/${img.path}`}
              alt="user"
              id={`img-${data.id}-${index}`}
              width={34}
              height={34}
              unoptimized
            />
            <UncontrolledTooltip target={`img-${data.id}-${index}`}>{img.tooltip}</UncontrolledTooltip>
          </li>
        ) : (
          <li key={index}>
            <div className={`common-circle bg-lighter-${img.color}`} id={`label-${data.id}-${index}`}>
              {img.label}
            </div>
            <UncontrolledTooltip target={`label-${data.id}-${index}`}>{img.tooltip}</UncontrolledTooltip>
          </li>
        )
      )}
    </ul>
  );
};

const TaskStatus: React.FC<ApiStatusType> = ({ name }) => {
  const [color, setColor] = useState("");

  useEffect(() => {
    if (name === "In Progress") {
      setColor("primary");
    } else if (name === "Pending") {
      setColor("warning");
    } else if (name === "On Hold") {
      setColor("secondary");
    } else {
      setColor("success");
    }
  }, [name]);

  return (
    <Badge color={`badge-light-${color}`} size="lg" className={`badge-light-${color} py-2 px-2`}>
      {name}
    </Badge>
  );
};

const TaskImportance: React.FC<ApiStatusType> = ({ name }) => {
  const [color, setColor] = useState("");

  useEffect(() => {
    if (name === "Medium") {
      setColor("warning");
    } else if (name === "High") {
      setColor("danger");
    } else if (name === "Low") {
      setColor("primary");
    }
  }, [name]);

  return (
    <Button color={`badge-light-${color}`} className={`badge-light-${color}`}>
      {name}
    </Button>
  );
};

export const TasksListColumns: TableColumn<Task>[] = [
  {
    name: "Task Name",
    selector: (row: Task) => `${row.taskName}`,
    sortable: true,
  },
  {
    name: "Task Details",
    selector: (row: Task) => `${row.taskDetails}`,
    cell: (row) => <span className="taskDetails">{row.taskDetails}</span>,
    sortable: true,
  },
  {
    name: "Due Date",
    selector: (row: Task) => `${row.dueDate}`,
    sortable: true,
  },
  {
    name: "Assign To",
    selector: (row: Task) => `${row.assignTo}`,
    cell: (row) => <AssignTaskGroup data={row} />,
    sortable: true,
  },
  {
    name: "Status",
    selector: (row: Task) => `${row.status}`,
    cell: (row: Task) => <TaskStatus name={row.status} />,
    sortable: true,
  },
  {
    name: "Importance",
    selector: (row: Task) => `${row.importance}`,
    cell: (row: Task) => <TaskImportance name={row.importance} />,
    sortable: true,
  },
];
