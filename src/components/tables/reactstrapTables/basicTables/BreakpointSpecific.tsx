import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { BreakPointSpecificTitle } from "@/constants";
import {
  BreakPointSpecificBody,
  BreakPointSpecificHead,
  BreakPointSpecificSubtitle,
} from "@/data/tables/reactstrapTables/BasicTables";
import { Card, Col, Row } from "reactstrap";
import CommonTable from "./common/CommonTable";

const BreakPointSpecific = () => {
  return (
    <Col sm="12">
      <Card>
        <CommonCardHeader title={BreakPointSpecificTitle} span={BreakPointSpecificSubtitle} />
        <Row className="card-block">
          <Col sm="12" lg="12" xl="12">
            <div className="table-responsive custom-scrollbar">
              <CommonTable size="sm" headData={BreakPointSpecificHead}>
                {BreakPointSpecificBody.map((data) => (
                  <tr key={data.id}>
                    <th scope="row">{data.id}</th>
                    <td>{data.name}</td>
                    <td>{data.orderId}</td>
                    <td>{data.price}</td>
                    <td>{data.quantity}</td>
                    <td>{data.total}</td>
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
export default BreakPointSpecific;
