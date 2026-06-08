import { SubscribedUser, SubscribedUserTableDataColumnType, SubscribedUserType } from "@/types/subscribedUser";
import { useState } from "react";
import { TableColumn } from "react-data-table-component";
import { Badge, Tooltip } from "reactstrap";

export const SubscribedUserData: SubscribedUser[] = [
  {
    id: 1,
    emailID: "keegan@gmail.com",
    subscriptionDate: "02 Feb 2024 03:21:45 AM",
    status: "Subscribe",
  },
  {
    id: 2,
    emailID: "creed@gmail.com",
    subscriptionDate: "11 Mar 2024 02:23:12 PM",
    status: "Unsubscribe",
  },
  {
    id: 3,
    emailID: "kelly@gmail.com",
    subscriptionDate: "08 Apr 2024 05:25:30 PM",
    status: "Subscribe",
  },
  {
    id: 4,
    emailID: "zyaire@gmail.com",
    subscriptionDate: "24 Jan 2023 02:05:02 PM",
    status: "Subscribe",
  },
  {
    id: 5,
    emailID: "elyse@gmail.com",
    subscriptionDate: "18 Dec 2024 08:12:26 AM",
    status: "Unsubscribe",
  },
  {
    id: 6,
    emailID: "bianca@gmail.com",
    subscriptionDate: "28 Jan 2024 12:04:19 PM",
    status: "Unsubscribe",
  },
  {
    id: 7,
    emailID: "delilah@gmail.com",
    subscriptionDate: "22 Nov 2024 03:22:20 AM",
    status: "Subscribe",
  },
  {
    id: 8,
    emailID: "damir@gmail.com",
    subscriptionDate: "25 Jan 2024 08:12:18 PM",
    status: "Unsubscribe",
  },
  {
    id: 9,
    emailID: "ruby@gmail.com",
    subscriptionDate: "18 Dec 2024 12:23:20 PM",
    status: "Subscribe",
  },
  {
    id: 10,
    emailID: "olivia@gmail.com",
    subscriptionDate: "22 Mar 2024 07:12:30 AM",
    status: "Subscribe",
  },
  {
    id: 11,
    emailID: "casey@gmail.com",
    subscriptionDate: "09 Aug 2022 05:00:00 AM",
    status: "Subscribe",
  },
  {
    id: 12,
    emailID: "heath@gmail.com",
    subscriptionDate: "12 Dec 2021 11:10:00 AM",
    status: "Unsubscribe",
  },
  {
    id: 13,
    emailID: "jason@gmail.com",
    subscriptionDate: "10 Sep 2023 06:13:25 PM",
    status: "Subscribe",
  },
  {
    id: 14,
    emailID: "adley@gmail.com",
    subscriptionDate: "15 Sep 2020 01:30:00 AM",
    status: "Subscribe",
  },
  {
    id: 15,
    emailID: "janelle@gmail.com",
    subscriptionDate: "20 Jan 2021 06:35:00 PM",
    status: "Unsubscribe",
  },
  {
    id: 16,
    emailID: "eliana@gmail.com",
    subscriptionDate: "28 Mar 2024 09:15:23 AM",
    status: "Subscribe",
  },
  {
    id: 17,
    emailID: "westin@gmail.com",
    subscriptionDate: "12 May 2023 11:22:00 PM",
    status: "Unsubscribe",
  },
  {
    id: 18,
    emailID: "adan@gmail.com",
    subscriptionDate: "18 Dec 2024 09:15:59 AM",
    status: "Unsubscribe",
  },
  {
    id: 19,
    emailID: "maria@gmail.com",
    subscriptionDate: "20 Jun 2022 11:10:20 PM",
    status: "Subscribe",
  },
  {
    id: 20,
    emailID: "baylee@gmail.com",
    subscriptionDate: "22 Apr 2024 07:16:28 AM",
    status: "Unsubscribe",
  },
];

const SubscribedUserAction = ({ id }: { id: number }) => {
  const [tooltipOpen, setTooltipOpen] = useState(false);
  const tooltipId = `tooltip-${id}`;

  return (
    <>
      <div className="p-2 text-bg-light text-secondary" id={tooltipId}>
        <i
          className="fa fa-arrows-rotate"
          id={tooltipId}
          onMouseEnter={() => setTooltipOpen(true)}
          onMouseLeave={() => setTooltipOpen(false)}
        />
      </div>
      <Tooltip placement="top" isOpen={tooltipOpen} target={tooltipId} toggle={() => setTooltipOpen(!tooltipOpen)}>
        Change Status
      </Tooltip>
    </>
  );
};

const SubscribedUserStatus: React.FC<SubscribedUserType> = ({ name }) => {
  return (
    <h5>
      <Badge color="" size="lg" className={`badge-${name === "Subscribe" ? "light-success" : "light-danger"}`}>
        {name}
      </Badge>
    </h5>
  );
};

export const Columns: TableColumn<SubscribedUserTableDataColumnType>[] = [
  {
    name: "Email ID",
    selector: (row: SubscribedUserTableDataColumnType) => `${row.emailID}`,
    sortable: true,
    grow: 2,
    wrap: true,
  },
  {
    name: "Subscription Date",
    selector: (row: SubscribedUserTableDataColumnType) => `${row.subscriptionDate}`,
    sortable: true,
    grow: 2,
    wrap: true,
  },
  {
    name: "Status",
    selector: (row: SubscribedUserTableDataColumnType) => `${row.status}`,
    cell: (row: SubscribedUserTableDataColumnType) => <SubscribedUserStatus name={row.status} />,
    sortable: true,
    grow: 1,
    wrap: true,
  },
  {
    name: "Action",
    cell: (row: SubscribedUserTableDataColumnType) => <SubscribedUserAction id={row.id} />,
    grow: 1,
    wrap: true,
  },
];
