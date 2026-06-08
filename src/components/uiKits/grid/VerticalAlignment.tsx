import { CardHeaderData, VerticalAlignmentColumns } from "@/data/uiKits/Grid";
import { Card, CardBody, CardFooter, CardHeader, Col, Row, Table } from "reactstrap";

const VerticalAlignment = () => {
  return (
    <Col sm="12">
      <Card>
        <CardHeader>
          {CardHeaderData.VerticalAlignment?.title && (
            <h5 className="mb-0">{CardHeaderData.VerticalAlignment.title}</h5>
          )}
          {CardHeaderData.VerticalAlignment?.subTitle && (
            <p
              dangerouslySetInnerHTML={{ __html: CardHeaderData.VerticalAlignment.subTitle }}
              className="f-m-light mt-1"
            />
          )}
        </CardHeader>
        <CardBody className="no-gutter">
          <div className="grid-showcase mb-0">
            <Row>
              {VerticalAlignmentColumns.map(({ align }) => (
                <Col lg="4" key={align}>
                  <Row className={`grid-vertical align-items-${align} m-1 g-2`}>
                    <Col xs="6">
                      <span className="bg-white d-block text-center p-2">one column</span>
                    </Col>
                    <Col xs="6">
                      <span className="bg-white d-block text-center p-2">two column</span>
                    </Col>
                  </Row>
                </Col>
              ))}
            </Row>
          </div>
        </CardBody>
        <CardFooter>
          <div className="grid-footer">
            <Table responsive className="w-100">
              <tbody>
                <tr>
                  <th> Class</th>
                  <th>Value of the class</th>
                </tr>
                <tr>
                  <td>
                    <code>.align-items-*</code>
                  </td>
                  <td> start / center / end / baseline / stretch</td>
                </tr>
              </tbody>
            </Table>
          </div>
        </CardFooter>
      </Card>
    </Col>
  );
};
export default VerticalAlignment;
