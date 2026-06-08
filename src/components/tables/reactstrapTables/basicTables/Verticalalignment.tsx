import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { VerticalAlignmentTitle } from "@/constants";
import {
  VerticalAlignmentBody,
  VerticalAlignmentHead,
  VerticalAlignmentSubtitle,
} from "@/data/tables/reactstrapTables/BasicTables";
import { Card, Col, Row } from "reactstrap";
import CommonTable from "./common/CommonTable";

const Verticalalignment = () => {
  return (
    <Col lg="12">
      <Card>
        <CommonCardHeader title={VerticalAlignmentTitle} span={VerticalAlignmentSubtitle} />
        <Row className="card-block">
          <Col sm="12" lg="12" xl="12">
            <div className="table-responsive custom-scrollbar">
              <CommonTable tableClass="align-middle" headData={VerticalAlignmentHead}>
                {VerticalAlignmentBody.map((data) => (
                  <tr key={data.id}>
                    <td dangerouslySetInnerHTML={{ __html: data.Heading1 }}></td>
                    <td dangerouslySetInnerHTML={{ __html: data.Heading2 }}></td>
                    <td dangerouslySetInnerHTML={{ __html: data.Heading3 }}></td>
                    <td>{data.Heading4}</td>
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
export default Verticalalignment;
