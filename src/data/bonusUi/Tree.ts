import { NestedItem } from "@/types/bonusUi";

export const CardHeaderData = {
  StackableSortableLists: {
    title: "Sortable Swap Lists",
    subTitle: `It is also usually advised to make sure that the swapThreshold option is less than the default value of 1 or that the invertswap option is set to true.You may use <code>icons, SVGs, photos ... etc.</code>  according to your needs.`,
  },
  SortableSwapLists: {
    title: "Stackable Sortable Lists",
    subTitle: `Sortable's functionality is altered by the swap plugin so that objects can be exchanged with one another instead of being sorted.`,
  },
  SimpleLists: {
    title: "Simple Lists",
    subTitle: `To change the basic draggable option, simply drag and drop using the <code>"basic-list"</code> id.`,
  },
  SharedLists: {
    title: "Shared Lists",
    subTitle: `Toggle between lists by dragging. you can drag an item to share it, and the shared item will remain in the original list.`,
  },
  DisabledLists: {
    title: "Disabled Lists",
    subTitle: `Keep the list sorted by leaving it that way. It isn't feasible since the sort option is set to false.`,
  },
  SortableHandleList: {
    title: "Sortable using the Handle List",
    subTitle: `Simply click the handler and drag and drop to alter the handle draggable option.`,
  },
  DraggableFiltering: {
    title: "Draggable Filtering",
    subTitle: `Try dragging the object with the<code>.list-light-* </code> backdrop. That item is filtered out by the filter option, so it is not possible to accomplish that.`,
  },
  RandomSortable: {
    title: "Draggable Filtering",
    subTitle: `Use<code> sortable-grids</code> id, you can drag and drop the grid.`,
  },
};

export const InitialData: NestedItem[] = [
  {
    id: "1",
    content: "Item 1.1",
    children: [
      { id: "2", content: "Item 2.1" },
      {
        id: "3",
        content: "Item 2.2",
        children: [
          { id: "4", content: "Item 3.1" },
          { id: "5", content: "Item 3.2" },
          { id: "6", content: "Item 3.3" },
        ],
      },
      { id: "7", content: "Item 2.3" },
    ],
  },
  { id: "8", content: "Item 1.2" },
  {
    id: "9",
    content: "Item 1.3",
    children: [
      { id: "10", content: "Item 2.1" },
      { id: "11", content: "Item 2.2" },
      { id: "12", content: "Item 2.3" },
    ],
  },
  { id: "13", content: "Item 1.4" },
];

export const SwapData = [
  {
    id: "1",
    content: "Assets",
    image: "tree/s1.png",
    children: [
      {
        id: "1-1",
        content: "images",
        image: "tree/picture.png",
        children: [
          {
            id: "1-1-1",
            content: "social.png",
            image: "tree/social.png",
          },
        ],
      },
    ],
  },
  {
    id: "2",
    content: "JS",
    image: "tree/js.png",
    children: [
      {
        id: "2-1",
        content: "chart",
        image: "tree/chart.png",
        children: [
          {
            id: "2-1-1",
            content: "apex-chart",
            image: "tree/chart1.png",
            children: [
              {
                id: "2-1-1-1",
                content: "apex-chart.js",
                image: "tree/chart1.png",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "3",
    content: "CSS",
    image: "tree/css.png",
    children: [
      {
        id: "3-1",
        content: "vendors",
        image: "tree/slick.png",
        children: [
          {
            id: "3-1-1",
            content: "emoji",
            image: "tree/emoji.png",
          },
          {
            id: "3-1-2",
            content: "slick",
            image: "tree/slick.png",
          },
        ],
      },
    ],
  },
  {
    id: "4",
    content: "Audio",
    image: "tree/volume.png",
  },
];

export const Items1 = ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5"];

export const Items2 = ["Item 6", "Item 7", "Item 8", "Item 9", "Item 10"];

export const DisabledListData = [
  { id: "1", content: "Online course" },
  { id: "2", content: "Crypto" },
  { id: "3", content: "Social" },
  { id: "4", content: "Chart" },
  { id: "5", content: "General" },
];

export const HandlelistItems = ["Home", "Products", "About Us", "Contact Us", "Applications", "Frameworks"];
