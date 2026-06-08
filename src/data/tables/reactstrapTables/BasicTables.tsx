import { CardSubtitle } from "@/types/commonType";
import {
  ActiveTablesBodyType,
  AnatomyBodyType,
  BreakPointBody,
  CaptionBody,
  CustomColorBody,
  DashedBody,
  HeadItems,
  HoverRowsItems,
  InverseBody,
  NestingBodyType,
  NestingTableBodyType,
  ResponsiveBody,
  SizingBodyItems,
  StripedBody,
  StripedColumnsBodyType,
  Student,
  TableBodyItems,
  TableBordersBodyType,
  TableFootBodyType,
  UserTableData,
  VerticalAlignmentBodyType,
} from "@/types/tables";
import { AlertCircle, AlertTriangle, CheckCircle } from "react-feather";

export const BasicTableWithBorderSubtitle: CardSubtitle[] = [
  {
    text: "Use a class",
    code: " table ",
  },
  {
    text: "to any table, and",
    code: " .border-bottom-* ",
  },
  {
    text: "class for Border bottom color",
  },
];

export const InverseTableSubtitle: CardSubtitle[] = [
  {
    text: "Use a class",
    code: " table-inverse ",
  },
  {
    text: "inside table element.",
  },
];

export const HoverAbleRowsSubtitle: CardSubtitle[] = [
  {
    text: "Hoverable row use a class",
    code: " table-hover ",
  },
  {
    text: "and for Horizontal border use a class",
    code: " .table-border-horizontal ",
  },
  {
    text: ", Solid border Use a class",
    code: " .border-solid .table ",
  },
  {
    text: "class.",
  },
];

export const InverseTablePrimarySubtitle: CardSubtitle[] = [
  {
    text: "Use a class",
    code: " .bg-info,.bg-success,.bg-warning and .bg-danger classes. ",
  },
  {
    text: "with light text on dark backgrounds inside table element.",
  },
  {
    text: "To set the light background color use .bg-[color] class where [color] is the value of your selected color from stack color palette. So for teal color background class will be .bg-teal",
  },
];

export const CaptionSubtitle: CardSubtitle[] = [
  {
    text: "A",
    code: " <caption> ",
  },
  {
    text: "functions like a heading for a table. It helps users with screen readers to find a table and understand what it’s about and decide if they want to read it.",
  },
];

export const TableHeadOptionsSubtitle: CardSubtitle[] = [
  {
    text: "Similar to tables , use the modifier classes",
    code: " .table-[color] ",
  },
  {
    text: "to make",
    code: " thead ",
  },
  {
    text: "appear in any color.",
  },
];

export const StripedRowWithInverseTableSubtitle: CardSubtitle[] = [
  {
    text: "Use",
    code: " .table-striped ",
  },
  {
    text: "to add zebra-striping to any table row within the",
  },
  {
    text: ". This styling doesn't work in IE8 and below as :nth-child CSS selector isn't supported.",
  },
];

export const StripedColumnsSubtitle: CardSubtitle[] = [
  {
    text: "Use",
    code: " table-striped-columns ",
  },
  {
    text: "to add zebra-striping to any table column.",
  },
];

export const ActiveTablesSubtitle: CardSubtitle[] = [
  {
    text: "Highlight a table row or cell by adding a ",
    code: "table-active ",
  },
  {
    text: "class.",
  },
];

export const TableBordersSubtitle: CardSubtitle[] = [
  {
    text: "Add ",
    code: "table-bordered ",
  },
  {
    text: "for borders on all sides of the table and cells.",
  },
];

export const TableWithoutBordersSubtitle: CardSubtitle[] = [
  {
    text: "Add ",
    code: "table-borderless ",
  },
  {
    text: "for a table without borders.",
  },
];

export const VerticalAlignmentSubtitle: CardSubtitle[] = [
  {
    text: "Table cells of ",
    code: `<thead> `,
  },
  {
    text: "are always vertical aligned to the bottom. Table cells in ",
    code: "<tbody> ",
  },
  {
    text: "inherit their alignment from ",
    code: "<table> ",
  },
  {
    text: "and are aligned to the top by default. Use the vertical align classes to re-align where needed.",
  },
];

export const NestingSubtitle: CardSubtitle[] = [
  {
    text: "Border styles, active styles, and table variants are not inherited by nested tables.",
  },
];

