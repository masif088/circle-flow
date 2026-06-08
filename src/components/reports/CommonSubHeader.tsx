import { SearchTableButton } from "@/constants";
import React from "react";
import { TableColumn } from "react-data-table-component";
import { ButtonGroup, Input, Label, Row } from "reactstrap";
import CopyTableData from "../subscribedUser/CopyTableData";
import ExportCSV from "../subscribedUser/ExportCSV";
import ExportExcel from "../subscribedUser/ExportExcel";
import ExportPDF from "../subscribedUser/ExportPDF";
import PrintTable from "../subscribedUser/PrintTable";
import SelectDates from "./SelectDates";

export type CommonSubHeaderProps<TData> = {
  filteredItems: TData[];
  setFilterText: (value: string) => void;
  filterText: string;
  columnsName: TableColumn<TData>[];
  filename: string;
};

const CommonSubHeader = <TData,>({
  filteredItems,
  setFilterText,
  filterText,
  columnsName,
  filename,
}: CommonSubHeaderProps<TData>) => {
  return (
    <div className="d-flex justify-content-between align-content-center w-100 flex-wrap gap-4">
      <div className="top-body p-0">
        <Row className="common-f-start g-sm-3 g-2">
          <div className="col-auto">
            <Label>Select Dates</Label>
          </div>
          <div className="col-auto">
            <div className="range-dropdown" id="reportrange">
              <SelectDates />
            </div>
          </div>
        </Row>
      </div>
      <div className="mb-2 d-flex  flex-wrap gap-3">
        <div className="dataTables_filter d-flex align-items-center">
          <div className="search-input">

          <Label className="me-2">{SearchTableButton}:</Label>
          <Input
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilterText(e.target.value)}
            type="search"
            placeholder="Search here.."
            value={filterText}
            />
            </div>
        </div>
        <div className="dt-layout-cell dt-start ms-3">
          <ButtonGroup className="dt-buttons">
            <CopyTableData data={filteredItems} columns={columnsName} />
            <ExportCSV data={filteredItems} columns={columnsName} filename={filename} />
            <ExportExcel data={filteredItems} columns={columnsName} filename={filename} />
            <ExportPDF data={filteredItems} columns={columnsName} filename={filename} />
            <PrintTable data={filteredItems} columns={columnsName} name={filename} />
          </ButtonGroup>
        </div>
      </div>
    </div>
  );
};

export default CommonSubHeader;
