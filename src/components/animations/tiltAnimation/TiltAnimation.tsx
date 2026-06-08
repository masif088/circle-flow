import { ImagePath } from "@/constants";
import Image from "next/image";
import Tilt from "react-parallax-tilt";
import { Card, CardBody, CardHeader, Col, Row } from "reactstrap";
import TiltCardsVariation from "./TiltCardsVariation";

const TiltAnimation = () => {
  return (
    <Row className="tilt-showcase">
      <Col sm="12">
        <Card className="text-center">
          <CardHeader>
            <h5>Parallax hover tilt effect </h5>
          </CardHeader>
          <CardBody>
            <Row>
              <Col md="6" className="offset-md-3">
                <Tilt perspective={300} tiltMaxAngleX={5} tiltMaxAngleY={5} transitionSpeed={400}>
                  <Image
                    className="img-fluid img-thumbnail"
                    src={`${ImagePath}/lightgallry/02.jpg`}
                    alt="Tilt"
                    width={464}
                    height={308}
                    unoptimized
                  />
                </Tilt>
                <div>
                  <h6 className="sub-title mt-4 mb-0">The most basic usage:</h6>
                  <ul>
                    <li>
                      <div className="line">
                        <code>
                          <span>&lt;script src=&quot;tilt.jquery.js&quot;&gt;&lt;/script&gt;</span>
                        </code>
                      </div>
                    </li>
                    <li>
                      <div className="line">
                        Mark your elements with
                        <code>
                          <span>&lt;span data-tilt&quot;&gt;&lt;/span&gt;</span>
                        </code>
                      </div>
                    </li>
                  </ul>
                </div>
              </Col>
            </Row>
          </CardBody>
        </Card>
      </Col>
      <TiltCardsVariation />
    </Row>
  );
};

export default TiltAnimation;
