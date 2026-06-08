import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { TableGroupDividersTitle } from "@/constants";
import {
  TableGroupDividersBody,
  TableGroupDividersHead,
  TableGroupDividersSubtitle,
} from "@/data/tables/reactstrapTables/BasicTables";
import { Card, Col, Row } from "reactstrap";
import CommonTable from "./common/CommonTable";

const TableGroupDividers = () => {
  return (
    <Col lg="6">
      <Card>
        <CommonCardHeader title={TableGroupDividersTitle} span={TableGroupDividersSubtitle} />
        <Row className="card-block">
          <Col sm="12" lg="12" xl="12">
            <div className="table-responsive custom-scrollbar">
              <CommonTable headData={TableGroupDividersHead}>
                {TableGroupDividersBody.map((user) => (
                  <tr key={user.id}>
                    <th scope="row">{user.id}</th>
                    {typeof user.firstName === "string" ? (
                      <td>{user.firstName}</td>
                    ) : (
                      <td colSpan={user.firstName.colSpan}>{user.firstName.name}</td>
                    )}
                    {typeof user.lastName === "string" ? (
                      user.lastName ? (
                        <td>{user.lastName}</td>
                      ) : null
                    ) : user.lastName.name ? (
                      <td colSpan={user.lastName.colSpan}>{user.lastName.name}</td>
                    ) : null}
                    <td>{user.username}</td>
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
export default TableGroupDividers;
