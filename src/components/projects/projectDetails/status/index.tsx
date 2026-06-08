import { Card, CardBody, Col, Input, InputGroup, InputGroupText, Row } from "reactstrap";
import CommonStatus from "./CommonStatus";
import { StatusCompletedData, StatusInProgressData, StatusPendingData } from "@/data/Projects";
import SvgIcon from "@/utils/SvgIcon";

const Status = () => {
  return (
    <Row>
      <Col xs="12">
        <Card className="filter-header">
          <CardBody>
            <InputGroup className="common-searchbox">
              <InputGroupText>
                <SvgIcon iconId="stroke-search" />
              </InputGroupText>
              <Input placeholder="Search Project..." />
            </InputGroup>
          </CardBody>
        </Card>
      </Col>
      <CommonStatus data={StatusPendingData} headerTitle="Pending" headerColor="primary" headerNumber={3} />
      <CommonStatus data={StatusInProgressData} headerTitle="In Progress" headerColor="warning" headerNumber={3} />
      <CommonStatus data={StatusCompletedData} headerTitle="Completed" headerColor="success" headerNumber={3} />
    </Row>
  );
};
export default Status;
