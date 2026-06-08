import { ImagePath, SearchTableButton } from "@/constants";
import { ApiData, getApiColumns } from "@/data/ManageApi";
import { ManageApiTableDataColumnType } from "@/types/manageApi";
import dynamic from "next/dynamic";
import React, { Fragment, useCallback, useMemo, useState } from "react";
import { Alignment, type IDataTableProps } from "react-data-table-component";
import { Button, Card, CardBody, CardHeader, Col, Container, Input, Label, Row } from "reactstrap";
import Swal from "sweetalert2";
import AddApiModal from "./AddApiModal";
const DataTable = dynamic<IDataTableProps<ManageApiTableDataColumnType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const ManageApi = () => {
  const [filterText, setFilterText] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tableData, setTableData] = useState<ManageApiTableDataColumnType[]>(ApiData);

  const toggleModal = useCallback(() => {
    setIsModalOpen((prev) => !prev);
  }, []);

  const handleDelete = useCallback((apiKeyToDelete: string) => {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you really want to delete the API Key?",
      imageUrl: `${ImagePath}/gif/trash.gif`,
      showCancelButton: true,
      confirmButtonColor: "#6f42c1",
      cancelButtonColor: "rgb(252, 68, 56)",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        setTableData((prevData) => prevData.filter((item) => item.apiKey !== apiKeyToDelete));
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
        <CardHeader className="card-no-border text-end">
          <div className="card-header-right-icon">
            <Button color="primary" className="f-w-500" onClick={toggleModal}>
              <i className="fa fa-plus pe-2"></i>Add
            </Button>
          </div>
        </CardHeader>
      </Fragment>
    );
  }, [filterText, toggleModal]);

  const DataCustomStyles = {
    headCells: {
      style: {
        backgroundColor: "#F5F6F9",
        color: "#737388",
        fontWeight: "bold",
        fontSize: "14px",
      },
    },
  };

  return (
    <Container fluid className="api-manage manage-api">
      <Row>
        <Col sm="12">
          <Card>
            <CardBody className="px-0 pt-0">
              <div className="api-management">
                <div className="recent-table table-responsive custom-scrollbar">
                  <DataTable
                    data={filteredItems}
                    columns={getApiColumns(handleDelete)}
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
      <AddApiModal isOpen={isModalOpen} toggle={toggleModal} />
    </Container>
  );
};

export default ManageApi;
