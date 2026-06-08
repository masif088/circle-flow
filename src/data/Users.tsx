import { Href } from "@/constants";
import { ApiStatusType } from "@/types/manageApi";
import { RolesPermissionType, UserListType, UserProfileType } from "@/types/users";
import SvgIcon from "@/utils/SvgIcon";
import { TableColumn } from "react-data-table-component";
import { Badge } from "reactstrap";

export const DetailsUsersData = [
  {
    id: 1,
    title: "Recent Activity",
    icon: "fa-timeline",
    svgIcon: "timeline-user",
  },
  {
    id: 2,
    title: "Tasks",
    icon: "fa-list",
  },
  {
    id: 3,
    title: "Notifications",
    icon: "fa-bell",
  },
  {
    id: 4,
    title: "Settings",
    icon: "fa-gears",
  },
];

export const ProductsData = [
  { path: "dashboard-2/order/sub-product/4.png", alt: "chair" },
  { path: "dashboard-2/order/sub-product/8.png", alt: "neckless" },
  { path: "dashboard-2/order/sub-product/11.png", alt: "slipper" },
  { path: "dashboard-2/order/sub-product/7.png", alt: "earings" },
  { path: "dashboard-2/order/sub-product/3.png", alt: "men t-shirt" },
  { path: "dashboard-2/order/sub-product/9.png", alt: "men shorts" },
];

export const UsersData = [
  { id: 1, name: "Sarah Wilson", img: "dashboard-11/user/11.jpg" },
  { id: 2, name: "Richard Taylor", img: "dashboard-11/user/9.jpg" },
  { id: 3, name: "Manuel Gilmore", initial: "M", bg: "secondary" },
  { id: 4, name: "Jessica Anderson", img: "dashboard-11/user/3.jpg" },
  { id: 5, name: "9+ More", initial: "9+", bg: "primary" },
];

export const UserProfileItem: UserProfileType[] = [
  {
    label: "Pending",
    date: "06 Nov, 2024",
    imagePath: "project/list/1.png",
    title: "CRM Dashboard",
    description: "Create a brand logo design for a mofi admin.",
    progressValue: 40,
  },
  {
    label: "Completed",
    date: "10 Mar, 2024",
    imagePath: "project/list/2.png",
    title: "Chat Application",
    description: "Create a chat application for business messaging needs.",
    progressValue: 100,
  },
  {
    label: "Pending",
    date: "08 Nov, 2024",
    imagePath: "project/list/8.png",
    title: "E-commerce Web",
    description: "E-commerce is focusing on optimizing.",
    progressValue: 25,
  },
  {
    label: "Completed",
    date: "03 Sep, 2024",
    imagePath: "project/list/11.png",
    title: "Nursery App",
    description: "Correspondence and monitor your child's development.",
    progressValue: 100,
  },
  {
    label: "In Progress",
    date: "28 Nov, 2024",
    imagePath: "project/list/12.png",
    title: "Fish Mobile App",
    description: "Real-time tracking, and fishing advice.",
    progressValue: 87,
  },
  {
    label: "Completed",
    date: "28 Jan, 2024",
    imagePath: "project/list/10.png",
    title: "Sales Management",
    description: "Precise objectives and deliver exceptional performance",
    progressValue: 100,
  },
  {
    label: "In Progress",
    date: "02 Feb, 2024",
    imagePath: "project/list/9.png",
    title: "NFT Website",
    description: "Explore our NFT marketplace to find digital assets.",
    progressValue: 75,
  },
  {
    label: "Completed",
    date: "27 Oct, 2024",
    imagePath: "project/list/7.png",
    title: "Grocery App",
    description: "Smooth purchasing journey and effective delivery options.",
    progressValue: 100,
  },
  {
    label: "Pending",
    date: "14 May, 2024",
    imagePath: "project/list/6.png",
    title: "Sales Project",
    description: "Create a chat application for business messaging needs.",
    progressValue: 30,
  },
];

