import { FileTypes, Languages, LastUpdates, Licenses, Regions } from "@/data/SearchResult";
import { Button, Col, Form, FormGroup, Input, Label, Row } from "reactstrap";

const SettingsTab = () => {
  return (
    <Row className="g-sm-3 g-4 setting-options">
      <Col xs="12">
        <h5 className="mb-3">Search Options</h5>
        <Form>
          <FormGroup row className="g-2">
            <Col xxl="2" md="3" sm="4" xs="6">
              <Label className="mb-0">Save Search History</Label>
            </Col>
            <Col xxl="9" md="8" sm="7" xs="6">
              <div className="form-check form-switch form-check-inline">
                <Input type="switch" className="switch-primary check-size" defaultChecked />
              </div>
            </Col>
          </FormGroup>
          <FormGroup row className="g-2">
            <Col xxl="2" md="3" sm="4" xs="6">
              <Label className="mb-0">Safe Search</Label>
            </Col>
            <Col xxl="9" md="8" sm="7" xs="6">
              <div className="form-check form-switch form-check-inline">
                <Input type="switch" className="switch-primary check-size" defaultChecked />
              </div>
            </Col>
          </FormGroup>
          <FormGroup row className="g-2">
            <Col xxl="2" md="3" sm="4">
              <Label className="mb-0">Language</Label>
            </Col>
            <Col xxl="9" md="8" sm="7">
              <Input type="select">
                <option>Select your language</option>
                {Languages.map((lang, index) => (
                  <option key={index}>{lang}</option>
                ))}
              </Input>
            </Col>
          </FormGroup>
          <FormGroup row className="g-2">
            <Col xxl="2" md="3" sm="4">
              <Label className="mb-0">Region</Label>
            </Col>
            <Col xxl="9" md="8" sm="7">
              <Input type="select">
                <option>Select your region</option>
                {Regions.map((region, index) => (
                  <option key={index}>{region}</option>
                ))}
              </Input>
            </Col>
          </FormGroup>
          <FormGroup row className="g-2">
            <Col xxl="2" md="3" sm="4">
              <Label className="mb-0">File Type</Label>
            </Col>
            <Col xxl="9" md="8" sm="7">
              <Input type="select">
                <option>Any format</option>
                {FileTypes.map((type, index) => (
                  <option key={index}>{type}</option>
                ))}
              </Input>
            </Col>
          </FormGroup>
          <FormGroup row className="g-2">
            <Col xxl="2" md="3" sm="4">
              <Label className="mb-0">Last Update</Label>
            </Col>
            <Col xxl="9" md="8" sm="7">
              <Input type="select">
                <option>Anytime</option>
                {LastUpdates.map((update, index) => (
                  <option key={index}>{update}</option>
                ))}
              </Input>
            </Col>
          </FormGroup>
          <FormGroup row className="g-2">
            <Col xxl="2" md="3" sm="4">
              <Label className="mb-0">License & Rights</Label>
            </Col>
            <Col xxl="9" md="8" sm="7">
              <Input type="select">
                {Licenses.map((license, index) => (
                  <option key={index}>{license}</option>
                ))}
              </Input>
              <div className="d-flex mt-3 justify-content-end">
                <Button color="primary">Clear Search History</Button>
              </div>
            </Col>
          </FormGroup>
        </Form>
      </Col>
    </Row>
  );
};

export default SettingsTab;
