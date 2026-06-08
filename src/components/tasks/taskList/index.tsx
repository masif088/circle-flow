import { SearchTableButton } from "@/constants";
import { TasksListColumns } from "@/data/Task";
import { useAppSelector } from "@/redux/hooks";
import { Task } from "@/types/tasks";
import dynamic from "next/dynamic";
import React, { useMemo, useState } from "react";
import { Alignment, type IDataTableProps } from "react-data-table-component";
import { Card, CardBody, Col, Input, Label } from "reactstrap";
const DataTable = dynamic<IDataTableProps<Task>>(() => import("react-data-table-component"), {
  ssr: false,
});

const TaskList = () => {
  const [filterText, setFilterText] = useState("");
  const { taskStatus, taskImportance, tasks } = useAppSelector((state) => state.task);

  const filteredItems = tasks.filter((item) => {
    const matchesText = Object.values(item).some(
      (value) => value && value.toString().toLowerCase().includes(filterText.toLowerCase())
    );
    const matchesRating = taskStatus === "" || item.status?.toString() === taskStatus;
    const matchesStatus = taskImportance === "" || item.importance?.toLowerCase() === taskImportance.toLowerCase();
    return matchesText && matchesRating && matchesStatus;
  });

  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div className="d-flex justify-content-between align-content-center w-100 pt-2 flex-wrap gap-4">
        <h5>Tasks</h5>
        <div className="dataTables_filter d-flex align-items-center">
          <div className="search-input mb-3">

          <Label className="me-2">{SearchTableButton}:</Label>
          <Input
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilterText(e.target.value)}
            type="search"
            placeholder="Search"
            value={filterText}
            />
            </div>
        </div>
      </div>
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
      },
    },
  };

  return (
    <Col xxl="9" md="12" className="box-col-12">
      <Card className="heading-space">
        <CardBody className="px-0 pt-0 common-task-table">
          <div className="table-responsive recent-table custom-scrollbar">
            <DataTable
              data={filteredItems}
              columns={TasksListColumns}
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
        </CardBody>
      </Card>
    </Col>
  );
};

export default TaskList;
