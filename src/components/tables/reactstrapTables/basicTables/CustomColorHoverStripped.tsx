import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { CustomColorHoverStrippedTitle } from "@/constants";
import {
  CustomColorHoverStrippedBody,
  CustomColorHoverStrippedHead,
  CustomTableSubtitle,
} from "@/data/tables/reactstrapTables/BasicTables";
import { Card, Col } from "reactstrap";
import CommonTable from "./common/CommonTable";

const CustomColorHoverStripped = () => {
  return (
    <Col sm="12">
      <Card>
        <CommonCardHeader title={CustomColorHoverStrippedTitle} span={CustomTableSubtitle} />
        <div className="table-responsive custom-scrollbar">
          <CommonTable strip={true} hover={true} headData={CustomColorHoverStrippedHead}>
            {CustomColorHoverStrippedBody.map((data) => (
              <tr key={data.id}>
                <th scope="row">{data.id}</th>
                <td>{data.title}</td>
                <td>{data.year}</td>
                <td>{data.studio}</td>
                <td>{data.budget}</td>
                <td>{data.boxOffice}</td>
              </tr>
            ))}
          </CommonTable>
        </div>
      </Card>
    </Col>
  );
};
export default CustomColorHoverStripped;
