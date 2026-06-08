import { useState } from "react";
import { Button, Card, CardBody, CardFooter, CardHeader, Col, Input, Label, Progress, Row } from "reactstrap";

const ProjectBudget = () => {
  const [amount, setAmount] = useState(0);
  return (
    <Col xs="12">
      <Card>
        <CardHeader>
          <div className="header-top">
            <h5 className="m-0">Project Budget</h5>
          </div>
        </CardHeader>
        <CardBody className="project-budget-wrapper">
          <Row className="g-3 mb-3">
            <Col xxl="8" className="col-ed-6 box-col-12">
              <Row className="g-xxl-1">
                <Col xxl="3" className="col-ed-4 box-col-12">
                  <label className="col-form-label">Remaining Budget</label>
                </Col>
                <Col xxl="9" className="col-ed-8 box-col-12">
                  <div className="progress">
                    <Progress value={65} color="primary" bar></Progress>
                  </div>
                  <p className="c-o-light text-end">$16,000 Used of $45,300</p>
                </Col>
              </Row>
            </Col>
            <Col xxl="4" className="col-ed-6 box-col-12">
              <Row className="g-xxl-1 justify-content-xxl-end">
                <Col xxl="5" className="col-auto box-col-3">
                  <label className="col-form-label">Plan Your Budget</label>
                </Col>
                <div className="col-auto">
                  <div className="touchspin-wrapper">
                    <button
                      className="decrement-touchspin btn-touchspin"
                      onClick={() => setAmount((pre) => (pre > 0 ? pre - 1 : pre))}
                    >
                      <i className="fa fa-minus"> </i>
                    </button>
                    <Input className="input-touchspin" type="number" value={amount} readOnly />
                    <button className="increment-touchspin btn-touchspin" onClick={() => setAmount((pre) => pre + 1)}>
                      <i className="fa fa-plus"></i>
                    </button>
                  </div>
                </div>
              </Row>
            </Col>
          </Row>
          <Row className="g-3">
            <Col xs="12">
              <Row>
                <Col xxl="2" className="box-col-12">
                  <label className="col-form-label">Remarks and Notes</label>
                </Col>
                <Col xxl="10" className="box-col-12">
                  <Input type="textarea" rows={3} placeholder="Add Remarks and Notes..." />
                </Col>
              </Row>
            </Col>
            <Row xs="12" className="mt-3">
              <Row>
                <Col md="2" className="col-auto">
                  <label className="col-form-label p-0">Notification</label>
                </Col>
                <div className="col-auto">
                  <div className="form-check form-switch">
                    <Input id="flexSwitchCheckChecked" type="checkbox" />
                    <Label check className="mb-0" htmlFor="flexSwitchCheckChecked">
                      Send email to the user if actual cost exceeds the budget.
                    </Label>
                  </div>
                </div>
              </Row>
            </Row>
            <Col xs="12">
              <CardFooter className="text-end pb-0 px-0">
                <Button color="light-promary" className="button-light-primary" href="#">
                  Cancel
                </Button>
                <Button color="primary" href="#">
                  Submit
                </Button>
              </CardFooter>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};
export default ProjectBudget;
