import { CustomerOrderColumns, CustomerOrderList } from "@/data/Reports";
import { CustomerOrderType } from "@/types/Reports";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { Alignment, IDataTableProps } from "react-data-table-component";
import { Card, CardBody, Col } from "reactstrap";
import CommonSubHeader from "../CommonSubHeader";
const DataTable = dynamic<IDataTableProps<CustomerOrderType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const CustomerOrder = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = CustomerOrderList.filter((item) => {
    return Object.values(item).some(
      (value) => value && value.toString().toLowerCase().includes(filterText.toLowerCase())
    );
  });

  const subHeaderComponent = useMemo(() => {
    return (
      <CommonSubHeader<CustomerOrderType>
        filteredItems={filteredItems}
        setFilterText={setFilterText}
        filterText={filterText}
        columnsName={CustomerOrderColumns}
        filename="CustomerOrder"
      />
    );
  }, [filterText, filteredItems]);

  const DataCustomStyles = {
    headCells: {
      style: {
        backgroundColor: "#F5F6F9",
        color: "#737388",
        fontWeight: "bold",
        fontSize: "14px",
        paddingInline: "5px",
        paddingBlock: "10px",
      },
    },
    cells: {
      style: {
        fontSize: "14px",
        paddingInline: "20px",
        paddingBlock: "12px",
        color: "#757589",
      },
    },
  };

  return (
    <Col xs="12">
      <Card>
        <CardBody className="px-0 pt-0">
          <div className="customer-order-report">
            <p></p>
            <div className="recent-table table-responsive custom-scrollbar">
              <DataTable
                data={filteredItems}
                columns={CustomerOrderColumns}
                customStyles={DataCustomStyles}
                selectableRows
                selectableRowsHighlight
                responsive={true}
                persistTableHead
                pagination
                subHeader
                subHeaderWrap
                subHeaderAlign={Alignment.RIGHT}
                subHeaderComponent={subHeaderComponent}
                className="custom-scrollbar main-custom-table"
              />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default CustomerOrder;