export const AnatomySubtitle: CardSubtitle[] = [
  {
    text: "Similar to tables and dark tables, use the modifier classes ",
    code: "table-light ",
  },
  {
    text: "or ",
    code: "table-dark ",
  },
  {
    text: "to make ",
    code: "<thead>",
  },
  {
    text: "s appear light or dark gray.",
  },
];

export const TableFootSubtitle: CardSubtitle[] = [
  {
    text: "To prevent any styles from leaking to nested tables, we use the child combinator (>) selector in our CSS. Since we need to target all the tds and ths in the thead, tbody, and tfoot, our selector would look pretty long without it",
  },
];

export const TableGroupDividersSubtitle: CardSubtitle[] = [
  {
    text: "Add a thicker border, darker between table groups—",
    code: "<thead>, <tbody>, add <tfoot>—with table-group-divider",
  },
  {
    text: ". Customize the color by changing the border-top-color (which we don’t currently provide a utility class for at this time).",
  },
];

export const BreakPointSpecificSubtitle: CardSubtitle[] = [
  {
    text: "Use",
    code: ' .table-responsive"❴-sm|-md|-lg|-xl|-xxl❵" ',
  },
  {
    text: "functions like a heading for a table. It helps users with screen readers to find a table and understand what it’s about and decide if they want to read it.",
  },
];

export const ResponsiveTablesSubtitle: CardSubtitle[] = [
  {
    text: "A",
    code: " .table-responsive ,.light-card ",
  },
  {
    text: "inside table element.",
  },
];

export const SizeTableSubtitle: CardSubtitle[] = [
  {
    text: "Example of Extra large table, Add",
    code: " .table-xl ",
  },
  {
    text: "class to the",
    code: " .table ",
  },
  {
    text: ", Large table Add",
    code: " .table-lg ",
  },
  {
    text: ", Default table Add",
    code: " .table-de ",
  },
  {
    text: ", Small table Add",
    code: " .table-sm ",
  },
  {
    text: ", Extra Small table Add",
    code: " .table-xs ",
  },
  {
    text: "to create a table.",
  },
];

export const CustomTableSubtitle: CardSubtitle[] = [
  {
    text: "Use class",
    code: " table-hover, table-striped table-*table-info,table-success,table-success,table-info,table-danger,table-primary,table-secondary,table-light,table-active ",
  },
  {
    text: "inside table element.",
  },
];

export const DashedBorderSubtitle: CardSubtitle[] = [
  {
    text: "Dashed border use class",
    code: " table-dashed ",
  },
  {
    text: ", for Dotted border use class",
    code: " .table-dotted ",
  },
  {
    text: ", for Double border use class",
    code: " .table-Double ",
  },
];

export const ReactstrapTableWithVariantsHeader: HeadItems[] = [
  { id: 1, head: "#" },
  { id: 2, head: "Roll Number" },
  { id: 3, head: "Student Name" },
  { id: 4, head: "Standard" },
  { id: 5, head: "Grade" },
  { id: 6, head: "Percentage" },
];

export const BasicTableHeader: HeadItems[] = [
  { id: 1, head: "Id" },
  { id: 2, head: "First Name" },
  { id: 3, head: "Last Name" },
  { id: 4, head: "Username" },
  { id: 5, head: "Designation" },
  { id: 6, head: "Company" },
  { id: 7, head: "Language" },
  { id: 8, head: "Country" },
];

