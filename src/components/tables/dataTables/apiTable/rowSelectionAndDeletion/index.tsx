import { DeleteSelectDataButton } from "@/constants";
import { DeleteDataColumn, DeleteRowDataList } from "@/data/tables/dataTables/RowSelectionAndDeletionData";
import { DeleteRowData } from "@/types/tables";
import { useCallback, useState } from "react";
import DataTable from "react-data-table-component";
import { Button, Card, CardBody, Col } from "reactstrap";
import RowSelectionAndDeletionHeader from "./RowSelectionAndDeletionHeader";

const RowSelectionAndDeletion = () => {
  const [data, setData] = useState<DeleteRowData[]>(DeleteRowDataList);
  const [selectedRows, setSelectedRows] = useState<DeleteRowData[]>([]);
  const [toggleCleared, setToggleCleared] = useState(false);

  const handleRowSelected = useCallback((state: { selectedRows: DeleteRowData[] }) => {
    setSelectedRows(state.selectedRows);
  }, []);

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete:\r ${selectedRows.map((r: DeleteRowData) => r.name)}?`)) {
      setToggleCleared(!toggleCleared);
      setData(data.filter((item) => !selectedRows.some((elem) => elem.id === item.id)));
      setSelectedRows([]);
    }
  };

  return (
    <Col sm="12">
      <Card>
        <RowSelectionAndDeletionHeader />
        <CardBody>
          <div className="table-responsive recent-table">
            {selectedRows.length !== 0 && (
              <Button color="primary" onClick={handleDelete} className="mb-3">
                {DeleteSelectDataButton}
              </Button>
            )}
            <div id="row-select-delete">
              <DataTable
                clearSelectedRows={toggleCleared}
                className="border custom-scrollbar display main-custom-table"
                data={data}
                columns={DeleteDataColumn}
                striped
                highlightOnHover
                pagination
                selectableRows
                onSelectedRowsChange={handleRowSelected}
              />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default RowSelectionAndDeletion;
