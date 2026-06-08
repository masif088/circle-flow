import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { StripedColumnsTitle } from "@/constants";
import {
  StripedColumnsBody,
  StripedColumnsHeader,
  StripedColumnsSubtitle,
} from "@/data/tables/reactstrapTables/BasicTables";
import { Card, Col, Row } from "reactstrap";
import CommonTable from "./common/CommonTable";

const StripedColumns = () => {
  return (
    <Col lg="6">
      <Card>
        <CommonCardHeader title={StripedColumnsTitle} span={StripedColumnsSubtitle} />
        <Row className="card-block emphasis-table">
          <Col sm="12" lg="12" xl="12">
            <div className="table-responsive custom-scrollbar">
              <CommonTable tableClass="table-striped-columns" headData={StripedColumnsHeader}>
                {StripedColumnsBody.map((data) => (
                  <tr key={data.id}>
                    <th scope="row">{data.id}</th>
                    <td>{data.name}</td>
                    <td>{data.age}</td>
                    <td>{data.city}</td>
                    <td>{data.occupation}</td>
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

export default StripedColumns;
