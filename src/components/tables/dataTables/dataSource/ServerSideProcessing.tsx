import { SearchTableButton, ServerSideProcessingHeading } from "@/constants";
import { ServerColumn, ServerData } from "@/data/tables/dataTables/ServerSideData";
import { useMemo, useState } from "react";
import DataTable from "react-data-table-component";
import { Card, CardBody, CardHeader, Col, Input, Label } from "reactstrap";

const ServerSideProcessing = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = ServerData.filter(
    (item) => item.name && item.name.toLowerCase().includes(filterText.toLowerCase())
  );
  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div id="data-source-4_filter" className="dataTables_filter d-flex align-items-center">
        <div className="search-input">

        <Label className="me-1">{SearchTableButton}:</Label>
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
          <h5 className="mb-3">{ServerSideProcessingHeading}</h5>
          <p className="f-m-light mt-1">
            There are many ways to get your data into DataTables, and if you are working with seriously large databases,
            you might want to consider using the server-side options that DataTables provides. With server-side
            processing enabled, all paging, searching, ordering actions that DataTables performs are handed off to a
            server where an SQL engine (or similar) can perform these actions on the large data set (after all, what the
            database engine is designed for!). As such, each draw of the table will result in a new Ajax request being
            made to get the required data.
          </p>
          <p className="f-m-light mt-1">
            Server-side processing is enabled by setting the
            <code className="option" title="DataTables initialisation option">
              serverSide:option
            </code>
            option to <code>true</code> and providing an Ajax data source through the
            <code className="option" title="DataTables initialisation option">
              ajax:option
            </code>
            option.
          </p>
        </CardHeader>
        <CardBody>
          <div className="table-responsive recent-table">
            <DataTable
              className="border custom-scrollbar main-custom-table"
              data={filteredItems}
              columns={ServerColumn}
              striped
              highlightOnHover
              pagination
              subHeader
              subHeaderComponent={subHeaderComponentMemo}
            />
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ServerSideProcessing;
