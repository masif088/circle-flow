import { ScrollVerticalDynamicHeightTitle, SearchTableButton } from "@/constants";
import {
  ScrollVertical1,
  ScrollVertical2,
  ScrollVerticalColumns,
  ScrollVerticalData,
} from "@/data/tables/dataTables/ScrollVertical";
import { useMemo, useState } from "react";
import DataTable from "react-data-table-component";
import { Card, CardBody, CardHeader, Col, Input, Label } from "reactstrap";

const ScrollVerticalDynamicHeight = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = ScrollVerticalData.filter(
    (item) => item.title && item.title.toLowerCase().includes(filterText.toLowerCase())
  );
  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div id="basic-12_filter" className="dataTables_filter d-flex align-items-center">
        <div className="search-input">

        <Label className="me-2">{SearchTableButton}:</Label>
        <Input
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilterText(e.target.value)}
          type="search"
          value={filterText}
          />
          </div>
      </div>
    );
  }, [filterText]);

  return (
    <Col sm="12">
      <Card>
        <CardHeader className="pb-0 card-no-border">
          <h5>{ScrollVerticalDynamicHeightTitle}</h5>
          <p className="f-m-light mt-1">{ScrollVertical1}</p>
          <p className="f-m-light mt-1">{ScrollVertical2}</p>
        </CardHeader>
        <CardBody>
          <div className="table-responsive user-datatable recent-table">
            <DataTable
              data={filteredItems}
              columns={ScrollVerticalColumns}
              striped
              fixedHeader
              fixedHeaderScrollHeight="40vh"
              className="border display dataTable custom-scrollbar main-custom-table"
              subHeader
              subHeaderComponent={subHeaderComponentMemo}
            />
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ScrollVerticalDynamicHeight;
