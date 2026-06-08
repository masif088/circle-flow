import { SearchTableButton, StockResultTitle } from "@/constants";
import { StockResultColumn, StockResultData, StockResultList } from "@/data/tables/dataTables/StockResultData";
import { useMemo, useState } from "react";
import DataTable from "react-data-table-component";
import { Card, CardBody, CardHeader, Col, Input, Label } from "reactstrap";

const StockResult = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = StockResultData.filter(
    (item) => item.name && item.name.toLowerCase().includes(filterText.toLowerCase())
  );
  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div id="stock_filter" className="dataTables_filter d-flex align-items-center">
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
          <h5>{StockResultTitle}</h5>
          {StockResultList.map((item, index) => (
            <p dangerouslySetInnerHTML={{ __html: item }} key={index} className="f-m-light mt-1" />
          ))}
        </CardHeader>
        <CardBody>
          <div className="table-responsive recent-table theme-scrollbar">
            <div id="stock_wrapper" className="dataTables_wrapper">
              <DataTable
                data={filteredItems}
                columns={StockResultColumn}
                persistTableHead
                striped
                fixedHeader
                fixedHeaderScrollHeight="50vh"
                className="border custom-scrollbar display dataTable main-custom-table"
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

export default StockResult;
