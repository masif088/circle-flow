import Select from "react-select";
import { Col, Input, Label, Row } from "reactstrap";

const Bogo = () => {
  return (
    <div className="meta-body">
      <Row className="g-3">
        <Col xs="12">
          <Label>
            Product Name<span className="c-o-light">&nbsp;(Free) </span>
          </Label>
          <Select
            className="selectpicker search-picker"
            defaultValue={[{ value: "Women Pink T-shirt", label: "Women Pink T-shirt" }]}
            options={[
              { value: "Solid Hooded Sweatshirt", label: "Solid Hooded Sweatshirt" },
              { value: "Women Flared Jeans", label: "Women Flared Jeans" },
              { value: "Fresh And Pure Oil", label: "Fresh And Pure Oil" },
              { value: "Premium Dumbbells", label: "Premium Dumbbells" },
              { value: "Organic Long Grain Rice", label: "Organic Long Grain Rice" },
              { value: "Delicious Cupcakes", label: "Delicious Cupcakes" },
            ]}
            placeholder="Select Your Profession"
            isClearable
          />
        </Col>
        <Col sm="6">
          <Label htmlFor="validationMinQuantity">Minimum Quantity</Label>
          <Input id="validationMinQuantity" type="number" placeholder="Quantity" />
        </Col>
        <Col sm="6">
          <Label htmlFor="validationMaxQuantity">Maximum Quantity</Label>
          <Input id="validationMaxQuantity" type="number" placeholder="Quantity" />
        </Col>
      </Row>
    </div>
  );
};

export default Bogo;
