import { ImagePath, SearchTableButton } from "@/constants";
import { AllProductColumns, AllProductsData } from "@/data/ecommerce/Seller";
import { AllProductsDataType } from "@/types/ecommerceType";
import dynamic from "next/dynamic";
import React, { Fragment, useCallback, useMemo, useState } from "react";
import { Alignment, type IDataTableProps } from "react-data-table-component";
import { Card, CardBody, Col, Input, Label } from "reactstrap";
import Swal from "sweetalert2";
const DataTable = dynamic<IDataTableProps<AllProductsDataType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const AllProducts = () => {
  const [filterText, setFilterText] = useState("");
  const [tableData, setTableData] = useState<AllProductsDataType[]>(AllProductsData);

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
        padding: "12px",
        color: "#75758A",
      },
    },
  };

  return (
    <Col sm="12">
      <Card className="heading-space">
        <h5 className="card-header card-no-border">All Products</h5>
        <CardBody className="px-0 pt-0">
          <div className="list-product seller-order-table all-product">
            <div className="recent-table table-responsive custom-scrollbar">
              <DataTable data={filteredItems} columns={AllProductColumns(handleDelete)} customStyles={DataCustomStyles} paginationPerPage={6} selectableRows selectableRowsHighlight responsive={true} persistTableHead pagination subHeader subHeaderWrap subHeaderAlign={Alignment.RIGHT} subHeaderComponent={subHeaderComponentMemo} className="custom-scrollbar main-custom-table" />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default AllProducts;
