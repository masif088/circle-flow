import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { AjaxSourcedDataHeading, SearchTableButton } from "@/constants";
import { AjaxSourceColumn, AjaxSourceData, AjaxSourceDataList } from "@/data/tables/dataTables/DataSourceData";
import { useMemo, useState } from "react";
import DataTable from "react-data-table-component";
import { Card, CardBody, Col, Input, Label } from "reactstrap";

const AjaxSourcedData = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = AjaxSourceDataList.filter(
    (item) => item.name && item.name.toLowerCase().includes(filterText.toLowerCase())
  );
  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div id="data-source-2_filter" className="dataTables_filter d-flex align-items-center">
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
        <CommonCardHeader title={AjaxSourcedDataHeading} span={AjaxSourceData} headClass="pb-0 card-no-border" />
        <CardBody>
          <div className="table-responsive recent-table">
            <DataTable
              data={filteredItems}
              columns={AjaxSourceColumn}
              striped
              highlightOnHover
              pagination
              className="border custom-scrollbar display main-custom-table"
              subHeader
              subHeaderComponent={subHeaderComponentMemo}
            />
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default AjaxSourcedData;
