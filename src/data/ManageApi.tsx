import { ApiStatusType, ManageApiTableDataColumnType } from "@/types/manageApi";
import SvgIcon from "@/utils/SvgIcon";
import { TableColumn } from "react-data-table-component";
import { toast } from "react-toastify";
import { Badge } from "reactstrap";

export const ApiData = [
  {
    apiName: "International Flight Tracking API",
    apiKey: "9b78c5a1-f4e9-4b3d-a8ef-13b9e6ad48a2",
    status: "Active",
  },
  {
    apiName: "Comprehensive StockMarket Data API",
    apiKey: "e5f8d9a1-3b7c-4d6a-a8e4-9c2d1b3e8f4a",
    status: "Inactive",
  },
  {
    apiName: "Detailed Movie Information Ratings API",
    apiKey: "d8e1b7a4-0c6d-4b3f-9a8e-3b9d2e7f1c5a",
    status: "Active",
  },
  {
    apiName: "GeoLocation Mapping API",
    apiKey: "a3f9e8b1-4c6d-4d2f-8b1e-9a4d6e8f3b0a",
    status: "Inactive",
  },
  {
    apiName: "Weather Forecasting Monitoring API",
    apiKey: "a4f1b0a9-cfd6-4f5b-ae31-3e8a1b6e5d22",
    status: "Inactive",
  },
  {
    apiName: "Cryptocurrency Price Tracking API",
    apiKey: "d9b1f4e8-3a6d-4c2f-8e7b-1d5c9e3b2f4a",
    status: "Active",
  },
  {
    apiName: "Book Search Information API",
    apiKey: "e9f1d8b4-9a6c-4f7d-8e2b-3a1d7c9b5f8e",
    status: "Active",
  },
  {
    apiName: "Music Streaming Metadata API",
    apiKey: "f7b8c3e1-0d6a-4c9b-8e1f-9b4d2a3f7c5e",
    status: "Active",
  },
  {
    apiName: "Seismic Data on Earthquake Activity API",
    apiKey: "d3e7a8b9-5c1d-4f2b-9e3a-1b6f9d4e8c2a",
    status: "Active",
  },
  {
    apiName: "Route Optimization for Traffic Conditions API",
    apiKey: "e4a9f1b3-2c8d-4d6e-8b7a-3c1f5e9b4d7a",
    status: "Active",
  },
  {
    apiName: "Global Property Listings / Appraisal Services API",
    apiKey: "c7f8a1d9-5b2d-4c3e-9a6f-2e4d9b1c7f8a",
    status: "Active",
  },
  {
    apiName: "Comprehensive Reviews of Restaurant Searches API",
    apiKey: "e9b2f1a8-7d3c-4e6b-9a1d-4c8b3f7a2d9e",
    status: "Inactive",
  },
  {
    apiName: "Statistics for Sports Scores API",
    apiKey: "a2e9b1d7-9c6d-4f3b-8e1a-6f4d3b7e2c5a",
    status: "Active",
  },
  {
    apiName: "Booking and Planning Travel Itineraries API",
    apiKey: "b3f1c8a2-0d7e-4c2b-9a6f-1d8b9e3f5c7a",
    status: "Active",
  },
  {
    apiName: "Image Identification and Processing API",
    apiKey: "c4a9e7b1-1d6c-4f3e-9b8a-2e7d1c5b8f3a",
    status: "Inactive",
  },
  {
    apiName: "Voice Synthesis using Voice Recognition API",
    apiKey: "d5c3b8f1-2e7a-4d6b-8a9c-3f4e9d1a5c7e",
    status: "Inactive",
  },
  {
    apiName: "Virtual Reality Integration API",
    apiKey: "e6b9a1c4-3d8e-4f2b-9c7a-1d9f3e5b7c6a",
    status: "Inactive",
  },
  {
    apiName: "Alert System for Natural Disasters API",
    apiKey: "b8f1e4c7-6d9b-4f3a-8e1d-2c5a9d3e7b4a",
    status: "Inactive",
  },
  {
    apiName: "Global Financial Market Analytics API",
    apiKey: "c9a1b7e2-5d4f-4b8c-9e3a-1f7d2c6b5e4a",
    status: "Active",
  },
  {
    apiName: "Energy Use Efficiency Tracking API",
    apiKey: "d7c1f8e5-2b9a-4d3f-8e1d-6a9f3c2b4e5d",
    status: "Active",
  },
];

const ApiTableAction: React.FC<{ onDelete: () => void }> = ({ onDelete }) => {
  return (
    <div className="common-align gap-2 justify-content-start">
      <SvgIcon iconId="edit-content" />
      <SvgIcon iconId="trash1" onClick={onDelete} style={{ cursor: "pointer" }} />
    </div>
  );
};

const ApiKey: React.FC<ApiStatusType> = ({ name }) => {
   const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(name || '');
      toast.success("API key copied successfully!");
    } catch  {
      toast.error("Failed to copy API key");
    }
  }
  return (
    <div className="common-f-start">
      <span className="copied-api">{name}</span>
      <div onClick={handleCopy} className="square-l-white bg-light ms-3 p-2">
        <i className="fa fa-copy copy-btn text-secondary"></i>
      </div>
    </div>
  );
};

const ApiStatus: React.FC<ApiStatusType> = ({ name }) => {
  return (
    <h5>
      <Badge color="" size="lg" className={`badge-${name === "Active" ? "light-success" : "light-danger"}`}>
        {name}
      </Badge>
    </h5>
  );
};

export const getApiColumns = (handleDelete: (id: string) => void): TableColumn<ManageApiTableDataColumnType>[] => [
  {
    name: "API Name",
    selector: (row: ManageApiTableDataColumnType) => `${row.apiName}`,
    sortable: true,
    grow: 3,
    wrap: true,
  },
  {
    name: "API Key",
    selector: (row: ManageApiTableDataColumnType) => `${row.apiKey}`,
    cell: (row: ManageApiTableDataColumnType) => <ApiKey name={row.apiKey} />,
    sortable: true,
    grow: 3,
    wrap: true,
  },
  {
    name: "Status",
    selector: (row: ManageApiTableDataColumnType) => `${row.status}`,
    cell: (row: ManageApiTableDataColumnType) => <ApiStatus name={row.status} />,
    sortable: true,
    grow: 1,
    wrap: true,
  },
  {
    name: "Action",
    cell: (row: ManageApiTableDataColumnType) => <ApiTableAction onDelete={() => handleDelete(row.apiKey)} />,
    grow: 1,
    wrap: true,
  },
];
