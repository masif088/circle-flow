import { SearchTableButton } from "@/constants";
import { StateSavingColumns, StateSavingDataList } from "@/data/tables/dataTables/StateSavingData";
import { useMemo, useState } from "react";
import DataTable from "react-data-table-component";
import { Card, CardBody, Col, Input, Label } from "reactstrap";
import { StateSavingCardHeader } from "./StateSavingCardHeader";

const StateSaving = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = StateSavingDataList.filter(
    (item) => item.name && item.name.toLowerCase().includes(filterText.toLowerCase())
  );
  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div id="basic-9_filter" className="dataTables_filter d-flex align-items-center">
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
        <StateSavingCardHeader />
        <CardBody>
          <div className="table-responsive recent-table">
            <DataTable
              className="border custom-scrollbar main-custom-table"
              data={filteredItems}
              columns={StateSavingColumns}
              striped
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

export default StateSaving;
