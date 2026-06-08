import { CommonDataType } from "@/types/bonusUi";

export const CardHeaderData = {
  DefaultPagination: {
    title: "Default Pagination",
    subTitle: `If the pagination component is used to navigate between a set of search results, an appropriate label could be <code>aria-label="Search results pages"</code>.`,
  },
  ActiveDisablePage: {
    title: "Pagination With Active And Disabled",
    subTitle: `Use <code>disabled </code>for links that appear un-clickable and<code> active</code> to indicate the current page.`,
  },
  IconPagination: {
    title: "Pagination With Icons",
    subTitle: `Use an icon or symbol in place of text for some pagination links.`,
  },
  RoundedPagination: {
    title: "Rounded Pagination",
    subTitle: `Used in rounded pagination.Use an icon or symbol in place of text for some pagination links.<code>[rounded-circle]</code>`,
  },
  PaginationAlign: {
    title: "Pagination Alignment",
    subTitle: `Change the alignment of pagination components with flexbox utilities. For example, with <code>justify-content-center:*</code>.`,
  },
};

export const DefaultPageData: CommonDataType[] = [
  {
    id: "Pagination1",
    text: "Previous",
  },
  {
    id: "Pagination2",
    text: "1",
  },
  {
    id: "Pagination3",
    text: "2",
  },
  {
    id: "Pagination4",
    text: "3",
  },
  {
    id: "Pagination5",
    text: "Next",
  },
];

export const IconListData: CommonDataType[] = [
  {
    id: "Pagination1",
    text: <span aria-hidden="true">«</span>,
  },
  {
    id: "Pagination2",
    text: "1",
  },
  {
    id: "Pagination3",
    text: "2",
  },
  {
    id: "Pagination4",
    text: "3",
  },
  {
    id: "Pagination5",
    text: "...",
  },
  {
    id: "Pagination6",
    text: "20",
  },
  {
    id: "Pagination7",
    text: <span aria-hidden="true">»</span>,
  },
];

export const RoundedListData: CommonDataType[] = [
  {
    id: "Pagination1",
    text: <span aria-hidden="true">«</span>,
  },
  {
    id: "Pagination2",
    text: "1",
  },
  {
    id: "Pagination3",
    text: "2",
  },
  {
    id: "Pagination4",
    text: "...",
  },
  {
    id: "Pagination5",
    text: "20",
  },
  {
    id: "Pagination6",
    text: <span aria-hidden="true">»</span>,
  },
];

export const AlignCenterData: CommonDataType[] = [
  {
    id: "Pagination1",
    text: "Previous",
  },
  {
    id: "Pagination2",
    text: "I",
  },
  {
    id: "Pagination3",
    text: "II",
  },
  {
    id: "Pagination4",
    text: "III",
  },
  {
    id: "Pagination5",
    text: "Next",
  },
];

export const AlignBottomData: CommonDataType[] = [
  {
    id: "Pagination1",
    text: "Previous",
  },
  {
    id: "Pagination2",
    text: "i",
  },
  {
    id: "Pagination3",
    text: "ii",
  },
  {
    id: "Pagination4",
    text: "iii",
  },
  {
    id: "Pagination5",
    text: "Next",
  },
];
