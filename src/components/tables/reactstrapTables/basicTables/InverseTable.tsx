import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { InverseTableTitle } from "@/constants";
import { InverseTableBody, InverseTableHeader, InverseTableSubtitle } from "@/data/tables/reactstrapTables/BasicTables";
import { Card, Col } from "reactstrap";
import CommonTable from "./common/CommonTable";

const InverseTable = () => {
  return (
    <Col sm="12">
      <Card>
        <CommonCardHeader title={InverseTableTitle} span={InverseTableSubtitle} />
        <div className="table-responsive custom-scrollbar">
          <CommonTable tableClass="table-inverse" headData={InverseTableHeader} headRowClass="border-bottom-light">
            {InverseTableBody.map((data) => (
              <tr key={data.id}>
                <th scope="row">{data.id}</th>
                <td>{data.firstName}</td>
                <td>{data.lastName}</td>
                <td>{data.office}</td>
                <td>{data.position}</td>
                <td>{data.salary}</td>
                <td>{data.joinDate}</td>
                <td>{data.age}</td>
              </tr>
            ))}
          </CommonTable>
        </div>
      </Card>
    </Col>
  );
};
export default InverseTable;