export const UserNotifications = [
  {
    period: "Today",
    notifications: [
      {
        id: 1,
        image: "dashboard-11/user/12.jpg",
        alt: "user",
        title: "Weekly check-in session arranged",
        time: "2h ago",
        description: "August 30, 2024 at 10:00 AM has been set aside for the weekly check-in meeting.",
      },
      {
        id: 2,
        image: "dashboard-11/user/1.jpg",
        alt: "user",
        title: "Finishing the wireframing phase",
        time: "5h ago",
        description: "High-fidelity mockups will be created by the design team.",
      },
      {
        id: 3,
        image: "dashboard-11/user/5.jpg",
        alt: "user",
        title: "Customer input received",
        time: "10h ago",
        description: "Before august 25, 2024, the design team will deliver updated mockups.",
      },
    ],
  },
  {
    period: "Yesterday",
    notifications: [
      {
        id: 4,
        image: "dashboard-11/user/2.jpg",
        alt: "user",
        title: "Scheduled usability testing",
        time: "Yesterday",
        description: "We will collect user input and fix any problems found during the testing process.",
      },
      {
        id: 5,
        image: "dashboard-11/user/4.jpg",
        alt: "user",
        title: "Meeting for the final client review",
        time: "Yesterday",
        description:
          "Reviewing the finished website and making any final tweaks before its official debut is the aim of the meeting.",
      },
    ],
  },
  {
    period: "18 Feb",
    notifications: [
      {
        id: 6,
        image: "dashboard-11/user/7.jpg",
        alt: "user",
        title: "Confirmed date of website launch",
        time: "18 Feb",
        description:
          "Plans are in place to guarantee a successful and seamless launch.Keep checking back for further information.",
      },
    ],
  },
];

export const LanguagesItem = [
  { value: "1", label: "English" },
  { value: "2", label: "French" },
  { value: "3", label: "Gujarati" },
  { value: "4", label: "Hindi" },
  { value: "5", label: "Japanese" },
  { value: "6", label: "Marathi" },
  { value: "7", label: "Russian" },
];

export const UsersList: UserListType[] = [
  {
    id: 1,
    name: "Holly Snow",
    email: "holly.snow@gmail.com",
    role: "Consumer",
    creationDate: "15 Feb 2024,04:20 AM",
    status: "Active",
  },
  {
    id: 2,
    name: "Amalia Wood",
    email: "amalia.wood@gmail.com",
    role: "Admin",
    creationDate: "20 Mar 2024,06:12 AM",
    status: "Active",
  },
  {
    id: 3,
    name: "Noel Fuller",
    email: "noel.fuller@gmail.com",
    role: "Community Manager",
    creationDate: "05 Apr 2024,08:28 AM",
    status: "Active",
  },
  {
    id: 4,
    name: "Arjun Duke",
    email: "arjun.duke@gmail.com",
    role: "Content Editors",
    creationDate: "28 Dec 2024,12:05 PM",
    status: "Active",
  },
  {
    id: 5,
    name: "Arlo Cox",
    email: "arlo.cox@gmail.com",
    role: "Registered Users",
    creationDate: "28 Apr 2024,02:35 AM",
    status: "Pending",
  },
  {
    id: 6,
    name: "Vivian Gould",
    email: "vivian.gould@gmail.com",
    role: "Subscribers",
    creationDate: "29 Dec 2024,09:05 PM",
    status: "Active",
  },
  {
    id: 7,
    name: "Lydia Hart",
    email: "lydia.hart@gmail.com",
    role: "Translator",
    creationDate: "29 Apr 2024,09:48 AM",
    status: "Active",
  },
  {
    id: 8,
    name: "Oakley Ali",
    email: "oakley.ali@gmail.com",
    role: "Unverified Users",
    creationDate: "10 Feb 2024,08:29 AM",
    status: "Pending",
  },
  {
    id: 9,
    name: "Elias Romero",
    email: "elias.romero@gmail.com",
    role: "Vendor",
    creationDate: "15 Feb 2024,04:20 AM",
    status: "Pending",
  },
  {
    id: 10,
    name: "Isaias Robles",
    email: "isaias.robles@gmail.com",
    role: "Admin",
    creationDate: "28 Dec 2024,12:00 AM",
    status: "Active",
  },
  {
    id: 11,
    name: "Arjun Duke",
    email: "arjun.duke@gmail.com",
    role: "Community Manager",
    creationDate: "28 Apr 2024,09:45 AM",
    status: "Pending",
  },
  {
    id: 12,
    name: "Aden Cline",
    email: "aden.cline@gmail.com",
    role: "Consumer",
    creationDate: "30 Jan 2024,07:28 AM",
    status: "Active",
  },
  {
    id: 13,
    name: "Kye Lindsey",
    email: "kye.lindsey@gmail.com",
    role: "Content Editors",
    creationDate: "25 May 2024,08:45 AM",
    status: "Active",
  },
  {
    id: 14,
    name: "Jase Barajas",
    email: "jase.barajas@gmail.com",
    role: "Registered Users",
    creationDate: "27 Dec 2024,02:10 AM",
    status: "Pending",
  },
  {
    id: 15,
    name: "Alora Brock",
    email: "alora.brock@gmail.com",
    role: "Subscribers",
    creationDate: "28 Feb 2024,08:30 AM",
    status: "Active",
  },
  {
    id: 16,
    name: "Elle Hubbard",
    email: "elle.hubbard@gmail.com",
    role: "Unverified Users",
    creationDate: "12 Mar 2024,07:28 AM",
    status: "Active",
  },
  {
    id: 17,
    name: "Rose Garcia",
    email: "rose.garcia@gmail.com",
    role: "Translator",
    creationDate: "28 Dec 2024,07:30 AM",
    status: "Pending",
  },
  {
    id: 18,
    name: "Jay Weber",
    email: "jay.weber@gmail.com",
    role: "Community Manager",
    creationDate: "03 Feb 2024,02:15 PM",
    status: "Pending",
  },
  {
    id: 19,
    name: "Javier Mann",
    email: "javier.mann@gmail.com",
    role: "Unverified Users",
    creationDate: "16 Sep 2024,04:25 AM",
    status: "Active",
  },
  {
    id: 20,
    name: "Jon Pruitt",
    email: "jon.pruitt@gmail.com",
    role: "Community Manager",
    creationDate: "20 Nov 2024,08:45 PM",
    status: "Active",
  },
];

