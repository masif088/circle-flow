import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { CaptionTitle, UserList } from "@/constants";
import { CaptionSubtitle, CaptionTableBody, CaptionTableHeader } from "@/data/tables/reactstrapTables/BasicTables";
import { Card, Col, Row } from "reactstrap";
import CommonTable from "./common/CommonTable";

const CaptionTable = () => {
  return (
    <Col sm="12">
      <Card>
        <CommonCardHeader title={CaptionTitle} span={CaptionSubtitle} />
        <Row className="card-block">
          <Col sm="12" lg="12" xl="12">
            <div className="table-responsive custom-scrollbar">
              <CommonTable caption={UserList} headData={CaptionTableHeader}>
                {CaptionTableBody.map((data) => (
                  <tr key={data.id}>
                    <th scope="row">{data.id}</th>
                    <td>{data.employeeName}</td>
                    <td>{data.email}</td>
                    <td>{data.experience}</td>
                    <td>{data.sex}</td>
                    <td>{data.number}</td>
                    <td>{data.age}</td>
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
export default CaptionTable;
