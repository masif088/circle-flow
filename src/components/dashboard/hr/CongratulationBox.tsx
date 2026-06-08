import { ImagePath } from "@/constants";
import { dynamicNumber } from "@/utils";
import Image from "next/image";
import { Card, CardBody, Col, Progress, Row } from "reactstrap";

const CongratulationBox = () => {
  return (
    <Col md="6" className="box-col-6">
      <Card className="project-finish-card overflow-hidden">
        <CardBody>
          <div>
            <Row>
              <Col sm="6">
                <div className="project-left-content">
                  <h5>Congratulations</h5>
                  <p className="c-o-light">10 projects have been finished this year. </p>
                  <div className="growth-info">
                    <h5 className="txt-primary">95.10%</h5>
                    <p className="f-w-500 c-light">
                      Last Year <span className="c-o-light f-w-400 f-12 ms-1 me-2">83.04%</span>
                      <span className="badge badge-light-success">+14%</span>
                    </p>
                  </div>
                  <div className="project-progress">
                    <span className="f-14 f-w-500">Clients Satisfaction</span>
                    <div className="progress">
                      <Progress bar value={50}>
                        <div className="common-f-start">
                          <div className="progress-box">
                            <div className="rounded-bar"></div>
                            {dynamicNumber(16).map((index) => (
                              <div key={index}></div>
                            ))}
                          </div>
                        </div>
                      </Progress>
                    </div>
                  </div>
                </div>
              </Col>
              <Col sm="6">
                <Image
                  className="project-right-content img-fluid common-img-size"
                  src={`${ImagePath}/dashboard-11/vector-pc.png`}
                  alt="vector pc"
                  width={100}
                  height={100}
                  unoptimized
                />
              </Col>
            </Row>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default CongratulationBox;
