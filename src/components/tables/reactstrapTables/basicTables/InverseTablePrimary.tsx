import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { InverseTablePrimaryTitle } from "@/constants";
import {
  InversePrimaryBody,
  InversePrimaryHeader,
  InverseTablePrimarySubtitle,
} from "@/data/tables/reactstrapTables/BasicTables";
import { Card, Col } from "reactstrap";
import CommonTable from "./common/CommonTable";

const InverseTablePrimary = () => {
  return (
    <Col sm="12">
      <Card>
        <CommonCardHeader title={InverseTablePrimaryTitle} span={InverseTablePrimarySubtitle} />
        <div className="table-responsive custom-scrollbar">
          <CommonTable strip={true} headData={InversePrimaryHeader}>
            {InversePrimaryBody.map((data) => (
              <tr key={data.id}>
                <th scope="row">{data.id}</th>
                <td>{data.firstName}</td>
                <td>{data.lastName}</td>
                <td>{data.company}</td>
                <td>{data.salary}</td>
                <td>{data.email}</td>
                <td>{data.position}</td>
                <td>{data.country}</td>
              </tr>
            ))}
          </CommonTable>
        </div>
      </Card>
    </Col>
  );
};
export default InverseTablePrimary;
