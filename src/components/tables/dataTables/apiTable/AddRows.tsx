import { AddNewRowButton, SearchTableButton } from "@/constants";
import { AddRowColumn, AddRowData } from "@/data/tables/dataTables/ApiDataTablesData";
import { useMemo, useState } from "react";
import DataTable from "react-data-table-component";
import { Button, Card, CardBody, CardHeader, Col, Input, Label } from "reactstrap";

const AddRows = () => {
  const [filterText, setFilterText] = useState("");
  const [tableData, setTableData] = useState(AddRowData);

  const filteredItems = tableData.filter(
    (item) => item.column1 && item.column1.toString().toLowerCase().includes(filterText.toLowerCase())
  );
  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div id="API-1_filter" className="dataTables_filter d-flex align-items-center">
        <div className="search-input">

        <Label className="me-1">{SearchTableButton}:</Label>
        <Input
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilterText(e.target.value)}
          type="search"
          value={filterText}
          />
      </div>
          </div>
    );
  }, [filterText]);

  const getRandomFloat = (min: number, max: number) => {
    const generateRandom = Math.random() * (max - min) + min;
    return parseFloat(generateRandom.toFixed(2));
  };

  const addNewRow = () => {
    const minimumValue = 10;
    const maximumValue = 100;
    const tempData = {
      column1: tableData[tableData.length - 1].column1 + 10,
      column2: getRandomFloat(minimumValue, maximumValue),
      column3: getRandomFloat(minimumValue, maximumValue),
      column4: getRandomFloat(minimumValue, maximumValue),
      column5: getRandomFloat(minimumValue, maximumValue),
    };
    setTableData([...tableData, tempData]);
  };
  return (
    <Col sm="12">
      <Card>
        <CardHeader>
          <h2 className="mb-3">Add rows </h2>
          <p>
            New rows can be added to a DataTable using the
            <code className="api" title="DataTables API method">
              row.add()
            </code>
            API method. Simply call the API function with the data for the new row (be it an array or object). Multiple
            rows can be added using the
            <code className="api" title="DataTables API method">
              rows.add()
            </code>
            method (note the plural). Data can likewise be updated with the
            <code className="api" title="DataTables API method">
              row().data()
            </code>
            and
            <code className="api" title="DataTables API method">
              row().remove()
            </code>
            methods.
          </p>
          <p>
            Note that in order to see the new row in the table you must call the
            <code className="api" title="DataTables API method">
              draw()
            </code>
            method, which is easily done through the chaining that the DataTables API employs.
          </p>
        </CardHeader>
        <CardBody>
          <Button color="primary" className="mb-3" onClick={addNewRow}>
            {AddNewRowButton}
          </Button>
          <div className="table-responsive recent-table">
            <div id="API-1" className="dataTables_wrapper">
              <DataTable
                className="border custom-scrollbar display main-custom-table"
                data={filteredItems}
                columns={AddRowColumn}
                striped={true}
                pagination
                subHeader
                subHeaderComponent={subHeaderComponentMemo}
              />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default AddRows;
