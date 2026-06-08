import { SearchTableButton } from "@/constants";
import { OrderHistoryColumns, OrderHistoryData } from "@/data/ecommerce/Order";
import { OrderHistoryItem } from "@/types/ecommerceType";
import dynamic from "next/dynamic";
import React, { Fragment, useCallback, useMemo, useState } from "react";
import { Alignment, type IDataTableProps } from "react-data-table-component";
import { Card, CardBody, Col, Container, Input, Label, Row } from "reactstrap";
const DataTable = dynamic<IDataTableProps<OrderHistoryItem>>(() => import("react-data-table-component"), {
  ssr: false,
});

const OrderHistory = () => {
  const [filterText, setFilterText] = useState("");
  const [tableData, setTableData] = useState<OrderHistoryItem[]>(OrderHistoryData);

  const handleDelete = useCallback((apiKeyToDelete: string) => {
    setTableData((prevData) => prevData.filter((item) => item.orderNumber !== apiKeyToDelete));
  }, []);

  const filteredItems = tableData.filter((item) => {
    return Object.values(item).some(
      (value) => value && value.toString().toLowerCase().includes(filterText.toLowerCase())
    );
  });
  const subHeaderComponentMemo = useMemo(() => {
    return (
      <Fragment>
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
      </Fragment>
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
        padding: "11px",
        color: "#757589",
      },
    },
  };

  return (
    <Container fluid className="api-manage">
      <Row>
        <Col sm="12">
          <Card>
            <CardBody className="px-0 pt-0">
              <div className="api-management order-history">
                <div className="recent-table table-responsive custom-scrollbar">
                  <DataTable
                    data={filteredItems}
                    columns={OrderHistoryColumns(handleDelete)}
                    customStyles={DataCustomStyles}
                    selectableRows
                    selectableRowsHighlight
                    responsive={true}
                    persistTableHead
                    pagination
                    subHeader
                    subHeaderWrap
                    subHeaderAlign={Alignment.RIGHT}
                    subHeaderComponent={subHeaderComponentMemo}
                    className="custom-scrollbar main-custom-table"
                  />
                </div>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default OrderHistory;
