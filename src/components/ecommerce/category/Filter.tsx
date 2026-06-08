import { Href } from "@/constants";
import { CategoryStatus, CategoryType, ParentCategory } from "@/data/ecommerce/Category";
import { Typeahead } from "react-bootstrap-typeahead";
import { Button, Card, CardBody, Col, Label, Row } from "reactstrap";

const Filter = () => {
  return (
    <Col xs="12">
      <Card>
        <CardBody>
          <Row className="g-3">
            <Col md>
              <Label>Parent Category</Label>
              <Typeahead id="basic-typeahead" labelKey="name" placeholder="Parent Category" options={ParentCategory} />
            </Col>
            <Col md>
              <Label>Category Type</Label>
              <Typeahead id="basic-typeahead" labelKey="name" placeholder="Category Type" options={CategoryType} />
            </Col>
            <Col md>
              <Label>Category Status</Label>
              <Typeahead id="basic-typeahead" labelKey="name" placeholder="Category Status" options={CategoryStatus} />
            </Col>
            <Col className="d-flex justify-content-start align-items-center m-t-40">
              <Button color="primary" className="f-w-500" href={Href}>
                Submit
              </Button>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default Filter;
