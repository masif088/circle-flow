import { ImagePath, SearchTableButton } from "@/constants";
import { RolesPermissionColumns, RolesPermissionList } from "@/data/Users";
import { RolesPermissionType } from "@/types/users";
import dynamic from "next/dynamic";
import React, { Fragment, useCallback, useMemo, useState } from "react";
import { Alignment, type IDataTableProps } from "react-data-table-component";
import { Button, Card, CardBody, CardHeader, Col, Input, Label, Row } from "reactstrap";
import Swal from "sweetalert2";
import AddRolesPermission from "./AddRolesPermission";
const DataTable = dynamic<IDataTableProps<RolesPermissionType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const RolesPermission = () => {
  const [filterText, setFilterText] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tableData, setTableData] = useState<RolesPermissionType[]>(RolesPermissionList);

  const toggleModal = useCallback(() => {
    setIsModalOpen((prev) => !prev);
  }, []);

  const handleDelete = useCallback((apiKeyToDelete: number) => {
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
        <CardHeader className="card-no-border text-end">
          <div className="card-header-right-icon">
            <Button color="primary" className="f-w-500" onClick={toggleModal}>
              <i className="fa fa-plus pe-2"></i>Add Permission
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
    cells: {
      style: {
        fontSize: "14px",
        padding: "11px",
        color: "#757589",
      },
    },
  };

  return (
    <Row>
      <Col xs="12">
        <Card>
          <CardBody className="px-0 pt-0">
            <div className="list-product permission-table">
              <div className="table-responsive recent-table custom-scrollbar">
                <DataTable
                  data={filteredItems}
                  columns={RolesPermissionColumns(handleDelete)}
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
      <AddRolesPermission isOpen={isModalOpen} toggle={toggleModal} />
    </Row>
  );
};

export default RolesPermission;
