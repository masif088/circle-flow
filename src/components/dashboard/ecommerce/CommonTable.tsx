import { RecentOrdersColumns } from "@/data/dashboard/ECommerce";
import { EComRecentOrderType } from "@/types/dashboard";
import dynamic from "next/dynamic";
import { IDataTableProps } from "react-data-table-component";
const DataTable = dynamic<IDataTableProps<EComRecentOrderType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const CommonTable = ({ data }: { data: EComRecentOrderType[] }) => {
  const DataCustomStyles = {
    headCells: {
      style: {
        backgroundColor: "#F5F6F9",
        color: "#737388",
        fontWeight: "bold",
        fontSize: "14px",
      },
    },
    cells: {
      style: {
        paddingInline: "0px",
        paddingBlock: "12px",
        fontSize: "14px",
      },
    },
  };
  return (
    <div className="recent-table table-responsive custom-scrollbar recent-items">
      <DataTable
        data={data}
        columns={RecentOrdersColumns}
        customStyles={DataCustomStyles}
        responsive={true}
        persistTableHead
        paginationComponentOptions={{
          noRowsPerPage: true,
        }}
        paginationPerPage={4}
        className="custom-scrollbar main-custom-table"
      />
    </div>
  );
};

export default CommonTable;
