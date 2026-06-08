import { Button, Card, CardBody, CardText, CardTitle, Col, Placeholder, Row } from "reactstrap";
import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Placeholders";
import { Href, ImagePath } from "@/constants";
import Image from "next/image";

const PlaceholderCards = () => {
  return (
    <Col xxl="6" className="box-col-12">
      <CommonCardWrapper heading={CardHeaderData.PlaceholderCards} bodyClass="loading-card-wrapper">
        <Row className="gy-3">
          <Col sm="6">
            <Card className="mb-0 h-100">
              <Image
                className="card-img-top img-fluid"
                src={`${ImagePath}/masonry/5.jpg`}
                alt="placeholderImage"
                width={100}
                height={100}
                unoptimized
              />
              <CardBody>
                <CardTitle>
                  <h6>Card Title</h6>
                </CardTitle>
                <CardText className="c-o-light">
                  Some quick example text to build on the card title and make up the bulk of the card&apos;s content.
                </CardText>
                <Button color="primary" href={Href}>
                  Go somewhere
                </Button>
              </CardBody>
            </Card>
          </Col>
          <Col sm="6">
            <Card className="mb-0 h-100">
              <Image
                className="card-img-top img-fluid"
                src={`${ImagePath}/masonry/13.jpg`}
                alt="placeholderImage"
                width={100}
                height={100}
                unoptimized
              />
              <CardBody>
                <CardTitle>
                  <Placeholder animation="glow" tag="p">
                    <Placeholder xs={6} color="light" />
                  </Placeholder>
                </CardTitle>
                <Placeholder animation="glow" tag="div" className="mb-3">
                  <Row>
                    <Col md="7">
                      <Placeholder className="w-100" color="light" />
                    </Col>
                    <Col md="4">
                      <Placeholder className="w-100" color="light" />
                    </Col>
                    <Col md="4">
                      <Placeholder className="w-100" color="light" />
                    </Col>
                    <Col md="6">
                      <Placeholder className="w-100" color="light" />
                    </Col>
                    <Col md="8">
                      <Placeholder className="w-100" color="light" />
                    </Col>
                  </Row>
                </Placeholder>
                <Row>
                  <Col xs="6">
                    <Button color="primary" disabled className="w-100 h-100 py-3" href={Href}></Button>
                  </Col>
                </Row>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default PlaceholderCards;
