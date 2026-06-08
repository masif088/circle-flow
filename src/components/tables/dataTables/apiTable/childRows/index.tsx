import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { ChildrenRowsTitle, SearchTableButton } from "@/constants";
import { ChildRowColumn, ChildRowData } from "@/data/tables/dataTables/ChildRowsData";
import { ZeroConfigurationData } from "@/data/tables/dataTables/ZeroConfiguration";
import { useMemo, useState } from "react";
import DataTable from "react-data-table-component";
import { Card, CardBody, Col, Input, Label } from "reactstrap";
import CustomExpandableComponent from "./CustomExpandableComponent";

const ChildRows = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = ZeroConfigurationData.filter(
    (item) => item.office && item.office.toLowerCase().includes(filterText.toLowerCase())
  );

  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div id="API-chield-row_filter" className="dataTables_filter d-flex align-items-center">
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
        <CommonCardHeader title={ChildrenRowsTitle} span={ChildRowData} />
        <CardBody>
          <div className="table-responsive recent-table">
            <div id="API-chield-row">
              <DataTable
                className="display border custom-scrollbar main-custom-table"
                data={filteredItems}
                columns={ChildRowColumn}
                pagination
                expandableRows
                expandableRowsComponent={CustomExpandableComponent}
                striped
                highlightOnHover
                subHeader
                subHeaderComponent={subHeaderComponentMemo}
              />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ChildRows;
