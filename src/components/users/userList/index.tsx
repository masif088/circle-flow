import "@/lib/firebase";
import { ImagePath, SearchTableButton } from "@/constants";
import { UsersLIstColumns } from "@/data/Users";
import { UserListType } from "@/types/users";
import dynamic from "next/dynamic";
import React, { Fragment, useCallback, useEffect, useMemo, useState } from "react";
import { Alignment, type IDataTableProps } from "react-data-table-component";
import { Button, Card, CardBody, CardHeader, Col, Input, Label, Nav, NavItem, NavLink } from "reactstrap";
import Swal from "sweetalert2";
import { listUsers, deleteUser, listDeletedUsers, restoreUser } from "@dataconnect/generated";
import { toast } from "react-toastify";

const DataTable = dynamic<IDataTableProps<UserListType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const UserList = () => {
  const [filterText, setFilterText] = useState("");
  const [tableData, setTableData] = useState<UserListType[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"active" | "deleted">("active");

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res =
        activeTab === "active"
          ? await listUsers({ fetchPolicy: "SERVER_ONLY" })
          : await listDeletedUsers({ fetchPolicy: "SERVER_ONLY" });
      if (res.data?.users) {
        const mappedUsers: UserListType[] = res.data.users.map((u) => ({
          id: u.id,
          name: u.name || u.username || "User",
          email: u.email || "",
          role: u.role || "Consumer",
          creationDate: u.creationDate ? new Date(u.creationDate).toLocaleString() : "N/A",
          status: (u.status as any) || "Active",
        }));
        setTableData(mappedUsers);
      } else {
        setTableData([]);
      }
    } catch (err) {
      console.error("Error fetching users:", err);
      toast.error("Failed to load user list");
    } finally {
      setLoading(false);
    }
  }, [activeTab]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleDelete = useCallback((idToDelete: string | number) => {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you really want to delete this User?",
      imageUrl: `${ImagePath}/gif/trash.gif`,
      showCancelButton: true,
      confirmButtonColor: "#6f42c1",
      cancelButtonColor: "rgb(252, 68, 56)",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteUser({ id: String(idToDelete) });
          toast.success("User deleted successfully");
          fetchUsers();
        } catch (err) {
          console.error("Error deleting user:", err);
          toast.error("Failed to delete user");
        }
      }
    });
  }, [fetchUsers]);

  const handleRestore = useCallback((idToRestore: string | number) => {
    Swal.fire({
      title: "Restore User?",
      text: "Do you want to restore this User to active status?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#6f42c1",
      cancelButtonColor: "rgb(252, 68, 56)",
      confirmButtonText: "Yes, restore!",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await restoreUser({ id: String(idToRestore) });
          toast.success("User restored successfully");
          fetchUsers();
        } catch (err) {
          console.error("Error restoring user:", err);
          toast.error("Failed to restore user");
        }
      }
    });
  }, [fetchUsers]);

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
        {activeTab === "active" && (
          <CardHeader className="card-no-border text-end">
            <div className="card-header-right-icon">
              <Button color="primary" className="f-w-500" href="add_user">
                <i className="fa fa-plus pe-2"></i>Add User
              </Button>
            </div>
          </CardHeader>
        )}
      </Fragment>
    );
  }, [filterText, activeTab]);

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
    <Col sm="12">
      <Card>
        <CardHeader className="d-flex justify-content-between align-items-center pb-2">
          <Nav tabs className="border-tab nav-primary mb-0" style={{ borderBottom: "none" }}>
            <NavItem>
              <NavLink
                className={activeTab === "active" ? "active" : ""}
                onClick={() => setActiveTab("active")}
                style={{ cursor: "pointer" }}
              >
                <i className="fa fa-users me-2"></i>Active Users
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink
                className={activeTab === "deleted" ? "active" : ""}
                onClick={() => setActiveTab("deleted")}
                style={{ cursor: "pointer" }}
              >
                <i className="fa fa-trash me-2"></i>Deleted Users
              </NavLink>
            </NavItem>
          </Nav>
        </CardHeader>
        <CardBody className="px-0 pt-0">
          <div className="list-product user-list-table">
            <div className="table-responsive recent-table custom-scrollbar">
              <DataTable
                data={filteredItems}
                columns={UsersLIstColumns(handleDelete, handleRestore, activeTab === "deleted")}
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
                progressPending={loading}
              />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default UserList;