export const BasicTableBody: TableBodyItems[] = [
  {
    id: 1,
    color: "secondary",
    image: "1.jpg",
    firstName: "Ram Jacob",
    lastName: "Wolfe",
    userName: "RamJacob@twitter",
    designation: "Developer",
    company: "Apple Inc.",
    language: "Php",
    country: "IND",
    badgeColor: "danger",
  },
  {
    id: 2,
    color: "success",
    image: "2.jpg",
    firstName: "John Deo",
    lastName: "Gummer",
    userName: "JohnDeo@twitter",
    designation: "Designer",
    company: "Hewlett packard",
    language: "Html",
    country: "US",
    badgeColor: "primary",
  },
  {
    id: 3,
    color: "info",
    image: "3.jpg",
    firstName: "Elana John",
    lastName: "Cazale",
    userName: "ElanaJohn@twitter",
    designation: "Designer",
    company: "Microsoft",
    language: "Pug",
    country: "UK",
    badgeColor: "danger",
  },
  {
    id: 4,
    color: "warning",
    image: "7.jpg",
    firstName: "Meryl Streep",
    lastName: "Roberts",
    userName: "MerylStreep@twitter",
    designation: "Developer",
    company: "Tata Ltd.",
    language: "React",
    country: "IDN",
    badgeColor: "success",
  },
  {
    id: 5,
    color: "danger",
    image: "2.png",
    firstName: "Emma Stone",
    lastName: "Stone",
    userName: "EmmaStone@twitter",
    designation: "Developer",
    company: "Wipro Ltd.",
    language: "Vue",
    country: "IRN",
    badgeColor: "primary",
  },
  {
    id: 6,
    color: "light",
    image: "3.png",
    firstName: "Eliana Jons",
    lastName: "Jons",
    userName: "ElianaJons@twitter",
    designation: "Developer",
    company: "Info Ltd.",
    language: "Vue",
    country: "IRN",
    badgeColor: "success",
  },
];

export const ReactstrapTableWithVariantsData: Student[] = [
  { category: "Default", id: "01", name: "Watson Freeman", grade: "10th", score: "A+", percentage: "89.5%" },
  {
    category: "Primary",
    id: "02",
    name: "Miley Morgan",
    grade: "06th",
    score: "B+",
    percentage: "65.6%",
    rowClass: "table-primary",
  },
  {
    category: "Secondary",
    id: "03",
    name: "Charli Olsen",
    grade: "02th",
    score: "C+",
    percentage: "45.2%",
    rowClass: "table-secondary",
  },
  {
    category: "Success",
    id: "04",
    name: "Levi Berger",
    grade: "11th",
    score: "A+",
    percentage: "78.3%",
    rowClass: "table-success",
  },
  {
    category: "Danger",
    id: "05",
    name: "Ayaan Rich",
    grade: "08th",
    score: "B+",
    percentage: "67.9%",
    rowClass: "table-danger",
  },
  {
    category: "Warning",
    id: "06",
    name: "Mae Flores",
    grade: "12th",
    score: "A+",
    percentage: "99.4%",
    rowClass: "table-warning",
  },
  {
    category: "Info",
    id: "07",
    name: "Angel Terrell",
    grade: "10th",
    score: "B+",
    percentage: "70.3%",
    rowClass: "table-info",
  },
  {
    category: "Light",
    id: "08",
    name: "Logan Luna",
    grade: "11th",
    score: "A+",
    percentage: "92.5%",
    rowClass: "table-light",
  },
  {
    category: "Dark",
    id: "09",
    name: "Sage Cuevas",
    grade: "04th",
    score: "A+",
    percentage: "97.6%",
    rowClass: "table-dark",
  },
];

export const InverseTableHeader: HeadItems[] = [
  { id: 1, head: "Id" },
  { id: 2, head: "First Name" },
  { id: 3, head: "Last Name" },
  { id: 4, head: "Office" },
  { id: 5, head: "Position" },
  { id: 6, head: "Salary" },
  { id: 7, head: "Join Date" },
  { id: 8, head: "Age" },
];

export const InverseTableBody: InverseBody[] = [
  {
    id: 1,
    firstName: "Stephan",
    lastName: "Laiten",
    office: "Tokyo",
    position: "Accountant",
    salary: "$2100.00",
    joinDate: "21/01/2024",
    age: 20,
  },
  {
    id: 2,
    firstName: "Fay",
    lastName: "Van Damme",
    office: "London",
    position: "CEO",
    salary: "$1420.00",
    joinDate: "14/02/2024",
    age: 22,
  },
  {
    id: 3,
    firstName: "Brevin",
    lastName: "Oleveria",
    office: "New York",
    position: "Software Engineer",
    salary: "$1340.00",
    joinDate: "04/06/2024",
    age: 18,
  },
  {
    id: 4,
    firstName: "Regina",
    lastName: "Ottandy",
    office: "France",
    position: "Pre-sale Support",
    salary: "$3400.00",
    joinDate: "10/08/2024",
    age: 25,
  },
  {
    id: 5,
    firstName: "Vani",
    lastName: "Shah",
    office: "Los Angeles",
    position: "Senior Developer",
    salary: "$3500.00",
    joinDate: "23/07/2024",
    age: 28,
  },
];

