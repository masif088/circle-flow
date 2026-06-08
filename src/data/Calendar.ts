import { eventType } from "@/redux/reducers/CalendarSlice";

export const CalenderInitialData = {
  calendarEvents: [
    {
      id: "1001",
      title: "Atlanta Monster",
      start: "2025-09-01",
      resourceEditable: true,
    },
    {
      id: "1002",
      title: "My Favorite Murder",
      start: "2025-09-10",
      resourceEditable: true,
    },
  ],
};

export const Events: eventType[] = [
  {
    id: "1",
    title: "Birthday Party",
    icon: "fa fa-cake-candles",
  },
  {
    id: "2",
    title: "Tour & Picnic",
    icon: "fa fa-plane",
  },
  {
    id: "3",
    title: "Reporting Schedule",
    icon: "fa fa-file",
  },
  {
    id: "4",
    title: "Lunch & Break",
    svgIcon: "lunch-break",
  },
  {
    id: "5",
    title: "Innovation Hackathon",
    icon: "fa fa-flag-checkered",
  },
  {
    id: "6",
    title: "Fitness Bootcamp",
    svgIcon: "fitness",
  },
  {
    id: "7",
    title: "Company Anniversary Celebration",
    svgIcon: "award",
  },
  {
    id: "8",
    title: "Client Presentation",
    svgIcon: "client-presentation",
  },
  {
    id: "9",
    title: "Group Projects",
    icon: "fa fa-users",
  },
];
