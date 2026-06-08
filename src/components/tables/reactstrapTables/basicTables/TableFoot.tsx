import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { TableFootTitle } from "@/constants";
import { TableFootBody, TableFootHead, TableFootSubtitle } from "@/data/tables/reactstrapTables/BasicTables";
import { Card, Col, Row } from "reactstrap";
import CommonTable from "./common/CommonTable";

const TableFoot = () => {
  return (
    <Col lg="6">
      <Card>
        <CommonCardHeader title={TableFootTitle} span={TableFootSubtitle} />
        <Row className="card-block">
          <Col sm="12" lg="12" xl="12">
            <div className="table-responsive custom-scrollbar">
              <CommonTable headData={TableFootHead} footer={true}>
                {TableFootBody.map((data) => (
                  <tr key={data.id}>
                    <td>{data.productID}</td>
                    <td>{data.productName}</td>
                    <td>{data.category}</td>
                    <td>{data.price}</td>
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
export default TableFoot;