export const HoverRowsHeader: HeadItems[] = [
  { id: 1, head: "Id" },
  { id: 2, head: "Status" },
  { id: 3, head: "Signal Name" },
  { id: 4, head: "Security" },
  { id: 5, head: "Stage" },
  { id: 6, head: "Schedule" },
  { id: 7, head: "Team Lead" },
];

export const HoverRowsBody: HoverRowsItems[] = [
  {
    id: 1,
    icon: <AlertTriangle className="bg-light-success font-success" />,
    color: "success",
    status: "No Signal",
    signalName: "Astrid: NE Shared managed",
    security: "Medium",
    stage: "Triaged",
    schedule: 0.33,
    teamLead: "Chase Nguyen",
  },
  {
    id: 2,
    icon: <AlertTriangle className="bg-light-danger font-danger" />,
    color: "danger",
    status: "Offline",
    signalName: "Cosmo: prod shared ares",
    security: "Huge",
    stage: "Triaged",
    schedule: 0.39,
    teamLead: "Brie Furman",
  },
  {
    id: 3,
    icon: <AlertCircle className="bg-light-primary font-primary" />,
    color: "primary",
    status: "Online",
    signalName: "Phoenix: prod shared lyra-lists",
    security: "Minor",
    stage: "No Triaged",
    schedule: 3.12,
    teamLead: "Jeremy Lake",
  },
  {
    id: 4,
    icon: <CheckCircle className="bg-light-success font-success" />,
    color: "success",
    status: "No Signal",
    signalName: "Astrid: NE Shared managed",
    security: "Negligible",
    stage: "Triaged",
    schedule: 13.18,
    teamLead: "Angelica Howards",
  },
  {
    id: 5,
    icon: <CheckCircle className="bg-light-danger font-danger" />,
    color: "danger",
    status: "Online",
    signalName: "Astrid: NE Shared managed",
    security: "Medium",
    stage: "No Triaged",
    schedule: 5.33,
    teamLead: "Diane Okuma",
  },
];

export const InversePrimaryHeader: HeadItems[] = [
  { id: 1, head: "Id" },
  { id: 2, head: "First Name" },
  { id: 3, head: "Last Name" },
  { id: 4, head: "Company" },
  { id: 5, head: "Credit Volume" },
  { id: 6, head: "Username" },
  { id: 7, head: "Role" },
  { id: 8, head: "Country" },
];

export const InversePrimaryBody: InverseBody[] = [
  {
    id: 1,
    firstName: "Ram Jacob",
    lastName: "Wolfe",
    company: "Apple Inc.",
    salary: "$3500.00",
    email: "RamJacob@twitter",
    position: "Developer",
    country: "IND",
  },
  {
    id: 2,
    firstName: "John Deo",
    lastName: "Gummer",
    company: "Hewlett packard",
    salary: "$2400.00",
    email: "JohnDeo@twitter",
    position: "Designer",
    country: "US",
  },
  {
    id: 3,
    firstName: "Elana John",
    lastName: "Wolfe",
    company: "Microsoft",
    salary: "$2560.00",
    email: "ElanaJohn@twitter",
    position: "Designer",
    country: "UK",
  },
  {
    id: 4,
    firstName: "Meryl Streep",
    lastName: "Roberts",
    company: "Tata Ltd.",
    salary: "$1870.00",
    email: "MerylStreep@twitter",
    position: "Developer",
    country: "IND",
  },
  {
    id: 5,
    firstName: "Emma Stone",
    lastName: "Stone",
    company: "Wipro Ltd.",
    salary: "$4580.00",
    email: "EmmaStone@twitter",
    position: "Developer",
    country: "IRN",
  },
  {
    id: 6,
    firstName: "Eliana Jons",
    lastName: "Jons",
    company: "Info Ltd.",
    salary: "$4580.00",
    email: "ElianaJons@twitter",
    position: "Developer",
    country: "IRN",
  },
];

export const CaptionTableHeader: HeadItems[] = [
  { id: 1, head: "Id" },
  { id: 2, head: "Employee Name" },
  { id: 3, head: "Email" },
  { id: 4, head: "Experience" },
  { id: 5, head: "Sex" },
  { id: 6, head: "Contact No." },
  { id: 7, head: "Age" },
];

