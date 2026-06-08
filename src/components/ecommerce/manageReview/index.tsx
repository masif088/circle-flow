import CopyTableData from "@/components/subscribedUser/CopyTableData";
import ExportCSV from "@/components/subscribedUser/ExportCSV";
import ExportExcel from "@/components/subscribedUser/ExportExcel";
import ExportPDF from "@/components/subscribedUser/ExportPDF";
import PrintTable from "@/components/subscribedUser/PrintTable";
import { ImagePath, SearchTableButton } from "@/constants";
import { ManageReviewColumns, ManageReviewData } from "@/data/ecommerce/ManageReview";
import { ManageReviewType } from "@/types/ecommerceType";
import dynamic from "next/dynamic";
import React, { useCallback, useMemo, useState } from "react";
import { Alignment, IDataTableProps } from "react-data-table-component";
import { ButtonGroup, Card, CardBody, Col, Input, Label } from "reactstrap";
import Swal from "sweetalert2";
import ExpandedRowContent from "./ExpandedRowContent";
import Filter from "./Filter";
const DataTable = dynamic<IDataTableProps<ManageReviewType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const ManageReview = () => {
  const [filterText, setFilterText] = useState("");
  const [tableData, setTableData] = useState<ManageReviewType[]>(ManageReviewData);
  const [ratingFilter, setRatingFilter] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("");

  const filteredItems = tableData.filter((item) => {
    const matchesText = Object.values(item).some(
      (value) => value && value.toString().toLowerCase().includes(filterText.toLowerCase())
    );
    const matchesRating = ratingFilter === "" || item.rating.toString() === ratingFilter;
    const matchesStatus = statusFilter === "" || item.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesText && matchesRating && matchesStatus;
  });

  const handleDelete = useCallback((apiKeyToDelete: number) => {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you really want to delete the review?",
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

  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div className="d-flex justify-content-between align-items-center w-100 flex-wrap">
        <div className="mb-2 d-flex header-top flex-wrap gap-3">
          <div className="dataTables_filter d-flex align-items-center">
            <div className="search-input">
              <Label className="me-2">{SearchTableButton}:</Label>
              <Input onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilterText(e.target.value)} type="search" placeholder="Search here.." value={filterText} />
            </div>
          </div>
          <div className="dt-layout-cell dt-start ms-3">
            <ButtonGroup className="dt-buttons">
              <CopyTableData data={filteredItems} columns={ManageReviewColumns(handleDelete)} />
              <ExportCSV data={filteredItems} columns={ManageReviewColumns(handleDelete)} filename="ManageReview" />
              <ExportExcel data={filteredItems} columns={ManageReviewColumns(handleDelete)} filename="ManageReview" />
              <ExportPDF data={filteredItems} columns={ManageReviewColumns(handleDelete)} filename="ManageReview" />
              <PrintTable data={filteredItems} columns={ManageReviewColumns(handleDelete)} name="ManageReview" />
            </ButtonGroup>
          </div>
        </div>
        <Filter ratingFilter={ratingFilter} statusFilter={statusFilter} setRatingFilter={setRatingFilter} setStatusFilter={setStatusFilter} />
      </div>
    );
  }, [filterText, filteredItems, handleDelete, ratingFilter, statusFilter]);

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
        paddingInline: "5px",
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
                columns={ManageReviewColumns(handleDelete)}
                customStyles={DataCustomStyles}
                expandableRows
                expandableRowsComponent={ExpandedRowContent}
                selectableRows
                selectableRowsHighlight
                responsive={true}
                persistTableHead
                pagination
                subHeader
                subHeaderWrap
                subHeaderAlign={Alignment.LEFT}
                subHeaderComponent={subHeaderComponentMemo}
                className="custom-scrollbar main-custom-table"
              />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ManageReview;
