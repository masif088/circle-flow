import { DynamicFieldType } from "@/types/forms";
import { Button, Col, Input, Row } from "reactstrap";

const DynamicField: React.FC<DynamicFieldType> = ({ add, remove, item, btnColor = "success" }) => {
  return (
    <Row className="g-2">
      <Col sm={6}>
        <Input type="text" name="baseItemName[]" defaultValue="Morning" placeholder="Enter title" />
      </Col>
      <Col sm={6}>
        <Input type="text" name="basePrice[]" defaultValue="8.00 AM - 12.00 AM" placeholder="Enter description" />
      </Col>
      <Col xs={12}>
        <div className="input-group-btn">
          <Button color={btnColor} onClick={() => (add ? add() : remove ? remove(item || 0) : "")} type="button">
            {add && <span className="fa fa-plus me-1"></span>}
            {add ? "Add" : "Remove"}
          </Button>
        </div>
      </Col>
      <div className="clear"></div>
    </Row>
  );
};

export default DynamicField;