export const CaptionTableBody: CaptionBody[] = [
  {
    id: 1,
    employeeName: "Elana Robbert",
    email: "ElanaRob@gmail.com",
    experience: "1 Year",
    sex: "Male",
    number: "+91 9789887777",
    age: 28,
  },
  {
    id: 2,
    employeeName: "Stiphen Deo",
    email: "Stiphen@yahoo.com",
    experience: "6 Month",
    sex: "Female",
    number: "+91 9874563210",
    age: 22,
  },
  {
    id: 3,
    employeeName: "Genelia Ottre",
    email: "Genelia@gmail.com",
    experience: "2 Days",
    sex: "Male",
    number: "+91 8794562135",
    age: 24,
  },
];

export const TableHeadOptionHeader: HeadItems[] = [
  { id: 1, head: "Id" },
  { id: 2, head: "First Name" },
  { id: 3, head: "Last Name" },
  { id: 4, head: "Username" },
];

export const TableHeadOptionBody: TableBodyItems[] = [
  {
    id: 1,
    firstName: "Mark",
    lastName: "Otto",
    userName: "@mdo",
  },
  {
    id: 2,
    firstName: "Jacob",
    lastName: "Thornton",
    userName: "@fat",
  },
  {
    id: 3,
    firstName: "Larry",
    lastName: "the Bird",
    userName: "@twitter",
  },
];

export const StripedRowInverseHead: HeadItems[] = [
  { id: 1, head: "Id" },
  { id: 2, head: "Dessert" },
  { id: 3, head: "Calories" },
  { id: 4, head: "Fat" },
  { id: 5, head: "Price" },
];

export const StripedRowInverseBody: StripedBody[] = [
  {
    id: 1,
    dessert: "KitKat",
    calories: 518,
    fat: 26,
    price: 20,
  },
  {
    id: 2,
    dessert: "Donut",
    calories: 452,
    fat: 25,
    price: 80,
  },
  {
    id: 3,
    dessert: "Eclair",
    calories: 262,
    fat: 16,
    price: 10,
  },
];

export const StripedColumnsHeader: HeadItems[] = [
  { id: 1, head: "#" },
  { id: 2, head: "Name" },
  { id: 3, head: "Age" },
  { id: 4, head: "City" },
  { id: 5, head: "Occupation" },
];

export const StripedColumnsBody: StripedColumnsBodyType[] = [
  {
    id: 1,
    name: "Kara Mayer",
    age: 53,
    city: "New York",
    occupation: "Software Engineer",
  },
  {
    id: 2,
    name: "Jorge Molina",
    age: 22,
    city: "Chicago",
    occupation: "Teacher",
  },
  {
    id: 3,
    name: "Adele Gibbs",
    age: 28,
    city: "Miami",
    occupation: "Financial Advisor",
  },
];

export const ActiveTablesHeader: HeadItems[] = [
  { id: 1, head: "Product ID" },
  { id: 2, head: "Product Name" },
  { id: 3, head: "Category" },
  { id: 4, head: "Price" },
];

export const ActiveTablesBody: ActiveTablesBodyType[] = [
  {
    productID: "P001",
    productName: "Laptop",
    category: "Computers",
    price: "$999",
    trClass: "table-active",
  },
  {
    productID: "P002",
    productName: "Headphones",
    category: "Audio",
    price: { value: "$600", class: "table-active" },
  },
  {
    productID: "P003",
    productName: { value: "Electric Kettle", class: "table-active" },
    category: { value: "Home", class: "table-active" },
    price: "$40",
  },
];

export const TableBordersHead: HeadItems[] = [
  { id: 1, head: "ISBN" },
  { id: 2, head: "Title" },
  { id: 3, head: "Author" },
  { id: 4, head: "Year Published" },
];

export const TableBordersBody: TableBordersBodyType[] = [
  {
    id: 1,
    iSBN: "978-1-891830-75-4",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    yearPublished: 1975,
  },
  {
    id: 2,
    iSBN: "978-0-06-112008-4",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    yearPublished: 1985,
  },
  {
    id: 3,
    iSBN: "978-0-452-28423-4",
    title: "1984",
    author: "George Orwell",
    yearPublished: 1947,
  },
  {
    id: 4,
    iSBN: "978-1-5011-8687-0",
    title: "Where the Crawdads Sing",
    author: "Delia Owens",
    yearPublished: 2019,
  },
];

