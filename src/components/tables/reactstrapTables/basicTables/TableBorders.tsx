import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { TableBordersTitle } from "@/constants";
import { TableBordersBody, TableBordersHead, TableBordersSubtitle } from "@/data/tables/reactstrapTables/BasicTables";
import { Card, Col, Row } from "reactstrap";
import CommonTable from "./common/CommonTable";

const TableBorders = () => {
  return (
    <Col lg="6">
      <Card>
        <CommonCardHeader title={TableBordersTitle} span={TableBordersSubtitle} />
        <Row className="card-block">
          <Col sm="12" lg="12" xl="12">
            <div className="table-responsive custom-scrollbar">
              <CommonTable tableClass="table-bordered" headData={TableBordersHead}>
                {TableBordersBody.map((data) => (
                  <tr key={data.id}>
                    <td>{data.iSBN}</td>
                    <td>{data.title}</td>
                    <td>{data.author}</td>
                    <td>{data.yearPublished}</td>
                  </tr>
                ))}
              </CommonTable>
            </div>
          </Col>
        </Row>
      </Card>
    </Col>
  );
};
export default TableBorders;
