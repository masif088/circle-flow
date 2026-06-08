import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { ActiveTablesTitle } from "@/constants";
import { ActiveTablesBody, ActiveTablesHeader, ActiveTablesSubtitle } from "@/data/tables/reactstrapTables/BasicTables";
import { Card, Col, Row } from "reactstrap";
import CommonTable from "./common/CommonTable";

const ActiveTables = () => {
  return (
    <Col lg="6">
      <Card>
        <CommonCardHeader title={ActiveTablesTitle} span={ActiveTablesSubtitle} />
        <Row className="card-block emphasis-table">
          <Col sm="12" lg="12" xl="12">
            <div className="table-responsive custom-scrollbar">
              <CommonTable headData={ActiveTablesHeader}>
                {ActiveTablesBody.map((data) => (
                  <tr key={data.productID} className={data.trClass}>
                    <th scope="row">{data.productID}</th>
                    <td className={typeof data.productName != "string" ? data.productName.class : ""}>
                      {typeof data.productName == "string" ? data.productName : data.productName.value}
                    </td>
                    <td className={typeof data.category != "string" ? data.category.class : ""}>
                      {typeof data.category == "string" ? data.category : data.category.value}
                    </td>
                    <td className={typeof data.price != "string" ? data.price.class : ""}>
                      {typeof data.price == "string" ? data.price : data.price.value}
                    </td>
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

export default ActiveTables;