export const VerticalAlignmentHead: HeadItems[] = [
  { id: 1, head: "Heading1" },
  { id: 2, head: "Heading2" },
  { id: 4, head: "Heading3" },
  { id: 5, head: "Heading4" },
];

export const VerticalAlignmentBody: VerticalAlignmentBodyType[] = [
  {
    id: 1,
    Heading1: "This cell inherits <code>vertical-align: middle; </code>from the table",
    Heading2: "This cell inherits <code>vertical-align: middle; </code>from the table",
    Heading3: "This cell inherits <code>vertical-align: middle; </code>from the table",
    Heading4:
      "This here is some placeholder text, intended to take up quite a bit of vertical space, to demonstrate how the vertical alignment works in the preceding cells.",
  },
  {
    id: 2,
    Heading1: "This cell inherits <code>vertical-align: bottom; </code>from the table row",
    Heading2: "This cell inherits <code>vertical-align: bottom; </code>from the table row",
    Heading3: "This cell inherits <code>vertical-align: bottom; </code>from the table row",
    Heading4:
      "This here is some placeholder text, intended to take up quite a bit of vertical space, to demonstrate how the vertical alignment works in the preceding cells.",
  },
  {
    id: 3,
    Heading1: "This cell inherits <code>vertical-align: middle; </code>from the table",
    Heading2: "This cell inherits <code>vertical-align: middle; </code>from the table",
    Heading3: "This cell is aligned to the top.",
    Heading4:
      "This here is some placeholder text, intended to take up quite a bit of vertical space, to demonstrate how the vertical alignment works in the preceding cells.",
  },
];

export const NestingHead: HeadItems[] = [
  { id: 1, head: "Date" },
  { id: 2, head: "Student Name" },
  { id: 3, head: "Status" },
  { id: 4, head: "Notes" },
];

export const NestingTableHead: HeadItems[] = [
  { id: 1, head: "Course Name" },
  { id: 2, head: "Instructor" },
  { id: 3, head: "Day" },
  { id: 4, head: "Time" },
];

export const NestingTableBody: NestingTableBodyType[] = [
  {
    id: 1,
    courseName: "Data Structures",
    instructor: "Prof. A. Smith",
    day: "Monday",
    time: "10:00 AM",
  },
  {
    id: 2,
    courseName: "Database Systems",
    instructor: "Prof. R. Johnson",
    day: "Friday",
    time: "09:00 AM",
  },
];

export const NestingBody: NestingBodyType[] = [
  {
    id: 1,
    date: "05-09-2024",
    studentName: "Ryder Grant",
    status: { value: "Present", class: "success" },
    Notes: "On time",
    nesting: false,
  },
  {
    id: 2,
    nesting: true,
    NestingTableHead: NestingTableHead,
    NestingTableBody: NestingTableBody,
  },
  {
    id: 3,
    date: "11-10-2024",
    studentName: "Collins Ellison",
    status: { value: "Absent", class: "danger" },
    Notes: "Sick leave",
    nesting: false,
  },
  {
    id: 4,
    date: "25-11-2024",
    studentName: "Ocean Kelly",
    status: { value: "Present", class: "success" },
    Notes: "Late by 10 minutes",
    nesting: false,
  },
  {
    id: 5,
    date: "18-12-2024",
    studentName: "Jayce Fisher",
    status: { value: "Absent", class: "danger" },
    Notes: "Family emergency",
    nesting: false,
  },
];

export const AnatomyHead: HeadItems[] = [
  { id: 1, head: "Version" },
  { id: 2, head: "Release Date" },
  { id: 4, head: "New Features" },
  { id: 5, head: "Bug Fixes" },
];

