import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { BasicTableWithBorderTitle } from "@/constants";
import {
  BasicTableWithBorderSubtitle,
  ReactstrapTableWithVariantsData,
  ReactstrapTableWithVariantsHeader,
} from "@/data/tables/reactstrapTables/BasicTables";
import { Card, Col } from "reactstrap";
import CommonTable from "./common/CommonTable";

const ReactstrapTableWithVariants = () => {
  return (
    <Col sm="12">
      <Card>
        <CommonCardHeader title={BasicTableWithBorderTitle} span={BasicTableWithBorderSubtitle} />
        <div className="table-responsive custom-scrollbar">
          <CommonTable headData={ReactstrapTableWithVariantsHeader}>
            {ReactstrapTableWithVariantsData.map((student) => (
              <tr key={student.id} className={student.rowClass || ""}>
                <td>{student.category}</td>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td dangerouslySetInnerHTML={{ __html: student.grade }} />
                <td dangerouslySetInnerHTML={{ __html: student.score }} />
                <td>{student.percentage}</td>
              </tr>
            ))}
          </CommonTable>
        </div>
      </Card>
    </Col>
  );
};
export default ReactstrapTableWithVariants;
