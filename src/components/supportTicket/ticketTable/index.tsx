import { SearchTableButton } from "@/constants";
import { TicketTableColumns, TicketTableData } from "@/data/SupportTicket";
import { TicketTableItems } from "@/types/supportTicket";
import React, { useMemo, useState } from "react";
import DataTable from "react-data-table-component";
import { Input, Label } from "reactstrap";

const TicketTable = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems: TicketTableItems[] = TicketTableData.filter((item: TicketTableItems) => {
    return Object.values(item).some(
      (value) => value && value.toString().toLowerCase().includes(filterText.toLowerCase())
    );
  });

  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div className="dataTables_filter d-flex align-items-center">
        <div className="search-input">
          
        <Label className="me-2">{SearchTableButton}:</Label>
        <Input
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilterText(e.target.value)}
          type="search"
          placeholder="Search"
          value={filterText}
          />
          </div>
      </div>
    );
  }, [filterText]);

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
        fontSize: "14px",
      },
    },
  };

  return (
    <div className="table-responsive recent-table overflow-hidden">
      <DataTable className="custom-scrollbar main-custom-table" data={filteredItems} customStyles={DataCustomStyles} columns={TicketTableColumns} persistTableHead pagination striped highlightOnHover subHeader subHeaderWrap subHeaderComponent={subHeaderComponentMemo} />
    </div>
  );
};
export default TicketTable;