export const AnatomyBody: AnatomyBodyType[] = [
  {
    id: 1,
    version: { value: "1.0.0", class: "primary" },
    releaseDate: "15-05-2024",
    newFeatures: "Improved UI",
    bugFixes: "Resolved crash on startup",
  },
  {
    id: 2,
    version: { value: "1.1.0", class: "secondary" },
    releaseDate: "25-06-2024",
    newFeatures: "Added user profiles",
    bugFixes: "Fixed login issues",
  },
  {
    id: 3,
    version: { value: "2.1.0", class: "warning" },
    releaseDate: "06-06-2024",
    newFeatures: "Security features",
    bugFixes: "Corrected auth errors",
  },
  {
    id: 4,
    version: { value: "2.2.0", class: "success" },
    releaseDate: "08-07-2024",
    newFeatures: "Multi-language support",
    bugFixes: "Fixed display bugs",
  },
  {
    id: 5,
    version: { value: "3.1.0", class: "info" },
    releaseDate: "12-08-2024",
    newFeatures: "Added Sellers",
    bugFixes: "Fixed seller details",
  },
  {
    id: 6,
    version: { value: "3.2.0", class: "primary" },
    releaseDate: "27-09-2024",
    newFeatures: "Added dashboards",
    bugFixes: "Fixed Timeline issue",
  },
  {
    id: 7,
    version: { value: "4.1.0", class: "secondary" },
    releaseDate: "28-12-2024",
    newFeatures: "Gallery placeholders",
    bugFixes: "Fixed placeholder delay issue",
  },
];

export const TableFootHead: HeadItems[] = [
  { id: 1, head: "Product ID" },
  { id: 2, head: "Product Name" },
  { id: 4, head: "Category" },
  { id: 5, head: "Price ($)" },
];

export const TableFootBody: TableFootBodyType[] = [
  {
    id: 1,
    productID: "P005",
    productName: "Headphones",
    category: "Audio",
    price: "$120",
  },
  {
    id: 2,
    productID: "P006",
    productName: "Blender",
    category: "Kitchen",
    price: "$80",
  },
  {
    id: 3,
    productID: "P007",
    productName: "Smartphone",
    category: "Electronics",
    price: "$690",
  },
  {
    id: 4,
    productID: "P008",
    productName: "Electric Kettle",
    category: "Home",
    price: "$40",
  },
];

export const TableGroupDividersHead: HeadItems[] = [
  { id: 1, head: "#" },
  { id: 2, head: "First" },
  { id: 3, head: "Last" },
  { id: 4, head: "Handle" },
];

export const TableGroupDividersBody: UserTableData[] = [
  {
    id: 1,
    firstName: "Mark",
    lastName: "Otto",
    username: "@mdo",
  },
  {
    id: 2,
    firstName: "Jacob",
    lastName: "Thornton",
    username: "@fat",
  },
  {
    id: 3,
    firstName: { name: "Larry the Bird", colSpan: 2 },
    lastName: "",
    username: "@twitter",
  },
  {
    id: 4,
    firstName: "Larry",
    lastName: "Olson",
    username: "@instagram",
  },
  {
    id: 5,
    firstName: { name: "Franklin", colSpan: 2 },
    lastName: "",
    username: "@linkedin",
  },
];

export const BreakPointSpecificHead: HeadItems[] = [
  { id: 1, head: "Id" },
  { id: 2, head: "Name" },
  { id: 3, head: "Order Id" },
  { id: 4, head: "Price" },
  { id: 5, head: "Quantity" },
  { id: 6, head: "Total" },
];

export const BreakPointSpecificBody: BreakPointBody[] = [
  {
    id: 1,
    name: "Iphone X Grey",
    orderId: "C12345",
    price: "$12550",
    quantity: 1,
    total: "$12550",
  },
  {
    id: 2,
    name: "Titan Watch",
    orderId: "A14725",
    price: "$120",
    quantity: 2,
    total: "$250",
  },
  {
    id: 3,
    name: "Apple Airpods",
    orderId: "B54213",
    price: "$210",
    quantity: 1,
    total: "$210",
  },
];

export const ResponsiveLightBackgroundHead: HeadItems[] = [
  { id: 1, head: "Id" },
  { id: 2, head: "Task" },
  { id: 3, head: "Email" },
  { id: 4, head: "Phone" },
  { id: 5, head: "Assign" },
  { id: 6, head: "Date" },
  { id: 7, head: "Price" },
  { id: 8, head: "Status" },
  { id: 9, head: "Progress" },
];

