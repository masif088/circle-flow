import { UploadCoverLetter, UploadRecommendations, UploadYourCV, UploadYourFiles } from "@/constants";
import { Fragment } from "react/jsx-runtime";
import { Col, Form, FormGroup, Input, Label, Row } from "reactstrap";

const UploadFiles = () => {
  return (
    <Fragment>
      <h6 className="mb-0">{UploadYourFiles}</h6>
      <Form className="theme-form">
        <Row>
          <Col>
            <FormGroup>
              <Col>
                <Label className="pt-0">
                  {UploadCoverLetter}:<span className="font-danger">{"*"}</span>
                </Label>
              </Col>
              <Input type="file" />
            </FormGroup>
          </Col>
        </Row>
        <Row>
          <Col>
            <FormGroup>
              <Col>
                <Label className="pt-0">
                  {UploadYourCV}:<span className="font-danger">{"*"}</span>
                </Label>
              </Col>
              <Input type="file" />
            </FormGroup>
          </Col>
        </Row>
        <Row>
          <Col>
            <div>
              <Col>
                <Label className="pt-0">{UploadRecommendations}:</Label>
              </Col>
              <Input type="file" />
            </div>
          </Col>
        </Row>
      </Form>
    </Fragment>
  );
};
export default UploadFiles;
