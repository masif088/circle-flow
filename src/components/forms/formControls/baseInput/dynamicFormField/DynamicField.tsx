import { DynamicFieldType } from "@/types/forms";
import { Button, Col, FormGroup, Input, Label, Row } from "reactstrap";

const DynamicField: React.FC<DynamicFieldType> = ({ add, remove, item, btnColor = "success" }) => {
  return (
    <Row className="g-3 custom-input">
      <Col xxl="3" sm="6" className="box-col-6">
        <FormGroup>
          <Label htmlFor="baseItemName">Items</Label>
          <Input id="baseItemName" type="text" placeholder="Watch" />
        </FormGroup>
      </Col>
      <Col xxl="3" sm="6" className="box-col-6">
        <FormGroup>
          <Label htmlFor="basePrice">Price</Label>
          <Input id="basePrice" type="number" placeholder="550" />
        </FormGroup>
      </Col>
      <Col xxl="3" sm="6" className="box-col-6">
        <FormGroup>
          <Label htmlFor="baseQuantity">Qty</Label>
          <Input id="baseQuantity" type="number" placeholder="2" />
        </FormGroup>
      </Col>
      <Col xxl="3" sm="6" className="box-col-6">
        <FormGroup>
          <Label htmlFor="baseTotalPrice">Total Price</Label>
          <Input id="baseTotalPrice" type="number" placeholder="11000" />
        </FormGroup>
      </Col>
      <Col xs="12">
        <div className="input-group-btn">
          <Button color={btnColor} onClick={() => (add ? add() : remove ? remove(item || 0) : "")}>
            Add Item<span className="fa fa-plus"></span>
          </Button>
        </div>
      </Col>
      <div className="clear"></div>
    </Row>
  );
};

export default DynamicField;