export const ResponsiveLightBackgroundBody: ResponsiveBody[] = [
  {
    id: 1,
    task: "Web Development",
    email: "Pixel@efo.com",
    phone: "+91 7874226671",
    assign: "Mark Jecno",
    date: "12/07/2022",
    price: "$2315.00",
    status: "Pending",
    progress: "75%",
    color: "danger",
  },
  {
    id: 2,
    task: "Graphic Design",
    email: "Strap@google.com",
    phone: "+91 8347855785",
    assign: "Elana John",
    date: "23/08/2022",
    price: "$4125.00",
    status: "Pending",
    progress: "45%",
    color: "danger",
  },
  {
    id: 3,
    task: "WordPress",
    email: "Pixelstrap@gmail.com",
    phone: "+91 635609347",
    assign: "John Deo",
    date: "15/04/2022",
    price: "$6123.00",
    status: "Done",
    progress: "100%",
    color: "success",
  },
];

export const SizingTablesHeader: HeadItems[] = [
  { id: 1, head: "Id" },
  { id: 2, head: "Employee Name" },
  { id: 3, head: "Date" },
  { id: 4, head: "Status" },
  { id: 5, head: "Hours" },
  { id: 6, head: "Performance" },
];

export const SizingTablesBody: SizingBodyItems[] = [
  {
    id: 1,
    employeeName: "Mark Jecno",
    date: "22/08/2022",
    status: "On leave",
    hours: 0,
    performance: "29/30",
    color: "danger",
  },
  {
    id: 2,
    employeeName: "Elana Robbert",
    date: "21/08/2022",
    status: "Present",
    hours: 10,
    performance: "30/30",
    color: "success",
  },
  {
    id: 3,
    employeeName: "John Deo",
    date: "18/08/2022",
    status: "On leave",
    hours: 8,
    performance: "28/30",
    color: "danger",
  },
];

export const CustomColorHoverStrippedHead: HeadItems[] = [
  { id: 1, head: "Id" },
  { id: 2, head: "Film Title" },
  { id: 3, head: "Released" },
  { id: 4, head: "Studio" },
  { id: 5, head: "Budget" },
  { id: 6, head: "Domestic Gross" },
];

export const CustomColorHoverStrippedBody: CustomColorBody[] = [
  {
    id: 1,
    title: "Frozen",
    year: 2013,
    studio: "Disney",
    budget: "$150,000,000",
    boxOffice: "$400,953,009",
  },
  {
    id: 2,
    title: "Minions",
    year: 2015,
    studio: "Universal",
    budget: "$74,000,000",
    boxOffice: "$336,045,770",
  },
  {
    id: 3,
    title: "Zootopia",
    year: 2016,
    studio: "Disney",
    budget: "$150,000,000",
    boxOffice: "$341,268,248",
  },
  {
    id: 4,
    title: "Finding Dory",
    year: 2016,
    studio: "Disney Pixar",
    budget: "$175,000,000",
    boxOffice: "$486,295,561",
  },
  {
    id: 5,
    title: "Toy Story 3",
    year: 2010,
    studio: "Disney Pixar",
    budget: "$200,000,000",
    boxOffice: "$415,004,880",
  },
];

export const DashedBorderHeader: HeadItems[] = [
  { id: 1, head: "Id" },
  { id: 2, head: "Classname" },
  { id: 3, head: "Type" },
  { id: 4, head: "Hours" },
  { id: 5, head: "Trainer" },
  { id: 6, head: "Spots" },
];

export const DashedBorderBody: DashedBody[] = [
  {
    id: 1,
    activity: "Crit Cardio",
    category: "Gym",
    time: "9:00 AM - 11:00 AM",
    instructor: "Aaron Chapman",
    capacity: 10,
  },
  {
    id: 2,
    activity: "Zumba Dance",
    category: "Dance",
    time: "8:00 AM - 9:00 AM",
    instructor: "Donna Wilson",
    capacity: 12,
  },
  {
    id: 3,
    activity: "Like a butterfly",
    category: "Boxing",
    time: "9:00 AM - 10:00 AM",
    instructor: "Randy Porter",
    capacity: 13,
  },
  {
    id: 4,
    activity: "Pilates Reformer",
    category: "Gym",
    time: "7:00 AM - 8:30 AM",
    instructor: "Aaron Chapman",
    capacity: 15,
  },
  {
    id: 5,
    activity: "Mind & Body",
    category: "Yoga",
    time: "8:00 AM - 9:00 AM",
    instructor: "Adam Stewart",
    capacity: 20,
  },
];