const UsersAction: React.FC<{
  onDelete: () => void;
  onRestore?: () => void;
  id: string | number;
  isDeleted?: boolean;
}> = ({ onDelete, onRestore, id, isDeleted }) => {
  return (
    <div className="common-align gap-2 justify-content-start">
      {!isDeleted ? (
        <>
          <a className="square-white" href={`/users/add_user?id=${id}`}>
            <SvgIcon iconId="edit-content" />
          </a>
          <a className="square-white trash-7">
            <SvgIcon iconId="trash1" onClick={onDelete} />
          </a>
        </>
      ) : (
        <button className="btn btn-xs btn-light-success f-w-600 px-2 py-1" onClick={onRestore} style={{ cursor: "pointer", border: "none" }}>
          Restore
        </button>
      )}
    </div>
  );
};

const UserStatus: React.FC<ApiStatusType> = ({ name }) => {
  return (
    <h5>
      <Badge color="" size="lg" className={`badge-${name === "Active" ? "light-success" : name === "Deleted" ? "light-danger" : "light-warning"}`}>
        {name}
      </Badge>
    </h5>
  );
};

export const UsersLIstColumns = (
  handleDelete: (id: any) => void,
  handleRestore?: (id: any) => void,
  isDeletedTab?: boolean
): TableColumn<UserListType>[] => [
  {
    name: "Name",
    selector: (row: UserListType) => `${row.name}`,
    sortable: true,
  },
  {
    name: "Email",
    selector: (row: UserListType) => `${row.email}`,
    sortable: true,
  },
  {
    name: "Role",
    selector: (row: UserListType) => `${row.role}`,
    sortable: true,
  },
  {
    name: "Creation Date",
    selector: (row: UserListType) => `${row.creationDate}`,
    sortable: true,
  },
  {
    name: "Status",
    cell: (row: UserListType) => <UserStatus name={row.status} />,
    sortable: true,
  },
  {
    name: "Action",
    cell: (row: UserListType) => (
      <UsersAction
        onDelete={() => handleDelete(row.id)}
        onRestore={handleRestore ? () => handleRestore(row.id) : undefined}
        id={row.id}
        isDeleted={isDeletedTab}
      />
    ),
  },
];

export const UserProfiles = [
  {
    name: "Brooklyn Simmons",
    username: "@brookly.simmons",
    image: "dashboard-5/profile.png",
    posts: "1,908",
    followers: "34.0k",
    following: "897",
  },
  {
    name: "Mark Jecno",
    username: "@mark.jeco",
    image: "avtar/3.jpg",
    posts: "875",
    followers: "12.0k",
    following: "1400",
  },
  {
    name: "Dev John",
    username: "@john.dev",
    image: "avtar/11.jpg",
    posts: "1,274",
    followers: "15.0k",
    following: "1874",
  },
  {
    name: "Johan Deo",
    username: "@deo.johan",
    image: "avtar/16.jpg",
    posts: "500",
    followers: "8.0k",
    following: "570",
  },
  {
    name: "Douglas Reichel",
    username: "@reichel.douglas",
    image: "user/7.jpg",
    posts: "460",
    followers: "2k",
    following: "350",
  },
  {
    name: "Lisa lillian",
    username: "@lisa.lillian",
    image: "avtar/4.jpg",
    posts: "547",
    followers: "3.5k",
    following: "822",
  },
  {
    name: "Olivia rose",
    username: "@rose.olivia",
    image: "user/1.jpg",
    posts: "868",
    followers: "1k",
    following: "742",
  },
  {
    name: "Sarah Karen",
    username: "@karen.sarah",
    image: "user/2.png",
    posts: "972",
    followers: "2.5k",
    following: "864",
  },
];

