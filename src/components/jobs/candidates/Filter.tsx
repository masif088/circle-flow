import { Experience, Location, Salary, Skills } from "@/data/Jobs";
import { Typeahead } from "react-bootstrap-typeahead";
import { Button, Card, CardBody, Col, Label, Row } from "reactstrap";

const Filter = () => {
  return (
    <Col xs="12">
      <Card>
        <CardBody>
          <Row className="g-3">
            <Col md="4" sm="6" className="col-xl">
              <Label>Location</Label>
              <Typeahead id="basic-typeahead" labelKey="name" placeholder="Location" options={Location} />
            </Col>
            <Col md="4" sm="6" className="col-xl">
              <Label>Skills</Label>
              <Typeahead id="basic-typeahead" labelKey="name" placeholder="Skills" options={Skills} />
            </Col>
            <Col md="4" sm="6" className="col-xl">
              <Label>Salary</Label>
              <Typeahead id="basic-typeahead" labelKey="name" placeholder="Salary" options={Salary} />
            </Col>
            <Col md="4" sm="6" className="col-xl">
              <Label>Experience</Label>
              <Typeahead id="basic-typeahead" labelKey="name" placeholder="Experience" options={Experience} />
            </Col>
            <Col className="common-f-start">
              <Button color="primary" className="f-w-500">
                Filter
              </Button>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default Filter;
