import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { TableHeadOptionsTitle } from "@/constants";
import {
  TableHeadOptionBody,
  TableHeadOptionHeader,
  TableHeadOptionsSubtitle,
} from "@/data/tables/reactstrapTables/BasicTables";
import { Card, Col, Row } from "reactstrap";
import CommonTable from "./common/CommonTable";

const TableHeadOptions = () => {
  return (
    <Col sm="6">
      <Card>
        <CommonCardHeader title={TableHeadOptionsTitle} span={TableHeadOptionsSubtitle} />
        <Row className="card-block">
          <Col sm="12" lg="12" xl="12">
            <div className="table-responsive custom-scrollbar">
              <CommonTable headClass="table-dark" headData={TableHeadOptionHeader}>
                {TableHeadOptionBody.map((data) => (
                  <tr key={data.id}>
                    <th scope="row">{data.id}</th>
                    <td>{data.firstName}</td>
                    <td>{data.lastName}</td>
                    <td>{data.userName}</td>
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
export default TableHeadOptions;
