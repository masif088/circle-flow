import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { SegmentedButton, SegmentedButtonSecondary, SegmentedButtonSuccess } from "@/constants";
import { SegmentButtonData, SegmentDataOne, SegmentDataTwo } from "@/data/forms/FormControls";
import { Button, Card, CardBody, Col, Input, InputGroup } from "reactstrap";
import ButtonDropdownList from "./buttonsWithDropdowns/common/ButtonDropdownList";

const SegmentedButtons = () => {
  return (
    <Col md="6">
      <Card>
        <CommonCardHeader title={SegmentedButton} span={SegmentButtonData} />
        <CardBody className="main-segment-btn card-wrapper input-group-wrapper">
          <InputGroup>
            <Button color="primary" outline>
              {SegmentedButtonSuccess}
            </Button>
            <ButtonDropdownList color="primary" divider options={SegmentDataOne} />
            <Input type="text" />
          </InputGroup>
          <InputGroup>
            <Input type="text" />
            <Button color="secondary" outline>
              {SegmentedButtonSecondary}
            </Button>
            <ButtonDropdownList color="secondary" divider options={SegmentDataTwo} />
          </InputGroup>
        </CardBody>
      </Card>
    </Col>
  );
};

export default SegmentedButtons;
