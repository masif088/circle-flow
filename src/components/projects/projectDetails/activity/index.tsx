import { ButtonGroup, Card, CardBody, Col, DropdownItem, DropdownMenu, DropdownToggle, Row, UncontrolledDropdown } from "reactstrap";
import TimeLine from "./timeLine";

const Activity = () => {
  return (
    <Row>
      <Col xs="12">
        <Card className="filter-header">
          <CardBody>
            <div className="common-space">
              <h5>Recent Activity</h5>
              <ButtonGroup>
                <UncontrolledDropdown>
                  <DropdownToggle caret color="transparent">
                    Year
                  </DropdownToggle>
                  <DropdownMenu className="dropdown-block">
                    <DropdownItem>Today</DropdownItem>
                    <DropdownItem>Week</DropdownItem>
                    <DropdownItem>Month</DropdownItem>
                  </DropdownMenu>
                </UncontrolledDropdown>
              </ButtonGroup>
            </div>
          </CardBody>
        </Card>
      </Col>
      <TimeLine />
    </Row>
  );
};
export default Activity;
