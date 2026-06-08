import { FooterCallbackTitle, SearchTableButton } from "@/constants";
import { FooterCallbackColumn, FooterCallbackList } from "@/data/tables/dataTables/FooterCallbackData";
import { FooterCallbackType } from "@/types/tables";
import { useMemo, useState } from "react";
import DataTable from "react-data-table-component";
import { Card, CardBody, CardHeader, Col, Input, Label } from "reactstrap";

const FooterCallback = () => {
  const [filterText, setFilterText] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const searchItems = (items: FooterCallbackType[], searchText: string) => {
    const text = searchText.toLowerCase();
    return items.filter((item) => Object.values(item).some((value) => String(value).toLowerCase().includes(text)));
  };

  const filteredItems = searchItems(FooterCallbackList, filterText);

  const totalSalaryAll = useMemo(() => {
    return filteredItems.reduce((sum, item) => sum + item.salary, 0);
  }, [filteredItems]);

  const totalSalaryCurrentPage = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    return filteredItems.slice(startIndex, endIndex).reduce((sum, item) => sum + item.salary, 0);
  }, [filteredItems, currentPage, rowsPerPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleRowsPerPageChange = (currentRowsPerPage: number, currentPage: number) => {
    setRowsPerPage(currentRowsPerPage);
    setCurrentPage(currentPage);
  };

  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div id="row_create_filter" className="dataTables_filter d-flex align-items-center">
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

  return (
    <Col sm="12">
      <Card>
        <CardHeader className="pb-0 card-no-border">
          <h5>{FooterCallbackTitle}</h5>
          <p className="f-m-light mt-1">
            With the use of the header and footer callback manipulation functions provided by DataTables{" "}
            <code>headerCallback </code>option and <code>footerCallback </code>option, it is possible to perform some
            powerful and useful data manipulation functions, such as summarizing data in the table.
          </p>
        </CardHeader>
        <CardBody>
          <div className="table-responsive theme-scrollbar recent-table" id="row_create">
            <DataTable
              data={filteredItems}
              columns={FooterCallbackColumn}
              persistTableHead
              highlightOnHover
              striped
              pagination
              className="border custom-scrollbar display dataTable main-custom-table"
              subHeader
              subHeaderComponent={subHeaderComponentMemo}
              onChangePage={handlePageChange}
              onChangeRowsPerPage={handleRowsPerPageChange}
            />
            <div className="d-flex justify-content-end mt-2 me-3">
              <h4 className="txt-primary">{`${totalSalaryCurrentPage.toLocaleString()}(${totalSalaryAll.toLocaleString()})`}</h4>
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default FooterCallback;
