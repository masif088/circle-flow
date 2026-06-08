import { ProductsColumns, ProductsList } from "@/data/Reports";
import { ProductsListType } from "@/types/Reports";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { Alignment, IDataTableProps } from "react-data-table-component";
import { Card, CardBody, Col } from "reactstrap";
import CommonSubHeader from "../CommonSubHeader";
const DataTable = dynamic<IDataTableProps<ProductsListType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const Products = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = ProductsList.filter((item) => {
    return Object.values(item).some(
      (value) => value && value.toString().toLowerCase().includes(filterText.toLowerCase())
    );
  });

  const subHeaderComponent = useMemo(() => {
    return (
      <CommonSubHeader<ProductsListType>
        filteredItems={filteredItems}
        setFilterText={setFilterText}
        filterText={filterText}
        columnsName={ProductsColumns}
        filename="Products"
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
        paddingBlock: "10px",
        color: "#757589",
      },
    },
  };

  return (
    <Col sm="12">
      <Card>
        <CardBody className="px-0 pt-0">
          <div className="manage-review">
            <p></p>
            <div className="recent-table table-responsive custom-scrollbar">
              <DataTable
                data={filteredItems}
                columns={ProductsColumns}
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

export default Products;
