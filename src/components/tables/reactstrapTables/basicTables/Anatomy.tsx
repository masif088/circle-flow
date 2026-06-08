import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { AnatomyTitle } from "@/constants";
import { AnatomyBody, AnatomyHead, AnatomySubtitle } from "@/data/tables/reactstrapTables/BasicTables";
import { Badge, Card, Col, Row } from "reactstrap";
import CommonTable from "./common/CommonTable";

const Anatomy = () => {
  return (
    <Col lg="6">
      <Card>
        <CommonCardHeader title={AnatomyTitle} span={AnatomySubtitle} />
        <Row className="card-block">
          <Col sm="12" lg="12" xl="12">
            <div className="table-responsive custom-scrollbar">
              <CommonTable tableClass="table-light" headData={AnatomyHead}>
                {AnatomyBody.map((data) => (
                  <tr key={data.id}>
                    <td>
                      <Badge color={data.version?.class}>{data.version?.value}</Badge>
                    </td>
                    <td>{data.releaseDate}</td>
                    <td>{data.newFeatures}</td>
                    <td>{data.bugFixes}</td>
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
export default Anatomy;