export const SocialLinks = [
  { href: "https://www.facebook.com/", icon: "fa-facebook-f" },
  { href: "https://in.linkedin.com/", icon: "fa-linkedin" },
  { href: "https://twitter.com/", icon: "fa-twitter" },
  { href: "https://www.instagram.com/", icon: "fa-instagram" },
  { href: "https://rss.app/", icon: "fa-rss", solid: true },
];

export const RolesPermissionList: RolesPermissionType[] = [
  {
    id: 1,
    roleName: "Vendor",
    creationDate: "13 Jan 2024,06:45 AM",
    lastUpdatedDate: "15 Feb 2024,04:20 AM",
    status: "Active",
  },
  {
    id: 2,
    roleName: "Admin",
    creationDate: "10 Feb 2023,01:12 PM",
    lastUpdatedDate: "15 Feb 2024,08:21 AM",
    status: "Pending",
  },
  {
    id: 3,
    roleName: "Community Manager",
    creationDate: "05 Mar 2024,04:30 PM",
    lastUpdatedDate: "20 Apr 2024,11:20 AM",
    status: "Active",
  },
  {
    id: 4,
    roleName: "Content Editors",
    creationDate: "16 Apr 2024,09:18 PM",
    lastUpdatedDate: "17 May 2024,08:00 AM",
    status: "Active",
  },
  {
    id: 5,
    roleName: "Subscribers",
    creationDate: "14 May 2024,05:25 AM",
    lastUpdatedDate: "22 Jun 2024,10:12 AM",
    status: "Active",
  },
  {
    id: 6,
    roleName: "Consumer",
    creationDate: "21 Aug 2024,11:18 PM",
    lastUpdatedDate: "05 Sep 2024,06:25 AM",
    status: "Pending",
  },
  {
    id: 7,
    roleName: "Registered Users",
    creationDate: "25 Dec 2024,07:12 AM",
    lastUpdatedDate: "28 Jan 2024,11:20 AM",
    status: "Active",
  },
  {
    id: 8,
    roleName: "Unverified Users",
    creationDate: "18 Dec 2023,09:00 PM",
    lastUpdatedDate: "20 Jan 2024,05:05 PM",
    status: "Active",
  },
  {
    id: 9,
    roleName: "Translator",
    creationDate: "29 Feb 2024,08:30 AM",
    lastUpdatedDate: "02 Mar 2024,10:30 PM",
    status: "Active",
  },
];

const RolesPermissionAction: React.FC<{ onDelete: () => void }> = ({ onDelete }) => {
  return (
    <div className="common-align gap-2 justify-content-start">
      <a className="square-white" href={Href}>
        <SvgIcon iconId="edit-content" />
      </a>
      <a className="square-white trash-6">
        <SvgIcon iconId="trash1" onClick={onDelete} />
      </a>
    </div>
  );
};

const RolesPermissionStatus: React.FC<ApiStatusType> = ({ name }) => {
  return (
    <Badge color="" size="lg" className={`badge-${name === "Active" ? "light-success" : "light-warning"}`}>
      {name}
    </Badge>
  );
};

export const RolesPermissionColumns = (handleDelete: (id: number) => void): TableColumn<RolesPermissionType>[] => [
  {
    name: "Role Name",
    selector: (row: RolesPermissionType) => `${row.roleName}`,
    sortable: true,
    grow: 2,
  },
  {
    name: "Creation Date",
    selector: (row: RolesPermissionType) => `${row.creationDate}`,
    sortable: true,
    grow: 2,
  },
  {
    name: "Last Updated Date",
    selector: (row: RolesPermissionType) => `${row.lastUpdatedDate}`,
    sortable: true,
    grow: 2,
  },
  {
    name: "Status",
    cell: (row: RolesPermissionType) => <RolesPermissionStatus name={row.status} />,
    sortable: true,
  },
  {
    name: "Action",
    cell: (row: RolesPermissionType) => <RolesPermissionAction onDelete={() => handleDelete(row.id)} />,
  },
];
