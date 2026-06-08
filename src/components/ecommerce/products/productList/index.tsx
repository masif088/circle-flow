import React, { Fragment, useCallback, useMemo, useState } from "react";
import { Card, CardBody, Col, Container, Input, Label, Row } from "reactstrap";
import { ImagePath, SearchTableButton } from "@/constants";
import { Alignment, type IDataTableProps } from "react-data-table-component";
import dynamic from "next/dynamic";
import Swal from "sweetalert2";
import { ProductListTableData, ProductListTableDataColumn } from "@/data/ecommerce/Products";
import { ProductListTableDataColumnType } from "@/types/products";
const DataTable = dynamic<IDataTableProps<ProductListTableDataColumnType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const ProductList = () => {
  const [filterText, setFilterText] = useState("");
  const [tableData, setTableData] = useState<ProductListTableDataColumnType[]>(ProductListTableData);

  const handleDelete = useCallback((apiKeyToDelete: number) => {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you really want to delete the product?",
      imageUrl: `${ImagePath}/gif/trash.gif`,
      showCancelButton: true,
      confirmButtonColor: "#6f42c1",
      cancelButtonColor: "rgb(252, 68, 56)",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        setTableData((prevData) => prevData.filter((item) => item.id !== apiKeyToDelete));
      }
    });
  }, []);

  const filteredItems = tableData.filter((item) => {
    return Object.values(item).some(
      (value) => value && value.toString().toLowerCase().includes(filterText.toLowerCase())
    );
  });

  const subHeaderComponentMemo = useMemo(() => {
    return (
      <Fragment>
        <div className="dataTables_filter d-flex align-items-center me-2">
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
        <div className="card-header-right-icon">
          <a className="btn btn-primary f-w-500" href="add_products">
            <i className="fa fa-plus pe-2"></i>Add Products
          </a>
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
              <div className="api-management">
                <div className="recent-table table-responsive custom-scrollbar">
                  <p></p>
                  <DataTable
                    data={filteredItems}
                    columns={ProductListTableDataColumn(handleDelete)}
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

export default ProductList;
