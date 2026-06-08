import { SearchTableButton, ZeroConfigurationHeading } from "@/constants";
import { ZeroConfigurationColumn, ZeroConfigurationData } from "@/data/tables/dataTables/ZeroConfiguration";
import { useMemo, useState } from "react";
import DataTable from "react-data-table-component";
import { Card, CardBody, CardHeader, Col, Input, Label } from "reactstrap";

export const ZeroConfigurationTable = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = ZeroConfigurationData.filter(
    (item) => item.name && item.name.toLowerCase().includes(filterText.toLowerCase())
  );
  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div id="basic-1_filter" className="dataTables_filter d-flex align-items-center">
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
          <h5>{ZeroConfigurationHeading}</h5>
          <p className="f-m-light mt-1">
            DataTables has most features enabled by default, so all you need to do to use it with your own tables is to
            call the construction function:<code>$().DataTable();</code>.
          </p>
          <p className="f-m-light mt-1">
            earching, ordering and paging goodness will be immediately added to the table, as shown in this example.
          </p>
        </CardHeader>
        <CardBody>
          <div className="table-responsive recent-table">
            <DataTable
              className="border custom-scrollbar main-custom-table"
              columns={ZeroConfigurationColumn}
              data={filteredItems}
              pagination
              subHeader
              subHeaderComponent={subHeaderComponentMemo}
              highlightOnHover
              striped
              persistTableHead
            />
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
