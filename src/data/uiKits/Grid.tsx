import { GridColumn, GridTable, OffsetGridItem, OrderGridItem, TableRow } from "@/types/uiKits";

export const CardHeaderData = {
  GridOptions: {
    title: "Grid Options",
    subTitle: `Bootstrap grid system allow all six breakpoints, and any breakpoints you can customize.`,
  },
  GridForColumns: {
    title: "Grid for Columns",
    subTitle: `Use predefined grid classes. Using <code>col-md-* </code>you can set the grid system.`,
  },
  EnableFlexBehaviors: {
    title: "Enable Flex Behaviors",
    subTitle: `Use <code>d-flex </code> and <code> d-inline-flex</code> classes to set the flex behaviors.`,
  },
  HorizontalGutters: {
    title: "Horizontal Gutters",
    subTitle: `<code>gx-* </code> classes can be used to control the horizontal gutter widths. The <code> container </code> or <code> container-fluid </code> parent may need to be adjusted if larger gutters are used too to avoid unwanted overflow, using a matching padding utility.`,
  },
  VerticalGutters: {
    title: "Vertical Gutters",
    subTitle: `Use<code> gy-* </code> classes control vertical space between elements in rows, especially when they wrap and wider spacing can overflow the page and wrap the <code> row</code> with <code> overflow-hidden</code> to prevent this.`,
  },
  RowColumnsGutters: {
    title: "Row Columns Gutters",
    subTitle: `Gutter classes can also be added to row columns. In the following example, we use responsive row columns and responsive gutter classes.`,
  },
  NoGutters: {
    title: "No Gutters",
    subTitle: `Use <code>g-0</code> on the <code> row </code> to eliminate spacing between columns.<code> container </code> and use <code> mx-0 </code> on the <code> row </code> to prevent overflow.`,
  },
  VerticalAlignment: {
    title: "Vertical Alignment",
    subTitle: `Use<code> align-items-*</code> class to set the vertical alignment.`,
  },
  HorizontalAlignment: {
    title: "Horizontal Alignment",
    subTitle: `Use<code> justify-content-*</code> class to set the horizontal alignment.`,
  },
  Nesting: {
    title: "Nesting",
    subTitle: `To nest your content with the default grid, add a new<code> row</code> and set of <code>col-sm-*</code> columns within an existing <code> col-sm-*</code> column.`,
  },
  Order: {
    title: "Order",
    subTitle: `Use <code>order </code>class, you can set the order position.`,
  },
  Offset: {
    title: "Offset",
    subTitle: `Move columns to the right using <code>offset-sm-* </code>classes. These classes increase the left margin of a column by <code>* </code>columns.`,
  },
};

export const GridTableHeadData: GridTable[] = [
  {
    text1: "Extra small",
    text2: "<576px",
  },
  {
    text1: "Small",
    text2: "≥576px",
  },
  {
    text1: "Medium",
    text2: "≥768px",
  },
  {
    text1: "Large",
    text2: "≥992px",
  },
  {
    text1: "Extra large",
    text2: "≥1200px",
  },
  {
    class: "digits",
    text1: "Extra extra large",
    text2: "≥1400px",
  },
];

export const TableRows: TableRow[] = [
  {
    label: "Grid behavior",
    values: ["Horizontal at all times", { value: "Collapsed to start, horizontal above breakpoints", colspan: 5 }],
  },
  {
    label: "Max container width",
    values: ["None (auto)", "540px", "720px", "960px", "1140px", "1320px"],
  },
  {
    label: "Class prefix",
    values: [
      <code key="col">.col-</code>,
      <code key="col-sm">.col-sm-</code>,
      <code key="col-md">.col-md-</code>,
      <code key="col-lg">.col-lg-</code>,
      <code key="col-xl">.col-xl-</code>,
      <code key="col-xxl">.col-xxl-</code>,
    ],
  },
  {
    label: "# of columns",
    values: [{ value: "12", colspan: 6 }],
  },
  {
    label: "Gutter width",
    values: [{ value: "1.5rem (.75rem on left and right)", colspan: 6 }],
  },
  {
    label: "Nestable",
    values: [{ value: "Yes", colspan: 6 }],
  },
  {
    label: "Offsets",
    values: [{ value: "Yes", colspan: 6 }],
  },
  {
    label: "Column ordering",
    values: [{ value: "Yes", colspan: 6 }],
  },
];

export const ColMdValues: number[] = [1, 2, 2, 3, 4, 5, 7, 6, 6, 8, 4, 9, 3, 10, 2, 12];

export const Items = Array(4).fill("Custom column padding");

export const Columns = Array(10).fill("Row column");

export const VerticalAlignmentColumns = [
  { align: "start", title: "align-items-start" },
  { align: "center", title: "align-items-center" },
  { align: "end", title: "align-items-end" },
];

export const Justifies: Array<"start" | "center" | "end"> = ["start", "center", "end"];

export const GridData: GridColumn[] = [
  {
    xs: "3",
    text: "Level 1: .col-3",
  },
  {
    xs: "9",
    text: "",
    isNested: true,
    children: [
      { xs: "5", text: "Level 2: .col-5" },
      { xs: "7", text: "Level 2: .col-7" },
    ],
  },
  {
    xs: "8",
    text: "",
    isNested: true,
    children: [
      { xs: "4", sm: "2", text: "Level 1: .col-2" },
      { xs: "8", sm: "10", text: "Level 1: .col-10" },
    ],
  },
  {
    xs: "4",
    text: "Level 2: .col-4",
  },
];

export const OrderGridData: OrderGridItem[] = [
  { xs: "3", col: "order-3", text: "First Item (order-3)" },
  { xs: "5", col: "order-first", text: "Second Item (order-first)" },
  { xs: "4", col: "order-last", text: "Third Item (order-last)" },
  { xs: "3", col: "order-2", text: "Fourth Item (order-2)" },
  { xs: "4", sm: "2", col: "order-5", text: "fifth Item (order-5)" },
  { xs: "4", sm: "6", col: "order-4", text: "sixth Item (order-4)" },
];

export const OffsetGridData: OffsetGridItem[] = [
  { xs: "4", sm: "5", col: "offset-sm-3 offset-2", text: "col-5 offset-sm-3" },
  { xs: "4", sm: "2", col: "offset-sm-2 offset-1", text: "col-2 offset-sm-2" },
  { xs: "5", sm: "4", col: "offset-2", text: "col-4 offset-sm-2" },
  { xs: "4", sm: "3", col: "offset-sm-2 offset-1", text: "col-3 offset-sm-2" },
];
