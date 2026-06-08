import { Card, CardBody, Col, Container, Row } from "reactstrap";
import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { WeatherIconsWithAnimations } from "@/constants";
import { WeatherIconData } from "@/data/icons/WeatherIcon";

const WeatherIconContainer = () => {
  return (
    <Container fluid>
      <Row>
        <Col sm="12">
          <Card>
            <CommonCardHeader title={WeatherIconsWithAnimations} />
            <CardBody>
              <Row className="icon-lists whether-icon">
                {WeatherIconData.map((icon, i) => (
                  <Col lg="2" xs="3" key={i}>
                    {icon.icon}
                  </Col>
                ))}
              </Row>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};
export default WeatherIconContainer;
